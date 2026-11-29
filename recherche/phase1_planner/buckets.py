"""Phase 1: heuristic pre-labels (only to choose which turns get a manual reading; every counted error is read).
movement words in the player's own text (narration and quotes in "" are ignored), planner movement commands,
booked/refused movement in the reply's extraction."""
import json, re, sys, collections
rows = json.load(open(sys.argv[1]))
MOVE = re.compile(r"\b(go|goes|going|head(?:ing)?|walk(?:ing)?|travel|make (?:my|our) way|return(?:ing)?|leave|leaving|enter(?:ing)?|follow(?:ing)?|continue|set out|ride|climb|descend|cross|approach|step (?:in|out|inside|outside|into)|back to|go back|move on|move to|over to|inside|deeper|down the|up the|towards?|into the|to the (?!counter\b)|look for|search for|explore|exit|out of)\b", re.I)
def own(text): return re.sub(r'"[^"]*"|“[^”]*”', ' ', text or '')
def plan_moves(x):
    out = []
    for k in x['commands'] or []:
        if k.get('type') == 'go':
            to = k.get('to'); out.append('scene' if isinstance(to, dict) and 'scene' in to else 'new' if isinstance(to, dict) and 'new' in to else 'id')
        elif k.get('type') == 'journey.continue': out.append('continue')
    return out
for x in rows:
    x['intent_hint'] = bool(MOVE.search(own(x['input'])))
    x['plan_moves'] = plan_moves(x)
    x['move_rej'] = [r for r in x['rejected'] if r.split(':')[0] in ('arrive', 'passage', 'expected') or r.split(':')[1] in ('no_go', 'passage', 'arrival_evidence', 'dungeon_way')]
    x['go_status'] = [y['status'] for y in x['resolutions'] if y['type'] in ('go', 'journey.continue')]
    if x['plan_moves'] and x['intent_hint']: x['bucket'] = 'both'
    elif x['plan_moves']: x['bucket'] = 'plan_only'
    elif x['intent_hint']: x['bucket'] = 'text_only'
    else: x['bucket'] = 'none'
json.dump(rows, open(sys.argv[2], 'w'))
c = collections.Counter(x['bucket'] for x in rows); print(c)
print('both with anomaly', sum(1 for x in rows if x['bucket'] == 'both' and (x['move_rej'] or (not x['moved'] and 'scene' not in x['plan_moves']) or 'scene' in x['plan_moves'])))
