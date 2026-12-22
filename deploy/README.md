# Deploy en la VPS de Oracle Cloud — davidflores.online

Este proyecto convive con `alameda.davidflores.online` y `n8n.davidflores.online`
en la misma VPS (`blurdev-server`, Oracle Cloud Free Tier, Ubuntu **ARM64**, IP
`170.9.228.47`).

**Caddy sigue siendo el único que escucha en 80/443** y el portafolio corre en
Docker sobre `127.0.0.1:3000`.

```
Internet → Caddy (:80/:443, TLS automático)
              ├── davidflores.online        → localhost:3000  (este proyecto)
              ├── www.davidflores.online    → redirect al apex
              ├── alameda.davidflores.online → localhost:4200
              └── n8n.davidflores.online    → localhost:5678  (mudado desde la raíz)
```

## 0. Estado actual que hay que cambiar

Según la guía de Alameda, hoy `davidflores.online` apunta a **n8n en `:5678`**.
El cambio tiene dos partes, en este orden:

1. n8n pasa a `n8n.davidflores.online` (registro DNS + bloque de Caddy + variables
   de entorno de n8n).
2. `davidflores.online` pasa al portafolio (se reemplaza el bloque de Caddy).

Si invertís el orden, el portafolio queda online pero n8n se vuelve inaccesible
hasta que crees el subdominio.

## 1. DNS (Namecheap)

| Tipo | Host | Valor |
| --- | --- | --- |
| A | `@` | `170.9.228.47` (ya existe) |
| A | `www` | `170.9.228.47` (crear) |
| A | `n8n` | `170.9.228.47` (crear) |

```bash
dig +short davidflores.online
dig +short www.davidflores.online
dig +short n8n.davidflores.online
```

Los tres deben devolver `170.9.228.47` antes de recargar Caddy. Si `www` o `n8n`
no resuelven y dejás su bloque activo, Caddy no puede emitir ese certificado y
retrasa la activación del sitio.

## 2. Puerto libre

```bash
sudo ss -tulpn | sudo grep -E ':3000|:4200|:5678'
```

La guía asume `3000` para el portafolio. Si está ocupado, cambiá el mapeo en
`docker-compose.yml` **y** el `reverse_proxy` del Caddyfile.

## 3. Levantar el portafolio

La convención de la VPS es tener cada app en `~`:

```bash
cd ~
git clone https://github.com/iblurdesigner/blurdev_portfolio_2023.git
cd blurdev_portfolio_2023
docker compose up -d --build
```

Verificación local, antes de tocar Caddy:

```bash
docker compose ps                     # web debe quedar "healthy" en ~30s
curl -I http://127.0.0.1:3000         # 200 OK
```

El dominio se inyecta en el build desde `docker-compose.yml`
(`NEXT_PUBLIC_SITE_URL: https://davidflores.online`): canonical, Open Graph,
`sitemap.xml` y `robots.txt` lo usan. Si cambia el dominio, hay que reconstruir.

> La VPS es ARM64. La imagen se construye ahí mismo con `node:22-alpine`, así que
> no hace falta `--platform` ni compilar en tu máquina.

## 4. Mover n8n a su subdominio

Antes de tocar Caddy, actualizá el entorno del contenedor de n8n. Con los valores
viejos (`https://davidflores.online/`), n8n sigue mostrando y registrando webhooks
en la raíz y los flujos se rompen en cuanto la raíz pasa al portafolio.

```env
N8N_HOST=n8n.davidflores.online
N8N_PROTOCOL=https
N8N_EDITOR_BASE_URL=https://n8n.davidflores.online/
N8N_WEBHOOK_URL=https://n8n.davidflores.online/
N8N_PROXY_HOPS=1
```

`N8N_WEBHOOK_URL` reemplaza a `WEBHOOK_URL`, deprecado desde n8n 2.35.0.
`N8N_PROXY_HOPS=1` es necesario porque Caddy es el único proxy delante de n8n
(Caddy ya envía `X-Forwarded-For`, `X-Forwarded-Proto` y `X-Forwarded-Host` por
defecto). Aplicá los cambios recreando el contenedor:

```bash
cd ~/<carpeta-de-n8n>
docker compose up -d --force-recreate
```

## 5. Caddy

Reemplazá el bloque `davidflores.online` actual (apunta a `localhost:5678`) por
los tres bloques de `deploy/Caddyfile.example`. **No dupliques site addresses**:
Caddy rechaza dos bloques con el mismo dominio.

```bash
sudo cp /etc/caddy/Caddyfile /etc/caddy/Caddyfile.bak
sudo caddy validate --config /etc/caddy/Caddyfile    # validar ANTES de recargar
sudo nano /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

El contenido final:

```caddy
davidflores.online {
	encode zstd gzip
	header Strict-Transport-Security "max-age=31536000; includeSubDomains"
	reverse_proxy localhost:3000
}

www.davidflores.online {
	redir https://davidflores.online{uri} permanent
}

n8n.davidflores.online {
	reverse_proxy localhost:5678 {
		flush_interval -1
	}
}
```

`flush_interval -1` ya estaba en tu Caddyfile para n8n: desactiva el buffering del
proxy para las respuestas en streaming (SSE). No lo pierdas al mover el bloque.

## 6. Verificación

```bash
curl -I https://davidflores.online                    # 200 + HSTS
curl -I https://davidflores.online/en                 # 200 (versión en inglés)
curl -I https://www.davidflores.online                # 301 al apex
curl -I https://n8n.davidflores.online                # 200 (editor de n8n)
curl -s https://davidflores.online/sitemap.xml        # 2 URLs (es + /en) con xhtml:link
curl -sI https://davidflores.online/en/opengraph-image # image/png
# La OG en español lleva un hash en la URL: usá la que aparece en el HTML
# curl -s https://davidflores.online | grep -o 'og:image" content="[^"]*'
curl -sI https://davidflores.online/cv/david-flores-cv.pdf
sudo journalctl -u caddy -f                            # emisión de certificados
docker compose logs -f --tail=50 web
```

Después, en n8n: abrí un workflow con webhook y confirmá que la URL que muestra
el nodo empieza con `https://n8n.davidflores.online/`.

## 7. Actualizar el sitio

```bash
cd ~/blurdev_portfolio_2023
bash deploy/redeploy.sh
```

Hace `git fetch` + `git reset --hard origin/main`, reconstruye la imagen, reinicia
el contenedor y limpia imágenes viejas. Rollback:

```bash
git log --oneline -10
git checkout <sha>
docker compose up -d --build
```

## 8. Problemas frecuentes

| Síntoma | Causa probable |
| --- | --- |
| `502` en Caddy | El contenedor no corre o cambió de puerto: `docker compose ps`, `curl -I http://127.0.0.1:3000` |
| Caddy no emite un certificado | El DNS de ese nombre todavía no resuelve, o falta el puerto 80 en Oracle/iptables |
| n8n abre pero los webhooks apuntan a la raíz | Faltan `N8N_WEBHOOK_URL` / `N8N_HOST` en el entorno, o no recreaste el contenedor |
| n8n no entra al editor y redirige en bucle | `N8N_PROXY_HOPS` distinto de `1` |
| `sitemap.xml` con `localhost` | La imagen se construyó sin `NEXT_PUBLIC_SITE_URL`: `docker compose build --no-cache` |
| El puerto 3000 ya está tomado | Cambiar el mapeo en `docker-compose.yml` y el `reverse_proxy` |
| Disco lleno por imágenes Docker | `docker image prune -af` |
