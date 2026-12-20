# GPT-Abnahme · GD5-Anschlusskorrektur (20.12.2026)

**Urteil: GD5-K-01 und GD5-K-02 bestanden. GD5 technisch abgenommen als Integrationskandidat. Keine automatische Produktfreigabe, kein Merge.**

- Prüfbranch `experiment/avereth-gd5-integration`, HEAD `418d98af5fbfe6df99265c36a1729395a3241df7`, direkter Nachfolger des vorherigen GPT-Prüfstands `70b22b3cd384b792b30e841cac24338294d93cbc`. Main vor Bericht `fa05b509f6099de6c8ea5631e3d46b323e385333`. Vier geänderte Dateien (commands.js, shop_staff.js, stays.js, gd5_stays.test.js). Alle vier im bereits zuvor abgeglichenen lokalen Prüfverzeichnis auf den exakten Remote-Blob-Hash aktualisiert. Manifest weiterhin .326; Kandidat nicht mit A0 gleichsetzen.
- Codex dokumentiert 69/69 gezielt und 1.311/1.311 Release-Tests in 188 Dateien auf 418d98af, 229 s. Die ST-Abnahme 81/81 gehört zum Vorgänger 70b22b3c; für den Anschlussfix kein neuer ST-Lauf dokumentiert. Kein Host-/Modellvertrags-/Speicherformatwechsel.
- Eigene unabhängige Ausführung der gleichen gezielten GD5-/Quest-/Growth-/Handel-/Freitext-/PULSE-/UI-Auswahl wie beim letzten Review: **140/140**, keine Ausfälle/Skips, Node 24.24.0, ca. 6 s. Plus Wiederholung des eigenen ursprünglichen Prüfprogramms mit den normalen geskripteten Spielketten. Kein eigener vollständiger Release- oder ST-Lauf.

## Befunde

**K-01 geschlossen.** LocalTask benutzt pausePlan(...,{indoorsOnly:true}), damit dieselbe Innenraum-/Vorplatzlogik wie andere stationäre Tätigkeiten. Suche nach unbestätigtem Ziel, Weg-/Handels- bzw. Außensuche behalten ihren üblichen Ablauf. Eigene Reproduktion: Red Nails regulär 09:10 betreten, generierter Schmied anwesend, #wait 590 bis 19:00. Lokales Sammeln (480 min) nun refused/stay, keine Zeitbuchung und stayDenied=[1]. Die Varianten kind=interior und open:false sowie das bezeugte Händlerpersonal verweigern auch search; die nachgereichte geskriptete Antwort bucht keine fünf Minuten. Neue Tests für genaue Schließzeit 18:55→19:00, sechs Minuten verweigert, fehlende Dauer, Gastrecht und freie Ladenfront bestehen.

**K-02 geschlossen.** staffedDesk mit optionalem postedSince prüft zusätzlich Zeitpunkt der aktuellen öffentlichen Beschäftigungsrolle, ausschließlich für Nachtaufenthaltsrecht; normale Schalterinteraktion unverändert. pausePlan berechnet Nachtbeginn über Mitternacht korrekt. Eigene Reproduktion: normale Gildenankunft 09:10, Routineclerk anwesend, #wait 770 bis 22:00, #wait until dawn verweigert, null Minuten. Der Clerk bleibt da. Neue Tests für Wiederholung und Chat-Refold, tatsächlichen in der Nacht eingetragenen Clerk, 06:00-Grenze, fehlende/alte Zeitstempel und Gastrecht bestehen.

Kleine bewusste Einschränkung: der Nachtbeleg nutzt den bestehenden Zeitstempel der aktuellen Berufsrolle und ist kein dynamischer Schichtplan. Ein bereits früher als Clerk eingetragener Mitarbeiter erhält allein durch seine Präsenz keine neue Nachtberechtigung. Das entspricht der gewählten konservativen Pilotregel; ein späterer echter Öffnungszeiten-/Dienstplan kann das präzisieren. Kein Anlass für weiteren GD5-Patch aus den geprüften Fällen.

## Abschluss

Die in GPT_INTEGRATION_GEGENREVIEW.md und GPT_KORREKTUR_GEGENREVIEW.md identifizierten Befunde sind im geprüften Umfang geschlossen. Die zuvor dokumentierten Spieltest-/Balance-/Skalierungsgrenzen bleiben bestehen. Keine neue Massensimulation, keine Produktimplementierung durch GPT. Die Kampfforschung kann auf dem korrigierten Stand weiterlaufen; bei einem zuvor abgezweigten Experiment den kleinen Zugangspatch bei späterer Integration mitnehmen. Empfehlung: GD5 als technisch geprüften Kandidaten halten; nach ausdrücklicher Nutzerentscheidung Produktintegration/Versionsnummer und persönliche Spieltestfreigabe vornehmen.
