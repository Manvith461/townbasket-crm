import { ImageResponse } from "next/og";

// Replaces the default Next.js favicon with the Town Basket CRM brand mark —
// Town Basket forest green & tangerine gradient with a bold TB monogram.
// Next.js renders this at build time and auto-injects <link rel="icon"> into <head>.
//
// This route takes precedence over src/app/favicon.ico, which is the
// Next.js default and can stay on disk harmlessly (or be removed).

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #166d1d 0%, #1f8a2b 58%, #f47c00 100%)",
          borderRadius: 7,
          color: "#ffffff",
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "-0.04em",
          fontFamily: "sans-serif",
        }}
      >
        TB
      </div>
    ),
    { ...size },
  );
}
