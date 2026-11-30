# Build the three favicon options (a TS monogram, b single T, c T in laurels) as SVG.
# Needs fonttools + brotli: python3 -m venv .venv && .venv/bin/pip install fonttools brotli
# Usage: .venv/bin/python scripts/favicons.py node_modules/@fontsource-variable/fraunces/files/fraunces-latin-full-normal.woff2 <outdir>
# The shipped icon is static/favicon.svg (option a); the PNGs are rasterized from it with headless Chrome.
import json, math, subprocess, sys
from pathlib import Path
font, out = sys.argv[1], Path(sys.argv[2])
PY = sys.executable; HERE = Path(__file__).parent
BG, INK, GOLD = '#0b0b0c', '#f3f1ec', '#d8c08a'

def glyph(text, wght=600, opsz=48):
    j = json.loads(subprocess.check_output([PY, str(HERE / 'favicon-glyphs.py'), font, str(wght), str(opsz), '0', text]))
    return j['d'], j['bounds']

def fit(d, b, box, colour):
    """Scale and centre path d (bounds b) into box=(x, y, w, h)."""
    x0, y0, x1, y1 = b; bw, bh = x1 - x0, y1 - y0
    s = min(box[2] / bw, box[3] / bh)
    tx = box[0] + (box[2] - bw * s) / 2 - x0 * s
    ty = box[1] + (box[3] - bh * s) / 2 - y0 * s
    return f'<path fill="{colour}" transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f})" d="{d}"/>'

def svg(body):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="{BG}"/>{body}</svg>\n'

# The site's laurel (same geometry as src/routes/+page.svelte), as one branch path group.
def laurel(cx_off, flip, scale, colour, cy):
    leaves = []
    for i in range(7):
        a = math.pi * (0.62 + (i / 6) * 0.7)
        leaves.append((22 + math.cos(a) * 24, 34 - math.sin(a) * 24, a * 180 / math.pi + 70))
    parts = ['<path d="M30,60 C 8,50, 4,22, 18,4" fill="none" stroke="currentColor" stroke-width="2.2"/>']
    for x, y, r in leaves:
        parts.append(f'<ellipse cx="{x:.2f}" cy="{y:.2f}" rx="3.2" ry="7" fill="currentColor" transform="rotate({r:.1f} {x:.2f} {y:.2f})"/>')
    fx = -1 if flip else 1
    # branch ink spans roughly x -8..31, y -3..61 in its own units
    return (f'<g color="{colour}" transform="translate({cx_off:.2f} {cy:.2f}) scale({fx * scale:.4f} {scale:.4f}) translate(-12 -30)">'
            + ''.join(parts) + '</g>')

out.mkdir(parents=True, exist_ok=True)
d, b = glyph('TS', 600, 36)
(out / 'a-ts.svg').write_text(svg(fit(d, b, (9, 17, 46, 30), INK)))
d, b = glyph('T', 600, 36)
(out / 'b-t.svg').write_text(svg(fit(d, b, (14, 12, 36, 40), GOLD)))
d, b = glyph('T', 650, 24)
(out / 'c-laurel-t.svg').write_text(svg(laurel(19, False, 0.5, GOLD, 32) + laurel(45, True, 0.5, GOLD, 32) + fit(d, b, (24, 21, 16, 22), INK)))
print('\n'.join(str(p) for p in sorted(out.glob('*.svg'))))
