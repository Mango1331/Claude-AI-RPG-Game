"""Profiltreue neuer Laeufe (Nutzertest 11.12.2026, §10.1): dieselben Merkmale wie stats.py (features.py, extract.py),
gemessen an den Spielernachrichten eines Laufs (chat.jsonl), ohne Charaktererstellung, ohne manuelle Annotation.
Vergleich mit den Pools des Menschen (profil, holdout, HUD-Aera) und dem bisherigen LLM-Spieler (M3-Laeufe).
Aufruf: python3 -I /home/user/lab/profil/scripts/fidelity.py <lab-runs-dir> <run-id> [...] > fidelity.json"""
import sys, os, json, glob
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import extract, features
from sources import load
from stats import summarize

KEYS = ['inputs', 'prose', 'commands', 'hud_share', 'hud_buttons', 'hud_with_text', 'chars_median', 'chars_p75', 'chars_p90', 'words_median',
        'sentences_mean', 'asterisk_share', 'quoted_share', 'starts_lower_share', 'i_lower_share', 'apostrophe_used_per_msg',
        'apostrophe_dropped_per_msg', 'planner_acts_mean_prose']

def records(chat):
    msgs = load([chat])
    R = []
    for i, m in enumerate(msgs):
        if not m.get('is_user'): continue
        h = extract.hud_of(m); u = extract.user_info(m)
        if u['ir_reason'] == 'creation': continue
        t = m.get('mes', '')
        pw = features.player_written(h['hud_mode'])
        r = dict(index=i, text=t, player_written=pw, chars=len(t), words=features.words(t),
                 sentences=features.sentences(t) if pw is not False else 0, language=features.language(t, h['hud_mode']),
                 typos=features.typos(t), planner_acts=len([a for a in u['acts'] if a[0]]),
                 hud_control={True: 'yes', False: 'no', None: 'unknown'}[h['hud']], hud_mode=h['hud_mode'], hud_kind=h['hud_kind'])
        r.update(features.style(t, h['hud_mode']))
        R.append(r)
    return R

def main():
    runs_dir, ids = sys.argv[1], sys.argv[2:]
    ref = json.load(open(os.path.join(os.path.dirname(HERE), 'stats.json')))
    out = {'reference': {k: {x: ref['pools'][k].get(x) for x in KEYS} for k in ('profil', 'profil_hud_era', 'holdout', 'holdout_hud_era')},
           'old_llm_pooled': {x: ref['llm']['pooled_3_manual'].get(x) for x in KEYS}, 'runs': {}}
    allR = []
    for rid in ids:
        chats = glob.glob(os.path.join(runs_dir, rid, '*', 'chat.jsonl'))
        if not chats: out['runs'][rid] = {'missing': True}; continue
        R = records(chats[0])
        allR += R
        s = summarize(R, manual=False)
        out['runs'][rid] = {x: s.get(x) for x in KEYS}
        # hud_share oben zaehlt nur Nachrichten mit extra.avereth_action_input (vom HUD komponierte Aktion). Bedienelemente,
        # die der Runner klickt (pay:, quest:, open:combat-start, take: ...), stehen nur in run.json turns[].via
        # ('mixed' = Klick plus getippte Worte, 'hud' = nur Klick). runner_hud zaehlt diese Zuege nach der Erstellung.
        rj = os.path.join(os.path.dirname(chats[0]), 'run.json')
        if os.path.exists(rj):
            turns = json.load(open(rj)).get('turns', [])
            created = sum(1 for m in load([chats[0]]) if m.get('is_user') and extract.user_info(m)['ir_reason'] == 'creation')
            rest = turns[created:]
            via = [t.get('via') for t in rest]
            out['runs'][rid]['runner_hud'] = {'turns': len(rest), 'hud_only': via.count('hud'), 'mixed': via.count('mixed'),
                                              'text': via.count('text'),
                                              'share': round((via.count('hud') + via.count('mixed')) / len(rest), 3) if rest else None}
    if allR:
        s = summarize(allR, manual=False)
        out['pooled'] = {x: s.get(x) for x in KEYS}
    print(json.dumps(out, indent=1, ensure_ascii=False))

if __name__ == '__main__':
    main()
