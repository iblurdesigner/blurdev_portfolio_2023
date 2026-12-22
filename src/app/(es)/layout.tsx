import type { Metadata } from "next";
import "../globals.css";
import { getDictionary } from "@/i18n";
import { buildMetadata } from "@/i18n/metadata";
import RootShell from "@/components/layout/RootShell";

const dict = getDictionary("es");

export const metadata: Metadata = buildMetadata("es", dict);

export default function SpanishLayout({ children }: { children: React.ReactNode }) {
  return (
    <RootShell locale="es" dict={dict}>
      {children}
    </RootShell>
  );
}
