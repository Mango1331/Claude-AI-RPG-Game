# Build .285 · Einheitliche Reise-, Orts- und Szenenbuchung

Umsetzung des [Fachplans Reise/Ort/Szene, Fassung 3.1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/1a055b4e26eb4c7c715545829d5a38d48e443774/recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md) (`main` `1a055b4e`) auf dem Entwicklungsbranch, Produktbasis .284 (`0fe1ba53`). Etappen E0–E4a sind freigegeben. E4b folgt erst nach dem natürlichen Abnahme-Gate (Fachplan §8). Harte Abnahme sind AK1–AK5 (§10.1). Orts-IDs, vollständige Bewegung und Ablehnungszahlen sind Zielwerte.

## E0 · Abnahmegerüst

**Ergebnis.** Das Gerüst läuft auf .284 und ändert kein Produktverhalten.
- 10 Fälle sind grün, darunter alle Schutzfälle.
- 11 Fälle sind dokumentiert rot (`todo` mit Etappe).
- 15 Vertragsfälle sind als `todo` geführt; ihre Antworten entstehen mit der Etappe, die das jeweilige Feld einführt.
- Keine Provideraufrufe.

**Testhilfe** `tests/helpers/movement_chain.js`. Ein Zug läuft über den vollen Datenpfad der Erweiterung:
1. Planner (geskriptete Antwort), Befehle, PULSE und Narratorblock.
2. Antwort und Extractor (geskriptete Antwort), Parser, World und Fold.
3. `persistView`, JSON und erneuter Fold.
4. Spielerpanel und Zugkarte.
5. Der nächste Zug als echter Runtime-Aufruf mit Narratorblock (WHERE, CORRECTIONS) und Prompt-Historie (`projectPromptHistory`).

Die Prüfhilfen sind `assertAK1`–`assertAK4`; AK5 prüft jeder Fall selbst:
- **AK1:** Fold ohne Fehler; Speichern und Neuladen ergibt denselben Zustand; sein Ort existiert; kein zweiter Ort gleichen Namens am selben Elternort; nichts eines nicht erreichten Ortes ist bei ihm.
- **AK2:** Der nächste Zug erhält einen Narratorblock; Reiseoptionen entstehen aus dem gebuchten Zustand.
- **AK3:** WHERE nennt den gebuchten Ort. Bei einer erzählten, nicht gebuchten Ankunft sagen Block und Historie, dass er dort nicht ankam.
- **AK4:** Die Spielerzeile erscheint im selben Zug. Eine Szenenablehnung (`scene_context`) gibt es nur hinter einem nicht erreichten Ort.
- **AK3/AK4 gemeinsam:** Keine Zeile behauptet, der Ort, an dem er steht, sei nicht erreicht.

**Fixtures.**

| Run | Quelle | Prüfsumme |
|---|---|---|
| User25 | neu `tests/replay/movement/user25_284.jsonl.gz`: byte-genauer Chat aus `testrun_10b/user-20261203-033638-284` | SHA-256 `e72db6d6…cb67be` wie im Manifest |
| User24 | bestehende `tests/v4/fixtures/user24_originals.json.gz` | – |
| User22 | bestehende `tests/v4/fixtures/user22_277.jsonl.gz` | – |

Abweichung zu §8: Der Präfix vor dem Zug faltet die archivierten Records, nur der Zug selbst läuft über den aktuellen Laufzeitweg.
- **Grund:** Die Records archivieren die Planner- und Extractor-Antworten, nicht aber den Brett-Aufruf (User25 M11).
- **Neue Felder:** Neue Zustandsfelder wie `seen_at` entstehen deshalb im Reducer, damit auch ein gefalteter Präfix sie trägt.
- **Weiter vom Kampagnenanfang:** User16, User17 und User19 laufen wie bisher in `location264` und `user19_269`, als Schutz für A6, A7 und A9.
- **Bestehende Tests:** User21 deckt `r277_local_go` ab, User23 `r283_user23` (A10).

**Fälle** `tests/replay/movement_chain.test.js` (Profil `replay`).

| Fall | Inhalt | .284 |
|---|---|---|
| A1a | U25 M21/M22 gewählt: AK1–AK5 | grün (Ablehnung `no_go` mit 7 Ablehnungen, aber abgeglichen) |
| A1a Ziel | Baumund als Ort des Ankers `thread.t8.1` | rot → E1 |
| A2a | U25 M22 erste Fassung | rot → E1: Panel und Historie sagen „the wooded bends … was not reached“, obwohl er dort steht |
| A2b | Swipe-Wechsel und Rückkehr exakt | grün |
| A3a | U25 M18 erste Fassung: Bau mit Wölfen | rot → E1: Der Bau ist gebucht, die zwei Wölfe und ihr `aware` werden still wegen der globalen Szene verworfen (B3) |
| A3b | U25 M18 gewählt | grün |
| T14 Kontrolle | U25 M15/M16 HUD-Reise original | grün |
| T14 (i)–(iii) | X lässt die Ankunft weg / verneint sie / quittiert sie nur | rot → E1: kein WHERE-Hinweis, keine Historienzeile, beim Spieler höchstens „ENGINE REFUSED … see #audit“ bzw. die Zugkarte |
| A4 | U24 M61/M62 gespielt | grün |
| A4 N2 | aktive Suche ohne Ausgang aus dem Bad | rot → E2 (FINDS-Rücksprung) |
| A15 | anderer Laden als gewählt (`otherShop`) | grün |
| A5 | U22 M7/M8 Tresen, Registrierung läuft; Hinterzimmer-Schutz | grün |
| A8/T12 | Standpunkt, X erfindet einen Markt | rot → E1: Der Parser verwirft die Ankunft als `schema`, stumm für Spieler und Erzähler (B17) |
| T3 | Erstentdeckung einer Suche | grün |
| A14 | Suche führt in eine andere Siedlung | rot → E1: `roam` lässt jede Ankunft zu (B12) |
| T13 | drei ungebundene neue Orte einer Suche | rot → E1 |
| A16 | kein Planner-Befehl, Erzählung bewegt ihn | grün |

**Prüfung der Suchankünfte (B12).** In allen archivierten Personenläufen auf `main` habe ich jede Spieleingabe mit `auth.roam` und einer gebuchten Ankunft in der gewählten Antwort gesucht. Gefunden wurden:
- User .204 Phase 2 M33 (gleich im Camp-Chat): Suche von `loc.wrecked_cart_hollow` → neuer `wilderness`-Ort im selben Reich;
- User .218 M87 (`journey.continue`): von `loc.the_east_road_by_the_fish_cart` → neuer `wilderness`-Ort im selben Reich;
- dazu User25 M18 in der ersten Fassung: neuer Bau im Habitat.

Alle sind offene Entdeckungen im eigenen Gebiet oder Weiterreisen, kein Gebietswechsel. Die Gebietsregel 3.3 nimmt also keinen historischen Erfolg zurück.

**Läufe.** `node --test tests/replay/movement_chain.test.js`: 36 Tests, 10 bestanden, 0 fehlgeschlagen, 26 `todo`. `tests/unit/test_profiles.test.js` ist grün (Datei im Profil `replay`).

## E1 · Bewegungsbeleg, lokaler Auflöser, Szenenbindung, Zugabschluss

**Ergebnis.** Version `4.3.0-c.6.6.285`, Extractor `extract-5.32`, Vokabular `delta-1.22`. Ortswechsel (`auth.gos`) bleiben verhaltensgleich. Beabsichtigte Abweichungen: V1–V4, V7, V9 und die Szenenbindung V2.

**Umgesetzt.**

- **Lokale Schritte** (`outcome.auth.local`, §3.1), nur auf dem Planner-Pfad von Ruleset 2. Ältere Kampagnen (Ruleset 1) behalten ihre Annäherung ohne Ankunftsberechtigung.
  - Eine Annäherung (`go.to {scene}`) wird ein Schritt `relation: approach`. Er trägt Gebiet, Anker, Begleiter (`followers`, `solo`) und `stealth`. Bis E4a bleibt derselbe Schritt zusätzlich `auth.approach`.
  - Eine Suche, Sammlung oder Erledigung ohne eigenen Weg in der Nachricht wird `relation: search`.
  - Bewegungsberechtigung ist jeder eigene Schritt (`gos` oder `local`). Die Suche ist kein Freibrief mehr; alte Records ohne `local` behalten ihren `roam`.
- **`movement.js`**:
  - `placeSide`: Seiten, in Siedlungen über die bestehende `townExposure`.
  - `scopeOf`/`inScope`: Gebiet nach §3.3, also Dungeon, Habitat, Gebäude (das ganze Gebäude mit seinen Räumen), Siedlung oder freies Land (der Ort selbst und neue Orte draußen im selben Reich, kein bekannter Ort anderswo).
  - `marksOf`: offene Zeichen des Gebiets ohne Ort; in Dungeons keine.
  - `boundMark`: Planner-`mark` (ab E3) oder der einzige offene Anker. Eine Annäherung bindet ihn nur, wenn ihre Worte nichts anderes nennen als das Zeichen (`covers`); ein gemeinsames Wort genügt nicht (R3-Hinweis, T12). Eine Suche bindet nur, wenn der gefundene Ort zum Zeichen passt.
  - `localEnd`: erlaubte Enden nach §3.2. Eine Annäherung endet außen am Ankerort oder am Standpunkt, nie innen. Eine Suche findet einen Ort draußen im Gebiet. Der Ort um ihn herum ist kein Standpunkt: außerhalb des Gebiets abgelehnt (`area`), innerhalb nach der Beziehung.
- **World** (`world.js`):
  - Lokaler Auflöser im `arrive`-Fall, mit R4 (ein neuer ungebundener Ort je Schritt, sein Endort; eine spätere Ankunft zählt nur, wenn sie selbst Endort sein kann) und Bindung `place.realizes`. Ein abgelehnter lokaler Ort wird nicht angelegt (`unmake`).
  - Begleiter des lokalen Schritts gehen mit (`local[].followers`, §6.1 B). Eine schleichende Annäherung, die am Ankerort gebucht wird, bekommt dort die Stealth-Probe wie ein schleichender Weg.
  - **Szenenbindung §5.1/§5.3 (B3):** Meldet die Antwort eine Ankunft (gebucht oder abgelehnt), hat das globale `answer.scene` keine Ortsautorität. Nach einer abgelehnten Ankunft rettet es keine Folge. Ohne gemeldete Ankunft (Fernbeobachtung, Halt der Engine auf der Straße) wirkt es wie bisher.
  - **Lokale Zeit (N1):** Erzählte Minuten eines lokalen Schritts im Zugrahmen werden nicht als „time_authority“ abgelehnt, solange keine Aktivität vorab Zeit gebucht hat. Eine lokale Ankunft bekommt keine Mindestwegzeit.
  - **Ein Schreiber:** `bookArrival` (vorher `arrive`) ist die einzige Stelle mit `scene.moved` samt Ort (§4.5).
- **Zugabschluss §4.9:**
  - `world.js turnEnd` bildet je Antwort `end = {at, atName, focus, missed[], dropped?}`. Quellen:
    1. jede gemeldete, nicht gebuchte Ankunft (jede Regel);
    2. jede Ankunftsquittung, für die keine Buchung steht (eine andere Benennung des gebuchten Orts ist keine Abweichung);
    3. das Ziel jedes Wegs ohne gebuchtes Ende, auch eines späteren Wegs, den die Engine vor der Erzählung ablehnte. Ein Weg, den der verborgene Fallenhalt stoppte, liest sich wie ein nicht erreichter, bis die Antwort ihn am Halt zeigt (GPR1).
  - Ein Halt (Falle, Begegnung, Straße) heißt „Halt in …“. Ein Ziel, das nach einer gebuchten Teilstrecke noch vor ihm liegt (`partial`), ist keine Abweichung: Die Zugkarte nennt es („Reise unterbrochen“), Panel, Brücke und Historie bleiben still.
  - `runtime.js` speichert `end` im Antwortrecord und gibt der Weltauswertung die Befehle der Spielernachricht mit. `restoreStoredReply` gibt `end` an die Neudarstellung verdichteter Antworten weiter.
  - `src/v4/turn_end.js` formuliert daraus Spielerzeile (Panel), Zugkarte (deutsch), WHERE-Brücke und Historienzeile. `display.js`, `ui/model/turn_changes.js`, `host.js` und `context.js` lesen nur noch `end`; ein alter Record ohne `end` behält die bisherige Ableitung. Eine #system-Frage zwischen zwei Zügen nimmt die Brücke nicht weg.
- **Modellvertrag:**
  - `arrive.realizes`, `arrive.step` (optional), `arrive.open` für jede neue Stätte, `expected.approach.at` (optional, Schema nur bei Angabe);
  - ein Satz aus den vier Formatregeln in `FORMAT_RULES`;
  - Katalogzeile `MARKS` für Planner und Extractor, registriert in `context_sources.js`;
  - Narratorzeilen: Annäherung zu einem gezeigten Zeichen, `SEARCHES` für eine lokale Suche.
- **V7:** Ein misslungener `attempt` (`success: false`) erfüllt kein `needs`. Baut ein späterer Schritt darauf, sagt die Zeile „he does not get past it in this reply“ statt einer Alternative; der abhängige Schritt heißt „which failed“.
- **Invariante §4.8:** `validate.js` meldet Ruleset-2-Züge mit Schritten, aber ohne `auth.c`.

**Unabhängige Prüfung.** Drei Prüfer haben den E1-Diff gegen den Fachplan gelesen: Planlogik, Regressionen und Spielkontinuität. Jeder Befund wurde an seinem Fall nachgestellt, vor und nach der Korrektur. Behoben in E1:

| Befund | Korrektur |
|---|---|
| Begleiter blieben bei lokalen Ankünften zurück | `local[].followers` als Route in `bookArrival` |
| Elternort als Ankunft gebucht (aus der Gildenhalle in die Stadt, aus dem Dungeonraum auf das Reich) | Elternorte nur im Gebiet; sonst `area`, im Zugabschluss genannt |
| freies Land ließ jeden bekannten Ort des Reichs zu | nur der Ort selbst und neue Orte draußen |
| Ruleset 1: Annäherung gab Ankunftsberechtigung | `auth.local` nur auf dem Ruleset-2-Planner-Pfad |
| globales `answer.scene` rettete Folgen nach abgelehnter Ankunft; nach PULSE-Halt verlor es den Schutz | Autorität hängt an einer gemeldeten Ankunft, nicht am Stopp der Engine |
| Zugabschluss: falsches „nicht angekommen“ bei anderer Benennung, P2-Mehrdeutigkeit, laufender Reise | Quittungen gegen die Buchungen; `partial` statt Abweichung |
| Zugabschluss: still bei Wegen ohne Orts-ID und bei Zielen, die den Startort enthalten | neues Ziel des ersten Wegs, wenn nichts gebucht wurde; Elternziel nur nach Bewegung erreicht |
| Geheimhaltung der Falle (zwei UI-Tests rot), „Halt in …“ verloren | Wege vor der Erzählung aus den Befehlen der Nachricht; Halt-Klasse |
| Fortsetzungsadapter entschied Annäherungsenden nach alten Grenzen | Innenraum nie; Ankerort über den lokalen Auflöser; Ort der Siedlung wie bisher (.282 B03/C05) |
| R4 verwarf den Endort wegen einer späteren unzulässigen Ankunft | nur Ankünfte, die selbst Endort sein können |
| Anker über ein gemeinsames Wort an einen anderen Fokus gebunden | `covers` |
| lokale Zeit: Aktivitätszeit verlängerbar, Mindestwegzeit bei lokaler Ankunft | siehe Lokale Zeit |
| schleichende Annäherung ohne Stealth-Probe | Probe am gebuchten Ankerort |
| V7-Zeilen widersprachen sich | Wortlaut des Fehlschlags und des abhängigen Schritts |
| Brücke ging nach einer #system-Frage verloren | letzter Erzählzug über Systemantworten hinweg |

Jeder Befund hat einen Fall in `tests/replay/movement_chain.test.js` (Abschnitt „E1 review“).

**Abweichungen vom Fachplan (begründet).**

1. **`go.to {new}` + `within`** bleibt bis E3 ein Ortswechsel-Schritt `mode: within`, verhaltensgleich. Grund: PULSE-Exposition, Zeit und RNG dieser Form bleiben unverändert, bis der Planner-Vertrag (`relation`) sie ausdrücklich setzt.
2. **Fundort eines Ankers** ist das bereits gespeicherte `thread.at` bzw. `recall_at` (`threads.js`). Ein neues Feld `seen_at` ist nicht nötig; auch gefaltete Altpräfixe tragen es.
3. **Fortsetzungsadapter:** `reportedContinuation` bleibt bis E4b Quelle für Annäherung und Handelsweg. Eine Ankunft, die er einer Annäherung zuordnet, steht dort, wo die bisherigen Grenzen sie nehmen (ein Ort der Siedlung, auch aus einem Gebäude heraus), aber nie in einem Innenraum. Sonst entscheidet der lokale Auflöser. Grund: Die Engführung „Gebäude = nur Standpunkt“ (§3.3) steht nicht in der Liste V1–V9; LOCAL REACH (Planner) und LOCAL APPROACH (Narrator) versprechen den Ort der Siedlung bis E3. Die Grenzen der anderen Fortsetzungsformen (Zimmer, Begleitung, Tragen, Möbel) bleiben bis E4a unverändert.
4. **Werkzeug `tools/replay/modern.mjs`:** Ein geänderter Fall der Klasse „bekannter Fehler“ blieb bisher immer offen. Er ist jetzt einzeln abnehmbar, nur mit exaktem Eintrag, Begründung und `known_error: true`. Grund: Eine Änderung des Extractor-Vertrags ändert jeden Extraktionsprompt, auch den dieser Fälle.

**Bewusst angepasste Bestandstests.**

| Test | Anpassung | Grund |
|---|---|---|
| `location190_place_book` (.190 N2) | NOT-ARRIVED-Zeile im neuen Wortlaut | V9 |
| `location190_stage4` (4D, 4E) | WHERE-Brücke und Historienzeile aus `end` | V9 |
| `batch191_fixes` P5 | Die .191-Entscheidung „globale Elternszene bleibt abgelehnt“ ist ersetzt: Fakten und Faden stehen im Langhaus, keine Szenenablehnung | V2 |
| `r283_user24` R3 | Der Annäherungsfall nennt den nicht erreichten Laden über `end`, nicht über die alte STAY-Korrektur | V9 |
| `fixes_4_1_5`, `fix144_finance`, `fix183_e3_v1`, `r281_use_ammo`, `r282_k5` | Versionen `extract-5.32` und `delta-1.22` ergänzt | – |
| `movement_chain` T5 (Aufbau) | Der Rückweg vom Baumund zur Straße ist ein Weg zum bekannten Ort (`go.to` = Habitat), keine Annäherung | §3.2: eine Annäherung endet nicht im Ort um ihn herum |
| Helfer `placeBooked` | Der Ort um ihn herum zählt als erreicht, wenn die Antwort ihn bewegt hat | gleiche Lesart wie `turnEnd` |

**Replay-Abnahme** (Referenz `920d1d7b`, .282; unverändert, keine Neubasierung):
- **Modern:** 298 Fälle, 0 offen; 204 per Promptregel, 32 mit exaktem Eintrag und Begründung, darunter die zwei Fälle mit bekanntem Fehler (`vale-242#24`, `#34`) einzeln mit `known_error: true`. Jede E1-Abweichung gegen .284 ist am Fall belegt:
  - neue Vokabelfelder und Formatregel im Extraktionsprompt;
  - `MARKS` und `SEARCHES`;
  - `auth.local` und der Gebietsbezug (`scope`) des Schritts;
  - Ablehnungsgrund-Text der Szenenregel (gleiche Deltas abgelehnt).
- **Batch:** 2235 Fälle, 72 abweichend, alle abgenommen: 47 mit exakter Ausgabe, 25 über Protokollregeln.
  - `delta.rejected` mit `realizes`/`step` als null; `outcome.recorded` mit `auth.local`/`SEARCHES`;
  - 15 Records mit dem neuen Szenen-Ablehnungsgrund (gleiche Deltas, gleiche Welt; in 13 fehlt die zweite Korrekturzeile, Zugabschluss und Brücke sagen dasselbe);
  - `b18-rogue#268` (V2).

**Läufe.**
- `node tools/test_profile.mjs release` (Core, UI, Replay und Host in einem Lauf, danach beide Korpusvergleiche): 4073 Tests, 4059 bestanden, 0 fehlgeschlagen, 14 `todo`; Batch 0 nicht abgenommen; Modern 0 offen; Exit 0.
- Darin `tests/replay/movement_chain.test.js`: 51 Tests, 37 bestanden, 14 `todo`.
  - Die 14 `todo` gehören zu E2 und E3: A4 N2, T10 (a)(b)(d), A1b, A1c, A9, A12, T4, T5-Vertrag, T8, T9, T11, A16-Vertrag.
  - Grün seit E1: A1a, A2a, A3a, A8/T12, A14, T13 und T14 (i)–(iii).
- Kein Aufruf eines Modells oder Providers; kein SillyTavern-Lauf.

**AK1–AK5.** Für die E1-Fälle alle erfüllt (Gerüst `hard()` je Fall, dazu der Abschnitt „E1 review“):
- **AK1 – ein Endzustand, auch nach Speichern und Neuladen:** nichts eines nicht erreichten Ortes beim PC; Begleiter dort, wo die Buchung ihn hat.
- **AK2 – der nächste Zug baut darauf auf.**
- **AK3 – der Erzähler weiß, wo Alaric ist:** WHERE mit Brücke und Historienzeile bei jeder Abweichung, auch über eine #system-Frage hinweg.
- **AK4 – Spielerzeile im selben Zug:** Panel und Zugkarte. Eine Szenenablehnung gibt es nur hinter einem nicht erreichten Ort.
- **AK5 – Schutzpfade:**
  - kein ungewählter Ort, kein Innenraum bei Annäherung;
  - Gebietsgrenzen, Dungeontopologie und Ruleset 1;
  - Geheimhaltung der Falle (GPR1), `otherShop`.

**Verbleibende Einschränkungen.**
- **Ziele von E2:** Händlersuche in einen offenen Betrieb (R1/P1: A4 N2, T10), Mehrschrittzuordnung (P2: T4, T11), Gebäudeschwelle und Hindernis (T8, T9, A1c), Tor-ID (A9), zwei Etappen (A12).
- **Ohne jede Meldung:** Meldet X weder Ankunft noch Quittung und gibt den dort erzählten Personen keine Szene, bleiben sie an seinem Ort (keine Prosaauswertung, §4.9). Der Zugabschluss nennt das verfehlte Ziel.
- **Andere Fortsetzungsformen** (Zimmer, Begleitung, Tragen, Möbel) behalten ihre bisherigen Grenzen bis E4a.
- **Wortlaut bei abgelehnter Ankunft am umgebenden Ort:** Die Zeile heißt dann „Not reached: <Stadt>“, obwohl er in einem Gebäude dieser Stadt steht. Gemeint ist, dass er nicht hinausging.
- **E2-Vorarbeit:** Ein Teil der E2-Arbeit wurde vor dem E1-Commit lokal in einem getrennten Arbeitsbaum vorbereitet. Nichts davon ist committet oder gepusht; E2 beginnt auf diesem Commit.

## E2 · Ortswechsel über den Auflöser, Tor-ID, Gebäudeseiten, Handelsweg, Händlersuche

**Ergebnis.** Version, Extractor und Vokabular bleiben bei `4.3.0-c.6.6.285`, `extract-5.32`, `delta-1.22`: E2 ändert weder den Extraktionsprompt noch das Vokabular. Beabsichtigte Abweichungen: V5 (Händlersuche führt in einen offenen Betrieb), V6 (Kürzung an der Schwelle statt Ablehnung) und V8 (Narratorzeilen folgen dem, was World übernimmt), dazu die Schrittzuordnung P2 (§4.2).

**Umgesetzt.**

- **Händlersuche (R1, P1, N2, V5):**
  - Eine aktive Suche nach Handel (`activity search`, FINDS) ohne eigenen Weg wird ein Schritt (`commands.js`):
    - aus einem Gebäude: `gos`-Schritt `{to: Siedlung, relation: 'exit', search}` und `auth.tradeWalk`, wie die GO-Form;
    - auf offenem Grund der Siedlung: lokaler Schritt `relation: 'search'` mit den Gewerben.
  - Kein Schritt entsteht bei Rahmen `stay`, bei einem Objektrahmen mit `with` oder `after`, bei einem Haltewort (`holdPosition`) oder bei einer Frage (bestehende Agency-Sperre).
  - Die Zeilen GOES und FINDS (`tradeWay`, `FINDS_STEP`) versprechen, was World übernimmt: draußen in der Siedlung oder in einem offenen Betrieb (jeder Betrieb, N2), kein Privathaus. Fragt er nur, bleibt er.
  - Ein Ort ist ein Betrieb (P1, `businessAt`), wenn die Antwort es selbst zeigt:
    - durch das Gewerbe eines bekannten Bewohners (`placeTrade`) oder ein Gewerbe- bzw. Ladenwort des Namens;
    - durch eine dort eingeführte Person mit Gewerberolle (nur die Rolle, nie das Aussehen);
    - durch eine bekannte Person, die die Antwort dorthin bringt (`enter`, `met` am Ende seines Schritts), nach ihrer Arbeit (`workOf`);
    - durch ein Angebot dort.
  - Ein Betriebsende verlangt außerdem, dass der Betrieb jetzt offen ist (`tradeOpenNow`) und dass die Antwort ihn drinnen zeigt (`metInside`).
  - Jede Ankunft des Handelswegs ist eines seiner Enden (§4.3 d), auch die zweite vom Betrieb oder von der Straße aus. Ein Ende, das keines ist, wird abgelehnt; er bleibt, wo er ist (§3.5/1).
  - Standardbegleiter des Handelswegs gehen zu jedem gebuchten Ende mit (Straße, Betrieb); bei „allein“ bleiben sie (§6.2).
  - Eine lokale Suche auf offenem Grund endet in einem offenen Betrieb oder einem offenen Ort draußen (nach `arrive.open`). Ein geschlossener Betrieb ist versperrt (`blocked`), ein Privathaus nicht sein gewähltes Ziel.
- **Tor-ID (I3):** `reportPlaceIdentity` bindet einen gemeldeten Schrein oder eine Kapelle an das Tor, wenn X `realizes` = Dungeon oder `at` = Dungeon meldet. Die alte Aliasauflösung (`gateAlias`) bleibt bis E4a Rückfall und wird gezählt (`extract.applied.d.moves.gate_alias`).
- **Beziehung der Wege (§3.9):**
  - Dungeon-Schritte tragen `relation` (`approach`, `enter`, `reach`) statt `way_in`/`gateFirst`; `gateFirst` bleibt Alias.
  - Der HUD setzt die Beziehung selbst (`continue`, `approach`, `enter`, `reach`), die Lagerannäherung `reach`.
- **Schrittzuordnung P2 (§4.2):**
  - `stepEvidence` sucht den Beleg in dieser Reihenfolge: `arrive.step`, Quittung mit `at`, eigenes Ziel, Fenster der Erzählfolge.
  - Nehmen mehrere Wege die Ankunft und keiner ist belegt, wird sie gebucht, aber ohne Schrittgutschrift: kein Konditional, keine Quittung. Mit kommen nur Begleiter, die jeder dieser Wege mitbringt.
  - Wer nicht mitkam, steht in `end.dropped.with` und wird in Panel, Karte, Brücke und Historie genannt („Nicht mitgekommen“).
- **Gebäudeschwelle und Hindernis (§3.5, V6):**
  - `wayRefused` prüft bei einem Ort in einem Gebäude die Schwelle. Ein versperrter Weg in einen Teil auf dem Weg hinein sperrt, ein blockierter Innengang nur den Raum dahinter.
  - Das aktive Hindernis sperrt auch den Weg hinaus, wenn er drinnen ist (B16). Für ein Annähern von außen gilt es nicht.
  - Kürzung (V6): Erzählt die Antwort, dass er an die Schwelle kam, steht er am bestehenden Außenknoten statt am Ausgangsort. Das gilt für:
    - die versperrte Schwelle;
    - die Tür, zu der seine Annäherung ging;
    - das Tor eines Lebenden Dungeons, das ihn abweist (A11);
    - den Handelsweg zurück auf die Straße.
  - Hinter jeder Kürzung fällt, was die Antwort ohne eigene Szene drinnen erzählte (§3.5/4 → §5.3, `cutAt`); der Zugabschluss zählt es.
- **Weitere Änderungen:** `arrive.open` gilt für jede neue Stätte, nicht nur in Siedlungen. `otherShop` liegt jetzt in `allowedArrival` (Option `shop`).
- **Narratorzeile (V8):** Bei einer lokalen Suche mit SEARCHES- oder FINDS-Zeile sagt TRAVEL THIS TURN: „may end where its SEARCHES or FINDS line under PLAYER ACTIONS says“.

**Unabhängige Prüfung.** Drei Prüfer haben den E2-Diff gegen den Fachplan gelesen: Planlogik, Regressionen und Spielkontinuität. Jeder Befund wurde gegengeprüft, am vollen Datenpfad nachgestellt und nach der Korrektur erneut gefahren. Ergebnis: 22 Befunde, davon 15 bestätigt (12 Korrekturen); 7 widerlegt, weil sie Fachplanregeln (R1, §6.1 A, P2) oder bestehendes Verhalten betrafen. Behoben in E2:

| Befund | Korrektur |
|---|---|
| Nach Schwellen-, Tür- und Handelsweg-Kürzung blieben Personen und Kreaturen von drinnen beim PC (AK1, AK4) | `cutAt` für jede Kürzung; Szenenregel §5.3 greift, `end.dropped` zählt |
| Aktives Hindernis sperrte den Weg hinaus nicht mehr | Ausnahme nur für den, der nicht drinnen ist |
| Blockierter Innengang sperrte jeden Raum des Gebäudes | nur Wege von außerhalb des Raums; der Weg hinein beginnt an der offenen Front |
| P1 las Aussehen (Umhang, Stiefel) als Gewerbe | nur die Rolle |
| bekannter Händler (`enter`) zählte nicht als Beleg | `enter` und `met` nach `workOf` |
| zweite Ankunft nach Betriebsende buchte ein Privathaus | jede Ankunft des Handelswegs ist sein Ende |
| Standardbegleiter blieben beim Handelsweg zurück | Weg des Handelswegs als Route in `bookArrival` |
| neue Erzählprüfung lehnte richtig erzählte Suchfunde ab (Wortlaut) | entfernt; kein Wortlautgrund (L10) |
| neuer offener Platz wurde nach seinem Namen als Haus abgelehnt | `arrive.open` in der Seitenprüfung lokaler Schritte |
| geschlossener Laden auf dem lokalen Pfad hieß „nicht gewählt“ | Klasse `blocked` wie auf dem Handelsweg |
| zurückgebliebener Begleiter fehlte in Brücke und Historie neben anderen Abweichungen; Karte ohne „Nicht gebucht“ daneben | Satz in jedem Zweig; Kartenzeile wie die Panelzeile |
| Korrektur nannte das Haus mit Roh-ID und stand doppelt neben der Brücke; TRAVEL-Zeile verwies auf eine Zeile „above“ | Name vor dem Abbau; `located` erkennt „Alaric is out in“; Verweis auf PLAYER ACTIONS |

Jeder Befund hat einen Fall in `tests/replay/movement_chain.test.js` (Abschnitt „E2 review“).

**Abweichungen vom Fachplan (begründet).**

1. **Außenort-Erzählprüfung (§3.2-Text):** Nicht umgesetzt. Ein Prüfer hat gezeigt, dass `narratedEvent` richtig erzählte Funde wegen Wörtern wie „nearly“ oder „could“ im Satz ablehnt; die Ablehnung hinge also am Wortlaut (L10). Ein Fund ohne Erzählung bleibt durch R4 und die Gebietsregel begrenzt.
2. **AK4 im Gerüst präzisiert:** Was die Antwort an einem Ort erzählt, zu dem er nie aufbrach, fällt (§5.3). Es zählt als gemeldet, wenn Panel und Zugkarte im selben Zug sagen, dass Teile der Antwort an einem nicht erreichten Ort spielten. Das Gerüst verlangte vorher immer einen erzählten verfehlten Ort. AK4 selbst bleibt unverändert: Spielerzeile im selben Zug.
3. **Beziehung (`relation`) nur bei ausdrücklicher Setzung:** HUD, Dungeon-Schritte, Lager und Handelsweg setzen sie. Freitext ohne Planner-Feld bleibt beim heutigen Verhalten, bis E3 den Planner-Vertrag bringt.

**Bewusst angepasste Bestandstests.**

| Test | Anpassung | Grund |
|---|---|---|
| `r283_user24` R3 | Suche allein und Schmied-Suche führen in den Laden; „ich bleibe“ mit Rahmen `stay` bleibt | V5, N2 |
| `location264` | Relation statt `way_in`; ein volles Tor bucht ihn am Tor (V6); I3-Bindung über `realizes`; Zähler `gate_alias` für M18 | I3, V6 |
| `location190_movement` | Torweg über `relation === 'approach'` | §3.9 |
| `ui1_scenarios`, `ui1_travel` | HUD-Befehle tragen `relation`; Projektion `relation ?? 'reach'` | B10 |
| Helfer `toldPlaces` | ein über `realizes` gebundener Ort gilt als erzählt; AK4 siehe Abweichung 2 | I3 |

**Replay-Abnahme** (Referenz `920d1d7b`, .282; unverändert, keine Neubasierung):
- **Modern:** 298 Fälle, 0 offen; 198 per Promptregel, 44 mit exaktem Eintrag und Begründung, darunter die zwei Fälle mit bekanntem Fehler (`vale-242#24`, `#34`) einzeln. Neu oder erweitert in E2 sind 15 Einträge, jeder am Fall belegt:
  - acht Dungeon-Schritte nennen ihre Beziehung (`enter` bzw. `reach`) in `auth.go`/`gos`; sie wird aus denselben Worten entschieden wie bisher;
  - vier HUD-`#go`-Befehle setzen ihre Beziehung `reach` selbst;
  - drei lokale Suchen mit SEARCHES-Zeile bekommen die neue TRAVEL-Zeile (V8). Ausgabe, Welt und Planner-Prompt bleiben gleich E1; nur der Narrator-Prompt ändert sich.
  - Die drei Suchfälle wurden nach der Prüfkorrektur („above“ → „under PLAYER ACTIONS“) einzeln neu abgenommen.
- **Batch:** 2235 Fälle, 75 abweichend, alle abgenommen: 50 mit exakter Ausgabe, 25 über Protokollregeln. Gegenüber E1 sind drei Fälle neu abweichend:
  - `b18-rogue#325`: Die Suche nach einem Beutehändler aus der Gildenhalle bei Nacht wird Ausgang mit Suche (R1, V5/V8); die Welt nach dem Record bleibt gleich.
  - `b17-rogue#175`, `#177`: Der Schritt in den Glimmerdeep Grotto nennt seine Beziehung; Zeilen, Ereignisse, PULSE und Welt bleiben gleich.
  - Die Prüfkorrekturen ändern keinen Batch-Fall.

**Läufe.**
- `node tools/test_profile.mjs release`: Core, UI, Replay und Host in einem Lauf: 4091 Tests, 4088 bestanden, 0 fehlgeschlagen, 3 `todo`; Batch 0 nicht abgenommen. Modern hatte zunächst 3 offene Fälle: die drei Suchfälle nach der Prüfkorrektur der TRAVEL-Zeile. Nach ihrer Einzelabnahme lief `node tools/test_profile.mjs replay` erneut: 134 Tests, 131 bestanden, 0 fehlgeschlagen, 3 `todo`; Batch 0 nicht abgenommen; Modern 0 offen; Exit 0.
- Darin `tests/replay/movement_chain.test.js`: 69 Tests, 66 bestanden, 0 fehlgeschlagen, 3 `todo` (E3-Verträge: A1b, T5-Vertrag, A16-Vertrag).
- Kein Aufruf eines Modells oder Providers; kein SillyTavern-Lauf. Den gezielten isolierten HUD-Smoke nennt der Fachplan für E2; nach dem Ablauf dieses Auftrags gehören Release- und ST-Smokes nach E4b. Der HUD-Pfad ist durch die UI-1-Tests abgedeckt.

**Zielwerte (10.1–10.4).** In allen E2-Fällen erreicht:
- A4: alle Varianten einschließlich N2, 0 Zusatzzüge.
- T10 (a)–(d).
- A9: Dungeonwurzel, kein Kapellenort; M18 über den gezählten Aliasrückfall.
- A10: bestehender Test `r283_user23`.
- A11, A12, A15, T4, T8, T9/A1c, T11.

Zeiten unverändert gegen E1:
- Siedlungs-GO 15 Minuten;
- Handelsweg (GO + Suche) 10 + 15 Minuten.

Die neue Händlersuche aus dem Bad bucht ebenfalls 10 + 15, Such- und Wegzeit je einmal (T10). Keine Würfe in den Handelswegformen, wie zuvor. Abweichende Endorte gibt es nur in den Fällen der Abweichungsliste und der Einschränkungen.

**AK1–AK5.** Für alle E2-Fälle erfüllt (`hard()` je Fall, dazu „E2 review“):
- **AK1:** nichts eines nicht erreichten Ortes beim PC, auch hinter jeder Kürzung; Begleiter dort, wo die Buchung sie hat.
- **AK2:** der nächste Zug baut auf dem gebuchten Ort auf.
- **AK3:** WHERE mit Brücke und Historienzeile, einschließlich zurückgebliebener Begleiter.
- **AK4:** Spielerzeile im selben Zug, mit Grund (versperrt, nicht gewählt, Weg führt nicht dorthin).
- **AK5:** Schwelle und Hindernis in beide Richtungen, Tor eines Lebenden Dungeons, Privathaus nie Handelsziel, Frage und „ich bleibe“ ohne Schritt; Kampf, PULSE, Dungeon, Inventar, NPC, Quests, Save und Revisionen unverändert grün.

**Verbleibende Einschränkungen.**
- **Handelssuche plus Übergabe in einer Nachricht:** Aus einem Gebäude ist die Suche ein `gos`-Schritt. Eine Übergabe oder Benutzung in derselben Nachricht wartet deshalb auf die Ankunft, wie heute bei der GO-Form (§3.2 R1, §6.1 A). Die Zugkarte sagt es im selben Zug.
- **Suche, die der Spieler auf das Gebäude beschränkt** (`b18-rogue#325`): Ohne Haltewort und ohne `stay`-Rahmen wird sie ein Ausgang. Die Zeile „If he only asks about them, he stays“ begrenzt das; ein Swipe bleibt möglich (N2).
- **Annäherungsform des Handelswegs und Lager** bleiben bis E3 wie bisher; A10 ist nur abgesichert.
- **Torweg-Alias** `gateFirst` und die Aliasauflösung bleiben bis E4a.
- **Begründungswort „the way in is barred“** auch für einen versperrten Weg hinaus (Klasse `blocked`).

## E3 · Planner-Vertrag

**Ergebnis.** Planner `plan-c0.6`, Befehlsvokabular `cmd-1.11`. Version `4.3.0-c.6.6.285`, Extractor `extract-5.32`, Vokabular `delta-1.22` und Interpreter `interp-4.6` bleiben. Der Planner nennt die Beziehung eines `go` selbst (`relation`, `mark`, `after`, `guide`, `alone`); die Engine liest diese Felder vor den Adaptern der heutigen Formen. Archivierte Antworten tragen keines der Felder: Ausgabe und Welt aller 298 modernen und 2235 Batch-Fälle sind gleich E2, nur die Planner-Prompts von Ruleset 2 ändern sich, und jeder wird kürzer. Kampagnen von Ruleset 1 behalten den Planner-Prompt von E2 byteweise, Runtime V4-A ihren Interpreter-Prompt. Die unabhängige Prüfung fand 27 Befunde, die zweite Prüfung der Korrekturen 14 weitere und zwei leichtere Fehler, die Schlussprüfung der zweiten Runde zwei weitere (drei ihrer Meldungen widerlegt); alle bestätigten sind behoben. Die drei `todo`-Fälle von E2 (A1b, T5-Vertrag, A16-Vertrag) sind echte Tests und grün; A1c hat seinen Vertragsfall.

**Umgesetzt.**

- **Planner-Vertrag (§7.1):**
  - `content/commands.json`, Befehl `go`: optionale Argumente `relation` (approach, reach, enter, exit, search, continue), `mark`, `after`, `guide` und `alone`. `within` ist als `legacy` markiert: in älteren Antworten weiter gelesen, im Planner-Prompt nicht mehr genannt.
  - Der Planner hat eine eigene go-Zeile (`plan_summary`): Sie definiert `mark`, `after`, `guide` und `alone` kurz. Runtime V4-A behält Zeile und Zusammenfassung von E2 (`go {to, within}`).
  - **`to: null`** gilt, wo der Schritt kein eigenes Ziel nennt: bei `relation` search, continue oder exit und bei einem `mark`, das ein Anker der Katalogzeile `MARKS` ist. Ein fehlendes `to` gilt dort ebenso. Jedes andere `go` braucht sein `to` wie vor E3.
  - **`journey.continue`** nimmt `relation` (nur continue), `after`, `guide` und `alone` als optionale Argumente, die kein Prompt nennt (`unlisted`). Sein Handler liest sie wie beim `go`.
  - `interpret.js` `optionalArgs`: Die optionalen Felder werden vor der strengen Schemaprüfung abgenommen und danach wieder angefügt.
    - Kein Wert dieser Felder ist ein Reparaturgrund.
    - Fehlt ein Feld oder ist es null oder leer, trägt der Befehl es nicht; eine ältere Antwort ergibt denselben Befehl.
    - Eine Beziehung außerhalb der sechs und ein `alone`, das kein Wahrheitswert ist, entfallen. `mark`, `after` und `guide` bleiben als Text.
  - `planner.js`:
    - Beziehungsregel `RELATION_RULE`, nur im Story-Prompt, an der Stelle der `travel_frame`-Anweisung (Wortlaut: Abweichung 2).
    - Entfallen sind die Katalogzeilen `LOCAL REACH`, `CURRENT HABITAT` und der Torhinweis sowie die `travel_frame`-Anweisung (Ruleset 2).
    - Regel 1 verweist einen Gang, der auf etwas wartet, auf 7d.
    - Regel 7b beginnt mit „For a journey or crossing, …“. Ihre zwei Sätze zu `{scene}` und zum bloßen Schauen sagt die go-Zeile.
    - Regel 7d: Aufbrechen, sobald zuerst etwas geschieht („whenever she is ready“), ist go mit `after`. Keine Bewegung (eine Frage, ein Vorschlag mit Fragezeichen, eine Weigerung, „later“, ein Wunsch oder Plan, Angebot oder Zustimmung eines anderen) ist `travel_frame: "stay"` (Abweichung 3).
    - Regeln 7, 7a, 7b-route, 7b (Aufbruch), 7c und 7e bleiben unverändert. Ein archivierter Rahmen wird bis E4b weiter gelesen (`travelFrame`).
  - Kampagnen von Ruleset 1 haben keinen Planner-Vertrag: Ihre Engine liest die Felder nicht. Die Felder werden dort wie bei Runtime V4-A abgenommen, und `to` bleibt Pflicht. Ihr Planner behält den Prompt von `plan-c0.5` byteweise (zweite Prüfung, F4): Regeln 1, 7b und 7d, die `travel_frame`-Anweisung an der Stelle der Beziehungsregel, die go-Zeile `{to, within}` (wie V4-A) und die Katalogzeilen `LOCAL REACH`, `CURRENT HABITAT` und der Torhinweis (`planner.js`: `PLAN_C05_RULES`, `PLAN_C05_FRAME`, `planC05Context`).
  - `action_input.js`: Die HUD-Bindung eines Reiseschritts übergeht das Echo der neuen Felder; der Host setzt seinen eigenen Befehl mit seiner Beziehung ein.
- **Die Engine liest die Felder vor dem Adapter (§3.9, §6.2)**, nur auf dem Planner-Pfad von Ruleset 2:
  - **`approach`:** lokaler Standpunktschritt. Seine Zeile verspricht keinen Ort der Siedlung mehr, und der Fortsetzungsadapter übernimmt seine Ankunft nicht (`chosen`). Zu einem bekannten Gebäude (Ortswechsel) endet er davor: Der Außenort, an dem sein Weg vorbeiführt, ist der Kürzungspunkt (V6, Klasse `limit`); innerhalb desselben Gebäudes bleibt er, wo er ist. Die Zeile sagt genau das: „GOES — up to <Ort>: he may get to its door and stand at it, out in <Außenort>; going in is not this step“ (`approachFront`, dieselbe Lesart wie die Kürzung). Sein geplantes Ende (`approachEnd`) ist die Vorderseite oder ein Ort im Freien darin (die Straße vor der Tür, neu oder schon bekannt): Dort ist seine Quittung beantwortet, auch ohne `arrive`, wo er schon steht; das Gebäude ist kein Ziel des Zugabschlusses, und mit `arrived: true` steht er „the door of <Gebäude>“ (wenn nichts abgelehnt wurde und der Schritt auf nichts wartete). Ein Halt vor der Vorderseite bleibt eine Abweichung wie bei jedem Weg.
  - **`reach`/`enter` zu einem Anker (`mark`) oder Fokus im Gebiet:** lokaler Schritt mit Quittung (`expected.<seq>` als go) und `GOES`-Zeile (§3.7). Enden nach §3.2:
    - der Außenort des Ankers und das Innere direkt hinter seiner Schwelle (der Zugang bleibt bei `wayRefused`), auch wenn dieselbe Antwort den Anker eben erst verwirklicht hat (zwei Halte: Baumund, dann Bau). Ein Inneres, das trotzdem abgelehnt wird, hat die Klasse `limit`, nie „nicht gewählt“;
    - der Ort, den der Bericht als Verwirklichung seines eigenen Zeichens meldet (`realizes` = sein `mark`): neu oder von einem früheren Bericht ungebunden angelegt, draußen oder drinnen (der Laden unter dem Schild; den Zugang prüft `wayRefused`). Er wird einmal an das Zeichen gebunden (§3.4); ein anderes Zeichen bleibt abgelehnt (T5);
    - für einen Fokus ohne Anker nur ein Ort draußen;
    - aus einem Gebäude zusätzlich ein Ort der Siedlung im Freien, aber nur der, den seine Worte nennen (der alte Brunnen hinter der Halle). Ein anderer Ort dort statt seines Ziels wird als `area` abgelehnt (§3.3, R3, T12);
    - am Ort, an dem er ist (der Tresen, an den er trat): Der Schritt bucht den Standpunkt wie eine Annäherung (`scene.focus`), schleichend gilt die lokale Probe gegen Anwesende, und seine Quittung ist beantwortet (keine Ablehnung `arrival_evidence`, keine Korrektur). Das gilt für jeden solchen Schritt der Nachricht, auch wenn ein späterer ihn weiterführte; den Standpunkt bekommt nur der letzte, und nur wo er noch steht;
    - eine Orts-ID oder `{new}` bleibt ein Ortswechsel (`gos`).
    - Neben einem Weg (`gos`) gehört eine Ankunft dem lokalen reach/enter, dessen Schritt der Bericht nennt (`arrive.step`, §4.2 Regel 1) oder dessen Zeichen sie verwirklicht (Regel 3): Sie endet nach dessen Enden, mit Bindung und Quittung, ohne Beweis, Fenster, Halt und Begleiter der Wege.
    - Die Umlenkung eines Ankers auf den neuen Außenort eines Inneren gilt nur für reach/enter und nie gegen das `realizes` des Berichts; die Händlersuche bindet wie in E2.
  - **`exit`:** Ein Ort seiner eigenen Kette unterhalb von Reich und Region ist der Ausgang dorthin; ein anderer bekannter Ort ist sein Weg dorthin (reach). Ohne eigenes Ziel (`to: null` oder sein eigener Ort) geht er hinaus in den Ort um ihn (`exitOf`; aus einem Dungeonteil zu dessen Tor nach Topologie). Gibt es keinen, ist das „nothing to go out of“; ein `exit` mit `{new}` oder `{scene}` ist dann das go ohne Beziehung. Enden: die Elternkette bis zu diesem Ort oder ein Ort im Freien darin. Erzählt die Antwort ihn in ein anderes Gebäude, steht er draußen in der Siedlung, in die er hinausging (Kürzung §3.5/2, Klasse `way`); hat ihn eine frühere gemeldete Ankunft dieser Antwort schon an einen erlaubten Ort im Freien gebracht (Tanner's Row), bleibt er dort (§3.5/2 Regel 1 vor Regel 2, ebenso an der Vorderseite einer Annäherung). Der Punkt einer PULSE-Etappe zählt dafür nicht: Eine Begegnung unterwegs hält seinen Weg nicht an, dort gilt Regel 2.
  - **`search`:** dieselbe Suche wie `activity search` (Prüfung, lokaler Schritt, Händlersuche R1), in seinen Worten, mit dem Ort, an dem er ist, oder ohne `to`. `after`, `guide`, `alone` und das `mark` des Planners gehen in die Schritte, die die Suche macht (Handelsweg, lokale Suche); ihre Zeile nennt sie, und ein Fund, der ein anderes Zeichen verwirklicht, wird abgelehnt (T5). Als weiterer Weg der Nachricht zählt dabei nur sein eigenes go nicht (`via`), nie jeder Befehl derselben `seq` (E2).
  - **`continue`:** sein gespeicherter Weg (`scene.approaching`, sonst die gespeicherte Reise oder Absicht über `journey.continue`), wenn `to` null ist, sein eigener Ort ist (wie bei exit) oder dessen Ziel nennt (Identität wie beim go, keine Wortliste). Ein anderes Ziel ist sein Weg dorthin (reach).
  - **`to: null` mit `mark`:** Ein Anker des Gebiets ist das Ziel; ebenso bei `to` = sein eigener Ort. Ohne Beziehung gilt der Standard reach (§7.1). Bindet das Zeichen am Ausgangsort des Schritts nichts (ein späterer Schritt der Nachricht, anderswo), hat der Schritt kein Ziel: „CANNOT GO — this way names no destination here.“
  - **Tor oder Eintritt** bestimmt die Beziehung. Am Tor ist der Weg hinein sein Weg zum Dungeon selbst (`to` = dessen ID, mit `reach` oder `enter`; Kanon §1); `approach` bleibt draußen. Ein `{new}` am Tor liest bei jeder anderen Beziehung die Worte wie ohne Beziehung (`ENTER`, `entersThisDungeon`; auch die Katalogform `{new: "on"}`): `reach`, `continue` oder `enter` zu einem anderen neuen Ort (durch die Tür der Mühle an der Furt) ist ein Weg dorthin, der Schritt hinter das Tor nur, wo die Worte ihn sagen. Sonst gelten `GATE_WORDS`, `entersThisDungeon`, `ENTER` und die Türregel nur noch ohne Beziehung.
  - **`mark`:** Nur ein offener Anker des Gebiets bindet, sonst gilt die Eindeutigkeitsregel (T7).
  - **`after`/`guide` (§4.6):**
    - Vor der Antwort wird der Weg gezogen wie ohne Bedingung (§4.6/1): PULSE-Etappe, Straßenwurf, Fallen, Begegnung voraus im Lebenden Dungeon, Ziel.
    - Die Ankunft gilt nur mit `arrive.after` bzw. mit dem Führer in `arrive.with` (§4.6/6); sonst wird sie abgelehnt, mit der Grundklasse `condition` („Bedingung nicht erfüllt“). Ob das Zitat die Voraussetzung ist, liest der Extractor (§3.6); die Engine prüft nur, dass die Antwort es vor der Ankunft erzählt, und verlangt keine gemeinsamen Wörter.
    - Die Bedingung gehört zum Schritt: Hat eine Ankunft sie belegt, gelten spätere Ankünfte desselben Schritts in derselben Antwort.
    - Der Führer wird bei der Berechtigung aufgelöst wie `arrive.with` (ID, Name, Label, Beschreibung bekannter Personen). Wer bekannt, aber nicht da ist, bleibt Bedingung; Worte, die niemanden Bekannten nennen, binden nichts, der Schritt ist ein gewöhnlicher Weg. Erzähler- und Extractorzeile nennen nur einen aufgelösten Führer (Name bzw. ID), nie den Text des Planners.
    - Die Punkte der Engine auf der Etappe eines solchen Schritts (Halt, Begegnung unterwegs, im Lauf der Antwort wie an ihrem Ende) gelten nur, wenn eine Ankunft des Schritts im Bericht die Bedingung zeigt (`legWaits`). Sonst bleibt er, wo er war, mit dem, was die Antwort ohne eigenen Ort erzählt (§5.1), und eine Ankunft hinter dem Halt wird mit `condition` abgelehnt.
    - Eine Kürzung ist eine Ankunft ihres Schritts (Vorderseite einer Annäherung, Siedlung eines exit, Tür eines lokalen Schritts): Ohne die Bedingung bleibt er, wo er war, Klasse `condition`.
    - Eine Suche mit `after` (Bereichssuche, Spur) wird gehalten: Die Engine würfelt keine Probe vor einer Voraussetzung, die die Geschichte vielleicht nie erreicht (wie E2, Regel 1: eine Bedingung für später ist keine Handlung jetzt). Keine Probe, kein Fund, kein Sucheintrag, kein Schritt; die Zeile sagt es („SEARCHES … only once …: not in this reply; nothing of it is found yet.“), Panel und Zugkarte nennen den Schritt mit Grund („wartet auf seine Voraussetzung“). Die Händlersuche behält ihren wartenden Weg; mit nur `guide` läuft die Suche.
    - Ein bedingter oder geführter Weg bleibt Ziel des Zugabschlusses: Nicht erreicht, steht er in Panel, Zugkarte, WHERE und Historie wie jeder Weg (T14, §4.9 Quelle 3); eine abgelehnte Ankunft behält ihre Klasse `condition`.
    - Das gilt auch für `continue` und `journey.continue`.
  - **`alone`:** Der Wahrheitswert des Planners entscheidet, auch für den Weg seiner Suche; ohne ihn bleibt `travelsAlone` bis E4b.
  - **Zeilen:** `GOES` für lokales reach/enter, für exit und für approach zu einem bekannten Gebäude. Je ein Satz für guide, after und alone an jeder Zeile, die ein solcher Schritt bekommt (Abschnitt, Weg, Halt, Rückweg, CONTINUES, SEARCHES/FINDS). Der Extractor bekommt je bedingtem Schritt eine Zeile; er meldet die erzählte Ankunft, World entscheidet (§3.6).
  - **Quittungen:** Die Quittung eines lokalen reach/enter beantwortet nur eine eigene Ankunft: die, die der Bericht diesem Schritt gibt (`arrive.step`), sonst eine, die nicht Endpunkt eines anderen Schritts ist; eine Suche derselben `seq` fragt keine. Ein lokaler Weg zu einem Fokus ohne Anker darf an seinem Ort enden, ohne Reparatur, ebenso eine Annäherung an ein bekanntes Gebäude an ihrem geplanten Ende. Ein `exit` erreicht sein Ziel an jedem Ort darin; ein Handelsweg (exit mit Suche) behält die Quittung von E2.
  - Ein schleichendes lokales reach/enter wird dort geprüft, wo es gebucht wird, wie die schleichende Annäherung.
- **Runtime V4-A** (Planner aus): Ihr Systemprompt ist byteweise der von E2 (`interp-4.6`, 20 127 bzw. 19 960 Zeichen). Die optionalen Felder werden abgenommen und nicht weitergegeben; `to: null` bleibt eine Reparatur. Dieser Pfad bleibt wie vor E3.

**Unabhängige Prüfung.** Vier Prüfer haben den E3-Diff gegen den Fachplan gelesen: Semantik der Beziehungen, Vertrag, Regressionen und Spielkontinuität. Ergebnis: 27 Befunde (9 blockierend, 14 schwer, 4 leicht), zusammengefasst in 20 Korrekturgruppen (B1–B15 Engine, A1–A5 Vertrag). Jede Gruppe wurde mit der Probe des Prüfers am ungeänderten Stand nachgestellt: alle reproduziert, keiner widerlegt. Korrigiert ist jeweils auf dem gemeinsamen Pfad, ohne Wortliste, Ortsregel oder neue Sperre; danach lief jede Probe erneut. Die Zusammenführung fand zwei weitere Lücken (letzte Zeile). Behoben in E3:

| Gruppe | Befunde | Fehler | Korrektur | Test |
|---|---|---|---|---|
| B1 | semantics-0, contract-1, continuity-0 | Ein Weg mit after/guide zog vor der Antwort nichts: keine PULSE-Etappe, kein Straßenwurf, keine Falle, keine Begegnung im Lebenden Dungeon, kein Ziel; mit erfüllter Bedingung wurde die Ankunft trotzdem gebucht (AK5). Abschnittszeilen ohne Bedingungssatz | Weg wie ohne Bedingung (§4.6/1); die Bedingung prüft nur die Ankunft (§4.6/6); Satz an jeder Zeile; Etappenpunkt am Antwortende nur mit belegter Bedingung (jeder Etappenpunkt: F1) | „E3 review B1“ (3), „E3 after“ |
| B2 | semantics-6a, contract-1c, continuity-5 | Führer als roher Text: ihr Label statt der ID wurde abgelehnt; `{"new":"the boy"}` stand in Erzähler- und Extractorzeile und war nie erfüllbar | Auflösung bei der Berechtigung wie `arrive.with` (`makeResolver`); Worte ohne bekannte Person binden nichts | „E3 review B2“ |
| B3 | semantics-6b, 6c | Bedingung je Ankunft statt je Schritt (Straße gebucht, Laden abgelehnt); `after` verlangte ein gemeinsames Wort | Bedingung des Schritts; Beleg = in der Antwort erzählt, vor der Ankunft; kein Wortvergleich | „E3 review B3“ |
| B4 | contract-0, continuity-0 | Bedingte und geführte Wege fehlten in den Zielen des Zugabschlusses: eine erzählte, nicht gemeldete Ankunft blieb still (T14) | Ziele bleiben, Klasse wie bei jedem Weg; abgelehnte Ankunft behält `condition` | „E3 review B4“, „E3 after“ |
| B5 | semantics-1, continuity-6 | `relation: search` verlor after, guide und alone: ein bedingter Händlerweg führte in einen Laden; der zurückgelassene Begleiter kam mit | Die Felder gehen in die Schritte der Suche; Zeile mit Satz; Aktivitätsform unverändert (mit `mark`: F5; mit `after` gehalten: C1) | „E3 review B5“ |
| B6 | semantics-4, contract-2, regress-2 | exit und continue verwarfen das `to` des Planners: „NOTHING TO DO“/„NOTHING TO DEPART ON“ oder ein anderes Ziel | exit: Ort der eigenen Kette = Ausgang, anderer bekannter Ort = reach, sonst `exitOf`; continue: gespeicherter Weg nur ohne eigenes Ziel | „E3 review B6“, „E3 continue“ |
| B7 | semantics-5 | exit ohne Kürzung §3.5/2: ins Nachbargebäude erzählt, blieb er im verlassenen Laden | Kürzung auf die Siedlung (Klasse `way`; nach einem Halt draußen: F6; nur mit Bedingung: C4) | „A16 contract P – leave a shop“ |
| B8 | semantics-2 | lokales reach/enter aus einem Gebäude buchte einen erfundenen Platz der Siedlung samt Person | nur der Ort, den seine Worte nennen; sonst `area`; Zeile verspricht nicht mehr | „E3 an approach the planner chose stays a standpoint in the building …“ |
| B9 | semantics-3, regress-4, continuity-1 | reach zu einem Fokus am selben Ort: kein Standpunkt (der alte blieb), keine Schleichprobe, falsche Ablehnung `arrival_evidence` mit Korrektur | Standpunkt wie bei der Annäherung, lokale Schleichprobe, Quittung gutgeschrieben (jeder solche Schritt: F2) | „E3 review B9“, „A5 contract P“ |
| B10 | continuity-4 | Inneres hinter einem in derselben Antwort verwirklichten Anker als „nicht gewählt“ abgelehnt | Anker des Schritts über `realizedBy`; Elternort aus dem ganzen Bericht; Rest `limit` | „E3 review B10“, „A1b protection (i)“ |
| B11 | regress-1 | Altform-Händlersuche band das Zeichen an die neue Gasse statt an den Laden (Welt ≠ E2) | Umlenkung nur bei reach/enter, nie gegen `realizes` | „E3 review B11“ |
| B12 | regress-3 | reach am Tor eines Lebenden Dungeons: Schritt zu „the way into …“ statt hinein | jede Beziehung außer approach ist am Tor der Weg hinein (enger gefasst: F0) | „E3 review B12“ |
| B13 | regress-5 | Altform-Handelsweg: die Extractor-Reparatur von E2 fiel weg | exit-Klausel der Quittung nicht für den Handelsweg | „A4 contract P“ |
| B14 | continuity-3 | approach zu einem bekannten Gebäude bekam die Eintrittszeile; World kürzte jede Ankunft | eigene Zeile „up to …, at its door, out in …“ (`approachFront`; das Ende an der Tür: F3) | „E3 review B14“ |
| B15 | contract-3 | `to` = eigener Ort mit `mark` → „already here“ | eigener Ort oder `to: null` mit Anker = der Anker; search/continue/exit ohne `to` | „E3 review B15“ |
| A1 | contract-3 | `to: null` (§7.1) bei search/continue/exit oder mark → Planner-Reparatur | parsePlan nimmt `to: null` oder fehlendes `to` dort an | P3, P8 |
| A2 | contract-3, continuity-2 | journey.continue mit relation/after/guide/alone → Planner-Reparatur | optionale, ungelistete Argumente; Handler liest sie; V4-A nimmt sie ab | P3, P4 |
| A3 | contract-4 | Prompt widersprach sich: Bedingung = keine Bewegung gegen `after`; search „look around“ gegen „Looking alone takes no GO“; exit ohne Grenze | Regeln 1, 7b, 7d und die Beziehungsregel neu gefasst, kein Prompt länger als in E2 | P1, `r282_or282`, `r283_user24` |
| A4 | regress-0 | ohne `travel_frame` buchte `localApproach` einen aufgeschobenen Gang („Later, I go to …“) | 7d: keine Bewegung = `travel_frame: "stay"`, das Veto der Ersatzpfade bis E4b | P7 |
| A5 | contract-5, regress-6 | V4-A-Prompt verändert: fragte fünf Felder ab, die V4-A verwirft | V4-A-Prompt byteweise E2; Felder nur im Planner-Prompt | P1 |
| Zusammenführung | – | `to: null` mit mark ohne Beziehung, und ein späterer Schritt mit fremdem Anker: „GOES — to somewhere“; Ruleset 1 nahm `to: null` an mit demselben Ergebnis | ohne Beziehung reach (§7.1); ohne gebundenen Anker „CANNOT GO“; Ruleset 1 ohne Vertrag | „E3 integration“ (4), P3 |

**Zweite Prüfung.** Drei Prüfer haben den korrigierten Stand erneut gegen den Fachplan gelesen: die Korrekturen selbst, die Gleichheit mit E2 für Antworten ohne die neuen Felder und die Spielkontinuität; Nachprüfer haben zwei Befunde mit eigenen Proben bestätigt. Ergebnis: 14 Befunde (9 blockierend, 5 schwer) und zwei leichtere Fehler, zusammengefasst in 13 Punkten. Jeder wurde mit der Probe des Prüfers am ungeänderten Stand nachgestellt: alle reproduziert, keiner widerlegt. Korrigiert ist wieder auf dem gemeinsamen Pfad, ohne Wortliste, Ortsregel oder neue Sperre. Die Zusammenführung fand eine weitere Lücke derselben Art und eine fehlende Begründung (letzte Zeile):

| Punkt | Befunde | Fehler | Korrektur | Test |
|---|---|---|---|---|
| F0 | fixes-0 | B12 zu weit: Am Tor eines Lebenden Dungeons wurde jedes reach oder continue zu einem neuen Ort (die Mühle an der Furt) zum Schritt in den ersten Abschnitt; eine Antwort mit dem Weg zur Mühle kostete zwei Extractor-Reparaturen und `arrival_evidence` | Weg hinein nur mit enter oder als Weg zum Dungeon selbst (die Umwandlung der Tor-ID ist markiert, `wayIn`); reach und continue zu einem anderen Ort lesen die Worte wie ohne Beziehung | „E3 review round 2 (F0)“ |
| F1 | fixes-1, continuity-0 | Bedingter Weg mit PULSE-Fenster: Halt- und Begegnungspunkt im Lauf der Antwort buchten ihn ohne Voraussetzung auf die Straße (bei einem Fakt aus der Halle, bei einem Neuankömmling), still; eine Ankunft hinter dem Halt buchte den Haltepunkt | eine Regel vor der Deltaschleife (`legWaits`): ohne Ankunft des Schritts mit Beleg kein Etappenpunkt, weder im Lauf noch am Ende; die Ankunft dahinter `condition` | „E3 review round 2 (F1)“ |
| F2 | fixes-2 | Lokales reach in einer Nachricht mit weiterem Schritt: Seine Quittung nahm die Ankunft des anderen Schritts; zwei Extractor-Reparaturen, `arrival_evidence` und eine falsche Korrektur | Quittung nur mit eigener Ankunft; jeder solche Schritt gutgeschrieben, der Standpunkt nur für den letzten | „E3 review round 2 (F2, C5)“ |
| F3 | fixes-3, continuity-3 | approach zu einem bekannten Gebäude, an der Tür geendet wie gewählt: `arrived: true` kostete Reparaturen und `arrival_evidence`, die neue Straße vor der Tür wurde abgelehnt (`way`); mit `arrived: false` „Reise unterbrochen“ für den gewählten Halt | geplantes Ende = Vorderseite oder ein neuer Ort im Freien darin (`approachEnd`): Quittung, Zugabschluss, Standpunkt „the door of …“ | „E3 review round 2 (F3)“ |
| F4 | fixes-4, parity-0 | Ruleset 1 bekam den Vertragsprompt, sein Parse nahm die Felder ab: ein Aufbruch „sobald …“ wurde sofort gebucht, eine Spur zur Annäherung ohne Suchprobe, eine Suche mit `to: null` kostete eine Planner-Reparatur | Ruleset 1 behält den Prompt von `plan-c0.5` byteweise (System, Nutzer, Reparatur); Ruleset 2 unverändert | P9 |
| F5 | fixes-5 | `relation: search` verlor das `mark` des Planners: Der Fund eines anderen Zeichens wurde gebunden | das `mark` geht in die Schritte der Suche; ein anderes Zeichen wird abgelehnt (`chosen`) | „E3 review round 2 (F5, F7)“ |
| F6 | fixes (B7, leichter) | exit über Tanner's Row in einen anderen Laden: Die Kürzung setzte ihn zurück nach Glassmere | §3.5/2 Regel 1 vor Regel 2: Der gebuchte Halt draußen bleibt | „E3 review round 2 (C4, F6)“ |
| F7 | fixes (B6, leichter) | continue mit seinem eigenen Ort als `to`: „NOTHING TO DO“, die erzählte Ankunft abgelehnt | sein Ort ist kein eigenes Ziel (der gespeicherte Weg), wie bei exit | „E3 review round 2 (F5, F7)“ |
| P1 | parity-1 | Antwort ohne neue Felder, Suche und go mit derselben `seq`: zwei Wege für eine `seq`, die FINDS-Zeile ersetzt, eine zusätzliche lokale Suche; die Quittungsreparatur von E2 fehlte | nur der delegierende Befehl ist ausgenommen (`via`), wie E2; lokale Quittung nur für reach/enter | „E3 review round 2 (P1)“ |
| C1 | continuity-1 | Suche mit `after`: Probe, Fund und Sucheintrag vor der Antwort; eine Antwort, in der er wartet, ließ die Falle gefunden zurück, der nächste Zug hieß „SEARCHED ALREADY“ | die Suche wird gehalten: keine Probe, kein Fund, kein Eintrag, kein Schritt; Zeile, Panel und Zugkarte sagen es | „E3 review round 2 (C1)“ |
| C2 | continuity-2 | reach/enter mit `mark`: Der Ort des Ankers stand nur, wenn dieser Bericht ihn anlegte (Laden unter der bestehenden Stadt `limit`, ein früher ungebundener Baumund `chosen`, bei jedem weiteren Versuch) | der Ort, der das eigene Zeichen verwirklicht, ist der Ort des Ankers, neu oder ungebunden, draußen oder drinnen; einmal gebunden | „E3 review round 2 (C2, C5)“ |
| C4 | continuity-4 | Kürzungen (Vorderseite, Siedlung des exit, Tür) buchten ohne Voraussetzung oder Führer; der Grund hieß `way` oder `limit` | Kürzung nur mit der Bedingung ihres Schritts; sonst bleibt er, Klasse `condition` | „E3 review round 2 (C4, F6)“ |
| C5 | continuity-5 | Lokales reach/enter neben einem Weg nie lokal aufgelöst: Anker ungebunden gebucht und „nicht erreicht“ genannt, Quittung abgelehnt oder Reparatur | Zuordnung über `arrive.step` oder `realizes`; Enden, Bindung und Quittung des lokalen Schritts | „E3 review round 2 (F2, C5)“, „(C2, C5)“ |
| Zusammenführung | – | (a) Eine Straße vor der Tür, die ein früherer Zug angelegt hatte, war kein geplantes Ende einer Annäherung: von dort Reparatur, `arrival_evidence` und „nicht erreicht“, dorthin abgelehnt (`way`), er blieb im Bad; (b) die Zugkarte nannte die gehaltene Suche ohne Grund | (a) jeder Ort im Freien in der Vorderseite, neu oder bekannt (L10: Benennung und Granularität sind kein Grund); (b) Grund „wartet auf seine Voraussetzung“ (`turn_changes.js`) | „E3 review round 2, integration (F3)“, „(C1)“ |

**Schlussprüfung.** Ein Prüfer hat die Änderungen der zweiten Runde auf den Vertragspfaden gelesen; je ein Nachprüfer hat jeden seiner fünf Befunde mit eigener Probe zu widerlegen versucht. Zwei sind bestätigt und behoben. Drei sind widerlegt: Zwei setzen eine Planner- oder Extractor-Antwort gegen deren eigene Regeln voraus (ein bedingter Halt ganz ohne die Ankunft, die die Schrittzeile verlangt; ein Anker, den der Planner im Bad nicht sehen kann), einer beschreibt die dokumentierte Halteregel (ein Halt in einem anderen Gebäude der Stadt ist eine Abweichung wie bei jedem Weg).

| Punkt | Befunde | Fehler | Korrektur | Test |
|---|---|---|---|---|
| S1 | final-2 | F0 zu weit für `enter`: Am Tor eines Lebenden Dungeons wurde `enter` zu einem anderen neuen Ort („durch die Tür der Mühle an der Furt“) zum Schritt in den ersten Abschnitt; die Antwort zur Mühle kostete eine Extractor-Reparatur, `arrival_evidence` und eine falsche Korrektur, eine Antwort nach der Zeile einen Eintritt samt Begegnung, den er nicht gewählt hatte | `enter` geht am Tor nur hinein, wenn `to` der Dungeon selbst ist (`wayIn`) oder die Worte es sagen (`ENTER`, Katalogform); sonst ist es der Weg zu diesem Ort wie reach | „E3 review round 2 (F0) and final check“ |
| S2 | final-4 | F6 las den Punkt einer PULSE-Etappe (eine Begegnung unterwegs, kein Halt) als gemeldeten Halt nach Regel 1: Die Annäherung an die Gildenhalle, in die Halle erzählt, ließ ihn auf der Straße, mit `arrival_evidence` und falscher Korrektur | Regel 1 nur an einem Ort, den eine gemeldete Ankunft seiner Wege gebucht hat (`toldAt`); sonst Regel 2: die Vorderseite (Alderwatch), wie auf ruhiger Straße | „E3 final check (F6)“ |

„P1“–„P9“ sind die Fälle von `tests/v4/r285_planner_contract.test.js`, die übrigen Namen Fälle von `tests/replay/movement_chain.test.js`. Nach der zweiten Zusammenführung liefen alle Proben beider Prüfungen noch einmal am vollen Stand (53 Skripte der ersten, 55 der zweiten; die mit wählbarem Stand auch gegen E2 und den ungeänderten Stand): Sie zeigen die korrigierten Ergebnisse. Die Paritätsproben finden keinen Unterschied zu E2: 150 archivierte Züge, 722 HUD-Züge (U16, U17, U21, U22, U24, U25), Antworten mit doppelter `seq`. Unverändert sind die Proben, die Antworten spielen, die der Prompt ausschließt: zwei den leeren Plan ohne Rahmen bei einem Aufschub, eine die doppelte Suche (erste Prüfung) und die Vertragsantworten (go mit `after`, go mit `search`) auf Ruleset 1, dessen Prompt sie nicht mehr erfragt (Einschränkungen).

**Abweichungen vom Fachplan (begründet).**

1. **`to: null` (§7.1) nur ohne eigenes Ziel.** Ein `go` mit `to: null` gilt bei search, continue oder exit und bei einem `mark` aus `MARKS`; dort nimmt die Engine das Gebiet, den gespeicherten Weg, den Weg hinaus oder den Anker. Jedes andere `go` braucht sein `to`. Grund: Ein zielloses `go` hätte im Handler keinen Ort, also eine Reise nach „somewhere“. Ein Anker, der am Ausgangsort des Schritts nichts bindet, ist deshalb kein Ziel („CANNOT GO“). Runtime V4-A und Ruleset 1 behalten das Schema von vor E3.
2. **Wortlaut der Beziehungsregel (§7.1):**
   - Präfix `go.relation:`, weil die Regel außerhalb der Befehlsliste steht;
   - exit: „to go out of a building, room or Dungeon part (to: the place he comes out into)“ (§3.2, §3.3); „I leave the forest for X“ ist reach zu X;
   - search: „to search the area or follow a track here, also for a business (never also an activity search)“. Das bloße Schauen bleibt kein Befehl (go-Zeile, Grundregel); ein Suchvorgang hat eine Form, nie zwei;
   - der Satz „A way to something in MARKS names its id in mark.“ steht als „mark: the MARKS id he goes to“ in der go-Zeile;
   - letzter Satz „A question about a place, a way or a business is no go and no search.“ (§3.2 N2).
3. **`travel_frame: "stay"` bleibt bis E4b** als Marke der Nicht-Bewegung in Regel 7d (Aufschub, Weigerung, bloße Frage nach Ort oder Weg). Grund: `localApproach`, die Grenze der Händlersuche und `reportedContinuation` bleiben bis E4b Planner-Ersatzpfade (§8, Gate). Ohne dieses Veto buchte `localApproach` einen Gang, den er aufgeschoben hatte („Later, I go to the physiker's shop.“). Die Objektform des Rahmens bleibt durch go mit `after`/`guide` ersetzt; ein archivierter Rahmen wird weiter gelesen. Die Anweisung steht in der gemeinsamen Regel 7d, weil der Story-Prompt sonst länger als in E2 würde.
4. **E1-Abweichungen 1 und 3 gelten weiter für archivierte Antworten:** `{new}` mit `within` bleibt ein Ortswechsel `mode: within`, und der Annäherungsadapter behält das Siedlungsende. Neue Antworten nutzen `search` bzw. eine vom Planner gewählte Annäherung ohne Siedlungsversprechen. Rückbau in E4b.
5. **Runtime V4-A und Ruleset 1** lesen die Felder nicht; der Prototyp gab sie weiter. Grund: Diese Pfade haben keinen Planner-Vertrag. Ohne diese Grenze trüge ein Schritt dort die Beziehung des Planners (etwa approach mit der Kürzung vor einem Gebäude) ohne die passende Zeile, bei V4-A auch `alone` (Gruppe am Tor) und die Türregel, und aus `to: null` würde eine Reise nach „somewhere“. Beide behalten deshalb auch ihren Prompt von E2: V4-A den Interpreter-Prompt, Ruleset 1 den Planner-Prompt `plan-c0.5` (zweite Prüfung, F4). Mit dem Vertragsprompt wurde auf Ruleset 1 ein Aufbruch, der auf etwas wartet, als go mit `after` erfragt und sofort gebucht, weil das Feld abgenommen wird; eine Spur als go mit `search` wurde zur Annäherung ohne Suchprobe, und eine Suche mit `to: null` kostete eine Planner-Reparatur.

**Bewusst angepasste Bestandstests.**

| Test | Anpassung | Grund |
|---|---|---|
| `campaign_current`, `planner_c`, `r282_k9`, `r281_share_watch` | Planner-Version `plan-c0.6` | Planner-Vertrag |
| `r281_share_watch`, `fix144_finance`, `patch9c_completion` | Vokabular `cmd-1.11` | neue optionale go-Felder |
| `r282_or282` B03/C05 und sein Schutzfall | statt der LOCAL-REACH-Zeilen: keine LOCAL-REACH- oder CURRENT-HABITAT-Zeile; Beziehungsregel im Systemprompt (approach bis zum Standpunkt; exit aus Gebäude, Raum oder Dungeonteil in den Ort hinaus; search das Gebiet oder eine Spur, kein „look around“); der Katalog nennt Halle und Stadt-ID | §6.2: Planner-Zeilen ersetzt; Prüfung A3 |
| `r283_user24` R3 | dasselbe für das Bad | §6.2, A3 |
| `movement_chain` | die drei `todo` (A1b, T5-Vertrag, A16-Vertrag) sind durch den Abschnitt „E3: the planner contract“ ersetzt | E3 |
| `movement_chain` A1b (i) | die Annäherung (seine Grenze) bleibt im Habitat, Klasse `limit`; reach + mark mit vorher erzähltem Weg bucht das Innere wie (ii) | B10: die Form des Berichts ist kein Grund (L10) |
| `movement_chain` A16 „leave a shop“ | ins Nachbargeschäft erzählt: er steht draußen in Glassmere, der Laden ist abgelehnt (`way`) und gesagt | B7 (§3.5/2) |
| `movement_chain` „E3 after“ | der Weg wird vor der Antwort gezogen wie ohne Bedingung (Etappe, Ziel); ohne Voraussetzung nennt der Zugabschluss das Ziel (`unconfirmed`) | B1, B4 |
| `movement_chain` „E3 an approach the planner chose stays a standpoint in the building …“ | Zeile „out to it where it lies in the open of Ashbridge; no other place of Ashbridge instead“; der erfundene Markt wird abgelehnt (`area`) | B8 |
| `movement_chain` „E3 continue“ | gespeicherter Weg mit `{new: "the catacombs"}` statt `{new: "onward"}`; ein anderes Ziel ist reach | B6 |
| `movement_chain` A4-Vertrag | Quittung `arrived:false` für je einen Aufruf; `arrived:true` fragt in beiden Formen die Reparatur von E2 | B13 |
| `movement_chain` A5-Vertrag | Standpunkt „the counter“, keine Korrektur; die Ablehnungen des Originals ohne `standpoint_evidence` (5 statt 6) | B9 |
| `r285_planner_contract` P1, P3, P4, P6 | P1: neue Regelsätze, V4-A-Zeile von E2, Promptgrenzen; P3: `to: null`, Felder von journey.continue, Ruleset 1; P4: journey.continue im ganzen Zug; P6: continue mit `to: null` | A1–A5, Zusammenführung |

**Replay-Abnahme** (Referenz `920d1d7b`, .282; unverändert, keine Neubasierung):
- **Modern:** 298 Fälle, 0 offen; 212 per Promptregel (E2: 198), 44 mit exaktem Eintrag. 17 Einträge sind erneuert: `aa-234#42`, `#44`, `aj-235#21`, `cypress-250#69`, `flint-243#43`, `#45`, `hazel-248#23`, `hearth-243#57`, `#81`, `heron-250#123`, `martin-251#13`, `moss-242#53`, `rook-250#13`, `#15`, `slate-242#43`, `vale-242#27`, `#29`.
  - Jeder ist geprüft: Der Audit von E2 reproduziert den Eintrag von E2, der neue Eintrag ist das Ergebnis dieses Stands, und gegenüber E2 unterscheiden sich nur Planner-Prompts (plan; bei `rook-250#15` auch plan_repair).
  - Sonst ist gegenüber E2 nur die Begründung der Promptregel 0 (plan, plan_repair) geändert: Sie nennt genau die geänderten Zeilen (Zeilenprüfung unten). Die Extractor-Regel und alle übrigen Einträge sind gleich.
- Alle 33 Läufe des modernen Korpus sind Ruleset 2; den Planner-Prompt von Ruleset 1 prüft die Promptgröße (unten). Nach der zweiten Prüfung erneut gemessen: Der Audit ist Fall für Fall gleich dem nach der ersten (Eintrag, Ausgabe, Ereignisse ohne `ms`), `modern_accepted.json` ist unverändert.
- **Fallweise gegen E2** (beide Stände mit `AVERETH_REPLAY_AUDIT`):
  - 172 Fälle gleich, 126 nur in Prompts verschieden, ausschließlich plan (126) und plan_repair (10);
  - Ausgabe, Welt, Aufruffolge und unbenutzte Antworten: 0 Unterschiede;
  - Ereignisse unterscheiden sich nur in der Planner-Version von `cmd.interpreted` (101 Ereignisse) und in `ms`.
- **Zeilenprüfung aller 136 Planner-Prompts** (Mehrfachmengen-Vergleich je Prompt):
  - entfernt: die alte go-Zeile (127 Prompts), die `travel_frame`-Zeile (127), die alten Regeln 1, 7b und 7d (je 136), `LOCAL REACH` (115: 98 „ends at most at a site of“, 17 „keeps him at“), `CURRENT HABITAT` (12), der Torhinweis (3);
  - hinzu: die neue go-Zeile (127), die Beziehungsregel (127), die neuen Regeln 1, 7b und 7d (je 136);
  - keine andere Zeile, keine Umstellung. Erzähler-, Extraktions- und alle übrigen Prompts sind unverändert.
- **Batch:** 2235 Fälle, 75 abweichend, 50 mit exakter Ausgabe und 25 über Protokollregeln abgenommen, 0 nicht abgenommen, wie E2. Die Ausgaben beider Stände, Record für Record verglichen (`--write-baseline`): 0 von 2235 verschieden. Kein neuer Eintrag in `accepted.json`.

**Promptgröße** (alle 136 plan/plan_repair-Prompts des modernen Korpus; Token ≈ Zeichen/4):

| Teil | E2 Median · Summe | E3 Median · Summe | Änderung je Prompt (min · Median · max) | Summe der Änderung |
|---|---|---|---|---|
| System | 50 441 · 6 594 539 | 50 433 · 6 593 469 | −8 · −8 · −6 | −1 070 |
| Nutzer | 8 060 · 1 058 354 | 7 675 · 1 016 402 | −648 · −336 · 0 | −41 952 |
| System + Nutzer | 58 227 · 7 652 893 | 57 925 · 7 609 871 | −656 · −344 · −6 | −43 022 (≈ −10 760 Token) |

- Story-Systemprompt 51 004 → 50 996 Zeichen (−8; ohne private Aufträge 50 441 → 50 433): go-Zeile +84, `travel_frame`-Zeile −565, Beziehungsregel +479, Regel 1 +35, Regel 7b −121, Regel 7d +80. Kampfprompt 21 344 → 21 338 (−6; 20 948 → 20 942): Regeln 1, 7b und 7d.
- 0 von 136 Prompts wachsen; der Zuwachs ist vollständig kompensiert.
- Runtime V4-A: Systemprompt 20 127 bzw. 19 960 Zeichen, byteweise gleich E2; ganze Anfragen (System, Nutzer, Reparatur) und Schemas an drei Spielständen: 12 von 12 gleich.
- Ruleset 1: Planner-Systemprompt Story 51 004 bzw. 50 441 Zeichen, Kampf 21 344 bzw. 20 948 (mit bzw. ohne private Aufträge), byteweise gleich E2. Ganze Planner-Anfragen (System, Nutzer, Reparatur nach `to: null` und nach einer Antwort ohne JSON) an U24 M61, U25 M17 und M21 und zwei Kämpfen, mit und ohne private Aufträge: 50 von 50 gleich E2; jeder getippte Spielerzug von U21, U24 und U25 auf Ruleset 1: 28 von 28 gleich E2. Die Planner-Anfragen von Ruleset 2 sind dabei unverändert (50 von 50, 28 von 28 gleich dem Stand vor der zweiten Prüfung).
- Erzähler-, Extraktions-, Board- und Forge-Anfragen: unverändert. Die neue Extractor-Zeile entsteht nur bei einem bedingten Schritt.

**Läufe.**
- `node tools/test_profile.mjs release` (Core, UI, Replay und Host in einem Lauf, danach beide Korpusvergleiche), nach der Schlussprüfung auf dem Stand dieses Commits: 4146 Tests, 4146 bestanden, 0 fehlgeschlagen, 0 `todo`; Batch 0 nicht abgenommen; Modern 0 offen; Exit 0 (282 s). Der Modern-Audit dieses Laufs ist Fall für Fall gleich dem vor der Schlussprüfung (ohne `ms`), die Batch-Ausgaben Record für Record gleich E2 (0 von 2235).
- Je Klasse (dieselben Dateien einzeln gezählt): Core 3679, UI 279, Replay 180, Host 8.
- Darin:
  - `tests/replay/movement_chain.test.js`: 115 Tests (E2: 69, davon 3 `todo`; vor der ersten Prüfung 85, nach ihr 104); die E3-Fälle ab dem Abschnitt „E3: the planner contract“: 49 (20 Vertragsfälle mit A1c, 14 der ersten Prüfung, 4 ihrer Zusammenführung, 9 der zweiten Prüfung, 1 ihrer Zusammenführung, 1 der Schlussprüfung; S1 erweitert den Fall F0).
  - `tests/v4/r285_planner_contract.test.js` (neu): 9 Tests P1–P9 (Prompt, Katalog, Parse, ganzer Zug, Altform und HUD, ein Schritt je Beziehung, aufgeschobener Gang, `to: null`, Ruleset 1 mit dem Prompt von `plan-c0.5`).
- Der Hosttest startet die Skripte unter `tools/st_live` nur gegen temporäre Verzeichnisse und prüft, dass sie ablehnen. E3 ändert nichts unter `tools/st_live`.
- Kein Aufruf eines Modells oder Providers; kein SillyTavern-Lauf.

**Zielwerte (10.1–10.4).**
- Vertragsform und Original ergeben dasselbe (Ort, Seite, Anker, Uhr, `rng.n`, PULSE, Ablehnungen, Aufrufe):
  - A1b (`reach` + `mark`) wie A1a: Baumund (`site`, `realizes: thread.t8.1`), Uhr 653, `rng.n` 4, 0 Ablehnungen, je ein Planner- und Extractor-Aufruf. Ebenso mit `to: null` (mit reach oder ohne Beziehung).
  - A3a mit `search` wie mit `activity search`: Bau mit Wölfen, Uhr 660, `rng.n` 4, 2 Ablehnungen wie im Original. Ebenso mit `to: null`.
  - A4 mit `exit` und Suche wie das Original (Quittung `arrived:false`): Physiker-Laden mit Händler, Uhr 1068, `rng.n` 9, 0 Ablehnungen, je ein Aufruf. Mit `arrived:true` dieselbe Welt und die Extractor-Reparatur von E2, in beiden Formen.
  - A5 mit `reach` wie mit der Annäherung: Gildenhalle, Uhr 560, Standpunkt „the counter“; 5 Ablehnungen, die des Originals ohne dessen `standpoint_evidence`.
  - A1c (Versuch, an der Steinplatte vorbeizukommen, und `go` ins Innere per Orts-ID mit `needs`, mit enter und mit reach): vorbei → Inneres, 15 Minuten einmal; misslungen → NOT DONE, keine Ankunft, 2 Minuten, Zugabschluss `blocked`; je ein Aufruf.
- A1b (i): Die Annäherung bleibt im Habitat (`limit`); reach + mark mit vorher erzähltem Weg bucht das Innere. A1b (ii): das Innere gebucht, der Baumund unbesucht angelegt und an das Zeichen gebunden. Zwei Halte (Baumund, dann Bau) werden bis zum Ende gebucht.
- T5: Anker B statt des gewählten A abgelehnt (`chosen`), der Ort nicht angelegt; Anker A gebucht; ein unbekannter `mark` bindet nichts.
- A16: Folgen mit der Führerin gebucht, auch mit ihrem Label; ohne sie abgelehnt (`condition`). Das Verlassen des Ladens führt auf Tanner's Row, der Händler bleibt; ins Nachbargeschäft erzählt, steht er draußen in Glassmere, der Laden ist abgelehnt (`way`) und gesagt. Der Zimmerweg (D3) wird gebucht, die Originalform behält `no_go`; Frage und Zustimmung einer NPC sind kein Schritt.
- Tor oder Eintritt: `approach` endet am Tor, auch mit den Worten „into“; `enter` überschreitet es, auch mit dem Wort „gate“. Am Tor bleibt `approach` draußen; `enter` und `reach` zum Dungeon selbst gehen hinein, `enter` auch mit der Katalogform `{new: "on"}`; `reach`, `continue` oder `enter` zur Mühle an der Furt ist der Weg dorthin (ein Aufruf, wie E2 ohne Beziehung).
- Annäherung an den Physiker-Laden (zweite Prüfung): Halt in Glassmere oder auf Tanner's Row (neu oder von einem früheren Zug angelegt), vom Bad aus oder auf der Straße stehend, mit `arrived` true oder false: je ein Planner- und ein Extractor-Aufruf, keine Ablehnung, kein Eintrag im Zugabschluss; bei `arrived: true` Standpunkt „the door of physiker's shop on Tanner's Row“.
- Bedingter Weg mit PULSE-Fenster (Halt oder Begegnung), Voraussetzung nicht erzählt: Er bleibt in der Gildenhalle, mit dem Schreiber und dem Kurier; Zugabschluss `unconfirmed` in Panel, Karte, WHERE und Historie. Mit erzählter Voraussetzung wie ohne Bedingung (Straßenwächter auf der Straße).
- Annäherung an die Gildenhalle mit PULSE-Begegnung unterwegs, in die Halle erzählt (Schlussprüfung): wie auf ruhiger Straße an der Vorderseite (Alderwatch), Standpunkt „the door of …“ bei `arrived: true`, die Halle als Grenze genannt (`limit`); meldet der Bericht selbst einen Halt auf der Straße, bleibt er dort (Regel 1).
- Zusätzliche Spielerzüge bis zum gewählten Endpunkt: 0 in allen positiven E3-Fällen.

**AK1–AK5.** Für alle E3-Fälle erfüllt (`hard()` je Fall):
- **AK1:** nichts eines nicht erreichten Ortes beim PC, auch bei abgelehntem Anker, fehlender Bedingung (auch auf einer Etappe mit PULSE-Fenster), Gebäude- und Ausgangskürzung; Begleiter dort, wo die Buchung sie hat (`alone`, auch bei Suche und `journey.continue`).
- **AK2:** Der nächste Zug baut auf dem gebuchten Ort und Standpunkt auf.
- **AK3:** WHERE mit Brücke und Historienzeile bei jeder Abweichung, auch mit der Klasse `condition` und für einen bedingten Weg, den der Bericht ausließ.
- **AK4:** Spielerzeile im selben Zug, mit Grund („Bedingung nicht erfüllt“, „nur bis dorthin gewählt“, „nicht sein gewähltes Ziel“, „sein Weg führt nicht dorthin“, „außerhalb des Gebiets seines Wegs“).
- **AK5:**
  - kein Eintritt bei `approach` (Tor, bekanntes Gebäude); kein anderer Anker; kein anderes Gebäude bei `exit`; keine Ankunft und keine Kürzung ohne Voraussetzung oder Führer, keine Suche vor ihrer Voraussetzung; ein bedingter Weg zieht PULSE, Fallen und die Begegnung des Lebenden Dungeons wie jeder; Aufschub, Weigerung und Frage sind kein Schritt; Runtime V4-A unverändert;
  - keine zusätzlichen Aufrufe: Jeder E3-Fall prüft genau einen Planner- und einen Extractor-Aufruf (A4 mit `arrived:true`: die Reparatur von E2); kein Wert der neuen Felder und kein `to: null` ohne eigenes Ziel löst eine Planner-Reparatur aus (P3, P4, P8, Zusammenführung);
  - Kampf, PULSE, Dungeon, Inventar, NPC, Quests, Save und Revisionen unverändert grün; in beiden Korpora sind Ausgabe und Welt gleich E2.

**Verbleibende Einschränkungen.**
- **Planner-Qualität unter freier Sprache** ist offline nicht messbar (E3-Risiko, §8). Alle Planner-Antworten der Tests sind geskriptet; die natürliche Probe gehört zum Gate vor E4b.
- **Aufschub und „ich bleibe“:** Für neue Antworten hängt der Schutz am Rahmen `stay`, den Regel 7d verlangt. Ein Modell, das 7d übergeht und einen leeren Plan ohne Rahmen schreibt, überlässt den Zug bis E4b `localApproach`; dessen eigene Sperren (Haltewort, Frage, Bedingungswörter) fangen „later“, „tomorrow“, „not yet“ und „first … then“ nicht.
- **Doppelte Suche:** Schreibt der Planner für eine Handlung `go` mit search und `activity search`, würfelt die Engine zwei Suchproben (und der Extractor wird nachgefragt). Die Beziehungsregel verbietet die doppelte Form; die Engine legt sie nicht zusammen.
- **Führer:** Ein Rollenwort („the clerk“) oder ein bloßer Rufname wird bei der Berechtigung nicht aufgelöst (World löst es); dann bindet er nichts, und der Schritt ist ein gewöhnlicher Weg.
- **`continue` mit eigenem `{new}`:** `{new: "onward"}` ist ein neuer Ort dieses Namens (keine Wortliste); „weiter auf seinem Weg“ ist `to: null`. Erzählt die Antwort statt des genannten neuen Orts das gespeicherte Ziel, wird er dort gebucht wie ohne Beziehung in E2.
- **Suche mit `to: null`:** Die SEARCHES-Zeile nennt keine Worte von ihm („SEARCHES for a while“).
- **Zugabschluss:** In T5 steht der nicht erreichte Anker eines lokalen `reach` neben der abgelehnten Ankunft (zwei Zeilen für eine Abweichung).
- **Ruleset 1:** Prompt von `plan-c0.5`, byteweise E2 (50 von 50 ganzen Anfragen, 28 von 28 getippten Spielerzügen). Ein Vertragsfeld, das ein Planner trotzdem schreibt, nimmt der Parse still ab (mit `after` bucht er dann einen Weg ohne Bedingung), wo E2 eine Planner-Reparatur verlangte.
- **Lokale Schritte neben einem Weg:** Eine Ankunft ohne `arrive.step` und ohne `realizes` wird nicht nach der Erzählfolge einem lokalen Schritt zugeordnet (§4.2 Regeln 4–5); sie behält den Beweis der Wege. Eine PULSE-Etappe nach einem lokalen Schritt beginnt am Ausgangsort der Nachricht (`startOf` liest nur die Wege), ihr Halte- oder Begegnungspunkt also nicht am Ort des lokalen Schritts.
- **Bedingter Weg mit Halt, Reihenfolge des Berichts:** Meldet der Extractor die Gegner des Halts vor der Ankunft auf der Straße oder ganz ohne sie (gegen die Schrittzeile, die die Ankunft mit `after` verlangt) und ohne `scene`, gehören sie nach §5.1 zum Ausgangsort (der Gildenhalle).
- **Folgen auf der Straße ohne Ankunft:** Meldet der Bericht Folgen mit der Straße als `scene`, aber keine Ankunft dort, nennt der Zugabschluss das nicht erreichte Ziel, nicht die Straße (so schon E2 für jeden Weg).
- **Gehaltene Suche:** Sie ist ein abgelehnter Schritt; eine Nachricht, deren einziger Schritt sie ist, zieht wie jede Nachricht ohne gültigen Schritt kein PULSE-Szenenfenster.
- **Kürzung von der Straße vor der Tür:** Steht er schon auf Tanner's Row und erzählt die Antwort ihn in den Laden, bucht die Kürzung der Annäherung die Vorderseite (Glassmere, §3.5/2 Regel 2); die Straße geht als Standort verloren.
- **Tür in der Stadt:** Ist die Stadt selbst die Vorderseite eines Gebäudes, ist jeder Ort im Freien darin geplantes Ende einer Annäherung (die Engine kennt die Straße der Tür nicht). Steht er schon auf einem anderen Platz der Stadt (dem Fischmarkt), beantwortet eine Quittung ohne `arrive` den Schritt dort, und mit `arrived: true` steht er dort „the door of …“.
