# Belege zum Architekturvergleich auf .287

[Entwicklungs- und Abnahmebericht](../AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md) · [Voruntersuchung mit ursprünglichen Gegenproben](../AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md)

Dieser Belegordner reproduziert die ursprüngliche Abnahme bis `ad70cfce`. Der für den natürlichen Paarvergleich verbindliche B-Commit und die nachfolgenden Prüfungen stehen im [GPT-Restreview](../AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md#gpt-restreview-vor-dem-natürlichen-paarvergleich).

## Ausführbare Stände

| Zweck | Git-Commit |
|---|---|
| Regulärer Abschluss mit den parallelen .287-Restkorrekturen (A) | `851f6278268222d7be73aa454c069f900884486c` |
| Aktiver Produktcode der unveränderten komprimierten Replay-Referenzen | `b4abc8abb76923c8e0ed48a9bd0db388770a26eb` |
| Kleine Suchkorrektur (A+) | `d3c9f8db9bce64e3e89736009623937da6c66c27` |
| Besuchsbindung allein (B-Kern) | `39eb455157a72f711b1a7147289372fddf9612b6` |
| Deterministische Jagd isoliert (D) | `5db25aeda5367cc937195a26302e485b273e3983` |
| Erste gemeinsame Implementierung | `0d19c04433883ca5136daac9e5d2a4cd4245837b` |
| Verworfenes Kontaktexperiment (C, separater Commit) | `ca072d628f9fd6119349165a50c094d4d9ca0e5f` |
| Erster eingefrorener Host- und Korpusstand | `26eab334db03d8ef150e387917f94d160afbf46e` |
| Erste geprüfte Listen mit 242 einzelnen Abweichungen | `32f990b860fe6c73991cb69b803516d73e64ddf8` |
| Abschlussstand mit der Korrektur des fahrenden Händlers (B) | `ad70cfce5681384ebac2dfb72e8f3fea127d6567` |

Die erste Abnahme mit beiden Listen deckte einen verlorenen Händler an einem überregionalen PULSE-Durchgangspunkt auf. Der Abschlussstand enthält dafür die Laufzeitkorrektur und eine zusätzliche Schutzprobe. Die komprimierten offiziellen Referenzen stammen vom regulären Stand. In den Dateinamen „B-Kern“ bezeichnet nur die isolierte Besuchsbindung. Arm B im künftigen Spielvergleich bezeichnet die optimierte Gesamtarchitektur.

## Fallbefunde

| Frage | Material |
|---|---|
| Welche Handlung war nach denselben Eingaben wirklich möglich? | Je 23 Zeilen für [Regulär](ergebnisse-kontrolle.json), [A+](ergebnisse-a-plus.json), [B-Kern](ergebnisse-b-kern.json), [erste Integration](ergebnisse-integriert-vor-haertung.json) und [Endfassung](ergebnisse-kandidat.json). Unter `next` stehen die Resultate der nächsten archivierten Eingabe, soweit vorhanden. |
| Wo endet die Schale und wer bleibt an welcher Station? | [Versuch](zweietappen.mjs) und alle vier Ankunftsvarianten für [Kontrolle](schale-kontrolle.json), [A+](schale-a-plus.json), [B-Kern](schale-b-kern.json), [erste Integration](schale-integriert-vor-haertung.json) und [Kandidat](schale-kandidat.json). Die zusätzliche irreführende TAKE-Quittung ist im [Produkt-Regressionsfall](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ad70cfce5681384ebac2dfb72e8f3fea127d6567/avereth-engine/tests/v4/codex_step_effects.test.js) enthalten. |
| Welche bestehenden Grenzen tragen weiter? | [Fallmatrix mit Originalquellen, Erzählanlass und Folgehandlung](fallmatrix.md), [ausführbare Anschlussproben](anschlussproben.mjs) und [Konsolenergebnisse](anschlussproben.txt). Der Endlauf reproduzierte dieselbe Ausgabe wie der in der Matrix angegebene frühere Stand. |
| Lässt sich die abgebrochene Reise ohne eine erfundene Ankunft retten? | [Acht kontrollierte Varianten](halt-ohne-ankunft.mjs) und [Ergebnisse einschließlich Folgezug](halt-ohne-ankunft.json). |
| Welche messbaren Kosten entstehen? | [UTF-8-Rollensummen](messwerte.json), [Berechnung aus den Rohzeilen](messwerte.py) und [Modern-Volltextvergleich, Folds und Rollenmaße](av287-modern-summary.json). |
| Welche Korpusdifferenzen sind beabsichtigt? | [96 Einzelentscheidungen Batch](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ad70cfce5681384ebac2dfb72e8f3fea127d6567/avereth-engine/tests/replay/reference/accepted.json), [146 Einzelentscheidungen Modern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ad70cfce5681384ebac2dfb72e8f3fea127d6567/avereth-engine/tests/replay/reference/modern_accepted.json), [Batch-Ereignisdifferenzen mit Fingerprints, gzip](batch-differenzen.json.gz) und [tatsächliche örtliche Suchfunde](av287-batch-search-handles.json). |
| Was belegt der Browser? | [Kampagnen und Gildenlauf, Prüfungen und Gegenkontrollen](host-pruefungen.json), frühere Fachauszüge [ohne](host-gilde-kontrolle.json) und [mit B-Kern](host-gilde-b-kern.json), [Protokoll der vollständigen Release-Prüfung, gzip](release.log.gz). |

## Reproduzieren

Vorausgesetzt sind eine vollständige Git-Historie mit Haupt- und Experimentbranch, Node ab 20, Python 3, `xz` und die archivierten Chats im Dokumentationscheckout. Der folgende Ablauf verwendet lokale, getrennte Checkouts und zugespielte Modellantworten. `DOCS` ist der absolute Pfad zum Checkout mit diesem Bericht, `LAB` ein neues Arbeitsverzeichnis. Die Shell erwartet, dass sie im geklonten Repository steht. Der Vergleich zeichnet den Commit seines tatsächlichen Laufes auf.

```sh
EVID="$DOCS/recherche/AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS"
mkdir -p "$LAB"
git worktree add --detach "$LAB/A" 851f6278268222d7be73aa454c069f900884486c
git worktree add --detach "$LAB/B" ad70cfce5681384ebac2dfb72e8f3fea127d6567
A="$LAB/A/avereth-engine"
B="$LAB/B/avereth-engine"
for arm in A B
do
  engine="$LAB/$arm/avereth-engine"
  node "$B/tools/replay/step_bound_compare.mjs" "$engine" "$DOCS" > "$LAB/wege-$arm.json"
  node "$EVID/zweietappen.mjs" "$engine" > "$LAB/schale-$arm.json"
done
node "$EVID/anschlussproben.mjs" "$B" "$DOCS"
node "$EVID/halt-ohne-ankunft.mjs" "$B" "$DOCS/testrun_10b/openrouter-20261204-abc2-langlauf/C2-seed285-abbruch/chat.jsonl.xz"
python3 "$EVID/messwerte.py" "$EVID"/ergebnisse-*.json
```

Der gleiche Vergleichstreiber im B-Checkout kann die übrigen oben genannten Varianten als erstes Argument laden. Im Batch-Bericht bezeichnet `edits` nur die geänderten Ereignisse, `fields` die anderen geänderten Recordfelder und `fingerprint` den vollständigen normalisierten Zielrecord. Der Volltextvergleich für Modern vergleicht Feldreihenfolge und Nachrichteninhalt je Anfrage und Rolle. Die großen Prompttexte werden bei Bedarf lokal rekonstruiert. Die veröffentlichten Summen enthalten die exakten zwei beobachteten Textänderungsmuster. Die vollständige Abnahme läuft auf dem Commit mit den Listen.

```sh
node "$EVID/replay-differenzen.mjs" "$B" > "$LAB/batch.json"
node "$EVID/av287-modern-prompts.mjs" "$A" "$LAB/modern-A.jsonl.gz"
node "$EVID/av287-modern-prompts.mjs" "$B" "$LAB/modern-B.jsonl.gz"
python3 "$EVID/av287-modern-prompt-diff.py" "$LAB/modern-A.jsonl.gz" "$LAB/modern-B.jsonl.gz"
(cd "$B" && npm run test:release)
```

Für die Browserproben laufen SillyTavern, Chromium und der lokale Testprovider in einer gekennzeichneten Testsandbox. Die Standardkampagne startet über `npm run smoke:st:isolated`, der archivierte Gildenfall über `node tools/st_live/isolated.mjs --mode guild_step` mit `AVERETH_RESEARCH_ROOT="$DOCS"`. Beide Befehle verwenden das Engine-Verzeichnis als Arbeitsverzeichnis. Standard- und Fokustest benötigen bei Parallelausführung getrennte Sandboxen und Ports. Das spätere natürliche Spielprofil samt Rollenzuordnung, Seeds, Kostenwächter, Datenschutz beim Export und Blindbewertung ist im Kandidatenbranch beschrieben. [Runner und Installationsanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ad70cfce5681384ebac2dfb72e8f3fea127d6567/avereth-engine/docs/EXPERIMENT_287_NATUERLICHER_VERGLEICH.md)
