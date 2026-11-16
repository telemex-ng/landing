# Telemex launch assets

Everything needed to cut and publish the launch film, in one folder: a real
recording of the product, the clips cut from it, the frames the words live on,
and the brief that tells an editor (human or model) what to do with them.

| Start here | |
|---|---|
| **`VIDEO-PROMPT.md`** | The brief. Beat sheet, script, clip library, reframing rules, QC. Give this to whoever cuts the film. |
| **`CAPTURE.md`** | How the footage was recorded, and how to record it again. |
| **`BRAND-KIT.md`** | Colour, type, logo, motion, voice, claims. |
| `assets/refs/storyboard.png` | The twelve bands of the 45 s cut, one page. |
| `assets/refs/brand-sheet.png` | The whole system, one page. |

## What is in the box

```
launch/
├─ VIDEO-PROMPT.md            edit brief, beat sheet, VO, cutdowns
├─ CAPTURE.md                 recording methodology
├─ BRAND-KIT.md               design tokens and rules
├─ assets/
│  ├─ motion/
│  │  ├─ 16x9/                16 clips of real product motion, 1080p
│  │  ├─ 9x16/                 the same, composed vertical
│  │  ├─ 1x1/                  the same, composed square
│  │  ├─ motion/               3 rendered scenes: hook, card montage, end card
│  │  ├─ assembly/            picture-locked 45 s (pure capture + hybrid), 30 s, 15 s
│  │  └─ manifest.json        source timecode of every cut
│  ├─ stills/                 20 cursor-free stills, 1920 px
│  ├─ plates/                 6 numbered step plates, transparent PNG
│  ├─ frames/                 8 composed frames + 3 mattes
│  │  └─ 4k/                  the same at 3840×2160
│  ├─ screens/                earlier product captures (demo data)
│  ├─ logo/                   SVG + transparent PNG lockups and marks
│  ├─ fonts/                  Fraunces + Instrument Sans, OFL
│  └─ refs/                   brand sheet and storyboard
└─ build/
   ├─ capture/                the harness that recorded the take
   ├─ build-frames.mjs        generates everything in build/render
   └─ render.sh               rasterises it with headless Chrome
```

## Using it

1. Read `VIDEO-PROMPT.md` §2 — the claims and no-generated-text rules.
2. Open `assets/motion/assembly/telemex-45s-16x9.mp4`. That is the rhythm to
   match; it is silent on purpose.
3. Give the editor the clips in `assets/motion/16x9/` (or the pre-composed
   `9x16/` and `1x1/`), the step plates, the two cards and the script in §7.
4. Keep every word from the frames and plates. Nothing is lettered by the video
   model, and no UI is ever generated.
5. Check the film against §11 before publishing.

There are two 45 s masters, and they are for different rooms:

| Cut | File | Use |
|---|---|---|
| Capture | `telemex-45s-16x9.mp4` | evidence — demos, press, the sales deck. Six beats, unbroken product motion, step plates. |
| Hybrid | `telemex-45s-hybrid-16x9.mp4` | the ad — paid social, homepage hero, the launch post. Kinetic hook, a card montage built from real UI crops, end card. **16:9 only.** |

Both are silent, both are 45.0 s, and both use only footage from the same take.
`VIDEO-PROMPT.md` §9 documents the hybrid shot for shot.

The scored hybrid — the same picture with the §7 voice-over and a bed under it —
is `assets/delivery/telemex-45s-hybrid-16x9.mp4`: 1920×1080, 30 fps, 45.0 s,
AAC 256 kb/s, −14 LUFS, −1 dBTP. The picture is stream-copied from the silent
master, so `assets/motion/assembly/` stays the reference cut and can be re-mixed
without touching the edit.

The frames are finished artwork, not placeholders: they can go straight out as
stills, thumbnails and end cards.

## Rebuilding

The frames are generated from HTML, and the clips are cut mechanically from the
single take, so the assets cannot drift from the brand or from each other.

```sh
./build/render.sh                 # frames, mattes, plates, storyboard, logos
./build/capture/extract.mjs       # clips, stills, assemblies, manifest
./build/capture/run.sh            # re-record the whole take (needs the servers)
node build/motion/render.mjs      # the 3 rendered scenes (Playwright + Chrome)
node build/motion/assemble.mjs    # hybrid 45 s master + contact sheet

python3 -m venv build/tmp/venv && build/tmp/venv/bin/pip install edge-tts numpy
build/tmp/venv/bin/python build/film/vo.py     # the §7 read, one file per line
build/tmp/venv/bin/python build/film/music.py  # the bed
build/tmp/venv/bin/python build/film/mix.py    # mix, master, mux the scored film
```

The voice is `en-NG-EzinneNeural` at −18% (about 143 wpm); change `VOICE` or
`RATE` at the top of `build/film/vo.py` to re-read it. Line placement against
the hybrid beats lives in `PLAN` in `build/film/mix.py`.

Requires Node, headless Chrome (`google-chrome`) and `ffmpeg`. `CAPTURE.md` has
the server commands and the tenant details. `build/make-logo.py` regenerates the
logo SVGs from the Fraunces variable font (needs `fonttools`; the outlined
wordmark is committed, so this is rarely necessary).

## Notes

- The patient and staff names in the footage are fictional demo data belonging
  to the demo tenant. Do not add new names.
- Launch status is Hospital and Laboratory, available now. Hospital Pharmacy is
  in development and must not appear as live.
- These files are excluded from the deployed site by `../.assetsignore`. They
  live in this repository because the marketing site is their only home, not
  because they are web assets.
