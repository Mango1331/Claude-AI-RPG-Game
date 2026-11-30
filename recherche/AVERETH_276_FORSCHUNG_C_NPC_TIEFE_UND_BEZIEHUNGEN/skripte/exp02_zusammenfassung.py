"""Forschung C · Experiment 02b – Zusammenfassung nach Lauftyp, mit Entdoppelung gemeinsamer Startpräfixe.
Viele OpenRouter-Läufe beginnen mit demselben gespeicherten Ausgangsverlauf; dieselbe Haltungs-/Ankerbuchung zählt
dann nur einmal (Schlüssel: Beziehung bzw. Subjekt+Prädikat+Wert). Aufruf: python3 -I exp02_zusammenfassung.py exp02_korpus.json"""
import json, sys, collections, gzip
d = json.load(open(sys.argv[1]))
def typ(p):
    if 'npcpilot' in p: return 'npc_pilot'
    if '/user12/' in p or '/user-2026' in p: return 'persoenlich'
    return 'openrouter'
agg = collections.defaultdict(collections.Counter)
uniq_att = collections.defaultdict(set)
for r in d['runs']:
    if 'error' in r: continue
    t = typ(r['path'])
    agg[t]['runs'] += 1
    for k in ('turns', 'extractions', 'npcs', 'npcs_entered_2plus', 'attitude_events', 'anchors_accepted', 'social_meaningful_with_pc', 'pc_promises_debts', 'party_members', 'npcs_learned_pc_name'):
        agg[t][k] += r[k]
    for k, v in r['memories'].items(): agg[t]['mem_' + k] += v
    for k, v in r['anchors_rejected'].items(): agg[t]['anchor_rej_' + k] += v
    for a in r['attitude_samples']: uniq_att[t].add((a['id'], a['why']))
out = {t: dict(v) for t, v in agg.items()}
for t in out: out[t]['attitude_events_unique'] = len(uniq_att[t])
out['_unique_attitudes'] = {t: sorted(w for _, w in v) for t, v in uniq_att.items()}
print(json.dumps(out, ensure_ascii=False, indent=1))
