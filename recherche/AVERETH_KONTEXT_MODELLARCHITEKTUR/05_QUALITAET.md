# 05 · Qualität: mechanisch und blind bewertet

## 1. Mechanische Prüfung

- **Narrator:** 0 Formatverletzungen (keine Engine-Marker, Statusblöcke, Codeblöcke), 0 Längenabbrüche in 207
  Antworten; 1 leere Antwort (DeepSeek, Kampf).
- **Extractor/Planner:** Gültigkeit und Übereinstimmung mit der Originalantwort siehe 04, Abschnitt 3. Signaturen
  vergleichen Typ, Subjekt und Kernfelder; unbekannte IDs werden als `NEW` normiert, Antwortzeilen als
  `met`/`done`-Wahrheitswerte (`werkzeuge/experimente/sig.mjs`). Kernergebnis: GLM-Flash `low` bleibt Referenz;
  jede Alternative ist entweder ungenauer oder langsamer.

## 2. Blindbewertung des Narrators

**Aufbau:** Je Situation ein Paket mit Verlauf, Engine-Block und allen Kandidaten in Zufallsreihenfolge, darunter die
Originalantwort der Aufzeichnung (`ORIG`). Die Zuordnung Label → Variante lag außerhalb der Pakete. Kriterien:
Engine-Treue, Handlungshoheit des Spielers, Kontinuität, Prosa, lebendige Welt (je 1–5), Gesamt (1–10) und bis zu
vier konkrete Fehler. Runde 1: 4 Bewerter × 3 Situationen, 147 Antworten. Runde 2 (Wiederholung mit neuen
Generierungen): 4 neue Bewerter, 84 Antworten. Pakete, Schlüssel und Noten: `daten/blindbewertung/`.

### Runde 1

| Variante | n | Engine | Agency | Kontinuität | Prosa | Welt | Gesamt |
|---|---:|---:|---:|---:|---:|---:|---:|
| ORIG (aufgezeichnet) | 12 | 4,33 | 5,00 | 4,50 | 4,00 | 4,17 | 6,92 |
| A Referenz | 24 | 4,42 | 4,96 | 4,38 | 4,08 | 4,38 | 7,08 |
| B situativer Vertrag | 24 | 4,08 | 4,92 | 4,46 | 4,13 | 4,17 | 6,75 |
| C0 `minimal` | 12 | 4,50 | 4,83 | 4,75 | 4,08 | 4,33 | 7,33 |
| CH `high` | 12 | 4,75 | 5,00 | 4,58 | 4,17 | 4,33 | 7,58 |
| H2 Verlauf 2 | 12 | 4,42 | 4,92 | 4,17 | 4,00 | 4,08 | 6,83 |
| H6 Verlauf 6 | 12 | 4,17 | 5,00 | 4,25 | 4,17 | 4,33 | 6,92 |
| GLM-5.3 | 8 | 4,38 | 4,88 | 4,25 | 4,25 | 4,00 | 6,88 |
| Kimi-K3.1-Pro | 8 | 5,00 | 5,00 | 4,38 | 3,63 | 4,13 | 7,25 |
| DeepSeek-V4.1-Flash | 7 | 4,86 | 5,00 | 4,71 | 4,29 | 4,57 | 7,71 |
| MiMo-V2.6-Flash | 8 | 3,75 | 4,75 | 4,25 | 4,00 | 3,88 | 6,13 |
| Gemma-4-31B | 8 | 4,88 | 5,00 | 3,88 | 3,00 | 3,00 | 6,00 |

### Runde 2 (Wiederholung)

| Variante | n | Engine | Agency | Kontinuität | Prosa | Welt | Gesamt |
|---|---:|---:|---:|---:|---:|---:|---:|
| ORIG | 12 | 4,25 | 4,92 | 4,33 | 4,08 | 4,25 | 6,83 |
| A Referenz | 24 | 4,54 | 4,71 | 4,38 | 3,83 | 4,17 | 6,79 |
| CH `high` | 24 | 4,25 | 4,75 | 4,25 | 4,13 | 4,25 | 6,88 |
| DeepSeek-V4.1-Flash | 24 | 4,33 | 4,88 | 4,17 | 4,00 | 3,96 | 6,50 |

### Gepaart gegen A (Differenz der Gesamtnote je Situation, 95 %-Bootstrap-Intervall)

| Variante | Runde 1 | Runde 2 | zusammen |
|---|---|---|---|
| ORIG | −0,17 [−1,12; +0,83] | +0,04 [−1,21; +1,21] | −0,06 [−0,85; +0,71] |
| B situativer Vertrag | −0,33 [−1,08; +0,38] | – | – |
| C0 `minimal` | +0,25 [−0,75; +1,17] | – | – |
| CH `high` | +0,50 [−0,08; +1,04] | +0,08 [−0,96; +1,12] | +0,29 [−0,33; +0,88] |
| H2 / H6 | −0,25 / −0,17 | – | – |
| DeepSeek-V4.1-Flash | +0,71 [+0,21; +1,36] (n = 7) | −0,29 [−1,08; +0,46] | +0,08 [−0,53; +0,61] |
| GLM-5.3 / Kimi | −0,19 / +0,19 | – | – |
| MiMo | −0,94 [−2,19; +0,62] | – | – |
| Gemma-4-31B | **−1,06 [−1,81; −0,38]** | – | – |

**Rauschboden:** Zwei Generierungen derselben Variante für dieselbe Situation unterscheiden sich im Mittel um
1,17–1,25 Punkte (A), bei CH 1,75 und DeepSeek 1,50. Das ist größer als jeder gemessene Varianteneffekt.

### Lesart

1. **Die Erzählqualität wird von der Stichprobe dominiert, nicht von Prompt- oder Stufenwahl.** Die Vorsprünge der
   ersten Runde für `high` (+0,50) und DeepSeek (+0,71) haben sich in der Wiederholung nicht bestätigt. Signifikant
   ist nur „Gemma schlechter“.
2. **Der Replay trifft das Original:** ORIG und A liegen gleichauf; die Messumgebung verzerrt die Qualität nicht.
3. **Situativer Vertrag:** schlechteste GLM-Variante, mit 3 Engine-Noten ≤ 2 (A: 1 von 48) – passend zur Annahme,
   dass die entfernten Module Schutzregeln sind.
4. **Verlauf 2 oder 6:** kein Gewinn.
5. **Ausreißer:** Gesamtnote ≤ 4 bei DeepSeek 5 von 31, bei A 2 von 48, bei CH 2 von 36.

## 3. Fehlerklassen unabhängig von der Variante

Grobe Stichwortklassifikation der 345 Fehlernennungen beider Runden (`daten/blindbewertung/fehlerklassen.txt`;
eine Nennung kann mehrfach zählen, die Zeitklasse enthält Fehltreffer):

| Fehlerklasse | Nennungen | Beispiele der Bewerter |
|---|---:|---|
| Erfundene Käufe, Übergaben, Treffer | ≈ 38 | „Three or more stabs where engine books exactly two hits“; „invents earlier primer purchases“; Welle nie ausgelöst, gebuchte 27/24 Schaden fehlen |
| Personen/Wissen verwechselt | ≈ 19 | Serra weiß von einem Termin, bei dem sie nicht dabei war; Wächter kennt Kills ohne Quelle |
| Engine-Begriffe in der Prosa | ≈ 17 | „still out at MEDIUM“, „Not a Skill Stone“, Optionen wie ein Menü |
| Positionen/Bewegung gegen Engine | ≈ 17 | Imps fliehen, obwohl die Engine sie im Nahkampf hält |
| Offene Prüfung vorweggenommen | ≈ 16 | Entdeckung vor der Detection-Prüfung; gebuchter Jagderfolg ohne Imp in Reichweite |
| Kupfer als Geld | 10 | „a copper a seat“ – Geld ist nur ganzes Gold; kommt auch im Original vor |
| Handlung/Rede für Alaric | ≈ 8 | Alaric spricht eine Zeile, die der Spieler nicht schrieb |

Diese Klassen treten bei **allen** Varianten auf, auch in den Originalantworten. Sie sind kein Modell- oder
Längenproblem, sondern Fragen der Darstellung im Engine-Block (z. B. Distanz-Kürzel wie `MEDIUM`, die wörtlich
übernommen werden; Geldregel nur als Verbot). Hinweis an den Korrekturstrom: lieber die Darstellung klären als neue
Wortlisten-Validatoren bauen (AP-30).

## 4. Fazit Qualität

Keine der geprüften Kontext-, Verlaufs-, Reasoning- oder Modellvarianten verbessert die Erzählung verlässlich
gegenüber GLM-5.3-Flash mit `low` und vollem Vertrag. Verschlechterungen sind sichtbar bei situativem Vertrag
(Engine-Treue), Gemma und MiMo. Damit entscheidet sich die Architekturfrage über **Wartezeit und Robustheit**, nicht
über Qualität.
