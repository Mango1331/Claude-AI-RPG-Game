"""Kennzahlen fuer ANALYSE.md: Menschliche Tests (messages.jsonl) und LLM-Laeufe (naturtest M3).
Aufruf: python3 -I /home/user/lab/profil/scripts/stats.py  -> /home/user/lab/profil/stats.json + Markdown auf stdout
Perzentile: lineare Interpolation (wie numpy 'linear'). Stilwerte nur ueber selbst geschriebene Prosa
(player_written und kein #-Befehl). Gepoolte Werte nur ueber den aktiven Zweig (ohne verworfenen User18-.265-Zweig)."""
import sys, os, json, glob, collections, statistics
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import extract, features
from sources import load, HUD_ERA

ROOT = os.path.dirname(HERE)
CAT = {'travel': 'travel', 'talk': 'talk/info', 'trade': 'trade/pay', 'guild': 'guild/board', 'quest': 'quest accept/turn-in',
       'combat': 'combat', 'explore': 'explore/search/take', 'rest': 'rest', 'meta': 'meta/OOC', 'other': 'other'}
CATS = list(CAT.values())
LLM_RUNS = ['M3-W-32063', 'M3-R-32061-T1', 'M3-M-32059-T1', 'M3-M-32045']
# Split-Vorschlag (Begruendung in ANALYSE.md, Abschnitt 13)
HOLDOUT = {'User24', 'User26', 'User16'}

def pct(xs, q):
    xs = sorted(xs)
    if not xs: return None
    k = (len(xs) - 1) * q
    f = int(k); c = min(f + 1, len(xs) - 1)
    return round(xs[f] + (xs[c] - xs[f]) * (k - f), 1)

def is_prose(r):
    return r['player_written'] is True and not r['text'].strip().startswith('#')

def summarize(R, manual=True):
    n = len(R)
    prose = [r for r in R if is_prose(r)]
    cmds = [r for r in R if r['text'].strip().startswith('#')]
    hud_yes = [r for r in R if r['hud_control'] == 'yes']
    hud_btn = [r for r in R if r['hud_mode'] == 'hud_button']
    hud_txt = [r for r in R if r['hud_mode'] in ('hud_with_text', 'hud_free_text')]
    hud_unk = [r for r in R if r['hud_control'] == 'unknown']
    ch = [r['chars'] for r in prose]; wo = [r['words'] for r in prose]; se = [r['sentences'] for r in prose]
    s = collections.OrderedDict(
        inputs=n, prose=len(prose), commands=len(cmds),
        hud_share=round(len(hud_yes) / n, 3) if n else None, hud_buttons=len(hud_btn), hud_with_text=len(hud_txt), hud_unknown=len(hud_unk),
        chars_p25=pct(ch, .25), chars_median=pct(ch, .5), chars_p75=pct(ch, .75), chars_p90=pct(ch, .9), chars_max=max(ch) if ch else None,
        words_p25=pct(wo, .25), words_median=pct(wo, .5), words_p75=pct(wo, .75), words_p90=pct(wo, .9),
        sentences_median=pct(se, .5), sentences_mean=round(statistics.mean(se), 2) if se else None,
        asterisk_share=round(sum(r['asterisk_action'] for r in prose) / len(prose), 3) if prose else None,
        quoted_share=round(sum(r['quoted_dialogue'] for r in prose) / len(prose), 3) if prose else None,
        speech_style={k: round(v / len(prose), 3) for k, v in collections.Counter(r['speech_style'] for r in prose).items()} if prose else None,
        starts_lower_share=round(sum(r['starts_lowercase'] for r in prose) / len(prose), 3) if prose else None,
        i_lower_share=round(sum(r['pronoun_i_lower'] for r in prose) / max(1, sum(r['pronoun_i_lower'] + r['pronoun_I_upper'] for r in prose)), 3) if prose else None,
        i_verb_start_share=round(sum(r['i_verb_start'] for r in prose) / len(prose), 3) if prose else None,
        apostrophe_dropped_per_msg=round(sum(r['apostrophe_dropped'] for r in prose) / len(prose), 2) if prose else None,
        apostrophe_used_per_msg=round(sum(r['apostrophe_used'] for r in prose) / len(prose), 2) if prose else None,
        typos_per_100_words=round(100 * sum(len(r['typos']) for r in prose) / max(1, sum(wo)), 2) if prose else None,
        german_msgs=sum(1 for r in prose if r['language'] in ('de', 'mixed')),
        planner_acts_mean_prose=round(statistics.mean([r['planner_acts'] for r in prose]), 2) if prose else None,
    )
    if manual:
        A = [r['actions'] for r in R]; AP = [r['actions'] for r in prose]
        dist = collections.Counter(min(a, 4) for a in A)
        s.update(actions_mean=round(statistics.mean(A), 2), actions_median=pct(A, .5),
                 actions_mean_prose=round(statistics.mean(AP), 2) if AP else None,
                 actions_dist={('4+' if k == 4 else str(k)): dist[k] for k in sorted(dist)},
                 multi_action_share_prose=round(sum(a >= 2 for a in AP) / len(AP), 3) if AP else None,
                 categories={c: round(sum(r['category'] == c for r in R) / n, 3) for c in CATS})
    return s

def human():
    R = [json.loads(l) for l in open(os.path.join(ROOT, 'messages.jsonl'), encoding='utf-8')]
    act = [r for r in R if r['branch'] == 'aktiv']
    out = collections.OrderedDict()
    for t in sorted(set(r['test'] for r in act)):
        out[t] = summarize([r for r in act if r['test'] == t]); out[t]['build'] = next(r['build'] for r in act if r['test'] == t)
    pools = collections.OrderedDict(
        hud_era=summarize([r for r in act if r['hud_era']]),
        older=summarize([r for r in act if not r['hud_era']]),
        all=summarize(act),
        profil=summarize([r for r in act if r['test'] not in HOLDOUT]),
        profil_hud_era=summarize([r for r in act if r['test'] not in HOLDOUT and r['hud_era']]),
        holdout=summarize([r for r in act if r['test'] in HOLDOUT]),
        holdout_hud_era=summarize([r for r in act if r['test'] in HOLDOUT and r['hud_era']]))
    oc = collections.OrderedDict()
    for name, sub in (('hud_era', [r for r in R if r['hud_era']]), ('older', [r for r in R if not r['hud_era']]), ('all', R)):
        oc[name] = dict(outcomes=dict(collections.Counter(r['outcome_code'] for r in sub)),
                        reaction_after_fail=dict(collections.Counter(r['reaction_code'] for r in sub if r['outcome_code'] in ('R', 'P', 'N'))),
                        hud_modes=dict(collections.Counter(r['hud_mode'] for r in sub)),
                        hud_kinds=dict(collections.Counter(r['hud_kind'] for r in sub if r['hud_control'] == 'yes')))
    # Abgleich manuelle Handlungszahl vs. Planner-Akte (nur getippte Prosa, die der Planner gelesen hat)
    pp = [r for r in act if is_prose(r) and r['hud_mode'] == 'typed']
    agree = dict(n=len(pp), manual_mean=round(statistics.mean(r['actions'] for r in pp), 2),
                 planner_mean=round(statistics.mean(r['planner_acts'] for r in pp), 2),
                 equal_share=round(sum(r['actions'] == r['planner_acts'] for r in pp) / len(pp), 3))
    return R, out, pools, oc, agree

def llm_records(run):
    p = glob.glob('/home/user/lab/naturtest/runs/%s/*/chat.jsonl' % run)[0]
    msgs = load([p])
    man = {}
    f = os.path.join(HERE, 'annot_llm', run.lower().replace('-', '_') + '.py')
    if os.path.exists(f):
        ns = {}; exec(open(f, encoding='utf-8').read(), ns); man = ns['A']
    R = []
    for i, m in enumerate(msgs):
        if not m.get('is_user'): continue
        h = extract.hud_of(m); u = extract.user_info(m)
        if u['ir_reason'] == 'creation': continue
        t = m.get('mes', '')
        pw = features.player_written(h['hud_mode'])
        r = dict(run=run, index=i, text=t, player_written=pw, chars=len(t), words=features.words(t),
                 sentences=features.sentences(t) if pw is not False else 0, language=features.language(t, h['hud_mode']),
                 typos=features.typos(t), planner_acts=len([a for a in u['acts'] if a[0]]),
                 hud_control={True: 'yes', False: 'no', None: 'unknown'}[h['hud']], hud_mode=h['hud_mode'], hud_kind=h['hud_kind'],
                 hud_ai_mode=((m.get('extra') or {}).get('avereth_action_input') or {}).get('mode'))
        r.update(features.style(t, h['hud_mode']))
        if man:
            c, a = man[i]; r['category'] = CAT[c]; r['actions'] = a
        R.append(r)
    if man:
        assert set(man) == {r['index'] for r in R}, (run, set(man) ^ {r['index'] for r in R})
    return R, bool(man)

def main():
    R, per_test, pools, oc, agree = human()
    llm = collections.OrderedDict(); llm_all = []
    for run in LLM_RUNS:
        LR, man = llm_records(run)
        llm[run] = summarize(LR, manual=man); llm[run]['manual_annotation'] = man
        llm[run]['hud_ai_modes'] = dict(collections.Counter(r['hud_ai_mode'] for r in LR if r['hud_ai_mode']))
        if man: llm_all += LR
    llm['pooled_3_manual'] = summarize(llm_all)
    pa = [r for r in llm_all if r['hud_mode'] == 'typed' and not r['text'].startswith('#')]
    llm_agree = dict(n=len(pa), manual_mean=round(statistics.mean(r['actions'] for r in pa), 2),
                     planner_mean=round(statistics.mean(r['planner_acts'] for r in pa), 2),
                     equal_share=round(sum(r['actions'] == r['planner_acts'] for r in pa) / len(pa), 3))
    out = dict(per_test=per_test, pools=pools, outcomes=oc, manual_vs_planner_human=agree, llm=llm, manual_vs_planner_llm=llm_agree)
    json.dump(out, open(os.path.join(ROOT, 'stats.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps(out, ensure_ascii=False, indent=1))

if __name__ == '__main__':
    main()
