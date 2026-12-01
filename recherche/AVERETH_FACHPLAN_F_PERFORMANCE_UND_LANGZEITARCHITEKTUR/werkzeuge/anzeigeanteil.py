#!/usr/bin/env python3
"""Fachplan F · Gegenprobe F2: Anteil der rekonstruierbaren Anzeigen an einer Chatdatei.

Zählt die JSON-Größe von extra.display_text, extra.avereth.hud und extra.avereth.panel in der aktiven Nachricht und
dieselben Felder in allen Swipe-Kopien (swipe_info[*].extra) und setzt sie ins Verhältnis zur Dateigröße.
usage: python3 -I anzeigeanteil.py <chat.jsonl> [<chat.jsonl> ...]
"""
import json, os, sys
L = lambda x: len(json.dumps(x, ensure_ascii=False)) if x is not None else 0
print('Datei | Datei MB | display_text | hud | panel | Swipe-Kopien (gesamt) | davon Anzeigen in Swipe-Kopien | Anteil rekonstruierbarer Anzeigen inkl. Kopien')
for p in sys.argv[1:]:
    total = os.path.getsize(p)
    msgs = [json.loads(l) for l in open(p, encoding='utf-8').read().split('\n')[1:] if l.strip()]
    dt = hud = panel = sw = swdisp = 0
    for m in msgs:
        e = m.get('extra') or {}; r = e.get('avereth') or {}
        dt += L(e.get('display_text')); hud += L(r.get('hud')); panel += L(r.get('panel'))
        for si in (m.get('swipe_info') or []):
            if isinstance(si, dict) and isinstance(si.get('extra'), dict):
                se = si['extra']; sr = se.get('avereth') or {}
                sw += L(se); swdisp += L(se.get('display_text')) + L(sr.get('hud')) + L(sr.get('panel'))
    share = (dt + hud + panel + swdisp) / total
    print(f"{'/'.join(p.split('/')[-3:])} | {total/1e6:.2f} | {dt/1e3:.0f} KB | {hud/1e3:.0f} KB | {panel/1e3:.0f} KB | {sw/1e3:.0f} KB | {swdisp/1e3:.0f} KB | {100*share:.0f} %")
