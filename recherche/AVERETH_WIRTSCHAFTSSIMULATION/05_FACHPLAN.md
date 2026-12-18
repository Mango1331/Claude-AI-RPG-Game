# 05 · Fachplan: Wirtschaftssimulation, Progression und Handelsvielfalt

**18.12.2026 · Basis A0 .311 `5beeb9e7` · zur GPT-Gegenprüfung und Nutzerentscheidung · keine Implementierungsfreigabe**

[← Übersicht](README.md) · [01 Bestand](01_BESTAND_UND_BEFUNDE.md) · [02 Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) · [03 Simulation](03_SIMULATION_UND_EXPERIMENTE.md) · [04 Handelskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md)

## 1. Ziel und Abgrenzung

**Ziel:** Eine langfristig interessante, ausgewogene und erweiterbare Wirtschaft. Dafür braucht es zwei Dinge:
1. ein **Wirtschaftslabor**, das für jeden Rang beantwortet, wann sich ein Spieler welche Ausrüstung leisten kann, welche Käufe sinnvoll sind und wie sich Gold, Kampfkraft und Tempo über die Zeit entwickeln;
2. ein **Handels- und Verfügbarkeitskonzept**, das gute Ware an Orte, Regionen und Gelegenheiten bindet und Gold in freiwillige, sinnvolle Käufe lenkt.

**Abgrenzung:**
- Die überarbeitete Handelsarchitektur bleibt. Alles Neue sind Angebote im bestehenden Angebotsbuch ([04 §13](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md#13-einbettung-in-die-bestehende-handelsarchitektur)).
- Keine Volkswirtschaft, keine NPC-Ökonomie, keine zweite Handelsengine (ENT-23). Simuliert wird der Abenteurer.
- Keine neuen Zwangsbedürfnisse, kein Verschleiß, keine Reparatur.
- **Keine endgültige F/E-Kalibrierung** vor gemeinsamer Betrachtung von Kampf, Wirtschaft, Ausrüstung und Progression (beschlossen). Zahlen in diesem Plan sind Kandidaten.
- Die Kampfseite gehört dem [Tactical Simulation & Balance Lab](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md). Dieses Labor übernimmt dessen Ergebnisse über eine Schnittstelle (§3).

**Parallele Forschung (Stand main `cd079601`):**

| Strang | Stand | Bezug zu diesem Plan |
|---|---|---|
| [Tactical Lab](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/README.md#gpt-gegenreview--18122026) | GPT-Gegenreview; D1–D9 übernommen. D2: Labor dauerhaft unter `avereth-engine/tools/sim`. D9: gemeinsame Seed-, Runner-, Varianten-, Intervall- und Ergebnisinfrastruktur, keine gegenseitige Blockade. | Kampfschnittstelle (§3); TSL-GPT-05 verlangt echte Engine-XP, Beute und Verbrauch statt Proxys; Ort des Labors (U13) |
| [Reisesimulation](../AVERETH_REISESIMULATION/README.md) | Bericht, [Fachplan](../AVERETH_REISESIMULATION/01_FACHPLAN.md) und GPT-Gegenreview; Labor unter `avereth-engine/tools/sim/travel` | Reisezeit und Fahrpreise kommen von dort (§2, A2); Fristen gegen Kaufkraft |
| [Klassen- und Fähigkeitsforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/01_BESTAND.md) | Bestandsprüfung und Lernwege auf .311 | Lernquellen (Meister, Handbücher, Schulen) und Klassenentwicklung gehen als Daten in Ausgaben und Kampfkraftmodell ein |

Aus der jüngsten Nutzer-GPT-Diskussion (im Tactical-Review festgehalten) gilt auch hier:
- F soll relativ schnell durchlaufen werden; E wird zunächst anhand von Ist-Daten bewertet; D/C sollen später besonders interessante Phasen werden.
- Primär kalibriert wird Solospiel mit 1–2 Gefährten. Die Gruppenstrategie des Labors entspricht zwei Gefährten mit einem Drittel Anteil.
- Regeneration wird nicht als volles Auffüllen je Kampf modelliert. Folgebegegnungen, Rast und Reise kommen über die Schnittstellen.

## 2. Zielarchitektur des Wirtschaftslabors

```
A4  Berichte          RESULTS.md · JSON-Zusammenfassungen · später gemeinsamer HTML-Bericht (Tactical S6)
A3  Experimente       E1–E7 · gemeinsamer Runner: Seeds, gepaarte Vergleiche, Intervalle (Tactical S4, D9)
A2  Fachmodelle       Abenteurer · Markt · Effektbewertung · Kampfkraft/LE · Kampfschnittstelle
A1  Szenariodaten     Kampf (avereth-econ-combat-v1) · Markt (avereth-econ-market-v1) · Strategien · Rangkurven-Kandidaten
A0  Produktadapter    einziger Engine-Zugriff: priceOf, contractReward, XP, Ränge, Ausrüstung, Effekte, Beute
```

| Schicht | Regel | Heute (Prototyp) | Ausbau |
|---|---|---|---|
| **A0 Produktadapter** | Werte kommen **nur** aus Produktfunktionen und Content. Das Labor rechnet keine Preise selbst. | `sim/product.mjs`, Engine wählbar mit `AVERETH_ENGINE` | Content-Varianten im Speicher über `loadContentPack(readJson)`, wie im Tactical Lab (S4): Preise, D-Tabelle und Rangkurven ohne Produktänderung durchspielen. Adapter-Test gegen die Engine-Funktionen. |
| **A1 Szenariodaten** | Alles Variierbare ist JSON mit Schema und `meta` (Engine-Stand, Quelle, Status) | Kampfbänder, Varianten V0–V6 mit `extends` | Rangkurven-Kandidaten (U5); Regionsprofile aus dem Atlas statt von Hand |
| **A2 Fachmodelle** | Jedes Modell ist austauschbar und hat eine schmale Schnittstelle | Abenteurer, Markt, Effekte, LE-Proxy, Kampfschnittstelle | **LE-Proxy durch Tactical-Lab-Messungen ersetzen** (§3). Reisezeit und Fahrpreis aus der [Reisesimulation](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen) übernehmen (`reachable`, `economy.fareGold`, `savedMinutes`, Etappen; unbekannte Preise nicht als 0 Gold) statt abstrakter Reisetage je Ortsstufe. |
| **A3 Experimente** | reproduzierbar: Ergebnis = f(Engine, Daten, Seeds) | eigene Seeds, Median und Quartile | **gemeinsamer Runner** mit dem Tactical Lab (D9): Worker, gepaarte Seeds, Bootstrap-Intervalle, Abbruch bei getrennten Intervallen |
| **A4 Berichte** | Auf main gehen nur Zusammenfassungen | Markdown und JSON | gemeinsamer statischer HTML-Bericht |

**Erweiterbarkeit bis S:**
- Rangbänder, XP-Bedarf, Lohn, Beute- und Richtwertfaktoren liest das Labor heute schon für F bis S aus dem Produkt (E6).
- Für D–S gibt es keinen Inhalt. Dort setzt A1 **Rangkurven-Kandidaten** als Content-Variante ein, bis das Produkt echte Tabellen hat.
- Neue Ränge, Grundarten, Effekte, Orte oder Kaufwege sind Daten in A1 oder eine neue Strategie. Kein Umbau der Kernmodelle.
- Gruppe, Region, Klasse und Spielweise sind schon heute Parameter. Weitere Klassen kommen über die Klassentabelle des Produkts.

**Antworten, die das Labor liefert:**

| Frage | Experiment |
|---|---|
| Wann ist eine Ware leistbar (Eingaben, Realzeit, Level)? | E3 |
| Welche Käufe sind sinnvoll (Gold je LE, Reihenfolge)? | E3, E5 |
| Langfristige Einnahmen, Ausgaben, Vermögen je Rang | E2, E6 |
| Goldüberschuss und Engpässe | E2, E7 |
| Wann lohnen Reise, Auftrag, Auktion? | E4 |
| Wirkung von Klasse und Spielweise | E2 (Klassen, Strategien) |
| Preis besonderer Effekte | E5 |
| Robustheit gegen Kampfannahmen | E7 |

## 3. Schnittstelle zum Tactical Simulation Lab

Das Tactical Lab liefert nach seinem Fachplan (S5) **Begegnungskennzahlen**. Das Wirtschaftslabor nimmt sie in **einer** Datei entgegen. Format: `avereth-econ-combat-v1`, umgesetzt in `data/combat_provisional.json` mit Beispiel `data/example_tactical_lab_import.json`.

### 3.1 Vom Tactical Lab zur Wirtschaft

| Block | Felder | Wirkung im Wirtschaftslabor |
|---|---|---|
| `encounters[]` | `type` (normal/elite/boss oder Anker), `cls`, `level` [lo, hi], `gap` [lo, hi], `foes` [lo, hi], `profile`, `gear_le` [lo, hi] oder null, `p_win`, `p_death`, `p_flee`, `rounds` [lo, mid, hi], `potions`, `mp`, `sta`, `turnback` | Die spezifischste passende Zeile entscheidet jeden Kampf. Ohne Treffer gilt das vorläufige Risikomodell. |
| `effect_condition_share[]` | `condition` (z. B. `foe_engaged`, `hp_at_most_pct`), `cls`, optional `level`, `share` | ersetzt die angenommenen Bedingungsanteile der Effekte, also deren situative Nutzung (E5) |
| `gear_value[]` *(neu, empfohlen)* | `cls`, `level`, `slot`, `delta` (Ausrüstung) → Δ`p_win`, Δ`p_death`, Δ`rounds` | ersetzt den LE-Proxy für die Wirkung der Ausrüstung auf den Kampf |
| `encounters[]` Ergänzung *(neu, empfohlen nach TSL-GPT-05)* | `xp`, `loot_gold` (Richtwert), `coins`, `items_used`, `party_share`, jeweils als **tatsächlich gebuchte** Werte aus dem Spielzugpfad; `proxy: true`, wo es nur Näherungen sind | ersetzt die Kampf-XP- und Beuteformeln des Labors; Gruppenanteile direkt aus der Engine |
| `measured[]` | historische Kennzahlen (z. B. Tod je Kampf nach Levelabstand) | nur Plausibilisierung |
| `meta` | Engine-Build, Gegnerstand (Content-Hash), Policy-Profil, Seeds, Status (`provisional`/`measured`) | Das Labor protokolliert die Abdeckung und warnt bei abweichendem Engine- oder Gegnerstand. |

### 3.2 Von der Wirtschaft zum Tactical Lab

Damit das Tactical Lab mit **realistischen Ausrüstungen** misst, liefert das Wirtschaftslabor je Klasse, Level und Strategie:
- **Ausrüstungsstand:** Qualität, Rang und Effekte je Platz (Median und Quartile);
- **Trankbudget:** Tränke, die ein Spieler dieses Profils dabeihat;
- **Begegnungsmix:** Verteilung von Typ, Levelabstand und Gruppengröße aus dem Arbeitszyklus.

Das ist eine Ausgabedatei (`avereth-econ-loadout-v1`) und braucht kein neues Kampfmodell. Umgekehrt nimmt das Wirtschaftslabor die Kennzahlen zur Questschwierigkeit an, die das Tactical Lab an Quest- und Wirtschaftssimulation übergeben will: Begegnungskomposition, benötigte Ressourcen, Rückzugsrisiko, tatsächliche Belohnung.

Gemeinsame Schlüssel aller drei Labore (Tactical, Reise, Wirtschaft): Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed, absolute Startminute.

### 3.3 Bis zur Übernahme

- Alle Berichte rechnen mit **vorläufigen Bändern** und zeigen die Sensitivität (Kampf leicht, mittel, schwer) ([03 E7](03_SIMULATION_UND_EXPERIMENTE.md#e7-sensitivität)).
- Kalibriert wird nur gegen Aufnahmen bis ~L11.
- Keine Balance gegen veraltete Gegner: Endgültige Werte warten auf das Tactical-Lab-Baseline-Etappenziel E3 (Messkatalog F/E gegen die produktive KI).
- Die beschlossenen Regeln zum **temporären NPC-Kampfinventar** wirken später auf Beute und Verbrauch. Sobald das Tactical Lab sie misst, kommen sie als eigene Felder (`loot_items`, `potions_looted`) in `encounters[]`. Hier wird nichts umgesetzt.

## 4. Handels- und Verfügbarkeitskonzept (Kurzfassung)

Details und Begründung stehen in [04](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md).

| Baustein | Empfehlung | Simulierter Effekt |
|---|---|---|
| Ortsstufen | Dorf / Kleinstadt / Stadt / Hauptstadt; **alle Grundarten ab Kleinstadt**; Qualität wächst mit der Ortsgröße | LE am F-Ende 1,00 → 1,83; erster Kauf L9 → L7 |
| Regionalbörsen | Spezialware außergewöhnlich mit Effektwahl in der Heimatregion, Regionalfaktor 0,9 | Reise +1 LE; Sparer LE am E-Ende 3,35 |
| Auftragsarbeit | Stadt und Hauptstadt; Effektwahl in der Hauptstadt; Lieferung 0,5–2 Tage; Anzahlung; Materialanrechnung | stärkste Senke: 71 % des E-Einkommens, LE 4,21 |
| Fundstücke, Siedlungstradition | seltene Einzelstücke in Dorf und Kleinstadt; Tradition einer Grundart | Überraschung außerhalb großer Städte |
| Reisehändler | Fahrplan nach ENT-183; Halt alle 3–4 Tage je Stadt | LE am E-Ende 3,16 ohne Reise |
| Auktionen (optional) | Wochenauktion je Hauptstadt an eigenem Wochentag; Katalog vorab; feste NPC-Obergrenzen | Siegquote 62 %, LE 3,47 |
| Rangschloss | Grundsortiment bis zum eigenen Rang; Rang +1 nur über Meister, Reisehändler, Auktion; Anlegen frei | Rangsprünge über Gold verhindert |
| Effektpreise | Stärkeklasse × Platzgruppe × Rang aus Gleichwert-Aufschlägen; wirkungslose Kombinationen streichen | Aufschläge heute klein (Median 1,5 % Rangeinkommen) |
| Marktaushang | Gildenboard zeigt bekannte Händler und Angebote | Sichtbarkeit (B1) |
| Unikate | nie Regalware; Quelle ist die Herkunft | – |
| Verworfen | Pfandleihe, Kredit, Bank, Tausch (ENT-23); Effekt-Neuwurf als Glücksspiel (ENT-22) | – |
| Später | Schwarzmarkt (D+, Fraktionen), Sammleraufträge, Stammkunden | – |

## 5. Etappen

| Etappe | Inhalt | Ergebnis / Abnahme | Abhängig von |
|---|---|---|---|
| **W0 · Entscheidungen** | Nutzerentscheidungen U1–U13 (§8); GPT-Gegenprüfung dieses Plans. Empfohlen: ein **persönlicher Langtest ≥ .311** bis in E, mit bewusstem Einkaufen, als wichtigste Datenquelle für Tempo nach G1 und Kaufverhalten (Kosten und Installation gesondert freigeben). | freigegebener Umfang | – |
| **W1 · Labor härten** | Ort nach U13; gemeinsamer Runner, gepaarte Seeds und Intervalle mit dem Tactical Lab (D9); Content-Varianten im Speicher; Adapter-Test gegen Engine-Funktionen; Loadout-Ausgabe (§3.2) | gleiche Seeds → identische Ergebnisse; Adapter-Test grün; Laufzeit von `all` im Bereich weniger Minuten auf 4 Kernen (Richtwert, kein hartes Abnahmeziel) | W0; Runner mit Tactical E1 abstimmen, ohne Blockade (D9) |
| **W2 · Preiskonsistenz und Rangkurve** | Kandidaten für eine gemeinsame Rangkurve (Waffe, Rüstung, Richtwert, Beute, Lohn ab L29) und die D-Tabelle (PROG-13); Gold je LE der Plätze (U4) | Entscheidungsvorlage mit E2/E3/E6 je Kandidat; keine Inversion; keine Produktänderung | W1 |
| **W3 · Ortsstufen und Sichtbarkeit** | Produktauftrag: Sortimentstabelle je Stufe, alle Grundarten, Fundstücke, Siedlungstradition, Marktaushang, Rangschloss | Offline-Tests; Labor V1 mit Produktdaten statt Variante; persönlicher Kurztest: Spieler findet und kauft Rüstung | W0 (U6, U8) |
| **W4 · Auftragsarbeit** | Produktauftrag: Auftragszustände (ENT-181), Anzahlung (HANDEL-15), Lieferzeit, Materialanrechnung, Effektwahl | Zustandstests inkl. Tod und Ausfall; keine Doppelbuchung; Labor V4 mit Produktwerten | W3, U9 |
| **W5 · Effektpreise** | Stärkeklasse je Effekt, Faktortabelle Rang × Platzgruppe × Stärkeklasse; wirkungslose Kombinationen aus dem Pool | Preise aus `priceOf` je Effektware; Labor E5 mit Tactical-Bedingungsanteilen (vorläufig ohne) | W2, U3, U12; Tactical E3 für endgültige Werte |
| **W6 · Regionalbörsen und Reisehändler** | Regionsprofile aus dem Atlas, Regionalfaktor, Fahrpläne (ENT-183), Markttage (ENT-64/279) | deterministische Fahrplan- und Sortimentsfunktion; Labor V2/V3 mit Produktdaten | W3, U7, U11 |
| **W7 · Auktionen (optional)** | Katalog, Gebotsablauf, Obergrenzen, Protokoll | Reproduzierbarkeit je Seed; kein Modellaufruf; Labor V5 | W6, U10 |
| **W8 · Gemeinsame F/E-Kalibrierung** | Import der Tactical-Begegnungskennzahlen; gemeinsame Zielwerte für Tempo, Gold, Kampfkraft und Tod; danach D/C | gemeinsamer Bericht Kampf × Wirtschaft × Progression | W2–W5, Tactical E3 |

**Reihenfolge-Begründung:**
- W2 und W3 brauchen keine Kampfdaten und beheben die größten Befunde: Sortimentslücke, Sichtbarkeit, D-Inversion.
- W4 ist der wirksamste neue Kaufweg.
- Effektpreise (W5) ergeben erst mit gemessenen Auslöseraten endgültigen Sinn, vorläufige Werte sind aber möglich.
- Regionen, Reisehändler und Auktionen (W6–W7) sind Vielfalt und Reiseanreiz und bauen auf W3 auf.

## 6. Kennzahlen

Zielkorridore sind **offen** (U1, U2). Diese Kennzahlen misst das Labor je Rang, Klasse und Strategie:

| Bereich | Kennzahl |
|---|---|
| Tempo | Eingaben und Realstunden je Rang; Eingaben bis Level |
| Gold | Einnahmen und Ausgaben je 100 Eingaben nach Kategorie; Gold am Rangende; Nettoüberschuss |
| Kaufkraft | Eingaben und Level bis leistbar je Ware; Anteil am Rangeinkommen |
| Ausrüstung | Ausrüstungsanteil der Ausgaben; LE am Rangende; erster Kauf bei Level; Käufe je Rang |
| Fairness | LE-Spanne zwischen Klassen; Gold- und LE-Spanne zwischen Strategien; Solo gegen Gruppe |
| Handelswege | Mehrgewinn einer Reise; Auftragsnutzung; Auktions-Siegquote; Reise- und Warteeingaben |
| Risiko | Tode je 100 Eingaben; Fehlschläge; Tränke |
| Robustheit | Spanne jeder Kennzahl über die Kampfbänder (leicht, mittel, schwer) |

## 7. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Kampfannahmen verschieben alles (Gold am E-Ende ×7) | Sensitivität in jedem Bericht; endgültige Werte erst mit Tactical-Daten (W8) |
| Zu wenige menschliche Daten nach G1 und für Käufe | persönlicher Langtest (W0); KI-Läufe nur für Mechanik |
| LE-Proxy überschätzt oder unterschätzt Ausrüstung | Austausch durch `gear_value` aus dem Tactical Lab; Gewicht 0,5–1,5 in E7 |
| Kaufkraft wird zum Balancehebel gegen Nicht-Käufer | Zielkorridor für die LE-Spanne (U1/U2); Kauf bleibt freiwillig |
| Kalendermechaniken passen nicht zum Tempo | Tempotakt bzw. Staffelung über Orte (U9–U11); Messung im persönlichen Test |
| Doppelte Werkzeuge mit Tactical Lab und Reisesimulation | gemeinsamer Runner (D9); getrennte Fachmodelle; Reisezeit aus der Reisesimulation |
| Kämpfe im Labor sind je Aktivität unabhängig (keine HP-Fortschreibung) | Folgebegegnungen und Regeneration aus Tactical- und Reiseschnittstelle; bis dahin über Kampfbänder und Tränke abgedeckt |
| Neue Handelsformen öffnen Erzählerpflichten | Engine erzeugt Sortiment, Preis, Stand und Gebote; der Erzähler beschreibt nur |
| Auktion wird zur verdeckten NPC-Börse | feste Obergrenzen je Los, keine NPC-Konten (U10) |

## 8. Nutzerentscheidungen

| Nr. | Frage | Optionen | Empfehlung |
|---|---|---|---|
| **U1** | Goldüberschuss: Wie viel Gold soll ein Spieler am Rangende übrig haben? | a · Überschuss ist in Ordnung · **b · über freiwillige Käufe binden (Konzept 04)** · c · zusätzliche Senken | **b**: Ein Nicht-Käufer behält seinen Überschuss. Zielkorridor erst in W8. |
| **U2** | Progressionstempo nach G1 | a · .307k-Tempo (L5 nach ~35 Eingaben) beibehalten · b · Richtung menschliches Alt-Tempo · c · erst nach persönlichem Langtest | **c**, mit der bereits genannten Leitlinie „F zügig, E nach Ist-Daten, D/C als besonders interessante Phase“ |
| **U3** | Effektaufschläge (heute 0 nach ENT-516) | a · bleibt 0 · **b · Gleichwert nach Stärkeklasse × Platzgruppe × Rang** · c · ein Faktor je Effekt | **b**, vorläufig ab W5; endgültig mit Tactical-Daten |
| **U4** | Gold je LE: Waffe/Fokus 5–10× teurer als Rüstung/Schild | a · bewusst so (Waffe als Spitzenkauf) · b · Rüstung und Schild teurer · c · Waffen billiger | **Entscheidung in W2** auf Basis der Kandidatenrechnung; Tendenz b, weil Krieger mit Schild sonst klar vorn liegt |
| **U5** | Gemeinsame Rangkurve und D-Tabelle (PROG-13) | a · je Reihe eigener Faktor (Ist) · **b · eine Rangkurve für alle Preis- und Wertreihen, Kandidaten in W2** | **b** |
| **U6** | Ortsstufen und Grundarten | a · Ist · **b · Stufen wie 04 §2, alle Grundarten ab Kleinstadt** · c · alle Grundarten überall | **b** |
| **U7** | Regionale Spezialware | a · keine · **b · Regionalbörsen nach Atlasprofil** · c · nur Preisfaktor je Region | **b**, abgestimmt mit WELT-25 und Atlas |
| **U8** | Rangschloss beim Händlerkauf | a · keines (Ist) · b · eigener Rang · **c · b plus Rang +1 über Meister, Reisehändler, Auktion** | **c**; Anlegen bleibt frei |
| **U9** | Auftragsarbeit: Takt und Umfang | a · Kalendertakt 3–8 Tage · **b · 0,5–2 Spieltage mit Anzahlung und Materialanrechnung** | **b** |
| **U10** | Auktionen | a · keine · **b · Wochenauktion je Hauptstadt an eigenem Wochentag, feste Obergrenzen** · c · eine zentrale Wochenauktion | **b als optionale Etappe W7**; Vereinbarkeit mit ENT-23 bestätigen |
| **U11** | Reisehändler | a · keine · **b · mehrere Fahrpläne, Halt alle 3–4 Tage je Stadt** · c · einzelner Händler, 14 Tage | **b** |
| **U12** | Wirkungslose Effektkombinationen (*balance* auf Kriegswaffe, *last light* auf schwerer Rüstung) | **a · aus dem Pool streichen** · b · Effekte anpassen | **a** |
| **U13** | Ort des Labors | a · bleibt auf `experiment/economy-simulation-lab` · **b · als `avereth-engine/tools/sim/econ` neben Tactical Lab und Reiselabor (`tools/sim/travel`), gemeinsamer Runner** | **b** in W1; folgt D2/D9 des Tactical Lab. Eigener kurzer Werkzeugtest, keine Simulation in der Release-Suite. |

## 9. Status

| Teil | Status |
|---|---|
| Bestandsanalyse Wirtschaft, Handel, Preise, Ausrüstung, Progression | vollständig geprüft |
| Aufnahmen (246 Kampagnen, 137 lang) | vollständig ausgewertet für die verfügbaren Bestände; menschliche Daten nach G1 fehlen |
| Simulationsprototyp E1–E7 | prototypisch geprüft: 20 Seeds je Zelle, vorläufige Kampfbänder, LE-Proxy |
| Handelskonzept | Konzept mit simulierten Varianten; nicht im Produkt |
| Kampfschnittstelle | Format umgesetzt und mit Beispiel geprüft; keine echten Tactical-Daten |
| D–S | Rangkurve aus fortgeschriebenen Formeln; kein Inhalt |
