# Avereth · Open World Gameplay

21.12.2026 · [Abschlussbericht aus Spielersicht](ABSCHLUSSBERICHT.md) · [Technische Befunde](BEFUNDE.md) · [Versuchsfolge](EXPERIMENTE.md) · [Spielweise und Bühnenbilder](METHODIK.md)

**Neun neu begonnene Abenteuer auf der SillyTavern-Bühne.** Auf den beiden letzten Fassungen gelangen geplante Gruppenjagden, der Angriff auf benannte Lager, ein zweiter Anlauf gegen einen verwundeten E-Gegner und ein Ausflug in einen neuen Dungeon. Am meisten gewannen die Abenteuer, wenn eine eigene frühere Entscheidung am nächsten Tag noch Folgen hatte. Die Rettung eines zurückgebliebenen Gefährten blieb offen.

[Atlas und Reisezeit](bilder/Ash/M4-S14.png) · [Der Meister in Raum fünf](bilder/Flint/M96.png) · [Wiederkehr nach The Waterglass](bilder/Kite/M100.png) · [Am Biberbau](bilder/AshB/M88.png) · [Remy und neun Goblins](bilder/Briar/M84-S175.png)

**Getrennter Entwicklungsstand.** [W3 auf dem Arbeitszweig](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-open-world-gameplay) · [Diff ab A0 .334](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c...0a7a7dac270bbda863cd9c6cc88c7d8a0336babe). Die fünf gespielten Stände tragen dieselbe Versionsnummer. Commit und Quellhash unterscheiden sie. Keine Integration, keine Produktfreigabe. Gegenreview und Nutzerentscheidung stehen aus.

## Die Partien

Der Name führt zum persönlichen Bericht, die Fassung zu den Originalen. Spieldauer in Stunden und Minuten, Echtzeit einschließlich Entscheidungen und Unterbrechungen in Stunden, Minuten und Sekunden. Die Laufzeiten überschneiden sich. Die Spalte UI/Text zählt die an das Spiel abgesendeten Eingaben. XP sind im Lauf gewonnen, Gold ist der Endbestand bei je 50 G Startgeld.

| Spieler | Stand | Klasse ab Startort | Echtzeit | Spielzeit | UI/Text | Stufe | XP | Gold | Kämpfe | Aufrufe | USD |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| [Basalt](kampagnen/Basalt/Spielbericht.md) | [.334](kampagnen/Basalt/) | Krieger · Ashbridge | 0:08:03 | 6:46 | 8/1 | 1 | 0 | 50 | 1 | 15 | 0,009555282 |
| [Lore](kampagnen/Lore/Spielbericht.md) | [P](kampagnen/Lore/) | Magier · Alderwatch | 0:17:52 | 4:54 | 8/12 | 3 | 300 | 52 | 1 | 41 | 0,030668724 |
| [Scout](kampagnen/Scout/Spielbericht.md) | [W1](kampagnen/Scout/) | Schurke · Glassmere | 0:08:57 | 4:23 | 13/0 | 4 | 660 | 50 | 3 | 8 | 0,005848984 |
| [Ember](kampagnen/Ember/Spielbericht.md) | [W2](kampagnen/Ember/) | Krieger · Ashbridge | 1:05:22 | 60:19 | 57/14 | 5 | 1.408 | 17 | 9 | 93 | 0,068617272 |
| [Flint](kampagnen/Flint/Spielbericht.md) | [W2](kampagnen/Flint/) | Magier · Alderwatch | 1:03:00 | 32:25 | 39/28 | 6 | 1.530 | 70 | 7 | 117 | 0,087164320 |
| [Kite](kampagnen/Kite/Spielbericht.md) | [W2](kampagnen/Kite/) | Schurke · Glassmere | 0:55:56 | 48:16 | 47/13 | 9 | 3.730 | 115 | 6 | 85 | 0,063002348 |
| [Reed](kampagnen/Reed/Spielbericht.md) | [W2](kampagnen/Reed/) | Magier · Alderwatch | 0:51:48 | 6:02 | 23/31 | 3 | 330 | 52 | 3 | 113 | 0,085883624 |
| [Ash](kampagnen/Ash/Spielbericht.md) | [W3](kampagnen/Ash/) | Schurke · Glassmere | 0:47:14 | 9:31 | 24/20 | 3 | 540 | 42 | 4 | 86 | 0,064822476 |
| [Briar](kampagnen/Briar/Spielbericht.md) | [W3](kampagnen/Briar/) | Krieger · Ashbridge | 0:42:30 | 21:40 | 33/9 | 5 | 1.110 | 34 | 4 | 59 | 0,045336584 |

**1.460 vollständige Bedienschritte, 380 Spieleingaben** einschließlich Erschaffung und einer zusätzlichen Eingabe im Rohchat von Reed. 252 über die UI, 128 mit Text. Insgesamt 769 Nachrichten und 6.248 Zustandsereignisse, ohne doppelte Zählung geladener Verläufe. 38 Kampferöffnungen, darunter 24 gegen mehrere Gegner. 0 Gildenereignisse. Spieler und Auswertung lagen bei Codex.

**Sieben reguläre Enden mit Reload.** [EmberB](kampagnen/EmberB/) setzt Ember nach einem Klick-Timeout fort, [AshB](kampagnen/AshB/) setzt Ash nach einer veralteten Ansicht fort. Jeweils identischer gespeicherter Ausgangszustand mit gekürztem Restbudget. Basalt endete nach einem Bedienfehler, Reed nach zwei leeren Antworten im letzten Einkauf. Der abschließende Pfeilkauf ist unbestätigt. Die [Abweichungen](METHODIK.md) sind Teil des Ergebnisses.

## Kartenorte und Entdeckungen

Die [Wege](auswertung/route.tsv) und das [Ortsverzeichnis](auswertung/orte.tsv) unterscheiden pro Spiel 17 Einträge aus dem Grundbestand, 14 weitere bekannte Atlasgebiete und 24 tatsächlich betretene Antwortorte ohne eigenen Atlasschlüssel. Bei 6 dieser Antwortorte ist eine Rückkehr belegt. Hinzu kommen 3 Lagerbesuche in zwei unterschiedlichen regional vorbereiteten Lagern, ein aus einer vorbereiteten Spur entstandener Dungeon und dessen fünf Räume. Die [Besatzungen](auswertung/sites.tsv) führen auch die Gegner und weitere Besuche auf. Die Zuordnung beschreibt die Herkunft eines Spielorts, keine Zählung neuer Abenteuer.

## Budgetabschluss

**0,460899614 USD von 3 USD** für den gesamten Auftrag. 617 eindeutige Provider-Generationen mit 8.265.034 Tokens. Ausschließlich `z-ai/glm-5.3-flash` über Wafer in den im [Kostenabgleich](kosten/settlement.json) genannten Spielrollen. 0 USD für Spieler, 0 USD für Auswertung, 0 USD offen. Die [Nutzung vorher](kosten/before.json) und [nachher](kosten/after.json) ergibt exakt die Summe der [Einzelbelege](auswertung/ledger.tsv), einschließlich der beiden leeren Antworten. Die zusammen vergebenen Limits lagen bei 2,96 USD. Die älteren .334-Vergleichspartien sind ein eigener Auftrag.

## Nachweise

- [Auswertung und Feldbedeutungen](auswertung/README.md) · [Übersicht](auswertung/overview.tsv) · [Variantenvergleich](auswertung/vergleich.json) · [Kosten nach Rolle und Lauf](auswertung/costs.json)
- [Bedienentscheidungen](auswertung/actions.tsv) · [Spieleingaben](auswertung/inputs.tsv) · [Suche](auswertung/searches.tsv) · [Kämpfe](auswertung/fights.tsv) · [Gegnerherkunft](auswertung/foes.tsv) · [Inventar](auswertung/inventory.tsv)
- [Originalarchive](kampagnen/) mit vollständigem ST-Chat in `tape.jsonl.gz.raw.jsonl.gz`, Aufrufjournal in `tape.jsonl.gz.raw.jsonl.receipts.gz`, Runner-Aufnahme in `tape.jsonl.gz` und Eventexport in `auswertung/events.json.gz`. Die Fortsetzungen enthalten auch den vorherigen Chat.
- [Diagnostik und Testprotokolle](diagnostik/) · [Bühnenbilder](bilder/) · [Offline-Prüfung](werkzeuge/check.py) · [SHA-256-Verzeichnis](SHA256SUMS)
