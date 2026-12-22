import type { Dictionary } from "@/i18n/types";
import { Logo } from "@/components/icons";

type FooterProps = {
  footer: Dictionary["footer"];
  profile: Pick<Dictionary["profile"], "name" | "role">;
};

export default function Footer({ footer, profile }: FooterProps) {
  return (
    <footer className="border-t border-line px-5 py-10 md:px-10">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <Logo className="size-7 text-mint" />
          <div>
            <p className="font-display text-sm font-semibold text-white">{profile.name}</p>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/55">
              {profile.role}
            </p>
          </div>
        </div>

        <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-white/55">
          {footer.madeWith}
        </p>

        <a
          href="#inicio"
          className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-mint"
        >
          {footer.backToTop}
        </a>
      </div>
    </footer>
  );
}
