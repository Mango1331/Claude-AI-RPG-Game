# Avereth UI E0–E10 – Paket für den unabhängigen GPT-Gesamtreview (Builds .271–.275, 30.11.2026)

Dieses Paket führt durch die Umsetzung des [UI-Masterplans](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) (E0–E10, Meilensteine M1–M5). Es nennt, was zu lesen ist, wo die Diffs liegen, was beschlossen war, welche Tests und Werkzeuge sich geändert haben und warum, was der adversariale Review gefunden hat und was offen ist. Bewertet werden soll der Endstand .275; die Zwischenstände .271–.274 sind technische Rücksetzpunkte.

## 1. Stand

| | |
|---|---|
| Endstand .275 | Branch `experiment/211-openrouter-helper-single-runner`, Produktcommit [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a) (vollständig abgenommen), Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) (danach nur zwei Tests), Version 4.3.0-c.6.6.275 (Manifest, Paket, Engine, Revision des Erzählervertrags) |
| Freigegebene Spielversion | weiterhin .270 · [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) |
| SillyTavern-Testbasis | 1.19.1 (`82b64a4`), gleichwertig 1.19.0 · [E0](abnahme_271/E0_ST_1191.md) |
| Abnahme | technisch, mit Mockprovider in isolierten Sandboxen; kein kostenpflichtiger Providerrequest, keine natürliche Modellserie, keine Installation im persönlichen Profil |
| Nicht im Umfang | E11 (F10), G1 Planner-Einordnung, die R3a-Narrationsprobe mit echtem Modell |

## 2. Leseweg

1. Entscheidungsgrundlage: [Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) §4–§6 (Regeln für Bedienwege, Projektion, Etappen) und §8–§9 (Abnahme, Geheimhaltung); [Entscheidungen F1–F12 und GPR1–GPR5](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md); [Aktionskatalog](AVERETH_UI3_AKTIONSKATALOG.md); [UI-1-Entscheidungen UI-R1–UI-R6](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md).
2. Ergebnis: [Gesamtabnahme und Installation](AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md): Abnahmeumfang je Stand (§2), Review (§3), Endabnahme (§4), offene Punkte (§9).
3. Meilensteine in Reihenfolge: [E0](abnahme_271/E0_ST_1191.md) → [M1](abnahme_271/M1_ABNAHME_271.md) → [M2](abnahme_272/M2_ABNAHME_272.md) → [M3](abnahme_273/M3_ABNAHME_273.md) → [M4](abnahme_274/M4_ABNAHME_274.md) → [M5](abnahme_275/M5_ABNAHME_275.md).
4. Code, nach Gewicht:
   - Autorität der typisierten Züge: `src/action_input.js` (`SELECTION_TYPES`, `validateActionSelection`, `reconcileHudPlan`), `src/v4/runtime.js` (Rückübernahme host-geführter Typen), `src/v4/native_actions.js` (Systemaktionen nach F2), `src/v4/commands.js` (Handler, `AFTER_TRAVEL_TYPES`).
   - Anzeige aus der Projektion: `src/ui/projection.js` (GPR4), `src/ui/model/*.js` (reine Modelle), `src/ui/view/*.js` (HTML), `src/action_composer.js` und `src/ui/view/hub.js` (Bedienung), `index.js` (Host-Ereignisse, Sperren).
   - Geheimhaltung: `src/ui/model/turn_changes.js` (Zugkarte), `src/host.js` `playerFacingLines` (Systempanel), `src/ui/model/people.js` (Personenkarten), `src/ui/model/dungeon_map.js`.

## 3. Diffs

| Stand | Diff |
|---|---|
| .270 → .271 (M1) | [diff_270_271.diff](abnahme_271/diff_270_271.diff) |
| .271 → .272 (M2) | [diff_271_272.diff](abnahme_272/diff_271_272.diff) |
| .272 → .273 (M3) | [diff_272_273.diff](abnahme_273/diff_272_273.diff) |
| .273 → .274 (M4) | [diff_273_274.diff](abnahme_274/diff_273_274.diff) |
| .274 → .275 Endstand (M5, mit Reviewkorrekturen, bis Branch-Kopf 588de253) | [diff_274_275.diff](abnahme_275/diff_274_275.diff) |
| nur die Reviewkorrekturen (8deac0ba → Branch-Kopf 588de253) | [diff_review_fixes.diff](abnahme_275/diff_review_fixes.diff) |

Die Diffs umfassen `avereth-engine/` (Produkt, Tests, Werkzeuge). Selbst erzeugen: `git diff 5ae062b9 588de253 -- avereth-engine` für alles seit .270.

## 4. Umgesetzte Entscheidungen und wo sie geprüft sind

| Entscheidung | Inhalt (kurz) | Wo |
|---|---|---|
| D1–D11 | Layout A, ein Designsystem, typisierte Reise, `#go`, Zugkarte, Hintergründe, D9 Fallen, Teilstrecken, kombinierter Rückweg | M1, M2 |
| F1 | kombinierter Rückweg ohne PULSE-Fenster (Beobachtung im Spieltest) | M1 |
| F2 | Systemaktionen der reinen Verwaltung; Kanon §9 | M3, Review A3/K2 |
| F3 | im Kampf nur die Kampfsteuerung; Reiter mit Grund gesperrt | M2, Review H6 |
| F4 | ältere HUDs gedimmt, nichts entfernt | M2 |
| F5 | typisierte Züge starten als „Text ist nur Rollenspiel“; gemischter Modus je Auswahl | M3, M4, Review H7 |
| F6 | Zugkarte nur bei Änderung | M2 |
| F7 | Hintergründe mit manuellem Vorrang | M2 |
| F8 | schematische Dungeonkarte nur mit Bekanntem | M4 |
| F9 | Personenkarten nur mit Spielerwissen | M5, Review G3 |
| F10 | E11 nicht im Auftrag | – |
| F11, F12 | Reiterzeile und Bereiche; Lernen als Zug | M2, M4 |
| GPR1 | keine verborgene Gefahr wird vor der Bestätigung sichtbar | M1, Review G1/G2/K1 |
| GPR2 | ein mechanischer Halt beendet die Nachricht | M1 |
| GPR3 | nichts Verborgenes in Bereichen und Karten | M2–M5, Review T1/T2 |
| GPR4 | Projektion als revisionssicherer Cache von `foldChat` | M2, Review P1/P2/K12 |
| GPR5 | jede Systemaktion vorab auf einer Kopie | M3 |

## 5. Prüffragen für den Review

1. Bucht jeder typisierte Zug genau, was der geplante Befehl bucht? (Gleichheitsproben in `tests/ui/e6_*`, `e7_*`, `e8_*`, `ui1_travel`.) Gibt es einen Bedienweg, der eine Regel umgeht?
2. Kann der Planner im gemischten Modus über eine typisierte Auswahl hinaus entscheiden (Ziel, Art, Bedingungen; `reconcileHudPlan`, `hostGuided`)? Ist die Duplikatregel zu eng oder zu weit?
3. Wird irgendwo Verborgenes sichtbar, bevor die Antwort es bestätigt (Zugkarte, Systempanel, Bereiche, Personenkarten, Karte, Hintergrund)? Methode des Masterplans §9: verborgenen Zustand ändern, die Anzeige muss gleich bleiben.
4. Ist die Projektion nach Swipe, Bearbeitung, Löschen (auch am Ende), Chatwechsel und Neuladen gleich einer vollen Faltung? Ist ihr Speicher begrenzt?
5. Sind Systemaktionen (F2) wirklich nur reine Verwaltung? Gibt es Fälle, in denen die Welt hätte reagieren müssen (Händler, Hüter, Gegner)?
6. Halten die Sperren (Kampf, beginnender Kampf, Erzählung läuft, Speichern, defekter Fold, offener Hinweis) jede Aktion an, bevor etwas geschrieben wird, ohne legitime Wege (Freitext, Slash-Befehle) zu blockieren?
7. Bleiben .270-Chats gültig, und bleiben mit .271–.275 weitergespielte Chats in .270 gültig?
8. Prüfen die neuen Tests, was ihr Name verspricht? Sind sie vor der Korrektur rot?

## 6. Test- und Werkzeugänderungen mit Begründung

Keine Prüfung wurde abgeschwächt oder nur an ein neues Ergebnis angepasst. Geändert wurden:

| Änderung | Begründung | Beleg |
|---|---|---|
| UI-1 Fall 45 vergleicht die Events zweier Extraktionen ohne die benannten Diagnosefelder (`normalizeEvent`) | Die gemessene Dauer `ms` unterschied sich unter Last (0 gegen 1 ms); dieselbe Normalisierung wie die Replay-Prüfung A1 | [M5](abnahme_275/M5_ABNAHME_275.md), 25/25 Wiederholungen |
| `trade_hud`: WCAG-Kontrast ≥ 7:1 statt der genauen Farben von .207 | D2 verlangt ein Designsystem; die Anforderung hinter der alten Prüfung ist Lesbarkeit | [M2](abnahme_272/M2_ABNAHME_272.md), rot/grün |
| `ui161`: WCAG-Kontrast in jedem Theme statt einer Deckkraft | D2; der alte Fehler (Durchscheinen im hellen Theme) ist rot | M2 |
| `narrator_streaming`: Ports der eigenen Sandbox | fester Port 5001/8123 traf eine andere Sandbox | M2 |
| Host-Smokes: fehlende Bedienelemente sind eigene Fehlprüfungen | vorher fielen die Prüfungen dahinter still weg | Review T5 |
| `ops273`, `travel271`: nach einem Swipe warten, bis seine Generierung läuft | unter Last kehrte `idle()` in der Speicherphase vor dem Swipe zurück; reproduziert 1 von 4 bei Last 10–12, mit der Wartestelle 0 von 4 | Commit `d398bba3` |
| `run_c.mjs`: Abbruch, wenn das eigene SillyTavern nicht startet | vorher wurde jedes SillyTavern auf dem Port gesteuert und gespeichert (Schutz eines fremden oder persönlichen Profils) | Review T7 |
| `hub272` `turnCardFollowsWorld`: die Karte muss während des Abgleichs „läuft“ zeigen und danach nicht mehr | die erste Fassung bestand auch ohne Karte | Review K13 |
| neue Testfälle und der neue Test `e3_hub` | Abdeckung der Korrekturen und der Lücken aus dem Review, jeweils rot vor der Korrektur | §3 der Gesamtabnahme |

## 7. Reviewbefunde

Der adversariale Review vor dem Push (fünf Dimensionen, 35 Befunde) und der Review der Korrekturen (24 Punkte) stehen mit Bestätigung, Korrektur und Nachweis in der [Gesamtabnahme §3](AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push). Widerlegt oder bewusst nicht übernommen sind dort ebenfalls aufgeführt, jeweils mit Grund.

## 8. Bekannte offene Punkte

Siehe [Gesamtabnahme §9](AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#9-bekannt-und-offen).

## 9. Selbst nachprüfen

Im Ordner `avereth-engine` des Endstands:
- `npm test` (Node-Suite), `npm run replay:check` (historisches Korpus), `npm run replay:modern` (modernes Korpus).
- Host-Smokes in einer isolierten Sandbox: `node tools/st_live/isolated.mjs --mode <modus>` (Modi siehe `tools/st_live/isolated.mjs`, Pinning in [E0](abnahme_271/E0_ST_1191.md)). Die Sandbox legt ein eigenes SillyTavern mit Mockprovider an; das persönliche Profil wird nicht berührt.
