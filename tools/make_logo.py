"""Build the 7MD logo files (logo concept 02) from the same data the website uses.

Writes client/public/assets/logo.svg (for light backgrounds) and logo-on-dark.svg (for dark backgrounds).
The wordmark is converted to outlines, so the files render the same everywhere without the fonts installed.
Proportions follow the site header: mark 52px tall, 12px gap, "7MD" 25.6px/800, "CORPORATION" 9.6px/600
tracked .34em, 4px between the lines.

Needs: pip install fonttools brotli
Run from the project root: python tools/make_logo.py
"""
import json
import re
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / 'client/public/assets'

# ---- the mark: towers + tilet pattern, shared with the React components
marks = (ROOT / 'client/src/lib/marks.js').read_text()
TILET = json.loads(re.search(r'export const TILET = (\[.*?\]);', marks, re.S).group(1))
TOWERS = json.loads(re.search(r'export const TOWERS = (\[.*?\]);', marks, re.S).group(1))
ARC = 'M1.7 102.5Q50 91 98.3 102.5Q50 100.6 1.7 102.5z'
MARK_W, MARK_H = 100, 106


def mark_svg(pid):
    pattern = ''.join(f'<path fill="{p["fill"]}" d="{p["d"]}"/>' for p in TILET)
    towers = ''.join(
        f'<path fill="{"url(#" + pid + ")" if t["fill"].startswith("url(") else t["fill"]}" d="{t["d"]}"/>' for t in TOWERS)
    defs = (f'<defs><pattern id="{pid}" patternUnits="userSpaceOnUse" x="39.4" y="6" width="11.4" height="12.2" '
            f'viewBox="0 0 15 16">{pattern}</pattern></defs>')
    return defs, f'{towers}<path fill="#2a5c3a" d="{ARC}"/>'


# ---- text to outlines
def load(path, wght):
    font = TTFont(path)
    return instantiateVariableFont(font, {'wght': wght})


def outline(font, text, size, tracking_em, x, baseline, colors):
    """Return (svg paths, advance width). One colour per character."""
    upm = font['head'].unitsPerEm
    cmap = font.getBestCmap()
    gs = font.getGlyphSet()
    scale = size / upm
    out, cx = [], x
    for ch, color in zip(text, colors):
        name = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        # font units are y-up; SVG is y-down
        gs[name].draw(TransformPen(pen, (scale, 0, 0, -scale, cx, baseline)))
        d = pen.getCommands()
        if d:
            out.append(f'<path fill="{color}" d="{d}"/>')
        cx += gs[name].width * scale + tracking_em * size
    width = cx - x - tracking_em * size  # no tracking after the last letter
    return ''.join(out), width


def line_box(font, size, line_height):
    """CSS line box: baseline offset from the top of a line of `line_height` (in em)."""
    upm = font['head'].unitsPerEm
    asc = font['hhea'].ascent / upm * size
    desc = -font['hhea'].descent / upm * size
    box = line_height * size
    return box, (box - (asc + desc)) / 2 + asc


def build():
    display = load(str(ASSETS / 'fonts/bricolage-grotesque-latin.woff2'), 800)
    body = load(str(ASSETS / 'fonts/public-sans-latin.woff2'), 600)

    s = MARK_H / 52  # header pixels → logo units
    big, small = 25.6 * s, 9.6 * s
    gap, between = 12 * s, 4 * s

    box1, base1 = line_box(display, big, 0.95)
    box2, base2 = line_box(body, small, 1.0)
    block = box1 + between + box2
    top = (MARK_H - block) / 2
    x0 = MARK_W + gap

    variants = {
        'logo.svg': dict(c7='#1c2b55', cm='#2f6a43', cd='#b58a3c', corp='#1c2b55', tile=False),
        'logo-on-dark.svg': dict(c7='#eef1ea', cm='#9cc5a6', cd='#c39a4b', corp='#bccabf', tile=True),
    }
    for fname, v in variants.items():
        wm, w1 = outline(display, '7MD', big, -0.01, x0, top + base1, [v['c7'], v['cm'], v['cd']])
        corp, w2 = outline(body, 'CORPORATION', small, 0.34, x0, top + box1 + between + base2, [v['corp']] * 11)
        width = x0 + max(w1, w2)
        defs, mark = mark_svg('tilet')
        pad = 8
        if v['tile']:
            # the mark sits on a light tile on dark grounds (navy towers need a light ground), as in the footer
            tx, ty = 18.5, 16
            tile = f'<rect x="{-tx:.1f}" y="{-ty:.1f}" width="{MARK_W + 2 * tx:.1f}" height="{MARK_H + 2 * ty:.1f}" rx="8" fill="#fbfaf6"/>'
            vb = (-tx - pad, -ty - pad, width + tx + 2 * pad, MARK_H + 2 * ty + 2 * pad)
            mark = tile + mark
        else:
            vb = (-pad, -pad, width + 2 * pad, MARK_H + 2 * pad)
        svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(f"{n:.1f}" for n in vb)}" '
               f'role="img" aria-label="7MD Corporation">'
               f'<title>7MD Corporation</title>{defs}{mark}{wm}{corp}</svg>\n')
        (ASSETS / fname).write_text(svg)
        print(f'wrote {fname}  ({vb[2]:.0f}×{vb[3]:.0f} units)')


if __name__ == '__main__':
    build()
