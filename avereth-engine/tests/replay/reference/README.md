# Aktive Replay-Referenz

Seit der Repository-Konsolidierung vom 02.12.2026 vergleichen die Replays gegen **eine** rollierende Referenz statt gegen die .126-Baseline mit einer wachsenden Kette von Abnahmelisten.

| Datei | Inhalt |
|---|---|
| `batch.json.gz` | Ausgaben aller 2.235 Fälle des Batch-Korpus (`tests/replay/corpus`, Batch16–19) am unten genannten Produktstand (Gold) |
| `accepted.json` | geprüfte Abweichungen des laufenden Patches gegen `batch.json.gz`: je Fall mit exaktem Fingerabdruck und Begründung, oder begründete Regeln nur für Protokoll-/Diagnoseabweichungen; nach jedem Rebase leer |
| `modern.json` | volle Einträge (Ausgabe, Welt, Prompt-Fingerabdrücke) der 298 Fälle des Modern-Korpus (`tests/replay/modern`, natürliche OpenRouter-Läufe .232–.251) am selben Commit; die erste Gold-Referenz war `720e7466` |
| `modern_accepted.json` | geprüfte Änderungen gegen `modern.json`: je Fall mit exaktem Eintrag oder Regel nur für geänderte Prompt-Fingerabdrücke eines Zwecks; nach jedem Rebase leer |

## Aktueller Stand

### Handel und Atlas · 4.3.0-c.6.6.292 · 15.12.2026

Produkt `2d6d393d` gegen `70ccd880` vor dem Heldenatelier. Einzelbegründungen und Fingerabdrücke am Commit `920c5d148`, keine neue Regel.

- Batch 2.235 mit 38 geprüften Änderungen. Ein bestehender P03-Beleg, 19 Käufe mit Preisbeleg, 17 Angebote mit Kennzeichnung kreativer Waren und ein belegtes Gegenangebot beim selben Schmied.
- Modern 298 mit 144 einzeln geprüften Änderungen und zwei separat verglichenen bekannten Fehlerfällen. In beiden vale-Fällen ändert sich nur die Liste der Handelsränge im Extraktionsprompt. Vorbehalte zu archivierten Pfaden und älteren Beobachtungsständen bleiben bestehen.
- Beide Prüfungen vor dem Fortschreiben ohne offene oder veraltete Einträge. Prüfbericht auf main unter `recherche/AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md`.


### P03 · Kampfgeometrie · 4.3.0-c.6.6.290 · 14.12.2026

Produkt `70ccd880f0540d31bc3fb5afec30905bd0d2bec3` gegen `d53ae6560809d10810da9ed609369e98f4ad0b34`. Listen mit Begründungen vor dem Rebase am Commit `70ccd880f0540d31bc3fb5afec30905bd0d2bec3`, beide Vergleiche mit vollständigem Gold-Zustand.

- Batch 2.235, davon 162 abweichend, 162 mit exaktem Fingerabdruck und 0 per Regel zugelassen. Kein offener oder veralteter Fall.
- Modern 298, davon 105 nur über die Promptregel und 8 per Eintrag. Keiner der bekannten Fehlerfälle änderte sich. Keine offenen oder veralteten Fälle. Die Klassen von vale-242#24 und #34 und die neun unvollständigen Aufzeichnungen bleiben bestehen.

### AP0 · reguläre Übernahme · 4.3.0-c.6.6.289 · 14.12.2026

Produkt `d53ae6560809d10810da9ed609369e98f4ad0b34` gegen `b7e4dc9aa6bda76d23182ee8861adeb8329d24c9`. Listen mit Begründungen vor dem Rebase am Commit `2e38a8bd626ff7628bb1faacfbf4842bb7417020`, beide Vergleiche mit vollständigem Gold-Zustand.

- Batch 2.235, davon 704 abweichend, 704 mit exaktem Fingerabdruck und 0 per Regel zugelassen. Kein offener oder veralteter Fall.
- Modern 298, davon 207 nur über die Promptregel und 49 per Eintrag, geänderte bekannte Fehlerfälle zusätzlich mit Einzelbeleg. Keine offenen oder veralteten Fälle. Die Klassen von vale-242#24 und #34 und die neun unvollständigen Aufzeichnungen bleiben bestehen.

## Herkunft der Referenz der Architekturtransformation (Korrekturrunde 1, abgelöst)

- **Batch:** `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha b7e4dc9aa6bda76d23182ee8861adeb8329d24c9` am Produktstand `b7e4dc9a` (K1-01 bis K1-09 mit der Nachkorrektur aus K1-10: Rahmen eines Weges, Zugkarte bei bedingtem Weg). Gegen `720e7466`: 2.235 Fälle, 7 abweichend, alle 7 mit exaktem Fingerabdruck, Kategorie und Begründung abgenommen, 0 über eine Regel, 0 offen, 0 veraltet. Alle sieben gehen auf K1-02 (Schlaf und Rast warten auf Kauf oder Ankunft) oder K1-04 (Halt höchstens die Wegdauer) zurück: `b17-rogue#34`, `b17-warrior#63`, `b18-rogue#211`, `b18-rogue#267`, `b18-warrior#385`, `b19-mage#79`, `b19-mage#181`.
- **Modern:** `node tools/replay/modern.mjs --rebase --sha b7e4dc9aa6bda76d23182ee8861adeb8329d24c9`, voll verglichen gegen die Gold-Referenz `720e7466`: 298 Fälle, 0 offen; 252 über zwei Promptregeln (`plan`/`plan_repair`: Tätigkeitszeile „dusk or sunset = evening“, K1-09; `extract`/`extract_emergency`: halt-Satz „0 when he never set out“, K1-04/K1-09), die bekannten Fehlerfälle `vale-242#24/#34` einzeln. Ausgabe und Welt sind in allen 298 Fällen gleich. Gegenprobe: Mit den Vertragstexten von `e8b14676` (`content/commands.json`, `content/deltas.json`) bleiben 0 Fälle offen; die Promptänderungen haben keine andere Ursache.
- Beide Abnahmelisten liegen unverändert in `arch5/k1_accepted.json`; `accepted.json` und `modern_accepted.json` sind danach leer.
- Die Nachkorrektur nach `b1436de0` (Commit `b7e4dc9a`) ändert gegenüber `720e7466` keinen weiteren Fall: Batch bleibt bei denselben 7 Fingerabdrücken, Modern bei 0 offenen Fällen.
- Nach dem Rebase: `replay:check` 2.235 verglichen, 0 abweichend; `replay:modern` 298, 0 offen.
- Abnahmebericht: `recherche/AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md` auf main.

## Herkunft der Referenz der Architekturtransformation (Paket 5, abgelöst)

- **Batch:** `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha 720e746632398adb413a260d5e2518ccc2aea8c3` am Produktstand `720e7466`. Gegen `b4abc8ab`: 2.235 Fälle, 1.348 abweichend, alle 1.348 mit exaktem Fingerabdruck, Kategorie und Begründung abgenommen, 0 über eine Regel, 0 offen, 0 veraltet. Die Liste mit allen Begründungen liegt am Commit `720e7466` (`tests/replay/reference/accepted.json`); der Abgleich ist unten beschrieben.
- **Modern:** `node tools/replay/modern.mjs --rebase --sha 720e746632398adb413a260d5e2518ccc2aea8c3 --gold-reference`. Gegen die Altmünz-Referenz `b4abc8ab` nur nach Pfad verglichen: 298 Fälle, 0 offen, 12 mit exaktem Eintrag (`modern_accepted.json` am Commit `720e7466`). Die volle P-Prüfung aller Fälle gegen A0 und Paket 2 steht in `arch5/modern_reconciliation.json`. Seither vergleicht `replay:modern` voll (Ausgabe, Welt, Prompts).
- Nach dem Rebase: `replay:check` 2.235 verglichen, 0 abweichend; `replay:modern` 298, 0 offen.
- Abnahmebericht: `recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md` auf main.
- Damals galt diese Referenz für den Experimentbranch. Die reguläre .287 auf `experiment/211-openrouter-helper-single-runner` verglich noch gegen `b4abc8ab`.

## Architekturtransformation Paket 5: Abgleich vor dem Rebase

Der Experimentbranch `experiment/287-architecture-simplification` wich in 1.348 Batch-Fällen von `b4abc8ab` ab. Jede Abweichung wurde abgenommen, bevor die Referenz neu geschrieben wurde. Die Belege unter `arch5/` bleiben; `accepted.json` und `modern_accepted.json` liegen in dieser Fassung am Commit `720e7466`.

| Datei | Inhalt |
|---|---|
| `accepted.json` (am Commit `720e7466`) | alle 1.348 Fälle: Fingerabdruck, Kategorie (514 mechanisch, 175 semantisch, 659 Protokoll), Ursachenschlüssel (Text einmal unter `causes`), Beleg und P-Begründung; 0 ungeklärt |
| `arch5/reconciliation.json.gz` | Beleg je Fall: Klasse am echten Vorzustand, Zustandspfade, verlorene und gewonnene Ereignisse, P-Größen gegen `b4abc8ab` und gegen `ca87eeba` (Paket 2 mit Restkorrekturen), Gebietsgegenprobe der 150 Fälle mit geändertem P-Ergebnis; `ext_vs_p2`: erweiterte P-Größen (`EXT_DIMS`) gegen `ca87eeba`, 255 Fälle (Zeitsumme 197, Kampf 38, Würfe 32), je mit Regel oder Einzelbegründung, 0 ungeklärt |
| `arch5/notes_annexB.json`, `notes_p34.json`, `notes_p5.json` | Einzelbegründungen der P-Änderungen gegen `ca87eeba`: Anhang B des Berichts Pakete 3/4 (112), GPT-P34-Restkorrekturen (19), Paket-5-Einzelprüfung (28) |
| `arch5/notes_ext.json` | Einzelbegründungen (`ext:<Fall>`) der 24 Fälle der erweiterten P-Größen, die keine Regel erklärt; Beleg je Fall in `arch5/ext_probe.json` |
| `arch5/ext_probe.json` | Gegenproben dieser 24 Fälle (`tools/replay/arch5_probe.mjs`): aufgezeichneter Vorzustand, mit Ortszeile des Adapters, mit Gebietsüberführung, als Kette (Vorzug mit der neuen Engine), Kette mit Halt ohne Minuten 0 bzw. ohne Halt; je Variante gleich/ungleich `ca87eeba` |
| `arch5/replay_class_reconciliation.json` | Einzelabgleich der seit `5ba2a922` roten Replay-, Core- und UI-Prüfungen: 164 Einträge, Kategorien mit Mehrfachnennung: A 9 (Engine-Regression behoben), B 111 (aufgegebene Beschränkung entfällt), C 33 (Erwartung ans neue Modell angepasst), D 30 (Mock/Fixture, ADAPTED MOCK), 16 ohne Kategorie (unverändert grün bzw. neue Wächtertests) |
| `modern_accepted.json` (am Commit `720e7466`) | 12 Modern-Fälle, deren Pfad sich durch die zeilenweise Übernahme ändert (keine Reparaturabfrage mehr; eine Notfallwiederholung), je mit exaktem Eintrag |
| `arch5/modern_reconciliation.json` | P-Prüfung aller 298 Modern-Fälle gegen A0 (`851f6278`, eigene Werkzeuge, Ereignisse wertgleich umgerechnet) und `ca87eeba`: 29 Fälle mit anderem P-Ergebnis, alle einzeln begründet; 4 davon ändern Buchungen; erweiterte P-Größen: 15 Fälle erklärt, offener Befund `ak-235#71` |

Erzeugt mit (am Commit `720e7466`, dessen `batch.json.gz` noch die Referenz `b4abc8ab` ist):

```bash
node tools/replay/arch5_reconcile.mjs --p2 <Export von ca87eeba> --out <reconciliation.json> --accepted tests/replay/reference/accepted.json --notes tests/replay/reference/arch5/notes_annexB.json,tests/replay/reference/arch5/notes_p34.json,tests/replay/reference/arch5/notes_p5.json,tests/replay/reference/arch5/notes_ext.json
node tools/replay/arch5_probe.mjs --recon <reconciliation.json> --out tests/replay/reference/arch5/ext_probe.json
```

Regeln der erweiterten P-Größen (`arch5_reconcile.mjs` `EXT_CAUSES`, Größen `EXT_DIMS`: Zeitsumme, Würfe, Kampf, HP, Fertigkeiten, Dungeon, Vereinbarungen; je Fall geprüft): `ext_area` (auf dem ins Gebietsmodell übertragenen Vorzustand gleich `ca87eeba`), `ext_coupled` (gekoppelter Weg kommt mit dem Spielerzug an, Pauschalzeit je Ankunft), `ext_after_travel` (der Schritt nach seinem Weg läuft jetzt am Ziel statt „arrival pending“), `ext_flat_arrival` (dieselben Ankünfte, Pauschalzeit je Ankunft, erzählte Wegzeit angerechnet), `ext_dice_after_travel` (seine Suche nach dem Weg wird am Ziel gewürfelt), `ext_dice_scope` (der Weg ist ein gewöhnlicher Schritt, die Suche gilt dem Ziel), `ext_attack_evidence` (der Angriff ist laut unveränderter Prosaprüfung in der Antwort begangen).

`tools/replay/modern.mjs` spielt alte Extractorantworten einer JSON-Lines-Engine über `tools/extract_adapter.mjs` (ADAPTED MOCK, wie `replay.mjs` seit Paket 4). Die Modern-P-Prüfung zeichnet jeden Stand mit `AVERETH_REPLAY_AUDIT` auf.

## Herkunft der Referenz .287 mit den GPT-Restkorrekturen (abgelöst; aktiv auf dem regulären Entwicklungsbranch)

- **Batch:** `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha b4abc8ab…` am Produktstand `b4abc8ab`. Gegen die Referenz `0f3ef322`: 2.235 Fälle, 55 abweichend, alle 55 mit exaktem Fingerabdruck und Begründung abgenommen, 0 offen, 0 veraltet. 54 Fälle tragen ein `board.failed` mehr, das in `guild.tried` gefaltet wird (GPT-287-01, Tagesbrett der Halle ohne Korpusantwort); ein Fall ist semantisch (`b18-rogue#243`, GPT-287-03: die Schildkrötenjagd findet die verborgene Untiefe nicht mehr). Die Liste liegt am Commit `b4abc8ab` (`tests/replay/reference/accepted.json`).
- **Modern:** `node tools/replay/modern.mjs --rebase --sha b4abc8ab…`. Gegen `0f3ef322`: 298 Fälle, 0 offen; 5 mit exaktem Eintrag (`sage-248#97/#99/#101/#105/#109`, Tagesbrett der Halle an einem neuen Tag ohne Korpusantwort; `modern_accepted.json` am Commit `b4abc8ab`). Diese fünf Fälle stehen seither unter `notes.incomplete_physical_paths`.
- Abnahmebericht: `recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md` auf main, Abschnitt GPT-287.

## Herkunft der Referenz .287 (abgelöst)

- **Batch:** `node tools/replay/replay.mjs --check tests/replay/reference/batch.json.gz --accepted tests/replay/reference/accepted.json --rebase tests/replay/reference/batch.json.gz --sha 0f3ef322…` am unveränderten Produktstand .287. Gegen die Referenz .286: 2.235 Fälle, 37 abweichend, 25 mit exaktem Fingerabdruck (nur READS-Text) und 12 über eine Protokollregel (ein `board.failed` mehr bei der Ankunft an der Gildenhalle, für den neuen Aufruf liegt im Korpus keine Antwort) abgenommen, 0 offen, 0 veraltet. Die Liste mit allen Begründungen liegt am Commit `4bd8a936` (`tests/replay/reference/accepted.json`).
- **Modern:** `node tools/replay/modern.mjs --rebase --sha 0f3ef322…`. Gegen .286: 298 Fälle, 0 offen; 126 über die Promptregel `extract` (B3, extract-5.33), 10 mit exaktem Eintrag (9 nur Narratorprompt mit der Brettzeile, 1 nur READS-Text), die bekannten Fehlerfälle `vale-242#24/#34` einzeln (`modern_accepted.json` am Commit `4bd8a936`).
- Abnahmebericht: `recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md` auf main.

## Herkunft der Referenz .286 (abgelöst)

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
