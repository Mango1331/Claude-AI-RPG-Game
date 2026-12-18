# 05 · Fachplan: Wirtschaftssimulation, Progression und Handelsvielfalt

**18.12.2026 · korrigiert nach dem GPT-Gegenreview ([Stellungnahme](06_STELLUNGNAHME_GPT_REVIEW.md)) · Basis A0 .311 `5beeb9e7` · U1–U13 übernommen · keine Implementierungsfreigabe**

[← Übersicht](README.md) · [01 Bestand](01_BESTAND_UND_BEFUNDE.md) · [02 Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) · [03 Simulation](03_SIMULATION_UND_EXPERIMENTE.md) · [04 Handelskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) · [06 Stellungnahme](06_STELLUNGNAHME_GPT_REVIEW.md)

## 1. Ziel und Abgrenzung

**Ziel:** eine langfristig interessante, ausgewogene und erweiterbare Wirtschaft. Dafür braucht es zwei Dinge:
1. Ein **Wirtschaftslabor**. Es beantwortet für jeden Rang:
   - wann sich ein Spieler welche Ausrüstung leisten kann;
   - welche Käufe sinnvoll sind;
   - wie sich Gold, Kampfkraft und Tempo über die Zeit entwickeln.
2. Ein **Handels- und Verfügbarkeitskonzept**. Es bindet gute Ware an Orte und Gelegenheiten und bietet freiwillige, attraktive Käufe an.

**Abgrenzung:**
- **Bestehende Architektur:** Die überarbeitete Handelsarchitektur bleibt. Alles Neue sind Angebote im bestehenden Angebotsbuch mit Engine-Preis und Engine-Buchung ([04 §13](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md#13-einbettung-in-die-bestehende-handelsarchitektur)).
- **Kein Ausbau des Systems:** keine Volkswirtschaft, keine NPC-Ökonomie, keine zweite Handels- oder Questengine (ENT-23). Simuliert wird der Abenteurer.
- **Kein Zwang (U1):** keine Zwangssenken, keine Vermögensskalierung, kein Verschleiß, keine Reparatur. Ein Überschuss ohne Käufe ist akzeptabel.
- **Keine endgültigen Zahlen:** Die F/E-Kalibrierung erfolgt erst gemeinsam mit Kampf, Ausrüstung und Progression. Alle Zahlen in diesem Plan sind Kandidaten.
- **Kampf gehört dem Tactical Lab:** Die Kampfseite liegt beim [Tactical Simulation & Balance Lab](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md). Dieses Labor übernimmt dessen gebuchte Werte über eine Schnittstelle (§3).

**Parallele Forschung (Stand main `54de65a6`):**

| Strang | Stand | Bezug zu diesem Plan |
|---|---|---|
| [Tactical Lab](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md) | Fachplan nach GPT-Review korrigiert. Etappen E1 Simulator, E2 Baseline F/E, E3 gezielte Fragen. Der Export an die Wirtschaft ist an WIRT-GPT-01/02/07 angepasst. Gemeinsame Profilnamen sind festgelegt. | Kampfschnittstelle §3.1; die erste Datei `avereth-econ-combat-v1` kommt mit E2; `gear_value` und Effektbedingungen mit E3 |
| [Reisesimulation](../AVERETH_REISESIMULATION/01_FACHPLAN.md) | Fachplan abgeschlossen; Labor unter `avereth-engine/tools/sim/travel` | Reisezeit, Fahrpreis und Fristen (§3.4) |
| [Klassen- und Fähigkeitsforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md) | abgeschlossen nach FAEH-GPT-01 bis 06; lesender Adapter auf das gemeinsame Fundament. Counterweight und Last Light bleiben bis zur Messung am echten Build erhalten. | Lernquellen als freiwillige Ausgaben; Liquidität und Zeitfenster für Lernwege (§3.4); deckt U12; Übergabe in W8 |

**Leitlinien aus der Nutzer-GPT-Diskussion:**
- **F zügig, E beobachten:** F soll zügig durchlaufen werden. E wird an Ist-Daten bewertet. D und C sollen später besonders interessante Phasen werden (U2).
- **Kalibrierfälle:** Primär kalibriert werden Solospiel, 1 und 2 Gefährten. Größere Gruppen bleiben offen.
- **Keine volle Regeneration:** Regeneration wird nicht als volles Auffüllen je Kampf modelliert. Folgebegegnungen, Rast und Reise kommen über die Schnittstellen.

## 2. Zielarchitektur des Wirtschaftslabors

```
A4  Berichte          Markdown/JSON · später gemeinsamer HTML-Bericht
A3  Experimente       E1–E7 · Gegenproben · gemeinsamer Runner: Seeds, gepaarte Vergleiche, Intervalle (Tactical D9)
A2  Fachmodelle       Abenteurer · Markt · Auftragsbrett · Effektbewertung · Kampfkraft/LE · Kampfschnittstelle
A1  Szenariodaten     Kampf (avereth-econ-combat-v1) · Markt (avereth-econ-market-v1) · Questfamilien · Strategien · Rangkurven-Kandidaten
A0  Produktadapter    einziger Engine-Zugriff: priceOf, contractReward, XP, Ränge, Ausrüstung, Effekte, Beute
```

| Schicht | Regel | Prototyp `3bb2f4cf` | Ausbau in W1 |
|---|---|---|---|
| **A0 Produktadapter** | Werte kommen **nur** aus Produktfunktionen und Content. Das Labor rechnet keine Preise, keinen Lohn und keine XP-Formel selbst. | `sim/product.mjs`; die Engine ist wählbar mit `AVERETH_ENGINE` | Content-Varianten im Speicher (`loadContentPack(readJson)`): Preise, D-Tabelle und Rangkurven ohne Produktänderung durchspielen. Ein Adapter-Test gegen die Engine-Funktionen. |
| **A1 Szenariodaten** | Alles Variierbare ist JSON mit Schema und `meta` (Engine-Stand, Quelle, Status) | Kampfbänder, Questfamilien (`work_board`), Varianten V0–V6 mit `extends`, Prüfimporte | Rangkurven-Kandidaten (U5); Regionsprofile aus dem Atlas statt von Hand |
| **A2 Fachmodelle** | Jedes Modell ist austauschbar und hat eine schmale Schnittstelle | Abenteurer mit Buchungsinvarianten, Todespolitik und Gruppenteilung; Markt je Kampagne, Ort und Periode; Auftragsbrett nach Gebietsgefahr; LE-Proxy | LE-Proxy durch Tactical-Werte ersetzen (§3.1). Reise aus der Reisesimulation übernehmen (§3.4). |
| **A3 Experimente** | reproduzierbar: Ergebnis = f(Engine, Daten, Seeds) | eigene Seeds, Median und Quartile; Gegenproben G1–G7 | gemeinsamer Runner mit Tactical Lab und Reiselabor (D9, U13) |
| **A4 Berichte** | Auf main gehen nur Zusammenfassungen | Markdown und JSON | gemeinsamer statischer HTML-Bericht |

**Erweiterbarkeit bis S:**
- **Rangdaten aus dem Produkt:** Rangbänder, XP-Bedarf, Lohn sowie Beute- und Richtwertfaktoren liest das Labor heute schon für F bis S aus dem Produkt (E6).
- **Rangkurven-Kandidaten für D–S:** Für diese Ränge gibt es keinen Inhalt. Dort setzt A1 Kandidaten als Content-Variante ein. Vor einer D-Freigabe braucht es eine D-Tabelle (U5). B–S bleiben nur erweiterbar.
- **Erweitern ohne Umbau:** Neue Ränge, Grundarten, Effekte, Orte, Händler, Questfamilien oder Kaufwege sind Daten in A1 oder eine neue Strategie.

**Antworten, die das Labor liefert:**

| Frage | Experiment |
|---|---|
| Wann ist eine Ware leistbar (Eingaben, Realzeit, Level)? | E3 |
| Welche Käufe sind sinnvoll (Gold je LE, Reihenfolge)? | E3, E5 |
| Langfristige Einnahmen, Ausgaben, Vermögen je Rang | E2, E6 |
| Goldüberschuss und Engpässe | E2, E7 |
| Wann lohnen Reise, Auftrag, Auktion? | E4 |
| Wirkung von Klasse, Spielweise und Gruppengröße | E2 |
| Preis besonderer Effekte | E5 |
| Robustheit gegen Kampfannahmen | E7 |

## 3. Schnittstelle zum Tactical Simulation Lab

Der Abschnitt behält seinen Titel, damit bestehende Verweise der Partnerlabore gültig bleiben. Er umfasst auch die Schnittstellen zu Reise-, Klassen- und Questsimulation (§3.4) und die Buchungsregeln (§3.5).

### 3.1 Vom Tactical Lab zur Wirtschaft (korrigiert, WIRT-GPT-01/02/07)

Eine Datei im Format `avereth-econ-combat-v1`. Umgesetzt in `data/combat_provisional.json`, mit Formatbeispiel und Prüfimporten. Das Tactical Lab exportiert genau dieses Format, kein eigenes ([Tactical §5](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md)).

| Block | Felder | Wirkung im Wirtschaftslabor |
|---|---|---|
| `encounters[]` | **je Begegnungskomposition**:<br>– Schlüssel: `type` (normal, elite, guardian, boss), `cls`, `level` [lo, hi], `gap` [lo, hi], `foes` [lo, hi], `profile`, `gear_le` [lo, hi], `party` (Gefährten 0/1/2);<br>– Ausgänge: `p_win`, `p_death`, `p_flee` (lebender Rückzug);<br>– Verlauf: `rounds`, `potions`, `mp`, `sta`, `turnback`. | Eine passende Zeile entscheidet **nur ihre** Begegnung. Gemischte Gruppen, Wächter und Boss sind eigene Kompositionen. |
| gebuchte Werte in `encounters[]` | `xp`, `loot_gold`, `coins`, `items_used`, `party_share`, **je PC tatsächlich gebucht** aus dem Spielzugpfad (TSL-GPT-05); `proxy: true` bei Näherungen | Gebuchte Werte haben Vorrang vor den Formeln des Labors. Sie gelten nur bei passender Gefährtenzahl. |
| `effect_condition_share[]` | `condition`, `cls`, optional `level`, `share` | ersetzt die angenommenen Bedingungsanteile der Effekte (E5) |
| `gear_value[]` | `cls`, `level`, `slot`, Ausrüstungsdelta → Δ`p_win`, Δ`p_death`, Δ`rounds` | ersetzt den LE-Proxy (WIRT-GPT-06) |
| `measured[]` | historische Kennzahlen | nur Plausibilisierung |
| `meta` | Engine-Build, Content-Hash, Profil, Seeds, Status (`provisional`, `measured`, `example`) | Abdeckung protokollieren; Warnung bei abweichendem Stand |

**Pflichten des Labors beim Einlesen:**
1. **Begegnungsweise:**
   - Jede Aktivität besteht aus Begegnungen mit eigenen Gegnern.
   - Eine Begegnung ohne passende Zeile behält das vorläufige Risiko **für sich**. Es wird so verteilt, dass die Aktivität ihre vorläufige Fehlschlagquote behält.
   - Die erste nicht gewonnene Begegnung beendet die Aktivität.
2. **Keine Erträge ohne Sieg:** XP, Beute und Sonderbeute kommen nur aus gewonnenen Begegnungen. Es gibt keine hypothetischen Abschüsse.
3. **Abdeckung ausweisen:**
   - Der Anteil gemessener Begegnungen steht in jedem Ergebnis.
   - Felder, die eine Zeile nicht trägt, sind als synthetisch markiert.
   - Ein Beispiel- oder Prüfimport heißt nie `measured`.
4. **Tod und Rückzug:**

   | Fall | Behandlung |
   |---|---|
   | Tod, Standard **Rücksprung** (ENT-470) | Der Zustand vor der Aktivität wird wiederhergestellt. Verlorene Eingaben zählen als Kosten. |
   | Tod, Politik **`end`** | Endgültiger Tod. Diese Läufe werden getrennt ausgewiesen und nie mit erfolgreicher Progression gemischt. |
   | lebender Rückzug | behält XP, Beute und Münzen bereits besiegter Gegner; kein Lohn |

5. **Gruppen:**
   - Lohn, Quest-XP, Kampf-XP und Münzen werden geteilt wie `splitPool` der Engine.
   - Die Schutzperson eines Bring-Auftrags ist kein Beteiligter (N1).
   - Sachbeute und Verkaufserlöse folgen der Vereinbarung. Im Labor gilt Gleichteilung als markierte Annahme.
   - Die Kampfkraft der Gefährten ist ein vorläufiger LE-Zuschlag, bis Zeilen mit `party` vorliegen. Es gibt keine NPC-Ökonomie für Gefährten.

**Profile:** Die Namen kommen aus der gemeinsamen Liste des Tactical Lab: `anfänger`, `natürlich`, `vorsichtig`, `erfahren`, `draufgänger`. Ohne Angabe gilt `natürlich`.

Kaufstrategien sind keine Kampfprofile. Jede Strategie nennt das Kampfprofil, das sie nutzt (Prototyp: `vorsichtig`, `draufgänger`, sonst `natürlich`). Über die Loadout-Datei geht das an das Tactical Lab.

### 3.2 Von der Wirtschaft zum Tactical Lab

Das Wirtschaftslabor liefert die Datei `avereth-econ-loadout-v1`, damit das Tactical Lab mit **realistischen Aufbauten** misst. Inhalt je Klasse, Level, Strategie und Gefährtenzahl:
- **Ausrüstungsstand:** Qualität, Rang und Effekte je Platz, als Median und Quartile;
- **Trankbudget:** Tränke, die ein Spieler dieses Profils dabeihat;
- **Begegnungsmix:** Verteilung von Typ, Komposition, Levelabstand und Gegnerzahl aus dem Auftragsbrett, je Questfamilie;
- **Kampfprofil** der Strategie.

Die Datei braucht kein neues Kampfmodell.

### 3.3 Bis zur Übernahme

- **Vorläufige Bänder:** Alle Berichte rechnen mit vorläufigen Bändern und zeigen die Sensitivität (Kampf leicht, mittel, schwer).
- **Kalibrierquellen:**
  - Kalibriert wird gegen die Aufnahmen bis ~L11.
  - User31 (L16/E) dient nur als separate historische Referenz, nicht als .311-Kalibrierung ([02 §2.1](02_AUFNAHMEN_PROGRESSION.md#21-separate-historische-referenz-user31-289)).
- **Keine Balance gegen veraltete Gegner:** Endgültige Werte warten auf die Tactical-Baseline F/E (Tactical E2) und für Ausrüstung und Effekte auf Tactical E3.
- **Temporäres NPC-Kampfinventar:** Die beschlossenen Regeln wirken später auf Beute und Verbrauch. Sie kommen als Felder `loot_items` und `potions_looted` in `encounters[]`, sobald das Tactical Lab sie misst.

### 3.4 Schnittstellen zu Reise-, Klassen- und Questsimulation

Gemeinsame Schlüssel aller Labore: Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed und absolute Startminute. Der gemeinsame Runner ergänzt Variante, Content-Stand, Vergleichspaar, Intervall und Ergebnisstatus. Näherungen werden markiert. Für den Markt kommen hinzu: Kampagne, Ort- bzw. Händler-ID und Periode.

| Partner | Was die Wirtschaft übernimmt | Was die Wirtschaft liefert | Regel |
|---|---|---|---|
| **[Reise](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen)** | `reachable`, Etappen, `economy.fareGold`, `goldDelta`, `savedMinutes`; später tatsächliche Abzüge und Erstattungen je Buchungsreferenz, Minuten je Etappe, Rast, Abbruch, Umkehr | Ziele und Anlässe einer Reise (Börse, Auftrag, Auktion, Reisehändler) mit erwartetem Mehrgewinn | Die Uhr führt die Reisesimulation. Ein unbekannter Fahrpreis bleibt `null`, er gilt nicht als Gratisreise. Kämpfe unterwegs entstehen nur aus tatsächlichen PULSE-Situationen und laufen über `fight(situation)` des Tactical Lab. Bis zur Übernahme bleiben die abstrakten Reisetage im Labor. |
| **[Klassen und Fähigkeiten](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md)** | Preise und Verfügbarkeit von Lernquellen (Lehrmeister, Manual, Material, Schulen) aus dem Produkt; Klassenwirkung nur über Tactical-Werte, kein eigenes Klassenmodell | Leistbarkeit und Zeitfenster für Lernwege je Rang und Strategie (E3), passend zur Frage „Liquidität, Quellenangebot oder Zeitfenster?“ der Klassenforschung (M1) | Lernquellen sind freiwillige Ausgaben (U1), Kategorie `skill_source:*`. Keine pauschale Kostenkorrektur aus dem Labor. |
| **Quest** (künftig) | Angebote je Familie: Stufe aus der Gebietsgefahr, Begegnungsmix, Strecke, Zeit, Ressourcenbedarf, fester Lohn und XP, Schutzperson | Lohn- und XP-Anteil am Einkommen; Tempo je Familie; Ressourcenverbrauch aus dem Tactical Lab | Die Familientabelle `work_board` ist eine Zusammenfassung der Engine-Familien, **keine zweite Questengine**. Lohn und XP kommen immer aus `contractReward`. Eine Questsimulation ersetzt die Tabelle über dieselben Felder. |
| **[Tactical](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md)** | §3.1 | §3.2 | Keine Seite wartet auf die andere: Bis Messungen vorliegen, gelten die vorläufigen Bänder. |

### 3.5 Buchungsregeln für Kaufwege

Diese Regeln gelten im Labor schon heute und sind die Pflichten für jede Produktumsetzung (W3–W7):

1. **Ein einziger Buchungsweg:** Gold ändert sich nur über die Engine-Buchung (`coin.changed`), mit Kategorie. Das Labor bildet das mit `book()` nach.
2. **Gold nie unter 0:**
   - Kein Kauf, keine Anzahlung und keine Restzahlung ohne Deckung.
   - Freiwillige Dienste wie Herberge, Mahlzeit und Heilung finden ohne Gold nicht statt. Es gibt keine Schulden und keinen Kredit (ENT-23).
3. **Auftragsanfertigung in getrennten Schritten:**

   | Schritt | Buchung |
   |---|---|
   | Bestellung | Anzahlung, nur so hoch wie nötig; eventuell Materialanrechnung |
   | Fertigstellung | keine Buchung |
   | Abholung | Restzahlung nur mit genug Gold, Übergabe erst danach |

   - Ein fertiges Stück wartet beim Meister. Die Frist ist ein Kandidat.
   - Der offene Rest ist für andere Käufe reserviert.
   - Keine Doppelbuchung und keine Gratis-Ausrüstung. Zustände nach ENT-181 und HANDEL-15.
4. **Gekauft bleibt gekauft:** Einzelstücke verschwinden für immer, Periodenware bis zum Nachschub.
5. **Tod und Rücksprung:** Der Rücksprung stellt auch Auftrags-, Kauf- und Lagerstand wieder her. Ein endgültiger Tod beendet offene Aufträge nach den Produktregeln.

## 4. Handels- und Verfügbarkeitskonzept (Kurzfassung)

Details stehen in [04](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md).

**Leitlinie:**
- Jede Erweiterung ist ein Angebot im bestehenden Angebotsbuch, mit Engine-Preis aus `priceOf` und Engine-Buchung.
- Angebote haben eine **stabile Identität**: Ort oder Händler, Periode, Kampagne.
- Das Spielerprofil beeinflusst Anzeige und Auswahl, nie den physischen Bestand.

| Baustein | Empfehlung (übernommen) | Korrigierte Teilmenge* |
|---|---|---|
| Ortsstufen (U6) | Dorf: Grundversorgung, einzelne Traditionen, seltene Fundstücke. **Alle Standard-Grundarten ab Kleinstadt.** Größere Städte zusätzlich breiter und hochwertiger; ihr Grundsortiment bleibt. Sichtbare Standardläden und eine Warenübersicht in Atlas und HUD. | erster Kauf L7 statt L8; LE am F-Ende 1,61 statt 1,42 (Sofortkäufer) |
| Regionale Spezialware (U7) | Spezialware und seltenere Spitzenware **an Orte gebunden** (Regionalbörse je Reich nach Atlasprofil). Keine Heimatregion je Klasse. | Zielsparer: LE am E-Ende 4,25 |
| Auftragsanfertigung (U9) | Vor allem größere Städte. Wahl von Grundart, Qualität und gegebenenfalls Effekt. Nachvollziehbare Zeit (0,5–2 Tage als Kandidat), Materialanrechnung, Anzahlung nur soweit nötig, einfache Kasse, sichere Restzahlung (§3.5). Eigenes Handwerk ist getrennt. | stärkster Kaufweg: 73 % des E-Einkommens in Ausrüstung, LE am E-Ende 4,15 |
| Reisehändler (U11) | Deterministisch, wenige nachvollziehbare Routen und Halte. Die echte Weltlage hat Vorrang. Der Takt ist ein Kandidat. | LE am E-Ende 2,87 gegen 2,61 ohne |
| Auktionen (U10, optional, getrennt) | Wochenauktionen geeigneter Hauptstädte, versetzte Termine, transparenter Katalog, feste simulierte Obergrenzen, keine NPC-Börse. Nicht jeder F-Spieler muss eine erleben. Takt und Reiseaufwand werden gemeinsam bewertet. | Siegquote 62 %, LE am E-Ende 2,91 |
| Rangschloss (U8) | Das Grundsortiment hat den eigenen Rang. Der nächste Rang kommt gelegentlich und begründet über Meister, Reisehändler oder Auktion. **Zugangsregel, getrennt vom Bestand.** Anlegen ist frei, auch für höherrangige Beute und Geschenke. | – |
| Effektpreise (U3, U12) | Aufschläge nach Stärke, Platzgruppe und Rang; situative Wirkung, Seltenheit und Kaufkraft fließen ein. Noch keine Zahlen. Kombinationen werden erst nach Engine- und Tactical-Prüfung gestrichen oder korrigiert. | – |
| Rangrahmen (U4, U5) | Ein konsistenter Rahmen für Lohn, XP, Beute, Ausrüstung und Kaufkraft, nicht ein Multiplikator für alles. Hochwertige Rüstung und Schilde eher auch als Investition, Waffen nicht pauschal verbilligen. D-Tabelle vor D-Freigabe. | – |
| Unikate | nie Regalware; ihre Quelle ist die Herkunft | – |
| Verworfen | Pfandleihe, Kredit, Bank, Tausch (ENT-23); Effekt-Neuwurf als Glücksspiel (ENT-22) | – |
| Später | Schwarzmarkt (D+, Fraktionen), Sammleraufträge, Stammkunden | – |

\* Korrigierter Prototyp, vorläufige Kampfbänder, 3 Klassen × 20 Seeds, Median ([Gegenproben](daten/checks/CHECKS.md)). Die Werte sind Anhaltspunkte zur Richtung, keine Zielwerte. Unterschiede unter ~10 % sind nicht belastbar.

## 5. Etappen

| Etappe | Inhalt | Ergebnis / Abnahme | Abhängig von |
|---|---|---|---|
| **W0 · Entscheidungen** | U1–U13 übernommen (18.12.2026). Ein persönlicher Langtest ist willkommen, aber kein Blocker (U2). | erledigt | – |
| **W1 · Laborfundament** | Umzug nach `avereth-engine/tools/sim/econ` (U13).<br>Gemeinsamer Runner, gepaarte Seeds und Intervalle mit Tactical Lab und Reiselabor (D9).<br>Content-Varianten im Speicher; Adapter-Test.<br>Loadout-Ausgabe (§3.2). Reise aus der Reisesimulation (§3.4). | Kleiner Werkzeugtest aus den Gegenproben G1–G7: Begegnungsweise, Abdeckung, Rücksprung ohne Buchung, Gold ≥ 0, Auftragsbuchung, Markt-Identität, Gruppenteilung.<br>Gleiche Seeds ergeben identische Ergebnisse.<br>Keine langen Simulationen in der Release-Suite. | W0; Runner mit Tactical E1 abstimmen, ohne Blockade |
| **W2 · Rangrahmen und Preiskonsistenz** | Kandidaten für einen gemeinsamen Rangrahmen und die D-Tabelle (PROG-13); Gold je LE der Plätze (U4, U5) | Entscheidungsvorlage je Kandidat; keine Inversion; keine Produktänderung | W1 |
| **W3 · Ortsstufen und Sichtbarkeit** | Produktauftrag: Sortimentstabelle je Ortsstufe, alle Standard-Grundarten ab Kleinstadt, Fundstücke, Tradition, Warenübersicht, Rangschloss als Zugangsregel | Offline-Tests: stabiler Bestand je Ort und Periode, gekauft bleibt gekauft, Zugang getrennt vom Bestand; persönlicher Kurztest: Spieler findet und kauft Rüstung | W0 (U6, U8) |
| **W4 · Auftragsanfertigung** | Produktauftrag nach §3.5: Zustände (ENT-181), Anzahlung (HANDEL-15), Fertigstellung, Abholung mit Restzahlung, Materialanrechnung, Effektwahl | Zustandstests inklusive Tod, Rücksprung und fehlendem Restgold; keine Doppelbuchung; kein Negativsaldo | W3, U9 |
| **W5 · Effektpreise** | Stärkeklassen, Faktortabelle Rang × Platzgruppe × Stärke; Prüfung der Kombinationen (U12) | Preise aus `priceOf`; E5 mit Tactical-Bedingungsanteilen | W2, U3; Tactical E3 für endgültige Werte |
| **W6 · Regionalware und Reisehändler** | Spezialware je Ort aus dem Atlas, wenige Routen (ENT-183), Markttage (ENT-64/279) | deterministische Sortiments- und Fahrplanfunktion je Ort und Händler | W3, U7, U11 |
| **W7 · Auktionen (optional)** | Katalog, Gebotsablauf, feste Obergrenzen, Protokoll | Reproduzierbarkeit je Seed; kein Modellaufruf | W6, U10 |
| **W8 · Gemeinsame F/E-Kalibrierung** | Import der Tactical-Baseline; Reise, Klassen und Quest über §3.4; gemeinsame Zielwerte für Tempo, Gold, Kampfkraft und Tod; danach D/C | gemeinsamer Bericht Kampf × Wirtschaft × Progression | W1–W5; Tactical E2 (Baseline), E3 (Ausrüstung, Effekte) |

**Reihenfolge-Begründung:**
- **W1 zuerst:** Das Fundament mit den korrigierten Pflichten verhindert, dass spätere Aussagen wieder auf falscher Buchung beruhen.
- **Ohne Kampfdaten:** W2 und W3 brauchen keine Kampfdaten und adressieren die konkretesten Befunde: Sortimentslücke, Sichtbarkeit, D-Inversion.
- **W4 früh:** Auftragsanfertigung ist der wirksamste neue Kaufweg.
- **W5 mit Messungen:** Effektpreise ergeben endgültig erst mit gemessenen Auslöseraten Sinn.
- **W6–W7 zuletzt:** Regionen, Reisehändler und Auktionen bringen Vielfalt und Reiseanreiz und bauen auf W3 auf.

## 6. Kennzahlen

Zielkorridore sind **offen** (U1, U2). Diese Kennzahlen misst das Labor je Rang, Klasse, Strategie und Gefährtenzahl:

| Bereich | Kennzahl |
|---|---|
| Tempo | Eingaben und Realstunden je Rang; Eingaben bis Level; verlorene Eingaben durch Rücksprung |
| Gold | Einnahmen und Ausgaben je 100 Eingaben nach Kategorie; Gold am Rangende; Nettoüberschuss; kleinstes Gold |
| Kaufkraft | Eingaben und Level bis leistbar je Ware; Anteil am Rangeinkommen |
| Ausrüstung | Ausrüstungsanteil der Ausgaben; LE am Rangende; erster Kauf bei Level; Käufe je Rang |
| Fairness | LE-Spanne zwischen Klassen; Gold- und LE-Spanne zwischen Strategien; Solo gegen 1 und 2 Gefährten |
| Handelswege | Mehrgewinn einer Reise; Auftragsnutzung und Wartezeit auf Restgold; Auktions-Siegquote; Reise- und Warteeingaben |
| Risiko | Tode, Rücksprünge, lebende Rückzüge je 100 Eingaben; Anteil endgültiger Tode (Politik `end`); Tränke |
| Datenlage | Abdeckungsanteil gemessener Begegnungen; synthetische Felder |
| Robustheit | Spanne jeder Kennzahl über die Kampfbänder (leicht, mittel, schwer) |

## 7. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Kampfannahmen verschieben alles (Gold am E-Ende ×7 über die Bänder) | Sensitivität in jedem Bericht; endgültige Werte erst mit Tactical-Daten (W8) |
| Teilimporte täuschen Messung vor | Begegnungsweiser Rückfall, Abdeckung und synthetische Felder in jedem Ergebnis (§3.1) |
| Tod verfälscht Progression | Rücksprung ohne Buchung; endgültiger Tod getrennt ausgewiesen |
| Familientabelle wird zur zweiten Questengine | Nur Zusammenfassung der Engine-Familien, Lohn aus `contractReward`; Ersatz durch eine Questsimulation (§3.4) |
| Zu wenige menschliche Daten nach G1 und für Käufe | persönliche Tests willkommen, kein Blocker; KI-Läufe nur für Mechanik; User31 nur als separate Referenz |
| LE-Proxy über- oder unterschätzt Ausrüstung und Effekte | `gear_value` und Bedingungsanteile aus dem Tactical Lab; keine Streichung auf Modellbasis (U12) |
| Kaufkraft wird zum Balancehebel gegen Nicht-Käufer | Kauf bleibt freiwillig; Überschuss akzeptabel (U1) |
| Kalendermechaniken passen nicht zum Tempo | Kandidatentakte; gemeinsame Bewertung mit Reise (U9–U11) |
| Doppelte Werkzeuge | ein Ort `tools/sim`, gemeinsamer Runner, getrennte Fachmodelle (U13) |
| Kämpfe einer Aktivität ohne HP-Fortschreibung | Folgebegegnungen und Regeneration aus Tactical- und Reiseschnittstelle |
| Neue Handelsformen öffnen Erzählerpflichten | Die Engine erzeugt Sortiment, Preis, Stand und Gebote; der Erzähler beschreibt nur |
| Auktion wird zur verdeckten NPC-Börse | feste Obergrenzen je Los, keine NPC-Konten (U10) |

## 8. Nutzerentscheidungen

Alle Richtungen sind wie im [GPT-Gegenreview](README.md#designentscheidungen-u1u13-für-den-folgeauftrag) empfohlen **übernommen** (18.12.2026). Zahlen bleiben Kandidaten bis W8.

| Nr. | Thema | Übernommene Richtung | Umsetzung |
|---|---|---|---|
| **U1** | Goldüberschuss | b: freiwillige attraktive Ausrüstung, Lernquellen, Anfertigungen und Reiseziele. Ein Überschuss ohne Käufe ist akzeptabel. Keine Zwangssenken, keine Vermögensskalierung, kein Verschleiß. | §1, §4 |
| **U2** | Tempo | c: F zügig, E beobachten, D/C später besonders interessant. Ist-Daten und gemeinsame Simulation vor endgültigen Zielwerten. Ein persönlicher Langtest ist kein Blocker. | W0, W8 |
| **U3** | Effektaufschläge | b: angemessene Aufschläge nach Stärke, Platzgruppe und Rang; situative Wirkung, Seltenheit und Kaufkraft berücksichtigen. Noch keine Zahlen. | W5 |
| **U4** | Gold je LE der Plätze | in W2/W8: Tendenz, hochwertige Rüstung und Schilde ebenfalls als Investition zu bepreisen; Waffen nicht pauschal verbilligen. Erst echte Kampfdaten. | W2, W8 |
| **U5** | Rangrahmen | b: konsistenter gemeinsamer Rangrahmen; nicht derselbe Multiplikator für jede Reihe. D-Tabelle vor D-Freigabe, B–S nur erweiterbar. | W2 |
| **U6** | Ortsstufen | b: Dörfer Grundversorgung und Traditionen; alle Standard-Grundarten ab Kleinstadt; größere Städte zusätzlich breiter und hochwertiger, **ohne ihr Grundsortiment zu entfernen**. Sichtbare Standardläden, Warenübersicht in Atlas und HUD, seltene Fundstücke auch in Dörfern. | W3 |
| **U7** | Regionale Spezialware | b: echte regionale Spezialisierung und seltenere Spitzenware, an Orte gebunden. Keine Pflicht-Heimatregion je Klasse. | W6 |
| **U8** | Rangschloss | c: Grundsortiment eigener Rang; gelegentlich begründet der nächste Rang über Meister, Reisehändler, Auktion. Anlegen frei. Zugangsregel getrennt vom Bestand; kein Weltmarkt nach PC-Rang. | W3 |
| **U9** | Auftragsanfertigung | b: vor allem größere Städte; Grundart, Qualität, gegebenenfalls Effekt; nachvollziehbare Zeit; Materialanrechnung; Anzahlung nur soweit nötig; einfache Kasse; sichere Restzahlung. 0,5–2 Tage sind Kandidaten. Eigenes Handwerk getrennt. | W4, §3.5 |
| **U10** | Auktionen | b, optional und getrennt: Wochenauktionen je geeigneter Hauptstadt, versetzte Termine, transparenter Katalog, feste simulierte Obergrenzen; keine NPC-Börse. Nicht jeder F-Spieler muss eine erleben. Keine künstliche Verkürzung als Pflicht. | W7 |
| **U11** | Reisehändler | b: deterministisch, wenige nachvollziehbare Routen und Halte; echte Weltlage hat Vorrang; Takt als Kandidat. | W6 |
| **U12** | Fragliche Effektkombinationen | nicht vorschnell streichen: erst Engine- und Tactical-Prüfung; nachweislich nutzlose Kombinationen entfernen oder sinnvoll korrigieren, künftige Builds nicht ausschließen. | W5 |
| **U13** | Ort des Labors | b: `avereth-engine/tools/sim/econ` neben Tactical und Reise; gemeinsame Runner-, Seed-, Szenario- und Ergebnisinfrastruktur, getrennte Fachmodelle; eigener kleiner Werkzeugtest. | W1 |

## 9. Status

| Teil | Status |
|---|---|
| Bestandsanalyse Wirtschaft, Handel, Preise, Ausrüstung, Progression | vollständig geprüft |
| Aufnahmen (246 Kampagnen, 137 lang) | ausgewertet für die verfügbaren Bestände. User31 (.289, L16/E) ist als separate historische Referenz ergänzt. Menschliche Daten nach G1 fehlen. |
| GPT-Gegenreview WIRT-GPT-01 bis 08 | alle übernommen; [Stellungnahme](06_STELLUNGNAHME_GPT_REVIEW.md) |
| Simulationsprototyp | korrigiert (`3bb2f4cf`): Begegnungen, Tod und Rücksprung, Buchung, Familien, Markt-Identität, Gruppen. Gegenproben G1–G7 grün. Die E1–E7-Matrix in `daten/sim` ist der Stand vor der Korrektur. |
| Handelskonzept | Richtung übernommen (U1–U13); nicht im Produkt |
| Kampfschnittstelle | Format begegnungsweise umgesetzt und mit Prüfimporten geprüft; keine echten Tactical-Daten |
| D–S | Rangkurve aus fortgeschriebenen Formeln; kein Inhalt |
| Nächster Schritt | W1 als eigener Auftrag; keine Produktimplementierung, Balanceänderung oder Integration aus diesem Plan |
