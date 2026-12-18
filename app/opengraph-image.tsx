import { ImageResponse } from "next/og"
import { site } from "@/content/site"

export const alt = `${site.name} · ${site.headline}`
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

// Cores em hex (o next/og não entende oklch): mesmos tokens de app/globals.css.
const colors = {
  background: "#04070f",
  surface: "#0d141f",
  border: "#1e2735",
  foreground: "#f0f2f5",
  muted: "#9da5b1",
  accent: "#eb63c5",
}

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
          padding: 80,
          backgroundColor: colors.background,
          backgroundImage: "radial-gradient(circle at 0% 0%, rgba(235, 99, 197, 0.18), rgba(4, 7, 15, 0) 55%)",
          color: colors.foreground,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, color: colors.accent }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: colors.accent }} />
          {site.shortName}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 44, color: colors.accent }}>{site.headline}</div>
          <div style={{ fontSize: 28, color: colors.muted }}>{site.subtitle}</div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 24,
            color: colors.muted,
            borderTop: `1px solid ${colors.border}`,
            paddingTop: 24,
          }}
        >
          {site.siteUrl.replace(/^https?:\/\//, "")}
        </div>
      </div>
    ),
    size,
  )
}
