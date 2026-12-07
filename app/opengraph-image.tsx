import { ImageResponse } from "next/og";
import { LOGO_MARK_PATHS } from "./logo-mark";

export const runtime = "edge";
export const alt = "CODESIGN — One System. Many Powerful Products.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#BEF9A7",
          padding: 72,
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Background swoosh, echoing the hero shape */}
        <svg
          width="1200"
          height="630"
          viewBox="0 0 1512 914"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          <path
            d="M-142 778.191C-142 778.191 298.838 -42.2744 467.5 112.415C636.162 267.105 333.712 713.321 542.294 778.191C750.876 843.061 870.636 157.435 1132.11 138.473C1393.59 119.511 965.296 644.724 1214 669.5C1359.61 684.006 1691.5 367 1691.5 367"
            stroke="#90F569"
            strokeWidth="261.36"
            fill="none"
          />
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 39 39">
            {LOGO_MARK_PATHS.map((d, i) => (
              <path key={i} d={d} fill="#0A0A0A" />
            ))}
          </svg>
          <div style={{ fontSize: 44, fontWeight: 800, color: "#0A0A0A", letterSpacing: 2 }}>
            CODESIGN
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.02,
              color: "#0A0A0A",
              letterSpacing: -2,
              maxWidth: 900,
            }}
          >
            One System. Many Powerful Products.
          </div>
          <div style={{ marginTop: 28, display: "flex" }}>
            <div
              style={{
                background: "#1F7000",
                color: "#F4FDEF",
                fontSize: 28,
                fontWeight: 700,
                padding: "14px 30px",
                borderRadius: 999,
              }}
            >
              Explore the ecosystem →
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
