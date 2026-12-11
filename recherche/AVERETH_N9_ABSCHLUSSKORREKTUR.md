# Avereth – Gezielter Abschlusskorrekturpatch N9 vor dem persönlichen Usertest

Stand 11.12.2026. Auftrag: „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“. Grundlage: [Nutzertest §17](AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md#17-gpt-gegenreview-und-nachfolgende-nutzerentscheidungen-e1e6-11122026) (GPT-Urteil, GPT-NU-01–06, E1–E6), [Änderungsindex](AVERETH_NUTZERTEST_AENDERUNGSINDEX.md), [D1–D7](AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md). Register: ENT-435–442, WELT-31, WELT-32, KAMPF-23, QUEST-15.

**Empfohlener Produktstand: `62ab7868` auf `experiment/287-architecture-simplification`** (N9 = N8 `b7dc9559` + N9-01–N9-04 + Replay-Abnahme). Letzte Produktänderung `670d8bfb`. Keine Produktübernahme, keine Versionsanhebung (Engine bleibt `4.3.0-c.6.6.287`), keine Installation im persönlichen SillyTavern-Profil. Keine OpenRouter- oder Featherless-Aufrufe, kein kostenpflichtiger Test. Als Nächstes folgt ein unabhängiger GPT-Gegenreview; danach entscheidet der Nutzer.

## 1. Commits

| Commit | Inhalt |
|---|---|
| `8a34bd0b` | N9-01 RETURN-01 |
| `71251a0c` | N9-02 HUD-Annäherung beim ersten Kampfbeginn |
| `52a13458` | N9-03 Wiederverwendung bekannter Orte |
| `b6b7e053` | N9-02 UI-Prüfung: Werkzeugkorrektur der HUD-Matrix (kein Produktpfad) |
| `670d8bfb` | N9-04 Bergungsaufträge auf neuen Brettern pausiert |
| `62ab7868` | Replay-Abnahme (Batch 19, Modern 7 Fälle) |

Produktdateien (6): `src/v4/arrival.js`, `src/v4/living.js`, `src/combat.js`, `src/v4/place_book.js`, `src/v4/guild.js`, `content/rules.json`. Werkzeuge: `tools/st_live/hud_matrix_cases.mjs`, `tools/st_live/hud_matrix_smoke.mjs`. Tests: vier neue Testdateien, zwei neue Nutzertest-Fixtures (P3-R-43002-N8-T1, P3-W-43001-N8), `tests/helpers.js` (`offeringRecover`), 14 bestehende Bergungstestdateien (nur Inhaltsschalter, Prüfungen unverändert), Replay-Annahmelisten.

## 2. Korrekturen

### N9-01 RETURN-01 (WELT-31, GPT-NU-02)

- **Original:** P3-R-43002-N8-T1 #37–#41. Die gesehene, nicht bekämpfte Glimmer Queen war nach Rückzug und Rückkehr erzählt anwesend, mechanisch aber nicht da; der Angriff #40 war unmöglich.
- **Ursache:** `living.js` `witnessedOccupants` stellt einen Zurückgelassenen nur mit `left.standing` wieder in die Szene. Seit der Übernahme aus K3 schrieb niemand dieses Feld (`arrival.js`, `living.js` returnStone).
- **Lösung:** Der Abschied schreibt für eine Kreatur `left.standing: true`, bei einer Sichtung von woanders (`sight_at`) nicht. Identität, Lebenspunkte und Zustand bleiben. Keine Wiederbelebung, keine Kopie. Tote, Geflohene, Entfernte und Kreaturen an einem anderen Ort bleiben außen vor.
- **Tests:** `tests/replay/nutzertest_n9_return.test.js`, 5 Tests (auf N8 4 rot, jetzt 5 grün):
  - #35 schreibt `standing`;
  - #37: die Königin ist da, dieselbe Kennung, keine Kopie;
  - #40 mit dem Ziel QUEEN: Angriff gebucht, Reichweitenablehnung statt „TARGET NEEDED“;
  - Schutzfälle: ohne `standing` oder mit `standing: false` keine Rückkehr; Tote, Geflohene und Kreaturen an einem anderen Raum kommen nicht zurück.

### N9-02 HUD-Annäherung vor einem aktiven Kampf (KAMPF-23, nur dieser Teil)

- **Original:** P3-W-43001-N8 #79. „Näher gehen → Heavy Slash“ auf den Wolf: Der Schritt fiel weg, gemeldet wurde „no movement was declared“.
- **Ursache:** Der Wolf hatte die Initiative und wich zuerst zurück. Damit hatte die Probe der Eröffnung schon Einträge, und die Eröffnung wurde zur ersten Runde des echten Kampfes. In dieser Runde ist `state.encounter` noch nicht gesetzt, und `combat.js` approachInstead verwarf deshalb den gewählten Schritt.
- **Lösung:** Die Prüfung fragt nach dem aufgelösten Kampf (`ctx.enc`, nicht die Probe `trial`) statt nach dem Zustand. Die Kampfregeln bleiben unverändert:
  - nur der ausdrücklich gewählte Schritt;
  - der Angriff nur in Reichweite, sonst „attack_not_made“ ohne Kosten;
  - keine ungewählte Bewegung;
  - Reichweite, Deckung, Ressourcen und Initiative unverändert.
- **Tests:** `tests/replay/nutzertest_n9_approach.test.js`, 3 Tests (auf N8 2 rot, jetzt 3 grün):
  - #79: der Schritt MEDIUM → SHORT wird gemacht, der Angriff als nicht ausgeführt gemeldet, der Wolf handelt in seiner Reihenfolge;
  - dieselbe Lage als HUD- und als Freitextfall nach der Regel der HUD-Matrix, beide Wege gleich;
  - Schutzfall: ohne gewählten Schritt keine Bewegung; der Angriff außer Reichweite wird im HUD vor dem Senden abgelehnt, im Freitext mit „no movement was declared“.
  - HUD-Matrix (58 Fälle) unverändert grün.
- **Realer HUD-Pfad, isolierter Browser:** Sandbox `/tmp/avereth-st-sandbox`, Mock-Anbieter. Die Prüfung deckte einen Werkzeugfehler auf: Seit HUD-01 stellt der Composer „Näher gehen“ vor einen Angriff selbst an die erste Stelle, und der zusätzliche „⇄ Tauschen“-Schritt der Matrix drehte die Reihenfolge zurück. Damit schlugen alle Annäherungsfälle im Browser fehl, auch die regulären (gegengeprüft mit warrior-pre-MEDIUM-aware und rogue-pre-SHORT-aware). Der Schritt wurde entfernt (`b6b7e053`); das Produkt ist davon nicht betroffen. Danach waren 13 von 13 HUD-Annäherungsfällen grün, darunter der Nutzerfall #79 mit „opened:move:not-made“. Gesamte Matrix in der Endabnahme: §4.

### N9-03 Wiederverwendung bekannter Orte (WELT-32)

- **Nachanalyse der Ortsdrift-Belege:** Die meisten Fehlschläge waren echte Erstbesuche. Echte Wiederverwendungsfehler mit mechanischer Folge:
  - **N4-M-42009 #4:** Die Antwort schrieb die eigene Anzeigeform der Engine „Adventurers' Guild hall, Alderwatch“ und legte eine zweite Gildenhalle an.
  - **N4-M-42009 #10:** Am Ort „Coldford mill yard, a half-hour east of Alderwatch“ nannte die Antwort „Coldford mill yard“ und versetzte ihn in einen neuen Ort im Ort.
- **Lösung (`place_book.js` resolvePlaceRef), zwei Regeln:**
  - Der Teil vor dem Komma ist der Name eines bekannten Ortes und der Rest ist genau dessen Siedlung: dann ist es dieser Ort.
  - Ein neuer Name ist der Teil vor dem Komma eines bekannten Ortsnamens, auch des eigenen Standorts: dann ist es dieser Ort.
  - Beide Regeln verlangen einen eigenen Namen (zwei bedeutungstragende Wörter oder ein langes) und Eindeutigkeit.
  - Keine neue Geografie- oder Namensarchitektur, N7 unverändert. Neue Orte entstehen weiter aus der Erzählung.
- **Tests:** `tests/replay/nutzertest_n9_places.test.js`, 4 Tests:
  - #4: keine zweite Halle, der übrige Ort der Antwort entsteht weiter;
  - #10: kein Ort im Ort;
  - Schutzfälle bleiben neue Orte: Wahrzeichen („the eel carts behind …“), generischer Kopf („the yard, Alderwatch“), andere Siedlung, „…, a half-hour east of Alderwatch“, „… drying shed“;
  - „Mill Ford“ unter „the grassy banks of the Mill Ford“ bleibt eine eigene Siedlung (N1-GX-41001-T2 #7).
- **Bewusst offen:** die Elternwahl erzählter Orte, beides harmlos bzw. Mikrogeografie:
  - P3-M-43003-N8 #25: der Steinbruchweg wurde ein Stadtort;
  - N4-M-42009 #15: die Heilerhütte hängt unter dem Mühlhof.
- Die Quote 11/20 wurde nicht neu gemessen (kein Naturtest beauftragt).
- **Kettenreplay N4-M-42009 #4–#16:** Ab #5 weicht der Verlauf ab, weil die aufgezeichneten Planerantworten die Kennung der nicht mehr entstehenden Doppelhalle nennen. Das ist ein Replay-Artefakt; die Einzelzüge belegen die Korrektur.

### N9-04 Bergungsaufträge vorübergehend pausiert (ENT-442, QUEST-15)

- **Umsetzung:**
  - Ein Schalter `content/rules.json` `guild.board.variable.families.recover.paused: true`.
  - `guild.js` `offeredFamilies` liest ihn an allen Erzeugungsstellen: im Brettprofil (`boardProfile`), im Brettprompt (Regeln und Form nur für reach, kein Wort von Bergung) und bei der Prüfung beim Buchen (`variableListingWhy` mit dem Profil).
  - Eine Bergungsantwort gibt ihren Platz der Ersatzjagd derselben Antwort.
  - Ohne aktive Familie wäre der Platz eine Jagd.
  - Rückgängig: `paused` entfernen.
- **Unverändert:**
  - Produktcode, Mechanik und Tests bleiben. Die 14 bestehenden Bergungstestdateien (83 Tests) bieten die Bergung über `tests/helpers.js` `offeringRecover` ausdrücklich an; ihre Prüfungen sind unverändert.
  - Bestehende gelistete oder angenommene Bergungsaufträge behalten ihre Regeln. Keine Migration, keine Löschung.
  - Loot, Gegenstände, Truhen, Handel und andere Auftragsarten sind nicht berührt (keine Änderung außerhalb des Brettgenerators; die übrige Release-Suite ist grün).
  - D4, E2 und E6 bleiben die Grundlage einer Wiederaufnahme. Keine Änderung an Gegenstandsbindung, GIVE-DESK oder Kauf von Questgegenständen.
- **Tests:** `tests/v4/n9_recover_paused.test.js`, 3 Tests (auf N8 alle rot, jetzt grün):
  - Produktinhalt: nur reach in Profil, Prompt und Form; mit Bergung angeboten wieder der bisherige Prompt;
  - Brettantwort mit Bergung: Ersatzjagd, kein RECOVER auf dem neuen Brett, ein Brettaufruf; reach wird weiter gelistet;
  - Bergung vor der Pause gelistet: bleibt, wird nach Einschalten der Pause mit unverändertem Ziel angenommen; das nächste Brett mit einer anderen Bergung enthält keine neue.

## 3. Replay-Abweichungen

- **Batch** (Referenz `b7e4dc9a`, 2235 Fälle):
  - 277 abweichend: 258 bisher angenommen, 19 neu.
  - Alle 19 haben die Ursache N9-01-RETURN und wurden je Ereignis geprüft (39 Ereignisse). Einzige Abweichung ist `left.standing: true` an zurückgelassenen Kreaturen; `at`, `minute`, `turn`, `leg` und alle übrigen Ausgaben sind gleich.
  - Mit Fingerabdruck angenommen: b17-mage #102/#106/#174, b17-rogue #91/#92, b17-warrior #226/#238, b18-rogue #84/#212/#308/#390, b18-warrior #114/#202/#220/#386, b19-warrior #22/#26/#108/#240.
- **Modern** (298 Fälle): 7 neu offen, alle per Audit gegen N8 geprüft und mit genauem Eintrag angenommen.
  - martin-251#16: nur `left.standing` an den Gänsen der alten Brücke (N9-01).
  - heron-250#115 und sage-248 #97/#99/#101/#105/#109: Ausgabe und Welt gegen N8 byte-gleich, nur der Brettprompt geändert (N9-04).
- N9-02 und N9-03 ändern keinen Korpusfall.

## 4. Technische Abnahme (einmal auf `62ab7868`)

Alle Läufe in einem sauberen Arbeitsbaum auf `62ab7868`, Browser nur in der isolierten Sandbox `/tmp/avereth-st-sandbox` mit Mock-Anbieter.

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (core, ui, replay, host; Batch- und Modern-Vergleich) | 4662/4662 bestanden. Batch 2235 Fälle: 277 abweichend, alle 277 mit genauem Fingerabdruck angenommen, 0 offen. Modern 298 Fälle: 0 offen (218 per Promptregel, 29 mit genauem Eintrag) |
| `npm run test:tools` | 274/274 |
| `npm run smoke:st:isolated` (campaign_current) | 72/72 |
| HUD-Matrix im Browser (`--mode hud_matrix`, alle 58 Fälle und die zwei N9-Fälle) | 97/98. Alle 60 Fälle und `waysAgree` grün; offen ist nur `swipeNotPlannedAgain` (§5) |

Gezielte Nachweise vor der Abnahme:
- vier neue Testdateien, je rot auf N8 und grün auf N9;
- 83 bestehende Bergungstests grün;
- 412 Kampf- und Annäherungstests grün;
- 72 Ortstests grün.

## 5. Bekannte verbleibende Fehler

Bewusst zurückgestellt (ENT-441), dokumentiert, keine Voraussetzung für den persönlichen Usertest:

| Bereich | Einträge |
|---|---|
| Finanzleser / COND-01 | E1, ENT-435, HANDEL-12 |
| Zahlungsformulierungen und Kartenverfall | HANDEL-17, GPT-NU-06 |
| WAGE-01 und OFFER-PAID | HANDEL-16, GPT-NU-05 |
| Stückwaren | E4, ENT-438, HANDEL-13 |
| Anzahlungen | HANDEL-15 |
| Ausrüstungslistenpreise | E5, ENT-439, HANDEL-14 |
| Bindung aufgehobener Auftragsgegenstände | QUEST-18, GPT-NU-03 |
| GIVE-DESK | E2, ENT-436, QUEST-16 |
| Kauf von Questgegenständen | E6, ENT-440, QUEST-17 |
| kleine Besitzdubletten | – |
| rein erzählerische Kampfmeldungen | Rest von KAMPF-23: „wrench free“, „killed none“ |
| Kampfbalance | E3, ENT-437, unverändert |
| Schleichen und Überfall | KAMPF-22 |
| HUD-Grundregeln | UI-30 |
| Spielerprofil v4, Runneroptimierungen | GPT-NU-01 |

Dazu aus N9:

- Elternwahl erzählter Orte, siehe N9-03.
- Neu sichtbarer Befund der HUD-Matrix: Die Swipe-Gegenprobe des Matrixmodus war seit HUD-01 nicht gelaufen, weil ihr Fall am Werkzeugfehler scheiterte. Jetzt läuft sie und meldet nach dem Swipe der Antwort auf eine HUD-Szenenschrittaktion nur einen Erzähleraufruf, keinen Extraktoraufruf. Zustand und Aufzeichnung bleiben gleich, die Rückkehr zum ersten Swipe ebenso.
- Der Standard-Smoke prüft das Lesen auch der geswipten Antwort (`extractPerReply`) und ist grün.
- Die Ursache im langen Lauf ist nicht weiter untersucht (außerhalb des N9-Umfangs); Kandidat für einen eigenen Befund der Prüfkette.
- **Einordnung:** Derselbe Fall mit derselben Gegenprobe als Einzellauf ist auf N8 (mit der Werkzeugkorrektur) und auf `62ab7868` grün (Erzähler und Extraktor nach dem Swipe, Zustand gleich). Der Fehlschlag tritt nur nach vielen Fällen in einem langen Lauf auf. Das ist ein Zeitverhalten der Prüfkette, keine N9-Regression.

## 6. Empfehlung

`62ab7868` als Kandidat für den unabhängigen GPT-Gegenreview und danach für die Nutzerentscheidung über einen persönlichen Usertest. Das ist keine Produkt- oder Beta-Abnahme (ENT-434), keine Übernahme in einen regulären Stand und keine Installation durch Claude.
