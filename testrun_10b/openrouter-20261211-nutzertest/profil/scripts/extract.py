"""Extract player messages + context from the archived user tests (read-only on sources).
Writes base records (automatic fields) and per-test review sheets to a work dir."""
import sys, json, re, html, os, collections
sys.path.insert(0, os.path.dirname(__file__))
from sources import TESTS, load, S, resolve, U18_GZ_265


def strip(x): return html.unescape(re.sub(r'<[^>]+>', '', x))

def panel_info(m):
    ex = m.get('extra') or {}
    dt = ex.get('display_text') or ''
    lines = [(c, strip(t).strip()) for c, t in re.findall(r'<div class="(avereth-system-line[^"]*)">(.*?)</div>', dt, re.S)]
    summ = [strip(x).strip() for x in re.findall(r'<summary>(.*?)</summary>', dt, re.S)]
    world = next((x for x in summ if x.startswith('World')), None)
    warn = [t for c, t in lines if 'warning' in c or t.startswith(('NOT ARRIVED', 'NOT TAKEN', 'ACTION NEEDS', 'NOT DONE'))]
    scene = [t for c, t in lines if t.startswith('ACTIVE SCENE')]
    keyl = [t for c, t in lines if t.startswith(('COMBAT START', 'COMBAT END', 'ENTERED', 'ENTER DUNGEON', 'CHECK', 'SEARCH', 'PURCHASE', 'SALE', 'SOLD', 'PAID', 'COIN', 'QUEST', 'LEVEL UP', 'RECOVERY', 'NOT ARRIVED', 'PRICE', 'LOOT', 'VISIBLE THREATS', 'SYSTEM —', 'Status:', 'DUNGEON', 'CLEARED', 'ARRIVED', 'OFFER', 'TRADE', 'DEATH', 'DEFEAT', 'FLED', 'Alaric: not possible'))]
    board = sum(1 for x in summ if x == 'Contract details')
    combat = any(x.startswith('⚔ COMBAT') for x in summ)
    sysmes = []
    if m.get('name') == 'Avereth System' or (ex.get('type') == 'comment'):
        sysmes = [m.get('mes', '')[:400]]
    return dict(world=world, warn=warn, scene=scene, key=keyl, board_cards=board, combat_hud=combat, sys=sysmes)

def hud_of(m):
    ex = m.get('extra') or {}
    ai = ex.get('avereth_action_input')
    text = m.get('mes', '')
    if ai:
        sel = ai.get('selection') or {}
        label = (ai.get('label') or '').strip()
        if ai.get('mode') == 'hud_free':
            mode = 'hud_free_text'
        elif text.strip() == label:
            mode = 'hud_button'
        else:
            mode = 'hud_with_text'
        return dict(hud=True, hud_mode=mode, hud_kind=sel.get('kind'), hud_label=label, hud_confidence='high',
                    hud_evidence='extra.avereth_action_input (mode=%s, selection.kind=%s); extra.avereth.ir.reason=%s' % (ai.get('mode'), sel.get('kind'), ((ex.get('avereth') or {}).get('ir') or {}).get('reason')))
    t = text.strip()
    if t.startswith('#'):
        low = t.lower()
        if re.match(r'#party (invite|accept) ', low) and re.search(r'\b(npc|party)\.[a-z0-9_.,]+', low):
            return dict(hud=True, hud_mode='hud_generated_command', hud_kind='party', hud_label=t, hud_confidence='medium-high',
                        hud_evidence='Befehl enthaelt interne Engine-IDs (npc./party.); Format identisch mit ui_party.js send([#party,act,value]); Spielerfeedback .265/.276 beschreibt Klick auf Einladen-Buttons/Checkboxen')
        if re.match(r'#rest \d+$', low) or low == '#party disband':
            return dict(hud=None, hud_mode='unknown', hud_kind='rest' if low.startswith('#rest') else 'party', hud_label=t, hud_confidence='unknown',
                        hud_evidence='Text identisch mit dem, was der Rast-/Party-Button erzeugt, aber ebenso tippbar; keine Metadaten -> unknown')
        return dict(hud=False, hud_mode='typed_command', hud_kind=None, hud_label=None, hud_confidence='high',
                    hud_evidence='#-Befehl ohne avereth_action_input; Kleinschreibung/Tippfehler und Spieleraussage (feedback .266/.276: tippt #assign selbst)')
    if ((ex.get('avereth') or {}).get('ir') or {}).get('reason') == 'creation':
        return dict(hud=False, hud_mode='typed_creation', hud_kind=None, hud_label=None, hud_confidence='medium',
                    hud_evidence='Charaktererstellung ohne action_input; Tippfehler wie "Flame LAnce"/"mage" sprechen fuer Tippen')
    return dict(hud=False, hud_mode='typed', hud_kind=None, hud_label=None, hud_confidence='high',
                hud_evidence='kein extra.avereth_action_input; ir.reason=%s' % (((ex.get('avereth') or {}).get('ir') or {}).get('reason')))

def user_info(m):
    av = (m.get('extra') or {}).get('avereth') or {}
    ir = av.get('ir') or {}
    acts = [(a.get('act'), (a.get('quote') or '')[:80]) for a in ir.get('acts') or []]
    res = []
    for e in av.get('events') or []:
        if e['t'] == 'cmd.resolved':
            d = e['d']; res.append((d.get('type'), d.get('status'), d.get('reason')))
    evt = collections.Counter(e['t'] for e in av.get('events') or [])
    sysline = None
    if av.get('command'):
        sysline = 'command-panel'
    return dict(ir_reason=ir.get('reason'), acts=acts, resolved=res,
                evts={k: v for k, v in evt.items() if k in ('encounter.started', 'encounter.ended', 'check.recorded', 'transaction.completed', 'quest.status', 'board.refreshed', 'scene.moved', 'coin.changed', 'offer.created', 'decision.opened', 'party.member', 'recovery', 'resource.changed')})

def gather(uid, build, folder, paths, extra_branch=None):
    msgs = load(paths)
    out = []
    users = [i for i, m in enumerate(msgs) if m.get('is_user')]
    for k, i in enumerate(users):
        m = msgs[i]
        prev_start = users[k-1] + 1 if k > 0 else 0
        nxt_end = users[k+1] if k + 1 < len(users) else len(msgs)
        prevs = [msgs[j] for j in range(prev_start, i)]
        nexts = [msgs[j] for j in range(i+1, nxt_end)]
        rec = dict(test=uid, build=build, folder=folder, idx=i, send_date=m.get('send_date'), text=m.get('mes', ''))
        rec.update(hud_of(m))
        rec.update(user_info(m))
        rec['edits'] = [dict(swipe=e.get('swipe'), text=e.get('text')) for e in m.get('avereth_edits') or []]
        # previous visible situation
        if prevs:
            p = prevs[-1]
            rec['prev_idx'] = i - 1
            rec['prev_tail'] = p.get('mes', '')[-700:]
            rec['prev_head'] = p.get('mes', '')[:300]
            rec['prev_panel'] = panel_info(p)
            rec['prev_name'] = p.get('name')
        nx = []
        for n in nexts:
            pi = panel_info(n)
            sw = n.get('swipes') or []
            nx.append(dict(idx=msgs.index(n), name=n.get('name'), head=n.get('mes', '')[:600], panel=pi, swipes=len(sw), swipe_id=n.get('swipe_id')))
        rec['next'] = nx
        rec['next_user_text'] = msgs[users[k+1]].get('mes', '') if k + 1 < len(users) else None
        rec['next_user_idx'] = users[k+1] if k + 1 < len(users) else None
        out.append(rec)
    return out

def collect():
    """Alle Spielernachrichten (inkl. Charaktererstellung) als Rohdatensaetze."""
    ALL = []
    for uid, build, folder, paths, desc in TESTS:
        recs = gather(uid, build, folder, paths)
        for r in recs:
            r['source_file'] = desc or resolve(paths[0])
            if uid == 'User21' and r['idx'] >= 49: r['source_file'] = paths[1]
            r['branch'] = 'aktiv'
        ALL.extend(recs)
    # User18 erster Upload (.265): spaeter verworfener Zweig M29-M35 (in .266 ab M29 neu gespielt)
    recs = gather('User18', '.265', 'user-20261128-163231-265', [lambda: S('u18a/chat.jsonl')])
    for r in recs:
        if r['idx'] >= 29:
            r['source_file'] = U18_GZ_265 + ' (Upload 3, .265; spaeter verworfener Zweig M29-M35)'
            r['branch'] = 'verworfen_u18_265'
            ALL.append(r)
    return ALL

if __name__ == '__main__':
    WORK = sys.argv[1] if len(sys.argv) > 1 else '/tmp/claude-0/s/304101778498/scratchpad/work'
    os.makedirs(WORK, exist_ok=True)
    ALL = collect()
    json.dump(ALL, open(os.path.join(WORK, 'base.json'), 'w'), ensure_ascii=False, indent=0)
    print(len(ALL))
