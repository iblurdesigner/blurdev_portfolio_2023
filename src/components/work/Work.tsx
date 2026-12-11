"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { categories, type Category, type Project } from "@/data/portfolio";
import ProjectCard from "@/components/work/ProjectCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const filters = Object.keys(categories) as Category[];

export default function Work({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Category>("all");
  const reduce = useReducedMotion();

  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((project) => project.category === active)),
    [active, projects],
  );

  return (
    <section id="proyectos" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="Trabajo seleccionado"
            title={
              <>
                Proyectos que ya <span className="text-mint">están online</span>
              </>
            }
            description="Doce productos publicados entre e-commerce, web apps y sitios estáticos. Cada tarjeta abre el proyecto real."
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label="Filtrar proyectos por categoría"
          >
            {filters.map((key) => {
              const isActive = key === active;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(key)}
                  className="relative rounded-full border border-line px-4 py-2 text-sm transition-colors duration-300 hover:border-mint/40"
                >
                  {isActive ? (
                    <motion.span
                      layoutId="work-filter"
                      className="absolute inset-0 rounded-full bg-mint"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  <span
                    className={`relative z-10 ${isActive ? "text-ink font-medium" : "text-white/60"}`}
                  >
                    {categories[key]}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} index={index} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
