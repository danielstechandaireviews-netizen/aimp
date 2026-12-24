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
const pink = "#ff6fa8";
const night = "#0b0a1c";
const ink = "#100e22";
const muted = "#b9b6d3";

const accents: Record<MasteryRoute, string> = { "agent-mastery": violet, "app-mastery": green, "automation-mastery": gold };
/** The banner font has no ₦ glyph, so naira is written as NGN. */
const naira = (amount: number) => `NGN ${amount.toLocaleString("en-NG")}`;

const sizes = { portrait: [1080, 1350], story: [1080, 1920], landscape: [1200, 630] } as const;
type Format = keyof typeof sizes;

/** Short link printed on the banner; redirects to the Agent Mastery page with the bundle preselected (see next.config.ts). */
const LINK_PATH = "/Mastery";

/** Same layout every time: a tiny seeded random generator for the confetti. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * New Year 2027 banner for the 3 Mastery masterclasses and the bundle. /flyer/new-year, plus:
 *   ?format=portrait (1080×1350) | story (1080×1920) | landscape (1200×630)
 * No dates on the banner: students see their date and time after signing up. Names and prices come from src/content/mastery.ts.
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
  const singlePrice = `$${masteryPrograms[0].price}`;
  const bundlePrice = `$${masteryBundle.price}`;

  // Confetti and sparkles, kept to the edges so text stays readable.
  const rand = seeded(2027);
  const confettiColors = [gold, green, violet, pink, "#ffffff"];
  const confetti = Array.from({ length: landscape ? 46 : 70 }, (_, i) => {
    const edge = rand();
    const x = edge < 0.5 ? rand() * width : rand() < 0.5 ? rand() * width * 0.06 : width - rand() * width * 0.06;
    const y = edge < 0.5 ? (rand() < 0.6 ? rand() * height * 0.16 : height - rand() * height * 0.06) : rand() * height;
    const w = 6 + rand() * 12;
    // Landscape is tight: confetti only along the outer border.
    if (landscape && y > 28 && y < height - 24 && x > 28 && x < width - 28) return null;
    return (
      <div
        key={`c${i}`}
        style={{
          position: "absolute",
          left: x,
          top: y,
          width: w,
          height: rand() < 0.3 ? w : w * 0.45,
          borderRadius: rand() < 0.3 ? 999 : 2,
          background: confettiColors[i % confettiColors.length],
          opacity: 0.35 + rand() * 0.5,
          transform: `rotate(${Math.round(rand() * 180)}deg)`,
        }}
      />
    );
  });

  // Two firework bursts behind the year.
  const burst = (cx: number, cy: number, r: number, color: string, key: string) =>
    Array.from({ length: 16 }, (_, i) => {
      const angle = (i / 16) * 360;
      return (
        <div
          key={`${key}${i}`}
          style={{
            position: "absolute",
            left: cx,
            top: cy - 2,
            width: r,
            height: 4,
            borderRadius: 4,
            background: `linear-gradient(90deg, transparent, ${color})`,
            transform: `rotate(${angle}deg)`,
            transformOrigin: "0% 50%",
            opacity: 0.55,
          }}
        />
      );
    });
  const fireworks = landscape
    ? [...burst(470, 120, 90, gold, "a"), ...burst(70, 520, 60, green, "b")]
    : [...burst(width - 100, story ? 290 : 175, 80, gold, "a"), ...burst(70, story ? 270 : 165, 55, violet, "b")];

  const yearSize = story ? 380 : landscape ? 190 : 330;

  const logo = (
    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: landscape ? 46 : 56,
          height: landscape ? 46 : 56,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${green}, ${gold})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: ink,
          fontSize: landscape ? 26 : 32,
          fontWeight: 800,
        }}
      >
        A
      </div>
      <div style={{ display: "flex", fontSize: landscape ? 30 : 38, fontWeight: 800 }}>
        <span>AIMoni</span>
        <span style={{ color: green }}>Point</span>
      </div>
    </div>
  );

  const beforeYou = (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <div style={{ display: "flex", width: landscape ? 36 : 60, height: 3, background: gold }} />
      <span style={{ display: "flex", fontSize: story ? 36 : landscape ? 20 : 32, fontWeight: 800, letterSpacing: landscape ? 6 : 10, color: gold }}>
        IS ALREADY BEFORE YOU
      </span>
      <div style={{ display: "flex", width: landscape ? 36 : 60, height: 3, background: gold }} />
    </div>
  );

  const year = (
    <div
      style={{
        display: "flex",
        fontSize: yearSize,
        fontWeight: 800,
        lineHeight: 0.88,
        letterSpacing: -yearSize * 0.04,
        backgroundImage: `linear-gradient(180deg, #fff3c4 0%, ${gold} 45%, #e0952a 100%)`,
        backgroundClip: "text",
        color: "transparent",
      }}
    >
      2027
    </div>
  );

  const caption = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: landscape ? "flex-start" : "center", gap: landscape ? 6 : 12 }}>
      <div style={{ display: "flex", fontSize: story ? 72 : landscape ? 38 : 62, fontWeight: 800, lineHeight: 1.05, color: "#ffffff", letterSpacing: -1 }}>
        What&apos;s your AI plan?
      </div>
      <div style={{ display: "flex", fontSize: story ? 38 : landscape ? 21 : 33, fontWeight: 600, color: "#e4e2f2" }}>Maximize AI for business profit.</div>
      <div style={{ display: "flex", fontSize: story ? 38 : landscape ? 21 : 33, fontWeight: 800, color: green }}>Learn new AI skills that pay you forever.</div>
    </div>
  );

  const avatar = (size: number) =>
    photo ? (
      <div style={{ display: "flex", padding: 4, borderRadius: 999, background: `linear-gradient(160deg, ${gold}, ${green})` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={size} height={size} style={{ objectFit: "cover", objectPosition: "top", borderRadius: 999 }} />
      </div>
    ) : null;

  const programCards = (
    <div style={{ display: "flex", flexDirection: landscape ? "column" : "row", gap: landscape ? 8 : 16 }}>
      {masteryPrograms.map((p) => (
        <div
          key={p.route}
          style={{
            display: "flex",
            flexDirection: landscape ? "row" : "column",
            alignItems: landscape ? "center" : "flex-start",
            justifyContent: "space-between",
            flex: landscape ? "none" : 1,
            gap: landscape ? 10 : 6,
            padding: story ? "24px 22px" : landscape ? "9px 16px" : "18px 20px",
            borderRadius: 22,
            background: "rgba(255,255,255,0.06)",
            borderTop: `6px solid ${accents[p.route]}`,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ display: "flex", fontSize: story ? 21 : landscape ? 13 : 18, fontWeight: 800, letterSpacing: 3, color: accents[p.route] }}>
              AI {p.name.split(" ")[0].toUpperCase()}
            </span>
            <span style={{ display: "flex", fontSize: story ? 34 : landscape ? 21 : 29, fontWeight: 800, lineHeight: 1.05 }}>Mastery</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: landscape ? "flex-end" : "flex-start" }}>
            <span style={{ display: "flex", fontSize: story ? 46 : landscape ? 24 : 40, fontWeight: 800, lineHeight: 1 }}>{singlePrice}</span>
            {p.priceNGN && (
              <span style={{ display: "flex", fontSize: story ? 21 : landscape ? 13 : 18, fontWeight: 600, color: muted, marginTop: 4 }}>{naira(p.priceNGN)}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  const bundleBar = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: story ? "20px 28px" : landscape ? "9px 18px" : "16px 26px",
        borderRadius: 999,
        background: `linear-gradient(90deg, ${gold}, #ffdf80)`,
        color: ink,
      }}
    >
      <span style={{ display: "flex", fontSize: story ? 34 : landscape ? 20 : 30, fontWeight: 800 }}>
        All 3 for {bundlePrice}
        {masteryBundle.priceNGN ? ` · ${naira(masteryBundle.priceNGN)}` : ""}
      </span>
      <span style={{ display: "flex", fontSize: story ? 24 : landscape ? 14 : 21, fontWeight: 800, letterSpacing: 1 }}>LIVE + DOWNLOADABLE VIDEO</span>
    </div>
  );

  const ctaCard = (
    <div style={{ display: "flex", alignItems: "center", gap: 22, padding: story ? "26px 30px" : "20px 26px", borderRadius: 30, background: "#fff", color: ink }}>
      {avatar(story ? 130 : 110)}
      <div style={{ display: "flex", flexDirection: "column", flex: 1, gap: 4 }}>
        <div style={{ display: "flex", fontSize: story ? 46 : 40, fontWeight: 800, lineHeight: 1 }}>Start 2027 right</div>
        <div style={{ display: "flex", fontSize: story ? 32 : 29, fontWeight: 800, color: "#0f8a52" }}>{displayUrl}</div>
        <div style={{ display: "flex", fontSize: story ? 22 : 20, fontWeight: 600, color: "#55526e" }}>
          With {siteConfig.owner.name} · WhatsApp {siteConfig.contact.whatsappDisplay}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={qrCode} alt="" width={story ? 160 : 130} height={story ? 160 : 130} />
    </div>
  );

  const body = landscape ? (
    <div style={{ display: "flex", flex: 1, gap: 44 }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 520 }}>
        {logo}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {year}
          {beforeYou}
        </div>
        {caption}
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {avatar(84)}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ display: "flex", fontSize: 15, fontWeight: 800, letterSpacing: 3, color: gold }}>AI MASTERY · 3 MASTERCLASSES</span>
            <span style={{ display: "flex", fontSize: 21, fontWeight: 800 }}>With {siteConfig.owner.name}</span>
          </div>
        </div>
        {programCards}
        {bundleBar}
        <div style={{ display: "flex", fontSize: 26, fontWeight: 800, color: green }}>Register: {displayUrl}</div>
      </div>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {logo}
        <span style={{ display: "flex", fontSize: story ? 24 : 21, fontWeight: 800, letterSpacing: 3, color: muted }}>AI MASTERY</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: story ? 20 : 12 }}>
        {year}
        {beforeYou}
      </div>
      {caption}
      <div style={{ display: "flex", flexDirection: "column", gap: story ? 20 : 14 }}>
        {programCards}
        {bundleBar}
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
          padding: story ? "150px 60px 210px" : landscape ? "34px 44px" : "48px 56px",
          background: night,
          backgroundImage: `radial-gradient(circle at 50% ${landscape ? "40%" : "26%"}, rgba(247,201,72,0.30), transparent ${landscape ? "38%" : "42%"}), radial-gradient(circle at 0% 100%, rgba(168,120,255,0.28), transparent 45%), radial-gradient(circle at 100% 85%, rgba(62,224,143,0.18), transparent 40%)`,
          color: "#f2f1fa",
          fontFamily: "Bricolage",
          overflow: "hidden",
        }}
      >
        {fireworks}
        {confetti}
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
