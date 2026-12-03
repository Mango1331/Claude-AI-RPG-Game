"""Forschung .283 (Claude): Tabelle aus den Matrix-2-Ergebnissen. Aufruf: python3 -I matrix_tabelle.py <hz2-Ordner> > tabelle.json
Je Chat, Route und Variante: mittlere Zugzeit (zwei Züge), Hostanteil = Zugzeit minus simulierte Modellzeit."""
import json, pathlib, statistics as st, sys
d = pathlib.Path(sys.argv[1]); SIM = {'langsam': 18000, 'schnell': 7100}
rows = {}
for f in sorted(d.glob('m2_*_*.json')):
    _, var, route = f.stem.split('_', 2)
    for r in json.loads(f.read_text())['rows']:
        t = [x['wall_ms'] for x in r.get('turns', []) if x.get('wall_ms')]
        if not t: continue
        rows.setdefault(r['label'], {}).setdefault(route, {})[var] = {
            'zug_ms': round(st.mean(t)), 'zuege': len(t), 'host_ms': round(st.mean(t)) - SIM[route],
            'speichern_ms': r['saves'][0]['ms'] if r.get('saves') else None, 'bytes': r['bytes'], 'nachrichten': r['components']['messages']}
out = []
for chat, routes in rows.items():
    for route, v in routes.items():
        o, p = v.get('orig'), v.get('paket12')
        out.append({'chat': chat, 'route': route, 'MB': round((o or p)['bytes'] / 1e6, 1), 'nachrichten': (o or p)['nachrichten'],
                    'heute_ms': o and o['zug_ms'], 'k1k2_ms': p and p['zug_ms'], 'gewinn_ms': o and p and o['zug_ms'] - p['zug_ms'],
                    'host_heute_ms': o and o['host_ms'], 'host_k1k2_ms': p and p['host_ms'],
                    'speichern_heute_ms': o and o['speichern_ms'], 'speichern_k1k2_ms': p and p['speichern_ms'], 'zuege': {k: x['zuege'] for k, x in v.items()}})
print(json.dumps(out, ensure_ascii=False, indent=1))
