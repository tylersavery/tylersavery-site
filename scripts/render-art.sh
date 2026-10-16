#!/usr/bin/env bash
# Render every art/<slug>.html tile to static/cards/<slug>/art.png at 1200×900 (the 4:3 art box),
# then a JPEG beside it for the site to serve (the PNG is the lossless master; cards reference art.jpg).
# Tiles are brand compositions in plain HTML/CSS; this is the only "build step" they have.
set -euo pipefail

cd "$(dirname "$0")/.."
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"

for html in art/*.html; do
	slug="$(basename "$html" .html)"
	png="static/cards/$slug/art.png"
	jpg="static/cards/$slug/art.jpg"
	mkdir -p "$(dirname "$png")"
	"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
		--window-size=1200,900 --virtual-time-budget=1500 \
		--screenshot="$png" "file://$PWD/$html" 2>/dev/null
	sips -s format jpeg -s formatOptions 86 "$png" --out "$jpg" >/dev/null
	echo "rendered $png ($(du -h "$png" | cut -f1)) → $jpg ($(du -h "$jpg" | cut -f1))"
done
