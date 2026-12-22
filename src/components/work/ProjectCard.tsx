"use client";

import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { stackMeta, type Project } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/icons";

type ProjectCardProps = {
  project: Project;
  index: number;
  labels: {
    newTab: string;
    stackLabel: string;
    /** Template with a {title} placeholder. */
    screenshotAlt: string;
  };
};

export default function ProjectCard({ project, index, labels }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 140, damping: 18, mass: 0.4 });
  const rotateY = useSpring(0, { stiffness: 140, damping: 18, mass: 0.4 });

  function handleMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 7);
    rotateX.set(-py * 7);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="h-full will-change-transform"
    >
      <article className="group relative h-full overflow-hidden rounded-3xl border border-line bg-ink-2 transition-colors duration-500 hover:border-mint/35">
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-full flex-col"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
            <Image
              src={project.image}
              alt={labels.screenshotAlt.replace("{title}", project.title)}
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw"
              className="object-cover object-top transition-transform duration-700 ease-expo group-hover:scale-[1.05]"
            />
            <div className="absolute inset-0 bg-linear-to-t from-ink-2 via-ink-2/10 to-transparent" />
            <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-ink/70 px-2.5 py-1 font-mono text-[0.65rem] tracking-widest text-mint backdrop-blur-sm">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="absolute bottom-4 right-4 grid size-10 place-items-center rounded-full border border-mint/30 bg-ink/70 text-mint backdrop-blur-sm transition-transform duration-500 ease-expo group-hover:-translate-y-1 group-hover:translate-x-1">
              <ArrowUpRight className="size-4" />
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-mint">
              {project.title}
            </h3>
            <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-white/65">
              {project.description}
            </p>

            <ul
              className="mt-auto flex flex-wrap items-center gap-2 pt-5"
              aria-label={labels.stackLabel}
            >
              {project.stack.map((slug) => {
                const meta = stackMeta[slug];
                return (
                  <li key={slug}>
                    <Image
                      src={meta.src}
                      alt={meta.label}
                      width={16}
                      height={16}
                      className="size-4 opacity-60 transition-opacity duration-300 group-hover:opacity-100"
                    />
                  </li>
                );
              })}
            </ul>
          </div>
          <span className="sr-only">{labels.newTab}</span>
        </a>
      </article>
    </motion.div>
  );
}
