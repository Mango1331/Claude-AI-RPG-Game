"""Offline-Gegenproben mit archivierten Requests. Kein Aufruf eines Modells."""
import collections
import gzip
import json
import os
from pathlib import Path
import runpy
import statistics
import sys

repo, out = map(Path, sys.argv[1:3])
parser = runpy.run_path(str(next((repo / 'recherche').glob('AVERETH_277_FORSCHUNG_F*/werkzeuge/st_log_parse.py'))))
log = repo / 'testrun_10b/user-20261202-141141-283/originals/st_log_01.txt.gz'
variants = {'original': [], 'karte_vor_worldinfo': []}
cards = set()
for kind, _, req in parser['blocks'](gzip.decompress(log.read_bytes()).decode('utf-16')):
    if kind != 'request':
        continue
    msgs = req['messages']
    if not msgs[0]['content'].startswith('AVERETH NARRATOR — STYLE'):
        continue
    indices = [i for i,m in enumerate(msgs) if m['role']=='system' and m['content'].startswith('AVERETH RPG —')]
    assert indices == [2]
    cards.add(msgs[2]['content'])
    moved = [msgs[0], msgs[2], msgs[1], *msgs[3:]]
    assert sorted(map(id, msgs)) == sorted(map(id, moved))
    for arm, seq in [('original',msgs), ('karte_vor_worldinfo',moved)]:
        variants[arm].append(''.join(chr(30)+m['role']+chr(31)+m['content'] for m in seq))
assert len(cards) == 1 and len(variants['original']) == 19
prefix = {}
for arm, bodies in variants.items():
    total_bytes = sum(len(x.encode()) for x in bodies)
    common = len(os.path.commonprefix(bodies).encode())
    successive = sum(len(os.path.commonprefix([a,b]).encode()) for a,b in zip(bodies,bodies[1:]))
    prefix[arm] = {'n':len(bodies),'total_bytes':total_bytes,'common_utf8_bytes':common,'common_fraction':common*len(bodies)/total_bytes,
                   'preceding_fraction':successive/(total_bytes-len(bodies[0].encode()))}
journal = repo / 'testrun_10b/openrouter-20261202-282-naturserie/journal_kompakt.jsonl'
records = [json.loads(s) for s in journal.read_text().splitlines() if s]
starts = {r['id']:r for r in records if r['kind']=='start'}
ends = {r['id']:r for r in records if r['kind']=='end'}
assert len(starts)==sum(r['kind']=='start' for r in records) and starts.keys()==ends.keys()
settles = [r for r in records if r['kind']=='settle']
roles = {}
for role in sorted({s['role'] for s in starts.values()}):
    ids = [i for i,s in starts.items() if s['role']==role]
    completed = [ends[i] for i in ids if ends[i].get('ok')]
    u = [e['usage'] for e in completed]
    elapsed = [e['elapsedMs'] for e in completed]
    p = sum(v['prompt_tokens'] for v in u)
    cache = sum(v['prompt_tokens_details']['cached_tokens'] for v in u)
    roles[role] = dict(started=len(ids),successful=len(completed),prompt=p,cached=cache,cache_share=cache/p,
                       output=sum(v['completion_tokens'] for v in u),reasoning=sum(v['completion_tokens_details']['reasoning_tokens'] for v in u),
                       elapsed_median_ms=statistics.median(elapsed),elapsed_min_ms=min(elapsed),elapsed_max_ms=max(elapsed))
out.write_text(json.dumps({'narrator_permutation':prefix,'route_282':{'requests':len(starts),'settled_ids':[s['id'] for s in settles],'roles':roles}},indent=2)+'\n')
