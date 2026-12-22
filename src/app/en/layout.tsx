import type { Metadata } from "next";
import "../globals.css";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/i18n/metadata";
import RootShell from "@/components/layout/RootShell";

const dict = getDictionary("en");

export const metadata: Metadata = buildMetadata("en", dict);

export default function EnglishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="en" dict={dict}>
      {children}
    </RootShell>
  );
}
