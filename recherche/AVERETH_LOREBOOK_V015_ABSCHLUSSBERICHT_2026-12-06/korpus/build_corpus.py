"""Builds the lorebook-activation corpus from Avereth play archives (read-only sources).

One JSON line per narrator generation (every stored reply and every swipe; plus captured narrator requests that left
no stored reply, flagged):
  {run, turn, msgIndex, swipe, messages:[last 4 ST-scanned chat messages, oldest first], bridgeKeys, sceneClass,
   sceneFlags, actualWI, actualWIEntries, checks, ...}

messages = SillyTavern's WI scan input before the generation: chat[:p] filtered like Generate() does
  (public/script.js:4496 coreChat = chat.filter(x => !x.is_system ...)), 'mes' as stored in chat.jsonl.
  With world_info_include_names (default true) ST scans `${name}: ${mes}` (script.js:4624).
bridgeKeys = product engine recomputation (fold_keys.mjs): foldChat(chat, u+1) -> loreKeys(state, content),
  exactly the call chain of prepareGeneration/turnBlock (src/host.js:318, :331). Cross-checked against the engine
  block header that the captured request carried.
actualWI = the system message of the captured narrator request that holds the lorebook entries (worldInfoBefore;
  all v0.14 entries are position 0). null when the run captured no request or the request had no lorebook text.

Usage: python3 -I build_corpus.py [--runs id,id,...] [--all]
"""
import difflib, json, os, re, subprocess, sys, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import avlog  # noqa: E402

HERE = os.path.dirname(os.path.abspath(__file__))
WORK = os.path.join(HERE, 'work')
OUT = os.path.join(HERE, 'out')
PRODUCT = '/home/user/dev/avereth-engine'
LOREBOOK = os.path.join(PRODUCT, 'lorebook/Avereth_World_Lore_v0.14.json')
T = '/home/user/Claude-AI-RPG-Game/testrun_10b/'
NAT = T + 'openrouter-20261202-282-naturserie/'


def nat(sec, ts):
    a = f'{NAT}{sec}/vollarchiv.tar.xz::openrouter-20261202-282-naturserie-{sec}/runner/{ts}-npc_pulse_test/'
    return a + 'chat.jsonl', a + 'chat-completions.jsonl'


NAT_A = [nat('a1-warrior', '20261202-015342Z'), nat('a2-warrior-fortsetzung', '20261202-025858Z'), nat('a3-warrior-fortsetzung', '20261202-042338Z')]
NAT_B = [nat('b1-mage', '20261202-021040Z'), nat('b2-mage-fortsetzung', '20261202-032237Z'), nat('b3-mage-fortsetzung', '20261202-045345Z')]
NAT_C = [nat('c1-rogue', '20261202-023600Z'), nat('c2-rogue-fortsetzung', '20261202-035459Z'), nat('c3-rogue-fortsetzung', '20261202-052858Z')]

# id -> chat (final, cumulative), request sources [(kind, [paths])], meta
REGISTRY = {
    'U25-284': dict(chat=T + 'user-20261203-033638-284/originals/chat.jsonl', req=[('stlog', [T + 'user-20261203-033638-284/originals/st_log_01.txt'])],
                    kind='personal', st='1.19.1', commit='unknown (build .284; review pin 0fe1ba53)'),
    'U24-283': dict(chat=T + 'user-20261202-204327-283/originals/chat.jsonl', req=[('stlog', [T + 'user-20261202-204327-283/originals/st_log_01.txt.gz'])],
                    kind='personal', st='1.19.1', commit='unknown (build .283)'),
    'U23-283': dict(chat=T + 'user-20261202-141141-283/originals/chat.jsonl', req=[('stlog', [T + 'user-20261202-141141-283/originals/st_log_01.txt.gz'])],
                    kind='personal', st='1.19.1', commit='unknown (build .283)'),
    'U22-277': dict(chat=T + 'user-20261130-195255-277/originals/chat.jsonl', req=[('stlog', [T + 'user-20261130-195255-277/originals/st_log_01.txt'])],
                    kind='personal', st='1.19.1', commit='unknown (build .277)'),
    'U21-276': dict(chat=T + 'user-20261130-143042-276/originals/chat.jsonl',
                    req=[('stlog', [T + f'user-20261130-143042-276/originals/st_log_0{i}.txt' for i in range(1, 7)])],
                    kind='personal', st='1.19.1', commit='unknown (build .276)'),
    'U20-270': dict(chat=T + 'user-20261129-173129-270/originals/chat.jsonl',
                    req=[('stlog_parts', [T + f'user-20261129-173129-270/originals/st-log/part-{i:02d}.bin' for i in range(20)])],
                    kind='personal', st='1.19.0', commit='unknown (build .270)'),
    'U17-263': dict(chat=T + 'user-20261128-051828-263/originals/chat.jsonl', req=[('stlog', [T + 'user-20261128-051828-263/originals/st-log.txt.gz'])],
                    kind='personal', st='1.19.0', commit='unknown (build .263)'),
    'NAT282-A-warrior': dict(chat=NAT_A[-1][0], req=[('jsonl', [x[1] for x in NAT_A])], kind='ai-natural', st='1.19.0', commit='920d1d7b (.282)'),
    'NAT282-B-mage': dict(chat=NAT_B[-1][0], req=[('jsonl', [x[1] for x in NAT_B])], kind='ai-natural', st='1.19.0', commit='920d1d7b (.282)'),
    'NAT282-C-rogue': dict(chat=NAT_C[-1][0], req=[('jsonl', [x[1] for x in NAT_C])], kind='ai-natural', st='1.19.0', commit='920d1d7b (.282)'),
}
for d, c in [('A-285-seed285', 'fcb0343e (.285)'), ('A-285-seed286', 'fcb0343e (.285)'), ('B-284-seed285', '0fe1ba53 (.284)'),
             ('B-284-seed286', '0fe1ba53 (.284)'), ('C-open-seed285', 'a22d03a5 (.285+open)'), ('C-open-seed286', 'a22d03a5 (.285+open)')]:
    b = T + 'openrouter-20261204-abc-reisearchitektur/' + d + '/'
    REGISTRY['ABC-' + d] = dict(chat=b + 'chat.jsonl.gz', req=[('jsonl', [b + 'chat-completions.jsonl.gz'])], kind='ai-travel', st='1.19.1', commit=c)
for d, c in [('A2-seed285', '61de352f'), ('A2-seed286', '61de352f'), ('C2-seed285b', 'caff68c4'), ('C2-seed286', 'caff68c4'),
             ('CM-seed285', 'bd870c47'), ('CM-seed286', 'bd870c47'), ('C2-seed285-abbruch', 'caff68c4')]:
    b = T + 'openrouter-20261204-abc2-langlauf/' + d + '/'
    REGISTRY['ABC2-' + d] = dict(chat=b + 'chat.jsonl.xz', req=[('jsonl', [b + 'chat-completions.jsonl.xz'])], kind='ai-travel', st='1.19.1', commit=c + ' (experiment/abc2-reise)')
for d, c in [('K2-seed289', '337acff1'), ('K2-seed290', '337acff1'), ('C2-seed289', 'caff68c4'), ('K1-seed287-explorativ', '53b5b8c5'),
             ('K1-seed288-explorativ', '53b5b8c5'), ('C2-seed290-abbruch145', 'caff68c4')]:
    b = T + 'openrouter-20261205-opt-reise/' + d + '/'
    REGISTRY['OPT-' + d] = dict(chat=b + 'chat.jsonl.xz', req=[('jsonl', [b + 'chat-completions.jsonl.xz'])], kind='ai-travel', st='1.19.1', commit=c + ' (experiment/abc2-reise)')

# ---------------------------------------------------------------- lorebook
LB = json.load(open(LOREBOOK, encoding='utf-8'))['entries']
ENTRIES = sorted(LB.values(), key=lambda e: e['uid'])
HEADERS = {}
for e in ENTRIES:
    h = e['content'].split('\n', 1)[0]
    assert h not in HEADERS, h
    HEADERS[h] = e
CONST_HEADERS = [e['content'].split('\n', 1)[0] for e in ENTRIES if e.get('constant')]


def norm(s):
    return (s or '').replace('\r\n', '\n').replace('\r', '\n').strip()


def wi_of_request(msgs):
    """The message holding the World Info (constant entries are always in it), and the entries found in it."""
    hits = [i for i, m in enumerate(msgs) if any(h in avlog.msg_text(m.get('content')) for h in CONST_HEADERS)]
    if not hits:
        return None, None, None
    i = hits[0]
    text = avlog.msg_text(msgs[i].get('content'))
    found = []
    for h, e in HEADERS.items():
        at = text.find(h)
        if at >= 0 and (at == 0 or text[at - 1] == '\n'):
            found.append((at, e))
    found.sort(key=lambda x: x[0])
    entries = []
    covered = 0
    for at, e in found:
        exact = text.startswith(e['content'], at)
        if exact:
            covered += len(e['content'])
        entries.append({'uid': e['uid'], 'comment': e['comment'], 'exactV014': exact})
    covered += max(0, len(found) - 1)  # '\n' joiners
    return {'msgIndex': i, 'role': msgs[i].get('role'), 'multipleMessages': len(hits) > 1}, text, \
        {'entries': entries, 'exactJoinV014': covered == len(text) and all(x['exactV014'] for x in entries)}


ENGINE_HEAD = re.compile(r'^\[AVERETH ENGINE[^\n]*?turn (\d+)\.')


def engine_block(msgs):
    for m in msgs:
        t = avlog.msg_text(m.get('content'))
        mm = ENGINE_HEAD.match(t)
        if mm:
            return int(mm.group(1)), t
    return None, None


def history_tail(msgs):
    """user/assistant messages of the request (the in-context chat history), oldest first."""
    return [norm(avlog.msg_text(m.get('content'))) for m in msgs if m.get('role') in ('user', 'assistant')]


# ---------------------------------------------------------------- loading
def load_chat(path):
    b = avlog.read_bytes_any(path).decode('utf-8')
    lines = [json.loads(x) for x in b.splitlines() if x.strip()]
    return b, lines[0], lines[1:]


def load_requests(spec):
    reqs = []
    for kind, paths in spec:
        if kind == 'jsonl':
            for p in paths:
                for r in avlog.requests_from_jsonl(avlog.read_bytes_any(p).decode('utf-8')):
                    r['source'] = p.split('/testrun_10b/')[-1]
                    reqs.append(r)
        else:
            if kind == 'stlog_parts':
                raw = b''.join(open(p, 'rb').read() for p in paths if os.path.exists(p))
                texts = [(paths[0].rsplit('/', 1)[0] + '/part-*.bin', avlog.decode_log(raw))]
            else:
                texts = [(p, avlog.decode_log(avlog.read_bytes_any(p))) for p in paths]
            for p, t in texts:
                rs, moji = avlog.requests_from_st_log(t)
                for r in rs:
                    r['source'] = p.split('/testrun_10b/')[-1]
                    r['moji'] = moji
                    reqs.append(r)
    for r in reqs:
        role = r.get('runner_role') or r['role']
        r['isNarrator'] = role == 'narrator' or (r['role'] == 'narrator' and role not in ('plan', 'extract', 'board', 'forge', 'player'))
    return reqs


def scene_class(row):
    if row['mode'] == 'creation':
        return 'creation'
    if row['encounter'] or row['outcomeKind'] == 'combat':
        return 'combat'
    if row['dungeon']:
        return 'dungeon'
    if row['travel']:
        return 'travel'
    guild = 'guild_hall' in (row['atTags'] or [])
    if guild and 'READS' in row['actions']:
        return 'guild_board'
    if guild:
        return 'guild'
    if row['settlement']:
        return 'town'
    return 'wilderness'


SPEECH = re.compile(r'["“”]|\b(ask|asks|asked|say|says|said|tell|tells|talk|talks|greet|reply|answer|chat)\b', re.I)


def build(run_id, cfg, emit=True):
    wd = os.path.join(WORK, run_id)
    os.makedirs(wd, exist_ok=True)
    raw, meta, chat = load_chat(cfg['chat'])
    cp = os.path.join(wd, 'chat.jsonl')
    open(cp, 'w', encoding='utf-8').write(raw)
    fp = os.path.join(wd, 'fold.json')
    res = subprocess.run(['node', os.path.join(HERE, 'fold_keys.mjs'), PRODUCT, cp, fp], capture_output=True, text=True)
    if res.returncode:
        raise RuntimeError(res.stderr[-2000:])
    rows = json.load(open(fp))['rows']
    os.remove(cp)  # the decompressed copy is only needed by node

    cs = None
    for e in (((chat[0].get('extra') or {}).get('avereth') or {}).get('events') or []):
        if e.get('t') == 'campaign.started':
            cs = e['d']
    reqs = load_requests(cfg['req']) if cfg.get('req') else []
    nar = [r for r in reqs if r['isNarrator']]
    for r in nar:
        r['engineTurn'], r['engineBlock'] = engine_block(r['messages'])
        r['respNorm'] = norm(r['response'])
        r['used'] = False
    by_resp = collections.defaultdict(list)
    for r in nar:
        if r['respNorm']:
            by_resp[r['respNorm']].append(r)

    gens = []
    prev_realm = None
    for row in rows:
        p = row['p']
        m = chat[p]
        swipes = m.get('swipes') if isinstance(m.get('swipes'), list) and m.get('swipes') else [m.get('mes')]
        messages = scan_messages(row, chat)
        realm = row['realmName']
        flags = {'travel': row['travel'], 'combat': bool(row['encounter'] or row['outcomeKind'] == 'combat'),
                 'dungeon': row['dungeon'], 'guild': 'guild_hall' in (row['atTags'] or []), 'board': 'READS' in row['actions'],
                 'town': row['settlement'], 'realm': realm, 'realmChange': prev_realm is not None and realm != prev_realm,
                 'speechHeuristic': bool(SPEECH.search(chat[row['u']].get('mes') or ''))}
        prev_realm = realm
        for k, text in enumerate(swipes):
            req = None
            how = None
            cands = [r for r in by_resp.get(norm(text), []) if not r['used']]
            if cands:
                req, how = cands[0], 'response-exact'
            elif nar:
                same = [r for r in nar if not r['used'] and r['engineTurn'] == row['turn'] and r['respNorm']]
                if same:
                    best = max(same, key=lambda r: difflib.SequenceMatcher(None, r['respNorm'][:1500], norm(text)[:1500]).ratio())
                    ratio = difflib.SequenceMatcher(None, best['respNorm'][:1500], norm(text)[:1500]).ratio()
                    if ratio >= 0.6:
                        req, how = best, f'turn+similar({ratio:.2f})'
            if req:
                req['used'] = True
            gens.append(make_gen(run_id, cfg, row, p, k, len(swipes), messages, flags, req, how, text))

    # narrator requests that left no stored reply (aborted, failed, repaired, replaced): same prefix as their turn
    rows_by_turn = {}
    for row in rows:
        rows_by_turn.setdefault(row['turn'], row)
    for r in nar:
        if r['used']:
            continue
        row = rows_by_turn.get(r['engineTurn'])
        if not row:
            gens.append({'run': run_id, 'turn': r['engineTurn'], 'msgIndex': None, 'swipe': None, 'storedReply': False,
                         'messages': None, 'bridgeKeys': None, 'sceneClass': None, 'actualWI': wi_of_request(r['messages'])[1],
                         'checks': {'note': 'narrator request without a matching chat turn'}, 'request': {'source': r['source'], 'line': r['line']}})
            continue
        p = row['p']
        messages = scan_messages(row, chat)
        g = make_gen(run_id, cfg, row, p, None, None, messages, None, r, 'unstored', None)
        g['storedReply'] = False
        gens.append(g)

    gens.sort(key=lambda g: (g['msgIndex'] if g['msgIndex'] is not None else 10 ** 9, g['swipe'] if g['swipe'] is not None else 99))
    # flags for unstored generations: copy from their stored sibling
    flag_by_p = {g['msgIndex']: g.get('sceneFlags') for g in gens if g.get('sceneFlags')}
    for g in gens:
        if g.get('sceneFlags') is None and g['msgIndex'] in flag_by_p:
            g['sceneFlags'] = flag_by_p[g['msgIndex']]
    stats = summarize(run_id, cfg, meta, cs, chat, rows, reqs, nar, gens)
    if emit:
        os.makedirs(OUT, exist_ok=True)
        with open(os.path.join(OUT, run_id + '.jsonl'), 'w', encoding='utf-8') as f:
            for g in gens:
                f.write(json.dumps(g, ensure_ascii=False) + '\n')
    return stats, gens


def scan_messages(row, chat, n=4):
    """The last n messages of the WI scan input (projected coreChat), oldest first; storedMes only where the projection
    changed the text (an '[ENGINE: ...]' mark or a stripped tracker block)."""
    out = []
    for x in row['scan'][-n:]:
        d = {'i': x['i'], 'name': x['name'], 'is_user': x['is_user'], 'mes': x['mes']}
        if x['changed']:
            d['storedMes'] = chat[x['i']].get('mes')
        out.append(d)
    return out


def make_gen(run_id, cfg, row, p, k, n, messages, flags, req, how, text):
    g = {'run': run_id, 'turn': row['turn'], 'msgIndex': p, 'playerIndex': row['u'], 'swipe': k, 'nSwipes': n,
         'storedReply': True, 'messages': messages, 'bridgeKeys': row['bridgeKeys'], 'sceneClass': scene_class(row),
         'sceneFlags': flags, 'place': {'at': row['at'], 'atName': row['atName'], 'chain': row['chain']},
         'actualWI': None, 'actualWIEntries': None, 'checks': {'scanCount': row['scanCount'], 'projection': row['projection']}, 'request': None}
    if row['errors'] or row['failures']:
        g['checks']['foldProblems'] = {'errors': row['errors'], 'failures': row['failures']}
    if req:
        info, text_wi, ent = wi_of_request(req['messages'])
        g['actualWI'] = text_wi
        g['actualWIEntries'] = ent and [e['uid'] for e in ent['entries']]
        g['request'] = {'source': req['source'], 'line': req['line'], 'match': how, 'model': req.get('model')}
        g['checks']['wi'] = None if not info else {**info, 'exactJoinV014': ent['exactJoinV014'],
                                                    'notExactV014': [e['uid'] for e in ent['entries'] if not e['exactV014']]}
        g['checks']['engineTurn'] = req['engineTurn']
        g['checks']['turnMatches'] = req['engineTurn'] == row['turn']
        hist = history_tail(req['messages'])
        ours = [norm(x['mes']) for x in messages]
        # the request's history may be cut by the context budget; compare the common tail
        nmatch = sum(1 for a, b in zip(reversed(ours), reversed(hist)) if a == b)
        g['checks']['historyTailExact'] = f'{nmatch}/{min(len(ours), len(hist))}'
        g['checks']['historyCount'] = {'projection': row['scanCount'], 'request': len(hist)}
        if nmatch < min(len(ours), len(hist)):
            g['requestHistoryTail'] = [avlog.msg_text(m.get('content')) for m in req['messages'] if m.get('role') in ('user', 'assistant')][-len(ours):]
        eb = req['engineBlock'] or ''
        head = '\n'.join(eb.split('\n')[:6])
        g['checks']['bridgeKeysInEngineHeader'] = all(k in head for k in row['bridgeKeys']) if eb else None
        g['checks']['bridgeKeysStrict'] = strict_bridge(eb, row['bridgeKeys']) if eb else None
    return g


def strict_bridge(eb, keys):
    """Header line 2 is '<clock> | <scene node name>[, <realm>][ — place] | mode: ...' (src/context.js:1024), built from
    the same scene node and realm as loreKeys; the town of a site stands in the WHERE line as '(<town>)'."""
    lines = eb.split('\n')
    if len(lines) < 2 or ' | ' not in lines[1] or not keys:
        return None
    seg = lines[1].split(' | ')[1]
    where = next((x for x in lines if x.startswith('WHERE')), '')
    realm_ok = seg.endswith(', ' + keys[0]) or (', ' + keys[0] + ' — ') in seg or seg == keys[0] or seg.startswith(keys[0] + ' — ')
    place_ok = seg.startswith(keys[-1])
    town_ok = len(keys) < 3 or ('(' + keys[1] + ')') in where or ('(' + keys[1] + ').') in where
    return bool(realm_ok and place_ok and town_ok)


def summarize(run_id, cfg, meta, cs, chat, rows, reqs, nar, gens):
    sc = collections.Counter(g['sceneClass'] for g in gens if g.get('storedReply'))
    realms = []
    for r in rows:
        if r['realmName'] and (not realms or realms[-1] != r['realmName']):
            realms.append(r['realmName'])
    wi = [g for g in gens if g.get('actualWI')]
    chk = collections.Counter()
    for g in gens:
        c = g.get('checks') or {}
        if 'historyTailExact' in c:
            a, b = c['historyTailExact'].split('/')
            chk['histFull' if a == b else 'histPartial'] += 1
            hc = c.get('historyCount') or {}
            chk['histCountEqual' if hc.get('projection') == hc.get('request') else 'histCountDiff'] += 1
        if any('storedMes' in m for m in (g.get('messages') or [])):
            chk['scanTextDiffersFromStored'] += 1
        if c.get('bridgeKeysInEngineHeader') is True:
            chk['bridgeOK'] += 1
        elif c.get('bridgeKeysInEngineHeader') is False:
            chk['bridgeMismatch'] += 1
        if c.get('bridgeKeysStrict') is True:
            chk['bridgeStrictOK'] += 1
        elif c.get('bridgeKeysStrict') is False:
            chk['bridgeStrictFail'] += 1
        if c.get('turnMatches') is False:
            chk['turnMismatch'] += 1
        if (c.get('wi') or {}).get('exactJoinV014'):
            chk['wiExactV014'] += 1
        if c.get('foldProblems'):
            chk['foldProblems'] += 1
    dates = [m.get('send_date', '') for m in chat if isinstance(m.get('send_date'), str) and m.get('send_date', '')[:2] == '20']
    return {
        'run': run_id, 'kind': cfg['kind'], 'st': cfg['st'], 'commit': cfg['commit'],
        'chat': cfg['chat'].split('/testrun_10b/')[-1],
        'runtime': cs and cs.get('runtime'), 'campaignBuild': cs and cs.get('engine_version'), 'seed': cs and cs.get('seed'),
        'firstDate': dates[0][:10] if dates else None,
        'messages': len(chat), 'narratorReplies': len(rows), 'swipesExtra': sum(max(0, r['nSwipes'] - 1) for r in rows),
        'generationsStored': sum(1 for g in gens if g.get('storedReply')), 'generationsUnstored': sum(1 for g in gens if not g.get('storedReply')),
        'requests': len(reqs), 'narratorRequests': len(nar), 'narratorRequestsWithWI': sum(1 for r in nar if wi_of_request(r['messages'])[0]),
        'gensWithActualWI': len(wi), 'sceneClasses': dict(sc), 'realmSequence': realms,
        'dungeons': sorted({r['dungeon'] for r in rows if r['dungeon']}), 'towns': sorted({r['settlement'] for r in rows if r['settlement']}),
        'checks': dict(chk),
    }


if __name__ == '__main__':
    ids = list(REGISTRY)
    if '--runs' in sys.argv:
        ids = sys.argv[sys.argv.index('--runs') + 1].split(',')
    emit = '--no-emit' not in sys.argv
    allstats = []
    for rid in ids:
        st, gens = build(rid, REGISTRY[rid], emit=emit)
        allstats.append(st)
        print(json.dumps(st, ensure_ascii=False))
    os.makedirs(OUT, exist_ok=True)
    name = 'survey.json' if len(ids) == len(REGISTRY) else 'survey_partial.json'
    json.dump(allstats, open(os.path.join(OUT, name), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
