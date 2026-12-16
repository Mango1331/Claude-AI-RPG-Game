# Phase 1 · Gildenaufträge F und E

Am 16.12.2026 auf A0 als [c602f86c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c602f86cc304ff20fdd186d4d32a544696425b16) integriert. Produktversion `4.3.0-c.6.6.297`. Der [Fachplan](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md) und die [Gegenprüfung .296](12_GEGENREVIEW_INTEGRATION.md) bilden die Grundlage. Die Produktprüfung war vom anschließenden [Umbau der Tests](../AVERETH_TESTKONSOLIDIERUNG/09_PHASE_I_B.md) getrennt.

## Vor Beginn ermittelte Remote-Stände

| Branch | Git-Stand |
|---|---|
| `experiment/211-openrouter-helper-single-runner` (A0) | `511b81e841f44dc546cf47d658a5e0723a97e562` |
| `experiment/quest-architecture` | `11075d985eff97238528fed7477e8bc4307485e7` |
| `experiment/test-modernisierung` | `3bfbed87eb2ac71c24ed8d6c1aa5a1b576b5a430` |
| `main` | `f722b1ee59932a0b2bf47596b6b37d4bd03014ca` |

## Spielbare Angebote

Die [Familien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c602f86c/avereth-engine/src/v4/quests/families) wählen Orte, lokale Populationen und Auftragsrahmen. Das gemeinsame Brett wählt gewichtet ohne doppelte Bindung. Es fixiert Ziel, gegebenenfalls die Frist ab Annahme und Vergütung. Jagd, Räumung und das bestehende Einzelziel im Dungeon bleiben verfügbar. Der kombinierte Beispielvertrag bleibt auf Gewicht null. Keine der zehn Familien ist für Veteran oder höher eingetragen.

| Aufgabe | Bedingungen und Spielweg |
|---|---|
| Rückerobern · `reclaim` | `FREE` und `KEEP`. Alle Besetzer der Arbeitsstätte beseitigen. Flucht, Tod und Aufgabe zählen. Die Winde bzw. Pressvorrichtung muss bei Abgabe noch funktionieren. |
| Bewachen · `guard` | `REACH` bis Dienstbeginn und `KEEP` bis zur Ablösung. Ab Eintreffen bei den Bienenstöcken bleiben. Ein Verlassen beendet die Chance auch bei Rückkehr. Bis zur Ablösung Wache halten und bei Alarm die Gefahr abwehren. |
| Retten · `rescue` | Eine erkrankte Person am Fundort mitnehmen und rechtzeitig lebend zur Gilde bringen. |
| Geleit · `escort` | Den Hufschmied in der Halle mitnehmen, zusammen zum Einsatzort reisen. Eine Ankunft allein genügt nicht. Kein Anteil am Lohn für die Schutzperson. |
| Lebendfang · `capture` | Das gebundene Tier mittels AGI-Probe lebend in Gewahrsam nehmen und bei der Gilde übergeben. Alle drei Transporte nutzen `BRING`. |
| Vertreiben · `drive` | `DRIVE` prüft am Stichtag, ob alle Tiere lebend vertrieben sind oder sich ergeben haben. Ein Tier kann zurückkehren. Ein getötetes Tier lässt den Auftrag scheitern. |
| Bergung · `recover` | `RECOVER` verlangt den konkret gebundenen Fund bei der Abgabe. Der Fundort ist ein Hinweis. Kein Lohn allein für die Anreise. Die Pause N9-04 endet für diese Angebote. |
| Beschaffung · `supply` | Drei bzw. zwölf Rationen an die Gilde liefern. `SUPPLY` prüft das Kopfwort, Besitz und Einheiten. Optionale Herkunftsfilter stehen für weitere Angebote bereit. Nur die geschuldete Menge wechselt den Besitzer. |
| Weg eröffnen · `open` | Verkeilte Stämme mit `DISABLE` beseitigen. Vorbeikommen allein öffnet den Weg für die Fuhrleute nicht. |
| Unterbrechen · `interrupt` | Das falsche Signal vor dem nächsten Konvoi unschädlich machen. Derselbe Baustein mit Frist und INT statt STR. |

## Welt, Bedienung und Grenzen

- **W1 und W2** – Wesensanker und Gewahrsam. `anchors.js` bindet das einzelne Wesen. `field.js` erzeugt es beim Kontakt. Personen reisen als Gefolge, Tiere in Gewahrsam. Ankunft und lebende Identität müssen zusammenpassen. Die Übergabe wird im Protokoll festgehalten. Der anschließende Gildenabschluss zahlt einmal.
- **W3 und W5** – Ortsbesetzung und zeitgesteuerte Gefahr. Erst vor Ort entsteht die Besetzung aus regionalen Arten. Die Ortsdaten halten die IDs über Reisen hinweg fest. Die Bedrohung wird aus Kampagnen-Seed und Auftragskennung bestimmt. In drei von vier Zufallsklassen gibt es einen Alarm bzw. Rückkehrversuch 30–89 Minuten vor dem Ende. Eine übersprungene und unbeantwortete Gefahr kann das Schutzgut zerstören. Kampfverhandlung und Kapitulation führen dieselbe Fristprüfung wie der Kampf durch. Eine Verhandlung erzeugt keine erfundenen Zusatzminuten.
- **W4** – Hindernisse außerhalb von Dungeons. Ein gebundenes Hindernis verwendet die bestehende Feature-Probe. Ein Versuch kostet zehn Spielminuten, auch bei Fehlschlag. `disabled` und `destroyed` erfüllen das Ziel. `passed` genügt nicht.
- **Spielbühne.** Das Auftragsbuch bietet vor Ort Mitnehmen, Fangen, Vertreiben, Beseitigen oder Wache halten an. `#field` listet die verfügbaren Aktionen. Der lokale Befehl prüft die aktuelle Auswahl erneut. Es gibt keinen zusätzlichen Modellaufruf. PULSE, Welt und Narrator behalten ihre Aufgaben für andere Begegnungen und Geschichten.
- **Abgabe.** `goalState` reserviert Einheiten innerhalb der jeweiligen Alternative. Bei Übergabe rechnet die Gilde gegen den aktuellen Bestand ab. Ein anderer Vertrag kann die verbrauchten Einheiten nicht mehr erhalten. Bereits vorhandene einzelne Bergungsobjekte haben Vorrang.
- **Abgrenzung.** Erste konkrete Angebote pro Familie. Fristen, Häufigkeiten, Gold, Schwierigkeitsgrade und Ortsauswahl sind noch nicht im Naturspiel kalibriert. Für weite Wege wächst der Zeitrahmen mit dem Entfernungsring. Bei einer offenen Strecke bedeutet die Räumung den Zustand des Hindernisses am Ort, keine Simulation eines ganzen Verkehrsnetzes. Kein neuer Krieg, Stadtwachendienst, Adelsschutz oder generischer Frachtvertrag. Keine neuen Modellverträge, keine bezahlten Aufrufe, keine persönliche Freigabe.

## Technische Nachweise

`tests/v4/quest_field.test.js` ergänzte **17** Prüfungen. Die zehn vollständigen Fälle buchen echte Angebote der Familien gezielt über `bookOffer`, Annahme, Reise bzw. Ware, Ereignisse und Abgabe. Sie prüfen den Betrag, genau eine XP-Gutschrift, verweigerte zweite Abgabe, Zustandsvalidierung und erneutes Falten. Für die meisten Wege setzen sie die Ankunftsereignisse der Engine ein. Ein zusätzlicher Geleitfall geht durch den vollständigen V4-Befehl und die Antwort. Dies sind keine zehn erzählten Langkampagnen.

Der abschließende gezielte Lauf bestand mit **62/62 in 23,55 s** auf Node 24.22.1. Er umfasste `quest_field`, `quest_families`, `r281_contract_settle`, `mech_hunt`, `r277_party_share` und `ui/stage_guild`. In Phase 1 blieb jeder vorhandene Test unverändert.

Brettprobe mit `node tools/quests/board.mjs --seeds 300 --json` in Alderwatch, gleicher Rechner, Millisekunden. Die [Rohmessungen](13_BRETTMESSUNG.json) enthalten alle vom Werkzeug ausgegebenen Ränge. Die Messung betrifft die Auswahl und Buchung, ohne Reise, Browser oder Modell.

| Rang | Kandidaten vorher → nachher | Planung Median / p95 vorher | Planung Median / p95 nachher | Buchung Median / p95 nachher |
|---|---|---|---|---|
| F | 22 → 190 | 0,67 / 2,92 | 1,10 / 3,64 | 0,36 / 1,46 |
| E | 11 → 69 | 0,6 / 1,12 | 1,13 / 4,78 | 0,40 / 1,35 |

Je 1.500 Aushänge. In beiden Rängen erschienen alle zehn Familien. Keine Doppelbelegung und kein kurzes Brett. F hatte 300 Einstiegsjagden. Bei E meldete das Werkzeug 281 Bretter mit einer Jagd. Das ist eine Verteilungsmessung für eine Stadt. Sie belegt keine gleichmäßige Verfügbarkeit in allen Regionen.
