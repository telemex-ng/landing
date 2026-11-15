#!/usr/bin/env node
/**
 * Assemble the hybrid 45 s master: three rendered motion scenes intercut with
 * real captured clip trims, hard cuts only.
 *
 *   node build/motion/assemble.mjs
 *
 * Writes assets/motion/assembly/telemex-45s-hybrid-16x9.mp4 plus a per-second
 * contact sheet in build/tmp/motion/.
 */
import { mkdirSync, writeFileSync, rmSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(HERE, "../..");
const TMP = resolve(ROOT, "build/tmp/motion/assembly");
const FPS = 30;

const ff = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] });

/* 4.2 + 5.4 + 2.4 + 5.0 + 4.6 + 5.6 + 3.6 + 3.6 + 3.6 + 3.0 + 4.0 = 45.0 */
const EDL = [
  { kind: "motion", id: "hook", dur: 4.2, note: "rendered — one patient / six handovers / one record" },
  { kind: "clip", id: "01-register", in: 0.6, dur: 5.4, note: "Amaka Obi typed in, chart created, queue settles" },
  { kind: "clip", id: "03-schedule", in: 0.8, dur: 2.4, note: "the week, already booked — cut before the other patient's popover" },
  { kind: "clip", id: "04-consult", in: 0.0, dur: 5.0, note: "charting on the same record, autosave" },
  { kind: "motion", id: "cards", dur: 4.6, note: "rendered — order → worklist → specimen" },
  { kind: "clip", id: "12-bill", in: 0.2, dur: 5.6, note: "bill built from the order" },
  { kind: "clip", id: "13-payment", in: 0.0, dur: 3.6, note: "payment taken, receipt issued" },
  { kind: "clip", id: "14-results", in: 0.1, dur: 3.6, note: "results entered and verified" },
  { kind: "clip", id: "15-release", in: 5.2, dur: 3.6, note: "report released to the clinician" },
  { kind: "clip", id: "16-report", in: 0.3, dur: 3.0, note: "doctor reads it in the same record" },
  { kind: "motion", id: "end", dur: 4.0, note: "rendered — hospital and laboratory, available now" },
];

const total = EDL.reduce((n, s) => n + s.dur, 0);
if (Math.abs(total - 45) > 0.001) throw new Error(`EDL sums to ${total}, expected 45.0`);

rmSync(TMP, { recursive: true, force: true });
mkdirSync(TMP, { recursive: true });

const list = [];
for (const [i, s] of EDL.entries()) {
  const seg = resolve(TMP, `${String(i).padStart(2, "0")}-${s.id}.mp4`);
  const src = s.kind === "motion"
    ? resolve(ROOT, "assets/motion/motion", `${s.id}.mp4`)
    : resolve(ROOT, "assets/motion/16x9", `${s.id}.mp4`);

  if (s.kind === "motion") {
    ff(["-i", src, "-t", String(s.dur), "-vf", "fps=30,setsar=1,format=yuv420p",
        "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "17", seg]);
  } else {
    ff(["-ss", String(s.in), "-i", src, "-t", String(s.dur), "-vf", "fps=30,setsar=1,format=yuv420p",
        "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "17", seg]);
  }
  list.push(`file '${seg}'`);
  console.log(`  ${String(i).padStart(2, "0")}  ${s.id.padEnd(14)} ${s.dur.toFixed(1)}s  ${s.note}`);
}

const listFile = resolve(TMP, "list.txt");
writeFileSync(listFile, `${list.join("\n")}\n`);

const out = resolve(ROOT, "assets/motion/assembly/telemex-45s-hybrid-16x9.mp4");
mkdirSync(dirname(out), { recursive: true });
ff(["-f", "concat", "-safe", "0", "-i", listFile, "-c", "copy", "-movflags", "+faststart", out]);
console.log(`\n  → assets/motion/assembly/telemex-45s-hybrid-16x9.mp4  (${total.toFixed(1)}s)`);

/* review sheet: one frame per second */
ff(["-i", out, "-vf", "fps=1,scale=320:-1,tile=5x9:margin=4:padding=4:color=0x0c2a25",
    "-frames:v", "1", resolve(ROOT, "build/tmp/motion/contact-sheet.png")]);
console.log("  → build/tmp/motion/contact-sheet.png");
