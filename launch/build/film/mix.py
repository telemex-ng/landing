#!/usr/bin/env python3
"""Mix the voice and the bed onto the hybrid 45 s master.

    build/tmp/venv/bin/python build/film/mix.py

Voice: the §7 read, placed by beat against VIDEO-PROMPT.md §9 (a 45 s ad, so a
subset of the lines: the film opens on the hook, and the take's longest pauses
fall on payment and release). Bed: build/tmp/music.wav, ducked 2 dB under each
line, sitting at −24 LUFS in the delivered master. Master: −14 LUFS / −1 dBTP.

Out: assets/delivery/telemex-45s-hybrid-16x9.mp4  (video stream copied)
     build/tmp/vo-track.wav, build/tmp/mix.wav
"""
import json
import pathlib
import re
import subprocess
import wave

import numpy as np

SR = 48000
FPS_DUR = 45.0
N = int(FPS_DUR * SR)
ROOT = pathlib.Path(__file__).resolve().parents[2]
VO = ROOT / "build/tmp/vo"
TMP = ROOT / "build/tmp"
OUT = ROOT / "assets/delivery/telemex-45s-hybrid-16x9.mp4"
SOURCE = ROOT / "assets/motion/assembly/telemex-45s-hybrid-16x9.mp4"

# §9 beats: 0–4.2 hook · 4.2 register · 9.6 schedule · 12.0 consult ·
# 17.0 order · 21.6 bill · 27.2 payment · 30.8 results · 34.4 release ·
# 38.0 report · 41.0 end card.
PLAN = [
    ("arrives", 4.5),
    ("calendar", 9.7),
    ("chart", 13.2),
    ("order", 17.2),
    ("naira", 21.9),
    ("afternoon", 30.9),
    ("report", 38.1),
    ("live", 42.6),
]

VO_TARGET = -16.0   # LUFS per line
MUSIC_TARGET = -24.0  # LUFS in the delivered master
DUCK_DB = 2.0
MASTER = -14.0


def read_wav(path):
    with wave.open(str(path), "rb") as w:
        assert w.getnchannels() == 1 and w.getframerate() == SR, f"{path}: expected mono 48k"
        data = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2")
    return data.astype(np.float64) / 32768.0


def write_wav(path, stereo):
    pcm = (np.clip(stereo, -1, 1) * 32767).astype("<i2")
    with wave.open(str(path), "wb") as w:
        w.setnchannels(stereo.shape[1])
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def loudness(path, block=0.4):
    """Integrated LUFS and true peak (dBFS) of a file, from ffmpeg's ebur128."""
    out = subprocess.run(
        ["ffmpeg", "-hide_banner", "-nostats", "-i", str(path),
         "-af", f"ebur128=peak=true:framelog=quiet", "-f", "null", "-"],
        capture_output=True, text=True,
    ).stderr
    integ = re.findall(r"I:\s*(-?\d+\.\d+) LUFS", out)
    tp = re.findall(r"True peak:\s*\n\s*Peak:\s*(-?\d+\.\d+) dBFS", out)
    if not integ:
        raise RuntimeError(f"could not measure {path}")
    return float(integ[-1]), float(tp[-1]) if tp else float("nan")


def norm_to(path, target, out_path):
    """Scale a mono file to an integrated loudness target."""
    i, _ = loudness(path)
    gain_db = target - i
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(path), "-af", f"volume={gain_db:.3f}dB",
         "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", str(out_path)],
        check=True,
    )
    return gain_db


def room(x, wet=0.08, seconds=0.6, cutoff=5000.0):
    """A short, dark room so the read sits in the same space as the bed."""
    rng = np.random.default_rng(3)
    n = int(seconds * SR)
    ir = rng.normal(0, 1, n) * np.exp(-6.0 * np.arange(n) / SR)
    ir[0] = 1.0
    a = np.exp(-2 * np.pi * cutoff / SR)
    acc, lp = 0.0, np.empty(n)
    for i in range(n):
        acc = (1 - a) * ir[i] + a * acc
        lp[i] = acc
    ir = lp / np.sqrt(np.sum(lp**2))
    size = 1 << (len(x) + n - 2).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[: len(x)]
    return x * (1 - wet) + y * wet


# ---------------------------------------------------------------- voice track
lines = json.loads((VO / "lines.json").read_text())
vo = np.zeros(N)
placed = []
normed = {}
for key, _ in PLAN:
    src = VO / f"{key}.wav"
    dst = TMP / f"vo-{key}.wav"
    norm_to(src, VO_TARGET, dst)
    normed[key] = read_wav(dst)

cursor = 0.0
for key, start in PLAN:
    data = normed[key]
    end = start + len(data) / SR
    assert end <= FPS_DUR, f"{key} ends at {end:.2f}s, past the last frame"
    assert start >= cursor, f"{key} starts at {start:.2f}s but the previous line ends at {cursor:.2f}s"
    idx = int(round(start * SR))
    vo[idx: idx + len(data)] += data
    placed.append((key, start, end))
    cursor = end

vo = room(vo, wet=0.07)
write_wav(TMP / "vo-track.wav", np.stack([vo, vo], axis=1))

# ------------------------------------------------------------------ music bed
with wave.open(str(TMP / "music.wav"), "rb") as w:
    assert w.getnchannels() == 2 and w.getframerate() == SR
    music = np.frombuffer(w.readframes(w.getnframes()), dtype="<i2").reshape(-1, 2).astype(np.float64) / 32768.0
assert len(music) >= N, "bed is shorter than the film"
music = music[:N]

# Ducking envelope: 10 ms frames, fast attack, slow release, 2 dB deep.
frame = 480
act = np.max(np.abs(vo[:N]).reshape(-1, frame), axis=1)
env = np.zeros_like(act)
for i in range(1, len(act)):
    coeff = 0.45 if act[i] > env[i - 1] else 0.05
    env[i] = env[i - 1] + coeff * (act[i] - env[i - 1])
env = np.clip(env / 0.06, 0, 1)
duck = 10 ** (-DUCK_DB * np.repeat(env, frame)[:N] / 20)
# smooth the frame steps
k = int(0.008 * SR)
kernel = np.ones(k) / k
duck = np.convolve(np.concatenate([duck[:1].repeat(k), duck]), kernel, mode="same")[k:]


def build(gain_db):
    bed = music * (10 ** (gain_db / 20)) * duck[:, None]
    mix = bed + np.stack([vo, vo], axis=1) * 0.96
    return bed, mix


# Iterate the bed so that it lands at −24 LUFS in the delivered master.
gain_db = 0.0
for _ in range(3):
    bed, mix = build(gain_db)
    peak = np.max(np.abs(mix))
    if peak > 0.98:
        mix = mix / peak * 0.98
        bed = bed / peak * 0.98
    write_wav(TMP / "mix.wav", mix)
    lmix, _ = loudness(TMP / "mix.wav")
    master_gain = MASTER - lmix
    write_wav(TMP / "bed.wav", bed * (10 ** (master_gain / 20)))
    lbed, _ = loudness(TMP / "bed.wav")
    if abs(lbed - MUSIC_TARGET) < 0.2:
        break
    gain_db += MUSIC_TARGET - lbed

_, mix = build(gain_db)
peak = np.max(np.abs(mix))
if peak > 0.98:
    mix = mix / peak * 0.98
write_wav(TMP / "mix.wav", mix)
lmix, _ = loudness(TMP / "mix.wav")
master_gain = MASTER - lmix
lvo, _ = loudness(TMP / "vo-track.wav")

print("  beat            in      out    dur")
for key, start, end in placed:
    print(f"  {key:12} {start:6.2f}s {end:6.2f}s  {end - start:4.2f}s")
print(f"\n  voice track   {lvo:6.1f} LUFS integrated (lines at {VO_TARGET:.0f})")
print(f"  bed gain      {gain_db:+.1f} dB  →  {lbed:6.1f} LUFS in the master")
print(f"  mix           {lmix:6.1f} LUFS  · master trim {master_gain:+.1f} dB")

# --------------------------------------------------------------------- mux
OUT.parent.mkdir(parents=True, exist_ok=True)
subprocess.run(
    [
        "ffmpeg", "-v", "error", "-y",
        "-i", str(SOURCE),
        "-i", str(TMP / "mix.wav"),
        "-filter_complex",
        # ceiling leaves ~0.35 dB for AAC overshoot so the master holds -1 dBTP
        f"[1:a]volume={master_gain:.3f}dB,alimiter=limit=0.855:attack=5:release=80:level=false[a]",
        "-map", "0:v:0", "-map", "[a]",
        "-c:v", "copy",
        "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2",
        "-shortest", "-movflags", "+faststart",
        str(OUT),
    ],
    check=True,
)

i, tp = loudness(OUT)
dur = float(subprocess.run(
    ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(OUT)],
    check=True, capture_output=True, text=True).stdout)
print(f"\n  → {OUT.relative_to(ROOT)}")
print(f"    {dur:.3f}s  {i:.1f} LUFS  true peak {tp:.1f} dBFS")
assert abs(dur - FPS_DUR) < 0.05, f"duration {dur}"
assert abs(i - MASTER) < 0.6, f"loudness {i}"
assert tp <= -1.0, f"true peak {tp}"
