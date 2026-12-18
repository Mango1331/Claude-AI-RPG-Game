#!/usr/bin/env python3
"""Historische Kämpfe – automatischer Extraktor für das Tactical Simulation & Balance Lab.

Liest aufgezeichnete Spielverläufe (persönliche Usertests, KI-geführte Naturtests,
archivierte Batch-Läufe) und schreibt je beendeter oder offener Begegnung eine kompakte
Zeile nach daten/historische_kaempfe.jsonl. Nur Lesen; keine Originaldatei wird verändert.

Quellen
  tree       testrun_10b/** im aktuellen Checkout (Eventexporte, ST-Chats, avereth-stage-2,
             ZIP-Quellarchive). Abgeleitete Dateien (evaluation/summary/inputs/state) werden
             übersprungen, ausser es gibt für den Lauf keine Rohdaten (Batch 22: summary-only).
  a4b83ba0   Archivstand der Testarchitektur 1: tests/replay/corpus/b16–b19 (Batch-Korpus,
             echte Batch-Läufe). Der Modern-Korpus (messages.json.gz) ist ein ungeordneter
             Nachrichtenpool aus Präfixen vorhandener Usertests und wird nicht gelesen.
  cedc7aef   Git-Historie der Dokumentationskonsolidierung (entfernt.tsv): Eventexporte
             der OpenRouter-Serien 24.11./27.11./28.11., Vollarchive der .282-Naturserie,
             Batch-Chats vom 03.11. und Chats von Läufen ohne erhaltenen Eventexport.

Aufruf (aus dem Repo-Wurzelverzeichnis):
  python3 -I recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/werkzeuge/historische_kaempfe.py \
      [--repo .] [--no-git] [--stats]

Ausgabe: daten/historische_kaempfe.jsonl (eine Zeile je Begegnung, dedupliziert) und
daten/historische_kaempfe_quellen.json (Quellen, Skips, Duplikate). --stats druckt Aggregate.
"""
import argparse, gzip, io, json, lzma, os, re, subprocess, sys, tarfile, zipfile
from collections import Counter, OrderedDict, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
VALID = Counter()
LAB = os.path.dirname(HERE)
OUT = os.path.join(LAB, 'daten', 'historische_kaempfe.jsonl')
OUT_SRC = os.path.join(LAB, 'daten', 'historische_kaempfe_quellen.json')
ARCHIVE_COMMIT = 'a4b83ba0'
HISTORY_COMMIT = 'cedc7aef'

SKIP_DIRS = {'technik', 'technische_vorlaeufe', 'diag', 'auswertung', 'messung', 'fixtures', 'prototypen',
             'screens', 'ledger', 'raw', 'st-log', 'st-log-parts', 'spielerzeiten', 'claude_gegenreview',
             'werkzeuge', 'tools', 'cfg', 'pending', 'wiederaufnahmen'}
SKIP_EXT = ('.md', '.png', '.jpg', '.txt', '.log', '.bin', '.py', '.mjs', '.js', '.sh', '.tsv', '.patch',
            '.sha256', '.csv', '.html', '.pdf')
DERIVED_NAME = re.compile(r'(evaluation|summary|eval|inputs|state|verify|replay|trade|board|result|kennzahlen|'
                          r'fallreplay|messwerte|gegenprobe|reload-welten|digest|calls|timing)', re.I)
NAME_SKIP = re.compile(r'(st[-_]log|serverlog|server\.|\.log\.|provider|completions|player\.jsonl|requests|actions\.jsonl|'
                       r'transport|journal|account|budget|affordances|tactics|mechanics|domain|feedback|rawchat_unused)', re.I)
POTION_NAME = re.compile(r'potion|draught|tonic|elixir|salve|philter|tincture', re.I)
AREA_SKILL = re.compile(r'wave|fan_of|cleave|sweep|whirl|nova|volley|storm', re.I)


# ----------------------------------------------------------------------------- Laden
def decompress(b):
    if b[:2] == b'\x1f\x8b':
        return gzip.decompress(b)
    if b[:6] == b'\xfd7zXZ\x00':
        return lzma.decompress(b)
    return b


def parse_json_any(b):
    t = b.decode('utf-8', 'replace')
    try:
        return json.loads(t)
    except Exception:
        out = []
        for line in t.splitlines():
            line = line.strip()
            if not line:
                continue
            try:
                out.append(json.loads(line))
            except Exception:
                out.append({'__bad__': True})
        return out


def st_messages(lst):
    """ST-Chat (Liste von Nachrichten) -> normalisierte Nachrichten."""
    msgs = []
    for m in lst:
        if not isinstance(m, dict) or 'chat_metadata' in m or m.get('__bad__'):
            continue
        ex = m.get('extra') if isinstance(m.get('extra'), dict) else {}
        av = ex.get('avereth') if isinstance(ex.get('avereth'), dict) else {}
        msgs.append({'build': av.get('build'), 'route': av.get('route'), 'user': bool(m.get('is_user')),
                     'mes': (m.get('mes') or '')[:160] if m.get('is_user') else None,
                     'events': [e for e in (av.get('events') or []) if isinstance(e, dict) and 't' in e]})
    return msgs


def to_streams(obj, name):
    """Erkennt das Containerformat. Rückgabe (kind, [stream]) oder (skipgrund, None)."""
    if isinstance(obj, list) and obj and all(isinstance(x, list) for x in obj[:5]):
        msgs = [{'build': None, 'route': None, 'user': False, 'mes': None,
                 'events': [e for e in m if isinstance(e, dict) and 't' in e]} for m in obj if isinstance(m, list)]
        return 'eventexport_listen', [{'msgs': msgs}]
    if isinstance(obj, list) and obj:
        first = next((x for x in obj if isinstance(x, dict)), None)
        if first is None:
            return 'unbekannt', None
        if isinstance(first.get('record'), dict) and 'message' in first:
            msgs = [{'build': (m.get('record') or {}).get('build'), 'route': (m.get('record') or {}).get('route'),
                     'user': False, 'mes': None,
                     'events': [e for e in ((m.get('record') or {}).get('events') or []) if isinstance(e, dict) and 't' in e]}
                    for m in obj if isinstance(m, dict)]
            return 'eventexport_records', [{'msgs': msgs}]
        if 'events' in first and ('build' in first or 'i' in first):
            msgs = [{'build': m.get('build'), 'route': None, 'user': bool(m.get('user')), 'mes': None,
                     'events': [e for e in (m.get('events') or []) if isinstance(e, dict) and 't' in e]}
                    for m in obj if isinstance(m, dict)]
            return 'eventexport', [{'msgs': msgs}]
        if first.get('type') == 'start' and first.get('format', '').startswith('avereth-stage'):
            return 'stage2', [stage2(obj)]
        if 'chat_metadata' in first or 'mes' in first or 'extra' in first:
            return 'stchat', [{'msgs': st_messages(obj)}]
        if 't' in first and 'd' in first:
            msgs, cur = [], None
            for e in obj:
                if not isinstance(e, dict) or 't' not in e:
                    continue
                if e['t'] == 'turn.begun' or cur is None:
                    cur = {'build': None, 'route': None, 'user': False, 'mes': None, 'events': []}
                    msgs.append(cur)
                cur['events'].append(e)
            return 'eventliste', [{'msgs': msgs}]
        return 'abgeleitet/unbekannt', None
    if isinstance(obj, dict):
        if str(obj.get('format', '')).startswith('avereth-replay-corpus') and isinstance(obj.get('chat'), list):
            return 'replaykorpus', [{'msgs': st_messages(obj['chat'])}]
        if isinstance(obj.get('encounters'), list) and isinstance(obj.get('turns'), list):
            return 'evaluation', None
        return 'abgeleitet/unbekannt', None
    return 'unbekannt', None


def stage2(lines):
    head = lines[0]
    op = head.get('opening')
    chat = list(op) if isinstance(op, list) else [None] * int(op or 0)
    for st in lines[1:]:
        if not isinstance(st, dict):
            continue
        p = st.get('patch')
        if isinstance(p, dict) and 'from' in p:
            f = int(p['from'])
            if f > len(chat):
                chat += [None] * (f - len(chat))
            chat = chat[:f] + list(p.get('tail') or [])
    msgs = st_messages([m for m in chat if isinstance(m, dict)])
    camp = head.get('campaign') or {}
    return {'msgs': msgs, 'seed': camp.get('seed'), 'campaign_id': camp.get('id'),
            'build_hint': (head.get('versions') or {}).get('engine'), 'commit': head.get('commit')}


# ----------------------------------------------------------------------------- Metadaten
def build_num(b):
    if not b:
        return None
    m = re.search(r'(\d+)\s*$', str(b))
    return int(m.group(1)) if m else None


def era_of(n):
    if n is None:
        return 'unbekannt'
    if n < 277:
        return 'pre277'
    if n <= 281:
        return '277-281'
    if n <= 302:
        return '282-302'
    if n <= 308:
        return '303-308'
    return '309+'


def run_folder(rel):
    parts = rel.split('/')
    if parts[0] == 'testrun_10b':
        parts = parts[1:]
    if parts and parts[0] == 'archiv' and len(parts) > 1:
        return 'archiv/' + parts[1]
    return parts[0] if parts else rel


def player_type(run):
    r = run.replace('archiv/', '')
    if r.startswith('user07-camp-openrouter'):
        return 'openrouter'
    if r.startswith('user'):
        return 'user'
    if r.startswith('codex-204') or 'naturtest-307k' in r or 'ui-naturtest' in r:
        return 'agent'
    if r.startswith('openrouter'):
        return 'openrouter'
    if r.startswith('batch') or r.startswith('korpus/'):
        return 'batch'
    return 'unbekannt'


KNOWN_BUILDS = {'openrouter-20261216-ui-naturtest': 298, 'openrouter-20261218-naturtest-307k': 307}


def folder_build(run):
    if run in KNOWN_BUILDS:
        return KNOWN_BUILDS[run]
    m = re.search(r'-(\d{3})k?(?:$|[-/])', run)
    return int(m.group(1)) if m else None


# ----------------------------------------------------------------------------- Kampfauswertung
class Enc:
    __slots__ = ('id', 'states', 'records', 'rec_sig', 'summary', 'start_mi', 'end_mi', 'ctx', 'build',
                 'route', 'combatants', 'started_info', 'consumed', 'logs', 'trigger_input', 'rest_after')

    def __init__(self, eid):
        self.id = eid; self.states = []; self.records = []; self.rec_sig = set(); self.summary = None
        self.start_mi = None; self.end_mi = None; self.ctx = None; self.build = None; self.route = None
        self.combatants = OrderedDict(); self.started_info = None; self.consumed = []; self.logs = []
        self.trigger_input = None; self.rest_after = False


def rsig(r):
    st = tuple((s.get('target'), s.get('final'), s.get('hp_after')) for s in (r.get('strikes') or []) if isinstance(s, dict))
    return (r.get('round'), r.get('actor'), r.get('kind'), r.get('target'), r.get('skill') or r.get('skill_name'),
            st, json.dumps(r.get('escape'), sort_keys=True), json.dumps(r.get('restore'), sort_keys=True))


def is_potion(obj):
    if not isinstance(obj, dict):
        return False
    prof = obj.get('profile') if isinstance(obj.get('profile'), dict) else {}
    if prof.get('kind') == 'restore' or str(prof.get('effect', '')).startswith('restore'):
        return True
    return obj.get('use') == 'consumable' and bool(POTION_NAME.search(obj.get('name') or ''))


def gear_desc(item):
    if item is None:
        return None
    if isinstance(item, str):
        return item
    if isinstance(item, dict):
        prof = item.get('profile') if isinstance(item.get('profile'), dict) else {}
        d = {'name': item.get('name') or item.get('id') or item.get('object')}
        for k in ('rank', 'quality'):
            v = item.get(k) or prof.get(k)
            if v:
                d[k] = v
        for k in ('atk', 'matk', 'def', 'mdef'):
            v = item.get(k, prof.get(k))
            if v:
                d[k] = v
        eff = item.get('passive') or prof.get('passive') or item.get('effects') or prof.get('effects') or prof.get('special')
        if eff:
            d['effekt'] = eff if isinstance(eff, str) else json.dumps(eff, ensure_ascii=False)[:120]
        return d
    return str(item)[:60]


def extract_stream(stream, meta, skips):
    msgs = stream['msgs']
    st = {'seed': stream.get('seed'), 'cid': stream.get('campaign_id'), 'cls': None, 'level': None,
          'rank': None, 'equip': {}, 'potions': {}, 'objs': {}, 'slots': {}, 'anchor': {}, 'res': {}, 'party': set(),
          'dungeon_floor': None}
    encs = OrderedDict()
    open_enc = None
    rest_mi = []
    last_user = None
    for mi, msg in enumerate(msgs):
        if msg.get('user') and msg.get('mes'):
            last_user = msg['mes']
        referenced, outcomes = [], []
        for e in msg['events']:
            t, d = e.get('t'), e.get('d') if isinstance(e.get('d'), dict) else {}
            try:
                if t == 'campaign.started':
                    if d.get('seed') is not None:
                        st['seed'] = d.get('seed')
                    for ent in d.get('entities') or []:
                        if isinstance(ent, dict) and ent.get('id') == 'pc':
                            sh = ent.get('sheet') or {}
                            st['level'] = sh.get('level') or st['level']
                            st['cls'] = sh.get('class') or st['cls']
                            for k, v in (sh.get('equipment') or {}).items():
                                st['equip'][k] = gear_desc(v)
                elif t == 'creation.class_selected':
                    st['cls'] = d.get('class') or st['cls']
                elif t == 'creation.completed':
                    for k, v in (d.get('equip') or {}).items():
                        st['equip'][k] = gear_desc(v)
                elif t == 'level.up' and d.get('id') == 'pc':
                    st['level'] = d.get('level') or st['level']; st['rank'] = d.get('rank') or st['rank']
                elif t == 'item.equipped' and d.get('id') == 'pc':
                    st['equip'][d.get('slot') or '?'] = gear_desc(d.get('item'))
                elif t == 'object.created':
                    o = d.get('object') or {}
                    if is_potion(o):
                        prof = o.get('profile') or {}
                        st['objs'][o.get('id')] = {'name': o.get('name'), 'res': prof.get('resource'),
                                                    'amt': prof.get('amount'), 'qty': o.get('qty') or 1}
                        if (o.get('holder') or {}).get('entity') == 'pc':
                            st['potions'][o.get('id')] = st['objs'][o.get('id')]
                elif t == 'object.added':
                    if d.get('id') in st['potions'] and isinstance(d.get('qty'), (int, float)):
                        st['potions'][d['id']]['qty'] = (st['potions'][d['id']].get('qty') or 0) + d['qty']
                elif t == 'object.consumed':
                    oid = d.get('id')
                    if oid in st['potions']:
                        q = st['potions'][oid].get('qty') or 1
                        if q > 1:
                            st['potions'][oid]['qty'] = q - 1
                        else:
                            st['potions'].pop(oid, None)
                        if open_enc:
                            encs[open_enc].consumed.append(oid)
                elif t == 'object.moved':
                    to = d.get('to') or {}
                    oid = d.get('id')
                    if to.get('entity') == 'pc' and oid in st['objs']:
                        st['potions'][oid] = st['objs'][oid]
                    elif oid in st['potions'] and to.get('entity') != 'pc':
                        st['potions'].pop(oid, None)
                elif t == 'dungeon.slot':
                    for ent in ((d.get('set') or {}).get('entities') or []):
                        st['slots'][ent] = {'dungeon': d.get('id'), 'floor': d.get('floor'), 'slot': d.get('slot')}
                elif t in ('entity.updated', 'entity.created'):
                    ent = d.get('entity') if isinstance(d.get('entity'), dict) else d
                    prof = ((d.get('set') or {}).get('profile') or (ent.get('profile') if isinstance(ent, dict) else None) or {})
                    if isinstance(prof, dict) and prof.get('anchor'):
                        st['anchor'][d.get('id') or ent.get('id')] = prof.get('anchor')
                elif t == 'resource.changed' and d.get('id') == 'pc':
                    st['res'][d.get('resource')] = d.get('value')
                    if d.get('why') in ('rest', 'sleep'):
                        rest_mi.append(mi)
                elif t in ('encounter.started', 'encounter.updated'):
                    enc = d.get('encounter') or {}
                    eid = enc.get('id')
                    if not eid:
                        continue
                    E = encs.get(eid)
                    if E is None:
                        E = encs[eid] = Enc(eid)
                        E.start_mi = mi; E.build = msg.get('build'); E.route = msg.get('route')
                        E.trigger_input = last_user
                        E.ctx = {'level': st['level'], 'cls': st['cls'], 'rank': st['rank'],
                                 'equip': dict(st['equip']), 'potions': list(st['potions'].values()),
                                 'res_before': dict(st['res']), 'seed': st['seed'], 'cid': st['cid']}
                    E.states.append(enc)
                    for cid, c in (enc.get('combatants') or {}).items():
                        if isinstance(c, dict) and cid not in E.combatants:
                            E.combatants[cid] = c
                    if isinstance(enc.get('log'), list):
                        E.logs.append(enc['log'])
                    open_enc = eid
                    referenced.append(eid)
                elif t == 'encounter.ended':
                    eid = d.get('id')
                    if not eid:
                        continue
                    E = encs.get(eid)
                    if E is None:
                        E = encs[eid] = Enc(eid); E.start_mi = mi; E.build = msg.get('build')
                        E.ctx = {'level': st['level'], 'cls': st['cls'], 'rank': st['rank'], 'equip': dict(st['equip']),
                                 'potions': list(st['potions'].values()), 'res_before': dict(st['res']),
                                 'seed': st['seed'], 'cid': st['cid']}
                    E.summary = d.get('summary') or {}
                    E.end_mi = mi
                    referenced.append(eid)
                    if open_enc == eid:
                        open_enc = None
                elif t == 'outcome.recorded':
                    oc = d.get('outcome') or {}
                    if oc.get('kind') == 'combat':
                        outcomes.append(oc)
            except Exception:
                skips['event_fehler'] += 1
        if outcomes:
            cands = list(OrderedDict.fromkeys(referenced)) or ([open_enc] if open_enc else [])
            for oc in outcomes:
                for r in oc.get('records') or []:
                    if not isinstance(r, dict):
                        continue
                    tgt = cands[-1] if cands else None
                    if len(cands) > 1:
                        ids = {r.get('actor'), r.get('target')} - {'pc', None}
                        for c in cands:
                            if ids & set(encs[c].combatants):
                                tgt = c; break
                    if tgt is None:
                        skips['records_ohne_begegnung'] += 1
                        continue
                    E = encs[tgt]
                    for sx in r.get('strikes') or []:
                        if isinstance(sx, dict) and sx.get('target') == 'pc' and isinstance(sx.get('hp_after'), (int, float)):
                            st['res']['hp'] = sx['hp_after']
                    if r.get('actor') == 'pc':
                        for key in ('cost', 'restore'):
                            cx = r.get(key)
                            if isinstance(cx, dict) and isinstance(cx.get('after'), (int, float)) and cx.get('resource'):
                                st['res'][cx['resource']] = cx['after']
                    s = rsig(r)
                    if s not in E.rec_sig:
                        E.rec_sig.add(s); E.records.append(r)
                if oc.get('started') and cands:
                    encs[cands[-1]].started_info = encs[cands[-1]].started_info or oc.get('started')
    rows = []
    for E in encs.values():
        try:
            # Records aus Kampflog ergänzen (falls Outcome-Records fehlen)
            for lg in E.logs:
                for r in lg:
                    if isinstance(r, dict):
                        s = rsig(r)
                        if s not in E.rec_sig:
                            E.rec_sig.add(s); E.records.append(r)
            E.records.sort(key=lambda r: (r.get('round') if isinstance(r.get('round'), (int, float)) else 0))
            if E.end_mi is not None and any(E.end_mi < x <= E.end_mi + 4 for x in rest_mi):
                E.rest_after = True
            rows.append(build_row(E, st, meta, stream))
        except Exception as ex:
            skips['begegnung_fehler'] += 1
            skips.setdefault('_fehlerbeispiele', [])
            if len(skips['_fehlerbeispiele']) < 3:
                skips['_fehlerbeispiele'].append(f'{E.id}: {type(ex).__name__}: {ex}')
    return rows


def pct(v, m):
    return round(100.0 * v / m, 1) if (isinstance(v, (int, float)) and isinstance(m, (int, float)) and m) else None


def classify_pc(r):
    k = r.get('kind')
    if k == 'flee' or (k in ('move', 'retreat') and (r.get('fleeing') or 'escape' in r)):
        return 'flee'
    if k in ('attack', 'close_and_attack'):
        return 'attack'
    if k == 'skill':
        return 'skill'
    if k == 'item':
        return 'item'
    if k in ('move', 'sprint', 'sidestep', 'retreat', 'cover'):
        return 'move'
    if k == 'hold':
        return 'hold'
    return k or '?'


def build_row(E, st, meta, stream):
    first = E.states[0] if E.states else {}
    last = E.states[-1] if E.states else {}
    comb = E.combatants
    pc = comb.get('pc') or {}
    pfx = pc.get('fixed') or {}
    pcur0 = pc.get('current') or {}
    ctx = E.ctx or {}
    max_hp = pfx.get('max_hp')
    recs = E.records
    # --- Start-HP
    hp_start, hp_src = None, None
    trial = (first.get('pp') or {}).get('trial') if isinstance(first.get('pp'), dict) else None
    trial_pct = trial.get('start') if isinstance(trial, dict) and isinstance(trial.get('start'), (int, float)) else None
    r_state = first.get('round') if isinstance(first.get('round'), (int, float)) else 2
    first_hit = None
    for r in recs:
        hit = next((s for s in r.get('strikes') or [] if isinstance(s, dict) and s.get('target') == 'pc'
                    and isinstance(s.get('hp_before'), (int, float))), None)
        if hit is not None:
            first_hit = (r.get('round') or 0, hit['hp_before']); break
    pre = (ctx.get('res_before') or {}).get('hp')
    # Validiert gegen trial.start (siehe Quellenbericht): hp_before des ersten Treffers und der aus
    # Ereignissen fortgeschriebene Vorwert stimmen immer; der Zustand im encounter.started stimmt nur ohne Treffer.
    cand = []
    if first_hit:
        cand.append((first_hit[1], 'erster_treffer'))
    if isinstance(pre, (int, float)):
        cand.append((pre, 'vorher_bekannt'))
    if isinstance(pcur0.get('hp'), (int, float)):
        cand.append((pcur0['hp'], 'zustand_ohne_treffer' if first_hit is None else 'zustand_nach_treffern'))
    if trial_pct is not None and max_hp:
        # trial.start ist ein abgerundeter Prozentwert der Start-HP
        ok = [c for c in cand if int(100 * c[0] / max_hp) == int(trial_pct)]
        for c in cand:
            VALID[c[1] + ('_passt_trial' if c in ok else '_widerspricht_trial')] += 1
        hp_start, hp_src = (ok[0][0], ok[0][1] + '+trial') if ok else (round(trial_pct * max_hp / 100.0), 'trial_pct')
    elif cand:
        hp_start, hp_src = cand[0]
    # --- Ressourcen zu Beginn
    res_start = {}
    for r in recs:
        c = r.get('cost') if r.get('actor') == 'pc' else None
        if isinstance(c, dict) and c.get('resource') not in res_start and isinstance(c.get('before'), (int, float)):
            res_start[c.get('resource')] = c['before']
    for k in ('mp', 'sta'):
        if k not in res_start and isinstance(pcur0.get(k), (int, float)):
            res_start[k] = pcur0[k]
    # --- HP-Verlauf und PC-Aktionen
    hp = hp_start
    hp_min = hp_start
    timeline = []
    for i, r in enumerate(recs):
        for s in r.get('strikes') or []:
            if isinstance(s, dict) and s.get('target') == 'pc' and isinstance(s.get('hp_after'), (int, float)):
                hp = s['hp_after']; timeline.append((i, hp, r.get('round')))
        rs = r.get('restore')
        if r.get('actor') == 'pc' and isinstance(rs, dict) and rs.get('resource') == 'hp' and isinstance(rs.get('after'), (int, float)):
            hp = rs['after']; timeline.append((i, hp, r.get('round')))
        if hp is not None and (hp_min is None or hp < hp_min):
            hp_min = hp
    lcur = ((last.get('combatants') or {}).get('pc') or {}).get('current') or {}
    hp_end = hp
    if E.summary is not None and (E.summary.get('pc_dead')):
        hp_end = 0
    elif isinstance(lcur.get('hp'), (int, float)) and E.summary is None:
        hp_end = lcur['hp'] if hp_end is None else hp_end
    if hp_end is not None and (hp_min is None or hp_end < hp_min):
        hp_min = hp_end
    acts = Counter(); skills = Counter(); spent = Counter(); area = 0; flee_try = 0; flee_ok = 0
    items_used = []; flee_ch = []; dmg_dealt = 0; dmg_taken = 0; pc_hits_on = Counter()
    for r in recs:
        a = r.get('actor')
        for s in r.get('strikes') or []:
            if not isinstance(s, dict) or not isinstance(s.get('final'), (int, float)):
                continue
            if s.get('target') == 'pc':
                dmg_taken += s['final']
            elif a == 'pc':
                dmg_dealt += s['final']; pc_hits_on[s.get('target')] += 1
        if a != 'pc':
            continue
        c = classify_pc(r); acts[c] += 1
        if c in ('attack', 'skill'):
            skills[r.get('skill') or ('name:' + str(r.get('skill_name')))] += 1
        if c == 'attack' and (r.get('area_band') or len(r.get('strikes') or []) > 1):
            area += 1
        if c == 'flee':
            flee_try += 1
            esc = r.get('escape') if isinstance(r.get('escape'), dict) else {}
            flee_ch.append(esc.get('chance'))
            if r.get('escaped') or esc.get('ok'):
                flee_ok += 1
        if c == 'item':
            rs = r.get('restore') or {}
            items_used.append({'item': r.get('item_name') or r.get('item'), 'res': rs.get('resource'),
                               'amt': rs.get('amount'), 'round': r.get('round')})
        cst = r.get('cost')
        if isinstance(cst, dict) and isinstance(cst.get('amount'), (int, float)):
            spent[cst.get('resource')] += cst['amount']
    # --- Erster Zug nach <=30 % HP
    low = None
    if max_hp and hp_start is not None:
        idx = None
        if hp_start <= 0.30 * max_hp:
            idx = -1; low_hp = hp_start; low_round = 0
        else:
            for i, h, rnd in timeline:
                if h <= 0.30 * max_hp:
                    idx, low_hp, low_round = i, h, rnd; break
        if idx is not None:
            nxt = next((r for r in recs[idx + 1:] if r.get('actor') == 'pc'), None)
            low = {'round': low_round, 'hp': low_hp, 'hp_pct': pct(low_hp, max_hp),
                   'next': classify_pc(nxt) if nxt else ('tot' if hp_end == 0 else 'keine'),
                   'next_skill': (nxt.get('skill') or nxt.get('item_name') or nxt.get('skill_name')) if nxt else None,
                   'next_round': nxt.get('round') if nxt else None}
    # --- Gegner und Verbündete
    foes, allies = [], []
    for cid, c in comb.items():
        if cid == 'pc':
            continue
        fx = c.get('fixed') or {}
        side = c.get('side')
        ent = {'id': cid, 'name': c.get('name'), 'model': c.get('model'),
               'kind': fx.get('body_plan') or fx.get('class') or c.get('label') or c.get('name'),
               'anchor': fx.get('anchor') or st['anchor'].get(cid), 'lvl': fx.get('level'), 'type': fx.get('type'),
               'rank': fx.get('rank'), 'hp': fx.get('max_hp'), 'atk': fx.get('atk'), 'matk': fx.get('matk'),
               'def': fx.get('def'), 'temper': fx.get('temperament'), 'sapient': fx.get('sapient')}
        (allies if side in ('ally', 'party', 'pc') else foes).append(ent)
    groups = Counter((f['kind'], f['anchor'], f['lvl'], f['type'], f['model']) for f in foes)
    foe_groups = [{'kind': k[0], 'anchor': k[1], 'lvl': k[2], 'type': k[3], 'model': k[4], 'n': n}
                  for k, n in groups.items()]
    foe_lv = [f['lvl'] for f in foes if isinstance(f['lvl'], (int, float))]
    pc_lvl = pfx.get('level') or ctx.get('level')
    types = sorted({f['type'] for f in foes if f['type']})
    ftype = 'boss' if 'boss' in types else ('elite' if 'elite' in types else ('normal' if types else None))
    # Gegneraktionen
    foe_ids = {f['id'] for f in foes}
    foe_kinds = Counter(); foe_skillnames = Counter(); per_round = Counter(); foe_items = 0
    for r in recs:
        a = r.get('actor')
        if a in foe_ids:
            foe_kinds[r.get('kind')] += 1
            if r.get('kind') in ('attack', 'close_and_attack'):
                per_round[(a, r.get('round'))] += 1
                if r.get('skill'):
                    foe_skillnames[r.get('skill')] += 1
            if r.get('kind') == 'item':
                foe_items += 1
    ally_acts = sum(1 for r in recs if r.get('actor') in {x['id'] for x in allies})
    # Dungeon-Kontext
    dctx = None
    for f in foes:
        sl = st['slots'].get(f['id'])
        if sl:
            dctx = dict(sl); break
    if dctx is None:
        for f in foes:
            m = re.match(r'mon\.([a-z0-9_]+?)_c(\d+)_l(\d+)_e(\d+)', f['id'])
            if m:
                dctx = {'dungeon': 'loc.' + m.group(1), 'floor': int(m.group(3)), 'slot': 'e' + m.group(4)}; break
    # Startlage
    bands = Counter(); seen = set()
    for r in recs:
        a = r.get('actor')
        if a in foe_ids and a not in seen:
            seen.add(a)
            ch = r.get('change')
            if r.get('kind') in ('move', 'sprint') and isinstance(ch, str) and '->' in ch:
                bands[ch.split('->')[0].strip()] += 1
            else:
                b = ((first.get('combatants') or {}).get(a) or {}).get('current', {}).get('band') if first else None
                bands[b or r.get('band') or '?'] += 1
    for f in foes:
        if f['id'] not in seen:
            b = ((first.get('combatants') or {}).get(f['id']) or {}).get('current', {}).get('band') if first else None
            bands[b or '?'] += 1
    first_actor = None
    if recs:
        a0 = recs[0].get('actor')
        first_actor = 'pc' if a0 == 'pc' else ('foe' if a0 in foe_ids else 'ally')
    # Ergebnis
    S = E.summary
    if S is None:
        outcome = 'unbeendet'
    elif S.get('pc_dead'):
        outcome = 'pc_tod'
    elif S.get('pc_escaped') or 'pc' in (S.get('escaped') or []):
        outcome = 'pc_flucht'
    elif S.get('surrendered') or S.get('negotiated') or S.get('surrender'):
        outcome = 'verhandelt'
    else:
        dfd = set(S.get('defeated') or []); esc = set(S.get('escaped') or [])
        if foe_ids and foe_ids <= dfd:
            outcome = 'sieg'
        elif dfd and (dfd | esc) >= foe_ids:
            outcome = 'sieg_teilflucht'
        elif esc and not dfd:
            outcome = 'gegner_geflohen'
        elif dfd:
            outcome = 'sieg'  # Gegnerliste kann Nachzügler enthalten, die nie kämpften
        else:
            outcome = 'ohne_entscheidung'
    rounds = max([r.get('round') for r in recs if isinstance(r.get('round'), (int, float))] or [0])
    bnum = build_num(E.build) or build_num(stream.get('build_hint')) or meta.get('folder_build')
    potions_start = ctx.get('potions') or []
    row = OrderedDict()
    row['run'] = meta['run']; row['datei'] = meta['file']; row['herkunft'] = meta['origin']
    row['spieler'] = meta['player']; row['format'] = meta['format']
    row['build'] = bnum; row['era'] = era_of(bnum)
    row['seed'] = ctx.get('seed') if ctx.get('seed') is not None else stream.get('seed')
    if ctx.get('cid') or stream.get('campaign_id'):
        row['kampagne'] = ctx.get('cid') or stream.get('campaign_id')
    row['enc'] = E.id
    row['turn'] = (first.get('started') or {}).get('turn') if isinstance(first.get('started'), dict) else None
    row['pc'] = {'klasse': pfx.get('class') or ctx.get('cls'), 'lvl': pc_lvl, 'rang': pfx.get('rank') or ctx.get('rank'),
                 'max_hp': max_hp, 'max_mp': pfx.get('max_mp'), 'max_sta': pfx.get('max_sta'),
                 'atk': pfx.get('atk'), 'matk': pfx.get('matk'), 'def': pfx.get('def'), 'mdef': pfx.get('mdef'),
                 'init': pfx.get('init'), 'waffe': pfx.get('weapon_family'),
                 'skills': sorted((pfx.get('actions') or {}).keys()) if isinstance(pfx.get('actions'), dict) else None}
    if pfx.get('passive'):
        row['pc']['passiv'] = json.dumps(pfx.get('passive'), ensure_ascii=False)[:120]
    row['ausruestung'] = ctx.get('equip') or None
    row['gegner'] = foe_groups
    row['gegner_n'] = len(foes); row['gegner_typ'] = ftype
    row['gegner_lvl_max'] = max(foe_lv) if foe_lv else None
    row['lvl_diff_max'] = (max(foe_lv) - pc_lvl) if (foe_lv and isinstance(pc_lvl, (int, float))) else None
    row['gegner_hp_summe'] = sum(f['hp'] for f in foes if isinstance(f['hp'], (int, float))) or None
    row['verbuendete'] = [{'name': a['name'], 'kind': a['kind'], 'lvl': a['lvl']} for a in allies] or None
    row['dungeon'] = dctx
    row['start'] = {'baender': dict(bands) or None, 'hinterhalt': first.get('ambush') if first else None,
                    'first_strike': first.get('first_strike') if first and 'first_strike' in first else None,
                    'erster': first_actor, 'positionslinie': isinstance(first.get('line'), dict) and 'x' in first['line'] if first else None, 'reihenfolge_pc_pos': (first.get('order') or []).index('pc') if 'pc' in (first.get('order') or []) else None}
    if first and first.get('ambush_reason'):
        row['start']['hinterhalt_grund'] = str(first['ambush_reason'])[:90]
    row['runden'] = rounds; row['ergebnis'] = outcome
    row['xp'] = (S or {}).get('xp_awarded')
    row['hp'] = {'start': hp_start, 'quelle': hp_src, 'start_pct': pct(hp_start, max_hp), 'min_pct': pct(hp_min, max_hp),
                 'ende_pct': pct(hp_end, max_hp)}
    row['ressourcen'] = {'start': res_start or None, 'verbraucht': dict(spent) or None}
    if max_hp and res_start:
        mx = {'mp': pfx.get('max_mp'), 'sta': pfx.get('max_sta')}
        ex = {k: True for k in ('mp', 'sta') if mx.get(k) and k in spent and res_start.get(k) is not None
              and res_start[k] - spent[k] < 0.15 * mx[k]}
        if ex:
            row['ressourcen']['knapp_am_ende'] = sorted(ex)
    row['traenke'] = {'verfuegbar_start': sum(int(p.get('qty') or 1) for p in potions_start),
                      'im_kampf': items_used or None, 'verbraucht_events': len(E.consumed) or None}
    row['pc_aktionen'] = dict(acts); row['pc_skills'] = dict(skills); row['flaeche'] = area
    row['flucht'] = {'versuche': flee_try, 'erfolg': flee_ok, 'chancen': flee_ch} if flee_try else None
    row['schaden'] = {'ausgeteilt': dmg_dealt, 'erlitten': dmg_taken}
    row['gegner_aktionen'] = dict(foe_kinds) or None
    if foe_skillnames:
        row['gegner_skills'] = dict(foe_skillnames.most_common(6))
    row['gegner_max_angriffe_pro_runde'] = max(per_round.values()) if per_round else 0
    if foe_items:
        row['gegner_items'] = foe_items
    if ally_acts:
        row['verbuendete_aktionen'] = ally_acts
    row['beinahe_tod'] = bool(hp_min is not None and max_hp and hp_min <= 0.25 * max_hp)
    row['tiefpunkt_zug'] = low
    row['rast_danach'] = E.rest_after or None
    row['records'] = len(recs)
    if E.trigger_input:
        row['ausloeser'] = E.trigger_input[:100]
    row['_sig'] = [list(map(str, rsig(r)[:5])) + [str(rsig(r)[5])] for r in recs[:4]]
    row['_endmi'] = E.end_mi
    return row


# ----------------------------------------------------------------------------- Summary-only (Batch 22)
def eval_rows(obj, meta):
    rows = []
    turns = obj.get('turns') or []
    ch = obj.get('character') or {}
    for e in obj.get('encounters') or []:
        hs = [t.get('hp') for t in turns if isinstance(t.get('at'), int) and e.get('at') is not None
              and e['at'] <= t['at'] <= (e.get('ended') or e['at']) and isinstance(t.get('hp'), (int, float))]
        lv = next((t.get('level') for t in turns if t.get('at') == e.get('at')), None)
        outcome = 'pc_tod' if e.get('pcDead') else 'pc_flucht' if e.get('pcEscaped') else (
            'sieg' if e.get('defeated') else ('unbeendet' if e.get('ended') is None else 'ohne_entscheidung'))
        row = OrderedDict([('run', meta['run']), ('datei', meta['file']), ('herkunft', meta['origin']),
                           ('spieler', meta['player']), ('format', 'evaluation_summary'), ('detail', 'nur_zusammenfassung'),
                           ('build', meta.get('folder_build')), ('era', era_of(meta.get('folder_build'))),
                           ('seed', obj.get('_seed')), ('enc', e.get('id')), ('turn', e.get('turn')),
                           ('pc', {'klasse': ch.get('class'), 'lvl': lv, 'skills': ch.get('skills')}),
                           ('gegner', [{'kind': f, 'n': 1} for f in e.get('foes') or []]), ('gegner_n', len(e.get('foes') or [])),
                           ('ergebnis', outcome), ('xp', e.get('xp')),
                           ('hp', {'turn_hp_min': min(hs) if hs else None}),
                           ('_sig', None), ('_endmi', None)])
        rows.append(row)
    return rows


# ----------------------------------------------------------------------------- Quellen
def git(repo, *args, binary=True):
    return subprocess.run(['git', '-C', repo] + list(args), check=True, capture_output=True).stdout


def archive_members(name, b):
    """ZIP/TAR: Mitglieder mit Event-/Chatdaten liefern."""
    out = []
    try:
        if b[:4] == b'PK\x03\x04':
            z = zipfile.ZipFile(io.BytesIO(b))
            for i in z.infolist():
                if re.search(r'(events[^/]*\.json|chat[^/]*\.jsonl)(\.gz|\.xz)?$', i.filename):
                    out.append((i.filename, z.read(i)))
        else:
            mode = 'r:xz' if b[:6] == b'\xfd7zXZ\x00' else ('r:gz' if b[:2] == b'\x1f\x8b' else 'r:')
            with tarfile.open(fileobj=io.BytesIO(b), mode=mode) as tf:
                for m in tf.getmembers():
                    if m.isfile() and re.search(r'(^|/)(avereth-events|events|engine-events)[^/]*\.json(\.gz|\.xz)?$', m.name):
                        out.append((m.name, tf.extractfile(m).read()))
    except Exception:
        return None
    return out


def tree_sources(repo):
    base = os.path.join(repo, 'testrun_10b')
    for root, dirs, files in os.walk(base):
        dirs[:] = sorted(d for d in dirs if d not in SKIP_DIRS and not d.startswith('st_log') and not d.startswith('st-log'))
        for f in sorted(files):
            if f.lower().endswith(SKIP_EXT) or NAME_SKIP.search(f):
                continue
            p = os.path.join(root, f)
            rel = os.path.relpath(p, repo)
            yield rel, 'tree', (lambda p=p: open(p, 'rb').read())


def corpus_sources(repo):
    try:
        names = git(repo, 'ls-tree', '-r', '--name-only', ARCHIVE_COMMIT, '--', 'avereth-engine/tests/replay/corpus').decode().split()
    except Exception:
        return
    for n in names:
        if n.endswith('.json.gz'):
            yield n, ARCHIVE_COMMIT, (lambda n=n: git(repo, 'show', f'{ARCHIVE_COMMIT}:{n}'))


def history_sources(repo, tree_paths):
    tsv = os.path.join(repo, 'recherche', 'AVERETH_DOKUMENTATIONSKONSOLIDIERUNG', 'entfernt.tsv')
    if not os.path.exists(tsv):
        return
    rows = []
    for line in open(tsv, encoding='utf-8'):
        if line.startswith('#'):
            continue
        p = line.rstrip('\n').split('\t')
        if len(p) >= 5 and p[4].startswith('testrun_10b/'):
            rows.append((p[3], p[4]))
    folders_with_events = set()
    for path in list(tree_paths) + [r[1] for r in rows]:
        if re.search(r'(avereth-events|engine-events|(^|/)events)[^/]*\.json(\.gz|\.xz)?$', path):
            folders_with_events.add(os.path.dirname(path))
    for sha, path in rows:
        fname = os.path.basename(path)
        folder = os.path.dirname(path)
        take = False
        if re.match(r'(engine-events|events|avereth-events)[^/]*\.json(\.gz|\.xz)?$', fname):
            take = True
        elif re.search(r'vollarchiv\.tar\.xz$', fname):
            take = True
        elif re.search(r'batch-20261103-\d+Z/originals/.*\.chat\.jsonl\.gz$', path):
            take = True
        elif re.match(r'(original-)?chat\.jsonl(\.gz|\.xz)?$', fname) and folder not in folders_with_events \
                and not re.search(r'archiv/20261|archiv/batch-2026(10|1101)', path):
            take = True
        if take:
            yield path, HISTORY_COMMIT, (lambda sha=sha: git(repo, 'cat-file', 'blob', sha))


# ----------------------------------------------------------------------------- Hauptlauf
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', default=os.path.abspath(os.path.join(LAB, '..', '..')))
    ap.add_argument('--no-git', action='store_true', help='nur den aktuellen Dateibaum lesen')
    ap.add_argument('--stats', action='store_true')
    a = ap.parse_args()
    repo = a.repo
    report = {'dateien': [], 'uebersprungen': Counter(), 'skip_beispiele': defaultdict(list), 'skip_dateinamen': Counter()}
    all_rows = []
    tree_list = list(tree_sources(repo))
    sources = tree_list[:]
    if not a.no_git:
        sources += list(corpus_sources(repo))
        sources += list(history_sources(repo, [r for r, _, _ in tree_list]))
    for rel, origin, loader in sources:
        try:
            raw = loader()
        except Exception:
            report['uebersprungen']['nicht_lesbar'] += 1; continue
        try:
            b = decompress(raw)
        except Exception:
            report['uebersprungen']['entpacken_fehlgeschlagen'] += 1; continue
        members = None
        if b[:4] == b'PK\x03\x04' or (rel.endswith(('.tar.xz', '.tar.gz', '.tar')) ):
            members = archive_members(rel, raw if rel.endswith(('.tar.xz', '.tar.gz')) else b)
            if members is None:
                report['uebersprungen']['archiv_unlesbar'] += 1; continue
        items = [(rel, b)] if members is None else [(rel + '!' + n, decompress(mb)) for n, mb in members]
        for name, data in items:
            if b'encounter.started' not in data and b'encounter.ended' not in data and b'"encounters"' not in data:
                continue
            base = os.path.basename(name.split('!')[-1])
            run = run_folder(rel) if origin != ARCHIVE_COMMIT else 'korpus/' + os.path.basename(rel).split('.')[0]
            meta = {'run': run, 'file': name, 'origin': origin, 'player': player_type(run),
                    'folder_build': folder_build(run)}
            if origin == ARCHIVE_COMMIT:
                meta['player'] = 'batch'
            try:
                obj = parse_json_any(data)
            except Exception:
                report['uebersprungen']['json_fehler'] += 1; continue
            kind, streams = to_streams(obj, base)
            skips = Counter()
            if streams is None:
                if kind == 'evaluation' and 'archiv/batch-' in run:
                    meta['format'] = 'evaluation_summary'
                    try:
                        rj = json.load(open(os.path.join(repo, os.path.dirname(rel), 'run.json'), encoding='utf-8'))
                        meta['folder_build'] = build_num(rj.get('build')) or meta['folder_build']
                        obj.setdefault('_seed', rj.get('seed'))
                    except Exception:
                        pass
                    rows = eval_rows(obj, meta)
                    all_rows += rows
                    report['dateien'].append({'datei': name, 'herkunft': origin, 'format': kind, 'begegnungen': len(rows)})
                else:
                    grund = 'abgeleitet_evaluation' if kind == 'evaluation' else kind
                    report['uebersprungen'][grund] += 1
                    if len(report['skip_beispiele'][grund]) < 6:
                        report['skip_beispiele'][grund].append(name)
                    report['skip_dateinamen'][re.sub(r'[0-9]+', 'N', base)] += 1
                continue
            if DERIVED_NAME.search(base) and kind not in ('stage2',) and not re.search(r'events|chat', base):
                report['uebersprungen']['abgeleitet_name'] += 1
                if len(report['skip_beispiele']['abgeleitet_name']) < 6:
                    report['skip_beispiele']['abgeleitet_name'].append(name)
                continue
            meta['format'] = kind
            n = 0
            for stream in streams:
                rows = extract_stream(stream, meta, skips)
                all_rows += rows; n += len(rows)
            report['dateien'].append({'datei': name, 'herkunft': origin, 'format': kind, 'begegnungen': n,
                                      'skips': {k: v for k, v in skips.items() if not k.startswith('_')} or None,
                                      'fehler': skips.get('_fehlerbeispiele')})
    # ----------------------------------------------------------------- Deduplizierung
    pref = {'eventexport': 0, 'eventexport_listen': 0, 'eventexport_records': 0, 'eventliste': 1, 'stchat': 2, 'stage2': 3, 'replaykorpus': 4, 'evaluation_summary': 9}

    def fp(r):
        pcd = r.get('pc') or {}
        if r.get('detail'):
            return ('S', r.get('run'), r.get('enc'), r.get('turn'))
        foes = tuple(sorted(g.get('kind') or '' for g in r.get('gegner') or []))
        return (r['enc'], pcd.get('klasse'), pcd.get('lvl'), pcd.get('max_hp'), foes, (r.get('hp') or {}).get('start'),
                r.get('turn'))

    # Bei geerbten Präfixen (z. B. OpenRouter-Fortsetzung eines Usertests) gewinnt die Originalquelle.
    prank = {'user': 3, 'batch': 2, 'agent': 1, 'openrouter': 0}

    def completeness(r):
        return (r.get('ergebnis') != 'unbeendet', r.get('records') or 0, prank.get(r.get('spieler'), 0),
                r.get('herkunft') == 'tree', -pref.get(r.get('format'), 5))

    groups = defaultdict(list)
    for r in all_rows:
        groups[fp(r)].append(r)
    kept, dups = [], 0
    dup_by = Counter()
    for k, rs in groups.items():
        rs.sort(key=completeness, reverse=True)
        chosen = []
        for r in rs:
            dup = False
            for c in chosen:
                s1, s2 = r.get('_sig') or [], c.get('_sig') or []
                m = min(len(s1), len(s2))
                if m == 0 or s1[:m] == s2[:m]:
                    dup = True; break
            if dup:
                for c in chosen:
                    if c.get('build') is None and r.get('build') is not None:
                        c['build'] = r['build']; c['era'] = r['era']
                    if c.get('seed') is None and r.get('seed') is not None:
                        c['seed'] = r['seed']
                dups += 1; dup_by[(r['run'] == chosen[0]['run']) and 'gleicher_lauf' or 'anderer_lauf'] += 1
                for c in chosen:
                    c.setdefault('_auch_in', set()).add(r['datei'])
            else:
                chosen.append(r)
        kept += chosen
    kept.sort(key=lambda r: (r['era'], r['run'], r['datei'], r.get('turn') or 0, r['enc']))
    with open(OUT, 'w', encoding='utf-8') as fo:
        for r in kept:
            also = r.pop('_auch_in', None)
            r.pop('_sig', None); r.pop('_endmi', None)
            if also:
                r['duplikate'] = len(also)
            fo.write(json.dumps(r, ensure_ascii=False, separators=(',', ':')) + '\n')
    report['zeilen_roh'] = len(all_rows); report['duplikate_entfernt'] = dups
    report['duplikate_art'] = dict(dup_by); report['zeilen'] = len(kept)
    report['uebersprungen'] = dict(report['uebersprungen'])
    report['validierung'] = dict(VALID)
    report['skip_beispiele'] = dict(report['skip_beispiele'])
    report['skip_dateinamen'] = dict(report['skip_dateinamen'].most_common())
    with open(OUT_SRC, 'w', encoding='utf-8') as fo:
        json.dump(report, fo, ensure_ascii=False, indent=1)
    print(f'Begegnungen roh {len(all_rows)}, Duplikate {dups}, geschrieben {len(kept)} -> {OUT}')
    print('Übersprungen:', report['uebersprungen'])
    if a.stats:
        stats(kept)


# ----------------------------------------------------------------------------- Aggregate
def stats(rows):
    """Aggregate für HISTORISCHE_KAEMPFE.md (nur Beobachtungen, keine Sollwerte)."""
    full = [r for r in rows if not r.get('detail')]

    def rate(sub):
        n = len(sub); c = Counter(r['ergebnis'] for r in sub)
        if not n:
            return 'n=0'
        win = c['sieg'] + c['sieg_teilflucht']
        return (f"n={n:3d} Sieg {100*win/n:5.1f}% Tod {c['pc_tod']:2d} ({100*c['pc_tod']/n:4.1f}%) "
                f"Flucht {c['pc_flucht']} offen {c['unbeendet']} sonst {n-win-c['pc_tod']-c['pc_flucht']-c['unbeendet']}")

    def tab(title, key, sub=full):
        g = defaultdict(list)
        for r in sub:
            g[key(r)].append(r)
        print('\n##', title)
        for k in sorted(g, key=lambda x: str(x)):
            print(f'  {str(k):34s} {rate(g[k])}')

    def gap(r):
        d = r.get('lvl_diff_max')
        return 'unbekannt' if d is None else ('<=-1' if d <= -1 else ('0' if d == 0 else ('+1..+2' if d <= 2 else '>=+3')))
    print('Zeilen', len(rows), 'davon mit Kampfrecords', len(full))
    tab('Ära', lambda r: r['era'], rows)
    tab('Spielertyp', lambda r: r['spieler'], rows)
    tab('Ära × Spielertyp', lambda r: (r['era'], r['spieler']), rows)
    tab('Klasse', lambda r: (r.get('pc') or {}).get('klasse'))
    tab('Gegnertyp', lambda r: r.get('gegner_typ'))
    tab('Levelabstand (stärkster Gegner − PC)', gap)
    tab('Gegnerzahl', lambda r: min(r.get('gegner_n') or 0, 4))
    tab('Dungeon', lambda r: bool(r.get('dungeon')))
    tab('Hinterhalt', lambda r: r['start'].get('hinterhalt'))
    tab('Erster Akteur', lambda r: r['start'].get('erster'))
    tab('Verbündete', lambda r: bool(r.get('verbuendete')))
    tab('Ära × Levelabstand', lambda r: (r['era'], gap(r)))
    print('\n## Kampfdauer (Runden) Median je Ära')
    g = defaultdict(list)
    for r in full:
        g[r['era']].append(r['runden'])
    for k, v in sorted(g.items()):
        v = sorted(v); print(f'  {k:10s} median {v[len(v)//2]} max {v[-1]}')
    print('\n## Beinahe-Tod (min HP <= 25 %)')
    for key in ('era', 'spieler'):
        g = defaultdict(list)
        for r in full:
            g[r[key]].append(r)
        for k, v in sorted(g.items()):
            nd = [r for r in v if r.get('beinahe_tod')]
            died = sum(1 for r in nd if r['ergebnis'] == 'pc_tod')
            print(f'  {key}={k:12s} {len(nd):3d}/{len(v):3d} beinahe tot, davon gestorben {died}')
    print('\n## Zug nach erstem Absinken <= 30 % HP')
    for sp in sorted({r['spieler'] for r in full}):
        c = Counter((r['tiefpunkt_zug'] or {}).get('next') for r in full if r['spieler'] == sp and r.get('tiefpunkt_zug'))
        out = Counter((r['tiefpunkt_zug'] or {}).get('next') + '->' + r['ergebnis'] for r in full if r['spieler'] == sp and r.get('tiefpunkt_zug'))
        print(f'  {sp:10s} {dict(c)}  | {dict(out)}')
    print('\n## Flucht')
    fl = [r for r in full if r.get('flucht')]
    tries = sum(r['flucht']['versuche'] for r in fl); ok = sum(r['flucht']['erfolg'] for r in fl)
    print(f'  Kämpfe mit Fluchtversuch {len(fl)}, Versuche {tries}, erfolgreich {ok}')
    print('  Ergebnis nach Fluchtversuch', dict(Counter(r['ergebnis'] for r in fl)))
    print('  je Spielertyp', dict(Counter(r['spieler'] for r in fl)))
    print('\n## Tränke')
    print('  Kämpfe mit Trank im Inventar zu Beginn', sum(1 for r in full if r['traenke']['verfuegbar_start']))
    print('  Tranknutzung im Kampf', [(r['run'], r['enc'], r['traenke']['im_kampf']) for r in full if r['traenke']['im_kampf']])
    print('  Tode mit Trank im Inventar', sum(1 for r in full if r['ergebnis'] == 'pc_tod' and r['traenke']['verfuegbar_start']))
    print('\n## PC-Aktionen')
    tot = Counter()
    for r in full:
        tot.update(r['pc_aktionen'])
    print('  gesamt', dict(tot))
    for sp in sorted({r['spieler'] for r in full}):
        c = Counter()
        for r in full:
            if r['spieler'] == sp:
                c.update(r['pc_aktionen'])
        n = sum(c.values())
        print(f'  {sp:10s} n={n:4d} ' + ' '.join(f'{k}={100*v/n:.1f}%' for k, v in c.most_common()))
    sk = Counter()
    for r in full:
        for k, v in r['pc_skills'].items():
            if not any(x in k for x in ('basic_attack',)):
                sk[k] += v
    print('  Nicht-Basis-Skills', sk.most_common(25))
    print('\n## Flächenangriffe')
    for cls in ('mage', 'warrior', 'rogue'):
        sub = [r for r in full if r['pc']['klasse'] == cls]
        att = sum(r['pc_aktionen'].get('attack', 0) for r in sub)
        ar = sum(r['flaeche'] for r in sub)
        multi = [r for r in sub if (r.get('gegner_n') or 0) >= 2]
        am = sum(r['flaeche'] for r in multi); attm = sum(r['pc_aktionen'].get('attack', 0) for r in multi)
        print(f'  {cls:8s} Angriffe {att:4d}, Fläche {ar:3d} ({100*ar/max(att,1):.1f}%); bei >=2 Gegnern {am}/{attm} ({100*am/max(attm,1):.1f}%)')
    print('\n## Ressourcen')
    for cls, res in (('mage', 'mp'), ('warrior', 'sta'), ('rogue', 'sta')):
        sub = [r for r in full if r['pc']['klasse'] == cls and (r['ressourcen'].get('verbraucht') or {}).get(res)]
        knapp = sum(1 for r in full if r['pc']['klasse'] == cls and res in (r['ressourcen'].get('knapp_am_ende') or []))
        v = sorted((r['ressourcen']['verbraucht'][res] for r in sub))
        if v:
            print(f'  {cls:8s} {res}: Kämpfe mit Verbrauch {len(v)}, Median {v[len(v)//2]}, max {v[-1]}; knapp (<15 % übrig) {knapp}')
    print('\n## Gegnerverhalten')
    print('  Gegneraktionen', dict(sum((Counter(r.get('gegner_aktionen') or {}) for r in full), Counter())))
    print('  Gegner-Skills', dict(sum((Counter(r.get('gegner_skills') or {}) for r in full), Counter())))
    print('  max. Angriffe eines Gegners pro Runde', dict(Counter(r['gegner_max_angriffe_pro_runde'] for r in full)))
    print('  Gegner-Itemnutzung', sum(r.get('gegner_items') or 0 for r in full))
    print('  Kämpfe mit Verbündeten', sum(1 for r in full if r.get('verbuendete')))
    print('  NPC-Gegner (model character)', sum(1 for r in full if any(g.get('model') == 'character' for g in r['gegner'])))
    print('  Elite/Boss-Kämpfe', [(r['run'][-26:], r['enc'], r['gegner_typ'], r['ergebnis'], r['hp']['min_pct']) for r in full if r.get('gegner_typ') in ('elite', 'boss')])
    print('\n## Rast nach Kampf', dict(Counter(bool(r.get('rast_danach')) for r in full)))
    print('\n## Tode')
    for r in full:
        if r['ergebnis'] == 'pc_tod':
            g = ';'.join(f"{x['n']}x{x.get('anchor') or x['kind']}L{x['lvl']}" for x in r['gegner'])
            print(f"  {r['era']:8s} {r['spieler']:10s} {r['datei']} {r['enc']} {r['pc']['klasse']} L{r['pc']['lvl']} vs {g} "
                  f"hp0={r['hp']['start_pct']} rd={r['runden']} low={r['tiefpunkt_zug']} flucht={r['flucht']} trank={r['traenke']['verfuegbar_start']}")


if __name__ == '__main__':
    main()
