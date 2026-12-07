/**
 * Deterministic 60fps capture of the landing page.
 *
 * Instead of screen-recording in real time (which drops frames at 4K), the page
 * runs on a virtual clock: every frame we advance timers / requestAnimationFrame
 * and CSS animations by exactly 1/FPS s, then take a screenshot. The PNG frames
 * are piped straight into ffmpeg → recordings/foreground.mp4 (3840×2160).
 *
 * Usage:  node scripts/record-video.mjs [url] [--preview]
 *   --preview  → 1x scale, 30fps, quick check of the choreography
 */
import { chromium } from "playwright";
import { spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import ffmpegPath from "ffmpeg-static";

const args = process.argv.slice(2);
const PREVIEW = args.includes("--preview");
const URL = args.find((a) => a.startsWith("http")) ?? "http://localhost:3124";

const FPS = PREVIEW ? 30 : 60;
const VIEW = { width: 1920, height: 1080 };
const SCALE = PREVIEW ? 1 : 2; // 2 → 3840×2160 frames
const OUT = PREVIEW ? "recordings/foreground-preview.mp4" : "recordings/foreground.mp4";

/* ---------------- choreography (seconds) ---------------- */
const INTRO_END = 4.2; // hero intro finishes at ~3.6s
const TRAIL_DUR = 5.0; // cursor plays with the image trail
const HOLD = 1.25; // pause at each scroll stop so section animations play
const END_HOLD = 2.5;

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
const lerp = (a, b, t) => a + (b - a) * t;

/* Fake macOS-style cursor drawn into the page (headless has no cursor). */
const CURSOR_SCRIPT = `
  delete Element.prototype.animate; // force framer-motion onto rAF (virtual clock) instead of WAAPI
  window.addEventListener('DOMContentLoaded', () => {
    const s = document.createElement('style');
    s.textContent = 'html{scroll-behavior:auto!important} ::-webkit-scrollbar{display:none}';
    document.head.appendChild(s);
    const c = document.createElement('div');
    c.id = '__cursor';
    c.style.cssText = 'position:fixed;left:0;top:0;width:36px;height:46px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))';
    c.innerHTML = '<svg viewBox="0 0 30 38" width="36" height="46"><path d="M3 2 L3 30 L10 23.5 L15 35 L20 33 L15 21.5 L24.5 21.5 Z" fill="#0A0A0A" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/></svg>';
    document.body.appendChild(c);
  });
`;

async function main() {
  mkdirSync("recordings", { recursive: true });

  const browser = await chromium.launch({ args: ["--hide-scrollbars", "--force-color-profile=srgb"] });
  const context = await browser.newContext({
    viewport: VIEW,
    deviceScaleFactor: SCALE,
    reducedMotion: "no-preference",
  });
  const page = await context.newPage();
  page.on("pageerror", (e) => console.error("[pageerror]", e.message));

  await page.addInitScript(CURSOR_SCRIPT);

  // Virtual clock, paused before the page even loads → frame 0 is the empty background
  const T0 = new Date("2026-12-08T10:00:00Z").getTime();
  await page.clock.install({ time: T0 });
  await page.clock.pauseAt(T0 + 1000);

  await page.goto(URL, { waitUntil: "load" });
  // Wait (in real time) for fonts + every image, so nothing pops in mid-video
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      [...document.images].map((img) =>
        img.complete ? null : new Promise((r) => { img.onload = img.onerror = r; })
      )
    );
  });
  await page.waitForFunction(() => document.fonts.check('24px "Material Symbols Outlined"'), null, { timeout: 30000 });

  // Scroll stops, measured from the real layout
  const { stops, maxScroll } = await page.evaluate(() => {
    const top = (sel, off = 0) => {
      const el = document.querySelector(sel);
      return el ? el.getBoundingClientRect().top + window.scrollY + off : null;
    };
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const raw = [
      top('section[aria-label="Products in the ecosystem"]', -380), // marquee + hero tail
      top("#products", 40), // trusted-by + heading
      top("#products .grid", -60), // first card row
      top("#products .grid > :nth-child(3)", -60), // second card row
      top("#ecosystem", 0),
      top('section[aria-label="CODESIGN in numbers"]', -160),
      top("#stories", 40),
      top("#pricing", 60),
      top("#pricing .grid", -120),
      top("#get-started", 0),
      max,
    ];
    const out = [];
    for (const y of raw) {
      if (y == null) continue;
      const v = Math.max(0, Math.min(max, Math.round(y)));
      if (!out.length || v - out[out.length - 1] > 120) out.push(v);
    }
    return { stops: out, maxScroll: max };
  });

  // Build the scroll timeline: [{start, end, from, to}]
  const scrollStart = INTRO_END + TRAIL_DUR + 0.3;
  const segs = [];
  let t = scrollStart;
  let y = 0;
  for (const s of stops) {
    const dist = s - y;
    const dur = 1.0 + dist / 1500;
    segs.push({ start: t, end: t + dur, from: y, to: s });
    t += dur + HOLD;
    y = s;
  }
  const TOTAL = t - HOLD + END_HOLD;
  const FRAMES = Math.ceil(TOTAL * FPS);
  console.log(`stops=${stops.join(",")} max=${maxScroll} duration=${TOTAL.toFixed(1)}s frames=${FRAMES}`);

  const scrollAt = (sec) => {
    let pos = 0;
    for (const sg of segs) {
      if (sec >= sg.end) pos = sg.to;
      else if (sec >= sg.start) return lerp(sg.from, sg.to, easeInOutCubic((sec - sg.start) / (sg.end - sg.start)));
      else break;
    }
    return pos;
  };

  // Cursor path: enters, draws a figure-eight over the hero, then rests on the right
  const REST = { x: 1480, y: 640 };
  const cursorAt = (sec) => {
    const { width: W, height: H } = VIEW;
    if (sec < INTRO_END - 0.8) return { x: W + 60, y: H * 0.75 }; // off-screen during intro
    if (sec < INTRO_END) {
      const k = easeOutCubic((sec - (INTRO_END - 0.8)) / 0.8);
      return { x: lerp(W + 60, 1320, k), y: lerp(H * 0.75, 620, k) };
    }
    const tt = sec - INTRO_END;
    if (tt < TRAIL_DUR) {
      const p = (tt / TRAIL_DUR) * Math.PI * 2 * 1.5; // 1.5 loops
      const amp = Math.min(1, tt / 0.6); // ease into the loop
      const fx = 960 + 560 * Math.sin(p + 0.55);
      const fy = 560 + 230 * Math.sin(2 * p + 1.1);
      const blendIn = Math.min(1, tt / 0.6);
      const startX = 1320, startY = 620;
      return { x: lerp(startX, fx, amp * blendIn), y: lerp(startY, fy, amp * blendIn) };
    }
    const end = cursorAt(INTRO_END + TRAIL_DUR - 1e-6);
    const k = easeInOutCubic(Math.min(1, (tt - TRAIL_DUR) / 0.6));
    const base = { x: lerp(end.x, REST.x, k), y: lerp(end.y, REST.y, k) };
    // gentle drift while scrolling so hover states stay alive
    const d = sec - (INTRO_END + TRAIL_DUR);
    return { x: base.x + 40 * Math.sin(d * 0.7) * k, y: base.y + 26 * Math.sin(d * 1.1) * k };
  };

  /* ---------------- ffmpeg (stdin PNG → H.264) ---------------- */
  const ff = spawn(
    ffmpegPath,
    [
      "-y", "-loglevel", "error",
      "-f", "image2pipe", "-c:v", "png", "-framerate", String(FPS), "-i", "-",
      "-c:v", "libx264", "-preset", PREVIEW ? "veryfast" : "medium", "-crf", PREVIEW ? "22" : "12",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart",
      OUT,
    ],
    { stdio: ["pipe", "inherit", "inherit"] }
  );
  const write = (buf) =>
    new Promise((res, rej) => {
      if (ff.stdin.write(buf)) res();
      else ff.stdin.once("drain", res);
      ff.stdin.once("error", rej);
    });

  const started = Date.now();
  let lastMs = 0;
  let lastMouse = null;

  for (let i = 0; i < FRAMES; i++) {
    const sec = i / FPS;
    const vt = Math.round(sec * 1000);

    // 1. advance the virtual clock to this frame (timers, rAF, framer-motion)
    if (vt > lastMs) {
      await page.clock.runFor(vt - lastMs);
      lastMs = vt;
    }

    // 2. drive input: real mouse events (image trail + hover) and scroll
    const c = cursorAt(sec);
    const mx = Math.round(c.x * 10) / 10;
    const my = Math.round(c.y * 10) / 10;
    if (!lastMouse || lastMouse.x !== mx || lastMouse.y !== my) {
      await page.mouse.move(mx, my);
      lastMouse = { x: mx, y: my };
    }
    await page.evaluate(
      ({ y, mx, my, vt }) => {
        window.scrollTo(0, y);
        const cur = document.getElementById("__cursor");
        if (cur) cur.style.transform = `translate(${mx - 3}px, ${my - 2}px)`;
        // 3. CSS animations/transitions follow the same virtual clock
        for (const a of document.getAnimations()) {
          if (a.__s === undefined) {
            a.__s = vt;
            a.pause();
          }
          a.currentTime = vt - a.__s;
        }
      },
      { y: scrollAt(sec), mx, my, vt }
    );

    // 4. capture
    const png = await page.screenshot({ type: "png", animations: "allow", caret: "hide" });
    await write(png);

    if (i % FPS === 0) {
      const el = (Date.now() - started) / 1000;
      const eta = (el / (i + 1)) * (FRAMES - i - 1);
      console.log(`frame ${i}/${FRAMES}  t=${sec.toFixed(1)}s  elapsed ${el.toFixed(0)}s  eta ${eta.toFixed(0)}s`);
    }
  }

  ff.stdin.end();
  await new Promise((r) => ff.on("close", r));
  await browser.close();
  console.log(`done → ${OUT} in ${((Date.now() - started) / 1000).toFixed(0)}s`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
