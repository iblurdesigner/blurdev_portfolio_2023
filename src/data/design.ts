export const designGroups = ["Editorial", "Logos", "Branding"] as const;

export type DesignGroup = (typeof designGroups)[number];

type DesignBase = {
  id: string;
  group: DesignGroup;
  title: string;
  href: string;
  image: string;
};

/**
 * Structural Behance pieces. Descriptions are translated in
 * src/i18n/{es,en}.ts keyed by piece id.
 */
export const designPieces = [
  {
    id: "editorial-1",
    group: "Editorial",
    title: "Editorial Design",
    href: "https://www.behance.net/gallery/99485657/magazines",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/3e8dd499485657.Y3JvcCw0NDE4LDM0NTYsMzgyLDA.jpg",
  },
  {
    id: "logos-1",
    group: "Logos",
    title: "CEIQ Simuladores",
    href: "https://www.behance.net/gallery/99429537/Logo-Simuladores-Medicos",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/f61cc199429537.Y3JvcCw4MDAsNjI1LDMsMw.jpg",
  },
  {
    id: "logos-2",
    group: "Logos",
    title: "Logos",
    href: "https://www.behance.net/gallery/99429215/Logos",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/c2225799429215.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-1",
    group: "Branding",
    title: "Productos Schullo",
    href: "https://www.behance.net/gallery/99426353/Schullo-Lo-mas-puro-es-siempre-lo-mejor",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/67f5b199426353.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-2",
    group: "Branding",
    title: "Campañas",
    href: "https://www.behance.net/gallery/99143017/Designs-to-different-customers-to-make-them-happy",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/ceb2bd99143017.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-3",
    group: "Branding",
    title: "Synlab",
    href: "https://www.behance.net/gallery/99017765/Synlab",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/34ce3099017765.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-4",
    group: "Branding",
    title: "Dr. Fernando Torres",
    href: "https://www.behance.net/gallery/100796025/Revista-digital-personal",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/b6ee80100796025.Y3JvcCwxOTE3LDE1MDAsMzc1LDA.jpg",
  },
] as const satisfies readonly DesignBase[];

export type DesignId = (typeof designPieces)[number]["id"];

export type DesignPiece = Omit<DesignBase, "id"> & {
  id: DesignId;
  description: string;
};
