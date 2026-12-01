#!/usr/bin/env python3
"""Fachplan F · Gegenprobe F3: Anteil der Nullfelder in den PHYSISCHEN Extractor-Antworten.

Liest die Ausgabe von `st_log_parse.py` (Forschung F, Werkzeuge) – eine Liste von Aufrufen mit `role`, `req` und
`resp` – und zählt in jeder Extractor-Antwort (message.content, JSON nach einem eventuellen Codezaun) die Zeichen
der Felder mit Wert null, bezogen auf die einzeilige Neuserialisierung der Antwort (wie in Forschung F gezählt).
Anders als `x_korpus.py` liest das Skript nicht das gespeicherte `extraction.raw`, das der Parser normalisiert.

usage: python3 -I nullfelder_physisch.py <calls.json> [<calls.json> ...]
"""
import ast
import json
import re
import sys


def content_of(resp):
    try:
        r = ast.literal_eval(resp) if isinstance(resp, str) else resp
    except (ValueError, SyntaxError):
        try:
            r = json.loads(resp)
        except ValueError:
            return None
    try:
        return r['choices'][0]['message']['content']
    except (KeyError, IndexError, TypeError):
        return None


def answer_json(text):
    if not text:
        return None
    text = re.sub(r'<think>.*?</think>', '', text, flags=re.S).strip()
    m = re.search(r'```(?:json)?\s*(.*?)```', text, re.S)
    if m:
        text = m.group(1)
    start = text.find('{')
    if start < 0:
        return None
    try:
        return json.JSONDecoder().raw_decode(text[start:])[0]
    except ValueError:
        return None


def null_chars(v):
    n = 0
    if isinstance(v, dict):
        for k, x in v.items():
            if x is None:
                n += len(json.dumps(k)) + 1 + 4 + 1  # "key": null plus separator
            else:
                n += null_chars(x)
    elif isinstance(v, list):
        for x in v:
            n += null_chars(x)
    return n


def scene_null(v):
    if isinstance(v, dict):
        return sum((1 if (k == 'scene' and x is None) else 0) + scene_null(x) for k, x in v.items())
    if isinstance(v, list):
        return sum(scene_null(x) for x in v)
    return 0


for path in sys.argv[1:]:
    calls = json.load(open(path, encoding='utf-8'))
    total = nulls = answers = scenes = 0
    for c in calls:
        if c.get('role') != 'extractor':
            continue
        a = answer_json(content_of(c.get('resp')))
        if a is None:
            continue
        answers += 1
        s = json.dumps(a, ensure_ascii=False)
        total += len(s)
        nulls += null_chars(a)
        scenes += scene_null(a)
    share = 100 * nulls / total if total else 0
    print(json.dumps({'calls': path.split('/')[-1], 'answers': answers, 'chars': total, 'null_chars': nulls,
                      'null_share_pct': round(share, 1), 'scene_null': scenes}))
