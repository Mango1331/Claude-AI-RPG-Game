#!/usr/bin/env python3
"""Forschung .283 (Claude) - Prototyp-Kopien eines Chats in einer schlankeren Speicherform (nur Messobjekt).

Stufe f121: wie Fachplan F anzeigen_entlasten.py (F12-1, Klasse 4): display_text, avereth.hud und avereth.panel
  ausser bei den letzten K Nachrichten entfernen, ebenso in allen Swipe-Kopien (swipe_info[*].extra).
Stufe f121t: zusaetzlich die F5a-Diagnose narration.context in Swipe-Kopien und ausserhalb der letzten K Nachrichten
  entfernen (narration.ms bleibt). Das ist eine Option zur Nutzerentscheidung (GPT-FF-05 haelt Diagnose vorerst voll).
Ereignisse, Prosa, uebrige Records und Header bleiben; der gefaltete Zustand aendert sich nicht (Anzeigen und
Diagnose sind keine Foldeingaben). Aufruf: python3 -I speicherform_probe.py <chat.jsonl> <out.jsonl> f121|f121t [K=20]
"""
import json, sys
src, dst, level = sys.argv[1], sys.argv[2], sys.argv[3]
keep = int(sys.argv[4]) if len(sys.argv) > 4 else 20
lines = open(src, encoding='utf-8').read().split('\n')
head, msgs = lines[0], [json.loads(l) for l in lines[1:] if l.strip()]
def strip(extra, telemetry):
    if not isinstance(extra, dict):
        return
    extra.pop('display_text', None)
    r = extra.get('avereth')
    if isinstance(r, dict):
        r.pop('hud', None); r.pop('panel', None)
        if telemetry and isinstance(r.get('narration'), dict):
            r['narration'].pop('context', None)
for i, m in enumerate(msgs):
    old = i < len(msgs) - keep
    if old:
        strip(m.get('extra'), level == 'f121t')
    for si in (m.get('swipe_info') or []):
        if isinstance(si, dict):
            strip(si.get('extra'), level == 'f121t')
open(dst, 'w', encoding='utf-8').write('\n'.join([head] + [json.dumps(m, ensure_ascii=False) for m in msgs]) + '\n')
