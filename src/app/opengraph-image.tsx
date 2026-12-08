import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { business } from "@/content/site";
import { brandColors } from "@/lib/ui";

export const alt = `${business.name} — ${business.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";

/** Share card in the brand palette, built around the salon's own logo. */

// The logo is a fixed local asset, so it is read once at module scope.
const logoData = await readFile(path.join(process.cwd(), "public", "images", "logo.png"), "base64");
const logoSrc = `data:image/png;base64,${logoData}`;

export default function OpengraphImage() {
  const logoWidth = 440;
  const logoHeight = Math.round((logoWidth * business.logo.full.height) / business.logo.full.width);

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
          background: brandColors.paper,
          color: brandColors.espresso,
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 8, textTransform: "uppercase", color: brandColors.stone }}>
          Randesan · Gandhinagar
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 560 }}>
            <div style={{ fontSize: 58, lineHeight: 1.08 }}>Luxury beauty.</div>
            <div style={{ fontSize: 58, lineHeight: 1.08 }}>Effortless confidence.</div>
            <div style={{ marginTop: 24, fontSize: 26, color: brandColors.bronze }}>
              {business.specialities.join(" · ")}
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- Satori (next/og) needs a plain <img>. */}
          <img src={logoSrc} width={logoWidth} height={logoHeight} alt="" />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 22, color: brandColors.stone }}>
          <div>{business.hours.summary}</div>
          <div>{business.instagram.handle}</div>
        </div>
      </div>
    ),
    size,
  );
}
