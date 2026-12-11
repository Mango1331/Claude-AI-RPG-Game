"""Baut /home/user/lab/profil/messages.jsonl: ein Datensatz pro Spielernachricht
(ohne Charaktererstellung). Automatische Felder aus den Chatexporten (extract.py,
features.py), manuelle Felder aus annot/*.py.

Aufruf:  python3 -I /home/user/lab/profil/scripts/build.py [ausgabe.jsonl]

Handlungszaehlregel (Feld 'actions', manuell):
 1. Jede eigenstaendige spielrelevante Operation zaehlt 1: Reiseschritt mit eigenem Ziel
    (inkl. Betreten/Verlassen), Objektinteraktion (Brett lesen, untersuchen, durchsuchen,
    nehmen, oeffnen), Transaktionsschritt (zahlen/kaufen/verkaufen/annehmen/Gebot erfragen),
    Auftragsoperation (annehmen/abgeben/abbrechen), Kampfaktion (Skill; ein zusaetzlicher
    Nebenzug wie Zurueckweichen zaehlt extra; Flucht), Rast/Schlaf, Ausruestungswechsel,
    Systembefehl, kommunikativer Akt (je Adressat und Zweck: vorstellen/anmelden, fragen,
    eine Frage/ein Angebot beantworten, taktische Anweisung, Vorschlag).
 2. Nicht gezaehlt: Gesten und Art und Weise (laecheln, Hand geben, winken, Schulterzucken,
    Stab bereit, Schleichen als Gangart, Warten/Anstellen), Hoeflichkeit (Dank, Gruss beim
    Abschied, Entschuldigung), Wegpunkte derselben Route, Wiederholung der HUD-Aktion im Text.
 3. Nicken/Kopfschuetteln zaehlt nur als Antwort (1), wenn unmittelbar vorher eine Frage
    oder ein Angebot an ihn ging, sonst 0; faellt die Antwort mit der Handlung zusammen
    (\"the board *look at the questboard*\"), zaehlt beides zusammen 1.
 4. HUD-Button = 1, Haupt+Nebenzug-Kombination (\"-> Zurueckweichen\") = 2; HUD + eigener
    Text = HUD-Aktion + im Text zusaetzlich genannte, eigenstaendige Akte.
 5. Abschluss der Registrierung (zahlen + Stein + fertig) = 1.
"""
import sys, os, json, glob, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import extract, features
from sources import HUD_ERA

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(HERE), 'messages.jsonl')

CAT = {'travel': 'travel', 'talk': 'talk/info', 'trade': 'trade/pay', 'guild': 'guild/board',
       'quest': 'quest accept/turn-in', 'combat': 'combat', 'explore': 'explore/search/take',
       'rest': 'rest', 'meta': 'meta/OOC', 'other': 'other'}
OUTC = {'S': 'success', 'F': 'success_but_check_failed', 'P': 'partial',
        'R': 'refusal_or_clarification', 'N': 'no_reply'}
REAC = {'W': 'continues_new_action', 'G': 'retry_same', 'U': 'rephrase', 'A': 'split_or_simplify',
        'X': 'give_up_or_change_plan', 'H': 'switch_to_hud_control', 'E': 'edit', 'SW': 'swipe_regenerate',
        'D': 'delete_and_resend_branch', 'END': 'test_end'}

def load_annotations():
    A = {}
    for p in sorted(glob.glob(os.path.join(HERE, 'annot', '*.py'))):
        ns = {}
        exec(open(p, encoding='utf-8').read(), ns)
        for k, v in ns['A'].items():
            key = (k[0], k[1], 'verworfen_u18_265' if len(k) > 2 else 'aktiv')
            assert key not in A, key
            A[key] = v
    return A

def outcome_evidence(r):
    ev = []
    for st in r.get('resolved') or []:
        if st[1] not in ('authorized', 'resolved'):
            ev.append('cmd.resolved %s: %s%s' % (st[0], st[1], (' (%s)' % st[2]) if st[2] else ''))
    for n in r.get('next') or []:
        p = n['panel']
        ev += ['panel: ' + w[:160] for w in p['warn']]
        for k in p['key']:
            if k.startswith(('CHECK', 'SEARCH', 'Alaric: not possible')):
                ev.append('panel: ' + k[:230])
        for s in p['sys']:
            low = s.lower()
            if any(x in low for x in ('unknown command', 'not applied', 'no item called', 'clarify', 'not executed', 'not possible')):
                ev.append('system: ' + s.replace('\n', ' ')[:160])
        if n['swipes'] > 1:
            ev.append('reply swipes: %d (aktiv: %s)' % (n['swipes'], n.get('swipe_id')))
    return ev

def main():
    base = extract.collect()
    A = load_annotations()
    out, missing, used = [], [], set()
    for r in base:
        if r.get('ir_reason') == 'creation' or r['idx'] < 5:
            continue
        key = (r['test'], r['idx'], r['branch'])
        if key not in A:
            missing.append(key); continue
        used.add(key)
        sit, cat, cat2, actions, oc, rc, note = A[key]
        t = r['text']
        pw = features.player_written(r['hud_mode'])
        st = features.style(t, r['hud_mode'])
        acts = [a for a in (r.get('acts') or []) if a[0]]
        rec = collections.OrderedDict(
            test=r['test'], build=r['build'], hud_era=r['test'] in HUD_ERA, folder=r['folder'],
            source_file=r['source_file'], branch=r['branch'], index=r['idx'], send_date=r.get('send_date'),
            text=t, player_written=pw,
            chars=len(t), words=features.words(t), sentences=features.sentences(t) if pw is not False else 0,
            language=features.language(t, r['hud_mode']),
            **st,
            typos=features.typos(t), capitalization_irregular=features.caps_irregular(t),
            actions=actions, planner_acts=len(acts), planner_act_types=[a[0] for a in acts],
            category=CAT[cat], category_secondary=[CAT[c] for c in cat2],
            hud_control={True: 'yes', False: 'no', None: 'unknown'}[r['hud']], hud_mode=r['hud_mode'],
            hud_kind=r.get('hud_kind'), hud_label=r.get('hud_label'), hud_confidence=r['hud_confidence'],
            hud_evidence=r['hud_evidence'],
            situation_before=sit,
            outcome=OUTC[oc], outcome_code=oc, outcome_evidence=outcome_evidence(r),
            reaction=REAC[rc], reaction_code=rc,
            next_player_index=r.get('next_user_idx'),
            next_player_text=(r.get('next_user_text') or '')[:200] or None,
            reply_swipes=max([n['swipes'] for n in r.get('next') or []] or [0]),
            edited=bool(r.get('edits')), edit_originals=[e['text'] for e in r.get('edits') or []],
            note=note,
        )
        out.append(rec)
    unused = sorted(set(A) - used)
    with open(OUT, 'w', encoding='utf-8') as f:
        for rec in out:
            f.write(json.dumps(rec, ensure_ascii=False) + '\n')
    print('records', len(out), 'missing annotations', missing, 'unused annotations', unused)

if __name__ == '__main__':
    main()
