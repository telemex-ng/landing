# Landing page design audit

Quality: a calm, readable clinical handoff that helps hospital and laboratory teams understand the product and book a walkthrough.

Newsreader gives the headings an editorial character; Source Sans 3 keeps clinical labels and body copy clear. Fonts are self-hosted with swap and a preloaded display face.

## Findings and changes

- Header — no gradients or glass surfaces — replaced translucent gradients with opaque white and removed scaling.
- Palette — cool backgrounds — replaced cream and sand with cool paper and slate surfaces.
- Hero workflow — no decorative numbering or middots — retained useful order labels and patient metadata in ordinary text.
- Motion — purposeful, restrained feedback — removed continuous workflow animations and scroll reveals; reduced motion removes transforms.
- Typography — avoid banned fonts — replaced Plus Jakarta Sans; raised small labels to 12px and footer links to 16px.
- Controls — accessible targets and feedback — enlarged mobile controls and links, added global focus and pressed states, and marked active navigation with aria-current.
- Footer — links must deliver their promise — removed placeholder social, career and legal links that pointed back to the footer. Actual legal pages remain a content gap.
- Images — reserve geometry and use modern formats — added missing dimensions and WebP photographs.
- Error page — useful wayfinding — added a static 404 page with a return link.

## Colour tokens

`--deep-ink`: #101c1a; `--muted-slate`: #475760; `--quiet-teal`: #2f6a60; `--cream-surface`: #ffffff; `--warm-paper`: #f3f6f8; `--mist-wash` and `--sand-tint`: #e7eef2. Legacy token names are retained for existing selectors.

Calculated opaque text pairings:

| Text | Background | Contrast |
| --- | --- | --- |
| `#101c1a` | `#ffffff` | 17.46:1 |
| `#101c1a` | `#f3f6f8` | 16.08:1 |
| `#101c1a` | `#e7eef2` | 14.89:1 |
| `#475760` | `#ffffff` | 7.50:1 |
| `#475760` | `#f3f6f8` | 6.91:1 |
| `#475760` | `#e7eef2` | 6.40:1 |
| `#2f6a60` | `#ffffff` | 6.27:1 |
| `#2f6a60` | `#f3f6f8` | 5.77:1 |
| `#2f6a60` | `#e7eef2` | 5.34:1 |
| `#ffffff` | `#0c2a25` | 15.29:1 |
| `#ffffff` | `#17453c` | 10.75:1 |
| `#ffffff` | `#2f6a60` | 6.27:1 |

## Validation and limits

JavaScript syntax, internal anchor targets, image sources/dimensions, font signatures and prohibited CSS patterns pass source checks. Git diff whitespace check passes. The connected browser reported no available browsers, so 390px/1440px screenshots, actual rendered colour combinations, interaction checks and 200% zoom remain unverified. This is a source-level design pass, not a completed visual accessibility audit. Existing spacing values and component colour literals still need consolidation into semantic tokens.
