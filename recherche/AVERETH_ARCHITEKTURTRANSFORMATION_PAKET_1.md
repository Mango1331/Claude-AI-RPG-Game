# Avereth – Architekturtransformation, Paket 1: Vorbereitung, geschützte Mechanik und Wirtschaft

**Stand:** 08.12.2026 · **Fachplan:** `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13 und §14 mit GPT-W-01 bis GPT-W-03 (§0–12 nur Historie) · **Entscheidungen:** ENT-409–417
**Branch:** `experiment/287-architecture-simplification` (nur `avereth-engine`), Basis A0 `851f6278` (Engine .287), Ende ``89a0e855``
**Versionierung:** keine reguläre Engineversion. Die geänderten Vertragsrevisionen sind als experimentell markiert: `delta-1.23-exp-arch1`, `cmd-1.12-exp-arch1` und `plan-c0.7-exp-arch1`. Es gibt keine Spielstandmigration zwischen Experimentbuilds (§13.9).
**Status:** Paket 1 ist umgesetzt und wartet auf die Gegenprüfung. Der reguläre Entwicklungszweig, das persönliche SillyTavern-Profil und der Kanon sind unverändert. Eine Kanonbereinigung folgt erst nach der Annahme.

---

## Ergebnis in Kürze

- **Zielkorpus und A0-Messung (1A):**
  - 44 Originalausgangspunkte, jeweils mit Folgezug.
  - Sie laufen ohne Provider und reproduzieren A0 im bisherigen Münzsystem 44/44 exakt.
  - Gemessen ist auch der geografische Kontextanteil.
  - Deltatypen, Ablehnungsregeln und Tests sind nach P/D/V/S klassifiziert.
- **P-Fehler (1B, noch im alten Münzsystem):**
  - Eine Reparatur engt den Preiswillen nur noch ein.
  - Die Gildengebühr wird ohne Personenauflösung gebucht.
  - Die gegenseitige Wartelage zwischen Gebühr und Registrierung ist aufgelöst.
  - Beide Codex-Originale, ihre Gegenfälle und K3-24042 E4 sind grün.
- **Einheitswährung Gold (1C):**
  - ganzzahlig, wertgleich (1 cp = 1 Gold), kein Rebalancing.
  - Es gibt einen gemeinsamen Betragsleser. Andere Münzwörter werden nie still umgerechnet (GPT-W-03).
  - Die Testfixtures sind gesondert und reproduzierbar umgestellt.
  - Die historischen Korpora werden nur beim Laden angepasst.
- **Ein Angebotssystem (1D):**
  - Ein Kaufpfad für Standardware, kreative Ware und Dienste.
  - Dienste erscheinen jetzt im selben Handels-HUD.
  - Eine bezahlte Leistung wird in derselben Begegnung nicht erneut abgebucht.
  - PAID HERE nennt jede bezahlte, noch geschuldete Leistung.
- **Weltlore und Modellkontexte (1E):**
  - Der Lorebook-Eintrag zur Währung ist ersetzt.
  - Ein knapper Gold-Satz steht in jedem V4-Erzählzug, mit eigenem Kontingent.
  - Kein Szenenabschnitt wird verdrängt.
- **Nachkorrektur 1C (in der Abschlussprüfung gefunden):** Der Konverter hatte Sekunden und Lebensalter („2 s“, „50s“) als Silber gelesen. Betroffen waren nur Texte in Tests, Werkzeugmeldungen und einer Fixture, keine Werte. Der Fehler ist korrigiert und mit einem Rot/Grün-Test abgesichert.

## Selbstprüfung (Auftrag §11)

| Frage | Befund |
|---|---|
| Alte Münzmechanismen entfernt? | **Ja.** Entfernt sind der Mehrmünzleser, `coinFromWords`, `splitCoin` und `formatCoin`, die Kurse `rules.currency`, `currency_quote` in den Befehls- und Deltaverträgen, die Umrechnungskorrektur gemeldeter Zahlen und die Felder `*_cp`. Verbliebene Kupfer- und Silberwörter dienen nur der Erkennung (§5). |
| Einfacher? | **Ja, bei gleicher Produktgröße.** Produktdateien: +1058/−1009 Zeilen. Der Betragsleser ist eine Quelle statt mehrerer. Die Sonderliste „nur Bett und Mahlzeit im HUD“ entfällt. Neu sind nur zwei kleine Funktionen (`paidServices`, `paidHere`) statt einer Shop- oder Lagerarchitektur. |
| Kreative Angebote frei? | **Ja.** Erzählte Waren und Dienste werden einmal gespeichert und zum gespeicherten Preis gekauft; sie müssen nicht im Katalog stehen. Werte kommen nur aus Engineprofilen und sind unabhängig vom Preis (GPT-W-01, Test (2) und (10)). |
| Gespeichertes Angebot wiederverwendet? | **Ja.** HUD, Freitext und Vorabzustimmung buchen über `bookPurchase` gegen die gespeicherte Position. Kein Angebot entsteht neu, nur weil gekauft wird. Eine erneut erzählte, schon bezahlte Leistung wird nicht neu angeboten. |
| Werte und Bezüge erhalten? | **Ja.** Alles ist wertgleich übertragen. Alle 138 Fixtures sind byteweise `fixtureText(<A0-Original>)` des korrigierten Konverters. Replay, Modern und P0 laufen unverändert gegen ihre Referenzen; Abweichungen sind einzeln begründet (§8). |
| Spielerautorität und Besitzschutz? | **Gestärkt.** Eine Reparatur weitet den Preiswillen nie mehr aus. Zustimmung zum billigeren Preis ist keine Zustimmung zum teureren (GPT-W-02). Ohne gedeckte Zustimmung, bei zu wenig Guthaben, über dem Vorrat oder über der Grenze wird nichts gebucht. Ein Empfänger, den der Spieler nennt, bindet. Besitzschutztests sind unverändert grün. |
| Währung konsistent? | **Ja.** Gold ist durchgehend die Währung: in Planner, Extractor, Erzähler (auch ohne Wirtschaftstrigger), Lorebook, Engine-Lore, Regeltexten, Befehls- und Deltaverträgen, Brettgenerator, HUD und Startwerten. Erzählerkarte und Presets nennen keine Münzsorte. Andere Münzwörter führen zu einer Rückfrage oder zu „kein Preis“. |
| Rest für Paket 4? | Ja, benannt in §9: Extractor- und HUD-Vertrag (§13.9), erzählte Widersprüche zu gebuchten Ergebnissen, Reihenfolge im selben Zug und kreative Ausrüstung ohne Grundtyp. |

---

## 1 · Messung und Korpus

**Zielkorpus** (`tests/corpus/target/`, Commit `edf70bae`, wiederverwendbar für die Pakete 2–5):

- **Umfang:** 44 Originalausgangspunkte aus 12 Läufen (A0-19014, A0-24041, A0-24042, A0-24046, A0-24049, K0-24042, K1-24046, K2-24049, K3-24041b, K3-24042, K3-24042b, K3-24049b).
- **Je Fall:** Eingabe, Folgeeingabe, Fehlerklasse, P/D/V/S, Zielpaket, Spielerabsicht, Legitimität, A0-Befund, Zielverhalten und Münzwortkennzeichen (`money`).
- **Originale:** liegen unverändert von `main` vor, mit SHA-256 der Quelldateien.
- **Runner:** `tools/corpus/run.mjs` spielt jede Eingabe mit den aufgezeichneten Modellantworten nach. Es gibt keinen Provider und keine Kosten. Danach spielt er die Folgeeingabe auf dem neuen Zustand.
- **Klassen:** 22 P, 13 V, 3 D, 2 D/V, 2 P/D, 1 P/V, 1 V/P.
- **Zielpakete:** 16 für Paket 1, 9 für Paket 2, 11 für Paket 3, 8 für Paket 4.

**A0-Ausgangsmessung** im bisherigen Münzsystem (`a0_baseline.json`): 44/44 Projektionen exakt wie aufgezeichnet, 0 Fehler.

**Geografischer Kontextanteil an festen Zuständen** (A0 → Ende Paket 1):

| Rolle | Einheit | Anteil A0 | Mittel gesamt / geo A0 | Anteil Ende P1 | Mittel gesamt / geo Ende |
|---|---|---|---|---|---|
| Planner (Zustandskontext) | Zeichen | 13,5 % | 6989 / 947 | 13,5 % | 7000 / 948 |
| Erzähler (gepackte Abschnitte) | Token | 5,7 % | 2640 / 151 | 5,7 % | 2673 / 151 |
| Extractor (Zustandskontext) | Zeichen | 7,8 % | 11393 / 892 | 7,9 % | 11371 / 894 |

- **Statische Regeln:** Die Systemnachricht ist nur per Wortheuristik geschätzt (Planner 41 %, Extractor 61 %). Das ist als Obergrenze zu lesen.
- **Erzähler:** Er wächst je Zustand um 33 Token. Das sind der Gold-Satz (28 Token) und der neue Lore-Text.

**Klassifikation** (`klassifikation.json`):

- Deltatypen und Ablehnungsregeln sind von Hand nach §13.1, §13.7 und §13.8 eingeordnet.
- Tests sind nach Dateiname und Inhalt eingeordnet, heuristisch. Vor jedem Entfernen ist jede Datei einzeln zu prüfen.

| Klasse | Dateien | davon mit Münzwörtern |
|---|---|---|
| P | 278 | 108 |
| Werkzeug/Legacy | 49 | 10 |
| V/S-Restriktion | 43 | 4 |
| Vertrag | 31 | 10 |
| D/V | 30 | 10 |
| UI | 17 | 6 |
| gemischt | 12 | 1 |

**Währungs- und Architekturwirkung getrennt:**

- Jeder Fall trägt `money`.
- `--gold` passt die Aufzeichnung beim Laden wertgleich an, mit dem Konverter aus 1C. Die Originale bleiben unverändert.
- Eine Abweichung lässt sich so der Währungsdarstellung oder der Mechanik zuordnen.

**Endmessung** auf ``89a0e855``: `node tools/corpus/run.mjs --gold`, 39/44 Projektionen exakt wie die wertgleich angepasste Aufzeichnung, 0 Fehler. Die Abweichungen sind in §2 und §8 aufgeschlüsselt.

## 2 · P-Korrekturen (1B, im bisherigen Münzsystem umgesetzt, in Gold weitergeführt)

**(a) Reparatur weitet den Preiswillen nicht aus** (K3-24042 E26/E27; `interpret.narrowConsent`).

- **Regel:**
  - Eine Planner- oder Interpreter-Reparatur, ihre Nachnormalisierung und die Hint-Reparatur halten jeden Handels- und Zahlungsschritt am selben Schritt der ersten Antwort fest.
  - Dabei gibt es kein `any_price`, keine höhere Grenze oder Zahlung, keine niedrigere Verkaufsuntergrenze, keinen anderen vereinbarten Preis und keine weiteren Einheiten oder Positionen.
  - Eine Grenze der ersten Antwort bindet nur, wenn die Spielernachricht sie mit eigenen Worten trägt (`60fad91d`). Eine erfundene Zahl engt nicht ein und weitet nicht aus.
- **Betrag ohne ganzes Guthaben:** Ein Betrag, der kein ganzes Guthaben ist (ein halbes Kupfer, heute ein halbes Gold), wird nie gebucht. Der Verkäufer nennt ein bepreistes Gegenangebot.
- **E26 „I buy the two small loaves for a half-copper“:**
  - A0: Die Reparatur weitete auf `any_price`, es folgte ein bedingter Kauf.
  - Jetzt: `buy` wird abgelehnt (`no whole amount`), Münzen bleiben 57.
- **E27 „The two loaves for 1 gold, like you said“:**
  - Genau ein Kauf zu 1 Gold, 57 → 56.
  - Auf dem aufgezeichneten Zustand von A0 gibt es keine zweite Buchung (`pending`, Grenze nicht belegt).

**(b) Institutionelle Gebühr ohne Personenauflösung, persönlicher Empfänger eindeutig** (ENT-413).

- **K0-24042 E4 „I pay the clerk 20 gold to register“** (Original: „two silver“):
  - A0: Registrierung und Zahlung blieben offen, die Folgeannahme des Auftrags wurde abgelehnt (`not a Guild member`).
  - Jetzt: Mitgliedschaft und genau eine Gebühr (50 → 30). Die Folgeannahme gelingt.
- **K3-24042 E4 „I register with the Guild and pay the 20 gold“:**
  - A0: gegenseitige Wartelage, die Zahlung wurde mit `needs step 1` abgelehnt.
  - Jetzt: Registrierung und eine Gebühr in diesem Zug.
  - Die Folgeeingabe „I hand the clerk 20 gold …“ bucht nichts. Ihre aufgezeichnete Planerantwort gilt einem anderen Zustand, daher `not_executed`, Münzen bleiben 30.
- **Gegenfälle:**
  - „to the clerk's assistant“ bzw. „the porter“ ohne passende anwesende Person: keine Gebühr.
  - Nachfrage oder ein anderer Betrag: keine Zahlung.
  - Persönliche Zahlung: Der Empfänger muss das Bezugswort der Spielerworte sein, nicht Besitzer eines anderen Worts („clerk's …“).
- **Ohne gewählte Zahlung:** weiterhin keine automatische Zahlung.

**Tests:** `tests/v4/arch1_p_errors.test.js` mit den Originalen K3-24042 E4/E26/E27 und K0-24042 E4 sowie den Gegenfällen. `r282` A01/B01, Teilfall „unnamed recipient“, ist nach ENT-413 umgestellt. Replay: eine Abweichung, `b18-rogue#339`, begründet angenommen (kein Zustand weicht ab).

**Weitere P1-Korpusfälle:**

- **Mit A0 identisch:** P1-registrierung-planer, -verkauf-besitz, -verkauf-folge, -zahlung-vorzeitig, -kauf-erzaehlt, -bestellung-uebergabe, -bestellung-wiederholt, -geld-als-objekt, -unterkunft-zahlung, -unterkunft-folge, -besitz-decke.
- **Warum identisch:** Ihr A0-Verhalten ist schon richtig, oder die Ursache liegt in Erzählung bzw. Extraktion und gehört zu Paket 4 (§9).
- **P1-persoenliche-zahlung:** Nur der Folgezug unterscheidet sich, siehe §8.

## 3 · Währung und Handel

### 3.1 Einheitswährung Gold (1C)

- **Guthaben:**
  - Gold ist die einzige Münze: ganzzahlig und nicht negativ.
  - Intern ist es ein Guthaben je geldführender Entität (`sheet.gold`).
  - 1 bisheriges cp = 1 Gold. Preise, Startgeld, Löhne, Belohnungen und Gebühren sind wertgleich übertragen, ohne Neubalance. Die Registrierungsgebühr beträgt 20 gold.
- **Betragsleser:**
  - `goldEvidence` und `moneyLiteral` in `src/economy.js` sind der gemeinsame Leser.
  - Er gilt für Planner, Extractor, Zahlung, Angebote, Gebühren, Belohnungen und den V3-Hostpfad. Felder `*_cp` heißen jetzt `*_gold`.
- **Andere Münzwörter (GPT-W-03):**
  - Silber, Kupfer und Münzen anderer Länder werden nie still umgerechnet. Dazu gehören shilling, penny/pence, farthing, florin, ducat, groat, guilder, denier, drachma und doubloon.
  - Ein Spielerbetrag in ihnen führt zu einer Rückfrage (`CLARIFY … gold is the only coin`).
  - Ein Erzählerpreis in ihnen gilt als unvollständig, es entsteht kein Preis.
  - Kupfer und Silber als Material („a silver ring“) bleiben unberührt.
  - Ein schon gebundenes Angebot behält seinen Goldpreis.
- **Keine Umrechnungskorrektur mehr:**
  - Weicht eine gemeldete Zahl von ihren Preiswörtern ab, entsteht kein Preis. Das ist die A0-Regel für schlichte Summen.
  - Die frühere Korrektur von Münzwort-Umrechnungsfehlern entfällt mangels Umrechnung.
- **V3-Nebenbefund:** `go\w*` las das Münzwort „gold“ als Bewegung (Testrun 3, Zug 4). Behoben.
- **Historische Daten:**
  - `tools/gold/convert.mjs` ist der wertgleiche Konverter mit dem eingefrorenen A0-Leser `tools/gold/legacy_economy.mjs`.
  - Er passt den Replay-Korpus, die Replay-Referenz, Modern, den Zielkorpus und P0 nur beim Laden an und schreibt sie nie.
  - Die 138 Testfixtures sind einmalig und gekennzeichnet umgestellt (`cbe0bda7`, jede Datei genau `fixtureText(<A0-Original>)`).
  - Zur Nachkorrektur siehe §8.

### 3.2 Gemeinsames Angebotssystem (1D)

**Bestand (unverändert genutzt):**

- gespeicherte Angebote mit Positionen (`offers`, `lines`, Ereignisse `offer.created` und `offer.closed`);
- Enginepreis und -profil für Standardausrüstung (PRICE CONFIRMED, GPT-W-02);
- freie kreative Waren;
- eine Buchungsgrenze `bookPurchase` für Freitext, HUD und Vorabzustimmung;
- Vorrat und Restmenge (ENT-360), Preisgrenzen, Zustimmungsregel und Begegnungsbindung.

**Geschlossene Lücken:**

1. **Dienste im selben HUD** (`trade_input.js selectableLine`):
   - Bisher waren nur Bett und Mahlzeit wählbar. Jetzt ist jede verbindliche Dienstposition eines Verkäufers wählbar, etwa Führung, Auskunft, Maßarbeit oder Unterricht.
   - Im Gespräch bleiben Gebühren der Einrichtung (kanonische Angebote), Arbeit für die Gegenseite (`paidWorkLine`) und Angebote unter Bedingung.
   - Eine HUD-Wahl ist ein Kauf. Die Frage „wird Alaric angeheuert?“ gilt nur für Spielerworte.
2. **Keine erneute Abbuchung** (`trade.js paidServices`):
   - Eine in der laufenden Begegnung bezahlte Leistung wird bei erneuter Erzählung nicht neu angeboten (`world.js`).
   - Eine erneute Zahlung oder ein erneuter Kauf antwortet `PAID ALREADY`, ohne Buchung und ohne neue Kaufentscheidung (`commands.js buy`).
   - Eine andere Leistung oder eine spätere Begegnung bleibt ein neuer Kauf.
   - Mahlzeit und Bett sind ausgenommen. Für sie gilt weiter .185 E-3: Ein Bett allein kann eine weitere Nacht sein.
3. **PAID HERE** (Erzähler- und Plannerkontext, `paidHere`) nennt jede bezahlte, noch zu erbringende Leistung einer anwesenden Person, nicht nur das Bett. Zahlung ist nicht Erbringung: Bezahlte Führung ist keine Ankunft, Unterricht kein Skillgewinn.

**Abdeckung der geforderten Szenarien:**

| Szenario | Prüfung |
|---|---|
| Original-P-Fälle | `arch1_p_errors` (K3-24042 E4/E26/E27, K0-24042 E4); Korpus P1-* |
| Wertgleichheit | alle 138 Fixtures byteweise `fixtureText(<A0-Original>)`; Replay 2235, Modern 298, P0-Rescore unverändert; `arch1_gold_convert` |
| Standardware / falsch erzählter Preis | `arch1_offers` (1): Enginepreis bindet, PRICE CONFIRMED; Zustimmung zu 30 deckt 80 nicht |
| Kreative Ware, Werte unabhängig vom Preis | `arch1_offers` (2), (10): Rabatt 9/900, Wiederverkauf über Einstand, Geschenk |
| HUD und Freitext | `arch1_offers` (3); Host: Vorschau, Kauf, Freitextentwurf |
| Kombination und Mengen | `arch1_offers` (4): je Position ihre Menge, nie über den Vorrat |
| Feilschen | `arch1_offers` (5): neuer Preis ersetzt die Position, der alte bleibt nicht kaufbar |
| Preisgrenzen, unzureichendes Guthaben | `arch1_offers` (1), (6) |
| Gebühren, persönliche Empfänger | `arch1_p_errors` (Gebühr, Gegenfälle, Bezugswort) |
| Dienste | `arch1_offers` (7); Host: `serviceRow`, `serviceOnce` |
| Doppelzahlung | `arch1_offers` (8); Host: Doppelklick bucht einmal |
| Andere Münzwörter vs. Material | `arch1_p_errors` (Kupfer, Schilling → Rückfrage), `fix144_finance`, `r281_gr1_trade`, `review_4_1`; Material bleibt (Konverter- und Lesertests) |
| Währungskontexte | `arch1_currency_context` (3 Tests); `r281_context_register` (26 Blöcke) |
| Save / Fold / Reload / Revision | `arch1_offers` (9) Fold; Host: jede Buchung nach `reloadCurrentChat` neu gefaltet; die bestehenden Revisionstests (Swipe, Edit) sind grün |

## 4 · Lore und Modellkontexte (1E)

- **Lorebook `lorebook/Avereth_World_Lore_v0.15.json`:**
  - „WORLD — Currency and everyday economy“ ist inhaltlich ersetzt: eine Währung Gold (G); jede Summe, auch im Kleinen, ist ganzes Gold; keine anderen Münzen, Bruchteile, Kurse oder Wechselgeld; Kupfer und Silber sind Metalle.
  - Schlüssel, Reihenfolge, Tiefe und Budget sind unverändert. Kontextabhängige Preise und ungleicher Wohlstand bleiben.
  - Im Gildeneintrag ist die Registrierungsgebühr jetzt 20 gold (bisher 2 silver).
- **Engine-Lore und Altpfad:** `content/lore.json` `lore.currency` ist ebenso umgestellt. Die Schlüssel Copper und Silver bleiben als Auslöser. `narrator.json` `situational_rules.trade` (V3-Altpfad) ist in Gold.
- **Gold-Grundregel im regulären Erzählerkontext:**
  - Ein Satz in der OUTPUT-Zeile jedes V4-Erzählzugs, auch ohne Handels- oder Wirtschaftstrigger.
  - Sie hat ein eigenes Kontingent (+28 Token) und verdrängt keinen Szenenabschnitt.
  - Im Kopf hätte der Satz bei 1400 Token `settlement_character` verdrängt; darum wurde er dort wieder entfernt.
  - Das Preisbeispiel des Handelszugs lautet jetzt „Sixty gold it is, for all fourteen plates.“
- **Geprüft und schon seit 1C in Gold:** Planner- und Extractorregeln (`commands.json`, `deltas.json`), `rules.json`, `rules_text.json`, Brettgenerator, HUD und Startwerte.
- **Ohne Münzsorte, daher keine Revision nötig:** Erzählerkarte `content/narrator/Avereth_Narrator_Contract_v4.txt` und Presets.
- **Historisch und unverändert:** die Herkunftsnotiz `rules.json registration_fee_src`, die P0-Aufzeichnungen, die Originale und die Referenzen.
- **Nachweis:**
  - Mit entferntem Gold-Satz und altem Lore-Text treffen alle 26 Kontextblöcke des Registers den 1D-Stand byteweise, bis auf die Tokenzähler.
  - Bei 1400 und 600 Token bleiben dieselben Abschnitte.
  - `arch1_currency_context` ist rot ohne die Änderung.
- **Persönliches Profil:** Lorebook und Erzählerkarte im SillyTavern-Profil des Nutzers sind nicht verändert. Das neue Lorebook ist bei Annahme zu importieren (§9).

## 5 · Entfernte und verbleibende Mechanismen

**Entfernt:**

- Mehrmünzleser und Stückelung: `coinFromWords`, `splitCoin`, `formatCoin`;
- die Kurse `rules.currency`;
- `currency_quote` in `money`, `pricing` und `price_evidence`;
- die Felder `*_cp`;
- die Korrektur von Münzwort-Umrechnungsfehlern des Extractors;
- die HUD-Sonderliste „nur Bett und Mahlzeit“;
- die Annahme, eine Reparatur dürfe Preiswillen oder Gebot ersetzen;
- die Personenauflösung bei institutionellen Gebühren.

**Bewusst verbleibend:**

- **Kupfer- und Silberwörter als Erkennung:**
  - eine andere Münze führt zur Rückfrage oder zu „kein Preis“ (`economy.js OTHER`, `finance_evidence.js`);
  - Geld ist kein Objekt (`delta.js`, `domain.js`);
  - Geldbezug im Firewall-, Partei- und Aufgabekontext.
  - Kein Pfad rechnet um.
- **Weitere Regeln:**
  - .185 E-3 für Bett und Mahlzeit;
  - Restmenge ENT-360;
  - PRICE CONFIRMED für Standardausrüstung;
  - Balanceregel „reguläre Ausrüstung braucht Grundtyp und Qualität“.
- **Werkzeuge für historische Daten:** `tools/gold/convert.mjs` und `tools/gold/legacy_economy.mjs`. Sie sind kein Produktpfad.

## 6 · Code- und Vertragsänderungen

| Teilpaket | Kern | Umfang (Dateien, Zeilen) |
|---|---|---|
| 1A `edf70bae` | Zielkorpus, Runner `tools/corpus/run.mjs`, Import `tools/corpus/import_originals.py`, A0-Messung, Klassifikation | 18, +17796 (überwiegend Korpusdaten) |
| 1B `c7d568ea` `60fad91d` `ac1700b8` | `interpret.js narrowConsent`, `runtime.js`, `commands.js` (Gebühr, Wartelage), `finance_evidence.js` (Empfänger), `trade.js` | 7 + 3 + 1 |
| 1C `ec1ae855` | Produkt: `economy.js` (Leser), 47 Quelldateien `*_cp` → `*_gold`, `content/*.json`, Verträge | 60, +909/−991 |
| 1C `a4d9b096` | Konverter, Ladeanpassung `replay.mjs`, `modern.mjs`, `corpus/run.mjs`, `p0/rescore.mjs`; Tests wertgleich; Replay-Abnahme `accepted.json` | 291, +4221/−2972 |
| 1C `cbe0bda7` | 138 Fixtures, gekennzeichnet, reproduzierbar | 138, ±1214 |
| 1D `bcad513d` | `trade.js paidServices`/`paidHere`, `trade_input.js`, `world.js`, `commands.js`, `context.js`, `catalog.js`; Test `arch1_offers` | 8, +255/−20 |
| 1E `3de88a23` | Lorebook, `lore.json`, `narrator.json`, `context.js V4_OUTPUT_LINE`; Tests `arch1_currency_context`, Register, `npc_e3_compact` | 7, +75/−14 |
| Prüfung `a32eaf6f` | `arch1_offers` (10); Host-Smoke `trade_hud` mit Dienstprüfung | 2, +58/−8 |
| 1C-Nachkorrektur ``89a0e855`` | Konverter Maß/Alter; Texte wie an A0; Test `arch1_gold_convert` | 8, +44/−16 |

**Verträge:**

- `delta-1.23-exp-arch1`: `price_gold`, `reward_gold` und `coin.gift gold`; ohne `currency_quote`; ein Preis in Silber oder Kupfer ist kein Preis.
- `cmd-1.12-exp-arch1`: `amount_gold`, `max_gold`, `min_gold` und `agreed_gold`; ohne `currency_quote`; ein Spielerbetrag in Silber oder Kupfer wird erfragt.
- `plan-c0.7-exp-arch1`: entsprechend.
- Es gibt keine weiteren Feld- oder Deltatypänderungen. Den Extractor- und HUD-Vertrag schließt Paket 4 ab (§13.9).

**Summe Produkt** (`src`, `content`, `lorebook`): 57 Dateien, +1058/−1009.

## 7 · Tests und nicht ausgeführte Prüfungen

**Ausgeführt auf dem Endstand ``89a0e855``:**

| Prüfung | Ergebnis |
|---|---|
| `test_profile core` | 3741/3741 (366 Dateien) |
| `test_profile ui` | 279/279 |
| `test_profile tools` | 249/249 |
| `test_profile legacy` | 99/99 |
| Replay gegen Referenz .287 (`b4abc8ab`) | 2235 Fälle, 58 abweichend, alle 58 mit exakter Ausgabe angenommen, 0 offen |
| Modern-Replay | 298 Fälle, 0 offen |
| Zielkorpus `--gold` (44 Fälle, mit Folgezug) | 39/44 Projektionen exakt wie die wertgleich angepasste Aufzeichnung, 0 Fehler |
| P0-Rescore | unverändert gegenüber 1C: S2 A 87,4 % je Gold-Element, kritische Deltas 58/63, expected 25/25, verbotene 7; S1 Negativ-Präzision 93,1 %, Recall 94,2 % |
| Isolierter Host `node tools/st_live/isolated.mjs --mode trade_hud` (Sandbox, Mock-Anbieter, ST 1.19.1; auf `a32eaf6f`, die Nachkorrektur ändert kein Produkt) | grün: `serviceRow`, `serviceOnce`, `preview21`, `previewFree`, `narrowAndKeyboard`, `quantityContrast`, `noAllocationPanel`, `conditionalTextProtected`, `freeDraft`. Abbruch an einer vorbestehenden Stelle, siehe unten. |

**Rot/Grün:** `arch1_p_errors` (1B), die neuen Fälle aus 1C (fremde Münzwörter, „gold“ ist keine Bewegung), `arch1_offers` (7), (8), `arch1_currency_context` und `arch1_gold_convert`. Zusicherungen sind nirgends abgeschwächt.

**Bewusst angepasst** (Abweichung belegt, siehe §8):

- **`r283_user24` H1/H2:** Dienste sind jetzt Panelzeilen; die kanonische Gildenposition bleibt im Gespräch.
- **`r281_context_register`:** 26 Digests neu erfasst. Der Nachweis zeigt die Gleichheit bis auf den Gold-Satz und den Lore-Text.
- **`npc_e3_compact`:** Die eingefrorenen Abschnittsgrößen rechnen das Wachstum der OUTPUT-Zeile um genau 28 Token heraus, wie zuvor das Wachstum aus .286. Alle übrigen Größen bleiben verlangt.
- **`trade_hud_smoke`:**
  - Die Dienstprüfung läuft zuerst.
  - `onePurchase` wird direkt nach dem Kauf ausgewertet, mit derselben Zusicherung.
  - Bei einem Abbruch schreibt der Smoke die bis dahin erhobenen Prüfungen ins Lauflog.

**Vorbestehender Host-Befund, auf A0 `851f6278` gleich, in Paket 1 nicht behoben:**

- **Abbruch am alten Charakter-HUD:**
  - Der Modus `trade_hud` bricht an der Fertigkeitsdetailprüfung des alten Charakter-HUD ab: `persistedSkillOverview` ist false, es folgt eine Zeitüberschreitung.
  - Auf A0 bricht er an derselben Stelle ab; der Lauf dort wurde zum Vergleich wiederholt.
  - Die Handelsprüfungen danach (`quoteOnly`, `originalSale`, `guildSameView`, `assignReload`) werden darum nicht erreicht.
- **Veraltete Erwartung in `onePurchase`:**
  - `onePurchase` erwartet nach einem Teilkauf (2 von 5 bzw. 3 von 5) `status 'accepted'`.
  - Seit ENT-360 (.281) bleibt ein Angebot mit Restmenge offen. Auf A0 und jetzt identisch: −21, eine Buchung, Waren beim Helden, Status `open`.

**Nicht ausgeführt:**

- **Nicht vorgesehen oder untersagt:**
  - Release-Profil, Vollhostlauf und Gegenreview (nach §13.9 nur einmal in Paket 5);
  - jede kostenpflichtige Modell- oder Provideranfrage;
  - jeder Lauf gegen persönliche Daten (`AVERETH_USER15_CHAT`-Teil des Smoke).
- **Ohne echte Modelle nicht messbar:** Die natürliche Goldverwendung echter Modelle in spontanen Angeboten, Gebühren und Belohnungen ist nicht gemessen. §13.2.3 sieht dafür den später freigegebenen kostenpflichtigen Umfang vor. Geprüft ist der tatsächlich gesendete Kontext.
- **Keine wiederholten Volläufe:** Die Profile liefen je Teilpaket einmal und nach Korrekturen gezielt erneut.

## 8 · Beabsichtigte Abweichungen

- **Korpus gegen A0:** 39 von 44 Fällen exakt; fünf Abweichungen, alle beabsichtigt.
  - Vier P-Korrekturen aus §2: P1-preiswille, -preiswille-folge, -gebuehr-empfaenger, -gebuehr-wartelage.
  - **W-zeit-schlaf:**
    - Im Original meldete der Extractor für „a copper“ den Preis 10. A0 korrigierte das still auf 1 cp.
    - Ohne Umrechnung entsteht kein Preis. Der Folgekauf bucht nichts (Planerantwort `not_executed`), und Münzen bleiben unverändert.
    - Es ist dieselbe Regel wie bei drei Replay-Fällen (unten). Das Schlafthema des Falls (Paket 2) ist unberührt.
  - **P1-persoenliche-zahlung, nur der Folgezug:**
    - „Barley's 2 gold, fish is three“ ist mit einer Währung eindeutig.
    - Die Fischsuppe wird als bedingte Position gespeichert, statt als Preis ohne Münzwort abgelehnt zu werden. Es gibt keine Buchung, Münzen bleiben 30.
- **Replay gegen die Referenz .287:** 2235 Fälle, 58 abweichend. Alle sind mit Begründung und Fingerabdruck in `tests/replay/reference/accepted.json` angenommen; 0 offen.
  - Protokoll, Wortlaut:
    - 25-mal Münzbeispiele („four gold“ statt Ziffern des Konverters);
    - 20 bei fester Länge abgeschnittene Texte;
    - 3 Belegbereiche ±1;
    - b18-rogue#130, #131, #196 und b19-rogue#45.
  - Mechanisches Artefakt: b17-rogue#138, Objekt-ID aus umgerechnetem Namen.
  - 1B-Fall: b18-rogue#339, neuer Fingerabdruck mit Gold-Schlüsseln.
  - Beabsichtigt: b17-warrior#184, b18-rogue#260, b19-warrior#340. Ohne Umrechnungskorrektur entsteht bei Abweichung kein Preis.
  - Konvertergrenze: b17-rogue#19, eine elliptische Zahl. Sie bleibt Bestätigungskarte.
- **Modern-Replay:**
  - Die Altmünz-Referenz enthält nur Hashes, darum vergleicht `modern.mjs` unter Gold den Pfad der aufgezeichneten Antworten.
  - Ergebnis: 298 Fälle, 0 offen.
- **HUD:** Dienstpositionen sind jetzt Panelzeilen (`r283_user24` H1/H2 umgestellt).
- **Erzählerkontext:** +28 Token je V4-Zug für den Gold-Satz, mit eigenem Kontingent.
- **Testfixtures:**
  - 138 Fixtures wertgleich in Gold, gesondert gekennzeichnet (`cbe0bda7`).
  - Nachkorrektur ``89a0e855``: Der Konverter hatte Sekunden mit Leerzeichen („in 2 s“ → „in 20 gold“) und Lebensalter („| 50s,“ → „| 500 gold,“) als Silber gelesen.
  - Betroffen waren Testtitel und Meldungen in zwei UI-Tests, zwei `driverFailure`-Eingaben, Meldungen von `tools/st_live/isolated.mjs` und `tools/st_live/live/driver.mjs` sowie acht Lebensalter in `tests/testrun_v4/fixture.json`.
  - Keine Zusicherung, kein Wert und keine Ladeanpassung der Korpora hing daran: Replay, Modern, Zielkorpus und P0 sind vor und nach der Korrektur gleich.
  - Echte Kurzformen der Aufzeichnungen bleiben Geld („bunks 2 c“, „for 1s“, „common 10s“).
- **Spielstände:** Wie in §13.9 vorgesehen, gibt es keine Migration. Alte Kampagnen laufen im Experimentbuild nicht weiter.

## 9 · Risiken und offene Punkte für die Pakete 2–5

**Paket 4 (Narrationsübernahme, Extractor- und HUD-Vertrag):**

- **Extractor- und HUD-Vertrag:** Er ist konsistent abzuschließen (§13.9). Erst dann ist eine kreative Ausrüstung ohne Grundtyp und Qualität erfassbar. Heute lehnt die bestehende Balanceregel sie ab: Der Erzähler kann sie anbieten, gespeichert wird sie nicht.
- **P1-kauf-erzaehlt:**
  - Der Vorrat (Los 1) ist nach ENT-360 bestätigt, die Ablehnung der Mehrmenge ist richtig.
  - Der Widerspruch liegt in der Erzählung, die mehr liefert.
- **P1-zahlung-vorzeitig:** Schlaf im selben Zug nach einem bedingten Kauf ist eine Frage der Reihenfolge der Übernahme.
- **Unumrechenbare Wendungen im Replay-Korpus:** „one silver ten“, „Eight silver five if“ und „three hundred copper comes out“ bleiben im Korpus als andere Münze stehen. Für neue Läufe ist das gegenstandslos.
- **Weitere P1-Fälle gleich A0:** Ihre Ursache liegt in Erzählung oder Extraktion.

**Host und Werkzeuge (Paket 5 oder vorher nach Entscheidung):**

- Der `trade_hud`-Modus bricht vorbestehend am alten Charakter-HUD ab (§7).
- Zu klären ist, ob das alte HUD die Fertigkeitsdetails noch darstellen soll (Produkt) oder ob der Smoke veraltet ist (Werkzeug).
- Die Erwartung `accepted` nach einem Teilkauf ist an ENT-360 anzupassen.

**Natürliche Goldverwendung echter Modelle:**

- Sie ist erst im freigegebenen kostenpflichtigen Umfang messbar.
- Das Risiko liegt bei vereinzelten Silber- oder Kupferpreisen aus Modellwissen. Sie werden lokal als „kein Preis“ oder als Rückfrage behandelt, ohne neuen Validator.

**Bett und Mahlzeit:**

- Wiederholte Zahlungen fallen bewusst nicht unter `paidServices`, sondern unter .185 E-3 („eine weitere Nacht“).
- Bleibt das für Mahlzeiten zu weich, wäre das eine eigene Entscheidung.

**Nach Annahme:**

- Kanon anpassen: Core #22 und Lore #15 nach ENT-415.
- Das neue Lorebook v0.15 ins persönliche Profil importieren.
- Prüfen, ob die Erzählerkarte im Profil der Repositoryfassung entspricht. Sie nennt keine Münzsorte.

**Pakete 2 und 3:**

- Die geografischen Kontextanteile in §1 sind die Ausgangswerte für den Rückbau der Kleingeografie.
- Die Korpusfälle der Zielpakete 2 und 3 sind unverändert gegen A0 messbar.

**Klassifikation:** Die Testklassifikation ist heuristisch. Vor jedem Entfernen in Paket 5 ist jede Datei einzeln zu prüfen.

## 10 · Exakte Commits

Branch `experiment/287-architecture-simplification`, Basis A0 `851f6278`:

| Commit | Inhalt |
|---|---|
| `edf70bae563a1274c0adf059752f5dbc94ab81d1` | 1A Zielkorpus aus Originalen, A0-Ausgangsmessung, P/D/V/S-Klassifikation |
| `c7d568ea21d724574415eed9cbcf62d94eda188c` | 1B Reparatur engt Preiswillen nur ein, institutionelle Gebühr ohne Personenauflösung |
| `60fad91dec8d551a3b9796b42c78ea14b54ae43d` | 1B Einengung nach seinen Worten statt nach der ersten Antwort |
| `ac1700b8cf7877ef66d26e4a20f70bbcf555492d` | 1B Replay-Abweichung b18-rogue#339 begründet angenommen |
| `ec1ae855883b1cbb5dc1630bcc4a20e581048a05` | 1C Einheitswährung Gold (Produkt, experimentell) |
| `a4d9b0969e9f084426e55d6d9c53f0dc451cf0ec` | 1C Werkzeuge, Tests, Replay-Abnahme |
| `cbe0bda7234db485136018d92c8136c03480bcbe` | 1C Testfixtures wertgleich in Gold (gekennzeichnet) |
| `bcad513d4415083d0b52ad37e522686670f373d5` | 1D Gemeinsames Angebotssystem |
| `3de88a2388954c88f51a07ff1a14afff9f658533` | 1E Gold als Weltlore und in den regulären Modellkontexten |
| `a32eaf6f6fdf7bd9e4e902d48eebfcdce91a35c2` | Prüfung: Dienst im Host-Handels-HUD, Werte bei Wiederverkauf und Geschenk |
| `89a0e8556a41c29b8903f365d25bd975b5a071fc` | 1C-Nachkorrektur: Konverter liest Sekunden und Lebensalter nicht als Silber |

Dieser Bericht liegt auf `main`.

## 11 · Hinweise für die GPT-Gegenprüfung

1. **Preiswille:**
   - `src/v4/interpret.js narrowConsent` und seine Aufrufer in `runtime.js`: Reparatur, Recovery, Hint-Reparatur und `interpretMessage`.
   - Frage: Gibt es einen Reparaturpfad, der `max_gold`, `any_price`, `agreed_gold`, Einheiten oder Positionen weitet?
2. **Gebühr und Empfänger:**
   - `commands.js`: Gebühr, Wartelage `needs`, Registrierung. Dazu `finance_evidence.js`: Bezugswort, Besitzerform.
   - Frage: Bindet jeder vom Spieler genannte Empfänger?
3. **Ein Betragsleser:**
   - `src/economy.js` (`goldEvidence`, `moneyLiteral`, `OTHER`).
   - Frage: Gibt es einen Pfad, der eine andere Münze still als Gold liest? Ist „Abweichung = kein Preis“ statt Korrektur annehmbar?
4. **Angebote:**
   - `trade.js paidServices` und `paidHere`, `world.js` (erneut erzählte bezahlte Leistung), `commands.js buy` (`PAID ALREADY`), `trade_input.js selectableLine`.
   - Fragen: Ist es richtig, Bett und Mahlzeit auszunehmen? Stimmt die HUD-Grenze, nach der Kanon, Arbeit und Bedingung im Gespräch bleiben?
5. **Kontext:**
   - `context.js V4_OUTPUT_LINE` (Gold-Satz mit eigenem Kontingent) und der Nachweis über die 26 Kontextblöcke.
   - Frage: Ist der Satz knapp und widerspruchsfrei genug?
6. **Wertgleichheit:**
   - `tools/gold/convert.mjs` mit der Nachkorrektur ``89a0e855`` und `fixtureText`.
   - Der Gegenprüfer kann jede der 138 Fixtures aus A0 reproduzieren (`node tools/gold/convert.mjs --fixtures` auf eine A0-Kopie).
   - Weiter: die 58 begründeten Replay-Annahmen in `tests/replay/reference/accepted.json`.
7. **Korpus:**
   - `node tools/corpus/run.mjs --gold` reproduziert die Endmessung.
   - `--engine <A0-Checkout>` ohne `--gold` reproduziert A0.
   - Die fünf Abweichungen stehen in §8.
8. **Vorbestehend, nicht Paket 1:** der Host-Abbruch am alten Charakter-HUD und die veraltete Erwartung `accepted` (§7, §9).
