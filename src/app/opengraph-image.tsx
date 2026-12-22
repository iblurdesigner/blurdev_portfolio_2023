import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
            <div style={{ fontSize: 26, fontWeight: 600 }}>{profile.name}</div>
            <div style={{ fontSize: 18, color: "#8a90a3", letterSpacing: 4 }}>
              {profile.alias.toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>
            Ingeniero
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
            de Software
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
          <div style={{ color: "#8a90a3" }}>Next.js · TypeScript · Node.js · IA · GCP</div>
          <div style={{ color: "#57f3c3" }}>4+ años · 12 proyectos</div>
        </div>
      </div>
    ),
    size,
  );
}
