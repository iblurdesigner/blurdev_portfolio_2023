import { getDictionary } from "@/i18n";
import { renderOgImage } from "@/i18n/og";

const dict = getDictionary("en");

export const alt = `${dict.profile.name} — ${dict.profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgImage("en");
}
