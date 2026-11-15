# Telemex launch film — generation brief

**Product:** Telemex — the modular HMIS for hospitals and laboratories.
**Occasion:** public launch. The site and both packages go live today.
**Runtime:** 30 s master, 15 s cutdown.
**Formats:** 16:9 master, 9:16 vertical, 1:1 square.
**Tone:** quiet confidence. Editorial, not hype. One idea: *one record, every care team.*

Everything an agent needs is in this folder. Read §2 before generating anything;
those rules are the difference between a film we can publish and one we cannot.

---

## 1. The idea in one paragraph

A hospital is a sequence of handovers — front desk, clinic, laboratory, finance. Most
software makes each department keep its own copy, so the patient repeats their story
and the truth splits. Telemex keeps one record, so every handover reads from the same
chart. The film shows that sequence as a calm, continuous movement: one record carried
from arrival to result to invoice, ending on the announcement that the product is live.

There are no actors, no stock footage of doctors, no dramatised patients. The product
is the subject. Typography, real screens and pacing carry the film.

---

## 2. Non-negotiables

**Never generate text with the video model.** Every word on screen comes from the
supplied frame PNGs, or is typeset in the edit with the fonts in `assets/fonts/`.
Video models render type badly and will mangle "Telemex". If a shot needs a headline,
use the matching still from `assets/frames/` and move it in the edit.

**Never invent product UI.** Use only `assets/screens/*.webp` and the composed frames.
Do not generate a dashboard, a chart, a patient row or a "results" screen. Every pixel
of UI in the film must come from a real capture.

**Never add a claim we have not shipped.** The only status statements permitted:

| May say | Must not say |
|---|---|
| Hospital — available now | "full HMIS", "complete hospital system", "all-in-one" |
| Laboratory — available now | "full LIS", "bidirectional analyser", "QC", "chain of custody", "microbiology" |
| Outpatient care, laboratory, finance and reporting | inpatient, radiology, pharmacy or HMO as live |
| White-label deployment, book a demo | HIPAA / SOC 2 / ISO / CLIA compliance, "clinically validated" |
| Hospital Pharmacy — in development *(optional)* | Hospital Pharmacy as available, "live dispensing" |

No invented statistics ("40% faster", "used by 120 hospitals"), no customer logos, no
testimonials, no before/after claims. The demo patient names visible in the captures are
fictional and already public — leave them as they are.

**Never use:** stock footage of clinicians, smiling patient cutaways, stethoscopes,
heartbeat lines, red medical crosses, gloved hands, pills tumbling, handshake shots,
lens flares, glitch transitions, 3D device mockups spinning, or a voice that sounds like
a startup ad.

**Do not rotate, recolour or re-space the logo.** Lockups are supplied. The lime square
inside the mark is not optional and never changes colour.

---

## 3. Deliverables

| # | Deliverable | Spec |
|---|---|---|
| 1 | Master | 3840×2160, 30 fps, 30.0 s, H.264 High, 45–60 Mbps, −14 LUFS, −1 dBTP |
| 2 | Web master | 1920×1080, 30 fps, 16 Mbps |
| 3 | Vertical | 1080×1920, 30 fps, 30 s and 15 s |
| 4 | Square | 1080×1080, 30 fps, 15 s |
| 5 | Stills | 4 × 3840×2160 PNG: hook, quote, end card, key art (`assets/frames/4k/`) |
| 6 | Captions | `launch-film.srt` plus burned-in variants for 9:16 and 1:1 |

Frame rate stays 30 fps. Do not interpolate to 60. No motion blur beyond what the
camera move implies. Black is `#0C2A25`, never `#000000`.

---

## 4. Asset manifest

All paths are relative to this folder.

**Frames — use as plates / first frames** (`assets/frames/`, 1920×1080 unless noted;
4K versions in `assets/frames/4k/`)

| File | Size | Use |
|---|---|---|
| `01-hook-16x9.png` | 1920×1080 | Beat 1 title card |
| `02-product-16x9.png` | 1920×1080 | Beat 4 platform card |
| `03-quote-16x9.png` | 1920×1080 | Beat 5 principle card |
| `04-live-16x9.png` | 1920×1080 | Beat 6 end card |
| `05-hook-9x16.png` | 1080×1920 | Vertical hook |
| `06-live-9x16.png` | 1080×1920 | Vertical end card |
| `07-keyart-1x1.png` | 1080×1080 | Square / thumbnail |
| `08-lower-third.png` | 1920×1080, alpha | Overlay chip if a caption is needed |
| `04-live-16x9.png` in `4k/` | 3840×2160 | Final hold, for punch-ins |

**Real product captures** (`assets/screens/`, 2200×1375, 16:10, fictional demo data)

| File | Shows |
|---|---|
| `front-desk-dashboard.webp` | Registration, visit flow, waiting/complete counts |
| `lab-dashboard-reception.webp` | Laboratory reception, patient lookup, requests |
| `admin-dashboard.webp` | Facility metrics, today's flow, visit outcomes |
| `admin-dashboard-finance.webp` | Finance policy, refund bands, cash collection |
| `admin-dashboard-plan.webp` | Plan and package configuration |

**Logo** (`assets/logo/`)

- `logo-lockup-light.png` — 3200×920, transparent, for dark surfaces (primary)
- `logo-lockup-dark.png` — 3200×920, transparent, for paper surfaces
- `logo-mark-light.png`, `logo-mark-lime.png` — 1040×1040, transparent
- `telemex-lockup-light.svg`, `telemex-lockup-dark.svg`, `telemex-mark*.svg`, `telemex-wordmark.svg`

**Type** (`assets/fonts/`) — Fraunces (display), Instrument Sans (text). Both variable,
OFL licensed, licences included. Use them for any text added in the edit.

**Reference** (`assets/refs/`)

- `brand-sheet.png` — palette, type, logo rules, claim guardrails
- `storyboard.png` — the six beats with timecodes

---

## 5. Beat sheet — 30 s master

| Time | Beat | Picture | On-screen | Audio |
|---|---|---|---|---|
| 00:00–00:04 | Hook | `01-hook-16x9`. Push in 100→103%. Lime eyebrow first, then the headline, then the sub-line. | One record. Every care team. | Sub pulse in, room tone, no VO until 00:02 |
| 00:04–00:10 | The record | `front-desk-dashboard.webp` inside a dark card. Slow lateral drift left→right, 6% over 6 s, landing on the metric row. | *(none — let the UI speak)* | Four soft clicks on the four sentences |
| 00:10–00:16 | Departments | `lab-dashboard-reception.webp`, then a 12-frame dissolve to `admin-dashboard-finance.webp`. Each drifts 4%. | Nothing is re-typed. | Paper texture, low marimba |
| 00:16–00:21 | The platform | `02-product-16x9`. The card is already composed; push in 100→106% and settle. | The record moves with the patient. | Music opens, one clean low note |
| 00:21–00:26 | Principle | `03-quote-16x9` on paper. Hold, with a 3% push and a 400 ms mask reveal of the type block. | A hospital does not run on paperwork… | Music thins to a single sustained tone |
| 00:26–00:30 | Live | `04-live-16x9`. Logo settles 2 px, availability rows fade up, CTA pill arrives last with a 120 ms ease. | Telemex is live. / Hospital — available now / Laboratory — available now / telemex.com.ng | Resolve, soft impact on "live", tail out |

Cut rhythm: 4 s, 6 s, 6 s, 5 s, 5 s, 4 s. Hold the end card still for the final
1.5 s — no zoom, no shimmer. The URL must be readable without pausing.

---

## 6. Script

**Voice over — 70 words, ~30 s at a measured pace.** Warm, low, unhurried. British or
neutral West-African English. No upward inflection, no smiling delivery, no "Hey guys".

| In | Line |
|---|---|
| 00:02 | Every hospital runs on the same handful of moments. |
| 00:06 | A patient arrives. A decision is made. A result comes back. A bill is settled. |
| 00:11 | When every department keeps its own version, the patient repeats themselves — and the truth splits. |
| 00:17 | Telemex keeps one record, so the chart, the order, the result and the invoice are the same story. |
| 00:23 | Modular. White-label. Live today. |
| 00:27 | One record. Every care team. |

**On-screen text (exact strings, no rewording)**

```
TELEMEX
One record. Every care team.
A modular HMIS for hospitals and laboratories.
Hospital — available now
Laboratory — available now
telemex.com.ng
Book a demo · White-label deployment
```

The end card already contains all of these. Do not add a supered URL over other shots.

**Captions** (if burned in): max two lines, 6 words per line, sentence case, Instrument
Sans Medium, 32 px at 1080p, 4% background scrim, never over the logo or the CTA.

---

## 7. Shot prompts

Use these one at a time. Every prompt assumes the named still is supplied as the first
frame / image reference. Keep motion under 6% scale and 2% position unless stated.

### Shot 1 — Hook (4 s)

> A still title card on deep forest green. The camera pushes in almost imperceptibly,
> 3% over four seconds, with a soft ease-in-out. A very faint lime glow moves slowly
> behind the type from top right. Paper grain is static — it must not crawl or flicker.
> The typography is a supplied image: it does not re-render, warp, blur or change.
> No light leaks, no particles, no lens flare, no camera shake.

### Shot 2 — The record (6 s)

> A real hospital dashboard capture, presented as a large image on a dark forest field
> with a thin light border and a deep soft shadow. The camera drifts laterally from
> left to right across the interface, 6% over six seconds, at constant speed with an
> ease at both ends. Perspective stays flat — no tilt, no 3D rotation, no parallax
> between UI layers. The interface is crisp and unchanged throughout.

### Shot 3 — Departments (6 s)

> Two product captures in sequence. The first — laboratory reception — drifts slowly
> upward 4% over three seconds; a soft 12-frame dissolve lands on a finance screen
> drifting 4% the other way. Same dark field, same border and shadow, same flat
> perspective. Dissolve only: no whip, no glitch, no zoom blur.

### Shot 4 — Platform (5 s)

> A composed editorial frame: headline in a high-contrast serif at left, a product
> capture at right on a dark forest field. Push in 6% over five seconds, easing to a
> full stop at the end. The lime italic phrase keeps its exact colour. Nothing in the
> interface moves or animates; no element pops in.

### Shot 5 — Principle (5 s)

> A printed-feeling ivory card with a linen grain texture, a large serif quote and a
> clay rule. Nearly static: a 3% push and a two-pixel settle. The type block is revealed
> by a soft vertical mask in the first 400 ms, as if a sheet were being lifted. Warm
> light, no vignette, no dust motes.

### Shot 6 — Live (4 s)

> The end card on deep forest green: centred logo, "Telemex is live.", two availability
> rows, a lime pill containing telemex.com.ng. The logo settles two pixels downward
> and stops. The rows fade up at 60% and the pill arrives last. Hold completely still
> for the final 1.5 s. No glow pulse, no sparkle, no confetti.

**Transitions:** cuts inside beats 2–3, soft 12–16 frame dissolves between beats 1→2,
3→4, 4→5. Beat 5→6 is a cut to black for 4 frames, then the end card. Never cross-fade
text over text.

---

## 8. Master prompt — single block

Paste this when the agent needs one self-contained instruction. Attach, or point it at,
the six frames and the five screenshots listed in §4.

```
Create a 30-second premium launch film for Telemex, a modular hospital management
information system (HMIS) for hospitals and laboratories in Nigeria. The product is
going live today.

Visual language: editorial and restrained. Deep forest green (#0C2A25) fields, warm
ivory paper (#F6F3EA), one lime accent (#D9FF6B), clay (#E4593A) only as a rule. A
high-contrast serif (Fraunces) for headlines, a neutral grotesque (Instrument Sans) for
text. Paper-grain texture at 5%. Hairline rules. Generous negative space. Think a
well-printed hospital annual report, not a SaaS ad.

Structure, 30 seconds:
1. 0–4 s  Title card: "One record. Every care team." Slow 3% push-in.
2. 4–10 s Real front-desk dashboard capture on a dark field; slow lateral drift. No VO
   sync to UI, no invented widgets.
3. 10–16 s Laboratory reception capture, then a soft dissolve to a finance capture.
4. 16–21 s Composed platform frame: "The record moves with the patient." Push in and stop.
5. 21–26 s Ivory quote card: "A hospital does not run on paperwork. It runs on the same
   record, everywhere." Macro push, type revealed by a soft mask.
6. 26–30 s End card: "Telemex is live." with "Hospital — available now", "Laboratory —
   available now" and a lime pill reading telemex.com.ng. Hold still.

Motion: long eases, 700–1200 ms, cubic-bezier(0.16,1,0.3,1). No bounce, no snap, no
whip pans, no glitch, no parallax between UI layers, no camera shake. Cuts inside
sequences, short dissolves between sequences.

Audio: sparse, warm, modern; 90–95 BPM; sub pulse, muted marimba or felt piano, soft
paper and UI ticks, no vocals, no drums until 0:16. Mix to −14 LUFS. Voice over: low,
calm, unhurried, no hype.

Hard rules: all on-screen text comes from the supplied frames or is typeset with the
supplied fonts — never generate lettering. All product UI comes from the supplied real
captures — never invent screens, numbers, patient rows or charts. Never show stock
clinicians, patients, stethoscopes, red crosses or heartbeat graphics. Never claim
"full HMIS", "all-in-one", compliance certifications, or modules we have not shipped.
Deliver 16:9 3840×2160 30 fps, a 9:16 cutdown, a 15 s cut, and four stills.
```

---

## 9. Audio brief

- **Music:** minimal, human, slightly melancholic, resolving. Felt piano or muted
  marimba, low strings pad, soft sub. 90–95 BPM but no audible kit until 0:16; from
  0:16 a single soft kick every two bars, nothing busier.
- **Structure:** 0:00 sub + air → 0:04 four ticks on the four sentences → 0:10 texture
  and a rising pad → 0:16 open, one warm chord → 0:21 strip to a sustained tone →
  0:26 resolve with a soft low impact under "live" → tail to silence by 0:29.5.
- **Sound design:** paper lift on the quote card, one quiet UI tick as each dashboard
  lands, no whooshes except a 300 ms air movement into beat 6.
- **VO:** close, dry, 3–5 cm from the mic, minimal reverb, de-essed. −16 LUFS dialogue
  under −20 LUFS music; duck music 3 dB under speech.
- **Mix:** −14 LUFS integrated, true peak −1 dBTP, mono-compatible, no audible edit
  points. Check on a phone speaker at 60% before delivery.

---

## 10. Cuts and adaptations

**15 s cut** — keep the hook (2 s), the front-desk drift (4 s), the platform frame (5 s),
end card (4 s). Drop the departments and quote beats. VO becomes:

> One record, everywhere it is needed — chart, order, result, invoice. Telemex is live.
> One record. Every care team.

**9:16 vertical** — use `05-hook-9x16.png` and `06-live-9x16.png`. Product shots go
inside a 16:10 card with 64 px side margins; do not crop the UI mid-column. Keep the
top 12% and bottom 22% clear of text. Captions burned in, one line at a time, above
the CTA. Rebuild the push-ins for the narrower frame rather than cropping the 16:9.

**1:1 square** — `07-keyart-1x1.png` as the end card. 15 s. Same VO as the vertical.

**Stills** — export from `assets/frames/4k/`: hook, quote, end card, key art. No overlays,
no added text.

---

## 11. QC before delivery

- [ ] Every frame of UI traces back to a real capture; nothing invented.
- [ ] No text rendered by the model; no misspelling of "Telemex".
- [ ] End card shows "Hospital — available now" and "Laboratory — available now" only.
- [ ] No claim outside §2; no compliance badges; no invented numbers.
- [ ] Logo is unmodified, clear space ≥ its own height, lime centre intact.
- [ ] URL legible for at least 2 s; end card completely still for the last 1.5 s.
- [ ] Black is #0C2A25; paper is #F6F3EA; no pure white or pure black anywhere.
- [ ] Type is Fraunces / Instrument Sans — no substituted fonts.
- [ ] Loudness −14 LUFS, peaks under −1 dBTP, no clipping on phone speakers.
- [ ] 30 s master, 15 s cut, 9:16 and 1:1 exported, captions included.
