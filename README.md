# Blur Dev — Portfolio

Portafolio personal de David Flores (Blur Dev), Ingeniero de Software.
Dark UI, tipografía display, scroll narrativo con Lenis + Motion y datos tipados que se renderizan en el servidor. Disponible en español (`/`) e inglés (`/en`).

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
    (es)/                 # versión en español en / (layout raíz + page + OG image)
    en/                   # versión en inglés en /en (layout raíz + page + OG image)
    fonts.ts              # fuentes compartidas por los dos layouts raíz
    globals.css           # tema Tailwind 4, utilidades y keyframes
    icon.svg              # favicon
    global-not-found.tsx  # 404 bilingüe (experimental.globalNotFound)
    sitemap.ts / robots.ts
  components/
    HomePage.tsx                   # composición de secciones para un locale
    hero/ work/ about/ contact/    # secciones
    layout/                        # RootShell, navbar, footer, marquee, smooth scroll
    ui/                            # Reveal, MagneticLink, SectionHeading, HeadingText
    icons.tsx                      # iconos SVG inline
  data/
    profile.ts            # datos neutrales: nombre, alias, email, CV, redes
    portfolio.ts          # proyectos (estructura) + metadatos del stack
    design.ts             # piezas de Behance (estructura)
  i18n/
    config.ts             # locales y rutas (/ y /en)
    types.ts              # tipo Dictionary
    es.ts / en.ts         # todos los textos por idioma
    index.ts              # getDictionary + merge de proyectos y piezas
    metadata.ts           # metadata, canonical y hreflang por idioma
    og.tsx                # tarjeta Open Graph por idioma
public/
  cv/david-flores-cv.pdf  # CV descargable
  *.png                   # logos del stack usados en las tarjetas
```

## Idiomas (i18n)

- **Español en `/`** (sin prefijo, es el `x-default`) e **inglés en `/en`**. Cada uno tiene su propio layout raíz con `<html lang>` correcto, `<title>`, descripción, keywords y JSON-LD.
- El `metadata` de cada idioma genera `canonical`, `rel="alternate"` con `hreflang` (`es`, `en`, `x-default`), `og:locale` y una tarjeta Open Graph propia (`/en/opengraph-image` en inglés; la española sale con un hash en la URL que Next inyecta en el HTML). El `sitemap.xml` lista ambas URLs con sus alternates.
- El switch de idioma está en la navbar (escritorio y móvil) y apunta a la home del otro idioma.
- Los `id` de sección (`#proyectos`, `#diseno`, `#sobre-mi`, `#contacto`) son los mismos en ambos idiomas para que los anchors funcionen igual.
- Los textos viven en `src/i18n/es.ts` y `src/i18n/en.ts`, tipados con `Dictionary` (`src/i18n/types.ts`): si agregás una clave o cambiás la forma de una, TypeScript marca el otro idioma hasta completarlo.
- Los datos estructurales (URLs, imágenes, categorías, stack) quedan una sola vez en `src/data/`; las descripciones traducidas se indexan por `id` en `work.projectDescriptions` y `design.pieceDescriptions`.

## Cómo agregar un proyecto

1. Agregá el objeto en `projects` de `src/data/portfolio.ts` (el tipo obliga a completar categoría y stack, así que un error de tipeo rompe el build en lugar de la UI).
2. Sumá la descripción en `work.projectDescriptions` de `src/i18n/es.ts` y de `src/i18n/en.ts`, usando el mismo `id` como clave.

```ts
{
  id: 13,
  title: "Nombre",
  href: "https://...",
  image: "https://storage.googleapis.com/blurdev_portfolio_bucket/...",
  category: "webapp",
  stack: ["next", "react", "mongo"],
}
```

Para sumar una pieza de diseño, hacé lo mismo en `designPieces` (`src/data/design.ts`) y en `design.pieceDescriptions` de ambos idiomas.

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

- Actualizar el CV PDF (hoy en `public/cv/david-flores-cv.pdf`): todavía dice Frontend Developer.
- Definir `NEXT_PUBLIC_SITE_URL` en producción si el dominio cambia (hoy: `https://davidflores.online`).
- Borrar `public/David Flores CV2025.pdf`, que quedó como residuo del CV anterior.
- Borrar los assets sin usar de `public/` (`background_*.jpg`, `logoEmotivo.png`, `next.svg`, `vercel*.svg`, `favicon01.svg`).
