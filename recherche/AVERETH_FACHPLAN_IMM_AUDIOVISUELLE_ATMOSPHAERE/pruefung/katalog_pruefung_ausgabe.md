# Statische Prüfung des IMM-Planungspakets

Erzeugt mit `python3 -I pruefung/katalog_pruefung.py planungspaket` aus den unveränderten Paketdateien. Geprüft werden nur Dateinamen, Bytezahlen und Katalogbezüge; keine Medieninhalte, keine Prüfsummen, keine Lautheit, keine Schleifen, keine Lizenzen.

## 1. Listen

| Liste | Dateien | Byte | MiB |
|---|---:|---:|---:|
| Original | 153 | 905684346 | 863.73 |
| SOLL (bereinigt) | 123 | 825607056 | 787.36 |
| IST (Nutzer, 01.12.2026) | 123 | 825607056 | 787.36 |

- SOLL == IST (Pfad und Bytezahl): **True**
- Original → IST: 30 entfernt (80077290 Byte), 0 neu, 0 mit geänderter Bytezahl
- `Inventarabgleich.json` stimmt mit der eigenen Differenz überein: **True**; `hash_check_independently_performed` = False, `media_inspected` = False
- IST nach Ordner: `audio/ambience` 11, `audio/music` 15, `backgrounds` 97

## 2. Katalog v3 gegen IST

- Katalog-Inventar == IST: **True** (123 Einträge)
- Bildreferenzen des Katalogs: 95; davon nicht im IST: 0 
- Bild mit mehr als einer Katalogrolle: 0 
- IST-Bilder ohne Katalogrolle (nur als Kompatibilitätsname geführt): 2: `avereth_wilderness.png`, `avereth_wilderness_night.png`
- Historische Aliase: 30; davon im IST vorhanden: 0 (müssen 0 sein, sonst doppelte Auswahlchance)
- Audioreferenzen == Audio im IST: **True** (26)

## 3. Gleich große Bilder im aktiven IST (nur Kandidaten, keine Prüfsumme)

Gleiche Bytezahl ist ein starkes Indiz, aber kein Beweis für identischen Inhalt. Für die Auswahl zählt: Zwei Namen desselben Motivs dürfen nicht als zwei Varianten derselben Auswahlmenge gelten.

| Byte | Dateien | Rollen im Katalog |
|---:|---|---|
| 2071713 | `avereth_guest_room_01_night.png`, `avereth_interior_night.png` | pool:guest_room:guest_room_01:night; pool:interior:interior_01:night |
| 2223272 | `avereth_guest_room_01.png`, `avereth_interior.png` | pool:guest_room:guest_room_01:day; pool:interior:interior_01:day |
| 2427373 | `avereth_mountain_01_night.png`, `avereth_road_03_night.png` | pool:mountain:mountain_01:night; pool:road:road_03:night |
| 2483496 | `avereth_forest_03_night.png`, `avereth_road_night.png` | pool:forest:forest_03:night; pool:road:road_01:night |
| 2497774 | `avereth_market_night.png`, `avereth_street_night.png` | pool:market:market_02:night; pool:street:street_01:night |
| 2516151 | `avereth_market.png`, `avereth_street.png` | pool:market:market_02:day; pool:street:street_01:day |
| 2649265 | `avereth_mountain_01.png`, `avereth_road_03.png` | pool:mountain:mountain_01:day; pool:road:road_03:day |
| 2653158 | `avereth_bookshop_01_night.png`, `avereth_interior_02_night.png` | pool:bookshop:bookshop_01:night; pool:interior:interior_02:night |
| 2712468 | `avereth_forest_03.png`, `avereth_road.png` | pool:forest:forest_03:day; pool:road:road_01:day |
| 2899863 | `avereth_forest_night.png`, `avereth_wilderness_night.png` | pool:forest:forest_01:night; nur Kompatibilitätsname |
| 3043297 | `avereth_forest.png`, `avereth_wilderness.png` | pool:forest:forest_01:day; nur Kompatibilitätsname |
| 3175549 | `avereth_bookshop_01.png`, `avereth_interior_02.png` | pool:bookshop:bookshop_01:day; pool:interior:interior_02:day |

## 4. Motivfamilien je Kategorie

| Kategorie | Varianten | Tag | Abend | Nacht |
|---|---:|---:|---:|---:|
| apothecary | 1 | 1 | 0 | 1 |
| arcane | 1 | 1 | 0 | 1 |
| bookshop | 1 | 1 | 0 | 1 |
| city | 2 | 2 | 0 | 2 |
| cottage | 1 | 1 | 0 | 1 |
| dungeon_inside | 2 | 2 | 0 | 2 |
| forest | 3 | 3 | 0 | 3 |
| general | 1 | 1 | 0 | 1 |
| graveyard | 1 | 1 | 0 | 1 |
| guest_room | 2 | 2 | 0 | 2 |
| guild_hall | 1 | 1 | 0 | 1 |
| inn | 3 | 3 | 0 | 3 |
| interior | 2 | 2 | 0 | 2 |
| library | 1 | 1 | 0 | 1 |
| market | 2 | 2 | 0 | 2 |
| moor | 1 | 1 | 0 | 1 |
| mountain | 1 | 1 | 0 | 1 |
| road | 3 | 3 | 0 | 3 |
| smith | 3 | 3 | 0 | 3 |
| street | 3 | 3 | 0 | 3 |
| temple | 2 | 2 | 0 | 2 |
| town | 2 | 2 | 0 | 2 |
| village | 1 | 1 | 0 | 1 |

Feste Orte: `loc.alderwatch` (day/evening/night), `loc.ashbridge` (day/evening/night), `loc.glassmere` (day/evening/night). 
Feste Dungeons: `loc.mossback_warrens` (gate/inside), `loc.glimmerdeep_grotto` (gate/inside), `loc.old_crown_catacombs` (gate/inside). 
Bekannte Hauptorte ohne eigenes Motiv laut Katalog: `loc.crownheart`, `loc.asterhall`, `loc.blackgate`.

## 5. Audio

| Kanal | Kategorie | Titel | Format | MiB |
|---|---|---|---|---:|
| music | boss | Determined Pursuit | wav | 18.2 |
| music | combat | Battle Theme A | mp3 | 3.1 |
| music | combat | Medieval Battle | mp3 | 3.0 |
| music | dungeon | Great Labyrinth | flac | 12.8 |
| music | guild | King's Feast | wav | 13.6 |
| music | market | Market Day | wav | 21.8 |
| music | night | Rising Moon | mp3 | 5.1 |
| music | road | Exploration | wav | 59.2 |
| music | road_evening | Sunset Plains | wav | 60.4 |
| music | settlement | Bard's Tale | wav | 9.7 |
| music | settlement | Town Theme RPG | mp3 | 1.3 |
| music | inn | Minstrel Dance | wav | 18.9 |
| music | inn | Old Tower Inn | wav | 8.4 |
| music | village | Harvest Season | wav | 36.0 |
| music | wilderness | Forest Theme | mp3 | 3.6 |
| ambience | camp | Fire Crackles | mp3 | 2.0 |
| ambience | dungeon | Dungeon Ambient | ogg | 1.6 |
| ambience | dungeon | Dark Cavern | ogg | 1.6 |
| ambience | forest | Bavarian Forest | wav | 127.5 |
| ambience | interior | Indoor Murmur | wav | 3.7 |
| ambience | outdoor_night | Crickets | wav | 10.5 |
| ambience | rain | Rain | wav | 32.1 |
| ambience | river | River & Wind | wav | 34.2 |
| ambience | settlement | Medieval Village | wav | 14.8 |
| ambience | smith | Blacksmith | wav | 10.0 |
| ambience | water | Water | wav | 7.1 |

Formate: ambience mp3: 1, ambience ogg: 2, ambience wav: 8, music flac: 1, music mp3: 5, music wav: 9

Dateien über 30 MiB (Kandidaten für eine optionale lokale Kopie in OGG/Opus, Originale bleiben): Exploration (59 MiB), Sunset Plains (60 MiB), Harvest Season (36 MiB), Bavarian Forest (128 MiB), Rain (32 MiB), River & Wind (34 MiB)

## 6. Heutiges E5-Modell: statisch erreichbare Bilder

Die Kandidatenkette erzeugt nur feste Stämme (Ortsart, Größe, Gewerbe aus `rules.settlements.trades`, Dungeon-Slug, je mit `_night`/`_evening`). Davon treffen **36 von 97** IST-Bildern; **61** sind automatisch nie erreichbar, darunter alle 9 festen Stadtbilder und alle nummerierten Varianten `_02`/`_03`. `avereth_town*` ist zusätzlich praktisch unerreichbar, weil Lore-Siedlungen `city` und erzählte Siedlungen `village` sind (settlement.js:20-25).

Nie erreichbar: `avereth_alderwatch`, `avereth_alderwatch_evening`, `avereth_alderwatch_night`, `avereth_ashbridge`, `avereth_ashbridge_evening`, `avereth_ashbridge_night`, `avereth_bookshop_01`, `avereth_bookshop_01_night`, `avereth_city_02`, `avereth_city_02_night`, `avereth_cottage_01`, `avereth_cottage_01_night`, `avereth_dungeon_inside_02`, `avereth_dungeon_inside_02_night`, `avereth_forest`, `avereth_forest_02`, `avereth_forest_02_night`, `avereth_forest_03`, `avereth_forest_03_night`, `avereth_forest_night`, `avereth_glassmere`, `avereth_glassmere_evening`, `avereth_glassmere_night`, `avereth_graveyard_01`, `avereth_graveyard_01_night`, `avereth_guest_room_01`, `avereth_guest_room_01_night`, `avereth_guest_room_02`, `avereth_guest_room_02_night`, `avereth_inn_02`, `avereth_inn_02_night`, `avereth_inn_03`, `avereth_inn_03_night`, `avereth_interior_02`, `avereth_interior_02_night`, `avereth_library_01`, `avereth_library_01_night`, `avereth_market_01`, `avereth_market_01_night`, `avereth_moor_01`, `avereth_moor_01_night`, `avereth_mountain_01`, `avereth_mountain_01_night`, `avereth_road_02`, `avereth_road_02_night`, `avereth_road_03`, `avereth_road_03_night`, `avereth_smith_02`, `avereth_smith_02_night`, `avereth_smith_03`, `avereth_smith_03_night`, `avereth_street_02`, `avereth_street_02_night`, `avereth_street_03`, `avereth_street_03_night`, `avereth_temple_01`, `avereth_temple_01_night`, `avereth_temple_02`, `avereth_temple_02_night`, `avereth_town_02`, `avereth_town_02_night`

## Ergebnis

Keine Widersprüche zwischen Listen, Katalog und IST (im Rahmen von Pfad und Bytezahl).
