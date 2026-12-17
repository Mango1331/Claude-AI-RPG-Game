# Atlas IV · Ein Atlas für Karte, Orte und Reisen

**[Auf A0 integriert · Build .306](INTEGRATION_306.md)** · [`2a3df80ae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2a3df80ae9e1019c907a3dc617579408de0c63a6) · 17.12.2026. Beim Wechsel von .305 genügt der vollständige Austausch der Erweiterung.

**[AT4-GPT-01 korrigiert · Adelsviertel in acht Städten](KORREKTUR_AT4_GPT_01.md)** · [`31a5047aa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/31a5047aa7993d244888744c940aa8cb50596bc8) · [GPT-Gegenreview](GPT_GEGENREVIEW.md). Der Nachtrag enthält die neuen Stadtansichten und 42 gezielte Prüfungen.

## Erstfassung vor dem Gegenreview

**Stand 17.12.2026.** Auf [`experiment/atlas-iv`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/atlas-iv) liegt [`e41f9cfd21096bdb59eb60bd663931e9d55f9aad`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e41f9cfd21096bdb59eb60bd663931e9d55f9aad). Basis ist [A0 .305 · `004374b8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/004374b8c5ed41af05048f100067b34067d7086e). [Gesamtdifferenz](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/004374b8c5ed41af05048f100067b34067d7086e...e41f9cfd21096bdb59eb60bd663931e9d55f9aad). A0, Produktversion und persönliche Installation bleiben unverändert. Die Übernahme steht unter Nutzerfreigabe nach Gegenreview.

Grundlagen sind die [Nutzerdiskussion](../ATLAS_IV_NUTZERDISKUSSION.md), [Atlas II](../atlas-ii/README.md), [Atlas III](../atlas-iii/README.md) und die [Integration in .301](../INTEGRATION_301.md).

## Was sich beim Spielen ändert

- **Eine Karte mit vier Ebenen.** Kontinent → Land → Region → Teilgebiet, Stadt oder Viertel. Die Pfadleiste führt direkt zurück. „Mein Standort“ zeigt auch den Start vor dem Tor. Ein Fokuswechsel innerhalb einer Stadt bleibt auf Ebene IV.
- **Räumliche Nachbarschaft.** Die aktuelle Region zeigt alle Teilgebiete. Gedämpfte Nachbarflächen und ihre Namen sind anklickbar. Dasselbe gilt für Teilgebiete und Viertel. Grundlage sind gemeinsame Grenzen der sichtbaren Karten. In Cinder wurde ein um 0,01 abweichender Eckpunkt vereinheitlicht. Ashbridges zwei eingezeichnete Brücken verbinden auch in der Kartenansicht die Ufer.
- **Orts- und Reisefunktionen.** Suche, Ortsbaum, Favoriten, Verlauf, Auftrag und Abgabe, Dungeonplan mit bekannten Wegen, Reisegruppen, Schleichen und Reiseentwürfe liegen am Kartenrand. Reisezeit, Strecke, Restweg und gegebenenfalls der Vergleich mit einer defensiveren Route kommen aus der bisherigen Engine. Erst Senden übergibt den Entwurf zur Ausführung. Minimap und Reise-Navi verwenden dieselben Ortsidentitäten.
- **Entfernt.** Zweiter Einstieg „Ortsbuch & Reisen“, Gemäldeansicht, Editionswahl, eigene Platzierung und Illustrationslogik, zugehörige Stile und sechs Bilddateien. Die Raumdarstellung des Dungeons ist Teil der gemeinsamen Ansicht.

## Versorgung und Ortswissen

| Kartenbestand | Öffentliche Ausstattung |
|---|---|
| 42 Städte mit 132 Vierteln | Jedes Marktviertel bietet Blacksmith, Alchemist, Magic Shop, Game Store und General Store. Jede Stadt hat außerdem Gilde, Markt, Rüstungswerkstatt, Gasthaus, Tempel, Heiler, Akademie, Bibliothek, Verwaltung und Wache. Kleinere Stadtpläne bündeln Aufgaben in einem Viertel. |
| 65 Dörfer | General Store und Gasthaus als Basis. 20 Dörfer haben zwei, 34 drei und 11 vier öffentliche Anlaufstellen, je nach örtlichen Spezialitäten. |
| Dynamische Adressen | Individuelle Entdeckungen bleiben möglich. Ohne gesicherte Koordinaten erscheinen sie am Kartenrand oder im Ortsbaum. |

Bestehende Geschäfte behalten ihre Kennungen und Namen. Beim bestätigten Eintritt werden öffentliche Adressen **bekannt, noch unbesucht**. Verzeichnisse aus .305 ergänzt die Engine einmalig beim nächsten bestätigten Eintreffen. Verborgene Einzelorte bleiben verborgen. Kartenwahl und Reisevorschau erzeugen weder Personal noch Waren.

Beim tatsächlichen Ladenbesuch während der Öffnungszeit nutzt der Handel vorhandenes Personal oder besetzt eine freie Standardtheke mit passenden Handelsrollen. Der Game Store verbindet Bogenhandel und Trophäenankauf. Bestehende Abwesenheiten, Gefahren, Uhrzeit und Schleichprobe bleiben maßgeblich. Öffentliche Einrichtungen sind erreichbare Orte für bestehende Gilden-, Dienstleistungs- und Erzählabläufe. Eigene neue Lehr-, Heil- oder Gruppenmenüs sind nicht Teil dieses Pakets.

## Prüfung und Grenzen

**76 von 76 Prüfungen bestanden**, 13 Dateien, keine übersprungenen oder als bekannt ausgeklammerten Fehler. [Maschinenlesbares Ergebnis](pruefung.json). Auswahl mit Testarchitektur 2.0 in `avereth-engine/`, zuerst mit `--list`, anschließend mit `--json`.

```sh
node tools/test_profile.mjs quick -- stage_atlas stage_world stage_pocket stage_routes stage_road_pulse stage_voyage ap01_place_integrity stage_polish stage_living_browser ap10_trade_venue ap11_narrator_context --list
```

- Alle 107 Ortsvorlagen, zusammenhängende Viertel je Stadt, verdeckte Orte und alte Stadtverzeichnisse geprüft. In Alderwatch wurden alle fünf Standardgeschäfte besucht und ihre Angebote geprüft. Beim erneuten Besuch der Schmiede blieb der Händler derselbe.
- Lokales Chromium mit echten Atlas- und Bühnenkomponenten und kontrollierten Engine-Antworten. Die Bühne übernahm den Magic Shop in den Eingabeentwurf, ohne den Spielstand zu verändern. Nach einer separat bestätigten Ankunft zeigte die Handelstheke drei Stäbe. Dazu Tests für Quests, Raumpläne, Reiseunterbrechung, Umkehr, PULSE, Minimap und Navi.
- Offen bleiben der unabhängige Gegenreview und die persönliche Sichtung. Die Browserprobe deckt ausgewählte Orte ab. Es gab keinen vollständigen HUD-Durchlauf, keine historischen Batchläufe, keine Live-Provider- oder persönlichen SillyTavern-Tests.

## Bildschirmaufnahmen der Erstfassung

Die Bilder stammen aus dem Prüflauf auf `e41f9cfd2` vor der Korrektur der Adelsviertel. Die ersten sieben zeigen dieselbe Ashbridge-Kampagne. Das Fernreisebeispiel verwendet einen separaten Stand mit bekannten Wegpunkten. Ein Klick öffnet das Original.

| **Vor Ashbridge** | **Nach bestätigtem Stadteintritt** |
|---|---|
| [![Start vor Ashbridge](bilder/01-tor.jpg)](bilder/01-tor.jpg) | [![Ashbridge nach Eintritt mit sieben Vierteln](bilder/04-stadt.jpg)](bilder/04-stadt.jpg) |
| **Ashbridge March mit vier Teilgebieten** | **Copper Sedge mit Ashbridge March im Osten** |
| [![Region und Nachbarn](bilder/02-region.jpg)](bilder/02-region.jpg) | [![Neues Zentrum](bilder/03-region-wechsel.jpg)](bilder/03-region-wechsel.jpg) |
| **Market District mit fünf Standardgeschäften** | **Wechsel über die Brücke zum Guild District** |
| [![Marktviertel](bilder/05-markt.jpg)](bilder/05-markt.jpg) | [![Gildenviertel und Nachbarn](bilder/06-viertel.jpg)](bilder/06-viertel.jpg) |
| **Reise zum Magic Shop in 15 Minuten** | **Kronstraße nach Matwick in 175 Minuten** |
| [![Reise zum Laden](bilder/07-weg.jpg)](bilder/07-weg.jpg) | [![Fernreise mit Streckenübersicht](bilder/08-route.jpg)](bilder/08-route.jpg) |

**Handel nach bestätigter Ankunft in Ashbridge**

[![Geöffneter Magic Shop mit regulärem Sortiment](bilder/09-tresen.jpg)](bilder/09-tresen.jpg)
