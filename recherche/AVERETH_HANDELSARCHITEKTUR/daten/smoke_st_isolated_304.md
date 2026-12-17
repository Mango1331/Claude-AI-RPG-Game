# SillyTavern-Probe (isoliert) am Kandidaten .304

Kandidat `ce9f897c` (Engine 4.3.0-c.6.6.304, Handel Stufen 0–3). Der Produktcode ist seit `283ca2d3` unverändert:
`ce9f897c` stellt nur die Mock-Pläne zweier ST-Smokes auf den Vertrag cmd-2.0 um. Der Vermerk „uncommitted changes“
in den Rohberichten betrifft nur den nicht versionierten Ausgabeordner `out/`.

- SillyTavern 1.19.1 (82b64a4), Node 22.23.5, Chromium 158.0.8127.88
- Sandbox /tmp/avereth-st-sandbox, Mock-Provider (kein Modellaufruf, kein API-Schlüssel)

## Läufe

| Lauf | Stand | Modus | Ergebnis | Checks | Rot |
|---|---|---|---|---|---|
| 1 | `283ca2d3` | campaign_current | FAILED | 72/77 | 5 Folgefehler der Registrierung: k1NameFromHimself, narratedTurnThreeCalls, v2TakenByBoardCard, v2InContractPane, s14IntroHuntOnTheStartBoard |
| 1 | `283ca2d3` | stage | FAILED | 54/55 | noUnexpectedBrowserError („signal is aborted without reason“ am Stopp-Knopf), wie auf `e9929a83` und `996833b8` |
| 1 | `283ca2d3` | hud_matrix | FAILED | 94/98 | swipeNotPlannedAgain, n9CardShownInHud, n9DeclineBooksNothing, n9PayYesSellsOnce |
| 2 | `ce9f897c` | campaign_current (einmal wiederholt) | **OK** | **77/77** | – |
| 3 | `ce9f897c` | hud_matrix, nur die roten Checks (`AVERETH_HUD_MATRIX_ONLY='^warrior-pre-MEDIUM-unaware-approach-hud$\|^n9$'`) | FAILED | 36/39 | swipeNotPlannedAgain, n9DeclineBooksNothing; waysAgree ist im Teillauf ohne Vergleichsgruppe immer rot |

Angerechnet aus Lauf 1: stage (54/55, bekannter ST-Fehler) und die 94 bestandenen hud_matrix-Checks. Ein voller
hud_matrix-Lauf wurde nicht wiederholt.

## Ursachen

**campaign_current (Lauf 1, behoben):** Der Mock-Plan der Gildenanmeldung in `tools/st_live/campaign_base_smoke.mjs`
stand im alten Vertrag (`pay` mit `amount_gold`). Der Planner lehnte ihn ab, deshalb gab es keine Registrierung, und
alles danach schlug fehl. Mit `pay {to, gold, for}` ist der Modus 77/77.

**N9 (Lauf 1, zwei von drei behoben):** Der Smoke spielte den aufgezeichneten cmd-1.x-Plan von K14-R #16. Er verkauft
das Fell allein, und das ist keine Zeile des Buchs. Der übersetzte Plan wird deshalb eine Anfrage, es entsteht keine
Karte. Mit dem cmd-2.0-Plan aus `naturtest_finance.test.js` (K16_PLAN) gilt jetzt:
- Die Karte erscheint im HUD (n9CardShownInHud).
- „Ja“ sendet `#pay`, verkauft das Los genau einmal für 2 Gold (n9PayYesSellsOnce) und bleibt nach dem Reload einmalig
  (n9ReloadedOnce).

**Rest 1 · n9DeclineBooksNothing:** Nach „Abbrechen“ zeigt die Zeile weiter „Ja, verkaufen“ und „Abbrechen“ statt
„Verkaufen…“.
- Gebucht wird durch „Abbrechen“ nichts: Die Börse steigt erst mit „Ja“, einmal um 2.
- Unverändert seit `e9929a83` sind die Rückfrage im HUD (`src/ui/view/hub.js`, nur ein UI-Zustand) und der Treiber.
- Das Kartenmodell liefert genau eine Zeile (`paymentsModel`: `dec.pay.t16.1s`, sale, 2 Gold).
- Auf `e9929a83` kam die Karte aus der Antwort. Jetzt kommt sie aus dem Planner (Z6). Ein ST-Lauf mit derselben Karte
  auf A0 ist nicht möglich, weil A0 diesen Plan nicht kennt.
- Die Ursache ist offen und wird der GPT-Gegenprüfung vorgelegt.

**Rest 2 · swipeNotPlannedAgain:** Der Swipe der Antwort nach dem HUD-Zug erzeugt keine neue Fassung. Beobachtet wurde:
- Die ST-Swipe-Animation wird übersprungen (Warnung im Browserlog).
- Der Erzähler wird nicht oder nur ohne Abschluss gerufen; der Extractor fehlt.
- Die Swipe-Anzahl bleibt 1.
- Der Rücksprung auf die erste Fassung bleibt korrekt (swipeBackSameState), ebenso Reload, Bearbeitung und
  Wiederherstellung.

Gegenprobe mit demselben Einzelcheck auf mehreren Ständen:

| Stand | Produkt gegenüber `e9929a83` | Swipe-Check |
|---|---|---|
| `e9929a83` (zweimal) | – | grün |
| `8b4c6b8d` | `src`, `content`, `regex`, `index.js`, `manifest.json`, `style.css`, `tools/st_live`, `tools/replay`, `tests` bytegleich; nur `tools/trade_compare` geändert | rot |
| `30d878b3`, `604162fa`, `249a815f`, `ce9f897c` | geändert | rot |

Weil der Check auch am produktgleichen Stand `8b4c6b8d` rot ist, stammt er nicht aus den Produktänderungen dieses
Auftrags. Die Ursache in Sandbox oder Zeitverhalten ist offen und wird der GPT-Gegenprüfung vorgelegt.

**Nicht geprüft:** natürliches Modellverhalten (der Mock-Provider antwortet mit geskripteten Plänen); persönliche
SillyTavern-Profile; andere SillyTavern-Versionen als 1.19.1.
