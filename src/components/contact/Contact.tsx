"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";
import MagneticLink from "@/components/ui/MagneticLink";
import { Check, Copy, Github, Linkedin, Mail } from "@/components/icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="contacto" className="relative scroll-mt-24 overflow-hidden px-5 py-24 md:px-10 md:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-mint/40 to-transparent" />
        <div className="absolute bottom-0 left-1/2 size-[36rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(109,87,243,0.18),transparent_62%)] blur-2xl" />
      </div>

      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-mint">
            <span className="text-white/55">04</span>
            <span className="h-px w-8 bg-mint/40" aria-hidden="true" />
            Contacto
          </p>

          <h2 className="mt-6 max-w-4xl text-[clamp(2.4rem,7vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.04em]">
            ¿Construimos <span className="text-stroke-mint">algo</span> juntos?
          </h2>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/55">
            {profile.availability}. Contame qué tenés en mente y te respondo con una propuesta
            concreta: alcance, tiempos y stack.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-col gap-4 rounded-3xl border border-line bg-ink-2 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <a
              href={`mailto:${profile.email}`}
              className="group flex items-center gap-3 text-lg font-medium text-white transition-colors hover:text-mint sm:text-xl"
            >
              <Mail className="size-5 shrink-0 text-mint" />
              <span className="break-all">{profile.email}</span>
            </a>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-white/70 transition-colors hover:border-mint/40 hover:text-white"
              >
                {copied ? <Check className="size-4 text-mint" /> : <Copy className="size-4" />}
                {copied ? "Copiado" : "Copiar"}
              </button>
              <MagneticLink href={`mailto:${profile.email}`} className="px-5 py-2.5">
                Escribime
              </MagneticLink>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.16} className="mt-10">
          <ul className="flex flex-wrap items-center gap-3">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-2.5 text-sm text-white/60 transition-colors hover:border-mint/40 hover:text-white"
                >
                  {social.label === "GitHub" ? (
                    <Github className="size-4 text-mint" />
                  ) : (
                    <Linkedin className="size-4 text-mint" />
                  )}
                  <span className="font-mono text-xs tracking-[0.12em]">{social.handle}</span>
                  <span className="text-white/55 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
