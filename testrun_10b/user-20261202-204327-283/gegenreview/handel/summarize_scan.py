"""Condense handel_scan_fullrun.json into one row per (offer, panel-visible state). Usage: python3 -I summarize_scan.py <scan.json> > summary.json"""
import json, sys
d = json.load(open(sys.argv[1]))
rows = {}
for r in d['states']:
    P = r['panel']
    for o in r['offers_in_state']:
        key = o['id']
        e = rows.setdefault(key, {'offer': key, 'seller': o['seller'], 'lines': None, 'states_in_panel': [], 'states_not_in_panel': {}, 'per_state': {}})
        e['lines'] = [{k: l[k] for k in ('id', 'what', 'kind', 'service', 'qty', 'price_cp', 'terms', 'condition', 'selectable')} for l in o['lines']]
        if not o['in_panel']:
            why = o['location_why'] or ('closed: ' + o['status'] if o['status'] != 'open' else ('seller not a trade partner' if not o['seller_is_partner'] else 'other'))
            e['states_not_in_panel'].setdefault(why, []).append(r['i'])
            continue
        e['states_in_panel'].append(r['i'])
        src = next(sr for pr in P['parties'] if pr['party'] == o['seller'] for sr in pr['sources'] if sr['value'] == key)
        v = src['initial']
        e['per_state'][r['i']] = {'msg': 'U' if r['user'] else 'N', 'coin_cp': r['coin_cp'], 'default_view': P['default_source'] == key and P['default_party'] == o['seller'],
            'open_lines': [l['id'] for l in o['lines']], 'quantity_fields': sum(c['field'] for c in v['cards']), 'kaufen_initial': v['confirm'], 'kaufen_disabled_initial': v['confirm_disabled'],
            'hint_initial': v['hint'], 'verhandeln_enabled': not v['verhandeln']['hidden'] and not v['verhandeln']['disabled'],
            'freitext_visible': not v['freitext']['hidden'], 'freitext_enabled': not v['freitext']['hidden'] and not v['freitext']['disabled'],
            'best_case_qty1': [(t['row'], t['confirm'], t['confirm_disabled'], t['hint'][:60]) for t in src['try_each_field_qty1']],
            'cards': [c['text'] for c in v['cards']]}
json.dump(list(rows.values()), sys.stdout, ensure_ascii=False, indent=1)
