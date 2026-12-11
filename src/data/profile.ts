export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const profile = {
  name: "David Flores",
  alias: "Blur Dev",
  role: "Frontend Developer",
  headline: ["Frontend", "Developer"],
  tagline:
    "Diseño y construyo interfaces que se sienten tan bien como se ven: rápidas, accesibles y con detalle en cada transición.",
  email: "davidisaac.floresmedrano@gmail.com",
  resume: "/cv/david-flores-cv.pdf",
  availability: "Disponible para nuevos proyectos",
  socials: [
    {
      label: "GitHub",
      handle: "iblurdesigner",
      href: "https://github.com/iblurdesigner",
    },
    {
      label: "LinkedIn",
      handle: "blurdev",
      href: "https://www.linkedin.com/in/blurdev/",
    },
  ],
  stats: [
    { value: "4+", label: "años construyendo interfaces" },
    { value: "12", label: "proyectos publicados" },
    { value: "Ing.", label: "en Informática" },
  ],
} as const;

export const principles = [
  {
    title: "Rendimiento primero",
    body: "Server Components por defecto, JavaScript solo donde hace falta y animaciones que no bloquean el hilo principal.",
  },
  {
    title: "Accesible por diseño",
    body: "Navegación por teclado, contraste real y respeto por prefers-reduced-motion. No es un extra, es parte del trabajo.",
  },
  {
    title: "Diseño que se siente",
    body: "Tipografía, ritmo y movimiento al servicio del contenido. La interfaz tiene que responder a lo que hacés.",
  },
] as const;

export const stack = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Motion",
  "Node.js",
  "MongoDB",
  "GraphQL",
  "Figma",
] as const;

export const timeline = [
  { period: "Ahora", label: "Frontend Developer · proyectos propios y freelance" },
  { period: "Stack", label: "Next.js · React · TypeScript · Motion" },
  { period: "Base", label: "Ingeniería en Informática" },
] as const;
