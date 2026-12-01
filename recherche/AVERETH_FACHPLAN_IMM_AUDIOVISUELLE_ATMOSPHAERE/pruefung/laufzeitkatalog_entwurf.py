"""Erzeugt aus dem Planungskatalog v3 den ENTWURF der Laufzeitzuordnung (Fachplan IMM §5).

Aufruf (im Belegordner):  python3 -I pruefung/laufzeitkatalog_entwurf.py planungspaket > entwurf/media_catalog.entwurf.json

Nur Planungsbeleg: kein Produktcode, keine Medien. Die Implementierung überträgt diese Daten in das
UI-Datenmodul src/ui/model/media_catalog.js (Fachplan §8, Etappe M1) und prüft sie dort per Test gegen
dieselben Regeln. Abweichungen zum Katalog v3 (feste Zusätze dieses Plans) sind unten mit [V] markiert.
"""
import json
import sys
from pathlib import Path


def main(root):
    root = Path(root)
    cat = json.loads((root / 'Avereth_Immersion_Assetkatalog_v3.json').read_text(encoding='utf-8-sig'))
    ist = {}
    for raw in (root / 'Avereth_Assetliste_IST.txt').read_text(encoding='utf-8-sig').splitlines():
        if raw.strip():
            name, size = raw.strip().rsplit('\t', 1)
            ist[name.replace('\\', '/')] = int(size)
    bg = cat['backgrounds']

    families, pools = {}, {}
    for pid, fam in bg['fixed_places'].items():
        fid = pid.removeprefix('loc.')
        families[fid] = {'cat': 'fixed_place', 'day': fam['day'], 'evening': fam.get('evening'), 'night': fam.get('night')}
    for did, fam in bg['fixed_dungeons'].items():
        base = did.removeprefix('loc.')
        for part in ('gate', 'inside'):
            families[f'{base}_{part}'] = {'cat': f'fixed_dungeon_{part}', 'day': fam[part], 'evening': None, 'night': None}
    for pool in bg['pools']:
        ids = []
        for v in pool['variants']:
            families[v['id']] = {'cat': pool['category'], 'day': v['day'], 'evening': v.get('evening'), 'night': v.get('night')}
            ids.append(v['id'])
        pools[pool['category']] = ids

    # [V] gleiche Bytezahl über Kategoriegrenzen: ein Motivschlüssel, damit Rotation und Wiederholungsvermeidung
    # dasselbe Bild nicht als zwei Motive zählen (ohne Prüfsumme nur Kandidat; harmlos, falls doch verschieden)
    by_size = {}
    for fid, f in families.items():
        by_size.setdefault(ist['backgrounds/' + f['day']], []).append(fid)
    for fid in families:
        families[fid]['motif'] = fid
    for group in by_size.values():
        if len(group) > 1:
            key = sorted(group)[0]
            for fid in group:
                families[fid]['motif'] = key

    tracks, music_pools, ambient_pools = {}, {}, {}
    for chan, target in (('music', music_pools), ('ambience', ambient_pools)):
        for c, ts in cat['audio'][chan].items():
            target[c] = []
            for t in ts:
                orig = Path(t['installed_original']).name
                files = []
                if t.get('suggested_ogg'):
                    files.append(Path(t['suggested_ogg']).name)  # optionale lokale Kopie, nur wenn vorhanden
                files.append(orig)
                tracks[t['id']] = {'ch': 'music' if chan == 'music' else 'ambient', 'cat': c, 'title': t['title'], 'files': files}
                target[c].append(t['id'])

    out = {
        'schema': 'avereth-media-1',
        'status': 'ENTWURF aus Planungskatalog v3 (Fachplan IMM §5); kein Produktcode; Medien und Prüfsummen nicht geprüft',
        'paths': {'background': 'backgrounds/', 'music': 'assets/bgm/', 'ambient': 'assets/ambient/'},
        'fade_ms': {'music': 2500, 'ambient': 3000, 'combat_in': 2000},
        'families': families,
        'pools': pools,
        'fixed_places': {pid: pid.removeprefix('loc.') for pid in bg['fixed_places']},
        'fixed_dungeons': {did: {p: f'{did.removeprefix("loc.")}_{p}' for p in ('gate', 'inside')} for did in bg['fixed_dungeons']},
        # [V] bekannte Hauptorte ohne eigenes Motiv: stabile Familie aus einem passenden Pool, nie rotierend.
        # Katalog v3 nennt die drei Hauptstädte; die beiden Monsterreich-Sitze aus lore.json ergänzt dieser Plan
        # nach ihrem Lore-Text (westliche Urwälder, vulkanisches Hochland), damit kein Menschenstadtbild erscheint.
        'stable_places': {
            **{pid: 'city' for pid in bg['known_capitals_without_specific_image']},
            'loc.thornheart': 'forest',
            'loc.cinder_throne': 'mountain',
        },
        # [V] keine neue Wortliste: Gebäude- und Geländekategorien ordnen nur Wörter VORHANDENER Content-Listen zu
        # (rules.settlements.building_words, rules.pulse.pause.roofed_words, rules.pulse.place_motifs), gelesen über
        # das Kopfnomen des eigenen Ortsnamens (settlement.js headNoun). Bücherladen, Friedhof und Moor haben dort keine
        # Wörter und bleiben der eigenen Zuordnung „Bild für diesen Ort“ vorbehalten.
        'building_categories': {
            'temple': {'source': 'rules.settlements.building_words', 'words': ['temple', 'chapel', 'shrine']},
            'library': {'source': 'rules.settlements.building_words', 'words': ['library']},
            'cottage': {'source': 'rules.settlements.building_words + rules.pulse.pause.roofed_words', 'words': ['cottage', 'cabin', 'hut', 'homestead', 'farmstead', 'croft']},
            'guest_room': {'source': 'rules.settlements.building_words + rules.pulse.pause.roofed_words', 'words': ['room', 'chamber']},
        },
        'motif_categories': {'forest': 'forest', 'hill': 'mountain', 'market': 'market'},
        'motif_ambient': {'water': ['river', 'water'], 'harbour': ['water']},
        # [V] gemischte Pools (Motivschlüssel entdoppelt): draußen ohne Merkmal Weg + Wald; erzählte Siedlung Dorf + Kleinstadt (O2-B)
        'mixed_pools': {'outdoors': ['road', 'forest'], 'story_settlement': ['village', 'town']},
        # [O4-B] die einzigen neuen Wörter dieses Plans, nur auf strukturierte Datensätze angewandt (Merkmal des Orts,
        # aktueller Wetterfakt des Orts), nie auf Erzähltext; bei O4-A entfallen sie und Lager/Regen sind nur manuell wählbar
        'camp_feature_nouns': ['campfire', 'fire', 'bonfire'],
        'rain_weather_words': ['rain', 'raining', 'rainy', 'drizzle', 'downpour'],
        'tracks': tracks,
        'music_pools': music_pools,
        'ambient_pools': ambient_pools,
    }
    print(json.dumps(out, ensure_ascii=False, indent=1))


if __name__ == '__main__':
    main(sys.argv[1] if len(sys.argv) > 1 else '.')
