#!/usr/bin/env python3
"""Generate Telemex vector logo assets (mark + wordmark outlined from Fraunces).

The mark is the site's brand-mark geometry: three bars rotated 45 degrees,
with the centre square in lime. The wordmark is "Telemex" set in Fraunces at
display optical size and converted to outlines, so the SVG needs no webfont.

Usage:  python3 build/make-logo.py
"""
from __future__ import annotations

import pathlib
import sys

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONT = ROOT / "assets" / "fonts" / "Fraunces-Variable.ttf"
OUT = ROOT / "assets" / "logo"

INK = "#101c1a"
PAPER = "#fffdf7"
LIME = "#d9ff6b"

WORD = "Telemex"
SIZE = 23.0          # wordmark cap-relative size, px at 1:1
TRACKING = -0.02     # em
MARK = 26.0          # mark box, px at 1:1
GAP = 10.0


def outlined_wordmark(font_path: pathlib.Path) -> tuple[str, float, float, float]:
    """Return (path data, advance width, cap height, units per em) for WORD."""
    font = TTFont(font_path)
    font = instancer.instantiateVariableFont(
        font, {"opsz": 144, "wght": 400, "SOFT": 0, "WONK": 0}, inplace=False
    )
    upem = font["head"].unitsPerEm
    cap = font["OS/2"].sCapHeight
    cmap = font.getBestCmap()
    glyphs = font.getGlyphSet()
    hmtx = font["hmtx"]

    pen = SVGPathPen(glyphs)
    x = 0.0
    tracking = TRACKING * upem
    for ch in WORD:
        name = cmap[ord(ch)]
        # flip y for SVG coordinates
        glyph_pen = TransformPen(pen, (1, 0, 0, -1, x, 0))
        glyphs[name].draw(glyph_pen)
        x += hmtx[name][0] + tracking
    width = x - tracking
    font.close()
    return pen.getCommands(), width, cap, upem


def mark(fill: str, accent: str, opacity: float = 1.0) -> str:
    return (
        f'<g transform="rotate(45 13 13)" fill="{fill}" fill-opacity="{opacity}">'
        '<rect x="0" y="9" width="26" height="8"/>'
        '<rect x="9" y="0" width="8" height="26"/>'
        f'<rect x="9" y="9" width="8" height="8" fill="{accent}"/>'
        "</g>"
    )


def write(name: str, body: str, w: float, h: float) -> None:
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" '
        f'width="{w:.0f}" height="{h:.0f}" role="img" aria-label="Telemex">\n'
        f"{body}\n</svg>\n"
    )
    (OUT / name).write_text(svg, encoding="utf-8")
    print(f"  {name}  {w:.0f}x{h:.0f}")


def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    path, advance, cap, upem = outlined_wordmark(FONT)
    scale = SIZE / upem

    # ---- mark alone (bars inherit ink, centre lime)
    write("telemex-mark.svg", mark(INK, LIME), MARK, MARK)
    # ---- mark, light version for dark surfaces
    write("telemex-mark-light.svg", mark(PAPER, LIME), MARK, MARK)
    # ---- mark, single-colour lime
    write("telemex-mark-lime.svg", mark(LIME, LIME), MARK, MARK)

    # ---- wordmark alone, baseline on 0
    tw = advance * scale
    th = cap * scale
    body = (
        f'<g transform="translate(0,{th:.3f}) scale({scale:.6f},{scale:.6f})" '
        f'fill="{INK}"><path d="{path}"/></g>'
    )
    write("telemex-wordmark.svg", body, tw, th)

    # ---- lockups: mark + wordmark, optically centred
    text_x = MARK + GAP
    baseline = (MARK + th) / 2
    total_w = text_x + tw

    def lockup(colour: str) -> str:
        return (
            f"<g>{mark(colour, LIME)}</g>\n"
            f'<g transform="translate({text_x:.3f},{baseline:.3f}) '
            f'scale({scale:.6f},{scale:.6f})" fill="{colour}"><path d="{path}"/></g>'
        )

    write("telemex-lockup-dark.svg", lockup(INK), total_w, MARK)
    write("telemex-lockup-light.svg", lockup(PAPER), total_w, MARK)
    return 0


if __name__ == "__main__":
    sys.exit(main())
