export type DesignGroup = "Editorial" | "Logos" | "Branding";

export type DesignPiece = {
  id: string;
  group: DesignGroup;
  title: string;
  description: string;
  href: string;
  image: string;
};

export const designPieces: DesignPiece[] = [
  {
    id: "editorial-1",
    group: "Editorial",
    title: "Editorial Design",
    description: "Revistas médicas para CEIQ y Club de la Obesidad.",
    href: "https://www.behance.net/gallery/99485657/magazines",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/3e8dd499485657.Y3JvcCw0NDE4LDM0NTYsMzgyLDA.jpg",
  },
  {
    id: "logos-1",
    group: "Logos",
    title: "CEIQ Simuladores",
    description: "Identidad y logos para simuladores médicos.",
    href: "https://www.behance.net/gallery/99429537/Logo-Simuladores-Medicos",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/f61cc199429537.Y3JvcCw4MDAsNjI1LDMsMw.jpg",
  },
  {
    id: "logos-2",
    group: "Logos",
    title: "Logos",
    description: "Selección de marcas para distintos clientes.",
    href: "https://www.behance.net/gallery/99429215/Logos",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/c2225799429215.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-1",
    group: "Branding",
    title: "Productos Schullo",
    description: "Publicidad, stands y banners para la marca.",
    href: "https://www.behance.net/gallery/99426353/Schullo-Lo-mas-puro-es-siempre-lo-mejor",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/67f5b199426353.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-2",
    group: "Branding",
    title: "Campañas",
    description: "Piezas de campaña publicitaria para varios clientes.",
    href: "https://www.behance.net/gallery/99143017/Designs-to-different-customers-to-make-them-happy",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/ceb2bd99143017.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-3",
    group: "Branding",
    title: "Synlab",
    description: "Branding para un laboratorio internacional.",
    href: "https://www.behance.net/gallery/99017765/Synlab",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/34ce3099017765.Y3JvcCw4MDgsNjMyLDAsMA.jpg",
  },
  {
    id: "branding-4",
    group: "Branding",
    title: "Dr. Fernando Torres",
    description: "Marca personal y revista digital.",
    href: "https://www.behance.net/gallery/100796025/Revista-digital-personal",
    image:
      "https://mir-s3-cdn-cf.behance.net/projects/404/b6ee80100796025.Y3JvcCwxOTE3LDE1MDAsMzc1LDA.jpg",
  },
];
