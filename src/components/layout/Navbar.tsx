"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Dictionary } from "@/i18n/types";
import { ArrowUpRight, Logo } from "@/components/icons";

export default function Navbar({ nav }: { nav: Dictionary["nav"] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (value) => {
    setScrolled(value > 24);
  });

  const switchLink = (
    <a
      href={nav.switch.href}
      hrefLang={nav.switch.hrefLang}
      lang={nav.switch.hrefLang}
      aria-label={nav.switch.ariaLabel}
      className="rounded-full border border-line px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/60 transition-colors hover:border-mint/40 hover:text-white"
    >
      {nav.switch.label}
    </a>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? "border-b border-line bg-ink/80 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label={nav.ariaLabel}
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:px-10"
      >
        <a href="#inicio" className="flex items-center gap-2.5 text-white">
          <Logo className="size-8 text-mint" />
          <span className="font-display text-sm font-semibold tracking-tight">
            {nav.brand.name}
            <span className="ml-2 hidden font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/60 sm:inline">
              {nav.brand.alias}
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm text-white/55 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <span className="ml-2">{switchLink}</span>
          <a
            href="#contacto"
            className="ml-2 inline-flex items-center gap-1.5 rounded-full bg-mint px-4 py-2 text-sm font-medium text-ink transition-colors hover:bg-white"
          >
            {nav.cta}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          {switchLink}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-movil"
            onClick={() => setOpen((value) => !value)}
            className="flex items-center gap-2 rounded-full border border-line px-3.5 py-2 text-xs text-white/70"
          >
            {open ? nav.close : nav.menu}
            <span aria-hidden="true" className="flex flex-col gap-1">
              <span
                className={`block h-px w-4 bg-current transition-transform duration-300 ${open ? "translate-y-[3px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-4 bg-current transition-transform duration-300 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-movil"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-line bg-ink/95 backdrop-blur-xl md:hidden"
          >
            <ul className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-5 py-4">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 text-base text-white/70 transition-colors hover:bg-white/5 hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
