import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: 180, height: 180, background: "#F4371F", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="100" height="100" viewBox="0 0 24 24" fill="#fff">
          <path d="M8 5.5v13l10-6.5-10-6.5Z" />
        </svg>
      </div>
    ),
    size,
  );
}
