#!/usr/bin/env python3
"""Staedtische Unterorte/Merkmale in Nicht-Dungeon-Narration (erste Erwaehnung je Lauf).
Aufruf: python3 -I stadtmerkmale.py <runs-Verzeichnis> <nachricht_orte.json> <ausgabe.json>"""
import json, os, re, sys
TERMS = r"(market square|great square|second square|gate square|market street|market row|market district|square|shambles|fishmongers'? row|well\b|fountain|bridge|bridges|weir|millrace|mill\b|grain mill|wharf|quay|pier|docks?|pilings|river|stream|tanner(?:y|ies)|tan-houses|tanning (?:sheds|yards)|dyer'?s|cooper'?s yard|smithy|forge|chandler(?:y|'s)|bakery|baker'?s|cookshop|ropewalk|apothecar(?:y|y's)|moneylender'?s|cobbler'?s|poulterer'?s|cheese stall|knife-grinder|stationer|armou?rer'?s|emporium|general store|herbalist|inn\b|tavern|taproom|alehouse|bath ?house|temple|shrine|chapel|bell tower|college tower|tower|barracks|watch-?house|toll (?:table|station|office|booth)|gatehouse|palisade|north gate|south gate|east gate|west gate|mill gate|main street|high street|side street|lane|alley|row\b|stable|stables|warehouse|granary|guildhall|academy|college|library|archive|healer'?s|infirmary|leper'?s stone|milestone|mile marker|signpost|waystation|ferry|ford)"
pat = re.compile(r"\b" + TERMS + r"\b", re.I)
locs = json.load(open(sys.argv[2], encoding='utf-8'))
res = {}
for fn in sorted(os.listdir(sys.argv[1])):
    r = json.load(open(os.path.join(sys.argv[1], fn), encoding='utf-8'))
    dmap = {x['i']: x for x in locs[r['run']]}
    found = {}
    for m in r['messages']:
        if m['role'] != 'narrator' or m['i'] == 0 or dmap.get(m['i'], {}).get('dungeon'): continue
        t = re.sub(r'\s+', ' ', m['text'])
        for mm in pat.finditer(t):
            k = mm.group(0).lower()
            if k not in found:
                found[k] = {'i': m['i'], 'loc': dmap.get(m['i'], {}).get('loc'), 'ctx': t[max(0, mm.start()-80): mm.end()+80]}
    res[r['run']] = found
json.dump(res, open(sys.argv[3], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
for k, v in res.items():
    print(k, len(v), ', '.join(sorted(v)))
