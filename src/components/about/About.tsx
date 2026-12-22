import { principles, profile, timeline } from "@/data/profile";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function About() {
  return (
    <section id="sobre-mi" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                index="03"
                eyebrow="Sobre mí"
                title={
                  <>
                    Primero entender, <span className="text-mint">después construir</span>
                  </>
                }
              />
            </Reveal>

            <Reveal delay={0.08} className="mt-8 space-y-5 text-base leading-relaxed text-white/60">
              <p>
                Llevo más de cuatro años construyendo para la web. Empecé manipulando el DOM a
                mano, cuando React todavía no era la opción por defecto, y eso me dejó una base que
                no se aprende en un tutorial: saber qué pasa debajo antes de taparlo con un
                framework.
              </p>
              <p>
                Soy Ingeniero en Informática y trabajo de punta a punta: frontend con Next.js,
                React y TypeScript; backend y APIs; modelado de bases de datos; desarrollo asistido
                con IA; y despliegue de infraestructura en Google Cloud. En lo que se ve, me enfoco
                en lo que se siente antes de verse: velocidad real, accesibilidad y transiciones que
                acompañan al contenido en lugar de estorbar.
              </p>
            </Reveal>

            <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
              {principles.map((principle, index) => (
                <li key={principle.title} className="bg-ink-2 p-5">
                  <Reveal delay={0.1 + index * 0.06}>
                    <p className="font-mono text-[0.65rem] tracking-[0.24em] text-mint/70">
                      0{index + 1}
                    </p>
                    <h3 className="mt-3 text-base font-semibold text-white">{principle.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{principle.body}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="overflow-hidden rounded-3xl border border-line bg-ink-2">
                <div className="flex items-center justify-between border-b border-line px-5 py-4">
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-white/60">
                    Resumen
                  </p>
                  <span className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-mint">
                    {profile.alias}
                  </span>
                </div>
                <dl className="divide-y divide-line">
                  {timeline.map((item) => (
                    <div key={item.period} className="flex gap-5 px-5 py-4">
                      <dt className="w-16 shrink-0 font-mono text-[0.65rem] uppercase tracking-[0.16em] text-white/55">
                        {item.period}
                      </dt>
                      <dd className="text-sm text-white/70">{item.label}</dd>
                    </div>
                  ))}
                </dl>
                <div className="border-t border-line bg-ink-3/60 p-5">
                  <p className="text-sm leading-relaxed text-white/65">
                    Trabajo remoto, en equipos chicos, con foco en producto. Si el proyecto necesita
                    un stack distinto, lo aprendo: los fundamentos ya están.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
