# 01 · Ausgangsarchitektur und tatsächliche Promptzusammensetzung

Stand: Baseline `6a32b6ca` (Engine 4.3.0-c.6.6.298, Erzählervertrag 4.3.0-c.6.6.295, Planner `plan-c1.0-atlas`,
Extractor `extract-6.3-atlas`). Datengrundlage sind die vier UI-Naturkampagnen der Phase II-B
(`testrun_10b/openrouter-20261216-ui-naturtest/kampagnen/{ivo,linn,mara,pilot}.gz`): 112 erzählte Züge mit den
vollständigen Originalanfragen und -antworten aller Rollen.

**Wichtig:** Die Aufzeichnungen enthalten die Engine-Anfragen, aber nicht die von SillyTavern zusammengesetzte
Erzähleranfrage. Diese wurde offline mit dem echten Engine-Code und den ST-Einstellungen der Kampagne nachgebaut
(`werkzeuge/analyse/capture.mjs`); der nachgebaute Verlauf ist für alle 112 Züge **bytegleich** mit dem
aufgezeichneten (`werkzeuge/experimente/check_history.mjs`). Rohdaten: `daten/narrator_promptzusammensetzung.txt`,
`daten/extractor_planner_promptzusammensetzung.txt`.

## 1. Rollen und Aufrufe

| Rolle | Aufrufe in II-B | Zweck | Prompt (Median) | Ausgabe (Median, Original) |
|---|---:|---|---:|---:|
| Narrator | 112 | Prosa des Zuges über SillyTavern (Preset, World Info, Karte, Verlauf, Engine-Block) | 13.518 Token | ≈ 430 Token |
| Extractor | 112 | JSON-Lines-Fakten aus der Prosa | System 38.199 + Nutzer 11.544 Zeichen ≈ 12.300 Token | ≈ 340 Token |
| Planner | 41 | Befehle aus der Spielernachricht (nur wenn die Nachricht nicht lokal aufgelöst wird) | System 52.533 + Nutzer 8.843 Zeichen ≈ 15.500 Token | ≈ 55 Token |
| Forge | 1 | Charakterschmiede | ≈ 1.500 Zeichen | – |
| Party Decision | 1 | Gefährtenentscheidung | ≈ 1.100 Zeichen | – |

Strukturierte Rollen gehen über `v4Llm` an `/api/backends/chat-completions/generate` mit `custom_include_body`
(YAML). Der ST-Server ergänzt den Schlüssel; Avereth sieht ihn nie. Der Narrator läuft über die normale
ST-Erzeugung; Avereth setzt den Engine-Block per `setExtensionPrompt` (Tiefe 0) und sieht die fertige Anfrage im
Ereignis `CHAT_COMPLETION_SETTINGS_READY`.

## 2. Narrator: woraus die 13.500 Token bestehen

| Teil | Median Zeichen | p90 | ≈ Token | Anteil |
|---|---:|---:|---:|---:|
| Erzählervertrag (Charakterkarte) | 39.279 | 39.279 | 8.571 | **63,4 %** |
| Engine-Block | 11.267 | 14.525 | 2.459 | **17,8 %** |
| Verlauf (4 Züge wörtlich, Median 7 Nachrichten) | 5.124 | 6.377 | 1.118 | 7,9 % |
| Lore (World Info) | 3.908 | 5.564 | 853 | 6,3 % |
| Stil (Preset main) | 2.235 | 2.235 | 488 | 3,6 % |
| Ausgabeformat (Preset) | 599 | 599 | 131 | 1,0 % |

Gemessen 4,58 Zeichen je Token. Der Vertrag ist konstant und bei jedem Zug vollständig dabei, unabhängig davon, ob
gekämpft, gehandelt, gesucht oder nur gereist wird.

### Engine-Block (Anteile am gesamten Engine-Block über alle 112 Züge)

| Abschnitt | in N von 112 | Median ≈ Token | Anteil | Einordnung |
|---|---:|---:|---:|---|
| `RELEVANT` (Erinnerung) | 106 | 488 | 15,4 % | nützlich; wiederholt teils Verlaufszitate |
| Questregeln (`QUEST PLAY` …) | 76 | 364 | 10,5 % | Schutzregel; überschneidet sich begrifflich mit `QUEST FRICTION` im Vertrag |
| `RESOLVED` (gebuchte Ergebnisse) | 112 | 244 | 9,2 % | unverzichtbar |
| `REPORT`/`OUTPUT` | 112 | 158 | 6,2 % | immer gleich, doppelt zum Preset-Ausgabeformat |
| Spielfigur | 112 | 110 | 4,7 % | unverzichtbar |
| Dungeon | 28 | 372 | 3,7 % | situativ, korrekt gegatet |
| `FREE HELP` | 107 | 98 | 3,7 % | steht ebenso im Extractor |
| NSC kompakt | 60 | 140 | 3,5 % | nützlich |
| Weltpopulationen | 72 | 90 | 3,3 % | in Städten oft irrelevant |
| `PRIVATE RECALL` (Versprechen, Bitten) | 58 | 164 | 3,2 % | nützlich (personen- und ortsgebunden) |
| Gildenregeln | 53 | 157 | 2,9 % | durch `QUEST_RE`/bekannte Quest fast immer aktiv |
| `NEW NAMES` | 100 | 81 | 2,8 % | Schutzregel |
| übrige 30 Abschnitte | – | – | < 2,6 % je | meist situativ und korrekt gegatet |

### Redundanzen, Lücken und Widersprüche (Einzelbefunde)

Untersucht an ivo:302, ivo:288 und Stichproben aller Kampagnen (`beispiele/narrator_ivo288_originalanfrage.json`):

- **Mehrfachnennung derselben Person:** Lisbet Keeling steht in ivo:302 an vier Stellen (Gesprächspartner,
  NSC kompakt, `RELEVANT`, `PRIVATE RECALL`). Padrigs Versprechen erscheint dreimal. Das ist kein Tokenproblem
  (wenige hundert Zeichen), aber es gewichtet Nebensachen hoch.
- **Erinnerung wiederholt den Verlauf:** `RELEVANT` zitiert Szenen, die noch wörtlich im 4-Zug-Verlauf stehen
  (der `recentTurns`-Ausschluss greift nur für die Erinnerungsereignisse, nicht für deren Zitate).
- **Situativ irrelevante Blöcke:** vollständige Beuteregeln bei einer Reise, Weltpopulationen in der Stadt,
  Gildenregeln in 109 von 112 Zügen.
- **Sprachmischung und Ausrüstung:** deutscher `LOCAL SETTING`-Text im englischen Block (= AP-11); Präsenzliste
  nennt bei Personen Ausrüstung (Armbrust), bei Alaric Stab und Roben – die Prosa verwechselt das gelegentlich
  (= AP-20, Parallelstrom).
- **Doppelte Ausgaberegel:** Der `REPORT`/`OUTPUT`-Abschnitt (158 Token) wiederholt das Preset-Ausgabeformat.
- **Lücke Systemzüge:** In 30 von 112 erzählten Zügen (26,8 %) lag unmittelbar davor mindestens ein
  zustandsändernder Systemzug (Annehmen 11, Punkte verteilen 6, Auswahl senden 4, Namen/Gebühr 4, Rast 2,
  Beseitigen 2, Klassenwahl, Vertragsannahme per Klick, Verkaufen 1), der im Verlauf fehlt (`is_system`).
  Das ist AP-04 des Parallelstroms; hier nur quantifiziert (`daten/ap04_systemhandlungen.txt`).

### Schutzregel, nützlich, redundant, irrelevant

Kürzer ist nicht automatisch besser. Die Blindbewertung (05) zeigt: Wer Vertragsmodule entfernt, verliert vor allem
**Engine-Treue** (drei Fälle mit Engine-Note ≤ 2 nur in Variante B). Die Vertragsmodule sind überwiegend
**Schutzregeln**, die das Modell auch dann diszipliniert halten, wenn ihr Anlass gerade nicht vorliegt
(z. B. „keine Beute erfinden“ in einer Szene ohne Kampf). Echte Redundanz ist klein: `REPORT`/`OUTPUT` (≈ 160 Token),
Doppelnennungen in `RELEVANT` und Präsenzlisten, Weltpopulationen in Städten.

## 3. Extractor

Systemprompt 38.199 Zeichen, bei allen Aufrufen identisch. Nutzerteil (Median 11.544 Zeichen):

| Abschnitt | in N von 112 | Median Zeichen | Anteil Nutzerteil |
|---|---:|---:|---:|
| `REPLY` (die zu lesende Prosa) | 112 | 1.656 | 14,8 % |
| `GEAR MARKET` | 112 | 1.148 | 10,5 % |
| `PLACES` | 112 | 1.140 | 10,1 % |
| `OBJECTS` | 112 | 960 | 9,9 % |
| `BOARD` | 33 | 3.240 | 8,7 % |
| `COMPLETED TODAY` | 75 | 1.125 | 6,9 % |
| übrige 22 Abschnitte | – | – | je < 5,3 % |

`GEAR MARKET` steht in allen 112 Aufrufen, obwohl der Planner ihn bereits stufenweise (`gearMarketHint`) erhält.
Das ist der einzige deutliche Kandidat für situatives Gating im Extractor (≈ 250 Token).

## 4. Planner

Systemprompt 52.533 Zeichen (zwei Varianten), Nutzerteil Median 8.843 Zeichen; Ausgabe sehr kurz (Median 55 Token).
Auf Featherless bestimmt bei 55 Token Ausgabe die Vorbefüllung (Prefill) des langen Systemprompts die Zeit; ohne
Prompt-Caching auf Featherless wäre eine Kürzung hier wirksamer als beim Narrator – aber sie berührt die
Befehlssicherheit. Im Experiment nicht verändert (verworfen, siehe 02).

## 5. Vorhandene Langzeiterinnerung (nicht ersetzt, nur geprüft)

Die bestehende Erinnerung ist bereits identitäts- und ortsgebunden und deterministisch:

- Abruf gewichtet Entität 3, Ort 1,5, Quest 1,5, Aktualität 0,5 × 0,99^Alter, Wichtigkeit 2, Wortnähe 2, Beziehung 1.
- `privateRecall` hebt Versprechen und Bitten der anwesenden Personen bzw. am Erinnerungsort hervor.
- Ereignisse der letzten wörtlichen Züge werden ausgeschlossen (`recentTurns`).
- Gebuchte Weltfakten stehen getrennt im Engine-Block und haben Vorrang.

Der beobachtete Schwachpunkt sind nicht fehlende Erinnerungen, sondern Wiederholungen (siehe oben) und die
fehlenden Systemzüge (AP-04). Eine Zusammenfassungsschicht wurde deshalb nicht gebaut (siehe 02, verworfen).
