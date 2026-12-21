# Narrator und Lore · OpenRouter in SillyTavern

**[Abschlussbericht und Empfehlung](ABSCHLUSSBERICHT.md)** · 21.12.2026 · W3 und vier experimentelle Erzählvarianten. 13 unabhängige Partien, 285 echte Spieleingaben, 4349 Ereignisse, **0,433745924 USD**. Codex spielte und wertete aus. OpenRouter übernahm ausschließlich Rollen des Spiels. Keine Gildenereignisse.

| Einstieg | Inhalt |
|---|---|
| [Spielvergleich](PILOT.md) · [Längere Verläufe](LANGSPIEL.md) · [Bühnenbilder](BUEHNE.md) | Welche Abenteuer kamen von selbst, wofür brauchte es eine Suche und was war wirklich spielbar? |
| [Historische Quellen](HERKUNFT.md) · [Versand unter W3](VERSAND-W3.md) · [Mechanische Grenzen](GRENZEN.md) | Kritische Prüfung der [vorigen Forschung und des Gegenreviews §6](../openrouter-20261221-open-world-gameplay/GPT_GEGENREVIEW.md) |
| [Varianten und Änderungen](VERSUCHE.md) · [Gegenprobe zu D](GEGENPROBE.md) | Vier einzeln gesicherte Commits, Vergleich der wirklich versandten Anweisungen und Risiken der Kürzung |
| [Erste Ankünfte](ANKUENFTE.md) · [Falsche Natter](NATTER.md) · [Banditenrolle](BANDIT.md) · [Übernahmeabbrüche](EXTRACTION.md) | Diagnose mit echten Einzelbelegen, abgegrenzten Teilstichproben und gesonderten Offline-Gegenproben |
| [Vorgehen und Nachrechnung](METHODIK.md) · [Testläufe](PRUEFUNGEN.md) · [Prüfsummen](SHA256SUMS) | Überprüfbare Abgrenzung von Spielerentscheidungen, Modellen und Zustand |

## Gleiche erste Wege

| Spielbericht | Stand | Klasse ab Startort | Dauer min:s | Spielzeit | Eingaben UI / Text | Stufe · EP verdient | Gold am Ende | USD | Belege |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| [Rain](kampagnen/Rain/Spielbericht.md) | W3 | Warrior · Ashbridge | 22:08 | 15 h 17 | 8 / 12 | 1 · 0 | 50 | 0,030317196 | [Archiv](kampagnen/Rain/) |
| [Brook](kampagnen/Brook/Spielbericht.md) | W3 | Mage · Alderwatch | 12:23 | 2 h 44 | 5 / 10 | 1 · 0 | 47 | 0,026419042 | [Archiv](kampagnen/Brook/) |
| [Regen](kampagnen/Regen/Spielbericht.md) | A | Warrior · Ashbridge | 15:13 | 6 h 33 | 7 / 11 | 1 · 0 | 47 | 0,030421742 | [Archiv](kampagnen/Regen/) |
| [Bach](kampagnen/Bach/Spielbericht.md) | A | Mage · Alderwatch | 12:49 | 5 h 20 | 9 / 7 | 1 · 0 | 46 | 0,023245946 | [Archiv](kampagnen/Bach/) |
| [Shower](kampagnen/Shower/Spielbericht.md) | B | Warrior · Ashbridge | 14:53 | 10 h 40 | 6 / 12 | 1 · 0 | 50 | 0,027969030 | [Archiv](kampagnen/Shower/) |
| [Ford](kampagnen/Ford/Spielbericht.md) | B | Mage · Alderwatch | 14:14 | 1 h 31 | 11 / 7 | 2 · 120 | 50 | 0,020536322 | [Archiv](kampagnen/Ford/) |
| [Moss](kampagnen/Moss/Spielbericht.md) | C | Warrior · Ashbridge | 14:09 | 1 h 59 | 5 / 12 | 1 · 0 | 54 | 0,027009092 | [Archiv](kampagnen/Moss/) |
| [River](kampagnen/River/Spielbericht.md) | C | Mage · Alderwatch | 16:20 | 2 h 45 | 6 / 9 | 1 · 0 | 50 | 0,024137300 | [Archiv](kampagnen/River/) |
| [Heath](kampagnen/Heath/Spielbericht.md) | D · später | Warrior · Ashbridge | 12:52 | 2 h 40 | 6 / 11 | 1 · 0 | 50 | 0,021282394 | [Archiv](kampagnen/Heath/) |
| [Grove](kampagnen/Grove/Spielbericht.md) | D · später | Mage · Alderwatch | 17:48 | 2 h 23 | 4 / 11 | 1 · 0 | 50 | 0,025388578 | [Archiv](kampagnen/Grove/) |

## Neue Kampagnen mit freiem Verlauf

| Spielbericht | Stand | Klasse ab Startort | Dauer min:s | Spielzeit | Eingaben UI / Text | Stufe · EP verdient | Gold am Ende | USD | Belege |
|---|---|---|---:|---:|---:|---:|---:|---:|---|
| [Hazel](kampagnen/Hazel/Spielbericht.md) | B | Rogue · Glassmere | 45:28 | 4 h 32 | 14 / 31 | 1 · 0 | 50 | 0,082962198 | [Archiv](kampagnen/Hazel/) |
| [Cliff](kampagnen/Cliff/Spielbericht.md) | D | Warrior · Ashbridge | 42:13 | 28 h 54 | 25 / 20 | 4 · 614 | 50 | 0,057318452 | [Archiv](kampagnen/Cliff/) |
| [Sedge](kampagnen/Sedge/Spielbericht.md) | D | Mage · Alderwatch | 25:21 | 6 h 57 | 12 / 14 | 1 · 0 | 50 | 0,036738632 | [Archiv](kampagnen/Sedge/) |

Die Dauer umfasst Hoststart, Spiel und Abschluss je Prozess. Mehrere Spiele liefen gleichzeitig. Die Spielzeit summiert gebuchte Minuten einschließlich Reise und Rast. Sedge endete mit dem Tod der Figur. Für längere Partien waren B und D ausgewählt, der spätere D-Vergleich wurde aus dem schon geschlossenen Sedge-Budget finanziert. UI / Text zählt hier nur abgesendete Eingaben einschließlich Erstellung. Im gesamten Bedienprotokoll stehen außerdem die lokalen Menüschritte.

## Ergebnisse und Originale

- [Alle Kampagnen](kampagnen/) enthalten den unveränderten ST-Chat, Originalprompts und Antworten in den Receiptjournalen, Originalevents, Tape, Preflight, lokale Spieleraktionen und die Ergebnisse der Wiederholung. [Dateierklärung](METHODIK.md)
- [Verläufe](auswertung/overview.tsv) · [Alle UI-Aktionen](auswertung/actions.tsv) · [Spieleingaben mit Folgen](auswertung/inputs.tsv) · [Orte und Herkunft](auswertung/orte.tsv) · [Route](auswertung/route.tsv) · [Gegenstände](auswertung/inventory.tsv) · [Figuren](auswertung/actors.tsv)
- [Untersuchte Wege](auswertung/wege.tsv) · [Gruppensummen](auswertung/gruppen.tsv) · [Erste Kontakte und Initiative](auswertung/antrieb/initiative.tsv) · [Kampfursprung](auswertung/antrieb/kaempfe.tsv) · [Kämpfe und EP](auswertung/fights.tsv) · [Suchaktionen](auswertung/searches.tsv) · [Fundorte](auswertung/sites.tsv)
- [Promptaufbau je Stand](auswertung/versand/) · [Gebietshinweise](auswertung/hinweise.tsv) · [Übernahme](auswertung/extraction.tsv) · [Hinweise auf der Bühne](auswertung/hud-hinweise.tsv) · [Erstkontakte](auswertung/ankunft.tsv)

## Abrechnung

660 eindeutige kostenpflichtige Generationen, 2 × comment, 255 × extract, 1 × forge, 220 × narrator, 8 × party_decision, 174 × plan. Alle bei Wafer mit z-ai/glm-5.3-flash. Lokale Spielerentscheidungen 0 USD. Tatsächlich verbraucht **0,433745924 USD** bei einem Hardcap von **2 USD**. Ausstehende Reservierungen 0 USD. Differenz zum Schlüsselverbrauch 0 USD. [Je Generation](auswertung/ledger.tsv) · [Kosten nach Rolle und Lauf](auswertung/costs.json) · [Abgleich der gemeinsamen Grenze](kosten/settlement.json) · [Vorher](kosten/before.json) · [Nachher](kosten/after.json)

Der kumulierte Schlüsselzähler hinkte den Einzelbelegen zunächst hinterher. Die [Abfrage um 07:30:47 UTC](kosten/zwischenstand.json) zeigte 26,165541321 USD, die [Abfrage um 07:33:23 UTC](kosten/zwischenstand-2.json) 26,201581523 USD. Um 07:39:42 UTC entsprach die Differenz zwischen 26,216399339 USD und 25,782653415 USD exakt der Summe aller Generationen. Der Kostenschutz verwendet laufend Reservierungen und Einzelbelege. Der Zähler dient nur zum abschließenden Abgleich.

Der Produktversuch bleibt auf [experiment/avereth-open-world-gameplay](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-open-world-gameplay) bei [D 8160e384](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8160e384630e703605bc9c7cef3ccafe6379b418). Die [reguläre Produktbasis A0 .334](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c) blieb unverändert. Review und Nutzerentscheidung stehen aus.
