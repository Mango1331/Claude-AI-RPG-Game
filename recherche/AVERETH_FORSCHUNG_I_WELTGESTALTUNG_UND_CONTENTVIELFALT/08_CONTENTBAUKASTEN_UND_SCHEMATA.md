# Forschung I · Beleg 08 – Modularer Contentbaukasten, Schemata und Umsetzungsarten

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Beispieldateien `schemata/`](schemata/)

**Status:** Vorschlag **[V]** für spätere, gesondert beauftragte Coding-Agents. **Kein Produktformat, kein Schema im Code, keine Validierung im Produkt.** Die Beispieldateien sind gültiges JSON, tragen aber ausdrücklich `"_status": "VORSCHLAG Forschung I – kein Kanon, kein Produktformat"`.

---

## 1. Sechs Umsetzungsarten

| Kürzel | Art | Was es ist | Wer setzt es um | Kosten | Risiko |
|---|---|---|---|---|---|
| **L** | **Reine Lore** | Text im Lorebook (schlüsselwortgetriggert) oder `lore.json`-Eintrag; beschreibt die Welt, bucht nichts | Autor, Nutzerfreigabe als Kanon | Tokens nur bei Treffer | Narrator kann Lore als Wahrheit missverstehen → nur Überlieferungen, keine Geheimnisse hineinschreiben |
| **N** | **Narratorführung** | Regel oder Leitlinie im Narratorvertrag bzw. eine Kontextzeile | Vertragsrevision (eigener Auftrag) | Fixkosten je Zug, wenn im Vertrag; Anlasskosten bei Kontextzeile | wirkt probabilistisch; Swipe als Korrektur (Kanon §1) |
| **C** | **Handgeschriebener Content in vorhandenen Feldern** | Daten in `content/*.json`, die die heutige Engine bereits liest (Orte, Dungeons mit `living`, Populationen über Habitate, Gewerbe) | Autor + kleiner Content-Patch | keine neue Logik | Konsistenz mit Kanon; Einstiegsdungeons nicht verändern |
| **E0** | **Bestehende Enginefunktion** | was die Engine heute schon kann (Populationen, Gefahrenfenster, Features, Suche, Wissen mit Quelle, Temperament als Tendenz, Living Dungeons, Bossloot) | nichts Neues; Narrator/Content nutzt es | – | – |
| **EP** | **Bestätigte zukünftige Mechanik** | in Fachplänen B–G geplant und vom Nutzer bestätigt (Weltanker, Siedlungseigenart, Gerüchte, Kalender, Meister, Händlerfahrplan, LEARN, neue Dungeons E2) | gesonderter Produktauftrag nach Fachplan | wie im jeweiligen Fachplan | Abhängigkeiten (D1a, .278) |
| **EN** | **Wirklich notwendige neue Enginefunktion** | was Forschung I zusätzlich braucht und kein Fachplan abdeckt | eigene Fachplanung + Nutzerentscheidung | klein bis mittel | neue Ereignisse/Felder, Revisionstests |

**Grundsatz [V]:** Jede Idee wird der **niedrigsten ausreichenden Art** zugeordnet. Mechanischer Wert (Gegenstand, Lehrzugang, Gegnerprofil, Preis) braucht Engineautorität (Kanon §2) und ist nie L/N allein (Forschung G §8).

---

## 2. Zuordnung aller Vorschläge dieser Forschung

| Vorschlag | Beleg | Art | Datenort | Abhängigkeit | Kontext (Richtwert) |
|---|---|---|---|---|---|
| Reichsrichtungen, Teilkulturen, Kulturkarten | 04 | **L** | Lorebook-Einträge je Reich/Teilkultur | Nutzerentscheidung I-K1 | +40–120 Tokens bei Treffer |
| Begrüßungs-, Dienst-, Rangverhalten je Kultur | 04 §9 | **L + N** | Lorebook; Narratorleitlinie „höchstens zwei Kulturhebel je Szene“ | – | Lorebook-Treffer |
| Namenskonventionen | 04 §11 | **L** | Lorebook „naming“ je Reich | – | gering |
| Siedlungsarten und Gesellschaftsformen | 03 §4–§5 | **L** (Gerüst) | Lorebook-Generatoreintrag „Settlement body“ erweitern | – | nur bei Generierung |
| G-K2-Eigenart der acht Inhaltssiedlungen | 03 §9 | **EP** (G-K2) | `lore.json locations[].character` | .278 abgenommen (erfüllt) | 25–35 Tokens bei erstem Besuch |
| Katalog für organische Siedlungen | 03 §8 | **EP** (O-G12-A) | `rules.json` Katalog + Auswahlfunktion | G-K2 | wie G-K2 |
| Differenzhebel (Klang, Geruch …) | 03 §7 | **N** | Narratorleitlinie | – | 0 (im Vertrag kurz) |
| Viertel nach Größe | 03 §11 | **E0 + N** | `district`-Orte wie heute | WELT-13 | – |
| Regionsgerüst (Landschaften) | 01 §3 | **C + EN (klein)** | Orte `kind: region` im Startbaum (`known: 'unknown'`); Elternwahl für erzählte/Board-Orte | Nutzerentscheidung I-G1 | 0 im Normalfall; Landschaftsname bei Reise |
| Wegkanten mit Wegstufe | 01 §4 | **EN (mittel)** | neue Kantenliste im Inhalt + organische Kanten aus erster Reise | I-G1 | ≈ 20–25 Tokens auf bekannter Kante |
| Konsistente Wegbeschreibung | 01 §9 | **N** | Narratorleitlinie | – | 0 |
| Landschaftsformen mit Populationen und Fenstern | 01 §5 | **C/E0** | Habitate wie heute, aber nach Landschaft | Regionsgerüst optional | – |
| Kartenentwürfe | 02 | Autorenartefakt | `recherche/…/karten` | – | – |
| Artkarten (Sapienz, Sozialform, Gründe gegen Kampf) | 05 §8 | **L** | Lorebook „species“-Einträge | – | bei Treffer |
| Situationsmotive, gewaltfreie Optionen | 05 §5 | **N** (+E0) | Narratorleitlinie; vorhandene Regeln | – | 0 |
| Sapiente Kreaturen verhandlungsfähig | 05 §9 | **EN** (M-S1/M-S2) | `sapience` an Population/Slot; `negotiators` erweitern | I-M1, natürlicher Bedarf | gering |
| Außergewöhnliche Individuen (Zeichen) | 05 | **EP** (MON-07) | Reichsvorrat | G-M2 | 35–45 Tokens im Habitat |
| Dungeon-Identitätskarte (Herkunft, Ökologie) | 06 §3 | **L + C** | `lore.json dungeons[]` + Lore | neue Dungeons | 0 außer bei Besuch |
| Neue obere F-Dungeons | 06 §4, HB §8.4 | **EP** (E2, G-M6) | `lore.json dungeons[]` mit `spans`, `with`, `retinue`, `founding`, `public` | E2-Kalibrierung, Abnahme am Slotpfad | wie heute |
| Fundstätten-Typen (Ruine, Grab, Heiligtum) | 06 §4 | **EP** (G-M1) | `s.anchors` aus Inhalt | G-M0/D1a | 45–55 Tokens am Ort |
| Legenden als Überlieferung | 07 | **L + N** | Lorebook (nur Versionen) | – | bei Treffer |
| Legendenanker mit Wahrheit | 07 | **EP** (G-L2 + D3) | `s.anchors` `kind: legend` | D3 | anlassbezogen |
| Lore-Vertiefung bestehender Dungeons | 06, 07 | **L** – **gesonderte Entscheidung** | Lorebook | I-D3 (Einstiegsdungeons unverändert) | – |

---

## 3. Saatgut statt Drehbuch: Regeln gegen Überskriptung [V]

1. **Bedingungen statt Begegnungslisten.** Content beschreibt, *was in einer Gegend lebt, was sie drückt und was dort zu finden ist*, nicht, *was passiert*. Ereignisse entstehen aus PULSE, Spielerhandlung und Narrator.
2. **Höchstens drei Saaten je Ort.** Zweck, Druck, Eigenart. Mehr wächst durch Spiel.
3. **Jede Saat hat eine Ursache.** „Wölfe am Pferch“ nur mit Wolfspopulation im Gebiet; „Lichter im Moor“ nur mit Irrlicht oder Ursache.
4. **Keine Pflichtverknüpfung.** Saaten dürfen aufeinander verweisen (Spuren), aber nie eine Reihenfolge erzwingen.
5. **Content darf leer sein.** „Nichts Wertvolles“ ist ein gültiger Inhalt (Forschung G §3.2).
6. **Narratorfreiheit bleibt der Standard.** Content ersetzt nicht die Erfindung lokaler Menschen, Gebäude und Alltagsprobleme (Narratorvertrag „Invent freely only where Avereth has genuine blank space“).
7. **Etabliertes geht vor Katalog.** Hat die Erzählung schon etwas festgelegt, ergänzt der Katalog nur leere Felder.
8. **Kein Content mit verborgenem Wert ohne Anker.** Wer einen besonderen Fund will, schreibt einen Weltanker, keinen Lorebooksatz.
9. **Unterscheidbarkeitstest.** Jeder neue Katalogeintrag, Anker oder Ort muss zwei Fragen beantworten: Welche Spielerentscheidung verändert er? Woran erkennt man ihn ohne HUD? Wer beides nicht beantworten kann, gehört in die Narrator-Kulisse und nicht in Engine-Daten. Beinahe-Dubletten werden gestrichen; der „Fanfic-Test“ nach Compton dient als Aufnahmekriterium ([Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) §3, IX-28 und 09b Idee 11).

---

## 4. Datenschemata (Vorschlag)

Alle Schemata sind **Vorschläge für spätere Aufträge**. Felder ohne Engine-Verbraucher sind **Lore** und erzeugen keine Mechanik. Beispieldateien im Ordner [`schemata/`](schemata/).

### 4.1 Landschaft (Region)

| Feld | Typ | Pflicht | Bedeutung | Verbraucher |
|---|---|---|---|---|
| `id` | `region.<reich>.<slug>` | ja | stabile ID | Ortsbaum |
| `name` | String (Englisch) | ja | Weltname | Narrator, UI nach Bekanntwerden |
| `realm` | Reichs-ID | ja | Eltern | Ortsbaum |
| `landform` | Liste aus geschlossenem Katalog (river_valley, farmland, forest, old_forest, moor, hills, mountains, volcanic, lakes, wasteland) | ja | Landschaftsform | Lore, Habitatplausibilität |
| `features` | Liste kurzer Texte | nein | Leitmerkmale (Fluss, Kamm) | Narrator |
| `danger` | Liste von Gefahrenfenstern je Teilgebiet | nein | z. B. `{"part":"forest interior","window":[4,7]}` | Habitate, Board (Fenster) |
| `populations` | Liste `{species, anchor, window}` | nein | typische Populationen | Board-Leitlinie, Spuren |
| `culture` | Kulturkarten-ID | nein | Teilkultur | Lorebook |
| `settlements` | Orts-IDs | nein | Inhaltssiedlungen in der Landschaft | Ortsbaum |
| `borders` | Liste `{with, kind}` | nein | Nachbarn, Grenzart | Lore |
| `known` | immer `unknown` beim Start (K3) | ja | Ortswissen | Engine |

### 4.2 Wegkante (Route)

| Feld | Typ | Pflicht | Bedeutung |
|---|---|---|---|
| `id` | `route.<reich>.<von>-<nach>` | ja | stabile ID |
| `from`, `to` | Orts-IDs | ja | Knoten |
| `stage` | `W0`–`W5` | ja | Wegstufe (Beleg 01 §4.1) |
| `way` | road, track, path, river, pass, none | ja | Wegart |
| `via` | Liste 0–3 Wegmarken | nein | Orientierung, Rückweg umgekehrt |
| `terrain` | Liste aus Landschaftskatalog | nein | Erzählung |
| `crossing` | ford, ferry, bridge, pass, null | nein | Übergang als Stätte |
| `frame` | travel/wild | ja | PULSE-Rahmen (vorhanden) |
| `origin` | content / journey | ja | Inhalt oder erste Reise |
| `known_with` | Orts-IDs | nein | wird mit diesen Orten bekannt |

**Regeln:** Kanten haben keine Kilometer. Organische Kanten (`origin: journey`) entstehen beim ersten gereisten Abschnitt und werden aus den gebuchten Minuten deterministisch einer Stufe zugeordnet. Revision entfernt sie. Keine Kante verrät einen unbekannten Ort.

### 4.3 Siedlungseigenart (G-K2-Erweiterung)

```json
"character": {
  "specialty": "…", "custom": "…", "landmark": "…",
  "trades": ["…"], "specialists": ["anchor.w.…"],
  "purpose": "…", "pressure": "…", "authority": "free_town|lordship|crown|temple|academy|garrison|company|commons|clans|treaty_market",
  "texture": ["sound …", "smell …"], "on_adventurers": "needed|tolerated|wary|useful"
}
```

`specialty`, `custom`, `landmark`, `trades`, `specialists` sind die bestätigten G-K2-Felder. **Neu vorgeschlagen [V]:** `purpose`, `pressure`, `authority`, `texture`, `on_adventurers` – alle **Lore** ohne Mechanik; sie verlängern die G-K2-Zeile nur, wenn Budget vorhanden ist (sonst fallen sie zuerst weg).

### 4.4 Kulturkarte

Siehe Beleg 04 §10. Felder: `id`, `realm`, `scope`, `values`, `taboo`, `address`, `greeting`, `service`, `on_rank`, `on_guild`, `on_monsters`, `on_death`, `on_learning`, `naming`, `food`, `build`, `subgroups`, `tensions`. **Nur Lore.**

### 4.5 Artkarte (Spezies, getrennt vom Körperplan)

Siehe Beleg 05 §8. Felder: `id`, `name`, `anchor` (vorhandener Körperplan, Pflicht), `caster_anchor` (optional), `sapience` (S0–S5), `society`, `habitat`, `diet`, `needs`, `signs`, `human_relation`, `reasons_not_to_fight`, `rank_tendency`, `realms`. **Lore**, bis M-S1 entschieden ist; dann wäre `sapience` das einzige Feld mit Engine-Verbraucher.

### 4.6 Dungeon-Identitätskarte

Vorhandene Felder aus `lore.json dungeons[]` bleiben unverändert (`id, name, near, where, theme, rank, levels, control, living{…}`). Ergänzungen:

| Feld | Herkunft | Mechanik |
|---|---|---|
| `living.floors[n].spans`, `with`, `retinue`, `title`, `reference` | Fachplan E (E2) [Z] | ja (nach E2-Umsetzung) |
| `public: false` | Fachplan G §4.3 [Z] | ja (G-M6) |
| `living.founding` | Fachplan G §4.3 [Z] | ja (G-M6) |
| `lore.origin`, `lore.ecology`, `lore.history`, `lore.returns` | Forschung I [V] | **nein**, nur Lore |

### 4.7 Legende

Struktur aus Fachplan G §3.7 (`kind: legend`, `truth`, `versions[{text, truth, holders}]`, `remains`), ergänzt um [V]:
- `truth: []` erlaubt (**unauflösbar**),
- `versions[].truth` zusätzlich `"unknown"`,
- `category` aus Beleg 07 §3,
- `realms`.

### 4.8 Inhaltspaket (Manifest)

```json
{ "package": "content.forschung_i.duskreach_march.v1", "_status": "VORSCHLAG",
  "canon": "proposal", "requires": ["G-M0", "G-M1"], "provides": ["region", "routes", "anchors", "lore"],
  "touches_existing": [], "build_min": null,
  "review": { "canon_check": "open", "user_decision": "open" } }
```

`touches_existing` muss für die Einstiegsdungeons und alle bestehenden Inhaltsorte **leer** bleiben, solange der Nutzer nichts anderes entscheidet. `canon` wechselt nur durch Nutzerentscheidung von `proposal` zu `canon`.

---

## 5. Lorebook-Strategie [V]

| Eintragsart | Schlüsselwörter | Länge | Inhalt | Wann |
|---|---|---|---|---|
| Reich (vorhanden) | Reichs- und Hauptstadtname | wie heute | Kanon + Erzählfarbe | unverändert |
| **Teilkultur** | Landschafts-/Ortsnamen, Berufsgruppe | 300–600 Zeichen | Kulturkarte in Prosa | bei Treffer |
| **Landschaft** | Landschaftsname, Leitmerkmal | 300–500 Zeichen | Form, Populationen, Druck | bei Treffer (nach Bekanntwerden) |
| **Art** | Artname | 300–500 Zeichen | Artkarte | bei Treffer |
| **Legende (Überlieferungen)** | Legendenname, Überrestnamen | 400–700 Zeichen | **nur Versionen**, keine Wahrheit | bei Treffer |
| **Generatorgerüste** (vorhanden) | Generatorwörter | wie heute | erweitert um Siedlungsarten | bei Generierung |

**Budget:** Die Lorebook-Einträge zählen nur bei Schlüsselworttreffer; die festen Pflichtteile (Fachplan C: Dungeonbudget bereits über 1400) werden **nicht** vergrößert. Neue Anlasszeilen der Engine (G-K2, Anker, Wegkante) sind kürzer als 60 Tokens und fallen bei Budgetdruck vor mechanischem Kontext weg (Fachplan G §15).

**Spoilerschutz:** Lorebook-Einträge sind Narratorwissen, kein NPC-Wissen (Lorebook #1). Trotzdem dürfen Einträge zu **unbekannten** Orten keine Wege, Inhalte oder Geheimnisse nennen, weil der Narrator sie sonst als bekannt behandeln kann (K3-Risiko). Landschafts- und Legendeneinträge deshalb erst triggern, wenn ihr Name im Spiel gefallen ist.

---

## 6. Ablauf für einen späteren Coding-Agent (Vorschlag)

1. **Nutzerentscheidung lesen** (Hauptbericht §15): Welche Pakete sind freigegeben, welche Namen Kanon?
2. **Kanonprüfung:** Kein Widerspruch zu Kanon/Lorebook/`lore.json`; Einstiegsdungeons und bestehende Orte unberührt (`touches_existing: []`).
3. **Art bestimmen** (§1): L/N/C zuerst; EP nur nach dem jeweiligen Fachplan; EN nur mit eigener Fachplanung.
4. **Daten schreiben** nach §4, mit stabilen IDs und englischen Weltnamen.
5. **Determinismus prüfen:** Seed-Auswahl per Modulo/festem Suffix (TECH-18); Swipe/Reload/Revision identisch.
6. **Spoilerprüfung:** Unbekanntes taucht weder in `#go`, „Wege & Ziele“, Modellkatalogen noch Lorebook-Triggern auf.
7. **Tokenmessung** am echten Host (Forschung F), keine zusätzlichen Modellaufrufe.
8. **Abnahme** mit neuer Kampagne je Build (ENT-54), natürliche Probe im persönlichen Test.

---

## 7. Beispieldateien

| Datei | Inhalt |
|---|---|
| [`schemata/region.beispiel.json`](schemata/region.beispiel.json) | Landschaft R1 Aschbrückenmark |
| [`schemata/route.beispiel.json`](schemata/route.beispiel.json) | Wegkanten R1 (kanonisch und organisch) |
| [`schemata/siedlung_character.beispiel.json`](schemata/siedlung_character.beispiel.json) | G-K2-Eigenart Ashbridge mit Lore-Erweiterung |
| [`schemata/kultur.beispiel.json`](schemata/kultur.beispiel.json) | Kulturkarte Duskreach-Grenzgemeinden |
| [`schemata/art.beispiel.json`](schemata/art.beispiel.json) | Artkarten Moosgoblins und Oger |
| [`schemata/dungeon.beispiel.json`](schemata/dungeon.beispiel.json) | neuer oberer F-Dungeon (Identitätskarte, E2-Felder, Gründungsmerkmal) |
| [`schemata/legende.beispiel.json`](schemata/legende.beispiel.json) | Legende L1 mit unauflösbarem Teil |
| [`schemata/inhaltspaket.beispiel.json`](schemata/inhaltspaket.beispiel.json) | Manifest eines Inhaltspakets |

Alle Dateien werden mit [`skripte/i02_schemata_pruefen.py`](skripte/i02_schemata_pruefen.py) auf gültiges JSON, Vorschlagsstatus und ausschließlich vorhandene Körperpläne geprüft.
