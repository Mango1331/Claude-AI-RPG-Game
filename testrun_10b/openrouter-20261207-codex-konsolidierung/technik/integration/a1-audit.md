# Gezielte unabhängige Integrationsprüfung

Die Prüfung lief auf A1 (`b304f651`) und nach Integration im sauberen Checkout `b9c1c4d6cda8169b75a0ea36f5a074ad0c045d0a`. Die Nachweise enthalten konkrete Zustände, feste Referenzen und synthetische Gegenvarianten mit unveränderten örtlichen Voraussetzungen. Es gab keine Provideraufrufe.

## Zwei Rückholgegenstände an einem Ort

Aus A0 · 19018-r1 stammt die aktive Zöllnerschatulle vor E48. Die Gegenprobe setzt den Spieler an den im Vertrag tatsächlich festgelegten Zollstein und fügt dort einen zweiten aktiven Rückholauftrag mit einer eigens reservierten Elfenbeinschatulle hinzu. Jeder Durchgang beginnt bei derselben Kopie. Nur die Suchwahl wechselt. Der auf Erfolg festgelegte PER-Wurf ergibt viermal 21. Der Erzähler liefert eine kurze Untersuchung, X bestätigt nur die Aktivität. Dadurch lässt sich prüfen, was die reguläre Suchmechanik **vor** einer freien Erzählung tatsächlich bestimmt.

| Suchfokus aus P | Zwischenstand vor der D/A-Ergänzung | Integrierter Stand |
|---|---|---|
| `ivory survey strongbox` | Zöllnerschatulle gebucht | Nur Elfenbeinschatulle gebucht |
| `toll clerk's strongbox` | Nur Zöllnerschatulle gebucht | Nur Zöllnerschatulle gebucht |
| `strongbox` | Zöllnerschatulle gebucht | Keine der beiden Identitäten festgelegt |
| `whitewashed plaster` | Zöllnerschatulle gebucht | Keine der beiden Identitäten festgelegt |

Der Zwischenstand nahm den ersten passenden bzw. vorhandenen Vertrag. Nun entscheiden die unterscheidenden Wörter und die Eindeutigkeit am tatsächlichen Suchort. In allen vier Endzuständen ergab JSON-Speichern und Neufalten denselben Zustand. 1/4 und 4/4 beziehen sich ausschließlich auf diese konstruierte Kreuzprobe. [Zwischenstand](search-ids-before.json) · [Integrierter Stand](search-ids-after.json) · [Reproducer](search-identity.mjs)

## Gildenbrett und Spielerwahl

Der echte User26-Präfix bis einschließlich M12 enthält fünf gelesene Aushänge an der Gilde von Ashbridge. Sowohl A1 als auch K fragen bei einer nicht benannten Auswahl nach, weisen eine unbekannte ID zurück und lassen eine eindeutig vorhandene ID oder einen eindeutigen Titel zu. Zwei gleichlautende Titel liefern bei der Auswahl nach Titel keine willkürliche Karte. Dieselbe Annahme mit konkreter ID zweimal unmittelbar auszuführen ergibt genau eine Aktivierung und einen Vertragsschein. Der Generator muss keine Quest-ID liefern. In der archivierten Antwort akzeptiert der Boardparser vier reguläre Einträge. Eine neu eingefügte, schematisch unzulässige ID am Aushang wird abgewiesen. Werden dem Publikationspfad synthetisch zwei gleiche zulässige Fixture-IDs gegeben, bucht er zwei verschiedene eindeutige Schlüssel.

Eine zweite Probe erreichte auf A1 regulär den falschen Vertrag. Der Spieler nannte den Volltitel „Boar Trouble at the Millpond Coppice“. Der valide Planner nannte die ID der ebenfalls ausgehängten Ditch-Serpent-Jagd. Nach einem Planneraufruf lagen ausgerechnet diese Jagd und ihr Schein im Fold. Auf K führt derselbe Input einschließlich derselben falschen ID zum gewählten Wildschwein-Auftrag. Auch ein leerer Planerreferent wird bei eindeutig genannter Karte ausgeführt. Die Testvarianten decken zusätzliche Fälle ab, darunter „X, not Y“, Vergleich, Ausschluss, Frage, Bedingung, zwei ausdrücklich gewählte Aushänge, JSON-Speicherung und die weiter verfügbare Vorschau für eine konkrete HUD-ID. K behält die bestehenden Prüfungen im eigentlichen Annahmehandler (Mitgliedschaft, Rang, Hallen-/Reisebedingung, Status und Ablauf). Die Normalisierung betrifft ausdrücklich ausgeschriebene tatsächliche Titel. Freie Paraphrasen sagen wenig darüber aus, welcher Vertrag gemeint ist. [A1](A1-guild-ids.json) · [Integrierter Stand](K-guild-ids.json) · [Reproducer](guild-id-probe.mjs) · [49 zielgerichtete Gilden- und Brettprüfungen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/guild-suite.log.xz)

## Beibehaltene A1-Korrekturen

Neun identisch ausgewählte Bestandstests bestanden auf beiden Seiten. Sie decken unter anderem die ausdrücklich gewählte Ware bei gleichen Positionsnummern verschiedener Angebote, die Abrechnung der passenden Dienstleistungsquote, nicht lesbare Preisangaben, das Dungeon-Rückkehrregister, den Gildenkontext und Gildenbesitz eines getragenen Vertragsgegenstands sowie Brettankunft, Lesegrenze und die Habitatkorrektur der User24-/User26-Originale ab. Die historisch schon in .287 vor A1 korrigierte Brettzuständigkeit ist als solche eingeschlossen. Im gezielt geprüften integrierten Stand kam ein weiterer Titelwahltest hinzu (10/10). Die vollständige Releaseabnahme und die natürliche Bewertung sind separate Untersuchungen. [A1-Ergebnisse](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/A1-retention.log.xz) · [K-Ergebnisse](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/K-retention.log.xz)
