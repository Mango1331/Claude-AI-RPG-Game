# Prüfläufe zum GPT-Gegenreview (GPT-L15-01 bis -03)

Bericht §11. Alle vier Läufe arbeiteten gleich:
- Unabhängige Prüfer suchen Befunde aus verschiedenen Blickwinkeln.
- Ein eigener Gegenprüfer versucht jeden Befund zu widerlegen und schlägt „ändern“ oder „belassen“ vor.
- Die Entscheidung habe ich danach selbst getroffen. Ich bin in einigen Fällen begründet abgewichen.

Es gab keine Modellaufrufe mit Kosten im Produkt; die Prüfer lasen Lorebook, Vertrag, Engine-Code .286 und den Korpus.

Lauf 3 fand eine echte Lücke im Lorebook: Das Wahrzeichen von Ashbridge in `lore.json` („a blackened old beam“) löste L1 nicht aus, weil ein Schlüssel aus mehreren Wörtern nur als zusammenhängende Zeichenfolge passt. `d847e975` ergänzt den Schlüssel `blackened old beam`. Die übrigen neun bestätigten Befunde betrafen nur die Dokumentation.

In Lauf 4 wurde `blackened old beam(s)` als möglicher Fehlauslöser gemeldet, etwa für rußige Dachbalken einer Schenke. Die Gegenprüfung wertete das als Abwägung im Rahmen von GPT-L15-03 (seltene harmlose Zusatzaktivierung). Ich habe das am Korpus nachgeprüft: Alle vier Stellen mit „blackened … beam“ beschreiben den Balken in der Brüstung von Ashbridge, die übrigen 46 Stellen mit „blackened“ nennen keinen Balken. Die Schlüssel bleiben.

| Datei | Gegenstand | Ergebnis der Gegenprüfung |
|---|---|---|
| `pruefung1_braeuche_kanon_trigger.json` | Kandidat `8d6c0d52`: Bräuche (Zugang, Gastrecht, Eide, Abgaben, Monsterverhalten, Religion), Power Rank, Trigger | 23 Befunde: 12 bestätigt, 11 widerlegt |
| `pruefung2_endfassung.json` | Entwurf der Endfassung: Kanon/Engine, Trigger, Sprachqualität, Vollständigkeit | 8 Befunde: 4 bestätigt, 4 widerlegt |
| `pruefung3_dokumentation.json` | Faktenprüfung von Bericht, `docs/LOREBOOK.md`, Projektstand und Register gegen Endfassung `23f1dbff`, Engine .286 und Messung | 20 Befunde: 10 bestätigt, 10 widerlegt; alle bestätigten behoben in `d847e975` und in diesem Bericht (§11.7) |
| `pruefung4_endkandidat.json` | Abschlussprüfung von `d847e975` (Lorebook-Diff, Schlüssel mit `wi_sim`, Test, `docs/LOREBOOK.md`) und der Doku-Korrekturen (Zitate, Order, Schnittzahlen, Commits, Links, ST-Herkunft, Datenschutz) | 5 Befunde: 3 bestätigt und behoben (Umfangssatz im Projektstand, Leerzeile in §1, zwei ältere Order-Bereiche in §4), 2 widerlegt |

Meine Entscheidungen, wo ich vom Vorschlag der Gegenprüfung abweiche oder ihn anders umsetze:

| Eintrag | Gegenprüfung | Endfassung | Begründung |
|---|---|---|---|
| #26 Power Rank (Lauf 1) | belassen („measured strength“ = Engine-Wortlaut) | „objective Evolution band, set by Level“ | Kanon und `rankOf(level)`. Der Rang ist keine Kampfkraft (GPT-L15-02). Die Engine-Zeile bleibt und passt dazu |
| #51 Zollmarke (Lauf 1) | „shown, and argued over, at the next“ | „shown, and often argued over, at the next“ | sprachlich; gleiche Wirkung |
| #60 „roll of the lost“ (Lauf 2) | „for members who died or vanished on contracts“ | „a roll of the lost“ | „lost“ umfasst tot und vermisst; kürzer. Gildenszenen sind die einzigen mit Budgetschnitten |
| #50 Tempelwächter (Lauf 2) | belassen (kosmetisch) | „ask latecomers their name and business, not their Rank“ | von der Gegenprüfung als zulässige Stilkorrektur bezeichnet; +1 Token, keine Wirkung auf Trigger |
| #15–#19 Schlüssel `as a <Klasse>` (Lauf 2) | belassen (Nutzen gering) | ergänzt | Nutzerentscheidung §10.1: nützlicher Inhalt soll erreichbar sein. Die Registrierung ist der Moment, in dem eine Klasse genannt wird (Korpus: 3 Treffer, alle bei der Registrierung, +0,1 Token im Mittel) |

In allen übrigen Fällen bin ich der Gegenprüfung gefolgt, auch dort, wo ich eine Änderung schon eingebaut hatte:
- #15: „a name only those others can give“ bleibt;
- #42: „hunting and dungeon licences“ bleibt, denn Dungeon-Lizenzen sind Kanon in `lore.json` und #35, und „rights“ hätte nur das Wilderer-Motiv eingeführt.
