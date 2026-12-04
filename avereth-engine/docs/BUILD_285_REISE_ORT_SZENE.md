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
