import { ImageResponse } from "next/og";

export const alt = "Liquivanta — AI-powered cash flow intelligence";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#090E13",
          color: "#F2F6F5",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "#101820",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#70E6B2",
              fontSize: 22,
            }}
          >
            LV
          </div>
          <div style={{ fontSize: 28, fontWeight: 600 }}>Liquivanta</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ color: "#70E6B2", fontSize: 22, letterSpacing: 2 }}>
            AI-POWERED CASH FLOW INTELLIGENCE
          </div>
          <div style={{ fontSize: 64, lineHeight: 1.05, fontWeight: 600, maxWidth: 900 }}>
            See what&apos;s ahead. Stay financially prepared.
          </div>
          <div style={{ color: "#A7B6BF", fontSize: 26, maxWidth: 860 }}>
            Turn financial records into forward-looking cash flow forecasts and liquidity insight.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
