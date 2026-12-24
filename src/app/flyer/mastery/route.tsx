import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { NextRequest } from "next/server";
import { ImageResponse } from "next/og";
import QRCode from "qrcode";
import { masteryBundle, masteryPrograms, type MasteryRoute } from "@/content/mastery";
import { siteConfig } from "@/content/site";
import { absoluteUrl } from "@/lib/utils";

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
const soft = "#e4e2f2";

const accents: Record<MasteryRoute, string> = { "agent-mastery": violet, "app-mastery": green, "automation-mastery": gold };
/** The banner font has no ₦ glyph, so naira is written as NGN. */
const naira = (amount: number) => `NGN ${amount.toLocaleString("en-NG")}`;

const sizes = { portrait: [1080, 1350], story: [1080, 1920], landscape: [1200, 630] } as const;
type Format = keyof typeof sizes;

/** Short link printed on the banner; redirects to the Agent Mastery page with the bundle preselected (see next.config.ts). */
const LINK_PATH = "/Mastery";

/**
 * All-in-one banner for the 3 Mastery masterclasses and the bundle. /flyer/mastery, plus:
 *   ?format=portrait (1080×1350) | story (1080×1920) | landscape (1200×630)
 * No dates on the banner: students see their date and time after signing up. Names and prices come from src/content/mastery.ts. The QR code opens the /Mastery short link.
 */
export async function GET(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("format");
  const format: Format = requested === "story" || requested === "landscape" ? requested : "portrait";
  const [width, height] = sizes[format];
  const story = format === "story";
  const landscape = format === "landscape";

  const [[semibold, extrabold], photo, qrCode] = await Promise.all([
    fonts,
    portrait,
    QRCode.toDataURL(`${absoluteUrl(LINK_PATH)}?ref=qr`, { margin: 1, width: 360, color: { dark: ink, light: "#ffffff" } }),
  ]);

  const displayUrl = `${siteConfig.domain}${LINK_PATH}`;
  const single = masteryPrograms[0];
  const singlePrice = `$${single.price}`;
  const bundlePrice = `$${masteryBundle.price}`;

  const headlineSize = story ? 118 : landscape ? 66 : 100;
  const photoW = story ? 300 : landscape ? 300 : 280;
  const photoH = story ? 400 : landscape ? 420 : 340;
  const stickerSize = story ? 210 : landscape ? 170 : 200;

  const brandLogo = (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${green}, ${gold})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: ink,
          fontSize: 32,
          fontWeight: 800,
        }}
      >
        A
      </div>
      <div style={{ display: "flex", fontSize: 38, fontWeight: 800 }}>
        <span>AIMoni</span>
        <span style={{ color: green }}>Point</span>
      </div>
    </div>
  );

  const yearBadge = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        border: `3px solid ${gold}`,
        borderRadius: 18,
        padding: landscape ? "4px 16px" : "6px 22px",
        lineHeight: 1,
      }}
    >
      <span style={{ display: "flex", fontSize: landscape ? 13 : 17, fontWeight: 800, letterSpacing: 4, color: gold, textTransform: "uppercase", marginTop: 4 }}>New year</span>
      <span style={{ display: "flex", fontSize: landscape ? 40 : 54, fontWeight: 800, color: "#ffffff", letterSpacing: -1, marginTop: 2 }}>2027</span>
    </div>
  );

  const brandRow = (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      {brandLogo}
      {yearBadge}
    </div>
  );

  const labelPill = (
    <div
      style={{
        display: "flex",
        alignSelf: "flex-start",
        fontSize: landscape ? 19 : 25,
        fontWeight: 800,
        letterSpacing: 3,
        textTransform: "uppercase",
        color: ink,
        background: gold,
        padding: "8px 24px",
        borderRadius: 999,
      }}
    >
      Kick-start 2027 with AI hard skills
    </div>
  );

  const headlineBlock = (
    <div style={{ display: "flex", flexDirection: "column", fontSize: headlineSize, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>
      <span>Build AI that</span>
      <span style={{ color: green }}>businesses</span>
      <span style={{ color: gold }}>pay for.</span>
    </div>
  );

  const programRows = (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: story ? 16 : landscape ? 8 : 12 }}>
      {!landscape && (
        <div style={{ display: "flex", fontSize: 24, fontWeight: 800, letterSpacing: 3, textTransform: "uppercase", color: muted }}>
          3 days each · {singlePrice} each
        </div>
      )}
      {masteryPrograms.map((p, i) => (
        <div
          key={p.route}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: story ? "18px 20px" : landscape ? "8px 14px" : "12px 18px",
            borderRadius: 20,
            background: "rgba(255,255,255,0.07)",
            border: `2px solid ${accents[p.route]}66`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: landscape ? 32 : 40,
              height: landscape ? 32 : 40,
              borderRadius: 999,
              background: accents[p.route],
              color: ink,
              fontSize: landscape ? 18 : 22,
              fontWeight: 800,
            }}
          >
            {i + 1}
          </div>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <span style={{ display: "flex", fontSize: story ? 31 : landscape ? 22 : 30, fontWeight: 800, lineHeight: 1.1 }}>{p.name}</span>
            <span style={{ display: "flex", fontSize: story ? 24 : landscape ? 16 : 21, fontWeight: 600, color: muted }}>Live + downloadable video</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span style={{ display: "flex", fontSize: story ? 36 : landscape ? 22 : 30, fontWeight: 800, color: accents[p.route] }}>{singlePrice}</span>
            {p.priceNGN && (
              <span style={{ display: "flex", fontSize: story ? 20 : landscape ? 14 : 18, fontWeight: 600, color: muted }}>{naira(p.priceNGN)}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const photoBlock = (
    <div style={{ display: "flex", position: "relative", width: photoW + 10, height: photoH + 10 }}>
      {photo && (
        <div style={{ display: "flex", padding: 5, borderRadius: 40, background: `linear-gradient(160deg, ${violet}, ${green}, ${gold})` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={photo} alt="" width={photoW} height={photoH} style={{ objectFit: "cover", objectPosition: "top", borderRadius: 36 }} />
        </div>
      )}
      <div
        style={{
          position: "absolute",
          left: -Math.round(stickerSize * (story ? 0.2 : 0.5)),
          bottom: -Math.round(stickerSize * 0.12),
          width: stickerSize,
          height: stickerSize,
          borderRadius: 999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: `linear-gradient(135deg, ${gold}, #ffdf80)`,
          color: ink,
          transform: "rotate(-10deg)",
          boxShadow: "0 14px 34px rgba(0,0,0,0.5)",
        }}
      >
        <span style={{ fontSize: Math.round(stickerSize * 0.11), fontWeight: 800, letterSpacing: 2 }}>ALL 3 FOR</span>
        <span style={{ fontSize: Math.round(stickerSize * 0.3), fontWeight: 800, lineHeight: 1 }}>{bundlePrice}</span>
        {masteryBundle.priceNGN && (
          <span style={{ fontSize: Math.round(stickerSize * 0.1), fontWeight: 800, marginTop: 4 }}>{naira(masteryBundle.priceNGN)}</span>
        )}
      </div>
    </div>
  );

  const ctaCard = (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, padding: "22px 28px", borderRadius: 30, background: "#fff", color: ink }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", fontSize: story ? 54 : 46, fontWeight: 800, lineHeight: 1 }}>Register now</div>
        <div style={{ display: "flex", fontSize: story ? 32 : 30, fontWeight: 800, color: "#0f8a52" }}>{displayUrl}</div>
        <div style={{ display: "flex", fontSize: 22, fontWeight: 600, color: "#55526e" }}>
          With {siteConfig.owner.name} · WhatsApp {siteConfig.contact.whatsappDisplay}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qrCode} alt="" width={story ? 170 : 140} height={story ? 170 : 140} />
    </div>
  );

  const rings = [760, 540, 320].map((d) => (
    <div
      key={d}
      style={{
        position: "absolute",
        top: -d / 2 + 80,
        right: -d / 2 + 80,
        width: d,
        height: d,
        borderRadius: 999,
        border: `3px solid ${gold}`,
        opacity: 0.16,
      }}
    />
  ));

  const body = landscape ? (
    <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "space-between", gap: 120 }}>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, height: "100%", justifyContent: "space-between" }}>
        {brandRow}
        {labelPill}
        {headlineBlock}
        {programRows}
        <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: green }}>Register: {displayUrl}</div>
      </div>
      {photoBlock}
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
      {brandRow}
      {labelPill}
      {headlineBlock}
      <div style={{ display: "flex", fontSize: story ? 34 : 29, fontWeight: 600, color: soft, lineHeight: 1.3 }}>
        New year, new skills. Build AI agents, AI apps and AI automations in 3 live masterclasses, then turn them into income.
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: story ? 50 : 100 }}>
        {programRows}
        {photoBlock}
      </div>
      {ctaCard}
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          // Stories leave room for the app's own controls at the top and bottom.
          padding: story ? "150px 60px 210px" : landscape ? "36px 44px" : "48px 60px",
          background: ink,
          backgroundImage: `radial-gradient(circle at 100% 0%, ${gold}55, transparent 46%), radial-gradient(circle at 0% 45%, rgba(168,120,255,0.26), transparent 42%), radial-gradient(circle at 60% 100%, rgba(62,224,143,0.22), transparent 48%)`,
          color: "#f2f1fa",
          fontFamily: "Bricolage",
          overflow: "hidden",
        }}
      >
        {rings}
        {body}
      </div>
    ),
    {
      width,
      height,
      fonts: [
        { name: "Bricolage", data: semibold, weight: 600, style: "normal" },
        { name: "Bricolage", data: extrabold, weight: 800, style: "normal" },
      ],
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400" },
    },
  );
}
