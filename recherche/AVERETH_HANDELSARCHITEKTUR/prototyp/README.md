# Experiment Handel · Prototyp `src/v5x`

Zweig `experiment/trade-architecture`, Basis `c5ba68ec` (4.3.0-c.6.6.301). **Experiment, kein Produkt.** `src/v5x` ist nicht
in die Laufzeit verdrahtet: Nichts außerhalb von `src/v5x`, `tests/v5x` und `tools/v5x` importiert es. Kein Modell- und kein
Netzaufruf: Jede Ausgabe von Planner, Erzähler und Extractor ist geskriptet. Entwurf: `synthese.md` §2 und §6 (Forschungsauftrag Handel).

**Ergebnisse und Urteile aller Experimente X0–X9 (nach der Korrekturrunde): [`ERGEBNISSE.md`](ERGEBNISSE.md).**
Messungen: [`MESSUNG.md`](MESSUNG.md). Adversariale Prüfung: [`KRITIK.md`](KRITIK.md).

`content/v5x_market.json` ist **DEMO** (`"approved": false`). Die Preise, Gewerbe, Spielräume und die Blindgrenze darin sind
nicht freigegeben. Warenklassen außer `provisions` stehen nicht in `content/rules.json`.

## Ausführen

```sh
node --test tests/v5x/*.test.js        # 146 Tests in 24 Dateien (Unit-Tests, Gegenproben, adversariale Fälle)
node tools/v5x/gegenproben.mjs         # Gegenproben und adversariale Fälle fahren; out/v5x/fault_matrix.json,
                                       # calls.json und adversarial_matrix.json schreiben
node tools/test_profile.mjs v5x        # dasselbe über das Testprofil
```

`node --test tests/v5x/` (Verzeichnis als Argument) **läuft unter Node 22 nicht**: Node liest das Verzeichnis als Modul
(`Cannot find module …/tests/v5x`). Nötig ist das Glob oben.

**Befund `tools/test_profile.mjs`:** Das Werkzeug ordnet jede `*.test.js` unter `tests/` einer Klasse zu. Bei einer
unbekannten Datei wirft `select()` „Test ohne Profil“, und `npm test` bricht dann ganz ab. Die Prüfung
`tests/unit/test_profiles.test.js` verlangt dazu `all` = alle Testdateien. Deshalb gibt es eine Änderung in
`tools/test_profile.mjs`:
- Klasse `experiment` für `tests/v5x/`;
- in `deep` und `all` enthalten;
- neues Profil `v5x`;
- `current` (= `npm test`) **unverändert**.

Die v5x-Tests laufen also nicht in `npm test` mit.

## Module (Zeilen gesamt / ohne Leer- und Kommentarzeilen)

| Datei | Zeilen | Aufgabe |
|---|---|---|
| `market.js` | 180 / 146 | Angebotsbuch `quoteBook` (reine Projektion); Fenster je Händler/Sitz; Ankaufsfenster (Regel ENT-486); `seen`; Labels; Schatten; Kurz-IDs `ref`; `wareProfile`/`sameWare` |
| `haggle.js` | 32 / 20 | Feilschwurf je (Seed, Händler, SKU, Tag): annehmen, kontern (Mitte zwischen Grenze und Liste) oder ablehnen |
| `consent.js` | 84 / 59 | Bindung nur über ID, Kurz-ID, SKU oder exaktes Label; Blindgrenze je Geschäft (Kauf und Verkauf); Literalwächter (nur Spielertext); `max_gold` |
| `settle.js` | 168 / 132 | Atomarer Korb je Gegenpartei (Verkauf vor Kauf); Quote; `payDirect`; Vorschlag und Antwort; Sidecar `state.v5x` |
| `owner.js` | 27 / 18 | `ownerOf`; `takeGuard` (`pass` / Quote `owned` / ablehnen) |
| `capture.js` | 46 / 34 | Einmalige Erfassung einer Erzählerzeile; Asymmetrie ×0,5 / ×2; Engineware nie als Dienst |
| `narrator_block.js` | 52 / 40 | TRADE HERE NOW; BOOKED / NOT BOOKED; OFFERS für den Planner (Kurz-ID, höchstens 8 Verkaufszeilen je Händler) |
| `invariants.js` | 44 / 36 | `headCovers` (Kopf = Posten; mit `content` auch Dienst ≠ Ware); `noProseBooking` |
| `pipeline.js` | 132 / 112 | `playerPhase`, `replyPhase`, `v5xTurn` |
| **Summe** | **765 / 597** | Ziel ≤ 900 (Stand nach der Korrekturrunde; nach den Gegenproben 677 / 538) |

In Buchungsentscheidungen steht kein Regex auf Prosa. Der einzige Regex ist die SUPPLY-Liste aus A0 `counter.js`
(Ankaufsregel); er prüft Objekt*namen*. `capture.js` liest Prosa nur über A0 `moneyLiteral`, und das bremst nur.

## API `src/v5x/pipeline.js`

`playerPhase(state, content, {playerText, plannerOut, via = 'text'|'hud', literalGuard = false, seen = Set|null, sight = 'player'|'shown'})`
→ `{state, record, results, deferred, book, blocks: {tradeHereNow, booked, offers}}`

Die Phase verändert ihre Eingabe nicht. `sight` (Gegenproben M3): Über der Blindgrenze gilt ein Preis nur als gesehen, wenn der
Tresen ihn gezeigt hat (`via:'hud'` bzw. `seen`) oder der Spieler den Betrag selbst nennt bzw. gesetzt hat (Gebot, eigener
Vorschlag); `'shown'` ist die alte Regel (Erzählerblock und Quote zählen als gesehen), nur für Vergleichsläufe. `plannerOut` ist ein Array oder `{commands}`. Diese Befehle verarbeitet sie:
- `trade {seller?, lines: [{id|sku|label, units?, dir?}], bid_gold?, max_gold?}` → `book` | `quote` | `clarify` | `refuse` je Zeile. `id` darf die Zeilen-ID oder die Kurz-ID `ref` sein; `units` als ganzzahliger String wird gelesen; ein Verkauf ohne `units` bei mehr als einem Stück wird zur Rückfrage;
- `pay` bzw. `give_gold {to, gold, for}`: Der Betrag muss im Spielertext stehen und darf dort nicht mit einer zweiten, von keinem anderen Befehl beanspruchten Goldzahl konkurrieren (sonst `clarify`);
- `propose {to, gold, for}`; nie für eine Ware mit Engineprofil. `pay` und `propose` an dieselbe Person im selben Zug → beide `clarify`;
- `take {object}`;
- `go`: Quoten am Ort verfallen, aber erst nach der Abrechnung des Zuges.

Gleiche Befehle im selben Zug zählen einmal; dieselbe Zeile in zwei verschiedenen Befehlen wird zur Rückfrage.

Alles andere landet in `deferred` (A0-Pfad).

`replyPhase(state, content, {narratorOut, extractorOut})` → `{state, record, results, deferred}`

`extractorOut` ist ein Array oder `{deltas}`. Diese Deltas verarbeitet sie:
- `person.trade {id, trade, reason?}`; mit `reason` korrigiert es ein bestehendes Gewerbe (Ergebnis `corrected`, Sitz neu vergeben);
- `label {line, label}`;
- `offer {seller, label, gold, qty?, goods?, said, basis?, kind?}` (Erfassung, keine Buchung);
- `answer {proposal, status: accepted|declined|counter, by, gold?}`; `accepted` ohne `by` bucht nicht.

Alles andere wird nie gebucht; es landet in `deferred`. Das betrifft Gaben NSC→PC, Gold- und Objektdeltas (F9) und Erzählbewegungen.

`v5xTurn(state, content, {...beides})` → `{state, events, records: {player, reply}, calls, blocks, before, outcome}`.
- `calls` = `{planner, narrator, extractor, total}`; gezählt wird jede Rolle, deren Ausgabe nicht `null` ist.
- `outcome` = `{results, deferred, booked, pending, extraTurns, gold: {before, after}}`.

Swipe und Regenerate: dieselbe Spielerphase, neue Antwortphase. Edit: eine neue Spielerphase auf dem Zustand davor.

## API `tests/v5x/lib.js`

| Export | Zweck |
|---|---|
| `v5xContent()` | Produktinhalt plus DEMO-Markt unter `content.v5x` |
| `iib('ivo'\|'linn'\|'mara')`, `t88()` | Fixtures als Chat-Array |
| `stateAt(chat, end)` | `foldChat` bis `end` (exklusiv); wirft bei Foldfehlern |
| `upTo(chat, i)` | Chat bis `i`; die Nachricht `i` ohne ihren Record (wie `tools/replay`) |
| `stubLlm({plan, extract, other})` | Skriptantworten nach `purpose`; `calls` zählt jeden Aufruf |
| `a0Player(chat, content, {text \| index, plan, extra})` | A0: `prepareGenerationAsync` mit Stub → `{record, res, calls}` |
| `a0Reply(chat, content, {prose \| index, extract})` | A0: `processReplyAny` und `runExtraction` (adaptierter JSON-Umschlag) → `{record, calls}` |
| `originalAnswers(msg)` | `plan.raw` und `extraction.raw` des Records; nur T88 trägt sie |
| `miniState({gold, seed, minute, at, tags, venue, npcs, objects})` | Synthetischer Zustand aus A0-Ereignissen |
| `v5`, `v5xTurn`, `playerPhase`, `replyPhase` | Prototyp-Arm |
| `eventsOf`, `goldOf`, `foldChat`, `rec`, `market` | Hilfen |
| `klasse({soll, ist, sichtbar, prosaVollzieht})` | K / N / D / P nach Plan §6.b |

`unit_lib.test.js` prüft die Wiedergabetreue des A0-Arms auf T88. Auf .301 ergibt M192 dieselben Gebotszeilen wie im Lauf.
Bei M193 und M197 (die erzählten 37 und 39 Gold) wird nichts gebucht, wie im Lauf. Die II-B-Records tragen keine
Modellantworten; dort braucht der A0-Arm geskriptete Antworten.

## Fixtures (`tests/v5x/fixtures`, `tools/v5x/make_fixtures.mjs`)

- `ivo`, `linn` und `mara.chat.json.gz` sind byte-gleiche Kopien des II-B-Korpus.
- `user30_t88.chat.json.gz` enthält User30 bis M198. Entfernt sind `swipe_info`, `extra.display_text` und `avereth.narration`/`hud`/`panel`/`perf`. Der Fold ist an allen 199 Nachrichten gleich dem Original.
- Prüfsummen und Quellen stehen in `MANIFEST.json`.

Neu erzeugen: `AVERETH_CORPUS=<docs-repo>/testrun_10b node tools/v5x/make_fixtures.mjs`. Prüfen: dasselbe mit `--check`.

## Abweichungen vom Entwurf

1. `tools/test_profile.mjs` wurde geändert (siehe oben). Das ist die einzige Änderung an bestehendem Code außerhalb von Stufe 0.
2. Es gibt kein neues Ereignis `trader.bound`. Die Bindung an einen Sitz ist `entity.updated {set: {trade, seat}}`, ein bestehender Ereignistyp.
3. „Gesehen“ und erzählte Labels stehen in einem Sidecar `state.v5x`. Es wird aus `note`-Ereignissen (`v5x.shown`, `v5x.label`) gebaut; der A0-Fold ignoriert diese Ereignisse.
4. Fensterbuchungen werden je Zug als Angebot `<windowId>.t<turn>` materialisiert, weil A0 für `bookPurchase` ein Angebot in `s.offers` und `lotLeft` braucht. Das Fenster selbst bleibt eine reine Projektion.
5. Der Kopf trägt `posts` statt `lines`, weil A0 `lines` schon für Zeilen-IDs nutzt, die der Fold zählt.
6. Der Sitz bzw. das Venue wird nur im Klon für `offerLocationWhy` anwesend gemacht.
7. Zu den Quote-Gründen kommen `limit`, `literal`, `outlier_*` und `counter` hinzu. Wer eine Quote annimmt, ohne Menge zu nennen, nimmt ihre Menge.
8. `takeGuard` lehnt ab statt zu quoten, wenn keine Regel die Sache bepreist.
9. A0 `goodsWhy` nimmt in Stufe 0 auch ein Array.
10. Der Literalwächter versteht nur englische Zahlwörter bzw. Ziffern (A0 `goldEvidence`).
11. Gaben NSC→PC bleiben beim A0-Pfad.

## Gegenproben (synthese §6.b, Aufgabe B)

Dateien: `b07`, `l14`, `t88_l61`, `b03_l71`, `i52`, `l77`, `i265` (Originalfälle), `s1`, `s5`, `s10`, `s11`, `s15`
(Szenarien auf dem Ladenfixture `tests/v4/counter_fixture.js`), `faults` (übrige Kombinationen F1–F10). Hilfen:
`tests/v5x/gp_lib.js` (A0-Kette `A0`, Prototyp-Zug `turn`/`V5` mit A0-Anteil, `who`, `note`), `tests/v5x/scen_lib.js`.
Jede Datei hat einen A0-Arm (Produkt .301 mit Stufe 0, Stub-llm; Originalbefehle aus `cmd.interpreted`, T88 mit
`plan.raw`/`extraction.raw`) und einen Prototyp-Arm, je in guter und fehlerhafter Fassung. B03 fährt zusätzlich .300 aus
`.300 (8a840f39)` nur lesend (übersprungen, wenn nicht vorhanden). Mit `V5X_OUT=<dir>` schreibt jede Datei ihre
Ergebniszeilen; `tools/v5x/gegenproben.mjs` führt sie zu `out/v5x/fault_matrix.json` (K/N/D/P je Fall, Fehler, Arm) und
`out/v5x/calls.json` (Aufrufe, Spielerzüge, Bestätigungen) zusammen.

Moduländerungen aus den Gegenproben (Begründung in den Kommentaren und im Bericht):
- **M1** `settle.js`/`market.js`: Objekt- und Zeilenname ist der Katalogname; ein erzähltes Label steht als `label`
  daneben, nie als Identität (B07 F1 war P).
- **M2** `market.js` `quoteBook`: Kanonangebote nur an ihrem eigenen Ort (B07 F7: Gildenfibeln in Rudds Laden).
- **M3** `consent.js`/`pipeline.js`: „gesehen“ nur durch Tresen oder eigene Worte des Spielers; Option `sight`
  (L14 F1 war P). Zwei Unit-Erwartungen umgestellt, die alte Regel steht dort unter `sight:'shown'`.

Offen: Gabe NSC→PC bleibt A0-Pfad; mit F3 und einem Extractor-Move an PC aus der Hand der Käuferin entsteht in beiden Armen
P (B03). Der Literalwächter ist nach X3 Pflicht (F6 ohne Wächter P bei Verkauf und unter der Blindgrenze); der Default im
Prototyp bleibt aus.
