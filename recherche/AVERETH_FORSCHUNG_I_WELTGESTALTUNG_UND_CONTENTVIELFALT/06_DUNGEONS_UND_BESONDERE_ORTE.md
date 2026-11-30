# Forschung I · Beleg 06 – Dungeonidentität und besondere Orte

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Monsterökologie](05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · [Legenden](07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md)

**Status:** Inhaltsvorschläge **[V]**, keine Kanon-, Produkt- oder Balanceänderung. **Die drei Einstiegsdungeons bleiben unverändert** (Mossback Warrens, Glimmerdeep Grotto, Old Crown Catacombs; ENT-101, ENT-162, GPT-G-03). Die bestätigte E-Kalibrierung gilt als Rahmen, es wird **keine neue Kalibrierung** vorgenommen.

---

## 1. Abgrenzung: Was ist ein Dungeon, was ein besonderer Ort?

| Merkmal | **Echter Living Dungeon** | **Weltanker-Fundstätte** (G-M1) | **Gewöhnliche Ruine/Höhle** | **Gefährlicher Ort/Habitat** |
|---|---|---|---|---|
| Kanon/Plan | Kanon §7, `lore.dungeons` [K]; Etagen E2 [Z] | Fachplan G §3 [Z] | Kanon §7 D1b, Lorebook #35 [K] | Populationen, `features` [P] |
| Torerscheinung, Kapazität, Gesellschaften | ja (wo etabliert) | nein | nein | nein |
| Ebenen und Abschnittsfolge | ja, linear, fest (D1, keine Seitenkammern ENT-30) | nein (ein Ort mit Merkmalen) | nein; keine automatische Raumnavigation | nein |
| Begegnungen | feste Slots je Ebene und Zyklus (Diener, Wächter, Boss) | optionaler Wächter als reservierte Identität | was die Erzählung zeigt, nach PULSE/Gewaltregeln | Population des Gebiets |
| Reset/Wiederkehr | spielzeitgebundener Reset je Rang | **einmalig** (Inhalt einmal) | keiner | Population bleibt |
| Beute | normale Beute + Sonderbelohnung Elite/Wächter/Boss (Bossloot V1) | fester Inhalt aus Katalog, ≤ superior | erzählte Funde (Herkunftsprüfung später, O-G11-C) | Körperbeute |
| Wer kontrolliert den Zugang | Gilde, Akademie, Tempel, Adel, Krone (`control`) | Weltlage (oft niemand) | oft niemand | – |
| Typischer Wiederkehrgrund | Reset, Ressourcen, Gildenräumung, tiefere Ebenen | keiner, außer Folgeanker/Legende | Neugier, neuer Anlass | Jagdaufträge |

**Faustregel [V]:** Ein Ort wird nur dann ein **echter Dungeon**, wenn er eine **dauernde Ursache** hat, die Wesen und Ressourcen immer wieder hervorbringt (Manakonzentration, Bau, Nest, Gruft mit Bindung), **und** wenn wiederholte Besuche spielerisch tragen. Alles Einmalige ist eine Fundstätte; alles Alltägliche bleibt ein gewöhnlicher Ort.

---

## 2. Rahmen aus Kanon und E-Kalibrierung [K/Z]

| Vorgabe | Quelle |
|---|---|
| Gemeinsame persistente Weltorte; Tor, Etagen, Kapazität, Population, Ressourcen, Wächter/Bosse, spielzeitgebundener Reset; Stärke folgt Dungeon/Etage, nie PC-Level; keine Pflichtfolge dreier Kämpfe | Kanon §7 |
| Ebene = feste, endliche, lineare Abschnittsfolge; Begegnungen je Zyklus im selben Abschnitt; Weg hinab am Ende, ggf. hinter einem Siegel; keine Seitenkammern, keine Schleifen; erzählte Räume außerhalb echter Dungeons erzeugen keine Navigation | Kanon §7 (D1, D1a–D1d), ENT-30 |
| Thema und dominante Ökologie, die sich nicht ohne Ursache ändern; eine Art allein legt keinen Rang fest | Lorebook #35 |
| Eine Eintrittsgruppe; Fallen auf bekanntem Weg (D9) | Kanon §7 (R2-04, D9) |
| Neue anspruchsvollere Etagen **zuerst in neuen eigenständigen Dungeons**, Einstiegsdungeons unverändert | ENT-100, ENT-101, ENT-162 |
| Schwere Körperpläne (z. B. Bär) zunächst als **Wächter oder Einzelgegner** mit leichterem Boss | ENT-163 |
| Überwiegend **1–2 gleichzeitig kämpfende Gegner je Abschnitt**; gelegentlich größer | ENT-165 |
| Kandidatenprofile F_K 7–9/9–10/10–11, F_H 8–10/10–11/11–12 (Diener/Wächter/Boss) als **experimentelle Ausgangswerte**, keine beschlossenen Level | ENT-166 |
| Gelegentlich passendes **Nahkampfgefolge** beim Boss; Fernkampf/Schamanen später nach Ökologie und Schwierigkeit | ENT-167, ENT-190 |
| E2 zuerst mit **neuen oberen F-Dungeons**; obere E-Dungeons zurückgestellt; keine D+-Inhalte | ENT-187 |
| Rastfreiheit nur als freiwillige Tat, keine erzwungene rastlose Kette | ENT-188 |
| Gründungsmerkmale und Entdeckbarkeit (`public: false`) nur in **neuen** Dungeons; Zyklusmerkmale später | ENT-151, Fachplan G §4.3 |

**Folge für diesen Katalog:** Jede Dungeonidee ist als **neuer eigenständiger Inhalt** gedacht, mit oberer F-Bandhälfte als erstem Ziel. E-Varianten sind als spätere Option markiert. Gegner nutzen ausschließlich die 19 vorhandenen Körperpläne.

---

## 3. Die Dungeon-Identitätskarte [V]

Erweitert den vorhandenen `lore.json`-Dungeoneintrag (Name, Nähe, Lage, Thema, Rang, Ebenen, Kontrolle, `living`) um die Felder aus Fachplan G (`public`, `founding`) und um Lore-Felder, die **keine** Mechanik tragen:

| Feld | Inhalt | Mechanik? |
|---|---|---|
| **Herkunft** | Ursache (Mana, Bau, Grab, Ruine) und Geschichte in 2–3 Sätzen | nein (Lore) |
| **Ökologie** | wer frisst wen, woher kommen Wesen nach dem Reset, was hält den Ort am Leben | nein (Lore, erklärt Slots) |
| **Gründungsmerkmal** | `resource` / `signature_reward` / `lore` (später `boss_signature`) | ja, G-M6 [Z] |
| **Typische Gegner** | Slots je Ebene mit Körperplänen | ja, vorhanden |
| **Begegnungsgestaltung** | 1–2 Gegner je Abschnitt, gemischte Teilgruppen, ruhige Abschnitte (`pace`) | ja, vorhanden/E2 |
| **Umweltgefahren** | `features` (hazard/obstacle) auf dem Weg, D9-Regeln | ja, vorhanden |
| **Entdeckung** | öffentlich (Gilde) oder `public: false` mit Anker-Wegen (Gerücht, Karte, Legende, Umlandsuche) | ja, G-M6 |
| **Besondere Gegenstände** | Ressourcen, Bossloot V1, Trophäen; Unikat nur über Anfertigung/Weltanker | ja, vorhanden/EP |
| **Lehrquellen** | Manual/Stone nur in ausgewiesenem Inhalt; Inschriften als Wissen | EP (G-M1/M3) |
| **Freiwillige Abenteuer** | Gildenräumung, Bergung, Rettung, Erkundung, Legendenspur | EP (Fachplan D) |
| **Wiederkehr vs. Einmaligkeit** | Was lohnt den zweiten Besuch? Was gibt es nur einmal? | Reset vorhanden; Anker einmalig |
| **Kontrolle** | wer hält den Zugang, welche Gebühr | ja, vorhanden (`control`, `gate`) |

**Ergänzungen aus der externen Recherche [V]** ([Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) §3.1, IX-21 und IX-22):
- **Zeichen am Tor:** Ein sichtbares Merkmal am Eingang kündigt Schauplatztyp und Gefahrenart an, etwa Siegeltüren, Grubenhaspel oder warme Luft. Die Gattung wird so zum lesbaren Versprechen (Vorbild: die kleinen Dungeons in Elden Ring). Die Zeile gehört zur Identitätskarte als Lore.
- **Narratorregel „Bauform wiederkehrend, Einzelheit nie doppelt“:** Abschnitte desselben Schauplatztyps dürfen sich in der Bauweise gleichen, aber kein Detail wiederholen. Nach den Erfahrungen mit Skyrim stören wiederholte Details stärker als wiederholte Architektur.
- **Eigengesetz als Lorezeile:**
  - Echte Dungeons folgen eigenen Gesetzen, und das erklärt den Reset in der Welt.
  - Gewöhnliche Höhlen sind dagegen unterirdische Wildnis ohne Reset (Kanon §7).
  - Ein Dungeon ist **nie handelnder Akteur**. Ob Dungeons von Mana und Kampf „zehren“, bleibt Gelehrtenstreit und damit Überlieferung.

---

## 4. Katalog der Schauplatztypen

Legende Eignung: **LD** echter Living Dungeon · **FS** Fundstätte (Weltanker, einmalig) · **GO** gewöhnlicher Ort · **HB** Habitat. Rang: **F↑** obere F-Bandhälfte (erstes Ziel) · **F↓** untere · **E** später (ENT-187).

### 4.1 Vergessene Festung (Grenzfort, Burgruine)

| Feld | Inhalt |
|---|---|
| Eignung | LD (wenn eine Bindung die Besatzung hält) · FS (Waffenkammer) · GO |
| Herkunft | Grenzfort eines alten Krieges; ein Eid band die Besatzung über den Tod hinaus, oder Goblins haben die Ruine besetzt |
| Ökologie | gebundene Skelette wiederholen ihre Wache (S0); oder ein Goblinbau nutzt Mauern und Keller |
| Gründungsmerkmal | `lore`: Wachbuch mit dem Eid (Legendenspur) · `signature_reward`: Schild des Kommandanten (≤ superior) |
| Gegner | Ebene 1: *skeleton* Wachen (1–2 je Abschnitt), Wächter: gepanzertes Skelett · Ebene 2: Kommandant (Boss, *skeleton*) mit einem Nahkampf-Gefolgsmann (ENT-167) |
| Begegnungen | Torhof, Wehrgang, Kaserne, Turmtreppe; ruhige Abschnitte mit Spuren des letzten Tages vor dem Fall |
| Umweltgefahren | einsturzgefährdeter Wehrgang (hazard), verschüttete Treppe (obstacle) |
| Entdeckung | Gerücht von Hirten („Lichter auf der alten Burg“), Karte in einem Archiv |
| Gegenstände | alte Waffen (gewöhnlich), Wachbuch (Wissen), Ehrenabzeichen (Trophäe) |
| Lehrquelle | eine Kampfinschrift des Kommandanten (Manual F, nur ausgewiesen) |
| Freiwillige Abenteuer | Eid lösen statt kämpfen (Bestattung, Tempelwächter), Waffen für die Garnison bergen |
| Wiederkehr | solange der Eid hält (Reset); gelöster Eid = Legendenfolge (Nutzerentscheidung, ob ein Dungeon so enden kann – siehe §6) |

### 4.2 Magisches Bergwerk (Kristall- oder Erzmine mit Manaader)

| Feld | Inhalt |
|---|---|
| Eignung | LD · HB (Außenbereiche) |
| Herkunft | Bergleute schlugen eine Manaader an; Kristallwuchs und Wesen kehren immer wieder |
| Ökologie | Kristallkäfer weiden Kristall, Mineralschleime zersetzen Abraum, eine Königin brütet in der tiefsten Halle |
| Gründungsmerkmal | `resource`: reiche Ader mit seltenem Kern (G-10-Muster) |
| Gegner | *arthropod* (Käfer), *slime* (Schleime), Boss Käferkönigin oder ein *bear*-Wächter, der sich in den Stollen verirrte (ENT-163) |
| Begegnungen | Förderschacht, Stollen, Kristallhalle; verlassene Knappenwerkzeuge in ruhigen Abschnitten |
| Umweltgefahren | Steinschlag, schlechte Luft (Erzählung), überflutete Strecke als Hindernis |
| Entdeckung | öffentlich (Grubenherr vergibt Lizenzen) oder versteckt (stillgelegt nach Unglück) |
| Gegenstände | Kristallsplitter (Ressource), Grubenlampe des Steigers |
| Lehrquelle | – |
| Freiwillige Abenteuer | Verschüttete retten, Lohnkasse bergen, Lizenzstreit Akademie vs. Schürfer |
| Wiederkehr | Reset und Ressource; Gildenräumung im Auftrag des Grubenherrn |

### 4.3 Überfluteter Tempel

| Feld | Inhalt |
|---|---|
| Eignung | LD (wenn der Tempel eine Quelle hält) · FS |
| Herkunft | Ein Flusstempel versank, als der Fluss seinen Lauf änderte; die heilige Quelle speist ihn weiter |
| Ökologie | Wasserräuber im Hauptschiff, Schlangen in den Nischen, ein Totengeist der letzten Priesterin |
| Gründungsmerkmal | `lore`: Inschrift über die Quelle und den alten Orden · `resource`: Quellwasser (Heiltrank-Zutat, nur Material) |
| Gegner | *aquatic*, *serpent*, Boss *spirit* (Totengeist) – magisch, MEDIUM; für F-Solisten deutlich angekündigt |
| Begegnungen | Vorhof im Schilf, halb versunkenes Schiff, Krypta über der Quelle |
| Umweltgefahren | tiefes Wasser (Hindernis), rutschige Stufen (hazard) |
| Entdeckung | Fischer erzählen von „Glocken unter dem Wasser“ |
| Gegenstände | Tempelschmuck (Eigentum eines Ordens! Nehmen hat Weltfolgen) |
| Lehrquelle | Gebetstafel als Wissen über die Heilerorden |
| Freiwillige Abenteuer | Totengeist zur Ruhe bringen, Reliquie an den Orden zurückgeben |
| Wiederkehr | Reset; Wiederkehr der Fische und Schlangen ist ökologisch erklärt |

### 4.4 Alte Akademie (Forschungsruine)

| Feld | Inhalt |
|---|---|
| Eignung | LD · FS (Bibliothek) |
| Herkunft | Ein Kolleg wurde nach einem Experiment aufgegeben; die Manaanlage läuft weiter |
| Ökologie | entflohene Versuchstiere, Schleime aus Laborabfällen, ein gebundener Geist des Rektors |
| Gründungsmerkmal | `lore`: Forschungsnotizen (Legendenspur) · `signature_reward`: Fokus des Rektors (≤ superior) |
| Gegner | *arthropod*, *slime*, *spirit*; **Konstrukte bräuchten einen neuen Körperplan** (nicht vorhanden) → vorerst nicht verwenden |
| Begegnungen | Hörsaal, Labor, Archiv, Turmobservatorium |
| Umweltgefahren | instabile Manaflüsse (hazard), versiegelte Türen (obstacle mit Prüfung) |
| Entdeckung | Akademie bestreitet die Existenz; ein Student kennt den Weg |
| Gegenstände | Reagenzien, Instrumente (Material) |
| Lehrquelle | **Primer/Manual F als ausgewiesener Inhalt**; Skill Stone nur ausnahmsweise (O-G5-A) |
| Freiwillige Abenteuer | Notizen für ein Kolleg bergen oder vernichten (moralische Wahl ohne Moralzahl) |
| Wiederkehr | Reset; Akademie will Zugang kontrollieren (`control`) |

### 4.5 Monsterkolonie (Insektenstock, Goblinbau, Wolfsbau)

| Feld | Inhalt |
|---|---|
| Eignung | LD (Bau/Stock) · HB (Kolonieumland) |
| Herkunft | Eine Art hat sich dauerhaft eingenistet; der Bau wächst nicht über bloße Zeit (ENT-65), sondern hat feste Ebenen |
| Ökologie | Sammler/Späher außen, Krieger innen, Brut und Königin/Häuptling in der Tiefe |
| Gründungsmerkmal | `resource`: Wachs/Harz/Seide · `lore`: Kerbtafeln der Goblins |
| Gegner | *arthropod* oder *goblin* + *goblin_shaman* (Fernkampf später, ENT-190) oder *wolf* mit Alphatier |
| Begegnungen | Eingangstunnel, Vorratskammer, Brutkammer (linear, keine Seitenkammern) |
| Umweltgefahren | enge Gänge, Fallgruben der Goblins (hazard, D9) |
| Entdeckung | Gildenwissen (Jagdaufträge im Umland), Spurenketten |
| Gegenstände | gestohlene Werkzeuge mit Eigentümern (Rückgabe als Weltfolge) |
| Lehrquelle | – |
| Freiwillige Abenteuer | **Verhandlung mit dem Bau** (nur Erzählung, bis M-S2), Geisel befreien, Ursache der Überfälle finden |
| Wiederkehr | Reset; Kolonie kehrt zurück, solange die Ursache besteht |

### 4.6 Organisches Höhlensystem („lebende“ Höhle, Pilz- oder Wurzelgrotte)

*Begriff bewusst nicht „Living Dungeon“, um die Systembezeichnung nicht zu verwischen.*

| Feld | Inhalt |
|---|---|
| Eignung | LD (wenn Mana die Grotte nährt) · GO |
| Herkunft | Pilzgeflecht oder Wurzelwerk durchzieht eine Höhle; Sporen und Mana erzeugen eine eigene Nahrungskette |
| Ökologie | Pilzfresser (rat), Räuber (serpent), Schleime als Zersetzer, ein Bär im Winterschlaf als Wächter |
| Gründungsmerkmal | `resource`: Leuchtpilze (Alchemiezutat) |
| Gegner | *rat*, *serpent*, *slime*, Wächter *bear* (ENT-163), Boss eine große Schlange |
| Umweltgefahren | Sporenwolken (hazard), wuchernde Wurzeln (obstacle) |
| Entdeckung | Kräuterkundige, Pilzsammler |
| Freiwillige Abenteuer | Heilpilz für ein krankes Dorf holen |
| Wiederkehr | Reset und Pilzernte |

### 4.7 Grabstätte (Hügelgrab, Gruft, Katakombe)

| Feld | Inhalt |
|---|---|
| Eignung | **FS** (Hügelgrab, einmalig – vgl. Beispiel Cairn Hollow [B]) · LD (große Gruft mit Bindung, wie Old Crown [P, unverändert]) · GO |
| Herkunft | Bestattung eines Herrschers, Kriegers, einer Familie; Grabräuber oder Entweihung lösen Untote aus |
| Ökologie | Untote vermehren sich nicht: ihre Zahl folgt den Toten und der Ursache (Beleg 05 §6.10) |
| Gründungsmerkmal | `lore`: Grabinschrift · `signature_reward`: Grabbeigabe (≤ superior) |
| Gegner | *skeleton*, *ghoul*, Boss gebundener Toter |
| Umweltgefahren | Fallsteine, Grabgase (Erzählung), Siegel |
| Entdeckung | Steinkreise, Hirtengerüchte, Archivkarten |
| Freiwillige Abenteuer | Totenruhe wiederherstellen, Grabräuber stellen, Erben finden |
| Wiederkehr | LD: Reset solange Bindung; FS: einmalig |

### 4.8 Verlassene Stadt oder Siedlung

| Feld | Inhalt |
|---|---|
| Eignung | **GO** (Bezirke als Stätten) · FS (Schatzkammer, Archiv) · selten LD (nur die Unterstadt) |
| Herkunft | Seuche, Krieg, verlagerter Handel, Manawandel (Beleg 01 §8) |
| Ökologie | Wildtiere in Ruinen, Aasfresser, Plünderer (Personen), Ghule auf dem Friedhof |
| Gegner | Population des Umlands, Personen (Banden) |
| Umweltgefahren | Einsturz, Brunnen, Keller |
| Entdeckung | Legenden, Karten, Händlergeschichten |
| Freiwillige Abenteuer | Erbstück für Nachfahren holen, Rückkehr der Bewohner vorbereiten |
| Wiederkehr | keiner außer neuer Anlass |

### 4.9 Naturheiligtum (Hain, Quelle, Steinkreis, alter Baum)

| Feld | Inhalt |
|---|---|
| Eignung | **FS** (Schrein/Kuriosität, G §3.1) · GO · selten LD |
| Herkunft | Ort eines Geistes oder alten Paktes; im Court Teil des Reviers einer Linie |
| Ökologie | Ortsgeist, scheue Tiere, die hier nicht gejagt werden |
| Gegner | meist keine; Wächtergeist nur bei Frevel |
| Gründungsmerkmal | `lore` (Pakt), keine Sonderbeute (Opfergaben nehmen = Weltfolge) |
| Entdeckung | Bänder an Bäumen, Lichter, Gerüchte |
| Freiwillige Abenteuer | Pakt erneuern, Frevel sühnen, einen Geist befragen (Wissen) |
| Wiederkehr | Ort bleibt; Begegnungen nach Anlass |

### 4.10 Ruinen früherer Kulturen

| Feld | Inhalt |
|---|---|
| Eignung | FS · GO · LD (wenn Mana-Anlage aktiv) |
| Herkunft | **keine einheitliche Vorläuferzivilisation** (Lorebook #3); jede Region hat ihre eigene Schicht |
| Ökologie | abhängig vom Ort |
| Gründungsmerkmal | `lore`: Inschrift in alter Schrift (Legendenspur, Beleg 07) |
| Freiwillige Abenteuer | Schrift entziffern lassen (Gelehrte), Fundstücke einem Archiv geben oder verkaufen |
| Wiederkehr | einmalig (FS) oder Reset (LD) |

### 4.11 Weitere Schauplatztypen (Kurzkatalog)

| Typ | Eignung | Gegner (Körperpläne) | Gründungsmerkmal | Kernidee |
|---|---|---|---|---|
| **Spinnennest** (kanonisches Themenbeispiel) | LD F↑ | arthropod; Wächter große Spinne | `resource`: Spinnseide | Kokons mit verschwundenen Tieren; Seide für Schneider |
| **Wolfsklamm/Raubtierschlucht** | LD F↑ | wolf, feline; Wächter Bär | `signature_reward`: Pelz des Alphatiers | Rudel in einer engen Schlucht; Hirten verlieren Vieh |
| **Goblinfestung** (Palisadenburg) | LD F↑ | goblin, goblin_shaman (später) | `lore`: Kriegstrommel als Signal | größerer Bau als Mossback, eigene Geschichte |
| **Banditenversteck/Schmugglerhöhle** | FS · GO | **Personen** (Banditen-Vorlage), keine Dungeon-Slots | Diebesgut mit Eigentümern | Menschen sind keine Living-Dungeon-Slots (Slots nutzen Körperpläne) |
| **Wachturmruine** | FS · GO | Population/Personen | Signalbuch | Aussichtspunkt, Wegmarke (Beleg 01) |
| **Moorabtei** | LD · FS | skeleton, spirit, serpent | `lore` | versunkenes Kloster, Irrlichter |
| **Salz- oder Sinterhöhle** | LD · GO | slime, rat, arthropod | `resource`: Salz/Sinterkristall | Salzhändler, Sole |
| **Mühlendamm/Schleusenwerk** | GO | aquatic | – | Hindernis, Flutgefahr, Wasserrechtsstreit |
| **Schlachtfeld** | HB · FS | ghoul, skeleton, raptor | – | Ghule als Aasfresser der Toten, Erinnerung |
| **Unterstadt/Kanäle** | GO | rat, slime | – | Stadtschmuggel, keine Systemnavigation |
| **Glutspalten** (Dominion-Grenze) | LD **E** | armored_beast, serpent | `resource`: Schwefel/Obsidian | später, nach E-Freigabe |
| **Wurzelkathedrale** (Court) | FS/LD **E** | spirit, feline, bear | `lore`: Pakt | Zugang ausgehandelt |
| **Konstruktgewölbe** (kanonisches Themenbeispiel) | LD | **neuer Körperplan nötig** | – | erst mit eigener Entscheidung |
| **Drachenheiligtum** (kanonisches Themenbeispiel) | LD hoch | hochrangig | – | fern, D+ nicht freigegeben |

---

## 5. Begegnungsgestaltung innerhalb der linearen Abschnittsfolge [V]

Vielfalt entsteht **ohne Seitenkammern** (ENT-30) aus:

| Mittel | Beispiel | Mechanik |
|---|---|---|
| Gemischte Teilgruppen | ein Goblin-Speerträger mit einem Wolf | E2 `with` [Z] |
| Ruhige Abschnitte mit Spuren | verlassenes Lager einer fremden Gesellschaft | `pace` [P] |
| Standortwechsel im Abschnitt | Gegner auf zwei Distanzbändern (User21: „hatten wir davor noch nie“) | Mehrbandgruppen .277 [P] |
| Gefahren auf dem Weg | Fallgrube vor dem Wächter | `features`, D9 [P] |
| Wächter mit Bedeutung | gepanzertes Skelett trägt das Wachbuch | Slot + Gründungsmerkmal |
| Fremde Gesellschaften | eine Gruppe ist vorher durch, Spuren oder Begegnung | `parties` [P] |
| Erzählte Ökologie | Käfer weiden, Schleime räumen auf, Boss schläft | Narrator |
| Siegel als Schwelle | Siegel über der Treppe bricht bei Räumung | `sealed`, `manifest` [P] |

---

## 6. Wiederkehr oder Einmaligkeit – glaubwürdige Gründe [V]

| Grund für wiederholte Besuche | Mechanik | Grund für Einmaligkeit | Mechanik |
|---|---|---|---|
| Wesen kehren zurück (Reset aus Ursache) | `reset_days` [P] | ein Schatz, der weg ist | Weltanker einmalig [Z] |
| Ressource wächst nach | `resources` [P] | ein gelüftetes Geheimnis | Wissen gebucht |
| tiefere Ebene erst später erreichbar | Ebenen/Siegel [P] | ein gelöster Eid, eine befreite Seele | Legendenfolge (offene Frage) |
| Gildenräumung als Auftrag | Clearance [P] | ein Boss, der nur einmal eine Trophäe gibt | Erstsieg [P] |
| Akademie/Tempel zahlt für Proben | private Arbeit | ein eingestürzter Zugang | gebuchte Weltlage |

**Offene Frage I-D2:** Darf ein echter Dungeon durch eine gewaltfreie Lösung **dauerhaft enden** (Eid gelöst, Quelle versiegelt)? Kanon kennt das nicht; es wäre eine neue Weltregel (Dungeon-Status `ended`) mit Folgen für Gildenaufträge und Reset. Empfehlung: **nicht für die ersten neuen Dungeons**; zuerst als Fundstätte (einmalig) gestalten, was einmalig gemeint ist.

---

## 7. Ausgearbeitete Vorschläge für neue obere F-Dungeons

Siehe [Hauptbericht §8.4](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#84-ausgearbeitete-dungeonvorschläge) für die Zusammenführung mit den Kalibrierungskandidaten aus Fachplan E V2. Jeder Vorschlag ist **neuer Inhalt**, nutzt nur vorhandene Körperpläne und übernimmt die Levelspannen ausdrücklich **nicht** als Beschluss.
