# Avereth – Fachplan: einheitliche Reise-, Orts- und Szenenbuchung

Claude · 3. Dezember 2026 · **Abschließende Fassung 3.1** nach GPT-Fachplanreview, GPT-Restreview, GPT-Abschlussprüfung und Nutzerentscheidungen. Ersetzt die Fassungen `61bc9286`, `13306f10` und `d74a2871`. Eingearbeitet ist die Abschlussentscheidung zur Spielkontinuität (0.3). **Die Planungsphase ist abgeschlossen.** Eine weitere Reviewschleife ist nicht vorgesehen; die Umsetzung beginnt auf ausdrücklichen Auftrag mit E0.

| | |
|---|---|
| **Quellenstand** | `main` `e49ffa65` (Fassung 3 auf `cfd287ec`); Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` `0fe1ba53` (= Produktreferenz .284, `4.3.0-c.6.6.284`). Codeangaben beziehen sich darauf, relativ zu `avereth-engine/src/v4/`, sofern nicht anders angegeben. |
| **Fachliche Grundlage** | [Work-Bericht](AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md) · [Claude-Bericht](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md) · [Work-Gegenreview](AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md) · [Claude-Gegenreview](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE_REVIEW_WORK.md) · [GPT-Fachplanreview](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_REVIEW.md) · [GPT-Restreview](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_RESTREVIEW.md) · [GPT-Abschlussprüfung](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_ABSCHLUSSREVIEW.md) · [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](../02_DESIGN_KANON.md) |
| **Beschlossene Richtung** | Works Architektur B mit den bestätigten Präzisierungen der Gegenreviews; Nutzerentscheidungen N1/N2, Priorität und Spielkontinuität vom 03.12.2026 (1.4) |
| **Was dieser Fachplan ist** | Spezifikation, Verbraucherkarte, Rückbaumatrix, Etappenplan, Abnahme. Keine Produktimplementierung, keine Test-, Kanon- oder Registeränderung, keine Provideraufrufe. |

**Kennzeichnung im Text**
- **[IST]** vorhandenes Verhalten, am Pin belegt
- **[PLAN]** geplante Änderung
- **[ANNAHME]** erwartete, nicht gemessene Wirkung
- **[N3]** noch offene redaktionelle Nutzerentscheidung (Abschnitt 11)

---

## 0. Kurzfassung

**Problem [IST].** Ob eine erzählte Ankunft gebucht wird, hängt heute an der technischen Form der Planner-Notiz:
- Formen: `go.to {scene}`, `{new}`, `{new}`+`within`, bekannte ID, `roam`, kein Befehl.
- Dazu kommen Sonderwege: Handelsweg, rekonstruierte Fortsetzung, Torbindung über Aliasnamen.
- Über denselben Ortswechsel stimmen `expected`, `answer.scene`, `arrive.at` und `reportedEndpoints` getrennt ab.
- Folge: Ausdrücklich gewählte freie Wege scheitern, gebuchte Ankünfte verlieren ihre Folgen, und die Spieler brauchen Zusatzzüge. Laut Nutzer ist das inzwischen ein wesentliches Spielproblem.
- Ob eine Abweichung zwischen Erzählung und Speicherung für Spieler und nächsten Erzähler sichtbar wird, hängt ebenfalls an der Meldeform. Verlässlich lösen die Rückkanäle nur bei einer abgelehnten `arrive`-Meldung aus (B17).

**Lösung [PLAN].** Fünf Bausteine:
1. **Ein Bewegungsschritt je Entscheidung,** vor der Erzählung, mit gewählter räumlicher Beziehung und Zielbezug.
   - Beziehungen: annähern, aufsuchen, eintreten, austreten, suchen, weiterreisen.
   - Zielbezug: bekannte ID, zuvor gezeigter Anker, Standpunkt oder offene Suche.
   - Ablage in **zwei typisierten Listen** am selben Beleg:
     - Ortswechsel in `auth.gos`, mit unveränderter Bedeutung für alle heutigen Leser;
     - lokale Schritte in `auth.local`.
2. **Erlaubte Enden** ergeben sich deterministisch aus Beziehung, Ziel und Topologie. Geografie ist Obergrenze, nie Berechtigung.
3. **Ein Auflöser in World,** eine schreibende Instanz. Er bucht die tatsächlich belegte, zulässige Strecke, ordnet Folgen dem richtigen Aufenthalt zu und lässt keine Folge eines nicht erreichten Ortes beim PC entstehen.
4. **Modellvertrag:** nur optionale Felder; keine neuen Pflichtfelder, keine Reparaturaufrufe.
   - Planner: `relation`, `mark`, `after`, `guide`, `alone`.
   - Extractor: `realizes`, `step`, erweitertes `open`, `at` bei Annäherungen.
5. **Zugabschluss (4.9):** Nach World gibt es je Zug genau einen verbindlichen Endzustand. Weicht die Erzählung davon ab, erfahren Spieler (im selben Zug), nächster Erzähler und Prompt-Historie dasselbe aus einer Quelle, in klaren Worten und mit Grund.

**Vorrang (1.4, L10).** Maßstab ist die Kontinuität des ganzen Zugs, nicht die Vollständigkeit jeder einzelnen Bewegung. Nach jedem Zug gibt es eine gemeinsame, nachvollziehbare und spielbare Wirklichkeit.

**Leitlinie nach Nutzerentscheidung (1.4).** Wo mehrere technisch sichere Varianten möglich sind, gilt die mit weniger Ablehnungen und weniger Spielerzügen.

Konkret:
- Ein **neu entdeckter Außenort** im Gebiet darf bei einer Suche oder einem gewählten Ziel entstehen, auch ohne vorher gezeigten Anker. Eine bloße Annäherung an einen Standpunkt erzeugt keinen fremden neuen Ort (R3).
- Eine **aktive Händlersuche** darf direkt in einen erreichbaren Betrieb führen, auch aus einem Gebäude heraus und ohne eigens formuliertes Hinausgehen (R1).
- **Lokale Wege** bekommen keine Mindestzeit.
- Es gibt **keine neuen Verbote, Wortlisten oder Bestätigungsschritte.**

Echte Zugangssperren (Tor, Gebühr, Kapazität, verschlossene Tür, Hindernis, Dungeontopologie), ausdrückliche Grenzen des Spielers und die mechanische Integrität bleiben verbindlich.

**Schwellenregel.** „Annähern“ endet höchstens außen. „Aufsuchen“ und „Eintreten“ eines **identifizierten** Ziels dürfen innen enden, wenn der Zugang offen ist. Eine Außenankunft wird nur gebucht, wenn sie gemeldet ist oder ein bestehender Schwellenknoten auf dem gewählten Weg liegt. Sie wird nie aus einem Elternort abgeleitet.

**Etappen.**

| Etappe | Inhalt |
|---|---|
| E0 | Abnahmegerüst über den vollen Datenpfad |
| E1 | Beleg, Auflöser, lokale Bewegung, Szenenbindung, X-Vokabular |
| E2 | Bekannte Ziele, Tore, Gebäudeseiten, Handelsweg, Händlersuche |
| E3 | Planner-Vertrag |
| E4a | Rückbau der Engine-Sonderwege |
| Gate | natürliche Kurzprobe, nur mit Freigabe |
| E4b | Rückbau der Planner-Ersatzpfade |

### 0.1 Änderungsmatrix zur Fassung `61bc9286`

| ID | GPT-Befund | Korrektur in dieser Fassung | Stelle |
|---|---|---|---|
| GPT-ORT-01 | Folgen eines nicht gebundenen Außenorts dürfen nicht auf den Ursprung übergehen | Rückfallregel „Folgen zum Ursprung“ gestrichen. Nach nicht gebuchter Ankunft bleiben nur ausdrücklich am gesicherten Punkt verortete Folgen. Zugleich wird die Rückfallsituation selten, weil neue Außenorte im Gebiet gebucht werden dürfen (ORT-03). | 3.5, 5.3, T1 |
| GPT-ORT-02 | Parent eines Innenraums beweist keine Außenankunft | Kürzung nur auf gemeldete Außenankunft oder auf **bestehenden** Schwellenknoten des gewählten Wegs (heutiges Torverhalten). Parent allein genügt nie. | 3.5, A1b, T2 |
| GPT-ORT-03 | Erste Entdeckung ohne Voranker; Ankertypen; MARKS-Limit | Offene Entdeckung ausdrücklich erlaubt (ein neuer Außenort je Schritt im Gebiet). Ankertypen getrennt: nur `sign`-Threads werden verwirklicht, Links/Orte über ihre IDs, Features sind Hindernisse. Das Darstellungslimit verdrängt keine Referenz. | 3.2, 3.4, T3, T5 |
| GPT-ORT-04 | Zuordnung mehrerer Ankünfte; Folgeschritte auf gebuchtem Stand | Deterministische Zuordnung mit optionalem `arrive.step`. Ursprung, `needs`, Bedingungen und Begleitung lesen den **gebuchten** Zwischenstand. | 4.2, 4.6, T4 |
| GPT-ORT-05 | Typisierte Schritte ≠ GO-Liste; Verbraucherkarte | `auth.gos` bleibt unverändert die Ortswechsel-Liste; neue Liste `auth.local`; funktionsgenaue Verbraucherkarte | 3.1, 6.1, T6 |
| GPT-ORT-06 | `content/deltas.json` fehlt | `arrive.realizes`, `arrive.step`, `arrive.open` (erweitert) und `expected.approach.at` in `deltas.json`, `EXPECTED_SHAPES` und Prompttext; Fehlertoleranz definiert | 3.6, E1, T7 |
| GPT-ORT-07 | `site` ist kein Außenseitenbeweis | Seitenfunktion aus Art, `open`, Siedlung und Link; X meldet `open` für jede neue Stätte | 3.5, E2, T8 |
| GPT-ORT-08 | Suchzweck ohne typisierte Quelle | Bewegungsberechtigung der Suche hängt nicht mehr am Zweck (N2). Der Zweck dient nur der vorhandenen Handelsfunktion (`shopSearch`) und der Narratorzeile; keine neue Heuristik, kein neues Planner-Feld nötig. | 3.2, 7.2 |
| GPT-ORT-09 | Hindernis + Eintritt im selben Zug | Ein misslungener `attempt` erfüllt kein `needs`; der Link bleibt gesperrt (`wayRefused`). Beide Ausgänge werden getestet. | 4.6, A1c, T9 |
| GPT-ORT-10 | Rückbau vor natürlicher Probe | E4 geteilt. E4b (Planner-Ersatzpfade) erst nach freigegebener Kurzprobe; ohne Freigabe bleiben die Ersatzpfade als Schrittquelle aktiv und E4 gilt nur als offline geprüft. | 8 |
| GPT-ORT-11 | N1/N2 vor Implementierung entscheiden | N1/N2 am 03.12.2026 entschieden (1.4); N3 bleibt redaktionell nach Abnahme | 1.4, 11 |
| Nutzer N1 | plausible Standardzeiten, lokale Wege kurz, keine Zeitblockade | keine Mindestzeit für lokale Schritte, keine Sonderlogik; Zeitmeldungen berühren nie die Ankunft | 4.7 |
| Nutzer N2 | Frage → keine Bewegung; aktive Händlersuche → erreichbarer Laden, auch hinein | Suche in der Siedlung endet auf offenem Gelände oder in einem erreichbaren Gebäude; keine Passungsablehnung, keine Bestätigung | 3.2 |
| Nutzer-Priorität | weniger Ablehnungen und Spielerzüge, keine neuen Verbote | frühere V5-Verschärfung (Halt in Siedlungen nur offenes Gelände) gestrichen; offene Entdeckung; Planner-Ersatzpfade bleiben bis zum Nachweis | 2.1, 3.2, 8 |

### 0.2 Änderungsmatrix zur Fassung `13306f10` (GPT-Restreview)

| ID | Restreview-Befund | Bewertung | Korrektur in dieser Fassung | Stelle |
|---|---|---|---|---|
| R1 | Händlersuche aus einem Gebäude endet heute vor jeder Bewegungsberechtigung mit „FINDS … nothing is entered“ (`commands.js:1295–1303`); Plan dazu widersprüchlich. „Laden“ ist nicht „beliebiges Privatgebäude“. | **Zustimmung**, am Code bestätigt. Der Kombischritt spart Spielerzüge (N2). Die Betriebsbedingung entspricht dem Nutzerwortlaut „Laden“ und nutzt die vorhandene Funktion `placeTrade`. | Eine aktive Händlersuche erzeugt aus einem Gebäude genau einen Schritt `exit` + `search`, im Freien einen lokalen `search`. `FINDS`- und Narratorzeile nennen dieselben Enden. Ein Innenende verlangt einen erkennbaren Betrieb, nicht einen bestimmten Warenzweig. | 3.2, 3.7, 3.9, 6.1, E2, A4, T10 |
| R2 | Tie-Break „frühester offener Schritt“ beweist nicht, welcher Schritt ausgeführt wurde | **Zustimmung mit Präzisierung.** Keine Schrittgutschrift ohne Beleg. Die Ortsankunft selbst wird gebucht, wenn **jeder** in Frage kommende Schritt sie erlaubt; das ist sicher und vermeidet eine unnötige Ablehnung (L9). | Zuordnung nur aus positiven Belegen. Bleibt sie mehrdeutig: Position ja, Quittung, Konditionale und Zielgutschrift keines Schritts. | 4.2, T11 |
| R3 | Offene Entdeckung bei jeder `approach` erlaubt Ersatzorte (Tresen → neuer Markt) | **Zustimmung.** Die Erweiterung ging über das heutige Verhalten hinaus; ihre Rücknahme erzeugt keine Ablehnung, die es heute nicht schon gibt. User25 bleibt über die Ankerbindung gelöst. | Offene Entdeckung nur bei `search` und bei `reach`/`enter` mit gewähltem Ziel. `approach` erreicht einen Außenort nur über einen gebundenen Anker (Planner-`mark` oder einziger offener Anker des Gebiets). | 3.2, A8, T12 |
| R4 | „Ein Außenort“ gegenüber mehreren Ankünften | **Zustimmung** (redaktionell) | höchstens ein **ungebundener** neuer Ort je Schritt, nämlich sein Endort; weitere Ankünfte nur an bestehenden Orten oder gebundenen Ankern | 3.2, T13 |

### 0.3 Abschlussentscheidung Spielkontinuität und GPT-Abschlussprüfung

**Frage.** Sichert V3 nach jedem Zug eine gemeinsame, nachvollziehbare und spielbare Wirklichkeit (Nutzerklärung, 1.4)?

**Entscheidung: teilweise; ergänzt um eine Verantwortung.**
- **V3 sichert den gebuchten Zustand:**
  - ein Schreiber (4.5);
  - Szenenbindung (5.1);
  - keine Folgen eines nicht erreichten Ortes beim PC (5.3);
  - sicherer Teilerfolg (3.5);
  - die `auth.c`-Invariante (4.8);
  - deutlich weniger Ablehnungen (L9).
- **Es fehlte der Abgleich am Zugende.** Erzählung und Speicherung müssen für Spieler, nächsten Erzähler und Prompt-Historie dieselbe Wirklichkeit sein.
  - Die .190-Rückkanäle lösen nur bei einer abgelehnten `arrive`-Meldung aus; die Zugkarte zusätzlich bei nicht erreichten Ortswechseln mit Orts-ID.
  - Bei fehlender oder verneinter Meldung bleiben sie stumm (B17). Das sind genau die Extractor-Fehlfälle, die der Nutzer als gelegentlich hinnimmt.
- **Die Abnahme maß Einzelschritt-Korrektheit** (Orts-ID, null Ablehnungen), nicht die Fortsetzbarkeit.
- **Ergänzt werden** ein Leitprinzip (L10), eine Funktion (Zugabschluss, 4.9) und die Abnahmegewichtung (10).
- **Nicht geändert:** Die Ortsregeln werden weder verschärft noch weiter verfeinert. Es gibt keine neue Architektur, keinen Modellaufruf und keine Prosaauswertung.

| ID | Anlass | Änderung | Stelle |
|---|---|---|---|
| S1 | Nutzerklärung Spielkontinuität | verbindliche Zielvorgabe; ein Swipe ist nie nötig, um die Geschichte widerspruchsfrei zu halten | 1.4 |
| S2 | Ablehnung ohne gemeinsames Ende; Ablehnung aus bloßer Meldeform | L10: Nichtübernahme nur aus einer Grundklasse; immer mit gebuchtem Ersatzende und Abgleich im selben Zug | 2, 2.1 (V9) |
| S3 | stille Abweichung zwischen Erzählung und Speicherung (B17) | Zugabschluss `end` als eine Quelle für Spielerzeile (gleicher Zug), WHERE mit Brücke und Historienzeile. Auslöser ist der Endzustand, nicht ein Ablehnungsereignis. | 4.1, 4.9, 5.3, 6.1, 6.2, E1 |
| S4 | Abnahme maß Einzelschritte | AK1–AK5 sind hart. Orts-ID, vollständige Bewegung, Ablehnungen, Zusatzzüge und `rng.n` sind berichtete Zielwerte. Neuer Fall T14. | 10, E0–E2 |
| P1 | GPT-Abschluss: `placeTrade` ist eine Anzeigefunktion | Betriebsnachweis aus dem strukturierten X-Bericht der ganzen Antwort; `placeTrade` nur positives Zeichen; FINDS-Zeile „a business that is open“; T10 erweitert | 3.2, 3.7, T10 |
| P2 | GPT-Abschluss: mehrdeutige Ankunft | Ort bei gleicher Berechtigung aller Kandidaten. Schrittgebundene Folgen nur, wenn gemeinsam und belegt, sonst im Zugabschluss genannt. T11 erweitert. | 4.2, T11 |
| R3-Hinweis | GPT-Abschluss | Eindeutigkeitsrückfall nie gegen einen ausdrücklich anderen Fokus; Schutzfall T12 | 3.2, T12 |

---

## 1. Grundlagen

### 1.1 Konsolidierte Befunde

| Nr. | Befund | Beleg | Folge für den Plan |
|---|---|---|---|
| B1 | Dieselbe Wahl verliert als `{scene}` ihre Ankunftsberechtigung (User25 M21/M22): 7 Ablehnungen, Schwelle, Steinschlag und Passage verloren | alle Berichte; `commands.js:930`, `951–965`; `movement.js:35–39` | Berechtigung folgt der Beziehung, nicht der Form |
| B2 | Umtypisieren zu `{new}` ist kein Fix: 15 statt 3 Minuten, anderes PULSE-Fenster, Original-X unvollständig (`arrived` fehlt) | Work-Gegenreview §3; `world.js:2757–2767`; `extract.js:132` | Zeitklasse am Schritt; neue X-Felder nur optional |
| B3 | Globales `answer.scene` überstimmt die Ankunft; drei Wölfe verloren (User25 M18, erste Fassung) | `world.js:444–448`, `540–543` | Bestätigte Ankunft bestimmt den Aufenthalt |
| B4 | Ohne Ankunftsautorität entstehen keine Folgen am unerreichten Ort; der Schutz hängt an `auth.c` | Claude-Gegenreview P3/P5; `world.js:422`, `1571` | Schutz bleibt; `auth.c` ist Invariante |
| B5 | User17-Torbindung hängt an X-Quittung bzw. Aliasnamen; andere Beschreibung → zweite Kapelle | `tests/replay/location264.test.js`; `movement.js:138–183` | Torbindung über Tor-ID |
| B6 | User19: erzählter Seitenzugang in einen Dungeon bleibt **gewollt** abgelehnt | `tests/replay/user19_269.test.js` | Dungeonwege bleiben Topologie |
| B7 | User16: Anschleichen ist Annäherung außen | `tools/replay/user16_scene.mjs` | Annäherung endet außen |
| B8 | User23: HUD-Wahl exakt gebucht, READY-Fehler behoben, `OUT_OF_TOWN` nicht Auslöser | `tests/v4/r283_user23.test.js`; `guild.js:948–954` | keine Umhängung, REACH-Strenge bleibt |
| B9 | User24 M61: Originalform gelöst; Handelsweg trägt Suchzeit, PULSE einmal und Betrieb | `tests/v4/r283_user24.test.js` | Handelsweg wird Ortswechsel-Schritt `exit` |
| B10 | 9/34 HUD-Reisen nutzen `{new:"on"}`; verlässlich ist die gebundene HUD-Operation | Work-Gegenreview §3 | HUD setzt die Beziehung ausdrücklich |
| B11 | Swipes verwenden die Planner-Deutung wieder | `runtime.js:858–860` | Planner-Fehldeutung braucht sicheren Teilerfolg |
| B12 | Suche (`activity search/gather/errand` → `auth.roam`) erlaubt heute **jede** erzählte Ankunft | `movement.js:283`; `firewall.js:438` | Suche wird lokaler Schritt mit Gebietsgrenze |
| B13 | Bewegung ohne Planner-Befehl bleibt `no_go` (U01, U11, U15) | Erstbericht K3 | Schutz bleibt; Planner-Vertrag (E3) |
| **B14** | **Neu [IST]:** Über 80 Verbraucherstellen lesen `auth.gos` mit Reisebedeutung. Beispiel: `afterTravel` verweigert spätere Kauf- und Handelsschritte, sobald `auth.gos` nicht leer ist (`commands.js:2474–2475`). Weitere: Etappe und Zeit (`world.js:700`, `1409–1432`, `2730–2767`), Halle und Abgabe (`commands.js:348`, `378`, `1986`), Übergabe (`commands.js:1564`). | GPT-ORT-05; 6.1 | `auth.gos` behält seine Bedeutung; lokale Schritte getrennt |
| **B15** | **Neu [IST]:** Ein misslungener `attempt` meldet `status: resolved, success: false` und zählt damit als „happened“ für `needs` (`commands.js:2236`, `features.js:219–225`, `commands.js:2524`) | GPT-ORT-09 | `needs` auf einen Versuch verlangt Erfolg |
| **B16** | **[IST]:** Ein aktives Hindernis an einem Link sperrt den Weg auch außerhalb echter Dungeons (`wayRefused`/`openWay`, `world.js:3588–3668`: „barred by … which he has not got past“) | Code | Schwellensperre ist bereits deterministisch |
| **B17** | **[IST]:** Die .190-Rückkanäle werden an vier Stellen getrennt abgeleitet: Spielerzeile `NOT ARRIVED` und Zugkarte, WHERE-Kopf des nächsten Erzählers, Engine-Zeile der Prompt-Historie. Sie lösen nur bei einer abgelehnten `arrive`-Meldung mit Regel `no_go`/`passage`/`place`/`combat` aus. Meldet X eine erzählte Ankunft nicht oder verneint sie, bleibt die Abweichung für Spieler und Historie stumm. Bei `arrival_evidence` sieht der Spieler nur „ENGINE REFUSED … see #audit“. | `display.js:4`, `306–311`; `ui/model/turn_changes.js:85–121`; `host.js:339`, `726`; `world.js:2674`; `runtime.js:1357–1358` | Zugabschluss als eigene Verantwortung (4.9, L10) |

### 1.2 Widerlegte Erstbewertungen, die nicht in den Plan eingehen

- „Freier Dungeoneintritt ist auf .284 generell offen“ (Claude K2).
- „Dungeonzugehörigkeit identifiziert das Ziel“.
- „Rahmen/Enthaltensein genügt für Zielwahl, Eintritt und Anwesenheit“.
- „Ortlose Folgen nach abgelehnter Ankunft gehören zum Ursprung“. Das gilt auch für die Rückfallregel der Fassung `61bc9286` (GPT-ORT-01).
- „Ein Innenraum-Parent belegt die Außenankunft“ (Fassung `61bc9286`, GPT-ORT-02).
- „`OUT_OF_TOWN` verursacht die User23-Dublette“ und „Gildenorte umhängen“.
- Lesart von 9/70 als „neun falsche Ankünfte“; „Abgabe nach erster Reise möglich“ als User23-Soll.
- „`{scene}` → `{new}` umschreiben“ als Fix.

### 1.3 Verbindlicher Kanon

- **§2 Ankunft:** Nur autorisierte, bestätigte, chronologisch gültige `arrive` bewegen den PC; Ausnahme PULSE-Reisehalt.
- **.190 Bewegungsnachweis:** „Umfang ist kein Ziel“; „Tor ist nicht innen“; lokale Jagderkundung bleibt im Habitat; ein gemeldeter Ort entsteht erst mit zulässiger Ankunft; D2/D3.
- **.221/.245:**
  - Ein Standpunkt braucht keine Orts-ID.
  - Zimmer und Gaststube sind getrennt.
  - Hindernisse, Dungeonzugang, Reisezeit und Ereignisse gelten auf beiden Eingabewegen.
  - Folgende Standardmitglieder gehen mit.
- **.277 Ortskenntnis:** Weltbestand, Spielerwissen, Narratorwissen und Erreichbarkeit bleiben getrennt; nie ein zweiter Ort gleichen Namens.
- **§1/§4:**
  - Eine gewählte Dungeonreise kann in den ersten Abschnitt führen; eindeutige Grenzen („ich bleibe draußen“) gelten.
  - **Bei gewöhnlicher Bewegung hat im Zweifel der natürliche Spielfluss Vorrang.**
  - Keine Pflichtbestätigungen.
- **§7:** Living-Dungeon-Topologie; außerhalb echter Dungeons keine automatische Raumnavigation; ein versperrter Weg hält Alaric draußen; Eintrittsgruppe; D9.
- **ENT-57/58/311/313:** PULSE-Halt und Unterwegs-Ereignis, eine Etappe, konsistente Mitreise.
- **ENT-400/401:** Offene Händlersuche darf in einen passenden Laden führen; die ausdrücklich engere Weggrenze bleibt Beobachtungspunkt.
- **Arbeitsweise:** Eine gelegentliche erzählerische Überschreitung korrigiert der Spieler per Swipe. Sie rechtfertigt keine neue Wortliste, keinen zusätzlichen Bewegungsvalidator und keine Bestätigungsrunde.

### 1.4 Nutzerentscheidungen vom 03.12.2026 (verbindlich für diesen Plan)

| Nr. | Entscheidung | Umsetzung im Plan |
|---|---|---|
| **N1** | Plausible Standardzeiten sind akzeptiert. Keine aufwendige Sonderlogik, keine strenge Drei-Minuten-Vorgabe. Lokale Wege bleiben angemessen kurz; Reisezeit darf keine künstliche Blockade verursachen. | 4.7: lokale Schritte ohne Mindestzeit, erzählte Minuten im bestehenden Zugrahmen; Ortswechsel-Schritte behalten die heutigen Standardzeiten; eine Zeitmeldung lehnt nie eine Ankunft ab |
| **N2** | Eine Frage nach einem Händler oder dem Weg dorthin bewirkt keine Bewegung. Eine eigene aktive Händlersuche darf unmittelbar zu einem geeigneten, erreichbaren Laden und auch hineinführen. Keine zusätzliche Bestätigung; die weniger restriktive, zuverlässigere Variante. | 3.2 `search`/`exit`: Ende auf offenem Gelände oder in einem erreichbaren Gebäude, in dem X ihn drinnen zeigt; keine Passungsablehnung |
| **Priorität** | Freie, ausdrücklich gewählte Bewegungen sollen möglichst zuverlässig funktionieren. Keine zusätzlichen Verbote, Wortlautprüfungen oder kleinteiligen Sonderregeln. Echte Zugangssperren, Spielerhoheit und mechanische Integrität bleiben. Bei mehreren sicheren Varianten gilt die mit weniger Ablehnungen und Spielerzügen. | Leitprinzip L9; alle Wahlstellen in 3–5 folgen dieser Regel |
| **Spielkontinuität** | Hauptziel: Die Geschichte bricht nicht und ist nach jedem Zug sinnvoll fortsetzbar. **Akzeptiert:** gelegentliche Fehldeutung durch Planner oder Extractor, unvollständige Bewegung, ein gelegentlicher zusätzlicher Spielerzug, ein anderes plausibles Ergebnis eines historischen Falls. **Nicht akzeptiert:** stille Abweichung zwischen Erzählung und Speicherung; verworfene Ankunft samt Folgen ohne nachvollziehbare Abbildung; widersprüchliche Figuren, Gefahren, Gegenstände oder Ortsangaben nach einer Ablehnung; ein nächster Zug auf anderer Wirklichkeit; technische Reparatur durch den Spieler. | L10, Zugabschluss 4.9, Abnahme 10.1 (AK1–AK5). Ein Swipe bleibt möglich, ist aber nie nötig, um die Geschichte widerspruchsfrei zu halten. |

---

## 2. Architekturentscheidung

**Entscheidung:** Architektur B.
- Vor der Erzählung steht ein begrenzter Bewegungsbeleg je Schritt.
- Nach der Erzählung bindet ein zentraler World-Auflöser den tatsächlich erreichten Endpunkt.
- Neue Orte werden nicht vorab gebucht.
- Ortsbuch und Engine-Autorität bleiben.

**Leitprinzipien**

| Nr. | Prinzip |
|---|---|
| L1 | **Eine Entscheidung, ein Schritt.** Jede räumliche Wahl Alarics ist genau ein Schritt mit `seq` und `relation`. Ortswechsel stehen in `auth.gos`, lokale Schritte in `auth.local` (3.1). Ein Auflöser liest beide. |
| L2 | **Beziehung vor Form.** Die gewählte Beziehung bestimmt die erlaubten Enden; die Befehlsform ist nur Adaptereingabe. |
| L3 | **Geografie ist Obergrenze, nie Berechtigung.** Kein gemeinsamer Elternort legitimiert einen fremden Zielwechsel, eine fremde Tür oder einen Dungeoneintritt. |
| L4 | **Nur Belegtes zählt.** Gebucht wird die von X gemeldete, zulässige Strecke. Keine erfundene Zwischenankunft. |
| L5 | **Ein Schreiber.** Nur der Auflöser erzeugt bewegungsbedingtes `scene.moved` und `place.created`. |
| L6 | **Folgen am richtigen Aufenthalt.** Nichts entsteht am unerreichten Ort; nichts wird von dort zum PC übertragen; Gültiges am bestätigten Ort bleibt. |
| L7 | **Minimaler Modellvertrag.** Bekannte Ziele brauchen keine Zusatzangaben; neue Felder sind optional; fehlende optionale Felder lösen nie einen Reparaturaufruf aus. |
| L8 | **Bestehende Fachautoritäten bleiben:** Topologie, Tor, Gebühr, Kapazität, Fallen, PULSE, Party, Handel, Quest, Kampf, Fold. |
| L9 | **Im Zweifel durchlassen, wo es sicher ist.** Wo mehrere technisch sichere Varianten möglich sind, gilt die mit weniger Ablehnungen und weniger Spielerzügen. Keine neuen Verbote, Wortlisten oder Bestätigungen. |
| L10 | **Ein Zug, eine Wirklichkeit.** Nach jedem Zug kennen Spieler, nächster Erzähler und Prompt-Historie denselben verbindlichen Endzustand (4.9). Eine erzählte Bewegung oder Folge wird nur aus einer **Grundklasse** nicht übernommen: Mechanik (Kampf, PULSE-Halt), Zugangssperre, Dungeontopologie, Spielerhoheit (seine Grenze, anderes als das gewählte Ziel, anderes Gebiet, keine eigene Wahl), Identitätssicherheit (mehrdeutiger, nicht identifizierter oder doppelter Ort) oder fehlende Meldung (L4). Die Form, in der dieselbe Wahl gemeldet wird, ist nie allein ein Grund: Befehlsform, fehlende optionale Felder, Benennung, Granularität Standpunkt/Ort. Eine Fehldeutung des Planners führt zum sicheren Teilerfolg (3.9), nicht zum Totalverlust. Jede nicht übernommene Bewegung endet in einem gebuchten Ersatzende (sicherer Teilerfolg oder letzter bestätigter Aufenthalt). Jede Nichtübernahme wird im selben Zug abgeglichen. |

### 2.1 Bewusste Verhaltensänderungen (abschließende Liste)

Außer diesen Punkten ändert die Neuordnung kein beobachtbares Spielverhalten; jede weitere Abweichung in der Abnahme ist ein Fehler.

| Nr. | Änderung | Bisher [IST] | Richtung |
|---|---|---|---|
| V1 | Lokale Bewegung kann an einem **Außenort im Gebiet** enden: Suche und gewähltes Ziel auch an einem neu entdeckten, Annäherung am Außenort eines gebundenen Ankers | im Dungeon/Populationsland nie ein Ort (`localReach` = null) | weniger Ablehnungen |
| V2 | Globales `answer.scene` ohne Ortsautorität bei Antworten mit Ankunft | überstimmt die Ankunft | Integrität, weniger Folgeverluste |
| V3 | Suche, Sammeln und Erledigung bleiben in ihrem Gebiet: kein freiwilliger Wechsel in eine andere Siedlung, einen Dungeon oder ein fernes bekanntes Ziel | `roam` erlaubt jede Ankunft | Spielerhoheit; Gebiet großzügig (3.3) |
| V4 | Lokale Schritte ohne Mindestzeit; erzählte Wegminuten werden nicht mehr als „unbegründet“ abgelehnt | Annäherung: Wegminuten abgelehnt | N1, weniger Ablehnungen |
| V5 | Aktive Händlersuche führt auch ohne eigens formuliertes Hinausgehen direkt in einen erreichbaren, nicht geschlossenen **Betrieb** der Siedlung, in dem X ihn drinnen zeigt; kein bestimmter Warenzweig nötig | Suche allein endet mit `FINDS … nothing is entered` (`commands.js:1295–1303`); nur Ausgang + Suche (`tradeWalk`) darf in einen **passenden** Betrieb | N2, weniger Spielerzüge |
| V6 | Kürzung auf eine gemeldete Außenankunft oder einen bestehenden Schwellenknoten des Wegs, wenn danach eine unzulässige Innenankunft folgt | nur am Dungeontor (`world.js:1777–1783`) | weniger Totalablehnungen |
| V7 | Ein misslungener `attempt` erfüllt kein `needs` | zählt als geschehen (B15) | Integrität; vermeidet widersprüchliche Narratoraufträge |
| V8 | Neue Narratorzeilen je Beziehung | formabhängige, teils widersprüchliche Zeilen | Wirkung [ANNAHME]; natürliche Probe nach Freigabe |
| V9 | Zugabschluss: Jede Abweichung zwischen erzähltem und gebuchtem Endzustand erscheint dreifach: im selben Zug als Spielerzeile mit Grund, im nächsten Zug als WHERE mit Brücke, und in der Prompt-Historie. Das gilt auch ohne abgelehnte `arrive`-Meldung. | nur bei abgelehnter `arrive`-Meldung mit Regel aus `NOT_ARRIVED_RULES`, getrennt abgeleitet (B17) | Spielkontinuität (L10) |

Gestrichen gegenüber Fassung `61bc9286`: die Verschärfung „Halt in Siedlungen nur auf offenem Gelände“. Das bestehende `otherShop` (ein anderer Laden statt des gewählten) bleibt unverändert.

---

## 3. Begriffe und Datenverträge

### 3.1 Bewegungsschritt und zwei typisierte Listen

**[IST]**
- `outcome.auth.gos[]` ist der swipe-stabile Ortswechsel-Schritt am Spielerzug (`turn.js:32–45`, `130`) mit `stepFields` (`movement.js:41–56`).
- Daneben liegen `auth.approach` (ein Objekt), `auth.tradeWalk`, `auth.continuation` und `auth.roam`.

**[PLAN]**

| Liste | Inhalt | Bedeutung für Leser |
|---|---|---|
| `auth.gos` | **Ortswechsel-Schritte:** Ziel ist eine Orts-ID, ein neu benanntes Ziel außerhalb des aktuellen Gebiets, ein Dungeonabschnitt, der Austritt in die Umgebung (`exit`) oder die Weiterreise (`continue`) | **unverändert** wie heute: Reise, Etappe, `afterTravel`, Zeitstandards, Halle, Übergabe (6.1) |
| `auth.local` | **Lokale Schritte:** Ziel ist ein Standpunkt, ein Anker oder ein Suchzweck **im aktuellen Gebiet** (`approach`, `search`, `reach`/`enter` zu einem Anker, Fokus oder neu benannten Ziel im Gebiet) | ersetzt `auth.approach` und die Ortswirkung von `auth.roam`; löst kein `afterTravel`, keine Etappe, keinen Reisehalt und keine Mindestzeit aus |

Beide Listen sind disjunkt. Es gibt keine doppelte Information. Die Einordnung ist deterministisch: Ein Schritt ist lokal, wenn sein Ziel im aktuellen Gebiet (3.3) liegt und keine Orts-ID außerhalb davon ist.

**Gemeinsame Felder je Schritt**

| Feld | Bedeutung | Quelle |
|---|---|---|
| `seq` | Nummer der Spieleraktion | Planner/HUD |
| `relation` | gewählte Beziehung (3.2); immer gesetzt | Planner (E3), HUD, sonst Adapter (3.9) |
| `mark` | ID eines zuvor gezeigten Ankers (3.4) | Planner (E3); sonst Eindeutigkeitsregel |
| `focus` | Spielerworte für einen Standpunkt (ersetzt `auth.approach.focus`) | Planner `to.scene` |
| `search` | `{seq, trades?, open?}`: verknüpfte Such-/Handelsaktivität; ersetzt `auth.tradeWalk` | Engine (bestehendes `shopSearch`/FINDS) |
| `after`, `guide` | bedingte bzw. geführte Bewegung (ersetzt `travel_frame`) | Planner (E3) |
| `scope` | Gebiet, in dem ein neuer Ort dieses Schritts liegen darf (3.3) | Engine |
| `with`, `along`, `solo`, `followers`, `manner`, `sneak` | Begleiter und Vorgehen wie heute | Engine (`stepCompany`) |

Die bisherigen Ortswechsel-Felder (`to`, `name`, `newName`, `hall`, `mode`, `enter`, `meant`, `section`, `stop`, `back`, `journey`, `intent`, `guild_candidate`) bleiben unverändert. `auth.go` bleibt der letzte Ortswechsel-Schritt (Leser: `state.js:226–229`, Firewall).

**Ursprung** eines Schritts:
- bei der Autorisierung `scene.at` oder das geplante Ziel des vorherigen Schritts (nur für Vorschau und Narratorzeile);
- in World der **gebuchte** Aufenthalt nach dem letzten tatsächlich erreichten früheren Schritt (4.6).

**Entfällt nach Übernahme:**
- `auth.approach`, `auth.tradeWalk`, `auth.continuation`: E1–E3 überführt, E4a/E4b entfernt;
- die Ortswirkung von `auth.roam`: ab E1; `roam` bleibt für Erkundungsanzeige und Suchquittung (`context.js:1380`, `runtime.js:1194`);
- `go.within`: E3;
- `go.way_in`/`gateFirst`: E2.

`auth.c` bleibt am Container `auth`. Es wird unabhängig von der Zahl der Schritte gesetzt (`commands.js:2366`); die Invariante steht in 4.8.

**Keine gespeicherten Enden.** Die erlaubten Enden berechnet World aus Schritt und aktuellem Zustand.

### 3.2 Beziehungen und erlaubte Enden

**Außenort-Regel für lokale Schritte (R3, R4)**

Meldet X für einen lokalen Schritt die Ankunft an einem **neuen Außenort** (3.5) im Gebiet (3.3), mit Erzählbeleg (`arrive.evidence` in der Antwort, `narratedEvent`), gilt je Beziehung:

| Beziehung | Wann der neue Außenort gebucht wird |
|---|---|
| `search`, `reach`/`enter` mit gewähltem Ziel (Fokus, Anker oder neu benanntes Ziel) | **gebundener Anker:** Planner-`mark`; X-`realizes` eines offenen Ankers des Gebiets; oder genau ein offener Anker im Gebiet. **Ohne Anker:** offene Entdeckung, neuer ungebundener Ort als Kind des Gebiets (GPT-ORT-03). |
| `approach` (Standpunkt, ausdrückliche Grenze) | **nur** am Außenort eines gebundenen Ankers: Planner-`mark` oder genau ein offener Anker im Gebiet. Sonst bleibt es beim Standpunkt; ein anderer neu erzählter Ort wird nicht zur PC-Position (R3), und seine Folgen gelten nach 5.3. |

**Für alle Beziehungen:**
- Nennt X einen **anderen** offenen Anker als den vom Planner gewählten, wird die Ankunft abgelehnt (anderes Ziel als gewählt).
- Der Rückfall „genau ein offener Anker“ gilt nur im Gebiet (3.3) und nie gegen einen ausdrücklich anderen Fokus. Schutzfall ist T12; nach E3 bindet `mark` (GPT-Abschlussprüfung, R3-Hinweis).
- **Ein Endort je Schritt (R4):**
  - Je Schritt entsteht höchstens **ein ungebundener** neuer Ort: der Endort, also die letzte so gemeldete Ankunft des Schritts.
  - Weitere Ankünfte desselben Schritts werden nur an bestehenden Orten (auf dem Weg, `allowedArrival`) oder an gebundenen Ankern gebucht.
  - Weitere ungebundene neue Orte desselben Schritts werden nicht angelegt; ihre Folgen gelten nach 5.3.

| `relation` | Spielerhandlung | Liste | Erlaubte Enden (zusätzlich: am Ursprung bleiben) | Nie |
|---|---|---|---|---|
| `approach` | **ausdrückliche Grenze oder Standpunkt:** zum Tresen, näher an den Hügel, „bis zur Tür“, „ich bleibe draußen“ | `local` | Standpunkt am Ursprung; Außenort eines gebundenen Ankers (Außenort-Regel) | Innenraum oder Gebäude-Inneres, auch eines identifizierten Ziels; ungebundener neuer Ort; anderes Gebiet; Dungeonabschnitt |
| `reach` | **ein Ziel aufsuchen** (Standard für „ich gehe zu …“) | `gos` bei Orts-ID/fernem Ziel, sonst `local` | **Orts-ID/fernes Ziel:** wie heute `allowedArrival` (`movement.js:282–322`), Dungeonregel wie heute (Kanon §1); `otherShop` bleibt. **Anker oder Fokus im Gebiet:** Außenort nach der Außenort-Regel; bei **identifiziertem** Ziel (Anker, Orts-ID) zusätzlich der Innenraum direkt hinter dessen Schwelle, wenn der Zugang offen ist (`wayRefused`) | Innenraum eines nicht identifizierten Fokus (Hinterzimmer statt Tresen); Ersatzziel |
| `enter` | **Zugang überschreiten** | wie `reach` | wie `reach` mit identifiziertem Ziel: Innenseite; die Außenseite gilt als Halt davor | wie `reach` |
| `exit` | **hinaus** aus Gebäude, Raum oder Abschnitt; auch die aktive Händlersuche aus einem Gebäude heraus (R1) | `gos` | Umgebung: Elternkette bis zur Siedlung, offenes Gelände; mit verknüpfter Händlersuche (`search`) zusätzlich **ein erreichbarer Betrieb** der Siedlung, in dem X ihn drinnen zeigt (N2, R1) | andere Siedlung; Privatgebäude als Handelsziel |
| `search` | **aktive lokale Suche/Spur:** Spur folgen, Habitat erkunden, im Freien aktiv einen Händler suchen | `local` | Standpunkt im Gebiet; ein Außenort nach der Außenort-Regel; bei Händlersuche in einer Siedlung zusätzlich **ein erreichbarer Betrieb**, in dem X ihn drinnen zeigt (N2, R1) | anderes Gebiet, Dungeonteil, ferner bekannter Ort; Privatgebäude als Handelsziel |
| `continue` | Weiterreise auf gespeicherter Reise/Absicht | `gos` | wie heute | – |

**Erreichbarer Betrieb (N2, R1).** Ein Innenende einer Händlersuche wird gebucht, wenn zwei Bedingungen gelten:
- **Betrieb (P1):** Der Ort ist im **strukturierten X-Bericht der ganzen Antwort** als Geschäft belegt. Geprüft wird vor der Ortsanlage, nicht am bis dahin gefalteten Zustand. Als Beleg gilt jedes dieser Zeichen:
  - eine dort eingeführte oder anwesende Person mit Händler- oder Gewerberolle, nach den bestehenden Begriffen `trades[].words` und `shop_words` der Inhaltskonfiguration (`content/rules.json:488`);
  - ein Angebot oder Handel dort;
  - ein Ortsname nach diesen Begriffen.

  `placeTrade` (`settlement.js:124`) ist laut eigener Beschreibung eine Anzeigefunktion und gilt nur als zusätzliches positives Zeichen. Ein **beliebiger** Betrieb genügt; ein bestimmter Warenzweig ist nicht nötig (N2). Es entsteht keine neue Wortliste.
- **Erreichbar:** Es besteht keine **echte Sperre**, also kein geschlossener Betrieb laut bestehender Öffnungslogik und kein aktives Hindernis am Zugang (`wayRefused`).

Ist eine der Bedingungen nicht erfüllt, gilt die Kürzung auf den bestehenden Außenknoten (3.5/2: die Siedlung bzw. das offene Gelände, in das er hinausging), heute `tradeWalkEnd` → „out“. Ein Privatgebäude wird so nicht zum Geschäftsbesuch.

**Aktive Händlersuche als Schritt (R1).** Eine vom Handler als gewöhnliche Handelssuche erkannte Suche (`shopSearch`/`findTrades`, `commands.js:1295–1303`) erzeugt **vor** ihrem heutigen frühen Rücksprung genau einen Bewegungsschritt:
- aus einem Gebäude: `exit` mit verknüpftem `search` (Liste `gos`, wie der heutige Handelsweg);
- auf offenem Gelände der Siedlung: lokales `search`.

Eine engere Grenze der Spielerwahl (`approach`, „nur auf die Straße“, ENT-401) bleibt maßgeblich. Suchzeit und PULSE fallen einmal an, wie heute. Ein misslungener oder abgebrochener Handler erzeugt keinen Schritt.

**Keine Bewegung (N2/D3).** Kein Schritt entsteht bei:
- einer Frage nach einem Händler oder Weg;
- Zahlung oder Nähe allein;
- einer Zustimmung einer NPC.

Das ist Planner-Semantik: kein Befehl, wie heute.

**Durchquerung** ist keine eigene Beziehung. Durchquerte Orte sind Route (`THE WAY`, Fallen in Wegreihenfolge, Abschnittsfolge).

### 3.3 Gebiet (`scope`) – Obergrenze

`scopeOf(state, step)` [PLAN] ersetzt `localReach`/`localRestricted`. Die Grenzen sind großzügig (L9) und schützen nur vor neuen freiwilligen Zielen.

| Ursprung | Gebiet lokaler Schritte | Gebiet `exit` |
|---|---|---|
| echter Dungeon | aktueller Abschnitt: nur Standpunkt (Wege nach Topologie als `reach`) | Rückweg nach Topologie |
| Populationsland (Habitat in der Abstammung) | das Habitat mit allen Unterorten | – |
| Gebäude in einer Siedlung | das Gebäude: Standpunkt; Händlersuche → `exit` | die Siedlung |
| offenes Gelände einer Siedlung | die Siedlung | die Siedlung |
| freies Land (`wilderness`/`realm`) | der aktuelle Ort und neue Außenorte desselben Reichs, die keine Siedlung, kein Dungeonteil und kein bekannter Ort anderswo sind | – |

Für Ortswechsel-Schritte gilt `scope` wie heute aus `stepFields`.

### 3.4 Anker (Code: `mark`)

Ein **Anker** ist ein strukturierter Hinweis auf etwas Gezeigtes, das noch **keinen Ort** hat.

| Quelle | Rolle | Verweis |
|---|---|---|
| offener `thread` der Art `sign` mit Fundort im Gebiet | **verwirklichbarer Anker**: ein neuer Ort kann ihn genau einmal verwirklichen | `mark: thread.…` / `realizes: thread.…` |
| `link`/Passage vom aktuellen Ort | **kein** Anker: Ziel ist der vorhandene Endpunkt-Ort (Orts-ID) | `to: <Endpunkt-ID>` |
| bekannter, unbesuchter Ort (`known: reported`) | **kein** Anker: Ziel über seine ID | `to: <ID>` |
| `feature` (Hindernis/Gefahr) | **kein** Ziel: Gegenstand eines `attempt`; ein Feature am Link sperrt die Schwelle (B16) | `attempt.feature` |

**Fundort.** **[PLAN]** Beim `thread.set` eines neuen `sign`-Threads speichert die Engine `seen_at = scene.at`. Ein vorhandenes `recall_at` hat Vorrang.

**Katalog [PLAN].** Die Zeile `MARKS (shown before, no place yet; a way to one names its id): …` geht an P und X. Sie enthält die offenen `sign`-Anker des aktuellen Gebiets.

Das Darstellungslimit kürzt nur die Anzeige. Wie im Kanon (.281, Verzeichniskappen) bleibt jeder offene Anker per ID auflösbar. Orte und Links stehen unverändert in `PLACES`/`EXITS` und werden nicht verdrängt.

**Bindung genau einmal.**
- Ein Ort verwirklicht höchstens einen Anker, ein Anker höchstens einen Ort.
- `realizes` ist Feld von `place.created`; eine Revision entfernt beides gemeinsam.
- Ein bereits verwirklichter Anker führt zu seinem Ort (keine Dublette).
- Ein `realizes`, das kein offener Anker des Gebiets ist, wird ignoriert. Der Ort gilt dann als offene Entdeckung, außer der Planner hat einen anderen Anker gewählt (3.2).

**Getrennt bleiben [IST]:**
- gemeldet: `known: reported`, `place.reported`;
- sichtbar: Anker, Link, `sight_at`;
- besucht: `scene.moved`, `visited`.

Ein Anker erzeugt weder Ort noch HUD-Ziel noch NPC.

### 3.5 Seiten, Schwellen und tatsächliche Ankunft

**Seitenfunktion `sideOf(state, place)` [PLAN, GPT-ORT-07]**

| Ort | Seite |
|---|---|
| `interior`, Dungeonabschnitt | innen |
| `site` mit `open === false` | innen (Gebäude) |
| `site` mit `open === true` | außen (Platz, Markt, Kai, Hof) |
| `site` ohne `open` **in einer Siedlung** | innen (Gebäude; heutige Bedeutung von Läden und Hallen) |
| `site` ohne `open` **außerhalb einer Siedlung** | außen (Stätte im Land: Baumund, Furt, Ruinengelände) |
| `wilderness`, `settlement`, `district`, `realm`, `region`, Dungeonwurzel (= Tor) | außen |

**Schwellen**
- Eine Schwelle ist ein `link` zwischen einem Außen- und einem Innenknoten. Oder sie ist der Zugang von offenem Gelände in ein Gebäude, das Kind dieses Geländes ist (implizite Tür).
- Ein aktives Hindernis am Link sperrt (B16).
- **[PLAN]** X meldet `open` für **jede** neue Stätte, nicht nur in Siedlungen (3.6).

| Fall | Spielerwahl | Gebucht wird |
|---|---|---|
| nur wahrnehmen | kein Schritt | nichts am Ziel; X darf Anker (`sign`), `passage`/`link`, `place.reported` melden |
| sich nähern | `approach` | Standpunkt oder Außenort |
| Eingang erreichen | `approach`, oder `reach`/`enter` mit Halt | Außenort; Hindernis und Gefahr am Eingang bleiben dort |
| Zugang überschreiten | `reach`/`enter` mit identifiziertem Ziel | Innenknoten, wenn X die Innenankunft meldet und `wayRefused` den Weg frei sieht (Link offen; Tor: Gebühr, Kapazität, Siegel; erster Abschnitt) |
| aufgehalten | wie oben, X meldet Halt | Außenort, wenn gemeldet; sonst bleibt der letzte bestätigte Aufenthalt |

**Kürzung jenseits der Berechtigung [PLAN, GPT-ORT-02]**

Meldet X eine Ankunft jenseits der erlaubten Enden (Innenraum bei `approach`, gesperrter Zugang, nicht identifiziertes Inneres), gilt in dieser Reihenfolge:

1. **Gemeldete Außenankunft desselben Schritts:** Die letzte erlaubte, tatsächlich gemeldete Ankunft wird gebucht; die spätere wird mit `passage` abgelehnt.
2. **Bestehender Schwellenknoten des gewählten Wegs:** Liegt die gemeldete Innenankunft unmittelbar hinter einem **bereits bestehenden** Außenknoten, der Ziel oder Route des Schritts ist, wird dieser gebucht. Gemeint sind ein bekanntes Tor, ein bereits angelegter Baumund oder bei `exit` die Siedlung. Das ist das heutige Torverhalten (`world.js:1777–1783`, „he did reach the gate … he did not go in“) und das heutige `tradeWalkEnd`-„out“.
3. **Sonst** bleibt der letzte bestätigte Aufenthalt. Ein nur als `parent` angegebener neuer Außenort ist **kein** Beleg einer Außenankunft; er darf höchstens als `place.reported`/Anker bestehen bleiben.
4. Folgen nach der abgelehnten Ankunft: 5.3.

**Dungeon [IST, bleibt].**
- Wurzel = Tor.
- `gateCheck` (`living.js:737`) prüft Gebühr mit Zustimmung, Kapazität und Eintrittsgruppe.
- Abschnitte nur nach Topologie; erzählte Räume und Nebenzugänge werden abgelehnt; Fallen und Begegnungen in Wegreihenfolge.
- **[PLAN]** Für einen Schritt zu Dungeon D ist die **Tor-ID** der einzige Eingang; X nennt sie (Katalogzeile `Its access (…) is <root>` besteht, `movement.js:74–100`).
- Die Aliasbindung (`reportPlaceIdentity`) bleibt bis E4a als Rückfall mit Diagnose.

### 3.6 Extractor-Vertrag (GPT-ORT-06)

**[IST]**
- `content/deltas.json:178–202` definiert `arrive = {evidence, after, at, forced_by, with, open}`; `open` ist beschrieben „nur für neue Stätten in einer Siedlung“.
- `deltas.json:55–62` definiert `expected.approach = {standpoint}` und `expected.go = {arrived}`.
- `extract.js:129–144` (`EXPECTED_SHAPES`) und `extract.js:152–168` (Schema aus `vocab.deltas`) erzeugen daraus Schema und Prompt (`fieldList`).

**[PLAN] Änderungen an der maßgeblichen Quelle `content/deltas.json`** und den abgeleiteten Stellen:

| Feld | Ort | Typ | Bedeutung | Fehlt oder falsch |
|---|---|---|---|---|
| `realizes` | `arrive` | `string \| null` | ID eines offenen `MARKS`-Ankers, den dieser neue Ort verwirklicht | fehlt: Außenort-Regel (3.2); kein offener Anker: ignoriert |
| `step` | `arrive` | `integer \| null` | Nummer der PLAYER ACTION, zu der diese Ankunft gehört; **nur** nötig, wenn die Antwort mehrere Bewegungsschritte enthält | fehlt: Zuordnungsregel (4.2); unbekannte Nummer: ignoriert |
| `open` | `arrive` | `boolean \| null` (vorhanden) | Beschreibung erweitert: für **jede** neue Stätte; true = offenes Gelände/draußen, false = Gebäude/Raum | fehlt: Seitenfunktion nach Art und Siedlung (3.5) |
| `at` | `expected.approach` | `place-ref \| null` | erreichter Außenort, falls die Antwort ihn als eigenen Ort zeigt | fehlt: Zuordnung über `arrive` |

Die Prompttexte entstehen über `fieldList` automatisch aus `deltas.json`. Hinzu kommen vier Regelsätze in `FORMAT_RULES` (`extract.js:196`, `202`, `206`):
1. „An arrive at a building, room or interior only when the reply has him inside it; at its door he is at the surrounding place.“
2. „A new place that is what a MARKS entry showed: realizes = that id. A dungeon's access is the dungeon's own id.“
3. „Each stop with arrive in story order; when the reply has several movement steps, give step.“
4. „Leave the top-level scene null; a delta's scene only for a place other than his current stop.“

Keine neuen Pflichtfelder und keine neuen `expected`-Schlüssel. `complete` (`extract.js:337 ff.`) bleibt auf den bisherigen Schlüsseln. Archivantworten bleiben vollständig, und es entsteht kein Reparaturaufruf allein wegen der neuen Felder (T7).

### 3.7 Narratorzeile

**[PLAN]** `moveLine(state, step)` (`commands.js`) erzeugt genau eine Zeile je Schritt aus Beziehung und Enden. Die Zeile verspricht nie mehr als World übernimmt und verbietet nie weniger.

| `relation` | Zeilenkern |
|---|---|
| `approach` | `LOCAL APPROACH — <focus/mark>: he may get there and stand at it; going in or through is not this step.` |
| `reach`/`enter` lokal (Anker) | `GOES — to <mark text>: show where he actually gets – up to it, or in through its way if nothing stops him.` |
| `search` | `SEARCHES — <his words> around <scope>: it may lead him to one place of it, or into a business that is open; no other area.` |
| Händlersuche (`FINDS`) | heutiger `FINDS`-Text ohne „nothing is entered“: „he may stop and choose, or go into a business that is open; nothing is bought or sold yet“; dieselben Enden wie `search`/`exit` (R1, P1) |
| `exit` | heutiger Handelswegtext (`commands.js:2588`), ergänzt um „or into a business that is open“ |
| `reach`/`continue` (Ortswechsel) | heutige `GOES`/`CONTINUES`-Zeilen |

Bestehende Zusätze bleiben: `THE WAY`, PULSE, Tor, Gebühr, Fallen, `KNOWN AT`, `SNEAKING TRAVEL`.

### 3.8 Bindung an Spielerzug und Revision [IST, bleibt]

- Die Schritte sind Teil von `outcome.recorded` (`turn.js:130`) und an `input_hash` gebunden.
- Swipe und Regenerate verwenden sie wieder (`runtime.js:858–860`).
- Antwortbuchungen hängen an der Generation (`revisions.js:19`, `56`; `world_jobs.js`). Ein Swipe-Wechsel entfernt Ort und Ankerbindung mit seinen Events.
- `persistView` (`persist_view.js:25`) muss `auth.local`, `relation`, `mark`, `focus`, `search`, `after`, `guide`, `place.realizes`, `thread.seen_at` und den Zugabschluss `end` der Antwort (4.9) erhalten. Die verdichtete Antwort zeigt dieselbe Spielerzeile (Test E1).

### 3.9 Adapter für heutige Formen (bis E4b)

| Heutige Form | Schritt |
|---|---|
| `go.to {scene}` (± `within` der eigenen Linie) | `local`, `approach`, `focus`; `mark` nach Eindeutigkeitsregel |
| `go.to {scene}` + `within` fremder Ort | bleibt `CANNOT GO` (`commands.js:954`) |
| `go.to {new}` + `within` = Habitat | `local`, `search`, `scope` = Habitat |
| `go.to {new}` | `gos`, `reach` (wie heute) |
| `go.to <id>` | `gos`, `reach`; Dungeonwurzel: `enter`, wenn heute `entersThisDungeon` greift; `approach` (Ziel Tor) bei heutigem `way_in` |
| `go.to {new:"on"}` im Dungeon | `gos`, `reach` (Abschnittsvorschau) |
| `activity search/gather/errand` ohne GO | `local`, `search`, `scope` nach 3.3 |
| `activity search` als gewöhnliche Handelssuche (`shopSearch`) ohne GO | aus einem Gebäude: `gos`, `exit` + `search`; im Freien: `local`, `search` (R1) |
| Annäherung oder GO zur Siedlung + Händlersuche (heute `tradeWalk`) | `gos`, `exit` mit `search` |
| `journey.continue`, Absicht, `approaching` | `gos`, `continue` |
| HUD `go`, `gate`, `enter`, `continue`, Abschnitt | `reach`, `approach` (Tor), `enter`, `continue`, `reach`, ausdrücklich gesetzt |
| `reportedContinuation` (Planner ohne Schritt) | erzeugt bis E4b einen `local`-/`gos`-Schritt für den Auflöser statt selbst zu buchen (keine eigene Schreibwirkung) |

Ein Adapter gewinnt keine Bedeutung zurück, die der Planner verloren hat. Aus `{scene:"den mouth"}` wird kein Eintritt. Die verengte Lesart wird aber als **sicherer Teilerfolg** gebucht: Außenort, Hindernis, Passage. Abschnitt 7.2 nennt, wann der Planner selbst geändert werden muss.

---

## 4. Der World-Auflöser

### 4.1 Ablauf je Antwort

| Phase | Inhalt | Modul |
|---|---|---|
| 0 Parser | Schema, weiche Referenzen, Namensgleichheit innerhalb der Antwort; **keine** Ortsentscheidung | `extract.js:711 ff.` |
| 1 Schrittzuordnung | jede nicht erzwungene `arrive` → Schritt (4.2) | `movement.js` `stepEnds` (ersetzt `reportedEndpoints` in der Zuordnung) |
| 2 Deltas in Erzählfolge | `arrive` → `resolveArrival` (4.3); sonst Szenenbindung (5) | `world.js:1530 ff.` |
| 3 Abschluss | Standpunkt (`scene.focus`) aus `expected.approach.standpoint`; Zeit (4.7); Stealth; Quest-Latch; Zugabschluss `end` (4.9); Diagnose `moves` in `extract.applied` | `world.js`, `objectives.js:120` |

### 4.2 Schrittzuordnung (GPT-ORT-04)

**[IST]** Ein `arrive` trägt nur die Delta-`seq`. Die Zuordnung zu Spielerschritten geschieht verteilt: `reportedEndpoints`, `goStepAt`, `startOf`/`startReached` (`world.js:1409–1420`), `expected[seq].at`. Spielerschritt-IDs und Delta-`seq` sind getrennte Nummernräume (`extract.js:150–162`).

**[PLAN] Zuordnung nur aus positiven Belegen (R2), in dieser Reihenfolge:**
1. `arrive.step` ist gegeben und benennt einen Bewegungsschritt → dieser.
2. `expected[k].at` bezeichnet diesen Ort (Ortswechsel oder Annäherung) → Schritt k.
3. Bekannter Zielbezug: Der Ort ist Ziel, Anker (`realizes`/`mark`) oder Abschnitt genau eines Schritts → dieser.
4. Genau ein Schritt hat den Ort unter seinen erlaubten Enden → dieser.
5. **Ausschluss statt Tie-Break:**
   - Die Erzählfolge ist **monoton**: Eine spätere Ankunft gehört nie zu einem früheren Schritt als die vorige.
   - Ein Schritt, dessen Vorbedingung (`needs`, gebuchter Vorhalt) nicht erfüllt ist, scheidet aus.
   - Bleibt danach genau einer übrig → dieser.
6. **Weiter mehrdeutig (P2):**
   - Erlauben **alle** verbleibenden Schritte diesen Ort einschließlich Zugang, wird die **Ankunft** gebucht.
   - Schrittgebundene Folgen gelten nur, soweit sie allen verbleibenden Schritten gemeinsam und von der Erzählung belegt sind. Gemeint sind Begleiter, Zeit- und PULSE-Folgen und Bedingungen.
   - **Kein** Schritt erhält eine Gutschrift: keine `expected`-Quittung, kein Konditional (Zahlung, Übergabe, Abgabe am Ziel), keine Zielerreichung, kein `reachedGoals`.
   - Was die Erzählung darüber hinaus zeigt, bleibt ungebucht und erscheint im Zugabschluss (4.9). Ein Beispiel ist ein Begleiter, den nur ein Kandidat mitnimmt.
   - Die Diagnose vermerkt die Mehrdeutigkeit.
   - Erlaubt nicht jeder verbleibende Schritt den Ort, gibt es keine Ankunft; es gilt der letzte gesicherte Aufenthalt, und unabhängige Folgen bleiben (5.3).
7. Keiner passt → Kürzung (3.5) oder Ablehnung.

Bei einer Antwort mit nur einem Bewegungsschritt greift sofort Regel 4. X braucht dann kein `step`, und der Vertrag bleibt so einfach wie heute. Es gibt keine zusätzlichen Modellaufrufe.

### 4.3 Entscheidung je `arrive` (`resolveArrival`)

| Schritt | Prüfung | Heutige Quelle |
|---|---|---|
| a | Kampf aktiv → `combat` | `world.js:1666` |
| b | PULSE-Halt der Etappe (nur Ortswechsel-Schritte) | `world.js:1676–1700` |
| c | Identität (4.4) | `resolvePlace`, `place_book.js:99`, `place_refs.js:18` |
| d | erlaubtes Ende des zugeordneten Schritts (3.2), sonst Kürzung (3.5) | `allowedArrival` (`movement.js:282`), erweitert |
| e | Topologie und Zugang: `wayRefused`, `viaStop`, Fallen-Halt | `world.js:3588`, `3581` |
| f | Ortsanlage erst jetzt (`place.created` + `realizes`, `link.set` dieser Ankunft) | `unmake` (`world.js:1704–1711`) |
| g | Begleiter des Schritts (`stepCompany`/`companions`), Eintrittsgruppe am Tor | `commands.js:451`, `world.js:3361` |
| h | Buchung über `bookArrival` (4.5) | `arriveThrough` (`world.js:3769`) |
| i | Zeit (4.7); Fallen- und Feature-Folgen als bestehende Konditionale | `world.js:2700–2767` |

### 4.4 Identitätsregeln

| Regel | Inhalt |
|---|---|
| I1 | Eine bekannte ID (von X genannt oder über Ortsbuch/Namen aufgelöst) ist dieser Ort; nie ein zweiter Ort gleichen Namens (.277). Das gilt auch für offene Entdeckungen: Gleicher Name und gleicher Elternort ergeben denselben Ort. |
| I2 | Im echten Dungeon nur Topologie. |
| I3 | Tor = Dungeonwurzel; `arrive.at = <root>` oder `realizes = <root>` ist das Tor; Aliasbindung als Rückfall bis E4a. |
| I4 | Anker: Anlage oder Wiederverwendung genau einmal (3.4). |
| I5 | Ein fehlender Elternort kommt aus gebundenem Ziel, Anker oder `scope`. Ein **ausdrücklich widersprechender** Elternort (fremde Siedlung, fremdes Gebiet, Dungeon) macht die Zuordnung ungültig, kein Umhängen. |
| I6 | Die Seite muss zur Beziehung passen (3.5), sonst Kürzung oder Ablehnung. |
| I7 | Mehrdeutige Kandidaten nach der Antwort: letzter sicherer Punkt, keine Rückfrage. Rückfragen gibt es nur vor der Erzählung für vom Spieler genannte mehrdeutige Ziele (`CLARIFY`, wie heute). |

### 4.5 Ein Schreiber: `bookArrival`

**[PLAN]** `bookArrival(step, placeId, {party, why})` ist die einzige Stelle, die bewegungsbedingtes `scene.moved` erzeugt. Aufrufer:
- `resolveArrival`;
- PULSE-Halt und Unterwegspunkt (`bookLegPoint`, `world.js:1477`);
- belegter Zwang (`forced_by`, eigene Autorität);
- Kürzung.

Engine-Befehle außerhalb der Antwort (Return Stone, Lagerwechsel) bleiben in ihren Handlern. `expected`, `answer.scene`, `arrive.at` und `reportedEndpoints` sind nur noch Eingaben.

### 4.6 Folgeschritte, Bedingungen und gebuchter Zwischenstand (GPT-ORT-04, -09)

**[IST]**
- `needs` wird vor der Erzählung über `happened` geprüft (`commands.js:2421–2532`).
- `afterTravel` verschiebt Handels-, Abgabe- und Übergabeschritte nach einem Ortswechsel auf die bestätigte Ankunft (`commands.js:2474–2500`, Konditionale, `decision.opened`).
- World liest `startOf`/`startReached` (`world.js:1410–1413`).

**[PLAN]**
1. **Vor der Erzählung** bleibt alles wie heute. Nur lokale Schritte lösen kein `afterTravel` aus, weil sie nicht in `auth.gos` stehen (B14).
2. **Versuch und Abhängige (V7):** Ein `attempt` mit `success: false` zählt nicht als geschehen für `needs`. Ein Bewegungsschritt, der den Versuch braucht, wird vor der Erzählung als `NOT DONE` gemeldet. Unabhängig davon sperrt das aktive Hindernis den Link in World (B16). Eine erzählte Passage am Hindernis vorbei bucht nie den Innenraum.
3. **In World** ist der Ursprung von Schritt i der gebuchte Aufenthalt nach dem letzten tatsächlich erreichten früheren Schritt. Ob seine Ankunft erlaubt ist, prüft World von dort aus.
4. **Konditionale** (Zahlung, Übergabe, Abgabe am Ziel, Kauf am Ziel) gelten nur, wenn **ihr** Schritt gebucht wurde. Fällt Schritt 1 aus, bucht Schritt 2 weder Verkäufer noch Quest- oder Kampfzustand am Ziel als eingetreten (T4).
5. **Unabhängige Handlungen** am Start (Übergabe vor Abgang, Gespräch) bleiben bestehen.
6. **`after`/`guide`** (E3): Die Ankunft gilt nur mit dem Beleg `arrive.after` (bestehendes Feld) bzw. mit dem tatsächlichen Mitgehen des Führers (`with`).

### 4.7 Reihenfolge der Weltfolgen und Zeit (N1)

**Reihenfolge innerhalb einer Ankunft:**
1. Halt
2. Identität
3. Ende
4. Zugang
5. Ortsanlage
6. Begleiter
7. `scene.moved`
8. Zeit
9. Fallen- und Feature-Folgen
10. Folgen dieses Aufenthalts in Erzählfolge

Figuren entstehen am Aufenthalt ihrer Stelle; ein Angriff bleibt eigene Autorität (`attack_commitment`).

**Zeit (N1, ohne Sonderlogik)**

| Schritt | Zeitregel |
|---|---|
| Ortswechsel (`gos`) | **unverändert:** Etappenzeit, Standards `go_min_same_settlement` (15) und `go_min_elsewhere` (60) (`content/rules.json:571–572`), Regeneration nach .219, Handelsweg wie heute |
| lokal (`local`) | **keine Mindestzeit.** Erzählte Minuten (`time`, auch `during: travel`) werden wie Erzählzeit im bestehenden Zugrahmen (`default_cap_min`) angenommen; ohne erzählte Minuten entsteht keine zusätzliche Zeit. Die Suchzeit einer Aktivität bleibt ihre eigene, vor der Erzählung gebuchte Zeit. |
| allgemein | Eine abgelehnte oder gekappte Zeitmeldung lehnt **nie** eine Ankunft ab (Zeit ist eigene Autorität) |

**PULSE:** unverändert je Liste. Lokale Schritte behalten die Szenen- bzw. Such-Exposition der heutigen Formen; Ortswechsel behalten Etappen und Halt. Die RNG-Folge der Adapterformen bleibt gleich (10.4).

### 4.8 Invariante Schutzpfad

**[IST]** Die Szenenschutzregeln hängen an `cPath = !!(auth.c || outcome.c)` (`world.js:422`; 53 Bedingungen).

**[PLAN]**
- `auth.c` bleibt unabhängig von Zahl und Art der Schritte gesetzt.
- Ein Dauertest prüft je Bewegungsform zwei Dinge: Auf Ruleset 2 mit Planner-Pfad ist `auth.c === true` gespeichert. Eine Ankunft ohne Berechtigung bucht keine Folge am unerreichten Ort (Claude-Gegenreview P3, Varianten 3/4).
- `validate.js` meldet in der Diagnose Ruleset-2-Züge mit Schritten, aber ohne `c`.

### 4.9 Zugabschluss: ein Endzustand für Spieler, Erzähler und Historie (L10)

**[IST, .190]** Es gibt drei Rückkanäle:
- **Spieler:** `NOT ARRIVED — Alaric remains at …` (`display.js:306–311`); in der Zugkarte „Nicht angekommen“ bzw. „Reise unterbrochen“ (`ui/model/turn_changes.js:85–121`).
- **Nächster Erzähler:** WHERE-Kopf „The last reply's … was not reached“ (`context.js:1669–1701`, Quelle `host.js:339`) und der Pflichtblock `CORRECTIONS` (`context.js:1336–1340`).
- **Prompt-Historie:** Engine-Zeile `historyMark` (`host.js:726`).

Alle drei werden getrennt abgeleitet und lösen nur bei einer abgelehnten `arrive`-Meldung mit Regel aus `NOT_ARRIVED_RULES` aus (`display.js:4`). Die Zugkarte meldet daneben nur nicht erreichte Ortswechsel mit Orts-ID.

Bei einer erzählten Ankunft ohne Meldung, mit verneinter Meldung oder nur mit Quittung (`arrival_evidence`, `world.js:2674`) gilt (B17):
- Der Spieler sieht höchstens `ENGINE REFUSED … see #audit`.
- Die Historie bleibt ohne Engine-Zeile.
- Der WHERE-Kopf nennt keinen nicht erreichten Ort.

**[PLAN]** World bildet in Phase 3 (4.1) je Antwort **einen** Datensatz `end` im Antwortdatensatz, neben `corrections`. Er ist die einzige Quelle der drei Kanäle und gehört zur Generation (Swipe, Revision).

| Feld | Inhalt |
|---|---|
| `at`, `focus` | gebuchter Aufenthalt und Standpunkt |
| `missed[]` | jeder in diesem Zug nicht erreichte Ort; je Eintrag Ort, Grundklasse (L10) und `partial` (bis wohin er kam). Quellen siehe unten. |
| `dropped` | nicht übernommene Folgen am nicht erreichten Ort, nach Art gezählt (Personen, Kreaturen, Dinge, Merkmale); Begleiter, die die Antwort mitgehen ließ und die nicht mitkamen (4.2/6) |

**Quellen für `missed`:**
1. jede nicht gebuchte `arrive`-Meldung, gleich mit welcher Regel;
2. jede nicht gebuchte Ankunftsquittung (`expected.go.arrived`, `expected.approach.at`);
3. das Ziel dieses Zugs (bei Reisen das Etappenziel) jedes Schritts mit Ziel (Orts-ID, neu benanntes Ziel, Anker), der kein gebuchtes Ende hat.

Ohne Meldung ist die Grundklasse „nicht bestätigt“ oder der Ablehnungsgrund vor der Erzählung. Ein Schritt ohne Ziel (Standpunkt, Suche ohne Fund), der planmäßig endet, erzeugt keinen Eintrag.

**Ausgabe aus `end`**, nur wenn `missed` oder `dropped` nicht leer ist:
1. **Spieler, im selben Zug** (Panel und Zugkarte): eine Zeile in klaren Worten. Sie sagt, wo Alaric ist und bis wohin er kam, was er nicht erreichte und warum, und dass das dort Erzählte nicht geschehen ist. Die Zeile `ENGINE REFUSED … see #audit` bleibt als Buchhaltung daneben.
2. **Nächster Erzähler:** Der WHERE-Kopf entsteht aus `end` statt aus `notReached` und trägt die Brücke `The last reply told him at <Y>; he is at <X> (<reason>). Open by showing him where he actually is, in the story's own terms; nothing it told at <Y> happened.` Ortssätze der `CORRECTIONS` werden wie heute nicht wiederholt.
3. **Prompt-Historie:** `historyMark` entsteht aus `end`, mit dem heutigen Wortlaut.

**Unverändert:**
- keine automatische Neugenerierung (D5);
- keine Ankunft vor der Erzählung (D6);
- kein Modellaufruf, keine Prosaauswertung, kein Bestätigungsschritt;
- ein Swipe bleibt möglich, ist aber nie nötig;
- Antworten ohne `end` (Altbestand) nutzen die heutige Ableitung;
- eine gescheiterte Auslesung meldet weiter `WORLD NOT RECORDED` mit `stillAt`.

---

## 5. Szenen und Anwesenheit

### 5.1 Standardzuordnung

Eine lokale Folge ohne eigenes `scene` gehört zum Aufenthalt an ihrer Stelle der Erzählfolge:
- vor der ersten gebuchten Ankunft der Ursprung;
- danach der jeweils zuletzt gebuchte Ort.

Das entspricht `extract.js:196` und `sceneSteps` (`extract.js:526`).

**[PLAN]** Das globale `answer.scene` hat bei Antworten mit gebuchter Ankunft keine Ortsautorität (behebt B3). Bei Antworten ohne jede Ankunft wirkt es wie heute (reine Fernbeobachtung).

### 5.2 Konkurrierende Aufenthalte

Nur bei mehreren Aufenthalten braucht eine Folge ein eigenes `scene`: Ursprung vor dem Abgang, Zwischenhalt oder entfernter Beobachtungsort (`present: false`). Das ist die bestehende Mehrortregel (`extract.js:206`). Neu ist nur das optionale `arrive.step` (4.2).

### 5.3 Nach nicht gebuchter Ankunft (GPT-ORT-01)

| Folge | Ergebnis |
|---|---|
| hinter der nicht gebuchten Ankunft, ohne `scene` | abgelehnt (`scene_context`, `world.js:1571`) |
| ausdrücklich am bestätigten Aufenthalt verortet (`scene` = Ursprung oder gebuchter Außenort) | bleibt |
| vor dem Abgang oder unterwegs mit eigenem Beleg (Übergabe, Zeit, Sichtung `present: false`) | bleibt |
| globales `scene` | rettet keine Folge |
| `creature.new`, `person.new`, `feature`, Angriff des unerreichten Ortes | werden **nie** implizit zum Ursprung übertragen |
| Standpunkt | nur aus `expected.approach.standpoint`, und nur wenn er den gesicherten Beobachterstandort beschreibt (bestehende Standpunktprüfung, `world.js:2965–2990`) |

Die Rückfallregel der Fassung `61bc9286` („Folgen zum Ursprung“) ist gestrichen. Dass dadurch keine neuen Verluste entstehen, sichert die Außenort-Regel (3.2): Ein gemeldeter neuer Außenort im Gebiet wird bei Suche, gewähltem Ziel oder gebundenem Anker gebucht, statt abgelehnt zu werden. Nur eine bloße Annäherung an einen Standpunkt erzeugt keinen fremden neuen Ort (R3); das entspricht dem heutigen Verhalten. Folgen gehen damit nur bei echten Grenzen oder fremden Ersatzorten verloren.

**Sichtbarkeit (L10).** Jede nicht gebuchte Ankunft und jede dort verworfene Folge erscheint über den Zugabschluss (4.9):
- als Spielerzeile im selben Zug;
- als WHERE mit Brücke im nächsten Zug;
- als Historienzeile.

Abhängige Ablehnungen erscheinen dort zusammengefasst („was dort erzählt wurde, ist nicht geschehen“), nicht einzeln. Ein interner Diagnoseeintrag allein genügt nie.

### 5.4 Anwesenheit, NPC-Autonomie, Kampf [IST, bleibt]

- `scene.moved` setzt Anwesenheit zurück; Folgende gehen mit.
- `enter`/`leave`/`met`/`KNOWN AT` bleiben.
- Absichten sind nie Anwesenheit.
- `present: true` gilt am Aufenthalt der Stelle; Fernsichtungen nicht beim PC.
- Angriff und Feindseligkeit bleiben unabhängig (`attack_commitment`).
- **User08 M63** (Verlassen eines nie gebuchten Ladens): Mit X-Regel 3.6/1 wird der Laden beim Betreten gebucht; das Verlassen ist ein `exit` (E3). Mit archivierten Antworten bleibt der Fall ein bekannter Altbefund.

---

## 6. Verbraucherkarte und Rückbaumatrix

### 6.1 Funktionsgenaue Verbraucherkarte (GPT-ORT-05)

**Grundregel.** `auth.gos` und `auth.go` behalten genau ihre heutige Bedeutung, und lokale Schritte stehen nie darin. Alle unten als „unverändert“ geführten Leser bleiben deshalb **ohne Codeänderung** korrekt. Umgestellt werden nur die Leser von `auth.approach`, `auth.roam` (Ortswirkung), `auth.tradeWalk` und `auth.continuation` sowie die Bewegungsautorität.

**A. Unverändert, lesen nur Ortswechsel-Schritte (`auth.gos`/`auth.go`)**

| Fundstelle | Funktion | Annahme | Bleibt korrekt, weil |
|---|---|---|---|
| `commands.js:348`, `378`, `1986` | `hallAhead`, Desk-Warten, Rundreise-Abgabe | Abgabe nach einer Reise zur Halle | lokale Schritte führen nicht zur Halle |
| `commands.js:886`, `916`, `1129` | setzen `auth.go` | letzter Ortswechsel | unverändert |
| `commands.js:957`, `1033`, `1062–1074` | Annäherungsursprung, Abschnittsvorschau, Rückweg, `within` am Dungeon | GO-Folge | Annäherungsursprung liest künftig auch `local` (B, unten) |
| `commands.js:1279` | Handler mit „go authorized“-Bedingung | GO vorhanden | unverändert |
| `commands.js:1564–1566` | Übergabe als Konditional nach Reise | Übergabe am Ziel | lokale Schritte machen keine Übergabe konditional (bewusst wie heute bei Annäherung) |
| `commands.js:2474–2500` | `afterTravel`, Kauf am Ziel | spätere Handlung erst nach Ankunft | lokale Schritte lösen das nicht aus (B14); Händlersuche über `exit` behält die bestehende Ausnahme `tradeSearch && outInto` |
| `world.js:426` | `oldSteps` | vor-.190-Schritte | unverändert |
| `world.js:700` | `journeyTime` | Reisezeit bei GO | lokale Schritte ohne Reisezeit (4.7) |
| `world.js:734`, `741` | `missingArrival`, Endpunkte | `expected.go.arrived` | unverändert |
| `world.js:1331`, `1359–1364`, `1540`, `1852` | Nicht-C-Pfad (`applyExpected`, Transit, spätere Etappen) | historische Antworten | unverändert, nicht anfassen |
| `world.js:1409–1432` | `goSteps`, `startOf`, `startReached`, Etappe/PULSE | Reisefolge | unverändert; zusätzlich gebuchter Ursprung (4.6) |
| `world.js:1640–1653` | Zeitkappe, Transit | GO-Zeit | unverändert |
| `world.js:1676` | Halt: früher erreicht | Etappe | unverändert |
| `world.js:1757`, `1825` | Lager-Annäherung, getrennte Destination | GO-Zahl | unverändert |
| `world.js:1761` | Ankunft „hier“ im Reich | GO vorhanden | unverändert |
| `world.js:2679`, `2730–2767` | `expected.at`, Zeituntergrenze | GO-Ankunft | unverändert; nicht für lokale Schritte (4.7) |
| `world.js:3549–3716` | Dungeon: Wegnamen, `viaStop`, `wayRefused`-Erkundung, Abschnittsankunft | Dungeon-GO | unverändert |
| `world.js:3741`, `3779–3780`, `3983` | Gildenkandidat, Eintrittsgruppe, Tor | GO zur Wurzel | unverändert |
| `state.js:226–229` | `scene.moved` → `approaching` | letzter GO | unverändert; lokale Bewegung zu Unterorten hält `approaching` wie heute |
| `extract.js:748–760`, `847–873` | Abschnitts-IDs, GO-Quittungsprüfung | `expected_keys = go` | unverändert |
| `movement.js:74`, `100`, `159`, `231`, `270` | Torzeilen, Endpunkte, Identität, Scope, Gate-Alias | GO | unverändert bis E4a |
| `known.js:56`, `private_jobs.js:23`, `living.js:1368`, `settlement.js:170`, `301` | berichtete Orte erreicht, Jobziel, Dungeon-Sync, Ladenort | GO-Ziele | unverändert |
| `runtime.js:1168`, `1186` | X-Kontext: GO-Ziele | GO | unverändert |
| `context.js:507`, `735`, `745`, `977`, `1165`, `1377` | Narratorkontext: Durchreise, relevante Orte, Reiseflag | GO | unverändert; lokale Anker über `MARKS` |
| `ui/model/turn_changes.js:91`, `102`, `182`; `validate.js:498` | Zugkarte, Diagnose | GO | unverändert |

**B. Umgestellt**

| Fundstelle | Funktion | Neu | Etappe |
|---|---|---|---|
| `world.js:141`, `firewall.js:438` | Bewegungsautorität | `go` = irgendein Schritt (`gos` oder `local`); `roam` entfällt aus der Abbildung; `continuation` bis E4b | E1 |
| `world.js:1665–1823` (`case 'arrive'`) | Ankunft | `resolveArrival`/`bookArrival` über beide Listen | E1 |
| `world.js:444–448`, `540–543` | `sceneOf`/`sceneMatches` | 5.1 | E1 |
| `world.js:410`, `438`, `598` | `refusedArrival`, bekannte ID bei Annäherung, `ownWay` | lesen `local` statt `auth.approach` | E1 |
| `world.js:2672`, `2965–2990` | Standpunkt | liest `local` (Annäherung) | E1 |
| `world.js:3917–3919` | Folgende bei Annäherung | `local[].followers` | E1 |
| `world.js:419` | Stealth-Schritte | `gos` + `local` (Annäherung mit `stealth`) | E1 |
| `extract.js:815` | Stealth-Schwellenquittung | `local` | E1 |
| `commands.js:951–965` | Annäherung | erzeugt `local`-Schritt | E1 |
| `commands.js:889`, `919`, `1355` | `roam` | Ortswirkung entfällt; Suche erzeugt `local`-Schritt | E1 |
| `context.js:1691–1693` | Narrator-WHERE bei Annäherung/Fortsetzung | `local`; `continuation` bis E4b | E1 |
| `turn.js:34–36` | Serialisierung | +`local`; `approach`/`tradeWalk` entfallen in E4a | E1/E4a |
| `commands.js:2569–2591`, `world.js:551–597`, `1738–1757`, `2974`, `3294`, `travel_continuation.js:94–105` | Handelsweg | `exit` + `search` in `gos` | E2 |
| `commands.js:1290–1303` (Aktivitätshandler, `findTrades`, `FINDS`) | gewöhnliche Handelssuche | erzeugt vor dem Rücksprung den Schritt aus 3.2 (R1); `FINDS`-Text angepasst (3.7) | E2 |
| `travel_continuation.js:80–160`, `runtime.js:1182–1183` | Fortsetzung | erzeugt Schritt statt Buchung; Entfernung E4b | E1/E4b |
| `runtime.js:1194`, `context.js:1380` | Suchquittung, Erkundungsflag | unverändert (lesen `roam` ohne Ortswirkung) | – |
| `display.js:306–311`, `ui/model/turn_changes.js:85–121` | Spielerzeile, Zugkarte (Ort) | lesen `end` (4.9) | E1 |
| `host.js:339`, `context.js:1669–1701` | WHERE des nächsten Zugs | aus `end`, mit Brücke | E1 |
| `host.js:726` | `historyMark` | aus `end` | E1 |
| `world.js:2674` | `arrival_evidence` | zusätzlich Eintrag in `end.missed` | E1 |

### 6.2 Rückbau- und Verantwortungsmatrix

| Mechanismus | Entscheidung | Etappe | Übernimmt |
|---|---|---|---|
| `stepFields`/`stepsOf` | integrieren (+`relation`, `mark`, `scope` für alle) | E1 | Schritt |
| `allowedArrival` | integrieren als Kern der Ortswechsel-Enden; `otherShop`-Regel unverändert übernommen | E1/E2 | 3.2 |
| `localReach`/`localRestricted` | ersetzen durch `scopeOf` | E1; entfernen E4a | 3.3 |
| `reportedEndpoints`/`reportsEndpoint`/`journeySection`/`sectionReport` | integrieren in Zuordnung | E1 | 4.2 |
| `newPlaceScope` | ersetzen durch I5 | E1; entfernen E4a | 4.4 |
| `reportPlaceIdentity` | Namenskonsistenz behalten; Aliasbindung ersetzen (I3) | E2; Alias entfernen E4a | 4.4 |
| `gateAlias` | ersetzen (I3) | E2; entfernen E4a | 4.4 |
| `tradeWalk` | integrieren als `exit` + `search` | E2 | 3.2 |
| `tradeWalkEnd`, `metInside` | ersetzen (Enden von `exit`/`search`, X-Regel 3.6/1, Kürzung 3.5/2) | E2; entfernen E4a | 3.2, 3.5 |
| `otherShop` | Regel bleibt (Ortswechsel-Ende von `reach`), Funktion wandert in `allowedArrival` | E2 | 3.2 |
| Fortsetzungsgrenzen, `localDetail` | ersetzen | E1; entfernen E4a | 3.2, 3.5 |
| `reportedContinuation` | wird Schrittquelle (keine Buchung) | E1; entfernen E4b | 3.9 |
| `ordinaryChoice`, `localApproach`, `travelFrame`, `holdPosition`, `assisted`, `follows`, `localMotion`, `lodgingWords`, `travelsAlone` | bleiben als Planner-Ersatz, bis der Planner-Vertrag sie nachweislich abdeckt | E4b (nach Gate) | 7 |
| `GATE_WORDS`, `entersThisDungeon`, `ENTER` (`sections.js:97`) | Adapter bis E3; ersetzt durch `relation` | E4b | 7 |
| Firewall `no_go` | behalten; Autorität = irgendein Schritt | E1 | – |
| `wayRefused`, `viaStop`, `trapsOnWay`, `encounterOnWay`, `livingGo`, `dungeonGo`, `sectionStep`, `sectionArrival`, `gateCheck`, `entryGroup`, `blockingHere` | behalten | – | – |
| `stopPlaceFor`/`stopAlias`/`bookLegPoint` | behalten; schreibt über `bookArrival` | E1 | 4.5 |
| PULSE (`pulse.js:284`, `316`, `323`) | behalten | – | – |
| Zeit (`world.js:2700–2767`) | integrieren: lokal ohne Mindestzeit | E1 | 4.7 |
| `stepCompany`, `companions`, `arriveThrough`, `following`, `entryGroup` | behalten; auch für lokale Schritte | E1 | – |
| `needs`/`happened` (`commands.js:2421–2532`) | integrieren: misslungener `attempt` erfüllt kein `needs` (V7) | E1 | 4.6 |
| `attemptEvents` (`features.js:197`) | behalten | – | – |
| NPC (`admitPresence`, `met`, `enter`/`leave`) | behalten | – | – |
| `scene_context` (`world.js:1571–1583`), Standpunkt (`world.js:2965–2990`) | behalten | – | – |
| D3 (`world.js:147–160`, Planner 7e) | Ruleset-1-Zweig behalten; Zimmerweg über Planner-Schritt | E3 | 7 |
| Lager (`camp.js:23`) | behalten; Ankunft über `local`-`approach` | E2 | – |
| Quest-REACH (`objectives.js:120–140`), READY-Schutz | behalten unverändert | – | – |
| Gildenorte (`guild.js`) | behalten | – | – |
| Handelsdomäne (`placeTrade`, Öffnung, `shopSearch` `settlement.js:184`, FINDS) | behalten | – | – |
| Ortsbuch, Features, Fold, `persistView`, Revisionen, `world_jobs`, `action_persistence`, Swipe-Wiederverwendung, Extraktionsreparatur | behalten | – | – |
| HUD (`travel_options.js:91`, `239`; `action_input.js:133`) | integrieren: `relation` ausdrücklich | E1/E2 | – |
| Planner-Regeln 7–7e (`planner.js:84–91`), `LOCAL REACH`/`CURRENT HABITAT`/Torhinweis (`387–392`), `travel_frame` (`302`, `745`) | ersetzen | E3 | 7 |
| X-Regeln, `deltas.json`, `EXPECTED_SHAPES` | integrieren (3.6) | E1/E2 | – |
| Narratorzeilen (`commands.js:965`, `1144–1228`, `2588`) | ersetzen durch `moveLine` | E1/E2 | 3.7 |
| Rückkanäle .190 (`NOT ARRIVED`, Zugkarte, `notReached`, `historyMark`) | integrieren: eine Quelle `end`; die heutige Ableitung gilt nur für Antworten ohne `end` | E1 | 4.9 |

**Rückbauregel.** Entfernt wird nur nach zwei Nachweisen:
1. Schutz- und Positivfälle laufen über den neuen Weg grün (10).
2. Die Codesuche zeigt keine verbleibenden Aufrufer.

Bis dahin hat der alte Mechanismus keine eigene Schreibwirkung; ab E1 schreibt nur `bookArrival`.

---

## 7. Minimaler Modellvertrag

### 7.1 Felder

**Planner `go`** (E3, `content/commands.json`). Alle neuen Felder sind optional.

```json
{"seq":1,"type":"go","quote":"i walk into the den",
 "to":"<PLACES id>" | {"new":"<his words>"} | {"scene":"<focus>"} | null,
 "relation":"approach|reach|enter|exit|search|continue" | null,
 "mark":"<MARKS id>" | null,
 "after":"<short literal prerequisite>" | null,
 "guide":"<present guide id>" | null,
 "alone":true | null}
```

**Standard ohne `relation`:**
- `to.scene` → `approach`
- `within` → `search` (bis E3)
- sonst → `reach`

Bekannte Ziele brauchen nichts zusätzlich. Ursprung, Route, Tor, Gebühr, Zeit und PULSE ergänzt die Engine.

**Planner-Katalog:** Neu ist die Zeile `MARKS`. `LOCAL REACH`, `CURRENT HABITAT` und der Torhinweis gehen in einer Beziehungsregel auf:

> „relation: approach only when he sets a limit or goes to a standpoint (up to it, he stays outside); reach to go to a place or something shown; enter to go in through an entrance; exit to go out; search to look around or follow a track here, including looking for a business; continue to go on along his stored way. A way to something in MARKS names its id in mark. A question about a place or a way is no go.“

**Extractor:** 3.6. **Narrator:** 3.7.

**HUD:** setzt `relation` aus der gebundenen Operation; keine Bestätigungszüge.

**Kein Suchzweck-Feld** (GPT-ORT-08). Die Bewegungsberechtigung der Suche hängt nicht am Zweck (N2). Die Handelsfunktion bestimmt die gesuchten Gewerbe für FINDS weiter mit der vorhandenen Funktion `shopSearch` (`settlement.js:184`); sie erweitert keine Berechtigung. Es entsteht weder eine neue Wortdeutung noch eine neue Pflichtangabe.

### 7.2 Wann die Planner-Semantik selbst geändert werden muss

| Fall | Warum ein Adapter nicht reicht | Feld |
|---|---|---|
| Hineingehen in einen gezeigten Eingang (User25 M21) | Die Verengung steht schon im Planner-Output; der Adapter bucht sicher die Außenseite, das Innere braucht dann einen Folgezug | `relation: reach/enter`, `mark` |
| Bezug auf einen Anker bei mehreren offenen Ankern | Fokus-Freitext identifiziert keinen Anker | `mark` |
| bedingte oder geführte Bewegung | heute Wortrekonstruktion (`travelFrame`, `assisted`) | `after`, `guide` |
| Folgen, Zimmerweg, Verlassen eines Gebäudes (K3: U11 M17, U08 M63; D3) | heute fehlt der Befehl, Wortlisten kompensieren | Planner-Regel: das ist ein Schritt |
| „allein“ | heute Regex (`travelsAlone`) | `alone` |
| Tor gegenüber Eintritt bei Dungeon-ID | heute `entersThisDungeon`/`GATE_WORDS` | `relation` |

Alle Felder sind optional. Eine Planner-Antwort ohne sie bleibt gültig, und es entsteht kein Wiederholungsaufruf.

---

## 8. Umsetzungsplan

Jede Etappe endet mit Commit und Push auf dem Entwicklungsbranch, gezielten Tests nach der [Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) und einer Etappennotiz. Die Release-Abnahme erfolgt einmal am Ende.

### E0 – Abnahmegerüst (kein Produktverhalten geändert)

- **Testhilfe:** `tests/helpers/movement_chain.js` verallgemeinert `run()` aus `tests/replay/location264.test.js`. Je Zug:
  1. `runtime.prepareGenerationAsync` (Planner-Mock);
  2. `processReplyAny` + `runExtraction` (Extractor-Mock, Parser, World);
  3. `host.foldChat`, dann `persistView` → JSON → Fold;
  4. Spielerzeile und Zugkarte der Antwort, dann Vorbereitung des nächsten Zugs (Narratorblock `WHERE`, Prompt-Historie, `travelOptions`, `scene.present`).
- **Fixtures** `tests/replay/movement/*.json.gz`:
  - Inhalt: U16, U17 (bestehend), U19, U21, U23, U24, U25.
  - Aufbau: vom Kampagnenanfang über den **aktuellen** Laufzeitweg mit archivierten Antworten, nicht aus archivierten Events gefaltet (neue Felder wie `seen_at`; Kanon §0).
  - Reparaturantworten der Originale sind Teil der Fixture und markiert.
  - Synthetische Vertragsantworten tragen `synthetic: true`.
- **Abnahmetabelle** vor dem Test: je Fall AK1–AK5 und getrennt davon die Zielwerte (10.1–10.3).
- **Prüfung der vier Suchankünfte (B12):** offene Entdeckung oder Gebietswechsel?
- **Abschluss:** Das Gerüst läuft auf .284 mit dokumentiertem Rot/Grün-Muster.
  - Erwartetes Rot: A1, A2b, A3a, A4-N2-Variante, A14, A16 (Vertragsteil), T1–T9 und T14, soweit sie neues Verhalten prüfen.
  - Alle Schutzfälle grün.

### E1 – Beleg, Auflöser, lokale Bewegung, Szenenbindung, X-Vokabular

**Ziel:** U25 (M18, M21/M22 beide Fassungen), U21 M55, U16, Tresen und Suche laufen über den neuen Weg. Alle Ortswechsel bleiben verhaltensgleich. Abweichungen nur V1–V4, V7 und V9.

| Modul | Änderung |
|---|---|
| `content/deltas.json` | `arrive.realizes`, `arrive.step`, `arrive.open` (Beschreibung), `expected.approach.at` |
| `extract.js` | `EXPECTED_SHAPES.approach` + `at`; Regelsätze 3.6/2–4; `newPlaceScope` aus Parser (`extract.js:715`) und `applyWorld` (`world.js:339`) herausnehmen (I5) |
| `movement.js` | `scopeOf`, `marksOf`, `sideOf`, `endsOf`, `allowedEnd`, `stepEnds` |
| `commands.js` | `auth.local`; Annäherung und Suche erzeugen lokale Schritte; `moveLine` für lokale Schritte; `needs` bei misslungenem `attempt` (V7); Ortswirkung von `roam` entfällt |
| `world.js` | `resolveArrival`, `bookArrival`; Szenenbindung 5.1; Zeit lokal 4.7; Zugabschluss `end` (4.9); Leser aus 6.1 B (E1-Zeilen) |
| `catalog.js` / `interpret.js` | `MARKS` für P und X |
| Fold (`state.js`/Reducer) | `thread.seen_at`, `place.realizes` |
| `persist_view.js` | neue Felder |
| `turn.js` | Serialisierung `local` |
| `travel_continuation.js` | `reportedContinuation` liefert einen Schritt statt einer Buchung; Handelszweig unverändert bis E2 |
| `display.js`, `ui/model/turn_changes.js`, `host.js`, `context.js` | Spielerzeile, Zugkarte, WHERE mit Brücke und `historyMark` aus `end` (4.9); Antworten ohne `end` über die heutige Ableitung |

- **Tests:**
  - Gerüstfälle A1a, A1b (Vertrags-X), A2, A3, A5–A8, A12–A14, T1, T2, T3, T5, T6, T7, T12, T13, T14.
  - Invariante 4.8.
  - Bestehend: `location264`, `user19_269`, `r277_local_go`, `user16_scene`, `campaign_current`, `continuity211_revisions`, `action_persistence`, `patch10b4c2_world_jobs`, `pulse_*`.
  - `npm run test:core`, `npm run test:replay` mit Einzelabnahmen.
- **Abschluss:**
  - AK1–AK5 grün mit Original- **und** Vertragsantworten; Zielwerte berichtet; keine stille Abweichung (T14).
  - Keine zusätzlichen `extract_repair` auf den Originalfixtures.
  - RNG der Adapterformen gleich.
  - Alle Schutzfälle grün.
  - Kein Ortswechsel-Fall verändert.
- **Risiken:**
  - Offene Entdeckung erzeugt Orte, die der Spieler nicht gemeint hat: Swipe; Diagnosezähler; eine Ankunft je Schritt.
  - `auth.c` geht verloren: Invariante.

### E2 – Bekannte Ziele, Tore, Gebäudeseiten, Handelsweg, Händlersuche

**Ziel:** Alle Ortswechsel-Schritte nutzen Enden und Identitätsregeln. Tor-ID statt Alias; `exit` + `search` statt `tradeWalk`; Seitenfunktion. Abweichungen nur V5, V6, V8.

| Modul | Änderung |
|---|---|
| `commands.js` | Go-Handler über `moveStep`; `way_in`/`gateFirst` → `approach` mit Tor; `tradeWalk` → `exit` + `search`; gewöhnliche Handelssuche erzeugt den Schritt aus 3.2 (R1), `FINDS`-Zeile angepasst; `moveLine` für alle |
| `movement.js` | I3 Tor-ID, Alias nur Rückfall; `otherShop`-Regel in `allowedArrival` |
| `world.js` | `tradeWalkEnd`/`metInside` stillgelegt; Kürzung 3.5/2 für `exit`; Seitenfunktion bei Gebäuden; Leser aus 6.1 B (E2-Zeilen) |
| `action_input.js` / `travel_options.js` | `relation` ausdrücklich |
| `extract.js` / `deltas.json` | Regelsatz 3.6/1, Tor-ID |
| `camp.js` | Lagerankunft über lokales `approach` |

- **Tests:**
  - Gerüstfälle A1c (mit Orts-ID des Bauinneren), A4 (alle Varianten einschließlich N2), A9, A10, A11, A15, T4, T8, T9, T10, T11.
  - Bestehend: `r283_user24`, `r283_user23`, `user08_entry_board`, `fix181_pulse_road_stop`, `b278_travel`, `r280_travel`, `r281_dungeon_way`, `r277_gate_group`, `k279_party`, `r280_party`, `c6651_lodging`, `location190_*`, `pilot01_k1_dungeon_entry`.
  - `npm run test:core`, `npm run test:replay`; gezielt `smoke:st:isolated --mode` für HUD-Reise.
- **Abschluss:**
  - AK1–AK5 grün; Zielwerte berichtet.
  - Zeit für Siedlungs-GO und Handelsweg unverändert (15 bzw. 10 + 15).
  - HUD-Reisen unverändert.
- **Risiken:**
  - X nennt die Tor-ID nicht: Aliasrückfall bis E4a, Diagnosezähler.
  - Händlersuche führt in ein unpassendes Gebäude: Swipe (bewusst, N2).

### E3 – Planner-Vertrag

- **Module:**
  - `content/commands.json` (`go`: `relation`, `mark`, `after`, `guide`, `alone`);
  - `planner.js` (Regeln 7–7e, `MARKS`, Wegfall `LOCAL REACH`/`CURRENT HABITAT`/Torhinweis/`travel_frame`);
  - `interpret.js`;
  - `commands.js` liest die Planner-Felder vor dem Adapter.
- **Tests:**
  - Planner-Vertragstests je Beziehung;
  - Gerüstfälle mit Vertrags-P (A1b, A1c, A16);
  - moderne Replays;
  - Promptlänge vorher/nachher.
- **Abschluss:**
  - Alle Gerüstfälle mit Vertrags-P grün.
  - Keine Planner-Wiederholungen durch neue Felder.
  - Promptzuwachs gemessen und kompensiert.
- **Risiko:** Planner-Qualität unter freier Sprache offline nicht messbar [ANNAHME].

### E4a – Rückbau der Engine-Sonderwege

**Entfernen:**
- `tradeWalkEnd`, `metInside`, Fortsetzungsgrenzen, `localDetail`;
- `newPlaceScope`, Aliasbindung, `gateAlias`;
- `localReach`/`localRestricted`;
- `auth.approach`/`auth.tradeWalk`;
- Ortsautorität des globalen `scene`.

**Nachweis:** Rückbauregel (6.2). **Tests:** `npm run test:core`, `npm run test:replay`.

### Gate zwischen E4a und E4b (GPT-ORT-10)

Eine **kurze natürliche Modell-/Spielprobe** freier und HUD-Wege, getrennt protokolliert. Sie erfolgt **nur nach ausdrücklicher Freigabe** (Providerkosten).

Ohne Freigabe gilt:
- E4b unterbleibt.
- Die Planner-Ersatzpfade bleiben als **Schrittquelle** ohne eigene Schreibwirkung aktiv.
- Die Abnahme wird als „offline technisch geprüft, nicht natürlich abgenommen“ gekennzeichnet.

Das hält bis zum Nachweis die Zahl der Blockaden niedrig (L9).

### E4b – Rückbau der Planner-Ersatzpfade

**Entfernen:**
- `reportedContinuation`, `ordinaryChoice`, `localApproach`, `travelFrame`, `holdPosition`, `assisted`, `follows`, `localMotion`, `lodgingWords`, `travelsAlone`;
- `GATE_WORDS`/`entersThisDungeon`/`ENTER` (Bewegung);
- `auth.continuation`.

**Tests:** einmal `npm run test:release` und `npm run smoke:st:isolated`; Replay-Referenz `--rebase` erst, wenn nichts offen ist.

**Abschluss:** Codesuche ohne Aufrufer; Abnahme (10) grün; Kanonabgleich [N3] vorbereitet.

---

## 9. Risiken und Gegenmaßnahmen

| Nr. | Risiko | Gegenmaßnahme |
|---|---|---|
| R1 | X lässt `realizes`/`step` weg | Eindeutigkeits- und Zuordnungsregel; offene Entdeckung; kein Reparaturaufruf |
| R2 | `auth.c` geht verloren | Invariante 4.8, Dauertest |
| R3 | Offene Entdeckung bucht einen ungemeinten Außenort | nur bei Suche oder gewähltem Ziel, nie bei bloßer Annäherung (R3); ein ungebundener Endort je Schritt (R4); I1-Namensidentität; Swipe nach Arbeitsweise; Diagnosezähler |
| R4 | PULSE-/RNG-Abweichung | Adapter erhält heutige Exposition; RNG-Gleichheitstest |
| R5 | Replay-Abweichungen (.282-Referenz) | Einzelabnahme mit Fingerabdruck |
| R6 | Ankerbindung über Swipe/Revision doppelt | Bindung in `place.created`; A13, T5, T7 |
| R7 | Neue Narratorzeilen ändern die Erzählung | [ANNAHME]; Gate-Probe nach Freigabe |
| R8 | Planner-Vertrag verschlechtert andere Befehle | Vertragstests, Replays, Promptmessung; Felder optional |
| R9 | Rückbau vor Planner-Abdeckung | E4b erst nach Gate |
| R10 | Globales `scene` ohne Autorität verortet Fernbeobachtung falsch | wirkt nur bei Antworten mit Ankunft |
| R11 | Verdeckte Leser | Verbraucherkarte 6.1; `auth.gos`-Semantik unverändert |
| R12 | Händlersuche in einen Betrieb eines anderen Warenzweigs | bewusst zugelassen (N2); Privatgebäude und echte Sperren bleiben ausgeschlossen (R1); Swipe |
| R13 | Mehrdeutige Mehrschrittantwort | Position nur, wenn alle Kandidaten sie erlauben; schrittgebundene Folgen nur gemeinsam und belegt (P2); keine Schrittgutschrift ohne Beleg (R2) |
| R14 | X meldet eine erzählte Ankunft nicht oder verneint sie | keine Buchung ohne Meldung (L4); der Zugabschluss aus dem Schrittziel macht die Abweichung sichtbar und bindend (4.9, T14) |
| R15 | Spieler- oder Brückenzeile wirkt aufdringlich oder verändert den Erzählton | nur bei tatsächlicher Abweichung, je eine Zeile; [ANNAHME], Gate-Probe |

---

## 10. Verbindliche Abnahme

### 10.1 Grundsätze

- **Soll vor dem Test.** Aus Originalwahl, Kanon und den Nutzerentscheidungen 1.4.
- **Voller Datenpfad (E0-Gerüst):** Planner → Commands/PULSE → Narratorblock → Extractor → Parser → World → Fold → Speichern/Laden → nächster Zug. Isolierte World-Tests sind keine Abnahme.
- **Zwei Antwortsätze** je Fall, wo der Vertrag sich ändert:
  - Original (archiviert): Soll oder dokumentierter sicherer Teilerfolg.
  - Vertrag (synthetisch, markiert): volles Soll.
- **Abnahmebedingungen je Fall (hart; Spielkontinuität, 1.4):**
  - **AK1 Konsistenter Endzustand.**
    - Aufenthalt, Standpunkt, Anwesende, Features/Links, Inventar, Münzen und Quests passen zueinander, auch nach `persistView`/JSON/Fold.
    - Nichts eines nicht erreichten Ortes ist beim PC.
    - Es gibt keinen zweiten Ort gleichen Namens.
    - Swipe und Revision sind exakt umkehrbar.
  - **AK2 Sinnvolle Fortsetzbarkeit.**
    - Narratorblock, HUD und `travelOptions` des nächsten Zugs bauen auf dem gebuchten Zustand auf.
    - Der Spieler braucht keinen technischen Eingriff (Swipe, Befehl, Wiederholung), um widerspruchsfrei weiterzuspielen.
    - Ein gewöhnlicher weiterer Spielzug ist zulässig.
  - **AK3 Der Erzähler kennt die tatsächliche Position.** Der WHERE-Kopf des nächsten Zugs nennt den gebuchten Aufenthalt. Bei Abweichung enthält er die Brücke, und die Prompt-Historie trägt die Engine-Zeile (4.9).
  - **AK4 Ereignisse gebucht oder nachvollziehbar ausgeschlossen.**
    - Jede erzählte Bewegungsfolge ist am richtigen Aufenthalt gebucht oder im Zugabschluss genannt.
    - Die Spielerzeile erscheint im selben Zug, in klaren Worten und mit Grund.
    - Es gibt keine stille Abweichung.
  - **AK5 Echte Schutzmechanismen greifen weiter:**
    - Kampf; PULSE einmal je Etappe; keine Doppelzeit;
    - Hindernisse, Tor, Gebühr, Kapazität, Dungeontopologie;
    - ausdrückliche Grenzen, D3, Gebietsgrenze, `otherShop`;
    - die `auth.c`-Invariante;
    - keine zusätzlichen Provideraufrufe (L7).
- **Zielwerte je Fall** (gemessen und berichtet, keine Abnahmebedingung):
  - Orts-ID und Seite laut Spalte „Soll“;
  - vollständige Bewegung;
  - Primär- und abhängige Ablehnungen;
  - zusätzliche Spielerzüge;
  - Uhr, `rng.n` und `pulse.rolled` wie .284.

  Eine Abweichung wird mit ihrer Grundklasse (L10) berichtet. Mehr Ablehnungen oder Zusatzzüge als .284 auf derselben Originalfixture sind ein Rückschritt und vor dem Etappenabschluss zu begründen.
- Die Zahl unterdrückter `delta.rejected` ist kein Erfolgsmaß.

### 10.2 Fallkatalog (Originale)

Die Spalte **Soll** nennt den Zielwert. Abgenommen wird nach AK1–AK5 (10.1); die Spalte **Schutz** bleibt hart (AK5). Ein anderes, plausibles Ergebnis mit vollständigem Zugabschluss besteht die Abnahme und wird als Zielwertabweichung berichtet.

| Nr. | Fall | Eingabe | Soll | Schutz |
|---|---|---|---|---|
| **A1a** | User25 M21/M22 gewählt (`user-20261203-033638-284`) | P `{scene:"the den mouth upslope"}`+`within`; X Original | Baumund (`site`, außen, Kind des Habitats, `realizes: thread.t8.1` als einziger Anker) gebucht; Platte (Hindernis am Link), Überhang (Gefahr), Link zum Bauinneren (bekannt, nicht besucht), Thread; erzählte Zeit ohne Mindestzeit, keine Zeitablehnung (N1); PULSE wie im Original; nächster Zug: HUD bietet das Innere, gesperrt durch die Platte | Inneres nicht betreten; keine Wölfe beim PC; kein Kampf |
| **A1b** | wie A1a | P-Vertrag `reach`, `mark: thread.t8.1`; X-Vertrag mit `realizes`, `arrived: false`, `at` = Baumund | gleiches Ergebnis; Zeile `GOES` | (i) nur Innenankunft, Baumund nur als Parent → **kein** Baumund gebucht, PC im Habitat (GPT-ORT-02); (ii) Innenankunft bei offenem Zugang und `reach` mit Anker → Inneres gebucht, Baumund als unbesuchter Elternort angelegt |
| **A1c** | wie A1a, Folgezug | „I squeeze past the slab into the den“ → `attempt` (pass) + `reach` Inneres (`needs`) | Erfolg: Platte `passed`, Inneres gebucht; Misserfolg: Bewegung `NOT DONE`, keine Ankunft, keine doppelte Zeit, keine Folgen innen | erzählte Passage ohne Erfolg → kein Inneres (B16) |
| **A2a** | User25 M22 erste Fassung | Original | PC im Habitat mit Standpunkt; Link, Gefahr, Fakten; `thread_change` unabhängig abgelehnt | kein erfundener Außenort |
| **A2b** | Swipe-Wechsel M22 | Revision | je aktive Fassung ihr Zustand, Rückkehr exakt; Ankerbindung nur in der gewählten Fassung | keine Dublette, kein Restort |
| **A3a** | User25 M17/M18 erste Fassung | `activity search` → lokales `search`; X Original | Bau (offene Entdeckung) gebucht; 3 Wölfe am Bau, `aware`; `hostile` abgelehnt; kein Kampf | ohne Bewegungsschritt: keine Wölfe, kein Ort |
| **A3b** | User25 M18 gewählt | Original | Habitat mit einem Wolf; Kampf wie Original | – |
| **A4** | User24 M55–M62 (`user-20261202-204327-283`) | M55 Bad; M59 Zahlung; M61 Ausgang + Suche; N2-Varianten | M55 Bad gebucht; M59 keine Ankunft im Privatraum; M61 Physiker-Laden drinnen mit Händler, Zeit wie heute; Außenvariante: Straße; **aktive Suche ohne formulierten Ausgang aus dem Bad** führt in einen erreichbaren Betrieb (N2, R1); offener Betrieb eines anderen Warenzweigs wird gebucht (N2) | geschlossener Laden → draußen; erzähltes Privathaus → draußen (R1); Frage nach Laden/Weg → kein Schritt; ausdrückliches Bleiben → kein Schritt |
| **A5** | User22/User23 M7 Tresen | `{scene:"the counter"}` | Standpunkt, keine Orts-ID; Registrierung läuft | erzähltes Hinterzimmer → abgelehnt (nicht identifiziertes Inneres), seine Personen nicht beim PC |
| **A6** | User16 M35/M37 | Original / Vertrag `approach` | Original: Stollenmund im Dungeon abgelehnt (Topologie); Vertrag: Standpunkt außen, Goblins sichtbar, kein Eintritt | kein Dungeoneintritt über Zugehörigkeit |
| **A7** | User19 M19–M22 | Original | Bau als Umweg; Weg nach Mossback abgelehnt; kein Mossback-Eintritt | Vertragsvariante „Treppe im Bau“ → Innenraum als Kind des Baus, nie Dungeonabschnitt |
| **A8** | User21 M55 | `{scene:"the mound …"}` (Adapter: `approach`, kein Anker) | Standpunkt, kein neuer Ort; Ghul in der Szene (`r277_local_go`) | Fokus in fremdem Ort → `CANNOT GO`; ein von X neu gemeldeter Hügelort wird ohne gebundenen Anker nicht zur PC-Position (R3) |
| **A9** | User17 M15–M22 (`location264`) | Originalkette | M18/M20 Dungeonwurzel, kein Kapellenort; M22 `l1_s1` | Vertrags-X „anders beschriebene Kapelle“ + `at` = Wurzel → keine Dublette; fremder Schrein mit `arrived:false` → echter Halt |
| **A10** | User23 M13–M27 | HUD | M16 exakt `realm.duskreach.the_plots_…`; `quest.ready` abgewiesen; M19 Abgabe verweigert; M22 REACH an `loc.ashbridge.verge`; M27 abgeschlossen | keine Umhängung, kein REACH über Abstammung |
| **A11** | Reisen und Zugang (bestehende Tests) | – | PULSE-Halt/Unterwegsereignis; Mitreise/Alleingehen; D3; Tor geschlossen/Gebühr/voll: Reise bis zum Tor; D9 | – |
| **A12** | Mehrortantwort (synthetisch) | zwei Etappen | Übergabe am Ursprung, Sichtung unterwegs, Händler am Ziel | Etappe 2 scheitert → Übergabe, Zeit, Sichtung bleiben; Händler und Zielgegenstand nicht |
| **A13** | Revision, Swipe, Speichern | A1a/A3a | Foldgleichheit; Swipe exakt reversibel; alte Generation schreibt nicht | – |
| **A14** | Suche mit Gebietsgrenze (synthetisch) | `search` im Habitat; X meldet Ankunft in anderer Siedlung | abgelehnt; Folgen dort verworfen, nicht beim PC | neuer Außenort im Habitat erlaubt |
| **A15** | Gewählter Laden (synthetisch) | GO zu Laden A; X meldet Laden B derselben Stadt | abgelehnt (bestehende `otherShop`-Regel) | Straße/Platz als Halt erlaubt |
| **A16** | K3 (U01 M73, U11 M17, U15 M125, U08 M63) | Original: leere Befehle | Original: `no_go` bleibt (bis E4b greifen vorhandene Ersatzpfade); Vertrags-P: Schritt, Ankunft bzw. Anwesenheitstrennung | Frage oder NPC-Zustimmung → kein Schritt |

### 10.3 Ergänzende Gegenpaare (GPT-Review §4)

| Test | Positives Soll | Schutzfall | Etappe |
|---|---|---|---|
| **T1** Keine unberechtigten Ortsfolgen | vor Abgang oder am erreichten Ort erzählte Figuren/Objekte bleiben | nicht gebuchter Außen-/Innenort: seine Wölfe, NPCs, Features erscheinen nicht beim PC | E1 |
| **T2** Außenseite wirklich erreicht | Erzählung bestätigt Eingang, Hindernis stoppt → PC außen, Hindernis außen | nur `interior.parent` nennt den Eingang → keine erfundene Außenposition | E1 |
| **T3** Erste Entdeckung ohne MARK | freie Suche findet erstmals eine Höhle/Stätte; eine Ankunft korrekt gebucht | Höhle in anderem Gebiet oder ferner bekannter Ort → nicht erreicht | E1 |
| **T4** Mehrere Ziele, Teilstrecken | zwei Schritte, zwei Orte, Zeit und Mitreisende richtig zugeordnet (mit und ohne `arrive.step`) | Schritt 1 scheitert → Schritt 2, Verkäufer, Quest- und Kampfzustand nicht als eingetreten | E2 |
| **T5** Gebiet mit mehreren Ankern | Rückkehr zu altem Eingang trotz vieler jüngerer MARKS; keine Dublette | P wählt Anker A, X verwirklicht Anker B → abgelehnt | E1 |
| **T6** Aktivität gegenüber Reise | `search`/`gather`/`errand` mit unverändertem PULSE, Zeit, Suchcheck und legitimer lokaler Entdeckung; ein späterer Kauf derselben Nachricht wird nicht „arrival pending“ | reine Tätigkeit: keine Mindestzeit, kein Reisehalt, keine Fernbewegung | E1 |
| **T7** Parser und Persistenz | `realizes`, `step`, `expected.approach.at`, zwei Aufenthalte, Swipe → gleicher Fold | kein Zusatzfeld → kein Repair; falsche ID → ignoriert bzw. keine unberechtigte Buchung | E1 |
| **T8** Gebäudeschwelle | außen vor dem Laden, dann Eintritt; Verkäufer erst innen präsent | nur bis zur Tür / geschlossen → kein Innenraum, keine Händlerinteraktion | E2 |
| **T9** Hindernis und Eintritt | `attempt` erfolgreich, abhängiger Eintritt in derselben Nachricht | `attempt` misslingt → kein Eintritt, keine Doppelzeit, keine Folgen innen | E2 |
| **T10** Händlersuche aus einem Gebäude (R1, P1) | aus dem Gasthaus `activity search` „I look for a merchant“ ohne GO: Betrieb im selben Ort erreicht und betreten, Händler dort anwesend, Such- und Wegzeit einmal; generisch benannter neuer Laden mit später in der Antwort eingeführter `person.new` (`role: merchant`) → Ankunft gebucht, Händler anwesend; Betrieb eines anderen Warenzweigs zulässig | „Where can I find a merchant?“ → kein Schritt; erzählter neuer Privatwohnraum ohne Geschäftshinweis → kein Geschäftsbesuch, PC draußen, Zugabschluss nennt es | E2 |
| **T11** Mehrdeutige Mehrschrittzuordnung (R2, P2) | eindeutige Quittung bzw. `arrive.step` → richtiger Schritt mit Konditionalen | zwei lokale Ziele A/B im selben Habitat, A nicht ausgeführt, X meldet nur B ohne `step`: keine Quittung oder Folgeberechtigung für A; Ankunft nur, wenn beide Schritte B erlauben, dann ohne Schrittgutschrift; zwei erlaubte Schritte zum selben Ort, einer `solo`, einer mit Begleiter, ohne `step` → keine unbelegte Begleiterankunft, keine doppelte Zeit, der Zugabschluss nennt einen erzählten, nicht mitgekommenen Begleiter | E2 |
| **T12** Annäherung ohne Anker (R3) | `approach` mit einzigem offenem Anker erreicht dessen Außenort (A1a); `search` entdeckt erstmals einen ungenannten Bau | `approach` zum Tresen/Stadttor, X meldet einen anderen neu erfundenen offenen Markt → keine PC-Position dort, Folgen nicht beim PC; einziger offener Anker im Gebiet, aber ausdrücklich anderer Fokus → kein Anker-Außenort, keine Ankerbindung | E1 |
| **T13** Ein Endort je Schritt (R4) | Suche mit bekanntem Wegpunkt und einem neuen Endort → beide gebucht | dieselbe Suche meldet drei neue ungebundene Orte → nur der letzte als Endort, die übrigen nicht angelegt, ihre Folgen im Zugabschluss genannt | E1 |
| **T14** Erzählt ≠ gebucht (Zugabschluss, 4.9) | A1a/A3a original und synthetisch, mit vier X-Varianten: (i) `arrive` fehlt, (ii) `arrived: false` gegen die Erzählung, (iii) nur `expected.go.arrived: true`, (iv) eine Ankunft, die World aus einer Grundklasse ablehnt oder kürzt. Erwartet je Variante: derselbe Endzustand ohne Folgen des nicht erreichten Ortes beim PC; im selben Zug die Spielerzeile mit Grund (Panel und Zugkarte); im nächsten Zug WHERE mit Brücke und Historienzeile | gebuchte Ankunft → keine Abgleichzeile; Schritt ohne Ziel (Standpunkt, Suche ohne Fund) → keine „nicht erreicht“-Zeile; alte Antwort ohne `end` → heutige Ableitung | E1 |

### 10.4 Messgrößen und Erfolgsmaßstab

**Messgrößen**

| Größe | Wert | Art |
|---|---|---|
| stille Abweichungen (erzählter ≠ gebuchter Endzustand ohne Zugabschluss) | **0** | hart (AK3, AK4) |
| Folgen eines nicht erreichten Ortes beim PC | **0** | hart (AK1) |
| zusätzliche Provideraufrufe je Bewegungszug | Originalfixtures unverändert | hart (L7) |
| abhängige Ablehnungen | nur Folgen am tatsächlich unerreichten Ort | hart (AK4) |
| zusätzliche Spielerzüge bis zum gewählten Endpunkt | A1a, A3a, A4 (alle Varianten), T10: 0 | Zielwert |
| Ablehnungen gewählter, zulässiger Wege | Originalfixtures: 0 in A1–A4, A8, T3, T6, T10 | Zielwert; jede verbleibende mit Grundklasse (L10) |
| `rng.n` je Adapterform | gleich wie .284, außer dokumentierte Soll-Abweichung | Zielwert; PULSE einmal je Etappe bleibt hart (AK5) |

**Erfolgsmaßstab**
- Nach jedem Zug gibt es eine gemeinsame, nachvollziehbare und spielbare Wirklichkeit (AK1–AK4).
- Verbotene Wege bleiben verboten; echte Schutzmechanismen greifen (AK5).
- Keine falschen Orts- oder Figurenidentitäten.
- Gewählte, zulässige Wege werden möglichst vollständig und ohne Zusatzzug gebucht (Zielwerte).
- Keine neuen Fehler bei funktionierenden HUD- oder Freitextwegen.

### 10.5 Natürliche Abnahme

Gate-Probe zwischen E4a und E4b und Beta-Probe nur nach gesonderter Freigabe. Zielgröße ist Spielbarkeit, keine Fehlerquote.

---

## 11. Nutzerentscheidungen

| Nr. | Stand |
|---|---|
| N1 | **entschieden** 03.12.2026 (1.4) |
| N2 | **entschieden** 03.12.2026 (1.4) |
| N3 | **offen, redaktionell nach Abnahme** |

N3 betrifft folgende Kanonstellen:
- .190 „Tor ist nicht innen“: „dessen **gewählte Beziehung** bis zum Eingang reicht“ statt „dessen Worte“.
- .277 R2-08 ergänzen: Ein lokaler Weg kann an einem neuen Außenort im Gebiet enden.
- D3 mit ENT-400 und N2 abgleichen: Eine aktive Händlersuche ist ein Bewegungsschritt, eine Frage nicht.
- Registereintrag für N1/N2.

Inhaltlich entsteht keine neue Regel.

Nicht Gegenstand dieses Plans: strukturelle Verknüpfung von Gildenorten (`anchor_place`), D3-Erweiterungen, neue Bestätigungsschritte.

**Planungsstand.** Mit 0.3 ist die Planungsphase abgeschlossen (03.12.2026). Die Umsetzung beginnt auf ausdrücklichen Auftrag mit E0. Technische Abnahme und unabhängiger Diffreview erfolgen je Etappe wie üblich, ohne neue Planreviewschleife.

---

## 12. Offene Annahmen

- **[ANNAHME]** Das Modell nutzt `realizes`, `step`, `mark` und `relation` unter freier Sprache verlässlich. Abgesichert durch optionale Felder und Rückfallregeln; messbar erst in der Gate-Probe.
- **[ANNAHME]** Der Promptzuwachs durch `MARKS` und die Beziehungsregel wird durch die entfallenden Zeilen ausgeglichen; Messung in E3.
- **[ANNAHME]** Offene Entdeckung (nur Suche und gewähltes Ziel) erzeugt selten ungemeinte Orte; Diagnosezähler ab E1.
- **[ANNAHME]** Der X-Bericht belegt neu erzählte Betriebe (Rolle, Angebot, Name) ausreichend oft (P1). Sonst bleibt der PC draußen, und der Zugabschluss nennt es (kein Fehlbesuch). Diagnosezähler ab E2.
- **[ANNAHME]** Die Brücke im WHERE-Kopf genügt, damit der nächste Erzähler eine Abweichung erzählerisch auffängt. Messbar ist das erst in der Gate-Probe. Gelingt die Brücke nicht, bleibt der Zustand dennoch konsistent (AK1), und die Spielerzeile erklärt ihn (AK4).
- **[IST, nicht einzeln geprüft]** die vier Suchankünfte (B12), Prüfung in E0; User11 M19 auf .284.
- Die vier Forschungsberichte und der GPT-Fachplanreview bleiben Fachquelle; bei Abweichung gilt diese korrigierte Fassung.
