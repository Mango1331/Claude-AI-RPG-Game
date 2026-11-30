"""Zeiten User22 je Zug aus Chat (send_date, gen_started/gen_finished) und Events (Planner-/Extractor-ms).
Aufruf: python3 -I zeiten.py ../originals > daten/zeiten.json   (nur lesen)"""
import json, sys, os, statistics, datetime
L = [json.loads(l) for l in open(os.path.join(sys.argv[1], 'chat.jsonl'), encoding='utf-8')][1:]
P = lambda s: datetime.datetime.fromisoformat(s.replace('Z', '+00:00')) if s and 'T' in s else None
rows = []
for i, m in enumerate(L):
    if not m.get('is_user'): continue
    ev = ((m.get('extra') or {}).get('avereth') or {}).get('events') or []
    plan = next((e['d'].get('ms') for e in ev if e['t'] == 'cmd.interpreted' and e['d'].get('source') == 'json'), None)
    nxt = L[i + 1] if i + 1 < len(L) else None
    if not nxt or nxt.get('is_user') or not nxt.get('gen_finished'): continue
    nev = ((nxt.get('extra') or {}).get('avereth') or {}).get('events') or []
    ext = next((e['d'].get('ms') for e in nev if e['t'] == 'extract.applied'), None)
    sent, gs, gf = P(m['send_date']), P(nxt.get('gen_started')), P(nxt.get('gen_finished'))
    after = next((P(x['send_date']) for x in L[i + 2:] if x.get('is_user')), None)
    done = gf + datetime.timedelta(milliseconds=ext) if ext is not None else gf
    rows.append({'M': i, 'planner_ms': plan, 'gen_s': round((gf - gs).total_seconds(), 1), 'sicht_wartezeit_s': round((gf - sent).total_seconds(), 1),
                 'extractor_ms': ext, 'welt_fertig_nach_s': round((done - sent).total_seconds(), 1),
                 'naechste_eingabe_nach_s': round((after - sent).total_seconds(), 1) if after else None,
                 'eingabe_vor_weltende': bool(after and after < done)})
med = lambda xs: round(statistics.median(xs), 1) if xs else None
pl = [r['planner_ms'] / 1000 for r in rows if r['planner_ms']]; ex = [r['extractor_ms'] / 1000 for r in rows if r['extractor_ms']]
gen = [r['gen_s'] for r in rows]; vis = [r['sicht_wartezeit_s'] for r in rows]
print(json.dumps({'turns': len(rows), 'planner_s': {'n': len(pl), 'median': med(pl), 'max': max(pl)}, 'extractor_s': {'n': len(ex), 'median': med(ex), 'max': max(ex)},
                  'gen_s(gen_started→finished, inkl. Planner)': {'median': med(gen), 'max': max(gen)}, 'sicht_wartezeit_s': {'median': med(vis), 'max': max(vis)},
                  'eingaben_vor_weltende': sum(r['eingabe_vor_weltende'] for r in rows), 'rows': rows}, indent=1))
