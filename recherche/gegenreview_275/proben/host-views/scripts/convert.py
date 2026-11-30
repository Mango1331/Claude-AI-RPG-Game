#!/usr/bin/env python3
"""Convert the PNG screenshots of the given run directories to JPG (at most 1600 px wide) in agents/host-views/shots/."""
import sys, os, glob
from PIL import Image
dst = sys.argv[1]
os.makedirs(dst, exist_ok=True)
n = 0
for src in sys.argv[2:]:
    for f in sorted(glob.glob(os.path.join(src, '*.png'))):
        name = os.path.splitext(os.path.basename(f))[0] + '.jpg'
        out = os.path.join(dst, name)
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f):
            continue
        im = Image.open(f).convert('RGB')
        if im.width > 1600:
            im = im.resize((1600, round(im.height * 1600 / im.width)), Image.LANCZOS)
        im.save(out, 'JPEG', quality=88)
        n += 1
print('converted', n, 'into', dst, 'total', len(glob.glob(os.path.join(dst, '*.jpg'))))
