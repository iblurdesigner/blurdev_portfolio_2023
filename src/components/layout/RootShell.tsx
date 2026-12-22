import type { ReactNode } from "react";
import { siteUrl } from "@/data/profile";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { display, body, mono } from "@/app/fonts";
import SmoothScroll from "@/components/layout/SmoothScroll";

type RootShellProps = {
  locale: Locale;
  dict: Dictionary;
  children: ReactNode;
};

export default function RootShell({ locale, dict, children }: RootShellProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: dict.profile.name,
    alternateName: dict.profile.alias,
    jobTitle: dict.profile.role,
    email: `mailto:${dict.profile.email}`,
    url: siteUrl,
    sameAs: dict.profile.socials.map((social) => social.href),
  };

  return (
    <html lang={locale} className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="min-h-dvh font-sans">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-mint focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink"
        >
          {dict.nav.skip}
        </a>
        <SmoothScroll />
        <div
          aria-hidden="true"
          className="noise pointer-events-none fixed inset-0 z-40 opacity-[0.035] mix-blend-soft-light"
        />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
