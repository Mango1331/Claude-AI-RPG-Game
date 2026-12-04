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
