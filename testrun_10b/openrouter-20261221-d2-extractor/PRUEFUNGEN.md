# Stände und Abnahme

Alle Commits liegen auf [experiment/avereth-open-world-gameplay](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-open-world-gameplay). Das Paket behält die Versionsanzeige .334. Ausschlaggebend sind die Commits und die Signaturen von Quelltext und Inhalt in den Aufzeichnungen.

| Stand | Was daran geprüft wurde |
|---|---|
| `8160e384` | D als unveränderter Ausgangspunkt. Die 16 gespeicherten Szenen erzeugen mit den 23 archivierten Antworten ihre 239 ursprünglichen Ereignisse. |
| `daf47e47`, `20f2e486`, `ae3ae0f0` | X, Y, Z in getrennten Arbeitsverzeichnissen, je 16 identische Erzählungen. Modellvergleich und Offline-Anwendung stehen in [EXTRACTOR](EXTRACTOR.md). |
| `e465ebdd` | [Regie und Erzählkontext](bericht-regie/REGIE.md) mit regionalem Hintergrund, lokalen Gefahren, normalen Gegnergruppen und organischer Fortsetzung. |
| `3ba5e612`, `69c1fdb4` | [Initiative und Drittkampf](bericht-gefahr/GEFAHR.md), [Ziele und sichtbare Gefahr](bericht-ziel/ZIELBINDUNG.md). Die isolierten Gegenproben sollen Grenzfälle abdecken. Ihre Häufigkeit sagt nichts über das Vorkommen im freien Spiel. |
| `7b461377`, `ca4c485a`, `b1f58e58` | [Atlas, Gefährten und Handel](bericht-anschluss/README.md). Gruppengröße und Rang müssen auf dieselbe Population passen. Ein misslungener Rückzug verschwindet nicht durch den nächsten Szenenwechsel. Für ein konkretes Gebot auf Kampftrophäen gilt der vorhandene Ankaufssatz. |
| `e313bd75` bis `b3e0def4` | Integration D2 mit Z und Anschlussänderungen. [601 Tests](diagnostik/quick.log) aus Verträgen, Welt, Spielerhoheit, Kampf und Save auf e313bd75, danach [Anschlussprüfung](diagnostik/chains.log) auf H. |
| `e296e8ce` | H mit gezielter Feldsemantik. [37 Einzeltests](diagnostik/H.log), [16 Runner-Tests](diagnostik/runner-H.log). Das separate Werkzeug für lokale Codex-Entscheidungen ist [als Patch](werkzeuge/runner.patch) dokumentiert. |
| `1b07dcad` | Der [Profilstart](diagnostik/profile-preflight.log) wies einen neuen Gruppentest ohne Thema ab. Zuordnung zu Kampf ergänzt. [1.491 von 1.491](diagnostik/first-release.log). |
| `82df5df7` | Eingefrorene Spielefassung D2 + H. [39 gezielte Prüfungen](diagnostik/mixed-ST.log) und [82 von 82 in isoliertem ST](diagnostik/game-smoke/report.md). |
| `74484f2f`, `1e330921` | Zwei eng begrenzte Schutzänderungen aus der unabhängigen [Gegenprobe](Gegenprobe.md). Die Reflexion zum Wolf dort bezieht sich auf den Stand **vor** der zweiten Änderung. [Fluchterinnerung](bericht-anschluss/TRENNUNG.md), [konkurrierende Zielbezeichnungen](bericht-ziel/HANDLES.md). [132 Anschlussprüfungen](diagnostik/candidate-chains.log) und [1.499 von 1.499](diagnostik/release.log) aus 210 Dateien auf dem sauberen Schlussstand. |

## Warum der erste Bühnenlauf wichtig war

Der [erste Durchlauf](diagnostik/first-smoke/report.md) meldete zwei Fehler unter 82 Prüfungen. Die Skorpione erschienen im Bau, die erste Kampfrunde blieb aus. Der folgende Aufruf nutzte daher noch den Plan außerhalb des Kampfes. Beides hatte dieselbe Ursache. Der Schutz gegen eine Verwechslung mit einem fremden Opfer verlangte den Namen Alaric im selben Satz oder ignorierte das Pronomen. Die Prosa nannte ihn zuvor. Im bereits geöffneten Gefahrenfenster darf der Verweis auf ihn nun bei genau einer Gegenseite und ohne unbeteiligte weitere Person über die Satzgrenze reichen. Ein kontrollierter Gegenfall fügt einen anderen möglichen Betroffenen hinzu. Eine Attacke gegen den Jäger darf auch bei dessen Berufsbezeichnung keinen impliziten Gruppenbeitritt auslösen. Der bestehende Bühnenfall blieb unverändert. Eine unsichtbare, durch die Erkennung gar nicht gemeldete dritte Person bleibt ein Risiko.

## Getrennte Nachweise

Die laufenden Spielstände wurden weder aktualisiert noch korrigiert. Der Schlussstand fragt bei einem Einzelangriff mit konkurrierenden A/B-Bezeichnungen nach, bevor er Zeit, MP oder Zufall verbraucht. Im Trennungszug prüft er den tatsächlichen Fluchtstand, auch wenn eine gemeinsame Erinnerung vor der Person oder allein gemeldet wird. Bei unklarer Beteiligung geht damit unter Umständen eine echte gemeinsame Erinnerung verloren. Erinnerungen allein aus Alarics Sicht und das mechanische Kampfgedächtnis bleiben erhalten.

Die [erneute Anwendung der Laborantworten](bericht-fold/nachweis-h.json) kontrolliert den Einfluss der Zwischenstände. Die [erneute Ausführung der Kampagnen](werkzeuge/rerun.mjs) nutzt die ursprüngliche Versionsprüfung zur Authentifizierung der Aufzeichnung und den zweiten Quellbaum für den Vergleich der Endzustände. Diese Offline-Nachweise unterstellen dieselben Antworten. Sie simulieren keine neuen menschlichen Entscheidungen nach einer abweichenden Nachfrage.

## Schlussstand und vollständige Spielstände

[Isolierte ST-Abnahme des Schlussstands](diagnostik/smoke/report.md) auf `1e330921` mit SillyTavern 1.19.1, Chromium 156 und Node 24.22.1. **82 von 82** bestanden, keine Seitenfehler. Der geskriptete Anbieter dieser technischen Prüfung misst weder die Erzählqualität noch die Außenwirkung der Freigaben. Der [Release-Lauf](diagnostik/release.log) und diese Prüfung liefen auf dem sauberen Arbeitsbranch. Die Instrumentierung zur lokalen Spielerentscheidung blieb auf die separaten Spielverzeichnisse beschränkt.

Die neun Aufzeichnungen haben neun erfolgreiche [Vergleiche der bestätigten Zustände](diagnostik/) mit dem Kandidaten, jeweils in `<Segment>.candidate.log`. Hinzu kommen die gesondert nachgewiesenen ST-Enden [Sprint](diagnostik/bridge.json), [Reise](diagnostik/trip.json) und [Rückkehrstein](diagnostik/stone.json). Das Auslesen jeder Nachrichtenfolge bis zum jeweiligen Stand zeigte keine ungültigen Zwischenzustände. Die [Abschlusskontrolle](werkzeuge/check.py) prüft Rohtext, Ereignisse und Belegketten getrennt. Sie setzt einen unterbrochenen Lauf nicht mit einem regulären Ende gleich. Der [technische Befund zu Iris](bericht-iris/README.md) zeigt exemplarisch, warum ein konsistenter Speicherstand noch keine erfolgreiche Umsetzung der Erzählung garantiert.
