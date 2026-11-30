# Headshot treatments for the home page frame. Source: assets/headshot-original.jpg (Tyler's photo, colour).
# Writes static/headshot/<variant>.{avif,webp} at 2x the 168px display size, cropped square around the face.
# Needs Pillow: python3 -m venv .venv && .venv/bin/pip install pillow
# Usage: .venv/bin/python scripts/headshot.py
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'assets' / 'headshot-original.jpg'
OUT = ROOT / 'static' / 'headshot'
SIZE = 336  # 2x the 168px desktop frame
# Square crop centred on the face (the photo's subject sits left of centre).
CROP = (90, 120, 790, 820)

# Levels for the contrast variant: black point and white point on 0-255 luminance. The white point sits under
# the backdrop's grey (about 215-235), so the backdrop lifts to near white while skin and the sweater keep detail.
BLACK, WHITE = 14, 212


def levels(v: int) -> int:
    return max(0, min(255, round((v - BLACK) * 255 / (WHITE - BLACK))))


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    img = Image.open(SRC).convert('RGB').crop(CROP).resize((SIZE, SIZE), Image.LANCZOS)
    grey = ImageOps.grayscale(img)
    variants = {
        'colour': img,
        'grey': grey,
        'grey-contrast': grey.point(levels),
    }
    for name, im in variants.items():
        im.save(OUT / f'{name}.avif', quality=62)
        im.save(OUT / f'{name}.webp', quality=82, method=6)
        print(name, (OUT / f'{name}.avif').stat().st_size, (OUT / f'{name}.webp').stat().st_size)


if __name__ == '__main__':
    main()
