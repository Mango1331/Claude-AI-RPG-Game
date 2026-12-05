# Build .286 · Konsolidierung der offenen Reisearchitektur

Grundlage: Bericht `recherche/AVERETH_OPT_REISEKONTINUITAET.md` (main `71fe8412`) und GPT-Gegenreview §15 (main `b9c61a0f`). Ausgangsstand `.285` = `fcb0343e`, C-offen2 = `caff68c4`, K2 = `337acff1` (beide `experiment/abc2-reise`, unverändert). Abnahmebericht mit allen Bewertungen auf main: `recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md`.

Produktstand: **`851cb84a`** (Engine `4.3.0-c.6.6.286`). Spätere Commits ändern nur Tests, Referenzen und Dokumentation.

| Commit | Inhalt |
|---|---|
| `f9dee252` | K1 offene Bewegungsautorität als Produktregel |
| `49f7fd14` | K2/K3 Kontinuitätsregeln ohne Schalter, Inventartor, Wahrnehmung als Engine-Schritt |
| `c34f74d6` | K4a Version, D1 wartet auf unerledigten `needs`-Schritt |
| `851cb84a` | K4b Befunde der unabhängigen Codeprüfung (9) behoben – **Produktstand** |
| `634ad0cd` | K5a Replay-Abnahme, jede Abweichung einzeln |
| folgend | K5b Rebase der Replay-Referenzen auf `851cb84a`, Abschluss dieses Protokolls |

## K1 · Offene Bewegungsautorität als Produktregel (`f9dee252`)

Kontrolliert übernommen aus `experiment/abc2-reise`: `d846988f` (Harness-URL `AVERETH_OPENROUTER_URL`), `61de352f` (gemeinsamer Promptpatch A2), `caff68c4` (offene Autorität). Kein Gesamtmerge, keine Schalter außer der Produktregel selbst.

`content/rules.json movement.authority = "open"`; `world.js opensEnd(d, no, to)` ist die eine Regel für alle Übersteuerungen. Ein berichtetes Ende seines eigenen Schritts steht, wo der Bericht ihn hinstellt; die Endprüfungen von .285 bleiben als Diagnose (`extract.applied` `moves.c_open`, `c_open[]` mit `seq/to/cls/why`). Jeder andere Wert der Regel ist die strenge Regel von .285. Bindend bleiben:

| Regel | Herkunft und Beleg |
|---|---|
| Ortsidentität (`reportPlaces`, `resolvePlaceRef`) | C-offen2 |
| ein neuer Ort je Schritt; unterwegs passierte neue Orte (`passed`) entstehen nicht (R4/T13) | .286; keine Übersteuerung in 31 natürlichen Fällen |
| sein eigenes Limit: ein vom Planner gewähltes `approach` (`own`) | .286; 8 gewählte `approach` in ~1000 natürlichen Zügen, vom Erzähler nie überschritten |
| bekannte dritte Siedlung (weder Ausgangs-, Szenen- noch Zielsiedlung) | .286; keine natürliche Übersteuerung dorthin; eigene Reise mit Straße und PULSE |
| Hindernisse `blocked`, auch ohne eigene Klasse (Klasse über `endClass('passage', why)`) | C-offen2, Lücke geschlossen |
| jedes Ende in oder aus einem Dungeon, Dungeontor | C-offen2 (Ziel), .286 auch aus dem Dungeon und für Rahmen |
| PULSE-Halt, Kampf, Bedingung (`after`/`guide`, `condition`), `no_go` | C-offen2 |

Wird eine geöffnete Ankunft danach von der Bedingungsprüfung doch verweigert, nimmt `unOpen()` die Diagnose zurück (Prüfbefund 8).

Prompt: A2 hängt vier Sätze an (Relationsregel eines `go`, zwei X-Regeln, OUTPUT-Zeile des Erzählers); Versionsnotizen ohne Versionswechsel (`plan-c0.6`, `extract-5.32`). Gemessen: 400 Prompts des modernen Korpus gegen .285 – 17 gleich, 382 nur um diese Sätze verschieden, einer zusätzlich um die D2-Zeile.

## K2 · Kontinuitätsregeln aus K2, ohne Schalter (`49f7fd14`, geschärft in `c34f74d6`/`851cb84a`)

| Regel | übernommen als |
|---|---|
| A1 eng | Bekannte, lebende Person, an diesem Ort oder einem Ort darüber/darin gebucht (`nearHere`), per `person.new` mit ihrer Id gemeldet: ihre Rückkehr über `admitPresence`. Sonst bleibt die Ablehnung (ENT-323, protect107) |
| A3 | Wer laut Bericht „mit ihm“ ankommt und am Ziel gebucht ist (`metAtArrival`), ist bei der Ankunft dort – nur am tatsächlich erreichten Ort, über `admitPresence`; Tote, anderswo Wartende, Kampfgebundene bleiben |
| A4 (GPT-OPT-03) | Zum PULSE-Halt geht nur mit, wer ihm nach den Partyregeln folgt: `following(s)` oder ein `partyDecision`-Trockenlauf auf einer Kopie; eine rohe Zustimmung ohne sein offenes Angebot nimmt niemanden mit |
| G1 | `place_refs.js localKind`: offenes Gelände an einem Ort einer Siedlung wird dort offener Ort; an der Siedlung selbst oder im Reich bleibt es Wildnis des Reichs |
| B3 (GPT-OPT-04) | Voller Name eines bekannten Ortes plus Ortsangabe ist dieser Ort – nur innerhalb einer Ortsklasse (Siedlung nur zu Siedlung des Reichs, sonst keine Siedlung), eindeutig, mit zwei bedeutsamen Wörtern oder einem langen |
| Q1 | Nur für Wege (`go`): Eine Frage im späteren Satzteil hebt den zitierten Weg davor nicht auf – nicht bei Bedingung, Abwägen der Tat selbst („; or should I …?“, „is that wise?“) oder gefragtem Weg; Akzeptanz, Zahlung und Übergabe behalten den Schutz des ganzen Satzes (.185 T22) |
| „let's“ | erste Person des Spielers; dieselben Worte in fremdem Mund oder als Frage nicht |
| JSON-Klammerausgleich | `delta.js balanced`: eine Schließklammer der falschen Art wird nur direkt nach einer passenden verworfen; die Antwort wird danach vollständig validiert |
| D1 (GPT-OPT-02) | Rast/Schlaf nach gewährten Wegen in der Siedlung im selben Zug (`restInTown`); nicht bei Reise, Ziel/Absicht, `after`/`guide`, Dungeon, einem Weg nur mit Worten zu Unbekanntem (außer Modus `local` oder ein in dieser Nachricht gebuchtes Zimmer) oder einem unerledigten `needs`-Schritt; die Zimmerprüfung bleibt |
| D2 (GPT-OPT-01) | Suche nach seinem Weg zu einem nahen bekannten Ort (`searchThere`, `ctx.searchAt`): Würfel mit der Nachricht, Fund und Aufzeichnung als Konditional `{kind:'search', condition:'arrive'}` erst bei bestätigter Ankunft dort (`bookArrival`, Ortssignatur `placeState` nach dem Fund); sonst `cmd.expired` und Korrektur für den nächsten Erzähler. Ownership-Gate `anchors: 'conditional'` bei arrive |

Nicht übernommen: **W1** (Raumwechsel ohne eigenen Schritt; Spielerhoheit, GPT §15.2), **B1** (Katalog besuchter Orte; zurückgestellt, kein eigenständiger Nutzen belegt, Promptkosten), **B2** (führender Eigenname eines Ortsberichts; nach Prüfbefund 3 verworfen: Wegbeschreibungen beginnen oft mit Straße oder Tor).

## K3 · Inventartor und Ownership-Zuordnung (`49f7fd14`)

- GPT-OPT-05 bestätigt (C2-s285b T60/T85): `objectMove` prüft den Inventarschutz am aufgelösten Objekt; was er hält, verlässt ihn nur durch seine eigene Tat (Ablehnung `pc_inventory`, Korrektur für den nächsten Erzähler). Eigene Übergabe, Geschenk an ihn, eigene Aufnahme bleiben.
- C2-s286 T132: `perceiveAll` und die Episodenerinnerung des Zugendes laufen als Engine-Schritt (`perceive()`); kein Ownership-Befund mehr. Die drei Originalzüge laufen mit eingeschalteter Assertion ohne Fehler.

## K4 · Version und unabhängige Codeprüfung (`c34f74d6`, `851cb84a`)

Engine `4.3.0-c.6.6.286` (`src/util.js`, `manifest.json`, `package.json`). Neun Befunde der unabhängigen Prüfung, alle bestätigt und behoben; Rot am Vorstand `c34f74d6`, Grün am Produktstand:

1. D1: ein Weg nur mit Worten zählt nur bei Modus `local` oder einem in dieser Nachricht gebuchten Zimmer (der ferne Wachturm wartet).
2. D2: der gehaltene Suchdatensatz bekommt beim Buchen die Ortssignatur nach seinem Fund – „searched already“ bleibt wirksam.
3. B2 nicht übernommen.
4. JSON-Ausgleich verwirft eine fremde Schließklammer nur direkt nach einer passenden.
5. Q1: eine Frage, die die Tat selbst abwägt, behält den Fragewurf.
6. B3: nur Namen mit zwei bedeutsamen Wörtern oder einem langen.
7. D2 draußen: Geschwister unter Reich/Region und Standort Reich gelten nicht als nah.
8. `c_open` zählt keine Ankunft, die die Bedingung danach doch verweigert.
9. Extraktorhinweis „Search began at“ nennt den Ort der gehaltenen Suche.

## K5 · Abnahme

Einzelheiten, geänderte Testerwartungen und Zahlen: Abnahmebericht auf main §8–§11.

- Replay (`634ad0cd`): Batch 2.235 Fälle, 83 abweichend, 58 mit exakter Ausgabe, 25 per Protokollregel, 0 offen; Modern 298 Fälle, 0 offen (219 per Promptregel, 37 per Eintrag, 2 bekannte Fehlerfälle einzeln). Danach Rebase beider Referenzen auf `851cb84a` (die Kette seit .282 endet), Abnahmelisten leer (`487ca6ad`).
- `npm run test:release` an `487ca6ad` (Produkt `851cb84a`): core, ui, replay, host **4181/4181**; `replay:check` 2.235 Fälle, 0 abweichend; `replay:modern` 298 Fälle, 0 offen, unvollständige physische Pfade unverändert die sechs der Referenz; Exit 0.
- ST isoliert (SillyTavern 1.19.1, Mockprovider): `campaign_current` **70/70** (Reload, Swipe, Regenerate, Edit, gespeicherte Revisionen), `--mode travel271` **53/53**.
- Speicher-/Lade-/Revisionssuiten (`fold_integrity`, `action_persistence`, `campaign_current`, `continuity211_revisions`, `fix145_payment_persistence`, `bench_extract_revision`) mit den .286-Tests: 71/71; der moderne Korpus prüft je Fall gespeicherten JSON-Zustand gegen den Fold und die Eingaberevisionen der HUD-Quittungen.
- Keine OpenRouter-Läufe, keine Providerkosten.

## K6 · GPT-286-01: Rast trotz verhinderter Ankunft (nach dem GPT-Gegenreview, main §13.4)

**Bestätigt.** Ein Weg zu einem bekannten Ort der Siedlung, dessen erfasster Zugang ein aktives Hindernis sperrt, wird mit der Nachricht gewährt; der Go-Handler überlässt die Schwelle der Ankunftsprüfung (`world.js wayRefused`), sobald Zugänge zum Ziel erfasst sind. D1 buchte die Rast trotzdem sofort.
- Gegenprobe: Gildenhalle Ashbridge, Schlafsaal hinter verschlossener Tür, „*i go to the dormitory and sleep until morning*“.
- Am Stand `a29a6e04`: Weg gewährt, Schlaf `resolved`, 1355 Minuten und PULSE-Pause gebucht. Die Ankunft wurde verworfen (`passage`: „barred by locked dormitory door“), er blieb in der Halle. Ohne Ankunftsmeldung war das Ergebnis dasselbe.

**Korrektur:**
- Die Schwellenregel von `wayRefused` steht unverändert als `movement.js thresholdBar` (mit `openWay`); `wayRefused` ruft sie auf.
- D1 (`commands.js inTown`) zählt einen Weg nicht als Rast im selben Zug, wenn `thresholdBar` vom Ausgangspunkt dieses Wegs einen versperrten Zugang zum Ziel meldet. Die Rast wartet dann wie jeder Schritt nach einem Weg auf die Ankunft (`arrival pending`).
- Unverändert bleiben: offene Tür, offener Umweg, Rast ohne Weg, Zimmer-, `needs`-, `after`/`guide`-, PULSE- und Kampfgrenzen. Eine fehlende Ankunftsmeldung allein hält keinen Schlaf auf.

**Prüfung:**
- Neuer Test `GPT-286-01` in `r286_continuity`: Rot an `a29a6e04`, Grün jetzt. Er prüft offene Tür (eine Nacht), verschlossene Tür mit und ohne Ankunftsmeldung (keine Nacht, keine Pause, keine Zeit, er bleibt, Speicherrunde gleich), offenen Umweg (eine Nacht) und Schlaf ohne Weg (eine Nacht).
- 79 betroffene Testdateien (Schwellen, versperrte Wege, Unterkunft, Rast, .286): 1157/1157.
- `replay:check` 2.235 Fälle, 0 abweichend gegen die Referenz `851cb84a`; `replay:modern` 298 Fälle, 0 offen. Die herausgelöste Schwellenregel ist damit verhaltensgleich; die Referenz bleibt gültig, kein Rebase nötig.
- Keine Hoständerung, daher kein erneuter ST-Lauf. Version bleibt `4.3.0-c.6.6.286`.
