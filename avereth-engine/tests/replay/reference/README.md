# Aktive Replay-Referenz

Seit der Repository-Konsolidierung vom 02.12.2026 vergleichen die Replays gegen **eine** rollierende Referenz statt gegen die .126-Baseline mit einer wachsenden Kette von Abnahmelisten.

| Datei | Inhalt |
|---|---|
| `batch.json.gz` | Ausgaben aller 2.235 Fälle des Batch-Korpus (`tests/replay/corpus`, Batch16–19) am Produkt .286, Commit `851cb84a`; Feld `previous` nennt die abgelöste Referenz .282 (`920d1d7b`) |
| `accepted.json` | geprüfte Abweichungen des laufenden Patches gegen `batch.json.gz`: je Fall mit exaktem Fingerabdruck und Begründung, oder begründete Regeln nur für Protokoll-/Diagnoseabweichungen |
| `modern.json` | Einträge (Ausgabe, Welt, Prompt-Fingerabdrücke) der 298 Fälle des Modern-Korpus (`tests/replay/modern`, natürliche OpenRouter-Läufe .232–.251) am selben Commit |
| `modern_accepted.json` | geprüfte Änderungen gegen `modern.json`: je Fall mit exaktem Eintrag oder Regel nur für geänderte Prompt-Fingerabdrücke eines Zwecks |

## Herkunft der Referenz .286

- **Batch:** `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha 851cb84a…` am unveränderten Produktstand .286. Gegen die Referenz .282: 2.235 Fälle, 83 abweichend, 58 mit exaktem Fingerabdruck und 25 über Protokollregeln abgenommen, 0 offen, 0 veraltet. Die Liste mit allen Begründungen aus .283–.286 liegt am Commit `634ad0cd` (`tests/replay/reference/accepted.json`).
- **Modern:** `node tools/replay/modern.mjs --rebase --sha 851cb84a…`. Gegen .282: 298 Fälle, 0 offen; 219 über Promptregeln, 37 mit exaktem Eintrag, die bekannten Fehlerfälle `vale-242#24/#34` einzeln (`modern_accepted.json` am Commit `634ad0cd`). Die Anmerkungen zu den 293 nicht einzeln geprüften Fällen aus .276–.281 gelten weiter.
- Abnahmebericht: `recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md` auf main, §9.

## Herkunft der Referenz .282 (abgelöst)

- **Batch:** `node tools/replay/replay.mjs --check <.126-Baseline> --accepted accepted_r282.json --rebase reference/batch.json.gz --sha 920d1d7b…` am unveränderten Produktstand. Die gesamte Kette zeigte 2.235 verglichene Fälle, 1.482 abweichend, alle 1.482 mit exaktem Fingerabdruck abgenommen, 0 offen, 0 veraltet. `--rebase` schreibt nur in diesem Zustand. Die Fälle sind identisch mit einer Aufzeichnung am unveränderten Checkout `920d1d7b`.
- **Modern:** Einträge von `920d1d7b`, gleich denen von `c31c7847` (0/298 Abweichungen); die .282-Änderungen gegenüber .281 sind im Abnahmebericht .282 §5.3 nach Ursache geprüft. **293 Fälle** unterscheiden sich von der zuletzt einzeln geprüften Kette (.269; .270 und .275 ohne Änderung). Ihre Änderungen aus .276–.281 sind nicht Fall für Fall abgenommen. Für sie ist die Referenz ein **Beobachtungsstand**: Sie erkennt jede weitere Änderung, bestätigt aber nicht die bisherige (`notes.changed_since_reviewed_chain`). Die sechs unvollständigen physischen Pfade und die Klassen `vale-242#24/#34` (bekannter Fehler aus .269, seither verändert) sind in `notes` benannt.

## Ablauf bei einer Produktänderung

1. `npm run replay:check` bzw. `npm run replay:modern` zeigt jede Abweichung gegen die Referenz. Jede offene Batch-Abweichung wird am echten Vorzustand eingeordnet:
   - `state:mechanical`: Die Welt nach dem Fall ist anders, darunter Besitz, Geld, Kampf, Quest, Ort, Zeit oder Progression.
   - `state:narrative`: Nur Erinnerung, Fakten, Wissen, Beziehungen, Fäden oder PULSE ändern sich.
   - `diagnostic`: Nur die Anzeige-/Diagnoseaufzeichnung des letzten Zugs (`last`, `inputs`) ändert sich.
   - `protocol`: Die Welt ist gleich; geändert sind Diagnoseereignisse, Recordfelder oder Korrekturtexte.
   - `structure`: Ein Fall ist neu, entfallen oder fehlgeschlagen.
2. Zustandswirksame Abweichungen einzeln prüfen und mit Fingerabdruck in `accepted.json` eintragen (`--write-fingerprints` hilft nur nach der Prüfung). Für Protokoll- und Diagnoseabweichungen genügt eine begründete Regel, etwa `{"events": ["extract.applied"], "reason": "…"}` oder `{"fields": ["corrections"], "reason": "…"}`. Eine Regel deckt nie eine Weltänderung: Die Klasse wird am echten Vorzustand berechnet. Im Modern-Korpus deckt eine Regel nur geänderte Prompt-Fingerabdrücke eines Zwecks (z. B. `narrator` bei einer Vertragsrevision), nie Ausgabe oder Welt.
3. Am Abschlussstand des Patches: `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha <Produktcommit>` und `node tools/replay/modern.mjs --rebase --sha <Produktcommit>`. Beides verweigert das Schreiben bei offenen oder veralteten Einträgen. Danach `accepted.json` und `modern_accepted.json` leeren und `reference_sha` setzen. Die Kette bleibt eine Referenz lang; die Prüfbelege des Patches stehen im Abnahmebericht.

Probe der Einordnung: Die 1.482 historischen Abweichungen .126 → .282 verteilen sich auf 648 `state:mechanical`, 495 `state:narrative`, 267 `diagnostic` und 72 `protocol`. Etwa ein Viertel wäre damit regelbasiert statt einzeln abnehmbar.

## Historische Vollprüfung (nur bei konkretem Bedarf)

Die .126-Baseline (`b8d2af4b`), die 23 Abnahmelisten der Kette von `accepted_user07_a.json` bis `accepted_r282.json`, die 29 Listen `accepted_*_vs_126.json`, die 29 Einzeltests dieser Listen und die Modern-Kette (`baseline.json` mit `rank263` … `pulse269`) liegen unverändert am Commit `920d1d7b` (`avereth-engine/tests/replay/`). Ein Vergleich eines späteren Engine-Stands mit dieser Kette:

```bash
git worktree add ../avereth-replay-126 920d1d7b8e4e5bcf0927bbdf91431c52473b4310
node tools/replay/replay.mjs --check ../avereth-replay-126/avereth-engine/tests/replay/baseline.json.gz --accepted ../avereth-replay-126/avereth-engine/tests/replay/accepted_r282.json --categories
```
