# User26 – Claude-Gegenreview, Ursachenanalyse und Korrekturplan (07.12.2026)

**Auftrag:** Originalarchivierung, unabhängiger Gegenreview des [GPT-Reviews](REVIEW.md), Ursachenanalyse U26-01/U26-02 und Korrekturplanung. **Keine Produktimplementierung, keine Kanonänderung, keine Spielfreigabe.**

**Grundlage:**
- Untersucht wurden alle vier Originale in [`originals/`](originals/), [01](../../01_ARBEITSWEISE_GPT_CODEX.md), der [Kanon](../../02_DESIGN_KANON.md), [ENT-351/ENT-400–405 und QUEST-06](../../ideenregister/REGISTER.md#quest-06), die [.286-Abnahme](../../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) und die [OPT-Untersuchung](../../recherche/AVERETH_OPT_REISEKONTINUITAET.md).
- Alle Proben liefen lokal auf einem unveränderten Arbeitsstand von [`bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f) (Engine 4.3.0-c.6.6.286). Sie nutzten die Originaldaten dieses Runs und spielten die Modellantworten wörtlich aus dem ST-Log ab.
- Es gab keinen Modellaufruf, keine kostenpflichtige Serie und keinen neuen Remote-Branch.
- Die zwei Probeänderungen in §10 waren nur lokal eingespielt, wurden gemessen und danach wieder entfernt; der Arbeitsstand ist wieder `bcfd7a58`.
- Gespielt wurde mit Lorebook v0.14. Der Lorebook-Kandidat v0.15 (`d847e975`) ist nicht der getestete Stand und für keinen Befund ursächlich.

## 0. Ergebnis in Kürze

- **Archiv:** vollständig; alle vier Prüfsummen bestätigt; eine offengelegte Redaktion (§1).
- **U26-01 bestätigt.**
  - Das Gildenbrett entsteht erst beim Lesen. Der Erzähler erhält bei der Ankunft nur „No official listings established.“ und kann daher „noch nicht veröffentlicht“ nicht von „leer“ unterscheiden.
  - Die geforderte Trennung von Weltbestand, Veröffentlichung und Spielerwissen (ENT-351) ist im Code **bereits vorhanden**. Es fehlen nur ein Auslöser bei der Ankunft, eine Buchungsstelle außerhalb des Lesens und ein ehrlicher Kontextzustand (§3).
- **Der zweite Generatoraufruf (88 s) war unnötig.**
  - Die erste Antwort wurde nur wegen des redundanten Feldes `habitat.where` verworfen. Ohne dieses Feld liefert dieselbe Antwort in einem Aufruf dieselben fünf Aufträge.
  - Bei User24 war die Ursache dieselbe (`where`, `species_id`).
  - In drei der vier letzten persönlichen Runs brauchte das erste Brett zwei Aufrufe (§3.4).
- **U26-02 bestätigt, Ursache korrigiert.**
  - Kein Fehler von X, sondern eine Unstimmigkeit in den Verträgen der Engine. X benennt nach seinen eigenen Regeln den umgebenden Habitat als Szene. Die Engine verlangt dagegen exakte Ortsgleichheit, obwohl sie seit .286 für bekannte Personen einen umgebenden Ort bereits als „hier“ gelten lässt (`nearHere`).
  - Die erste Ankunft in M18 gelang nur durch die Reparaturrunde des GO-Validators. Erst diese Runde legte die feinere Unterstelle an, an der M24 dann scheiterte (§4).
- **Neu (U26-03):**
  - Der Folgezug stößt im Original auf `SEARCHED ALREADY … found what there was to find`.
  - Auch nach einer Szenenkorrektur sperrt die Suchsignatur jede weitere gleichlautende Jagdsuche am selben Ort. Für Zählaufträge (hier drei Schlangen) blockiert das (§4.4).
- **Empfehlung:** vier kleine, allgemeine Änderungen (B1, B2, S1, S2). Keine neue Bewegungsautorität, kein zusätzlicher Modellaufruf, keine Wortliste, kein Ortssonderfall.
- **Lokale Probe S1:**
  - Das Original M24 wird spielbar: Die Schlange steht im HUD und ist im Folgezug angreifbar.
  - Szene in Gildenhalle, Siedlung oder Dungeon wird weiterhin abgelehnt; eine entfernte Sichtung bleibt unverändert; niemand wird bewegt.
  - Die 18 szenenbezogenen Testdateien laufen grün (389/389).
  - Replay: Batch 2235 Fälle und Modern 298 Fälle, jeweils **0 Abweichungen** (§9).

## 1. Archivstatus und geprüfte Originale

| Datei | Bytes | SHA-256 (Anfang) | Prüfung |
|---|---:|---|---|
| [chat.jsonl](originals/chat.jsonl) | 293 565 | `f1479c7068d6a4d5` | Upload byteidentisch, Manifest bestätigt |
| [events.json](originals/events.json) | 112 537 | `347522418ec320af` | Upload byteidentisch, Manifest bestätigt |
| [st_log_01.txt](originals/st_log_01.txt) | 2 215 016 | `b8205b7f5f9986fa` | Upload in UTF-8/LF; einzige Änderung: Windows-Benutzername in Zeile 1 durch `[REDACTED]` ersetzt. Die Redaktion ist reproduzierbar und ergibt exakt die Manifest-Prüfsumme. |
| [feedback.txt](originals/feedback.txt) | 174 | `8074bb995ba8dd32` | Upload byteidentisch, Manifest bestätigt |

- **Feedback wörtlich:** „Immer noch nicht die Questerstellung beim betreten der Gilde eingeführt was wieder zu falschen narrations führt das keine quests da sind und schon alle gemacht wurden heute“.
- **Umfang:** 25 Nachrichten (M0–M24), 23 aktive Records mit 162 Events. Der Eventexport stimmt mit den Chatrecords überein.
- **ST-Log:**
  - 34 Requests und 34 Responses, ohne `eval` geparst, mit cp850-Korrektur der Umlaute.
  - Zuordnung: P/N/X je Spielzug, zwei Brettgeneratoraufrufe (M11) und eine X-Reparaturrunde (M18).
  - Hinzu kommen nicht aktive Varianten aus M8: Darin wurde „pay and finish the registration“ vom Planner als Zahlung von 200 cp statt 20 cp gelesen, es folgte eine Reparaturrunde, nichts wurde gebucht, und der Nutzer hat die Eingabe danach editiert (§8.4).
- Keine weiteren personenbezogenen Daten gefunden. Keine doppelte Erfassung.

## 2. Abgleich mit dem GPT-Review

| Punkt | GPT | Claude | Ergebnis |
|---|---|---|---|
| Umfang, Zählung, 34/34 Requests | wie §1 | nachgezählt | bestätigt |
| U26-01: Verlauf M5/M6, M10, M11, M12 | falsch leeres Brett, später erfundener Gehilfe, Katalog vorgelesen | an Prompt, Reasoning, Prosa und Events nachvollzogen; zusätzlich erzählt M10 einen erfundenen Aushang („A faded notice about wolf bounties two towns over“) | bestätigt, ergänzt |
| U26-01: Ursache im Code | `boardFor` nur beim Lesen; Kontextzeile mehrdeutig | bestätigt. Der Bestandspfad (Buchen ohne `board.shown`, `q.shown`, `unread`, Orte `unknown`) besteht schon; deshalb ist die Lösung klein | bestätigt, ergänzt |
| U26-01: Latenz | 79,5 + 88,0 s; frühere Erzeugung verlagert nur die Wartezeit | bestätigt; **der zweite Aufruf war vermeidbar** (Schemastrenge bei einem redundanten Feld), dieselbe Ursache bei User24 | ergänzt |
| U26-02: Verlauf, Ablehnung, Korrektur, Panel | wie beschrieben | lokal **byteidentisch reproduziert** (bis auf ms) | bestätigt |
| U26-02: „X verwendet den Habitat-Elternort … unvollständige Orts-/Szenenrealisierung“ | Fehler auf Seiten von X | X folgte seinem Vertrag. Die Engine ist strenger als alle Regeln, die X erhält, und strenger als ihre eigene `nearHere`-Regel | **korrigiert** |
| M18 „kein Fehler der ersten Ankunft“ | korrekt | sichtbar korrekt, aber auch dort fehlte das `arrive`. Gerettet hat den Zug nur der GO-Validator mit einer Reparaturrunde (X 51,7 s), und diese Runde legte die Unterstelle an, die M24 auslöste | präzisiert |
| Keine pauschale Gleichsetzung von Eltern- und Kindorten | Warnung | geteilt. S1 gilt nur nach oben, nur auf offenem Grund und nie für Siedlung, Region, Reich oder wahren Dungeon; es entspricht der vorhandenen `nearHere`-Beziehung | übernommen |
| Folgezug | nicht geprüft | `SEARCHED ALREADY` im Original; latente Sperre für Zählaufträge | **neu (U26-03)** |
| Weitere Befunde M8, M12, M20, M22; Rejections | Beobachtungen | bestätigt. Ergänzt: Planner-Zahlung 200 cp in einer nicht aktiven M8-Variante, ID `mon.monditch_serpent_2`, Rauschen durch abgelehnte `thread.change` im Panel | ergänzt |
| Kein weiterer persönlicher Test auf .286 | Empfehlung | geteilt | bestätigt |

## 3. U26-01 – Gildenbrett vor dem Lesen falsch leer

### 3.1 Verlauf (bestätigt)

- **M5 → M6:** HUD-Reise zur Gildenhalle, Ankunft korrekt.
  - Im N-Prompt steht unter `OFFICIAL GUILD OFFERS` nur „No official listings established.“
  - Das Reasoning erwägt „board empty or not shown“.
  - Die Prosa: „A notice board stood along one wall, mostly bare.“
- **M10:** „The board was near bare. … First week of the month, the bigger crews clear off what's posted.“ Dazu ein erfundener alter Aushang. Genau das meint das Feedback mit „schon alle gemacht“.
- **M11:** Brett lesen. Erst jetzt entstehen 5 `quest.created`, `board.refreshed` und `board.shown`.
- **M12:**
  - Die Prosa erklärt die Lücke mit „a clerk's assistant must have come through“.
  - Sie gibt den vollständigen Katalog wieder, obwohl die READS-Zeile das untersagt. Das ist ein Erzählverstoß, unabhängig von der Ursache.

### 3.2 Ursache

1. **Kein Bestand bei der Ankunft.**
   - [`boardFor`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/runtime.js#L751) liefert nur bei `board.read` oder bei einer impliziten Leseanfrage ([`implicitBoardRead`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/runtime.js#L737)) einen Bedarf.
   - Gebucht wird das Brett nur im [`board.read`-Handler](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/commands.js#L2299).
2. **Ein Kontextsatz für drei Zustände.** [context.js L1107–1124](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/context.js#L1107) zeigt nur gelesene oder aktive Aufträge. Eine leere Liste kann „noch nicht erzeugt“, „erzeugt, aber ungelesen“ oder „wirklich leer“ bedeuten. Der Erzähler füllt diese Lücke plausibel, aber falsch.
3. **Folge:** Sobald das Brett beim Lesen erscheint, muss der Erzähler einen Widerspruch zur eigenen früheren Prosa erklären (M12).

### 3.3 Was im Code bereits vorhanden ist

ENT-351 (R1, .281) ist schon so gebaut, dass ein vorab veröffentlichtes Brett ohne neue Mechanik funktioniert:

- [`bookBoard`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/guild.js#L1750) bucht nur Weltbestand: `quest.created` und `board.refreshed`. Neue Jagdorte entstehen mit `known: 'unknown'`. Es gibt **kein** `board.shown`.
- Spielerwissen entsteht erst durch `board.shown` (Fold setzt `q.shown`, [domain.js L478](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/domain.js#L478)) und `boardPlaceEvents`.
- Der Lesepfad zeigt einen am selben Tag schon veröffentlichten Bestand ohne Neugenerierung: `boardFor` liefert `null`, sobald `board.day >= today`. Ungelesene Aushänge (`unread`) gelten beim ersten Lesen als neu.
- Beim Lesen eines neuen Tages werden die nicht genommenen Aushänge des Vortags zurückgezogen (`listingsGone … 'expired'`) und das neue Brett gebucht.
- Ein fehlgeschlagener Generator bucht nichts (`board.failed` dient nur der Prüfspur). Beim Lesen wird ehrlich „BOARD RESULT UNCONFIRMED … not an empty board“ gemeldet, und ein erneutes Lesen versucht es noch einmal.

### 3.4 Wartezeit: Der zweite Generatoraufruf war unnötig

- **Messung M11:** P 3,3 s · Brett 79,5 s + 88,0 s (GLM-5.3-Flash, reasoning low, 1541 bzw. 1476 Ausgabetokens, etwa 19 Tokens/s) · N 22,3 s · X 6,2 s.
- **Ursache des zweiten Aufrufs:**
  - Die erste Antwort lieferte bei drei Jagden zusätzlich `habitat.where` (identisch mit `DEFEAT.where`).
  - Der Prompt sagt „no duplicate place field in habitat“. Das Schema `habitat` ist strikt (`additionalProperties: false`, [guild.js L932](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/guild.js#L932)) und verwarf deshalb die ganze Antwort („unexpected property "where"“).
  - Die Engine liest den Jagdort ohnehin aus `DEFEAT.where`, nie aus `habitat`.
- **Deterministische Gegenprobe:**
  - Zustand vor M11, gleicher Bedarf, die erste Originalantwort ohne `habitat.where` → **1 Aufruf, 5 gültige Aufträge**.
  - Titel identisch mit den tatsächlich gebuchten: Thin the Ditch Serpents by the Verge · Boar Trouble at the Millpond Coppice · Clear Mossback Warrens, Level 1 · Cull one wolf at old quarry track east of Ashbridge · The Charter Surveyor's Brass Seal.
  - Ersparnis: **88 s** in diesem Run.
- **Wiederkehrend:**

| Run | Brettdauer | Aufrufe | Grund des zweiten Aufrufs |
|---|---:|---:|---|
| User23 | 112,8 s | 2 | Einführungsjagd ungültig, nur 3 von 5 gültig |
| User24 | 162,1 s | 2 | `habitat`: „unexpected property species_id / where“ |
| User25 | 87,7 s | 1 | – |
| User26 | 167,5 s | 2 | `habitat`: „unexpected property where“ |

- **Ausgabeumfang:**
  - Bei Zähljagden und Ebenenräumungen überschreibt die Engine `task` und `desired_end_state` selbst (`bookBoard`: `count_rule`, `cullTask`).
  - In M11 waren das rund 21 % der JSON-Ausgabe. Ein schlankeres Ausgabeschema würde jede Brettgenerierung verkürzen; das ist eine Beobachtung, erst messen.
- **Vorverlegung:** Wie GPT feststellt, verschiebt sie die Wartezeit nur in den Ankunftszug. Zusammen mit B2 wird daraus im User26-Fall ein Aufruf von ~80 s im Ankunftszug statt ~167 s beim Lesen.

### 3.5 Lösung QUEST-06 (B1)

**Grundsatz:** Die Gilde veröffentlicht ihr Tagesbrett unabhängig von Alaric. Der Erzähler kennt bei der Ankunft dessen **Existenz und Umfang**, nicht den Inhalt. Wissen entsteht weiterhin erst durch Lesen.

1. **Auslöser** (`boardFor`, ein zusätzlicher Fall):
   - Ein GO dieses Zuges führt zu einer Gildenhalle (`hallOf(state, go.to)`, egal ob HUD-Reise oder Freitext), und für (Filiale, Rang, heute) gibt es noch kein Brett.
   - Rang: wie bisher die Mitgliedschaft, sonst Novice.
   - Sonst nichts: kein Auslöser bei jedem Gildenzug und keiner nur durch Anwesenheit in der Halle. Lesen bleibt der zweite Auslöser wie heute.
2. **Buchung als Bestand:**
   - Rückzug der Vortagsaushänge und `bookBoard` werden aus dem `board.read`-Handler in eine gemeinsame Funktion verschoben.
   - Das Lesen ruft sie wie bisher auf. Am Ende der Befehlsfolge wird sie aufgerufen, wenn ein vorbereitetes Brett noch nicht gebucht ist.
   - Kein `board.shown`, keine `boardPlaceEvents`, keine Annahme. Erreicht die Antwort die Halle nicht, bleibt das Brett trotzdem veröffentlicht. Es ist Weltbestand, also kein Wissen und kein Widerspruch.
3. **Drei ehrliche Kontextzustände** (context.js, für die Halle, in der Alaric ist oder zu der der autorisierte GO dieses Zuges führt):

   | Zustand | Kontext für N |
   |---|---|
   | veröffentlicht, ungelesen | „Today's \<Rang\> board here carries \<n\> posted notices. Alaric has not read them; their content is unknown to him until an engine READS line shows them. Do not describe the board as empty, thin or picked over; name or invent no contract.“ |
   | nicht bestätigt (kein Bestand heute oder Generatorfehler) | „Today's board is not confirmed by the engine. Do not describe it as empty, thin, cleared or closed; invent nothing; he can read it.“ |
   | heute gelesen, nichts mehr gelistet | „No further listings on today's board.“ |

   Der vorhandene Regelsatz („With no listings invite a board reading; invent none“) bleibt.
4. **Fehler:** Bei einem Generatorfehler wird nichts gebucht, der Kontext steht auf „nicht bestätigt“. Das Lesen versucht es wie heute erneut. Kein automatischer Wiederholversuch in jedem Gildenzug.
5. **Tageswechsel:**
   - An einem neuen Tag erzeugen Ankunft oder Lesen ein neues Brett. Die gemeinsame Funktion zieht nicht genommene Vortagsaushänge zurück, wie es heute nur das Lesen tut. Angenommene Aufträge bleiben unberührt.
   - Sonderfall Reise über Mitternacht: Das Brett trägt den Abreisetag. Beim Lesen am neuen Tag wird es regulär ersetzt; das ist kein Fehler.
6. **Registrierung und Rang:** Novice vor und nach der Registrierung ergibt denselben Schlüssel, also keine Neugenerierung. Ein Rangaufstieg erzeugt einen neuen Schlüssel und damit ein neues Brett beim nächsten Lesen oder bei der nächsten Ankunft.
7. **Revision und Reload:**
   - Das Brett liegt im Record des Spielerzugs. Swipe oder Neugenerierung der Erzählung verwendet den Record wieder, ohne neue Generierung.
   - Reload faltet deterministisch.
   - Bei Edit der Ankunftsnachricht wird heute (wie beim Lesen) neu generiert. Siehe dazu V2 in §8.2.

### 3.6 Bewusst nicht Teil von B1

Kein automatisches Lesen, keine automatische Annahme, keine Offenlegung von Jagdorten, keine Neugestaltung der Questfamilien, keine Vorabgenerierung für Hallen, zu denen kein GO führt.

## 4. U26-02 – erfolgreiche Suche, erzählter Fund, keine Kreatur

### 4.1 Verlauf

- **M17/M18:**
  - Freitext „i continue walking along the road looking for the serpents“; der Planner liest daraus `go {scene}` mit `mark thread.t8.1`.
  - Die erste X-Antwort enthält `expected.arrived: true` und `creature.new` ohne Szene, aber **ohne `arrive`**.
  - Der GO-Validator erzwingt eine Reparaturrunde. Die zweite X-Antwort meldet `arrive {new: "culvert where the ditch deepens", parent: loc.ashbridge.verge}`.
  - Gebucht werden Ort, erste Schlange und Population. X brauchte 51,7 s einschließlich Reparatur.
- **M19–M22:** Kampf, 1 von 3 Schlangen getötet.
- **M23:** „\*i continue looking for more\*“ wird als `activity search` gelesen.
  - SEARCH CHECK PER 5 vs 6, 45,45 %, d100 6, SUCCESS. Die Engine setzt eine lokale Suchautorität mit Scope `loc.ashbridge.verge`; Start ist die gebuchte Unterstelle (culvert).
- **M24 N:** „Forty paces on, the reeds opened into a wider pool, and he found the next one.“
- **X M24:**
  - `expected {"1": {minutes: 10, done: false}}`
  - `time`; `creature.new` (present, MEDIUM, population verge, **scene verge**); `aware` (scene verge); `thread.change`.
  - Kein `arrive`.
- **Welt:**
  - `creature.new` und `aware` werden mit `scene_context` abgelehnt („the narrative setting is not the location reached at this step“); `thread.change` wird abgelehnt.
  - Korrektur: „Alaric remains at culvert … The other scene was not reached“.
  - Panel: „ENGINE REFUSED 3 … NOT ARRIVED — … What the last reply told there did not happen.“
  - Das HUD zeigt kein Ziel.

### 4.2 Reproduktion und Gegenproben (Originalzustand vor M24, geskriptete Originalantworten)

| Variante | Ergebnis |
|---|---|
| Original | byteidentisch mit dem Original-Record (Events, Ablehnungen, Korrektur, Ende), bis auf ms |
| `scene` an den betroffenen Deltas entfernt | Schlange gebucht, anwesend, HUD „Ditch Serpent B @ MEDIUM“, Alaric am culvert |
| `arrive` an neuer Stelle mit Elternort verge | gebucht, Alaric an der neuen Stelle |
| `arrive` am verge selbst | gebucht, Alaric am verge |
| **nur `scene` = Elternort ohne `arrive`** | **abgelehnt**: das einzige scheiternde Muster |

Damit ist das Modellverhalten in M18 und M24 dasselbe (Fund erzählt, kein `arrive`). Unterschiedlich ist nur der Prüfpfad: Bei GO gibt es eine Ankunftsfrage und einen Validator mit Reparaturrunde, bei einer Aktivität keines von beiden.

### 4.3 Datenfluss: wo die Kette reißt

| Stufe | M24 |
|---|---|
| Spielerhandlung → Planner | richtig: `activity search` |
| Engine-Vorbereitung | richtig: Wurf, Erfolg, lokale Autorität (Scope verge, Start culvert, [commands.js L1586–1597](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/commands.js#L1586)) |
| Narrator | richtig: konkreter Fund im Habitat |
| Extractor | konsequent nach Vertrag: Szene = Habitat der Population; X wurde nicht nach einer Ankunft gefragt |
| Weltbuchung | **bricht**: [`sceneMatches`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/world.js#L623) verlangt Ortsgleichheit, der Elternort zählt nicht ([L1755](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/world.js#L1755)) |
| Fold/HUD | folgerichtig leer, NOT ARRIVED |
| Nächster Zug | **zweiter Bruch**: dieselbe Suche → `SEARCHED ALREADY` (§4.4) |

### 4.4 Folgezug: SEARCHED ALREADY (U26-03, neu)

- **Original:**
  - Die nächste gleichlautende Suche am culvert ergibt: „SEARCHED ALREADY — he searched more ditch serpents along the ditch here before (turn 12: found what there was to find), and nothing here has changed since“.
  - Die Engine behauptet einen Fund, den sie nicht gebucht hat, und sperrt die Fortsetzung.
- **Auch mit S1 (Fund gebucht) bleibt die Sperre:**
  - [`searchedBefore`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/features.js#L233) vergleicht die Ortssignatur [`placeState`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/features.js#L247). Diese enthält nur Features und Wege.
  - Die Signatur wird schon bei der Planung gespeichert ([commands.js L1678](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/commands.js#L1678)), also vor dem Fund, den erst X bucht.
  - Ein gefundenes oder getötetes Tier ändert die Signatur nie. Probe: Fund gebucht, nächste gleichlautende Suche → `SEARCHED ALREADY`.
- **Folge:** Ein Zählauftrag („Thin the Ditch Serpents“, 3 Tiere) lässt sich am selben Ort nur durch Umformulieren fortsetzen.

### 4.5 Antworten auf die Leitfragen

- **Warum funktionierte die erste Suche/Ankunft und die zweite nicht?**
  - M18 war ein GO. Die Ankunftsfrage und der Validator erzwangen ein `arrive`, und dieses legte eine neue Unterstelle *unter* dem Habitat an.
  - M24 war eine Aktivität ohne Ankunftsfrage. X benannte den Habitat; die Engine kennt Alaric aber an der feineren Unterstelle.
  - Die erste Ankunft schuf also die Ortsgranularität, an der die zweite scheiterte.
- **Warum nimmt X den Habitat-Elternort und meldet kein `arrive`?**
  - Alle Signale an X zeigen auf den Habitat:
    - „SEARCHES … around public roadside verge outside Ashbridge: it may lead him to one place of it out in the open“
    - die Populationsregel („population established there or in its ancestry“; eine Sichtung nennt ihren Ort in `scene`)
    - QUESTS: „target population … at loc.ashbridge.verge“
  - Das erwartete Antwortformat einer Aktivität fragt nur `{"minutes","done"}`.
  - Gleichzeitig gilt „Never infer an arrival from scene alone“.
  - Die Zeile „Search began at …culvert. Set scene on evidence observed there before an arrival.“ ([runtime.js L1202](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/runtime.js#L1202)) gilt eigentlich für „hin und suchen“. Hier begann die Suche am aktuellen Ort; die Zeile ist redundant und legt `scene` nahe.
- **Hatte X ausreichend eindeutige Informationen?**
  - Nein. Die Regel „Name scene only for a different location“ sagt nicht, dass der umgebende Habitat für die Engine ein *anderer* Ort ist, solange Alaric in einer Unterstelle steht.
  - „LOCAL HUNT EXPLORATION … Arrive is still required“ steht bei den Ortsregeln, nicht bei der Aktivität.
- **Widersprechen sich die Verträge?**
  - Ja, in der Annahme darüber, was „hier“ ist:
    - Planner-Kanon: „Ein Szenenfokus ‚innerhalb‘ des eigenen Ortes oder eines **umgebenden** Ortes ist derselbe lokale Ansatz“ (.277, R2-08).
    - Welt: [`nearHere`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58/avereth-engine/src/v4/world.js#L423) lässt seit .286 (OPT A1) Personen an einem Ort über oder unter ihm als „hier“ gelten (nie Siedlung, Region, Reich).
    - Suchautorität: Ein Fund darf „one place of it out in the open“ sein.
  - Nur `sceneMatches` verlangt exakte Gleichheit.
- **Ist die Ortsbuchung unnötig genau?**
  - Ja. Habitat, Population, Suchscope und Questziel liegen auf der Ebene verge. Nur der Standpunkt wurde durch die Reparatur in M18 eine Stufe feiner gebucht.
  - Spielerisch bringt die Unterstelle nichts (Entfernungen trägt das Band MEDIUM), sie erzeugt aber eine harte Ungleichheit.
- **Tritt Ähnliches bei NPC-, Händlersuche, Entdeckungen und Begleitern auf?**
  - Dieselbe Regel gilt für `person.new`, `object.new`, `aware` und `position`. Das Muster „Szene = umgebender Ort“ ist im Korpus aber selten (§5).
  - Viel häufiger verloren gehen Personen über die **Kaskade nach einer abgelehnten oder fehlenden Ankunft**. Sie ist überwiegend gewollter Schutz (Spielerhoheit, Dungeon, Reisehalt).
  - Händlersuche läuft über den eigenen ENT-400-Pfad. Begleiter nutzen `arrive.with`; in U26 sind sie nicht betroffen.
- **Warum haben frühere Änderungen und Abnahmen das nicht erfasst?** Siehe §7.

## 5. Gezielte Altfallzählung (keine Vollerhebung)

**Grundlage:**
- 13 OpenRouter-Läufe (ABC2, OPT) sowie User25 und User26: 15 Läufe, 1824 Erzählerrecords.
- Automatisch klassifiziert, nicht einzeln gelesen. Die Zählung zeigt Größenordnungen, keine Einzelbewertung.

**Alle `scene_context`-Ablehnungen (300):**
- 243 Folgeablehnungen ohne eigene Szene nach einer nicht bestätigten Ankunft
- 18 Szene = Elternort
- 12 neuer Ort
- 10 anderer bekannter Ort
- 15 ohne Szene aus anderem Grund
- 2 Kindort

**Verlorene neue Personen, Kreaturen und Objekte (64):** 47 Personen, 10 Objekte, 7 Kreaturen.
- 63 davon gingen über die Kaskade verloren. Ursache war:

  | Ursache | Fälle |
  |---|---:|
  | abgelehntes `arrive`, `no_go` | 28 |
  | abgelehntes `arrive`, `passage` | 8 |
  | abgelehntes `arrive`, `road_halt` | 7 |
  | abgelehntes `arrive`, Schema | 1 |
  | kein `arrive` | 14 |
  | kein `arrive`, mit Szenenwechsel | 5 |

- Nur **1** ging mit eigener Szene am Elternort verloren: U26 M24.

**Lesart:**
- U26-02 ist eine konkrete, seltene, aber spielentscheidende Lücke, weil sie ausgerechnet den Kernpfad Jagdauftrag trifft.
- Die Kaskade nach abgelehnter Ankunft ist zu großen Teilen beabsichtigter Schutz. Die 19 Fälle ohne `arrive` sind X-Auslassungen, die bei GO der Validator abfängt; sie bleiben Beobachtung (§8.4).
- Die no_go-Ankünfte betreffen oft Innenräume (Zimmer oben, Loft). Eine allgemeine Standpunktregel für Innenräume bleibt nach ENT-404 (W1) ausgeschlossen.

## 6. Tatsächliche Ursachen

1. **U26-01:** Das Brett wird nur beim Lesen erzeugt und gebucht. Der Erzählerkontext kennt keinen Zustand zwischen „nichts“ und „gelesen“.
2. **Brett-Latenz:** Eine strikte Schemaprüfung verwirft eine inhaltlich gültige Antwort wegen eines redundanten Feldes, das die Engine nicht liest. Das kostet einen zweiten Aufruf.
3. **U26-02:**
   - `sceneMatches` verlangt exakte Ortsgleichheit, während alle anderen Verträge den umgebenden offenen Ort als lokal behandeln.
   - Aktivitäten haben keine Ankunftsfrage, deshalb wird nichts repariert.
   - Die Unterstelle aus M18 machte die Ungleichheit erst möglich.
4. **U26-03:** Die Suchsignatur kennt nur Features und Wege. Ein Fund von Wesen, den X erst nach der Signatur bucht, und eine Tötung zählen nicht als Veränderung des Ortes.

## 7. Warum frühere Korrekturen und Abnahmen das nicht erfasst haben

- .285 und .286 entscheiden über **gemeldete** `arrive`-Deltas (offene Bewegungsautorität, `opensEnd`). Ohne `arrive` greift keine dieser Regeln.
- `scene_context` blieb strikt und wurde in den Zählungen als Folgefehler einer Ankunft verbucht, nicht als eigene Ursache.
- ENT-403 D2 deckt „zu einem bekannten Ort gehen und dort suchen“ ab, nicht die reine Suche aus einer Unterstelle heraus.
- Die OPT-Untersuchung führt „vollständiges Buchen nach Ankunft für alle Tätigkeiten“ ausdrücklich als nicht umgesetzt ([OPT §4, „Nicht umgesetzt“](../../recherche/AVERETH_OPT_REISEKONTINUITAET.md)).
- **Tests:** Fixtures verwenden vertragskonforme X-Antworten. Mit S1 laufen alle 389 Tests der 18 szenenbezogenen Testdateien grün, d. h. **kein Test** prüft das Muster „umgebender Ort als Szene“, weder als erlaubt noch als verboten.
- **Replays** vergleichen gegen eine Referenzausgabe, nicht auf Spielbarkeit oder Fortsetzbarkeit. Das Original M24 gilt dort als „richtig“, weil es gleich bleibt.
- Der Erfolg von M18 verdeckte das Problem: Sichtbar ging alles gut, aber nur dank der Reparaturrunde.
- QUEST-06 war als Wunsch eingetragen, aber nie beauftragt. Die User23-Beobachtung („In M6 keine falsche Behauptung eines leeren Boards nachgewiesen“) ließ die Priorität offen.

## 8. Empfehlung für den nächsten Produktpatch

### 8.1 Zwingend notwendig

| ID | Änderung | Wirkung |
|---|---|---|
| **B1** | QUEST-06 wie in §3.5: Brett beim autorisierten GO zur Gildenhalle erzeugen, als Weltbestand ohne Wissen buchen, drei ehrliche Kontextzustände | Erzähler kennt den Bestand, kein erfundener Leerstand, keine Neugenerierung beim Lesen |
| **B2** | Brettgenerator: nicht gelesene, redundante Felder in `habitat` (`where`, `species_id`) **vor** der Prüfung entfernen und als Prüfnotiz vermerken; das Schema bleibt sonst strikt | spart den zweiten Aufruf (User24, User26: 74–88 s) |
| **S1** | Szenenbindung: Eine Referenz auf einen Ort, der Alarics aktuellen Standort **umgibt**, gilt als „hier“, wenn beide offener Grund sind (`placeSide` = outside), der Ort keine Siedlung, Region oder Reich ist und nicht in einem wahren Dungeon liegt. Gleiche Beziehung wie die vorhandene `nearHere` (.286 OPT A1), nur nach oben. Bewegt niemanden, bucht keine Ankunft, schafft keine neue Autorität | der Fund wird an Alarics Standort mit dem gemeldeten Band gebucht; Original M24 spielbar |
| **S2** | Suchsignatur: Anwesende Wesen am Ort (ID und Status) gehören zur Ortssignatur, so wie gefundene Features es schon tun | Zählaufträge am selben Ort fortsetzbar; keine falsche Meldung „found what there was to find“ |

S1 und S2 sind allgemeine Ursachenbehebungen ohne Wortliste und ohne Ortssonderfall. Sie verschärfen die Bewegungsautorität nicht, weil weder Alaric noch Begleiter bewegt werden.

**Verworfen: implizite Ankunft aus der Szene (Variante B).** Geprüft wurde auch, aus dem Fund ein `arrive` am Habitat abzuleiten.
- Das funktioniert, verlangt aber eine Kanonänderung der Ankunftsregel („Nur … `arrive`-Deltas bewegen den PC“).
- Ohne eigenen Schritt (Warten) fällt der Fund weiterhin über `no_go` weg.
- Die Gildenhalle als Szene müsste eigens abgegrenzt werden.
- S1 erreicht dasselbe Spielergebnis einfacher und ohne Bewegung.

### 8.2 Sinnvolle strukturelle Vereinfachung

- **V1 – Prompt bereinigen:**
  - Die Zeile „Search began at … Set scene on evidence observed there before an arrival“ nur ausgeben, wenn die Suche **nicht** am aktuellen Standort beginnt (Suche nach einem GO derselben Nachricht).
  - Bei der Suche am Standort ist sie redundant und legt `scene` nahe. Das ist weniger Text, nicht mehr.
- **V2 – Edit ohne Neugenerierung:** Bei Edit einer Nachricht mit Brettgenerierung das Brett aus dem vorigen Record übernehmen, wenn Filiale, Rang, Tag und Vorzustand gleich sind (über den vorhandenen Pfad `previous`/`retryBoard`). Spart 80–170 s pro Edit.
- **V3 – Schlankeres Brettschema:** `task` und `desired_end_state` nicht anfordern, wo die Engine sie ohnehin überschreibt (Zähljagd, Ebenenräumung; ~21 % der Ausgabe). Erst nach Messung.
- **V4 – Panel-Rauschen:** Eine abgelehnte `thread.change` an einem Schild-Thread (`sign`) ist harmlos. Sie erscheint aber als „ENGINE REFUSED“ neben echten Ablehnungen. Nur in der Prüfspur führen.

### 8.3 Entbehrliche Regeln und Abhängigkeiten

- **Abhängigkeit von der Reparaturrunde für lokale Ankunft:**
  - Mit S1 hängt die Buchung eines lokalen Funds nicht mehr davon ab, ob X ein `arrive` liefert.
  - Optional: GO mit `arrived: true`, aber ohne `arrive`, bei einem Ziel innerhalb des eigenen Habitats könnte die Engine selbst als Ankunft am autorisierten Ziel buchen, statt zu reparieren. In M18 hätte das ~25 s gespart.
  - Weil das die Ankunftsregel des Kanons berührt, ist es eine **Nutzerentscheidung**, keine Pflicht.
- **Doppelte „hier“-Begriffe:** `nearHere` und `sceneMatches` sollten eine gemeinsame Beziehung „lokal zu Alaric“ nutzen, statt zweier verschieden strenger Regeln.
- **Strikte Ablehnung ganzer Brett-Antworten wegen nicht gelesener Felder:** entfällt mit B2.

### 8.4 Beobachtungen (kein Patchauftrag aus diesem Run)

- **N M12** gibt den Katalog vollständig wieder, trotz READS-Anweisung (der Katalog steht auch auf der Systemkarte).
- **N M8:** falsche Gebührenregel. **M20:** `fact venom` als bloße Beschreibung gespeichert. **M22:** Beute einer „Gildenverzauberung“ zugeschrieben. Lore v0.15 adressiert den Gildenkontext; die Wirkung ist ungemessen.
- **Nicht aktive M8-Variante:** Der Planner las „pay and finish the registration“ als 200 cp statt 20 cp; nach Reparaturrunde ohne Buchung editierte der Nutzer die Eingabe. Das ist ein unnötiger Zusatzzug; bei Wiederholung untersuchen.
- **ID-Doppelpräfix** `mon.monditch_serpent_2`: X lieferte `ref` bereits mit `mon.`. Kosmetisch, Referenzauflösung beobachten.
- **Kaskade nach abgelehnter oder fehlender Ankunft** (§5): überwiegend gewollter Schutz. Die 19 Fälle ohne `arrive` beobachten, keine erneute Verschärfung.
- **Wartezeiten:**
  - X: M6 34,3 s; M8 25,5 s; M18 51,7 s (mit Reparatur); M24 27,8 s.
  - N: 17–34 s.
  - Brettgenerator: ~19 Tokens/s.
  - Ziel unter 60 s je Zug: Mit B2 bleibt das Brett im Ankunftszug der Ausreißer (V3 oder Parallelisierung, §8.5).

### 8.5 Offene Nutzerentscheidungen

1. **QUEST-06 als Produktregel:** Bei autorisierter Ankunft in einer Gildenhalle wird das Tagesbrett veröffentlicht, ohne Wissen und ohne Annahme. Vorschlag: ja.
2. **Was N vor dem Lesen erfährt:** nur die Anzahl (empfohlen) oder auch die Arten (z. B. „mostly hunts, one clearance“). Titel nicht, weil sonst Spielerwissen vorweggenommen würde.
3. **Wartezeit im Ankunftszug:** seriell, ~80 s mit B2 (empfohlen für den ersten Schritt), oder Generierung parallel zu N und X. Die Parallelvariante ist schneller, braucht aber eine spätere Buchungsstelle und ist der größere Eingriff.
4. **S1-Reichweite:** nur offener Grund (empfohlen) oder auch Gebäude. Gebäude würde W1 (ENT-404) berühren und wird nicht empfohlen.
5. **S2-Variante:** anwesende Wesen in die Ortssignatur (empfohlen, allgemein) oder Jagdsuchen auf Populationen von der Suchsperre ausnehmen (enger, braucht aber eine Zuordnung von Fokus zu Art und damit Wortnähe).
6. **Optional (§8.3):** Darf `expected.arrived: true` bei lokalem GO selbst die Ankunft am autorisierten Ziel buchen? Kanonänderung, nicht empfohlen ohne eigene Untersuchung.

## 9. Abnahmevorschlag (risikoorientiert nach 01 und docs/TESTS.md)

Der Umfang entspricht einem kleinen Modellvertrags- und Fold-Patch. Deshalb gezielt testen, kein Volltest je Einzelschritt:

1. **Rot am Ausgangscommit, Grün am Kandidaten, je als Test aus den Originaldaten dieses Runs:**
   - **M24 original:** Die Schlange ist gebucht, anwesend, MEDIUM, ohne NOT ARRIVED. Im Folgezug Angriff möglich (HUD-Ziel vorhanden). Reload ergibt denselben Zustand.
   - **Folgezug:** Die gleichlautende Suche nach gebuchtem Fund würfelt erneut (S2). Nach Tötung ebenfalls. Eine Suche ohne Veränderung bleibt gesperrt.
   - **M11 Brettgenerator:** erste Originalantwort mit `habitat.where` ergibt einen Aufruf und 5 Aufträge (B2).
   - **M5/M6 Ankunft:** `quest.created` und `board.refreshed` im Ankunftsrecord. Kein `board.shown`, Jagdorte `unknown`. Der N-Kontext nennt „posted, unread“ mit Anzahl. Das spätere Lesen generiert nicht neu und meldet die Aushänge als neu für Alaric (B1).
2. **Schutzproben (müssen unverändert bleiben):**
   - Szene = Gildenhalle, Siedlung, Dungeon: abgelehnt.
   - `present: false`: unverändert.
   - Warten ohne eigenen Schritt: keine Bewegung.
   - Innenraum oder Raum im selben Gebäude: weiterhin keine Gleichsetzung (W1).
   - Wahrer Dungeon: weiterhin eigene Abschnittsregeln.
   - Reisehalt, `no_go`- und `passage`-Kaskade: unverändert.
3. **Brett-Zustandsfälle:**
   - Generatorfehler bei Ankunft ergibt Zustand „nicht bestätigt“ ohne Buchung; das Lesen versucht es erneut.
   - Tageswechsel: Ankunft am Folgetag zieht nicht genommene Aushänge zurück, angenommene bleiben.
   - Registrierung als Novice: keine Neugenerierung. Rangaufstieg: neues Brett.
   - Swipe: keine Neugenerierung. Edit mit V2: Übernahme. Reload deterministisch.
   - GO zur Halle mit Lesen in derselben Nachricht: Der bisherige bedingte Pfad bleibt unverändert.
4. **Befehle:**
   - Zunächst `npm run test:quick -- <neue und betroffene Testdateien>`.
   - Wegen Vertrags- und Fold-Wirkung danach einmal `npm run test:replay`.
   - Wegen Speicherung und Host einmal `npm run smoke:st:isolated`.
   - Bei einem gebündelten Patch einmal `npm run test:release`.
5. **Erwartete Replay-Wirkung nach den lokalen Proben:**
   - S1: **0 Abweichungen** (Batch 2235, Modern 298).
   - S2: **5 Modern-Fälle** ändern Ausgabe und Welt (`flint-243#45`, `heron-250#123`, `heron-250#125`, `martin-251#13`, `rook-250#13`). Das ist schon deshalb zu erwarten, weil die gespeicherte Signatur sich ändert. Die Fälle einzeln prüfen und begründet akzeptieren.
   - B1/B2 verschieben die Brettgenerierung und ändern deshalb Batch-Fälle mit Gildenankunft. Gesondert prüfen.
6. **Kein** neuer kostenpflichtiger Modelllauf als Pflicht. Danach ein persönlicher Usertest als natürliche Probe für Gildenankunft und Jagdauftrag.

## 10. Lokale Proben im Wortlaut (nicht Produkt, nur zur Nachprüfung)

**S1** (in `world.js` nach `sceneMatches`, Probe ohne Dungeon-Ausschluss):

```js
        || samePlace(s, ref, s.scene.at, content)
        // PROBE: eine Stelle über ihm auf offenem Grund (nie Siedlung, Region, Reich) ist hier
        || (typeof ref === 'string' && !!s.places[ref] && !['settlement','realm','region'].includes(s.places[ref].kind)
            && lineage(s, s.scene.at).includes(ref) && placeSide(s, content, s.scene.at) === 'outside' && placeSide(s, content, ref) === 'outside');
```

**Ergebnisse S1** (Zustand vor M24, Original-Planner, Original-N, X jeweils wie angegeben):

| Probe | Ergebnis |
|---|---|
| Original-X | Schlange gebucht, Alaric bleibt am culvert, HUD „Ditch Serpent B @ MEDIUM“, keine Korrektur, Angriffe im Folgezug angeboten, Reload identisch |
| Warten statt Suche | Schlange gebucht, niemand bewegt |
| Szene = Mossback Warrens (Dungeon) | abgelehnt wie bisher |
| Szene = Gildenhalle | abgelehnt wie bisher |
| Szene = Ashbridge (Siedlung) | abgelehnt wie bisher |
| `present: false` | unverändert (entfernte Sichtung) |

**S2** (in `features.js`, `placeState`):

```js
    const beings = place === s.scene?.at ? (s.scene.present || []).filter((id) => id !== 'pc').map((id) => `${id}:${s.entities?.[id]?.status || ''}`) : [];
    return [...featuresAt(...), ...ways, ...beings].sort().join('|');
```

**Ergebnis S2:** Mit S1 und gebuchtem Fund würfelt die nächste gleichlautende Suche erneut (d100 39, SUCCESS) statt `SEARCHED ALREADY`.

**Brettprobe B2:** Die erste Originalantwort aus M11 ohne `habitat.where` ergibt gegen den Originalbedarf 1 Aufruf und 5 Aufträge, mit denselben Titeln wie gebucht.

Die Produktumsetzung soll die Bedingungen sauber über vorhandene Helfer formulieren (`lineage`, `placeSide`, `trueDungeonOf`, gemeinsame „lokal zu Alaric“-Beziehung mit `nearHere`) und mit eigenen Tests absichern.
