# M4 – Build .274: Charakterentwicklung, Lernen, Zahlkarte, Umgebung und Dungeonkarte (Abnahme 30.11.2026)

Meilenstein M4 des [UI-Masterplans](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) umfasst die Etappen E8 (Aktionskatalog §3.4–§3.7) und E9 (Masterplan §6.8). Grundlage sind D3, F5, F8 und GPR3. Vorgänger: [M3, Build .273](../abnahme_273/M3_ABNAHME_273.md).

**Ergebnis:** Technisch abgenommen als Zwischenstand, gezielt nach der vereinbarten Strategie: Node-Suite 3778/3778, beide Replay-Korpora ohne Änderung, 19 Host-Modi auf SillyTavern 1.19.1 (13 aus dem begonnenen vollen Lauf, 6 gezielt für die berührten Bereiche einschließlich `growth274`). Der adversariale Review vor dem Push fand in .274 Fehler (unter anderem entschied der Planner im gemischten Modus beim Lernen über Lehrer und Ziel), die erst im Endstand .275 behoben sind ([Gesamtabnahme §3](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push)). .274 ist ein technischer Rücksetzpunkt, keine Spielversion.

## Commits (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`)

| Commit | Inhalt |
|---|---|
| [5705630a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5705630a07a78b876653adf2813ea218782ece57) | E8–E9 mit Host-Smoke `growth274`; Version 4.3.0-c.6.6.274 |

Produktstand .274 = 5705630a. Diff gegenüber .273: [diff_273_274.diff](diff_273_274.diff).

## Umgesetzt

**E8 – Entwicklung, Lernen, Attributpunkte, Zahlkarte, Umgebung.**
- Typisierte Züge `development.accept {offer, replace}` und `development.decline {offer}`. Sie gelten für Passive, Skills und deren Evolution sowie für die Optionen der E-Klassenwahl. Die Antwort ist endgültig; der Bereich fragt deshalb ein zweites Mal.
- Typisierte Züge `study {learn, material, minutes|until}` und `train {learn, teacher, minutes|until}`: die Aktivität des Planners mit ihrer Dauer. Lernen ist immer ein erzählter Zug und nie eine Systemaktion, denn nur der Zugpfad gewährt, was Lernen einbringt.
- Jede dieser Auswahlen prüft ihr Handler vorab auf einer privaten Kopie. `previewCommand` gibt dem Handler jetzt denselben Kontext wie `commandSequence`, ohne PULSE und ohne Würfel.
- Bereich „Charakter“:
  - Angebote mit „Annehmen…“ und „Ablehnen…“ und zweiter Frage in derselben Zeile. Bei vollen Passive-Plätzen ist das abzugebende Passive zu wählen.
  - Die Klassenoptionen, dazu „Später“ für die Klassenwahl.
  - Freie Attributpunkte über Zähler und ein einziges atomares `#assign` nach zweiter Frage.
  - „Lernen und Üben“ mit Dauer (Ziele, Handbücher, anwesende Lehrer, Skills, Grundwerte) als Entwurf.
- Statusleiste: Eine offene Zahlkarte dieses Zuges und Orts bietet „Bezahlen…“ an. Nach der zweiten Frage wird genau `#pay <id>` gesendet; es gelten die Regeln der Karte.
- Bereich „Anwesende“: Ein bekanntes Hindernis oder Merkmal bietet „Versuchen…“ und „Untersuchen…“ als Entwurf mit eigenen Worten an. Verborgenes wird nicht gelistet.

**E9 – Dungeonkarte (F8).**
- Die Karte stammt aus derselben Quelle wie `#map`: bekannte Räume, Ausgänge ohne verborgene Wege, besuchte Räume, Ebenen und der Standort. Verborgenes wird nicht gelesen.
- Der Rückweg führt nur über Räume, in denen Alaric stand. Eine Sperre erscheint nur, wenn ihr Merkmal nicht verborgen ist. Der unerforschte nächste Schritt hängt nur an seinem Standort; er ist die Reiseoption aus „Wege & Ziele“.
- Ein Schema je Ebene ohne Bibliothek und ohne behauptete Geometrie. Die Liste ist die zugängliche Entsprechung. Der Reiter „Karte“ erscheint nur im Dungeon. Ein Knoten ist die Reiseoption dieses Orts (Klick oder Enter).

**Spielmechanisch relevante Punkte** (Masterplan §5.7): keine neue Regel. Annahme, Ablehnung, Lernen und Training buchen über ihre bestehenden Handler genau das, was der geplante Befehl bucht. Die Zahlkarte zahlt über das bestehende `#pay`, die Karte liest nur Bekanntes.

## Prüfung

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (.274) | 3778/3778 |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert |
| Modernes Replay (298 Fälle) | 0 geändert |
| UI-Tests M4 (`tests/ui/e8_growth`, `e9_map`) | 10/10; alle UI-Tests 76/76 |
| Hostabnahme ST 1.19.1, 19 Modi einschließlich `growth274` | bestanden bis auf die fünf veralteten Prüfungen (A) und einen zufälligen Autosave-Seitenfehler (C); Einzelheiten unten |

**Gleichheits- und Geheimhaltungsproben:**
- `e8_growth`: Annahme und Ablehnung einer Skill-Evolution sowie die Wahl der E-Klasse buchen als typisierter Zug dasselbe wie der geplante Befehl, ohne Planneraufruf. Ebenso Üben eines Skills und Training eines Grundwerts mit Zeit und Fortschritt.
- Gegenproben: ein verschwundenes Angebot, ein Kampf, eine fehlende Quelle, keine Dauer. Die Vorschau ändert den Zustand nicht.
- Attributpunkte sind ein atomares `#assign` ohne Modellaufruf. Eine Zahlkarte wird mit genau `#pay <id>` bezahlt und ist danach geschlossen.
- `e9_map`: Die Karte nennt dieselben Räume und Wege wie `#map`. Sie bleibt gleich, wenn verborgene Merkmale, verborgene Wege, unbekannte Räume, eine verborgene Sperre oder die eigenen Dungeondaten geändert werden. Der Rückweg führt über besuchte Räume, der unerforschte Schritt hängt nur am Standort. In einem älteren Gebäude mit erzählten Räumen zeigt die Karte nur Bekanntes.

**Werkzeugstand der Hostabnahme.** Der Lauf nutzte den Arbeitsbaum von 5705630a. `trade_hud_smoke.mjs` wurde vor seinem Modus durch die Fassung aus [230aa24a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/230aa24a629635ca757c2c90aa97db0a9deb86ed) ersetzt; sie misst den Kontrast der Mengenfelder, siehe [M2-Bericht](../abnahme_272/M2_ABNAHME_272.md). Das Produkt ist unverändert.

**Hostabnahme im Einzelnen** (ST 1.19.1, isolierte Sandbox, Mockprovider):

| Modus | Ergebnis | Bemerkung | Lauf |
|---|---|---|---|
| standard | 393/398 | die fünf veralteten Prüfungen (A) | voller Lauf |
| failsoft | 398/404 | die fünf veralteten Prüfungen (A); Seitenfehler (C) | voller Lauf |
| base | 26/26 |  | voller Lauf |
| host_contract | 46/46 |  | voller Lauf |
| party217 | 66/66 |  | voller Lauf |
| extractor261 | 28/28 |  | voller Lauf |
| host_cost | 28/28 |  | voller Lauf |
| prompt_prefix | 28/28 |  | voller Lauf |
| board_reference | 50/50 |  | voller Lauf |
| user07_camp | 32/32 |  | voller Lauf |
| user07_world | 78/78 |  | voller Lauf |
| user07_board_hud | 125/125 |  | voller Lauf |
| journey208 | 75/75 |  | voller Lauf |
| growth274 | 50/50 |  | gezielt |
| hub272 | 46/46 |  | gezielt |
| travel271 | 52/52 |  | gezielt |
| action_finance | 36/36 |  | gezielt |
| trade_hud | 42/42 |  | gezielt |
| action_hud | 68/68 |  | gezielt |

„voller Lauf“: Modus aus dem begonnenen vollständigen Lauf. „gezielt“: Modus der von M4 berührten Bereiche, einzeln gefahren, nachdem der Auftrag die Abnahme der Zwischenstände auf gezielte Prüfungen umgestellt hatte; die noch nicht gestarteten übrigen Modi entfielen. Vollständig mit allen Modi abgenommen ist der Endstand .275.

(A) Die fünf veralteten Prüfungen aus npc169/npc172 (Fassung der Ankunftskarten vor .267) scheitern auf jedem Build gleich, auch auf .270; siehe [E0](../abnahme_271/E0_ST_1191.md).

(C) Ein zufälliger Seitenfehler des SillyTavern-Autosaves („Stale origin or records before write“): Der Speicherschutz der Engine weist einen veralteten Schreibvorgang ab, Daten gehen nicht verloren. Bekannt seit E0, auf 1.19.0 und 1.19.1 gleich.

**Screenshots:** [Attributpunkte verteilen](shots/growth274_sheet_assign_1180.jpg) · [Angebot annehmen](shots/growth274_sheet_accept_1180.jpg) · [Zahlkarte](shots/growth274_payment_1180.jpg) · [Dungeonkarte, 1180 px](shots/growth274_map_1180.jpg) · [dieselbe, 760 px](shots/growth274_map_760.jpg)

## Bekannt und offen

- Persönlicher Spieltest und Produktfreigabe stehen aus.
