import { ImageResponse } from "next/og";
import { business } from "@/content/site";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Typographic share card in the brand palette — no stock photography. */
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
          padding: "72px 84px",
          background: "#f8f2eb",
          color: "#2b201d",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, textTransform: "uppercase", color: "#6f6156" }}>
          Randesan · Gandhinagar
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, lineHeight: 1 }}>{business.wordmark}</div>
          <div style={{ marginTop: 18, fontSize: 24, letterSpacing: 10, textTransform: "uppercase", color: "#6f6156" }}>
            {business.wordmarkSuffix}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 40, fontStyle: "italic", color: "#5d2f45" }}>{business.tagline}</div>
          <div style={{ fontSize: 22, color: "#6f6156" }}>{business.specialities.join(" · ")}</div>
        </div>
      </div>
    ),
    size,
  );
}
