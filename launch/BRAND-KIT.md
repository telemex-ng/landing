# Telemex brand kit — launch video

The values below are the ones the live site uses (`../styles.css`). If a frame and this
document disagree, the site wins — but they currently match.

---

## Colour

| Token | Hex | Use |
|---|---|---|
| Forest | `#0C2A25` | Primary field. Page, video background, deepest tone. |
| Pine | `#17453C` | Gradient mid-tone, secondary surfaces. |
| Teal | `#2F6A60` | Quiet emphasis, italic inside a quote. |
| Ink | `#101C1A` | Type on paper. Never pure black. |
| Paper | `#F6F3EA` | Warm ivory field for pause cards. |
| Paper 2 | `#FFFDF7` | Cards and the light logo lockup. |
| Lime | `#D9FF6B` | Signal only: live dots, one italic phrase, the CTA. |
| Clay | `#E4593A` | Rare emphasis: a rule, an eyebrow, an error. |
| Mist | `#DDEBE0` | Section wash (site only). |

Rules: never pure white or pure black. Lime never carries body copy at small sizes and
never fills more than roughly 8% of a frame. Clay is an accent — one element at a time.

## Type

| Role | Font | Notes |
|---|---|---|
| Display | **Fraunces** | Variable, `opsz 144`, `SOFT 0`, `WONK 0`, weight 400. Tracking −0.028em, leading 0.94. Italic for the second half of a headline. |
| Text | **Instrument Sans** | Variable, `wdth 100`, weights 400–600. Tracking −0.005em, leading 1.5. |
| Micro-label | Instrument Sans 600 | 11–15 px, tracking 0.22–0.26em, uppercase. |

Scale at 1920×1080 (multiply by 2 for a 4K timeline):

| Element | px |
|---|---|
| Hook headline | 152 |
| End-card headline | 148 |
| Section headline | 78 |
| Sub-line | 24 |
| Micro-label | 15 |
| Caption | 13 |

Never letterspace Fraunces. Never set a headline in Instrument Sans, or body copy in
Fraunces. Italic carries the emotional half of a line — one phrase, not a whole sentence.

## Logo

- The mark is three bars rotated 45°, with an 8×8 lime square at the centre. It is
  drawn, not traced: `telemex-mark.svg` is exact.
- Lockups ship in two colours only: light (`logo-lockup-light.png`, for forest) and dark
  (`logo-lockup-dark.png`, for paper). The lime centre is constant in both.
- Clear space ≥ the mark's height on all sides. Minimum on-screen width 120 px at 1080p.
- Do not rotate further, recolour the lime, add effects, outline it, or set the wordmark
  in another face. The wordmark is outlined from Fraunces — do not rebuild it.

## Surface and texture

- Grain: monochrome fractal noise, 5% opacity, overlay blend. Static — it must not
  animate or shimmer.
- Hairlines: 1 px, white at 16% on forest, ink at 14% on paper.
- Soft glow: a single lime or pine radial at 10–16% behind a subject. No coloured
  lens flares, no light streaks, no bokeh balls.
- Corners: 16–18 px on cards, 999 px on pills. Nothing is square except rules.

## Motion

- Easing: `cubic-bezier(0.16, 1, 0.3, 1)`. Durations 700–1200 ms for type; 4–6 s for
  camera moves.
- Allowed: masked line reveals, 3–6% push-ins, lateral drifts, cross-dissolves, one
  settle of 2 px. That is the whole vocabulary.
- Not allowed: bounce, overshoot, whip pans, glitch, parallax between UI layers, 3D
  rotation of screens, confetti, particles, animated gradients.
- A cut is better than a clever transition. The film should feel edited by a person
  with a scalpel, not generated.

## Product footage

The launch film is built from one continuous recording of the real product
(`CAPTURE.md`). The footage sets its own rules:

- **Fit, never crop.** The recording is 1512×945; the film is 16:9. The screen is
  fitted by height onto the forest matte — 96 px side bars at 1920×1080 — so no
  part of the interface is ever cut away. For 9:16 and 1:1 the screen sits in a
  band with the wordmark below and clear space above.
- **Punch-ins stop at 105 %,** and never crop the app's own chrome out of frame.
- **Never retime.** The pointer and the typing are human-speed on purpose. Speeding
  them up, reversing them or freezing a frame reads as fake immediately.
- **Overlays are chips, not captions.** One step plate (`assets/plates/`) per beat,
  bottom-left, 700 px wide at 1080p, on screen for the first ~2 s. No other type
  sits over product UI.
- **Matte is `#0C2A25`,** file `assets/frames/bg-16x9.png` (with `bg-9x16.png` and
  `bg-1x1.png`). Never pure black.
- **30 fps, hard cuts.** No dissolves between product shots, no motion blur.

## Voice

- Short declaratives. One idea per sentence. No exclamation marks.
- Speak to an administrator who has been sold software before: understate, then prove.
- Use the product's own nouns: patient record, encounter, order, specimen, verification,
  invoice, audit. Never "solution", "seamless", "revolutionary", "empower", "unlock".

## Claims

Say: Hospital available now · Laboratory available now · outpatient care, laboratory,
finance and reporting on one patient record · white-label deployment · append-only audit.

Do not say: full HMIS, full LIS, all-in-one, complete hospital system, inpatient,
radiology, pharmacy or HMO as live, bidirectional analyser, QC, chain of custody,
microbiology, HIPAA/SOC 2/ISO/CLIA, or any number we have not published.

## Files

| What | Where |
|---|---|
| Logo, SVG + transparent PNG | `assets/logo/` |
| Fonts (OFL) | `assets/fonts/` |
| Frames 1080p | `assets/frames/` |
| Frames 4K | `assets/frames/4k/` |
| Matte plates | `assets/frames/bg-16x9.png`, `bg-9x16.png`, `bg-1x1.png` |
| Product captures (stills) | `assets/screens/`, `assets/stills/` |
| Motion clips + locked cuts | `assets/motion/` |
| Step plates | `assets/plates/` |
| Brand sheet, storyboard | `assets/refs/` |
| Generator | `build/build-frames.mjs`, `build/render.sh`, `build/make-logo.py` |
| Capture harness | `build/capture/`, `CAPTURE.md` |
