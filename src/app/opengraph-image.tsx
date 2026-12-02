import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { profile } from "@/content/profile";

export const alt = `${profile.name}: ${profile.headline.lead} ${profile.headline.rest}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fonts = join(process.cwd(), "node_modules/geist/dist/fonts");
const [medium, mono] = await Promise.all([
  readFile(join(fonts, "geist-sans/Geist-Medium.ttf")),
  readFile(join(fonts, "geist-mono/GeistMono-Regular.ttf")),
]);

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
          padding: "72px 80px",
          background: "#0a0a0b",
          backgroundImage: "linear-gradient(90deg, #ffffff08 1px, transparent 1px)",
          backgroundSize: "120px 100%",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Geist Mono", fontSize: 24, color: "#a0a0a8" }}>
          <div style={{ width: 12, height: 12, borderRadius: 12, background: "#3dd68c" }} />
          {profile.status}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div style={{ fontSize: 76, color: "#ededef", letterSpacing: "-0.04em", lineHeight: 1 }}>{profile.name}</div>
          <div style={{ fontSize: 40, color: "#a0a0a8", letterSpacing: "-0.03em", lineHeight: 1.15, maxWidth: 980 }}>
            {`${profile.headline.lead} ${profile.headline.rest}`}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Geist Mono", fontSize: 22, color: "#7c7c86" }}>
          <span>uw informatics &apos;28</span>
          <span>seattle, wa</span>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Geist", data: medium, weight: 500, style: "normal" },
        { name: "Geist Mono", data: mono, weight: 400, style: "normal" },
      ],
    },
  );
}
