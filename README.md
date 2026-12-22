# Blur Dev — Portfolio

Portafolio personal de David Flores (Blur Dev), Ingeniero de Software.
Dark UI, tipografía display, scroll narrativo con Lenis + Motion y datos tipados que se renderizan en el servidor.

## Stack

- **Next.js 16** (App Router, Turbopack, Cache Components)
- **React 19** + **TypeScript**
- **Tailwind CSS 4** (tokens en `@theme`, sin `tailwind.config.js`)
- **Motion** (animaciones y scroll linked)
- **Lenis** (smooth scroll, desactivado con `prefers-reduced-motion`)

## Scripts

```bash
npm run dev     # servidor de desarrollo
npm run build   # build de producción
npm start       # servidor de producción
npm run lint    # ESLint (flat config)
```

## Variables de entorno

Copiá `.env.example` a `.env.local` y definí tu dominio real. Se usa para `metadataBase`, Open Graph, `sitemap.xml` y `robots.txt`.

```bash
NEXT_PUBLIC_SITE_URL=https://davidflores.online
```

Sin esa variable, las URLs absolutas apuntan a `http://localhost:3000`. En producción se inyecta en tiempo de build: si cambia el dominio, hay que reconstruir.

## Estructura

```
src/
  app/
    layout.tsx            # fuentes, metadata, JSON-LD, smooth scroll
    page.tsx              # composición de secciones (Server Component)
    globals.css           # tema Tailwind 4, utilidades y keyframes
    opengraph-image.tsx   # tarjeta social generada con next/og
    icon.svg              # favicon
    sitemap.ts / robots.ts
  components/
    hero/ work/ about/ contact/    # secciones
    layout/                        # navbar, footer, marquee, smooth scroll
    ui/                            # Reveal, MagneticLink, SectionHeading
    icons.tsx                      # iconos SVG inline
  data/
    profile.ts            # datos personales, stats, stack, timeline
    portfolio.ts          # proyectos tipados + metadatos del stack
public/
  cv/david-flores-cv.pdf  # CV descargable
  *.png                   # logos del stack usados en las tarjetas
```

## Cómo agregar un proyecto

Editá `src/data/portfolio.ts` y agregá un objeto al array `projects`. El tipo `Project` obliga a completar categoría y stack, así que un error de tipeo rompe el build en lugar de la UI.

```ts
{
  id: 13,
  title: "Nombre",
  description: "Una o dos líneas. Se recortan a dos líneas en la tarjeta.",
  href: "https://...",
  image: "https://storage.googleapis.com/blurdev_portfolio_bucket/...",
  category: "webapp",
  stack: ["next", "react", "mongo"],
}
```

Si la imagen viene de otro dominio, agregalo en `images.remotePatterns` de `next.config.ts`.

## Decisiones técnicas

- **Datos en el servidor, no por API.** El JSON estático se importa en un Server Component: sin `fetch`, sin estados de carga y con las tarjetas en el HTML inicial.
- **Un solo elemento interactivo por tarjeta.** La tarjeta entera es un `<a>`; no hay botones anidados dentro de links.
- **Movimiento con salida.** Todos los componentes de animación respetan `prefers-reduced-motion` y el scroll suave se desactiva solo.
- **Contraste y semántica verificados.** Lighthouse: 100 en accesibilidad, buenas prácticas y SEO.

## Deploy

Vive en la VPS de Oracle Cloud (`170.9.228.47`) junto a `alameda.davidflores.online`
y `n8n.davidflores.online`. Caddy es el único que escucha en 80/443 y hace el TLS
automático; la app corre en Docker sobre `127.0.0.1:3000`. La guía completa está en
[`deploy/README.md`](deploy/README.md):

```bash
cd ~/blurdev_portfolio_2023
docker compose up -d --build        # build y arranque en 127.0.0.1:3000
sudo nano /etc/caddy/Caddyfile      # bloque en deploy/Caddyfile.example
sudo systemctl reload caddy
bash deploy/redeploy.sh             # publicar el último commit de main
```

El build usa `output: "standalone"`, así que la imagen final solo lleva `server.js`,
los estáticos y `public/`.

## Pendientes

- Definir `NEXT_PUBLIC_SITE_URL` en producción si el dominio cambia (hoy: `https://davidflores.online`).
- Borrar `public/David Flores CV2025.pdf`, que quedó como residuo del CV anterior.
- Borrar los assets sin usar de `public/` (`background_*.jpg`, `logoEmotivo.png`, `next.svg`, `vercel*.svg`, `favicon01.svg`).
