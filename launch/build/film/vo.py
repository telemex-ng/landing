#!/usr/bin/env python3
"""Synthesise the §7 voice-over, one file per line, for timing against picture.

    build/tmp/venv/bin/python build/film/vo.py

Writes build/tmp/vo/<id>.wav (48 kHz mono) and build/tmp/vo/lines.json with the
measured duration of each line. Each line is generated separately so it can be
placed on its own beat instead of following the model's paragraph rhythm.
"""
import asyncio
import json
import pathlib
import subprocess

import edge_tts

ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "build/tmp/vo"
VOICE = "en-NG-EzinneNeural"   # Nigerian English, female
RATE = "-18%"                  # unhurried, ~143 wpm
PITCH = "-6Hz"                 # lower-middle register

# §7, verbatim. The hybrid edit uses a subset; all are generated so the cut can
# choose by measured length rather than by guess.
LINES = [
    ("arrives", "Amaka arrives at nine."),
    ("calendar", "Her clinic day is already on the doctor's calendar."),
    ("chart", "The chart she built at the desk is the chart the doctor reads."),
    ("diagnosis", "Findings become a diagnosis. The diagnosis becomes a plan."),
    ("order", "The order reaches the lab before she leaves the desk."),
    ("raised", "Raised once, at the front desk."),
    ("naira", "Seventeen thousand naira — built from the order, not retyped."),
    ("afternoon", "By afternoon the results are in, verified and released."),
    ("report", "The doctor reads the report in the same record."),
    ("record", "One record. Every handover."),
    ("live", "Telemex is live."),
]


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    meta = {}
    for key, text in LINES:
        mp3 = OUT / f"{key}.mp3"
        wav = OUT / f"{key}.wav"
        await edge_tts.Communicate(text, VOICE, rate=RATE, pitch=PITCH).save(str(mp3))
        # Trim the model's head/tail padding so placement is exact.
        subprocess.run(
            [
                "ffmpeg", "-v", "error", "-y", "-i", str(mp3),
                "-af", "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,"
                       "areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse",
                "-ar", "48000", "-ac", "1", "-c:a", "pcm_s16le", str(wav),
            ],
            check=True,
        )
        dur = float(
            subprocess.run(
                ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)],
                check=True, capture_output=True, text=True,
            ).stdout.strip()
        )
        meta[key] = {"text": text, "duration": round(dur, 3), "file": str(wav.relative_to(ROOT))}
        print(f"  {key:10} {dur:5.2f}s  {text}")

    (OUT / "lines.json").write_text(json.dumps(meta, indent=2) + "\n")
    print(f"\n  total speech {sum(v['duration'] for v in meta.values()):.2f}s over {len(meta)} lines")


asyncio.run(main())
