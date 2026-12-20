# A0 .333 · Questabgabe und Kampfhilfe

20.12.2026 · [GPT-Gegenreview .332](GPT_GEGENREVIEW_332.md) · [Produktcommit `c4b17571ccfc50b50a1566b3cfc5236309d60f1f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c4b17571ccfc50b50a1566b3cfc5236309d60f1f) · [Vollständiges ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/c4b17571ccfc50b50a1566b3cfc5236309d60f1f.zip)

**Ergebnis.** Die Übergabe des Medizinkoffers lässt den Vertrag offen, selbst wenn der Planner ausschließlich die Questabgabe vorschlägt. Die Rettung bleibt unabhängig vom Koffer abrechenbar. Für die persönliche Spielprobe bitte den vollständigen Ordner `avereth-engine` aus dem ZIP und einen neuen V4-Chat verwenden. [Spielvorschlag Bell Vale](KORREKTUR_332.md#persönliche-spielprobe).

## GPT-332-01 · Spielerentscheidung am Gildenschalter

In .332 genügte ein fehlendes `give`, um die zusätzliche Prüfung zu überspringen. Bei zwei Befehlen konnten auch Wörter aus einer Frage oder Zukunftsankündigung die Auszahlung auslösen. Jetzt nutzen Schalterübergabe und Abrechnung dieselbe Prüfung in `src/v4/agency.js`. Sie berücksichtigt bei Feldaufträgen oder erkennbarer Übergabe die Sätze der tatsächlichen Spielereingabe. Eine gegenwärtige eigene Abgabe- oder Zahlungsentscheidung darf auch in einem zweiten Satz stehen. Der Planner kann für beide Aktionen denselben Teil der Übergabe zitieren.

Die Prüfung ergänzt den bestehenden Planner-Vertrag und die Prüfung des Zitats. Explizite HUD-Auswahl und Vorschau behalten ihren eigenen validierten Weg. Bei unklarer Formulierung kann die Engine eine gewollte kombinierte Abgabe zurückhalten. Dann bleibt die separate Aktion **Turn in** verfügbar. Der Host erfindet keine Warenbewegung, wenn der Planner das passende Kommando ausgelassen hat. Weder die Vergütung noch die Bedingungen der Rettung wurden geändert.

### D14 im echten Host, offline

Aus [ORIGINALE.tar.gz](ORIGINALE.tar.gz), SHA-256 `13cbed25a0f59d1ea6821e40022ed48e63c5ff032aec86fdc5b7b7cd6fa5b10e`. Das [Prüfskript](pruefung/333/a333.mjs) faltet den Chat `logs/D14-original.json.gz` vor dem letzten Zug. Die Rettung ist bereits gültig. Ausgangsbestand 60 Gold und eine von drei Dosen. Jede Probe startet neu, liest lokal genau eine Antwort über `prepareGenerationAsync`, erhält `context` und validiert den gefalteten Zustand.

Nur Zeile 1 ist der unveränderte Zug mit der Antwort aus `live/027.reply.json`. Für die Varianten wurden Text oder Befehle kontrolliert verändert. „Einzeln“ verwendet nur die originale Questabgabe mit `seq=1` ohne `needs`, in Zeile 10 auch mit passendem neuem Zitat. „Beide“ verwendet die Originalantwort. Die Varianten sind keine Vorhersage des Modellverhaltens.

| Nr. | D14 oder Zusatz | Planner | Gold .332 → .333 | Koffer .333 |
|---|---|---|---|---|
| 1 | Koffer an Maren | beide | 60 → 60 | übergeben |
| 2 | identischer Text | einzeln | 195 → 60 | behalten |
| 3 | Tomorrow I will turn in the contract. | beide | 195 → 60 | übergeben |
| 4 | Can I turn in the contract? | beide | 195 → 60 | übergeben |
| 5 | I also claim my reward. | beide | 195 → 195 | übergeben |
| 6 | I do not claim my reward. | beide | 60 → 60 | übergeben |
| 7 | I will claim my reward tomorrow. | einzeln | 195 → 60 | behalten |
| 8 | Could I claim my reward? | einzeln | 195 → 60 | behalten |
| 9 | I turn in the contract now. | beide | 195 → 195 | übergeben |
| 10 | Nur „I turn in Medicine at Bell Vale.“ | einzeln | 195 → 195 | behalten |

Bei 60 Gold bleiben Quest und Rettungsoption aktiv, die XP unverändert. Bei 195 Gold ist die Quest über die Rettung abgerechnet, mit 135 Gold und 1.050 XP Vergütung. In allen Fällen bleibt genau eine Dosis erhalten. [Vorher .332](pruefung/333/333red.json) · [Nachher .333](pruefung/333/333green.json).

## GPT-332-02 · Lesetext

`#party help <NPC>` erscheint als „Ask for help“. Ein Fluchtziel oder eine zur Eingabe passende Rettungsbuchung ergibt „Offer to cover an escape“. Beim Bearbeiten einer Nachricht zählen veraltete Ereignisse nicht. Die Tests prüfen auch unveränderten Rohtext und Auditdaten beim Neuladen.

## Nachweise und Grenzen

- [81/81 gezielte Tests](pruefung/333/333target.log). Die dauerhaften Regressionen in `k_last_dose.test.js` und `stage_atelier.test.js` ergänzen die bestehenden Fälle für HUD-Abgabe, beide Befehlsfolgen, benannte Verträge, Teilabgabe, Wiederholung und Neuladen.
- [Release auf dem sauberen Produktcommit](pruefung/333/333release.json) mit 1.434/1.434 bestandenen Tests in 203 Dateien, keine übersprungenen Tests. Die 81 gezielten Tests sind darin enthalten.
- Node 24.22.1, lokale Antworten, keine externen Modellaufrufe, 0 USD. Keine neue visuelle Abnahme, kein neuer SillyTavern-Lauf, keine persönliche Installation. Die Bühnenprüfung gehört zu [.332](KORREKTUR_332.md). Planner und Extractor bleiben auf `plan-c2.3-handover` und `extract-6.5-continuity`.

### Reproduktion

`RUN` auf den absoluten Pfad dieses Berichtsordners aus main setzen. In `avereth-engine` auf .333 ausführen. Für den Vorher-Vergleich nur die Archivprobe auf .332 wiederholen. Dort meldet das Skript die sechs Abweichungen einschließlich Beschriftung mit Exitcode 1.

```bash
export ARCHIVE="$(mktemp -d)"
tar -xzf "$RUN/ORIGINALE.tar.gz" -C "$ARCHIVE"
env -u OPENROUTER_API_KEY node "$RUN/pruefung/333/a333.mjs" "$ARCHIVE"
env -u OPENROUTER_API_KEY node --test tests/ui/stage_atelier.test.js tests/v4/{k_last_dose,ap02_supply_goods,handel_stufe0,gpt300_review,mv317_trade_quests,campaign_current,stage_guild_routine,local_travel}.test.js
env -u OPENROUTER_API_KEY npm run --silent test:release -- --json
```
