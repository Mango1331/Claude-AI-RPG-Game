"""Forschung C · Experiment 02 – Korpusauswertung der NPC-/Beziehungsbuchungen in archivierten Eventlogs.

Nur lesend. Zählt je Lauf: Extraktionen, NPCs, Wiederbegegnungen (Anzahl scene.entered je NPC), Haltungsbuchungen
(relation.set/changed attitude) und deren Ablehnungen, Persönlichkeitsanker (fact voice/manner/interest) und
Ablehnungen nach Regel, bedeutsame Erinnerungen nach Art (narrated/combat/meeting), persönliche Absprachen (promise/debt
mit pc), Namenswissen über Alaric, Partybeitritte. Aufruf: python3 -I exp02_korpus_extraktion.py <root>... > out.json
"""
import gzip, json, os, sys, collections

ANCHORS = {"voice", "manner", "interest", "temperament", "demeanor", "demeanour", "personality", "disposition",
           "interests", "hobby", "cares_about", "passion", "speech", "speaks", "manner_of_speech"}


def load(path):
    raw = (gzip.open(path) if path.endswith('.gz') else open(path, 'rb')).read()
    if path.endswith('.jsonl') or path.endswith('.jsonl.gz'):
        out = []
        for line in raw.decode('utf8').splitlines():
            if not line.strip():
                continue
            m = json.loads(line)
            ev = ((m.get('extra') or {}).get('avereth') or {}).get('events') if isinstance(m, dict) else None
            if ev:
                out.extend(ev)
        return out
    d = json.loads(raw)
    if isinstance(d, dict):
        for k in ('records', 'events', 'log'):
            if isinstance(d.get(k), list):
                d = d[k]
                break
    out = []
    if isinstance(d, list):
        for r in d:
            if isinstance(r, dict) and isinstance(r.get('events'), list):
                out.extend(r['events'])
            elif isinstance(r, dict) and 't' in r:
                out.append(r)
            elif isinstance(r, list):  # OpenRouter runner export: one list of events per record
                out.extend(x for x in r if isinstance(x, dict) and 't' in x)
    return out


def build_of(events, path):
    for e in events:
        if e.get('t') == 'campaign.started':
            return (e.get('d') or {}).get('build') or ''
    return ''


def analyse(events):
    c = collections.Counter(e.get('t') for e in events)
    npcs = set()
    entered = collections.Counter()
    mem_kind = collections.Counter()
    social_mem_with_pc = 0
    anchors_ok = collections.Counter()
    anchors_rej = collections.Counter()
    att_rej = 0
    att_ev = []
    promises_pc = set()
    name_known = set()
    party_join = set()
    for e in events:
        t, d = e.get('t'), e.get('d') or {}
        if t == 'entity.created':
            ent = d.get('entity') or d
            if ent.get('kind') == 'npc':
                npcs.add(ent.get('id'))
        elif t == 'campaign.started':
            for ent in d.get('entities') or []:
                if ent.get('kind') == 'npc':
                    npcs.add(ent.get('id'))
        elif t == 'scene.entered':
            for i in (d.get('ids') or ([d.get('id')] if d.get('id') else [])):
                if str(i).startswith('npc.'):
                    entered[i] += 1
        elif t == 'memory.recorded':
            m = d.get('memory') or d
            k = m.get('kind') or 'narrated'
            imp = m.get('importance') or 5
            mem_kind[f"{k}{'_meaningful' if imp >= 6 else ''}"] += 1
            if k == 'narrated' and imp >= 6 and 'pc' in (m.get('who') or []) + (m.get('witnesses') or []) and any(str(x).startswith('npc.') for x in (m.get('who') or [])):
                social_mem_with_pc += 1
        elif t == 'fact.asserted':
            f = d.get('fact') or d
            if str(f.get('s', '')).startswith('npc.') and str(f.get('p', '')).lower() in ANCHORS:
                anchors_ok[str(f.get('p')).lower()] += 1
        elif t == 'delta.rejected':
            item, rule = d.get('item') or {}, d.get('rule') or ''
            if str(rule).startswith('anchor'):
                anchors_rej[rule] += 1
            if item.get('type') == 'attitude':
                att_rej += 1
        elif t in ('relation.set', 'relation.changed'):
            rel = d.get('rel') or d
            if rel.get('type', 'attitude') == 'attitude' or 'attitude' in str(rel.get('id', '')):
                h = (rel.get('history') or [{}])[-1] if t == 'relation.set' else d
                att_ev.append({'t': t, 'id': rel.get('id'), 'delta': h.get('delta'), 'why': str(h.get('why', ''))[:120]})
        elif t == 'thread.set':
            th = d.get('thread') or d
            if th.get('kind') in ('promise', 'debt') and 'pc' in (th.get('who') or []):
                promises_pc.add(th.get('id'))
        elif t == 'knowledge.gained':
            if str(d.get('about', '')).startswith('f.pc.name') or d.get('about') == 'f.pc.given_full_name':
                name_known.add(d.get('who'))
        elif t == 'party.member':
            m = d.get('member') or d
            if m.get('id') or d.get('who'):
                party_join.add(m.get('id') or d.get('who'))
    reentry = sum(1 for i, n in entered.items() if n >= 2)
    return {
        'events': len(events), 'turns': c['turn.begun'], 'extractions': c['extract.applied'],
        'npcs': len(npcs), 'npcs_entered_2plus': reentry,
        'attitude_events': len(att_ev), 'attitude_rejected': att_rej, 'attitude_samples': att_ev[:6],
        'anchors_accepted': sum(anchors_ok.values()), 'anchors_by_pred': dict(anchors_ok), 'anchors_rejected': dict(anchors_rej),
        'memories': dict(mem_kind), 'social_meaningful_with_pc': social_mem_with_pc,
        'pc_promises_debts': len(promises_pc), 'npcs_learned_pc_name': len([x for x in name_known if str(x).startswith('npc.')]),
        'party_members': len(party_join),
    }


def main(roots):
    runs = []
    seen_dirs = set()
    for root in roots:
        for dp, dn, fn in os.walk(root):
            cands = [f for f in fn if ('event' in f.lower() and (f.endswith('.json') or f.endswith('.json.gz')))]
            if not cands:
                cands = [f for f in fn if f == 'chat.jsonl']
            if not cands or dp in seen_dirs:
                continue
            # one source per directory: the largest event export
            f = max(cands, key=lambda x: os.path.getsize(os.path.join(dp, x)))
            p = os.path.join(dp, f)
            try:
                ev = load(p)
            except Exception as ex:  # noqa
                runs.append({'path': p, 'error': str(ex)[:120]})
                continue
            if len(ev) < 50 or not any(e.get('t') == 'turn.begun' for e in ev):
                continue
            seen_dirs.add(dp)
            r = analyse(ev)
            r['_sig'] = [json.dumps(x, sort_keys=True) for x in ev]
            r['path'] = p
            r['build'] = build_of(ev, p)
            runs.append(r)
    # cumulative exports of the same chat (an earlier state is an exact prefix of a later one): keep only the later one
    ok = [r for r in runs if 'error' not in r]
    def personal(r):
        return '/user-2026' in r['path'] or '/user12/' in r['path']
    def common(x, y):
        n = 0
        for p, q in zip(x, y):
            if p != q:
                break
            n += 1
        return n
    for a in ok:
        for b in ok:
            if a is b or len(a['_sig']) >= len(b['_sig']):
                continue
            if a['_sig'] == b['_sig'][:len(a['_sig'])]:
                a['cumulative_prefix_of'] = b['path']
            # persönliche Läufe: derselbe Spielstand auf einem späteren Build mit Revision (gemeinsamer Anfang >= 50 %)
            elif personal(a) and personal(b) and common(a['_sig'], b['_sig']) >= len(a['_sig']) // 2:
                a['cumulative_prefix_of'] = b['path']
    for r in ok:
        r.pop('_sig', None)
    runs = [r for r in runs if not r.get('cumulative_prefix_of')]
    tot = collections.Counter()
    for r in runs:
        if 'error' in r:
            continue
        for k in ('turns', 'extractions', 'npcs', 'npcs_entered_2plus', 'attitude_events', 'attitude_rejected', 'anchors_accepted',
                  'social_meaningful_with_pc', 'pc_promises_debts', 'npcs_learned_pc_name', 'party_members'):
            tot[k] += r[k]
        for k, v in r['memories'].items():
            tot['mem_' + k] += v
        for k, v in r['anchors_rejected'].items():
            tot['anchor_rej_' + k] += v
    print(json.dumps({'runs': runs, 'total': dict(tot), 'run_count': len([r for r in runs if 'error' not in r])}, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main(sys.argv[1:])
