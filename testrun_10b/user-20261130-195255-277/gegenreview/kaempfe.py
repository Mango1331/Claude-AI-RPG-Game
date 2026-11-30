"""Kampfrekonstruktion User22 aus den Encounter-Snapshots der Originale (nur lesen).
Aufruf: python3 -I kaempfe.py ../originals > daten/kaempfe.txt"""
import json, sys, os
L = [json.loads(l) for l in open(os.path.join(sys.argv[1], 'chat.jsonl'), encoding='utf-8')][1:]
short = {}
def nm(i):
    return short.get(i, i)
seen = {}
for mi, m in enumerate(L):
    for e in ((m.get('extra') or {}).get('avereth') or {}).get('events') or []:
        if e['t'] not in ('encounter.started', 'encounter.updated'): continue
        enc = e['d']['encounter']
        for cid, c in enc['combatants'].items():
            short[cid] = c.get('name') or cid
        k = enc['id']; prev = seen.get(k, 0); log = enc.get('log') or []
        print(f"\n### M{mi} {e['t']} {k} round={enc['round']} current={enc['current']} order={[nm(x) for x in enc['order']]} ambush={enc.get('ambush')} {enc.get('ambush_reason') or ''} opening={json.dumps(enc.get('opening'),ensure_ascii=False)[:200]}")
        print('  intents', json.dumps(enc.get('intents'), ensure_ascii=False)[:600])
        for r in log[prev:]:
            line = f"  R{r.get('round')} {nm(r.get('actor'))} {r.get('kind')}"
            if r.get('target'): line += f" → {nm(r['target'])}"
            if r.get('skill_name'): line += f" [{r['skill_name']}]"
            if r.get('band'): line += f" band={r['band']}"
            if r.get('change'): line += f" move {r.get('dir','')} {r['change']}"
            if r.get('steps') and r.get('kind') != 'attack':
                line += ' steps=' + json.dumps([{k2: s.get(k2) for k2 in ('kind','dir','change','target','band','skill_name','text') if s.get(k2) is not None} for s in r['steps']], ensure_ascii=False)
            for s in r.get('strikes') or []:
                line += f" | {nm(s['target'])} {s.get('final')} dmg hp {s.get('hp_before')}→{s.get('hp_after')}"
            for k2 in ('text', 'reason', 'note', 'phase', 'intent'):
                if r.get(k2): line += f" {k2}={json.dumps(r[k2], ensure_ascii=False)[:200]}"
            print(line)
        seen[k] = len(log)
        print('  LINE', {nm(a): b for a, b in enc['line']['x'].items()})
        for cid, c in enc['combatants'].items():
            cu = c['current']
            print(f"   {nm(cid):24} side={c['side']:8} hp={cu.get('hp')}/{c['fixed'].get('max_hp')} mp={cu.get('mp')} sta={cu.get('sta')} band={cu.get('band')} def={cu.get('defeated')} prio={json.dumps(cu.get('priority'))} lvl={c['fixed'].get('level')} init={c['fixed'].get('init')} atk={c['fixed'].get('atk')} range={(c['fixed'].get('attack') or {}).get('range')} sapient={c['fixed'].get('sapient')} temp={c['fixed'].get('temperament')} model={c.get('model')}")
