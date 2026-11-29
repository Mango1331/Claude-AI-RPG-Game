"""UI-01: neutral procedural test backgrounds (no third-party images): gradient skies, silhouettes, grain."""
import sys, random, math
from PIL import Image, ImageDraw, ImageFilter
W, H = 1920, 1080
out = sys.argv[1]
def grad(top, bottom):
    im = Image.new('RGB', (W, H)); d = ImageDraw.Draw(im)
    for y in range(H):
        t = y / H; d.line([(0, y), (W, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return im
def grain(im, amt=10, seed=1):
    random.seed(seed); px = im.load()
    for _ in range(W * H // 6):
        x, y = random.randrange(W), random.randrange(H); r, g, b = px[x, y]; n = random.randint(-amt, amt)
        px[x, y] = (max(0, min(255, r + n)), max(0, min(255, g + n)), max(0, min(255, b + n)))
    return im
def roofs(d, base, color, seed, lights=None):
    random.seed(seed); x = -50
    while x < W + 50:
        w = random.randint(90, 220); h = random.randint(120, 330); y = base - h
        d.rectangle([x, y, x + w, H], fill=color)
        d.polygon([(x - 10, y), (x + w // 2, y - random.randint(40, 110)), (x + w + 10, y)], fill=color)
        if random.random() < .25: d.rectangle([x + w // 3, y - 160, x + w // 3 + 26, y], fill=color)
        if lights:
            for _ in range(random.randint(1, 4)):
                lx = x + random.randint(10, max(11, w - 30)); ly = y + random.randint(30, max(31, h - 40)); d.rectangle([lx, ly, lx + 14, ly + 20], fill=lights)
        x += w + random.randint(-10, 20)
def trees(d, base, color, seed, n=60, tall=(160, 380)):
    random.seed(seed)
    for _ in range(n):
        x = random.randint(-40, W + 40); h = random.randint(*tall); w = h // 3
        d.polygon([(x, base - h), (x - w, base), (x + w, base)], fill=color)
def save(im, name, blur=1.2): im.filter(ImageFilter.GaussianBlur(blur)).save(f'{out}/{name}.jpg', quality=84)
# city day / night
for name, sky, ground, far, near, lights in [('avereth_city', ((92, 74, 60), (186, 128, 78)), None, (88, 62, 48), (44, 32, 26), (240, 180, 90)),
                                             ('avereth_city_night', ((12, 16, 30), (40, 38, 58)), None, (26, 26, 40), (12, 12, 18), (250, 190, 100))]:
    im = grad(*sky); d = ImageDraw.Draw(im)
    if 'night' in name:
        random.seed(3); [d.ellipse([(x := random.randrange(W)), (y := random.randrange(H // 2)), x + 2, y + 2], fill=(220, 220, 240)) for _ in range(220)]
        d.ellipse([1450, 140, 1560, 250], fill=(230, 226, 205))
    roofs(d, 760, far, 5); roofs(d, 1000, near, 7, lights); save(grain(im), name)
# street (market lane), guild hall (warm interior), interior (tavern)
im = grad((70, 54, 40), (30, 22, 16)); d = ImageDraw.Draw(im); roofs(d, 1080, (26, 19, 14), 11, (230, 160, 80))
for i in range(7): d.polygon([(200 + i * 240, 520), (330 + i * 240, 520), (300 + i * 240, 600), (230 + i * 240, 600)], fill=(120, 40 + i * 12, 30))
save(grain(im), 'avereth_street', 1.6)
for name, wall, glow in [('avereth_guildhall', (58, 40, 26), (255, 190, 110)), ('avereth_interior', (46, 30, 20), (255, 170, 90))]:
    im = grad((wall[0] + 20, wall[1] + 14, wall[2] + 8), (18, 12, 9)); d = ImageDraw.Draw(im)
    for i in range(0, W, 260): d.rectangle([i, 0, i + 36, H], fill=(28, 19, 13))
    d.rectangle([0, 820, W, H], fill=(24, 16, 11))
    for gx in (380, 1500): 
        for r in range(260, 0, -20): d.ellipse([gx - r, 360 - r, gx + r, 360 + r], fill=tuple(min(255, int(wall[i] + (glow[i] - wall[i]) * (1 - r / 260) * .6)) for i in range(3)))
    if name == 'avereth_guildhall':
        d.rectangle([760, 220, 1160, 560], fill=(92, 66, 38)); [d.rectangle([790 + (k % 4) * 92, 250 + (k // 4) * 100, 860 + (k % 4) * 92, 330 + (k // 4) * 100], fill=(205, 186, 150)) for k in range(12)]
    save(grain(im), name, 2.2)
# road day / night, wild, dungeon gate, dungeon inside, default
for name, sky, hills, roadc in [('avereth_road', ((120, 136, 150), (206, 172, 124)), (72, 84, 58), (128, 108, 80)), ('avereth_road_night', ((10, 14, 26), (34, 40, 58)), (18, 24, 22), (40, 38, 34))]:
    im = grad(*sky); d = ImageDraw.Draw(im)
    for k, (yy, c) in enumerate([(640, tuple(int(v * .8) for v in hills)), (760, hills)]):
        pts = [(x, yy + int(60 * math.sin(x / (240 + k * 90) + k))) for x in range(0, W + 40, 40)] + [(W, H), (0, H)]; d.polygon(pts, fill=c)
    d.polygon([(900, 700), (1020, 700), (1500, H), (420, H)], fill=roadc); trees(d, 760, tuple(int(v * .6) for v in hills), 21, 25, (90, 220)); save(grain(im), name)
im = grad((60, 78, 62), (18, 26, 20)); d = ImageDraw.Draw(im); trees(d, 700, (34, 50, 36), 31, 70, (200, 460)); trees(d, 1080, (16, 24, 18), 32, 45, (420, 760)); save(grain(im), 'avereth_wild', 1.8)
im = grad((54, 58, 70), (20, 20, 26)); d = ImageDraw.Draw(im); d.rectangle([0, 760, W, H], fill=(28, 28, 30))
d.rectangle([700, 260, 1220, 900], fill=(44, 44, 50)); d.rectangle([820, 420, 1100, 900], fill=(8, 8, 10)); d.ellipse([820, 300, 1100, 560], fill=(8, 8, 10)); d.polygon([(660, 260), (960, 120), (1260, 260)], fill=(36, 36, 42))
trees(d, 780, (22, 26, 24), 41, 30, (120, 300)); save(grain(im), 'avereth_dungeon_gate')
im = grad((30, 30, 36), (8, 8, 10)); d = ImageDraw.Draw(im)
for i, x in enumerate(range(-100, W + 200, 330)): d.rectangle([x, 0, x + 90, H], fill=(46, 44, 48)); d.ellipse([x + 90, 120, x + 330, 520], fill=(14, 14, 16))
d.rectangle([0, 900, W, H], fill=(22, 21, 24))
for r in range(200, 0, -15): d.ellipse([960 - r, 520 - r, 960 + r, 520 + r], fill=(min(255, 30 + (200 - r) // 2), min(255, 26 + (200 - r) // 3), 20))
save(grain(im), 'avereth_dungeon', 2.5)
save(grain(grad((40, 32, 26), (12, 10, 8))), 'avereth_default', 3)
print('ok')
