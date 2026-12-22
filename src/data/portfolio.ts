export const stackMeta = {
  react: { label: "React", src: "/react.png" },
  next: { label: "Next.js", src: "/next.png" },
  mongo: { label: "MongoDB", src: "/mongo.png" },
  graphql: { label: "GraphQL", src: "/graph.png" },
  apollo: { label: "Apollo", src: "/apollo.png" },
  js: { label: "JavaScript", src: "/js.png" },
  html: { label: "HTML5", src: "/html.png" },
  css: { label: "CSS3", src: "/css.png" },
  router: { label: "React Router", src: "/rrouter.png" },
} as const;

export type StackSlug = keyof typeof stackMeta;

export const categoryKeys = ["ecommerce", "webapp", "react", "webstatic"] as const;

export type Category = "all" | (typeof categoryKeys)[number];

type ProjectBase = {
  id: number;
  title: string;
  href: string;
  image: string;
  category: Exclude<Category, "all">;
  stack: readonly StackSlug[];
};

/**
 * Structural project data. Descriptions are translated in
 * src/i18n/{es,en}.ts keyed by project id.
 */
export const projects = [
  {
    id: 1,
    title: "CEIQ Shop",
    href: "https://ceiq-shop.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/ceiq_shop.jpg",
    category: "ecommerce",
    stack: ["react", "next", "mongo"],
  },
  {
    id: 2,
    title: "Blurtter",
    href: "https://blurtter.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/blurtter.jpg",
    category: "webapp",
    stack: ["next", "react", "mongo"],
  },
  {
    id: 3,
    title: "Petgram",
    href: "https://petgram-blur-proyect.now.sh/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webapp/petgram.jpg",
    category: "webapp",
    stack: ["react", "graphql", "apollo", "mongo"],
  },
  {
    id: 4,
    title: "Giffy",
    href: "https://giffy-silk-nine.vercel.app/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/reactjs/giffy.jpg",
    category: "react",
    stack: ["react", "router"],
  },
  {
    id: 5,
    title: "Turismo Loja",
    href: "https://turismo-loja-app3.now.sh/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/reactjs/turismoLoja.jpg",
    category: "react",
    stack: ["react", "router"],
  },
  {
    id: 6,
    title: "Grupo NM",
    href: "https://iblurdesigner.github.io/gruponm/index.html",
    image: "https://storage.googleapis.com/blurdev_portfolio_bucket/js/gnm.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 7,
    title: "Meat Pro",
    href: "https://iblurdesigner.github.io/landingmp/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/meatpro.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 8,
    title: "Epcys",
    href: "https://iblurdesigner.github.io/epcys/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/epcys.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 9,
    title: "Invie",
    href: "https://iblurdesigner.github.io/invie-responsive/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/invie.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 10,
    title: "NovaMeats",
    href: "https://iblurdesigner.github.io/novameats/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/nova.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 11,
    title: "Studio Design",
    href: "https://iblurdesigner.github.io/emotivo/",
    image:
      "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/emotivo.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
  {
    id: 12,
    title: "MP Group",
    href: "https://iblurdesigner.github.io/MP-Group/",
    image: "https://storage.googleapis.com/blurdev_portfolio_bucket/webs/mp.jpg",
    category: "webstatic",
    stack: ["js", "html", "css"],
  },
] as const satisfies readonly ProjectBase[];

export type ProjectId = (typeof projects)[number]["id"];

export type Project = Omit<ProjectBase, "id"> & {
  id: ProjectId;
  description: string;
};
