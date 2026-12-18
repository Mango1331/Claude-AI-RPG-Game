# Frontier II · Fährte

**Auf A0 als .315 für den persönlichen F/E-Spieltest übernommen.** Der [GPT-Gegenreview](GPT_GEGENREVIEW.md) empfiehlt den Test mit Vorbehalten. Auf ausdrücklichen Nutzerauftrag folgte die [Integration mit gezielter Prüfung](INTEGRATION_315.md). Die endgültige Balanceabnahme folgt nach dem Nutzerfeedback. Keine persönliche Installation. Die folgenden Forschungsdaten beziehen sich auf das eingefrorene Testpaket.

[Spieleränderungen und natürlicher Spieltest](SPIELTEST.md) · [Antworten auf GPT-FE-01 bis -07](BEFUNDE.md) · [Abschlussergebnisse](HOLDOUT.md) · [Abnahme und Übernahme](ABNAHME.md) · [Archiv und Laufzeiten](ARCHIV.md)

## Warum gerade dieser Stand?

Der nahe Fang verkürzt die Lücken am Brett. Schutz, Schritt und Trank konkurrieren um die Nebenaktion, sodass ein Angreifer zwischen Ausdauer, Stellung und Vorrat wählen kann. Die neuen Unterrichtswege und festen E-Gegnergruppen erlauben andere Entscheidungen als der erste Entwurf. Die Hauptkandidaten hatten zu schwere Panzergruppen, zu häufige Rückzüge vor Geistern oder einen zu bequemen Schutz gegen Bosse. Die [Gegenproben](OPTIMIERUNG.md) zeigen, wie sich die einzelnen Entscheidungen auswirken. Das resultierende Paket wurde **vor** der abschließenden Stichprobe [eingefroren](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/386d95cb0c2079be7e0b89f6032cd8efddfa7bde/avereth-engine/tools/sim/f2).

| Frage | Befund im Abschlussvergleich | Bedeutung für den Spieltest |
|---|---|---|
| Gelingt der Einstieg? | 192 von 192 regulären Figuren erreichen mit Reload Stufe 29. Bis E sparen sie gegenüber Frontier im Paar 374 aktive Weltminuten und 5.351 Warteminuten. Gegenüber .314 liegt die Eingabedifferenz bei +4,1 mit einem Bereich von −1,7 bis +9,9. | Weniger Leerlauf ist gut belegt. Ein kürzerer Einstieg nach Eingaben bleibt offen. Mit Lernziel oder höherem Risiko ist F aufwendiger als in .314. |
| Ist die frühe Gefahr verständlich? | Alle 96 Anfänger schaffen den ersten Auftrag. Ohne Flucht, Ausrüstungskäufe oder Reload erreichen 30 von 96 die Stufe 29, gegenüber 54 in .314. Die 59 Ausfälle in F betreffen Jagden gegen stärkere Gegner. | **Größtes Risiko.** Entscheidend ist, ob der nächste gefährliche Aushang nach einem leichten Erfolg erkennbar ist. |
| Trägt E die weitere Entwicklung? | 148 von 192 regulären Figuren steigern eine besondere Starttechnik mindestens auf Proficiency 2, bei Frontier 109. Die Einsätze am Ort bringen 32 Rückzüge und zehn Tode bei 1.424 Kämpfen. | Feste Gebiete stellen echte Anforderungen. Wachdienste erklären viel zusätzliche Zeit. Der Mage bleibt bei hohem körperlichem Druck gefährdet. |
| Bleibt eine echte Wahl? | In vier Profilen lernen 122 von 480 Figuren ein Rare. 444 Figuren verändern mit einem Passiv einen Kampfwert. Nur fünf füllen alle Plätze. In zwei normalen Märkten haben alle 288 Zielankömmlinge Geld für eine lokal fehlende Meisterwaffe. | Der Tausch ist technisch möglich, in der Kernprobe aber nie nötig. Wiederholte Magiermotive, wenig späte Einkäufe und hohe Reserven bleiben offen. |

**Technische Abnahme.** 1.097 von 1.097 Releaseprüfungen im aktivierten Produkt, 80 von 80 Schritten im isolierten SillyTavern mit Mock, 166 von 166 Prüfungen am Labormeilenstein. Beim Vergleich von 396 Falltypen stimmt für je einen Start das Ergebnis des Produkts vollständig mit dem des Simulators überein. Nach technischen Korrekturen am Runner wurden die betroffenen Gruppen erneut geprüft. Das [Übernahmepaket auf GitHub](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/release) enthält einen komprimierten Patch für .314, Prüfsummen und den Weg zum vollständigen ZIP. Für den persönlichen Spieltest gilt inzwischen der integrierte [Stand .315](INTEGRATION_315.md). Der ganze Experimentalbranch enthält auch die Forschung.

## Was gerechnet wurde

| Phase | Einzelkämpfe | Ketten und Dungeons | Laufbahnen | Entscheidung |
|---|---:|---:|---:|---|
| Screening | 43.728 | 0 | 1.200 | Zwölf Kombinationen und getrennte Preisprobe |
| Hauptvergleich | 80.400 | 4.608 | 2.400 | Spur, Wacht und Flut gegen die Referenzen |
| Optimierung | 27.720 | 1.440 | 1.662 | Einzelne Regeln herausnehmen, Erwerb und Regionen prüfen |
| Technische Nachprüfung | 0 | 0 | 128 | Korrigierter Schutzwechsel in den betroffenen Mage-Verläufen |
| Festgelegte Bestätigung | 51.264 | 5.952 | 2.592 | Fährte unter neuen Starts, keine weitere Anpassung |
| **Gesamt** | **203.112** | **12.000** | **7.982** | **223.094 gültige Runnerjobs** |

Alle 40 vollständigen Reihen benötigten zusammen 6.175,301 Sekunden Runnerzeit (1 h 42 min 55 s) mit vier Workern. Die 7.982 Laufbahnen umfassen vollständige F/E-Verläufe, frühe Kontrollen, Abbrüche und gezielte Wiederholungen. Die Zahl bezeichnet keine unabhängigen Personen. Die 128 gezielten Nachprüfungen ersetzen die betroffenen Aussagen der ursprünglichen Mage-Probe. Drei unvollständige Versuche mit zusammen 3.360 Jobs und 320,725 Sekunden bleiben im [separaten Archiv](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7663d93bc48f428dc4e7bb12106b6f0ae993035a/avereth-engine/tools/sim/results/f2/incomplete) erhalten. Sie zählen in keiner der fünf Zeilen mit. Die kurzen Vorproben und die Vergleiche mit dem aktivierten Produkt sind ebenfalls ausgenommen.

Die Zeiten der Figur sind Weltminuten, die Eingaben modellierte Spieleraktionen. Menschliches Spieltempo und Freude sind offen. Eine Überschreitung der 29 ist protokolliert. Eine Balanceaussage über D oder C wäre damit nicht gedeckt.

[Tabellen nach Klasse und Profil](V-tabellen.md) · [Ausgaben, Techniken und Stufen](V-entwicklung.md) · [Späte Belastung und Rast](V-spaet.md) · [Gruppe, L0, Ersatzbrett und Passivwahl](V-entscheidungen.md) · [Wiederholte Reihen](V-repairs.md) · [Reproduktion](REPRODUKTION.md)

## Ausgangspunkt

Der [Folgeauftrag](../FOLGEAUFTRAG_BALANCEPATCH.md) erweitert den Umfang des [ersten Gegenreviews](../GPT_GEGENREVIEW.md). Der Versuch setzt auf `experiment/gesamtbalancing-fe-codex` auf. A0 .314 `10653b2d6`, Lab `9762b0ab8`, Frontier `80c28745b` und sein Archiv `ab82dc8c4` waren beim Start unverändert. Auf main folgten Gegenreview, Laufzeitvergleich und der Auftrag, Stand `0185def90`. [Frontier I](../README.md) bleibt getrennt.

[Vorab festgelegter Versuchsplan und Laufzeitprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/278e75cef628d2190dc67c55682f20fb78f5310c/avereth-engine/tools/sim/f2/PROTOCOL.md) · [Screening und Tests](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/278e75cef628d2190dc67c55682f20fb78f5310c/avereth-engine/tools/sim/f2)

Die Kontrollbrücke vergleicht eine Wiederholung je Fall der alten Abschlussläufe mit den Archivdaten, einschließlich beider historischer Laborarme. Alle 96 Kämpfe und zwölf Laufbahnen stimmen in den ausgewählten Feldern überein. Das prüft den Anschluss an die frühere Studie. Für die neuen Reihen gelten unter anderem genauer erfasste Stufenübergänge und eine zusätzliche, für alle Arme verfügbare taktische Bewegungswahl.

## Die Untersuchungen im Einzelnen

* [Screening und Auswahl](SCREENING.md) · [Tabellen der Frühkarrieren](S-tabellen.md)
* [Hauptsimulation und technische Rückkopplung](HAUPTREIHE.md) · [Krit und Attribute](F2-kritik.md) · [Ketten](F2-ketten.md)
* [Hauptlaufbahnen nach Klasse und Profil](H-tabellen.md) · [Passivdaten](F2-passivdaten.md)
* [Brettwahl und Standwache](F2-brettdaten.md) · [Kassen und Investitionen](F2-kasse.md)
* [Optimierung und technische Gegenproben](OPTIMIERUNG.md) · [Kampf und Heilung](F2-handlung.md) · [Orte und Laufbahnen](O-tabellen.md)
* [Bezahlte Builds und Korrektur des Schutzwechsels](F2-invest.md) · [O-Builds vor Korrektur](O-builds.md) · [E-Prüfungen vor Korrektur](O-late.md)
* [Antworten auf GPT-FE-01 bis -07 und sechs Kombinationen](BEFUNDE.md) · [Lernmotive](F2-Vpassiv.md) · [Markt und Rücklage](F2-Vmarkt.md)
* [Bestätigung der Laufbahnen](HOLDOUT.md) · [Bestätigung mit 51.264 Kämpfen](F2-Vkampf.md) · [Ketten und echte Dungeonaufträge](F2-Vwege.md) · [Spieltest und Änderungen](SPIELTEST.md) · [Technische Prüfung](ABNAHME.md)
* [Aktionen, Schutz und Krit](F2-combat.md) · [Dungeonverträge](F2-dungeon.md)
* [Gilde, Einstiegsangebot, Lohn und feste Gruppen](F2-board.md)
* [Motive, Ablehnung, Wechsel und Seltenheit](F2-passive.md)
* [Ranggrenze im Handel, Lernmittel und Preise](F2-econ.md)
* [Messpunkte, kausaler Beitrag und Anschlusskämpfe](F2-messung.md)
