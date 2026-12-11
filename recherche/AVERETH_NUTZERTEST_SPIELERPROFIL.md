# Avereth – Nutzerorientierter LLM-Testspieler (Spielerprofil `user_v1`/`user_v2`/`user_v3`)

Stand: 11. Dezember 2026. Teil des Auftrags „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“ (§4). Das Profil liegt im Runner auf `experiment/287-architecture-simplification` unter `avereth-engine/tools/st_live/live/player_profiles/` (`user_v1.json`, `user_v2.json`, `user_v3.json`). Die vollständige Herleitung mit allen Kennzahlen, Zählregeln und Skripten liegt im Archiv unter [`testrun_10b/openrouter-20261211-nutzertest/profil/`](../testrun_10b/openrouter-20261211-nutzertest/profil/ANALYSE.md).

## 1. Zweck

Die bisherigen LLM-Testspieler schrieben deutlich länger und kombinierten mehr Handlungen als der persönliche Spieler. Das neue Profil soll so spielen, wie der Nutzer tatsächlich spielt, damit die Naturtests seine Spielbarkeit messen und nicht die Robustheit gegen künstlich lange Eingaben. Der bisherige Spieler bleibt als Belastungs- und Vergleichsspieler erhalten (Leitfäden ohne `profile`).

## 2. Datengrundlage

- 19 persönliche Usertests unter `testrun_10b/user-*` (User08, Build .205, bis User26, Build .286), 455 gezählte Eingaben ohne Charaktererstellung (dazu 4 aus einem verworfenen Zweig von User18, nicht gezählt).
- Bedienart aus den Eingabe-Metadaten (`extra.avereth_action_input`), in allen 19 Tests vorhanden; nur 7 Befehle (`#rest`, `#party disband`) bleiben „unbekannt“.
- Schriftliches Feedback der Tests (.205–.286; für .207 keines).
- Gewichtung: Länge, HUD-Anteil und Kategorienmix aus der HUD-Ära (User21–User26, ab .276); Formulierungen für Handel, Gasthaus, Einkauf und Gespräche aus den älteren Tests, weil sie in der HUD-Ära kaum vorkommen.

### Aufteilung Profil / Prüfung

| Pool | Tests | Eingaben / Prosa |
|---|---|---|---|
| Profil (Aufbau, Few-Shot-Quelle) | User08–User15, User17–User23, User25 | 399 / 237 (HUD-Ära 95 / 40) |
| Zurückgehalten (unabhängige Prüfung) | User24 (.283, voller HUD-Zyklus mit getippten Stadtwegen), User26 (.286, neuester Build, Rauchtest), User16 (.220, NPC-Gespräch, Schleichen, Befehlsfehler) | 56 / 27 (HUD-Ära 39 / 15) |

Alle Few-Shot-Beispiele stammen aus Profiltests.

## 3. Beobachtete Spielweise (Befunde aus den Originalen)

| Merkmal | Mensch (alle) | Mensch HUD-Ära | bisheriger LLM-Spieler (M3, gepoolt) |
|---|---|---|---|
| Prosa-Länge Median (p90) | 54,5 Zeichen (112) | 43 (93) | 139 (229) |
| Handlungen je Eingabe | 1,22 | 1,15 | 1,84 |
| Mehrfachhandlungen in Prosa | 28 % | 27 % | 67 % |
| Anteil HUD-Bedienung | 35 % | 60 % | 10 % |
| Sternchen für Handlungen | 90 % | 74 % | 0 % |
| Kleinschreibung am Anfang / kleines „i“ | 92 % / 98 % | 87 % / 98 % | 0 % / 0 % |
| Apostrophe je Nachricht | 0 | 0 | 0,96 |
| Rede in Anführungszeichen | 0,4 % | 0 % | 28 % |
| Kategorien Reise / Kampf / Gilde+Quest | 30 / 18 / 23 % | 30 / 19 / 28 % | 22 / 10 / 11 % |
| Info / Handel / Erkunden | 5 / 5 / 4 % | 4 / 2 / 4 % | 19 / 14 / 15 % |

Weitere Befunde:
- **Ritual:** Alle 19 Tests beginnen gleich: Stadt → Gilde → „hello my name is … and im here to register“ → Gebühr zahlen („*i pay the … and finish the registration*“) → Brett → HUD „Annehmen“ → Aufbruch.
- **Reisen:** Ab .276 laufen 36 von 40 Ortswechseln über HUD-Reiseknöpfe; die 4 getippten Reisen führten zu Orten ohne Knopf und scheiterten alle ganz oder teilweise. Kampf und Auftragsannahme liefen in allen Builds praktisch nur über Knöpfe.
- **Nebenhaken** lässt er meist ausdrücklich liegen („*i ignore it and continue onward to the dungeon*“); direkte Hilfsbitten und Gruppenangebote nimmt er an.
- **Ablehnungen und Fehler** (46 Fälle): umformuliert 12, neue Handlung 9, Testende 8, Wechsel zum HUD 5, aufgeteilt 4, aufgegeben 4, wörtlich wiederholt 3, Swipe 1. Läuft die Erzählung trotz „NOT ARRIVED“ weiter, folgt er der Erzählung. 8 von 19 Tests endeten direkt nach einem Orts- oder Reisefehler.
- **Edits:** Alle drei nachträglichen Edits kürzen eine Nachricht um einen zweiten Akt.

Deutungen (nicht direkt messbar) sind im Archivbericht getrennt markiert, etwa dass die Kürze teils gelerntes Engine-Verhalten ist („die engine ist überfordert mit zu vielen Inputs. ich schreibe sie einzeln nochmal“, .265).

## 4. Aufbau des Profils

Das Profil ist eine JSON-Datei mit `style`, `habits`, `setbacks`, `commands`, `examples` (20 neutralisierte Few-Shot-Beispiele mit Situation und Nachricht, „(no words)“ für reine Knopfbedienung), `targets` (Prüfgrößen, nicht im Prompt) und `maxChars` (220). Der Runner baut daraus den Systemprompt (`players.mjs` `profileSystemPrompt`); ein Leitfaden mit `"profile": "user_v2"` spielt mit dem Profil, ohne `profile` spielt der bisherige Spieler. Kein Fine-Tuning.

- **Stil:** schnell getippt, kurz, Kleinschreibung, keine Apostrophe, Handlungen in Sternchen, Rede ohne Anführungszeichen daneben, eine Sache pro Nachricht, erste Person Präsens, Orte so, wie er sie kennt (Art des Ortes, Name auf dem Auftragsschein, vom Erzähler Beschriebenes), nie ein ungesehener Name.
- **Gewohnheiten:** Ziel Gilde → Brett → Auftrag → Rückkehr; liest statt viel zu fragen; drückt vorhandene Bedienelemente, statt sie auszuschreiben, und schreibt nie, dass er einen Knopf drückt; feilscht nicht; verkauft Beute in einem Zug; ignoriert Nebenhaken; Kampf mit sinnvoller Zielwahl; `#assign` sofort; Rast bei Verletzung; spielt seine Figur, nicht den Test.
- **Rückschläge:** lesen, kürzer oder genauer neu sagen, aufteilen oder Bedienelement nutzen; selten wörtlich wiederholen; bei wiederholtem Scheitern aufgeben oder aufhören und sagen, warum.

### v1 → v2

`user_v2` entstand nach Phase 1 aus der Profiltreue der Phase-1-Läufe (`auswertung/fidelity_N1.json`): Die v1-Eingaben lagen im Median bei 72,5 Zeichen (Mensch 55, HUD-Ära 43,5), Bedienelemente wurden in 0,25 der Züge genutzt (Mensch HUD-Ära 0,62), und mehrfach wurde ein Knopfdruck getippt („*i press accept …*“). Geändert: 4 bis 10 Wörter statt 5 bis 15; Bedienelemente „meist“ statt „oft“ gedrückt; ein zweites JSON-Beispiel zeigt die Taste im Feld `hud`. Es gibt keine HUD-Quote. Stil, Gewohnheiten, Rückschläge und Beispiele sind sonst unverändert.

### v2 → v3

`user_v3` (Runner-Commit `cf466265`) entstand nach Welle A der Phase 2 (drei Langkampagnen W/R/M mit `user_v2`). Die Eingaben lagen im Median bei 68–80 Zeichen und 15–16 Wörtern (Mensch 55 / 11, HUD-Ära 43,5 / 9); Bedienelemente wurden in 0,35–0,41 der Züge genutzt, aber nur 5 von 74 Zügen mit Bedienelement kamen ohne Worte (Mensch: 65 von 81 HUD-Nachrichten der HUD-Ära ohne Worte). Geändert: „meist 3 bis 8 Wörter, ein kurzer Satz; mehr als 12 Wörter selten“; `maxChars` 160 statt 220; die Gewohnheit zur Bedienung sagt, dass er mit einem Knopf meist nichts tippt („the control says it all“) und nur ab und zu ein paar Worte an Anwesende dazuschreibt; drei weitere wortlose Beispiele (Reisefeld, Kampf mit Fähigkeit und Ziel, Abgabe) → 23 Beispiele. Wissensgrenze und Prüfung unverändert (`player_profile.test.js` prüft alle drei Profile).

## 5. Wissensgrenze

Der Spielerprompt enthält nur: den sichtbaren Chatverlauf, den sichtbaren Spielzustand und die HUD-Bedienelemente (vom Runner aus der echten Seite gelesen), öffentlich dargestellte Regeln (Startbildschirm, `#help`), eigene Erlebnisse dieser Kampagne und das abstrahierte Profil.

- Die Few-Shot-Beispiele sind neutralisiert: keine Gebühren, Preise, Ortsnamen, Auftragslösungen oder Gegnerorte; Platzhalter `<…>` stehen für das, was der Bildschirm zeigt („*i pay the <fee the clerk named> …*“).
- Keine Hinweise auf bekannte Schwächen der Engine, auf untersuchte Fehler oder auf andere Kampagnen.
- Prüfung: `tests/live_runner/player_profile.test.js` (Profilschema; Wissensgrenze: keine Geldbeträge in Ziffern oder Worten, keine Münzsorten der alten Tests, keine Orts-, Personen- oder Auftragsnamen der persönlichen Tests; der Prompt enthält keine Konventionen des Vergleichsspielers und keinen Testschwerpunkt des Leitfadens).
- In der Bewertung wird jede Eingabe auf Metawissen geprüft (Preis, Gebühr, Name, Ort oder Lösung vor dem ersten sichtbaren Auftreten). Ergebnis: 0 Fälle in 1378 bewerteten Eingaben (Phase 1: 179, Phase 2: 715, Phase 3: 484). Die 5 Einträge im Feld „meta“ der Phase-3-Bewertungen sind Wertnamen aus anderen Spielen (`#assign DEX`, `#assign mag`), kein Wissen über Avereth; solche Versuche kamen in 12 Läufen der Phasen 2 und 3 vor (17 Eingaben) und wurden richtig abgelehnt.

## 6. Echte HUD-Bedienung

Der Runner liest die Bedienelemente der echten Seite (`hud.mjs` `scanHud`) und führt die Schritte des Spielers als echte Browseraktionen aus (Klick, Auswahl, Häkchen, Feld). Freitext, der eine HUD-Aktion nur beschreibt, zählt nicht als HUD. Je Eingabe ist der Bedienweg (nur HUD, gemischt, Text) im Lauf verzeichnet. Runnerkorrekturen dieses Auftrags: HUD-13 (Bodenliste „✎ Take“), HUD-14 (Auswahlwert ohne Listeneintrag ist ein Blick).

## 7. Profiltreue

Gemessen mit `profil/scripts/fidelity.py` (dieselben Merkmale wie die Profilanalyse, ohne Charaktererstellung, ohne manuelle Annotation; Dateien `auswertung/fidelity_N1.json`, `fidelity_N2.json`, `fidelity_N3.json`, `fidelity_N4.json`, `FIDELITY_P3_LONG.json`, `FIDELITY_P3_ALL.json`). „Bedienzüge“ zählt die Züge, in denen der Runner ein echtes Bedienelement betätigt hat (`run.json` `turns[].via` = `hud` oder `mixed`); „davon ohne Worte“ ist der Anteil `hud` daran. Beim Menschen entspricht dem der Anteil der HUD-Nachrichten (HUD-Ära: 81 von 134 Eingaben, davon 65 ohne eigene Worte).

| Merkmal | Mensch gesamt | Mensch HUD-Ära | Hold-out HUD-Ära | alter Spieler (M3) | v1 (Phase 1, 151) | v2 (Welle A, 277) | v3 (Welle B, 178) | Welle C (N4, 109) | Phase 3 (N8, Langkampagnen, 219) | Phase 3 (alle 12 Läufe, 482) |
|---|---|---|---|---|---|---|---|---|---|---|
| Prosa-Median Zeichen | 55 | 43,5 | 38 | 139 | 72,5 | 76 | 81 | 87 | 75 | 72 |
| Prosa P90 Zeichen | 114 | 98 | 75 | 229 | 117 | 139 | 132 | 138 | 119 | 121 |
| Wörter (Median) | 11 | 9 | 9 | 26 | 15 | 16 | 16 | 18 | 16 | 15 |
| Sternchen-Anteil | 0,90 | 0,68 | 0,93 | 0,00 | 1,00 | 0,98 | 0,98 | 1,00 | 0,99 | 0,98 |
| beginnt klein | 0,92 | 0,88 | 0,87 | 0,00 | 1,00 | 1,00 | 0,99 | 1,00 | 1,00 | 1,00 |
| Apostroph weggelassen je Nachricht | 0,35 | 0,57 | 0,27 | 0,00 | 0,19 | 0,18 | 0,21 | 0,28 | 0,20 | 0,20 |
| Planerakte je Prosaeingabe | 0,94 | 0,55 | 0,93 | 1,30 | 1,14 | 1,03 | 1,00 | 1,16 | 1,12 | 1,09 |
| Bedienzüge (Anteil) | – | 0,60 | – | 0,10 | 0,26 | 0,35 | 0,38 | 0,29 | 0,35 | 0,35 |
| davon ohne Worte | – | 0,80 | – | – | 0,00 | 0,08 | 0,21 | 0,16 | 0,17 | 0,17 |

Ergebnis: Stil (Sternchen, Kleinschreibung, weggelassene Apostrophe, eine Handlung je Eingabe) liegt nahe am Menschen und weit weg vom alten Spieler. Die Bedienung nähert sich von v1 zu v3 an (wortlose Bedienung 0 → 0,08 → 0,21), bleibt aber unter der HUD-Ära. Die Länge folgt den Vorgaben nicht: trotz „3 bis 8 Wörter“ (v3) bleibt der Median bei 16 Wörtern, etwa das 1,8-Fache der HUD-Ära. Längere Eingaben enthalten eher mehr als weniger; der Testspieler ist damit eher strenger als der Mensch. v3 blieb für Welle C und Phase 3 unverändert, damit Profil- und Produktänderungen nicht vermischt werden. In Welle C (dieselbe Profilfassung v3, zwei Läufe, davon eine Langkampagne) fiel die Bedienung auf 0,29 (wortlos 0,16), die Länge stieg auf 18 Wörter: die Schwankung zwischen Läufen und Spielsituationen (lange Reise- und Gesprächsstrecken im Magierlauf) ist größer als der Unterschied zwischen v2 und v3. Eine HUD-Quote gibt es bewusst nicht. In Phase 3 (v3 unverändert, Produktstand N8) liegen die drei Langkampagnen bei 16 Wörtern und 75 Zeichen im Median, Bedienzüge 0,35, wortlos 0,17; je Lauf schwankt die Bedienung zwischen 0,23 (Magier) und 0,51 (Schurke). Damit bestätigt Phase 3 das Bild von Welle B und C: Stil nahe am Menschen, Länge etwa doppelt so lang wie in der HUD-Ära, Bedienung bei etwa der Hälfte der HUD-Ära.

## 8. Grenzen der Nachbildung

- Kleine HUD-Ära-Stichprobe (134 Eingaben, 55 Prosa, 6 Tests); Perzentile je Test sind instabil.
- Fast nur eine Klasse: 18 von 19 Tests spielen denselben Magier; für Krieger gibt es einen Kampfzug, für den Schurken keine menschlichen Daten. Die Klassenspielweise von Warrior und Rogue ist abgeleitet, nicht beobachtet.
- Handel in der HUD-Ära ist nur mit 2 Nachrichten belegt; wie er den Handels-Tab nutzen würde, ist unbekannt.
- Der Mensch testete meist den Kernablauf mit Ziel; lange freie Kampagnen von 80 Eingaben hat er nie gespielt. Das Profil muss dort über seine Beobachtungen hinaus selbst entscheiden.
- Annotation durch eine Person ohne Zweitcodierung.
- Das Sprachmodell des Spielers (dasselbe wie das des Spiels) folgt Längen- und Stilvorgaben nicht immer; Abweichungen werden als `profile_break` gezählt, nicht korrigiert.

## 9. Wiederverwendung

- Leitfaden mit `"profile": "user_v2"` (Beispiele: `nu_free_w`, `nu_free_r`, `nu_free_m` im Archiv unter `werkzeuge/guides/`).
- Neue Profile als weitere Datei in `player_profiles/`; das Schema prüft `loadPlayerProfile`.
- Profiltreue eines Laufs: `profil/scripts/fidelity.py` (Archiv) gegen die Pools `profil`, `profil_hud_era`, `holdout`, `holdout_hud_era`.
