# Fachplan I · Beleg 09 – Contentarchitektur, Autorenworkflow, Schemata und Validierung

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Forschung I Beleg 08](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/08_CONTENTBAUKASTEN_UND_SCHEMATA.md)

**Status:** **[T]** Vorschlag für spätere Coding-Agents. Ziel: Ein neuer Dungeon, eine Kulturkarte oder eine Fundstätte lässt sich ergänzen, ohne die Engine anzufassen, sobald die nötige Mechanik existiert.

---

## 1. Eine Heimat je Inhaltsart

| Inhaltsart | Datei | Format | Mechanik vorhanden? | Paket |
|---|---|---|---|---|
| Inhaltssiedlung + Eigenart | `content/lore.json locations[]` (+ `character`) | JSON | Ort ja, Eigenart mit G-K2 | I-P3 |
| Katalog organischer Siedlungen | `content/rules.json settlements.character_catalog` | JSON | mit O-G12-A | I-P3 |
| Region | `content/lore.json regions[]` | JSON | Ortsart ja, Seed mit I-P4 | I-P4 |
| Inhaltskante | `content/lore.json routes[]` | JSON | mit I-P5 | I-P5 |
| Dungeon | `content/lore.json dungeons[]` | JSON | ja; `spans/with/retinue` mit E2, `public/founding` mit G-M6 | I-P7 |
| Weltanker (Fundstätte, Meister, Legende) | `content/lore.json anchors[]` | JSON nach Fachplan G §2.2 | mit G-M0/G-M1/G-M3/G-L2 | I-P6, I-P10 |
| Kulturkarte, Artkarte, Legendenüberlieferung, Kalender, Gildensymbole, Untote/Geister | `lorebook/Avereth_World_Lore_v<n>.json` | ST World Info | ja | I-P1 |
| Narratorregel | `content/narrator/Avereth_Narrator_Contract_v4.txt` | Text | ja | I-P2 |
| Schutzlisten (geschützte Völker), Sapienzvorgabe | `content/rules.json guild.protected_peoples`, später `creatures.sapience` | JSON | mit I-P8a bzw. M-S1 | I-P8 |

**Keine zweite Datenbank:** Es entstehen keine neuen Dateien neben `lore.json`, `rules.json` und dem Lorebook. Regionen und Wege sind Listen in `lore.json`, weil sie wie Orte und Dungeons Weltbestand sind. Laufzeitzustand bleibt Eventlog und Fold.

---

## 2. Kritische Prüfung der Forschung-I-Schemata

| Schema | Übernommen | Gestrichen oder geändert | Grund |
|---|---|---|---|
| **Landschaft** | `id`, `name`, `realm`, `landform`, `features` (→ `lead`) | `populations` gestrichen; `danger` → `windows` (nur Richtwert); `culture`, `borders` gestrichen; `known` gestrichen; **neu** `members`, `waters` | Populationen entstehen gebucht (Brett) – eine zweite Liste wäre ein Parallelbestand. `known` ist Zustand, nicht Inhalt. Mitgliedschaft muss die Elternwahl im Startbaum tragen. |
| **Wegkante** | `id` (jetzt sortiertes Paar), `from/to` (→ `a/b`), `stage`, `way`, `via`, `crossing` | `terrain`, `frame`, `origin`, `known_with` gestrichen; **neu** `bearing`, `stage_dir` | PULSE bestimmt den Rahmen selbst; Wissen folgt den Endpunkten; organische Kanten sind Projektion statt Inhalt. Richtung braucht die spätere Karte. |
| **Siedlungseigenart** | `specialty`, `custom`, `landmark`, `trades`, `specialists`, `purpose`, `on_adventurers` | `authority` (Aufzählung) → `institutions` (Text); `pressure` → `pressures` (Saaten); `texture` gestrichen | Eine Herrschaftsform-Aufzählung hat keinen Verbraucher; Einrichtungen geben dem Narrator konkreten Halt. Aktueller Druck ist Zustand. Sinneseindrücke erzeugt der Narrator aus Kultur und Lage. |
| **Kulturkarte** | Inhalt der Felder | **kein JSON**; Lorebook-Prosa mit fester Gliederung | einziger Verbraucher ist der Narrator; JSON-Felder würden nur in Prosa umgewandelt |
| **Artkarte** | Inhalt | kein JSON; `realms` gestrichen; `sapience` wandert später in eine Engine-Tabelle | Lore erzeugt keine Mechanik (ENT-222); Zugehörigkeit ist individuell |
| **Dungeon** | vorhandene Felder + E2/G-M6-Felder + `lore.origin/ecology/returns` | `lore.history` optional; **neu** `region` | Saatgut statt Drehbuch |
| **Legende** | Fachplan G §3.7 + `unresolvable`, `category` | `truth` → nur IDs geheimer Fakten; `versions[].truth` → `grade`; **neu** `lore_entry`, typisierte `holders` | „truth“ als Feldname an Versionen verleitet zum Kopieren in Lore |
| **Inhaltspaket (Manifest)** | Prüfliste `touches_existing`, `requires` | kein Produktformat | Abhängigkeiten stehen im Auftrag und in der Prüfung, nicht in einer Datei, die niemand liest |

**Pflichtfelder nur mit Verbraucher:** Ein Feld ist Pflicht, wenn die Engine oder eine Prüfung es liest. Alles andere ist optional, auch wenn es spätere Inhalte schöner machen könnte.

---

## 3. Stabile Identitäten

| Art | Muster | Beispiel |
|---|---|---|
| Reich | `realm.<slug>` | `realm.duskreach` |
| Siedlung, Dungeon, Region | `loc.<slug>` | `loc.ashbridge`, `loc.howling_cleft`, `loc.ashbridge_march` |
| Organischer Ort unter Inhaltsort | `<eltern>.<slug>` (Engine) | `loc.ashbridge_march.old_mill` |
| Inhaltskante | `route.<slugA>~<slugB>`, alphabetisch | `route.ashbridge~mossback_warrens` |
| Weltanker | `anchor.w.<reich>.<slug>` | `anchor.w.duskreach.cairn_hollow` |
| Reservierte Inhalte | `obj.w.<anker>.<key>`, `npc.w.…`, `mon.w.…` | `obj.w.cairn_hollow.c2` |
| Geheimer Fakt | `fact.w.<thema>.<slug>` | `fact.w.hollow_king.betrayed_by_banner_bearer` |
| Lorebook-Eintrag | Kommentarpräfix `CULTURE —`, `SPECIES —`, `LEGEND —`, `GUILD —`, `CALENDAR —`, `WORLD —` | `LEGEND — The Hollow King` |

**Regeln:** IDs werden nie wiederverwendet und nie umbenannt. Ein neuer Name ändert nur `name`. Engine-erzeugte IDs entstehen nie aus Erzählung für wertvolle Inhalte (Fachplan G §2.4).

---

## 4. Validierung

Empfohlen ist ein Node-Test `tests/content/world_content.test.js` in der regulären Suite (statt eines Python-Skripts neben dem Produkt). Er liest nur Inhalt.

| Prüfung | Inhalt |
|---|---|
| P1 Eindeutigkeit | alle IDs über `locations`, `regions`, `dungeons`, `anchors`, `routes` eindeutig; Lorebook-Kommentare eindeutig |
| P2 Querverweise | `regions[].members`, `routes[].a/b`, `dungeons[].region/near`, `anchors[].place/near/links/remains`, `character.specialists` lösen auf |
| P3 Geschlossene Listen | Körperpläne ⊆ `monsters.json anchors`; `landform`, `way`, `stage`, `on_adventurers` aus Liste; `trades` ⊆ Engine-Gewerbe |
| P4 Grenzen | Rang ≤ E, F-Inhalte zuerst; Qualität ≤ superior; Skill Stone/Manual nur mit `designated: true`; kein `exceptional` |
| P5 Bestand | Einstiegsdungeons und bestehende Siedlungen bitgleich gegen eingefrorene Prüfsumme (außer ausdrücklich freigegebenen Feldern wie `character` und Elternregion) |
| P6 Wissensgrenzen | Lorebook-Einträge der Arten `LEGEND`/`CULTURE`/`SPECIES` enthalten keine Wahrheitsmarker (`truth`, `in truth`, `actually`, `[TRUTH]`); `LEGEND`-Einträge haben keine Siedlungs- oder Reichsnamen als Schlüssel; jeder `LEGEND`-Eintrag enthält die Schutzzeile |
| P7 Größe | Lorebook-Einträge ≤ 800 Zeichen (Reichszusatz ≤ 450); Kontextzeilen-Felder ≤ 140 Zeichen |
| P8 Namen | keine Personennamen in `institutions`; keine Namen aus `living.leader_names`/`party_names` in Legenden (Verwechslung mit lebenden Gesellschaften) |
| P9 Determinismus | Katalogwahl organischer Siedlungen: Gleichverteilung je Feld und Unabhängigkeit zwischen Feldern (Probe P1 als Test, TECH-18) |
| P10 Wege | Kante: `id` = sortiertes Paar, Endpunkte Wurzelorte, `stage` W1–W5; keine Kante zu Raum, Viertel, Innenraum |

Vorhandene Werkzeuge, die mitlaufen: `tools/lorebook_audit.mjs` (World-Info-Last über Mock-Kampagnen), `tools/st_live/prompt_prefix_smoke.mjs` (Präfixlänge), Forschung F `kontext_verdraengung.mjs` und `katalog_wachstum.mjs` (Langlauf-Kontext, nur für Pakete mit Kontextzeilen; ENT-270).

---

## 5. Kleine Contentpakete

**Schnitt nach Ort, nicht nach Datentyp.** Ein Paket bündelt, was beim Spielen zusammen erlebt wird, und bleibt reviewbar (eine Startregion je Paket):

| Beispielpaket | Inhalt | braucht Mechanik |
|---|---|---|
| „Ashbridge I“ | Eigenart Ashbridge, Duskreach-Kulturzusatz, Legende L1 (S1) | G-K2 |
| „Ashbridge II“ | Region Ashbridge March, Thornfell, Kanten Mossback/Blackgate | I-P4/I-P5 |
| „Ashbridge III“ | Cairn Hollow, Broken Shrine, Quarrymen's Hut, Lore L0 | G-M0/G-M1 |
| „Ashbridge IV“ | Howling Cleft, Scarp Hold | E2, G-M6 |

Danach dieselbe Folge für Alderwatch und Glassmere. Nicht alle Reiche, Völker, Legenden oder Dungeons müssen jetzt ausgearbeitet werden; der Rest bleibt Leerraum (Lorebook #1).

---

## 6. Abläufe für Coding-Agents

### 6.1 Neuer Dungeon (Mechanik E2/G-M6 vorhanden)

1. Nutzerfreigabe des Inhalts prüfen (Name, Ort, Rang); Einstiegsdungeons nie berühren.
2. Identitätskarte nach Beleg 07 §3 ausfüllen: Ursache, Lage, Entdeckungsweg, Ökologie, Wiederkehr, Gründungsmerkmal.
3. `lore.json dungeons[]`-Eintrag mit `spans` aus der aktuellen Kalibrierung, nur vorhandenen Ankern, `retinue` ≤ 1 je Etage, `public: false`, wenn die Gilde ihn nicht führt.
4. Entdeckungsweg sicherstellen: Bericht genügt technisch; besser eine Fundstätte, ein Gerücht oder eine Karte (Beleg 06).
5. Inhaltstest P1–P5, P10; Kalibrierfälle nach Fachplan E §A6 am echten Slotpfad; neue Mock-Kampagne mit Speichern, Laden, Revision.

### 6.2 Neue Kulturkarte oder Artkarte

1. Wissensklasse prüfen: nur öffentliche Überlieferung und Regel (Beleg 03 §1).
2. Text in fester Gliederung, Gegenregel am Ende, Größe nach P7.
3. Schlüssel eng wählen; Lore-Bridge-Wirkung bedenken (Reichs- und Stadtnamen feuern in jeder Szene am Ort).
4. `tools/lorebook_audit.mjs` über die Mock-Kampagnen: World-Info-Last vorher/nachher.
5. Inhaltstest P6–P8.

### 6.3 Neue Fundstätte (G-M1 vorhanden)

1. Unterscheidbarkeitstest: Welche Entscheidung verändert sie? Woran erkennt man sie ohne HUD?
2. Anker nach Fachplan G §2.2, Inhalt aus dem geschlossenen Katalog G §3.2, `secrecy`, Zeichen, Zugang.
3. `near` und Region setzen; Lage nur über Inhalt, nie über Erzählung.
4. Drei-Zugänge-Prüfung als Heuristik (Beleg 06 §4.5), keine Pflicht.
5. Inhaltstest P1–P4; Engine-Tests TG04–TG10 aus Fachplan G.

### 6.4 Wiederverwendung vorhandener Bausteine

Körperpläne und ihre Beute, Außengebietsfenster, Gewerbe, Merkmale `feature.set` (Hindernis, Gefahr), Living-Dungeon-Slots, Tor und Siegel, Ressourcen, Lagerbestand, Suchprobe, Ortswissen über `place.reported`, Claims (`suspects`), Lehrzusage, Tatenbuch. Neue Mechanik nur über einen eigenen Fachplan.
