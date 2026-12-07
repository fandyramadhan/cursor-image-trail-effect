import { ImageResponse } from "next/og";
import { LOGO_MARK_PATHS } from "./logo-mark";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#90F569",
        }}
      >
        <svg width="112" height="112" viewBox="0 0 39 39">
          {LOGO_MARK_PATHS.map((d, i) => (
            <path key={i} d={d} fill="#0A0A0A" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
