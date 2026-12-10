# Zielkorpus der Architekturtransformation (Paket 1)

Fachplan `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13.9 (Paket 1, Schritt 1–2) und §13.10.3 Stufe 1 auf `main`. Wiederverwendbar für die Pakete 2–5.

| Datei | Inhalt |
|---|---|
| `cases.json` | 44 Originalausgangspunkte: Lauf, Eingabe, Folgeeingabe, Fehlerklasse, P/D/V/S, Zielpaket, Spielerabsicht, Legitimität, A0-Befund der natürlichen Blindlesung bzw. Codex-Gegenprüfung, Zielverhalten, Münzwörter |
| `originals/<Lauf>.json.gz` | unveränderte Originale von `main` (`testrun_10b/…/chat.jsonl.xz` vollständig, aus `chat-completions.jsonl.xz` nur die Antworten der Korpus- und Folgeeingaben, ohne aufgezeichnete Anfragen), mit SHA-256 der Quelldateien |
| `a0_baseline.json` | Ausgangsmessung auf A0 `851f6278` im bisherigen Münzsystem: aufgezeichnete und nachgespielte Projektion, Folgezug auf dem neuen Zustand, gesendeter Kontext und sein geografischer Anteil |
| `klassifikation.json` | Deltatypen, Ablehnungsregeln und Testdateien nach P/D/V/S; Tests nach Dateiname und Inhalt (heuristisch, vor jedem Entfernen einzeln prüfen) |
| `assessment_arch5.json` | Bewertung aller 44 Fälle nach §13.10.1 am Endstand der Architekturtransformation, korrigiert in der Korrekturrunde 1 (Produkt `b7e4dc9a`, gleich bewertet an `b1436de0`; die Werte von Paket 5, `720e7466`, stehen unter `paket5`): Kategorie, Ursache (Engine oder aufgezeichnete Modellantwort), P-, D- und V-Befund, Folgezug, Wiederherstellung, NPC-/Ortskontinuität, Einfluss der Gebietsüberführung; dazu die Maschinenbewertung beider Läufe (`--gold`, `--gold --areas`). Fallzählungen, keine Quoten: eine Regressionsprobe auf alten Antworten, keine Erfolgsmessung des neuen Vertrags |

Befehle im Ordner `avereth-engine`:

```bash
node tools/corpus/run.mjs --out <ergebnis.json>                 # Korpus auf diesem Build
node tools/corpus/run.mjs --engine <anderer Build> --case <id>  # einzelner Fall auf einem anderen Checkout
node tools/corpus/run.mjs --gold                                # Münzwörter des bisherigen Systems wertgleich als Gold (nach Paket 1C)
python3 -I tools/corpus/import_originals.py <main-Checkout>     # Originale erneut importieren
```

Der Runner spielt jede Eingabe mit den aufgezeichneten Modellantworten nach (kein Provider, keine Kosten), hängt die nachgespielte Antwort an und spielt die Folgeeingabe auf dem neuen Zustand. `exact` vergleicht nur die Projektion der Korpuseingabe mit dem aufgezeichneten Original; ob eine Abweichung erwünscht ist, entscheidet `expect` im Manifest.

**Auswertung nach §13.10.1 (`assessment`, seit Arch-Paket 2, GPT-P1-05).** Je Fall und in der Zusammenfassung zählt der Runner, soweit die Daten es tragen:

- legitime Handlung (`legit` im Manifest);
- unmittelbarer Erfolg, richtige und falsche Ablehnung und P-Fehlbuchung;
- Wiederherstellungsgelegenheit und Wiederherstellung;
- Kontinuität (die Folgeeingabe läuft auf dem neuen Zustand);
- fehlende Aufzeichnung (der Build ruft eine Rolle, die das Original nicht hat) und nicht mehr passende Aufzeichnung (aufgezeichnete Antworten, die der Build nicht mehr abruft).

Grundlage ist die Maschinenprüfung `check` eines Falls. Sie steht nur dort, wo `expect` eindeutig ist, und prüft nur P-Folgen:

- `coin`: genaue Änderung im Zug;
- `membership`;
- `keeps` und `not_gains`: Gegenstände nach Namenswort;
- `chain_coin`: genaue Änderung über Zug und Folgezug.

D- und V-Folgen beurteilt sie nicht. Fälle ohne `check`, mit `not_measurable` (Begründung im Manifest), mit gescheiterter aufgezeichneter Planerantwort oder mit fehlender Aufzeichnung gelten ausdrücklich als nicht messbar, mit Grund. Die Zusammenfassung nennt Fälle und gemessene Nenner, keine Quoten über Nichtgemessenes.

Korrekturrunde 1 (K1-10, CLAUDE-ARCH-R13): Ein nicht messbarer Fall zählt weder im Zähler noch im Nenner, auch nicht bei der Wiederherstellung. Wiederhergestellt ist nur eine vollständige Nachholung der ursprünglich gewählten Handlung (kein ungewähltes Ersatzobjekt, keine falsche Identität); eine andere erfolgreiche Folgehandlung genügt nicht. Engine- und modellabhängige Ursachen stehen getrennt (`zaehlung.davon_ursache_engine`, `davon_modellabhaengig`).

Grenze: Alle Fälle laufen mit den **aufgezeichneten** Modellantworten. Ein Ergebnis zeigt, was der Build aus genau diesen Antworten macht. Eine falsche Ablehnung oder Fehlbuchung kann aus einer alten Planer-, Erzähler- oder Extractorantwort stammen, die ein neuer Vertrag nicht mehr erzeugen würde. Das klärt erst die natürliche Stufe 5.

Der geografische Anteil zählt beim Planner und Extractor die Abschnitte des Zustandskontexts mit Orts-, Wege- und Standortüberschriften (`PLACES`, `HERE`, `RECENT ROUTE`, `EXITS`, `JOURNEY READY`, `PLACE ANCESTRY`), beim Erzähler die gepackten Abschnitte `where`, `world_area`, `world_populations`, `dungeons_near`. Die statischen Regeln (Systemnachricht) sind nur mit einer Wortheuristik grob geschätzt und als Obergrenze zu lesen.
