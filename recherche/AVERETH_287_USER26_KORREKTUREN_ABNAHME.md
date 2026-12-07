# Avereth .287 · User26: Gildenbrett, lokale Szenenkontinuität und Jagdsuche – Umsetzung und technische Abnahme (07.12.2026)

**Technische Abnahme des Implementierers, keine persönliche Spielfreigabe.** Nächster Schritt: abschließender gezielter GPT-Restreview der GPT-Restkorrekturen (§17). E4b bleibt gesperrt. Keine OpenRouter-Läufe, keine Providerkosten, keine Änderung des persönlichen ST-Profils, keine neuen Remote-Branches.

**Produktstand: [`0f3ef322`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f3ef322f27c564376176ebaa9c7a9d671284f9a)** auf `experiment/211-openrouter-helper-single-runner`, Engine `4.3.0-c.6.6.287`. Planner `plan-c0.6` und Erzählerkarte .282 unverändert, Extractor `extract-5.33`, Brettgenerator `board-5.8`. Lorebook v0.15 und IMM unverändert. Abschlusscommit des Branches mit Referenzen, Smoke-Skript und Protokoll: [`fc7a5c4d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fc7a5c4de777ec8a6fe5b204ed33a6a07fd175b8) (seit `0f3ef322` nur Tests, Referenzen, Smoke-Skript und Dokumentation).

**GPT-Restkorrekturen GPT-287-01–04 (07.12.2026, §17):** neuer Produktstand **[`b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)**, Engine weiterhin `4.3.0-c.6.6.287`, Verträge unverändert. Neuer Abschlusscommit des Branches: **[`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c)** (Replay-Referenzen und Protokoll). Die Abschnitte 1–16 beschreiben den Stand `fc7a5c4d`; wo §17 sie ändert, ist das dort vermerkt.

Grundlage:
- [GPT-Review User26](../testrun_10b/user-20261207-020724-286/REVIEW.md)
- [Claude-Gegenreview](../testrun_10b/user-20261207-020724-286/CLAUDE_GEGENREVIEW.md)
- GPT-Gegenreview GPT-U26-01–07 (im Auftrag .287)

Ausgangsstand ist `.286` plus Lorebook v0.15 = `d847e975`; User26 spielte `bcfd7a58` (Engine dieselbe). Etappenprotokoll am Entwicklungsbranch: `avereth-engine/docs/BUILD_287_USER26_KORREKTUREN.md`.

## 1. Ergebnis in Kürze

- **Gildenbrett (QUEST-06):** Der in einem Zug gewährte Weg zu einer Gildenhalle erzeugt das fehlende Tagesbrett **vor** der Ankunftserzählung, auf jedem Pfad (Freitext, HUD, `#go`, Zielfortsetzung). Gebucht wird nur der Weltbestand: kein Lesen, keine Annahme, unbekannte Jagdorte bleiben unbekannt. Der Erzähler kennt Zielgilde, Zahl und allgemeine Arten der Aushänge, nie deren Inhalt. Ohne bestätigtes Brett heißt es „not confirmed“, nie „leer“. Lesen macht Aushänge bekannt, nicht verfügbar.
- **Weniger Generatoraufrufe:** Habitatkopien kosten keine Reparatur mehr (A2). Gezählte Bretter fragen `task`/`desired_end_state` nicht mehr ab (A3, Anfrage −675 Zeichen, Antwort −23 %). Edit liest das gespeicherte Brett, wenn die Anfrage gleich ist (A4). U26: ein Aufruf bei der Ankunft statt zwei beim Lesen (M11 167 s).
- **Lokale Szene (S1/GPT-U26-05):** Eine Ortsbeziehung `sceneRelation` für `nearHere` und die Szenenprüfung. Der offene Grund um Alarics Standort ist seine Szene. Nie gilt das für Siedlung, Viertel, Region, Reich, Innenraum, Geschwister, einen Ort unter ihm, einen wahren Dungeon oder nach einer unbestätigten Ankunft derselben Antwort. U26 M24: Die zweite Schlange wird gebucht, der HUD zeigt sie, niemand bewegt sich.
- **Lokaler Weg zu einem Zeichen (GPT-U26-07):** Ein `reach` zu einem Zeichen seiner eigenen offenen Szene braucht kein `arrive`. U26 M18: ein Extraktoraufruf statt zwei, kein neuer Ort.
- **Jagdsuche (S2 revidiert, GPT-U26-06):** Die Suchsperre bleibt für statische Orte. Eine Suche nach lebenden Wesen einer genannten Population (oder dem Vertragsziel) geht nach vergangener Spielzeit weiter; sie findet nur, was sie sucht. Ein behaupteter, nicht gebuchter Fund ist nicht verbraucht.
- **Prompt und Panel:** „Search began at“ steht nur noch bei anderswo begonnener Suche. „Arrive is still required.“ entfällt (V1, extract-5.33). Eine harmlose Ablehnung am Zeichen-Thread zählt nicht mehr im Panel; `#audit` behält sie (V4).
- **GPT-Restkorrekturen (§17):** Das Tagesbrett entsteht auch dort, wo der Ankunftstag vorher nicht feststeht: vor der nächsten Erzählung in der Halle nach der bestätigten Ankunft, ohne Lesung. „Zur Gilde und Brett lesen“ über Mitternacht zeigt keine Aushänge des Abreisetags. Ein gescheiterter eigener Versuch gilt einmal je Tag. Eine Jagdsuche kostet Zeit, auch ohne gemeldete Minuten, und findet ab dem ersten Versuch nur das Gesuchte. Die User26-Kette läuft durchgehend auf eigenem Zustand.
- **Abnahme:** `test:release` 4211/4211 mit beiden Korpusvergleichen ohne Abweichung gegen die neue Referenz. ST isoliert 72/72; der erste Lauf scheiterte an einer Brettantwort des Smoke-Skripts, die noch bei der Lesung lag (§12). Replay beider Korpora 0 offen mit jeder Abweichung begründet, danach Rebase auf `0f3ef322` (§11, §12).

## 2. Umsetzung in Commits

| Commit | Etappe | Inhalt |
|---|---|---|
| [`6fe0d44a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6fe0d44a6993afd5171bdf206621d7140ef0c101) | B | lokale Szenen- und Bewegungskontinuität (B1/S1, B2, B3/V1), extract-5.33 |
| [`50f32731`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/50f327310b6a10f09ec2c99900f4c9c84a9eee46) | C | fortgesetzte Jagd trotz Suchsperre (S2 revidiert), Panelrauschen (V4) |
| [`4bd8a936`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4bd8a9368289bbf71586174e12fcac52d5b595d8) | A | Gildenbrett vor der Ankunft, ehrlicher Brettzustand, READS, A2–A4, board-5.8; Replay-Abnahmelisten |
| **[`0f3ef322`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f3ef322f27c564376176ebaa9c7a9d671284f9a)** | D1 | Version `4.3.0-c.6.6.287` – **Produktstand** |
| [`ceb8e3c3`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ceb8e3c3b0eab1cabd5fbf16ac1b85334a215aed) | D2 | Rebase beider Replay-Referenzen auf `0f3ef322`, Listen leer, Referenztest/README/TESTS.md |
| [`fc7a5c4d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fc7a5c4de777ec8a6fe5b204ed33a6a07fd175b8) | D3 | ST-Smoke an die Brettankunft angepasst, Abschlussabnahme im Protokoll (Abschlusscommit bis zu den GPT-Restkorrekturen) |
| **[`b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)** | GPT-287 | GPT-287-01–04 mit Tests und Replay-Abnahmelisten – **Produktstand** (§17) |
| [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c) | GPT-287 | Rebase beider Replay-Referenzen auf `b4abc8ab`, Listen leer; Referenztest, README, TESTS.md, Build-Protokoll – **Abschlusscommit des Branches** |

Reihenfolge B → C → A: Die Pakete sind unabhängig; A berührt die meisten Testerwartungen und kam deshalb zuletzt. Jedes Paket wurde einzeln gepusht und am Remote geprüft.

## 3. Matrix

| Punkt | Inhalt | Umsetzung | Beleg |
|---|---|---|---|
| **B1** (Claude) | Brett beim autorisierten Weg zur Gildenhalle, Weltbestand ohne Wissen, drei ehrliche Kontextzustände | **umgesetzt** als A1: `runtime.js arrivalBoard`, `guild.js postBoard`, `context.js boardState` | `r287_board` 1, 5–11 |
| **B2** (Claude) | redundante Habitatfelder vor der Prüfung entfernen, Schema sonst strikt | **umgesetzt** als A2: `normalizeListing` entfernt nur exakte Kopien | `r287_board` 2, 3 |
| **S1** (Claude) | umgebender offener Ort gilt als „hier“ | **umgesetzt mit GPT-Auflage** als B1: nicht global in `sceneMatches`, sondern eine Beziehung `sceneRelation` für `nearHere` und die Szenenprüfung; nach unbestätigter Ankunft exakt wie bisher | `r287_scene` 1–4 |
| **S2** (Claude) | anwesende Wesen in die Ortssignatur | **nicht wie vorgeschlagen** (GPT-U26-06); ersetzt durch C1: statische Suche gesperrt, Jagd nach lebenden Wesen geht mit Zeit weiter | `r287_hunt` 1–7 |
| **V1** | „Search began at“ nur für Suche anderswo; ein Begriff von „arrive nötig“ | **umgesetzt** als B3; zusätzlich „Arrive is still required.“ aus LOCAL HUNT EXPLORATION gestrichen (extract-5.33) | `r287_scene` 7; Modern 126 Fälle nur Prompt |
| **V2** | Edit ohne Neugenerierung | **umgesetzt** als A4 über den vorhandenen Datensatzpfad (Anfrage-Hash + Antworten) | `r287_board` 12 |
| **V3** | schlankeres Brettschema | **umgesetzt** als A3 nach Messung (§5.4), nur gezählte Profile | `r287_board` 4; `r281_prompt_hygiene` |
| **V4** | Panelrauschen Zeichen-Thread | **umgesetzt** (`display.js`), `#audit` unverändert | `r287_hunt` 8 |
| **GPT-U26-01** | alle Ankunftspfade gleich, unaufgelöste Gilde ohne Zusatzaufruf | **umgesetzt:** Auslöser ist `outcome.auth.gos` (Freitext, HUD, `#go`, Ziel); ein Gildenkandidat ohne aufgelöste Halle löst nichts aus | `r287_board` 1 (HUD), 5 (Freitext), 11 (Kandidat) |
| **GPT-U26-02** | Erzählerkontext vor der Ankunft: richtige Zielgilde und ihr Brett | **umgesetzt:** Gildenblock über die Halle des gewährten Wegs; Zweig der Zielhalle statt des Standorts | `r287_board` 1, 8, 9 |
| **GPT-U26-03** | READS: Lesen macht bekannt, nicht verfügbar | **umgesetzt:** „become canonical“ und „JUST become available“ entfallen; „already hang …, reading makes them known“ | `runtime`, `fix160`, `planner_c6`, `r281_anchor_core` |
| **GPT-U26-04** | Ankunftstag maßgeblich, keine Doppelgenerierung | **umgesetzt, konservativ:** Kann das Zeitlimit des Zugs Mitternacht überschreiten, wird nichts erzeugt und der Ankunftstag als unbestätigt genannt; die Lesung am Ankunftstag erzeugt einmal | `r287_board` 9, 10 |
| **GPT-U26-05** | gemeinsame Grundlage `nearHere`/`sceneMatches`, Verbraucher prüfen, Schutzgrenzen | **umgesetzt:** `sceneRelation`; `sceneMatches` und seine übrigen Verbraucher bleiben exakt (§6.1) | `r287_scene` 2, 3 |
| **GPT-U26-06** | Jagd ≠ statische Suche, ohne Wortliste, keine freien Würfe | **umgesetzt:** `pulse.js searchGoesOn` über die vorhandene Artlesung `searchSought` | `r287_hunt` 1–7 |
| **GPT-U26-07** | M18-Reparatur entfernen, keine Ankunft aus `expected.arrived` | **umgesetzt:** `movement.js standsAtMark` | `r287_scene` 5, 6 |
| **GPT-287-01** | Brett bei jeder regulären Ankunft, kein Brett vom falschen Tag, keine Wiederholung | **umgesetzt** (§17.1): Hallenzug nach bestätigter Ankunft, `boardFor`/`board.read` über Mitternacht, `guild.tried` | `r287_board` 13–17 |
| **GPT-287-02** | ausgeführte Jagdsuche kostet Zeit, auch ohne Extraktorminuten | **umgesetzt** (§17.2): Mindestmaß in `world.js` | `r287_hunt` 3, 4, 9 |
| **GPT-287-03** | Jagdsuche ab dem ersten Versuch einheitlich | **umgesetzt** (§17.3): `huntSearch`, `besidesSought` | `r287_hunt` 7; `r281_contract_v2` 7 |
| **GPT-287-04** | durchgehende User26-Kette | **umgesetzt** (§17.4) | `r287_user26_chain` |

## 4. Entscheidungen

Offene Nutzerentscheidungen des Claude-Gegenreviews §8.5, durch den Auftrag .287 entschieden:

| Frage | Entscheidung | Register |
|---|---|---|
| 1 QUEST-06 als Produktregel | ja, ohne Wissen und ohne Annahme | ENT-406 |
| 2 Was N vor dem Lesen erfährt | Zahl und allgemeine Arten (Jagd, Lieferung, Dungeonräumung, andere Arbeit); nie Titel, Auftraggeber, Ziel, Ort, Belohnung | ENT-406 |
| 3 Wartezeit im Ankunftszug | seriell | ENT-406 |
| 4 S1-Reichweite | nur offener Grund; keine Innenräume (W1, ENT-404) | ENT-407 |
| 5 S2-Variante | weder „alle Wesen in die Signatur“ noch Wortnähe: Jagd auf eine Population, die die Engine selbst liest | ENT-408 |
| 6 Ankunft aus `expected.arrived` | nein | ENT-407 |

Fachliche Entscheidungen des Implementierers im Auftrag:
- **Mitternacht (GPT-U26-04):** Das Zeitlimit des Zugs (`auth.timeCap`, sonst `rules.time.default_cap_min`) muss am selben Tag enden. Eine Reise von außerhalb (Limit 10.080 min) erzeugt deshalb nie vorab; die Lesung am Ankunftstag erzeugt einmal. Lieber eine Lesung mit Wartezeit als ein Brett vom falschen Tag. *Seit GPT-287-01 (§17.1) entsteht dieses Brett schon vor der nächsten Erzählung in der Halle, ohne Lesung.*
- **Gescheiterte Ankunftserzeugung:** `board.failed`, Kontext „not confirmed“. Swipe und Regenerate fragen nicht erneut (kein zusätzlicher Standardaufruf), die Lesung fragt erneut. `retryBoard` schließt Ankunftsbretter aus.
- **Alte Kampagnen ohne Planner-Autorität:** unverändert, kein Ankunftsbrett.
- **A2 nur für exakte Kopien:** Habitat-`place`/`where` gleich dem Jagdort, `species_id` leer oder gleich. Ein anderer Ort, eine andere Art oder ein anderes Feld wird weiter abgewiesen.
- **A3 nur für gezählte Profile:** Der variable Vertrag behält `task`/`desired_end_state`, weil die Engine sie dort nicht schreibt.
- **A4 über den Datensatz:** Der Brettdatensatz trägt `req` (Hash der Anfrage) und `answers`. Eine gleiche Anfrage liest die Antworten erneut; jede geänderte Voraussetzung ändert die Anfrage und fragt den Generator. Kein Cache außerhalb des Datensatzes.
- **C1 findet nur, was sie sucht:** Eine fortgesetzte Jagd findet kein verborgenes Merkmal, keinen verborgenen Weg und kein Vertragsding. Eine andere Suche am selben Ort bleibt Patch 6.

Keine Kanonänderung außerhalb dieser Entscheidungen. Der Kanon erhält drei kurze Ergänzungen an den bestehenden Stellen (Board, Wahrnehmung/Suche, Bewegung), jeweils mit ENT-Verweis.

## 5. Paket A · Gildenbrett

### 5.1 A1 Ablauf

1. P gewährt den Weg (`outcome.auth.gos`, letzter Eintrag mit aufgelöster Halle).
2. Die Engine führt die Befehle aus und prüft danach `arrivalBoard`. Ausgelöst wird nichts, wenn:
   - er schon in der Halle ist (seit GPT-287-01: dann gilt die Halle, in der er steht, §17.1);
   - das Zeitlimit über Mitternacht reichen kann;
   - `boardNeed` nichts verlangt (Tagesbrett seines Rangs steht, Rang ohne Brett);
   - der Zug ein Befehl ist oder eine Lesung schon ein Brett erzeugt.
3. Der Generator läuft seriell. `postBoard` hängt Aushänge früherer Tage ab und bucht `quest.created` und `board.refreshed`; gespeichert vor `outcome.recorded`.
4. N erhält im Gildenblock die Zeile von `boardState`.
5. X und der Fold laufen wie bisher. Eine verweigerte Ankunft lässt das Brett als Weltbestand stehen; der nächste Weg dorthin erzeugt nicht erneut.

Kontextzeilen von `boardState`:
- Brett steht, ungelesen: `TODAY'S Novice BOARD at …: 5 notices posted today (3 hunts, 1 Dungeon clearance, 1 other job); Alaric has read none of them yet. What an unread notice says is unknown to him until an engine READS line shows it …`
- Brett steht, alles gelesen: keine Zeile; die gelesenen Aushänge stehen in OFFICIAL GUILD OFFERS.
- Brett steht, leer: `no further listings today.`
- Kein Brett, gescheitert oder anderer Tag: `… not confirmed by the engine. Do not describe it as empty, thin, cleared, picked over or closed, and invent no notice on it; he can read it.`

### 5.2 Prüffälle aus dem Auftrag

| Fall | Ergebnis | Test |
|---|---|---|
| U26 M5 HUD-Ankunft | ein Brettaufruf vor N; Aushänge ungelesen, Orte `unknown`; N: „5 notices posted today (3 hunts, 1 Dungeon clearance, 1 other job)“ | `r287_board` 1 |
| Registrierung (M7/M9) | keine Erzeugung | 1 |
| Lesen (M11) | kein Aufruf, `board.shown`, Orte bekannt; READS „already hang …“ | 1 |
| Annahme (M13) | wie bisher | 1 |
| Speichern/Laden | Fold gleich | 1, 5 |
| Freitextweg | einmal erzeugt; der nächste Weg und die Lesung erzeugen nicht erneut | 5 |
| verweigerte Ankunft | Brett bleibt Weltbestand, kein zweiter Aufruf | 6 |
| Ankunft und Lesen in einer Nachricht | ein Aufruf, durch die Lesung (bisheriger Pfad) | 7 (Schutzfall, auch vorher grün) |
| Generatorfehler | „not confirmed“, nie leer; Swipe und Regenerate ohne Aufruf; Lesung fragt erneut | 8 |
| Weg über Mitternacht | kein Aufruf, Ankunftstag unbestätigt; Lesung an Tag 2 einmal | 9 |
| Folgetag | der Weg erzeugt das Brett des Tages, ungelesene Vortagesaushänge werden abgehängt | 10 |
| Rangwechsel | eigenes Brett je Rang (Novice → Proven fragt), Rang ohne Brett hier (Elite) fragt nichts; Gildenkandidat und Reiselimit fragen nichts | 11 |
| Edit, Swipe, Regenerate | Edit liest die gespeicherten Antworten (`reused`), gleiche Quests; anderer Tag fragt; Swipe/Regenerate ohne Aufruf | 12 |

Rot am Elternstand `50f32731`: 11 von 12; grün geblieben ist der Schutzfall Ankunft plus Lesen in einer Nachricht.

### 5.3 A2 Reproduktion

- **U26 M11:** Die erste Originalantwort ist mit .287 gültig: 4 Aushänge plus Ersatz; abgewiesen bleibt nur ein echter Einführungsfehler, kein Reparaturaufruf.
- **User24 M11** (Fixture aus `testrun_10b/user-20261202-204327-283`): Die Antwort hat echte Fehler und erhält weiter ihre eine Reparatur. Diese nennt jetzt nur die echten Fehler, nicht die Habitatkopien. Gebucht werden dieselben vier Titel.
- **Schutz:** Ein anderer Ort, eine andere `species_id` oder ein fremdes Feld im Habitat lässt die Antwort weiter scheitern.

### 5.4 A3 Messung

| Größe | .286 | .287 |
|---|---|---|
| Brettanfrage U26 M11 | 14.788 Zeichen | 14.113 |
| Systemprompt variabel / gezählt | 13.328 / 10.258 | 12.664 / 9.471 |
| Mehrbedarf des variablen Slots (Budget T17 ≤ 800) | 768 Tokens | 798 |
| U26-Antwort ohne `task`/`desired_end_state` (pretty JSON) | 100 % | 76,6 %, dieselben Quests Feld für Feld |

Der Stand vor A lehnte die gekürzte Antwort ab. Keine bezahlte Messreihe; die Wirkung auf die Generatorzeit ist aus der Ausgabelänge abgeleitet (~19 Tokens/s, Claude-Gegenreview §8.4), nicht gemessen.

### 5.5 Wartezeit

User26 brauchte im Lesezug M11 zwei Generatoraufrufe, 167,5 s. Mit .287 entsteht dasselbe Brett im Ankunftszug M5 mit einem Aufruf (A2). Die Antwort ist kürzer (A3), Edits laufen ohne Aufruf (A4). Die Wartezeit wandert in den Ankunftszug; das Ziel von 60 s je Zug ist dort mit einem seriellen Aufruf weiter nicht sicher erreicht (Risiko §13).

## 6. Paket B · lokale Szene

### 6.1 Eine Beziehung „wo er ist“

`movement.js sceneRelation(s, content, id, here)` liefert:
- `same`: der Ort selbst;
- `above`, mit `scene: true` nur, wenn jeder Ort der Kette vom Standort bis zu diesem Ort offener Grund ist (`placeSide = outside`) und weder Siedlung, Viertel, Region, Reich noch wahrer Dungeon;
- `below` (keine Szene);
- `null` für Unverwandtes, Geschwister, Siedlung, Region und Reich.

Verbraucher in `world.js`:

| Verbraucher | vorher | .287 |
|---|---|---|
| `nearHere` (Rückkehr bekannter Personen, .286 A1 eng) | eigene Ortsliste | `!!sceneRelation(...)`, gleiche Menge |
| Szenenprüfung `scene_context` | `sceneMatches` exakt | `inScene` = `sceneMatches` oder `sceneRelation().scene`; nach unbestätigter Ankunft derselben Antwort (`missingArrival`, gescheiterte oder geschnittene Reise) **exakt wie bisher** |
| `hasEarlierScene` (L1455, Nicht-C-Pfad) | `sceneMatches` | unverändert exakt |
| Standpunktprüfung (L3392) | `sceneMatches` | unverändert exakt |

`sceneMatches` selbst ist unverändert. Ferne Sichtungen (`present: false`) und `time`/`arrive`/`place.reported`/`dungeon`/`guild.branch` sind wie bisher ausgenommen.

### 6.2 Proben

| Probe | Ergebnis | Test |
|---|---|---|
| U26 M24 Original-X | Schlange B gebucht, anwesend, MEDIUM, keine Korrektur, HUD „Ditch Serpent B@MEDIUM“; Speicherrunde gleich | `r287_scene` 1 |
| Szene = Dungeon, Gildenhalle, Siedlung | abgewiesen | 2 |
| ferne Sichtung, Ort unter ihm | bleibt fern / keine Szene | 2 |
| nach verweigerter Ankunft ausdrücklich genannter Elternort | **keine** Szene (GPT-U26-05 Restprüfpunkt) | 3 |
| Person und Gegenstand am offenen Rand um ihn | gebucht | 4 |
| U26 M18 Original-X | ein Extraktoraufruf, kein neuer Ort, Standpunkt „along the road, looking for the serpents“, Schlange A bei SHORT | 5 |
| Zeichen unter ihm, echtes GO ohne `arrive` | verlangen die Ankunft weiter; keine Ankunft aus `expected` | 6 |
| „Search began at“ | nur bei Suche an anderem Ort | 7 |

Rot an `d847e975`: die fünf als „until d847e975“ markierten Fälle. Die Schutzfälle 3 und 6 sind auf beiden Ständen grün.

### 6.3 Die 19 Verluste ohne `arrive` (Claude-Gegenreview §5)

Die 41 Züge der Altfallzählung mit Szenenverlusten, darunter die Züge der 19 Verluste ohne `arrive`, wurden mit ihrer aufgezeichneten X-Antwort auf dem Originalzustand erneut angewandt, mit .286 und mit B:
- 39 unverändert. Dazu gehören alle Fälle nach `no_go`, `passage`, `road_halt` und Innenräumen. Die Kaskade bleibt.
- **U26 M24:** Kreatur und `aware` werden gebucht.
- **K1-seed288-explorativ #146:** Alaric steht am Stadttor von Alderwatch, das im offenen Rand (`loc.alderwatch.verge`) liegt. Er folgt dem Rand nach Süden. Die zwei dort anwesenden Personen werden jetzt gebucht statt verworfen. Das ist dieselbe Beziehung wie in U26 und plausibel.

Keine Ortsgleichsetzung, keine neue Bewegung.

### 6.4 Händler, Begleiter

- **Händler:** Sie laufen über denselben Personenpfad (`person.new`, `admitPresence`) und den .285-Handelsweg. B ändert dort nur die Szenenbeziehung. Die E4a-Handelsweg- und `r283_user24`-Tests sind im Release grün.
- **Begleiter:** Weder B1 noch B2 bewegen jemanden. Die .286-Partyregeln (A4) und ihre Tests sind unverändert grün.

## 7. Paket C · Jagdsuche und V4

`pulse.js searchGoesOn(s, content, prior, place, focus)` ist wahr, wenn alle vier Bedingungen gelten:
- dieselbe Suche liegt vor (`searchedBefore`, Ort unverändert);
- seither ist Spielzeit vergangen;
- der Ort liegt in keinem wahren Dungeon;
- `searchSought` liest im Wortlaut eine Population des Orts oder darüber oder ein Vertragsziel (vorhandene Artlesung der Engine, keine neue Wortliste).

Dann würfelt die Suche erneut, findet aber nur das Gesuchte. Sonst gilt Patch 6 unverändert.

| C2-Probe | Ergebnis | Test |
|---|---|---|
| U26 M24 → „I continue looking for more“ 10 min später | würfelt erneut; der behauptete, nicht gebuchte Fund war nicht verbraucht | `r287_hunt` 1 |
| mehrere Tiere nacheinander | B gefunden und getötet, später eine dritte aus der Population des Rands; Vertrag zählt 3/3, kein neues Ziel, kein neuer Vertrag | 2 |
| nach Fehlschlag | geht mit Zeit weiter; ohne vergangene Zeit „SEARCHED ALREADY“, kein Wurf | 3 |
| unbeteiligter NPC (Fuhrmann) | ändert nichts an der statischen Suche; die Jagd ist kein Umweg dorthin | 4 |
| verborgenes Merkmal | bleibt der Jagd verborgen; eine andere Suche findet es weiter | 5 |
| Regel selbst | keine Population genannt, Person statt Population, keine Zeit, wahrer Dungeon → gesperrt | 6 |
| Speichern, Revision | Suchgedächtnis faltet gleich; eine Revision des Jagdzugs nimmt ihre Suche mit | 7 |
| V4 | abgelehnter `changed`-Flag eines Zeichen-Threads nicht im Panel, in `#audit` ja | 8 |

Erschöpfte Population: Der Kanon kennt keinen Verbrauch eines Habitats durch Tötung (§Jagden). Nach dem erfüllten Vertrag findet die Jagd deshalb weiter Tiere, aber ohne neues Ziel und ohne neuen Zähler (Test 2). Eine Suche ohne Population bleibt gesperrt.

Für den Fund an einem nicht erreichten Ort gilt weiter die .286-D2-Regel (Buchung erst bei bestätigter Ankunft); C ändert diesen Pfad nicht. Die D2-Schutztests sind im Release grün.

Rot an `6fe0d44a`: 7 von 8; der Schutzfall bleibt grün.

## 8. Abhängigkeiten

**Entfernt:**

| Abhängigkeit | jetzt |
|---|---|
| Erzählter Brettzustand ↔ Lesen | N kennt den Brettzustand vor der Ankunft; kein erfundener Leerstand |
| Spielbarer Fund ↔ genaue Szenen-Id von X | offener Grund um ihn ist seine Szene |
| Lokaler Weg zu einem Zeichen ↔ `arrive` von X (Reparaturrunde) | entfällt in der eigenen offenen Szene |
| Fortgesetzte Jagd ↔ Änderung der Ortssignatur | Zeit plus Population genügt |
| Gültiges Brett ↔ redundante Habitatfelder (Reparaturrunde) | Kopien vor der Prüfung entfernt |
| Brettantwort ↔ Felder, die die Engine überschreibt | nicht mehr angefordert (gezählte Profile) |
| Edit ↔ Neugenerierung | Wiederverwendung bei gleicher Anfrage |
| zwei verschieden strenge „hier“-Begriffe (`nearHere`, Szenenprüfung) | eine Beziehung `sceneRelation` |

**Verbleibend (bewusst):**
- Ankunft in der Halle bleibt Bewegungsautorität von P/X. Das Brett hängt am gewährten Weg, nicht an der bestätigten Ankunft; eine verweigerte Ankunft verliert nichts.
- Weg über Mitternacht und Reise von außerhalb: Das Brett entsteht erst beim Lesen, mit Wartezeit dort.
- Die Generierung ist seriell, mit Wartezeit im Ankunftszug.
- Nach unbestätigter Ankunft derselben Antwort gilt die exakte Szenenprüfung (Kaskadenschutz).
- Statische Suchen bleiben gesperrt, bis sich der Ort ändert. Eine Jagd braucht eine Population, die die Engine liest.
- `hasEarlierScene` und die Standpunktprüfung bleiben exakt.

## 9. Reproduktionen

Alle mit den archivierten Originalantworten über den vollen Datenpfad (P, Befehle, N-Kontext, X, Fold, HUD, Speicherrunde, Folgezug):
- **User26:** Fixture `tests/v4/fixtures/user26_286_originals.json.gz` mit Chat M0–M24 und den ST-Logantworten in Anfragereihenfolge. Geprüft:
  - M5–M13 Brett;
  - M17/M18 Zeichenweg;
  - M23/M24 Suche;
  - Folgezug und Kampf bis zur dritten Schlange.
- **User24 M11:** Fixture `tests/v4/fixtures/user24_283_board_answers.json` mit Brettantwort und Reparatur.
- **41 Szenenverluste** der Altfallzählung (§6.3).
- **Prompts:** Vollständiger Promptdump des Modern-Korpus vor und nach B, Zeile für Zeile verglichen (§11).

## 10. Geänderte Testerwartungen

Grundsatz: Keine Schutzprüfung abgeschwächt. Jede Änderung folgt aus einer beauftragten Semantik.

| Test | vorher | .287 | Klasse |
|---|---|---|---|
| `r281_anchor_core`, `runtime`, `fix160_user04_qol`, `planner_c6` | READS „become canonical“ / „JUST become available“ | „already hang …; reading makes them known“; `runtime` prüft zusätzlich, dass die alten Sätze fehlen | GPT-U26-03 |
| `campaign_current`, `r281_campaign`, `npc_e3_compact` | Brettaufruf beim Lesen | Brettaufruf beim gewährten Weg zur Halle, die Lesung ohne Aufruf; die Aufrufe je Zug werden ausdrücklich gezählt | A1 |
| `r281_prompt_hygiene` | Formworte `task`/`desired_end_state` in allen Profilen | gezählte Profile: alte Zeilen fehlen, Engine-Zeile vorhanden; variabel: eigene Felder | A3 |
| `r281_contract_v2`, `campaign_current`, `r281_campaign`, `patch841` | `board-5.7` | `board-5.8` | Version |
| `fixes_4_1_5` | `extract-5.32` | `extract-5.33` | Version |
| `location264`, `tools/replay/user16_scene.mjs` | Brettantwort beim Lesen | Brettantwort dort, wo die Engine jetzt fragt; ausdrücklich geprüft (M5 plan+board, M11 plan) | A1 |
| `tools/st_live/campaign_base_smoke.mjs` (ST-Smoke) | Brettantwort bei der Lesung | Brettantwort beim HUD-Weg zur Halle; neu geprüft: genau ein Brettaufruf bei der Ankunft, keiner bei der Lesung | A1 |
| `fold_integrity` | Ausgabe gleich der Referenz | gleich der Referenz oder gleich dem **exakten** akzeptierten Fingerabdruck; mit leerer Liste nach dem Rebase wieder strikt | Replay-Abnahme |
| `replay.test.js` | Referenz .286 | Referenz .287 (sha, engine, previous) | Rebase |

Neue Tests: `r287_board` (12), `r287_scene` (7), `r287_hunt` (8).

## 11. Replay

**Batch-Korpus** (Referenz `851cb84a`, 2.235 Fälle): 37 Abweichungen, **0 offen**.

| Fälle | Kategorie | Grund |
|---|---|---|
| 25 (u. a. b16-rogue-sale#5, b17-warrior#11/#25, b18-mage#7, b19-warrior#7/#171/#351) | protocol, exakter Fingerabdruck | nur der READS-Text (GPT-U26-03); durch Phrasentausch geprüft: mit dem alten Satz ist die Ausgabe gleich der Referenz |
| 12 (b17-mage#211, b17-warrior#5/#123, b18-mage#5, b18-rogue#269/#319/#357, b19-mage#7/#129/#137, b19-rogue#7, b19-warrior#5) | protocol, Regel `board.failed` | gewährter Weg zur Halle: die Engine fragt jetzt den Brettgenerator; der Korpus hat für diesen neuen Aufruf keine aufgezeichnete Antwort. Ein `board.failed` mehr, alle übrigen Ereignisse und die Welt gleich; die Lesung danach verhält sich wie zuvor |

B und C ändern keinen Batch-Fall (je 2.235/0 vor A).

**Moderner Korpus** (298 Fälle): **0 offen**.
- 126 Fälle über eine Promptregel `extract`/`extract_repair` (B3, extract-5.33). Der Promptdump wurde Zeile für Zeile gegen `d847e975` verglichen: 138 Prompts unterscheiden sich, nur um die beiden V1-Sätze.
- 10 Fälle mit exaktem Eintrag:
  - 9 nur im Narratorprompt (die neue Brettzeile im Gildenblock): cypress-250#69, heron-250#113, moss-242#53, quill-244#85, sage-248#97/#99/#101/#105/#109;
  - 1 nur im READS-Text (heron-250#115, dieselben fünf Quests).
- Die bekannten Fehlerfälle `vale-242#24/#34` sind einzeln abgenommen, unverändert.
- Die unvollständigen physischen Pfade sind unverändert die sechs der Referenz.

**Rebase:** Mit 0 offenen und 0 veralteten Einträgen sind beide Referenzen auf `0f3ef322` neu geschrieben. Die Listen mit allen Begründungen liegen an `4bd8a936`; `accepted.json` und `modern_accepted.json` sind jetzt leer mit `reference_sha 0f3ef322`.

## 12. Technische Abnahme am Abschlussstand

Produkt `0f3ef322`. `test:release` am Checkout `ceb8e3c3`; ST-Smoke am Inhalt von `fc7a5c4d` (D3 ändert nur das Smoke-Skript und das Protokoll).

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (core, ui, replay, host; danach `replay:check` und `replay:modern`) | **4211/4211** (410 Dateien); Batch 2.235 Fälle gegen die neue Referenz **0 abweichend**; Modern 298 Fälle **0 offen**, unvollständige physische Pfade unverändert die sechs der Referenz; Exit 0 |
| `npm run smoke:st:isolated` (Standardkampagne, SillyTavern 1.19.1 isoliert, Mockprovider) | **OK 72/72**, 0 Seitenfehler. Geprüft: Reload gleicher Zustand, Fortsetzung, Swipe ohne neuen Planneraufruf und zurück, Regenerate ohne Planneraufruf, Edit, gespeicherte und neu geladene Revisionen. Neu: Ankunft `board, narrator, extract`, Lesung `plan, narrator, extract` |
| Gezielte Rot/Grün-Prüfungen | A 11/12 rot an `50f32731`; B 5 Zielfälle rot an `d847e975`; C 7/8 rot an `6fe0d44a`; alle grün am Produktstand, Schutzfälle auf beiden Ständen grün |
| Vor dem Rebase am Kandidaten A | core 3709/3709, Replay-Klasse grün (Batch und Modern 0 offen) |

**Befund im ST-Smoke:**
- Der erste Lauf am Produktstand scheiterte: 0/0, „no reply“, als Alaric mit Hild zu den Katakomben aufbrach. Ein zweiter Lauf scheiterte gleich.
- Halbierung über dieselbe Sandbox: `d847e975` und `50f32731` grün (70/70), die Ursache liegt also in Paket A.
- Der protokollierte Mock-Aufrufverlauf zeigt:
  1. Der HUD-Weg zur Halle fragte jetzt den Brettgenerator, wie beabsichtigt.
  2. Der Mock beantwortete ihn mit seinem allgemeinen Brett, weil die skriptierte Antwort (mit den Katakomben) noch bei der Lesung hinterlegt war.
  3. Die Lesung fragte nicht mehr. Die Katakomben blieben unbekannt, der Plannerweg dorthin war ungültig.
- Das Produkt verhielt sich richtig, das Skript erwartete noch den alten Zeitpunkt. Die Brettantwort steht jetzt im Ankunftszug (wie im Node-Gegenstück `campaign_current.test.js`), mit zwei zusätzlichen Prüfungen. Danach 72/72.
- Die Diagnoseläufe (zwei gescheiterte, zwei Halbierungsläufe, ein Lauf mit Aufrufprotokoll) sind keine Abnahmeläufe; abgenommen ist der Lauf nach der Korrektur.

Nicht ausgeführt, mit Grund:
- `test:tools`, `test:legacy`: keine Änderung an den dort geprüften Werkzeugen oder am V3-Hostpfad; das geänderte Smoke-Skript prüft der ST-Lauf selbst.
- Reise-Smoke `--mode travel271`: keine Reiseänderung; die Bewegungsketten laufen in core.
- Gezielte historische ST-Modi mit Brettlesung (`board159`, `qol160`, `campaign277/278`, `ops273`): nicht Teil des Standardlaufs. Ihre Skripte hinterlegen die Brettantwort ebenfalls bei der Lesung und brauchen nach einem Weg zur Halle dieselbe Verschiebung.
- Natürliche OpenRouter-Läufe: nicht beauftragt, keine Providerkosten.
- Persönlicher Spieltest: nicht Teil dieser Abnahme.

## 13. Risiken und Beobachtung

- **Wartezeit im Ankunftszug:** Der erste gewährte Weg zur Halle eines Tages trägt jetzt einen seriellen Generatoraufruf (vorher die erste Lesung). Er fällt auch an, wenn Alaric das Brett nie liest: ein Aufruf je Halle, Rang und Tag. Bei User26 sinkt die Summe trotzdem (ein Aufruf statt zwei). Parallele Erzeugung ist nicht umgesetzt (Nutzerentscheidung 3).
- **Arten im Erzählerkontext:** N darf „überwiegend Jagden“ erzählen. Die Zeile verbietet Titel, Auftraggeber, Ziel und Belohnung; ob Modelle das einhalten, ist natürlich nicht gemessen.
- **Mitternachtsregel konservativ:** Reisen von außerhalb erzeugen nie vorab. Seit GPT-287-01 liegt die Wartezeit dort beim ersten Hallenzug, nicht mehr beim Lesen (§17.7).
- **Speicher:** Neue Brettdatensätze tragen ihre Antworten, etwa 5 KB je erzeugtem Brett. Keine Migration.
- **Offener Grund als Szene:** Auf einem großen offenen Ort (Rand, Feld) kann X eine Kreatur oder Person am Elternort buchen, die Alaric erzählerisch nur von weitem sieht. Band und `present:false` bleiben die Mittel dafür. Im Korpus kam das nur in den zwei Fällen von §6.3 vor, beide plausibel.
- **Jagd mit Zeit:** Jede fortgesetzte Jagd ist ein Wurf nach vergangener Zeit. Ein Spieler kann in kurzen Abständen weitersuchen; jede Suche kostet Spielzeit, PULSE bleibt unabhängig. Kein Habitatverbrauch (Kanon).
- **Replay-Artefakt:** 12 Batch-Fälle zeigen `board.failed`, weil der Korpus für den neuen Ankunftsaufruf keine Antwort hat. In echten Läufen antwortet der Generator. Seit GPT-287-01 sind es 54 Batch- und 5 Modern-Fälle (§17.5).

Beobachtung im nächsten persönlichen Test: Gildenankunft per Freitext und HUD, erste Lesung, Jagd nach mehreren Tieren am selben Ort, Wartezeit des Ankunftszugs.

## 14. Commit, Verträge, Installation

| | Stand |
|---|---|
| Produktcommit | **[`b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)** (Engine `4.3.0-c.6.6.287` mit GPT-287-01–04); zuvor `0f3ef322` |
| Abschlusscommit Branch | **[`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c)**; zuvor `fc7a5c4d` |
| Planner | `plan-c0.6` (unverändert) |
| Extractor | `extract-5.33` (B3/V1, GPT-U26-07) |
| Brettgenerator | `board-5.8` (A2/A3) |
| Erzählerkarte | `4.3.0-c.6.6.282` (unverändert) |
| Lorebook | v0.15 unverändert (`d847e975`) |
| IMM | unverändert |
| Replay-Referenz | `b4abc8ab` (zuvor `0f3ef322`), 2.235 Batch- / 298 Modern-Fälle |

**Installation:** normales Erweiterungsupdate. Den Engine-Ordner vollständig durch den Stand des Abschlusscommits ersetzen ([ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/851f6278268222d7be73aa454c069f900884486c.zip), erst nach Freigabe; Stand GPT-287, §17.7).
- Geändert sind nur Dateien unter `src/` (`context.js`, `display.js`, `v4/commands.js`, `v4/domain.js`, `v4/extract.js`, `v4/features.js`, `v4/guild.js`, `v4/movement.js`, `v4/pulse.js`, `v4/runtime.js`, `v4/world.js`), dazu Version und Manifest.
- Keine Spielstandmigration.
- Karte, Preset, Regex, Lorebook v0.15 und Medien bleiben.
- Das persönliche ST-Profil wird nicht berührt.

## 15. Selbstprüfung

| Frage | Antwort |
|---|---|
| Ursache beseitigt? | ja: Brett fehlte vor dem Lesen (A1); Fund am Elternort verworfen (B1); Reparatur am Zeichenweg (B2); Signatur sperrte die Jagd (C1); redundante Felder kosteten die Reparatur (A2) |
| Einfacher? | ja: eine Szenenbeziehung statt zweier; kürzere Prompts (V1, A3); keine neue Architektur, kein Schalter, keine Wortliste |
| Modellaufrufe? | weniger: Brettreparatur, Extraktorreparatur M18 und Brettaufruf bei Edit entfallen; kein neuer Standardaufruf außer dem verlegten Brettaufruf |
| Natürlicher Ablauf? | U26 M5–M24 mit Originalantworten bis zum Folgezug und zur dritten Schlange spielbar; natürlich (Modell) nicht gemessen |
| Schutz erhalten? | ja: ENT-351, ENT-402–405, Kaskade nach verweigerter Ankunft, Dungeon, Innenräume, ferne Sichtung, Patch 6 für statische Suchen; keine Ankunft aus `expected` |

## 16. Für den GPT-Gegenreview

- `runtime.js arrivalBoard`/`postArrival`/`generateBoard` (Prior, `reused`) und `retryBoard`; `guild.js postBoard`/`normalizeListing`/`boardRequest` (lean).
- `context.js boardState`: die vier Zustände, der `later`-Fall und der Zweig der Zielhalle.
- `movement.js sceneRelation`/`standsAtMark` und die Verbraucher in `world.js` (§6.1), insbesondere die exakte Prüfung nach unbestätigter Ankunft.
- `pulse.js searchGoesOn` und die `huntOn`-Ausschlüsse in `commands.js`.
- Die geänderten Testerwartungen (§10), das angepasste Smoke-Skript (§12) und die beiden plausiblen Neubuchungen aus §6.3.
- Grenzen: keine natürlichen Läufe auf .287; die Generatorlatenz nach A3 ist abgeleitet, nicht gemessen.
- Für den abschließenden GPT-Restreview der GPT-287-Korrekturen: §17.8.

## 17. GPT-Restkorrekturen (GPT-287-01–04)

Auftrag „Avereth .287 – GPT-Restkorrekturen und gezielte Abschlussprüfung“ (07.12.2026) zum Stand `fc7a5c4d`. Bearbeitet sind nur die vier Restpunkte.

Nicht geändert:
- keine neue Reise-, Hintergrundjob-, Quest-, Kampf-, Gruppen- oder Wirtschaftsarchitektur;
- keine Wortliste, kein zusätzlicher Validator, kein zusätzlicher Modellaufruf außer dem Tagesbrett selbst;
- keine Save-Migration;
- ENT-351, ENT-402–405, PULSE, D2 und Patch 6 bleiben; keine Ankunft aus `expected.arrived`;
- E4b bleibt gesperrt.

| Commit | Inhalt |
|---|---|
| **[`b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)** | GPT-287-01–04 mit Tests und den begründeten Replay-Abnahmelisten – **Produktstand** |
| [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c) | Rebase beider Replay-Referenzen auf `b4abc8ab`, Listen leer; Referenztest, README, `docs/TESTS.md`, Build-Protokoll – **Abschlusscommit des Branches** |

- **Versionen:** Die Version bleibt `4.3.0-c.6.6.287`. Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8` und Erzählerkarte .282 sind unverändert. Lorebook v0.15 und IMM sind unverändert.
- **Geänderte Dateien:** nur `src/v4/commands.js`, `domain.js`, `features.js`, `pulse.js`, `runtime.js` und `world.js`.
- **Remote-Abgleich vor dem Schreiben:**
  - Der Entwicklungsbranch stand unverändert auf `fc7a5c4d`.
  - Auf main lag ein fremder Commit `788b3179` (Codex-Untersuchung Reise, Ort und Szene). Er ist unverändert übernommen.

### 17.1 GPT-287-01 · Gildenbrett bei jeder regulären Ankunft

**Befund an `fc7a5c4d`:** Ohne Lesung entstand das Tagesbrett nur, wenn der Weg zur Halle am selben Tag enden musste. In drei Fällen fehlte es bis zur Lesung:
- bei einer Ankunft über Mitternacht;
- bei der Halle einer anderen Siedlung (Reiselimit 10.080 min);
- bei einem Tageswechsel in der Halle.

Die kombinierte Handlung „zur Gilde reisen und das Brett lesen“ über Mitternacht erzeugte und zeigte am Abreisetag dessen Aushänge. Der Spieler erhielt also Angebote eines Tages, der bei seiner Ankunft schon abgelaufen war.

**Lösung:**
- **Ziel und Tag stehen vor der Erzählung fest** (gewährter Weg zur Halle, das Zeitlimit des Zugs überschreitet Mitternacht nicht): unverändert. Das Brett entsteht vor der Ankunftserzählung (§5.1).
- **Sonst entscheidet die bestätigte Ankunft.** `runtime.js arrivalBoard` prüft auch die Halle, in der er bei diesem Zug steht, sofern kein Weg dieses Zugs aus ihr hinausführt. Fehlt dort das Tagesbrett seines Rangs, entsteht es nach den Befehlen und vor der Erzählung dieses Zugs (im Brettdatensatz `standing`). Es gibt keine Lesung, kein `board.shown`, kein Wissen und keine Annahme; die Jagdorte bleiben unbekannt.
  - Das gilt nach einer Ankunft über Mitternacht, für eine Halle, die erst bei der Ankunft feststand (andere Siedlung, Weg ohne Hallenziel), und nach einem Tageswechsel in der Halle (Rast).
  - Eine Rast, die die Engine im Zug selbst auflöst, ist schon eingerechnet: Das erzeugte Brett ist das des Folgetags.
- **„Zur Gilde reisen und das Brett lesen“ über Mitternacht:**
  - `boardFor` sagt das Zeitlimit des Wegs mit denselben Kappen voraus wie der GO-Handler (gewöhnlich, unbekannter Ort, Reise). Bei möglichem Tageswechsel fragt es keinen Generator.
  - `board.read` antwortet „NOT CONFIRMED“: keine Aushänge, Titel, Auftraggeber, Ziele, Belohnungen oder Anzahl, und keine Beschreibung als leer, dünn, abgegrast oder geschlossen.
  - Nach der Ankunft entsteht das Brett des Ankunftstags. Die Lesung dort zeigt es, und die ungelesenen Aushänge des Vortags werden wie bisher abgehängt.
- **Keine Wiederholung:**
  - Scheitert ein eigener Versuch der Engine (auf dem Weg oder im Hallenzug), bucht er `board.failed` mit `arrival` und `day`. Der Fold merkt ihn in `state.guild.tried` (Zweig und Rang → Tag). Am selben Tag fragt die Engine nicht von sich aus erneut.
  - Die Lesung fragt erneut. Swipe und Regenerate behalten den Zug, denn `retryBoard` schließt Ankunftsbretter weiter aus.
- **Kein Aufruf** bei stehendem Tagesbrett, für eine Halle, die er in diesem Zug verlässt, für einen unaufgelösten Gildenkandidaten, für einen Rang ohne Brett und in Ruleset 1.

**Kosten:** wie bisher höchstens ein Generatoraufruf je Halle, Rang und Tag. Er verlagert sich in diesen Fällen von der Lesung auf den ersten Hallenzug. Es gibt keinen Hintergrundjob und keinen zusätzlichen Spielerzug.

**Grenze:** Ein Hallenzug kurz vor Mitternacht, dessen Erzählung in den nächsten Tag reicht, erzeugt das Brett des laufenden Tages. Der nächste Hallenzug erzeugt dann das neue. Gezeigt wird dabei nichts, und eine Lesung am neuen Tag sieht nur dessen Brett.

| Prüffall | Ergebnis | Test `r287_board` |
|---|---|---|
| Ankunft über Mitternacht, nächster Hallenzug ohne Lesung | Brett des Ankunftstags vor der Erzählung, ungelesen; weitere Züge und die Lesung erzeugen nichts | 13 |
| „go to the Guild hall and read the board“ über Mitternacht | NOT CONFIRMED, keine Aushänge des Abreisetags; die Lesung an Tag 2 zeigt das Brett von Tag 2, die Aushänge von Tag 1 werden abgehängt | 14 |
| Halle einer anderen Siedlung (Ashbridge vom Rand) | kein Brett unterwegs, keins mit einer Lesung; Ankunft nach 420 min; der erste Zug dort erzeugt (U26-Antwort 15, mindestens 4 Aushänge) | 15 |
| Scheitern beim ersten Hallenzug | „not confirmed“, nie leer; Swipe und Regenerate ohne Aufruf; der nächste Zug ohne Aufruf (`tried`); die Lesung fragt erneut; ein Zug hinaus ohne Aufruf, der Rückweg am nächsten Tag erzeugt | 16 |
| Einheit `arrivalBoard` | Halle, in der er steht (`standing`); Schritte in der Halle; Wege hinaus; neuer Ort; `tried`/heute; Kandidat | 17 |

### 17.2 GPT-287-02 · Jagdsuche mit eigener Zeit

**Befund an `fc7a5c4d`:** Die Folgejagd (`searchGoesOn`) setzt vergangene Spielzeit voraus. Meldete der Extraktor für eine Jagdsuche keine Minuten, blieb die Uhr stehen. Die nächste gleiche Suche war dann „SEARCHED ALREADY“, und der Spieler musste warten oder umformulieren. In der User26-Kette (§17.4) betraf das die dritte Suche.

**Lösung:** `world.js applyWorld` nach dem Reiseboden. Hat er in diesem Zug eine Jagdsuche ausgeführt und ist seit ihr keine Zeit vergangen, bucht die Engine das bestehende Mindestmaß nebensächlicher Handlungen: `engine_clock.go_min_same_settlement`, 15 min, im Rest des Zeitlimits, als `time.advanced` mit `why: 'search'`.
- **Als ausgeführt gilt** ein Eintrag des Suchgedächtnisses `state.searches` aus diesem Zug, gewürfelt oder bei der Ankunft gebucht, Erfolg wie Fehlschlag.
- **Keine Doppelbuchung:** Meldet die Antwort nach der Suche eigene Minuten, kommt nichts hinzu.
- **Nicht ausgeführt:** keine Zeit und kein Fund für eine abgelehnte Suche, für „SEARCHED ALREADY“ und für eine nach D2 zurückgehaltene Suche ohne Ankunft (sie hat keinen Eintrag).
- **Keine Freiwürfe:** Dieselbe Suche zweimal in einer Nachricht ergibt einen Wurf. Die zweite ist „SEARCHED ALREADY“, und das Mindestmaß fällt einmal an.
- **Unverändert:** kein Wartezug, keine Umformulierung; PULSE, die Zeitlimits, D2 und der Schutz statischer Orte bleiben.

Tests: `r287_hunt` 3 (umgestellt, §17.6), 4 (neu, Schutzfall), 9 (umgestellt).

### 17.3 GPT-287-03 · Einheitliche Semantik der Jagdsuche

**Befund an `fc7a5c4d`:** „Findet nur das Gesuchte“ galt nur für die fortgesetzte Jagd (`huntOn`). Der erste Versuch einer Jagdsuche fand bei Erfolg das erste verborgene Merkmal des Orts oder ein Vertragsding, auch wenn er nur Tieren galt:
- im Batch-Korpus `b18-rogue#243`: die Schildkrötensuche fand „the hidden cut below the sandbar“;
- im Test: die Grabenschlangen am Durchlass fanden die Schlinge;
- am Vertragsort: das Siegel.

**Lösung:**
- **Ab dem ersten Versuch:** `pulse.js huntSearch` entscheidet, ob es eine Jagdsuche ist. Es nutzt dieselbe Artlesung `searchSought` und gilt nie in einem wahren Dungeon.
- **Was daneben gesucht wird:** `besidesSought` liefert die Fokuswörter ohne die gesuchte Art, also ohne die eigenen Wörter der Art und ohne Wörter, die sie nach der vorhandenen Artlesung `focusNames` benennen.
- **Was die Jagd findet** (`commands.js`):
  - ein verborgenes Merkmal nur, wenn diese übrigen Worte es nennen (`features.js searchFinds` mit `only`);
  - einen verborgenen Weg nur, wenn er genannt ist;
  - ein Vertragsding nur, wenn es genannt ist;
  - sonst nichts außer den gesuchten Wesen.
- **Kombinierte Suche:** „the ditch serpents and the old snare“ findet die Schlinge.
- **Unverändert:** die statische Suche, natürliche Wahrnehmung, Weltereignisse sowie Populations- und Questregeln. Keine Wortliste, kein Modellaufruf.

Tests: `r287_hunt` 7 (Durchlass: Jagd, kombinierte und statische Suche), `r281_contract_v2` 7 (Vertragsort: die Jagd findet die Schlangen, nicht das Siegel; die kombinierte Suche findet es).

### 17.4 GPT-287-04 · Durchgehende User26-Kette

`tests/v4/r287_user26_chain.test.js` spielt die Kette in einem Test, auf eigenem Zustand und ohne Rückkehr zu archivierten Zwischenzuständen. Die Würfe sind die der Engine auf dieser Kette, kein erzwungener Check.

Kennzeichnung der Antworten:
- **ORIGINAL:** archivierte Antwort des ST-Logs (Fixture `user26_286_originals`).
- **REUSED:** dieselbe Originalantwort für dieselben Worte erneut.
- **SCRIPTED:** eine Antwort, die das Archiv nach M24 nicht hat.

| Schritt | Antworten | Geprüft |
|---|---|---|
| Start vor M17 | – | am Rand, Vertrag aktiv 0/3, keine Kreatur, kein Suchgedächtnis |
| 1. Suche M17/M18 | ORIGINAL Planner 23, **erste** Extraktorantwort 25 | genau `plan` und `extract`, keine Reparatur, kein neuer Ort; Ziel `Ditch Serpent A@SHORT` |
| 1. Kampf M19–M22 | ORIGINAL HUD-Angriffe, Extraktor 28/30 | A tot, kein Kampf mehr, Zählung 1 |
| 2. Suche M23/M24 | ORIGINAL Planner 31, Extraktor 33 | SUCCESS, +10 min (die eigenen Minuten der Antwort, nichts dazu), B aus der Population des Rands in seiner Szene |
| 2. Kampf | SCRIPTED (HUD-Angriffe) | Zählung 2 |
| 3. Suche | REUSED Planner 31, SCRIPTED Kreatur ohne Minuten | kein „SEARCHED ALREADY“, ein Wurf, +15 min (GPT-287-02; an `fc7a5c4d` rot: 0 min), C am Rand |
| 3. Kampf | SCRIPTED | 3/3, `contractReady`, Vertrag aktiv bis zum Schalter; zwei erfolgreiche Suchen am Rand |
| Speichern/Laden | – | Fold nach JSON-Rundreise gleich |
| Rückweg und Abgabe | SCRIPTED Planner (`go` Halle, `quest.turn_in`), Zeit 40 min und `arrive` | nur `plan` und `extract` (das Tagesbrett der Halle steht, kein Brettaufruf), abgeschlossen, +70 cp, alles am selben Tag; Fold nach Rundreise gleich |

### 17.5 Prüfung

**Rot/Grün** (die neuen und umgestellten Testdateien auf einem Arbeitsbaum an `fc7a5c4d`):
- 10 Zieltests sind dort rot:
  - GPT-287-01: 5 (`r287_board` 13–17);
  - GPT-287-02: 2 (`r287_hunt` 3, 9);
  - GPT-287-03: 2 (`r287_hunt` 7, `r281_contract_v2` 7);
  - GPT-287-04: 1 (die Kette).
- Die übrigen 25 Tests dieser Dateien sind auf beiden Ständen grün, darunter die Schutzfälle `r287_hunt` 4, 5, 6 und 8.
- Am Produktstand sind alle grün. Der Arbeitsbaum ist danach entfernt.

**`npm test`** (core, ui, replay; 410 Dateien, 4.212 Tests) am Kandidaten:
- 4.206 grün, 6 rot, alle in `tests/replay/movement_chain.test.js` (§17.6).
- Nach der Anpassung: `movement_chain` 126/126, `replay.test.js` 10/10.

**Replay gegen die Referenz `0f3ef322`:**

| Korpus | Abweichend | Einordnung |
|---|---|---|
| Batch, 2.235 Fälle | 55, alle mit exaktem Fingerabdruck und Begründung, 0 offen | 54 `state:mechanical`, nur `guild.tried`: ein `board.failed` mehr beim Tagesbrett der Halle, für das der Korpus keine Antwort hat. 42 sind neue Hallenzüge: Er steht in einer Halle, und das aufgezeichnete Präfix hat kein Brett des Tages, an dem der Zug spielt (bei `b17-mage#55` nach der Rast bis zum Morgen, die die Engine im Zug auflöst). 12 sind die bekannten Ankunftszüge, deren `board.failed` nun `arrival`/`day` trägt. Jeder Fall ist am Ereignisstrom geprüft: Ohne `board.failed` sind die Ereignisse gleich der Referenz. Jeder der 42 ist zusätzlich am Vorzustand geprüft. |
| | | 1 `state:narrative`, semantisch: `b18-rogue#243` (GPT-287-03). Derselbe Wurf (PER 18 vs 6, d100 44, SUCCESS) findet „the hidden cut below the sandbar“ nicht mehr; weg sind `feature.set`, Tat, `last` und Suchfund. |
| Modern, 298 Fälle | 5 mit exaktem Eintrag, 0 offen | `sage-248#97/#99/#101/#105/#109`: Hallenzüge an Tag 2 und 3 (nach Rast bis zum Morgen, `#rest 480`), Brettaufruf ohne Korpusantwort. Bei #109 verschiebt er zusätzlich die Antwort der Fertigkeitsschmiede im Harness, der nach Index antwortet (Replay-Artefakt; der Schmiedeprompt ist gleich der Referenz). |

In echten Läufen antwortet der Generator einmal je Tag, und die folgenden Züge fragen nicht. Jeder Replay-Fall läuft aber auf seinem Originalpräfix, das dieses Brett nie enthält.

**Rebase:** Mit 0 offenen und 0 veralteten Einträgen sind beide Referenzen auf `b4abc8ab` neu geschrieben.
- `accepted.json` und `modern_accepted.json` sind wieder leer (`reference_sha b4abc8ab`). Die Listen mit allen Begründungen liegen an `b4abc8ab`.
- In `modern.json` stehen die fünf sage-248-Fälle seither unter `notes.incomplete_physical_paths` (jetzt 11), mit Begründung.
- Danach `replay:check` 2.235 Fälle, 0 abweichend; `replay:modern` 298 Fälle, 0 offen.

**ST isoliert** (`npm run smoke:st:isolated`, Standardkampagne, SillyTavern 1.19.1, Mockprovider, Sandbox) am Produktstand: **OK 72/72**, 0 Seitenfehler, Smoke-Skript unverändert.
- Im ganzen Lauf gibt es genau einen Brettaufruf, bei der Ankunft (`arrivalPostsBoardOnce`). Lesung und folgende Hallenzüge fragen nicht (`readingWithoutBoardCall`).
- Reload mit gleichem Zustand, Fortsetzung, Swipe, Regenerate, Edit und gespeicherte Revisionen sind grün.
- Grund für den Lauf: Brettgenerierung und Speichern (`guild.tried`) sind betroffen.

**Nicht ausgeführt, mit Grund:**
- erneute pauschale Release-Vollprüfung: nicht beauftragt. Die betroffenen Klassen (core, ui, replay), beide Korpora und der Host sind einzeln geprüft.
- `test:tools`, `test:legacy`: keine Änderung dort.
- Reise-Smoke `travel271`: keine Reiseänderung.
- Historische ST-Modi mit Brettlesung: wie §12.
- Natürliche Modellläufe: keine Providerkosten.

### 17.6 Geänderte Testerwartungen

- **`r287_hunt` 3:** Bis `fc7a5c4d` hieß es: „nach einem Fehlschlag ohne Antwortminuten SEARCHED ALREADY“. Jetzt bekommt die Suche ohne Minuten das Mindestmaß (15 min, `search`), und die nächste würfelt. Neu sind zwei gleiche Suchen in einer Nachricht: ein Wurf, die zweite „SEARCHED ALREADY“, ein Mindestmaß.
- **`r287_hunt` 9 (Speichern und Revision):** Das Mindestmaß wird gespeichert und faltet nach der Rundreise gleich. Eine Revision des Jagdzugs nimmt Suche und Minuten mit.
- **Nummern in §7:** Sie beziehen sich auf `fc7a5c4d`. Seither gilt: neue Tests 4 (GPT-287-02) und 7 (GPT-287-03); die alten 4–8 sind jetzt 5, 6, 8, 9, 10.
- **`tests/replay/movement_chain.test.js`, sechs Bewegungstests:** Der User22-Präfix stammt von vor .287 und steht in der Ashbridge-Halle ohne Tagesbrett. In Ruleset 2 kommt jetzt der beabsichtigte eine Brettaufruf vor der Erzählung hinzu. Er ist dort nicht skriptiert, scheitert, wird „not confirmed“ genannt und an diesem Tag nicht wiederholt. Angepasst ist nur die erwartete Aufrufliste (`HALL_CALL`, Ruleset 1 unverändert). Die geprüfte Bewegung ist gleich.
- **`tests/replay/replay.test.js`:** Referenzanker `b4abc8ab`, Vorgänger `0f3ef322` (55/55/0 bzw. 0/5), unvollständige physische Pfade 11.

### 17.7 Installation und Risiken

- **Installation:** den Engine-Ordner vollständig durch `851f6278` ersetzen ([ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/851f6278268222d7be73aa454c069f900884486c.zip), erst nach Freigabe).
  - Die Versionsnummer bleibt `4.3.0-c.6.6.287`. Ein schon eingespielter Stand `0f3ef322` ist daran nicht zu erkennen und muss ebenfalls ersetzt werden.
  - Karte, Preset, Regex, Lorebook v0.15, Medien und das persönliche ST-Profil bleiben.
- **Spielstände:** keine Migration. Das optionale Feld `guild.tried` entsteht erst mit einem gescheiterten eigenen Brettversuch der Engine. Ohne das Feld verhält sich ein Spielstand wie vorher. Alte Spielstände ohne Tagesbrett in der Halle erzeugen es beim ersten Hallenzug.
- **Risiken und Beobachtung:**
  - Die Wartezeit des Brettaufrufs liegt nach einer Ankunft über Mitternacht oder aus einer anderen Siedlung beim ersten Hallenzug, nicht beim Lesen.
  - Eine Jagdsuche ohne gemeldete Minuten kostet 15 Minuten Spielzeit.
  - Eine Jagd findet nebenbei keine Falle und kein verborgenes Merkmal mehr. Wer beides will, nennt es; natürliche Wahrnehmung und Weltereignisse bleiben.
  - Im Modern-Korpus sind fünf weitere Fälle physisch unvollständig (Replay-Artefakt, §17.5).

### 17.8 Für den GPT-Restreview

- `runtime.js arrivalBoard` (Zweig `standing`, Bedingung „kein Weg hinaus“), `boardNeed` (`auto`, `tried`), `boardFor` (vorausgesagtes Zeitlimit), `postArrival` (`board.failed` mit `arrival`/`day`).
- `commands.js board.read` (Ankunftstag unbestätigt) und der Fold `domain.js board.failed` → `guild.tried`, `sameDay`.
- `world.js` Mindestmaß der Jagdsuche: welche Einträge von `state.searches` zählen, und die Bedingung „keine Zeit seit der Suche“.
- `pulse.js huntSearch`/`besidesSought`, `features.js searchFinds` (`only`), die Fundauswahl in `commands.js` (Merkmal, Weg, Vertragsding).
- Die Replay-Einordnung (§17.5) und die sechs angepassten Bewegungstests (§17.6).
- Grenzen: keine natürlichen Läufe; die Fälle „Hallenzug kurz vor Mitternacht“ (§17.1 Grenze) und „Weg ohne Hallenziel, Halle erst in der Erzählung“ sind nur synthetisch geprüft.
