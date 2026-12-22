import Link from "next/link";
import "./globals.css";
import { display, body, mono } from "./fonts";

export const metadata = {
  title: "404 — David Flores",
  description: "La página que buscás no existe. / The page you are looking for does not exist.",
};

export default function GlobalNotFound() {
  return (
    <html lang="es" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="grid min-h-dvh place-items-center bg-ink px-5 font-sans text-white/70">
        <main className="max-w-lg text-center">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-mint">Error 404</p>
          <h1 className="mt-4 font-display text-5xl font-semibold tracking-[-0.04em] text-white">
            Esta página no existe
          </h1>
          <p className="mt-4 leading-relaxed">
            La página que buscás no existe o cambió de lugar. / The page you are looking for
            does not exist or has moved.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-mint px-5 py-3 text-sm font-medium text-ink transition-colors hover:bg-white"
            >
              Ir al inicio
            </Link>
            <Link
              href="/en"
              className="rounded-full border border-line px-5 py-3 text-sm text-white/80 transition-colors hover:border-mint/50 hover:text-white"
            >
              Go to the English site
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
