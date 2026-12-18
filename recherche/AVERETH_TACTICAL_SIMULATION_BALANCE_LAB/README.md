# Avereth · Tactical Simulation & Balance Lab

**18.12.2026 · Forschungsbericht und Fachplan auf A0 .311 `5beeb9e7` · Fachplan nach GPT-Gegenreview korrigiert, D1–D9 beschlossen**

[Fachplan](05_FACHPLAN.md) · [Stellungnahme zum GPT-Review](06_STELLUNGNAHME_GPT_REVIEW.md) · [Beschlossene Entscheidungen D1–D9](05_FACHPLAN.md#8-beschlossene-entscheidungen-d1d9) · [Auftrag und Diskussion](00_DISKUSSION_USER_GPT.md) · [Prototypen auf `experiment/tactical-simulation-lab` `c1cfa4ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab)

**Nicht enthalten:**
- keine Produktänderung, keine Balanceanpassung, kein Merge;
- keine Release-Suite, keine ST-Smokes, keine historischen Batch-Abnahmen;
- keine kostenpflichtigen Modellaufrufe.

Geprüft wurde nur gezielt offline mit Forschungsprototypen.

## Kurzfazit

1. **Die Engine trägt das Labor, eine zweite Kampfengine ist unnötig.**
   - Simulator V2 (.277) läuft unverändert auf .311.
   - Der Kernpfad (`runCombat`) schafft mit einer einfachen Vorschau-Policy rund 900–1.000 Kämpfe/s je Kern und etwa 2.400/s auf 4 Kernen. Mit der klügeren Heuristik kplus sind es geschätzt etwa 1.500/s, eine Million Kämpfe also in rund 10–15 Minuten. Das ist ein Richtwert, keine Abnahme (korrigiert nach [TSL-GPT-06](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-06--durchsatz-als-richtwert--übernommen)).
   - Der echte Spielzugpfad schafft etwa 100 Kämpfe/s je Kern und dient Dungeons und Kontrollstichproben.
2. **Intelligente Spieler entstehen aus „Heuristik schlägt vor, Engine prüft“.**
   - Eine schnelle Heuristik mit Tempoprüfung, dazu eine Einschritt-Gegenprobe in der Engine.
   - An kritischen Entscheidungen ein **Portfolio-Rollout** mit neuen Würfeln.
   - In acht gewinnbaren Testszenarien erreicht diese Hybridform so viele Siege wie greedy (181), mit **4 statt 59 Toden**. Gegenüber der besten schnellen Heuristik kplus (195 Siege, 45 Tode) tauscht sie 14 Siege und 41 Tode gegen 55 Fluchten. Ob das besser ist, entscheidet das Risikoprofil.
   - Die Variante mit bekannten Würfeln ist eine Referenz, **keine Obergrenze**. Sie prüft nur eine Vorauswahl von Zügen (korrigiert nach [TSL-GPT-01](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-01--l3-ist-keine-obergrenze--übernommen)).
   - Gegenprobe und Rollouts verwenden heute verdeckte Gegnerwerte, sind also Informationsstufe L2 ([TSL-GPT-02](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-02--informationsstufen--übernommen-präzisiert)).
   - Eine handgebaute Bewertungsformel (Einschritt-Utility) versagt. Die V2-K-Reihenfolge hat einen blinden Fleck: Trank und Defensive kosten die Aktion, die den Kampf gewonnen hätte.
3. **Wann fliehen?** Vor dem Kontakt.
   - Ist niemand ENGAGED, gelingt die Flucht sicher. Danach kostet jeder Fehlwurf einen Zug.
   - Späte Flucht ist die schlechteste Wahl, in der Simulation wie in den historischen Daten: Von 10 Kämpfen mit nur misslungener Flucht bei ≤ 30 % HP endeten 7 tödlich. Alle 12 Versuche mit 15–20 % Chance scheiterten.
   - Vor schnellen Rudeln ist Flucht fast immer tödlich.
4. **Gegnerverhalten ist ein größerer Balancehebel als die meisten Zahlen.**
   - Drei Skelette, die bis zum Tod kämpfen, töten den Schurken in 24 von 30 Kämpfen. Ängstliche Skelette töten ihn nie.
   - Die produktive KI kämpft ohne Erzähler bis zum Tod. Das entspricht dem echten Spiel weitgehend: erzählte Gegnerflucht kam in 3 von 664 historischen Kämpfen vor.
5. **Gegnermechanik:**
   - Normale Gegner reichen für ein vorläufiges F/E-Balancing.
   - **Elite und Boss nicht.** Sie sind heute nur Multiplikatoren. Es gibt einen Angriff je Kreatur, keine Bossfähigkeiten, und NPCs nutzen keine Gegenstände.
   - Die nötigen Bausteine existieren in Skill- und Inventarmechanik und sind wiederverwendbar.
   - Die bereits beschlossene Linie aus der [Wirtschaftsdiskussion](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md#schnittstelle-zur-gegnerentwicklung) ist berücksichtigt: Gewöhnliche Monster behalten den ressourcenfreien Standardangriff. Magische Wesen, Eliten und Bosse bekommen Zusatzoptionen. NPC-Kampfitems kommen als temporäres Kampfinventar.
   - Empfohlene Reihenfolge:
     1. Simulator und Baseline.
     2. Vorläufige Messung normaler Begegnungen. Gegnersignaturen entstehen danach als Engine-Experiment, nicht im Laborcode (korrigiert nach [TSL-GPT-04](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-04--zu-schmale-aufbauten--übernommen-präzisiert)).
     3. Gegnererweiterung.
     4. NPC-Kampf-KI auf gemeinsamem Bewertungskern.
     5. Gemeinsame F/E-Kalibrierung mit Wirtschaft, Ausrüstung und Progression.
6. **Historische Kämpfe** (689 Kämpfe, automatisch erhoben):
   - Reale Spieler greifen zu 85 % an. Tränke und Defensivskills nutzen sie fast nie.
   - Tode häufen sich in Dungeonebene-1-Slots mit L5-Gegnern gegen PC L1–3.
   - Für .309+ (Passiv-Ausrüstung) gibt es noch keine Daten.

## Lesewege

| Kapitel | Inhalt |
|---|---|
| [01 · Bestand und Durchsatz](01_BESTAND_UND_DURCHSATZ.md) | A0-Simulatoren, V2, .276; Wiederverwendung; Abweichungen und veraltete Annahmen; Messungen und Hochrechnung |
| [02 · Historische Kämpfe](02_HISTORISCHE_KAEMPFE.md) | Was die Daten für Profile, Flucht, Tränke und Gegner bedeuten; 15 Entscheidungspunkte für Gegenfaktik · [Datensatz und Methode](daten/HISTORISCHE_KAEMPFE.md) · [Werkzeug](werkzeuge/historische_kaempfe.py) |
| [03 · Entscheidungsarchitektur und Gegenproben](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md) | Verfahren im Vergleich, T1 Entscheidungsqualität, T2 Flucht, Informationsstufen, Spielerprofile |
| [04 · Gegner: Mechanik, Verhalten, Reihenfolge](04_GEGNER_MECHANIK_UND_VERHALTEN.md) | Ist-Stand Monster/Elite/Boss/NPC, T3 Gegnerverhalten, Darstellung ohne Moralzahl, Wiederverwendung, Reihenfolge |
| [05 · Fachplan](05_FACHPLAN.md) | Korrigiert nach GPT-Review: fünf Bausteine, Etappen E1–E4 mit Abnahmen, Schnittstellen zu Wirtschaft und Reise, Richtwerte, beschlossene Entscheidungen D1–D9 |
| [06 · Stellungnahme zum GPT-Review](06_STELLUNGNAHME_GPT_REVIEW.md) | TSL-GPT-01 bis 06 am Code geprüft; Regeneration, Gruppen, Attribute; Abgleich mit Wirtschaft, Reise und Klassenforschung |
| [daten/experimente/](daten/experimente/) | Zusammenfassungen T1–T3 (JSON) |

## Reproduktion

Die Prototypen liegen auf dem Experimentierbranch. Node ≥ 22, keine Abhängigkeiten.

```bash
git worktree add /tmp/tsl experiment/tactical-simulation-lab
```

```bash
cd /tmp/tsl/avereth-engine/tools/sim/lab && node exp_decisions.mjs 30 /tmp/t1.json
```

```bash
cd /tmp/tsl/avereth-engine/tools/sim/lab && node exp_behaviour.mjs 30 /tmp/t23.json
```

Laufzeit auf 4 vCPU: T1 etwa 20 min (Rollouts), T2/T3 etwa 2 min. Die historische Erhebung startet man aus dem Repository-Wurzelverzeichnis von `main` (rund 10 s):

```bash
python3 -I recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/werkzeuge/historische_kaempfe.py --stats
```

## Status

| Teil | Status |
|---|---|
| Bestandsanalyse, Durchsatz, Gegnermechanik-Ist-Stand | vollständig geprüft |
| Historische Erhebung | vollständig geprüft für die verfügbaren Bestände |
| Entscheidungsverfahren (T1/T2), Gegnerverhalten (T3) | teilweise geprüft: kleine Stichproben, Kernpfad, L2-Vorausschau, Overlay mit Rundenverzug |
| GPT-Gegenreview TSL-GPT-01 bis 06, Schnittstellen zu Wirtschaft und Reise | vollständig geprüft (statisch) bzw. teilweise geprüft (Felder übernommen, Profilnamen festgelegt, Umsetzung offen), siehe [06](06_STELLUNGNAHME_GPT_REVIEW.md) |
| Wiederverwendung für Gegnererweiterungen | teilweise geprüft: Code gelesen, nicht gebaut |
| Dungeon-, Abenteurertag- und Progressionsebene, Gegenfaktik historischer Zustände | bewusst zurückgestellt (Dungeon bei Bedarf; Abenteurertag im Wirtschaftslabor; Gegenfaktik bei Bedarf in E3) |
| L1-Vorausschau mit Annahme-Kopien, Beutebuchung im Kernpfad, Destillation | offen (E1/E3, Destillation bei Bedarf) |


---

## GPT-Gegenreview · 18.12.2026

**Prüfgegenstand:** Forschungsbericht auf `53530208`, Prototyp `c1cfa4ab`, A0 .311 `5beeb9e7`. Unabhängige statische Prüfung der Kapitel 01–05, der historischen Datensatzbeschreibung, der T1-Ergebnisdaten, der Gateway-/Policy-/Experiment-Skripte sowie einschlägiger Engine-Funktionen. Keine eigenen Simulationsläufe, keine neue historische Vollerhebung, keine Produktabnahme. Die Originalbefunde oben bleiben unverändert.

### Ergebnis und Mehrwert

**Forschung positiv bewertet; Fachplan mit gezielten Korrekturen zur Umsetzung vorbereiten. Keine weitere allgemeine Forschungsrunde.** Die echte Engine als Mechanikquelle, gemeinsames Gateway mit schnellem Kern- und vollständigem Spielzugpfad, taktische Heuristik mit gezielter Engine-Gegenprobe, selektive Rollouts, getrennte Gegnerverhaltensprofile und gemeinsame Simulationsinfrastruktur entsprechen den Nutzerzielen.

T1, acht ausgewählte gewinnbare Szenarien mit je 30 Seeds (240 Kämpfe je Policy, keine repräsentative F/E-Stichprobe):

| Policy | Siege | Tode | Fluchten |
|---|---:|---:|---:|
| Anfänger | 58 | 182 | 0 |
| K-lite (V2-artig, nicht exakt der gesamte V2) | 121 | 119 | 0 |
| Greedy | 181 | 59 | 0 |
| Kplus | 195 | 45 | 0 |
| Hybrid, ausgewogen | 181 | 4 | 55 |
| Portfolio, aggressiv | 193 | 8 | 39 |

Entscheidungsqualität und Risikoprofil beeinflussen die Balance erheblich. Die sinnvolle Reihenfolge von sicheren Kills, Mehrfachkills, Tränken, Utility und Angriffen ist ein konkreter Erkenntnisgewinn. Hybrid reduziert Tode stark, erkauft dies teilweise durch zusätzliche Fluchten. Keine Aussage über die beste Policy für alle Fälle. Die 689 historischen Begegnungen sind wertvolle Forschungsdaten, aber versions-, spieler- und selektionsabhängig; nur 7 E-Kämpfe, keine .309+-Beobachtungen.

T3 zeigt die Bedeutung des Gegnerverhaltens: Schurke L10 gegen drei Skelette L10, bis zum Tod kämpfende Skelette 6 Siege/24 Tode des PCs; Flucht-Overlay unter 60 % HP 30 Siege/0 Tode, je n=30. Das ist eine Sensitivitätsprobe (Overlay mit Rundenverzug, oft verschenkte Gegnerzüge), keine abgenommene intelligente Gegner-KI und keine Festlegung der Skelettregeln.

### Korrekturen vor der Umsetzung

| ID | Priorität | Befund / Empfehlung |
|---|---|---|
| TSL-GPT-01 | Hoch | L3 (`rollout-perfect`) hat echte zukünftige Würfel, aber beschränkte Kandidaten, Prescreening und Basispolicies. Das ist keine mathematische Obergrenze und beweist nicht, dass die vier verbleibenden Tode unvermeidbar sind. T1-Kurzfazit: Hybrid hat gleich viele Siege wie **greedy**, nicht wie die beste schnelle Heuristik (Kplus 195). E2-Abnahme an Profilziele und echte Risiko-/Ertrag-Tradeoffs binden; insbesondere vorsichtige Profile nicht dafür bestrafen, dass sie einen mit Glück gewinnbaren Kampf meiden. |
| TSL-GPT-02 | Hoch | Rollouts und auch Teile der Einschritt-Gegenprobe nutzen echte Gegnerzustände. L0/L1 darf nur zugängliche HUD-/beobachtete Informationen verwenden; L2 Bestiarwissen explizit definieren. Vorausschau mit getrenntem Würfelstrom und, soweit verborgene Werte eine Rolle spielen, geeigneten plausiblen Zustandsannahmen. Nicht als L1 bezeichnen, solange echte unbekannte Werte für Entscheidungen verwendet werden. |
| TSL-GPT-03 | Hoch | Engine-Treue vor Tempo: Kern-/Spielzug-Kreuzproben für Eröffnung, Initiative, gemischte Gegner/Gefährten, Buchung, Effekt- und Ressourcenverlauf. `runCombat` kann bereits Gegnerzüge ausführen, bevor eine PC-Aktion abgelehnt wird; der Prototyp `step/play` gibt dann keine Beobachtungen für diese Records weiter und versucht einen Ersatz auf verändertem Zustand. Die 20 illegalen Anfängerentscheidungen in T1 separat erfassen; tatsächliche Entscheidungssituation, gebuchte Aktion und Fallback unterscheiden. Nicht die gesamte Engine neu schreiben. |
| TSL-GPT-04 | Hoch | Prototyp `build/setup` verwendet Starterkits, volle Ressourcen, nur eine Gegnerart und keine echten Gefährten; T1 enthält keine .309-Gear-Passiven, und E-Level belegt noch keine Klassenevolution. In E1–E3 echte zugängliche F/E-Builds, normale/seltene Evolutionen, Ausrüstung mit Effekten, unterschiedlich gefüllte Ressourcen, gemischte Gruppen und sinnvolle Gefährtenprofile abdecken; keine vorgetäuschten Produktmechaniken. |
| TSL-GPT-05 | Mittel | T3-`xpShare` ist Anteil getöteter Gegner, nicht tatsächliche XP (der Prototyp bucht weder `endEncounterEvents` noch Beute). Für Wirtschafts-, Quest- und Progressionsschnittstellen tatsächliche Engine-XP, Gruppenanteile, Beute und Itemverbrauch aus dem Spielzugpfad bzw. nachweislich äquivalenten Buchungen verwenden; Proxy ausdrücklich kennzeichnen. |
| TSL-GPT-06 | Mittel | 2.400 Kämpfe/s auf 4 vCPU wurden mit einer einfachen Preview-Policy gemessen, nicht mit der fertig intelligenten Heuristik. 1 Mio. in rund 7–9 min ist eine bedingte Hochrechnung. Harte 2.000/s-, 10-Minuten- und 90-%-Destillations-Abnahmeziele in nachvollziehbare Richtwerte ändern; Qualität, Reproduzierbarkeit und nützliche Laufzeiten wichtiger als Optimierungsschleifen. Keine Vollenumeration, Millionenläufe oder große UI als erste Abnahmepflicht. |

Die historische Flucht- und Tranknutzung bleibt Orientierung, kein universeller Sollwert. OpenRouter-/Agent-/Batch-/persönliche Spieler, unterschiedliche Builds, Eröffnungsregeln und Begegnungsauswahl getrennt bewerten; Korrelationen nicht als Beweis optimaler Aktionen lesen. Fehlende Originale nicht erraten.

### Designentscheidungen D1–D9 für den Folgeauftrag

Nutzerauftrag nach GPT-Review: die empfohlenen Entscheidungen in den korrigierten Fachplan übernehmen und den Review zuvor kritisch prüfen. Dies ist keine Freigabe zur Produktänderung oder Veröffentlichung eines Builds.

| ID | Übernommene Richtung |
|---|---|
| D1 | Simulatorfundament und aktuelle Baseline zuerst; normale Gegner früh messen; Gegnersignaturen, NPC-Kampfitems und NPC-KI danach; endgültige F/E-Kalibrierung erst gemeinsam mit Wirtschaft, Ausrüstung und Progression. |
| D2 | Labor dauerhaft unter `avereth-engine/tools/sim` als Entwicklerwerkzeug; eigener kurzer, gezielter Werkzeugtest, keine teuren Simulationen in der Release-Suite. |
| D3 | Risikogewichte vorläufig, später anhand beobachteter Entscheidungen und gewünschtem Profil differenzieren. Keine universelle Optimalpolicy. |
| D4 | L0 Anfänger, L1 normale Profile, L2 erfahren mit begrenztem Wissen, L3 nur gesonderte Referenz; TSL-GPT-01/02 beachten. |
| D5 | Zielwerte erst nach Baseline; rascher F-Fortschritt bedeutet nicht risikofreie Kämpfe. |
| D6 | Additive Verhaltensschnittstelle grundsätzlich befürwortet; zunächst experimentell, später eigener Produktauftrag und Gegenreview. Keine Änderung der produktiven KI in der Simulatorvorbereitung. |
| D7 | Ereignisgebundene Rückzugsanlässe und getrennte Aggressions-/Selbsterhaltungsprofile im Labor untersuchen, ohne pauschale Moralzahl. Rücksichtslose Monster/Rudel bleiben möglich. Produktentscheidung nach Ergebnissen. |
| D8 | Bestehende Fluchtregel zunächst unverändert; Zeitpunkt und Risiko einschließlich Vermeidung vor Kontakt messen. |
| D9 | Gemeinsame Seed-/Runner-/Varianten-/Intervall-/Ergebnisinfrastruktur mit Wirtschafts- und Reiseprojekten; fachliche Mechanik nicht duplizieren, keine gegenseitige Blockade paralleler Forschung. |

### Ergänzungen aus jüngster Nutzer-GPT-Diskussion

- **Regeneration:** kein isoliertes HP-Vollauffüllen je Kampf als Kampagnenmodell. Folgebegegnungen, Rast, Dungeonausstieg, Reisezeit und Ressourcen gemeinsam betrachten; Schnittstelle zur Reisesimulation. Keine neuen Hunger-/Durst-/Müdigkeitssysteme voraussetzen.
- **Gruppengrößen:** Solospiel und 1–2 Gefährten als primäre Kalibrierung gemäß persönlicher Spielweise; größere Gruppen und Gegnergruppen zulassen und gezielt stichprobenartig auf Aktionsökonomie, Flucht, Ressourcen und geteilte XP untersuchen. Noch kein neues hartes Größenlimit.
- **Attribute:** STR, VIT, AGI, INT, PER, WIL nach tatsächlichen Engine-Funktionen, Klassen, Spielweisen und Grenznutzen untersuchen. STR/PER wirken dem Nutzer (häufig Magier) möglicherweise schwächer; Hypothese, kein Befund. Keine zwangsläufig gleiche Gewichtung aller Attribute je Klasse. Mit Klassen-/Skillforschung abstimmen, keine doppelte Forschung.
- **Questschwierigkeit:** Begegnungskomposition, erforderliche Ressourcen, Reise-/Rückzugsrisiko und tatsächliche Belohnung als Kennzahlen an Quest-/Wirtschaftssimulation übergeben; keine neuen Questwerte in diesem Auftrag.
- **Fortschritt:** F relativ schnell durchlaufen, E zunächst anhand Ist-Daten bewerten; D/C sollen später besonders interessante Spielphasen sein. Architektur für weitere Ränge offen, vorerst keine B+-/Domain-Simulation als Pflicht.
- **Gegner/Ausbau:** Gewöhnliche Monster ohne MP/STA, zusätzliche Optionen bei magischen Wesen/Eliten/Bossen; temporäre NPC-Kampfitems gemäß [Wirtschaftsdiskussion](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md#schnittstelle-zur-gegnerentwicklung). Für kommende Status- und Skillmechaniken erweiterbar, nicht im Simulator als zweite Mechanik implementieren.

**Gesamturteil:** hoher neuer Erkenntnisgewinn und langfristiger Nutzen; Architektur geeignet, experimentelle Belege noch klein und bewusst nicht als finale Balanceaussagen zu lesen. Empfehlung: kurze fachliche Gegenprüfung und Fachplanabschluss, danach gezielte Umsetzung des Simulationswerkzeugs; keine zweite umfangreiche Forschung, kein Produktmerge durch diesen Review.
