export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

/** Locale-independent facts. All translated copy lives in src/i18n. */
export const person = {
  name: "David Flores",
  alias: "Blur Dev",
  email: "davidisaac.floresmedrano@gmail.com",
  resume: "/cv/david-flores-cv.pdf",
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
} as const;
