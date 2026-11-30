#!/usr/bin/env python3
"""crop.py <src.png> <dst.jpg> x y w h [scale] : a crop of a screenshot, optionally enlarged, for close reading."""
import sys
from PIL import Image
src, dst, x, y, w, h = sys.argv[1], sys.argv[2], *map(int, sys.argv[3:7])
scale = float(sys.argv[7]) if len(sys.argv) > 7 else 1
im = Image.open(src).convert('RGB').crop((x, y, x + w, y + h))
if scale != 1: im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
im.save(dst, 'JPEG', quality=92)
print(dst, im.size)
