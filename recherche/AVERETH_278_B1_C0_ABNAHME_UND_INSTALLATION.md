# Avereth .278 – Welt- und Reisefluss, Rastmechanik und NPC-Kontinuität: technische Abnahme und Installation

**30.11.2026.** Build `4.3.0-c.6.6.278` auf `experiment/211-openrouter-helper-single-runner`. Ausgangsstand ist .277 (Produkt `cd5a9536`, Branch-Kopf `27bd6846`).

**Stände.**
- **Produkt .278:** `208b9b1d`.
- **Branch-Kopf:** `d3887115`. Er ergänzt nur Tests und Prüfwerkzeuge; das Produkt ist identisch mit `208b9b1d`.
- **Auftrag:** Fachplan B Paket 1 (B1: 1A–1E) und Fachplan C Stufe C-0 (C0.1–C0.5), getrennt umgesetzt, geprüft und committet, danach zusammengeführt.
- **Grundlagen:** [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) (ENT-129–135, GPT-B-01–05) · [Fachplan C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) (ENT-136–147, GPT-C-01–06) · [Forschung B](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) (ENT-57/58/62/63)
- **Diffs:** [Produkt](abnahme_278/diff_277_278_produkt.diff) · [Tests und Prüfwerkzeuge](abnahme_278/diff_277_278_tests_werkzeuge.diff)

**Rahmen.**
- Keine Providerrequests. Alle Prüfungen liefen offline, die Hostprüfungen mit Mockprovider in isolierten SillyTavern-1.19.1-Sandboxen (`/tmp/avereth-st-sandbox`).
- User22 auf .277 ist unberührt: keine persönliche Installation, Kampagne, Karte, kein Preset und kein Profil gelesen oder verändert.
- Keine neuen Remote-Branches, keine Force-Pushes, kein Produktmerge nach main. Vor jedem Push wurde der Remote-HEAD geprüft.
- Nicht enthalten, wie beauftragt: B Paket 2 und 3, der gemeinsame B/C-Hinweisplatz, Haltungsnotizen und soziale Kampfhaltung (C-1), Absichten, Eigeninitiative und Begleitermechaniken (C-2/C-3), D, E, G, weitere UI-Neugestaltung.

**Diese technische Abnahme ist keine persönliche Spielfreigabe.** User22 läuft unabhängig auf .277 weiter. Der unabhängige GPT-Diffreview folgt.

## 0. Ergebnis in Kürze

**Technisch abgenommen.** B1 (1A–1E) und C-0 (C0.1–C0.5) sind umgesetzt. Jede neue Prüfung schlägt auf .277 an ihrer Verhaltenszusicherung fehl und besteht auf .278 (§3).

| Prüfung | Ergebnis |
|---|---|
| Node-Suite auf dem Branch-Kopf (Produkt `208b9b1d`) | 3913/3913 (§4.1) |
| Replay: zehn Läufe gegen die Baseline .126 (`npm run replay:check`) | 2235 Fälle, 1473 abweichend, alle abgenommen, 0 offen; .278 ordnet 322 Datensätze neu ein (§4.1) |
| Gezielte Host-Smokes (SillyTavern 1.19.1, isoliert) | 7 Modi bestanden; `standard` 393/398 nur mit den fünf bekannten veralteten Prüfungen; zwei Erstläufe mit begründeter Wiederholung (§4.2) |
| Neue Mock-Kampagne auf .278 (`campaign278`) | 53/53 (§4.3) |
| Prompt- und Kontextmessung über 1070 Züge | keine Pflichtangabe verdrängt; Gespräch +7,8, Begleiterszene +17,2, Kampf −2,1 Tokens im Mittel; Extractor C-0 +40 Tokens; keine zusätzlichen Modellaufrufe (§4.4) |

Die Mock-Kampagne deckt ab: Start und Rast am offenen Wegrand, Gilde, Begleiterin mit persönlichem Moment, Reise mit Unterwegs-Ereignis, Dungeonfahrt mit Eintritt, Straßenhalt mit abgelehntem Folgeschritt, Fortsetzung, `#npc` und Personenkarte, Speichern, Neuladen, Fortsetzung und Revision.

**Befunde der eigenen Abnahme, vor dem Abschluss behoben (§2.3):**
- „Maren's millhouse“ galt nicht als Gebäude; die Rast dort hatte die Sicherheit der Straße (`6b452c27`).
- Der B1-Commit hatte die Replay-Datensätze der Langläufe nicht eingeordnet (`49fb38a6`).
- Der Sozialanteil von KNOWN PEOPLE wurde vor die Szenenangaben gepackt. Gegenüber .277 entfiel ACTIVE SCENE so in 14 Zügen; nach der Korrektur noch in einem Zug, durch das Kartenwachstum am Budgetrand (`e53cb3d5`).
- Ein halb belebter offener Platz wurde dem Erzähler als so belebt wie die Straßen beschrieben (`e53cb3d5`).

**Offene Entscheidungspunkte (§2.4):** Zeitpunkt und Gegenwert der Wachprüfung (Abweichung von W-b) und das neue Delta-Merkmal `unseen` für den Hinterhalt einer heranschleichenden Gruppe.

## 1. Commits

| Commit | Inhalt |
|---|---|
| `e5e6ac8e` | B1 Fachplan B Paket 1: Halt oder Unterwegs-Ereignis, kombinierte Dungeonreisen, offene Stadtorte, Wache und geschütztes Lager, Diagnose |
| `6b452c27` | B1-Nachtrag 1C: ein Gebäudewort am Ende eines zusammengesetzten Namens |
| `49fb38a6` | C-0 Fachplan C Stufe C-0: gemeinsame Geschichte, Kompaktkarte und Begleiterblock, Rollen- und Treffpunktschutz, Spieleransicht, Sozialanteil; Replay-Abnahmeliste aller zehn Läufe |
| `e53cb3d5` | Befunde der Abnahme: KNOWN PEOPLE hinter den Szenenabschnitten (T-01), ruhiger offener Platz (1C) |
| `208b9b1d` | Build 4.3.0-c.6.6.278: Version und Vertragsrevision (**Produkt .278**) |
| `d3887115` | Prüfwerkzeuge .278: `campaign278`, `tools/context_measure.mjs`, Test ENT-140, `travel271`-Fensterschluss (**Branch-Kopf**) |

**Versionen.**

| Stelle | Wert |
|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.278` |
| `NARRATOR_CONTRACT_REVISION` und Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.278` (Vertragstext sonst unverändert) |
| Extractor | `extract-5.28` |
| Delta-Vokabular | `delta-1.17` |

## 2. Umsetzung

### 2.1 B1 – Fachplan B Paket 1

| Punkt | Umsetzung | Belege |
|---|---|---|
| **1A Halt oder Unterwegs-Ereignis** (U1, ENT-57, GPT-B-01/02) | Ein offenes Reisefenster hält nur bei `danger` oder einem den Weg versperrenden Hindernis (`crossing`, `disruption`); `footing` und alle anderen Arten sind ein Unterwegs-Ereignis. Die Engine entscheidet das beim Autorisieren des GO (`pulseClaimLeg`), vor dem Rest des Weges. Halt: GO- und ROAD-Zeile sagen den Stopp, spätere Schritte der Nachricht werden abgelehnt (`road halted`, „NOT DONE“), eine Ankunft jenseits wird abgelehnt (`road_halt`), die erste genannte Stelle auf dem Weg wird der Haltepunkt, keine Ankunftskarte. Unterwegs-Ereignis: einmal „in passing“, Weiterreise in derselben Antwort; eine Person am Weg wird am Durchgangspunkt gebucht (`passPoint`), ein Abschied am Abreiseort bleibt dort, keine erfundene Ankunft. Altdatensätze ohne `halt` behalten das Verhalten von .181. | `b278_travel` 1–9, 13, 14 |
| **1B Kombinierte Dungeonreisen** (U2, ENT-58) | Der Überlandabschnitt zu einem Dungeon und zurück hat sein Fenster. Hinweg: Ein Halt kommt vor `livingGo`, Tor, Reservierung, Gebühr und Fallen. Rückweg: Fallen des eigenen Weges zuerst, dann das Fenster; ein Halt liegt draußen, nie im Dungeon. Im Dungeon bleibt DUNGEON AHEAD ohne Wurf; mit Feinden in der Szene wird nicht gewürfelt. | `b278_travel` 10–12; Replay `b17-rogue#217` |
| **1C Offene Stadtorte** (U7, ENT-63/129/133) | `townExposure`: Art → Tags (Gildenhalle, `open`) → gewährtes Quartier → Merkmal der Geschichte (`arrive.open`, delta-1.17) → Gebäudewort (auch am Namensende) vor Wort eines offenen Platzes → sonst unbestimmt. Offene Plätze haben Straßenrahmen und Straßensicherheit; ein unbestimmter Ort ist keine sichere Unterkunft. Zuschauer: belebter Platz wie die Straße, ruhiger halb, verlassener keine. Der Startwegrand trägt `open`. Rastreiter: „Auf einem offenen Platz …“, „Kein gesicherter Innenraum …“. | `b278_camp` 1C (4 Tests) |
| **1D Wache und geschütztes Lager** (U6, ENT-62/130/131, GPT-B-03) | Wächter: Begleiter mit Taktik Wache; Alaric nur, wenn er ausdrücklich wacht. Die Wache ändert weder Chance noch Art. Bei einer Gefahr, die die Rast unterbricht, legt die Engine vor der Geschichte die Wahrnehmungsprobe ab (`check.recorded`, `watch: true`); der Erzähler erfährt das Ergebnis. Eine neu heranschleichende Gruppe (`unseen`, delta-1.17) ist nur verborgen, wenn die Wache sie übersieht oder keine hält: Hinterhalt. Keine Mindestentfernung. Geschützt (`sheltered`): Schutzwörter im Ortsnamen, ein sichtbares Merkmal oder ein eigenes Zelt, das Alaric in seinen Worten aufschlägt. Ein Wetterhindernis unterbricht dort nicht; Boden und Gefahr weiter. Dach in der Wildnis bleibt `safe`. | `b278_camp` 1D (6 Tests) |
| **1E Diagnose** | `pulse.rolled` und `auth.pulse`: `halt`, `passing`, `cue`, `sheltered`, `watch`; `pulse.outcome`: `halt`, `stop`, `passing_point`, `arrived_after_passing`, `watch` (mit `unseen`, `ambush`). Nur Auswertung. | `b278_travel`, `b278_camp` |

### 2.2 C-0 – Fachplan C Stufe C-0

| Punkt | Umsetzung | Belege |
|---|---|---|
| **C0.1 Kartenhygiene** (C1-B, C10-B) | Keine Zeile „no established attitude“. Die Engine-Haltung erscheint nur ab +20/−20 als „ENGINE STANCE“ und steht nach dem Namenswissen, damit keine Kappung „knows him by name“ abschneidet (A13). Statt des letzten Kampfberichts: `shared with Alaric` und `last personal`. Kreaturtod und Kampfbericht nur mit Wörtern des Kampfes, nie über einen Namen allein. Kompaktkarte höchstens fünf Zeilen. | K-02, K-03; `npc_e3_compact`, `npc_e2b` |
| **C0.2 Gemeinsame Geschichte** (C4-B, ENT-138, GPT-C-01) | `fightRecord` im Kampfgedächtnis: `allies`, `foes`, `bosses` (nur Profil `boss`/`guardian`), `fates`, `near_death`, `pc_dead`. `reduceParty` leitet Partyspannen ab. `sharedHistory(state, id, {viewer})` projiziert Kennenlernen, Spannen, Kämpfe an seiner Seite mit Gefallenen und Geflohenen, Verträge (gearbeitet, Abgabe bezeugt, nur eigener Anteil), Wunden, Wendepunkte (Erinnerung ab 8), letzten persönlichen Moment. `historyText`: Karte ≤ 200, Kurzform ≤ 80, Spieleransicht ≤ 400 Zeichen; Tage statt Uhrzeiten; Kennenlernen auf der Karte nur ohne Partyspanne. | G-01–G-07, G-09, K-07 |
| **C0.3 Begleiterblock, Salienz, Kontext** (C7-A, ENT-137/140) | „COMPANIONS HERE“: je anwesendem Mitglied Mechanik; ohne eigene Karte Anker, Wendepunkt und Kurzgeschichte. Ersetzt Kopfzeile und Roster der Mitglieder. Abwesende bei Erwähnung oder Partywort: `AWAY — … waits at … (last seen …) · NOT PRESENT`. `salience` 4/3/2/1/0 für Gleichstand und Ankunftsrang. KNOWN PEOPLE mit Sozialanteil (§4.4). | K-01, K-06, ENT-140-Test, T-01, T-04 |
| **C0.4 Rolle und Treffpunkt** (C3-A, C5-B, ENT-144, GPT-C-03) | `roleReading`: Ein `occupation`-Fakt, der eine Erfahrung („has been caught under …“) oder Tätigkeit des Moments („carrying … to …“) ist, wird `experience` bzw. `doing`. Ein Berufswechsel („now works the ferry“) ersetzt die Rolle; die alte bleibt Historie. Keine Längenregel. `threadEvents`: Ein `request` behält Wortlaut und `recall_at`; eine Fassung ohne belegte Änderung wird `report` (`kind: update`); nur eine Änderung („instead“, „moved“, „no longer“ …) ersetzt sie. | K-04, K-05, K-08 |
| **C0.5 Spieleransicht** (ENT-147, GPT-C-06) | `#npc`: „Lived through together: …“; Personenkarte: Geschichte unter „Gemeinsam erlebt“ über den letzten Momenten. Alarics Sicht, ohne Wunden, Anker, Haltung oder Gedanken der Person. | G-08; `campaign278` |
| **Diagnose** (Fachplan C §9.1 0.10) | `diagnostics.social`: `allowance`, `used`, `entries`, `dropped`, gelieferte Felder je Karte (`cards`) und Begleiter (`companions`). Der Host speichert sie mit dem Narrationsstart im Antwortdatensatz (`narration.context`). | T-04; `campaign278` |

### 2.3 Befunde der eigenen Abnahme

| Befund | Ursache | Korrektur |
|---|---|---|
| Rast in „Maren's millhouse“ (Replay `b18-warrior#183/#189`) mit Straßensicherheit | `townExposure` las den Namen wortweise; „millhouse“ traf weder „mill“ noch „house“ | `building_endings` (house, hall, shop, room, smithy, works): Gebäudewort auch am Ende eines zusammengesetzten Namens (`6b452c27`) |
| `replay:check` nach B1 rot (Langläufe) | Der B1-Commit hatte nur die vier Schnellläufe eingeordnet | Alle zehn Läufe eingeordnet: 322 Datensätze, je Art geprüft mit entfernter Abweichung (`49fb38a6`) |
| ACTIVE SCENE gegenüber .277 in 14 Zügen entfallen (Messung, z. B. `b17-mage#177`), danach in einem | KNOWN PEOPLE wurde mit Priorität 0,6 vor den Szenenabschnitten der Priorität 1 gepackt | Priorität 1 wie bis .277, nach den Szenenabschnitten; Kontingent aus dem Platz nach Pflichtangaben, eigener Erinnerung und Szenenabschnitten (`e53cb3d5`); Test T-01 rot auf `49fb38a6` |
| Ruhiger offener Platz als „about as busy as the streets: crowded“ beschrieben | `settlementLife` unterschied nur belebt/verlassen | „quieter than the streets“ bei halber Zuschauerzahl (`e53cb3d5`) |
| Ältere Kampferinnerungen ohne Datensatz | Vor .278 gebuchte Kämpfe tragen kein `fight`-Feld | Keine Nachbuchung: Sie zählen nicht als „fights at his side“ (Kanon §0, keine Replaypflicht). Neue Kampagnen sind vollständig. |

### 2.4 Abweichungen und Entscheidungspunkte

1. **Wachprüfung vor der Geschichte statt in `world.js` (W-b).** Fachplan B §3.4 sieht die Prüfung beim ersten gemeldeten Neuankömmling vor, gegen dessen Verborgenheit. Umgesetzt ist:
   - Die Prüfung fällt beim Unterbrechen der Rast durch eine Gefahr, vor der Geschichte, mit dem Würfelstrom des Zuges.
   - Der Gegenwert ist fest: `rules.pulse.pause.watch.opposition = moderate`.
   - Die Wirkung ist dieselbe: Nur eine als `unseen` gemeldete Gruppe hängt davon ab. Chance und Art bleiben, es gibt keine Mindestentfernung und keine Eröffnungsaktion.

   **Vorteil:** Der Erzähler erfährt das Ergebnis vorab und kann widerspruchsfrei erzählen.

   **Nachteil:** Das Profil der Gruppe fließt nicht ein, und ein `check.recorded` entsteht auch, wenn niemand schleicht. Ob das so bleibt, entscheiden der GPT-Review und der Nutzer.
2. **`unseen` als neues Delta-Merkmal** (`person.new`, `creature.new`; delta-1.17). Bis .277 gab es im V4-Pfad keinen buchbaren Hinterhalt einer neu auftauchenden Gruppe gegen Alaric. Das Merkmal wirkt nur im Gefahrenfenster einer unterbrochenen Pause und ist über `rules.pulse.pause.watch.unseen_ambush` abschaltbar. Ob das Modell es sinnvoll setzt, ist natürlich zu beobachten (§6).
3. **`dungeon.established` vor dem Fenster.** Das explizite Ermitteln des ersten Abschnitts eines bekannten Dungeons bleibt vor dem Reisefenster. Es bucht nichts (keine Reservierung, kein Eintritt).
4. **`plan` im Thread-Erhalt** folgt erst mit C-2, wie in Fachplan C §9.1 0.8 vorgesehen; C-0 schützt `request`.

## 3. Rot/Grün

| Testdatei | Auf .277 (`27bd6846`) | Auf .278 |
|---|---|---|
| `tests/v4/b278_travel.test.js` (14) | 10 rot an ihrer Zusicherung; 4 Schutzfälle grün (ausdrücklicher Stopp, Haltepunkt an genannter Stelle, ein Fenster je Zug mit Swipe/Regenerate/Reload, DUNGEON AHEAD im Dungeon) | 14/14 |
| `tests/v4/b278_camp.test.js` (10) | Import scheitert (`shelterOf` fehlt). Verhaltensprobe: Wegrand, Markt `inside`/`safe`, keine Zuschauer am Markt, Überhang `exposed` mit Unterbrechung nach 72 min, keine Hinterhaltsmöglichkeit | 10/10 |
| `tests/v4/c278_npc.test.js` (17) | 17 rot (Fehlen des Kampfdatensatzes, des Begleiterblocks, der Geschichte, der Salienz; K-03, K-04, K-05, G-05, G-08 an ihrer Zusicherung) | 17/17 |
| T-01 (Sozialanteil verdrängt ACTIVE SCENE nicht) | rot auch auf `49fb38a6` | grün |

Fallbelege: K-01–K-08, G-01–G-09, X-03, T-01, T-04 und ENT-140 in `c278_npc`. Die User21-Kämpfe M25, M31 und M37 werden dafür über den Produktpfad (`prepareGenerationAsync`, ohne Modell) neu ausgespielt; der so entstehende Kampfdatensatz kommt in die archivierte Kampferinnerung. G-03 („the Boss Rat“) läuft über den Live-Kampf der vier Glaskäfer (`live_1022b`).

## 4. Durchgeführte Prüfungen

### 4.1 Node und Replay

- **Node-Suite:** 3913/3913 auf dem Branch-Kopf.
- **Replay (`npm run replay:check`):** zehn Läufe, 2235 Fälle gegen die Baseline .126, 1473 abweichend, alle mit ihrer genauen Ausgabe abgenommen, 0 offen. `tests/replay/accepted_r278.json` erbt `accepted_r277.json` und nennt 322 Datensätze. Jeder ist mit seinem Fingerprint, seiner Art und seinem Grund eingetragen und wurde mit entfernter Abweichung gegengeprüft:

  | Art | Anzahl | Inhalt |
  |---|---|---|
  | protocol | 127 | neue Diagnosefelder `halt`/`passing`/`cue` (B1 1E) |
  | protocol | 65 | neue nullbare Delta-Felder `arrive.open`/`unseen` im Echo einer abgelehnten Meldung |
  | protocol | 111 | Kampfdatensatz in der Kampferinnerung (C-0) |
  | semantic | 7 | offener Stadtort mit Straßenrahmen (1C) |
  | semantic | 7 | Unterwegs-Ereignis statt Halt (1A) |
  | semantic | 4 | Halt beim Autorisieren entschieden; spätere Schritte `road halted`; keine Abgabe am Gildentresen auf eine ausgeschlossene Ankunft hin |
  | semantic | 1 | eigenes Fenster auf dem Weg aus dem Dungeon (1B) |

  Kein Datensatz einer bestätigten Ankunft, des Würfels oder Ausgangs eines Kampfes, eines gezahlten Betrags, eines Auftragsstands oder eines Folds ändert sich.

### 4.2 Host (SillyTavern 1.19.1, isolierte Sandboxen, Mockprovider)

Isolierte Sandbox `/tmp/avereth-st-sandbox` (`npm run smoke:st:check`: bereit; `npm run smoke:st:isolated -- --mode …`), SillyTavern 1.19.1, Mockprovider, keine persönlichen Daten.

| Modus | Ergebnis | Stand |
|---|---|---|
| `campaign278` (neue Mock-Kampagne, §4.3) | 53/53 | `d3887115`, sauber |
| `campaign277` (Kampagne der .277-Abnahme als Regression) | 50/50 | Produkt `208b9b1d` |
| `people275` (Personenkarten) | 48/48 | Produkt `208b9b1d` |
| `ops273` (Aufträge, Brett, Rast, Inventar, Boden) | 75/75 | Produkt `208b9b1d` |
| `host_contract` (Hostvertrag über die Grundzüge) | 46/46 | Produkt `208b9b1d` |
| `travel271` (Wege & Ziele, getippte Reise, D9, `#go`) | 53/53 | Produkt `208b9b1d`, Wiederholung |
| `fix276` (Tasten, Doppelklicks, Zugkarte, Scrollen) | 68/68 | Produkt `208b9b1d`, Wiederholung |
| `standard` (alle Modulsmokes) | 393/398 | `d3887115`, sauber |

Die Läufe auf Produkt `208b9b1d` nutzten die Prüfwerkzeuge im Stand von `d3887115`; der `travel271`-Fensterschluss betrifft nur `travel271`.

**Erstläufe mit Wiederholung:**
- `travel271` erster Lauf 52/53 (`arrivedHall`). Seit B1 (1B) hat der Weg aus den Katakomben zur Gildenhalle (User20 M49) sein eigenes Reisefenster. Dessen Wurf (4,96 bei 11 %) öffnet eine Gefahr, also einen Halt vor der Halle; das ist das beauftragte Verhalten. Der Smoke prüft den Weg hinaus, D9 und die getippte Reise. Darum schließt er dieses eine Fenster, wie die Node-Tests (`r276_turncard`, `r276_engine`); das Fenster selbst prüft `b278_travel`.
- `fix276` erster Lauf 67/68 (`scrolledUpKeepsPlace`). Das Hochscrollen griff nicht: 0 px vom Ende schon vor der Prüfung, also war die Vorbedingung nicht hergestellt, ein Zeitfehler des Werkzeugs. Die Wiederholung bestand 68/68.

**`standard` 393/398:** genau die fünf seit .267 veralteten Prüfungen `npc169_metAsked`, `npc169_metNarratorArrivalCards`, `npc169_leftNotEntered`, `npc169_stoodLeftNotEntered` und `npc172_arrivalCard`. Sie prüfen die Fassung der Ankunftskarten vor .267 und scheitern auf jedem Build gleich, wie bei .276 und .277. Die PULSE-Module `pulse162`, `pulse164` und `pulse167` bestehen darin.

### 4.3 Neue Mock-Kampagne auf .278 (`campaign278`)

`tools/st_live/campaign278_smoke.mjs` (`npm run smoke:st:isolated -- --mode campaign278`), 53/53. Eine neue Kampagne, gespielt wie ein Spieler sie spielt:

| Abschnitt | Prüfungen |
|---|---|
| Start am Wegrand vor Alderwatch | Rastreiter: „Auf einem offenen Platz …“; Rast mit `safety: street`, `frame: street`; drei Modellaufrufe (plan, narrator, extract) |
| Gilde | Halle, Registrierung, Brett, Dungeonvertrag |
| Begleiterin Hild | Einladung über `#party` (angenommen), persönlicher Moment der beiden (Narbe) |
| Reise zu den Old Crown Catacombs | Unterwegs-Ereignis `trace`: „in passing“, Ankunft in derselben Antwort mit Hild; drei Modellaufrufe |
| Dungeon | Eintritt über „Eintreten“ mit Hild; zurück zur Kapelle |
| Rückweg zur Gildenhalle | Halt durch blockierendes Hindernis (`crossing`): GO mit `halt: road`, Schritt 2 „NOT DONE“ (`road halted`), nicht an der Halle; danach weiter zur Halle |
| Erzählerkarte | Hild: `shared with Alaric: in his party since D1`, `last personal: … scar on her jaw` aus ihrer Sicht („the stranger“, sie kennt seinen Namen nicht) |
| Diagnose | Antwortdatensatz enthält `narration.context.social` mit Hilds gelieferten Feldern |
| `#npc Hild`, Personenkarte | „Lived through together: met D1 at Adventurers' Guild hall; in his party since D1“, keine Haltung, keine Wunde |
| Speichern, Neuladen, Fortsetzung, Revision | gleicher Zustand nach Neuladen; Fortsetzung; Swipe erzeugt eine neue Fassung nur mit narrator/extract, zurück ergibt denselben Zustand; erneutes Neuladen gleich |

Genutzte Modellzwecke der ganzen Kampagne: plan, narrator, extract, board, party_decision – keine neuen.

### 4.4 Prompt- und Kontextmessung (T-01–T-04)

`tools/context_measure.mjs` baut den Engine-Block des Erzählers (`turnBlock`, Produktbudget 1400) für dieselben gefalteten Zustände mit zwei Ständen. Gemessen wurden 1070 Spielerzüge: alle zehn Replay-Läufe und der archivierte User21-Chat. Fehler: 0.

| Vergleich | Züge | Mittel | Median | P90 | Min | Max |
|---|---|---|---|---|---|---|
| .277 → B1 (`6b452c27`) | 1070 | +0,7 | 0 | 0 | −113 | +153 |
| B1 → .278 (C-0 und Abnahmekorrekturen) | 1070 | +0,9 | 0 | +10 | −263 | +165 |
| .277 → .278 gesamt | 1070 | +1,5 | 0 | +11 | −263 | +165 |

| Situation (.277 → .278) | Züge | Mittel .277 | Mittel .278 | Δ Mittel | Δ Median |
|---|---|---|---|---|---|
| Kampf | 101 | 1537 | 1535 | −2,1 | 0 |
| persönliches Gespräch (Person beim Namen angesprochen) | 46 | 1624 | 1631 | +7,8 | +9 |
| Begleiter anwesend | 11 | 1947 | 1964 | +17,2 | +34 |
| übrige | 912 | 1560 | 1562 | +1,4 | 0 |

- **T-01, Verdrängung:** Keine Pflichtangabe (Priorität 0: Kopf, WHERE, PC, RESOLVED, REPORT) fällt je weg. Neu entfallen gegenüber .277:
  - abgerufene Texte: `lore` 14, `relevant` 6, `named` 1;
  - Szenenabschnitte in 7 von 1070 Zügen: `settlement` 3, `dungeon` 2, `present` 1, `party` 1.

  Die Szenenabschnitte entfallen am Budgetrand (etwa 1394 bzw. 1398 von 1400 Tokens), aus drei Gründen:
  - Die Kompaktkarte hat jetzt fünf statt vier Zeilen (+7 bis +11 Tokens).
  - Der Begleiterblock ist mit den Kurzgeschichten etwas größer (User21 M43, M53).
  - Der Settlement-Abschnitt wächst am offenen Wegrand selbst (B1 1C, Straßenleben statt Innenraumzeile) und passt dann nicht mehr. `present` entfiel bereits auf .277 in 185 Zügen. KNOWN PEOPLE verdrängt seit `e53cb3d5` keinen Szenenabschnitt mehr.
- **Sozialanteil:**
  - im Kampf 0;
  - beim Produktbudget meist ohne Restplatz: Median des Kontingents 0, weil die Pflichtangaben den Block füllen;
  - in 100 Zügen mit Einträgen, höchstens 179 Tokens;
  - Orientierung 180/13 %, im Gespräch das Anderthalbfache (Test T-04 bei großem Budget: 180 bzw. 270).
- **T-02, Extractor:** Systemprompt +133 Tokens durch B1 (`arrive.open`, `unseen`) und +40 Tokens durch C-0 (Rollensatz beim `fact`; ≤ +80 eingehalten).
- **T-03, Modellaufrufe:** 0 zusätzliche.
  - Die Aufrufzwecke im Code sind auf .277 und .278 identisch, und der Produktdiff fügt keine Aufrufstelle hinzu.
  - Im Replay hätte jede zusätzliche Anfrage einen Fehler `REPLAY_UNSCRIPTED` erzeugt; es gab keinen.
  - In `campaign278` haben die geprüften erzählten Züge (Rast, Reise) genau plan, narrator und extract; die Revision nur narrator und extract.
- **T-04, Diagnose:** `diagnostics.social` je Zug im Engine-Block und im Antwortdatensatz des Hosts (§4.3).

## 5. Geänderte und neue Tests (Übersicht)

**Neu:**
- `tests/v4/b278_travel` (14), `b278_camp` (10), `c278_npc` (17)
- Replay-Liste `tests/replay/accepted_r278.json` (322 Datensätze) und ihr Test in `tests/replay/replay.test.js`

**Angepasst, jeweils mit Begründung am Test:**

| Bereich | Tests |
|---|---|
| B1 1A/1B (Halt nur bei Gefahr/Hindernis; Fenster auf dem Dungeonweg) | fix181, travel_time220, pulse_c C4, patch5, fix150, ui1_travel, ui1_scenarios Fall 14, r276_engine, r276_turncard |
| delta-1.17, extract-5.28 | fixes_4_1_5, fix183_e3_v1, fix144_finance |
| C-0 Karte | npc_e3_compact (Rückprojektion der Karte auf .277 für die E3-Vergleiche), npc_e2b B1/B3 (fünf Zeilen, `last personal`) |
| C-0 Kampfdatensatz | testrun_v11 live H (das neue Feld `fight` wird geprüft, der Rest bleibt der Lauf) |
| Replay | R2-05/R2-06: von .278 neu abgenommene Datensätze nennen die .277-Abnahme als `previous` |

**Prüfwerkzeuge:** `campaign278` neu, `tools/context_measure.mjs` neu; `run_c.mjs` und `isolated.mjs` um den Modus ergänzt.

Kein Test wurde abgeschwächt oder ohne sachlichen Grund umgestellt.

## 6. Beobachtungspunkte und Grenzen

1. **Extractor-Merkmale, nicht natürlich erprobt.** Offline sind sie mit gezielten Antworten belegt, nicht mit einem Modell:
   - `arrive.open` für einen neuen offenen Ort;
   - `unseen` für eine heranschleichende Gruppe;
   - eine Person am Weg als Durchgangspunkt;
   - die Rollenregel beim `fact`.
2. **Halt und Unterwegs-Ereignis im natürlichen Spiel:**
   - Erzählt das Modell ein Unterwegs-Ereignis wirklich nur im Vorbeigehen und reist weiter?
   - Nennt es beim Halt eine Stelle auf dem Weg?
   - Wirkt die Häufigkeit gleich (Chance und Arten unverändert)?
3. **Wache:** Zeitpunkt und Gegenwert (§2.4). Eine Wache durch Alaric bucht keine Erholung für ihn. Ob Begleiter während seiner Wache ruhen, folgt der bestehenden Begleiterlogik (nur `rest`/`sleep`).
4. **Sozialanteil beim Produktbudget 1400:** Das Kontingent bleibt meist leer, weil die Pflichtangaben den Block füllen. Ob KNOWN PEOPLE dadurch zu selten erscheint, zeigt erst ein natürlicher Lauf. Das Budget ist eine Nutzereinstellung.
5. **Ältere Kampagnen:** Kämpfe vor .278 haben keinen Datensatz und erscheinen nicht in der Geschichte. Für neue Kampagnen ist das ohne Belang (Kanon §0).
6. **User22 (.277):** Der natürliche Zwischenstand und der [GPT-Erstreview R1–R9](../testrun_10b/user-20261130-195255-277/REVIEW.md) gingen während dieser Abnahme auf main ein. .278 korrigiert keinen dieser Punkte vorsorglich (nicht beauftragt).
   - B1 lässt Chance und Arten von PULSE unverändert (R9).
   - Der C-0-Thread-Erhalt betrifft nur die Aktualisierung eines `request`, nicht die Sprecherprüfung von R7.
   - Namensquellen (R2), Partyverhandlung (R3) und Kampflinie (R5) berührt .278 nicht.
   - Eine Prüfung von .278 an den User22-Originalen ist nicht Teil dieser Abnahme.
7. **Die Mock-Kampagne prüft Abläufe, nicht Modellverhalten.** Nicht geprüft sind die Wirkung mit echtem Modell, auf Touchgeräten und bei sehr langen Chats.

## 7. Installation für eine spätere neue Kampagne auf .278

Erst nach GPT-Diffreview und ausdrücklicher Freigabe. Die laufende User22-Kampagne auf .277 bleibt davon unberührt, denn eine .277-Kampagne wird auf .278 nicht fortgesetzt (Kanon §0).

Gegenüber .277 werden **zwei Dinge ersetzt**: der Extensionordner und die Description der Avereth-Karte. Alles andere bleibt.

1. **Sicherung.**
   - Den Ordner `avereth-engine` der bisherigen Installation kopieren.
   - Die Kampagnenchats in SillyTavern exportieren.
   - Die **Description** der Avereth-Charakterkarte sichern.
2. **SillyTavern 1.19.1.** Unverändert.
3. **Extensionordner vollständig ersetzen.**
   - Den Ordner `avereth-engine` durch `avereth-engine/` aus `experiment/211-openrouter-helper-single-runner`, Stand [d3887115](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d388711556aa7ce94132b63447076d71ec839c53), ersetzen. Das Produkt ist identisch mit `208b9b1d`.
   - Nicht darüberkopieren, damit keine alten Dateien bleiben.
   - Geändert sind gegenüber .277:
     - `manifest.json`, `package.json`;
     - `content/deltas.json`, `content/rules.json`, `content/narrator/Avereth_Narrator_Contract_v4.txt` (nur die Revisionszeile);
     - `src/commands.js`, `src/context.js`, `src/engine.js`, `src/knowledge.js`, `src/party.js`, `src/threads.js`, `src/util.js`;
     - `src/ui/model/people.js`, `src/ui/model/rest.js`, `src/ui/view/hub.js`;
     - `src/v4/commands.js`, `src/v4/domain.js`, `src/v4/extract.js`, `src/v4/movement.js`, `src/v4/party_actions.js`, `src/v4/pulse.js`, `src/v4/settlement.js`, `src/v4/world.js`.
   - `index.js`, `style.css`, `regex/`, Lorebook und Presets sind unverändert.
4. **Charakterkarte, Feld Description.**
   - Durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Die Revisionszeile lautet `Contract revision: 4.3.0-c.6.6.278`.
   - Der Vertragstext ist sonst unverändert. Die Engine prüft die Revisionszeile; ohne Ersatz meldet die Statuszeile einen veralteten Vertrag.
5. **Nicht ändern:** Preset, Lorebook (World Info „Avereth World Lore v0.14“), Regex, alle übrigen Kartenfelder, Hintergrundbilder.
6. **SillyTavern neu laden.** Die Statuszeile der Erweiterung zeigt `Avereth Engine 4.3.0-c.6.6.278 … narrator contract: current`.
7. **Neue Kampagne.** Die Avereth-Karte öffnen und über das Chatmenü einen **neuen Chat** beginnen; Klasse und Fähigkeiten wie gewohnt.
8. **Einstellungen:** keine neuen.
9. **Was im Spiel anders ist als in .277:**
   - **Reise:** Nur eine Gefahr oder ein versperrtes Hindernis hält an; dann geschehen spätere Schritte derselben Nachricht nicht. Begegnungen, Spuren und Seltsames werden unterwegs bemerkt, die Reise geht weiter. Auch der Weg zu einem Dungeon und zurück kann so unterbrochen werden.
   - **Rast:** Offene Stadtorte (Wegrand, Markt, Tor) sind keine sichere Unterkunft; der Rastreiter sagt das. Ein Begleiter mit Taktik Wache oder Alaric, wenn er ausdrücklich wacht, kann einen Hinterhalt verhindern. Ein tatsächlicher Wetterschutz lässt Unwetter draußen.
   - **Personen:**
     - Karten und `#npc` zeigen, was Alaric und die Person gemeinsam erlebt haben: Zeit in der Party, Kämpfe an seiner Seite, gemeinsame Aufträge.
     - Begleiter stehen als eigener Block im Kontext.
     - Rollen bleiben stabil, wenn nur eine Tätigkeit oder Erfahrung erzählt wird.
     - Ein vereinbarter Treffpunkt bleibt, wenn später nur darüber geredet wird.

**Zurück:** Den gesicherten Extensionordner und die gesicherte Description zurücksetzen, SillyTavern neu laden. Eine auf .278 begonnene Kampagne muss auf .277 nicht funktionieren.

## 8. Empfehlung

**Technisch GO für den unabhängigen GPT-Diffreview.** Danach entscheidet der Nutzer über die beiden Punkte aus §2.4 und über den Zeitpunkt eines natürlichen Tests (nach User22).

- B1 und C-0 sind umgesetzt; jede neue Prüfung ist auf .277 rot und auf .278 grün.
- Die Node-Suite ist vollständig grün. Der Replay ist vollständig eingeordnet. Die gezielten Hostläufe bestehen.
- Eine neu begonnene .278-Kampagne läuft durch alle beauftragten Abschnitte, speichert, lädt, läuft weiter und übersteht eine Revision.
- Keine zusätzlichen Modellaufrufe; keine verdrängte Pflichtangabe.

Die endgültige Spielfreigabe erteilt der Nutzer.
