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
