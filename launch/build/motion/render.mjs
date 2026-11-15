#!/usr/bin/env node
/**
 * Frame-stepped renderer for the hybrid launch film.
 *
 * Each scene in build/motion/scene.html exposes a pure `renderAt(t)` that sets
 * every animated property from t alone — no CSS transitions, no rAF — so a
 * frame is reproducible and the sequence can be re-rendered at any time.
 *
 *   node build/motion/render.mjs [hook|cards|end ...]
 *
 * Frames are shot at 2x device pixel ratio and downscaled to 1920x1080, the
 * same rasterise-then-reduce pass build/render.sh uses for stills.
 */
import { createRequire } from "node:module";
import { mkdirSync, existsSync, rmSync, readdirSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const require = createRequire("/home/ubuntu/telemex-dev/clinic/");
const { chromium } = require("@playwright/test");

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const OUT = resolve(ROOT, "build/tmp/motion");
const FPS = 30;
const W = 1920;
const H = 1080;

const DURATIONS = { hook: 4.2, cards: 4.6, end: 4.0 };
const scenes = process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(DURATIONS);
const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });

const browser = await chromium.launch({
  channel: "chrome",
  args: ["--allow-file-access-from-files", "--hide-scrollbars", "--force-color-profile=srgb", "--font-render-hinting=none"],
});

for (const scene of scenes) {
  const dur = DURATIONS[scene];
  if (!dur) throw new Error(`unknown scene ${scene}`);
  const dir = resolve(OUT, scene);
  if (existsSync(dir)) rmSync(dir, { recursive: true });
  mkdirSync(dir, { recursive: true });

  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
  await page.goto(`file://${resolve(HERE, "scene.html")}?scene=${scene}`);
  await page.evaluate(() => document.fonts.ready);
  // make sure every image is decoded before the first shutter
  await page.evaluate(async () => {
    await Promise.all([...document.images].map((i) => (i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))));
  });
  await page.waitForTimeout(120);

  const frames = Math.round(dur * FPS);
  for (let i = 0; i < frames; i++) {
    const t = i / FPS;
    await page.evaluate((tt) => window.renderAt(tt), t);
    await page.screenshot({ path: resolve(dir, `f${String(i).padStart(4, "0")}.png`), type: "png" });
  }
  await page.close();

  const out = resolve(ROOT, "assets/motion/motion", `${scene}.mp4`);
  mkdirSync(dirname(out), { recursive: true });
  ff([
    "-framerate", String(FPS), "-i", resolve(dir, "f%04d.png"),
    "-vf", `scale=${W}:${H}:flags=lanczos,setsar=1,format=yuv420p`,
    "-r", String(FPS), "-c:v", "libx264", "-preset", "slow", "-crf", "15",
    "-profile:v", "high", "-movflags", "+faststart", out,
  ]);
  console.log(`  ${scene.padEnd(6)} ${frames} frames  ${dur.toFixed(2)}s → assets/motion/motion/${scene}.mp4`);
}

await browser.close();
