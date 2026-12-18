# 03 · Taktische Entscheidungsarchitektur und Gegenproben

18.12.2026 · Prototypen auf `experiment/tactical-simulation-lab` (A0 .311), Ordner `avereth-engine/tools/sim/lab/`. Alle Zahlen sind kleine Stichproben (n = 30, gepaarte Seeds 9000–9029). Sie prüfen Verfahren, **nicht** die Balance. Rohdaten: [daten/experimente/](daten/experimente/).

## 1. Prototyp in einem Satz

Eine dünne **Gateway-Schicht** (`gateway.mjs`, 162 Zeilen) führt jede Spieleraktion durch `runCombat` der echten Engine aus. Policies (`policies.mjs`) sehen nur, was das HUD zeigt (`view`). Für Vorausschau verzweigen sie den Zustand mit **neuen** Würfeln (`fork(ctx, neuerSeed)`). Es gibt keine eigene Schadensformel, keine eigene Initiative und keine eigene Fluchtregel.

| Baustein | Aufgabe |
|---|---|
| `build(spec, seed)` | Klasse, Level, Gegner, Startband, Tränke als echte Gegenstände |
| `candidates(ctx)` | Aktionsraum: Angriffe × Ziele mit und ohne Annäherung, Neben- und Hauptphase (z. B. Ausweichschritt + Angriff), Fernkampf mit Abstand, Tränke, Flucht, Bewegung. Legal ist, was die Engine annimmt. |
| `step(ctx, act, overlay)` | Eine Spielerentscheidung bis zum nächsten eigenen Zug, einschließlich aller Gegnerzüge. Bucht Tränke und merkt sich, was der Spieler gesehen hat: wer wie hart getroffen hat, eigener Flächenschaden. |
| `view(ctx)` | HUD-Sicht: HP, Pools, Bänder, Tränke, gesehene Treffer. Keine verborgenen Werte. |
| `fork(ctx, seed)` | Kopie mit **neuem** Würfelstrom. Ohne Seed entsteht absichtlich eine Referenz mit bekannten Würfeln (keine Obergrenze, [TSL-GPT-01](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-01--l3-ist-keine-obergrenze--übernommen)). Die Kopie enthält auch verdeckte Gegnerwerte, Vorausschau darüber ist L2 ([TSL-GPT-02](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-02--informationsstufen--übernommen-präzisiert)). |
| `applyOverlay` | Experimentelles Gegnerverhalten über die vorhandenen erzählten Absichten (`enc.intents`), siehe [04](04_GEGNER_MECHANIK_UND_VERHALTEN.md) |

### Untersuchte Policies

| Name | Idee | Rolle im Plan |
|---|---|---|
| `novice` | Erster Gegner, bester Einzelangriff, 15 % zufällige legale Aktion, Trank erst unter 20 % | Anfängerprofil (Fehler bleiben drin) |
| `greedy` | Fläche ab zwei Zielen, sonst der höchste Einzelschaden auf den schwächsten Gegner. Nie Trank, nie Flucht. | Einfaches, aggressives Profil |
| `klite` | Nachbau der V2-K-Strategie: Flucht wenn aussichtslos, Notfalltrank, sicherer Kill, Defensive bei Gefahr, Fläche, Bedrohung zuerst | Referenz für V2 |
| `k-v2order` | `klite` ohne Mehrfachkill-Regel, also exakt die V2-Reihenfolge | Belegt den blinden Fleck |
| `kplus` | `klite` mit **Tempoprüfung**: erst der Schlag, der den Kampf beendet; Trank nur, wenn er „fällt diese Runde“ in „steht“ verwandelt; Defensive nur nach Einschritt-Gegenprobe durch die Engine | Schnelle Basisheuristik |
| `utility` | Einschritt-Expectimax: jede Aktion in 4 Verzweigungen, Bewertung durch einen Lanchester-artigen Wettlauf (Züge bis zum Sieg gegen Züge bis zum Tod) | Negativbefund (§3) |
| `rollout-*` | Monte-Carlo-Policy-Rollout. Die 4 besten Einschritt-Kandidaten plus Flucht und Trank werden in 8 Verzweigungen bis zum Kampfende ausgespielt, Basis `kplus`. Endzustände werden nach Risikoprofil bewertet. | Vorausschau |
| `rollout-portfolio` | Wie Rollout, aber jede Aktion wird mit **zwei** Basispolicies (`kplus`, `greedy`) ausgespielt. Es zählt die bessere („parallel rollout“). | Robuste Vorausschau |
| `rollout-perfect` | Rollout auf dem **echten** Würfelstrom, aber nur über die Vorauswahl und mit Basispolicies ohne Flucht | Referenz mit bekannten Würfeln, keine Obergrenze, nie Spielerprofil |
| `hybrid` | `kplus` entscheidet. Nur an kritischen Entscheidungen fragt es den Portfolio-Rollout: erste Entscheidung, Sturz vor dem nächsten Zug möglich, unter 50 % HP. | **Empfohlene Form** |

**Risikoprofile** bewerten Endzustände:
- Sieg: 1 + 0,3 · HP-Anteil + kleiner Trankbonus.
- Tod: aggressiv −1, ausgewogen −2, vorsichtig −5.
- Flucht: 0,05 / 0,3 / 0,45, jeweils plus 0,1 · HP-Anteil.

Das ist eine Forschungsannahme. Kalibriert werden sollen die Werte später aus historischen Entscheidungen ([02](02_HISTORISCHE_KAEMPFE.md)).

## 2. Szenarien

Ein Vorlauf (greedy/klite, 20 Seeds, 8 Klassen-/Levelkombinationen × 7 Gegneraufstellungen) zeigte: **Die meisten gleichstufigen F/E-Kämpfe sind mit 0 % oder 100 % entschieden.** Elite, Boss und zwei Geister auf gleicher Stufe endeten bei allen Klassen 0 %; Magier gegen drei Wölfe ebenfalls 0 %. Für Entscheidungsqualität taugen nur Kämpfe mit Unsicherheit. Gewählt wurden acht solche Zellen und zwei aussichtslose Kämpfe (†).

Kürzel: Klasse und Level, dann Gegner und Anzahl.

| Kürzel | Kampf | Startband |
|---|---|---|
| W8 Sch2 | Krieger L8 gegen 2 Goblin-Schamanen L8 | MEDIUM |
| R8 Sch2 | Schurke L8 gegen 2 Goblin-Schamanen L8 | MEDIUM |
| M8 Sch2 | Magier L8 gegen 2 Goblin-Schamanen L8 | MEDIUM |
| W12 Sch2 | Krieger L12 gegen 2 Goblin-Schamanen L12 | MEDIUM |
| M12 Keiler-E | Magier L12 gegen Keiler-Elite L13 | SHORT |
| M5 Gob2 | Magier L5 gegen 2 Goblins L6 | MEDIUM |
| R6 Wolf4 | Schurke L6 gegen 4 Wölfe L7 | SHORT |
| W17 Sch2 (E) | Krieger L17 gegen 2 Goblin-Schamanen L17 | MEDIUM |
| R8 Bär-E † | Schurke L8 gegen Bären-Elite L9 | SHORT |
| W5 Bär-B † | Krieger L5 gegen Bären-Boss L8 | SHORT |

Jeder Spieler hat 2 Heiltränke und 1 Mana- bzw. Ausdauertrank.

## 3. Befunde

### T1 · Entscheidungsqualität

Jede Zelle zeigt **Siege/Tode/Fluchten** aus 30 gepaarten Kämpfen. Die Laufzeiten stammen aus drei parallelen Prozessen und sind daher etwas höher als Einzelmessungen.

| Policy | W8 Sch2 | R8 Sch2 | M8 Sch2 | W12 Sch2 | M12 Keiler-E | M5 Gob2 | R6 Wolf4 | W17 Sch2 (E) | R8 Bär-E † | W5 Bär-B † | ms/Entsch. |
|---|---|---|---|---|---|---|---|---|---|---|---|
| novice | 2/28/0 | 1/29/0 | 26/4/0 | 0/30/0 | 0/30/0 | 29/1/0 | 0/30/0 | 0/30/0 | 0/30/0 | 0/30/0 | 0,1–0,6 |
| greedy | 30/0/0 | 30/0/0 | **0/30/0** | 23/7/0 | 27/3/0 | 30/0/0 | 30/0/0 | 11/19/0 | 0/30/0 | 0/30/0 | 0,2–0,5 |
| klite (V2-K) | 23/7/0 | **7/23/0** | 30/0/0 | **2/28/0** | **0/30/0** | 29/1/0 | 30/0/0 | 0/30/0 | 0/13/17 | 0/28/2 | 0,2–0,7 |
| k-v2order | 15/15/0 | 7/23/0 | 30/0/0 | 0/30/0 | 0/30/0 | 25/5/0 | **0/30/0** | 0/30/0 | 0/13/17 | 0/28/2 | 0,1–0,7 |
| kplus | 30/0/0 | 30/0/0 | 30/0/0 | 19/11/0 | 22/8/0 | 30/0/0 | 30/0/0 | 4/26/0 | 0/9/21 | 0/30/0 | 0,2–1,4 |
| utility | 0/0/30 | 0/0/30 | 0/0/30 | 0/0/30 | 6/17/7 | 26/2/2 | 30/0/0 | 0/0/30 | 0/0/30 | 0/5/25 | 5–51 |
| rollout ausgewogen | 26/0/4 | 30/0/0 | 29/0/1 | 0/0/30 | 26/4/0 | 30/0/0 | 30/0/0 | 0/0/30 | 0/0/30 | 0/4/26 | 20–85 |
| rollout aggressiv | 30/0/0 | 30/0/0 | 30/0/0 | 10/2/18 | 26/4/0 | 30/0/0 | 30/0/0 | 0/0/30 | 0/0/30 | 0/4/26 | 19–89 |
| Portfolio ausgewogen | 30/0/0 | 30/0/0 | 30/0/0 | 5/0/25 | 26/4/0 | 30/0/0 | 30/0/0 | 0/0/30 | 0/0/30 | 0/4/26 | 32–99 |
| Portfolio aggressiv | 30/0/0 | 30/0/0 | 30/0/0 | 17/4/9 | 26/4/0 | 30/0/0 | 30/0/0 | 0/0/30 | 0/0/30 | 0/4/26 | 31–91 |
| **hybrid ausgewogen** | 30/0/0 | 30/0/0 | 30/0/0 | 5/0/25 | 26/4/0 | 30/0/0 | 30/0/0 | 0/0/30 | 0/0/30 | 0/4/26 | 21–107 |
| perfekte Information | 30/0/0 | 30/0/0 | 30/0/0 | 19/1/10 | 25/4/1 | 30/0/0 | 30/0/0 | 3/1/26 | 0/0/30 | 0/4/26 | 5–26 |

**Summe über die acht gewinnbaren Kämpfe (240 Kämpfe):**

| Policy | Siege | Tode | Fluchten |
|---|---|---|---|
| novice | 58 | 182 | 0 |
| greedy | 181 | 59 | 0 |
| klite (V2-K) | 121 | 119 | 0 |
| kplus | 195 | 45 | 0 |
| rollout ausgewogen | 171 | 4 | 65 |
| Portfolio ausgewogen = hybrid | 181 | 4 | 55 |
| Portfolio aggressiv | 193 | 8 | 39 |
| perfekte Information | 197 | 6 | 37 |

**In den aussichtslosen Kämpfen** endeten greedy 60 von 60 Kämpfen tödlich und kplus 39. Rollout, Portfolio und hybrid verloren je 4 von 60. Die perfekte Information verlor ebenfalls 4. ~~Diese 4 Tode waren also aus der gegebenen Lage nicht vermeidbar.~~ **Zurückgenommen ([TSL-GPT-01](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-01--l3-ist-keine-obergrenze--übernommen)):** Auch die Variante mit bekannten Würfeln prüft nur eine Vorauswahl und spielt ohne spätere Flucht weiter. Ob die 4 Tode vermeidbar waren, ist offen.

#### Was die Zahlen zeigen

1. **Die größte Kraft liegt nicht im Schaden, sondern im Tempo.** Ein Trank oder eine Defensive kostet die Hauptaktion. Zwei Beispiele aus den Spuren:
   - Der Magier trinkt bei 8 HP, obwohl sein nächster Flame Lance den Keiler (36 HP) erlegt. Der Trank heilt 30 HP, der Keiler trifft mit 42, der Magier stirbt.
   - Der Krieger blockt gegen zwei angeschlagene Schamanen, obwohl Cleave einen tötet. Er stirbt.

   Die V2-Reihenfolge (`klite`) ist deshalb in mehreren Zellen **schlechter als greedy**. `kplus` behebt das mit zwei Regeln: erst der Schlag, der den Kampf beendet; der Trank nur, wenn er die nächste gegnerische Runde überlebbar macht. Ergebnis: 45 statt 119 Tode.
2. **Regeln kennen keine Wechselwirkungen, die Engine schon.** Guard schützt kaum gegen magische Angriffe. Die Regel „Defensive in Gefahr“ wurde deshalb durch eine **Einschritt-Gegenprobe** in der Engine ersetzt: 2 Verzweigungen, Defensive gegen besten Angriff. Damit stiegen die Siege in W12 von 10 auf 19 von 30. Die Kosten betragen etwa 1 ms. Das ist das Grundmuster der Empfehlung: **Die Heuristik schlägt vor, die Engine prüft gezielt.**
3. **Die Einschrittbewertung mit handgebauter Wettlaufformel versagt.** `utility` flieht in fast jedem Mehrgegnerkampf, auch gegen Gegner, die greedy 30/30 besiegt. Ursachen:
   - Der Wettlauf unterschätzt Flächenschaden, den die HUD-Vorschau nicht zeigt.
   - Er kennt die Zugreihenfolge nicht.
   - Unbekannter Gegnerschaden erhält einen pauschalen Prior.

   Jede solche Formel braucht eine eigene Kalibrierung. Sie ist kein tragfähiges Fundament.
4. **Ein Rollout ist nur so gut wie seine Basispolicy.** Mit `klite` als Basis floh der Rollout in W12 in 30/30 Fällen. Grund: `klite` verlor diesen Kampf selbst fast immer, also sah der Rollout nur Niederlagen. Das ist das bekannte Ergebnis der Rollout-Theorie: Ein Rollout verbessert seine Basispolicy, übertrifft sie aber nicht beliebig. Abhilfe: ein **Portfolio** aus mehreren Basispolicies, je Aktion zählt die beste.
5. **Vorausschau senkt die Tode drastisch, der Preis ist Flucht.** Hybrid und Portfolio erzielen so viele Siege wie greedy (181), aber 4 statt 59 Tode. Gegenüber kplus (195 Siege, 45 Tode) tauschen sie 14 Siege und 41 Tode gegen 55 Fluchten. Die 55 Fluchten fallen fast nur in W12 und W17. Dort verliert greedy 23 % bzw. 63 % der Kämpfe. Für das ausgewogene Profil ist ein Kampf mit 23 % Todesrisiko ungefähr gleich viel wert wie eine sichere Flucht. Für das aggressive Profil ist er es nicht. **Das Risikoprofil verschiebt genau diese Grenzfälle.** Das ist erwünscht: Es macht die Spielerprofile aus der Diskussion messbar verschieden.
6. **Die Referenz mit bekannten Würfeln liegt nahe.** Sie schafft 197 Siege bei 6 Toden, Hybrid 181 bei 4. Der Rest geht vor allem auf vorsichtige Fluchten in Grenzfällen zurück. *Korrektur ([TSL-GPT-01](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-01--l3-ist-keine-obergrenze--übernommen)):* Das ist keine Obergrenze. Die Abnahme bindet sich an Profilziele, nicht an diese Referenz.
7. **Kosten.** Hybrid kostet in diesen kurzen Kämpfen 21–107 ms je Entscheidung. Es eskaliert in 50–100 % der Entscheidungen, weil fast jeder Zug kritisch ist. In längeren Kämpfen und Expeditionen sinkt der Anteil. Für Millionenläufe ist das zu teuer ([01 §4](01_BESTAND_UND_DURCHSATZ.md#4-durchsatz-gemessen)). Für kalibrierte Stichproben ist es tragbar.

### T2 · Wann sollte der Spieler fliehen?

**Die Fluchtregel der Engine** (`pcFlee`, `escapeRoll`) hat zwei Fälle:
- Ist **kein Gegner ENGAGED**, gelingt die Flucht automatisch.
- Sonst gilt ein W100-Wurf mit Chance = 50 + 5 · (eigene Init − beste Gegner-Init) − 10 · (weitere Halter), begrenzt auf 15–85.

| Halter \ Init-Differenz | −4 | −2 | 0 | +2 | +4 |
|---|---|---|---|---|---|
| 1 | 30 % | 40 % | 50 % | 60 % | 70 % |
| 2 | 20 % | 30 % | 40 % | 50 % | 60 % |
| 3 | 15 % | 20 % | 30 % | 40 % | 50 % |

Jeder Fehlversuch kostet die Hauptaktion. Alle Halter schlagen weiter zu.

**Gegenprobe:** `kplus` flieht, sobald die eigenen HP unter eine Schwelle fallen. „Start“ heißt: Flucht bei der ersten Entscheidung. Jede Zelle zeigt Siege/Tode/Fluchten aus 30 Kämpfen.

| Kampf | Start | < 75 % | < 50 % | < 30 % | < 15 % | nie |
|---|---|---|---|---|---|---|
| Krieger L5 gegen Bären-Boss L8 | 0/3/27 | 0/6/24 | 0/10/20 | 0/11/19 | 0/19/11 | 0/30/0 |
| Schurke L8 gegen Bären-Elite L9 | 0/0/30 | 0/0/30 | 0/2/28 | 0/5/25 | 0/5/25 | 0/30/0 |
| Magier L8 gegen 3 Wölfe L8 (Rudel) | 0/27/3 | 0/19/11 | 3/17/10 | 30/0/0 | 30/0/0 | 30/0/0 |
| Krieger L12 gegen 2 Schamanen (knapp) | 0/0/30 | 0/0/30 | 0/0/30 | 0/24/6 | 2/27/1 | 19/11/0 |

**Antwort auf die Leitfrage**, gültig für die heutige Regel:

1. **Fliehen lohnt fast nur vor dem Kontakt.** Solange niemand ENGAGED ist, ist die Flucht sicher. Gegen einen langsamen Einzelgegner gelingt sie auch nach dem Kontakt meist.
2. **Späte Flucht ist die schlechteste Wahl.** Im knappen Kampf führt Flucht unter 30 % HP zu 24 Toden. Weiterkämpfen führt zu 11. Der misslungene Wurf kostet genau den Zug, der gefehlt hat.
3. **Vor einem schnellen Rudel ist Flucht fast immer tödlich.** Drei Halter und unterlegene Initiative bedeuten 15–25 % Fluchtchance. Wer bei der ersten Entscheidung flieht, stirbt in 27/30 Kämpfen. Wer kämpft, gewinnt 30/30. Die Wölfe sind bereits heran, bevor der Magier zum ersten Mal handelt.
4. **Die eigentliche Fluchtentscheidung gehört vor den Kampf.** Sie fällt beim Erkunden, Umkehren oder Meiden einer Begegnung. Dafür braucht der Simulator die Expeditionsebene (V2-Rückzug) und eine **Vorab-Einschätzung** „Kampf annehmen?“. Der Rollout liefert diese Einschätzung bereits bei der ersten Entscheidung. Dort fällt in den aussichtslosen Kämpfen die Flucht in 26–30 von 30 Fällen.

Das ist eine Analyse der heutigen Regel (ENT-372: Fluchtregel unverändert), keine Empfehlung, sie zu ändern. Ob späte Flucht so riskant bleiben soll, ist eine Designfrage (D8, [05 §8](05_FACHPLAN.md#8-beschlossene-entscheidungen-d1d9): Regel zunächst unverändert, erst messen).

## 4. Verfahren im Vergleich

| Verfahren | Stärken | Schwächen für Avereth | Urteil |
|---|---|---|---|
| **Regelheuristik** (V2-K, kplus) | Schnell (< 1 ms), nachvollziehbar | Reihenfolgefehler, kennt keine Wechselwirkungen, je Klasse und Inhalt zu pflegen | **Basis** und Rollout-Basis, mit gezielten Engine-Gegenproben |
| **Utility AI** (gewichtete Bewertungskurven je Aktion) | Datengetrieben, ausdrucksstark für Profile | Gewichte müssen kalibriert werden. Ohne Simulation unter dem Strich gleiche Schwächen wie eine Wettlaufformel (T1: `utility`) | Gut für **Profile und NPCs**, wenn die Kurven auf Engine-Werten (Vorschau, Gegenprobe) sitzen statt auf Schätzformeln |
| **Behaviour Trees / GOAP** | Bewährt für Spielfiguren-Verhalten | Strukturieren Verhalten, bewerten aber keine Risiken. Keine Antwort auf „sicherer Kill unter Varianz“. | Für NPC-Darstellung denkbar, nicht als Bewertungskern |
| **Expectimax** (n Züge tief) | Exakt bei kleinem Baum | Aktionsraum 20–60, Gegnerzüge dazwischen; schon 2 Züge sind teuer. Würfel nur als Stichprobe. | Nur **ein Zug tief** als Gegenprobe |
| **Policy-Rollout / Portfolio** (Monte Carlo) | Nutzt die Engine vollständig, keine Bewertungsformel nötig, stark bei Flucht- und Trankfragen | 20–100 ms je Entscheidung; Qualität hängt an der Basis | **Kern der Vorausschau** an kritischen Entscheidungen |
| **MCTS / ISMCTS** (Information Set) | Stärker als ein flacher Rollout bei tiefen Plänen. ISMCTS behandelt verdeckte Information sauber. | Für 3–6-Runden-Kämpfe mit wenigen echten Weggabelungen kein messbarer Vorteil zu erwarten, aber Vielfaches an Rechenzeit. Lohnt sich erst bei Gruppen und Bossphasen. | **Später**, wenn Gruppen- oder Bosskämpfe mit Phasen das verlangen |
| **Gelernte Bewertung** (Regression, kleines Netz, Lookup über Zustandsmerkmale) | Mikrosekunden je Entscheidung; aus Rollouts trainierbar | Braucht Trainingsdaten und Neutraining bei jeder Regeländerung; schwer erklärbar | **Etappe 4**: Rollout-Ergebnisse in die Heuristik oder in eine Bewertungstabelle zurückführen (Destillation), um Millionenläufe intelligent zu machen |
| **LLM im Entscheidungspfad** | Natürlichsprachliche Gründe | Kosten, Latenz, Unreproduzierbarkeit | **Ausgeschlossen** im Massenpfad (Diskussion §3). Höchstens für menschenlesbare Erklärungen weniger Spuren. |

## 5. Empfohlene Entscheidungsarchitektur

```
              ┌────────────────────────────────────────────┐
              │ Spielerprofil = Policy + Risikoprofil      │
              │   + Informationsstufe + Fehlermodell       │
              └──────────────┬─────────────────────────────┘
     schnell, jede Entscheidung│              kritische Entscheidung
              ┌──────────────▼───────────┐   ┌───────────────────────────┐
              │ Heuristik (kplus-Art)     │──►│ Portfolio-Rollout          │
              │ + Einschritt-Gegenprobe   │   │ (k Kandidaten × n Proben,  │
              │   für Defensive/Trank     │   │  neue Würfel, Basis =      │
              └──────────────┬───────────┘   │  Heuristiken)              │
                             │                └──────────────┬────────────┘
              ┌──────────────▼─────────────────────────────────▼──────────┐
              │ Gateway: candidates · step · view · fork (neue Würfel)      │
              ├─────────────────────────────────────────────────────────────┤
              │ Echte Engine: runCombat / playerTurn, damagePreview,        │
              │ itemAction, Fluchtwurf, NPC-KI (produktiv oder Overlay)      │
              └─────────────────────────────────────────────────────────────┘
```

**Informationsstufen** (Diskussion §3: keine allwissenden Spieler):

| Stufe | Spieler weiß | Umsetzung |
|---|---|---|
| L0 | Nur das HUD: Namen, HP, Bänder, eigene Vorschau. Gegner-HP zeigt der HUD, Level und Typ nicht. | `view` |
| L1 | L0 und alles, was er in diesem Kampf gesehen hat: Treffer, eigener Flächenschaden, Trankwirkung | `ctx.lab.seen`; heute in `kplus` **ohne** Gegenprobe |
| L2 | L1 und Bestiarwissen: die Werte der Gegnerart. Vorausschau mit echten Gegnerprofilen, aber **neuen** Würfeln. | Heutige Rollouts **und die Einschritt-Gegenprobe in `kplus`**. Sie kopieren sogar den ganzen Zustand, also auch aktuelle Ressourcen und NPC-Inventar. Präzise Definition und Einschränkung im [Fachplan §2.2](05_FACHPLAN.md#22-policies-informationsstufen-und-profile-d3-d4) ([TSL-GPT-02](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-02--informationsstufen--übernommen-präzisiert)). |
| L3 | Echte künftige Würfel | Nur als gesonderte Referenz, keine Obergrenze, nie als Spielerprofil |

**Spielerprofile aus der Diskussion:**

| Profil | Policy | Information | Risikoprofil | Fehlermodell |
|---|---|---|---|---|
| Anfänger | `novice`-Art | L0 | aggressiv | Zufallsanteil, später Softmax über die Bewertung (Quantal Response), aus historischen Fehlern kalibriert |
| Aggressiv | greedy oder hybrid | L1 | aggressiv | gering |
| Ausgewogen | hybrid | L1 | ausgewogen | gering |
| Vorsichtig | hybrid | L1 | vorsichtig | gering |
| Erfahren | hybrid | L2 | ausgewogen | keines |
| Referenz | Rollout | L3 | ausgewogen | keines |

*Korrektur nach GPT-Review:* Hybrid ist heute L2. Für die L1-Profile braucht die Vorausschau Annahme-Kopien. Die beschlossenen Profilnamen und Stufen stehen im [Fachplan §2.2](05_FACHPLAN.md#22-policies-informationsstufen-und-profile-d3-d4).

## 6. Grenzen der Gegenproben

- Kleine Stichproben (n = 30), zehn ausgewählte Zellen, ein Kampf je Lauf. Keine Aussage über Klassenbalance.
- **Kernpfad**, also ohne Eröffnung über `combatTurn` ([01 §3](01_BESTAND_UND_DURCHSATZ.md#3-vereinfachungen-veraltete-annahmen-abweichungen-von-der-engine)). Nur Klassenstarter-Ausrüstung, keine .309-Passiven im Test. Eine Gegnerart je Kampf.
- Die Risikoprofile sind gesetzte Annahmen. Ihre Gewichte ändern die Grenzfälle (T1 Befund 5).
- Rollouts und die Gegenprobe in `kplus` nutzen L2 (echte Gegnerwerte). L1-Vorausschau mit Annahme-Kopien ist noch nicht gebaut.
- `novice` hatte 20 abgelehnte Aktionen. Der Prototyp ersetzte sie durch einen festen Ersatzzug und übernahm vorherige Gegnerzüge nicht in die Beobachtung ([TSL-GPT-03](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-03--engine-treue-im-prototyp--übernommen-präzisiert)). Alle anderen Policies hatten keine Ablehnung.
- Die Laufzeiten stammen aus parallelen Prozessen auf 4 vCPU.

**Status:**
- T1 und T2 sind **teilweise geprüft**: Verfahren belegt, keine Balanceaussage.
- Die Architekturempfehlung ist **vollständig ausgearbeitet**.
- L1-Vorausschau ist **offen** und für E3 eingeplant, falls die Baseline sie braucht. Gelernte Bewertung und ISMCTS sind bewusst zurückgestellt.

## 7. Quellen (Fachliteratur, in dieser Sitzung nicht online nachgeprüft)

- D. P. Bertsekas, J. N. Tsitsiklis, C. Wu: *Rollout Algorithms for Combinatorial Optimization*. Journal of Heuristics 3 (1997). Rollout verbessert die Basispolicy.
- H. S. Chang, R. Givan, E. K. P. Chong: *Parallel Rollout for Online Solution of Partially Observable Markov Decision Processes*. Discrete Event Dynamic Systems 14 (2004). Portfolio aus mehreren Basispolicies.
- C. B. Browne u. a.: *A Survey of Monte Carlo Tree Search Methods*. IEEE TCIAIG 4 (2012).
- P. I. Cowling, E. J. Powley, D. Whitehouse: *Information Set Monte Carlo Tree Search*. IEEE TCIAIG 4 (2012). Determinisierung bei verdeckter Information.
- D. Mark: *Behavioral Mathematics for Game AI* (2009) und GDC-Vorträge zu Utility AI.
- J. Orkin: *Three States and a Plan: The A.I. of F.E.A.R.* (GDC 2006), zu GOAP. D. Isla: *Handling Complexity in the Halo 2 AI* (GDC 2005), zu Behaviour Trees.
- R. D. McKelvey, T. R. Palfrey: *Quantal Response Equilibria for Normal Form Games* (1995). Fehlermodell „beschränkt rationaler“ Spieler.
- A. M. Law, W. D. Kelton: *Simulation Modeling and Analysis*: Common Random Numbers. E. B. Wilson (1927): Konfidenzintervall für Anteile.
