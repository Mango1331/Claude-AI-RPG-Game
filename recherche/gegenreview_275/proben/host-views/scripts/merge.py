#!/usr/bin/env python3
"""Merge the views.json files of my runs into agents/host-views/measures.json (measures, texts, probes, scenarios).
usage: merge.py <dst> <label=dir> ...   (in the order the runs were made; later runs replace equal keys)"""
import sys, os, json
dst = sys.argv[1]
RENAME = {('p_i', 'pi'): 'pi_run1_INVALID_after_first_series_no_api_connection_after_page_reload', ('v_r', 'reload'): 'reload_run1_INVALID_other_chat_opened_after_reload',
          ('p_c', 'pc'): 'pc'}
out = {'about': 'DOM measurements and probe records of the host-views reviewer (build .275, accepted product d853050e, SillyTavern 1.19.1 sandbox, mock provider). measures[scenario][window][state]; states with the prefix w100_ were taken with SillyTavern chat width 100 %, light_ with light theme colours.',
       'runs': [], 'measures': {}, 'texts': {}, 'probes': {}, 'scenarios': {}, 'notes': []}
for arg in sys.argv[2:]:
    label, src = arg.split('=', 1)
    p = os.path.join(src, 'views.json')
    if not os.path.exists(p):
        out['notes'].append(f'{label}: no views.json in {src}'); continue
    v = json.load(open(p))
    res = json.load(open(os.path.join(src, 'result.json'))) if os.path.exists(os.path.join(src, 'result.json')) else {}
    out['runs'].append({'label': label, 'dir': src, 'parts': v.get('parts'), 'started': v.get('started'), 'finished': v.get('finished'), 'errorsTotal': v.get('errorsTotal'), 'errorTexts': v.get('errorTexts'),
                        'notes': v.get('notes'), 'checks': res.get('checks'), 'providerCalls': len(res.get('calls') or [])})
    for scn, sizes in v.get('measures', {}).items():
        for size, states in sizes.items():
            out['measures'].setdefault(scn, {}).setdefault(size, {}).update(states)
    for scn, t in v.get('texts', {}).items():
        out['texts'].setdefault(scn, {}).update(t)
    for k, pr in v.get('probes', {}).items():
        out['probes'][RENAME.get((label, k), k)] = {'run': label, **pr} if isinstance(pr, dict) else pr
    for k, s in v.get('scenarios', {}).items():
        out['scenarios'].setdefault(k, {}).update(s if isinstance(s, dict) else {'value': s})
    out['notes'] += [f'{label}: {n}' for n in v.get('notes', [])]
json.dump(out, open(dst, 'w'), indent=1, ensure_ascii=False)
n = sum(len(st) for sizes in out['measures'].values() for st in sizes.values())
print('merged', len(out['runs']), 'runs;', n, 'measured states;', 'probes:', sorted(out['probes'].keys()))
print('size', os.path.getsize(dst))
