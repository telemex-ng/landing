#!/usr/bin/env node
// Cuts the single capture take into the launch-film clip library.
//
//   node build/capture/extract.mjs            # clips + stills + manifest + cuts
//   node build/capture/extract.mjs --clips    # motion only
//
// Input  clinic/e2e/.capture/<run>/video.webm    one continuous take, 1512×945
//        clinic/e2e/.capture/beats.json          wall-clock marks from the run
//        clinic/e2e/.capture/shots/*.png         2x stills, cursor hidden
// Output assets/motion/16x9/*.mp4                1080p, 30 fps, H.264, silent
//        assets/motion/9x16|1x1/*.mp4            six step clips, matted
//        assets/motion/assembly/*.mp4            picture-locked 45 / 30 / 15 s
//        assets/stills/*.jpg                     1920px stills for the edit
//        assets/motion/manifest.json             source timecodes for every cut
//
// The take is 16:10, the film is 16:9, so the screen is fitted by height and
// matted on the brand field. Nothing is ever cropped out of the product UI.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../.."); // landing/launch
const WORKSPACE = resolve(ROOT, "../..");
const CAPTURE = resolve(WORKSPACE, "clinic/e2e/.capture");

const FF = "ffmpeg";
const args = process.argv.slice(2);
const CLIPS_ONLY = args.includes("--clips");
const NO_CUTS = args.includes("--no-cuts") || CLIPS_ONLY;

/* ------------------------------------------------------------------ source */
const runDir = readdirSync(CAPTURE, { withFileTypes: true })
  .filter((d) => d.isDirectory() && existsSync(resolve(CAPTURE, d.name, "video.webm")))
  .map((d) => resolve(CAPTURE, d.name, "video.webm"))
  .sort((a, b) => a.localeCompare(b))
  .pop();
if (!runDir) throw new Error("no capture video found — run build/capture/run.sh first");

const duration = Number(
  execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", runDir])
    .toString()
    .trim(),
);
const beats = JSON.parse(readFileSync(resolve(CAPTURE, "beats.json"), "utf8"));
const t0 = beats.marks[0].at;
const beatAt = Object.fromEntries(beats.marks.map((m) => [m.name, (m.at - t0) / 1000]));

/* -------------------------------------------------------------------- cuts */
// Hand-picked in/out points, read off the take. Every range opens on a settled
// screen and closes before the next transition — no spinners, no blank loads.
// Beat-relative in/out points: ["beat", offset] keeps the cut aligned even if a
// re-run lands a second or two later. Offsets are read off the take.
const CLIPS = [
  ["01-register", ["register", 8.2], ["register", 23.2], "Register", "Front desk registers Amaka Obi; the chart starts here."],
  ["02-triage", ["nurse", 7.0], ["nurse", 21.5], "Triage", "Nurse records vitals and hands the patient on."],
  ["03-schedule", ["schedule", -1.2], ["schedule", 2.6], "Schedule", "The doctor's day, already booked."],
  ["04-consult", ["consult", 19.6], ["consult", 24.6], "Consult", "Clinical charting on the same record."],
  ["05-diagnosis", ["consult", 36.2], ["consult", 40.2], "Diagnosis", "ICD-10 diagnosis lands on the chart."],
  ["06-plan", ["consult", 41.2], ["consult", 46.6], "Plan", "Plan and investigations in one tab."],
  ["07-investigation", ["investigation", -5.5], ["investigation", -0.5], "Investigation", "Consultation order sent to the lab."],
  ["08-published", ["published", -3.6], ["published", -1.1], "Published", "Consultation published."],
  ["09-order", ["order", 2.4], ["order", 7.6], "Order", "Front desk raises the laboratory request."],
  ["10-worklist", ["worklist", -0.5], ["worklist", 2.3], "Worklist", "The lab receives it and starts the work."],
  ["11-specimens", ["specimens", 2.9], ["specimens", 7.5], "Specimens", "Specimen collected against the request."],
  ["12-bill", ["bill", 5.5], ["bill", 13.6], "Bill", "The bill is built from the order, not retyped."],
  ["13-payment", ["receipt", -5.6], ["receipt", -0.8], "Payment", "Payment taken, receipt issued."],
  ["14-results", ["result-entry", -0.8], ["result-entry", 3.6], "Results", "Results entered and verified."],
  ["15-release", ["release", 5.9], ["release", 15.3], "Release", "Report released to the clinician."],
  ["16-report", ["lab-results", -0.2], ["lab-results", 3.6], "Report", "The doctor opens the released report."],
];

/** Resolve ["beat", offset] (or a plain number) to a source time in seconds. */
function at(spec) {
  if (typeof spec === "number") return spec;
  const [beat, offset] = spec;
  if (beatAt[beat] === undefined) throw new Error(`unknown beat "${beat}"`);
  return beatAt[beat] + offset;
}

const AXES = {
  "16x9": { w: 1920, h: 1080, ui: [1728, 1080], x: 96, y: 0, bg: "bg-16x9.png" },
  "9x16": { w: 1080, h: 1920, ui: [1080, 676], x: 0, y: 600, bg: "bg-9x16.png" },
  "1x1": { w: 1080, h: 1080, ui: [1080, 676], x: 0, y: 202, bg: "bg-1x1.png" },
};

/* ------------------------------------------------------------------ stills */
const STILLS = [
  "01-register-patient",
  "03-front-desk-queue",
  "04-nurse-triage",
  "05-schedule",
  "06-schedule-event",
  "09-consultation-space",
  "11-examination",
  "12-diagnosis",
  "13-plan",
  "15-investigation-sent",
  "16-consultation-published",
  "17-lab-order",
  "19-lab-worklist",
  "21-specimen-collect",
  "23-cashier-bill",
  "26-cashier-receipt",
  "28-result-entry",
  "29-result-entry-mp",
  "32-results-released",
  "33-doctor-lab-results",
];

/* ------------------------------------------------------------- assemblies */
// Explicit picture lock. Each entry is [clip id, in-offset, duration]; the two
// typeset cards are stills. The last number in each list is the total, asserted
// below so the cut can never drift silently.
const CUTS = {
  "telemex-45s-16x9": {
    total: 45.0,
    segments: [
      ["01-register", 0.0, 4.4],
      ["03-schedule", 0.0, 3.8],
      ["04-consult", 0.2, 4.4],
      ["05-diagnosis", 0.1, 3.8],
      ["07-investigation", 0.0, 4.0],
      ["09-order", 0.6, 4.2],
      ["12-bill", 0.2, 4.4],
      ["14-results", 0.1, 4.4],
      ["15-release", 5.2, 4.0],
      ["16-report", 0.3, 3.2],
      ["@quote", 0, 1.8],
      ["@live", 0, 2.6],
    ],
  },
  "telemex-30s-16x9": {
    total: 30.0,
    segments: [
      ["01-register", 0.4, 3.4],
      ["03-schedule", 0.0, 3.4],
      ["04-consult", 0.2, 3.8],
      ["09-order", 0.6, 3.4],
      ["12-bill", 0.4, 3.8],
      ["14-results", 0.4, 3.4],
      ["15-release", 5.8, 3.4],
      ["@quote", 0, 2.2],
      ["@live", 0, 3.2],
    ],
  },
  "telemex-15s-9x16": {
    axis: "9x16",
    total: 15.0,
    segments: [
      ["01-register", 0.8, 2.0],
      ["03-schedule", 0.6, 2.0],
      ["04-consult", 1.0, 2.0],
      ["09-order", 1.2, 2.0],
      ["12-bill", 1.6, 2.0],
      ["16-report", 0.8, 2.0],
      ["@live", 0, 3.0],
    ],
  },
};

const CARDS = {
  "16x9": {
    "@quote": resolve(ROOT, "assets/frames/03-quote-16x9.png"),
    "@live": resolve(ROOT, "assets/frames/04-live-16x9.png"),
  },
  "9x16": { "@live": resolve(ROOT, "assets/frames/06-live-9x16.png") },
  "1x1": { "@live": resolve(ROOT, "assets/frames/07-keyart-1x1.png") },
};

/* ------------------------------------------------------------------ helpers */
function ff(argv) {
  execFileSync(FF, ["-v", "error", "-y", ...argv], { stdio: ["ignore", "ignore", "inherit"] });
}

function timecode(s) {
  const m = Math.floor(s / 60);
  const r = (s % 60).toFixed(1).padStart(4, "0");
  return `${String(m).padStart(2, "0")}:${r}`;
}

/* -------------------------------------------------------------------- work */
const dir = (...p) => resolve(ROOT, ...p);
for (const d of ["assets/motion/16x9", "assets/motion/9x16", "assets/motion/1x1", "assets/motion/assembly", "assets/stills", "build/tmp/assembly"]) {
  mkdirSync(dir(d), { recursive: true });
}

console.log(`source  ${runDir}`);
console.log(`        ${duration.toFixed(2)}s · 1512×945 · ${beats.marks.length} beat marks`);

/* stills */
for (const name of STILLS) {
  const src = resolve(CAPTURE, "shots", `${name}.png`);
  if (!existsSync(src)) {
    console.warn(`  ! missing still ${name}`);
    continue;
  }
  ff(["-i", src, "-vf", "scale=1920:-2:flags=lanczos", "-q:v", "3", dir("assets/stills", `${name}.jpg`)]);
}
console.log(`stills  ${STILLS.length} → assets/stills/`);

/* motion */
const manifest = {
  source: {
    file: runDir.replace(`${WORKSPACE}/`, ""),
    duration: Number(duration.toFixed(2)),
    frame: "1512×945 @ 2x, 30 fps",
    patient: "Amaka Obi",
    facility: "Telemex A",
    captured: new Date(t0).toISOString(),
  },
  beats: beatAt,
  clips: [],
  cuts: [],
};

for (const [id, fromSpec, toSpec, label, note] of CLIPS) {
  const start = Math.max(0, at(fromSpec));
  const end = Math.min(duration, at(toSpec));
  const clip = { id, label, note, source_in: Number(start.toFixed(2)), source_out: Number(end.toFixed(2)), duration: Number((end - start).toFixed(2)), renders: {} };
  for (const [axis, a] of Object.entries(AXES)) {
    const out = dir("assets/motion", axis, `${id}.mp4`);
    ff([
      "-ss", String(start),
      "-i", runDir,
      "-loop", "1",
      "-i", dir("assets/frames", a.bg),
      "-t", String(end - start),
      "-filter_complex",
      `[0:v]fps=30,scale=${a.ui[0]}:${a.ui[1]}:flags=lanczos,setsar=1[ui];` +
        `[1:v][ui]overlay=${a.x}:${a.y}:shortest=1,format=yuv420p[o]`,
      "-map", "[o]",
      "-an", "-r", "30",
      "-c:v", "libx264", "-preset", "slow", "-crf", axis === "16x9" ? "20" : "21",
      "-profile:v", "high", "-movflags", "+faststart",
      out,
    ]);
    clip.renders[axis] = out.replace(`${ROOT}/`, "");
  }
  manifest.clips.push(clip);
  console.log(`  ${id.padEnd(18)} ${timecode(start)}–${timecode(end)}  ${Object.keys(clip.renders).join(" ")}`);
}

/* picture lock */
if (!NO_CUTS) {
  for (const [name, cut] of Object.entries(CUTS)) {
    const sum = cut.segments.reduce((n, s) => n + s[2], 0);
    if (Math.abs(sum - cut.total) > 0.001) throw new Error(`${name}: segments sum to ${sum}, expected ${cut.total}`);

    const axis = cut.axis ?? "16x9";
    const size = `${AXES[axis].w}:${AXES[axis].h}`;
    const list = [];
    const tmp = dir("build/tmp/assembly");
    cut.segments.forEach(([id, inAt, dur], i) => {
      const seg = resolve(tmp, `${name}-${String(i).padStart(2, "0")}.mp4`);
      const src = CARDS[axis][id] ?? dir("assets/motion", axis, `${id}.mp4`);
      if (id.startsWith("@")) {
        ff([
          "-loop", "1", "-i", src, "-t", String(dur), "-r", "30",
          "-vf", `scale=${size}:flags=lanczos,setsar=1,format=yuv420p`,
          "-c:v", "libx264", "-preset", "slow", "-crf", "18", seg,
        ]);
      } else {
        ff([
          "-ss", String(inAt), "-i", src, "-t", String(dur),
          "-vf", "fps=30,setsar=1,format=yuv420p",
          "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "18", seg,
        ]);
      }
      list.push(`file '${seg}'`);
    });

    const listFile = resolve(tmp, `${name}.txt`);
    writeFileSync(listFile, `${list.join("\n")}\n`);
    const target = dir("assets/motion/assembly", `${name}.mp4`);
    ff(["-f", "concat", "-safe", "0", "-i", listFile, "-c", "copy", "-movflags", "+faststart", target]);
    manifest.cuts.push({
      file: target.replace(`${ROOT}/`, ""),
      axis,
      duration: cut.total,
      segments: cut.segments.map(([id, inAt, dur]) => ({ clip: id, in: inAt, duration: dur })),
    });
    console.log(`cut     ${name}.mp4  ${cut.total.toFixed(1)}s  ${cut.segments.length} segments`);
  }
}

writeFileSync(dir("assets/motion/manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(`manifest assets/motion/manifest.json`);
