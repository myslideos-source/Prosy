import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site-config";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#090B0D",
          color: "#F4F5F6",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
            <path
              d="M20 14 V50 M20 14 H36 A10 10 0 0 1 36 34 H20"
              stroke="#D9FF43"
              strokeWidth="5"
            />
            <circle cx="44" cy="14" r="3" fill="#D9FF43" />
          </svg>
          <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: 2 }}>
            PROSY
          </span>
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            marginTop: 48,
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.05,
            maxWidth: 900,
          }}
        >
          <span>Wir&nbsp;bringen&nbsp;</span>
          <span style={{ color: "#D9FF43" }}>Energie&nbsp;</span>
          <span>ins&nbsp;Gebäude.</span>
        </div>
        <div style={{ marginTop: 32, fontSize: 26, color: "#A6ADB4" }}>
          {`${siteConfig.name} · Elektriker in Crailsheim`}
        </div>
      </div>
    ),
    { ...size }
  );
}
