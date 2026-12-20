# Verify S3: do foes ever surrender/flee in recorded play (owner + openrouter logs)?
import gzip, lzma, glob, re, sys, collections
base = '/tmp/claude-0/s/406437854696/scratchpad/main-docs/testrun_10b'
pats = {'npc_surrender': re.compile(r'"kind":\s*"surrender"'), 'escaped': re.compile(r'"escaped":\s*true'),
        'pc_offer': re.compile(r'"surrender_offer"'), 'surrendered_to': re.compile(r'"surrendered_to":\s*"pc"'),
        'fled_enc': re.compile(r'"fled":\s*\{'), 'negotiated': re.compile(r'"reason":\s*"negotiated"'),
        'regard': re.compile(r'"regard":\s*\{"holder"'), 'party_member': re.compile(r'"t":\s*"party\.member"'),
        'helper': re.compile(r'"t":\s*"helper\.'), 'rel': re.compile(r'"t":\s*"relation\.(set|changed)"')}
files = [f for f in glob.glob(base + '/**/*', recursive=True) if re.search(r'(events[^/]*\.json(\.gz|\.xz)?|chat\.original\.jsonl\.gz)$', f)]
tot = collections.Counter()
for f in sorted(files):
    op = gzip.open if f.endswith('.gz') else lzma.open if f.endswith('.xz') else open
    try: t = op(f, 'rt', errors='replace').read()
    except Exception as e: print('skip', f, e); continue
    c = {k: len(p.findall(t)) for k, p in pats.items()}
    if any(c.values()): print(f.replace(base + '/', '')[:90], {k: v for k, v in c.items() if v})
    tot.update(c)
print('FILES', len(files), 'TOTAL', dict(tot))
