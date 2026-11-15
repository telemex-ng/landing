# Capture — how the launch film was recorded

The film is one continuous screen recording of the real product, driven by
Playwright. There is no mock-up layer, no composited UI and no after-effects
wizardry: the browser was operated the way a front-desk clerk, a nurse, a
doctor, a laboratory officer and a cashier would operate it, at human speed, and
the screen was recorded.

This document covers how to reproduce that take.

---

## 1. What the take contains

One patient, one day, one facility, six handovers:

1. **Register** — the front desk registers Amaka Obi and opens a walk-in visit.
2. **Triage** — the nurse records vitals; the patient enters the doctor's queue.
3. **Schedule** — the doctor's day, already booked with three clinic visits.
4. **Consult** — claim, chart, examine, diagnose (ICD-10), plan, order
   investigations, publish.
5. **Order** — the front desk raises the laboratory request from the published
   consultation.
6. **Laboratory** — intake, specimen collection, result entry, verification
   and release.
7. **Bill** — the cashier builds the bill from the order, finalises it, takes
   payment and issues a receipt.
8. **Report** — the doctor opens the released report.

The film uses beats 1, 3, 4, 5, 7 and 8; the rest is b-roll, and the whole take
is available as clips.

---

## 2. The harness

| File | What it does |
|---|---|
| `build/capture/run.sh` | Reset → seed → provision → record. One command. |
| `build/capture/provision.mjs` | The demo tenant: facility, staff, price book, lab catalogue, background patients. |
| `build/capture/codes.sql` | ICD-10 shortlist the diagnosis form offers, so coded diagnoses save. |
| `build/capture/extract.mjs` | Cuts the take into `assets/motion/**`, stills, assemblies and the manifest. |
| `clinic/e2e/capture/craft.ts` | Pointer overlay, typing, scrolling, beat marks. |
| `clinic/e2e/capture/launch.capture.ts` | The journey itself, step by step. |
| `clinic/playwright.capture.config.ts` | 1512×945 @2×, video on, `*.capture.ts` only. |

The capture is a Playwright test, not a script: every step asserts what it
expects to see before acting, so a silent product regression fails the take
instead of quietly recording a broken screen.

---

## 3. The tenant

`core/configs/hospitals/capture.yaml` defines a branded tenant — product name
"Telemex", hospital capabilities — pointed at the disposable `telemex_e2e`
database. `provision.mjs` then builds a film set on top of it:

- Facility **Telemex A** (`TMX-A`), Abuja, Africa/Lagos.
- Staff with publishable names: Blessing Okon (front desk), Fatima Sani (nurse),
  Ada Nwosu (doctor), Grace Adeleke (lab intake), Musa Ibrahim (lab processor),
  Chinelo Eze (lab verifier), Samuel Ojo (cashier).
- A real price book, in naira: consultation ₦10,000, full blood count ₦12,000,
  malaria parasite ₦5,000, lipid profile ₦18,000, urinalysis ₦4,000.
- A laboratory catalogue with CBC, MP, lipid profile and urinalysis.
- Seven days of doctor availability and three booked appointments, so the
  calendar is not empty.
- Five background patients: two triaged to "Ready for doctor", three booked for
  tomorrow, so queues and the schedule read as a working clinic.

Everything visible is fictional and belongs to the demo tenant. Do not add new
names to the footage.

---

## 4. Running it

Servers (API and Vite) must already be up:

```sh
# API — from core/
APP_CONFIG_ID=capture APP_ENV=development go run ./cmd/api

# Vite — from clinic/
VITE_API_BASE_URL=http://127.0.0.1:4100/api/v1 \
VITE_APP_CONFIG_ID=capture pnpm exec vite --host 127.0.0.1 --port 4173
```

Then:

```sh
landing/launch/build/capture/run.sh
```

It resets the database, seeds it, inserts the ICD-10 shortlist, provisions the
tenant, clears the previous beat file, and records. The take lands in
`clinic/e2e/.capture/<test-name>/video.webm` and the cursor-free stills in
`clinic/e2e/.capture/shots/`.

Then cut it:

```sh
landing/launch/build/capture/extract.mjs
```

Clip in/out points are written as `["beat", offset]`, not absolute seconds, so a
re-run that lands a second later still cuts the same moments. Beat marks are
written to `clinic/e2e/.capture/beats.json` by `mark()`.

---

## 5. Making it look like a person

Playwright's own video has no cursor, so the take injects one:

- A synthetic pointer is drawn in the page, moved along eased paths, and given a
  short click ripple on every interaction.
- Text is typed at 8–24 characters per second with jitter, not pasted.
- `hold()` pauses of 400–1400 ms sit between actions, so the interface settles
  before the next move.
- Long pages are scrolled with the wheel where a person would scroll.
- `navigator.onLine` is pinned to `true` — headless Chrome occasionally reports
  offline, which pops a false "You're offline" banner into frame.

The overlay is hidden before every still, so `assets/stills/` is clean.

Machinery that has no visual meaning — specimen state transitions, some result
steps — is driven through the API. Anything a viewer can see happening is driven
through the UI.

---

## 6. Things the take depends on

**The diagnosis form offers a fixed ICD-10 shortlist.** If the tenant has not
imported those codes, the API rejects them with `Unknown ICD10 code` and the
form's autosave pill turns red on camera. `codes.sql` seeds the nine codes the
form can offer. This is a demo-tenant fix, not a product change; a real
deployment imports the WHO library.

**Laboratory tests need catalogue entries without LOINC codes.** The API rejects
unknown LOINC codes, and the seed catalogue has none, so `provision.mjs`
creates the tests with name-only rows.

**The doctor calendar fetches a Monday-based week.** Booking "today" can land
outside the visible window, so the filmed appointments are for tomorrow — three
visits at 09:00, 10:30 and 12:00, all visible without scrolling.

**Walk-in consultations have no appointment record.** `schedules.page.doctor.tsx`
used to read `appointment.timezone_snapshot` off a null appointment and crash
the whole schedule page for any doctor who had seen a walk-in patient. The take
depends on that fix (it filters out completed consultations without an
appointment).

**Two product fixes made during recording** (both in `clinic/`):

- `src/doctor/pages/schedules.page.doctor.tsx` — null-appointment filter above.
- `src/doctor/components/forms/...` — none; the plan-step retry lives in the
  capture script, not the product.

**Transitions are not filmable.** Several route changes flash a white loading
shell for 1–2 s. The clip in/out points are chosen to open on a settled screen
and close before the next transition; if a clip looks blank at its head or tail,
it was cut one beat too early or late.

---

## 7. What the take is not

- Not 4K. The recording is a 1512×945 viewport at 2× device pixel ratio, so the
  film's native resolution is 1920×1080. The matte is 16:9; the screen is fitted
  by height, never cropped.
- Not a performance. The pointer and typing are human-speed on purpose; retiming
  them is the fastest way to make real footage look fake.
- Not a demo of modules that are not shipped. The tenant is hospital + laboratory
  only, because that is what is live.
