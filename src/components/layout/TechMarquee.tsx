import type { Dictionary } from "@/i18n/types";

export default function TechMarquee({ marquee }: { marquee: Dictionary["marquee"] }) {
  const items = [...marquee.stack, ...marquee.stack];

  return (
    <section
      aria-label={marquee.ariaLabel}
      className="relative overflow-hidden border-y border-line bg-ink-2/70 py-5"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-linear-to-r from-ink to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-linear-to-l from-ink to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 whitespace-nowrap will-change-transform">
        {items.map((tech, index) => (
          <span
            key={`${tech}-${index}`}
            aria-hidden={index >= marquee.stack.length}
            className="flex items-center gap-10 font-display text-lg font-medium tracking-tight text-white/60"
          >
            {tech}
            <span className="text-mint/70">✦</span>
          </span>
        ))}
      </div>
    </section>
  );
}
