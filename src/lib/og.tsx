import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const ogSize = { width: 1200, height: 630 };

// Shared layout for link-preview images: dark card, eyebrow, big title, footer.
export function ogImage({ eyebrow, title, subtitle, tags = [] }: {
  eyebrow: string;
  title: string;
  subtitle: string;
  tags?: string[];
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0e0e0e",
          color: "#e8e8e6",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#7aa2ff", letterSpacing: 2, textTransform: "uppercase" }}>
            {eyebrow}
          </div>
          <div style={{ fontSize: 68, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>{title}</div>
          <div style={{ fontSize: 30, color: "#a3a3a0", marginTop: 24, lineHeight: 1.4 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, maxWidth: 820 }}>
            {tags.slice(0, 6).map((t) => (
              <div
                key={t}
                style={{ fontSize: 22, padding: "6px 14px", border: "1px solid #333", borderRadius: 6, color: "#c8c8c5" }}
              >
                {t}
              </div>
            ))}
          </div>
          <div style={{ fontSize: 26, color: "#8f8f8c" }}>{site.url.replace("https://", "")}</div>
        </div>
      </div>
    ),
    ogSize,
  );
}
