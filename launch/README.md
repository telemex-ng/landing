# Telemex launch assets

Everything needed to produce and publish the launch film, in one folder.

| Start here | |
|---|---|
| **`VIDEO-PROMPT.md`** | The brief. Beat sheet, script, shot prompts, master prompt, QC. Give this to the video agent, with the assets below. |
| **`BRAND-KIT.md`** | Colour, type, logo, motion, voice, claims. |
| `assets/refs/storyboard.png` | The six beats, one page. |
| `assets/refs/brand-sheet.png` | The whole system, one page. |

## What is in the box

```
launch/
├─ VIDEO-PROMPT.md            generation brief and master prompt
├─ BRAND-KIT.md               design tokens and rules
├─ assets/
│  ├─ frames/                 8 composed frames, 1080p PNG
│  │  └─ 4k/                  the same at 3840×2160
│  ├─ screens/                real product captures (demo data)
│  ├─ logo/                   SVG + transparent PNG lockups and marks
│  ├─ fonts/                  Fraunces + Instrument Sans, OFL
│  └─ refs/                   brand sheet and storyboard
└─ build/                     the generator that produced the frames
```

## Using it

1. Read `VIDEO-PROMPT.md` §2 — the claims and no-generated-text rules.
2. Attach the six 16:9 frames and the five product captures to the video agent.
3. Paste the master prompt (§8) and, if the tool generates shot by shot, the per-shot
   prompts (§7).
4. Keep all on-screen type from the frames — the model must not letter anything.
5. Check the film against §11 before publishing.

The frames are finished artwork, not placeholders: they can go straight out as stills,
thumbnails and end cards even if the film takes another day.

## Rebuilding

The frames are generated from HTML so they stay in sync with the brand.

```sh
./build/render.sh          # rebuilds every frame, sheet and logo export
```

Requires Node, headless Chrome (`google-chrome`) and `ffmpeg`. `build/make-logo.py`
regenerates the logo SVGs from the Fraunces variable font (needs `fonttools`; the
outlined wordmark is already committed, so this is rarely necessary).

## Notes

- The patient names and figures in the captures are fictional demo data and are already
  public on telemex.com.ng. Do not add new names.
- Launch status is Hospital and Laboratory, available now. Hospital Pharmacy is in
  development and must not appear as live.
- These files are excluded from the deployed site by `../.assetsignore`. They live in
  this repository because the marketing site is their only home, not because they are
  web assets.
