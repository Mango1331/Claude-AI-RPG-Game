# Übergabe des gesicherten Zwischenstands

**Zuerst lesen:** [Forschungsbericht](../../../../recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md), [Archivübersicht](../../README.md), [Vergleichsplan](../VERGLEICHSPLAN.md), [Kostenabgleich](../schlussabrechnung.json).

## Verbindliche Stände

| Rolle | Branch bzw. Herkunft | SHA |
|---|---|---|
| A0 · Produktvergleich | `experiment/211-openrouter-helper-single-runner` | `851f6278268222d7be73aa454c069f900884486c` |
| A1 · Ausgangspunkt K | historische SHA des Kontrollbranches | `b304f65135f09e7747810c76310e4570aa976042` |
| K0 · technisch abgenommen | `experiment/287-codex-ab-control-optimisation` | `2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75` |
| B3 · historisches Experiment | `experiment/287-codex-step-bound-world-effects` | `e4215721b0c457828044623c79dde3a5bed3a8cc` |
| Bericht und frühere Kampagnen vor der Sicherung | `main` | `8d8850478c3bac90ea9d35d492e18706099b96d8` |

Die Commitfolge von A1 bis K0 und alle Produktpfade stehen im [Umfangsprotokoll](../../technik/integration/scope.json). Der Anfangsbericht, die verlustfreien Originale, die Zwischenstände der Rot-/Grün-Prüfungen und die abschließenden Einzelprüfungen liegen im Repository. Jeder Produktcommit ist ein Vorfahr des veröffentlichten K0. Ein eigener Folge-Kandidat wurde nicht begonnen.

## Erreichter Umfang und Unterbrechung

Vier Starts liefen parallel in **vier verschiedenen** Seedpaaren. A0 begann auf 24041 und 24046, K0 auf 24042 und 24049. Die vier zugehörigen Läufe des jeweils anderen Arms wurden auf ausdrücklichen Sicherungswunsch nicht begonnen. Die Modellkonten wurden in der laufenden Anfragegrenze gesperrt. Drei bereits zugelassene Anfragen wurden regulär zu Ende abgerechnet. Danach wurden vier weitere Aufrufe lokal vor dem Versand abgewiesen. Zum Abschluss gab es keine offene Reservierung. Ein gestoppter Planner oder Extractor ist in diesen vier Enden ein experimenteller Abbruch.

Bei A0 endeten beide Verläufe vor der nächsten Testspielerentscheidung. K0/24042 endete beim Planner, K0/24049 nach der Erzählung vor einer erfolgreichen Extraktion. Der letzte Text im zweiten K0-Lauf kann folglich noch nicht als Weltänderung gelten. Gesamtkosten: 0,046089806 USD bei 100 Providerantworten; der offizielle Zuwachs des Schlüssels stimmt überein. Alle vier Läufe haben Chat, Originalantworten, Turnprotokoll, Eventexport und vollständiges Save-Readback. Beim Sperren wurde der noch laufende Shell-Starter ergänzt. Bash las beim Ausstieg einen versetzten Rest der Datei und schrieb den Wrapperstatus 127. Der Node-Runner hatte seine Originaldateien und den erfolgreichen letzten Speichercheck schon geschrieben. Der gleichzeitige Fehler des äußeren Starters ist in allen vier `runner.log` dokumentiert. Die Startlogik prüft eine Sperre jetzt vor dem jeweiligen Aufruf aus der Paarschleife. [Sperrzeitpunkt](halt.json) · [Paarstarterprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/abschluss/pairs.log.xz)

## Fortsetzung ohne neue Providerkosten

1. SHA und Dokumentation vom Remote abrufen. Zur technischen Reproduktion K0 und A0 in getrennten Worktrees öffnen. Der reguläre Produktbranch und B3 dienen als feste Referenzen.
2. Im Archivordner `sha256sum -c MANIFEST.sha256` ausführen. Die Einzelmanifeste enthalten pro Kampagne zusätzlich den Hash vor Kompression und die unveränderlichen Produkt-/Runnerreferenzen. Die Offlinedaten in `technik/` beschreiben Eingabe, Ursprung, Varianten und die verwendeten Pfade. XZ-Archive lassen sich mit `xz -dc` lesen. Alte natürliche Ausgangsdaten liegen im benachbarten Ordner `openrouter-20261207-codex-ab-architektur/`. Fachreproduktionen verwenden teils einen eigenen archivierten Chatpräfix statt des gesamten Originals.
3. Zuerst die einzeln begründeten verbleibenden Befunde lesen. Dazu gehören die im indirekten Altbeleg nicht materialisierte Leiche, mechanische Ansprechbarkeit bewusstloser Nichtkämpfer, Grenzen der sprachlichen Suchzielbindung und sichere Nichtbuchung bei unklarer Gegenstandsquelle oder Geldhöhe. Neue Fehler auf dem gespeicherten Zustand mit denselben physischen Antworten reproduzieren. Fehlt nach einem geänderten Gate die nötige Antwort, die Lücke ausdrücklich ausweisen.
4. Zum erneuten Nachweis der vollständigen technischen Abnahme in `avereth-engine` mit Node 24 `npm run test:release` ausführen. Die isolierte Standardkampagne läuft über `npm run smoke:st:isolated` mit eigener markierter Sandbox. Die jetzigen Nachweise sind bereits archiviert. Screenshots, gezielte Mode-Ergänzungen, Fixture-Generatoren und Fold-Vergleiche befinden sich unter `technik/host/`. Das persönliche ST-Profil war an keiner Stelle beteiligt.

## Noch offener natürlicher Vergleich

Für die unterbrochene Studie liegen 29 gesendete Eingaben auf vier Präfixen vor. Es gibt kein vollständiges Seedpaar und daher keinen belastbaren Vergleich gleich langer A/K-Ausschnitte. Protokollierte Termine, lokale Datumswerte und absolute Arbeitsverzeichnisse in alten Nachweisen gehören zum damaligen Lauf. Die neutralen Bewertungen und technischen Rohdaten sind getrennt abgelegt.

Weitere bezahlte Arbeit setzt einen neuen ausdrücklichen Auftrag voraus. In diesem Auftrag bleiben Kostenwächter und Kampagnen gesperrt. Falls der Vergleich fortgeführt wird, zuerst mit dem Nutzer klären, ob die begonnenen Geschichten auf ihren gespeicherten Zuständen fortzusetzen sind oder ein separat ausgewiesener neuer Vergleich starten soll. Ein abgeschnittener Lauf darf nicht nachträglich als ununterbrochene 80-Eingaben-Kampagne erscheinen. Für jede Fortsetzung frische Versuchsnamen, ein eigenes Ledger und eine neue offizielle Abrechnungsbasis verwenden. Das Budget dieses Abschlusses darf nicht automatisch neu eröffnet werden. Die offenen Partner lauten K0/24041, A0/24042, K0/24046 und A0/24049. Die gemeinsamen Rollen, Seeds, Weltdaten, Variante, Render-Preset, Modellroute, Personae und Spielerlängen sind in den [Kampagnenmanifesten](../../kampagnen/) und im [Plan](../VERGLEICHSPLAN.md) festgehalten. Bei einem geänderten Produktstand eine neue SHA und Kandidatenkennung vergeben.
