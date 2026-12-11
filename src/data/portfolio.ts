export const categories = {
  all: "Todos",
  ecommerce: "E-commerce",
  webapp: "Web Apps",
  react: "React JS",
  webstatic: "Sitios estáticos",
} as const;

export type Category = keyof typeof categories;

export type StackSlug =
  | "react"
  | "next"
  | "mongo"
  | "graphql"
  | "apollo"
  | "js"
  | "html"
  | "css"
  | "router";

export type Project = {
  id: number;
  title: string;
  description: string;
  href: string;
  image: string;
  category: Exclude<Category, "all">;
  stack: StackSlug[];
};

export const stackMeta: Record<StackSlug, { label: string; src: string }> = {
  react: { label: "React", src: "/react.png" },
  next: { label: "Next.js", src: "/next.png" },
  mongo: { label: "MongoDB", src: "/mongo.png" },
  graphql: { label: "GraphQL", src: "/graph.png" },
  apollo: { label: "Apollo", src: "/apollo.png" },
  js: { label: "JavaScript", src: "/js.png" },
  html: { label: "HTML5", src: "/html.png" },
  css: { label: "CSS3", src: "/css.png" },
  router: { label: "React Router", src: "/rrouter.png" },
};

export const projects: Project[] = [
  {
    id: 1,
    title: "CEIQ Shop",
    description:
      "E-commerce completo con Next.js: catálogo, carrito y pagos con Stripe, PayPal y Etherium vía wallet Metamask.",
    href: "https://ceiq-shop.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/ceiq_shop.jpg",
    category: "ecommerce",
    stack: ["react", "next", "mongo"],
  },
  {
    id: 2,
    title: "Blurtter",
    description:
      "Clon de Twitter construido con Next.js: autenticación, publicaciones en tiempo real y persistencia en MongoDB.",
    href: "https://blurtter.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/blurtter.jpg",
    category: "webapp",
    stack: ["next", "react", "mongo"],
  },
  {
    id: 3,
    title: "Petgram",
    description:
      "El Instagram de tus mascotas: feed, likes y cliente GraphQL con Apollo sobre una API propia.",
    href: "https://petgram-blur-proyect.now.sh/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/petgram.jpg",
    category: "webapp",
    stack: ["react", "graphql", "apollo", "mongo"],
  },
  {
    id: 4,
    title: "Giffy",
    description:
      "Buscador de GIFs con React y React Router: rutas por categoría, filtros y consumo de API externa.",
    href: "https://giffy-silk-nine.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/reactjs/giffy.jpg",
    category: "react",
    stack: ["react", "router"],
  },
  {
    id: 5,
    title: "Turismo Loja",
    description:
      "Sitio informativo y de registro a eventos para promocionar el turismo de la ciudad. Mi primer proyecto serio con React.",
    href: "https://turismo-loja-app3.now.sh/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/reactjs/turismoLoja.jpg",
    category: "react",
    stack: ["react", "router"],
  },
  {
    id: 6,
    title: "Grupo NM",
    description:
      "Sitio corporativo para una empresa de embutidos. DOM manipulado a mano, antes de que apareciera React.",
    href: "https://iblurdesigner.github.io/gruponm/index.html",
    image: "https://storage.googleapis.com/blurdev_portfolio_bucket/js/gnm.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 7,
    title: "Meat Pro",
    description:
      "Rediseño de landing page para una empresa alimenticia, con foco en responsive design y JavaScript vanilla.",
    href: "https://iblurdesigner.github.io/landingmp/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/meatpro.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 8,
    title: "Epcys",
    description:
      "Sitio para una comercializadora de insumos de embutidos, construido con HTML, CSS y JS responsive.",
    href: "https://iblurdesigner.github.io/epcys/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/epcys.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 9,
    title: "Invie",
    description:
      "Landing de guitarras: ejercicio intensivo de responsive design, grid y tipografía.",
    href: "https://iblurdesigner.github.io/invie-responsive/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/invie.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 10,
    title: "NovaMeats",
    description:
      "Proyecto de responsive design sobre plantilla, adaptando estructura y estilos a tres breakpoints.",
    href: "https://iblurdesigner.github.io/novameats/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/nova.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 11,
    title: "Studio Design",
    description:
      "Portafolio de Blur Studio Design: plantilla adaptada y animaciones con jQuery.",
    href: "https://iblurdesigner.github.io/emotivo/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/emotivo.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 12,
    title: "MP Group",
    description:
      "Sitio de un clúster empresarial con efectos de hover en CSS y transiciones en JavaScript.",
    href: "https://iblurdesigner.github.io/MP-Group/",
    image: "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/mp.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
];
