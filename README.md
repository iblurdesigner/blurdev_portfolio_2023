# Blur Dev — Portfolio

Portafolio personal de David Flores (Blur Dev), Frontend Developer.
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
NEXT_PUBLIC_SITE_URL=https://tu-dominio.com
```

Sin esa variable, las URLs absolutas apuntan a `http://localhost:3000`.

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

## Pendientes

- El PDF en `public/cv/` sigue siendo el CV de 2025. Reemplazalo manteniendo el nombre `david-flores-cv.pdf`.
- Definir `NEXT_PUBLIC_SITE_URL` en Vercel.
