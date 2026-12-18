# Avereth · Tactical Simulation & Balance Lab

**18.12.2026 · Forschungsbericht und Fachplan auf A0 .311 `5beeb9e7` · zur GPT-Gegenprüfung und Nutzerentscheidung**

[Fachplan](05_FACHPLAN.md) · [Nutzerentscheidungen D1–D9](05_FACHPLAN.md#7-nutzerentscheidungen) · [Auftrag und Diskussion](00_DISKUSSION_USER_GPT.md) · [Prototypen auf `experiment/tactical-simulation-lab` `c1cfa4ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c1cfa4ab54f4e8fd5f6565bb910928916cdfeab0/avereth-engine/tools/sim/lab)

**Nicht enthalten:**
- keine Produktänderung, keine Balanceanpassung, kein Merge;
- keine Release-Suite, keine ST-Smokes, keine historischen Batch-Abnahmen;
- keine kostenpflichtigen Modellaufrufe.

Geprüft wurde nur gezielt offline mit Forschungsprototypen.

## Kurzfazit

1. **Die Engine trägt das Labor, eine zweite Kampfengine ist unnötig.**
   - Simulator V2 (.277) läuft unverändert auf .311.
   - Der Kernpfad (`runCombat`) schafft rund 900–1.000 Kämpfe/s je Kern und etwa 2.400/s auf 4 Kernen. Eine Million Kämpfe mit einer Heuristik dauert damit rund 7 Minuten.
   - Der echte Spielzugpfad schafft etwa 100 Kämpfe/s je Kern und dient Dungeons und Kontrollstichproben.
2. **Intelligente Spieler entstehen aus „Heuristik schlägt vor, Engine prüft“.**
   - Eine schnelle Heuristik mit Tempoprüfung, dazu eine Einschritt-Gegenprobe in der Engine.
   - An kritischen Entscheidungen ein **Portfolio-Rollout** mit neuen Würfeln.
   - In zehn Testszenarien erreicht diese Hybridform so viele Siege wie die beste einfache Policy, mit **4 statt 59 Toden**.
   - Die perfekte Information als Obergrenze liegt nur wenig darüber.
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
     2. Vorläufige Messung normaler Begegnungen; parallel die erste Signatur im Labor.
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
| [05 · Fachplan](05_FACHPLAN.md) | Zielarchitektur S0–S6, Etappen E0–E6 mit Abnahmen, Kennzahlen, Risiken, Nutzerentscheidungen D1–D9 |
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
| Entscheidungsverfahren (T1/T2), Gegnerverhalten (T3) | teilweise geprüft: kleine Stichproben, Kernpfad, Overlay mit Rundenverzug |
| Wiederverwendung für Gegnererweiterungen | teilweise geprüft: Code gelesen, nicht gebaut |
| Dungeon-, Abenteurertag- und Progressionsebene, Gegenfaktik historischer Zustände | bewusst zurückgestellt (Etappen E1–E3) |
| Informationsstufen L0/L1 in der Vorausschau, Destillation, ISMCTS | offen |
