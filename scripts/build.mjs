/* Builds every static README panel in ./assets as a self-contained SVG.
   All text is converted to vector paths (fonts baked in), so the panels
   render identically on GitHub, mobile, and dark mode.

   Run:  npm install && npm run build
   Edit the CONTENT block below; nothing else needs to change. */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import opentype from "opentype.js";
import sharp from "sharp";

const here = path.dirname(fileURLToPath(import.meta.url));
const out = path.join(here, "..", "assets");
fs.mkdirSync(out, { recursive: true });

/* ------------------------------------------------------------------ CONTENT */
const PORTFOLIO = "https://portfolio-chi-inky-84.vercel.app";
const GITHUB = "https://github.com/parthpawar1117";

const C = {
  eyebrow: ["ENGINEER", "BUILDER", "FOUNDER"],
  first: "Parth",
  last: "Pawar",
  tagline:
    "I build intelligent products and turn ideas into impact — machine learning, practical products, and technology that solves real problems.",
  role: "AI/ML engineering student",

  aboutHead: "I turn ideas|into impact.",
  about: [
    "I like understanding the problem before reaching for a tool. Then I build, test, learn from what breaks, and keep improving — across machine learning, HCI research, and engineering.",
    "I co-founded FundNexus, run operations for a campus D2C venture, and invented AdvanceMask, which represented India at Jigyasa 2022.",
  ],
  currently: [
    { role: "Co-Founder & CMO", org: "FundNexus Pvt. Ltd.", when: "2025 – now" },
    { role: "Head of Operations", org: "D2C Operations", when: "2025 – now" },
    { role: "Innovator", org: "AdvanceMask", when: "2020 – now" },
    { role: "Based in", org: "Pune, India", when: "" },
  ],

  workHead: "Systems I built.|Each one runs.",
  workSub: "Machine learning, healthcare, crypto and on-device AI — each card opens its live demo or source.",

  projects: [
    {
      slug: "redlist",
      status: "live",
      metric: ["OUT-OF-SAMPLE AUC", "0.748"],
      kind: "MACHINE LEARNING · RISK MODEL",
      year: "2026",
      name: "The Crypto Red List",
      blurb: "IUCN-style extinction risk for the top 500 coins: a calibrated chance of vanishing in 12 months, AUC 0.748 on unseen years.",
      chips: ["TypeScript", "Logistic regression", "CoinMarketCap"],
      cta: "Open live demo",
    },
    {
      slug: "voicelens",
      status: "shipped",
      metric: ["VOICE NOTE TO TEXT", "0.17–0.25 s"],
      kind: "SMART GLASSES · SPEECH",
      year: "2026",
      name: "VoiceLens",
      blurb: "Telegram voice notes as text on Even G2 glasses in about 0.2 s; reply by speaking, in the sender's format.",
      chips: ["Python", "faster-whisper", "Even G2 SDK"],
      cta: "View project",
    },
    {
      slug: "wardpulse",
      status: "live",
      metric: ["EARLY WARNING", "18.5 min"],
      kind: "HEALTHCARE · SIGNAL PROCESSING",
      year: "2026",
      name: "WardPulse",
      blurb: "Offline-first ward console for low-cost patient monitors. Warns 18.5 min before a threshold alarm in its validation lab.",
      chips: ["React", "TypeScript", "Offline-first"],
      cta: "Open live demo",
    },
    {
      slug: "quantumvault",
      status: "live",
      metric: ["ATTACKS REJECTED", "5 / 5"],
      kind: "POST-QUANTUM CRYPTO",
      year: "2026",
      name: "QuantumVault",
      blurb: "A Bitcoin Cash vault locked by Winternitz one-time signatures verified on-chain with SHA-256 alone.",
      chips: ["CashScript", "WOTS", "TypeScript"],
      cta: "Open live demo",
    },
    {
      slug: "featherweight",
      status: "shipped",
      metric: ["VS STOCK, 5 SEEDS", "+32.6 pts"],
      kind: "LOCAL LLMS · DATA CLEANING",
      year: "2026",
      name: "Featherweight Locks",
      blurb: "Sixteen small stages on one 1.5B local model clean a messy spreadsheet: +32.6 points over stock on five unseen seeds.",
      chips: ["Ollama", "Mozilla Otari", "Python"],
      cta: "View repository",
    },
    {
      slug: "bagmove",
      status: "live",
      metric: ["TESTS", "91"],
      kind: "FINTECH · DATA · MCP",
      year: "2026",
      name: "Why Did My Bag Move?",
      blurb: "Splits a crypto portfolio's 24h move into market, sector and coin-specific parts, every number cited to an API call.",
      chips: ["Next.js", "MCP", "CoinMarketCap"],
      cta: "Open live demo",
    },
  ],

  moreHead: "Ventures &|experiments.",
  more: [
    { name: "FundNexus", blurb: "Startup–investor platform: 60+ startups and 30+ investors." },
    { name: "Campus D2C", blurb: "Direct-to-room delivery: 100+ orders a month, 100% fulfilment." },
    { name: "FeeReflex", blurb: "Uniswap v4 hook that charges arbitrage while a pool's price is stale." },
    { name: "CyberSentinel", blurb: "Passive website security auditor with a posture index." },
    { name: "EEG clustering", blurb: "From-scratch agglomerative clustering, 100% match with scikit-learn." },
    { name: "Portfolio", blurb: "parth.fit(): a live ML console where every project diagram runs." },
  ],

  stackHead: "The toolkit.|Weighted by use.",
  stackSub: "Skills grow through practice — here's what I've been learning and applying.",
  stack: [
    { group: "Programming & data", note: "working with information", items: ["Python", "Pandas", "NumPy", "Data analysis"] },
    { group: "Machine learning", note: "modeling and evaluation", items: ["Scikit-learn", "Classification", "Clustering", "Model evaluation", "Predictive analytics"] },
    { group: "Development", note: "building and sharing", items: ["Streamlit", "Git", "GitHub", "Jupyter Notebook"] },
    { group: "Product & UX", note: "learning from people", items: ["User research", "Information architecture", "Usability testing", "Product research"] },
  ],

  contactHead: "Let's build|something meaningful.",
  contactSub: "Always up for thoughtful projects, new ideas, and conversations about what's next.",
  email: "parthpawarsnap11@gmail.com",
  location: "Pune, India",

  buttons: [
    { file: "btn_portfolio", label: "Portfolio" },
    { file: "btn_linkedin", label: "LinkedIn" },
    { file: "btn_instagram", label: "Instagram" },
    { file: "btn_email", label: "Email" },
  ],
};

/* ------------------------------------------------------------------ PALETTE */
/* parth.fit() dark ML-console tokens (lib/palette.ts in the portfolio). */
const BG = "#06080c";
const PANEL = "#0b0f16";
const LINE = "#1b2330";
const LINE2 = "#273244";
const TEXT = "#ebe7de";
const TEXT2 = "#a7aebb";
const MUTE = "#677180";
const SIGNAL = "#ff5a1f";
const CYAN = "#39d5ff";
const GREEN = "#3dff9a";
const CLUSTER = [CYAN, SIGNAL, GREEN]; // ENGINEER · BUILDER · FOUNDER, as in the hero dendrogram

/* -------------------------------------------------------------------- FONTS */
const toAB = (f) => { const b = fs.readFileSync(path.join(here, "fonts", f)); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
const load = (f) => opentype.parse(toAB(f));
const F = {
  serif: load("instrument-serif-latin-400-normal.woff"),
  serifI: load("instrument-serif-latin-400-italic.woff"),
  s400: load("inter-tight-latin-400-normal.woff"),
  s500: load("inter-tight-latin-500-normal.woff"),
  s600: load("inter-tight-latin-600-normal.woff"),
  m400: load("jetbrains-mono-latin-400-normal.woff"),
  m500: load("jetbrains-mono-latin-500-normal.woff"),
  m700: load("jetbrains-mono-latin-700-normal.woff"),
};

function width(s, f, size, ls = 0) {
  return f.getAdvanceWidth(s, size, { kerning: true }) + ls * Math.max(0, [...s].length - 1);
}

/* Text → one <path>. anchor: start | middle | end. */
function T(s, f, size, x, y, { fill = TEXT, ls = 0, anchor = "start", opacity } = {}) {
  const w = width(s, f, size, ls);
  let cx = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  let d = "";
  if (!ls) {
    d = f.getPath(s, cx, y, size, { kerning: true }).toPathData(2);
  } else {
    for (const ch of s) {
      d += f.getPath(ch, cx, y, size).toPathData(2);
      cx += f.getAdvanceWidth(ch, size) + ls;
    }
  }
  const op = opacity != null ? ` fill-opacity="${opacity}"` : "";
  return `<path d="${d}" fill="${fill}"${op}/>`;
}

function wrap(s, f, size, maxW) {
  const words = s.split(" ");
  const lines = [];
  let line = "";
  for (const w of words) {
    const test = line ? `${line} ${w}` : w;
    if (width(test, f, size) > maxW && line) { lines.push(line); line = w; } else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function para(s, f, size, x, y, maxW, lh, opts) {
  const lines = wrap(s, f, size, maxW);
  return { svg: lines.map((l, i) => T(l, f, size, x, y + i * lh, opts)).join(""), h: lines.length * lh, lines: lines.length };
}

/* ------------------------------------------------------------- PRIMITIVES */
let uid = 0;
/* A console panel: near-black ground, a faint 40 px grid, scanlines, one soft
   signal glow, a hairline border and orange corner brackets. */
function bg(w, h, { glow = [88, 0], brackets = true } = {}) {
  const id = `p${uid++}`;
  const k = 16; // bracket arm
  const br = brackets
    ? `<path d="M1.5 ${k} V1.5 H${k} M${w - k} 1.5 H${w - 1.5} V${k} M${w - 1.5} ${h - k} V${h - 1.5} H${w - k} M${k} ${h - 1.5} H1.5 V${h - k}" fill="none" stroke="${SIGNAL}" stroke-width="2"/>`
    : "";
  return {
    defs: `<radialGradient id="g${id}" cx="${glow[0]}%" cy="${glow[1]}%" r="65%"><stop offset="0%" stop-color="${SIGNAL}" stop-opacity="0.13"/><stop offset="60%" stop-color="${SIGNAL}" stop-opacity="0"/></radialGradient>
<pattern id="d${id}" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0 H0 V40" fill="none" stroke="${LINE}" stroke-width="1" stroke-opacity="0.55"/></pattern>
<pattern id="s${id}" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#ffffff" fill-opacity="0.018"/></pattern>`,
    body: `<rect width="${w}" height="${h}" fill="${BG}"/><rect width="${w}" height="${h}" fill="url(#d${id})"/><rect width="${w}" height="${h}" fill="url(#g${id})"/><rect width="${w}" height="${h}" fill="url(#s${id})"/><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${LINE2}"/>${br}`,
  };
}

const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

function svg(w, h, defs, body, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}"><defs>${defs}</defs>${body}</svg>`;
}

/* "fig. 1 — about", the portfolio's figure caption */
function kicker(n, label, x, y) {
  const a = `fig. ${n}`;
  return T(a, F.m700, 13, x, y, { fill: SIGNAL }) + T(` — ${label}`, F.m400, 13, x + width(a, F.m700, 13), y, { fill: MUTE });
}

/* Serif headline with an optional italic tail in signal orange, like the portfolio's h2 <em>. */
function headline(head, x, y, size = 46) {
  const [a, b] = head.includes("|") ? head.split("|") : [head, ""];
  let s = T(a, F.serif, size, x, y, { fill: TEXT });
  if (b) s += T(b, F.serifI, size, x + width(a, F.serif, size) + size * 0.22, y, { fill: SIGNAL });
  return s;
}

function chip(label, x, y, { h = 26, size = 12, stroke = LINE2, color = TEXT2 } = {}) {
  const w = width(label, F.m400, size) + 22;
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="2" fill="${PANEL}" stroke="${stroke}" stroke-width="1"/>` + T(label, F.m400, size, x + 11, y + h / 2 + size * 0.36, { fill: color }),
  };
}

function chipRow(items, x, y, maxW, opts = {}) {
  let cx = x, cy = y, s = "";
  const gap = 8, rowH = (opts.h ?? 26) + 9;
  for (const it of items) {
    const c = chip(it, 0, 0, opts);
    if (cx + c.w > x + maxW && cx > x) { cx = x; cy += rowH; }
    s += chip(it, cx, cy, opts).svg;
    cx += c.w + gap;
  }
  return { svg: s, h: cy - y + rowH };
}

/* ↗ the portfolio's link arrow */
function arrow(x, y, color) {
  return `<path d="M${x} ${y} l8 -8 M${x + 2} ${y - 8} h6 v6" fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="square"/>`;
}

function statusPill(status, x, y) {
  const live = status === "live";
  const c = live ? GREEN : CYAN;
  const label = status.toUpperCase();
  const w = width(label, F.m700, 11, 1.2) + 30;
  return {
    w,
    svg: `<rect x="${x}" y="${y}" width="${w.toFixed(1)}" height="22" rx="2" fill="${c}" fill-opacity="0.08" stroke="${c}" stroke-opacity="0.45"/><circle cx="${x + 11}" cy="${y + 11}" r="3" fill="${c}"/>` + T(label, F.m700, 11, x + 19, y + 15, { fill: c, ls: 1.2 }),
  };
}

function write(name, content) {
  fs.writeFileSync(path.join(out, `${name}.svg`), content);
  console.log(`${name}.svg  ${(content.length / 1024).toFixed(0)} KB`);
}

/* ------------------------------------------------------------------- HERO */
/* The same halftone portrait as the portfolio hero: 5 px cells sampled from
   portrait.png (the portfolio's hero-portrait.png), paper keyed out, inks kept. */
async function portraitRects(x0, y0, w, h, cell = 5) {
  const src = path.join(here, "portrait.png");
  const meta = await sharp(src).metadata();
  const cropTop = Math.round(meta.height * 0.2);
  const cropH = meta.height - cropTop;
  const scale = h / cropH;
  const W = Math.round(meta.width * scale);
  const { data } = await sharp(src)
    .extract({ left: 0, top: cropTop, width: meta.width, height: cropH })
    .resize(W, h)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const ch = 3;
  let s = "";
  const left = x0 + w - W;
  for (let y = 0; y + cell <= h; y += cell) {
    for (let x = 0; x + cell <= W; x += cell) {
      let r = 0, g = 0, b = 0, n = 0;
      for (let yy = y; yy < y + cell; yy++) for (let xx = x; xx < x + cell; xx++) {
        const i = (yy * W + xx) * ch; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
      }
      r = Math.round(r / n); g = Math.round(g / n); b = Math.round(b / n);
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      const sat = mx === 0 ? 0 : (mx - mn) / mx;
      if (lum > 185 && sat < 0.45) continue; // paper keyed out
      if ((((x * 73856093) ^ (y * 19349663)) >>> 0) % 100 < 6) continue; // deterministic grain dropout
      const hex = "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("");
      s += `<rect x="${(left + x + 0.4).toFixed(1)}" y="${(y0 + y + 0.4).toFixed(1)}" width="4.1" height="4.1" fill="${hex}"/>`;
    }
  }
  return { svg: s, left, width: W };
}

async function hero() {
  const w = 1200, h = 500;
  const b = bg(w, h, { glow: [92, 10] });
  let s = b.body;
  // HUD strip
  s += `<line x1="0" y1="44" x2="${w}" y2="44" stroke="${LINE2}"/>`;
  s += T("parth.fit()", F.m700, 13, 28, 28, { fill: TEXT });
  s += `<circle cx="146" cy="24" r="4" fill="${GREEN}"/>` + T("training", F.m400, 12, 156, 28, { fill: GREEN });
  s += T(`${GITHUB.replace("https://", "")}`, F.m400, 12, w - 28, 28, { fill: MUTE, anchor: "end" });
  // portrait, with a detection box like the portfolio's exploded view
  const p = await portraitRects(760, 46, 440, h - 46);
  s += p.svg;
  const bx = Math.max(p.left + 70, 800), by = 96, bw = 250, bh = 250;
  s += `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" fill="none" stroke="${SIGNAL}" stroke-width="1.5" stroke-dasharray="4 4"/>`;
  s += `<rect x="${bx}" y="${by - 20}" width="${width("subject: parth_pawar", F.m500, 11) + 14}" height="20" fill="${SIGNAL}"/>` + T("subject: parth_pawar", F.m500, 11, bx + 7, by - 6, { fill: BG });
  // cluster labels
  s += kicker(1, "agglomerative clustering, run on me", 72, 98);
  let ex = 72;
  C.eyebrow.forEach((word, i) => {
    s += `<rect x="${ex}" y="${118}" width="10" height="10" fill="${CLUSTER[i % 3]}"/>`;
    s += T(word, F.m700, 13, ex + 18, 128, { fill: CLUSTER[i % 3], ls: 2 });
    ex += 18 + width(word, F.m700, 13, 2) + 26;
  });
  // name
  s += T(C.first, F.serif, 118, 66, 250, { fill: TEXT });
  s += T(C.last, F.serifI, 118, 66, 350, { fill: SIGNAL });
  // tagline + role as a console line
  s += para(C.tagline, F.s400, 18.5, 72, 398, 640, 28, { fill: TEXT2 }).svg;
  s += T(">", F.m700, 14, 72, 470, { fill: SIGNAL }) + T(`status: ${C.role} · ${C.location}`, F.m400, 14, 92, 470, { fill: TEXT });
  write("hero", svg(w, h, b.defs, s, `${C.first} ${C.last} — ${C.role}. ${C.tagline}`));
}

/* ------------------------------------------------------------------ ABOUT */
function about() {
  const w = 1200, h = 344;
  const b = bg(w, h, { glow: [100, 0] });
  let s = b.body;
  s += kicker(2, "about", 72, 64);
  s += headline(C.aboutHead, 72, 122, 44);
  let y = 166;
  for (const p of C.about) {
    const r = para(p, F.s400, 16.5, 74, y, 640, 25, { fill: TEXT2 });
    s += r.svg; y += r.h + 14;
  }
  // currently, as the portfolio's live `ps` table
  const x = 776;
  s += `<rect x="${x - 20}" y="46" width="${w - x - 26}" height="${h - 86}" fill="${PANEL}" stroke="${LINE2}"/>`;
  s += T("$ ps -ef | grep parth", F.m500, 12.5, x, 74, { fill: GREEN });
  s += T("PID", F.m500, 11, x, 102, { fill: MUTE }) + T("ROLE", F.m500, 11, x + 52, 102, { fill: MUTE }) + T("SINCE", F.m500, 11, w - 60, 102, { fill: MUTE, anchor: "end" });
  s += `<line x1="${x}" y1="112" x2="${w - 60}" y2="112" stroke="${LINE2}"/>`;
  C.currently.forEach((c, i) => {
    const cy = 140 + i * 44;
    s += T(String(1001 + i), F.m400, 12, x, cy, { fill: SIGNAL });
    s += T(c.role, F.s600, 15, x + 52, cy, { fill: TEXT });
    s += T(c.org, F.s400, 13, x + 52, cy + 18, { fill: TEXT2 });
    if (c.when) s += T(c.when, F.m400, 11.5, w - 60, cy, { fill: MUTE, anchor: "end" });
  });
  write("about", svg(w, h, b.defs, s, `About — ${C.aboutHead.replace("|", " ")} ${C.about.join(" ")}`));
}

/* --------------------------------------------------------------- SECTIONS */
function sectionHead(name, n, label, head, sub, h = 168) {
  const w = 1200;
  const b = bg(w, h, { glow: [96, 0] });
  let s = b.body;
  s += kicker(n, label, 72, 60);
  s += headline(head, 72, 114, 46);
  s += T(sub, F.s400, 16, 74, 146, { fill: TEXT2 });
  write(name, svg(w, h, b.defs, s, `${head.replace("|", " ")} ${sub}`));
}

/* ---------------------------------------------------------------- CARDS */
function card(p, i) {
  const w = 592, h = 312;
  const b = bg(w, h, { glow: [i % 2 ? 100 : 0, 0] });
  let s = b.body;
  // header row: run id, status, kind, year
  s += T(`r-${String(i + 1).padStart(2, "0")}`, F.m700, 13, 30, 44, { fill: SIGNAL });
  const pill = statusPill(p.status, 78, 29);
  s += pill.svg;
  s += T(p.kind, F.m400, 11.5, 78 + pill.w + 12, 44, { fill: MUTE, ls: 1 });
  if (p.year) s += T(p.year, F.m400, 12, w - 30, 44, { fill: MUTE, anchor: "end" });
  s += `<line x1="30" y1="60" x2="${w - 30}" y2="60" stroke="${LINE2}"/>`;
  s += T(p.name, F.serif, 40, 29, 108, { fill: TEXT });
  s += para(p.blurb, F.s400, 15.5, 30, 142, w - 64, 23, { fill: TEXT2 }).svg;
  s += T(p.metric[0], F.m400, 11, 30, 212, { fill: MUTE, ls: 0.6 }) + T(p.metric[1], F.m700, 16, 30, 233, { fill: TEXT });
  s += chipRow(p.chips, 240, 214, w - 270, { h: 24, size: 11.5 }).svg;
  // CTA: filled for a live demo, outlined for source
  const live = p.cta.toLowerCase().includes("demo");
  const label = p.cta.toLowerCase();
  const bw = width(label, F.m700, 13) + 46;
  s += live
    ? `<rect x="30" y="${h - 56}" width="${bw}" height="34" fill="${SIGNAL}"/>` + T(label, F.m700, 13, 46, h - 34, { fill: BG }) + arrow(46 + width(label, F.m700, 13) + 8, h - 33, BG)
    : `<rect x="30.5" y="${h - 55.5}" width="${bw}" height="33" fill="none" stroke="${LINE2}"/>` + T(label, F.m700, 13, 46, h - 34, { fill: TEXT }) + arrow(46 + width(label, F.m700, 13) + 8, h - 33, TEXT);
  write(`proj_${p.slug}`, svg(w, h, b.defs, s, `${p.name} — ${p.kind.toLowerCase()}. ${p.blurb} ${p.metric[0]}: ${p.metric[1]}.`));
}

/* --------------------------------------------------------------- ALSO BUILT */
function more() {
  const w = 1200, h = 312;
  const b = bg(w, h, { glow: [100, 100] });
  let s = b.body;
  s += kicker(4, "also in production", 72, 60);
  s += headline(C.moreHead, 72, 112, 44);
  C.more.forEach((m, i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = col ? 620 : 74, y = 162 + row * 50;
    s += T("›", F.m700, 16, x, y, { fill: SIGNAL });
    s += T(m.name, F.s600, 16.5, x + 20, y, { fill: TEXT });
    s += T(m.blurb, F.s400, 14, x + 20, y + 21, { fill: TEXT2 });
  });
  write("more", svg(w, h, b.defs, s, `Also built — ${C.more.map((m) => m.name).join(", ")}.`));
}

/* -------------------------------------------------------------------- STACK */
function stack() {
  const w = 1200;
  const colW = 500;
  const cols = [[], []];
  C.stack.forEach((g, i) => cols[i % 2].push(g));
  const parts = [];
  let maxY = 0;
  cols.forEach((groups, ci) => {
    const x = ci ? 630 : 74;
    let y = 198;
    for (const g of groups) {
      let p = T(g.group, F.s600, 18, x, y, { fill: TEXT });
      p += T(`# ${g.note}`, F.m400, 12, x, y + 21, { fill: MUTE });
      const row = chipRow(g.items, x, y + 36, colW, { h: 26, size: 12 });
      p += row.svg;
      parts.push(p);
      y += 36 + row.h + 28;
    }
    maxY = Math.max(maxY, y);
  });
  const h = Math.round(maxY);
  const b = bg(w, h, { glow: [96, 0] });
  let s = b.body;
  s += kicker(5, "feature importance", 72, 60);
  s += headline(C.stackHead, 72, 114, 46);
  s += T(C.stackSub, F.s400, 16, 74, 146, { fill: TEXT2 });
  s += parts.join("");
  write("stack", svg(w, h, b.defs, s, `Stack — ${C.stack.map((g) => `${g.group}: ${g.items.join(", ")}`).join("; ")}.`));
}

/* ------------------------------------------------------------------ CONTACT */
/* The portfolio's inference terminal: contact as model.predict(). */
function contact() {
  const w = 1200, h = 290;
  const b = bg(w, h, { glow: [0, 100] });
  let s = b.body;
  s += kicker(6, "inference", 72, 60);
  s += headline(C.contactHead, 72, 112, 44);
  s += `<rect x="72" y="138" width="${w - 144}" height="118" fill="${PANEL}" stroke="${LINE2}"/>`;
  s += T(">>>", F.m700, 14, 92, 170, { fill: SIGNAL }) + T(`model.predict("${C.contactSub}")`, F.m400, 13.5, 130, 170, { fill: TEXT2 });
  s += `<path d="M92 201 h18 M104 195 l6 6 l-6 6" fill="none" stroke="${GREEN}" stroke-width="2"/>` + T(C.email, F.m700, 20, 130, 207, { fill: SIGNAL });
  s += T(`# ${C.location}`, F.m400, 12.5, 130, 236, { fill: MUTE });
  write("contact", svg(w, h, b.defs, s, `Contact — ${C.contactHead.replace("|", " ")} ${C.email}, ${C.location}.`));
}

/* ------------------------------------------------------------------ BUTTONS */
function buttons() {
  for (const btn of C.buttons) {
    const label = btn.label.toLowerCase();
    const tw = width(label, F.m700, 15);
    const w = Math.round(tw + 64), h = 46;
    const primary = btn.file === "btn_portfolio";
    const s = primary
      ? `<rect width="${w}" height="${h}" fill="${SIGNAL}"/>` + T(label, F.m700, 15, 20, h / 2 + 5, { fill: BG }) + arrow(20 + tw + 10, h / 2 + 5, BG)
      : `<rect x="0.75" y="0.75" width="${w - 1.5}" height="${h - 1.5}" fill="${BG}" stroke="${LINE2}" stroke-width="1.5"/>` + T(label, F.m700, 15, 20, h / 2 + 5, { fill: TEXT }) + arrow(20 + tw + 10, h / 2 + 5, SIGNAL);
    write(btn.file, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(btn.label)}">${s}</svg>`);
  }
}

await hero();
about();
sectionHead("work_head", 3, "experiment tracker", C.workHead, C.workSub);
C.projects.forEach(card);
more();
stack();
contact();
buttons();
console.log(`\nPortfolio: ${PORTFOLIO}\nGitHub: ${GITHUB}`);
