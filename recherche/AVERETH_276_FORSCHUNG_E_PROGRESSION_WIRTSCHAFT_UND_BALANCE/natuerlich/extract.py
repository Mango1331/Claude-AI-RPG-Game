#!/usr/bin/env python3
"""Extract progression / economy / combat evidence from archived Avereth play sessions.

Read-only with respect to the repository. Run with an isolated interpreter:

    python3 -I extract.py --repo /home/user/Claude-AI-RPG-Game --out <dir> [--work <dir>]

* Natural personal user runs: testrun_10b/user-2026*/ (User08 .205 ... User21 .276).
  User12's events are inside originals/User12_211_Quellenarchiv.zip and User18's final
  state is gzip-compressed (originals_266/). Those are extracted into --work (never into
  the repo) and parsed as plain JSON data only.
* Model-driven OpenRouter runs (testrun_10b/openrouter-2026*/**/events.json.gz and
  engine-events.json.gz) are parsed with the same analyser as a separate data set; records
  inherited from a parent prefix are de-duplicated by (seed, message, events-hash) so that
  forks only contribute their own new records to the cross-run statistics.

Outputs: natural_runs.json and NATURAL_SUMMARY.md in --out.
"""
import argparse
import datetime as dt
import glob
import gzip
import hashlib
import io
import json
import os
import re
import statistics
import zipfile
from collections import Counter, defaultdict, OrderedDict

# --------------------------------------------------------------------------------------
# Run registry (context taken from each run folder's README.md / REVIEW.md)
# --------------------------------------------------------------------------------------
USER_RUNS = [
    dict(key='U08_205', user='User08', folder='user-20261122-161817-205', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='New Mage campaign Alderwatch; Old Crown Catacombs F1 cleared, contract turned in, loot sold. '
              '29 engine turns incl. creation (README).'),
    dict(key='U09_207', user='User09', folder='user-20261123-042623-207', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='Short test Ashbridge; ends at the first Mossback Warrens fight (README: 13 inputs, 11 narrated turns).'),
    dict(key='U10_207', user='User10', folder='user-20261123-075443-207', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='Ashbridge; board.failed (no official quests); 15 inputs up to a fight vs eight wasps (README).'),
    dict(key='U11_208', user='User11', folder='user-20261124-014928-208', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='Alderwatch; ends with PC death vs three skeletons in Old Crown Catacombs (README).'),
    dict(key='U12_211', user='User12', folder='user-20261125-005145-211',
         zip='originals/User12_211_Quellenarchiv.zip', zip_events='phase-b/events.json', zip_chat='phase-b/chat.jsonl',
         note='Long run phases A+B (phase-b export is cumulative; phase-a is a byte-identical prefix of it). '
              'Mage L6, Mossback F1 cleared and turned in, bandits defeated, gear upgraded (README).'),
    dict(key='U13_213', user='User13', folder='user-20261125-212154-213', events='originals/avereth-events.json',
         chat='originals/chat.jsonl',
         note='Short; ends during a bandit fight on the old quarry road with a surrender decision (no mechanic yet) (README).'),
    dict(key='U14_215', user='User14', folder='user-20261126-010332-215', events='originals/avereth-events.json',
         chat='originals/chat.jsonl',
         note='L2, Old Crown Catacombs section 1; Ossen accompanies only narratively (no mechanical party) (README).'),
    dict(key='U15_218', user='User15', folder='user-20261126-085419-218', events='originals/avereth-events.json',
         chat='originals/chat.jsonl',
         note='63 inputs, 47 turns, 5 fights, 2 guild contracts done, no mechanical party; ends L10 380 cp (README).'),
    dict(key='U16_220', user='User16', folder='user-20261126-233937-220', events='originals/avereth-events.json',
         chat='originals/chat.jsonl',
         note='Aborted because of a recurring travel/scene blockade; no party (README).'),
    dict(key='U17_263', user='User17', folder='user-20261128-051828-263', events='originals/avereth-events.json',
         chat='originals/chat.jsonl',
         note='11 inputs incl. creation; aborted at the dungeon entrance (README). First user build with E-rank rules (.263).'),
    dict(key='U18_266', user='User18', folder='user-20261128-163231-265',
         gz_events='originals_266/avereth-events.json.gz', gz_chat='originals_266/chat.jsonl.gz',
         note='Started on .265 (records <=M27), continued on the same save on .266 to T36/M92 (README). '
              'The .265-only export (originals/) diverges from M28 on (tail regenerated on .266); the final '
              'cumulative originals_266 export is used. Party of 3 (wiry adventurer + Sera) for the first contract.'),
    dict(key='U19_268', user='User19', folder='user-20261129-004725-268', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='First intermediate state T11/M22 only (run continued later on .269, not archived here).'),
    dict(key='U20_270', user='User20', folder='user-20261129-173129-270', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='Intermediate state T23/M52, Alderwatch, Old Crown Catacombs (README).'),
    dict(key='U21_276', user='User21', folder='user-20261130-143042-276', events='originals/events.json',
         chat='originals/chat.jsonl',
         note='Glassmere; party of 5 (Doran via quest agreement + Brenna/Sera/Tam via #party invite); '
              'Glimmerdeep Grotto F1 cleared and turned in (README: 24 inputs, 19 numbered turns).'),
]

REST_WHY = ('rest', 'sleep')
LOCAL_TZ = dt.timezone(dt.timedelta(hours=1))  # Europe/Berlin in November (checked: '14:31:17' == 13:31:17Z)


# --------------------------------------------------------------------------------------
# Loading
# --------------------------------------------------------------------------------------
def _read_bytes(path):
    with open(path, 'rb') as fh:
        raw = fh.read()
    if path.endswith('.gz'):
        raw = gzip.decompress(raw)
    return raw


def normalise_records(data):
    """Return [{'i','user','build','events'}] for the three export layouts seen in the archive."""
    out = []
    if not isinstance(data, list):
        raise ValueError('unexpected event export layout')
    for idx, r in enumerate(data):
        if isinstance(r, dict) and 'events' in r:
            out.append(dict(i=r.get('i', idx), user=r.get('user'), build=r.get('build'), events=r.get('events') or []))
        elif isinstance(r, dict) and 'record' in r:
            rec = r.get('record') or {}
            out.append(dict(i=r.get('message', idx), user=rec.get('user'), build=rec.get('build'),
                            events=rec.get('events') or []))
        elif isinstance(r, list):
            out.append(dict(i=idx, user=None, build=None, events=r))
        else:
            raise ValueError('unexpected record layout')
    return out


def parse_send_date(s):
    if not s:
        return None
    s = str(s)
    try:
        if 'T' in s and s.endswith('Z'):
            return dt.datetime.strptime(s, '%Y-%m-%dT%H:%M:%S.%fZ').replace(tzinfo=dt.timezone.utc)
        m = re.match(r'(\d{2})\.(\d{2})\.(\d{4}), (\d{2}):(\d{2}):(\d{2})$', s)
        if m:
            d, mo, y, h, mi, se = map(int, m.groups())
            return dt.datetime(y, mo, d, h, mi, se, tzinfo=LOCAL_TZ).astimezone(dt.timezone.utc)
    except ValueError:
        return None
    return None


def load_chat_times(raw_bytes):
    """message index -> (utc datetime, is_user). Line 0 of a ST chat export is metadata."""
    out = {}
    lines = raw_bytes.decode('utf-8').splitlines()
    for k, line in enumerate(lines[1:]):
        if not line.strip():
            continue
        o = json.loads(line)
        out[k] = (parse_send_date(o.get('send_date')), bool(o.get('is_user')))
    return out


def realtime_stats(chat, cap_min=30):
    times = sorted(t for t, _ in chat.values() if t)
    if len(times) < 2:
        return None
    gaps = [(b - a).total_seconds() / 60 for a, b in zip(times, times[1:])]
    active = sum(min(g, cap_min) for g in gaps)
    return dict(first_utc=times[0].isoformat(), last_utc=times[-1].isoformat(),
                wallclock_min=round((times[-1] - times[0]).total_seconds() / 60, 1),
                active_min_gapcap30=round(active, 1), breaks_over_30min=sum(1 for g in gaps if g > cap_min))


# --------------------------------------------------------------------------------------
# Helpers
# --------------------------------------------------------------------------------------
def classify_coin(why, delta):
    w = (why or '').lower()
    def has(*words):
        return any(re.search(r'\b' + re.escape(k), w) for k in words)
    if 'registration' in w:
        return 'guild_registration'
    if w.startswith('guild payout'):
        return 'quest_reward'
    if w.startswith('shared quest reward') or w.startswith('party agreement'):
        return 'party_share_paid' if delta < 0 else 'party_share_received'
    if 'surrender' in w:
        return 'surrender_payment' if delta < 0 else 'surrender_received'
    if w == 'loot':
        return 'coin_loot'
    if w.startswith('null:') or 'found' in w:
        return 'coin_found'
    if w.startswith('sold'):
        return 'gear_resale' if 'starter' in w else 'loot_sale'
    if delta > 0:
        return 'other_income'
    if has('bed', 'room', 'lodging', 'loft', 'inn'):
        return 'lodging'
    if has('bread', 'stew', 'breakfast', 'meal', 'ration', 'food', 'ale', 'soup', 'supper', 'dinner', 'lunch', 'porridge'):
        return 'food_rations'
    if has('potion', 'heal', 'salve', 'tonic', 'draught', 'bandage', 'dressing'):
        return 'potions_healing'
    if has('primer', 'manual', 'skill stone', 'stone', 'teacher', 'lesson', 'training', 'tutor'):
        return 'skill_items_teachers'
    if has('staff', 'armor', 'armour', 'leather', 'robe', 'blade', 'sword', 'weapon', 'shield',
           'focus', 'bow', 'dagger', 'wand', 'boots', 'cloak'):
        return 'gear'
    if has('fee', 'toll', 'gate', 'ferry', 'fare', 'passage', 'crossing'):
        return 'travel_fees'
    return 'other_expense'


def classify_xp(reason):
    r = reason or ''
    if r.startswith('Combat XP'):
        return 'combat'
    if r.startswith('Quest XP'):
        return 'quest'
    return 'other'


def max_hp(level, st):
    return 50 + level * 5 + st['VIT'] * 5


def max_mp(st):
    return st['INT'] * 8 + st['WIL'] * 4


def evhash(events):
    return hashlib.sha1(json.dumps(events, sort_keys=True, ensure_ascii=False).encode('utf-8')).hexdigest()


# --------------------------------------------------------------------------------------
# Analyser
# --------------------------------------------------------------------------------------
def analyse(records, chat=None, only_new=None):
    """Fold one exported campaign. `only_new` (set of record positions) restricts the
    per-run *counted* items (XP, coins, encounters ...) to records new in this file while
    still folding the full chain for state (used for OpenRouter forks)."""
    def counted(pos):
        return only_new is None or pos in only_new

    res = OrderedDict()
    builds = Counter(r.get('build') for r in records)
    res['builds'] = {str(k): v for k, v in builds.items()}
    res['records'] = len(records)
    res['records_counted'] = len(records) if only_new is None else len(only_new)

    pc = dict(level=1, xp=0, coin=None, hp=None, mp=None, sta=None, stats=None, cls=None)
    seed = None
    start_minute = None
    elapsed = 0
    turn = 0
    inputs = 0
    rests = []
    level_timeline = []
    xp_events = []
    coin_events = []
    purchases = []
    encs = OrderedDict()
    enc_order = []
    dungeon_def = {}
    slot_of = {}            # entity id -> (dungeon, floor, slot id, role)
    dungeon_parts = []
    dungeon_cleared = []
    gear = []
    loot_objects = []
    skill_events = []
    stat_assign = []
    party_events = []
    party_claims = []
    quests = OrderedDict()
    quest_status = []
    offers = {}
    shop_offers = []
    synthetic_markers = []
    time_by_why = Counter()
    pc_injected = []
    rec_time = {}
    last_turn_at_record = {}
    pc_res_trace = []        # (pos, i, hp, mp, sta)
    obj_names = {}
    consumed = []

    def pc_snapshot():
        return dict(hp=pc['hp'], mp=pc['mp'], sta=pc['sta'], level=pc['level'])

    chat_user_idx = sorted(k for k, v in (chat or {}).items() if v[1])
    for pos, r in enumerate(records):
        i = r['i']
        pre = pc_snapshot()
        ev = r['events']
        if chat:
            inputs = sum(1 for k in chat_user_idx if k <= i)   # user chat messages up to this record
        elif r.get('user') is True and counted(pos):
            inputs += 1
        tx_in_record = [e['d'] for e in ev if e['t'] == 'transaction.completed']
        for e in ev:
            t, d = e.get('t'), e.get('d') or {}
            if t == 'campaign.started':
                seed = d.get('seed')
                start_minute = d.get('minute')
                for ent in d.get('entities', []):
                    if ent.get('id') == 'pc':
                        sh = ent.get('sheet', {})
                        pc.update(level=sh.get('level', 1), xp=sh.get('xp', 0), coin=sh.get('coin_cp'),
                                  hp=sh.get('hp'), mp=sh.get('mp'), sta=sh.get('sta'), stats=dict(sh.get('stats', {})))
                        res['start_sheet'] = dict(level=pc['level'], xp=pc['xp'], coin_cp=pc['coin'], hp=pc['hp'],
                                                  mp=pc['mp'], sta=pc['sta'], stats=dict(pc['stats']),
                                                  location=ent.get('location'))
            elif t == 'turn.begun':
                turn = d.get('turn', turn)
            elif t == 'creation.class_selected':
                pc['cls'] = d.get('class')
                if pc['stats']:
                    for s in d.get('favored', []) or []:
                        pc['stats'][s] = pc['stats'].get(s, 0) + 1   # one-time L1 package (+1 favored), verified vs snapshots
            elif t == 'creation.completed':
                pc.update(hp=d.get('hp', pc['hp']), mp=d.get('mp', pc['mp']), sta=d.get('sta', pc['sta']))
                eq = d.get('equip') or {}
                for slot, item in eq.items():
                    gear.append(dict(record=i, turn=turn, who='pc', slot=slot, item=item, source='creation'))
                res['creation_skills'] = d.get('skills')
            elif t == 'time.advanced':
                m = d.get('minutes', 0) or 0
                elapsed += m
                time_by_why[d.get('why')] += m
                if d.get('why') in REST_WHY and counted(pos):
                    rests.append(dict(record=i, turn=turn, minutes=m, why=d.get('why'), at_elapsed=elapsed))
            elif t == 'resource.changed' and d.get('id') == 'pc':
                if d.get('resource') in ('hp', 'mp', 'sta'):
                    pc[d['resource']] = d.get('value')
            elif t == 'stat.assigned' and d.get('id', 'pc') == 'pc':
                if pc['stats'] is not None:
                    pc['stats'][d['stat']] = pc['stats'].get(d['stat'], 0) + d.get('amount', 0)
                if counted(pos):
                    stat_assign.append(dict(record=i, turn=turn, level=pc['level'], stat=d.get('stat'), amount=d.get('amount')))
            elif t == 'xp.changed':
                who = d.get('id')
                cat = classify_xp(d.get('reason'))
                if cat == 'other' and re.search(r'prepared|fixture|test start', d.get('reason') or '', re.I):
                    synthetic_markers.append(dict(record=i, type=t, reason=d.get('reason'), amount=d.get('amount')))
                if counted(pos):
                    xp_events.append(dict(record=i, pos=pos, turn=turn, who=who, amount=d.get('amount'), xp_after=d.get('xp'),
                                          reason=d.get('reason'), category=cat, quest=d.get('quest'),
                                          elapsed_min=elapsed, level_before=pc['level'] if who == 'pc' else None))
                if who == 'pc':
                    pc['xp'] = d.get('xp', pc['xp'])
            elif t == 'level.up':
                if d.get('id') == 'pc':
                    pc['level'] = d.get('level', pc['level'])
                    pc['xp'] = d.get('xp_after', pc['xp'])
                    if counted(pos):
                        level_timeline.append(dict(level=d.get('level'), record=i, turn=turn, inputs_so_far=inputs,
                                                   elapsed_game_min=elapsed, rank=d.get('rank')))
                else:
                    if counted(pos):
                        party_events.append(dict(record=i, type='npc_level_up', who=d.get('id'), level=d.get('level')))
            elif t == 'coin.changed':
                if d.get('id') == 'pc':
                    delta = d.get('delta', 0)
                    cat = classify_coin(d.get('why'), delta)
                    if re.search(r'prepared|fixture|test start', d.get('why') or '', re.I):
                        synthetic_markers.append(dict(record=i, type=t, why=d.get('why'), delta=delta))
                        cat = 'synthetic_injection'
                    if counted(pos):
                        coin_events.append(dict(record=i, turn=turn, delta=delta, value=d.get('value'), why=d.get('why'),
                                                category=cat, elapsed_min=elapsed))
                    pc['coin'] = d.get('value', pc['coin'])
            elif t == 'offer.created':
                o = d.get('offer') or {}
                offers[o.get('id')] = o
                if o.get('id') != 'offer.registration' and counted(pos):
                    lines = [dict(id=l.get('id'), what=l.get('what'), price_cp=l.get('price_cp'),
                                  quality=(l.get('profile') or {}).get('quality'), rank=(l.get('profile') or {}).get('rank'),
                                  value_cp=(l.get('profile') or {}).get('value_cp'))
                             for l in o.get('lines', [])]
                    shop_offers.append(dict(record=i, offer=o.get('id'), seller=o.get('seller'), at=o.get('at'),
                                            stock=o.get('stock'), lines=lines))
            elif t == 'transaction.completed':
                if counted(pos) and d.get('from') != 'pc' and d.get('offer') and d.get('lines') and d.get('to') is None:
                    o = offers.get(d.get('offer'), {})
                    items = []
                    for lid in d.get('lines', []):
                        for l in o.get('lines', []):
                            if l.get('id') == lid:
                                items.append(dict(what=l.get('what'), price_cp=l.get('price_cp'),
                                                  quality=(l.get('profile') or {}).get('quality'),
                                                  rank=(l.get('profile') or {}).get('rank')))
                    purchases.append(dict(record=i, turn=turn, offer=d.get('offer'), seller=d.get('seller'), cp=d.get('cp'),
                                          items=items, elapsed_min=elapsed))
            elif t == 'quest.created':
                q = d.get('quest') or {}
                quests[q.get('id')] = dict(id=q.get('id'), title=q.get('title'), level=q.get('level'), qtype=q.get('qtype'),
                                           payout_cp=q.get('payout_cp'), kind=q.get('kind'), dungeon=q.get('dungeon'),
                                           floor=q.get('floor'), listed_record=i)
            elif t == 'quest.status':
                if counted(pos):
                    quest_status.append(dict(record=i, turn=turn, id=d.get('id'), frm=d.get('from'), to=d.get('to'),
                                             elapsed_min=elapsed))
            elif t == 'quest.ready':
                if counted(pos):
                    quest_status.append(dict(record=i, turn=turn, id=d.get('id'), frm=None, to='ready', elapsed_min=elapsed))
            elif t in ('encounter.started', 'encounter.updated'):
                en = d.get('encounter') or {}
                eid = en.get('id')
                if eid not in encs:
                    encs[eid] = dict(id=eid, start_pos=pos, start_record=i, start_turn=turn, start_elapsed=elapsed,
                                     pc_before=pre, snapshots=[], ended=None, end_pos=None, counted=counted(pos))
                    enc_order.append(eid)
                encs[eid]['snapshots'].append((pos, en))
            elif t == 'encounter.ended':
                eid = d.get('id')
                if eid not in encs:
                    encs[eid] = dict(id=eid, start_pos=pos, start_record=i, start_turn=turn, start_elapsed=elapsed,
                                     pc_before=pre, snapshots=[], ended=None, end_pos=None, counted=counted(pos))
                    enc_order.append(eid)
                encs[eid]['ended'] = d.get('summary') or {}
                encs[eid]['end_pos'] = pos
                encs[eid]['end_record'] = i
            elif t == 'dungeon.established':
                dg = d.get('dungeon') or {}
                dungeon_def[dg.get('id')] = dg
            elif t == 'dungeon.slot':
                role = None
                dg = dungeon_def.get(d.get('id')) or {}
                fl = (dg.get('floors') or {}).get(str(d.get('floor'))) or {}
                for s in fl.get('slots', []):
                    if s.get('id') == d.get('slot'):
                        role = s.get('role')
                for ent in (d.get('set') or {}).get('entities', []):
                    slot_of[ent] = (d.get('id'), d.get('floor'), d.get('slot'), role)
            elif t == 'dungeon.part':
                if counted(pos):
                    dungeon_parts.append(dict(record=i, pos=pos, turn=turn, id=d.get('id'), cycle=d.get('cycle'),
                                              floor=d.get('floor'), at=d.get('at'), elapsed_min=elapsed, pc=pc_snapshot()))
            elif t == 'dungeon.cleared':
                if counted(pos):
                    dungeon_cleared.append(dict(record=i, pos=pos, turn=turn, id=d.get('id'), cycle=d.get('cycle'),
                                                floor=d.get('floor'), minute=d.get('minute'), engine_turn=d.get('turn'),
                                                credit=d.get('credit'), elapsed_min=elapsed))
            elif t == 'item.equipped':
                if counted(pos) and d.get('item') is None:
                    gear.append(dict(record=i, turn=turn, who=d.get('id'), slot=d.get('slot'), item=None, source='unequip'))
                elif counted(pos):
                    it = d.get('item') or {}
                    gear.append(dict(record=i, turn=turn, who=d.get('id'), slot=d.get('slot'),
                                     item=it.get('name') or it.get('id'), atk=it.get('atk'), matk=it.get('matk'),
                                     def_=it.get('def'), mdef=it.get('mdef'), rank=it.get('rank'), quality=it.get('quality'),
                                     family=it.get('family'), source='equip'))
            elif t == 'object.consumed':
                if counted(pos) and d.get('by') not in ('guild', 'equipped'):
                    consumed.append(dict(record=i, turn=turn, id=d.get('id'), name=obj_names.get(d.get('id')), by=d.get('by'),
                                         elapsed_min=elapsed))
            elif t == 'object.created':
                o = d.get('object') or {}
                obj_names[o.get('id')] = o.get('name')
                src = o.get('source') or {}
                if src.get('how') == 'loot' and counted(pos):
                    prof = o.get('profile') or {}
                    loot_objects.append(dict(record=i, turn=turn, name=o.get('name'), qty=o.get('qty'),
                                             encounter=src.get('encounter'), rank=o.get('rank') or prof.get('rank'),
                                             quality=prof.get('quality'), slot=prof.get('slot'), atk=prof.get('atk'),
                                             matk=prof.get('matk'), def_=prof.get('def'), mdef=prof.get('mdef'),
                                             value_cp=prof.get('value_cp') if prof.get('value_cp') is not None else o.get('value_cp'),
                                             holder=(o.get('holder') or {}).get('entity')))
            elif t == 'skill.progress':
                if counted(pos):
                    skill_events.append(dict(record=i, turn=turn, who=d.get('id', 'pc'), skill=d.get('skill'),
                                             gained=d.get('gained'), frm=d.get('from'), to=d.get('to'), need=d.get('need'),
                                             why=d.get('why')))
            elif t in ('party.member', 'party.agreement'):
                if counted(pos):
                    party_events.append(dict(record=i, turn=turn, type=t, who=d.get('who'), mode=d.get('mode'),
                                             phase=d.get('phase'), combat=d.get('combat'),
                                             terms=(d.get('terms') or {}).get('text')))
            elif t == 'party.claim':
                if counted(pos):
                    party_claims.append(dict(record=i, who=d.get('who'), source=d.get('source'), amount=d.get('amount'),
                                             paid=d.get('paid')))
            elif t == 'entity.sheet_set' and d.get('id') == 'pc':
                pc_injected.append(dict(record=i, type=t))
            elif re.search(r'evol|class_feature|mastery', t or ''):
                if counted(pos):
                    skill_events.append(dict(record=i, turn=turn, who='pc', skill=None, special=t, data=d))
        if chat and i in chat and chat[i][0]:
            rec_time[i] = chat[i][0]
        last_turn_at_record[i] = turn
        if counted(pos):
            pc_res_trace.append((pos, i, pc['hp'], pc['mp'], pc['sta']))
        # post-record state for encounters ending here
        for eid in enc_order:
            en = encs[eid]
            if en.get('end_pos') == pos and 'pc_after' not in en:
                en['pc_after'] = pc_snapshot()
        for dc in dungeon_cleared:
            if dc['pos'] == pos and 'pc' not in dc:
                dc['pc'] = pc_snapshot()

    # ---------------- summarise ----------------
    res['seed'] = seed
    res['class'] = pc['cls']
    if chat:
        res['player_inputs'] = len(chat_user_idx)            # all user messages in the chat export
        res['player_inputs_source'] = 'chat is_user messages'
        res['records_with_user_flag'] = sum(1 for r in records if r.get('user') is True)
    else:
        res['player_inputs'] = inputs if any(r.get('user') is not None for r in records) else None
        res['player_inputs_source'] = 'event records flagged user' if res['player_inputs'] is not None else None
    res['engine_turns'] = turn
    res['game_minutes_elapsed'] = elapsed
    res['game_minutes_by_reason'] = dict(time_by_why)
    res['start_minute'] = start_minute
    res['final'] = dict(level=pc['level'], xp=pc['xp'], coin_cp=pc['coin'], hp=pc['hp'], mp=pc['mp'], sta=pc['sta'],
                        stats=pc['stats'], max_hp_calc=max_hp(pc['level'], pc['stats']) if pc['stats'] else None,
                        max_mp_calc=max_mp(pc['stats']) if pc['stats'] else None)
    res['coin_start'] = (res.get('start_sheet') or {}).get('coin_cp')
    res['coin_end'] = pc['coin']

    # XP
    pc_xp = [x for x in xp_events if x['who'] == 'pc']
    xp_by_cat = Counter()
    for x in pc_xp:
        xp_by_cat[x['category']] += x['amount'] or 0
    res['xp_total_pc'] = sum(xp_by_cat.values())
    res['xp_by_source'] = dict(xp_by_cat)
    quest_xp = []
    for x in pc_xp:
        if x['category'] == 'quest':
            pool = sum(y['amount'] for y in xp_events if y['record'] == x['record'] and y['quest'] == x['quest'])
            sharers = [y['who'] for y in xp_events if y['record'] == x['record'] and y['quest'] == x['quest']]
            q = quests.get(x['quest']) or {}
            quest_xp.append(dict(record=x['record'], turn=x['turn'], quest=x['quest'], title=q.get('title'),
                                 quest_level=q.get('level'), qtype=q.get('qtype'), payout_cp=q.get('payout_cp'),
                                 pc_amount=x['amount'], pool=pool, sharers=sharers))
    res['quest_xp'] = quest_xp
    res['other_xp'] = [x for x in pc_xp if x['category'] == 'other']
    res['level_timeline'] = level_timeline
    # inputs/turns per level step (from campaign start)
    steps = []
    prev = dict(level=1, turn=0, inputs_so_far=0, elapsed_game_min=0)
    for lv in level_timeline:
        steps.append(dict(level=lv['level'], d_turns=lv['turn'] - prev['turn'],
                          d_inputs=lv['inputs_so_far'] - prev['inputs_so_far'],
                          d_game_min=lv['elapsed_game_min'] - prev['elapsed_game_min']))
        prev = lv
    res['level_steps'] = steps

    # real time
    if chat:
        res['realtime'] = realtime_stats(chat)
        for lv in level_timeline:
            tm = rec_time.get(lv['record'])
            if tm and res['realtime']:
                first = dt.datetime.fromisoformat(res['realtime']['first_utc'])
                lv['wallclock_min_since_start'] = round((tm - first).total_seconds() / 60, 1)
        # active minutes up to a record (gap cap 30)
        times = sorted((k, v[0]) for k, v in chat.items() if v[0])
        def active_until(rec):
            tot = 0.0
            for (k1, t1), (k2, t2) in zip(times, times[1:]):
                if k2 > rec:
                    break
                tot += min((t2 - t1).total_seconds() / 60, 30)
            return round(tot, 1)
        for lv in level_timeline:
            lv['active_min_since_start'] = active_until(lv['record'])
        for c in coin_events:
            c['active_min'] = active_until(c['record'])
    else:
        res['realtime'] = None

    # Coins
    inc = Counter(); exp = Counter()
    for c in coin_events:
        if c['delta'] >= 0:
            inc[c['category']] += c['delta']
        else:
            exp[c['category']] += -c['delta']
    # book value of sold items (engine value_cp of the looted / starter object) vs. realised price
    unit_value = {}
    for l in loot_objects:
        if l['value_cp'] is not None:
            unit_value.setdefault(l['name'], l['value_cp'])
    for c in coin_events:
        if c['category'] in ('loot_sale', 'gear_resale') and c['why']:
            book = 0; known = True
            for part in re.split(r',\s*', c['why'][5:] if c['why'].startswith('sold ') else c['why']):
                m = re.match(r'(.+?)\s*×(\d+)$', part.strip())
                name, qty = (m.group(1), int(m.group(2))) if m else (part.strip(), 1)
                if name in unit_value:
                    book += unit_value[name] * qty
                else:
                    known = False
            c['book_value_cp'] = book if known else None
            c['price_to_book'] = round(c['delta'] / book, 2) if known and book else None
    res['coin_income_by_source'] = dict(inc)
    res['coin_expense_by_category'] = dict(exp)
    res['coin_events'] = coin_events
    res['purchases'] = purchases
    res['shop_offers_seen'] = shop_offers
    res['quests_offered'] = list(quests.values())
    res['quest_status'] = quest_status

    # Encounters
    out_encs = []

    for eid in enc_order:
        en = encs[eid]
        snaps = en['snapshots']
        comb = {}
        maxround = 0
        opening = None
        log_seen = set()
        pc_actions = 0
        pc_hp_min = None
        for pos, s in snaps:
            for cid, c in (s.get('combatants') or {}).items():
                comb[cid] = c   # last snapshot wins (current values)
            for le in s.get('log') or []:
                key = json.dumps(le, sort_keys=True)
                if key in log_seen:
                    continue
                log_seen.add(key)
                if isinstance(le.get('round'), int):
                    maxround = max(maxround, le['round'])
                note = le.get('note') or ''
                if le.get('round') == 0 and opening is None:
                    opening = 'ambush' if 'Ambush' in note and 'no Ambush' not in note else ('first_strike' if 'First Strike' in note else 'round0')
                if le.get('actor') == 'pc' and le.get('kind') not in (None, 'hold'):
                    pc_actions += 1
                for st in le.get('strikes') or []:
                    if st.get('target') == 'pc' and st.get('hp_after') is not None:
                        pc_hp_min = st['hp_after'] if pc_hp_min is None else min(pc_hp_min, st['hp_after'])
            if not s.get('log') and isinstance(s.get('round'), int):
                maxround = max(maxround, s['round'])
        first_snap = snaps[0][1] if snaps else {}
        allies = []; enemies = []; pcfix = None
        for cid, c in comb.items():
            fx = c.get('fixed') or {}
            if c.get('side') == 'pc':
                pcfix = fx
            elif c.get('side') == 'ally':
                allies.append(dict(id=cid, name=c.get('name'), level=fx.get('level'), cls=fx.get('class'),
                                   max_hp=fx.get('max_hp'), hp_end=(c.get('current') or {}).get('hp'),
                                   defeated=(c.get('current') or {}).get('defeated')))
            elif c.get('side') == 'hostile':
                so = slot_of.get(cid)
                enemies.append(dict(id=cid, name=c.get('name'), level=fx.get('level'), type=fx.get('type'),
                                    model=c.get('model'), body_plan=fx.get('body_plan'), cls=fx.get('class'),
                                    max_hp=fx.get('max_hp'), atk=fx.get('atk'), defeat_xp=fx.get('defeat_xp'),
                                    dungeon_slot=so[2] if so else None, slot_role=so[3] if so else None,
                                    defeated=(c.get('current') or {}).get('defeated'),
                                    escaped=(c.get('current') or {}).get('escaped'),
                                    surrendered=(c.get('current') or {}).get('surrendered')))
        s = en['ended']
        if s is None:
            outcome = 'open_at_export_end'
        elif s.get('pc_dead'):
            outcome = 'pc_death'
        elif s.get('pc_escaped'):
            outcome = 'pc_fled'
        elif enemies and all(e['defeated'] for e in enemies):
            outcome = 'win'
        elif s.get('reason') and s.get('reason') != 'resolved':
            outcome = s.get('reason')
        elif enemies and any(e['escaped'] or e['surrendered'] for e in enemies):
            outcome = 'win_enemies_fled_or_surrendered'
        else:
            outcome = 'ended_other'
        out = dict(id=eid, counted=en['counted'], start_record=en['start_record'], start_turn=en['start_turn'],
                   end_record=en.get('end_record'), game_min_at_start=en['start_elapsed'],
                   party_size=1 + len(allies), allies=allies, enemies=enemies, enemy_count=len(enemies),
                   enemy_levels=[e['level'] for e in enemies],
                   enemy_flags=sorted({x for e in enemies for x in (e['type'], e['slot_role']) if x and x not in ('normal', 'minion')}),
                   pc_level=(pcfix or {}).get('level'), pc_max=dict(hp=(pcfix or {}).get('max_hp'), mp=(pcfix or {}).get('max_mp'),
                                                                    sta=(pcfix or {}).get('max_sta')),
                   rounds=max(maxround, 1) if log_seen else maxround, last_log_round=maxround, opening=opening,
                   ended_on_opening_action=bool(log_seen) and maxround == 0, pc_actions=pc_actions, pc_before=en['pc_before'], pc_after=en.get('pc_after'),
                   pc_hp_min_logged=pc_hp_min, outcome=outcome,
                   xp_pc=(s or {}).get('xp_awarded'), xp_pool=(s or {}).get('xp_pool', (s or {}).get('xp_awarded')),
                   xp_shares=(s or {}).get('xp_shares'),
                   defeat_xp_sum=sum(e['defeat_xp'] or 0 for e in enemies if e['defeated']),
                   pp_gained=[dict(id=p.get('id', 'pc'), skill=p.get('skill'), gained=p.get('gained')) for p in ((s or {}).get('pp') or [])],
                   end_reason=(s or {}).get('reason'))
        out['_start_pos'] = en['start_pos']; out['_end_pos'] = en.get('end_pos')
        out_encs.append(out)

    # rest flags (positions of rests)
    rest_pos = []
    for pos, r in enumerate(records):
        for e in r['events']:
            if e['t'] == 'time.advanced' and (e.get('d') or {}).get('why') in REST_WHY:
                rest_pos.append(pos)
            if e['t'] == 'resource.changed' and (e.get('d') or {}).get('why') == 'rest' and (e.get('d') or {}).get('id') == 'pc':
                rest_pos.append(pos)
    rest_pos = sorted(set(rest_pos))
    prev = None
    for o in out_encs:
        if prev is not None and prev.get('_end_pos') is not None:
            o['rest_since_previous_fight'] = any(prev['_end_pos'] < p <= o['_start_pos'] for p in rest_pos)
            o['game_min_since_previous_fight'] = o['game_min_at_start'] - prev['game_min_at_start']
        else:
            o['rest_since_previous_fight'] = None
        # attach loot for this encounter
        o['loot_objects'] = [dict(name=l['name'], qty=l['qty'], rank=l['rank'], quality=l['quality'], value_cp=l['value_cp'])
                             for l in loot_objects if l['encounter'] == o['id']]
        o['coin_loot'] = sum(c['delta'] for c in coin_events if c['category'] == 'coin_loot' and c['record'] == o['end_record'])
        prev = o
    for o in out_encs:
        o.pop('_start_pos', None); o.pop('_end_pos', None)
    res['encounters'] = [o for o in out_encs if o['counted']]
    res['rests'] = rests
    res['rest_count'] = len(rests)

    # Dungeons
    dsum = []
    keys = OrderedDict()
    for p in dungeon_parts:
        keys.setdefault((p['id'], p['cycle'], p['floor']), []).append(p)
    for (did, cyc, fl), parts in keys.items():
        clr = [c for c in dungeon_cleared if (c['id'], c['cycle'], c['floor']) == (did, cyc, fl)]
        clr = clr[0] if clr else None
        first = parts[0]
        endpos = clr['pos'] if clr else (records and len(records) - 1)
        tag = f"{did.split('.', 1)[-1]}_c{cyc}_l{fl}_"
        fights = [o for o in res['encounters'] if any(tag in (e['id'] or '') for e in o['enemies'])]
        rests_in = [r_ for r_ in rest_pos if first['pos'] <= r_ <= endpos]
        trace = [t_ for t_ in pc_res_trace if first['pos'] <= t_[0] <= endpos]
        dg = dungeon_def.get(did) or {}
        dsum.append(dict(dungeon=did, name=dg.get('name'), cycle=cyc, floor=fl,
                         sections_entered=sorted({p['at'] for p in parts}), n_sections=len({p['at'] for p in parts}),
                         slots_defined=[dict(id=s.get('id'), role=s.get('role'), count=s.get('count'))
                                        for s in ((dg.get('floors') or {}).get(str(fl)) or {}).get('slots', [])],
                         gate_fee_cp=(dg.get('gate') or {}).get('fee_cp'), gate_contract_free=(dg.get('gate') or {}).get('contract_free'),
                         capacity=dg.get('capacity'),
                         entry_record=first['record'], entry_turn=first['turn'], entry_game_min=first['elapsed_min'],
                         pc_at_entry=first['pc'], cleared=bool(clr), clear_record=clr['record'] if clr else None,
                         clear_turn=clr['turn'] if clr else None,
                         clear_game_min=clr['elapsed_min'] if clr else None,
                         clear_duration_game_min=(clr['elapsed_min'] - first['elapsed_min']) if clr else None,
                         clear_duration_turns=(clr['turn'] - first['turn']) if clr else None,
                         engine_clear_minute=clr['minute'] if clr else None,
                         pc_at_clear=clr.get('pc') if clr else None,
                         encounters=[o['id'] for o in fights], n_encounters=len(fights),
                         xp_pc_sum=sum(o['xp_pc'] or 0 for o in fights), xp_pool_sum=sum(o['xp_pool'] or 0 for o in fights),
                         pc_level_at_entry=first['pc'].get('level'), pc_level_at_clear=(clr.get('pc') or {}).get('level') if clr else None,
                         rests_inside=len(rests_in),
                         consumables_used_inside=[c['name'] or c['id'] for c in consumed if first['record'] <= c['record'] <= (clr['record'] if clr else 10 ** 9)],
                         pc_hp_min_inside=min([t_[2] for t_ in trace if t_[2] is not None], default=None),
                         pc_mp_min_inside=min([t_[3] for t_ in trace if t_[3] is not None], default=None)))
    res['dungeons'] = dsum
    res['dungeon_slot_roles'] = {k: v[3] for k, v in slot_of.items()}

    res['gear'] = gear
    res['consumables_used'] = consumed
    res['loot_objects'] = loot_objects
    # skills
    pcs = [s_ for s_ in skill_events if s_['who'] == 'pc']
    best = {}
    for s_ in pcs:
        if s_.get('skill') and s_.get('to'):
            best[s_['skill']] = s_['to']
    res['skill_progress_pc'] = pcs
    res['skill_final_pc'] = best
    res['skill_promotions_pc'] = [s_ for s_ in pcs if s_.get('frm') and s_.get('to') and s_['to'].get('prof', 1) > s_['frm'].get('prof', 1)]
    res['skill_progress_npc_count'] = len([s_ for s_ in skill_events if s_['who'] != 'pc'])
    res['stat_assignments_pc'] = stat_assign
    res['party_events'] = party_events
    res['party_claims'] = party_claims
    res['synthetic_markers'] = synthetic_markers
    res['pc_sheet_injections'] = pc_injected
    return res


# --------------------------------------------------------------------------------------
# Run collection
# --------------------------------------------------------------------------------------
def load_user_run(repo, work, spec):
    base = os.path.join(repo, 'testrun_10b', spec['folder'])
    src = {}
    if 'zip' in spec:
        zpath = os.path.join(base, spec['zip'])
        dest = os.path.join(work, 'untrusted_' + spec['key'])
        os.makedirs(dest, exist_ok=True)
        with zipfile.ZipFile(zpath) as z:
            ev_bytes = z.read(spec['zip_events'])
            ch_bytes = z.read(spec['zip_chat'])
        # keep an extracted copy (data only) in the work dir for audit
        for name, b in ((spec['zip_events'], ev_bytes), (spec['zip_chat'], ch_bytes)):
            pth = os.path.join(dest, name.replace('/', '__'))
            with open(pth, 'wb') as fh:
                fh.write(b)
        src['events'] = zpath + '!' + spec['zip_events']
        src['chat'] = zpath + '!' + spec['zip_chat']
    elif 'gz_events' in spec:
        ev_bytes = _read_bytes(os.path.join(base, spec['gz_events']))
        ch_bytes = _read_bytes(os.path.join(base, spec['gz_chat']))
        src['events'] = os.path.join(base, spec['gz_events'])
        src['chat'] = os.path.join(base, spec['gz_chat'])
    else:
        ev_bytes = _read_bytes(os.path.join(base, spec['events']))
        ch_bytes = _read_bytes(os.path.join(base, spec['chat']))
        src['events'] = os.path.join(base, spec['events'])
        src['chat'] = os.path.join(base, spec['chat'])
    records = normalise_records(json.loads(ev_bytes.decode('utf-8')))
    chat = load_chat_times(ch_bytes)
    return records, chat, src


def collect_model_runs(repo):
    root = os.path.join(repo, 'testrun_10b')
    files = sorted(glob.glob(os.path.join(root, 'openrouter-2026*', '**', 'events.json.gz'), recursive=True) +
                   glob.glob(os.path.join(root, 'openrouter-2026*', '**', 'engine-events.json.gz'), recursive=True))
    runs = []
    for f in files:
        rel = os.path.relpath(f, root)
        d = os.path.dirname(f)
        meta = {}
        for mf in ('SOURCE_MANIFEST.json', 'PREFIX.json'):
            p = os.path.join(d, mf)
            if os.path.exists(p):
                try:
                    with open(p, encoding='utf-8') as fh:
                        meta[mf] = json.load(fh)
                except Exception:
                    pass
        try:
            records = normalise_records(json.loads(_read_bytes(f).decode('utf-8')))
        except Exception as exc:  # pragma: no cover
            runs.append(dict(path=rel, error=str(exc)))
            continue
        runs.append(dict(path=rel, records=records, meta=meta))
    return runs


def build_number(b):
    m = re.search(r'\.(\d+)$', str(b or ''))
    return int(m.group(1)) if m else 0


# --------------------------------------------------------------------------------------
# Cross-run statistics
# --------------------------------------------------------------------------------------
def med(xs):
    xs = [x for x in xs if x is not None]
    return round(statistics.median(xs), 2) if xs else None


def mean(xs):
    xs = [x for x in xs if x is not None]
    return round(sum(xs) / len(xs), 2) if xs else None


def cross_summary(runs):
    out = OrderedDict()
    rows = []
    for r in runs:
        rt = r.get('realtime') or {}
        act_h = (rt.get('active_min_gapcap30') or 0) / 60 if rt else None
        rows.append(dict(key=r['key'], xp=r['xp_total_pc'], inputs=r['player_inputs'], turns=r['engine_turns'],
                         game_h=r['game_minutes_elapsed'] / 60, act_h=act_h,
                         xp_per_active_h=(r['xp_total_pc'] / act_h) if act_h else None,
                         xp_per_input=(r['xp_total_pc'] / r['player_inputs']) if r['player_inputs'] else None,
                         xp_per_game_h=(r['xp_total_pc'] / (r['game_minutes_elapsed'] / 60)) if r['game_minutes_elapsed'] else None))
    with_xp = [x for x in rows if x['xp'] > 0]
    out['runs_with_xp'] = [x['key'] for x in with_xp]
    out['xp_per_active_realtime_hour'] = dict(median=med([x['xp_per_active_h'] for x in with_xp]),
                                              per_run={x['key']: round(x['xp_per_active_h'], 1) for x in with_xp if x['xp_per_active_h']})
    out['xp_per_player_input'] = dict(median=med([x['xp_per_input'] for x in with_xp]),
                                      per_run={x['key']: round(x['xp_per_input'], 1) for x in with_xp if x['xp_per_input']})
    out['xp_per_engine_turn'] = dict(median=med([x['xp'] / x['turns'] for x in with_xp if x['turns']]),
                                     per_run={x['key']: round(x['xp'] / x['turns'], 1) for x in with_xp if x['turns']})
    out['xp_per_game_hour'] = dict(median=med([x['xp_per_game_h'] for x in with_xp]),
                                   per_run={x['key']: round(x['xp_per_game_h'], 1) for x in with_xp if x['xp_per_game_h']})
    # turns per level L1..L5 (from campaign start)
    tpl = defaultdict(list); ipl = defaultdict(list); gpl = defaultdict(list); apl = defaultdict(list)
    for r in runs:
        prev_active = 0.0
        for st, lv in zip(r['level_steps'], r['level_timeline']):
            if st['level'] <= 6:
                tpl[st['level']].append(st['d_turns'])
                ipl[st['level']].append(st['d_inputs'])
                gpl[st['level']].append(st['d_game_min'])
                if lv.get('active_min_since_start') is not None:
                    apl[st['level']].append(round(lv['active_min_since_start'] - prev_active, 1))
                    prev_active = lv['active_min_since_start']
    out['per_level_step'] = {f'L{k-1}->L{k}': dict(n=len(tpl[k]), turns=tpl[k], median_turns=med(tpl[k]),
                                                    inputs=ipl[k], median_inputs=med(ipl[k]),
                                                    game_min=gpl[k], median_game_min=med(gpl[k]),
                                                    active_realtime_min=apl[k], median_active_min=med(apl[k]))
                             for k in sorted(tpl)}
    # cumulative: inputs to reach L5
    reach = {}
    for r in runs:
        for lv in r['level_timeline']:
            if lv['level'] in (3, 5) and (r['key'], lv['level']) not in reach:
                reach[(r['key'], lv['level'])] = dict(turn=lv['turn'], inputs=lv['inputs_so_far'],
                                                      game_min=lv['elapsed_game_min'],
                                                      active_min=lv.get('active_min_since_start'))
    out['reach_L3'] = {k[0]: v for k, v in reach.items() if k[1] == 3}
    out['reach_L5'] = {k[0]: v for k, v in reach.items() if k[1] == 5}
    # XP share
    tot = Counter()
    for r in runs:
        for k, v in r['xp_by_source'].items():
            tot[k] += v
    out['xp_by_source_total'] = dict(tot)
    s = sum(tot.values())
    out['xp_share'] = {k: round(v / s, 3) for k, v in tot.items()} if s else {}
    out['xp_share_runs_with_quest_turnin'] = {r['key']: dict(combat=r['xp_by_source'].get('combat', 0),
                                                             quest=r['xp_by_source'].get('quest', 0))
                                              for r in runs if r['xp_by_source'].get('quest')}
    # economy
    inc = Counter(); exp = Counter()
    for r in runs:
        for k, v in r['coin_income_by_source'].items():
            inc[k] += v
        for k, v in r['coin_expense_by_category'].items():
            exp[k] += v
    out['coin_income_total_by_source'] = dict(inc)
    out['coin_expense_total_by_category'] = dict(exp)
    first_hours = {}
    for r in runs:
        for horizon in (180, 360, 720):
            i_ = sum(c['delta'] for c in r['coin_events'] if c['delta'] > 0 and c['elapsed_min'] <= horizon)
            e_ = -sum(c['delta'] for c in r['coin_events'] if c['delta'] < 0 and c['elapsed_min'] <= horizon)
            first_hours.setdefault(r['key'], {})[f'<= {horizon} game-min'] = dict(income=i_, spend=e_)
    out['income_vs_spend_first_game_hours'] = first_hours
    rt_h = {}
    for r in runs:
        for horizon in (60, 120, 240):
            ev = [c for c in r['coin_events'] if c.get('active_min') is not None and c['active_min'] <= horizon]
            rt_h.setdefault(r['key'], {})[f'<= {horizon} active real-min'] = dict(
                income=sum(c['delta'] for c in ev if c['delta'] > 0), spend=-sum(c['delta'] for c in ev if c['delta'] < 0))
    out['income_vs_spend_first_realtime'] = rt_h
    fi = {}
    for r in runs:
        pos_ev = [c for c in r['coin_events'] if c['delta'] > 0]
        if pos_ev:
            c = pos_ev[0]
            big = next((x for x in pos_ev if x['delta'] >= 50), None)
            fi[r['key']] = dict(first=dict(record=c['record'], delta=c['delta'], category=c['category'], game_min=c['elapsed_min'],
                                           active_min=c.get('active_min')),
                                first_50cp_plus=dict(record=big['record'], delta=big['delta'], category=big['category'],
                                                     game_min=big['elapsed_min'], active_min=big.get('active_min')) if big else None)
    out['first_income'] = fi
    bp = defaultdict(list); dclear = []
    for r in runs:
        for q in r['quests_offered']:
            if q.get('level') and q.get('payout_cp') is not None:
                kind = 'dungeon_clear' if q.get('dungeon') or re.match(r'quest\.clear_.*level_\d', q.get('id') or '') else 'hunt/other'
                bp[(kind, q.get('qtype'))].append((q['level'], q['payout_cp']))
                if kind == 'dungeon_clear':
                    dclear.append(dict(run=r['key'], id=q['id'], level=q['level'], qtype=q['qtype'], payout_cp=q['payout_cp']))
    out['board_payouts'] = {f'{k[0]}|{k[1]}': dict(n=len(v), levels=sorted({x[0] for x in v}),
                                                   payout_range=[min(x[1] for x in v), max(x[1] for x in v)],
                                                   median_cp_per_level=med([x[1] / x[0] for x in v]))
                            for k, v in sorted(bp.items(), key=lambda kv: (kv[0][0], str(kv[0][1])))}
    out['dungeon_clear_contracts'] = dclear
    # companions
    out['runs_with_mechanical_party'] = [r['key'] for r in runs if any(e['type'] == 'party.member' for e in r['party_events'])]
    encs = [(r['key'], e) for r in runs for e in r['encounters']]
    out['encounters_total'] = len(encs)
    out['encounters_with_allies'] = sum(1 for _, e in encs if e['allies'])
    # fights per rest
    fpr = {}
    for r in runs:
        n = len([e for e in r['encounters'] if e['outcome'] != 'open_at_export_end' or e['rounds']])
        fpr[r['key']] = dict(fights=n, rests=r['rest_count'],
                             fights_with_rest_before=sum(1 for e in r['encounters'] if e.get('rest_since_previous_fight')),
                             fights_without_rest_before=sum(1 for e in r['encounters'] if e.get('rest_since_previous_fight') is False))
    out['fights_and_rests'] = fpr
    out['followup_fights_rest_before'] = dict(
        rest=sum(1 for _, e in encs if e.get('rest_since_previous_fight') is True),
        no_rest=sum(1 for _, e in encs if e.get('rest_since_previous_fight') is False))
    tot_f = sum(v['fights'] for v in fpr.values()); tot_r = sum(v['rests'] for v in fpr.values())
    out['fights_per_rest_overall'] = round(tot_f / tot_r, 2) if tot_r else None
    # rounds by party size
    rb = defaultdict(list)
    for k, e in encs:
        if e['rounds']:
            rb[e['party_size']].append(e['rounds'])
    out['rounds_by_party_size'] = {str(k): dict(n=len(v), rounds=v, median=med(v), mean=mean(v)) for k, v in sorted(rb.items())}
    # XP per enemy level by build
    xpl = defaultdict(list)
    for r in runs:
        b = r['build_main']
        for e in r['encounters']:
            for en in e['enemies']:
                if en['defeat_xp'] and en['level']:
                    xpl[b].append(round(en['defeat_xp'] / en['level'], 1))
    out['defeat_xp_per_enemy_level_by_build'] = {k: dict(n=len(v), values=sorted(set(v)), median=med(v)) for k, v in sorted(xpl.items())}
    out['outcomes'] = dict(Counter(e['outcome'] for _, e in encs))
    return out


# --------------------------------------------------------------------------------------
# Markdown
# --------------------------------------------------------------------------------------
def fmt(v):
    if v is None:
        return '–'
    if isinstance(v, float):
        return f'{v:.1f}'
    return str(v)


def res_str(p):
    if not p:
        return '–'
    return f"{fmt(p.get('hp'))}/{fmt(p.get('mp'))}/{fmt(p.get('sta'))}"


def write_markdown(path, data):
    U = data['user_runs']
    C = data['cross_run_user']
    L = []
    a = L.append
    a('# Avereth – natural play sessions: progression, economy and combat evidence')
    a('')
    a(f"Generated by `extract.py` (python3 -I) on {data['generated']}. Source of every number: the run's event export "
      "(path in table 1; User12 from the ZIP's `phase-b/events.json`, User18 from `originals_266/avereth-events.json.gz`) "
      "and, for real-time, the run's ST chat export (`send_date`). Record numbers `rNN` refer to the export record `i` "
      "(= chat message index). Per-run detail incl. every encounter, coin event and purchase: `natural_runs.json`.")
    a('')
    a('## 0. Classification and data gaps')
    a('')
    a('* **(a) Fully natural runs (human player, fresh campaign from `campaign.started`, L1, 50 cp, no injected sheet):** all 14 '
      'personal user runs User08 .205 – User21 .276 (no `entity.sheet_set` on the PC, no XP/coin reasons outside combat / '
      'quest / loot / sale / trade in any of them). All are **Mage "Alaric"** – there is no class variance in the human data.')
    a('* **(b) Model-driven or prepared starts (OpenRouter):** reported separately in section 9 – LLM player, mostly forks of '
      'imported prefixes; `openrouter-20261128-e-rank-263` E/Hunt/Study/Delve/Mastery/Return/Sale/Pelt start from the '
      '**prepared E-rank fixture** (19 000 XP injected as "Prepared E-rank test start" → L15+, stats/coins/proficiency set) = synthetic.')
    a('* Build-dependent rules: all user runs are ≥ .205 (after the .195 stat-point rule change: 5 free points per level, '
      '`favored: []` on every level.up). The per-enemy defeat XP and the quest-XP base differ by build (table 8); party XP '
      'split (`xp_pool`/`xp_shares`) exists only from the .217 party system on (used in User18 .265/.266 and User21 .276). '
      'E-rank (L15+) exists only from .263 – no human run got past L10.')
    a('* Gaps: User09/10/11/13/17/19 end before any XP; several runs end mid-fight or before turn-in. User12 phase A is a '
      'byte-identical prefix of phase B (only B counted). User18: the .265-only export diverges from M28 (regenerated on .266) – '
      'only the final cumulative .266 export is counted. User19 is only the first segment (T11/M22). Real time = ST `send_date` '
      'of chat messages; "active" sums gaps between consecutive messages capped at 30 min (longer gaps = breaks). '
      'No human run bought potions, food (User12 declined a 1 cp bread offer), manuals or skill stones; only one skill promotion '
      '(User15 Basic Attack P2); no evolution offered. Turns = engine `turn.begun` count; inputs = all user chat messages '
      '(incl. native #commands and inputs that produced no engine record).')
    a('')
    a('## 0b. Key findings (interpretation of the tables below; written after inspecting the generated data)')
    a('')
    r5 = C['reach_L5']
    n_lv = sum(len(r['level_timeline']) for r in U)
    n_dbl = sum(sum(1 for v in Counter(x['record'] for x in r['level_timeline']).values() if v > 1) for r in U)
    n_lv_in_dbl = sum(sum(v for v in Counter(x['record'] for x in r['level_timeline']).values() if v > 1) for r in U)
    a(f"1. **Solo first dungeon floor = L1→L5.** Every human Mage who cleared an F1 floor solo (User08 .205, User12 .211, User15 .218, "
      f"User18 .266 (entered at L2), User20 .270) earned 990–1415 combat XP from its 3 fights (2 minion groups + elite guard) and "
      f"reached L5 at turn {min(v['turn'] for v in r5.values())}–{max(v['turn'] for v in r5.values())}, "
      f"input {min(v['inputs'] for v in r5.values())}–{max(v['inputs'] for v in r5.values())}, "
      f"{min(v['game_min'] for v in r5.values())}–{max(v['game_min'] for v in r5.values())} game-min, "
      f"{min(v['active_min'] for v in r5.values()):.0f}–{max(v['active_min'] for v in r5.values()):.0f} active real minutes. "
      "The contract turn-in then adds 150–900 quest XP (→ L6/L7). L1→L2 takes a median of "
      f"{C['per_level_step']['L1->L2']['median_turns']} turns / {C['per_level_step']['L1->L2']['median_inputs']} inputs "
      f"(≈{C['per_level_step']['L1->L2']['median_active_min']:.0f} active min, almost all of it town/registration/travel before the first fight); "
      "L2→L3, L3→L4, L4→L5 then take a median of only "
      f"{C['per_level_step']['L2->L3']['median_turns']}/{C['per_level_step']['L3->L4']['median_turns']}/{C['per_level_step']['L4->L5']['median_turns']} turns; "
      f"{n_dbl} records produced a double level-up ({n_lv_in_dbl} of {n_lv} PC level-ups).")
    a(f"2. **XP sources:** combat {C['xp_share'].get('combat', 0)*100:.0f} % / quest {C['xp_share'].get('quest', 0)*100:.0f} % of all PC XP. "
      "Observed formulas: defeat XP ≈ 60 × enemy level for normal F enemies of the PC's rank (goblins 65–67/level, a 'big' wolf 75), "
      "elite ×1.5 (90/level; Palisade Chief 97.5–99), boss ×2.5 (Glimmer Queen L6 = 900); quest XP = 150 × contract level × "
      "type (minor 0.75 / standard 1.0 / dangerous 1.5), e.g. 450 (L3 std), 900 (L4 dangerous), 1125 (L5 dangerous). "
      "The same F1 floor was posted as contract level 1–4 (50–180 cp), so turn-in XP for an identical floor varied 150–900.")
    a(f"3. **Party split dominates progression when present.** Only User18 (.265/.266, 3 members for one hunt) and User21 (.276, 5 members) "
      "had mechanical companions. Pools are split equally: User21's F1 floor pool 1980 XP → 396 for the PC (L1→L3 instead of L5), quest pool 115 → 23; "
      "User18's gnasher fight 310 → 104 and quest 300 → 100. Coin rewards are split the same way (User21 kept 13 of 50 cp after paying 37 cp of shares).")
    a(f"4. **Lethality at L1 solo:** 3 of the 4 earliest builds (.207, .207, .208) ended with PC death in the very first fight "
      "(3 goblins L2–5; 8 wasps L4–7; 3 skeletons L2–5); User13 (.213) stopped in an unfinished bandit fight (L1/3/6) at 32/80 HP. "
      "All other fights (User08 .205 and every fight from .211 on, 25 in total) were won. Fights are short: median 2 rounds solo (range 1–4), 2 rounds in parties; "
      f"{sum(1 for r in U for e in r['encounters'] if e.get('ended_on_opening_action'))} fights were decided by the PC's opening First Strike.")
    a(f"5. **Rest cadence:** {C['followup_fights_rest_before']['rest']} of {C['followup_fights_rest_before']['rest'] + C['followup_fights_rest_before']['no_rest']} "
      "follow-up fights came after a rest. Typical solo F1 pattern: fight 1 → rest (120–300 game-min) → fight 2 → (optional rest) → guard/boss; "
      "outside dungeons rests were overnight sleeps (620–645 game-min). "
      "Lowest PC HP inside a cleared floor 15–64 of ~80–90 (solo); MP is the binding resource for the Mage (min 22–72). "
      "No potion, food or other consumable was used in any human dungeon run; STA never moved (Mage uses MP only).")
    a("6. **Economy is almost flat for hours.** Start 50 cp → 30 cp after the 20 cp registration (every run). Coin loot per fight is 1–17 cp. "
      "The first income ≥ 50 cp is always the first contract payout (50–180 cp) after 190–1710 game-min / 62–210 active real minutes. "
      "Loot sales are the largest single inflows (User08 352 cp for materials whose engine book value is 11 cp – the narrator package price "
      "flagged as P2 in that run's REVIEW; User12 300 cp for gear worth 184 cp). Spending outside registration: lodging 4 cp/night (2×), "
      "gear only in User12 (fine F light armor 56 cp, superior F staff 260 cp: MATK 10→18). Primers (80 cp) were offered in every run but never bought.")
    a("7. **Skills/gear barely move in the observed span:** +18 pp per skill per fight; only one promotion (User15 Basic Attack → P2 after 3 fights). "
      "No evolution, no learned skill. Free stat points went overwhelmingly to INT (then AGI/WIL/PER).")
    a('')
    a('## 1. Run overview (natural user runs)')
    a('')
    a('| Run | Build | Class | Inputs | Turns | Game min | Real min (active / wall) | Final L / XP | Coins start→end | XP combat / quest / other | Fights | Rests | Source |')
    a('|---|---|---|---:|---:|---:|---|---|---|---|---:|---:|---|')
    for r in U:
        rt = r.get('realtime') or {}
        xs = r['xp_by_source']
        a(f"| {r['user']} | {'→'.join('.' + str(build_number(b)) for b in r['build_list'])} | {r['class']} | {fmt(r['player_inputs'])} | {r['engine_turns']} | {r['game_minutes_elapsed']} | "
          f"{fmt(rt.get('active_min_gapcap30'))} / {fmt(rt.get('wallclock_min'))} | L{r['final']['level']} / {r['final']['xp']} | "
          f"{r['coin_start']}→{r['coin_end']} | {xs.get('combat', 0)} / {xs.get('quest', 0)} / {xs.get('other', 0)} | "
          f"{len(r['encounters'])} | {r['rest_count']} | `{r['source']['events'].split('testrun_10b/')[-1]}` |")
    a('')
    a('Run notes (README/REVIEW context):')
    a('')
    for r in U:
        a(f"* **{r['user']}** ({r['key']}): {r['note']}")
    a('')
    a('## 2. XP sources and level timeline')
    a('')
    a('| Run | Level-ups (L@turn/input/game-min/active real-min, record) |')
    a('|---|---|')
    for r in U:
        if not r['level_timeline']:
            a(f"| {r['user']} | none (stays L1) |")
            continue
        parts = [f"L{l['level']}@T{l['turn']}/I{l['inputs_so_far']}/{l['elapsed_game_min']}m/{fmt(l.get('active_min_since_start'))}rm (r{l['record']})"
                 for l in r['level_timeline']]
        a(f"| {r['user']} | {'; '.join(parts)} |")
    a('')
    a('Quest turn-in XP (pool = sum over all party members credited in that record):')
    a('')
    a('| Run | Quest | Q-Level / type | Payout cp | Pool XP | PC XP | Sharers | Record |')
    a('|---|---|---|---:|---:|---:|---|---|')
    for r in U:
        for q in r['quest_xp']:
            a(f"| {r['user']} | {q['title']} | {q['quest_level']} / {q['qtype']} | {q['payout_cp']} | {q['pool']} | {q['pc_amount']} | {len(q['sharers'])} | r{q['record']} |")
    a('')
    a('## 3. Combat – every encounter')
    a('')
    a('PC resources as HP/MP/STA. "before" = tracked state before the record that opened the fight (engine `resource.changed`), '
      '"after" = after the record that ended it; "min HP" = lowest `hp_after` of strikes on the PC in the combat log. '
      'Enemy flags: engine `type` (elite/boss) and dungeon slot role (guard/boss). Rounds = highest combat-log round; '
      'the opening First Strike/Ambush is logged as round 0 and counts as the PC\'s Round-1 action, so a fight decided by it '
      'counts as 1 round and is marked `*`. "Rest before" = a `rest`/`sleep` time advance between the previous fight\'s end and this start.')
    a('')
    a('| Run | Enc | Rec | PC L | Party (allies L) | Enemies (L) | Flags | Rounds | PC before → after (min HP) | Rest before | Outcome | XP pool → PC | Loot |')
    a('|---|---|---|---:|---|---|---|---:|---|---|---|---|---|')
    for r in U:
        for e in r['encounters']:
            allies = ', '.join(f"{x['name']} {x['level']}" for x in e['allies']) or 'solo'
            en = ', '.join(f"{x['name']} {x['level']}" for x in e['enemies'])
            loot = ', '.join(f"{x['qty'] or 1}× {x['name']}" + (f" ({x['quality'] + ', ' if x.get('quality') else ''}{x['value_cp']} cp ea.)" if x.get('value_cp') is not None else '') for x in e['loot_objects'])
            if e['coin_loot']:
                loot = (loot + '; ' if loot else '') + f"{e['coin_loot']} cp"
            a(f"| {r['user']} | {e['id']} | r{e['start_record']}–{fmt(e['end_record'])} | {fmt(e['pc_level'])} | {allies} | {en} | "
              f"{','.join(e['enemy_flags']) or '–'} | {e['rounds']}{'*' if e.get('ended_on_opening_action') else ''} | {res_str(e['pc_before'])} → {res_str(e['pc_after'])} ({fmt(e['pc_hp_min_logged'])}) | "
              f"{fmt(e.get('rest_since_previous_fight'))} | {e['outcome']} | {fmt(e['xp_pool'])} → {fmt(e['xp_pc'])} | {loot or '–'} |")
    a('')
    a('## 4. Dungeon runs')
    a('')
    a('| Run | Dungeon / floor | Sections | Fights | Rests inside | Consumables | PC L entry→clear | PC HP/MP/STA entry → clear | Min HP / MP inside | XP pool → PC | Cleared | Clear time (game min / turns) | Gate fee |')
    a('|---|---|---:|---:|---:|---|---|---|---|---|---|---|---:|')
    for r in U:
        for d in r['dungeons']:
            a(f"| {r['user']} | {d['name']} F{d['floor']} (c{d['cycle']}) | {d['n_sections']} | {d['n_encounters']} | {d['rests_inside']} | "
              f"{', '.join(d['consumables_used_inside']) or 'none'} | {fmt(d['pc_level_at_entry'])}→{fmt(d['pc_level_at_clear'])} | "
              f"{res_str(d['pc_at_entry'])} → {res_str(d['pc_at_clear'])} | {fmt(d['pc_hp_min_inside'])} / {fmt(d['pc_mp_min_inside'])} | "
              f"{d['xp_pool_sum']} → {d['xp_pc_sum']} | "
              f"{'yes r' + str(d['clear_record']) if d['cleared'] else 'no'} | {fmt(d['clear_duration_game_min'])} / {fmt(d['clear_duration_turns'])} | {fmt(d['gate_fee_cp'])}{' (waived with contract)' if d.get('gate_contract_free') else ''} |")
    a('')
    a('## 5. Coin flows')
    a('')
    a('| Run | Income by source | Expenses by category |')
    a('|---|---|---|')
    for r in U:
        a(f"| {r['user']} | {', '.join(f'{k} {v}' for k, v in r['coin_income_by_source'].items()) or '–'} | "
          f"{', '.join(f'{k} {v}' for k, v in r['coin_expense_by_category'].items()) or '–'} |")
    a('')
    a('Every concrete purchase / sale / payout (coin.changed on the PC, with record):')
    a('')
    a('| Run | Rec | Δ cp | Balance | Category | What |')
    a('|---|---|---:|---:|---|---|')
    for r in U:
        for c in r['coin_events']:
            bv = f" (engine book value {c['book_value_cp']} cp → {c['price_to_book']}×)" if c.get('book_value_cp') else ''
            a(f"| {r['user']} | r{c['record']} | {c['delta']:+d} | {c['value']} | {c['category']} | {c['why'][:110]}{bv} |")
    a('')
    a('Price evidence from offers seen (not necessarily bought):')
    a('')
    seen = set()
    for r in U:
        for o in r['shop_offers_seen']:
            ls = '; '.join(f"{l['what']} {l['price_cp']}" for l in o['lines'] if l['price_cp'] is not None)
            if not ls:
                continue
            k = (o['stock'], ls)
            if k in seen:
                continue
            seen.add(k)
            a(f"* {r['user']} r{o['record']} {o['seller']} ({o['stock'] or 'trade'}): {ls}")
    a('')
    a('Guild board contracts seen (payout vs contract level): see `quests_offered` per run in JSON; table 8 aggregates.')
    a('')
    a('## 6. Gear progression')
    a('')
    a('All 14 runs start with `starter_arcane_staff_r2` (MATK 10) and `starter_light_robes` (DEF 2 / MDEF 3; values derived '
      'from the PC totals in the first encounter snapshot: MATK 10, DEF 3 = floor(VIT 5/4)+2, MDEF 4 = floor(WIL 6/4)+3). '
      'Only User12 changed PC equipment:')
    a('')
    for r in U:
        g = [x for x in r['gear'] if x['who'] == 'pc' and x['source'] == 'equip']
        if g:
            a(f"* **{r['user']}**: " + '; '.join(f"r{x['record']} (T{x['turn']}) {x['slot']}: {x['item']} (ATK {x.get('atk')}/MATK {x.get('matk')}/DEF {x.get('def_')}/MDEF {x.get('mdef')}, rank {x.get('rank')})" for x in g))
    a('')
    a('Gear dropped as loot (engine value_cp; none of it was equipped by the PC):')
    a('')
    for r in U:
        lo = [x for x in r['loot_objects'] if x.get('slot')]
        if lo:
            a(f"* **{r['user']}**: " + '; '.join(f"r{x['record']} {x['name']} ({x['slot']}, ATK {x['atk']}/DEF {x['def_']}/MDEF {x['mdef']}, {x['quality']}, {x['value_cp']} cp)" for x in lo))
    a('')
    a('Companion equipment (NPC sheets): ' + '; '.join(
        f"{r['user']} {x['who'].split('.')[-1]} {x['slot']} {x['item']} (ATK {x.get('atk')}/MATK {x.get('matk')}/DEF {x.get('def_')}/MDEF {x.get('mdef')})"
        for r in U for x in r['gear'] if x['who'] not in ('pc', None) and x['source'] == 'equip') + '.')
    a('')
    a('## 7. Skill progression (PC)')
    a('')
    a('| Run | Final proficiency per skill (P/pp) | PP events | Promotions | Stat points assigned |')
    a('|---|---|---:|---|---|')
    for r in U:
        fin = '; '.join(f"{k.split('.')[-1]} P{v.get('prof')}/{v.get('pp')}" for k, v in r['skill_final_pc'].items()) or '–'
        pr = '; '.join(f"{p['skill']} → P{p['to']['prof']}" for p in r['skill_promotions_pc']) or 'none'
        sa = Counter()
        for s in r['stat_assignments_pc']:
            sa[s['stat']] += s['amount']
        a(f"| {r['user']} | {fin} | {len(r['skill_progress_pc'])} | {pr} | {', '.join(f'{k}+{v}' for k, v in sa.items()) or '–'} |")
    a('')
    a('PP: +18 per fight for each skill used against a foe (`skill.progress`, why "an attack on a foe in enc…"); P1→P2 needs 50 pp '
      '(Basic Attack) or 75 pp (Flame Lance, Arcane Wave). No skill manual, stone, teacher or evolution offer occurred in any human run.')
    a('')
    a('## 8. Cross-run summary (natural user runs only)')
    a('')
    a(f"* Runs with any XP: {', '.join(C['runs_with_xp'])}.")
    a(f"* **XP per active real-time hour**: median {fmt(C['xp_per_active_realtime_hour']['median'])} "
      f"({', '.join(f'{k} {v}' for k, v in C['xp_per_active_realtime_hour']['per_run'].items())}).")
    a(f"* **XP per player input**: median {fmt(C['xp_per_player_input']['median'])} "
      f"({', '.join(f'{k} {v}' for k, v in C['xp_per_player_input']['per_run'].items())}).")
    a(f"* **XP per engine turn**: median {fmt(C['xp_per_engine_turn']['median'])} "
      f"({', '.join(f'{k} {v}' for k, v in C['xp_per_engine_turn']['per_run'].items())}).")
    a(f"* **XP per in-game hour**: median {fmt(C['xp_per_game_hour']['median'])} "
      f"({', '.join(f'{k} {v}' for k, v in C['xp_per_game_hour']['per_run'].items())}).")
    a(f"* XP by source over all natural runs: {C['xp_by_source_total']} → shares {C['xp_share']}. Runs with a turn-in: "
      + '; '.join(f"{k} combat {v['combat']} / quest {v['quest']}" for k, v in C['xp_share_runs_with_quest_turnin'].items()) + '.')
    a('')
    a('Level steps (from campaign start; turns = engine `turn.begun`, inputs = user messages incl. native #commands):')
    a('')
    a('| Step | n | Turns (per run) | Median turns | Inputs | Median inputs | Game min | Median active real-min |')
    a('|---|---:|---|---:|---|---:|---|---:|')
    for k, v in C['per_level_step'].items():
        a(f"| {k} | {v['n']} | {v['turns']} | {fmt(v['median_turns'])} | {v['inputs']} | {fmt(v['median_inputs'])} | {v['game_min']} | {fmt(v['median_active_min'])} |")
    a('')
    a('Note: multi-level jumps in one record give 0-turn steps (e.g. L2→L3 inside the same fight).')
    a('')
    a('Reaching L5 (turn / inputs / game min / active real min): ' +
      '; '.join(f"{k} T{v['turn']}/I{v['inputs']}/{v['game_min']}m/{fmt(v['active_min'])}rm" for k, v in C['reach_L5'].items()) + '.')
    a('')
    a(f"* Coin income total by source: {C['coin_income_total_by_source']}; expenses: {C['coin_expense_total_by_category']}.")
    a('* First income ≥ 50 cp (record, amount, game-min, active real-min): ' + '; '.join(
        f"{k} r{v['first_50cp_plus']['record']} +{v['first_50cp_plus']['delta']} {v['first_50cp_plus']['category']} @{v['first_50cp_plus']['game_min']}m/{fmt(v['first_50cp_plus']['active_min'])}rm"
        for k, v in C['first_income'].items() if v['first_50cp_plus']) + '.')
    a('* Guild board contracts seen (all runs, `quest.created`): ' + '; '.join(
        f"{k}: n={v['n']}, levels {v['levels']}, payout {v['payout_range'][0]}–{v['payout_range'][1]} cp, median {v['median_cp_per_level']} cp/level"
        for k, v in C['board_payouts'].items()) + '.')
    a('* Dungeon-floor clear contracts offered: ' + '; '.join(
        f"{d['run']} {d['id'].replace('quest.clear_', '')} L{d['level']} {d['qtype']} {d['payout_cp']} cp" for d in C['dungeon_clear_contracts']) + '.')
    a('* Income vs spend in the first in-game hours (≤180 / ≤360 / ≤720 game-min): ' +
      '; '.join(f"{k} " + '/'.join(f"+{v[h]['income']}−{v[h]['spend']}" for h in v) for k, v in C['income_vs_spend_first_game_hours'].items()) + '.')
    a('* Income vs spend in the first active real-time hours (≤60 / ≤120 / ≤240 active min): ' +
      '; '.join(f"{k} " + '/'.join(f"+{v[h]['income']}−{v[h]['spend']}" for h in v) for k, v in C['income_vs_spend_first_realtime'].items()) + '.')
    a(f"* Mechanical party present: {', '.join(C['runs_with_mechanical_party']) or 'none'}; encounters with allies {C['encounters_with_allies']} of {C['encounters_total']}.")
    a(f"* Follow-up fights (not the first of a run) preceded by a rest: {C['followup_fights_rest_before']['rest']}, without rest: {C['followup_fights_rest_before']['no_rest']}.")
    a(f"* Fights per rest overall: {fmt(C['fights_per_rest_overall'])}; per run: " +
      '; '.join(f"{k} {v['fights']}F/{v['rests']}R" for k, v in C['fights_and_rests'].items() if v['fights'] or v['rests']) + '.')
    a('* Rounds per fight by party size: ' + '; '.join(f"size {k}: n={v['n']} median {v['median']} (values {v['rounds']})" for k, v in C['rounds_by_party_size'].items()) + '.')
    a(f"* Encounter outcomes: {C['outcomes']}.")
    a('* Defeat XP per enemy level (engine `defeat_xp`/level) by build: ' +
      '; '.join(f"{k}: values {v['values']} (median {v['median']})" for k, v in C['defeat_xp_per_enemy_level_by_build'].items()) + '.')
    a('')
    M = data.get('model_runs_summary')
    if M:
        a('## 9. (b) Model-driven / prepared-start runs (OpenRouter) – separate data set')
        a('')
        a(M['note'])
        a('')
        a('| Run path | Build(s) | Start | New records | XP new (combat/quest/other) | Levels new | Coin Δ new | Fights new | Purchases new |')
        a('|---|---|---|---:|---|---|---:|---:|---|')
        for m in M['runs']:
            if not (m['xp_total_pc'] or m['encounters'] or m['purchases'] or m['synthetic']):
                continue
            xs = m['xp_by_source']
            a(f"| `{m['path']}` | {m['builds']} | {m['start']} | {m['records_counted']} | {xs.get('combat', 0)}/{xs.get('quest', 0)}/{xs.get('other', 0)} | "
              f"{m['levels']} | {m['coin_delta']:+d} | {m['encounters']} | {m['purchases'][:160]} |")
        a('')
        er = [m for m in M['runs'] if 'e-rank-263' in m.get('path', '')]
        if er:
            a('**E-rank chain (`openrouter-20261128-e-rank-263`, synthetic start).** Field is an AI fork (F-rank, 2 cp trail ration). '
              'E/Hunt then apply `e-fixture.json.gz`: +19 000 XP "Prepared E-rank test start" (PC L1→L20, Ossen +11 700 XP), '
              '+95 stat points on the PC, Proven guild rank, +1200 cp "Prepared test purchasing power", Flame Lance set to P5, resources set. '
              'Everything after that is played on top of the fixture:')
            a('')
            for m in er:
                bits = []
                for c in m['coin_events']:
                    bits.append(f"r{c['record']} {c['delta']:+d} cp {c['category']} ({(c['why'] or '')[:60]})")
                for e in m['encounter_detail']:
                    bits.append(f"{e['id']} PC L{e['pc_level']} party {e['party_size']} vs " + ', '.join(f"{n} L{lv}{' ' + t if t != 'normal' else ''}" for n, lv, t, _ in e['enemies'])
                                + f": {e['rounds']} rd, {e['outcome']}, XP pool {e['xp_pool']} → PC {e['xp_pc']}")
                for q in m['quest_xp']:
                    bits.append(f"quest {q['title']} L{q['quest_level']} {q['qtype']} {q['payout_cp']} cp, XP pool {q['pool']} → PC {q['pc_amount']}")
                for sp in m['skill_special']:
                    dd = sp.get('data') or {}
                    bits.append(f"{sp['special']} {dd.get('from', '')}→{dd.get('to', '') or (dd.get('profile') or {}).get('name', '')}")
                for g in m['gear_pc']:
                    if g['source'] == 'equip':
                        bits.append(f"equipped {g['item']} (MATK {g.get('matk')}, rank {g.get('rank')})")
                if bits:
                    a(f"* `{m['path'].split('/')[1]}` ({m['start']}): " + '; '.join(bits))
            a('')
        a('Aggregates over de-duplicated model-run records (not comparable with human runs; LLM player, scripted goals):')
        a('')
        for k, v in M['aggregates'].items():
            a(f"* {k}: {v}")
        a('')
    with open(path, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(L) + '\n')


# --------------------------------------------------------------------------------------
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--repo', required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--work', default=None, help='scratch dir for extracted archive members (never inside the repo)')
    ap.add_argument('--no-model-runs', action='store_true')
    args = ap.parse_args()
    repo = os.path.abspath(args.repo)
    out = os.path.abspath(args.out)
    work = os.path.abspath(args.work or os.path.join(out, '_work'))
    if work.startswith(repo + os.sep) or out.startswith(repo + os.sep):
        raise SystemExit('refusing to write inside the repository')
    os.makedirs(out, exist_ok=True)
    os.makedirs(work, exist_ok=True)

    user_runs = []
    for spec in USER_RUNS:
        records, chat, src = load_user_run(repo, work, spec)
        r = analyse(records, chat)
        r = OrderedDict([('key', spec['key']), ('user', spec['user']), ('folder', 'testrun_10b/' + spec['folder']),
                         ('category', 'a_natural_human_fresh_campaign'), ('note', spec['note']), ('source', src)] + list(r.items()))
        r['build_main'] = max(r['builds'], key=lambda b: (r['builds'][b], build_number(b)))
        r['build_list'] = sorted(r['builds'], key=build_number)
        if r['synthetic_markers'] or r['pc_sheet_injections']:
            r['category'] = 'b_injected_state'
        user_runs.append(r)

    data = OrderedDict(generated=dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'),
                       repo=repo, user_runs=user_runs)
    data['cross_run_user'] = cross_summary(user_runs)

    if not args.no_model_runs:
        model = collect_model_runs(repo)
        # order by build so roots precede forks; dedup inherited records
        # parents before children: a fork file contains its parent's records as a prefix, so
        # processing shorter files first attributes shared prefixes to the parent.
        model.sort(key=lambda m: (len(m.get('records') or []), m['path']))
        seen = set()
        user_keys = 0
        for spec, ur in zip(USER_RUNS, user_runs):
            recs_u, _, _ = load_user_run(repo, work, spec)
            for r in recs_u:
                seen.add((ur['seed'], evhash(r['events'])))
                user_keys += 1
        mruns = []
        agg_enc = []
        agg_xp = Counter(); agg_inc = Counter(); agg_exp = Counter(); agg_purch = []
        for m in model:
            if 'records' not in m:
                mruns.append(dict(path=m['path'], error=m.get('error')))
                continue
            recs = m['records']
            seed = None
            for r in recs:
                for e in r['events']:
                    if e.get('t') == 'campaign.started':
                        seed = (e.get('d') or {}).get('seed')
            new = set()
            for pos, r in enumerate(recs):
                k = (seed, evhash(r['events']))   # position-free: export layouts index records differently
                if k not in seen:
                    seen.add(k)
                    new.add(pos)
            res = analyse(recs, None, only_new=new)
            pref = m['meta'].get('PREFIX.json') or {}
            man = m['meta'].get('SOURCE_MANIFEST.json') or {}
            fixture = bool(res['synthetic_markers']) or 'e-rank-263' in m['path'] and not m['path'].split('/')[1].startswith('Field')
            fresh = bool(recs) and any(e.get('t') == 'campaign.started' for e in recs[0]['events']) and 0 in new
            has_parent = bool(pref) or bool(man.get('prefix')) or bool(man.get('parent')) or \
                os.path.exists(os.path.join(repo, 'testrun_10b', os.path.dirname(m['path']), 'parent-check.json.gz'))
            start = ('prepared_fixture' if fixture else
                     'fresh_campaign' if fresh and not has_parent else
                     'fork_of_prefix')
            entry = OrderedDict(path=m['path'], builds=','.join(str(build_number(b)) for b in sorted(res['builds'], key=build_number) if b) or '?',
                                start=start, model=man.get('model'), prefix=pref or man.get('prefix'),
                                records=res['records'], records_counted=res['records_counted'],
                                xp_total_pc=res['xp_total_pc'], xp_by_source=res['xp_by_source'],
                                levels=','.join(str(l['level']) for l in res['level_timeline']),
                                coin_delta=sum(c['delta'] for c in res['coin_events']),
                                coin_income=res['coin_income_by_source'], coin_expense=res['coin_expense_by_category'],
                                encounters=len(res['encounters']),
                                purchases='; '.join(f"{p['cp']}cp " + '+'.join(str(i['what']) for i in p['items']) for p in res['purchases']),
                                synthetic=res['synthetic_markers'][:3],
                                encounter_detail=[dict(id=e['id'], party_size=e['party_size'], enemies=[(x['name'], x['level'], x['type'], x['slot_role']) for x in e['enemies']],
                                                       rounds=e['rounds'], outcome=e['outcome'], xp_pool=e['xp_pool'], xp_pc=e['xp_pc'],
                                                       rest_before=e.get('rest_since_previous_fight'), pc_level=e['pc_level'])
                                                  for e in res['encounters']],
                                level_timeline=res['level_timeline'], dungeons=res['dungeons'], quest_xp=res['quest_xp'],
                                coin_events=res['coin_events'], purchases_detail=res['purchases'],
                                skill_promotions_pc=res['skill_promotions_pc'], skill_special=[s for s in res['skill_progress_pc'] if s.get('special')],
                                gear_pc=[g for g in res['gear'] if g['who'] == 'pc'])
            mruns.append(entry)
            if start != 'prepared_fixture':
                for k, v in res['xp_by_source'].items():
                    agg_xp[k] += v
                for k, v in res['coin_income_by_source'].items():
                    agg_inc[k] += v
                for k, v in res['coin_expense_by_category'].items():
                    agg_exp[k] += v
                agg_enc += res['encounters']
            agg_purch += [dict(run=m['path'], start=start, cp=p['cp'], items=p['items']) for p in res['purchases']]
        rb = defaultdict(list)
        for e in agg_enc:
            if e['rounds']:
                rb[e['party_size']].append(e['rounds'])
        aggregates = OrderedDict()
        aggregates['event files parsed'] = len(mruns)
        aggregates['records pre-seeded from the 14 user runs (forks of user chats do not re-count them)'] = user_keys
        aggregates['records counted as new across all model files'] = sum(x.get('records_counted', 0) for x in mruns)
        aggregates['XP by source (non-fixture, de-duplicated)'] = dict(agg_xp)
        aggregates['coin income by source (non-fixture)'] = dict(agg_inc)
        aggregates['coin expense by category (non-fixture)'] = dict(agg_exp)
        aggregates['encounters (non-fixture, de-duplicated)'] = len(agg_enc)
        aggregates['encounter outcomes'] = dict(Counter(e['outcome'] for e in agg_enc))
        aggregates['rounds by party size'] = {str(k): dict(n=len(v), median=med(v), mean=mean(v)) for k, v in sorted(rb.items())}
        aggregates['fights with rest before / without'] = (sum(1 for e in agg_enc if e.get('rest_since_previous_fight')),
                                                           sum(1 for e in agg_enc if e.get('rest_since_previous_fight') is False))
        aggregates['all purchases (incl. fixture runs)'] = '; '.join(
            f"{p['run'].split('/')[0][-12:]}{'/' + p['run'].split('/')[1] if p['run'].count('/') > 1 else ''} [{p['start']}] {p['cp']}cp "
            + '+'.join(f"{i['what']}" for i in p['items']) for p in agg_purch)
        data['model_runs_summary'] = OrderedDict(
            note='Same analyser over every `events.json.gz` / `engine-events.json.gz` below testrun_10b/openrouter-2026*. '
                 'Files are processed shortest-first (parents before forks); a record whose event list was already seen under the same '
                 'campaign seed (in a user run or an earlier model file) is not counted again, so each row shows only what that fork added. '
                 'No model file turned out to be an independent fresh campaign: all start from an imported user/AI chat prefix or reuse '
                 'a user-run seed with an identical campaign.started record. '
                 '"start": fresh_campaign = record 0 is a new campaign.started and no prefix manifest; fork_of_prefix = starts from an '
                 'imported chat/world prefix; prepared_fixture = injected XP/coins/stats (e-rank-263 E/Hunt chains). '
                 'Rows without any XP, fight, purchase or fixture marker are omitted from the table (still in JSON).',
            runs=mruns, aggregates=aggregates)

    with open(os.path.join(out, 'natural_runs.json'), 'w', encoding='utf-8') as fh:
        json.dump(data, fh, ensure_ascii=False, indent=1, default=str)
    write_markdown(os.path.join(out, 'NATURAL_SUMMARY.md'), data)
    print('wrote', os.path.join(out, 'natural_runs.json'), os.path.join(out, 'NATURAL_SUMMARY.md'))


if __name__ == '__main__':
    main()
