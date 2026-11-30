# Fraunces glyph outlines as SVG path data. Usage: glyphs.py <woff2> <wght> <opsz> <italic 0|1> <text> -> JSON
import json, sys
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
path, wght, opsz, _italic, text = sys.argv[1:6]
font = TTFont(path)
axes = {a.axisTag: a for a in font['fvar'].axes}
loc = {}
if 'wght' in axes: loc['wght'] = float(wght)
if 'opsz' in axes: loc['opsz'] = float(opsz)
for tag in ('SOFT', 'WONK'):
    if tag in axes: loc[tag] = axes[tag].defaultValue
font = instantiateVariableFont(font, loc)
gs = font.getGlyphSet(); cmap = font.getBestCmap(); upm = font['head'].unitsPerEm
x = 0; d = []; bp = BoundsPen(gs)
for ch in text:
    name = cmap[ord(ch)]
    pen = SVGPathPen(gs)
    # flip y (font units are y-up) and advance
    gs[name].draw(TransformPen(pen, (1, 0, 0, -1, x, 0)))
    d.append(pen.getCommands())
    gs[name].draw(TransformPen(bp, (1, 0, 0, -1, x, 0)))
    x += gs[name].width
print(json.dumps({'d': ' '.join(d), 'bounds': bp.bounds, 'upm': upm}))
