# Weltdaten des Prototyps

Dieser Ordner enthält zwei Weltauszüge. Ein Weltauszug ist eine kompakte JSON-Datei mit den Orten, Wesen und Regeln, die ein Prototyp braucht. Die Prototypen lesen nur diese Dateien und nie das Produkt direkt. Eine Ausnahme ist die Verankerung des Abenteuerplatzes, siehe [`../README.md`](../README.md).

| Datei | Quelle | Größe | Wer liest sie | Status |
|---|---|---|---|---|
| **`welt295.json`** | Produkt .295, A0 `c7958ede` | 230.532 Byte in dieser Kopie (mit Platzhalter in `herkunft.produkt`; ein neuer Lauf schreibt den eigenen Pfad hinein) | schlanker Prototyp `schlank/` mit seinen Tests und Messskripten, `tools/baue_schlank_html.mjs` | **aktuell** |
| `welt.json` | Build .292 (A0 `2d6d393d`) und 3C-Forschungsdaten (main `63d75bc7`) | 241.594 Byte | Ausbau-Prototyp: `brett/`, `abenteuer/*.test.mjs`, `tools/baue_html.mjs` | **historisch** |

## `welt295.json` (aktuell)

### Erzeugung

Das Werkzeug [`../tools/welt295.mjs`](../tools/welt295.mjs) liest einen Checkout von Produkt .295. Es liest nur. Der einzige Git-Befehl ist `git rev-parse HEAD` für den Commit-Stempel. Das Werkzeug schreibt immer nach `data/welt295.json`.

```bash
cd recherche/AVERETH_QUESTFORSCHUNG/prototyp
node tools/welt295.mjs <A0-Checkout .295> 4
```

- `<A0-Checkout .295>` ist der Pfad zum Ordner `avereth-engine` eines Checkouts auf A0 `c7958ede`.
- `4` ist der äußerste Ring um eine Halle (R0 bis R4).
- Zwei Läufe mit demselben Pfad ergeben dieselbe Datei, Byte für Byte. Geprüft am 15.12.2026 mit `cmp` [M].
- Das Feld `herkunft.produkt` enthält den Pfad zum Checkout. In dieser Kopie steht dort der Platzhalter `<A0-Checkout .295>`. Ein neuer Lauf schreibt den eigenen Pfad hinein; nur diese Zeile unterscheidet sich dann.

Jedes Feld trägt seine Quelle als Datei:Zeile im Produkt. Die Quellen stehen in `herkunft` und bei jeder Regel unter `quelle`.

### Inhalt

| Schlüssel | Inhalt | Anzahl [M] | Quelle im Produkt |
|---|---|---|---|
| `herkunft` | Commit `c7958ede8960a07794b1c5d13a6504baf937d4d3`, Werkzeug, Quelldateien je Teil | – | – |
| `regeln` | 9 Regeln für Brett und Auftrag, siehe nächste Tabelle | 9 | je Regel |
| `anker` | Körper der Kreaturen mit HP und ATK: slime, wolf, armored_beast, goblin, spirit, aquatic, serpent, raptor, arthropod, feline, horse, skeleton, boar, deer, rat, bear | 16 | `content/monsters.json` anchors |
| `familien` | Art → Familie, gebildet wie im Produkt (Kopfwort) | 66 Arten in 39 Familien | `familyOf` domain.js:785-796 |
| `hallen` | Gildenhallen mit Siedlung, Teilgebiet, Landschaft, Reich, Straßen, Umgebung nach Ringen, erreichbaren Etagen und Anlaufstellen | 6 Hallen, 107 Anlaufstellen | `seedPlaces` domain.js:998-1029, Atlas geography_data.js |
| `gebiete` | wilde Teilgebiete mit Landschaft, Gefahrwort, Text und Populationen (Art, Körper, Familie, Stufenfenster, Gruppengröße, Spur) | 184 Teilgebiete, 368 Populationen, 43 Landschaften | `regionalProfiles` habitats.js:149-163 |
| `dungeons` | Dungeonwurzeln mit Thema, Tor, Reset-Tagen, Kapazität und Etagen | 13 | regional_dungeons.js:25-69, `content/lore.json` |
| `etagen` | Etagen mit Rang, Plätzen und Rollen, Kopf, Fenster, Referenzlevel und Siegel nach unten | 16 (9 F, 7 E) | living.js:91-101, :223-224, :1151-1157 |

Die Hallen: Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate. Je Halle liegen 51 bis 71 Teilgebiete in den Ringen R0 bis R4.

### Regeln in `regeln`

| Regel | Wert | Quelle | Art |
|---|---|---|---|
| `brett_groesse` | 5 Aushänge | rules.json:559 | Produkt |
| `rang_stufen` | F: Stufe 1–14, E: Stufe 15–29 | rules.json:50 | Produkt |
| `takt_tage` | F: 3 Tage, E: 4 Tage | rules.json:740 | Produkt |
| `xp` | 15 je Stufe × Typfaktor (minor 1,5, standard 2, dangerous 3, major 5); Probe L12 standard = 1.800 XP | rules.json:437, :451; progression.js:79-82 | Produkt |
| `lohn` | Goldband je Stufenblock; F 30–600 Gold, E 100–800 Gold, je vier Blöcke | rules.json:545 (F) und :538 (E) | Produkt, aber **Prosa**: per Regex gelesen, nicht maschinenlesbar |
| `rollenfenster` | minion 0–0,3, guard 0,25–0,5, boss 0,35–0,6 | rules.json:736; living.js:91-101 | Produkt |
| `radius` | F: Ring 2, E: Ring 2 | – | **Entwurf** (Nutzerentscheidung, SYNTHESE §5 Nr. 4). Empfohlen ist F = 2, E = 4. Die Datei bleibt bei F 2 / E 2, bis Nr. 4 entschieden ist. Läufe mit E = 4: `node schlank/statistik1b.mjs --radius-e 4` (Arbeitsnotiz E10) |
| `wechsel` | `tagesbrett`: ein neuer Tag bringt ein neues Brett | guild.js:2243, runtime.js:848, domain.js:920 | Produkt |
| `gruppe_mittel` | mittlere Gruppengröße je Obergrenze 1–9, z. B. 9 → 3,55 | quarry.js:108-113, 20.000 Schlüssel je Obergrenze | aus Produktfunktion berechnet |

### Was Entwurf ist und nicht Produkt

| Teil | Warum Entwurf |
|---|---|
| `regeln.radius` | Wie weit ein Brett greift, entscheidet der Nutzer (Kapitel [07](../../07_VEREINFACHUNG.md) und [06](../../06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md), Nr. 4). Mit E = 4 hat in Stufe 1b jedes E-Brett ein Abenteuer, bei E = 2 nur 42 % (E10 §3.1) |
| Ringe R2 bis R4 in `hallen[].umgebung` | Die Ringe sind eine Konstruktion der Forschung. R0 ist das eigene Teilgebiet, R1 sind die übrigen Teilgebiete der Landschaft. R2 folgt den Halten der Straßen einer Halle. R3 und R4 folgen den Straßen eine Landschaft weiter. Herleitung in den Arbeitsnotizen V3 und E6. Ringe und Radius dienen nur der Auswahl am Brett; sie sperren keine Reise und sind keine neue Reisehierarchie |
| `regeln.lohn` | Die Bänder stehen im Produkt nur als Prosa. Der Prototyp verteilt das Gold im Band linear nach der Anzahl der Tiere (Kapitel 07 §4) |

### Hinweis zu den Teilgebieten

Der Auszug führt nur wilde Teilgebiete. Ihr Profil enthält den Kern der Landschaft schon (habitats.js:161-162). Die Landschaft selbst ist als Jagdort mehrdeutig, siehe Arbeitsnotiz V3 §5.2.

## `welt.json` (historisch)

Dieser Auszug stammt aus der ersten Forschungsrunde. Er beruht auf Build .292 und auf Forschungsdaten aus 3C. Für .295 gelten seine Zahlen nicht. Nur der Ausbau-Prototyp liest ihn noch.

| Quelle | Stand | Inhalt |
|---|---|---|
| Produkt A0 | `2d6d393d` (.292) | Atlasplatten `src/ui/stage/world/plates/*.json` (Reiche, Landschaften, Teilgebiete, Siedlungen, Dungeons, Wege) und `content/{lore,monsters,rules}.json` (19 Anker, Fenster, Ränge) |
| main | `63d75bc7` | 3C-Forschungsdaten `recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/` (Gefahrgrad 1–4, Leitfauna, Fantasiefamilie, Orte) |

Gefahrgrad, Leitfauna und Fantasiefamilien sind **Forschungsdaten** aus 3C. Sie waren nie Teil der Produktplatten (ENT-484). Der Auszug enthält 7 Reiche und Randgebiete, 98 Landschaften, 392 Teilgebiete, 107 Siedlungen (12 mit Gildenhalle), 33 Dungeons, 148 Orte und 69 Wege.

Erzeugt wurde er mit dem historischen Werkzeug [`../tools/extract.mjs`](../tools/extract.mjs):

```bash
node ../tools/extract.mjs <A0/avereth-engine> <main-Repo> welt.json
```

Der Befehl braucht einen Checkout auf .292 und main `63d75bc7`. Gegen .295 ist er nicht geprüft.
