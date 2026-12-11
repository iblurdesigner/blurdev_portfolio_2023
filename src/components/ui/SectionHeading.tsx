import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.28em] text-mint">
        <span className="text-white/55">{index}</span>
        <span className="h-px w-8 bg-mint/40" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-5 text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/55">{description}</p>
      ) : null}
    </div>
  );
}
