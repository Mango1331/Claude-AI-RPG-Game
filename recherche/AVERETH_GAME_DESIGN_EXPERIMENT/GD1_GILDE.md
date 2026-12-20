# GD1 · Unabhängige Nachprüfung Gilde

Zusatz zur [Linse Gilde](linsen/gilde.md) und zu den zwölf PP-Kennungen in [gd1_results.json](linsen/gd1_results.json). A0 .326 `0f4fcb4c`, Originalproben .324 unverändert. **Vier bestätigt, sechs eingeschränkt, zwei in ihrer Pauschalaussage widerlegt.** Die Wörter „immer“, „nie“ und „dominant“ machen einen wesentlichen Unterschied für die Auswahl der Prototypen.

## Was kostet ein voller Vertrag wirklich?

In Alderwatch mit Seed 7, Mage L1, 30 Gold nach Registrierung, drei getrennte Entscheidungen vom **selben** gelesenen Brett, natürliche PULSE-Würfe. Die Spalte Eingaben beginnt mit der Annahme und endet mit der Abgabe. Als vierte Kontrolle ein historischer Rogue ab [U37, Fortsetzung](../../testrun_10b/user-20261218-221805-315/continuation-01/) einschließlich M202 im Fold. Danach handelt ein Skript auf .326. Diese Fortsetzung ist kein weiterer persönlicher Spieltest.

| Wahl | Weg einschließlich Feldarbeit | Eingaben | Gold netto | Quest-XP | Level |
|---|---:|---:|---:|---:|---|
| 3 Rationen im General Store kaufen | 30 min | 5 | 42 | 225 | 1 → 2 |
| River Slime lebend zur Gilde bringen | 110 min | 8 | 45 | 135 | 1 → 2 |
| Falsches Signal am Low Press entfernen | 50 min | 5 | 55 | 150 | 1 → 2 |
| Proven in Ashbridge, 12 Rationen | 30 min | 5 | 368 | 2.535 bei Testfaktor 1,5 | 15 → 17 |

Beim ersten Fang rollt die Engine 98, 81, 81 und 45 gegen 62,5 %. Jeder Versuch kostet zehn Minuten. Die Gilde zahlt erst bei der Rückkehr. Beim Signal bleibt der Würfelzähler auf null. Die Beschaffung ist in F der schnellste Levelwechsel dieser drei Wege, bringt aber weniger absolutes Gold. In E ist der **Zugang** der Engpass. In Ashbridge führen erst drei Rasten bis zum Morgen und drei Brettlesungen zum Auftrag, 3.973 Minuten vor Annahme. Der Laden hat 25 Einheiten zu einem Gold. Der Held kauft zwölf, fällt von 862 auf 850 G und geht mit 1.230 G. Der Grundbetrag von 1.690 XP ergibt bei U37 den gespeicherten Wert 2.535. Die hypothetische Entwicklung bei 1,0 lässt sich aus dieser Kampagne nicht rückrechnen.

Die vier Wege benutzen `playHud` über `prepareGenerationAsync`, die echten Reise-, Kauf- und Gildenhandler und für Feldarbeit den vom Zustand gelieferten `#field`-Befehl. Die Brettfamilien stammen aus dem Produkt. Keine Warengutschrift im Prüfskript, kein erzwungenes Angebot. Prüfung je Ende mit `whole` einschließlich Chat-, Zustands-, Geld- und JSON-Neufaltung sowie verweigerter zweiter Abgabe. Mock-Antworten für Narration und Extraktion, darunter zwei offene PULSE-Fenster während der beiden Einkaufswege. Keine Browserklicks oder menschlichen Spaßurteile gemessen. Der Novice-Harness kennt zusätzliche Orte, beide Läden sind im Zustand gemeldet.

## Prüfurteile

| ID | Urteil | Gegenbeleg bzw. Bestätigung |
|---|---|---|
| PP1 | Eingeschränkt | Alle fünf verschiedenen Aushänge gehen per HUD gleichzeitig in den Bestand. Aufgeben am Schalter mittels `abandonContract` kostet 0 G, fünf Annahmefakten bleiben. Aber `activeConflict` sperrt eine zweite Jagd auf dieselbe Identität und auch konkurrierende Ebenenaufträge. Die Wahl der Reihenfolge und der Wege bleibt. |
| PP2 | Bestätigt für veröffentlichte Zielstufen | Exakt **796** neue Aushänge, kein T1 und keine zweite Vollstufe. `composite` ist vorhanden, Gewicht 0. Ein Vollziel kann mehrere Erfüllungswege haben, etwa Proviant aus Eigenbestand oder Kauf und verschiedene Kampfenden bei TARGET. |
| PP3 | Bestätigt als hoher Ertrag je tatsächlicher Gelegenheit | Siehe Einkaufsketten. 71/796 neue Aushänge sind Beschaffung. Im 30-Tage-Fenster P1 reicht die lokale Zahl von 0 bis 9. P2s drei erzwungene Wiederholungen belegen keine jederzeit verfügbare Schleife. |
| PP4 | Eingeschränkt | Der Dreistädtepool aus P6 bestätigt je 400 G und 2.250 XP für Proven-Wegöffnung, Unterbrechen, Geleit und Rettung gegenüber durchschnittlich 381,82 G und 1.550,61 Quest-XP aus 33 Jagden. In derselben Auswahl bringt Fang nur 291 G und 1.404 XP. Bei streng gepaarten Fang- und Jagdkandidaten aller acht Hallen ist Fang bei Gold in F nur 34/112-mal höher, in E 0/10-mal. Jagdmengen, Weg, Kampf-XP und Beute gehören zur Aufwandsschätzung. Die L15-Untergrenze gilt nur bei eigener E-Gebietsgefahr, siehe `quests/core.js::workLevel` und `g1_work_reward.test.js`. |
| PP5 | Bestätigt für den einzelnen Wurf | `field_action.js::fieldEvents` verwendet AGI bzw. WIL gegen 3. Der d100 ist ganzzahlig, angezeigt 90,91 % bei 30 heißt 90 gewinnende Zahlen. Leben, Anwesenheit und Gewahrsam sind Voraussetzungen. DRIVE hat einen Stichtag und mögliche Rückkehr, siehe `field.js::dutyEvents`. Die 525 G und 2.700 XP in [U36 M91–102](../../testrun_10b/user-20261218-083104-311/REVIEW.md) gelten für .311, keine heutige Preistabelle. [Archivgrenze](../../testrun_10b/user-20261218-083104-311/MANIFEST.md) enthält keine Rohaufnahme. |
| PP6 | Eingeschränkt | `progression.js::questXp` hat keinen Rangabstand. P3 setzt den Vertragsstatus direkt und spielt keine Ebene. Old Crown erneuert laut `establishEvents` nach 4.320 Minuten, auch auf Etage 2. In einem 120-Tage-Intervall höchstens 41 berührte Instanzen, selbst mit günstig versetzten Grenzen. **53 echte Räumungen derselben Ebene sind damit ausgeschlossen.** CLEAR und TARGET binden dieselbe Ebene. Dominanz und L87/L56 als Spielfolge unbewiesen. |
| PP7 | Eingeschränkt | 0 Angebote an 240 Veteran-Hallentagen, 600–800 G im synthetischen Test ab L30, aber **26–29 existiert**. Die 782 Einträge für Atlas-Typ wild enden bei 25. Drei feste Populationen darüber sind storm griffin, reed bulwark und bell wraith. Die alten Aussagen zu D+ und zur letzten E-Strecke trennen. |
| PP8 | Widerlegt als bloße Kopie | U37-Fold M178 zeigt L15/E und 4/5, Aufstieg gesperrt. M200 zeigt 5/5, Aufstieg möglich. M201 bucht Proven und schaltet neues Brett frei. Kein zusätzlicher Prüfungsauftrag. Der [Labormedian](../AVERETH_ADVENTURE_SIMULATION_LAB/07_ABENTEUER.md) gilt für dessen Strategien. |
| PP9 | Bestätigt als lokales Muster | Thornheart Proven 8 Titel unter 50 Aushängen, davon 41 Jagden. Ashbridge Novice 30/50 verschiedene Titel. `planBoard::diverse` fällt bei engem Pool auf weitere Angebote derselben Familie zurück. Auf 30/30 Tagen in Thornheart Proven hängen mehr als zwei einer Familie. Derselbe Titel ist noch kein Beweis identischer Beute, Route oder Ziele. |
| PP10 | Eingeschränkt | 622/796 ohne Fenster und ohne Endtermin, die übrigen 174 mit Fenstern in vier Familien. Kein direkter Goldabzug durch Aufgabe bzw. Scheitern. Annahme entfernt die Listung, Fristen können verstreichen, verlorene Ware oder Zeit wird nicht ersetzt. |
| PP11 | Eingeschränkt | Keine allgemeine Folgeauftragsfamilie. Doch `guild.js::completeContract` bucht Abschlussfakt und Bericht, `quests/blocks.js::TARGET` erkennt neben Tod auch eigene Flucht des Gegners im Kampf und Ergebung an den Spieler. Der Text „defeated“ benennt die Wege nicht einzeln. Der entfernte Signalgeber bleibt unwirksam. [Q07/Q08](../AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md) schützen solche Zustände und plausible Orte. |
| PP12 | Widerlegt als einheitliche Kampfzahl ohne Anreiz | 13 Vorlagen mit **2–5 Begegnungsplätzen** je Dungeon, drei mehrstöckige Anlagen einschließlich Mossback und Howling Cleft. Bellwater Crypt und Frozen Fold haben je zwei Plätze. Platz ist keine Pflichtkampfzahl. Ein erster Boss hat 100 % Sonderwurf auf Ausrüstung, ein erster Wächter 100 % Sonderwurf mit 65 % Ausrüstungsanteil. Kein Extrabonus nur fürs Durchlaufen ohne Rückkehr. [Kanon §7](../../02_DESIGN_KANON.md) und `living.js::gateState` berücksichtigen Konkurrenz, Siegel und Rückwege. |

## Zusätzliche Kontrollen und Reproduktion

P1 auf .326 exakt nachgebildet. Der Vergleich prüft jede neu gepostete Zeile und jeden Leerstand gegen `p1_boards.json`. Es sind **acht**, keine neun Hallen. 30 Tage × 8 × 3 Ränge = 720 Planungen. Wie beim Original wurde ein früherer Abbruch vorgegeben und die Tageszeit direkt gesetzt. Damit misst man Titel und Angebot, keine Abenteuertage oder persönlichen Besuchsfrequenzen.

P9 prüfte nur gleichen Artnamen. Mit gleichem Jagdgebiet, Körperanker und Levelband bleiben für die Gegenidee Fang oder Vertreibung 102/222 Novice- und 18/93 Proven-Jagdkandidaten anstelle von 111 und 26. Für PP4 werden alle passenden Fangvarianten mit ihrer jeweiligen Jagd gepaart, daher können mehrere Vergleiche je Jagd entstehen. Die Gewichte des Bretts sind keine Wahrscheinlichkeiten dieser Poolzählung. Der damalige Vergleich „×1,39“ nutzte eine hypothetische Einzeljagd ohne Wegprämie.

Für GD2 lohnt sich eine offen bezifferte Wahl zwischen kurzer lokaler Beschaffung und freiwilliger Feldarbeit. Der Lohn muss schon bei Veröffentlichung feststehen, der Falke am Weg oder ein späterer PULSE-Halt darf ihn nicht rückwirkend erhöhen. Die [Questarchitektur §3–6](../AVERETH_QUESTFORSCHUNG/09_FACHPLAN_QUESTARCHITEKTUR.md) bietet Familien und kombinierbare Bausteine dafür. Ein Pflichtlimit folgt aus keinem dieser Befunde.

Im Verzeichnis `avereth-engine` des Fortsetzungsbranches. Der zweite Aufruf benötigt den ursprünglichen U37-Chat im lokalen main-Arbeitsbaum, dessen Wurzel hier über `MAIN` übergeben wird. Nur Zusammenfassungen werden ausgegeben.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/verify/gilde/board.mjs
node tools/gd/verify/gilde/wege.mjs "$MAIN"
```

[Quellen und Messdateien board.json, wege.json](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/verify/gilde)
