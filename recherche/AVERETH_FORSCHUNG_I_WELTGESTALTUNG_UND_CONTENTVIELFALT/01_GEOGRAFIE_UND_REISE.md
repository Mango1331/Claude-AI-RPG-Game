# Forschung I · Beleg 01 – Geografie, Ortsgraph, Entfernungen und Reisen

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Kartenentwürfe](02_KARTENENTWUERFE.md)

**Status:** Forschung, keine Produkt-, Kanon- oder Registeränderung. Alle mit **[V]** markierten Inhalte sind Vorschläge mit Arbeitsnamen; sie werden erst durch ausdrückliche Nutzerentscheidung zu Kanon. Produktbasis .277 `cd5a9536`.

**Kennzeichnung:** **[K]** verbindlicher Kanon · **[P]** Produktinhalt/Enginecode .277 · **[N]** nur natürlich entstanden · **[H]** historischer Entwurf · **[B]** Beispiel aus Forschung/Fachplan B–G (kein Kanon) · **[Z]** bestätigte Nutzerentscheidung · **[V]** Vorschlag Forschung I · **[E]** externe Quelle · **[O]** offen.
**Umsetzungsart:** **L** reine Lore · **N** Narratorführung · **C** handgeschriebener Content in vorhandenen Feldern · **E0** vorhandene Enginefunktion · **EP** bestätigte, geplante Mechanik (Fachpläne B–G) · **EN** wirklich neue Enginefunktion.

---

## 1. Ist-Zustand: Was die Welt heute räumlich weiß

### 1.1 Kanonische Lageaussagen [K/P]

| Aussage | Quelle |
|---|---|
| Avereth ist ein Kontinent; besiedeltes Kernland aus Straßen, Flüssen, Wäldern, Hügeln und Wildnis; **Küsten nur an den fernen Rändern; Spiel über Land** | `lore.json` `lore.world_foundations`; Lorebook v0.14 #0 [CANON] |
| Nachbarstädte liegen **meist einen bis wenige Tage zu Fuß** auseinander; ein Königreich zu durchqueren dauert **Wochen**; ein anderes Reich zu erreichen ist **eine echte Reise**; Siedlungen werden nicht der Erzählung zuliebe zusammengeschoben | Lorebook #2 [CANON + GENERATION SCAFFOLD] |
| Geografie entsteht aus Ursachen: Landform/Klima → Ressourcen/Gefahren → Bewegung (Straßen, Flüsse, Furten, Fähren, Pässe, Brücken) → Siedlung → Politik; Biome gehen plausibel ineinander über; Wildnis darf leer, nützlich, schön oder gefährlich sein, ohne Questhaken | Lorebook #2 |
| Meere, Inseln, Länder jenseits Avereths sind **nicht etabliert**; nur auf Alarics Suche oder bei glaubwürdigem Anlass | Lorebook #2 |
| Valedorn Crown: **zentrales** Avereth, Straßen und **Flusshandel** | `realm.valedorn_crown`, Lorebook #42 |
| Caelreth: **westliches** Avereth; die westlichen Gebiete grenzen an den Verdant Fang Court | `realm.caelreth`, Lorebook #43 |
| Duskreach: **südöstliche Marken**; Monster in Wald, Moor und Hügeln sind Alltag; die **östlichen Marken** stehen dem Ashen Scale Dominion gegenüber | `realm.duskreach`, Lorebook #44 |
| Ashen Scale Dominion: **vulkanisches östliches Hochland**; seine westlichen Gebiete grenzen an Duskreach | `realm.ashen_scale_dominion`, Lorebook #45 |
| Verdant Fang Court: **alte westliche Wälder** | `realm.verdant_fang_court`, Lorebook #46 |
| Zwischen den Großmächten existieren kleinere Herrschaften, freie Städte und unabhängige Hochrangige; Grenzen, Kleinstaaten, Flüsse und Regionen bleiben offen, bis das Spiel sie braucht | Lorebook #0, #2; `lore.geopolitics` |
| Mossback Warrens: **ein halber Tagesmarsch östlich von Ashbridge**, an der alten Steinbruchstraße, ein moosbewachsener Hügel | `lore.json` `dungeons[0].where` |
| Glimmerdeep Grotto: **ein Morgenmarsch nördlich von Glassmere**, ein Spalt in den Hügeln, **wo der Bach aus dem Fels tritt** | `dungeons[1].where` |
| Old Crown Catacombs: unter einer **Kapellenruine, eine Reitstunde westlich von Alderwatch** | `dungeons[2].where` |
| Reisen zu Fuß, Reittier, Wagen/Kutsche, Flussboot/Fähre; Fernreisen kosten spürbare Zeit; Teleport nie öffentliche Infrastruktur | `lore.material_culture`, Lorebook #8; Kanon ENT-16 |

### 1.2 Ortsarchitektur der Engine [P]

| Baustein | Befund an .277 | Folge für die Geografie |
|---|---|---|
| Ortsarten | `PLACE_KINDS = realm, region, wilderness, settlement, district, site, interior` mit Elternregeln (`src/v4/domain.js` Z. 25–35) | Die Art **`region`** ist vorgesehen (Eltern: Reich oder Region), wird aber von keinem Inhalt genutzt. |
| Startbaum | `seedPlaces` legt Reiche, die acht Inhaltssiedlungen (direkt unter dem Reich), Gildenhallen, die drei Inhaltsdungeons (als `site` direkt unter dem Reich, mit `near` und `where`) und den Startpunkt am Stadtrand an; seit .277 alles außer Standort, Startstadt, Halle und Reich `known: 'unknown'` (`domain.js` Z. 649–676) | **Flacher Baum:** Reich → Siedlung bzw. Reich → Dungeon. Lagebeziehungen stehen nur als Text (`where`) und als `near`-Verweis. |
| Jagdhabitate | Das Gildenboard legt für neue Jagden einen `site` mit `population` an, **direkt unter dem Reich** (oder unter der Gildenstadt, wenn der Ort als Stadtteil benannt ist); Name ist der Ortstext der Ausschreibung („the old quarry track east of Ashbridge“) (`guild.js` Z. 1268–1286) | Habitate haben keine Regionszugehörigkeit; Fachplan G schlägt dafür `near: need.branch` vor (G §3.3). |
| Erzählte Orte | Die Erzählung legt `wilderness`/`site`/`interior` mit Elternort an; gleiche Namen unter demselben Eltern sind derselbe Ort (`world.js` Z. 176–218, Ortsbuch .190) | Organisches Wachstum funktioniert, aber ohne Lage- oder Entfernungswissen. |
| Reisezeit | Die Erzählung meldet Minuten; Untergrenze 15 Min. innerhalb einer Siedlung, **60 Min. außerhalb** (`rules.json` `time.engine_clock`, `world.js` Z. 2212); höchstens 10 080 Min. (7 Tage) je Antwort (`time.travel_cap_min`) | **Kein gespeichertes Entfernungsmaß:** Dieselbe Strecke kann bei jeder Reise anders lang erzählt werden. |
| Bekannte Wege | `knownRoutes` bietet nur zuvor erreichte Orte **derselben Siedlung** bzw. desselben Dungeons an (`known_routes.js`); „Wege & Ziele“ gruppiert Unterwegs/Wege von hier/Hinaus und weiter/Hier/Weiter weg (`travel_options.js`) | Fernziele sind bekannte Orte ohne Weg- oder Dauerangabe. |
| Ortswissen | Weltbestand → `reported` (Bericht, Board, Karte) → `visited`; nur Bekanntes im Spieler-UI und in Modellkatalogen [Z ENT-69] | Eine Karte/ein Regionsgerüst darf **nie** Unbekanntes verraten. |
| PULSE-Rahmen | Reise, Wildnis, Siedlungsstraße, Innenraum, Dungeon; ROAD AHEAD ist der Reiserahmen [K §8] | Reisebedingungen können an den vorhandenen Rahmen andocken, ohne neuen Würfel. |
| Außengebietsgefahr | feste Gefahrenfenster je Gebiet (F: 1, 1–3, 4–7, 8–11, 12–14; E: 15 … 26–29), „nach Ökologie, nie nach PC-Level; keine Entfernungsformel“ (`monsters.json` `outdoor`) | Gefahr hängt am Gebiet – ein Regionsgerüst kann diese Fenster stabil tragen. |

**Kernbefund:** Avereth hat **eine Hierarchie ohne Mittelebene und Lage ohne Maß**. Das genügt für kurze Kampagnen (≤ 1,2 Spieltage in allen persönlichen Läufen, Forschung G01), wird aber mit längeren Kampagnen, Händlerfahrplänen (G-M5), Weltankern mit `near` (G-M1) und Rückreisen zum Problem: Zwei Erzählungen derselben Strecke können sich widersprechen, und eine Region „nördlich von Thornfell“ [B] ist für die Engine nur ein Name.

---

## 2. Varianten im Vergleich

Bewertet nach: Spielerhoheit, Konsistenz über lange Kampagnen, Entdeckungswert (organische Ortskenntnis K3), Kompatibilität mit der gemeinsamen D/G-Ankerarchitektur, Autorenaufwand, Engineaufwand, Token- und Modellkosten, Widerspruchsrisiko.

| # | Variante | Beschreibung | Stärken | Schwächen | Urteil [V] |
|---|---|---|---|---|---|
| G1 | **Vollständig handgeschriebene Welt** | Kontinent mit allen Orten, Straßen, Entfernungen und Bewohnern vorab | maximale Konsistenz, Kartenqualität | enormer Aufwand, widerspricht „Blank space is intentional“ (Lorebook #1), lässt dem Narrator keinen Raum, viel unbesuchter Inhalt (Forschung G: 6,85 Spieltage über alle Läufe) | **verwerfen** als Ziel; nur für wenige Ankerorte |
| G2 | **Grobe kanonische Geografie + organische lokale Orte** | Reichslage, wenige Großlandschaften, Hauptstraßen und Flüsse kanonisch; Dörfer, Gehöfte, Höhlen, Gasthäuser entstehen im Spiel | passt zu Kanon und K3; geringer Aufwand; Narratorfreiheit | ohne Maß bleiben Entfernungen beliebig; organische Orte ohne Einordnung | **Grundlage** |
| G3 | **Hierarchische Regionen mit festen Beziehungen** | Reich → Region/Landschaft → Siedlung/Wildnis; Nachbarschaft, Himmelsrichtung, Grenzen als Daten | nutzt die vorhandene Ortsart `region`; trägt Gefahrenfenster, Populationen, Siedlungseigenart, Händlerknoten, Weltanker-`near`; Gerüchte und Wegbeschreibungen bekommen eine Bezugsgröße | Inhalt nötig (Regionen je Reich); kleine Engineerweiterung (Eltern bei erzählten/Board-Orten) | **übernehmen** für Startreiche zuerst |
| G4 | **Prozedurale Ergänzungen** | Generator erzeugt zur Laufzeit Orte, Straßen, Ruinen | Menge ohne Autorenaufwand | Rauschen statt Bedeutung (Forschung G: Farmhebel bei je-Ort-Chancen 5,5→16,6), widerspricht G1-B/ENT-148 für wertvolle Inhalte, Determinismus- und Spoilerrisiko | **nur als Autorenwerkzeug** (Vorschläge erzeugen, Mensch wählt), nie zur Laufzeit für Wertvolles |
| G5 | **Schematische Weltkarte** | Lageplan der Reiche, Großlandschaften, Hauptwege als Dokument, nicht als Engine-Geometrie | Kommunikationsmittel für Autoren, Agenten, Spieler; billig | Gefahr, dass eine Karte für vollständig gehalten wird; Spoiler, wenn ungefiltert im UI | **übernehmen als Autorenartefakt** (Beleg 02); im Spiel höchstens Projektion aus Spielerwissen (UI-I2) |
| G6 | **Organisch wachsender Ortsgraph** | Orte und Wegkanten entstehen beim Bericht oder bei der ersten Reise und bleiben danach fest | perfekte Passung zu K3 und Ereignislog; Revision entfernt Kanten mit ihrem Zug | ohne Gerüst (G3) widersprüchliche Lagen möglich; Kanten brauchen Speicherort | **übernehmen** als Wachstumsmechanik über G3 |
| G7 | **Entfernungs- und Reisezeitmodell** | a) Kilometer + Geschwindigkeit; b) **Wegstufen** (Reiseklassen) + Bedingungen; c) Erzählung frei mit Mindestzeit (heute) | b) ist robust, erzählbar, ohne Bürokratie; Rückweg = gleiche Stufe | a) wirkt präzise, erzeugt aber „Kilometerbürokratie“ und Rechenfehler der Modelle; c) inkonsistent | **b übernehmen**, a nur intern als Plausibilitätsrahmen |

**Empfehlung [V]: Hybrid „Gerüst + Wachstum“ = G2 + G3 + G6 + G7b, mit G5 als Autorenkarte und G4 nur als Werkzeug.** Kanonisch fest sind wenige Großlandschaften je Reich, ihre Nachbarschaft und die Hauptwege mit Wegstufe. Alles Lokale wächst organisch, hängt sich aber an eine Landschaft oder Siedlung (`near`) und bekommt beim ersten Weg eine feste Stufe, die für Hin- und Rückweg gilt.

---

## 3. Das Regionsgerüst [V]

### 3.1 Ebenen

```
Reich (realm)                        – kanonisch, 5
 └─ Landschaft (region)              – kanonisch nach Nutzerentscheidung, 3–8 je Menschenreich, zuerst 2–3 je Startreich
     ├─ Siedlung (settlement)        – Inhaltssiedlungen fest; organische Dörfer/Weiler wachsen hier an
     │    └─ Viertel, Stätte, Innenraum (district/site/interior) – wie heute
     ├─ Wildnisgebiet (wilderness)   – Wald, Moor, Hügelland …; trägt Gefahrenfenster und Populationen
     └─ Stätte (site)                – Habitat, Ruine, Furt, Pass, Dungeon-Tor, Weltanker
```

- **Landschaft** ist die kleinste Einheit, die ein Spieler als „Gegend“ wahrnimmt (ein Flusstal, eine Hügelmark, ein Seenland). Sie trägt: Biom/Relief, 1–3 Leitlandschaftsmerkmale (Fluss, Höhenzug, Waldrand), typische Gefahrenfenster (`outdoor`-Fenster), typische Populationen, Haupt- und Nebenwege, Grenzen, Kulturfarbe (Beleg 04), Wetter-/Jahreszeitenzug.
- **Wildnisgebiete** sind Teile einer Landschaft mit eigenem Gefahrenfenster (Waldinneres 4–7 neben Feldrand 1–3).
- **Inhaltsdungeons** bleiben, wo sie sind; ein künftiges Gerüst würde sie über `near`/Landschaft nur *einordnen*, ohne ihre Daten oder Mechanik zu ändern (Einstiegsdungeons bleiben unverändert, ENT-101/162, GPT-G-03).

### 3.2 Wann wird eine Landschaft bekannt?

K3 (ENT-69) gilt unverändert: Bekannt sind zu Beginn nur Standort, Startstadt mit Gildenhalle und Reich. Für die **Startlandschaft** gibt es zwei Lesarten (Nutzerentscheidung **I-G2**):
- **a) unbekannt wie alle Orte:** Der Name der Landschaft wird erst durch Bericht/Board/Ankunft bekannt. Strengste K3-Lesart.
- **b) als Umgebung der Startstadt bekannt:** Wer vor Ashbridge steht, sieht die Gegend; ihr Name ist öffentliches Allgemeinwissen der Stadt und wird beim ersten Gespräch oder Blick gemeldet (`place.reported how: told/seen`).
Empfehlung [V]: **b nur als Ereignis** – also nicht vorab bekannt, sondern beim ersten natürlichen Anlass gemeldet; damit bleibt K3 wörtlich gewahrt.

### 3.3 Organische Orte einhängen (G6 über G3)

| Entstehung | Heute [P] | Vorschlag [V] | Art |
|---|---|---|---|
| Erzählter Wildnisort/Stätte | Eltern = aktueller Ort bzw. Reich | Eltern = Landschaft des Reiseabschnitts bzw. des aktuellen Ortes; `near` = nächste bekannte Siedlung | EN (klein) |
| Board-Habitat | Eltern = Reich bzw. Gildenstadt | Eltern = Landschaft, die die Ausschreibung nennt oder die zur Gildenstadt gehört; `near` = Gildenstadt (G §3.3 schlägt `near` bereits vor) | EP/EN (klein) |
| Durchgangsort auf einer Reise (Fachplan B 1A) | Halt „on the way to …“ auf der Straße des Reichs | Halt auf der **Wegkante** zwischen zwei Knoten, Eltern = Landschaft der Kante | EP + EN |
| Neue Siedlung | erzählte Siedlung ist ein Dorf (`settlement.js`) | Eltern = Landschaft; Eigenart aus Katalog (O-G12-A, Beleg 03 §7) | EP |

---

## 4. Wegnetz, Wegstufen und konsistente Reisezeiten [V]

### 4.1 Wegstufen statt Kilometer

| Stufe | Bezeichnung | Zu Fuß (Richtwert) | Typisches Beispiel | Kanonischer Anker |
|---|---|---|---|---|
| **W0** | nebenan | 5–20 Min. | Gasthaus → Gildenhalle | Engine-Untergrenze 15 Min. |
| **W1** | Umland | 1–2½ Std. | Stadttor → nahe Kapellenruine | Old Crown: „eine Reitstunde westlich“ (≈ 2–2½ Std. zu Fuß) [K] |
| **W2** | Halbtag | 3–5 Std. | Stadt → Steinbruch, Grotte | Mossback „halber Tagesmarsch“, Glimmerdeep „Morgenmarsch“ [K] |
| **W3** | Tagesreise | 6–9 Std. (ein Marschtag) | Marktstadt → Nachbarmarktstadt | „Nachbarstädte einen … Tag“ [K] |
| **W4** | mehrtägig | 2–4 Tage | Startstadt → Hauptstadt des Reichs | „wenige Tage“ [K] |
| **W5** | Fernreise | 1–3 Wochen | Reich → Nachbarreich; quer durch ein Königreich | „Wochen“ [K] |

**Interner Plausibilitätsrahmen (nie Spielwert):** Nach ORBIS schafft man zu Fuß über mehrere Tage etwa 30 km am Tag, zu Pferd etwa 56, im Eilwagen 67; Flussboote fahren stromab etwa 65, stromauf etwa 15 km am Tag ([Beleg 09b §3.1](09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md)). Damit entspricht W3 grob 25–35 km, W4 60–140 km und W5 200–600 km und mehr; der Kanon „Nachbarstädte ein bis wenige Tage“ und „ein Königreich in Wochen“ ist damit stimmig. Diese Zahlen dienen Autoren zur Kontrolle, nicht der Erzählung.

**Natürlicher Befund (Beleg 10 §3.6):** Ashbridge → Mossback wurde in natürlichen Läufen mit 150–345 Minuten hin und 60–330 Minuten zurück gebucht, in User22 185 Minuten hin und 60 zurück („Half an hour“). Old Crown („an hour's ride“) wurde zu Fuß in 60–120 Minuten erreicht. Genau diese Streuung beseitigt eine feste Wegstufe mit gleichem Rückweg.

**Modifikatoren (nur Richtungsweiser, keine Formel im Spiel):**
- Reisemittel: Reittier auf Strecken ≥ W3 etwa ×0,6–0,75 (Pferde sind über Tage nicht viel schneller als Fußgänger, nur kurz); Wagen auf Straße ×1–1,2, abseits ×1,5+; Flussboot stromab ×0,5–0,7, stromauf ×1,2–1,5 oder nicht möglich [E: Beleg 09].
- Weg: Straße ×1 · Pfad/Fahrspur ×1,25 · weglos Wald/Hügel ×1,5 · Moor/Sumpf/Gebirge ×2 · Furt/Fähre/Pass als **Wegpunkt** mit eigenem Halterisiko statt Zeitaufschlag.
- Lage: Hochwasser, Schnee, gesperrte Brücke = **gebuchte Weltlage** (Halt, Umweg), nie stiller Zeitaufschlag.
- Gruppe: Die langsamste Person bestimmt das Tempo; Verwundete/Schutzbefohlene ×1,25 (Erzählhinweis).

### 4.2 Wegkante (Datenvorschlag, siehe Beleg 08)

```json
{ "id": "route.duskreach.ashbridge-mossback",
  "from": "loc.ashbridge", "to": "loc.mossback_warrens",
  "stage": "W2", "way": "track", "via": ["the east gate", "the old quarry", "the mossy hill"],
  "terrain": ["hills"], "frame": "travel", "crossing": null,
  "origin": "content", "known_with": ["loc.mossback_warrens"] }
```

- **Kanonische Kanten** (Inhalt) nur für Hauptwege und Inhaltsorte. Bekannt werden sie zusammen mit ihrem Zielort (Bericht, Board, Karte) oder beim ersten Begehen.
- **Organische Kanten** entstehen beim **ersten tatsächlich gereisten Abschnitt** zu einem Ort ohne Kante: Die Engine ordnet die gebuchten Reiseminuten deterministisch einer Stufe zu (Bucket) und speichert sie. Ab dann gilt die Stufe für Hin- und Rückweg. Revision entfernt die Kante mit ihrem Zug.
- **Wegmarken (`via`)**: 2–3 sichtbare Orientierungspunkte; der Narrator nennt sie bei späteren Reisen wieder (N), die Engine muss sie nicht prüfen.

### 4.3 Hin- und Rückreise

| Regel [V] | Begründung |
|---|---|
| Rückweg = gleiche Stufe, gleiche Wegmarken in umgekehrter Folge | Konsistenz ohne Kilometerrechnung |
| Abweichung nur mit gebuchter Ursache (Umweg, Hochwasser, Verfolgung, anderes Reisemittel) | Kanon §2 „Ankunft/Reise“; keine stille Änderung |
| Kombinierte Dungeonreise hin und zurück mit gewöhnlichem Überlandfenster | ENT-58 (bereits beschlossen) |
| Die Erzählung darf eine bekannte Strecke kompakt zusammenfassen | Kanon §1/§4 (kein Pflicht-Continue) |
| Keine automatische Reise, keine Schnellreise-Teleportation | ENT-16, Spielerhoheit |

### 4.4 Engineabgleich mit Mindestzeit und Kappe

- Heute bucht die Engine erzählte Minuten mit Untergrenze 60 Min. außerhalb einer Siedlung. Eine gespeicherte Stufe würde **zusätzlich** eine plausible Spanne liefern: Die Erzählung bleibt frei innerhalb der Spanne; außerhalb gibt es eine Korrekturzeile, keine Ablehnung der Ankunft (keine neue Bestätigungsrunde, Kanon §1).
- W5-Reisen überschreiten die Antwortkappe von 7 Tagen nicht zwingend, brauchen aber Zwischenhalte; der vorhandene Reisehalt (.181) und die Durchgangsorte von Fachplan B tragen das.
- **Kein** neuer PULSE-Wurf: Die Stufe bestimmt nur, wie viele Reiseabschnitte und damit wie viele *vorhandene* Fenster eine Reise hat (das tut heute bereits die Abschnittszahl).

---

## 5. Landschaftsformen und ihre Spielwirkung [V]

| Form | Wege | Siedlungen | Typische Populationen (Körperpläne) | Reiz und Problem | Gefahrenfenster (Richtwert) |
|---|---|---|---|---|---|
| **Flusstal/Aue** | Uferstraße, Treidelpfad, Fähren, Brücken | Mühlendörfer, Brückenstadt, Flusshafen | Wasservögel (raptor), Biber/Otter (rat), Hechte/Aale (aquatic), Wildschwein im Auwald (boar) | Hochwasser, Zölle, Fährrechte | 1–3, Auwald 4–7 |
| **Ackerland/Kornebene** | Feldwege, Heerstraße | Weiler, Marktflecken im Tagesabstand | Ratten, Krähen, Rehe; Wölfe am Rand (wolf) | Ernte, Abgaben, Dürre, Feldschädlinge | 1, Rand 1–3 |
| **Laubwald** | Holzwege, Köhlerpfade | Köhler- und Holzfällerweiler, Jagdhäuser | Rehe, Wildschweine, Wölfe, Luchse (feline), Bären tief im Wald | Holzrecht, Wilderei, verirrte Reisende | 1–3 / 4–7 |
| **Alter Wald/Urwald** | wenige Pfade, Grenzsteine | kaum; Grenzposten, Einsiedeleien | Bärenlinien, Großkatzen, Geister (spirit), große Spinnen (arthropod) | Zugangsrechte des Fang Court, Verirren | 4–7 / 8–11 |
| **Moor/Heide** | Bohlenwege, Steinmarken | Torfstecher-Weiler, Wachtürme | Schlangen (serpent), Moorhunde (wolf), Irrlichter (spirit) | Nebel, Versinken, Grenzunsicherheit | 1–3 / 4–7 |
| **Hügelland** | Saumpfade, Steinbruchstraßen | Hirtendörfer, Steinbrüche, Burgen | Ziegen/Schafe (deer/horse), Wölfe, Goblinbaue (goblin) | Viehdiebstahl, Goblins, Steinschlag | 1–3 / 4–7 |
| **Gebirge/Pass** | Passstraße, Hospize, Zollburgen | Bergbauorte, Passdörfer | Adler (raptor), Bergbären, Oger (ogre), Gesteinskäfer (arthropod) | Schnee, Lawinen, Passzoll, Sauerstoffarmut nur erzählt | 4–7 / 8–11 |
| **Vulkanisches Hochland** | Lavafeldpfade, Eidsteine | Grenzforts, Schwefel-/Obsidianlager | Panzertiere (armored_beast), Glutechsen (serpent), Schuppenwesen (goblin-Anker als Kobold) | Hitze, Gase, Eidrecht des Dominion | 8–11 / E-Fenster |
| **Seenland** | Uferwege, Boote | Fischerdörfer, Seestadt | Fische/Aale (aquatic), Wasservögel, Kristallkäfer in Uferhöhlen (arthropod) | Eis im Winter, Bootsrechte | 1–3 |
| **Ödland/Brandland** (nach Krieg oder Manaschaden) | verfallene Straßen | Ruinen, verlassene Dörfer | Aasfresser (raptor), Ghule an alten Schlachtfeldern (ghoul), Skelette (skeleton) | Untote, Plünderer, Altlasten | 4–7 |

Die Körperplanzuordnung nutzt ausschließlich die 19 vorhandenen Anker [P]; neue Arten bekommen den nächstliegenden Anker (Kanon/Content #7 „UNLISTED SPECIES“).

---

## 6. Straßen, Handelswege, Grenzen und Übergänge [V]

### 6.1 Wegarten

| Wegart | Merkmale | Reisebedingungen | Erzählsaat |
|---|---|---|---|
| **Königsstraße/Heerstraße** | gepflastert oder befestigt, Meilensteine, Wachen, Gasthäuser im Tagesabstand | sicher bei Tag, Zoll an Brücken | Kuriere, Steuerboten, Pilger, Gefangenentransporte |
| **Handelsweg** | Karawanenroute zwischen Marktstädten, Rastplätze | Karawanenzeit, Wegelagerer | Händler mit Begleitschutz, Preisgerüchte |
| **Fahrspur/Feldweg** | unbefestigt, Regen macht sie schwer | Schlamm, Achsbruch | Bauernkarren, Viehtrieb |
| **Saumpfad/Passweg** | schmal, nur Lasttiere | Wetter, Steinschlag | Säumer, Hospizbrüder |
| **Treidelpfad/Fluss** | Boote stromauf gezogen, Fähren | Hochwasser, Niedrigwasser | Flößer, Zöllner, Fährleute |
| **Grenzpfad/Schmugglerweg** | unmarkiert | Patrouillen, Monsterreviere | Schmuggel von Monstermaterial |
| **Pilgerweg** | Schreine im Halbtagsabstand | Herbergen, Bettler | Heiler, Bußgänger, Reliquienhandel |

### 6.2 Übergänge als Orte mit Bedeutung

Furt, Fähre, Brücke, Pass, Bergsattel und Grenzstein sind **Stätten** (`site`) mit eigener Funktion: Zoll, Wartezeit, Fährmann als NPC, Hochwasser als Hindernis (`feature`), Pass als Engstelle für Wegelagerer. Sie sind ideale **Wegmarken** (§4.2) und **Durchgangsorte** (Fachplan B 1A).

### 6.3 Grenzen [V]

| Grenze | Beispiel | Spielwirkung |
|---|---|---|
| **Menschenreich ↔ Menschenreich** | Valedorn ↔ Duskreach, Valedorn ↔ Caelreth | Zollhaus, andere Münzprägung (gleiche Währung, andere Prägung als Erzähldetail), andere Rechtsbräuche; Gildenhalle überall gleich (Kanon) |
| **Menschenreich ↔ Monsterreich** | Duskreach ↔ Ashen Scale; Caelreth ↔ Verdant Fang | **Grenzwesen statt Front:** Eidsteine/Grenzmale, Passierrechte, ausgehandelte Jagdgrenzen, Zwischenfälle unterhalb eines Krieges (Kanon) |
| **Innere Grenzen** | Lehen, Stadtfreiheit, Tempelland, Akademieland | wer Recht spricht, wer Zutritt zu einem Dungeon gewährt (vgl. `control` der Inhaltsdungeons [P]) |
| **Naturgrenzen** | Fluss, Kamm, Waldrand, Moor | gefährliche Übergänge, natürliche Revierscheiden für Monsterpopulationen |

---

## 7. Siedlungsverteilung: abgelegene Dörfer, Städte, Hauptstädte [V]

Abgeleitet aus Zentrale-Orte-Logik und mittelalterlichen Marktabständen [E, Beleg 09], übersetzt in Wegstufen:

| Ebene | Abstand (Wegstufe) | Funktion | Gilde | Engine-Größe [P] |
|---|---|---|---|---|
| Gehöft, Weiler | W1 untereinander | Landwirtschaft, Rohstoff | – | village |
| Dorf | W1–W2 | Mühle, Schmied, Schenke, Kapelle | – | village |
| Marktflecken/Kleinstadt | W2–W3 | Wochenmarkt, Handwerk, Gericht | selten | town |
| Stadt | W3–W4 | Mauern, Zünfte, Tempel, **Gildenhalle** (jede menschliche Stadt [K]) | ja | city |
| Hauptstadt | W4–W5 von anderen Städten | Hof, Verwaltung, große Tempel/Akademien | ja | capital→city |
| Abgelegenes Dorf | W3+ von der nächsten Stadt, oft am Ende einer Fahrspur | eigenständig, misstrauisch, eigene Bräuche, wenig Münzen (Tausch, Naturalien) | – | village |

**Abgelegene Dörfer** sind der wichtigste organische Inhalt: Sie haben keine Gilde, also gibt es dort **private Arbeit** (Kanon §6: frei, ohne Gildencredit), Gerüchte aus erster Hand und Monsterprobleme, für die niemand die Gilde bezahlt.

**Dichte zwischen den Städten (externer Abgleich, Beleg 09b §3.2–§3.3):** Englische Marktorte des 13. Jahrhunderts durften nicht näher als 6⅔ Meilen (≈ 10–11 km, ein Drittel Tagesreise) beieinanderliegen; Avereths Nachbarstädte liegen drei- bis neunmal weiter auseinander. Damit das Kernland nicht leer wirkt, gilt als Erzählregel eine **„Drittel-Tag-Kulisse“**: Im dicht besiedelten Kernland liegt entlang einer Straße etwa alle drittel Tagesreise ein Weiler, Hof oder Dorf als Kulisse ohne Engine-Zustand; nur was das Spiel betritt, wird ein Ort. In Marken und Wildnis sind Lücken von ein bis zwei Tagen mit Lagerplätzen und Wegstationen normal. Christallers Stufenmodell (Abstände wachsen je Ebene um etwa √3) dient nur als Prüfraster, nicht als Generator.

---

## 8. Ruinen und besondere Orte: Platzierungslogik [V]

| Ursache (Lorebook #3 „PAST CAUSE → REMNANT → WHO CARES NOW“) | Überrest | Wo | Wer sich kümmert |
|---|---|---|---|
| Krieg | Grenzfort, Schlachtfeld, verbranntes Dorf | an alten Grenzen und Pässen | Veteranenfamilien, Plünderer, Tempel (Totenruhe) |
| Seuche/Hunger | aufgegebener Weiler, Massengrab | abseits der Straße | Heilerorden, Erben mit Landrecht |
| Verlagerung von Handel/Fluss | verlassener Hafen, toter Marktort | am alten Flusslauf | Antiquare, Schmuggler |
| Manawandel | erloschene Akademie, versiegte Kristalladern | Hügel, Seen | Akademien (Forschungsrechte) |
| Herrscherwechsel | geschleifte Burg, verlassene Kapelle | Hügelkuppen | Adelshäuser (alte Ansprüche) |
| Monsterdruck | verlassene Höfe am Waldrand | Grenzsäume | Gilde, Jäger, Siedler |

Viele Ruinen sind **gewöhnliche erkundbare Orte** (Kanon §7: keine automatische Raumnavigation, keine Ebenen, keine Regeneration). Nur wenige werden Weltanker (G-M1) oder echte Dungeons (G-M6). Platzierung folgt immer einer Ursache an einem Weg, Wasser oder Grenzort.

---

## 9. Konsistente Wegbeschreibungen [V, N]

**Narratorleitlinie (Entwurf, keine Vertragsänderung):**
1. Eine einmal genannte Richtung, Wegmarke oder Dauer gilt weiter. Neue Details ergänzen, ersetzen nicht.
2. Wegbeschreibung von Ortskundigen in drei Teilen: Richtung („east gate, then the quarry track“), Wegmarke („past the old quarry“), Dauer in Alltagssprache („by noon if you leave at dawn“).
3. Ortskundige können sich irren oder übertreiben; das ist Hörensagen (`suspects`), keine Weltwahrheit.
4. Auf dem Rückweg dieselben Wegmarken rückwärts; Veränderungen nur mit Ursache (Brücke weggespült, Lagerfeuer anderer Reisender).
5. Keine Kilometerangaben in der Erzählung; Zeiten in Tageszeiten und Marschtagen.
6. **Fernblick-Regel** (nach [Beleg 09b §1.2](09b_EXTERN_METHODEN_GESCHICHTE_OEKOLOGIE.md)): Ein ferner Ausblick (Rauch über dem Pass, ein Turm am Horizont) zeigt entweder auf einen vorhandenen Ort oder Anker oder bleibt eine eigenschaftslose Fernmarke; er erfindet keinen benannten Ort mit Inhalt.
7. **Nachrichten aus der Ferne sind alt:** Was aus W4/W5-Entfernung berichtet wird, ist Tage bis Wochen alt (Boten, Briefe; Kanon: keine Fernkommunikation als Alltag). Gerüchte über ferne Orte bleiben deshalb Hörensagen mit Alter.
8. **Namensversprechen:** Ein Ortsname mit geografischem Grundwort muss stimmen (*-ford* braucht eine Furt, *-bridge* eine Brücke, *-mere* einen See). Das schützt vor Brüchen wie der Gezeitenküste bei Alderwatch in einem natürlichen Lauf (Beleg 10 §4.2).

**Engine-Unterstützung (später):** Die Wegkante (§4.2) liefert dem Narrator eine Zeile „KNOWN WAY — east gate → old quarry → mossy hill; half a day on foot“ (≈ 20–25 Tokens, nur bei Reisen auf bekannter Kante).

---

## 10. Beispielregionen [V – Arbeitsnamen, kein Kanon]

Jede Region ist ein **Vorschlag**, der an kanonische Lageaussagen anknüpft und sie nicht verändert. Namen aus Forschung G/Fachplan G sind dort Beispiele [B] und hier nur der Kohärenz halber wiederverwendet. Schematische Karten in [Beleg 02](02_KARTENENTWUERFE.md).

### R1 · Die Aschbrückenmark (Duskreach) – „the Ashbridge March“

- **Kanonischer Kern [K/P]:** Ashbridge, ummauerte Grenzstadt; Mossback Warrens einen halben Tagesmarsch östlich an der alten Steinbruchstraße; Gilde von Ashbridge führt das Eintrittsbuch unter einer Charta der Krone von Duskreach.
- **Vorschlag:** Ashbridge liegt an einer steinernen Brücke über einen Fluss (Arbeitsname *the Greywater*). Östlich führt die alte Steinbruchstraße in Hügel (Steinbruch lieferte die Stadtmauern). Nordöstlich ein Mischwald [B: *Thornfell Woods*], dahinter Heide mit Steinkreisen [B: *Cairn Hollow*]. Südlich verbrannte Obstgärten eines alten Grenzkriegs [B: *Ashen Orchards*]. Die Königsstraße nach Blackgate führt südostwärts (W4).
- **Wegnetz:** Ashbridge →(W2, Fahrspur) Mossback · →(W2, Pfad) Thornfell-Waldrand · →(W3, Heidepfad) Steinkreise · →(W1, Feldweg) Obstgärten · →(W4, Königsstraße) Blackgate.
- **Gefahrenfenster:** Feldrand 1, Waldrand 1–3, Waldinneres 4–7, Heide 4–7; Hügel um Mossback 1–3.
- **Leitkonflikt:** Steinbruchrechte zwischen Stadtrat und Garnison; Goblinbaue im Hügelland; Holzrecht im Thornfell.

### R2 · Das Erlenwachtal (Valedorn) – „the Alderwatch Vale“

- **Kanonischer Kern:** Alderwatch, ummauerte Stadt; Old Crown Catacombs unter einer Kapellenruine eine Reitstunde westlich; Tempelwächter von Alderwatch kontrollieren den Zugang und bitten die Gilde, die oberen Galerien zu räumen.
- **Vorschlag:** Flusstal mit Erlenbruch (Stadtname), Mühlendörfer, Kornland. Eine alte Straße („the Old Crown Road“, verlassen seit Verlegung der Königsstraße) führt westwärts an der Kapellenruine vorbei. Nach Osten die Königsstraße Richtung Crownheart (W4). Weiler im Tagesabstand.
- **Leitkonflikt:** Abgaben an Tempel vs. Grundherr; Pilgerverkehr; Wölfe in den Erlenbrüchen.
- **Hinweis:** Old Crown bleibt mechanisch unverändert; eine Lore-Vertiefung der Kapelle wäre eine gesonderte Entscheidung (I-D3).

### R3 · Das Glasseeland (Caelreth) – „the Glassmere Lakelands“

- **Kanonischer Kern:** Glassmere, ummauerte Stadt; Glimmerdeep Grotto einen Morgenmarsch nördlich, Spalt in den Hügeln, wo der Bach aus dem Fels tritt; eine Akademie aus Glassmere hält den Spalt.
- **Vorschlag:** Stadt am Ufer eines klaren Sees (Stadtname), Kristallschleiferei und Glasbläserei aus Ufersand (passt zu G-K2-Beispiel *crystal cutting* [B]). Nördlich Hügel mit Quellbächen und Kristalladern; westlich beginnt der Grenzwald zum Fang Court (W4–W5). Asterhall südlich oder östlich (W4) – Lage offen.
- **Leitkonflikt:** Akademierechte an Kristall vs. freie Schürfer; Studentenschulden; Grenzgelehrte am Fang-Hof.

### R4 · Die Glutmark (Duskreach ↔ Ashen Scale) – „the Cinder March“

- **Kanonischer Kern:** östliche Marken Duskreachs gegenüber dem Dominion; Zwischenfälle ohne Krieg, weil niemand S-Ränge hineinziehen will.
- **Vorschlag:** gestaffelte Grenzlandschaft: Duskreach-Garnisonsdörfer → Niemandsland mit Eidsteinen → vulkanische Vorberge des Dominion mit Schwefel- und Obsidianlagern. Grenzmärkte an festen Tagen unter Eidrecht. Gefahrenfenster steigen ostwärts (4–7 → 8–11 → E-Fenster).
- **Leitkonflikt:** Jagdrecht auf Grenzpopulationen, Schmuggel von Drachenschuppen, ein gebrochener Eid.

### R5 · Der Waldsaum (Caelreth ↔ Verdant Fang) – „the Thornward Fringe“

- **Kanonischer Kern:** Caelreths westliche Gebiete grenzen an den Fang Court; Beziehungen vorsichtig, oft gelehrt und kommerziell.
- **Vorschlag:** Übergangszone von Rodungsdörfern über Grenzhaine (ausgehandelte Sammelrechte) in den alten Wald. Gelehrtenposten mit Erlaubnis des Hofes; Rituale beim Betreten; Pfade, die nur zu bestimmten Zeiten offen sind (erzählt, keine Uhr).
- **Leitkonflikt:** Holzschlag gegen Waldrecht; Forscher, die zu weit gehen; ein Bestienlinien-Erbe, der Menschen meiden will.

---

## 11. Was ausdrücklich nicht vorgeschlagen wird

- Keine automatische Reise, keine Schnellreise, keine Spielerlenkung zu Zielen (ENT-16, Kanon §1/§3).
- Keine vollständige Kilometerkarte, kein Pathfinding, keine Wegsimulation (Kanon §10, ENT-08).
- Keine laufzeitprozeduralen Ruinen mit Raumnavigation außerhalb echter Dungeons (Forschung G §12).
- Keine Spoiler: Karten- und Regionsinhalt im Spieler-UI nur aus Spielerwissen (ENT-69).
- Keine Änderung an Einstiegsdungeons, PULSE-Chancen oder Kampfwerten.
