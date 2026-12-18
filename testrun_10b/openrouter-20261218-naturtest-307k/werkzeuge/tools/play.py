#!/usr/bin/env python3
"""Naturtest 307k: Claude's local controls for the test player (after werkzeuge/ui.py of 16.12.).
usage: play.py NAME 'JSON list of actions' [chat_chars]
An action: int key | "exact label" | "~part of a label" | {"text": "..."} | {"label"|"key": ..., "value"/"thenOpen": ...} | {"stop": true}.
A list is a sequence of explicit, unambiguous choices: before each one the current screen is checked; a missing,
ambiguous or disabled control stops the sequence at once and shows the screen. Nothing is chosen automatically."""
import os, json, time, sys
NAME = sys.argv[1]
M = f'/home/user/run307/mail/{NAME}'
NOISE = ('Starter ', 'Historische Kampf', 'Im Atlas anzeigen', 'Kampfplätze', 'Kartenstil', 'Zoom auf', 'Verkleinern',
         'Vergrößern', 'Karte verschieben', 'Animation anhalten', 'Meldung schließen', 'Werte und')

LOG = f'/home/user/run307/logs/{NAME}.log'
def ended():
    try:
        lines=open(LOG).read().split('\n'); i=max([k for k,l in enumerate(lines) if l.startswith('start ')] or [0])
        return any(l.startswith('exit ') for l in lines[i:])
    except FileNotFoundError:
        return False
def view(timeout):
    end = time.time() + timeout
    while not os.path.exists(M + '.view'):
        if time.time() > end or ended():
            return None
        time.sleep(.1)
    for _ in range(20):
        try:
            return json.load(open(M + '.view'))
        except (json.JSONDecodeError, FileNotFoundError):
            time.sleep(.05)

def resolve(s, a):
    d = dict(a) if isinstance(a, dict) else {'key': a} if isinstance(a, int) else {'label': a}
    if 'label' in d:
        label = d.pop('label')
        match = [x for x in s['controls'] if not x.get('disabled') and (x['label'].split('\n')[0] == label or (
            label.startswith('~') and label[1:].lower() in x['label'].lower()))]
        if len(match) != 1:
            return None, f'STOP: {label!r} matches {len(match)} enabled controls'
        d['key'] = match[0]['key']
    if 'key' in d:
        el = next((x for x in s['controls'] if x['key'] == d['key'] and not x.get('disabled')), None)
        if not el or (el['kind'] in ('choose', 'fill') and 'value' not in d):
            return None, f'STOP: control {d} unavailable'
        if el['kind'] == 'choose' and isinstance(d.get('value'), str):
            if d['value'] not in el['options']:
                return None, f'STOP: option {d["value"]!r} not in {el["options"]}'
            d['value'] = el['options'].index(d['value'])
    if 'text' in d and s['composer'] is None:
        return None, 'STOP: composer closed'
    return d, None

def show(v, chars):
    s = v['screen']
    gap = ''
    try:
        last = open(M + '.timing').read().strip().split('\n')[-1]
        t = json.loads(last)
        gap = f" wait {(os.path.getmtime(M + '.view') * 1000 - t['chosen']) / 1000:.1f}s"
    except Exception:
        pass
    print(f"== {v['id'].split('/', 1)[1]}{gap} {'TEXT' if s['composer'] is not None else 'no-text'}"
          + (f" RETRY: {v['retry']}" if v.get('retry') else ''))
    if s.get('dialog'):
        print('DIALOG:', str(s['dialog'])[:600])
    panel = s.get('panel')
    if panel:
        text = panel if isinstance(panel, str) else json.dumps(panel, ensure_ascii=False)
        print('PANEL:', ' · '.join(l.strip() for l in text.split('\n') if l.strip())[-1100:])
    ctl = [f"{x['key']}:{x['label'].split(chr(10))[0][:48]}" + (f"[{x['kind']}]" if x['kind'] in ('choose', 'fill') else '')
           for x in s['controls'] if not x.get('disabled') and not x['label'].startswith(NOISE)]
    print('CONTROLS:', ' | '.join(ctl))
    if chars and s.get('chat'):
        print('LAST:', s['chat'][-1][-chars:])

actions = json.loads(sys.argv[2]) if len(sys.argv) > 2 else []
chars = int(sys.argv[3]) if len(sys.argv) > 3 else 700
for a in actions:
    v = view(600)
    if v is None:
        print('waiting (no screen yet)'); sys.exit()
    d, err = resolve(v['screen'], a)
    if err:
        print(err); show(v, chars); sys.exit()
    with open(M + '.tmp2', 'w') as f:
        json.dump(dict(id=v['id'], decision=d), f)
    os.unlink(M + '.view'); os.rename(M + '.tmp2', M + '.choice')
    if d.get('stop'):
        print('stop sent'); sys.exit()
    time.sleep(.3)
v = view(600)
if v is None:
    print('runner ended:', open(LOG).read().strip().split('\n')[-1][:300] if ended() else 'waiting (no screen yet)')
else:
    show(v, chars)
