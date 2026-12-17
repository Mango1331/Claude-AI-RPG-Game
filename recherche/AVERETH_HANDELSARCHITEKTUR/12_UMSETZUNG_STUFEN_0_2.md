# 12 · Umsetzung der Stufen 0–2

**Stand 17.12.2026.** Umsetzungsauftrag „Handels- und Zahlungsarchitektur“ nach [Kapitel 11](11_FACHPLAN_IMPLEMENTIERUNG.md),
mit den Nutzerentscheidungen HF1–HF7 jeweils A und den sieben GPT-Korrekturen des Auftrags.

| Stand | Rolle |
|---|---|
| `experiment/211-openrouter-helper-single-runner` @ `91cd56d1` | Ausgangsbuild: Kampfregie .303 aus KI-5 (`996833b8`) mit den angenommenen Kampf-Replay-Abweichungen (ENT-503) |
| `experiment/trade-consolidation` | Arbeitsbranch des Handels, Stufen 0–2, Vergleichswerkzeug, Abschlussabnahme |
| `experiment/211-openrouter-helper-single-runner` @ `e9929a83` | Produktstand nach der Abnahme: der Handelsbranch als Fast-Forward übernommen |
| `experiment/trade-architecture` (`src/v5x`) | Prototyp der Forschung; **nicht gemergt** |

Nach HF7-A begann der Handel auf dem Kampfkandidaten (`9b011d93`) und wurde zweimal auf den Produktbranch nachgeführt:
auf KI-5 (`4c80c480`) und auf die Kampf-Replay-Annahmen (`40c6086a`). Gemessen und abgenommen ist auf diesem gemeinsamen
Stand.

## 1 · Was umgesetzt ist

### Stufe 0 · Fakten

| Teil | Umsetzung | Commit |
|---|---|---|
| 0.1 Kasse | `coinMove` in `src/v4/cash.js`; alle 20 Goldbuchungen laufen darüber. Die Ereignisse bleiben bytegleich. `coinChainErrors` prüft „Kopf = Posten“ und dass die Börse nie negativ wird | `e363c8c4` |
| 0.2 Schlüssel und Profil | `wareKey`/`wareKeyOf` (Art, Basis, Rang, Qualität, Effekte). Gekaufte Objekte tragen `ware {key, line, seller}` ab der Entstehung. SUPPLY zählt Ware mit Profil nach ihrer Basis; das Kopfwort bleibt nur Rückfall | `005cd0f9` |
| 0.3 Eigentum | `owner` im Fold (`object.moved`): Verkauf macht den Käufer zum Eigentümer; Rückkauf oder Übergabe durch den Eigentümer selbst heben es auf; ein Teilstapel erbt es. TAKE ist gesperrt, solange ein lebender Eigentümer außerhalb der Party die abgelegte Sache besitzt (B03). Die Ablehnung ist für den Spieler sichtbar | `e363c8c4`, `ba6e0449` |
| 0.4 Ein GEAR-MARKET-Wertesatz | Erzähler und Katalog nennen die Werte des Angebotswegs (Stab 10/14/18/22), nicht mehr die Referenzkurve | `005cd0f9` |
| 0.5 Abgabe als ein Akt | Eine Übergabe von Vertragsware wartet auf die Abgabe. Scheitert die Abgabe, bleibt die Ware beim Spieler (B07 F1: N statt P) | `005cd0f9` |

### Stufe 1 · Ein Buch, sichtbare Preise

| Teil | Umsetzung | Commit |
|---|---|---|
| 1.1 `tradeOf` | Reihenfolge: typisiertes Gewerbe (`person.trade`, Vertrag `delta-2.4-trade`), dann Gildenclerk (L61, T88), dann Rolle, Ort und Muster als Rückfall. Regal, Spezialbestand und Planner lesen das typisierte Feld zuerst | `724abfee`, Nachtrag `7eee19a7` |
| 1.2 Preisautorität | Für F-Ausrüstung, Heil- und Stärkungsware gilt der Engine-Preis. Ein erzählter anderer Betrag wird `told` (`price_told`) und überschreibt nichts mehr. „PRICE CONFIRMED“ entfällt. Je Händler und Schlüssel gibt es eine offene Zeile. Feilschen im Gespräch erzeugt kein Gegenangebot | `0fc33da8` |
| 1.2 Tresen | Eine erzählte Zeile verdrängt das Regal nicht mehr. `replenish` (24-h-Nachschub) entfällt; das Alltagsregal hat Bestand `ample`. Erfasste Lose liefern nicht nach | `7a1403f1` |
| 1.3 Erzähler | `auth.trade` hält den Partner der Handelsschritte des Zugs. Der Erzähler sieht bei einem Fokus nur dessen Zeilen, Engine-Zeilen mit „engine price, fixed“. Spricht der Spieler einen Händler ohne Handelsschritt an, liest der Erzähler dessen Buch samt Tresen | `4bf4e331`, Nachtrag `ee228e46` |
| 1.4 Preisschild | Deutsche Systemzeile „PREISSCHILD — Händler · Ware · Preis (erzählt: …; es gilt der Engine-Preis)“; der Knopf läuft über die vorhandene Kaufkarte und `#pay` | `0fc33da8` |
| 1.5 Ankauf | Die Ankaufszeile der Engine (75 % Monsterressourcen, 50 % sonst) gilt für jeden Käufer, in HUD und Freitext. Ein Freitext-Verkauf steht als Engine-Gebot im Buch. Feste Erzählergebote für Ware mit Engine-Wert werden nicht mehr erfasst; der Gebotspfad bleibt für Ware ohne Regel | `724abfee` |
| 1.6 Tresensperre | `lineLocked` sperrt nur die Zeile einer offenen Kaufkarte, eines bedingten Kaufs oder Verkaufs (nach Objekt-ID), nicht mehr den ganzen Tresen | `7a1403f1` |
| 1.7 Lokale Quittung | Ein reiner Klick bucht auch im klassischen HUD lokal. `trade_local {grants, gone, coin}` steht am Eingabe-Datensatz. Der Leser `untoldTrade` speist `untoldOf`, gemeinsam mit den Kampfgaben. Der nächste erzählte Zug erhält den registrierten Block `trade_since` neben `combat_since`. Die Firewall kennt die schon gebuchten Abgänge und das Gold | `edc63a7e`, `f0aa4059` |
| 1.8 Zahlungen | Eine freie Zahlung an einen NSC bleibt eine Karte mit Knopf (HF4-A, seit .144). Neu: Lehnt der Empfänger oder Verkäufer in der Antwort ab (`card {refused}`), schließt die Karte im selben Zug; es gibt keinen ausführbaren Knopf mehr | `a0fd87f7` |
| 1.9 Z3 | Eine Zusage zu einer Zeile mit widersprochenem Preis bucht nicht. Sie öffnet die Kaufkarte, und `#pay` bucht zum Engine-Preis. Nennt der Spieler den Engine-Preis selbst (Z6) oder klickt im HUD (Z2), bucht der Zug sofort | `0fc33da8` |

### Stufe 2 · Richtpreise als Daten

| Teil | Umsetzung | Commit |
|---|---|---|
| Tabelle | `content/prices.json`: 5 Dienste nach typisierter Dienstart, 6 Grundwaren nach genauem Katalognamen. **`approved: false`**: Ohne Freigabe bleibt die Stufe aus (§7.3 Rückbau) | `c5f960cc` |
| `priceOf` | Marktpreis, Katalogwert oder Richtpreis × (1 + Effektaufschläge) × Gewerbefaktor × Regionalfaktor. Die Faktoren sind Daten und neutral | `c5f960cc` |
| Sonderzeile `special` | Profilpreis, eigener Schlüssel, Bestand 1 | `c5f960cc` |

Die vorgeschlagenen Werte stehen zur Balancing-Durchsicht in [14 §3](14_ABSCHLUSSABNAHME.md#3--richtpreise-zur-balancing-durchsicht).

## 2 · Die GPT-Korrekturen des Auftrags

| Korrektur | Umsetzung |
|---|---|
| 1 · Warenklasse, Handelsrichtung und Objekt-/Stapelidentität trennen | Der Schlüssel `wareKey` ist die Warenklasse ohne Richtung und ohne Objekt-ID. Die Richtung steht an der Zeile und im Planner-Schritt. Das Objekt trägt `ware {key, line, seller}`, ein Teilstapel erbt das Eigentum, die Sperre am Tresen gilt je Objekt-ID |
| 2 · Edit/Revision statt neuer Rückgängig-Mechanik | Es gibt keinen Rückgängig-Knopf. Die lokale Buchung steht am Eingabe-Datensatz und folgt dessen Revision; Regenerate, Swipe und Bearbeiten nach der Buchung decken die bestehenden Tresentests ab |
| 3 · Bei abgelehnter Zahlung kein ausführbarer Knopf; NSC-Autonomie | `card {refused}` schließt die Karte im selben Zug, mit der Systemzeile „ZAHLUNG ABGELEHNT“. Der NSC entscheidet in der Erzählung, die Engine bucht nichts |
| 4 · Verbindliche Standardpreise trotz fehlerhaft erzähltem Feilschen | Der erzählte Betrag wird nur `told`. Es gibt keine zweite Zeile und kein Gegenangebot. Die Folge O4 des Vergleichs (HF2-B) wird deshalb nicht angewandt ([13 §4.2](13_OPENROUTER_VERGLEICH.md#42-warum-hf2-b-nicht-angewandt-wird-o4)) |
| 5 · Rückgabe und Geschenk heben die Eigentumssperre auf | Übergibt der Eigentümer selbst die Sache an den Spieler, wird der Spieler Eigentümer. Eine Übergabe durch Dritte hebt die Sperre nicht auf (eigener Test) |
| 6 · Doppelbuchungsschutz gemeinsam mit der Kampfarchitektur | Ein Verzeichnis unerzählter Buchungen (`untoldOf`) für Kampfgaben und `trade_local`, Blöcke `combat_since` und `trade_since`, `engine_booked` in der Firewall nach Objekt-ID und Gold. Die Gegenprobe ohne Datensatz zeigt die alte Doppelbuchung (Empfangskarte über den schon gebuchten Erlös) |
| 7 · UI-Handel deterministisch | Ein Doppelklick auf „Kaufen“ sendet eine Nachricht, eine seit dem Zeichnen geänderte Welt sendet nichts, eigene Worte neben dem Klick bleiben ein erzählter Zug (Browsertest). Veraltete Preise, Warenkörbe, Teilstapel und Wiederholung prüfen die bestehenden Tresen- und Korbtests, die weiter grün sind |

## 3 · Tests

**Neu:** 53 Tests in `tests/v4/handel_stufe0.test.js` (19), `handel_stufe1*.test.js` (26) und
`handel_stufe2_richtpreise.test.js` (8); dazu 2 Browsertests in `tests/ui/handel_stufe1_hud.test.js`. Jede Stufe wurde
mit gezielten Tests abgenommen. Den vollen Core gab es nur an den Meilensteinen (Arbeitsweise vom 17.12.2026).

**Angepasste Alttests.** Jede Anpassung steht mit Grund im Testkommentar. Testabsicht und Referenzdateien bleiben
erhalten.

| Stufe | Test | Grund |
|---|---|---|
| 1.2 | `arch1_offers` (1), `nutzertest_price_notice` #5, #10 | „PRICE CONFIRMED“ wird zum Preisschild; #10 zusätzlich: kein Preisschild neben einer bedingten Zeile |
| 1.2 | `d133_gear` „291 · witnessed counteroffer …“ | Feilschen ändert den Engine-Preis nicht (HF2-A, GPT-Korrektur 4); eine Zeile je Schlüssel |
| 1.2 | `patch123_pp_prices` „non-gear goods and lodging …“ | Heilware hat den Katalogwert; Unterkunft bleibt bis Stufe 2 erfasst |
| 1.2 | `pilot01_k2_purchase_object` K2 | Der Laden erzählt den Engine-Preis (140) statt 15; sonst Preisschild nach Z3. Die Absicht (Objektbindung) bleibt |
| 1.2 | `d3_trade` N1-T-41003 #8 | Manatränke werden Lampenöl (Ware ohne Preisregel); die Absicht (Mengenzählung) bleibt |
| 0.3 | `trade_hud_207` M61 | Vergleich mit der Referenzdatei ohne das neue Feld `sold_to`; die Datei bleibt unverändert |
| 1.2 | `patch_run17` T56 | Zwei erzählte Manafläschchen sind eine Engine-Zeile, 50/30 `told` |
| 1.2 | `fix146_batch21_integration` .146 | Der erzählte Säbel 180 wird keine zweite Zeile neben der Regalzeile; Kauf über die Regalzeile zu 260 |
| 1.2 | `stage_trade_routine` (3 Tests) | `ample` statt Nachschub nach 24 h; nach dem Ausverkauf steht ein neues Regallos; der Stabbestand steht neben erzählten Angeboten |
| 1.1 | `contracts` | Vertrag `delta-2.3-atlas` wird `delta-2.4-trade` (Gewerbefeld) |
| 1.5 | Gebotsalttests (`user30_ap3_trade`, `user30_gpt_rest_trade`, `u28_trade_ids`, `trade_hud_207`, `fix154_repair_diagnostics`, `user29_ap5_hud` P27, `patch_batch16_false_refusals`, `patch_batch101_trade`) | Die Gebotsmechanik ist nur noch für Ware ohne Engine-Wert zuständig. Die Tests laufen dafür auf Beute ohne Regel (Helfer `handel_ohne_regel.js`); ihre Referenzdateien bleiben unverändert |
| 1.7 | `r281_context_register` F5a | Die registrierte Quelle `trade_since` steht nach `combat_since` (Muster der Kampfregie); die Digests bleiben unverändert |
| Abnahme | `nutzertest_take_bought` TAKE-01 #28 | „one gold for the pot“ bucht nicht mehr zu 1 Gold: Die Salbe ist Heilware mit Engine-Preis 24 (Stufe 1.2/1.9). Geprüft werden jetzt die Rückfrage ohne Buchung und die Annahme zum Engine-Preis, die genau einen Topf vom Tresen gibt. Die Absicht (Besitz nur durch Kauf, keine Doppelbuchung) bleibt; die Fixture ist unverändert |

## 4 · Abbaubilanz

| | Prognose Stufen 0–2 [E] ([11 §7.6](11_FACHPLAN_IMPLEMENTIERUNG.md#76-abbaubilanz-e)) | gemessen (`src/`, `git diff 91cd56d1`) |
|---|---|---|
| entfernt | 275–475 | 123 |
| neu | 220–440 | 703 |
| netto | +165 bis −255 | **+580** |

Dazu kommen die Daten `content/prices.json` und `content/deltas.json` (+48 Zeilen) sowie Tests und Werkzeuge.

**Entfernt** sind das Überschreiben erzählter Preise samt „PRICE CONFIRMED“, die Verdrängung am Tresen, der 24-h-Nachschub,
die abweichende zweite GEAR-MARKET-Wertereihe und die Erfassung von Erzählergeboten für Ware mit Engine-Wert.

**Nicht entfernt** sind die Namensvergleiche (`sameArticle`, `sameWant`, `displayedWare`, `headOf`; 37 Stellen wie auf
KI-5). Sie bleiben Rückfall für Objekte ohne Profil. Ebenso bleiben die Händlermuster: Sie sind in `tradeOf` gebündelt
und bleiben Rückfall bis Stufe 3.

**Warum die Bilanz über der Prognose liegt:**
- **Weniger entfernt (123 statt 275–475).** Die dreifache Händlererkennung ist in `tradeOf` gebündelt, aber nicht
  ersetzt: Die Muster bleiben bis Stufe 3 Rückfall. Die Kartenpfade für eindeutige Beträge und die übrigen englischen
  Systemzeilen des Handels hängen am Altpfad der Zustimmung und bleiben deshalb ebenfalls.
- **Mehr neu (703 statt 220–440).** Die größten Posten sind:
  - `world.js` (+135/−27): Preisautorität, Z3, Eigentum, Gewerbe neuer Personen, Kartenablehnung;
  - `counter.js` (+120/−39): `tradeOf`, Buch, `ample`, Zeilensperre, Ankauf, lokale Quittung;
  - `items.js` (+106/−4): Warenschlüssel, `priceOf`, Richtpreise, typisiertes Gewerbe am Regal;
  - `commands.js` (+95/−7): `auth.trade`, Kartenantwort, Preisschildkarte.
- Ein Teil davon geht auf GPT-Korrekturen des Auftrags zurück, die die Prognose nicht kannte: die Kartenablehnung, Rückgabe
  und Geschenk, die Firewall für Gold und Abgänge und die Zeilensperre je Objekt.
- Die Wortmuster wachsen nicht: Die Stufen 0–2 fügen keine Wortliste und kein Wortmuster hinzu.

Der große Abbau (etwa 875–1.750 Zeilen, Wortmuster von etwa 245 auf 90–130) gehört zu Stufe 3. Er entfällt mit HF6-A
([13 §4.1](13_OPENROUTER_VERGLEICH.md#41-warum-hf6-a)).

## 5 · Bekannte Altfehler, nicht behoben

Nach dem Auftrag werden unabhängige Altfehler nicht repariert:
- Eine servierte Mahlzeit erscheint im Erzählerkontext als „SERVICES OFFERED: … · 9007199254740991 left, … gold for them“.
  Ursache: `purchaseQuantityLimit` gibt für Dienste `Number.MAX_SAFE_INTEGER` zurück, und `leftText` druckt ihn. Auf
  KI-5 (`996833b8`) ist das identisch.
- Rüstung kostet weit weniger als eine Waffe derselben Qualität. Schwere Rüstung (Kettenhemd, Plattenpanzer) kostet
  48/64/72/88/104 Gold von crude bis exceptional, Waffen 48/80/140/260/480. Selbst die schwere Rüstung „fine“ (72) ist
  billiger als die common-Waffe (80). Diese GEAR-MARKET-Werte gab es schon auf KI-5. Sie gehören zur Balancing-Durchsicht ([14 §3](14_ABSCHLUSSABNAHME.md#3--richtpreise-zur-balancing-durchsicht)).

## 6 · Verträge, Build und Spielstand

- **Extractor-Vertrag:** `delta-2.4-trade` (Gewerbefeld `person.trade`, optionale Antwort `card {refused}`). Der Kontext des
  Erzählers ist geändert (Fokus, feste Engine-Preise, `trade_since`).
- **Planner-Vertrag:** unverändert (HF6-A).
- **Build-Nummer:** Der Handel trägt weiter `4.3.0-c.6.6.303`.
  - Abnahme und Replay-Prüfung liefen mit dieser Angabe.
  - Die angenommenen Replay-Abweichungen tragen sie ebenfalls (`accepted.json`, Feld `engine`).
  - Die Nummer `.304` gehört deshalb zur Auslieferung, zusammen mit der freigegebenen Annahme der Handelsabweichungen
    ([14 §5](14_ABSCHLUSSABNAHME.md#5--offene-nutzerentscheidungen-und-folgeaufträge)).
- **Spielstand:** Nach dem Update beginnt eine neue Kampagne (§7.2, Spielstandsregel).
