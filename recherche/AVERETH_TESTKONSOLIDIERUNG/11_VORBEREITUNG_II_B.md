# .298 · Technische Vorbereitung der Naturkampagnen

16.12.2026 · [Q07 und Q08](../AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md) · [Durchführungsvorschlag und Budget](12_PILOTPLAN_II_B.md) · [Prüfergebnisse](vorbereitung_298.json)

## Ausgangslage und Änderungen

Vor Beginn über Git ermittelt. Auf A0 lag [Queststand .297 mit II-A](10_PHASE_II_A.md), einschließlich [I-B](09_PHASE_I_B.md). Der Testbranch war bereits integriert.

| Branch | Ausgangsstand |
|---|---|
| `experiment/211-openrouter-helper-single-runner` | `d65ae3c3c8e7a3999c6f3940003e2405cd3af5f6` |
| `main` | `afbd91ae663292d37605bc42e2e58e1a1c48f7a8` |
| `experiment/test-modernisierung` | `3bfbed87eb2ac71c24ed8d6c1aa5a1b576b5a430` |
| `experiment/quest-architecture` | `11075d985eff97238528fed7477e8bc4307485e7` |

Produkt [8ba56b4e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8ba56b4e24ab7095078bf4de33fb77971d7f7ec6), Testspieler und Recorder [27306973](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/27306973085be1f9b57a9da3bdc573a1e7b90ef3). Der [Abschlusscommit 6a32b6ca](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a32b6ca84411155c0ee287c559ead4650489c2f) ergänzt ausschließlich [Bedienanleitung und gesperrte Vorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a32b6ca/avereth-engine/docs/KAMPAGNEN.md).

## Was jetzt geprüft wird

| Bereich | Ergebnis |
|---|---|
| Verträge | Engine `4.3.0-c.6.6.298`, Narrator weiterhin .295, `plan-c1.0-atlas`, `interp-4.6`, `extract-6.3-atlas`, `delta-2.3-atlas`, `forge-1.0` und lokales `board-engine-1`. Der Recorder prüft jetzt auch Interpreter und Runner. Er liest Dateien für SHA-256 als Bytes, damit unterschiedliche Binärdaten verschieden bleiben. |
| Zugang | Echte Desktop-Bühne in isoliertem ST mit eigenem Chat und lokaler Schnittstelle. Schlüssel nur im freigegebenen Elternprozess. `preflight` prüft ohne Schlüssel Rollen, Spieler, Seed, Stadt und Obergrenzen. Der ältere Einzelrunner hat andere Regeln. |
| Budget | Für alle acht Rollen vorab Reserven festlegen. Jede Anfrage inklusive Hilfs- und Reparaturaufrufen muss in die gemeinsame Restbilanz passen. Für Live-Anfragen zählt die erkannte Rolle. Das Tokenlimit allein reicht nie. Bei unbekannter Rolle, fehlender Kostenangabe, abweichender Modellkennung oder widersprüchlichem Verbrauch anhalten. Die offene Reservierung enthält auch die Bestätigungen vorangegangener Aufrufe des Schritts. Die Wiederaufnahme prüft kumulierte Grenzen. |
| Spieler | Sichtbare Seite, Dialoge, Bücher und Aktionseditor. Bevorzugt UI für mechanische Handlungen, Freitext für Gespräche und eigene Ideen. Die erste abgelehnte Eingabe bleibt dokumentiert. Bei erkennbarer Ablehnung und aktiven Schaltern ist der nächste Schritt auf Bedienung oder Beenden beschränkt. Keine erfundene Zielauswahl. Der Spieler muss das passende Element selbst erkennen. |
| Stopps | Geänderte Revision, unbestätigter Save, unbekannter Bildschirm, falsche Rolle, fehlende Antwort und Budgetgrenze verhindern blindes Weiterspielen. Ein fehlgeschlagener Extractor hinterlässt einen unvollständigen Lauf. Dreimal derselbe unveränderte Klick bzw. dieselbe Zweierschleife stoppt den Naturspieler. Das ist kein allgemeiner Nachweis gegen längere Schleifen. |
| Aufnahme | `avereth-stage-2` mit Schrittdauer, Aufrufdauer, Modellantwort, Verbrauch, Preis, gegebenenfalls Generations-ID und Provider, gebuchten Ereignissen, Ersetzung ab der bearbeiteten Nachricht, Revision, Speichernachweis und Endzustand. Die Auswertung nennt UI, Text, tatsächliche Inputs, Rollen, Questwechsel und Auffälligkeiten mit Schrittnummer. Auch zurückgewiesene Deltas prüfen, da die Engine dabei korrekt eingegriffen haben kann. |
| Reproduktion | `verify` rekonstruiert Verlauf und Abrechnung. `engine` prüft die Ereignisse und den Zustand je Schritt. `replay` bedient ST in neuer Instanz mit aufgezeichneten Antworten und prüft zusätzlich Anfragen, Reihenfolge, UI und gespeicherte Revision. Die ursprünglichen Zeitmessungen werden übernommen. Ältere Arbeitsaufnahmen brauchen ihren ursprünglichen Runner. Hashes schützen gegen unbeabsichtigte Änderungen, sind keine Signatur. |

## Eigene Offline-Abnahme

Node 24.22.1, Chromium 156.0.8078.79, SillyTavern 1.19.1 in der isolierten Testumgebung. Die CLI-Vorlage stand auf `approved: false`. Kein Anbieteraufruf. Die gemessenen Antwortzeiten und Tokenwerte dienen nur der Werkzeugprüfung.

| Lauf | Ergebnis | Dauer |
|---|---:|---:|
| Questfamilien und Feldarbeit | 41/41 | 1,16 s |
| Quick auf Produktcommit | 209/209, 22 Dateien | 11,89 s |
| Testspieler gezielt einschließlich UI-Wechsel, Reserven und Audit | 12/12 | 5,06 s |
| Tools einschließlich dieser Runner-Tests | 285/285, 47 Dateien | 65,50 s |
| `npm test` auf 27306973 | **4.972/4.972**, 580 Dateien | 334,60 s |

Keine ausgelassenen oder abgebrochenen Fälle in den drei Profilen. Läufe überlappen sich. Tools, Gesamtlauf und Browser teilten zeitweise denselben Rechner. Keine Geschwindigkeitsbewertung gegenüber .297.

### Zwei neue Aufnahmen mit lokalen Antworten

- **Geleit** · Das echte Brett der vorbereiteten aktuellen Kampagne in Alderwatch, Seed 25, bot den Hufschmied an. Fünf UI-Entscheidungen, zwei gebuchte Eingaben, 16,06 s Schrittdauer. Auswahl, Annahme, erneutes Öffnen des Buchs und Mitnehmen. Geprüft sind dieselbe Person, aktive Quest und tatsächliche Mitreisebereitschaft. Im Aufbau fehlten zunächst die ST-Daten der ersten Antwortvariante. Der Test erzeugt sie vor dem ersten Speichern. Der Speichervergleich blieb streng. Der anschließende Reiseweg und die Bezahlung gehören zur fachlichen Suite und zur natürlichen Abnahme.
- **Kampf** · Frischer Mage-Start mit Klassen- und Fähigkeitswahl, natürlicher Eingabe zum Betreten eines Baus, Auswahl von Flame Lance und Barkscorpion A, Bestätigung im Editor. Zehn Entscheidungen mit neun UI-Aktionen und einer Texteingabe, vier gebuchte Eingaben, zwei Antworten, 55,00 s Schrittdauer. Die Prüfung kontrollierte das gewählte Ziel, dessen HP und die tatsächlich verbrauchten 16 MP.

Beide Aufnahmen ergaben bei `engine` und in einer neuen ST-Instanz bei `replay` denselben Endzustand wie beim Aufzeichnen. Die gespeicherten Revisionen stimmten ebenfalls überein. Sieben manipulierte Kopien der Kampfaufnahme wurden abgewiesen. Geändert wurden jeweils Ende, Schrittzeit, Antwortzeit, Modellantwort, Eingabeindizes, Runner-Prüfsumme oder Speichernachweis.

Die Pilotvorlage bestand die lokale Vorprüfung. Die Budgetprüfung akzeptierte alle 20 simulierten Anfragen der beiden Aufnahmen. Höchster geschätzter Bedarf einschließlich Ausgabelimit und Nachrichtenaufschlag bei Spieler 10.999, Planner 58.487, Narrator 57.200 und Extractor 47.272. Das sind Werte der konservativen Versandprüfung. Längere Kampagnen können sie übersteigen.

## Grenzen der technischen Abnahme

Die tatsächliche Bezahlung, die gemeldete Modellkennung, Verfügbarkeit, Preisfilter, JSON-Unterstützung und die Anbieterabrechnung sind unbestätigt. Der bisherige Einzelrunner bindet einen Provider und eine Reasoning-Stufe. Der neue Bühnenspieler übernimmt diese Einstellungen nicht automatisch. Vor dem ersten bezahlten Schritt die erlaubte Route klären. Keine bezahlten Requests, keine persönliche Installation, keine natürliche Spielbewertung.

Die beiden gezielten ST-Proben decken die geänderten Wege ab. Die übrigen technischen Bedienproben wurden nicht vollständig neu aufgenommen. Der Gesamtlauf prüfte das aktuelle Produktprofil. Die drei offenen strengen Sollvergleiche aus [II-A](10_PHASE_II_A.md) und die historischen Korpora wurden nicht neu bewertet. Originale, Akzeptanzregeln und Referenzen blieben unverändert. Kein Release und keine automatische Referenzübernahme.
