#!/usr/bin/env python3
"""Write the restrained bed for the launch film (VIDEO-PROMPT.md §7).

    build/tmp/venv/bin/python build/film/music.py

90 BPM, soft felt-mallet notes over a low sustained pad, light room. No
percussion, no build, no risers. It resolves to A minor on the end card and its
tail runs to the last frame. Synthesised here rather than licensed, so the bed
is original and carries no content claim.

Out: build/tmp/music.wav  (48 kHz, stereo, 45.0 s + tail trimmed to 45.0)
"""
import pathlib
import wave

import numpy as np

SR = 48000
DUR = 45.0
N = int(DUR * SR)
BPM = 90.0
BEAT = 60.0 / BPM
BAR = 4 * BEAT
ROOT = pathlib.Path(__file__).resolve().parents[2]
OUT = ROOT / "build/tmp/music.wav"

rng = np.random.default_rng(7)

# A minor, voiced low and open: i – VI – III – VII.
CHORDS = [
    [110.00, 164.81, 220.00, 261.63],  # Am  A2 E3 A3 C4
    [87.31, 174.61, 220.00, 261.63],   # F   F2 F3 A3 C4
    [130.81, 196.00, 261.63, 329.63],  # C   C3 G3 C4 E4
    [98.00, 196.00, 246.94, 293.66],   # G   G2 G3 B3 D4
]


def env_ad(n, attack, decay_pow=4.0):
    t = np.arange(n) / SR
    a = 1.0 - np.exp(-t / max(attack, 1e-4))
    d = np.exp(-decay_pow * t)
    return a * d


def pad_note(freq, length, amp):
    n = int(length * SR)
    t = np.arange(n) / SR
    # slow swell, long release
    a = 1.0 - np.exp(-t / 0.9)
    r = np.minimum(1.0, np.maximum(0.0, (length - t) / 1.6))
    vib = 1.0 + 0.0016 * np.sin(2 * np.pi * 0.13 * t + rng.uniform(0, 6.28))
    sig = (
        np.sin(2 * np.pi * freq * vib * t)
        + 0.34 * np.sin(2 * np.pi * freq * 2 * vib * t + 0.4)
        + 0.13 * np.sin(2 * np.pi * freq * 3 * vib * t + 1.1)
    )
    return amp * a * r * sig


def mallet(freq, length, amp):
    n = int(length * SR)
    t = np.arange(n) / SR
    # felt hammer: quick soft attack, exponential ring, slightly inharmonic
    a = 1.0 - np.exp(-t / 0.006)
    ring = np.exp(-t / 0.85)
    sig = (
        np.sin(2 * np.pi * freq * t)
        + 0.30 * np.sin(2 * np.pi * freq * 2.001 * t) * np.exp(-t / 0.42)
        + 0.12 * np.sin(2 * np.pi * freq * 3.004 * t) * np.exp(-t / 0.24)
        + 0.05 * np.sin(2 * np.pi * freq * 4.01 * t) * np.exp(-t / 0.14)
    )
    body = 0.35 * np.sin(2 * np.pi * (freq / 2) * t) * np.exp(-t / 0.28)
    return amp * a * (sig * ring + body)


def fft_convolve(x, ir):
    n = len(x) + len(ir) - 1
    size = 1 << (n - 1).bit_length()
    y = np.fft.irfft(np.fft.rfft(x, size) * np.fft.rfft(ir, size), size)[:n]
    return y


def reverb_ir(seconds, decay=3.6, seed=1):
    r = np.random.default_rng(seed)
    n = int(seconds * SR)
    t = np.arange(n) / SR
    ir = r.normal(0, 1, n) * np.exp(-decay * t)
    ir[: int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))  # pre-delay soften
    # gentle darkening: one-pole low-pass
    out = np.copy(ir)
    a = 0.32
    for _ in range(2):
        out = a * out + (1 - a) * np.concatenate([[out[0]], out[:-1]])
    return out / np.sqrt(np.sum(out**2))


def one_pole_lp(x, cutoff):
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.empty_like(x)
    acc = 0.0
    for i in range(len(x)):
        acc = (1 - a) * x[i] + a * acc
        y[i] = acc
    return y


# --- write the harmony -------------------------------------------------------
bars = int(np.ceil(DUR / BAR))
L = np.zeros(N + int(2.0 * SR))
R = np.zeros_like(L)

for b in range(bars):
    start = b * BAR
    if start >= DUR:
        break
    chord = CHORDS[b % len(CHORDS)]
    length = min(BAR + 0.9, DUR + 1.0 - start)
    idx = int(start * SR)
    for j, f in enumerate(chord):
        amp = 0.085 if j == 0 else 0.052
        note = pad_note(f, length, amp)
        n = len(note)
        # spread the pad wide: upper voices lean opposite ways
        pan = 0.5 + (0.22 if j % 2 else -0.22) * (1 if j else 0.4)
        L[idx: idx + n] += note * (1 - pan * 0.55)
        R[idx: idx + n] += note * (0.55 + pan * 0.55)

# sparse felt notes: one per bar, occasionally two, humanised timing
for b in range(bars):
    start = b * BAR + rng.uniform(-0.012, 0.012)
    if start >= DUR - 0.2:
        break
    chord = CHORDS[b % len(CHORDS)]
    root = chord[0] * 2  # an octave up from the pad root
    pick = [root, chord[1] * 2, chord[2], chord[3]][b % 4]
    amp = 0.16 if b % 4 == 0 else 0.115
    note = mallet(pick, 3.4, amp)
    idx = int(start * SR)
    n = min(len(note), len(L) - idx)
    L[idx: idx + n] += note[:n]
    R[idx: idx + n] += note[:n] * 0.94
    if b % 2 == 1:
        # a quiet answer a fifth above, late in the bar
        off = start + rng.uniform(1.9, 2.2)
        note = mallet(pick * 1.498, 2.6, amp * 0.5)
        idx = int(off * SR)
        n = min(len(note), len(L) - idx)
        if n > 0:
            L[idx: idx + n] += note[:n]
            R[idx: idx + n] += note[:n] * 0.9

# --- end: resolve to Am, let it ring to the last frame ----------------------
tail_start = 41.0
idx = int(tail_start * SR)
for f, amp in [(110.0, 0.10), (164.81, 0.065), (220.0, 0.055), (261.63, 0.045)]:
    note = pad_note(f, DUR + 1.4 - tail_start, amp)
    n = min(len(note), len(L) - idx)
    L[idx: idx + n] += note[:n] * 0.9
    R[idx: idx + n] += note[:n]
note = mallet(220.0, 4.0, 0.15)
n = min(len(note), len(L) - idx)
L[idx: idx + n] += note[:n]
R[idx: idx + n] += note[:n] * 0.95

# --- room -------------------------------------------------------------------
ir = reverb_ir(2.2, decay=3.2, seed=11)
ir_r = reverb_ir(2.2, decay=3.2, seed=12)
wet = 0.17
Lw = fft_convolve(L, ir)[: len(L)]
Rw = fft_convolve(R, ir_r)[: len(R)]
L = L * (1 - wet) + Lw * wet
R = R * (1 - wet) + Rw * wet

# --- shape ------------------------------------------------------------------
L = one_pole_lp(L, 6200)
R = one_pole_lp(R, 6200)
# high-pass at ~45 Hz
for sig in (L, R):
    hp = sig - one_pole_lp(sig, 45)
    sig[:] = hp

stereo = np.stack([L[:N], R[:N]], axis=1)
# fade the last 1.1 s to silence exactly on the final frame; leave a musical tail
fade = np.ones(N)
f = int(1.1 * SR)
fade[-f:] = np.linspace(1, 0, f) ** 1.6
stereo *= fade[:, None]

peak = np.max(np.abs(stereo))
stereo = stereo / peak * 0.72

pcm = (np.clip(stereo, -1, 1) * 32767).astype("<i2")
with wave.open(str(OUT), "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())

print(f"  {OUT.relative_to(ROOT)}  {DUR:.1f}s  stereo  peak {20 * np.log10(np.max(np.abs(stereo))):.1f} dBFS")
