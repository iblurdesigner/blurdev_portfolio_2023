"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { Dictionary } from "@/i18n/types";
import MagneticLink from "@/components/ui/MagneticLink";
import { ArrowDown, Download, Github, Linkedin } from "@/components/icons";

type HeroProps = {
  profile: Dictionary["profile"];
  hero: Dictionary["hero"];
};

function Headline({ lines }: { lines: readonly string[] }) {
  const reduce = useReducedMotion();

  return (
    <>
      {lines.map((line, index) => (
        <span key={line} className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
          <motion.span
            className={`block ${index === 1 ? "text-stroke-mint" : ""}`}
            initial={reduce ? false : { y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 1.1, delay: 0.15 + index * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </>
  );
}

export default function Hero({ profile, hero }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const pointerX = useSpring(useMotionValue(0), { stiffness: 80, damping: 20, mass: 0.6 });
  const pointerY = useSpring(useMotionValue(0), { stiffness: 80, damping: 20, mass: 0.6 });

  function handlePointerMove(event: React.PointerEvent<HTMLElement>) {
    if (reduce) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(event.clientX - rect.left);
    pointerY.set(event.clientY - rect.top);
  }

  return (
    <section
      ref={sectionRef}
      id="inicio"
      onPointerMove={handlePointerMove}
      className="relative isolate overflow-hidden px-5 pb-20 pt-32 md:px-10 md:pt-36"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]" />
        <motion.div
          style={{ left: pointerX, top: pointerY }}
          className="absolute size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(87,243,195,0.10),transparent_65%)]"
        />
        <div className="absolute -right-24 top-0 size-[28rem] rounded-full bg-[radial-gradient(circle,rgba(109,87,243,0.18),transparent_60%)] blur-2xl" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-mint"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-blink rounded-full bg-mint" />
              <span className="relative inline-flex size-2 rounded-full bg-mint/60" />
            </span>
            {profile.availability}
          </motion.p>

          <h1 className="mt-7 font-display text-[clamp(3.2rem,11vw,7.5rem)] font-semibold leading-[0.85] tracking-[-0.045em]">
            <span className="sr-only">
              {profile.name}, {profile.role}
            </span>
            <span aria-hidden="true">
              <Headline lines={profile.headline} />
            </span>
          </h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-xl text-pretty text-base leading-relaxed text-white/60 md:text-lg"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <MagneticLink href="#proyectos">
              {hero.viewProjects}
              <ArrowDown className="size-4 -rotate-90 transition-transform duration-300 group-hover:translate-x-0.5" />
            </MagneticLink>
            <MagneticLink
              href={profile.resume}
              variant="ghost"
              download="David Flores CV.pdf"
            >
              <Download className="size-4" />
              {hero.downloadCv}
            </MagneticLink>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-line pt-6"
          >
            {profile.stats.map((stat) => (
              <li key={stat.label}>
                <p className="font-display text-2xl font-semibold text-white md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-snug text-white/60">{stat.label}</p>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          style={reduce ? undefined : { y: portraitY }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none"
        >
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-2">
            <Image
              src="/hero.jpg"
              alt={hero.portraitAlt}
              width={732}
              height={704}
              priority
              sizes="(min-width: 1024px) 34vw, 88vw"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/10 to-transparent opacity-80" />
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-ink/70 px-4 py-3 backdrop-blur-md">
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mint">
                  {hero.inCode}
                </p>
                <p className="text-sm text-white/80">Next.js · TypeScript · Motion</p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-mint/25 text-mint">
                <ArrowDown className="size-4 animate-bounce" />
              </span>
            </div>
          </div>

          <div className="absolute -left-3 -top-3 hidden items-center gap-2 rounded-full border border-line bg-ink-2/90 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm sm:flex">
            <Github className="size-3.5 text-mint" />
            iblurdesigner
          </div>
          <a
            href={profile.socials[1].href}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute -bottom-4 -right-2 hidden items-center gap-2 rounded-full border border-line bg-ink-2/90 px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm transition-colors hover:border-mint/40 hover:text-white sm:flex"
          >
            <Linkedin className="size-3.5 text-mint" />
            blurdev
          </a>
        </motion.div>
      </div>

      <div className="mx-auto mt-16 flex w-full max-w-6xl items-center justify-between border-t border-line pt-5">
        <a
          href="#proyectos"
          className="group flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.24em] text-white/60 transition-colors hover:text-mint"
        >
          <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-1" />
          {hero.scroll}
        </a>
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.24em] text-white/55">
          {profile.alias} — 2026
        </p>
      </div>
    </section>
  );
}
