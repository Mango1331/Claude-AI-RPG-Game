# Fachplan I · Beleg 06 – Fundstätten, Legenden und historische Kontinuität (I-P6/I-P10)

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Fachplan G §2–§3](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#2-gemeinsame-weltankerarchitektur) · [Forschung I Beleg 07](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md)

**Status:** **[T]** Einordnung in die bestätigte D/G-Ankerarchitektur (ENT-174–ENT-179, ENT-216, ENT-217, ENT-223, ENT-224) · **[E]** Contententwürfe. Keine neue Anker-, Wissens-, Legenden- oder Questdatenbank: Fundstätten und Legenden sind Datensätze in `s.anchors` nach Fachplan G §2.2, Überlieferungen sind vorhandene Claims (`suspects`), Wahrheiten sind geheime Fakten für LEARN (Fachplan D3).

---

## 1. Drei Stufen, eine Architektur

| Stufe | Inhalt | Mechanik | Paket | Voraussetzung |
|---|---|---|---|---|
| **S1 Überlieferungs-Lore** | Versionen mit Trägern als Lorebook-Text; keine Wahrheit, keine Überreste als Weltbestand | Lorebook (Narrator), vorhandene Claims bei Erzählung (`learn how: rumor`) | **I-P1 (Legenden-S1)** | ENT-216, Tokenmessung |
| **S2 Überreste als Weltanker** | Fundstätten, Objekte, Personen, Fakten mit `links` auf die Legende | G-M1 (Fundstätten), G-M3 (Meister) | **I-P6** = Inhalt für G-M1 | G-M0 = Teil von D1a |
| **S3 Legendenanker mit Wahrheit** | `kind: legend`, `truth` als geheime Fakten, `versions` mit Trägern, `remains` | G-L2 + D3 `LEARN` | **I-P10** | D3, B 3A, G-M1 |

**Regel [T]:** Eine Stufe setzt die vorige nicht voraus, wird aber nie übersprungen, wo Wert entsteht. Ohne S2 gibt es keine Überreste mit mechanischem Wert, ohne S3 keine gebuchte Wahrheit. Die Erzählung darf in S1 Überlieferungen erzählen, aber keine Beweise, Erbstücke, Erben oder Belohnungen erfinden (ENT-224).

---

## 2. Datenmodell einer Legende (Präzisierung von Fachplan G §3.7)

```json
{ "id": "anchor.w.duskreach.hollow_king", "kind": "legend", "owner": {"kind": "world"}, "origin": "content",
  "category": ["fallen_heroes", "incomplete"],
  "truth": ["fact.w.hollow_king.betrayed_by_banner_bearer"],
  "unresolvable": [],
  "versions": [
    { "key": "v1", "text": "the Hollow King sleeps under the heath with three wardens", "grade": "partial", "holders": ["role:priest", "role:old herder"] },
    { "key": "v2", "text": "his crown was buried with him", "grade": "false", "holders": ["place:taverns"] }
  ],
  "remains": ["anchor.w.duskreach.cairn_hollow", "anchor.w.duskreach.broken_shrine"],
  "lore_entry": "LEGEND — The Hollow King" }
```

| Feld | Regel |
|---|---|
| `truth` | Liste geheimer Fakten; leer = unauflösbar; nie im Lorebook, nie in einer Narrator- oder Extractor-Zeile außer der LEARN-Szene (HIDDEN) |
| `unresolvable` | Fragen ohne Weltantwort (zum Beispiel die Herkunft eines Namens); die Engine verfälscht nichts (ENT-20) |
| `versions[].grade` | `true`, `partial`, `false`, `unknown` – **nur Engine**; Narrator und Spieler sehen nie den Grad |
| `versions[].holders` | Rollen, Orte, Kulturen oder Anker-Personen; bestimmen, wer eine Version erzählen kann (Ortskunde B 3A, `localLore`) |
| `remains` | gewöhnliche Weltanker (G-M1/G-M3); jeder ist auch ohne die Legende spielbar |
| `lore_entry` | Name des Lorebook-Eintrags der Stufe S1; enthält nur `versions[].text` als Hörensagen |

**Buchung [P + T]:** Erzählt eine Figur eine Version, bucht der Extractor wie heute einen Claim mit Haltung `suspects` und Quelle. Die Engine ordnet ihn nur dann einer Legendenversion zu, wenn S3 existiert (`version` am Claim); sonst bleibt er gewöhnliches Hörensagen. LEARN bucht `knows` für einen Wahrheitsfakt nur aus zulässiger Quelle (eigene Anschauung, Träger mit Wissen, Dokument mit Herkunft).

---

## 3. Lorebook-Regeln für Legenden (Stufe S1)

1. **Inhalt:** nur Versionen mit „folk say / some say / the chronicle claims“; kein Wahrheitsgrad.
2. **Schutzzeile in jedem Legendeneintrag:** *„No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.“*
3. **Schlüssel:** Legendenname und Namen von Überresten, die **keine** Siedlungs- oder Reichsnamen sind. Grund: Die Lore Bridge meldet Stadt- und Reichsnamen in jeder Szene; ein Legendeneintrag mit Stadtschlüssel feuerte dann ständig (Beleg 03 §2).
4. **Größe:** 500–700 Zeichen.
5. **Spoilergrenze:** Kein Eintrag nennt einen Ort, der im Spiel noch unbekannt ist, mit Weg oder Inhalt. Versionen dürfen eine Gegend andeuten („under the heath north of the woods“), weil Hörensagen ungenau ist; die Engine meldet daraus keinen Ort.

**Probe P3:** Die Legendennamen fielen in 220 natürlichen Erzählerzügen kein einziges Mal. Die Einträge kosten also nur, wenn das Spiel die Legende aufgreift.

---

## 4. Legenden L0–L3 [E]

Bestätigt ist die Auswahl (ENT-217), nicht der Inhalt. Weltwahrheiten sind Vorschläge für S3 und stehen hier nur als Autoreninformation.

### 4.1 L0 · Der Hohle König (Duskreach, the Thornfell)

| Ebene | Inhalt | Ort im System |
|---|---|---|
| **Überlieferung** | „He sleeps under the heath with three wardens“ (Priester, alte Hirten) · „His crown was buried with him“ (Schenken) · „He fell honourably against the Dominion“ (Familienchronik der Bannerträgerlinie) · „A kobold elder remembers the betrayal“ (Grenzmarkt) | Lorebook S1 (nur Texte) |
| **Behauptung** | jede Version, sobald eine Figur sie erzählt | Claim `suspects` |
| **Weltwahrheit** | Der König wurde von seinem eigenen Bannerträger verraten, der danach die Mark für den ersten Markgrafen hielt; diese Familie ist heute angesehen | S3 geheimer Fakt |
| **Historische Spuren** | Gefolgsmann-Inschrift im Hügelgrab; Lied der Hirten von den drei Wächtern; Brief des Bannerträgers im Archiv von Blackgate | Wissen in Ankern; Lied als Lore |
| **Physische Überreste** | Cairn Hollow (Hügelgrab, verborgen) · der zerbrochene Schrein (offen) | G-M1-Anker (§6.1) |
| **Wissensquellen** | `local`: Hirten, Wirtsleute in Ashbridge (Ortskunde) · `secret`: Archivar in Blackgate (Brief), Kobold-Ältester am Grenzmarkt (später) | `lore.secrecy`, Träger |
| **Mögliche einzigartige Belohnung** | ein feines F-Erbstück (Dolch mit abgeriebenem Wappen) im Hügelgrab, `provenance` | Ankerinhalt ≤ superior (ENT-178) |
| **Nie** | ein erwachender König, eine Pflichtfehde, eine Krone als Schatz | – |

**Lorebook-Entwurf (S1):**
```text
LEGEND — THE HOLLOW KING [TALES, NOT TRUTH]
Duskreach folk tell of a king of the old march who lies under the heath north of the woods. Priests and old herders say he sleeps there with three wardens. Tavern talk says his crown was buried with him. A respected marcher family keeps a chronicle in which he fell honourably fighting the Dominion. Kobold traders hint that their elders remember it differently. Tales disagree; none of them is proof.
No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.
```
Schlüssel: `Hollow King`, `the Hollow King`, `Cairn Hollow`. ≈ 560 Zeichen.

### 4.2 L1 · Die Asche der Brücke (Duskreach, Ashbridge ↔ Grenze zum Dominion)

| Ebene | Inhalt | Ort im System |
|---|---|---|
| **Überlieferung** | „We held the bridge against the Dominion“ (Stadtchronik, Garnison) · „A dragon burned the bridge; touch the scorched beam for luck“ (Jäger, Schenken) · „The ash was strewn on the water as an oath-sign“ (Kobold-Händler) · „Ashbridge is named for the ash trees on the bank“ (Gelehrter aus Caelreth) | Lorebook S1 |
| **Weltwahrheit** | Die Verteidiger brannten die alte Holzbrücke selbst nieder, weil sie eine Kolonne aus dem Osten für ein Heer hielten; es waren Flüchtlinge unter dem Schutz einer Dominion-Linie; aus der Scham entstand ein Grenzeid. **Unauflösbar:** woher der Stadtname kommt | S3 Fakten + `unresolvable` |
| **Spuren** | Ratsprotokoll mit gestrichener Seite (Rathaus, `secret`) · Eidstein an der Glutmark (`local`) · der Brauch am Balken | Wissen in Ankern; Brauch in der Siedlungskarte |
| **Physische Überreste** | der verkohlte Balken (öffentliches Wahrzeichen, **kein** Anker, kein Wert) · Eidstein (spätere Fundstätte in der Glutmark) · Brandgärten südlich der Stadt (gewöhnlicher Ort) | Siedlungskarte Ashbridge, später G-M1 |
| **Wissensquellen** | `local`: jeder in Ashbridge kennt den Brauch und die Chronikversion · `secret`: Ratsschreiber, Kobold-Händler | – |
| **Belohnung** | nur Wissen; erzählerisch ein anderer Empfang an Grenzmärkten (keine Ruf- oder Haltungszahl) | Tat bei LEARN |

**Warum L1 früh geeignet ist:** Ihr einziger öffentlicher Überrest ist das Wahrzeichen der Siedlungskarte Ashbridge (Beleg 04 §4.1). Die Erzählung findet dort nichts, was eine Belohnung vortäuschen könnte. L1 eignet sich deshalb als erste Legende der Stufe S1, zusammen mit G-K2 Ashbridge.

**Lorebook-Entwurf (S1):**
```text
LEGEND — THE ASH OF THE BRIDGE [TALES, NOT TRUTH]
Ashbridge tells the story of its burned bridge in several ways. The town chronicle and the garrison say the defenders held the old timber bridge against the Dominion. Hunters and taverns say a dragon burned it, which is why returning hunters touch the blackened beam. Kobold traders say the ash was strewn on the river as an oath-sign. A visiting scholar insists the town is named for ash trees on the bank. No one agrees, and some questions may have no answer.
No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.
```
Schlüssel: `scorched beam`, `blackened beam`, `burned bridge`, `Ash of the Bridge`. **Nicht** `Ashbridge` (Lore Bridge). ≈ 640 Zeichen.

### 4.3 L2 · Die Kompanie vom Grauen Furt (Valedorn, the Westmoor)

| Ebene | Inhalt | Ort im System |
|---|---|---|
| **Überlieferung** | Gildenrolle: „set out on …, contract …, missing“ (Gilde, `guild`) · „Their patron betrayed them to save the fee“ (Nachfahren einer Gefallenen) · Lied „The Lantern That Did Not Go Out“ (Schenken) · „The old hermit in the hills was one of them“ (Hirten) | Lorebook S1 |
| **Weltwahrheit** | Vor rund sechzig Jahren zog eine Kompanie von E-Rängen aus der Gildenhalle Alderwatch westwärts, um einen Wachturm über dem Grauen Furt zu sichern. Drei starben; die Hauptfrau schwor, an Stelle der toten Besatzung Wache zu halten, und blieb gebunden. Ein Überlebender lebt noch (E-Rang, etwa neunzig Jahre, rüstig) | S3 Fakten |
| **Spuren** | Gildenrolle in Alderwatch · Lied · Grenzstein am Furt | Fakt (`guild`), Lore |
| **Physische Überreste** | Greyford Watch (Turmruine am Furt) mit dem Kompanieabzeichen (verborgen) · der Einsiedler (Person, Meisteranker) | G-M1, G-M3 (§6.2) |
| **Wissensquellen** | `guild`: Gildenschreiber Alderwatch · `local`: Hirten des Westmoor · `secret`: der Einsiedler selbst | – |
| **Belohnung** | Lehrzugang beim Einsiedler (eine Schutztechnik E) mit persönlicher Bedingung · Kompanieabzeichen (Kuriosität ohne Werte) | G-M3 (Bedingung nach ENT-182), Ankerinhalt |
| **Benennung** | bewusst kein Name aus `living.party_names` (die Gesellschaften können in Dungeons lebend auftauchen) | – |

**Bedingung des Einsiedlers (Vorschlag, mechanisch prüfbar mit vorhandenen Bausteinen):** „Bring me the company's badge from the watch tower.“ Das ist eine gebuchte Übergabe eines Ankerobjekts (`give` an die Ankerperson), keine neue Tatart. Ob er danach lehrt, bleibt seine freie Entscheidung (ENT-182). Die erzählerisch stärkere Bedingung „bring my captain to rest“ bräuchte eine neue belegbare Tat und gehört zu D3 (gewaltfreie Ziele).

**Lorebook-Entwurf (S1):**
```text
LEGEND — THE GREY FORD COMPANY [TALES, NOT TRUTH]
Some sixty years ago a Guild company from Alderwatch rode west and never came back; the Guild roll there still marks them missing. Descendants of one of the fallen say their patron betrayed them to save the fee. Taverns sing "The Lantern That Did Not Go Out", in which the company walks into the light. Herders of the western moor say an old hermit in the hills was one of them.
No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.
```
Schlüssel: `Grey Ford Company`, `Grey Ford`, `Lantern That Did Not Go Out`. ≈ 560 Zeichen.

### 4.4 L3 · Die Schule ohne Dach (Caelreth, the Spring Hills)

| Ebene | Inhalt | Ort im System |
|---|---|---|
| **Überlieferung** | „Hill schools were superstition“ (offizielle Kollegiengeschichte) · „Our ancestress invented the water ward“ (ein Magierhaus) · „There are stone seats in the hills where the sky-teachers sat“ (Hirten) · „The hill-masters learned from the forest“ (Gesandte des Court) | Lorebook S1 |
| **Weltwahrheit** | Vor den Kollegien lehrten Hügelmeister unter freiem Himmel an Quellen; ihre Schutztechnik nutzt fließendes Wasser als Leiter. Sie lehrten unter einem Pakt mit einem Quellgeist. Ein Magierhaus stahl ihre Aufzeichnungen und gab die Technik als eigene aus | S3 Fakten |
| **Spuren** | verwitterte Inschrift an den Steinsitzen · Abschrift im Archiv des Hauses (`secret`) | Wissen in Ankern |
| **Physische Überreste** | the Seats of the Spring (offen, Inschrift) mit verborgenem Manualfragment · der Quellgeist | G-M1 (§6.3); Geist als Person, bis M-S2 (Beleg 08 §4.4) |
| **Wissensquellen** | `local`: Hirten · `secret`: Archivarin des Hauses, der Quellgeist | – |
| **Belohnung** | legitime F-Lernquelle (Manualfragment, ausgewiesener Inhalt nach ENT-178) für eine Schutztechnik über vorhandene Lernregeln · eine echte Wahl, wem Alaric die Wahrheit erzählt | Ankerinhalt, LEARN |
| **Nie** | automatische Technikvergabe; das Haus darf feindlich reagieren, nur über gebuchte Vorgänge | – |

**Technische Lücke [T]:** Der Quellgeist soll die Wahrheit bestätigen können. In .278 darf nur der PC oder eine Person Quelle eines `learn` sein (`world.js:1853`). Bis M-S2 wird der Geist als Person eingeführt (nicht kampffähige Rolle), oder die Bestätigung kommt aus eigener Anschauung der Inschrift. Ein gehaltenes Dokument als Quelle sieht erst der noch nicht abgenommene Arbeitsstand .279 vor (K1.1, `world.js:1907`); LEARN (D3) muss die zulässigen Quellen ohnehin festlegen.

**Lorebook-Entwurf (S1):**
```text
LEGEND — THE SCHOOL WITHOUT A ROOF [TALES, NOT TRUTH]
Caelreth's colleges teach that the old hill schools were superstition. One mage house claims an ancestress invented the water ward that some scholars still study. Herders of the Spring Hills say there are stone seats by a spring where "the sky-teachers" sat, and envoys of the Verdant Fang Court say the hill-masters learned from the forest. The colleges and the house dislike the question.
No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world; do not present one.
```
Schlüssel: `School Without a Roof`, `roofless school`, `hill-masters`, `sky-teachers`, `Seats of the Spring`. ≈ 600 Zeichen.

### 4.5 Drei-Zugänge-Prüfung (Heuristik, ENT-223)

| Legende | Zugang 1 | Zugang 2 | Zugang 3 | weiterer Verweis |
|---|---|---|---|---|
| L0 | Ortskunde Hirten/Wirtsleute (B 3A) | Umlandsuche im Thornfell (G-M1) | Brief im Archiv Blackgate | Kobold-Ältester (L1-Umfeld) |
| L1 | Brauch am Balken (öffentlich) | Ratsprotokoll (Archivzugang) | Kobold-Händler am Grenzmarkt | Eidstein → spätere Grenzmark-Inhalte |
| L2 | Gildenrolle Alderwatch | Lied in Schenken | Hirten des Westmoor → Einsiedler | Turmruine → Abzeichen |
| L3 | Hirten der Spring Hills | Inschrift an den Steinsitzen | Archiv des Hauses | Court-Gesandte |

Die Tabelle ist eine **Prüfhilfe beim Inhaltsbau**: Gleichartige Zugänge zählen einmal, kein Zugang ist Pflicht, keiner erzeugt eine Suchkette (ENT-223).

---

## 5. Modularer Fundstättenkatalog

Grundregel: **Gewöhnliche Ruinen bleiben gewöhnliche Orte.** Die Erzählung darf jederzeit Ruinen, verlassene Höfe oder Schauplätze erfinden (Narratorvertrag: Erfindung im Leerraum); sie tragen keinen mechanischen Sonderwert (Fachplan G §2.4 Regel 1–2; ENT-175). Ein Ort wird **Fundstätte** (Weltanker), wenn ihn handgeschriebener Inhalt mit festem Inhaltskatalog anlegt, und **Dungeon** nur bei dauernder Ursache mit Reset (Beleg 07 §1).

| Typ | Eignung | Zugang typisch | Inhalt typisch (G §3.2, F/E ≤ superior) | Zeichen | Wissensweg | „Nichts Wertvolles“ zulässig |
|---|---|---|---|---|---|---|
| **Verlassenes Gebäude** (Hof, Mühle, Wegstation) | GO · FS | open, Versteck hidden | Werkzeug, Vorrat, Münzen eines Eigentümers (Eigentum!) | kalter Herd, zugenagelte Läden | Nachbarn, Erben | ja |
| **Ruine** (Turm, Burgstall, Kapelle) | GO · FS · selten LD | open + hidden-Teil | Bruchstücke, Material, Inschrift | Mauerreste auf Anhöhe | Hirten, Karten | ja |
| **Historischer Schauplatz** (Schlachtfeld, Brandstätte, Eidstein) | GO · FS | open | Wissen, Abzeichen, gelegentlich Waffe (common/fine) | Hügel, Krähen, Gedenkstein | Chroniken, Veteranen | ja |
| **Besonderer Naturort** (Quelle, Steinkreis, alter Baum, Höhle) | GO · FS · Habitat | open; Gabe/Verbot | Material, Wissen; Segen nur als Erzählung | Bänder, Opfergaben, Lichter | Ortskunde, Court-Gesandte | ja |
| **Alte Werkstatt** (Köhlerplatz, Schmelze, Steinmetzhütte) | GO · FS | open + locked | Werkzeug, Halbzeug, Muster, selten feines Stück | Schlacke, Spänehaufen | Zunft, Steinbruchleute | ja |
| **Vergessene Lehrstätte** (Hügelschule, verlassene Kammer eines Hauses) | FS | hidden/locked | Manual/Primer **nur in ausgewiesenem Inhalt**; Inschrift (Wissen) | Steinsitze, gekratzte Diagramme | Archive, Gelehrte | selten |
| **Überrest eines Ereignisses** (Lager einer verschollenen Gruppe, Wrack, Karrenunglück) | FS | open | gewöhnliche Lagerbeute (Engine-Bestand, keine Wortliste), Brief/Karte (meldet anderen Anker) | Asche, Spuren, verstreute Ladung | Gilde (Vermisstenrolle), Fuhrleute | ja |

**Aufnahmetest je Eintrag (Unterscheidbarkeitstest, Forschung I Beleg 08 §3):** Welche Spielerentscheidung verändert die Fundstätte? Woran erkennt man sie ohne HUD? Wer beides nicht beantworten kann, gehört in die Narrator-Kulisse.

---

## 6. Erste Fundstätten je Startreich [E] (O-G3-A: zwei bis vier je Startreich)

Format nach Fachplan G §2.2 (gekürzt). Alle `origin: content`, `owner: world`, Ankerort im Startbaum `known: 'unknown'`, Eltern = Region (Beleg 05 §6).

### 6.1 Duskreach

| Anker | Art | Region, `near` | Zugang | Inhalt | Zeichen | `secrecy` | Legende |
|---|---|---|---|---|---|---|---|
| `anchor.w.duskreach.cairn_hollow` – Cairn Hollow | Hügelgrab | the Thornfell, `near` Ashbridge | hidden (Deckstein, PER moderate, dann STR) | c1 open: Grabstaub (Material, 2) · c2 hidden: feiner F-Dolch mit abgeriebenem Wappen (`provenance: heirloom`) · c3 hidden: Gefolgsmann-Inschrift (lernbarer Fakt) | ein Ring umgestürzter Steine, Krähen über einem eingesunkenen Hügel | local | L0 |
| `anchor.w.duskreach.broken_shrine` – the Broken Shrine | Schrein | the Thornfell | open | Wissen (Lied von den drei Wächtern als Inschriftfragment); Opfergaben **nicht** nehmen = Weltfolge | Bänder an einem gespaltenen Stein | local | L0 |
| `anchor.w.duskreach.quarrymens_hut` – the Quarrymen's Hut | alte Werkstatt | the Ashbridge March, `near` Ashbridge | open + locked (Kiste) | open: Werkzeug, Seil (Lagerbestand) · locked: Vermessungsbuch des Steinbruchs (meldet einen verlassenen Grenzposten in den Hügeln – Entdeckungsweg zu Scarp Hold, Beleg 07) | eingestürzte Hütte am aufgegebenen Bruch | local | – (Steinbruch-Vorgeschichte, ENT-202) |

### 6.2 Valedorn

| Anker | Art | Region | Zugang | Inhalt | Zeichen | `secrecy` | Legende |
|---|---|---|---|---|---|---|---|
| `anchor.w.valedorn.greyford_watch` – Greyford Watch | Turmruine | the Westmoor, `near` Alderwatch | open + hidden (Mauernische) | open: verrostete Laterne (Kuriosität) · hidden: Kompanieabzeichen (Objekt ohne Werte, `provenance`) | ein schiefer Turm über einer grauen Furt | local | L2 |
| `anchor.w.valedorn.westmoor_hermit` – der Einsiedler | Meister (`teacher`) | the Westmoor | Person, reservierte Identität | lehrt eine Schutztechnik E; Bedingung: Abzeichen übergeben; darf ablehnen | Rauch aus einer Hütte im Moor | secret (Hirten wissen „ein alter Mann“) | L2 |
| `anchor.w.valedorn.drowned_mill` – the Drowned Mill | verlassenes Gebäude | the Alder Vale | open + hidden | open: Mühlstein, nichts Wertvolles · hidden: Münzbeutel des Müllers (Eigentum der Erben – Nehmen ist erzählte Handlung mit Weltfolge) | ein Mühlrad im Schilf, Hochwasserlinie an der Wand | local | – |

### 6.3 Caelreth

| Anker | Art | Region | Zugang | Inhalt | Zeichen | `secrecy` | Legende |
|---|---|---|---|---|---|---|---|
| `anchor.w.caelreth.seats_of_the_spring` – the Seats of the Spring | vergessene Lehrstätte | the Spring Hills, `near` Glassmere | open + hidden (unter dem flachen Stein) | open: Inschrift (lernbarer Fakt) · hidden: Manualfragment F (`teaches` eine Schutztechnik, ausgewiesener Inhalt) | Steinsitze im Halbkreis an einer Quelle | local | L3 |
| `anchor.w.caelreth.survey_camp` – the Abandoned Survey Camp | Überrest eines Ereignisses | the Spring Hills | open | Lagerbestand (Werkzeug, Proviant), Studentenkarte (meldet eine stillgelegte Kristallader – späterer Weg zu Singing Seam, Beleg 07) | ein eingestürztes Zelt mit Akademieblau | guild | – |

**Grenzen (ENT-178, ENT-179):** höchstens superior; Unikatmerkmal nur in ausdrücklich ausgewiesenem Inhalt (hier keines); kein Skill Stone; Einstiegsdungeons unberührt.

---

## 7. Frühe Einführung und spätere Verankerung

| Zeitpunkt | Was | Gefahr | Schutz |
|---|---|---|---|
| **I-P1 (Legenden-S1) (vor G-M0 möglich)** | L1 und L2 als S1-Lore; L0 und L3 erst mit I-P6 | Narrator erfindet Überreste mit Wert | Schutzzeile im Eintrag; L1 hat nur ein öffentliches Wahrzeichen; L2 nur eine Gildenrolle |
| **I-P6 (mit G-M1)** | Fundstätten §6, Lore L0 und L3, `links` auf Legenden | Lokalisierung ohne eigene Leistung | GPT-FG-01: Bericht, Lokalisierung, Besuch, Fund getrennt |
| **I-P10 (mit G-L2 + D3)** | Legendenanker mit Wahrheit, Versionen als zugeordnete Claims, LEARN, Tat `legend:<id>:truth` | Narratorspoiler | Wahrheit nur als HIDDEN in der LEARN-Szene; Journal zeigt Versionen als Hörensagen |

**Keine Hauptquest:** Keine Legende erzeugt einen Auftrag, ein Ziel oder einen Hinweis von selbst. Ein Spieler kann „die Wahrheit über …“ als persönliches Vorhaben setzen (D3 `goal.set`, nur mit Spielerzitat).
