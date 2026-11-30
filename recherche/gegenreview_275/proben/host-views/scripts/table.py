#!/usr/bin/env python3
"""Tables from measures.json: per scenario and window size the closed hub and each open pane."""
import sys, json
m = json.load(open(sys.argv[1]))
mode = sys.argv[2] if len(sys.argv) > 2 else 'compact'
SIZES = ['1600x900', '1180x900', '1000x800', '760x900', '600x900']
def g(d, *ks, default=None):
    for k in ks:
        if d is None: return default
        d = d.get(k) if isinstance(d, dict) else default
    return d if d is not None else default
if mode == 'compact':
    print('| scenario | window | chat width | column px | hub px | status bar h | tab rows (tabs) | tab row h | labels | hub closed h | chat left (closed) | tallest pane: hub h / chat left | with draft: hub h / chat left |')
    print('|---|---|---|---|---|---|---|---|---|---|---|---|---|')
    for scn, sizes in m['measures'].items():
        for size in SIZES:
            st = sizes.get(size)
            if not st: continue
            for prefix, label in (('', '50 %'), ('w100_', '100 %')):
                c = st.get(prefix + 'closed')
                if not c or not c.get('hubShown'): continue
                panes = {k: v for k, v in st.items() if k.startswith(prefix + 'pane_') and v.get('pane')}
                tall = max(panes.items(), key=lambda kv: kv[1]['hub']['h'], default=None)
                drafts = {k: v for k, v in st.items() if k.startswith(prefix + 'draft_') or k.startswith(prefix + 'confirm_')}
                d = max(drafts.items(), key=lambda kv: kv[1]['hub']['h'], default=None)
                print(f"| {scn} | {size} | {label} | {c['sheld']['w']:.0f} | {c['hub']['w']:.0f} | {c['statusbar']['h']:.0f} | {c['tabRows']} ({len(c['tabs'])}) | {c['tabrow']['h']:.0f} | {c['tabLabels']} | {c['hub']['h']:.0f} | {c['chatClientH']} | "
                      + (f"{tall[0].replace(prefix+'pane_','')}: {tall[1]['hub']['h']:.0f} / {tall[1]['chatClientH']}" if tall else '–') + ' | '
                      + (f"{d[0].replace(prefix,'')}: {d[1]['hub']['h']:.0f} / {d[1]['chatClientH']}" if d else '–') + ' |')
elif mode == 'panes':
    for scn, sizes in m['measures'].items():
        for size in SIZES:
            st = sizes.get(size)
            if not st: continue
            for k, v in st.items():
                if not v.get('hubShown'):
                    print(scn, size, k, 'HUB NOT SHOWN'); continue
                p = v.get('pane') or {}
                b = v.get('before') or {}
                cp = v.get('chatPos') or {}
                print(f"{scn:10s} {size:9s} {k:28s} hub {v['hub']['w']:.0f}x{v['hub']['h']:.0f} status {v['statusbar']['h']:.0f} tabs {v['tabRows']}r/{v['tabrow']['h']:.0f} pane {g(p,'r','h',default=0):.0f} (scroll {p.get('scrollH','-')}/{p.get('clientH','-')}, hov {g(v,'overflow','pane')}) chat {v['chatClientH']} fromBottom {b.get('fromBottom','-')}->{cp.get('fromBottom')} lastInView {cp.get('lastBottomInView')} lastVis {cp.get('lastMesVisiblePx')} | over {v['hubScan']['overN']} outside {v['hubScan']['outsideN']} vclip {v['hubScan']['vclipN']} minFont {v.get('minFont')}")
elif mode == 'issues':
    seen = {}
    for scn, sizes in m['measures'].items():
        for size, st in sizes.items():
            for k, v in st.items():
                if not v.get('hubShown'): continue
                for o in v['hubScan']['over']:
                    key = (o['kind'], o['el'])
                    seen.setdefault(key, []).append((scn, size, k, o['sw'], o['cw'], o['text']))
                for o in v['hubScan']['outside']:
                    key = ('outside', o['el'])
                    seen.setdefault(key, []).append((scn, size, k, o['left'], o['right'], o['text']))
                for o in v['hubScan']['vclip']:
                    key = ('vclip', o['el'])
                    seen.setdefault(key, []).append((scn, size, k, o['sh'], o['ch'], o['text']))
    for key, items in sorted(seen.items(), key=lambda kv: (kv[0][0], -len(kv[1]))):
        print(key, len(items))
        for it in items[:6]: print('     ', it)
elif mode == 'fonts':
    agg = {}
    small = {}
    for scn, sizes in m['measures'].items():
        for size, st in sizes.items():
            for k, v in st.items():
                for f in v.get('fontsBelow12', []) or []:
                    e = agg.setdefault((f['where'], f['el'], f['px']), {'n': 0, 'sample': f['sample'], 'states': set()})
                    e['n'] += f['n']; e['states'].add(f"{scn}/{size}")
                for s in v.get('smallControls', []) or []:
                    e = small.setdefault((s['where'], s['el']), {'n': 0, 'minW': 999, 'minH': 999, 'samples': set(), 'states': set()})
                    e['n'] += s['n']; e['minW'] = min(e['minW'], s['minW']); e['minH'] = min(e['minH'], s['minH']); e['samples'].update(s['samples']); e['states'].add(f"{scn}/{size}")
    print('--- fonts below 12 px (where, element, px): occurrences, sample')
    for key, e in sorted(agg.items(), key=lambda kv: (kv[0][2], kv[0][0])):
        print(f"{key[2]:5.1f}px {key[0]:9s} {key[1]:60s} n={e['n']:5d} states={len(e['states']):3d} e.g. {e['sample']!r}")
    print('--- controls below 24x24 px')
    for key, e in sorted(small.items(), key=lambda kv: kv[1]['minH']):
        print(f"{key[0]:13s} {key[1]:70s} n={e['n']:5d} minW={e['minW']} minH={e['minH']} states={len(e['states'])} e.g. {sorted(e['samples'])[:4]}")
