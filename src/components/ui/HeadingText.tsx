import type { Heading } from "@/i18n/types";

type HeadingTextProps = {
  heading: Heading;
  accentClassName?: string;
};

export default function HeadingText({
  heading,
  accentClassName = "text-mint",
}: HeadingTextProps) {
  return (
    <>
      {heading.before}{" "}
      <span className={accentClassName}>{heading.accent}</span>
      {heading.after ? <> {heading.after}</> : null}
    </>
  );
}
