# Usage: python3 tools/logo_mark.py . <scratch-dir>   (rewrites assets/mark.svg and the inline logo + tilet pattern in every page;
#        writes icon.svg / mark-inline.svg to <scratch-dir> for rendering apple-touch-icon.png and og.png)
"""Draw the 7MD skyline mark (logo 02) as SVG and install it across the site."""
import re, glob, sys, os

ROOT = sys.argv[1]
NAVY, GOLD, GREEN, ARC = '#1c2b55', '#c39a4b', '#2f6a43', '#2a5c3a'

def arc_top(x):
    # quad P0=(1.7,102.5) C=(50,91) P2=(98.3,102.5); x is linear in t
    t = (x - 1.7) / 96.6
    return 102.5 - 23 * t * (1 - t)

# (x0, x1, top at x0, top at x1, colour)
BARS = [
    (12.0, 19.6, 63.5, 60.0, NAVY),
    (23.6, 34.2, 39.5, 36.0, NAVY),
    (38.2, 52.0, 13.8, 1.8, NAVY),
    (55.6, 67.6, 17.2, 27.4, GOLD),
    (71.0, 81.2, 44.0, 51.5, GREEN),
    (84.4, 89.6, 70.0, 75.8, GREEN),
]
GAP = 2.4

def f(v):
    return ('%.1f' % v).rstrip('0').rstrip('.')

def bars():
    out = []
    for i, (x0, x1, t0, t1, c) in enumerate(BARS):
        b0, b1 = arc_top(x0) - GAP, arc_top(x1) - GAP
        out.append(f'<path class="mk-b mk-b{i+1}" fill="{c}" d="M{f(x0)} {f(t0)}L{f(x1)} {f(t1)}L{f(x1)} {f(b1)}L{f(x0)} {f(b0)}z"/>')
    return out

# ---- Tilet panel: a cross-stitch of stacked stepped diamonds (after the user's reference) ----
STITCH_COLS, PERIOD = 15, 16          # one repeat is 15 stitches wide, 16 tall
CREAM, RED, ORANGE, YELLOW, GRN, BLUE = '#fbfaf6', '#c3362b', '#e07a32', '#efbf2f', '#3f7d3c', '#3a6ea5'

def stitch(x, y):
    """Colour of the stitch at column x, row y of one repeat."""
    c = 7
    # Manhattan-distance diamonds on a lattice: centres at (7, 0), (7, 16) and (7±16... ) offset by half a period
    cands = [(c, 0), (c, 16), (c - 16 + 0, 8), (c + 16, 8), (c - 8, 8), (c + 8, 8)]
    d, (cx, cy) = min((abs(x - px) + abs(y - py), (px, py)) for px, py in cands)
    dx, dy = abs(x - cx), abs(y - cy)
    if d == 0: return YELLOW
    if d == 1: return RED
    if d == 2: return NAVY if (dx == 0 or dy == 0) else RED     # the little cross at the heart
    if d == 3: return NAVY if (dx == 0 or dy == 0) else CREAM
    if d == 4: return RED if (x + y) % 2 == 0 else CREAM          # stitched dots, like the red hooks
    if d == 5: return YELLOW
    if d == 6: return ORANGE
    if d == 7: return RED
    return NAVY                                                   # d == 8: the dark outline shared by neighbours

def pattern_def():
    rows = {}
    for y in range(PERIOD):
        x = 0
        while x < STITCH_COLS:
            col = stitch(x, y); n = 1
            while x + n < STITCH_COLS and stitch(x + n, y) == col: n += 1
            rows.setdefault(col, []).append(f'M{x} {y}h{n}v1h-{n}z')
            x += n
    paths = ''.join(f'<path fill="{c}" d="{"".join(d)}"/>' for c, d in rows.items())
    w = PANEL[1] - PANEL[0]
    h = w * PERIOD / STITCH_COLS
    return (f'<pattern id="tilet" patternUnits="userSpaceOnUse" x="{f(PANEL[0])}" y="{f(PANEL_TOP)}" '
            f'width="{f(w)}" height="{f(h)}" viewBox="0 0 {STITCH_COLS} {PERIOD}">{paths}</pattern>')

PANEL = (39.4, 50.8)      # inside the tall tower, leaving a navy edge
PANEL_TOP = 6.0

def tibeb():
    x0, x1 = PANEL
    roof = lambda x: 13.8 - (x - 38.2) * 12 / 13.8 + 2.2
    bot = lambda x: arc_top(x) - GAP - 1.2
    return (f'<path class="mk-t" fill="url(#tilet)" d="M{f(x0)} {f(roof(x0))}L{f(x1)} {f(roof(x1))}'
            f'L{f(x1)} {f(bot(x1))}L{f(x0)} {f(bot(x0))}z"/>')

ARC_PATH = f'<path class="mk-arc" fill="{ARC}" d="M1.7 102.5Q50 91 98.3 102.5Q50 100.6 1.7 102.5z"/>'

def art():
    return ''.join(bars()[:3]) + tibeb() + ''.join(bars()[3:]) + ARC_PATH

VB = '0 0 100 106'
INLINE = f'<svg class="mark" viewBox="{VB}" aria-hidden="true">{art()}</svg>'

def tile_svg(size_attr=''):
    # Square file version on a light tile so it reads on dark tab bars and home screens.
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"{size_attr}>'
            f'<defs>{pattern_def()}</defs><rect width="120" height="120" rx="14" fill="#fbfaf6"/>'
            f'<g transform="translate(7 4) scale(1.06)">{art()}</g></svg>\n')

if __name__ == '__main__':
    open(os.path.join(ROOT, 'assets/mark.svg'), 'w').write(tile_svg())
    open(os.path.join(sys.argv[2], 'icon.svg'), 'w').write(tile_svg(' width="180" height="180"').replace('rx="14"', 'rx="0"'))
    open(os.path.join(sys.argv[2], 'mark-inline.svg'), 'w').write(INLINE)
    for p in glob.glob(os.path.join(ROOT, '*.html')):
        t = open(p).read()
        t, n = re.subn(r'<svg class="mark" viewBox="0 0 100 106" aria-hidden="true">.*?</svg>', lambda m: INLINE, t, flags=re.S)
        assert n == 2, (p, n)
        t = re.sub(r'<pattern id="tilet".*?</pattern>', '', t, flags=re.S)
        sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>'
        assert t.count(sprite) == 1, p
        t = t.replace(sprite, sprite + pattern_def())
        open(p, 'w').write(t)
    print('ok')
