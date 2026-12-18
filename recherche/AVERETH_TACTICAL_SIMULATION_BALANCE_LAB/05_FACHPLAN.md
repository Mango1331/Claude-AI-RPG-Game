# 05 · Fachplan: Tactical Simulation & Balance Lab

18.12.2026 · Grundlage A0 .311 `5beeb9e7`. Der Plan stützt sich auf [01](01_BESTAND_UND_DURCHSATZ.md) bis [04](04_GEGNER_MECHANIK_UND_VERHALTEN.md) und auf die Prototypen auf `experiment/tactical-simulation-lab`. **Vorlage für GPT-Gegenreview und Nutzerentscheidung. Keine Freigabe.**

## 1. Ziel und Abgrenzung

**Ziel:** ein Labor, das mit der echten Engine reproduzierbar misst. Gemessen werden:
- wie Spielerprofile mit unterschiedlichen Klassen, Leveln, Skills, Ausrüstung und Entscheidungsqualität gegen die heutigen Gegner abschneiden;
- in Einzelkampf, Dungeon und später Abenteurertag;
- in Stichproben von Tausenden bis Millionen Kämpfen.

**Nicht Teil dieses Plans:**
- Änderungen an Werten, NPC-KI, Fluchtregel oder Kanon;
- eine zweite Kampfengine;
- LLM-Aufrufe im Simulationspfad;
- Rohlogs jedes Wurfs auf `main`.

Gegnererweiterungen und NPC-Kampf-KI sind eigene, später zu beauftragende Produktarbeiten. Der Plan legt nur die Reihenfolge und die Schnittstellen fest.

**Parallele Forschung:** [Wirtschaftssimulation](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md) und [Reisesimulation](../AVERETH_REISESIMULATION/00_DISKUSSION_USER_GPT.md) laufen getrennt. Nach Nutzerentscheidung gibt es **keine endgültige F/E-Kalibrierung vor gemeinsamer Betrachtung von Kampf, Wirtschaft, Ausrüstung und Progression**. Dieses Labor liefert dafür die Kampfseite und bietet seine Experimentinfrastruktur (S4, S6) zur gemeinsamen Nutzung an ([§2 S5](#s5--kampagnenschichten)).

## 2. Zielarchitektur

```
S6  Balance Lab        CLI → statischer HTML-Bericht → (später) lokale Oberfläche
S5  Kampagnenschichten Dungeon/Expedition (V2) · Abenteurertag · Progression/Wirtschaft (.276-Modell)
S4  Experimente        Szenario-Spezifikation · gepaarte Seeds · Schichtung · Worker · Intervalle · Spuren
S3  Gegnerverhalten    Baseline = produktive KI │ Overlays (nur Labor) │ später Hook / NPC-KI
S2  Policies           Heuristik · Gegenprobe · Portfolio-Rollout · Hybrid · Profile (Risiko, Information, Fehler)
S1  Gateway            build · candidates · step · view · fork · outcome · metrics   (zwei Backends)
S0  Engine             unverändert: runCombat / playerTurn / damagePreview / itemAction / NPC-KI / Content
```

### S1 · Gateway mit zwei Backends

| Backend | Pfad | Einsatz | Abweichung, die belegt werden muss |
|---|---|---|---|
| **Kern** | `initEncounter` → `runCombat` | Einzelkämpfe in Masse, Vorausschau-Verzweigungen | Ohne `combatTurn`-Eröffnung, `persistCombat` und `endEncounterEvents`. Der Gateway bucht Tränke selbst. |
| **Spielzug** | `playerTurn` (wie V2) | Dungeon, Abenteurertag, Kontrollstichproben jeder Kernmessung | Keine; das ist der echte Spielpfad ohne Erzähler |

Gemeinsame Schnittstelle (im Prototyp für den Kern gebaut, `gateway.mjs`):
- `build(spec, seed)`
- `candidates(ctx)`, Legalität entscheidet die Engine
- `step(ctx, act, overlay)` bis zum nächsten eigenen Zug
- `view(ctx, stufe)`
- `fork(ctx, seed)` mit neuem Würfelstrom
- `outcome`, `metrics`

**Engine-Treue (Pflicht):**
1. Policies rechnen keinen Schaden selbst aus. Sie nutzen nur `damagePreview`, gesehene Treffer und Engine-Verzweigungen.
2. **Kreuzprobe Kern gegen Spielzug.** Je Szenarioklasse laufen gleiche Seeds und Policy auf beiden Backends. Ergebnisse müssen innerhalb der Intervalle übereinstimmen. Abweichungen sind zu benennen: Eröffnung, Beitritte.
3. **Verzweigungsprobe.** `fork` ohne Seed und gleiche Aktion müssen dasselbe Ergebnis wie das Original liefern. `fork` mit Seed darf keinen echten Würfelzähler verbrauchen.
4. Jede Beschleunigung braucht einen **Differenztest** gegen die volle Kopie: billigere Kopien, Zustandsauszug, Caching.
5. Ergebnisse tragen Engine-Version, Quell- und Content-Hash. Ergebnisse unterschiedlicher Hashes werden nie als gleiches Experiment verglichen (wie die 10B-README).

### S2 · Policies

| Baustein | Inhalt | Prototyp |
|---|---|---|
| Klassenheuristik | Tempo-Regeln je Klasse aus Daten: beendender Schlag, Trank nur bei Überlebenswirkung, Fläche bei Mehrfachkill, Bedrohungsziel. Ersetzt die V2-Klassenstrategien. | `kplus` |
| Gegenprobe | Einschritt-Verzweigung (2 Proben) für Defensive, Trank, Positionswechsel | `oneStepScore` |
| Portfolio-Rollout | k Kandidaten × n Proben, Basispolicies {Heuristik, greedy}, Risikoprofil-Bewertung | `rollout({portfolio})` |
| Hybrid | Heuristik, Eskalation nur an kritischen Entscheidungen | `hybrid` |
| Vorab-Einschätzung | „Kampf annehmen, meiden, umkehren?“ vor dem Kontakt. Dieselbe Rollout-Bewertung auf dem Startzustand. | im Rollout enthalten, als eigener Aufruf noch offen |
| Profile | Risiko (aggressiv, ausgewogen, vorsichtig), Information (L0–L3), Fehlermodell (Zufallsanteil, später Softmax über Bewertungen) | Risiko und L1/L2/L3 gebaut |
| Destillation | Rollout-Entscheidungen aus Stichproben als Tabellen oder Regeln in die Heuristik zurückführen | offen (Etappe 5) |

### S3 · Gegnerverhalten

- **Baseline** heißt immer: produktive NPC-KI ohne Overlay.
- **Sensitivitätsband „Erzählerflucht“:** Overlay mit der historisch beobachteten Häufigkeit erzählter Flucht und Kapitulation je Gegnerart und Lage. Es wird getrennt ausgewiesen, nie als Baseline.
- **Experiment-Profile** sind benannte Overlay-Sätze nach [04 §4](04_GEGNER_MECHANIK_UND_VERHALTEN.md#4-gegnerintelligenz-darstellen-ohne-moralzahl). Ergebnisse tragen den Profilnamen.
- **Verhaltens-Hook:** Ein additiver Einstieg in `npcDecide`, Standard = produktiv, beseitigt den Rundenverzug der Overlays. Er ist eine **kleine Produktänderung mit eigenem Auftrag**.

### S4 · Experimente

- **Szenario-Spezifikation als JSON:**
  - Klasse, Level, Skills, Stats, Ausrüstung und Passiven (.309), Tränke;
  - Gegner (Anker, Level, Typ, Variante, Anzahl, gemischt nur im Spielzug-Backend), Startband;
  - **Gegner-Kampfitems** als Profil (Rang, Beruf, Wohlstand), entsprechend dem beschlossenen temporären Kampfinventar ([04 §1](04_GEGNER_MECHANIK_UND_VERHALTEN.md#bereits-getroffene-nutzerentscheidungen)). Bis zur Umsetzung im Produkt nur im Labor messbar;
  - Policy-Profil, Gegnerprofil, Backend.
- **Content-Varianten** ohne Produktänderung: `loadContentPack(readJson)` nimmt eine Lesefunktion. Das Labor kann geladenes JSON im Speicher überschreiben, etwa Elite-Multiplikatoren, Skillwerte oder Preise. Konstanten im Code (Fluchtformel) sind so nicht variierbar; Varianten dort brauchen einen Auftrag.
- **Stichprobe:**
  - gepaarte Seeds (gemeinsame Zufallszahlen) für jeden Vergleich;
  - geschichtete Stichprobe statt Vollenumeration: zuerst grobes Raster, dann Nachverdichtung dort, wo Ergebnisse zwischen 5 % und 95 % liegen;
  - bei vielen Ausrüstungs- und Skillkombinationen Teilfaktorenpläne oder Latin-Hypercube-Stichproben.
- **Unsicherheit:**
  - Wilson-Intervalle für Anteile, Bootstrap für Mittelwerte;
  - McNemar für gepaarte Sieg/Tod-Vergleiche;
  - Abbruch, sobald sich die Intervalle trennen.
  - Faustregel bei p = 0,5: n = 400 ergibt ±5 Prozentpunkte, n = 2.500 ergibt ±2, n = 10.000 ergibt ±1.
- **Parallelität:** Worker-Threads je Szenarioblock, deterministische Seed-Zuteilung. Gemessen: 2,8-fach auf 4 vCPU.
- **Spuren:** vollständige Entscheidungsspur nur für eine Stichprobe (z. B. 1 %, jeder Tod, jede Flucht). Rohdaten bleiben lokal oder auf dem Experimentierbranch. Auf `main` gehen nur Zusammenfassungen.

### S5 · Kampagnenschichten

- **Dungeon/Expedition:** V2-Logik (Etagen, Spawns, Rast, Tränke, Begleiter, Rückzug) auf das Gateway portieren. Die V2-Strategien werden durch S2 ersetzt. Neu ist die **Umkehrentscheidung** als Policy-Frage: Weitergehen, Rast oder Rückzug, bewertet mit derselben Rollout-Logik auf Expeditionsebene.
- **Abenteurertag und Progression:** gehören fachlich zur parallelen Wirtschaftssimulation. Dieses Labor baut sie nicht doppelt. Die **Schnittstelle** sind Begegnungskennzahlen je Begegnungstyp, Klasse, Level und Spielerprofil: Sieg-, Tod- und Fluchtrate, Runden, verbrauchte Tränke, MP/STA, XP, Beute und Umkehrwahrscheinlichkeit. Hinzu kommt eine gemeinsame Seed- und Runnerinfrastruktur (S4). Das Wirtschaftsmodell aus .276 (`econ_model.py`, `econ_table.mjs`) bleibt dort die Ausgangsbasis.

### S6 · Balance Lab

1. **CLI:** `lab run <experiment.json>` erzeugt Ergebnis-JSONL und Zusammenfassung. `lab compare A B` erzeugt den gepaarten Vergleich.
2. **Statischer HTML-Bericht** aus den Zusammenfassungen: Tabellen, Intervalle, ausgewählte Spuren. Er läuft offline ohne Server.
3. **Lokale Oberfläche:** Varianten einstellen und gegenüberstellen. Erst wenn 1 und 2 sich bewährt haben.

## 3. Etappen

| Etappe | Inhalt | Ergebnis / Abnahme | Abhängig von |
|---|---|---|---|
| **E0 · Entscheidungen** | Nutzerentscheidungen D1–D9 (§7); GPT-Gegenreview dieses Plans | Freigegebener Umfang | – |
| **E1 · Fundament** | Gateway mit beiden Backends; Szenario-Spezifikation; Runner mit Workern, gepaarten Seeds und Intervallen; Spuren; V2-Port (Expedition) | Kreuzprobe Kern/Spielzug grün. Verzweigungsprobe grün. V2-Strategie-Port auf gleichen Seeds im Spielzug-Backend ergebnisgleich mit V2. ≥ 2.000 Kämpfe/s auf 4 Kernen im Kern mit Heuristik. | E0 |
| **E2 · Entscheidungsqualität** | Klassenheuristiken (kplus-Art) mit Gegenprobe; Portfolio-Rollout; Hybrid; Profile; Vorab-Einschätzung; Fehlermodell aus historischen Daten ([02](02_HISTORISCHE_KAEMPFE.md)) | **Qualitätssuite** wie T1/T2: Szenarien mit Unsicherheit, Obergrenze L3. Abnahme: Hybrid schlägt greedy in Toden ohne Siegverlust bei aggressivem Profil; keine Flucht aus Kämpfen, die die L3-Obergrenze sicher gewinnt; Policy-Kosten dokumentiert. | E1 |
| **E3 · Baseline F/E** | Messkatalog F/E (normal, Elite, Boss, Gruppen, Dungeonabschnitte) gegen die **produktive** KI, mit Sensitivitätsband Erzählerflucht. Kein Wert wird geändert. | Bericht mit Ist-Zahlen je Profil: Todes- und Fluchtraten, Dauer, Ressourcen, XP. Liste der Zellen mit 0 % bzw. 100 %. Grundlage für die Zielwerte (D5). | E2 |
| **E4 · Gegnerlabor** | Overlay-Profile, Verhaltens-Hook (separater Produktauftrag), erste Signatur ENT-238 im Labor | Gegenüberstellung Baseline gegen Profil gegen Signatur auf gleichen Seeds; Messung, ob die Signatur Spielerentscheidungen ändert | E2, Auftrag für Hook |
| **E5 · Skalierung** | Billigere Verzweigung (Begegnung plus veränderliche Zustandsteile), Destillation der Rollouts in die Heuristik, Millionenläufe | Differenztests grün. ≥ 1 Mio. Kernkämpfe in ≤ 10 min auf 4 Kernen. Destillierte Heuristik erreicht ≥ 90 % der Hybrid-Entscheidungsqualität in der Qualitätssuite. | E2 |
| **E6 · Balance Lab** | CLI-Vergleich, HTML-Bericht, Content-Varianten im Speicher | Zwei Varianten derselben Engine auf gleichen Seeds vergleichbar ohne Produktänderung | E3 |
| **danach** | Nach [04 §6](04_GEGNER_MECHANIK_UND_VERHALTEN.md#6-empfohlene-reihenfolge): vorläufige Vorschläge für normale Begegnungen ab E3; Gegnersignaturen und Zusatzoptionen für magische Wesen, Eliten und Bosse; NPC-Kampf-KI (KAMPF-25) auf dem gemeinsamen Bewertungskern mit Gegner-Kampfitems; dann **gemeinsame F/E-Kalibrierung** mit Wirtschaft, Ausrüstung und Progression; D/C | Eigene Aufträge | E3–E6, Wirtschaftsforschung |

**Größenordnung** (Beispiel, nicht beschlossen):
- Ein F/E-Raster aus 3 Klassen × 6 Levelstufen × 19 Ankern × 3 Typen × 4 Gruppengrößen × 2 Startbändern hat rund 8.200 Zellen.
- Mit 400 Seeds je Zelle sind das 3,3 Mio. Kämpfe. Mit Heuristik auf dem Kern dauert das etwa 25 min auf 4 Kernen.
- Eine Hybrid-Nachverdichtung auf 5 % der Zellen dauert etwa 2–3 h.
- Ein Spielzug-Kontrollanteil von 2 % dauert unter 10 min.

## 4. Kennzahlen

| Ebene | Kennzahlen |
|---|---|
| Kampf | Sieg/Tod/Flucht (auch gescheitert), Runden, Rest-HP, verursachter und erlittener Schaden, MP/STA, Tränke, Skill- und Utility-Nutzung, Gear-Effekt-Auslösungen, Zielwechsel, Fluchtversuche mit Chance, Kosten je Entscheidung |
| Entscheidung (Stichprobe) | Kandidaten, Wahl, Begründung (`why`), Rollout-Werte, Informationsstufe |
| Dungeon | Abschluss, Umkehr, Tod, Etagen, Rasten, Ressourcenverlauf, Ertrag |
| Abenteurertag / Progression | XP und Gold pro Stunde, Käufe, Levelzeit, Klassenvergleich (ohne voreilige Gleichmacherei) |
| Gegner | Getötet, entkommen, XP-Anteil, Profilname |

## 5. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Policy-Schwäche wird als Balancebefund gelesen (wie die V2-K-Reihenfolge) | Jede Balanceaussage mit mindestens zwei Profilen und der L3-Obergrenze; Qualitätssuite als Regression |
| Kernpfad weicht vom Spiel ab | Kreuzprobe und Spielzug-Kontrollanteil in jeder Messung |
| Risikoprofil-Gewichte bestimmen das Ergebnis | Gewichte aus historischen Entscheidungen kalibrieren und immer offenlegen; Ergebnisse je Profil ausweisen |
| Gegnerverhalten verzerrt die Baseline | Baseline nur produktiv; Overlays und Erzählerflucht getrennt |
| Engine-Änderungen brechen das Labor | Labor als Entwicklerwerkzeug neben `tools/sim` mit eigenem Schnelltest (D2) |
| Parallele Forschungsstränge bauen doppelte Simulationswerkzeuge | Gemeinsame Infrastruktur für Seeds, Runner, Intervalle und Berichte (D9). Fachmodelle bleiben getrennt: Kampf hier, Wirtschaft und Reise dort. |
| Rechenkosten der Vorausschau | Hybrid nur an kritischen Entscheidungen, Destillation, Schichtung |

## 6. Wiederverwendung (Zusammenfassung)

| Bestand | Verwendung |
|---|---|
| Engine-Funktionen (`runCombat`, `playerTurn`, `damagePreview`, `itemAction`, `endEncounterEvents`, `recoveryEvents`) | S0, unverändert |
| 10B `character()`/`setup()` | Kern-Backend `build` |
| Balance-Matrix `gear()`/`profile()` | Ausrüstung und Passiven in der Spezifikation |
| V2 `simv2lib`, Runner, Etagen | Spielzug-Backend, Expeditionsebene, Intervalle |
| V2-Strategien | Abgelöst durch S2; HUD-Sicht übernommen |
| .276 Wirtschaftsmodell | Abenteurertag (später) |
| Prototypen `gateway`, `policies`, `exp_*` | Ausgangspunkt E1/E2 (Forschungscode, neu zu schreiben mit Tests) |

## 7. Nutzerentscheidungen

| Nr. | Frage | Empfehlung |
|---|---|---|
| **D1** | Reihenfolge Simulator → Gegnererweiterung → NPC-KI → F/E-Balancing | Wie [04 §6](04_GEGNER_MECHANIK_UND_VERHALTEN.md#6-empfohlene-reihenfolge): Fundament und Baseline zuerst. Normale Begegnungen früh messen, Elite/Boss nach den Zusatzoptionen. Endgültige Kalibrierung gemeinsam mit Wirtschaft, Ausrüstung und Progression (bereits beschlossen). |
| **D2** | Wo lebt das Labor? | Im Produktrepository neben `tools/sim` als Entwicklerwerkzeug mit eigenem Schnelltest. Nicht im Release und nicht in der Release-Suite. So brechen Engine-Änderungen früh sichtbar. Alternative: wie V2 im Forschungsordner. Das ist billiger, veraltet aber still. |
| **D3** | Risikoprofil-Gewichte | Vorläufig wie im Prototyp, danach aus historischen Entscheidungen kalibrieren |
| **D4** | Informationsstufe der Standardprofile | L1 für normale Profile, L2 für „erfahren“, L3 nur als Obergrenze |
| **D5** | Zielgrößen für F/E (z. B. Todesrate je Profil und Begegnungstyp, Fluchtrate, XP/Stunde) | Erst nach der Baseline E3 festlegen. Gefährliche F-Gegner sind ausdrücklich erlaubt (Diskussion §5). |
| **D6** | Verhaltens-Hook in `npcDecide` (kleine, additive Produktänderung) | Ja, als eigener Auftrag zu E4 |
| **D7** | Lageanlässe für Gegnerflucht (ENT-22, WELT-08, Monsterdesign §7 Frage 4) | Im Labor als Profile untersuchen. Ob sie Produktregel oder nur Erzählerhinweis werden, nach E4 entscheiden. T3 zeigt, dass diese Frage die Schwierigkeit stärker verändert als die meisten Zahlen. |
| **D8** | Späte Flucht: Soll Flucht nach dem Kontakt so riskant bleiben? (ENT-372) | Erst mit Baseline E3 und Vorab-Einschätzung bewerten. Keine Änderung vor der Messung. |
| **D9** | Gemeinsame Simulationsinfrastruktur mit Wirtschafts- und Reisesimulation | Ja: Seeds, Runner, Intervalle, Spuren und Berichte gemeinsam; Fachmodelle getrennt. Kampf liefert Begegnungskennzahlen an die Wirtschaft. |

## 8. Status

| Teil | Status |
|---|---|
| Bestandsanalyse A0-Werkzeuge und V2 auf .311 | vollständig geprüft |
| Durchsatzmessung | vollständig geprüft (4 vCPU, Node 22) |
| Entscheidungsverfahren T1/T2 | teilweise geprüft (Verfahren belegt, n = 30) |
| Gegnerverhalten T3 | teilweise geprüft (Overlay mit Rundenverzug) |
| Gegnermechanik-Bewertung | vollständig geprüft (Code gelesen); NPC-Verbrauchsbuchung offen |
| Historische Kämpfe | siehe [02](02_HISTORISCHE_KAEMPFE.md) |
| Dungeon-, Abenteurertag- und Progressionsebene | bewusst zurückgestellt (E1/S5) |
| L0/L1-Vorausschau, Destillation, ISMCTS | offen |
