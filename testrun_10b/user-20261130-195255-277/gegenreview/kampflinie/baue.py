"""Baut prototypen.html aus vorlage.html und frames.json (Daten eingebettet, offline per Doppelklick lesbar).
Aufruf: python3 -I baue.py"""
import json, pathlib
d = pathlib.Path(__file__).parent
frames = json.loads((d / 'frames.json').read_text(encoding='utf-8'))
html = (d / 'vorlage.html').read_text(encoding='utf-8').replace('/*FRAMES*/[]', json.dumps(frames, ensure_ascii=False).replace('</', '<\\/'))
(d / 'prototypen.html').write_text(html, encoding='utf-8')
print(len(frames), 'Frames')
