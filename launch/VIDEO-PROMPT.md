# Telemex launch film — edit brief

**Product:** Telemex — the modular HMIS for hospitals and laboratories.
**Occasion:** public launch. Hospital and Laboratory go live today.
**Runtime:** 45 s master, 30 s and 15 s cutdowns.
**Formats:** 16:9 master, 9:16 vertical, 1:1 square.
**Footage:** one continuous, real screen recording of the six-step outpatient
journey — Register → Schedule → Consult → Order → Bill → Report — with the same
patient, Amaka Obi, the same facility (Telemex A) and the same day.

This is not a UI mock-up and not a stock-footage film. Every pixel of product on
screen is a real capture of the software running; the edit's job is to choose
what to show and to typeset the words around it. The clip library, the beat
sheet and the picture-locked cuts are all in this folder.

---

## 1. The idea in one paragraph

A hospital is a sequence of handovers. Front desk, nurse, doctor, laboratory,
cashier — most software gives each of them their own copy of the patient, so she
repeats her story and the truth splits. Telemex keeps one record, so each
handover reads from the chart the last one wrote. The film follows one patient
through all six handovers in real time, then stops and says the thing the
sequence proves: *one record, every care team.*

There are no actors, no stock clinicians, no dramatised patients, no device
mock-ups. The product is the subject.

---

## 2. Non-negotiables

**Never generate text with the video model.** Every word on screen is typeset in
the edit from the supplied frames and plates, or already exists inside the
recorded UI. Video models mangle type, and a misspelled "Telemex" is a
publishing blocker. If a shot needs a headline, use the matching frame from
`assets/frames/`.

**Never generate product UI.** Do not synthesise a dashboard, a chart, a patient
row, a result table or a notification. If the edit needs a screen, use a clip or
a still from this folder — they come from one take, and consistency is the
whole point. The only permitted transformation of UI footage is a scale/crop
that stays inside the recorded frame (see §6).

**Never add a claim we have not shipped.** The only status statements allowed:

| May say | Must not say |
|---|---|
| Hospital — available now | "full HMIS", "complete hospital system", "all-in-one" |
| Laboratory — available now | "full LIS", "bidirectional analyser", "QC", "chain of custody", "microbiology" |
| Outpatient care, laboratory, finance and reporting | inpatient, radiology, pharmacy or HMO as live |
| White-label deployment, book a demo | HIPAA / SOC 2 / ISO / CLIA compliance, "clinically validated" |
| Hospital Pharmacy — in development *(optional)* | Hospital Pharmacy as available, "live dispensing" |

No invented statistics ("40% faster", "used by 120 hospitals"), no customer
logos, no testimonials, no before/after claims. Amaka Obi and the staff names in
the footage are fictional demo data belonging to the demo tenant; leave them
exactly as captured. Do not add new names.

**Never use:** stock footage of clinicians, smiling patient cutaways,
stethoscopes, heartbeat lines, red medical crosses, gloved hands, pills
tumbling, handshake shots, lens flares, glitch transitions, spinning 3D devices,
or a voice that sounds like a startup ad.

**Do not rotate, recolour or re-space the logo.** Lockups are supplied. The lime
square inside the mark is not optional and never changes colour.

**Do not speed up, reverse or freeze the pointer.** The motion in these clips is
how a person actually used the product. Retiming it to look "snappier" is the
one thing that makes real footage read as fake.

---

## 3. Deliverables

| # | Deliverable | Spec |
|---|---|---|
| 1 | Master | 1920×1080, 30 fps, 45.0 s, H.264 High, 12–20 Mbps, −14 LUFS, −1 dBTP |
| 2 | Cutdown | 1920×1080, 30 fps, 30.0 s, same loudness |
| 3 | Vertical | 1080×1920, 30 fps, 45 s and 15 s |
| 4 | Square | 1080×1080, 30 fps, 15 s |
| 5 | Stills | 4 × 1920×1080 PNG: hook, quote, end card, key art (`assets/frames/`) |
| 6 | Captions | `launch-film.srt` plus burned-in variants for 9:16 and 1:1 |

Native resolution is 1920×1080: the capture is a 1512×945 viewport at 2× device
pixel ratio. Do not deliver a 4K master — upscaling UI text only makes it soft.
Frame rate stays 30 fps; do not interpolate to 60. Matte black is `#0C2A25`,
never `#000000`. Every cut is a hard cut: no dissolves between product shots,
no whip pans, no zoom transitions.

---

## 4. The clip library

`assets/motion/` — silent H.264, 30 fps, `+faststart`, cut from the master take.
Every clip is graded nothing and matted on the brand field, so they intercut
without matching work.

- `assets/motion/16x9/` — all sixteen clips, 1920×1080. **Use these by default.**
- `assets/motion/9x16/` — the same sixteen clips, 1080×1920, already composed
  for vertical: the screen sits in a band with the wordmark below and clear
  space above for a plate or caption.
- `assets/motion/1x1/` — the same sixteen, 1080×1080.
- `assets/motion/assembly/` — picture-locked reference cuts (silent):
  `telemex-45s-16x9.mp4`, `telemex-30s-16x9.mp4`, `telemex-15s-9x16.mp4`.
  **Match their rhythm.** They exist so the edit has a spine, not so it has to
  be re-timed.
- `assets/motion/manifest.json` — the source timecode of every cut.

| Clip | Source | Length | What happens |
|---|---|---|---|
| `01-register.mp4` | 00:08.2–00:23.2 | 15.0 s | Front desk registers Amaka Obi; the chart starts here. |
| `02-triage.mp4` | 00:33.5–00:48.0 | 14.5 s | Nurse records vitals and hands the patient on. |
| `03-schedule.mp4` | 00:52.4–00:56.2 | 3.8 s | The doctor's day, already booked. |
| `04-consult.mp4` | 01:09.0–01:14.0 | 5.0 s | Clinical charting on the same record. |
| `05-diagnosis.mp4` | 01:25.6–01:29.6 | 4.0 s | ICD-10 diagnosis lands on the chart. |
| `06-plan.mp4` | 01:30.6–01:36.0 | 5.4 s | Plan and investigations in one tab. |
| `07-investigation.mp4` | 01:39.6–01:44.6 | 5.0 s | Consultation order sent to the lab. |
| `08-published.mp4` | 01:51.4–01:53.9 | 2.5 s | Consultation published. |
| `09-order.mp4` | 01:57.4–02:02.6 | 5.2 s | Front desk raises the laboratory request. |
| `10-worklist.mp4` | 02:15.6–02:18.4 | 2.8 s | The lab receives it and starts the work. |
| `11-specimens.mp4` | 02:29.6–02:34.2 | 4.6 s | Specimen collected against the request. |
| `12-bill.mp4` | 02:44.2–02:52.3 | 8.1 s | The bill is built from the order, not retyped. |
| `13-payment.mp4` | 02:53.6–02:58.4 | 4.8 s | Payment taken, receipt issued. |
| `14-results.mp4` | 03:04.2–03:08.6 | 4.4 s | Results entered and verified. |
| `15-release.mp4` | 03:31.4–03:40.8 | 9.4 s | Report released to the clinician. |
| `16-report.mp4` | 03:50.3–03:54.2 | 3.8 s | The doctor opens the released report. |

**Stills** (`assets/stills/`, 1920 px wide) are the cursor-free versions of the
same moments, for holds, thumbnails and any frame that needs to sit still.

**Step plates** (`assets/plates/plate-01-register.png` … `plate-06-report.png`,
transparent PNG at 2×) are the numbered chips that carry the story: `01
REGISTER`, `02 SCHEDULE`, `03 CONSULT`, `04 ORDER`, `05 BILL`, `06 REPORT`. Lay
one on the first ~2 s of each beat, bottom-left, at 1× size for 1920×1080
(≈ 700 px wide). They are the only added graphic element inside product shots.

---

## 5. Beat sheet — 45 s master

| Time | Beat | Picture | Overlay | Voice |
|---|---|---|---|---|
| 00:00–00:04 | 01 Register | `01-register.mp4`, in at 0.0. The registration form fills. | `plate-01-register`, fades in at 00:00.6 | "Amaka arrives at nine." |
| 00:04–00:08 | 02 Schedule | `03-schedule.mp4` from 0.0. Calendar, then the appointment popover. | `plate-02-schedule` | "Her clinic day is already on the doctor's calendar." |
| 00:08–00:12 | 03 Consult | `04-consult.mp4` from 0.2. Charting writes into the same chart. | `plate-03-consult` | "The chart she built at the desk is the chart the doctor reads." |
| 00:12–00:16 | Diagnosis | `05-diagnosis.mp4` from 0.1. Two ICD-10 codes land; autosave confirms. | — | "Findings become a diagnosis. The diagnosis becomes a plan." |
| 00:16–00:20 | Investigation | `07-investigation.mp4` from 0.0. Tests added, order generated. | — | "The order reaches the lab before she leaves the desk." |
| 00:20–00:25 | 04 Order | `09-order.mp4` from 0.6. Front desk raises the laboratory request. | `plate-04-order` | "Raised once, at the front desk." |
| 00:25–00:29 | 05 Bill | `12-bill.mp4` from 0.2. Department bill, then the invoice for ₦17,000. | `plate-05-bill` | "Seventeen thousand naira — built from the order, not retyped." |
| 00:29–00:33 | Results | `14-results.mp4` from 0.1. Results entered, verified. | — | "By afternoon the results are in, verified and released." |
| 00:33–00:37 | Release | `15-release.mp4` from 5.2. Release dialog, then "Report released". | — | — |
| 00:37–00:41 | 06 Report | `16-report.mp4` from 0.3. The doctor reads the released report. | `plate-06-report`, fades in at 00:37.4 | "The doctor reads the report in the same record." |
| 00:41–00:42.4 | Pause | `assets/frames/03-quote-16x9.png`, held. 3 % push, no other move. | — | "One record. Every handover." |
| 00:42.4–00:45 | Live | `assets/frames/04-live-16x9.png`, held still. Availability rows, then the CTA. | — | "Telemex is live." |

The plates are the only text inside product shots. Do not add captions over
UI beyond the plate; if a line of VO needs a visual anchor, cut to the next
beat early instead.

---

## 6. Reframing rules

The 9:16 and 1:1 clips are already composed: the screen is fitted by height into
a brand matte with the wordmark below. Use them as they are.

If a vertical cut needs a closer read of a field, punch in on the 16:9 clip —
**but never past 105 %**, and never with a crop that cuts the app's own chrome
(sidebar, header, tabs) out of frame. The screen is dense; a close crop that
loses context reads as a different product. Prefer the composed vertical clip.

Two things the footage already does that the edit should not undo:

- The pointer is real, human-speed, and sometimes idles. Let it.
- Typing is real typing, at reading speed. Do not time-remap it.

---

## 7. Voice and music

**Voice.** ~95 words, 45 s, warm and unhurried, 135–145 wpm. Lower-middle
register, level, no rising taglines. Nigerian English is preferred; a neutral
British or West-African-influenced read also works. The voice is a registrar
explaining a process to a colleague, not an announcer selling anything.

**Script (final, record as written):**

> Amaka arrives at nine.
> Her clinic day is already on the doctor's calendar.
> The chart she built at the desk is the chart the doctor reads.
> Findings become a diagnosis. The diagnosis becomes a plan.
> The order reaches the lab before she leaves the desk.
> Raised once, at the front desk.
> Seventeen thousand naira — built from the order, not retyped.
> By afternoon the results are in, verified and released.
> The doctor reads the report in the same record.
> One record. Every handover.
> Telemex is live.

**Music.** One restrained bed: soft mallet or felt piano, a low sustained pad,
light room tone. 84–92 BPM, no build-drop, no risers, no "corporate uplift".
Cuts land on the beat where it is free; do not chase it. Music sits at −24 LUFS
under the voice, ducks 2 dB under each line, and resolves on "live" with a tail
that runs to the last frame.

**Music — how to licence it.** The kit ships silent on purpose: the licence has
to be bought by the channel that publishes, not by whoever cuts the film. Ask a
library for all four of these, in writing:

1. **sync** (the right to pair music with picture), not just a download;
2. **online advertising** — a "content"/"social" tier usually excludes paid ads;
3. **perpetual, worldwide**, including future re-cuts of the same campaign;
4. **stems or a 60 s / 30 s edit**, so the cutdowns re-use the same theme.

Avoid tracks flagged "Content ID", "personal use" or "non-commercial" — they
will be claimed the moment the ad runs. Institutional buyers (a hospital group)
are typically asked to name the advertiser and the media plan at purchase.

**Tempo-lock.** Both masters run at 30 fps. If the chosen bed is 90 BPM, a
downbeat falls every 20 frames (0.667 s); the hybrid cut's points sit within ten
frames of that grid, so a bed at 90 BPM lands on the important cuts after a nudge
of at most a third of a second. Nudge the cut, never the pointer.

**Silence is part of the mix.** The pause frame at 00:41 should be the quietest
point in the film.

---

## 8. Cutdowns

**30 s** (`assets/motion/assembly/telemex-30s-16x9.mp4` is the locked order):

| Time | Beat | Clip |
|---|---|---|
| 00:00–00:03.4 | Register | `01-register` from 0.4 |
| 00:03.4–00:06.8 | Schedule | `03-schedule` from 0.0 |
| 00:06.8–00:10.6 | Consult | `04-consult` from 0.2 |
| 00:10.6–00:14.0 | Order | `09-order` from 0.6 |
| 00:14.0–00:17.8 | Bill | `12-bill` from 0.4 |
| 00:17.8–00:21.2 | Results | `14-results` from 0.4 |
| 00:21.2–00:24.6 | Release | `15-release` from 5.8 |
| 00:24.6–00:26.8 | Pause | quote card |
| 00:26.8–00:30.0 | Live | end card |

VO: keep lines 1, 3, 5, 7, 10, 11. Drop the rest — do not speed the read.

**15 s** (`telemex-15s-9x16.mp4`): six beats at 2 s each — register, schedule,
consult, order, bill, report — then the end card for 3 s. No VO except "Telemex
is live." on the card. Vertical only; the square 15 uses the same six beats and
`07-keyart-1x1.png` as the card.

Captions are burned in for 9:16 and 1:1 and delivered as a sidecar for 16:9.
Set them in Instrument Sans 500, 42 px at 1080 wide, one line, bottom-safe with
the platform UI, and never in the top third where the plates live.

---

## 9. Hybrid cut — the reference-style master

`assets/motion/assembly/telemex-45s-hybrid-16x9.mp4` is a second 45 s master,
cut in the register of a brand film rather than a product demo: three rendered
motion scenes interleaved with the same real captures. Nothing in it is
invented — the rendered scenes carry only type and crops of real UI, and every
product pixel still traces back to the take.

Why two masters: the §5 cut is evidence, this one is an ad. Use the hybrid for
paid social, the homepage hero and the launch post; keep the §5 cut for demos,
press and the sales deck, where uninterrupted product motion is the point.

**This master is 16:9 only.** The vertical and square deliverables stay with the
§5 capture cut, whose clips are already composed for those frames. Building a
vertical hybrid means re-laying-out the three rendered scenes at 1080×1920 —
a new layout, not a crop — and has deliberately not been done.

| Time | Beat | Source | Device |
|---|---|---|---|
| 00:00–04.2 | Hook | `motion/hook.mp4` | rendered — one patient / six handovers / one record, step rail |
| 00:04.2–09.6 | 01 Register | `01-register` from 0.6 | real. Ends on "Patient created" and the queue settling |
| 00:09.6–12.0 | 02 Schedule | `03-schedule` from 0.8 | real. Out at 3.2, before the day view opens another patient's card |
| 00:12.0–17.0 | 03 Consult | `04-consult` from 0.0 | real. Autosave confirms on the last frame |
| 00:17.0–21.6 | 04 Order | `motion/cards.mp4` | rendered — order → worklist → specimen, real UI crops |
| 00:21.6–27.2 | 05 Bill | `12-bill` from 0.2 | real |
| 00:27.2–30.8 | Payment | `13-payment` from 0.0 | real. Receipt at 3.5; out before the 4.6 white flash |
| 00:30.8–34.4 | Results | `14-results` from 0.1 | real |
| 00:34.4–38.0 | Release | `15-release` from 5.2 | real |
| 00:38.0–41.0 | 06 Report | `16-report` from 0.3 | real |
| 00:41.0–45.0 | End | `motion/end.mp4` | rendered — Hospital and Laboratory, available now |

Rules specific to this cut:

- **Hard cuts only**, same as §5. The paper card scene is the only light beat and
  the contrast is the transition; do not dissolve into it.
- **No step plates.** The number lives in the rendered scenes; a plate over live
  UI would double up. The plates stay a device of the §5 cut.
- **The register beat has no queue payoff.** Registration creates the patient
  record; her visit enters today's queue through a separate walk-in flow, so the
  beat ends on the "Patient created" confirmation and the queue settling.
  Do not hold on the queue expecting her row to appear.
- **The schedule beat stops at 3.2.** Later in that clip the day view opens an
  appointment card for another patient by name; holding past it contradicts the
  voice-over.
- **Rendered scenes are never re-timed by hand.** `build/motion/scene.html`
  exposes `renderAt(t)`, a pure function of time, so a frame is reproducible and
  the sequence can be rebuilt at any length.
- **Card crops are 1:1 with their display size** (520×325 out of the 1920 px
  stills) so real UI stays sharp; do not enlarge them.

---

## 10. Master prompt for the agent

> Assemble a 45-second launch film for Telemex, a modular HMIS for hospitals and
> laboratories, using only the supplied real screen-recording clips. The story
> is one patient — Amaka Obi — moving through six handovers in one day:
> register, schedule, consult, order, bill, report. Cut it as a calm, continuous
> sequence on hard cuts, in the order given by `assets/motion/assembly/telemex-45s-16x9.mp4`.
> The product is the subject: no actors, no stock footage, no generated UI, no
> generated text. Every on-screen word is either already in the recording or
> comes from the supplied frames and step plates. Overlay one numbered step
> plate (01 Register … 06 Report) at the start of each beat. Hold the paper
> quote card for 1.8 s at 00:41 and the "Telemex is live" card for the last
> 2.6 s, with "Hospital — available now" and "Laboratory — available now".
> Voice: warm, unhurried, ~95 words, never salesy. Music: restrained, felt
> piano and a low pad, no risers or drops, resolves on "live". Deliver
> 1920×1080 30 fps, a 30 s cut, a 1080×1920 15 s cut, a 1080×1080 15 s cut,
> captions, and four stills. Do not upscale, do not add claims, do not
> re-time the pointer.

---

## 11. QC before publishing

- [ ] All product pixels trace back to `assets/motion/` or `assets/stills/`.
- [ ] No generated text or invented UI anywhere in frame.
- [ ] Patient name reads "Amaka Obi" in every shot it appears; facility reads
      "Telemex A"; no second date or facility appears.
- [ ] Plates 01–06 each appear once, in order, and are legible at 100 %.
- [ ] Hybrid cut only: no plate over live UI, card crops shown at 1:1, register
      beat out before the queue, schedule beat out at 3.2.
- [ ] Claims limited to Hospital and Laboratory available now.
- [ ] End card holds long enough to read the URL without pausing (≥ 2 s).
- [ ] 30 fps, no interpolated frames, no retimed pointer.
- [ ] Loudness −14 LUFS integrated, true peak ≤ −1 dBTP; music never masks VO.
- [ ] Captions match the read word for word, including "naira".
- [ ] Vertical and square cuts keep the app chrome in frame.
- [ ] No stock footage, no compliance badges, no invented numbers.

---

## 12. Rebuilding this kit

The clips are cut mechanically from the single take, so the edit and the
documentation cannot drift:

```sh
./build/capture/extract.mjs     # clips, stills, assemblies, manifest
./build/render.sh               # frames, plates, mattes, storyboard, logos
./build/capture/run.sh          # re-record the whole take (needs the servers)
```

The hybrid cut adds two steps, in order:

```sh
node build/motion/render.mjs    # 3 rendered scenes → assets/motion/motion/
node build/motion/assemble.mjs  # hybrid 45 s master + contact sheet
```

`build/motion/scene.html` holds all three scenes; `renderAt(t)` is the whole
animation model, and `DURATIONS` in both scripts is the single place a scene
length is set. `build/motion/assemble.mjs` refuses to cut if the EDL does not
sum to 45.000.

`CAPTURE.md` documents the recording itself: the tenant, the fixtures, the
pointer overlay, and the two product fixes the take depends on.
