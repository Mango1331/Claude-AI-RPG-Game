# Leseauftrag Phase 4 (Gegenproben) – gleiche Regeln wie Phase 1, dazu der Vergleich mit dem Original

Eine Gegenprobe M4-&lt;Leitfaden&gt;-&lt;Seed&gt; spielt dieselbe Startlage wie das Phase-1-Original M1-&lt;Leitfaden&gt;-&lt;Seed&gt; auf
`a989a370`: gleicher Leitfaden, Seed und Startstadt. Der Produktstand ist ein Kandidatencommit (K8 oder K9). Der
Testspieler ist ein LLM. Sein Verlauf weicht vom Original ab, sobald eine Antwort anders ausfällt. Die Gegenprobe ist
also kein Replay, sondern eine neue natürliche Stichprobe aus derselben Startlage.

Bewertet wird je Lauf nach `eval/RUBRIC.md` und `eval/WATCH.md`, Struktur wie die Phase-1-Bewertungen
(`eval/M1-*.eval.json`: Schlüssel `run`, `creation_turns`, `inputs`, `chains`, `product_abort`, `notes`, `hud_summary`),
damit `harness/aggregate.py` sie liest.

Zusätzlich je Lauf ein Schlüssel `pair`:

| Feld | Inhalt |
|---|---|
| `original` | Lauf-ID des Originals (M1-…; bei technischer Wiederholung die gewertete -T-Fassung) |
| `original_eval` | Pfad der Originalbewertung |
| `metrics` | `{original: {...}, now: {...}}` mit inputs, legit, immediate, recovery_opp, recovered, false_refusals, misbookings, product_abort; das Original aus seiner Bewertungsdatei übernommen, nicht neu bewertet |
| `original_failures` | jede nicht sofort gelungene legitime Eingabe des Originals mit `{turn, cause, what}` und `now`: `same_situation_ok` (dieselbe Lage kam vor und gelang, Beleg mit Zug), `same_situation_failed` (kam vor und scheiterte, Beleg), `not_reached` (die Lage kam nicht vor) |
| `new_failures` | nicht sofort gelungene legitime Eingaben der Gegenprobe ohne Gegenstück im Original, mit Zug und Ursache |
| `verdict` | 1–2 Sätze: Ist die Gegenprobe besser, gleich oder schlechter als das Original, und gilt das nur für erreichte Lagen? |

Ein Fehler des Originals, dessen Lage in der Gegenprobe nicht vorkam, zählt weder als behoben noch als offen
(`not_reached`). Das Original wird nicht neu bewertet.

`notes` höchstens 5 Punkte.
