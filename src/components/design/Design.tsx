import Image from "next/image";
import type { DesignPiece } from "@/data/design";
import type { Dictionary } from "@/i18n/types";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import HeadingText from "@/components/ui/HeadingText";
import { ArrowUpRight } from "@/components/icons";

type DesignProps = {
  design: Dictionary["design"];
  pieces: DesignPiece[];
};

export default function Design({ design, pieces }: DesignProps) {
  return (
    <section id="diseno" className="relative scroll-mt-24 px-5 py-24 md:px-10 md:py-32">
      <div className="mx-auto w-full max-w-6xl">
        <Reveal>
          <SectionHeading
            index={design.index}
            eyebrow={design.eyebrow}
            title={<HeadingText heading={design.title} />}
            description={design.description}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pieces.map((piece, index) => (
            <Reveal key={piece.id} delay={index * 0.04}>
              <a
                href={piece.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block h-full overflow-hidden rounded-2xl border border-line bg-ink-2 transition-colors hover:border-mint/35"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink-3">
                  <Image
                    src={piece.image}
                    alt={`${piece.title} — ${piece.description}`}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    className="object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-transparent to-transparent opacity-70" />
                </div>

                <div className="flex items-start justify-between gap-3 p-4">
                  <div>
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.22em] text-mint/80">
                      {piece.group}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-white">{piece.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-white/55">
                      {piece.description}
                    </p>
                  </div>
                  <ArrowUpRight className="mt-1 size-4 shrink-0 text-white/35 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-mint" />
                </div>
                <span className="sr-only">{design.newTab}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
