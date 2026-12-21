# Avereth · D2 und die Übernahme erzählter Abenteuer

**21. Dezember 2026** · [Abschlussbericht und Empfehlung](ABSCHLUSSBERICHT.md) · [Bühnenbilder](BUEHNE.md) · [Kosten und Verfahren](METHODIK.md)

Ausgangspunkt war [D](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8160e384630e703605bc9c7cef3ccafe6379b418) mit dem [erweiterten Gegenreview](../openrouter-20261221-narrator-lore/GPT_GEGENREVIEW.md). Der Kandidat für den nächsten Review ist **[D2 + H auf 1e330921](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1e3309211466b9d48691230ccb8d039d1b879379)**. Experimente liegen auf [experiment/avereth-open-world-gameplay](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-open-world-gameplay). Auf main liegen die Forschung und die Verweise darauf. A0 und verbindlicher Kanon bleiben unverändert. Eine persönliche Spieltestfreigabe steht aus.

## Vier Abenteuer

| Spielerbericht | Von der ersten Reise bis zum letzten Stand | Rohchat mit der vollständigen gebuchten Folge | Abschnitte mit eigenen Originalanfragen und Antworten |
|---|---|---|---|
| [Pike](kampagnen/Pike/Spielbericht.md) | Die Schleime unter der Mühle und das Abwasser der Gerberei | [M0–32](kampagnen/PikeR/tape.jsonl.gz.raw.jsonl.gz) | [Pike](kampagnen/Pike/) · [PikeR](kampagnen/PikeR/) |
| [Iris](kampagnen/Iris/Spielbericht.md) | Der alte Keiler, die kalte Tür und ein beinahe bezahlter Räuber | [M0–48](kampagnen/IrisR/tape.jsonl.gz.raw.jsonl.gz) | [Iris](kampagnen/Iris/) · [IrisR](kampagnen/IrisR/) |
| [Wren](kampagnen/Wren/Spielbericht.md) | Der Weg in die Fänge von Boss Plumb und die Flucht mit Wynne | [M0–77](kampagnen/WrenRRR/tape.jsonl.gz.raw.jsonl.gz) | [Wren](kampagnen/Wren/) · [R](kampagnen/WrenR/) · [RR](kampagnen/WrenRR/) · [RRR](kampagnen/WrenRRR/) |
| [Cairn](kampagnen/Cairn/Spielbericht.md) | Vom bergauf fließenden Wasser bis zum neunten Schlüssel | [M0–45](kampagnen/Cairn/tape.jsonl.gz.raw.jsonl.gz) | [Cairn](kampagnen/Cairn/) |

Die ersten beiden Figuren starben. Die letzten beiden Spielstände enthalten je eine weitere eigene Handlung ohne anschließende Erzählung nach HTTP 429. Die neun Segmente gehören zu vier Kampagnen. M zählt Chatnachrichten ab null. Die [Tabelle der Bedienschritte](auswertung/actions.tsv) verbindet Gespräch, Segment und UI-Schritt.

## Vom Spielzug zum Beleg

* **Ausgangslage** · [Architektur und Altlasten](AUSGANG.md) · [Regie und Populationen](bericht-regie/REGIE.md) · [Gegnerinitiative und Drittkampf](bericht-gefahr/GEFAHR.md) · [Ziele](bericht-ziel/ZIELBINDUNG.md) · [Atlas, Flucht und Handel](bericht-anschluss/README.md)
* **Extractor** · [Anfragen, Reasoning, Kosten und Vergleich](EXTRACTOR.md) · [Originale und Experimente](labor/) · [vorab gewählte Kriterien](bericht-referenz/SOLL.md) · [144 Bewertungen](bericht-referenz/WERTUNG.tsv) · [Auswertung](bericht-referenz/AUSWERTUNG.md) · [L8-Antworten auf dem Schlussstand](cross/index.json)
* **Spielzustände** · [Zusammenfassung](auswertung/overview.tsv) · [Spielereingaben](auswertung/inputs.tsv) · [Orte und Herkunft](auswertung/orte.tsv) · [tatsächliche Regieanfragen](auswertung/regie.tsv) · [Übernahmen und Ablehnungen](auswertung/uebernahme.tsv) · [Kämpfe](auswertung/fights.tsv) · [erste Aktionen](auswertung/initiative.tsv)
* **Risikofälle** · [Gegenprobe](Gegenprobe.md) · [Kapitulation](bericht-iris/README.md) · [falsches Angriffsziel](bericht-ziel/HANDLES.md) · [Erinnerung an eine Trennung](bericht-anschluss/TRENNUNG.md)
* **Kontrolle** · [Stände und Tests](PRUEFUNGEN.md) · [Release](diagnostik/release.log) · [isolierte ST-Abnahme](diagnostik/smoke/report.md) · [Abrechnung](kosten/settlement.json) · [Prüfsummen](SHA256SUMS)

Die überprüften Einzelbelege ergeben 0,172418854 USD. Der Nutzungszuwachs des Schlüssels beträgt 0,173558602 USD. Die Differenz ist offen. Die [Abrechnung einschließlich der Vorbehalte](METHODIK.md) bleibt deutlich unter 2 USD. Alle Spielerentscheidungen und die Bewertung stammen von Codex. Für die Offline-Prüfung genügt im Berichtsordner `python3 werkzeuge/check.py`.
