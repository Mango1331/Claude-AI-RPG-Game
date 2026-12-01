#!/usr/bin/env python3
"""Fachplan F · Gegenprobe F2: Kopie eines Chats ohne rekonstruierbare Anzeigen älterer Nachrichten.
Entfernt extra.display_text, extra.avereth.hud und extra.avereth.panel bei allen Nachrichten außer den letzten N und
dieselben Felder in allen Swipe-Kopien (swipe_info[*].extra). Ereignisse, Prosa, Records und Diagnose bleiben.
usage: python3 -I anzeigen_entlasten.py <chat.jsonl> <out.jsonl> [N=20]
"""
import json, sys
src, dst = sys.argv[1], sys.argv[2]
keep = int(sys.argv[3]) if len(sys.argv) > 3 else 20
lines = open(src, encoding='utf-8').read().split('\n')
head, msgs = lines[0], [json.loads(l) for l in lines[1:] if l.strip()]
def strip(extra):
    if not isinstance(extra, dict): return
    extra.pop('display_text', None)
    r = extra.get('avereth')
    if isinstance(r, dict): r.pop('hud', None); r.pop('panel', None)
for i, m in enumerate(msgs):
    if i < len(msgs) - keep: strip(m.get('extra'))
    for si in (m.get('swipe_info') or []):
        if isinstance(si, dict): strip(si.get('extra'))
open(dst, 'w', encoding='utf-8').write('\n'.join([head] + [json.dumps(m, ensure_ascii=False) for m in msgs]) + '\n')
