import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "AlphaVision — Watch it opened. Then buy it.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const [bold, medium, photo] = await Promise.all([
    readFile(join(process.cwd(), "assets/DMSans-Bold.ttf")),
    readFile(join(process.cwd(), "assets/DMSans-Medium.ttf")),
    readFile(join(process.cwd(), "public/images/hero-show.jpg")),
  ]);
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: 1200, height: 630, display: "flex", background: "#121316", color: "#fff", fontFamily: "DM Sans", position: "relative" }}>
        <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", inset: 0, objectFit: "cover", opacity: 0.55 }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(90deg, rgba(18,19,22,0.96) 0%, rgba(18,19,22,0.85) 45%, rgba(18,19,22,0.15) 100%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, width: 720, height: 630 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "#F4371F", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l10-6.5-10-6.5Z" /></svg>
            </div>
            <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: -0.5 }}>AlphaVision</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>Watch it opened. Then buy it.</div>
            <div style={{ fontSize: 28, fontWeight: 500, color: "#B9BCC6", lineHeight: 1.3 }}>Live shopping in India, with the proof on camera.</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 20, fontWeight: 500, color: "#B9BCC6" }}>
            <div style={{ width: 10, height: 10, borderRadius: 10, background: "#F4371F" }} />
            alphavision.in
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "DM Sans", data: bold, weight: 700, style: "normal" },
        { name: "DM Sans", data: medium, weight: 500, style: "normal" },
      ],
    },
  );
}
