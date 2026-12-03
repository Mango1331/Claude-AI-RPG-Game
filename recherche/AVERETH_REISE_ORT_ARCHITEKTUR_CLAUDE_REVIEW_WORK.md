# Avereth – Claude-Gegenreview zum Architekturbericht von GPT Work

Claude · 3. Dezember 2026 · Gegenprüfung von [`AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md`](AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md) (Commit `ec22d373`)

- **Produktstand:** .284, `0fe1ba5371028100da6ed72fd8d30c2206f669a5` (`experiment/211-openrouter-helper-single-runner`). Alle Codeangaben beziehen sich darauf, relativ zu `avereth-engine/`.
- **Remote-HEAD `main`:** zu Beginn `0a0172c3`, vor Veröffentlichung `0242169b`. Dazwischen erschien Works Gegenreview zu meinem Bericht ([`AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md`](AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md)). Ich habe ihn für dieses Dokument bewusst nicht gelesen, damit beide Gegenreviews unabhängig bleiben.
- **Was dieser Bericht nicht enthält:** keine Implementierung; keine Produkt-, Kanon-, Test- oder Registeränderung; keine Modellaufrufe.

Mein eigener Bericht [`AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md`](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md) dient hier nicht als Beweis. Jede Aussage daraus, die ich verwende, habe ich erneut an Original, Code oder Probe geprüft. Mehrere davon korrigiere ich.

## Kurzfassung

1. **Fallzahlen.** Works Zählung ist korrekt und offen begründet. Work hat zwei Fehler gefunden, die meine automatische Klassifikation übersehen hat: User08 M19 und User17 M17/M19. Nach meiner Korrektur unterscheiden sich unsere Zählungen in Works neun Runs nur noch in zwei Fällen:
   - User23 M15: für mich ein Ortsidentitätsfehler, für Work eine getrennte Quest-/HUD-Rückmeldung;
   - User08 M63: für Work ein betroffener Weg, für mich ein Anwesenheitsfehler außerhalb meines Nenners.
2. **Ursachen.**
   - Works Kausalkette ist am User25-Fall vollständig belegt. Ich bestätige alle fünf Ursachen, eine davon nur teilweise.
   - Eine Stichprobe von rund 20 Codezitaten stimmt.
   - Work übersieht die vom Gildengenerator erzeugte Doppelidentität (User23). Außerdem fehlt bei Work, dass Swipes die Planner-Deutung wiederverwenden und dass alle Szenenschutzregeln an einem Kennzeichen hängen.
3. **Wichtigste Selbstkorrektur.**
   - Meine Klasse K2 („freier Dungeoneintritt, auf .284 weiterhin vorhanden“) war falsch belegt. Die Gegenproben liefen auf Zuständen, die Identitätsfehler älterer Builds mitschleppten.
   - User17 läuft auf .284 als Kette durch (Regression, 31/31 der relevanten Tests grün). User19 ist eine bewusste Engine-Regel.
   - Meine Auflöserregel 3 („Dungeonzugehörigkeit identifiziert das Ziel“) nehme ich zurück.
4. **Neu belegt.**
   - Die heutige Torbindung hängt an der Ja/Nein-Quittung des Extractors. Bei „nicht angekommen“ hängt sie an Aliasnamen des Tors plus einem `passage`-Delta.
   - Ein anders beschriebener Halt erzeugt auf .284 wieder eine zweite Kapelle neben dem Dungeon.
   - Works Ursache 3 ist also nicht nur historisch.
5. **Architektur.**
   - Works Vorschlag B ist die bessere Grundlage als meine veröffentlichte Empfehlung A. B ist ein vorab begrenzter Bewegungsbeleg; der tatsächlich erreichte Endpunkt wird erst beim Weltabgleich gebunden.
   - A gehört zur selben Familie, hat aber drei sachliche Fehler (Abschnitt 7.2).
   - B braucht fünf Präzisierungen, ohne die es dieselben Lücken erben würde (Abschnitt 8).
6. **Empfehlung:** B als Zielarchitektur, ergänzt um die Regeln in Abschnitt 9. Der wichtigste Zusatz betrifft die Bindung an einen zuvor erzählten Eingang. Am Eingang selbst sind Standpunkt und Außenseite des Eingangsorts dieselbe Buchung. Für die Spielerhoheit zählt nur die Seite der Schwelle. Damit wäre User25 M21/22 ohne Planner-Änderung buchbar; nötig ist nur die erweiterte X-Meldung.

---

## 1. Methode und Grenzen

**Geprüft**
- Work-Bericht vollständig gelesen (156 Zeilen).
- Originale der Runs User08, User16, User17, User19, User21, User22, User23, User24 und User25 an den strittigen Stellen gelesen: Spielerzug, Command, Freigabe, Ereignisse, Ablehnungen und Prosa.
- Eigene Erhebungsskripte erneut gegen Works Fall- und Kontrolllisten laufen lassen.
- Codezitate stichprobenartig am Pin geprüft.

**Vorhandene Tests selbst ausgeführt [T]:** 31/31 grün.

| Testdatei | Tests | Inhalt |
|---|---:|---|
| `tests/replay/location264.test.js` | 5 | User16, User17, Torerkennung |
| `tests/replay/user19_269.test.js` | 7 | User19 |
| `tests/v4/r277_local_go.test.js` | 2 | User21 M55 |
| `tests/v4/r283_user24.test.js` | 8 | User24 |
| `tests/v4/user08_entry_board.test.js` | 9 | User08 |

**Eigene Gegenproben [P]:** offline, lokal, nur Lesen des Produktcodes (Anhang A). Wo es um Ortsidentität geht, lief die Probe über den vollständigen Laufzeitweg (`runtime.processReplyAny` + `runExtraction`), wie `location264.test.js` es tut. Grund: Die Identitätsnormalisierung sitzt im Parser (`src/v4/extract.js:715` → `newPlaceScope` → `reportPlaceIdentity`). Eine Probe, die direkt bei `applyWorld` beginnt, umgeht sie. Das gilt für Works World-Proben ebenso wie für meine eigenen aus dem ersten Bericht.

**Nicht nachgeprüft**
- Works Revisions-/Persistenzprobe (Swipe-Wechsel M18, `reconcileRevisions`, `persistView`).
- Works Zählung der 425 Ereignislisten.
- Works U04-Fälle (Build .159, V3-Route).

**Eigener Fehler, offen dokumentiert:** Eine meiner Schutzproben zeigte zunächst ein scheinbares Leck. Ursache war die Probe selbst: Sie hatte beim Entfernen der Bewegungsfreigabe das C-Pfad-Kennzeichen `auth.c` mitgelöscht. Wiederholt mit Kennzeichen besteht kein Leck. Der Fehlversuch ist trotzdem ein Befund, weil er eine Migrationsgefahr zeigt (Abschnitt 4.2 f, Probe P5).

**Kennzeichnung der Belege:** [O] Original · [S] Quellcode am Pin · [T] vorhandener Test · [P] eigene Gegenprobe · [W] Work-Bericht · [C] mein Erstbericht

---

## 2. Befundmatrix

### 2.1 Aussagen des Work-Berichts

| Nr. | Work-Aussage | Urteil | Beleg | Anmerkung |
|---|---|---|---|---|
| W1 | 9/70 Ziel- und Wegeversuche in 5/9 Runs betroffen; 7/70 nur gewählte Fassungen; 10/92 bzw. 12/92 mit lokalen Fällen | **bestätigt** | [O], Abgleich Abschnitt 3.2 | Rechnung und Fallliste nachvollzogen. Die Stichprobe ist gezielt, nicht zufällig; Work sagt das selbst. |
| W2 | User08 M19: fehlende Buchung wegen ungültigem Habitat-Scope; M21 bucht L1/S1 | **bestätigt** | [O] M19 `go {new:"down the stair into the catacombs"} within=loc.old_crown_catacombs` → `refused: invalid local habitat scope`; [S] `commands.js:1080`; [T] `user08_entry_board` „original entry at M19 needs reply-bound arrival“ | Von meiner Klassifikation übersehen (Abschnitt 3.6). Auf .284 behoben. |
| W3 | User08 M63: teilweise Szene, Händlerin bleibt beim Verlassen anwesend | **teilweise bestätigt** | [O] M58: X meldet `arrive` Marktviertel + `person.new` Käuferin; Prosa am Ladentresen. M63: „NOTHING TO BOOK“. M64: X nur `time`, Prosa „her voice through the door … the bolt going home“ | Die Abweichung zwischen HUD und Text ist real. Ursache ist der nie gebuchte Laden in M58, also ein Anwesenheitsfehler. Als Wegversuch zählt der Fall nur, wenn man Verlassen ohne Planner-Befehl als Weg wertet; Work markiert das selbst. |
| W4 | User17 M17 primär falsche Identität, M19 geerbt, M21 verweigert | **bestätigt** | [O] M18: `place.created loc.ruined_chapel_above_the_ford` (Art `site`, Elternknoten `realm.valedorn_crown`), Treppe als Kind der Kapelle, Tür als Kind der Katakomben, `link.1` Katakomben↔Tür. M20: Absatz als Kind der Kapelle. M22: `passage` + 3 `scene_context` + 2 `schema` + `arrival_evidence` | Meine Klassifikation hatte M17/M19 als „gebucht“ gezählt. |
| W5 | Zugang/Schwelle/Dahinter nicht an denselben Weg gebunden; „nachgewiesen für historische Fälle“; heutige Torprüfung funktioniert | **teilweise bestätigt** | [T] `location264` Test 2 grün, aber mit simulierter X-Reparatur bei M20; [P] P2 | Die Originalformulierung läuft auf .284 durch. Varianten erzeugen die Doppelkapelle erneut (Abschnitt 4.2 a). Die Ursache ist damit aktuell, nicht nur historisch. |
| W6 | User21 M55: lokale Fehlablehnung | **bestätigt** | [O] `go {scene:"the mound with its flank opened"} within=<Gräberfeld>` → refused; [S] `commands.js:927–930` (R2-08); [T] `r277_local_go` „R2-08 User21 M55: the mound "within" the barrow field …“ | Historisch (.276), seit .277 behoben. |
| W7 | User22/User23 M7/M8: verworfene Standpunktquittung am Tresen, Registrierung fortsetzbar | **bestätigt** | [O] je 1× `standpoint_evidence` „its words are not in the reply“; [S] `world.js:2968–2990` | Ohne Spielwirkung. Works Trennung von den Wegfehlern ist richtig. |
| W8 | User23: Reiseziele erreicht; `quest.ready` vor möglicher Abgabe; „getrennte Quest-/HUD-Rückmeldung“ | **teilweise bestätigt** | [O] M11 `place.created realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge` (`by: guild`, `population: adder`). M16 `quest.progressed` „REACH … done“ und `quest.ready` ohne Ablehnung. M19 Abgabe verweigert („has not arrived at public roadside verge“). M22 Ziel `reach:loc.ashbridge.verge` erst erfüllt | Buchung und vorzeitiges `quest.ready` sind richtig erkannt; letzteres hatte ich übersehen. Work übersieht dagegen die Ursache des falschen Ziels: zwei Orts-IDs für denselben Ort, erzeugt vom Gildengenerator (`guild.js:947–955`, `OUT_OF_TOWN`). |
| W9 | User24 M59: erzählerischer Übergriff, kein fehlgeschlagener Ortswechsel | **bestätigt** | [O] `offer.accept` ohne Weg; erzählte Ankunft im Privatbad `no_go` | Deckt sich mit meiner Einordnung als kanongemäß (D3). |
| W10 | User24 M61: auf .284 durch den veröffentlichten Fix gelöst | **bestätigt** | [T] `r283_user24` R1–R3; [C] Probe 5.2 | Gilt für die Originalform. Benachbarte Formen (`{scene}` mit Ladenname, allgemeiner Fokus, nur Hinausgehen) scheitern weiter; Work räumt diese Grenze ein. |
| W11 | User25 M17, erste Fassung: Fehler der Szenenzuordnung nach erfolgreicher Ankunft | **bestätigt** | [P] P3 | |
| W12 | User25 M21/22: mindestens die Schwelle hätte gebucht werden müssen | **bestätigt** | [P] P4 | |
| W13 | 18/18 gewählte HUD-Wege in den drei jüngsten Runs erfolgreich | **bestätigt** | [O] | Mein Wert 34/34 umfasst User21–User25. |
| W14 | Drei Blockaden reichen bis zum Archivende (U17, U24, U25); U23 endet nach Kampf | **bestätigt** | [O], Feedbackdateien | |
| W15 | Swipe rettet U04 M48 und U25 M18, nicht U25 M22 | **bestätigt**, mit Ergänzung | [S] `runtime.js:858–860` | Swipes verwenden die gespeicherte Planner-Deutung wieder. Eine zu enge Deutung (U25 M21) kann ein Swipe daher grundsätzlich nicht reparieren. Das fehlt bei Work. |
| W16 | Ursache 1: Die Wahl erreicht World bereits verengt | **bestätigt** | [O] M21 `to.scene="the den mouth upslope"`, `within=<Habitat>`, Zitat „i walk into the den“; [S] `commands.js:930`, `951–965`; `movement.js:35–39` (`localReach` = null bei Populationsland); [P] P4 | |
| W17 | Ursache 2: Die richtige Ankunft bindet den Kontext ihrer Folgen nicht | **bestätigt** | [S] `world.js:444–448` (`sceneOf`), `540–543` (`sceneMatches` über `samePlace`); [P] P3 | U08 M57–64 ist eine verwandte, aber andere Erscheinung (Anwesenheit). |
| W18 | Ursache 3 (Schwelle) | **teilweise bestätigt** | wie W5 | Aktuell für Varianten. |
| W19 | Ursache 4: Sonderpfade reparieren Kombinationen | **bestätigt** | [S] `commands.js:2569 ff.`, `world.js:551–580`, `travel_continuation.js:80–125`; [C] Probe 5.2 | |
| W20 | Ursache 5: Belegqualität ≠ örtliche Autorität | **bestätigt** | [S] `world.js:2968–2990` | |
| W21 | Codezitate in Abschnitt 3 | **bestätigt** | [S] Stichprobe | Geprüft: `runtime.js:858–864`, `firewall.js:428–442`, `extract.js:711–715`, `811–814`, `sections.js:20/99`, `living.js:737`, `background.js:87–88`, `revisions.js:19`, `action_input.js:133`, `travel_options.js:91/239`, `place_refs.js:9`, `commands.js:1123`, `travel_continuation.js:41`, `movement.js:35–39/282–322`, `world.js:2755 ff.`, `2968–2990`. Alle treffen. |
| W22 | `allowedArrival` gibt bei leerer Schrittliste `null` zurück; das ist keine Erlaubnis, die Autorität prüft die Firewall vorher | **bestätigt** | [S] `movement.js:283`, `firewall.js:438` | |
| W23 | Probe: M21-Original reproduziert alle 7 Ablehnungen | **bestätigt** | [P] P4 | |
| W24 | Probe: `{scene}`→`{new}` mit gleichem Text bucht den Eingang, nicht das Innere | **bestätigt** | [P] P4 | Das Innere wird als Ort angelegt (Link), aber nicht betreten. 0 Ablehnungen. |
| W25 | Probe: 3 + 12 = 15 Reiseminuten | **bestätigt** | [P] P4: `time.advanced 3:travel`, `12:travel`; [S] `world.js:2757–2767`; `content/rules.json:571` `go_min_same_settlement: 15` | |
| W26 | Probe: M21 ohne Commands bucht keine Ankunft | **bestätigt** | [C] Probe 5.5 | |
| W27 | Probe: M18 mit `answer.scene` = `arrive.at` bucht zwei Wölfe und ein Jungtier; der Angriff bleibt verweigert | **bestätigt** | [P] P3 | Zusätzlich drei Schutzfälle geprüft (Abschnitt 5). |
| W28 | Probe: Fold-, Speicher- und Revisionsumlauf ohne Fehler | **offen** (nicht nachgeprüft) | – | Steht mit meinen Fold-Befunden aus dem Erstbericht nicht im Widerspruch. |
| W29 | Vorhandene Tests 8/8, 11/11, 4/4 | **bestätigt** | [T] | |
| W30 | Empfehlung B statt eines vorab gebauten Ortsgraphen | **bestätigt** | Abschnitt 6 | |
| W31 | B kann GO, Annäherung, Fortsetzung und Handelsweg beim Endpunkt zusammenführen | **teilweise bestätigt** | Abschnitt 6.1 | Dungeonabschnitte und Straßenetappen bleiben eigene Systeme. Lokale Zeit und PULSE müssen ausdrücklich geregelt werden. |
| W32 | Erkennen von „zum Eingang / hindurch / Standpunkt“ ohne Wortlautregeln | **teilweise bestätigt** | Abschnitt 6.2 | Nur über ein strukturiertes Planner-Feld. Die Semantik bleibt beim Modell. |
| W33 | Bindung eines neu erzählten Orts an einen zuvor gezeigten Eingang | **offen** | Abschnitt 6.3 | Machbar, aber nur mit strukturierten Ankern und Eindeutigkeitsregel; nicht nachgewiesen. |
| W34 | „Kein zusätzlicher regulärer Provideraufruf nötig“ | **teilweise bestätigt** | – | Kein zusätzlicher Aufruf. Die P- und X-Schemata werden aber größer; Token- und Latenzwirkung sind nicht gemessen. Work sagt das selbst. |

### 2.2 Selbstprüfung meines Erstberichts

| Nr. | Aussage in [C] | Urteil | Beleg |
|---|---|---|---|
| C1 | User08 ohne Klassenfehler | **widerlegt** | W2. Ablehnungen auf Befehlsebene habe ich automatisch als „ohne Ortswechsel“ gezählt. |
| C2 | User17 M17/M19 gebucht | **widerlegt** | W4. Meine automatische Einordnung prüfte nur, *ob* gebucht wurde, nicht *wohin*. |
| C3 | K2 „freier Dungeoneintritt“: auf .284 weiterhin vorhanden, alle vier Fälle scheitern ([C] 4.2, Probe 5.3) | **widerlegt** | Abschnitt 4.3. Die Proben liefen auf archivierten Zuständen mit Identitätsfehlern früherer Builds. |
| C4 | Auflöserregel 3: Zugehörigkeit zu einem Dungeon identifiziert das Ziel | **widerlegt** | Sie widerspricht einer bewusst getesteten Engine-Regel: Dungeonwege gehören der Topologie (`user19_269`, Test „User19 M20: the told way into Mossback stays refused …“). |
| C5 | User23 M15 „falsch gebucht“ | **teilweise bestätigt** | Die Buchung folgte der gewählten HUD-ID. Falsch war die Identität des Ziels (Doppelidentität durch den Generator), nicht die Buchung. |
| C6 | „.283/.284: Jede freie Ortswahl ohne ID gerät in K1, K4 oder K5“ | **widerlegt** | User24 M55 (`go {new:"a public bath"}`) bucht das Bad. Richtig ist: 2 von 4 freien Wegen (gewählte Fassungen) betroffen. |
| C7 | Szenenbindung: Ortlose Deltas gehören nach abgelehnter Ankunft zum gesicherten Standort ([C] 7.1 (6)) | **widerlegt** | Abschnitt 7.2. Die Regel würde Folgen am unerreichten Ort beim PC buchen; der heutige Schutz verhindert das zu Recht ([P] P3, Variante 4). |
| C8 | `reach` steuert nur PULSE, Zeit und Narratorhinweis, nicht die Berechtigung | **widerlegt** | Innerer Widerspruch: Aus `reach` wird in [C] 7.1 (2) der Rahmen abgeleitet, und der Rahmen begrenzt die Ankunft. |
| C9 | K1 (formgebundene Autorität), K3 (Bewegung ohne Befehl) und K4 (Szenenbindung per Gleichheit) | **bestätigt** | W16, W17; [C] Probe 5.5 |
| C10 | K5 (Doppelidentität durch `OUT_OF_TOWN`) | **bestätigt** | W8; [S] `guild.js:947–955` |

---

## 3. Fallzahlen und Klassifikation

### 3.1 Warum die Nenner verschieden sind

| Merkmal | Work (70 bzw. 92) | Claude (221) |
|---|---|---|
| Stichprobe | 9 Runs, gezielt ausgewählt | 24 Runs, davon 3 Vollerhebung |
| Was als Versuch zählt | Lesart der **Spielerabsicht**: gewählter Ortswechsel, Ausgang, Eintritt, Weiterweg, Spur | **Engine-Signal**: `go`-, Reise- oder HUD-Befehl, Freigabe `approach`/`roam`, oder gebuchte bzw. abgelehnte Ankunft in gewählter Fassung oder Swipe |
| Tresen, Brett, Warteschlange | getrennt als 22 lokale Eingaben | im Nenner, meist „ohne Ortswechsel“ |
| Suche ohne gewählten Weg (`activity(search)`) | ausgeschlossen | im Nenner (18 Fälle `roam`) |
| Zug ohne Engine-Signal, aber mit Bewegungsabsicht | im Nenner (U04 M39, U08 M63) | **unsichtbar** |
| Zahlung, auf die der Narrator eine Ankunft erzählt | Fallmatrix, kein Versuch (U24 M59) | im Nenner (kanongemäß) |
| Swipes | betroffen, wenn **eine gespeicherte** Fassung abweicht; zusätzlich gewählte Fassungen allein | gewählte Fassung; Swipes gesondert |

**Lesart**
- Beide Verfahren sind legitim. Sie beantworten verschiedene Fragen.
- Meines ist mechanisch reproduzierbar, aber blind für zwei Dinge:
  - Bewegungsabsichten, die keine Engine-Spur hinterlassen. Das ist genau die Klasse K3, die ich nur fand, wenn der Narrator trotzdem bewegte.
  - Buchungen auf eine falsche Identität. Diese konnte meine Automatik nicht erkennen.
- Works Verfahren erfordert manuelle Lesung und ist dadurch genauer, aber schwerer zu wiederholen.

### 3.2 Abgleich der neun Work-Runs

| Lauf | Work: Versuche / betroffen | Claude veröffentlicht: Versuche / Klassenfehler | Claude korrigiert | Ursache der Differenz |
|---|---|---|---|---|
| User04 .159 | 14 (+3 lokal) / 1 (M47) | 16 / 0, dazu M47 als Swipe-Alternative | unverändert | Swipe-Zählweise. Meine 16 enthalten drei Suchen (M35, M45, M59); Work zählt M39 (V3-Route ohne Engine-Signal). |
| User08 .205 | 11 (+2) / 2 (M19, M63) | 12 / 0 | 1 (M19); M63 als Anwesenheitsfehler außerhalb des Nenners | C1. M63 hat kein Engine-Signal. |
| User13 .213 | 2 (+2) / 0 | 2 / 0 | unverändert | – |
| User17 .263 | 5 / 3 (M17, M19, M21) | 5 / 1 (M21) | 3 | C2 |
| User21 .276 | 9 (+5) / 0; M55 lokal | 12 / 0 | unverändert, M55 als lokale Fehlablehnung | Lokale Annäherungen zähle ich im Nenner (M7, M55, M63). |
| User22 .277 | 7 (+3) / 0 | 8 / 0 | unverändert | M7 (Tresen) |
| User23 .283 | 7 (+2) / 0 | 8 / 1 (M15) | 1 (M15, Identitätsfehler); zusätzlich `quest.ready` vorzeitig | C5/W8 |
| User24 .283 | 11 (+3) / 1 (M61) | 12 / 1 (M61) | unverändert | M59 bei mir im Nenner (kanongemäß) |
| User25 .284 | 4 (+2) / 2 (M17, M21) | 4 / 1 (M21), dazu M17 als Swipe-Alternative | unverändert | Swipe-Zählweise |
| **Summe** | **70 / 9** (gewählt: 7) | **79 / 4** (+2 Swipe) | **79 / 7** (+2 Swipe, +1 Anwesenheit) | |

**Ergebnis:** Nach der Korrektur sind wir uns bei den gewählten Fassungen in sechs von sieben Fällen einig: U08 M19, U17 M17/M19/M21, U24 M61 und U25 M21. Strittig bleiben nur:
- **U23 M15:** Identitätsfehler (ich) oder getrennte Quest-Rückmeldung (Work). Abschnitt 3.4.
- **U08 M63:** Anwesenheitsfehler; für Work ein betroffener Weg, für mich außerhalb des Nenners.

### 3.3 Swipes

- Works „mindestens eine gespeicherte Fassung weicht ab“ misst die **Häufigkeit des Fehlers** in der Erzeugung.
- Meine „gewählte Fassung“ misst den **Zustand, der in der Kampagne weiterlebt**.
- Für eine Architekturentscheidung ist Works Maß aussagekräftiger. Ein Fehler, den der Spieler per Swipe umgeht, kostet ihn trotzdem einen Zug und zeigt die Fehlerklasse.
- Work berichtet beide Werte (9/70 und 7/70). Das ist korrekt.
- **Ergänzung:** Ein Swipe kann nur Erzähl- und Extraktionsvarianz reparieren, keine Planner-Deutung (`runtime.js:858–860`: „swipes and regenerations reuse the interpretation“).
  - Deshalb half der Swipe in U25 M22 nicht: Beide Fassungen erhielten dieselbe Zeile „no other place is reached in this reply“.
  - Deshalb half er in U25 M18: Dort lag der Fehler im X-Feld `scene`.

### 3.4 Einzelfälle

**User08**
- **M19** ist ein vermeidbarer Zusatzzug. Ursache ist eine Ablehnung auf Befehlsebene: `CANNOT GO — local exploration needs the current habitat` (`commands.js:1080`). Der Planner hatte an den Eintrittswunsch ein `within` = Dungeon gehängt. Der Narrator schreibt daraufhin „The chapel held him where he stood.“
- **M63** entsteht aus M58. Die Prosa führt Alaric in einen Laden („Behind the counter … put it on the counter“), X meldet nur das Marktviertel und die Käuferin. Beim Verlassen gibt es keinen Befehl und keinen Ort zum Verlassen; die Käuferin bleibt im HUD anwesend.
- Das ist ein Anwesenheitsfehler. Ein Bewegungsbeleg allein kann ihn nicht lösen (Abschnitt 6.8).

**User17**
- Work hat recht. M18 legt auf der GO-Autorität zum Dungeon eine Kapelle auf Reichsebene an, darunter die Treppe als Kind der Kapelle. Die Tür hängt dagegen als Kind des Dungeons mit Link am Dungeon. Die Engine wusste also, dass der Weg in die Katakomben führt, stellte Alaric aber in einen fremden Zweig.
- M20 setzt diesen Zweig fort. M22 ist die Folge.
- Auf .284 läuft die Originalkette durch ([T] `location264` Test 2: M18/M20 bei `loc.old_crown_catacombs`, M22 in `l1_s1`). Die Grenzen dieser Korrektur zeigt Abschnitt 4.2 a.

**User21**
- Einig. M55 ist der Originalfall der .277-Regel (`commands.js:927–930`) und seitdem behoben.

**User23**
- Beide Berichte sehen je eine Hälfte:
  - **Work erkennt:** Die Buchung folgte der gewählten ID, und X durfte `quest.ready` melden, obwohl das maßgebliche Ziel `reach:loc.ashbridge.verge` nicht erfüllt war (M16 angenommen, M19 Abgabe verweigert, M22 Ziel erfüllt). Das ist ein eigener Fehler der Questautorität, den ich übersehen hatte.
  - **Ich erkenne:** Das HUD bot zwei Ziele für denselben Ort an:
    - das Jagdgebiet `realm.duskreach.the_plots_by_the_public_roadside_verge_outside_ashbridge`, angelegt vom Generator wegen „outside“ auf Reichsebene;
    - den bekannten Siedlungsort `loc.ashbridge.verge`.
- „Korrekt gebucht, aber falsches Questziel“ beschreibt das Symptom. Die Ursache ist eine **Doppelidentität**. Ohne sie gäbe es kein falsches Ziel zu wählen.

**User24**
- Einig zu M59 und M61. M61 ist für die Originalform auf .284 gelöst.
- Die benachbarten Formen aus meiner Probe 5.2 bleiben ein Beleg für Works Ursache 4.

**User25**
- Einig zu M17 (Szenenzuordnung) und M21 (verengte Wahl). Proben P3 und P4 bestätigen Works Beobachtungen im Detail.

### 3.5 Ist Works Trennung der Fehlerarten angemessen?

Work trennt Bewegungsfehler, Szenenfolgefehler und „korrekt gebucht, aber falsches Questziel“. Diese Trennung ist grundsätzlich richtig, weil die drei Arten verschiedene Reparaturen brauchen. Zwei Punkte fehlen:

1. **Eine vierte Art fehlt: Identitätsfehler.**
   - Die Buchung folgt der Autorität, aber die gebuchte ID verdoppelt einen bekannten Ort.
   - User17 M17 (erzählte Zugangsstätte) und User23 M15 (vom Generator angelegt) gehören zusammen.
   - Work ordnet den ersten als „falsche Ortszuordnung“ und den zweiten als Quest-/HUD-Rückmeldung ein. Diese Einordnung ist uneinheitlich.
2. **Zu streng gezählt:** nur U08 M63 als „betroffener Weg“. Work weist selbst darauf hin, dass der Fall bei einer reinen Endort-Metrik herausfällt.
   - Tresenquittungen hält Work korrekt getrennt.
   - Zu großzügig gezählt fand ich nichts.

### 3.6 Korrektur meiner Statistik

| Ergebnis (24 Runs, 221 Versuche, gewählte Fassungen) | veröffentlicht | korrigiert | Änderung |
|---|---:|---:|---|
| gebucht, korrekt | 175* | 172 | − U17 M17, M19; − U23 M15 |
| gebucht auf doppelte oder falsche Identität | (1) | 3 | U17 M17, M19 (erzählte Stätte); U23 M15 (Generator) |
| ohne Ortswechsel | 27 | 26 | − U08 M19 |
| kanongemäß abgelehnt | 8 | 9 | + U19 M21 (Dungeonwege gehören der Topologie) |
| nicht gebucht (Klassenfehler) | 9 | 9 | + U08 M19, − U19 M21 |
| teilweise gebucht | 2 | 2 | U11 M19, U20 M49 |
| **betroffen (Klassenfehler)** | **12 (5,4 %)** | **14 (6,3 %)** | |
| Läufe mit Klassenfehler | 10/24 | 10/24 | + User08, − User19 |

\* einschließlich U23 M15

**Die 14 betroffenen Versuche nach Ursache und Stand auf .284**

| Ursache | Fälle | Stand .284 |
|---|---|---|
| Formgebundene Autorität (K1) | U08 M19 · U24 M61 · U25 M21 | behoben · Originalform behoben, Nachbarformen offen · **offen** |
| Bewegung ohne Planner-Befehl (K3) | U01 M73, U11 M17, U15 M125 | Der World-Schutz ist richtig. Die Ursache liegt im Planner und ist **offen** (G1 zurückgestellt). |
| Identität | U17 M17, M19 (+ Folge M21) · U23 M15 | Originalformulierung behoben, Varianten **offen** ([P] P2) · **offen** (`OUT_OF_TOWN` unverändert) |
| Erzählter Übergriff in einen Dungeon; Ablehnung richtig, Beobachtungen verloren | U16 M35, M37 | hängt davon ab, dass P eine Annäherung liefert (`user16_scene.mjs` setzt diese Form voraus) |
| Teilbuchung | U11 M19 · U20 M49 | nicht nachgeprüft · behoben |
| Szenenbindung (K4), nur Swipe-Fassung | U25 M18 (Fassung 1) | **offen** |

**Außerhalb meines Nenners:** U08 M63 (Anwesenheit) und U23 M16 (vorzeitiges `quest.ready`).

---

## 4. Technische Ursachen

### 4.1 Works Kette Planner → Command → Autorität → Identität → N → X → Firewall/World → Präsenz → Fold

| Glied | Befund | Status |
|---|---|---|
| Planner | Verengt „walk into the den“ zu einem Fokus `the den mouth upslope` mit `within` (U25 M21). Hängt in U08 M19 ein `within` an einen Dungeoneintritt. Liefert in K3-Fällen keinen Weg. | belegt [O] |
| Command | `commands.js:930` löscht `within` der eigenen Abstammungslinie; `951–965` erzeugt bei `to.scene` nur `auth.approach`; `1080` verweigert `within` außerhalb eines Populationshabitats | belegt [S][P] |
| Bewegungsautorität | `localReach` = null bei Populationsland (`movement.js:35–39`), daher die Zeile „no other place is reached“. `allowedArrival` prüft nur vorhandene Schritte. | belegt [S] |
| Ortsidentität | Neue Orte über `{new:{name,kind,parent}}`. Wiedererkennung über Namen (`place_refs.js:9–62`), Torbindung über Aliasnamen und Struktur (`movement.js:138–183`, `266–273`), Generatororte über eine Wortliste (`guild.js:947`) | belegt [S][P] |
| Narrator | folgt der Spielerabsicht gegen die Zeile (U25 M22) | belegt [O] |
| Extractor | meldet `arrive`, `expected`, oberes `scene` und Szene je Delta; diese können sich widersprechen (U25 M18 Fassung 1) | belegt [O][P] |
| Firewall/World | `no_go` ohne Freigabe (`firewall.js:438`); `scene_context` nach unbestätigter Ankunft (`world.js:1571`) oder bei anderem Schauplatz (`1577–1580`) | belegt [S][P] |
| Präsenz | `scene.moved` setzt zurück; Anwesenheit nur über gebuchte Deltas; Verlassen eines ungebuchten Unterorts ändert nichts (U08 M63) | belegt [O] |
| Fold/Revision | konserviert die Entscheidung; der Fehler entsteht vorher | belegt [W], Revisionsprobe nicht nachgeprüft |

Work trennt bewiesene Ursachen und Annahmen sauber. Das zeigen etwa die Sätze „Für einen Anstieg der Häufigkeit seit .277 oder .281 gibt es keine kontrollierte Vergleichsmessung“ und „Nicht gemessen sind die Zuverlässigkeit eines künftig geänderten Modellvertrags“. Ich habe keine Stelle gefunden, an der Work eine Annahme als Beweis ausgibt.

### 4.2 Was Work übersieht oder unterschätzt

**a) Die heutige Torbindung ist eng und hängt an der Quittung (neu, [P] P2).**

`reportPlaceIdentity` (`movement.js:138–183`) bindet eine erzählte Zugangsstätte nur dann an das Tor, wenn vier Bedingungen zusammen erfüllt sind:
- Der Schritt zielt auf den Dungeon.
- Der Name der Stätte enthält einen Aliasnamen des Tors (Katakomben: „ruined chapel“, „chapel stair“, „chapel yard“, „chapel lodge“).
- Unter ihr hängt ein Innenraum.
- Ein `passage`-Delta führt von dort in einen Raum des Dungeons.

Meldet X dagegen `expected[1].arrived = true`, bucht World das Ziel unabhängig von Namen und Struktur. Ergebnis für User17 M18 auf .284 über den vollständigen Laufzeitweg:

| X-Quittung | Name der Stätte | `passage`-Delta | Ergebnis |
|---|---|---|---|
| angekommen | Original | ja | Dungeonwurzel |
| angekommen | „Roofless shrine above the ford“ | nein | Dungeonwurzel |
| nicht angekommen | Original | ja | Dungeonwurzel (Aliasbindung) |
| nicht angekommen | Original | nein | **neue Kapelle + Treppe** |
| nicht angekommen | „Roofless shrine …“ | ja | **neuer Schrein + Treppe** |
| nicht angekommen | „Roofless shrine …“ | nein | **neuer Schrein + Treppe** |

**Was daraus folgt**
- Die Identität eines bekannten Ziels entscheidet heute praktisch die Ja/Nein-Quittung des Extractors. Bei „nein“ entscheidet eine Namensliste.
- Das ist zugleich ein Argument *für* Works Vorschlag. Er baut die Quittung zu einer echten Endpunktbindung aus.
- Es zeigt aber auch: Ursache 3 ist aktuell, nicht historisch.
- Der Test „a different wayside shrine can be a real halt“ (`location264` Test 5) zeigt den Zielkonflikt. Derselbe Text kann ein echter Halt am Weg oder das anders beschriebene Tor sein. Unterscheiden kann das nur eine strukturierte Aussage von X, kein Name.

**b) Doppelidentität durch den Generator (User23).**
- `townSite` legt einen Jagdort nur dann in die Stadt, wenn sein Name kein Wort aus `OUT_OF_TOWN` enthält (`guild.js:947–955`).
- „the plots by the public roadside verge **outside** Ashbridge“ landet deshalb auf Reichsebene neben dem bekannten Ort `loc.ashbridge.verge`.
- Works Schritt 5 („derselbe Eingang darf durch wechselnde Beschreibung nicht verdoppelt werden“) deckt erzählte Verdopplungen ab, generierte nicht.

**c) Swipes verwenden die Planner-Deutung wieder** (`runtime.js:858–860`). Wiederherstellung per Swipe ist für Planner-Fehler wirkungslos (Abschnitt 3.3).

**d) Bewegung ohne Planner-Befehl (K3).**
- Diese Fälle liegen außerhalb von Works Stichprobe. Der nächste Verwandte ist U08 M63.
- Works Probe „M21 ohne Commands“ bestätigt, dass der Schutz nötig ist.
- Die Ursache liegt im Planner: „lets go ill help you out“ (U11 M17) ist nach D2 ein GO. Daran ändert keine World-Architektur etwas.

**e) Abhängige Ablehnungen.**
- Work zählt sie zu Recht nicht als eigene Spielerfehler. Ihre Menge ist aber der eigentliche Spielschaden. In meiner Gesamterhebung waren es veröffentlicht 42 in 12 Fällen (3,5 je Fehler). Nach der Korrektur aus 3.6 sind es 40 in 14 Fällen (2,9 je Fehler): User19 M21 fällt mit 2 heraus, die neu gezählten Fälle haben keine.
- Works Schritt 6 („Ungültige Nachfolger … isoliert“) behandelt sie richtig. Eine Abnahmegröße fehlt; vorgeschlagen in Abschnitt 9.4.

**f) Alle Szenenschutzregeln hängen an einem Kennzeichen ([P] P5).**
- `world.js:422`: `cPath = !!(auth.c || outcome.c)`. In `world.js` stehen 53 Bedingungen der Form `cPath && …`, darunter beide `scene_context`-Prüfungen.
- Meine fehlerhafte Probe zeigt die Wirkung: Ohne das Kennzeichen standen nach `no_go` drei Wölfe als `aware` beim PC.
- Wer `auth` durch einen neuen Belegtyp ersetzt (Works Schritt 2, meine `moves[]`), muss dieses Kennzeichen sicher mitführen. Sonst schalten sich die Schutzregeln still ab.

**g) Questautorität.** X durfte in U23 M16 `quest.ready` melden, ohne dass das Ziel erfüllt war. Das ist ein eigener Mangel außerhalb der Bewegungsarchitektur. Works Schritt 7 nennt die richtige Richtung („Quest-REACH referenziert den erreichten Ort“).

### 4.3 Was K2 tatsächlich war (Selbstkorrektur)

| Fall | Tatsächliche Ursache | Stand .284 |
|---|---|---|
| User17 M21 | Folge der Identitätsfehler M17/M19 | Originalkette läuft durch ([T] `location264` Test 2). Varianten: 4.2 a |
| User19 M21 | Der Narrator erfand einen zweiten Zugang (Bau mit Stufen). Dungeonwege gehören der Engine. | Bewusst so ([T] `user19_269`, Test „User19 M20: the told way into Mossback stays refused, the next narration hears it is no established way; the den is a detour without threshold“). Seit .269 hört der Narrator davon (Test „User19 T11 narrator block …“). Kanongemäß. |
| User16 M35/M37 | Der Spieler wollte sich anschleichen, der Narrator führte ihn in den Stolleneingang. Die Ablehnung war richtig, die Beobachtungen gingen verloren. | Die Regression erwartet einen Standpunkt außen (`tools/replay/user16_scene.mjs`, P- und X-Antwort darauf angepasst). |
| User11 M19 (.208) | GO zum Dungeon gebucht; nur die Passage durch das Kapelleninnere abgelehnt | nicht nachgeprüft |

**Fehler meiner Probe 5.3:** Sie hat nur den letzten Zug auf dem archivierten Zustand wiederholt. Dieser Zustand enthielt die Identitätsfehler früherer Builds, die .284 gar nicht mehr erzeugt. Richtig wäre die ganze Kette über den Laufzeitweg gewesen, wie in den Regressionen.

---

## 5. Gegenproben

| Nr. | Aufbau | Ergebnis |
|---|---|---|
| P1 | Vorhandene Regressionen am Pin (Abschnitt 1) | 31/31 grün |
| P2 | User17 M18 über `processReplyAny` + `runExtraction` mit Fixture `tests/replay/location/user17.json.gz`. Variiert: X-Quittung, Name der Stätte, `passage` | Tabelle in 4.2 a |
| P3 | User25 M18, erste Fassung, Zustand vor M18; X-Feld `scene` variiert | siehe unten |
| P4 | User25 M21, beide M22-Fassungen: Originalbefehl `{scene}`+`within` gegen `{new}`+`within` mit gleichem Text | siehe unten |
| P5 | wie P3, Freigabe ohne `auth.c` (eigener Fehlversuch) | Wölfe anwesend trotz `no_go`; mit `auth.c` sauber abgelehnt. Belegt 4.2 f. |
| P6 | Originalabfragen: U08 M19/M58/M63/M64; U17 M15–M22; U19 M19–M22; U21 M55; U22/U23 M7/M8; U23 M11–M27 | Fallangaben in den Abschnitten 2 und 3 |

**P3 – Übernimmt die Endpunktbindung Figuren ohne unzulässige Folgen?**

| Variante | PC-Ort | anwesend | Kampf | Ablehnungen |
|---|---|---|---|---|
| Original (`scene` = Habitat) | Bau | – | nein | 2× `creature.new`, 2× `aware`, `hostile`: `scene_context` |
| `scene` = `arrive.at` | Bau | 2 Wölfe + Jungtier | nein | 2× `hostile:attack_commitment` |
| `scene` = `arrive.at`, ohne Bewegungsfreigabe (`auth.c` erhalten) | Habitat | – | nein | `arrive:no_go`, alle Folgen `scene_context` |
| `scene` = `arrive.at`, ohne `arrive` | Habitat | – | nein | alle Folgen `scene_context` |

Works Befund ist damit bestätigt und um die Schutzfälle ergänzt:
- Die Bindung an den erreichten Endpunkt übernimmt die dort erzählten Tiere.
- Ein unmittelbarer Angriff braucht weiter seinen eigenen Beleg.
- Ohne Ankunft entsteht weder Ort noch Anwesenheit.

**P4 – Umtypisierung von User25 M21**

| Fassung | Befehl | Freigabe | PC-Ort | Zeit | neue Orte | Ablehnungen |
|---|---|---|---|---|---|---|
| gewählt | Original `{scene}`+`within` | `approach` | Habitat | – | – | 7 |
| gewählt | `{new}`+`within` | `within` / Habitat | Baumund | 3 + 12 Min. | Baumund, Bauinneres (nur Link) | 0 |
| erste | Original | `approach` | Habitat (+ Fokus) | – | Bau unter dem Stein (Link) | 2 |
| erste | `{new}`+`within` | `within` | Habitat (ohne Fokus) | – | Bau unter dem Stein (Link) | 1 |

Zwei Befunde:
- Bestätigt ist Works Warnung: Ein bloßes Umetikettieren in GO bringt die GO-Mindestzeit von 15 Minuten für dreißig Schritte (`world.js:2757–2767`).
- Neu: Beim Umetikettieren geht in der ersten Fassung der Standpunkt verloren.

**Bewertung von Works Tests und Proben**

**Stärken**
- Originalpräfix, Änderung eines einzigen Feldes, gleiche Prosa.
- Getrennte Prüfung von Ankunft, Anwesenheit und Angriff.
- Work kennzeichnet selbst, dass die vorhandenen Tests bekannte P- und X-Antworten vorgeben.

**Lücken**
1. Works World-Proben beginnen hinter dem Parser. Für Identitätsfragen ist das zu spät (Abschnitt 1).
2. Kein Negativfall für einen umbenannten oder zweiten Kandidaten am selben Anker (P2 füllt das).
3. Kein Negativfall „Folgen am unerreichten Ort“ (P3, Varianten 3 und 4 füllen das).
4. Kein Fall für die generatorseitige Verdopplung (User23).

---

## 6. Prüfung von Works Architekturvorschlag

### 6.1 Ist B einheitlich genug?

**Ja, für die Frage nach dem zulässigen Endpunkt.**

| Heutiger Pfad | Entsprechung in B |
|---|---|
| `go <id>` | Beziehung „Ort aufsuchen“, bekanntes Ziel |
| `go {new}` | „aufsuchen“, offenes Ziel |
| `{new}`+`within` | „Spur in einem Gebiet folgen“ |
| `{scene}` / Annäherung | „beim Objekt stehen“ oder „bis vor“ |
| Fortsetzung | gespeicherter Weiterweg |
| Handelsweg | Suchziel mit Eigenschaften |

Das deckt alle fünf heutigen Autoritätswege ab. Die Reparaturlogik, die heute an der Form hängt, entfällt damit.

**Nicht vereinheitlicht und richtig so**
- **Dungeonabschnitte:** Topologie, Tor, Gebühr, Kapazität (`sections.js`, `living.js:737`).
- **Straßenetappen mit PULSE-Halt.**

B behält beide als Verbraucher (Works „Behalten“-Liste).

**Lücke:** Lokale Zeit und Exposition sind nur als Grundsatz formuliert („Lokalstrecke und Fernreise behalten unterschiedliche Zeit-/Expositionsregeln“). P4 zeigt, dass der heutige Code jede Ankunft an einem anderen Ort mit der GO-Mindestzeit belegt (`world.js:2757`). B muss die Zeitart deshalb im Beleg tragen. Sonst wird jede lokale Ankunft zur 15-Minuten-Reise.

### 6.2 Kann die Engine ohne Wortlautregeln erkennen, ob der Spieler zum Eingang, hindurch oder nur zu einem Standpunkt wollte?

**Nein, die Engine nicht. B verlagert diese Deutung in ein strukturiertes Planner-Feld.**

Das ist trotzdem ein echter Fortschritt gegenüber heute, aus zwei Gründen:
1. **Die Engine enthält heute Wortlautregeln.** Beispiele:
   - `entersThisDungeon(…)` über das Spielerzitat (`commands.js:937`, `1014`, `1076`, `1121`) sowie `GATE_WORDS` (`commands.js:1121`);
   - `OUT_OF_TOWN` (`guild.js:947`);
   - die Torregex in `gateAlias` (`movement.js:270`);
   - Wortbedingungen in `travel_continuation.js:106–113` (u. a. eine Verbliste `walked|reached|arrived|entered …`).

   B ersetzt sie durch ein Feld, dessen Bedeutung testbar ist.
2. **Heute hat die technische Form Autoritätsfolgen über ihre Bedeutung hinaus.** `{scene}` verbietet jede Ankunft, `{new}` erlaubt sie. In B bestimmt die Beziehung nur das erlaubte Ende.

**Grenze:** Wenn P falsch einordnet, bleibt B so schlecht wie P.
- U25 M21 zeigt, dass P „walk into the den“ zum Standpunkt verengt hat.
- Works Text klärt nicht, was geschieht, wenn X ein Ende *jenseits* des erlaubten meldet (P: „bis vor“, X: „hindurch“).
- Die Beispiele legen nahe, dass dann das erlaubte Ende gebucht wird („Halt an der Schwelle ist zulässig“). Ausdrücklich geregelt ist es nicht. Ich ergänze das als Regel R4 in Abschnitt 9.

### 6.3 Kann ein neu erzählter Ort eindeutig an einen zuvor erwähnten Eingang gebunden werden, ohne beliebige Orte im selben Gebiet zuzulassen?

**Nur unter drei Bedingungen, die B heute nicht festlegt.**

1. **Der Anker muss vor dem Zug strukturiert existieren.**
   - In User25 M20 gab es den Baumund nur als Hinweis-Thread (`thread.t8.1`, Art `sign`: „… toward a shadowed den mouth of old stone, some thirty paces off“). Es gab keinen Ort, kein `feature` und keine Passage.
   - Works „im vorigen Zug sichtbarer Anker“ muss deshalb eine **ID** sein: `thread` (Art `sign`), `feature`, `place.reported`, `passage`, `link` oder Tor.
   - P braucht eine kurze Ankerliste, so wie heute `LOCAL REACH`. Sonst wird der Anker wieder über einen Namensvergleich gefunden, also über eine Wortlautregel durch die Hintertür.
2. **X meldet, welchen Anker der erreichte Ort verwirklicht.** Das ist Modellsemantik und deterministisch nicht prüfbar. Prüfbar sind:
   - Art und Elternknoten im Gebiet;
   - ein Beleg in der Prosa (`narratedSummary`, wie bei Standpunkten);
   - **Eindeutigkeit**.
3. **Eindeutigkeitsregel:** Ein Anker wird von höchstens einem Ort verwirklicht. Zwei Kandidaten oder ein zweiter Ort für denselben Anker führen zum letzten sicheren Punkt.

**Restrisiko:** X beschriftet falsch. Der Schaden bleibt auf das Gebiet und auf zuvor eingeführte Anker begrenzt. Er ist deutlich kleiner als heute, wo ein Name oder eine Wortliste entscheidet (4.2 a, 4.2 b).

### 6.4 Seite der Schwelle

- Mit den heutigen Datenformen darstellbar: Ein Eingang ist ein Ort der Art `site` (außen), ein Innenraum der Art `interior`, beide verbunden durch `link` mit den Enden `a` und `b`.
- P4 erzeugt genau diese Struktur (Baumund, Link, Bauinneres).
- Die „Seite“ ist also, an welchem Ende des Links der PC steht. Dafür braucht es keinen neuen Speicher.
- Für Dungeons gibt es das bereits als Wurzel/Tor gegenüber Abschnitt.
- Für einen Tresen gibt es keine Schwelle; dort bleibt der Standpunkt ein bloßer Fokus. Work sagt das ausdrücklich („eine Sitzbank wird kein Kartenknoten“).

### 6.5 Dungeoneingänge

- B lässt die Topologie in Ruhe. Das ist richtig und deckt sich mit dem User19-M20-Test in `user19_269`.
- **Präzisierung:** Für einen Schritt, der auf Dungeon D zielt, nennt der Beleg die **Tor-ID** als einzigen Eingang.
  - X meldet, ob das Tor erreicht wurde und auf welcher Seite.
  - Damit entfallen Aliasnamen und Torregex (4.2 a).
  - Ein erzählter Nebenzugang bleibt ein Umweg ohne Schwelle, wie heute.

### 6.6 PULSE und Reisezeit

- Works Grundsatz „ein Wurf pro Strecke, keine pauschalen Zusatzminuten für Teilabschnitte“ ist richtig.
- Es fehlt die Festlegung, welche Zeitart ein lokaler Beleg trägt (6.1).
- Work beobachtet für den Originalbefehl PULSE `obstacle` und hält fest, dass der umgetypte Zug „natürlich nicht mehr dasselbe Szenenhindernis“ würfelt. Meine P4 lief ohne PULSE (`skipPulse`) und prüft das nicht selbst.
- Die Art muss am Beleg hängen, nicht an der technischen Form.

### 6.7 Begleiter

- Works „aktuelle Zustimmung und tatsächliche Mitbewegung“ entspricht D2.
- Ich habe dazu keinen Widerspruch gefunden. Eigene Proben habe ich dazu nicht gemacht.

### 6.8 Ereignisreihenfolge, Präsenz, Persistenz

- „In kausaler Reihenfolge buchen“ und „pro Bewegung nur eine schreibende Instanz“ treffen das heutige Problem genau.
  - `world.js:444–448` und `732–734` werten `answer.scene`, `expected`, `arrive.at` und `reportedEndpoints` getrennt aus.
  - Das sind die von Work genannten vier Stimmen.
- **Offen bleibt Präsenz ohne Ortswechsel** (U08 M63). Ein Bewegungsbeleg kann das Verlassen eines nie gebuchten Ladens nicht ausdrücken. Dafür braucht es eines von zwei Dingen:
  - Der Laden wird beim Betreten gebucht (heute nur auf dem Handelsweg, `world.js:551–580`).
  - X meldet ausdrücklich, dass die Händlerin zurückbleibt.

  Das gehört zur Präsenzführung, nicht zur Bewegungsarchitektur.
- Persistenz: kein Widerspruch.

### 6.9 Gesamturteil zu B

B ist fachlich richtig geschnitten und baut organisch auf dem auf, was .284 schon hat. Die Ja/Nein-Quittung wird zur Endpunktbindung ausgebaut, und `stepFields` wird zum Beleg.

Die drei offenen Stellen (Anker, Ende jenseits der Erlaubnis, lokale Zeit) sind lösbar. Ohne ausdrückliche Lösung würde B aber dieselben Wortlaut- und Namensreparaturen neu brauchen.

---

## 7. Vergleich mit meiner Empfehlung A – Widerlegungsversuch

### 7.1 Gemeinsamkeiten

Meine A (Bewegungsplan vor der Erzählung, Ankunftsauflösung danach) und Works B gehören zur selben Familie. Works Alternative A (vorab gebauter Ortsgraph) empfehlen beide Berichte nicht.

Gemeinsam sind:
- ein Beleg je Bewegung;
- Teleportschutz ohne Beleg;
- `allowedArrival` für bekannte Ziele;
- unveränderte Dungeontopologie;
- Fold ohne Umbau;
- Swipe als neue Erzählung derselben Absicht.

### 7.2 Wo meine Empfehlung A widerlegt ist

1. **Der Rahmen ist für lokale Schritte zu weit.**
   - Meine Regel 5 („bei unbekanntem Ziel: P im Rahmen = neuer oder bekannter Unterort“) ließe bei „zum Tresen“ einen erzählten Gang ins Hinterzimmer der Gildenhalle zu.
   - Bei „zum Hügel“ ließe sie den Gang ins Hügelinnere zu.
   - Das verletzt die Spielerhoheit. Das Gebiet begrenzt, *wo* ein Ende liegen darf. *Welches* Ende erlaubt ist, muss aus Beziehung und Ziel folgen. Das ist Works „erlaubtes Bewegungsende“.
2. **Regel 3 (Zugehörigkeit identifiziert das Dungeonziel)** widerspricht der getesteten Regel, dass Dungeonwege der Topologie gehören (4.3). Für User17 ist sie unnötig, weil dort die Quittung entscheidet (4.2 a).
3. **Szenenbindung nach abgelehnter Ankunft (7.1 (6), letzter Punkt).**
   - „Ortlose Deltas gehören zum gesicherten Standort“ würde die Wölfe eines unerreichten Baus neben den PC stellen.
   - Der heutige Schutz (`world.js:1571`) verhindert genau das. P3, Varianten 3 und 4, zeigen, dass er greift.
   - Richtig ist Works Modell: Folgen sind *vor Abgang*, *Zwischenpunkt* oder *nach Ankunft* verortet. Nach einem verworfenen Schritt fallen die nachfolgenden, ungebundenen Folgen weg.
   - Damit schrumpft der Nutzen, den ich A zugeschrieben hatte („ohne Verlust gültiger Folgen“): Gültig bleibt nur, was vor dem Abgang oder an einem Zwischenpunkt geschah.
4. **Widersprüche im Detail:**
   - `reach` soll nur PULSE und Zeit steuern, bestimmt aber den Rahmen (C8).
   - Die eine Narratorzeile „The story decides where his way actually ends within ‹Rahmen›“ lädt zum Übergriff ein (U24 M59/M60). Der Narrator braucht die erlaubten Enden, nicht nur das Gebiet.
5. **Der Adapter verspricht zu viel.** „Die Formwahl des Planners verliert ihre Autoritätswirkung, bevor der Planner selbst geändert wird“ stimmt nur halb.
   - Ein Adapter kann `{scene}` nicht in „hindurch“ zurückverwandeln, weil P die Information schon verloren hat (Work: „die semantische Verengung … steht bereits im Planner-Output“).
   - Zudem würde der Adapter jedes `{scene}` zu einem möglichen Ortswechsel machen; siehe Punkt 1.

### 7.3 Wo Work überlegen ist

- Beziehung und erlaubtes Ende statt `reach`/`enter`-Bits.
- Meldung von X je Schritt mit Ergebnis (erreicht, unterbrochen, blockiert, nicht aufgebrochen), Seite der Schwelle und Verortung der Folgen.
- „Eine schreibende Instanz pro Bewegung“ als ausdrückliches Prinzip.
- Schärfere Trennung von Belegqualität und Autorität (Ursache 5).
- Vorsichtigere Migration: erst historische Züge durch alten und neuen Vertrag auf dem Papier vergleichen, dann ein durchgängiger Weg, dann Rückbau.
- Ausdrückliche Abnahme der Zeit und des Würfels je Teilstrecke.

### 7.4 Wo A unnötig komplex ist

- **Rahmenarten:** `frame.kind` mit sechs Arten und eine Funktion, die `localReach`, `localRestricted`, `newPlaceScope` und `scope` auf einmal ersetzt. Ein Gebiet je Beleg reicht.
- **Doppelte Datenhaltung:** `route.stops`, `limits` und `pulse` im Plan verdoppeln Daten, die die Teilsysteme (Gebühr, Kapazität, PULSE) schon führen. Der Beleg muss sie nur referenzieren.
- **Doppelte Logik:** Sieben Auflöserregeln, von denen Regel 4 `allowedArrival` nur nacherzählt.

### 7.5 Was aus A bleibt

- **Generatorseitige Ortsidentität:** `anchor_place` statt `OUT_OF_TOWN`. Work fehlt das (4.2 b).
- **Enthaltensein statt Gleichheit als Rückfallregel:** wenn `answer.scene` ein Vorfahre des bestätigten Endes ist. Sie gilt nur *nach* bestätigter Ankunft, wie P3 Variante 2 zeigt.
- **Abnahme der Gleichwertigkeit:** HUD-Weg und Freitextweg müssen bei gleicher Absicht zum selben Zustand führen.
- **K3** als eigene Fehlerklasse im Planner.
- **Messgröße:** abhängige Ablehnungen je Fehler.

---

## 8. Notwendige Korrekturen am Work-Vorschlag

1. **Anker als ID festlegen (Schritt 1).**
   - Ein Zielanker ist eine bestehende ID: Ort, Tor, Link, Passage, `feature` oder `thread` der Art `sign`.
   - P erhält eine kurze Ankerliste.
   - X muss neue mögliche Ziele strukturiert hinterlassen. User25 M20 tat das bereits über `thread.t8.1`.
2. **Ende jenseits der Erlaubnis regeln (Schritte 2, 5, 6).**
   - Meldet X ein Ende hinter dem erlaubten auf demselben Ankerweg, wird das erlaubte Ende mit seinen Folgen gebucht.
   - Das Jenseits bleibt als Link oder bekannter Ort ohne Betreten bestehen. Folgen jenseits fallen weg.
   - Das HUD bietet den nächsten Schritt über den Link an (`travel_options.js`).
   - Ein Ende abseits des Ankerwegs führt zum letzten sicheren Punkt.
3. **Standpunkt und Außenseite zusammenlegen (Schritte 1, 2).**
   - „Beim Anker stehen“ und „bis vor den Anker“ ergeben dieselbe Buchung: Der PC steht an der Außenseite des Ankerorts, wenn X diesen verwirklicht, sonst an einem Fokus.
   - Für die Spielerhoheit zählt die Seite der Schwelle, nicht der Unterschied zwischen Standpunkt und Ort.
   - Damit wird User25 M21/22 auch mit der heutigen verengten Planner-Deutung buchbar: Baumund, Steinschlag und Link nach innen, Inneres nicht betreten. Das entspricht exakt der gewählten Erzählung.
   - **Voraussetzung:** X meldet, welchen Anker der erreichte Ort verwirklicht (`realizes`). Solange P noch keine Anker-ID liefert, erlaubt ein Standpunktbeleg als Ende die Außenseite eines der offenen Anker *dieses Gebiets* aus den Vorzügen.
   - **Restrisiko bis G1:** Der Narrator führt zu einem anderen offenen Anker im selben Gebiet als dem gemeinten. Das bleibt auf die Außenseite begrenzt und überschreitet keine Schwelle. Mit Anker-ID aus P ist es geschlossen.
4. **Zeitart und PULSE-Art am Beleg (Schritt 3).**
   - Lokale Belege tragen keine GO-Mindestzeit (`world.js:2757–2767`). Es gilt die erzählte Zeit bzw. die Szenenzeit.
   - Die PULSE-Art folgt dem Beleg, nicht der Befehlsform.
5. **Identität aus dem Generator (Schritt 5).**
   - Gildenorte erhalten ihren Bezugsort als ID (`anchor_place`). `townSite` und `OUT_OF_TOWN` entfallen.
   - Das HUD bietet keinen zweiten Eintrag für denselben Ort an.
6. **Questmeldungen (Schritt 7).** `quest.ready` oder `quest.progressed` aus X gelten nur, wenn das maßgebliche Engine-Ziel erfüllt ist (U23 M16). Getrennter Fix, kein Bewegungsthema.
7. **Swipe (Schritt 7).**
   - Ausdrücklich festhalten: Ein Swipe ändert den Beleg nicht.
   - Planner-Fehldeutung lässt sich nur durch Regel 2/3 abfangen oder durch neue Eingabe korrigieren.
8. **C-Pfad und Schutzregeln (Umbau).** Der neue Belegtyp muss das Kennzeichen `c` tragen, oder `cPath` muss neu definiert werden. Ein Test belegt, dass ohne Beleg keine Folge eines unerreichten Orts beim PC landet (P3, Varianten 3 und 4).
9. **Proben über den Parser.** Abnahmeproben für Identität laufen über `runExtraction`, nicht direkt über `applyWorld`.

---

## 9. Überarbeitete Empfehlung

### 9.1 Zielarchitektur

**B mit den Korrekturen aus Abschnitt 8:** ein begrenzter Beleg je Bewegungsschritt vor der Erzählung, eine Bindung des tatsächlich erreichten Endpunkts beim Weltabgleich, ein Schreiber.

Das steht im Einklang mit den Festlegungen vom 29.11.:
- Ortsbuch bleibt.
- Keine Vorab-Buchung von Orten.
- Keine Kanonänderung erforderlich.

Die Planner-Änderung (G1) bleibt eine eigene Entscheidung. R3/R4 machen zusammen mit der erweiterten X-Meldung den wichtigsten offenen Fall aber schon vor G1 buchbar.

### 9.2 Vertragsskizze

Die Feldnamen sind ein Entwurf, keine Schnittstelle.

**Beleg je Schritt** (Engine, vor N; ersetzt `gos`, `approach`, `tradeWalk` und `continuation` als Autorität):

```json
{ "step": 1, "origin": "<scene.at>", "c": true, "revision": "<input_hash>",
  "relation": "stand_at | up_to | reach | through | out_of | search_in",
  "target": { "id": "<Ort|Tor|Link>" | null, "anchor": "<thread|feature|passage-ID>" | null, "search": "<Eigenschaften>" | null },
  "area": "<Orts-ID>",
  "ends": ["<ID>", "anchor_place:outside", "new_in_area", "standpoint"],
  "travellers": ["pc", "npc.x"],
  "time": "scene | local | road",
  "pulse": "<Ergebnis des einen Wurfs>",
  "gate": { "dungeon": "<id>", "gate": "<id>" } }
```

**Meldung von X je Schritt** (erweitert das heutige `expected[seq]`):

```json
{ "step": 1, "result": "reached | stopped | blocked | not_departed",
  "end": { "ref": "<id>" | { "new": { "name": "…", "kind": "site|interior|wilderness", "parent": "<id>" } },
           "realizes": "<Anker-ID>" | null, "side": "outside | inside" | null },
  "evidence": "<kurzes Zitat>" }
```

**Verortung der Folgen:** `{ "step": 1, "phase": "before | between | after" }`. Standard ist `after` für den letzten bestätigten Schritt, wie heute über die Reihenfolge der `seq`.

### 9.3 Deterministische Regeln

| Regel | Inhalt | Heutige Entsprechung |
|---|---|---|
| R1 | Ohne Beleg keine Bewegung | `firewall.js:438` (`no_go`) |
| R2 | Ein Ende nur aus `ends`. Bekannte ID und Dungeonabschnitt haben Vorrang vor einem neuen Ort. | `allowedArrival` |
| R3 | Ein Anker wird von höchstens einem Ort verwirklicht. Zwei Kandidaten führen zum letzten sicheren Punkt. Kein Namensvergleich. | ersetzt `reportPlaceIdentity`-Aliasnamen und `gateAlias` |
| R4 | Ein Ende jenseits der Erlaubnis auf demselben Ankerweg wird auf das erlaubte Ende gekürzt. Das Jenseits bleibt Link oder bekannter Ort, das HUD bietet den Schritt an. | neu |
| R5 | Dungeon: Nur das Tor ist Eingang. Abschnitte folgen der Topologie. Ein erzählter Nebenzugang ist ein Umweg. | `user19_269` (User19 M20), `sections.js` |
| R6 | Zeit und Würfel nach `time` und `pulse`. Ein Wurf je Strecke. Keine GO-Mindestzeit bei `scene`/`local`. | `world.js:2757–2767` anpassen |
| R7 | Folgen nach `phase`. Nach verworfenem Schritt fallen `after` und ungebundene Folgen weg. `before`/`between` bleiben. | `world.js:1571–1580` |
| R8 | Ein Schreiber: Nur die Auflösung erzeugt `scene.moved` und `place.created` für Bewegung. `answer.scene`, `expected`, `arrive.at` und `reportedEndpoints` sind ihre Eingaben. | `world.js:444–448`, `732–734` |

**Zusätzlich, außerhalb der Bewegung**
- `anchor_place` im Gildengenerator.
- Questmeldungen von X nur bei erfülltem Ziel.
- Präsenz beim Verlassen nicht gebuchter Unterorte (U08 M63) als eigenes Thema.

### 9.4 Reihenfolge

| Stufe | Inhalt |
|---|---|
| M0 · Messrahmen | Gleichwertigkeit HUD/Freitext; Proben über den Parser; Grundmenge aus Works Abnahmetabelle plus P2 (umbenannte Kapelle), P3 Varianten 3/4 (Folgen am unerreichten Ort), User23 (Generatorverdopplung) und P4 (lokale Zeit). |
| M1 · X additiv | Schrittmeldung und Anker zunächst nur protokollieren und gegen die heutigen Entscheidungen auf den Originalen vergleichen. Works „auf dem Papier/deterministisch vergleichen“. |
| M2 · Bekannte Ziele | Auflösung über Quittung und Tor-ID; Aliasnamen und Torregex entfallen. |
| M3 · Lokale Belege | Annäherung, `within` und Handelsweg auf `relation`/`ends`; R4 und R6. Mit der X-Meldung aus M1 ist U25 M21 auch ohne Planner-Änderung buchbar. |
| M4 · Planner | `relation` und `anchor` (G1; braucht eine eigene Freigabe). |
| M5 · Rückbau | `reportedContinuation`-Wortbedingungen, Handelsweg als eigener Autoritätsweg, `OUT_OF_TOWN`, `gateAlias`-Regex. |

**Abnahmegrößen**
- alle Positiv- und Negativpaare aus Works Tabelle und M0;
- abhängige Ablehnungen je Bewegungszug (Ziel: nur noch Folgen am wirklich unerreichten Ort);
- zusätzliche Spielerzüge je gewöhnlicher Bewegung;
- Gleichheit nach Revision und Reload.

### 9.5 Entscheidungsbedarf

1. Soll der Standpunkt am Anker mit der Außenseite des Ankerorts zusammenfallen (Korrektur 3)? Das berührt die .277-Formulierung „ein Szenenfokus innerhalb des eigenen Ortes ist derselbe lokale Ansatz“ nur in der Auslegung, nicht im Wortlaut.
2. Ab welcher Stufe darf der Planner-Vertrag geändert werden (G1)?
3. Sollen Gildenorte ihren Bezugsort als ID erhalten (`anchor_place`)? Das ist eine Änderung im Content-Generator.

---

## 10. Offene Punkte

- **Nicht gemessen:** wie verlässlich P eine Beziehung und X die Verwirklichung eines Ankers unter freier Sprache melden. Beide Berichte haben das nicht gemessen.
- **Nicht nachgeprüft:** Works Revisions- und Persistenzprobe (W28); User04 (V3-Zeit); User11 M19 auf .284.
- **Präsenzführung ohne Ortswechsel** (U08 M63): Die Lösung liegt außerhalb dieses Vertrags.
- **Wirkung auf Token und Latenz** der erweiterten P- und X-Schemata.

---

## Anhang A – Gegenproben reproduzieren

Alle Proben liefen lokal gegen einen Arbeitsbaum des Pins `0fe1ba53`. Es gab keine Modellaufrufe. Die Skripte liegen nicht im Repository; der Aufbau ist hier so beschrieben, dass er nachgebaut werden kann.

- **P1:**
  ```bash
  node --test tests/replay/location264.test.js tests/replay/user19_269.test.js tests/v4/r283_user24.test.js tests/v4/r277_local_go.test.js tests/v4/user08_entry_board.test.js
  ```
- **P2:** Nachbau von `run()` aus `tests/replay/location264.test.js`.
  - Für M1–M18 die Fixture-Antworten verwenden. In M18 die `extract`-Antwort und, bei Umbenennung, auch die Prosa abändern:
    - `Ruined chapel above the ford` → `Roofless shrine above the ford`, Prosa `chapel` → `shrine`;
    - `passage`-Deltas entfernen;
    - `expected = {1:{arrived:false}}` setzen.
  - Danach `host.foldChat` und `scene.at` sowie neue Orte lesen.
- **P3:**
  - Zustand vor M18: `host.foldChat(chat, 18)` aus `testrun_10b/user-20261203-033638-284/originals/chat.jsonl` (ohne Kopfzeile).
  - Eingabe: `swipe_info[0].extra.avereth.extraction.raw` mit geändertem `scene`, an `applyWorld(state, content, raw, {msg:18, prose: swipes[0]})`.
  - Variante 3 setzt `auth = {...auth, roam:false, gos:[], go:null}` und **erhält `auth.c`**.
- **P4:**
  - `playerTurnV4(foldChat(chat,21), content, text, {msg:21, commands, c:true, skipPulse:true})` mit dem Originalbefehl bzw. mit `to:{new: to.scene}`.
  - Danach `applyWorld` mit dem X-Objekt der gewählten bzw. der ersten M22-Fassung.
  - Ereignisse `time.advanced` auswerten.
- **P5:** wie P3, Variante 3, aber `auth = {gos:[]}`. Das entfernt `auth.c`. Ergebnis: Wölfe anwesend trotz `no_go`.
