import json, sys, re, glob, os
pat = re.compile(sys.argv[1])
ctx = int(sys.argv[2]) if len(sys.argv) > 2 else 300
files = sys.argv[3:] or sorted(glob.glob('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/results/*.json'))
def walk(o, path):
    if isinstance(o, dict):
        for k, v in o.items():
            yield from walk(v, path + '.' + str(k))
    elif isinstance(o, list):
        for i, v in enumerate(o):
            yield from walk(v, path + '[%d]' % i)
    elif isinstance(o, str):
        yield path, o
for f in files:
    try:
        d = json.load(open(f))
    except Exception as e:
        print('ERR', f, e); continue
    for p, s in walk(d, ''):
        for m in pat.finditer(s):
            a = max(0, m.start() - ctx); b = min(len(s), m.end() + ctx)
            print('%s %s: ...%s...' % (os.path.basename(f), p, s[a:b].replace('\n', ' ')))
            print()
