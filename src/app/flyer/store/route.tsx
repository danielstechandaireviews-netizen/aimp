import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { NextRequest } from "next/server";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/content/site";

const fontDir = join(process.cwd(), "src", "assets", "fonts");
const fonts = Promise.all([readFile(join(fontDir, "bricolage-600.woff")), readFile(join(fontDir, "bricolage-800.woff"))]);
const portrait = readFile(join(process.cwd(), "public", "images", "daniel-makonor.jpg"))
  .then((buf) => `data:image/jpeg;base64,${buf.toString("base64")}`)
  .catch(() => null);

const green = "#3ee08f";
const gold = "#f7c948";
const violet = "#a878ff";
const ink = "#100e22";
const muted = "#b9b6d3";

/** The site's logo mark (same as src/app/icon.svg). */
const logoMark = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${green}"/><stop offset="1" stop-color="${gold}"/></linearGradient></defs><rect width="32" height="32" rx="9" fill="url(#g)"/><g stroke="#12102a" stroke-width="1.6" stroke-linecap="round"><line x1="9" y1="22" x2="16" y2="10"/><line x1="16" y1="10" x2="23" y2="22"/><line x1="12" y1="17" x2="20" y2="17"/></g><g fill="#12102a"><circle cx="9" cy="22" r="2.2"/><circle cx="16" cy="10" r="2.2"/><circle cx="23" cy="22" r="2.2"/></g></svg>`,
).toString("base64")}`;

/**
 * Store banner for the AIMoniPoint Selfany store, in the 5:3 shape Selfany recommends (100 × 60).
 *   /flyer/store              1500 × 900 (sharp on every screen)
 *   /flyer/store?width=1000   any width from 100 to 3000; height is always 3/5 of it
 * At small sizes (under 400px wide) only the logo, name and domain are shown, as text would be unreadable.
 */
export async function GET(request: NextRequest) {
  const requested = Number(request.nextUrl.searchParams.get("width"));
  const width = Number.isFinite(requested) && requested >= 100 ? Math.min(Math.round(requested), 3000) : 1500;
  const height = Math.round((width * 3) / 5);
  const u = width / 1500; // scale everything from the 1500px design
  const compact = width < 400;

  const [[semibold, extrabold], photo] = await Promise.all([fonts, portrait]);

  const wordmark = (size: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.4 }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={logoMark} alt="" width={size * 1.5} height={size * 1.5} />
      <div style={{ display: "flex", fontSize: size, fontWeight: 800, letterSpacing: -size * 0.02 }}>
        <span>AIMoni</span>
        <span style={{ color: green }}>Point</span>
      </div>
    </div>
  );

  const background = {
    background: ink,
    backgroundImage: `radial-gradient(circle at 100% 0%, ${gold}40, transparent 45%), radial-gradient(circle at 0% 100%, rgba(168,120,255,0.30), transparent 50%), radial-gradient(circle at 55% 110%, rgba(62,224,143,0.22), transparent 45%)`,
    color: "#f2f1fa",
    fontFamily: "Bricolage",
  } as const;

  const content = compact ? (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", gap: Math.round(width * 0.05), ...background }}>
      {wordmark(Math.max(9, Math.round(width * 0.09)))}
      <div style={{ display: "flex", fontSize: Math.max(7, Math.round(width * 0.07)), fontWeight: 800, color: gold }}>Earn with AI skills</div>
    </div>
  ) : (
    <div style={{ display: "flex", width: "100%", height: "100%", position: "relative", overflow: "hidden", padding: `${70 * u}px ${80 * u}px`, ...background }}>
      {[900, 640, 380].map((d) => (
        <div
          key={d}
          style={{
            position: "absolute",
            top: -d * u * 0.5 + 60 * u,
            right: -d * u * 0.5 + 60 * u,
            width: d * u,
            height: d * u,
            borderRadius: 9999,
            border: `${3 * u}px solid ${gold}`,
            opacity: 0.14,
          }}
        />
      ))}

      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, height: "100%" }}>
        {wordmark(56 * u)}

        <div style={{ display: "flex", flexDirection: "column", gap: 18 * u }}>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 78 * u, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 * u }}>
            <span>Learn AI. Build with AI.</span>
            <span style={{ color: gold }}>Earn monthly with AI.</span>
          </div>
          <div style={{ display: "flex", fontSize: 36 * u, fontWeight: 600, color: muted }}>AI App Development · AI Agents · AI Automation</div>
        </div>

        <div style={{ display: "flex", gap: 16 * u }}>
          {[
            ["Live Masterclasses", violet],
            ["Bootcamps", green],
            ["1-on-1 Mentoring", gold],
          ].map(([label, color]) => (
            <div
              key={label}
              style={{
                display: "flex",
                fontSize: 30 * u,
                fontWeight: 800,
                color: ink,
                background: color,
                padding: `${12 * u}px ${26 * u}px`,
                borderRadius: 999,
              }}
            >
              {label}
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 38 * u, fontWeight: 800, color: green }}>{siteConfig.domain}</div>
      </div>

      {photo && (
        <div style={{ display: "flex", alignSelf: "center", marginLeft: 40 * u, padding: 6 * u, borderRadius: 44 * u, background: `linear-gradient(160deg, ${violet}, ${green}, ${gold})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photo}
            alt=""
            width={360 * u}
            height={600 * u}
            style={{ objectFit: "cover", objectPosition: "top", borderRadius: 40 * u }}
          />
        </div>
      )}
    </div>
  );

  return new ImageResponse(content, {
    width,
    height,
    fonts: [
      { name: "Bricolage", data: semibold, weight: 600, style: "normal" },
      { name: "Bricolage", data: extrabold, weight: 800, style: "normal" },
    ],
    headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
