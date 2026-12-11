# Design System: Telemex Enterprise HMIS

## 1. Visual Theme & Atmosphere

Editorial, calm-authority enterprise healthcare platform built around a warm ivory paper field (`#f6f3ea`) and deep botanical forest (`#0c2a25`). The aesthetic balances high-trust hospital administration with crisp clinical software precision: generous whitespace, `1px` structural hairlines, alternating Paper/Mist/Forest section bands, and subtle static monochrome grain rather than generic SaaS gradients or glassmorphism. Pure `#ffffff` and pure `#000000` are never used.

## 2. Color Palette & Roles

### Primary Foundation
- **Warm Paper (`#f6f3ea`)**: Primary light canvas background for editorial narrative sections.
- **Cream Surface (`#fffdf7`)**: Elevated card, modal, and light-theme logo lockup surface.
- **Deep Forest (`#0c2a25`)**: Primary dark band background for high-contrast enterprise proof, architecture, and closing CTA sections.
- **Pine Surface (`#17453c`)**: Secondary dark container surface and gradient mid-tone on forest bands.
- **Mist Wash (`#ddebe0`)**: Soft sage section wash for modular department and workflow showcases.
- **Sand Tint (`#efe7d4`)**: Subtle warm container fill for secondary badges and comparison rows.

### Accent & Interactive
- **Electric Lime (`#d9ff6b`)**: High-signal primary action button fill on dark forest surfaces, live status dots, and select italic emphasis (`<= 8%` of frame area; never used for small body copy).
- **Signal Clay (`#e4593a`)**: Rare editorial emphasis for micro-eyebrows, focus rings, key rule accents, and error states (one element at a time).
- **Quiet Teal (`#2f6a60`)**: Calm secondary emphasis and italic quote highlights on light surfaces.

### Typography & Text Hierarchy
- **Deep Ink (`#101c1a`)**: Primary headlines and body copy on light paper and mist surfaces.
- **Muted Slate (`#5b6a65`)**: Supporting captions, metadata, and secondary descriptions.
- **Paper Cream (`#fffdf7`)**: Primary text and headings on Deep Forest (`#0c2a25`) surfaces.
- **Hairline Borders**: `rgba(16, 28, 26, 0.14)` on paper and `rgba(255, 255, 255, 0.16)` on forest for `1px` structural dividers.

### Functional States
- **Available Now Badge**: Mist (`#ddebe0`) background with Pine (`#17453c`) text and `1px` border (`Available now`).
- **Coming Soon Badge**: Sand (`#efe7d4`) background with Muted Slate (`#5b6a65`) text (`Coming soon`).
- **In Configuration / Audit**: Outline pill with `1px` hairline border (`In configuration`, `Append-only audit`).

## 3. Typography Rules

- **Newsreader (Display Serif)**: Editorial transitional serif (`opsz 6..72`, weight `400`, upright only—no italics, tracking `-0.02em`, line-height `0.98`–`1.04`). Hero `h1` at `64px`–`76px` desktop (`40px` mobile); section `h2` at `44px`–`54px`; card `h3` at `24px`–`28px`. Color emphasis (`Quiet Teal` on light, `Electric Lime` on dark) replaces italic emphasis.
- **Plus Jakarta Sans (UI & Body)**: Clean humanist-geometric grotesk (`400`–`600` weight, `17px` base body at `1.55` line-height, `-0.005em` tracking; `15px` compact UI copy).
- **Micro-labels & Eyebrows**: Plus Jakarta Sans `600`, `11px`–`13px`, uppercase, `0.18em`–`0.24em` letter-spacing.

## 4. Component Stylings

- **Buttons**: Pill-shaped (`999px` radius), `44px`–`50px` height, `20px`–`26px` horizontal padding. Primary on light: `#0c2a25` fill with `#fffdf7` text. Primary on dark: `#d9ff6b` fill with `#101c1a` text. Secondary ghost pill: transparent fill with `1px` hairline border.
- **Cards & Product Frames**: `16px`–`18px` border radius, `#fffdf7` surface on light bands or `#17453c` on forest bands, `1px` hairline border, whisper-soft shadow (`0 50px 90px -50px rgba(12, 42, 37, 0.5)`).
- **Sticky Navigation Bar**: `78px` fixed header featuring the Telemex 3-bar 45-degree mark with `#d9ff6b` center square, 5–6 top-level links (`Platform`, `For hospitals`, `For laboratories`, `Workspaces`, `Governance`, `Company`), `Contact` text link, and `Book a demo` pill CTA.
- **Department Switcher & Product Preview**: Tabbed/accordion workspace selector (`Consultation`, `Front Desk`, `Laboratory`, `Finance`, `Administration`) paired with a `16px`-rounded product interface frame and concise handoff description.
- **Enterprise Package Cards**: Side-by-side modular package cards pairing explicit `Available now` or `Coming soon` pill labels with concrete operational capabilities—never color-only status indicators.

## 5. Layout Principles

- **Grid & Spacing**: `1240px` primary shell (`1440px` wide shell for showcase frames), `24px` outer gutters, `4px` / `8px` spacing baseline, `96px`–`128px` vertical band rhythm.
- **Enterprise Narrative Flow**: Hero split/editorial band (`#f6f3ea`) -> Transition & unified record architecture (`#0c2a25`) -> Interactive department workspaces (`#ddebe0` / `#f6f3ea`) -> Modular Hospital & Laboratory packages with clear `Available now` vs `Coming soon` roadmap (`#f6f3ea`) -> Enterprise Governance, RBAC, append-only audit & white-label deployment (`#0c2a25`) -> Closing walkthrough CTA (`#0c2a25`) & structured footer.

## 6. Design System Notes for Stitch Generation

- **Atmosphere keywords**: Editorial enterprise healthcare, Warm Paper (`#f6f3ea`), Deep Forest (`#0c2a25`), Fraunces serif with selective italic emphasis, Instrument Sans UI, `1px` hairlines, restrained Electric Lime (`#d9ff6b`) CTAs.
- **Claim discipline**: Never invent customer logos, testimonials, deployment metrics, bed counts, AI/automation claims, or regulatory certifications (HIPAA/SOC 2/ISO/CLIA). Keep copy declarative, understated, and grounded in Hospital (`Available now`), Laboratory (`Available now`), shared patient record, outpatient care, specimen verification, billing reconciliation, role-based access, append-only audit, and white-label deployment.
