"""Rohantworten des Extractors aus dem ST-Log, den Narrator-Nachrichten des Chats zugeordnet (Reihenfolge; Prüfung über
die Anzahl). Aufruf: python3 -I extractor_antworten.py ../originals/st_log_01.txt ../originals/chat.jsonl > daten/extractor_antworten.json"""
import sys, re, json
b = open(sys.argv[1], 'rb').read()
t = (b.decode('utf-16') if b[:2] == b'\xff\xfe' else b.decode('utf-8')).replace('\r\n', '\n')
marks = [(m.start(), m.group(1)) for m in re.finditer(r'^Chat Completion (request|response): \{', t, re.M)]
answers = []
for i, (pos, kind) in enumerate(marks):
    if kind != 'request': continue
    end = marks[i + 1][0] if i + 1 < len(marks) else len(t)
    if 'You read one reply of a text RPG narrator' not in t[pos:pos + 4000]: continue
    if i + 1 >= len(marks) or marks[i + 1][1] != 'response': answers.append(None); continue
    seg = t[marks[i + 1][0]:marks[i + 2][0] if i + 2 < len(marks) else len(t)]
    m = re.search(r"\n\s*content: (.*?)\n\s*\},\n\s*finish_reason", seg, re.S)
    parts = re.findall(r"'((?:[^'\\]|\\.)*)'|\"((?:[^\"\\]|\\.)*)\"|`((?:[^`\\]|\\.)*)`", m.group(1))
    s = ''.join(a or b2 or c for a, b2, c in parts)
    s = re.sub(r"\\(['\"`])", r"\1", s)
    answers.append(json.loads(s.replace('\\n', '\n')) if s.strip().startswith('{') else {'raw': s})
chat = [json.loads(l) for l in open(sys.argv[2], encoding='utf-8')][1:]
narr = [i for i, m in enumerate(chat) if any(e['t'] == 'extract.applied' for e in ((m.get('extra') or {}).get('avereth') or {}).get('events') or [])]
assert len(narr) == len(answers), (len(narr), len(answers))
print(json.dumps([{'M': m, 'answer': a} for m, a in zip(narr, answers)], ensure_ascii=False, indent=1))
