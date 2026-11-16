# Sound brief — Telemex 45 s hybrid

**Job.** Add a female voice-over and a music bed to the locked film at
`landing/launch/assets/motion/assembly/telemex-45s-hybrid-16x9.mp4`
(1920×1080, 30 fps, 45.000 s, silent). Mux with `-c:v copy`; do not re-cut,
retime or re-encode the picture. Read `VIDEO-PROMPT.md` §2, §7 and §9 first.

**Why this exists.** The first pass sounded *depressing*: A minor, a 40–60 Hz
drone, one piano note per bar, a 2.2 s hall, and a flat synthetic read.
Restraint is a level, not a mood.

**Voice.** Female, Nigerian English, mid-register, warm, ~140 wpm, smiling but
matter-of-fact — a registrar showing a colleague her department, not an
announcer. Human read preferred; if TTS, three takes per line, keep the best.
Words are fixed, in/out seconds:

1. "Amaka arrives at nine." 4.5–6.3
2. "Her clinic day is already on the doctor's calendar." 9.7–13.0
3. "The chart she built at the desk is the chart the doctor reads." 13.2–17.0
4. "The order reaches the lab before she leaves the desk." 17.2–20.3
5. "Seventeen thousand naira — built from the order, not retyped." 21.9–26.7
6. "By afternoon the results are in, verified and released." 30.9–35.3
7. "The doctor reads the report in the same record." 38.1–41.2
8. "Telemex is live." 42.6–44.0

The hook (0–4.2) is music only. No line may overlap the next or run past 44.0.

**Music.** 88–92 BPM, major or mixolydian on D or G. Felt piano or mallets
carrying a recognisable 4-note motif (root–2–3–5) from 0:02, returning varied;
upright bass and a soft pad. No drums, no minor tonic, no sub-drone (high-pass
80 Hz), short room 0.7–1.2 s. Move at quarter- or eighth-note rate; one shape
only — intimate, opens at 30.8, settles. Resolve on the end card with a 9th on
top and a tail running to 45.0.

**Mix.** Voice −16 LUFS per line; bed −24 LUFS in the master, ducked 2 dB under
each line (20 ms attack / 300 ms release); master −14 LUFS, true peak ≤ −1 dBTP,
LRA ≤ 12.

**Deliver** `landing/launch/assets/delivery/telemex-45s-hybrid-16x9.mp4` with the
video stream MD5 unchanged, plus stems and one alternate bed. Claims: only
Hospital and Laboratory available now; no generated UI or text; original or
properly licensed music only.

**Gate.** Three people who have not read this brief must call it *warm, calm,
confident*. If anyone says *sad* or *corporate*, re-cut before mastering.
