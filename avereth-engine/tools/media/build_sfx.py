"""Build the Avereth one-shot bank from scratch (python3, numpy, scipy).
No source recordings, sample libraries, soundfonts or network. Run from any path.
Output is mono PCM for positioning by the stage and a map of [start, length] in seconds.
"""
import json
from pathlib import Path
import numpy as np
from scipy import signal
from scipy.io.wavfile import write

ROOT = Path(__file__).resolve().parents[2] / 'src/ui/stage'
RATE = 32000
rng = np.random.default_rng(29033)
t = np.arange(3 * RATE) / RATE
mix = np.zeros_like(t)
bank = {}
samples = []


def noise(seconds, low, high):
    sos = signal.butter(2, [low, high], btype='bandpass', fs=RATE, output='sos')
    x = signal.sosfilt(sos, rng.normal(size=round(seconds * RATE)))
    return x / x.std()


def put(at, x, amplitude, attack, decay):
    start = round(at * RATE)
    u = t[:len(x)]
    env = np.minimum(u / attack, 1) ** 1.4 * np.exp(-np.maximum(u - attack, 0) / decay)
    env *= np.minimum((u[-1] - u) / min(u[-1] / 3, .025), 1)
    mix[start:start+len(x)] += amplitude * env * x


def air(at, length, amp, lo, hi, rise=.003, fade=None):
    put(at, noise(length, lo, hi), amp, rise, fade or length * .21)


def tone(at, length, amp, freq, rise=.002, fade=None, end=None, bend=.07):
    u = t[:round(length * RATE)]
    hz = (freq if end is None else end + (freq - end) * np.exp(-u / bend))
    phase = u * freq if end is None else np.cumsum(hz) / RATE
    put(at, np.sin(2 * np.pi * phase), amp, rise, fade or length * .23)


def ring(at, length, amp, root, partials):
    for i, ratio in enumerate(partials):
        tone(at, length, amp / (1 + i * .72), root * ratio, .0014, length / (4 + 1.4*i))


def rush(at, length, amp, base, crest=.38):
    # A moving formant, by resampling air with a rising then falling speed.
    u = t[:round(length * RATE)] / length
    phase = np.cumsum(.42 + 1.1 * np.exp(-((u - crest) / .22)**2))
    wind = noise(length * 1.8, base * .45, base * 2.5)
    put(at, np.interp(phase, np.arange(len(wind)), wind), amp, length * crest, length * .13)
    air(at, length, amp * .31, base * 2, base * 7, length * crest * .86)


def thump(at, amp, freq):
    tone(at, .26, amp, freq * 2.5, .002, .046, freq, .018)
    air(at, .18, amp * .5, freq, freq * 4)


def grit(at, length, amp, count, lo=800):
    for pos in np.sort(rng.uniform(0, length, count)):
        air(at + pos, rng.uniform(.009, .039), amp * rng.uniform(.28, 1),
            lo, rng.uniform(lo*1.6, lo*4), .0008)


def glint(at, length, amp, root):
    for i in range(8):
        ring(at + i * length / 8, .26, amp * rng.uniform(.3, 1),
             root * rng.choice([.75, 1, 1.25, 1.5, 2, 2.25]), [1, 2.01, 3.06])


def finish(name, db=-18, space=.10):
    # Dry attack, irregular early reflections, diffuse and darker late field.
    x = signal.sosfilt(signal.butter(2, 40, 'highpass', fs=RATE, output='sos'), mix)
    ir = noise(.42, 170, 5100) * np.exp(-t[:round(.42*RATE)] / .087)
    ir[:510] = 0
    ir /= np.linalg.norm(ir)
    for i, weight in [(463, .55), (961, -.48), (1563, .32)]:
        ir[i] += weight
    x += signal.fftconvolve(x, ir)[:len(t)] * space
    # Match the most energetic 60 ms of each cue. Preserve headroom for layering.
    rms = np.sqrt(np.max(np.mean(x.reshape(-1, int(.06*RATE))**2, axis=1)))
    x = .32 * np.tanh(x * (10**(db/20)) / (rms * .32))
    end = np.flatnonzero(abs(x) > .00042)[-1] + 640
    x = x[:end]
    x[-512:] *= np.linspace(1, 0, 512)
    data = np.pad(np.rint(x * 32767).astype('<i2'), (32, 96))
    bank[name] = [sum(map(len, samples)) / RATE, len(data) / RATE]
    samples.append(data)
    mix.fill(0)


# A shared D/A overtone palette, with separate releases and contact cues.
rush(0, .66, .22, 380, .77)
for pitch in (147, 220, 294, 441, 884):
    tone(.01, .82, 77 / pitch, .53 * pitch, .44, .093, pitch, .18)
glint(.05, .37, .088, 880)
finish('cast', -20, .28)

rush(0, .33, .28, 740, .21)
for f in (980, 1470, 392):
    tone(0, .32, .26, f, .014, .072, f*.19, .095)
glint(.024, .17, .053, 1174)
finish('bolt', -18, .2)

for name, root, scale in [('ward', 294, 1), ('focus', 147, 1.45)]:
    rush(0, .43 * scale, .26, 370, .64)
    for i, r in enumerate([1, 1.5, 2, 3]):
        tone(.022 * i, .88 * scale, .28, root * r * .8, .21 * scale,
             .18 * scale, root * r, .049)
        ring(.28 * scale, .84, .12, root * r, [1, 2.04, 3.14])
    if name == 'focus':
        glint(.38, .36, .15, 588)
        tone(.37, .72, .64, 56, .046, .23, 73, .045)
    finish(name, -20, .37)

# A jet of turbulent air and discrete embers. No impact in the flight.
rush(0, .57, .55, 187, .26)
air(.02, .54, .38, 48, 203, .09)
air(.04, .47, .12, 550, 6900, .093, .17)
grit(.025, .49, .24, 76)
finish('flame', -17, .19)

# One broad front across the field. No duplicated bolts for separate targets.
rush(0, .91, .56, 240, .45)
rush(.08, .73, .18, 814, .54)
for f in [109, 145, 221, 294, 584]:
    tone(.01, .94, .46, f*2.35, .29, .21, f*.58, .25)
glint(.33, .41, .083, 880)
finish('wave', -18, .32)

for i, f in enumerate([440, 660, 880, 1320]):
    tone(i*.02, .23, .23, f*.43, .06, .04, f*2, .14)
    ring(.238, .47, .11, f, [1, 2.1, 3])
rush(0, .204, .51, 801, .71)
rush(.222, .19, .42, 452, .12)
finish('blink', -20, .26)

# Physical releases. The weight of the moving air and edge friction vary.
for name, length, base, metal, crest in [
    ('slash', .31, 610, 1900, .38), ('heavy', .53, 223, 940, .53),
    ('quick', .2, 980, 2240, .33), ('thrust', .31, 1160, 1650, .19),
    ('cleave', .61, 321, 1285, .31), ('strike', .34, 364, 0, .23),
]:
    rush(0, length, .6, base, crest)
    rush(.023, length*.85, .45, 196, crest)
    if metal:
        tone(length*crest, .23, .102, metal, .008, .053, metal*.63, .094)
        air(.03, length, .13, 2098, 8200, length*crest)
    if name == 'cleave':
        rush(.045, .54, .44, 755, .57)
    finish(name, -20 if name == 'quick' else -18)

ring(.008, .37, .32, 186, [1, 2.01, 3.07, 4.12, 5.19])
tone(0, .31, .46, 237, .002, .071, 141, .019)
air(.002, .094, .39, 1140, 3600)
rush(.031, .36, .3, 740, .19)
finish('bow', -19)

for i in range(4):
    rush(i*.033, .3 - i*.025, .37, 720 + i*260, .29)
    tone(.031 + i*.04, .18, .17, 2140 + i*231, .012, .04, 1314, .075)
finish('fan', -19)

for name, amp, f, length in [('guard', .17, 510, .24), ('deflect', .54, 1298, .55), ('block', .37, 773, .37)]:
    air(.002, .18, .42, 422, 3980)
    thump(0, .54, 161)
    ring(.009, length, amp, f, [1, 1.53, 2.76, 3.69, 4.27])
    ring(.013, length, amp*.81, f*1.014, [1, 2.7, 4.18])
    if name == 'guard':
        grit(.04, .14, .14, 17)
    finish(name, -20 if name == 'guard' else -18, .17)

for name, amp in [('hit', .7), ('critical', 1.3)]:
    thump(0, amp, 69)
    air(.002, .12, .63, 358, 2646)
    grit(.007, .057, .32, 12)
    if name == 'critical':
        ring(0, .27, .38, 786, [1, 1.45, 2.71, 4.46])
        air(.024, .4, .7, 59, 268, .015)
    finish(name, -16 if name == 'critical' else -17, .14)

for name in ['impact', 'burn', 'absorb']:
    thump(0, 1.2, 72)
    air(.003, .42, .65, 66, 371)
    if name == 'burn':
        air(.011, .65, .28, 317, 2861, .018)
        grit(.034, .48, .51, 86)
    else:
        f = 294 if name == 'absorb' else 148
        tone(.012, .47, .45, f*3, .022, .11, f, .033)
        ring(0, .6, .39, f, [1, 1.5, 2, 3, 4.02, 6.03])
        glint(.002, .17, .18, 880)
    finish(name, -18, .26)

rush(0, .33, .5, 331)
air(.046, .26, .2, 785, 4701, .071)
grit(.071, .09, .3, 15)
finish('dodge', -21)

rush(0, .34, .27, 207, .61)
thump(.172, 1, 99)
thump(.259, .82, 66)
air(.169, .51, .42, 143, 761)
grit(.202, .24, .38, 53)
finish('fall', -18, .21)


def boot(at, pitch, amp, hard=False):
    thump(at, .6 * amp, pitch)
    air(at + .035, .12, .32 * amp, 155, 702, .009)
    air(at + .055, .15, .12 * amp, 1460, 4978, .015)
    grit(at+.01, .074, .1 * amp, 27, 950)
    if hard:
        ring(at, .14, .32*amp, 401, [1, 1.79, 3.14])


# Alternating soles, cloth, leather, gravel and hard stone.
boot(0, 103, 1)
finish('step', -24)
boot(0, 86, 1)
finish('stride', -24)
for i, at in enumerate([0, .193, .386]):
    boot(at, 97 + i*7, 1 - i*.07)
    rush(at, .21, .095, 740)
finish('sprint', -21)
air(.004, .29, .11, 247, 548, .093)
grit(.036, .168, .053, 41, 630)
finish('sneak', -29)
boot(0, 104, 1, True)
boot(.314, 87, .8, True)
finish('stairs', -22, .39)

for name, freq, length in [('door', 241, .56), ('gate', 82, .93)]:
    ring(0, .16, .24, 511, [1, 2.51, 3.9])
    thump(.027, .76, 127)
    # Irregular stick/slip changes in hinge speed.
    u = t[:round(length*RATE)]
    hz = freq*(.87+.22*np.sin(u*9) + .09*np.sin(u*31) + .04*noise(length, 7, 27))
    phase = np.cumsum(hz)*2*np.pi/RATE
    creak = sum(np.sin(i*phase)/i for i in range(1, 8))
    put(.069, creak * (.61 + .39*np.cos(u*43)), .29, .089, length*.79)
    grit(.069, length, .095, 36, 410)
    air(.068, length, .17, 45, 194, .071, length*.6)
    finish(name, -20, .26)

rush(0, .55, .28, 210, .41)
rush(.02, .51, .11, 840)
finish('transition', -24, .19)
thump(0, .91, 56)
air(.003, .51, .28, 61, 313)
ring(.018, .82, .087, 614, [1, 1.4, 2.76, 4.12])
finish('encounter', -20, .37)


def parchment():
    air(0, .24, .2, 767, 4401, .11)
    grit(.021, .19, .16, 43)
    thump(.183, .6, 135)
    ring(.182, .095, .34, 355, [1, 2.7, 4.19])


def pluck(at, freq, amp, length):
    for i in range(1, 6):
        tone(at, length, amp / i, freq*i*1.005, .006, length / (3+i), freq*i, .017)
    air(at, .052, amp*.27, 494, 3828)
    ring(at, length*.74, amp*.32, freq*2.002, [1, 1.509, 2.06, 3.19])


parchment()
pluck(.2, 440, .32, .51)
finish('register', -21)
parchment()
pluck(.19, 587, .39, .51)
pluck(.29, 880, .28, .54)
finish('quest', -21, .22)

# Rings arrive in ascending or descending clusters of progressively softer coins.
for name, fs in [('gain', [1183, 1376, 1810, 1966]), ('pay', [1723, 1271, 981])]:
    for at, f in zip([0, .063, .113, .146], fs):
        ring(at, .194, .39, f, [1, 1.017, 1.84, 2.61, 3.77])
        air(at, .089, .29, 767, 6314)
        ring(at+.026, .126, .16, f*1.023, [1, 1.84, 2.61])
    thump(.132, .42, 147)
    finish(name, -22)

for name in ['give', 'trade']:
    rush(.002, .24, .25, 571)
    thump(.135, .7, 137)
    ring(.14, .16, .22, 361, [1, 2.56, 4.31])
    grit(.065, .123, .16, 28)
    if name == 'trade':
        pluck(.16, 392, .29, .43)
        pluck(.24, 587, .25, .48)
    finish(name, -22)

# Short original cadences with a common open fifth. Brass and drums reserved
# for a victory. Longest figure is the dungeon fanfare.
for name, notes, beat in [
    ('complete', [440, 554, 660, 880], .094),
    ('level', [294, 440, 554, 659, 880, 1175], .081),
    ('learn', [330, 494, 659, 988], .115),
    ('reward', [330, 392, 494, 587, 740, 988], .087),
    ('victory', [220, 294, 370, 440], .135),
    ('boss', [147, 220, 294, 370, 440, 587], .162),
]:
    big = name in ('boss', 'victory')
    for i, f in enumerate(notes):
        at = i*beat
        pluck(at, f, .27, .91)
        if big:
            for n in range(1, 8):
                tone(at, .84, .34/n, f*n*.489, .061, .167, f*n*.5, .021)
        if i == len(notes)-1:
            for pitch in (f*.25, f*.75, f, f*1.5):
                tone(at, 1.1, .117, pitch, .071, .36)
            glint(at, .29, .073, f)
    if big:
        thump(0, .8, 68)
        thump(at, .73, 52)
    if name in ('level', 'reward'):
        rush(0, .47, .14, 293, .67)
        glint(.11, .33, .089, 1175 if name == 'level' else 988)
    finish(name, -19 if big else -20, .35)


# Feather against leather, nock click, then the wood flexing under load.
air(.012, .16, .19, 1700, 6200, .04)
tone(.169, .09, .3, 1530, .001, .018, 870, .02)
tone(.183, .12, .28, 710, .001, .035, 516)
air(.18, .24, .12, 340, 1700, .034)
tone(.206, .32, .12, 133, .067, .12, 290, .24)
finish('nock', -23)
# Half-muted bronze rim for Bell Catch.
thump(.01, .4, 176)
ring(.018, .77, .35, 428, [1, 2.13, 2.71, 3.33, 5.29])
air(0, .08, .25, 1670, 6700)
finish('rim', -21, .22)

write(ROOT / 'sfx.wav', RATE, np.concatenate(samples))
(ROOT / 'sfx-bank.js').write_text(
    '// Generated by tools/media/build_sfx.py. Offset and duration in seconds.\n'
    'export const bank = {\n' +
    ''.join(f'    {name}: {json.dumps(span)},\n' for name, span in bank.items()) + '};\n',
    encoding='utf-8')
