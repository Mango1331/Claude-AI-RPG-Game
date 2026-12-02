#!/usr/bin/env python3
"""Forschung .283 (Claude) - Extractor-Reparaturquote und Zusatzzeit aus archivierten persoenlichen Chats.

Liest alle testrun_10b/**/chat*.jsonl, nimmt je Antwort den Record extraction (status applied/failed, ms, repaired,
llm[]), entfernt Duplikate (gleicher Text-Anfang und gleiche ms in mehreren Archivkopien) und gruppiert nach Build.
Zusatzzeit = Summe der ms aller Aufrufe nach dem ersten. Aufruf: python3 -I reparaturquote.py <repo> [out.json]
"""
import json, glob, os, re, sys, collections
repo = sys.argv[1]
agg = collections.defaultdict(lambda: dict(n=0, repaired=0, x_ms=0, repair_extra_ms=0)); seen = set()
for f in glob.glob(os.path.join(repo, 'testrun_10b/**/*.jsonl'), recursive=True):
    if 'chat' not in os.path.basename(f):
        continue
    parts = os.path.relpath(f, repo).split('/')
    run = parts[2] if parts[1] == 'archiv' else parts[1]
    b = re.search(r'-(\d{3})$', run); b = int(b.group(1)) if b else 0
    grp = '>=263' if b >= 263 else ('207-262' if b >= 207 else 'aelter/ohne Buildangabe')
    for line in open(f, encoding='utf-8'):
        if not line.strip():
            continue
        m = json.loads(line); x = ((m.get('extra') or {}).get('avereth') or {}).get('extraction')
        if not isinstance(x, dict) or x.get('status') not in ('applied', 'failed') or not x.get('ms'):
            continue
        key = (m.get('mes', '')[:80], x.get('ms'))
        if key in seen:
            continue
        seen.add(key); a = agg[grp]; a['n'] += 1; a['repaired'] += bool(x.get('repaired')); a['x_ms'] += x['ms']
        if x.get('repaired') and x.get('llm'):
            a['repair_extra_ms'] += sum(c.get('ms') or 0 for c in x['llm'][1:])
for a in agg.values():
    a['repaired_share'] = round(a['repaired'] / a['n'], 4); a['repair_extra_share_of_x'] = round(a['repair_extra_ms'] / a['x_ms'], 4)
print(json.dumps(agg, indent=1))
if len(sys.argv) > 2:
    json.dump(agg, open(sys.argv[2], 'w'), indent=1)
