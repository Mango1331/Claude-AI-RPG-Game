#!/usr/bin/env python3
"""Filtert Eigennamenkandidaten (Schritt 3b). Aufruf: python3 -I filter_nouns.py <kandidaten.json> <ausgabe.txt>"""
import json, re, sys
d = json.load(open(sys.argv[1], encoding='utf-8'))
NOISE = re.compile(r"^(?:I'd|I'll|I'm|I've|You're|You'll|You've|We'll|We're|Don't|Can't|Won't|That's|There's|It's|He's|She's|What's|Here's|Let's|Ain't|Kill|Clear|Cull|Thin|Hunt|Drive|Put|Return|Reply|Choose|Origin|World|Race|Age|Location|Human|Classes|Base Class|Favored.*|Proven|Veteran.*|Legend|Elite|Master|Grandmaster|Novice.*|Guild's|Grotto's|Grotto|Queen|Queen's|System's|Warden|Wardens|Warrens|Catacombs|Level|Floor|Arrival Witnesses|Starting Possessions|Simple Traveler's Clothes|Small Pouch|Local Common Language|Mandatory Quest|Character Creation|CHARACTER CREATION|BASE STATS|INITIALIZATION COMPLETE|Class's Base Skill Pool|Red's|Alaric's|Though I'll|Primer.*|Ready|READY|Done|Mana|Skill Stone.*|Stone|Stones)$")
out = []
for run, lst in d.items():
    out.append(f"===== {run}")
    for c in lst:
        p = c['phrase']
        if c['tag']:
            continue
        if NOISE.match(p) or p.isupper() or (len(p) <= 2):
            continue
        if all(m == 0 for m in c['msgs']):
            continue
        ctx = re.sub(r"\s+", " ", c['ctx'] or '')
        out.append(f"{c['n']:3d} {p:<38} M{','.join(map(str,c['msgs'][:5]))} | {ctx[30:200]}")
open(sys.argv[2], 'w', encoding='utf-8').write("\n".join(out))
print(len(out))
