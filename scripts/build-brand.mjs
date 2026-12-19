/**
 * ============================================================
 *  ZERO DOT Tech logo builder - the ONE place the logo is drawn.
 *  Run:  npm run brand
 *
 *  The logo:
 *   - a slanted metallic "ZD" monogram with a glowing orange orbit around it
 *     (the orbit's upper half passes behind the letters, the lower half in front)
 *   - a glossy orange dot after the monogram
 *   - the wordmark "ZERO DOT" where the O of DOT is a glossy orange ball
 *   - a thin "Tech" with a line on each side
 *  The letters are drawn as shapes (no font needed), so the logo looks the same everywhere.
 *
 *  Versions it writes (all in public/brand/):
 *    zero-dot-logo*            horizontal, used on the website, emails and share picture
 *    zero-dot-mark*            the ZD monogram alone (small spaces, phone header)
 *    zero-dot-logo-stacked*    centred, for social media, print, signboards
 *    zero-dot-icon*            square icon (WhatsApp / Google profile photo, home screen)
 *  and the browser-tab icon (src/app/icon.svg) and iPhone icon (src/app/apple-icon.png).
 *  To tweak the logo (colours, thickness, spacing), edit this file and run it again.
 * ============================================================
 */
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/* ---------- Colours ---------- */
const C = {
  brand: "#0E5E5E", // site teal
  brandDark: "#0A3D3D",
  black: "#050505",
  white: "#FFFFFF",
};

/** Colour sets: "dark" is for dark or teal backgrounds, "light" for white paper. */
const tones = {
  dark: {
    metal: [[0, "#FFFFFF"], [0.38, "#D7DCE4"], [0.52, "#F8FAFC"], [1, "#A3ACB9"]], // brushed-metal letters
    word: "#FFFFFF",
    tech: "#F1F3F5",
    orbit: ["#FFD23A", "#FF8A00", "#FF6A00"],
    ball: ["#FFD98A", "#FF9A1F", "#F25C00"],
    glow: "#FF8A00", // soft light around the orbit and balls (dark backgrounds only)
    shadow: true,
  },
  light: {
    metal: [[0, "#1F5961"], [0.4, "#0E3439"], [0.55, "#256068"], [1, "#07232A"]],
    word: "#0B2B2E",
    tech: "#3E5654",
    orbit: ["#FFB300", "#FF8A00", "#F05A00"],
    ball: ["#FFC866", "#FF8A00", "#E24E00"],
    glow: null,
    shadow: false,
  },
};
const toneOf = (name) => (name === "light" ? tones.light : tones.dark);

const n = (v) => Number(v.toFixed(2));
const stopList = (list) => list.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("");
const lin = (id, list, attrs = "") =>
  `<linearGradient id="${id}" ${attrs}>${stopList(list.map((c, i) => [i / (list.length - 1), c]))}</linearGradient>`;
const linAt = (id, pairs, attrs = "") => `<linearGradient id="${id}" ${attrs}>${stopList(pairs)}</linearGradient>`;
const ballGrad = (id, list) =>
  `<radialGradient id="${id}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="${list[0]}"/><stop offset=".5" stop-color="${list[1]}"/><stop offset="1" stop-color="${list[2]}"/></radialGradient>`;
const blur = (id, std) => `<filter id="${id}" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="${std}"/></filter>`;

/** A glossy ball: soft glow, shaded sphere and a small shine. glow = { id, color } or null. */
function ball(cx, cy, r, grad, glow) {
  return (
    (glow ? `<circle cx="${cx}" cy="${cy}" r="${n(r * 1.3)}" fill="${glow.color}" opacity=".5" filter="url(#${glow.id})"/>` : "") +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${grad})"/>` +
    `<ellipse cx="${n(cx - r * 0.3)}" cy="${n(cy - r * 0.4)}" rx="${n(r * 0.4)}" ry="${n(r * 0.22)}" transform="rotate(-32 ${n(cx - r * 0.3)} ${n(cy - r * 0.4)})" fill="#fff" opacity=".55"/>`
  );
}

/* ---------- The ZD monogram with its orbit ---------- */
// Letters drawn upright (cap height 100) and leaned with skewX. The D has no stem: its top and
// bottom bars flow out of the Z's bars, so the two letters read as one shape.
const Z = `M0 0H80V24L32 76H80V100H0V76L48 24H0Z`;
const D = `M64 12H128C158 12 172 30 172 50C172 70 158 88 128 88H64`;
const SKEW = -14;

// rx, ry = size of the orbit; tu / tl = how thick its upper (back) and lower (front) halves are
const MARK_BIG = { cx: 150, cy: 78, ls: 0.9, rx: 140, ry: 38, tu: 6, tl: 16, rot: -24, dot: [262, 116, 11], glow: 4, sh: 3 };
const MARK_ICON = { cx: 32, cy: 33, ls: 0.255, rx: 30, ry: 9, tu: 1.8, tl: 3.8, rot: -24, dot: [53, 47.5, 3.6], glow: 0.9, sh: 0.8 };

/** One half of the orbit as a crescent with pointed tips. up = upper half. */
function crescent(rx, ry, thick, up) {
  return up
    ? `M${-rx} 0A${rx} ${ry} 0 0 1 ${rx} 0A${rx} ${n(ry - thick)} 0 0 0 ${-rx} 0Z`
    : `M${-rx} 0A${rx} ${ry} 0 0 0 ${rx} 0A${rx} ${n(ry - thick)} 0 0 1 ${-rx} 0Z`;
}

/** The monogram. `id` keeps gradient names unique when several logos sit in one file. */
function mark(tone, id, c) {
  const t = toneOf(tone);
  const up = crescent(c.rx, c.ry, c.tu, true);
  const low = crescent(c.rx, c.ry, c.tl, false);
  const place = `translate(${c.cx} ${c.cy}) rotate(${c.rot})`;
  const glow = t.glow ? { id: `${id}g`, color: t.glow } : null;
  const letters = `<path d="${Z}" fill="url(#${id}l)"/><path d="${D}" fill="none" stroke="url(#${id}l)" stroke-width="24"/>`;
  const lettersAt = `translate(${c.cx} ${c.cy}) scale(${c.ls}) skewX(${SKEW}) translate(-92 -50)`;
  const flat = `<path d="${Z}"/><path d="${D}" fill="none" stroke="#000" stroke-width="24"/>`;
  return {
    defs:
      lin(`${id}o`, t.orbit, `gradientUnits="userSpaceOnUse" x1="${-c.rx}" y1="0" x2="${c.rx}" y2="0"`) +
      linAt(`${id}l`, t.metal, 'gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="184" y2="100"') +
      ballGrad(`${id}b`, t.ball) +
      blur(`${id}g`, c.glow) +
      blur(`${id}s`, c.sh * 1.6),
    body:
      // glow around the whole orbit
      (glow ? `<g transform="${place}" opacity=".55" filter="url(#${id}g)"><path d="${up}" fill="${t.glow}"/><path d="${low}" fill="${t.glow}"/></g>` : "") +
      // upper half of the orbit, behind the letters
      `<g transform="${place}"><path d="${up}" fill="url(#${id}o)"/></g>` +
      // soft shadow under the letters, then the letters
      (t.shadow ? `<g transform="translate(0 ${c.sh * 2})" opacity=".5" filter="url(#${id}s)"><g transform="${lettersAt}" fill="#000">${flat}</g></g>` : "") +
      `<g transform="${lettersAt}">${letters}</g>` +
      // lower half of the orbit, in front of the letters
      `<g transform="${place}"><path d="${low}" fill="url(#${id}o)"/></g>` +
      ball(c.dot[0], c.dot[1], c.dot[2], `${id}b`, glow),
  };
}

/* ---------- Wordmark letters (cap height 60, wide and bold) ---------- */
const L = {
  Z: (w, c) => `<path fill="${c}" d="M0 0H${w}V12L18 48H${w}V60H0V48L${w - 18} 12H0Z"/>`,
  E: (w, c) => `<path fill="${c}" d="M0 0H${w}V12H12V24H${w - 8}V36H12V48H${w}V60H0Z"/>`,
  R: (w, c) =>
    `<path fill="none" stroke="${c}" stroke-width="12" d="M6 60V6H${w - 21}A15 15 0 0 1 ${w - 21} 36H6"/><path fill="${c}" d="M${w - 35} 36H${w - 19}L${w} 60H${w - 16}Z"/>`,
  O: (w, c) => `<rect x="6" y="6" width="${w - 12}" height="48" rx="22" fill="none" stroke="${c}" stroke-width="12"/>`,
  D: (w, c) => `<path fill="none" stroke="${c}" stroke-width="12" d="M6 6H${w - 30}A24 24 0 0 1 ${w - 30} 54H6Z"/>`,
  T: (w, c) => `<path fill="none" stroke="${c}" stroke-width="12" d="M0 6H${w}M${w / 2} 6V60"/>`,
  BALL: (w, _c, ballId, glow) => ball(w / 2, 30, w / 2, ballId, glow),
};
const WORD = [["Z", 52], ["E", 46], ["R", 52], ["O", 58], 32, ["D", 54], ["BALL", 56], ["T", 52]];
const GAP = 12;
const WORD_WIDTH = 52 + 46 + 52 + 58 + 3 * GAP + 32 + 54 + 56 + 52 + 2 * GAP;

function wordmark(color, ballId, glow) {
  let x = 0;
  let out = "";
  WORD.forEach((it) => {
    if (typeof it === "number") {
      x += it - GAP;
      return;
    }
    const [ch, w] = it;
    out += `<g transform="translate(${n(x)} 0)">${L[ch](w, color, ballId, glow)}</g>`;
    x += w + GAP;
  });
  return out;
}

/* ---------- "Tech" in thin letters (cap height 30) ---------- */
const TECH = [
  ["M0 1.5H22M11 1.5V30", 22],
  ["M1.5 20H18.5A8.5 8.5 0 1 0 16 26", 20],
  ["M16 14A8.5 8.5 0 1 0 16 26", 18],
  ["M1.5 0V30M1.5 21C1.5 10 16.5 10 16.5 21V30", 18],
];
const TECH_GAP = 15;
const TECH_WIDTH = TECH.reduce((s, [, w]) => s + w, 0) + TECH_GAP * 3;
function tech(color) {
  let x = 0;
  return TECH.map(([d, w]) => {
    const g = `<path transform="translate(${x} 0)" d="${d}" fill="none" stroke="${color}" stroke-width="3"/>`;
    x += w + TECH_GAP;
    return g;
  }).join("");
}

/* ---------- The logos ---------- */
const svgWrap = (w, h, inner, defs, background) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="ZERO DOT Tech">\n<title>ZERO DOT Tech</title>${background ? `<rect width="${w}" height="${h}" fill="${background}"/>` : ""}\n<defs>${defs}</defs>\n${inner}\n</svg>`;

/** Centred logo: monogram on top, wordmark below, "Tech" with side lines. */
const STACK = { w: 520, h: 312 };
function stacked(tone, { background } = {}) {
  const t = toneOf(tone);
  const m = mark(tone, "s", MARK_BIG);
  const id = "sbw";
  const glow = t.glow ? { id: "sgw", color: t.glow } : null;
  const techX = (STACK.w - TECH_WIDTH) / 2;
  const line = (x1, x2) => `<path d="M${n(x1)} 283H${n(x2)}" stroke="${t.tech}" stroke-width="1.6" opacity=".7"/>`;
  return svgWrap(
    STACK.w,
    STACK.h,
    `<g transform="translate(${(STACK.w - 300) / 2} 4)">${m.body}</g>` +
      `<g transform="translate(${(STACK.w - WORD_WIDTH) / 2} 182)">${wordmark(t.word, id, glow)}</g>` +
      `<g transform="translate(${n(techX)} 268)">${tech(t.tech)}</g>` +
      line(techX - 88, techX - 20) +
      line(techX + TECH_WIDTH + 20, techX + TECH_WIDTH + 88),
    m.defs + ballGrad(id, t.ball) + blur("sgw", 5),
    background,
  );
}

/** Wide logo for the website: monogram left, wordmark and "Tech" right. */
const WIDE = { h: 100, ms: 0.62, ws: 0.56 };
WIDE.tx = Math.ceil(300 * WIDE.ms) + 8;
WIDE.w = Math.ceil(WIDE.tx + WORD_WIDTH * WIDE.ws) + 4;
function horizontal(tone, { background } = {}) {
  const t = toneOf(tone);
  const m = mark(tone, "h", MARK_BIG);
  const id = "hbw";
  const glow = t.glow ? { id: "hgw", color: t.glow } : null;
  const techW = TECH_WIDTH * WIDE.ws;
  return svgWrap(
    WIDE.w,
    WIDE.h,
    `<g transform="translate(0 3) scale(${WIDE.ms})">${m.body}</g>` +
      `<g transform="translate(${WIDE.tx} 15) scale(${WIDE.ws})">${wordmark(t.word, id, glow)}</g>` +
      `<g transform="translate(${WIDE.tx + 1} 58) scale(${WIDE.ws})">${tech(t.tech)}</g>` +
      `<path d="M${n(WIDE.tx + techW + 12)} 66.5H${n(WIDE.tx + WORD_WIDTH * WIDE.ws)}" stroke="${t.tech}" stroke-width="1" opacity=".7"/>`,
    m.defs + ballGrad(id, t.ball) + blur("hgw", 5),
    background,
  );
}

/** Just the monogram (for tight spaces such as the phone header). */
function markOnly(tone, { background } = {}) {
  const m = mark(tone, "m", MARK_BIG);
  return svgWrap(300, 150, m.body, m.defs, background);
}

/** Square icon: monogram on teal. */
function icon({ rounded = true } = {}) {
  const m = mark("dark", "i", MARK_ICON);
  return svgWrap(
    64,
    64,
    `<rect width="64" height="64" rx="${rounded ? 15 : 0}" fill="url(#iq)"/>${m.body}`,
    m.defs + `<linearGradient id="iq" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.brand}"/><stop offset="1" stop-color="${C.brandDark}"/></linearGradient>`,
  );
}

/* ---------- Write files ---------- */
async function out(rel, content) {
  const file = join(root, rel);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, content);
  console.log("  wrote", rel);
}
const png = (svg, width) => sharp(Buffer.from(svg), { density: 600 }).resize({ width }).png({ compressionLevel: 9 }).toBuffer();

console.log("Building ZERO DOT Tech logo files…");
for (const f of await readdir(join(root, "public/brand")).catch(() => [])) {
  if (f.startsWith("kar-") || f.startsWith("zero-dot-")) await rm(join(root, "public/brand", f), { force: true });
}

// Website (SVG)
await out("public/brand/zero-dot-logo.svg", horizontal("light"));
await out("public/brand/zero-dot-logo-on-teal.svg", horizontal("dark"));
await out("public/brand/zero-dot-logo-on-dark.svg", horizontal("dark"));
await out("public/brand/zero-dot-mark.svg", markOnly("light"));
await out("public/brand/zero-dot-mark-on-teal.svg", markOnly("dark"));
await out("public/brand/zero-dot-logo-stacked.svg", stacked("light"));
await out("public/brand/zero-dot-logo-stacked-on-dark.svg", stacked("dark"));
await out("public/brand/zero-dot-icon.svg", icon());

// Browser tab icon + iPhone icon (Next.js picks these up automatically)
await out("src/app/icon.svg", icon());
await out("src/app/apple-icon.png", await png(icon({ rounded: false }), 180));

// PNGs for print, social media, emails and the share picture
await out("public/brand/zero-dot-logo.png", await png(horizontal("light"), 2000)); // transparent, for white paper
await out("public/brand/zero-dot-logo-white-bg.png", await png(horizontal("light", { background: "#FFFFFF" }), 2000));
await out("public/brand/zero-dot-logo-on-dark.png", await png(horizontal("dark", { background: C.brandDark }), 1200));
await out("public/brand/zero-dot-logo-email.png", await png(horizontal("dark", { background: C.brandDark }), 460)); // shown at 230 wide
await out("public/brand/zero-dot-logo-stacked.png", await png(stacked("light"), 2000)); // transparent
await out("public/brand/zero-dot-logo-stacked-on-black.png", await png(stacked("dark", { background: C.black }), 2000)); // like the black sample
await out("public/brand/zero-dot-logo-stacked-on-dark.png", await png(stacked("dark", { background: C.brandDark }), 2000));
await out("public/brand/zero-dot-icon-512.png", await png(icon({ rounded: false }), 512)); // WhatsApp / Google profile photo
await out("public/brand/zero-dot-icon-192.png", await png(icon({ rounded: false }), 192));
console.log(`Done. Wide logo ${WIDE.w} x ${WIDE.h} (ratio ${(WIDE.w / WIDE.h).toFixed(3)}), mark 300 x 150 (ratio 2), stacked ${STACK.w} x ${STACK.h}`);
