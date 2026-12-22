import { ImageResponse } from "next/og";
import type { Locale } from "./config";
import { getDictionary } from "./index";

export function renderOgImage(locale: Locale) {
  const dict = getDictionary(locale);
  const { name, alias, headline } = dict.profile;
  const [firstLine, secondLine] = headline;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#06070c",
          padding: 72,
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "#57f3c3",
              color: "#06070c",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            D
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, fontWeight: 600 }}>{name}</div>
            <div style={{ fontSize: 18, color: "#8a90a3", letterSpacing: 4 }}>
              {alias.toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            {firstLine}
          </div>
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
              color: "#57f3c3",
            }}
          >
            {secondLine}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
          <div style={{ color: "#8a90a3" }}>{dict.meta.ogStack}</div>
          <div style={{ color: "#57f3c3" }}>{dict.meta.ogStats}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
