export const locales = ["es", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "es";

/** Spanish lives at the root (no prefix); English under /en. */
export const localePath: Record<Locale, string> = {
  es: "/",
  en: "/en",
};

export const ogLocales: Record<Locale, string> = {
  es: "es_EC",
  en: "en_US",
};
