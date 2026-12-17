# 17 · Testanpassungsbedarf nach Build .304

**Stand 17.12.2026 · Kandidat `experiment/trade-consolidation` @ `ce9f897c` (Engine 4.3.0-c.6.6.304; Produktcode wie `283ca2d3`).**
Dieses Kapitel trennt die roten Prüfungen der Abschlussabnahme ([16 §6](16_UMSETZUNG_STUFE_3.md#6--abschlussprüfung))
in drei Gruppen:
- veraltete Erwartungen;
- vorbestehende Fehler;
- offene Referenzpflege.

Die Produktfehler der Abnahme sind behoben. Keiner der hier gelisteten Fälle bucht im Spiel etwas Falsches. Die
Anpassung oder Streichung gehört nach der Nutzeranweisung vom 17.12.2026 in einen eigenen Testauftrag; in diesem Auftrag
wurde keine weitere Testdatei angepasst.

## 1 · Veraltete Testerwartungen

### 1.1 Folge der Richtpreisfreigabe (37 Tests in 19 Dateien)

Nachweis: Mit `approved: false` in `content/prices.json` bestehen alle 37; nur die Freigabe ändert ihr Ergebnis.
Die Tests erwarten den **erzählten** Preis einer Tabellenleistung oder -ware (Zimmer 3, 4, 5, 8, 10 oder 12 Gold, Essen
4, Seil 8). Seit der Freigabe gilt der Richtpreis (Bett 7, Mahlzeit 3, Seil 2). Der erzählte Betrag wird told und
steht im Preisschild; eine Zusage zum erzählten Betrag wird ein Preisschild (Z3/Z6) statt einer Buchung.

| Datei | Tests | was abweicht |
|---|---|---|
| `tests/v4/c6651_lodging.test.js` | 5 | Zimmerpreis der Antwort (4 bzw. 6) statt Richtpreis 7: Schlaf nicht im bezahlten Zimmer, Karte statt Buchung |
| `tests/v4/fix185_payment.test.js` | 5 | Zimmer zu 3 aus T39 wird nicht gebucht; Folgeprüfungen PAID HERE |
| `tests/replay/mechnt_price.test.js` | 3 | Zimmer 4 und Los 12 (M3-M-32059) |
| `tests/v4/fix186_paid_here.test.js` | 3 | zwei Nächte zu 3/5; eine Prüfung liest danach eine fehlende Zeile (`null`) |
| `tests/v4/ap07_lodging_identity.test.js` | 2 | Bett nicht gebucht, daher keine Unterkunft am Gasthaus |
| `tests/v4/arch4_trade.test.js` | 2 | Zimmer im selben Zug nicht gebucht, Schlaf NOT DONE |
| `tests/v4/arch5_gegenproben.test.js` | 2 | Bett bei Maren; erfasste Zeile mit Richtpreis |
| `tests/v4/k1_korrektur.test.js` | 2 | K1-02: Preisschild statt Ablehnung bzw. Buchung |
| `tests/v4/patch_prebatch99.test.js` | 2 | wiedergeöffneter Bestand, GO-Sperre: Preisschild statt Ablehnung |
| `tests/v4/user29_ap2_trade_reader.test.js` | 2 | P07/P10: Zimmerzeile 7 statt erzählt |
| `tests/v4/d133_gear.test.js` | 1 | Seil ist Tabellenware: Zeile mit Engine-Preis trotz fehlendem Beleg der erzählten 8 |
| `tests/v4/d3_trade.test.js` | 1 | „pay the innkeeper“ zu 5 Gold: Preisschild zu 7 |
| `tests/v4/fix154_repair_diagnostics.test.js` | 1 | Zeilenpreise 7/6/6 statt 10/20 |
| `tests/v4/fix187_paid_work.test.js` | 1 | Bad, Heiler, Zimmer und Essen mit Richtpreisen (Summe 45 statt 50) |
| `tests/v4/patch10b3b.test.js` | 1 | Der Testzustand hat kein `last`; die told-Meldung der Bettzeile wirft beim Eintragen in `last.rejected`. Im Spiel besteht `last` immer |
| `tests/v4/patch123_pp_prices.test.js` | 1 | „lodging keeps its narrated price until stage 2“: seit der Freigabe gilt der Richtpreis |
| `tests/v4/patch_payment_floor113.test.js` | 1 | ein gebuchtes Zimmer kostet 7 statt 8 |
| `tests/v4/patch_run20_technical.test.js` | 1 | Neupreis derselben Begegnung (Tabellenleistung) |
| `tests/v4/r282_or282.test.js` | 1 | C01: Paket mit Unterkunft |

**Empfehlung:** Ein Test, der den erzählten Preis selbst prüft (Rückbau, Erfassung, Paketpreis), setzt wie
`handel_stufe2_richtpreise.test.js` den Rückbau `approved: false` in seinem Inhalt. Ein Test, der Buchung, Schlaf oder
PAID HERE prüft, erzählt den Richtpreis. Zwei Dateien aus dem Pflichtfilter der Korrekturphase (`fix185_payment`,
`patch_payment_floor113`) gehören in die erste Runde.

### 1.2 Folge von Stufe 3 (1 Test)

| Datei | Test | was abweicht |
|---|---|---|
| `tests/v4/arch1_offers.test.js` | (5) Feilschen: der alte Preis bleibt nicht kaufbar | Die Annahme des ersetzten Angebots ist jetzt eine Anfrage ohne Preis (`pending`, `no_price`) statt `refused`. Gezahlt wird wie erwartet nichts |

### 1.3 SillyTavern-Smokes

**Pläne im alten Vertrag.**

Der Mockprovider dieser Smokes antwortet mit Plänen im Vertrag cmd-1.x (`pay` mit `amount_gold`, `buy`, `sell`,
`offer.accept`). Der Produkt-Planner lehnt solche Pläne ab, deshalb scheitern die Prüfungen danach.
- **Umgestellt** in `ce9f897c`, weil die Abnahme sie braucht:
  - `tools/st_live/campaign_base_smoke.mjs` (Standardmodus `campaign_current`): eine Zeile, die Gildenanmeldung mit
    `pay {to, gold, for}`;
  - `tools/st_live/hud_matrix_smoke.mjs` N9: die Verkaufskarte mit dem cmd-2.0-Plan aus `naturtest_finance`, Erlös
    2 Gold statt 1.
- **Offen** (Modi nur auf Anforderung):
  - `campaign277_smoke.mjs`;
  - `campaign278_smoke.mjs`;
  - `finance_smoke.mjs`;
  - `growth274_smoke.mjs`;
  - `pilot01_smoke.mjs`.

**Offene Befunde der Abnahme** (zur GPT-Gegenprüfung, [daten/smoke_st_isolated_304.md](daten/smoke_st_isolated_304.md)):
- `hudMatrix_n9DeclineBooksNothing`:
  - „Abbrechen“ auf der N9-Karte schließt die Rückfrage im ST-Lauf nicht sichtbar.
  - Gebucht wird nichts.
  - `src/ui/view/hub.js` und der Treiber sind unverändert; das Kartenmodell liefert eine Zeile.
  - Ursache offen: Produkt oder Smoke.
- `hudMatrix_swipeNotPlannedAgain`:
  - Der Swipe nach einem HUD-Zug erzeugt keine neue Fassung.
  - Er ist auch am produktgleichen Stand `8b4c6b8d` rot, `e9929a83` ist grün.
  - Er stammt daher nicht aus den Produktänderungen dieses Auftrags. Ursache offen: Sandbox oder Zeitverhalten.

## 2 · Vorbestehende Fehler (22 Tests in 16 Dateien, wie auf A0)

Diese Tests sind auf A0 (`e9929a83`) und auf der Kampfbasis rot und unverändert. Keiner gehört zum Handel; die
meisten betreffen Reise, Ort, PULSE und Quest.

- **Replay:**
  - `tests/replay/reference_test.js` K1-07, A2 und „four quick runs“ (offene Referenzfälle, §3);
  - `mechnt_waytime` B-01;
  - `naturtest_chains` Kette D;
  - `naturtest_travel` T4;
  - `nutzertest_desk_way` DESK-02;
  - `nutzertest_dungeon_gate` DUN-01;
  - `r286_continuity` B3 und D2.
- **v4:**
  - `fix182_quest_status_forms` P2-5;
  - `k1_korrektur` K1-04 ×2;
  - `living_world` Scarp Hold;
  - `patch2` 11;
  - `patch5` ×2;
  - `pulse_a` ×2;
  - `quest_families` 15 Minuten;
  - `r277_places`;
  - `r281_context_register` F5a.

## 3 · Replay-Referenz

Stand am Kandidaten: 610 Fälle weichen von der Referenz ab, 201 sind angenommen (186 Kampf, 15 Handel), **409 offen**.
Vergleich mit `e9929a83` (344 offen):

| Gruppe | Fälle | Prüfung in diesem Auftrag | Bedarf |
|---|---|---|---|
| offen schon auf der Kampfbasis KI-5 | 247 | 33 ändern sich durch Stufe 3, davon 2 in der Goldbuchung (b16-rogue-sale#79, b19-warrior#157), einzeln begründet | wie bisher, nicht pauschal annehmen |
| Handelsvorschläge aus Kapitel 14 mit geändertem Fingerabdruck | 82 | je Fall gegen `e9929a83`: 76 gleiche Goldbuchung, 61 gleiche Buchungsereignisse; 6 mit anderer Goldbuchung einzeln begründet ([16 §6.2](16_UMSETZUNG_STUFE_3.md#62-replay-wirkung-auf-die-goldbuchung)) | je Fall neu annehmen, mit Ursache „Stufe 3“ oder „Richtpreis“ |
| neu offen (auf `e9929a83` referenzgleich) | 80 | 76 gleiche Goldbuchung; 4 mit Buchung statt HUD-Rückfrage (b17-warrior#71, #73, b19-warrior#245, #341), einzeln begründet | je Fall annehmen |

**Vorgehen für die Referenzpflege:**
1. `node tools/replay/replay.mjs --check … --result <Datei>` am Kandidaten.
2. Je Fall mit `recordFingerprint` und den Buchungsereignissen gegen `e9929a83` vergleichen, wie in Kapitel 16 §6.2.
3. Nur einzeln begründete Fälle eintragen. Kein `--rebase`, solange Fälle offen sind.

**Modern-Korpus:** 298 Einträge, 256 offen, gleiche Anzahl wie auf `e9929a83`; nicht pauschal annehmen.

## 4 · Bereits entfernte oder angepasste Tests

Alle Änderungen an Tests in diesem Auftrag stehen mit Begründung in
[daten/stufe3_testanpassungen.txt](daten/stufe3_testanpassungen.txt): 26 gestrichene Tests entfernter Heuristiken und
die Anpassungen je Datei.

## 5 · Reihenfolge für den Testauftrag

1. Die beiden Pflichtfilter-Dateien `fix185_payment` und `patch_payment_floor113` (§1.1).
2. Die übrigen 35 Richtpreis-Erwartungen und `arch1_offers` (5).
3. Die SillyTavern-Smokes mit altem Vertrag (§1.3), sobald ein Modus gebraucht wird.
4. Die Replay-Referenzpflege (§3).
5. Die vorbestehenden Fehler (§2) gehören zu ihren eigenen Themen, nicht zum Handel.
