import type { DesignId, DesignPiece } from "@/data/design";
import type { Category, Project, ProjectId } from "@/data/portfolio";
import type { Locale } from "./config";

/** Heading split into parts so each locale can highlight its own accent word. */
export type Heading = {
  before: string;
  accent: string;
  after?: string;
};

export type Stat = { value: string; label: string };

export type Principle = { title: string; body: string };

export type TimelineItem = { period: string; label: string };

export type SocialLink = { label: string; handle: string; href: string };

export type ProfileCopy = {
  readonly name: string;
  readonly alias: string;
  readonly email: string;
  readonly resume: string;
  readonly socials: readonly SocialLink[];
  readonly role: string;
  readonly headline: readonly [string, string];
  readonly tagline: string;
  readonly availability: string;
  readonly stats: readonly Stat[];
};

export type Dictionary = {
  locale: Locale;
  meta: {
    keywords: readonly string[];
    ogLocale: string;
    ogLocaleAlt: string;
    ogStack: string;
    ogStats: string;
  };
  profile: ProfileCopy;
  nav: {
    ariaLabel: string;
    brand: { readonly name: string; readonly alias: string };
    links: readonly { href: string; label: string }[];
    cta: string;
    menu: string;
    close: string;
    skip: string;
    switch: {
      href: string;
      hrefLang: Locale;
      label: string;
      ariaLabel: string;
    };
  };
  hero: {
    viewProjects: string;
    downloadCv: string;
    portraitAlt: string;
    inCode: string;
    scroll: string;
  };
  marquee: {
    ariaLabel: string;
    stack: readonly string[];
  };
  work: {
    index: string;
    eyebrow: string;
    title: Heading;
    description: string;
    filterLabel: string;
    categories: Record<Category, string>;
    newTab: string;
    stackLabel: string;
    screenshotAlt: string;
    projectDescriptions: Record<ProjectId, string>;
  };
  design: {
    index: string;
    eyebrow: string;
    title: Heading;
    description: string;
    newTab: string;
    pieceDescriptions: Record<DesignId, string>;
  };
  about: {
    index: string;
    eyebrow: string;
    title: Heading;
    paragraphs: readonly [string, string];
    principles: readonly Principle[];
    summaryLabel: string;
    timeline: readonly TimelineItem[];
    note: string;
  };
  contact: {
    index: string;
    eyebrow: string;
    title: Heading;
    body: string;
    copy: string;
    copied: string;
    emailCta: string;
  };
  footer: {
    madeWith: string;
    backToTop: string;
  };
};

export type ProjectWithCopy = Project;
export type DesignPieceWithCopy = DesignPiece;
