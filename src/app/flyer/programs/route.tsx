import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { NextRequest } from "next/server";
import { ImageResponse } from "next/og";
import QRCode from "qrcode";
import { communityOffer, nextStepOffers } from "@/content/next-steps";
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
const sky = "#5cc8ff";
const night = "#0b0a1c";
const ink = "#100e22";
const muted = "#b9b6d3";

const sizes = { portrait: [1080, 1350], story: [1080, 1920], landscape: [1200, 630] } as const;
type Format = keyof typeof sizes;

/** Bootcamp start date shown on the ?focus=bootcamp version. 2027-01-04 is a Monday. */
const BOOTCAMP_START = "Monday, January 4";

/** Where the banner sends people: the training page lists every programme. */
const LINK_PATH = "/training";

/** Same layout every time: a tiny seeded random generator for the confetti. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** The 4 programmes on the banner, in price order. Prices come from src/content/next-steps.ts. */
function offers() {
  const byId = Object.fromEntries(nextStepOffers.map((o) => [o.id, o]));
  const courses = byId["full-courses"];
  const bootcamp = byId["february-bootcamp"];
  const mentoring = byId["mentoring"];
  return [
    { tag: "Self-paced", name: "Full Courses", price: `$${courses.price}`, unit: "per route", accent: green },
    { tag: "1 month · live", name: "Bootcamp", price: `$${bootcamp.price}`, unit: "per route", accent: violet },
    { tag: "Personal", name: "1-on-1 Mentoring", price: `$${mentoring.price}`, unit: "programme", accent: gold },
    { tag: "Schools & teams", name: communityOffer.name, price: communityOffer.priceLabel, unit: "by agreement", accent: sky },
  ];
}

/**
 * New Year 2027 banner for AIMoniPoint's main programmes: Full Courses, Bootcamp, 1-on-1 Mentoring and Community Courses.
 * /flyer/programs, plus ?format=portrait (1080×1350) | story (1080×1920) | landscape (1200×630).
 * Same look as /flyer/new-year. The QR code opens /training.
 * Add ?focus=bootcamp for the version that features the January bootcamp, with the other 3 programmes below it.
 */
export async function GET(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("format");
  const format: Format = requested === "story" || requested === "landscape" ? requested : "portrait";
  const [width, height] = sizes[format];
  const story = format === "story";
  const landscape = format === "landscape";
  const focusBootcamp = request.nextUrl.searchParams.get("focus") === "bootcamp";

  const [[semibold, extrabold], photo, qrCode] = await Promise.all([
    fonts,
    portrait,
    QRCode.toDataURL(`${absoluteUrl(LINK_PATH)}?ref=qr`, { margin: 1, width: 360, color: { dark: ink, light: "#ffffff" } }),
  ]);

  const displayUrl = `${siteConfig.domain}${LINK_PATH}`;
  const items = offers();

  // Confetti, kept to the edges so text stays readable.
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

  const burst = (cx: number, cy: number, r: number, color: string, key: string) =>
    Array.from({ length: 16 }, (_, i) => (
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
          transform: `rotate(${(i / 16) * 360}deg)`,
          transformOrigin: "0% 50%",
          opacity: 0.55,
        }}
      />
    ));
  const fireworks = landscape
    ? [...burst(470, 120, 90, gold, "a"), ...burst(70, 520, 60, green, "b")]
    : [...burst(width - 100, story ? 290 : 175, 80, gold, "a"), ...burst(70, story ? 270 : 165, 55, violet, "b")];

  const yearSize = focusBootcamp ? (story ? 280 : landscape ? 150 : 200) : story ? 340 : landscape ? 170 : 270;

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
      <span style={{ display: "flex", fontSize: story ? 34 : landscape ? 19 : 30, fontWeight: 800, letterSpacing: landscape ? 6 : 10, color: gold }}>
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
    <div style={{ display: "flex", flexDirection: "column", alignItems: landscape ? "flex-start" : "center", gap: landscape ? 4 : 10 }}>
      <div style={{ display: "flex", fontSize: story ? 68 : landscape ? 36 : 56, fontWeight: 800, lineHeight: 1.05, color: "#ffffff", letterSpacing: -1 }}>
        What&apos;s your AI plan?
      </div>
      <div style={{ display: "flex", fontSize: story ? 36 : landscape ? 20 : 30, fontWeight: 800, color: green }}>Learn new AI skills that pay you forever.</div>
    </div>
  );

  const card = (o: ReturnType<typeof offers>[number]) => (
    <div
      key={o.name}
      style={{
        display: "flex",
        flexDirection: landscape ? "row" : "column",
        alignItems: landscape ? "center" : "flex-start",
        justifyContent: "space-between",
        width: landscape ? "100%" : "48.8%",
        gap: landscape ? 10 : 4,
        padding: story ? "24px 24px" : landscape ? "8px 16px" : "18px 22px",
        borderRadius: 22,
        background: "rgba(255,255,255,0.06)",
        borderLeft: `7px solid ${o.accent}`,
      }}
    >
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ display: "flex", fontSize: story ? 20 : landscape ? 12 : 17, fontWeight: 800, letterSpacing: 3, color: o.accent, textTransform: "uppercase" }}>
          {o.tag}
        </span>
        <span style={{ display: "flex", fontSize: story ? 36 : landscape ? 21 : 31, fontWeight: 800, lineHeight: 1.1 }}>{o.name}</span>
      </div>
      <div style={{ display: "flex", flexDirection: landscape ? "column" : "row", alignItems: landscape ? "flex-end" : "baseline", gap: landscape ? 0 : 10, marginTop: landscape ? 0 : 6 }}>
        <span style={{ display: "flex", fontSize: story ? 50 : landscape ? 24 : 42, fontWeight: 800, lineHeight: 1 }}>{o.price}</span>
        <span style={{ display: "flex", fontSize: story ? 21 : landscape ? 12 : 18, fontWeight: 600, color: muted }}>{o.unit}</span>
      </div>
    </div>
  );

  const offerGrid = (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: landscape ? 7 : story ? 20 : 16, rowGap: landscape ? 7 : story ? 20 : 16 }}>
      {items.map(card)}
    </div>
  );

  const routesBar = (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: story ? "20px 28px" : landscape ? "8px 18px" : "15px 26px",
        borderRadius: 999,
        background: `linear-gradient(90deg, ${gold}, #ffdf80)`,
        color: ink,
      }}
    >
      <span style={{ display: "flex", fontSize: story ? 28 : landscape ? 16 : 25, fontWeight: 800 }}>AI Apps · AI Automation · AI Agents</span>
      <span style={{ display: "flex", fontSize: story ? 22 : landscape ? 12 : 19, fontWeight: 800, letterSpacing: 1 }}>100% ONLINE · WORLDWIDE</span>
    </div>
  );

  const avatar = (size: number) =>
    photo ? (
      <div style={{ display: "flex", padding: 4, borderRadius: 999, background: `linear-gradient(160deg, ${gold}, ${green})` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo} alt="" width={size} height={size} style={{ objectFit: "cover", objectPosition: "top", borderRadius: 999 }} />
      </div>
    ) : null;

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

  // ?focus=bootcamp: the bootcamp as one large card, the rest as a compact row.
  const bootcamp = items.find((o) => o.name === "Bootcamp")!;
  const others = items.filter((o) => o !== bootcamp);
  const routeChip = (label: string, color: string) => (
    <div
      key={label}
      style={{
        display: "flex",
        alignItems: "center",
        gap: landscape ? 6 : 10,
        padding: story ? "10px 18px" : landscape ? "4px 10px" : "8px 15px",
        borderRadius: 999,
        background: "rgba(255,255,255,0.08)",
        border: `2px solid ${color}`,
        fontSize: story ? 25 : landscape ? 13 : 21,
        fontWeight: 800,
      }}
    >
      <div style={{ display: "flex", width: landscape ? 8 : 12, height: landscape ? 8 : 12, borderRadius: 999, background: color }} />
      {label}
    </div>
  );
  const featuredBootcamp = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        padding: 4,
        borderRadius: landscape ? 22 : 30,
        backgroundImage: `linear-gradient(135deg, ${gold}, ${violet}, ${green})`,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: story ? 18 : landscape ? 7 : 13,
          padding: story ? "28px 30px" : landscape ? "12px 18px" : "22px 26px",
          borderRadius: landscape ? 19 : 27,
          background: "#151331",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              padding: story ? "8px 20px" : landscape ? "3px 12px" : "6px 16px",
              borderRadius: 999,
              background: gold,
              color: ink,
              fontSize: story ? 25 : landscape ? 13 : 21,
              fontWeight: 800,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            Starts {BOOTCAMP_START}
          </div>
          <span style={{ display: "flex", fontSize: story ? 21 : landscape ? 11 : 18, fontWeight: 800, letterSpacing: 3, color: muted }}>LIVE · 1 MONTH</span>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ display: "flex", fontSize: story ? 30 : landscape ? 15 : 25, fontWeight: 800, color: gold }}>January 2027</span>
            <span style={{ display: "flex", fontSize: story ? 62 : landscape ? 30 : 52, fontWeight: 800, lineHeight: 1, letterSpacing: -1 }}>AI Bootcamp</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span style={{ display: "flex", fontSize: story ? 70 : landscape ? 34 : 58, fontWeight: 800, lineHeight: 1, color: gold }}>{bootcamp.price}</span>
            <span style={{ display: "flex", fontSize: story ? 23 : landscape ? 12 : 19, fontWeight: 600, color: muted }}>per route</span>
          </div>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: landscape ? 6 : 10 }}>
          {routeChip("AI Apps", green)}
          {routeChip("AI Automation", gold)}
          {routeChip("AI Agents", violet)}
        </div>
        <span style={{ display: "flex", fontSize: story ? 24 : landscape ? 12 : 20, fontWeight: 600, color: "#e4e2f2" }}>
          Pick your route · build real projects with feedback · 100% online, worldwide
        </span>
      </div>
    </div>
  );
  const smallCard = (o: (typeof items)[number]) => (
    <div
      key={o.name}
      style={{
        display: "flex",
        flexDirection: landscape ? "row" : "column",
        alignItems: landscape ? "center" : "flex-start",
        justifyContent: "space-between",
        flex: landscape ? "none" : 1,
        padding: story ? "18px 20px" : landscape ? "6px 14px" : "14px 18px",
        borderRadius: 18,
        background: "rgba(255,255,255,0.06)",
        borderTop: landscape ? "none" : `5px solid ${o.accent}`,
        borderLeft: landscape ? `5px solid ${o.accent}` : "none",
      }}
    >
      <span style={{ display: "flex", fontSize: story ? 25 : landscape ? 15 : 21, fontWeight: 800, lineHeight: 1.1 }}>{o.name}</span>
      <div style={{ display: "flex", alignItems: "baseline", gap: 6, marginTop: landscape ? 0 : 6 }}>
        <span style={{ display: "flex", fontSize: story ? 34 : landscape ? 17 : 29, fontWeight: 800, color: o.accent }}>{o.price}</span>
        {o.price.startsWith("$") && (
          <span style={{ display: "flex", fontSize: story ? 17 : landscape ? 10 : 14, fontWeight: 600, color: muted }}>{o.unit}</span>
        )}
      </div>
    </div>
  );
  const offersBlock = focusBootcamp ? (
    <div style={{ display: "flex", flexDirection: "column", gap: landscape ? 7 : story ? 20 : 14 }}>
      {featuredBootcamp}
      <span style={{ display: "flex", fontSize: story ? 21 : landscape ? 11 : 17, fontWeight: 800, letterSpacing: 3, color: muted }}>ALSO AVAILABLE</span>
      <div style={{ display: "flex", flexDirection: landscape ? "column" : "row", gap: landscape ? 5 : 12 }}>{others.map(smallCard)}</div>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", gap: landscape ? 7 : story ? 20 : 14 }}>
      {offerGrid}
      {routesBar}
    </div>
  );

  const body = landscape ? (
    <div style={{ display: "flex", flex: 1, gap: 44 }}>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 500 }}>
        {logo}
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {year}
          {beforeYou}
        </div>
        {caption}
      </div>
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {avatar(70)}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ display: "flex", fontSize: 14, fontWeight: 800, letterSpacing: 3, color: gold }}>{focusBootcamp ? "JANUARY AI BOOTCAMP" : "COURSES · BOOTCAMP · MENTORING"}</span>
            <span style={{ display: "flex", fontSize: 20, fontWeight: 800 }}>With {siteConfig.owner.name}</span>
          </div>
        </div>
        {offersBlock}
        <div style={{ display: "flex", fontSize: 24, fontWeight: 800, color: green }}>{focusBootcamp ? "Register" : "See all"}: {displayUrl}</div>
      </div>
    </div>
  ) : (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {logo}
        <span style={{ display: "flex", fontSize: story ? 24 : 21, fontWeight: 800, letterSpacing: 3, color: muted }}>AI TRAINING</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: story ? 20 : 12 }}>
        {year}
        {beforeYou}
      </div>
      {caption}
      {offersBlock}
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
          backgroundImage: `radial-gradient(circle at 50% ${landscape ? "40%" : "22%"}, rgba(247,201,72,0.30), transparent ${landscape ? "38%" : "40%"}), radial-gradient(circle at 0% 100%, rgba(168,120,255,0.28), transparent 45%), radial-gradient(circle at 100% 85%, rgba(62,224,143,0.18), transparent 40%)`,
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
