#!/usr/bin/env python3
"""Avereth Wirtschaftslabor · Extraktor für Spielaufzeichnungen (nur Lesen, stdlib).

Liest alle Aufnahmen unter testrun_10b (Event-Exporte, ST-Chats, Stage-2-Aufnahmen), erkennt fortgesetzte Präfixe
und schreibt je Kampagne Zeitreihen und Summen für XP, Level, Gold (nach Quelle), Käufe, Beute und Ausrüstung.
Grundlage sind ausschließlich gebuchte Engine-Events (coin.changed, xp.changed, level.up, transaction.completed,
offer.created, object.created, item.equipped, encounter.ended, time.advanced); Erzählertext zählt nie.

Aufruf: python3 runs.py <pfad/zu/testrun_10b> <ausgabeordner>
"""
import gzip, hashlib, json, lzma, os, re, sys, collections

ROOT, OUT = sys.argv[1], sys.argv[2]

def opener(p):
    return lzma.open if p.endswith('.xz') else gzip.open if p.endswith('.gz') else open

def load_json(p):
    with opener(p)(p, 'rt', encoding='utf-8') as f:
        return json.load(f)

def h(x):
    return hashlib.sha1(json.dumps(x, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]

# ------------------------------------------------------------------ sources -> normalized blocks
# block: {user: bool, build: str|None, events: [...], at: epoch-ms|None, step_ms: int|None, local: bool}

def blocks_from_chat(chat):
    out = []
    for m in chat:
        av = ((m.get('extra') or {}).get('avereth')) if isinstance(m, dict) else None
        if not av or not isinstance(av.get('events'), list):
            continue
        at = None
        sd = m.get('send_date')
        if isinstance(sd, str) and re.match(r'\d{4}-\d\d-\d\dT', sd):
            from datetime import datetime
            try: at = int(datetime.fromisoformat(sd.replace('Z', '+00:00')).timestamp() * 1000)
            except Exception: at = None
        out.append({'user': bool(m.get('is_user')), 'build': av.get('build'), 'events': av['events'], 'at': at})
    return out

def blocks_from_export(lst):
    return [{'user': bool(b.get('user')), 'build': b.get('build'), 'events': b.get('events') or [], 'at': None}
            for b in lst if isinstance(b, dict) and isinstance(b.get('events'), list)]

def blocks_from_stage(path):
    """avereth-stage-2: start.opening + step.patch {from, tail} rebuild the chat; step ms is the runner's step time."""
    chat, steps, head = [], [], None
    with gzip.open(path, 'rt', encoding='utf-8') as f:
        for line in f:
            line = line.strip()
            if not line: continue
            try: r = json.loads(line)
            except Exception: continue
            if r.get('type') == 'start':
                head = r; chat = list(r.get('opening') or [])
            elif r.get('type') == 'step':
                p = r.get('patch')
                if p: chat = chat[:p['from']] + list(p.get('tail') or [])
                steps.append({'ms': r.get('ms'), 'local': bool(r.get('local')), 'inputs': len(r.get('inputs') or [])})
    return head, blocks_from_chat(chat), steps

def st_jsonl(path):
    msgs = []
    with opener(path)(path, 'rt', encoding='utf-8') as f:
        for i, line in enumerate(f):
            line = line.strip()
            if not line: continue
            try: m = json.loads(line)
            except Exception: continue
            if i == 0 and 'chat_metadata' in m: continue
            msgs.append(m)
    return msgs

def discover(root):
    runs = []
    stage_dirs = set()
    for dp, dn, fn in os.walk(root):
        dn.sort(); fn.sort()
        for f in fn:
            p = os.path.join(dp, f)
            if '/kampagnen' in dp and f.endswith('.gz') and not re.search(r'(rawchat|chat|events|state)\.json\.gz$', f):
                try:
                    with gzip.open(p, 'rt') as g: first = g.readline()
                    if '"avereth-stage-2"' in first:
                        runs.append(('stage', p)); stage_dirs.add(dp)
                except Exception: pass
    for dp, dn, fn in os.walk(root):
        dn.sort(); fn.sort()
        if dp in stage_dirs: continue
        for f in fn:
            p = os.path.join(dp, f)
            if re.search(r'events[^/]*\.json(\.gz|\.xz)?$', f) and not f.endswith('.tsv'):
                runs.append(('export', p))
    return runs

# ------------------------------------------------------------------ classification
SERVICE_WORDS = [('lodging', r'\b(room|bed|night|lodging|loft|pallet|cot|stay)\b'), ('meal', r'\b(meal|supper|breakfast|stew|bread|porridge|ale|beer|eel|bacon|soup|kettle|food|dinner|lunch|tankard|mug|drink)\b'),
                 ('bath', r'\b(bath|tub)\b'), ('healing', r'\b(wound|heal|stitch|binding|salve|bandage|treat)\b'), ('travel', r'\b(ferr|cross|ford|passage|ride|cart|boat)\b'),
                 ('information', r'\b(information|word|rumou?r|directions?)\b'), ('training', r'\b(train|lesson|tutor|teach)\b')]

def classify_line(line):
    if not isinstance(line, dict): return 'other'
    p = line.get('profile') or {}
    if line.get('kind') == 'service':
        s = line.get('service') or ''
        if s in ('guild_registration',): return 'registration'
        if s in ('training',): return 'training'
        if s in ('lodging', 'meal', 'bath', 'healing', 'laundry'): return 'service:' + s
        return 'service:other'
    k = p.get('kind')
    if k == 'gear': return 'gear'
    if k == 'restore': return 'consumable:restore'
    if k == 'attack': return 'consumable:attack'
    if k == 'skill_source': return 'skill_source'
    w = (line.get('what') or '').lower()
    if re.search(r'\b(torch|rope|ration|oil|bedroll|waterskin|lantern|flint|taper|candle|arrow)', w): return 'supplies'
    for tag, rx in SERVICE_WORDS:
        if re.search(rx, w): return 'service:' + tag
    return 'goods:other'

def classify_why(why, delta):
    w = (why or '').lower()
    if 'registration' in w: return 'registration'
    if w.startswith('guild payout'): return 'quest:guild'
    if w.startswith('shared quest reward'): return 'quest:share_in' if delta > 0 else 'quest:share_out'
    if 'quest' in w and delta > 0: return 'quest:other'
    if w == 'loot' or w.startswith('loot'): return 'loot:coins'
    if w.startswith('sold') or ' sold ' in w: return 'sale'
    if delta > 0: return 'income:other'
    for tag, rx in SERVICE_WORDS:
        if re.search(rx, w): return 'service:' + tag
    if re.search(r'\b(f|e)-rank\b|gambeson|sword|armou?r|staff|shield|robe|dagger|bow', w): return 'gear'
    if re.search(r'potion|tonic|scroll|stone|primer|manual', w): return 'consumable_or_skill'
    if re.search(r'share|paid .* for', w): return 'payment:other'
    return 'expense:other'

LEVEL_RANK = [(1, 'F'), (15, 'E'), (30, 'D'), (45, 'C'), (60, 'B'), (75, 'A'), (90, 'S')]
def rank_of(level):
    r = 'F'
    for lo, x in LEVEL_RANK:
        if level >= lo: r = x
    return r

# ------------------------------------------------------------------ analysis of one campaign
def analyse(blocks, steps=None):
    res = {'class': None, 'city': None, 'seed': None, 'builds': [], 'start_gold': None}
    offers = {}
    gold = None; level = 1; xp_total = 0; minute0 = None; minute = None
    inputs = 0; local_inputs = 0
    t0 = None; t_last = None
    flows = collections.Counter(); flow_n = collections.Counter()
    xp_by = collections.Counter()
    levels = []; purchases = []; equips = []; loot = []; sales = []; fights = 0; foes = 0; deaths = 0; quests_done = 0
    timeline = []
    builds = collections.Counter()
    party = False
    qdefs = {}; quests = []
    for bi, b in enumerate(blocks):
        if b.get('build'): builds[b['build']] += 1
        evs = b['events']
        if b['user'] and any(e.get('t') == 'turn.begun' for e in evs):
            inputs += 1
        elif b['user'] and evs:
            local_inputs += 1
        if b.get('at'):
            t0 = t0 or b['at']; t_last = b['at']
        tx = [e['d'] for e in evs if e.get('t') == 'transaction.completed']
        for e in evs:
            t, d = e.get('t'), e.get('d') or {}
            if t == 'campaign.started':
                minute0 = minute = d.get('minute', 0)
                res['seed'] = d.get('seed'); res['city'] = d.get('location')
                for ent in d.get('entities') or []:
                    if ent.get('id') == 'pc': gold = (ent.get('sheet') or {}).get('gold'); res['start_gold'] = gold
            elif t == 'time.advanced' and minute is not None:
                minute += d.get('minutes') or 0
            elif t == 'creation.class_selected':
                res['class'] = d.get('class') or d.get('id')
            elif t == 'offer.created':
                o = d.get('offer') or {}
                if o.get('id'): offers[o['id']] = o
            elif t == 'party.member':
                party = True
            elif t == 'coin.changed' and d.get('id', 'pc') == 'pc':
                delta = d.get('delta')
                if delta is None and gold is not None and d.get('value') is not None: delta = d['value'] - gold
                if d.get('value') is not None: gold = d['value']
                elif gold is not None and delta is not None: gold += delta
                if not delta: continue
                cat = None
                # attribute purchases to their offer lines (same block)
                if delta < 0:
                    match = [x for x in tx if x.get('gold') == -delta and x.get('offer') in offers and x.get('to') != 'pc']
                    if match:
                        o = offers[match[0]['offer']]; lines = [l for l in o.get('lines') or [] if not match[0].get('lines') or l.get('id') in match[0]['lines']]
                        cats = [classify_line(l) for l in lines] or ['goods:other']
                        # split gold by line price where known
                        tot = sum((l.get('price_gold') or 0) for l in lines) or 0
                        for l, c in zip(lines, cats):
                            share = round(-delta * (l.get('price_gold') or 0) / tot) if tot else (-delta if len(lines) == 1 else 0)
                            flows[c] -= share; flow_n[c] += 1
                            purchases.append({'block': bi, 'input': inputs, 'minute': (minute or 0) - (minute0 or 0), 'cat': c, 'gold': share,
                                              'what': l.get('what'), 'quality': (l.get('profile') or {}).get('quality'), 'rank': (l.get('profile') or {}).get('rank'),
                                              'effects': [f.get('name') for f in ((l.get('profile') or {}).get('effects') or []) if isinstance(f, dict)],
                                              'seller_stock': o.get('stock'), 'src': l.get('src')})
                        cat = 'attributed'
                if delta > 0 and any(x.get('to') == 'pc' and x.get('offer') in offers and offers[x['offer']].get('bid') for x in tx):
                    cat = 'sale'
                if cat != 'attributed':
                    cat = cat or classify_why(d.get('why'), delta)
                    flows[cat] += delta; flow_n[cat] += 1
                    if cat == 'sale': sales.append({'block': bi, 'input': inputs, 'gold': delta, 'why': d.get('why')})
                    if delta < 0 and cat not in ('registration',):
                        purchases.append({'block': bi, 'input': inputs, 'minute': (minute or 0) - (minute0 or 0), 'cat': cat, 'gold': -delta, 'what': d.get('why')})
                timeline.append({'block': bi, 'input': inputs, 'minute': (minute or 0) - (minute0 or 0), 'gold': gold, 'xp': xp_total, 'level': level})
            elif t == 'xp.changed' and d.get('id', 'pc') == 'pc':
                amt = d.get('amount') or 0
                xp_total += amt
                reason = str(d.get('reason') or '')
                key = 'combat' if reason.startswith('Combat') else 'quest' if reason.startswith('Quest') else 'other'
                xp_by[key] += amt
            elif t == 'level.up' and d.get('id', 'pc') == 'pc':
                level = d.get('level', level + 1)
                levels.append({'level': level, 'block': bi, 'input': inputs, 'minute': (minute or 0) - (minute0 or 0),
                               'ms': (b['at'] - t0) if (b.get('at') and t0) else None, 'gold': gold})
            elif t == 'quest.created':
                q = d.get('quest') or {}
                if q.get('id'): qdefs[q['id']] = q
            elif t == 'quest.status' and d.get('to') == 'active' and d.get('id') in qdefs:
                qdefs[d['id']]['_taken_at_level'] = level; qdefs[d['id']]['_taken_input'] = inputs
            elif t == 'quest.status' and d.get('to') == 'completed':
                quests_done += 1
                q = qdefs.get(d.get('id')) or {}
                settle = ((q.get('settle') or {}).get(d.get('tier') or 'full') or {})
                quests.append({'id': d.get('id'), 'family': q.get('family'), 'qtype': q.get('qtype'), 'qlevel': q.get('level'), 'rank': q.get('rank'),
                               'pay': settle.get('pay_gold', q.get('payout_gold')), 'xp': settle.get('xp'), 'tier': d.get('tier'),
                               'pc_level_taken': q.get('_taken_at_level'), 'pc_level_done': level, 'inputs_taken': q.get('_taken_input'), 'input_done': inputs})
            elif t == 'encounter.ended':
                s = d.get('summary') or {}
                fights += 1; foes += len(s.get('defeated') or [])
                if s.get('pc_dead'): deaths += 1
            elif t == 'item.equipped' and d.get('id') == 'pc' and isinstance(d.get('item'), dict):
                it = d['item']; p = it.get('profile') or {}
                equips.append({'block': bi, 'input': inputs, 'slot': d.get('slot'), 'name': it.get('name'), 'quality': p.get('quality'), 'rank': p.get('rank'),
                               'atk': p.get('atk'), 'matk': p.get('matk'), 'def': p.get('def'), 'mdef': p.get('mdef'), 'origin': (p.get('origin') or {}).get('kind'),
                               'effects': [f.get('name') for f in (p.get('effects') or []) if isinstance(f, dict)]})
            elif t == 'object.created':
                o = d.get('object') or {}
                how = (o.get('source') or {}).get('how')
                if how in ('loot', 'special_reward') and (o.get('holder') or {}).get('entity') == 'pc':
                    loot.append({'block': bi, 'input': inputs, 'name': o.get('name'), 'qty': o.get('qty') or 1, 'value_gold': o.get('value_gold'), 'how': how, 'rank': o.get('rank')})
    if steps:
        res['step_ms_total'] = sum(s['ms'] or 0 for s in steps)
        res['stage_inputs'] = sum(1 for s in steps if s['inputs'])
        res['stage_steps'] = len(steps)
    res.update({
        'builds': sorted(builds), 'inputs': inputs, 'local_inputs': local_inputs, 'final_level': level, 'final_rank': rank_of(level),
        'xp_total': xp_total, 'xp_by': dict(xp_by), 'gold_end': gold, 'game_minutes': (minute - minute0) if minute is not None and minute0 is not None else None,
        'real_ms': (t_last - t0) if (t0 and t_last) else None, 'flows': dict(flows), 'flow_n': dict(flow_n), 'levels': levels,
        'purchases': purchases, 'sales': sales, 'equips': equips, 'loot': loot, 'fights': fights, 'foes': foes, 'deaths': deaths,
        'quests_done': quests_done, 'quests': quests, 'party': party, 'timeline': timeline,
        'loot_value': sum((x['value_gold'] or 0) * (x['qty'] or 1) for x in loot),
    })
    return res

# ------------------------------------------------------------------ main
def signature(blocks):
    return [h([e for e in b['events'] if e.get('t') not in ('turn.begun',)])[:10] for b in blocks]

def main():
    found = discover(ROOT)
    campaigns = []
    for kind, p in found:
        try:
            if kind == 'stage':
                head, blocks, steps = blocks_from_stage(p)
            else:
                data = load_json(p)
                if not isinstance(data, list): continue
                blocks, steps = blocks_from_export(data), None
                # real time from an ST chat beside the export, when the events agree
                d = os.path.dirname(p)
                for f in sorted(os.listdir(d)):
                    if f.endswith('.jsonl') and 'account' not in f and 'timing' not in f:
                        try:
                            cb = blocks_from_chat(st_jsonl(os.path.join(d, f)))
                            if signature(cb)[:len(blocks)] == signature(blocks)[:len(cb)] and len(cb) >= len(blocks):
                                blocks = cb[:len(blocks)] if len(cb) > len(blocks) else cb
                                break
                        except Exception: pass
        except Exception as ex:
            print('skip', p, ex, file=sys.stderr); continue
        start = next((e for b in blocks for e in b['events'] if e.get('t') == 'campaign.started'), None)
        if not start: continue
        campaigns.append({'path': os.path.relpath(p, ROOT), 'kind': kind, 'start': h(start), 'sig': signature(blocks), 'blocks': blocks, 'steps': steps})
    # prefix elimination: a campaign whose block signature is a prefix of a longer one with the same start is dropped
    keep = []
    for c in campaigns:
        dominated = None
        for o in campaigns:
            if o is c or o['start'] != c['start']: continue
            if len(o['sig']) > len(c['sig']) and o['sig'][:len(c['sig'])] == c['sig']: dominated = o; break
            if len(o['sig']) == len(c['sig']) and o['sig'] == c['sig'] and (o['kind'] == 'stage') > (c['kind'] == 'stage'): dominated = o; break
            if len(o['sig']) == len(c['sig']) and o['sig'] == c['sig'] and o['kind'] == c['kind'] and o['path'] < c['path']: dominated = o; break
        c['prefix_of'] = dominated['path'] if dominated else None
        if not dominated: keep.append(c)
    # divergent continuations of the same start: count shared prefix only once (shared_blocks)
    by_start = collections.defaultdict(list)
    for c in keep: by_start[c['start']].append(c)
    rows = []
    for c in campaigns:
        r = {'path': c['path'], 'kind': c['kind'], 'blocks': len(c['blocks']), 'prefix_of': c['prefix_of']}
        if c['prefix_of'] is None:
            sib = [o for o in by_start[c['start']] if o is not c]
            shared = 0
            for o in sib:
                n = 0
                while n < min(len(o['sig']), len(c['sig'])) and o['sig'][n] == c['sig'][n]: n += 1
                if o['path'] < c['path']: shared = max(shared, n)
            r['shared_with_earlier_branch'] = shared
            r.update(analyse(c['blocks'], c['steps']))
        rows.append(r)
    os.makedirs(OUT, exist_ok=True)
    with open(os.path.join(OUT, 'runs.json'), 'w') as f:
        json.dump(rows, f, ensure_ascii=False, indent=1)
    kept = [r for r in rows if r['prefix_of'] is None]
    print(f'{len(campaigns)} recordings, {len(kept)} distinct campaigns, {len(campaigns) - len(kept)} prefixes/duplicates')

if __name__ == '__main__':
    main()
