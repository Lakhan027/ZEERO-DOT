/**
 * The preview picture shown when someone shares the website link
 * on WhatsApp, Facebook or LinkedIn. Generated at build time.
 * The logo comes from public/brand/ (made by `npm run brand`).
 */
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/content/site";

export const alt = "ZERO DOT Tech - More customers for your business, online. Website developer in Jaipur.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/zero-dot-logo-on-dark.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0A3D3D", padding: "56px 72px", color: "#fff", fontFamily: "sans-serif" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={480} height={105} alt="" style={{ marginLeft: -8 }} />
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.1, display: "flex", flexWrap: "wrap" }}>
            More customers for your business,&nbsp;<span style={{ color: "#FF7A59" }}>online</span>
          </div>
          <div style={{ fontSize: 28, color: "#CFE5E2" }}>Websites · Apps · WhatsApp Chatbots · Social Media Ads · Jaipur</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontSize: 24 }}>
          {["Free demo before you pay", "Ready in 7–15 days", site.phoneDisplay].map((t) => (
            <div key={t} style={{ background: "#146A6A", borderRadius: 999, padding: "10px 24px", display: "flex" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
