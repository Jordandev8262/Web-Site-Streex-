import { ImageResponse } from "next/og";
import { siteTagline } from "@/lib/seo";

export const alt = "Streex — Agence communication, marketing et intelligence artificielle";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0a",
          padding: "80px",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: "#f80204",
              fontSize: "40px",
              fontWeight: 800,
            }}
          >
            S
          </div>
          <div style={{ fontSize: "40px", fontWeight: 800, letterSpacing: "-1px" }}>
            streex
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: "-2px",
            }}
          >
            La plateforme créative de votre marque
          </div>
          <div style={{ fontSize: "30px", color: "rgba(255,255,255,0.7)" }}>
            {siteTagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "24px",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          <div style={{ width: "48px", height: "6px", background: "#f80204" }} />
          Kinshasa · présentiel et à distance
        </div>
      </div>
    ),
    { ...size }
  );
}
