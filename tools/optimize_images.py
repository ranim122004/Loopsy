"""
Loopsy photo optimiser
======================
Turns big phone photos into small, fast WebP files for the website.

Setup (once):   pip install pillow
Use:            python tools/optimize_images.py "photos/Kai - Pink.jpeg" "photos/Kai - Lilac.jpeg"

For each photo it creates two files in img/p/  (480 px and 960 px wide)
and prints the line to paste into products.js, e.g.
    image: 'img/p/kai-pink',
Run it from the main website folder (the one with index.html).
"""
import os
import re
import sys

from PIL import Image, ImageOps

OUT = os.path.join('img', 'p')
SIZES = (480, 960)


def slugify(path):
    base = os.path.splitext(os.path.basename(path))[0].lower().replace('&', ' and ')
    return re.sub(r'[^a-z0-9]+', '-', base).strip('-')


def convert(path):
    im = ImageOps.exif_transpose(Image.open(path))  # keeps phone photos the right way up
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, (255, 255, 255))
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert('RGB')
    name = slugify(path)
    for w in SIZES:
        copy = im.copy()
        if copy.width > w:
            copy = copy.resize((w, round(copy.height * w / copy.width)), Image.LANCZOS)
        copy.save(os.path.join(OUT, f'{name}-{w}.webp'), 'WEBP', quality=80, method=5)
    return name


if __name__ == '__main__':
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(1)
    if not os.path.exists('index.html'):
        print('Please run this from the website folder (the one with index.html).')
        sys.exit(1)
    os.makedirs(OUT, exist_ok=True)
    for photo in sys.argv[1:]:
        name = convert(photo)
        print(f"✓ {photo}\n    image: 'img/p/{name}',")
