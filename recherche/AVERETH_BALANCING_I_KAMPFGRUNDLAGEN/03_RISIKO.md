# 03 · Risiko je Begegnung, Auftrag und Laufbahn (B1–B4)

[Zurück zur Übersicht](README.md)

**Messaufbau.**
- `adventure.run` von L1 in Glassmere bis L15 (Rang E) oder 40 Aufträge.
- Drei Klassen, drei Strategien auf denselben Seeds (b4_risk, 16 Wiederholungen):
  - `vorsichtig`
  - `sofortkaeufer`, natürliches Profil mit sofortigem Ausrüstungskauf
  - `draufgaenger`
- Je zwei Todesregeln: Rücksprung (ENT-470, `reload`) und dauerhafter Tod (`end`).
- Straßengegner sind die von PULSE II (.314).

**Annahmen, die die Zahlen färben:**
- `danger-fought`: Die Reise kämpft jede PULSE-Gefahr aus. Kein Ausweichen, kein Umweg, keine Verhandlung. Ein echter Spieler meidet einen Teil davon. Straßentode sind deshalb eine **Obergrenze**.
- Das Laborbrett ergänzt Aufträge, wenn das Gildenbrett nichts Spielbares hat (`lab-board-fallback`).
- Der Markt ist ein Labormodell (`lab-market`).

## Laufbahn

| Klasse | Strategie | E erreicht, dauerhafter Tod | dauerhaft tot | Tode je Lauf mit Rücksprung | Tage bis E (Median, Rücksprung) | Level beim Ersttod (Median) |
|---|---|---|---|---|---|---|
| Krieger | vorsichtig | 50 % | 50 % | 0,8 | 7,2 | 4 |
| Krieger | sofortkaeufer | 56 % | 44 % | 0,9 | 6,2 | 3 |
| Krieger | draufgaenger | 31 % | 69 % | 1,4 | 6,2 | 5 |
| Magier | vorsichtig | 81 % | 19 % | 0,2 | 7,2 | 4 |
| Magier | sofortkaeufer | 81 % | 19 % | 0,2 | 6,2 | 4 |
| Magier | draufgaenger | 50 % | 50 % | 0,8 | 6,2 | 4 |
| Schurke | vorsichtig | 88 % | 12 % | 0,2 | 7,2 | 8 |
| Schurke | sofortkaeufer | 75 % | 25 % | 0,4 | 5,3 | 7 |
| Schurke | draufgaenger | 44 % | 56 % | 1,5 | 6,3 | 3 |

Mit Rücksprung erreichen alle 144 Läufe Rang E.

Verlorene Eingaben je Lauf (Rücksprung): Krieger 18,6, Schurke 12,7, Magier 6,3. Tod je Kampf: Krieger 7,5 %, Schurke 5,8 %, Magier 3,4 %, bei rund 13 Kämpfen je Lauf.

**Gesichert:**
- Die Klasse bestimmt das Laufbahnrisiko stärker als die Risikostrategie.
  - Der vorsichtige Krieger stirbt so oft wie der draufgängerische Magier.
  - Vorsicht halbiert das Risiko beim Schurken und beim Magier, beim Krieger kaum.
- Erste Tode fallen früh, im Median auf L3–5. Ausnahme ist der vorsichtige Schurke mit L8. Das ist der Bereich, in dem ein Level noch viel wert ist ([01](01_GRUNDLAGEN.md#wie-viel-ein-level-wert-ist)).

## Begegnung

Alle Kämpfe der Läufe mit Rücksprung (1 851 Kämpfe, davon 411 auf der Straße), Tod je Kampf:

| Abstand Gegner − PC | Krieger | Magier | Schurke |
|---|---|---|---|
| ≤ −3 | 0/242 = 0 % | 2/176 = 1 % | 1/192 = 1 % |
| −2 bis 0 | 2/193 = 1 % | 2/209 = 1 % | 5/184 = 3 % |
| +1 bis +2 | 7/99 = 7 % | 6/125 = 5 % | 12/126 = 10 % |
| +3 bis +5 | 25/92 = 27 % | 7/54 = 13 % | 9/85 = 11 % |
| ≥ +6 | 15/31 = 48 % | 3/22 = 14 % | 8/21 = 38 % |

| Gegnerart (erste) | Kämpfe | Tod Krieger / Magier / Schurke |
|---|---|---|
| Bandit | 54 | 50 % / 43 % / 31 % |
| Geist | 251 | 23 % / 3 % / 4 % |
| Goblin | 219 | 13 % / 14 % / 22 % |
| Panzerbestie | 54 | 27 % / 6 % / 9 % |
| Wolf, Raubvogel, Schlange, Schleim, Katze, Hirsch | 926 | 0 % |

Geister gegen den Krieger nach Abstand: 0/42 bei ≤ 0, 0/10 bei +1 bis +2, 12/32 bei +3 bis +5, 10/11 bei ≥ +6.

**Gesichert:**
- Gleichstufige und schwächere Begegnungen sind fast immer sicher, auch in der Laufbahn.
- Die Gefahr beginnt bei +1 und wird ab +3 erheblich. Beim Krieger ist sie doppelt so hoch wie bei den anderen.
- Geister töten in der Laufbahn praktisch nur Krieger, und nur bei Überlegenheit. Das bestätigt GPTs Korrektur zu B1 ([ASL 10 §2.1](../AVERETH_ADVENTURE_SIMULATION_LAB/10_GPT_GEGENREVIEW.md)): Die Geistertode kamen von einzelnen Geistern mit +4 bis +8. Die Ursache ist Reichweite gegen ein Nahkampf-Kit, siehe [02 §Geister](02_KAMPFSZENARIEN.md#geister).
- Der größte Teil der Begegnungen auf F ist harmlos: Tiere ohne besonderen Körperplan, 0 % in 926 Kämpfen. Die Gefahr konzentriert sich auf wenige Körperpläne.

## Auftrag: Angebot gegen Wahl

Aufträge der Läufe mit Rücksprung, gruppiert nach Untergrenze des Auftragsfensters minus PC-Level. Das PC-Level wird bei der Abgabe gemessen und liegt deshalb etwas zu hoch.

| Strategie | Fenster ≤ 0 | +1 bis +3 | +4 bis +6 | Laborbrett |
|---|---|---|---|---|
| vorsichtig | 240 Aufträge, 0 % mit Tod | 29, 38 % | – | 156, 6 % |
| sofortkaeufer | 218, 0 % | 56, 20 % | 11, 73 % | 107, 7 % |
| draufgaenger | 204, 0 % | 57, 19 % | 38, 68 % | 105, 20 % |

Tode unterwegs: 0–7 % der Aufträge, je nach Strategie.

**Gesichert:**
- Das Risiko eines Auftrags folgt seinem Fenster klar und monoton. Wer innerhalb seines Levels wählt, stirbt nicht. Wer +4 bis +6 wählt, stirbt in sieben von zehn Aufträgen.
- Das ist ein lesbarer Zusammenhang, den ein Spieler lernen kann. Er entspricht dem gewünschten „Risiko einschätzen lernen“.

**Grenze:**
- Die Zeilen enthalten nur gewählte Aufträge, nicht die Angebote. Die Frage B3, wie weit Novizenbretter streuen, ist hier nicht neu gemessen. Der Befund aus [ASL 09](../AVERETH_ADVENTURE_SIMULATION_LAB/09_ABSCHLUSSBERICHT.md) gilt weiter.
- Der Nutzer hat für Dungeons eine Gefahrenwarnung abgelehnt (U35-02). Das Fenster auf dem Auftrag ist bereits die sichtbare Information.

## Straßen (PULSE II, B4)

372 Straßenkämpfe in 144 Läufen. Häufigste PULSE-Familien: feint 99, defend 62, encroach 62, spring 59.

Alle 32 ersten Tode auf der Straße fielen durch Banditen: 22 auf dem Hinweg, 10 auf dem Rückweg. Insgesamt gab es 110 erste Tode, auf der Straße also 29 %. Auf Straßenkämpfe entfallen 22 % aller Kämpfe.

Straßenbanditen nach PC-Level und Signatur (Bandit L5–6 trägt eine). Tod je Begegnung:

| PC-Level | 1 Bandit ohne Sig. | 1 Bandit mit Sig. | 2 Banditen | 3 Banditen |
|---|---|---|---|---|
| 1–4 | 0/5 | 4/4 | 9/9 | 2/2 |
| 5–8 | 0/5 | 0/5 | 3/4 | 4/4 |
| ab 9 | 0/4 | 0/3 | 0/6 | 1/3 |

**Gesichert, kleine Stichprobe, aber eindeutig:**
- Straßenbanditen ziehen ihr Level aus dem Band ihrer Vorlage (1–6) unabhängig von Region und PC. Das ist PULSE-Verhalten (`encounterHumanLevel` ohne Gebietsangabe auf Land `other`).
- Für PCs auf L1–4 ist das eine Begegnung mit +2 bis +5 Level, oft mit Signatur und oft zu zweit. Sie ist fast immer tödlich.
- Ab PC-Level 9 sind Straßenbanditen harmlos.
- Das Risiko der Straße ist also ein reines Phänomen des frühen F-Rangs.

**Plausibel:** Ein echter Spieler würde einem Teil dieser Begegnungen ausweichen. Die Engine bietet Flucht und Verhandlung, das Labor kämpft (`danger-fought`). Die Zahlen sind eine Obergrenze. Die Lücke zwischen „sicherer Auftrag“ und „tödliche Straße dahin“ bleibt trotzdem ein Befund für B2.

## Zusammenfassung B1–B4

| Empfehlung (ASL 09) | Befund Balancing I |
|---|---|
| B1 Geister töten Nahkämpfer | Nur überlegene Geister und nur Krieger. Ursache ist Reichweite und Tempo gegen ein Nahkampf-Kit, nicht MDEF. Charge löst es fast vollständig. Kein Nerf der Geister. |
| B2 F tödlich auch für Vorsichtige | Bestätigt für den Krieger (50 % dauerhafter Tod). Die Tode fallen auf L3–5 durch Überlegenheit +1 bis +5, durch Banditen auf dem Weg und durch Goblingruppen. Gleichstufig ist F sicher. |
| B3 Novizenbretter streuen | Die Wahl ist lesbar: Fenster ≤ eigenes Level ergibt 0 % Tod. Die Streuung der Angebote ist hier nicht neu gemessen. |
| B4 Personen schlagen härter | Bestätigt, mit zwei getrennten Ursachen: NPC-Signatur ab L5 (Duell) und das feste Levelband 1–6 auf Straßen (Laufbahn). |
