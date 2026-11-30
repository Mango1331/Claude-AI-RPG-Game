#!/usr/bin/env python3
"""Sammelt gross geschriebene Woerter aus String-Literalen der Prompt-Quellen (.277).
Aufruf: python3 -I prompt_vocab.py <engine-Verzeichnis> <ausgabe.json>"""
import os, re, sys, json, collections
root = sys.argv[1]
files = []
for sub in ('src', 'content/narrator', 'presets'):
    for dp, dn, fn in os.walk(os.path.join(root, sub)):
        for f in fn:
            if f.endswith(('.js', '.txt', '.json', '.mjs')):
                files.append(os.path.join(dp, f))
voc = collections.defaultdict(set)
for p in files:
    txt = open(p, encoding='utf-8', errors='replace').read()
    if p.endswith('.js') or p.endswith('.mjs'):
        # Kommentare entfernen
        txt = re.sub(r'/\*.*?\*/', ' ', txt, flags=re.S)
        txt = re.sub(r'(^|[^:])//[^\n]*', r'\1', txt)
        strings = re.findall(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`((?:[^`\\]|\\.)*)`", txt)
        chunks = [a or b or c for a, b, c in strings]
    else:
        chunks = [txt]
    for ch in chunks:
        for m in re.finditer(r"\b[A-Z][a-z]+(?:[ '’-][A-Z][a-z]+)*", ch):
            voc[m.group(0)].add(os.path.relpath(p, root))
out = {k: sorted(v) for k, v in sorted(voc.items())}
json.dump(out, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print(len(out))
