import type { Metadata } from "next";
import { siteUrl } from "@/data/profile";
import { localePath, ogLocales, type Locale } from "./config";
import type { Dictionary } from "./types";

export function buildMetadata(locale: Locale, dict: Dictionary): Metadata {
  const other: Locale = locale === "es" ? "en" : "es";
  const { name, alias, role, tagline } = dict.profile;
  const title = `${name} — ${role}`;
  const description = `${name} (${alias}), ${role.toLowerCase()}. ${tagline}`;

  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: `%s · ${name}` },
    description,
    applicationName: `${alias} Portfolio`,
    authors: [{ name, url: siteUrl }],
    creator: name,
    keywords: [...dict.meta.keywords],
    alternates: {
      canonical: localePath[locale],
      languages: {
        es: localePath.es,
        en: localePath.en,
        "x-default": localePath.es,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      alternateLocale: [ogLocales[other]],
      url: localePath[locale],
      siteName: title,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
    },
    category: "technology",
  };
}
