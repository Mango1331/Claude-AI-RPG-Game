# Bewertung J3 · Handelsarchitektur V1–V5 aus dem Blickwinkel Kosten, Kanon und Migration

Stand 16.12.2026. Gelesen: R1–R8, die fünf Entwürfe vollständig, die Proben der Entwürfe stichprobenartig. Nicht gelesen: die Bewertungen J1 und J2, damit dieses Urteil unabhängig bleibt.
Produkt A0 = `.300 (8a840f39)` (8a840f39, 4.3.0-c.6.6.300). Pfade relativ zu `avereth-engine/`. Beide Repos nur gelesen; es gab keine Modell- und keine Netzaufrufe.

**Kennzeichnung**
- **[S]**: selbst geprüft (Code, Probenausgabe, Zählung).
- **[V]**: Behauptung des Entwurfs, nicht nachgeprüft.
- **[W]**: Wertung.

Eigene Zähllisten (Hilfsdateien, kein Bericht):
- `design/j3_chat4.txt` und `design/j3_chat4_prod.txt`: Tests, die das Ruleset vom Produktinhalt erben.
- `design/j3_game_noruleset.txt`, `design/j3_p8.txt`.

---

## 0 · Urteil in Kürze

1. **Rangfolge:**
   1. V1: Engine-Angebot zuerst.
   2. V4: Konservative Konsolidierung, als erste Stufe auf dem Weg zu V1.
   3. V5: Spielmodus.
   4. V2: Vertragsbuch.
   5. V3: Erzählervorschlag mit Band.
2. **Kosten (Aufrufe, Tokens, Tempo):**
   - Am günstigsten ist V5: 2 Aufrufe je reinem Handelszug, kein Extractor, Planner etwa −2 k Tokens.
   - Danach folgt V1: 3 Aufrufe, aber in **einem** Zug; Extractor etwa −0,9 bis −1,1 k Tokens.
   - V4 ist der einzige Entwurf, der den Prompt **vergrößert** (+150 bis +300 Tokens je Siedlungszug).
   - V3 verlagert Ausgabe in den sichtbaren Erzähleraufruf. Dort fehlt der Anhang erfahrungsgemäß oft, und jeder fehlende Anhang kostet einen Swipe.
3. **Kanon:**
   - V4 bricht fast nichts.
   - V1 und V2 brauchen je 6–7 Nutzerentscheidungen. Bei V1 sind sie gut begründet; bei V2 ist der Nutzen kleiner, weil die Buchung gar nicht fehlerhaft ist.
   - V5 widerspricht dem Kern von ENT-481 vom 15.12. („narrative Besonderheiten bewahren“, „nicht auf ein Menü reduziert“).
   - V3 kehrt eine dokumentierte Architekturentscheidung um: Audit 126 sagt „kein Zurück zu Inline-Reports“, belegt mit Test 5.
4. **Migration:**
   - V4 und Stufe 1 von V2 (`owner` und `goods` im Fold) laufen **ohne Ruleset-Gate**, und die Tests bleiben grün. V4: Stufe K 1.141/1.142, der eine Fehler ist vorbestehend. V2: `npm test` 5.017/5.017. [S]
   - Alle fünf Entwürfe versprechen, „historische Tests bleiben unberührt, weil das Neue erst ab Ruleset 3 gilt“. Das ist **nicht automatisch wahr** (§2.1): `campaignSupport` lässt heute nur Ruleset 2 zu, und 202 Testdateien erben das Ruleset aus dem Produktinhalt.
5. **Die eine Frage, die über V1 oder V5 gegen V4 entscheidet**, ist offline nur teilweise klärbar. Kann ein günstiges Modell (Planner) Freitext auf Fensterzeilen und SKUs abbilden? Und spricht ein günstiger Erzähler die vorgegebenen Zahlen nach? Beides braucht einen kleinen bezahlten Lauf (ENT-416).

---

## 1 · Nachgeprüfte Behauptungen der Entwürfe (Stichproben)

| # | Behauptung | Entwurf | Ergebnis | Beleg |
|---|---|---|---|---|
| 1 | Prototyp hat 39 geänderte Zeilen, ungegatet; Stufe K bleibt grün bis auf den vorbestehenden U28-Fehler | V4 | **bestätigt**: +35/−4 Zeilen in `catalog.js`, `commands.js`, `domain.js`, `world.js` | `diff probe_V4/eng probe_V4/eng_v4`. U28 („long names in a narrow window“) ist schon in V4s Baseline rot (`out_tierK_rest_today.txt:127`); R7 hatte ihn grün, also eine Umgebungsfrage |
| 2 | Eigentum im Fold, 8 Zeilen, `npm test current` 5.017/5.017 | V2 | **bestätigt** | `probe_V2/e2_full_current.log`: „5017/5017 · Fehler 0“; Patch 4 Hunks (`owner`, TAKE-Guard, `goods`) |
| 3 | Inline-Block: „6 von 9 Antworten ohne Block“ (Test 5); Audit 126: „kein Zurück zu Inline-Reports“ | V3 | **bestätigt**. Die Zahl gilt für Antworten ohne Pflichtzeile am Ende. | `src/context.js:1665`; `patch_plans_10b/architekturaudit_126/01_CLAUDE_AUDIT.md` (Abschnitt „Bewusst unverändert lassen“) |
| 4 | Historische Preise im Band: 41 % (0,6–1,6) bzw. 55 % (0,5–2,0) | V3 | **bestätigt als Messung**, aber **teils Artefakt der Referenz** (§1.1) | `probe_V3/out_p7*.txt` |
| 5 | Extractor-Ersparnis offer/bid/coin.gift: −852 Tokens | V3 | **überzeichnet um ≈ 60 %**. Im gerenderten Extractor-Prompt sind es 842 + 940 + 341 = 2.123 Zeichen ≈ 530 Tokens. V3 hat die JSON-Größe aus `content/deltas.json` gemessen (907/1.165/1.428). | `out/static/extractor.classified.txt` Z. 72–74 |
| 6 | Deltas offer 897 + bid 1.128 Zeichen | V1, V5 | **leicht überzeichnet**: gerendert sind es 842 + 940 | wie #5 |
| 7 | Extractor −1,1 bis −1,4 k und Planner −2,0 bis −2,5 k Tokens | V2 | **überzeichnet**. Extractor-T ist insgesamt 6.701 Zeichen ≈ 1.675 Tokens; V2 fügt ≈ 450 Tokens hinzu, die Obergrenze liegt also bei ≈ −1,2 k. Planner T+H = 3.136 Tokens; V2 behält `give`/`propose` mit Zitat. Realistisch: Extractor −0,6 bis −1,0 k, Planner −1,3 bis −1,8 k [W]. | `out/r3_static.json` |
| 8 | `finance_evidence.js` entfällt ganz, Zitatabgleich ≈ 30 Zeilen | V2 | **unglaubwürdig**. V2 behält Erzählerverträge mit „Literal im Text“ und Korridor. Gerade diese Prüfung hat `finance_evidence.js` auf 753 Zeilen wachsen lassen („Five gold“ gegen „5 gold“, Stück- gegen Gesamtpreis, Zahlwörter). | R7 §2.5, V3 P4 |
| 9 | Wegfall 3.600–4.400 Zeilen (V2) bzw. 3.400–3.800 (V5) | V2, V5 | **über R7s Obergrenze** von 2.700–3.400 für eine *voll* engine-autoritative Zielarchitektur. V2 zählt `trade.js` (1.311) als „entfällt“, obwohl der Buchungskern nach `deal.js` wandert. V5 zählt den klassischen HUD-Handel `ui_trade.js` mit, dessen Abschaffung keine Nutzerentscheidung vorlegt. | R7 §5 |
| 10 | Labelgleichheit der Routine: Planner-Befehle können Thekenzeilen nicht ansprechen | V5 | **bestätigt** | `src/v4/runtime.js:968-975` |
| 11 | Fenster deterministisch, Regenerate ohne Doppelbuchung, Edit rechnet neu | V1 | **bestätigt** | `probe_V1/out_p5_revision.txt` (tx `[24]` → `[24]`, Edit `[48]`) |
| 12 | Abdeckung 20/25 der II-B-Erzählangebote | V1 | **schöngerechnet**. In der Zählung stecken Kanon- und F-Gear-Zeilen, die trivial abgedeckt sind (Handbücher, Gebühr, Schmied). Die einzige echte Grundwarenliste (Rudd I331) liegt bei **3/8**. `out_cov.txt` enthält keine Summenzeile. | `probe_V1/out_cov.txt` |
| 13 | Engine kennt Ankauf 75/50 % und F-Waffenpreise, aber keine Preise für Grundwaren und Dienste | V1, V5 | **bestätigt** | `probe_V5/tools/v5_probe.out` (A) |
| 14 | „mit Preisführer werden 72/90/150/90 gebunden“ (L14) | V3 | **keine Evidenz für Modellverhalten**: Die Preise sind von Hand gesetzte Eingaben der Probe, keine Modellausgabe | `p2_originals.mjs` |

### 1.1 Befund: Die Referenzpreise der Engine sind selbst nicht durchgehend plausibel [S]
- `gearRetailPrice` (`src/v4/items.js:423-435`) hat Listenpreise **nur für Waffen**.
- Rüstung läuft über `valueOf`, also Wertpunkte × 8. Damit kosten gewöhnliche F-Plattenrüstung, Kettenhemd und Lederharnisch alle **64 Gold** (`out_p7_corpus_band.txt`, `v5_probe.out`).
- V3s „Ausreißer“ bei Plattenrüstung sind deshalb eher Fehler der Referenz als des Erzählers. Beispiel: b19 erzählt 120/280/550, die Referenz sagt 64/72/88.
- **Folge für V1 und V5:** Wird die Engine einzige Preisautorität, verkauft sie Plattenrüstung zum Preis eines Lederharnischs. Das berührt auch GPT-W-01 („Gegenstandswert ≠ Preis“, R6 W2).
- **Folge für V3 und V4:** Das Band um eine falsche Referenz lehnt plausible Erzählerpreise ab.
- **Daraus folgt eine eigene Vorarbeit für jede Variante mit Engine-Referenz:** eine vom Nutzer abgenommene Preistabelle für Rüstung, Grundwaren und Dienste. Keiner der Entwürfe weist diese Arbeit vollständig aus. V1 nennt ≈ 25 SKUs, V5 ≈ 40 Zeilen, V2 ≈ 12 Einträge, aber keiner nennt Rüstung.

---

## 2 · Migration von A0 aus: der übersehene Ruleset-Punkt

### 2.1 „Ab Ruleset 3, historische Tests unberührt“ gilt nicht von selbst [S]
1. **Das Produkt lehnt heute jede Kampagne mit Ruleset ≠ 2 ab.**
   - `src/v4/runtime.js:111-130` (`campaignSupport`): „UNSUPPORTED CAMPAIGN … This build continues only campaigns of the current V4-C / Ruleset 2 protocol.“
   - Aufrufer: `index.js:75, 373, 758, 1223, 1234`.
   - Ruleset 3 braucht also eine Produktänderung.
   - Folgt man der Pre-Beta-Praxis „eine unterstützte Protokollversion“ (V7), wird der Ruleset-2-Handel im Produkt **sofort toter Code**. Die rund 1.142 Tests der Stufe K bewachen ihn dann bis zum Rückbau weiter.
2. **Testharness erbt das Ruleset vom Produktinhalt.**
   - Weg: `Chat4` (`tests/v4/harness.js:33-35`) → `ensureCampaign` → `startCampaign(…, ruleset = content.start.ruleset)` (`src/engine.js:60`).
   - 202 Testdateien nutzen `Chat4` bzw. `patch8_lib` mit `loadProductContent`, davon **32 in Stufe K** und **26 in Stufe B**.
   - Setzt eine Variante `content/campaign_start.json` auf `ruleset: 3`, laufen diese Tests auf dem **neuen** Handel. Dann bleiben nur zwei Wege:
     - Sie schlagen fehl, und die Anpassung ist verboten.
     - Der Harness wird auf Ruleset 2 festgenagelt. Das sind 1–2 Zeilen, aber dann prüfen 202 Dateien nicht mehr den Produktstandard.
3. **Bewertung [W]:** Das ist nicht fatal, aber eine Entscheidung, die alle fünf Entwürfe verschweigen. Vorschlag:
   - Harness ausdrücklich auf Ruleset 2 pinnen, als Nutzerentscheidung zusammen mit ENT-415.
   - Neue Suites für Ruleset 3 anlegen.
   - `campaignSupport` auf {3} umstellen.
4. **Vorteil von Änderungen, die ohne Gate grün bleiben:** Sie umgehen das Problem ganz. Das sind V4s Projektion, Materialisierung und `owner` sowie V2s `owner` und `goods`. V4 hat dafür allerdings nur Stufe K laufen lassen (1.142 von 5.017 Tests), nicht das ganze `npm test`. Die Änderung am Planner-Katalog kann weitere Replays berühren; offen.

### 2.2 Aufwand je Variante (Neucode bis zum Rückbau, Eingriffe in heute fehlerfreie Pfade)

| | Neu (Entwurf) | Eingriff in fehlerfreie Pfade | Wegfall erst nach Rückbau (ENT-415) | Nutzerentscheidungen | stufenweise? |
|---|---|---|---|---|---|
| V1 | 500–650 (Prototyp 73 Z. `v1_window.mjs`) | gering; die Buchungsgrenze bleibt unverändert (P1–P4) | 1.600–2.100 | 6 | ja: Projektion (V4) → Fenster für vorhandene Engine-Preise → Tabellen → Extractor-Rückbau |
| V2 | 1.350–1.850 | **hoch**: alle 20 `coin.changed`-Stellen in 9 Dateien. Gilde, Gruppe und Beute sind heute 13/13 und 69/69 korrekt (E1), werden aber umgebaut | 2.000–2.900 netto (zu hoch, §1 #8/#9) | 7 | nur Stufe 1 billig; die Stufen 2–3 sind „alles oder nichts“ (F4) |
| V3 | 500–700 | mittel: neuer Erzählervertrag, Runtime-Parse je Swipe | 400–650 netto | 6, darunter die Umkehr des Audits | nein; das bezahlte Experiment E1 ist das Tor |
| V4 | 300–400 (Prototyp 39 Z.) | gering | kaum (netto +50 bis +150) | 6, meist Klarstellungen | ja, Teile ohne Gate |
| V5 | 1.100–1.300 + neuer Laufzeitzweig „Kurzmodus“ | mittel; neu sind Dienstwirkungen wie Mahlzeit mit STA/`well_fed` | 3.400–3.800 (zu hoch, §1 #9) | 5 schwere | erst nach V1-artigem Kern |

**Integrationslücken, die nicht ausgewiesen sind [W]:**
- **V5, Kurzmodus mit `maxTokens 150` für den Erzähler.** Der Erzähler ist die ST-eigene Generierung. Die Engine steuert `maxTokens` nur für ihre eigenen Rollen (`index.js:300-352`, `v4Llm`; `runtime.js:76-80`). Eine Längenbegrenzung des Erzählers je Zug ist ein ST-Eingriff mit unbekanntem Aufwand.
- **V5, Wirkung der Mahlzeit.** Die neue Wirkung (STA, `well_fed`) ist eine Balanceänderung ohne vorgelegte Nutzerentscheidung.
- **V5, Wegfall von `ui_trade.js`.** Das ist eine UI-Entscheidung, die nicht als Entscheidung ausgewiesen ist.
- **V2, Zeitpunkt der Erzählung.** Die Buchung beim zweiten Zeitpunkt verschiebt die erzählte Übergabe auf den Folgezug (Kanon L149). Ein Spieler sieht also in Feilschrunden jedes Mal einen Zug Verzögerung.

---

## 3 · Kosten: Modellaufrufe, Tokens, Tempo

Grundlage: R3 §2–3 (gemessen) und die eigene Nachmessung in §1. Geld ist laut R3 kein Argument: II-B kostete $0,1577 für 255 Aufrufe, Planner und Extractor zu 61–66 % gecacht. Der Hebel ist Aufmerksamkeit und Latenz bei günstigen Modellen: Zahl der seriellen Aufrufe, Extractor-Ausgabe (791 Tokens für 8 Angebotszeilen, ivo s331) und Swipes.

| Szenariotyp | heute | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|---|
| UI-Theke | 0 | 0 | 0 | 0 | 0 | 0 |
| Freitextkauf, Engine-Ware (S1/S3) | ≥ 6 in 2 Zügen | **3** | 3 | 3 (+3 je fehlendem Tag) | 3 bei bekanntem Händler, sonst ≥ 6 | **2** |
| Dienst und Rast (S6) | 3 + 3, oft ohne Buchung | 3 (mit Tabelle) | 3 mit N2, sonst 6 | 3 bzw. 6 | 3 + 3 | 3 |
| Feilschen | 3 + 3 | 3 + 3 | 3 je Runde, Übergabe im Folgezug | 3–6 | 3 je Runde | 2 + 2 |
| Erzähltes Unikat (S13) | 3 (+3 Kauf) | **3 + 3 (+3)**, schlechter als heute | 3 (+3) | 3 | 3 (+3) | 2 |
| Freie Zahlung (S7) | 3 + `#pay` | 3 (N6) | 3 (N3) | 3 (K4) | 3 + `#pay`, mit N1 3 | 3 |
| Statischer Prompt je Textzug (Planner + Extractor) | Basis | ≈ −1,6 bis −2,2 k | ≈ −1,9 bis −2,8 k realistisch (Entwurf: −3 bis −4 k) | Planner −0,2 bis −0,5 k, Extractor −0,5 bis −1,5 k, Erzähler +0,2 bis +0,37 k | **+0,15 bis +0,3 k** | ≈ −3,0 bis −3,3 k |
| Ausgabe-Tokens im Handelszug | Extractor bis 791 | Extractor fällt weg | Extractor bleibt (`deal.*`) | Erzähler +25 bis 200, Extractor −100 bis −800 | wie heute | Extractor 0 (Kurzmodus) |

**Tempo [W]:** V5 > V1 > V2 ≈ V4 > V3. Bei V3 kommen die erwarteten Swipes hinzu. Mit der historischen Rate von 6/9 fehlenden Blöcken ohne Endpflicht und 41–55 % Preisen im Band ist die erwartete Aufrufzahl deutlich über 3, bis ein bezahlter Lauf das Gegenteil zeigt.

**Verträglichkeit mit günstigen Modellen [W]:**
- **V5:** am robustesten. Die Buchung hängt nur an der Planner-Zuordnung zu IDs. Ein ungehorsamer Erzähler erzeugt sichtbare Prosafehler, aber nie eine Fehlbuchung.
- **V1:** ebenso, plus ein Klassifikationsschritt `trade` beim ersten Kontakt.
- **V2:** zusätzlich muss der Extractor `deal.answer` dem richtigen Vertrag zuordnen. Das ist die vom Entwurf selbst genannte Bruchstelle.
- **V4:** die heutigen Abhängigkeiten bleiben, also alle Lese- und Wortlistenpfade.
- **V3:** verlangt vom kreativsten und am wenigsten strukturtreuen Modell, dem RP-Erzähler, strenges JSON mit Typvokabular. Genau das ist laut Audit 126 und Test 5 gescheitert.

---

## 4 · Kanon: Was wird verletzt, wie gut ist es begründet?

| | Verletzte Vorgaben | Begründung im Entwurf | Urteil [W] |
|---|---|---|---|
| V1 | ENT-430/L149/HANDEL-01 (neue Architektur, Engine-Shop); ENT-439 (Listenpreis verbindlich statt Orientierung); ENT-417 und ENT-481/486 (Feilschen „bleibt narrativ“ → Wurf; Dienste und Unikate aus der Tabelle); Diskussion 15.12. „keine erfundenen Preislisten“; W9 (Engine etabliert Händler); L149/ENT-41 (Zahlung ohne Karte) | stark für die Preisautorität (L14, T88, L61, R8 §4.8). Schwach für Feilschen als Wurf: Das widerspricht ENT-486 wörtlich, und der Gewinn ist klein | **gut begründet bis auf Feilschen**; dafür wäre V2/V3-artiges Erzählfeilschen im Korridor besser |
| V2 | ENT-430; ENT-417/Diskussion (Grundbedarfstabelle); L149/ENT-41/42/425 (Karte und `#pay`); ENT-425 („Planner-Betrag genügt“ war verworfen); ENT-439 (Korridor); W9 (Gewerbesitz); L149/L354 | sauber aufgelistet, mit Stufung. Aber der Kernnutzen („Gold = Summe der Verträge“) löst ein Problem, das es nicht gibt (Buchungen 13/13, 69/69 korrekt) | **formal gut, sachlich überdimensioniert** |
| V3 | **Audit 126 „kein Zurück zu Inline-Reports“** (belegt durch Test 5); `context.js:514` „No `<avereth>` block“; ENT-430 und W1 (Extractor erfasst einmal); W3/W5 (Band und Referenzliste); A9/A11 (implizite Zustimmung bis zum Bandrand); Kanon zum Typurteil | ehrlich: Der Entwurf empfiehlt selbst „sonst V3 nicht bauen“. Die Abschwächung von K5 über `any_price` ist ein vorhandenes Muster, aber „Ich nehme einen Heiltrank“ bucht dann bis zu 40 statt 24 Gold, ohne dass der Spieler den Preis sah | **schwach**: Es kehrt eine empirisch begründete Entscheidung ohne neue Evidenz um |
| V4 | ENT-439 wird als Band ×0,5–2 präzisiert; L149/A4 gegen ENT-425/430 (Zahlung); L354; Eigentumsregel ins Register | gering; überwiegend Klarstellung von bereits widersprüchlichem Kanon (R6 S1–S7) | **kanontreu**. Das Band ist aber durch V3s P7 gefährdet: Historisch lagen 45 % außerhalb von 0,5–2,0, gemessen allerdings ohne Preisführer im Kontext. V4s eigenes Abbruchkriterium E6 (> 20 % außerhalb) dürfte deshalb knapp werden |
| V5 | ENT-417/439/HANDEL-01/L149/ENT-36-Nähe; **ENT-481 Kern („narrative Besonderheiten bewahren“), Diskussion L31 („nicht auf ein Menü reduziert“), L354**; A4/ENT-41/42/425 (Zahlung; NSC können Geld nicht ablehnen) | sehr ehrlich (U2 „nur wenn Rollenspielverlust bewusst in Kauf genommen“). Die Nutzerentscheidung vom 15.12. ist aber einen Tag alt und sagt das Gegenteil. Nicht vorgelegt: Mahlzeitwirkung und UI-Abbau | **am weitesten weg vom Kanon**. Als Nutzerentscheidung legitim, als Empfehlung riskant |

**Gemeinsam (alle fünf):**
- ENT-430 „keine neue Handelsarchitektur“ ist berührt; bei V4 am wenigsten.
- Die Spannung L149 (Karte) gegen ENT-425/430 (eindeutig direkt) wird von allen gleich aufgelöst: Direktbuchung bei Betrag im Spielertext und anwesendem Empfänger. Das ist gut begründet, weil II-B **eine** Karte zeigt und **null** davon bezahlt wurden.

---

## 5 · Pflichtszenarien: Wo halten die Behauptungen?

Legende:
- **h** = hält (Probe oder klarer Codepfad)
- **b** = hält bedingt (hängt an Modell oder Inhalt)
- **o** = offen oder unbelegt
- **s** = scheitert oder bleibt wie heute

| | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| S1 Heiltrank | b: Planner muss die SKU wählen; `buy{what:'Heiltrank'}` ergibt sonst WANTS (P1c) | b: Händlerfeld `trade` nötig | b: Tag nötig; implizite Zustimmung bis zum Bandrand | h für einen der Engine bekannten Händler, sonst s | b: Archetyp nötig; die Probe zeigt nur den UI-Pfad |
| S2 Rationen SUPPLY | h (P4); der Abgleich geht weiter über `headOf` des kanonischen Namens | h mit N2 (E3), sonst 6 Aufrufe | b: Erzähler muss `food:ration` richtig typisieren | s/b: Regex-`goodsClass` („salt pork“, „dried peas“ → kein Essen, P3) | h |
| S3 Verkauf T88/L61 | h (P3); Teilmengen brauchen `units` | h; Prosa ≠ Buch bleibt (zugunsten des Spielers) | **s**: 37/42 werden „offen“, mit Zustimmung bucht der Spieler 42 statt Engine-123; zwei Preisquellen bleiben | b: nur bei bekanntem Käufer | h; Waffen nur beim Schmied |
| S4 L14 | b: `go{trade:'smith'}` vom Planner | b: nur mit N6 | o: „72/90/150/90 gebunden“ ist von Hand gesetzt | **s** beim Erstbesuch (ehrlich benannt) | h strukturell; „River Blade“ über den Verlauf ist b |
| S5 Feilschen | h mechanisch (P6), **kanonwidrig** (Wurf) | b: Bruchstelle `deal.answer` | b | b, wie heute | h mechanisch, kanonwidrig |
| S6 Gasthaus/L77 | b: Tabelle nötig; L77 als Kauf aus „for supper“ ist eine Zustimmungsfrage (A3) | b: mit N2 | b, Rast im Folgezug | **s**, L77 bleibt | h (Probe D über die Theke), Mahlzeitwirkung ist neu |
| S7 Trinkgeld/Kupfer | h mit N6 | h mit N3 | b: Prototyp bucht „copper“ als 1 Gold (Fehler eingestanden); die Metallkorrektur ist eine neue Wortliste | h mit N1 | h; NSC kann nicht ablehnen |
| S8 Questlohn | h (unverändert) | b: Umbau eines fehlerfreien Pfads | h, plus Sonderregel „Geber-Tag im selben Zug verwerfen“ | h | h |
| S9 Geschenk | h/N6 | h | b: NSC→PC ohne zweite Lesung, neue Heuristik „gleiches Paar in 3 Records“ | h/N1 | h, symmetrisch |
| S10 Kombination | b: sechs Schritte für einen günstigen Planner | b: alles oder nichts, Rückfrage kostet einen Zug | b: ein Tag mit drei Einträgen | b: Zimmer pending | h je Gegenpartei; Ladenwechsel nicht abgedeckt |
| S11 Abbruch | h, keine Sperre | h | **s**: Thekensperre bleibt (eingestanden) | h (Schluss im Folgezug) | h |
| S12 B03 | o (X4 offen) | **h** (E2, 5.017 grün) | o (E5 geplant) | **h** (P6, Stufe K grün) | o (X3) |
| S13 Unikat/Anfertigung | b: ein Zug Verzögerung, Seltenheitsformel | h (narrativ) + `leg.due` | h (kreativ ohne Mechanik) | h narrativ; Anfertigung skizziert | b: Wochenslot-Budget |
| S14 UI + Freitext | h | h | b: zwei Quellen | h für bekannte Händler (P4/P5) | h |
| S15 Revision | **h** (P5) | o (E6 offen) | h für die Nachbuchung (P4) | o (weggeswipte Zeile, E4) | h für die Routine; Kurzmodus ungetestet |
| S16 Erweiterung | h (Inhaltszeilen, Region) | h (am allgemeinsten) | b: Referenz je Gruppe, keine Region | s: kaum Bandschutz ab Rang D, Region fehlt | h |

---

## 6 · Bewertung je Variante (1–5, 5 = am besten für das Produkt)

Gewichtung aus meinem Blickwinkel (in der Begründung, nicht in den Punkten):
- Aufrufe, Tokens und Tempo zusammen ≈ 30 %;
- Kanonverträglichkeit, eingepreist in Zuverlässigkeit, Sonderfälle und Erzählfreiheit, ≈ 30 %;
- Migration und Stufbarkeit ≈ 25 %;
- Rest ≈ 15 %.

Ein P-Fehler wird nicht gegen eingesparte Aufrufe verrechnet (R6 §5.2).

### V1 · Engine-Angebot zuerst
**Punkte:**

| Zuverl. | Kompl. | Sonderf. | Aufrufe | Tokens | Tempo | Komfort | Erzählfr. | Erweit. | UI/Text | Migration |
|---|---|---|---|---|---|---|---|---|---|---|
| 4 | 3 | 3 | 4 | 4 | 4 | 4 | 2 | 4 | 5 | 2 |

**Für V1:**
- Ein Preis vor der Erzählung, ein Buchungszeitpunkt.
- Die Buchungsgrenze von A0 bleibt **unverändert** und bucht in den Proben P1–P4.
- Revisionsfest (P5).
- Freitextkauf in einem Zug mit 3 Aufrufen.
- Der Extractor wird in jedem Zug leichter.
- Sauber stufbar über V4.

**Gegen V1:**
- Die Abdeckung von Grundwaren ist unbelegt (Rudd 3/8); die 20/25 sind schöngerechnet.
- Feilschen als Wurf verletzt ENT-486 ohne großen Gewinn.
- Unikate kosten einen Zusatzzug.
- Engine-Rüstungspreise sind unplausibel (§1.1).
- Es entsteht keine Blindgrenze für noch nicht gesehene Preise (A3).

**Tödliche Schwäche:** Der Moment, in dem ein Händler entsteht. Erkennen Planner bzw. Extractor das Gewerbe nicht, steht ein frei erzählter Händler ohne Fenster da: „hier gibt es nichts“ oder ein Erzählpreis ohne Buchung. Dazu kommt die Pflicht, eine nutzerfreigegebene Preistabelle für Grundwaren, Dienste und Rüstung zu pflegen.

### V2 · Vertragsbuch
**Punkte:**

| Zuverl. | Kompl. | Sonderf. | Aufrufe | Tokens | Tempo | Komfort | Erzählfr. | Erweit. | UI/Text | Migration |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 3 | 3 | 3 | 3 | 3 | 4 | 4 | 5 | 5 | 1 |

**Für V2:**
- Das allgemeinste Modell mit Posten, Fälligkeit, Herkunft und Lohnvertrag.
- Stufe 1 (`owner`/`goods`) ist der beste billige Einzelgewinn aller Entwürfe (5.017/5.017).
- Der Erzähler behält Preise für Kreatives.

**Gegen V2:**
- Der teuerste Umbau: alle Goldpfade, Eventmodell, zwei Rulesets.
- Ziel ist eine Invariante, die laut E1 schon heute gilt (69/69).
- Token- und Zeilenersparnis überzeichnet (§1 #7–#9).
- Der zweite Buchungszeitpunkt bleibt Extractor-abhängig.
- Ohne N2 und N6 bleibt V2 im Erstkontakt „heutige Angebote, umbenannt“.

**Tödliche Schwäche:** Die Zuordnung von `deal.answer` durch ein günstiges Extractor-Modell, also der zweite Buchungszeitpunkt. Dazu kommt das Alles-oder-nichts-Risiko des Umbaus heute fehlerfreier Pfade.

### V3 · Erzähler schlägt vor, Engine prüft Band
**Punkte:**

| Zuverl. | Kompl. | Sonderf. | Aufrufe | Tokens | Tempo | Komfort | Erzählfr. | Erweit. | UI/Text | Migration |
|---|---|---|---|---|---|---|---|---|---|---|
| 2 | 3 | 2 | 3 | 3 | 3 | 3 | 4 | 3 | 3 | 3 |

**Für V3:**
- Der Erzähler behält Sortiment, Stimme und Preis.
- Ein Zug für Freitextkäufe.
- Die Prüfung ist deterministisch und bei Edit ohne Modell wiederholbar.
- Die Zitatbeweisführung entfällt.

**Gegen V3:**
- Hängt am strukturtreuen JSON des RP-Erzählers. Dieser Weg wurde 126 mit Belegen verworfen (Test 5: 6/9 ohne Block).
- Historische Preise liegen nur zu 41–55 % im Band.
- Implizite Zustimmung bis zum Bandrand.
- Neue Prosa-Tag-Prüfung (Zahlwörter, Metalle), also wieder ein Prosa-Leser.
- Thekensperre und zwei Preisquellen beim Verkauf bleiben.
- Extractor-Ersparnis um ≈ 60 % überzeichnet.

**Tödliche Schwäche:** Tag- und Preistreue günstiger RP-Erzähler. Fehlt der Tag, gibt es keine Buchung. Liegt der Preis außerhalb, folgt eine sichtbare Ablehnung. Beides wiederholt sich (A2).

### V4 · Konservative Konsolidierung
**Punkte:**

| Zuverl. | Kompl. | Sonderf. | Aufrufe | Tokens | Tempo | Komfort | Erzählfr. | Erweit. | UI/Text | Migration |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | 2 | 2 | 3 | 2 | 3 | 3 | 4 | 2 | 4 | 5 |

**Für V4:**
- Billigster und sicherster Schritt: 39 Zeilen, Teile ohne Gate, Stufe K grün.
- Kanontreu.
- Schließt B03/L71, I334, D6, die Thekensperre und Freitext = Theke für bekannte Händler.

**Gegen V4:**
- Erfüllt den Forschungsauftrag nicht: Der Code wird netto größer, der Prompt wächst, Wortlisten, Regex-Warenklasse und B-Gruppe bleiben.
- L14-Erstbesuch, L77 und T88-Erzählzahlung bleiben.
- Die Projektion deckte in II-B **0 von 4** Erzählangeboten ab.
- `npm test` wurde nur für Stufe K geprüft.

**Tödliche Schwäche:** Der Erstbesuch eines neu erzählten Händlers (L14-Muster). Hier kann V4 nichts vorab binden, die Hauptdivergenz bleibt. V4 ist Aufräumen, keine neue Grundlage.

### V5 · Handel als Spielmodus
**Punkte:**

| Zuverl. | Kompl. | Sonderf. | Aufrufe | Tokens | Tempo | Komfort | Erzählfr. | Erweit. | UI/Text | Migration |
|---|---|---|---|---|---|---|---|---|---|---|
| 5 | 4 | 4 | 5 | 5 | 5 | 4 | 1 | 4 | 5 | 2 |

**Für V5:**
- Wenigste Aufrufe (2 bzw. 1), kleinster Prompt, schnellster Zug.
- Ein Preis, ein Buchungszeitpunkt, kein Extractor-Fakt im Handel.
- Am robustesten mit günstigen Modellen.
- Blindgrenze schützt vor ungesehenen Preisen.
- Am Ende der kleinste Handelscode.

**Gegen V5:**
- Widerspricht der eintägigen Nutzerentscheidung ENT-481 im Kern.
- Der Erzähler darf nichts bepreisen; NSC können nicht ablehnen; alle Alchemisten sind gleich.
- Kurzmodus mit Längengrenze des Erzählers ist ein ST-Eingriff mit offenem Aufwand.
- Nicht vorgelegt: UI-Abbau und Mahlzeitwirkung.
- Wegfall über R7s Obergrenze.

**Tödliche Schwäche:** Die Grenze zwischen Erzählung und Katalog. Günstige Erzähler nennen weiter Waren, Preise und Händler. Aus stillen Fehlbuchungen wird „Prosa verspricht, Engine lehnt ab“. Dazu kommt, dass der Nutzer ausdrücklich narrative Besonderheiten behalten will.

---

## 7 · Rangfolge und Begründung

1. **V1:** bestes Verhältnis aus Kosten (3 Aufrufe in einem Zug, weniger Tokens), einer Preisautorität und einer belegt unveränderten Buchungsgrenze. Die Kanonbrüche sind durch Originalfälle gut begründet, Feilschen ausgenommen. Stufbar über V4.
2. **V4:** als Stufe 1, nicht als Ziel. Billig, kanontreu, ohne Gate. Es erfüllt das Ziel „einfacher“ aber nicht.
3. **V5:** kostenseitig am besten, kanonseitig am schwersten. Teile davon gehören in V1 (Blindgrenze, deterministischer Wurf, Venue-Gegenpartei, optionaler Kurzmodus ohne Extractor).
4. **V2:** elegant, aber der teuerste Umbau für ein Problem (Buchungsrichtigkeit), das es nicht gibt. Die beste Einzelidee (Stufe 1) ist ohne den Rest übertragbar.
5. **V3:** Die Kostenrechnung kippt durch erwartbare Swipes. Die Variante kehrt eine belegte Architekturentscheidung ohne neue Evidenz um.

---

## 8 · Beste Übernahmen zwischen den Varianten

1. **`owner` und `goods` im Fold abgeleitet, ohne neues Eventfeld, mit TAKE-Wächter** (V2 Stufe 1, 8 Zeilen, 5.017/5.017; ebenso V4 P6). Für alle Varianten als ungegateter erster Schritt. V2s Gegenprobe zeigt: `owner` als Eventfeld bricht `trade_hud_207`. Ableiten statt Events ändern.
2. **V4-Projektion in Planner-Katalog und Erzählerblock plus Materialisierung bei der Buchung** (39 Zeilen) als Stufe 0 von V1. Dazu ein GEAR-Text für alle Rollen (D6) und das Ende der Thekensperre. Damit gilt Freitext = Theke für Engine-Ware sofort.
3. **V5-Blindgrenze in V1:** Ein Kauf zu einem Preis, den der Spieler in dieser Sitzung nicht gesehen hat, wird über einer Grenze zur Quote statt zur Buchung (A3/ENT-425). Das schließt V1s stille Lücke bei L77 und beim Erstkontakt.
4. **V2- bzw. V4-Erzählerzeile für Kreatives statt V1s Engine-Kuriosum mit Zugverzögerung:** Unikate und Sonderdienste bleiben narrativ bepreist und werden einmal mit `origin: narrator` erfasst (ENT-417 bleibt). Das V3-Asymmetrieprinzip regelt dabei Ausreißer: für den Spieler günstig → nicht binden; ungünstig → nur mit ausdrücklicher Zustimmung. So gibt es keinen stillen Override wie heute bei `world.js:5336-5340`.
5. **Feilschen:** V5s deterministischer Wurf je (Händler, Ware, Tag), also swipefest, nur als Rahmen. Das Gegenangebot erzählt der Erzähler innerhalb eines engen Korridors (V2 N5), damit ENT-486 „Feilschen bleibt Gespräch“ hält.
6. **Kopf = Posten als Prüfung in `tools/replay/mechanical_invariants.mjs`** über `transaction.completed {kind, lines, via}` (V4) statt V2s neuem Eventmodell. Die Invariante gilt laut V2 E1 heute schon; sie braucht einen Wächter, keinen Umbau.
7. **V1-Fenster-ID deterministisch je (Verkäufer, Ort, Tag) im Spielerrecord** (P5) für jede Projektion. **`rows/units` statt `bidPart`-Wortleser** (P3b).
8. **`appearance`/`label` in Planner-Katalog, Erzählerblock und UI** (V2 `deal.named`, V4 `label`). Das schließt die „River Blade“-Lücke (R8 §4.1) unabhängig von der Variante.
9. **V5 `venue:<place>` als Gegenpartei ohne benannte Person** (Schankfenster, Anleger). Das beantwortet die offene Frage C2-286.
10. **V2-Lohnvertrag (`wage`) für freie Arbeit:** schließt A16 bzw. R8 §4.6, als kleine eigene Erweiterung.

---

## 9 · Kernfragen, die nur ein Experiment klären kann

**Bezahlt bzw. live (ENT-416):**
1. **Planner-Zuordnung:** Bildet ein günstiger Planner natürlichen Freitext, deutsch und englisch, mit Eigennamen wie „River Blade“, auf die richtige Fensterzeile bzw. SKU mit Menge ab?
   - Schwelle: ≥ 95 % richtig, 0 falsche Buchungen.
   - Trägt V1, V2, V4 und V5.
2. **Preistreue des Erzählers:** Spricht ein günstiger RP-Erzähler die vorgegebenen Fenster- bzw. BOOKED-Zahlen nach und erfindet für Engine-Ware keine eigenen Preise?
   - Schwelle: ≥ 90 %.
   - Für V5 zusätzlich: Hält er „keine Preise nennen“ ein?
3. **Händlerklassifikation beim Erstkontakt:** Wie oft setzen Planner bzw. Extractor das Gewerbe-Enum richtig, besonders bei frei erzählten Händlern wie Rudd, der Schreiberin oder dem Wirt?
4. **Nur für V3:** Tag-Präsenz, Prosa = Tag und Preis im Band bei Tag-Pflicht plus Preisführer. Abbruch bei < 90 % bzw. < 80 %.

**Offline klärbar (vor jeder Entscheidung):**

5. **Abdeckung:** Welcher Anteil der erzählten Standard-Handelsabsichten im Batch-, Modern- und II-B-Korpus fällt auf eine Zeile eines vom Nutzer freigegebenen Fensters bzw. Katalogs? Das sind V1 X2, V5 X1 und V4 E1 zusammen. Entscheidet zwischen V1/V5 und V4.
6. **Preisbasis:** Sind die Engine-Referenzen für Rüstung, Grundwaren und Dienste spielbar? Plattenrüstung liegt heute bei 64 Gold. Abgleich mit den erzählten Preisen je Kategorie, vor jeder Engine-Preisautorität.
7. **Ruleset-Weg:** Was ändert sich in `npm test` und im Replay, wenn `campaign_start.json` auf Ruleset 3 steht und der Harness gepinnt ist? Prüft auch, ob V4s ungegatete Katalogänderung außerhalb von Stufe K Replays bewegt.
8. **Prompt-Neubau je Variante mit `r3_static.mjs`:** Was sind die wirklichen Einsparungen (gerendert, nicht JSON)? Dazu Messung der Extractor-Ausgabe im Handelszug.

---

## 10 · Grenzen dieser Bewertung
- Es gab keine Live-Läufe. Alle Aussagen über Modelltreue sind Wertung oder übernommene historische Raten.
- Zeilen- und Tokenzahlen der Entwürfe habe ich nur stichprobenartig nachgemessen (§1). Die Wegfallsummen sind Schätzungen der Entwürfe.
- Die Ruleset-Zählung (§2.1) beruht auf Imports und Konstruktoraufrufen, nicht auf einem Testlauf mit Ruleset 3.
