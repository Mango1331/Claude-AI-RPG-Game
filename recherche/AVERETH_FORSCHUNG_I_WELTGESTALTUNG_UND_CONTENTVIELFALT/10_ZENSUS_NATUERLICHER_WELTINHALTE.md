# Forschung I · Beleg 10 – Zensus der natürlich entstandenen Weltinhalte (User01–User22)

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Delegierte, rein lesende Auswertung eines Claude-Unteragenten (30.11.2026) über alle persönlichen Usertests in `testrun_10b/` (Chat-JSONL und Eventexporte, nach Nachrichtenindex entdoppelt). Vom Hauptautor gegengeprüft: das Prompt-Echo „bog strider … eel-weirs of the Reed Flats“ im Boardgenerator (`src/v4/guild.js` Z. 808 am Produktcommit `cd5a9536`), die Lieferbeispiele „Fenwick“, „Quarry Gate Toll Station“, „Gretha at Thornhollow“ (ebd. Z. 832–833) und das Planner-Beispiel „Sister Maren“ (`src/v4/planner.js` Z. 138). Übrige Zählungen und Zitate sind übernommen und nicht einzeln erneut geprüft.

**Reproduktion.** Skripte liegen in [`skripte/zensus/`](skripte/zensus/) (Aufruf mit `python3 -I` und Pfadargumenten, siehe §8), ausgewählte Ergebnisse in [`ausgaben/zensus/`](ausgaben/zensus/). Die normalisierten Laufkopien (`runs/`) und großen Zwischenstände wurden **nicht** übernommen, weil sie nur abgeleitete Kopien archivierter Originale sind; `load_runs.py` erzeugt sie erneut. Pfadangaben `p277/…` bezeichnen einen lokalen Checkout des Produktcommits `cd5a9536`, `zensus/` den lokalen Arbeitsordner der Auswertung; beide sind nicht eingecheckt.

**Kein Kanon.** Abschnitt 5 nennt Kandidaten **nur als Vorschlag**.

---

Stand 30.11.2026 · reine Lese- und Auswertungsarbeit (Claude-Unteragent), keine Repository-Datei geändert. Skripte und Roh-JSON lagen in einem lokalen Arbeitsverzeichnis `zensus/` (Abschnitt 8). Kanonabgleich gegen Produkt .277 (`avereth-engine/content/lore.json` und `avereth-engine/lorebook/Avereth_World_Lore_v0.14.json` am Commit `cd5a9536`).

**Lesehilfe.** M = Chatnachricht, nullbasiert; der gleichnamige Eventrecord trägt denselben Index `i`. Pfadangaben relativ zu `testrun_10b/`. „Board“ = von der Gilde (LLM-Boardgenerator) erzeugter Auftrag samt Jagdgebiet (`place.created` mit `by: guild`), „erzählt“ = vom Narrator/Extractor gebucht (`by: reply`) oder nur im Erzähltext. Zitate bleiben englisch (Narratorsprache). **Kanonvorschläge in Abschnitt 5 sind ausschließlich Vorschläge.**

---

## 0. Kurzfassung

1. **Basis:** 21 persönliche Läufe (User01–User22 ohne User03) mit Chat-JSONL und Eventexport, nach Nachrichtenindex entdoppelt: **1.235 Nachrichten, 9.719 Events**. Startstädte: Ashbridge 10, Alderwatch 7, Glassmere 4. Kein Lauf verließ das Umland seiner Startstadt; keine Hauptstadt, kein Monsterreich wurde betreten.
2. **Natürlich gebuchte Orte:** 164 (80 Board-Jagdgebiete, 36 erzählte Wildnis-/Wegorte, 22 Unterorte in Städten, 25 erzählte Dungeonräume, 1 Siedlung). Dazu kommen viele nur erzählte Orte (Straßen, Plätze, Läden, Weiler), die in Abschnitt 2 je Lauf stehen. **Ashbridge ist mit Abstand am dichtesten beschrieben** (U12, U15, U22).
3. **Die Welt ist stark formelhaft.** Jedes Board kreist um dieselben fünf Habitate: Mühlteich/Mühle (13 Läufe), Quarry Track/Steinbruch (11), Gräberfeld/Friedhof (10, davon 9 mit Ghulen), Obst-/Weingarten (10), Aalreusen im Schilf (9). Stadtankünfte wiederholen dieselben Requisiten (Rübenkarren 12 Läufe, Brotduft 12, Gänse 9, Schmiedehammer 8, Teppichklopfen 6).
4. **Ein Teil der Wiederholung ist Prompt-Echo, nicht Welt:** „eel-weirs of the Reed Flats“ + „bog strider“ stammen aus dem Beispielsatz des Boardgenerators (`src/v4/guild.js`, in den Logs von .159, .202, .205, .218 belegt) und tauchen in Caelreth **und** Duskreach auf; „Sister Maren“ ist Planner-Beispiel. „old quarry track east of Ashbridge“ ist dagegen aus dem Kanon (Mossback „off the old quarry track“) abgeleitet.
5. **Namensmonotonie des Modells:** Brenna (4 Läufe, 3× Glassmere), Tam (4 Läufe), Harl (3 Läufe, 4 Personen, dazu Engine „Old Harl“), Doran (2× Glassmere-Abenteurer), Sera (2), Marda (2 Läufe, 3 Rollen), Hessa, Maren, Odrik, Tomas, Aldous (je 2). Gleiche Namen bezeichnen fast immer verschiedene Personen.
6. **Kultur ist dünn, aber konsistent, wo der Kanon Halt gibt:** Tempelwächter als Hüter und Auftraggeber von Old Crown (alle 7 Alderwatch-Läufe, in Grau gekleidet in 3), „Academy blue“ an der Glimmerdeep-Kluft (3 Läufe), Kronen-/Zollämter in Valedorn/Duskreach. **Keine Feste**, keine Adelshäuser, keine Handelshäuser, kein Monsterreich; Hauptstädte nur in zwei Läufen erwähnt (Asterhall in U02, Blackgate in U06).
7. **Gebuchte Reisezeiten widersprechen sich:** Ashbridge→Mossback 150–345 min hin, aber 60–330 min zurück (U22: 185 hin, 60 zurück; erzählt „Half an hour“). Old Crown („an hour’s ride“) wird zu Fuß in 60–120 min erreicht. U05 verlegt Glimmerdeep auf „a half-day west“ (Kanon: Morgen nördlich).
8. **Kanonwidersprüche:** Gezeitenküste bei Alderwatch („Saltmere Tidal Flats“), Glimmerdeep-Ebene 2 (U02), Bruchteil-Kupfer („thirty-two and a third“), irdische Wochentage (Tuesday/Friday/Sunday), „Herr Brandt“, „second grade“, „NO BLASTING“, uneinheitliche Gildenwappen und -plaketten.
9. **Kreaturen außen:** 55 verschiedene Board-Arten, fast alle F-Populationen in Nutzlandschaft; außerhalb von Dungeons nur Normaltypen, keine Elite/Bosse. Natürlich hinzugekommene Individuen: ochsengroßer narbiger Reedflat-Wolf (U15), Marschtitan L12 (U04), narbige große Gnasher-Echse (U18). In Dungeons stammen Arten und Bossnamen aus der Engine; natürlich ergänzt sind nur Goblinjunge (U15), eine blasse Dungeonkatze (U18) und Raumdetails.
10. **Brauchbare Kanonkandidaten (Vorschlag):** Ashbridge als Flussstadt mit Gerbereien, Aalfischerei und dem aufgegebenen Steinbruch am Quarry Track; Tempelwächter-Grau und Ruinenkapelle von Old Crown; Akademie-Blau und Kluftregeln in Glimmerdeep; einige Gasthäuser (Drowned Lantern, Copper Kettle, Wethered Bridge, Drowned Oar), lokale Ämter (Küsteramt, Kronstraßenamt) und Regionalfauna (Reedflat-Wolf, Gnasher, Wandwespe, Würgkraut). Details in Abschnitt 5.

---

## 1. Quellen, Abgrenzung, Methode

### 1.1 Quellenbasis (je Lauf entdoppelt)

| Lauf | Build | Ordner (`testrun_10b/…`) und Dateien | M-Spanne | Records/Events |
|---|---|---|---|---|
| U01 | .155 | `archiv/user-20261104-162404/originals/` chat.jsonl, events.json | M0–74 | 67 / 635 |
| U02 | .157 | `archiv/user-20261105-050449/originals/` chat.jsonl, events.json | M0–74 | 69 / 609 |
| U04 | .159 | `archiv/user-20261106-072640/originals/` chat.jsonl.gz, events.json.gz | M0–92 | 78 / 634 |
| U05 | .202 | `archiv/user-20261118-011503/originals/` chat/events + phase_b_* + phase_c_* (**kumulativ**, entdoppelt) | M0–53 | 41 / 341 |
| U06 | .203 | `archiv/user-20261119-010838/originals/` `Avereth Engine Test v4 - 2026-11-19@01h08m38s866ms.jsonl`, `avereth-events-[…].json` | M0–25 | 24 / 190 |
| U07 | .204 | `archiv/user-20261121-171341-204/` ORIGINAL_CHAT/EVENTS + *_PHASE2 (**kumulativ**) | M0–62 | 58 / 474 |
| U08 | .205 | `user-20261122-161817-205/originals/` chat.jsonl, events.json | M0–64 | 60 / 501 |
| U09 | .207 | `user-20261123-042623-207/originals/` | M0–26 | 25 / 235 |
| U10 | .207 | `user-20261123-075443-207/originals/` (nur kumulativer Export) | M0–30 | 27 / 284 |
| U11 | .208 | `user-20261124-014928-208/originals/` | M0–26 | 25 / 225 |
| U12 | .211 | `user-20261125-005145-211/originals/User12_211_Quellenarchiv.zip` → phase-a, phase-b (**kumulativ**; im Speicher gelesen) | M0–148 | 136 / 1.090 |
| U13 | .213 | `user-20261125-212154-213/originals/` chat.jsonl, avereth-events.json | M0–22 | 21 / 175 |
| U14 | .215 | `user-20261126-010332-215/originals/` | M0–26 | 24 / 214 |
| U15 | .218 | `user-20261126-085419-218/originals/` | M0–126 | 99 / 979 |
| U16 | .220 | `user-20261126-233937-220/originals/` | M0–38 | 33 / 259 |
| U17 | .263 | `user-20261128-051828-263/originals/` | M0–22 | 21 / 167 |
| U18 | .265/.266 | `user-20261128-163231-265/originals/` + `originals_266/` (gz, **kumulativ**; .265-Zweig ab M29 verworfen, .266 gilt) | M0–92 | 78 / 750 |
| U19 | .268 | `user-20261129-004725-268/originals/` | M0–22 | 21 / 158 |
| U20 | .270 | `user-20261129-173129-270/originals/` | M0–52 | 48 / 391 |
| U21 | .276 | `user-20261130-143042-276/originals/` + `fortsetzung_2/originals/chat_M49_M78.jsonl`, `events_M49_M78.json` | M0–78 | 70 / 857 |
| U22 | .277 | `user-20261130-195255-277/originals/` (Zwischenstand) | M0–62 | 56 / 551 |

Zuordnung der Ordner nach `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/02_NATUERLICHE_BELEGE.md` („Ordnerkürzel“), ergänzt um die Lauf-READMEs (U06, U10, U17, U20, U22). Alle 21 Chat- und Eventquellen ließen sich ohne Parserfehler lesen; Lücken stehen in Abschnitt 7.

### 1.2 Abgrenzung: Kanon, Engine-Inhalt, Prompt-Echo

- **Kanon (ausgeschlossen bzw. nur als Bezug):** Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate, Cinder Throne, Thornheart; Mossback Warrens, Glimmerdeep Grotto, Old Crown Catacombs samt Lagebeschreibung und Kontrollinstanz; die fünf Reiche; Adventurers' Guild.
- **Engine-Inhalt (markiert, nicht als natürlich gezählt):** alles aus `lore.json → dungeons[].living` und `rules.json → living`: Torform und Torhüterrolle („the academy's gate-warden“, „the temple wardens“, „the Guild's ledger-keeper at the palisade“), Artenslots (crystal/glass beetle, mineral slime/quartz ooze, restless skeleton/risen bones/skeletal gravekeeper/armoured skeleton, goblin scout/lookout/warrior/spearman/chief/brute/shaman, ghoul/ghast), Boss- und Wächternamen (Glimmer Queen, Gallery Warden, Palisade Chief, Moss Shaman, Ossuary Lord), die acht Dungeon-Gesellschaften und acht Anführer, Return Stone, Gildenränge, Registrierungsgebühr 2 Silber, Gildenplakette, Primer-Angebote. Diese Inhalte sind seit .155 in allen Läufen identisch (`dungeon.established`, Abschnitt 3.3).
- **Prompt-Echo (natürlich erzeugt, aber vom Prompt vorgegeben):** Boardbeispiel „Hunt and cull the bog strider colony at the eel-weirs of the Reed Flats …“ (`p277/…/src/v4/guild.js` Z. 808; in den Logs von U04 .159 `originals/serverlog.txt.gz`, U05 .202 `originals/completions.txt`, U08 .205 `originals/completion-log.part01.txt`, U15 .218 `originals/st-log.txt.gz` jeweils im ersten Board-Prompt enthalten); Lieferbeispiele „Fenwick“, „Quarry Gate Toll Station“, „Gretha at Thornhollow“ (guild.js Z. 832f.); Planner-Beispiel „Sister Maren“ (`src/v4/planner.js` Z. 138, in den Logs von .159/.202/.203/.204 vor jeder Erzählung vorhanden). Kanonableitung: „old quarry track“ aus der Mossback-Lage.
- **Nicht zum Kanonabgleich herangezogen:** Lorebook-Gerüsttexte (Generatoren) gelten nicht als Kanoninhalt.

### 1.3 Methode

1. `load_runs.py`: Laden aller Chat-/Eventdateien (auch .gz/.zip), Entdoppeln nach Nachrichtenindex (spätere Quelle gewinnt), normalisierte Läufe unter `zensus/runs/`.
2. `extract_events.py`: `place.created/updated`, `entity.created/updated`, `fact.asserted`, `thread.set`, `quest.created`, `feature.set`, `link.set`, `object.created`, `offer.created`, `dungeon.established/party`, `scene.moved` + `time.advanced` (Reisezeiten), `encounter.started`.
3. `proper_nouns.py`/`filter_nouns.py`: Eigennamenkandidaten aus Narratortexten; `kultur_fein.py`, `stadtmerkmale.py`, `uebersichten.py` (Distanzsätze): Stichwortsätze zu Speise, Religion, Brauch, Geschichte, Gerücht, Kalender, Alltagsmagie, Stadtstruktur – nur Nicht-Dungeon-Narration (`msg_locations.py`).
4. Manuelle Kuratierung (NPC-Liste `roh/npc_kuratiert.json`) und Kontextprüfung mit `ctx.py`; gezieltes Lesen der Stadtankünfte (jeweils erste Erzählung) und der dichtesten Stadtszenen (U12 M88–M146, U20 M16/M48).
5. `aggregate.py`: Zählungen und Tabellenbausteine (`roh/tabellen.md`, `roh/aggregat.json`).

**Grenze:** Die 765.000 Zeichen Narratortext wurden nicht vollständig gelesen, sondern über Events, Eigennamen und Stichworte erschlossen; selten erwähnte Details ohne Eigennamen oder Stichwort können fehlen (v. a. in Dungeon-Erzählungen).

---

## 2. Tabelle je Lauf

### 2.1 Übersicht

Spalte „Orte“: Unterort in Stadt / Board-Jagdgebiet / erzählter Wildnis- oder Wegort / erzählter Dungeonraum / Siedlung (nur gebuchte `place.created`, ohne Engine-Dungeonabschnitte). „NPC“: NPC-Entitäten / kuratiert benannte Personen ohne Engine-Namen. „Kreaturen“: begegnete Individuen außen/innen. Threads: sign/threat/promise/mystery/sonstige.

| Lauf | Build | Start (Reich) | Nachr. | Events | Orte | NPC | Kreaturen | Threads | Schwerpunkt natürlicher Inhalte |
|---|---|---|---:|---:|---|---|---|---|---|
| U01 | .155 | Glassmere (Caelreth) | 75 | 635 | 1/4/1/8/0 | 6 / 8 | 3/7 | 1/2/0/0/0 | Drowned Lantern, Old Cairn Field, Hesks Hirtenhütte |
| U02 | .157 | Glassmere | 75 | 609 | 1/4/0/9/0 | 4 / 5 | 0/7 | 4/0/2/1/0 | Collegeturm, Gilden-Schankraum, Gutachterin Marda, Glimmerdeep-Ebene 2 |
| U04 | .159 | Alderwatch (Valedorn) | 93 | 634 | 1/4/4/7/0 | 6 / 4 | 1/5 | 4/1/1/2/0 | Drowned Oar, Hollowmere-Torfstiche, Marschtitan |
| U05 | .202 | Glassmere | 54 | 341 | 0/4/1/0/0 | 1 / 3 | 0/6 | 4/0/0/0/0 | Geweih-Gilde, Glimmerdeep „half-day west“, pulsierender Kristall |
| U06 | .203 | Ashbridge (Duskreach) | 26 | 190 | 0/4/0/0/0 | 3 / 1 | 0/2 | 0/1/0/0/0 | Zolltisch am Tor, Schrein, „Low Road Boys“ |
| U07 | .204 | Ashbridge | 63 | 474 | 0/4/4/0/0 | 3 / 0 | 4/2 | 3/2/1/0/0 | Wagenunfall, Goblin-Lager außerhalb, Cobb's farm |
| U08 | .205 | Alderwatch | 65 | 501 | 2/4/2/0/0 | 3 / 2 | 0/5 | 2/1/0/1/0 | Candlemakers' Row, Vessa, Opfergabe im Katakomben-Gang |
| U09 | .207 | Ashbridge | 27 | 235 | 0/4/2/0/0 | 2 / 3 | 1/3 | 0/0/0/0/0 | Furt, Baumstamm-Steg, Brückenzoll-Streit |
| U10 | .207 | Ashbridge | 31 | 284 | 0/4/3/0/0 | 3 / 1 | 9/0 | 0/1/0/0/0 | Copperlane, Pommel Row, Wandwespen |
| U11 | .208 | Alderwatch | 27 | 225 | 0/4/1/0/0 | 3 / 5 | 1/3 | 0/0/1/0/0 | Bren und die Kapellenkate, Stoneford |
| U12 | .211 | Ashbridge | 149 | 1.090 | 9/4/6/0/0 | 11 / 8 | 0/5 | 8/2/0/1/0 | Marktviertel, Armenfriedhof, Leper's stone, Wegelagerer |
| U13 | .213 | Ashbridge | 23 | 175 | 0/4/0/0/0 | 4 / 4 | 0/0 | 0/1/0/0/0 | Palisade, Banditen Fenn/Berrin/Martel |
| U14 | .215 | Alderwatch | 27 | 214 | 0/4/0/0/0 | 3 / 4 | 0/2 | 0/0/1/0/0 | Ossen, Kronobstgärten, Wochentage |
| U15 | .218 | Ashbridge | 127 | 979 | 3/4/3/0/0 | 6 / 3 | 11/11 | 5/1/2/1/0 | Drei Brücken, Copper Kettle, Aalreusen, Reedflat-Wölfe |
| U16 | .220 | Ashbridge | 39 | 259 | 0/3/2/0/0 | 3 / 2 | 2/0 | 3/0/3/1/0 | Herrenhaus-Gilde, Steinbruch-Schild, Dammar |
| U17 | .263 | Alderwatch | 23 | 167 | 0/4/4/1/0 | 2 / 3 | 0/0 | 1/0/0/0/0 | Kapelle über der Furt, Hofwart Ossler |
| U18 | .265/.266 | Alderwatch | 93 | 750 | 1/3/1/0/1 | 8 / 5 | 4/6 | 2/0/0/3/3 | Marrow's Ford, Crowan's Mill, Gesang unter der Kapelle |
| U19 | .268 | Ashbridge | 23 | 158 | 0/4/2/0/0 | 1 / 1 | 0/0 | 1/1/0/0/0 | Saint Hallow's-in-Ruins, Messstab, zweiter Mossback-Zugang |
| U20 | .270 | Alderwatch | 53 | 391 | 0/4/0/0/0 | 2 / 0 | 0/5 | 3/1/0/0/0 | Kapelle mit Glockenturm, Grabbeigaben, fremde Schrift |
| U21 | .276 | Glassmere | 79 | 857 | 2/3/0/0/0 | 7 / 5 | 3/6 | 1/1/0/1/0 | Gekreuzte Speere, Dorans Gruppe, Mother Selthe, Heidegräber |
| U22 | .277 | Ashbridge | 63 | 551 | 2/3/0/0/0 | 3 / 6 | 0/5 | 0/0/1/1/0 | Bread Row, Dole Merrow, Steinbruch-Geschichte |

Summen: 164 natürliche Orte (22/80/36/25/1), 84 NPC-Entitäten, 71 kuratiert benannte Personen, 131 Gildenaufträge, 19 Ortsmerkmale, 84 Threads (42 sign, 15 threat, 12 promise, 12 mystery, 3 sonstige).

### 2.2 Detailblöcke je Lauf

**U01 · .155 · Glassmere** (`archiv/user-20261104-162404/originals/`)
- Stadt: Mauern grau, mit Ziegeln geflickt, Glockenturm (M6). Gilde mit Schild „crossed sword and arrow“, zwischen Schuster und Geldverleiher (M6); Plakette mit Schwert und Pfeil (M10). Abreise-Tafel: „adventurers mark their name on the slate when leaving the city“ (Fakt M14). Fluss mit Pfählen, Möwen, Fischkahn (M56–60). **Drowned Lantern** „two streets down toward the river“, Schild „lantern half-sunk in a blue wave“ (M54); Bad 1 cp, Bett 2 cp, Abendessen 1 cp (Hammel-Gersten-Eintopf, M56–58).
- Umland/Board: eel-weirs of the Reed Flats (Prompt-Echo), Thornfell Woods/Thornfell hamlet, Lower Wattle (Mühlteich-Überlauf), Old Cairn Field auf den Ostmooren („hundreds“ Steinhügel, großer Mittelhügel mit schräger Platte, M74), shepherd's shelter an der Oststraße (M70–72). Ostroute „past the south gate“, „Half a day's walk, the moors after that“ (M70).
- NPCs: Brenna (Gildenschreiberin), Doran (Abenteurer am Herd), Marda (Wirtin), Tilly (Magd), Maerin (Kristallbroker, M64), Hesk (Schäfer) mit drei Hütehunden, Warden Hallis (Akademiewächter, M12/M14), Osric Hale (Müller, Board M68).
- Kreaturen: außen Hütehunde; Board bog strider, wolf, millpond serpent, ghoul (L8–11). Innen Engine (glass beetle, mineral slime, Glimmer Queen).
- Organisationen: Glassmere Academy of Magic, „Glassmere miller's guild“, „cairn-wardens“, Reed Flats eel-fishers' cooperative, Thornfell charcoal-burners' camp, Eastern moors shepherds' common.
- Kultur/Gerüchte: „whatever crystal you knock loose is yours … the academy's custom“ (M14); Frist „until the moon turns“ (M14); Hesks Junge zählte vier Schatten statt drei Ghule (Thread M72).

**U02 · .157 · Glassmere** (`archiv/user-20261105-050449/originals/`)
- Stadt: Collegeturm „with something faintly luminous set into its peak“, Schieferdächer und Stroh, Laden mit Skill Stones „on velvet like loaves“, Studentin in „college grey“ (M6); Gilde „crossed sword and staff“ an der Nordseite des Platzes (M6). Gilden-Schankraum mit dunklem Bier (2 cp/Krug, M54–58). **Drowned Lantern** diesmal „up the hill“, Zimmer 5 cp mit Frühstück, 7 cp mit Abendessen; Porridge, Brot, Bratenfett (M60–64).
- Board: Reed Flats (Echo), Ashen Orchards (Coldwell Ciderworks), Pale Ridge (direwolf L12–14), Hollowbrook-Mühlteich („a half-day walk south“, M12).
- NPCs: Tam Ostler (Schreiber, „thirty years“), Bess (Schankfrau), Wirtin (unbenannt), Marda (Gutachterin im Nebenraum, M68–72), „old Marda the miller“ von Hollowbrook (M12) vs. Board „Aldous Wren, miller of Hollowbrook“ (M74).
- Wirtschaft: Platten 6 cp, Giftdrüsen 2 Silber („apothecaries pay steady“), Königinnenplatte 8 Silber, „Could be more in Asterhall“ (M68–72); Akademie zahlt Aufschlag für Drüsen und kauft Platten „for shield-work“.
- Dungeon: erzählte **„Glimmerdeep Grotto, level 2 — long gallery“** (M46), Brutgang mit leeren Eihüllen (M44–46).

**U04 · .159 · Alderwatch** (`archiv/user-20261106-072640/originals/`)
- Stadt: Wache „in Crown colors“, zwei Frauen „in temple grey“ (M6), Ausrufer am Brunnen; Gilde an Straßenecke, Steinsockel mit Fachwerk, Schild „crossed swords and a stag“ (M6). **Drowned Oar** am Mühlgraben, zwei Straßen von der Gilde (M68): Zimmer 8 cp, Eintopf und Brot 3.
- Weg Old Crown: Westtor, „old chapel track … Past the second milestone, left where the elm split“ (M14–16); Ruinenkapelle, Lichtung am Grabhügel; „half-hour's walk to the town's temple wardens“ (M62).
- Board/Umland: Millrace Fields („east, half a morning's walk“, M72), **Saltmere Tidal Flats** mit Trockengestellen (Gull-Wyrms, Fischhändler), Ashfen-Holzschläge (Warden-Captain Bryn Haldo), Hollowmere-Torfstiche mit „turf-roofed huts“, Torfstecherin, „Took Tam's dog Tuesday“ (M76), Marschtitan-Suhle (M78–92).
- NPCs: Harl Vess (Flusshandels-Crew, M66), Harl Ottery (Müller), Torfstecherin, Armbrustschütze/Kartenleserin, Wirt.
- Dungeon (natürliche Details): Strichlisten und Kreidekarte „WARDEN“ eines Gefangenen (M46); Stufe 2 „sealed … E-rank … ghouls and worse“ (M66, kanonkonform).

**U05 · .202 · Glassmere** (`archiv/user-20261118-011503/originals/`, A+B+C kumulativ)
- Stadt: Wachen mit Hellebarden, Gerberei im Wind, Collegeschreiber verhandelt über eine „crate that ticked faintly“ (M6). Gilde mit **Geweih**-Schildhalter; Geweih auch auf Plakette und Zetteln (M6–12). Board mit „proclamations and one torn playbill“ (M12).
- Glimmerdeep: „**a half-day west** of the city, past the quarry road“, Westtor, Wegweiser „GLIMMERDEEP“, alte Steinbrüche (M14–16) – widerspricht Kanon. „The pulsing hollow“: Kristallsplitter mit eingeklemmter Messingecke (M16–18).
- NPCs: Mistress Brenna Hallowell (Schreiberin), Betta Crull (Gerberin, Tanner's Row), Marrec Ollwin (Winzer, Southfield).
- Board/Orgs: Southfield-Weinterrassen, Mire Causeway (Zollwächter), Hollowmere Wood (Wardens' office, pale stag), Tanner's Row.

**U06 · .203 · Ashbridge** (`archiv/user-20261119-010838/originals/`)
- Stadt: Zolltisch am Tor, nur Karren zahlen; zwei- bis dreistöckige überhängende Häuser; Schmiede, Böttcherei, **Schreinnische mit Kerzenstummel**; Kreideschild „GUILD HALL“ mit Schwert und Stab; langes Steinhaus mit Schieferdach (M6). „You can take work in Blackgate“ (M10).
- Board: eel weirs on the Reed Flats (Echo), Rootfield market gardens, old quarry track (grey howlers), marsh ford south (armored ravager; „Duskreach crown toll office, Ashbridge gate“).
- Mossback: Torhüterin flickt Fischernetz unter Schutzdach (M18); Eingang „cut archway of worked stone in the hill's south side“, Eisenpfahl mit Gildentafel (Fakten M16). Engine-Gesellschaft „Low Road Brothers“ wird zu **„Low Road Boys“ in matching dull-brown scarves** (Thread M18).

**U07 · .204 · Ashbridge** (`archiv/user-20261121-171341-204/`)
- Stadt: „Guild's down the main street, left side, **blue door**. Mind the cart tracks, they're deep this year“ (M6); Gilde grauer Stein, Sturz mit **gekreuzten Schwertern und aufgehender Sonne** (M6); Messstein im Hinterzimmer (M8).
- Weg: aufgewühlter Abschnitt des Quarry Track, Wagenwrack, eingeklemmter Fuhrmann (8 Silber, gibt 3, M18–20), Goblin-Späher mit grüner Laterne (M24–28), Goblinlager in einer Senke mit Unterständen, Torf, gehäuteten Kaninchen (M34–48); Drover's track und **Cobb's farm** „half a mile“ (M22); Gewitter über „Duskreach's ridgeline“ (M44–48).
- Mossback: alter Torhüter mit Buch unter Rinden-Unterstand, „eight-inside rule“ (M52); verschalte Goblingänge.
- Board: Waystation am Quarry Track (Waystation keeper), Thornmere Woods nördlich der Mühlstraße (Thornmere hamlet council), „causeway across the southern moor“ (Kronzollamt), Ashbridge eel-fishers' guild.

**U08 · .205 · Alderwatch** (`user-20261122-161817-205/originals/`)
- Stadt: Kreidetafel „ale at two coppers“ (M6); Gilde mit „painted shield crossed with a sword“, Steinbau mit kleinem Hof (M6); Marktviertel zwei Straßen östlich (M58); Haeutekäuferin (Knochen 4 cp, Grabstaub 1 Silber, M58–60); **Mirela's** Steinhandel, grüne Tür, **Candlemakers' Row**; „mages' hall in **Vessa** takes them by post, but that's weeks“ (M60).
- Weg/Old Crown: trockener Graben an der Weststraße mit Menschenknochen und blau gefärbtem Planenrest (M16); „broken tower on a rise“, Kapelle, Stein mit „a crown or a saint“ (M16–18); „The wardens clear it every spring“ (M14). In den Katakomben eine alte **Opfergabe** (Helm, drei grünspanige Münzen, gefaltetes Tuch, M42); Kohlebecken brennen ohne Brennstoff (M54).
- Board: Gristbeck-Mühlteich (miller's guild), Cider orchards on Hollow Row (ciderwrights), barrowfield east of the river (Temple wardens), south ferry road (wagon drivers).

**U09 · .207 · Ashbridge** (`user-20261123-042623-207/originals/`)
- Stadt: Gilde „past the well, the big door with the crossed swords“, zweistöckig, „built to impress“ (M6); Streit um „Harl and a bridge toll“ (M10–14); Plakette „palm-sized disc of dull steel, lightly enchanted“ (M10); höhere Aufträge mit Wachssiegel und Farbbändern (M12).
- Weg: angeschwollene Furt (seit drei Tagen), Fuhrmann mit Haselstangen (M16); alter Steg „peeled log … rope handrails“ eine halbe Meile westlich an der Gabelung (M16–20).
- Board: Quarry Track Carters' Cooperative, Odrik Weirwright (Mühlteichwärter), Brenna Hollis (Köhlerin im Niederwald), Reed-cutters of the Ditch Marsh (marsh raptor).

**U10 · .207 · Ashbridge** (`user-20261123-075443-207/originals/`)
- Stadt: „Guild's up **Copperlane**, big timber door with the crossed swords“ (M6), Copperlane zwischen Schmiede und Kräuterladen; Tinte „charter-bound“ (M10); Messstein „the size of a loaf“ (M10).
- Umland: **Pommel Row**-Obstgärten „south side of town, past the ropewalk“ (M16–18), Seilerbahn an der Südstraße; Obstgartenhüter **Harl Otto** mit Hofhund; Wandwespen-Nest „two seasons“ (M20–26).
- Board: Alder Mill am Ostufer des Mühlteichs (snapping terrapin), Quarry Track Carters' Circle, Tanner's Gully tan-houses.

**U11 · .208 · Alderwatch** (`user-20261124-014928-208/originals/`)
- Stadt: braune Mauer; Gilde „crossed swords over an open door, at the end of a lane“ (M6); Registrierblatt mit Verzauberungsfäden „like threads of frost“ (M8–10); „the caravans came through and took the good body of it“ (M10); „Third time this month Hale's posted it“ (M12).
- Weg: „Old Crown road, past the sheep pens, keep to the left where it forked“ (M16). **Bren**, Fuhrmann mit Brennholzkarren und Lockenhund (M16); Kapellenkate: „her mother keeps it, they sell candles to the visitors“ (M16–20).
- Board: Tanners' Row (Warden Ottel), Millbrook-Gemüsegärten (Marga Fenwick), Orchard Hollow „half a day east“, Stoneford-Fähre (Corvin Hale).

**U12 · .211 · Ashbridge** (`user-20261125-005145-211/originals/User12_211_Quellenarchiv.zip`)
- Stadt: „Ashbridge sat across a wide, slow river, and **the bridge that named it**“ (M6); Gilde „past the chandlery. Big door, green trim“, grauer Stein am kleinen Platz (M6); Brett „three deep“, Maultier-Kaufbrief als Scherz (M6/M12). Abends Brot und Eintopf 2 cp in der Gilde (M88). „We chart monsters and roads, not shops … stationer on the second square sells maps. The market reeve's office keeps a trading list“ (M88).
- **Wethered Bridge** am zweiten Platz, Schild „painted bridge over blue waves“; Dachboden 4 cp, Privatzimmer 1 Silber, Huhn, Brot und Butter 1 cp; Brauch „Blankets on the hook — take one, leave one“ (M90–94).
- **Marktviertel** (M96–146): großer Platz mit Obst, Wintergrün, Geflügel, Käse, Messerschleifer; Geldwechsler mit vergoldeter Waage; Gemischtwaren, Apotheke (Kampfer), Tuchhändler, Sattler; Schmiede/Hufschmied; Waffenhändler mit Schild und gekreuztem Speer; **Marta**s Klingenladen an der Ostecke (Rüstung 48–56 cp); **Warded Goods** (Tinten, Reagenzien, „sigil work eats the stuff“); **Ashbridge Emporium** mit Waage im Schild (Tomas, Ambrose); „Skill stones … that's the **Guild's temple annex**“ (M134); „Nothing enchanted on my rack — that's for the houses on the market row“ (M112).
- Umland: Knoll am Quarry Track (einzelner Stiefel, barfüßige Langzehenspuren, M18), Lager auf dem Felsband; Mossback-Eingang in alten Steinbruchwerken, Moos endet an der Schwelle (M22); **Armenfriedhof** an der Nordstraße „past the **leper's stone**“ (Säule mit Schale, M68–70), „The sexton's office pays the pool; they've had trouble with the ground giving things back lately“ (M68); weggeschwemmte Furt, „The stream floods every autumn“, „Half the novice contracts north of town drown with it“ (M82–86); drei Wegelagerer verlangen ein Silber Wegzoll (M72).
- NPCs: Hedley Carr (Mautstraßenwart), Ossa Brand (Aldermill), Maren Vole (Winzerin), Tolben Rusk (Grabwächter), Marta, Tomas, Ambrose, Bram, Wirt, Händlerin von Warded Goods, Knochenkäuferin auf Tanners' Row.
- Kultur: Goblin-Knochenperle: „Some say they're luck. Some say the opposite“ (M64).

**U13 · .213 · Ashbridge** (`user-20261125-212154-213/originals/`)
- Stadt: „**a palisade line and a stone gatehouse**“, Wachen in Steppjacken (M6); Böttcher, Färberbottiche; Gilde zweistöckig, Eichentüren, Schwert und Stab, an breiterem Platz (M6).
- Board: hauliers' cartel „that ran stone down that road“ (M12), eel-fishers' wharf, Master tanner Odrik (Riesenratte), sheep reeves of the Gorsefield hamlets.
- Weg: Banditen **Fenn, Berrin, Martel** am Quarry Track; „you can buy the staff back off Fenn in town“ (M16–22); Moosberg „half a mile off“ jenseits des Sumpfes (M16).

**U14 · .215 · Alderwatch** (`user-20261126-010332-215/originals/`)
- Stadt: Torbogen „dark with old soot“ (M6); Gilde mit Holzschild, gekreuzte Schwerter, Nordseite des Marktplatzes (M6); Messstein „grey crystal the size of a man's head“ auf Holzsäule (M10); Totenkopf mit Bleistift am Katakombenzettel, Randnotiz „heavier than four last autumn“ (M12).
- NPCs: **Ossen** (Kundschafter, Würfel), **Garrick** (Frau im Ringpanzer), **Pell** (Kundschafter, Anekdote); Wochentage „on Tuesday“, „on Friday“ (M16/M20).
- Board: millers' cooperative, **Warden Hessa of the Valedorn Crown orchards**, Sheepdrovers' guild of the Crown road (Schlucht am Treiberweg westlich), Temple wardens (Gräberfeld nördlich der Kapelle).

**U15 · .218 · Ashbridge** (`user-20261126-085419-218/originals/`)
- Stadt: „Ashbridge sat on a broad stream, and **bridges—three of them**, wooden and stone—gave the place its name. Gulls argued over the weir“ (M6); Gilde zwei Straßen von der **mittleren Brücke**, Schild mit Schild und Schwert, grüne Farbe (M6); Gildenmeister erwähnt (M104). **Copper Kettle** (Eisenkessel-Schild, zwei Straßen von der Gilde): Gemeinschaftszimmer 4 cp, Eintopf mit Brot 1 cp, Frühstück 1 cp, Lauch im Topf (M72–76). Markt: Räucheraal unter gestreiftem Tuch, Fischhändlerreihe, Maronen, **the shambles**, **Hargun & Sons — Hides, Fangs, Parts Bought Fair** (Eberkopf über Hauer, M110); „Reedflat pelts are worth little in summer“ (M110).
- Umland: Oststraße → Aal-Trockenschuppen → Damm → **stake-house** der Fischer (Tam) → dritte Reuse (M82–94); Fischer mit Karren und Sohn, Wehrfischer, vermisster Fischer **Tomas** (M100); „pelts'll fetch a bit at Duskreach“ (M100).
- Kreaturen: Reedflat-Wolfsrudel (3+6) und **„An ox-sized reedflat wolf, scarred across the face“** (Thread M100). Mossback: Goblinjunge hinter Palisade (M36–44), Holzmarke mit gezackter Spirale (M32), Moos glüht wellenförmig, „old magic of the warren“ (Thread M64), Kriegstrommel (M52).
- Board: Quarry track haulers' cartel/wainwrights, Eel-weir fishers' association, **Millward Hessa** (Mühlteich-Pferche), Bonefield common shepherds.

**U16 · .220 · Ashbridge** (`user-20261126-233937-220/originals/`)
- Stadt: Gänse, Böttcher, Apotheke mit Kräuterbündeln, Schmiede, Anschlagpfosten; Gilde in ehemaligem **Herrenhaus** mit Steinbogen, „REGISTER HERE“ und Messingglocke (M6); Zettel mit leuchtender Zeile „ACTIVE“ (M12–14).
- Umland: Steinbruch „an hour or so out“, geflutet, rostige Winde, Schild **„DUSKREACH MINING CONCERN — NO BLASTING WITHOUT LEAVE“** (M18); **Dammar** (Sammler/Fischer am gefluteten Bruch), Sammelrechte am Nordhang, „Old Wenna at the counter banned me … over the mushroom beds“ (M20); Junge lebt bei den Goblins (Thread M20); „East fold, sinkhole round the back“ (M22); verbrannte Ruine, verkohlte Palisade auf dem Moosberg (M28–36); Peitschenläufer (giant whip strider).
- Board: Haulers' cartage yard, Reed Flats eel fishermen (Echo), Weinterrassen an den Duskreach-Hängen.

**U17 · .263 · Alderwatch** (`user-20261128-051828-263/originals/`)
- Stadt: Hauptstraße bergauf, Gilde mit Schwert und Stab, Korkbrett mit Federkasten (M6).
- Old Crown: „It's a Living Dungeon — the old chapel west of the city, the one with the **collapsed tower**. Hour's ride“ (M14); toter Hund im Graben ohne Fliegen und Spuren (Fakt M16); **Ruined chapel above the ford**; Hofwart **Ossler** (M18); Stufen „swept clean by the warden's men“, Kreidezeichen „a date, two seasons old“ (M20–22).
- Board: millers' cooperative, **Warden Ansel** of the Valedorn Crown orchards, Gravekeeper's office, **Foreman Dagny** (Slate Hollow quarry, Cockatrice auf Quarry Ridge).

**U18 · .265/.266 · Alderwatch** (`user-20261128-163231-265/originals*/`)
- Stadt: Dächer aus Schiefer und Stroh, Torwache streitet über „wheel tax“ (M6); Gilde breites Fachwerk am Platz; **Herr Brandt** streitet um Gerstensaat (M6–8); Messstein „pillar of cloudy crystal“ im Tresen (M10); Osttor mit zwei Türmen (M26); „mill gate end“ (M90–92); Bar mit Würfeln, Kartentischen, billigem Bier (M78–88); „Two Stools“ als Treffpunkt (M38/42, unklar ob Wirtshaus oder Barplätze).
- Umland: Mühlstraße Richtung **Marrow's Ford** (Siedlung, Schafsrisse „third farm this week“, M6–12); **Crowan's Mill** „two miles east“ (gedrungener Steinbau, durchhängendes Rad, M16/M28); Well Road-Durchlass „half a day north“; Gräberfeld am **Weeping Ford** westlich; **Ferren Bridge** (Anekdote, M36); Kapelle „an hour west by the mill road, then the track up past the old orchard“ (M46).
- NPCs: Dann Weaver, Sera, Hesta Crowan (Board), Tempelwächterin in Grau mit Schwert und Junge **Tomen** (M48), zwei junge Abenteurer, Barmann.
- Gerücht/Legende: „Young Tomen here swears he heard the **singing** again last night“; zwei Abenteurer kamen „inside the hour“ zurück (M48–50).
- Ökonomie: „Thirty-two and a third each“ (M42).

**U19 · .268 · Ashbridge** (`user-20261129-004725-268/originals/`)
- Stadt: Steinbrücke vor der Stadt, Tor aus zwei Türmen mit Bogen, Salzfisch, Radreifen-Werkstatt, gepflasterte Hauptstraße zum Marktplatz mit Markisen (M6); Gilde mit Schwert und Stab, zwei Anschlagtafeln am Eingang; Schreiber mit **Messingstab** statt Messstein („the rod reads affinity too“, M8–10); Anrede „Master Red“.
- Board: Duskreach quarry carters' guild, **Aldous Merrin** (Getreidemühle), Tenants of the Barrow Field smallholdings (Trockenmauern südlich), **„The Rector of Saint Hallow's-in-Ruins, Ashbridge diocese“** (Ghule im Kirchhof der Ruinenkapelle), Mossback „under crown charter“.
- Umland: Gabelung am Quarry Track, geflutete Höhle unter Brombeeren mit unbekanntem Suhlenwesen (Schwimmkrallen, Hirsch- und Schweineknochen) und **„Mossback Warrens' true entrance, or a way into it“** (M18–20).

**U20 · .270 · Alderwatch** (`user-20261129-173129-270/originals/`)
- Stadt: Torturm mit schlaffen Bannern, Wächterin streitet über Zoll; **Schrein mit verbeulter Opferschale**; Gilde an der Ecke, Schild „painted sword crossed with a staff … Adventurers' Guild, Alderwatch“ (M6); Ersatzplakette 1 Silber (M10); „the sense the gods gave you“ (M14).
- Old Crown: Weststraße mit Schlehenhecken, Meilenstein (M16); Kapelle „roofless stone shell, ivy …, **a squat bell tower** at one end still standing“, Friedhof „older and better tended“, Wächterhütte; alter Tempelwächter in Grau mit Hacke: „Wardens keep the lower seals … Three of 'em walking … they wait“ (M16). **„Old Crown, the locals called it; whatever crown it had been named for was long gone“** (M16).
- Dungeon-Fundstücke: drei Silbermünzen „of a mint he did not recognize, a crowned profile“, Messer mit Geweihgriff „buried with to see him armed on the far road“, Bronzestreifen „in no alphabet he knew“ (M48); riesiger barfüßiger Langzehenabdruck (Thread M28).
- Board: millers' guild, Westgate smallholders (Cider-Obstgärten), **Ferrymen of the Valedorn crossing** (giant pike), grave wardens.

**U21 · .276 · Glassmere** (`user-20261130-143042-276/originals/` + `fortsetzung_2/originals/`)
- Stadt: Mauern am Fuß dunkel, kein Torzoll (M6); Gilde „Past the well, the big door with the **crossed spears**“, Anschlagbrett hinter geöltem Tuch, Türglocke (M6); zwei Schreiber; Marktstraße mit Fischweib (M22); **Weary Cart** „two streets east“ (M48–52); **Mother Selthe** „keeps a room two streets up, off the market square — the door with the green lintel“, „tanner's girl for poultices“ (M78).
- Glimmerdeep: Steinhütte mit „Academy blue painted on its door“, Student in grauer Robe (M22); „the Academy counts the crystals“ (M22); Regeltafel: nichts aus den Wänden brechen, Bodenkristall gehört dem Finder, **„Academy's iron gate bars the deep galleries past level two“** (M24); „The Grotto will rest a few days before the academy posts it again“ (M44).
- NPCs: Doran und sein Bruder Tam, Brenna („Bren“), Sera (Gruppe in passenden Westen), Student, Passant.
- Umland: Heidestraße vom Osttor „inside the hour“; Gräberfeld mit Dutzenden Hügeln „turf gone lumpy with centuries“, frisch geöffneter Hügel, Ghul gräbt unter alten Balken (M54–68).
- Board: **Warden's Steward of the Glassmere Eel-Fishers** (Saltmere Flats, südlich), **Master of the Chalkstone Quarry** (westlich der Nordstraße), **Glassmere Grave-Wardens' Guild**, **The Academy of the Glassmere Cleft**.

**U22 · .277 · Ashbridge** (`user-20261130-195255-277/originals/`, Zwischenstand)
- Stadt: Flussschlamm, **Gerbereien flussabwärts**, Mühle (M6); Gilde aus grauem Stein bergauf vom Markt, Schild mit Schild, Schwert und Stab (M6), **„the Duskreach crown worked into the lintel“**, „charter-board by the door“ (M52); Bäcker nebenan (M54); **Bread Row** „one street past the well“ (M22); Osttor.
- NPCs: **Maren** (Schreiberin, „eleven years“ am Schalter, M60), **Dole Merrow** (junger Holzfäller), Doles Mutter (Brot), **Berta** (Doles Frau, Eintopf), Registerführerin im Gildenmantel an der Palisade (M24), Tanner Yorvo (Board).
- Geschichte: Doles Onkel brach Stein am Quarry Track „before the warrens went bad“; „the year the stone ran out, the summer the goblins came down and the track stopped being safe after dusk“ (M16/M22).
- Kalender/Sprache: „a wife in Ashbridge who'll skin me if I die on a **Sunday**“ (M50).
- Board: Eel fishers of the Duskreach flats (Schilf südlich), Tanner Yorvo (Gerberlauf am Westufer), Freeholders of Barrow Field (nördlich).

---

## 3. Aggregierte Listen

### 3.1 Orte nach Reich

**Caelreth (Glassmere; U01, U02, U05, U21)**
- Siedlungen/Weiler (nur genannt): Lower Wattle, Thornfell hamlet, Hollowbrook („half-day walk south“), Southfield.
- Unterorte Glassmere: Drowned Lantern (U01, U02), Weary Cart (U21), Mother Selthe's healing room (U21), Gildenhalle (Schankraum, Broker-Nebenraum), Markplatz/Marktstraße, Laden mit Skill Stones, Collegeturm, Glockenturm, Nord-, Süd-, West-, Osttor, Fluss mit Pfählen, Tanner's Row (U05).
- Wildnis/Habitate: eel-weirs of the Reed Flats (U01, U02, Echo), eel-weirs of the Saltmere Flats südlich (U21), Thornfell Woods, Old Cairn Field auf den Ostmooren, Pale Ridge, Ashen Orchards, Hollowbrook-Mühlteich, Southfield-Weinterrassen, Mire Causeway östlich, Hollowmere Wood, alte Kreidebrüche westlich der Nordstraße (Chalkstone Quarry), Gräberfeld auf der Heide östlich, Hirtenhütte an der Oststraße, „the pulsing hollow“.
- Glimmerdeep-Umfeld: Kluft am Bach, Steinhütte/Akademiehütte, Kettenbuch, Akademie-Blau, Wegweiser (U05).

**Valedorn Crown (Alderwatch; U04, U08, U11, U14, U17, U18, U20)**
- Siedlungen/Weiler: **Marrow's Ford** (gebucht, U18), Gristbeck, Hollowmere (Torfstecher-Weiler), Orchard Hollow, Stoneford (Fähre), Millbrook, Westgate, **Vessa** (mit Magierhalle, „weeks“ per Post; Reich nicht genannt, im Alderwatch-Lauf erwähnt).
- Unterorte Alderwatch: Drowned Oar am Mühlgraben (U04), Marktviertel (U08), Mirela's auf Candlemakers' Row (U08), Tanners' Row (U11), Osttor mit zwei Türmen (U18), Westtor (U04, U11, U14), „mill gate end“ (U18), Brunnen mit Ausrufer (U04), Schrein mit Opferschale (U20), Gildenhalle mit Bar und Kartentischen (U18).
- Wege/Gewässer: Weststraße/Old-Crown-Straße mit Meilensteinen (U04, U11, U14, U20), Mühlstraße (U18), Well Road mit Durchlass (U18), Treiberstraße/Crown road (U14), Fluss mit Furt (U17, U20), Mühlgraben, Wehr (U20), Ferry road südlich (U08), Valedorn crossing (Fähre, U20), Stoneford (U11), Weeping Ford (U18), Ferren Bridge (U18).
- Habitate: Millrace Fields, **Saltmere Tidal Flats** (U04), Ashfen-Holzschläge, Hollowmere-Torfstiche, Obstgärten östlich (Kronobstgärten; U14, U17), Hollow Row, Westgate-Cider, Mühlteiche (5 Läufe), Gräberfelder (5 Läufe), Quarry Ridge über dem Slate Hollow-Bruch.
- Old-Crown-Umfeld: Ruinenkapelle mit Turm (gebrochen/eingestürzt/Glockenturm), Friedhof, Wächterhütte, Lichtung am Grabhügel (U04), „above the ford“ (U17), Obstweg unter der Kapelle (U18), Kapellenkate mit Kerzenverkauf (U11).

**Duskreach (Ashbridge; U06, U07, U09, U10, U12, U13, U15, U16, U19, U22)**
- Siedlungen/Höfe: Cobb's farm (U07), Rootfield-Gemüsegärten, Gorsefield-Weiler, Thornmere hamlet, Barrow Field (Freisassen/Pächter).
- Unterorte Ashbridge: Brücke(n) (1 bzw. 3, Mittelbrücke), Wehr, Mühle, Gerbereien flussabwärts, Tanners' Row, Tanner's Gully, Copperlane, Bread Row, Osttor, Brunnen, Zolltisch am Tor, Schreinnische, Marktplatz, großer Platz, zweiter Platz, „the shambles“, Fischhändlerreihe, Marktvogtamt, Schreibwarenhändler, Wethered Bridge, Copper Kettle, Ashbridge Emporium, Warded Goods, Martas Klingenladen, Waffenhändler, Geldwechsler, Hargun & Sons, Knochenkäuferin, Apotheke, Seilerbahn an der Südstraße, Gildenhalle (Varianten s. 4.3), Palisade mit Torhaus (U13).
- Wege/Gewässer: Old quarry track östlich (8 Läufe) mit Waystation, Furt, Baumstamm-Steg, Gabelung, Knoll; Nordstraße mit Leper's stone und weggeschwemmter Furt; Oststraße zum Damm; Fluss/„broad stream“; Ditch Marsh Causeway; Marschfurt südlich; Damm über das Südmoor.
- Habitate: Aalreusen im Schilf (Reed Flats/Duskreach flats, südlich/östlich; 7 Läufe), Mühlteiche (6 Läufe), Armenfriedhof nördlich, Barrow Field(s) südlich (U19) bzw. nördlich (U22), Bonefield common westlich, Gorsefield-Weiden westlich, Duskreach-Terrassen/Hänge (Wein), Pommel Row-Obstgärten, Niederwald mit Köhlerlager, Thornmere Woods, Kirchhof von Saint Hallow's-in-Ruins.
- Mossback-Umfeld: Moosberg, aufgegebener Steinbruch mit Schild der „Duskreach Mining Concern“, verkohlte Palisade, „burnt doorway“, Senke mit Goblinlager, Ostsenke, Doline „round the back“, gefluteter Zugang (U19).

**Nicht vorkommend:** Crownheart, Thornheart, Cinder Throne (keine Erwähnung); Asterhall nur als Markt (U02 M68/M72), Blackgate nur als Gildenstandort (U06 M10); keine Ortschaft eines Monsterreichs, keine Grenze, kein Pass, keine Küste außer dem Widerspruch Saltmere.

### 3.2 NPC-Berufe und Archetypen

Kuratierte Liste: `roh/npc_kuratiert.json` (Personen aus Entitäten, Erzählung und Board; ohne Engine-Anführer).

| Archetyp | Personen | Läufe | Typische Ausprägung |
|---|---:|---:|---|
| Gildenschreiber/in | 23 | 21 | breite oder stämmige Frau, tintenfleckige Finger, Brille auf der Nase, graue Strähnen, Federkiel hinter dem Ohr; seltener dünner Mann mit Brille |
| Abenteurer/in | 18 | 8 | Armbrustschützin über Karten, Würfelspieler, Paare/Brüder in passenden Westen |
| Müller/in (meist Auftraggeber) | 9 | 8 | Mühlteich-Schlange/-Schildkröte; „old Marda“, Aldous, Ossa Brand, Hesta Crowan |
| Wirt/Schankpersonal | 8 | 6 | Wirtin mit Schmiedearmen oder Mehlarmen, Magd, Barmann |
| Wache/Amt | 7 | 7 | Kronobstgartenwächter (Hessa, Ansel), Waechter-Hauptmann, Torwache, Kronstraßenamt |
| Händler/in | 7 | 3 | Hehler für Monsterteile, Steinhändlerin, Klingenschmiedin, Emporium |
| Tempel/Grab/Kirche | 5 | 5 | Tempelwächter in Grau, Hofwart, Grabwächter, Rektor |
| Dungeon-Torhüter (natürliche Ausgestaltung) | 5 | 4 | Frau mit Netz, alter Mann unter Rindendach, Registerführerin im Gildenmantel |
| Land-/Waldarbeiter | 5 | 4 | Torfstecherin, Köhlerin, Sammler, Holzfäller |
| Bauer/Obst/Wein | 5 | 5 | Obstgartenhüter, Winzer, Gemüsegärtnerin, „Herr Brandt“ |
| Familie/Kind | 5 | 4 | Fischerjunge, Wächterjunge Tomen, Doles Mutter und Frau |
| Fischer | 5 | 2 | Aalfischer, Wehrfischer, vermisster Tomas |
| Bandit | 4 Gruppen/Personen | 2 | Wegzoll-Trios am Quarry Track und vor dem Armenfriedhof |
| Gerber, Fuhrmann, Steinbruch | je 3 | je 3 | Gerbermeister, eingeklemmter Fuhrmann, Vorarbeiterin |
| Gildenbroker/Gutachter | 2 | 2 | Maerin, Marda |
| Hirte, Fährmann, Student, Heilerin | je 1 | je 1 | Hesk, Corvin Hale, Akademiestudent, Mother Selthe |

**Auftraggeber der 131 Gildenaufträge** (Stichwortklassifikation, `roh/tabellen.md`): Müller/Mühlen 19 (13 Läufe), Tempel-/Grab-/Kirchenämter 19 (11), Obst-/Wein-/Gartenbau 15 (11), Aal-/Fischer und Fischhändler 14 (10), Fuhr-/Straßenleute 12 (9), Abenteurergilde (Mossback-Räumung) 12 (9), Steinbruch/Holz/Torf/Köhler 9 (6), Hirten/Treiber 8 (5), Akademie 6 (4), Krone/Zoll/Straßenamt 5 (5), Gerber 5 (5), Weiler/Freisassen 3, Fährleute 2, sonstige 2.

**Habitate der 80 Board-Jagdgebiete:** Mühlteich/Mühle 13 (13 Läufe), Quarry Track/Steinbruch 12 (11), Gräberfeld/Friedhof 11 (10), Obst-/Weingarten 10 (10), Aalreusen/Schilf 9 (9), Moor/Marsch/Torf 5, Gerberei 5, Fähre/Furt/Durchlass 5, Wald 4, Feld/Weide/Gärten 4, Gezeitenflächen 1, sonstige 1.

### 3.3 Kreaturen und Arten

**Außerhalb von Dungeons** (55 Board-Arten; Begegnungen in Klammern):
- Häufig (≥ 3 Läufe): Ghul in Gräberfeldern (6 Läufe „ghoul“, dazu grave ghoul 2, barrow ghoul 1 = 9 Läufe), wild boar 6 (+ 9 Eber-Varianten: thornback, thistleback, tusked, ditch, burrow, scarred old, quarry-track, tusked quarry, feral), wolf 6 (+ grey wolf 2, direwolf, reedflat wolf, grey howlers), snapping turtle 5 (+ snapping terrapin), bog strider 3–4 (Echo), water serpent 3 (+ 10 Schlangen-Varianten: millpond, mire, mill-shed adder, marsh adder(s), reedfang, banded rock, barrow wall, Bonefield ridge, marsh serpent, gull-wyrm).
- Einzelarten: ashfen stalker (Bär), marsh titan (L12, begegnet U04), armored ravager, armored moor beast, pale stag, giant hornets, giant wall-wasp (8 begegnet, U10), giant whip strider (begegnet, U16), marsh raptor, cockatrice, gnasher lizard (4 begegnet, U18), giant pike, mudflat snapper, millpond marsh cat, great feline, feral cat, stray hound, feral dogs, giant rat, strangleweed (feindliche Pflanze, Anker „spirit“).
- Begegnete Individuen außen: Hütehunde (U01), Hofhund (U10), Lockenhund (U11), Hund am Karren (U09), Goblins im Lager außerhalb (U07, 4), Goblin-Wächter am Moosberg (U16), Reedflat-Wölfe 11 inkl. ochsengroßem Narbenwolf (U15), Ghule auf der Heide 3 (U21).
- Alle Außenkreaturen sind Normaltypen; keine Elite und kein Boss außerhalb von Dungeons.

**In Dungeons:** Arten ausschließlich aus den Engine-Slots (restless skeleton 13 in 5 Läufen, risen bones 6, armoured skeleton/Gallery Warden 4, skeletal gravekeeper 2; glass/crystal beetle 15, mineral slime 6, quartz ooze 1, Glimmer Queen 4; goblin scout/lookout/warrior/spearman 21, Palisade Chief 3). **Natürlich ergänzt:** Goblinjunge hinter Palisade (U15 M36–44), blasse Dungeonkatze (U18 M68), unbekannte Barfuß-Riesenspur (U20 M28), Ratten-/Vogelreste.

**Benannte Gruppen:** Engine-Gesellschaften (s. 1.2) – erzählerisch umbenannt zu „Low Road Boys“ (U06); natürliche Gruppen: Harl Vess „and his three“ (Flusshandel, U04), vierköpfige Armbrust-Crew (U16), Doran/Tam/Brenna/Sera (U21), Dann/Sera (U18), Banditentrios (U12, U13); Tiergruppen: Hesks Hunde, Reedflat-Rudel (3 und 6), Gnasher-Gruppe mit Narbenalpha.

### 3.4 Organisationen

- Gilde intern: Gildenmeister (U15), Broker-/Gutachterraum (U01, U02), Schankraum/Bar (U02, U08, U16, U18), „Guild's temple annex“ verkauft Skill Stones (U12), Abreise-Tafel (U01).
- Akademie: „Glassmere Academy of Magic“ (U01, U02, U05) bzw. „The Academy of the Glassmere Cleft“ (U21).
- Religiös/Grab: Temple wardens of Alderwatch (Kanon, 10 Aufträge), Grave wardens/Gravekeeper's office of Alderwatch (U17, U20), Ashbridge sexton's office und grave-warden Tolben Rusk (U12), Diözese Ashbridge mit Rektor von Saint Hallow's-in-Ruins (U19), Glassmere Grave-Wardens' Guild (U21), cairn-wardens (U01).
- Krone/Ämter: Duskreach crown toll office (Ashbridge gate/waystation; U06, U07), Kronschacht „under crown charter“ (U12, U19), Alderwatch Crown Roads Office mit Warden of Bridges (U18), Wardens of the Valedorn Crown orchards (U14, U17), Tanners' Row watch (U11), market reeve's office (U12), toll-road warden (U12), causeway toll-keepers (U05), Wardens' office of Hollowmere Wood (U05).
- Zünfte/Genossenschaften: millers' guild/cooperative (Glassmere U01; Alderwatch U04, U08, U14, U17, U20), eel-fishers' cooperative/guild/association/wharf (U01, U02, U07, U13, U15), quarry-track carters' cooperative/circle/association/pool/haulers' cartel/guild (U06, U09, U10, U12, U13, U15, U16, U19), ciderwrights/Orchard Hollow cider cooperative (U08, U11), sheepdrovers' guild of the Crown road (U14), Alderwatch Fishmongers' Association und Saltmere fish-curing cooperative (U04), Hollowmere Peatcutters' Company (U04), Duskreach Mining Concern (Schild, U16).
- Firmen/Läden: Coldwell Ciderworks (U02), Hargun & Sons (U15), Ashbridge Emporium (U12), Warded Goods (U12), Mirela's (U08).

### 3.5 Kulturelle Details

**Speisen, Getränke, Preise**
- Grundnahrung überall: Brot (Bäckerduft in fast jeder Stadtankunft), Porridge, Eintopf (Hammel und Gerste U01, Lauch U15), Bratenfett-Brot (U02, U15), Eier, Huhn/Geflügel (U12), Käse, Zwiebeln, **Rüben** (Rübenkarren in 12 Läufen), Wintergrün, Maronen (U15), Räucheraal und Aalkörbe (Ashbridge U15, U22), Salzfisch (U19), dunkles fast schwarzes Bier (U02), billiges Bier, Cider/Wein (Obst- und Weingärten).
- Preise: Bad 1 cp, Bett 2 cp, Abendessen 1 cp (U01); Zimmer 5/7 cp (U02); Zimmer 8 cp, Eintopf und Brot 3 (U04); Bier 2 cp (U02, U08); Brot und Eintopf 2 cp (Gilde U12); Dachboden 4 cp, Privatzimmer 10 cp, Brot und Butter 1 cp (U12); Gemeinschaftszimmer 4 cp, Eintopf mit Brot 1 cp (U15). Rüstung 48–56 cp, Stäbe 80–480 cp (Engine-Angebot) bzw. 10 Silber bis „3 gold 4 silver“ (Erzählung, U12 M134).

**Bräuche und Alltag**
- Abreise-Tafel der Gilde (U01 M14); Würfelspiel in den Gildenhallen von 7 Läufen; „take one, leave one“ bei Decken (U12 M92); Goblin-Knochenperlen als Glücks- oder Unglücksbringer (U12 M64); Kerzenverkauf an Kapellenbesucher (U11); Schreinnische mit Kerze (U06), Schrein mit Opferschale (U20); Opfergabe im Katakombengang (U08 M42); Grabbeigabe „to see him armed on the far road“ (U20 M48); „wardens clear it every spring“ (U08 M14); Theaterzettel am Gildenbrett (U05 M12); Kartenleserei und Kopieren von Zetteln mit Federkasten (U17).
- **Feste: kein einziger Beleg.** „Harvest“ nur als Zeitangabe (U22 M12).

**Religion**
- Tempelwächter in Grau (U04 „temple grey“, U18, U20), wächterbetreute Ruinenkapelle (7 Läufe), Diözese, Rektor, Heilige („Saint Hallow's“, „a crown or a saint“), Küsteramt, Grabwächtergilde, „Mother“ als Heilerinnen-Titel (U21), „the gods“ (U20 M14), Planner-Echo „Sister Maren“. Kein Gott, keine Lehre, kein Ritus benannt.

**Legenden, Geschichte, Gerüchte**
- Old Crown: „whatever crown it had been named for was long gone“ (U20 M16); Kapelle älter als ihr Turm (U08 M18); Münzen fremder Prägung mit gekröntem Profil, Schrift „in no alphabet he knew“ (U20 M48); Gefangener zählte Tage und zeichnete „WARDEN“ (U04 M46); Gesang unter der Kapelle (U18 M48–50).
- Mossback/Quarry Track: aufgegebener Steinbruch der „Duskreach Mining Concern“ (U16 M18), „the year the stone ran out, the summer the goblins came down“ (U22 M22), Junge lebt bei den Goblins (U16 M20), „old magic of the warren“ (U15 Thread M64).
- Umland: Steinhügelfeld der Ostmoore (U01), Heidehügel „turf gone lumpy with centuries“ (U21 M56), alte Flutlinie in Hollowmere (U04), Bach flutet jeden Herbst und „ground giving things back“ (U12 M68/M86), Schafsrisse an der Mühlstraße (U18), Brückenzoll-Streit „Harl's bridge“ (U09), Karawanen leerten das Brett (U11).

**Kalender und Sprache**
- Irdische Wochentage: „Tuesday“ (U04 M76, U14 M16), „Friday“ (U14 M20), „Sunday“ (U22 M50/M52). Monate, Jahreszeiten und „moon turns“ (U01) ohne eigenen Kalender.
- Fremdkörper: „Herr Brandt“ (deutsche Anrede, U18 M6/M8), „second grade“ (Schulstufe, U18 M12), „Master Red“ als Anrede (U19, U20).

**Reichsfarbe (Ist-Befund)**
- Caelreth/Glassmere: am deutlichsten – Akademie, Collegeturm, Studenten in Grau, Skill-Stone-Laden, Akademie-Blau, Kristallregeln, Asterhall als besserer Markt. Kein Bezug zum Verdant Fang Court.
- Valedorn/Alderwatch: Kronenfarben der Wachen, Kronobstgärten, Kronstraßenamt, Valedorn crossing, Tempelwächter. Keine Adelshäuser, kein Hof, keine Handelshäuser, kein Crownheart.
- Duskreach/Ashbridge: Kronzollamt, Kronen-Charter, Duskreach-Krone im Sturz, Wegelagerer, Monsterteilehandel, Palisade (nur U13). Die Grenzhärte des Kanons (Garnisonen, Söldner, Ashen-Scale-Nachbarschaft) fehlt fast ganz: ein Wort „mercenaries“ (U14, Alderwatch), kein Ashen Scale, kein Blackgate-Bezug außer U06.

### 3.6 Geografische Aussagen und gemeldete Reisezeiten

Gebuchte Zeiten aus `scene.moved` + `time.advanced` (`roh/bewegungen_reisezeiten.txt`); erzählt = Narratoraussage (`roh/distanz_saetze.txt`).

| Strecke | Kanon | Erzählt | Gebucht hin / zurück (min) |
|---|---|---|---|
| Ashbridge → Mossback Warrens | „half a day's walk east … off the old quarry track“ | „half a day east“ (U06 M14, U07 M14, U09 M14, U12 M16, U13 M14, U15 M14, U16 M14, U19 M14, U22 M16/M18); „Half an hour if we don't dawdle“ zurück (U22 M52) | U06 150 · U07 165 bis Wagenfalle, später 300 zum Eingang · U09 315 (mit Furt) · U12 345 / 330 · U15 240 / 140 · U22 185 / **60** · Annäherung U13 210, U16 180, U19 180 |
| Glassmere → Glimmerdeep | „a morning's walk north“ | „a morning's walk north … north gate, follow the stream“ (U01 M14); „North road, then the stream path“ (U21 M22); **„a half-day west … past the quarry road“** (U05 M14) | U01 180 / 150 · U02 120 / 120 · U05 ≈235 (mit Umweg) · U21 90 / 130 |
| Alderwatch → Old Crown Catacombs | „an hour's ride west“ | „Hour's ride“ (U17 M14), „about an hour's ride“ (U20 M14), „about an hour walking for most folk, a bit less if you ride“ (U08 M14), „an hour or so west“ (U14 M14), „an hour west by the mill road“ (U18 M46) | U04 70 / 85 · U08 120 / 80 · U11 105 · U14 65 · U17 120 · U18 80 / 60 · U20 60 |
| Glassmere → Hirtenhütte Oststraße/Moore | – | „Half a day's walk, the moors after that“ (U01 M70) | 240 |
| Glassmere → Hollowbrook | – | „a half-day walk south“ (U02 M12) | – |
| Glassmere → Heide-Gräberfeld | – | „inside the hour“ (U21 M52) | 60 / 110 |
| Alderwatch → Hollowmere-Torfstiche | – | „An hour out the land began to sink“ (U04 M76) | 120 |
| Alderwatch → Millrace Fields | – | „east, half a morning's walk“ (U04 M72) | – |
| Alderwatch → Orchard Hollow | – | „half a day east“ (Board U11) | – |
| Alderwatch → Crowan's Mill | – | „two miles east past the east gate“ (U18 M16) | 75 / 60 |
| Alderwatch → Well Road-Durchlass | – | „half a day north“ (U18 M14); Board „half a day's ride north“ | – |
| Ashbridge → Pommel Row | – | „south side of town, past the ropewalk“ (U10 M16) | 60 |
| Ashbridge → Aalreusen (Oststraße/Damm) | – | „A mile on …“, „third weir maybe half a mile on“ (U15 M84/M86) | 175 / 150 |
| Ashbridge → Steinbruch | – | „an hour or so out“ (U16 M18) | – |
| Furt → Baumstamm-Steg (Quarry Track) | – | „back a half mile west where the track forks“ (U09 M16) | 45 |
| Glassmere/Alderwatch → Vessa | – | Post „weeks“ (U08 M60) | – |

Weitere relative Lagen: Old Cairn Field auf den Ostmooren, Thornfell Woods (U01); Hollowbrook südlich, Pale Ridge (U02); Ashfen südlich, Millrace Fields östlich (U04); Mire Causeway östlich (U05); Marschfurt südlich, Rootfield (U06); Thornmere Woods nördlich der Mühlstraße, Damm über das Südmoor (U07); Barrowfield östlich des Flusses, Fährstraße südlich (U08); Köhlerlager im Niederwald nördlich des Quarry Track (U09); Tanner's Gully südlich (U10); Millbrook südlich, Orchard Hollow östlich (U11); Armenfriedhof nördlich (U12); Gorsefield westlich (U13); Obstgärten östlich, Treiberschlucht westlich, Gräberfeld nördlich der Kapelle (U14); Bonefield westlich (U15); Gräberfeld nördlich des Flusses an der Furt (U17, U20); Marrow's Ford an der Mühlstraße, Weeping Ford westlich (U18); Barrow Fields südlich, Saint Hallow's (U19); Saltmere Flats südlich, Kreidebruch westlich, Heide östlich (U21); Aalschilf südlich, Gerberlauf am Westufer, Barrow Field nördlich (U22).

---

## 4. Wiederholungen und Widersprüche

### 4.1 Wiederholungen und ihre Ursache

| Wiederholung | Vorkommen | Ursache |
|---|---|---|
| „eel-weirs of the Reed Flats“ + bog strider | Glassmere U01, U02; Ashbridge U06, U07, U16; abgewandelt U13, U15, U21, U22; OpenRouter-Alderwatch | **Prompt-Echo** (Boardbeispiel) – kein Weltbefund |
| „old quarry track east of Ashbridge“ | 8 Läufe | Kanonableitung (Mossback-Lage) |
| Mühlteich/Mühle als Einstiegsjagd | 13 Läufe, alle Städte | Modellvorliebe (kein Prompt-Beleg) |
| Gräberfeld/Friedhof | 10 Läufe, alle Städte; 9 davon mit Ghulen | Modellvorliebe; Ghul-Anker existiert durch Old Crown |
| Obst-/Cider-/Weingärten | 10 Läufe | Modellvorliebe |
| Stadtankunft: Rübenkarren (12), Brotduft (12), Gänse (9), Schmiedehammer (8), Teppichklopfen (6), „past the well“ (3) | fast alle Läufe | Modellvorliebe |
| Gildenschreiber/in mit Brille (8) und/oder Tintenfingern (11) | 13 Läufe | Modellvorliebe |
| Brenna | Schreiberin Glassmere (U01), Schreiberin Glassmere (U05), Köhlerin Ashbridge (U09), Abenteurerin Glassmere (U21) | Namensvorliebe, Glassmere-gebunden |
| Doran | Abenteurer in Lederpanzer in Glassmere (U01, U21) | Namensvorliebe |
| Tam | Schreiber Glassmere (U02), Torfstecher (U04), Mann am Stake-house (U15), Abenteurer Glassmere (U21) | Namensvorliebe |
| Marda | Wirtin (U01); Gutachterin und Müllerin im selben Lauf (U02) | Namensvorliebe, im Lauf kollidierend |
| Harl | Harl Vess, Harl Ottery (U04), Harl (Brückenzoll, U09), Harl Otto (U10); Engine „Old Harl“ | Namensvorliebe + Engineliste |
| Hessa | Warden Hessa (U14 Alderwatch), Millward Hessa (U15 Ashbridge); Rohboard „Widow Hessa“ (U06-Log) | Namensvorliebe |
| Maren | Maren Vole (U12), Schreiberin Maren (U22) | Prompt-Echo „Sister Maren“ möglich |
| Odrik | Odrik Weirwright (U09), Master tanner Odrik (U13) – beide Ashbridge | Namensvorliebe |
| Aldous | Aldous Wren, Müller (U02); Aldous Merrin, Müller (U19) | Namensvorliebe + Rolle |
| Tomas | Emporium-Verkäufer (U12), vermisster Fischer (U15) | Namensvorliebe |
| Sera | Bogenschützin Alderwatch (U18), Karten und Schlösser Glassmere (U21) | Namensvorliebe |
| Fenwick / Hale / Corvin | Marga Fenwick (U11) vs. Engine Mira Fenwick und Prompt „Fenwick“; Osric Hale (U01), Corvin Hale (U11) vs. Engine Corvin Ash | Prompt-/Engine-Nähe |
| Alder Mill / Aldermill | Ashbridge-Mühle in U10 und U12 | Zufall oder „Alder“-Vorliebe; als Ashbridge-Mühle stimmig |
| „Drowned …“-Wirtshäuser | Drowned Lantern (Glassmere U01, U02), Drowned Oar (Alderwatch U04); OpenRouter: Drowned Otter, Drowned Ford | Namensmuster |
| Wirtshausschild mit blauen Wellen | Drowned Lantern (U01), Wethered Bridge (U12) | Motivvorliebe |
| Akademie-Blau | U01, U02, U21 | stimmige natürliche Ausgestaltung |
| Tempelwächter in Grau | U04, U18, U20 | stimmige Ausgestaltung des Kanons |

### 4.2 Widersprüche zum Kanon

1. **Küste in Valedorn:** „Saltmere Tidal Flats drying racks“, Gull-Wyrms, Fischtrocknung (U04 M11/M12/M72) – Kanon: Valedorn zentral, Küsten nur an den Rändern, Spiel überland.
2. **Glimmerdeep-Lage:** „a half-day west … past the quarry road … west gate“, Wegweiser (U05 M14–16) – Kanon: „a morning's walk north“.
3. **Glimmerdeep-Ebenen:** erzählte „level 2 — long gallery“ (U02 M46) und „iron gate … past level two“ (U21 M24) – Kanon und Engine: eine F-Ebene, tiefe Galerien der Akademie.
4. **Old Crown-Weg:** Kanon „an hour's ride“; Erzählung und Buchung behandeln eine Stunde als Fußweg (U08 M14, gebucht 60–120 min zu Fuß).
5. **Mossback-Dauer:** Kanon „half a day's walk“; Rückweg 60 min (U22) bzw. 140 min (U15), Erzählung „Half an hour“ (U22 M52).
6. **Währung:** „Thirty-two and a third each“ (U18 M42) widerspricht „no fractional Copper“; „1 gold 12 silver“, „28 silver“ (U12 M134) widersprechen der Normaldarstellung 10 Silber = 1 Gold; erzählte Stabpreise weichen vom gebuchten Angebot ab (100/280/220/340 vs. 80/140/260/480 cp).
7. **Technikbasis:** „NO BLASTING WITHOUT LEAVE“ (U16 M18) setzt Sprengung voraus; eine „crate that ticked faintly“ (U05 M6) bleibt unerklärt.
8. **Realmnamen als Ort:** „pelts'll fetch a bit at Duskreach“ (U15 M100), „Duskreach thinned behind him“ (U12 M84) behandeln das Reich wie eine Stadt.
9. **Ghule:** Kanon setzt Ghule tief in Old Crown (E); natürliche Boards führen Ghule als F-Jagd (L4–11) in Gräberfeldern aller drei Städte (9 Läufe). Kein harter Widerspruch, aber eine ungeklärte Ökologie.
10. **Gilde als transnationale Einheit:** Wappen und Plakette wechseln (s. 4.3), obwohl die Gilde laut Kanon dieselbe Institution ist.

### 4.3 Widersprüche zwischen Läufen

**Dieselbe Stadt unterschiedlich beschrieben**
- **Ashbridge – Name und Fluss:** „the bridge that named it“ über einen „wide, slow river“ (U12 M6) vs. „bridges—three of them, wooden and stone—gave the place its name“ an einem „broad stream“ (U15 M6); Steinbrücke vor der Stadt (U19).
- **Ashbridge – Befestigung:** Steinmauern, geflickt (U06, U10, U15, U16) vs. „a palisade line and a stone gatehouse“ (U13); Tor mit zwei Türmen (U19).
- **Ashbridge – Gildenhalle:** blaue Tür, grauer Stein, Schwerter und aufgehende Sonne, Hauptstraße links (U07); dunkles Fachwerk über Stein, Schwerter, hinter dem Brunnen (U09); Copperlane, dunkles Holz (U10); grüne Türen, grauer Stein, kleiner Platz hinter der Kerzenzieherei (U12); Steinbau, Eichentüren, Schwert und Stab (U13); Eckhaus nahe der Mittelbrücke, Schild und Schwert in Grün (U15); ehemaliges Herrenhaus (U16); abseits des Marktplatzes (U19); bergauf vom Markt, Duskreach-Krone im Sturz (U22); Seitengasse, Schieferdach (U06).
- **Gildenwappen allgemein:** Schwert und Pfeil (Glassmere U01), Schwert und Stab (U02, U06, U13, U16, U17, U19, U20), Schild mit Schwert und Stab (U22), gekreuzte Schwerter (U09, U10, U11, U14), Schwerter und Hirsch (Alderwatch U04), Schwerter und aufgehende Sonne (U07), Schild mit Schwert (U08, U15), **Geweih** (Glassmere U05, auch Plakette und Zettel), **gekreuzte Speere** (Glassmere U21). Plakette: graues Metall mit Schwert/Pfeil und Nummer (U01), Zinn mit Geweih (U05), Stahlscheibe, leicht verzaubert (U09), silbergrau mit Schild (U22).
- **Messgerät der Registrierung:** Steinplatte (U05), laibgroßer Stein (U10), kopfgroßer Kristall auf Säule (U14), Kristallsäule im Tresen (U18), Schieferplatte (U12), Messingstab (U19), verzaubertes Blatt (U11).
- **Glassmere – Drowned Lantern:** „two streets down toward the river“, Wirtin Marda, Bett 2 cp (U01) vs. „up the hill“, unbenannte Wirtin, Zimmer 5 cp (U02).
- **Glassmere – Glimmerdeep-Zugang:** Nordtor und Bach (U01, U21) vs. Westtor und Steinbruchstraße (U05). Torhüter: Warden Hallis, nach Doran männlich (U01 M14), getroffen wird eine Frau (U01 M16); Student in Grau (U21).
- **Old Crown – Kapelle:** „broken tower on a rise“ (U08), „collapsed tower“ (U17), „a squat bell tower … still standing“ (U20); Lage „above the ford“ (U17), an einer Lichtung mit Grabhügel (U04), über einem alten Obstgarten (U18). Zugang über Westtor/„old chapel track“ (U04), Weststraße (U08, U14, U20), Old-Crown-Straße bei den Schafspferchen (U11), **Mühlstraße** (U18).
- **Alderwatch – Gräberfeld:** östlich des Flusses (U08), nördlich der Kapelle (U14), nördlich der Flussfurt (U17), am Weeping Ford westlich (U18), nördlich des Flusses (U20).
- **Ashbridge – Barrow Field:** südlich mit Trockenmauern (U19) vs. nördlich (U22).
- **Mossback-Eingang:** gemauerter Bogen an der Südseite (U06), Tür in alten Steinbruchwerken mit Stufen (U12), verkohlte Tür unter verkohlter Palisade (U16), Palisadentor mit Unterstand (U07, U22), zusätzlicher gefluteter Zugang (U19).

**Gleiche Namen für verschiedene Dinge**
- **Saltmere:** Gezeitenflächen bei Alderwatch/Valedorn (U04) vs. Aal-Flats südlich Glassmere/Caelreth (U21).
- **Hollowmere:** Torfstiche in Valedorn (U04) vs. Wald in Caelreth (U05).
- **Reed Flats:** bei Glassmere (U01, U02) und bei Ashbridge (U06, U07, U16), in OpenRouter auch bei Alderwatch.
- **Tanner's/Tanners' Row:** Glassmere (U05), Alderwatch (U11), Ashbridge (U12).
- **Weary Cart:** Wirtshaus in Glassmere (U21) und in einer OpenRouter-Fortsetzung in Alderwatch.
- **Coldwell:** Ciderwerk bei Glassmere (U02) vs. OpenRouter „Coldwell water“ nördlich Alderwatch.
- **Low Road Brothers** (Engine) vs. erzählte „Low Road Boys“ (U06).
- **Millward:** Engine-Gesellschaft „the Millward Blades“ vs. „Millward Hessa“ als Mühlwartin (U15).

### 4.4 Widersprüche innerhalb eines Laufs

- U02: Hollowbrook-Müllerin „old Marda“ (M12) vs. Board „Aldous Wren, miller of Hollowbrook“ (M74); gleichzeitig Marda als Gutachterin der Gilde (M68).
- U01: Warden Hallis „him“ (M14) vs. Torhüterin (M16).
- U18: „mill road“ führt nach Westen zur Kapelle (M46/M48) und nach Osten zu Crowan's Mill (M92).
- U22: Hinweg 185 min, Rückweg 60 min; Dole ist Holzfäller (M16) und will „a legend at the tannery“ werden (M54).
- U12: erzählte Stabpreise ≠ gebuchtes Angebot (M134).

---

## 5. Kandidaten für späteren Kanon (nur Vorschlag)

Kriterien: (A) mehrfach unabhängig entstanden und kanonkonform; (B) einmalig, aber passend und ausbaufähig; (C) nur nach Entscheidung eines Widerspruchs. Nicht vorgeschlagen werden Prompt-Echos (Reed Flats/bog strider, Sister Maren), Engine-Inhalte und die Fremdkörper aus 4.2.

**Glassmere / Caelreth**
- (A) Akademie-Blau als Farbe der Glimmerdeep-Akademie; Kluftregeln (Bodenkristall gehört dem Finder, nichts aus den Wänden brechen, Akademie zählt die Kristalle) – U01 M14, U21 M22–24; passt zur Kanonkontrolle.
- (A) Gildenbroker/Gutachter im Nebenraum mit Akademie als Abnehmer für Chitin und Drüsen; Asterhall als besserer Markt (U02 M56–72).
- (B) Collegeturm mit leuchtender Spitze, Skill-Stone-Schaufenster, Studenten in Grau (U02 M6, U21 M22).
- (B) Drowned Lantern als Flusswirtshaus (Name 2×; Lage zu entscheiden), Weary Cart, Mother Selthe als Heilerin.
- (C) Name der Akademie („Glassmere Academy of Magic“ vs. „Academy of the Glassmere Cleft“); Glimmerdeep tiefer als eine Ebene?

**Ashbridge / Duskreach**
- (A) Flussstadt mit Gerbereien flussabwärts und Aalfischerei (Reusen, Trockenschuppen, Stake-house, Räucheraal) – U13, U15, U19, U22.
- (A) Aufgegebener Steinbruch am Quarry Track als Vorgeschichte von Mossback: Bergbauschild, „the stone ran out … the goblins came down“, Steinbruchsteine im Warreneingang (U12 M22, U16 M18, U22 M22). Ersetzt „blasting“ durch eine kanonfeste Formulierung.
- (A) Kronzollamt am Tor und Kronen-Charter der Mossback-Ledger (U06, U07, U12, U19, U22) – entspricht dem Kanon.
- (B) Armenfriedhof an der Nordstraße mit Leper's stone und Küsteramt (U12 M68–70); Saint Hallow's-in-Ruins mit Diözese (U19).
- (B) Bread Row, Copperlane, Tanners' Row, Marktviertel mit zwei Plätzen, Marktvogtamt und Schreibwarenhändler (U10, U12, U22).
- (B) Wirtshäuser Copper Kettle (U15) und Wethered Bridge (U12), Hehler Hargun & Sons (U15), Ashbridge Emporium (U12).
- (B) Gildenschreiberin Maren mit „eleven years“ am Schalter (U22) als fester Ashbridge-NPC (Namensnähe zum Planner-Beispiel prüfen).
- (C) Eine oder drei Brücken; Mauern oder Palisade; Gildenhallen-Gestalt.

**Alderwatch / Valedorn**
- (A) Tempelwächter in Grau, Wächterhütte und gefegte Stufen an der Old-Crown-Kapelle; jährliches Freiräumen „every spring“ (U04, U08, U17, U18, U20).
- (A) Kronobstgärten mit eigenen Wächtern östlich der Stadt (U14, U17) und Kronstraßenamt (U18) – Valedorn-Verwaltung ohne Hofpolitik.
- (B) „Old Crown, the locals called it; whatever crown it had been named for was long gone“ (U20 M16) als Ortslegende; alte Prägung und fremde Schrift als Geschichtsschicht.
- (B) Drowned Oar am Mühlgraben (U04), Candlemakers' Row mit Steinhändlerin (U08), Crowan's Mill zwei Meilen östlich (U18), Marrow's Ford an der Mühlstraße (U18), Valedorn crossing (U20).
- (C) Old-Crown-Wegdauer (Ritt vs. Fußweg), Turmzustand, Furt oder Grabhügel.

**Fauna (alle Reiche, B)** reedflat wolf mit Narbenalpha (U15), gnasher lizard (U18), giant wall-wasp (U10), strangleweed als feindliche Pflanze (U12), ashfen stalker (U04), marsh titan als seltenes F-Höchsttier (U04), thornback/thistleback boar, mill-shed adder; Goblinjunge in Mossback (U15) als Ökologie-Detail. **Gull-Wyrm nur nach Küstenentscheidung (C).**

**Bräuche (B)** Abreise-Tafel der Gilde (U01), „take one, leave one“ (U12), Goblin-Perlen als Glücksfrage (U12), Grabbeigaben für den „far road“ (U20), Schreine mit Kerze/Opferschale (U06, U20).

**Ausdrücklich zu entscheiden:** einheitliches Gildenwappen und einheitliche Plakette; Kalender (irdische Wochentage ersetzen oder zulassen); Anreden („Master“, „Mistress“, „Mother“, „Warden“) als Kulturmarker; Namensvorrat je Reich, um Brenna/Tam/Harl-Wiederholungen zu brechen.

---

## 6. Ergänzung: OpenRouter-Modellserien (getrennt, keine persönlichen Belege)

Skripte `openrouter_scan.py`, `openrouter_neu.py`; Ergebnisse `roh/openrouter_ergaenzung.json`, `roh/openrouter_neu_gegen_eltern.json`.

- 402 Dateien gelesen (Chat-JSONL, Eventexporte, auch in tar.gz), davon 250 mit eigenem Kampagnenstart (Seed). **Alle Welten tragen Seeds persönlicher Läufe** (U09, U11, U13, U14, U15, U16, U17, U18): die Serien setzen Präfixe dieser Kampagnen fort. Gezählt werden deshalb nur Namen, die im jeweiligen Elternlauf fehlen.
- Neu gegenüber den Eltern: 135 Ortsnamen, 42 NPC-Vornamen, 33 Auftraggeber. Je Elternwelt: U09-Linie 56 Orte/30 NPCs (u. a. Halloran-Familie, Mother Wren, Widow Selby's plot, Fish Gate ferry, the Weary Ox); U11-Linie 24 Orte (King's Road, Crown Road, Gibbet Hill, Fowl-Mire, Winter Hollow, Pilgrim's Rest, Mended Herron); U14-Linie 29 Orte (The Slaked Lime, Broken Latch, Cleansing Temple, Circle hall on Ropewalk, the Weary Cart, Coldwell water, Nine Mile Crossing, Snowmargin fold); U17-Linie 18 Orte (Blackman's Ford, Drowned Ford on the old Valedorn road, Westman's Walk, Willow Dens); U18-Linie 4 (The Drowned Otter, Channel Row).
- Häufigste neue Ortsnamen nach Dateien sind Verzweigungsartefakte (gemeinsame Zwischenpräfixe), z. B. „market square“ 30, „Brandt farm“ 28; über verschiedene Elternwelten wiederholt sich nur „Alderwatch market square“.
- Überschneidungen mit den persönlichen Läufen: Weary Cart (U21), eel-weirs of the Reed Flats (Echo), Vornamen Marta, Bren, Dann, Tam, Maren, Pell, Tomen, Dagny, Harl, Berta, Brannoc (Engine). Die Muster aus 4.1 („Drowned …“, Mühlen, Gräberfelder, Tanner-Straßen) setzen sich fort.

---

## 7. Datenlücken und Grenzen

- **User03:** kein Laufordner, nur extern verlinktes Produktfixture (`archiv/README.md`) – keine natürlichen Inhalte auswertbar.
- **User06:** Chat-JSONL **ist vorhanden** (26 Nachrichten) – die Angabe „User06 ohne Chat-JSONL“ in `02_NATUERLICHE_BELEGE.md` trifft für Weltinhalte nicht zu.
- **User07:** der frühere Upload ohne „(1)“ ist nicht archiviert; ausgewertet wurden die vollständigeren ORIGINAL_*-Dateien und die kumulative Phase 2.
- **User10:** nur der kumulative Export; der erste Kurzexport (6 Eingaben) fehlt, inhaltlich enthalten.
- **User12:** Original nur im ZIP; Chat M60 unterscheidet sich zwischen Phase A und B, verwendet wurde B.
- **User18:** der .265-Export enthält ab M29 einen **verworfenen Zweig** (M29–M35 anderer Text); ausgewertet wurde nur der finale .266-Verlauf, Inhalte des verworfenen Zweigs fehlen im Zensus.
- **User21:** Fortsetzung als Deltadateien (M49–M78) archiviert, kumulativer Upload liegt beim Nutzer; Rekonstruktion laut README bytegenau.
- **User22:** nur Zwischenstand M0–62; spätere Inhalte fehlen.
- **ST-/Completion-Logs:** nur stichprobenhaft für Prompt-Echo-Prüfung gelesen (U04, U05, U06, U07, U08, U15, U21). Rohantworten des Boardgenerators mit verworfenen Aufträgen (z. B. „Widow Hessa“, U06-Log) sind nicht gezählt.
- **Nicht einbezogen:** codex-204-glassmere (autonom), user07-camp-openrouter (Gegencheck), npc-*-Läufe, Einzelruns und Batches vor User01, OpenRouter nur in Abschnitt 6.
- **Unlesbare Dateien:** keine. Alle Chat-, Event-, gz-, zip- und tar.gz-Quellen wurden ohne Fehler gelesen.
- **Methodengrenze:** keine Volllektüre aller Erzähltexte (Abschnitt 1.3); Stichwort- und Eigennamenverfahren übersehen beschreibende Details ohne Namen. Kurze Läufe (U06, U09, U11, U13, U14, U17, U19: ≤ 27 Nachrichten) liefern fast nur Stadtankunft und Board.

---

## 8. Artefakte

Pfade relativ zu einem lokalen Arbeitsverzeichnis `zensus/`, das nicht eingecheckt ist. Eingecheckt sind die Skripte in [`skripte/zensus/`](skripte/zensus/) und ausgewählte Ergebnisse in [`ausgaben/zensus/`](ausgaben/zensus/). Aufruf jeweils mit `python3 -I` und Pfadargumenten.

| Schritt | Skript | Ausgabe |
|---|---|---|
| 1 Laden/Entdoppeln | `load_runs.py <testrun_10b> zensus` | `runs/U01.json` … `runs/U22.json`, `quelleninventar.json` |
| 2 Events | `extract_events.py runs roh` | `roh/UXX_events.json`, `roh/alle_events.json` |
| 3 Nachrichtenorte | `msg_locations.py runs roh/nachricht_orte.json` | `roh/nachricht_orte.json` |
| 4 Eigennamen | `proper_nouns.py`, `filter_nouns.py` | `roh/eigennamen_kandidaten.json`, `roh/eigennamen_gefiltert.txt` |
| 5 Kultur/Stadt/Distanz | `kultur_saetze.py`, `kultur_fein.py`, `stadtmerkmale.py`, `uebersichten.py` | `roh/kultur_saetze.json`, `roh/kultur_fein.json`, `roh/stadtmerkmale.json`, `roh/distanz_saetze.txt`, `roh/orte_uebersicht.txt`, `roh/npc_uebersicht.txt`, `roh/kreaturen_uebersicht.txt`, `roh/fakten_uebersicht.txt`, `roh/auftraege_uebersicht.txt`, `roh/bewegungen_reisezeiten.txt` |
| 6 Kuratierung | manuell | `roh/npc_kuratiert.json` |
| 7 Aggregation | `aggregate.py roh quelleninventar.json roh` | `roh/aggregat.json`, `roh/tabellen.md` |
| 8 Prompt-Vokabular | `prompt_vocab.py <p277/avereth-engine> …` | `roh/prompt_vokabular_277.json` |
| 9 OpenRouter | `openrouter_scan.py`, `openrouter_neu.py` | `roh/openrouter_ergaenzung.json`, `roh/openrouter_neu_gegen_eltern.json` |
| Hilfen | `event_types.py`, `sample_events.py`, `show_cat.py`, `ctx.py` | Konsolenansichten |
