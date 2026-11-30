# M2 – Build .272: Designsystem, gemeinsame Projektion, Aktionsbereich, Zugkarte, Hintergründe (Abnahme 30.11.2026)

Meilenstein M2 des [UI-Masterplans](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) umfasst die Etappen E2 bis E5. Grundlage sind die Entscheidungen D2, D5 und D6, die Festlegungen F3, F4, F6, F7 und F11 sowie die Klarstellung GPR4. Vorgänger: [M1, Build .271](../abnahme_271/M1_ABNAHME_271.md).

**Ergebnis:** Technisch abgenommen als Zwischenstand mit vollständiger Hostabnahme: alle 29 Modi und der Revisions-Smoke auf SillyTavern 1.19.1, dazu Node-Suite und beide Replay-Korpora. Im vollen Lauf fielen zwei Werkzeugfehler auf (die Farbprüfung von .207 in `trade_hud`, ein fester Port in `narrator_streaming`); beide sind korrigiert und nachgelaufen. Der adversariale Review vor dem Push fand in .272 Fehler, die erst im Endstand .275 behoben sind ([Gesamtabnahme §3](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push)). .272 ist ein technischer Rücksetzpunkt, keine Spielversion.

M2 ändert nur die Anzeige. Keine Regel, kein Event, kein Prompt und kein Modellaufruf ist neu. Der autoritative Zugpfad faltet den Chat weiterhin selbst.

## Commits (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`)

| Commit | Inhalt |
|---|---|
| [c0867b00](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c0867b00346ceca46fc4327285b417b39aef5cdf) | E2–E5: Designsystem, gemeinsame Projektion, Aktionsbereich, Zugkarte, Hintergründe; Version 4.3.0-c.6.6.272 |
| [d409daed](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d409daedbaacb04ea589db742e5c64285c092425) | nur Werkzeuge: Smokes `hub272` und `bg272`, `tools/ui_perf.mjs`, Bereiche über die Reiterzeile öffnen, zweite Sandbox mit eigenen Ports |
| [19b4e8f5](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/19b4e8f53369b1e724fc8a97add37333da855437) | Korrektur aus der Hostabnahme: deckende Flächen (Kontrast in hellen Themes), Kontrastprüfung nach D2 |

Produktstand .272 = 19b4e8f5. Diff gegenüber .271 (Produkt, Tests, Werkzeuge, einschließlich der Werkzeugcommits 6b9f9bdb und 8462d806): [diff_271_272.diff](diff_271_272.diff).

## Umgesetzt

**E2 – Designsystem und gemeinsame Projektion (D2, F4, GPR4).**
- Eine Projektion des gefalteten Chats speist alle Anzeigen: Aktionsbereich, Statusleiste, Bereiche, Zugkarten und Hintergrund (`src/ui/projection.js`). Sie ist ein Cache von `foldChat`, kein zweiter Zustandsspeicher.
- Revisionssicherheit (GPR4): Jeder Lesezugriff vergleicht einen Stempel jeder Nachricht (Text, Swipe, Flags, Record, Eventliste). Fortgesetzt wird nur ab einem Checkpoint, dessen ganzer Präfix unverändert und ohne einen einzigen Fehler gefaltet ist. Sonst wird von der ersten Nachricht an neu gefaltet. Ausgegebene Zustände sind Kopien.
- `foldChat(chat, end, start)` nimmt einen optionalen, bewiesenen Startpunkt. Ohne ihn ist die Faltung die bisherige.
- Ein Bronze/Gold-Designsystem auf warmem dunklem Grund für alle Avereth-Flächen (D2). Das gespeicherte HUD-Markup wird nur umgestaltet. Ältere HUDs sind gedimmt und als früherer Stand markiert, entfernt wird nichts (F4).
- Deckende Flächen (Masterplan §6.3): Schaltflächen 97 %, HUD, Systempanel, Kampf-HUD, Brett und Zugkarte 95–96 %. Weder ein Theme noch ein Hintergrundbild beeinträchtigen damit die Lesbarkeit.

**E3 – Aktionsbereich (F3, F11).**
- Eine Statusleiste und eine Reiterzeile: Wege & Ziele, Aufträge, Anwesende, Inventar, Party, Handel, Rasten, Charakter. Es ist höchstens ein Bereich offen, bedienbar mit Tastatur und Esc.
- Im Kampf sind Reise, Aufträge, Handel und Rast mit ihrem Grund gesperrt. Die Kampfsteuerung bleibt in der letzten Kampfnachricht (F3).
- Handelspartner erscheinen in fester Reihenfolge, Partymitglieder unter ihrer Szenenbezeichnung.

**E4 – Zugkarte „Was hat sich geändert?“ (D5, F6).**
- Unter den letzten zwölf Antworten, nur bei echter Änderung: Ort, unterbrochene Reise, Zeit, HP/MP/STA, XP, Stufe, Münzen, Gegenstände, Ausrüstung, Aufträge, Personen, Proben.
- Würfe und Ablehnungen stehen eingeklappt in den Details. Reine Anzeige aus dem Cache der Projektion.

**E5 – Hintergründe je Ort (D6, F7).**
- Das Szenenbild folgt dem bestätigten aktiven Zustand und kommt aus dem eigenen Hintergrundordner von SillyTavern. Reihenfolge: eigenes Bild genau dieses Orts, Dungeon nach Tor und Innerem, eigenes Bild eines umgebenden Orts, Gildenhalle, Gewerbe des Orts, Straße oder Wildnis, Art des Orts und Größe der Siedlung, Standardbild. Abend- und Nachtvarianten haben Vorrang.
- Die Chatsperre von SillyTavern hat Vorrang. Eine Handwahl gilt bis zum nächsten bestätigten Ortswechsel (D6). Eine fehlende Datei ändert nichts.
- Einstellungen: Schalter, eigene Liste, „Bild für diesen Ort“. Geschrieben werden nur die Erweiterungseinstellungen und nur auf ausdrückliche Aktion. Die Dateinamen stehen in der Abschlussdokumentation.

**Spielmechanisch relevante Punkte** (Masterplan §5.7): keine. Projektion, Zugkarte und Hintergrund lesen nur. Die gesperrten Reiter im Kampf sperren nur Bedienwege; der Freitext bleibt offen.

## Prüfung

| Prüfung | Ergebnis |
|---|---|
| Node-Suite | c0867b00: 3755/3755 · 19b4e8f5: 3754/3755. Der eine rote Fall ist UI-1 Fall 45 und zeitabhängig: Die beiden Lesungen unterscheiden sich nur in `ms` von `extract.applied` (1 statt 0). Korrigiert in afb36c39, nur Test, siehe [M5](../abnahme_275/M5_ABNAHME_275.md) |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert (2235 Fälle; die 1408 akzeptierten Abweichungen gegenüber dem Baseline-Build .126 unverändert) |
| Modernes Replay (298 Fälle) | 0 geändert (298 Fälle), kein bekannter Fehlerfall verändert |
| UI-Tests M2 (`tests/ui/e2_design`, `projection`, `e4_turncard`, `e5_background`) | 25/25, dazu die 28 UI-1-Fälle aus M1 |
| Hostabnahme ST 1.19.1, alle Modi (einschließlich `hub272`, `bg272`, `travel271`) | alle 29 Modi und der Revisions-Smoke bestanden, bis auf die fünf veralteten Prüfungen (A); zwei Modi nach Werkzeugkorrektur nachgelaufen (Tabelle) |

**Hostabnahme im Einzelnen** (ST 1.19.1, isolierte Sandbox, Mockprovider):

| Modus | Ergebnis | Bemerkung |
|---|---|---|
| standard | 393/398 | die fünf veralteten Prüfungen (A) |
| failsoft | 399/404 | die fünf veralteten Prüfungen (A) |
| base | 26/26 |  |
| host_contract | 46/46 |  |
| party217 | 66/66 |  |
| extractor261 | 28/28 |  |
| host_cost | 28/28 |  |
| prompt_prefix | 28/28 |  |
| board_reference | 50/50 |  |
| user07_camp | 32/32 |  |
| user07_world | 78/78 |  |
| user07_board_hud | 125/125 |  |
| journey208 | 75/75 |  |
| board_slot | 57/57 |  |
| trade_hud | 41/42 → 42/42 | voller Lauf: Farbprüfung von .207 rot; Nachlauf mit der D2-Kontrastprüfung (230aa24a): 42/42, 10,59:1 |
| scene221 | 33/33 |  |
| action_finance | 36/36 |  |
| action_saves | 60/60 |  |
| action_review | 46/46 |  |
| action_host | 32/32 |  |
| action_context | 91/92 | eine der fünf veralteten Prüfungen (A): npc172_arrivalCard |
| narrator_streaming | 0/0 → 59/59 | voller Lauf: fester Mock-Port im Smoke (Werkzeugfehler); Nachlauf mit 99ad99b1 und 8deac0ba: 59/59 |
| native_world | 31/31 |  |
| user05 | 75/75 |  |
| user05_review | 113/113 |  |
| action_hud | 68/68 |  |
| travel271 | 52/52 |  |
| hub272 | 46/46 |  |
| bg272 | 50/50 |  |
| Revisions-Smoke (eigene Instanz) | bestanden | letzte Prüfungen des Laufs: wrenAcceptanceReloadPersonalKnowledge, wrenRestoredAcceptance, wrenacceptFollowStartsFromConfirmedChoice, wrenacceptplanMemory, wrenacceptnarratorMemory, wrenacceptExtractorAuthority |

(A) Die fünf veralteten Prüfungen aus npc169/npc172 (Fassung der Ankunftskarten vor .267) scheitern auf jedem Build gleich, auch auf .270; siehe [E0](../abnahme_271/E0_ST_1191.md).

**Kontrast Rot/Grün (19b4e8f5).** Der Standardlauf auf 1.19.1 schlug zuerst in `ui161_boardContrast` fehl. Die Flächen waren zu 55–85 % deckend, im hellen Theme schien die weiße Nachricht durch: Schaltflächentext etwa 2,7:1, HUD etwa 3,4:1, unter WCAG AA 4,5:1. Die Prüfung folgt jetzt D2, also einem Design in jedem Theme. Gemessen wird der WCAG-Kontrast des Texts gegen jede Farbstufe der Schaltfläche über dem Nachrichtenton des Themes, in Ruhe und beim Überfahren, dazu eine sichtbare Änderung beim Überfahren. Die Fokusprüfung ist unverändert.
- Rot: das CSS von 8462d806 im hellen Theme (ui161 51/52).
- Grün: 19b4e8f5 (ui161 52/52).

**Kontrast der Mengenfelder (`trade_hud`, Werkzeugcommit [230aa24a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/230aa24a629635ca757c2c90aa97db0a9deb86ed)).** Der volle Lauf meldete `tradeHud_quantityContrast` rot (41/42). Die Prüfung verlangte die genauen Farben von .207 (weiße Ziffern auf #171717). Seit .272 tragen die Felder das eine Bronze/Gold-Design (D2): Schrift #ece4d4 auf rgba(12,10,8,.85). Die Anforderung hinter der Prüfung ist lesbare Ziffern. Der erste Entwurf von .207 hatte 1,38:1, die Farben von .207 erreichten 17,93:1. Gemessen wird jetzt der WCAG-Kontrast der Ziffern gegen das Feld, über Weiß und über Schwarz gelegt, also über den ungünstigsten Untergrund eines durchscheinenden Felds. Verlangt sind mindestens 7:1 (AAA, strenger als die 4,5:1 von ui161). Den Messwert schreibt die Prüfung in `trade-hud.json`.
- Grün: das gebaute M2-Design, 42/42, 10,59:1 über Weiß und 15,78:1 über Schwarz.
- Rot: ein helles Feld unter der hellen Schrift, 41/42, 1,15:1 und 1,72:1.

Beide Proben liefen in SillyTavern auf der freien isolierten 1.19.0-Sandbox; die Prüflogik ist zwischen 1.19.0 und 1.19.1 identisch (E0). Nach dem vollen Lauf ergab der Nachlauf von `trade_hud` mit 230aa24a auf ST 1.19.1 42/42, mit denselben Messwerten.

**`narrator_streaming` (Werkzeugcommit [99ad99b1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/99ad99b1818ecd7f4637fd743d020f722a9edf67)).** Im vollen Lauf brach der Smoke beim ersten Schritt ab (0/0, „Mock route required“). Er verlangte die Chat-Completion-Adresse `http://127.0.0.1:5001/v1`. Die M2-Abnahme lief aber auf einer zweiten Sandbox mit eigenen Ports, und deren Mock lauscht auf 5002; seit d409daed setzt `run_c.mjs` SillyTavern auf diesen Port. Das ist ein Werkzeugfehler. Der Smoke vergleicht jetzt mit der Adresse, die `run_c.mjs` setzt; auf der Standardsandbox ändert sich nichts. Kein anderer Smoke von `run_c.mjs` nennt einen festen Port. Dabei zeigte sich ein zweiter fester Port: `restorePage` öffnete fest `http://127.0.0.1:8123/`. Auf einer anderen Sandbox lud der Smoke damit für seine Fehlerfälle das SillyTavern der Standardsandbox (dort lief zu der Zeit die M4-Abnahme) und brach an der Mock-Adresse ab. Korrigiert in [8deac0ba](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8deac0bace1f1c31b6e714cdf37595b9ca7d0e37). Der gleichzeitig laufende M4-Modus `user07_board_hud` bestand trotzdem vollständig (125/125, 0 Seitenfehler). Nachlauf mit beiden Korrekturen auf ST 1.19.1: 59/59.

**Kosten der Projektion** (`tools/ui_perf.mjs`, Node 22.23.5; Millisekunden auf dem Prüfrechner, Faltaufrufe und gefaltete Nachrichten je Vorgang):

| Chat | Nachrichten | volle Faltung | erstes Lesen | Lesen aus dem Cache | ein weiterer Zug | Swipe der letzten Antwort | Änderung mittendrin |
|---|---|---|---|---|---|---|---|
| kurz (s02) | 15 | 4,5 ms | 8,8 ms · 2 Aufrufe | 0,1 ms · 0 | 1,8 ms · 4 Nachrichten | 0,8 ms · 2 | 1,4 ms · 15 (Änderung an Nachricht 8) |
| User20-Originale | 53 | 4,9 ms | 9,3 ms · 2 Aufrufe | 0,1 ms · 0 | 2,7 ms · 4 Nachrichten | 1,6 ms · 2 | 4,8 ms · 53 (Änderung an Nachricht 28) |
| längster Korpus-Chat (heron-250) | 127 | 12,7 ms | 13,1 ms · 2 Aufrufe | 0,1 ms · 0 | 4,8 ms · 4 Nachrichten | 2,5 ms · 2 | 14,2 ms · 127 (Änderung an Nachricht 68) |

Eine Änderung mittendrin trifft den Präfix jedes Checkpoints dahinter, deshalb wird von vorn gefaltet; ein Swipe oder ein weiterer Zug setzt am letzten Checkpoint fort. Nach jedem Zug und nach jeder Änderung mittendrin ist der Zustand gleich dem einer vollen Faltung. Die Zugkarten aller zwölf Antworten kosten beim ersten Zeichnen 9–46 ms, danach 0,2–0,5 ms. Im Host belegt `hub272`, dass eine weitere Antwort die Faltung fortsetzt, ohne vollständig neu zu falten, und dass der Kopfzustand einer vollen Faltung entspricht.

**Screenshots** (künstliche einfarbige Testbilder, Mockkampagne): [Stadt mit „Wege & Ziele“, 1180 px](shots/hub272_town_travel_1180.jpg) · [dasselbe, 760 px](shots/hub272_town_travel_760.jpg) · [Kampf: gesperrte Reiter](shots/hub272_fight_1180.jpg) · [Inventar](shots/hub272_inventory_1180.jpg) · [Gildenhalle am Abend](shots/bg272_hall_evening_1180.jpg) · [Dungeontor](shots/bg272_dungeon_gate_1180.jpg) · [Handelsleiste schmal](shots/trade-cart-narrow.jpg)

## Bekannt und offen

- Hintergründe erscheinen nur, wenn der Spieler passende Dateien in seinem SillyTavern-Hintergrundordner hat. Ohne Dateien bleibt der Hintergrund von SillyTavern unverändert.
- Die fünf veralteten npc169/npc172-Prüfungen (siehe [E0](../abnahme_271/E0_ST_1191.md)) scheitern wie vor M2.
- Persönlicher Spieltest und Produktfreigabe stehen aus.
