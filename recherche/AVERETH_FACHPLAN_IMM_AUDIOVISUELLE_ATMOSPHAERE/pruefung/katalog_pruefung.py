"""Statische Prüfung des IMM-Planungspakets (nur Dateilisten und Katalog, keine Medien).

Aufruf (im Belegordner):  python3 -I pruefung/katalog_pruefung.py planungspaket

Prüft ausschließlich, was ohne Mediendateien prüfbar ist:
  1. Original-, SOLL- und IST-Liste: Anzahl, Bytesumme, Differenzen (Pfad + Bytezahl).
  2. Katalog v3: Inventar == IST, jede Katalogreferenz existiert im IST, jede IST-Datei hat genau eine Rolle.
  3. Kompatibilitätsaliase: nicht im IST, nicht als eigene Poolvariante gezählt.
  4. Gleich große Dateien im IST (nur Kandidaten; ohne SHA256 kein Beweis der Gleichheit).
  5. Varianten je Kategorie, Abend-/Nachtabdeckung, Audiokategorien, Formate und Größen.
  6. Statische Erreichbarkeit im heutigen E5-Modell (src/ui/model/background.js, Stand .281/.282 K1–K4):
     welche IST-Bilder die exakten Stämme der Kandidatenkette überhaupt treffen können.
Ergebnis als Markdown auf stdout. Exitcode 1 bei harten Widersprüchen.
"""
import json
import sys
from collections import Counter, defaultdict
from pathlib import Path


def read_list(path):
    rows = {}
    for raw in path.read_text(encoding='utf-8-sig').splitlines():
        line = raw.strip()
        if not line:
            continue
        name, size = line.rsplit('\t', 1)
        rows[name.replace('\\', '/')] = int(size)
    return rows


def main(root):
    root = Path(root)
    errors = []
    out = []
    p = lambda s='': out.append(s)

    orig = read_list(root / 'Avereth_Assetliste_Original.txt')
    soll = read_list(root / 'Avereth_Assetliste_Bereinigt_SOLL.txt')
    ist = read_list(root / 'Avereth_Assetliste_IST.txt')
    cat = json.loads((root / 'Avereth_Immersion_Assetkatalog_v3.json').read_text(encoding='utf-8-sig'))
    abgl = json.loads((root / 'Inventarabgleich.json').read_text(encoding='utf-8-sig'))

    p('# Statische Prüfung des IMM-Planungspakets')
    p()
    p('Erzeugt mit `python3 -I pruefung/katalog_pruefung.py planungspaket` aus den unveränderten Paketdateien. Geprüft werden nur Dateinamen, '
      'Bytezahlen und Katalogbezüge; keine Medieninhalte, keine Prüfsummen, keine Lautheit, keine Schleifen, keine Lizenzen.')
    p()
    p('## 1. Listen')
    p()
    p('| Liste | Dateien | Byte | MiB |')
    p('|---|---:|---:|---:|')
    for label, lst in (('Original', orig), ('SOLL (bereinigt)', soll), ('IST (Nutzer, 01.12.2026)', ist)):
        b = sum(lst.values())
        p(f'| {label} | {len(lst)} | {b} | {b / 2**20:.2f} |')
    p()
    removed = sorted(set(orig) - set(ist))
    added = sorted(set(ist) - set(orig))
    changed = sorted(k for k in set(orig) & set(ist) if orig[k] != ist[k])
    p(f'- SOLL == IST (Pfad und Bytezahl): **{soll == ist}**')
    p(f'- Original → IST: {len(removed)} entfernt ({sum(orig[k] for k in removed)} Byte), {len(added)} neu, {len(changed)} mit geänderter Bytezahl')
    if soll != ist:
        errors.append('SOLL und IST weichen ab')
    if added or changed:
        errors.append('IST enthält neue oder geänderte Dateien gegenüber dem Original')
    if sorted(abgl['removed_files']) != removed:
        errors.append('Inventarabgleich.json nennt andere entfernte Dateien')
    p(f'- `Inventarabgleich.json` stimmt mit der eigenen Differenz überein: **{sorted(abgl["removed_files"]) == removed}**; '
      f'`hash_check_independently_performed` = {abgl.get("hash_check_independently_performed")}, `media_inspected` = {abgl.get("media_inspected")}')
    kinds = Counter(k.split('/')[0] if k.startswith('backgrounds') else '/'.join(k.split('/')[:2]) for k in ist)
    p(f'- IST nach Ordner: ' + ', '.join(f'`{k}` {v}' for k, v in sorted(kinds.items())))
    p()

    # 2. catalogue against IST
    p('## 2. Katalog v3 gegen IST')
    p()
    inv = {e['source']: e['bytes'] for e in cat['inventory']}
    p(f'- Katalog-Inventar == IST: **{inv == ist}** ({len(inv)} Einträge)')
    if inv != ist:
        errors.append('Katalog-Inventar weicht vom IST ab')
    bg = cat['backgrounds']
    roles = defaultdict(list)
    for pid, fam in bg['fixed_places'].items():
        for part, f in fam.items():
            roles['backgrounds/' + f].append(f'fest:{pid}:{part}')
    for did, fam in bg['fixed_dungeons'].items():
        for part, f in fam.items():
            roles['backgrounds/' + f].append(f'dungeon:{did}:{part}')
    aliases = []
    for pool in bg['pools']:
        for v in pool['variants']:
            for part in ('day', 'evening', 'night'):
                if v.get(part):
                    roles['backgrounds/' + v[part]].append(f'pool:{pool["category"]}:{v["id"]}:{part}')
            for part, names in (v.get('compatibility_aliases') or {}).items():
                aliases += ['backgrounds/' + n for n in names]
    missing_refs = sorted(k for k in roles if k not in ist)
    multi = {k: v for k, v in roles.items() if len(v) > 1}
    bg_ist = sorted(k for k in ist if k.startswith('backgrounds/'))
    unref = [k for k in bg_ist if k not in roles]
    p(f'- Bildreferenzen des Katalogs: {len(roles)}; davon nicht im IST: {len(missing_refs)} {missing_refs or ""}')
    p(f'- Bild mit mehr als einer Katalogrolle: {len(multi)} {multi or ""}')
    p(f'- IST-Bilder ohne Katalogrolle (nur als Kompatibilitätsname geführt): {len(unref)}: ' + ', '.join(f'`{Path(k).name}`' for k in unref))
    alias_in_ist = [a for a in aliases if a in ist]
    p(f'- Historische Aliase: {len(aliases)}; davon im IST vorhanden: {len(alias_in_ist)} (müssen 0 sein, sonst doppelte Auswahlchance)')
    if missing_refs or multi or alias_in_ist:
        errors.append('Katalogreferenzen inkonsistent')
    for chan in ('music', 'ambience'):
        for c, tracks in cat['audio'][chan].items():
            for t in tracks:
                if t['source'] not in ist:
                    errors.append(f'Audioreferenz fehlt im IST: {t["source"]}')
    audio_refs = {t['source'] for ch in cat['audio'].values() for ts in ch.values() for t in ts}
    audio_ist = {k for k in ist if k.startswith('audio/')}
    p(f'- Audioreferenzen == Audio im IST: **{audio_refs == audio_ist}** ({len(audio_refs)})')
    p()

    # 3. same size candidates within IST
    p('## 3. Gleich große Bilder im aktiven IST (nur Kandidaten, keine Prüfsumme)')
    p()
    by_size = defaultdict(list)
    for k in bg_ist:
        by_size[ist[k]].append(k)
    groups = [sorted(v) for v in by_size.values() if len(v) > 1]
    p('Gleiche Bytezahl ist ein starkes Indiz, aber kein Beweis für identischen Inhalt. Für die Auswahl zählt: Zwei Namen '
      'desselben Motivs dürfen nicht als zwei Varianten derselben Auswahlmenge gelten.')
    p()
    p('| Byte | Dateien | Rollen im Katalog |')
    p('|---:|---|---|')
    for g in sorted(groups, key=lambda g: ist[g[0]]):
        p(f'| {ist[g[0]]} | ' + ', '.join(f'`{Path(x).name}`' for x in g) + ' | ' + '; '.join(', '.join(roles.get(x, ['nur Kompatibilitätsname'])) for x in g) + ' |')
    p()

    # 4. variants per category
    p('## 4. Motivfamilien je Kategorie')
    p()
    p('| Kategorie | Varianten | Tag | Abend | Nacht |')
    p('|---|---:|---:|---:|---:|')
    for pool in sorted(bg['pools'], key=lambda x: x['category']):
        vs = pool['variants']
        p(f'| {pool["category"]} | {len(vs)} | {sum(1 for v in vs if v.get("day"))} | {sum(1 for v in vs if v.get("evening"))} | {sum(1 for v in vs if v.get("night"))} |')
    p()
    p('Feste Orte: ' + ', '.join(f'`{k}` ({"/".join(v)})' for k, v in bg['fixed_places'].items()) + '. ')
    p('Feste Dungeons: ' + ', '.join(f'`{k}` ({"/".join(v)})' for k, v in bg['fixed_dungeons'].items()) + '. ')
    p('Bekannte Hauptorte ohne eigenes Motiv laut Katalog: ' + ', '.join(f'`{x}`' for x in bg['known_capitals_without_specific_image']) + '.')
    p()

    # 5. audio
    p('## 5. Audio')
    p()
    p('| Kanal | Kategorie | Titel | Format | MiB |')
    p('|---|---|---|---|---:|')
    fmt = Counter()
    for chan in ('music', 'ambience'):
        for c, tracks in cat['audio'][chan].items():
            for t in tracks:
                ext = t['source'].rsplit('.', 1)[1].lower()
                fmt[(chan, ext)] += 1
                p(f'| {chan} | {c} | {t["title"]} | {ext} | {t["bytes"] / 2**20:.1f} |')
    p()
    p('Formate: ' + ', '.join(f'{ch} {ext}: {n}' for (ch, ext), n in sorted(fmt.items())))
    big = [(t['title'], t['bytes']) for ch in cat['audio'].values() for ts in ch.values() for t in ts if t['bytes'] > 30 * 2**20]
    p()
    p('Dateien über 30 MiB (Kandidaten für eine optionale lokale Kopie in OGG/Opus, Originale bleiben): ' +
      ', '.join(f'{n} ({b / 2**20:.0f} MiB)' for n, b in big))
    p()
    # 6. reachability of today's E5 chain (exact stems, background.js:32-70)
    p('## 6. Heutiges E5-Modell: statisch erreichbare Bilder')
    p()
    trades = ['monster_parts', 'smith', 'general', 'apothecary', 'arcane', 'leather', 'inn', 'stables', 'market']
    stems = ['avereth_default', 'avereth_dungeon_gate', 'avereth_dungeon_inside', 'avereth_guild_hall', 'avereth_road',
             'avereth_wilderness', 'avereth_interior', 'avereth_street', 'avereth_village', 'avereth_town', 'avereth_city']
    stems += ['avereth_' + t for t in trades]
    stems += [f'avereth_{d.removeprefix("loc.")}_{x}' for d in bg['fixed_dungeons'] for x in ('gate', 'inside')]
    possible = {st + suf for st in stems for suf in ('', '_night', '_evening')}
    have = {Path(k).stem for k in bg_ist}
    reach = sorted(have & possible)
    never = sorted(have - possible)
    p(f'Die Kandidatenkette erzeugt nur feste Stämme (Ortsart, Größe, Gewerbe aus `rules.settlements.trades`, Dungeon-Slug, '
      f'je mit `_night`/`_evening`). Davon treffen **{len(reach)} von {len(have)}** IST-Bildern; **{len(never)}** sind automatisch '
      f'nie erreichbar, darunter alle {sum(1 for x in never if any(x.startswith("avereth_" + c.removeprefix("loc.")) for c in bg["fixed_places"]))} '
      f'festen Stadtbilder und alle nummerierten Varianten `_02`/`_03`. `avereth_town*` ist zusätzlich praktisch unerreichbar, '
      f'weil Lore-Siedlungen `city` und erzählte Siedlungen `village` sind (settlement.js:20-25).')
    p()
    p('Nie erreichbar: ' + ', '.join(f'`{x}`' for x in never))
    p()
    p('## Ergebnis')
    p()
    if errors:
        p('**Widersprüche:**')
        for e in errors:
            p(f'- {e}')
    else:
        p('Keine Widersprüche zwischen Listen, Katalog und IST (im Rahmen von Pfad und Bytezahl).')
    print('\n'.join(out))
    return 1 if errors else 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1] if len(sys.argv) > 1 else '.'))
