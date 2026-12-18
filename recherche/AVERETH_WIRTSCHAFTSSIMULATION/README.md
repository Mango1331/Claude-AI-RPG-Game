# Avereth · Wirtschaftssimulation, Progression und Handelsvielfalt

**18.12.2026 · Forschungsbericht und Fachplan auf A0 .311 `5beeb9e7` · zur GPT-Gegenprüfung und Nutzerentscheidung**

[Fachplan](05_FACHPLAN.md) · [Nutzerentscheidungen U1–U13](05_FACHPLAN.md#8-nutzerentscheidungen) · [Auftrag und Diskussion](00_DISKUSSION_USER_GPT.md) · [Prototyp auf `experiment/economy-simulation-lab` `c796d6cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c796d6cfdc256409b1f6cf463cb8ecff529ed295/economy-lab)

**Nicht enthalten:**
- keine Produktänderung, keine Preisänderung, keine Implementierung, kein Merge;
- keine Release-Suite, keine ST-Smokes, keine historischen Batch-Abnahmen;
- keine kostenpflichtigen Modellaufrufe.

Geprüft wurde offline mit Aufnahmen und einem Forschungsprototyp gegen die unveränderte Engine.

## Kurzfazit

1. **Spieler kaufen fast keine Ausrüstung, obwohl sie es könnten.**
   - In 246 ausgewerteten Kampagnen gibt es keinen Ausrüstungskauf nach .287. Davor kauften sechs Läufe, fast nur gewöhnliche leichte Rüstung für 48 Gold.
   - Menschen stehen mit L8–11 und 150–560 Gold in Startausrüstung.
   - Quests tragen 92–98 % der Einnahmen. Netto bleiben ~380 Gold je 100 Eingaben.
2. **Die Ursache ist zuerst das Sortiment.**
   - Leichte Rüstung, Roben und Schilde liegen in keinem Spezialistenlager. Ausgerechnet leichte Rüstung wurde gesucht.
   - E-Ware gibt es nur als einzelnes feines Meisterstück.
   - Die Hauptstadt bietet dasselbe wie jede Stadt, eine Reise bringt +0,02 Level-Äquivalent.
   - Magier sind am schlechtesten ausgestattet und sterben am häufigsten.
3. **Ohne Ausrüstungskauf häuft sich Gold.** Simuliert: ~820 Gold am F-Ende und ~3.150 am E-Ende. Ein Sofortkäufer gibt im Ist 42 % seines F-Einkommens für Ausrüstung aus und behält trotzdem ~1.760 Gold am E-Ende.
4. **Eine außergewöhnliche Waffe ist eine echte Investition.** Sie kostet rund die Hälfte eines Rangeinkommens, also 7,5 Level Sparzeit. Rüstung und Schild sind dagegen Kleinkäufe: Ihr Gold je Kampfwert ist 5–10× niedriger.
5. **Die Preisreihen haben keine gemeinsame Rangkurve.**
   - Die fortgeschriebene D-Waffe ist billiger und schwächer als die E-Waffe.
   - Beute wächst ×3 je Rang, Ausrüstung ×1,4–2,5, der Lohn endet bei L29.
   - Vor D braucht es eine gemeinsame Kurve (PROG-13).
6. **Empfohlenes Handelskonzept** ([04](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md)):
   - Ortsstufen mit allen Grundarten ab der Kleinstadt.
   - Regionalbörsen nach Atlasprofil.
   - **Auftragsarbeit** als wichtigster neuer Kaufweg.
   - Fundstücke auch in Dörfern, Reisehändler mit Fahrplan, optional versetzte Wochenauktionen der Hauptstädte.
   - Rangschloss beim Händlerkauf, Marktaushang für Sichtbarkeit.
   - Alles bleibt im bestehenden Angebotsbuch. Es gibt keine zweite Handelsengine und keine NPC-Ökonomie.
7. **Takt:** Ein Rang dauert ~100 Eingaben ≈ 2–3 Spieltage.
   - Wochentermine und 3–8 Tage Lieferzeit erreicht ein Spieler kaum: Siegquote 3 % auf der Wochenauktion, ein Auftrag je Lauf.
   - Mit Lieferung in 0,5–2 Tagen und über Hauptstädte versetzten Auktionen wirken beide: Auftraggeber erreichen LE 4,2 am E-Ende, Auktionsjäger gewinnen 62 % ihrer Gebote.
8. **Effektpreise brauchen Stärkeklassen statt eines Faktors je Effekt.**
   - Derselbe Effekt ist auf einer Waffe 5–10× so viel Gold wert wie auf einer Rüstung.
   - Zwei Effekt-Grundart-Kombinationen sind wirkungslos.
   - Empfohlen sind Gleichwert-Aufschläge nach Rang × Platzgruppe × Stärkeklasse.
9. **Die Kampfannahmen sind der größte Unsicherheitsfaktor** (Gold am E-Ende 440–3.260 je nach Kampfband). Endgültige F/E-Werte folgen deshalb erst gemeinsam mit dem Tactical Lab. Die Schnittstelle dafür ist definiert und umgesetzt ([05 §3](05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab)).

## Lesewege

| Kapitel | Inhalt |
|---|---|
| [01 · Bestand und Befunde](01_BESTAND_UND_BEFUNDE.md) | Wirtschaft, Preise, Effekte, Handelsarchitektur, Atlas, Werkzeuge, Leitplanken; Befunde B1–B10 |
| [02 · Reale Progression aus Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) | Tempo, XP und Gold je Eingabe, Geldflüsse, Quests vor und nach G1, Kaufverhalten, Klassen, Risiko · [Datensatz](daten/CALIBRATION.md) · [Werkzeuge](werkzeuge/) |
| [03 · Simulation und Experimente](03_SIMULATION_UND_EXPERIMENTE.md) | Prototyp, Abenteurermodell, Level-Äquivalent; E1 Kalibrierung bis E7 Sensitivität · [Ergebnisse](daten/sim/RESULTS.md) |
| [04 · Handels- und Verfügbarkeitskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) | Ortsstufen, Regionen, Auftrag, Funde, Reisehändler, Auktion, Rangschloss, Effektpreise, Unikate, Rotation, Alternativen |
| [05 · Fachplan](05_FACHPLAN.md) | Zielarchitektur A0–A4, Kampfschnittstelle, Etappen W0–W8, Kennzahlen, Risiken, Nutzerentscheidungen U1–U13 |
| [daten/](daten/) | Kalibrierung aus Aufnahmen; Zusammenfassungen E1–E7 (JSON) |
| [werkzeuge/](werkzeuge/) | `runs.py` (Extraktion), `report.py` (Auswertung) |

## Reproduktion

**Aufnahmen**, aus dem Wurzelverzeichnis von main (rund 7 s):

```bash
python3 -I recherche/AVERETH_WIRTSCHAFTSSIMULATION/werkzeuge/runs.py testrun_10b /tmp/econ
```

```bash
python3 -I recherche/AVERETH_WIRTSCHAFTSSIMULATION/werkzeuge/report.py /tmp/econ/runs.json /tmp/econ
```

**Simulation** auf dem Experimentierbranch (Node ≥ 20, keine Abhängigkeiten, rund 70 s auf 4 vCPU):

```bash
git worktree add /tmp/econ-lab experiment/economy-simulation-lab
```

```bash
cd /tmp/econ-lab/economy-lab && node sim/run.mjs all --seeds 20
```

Ein Import aus dem Tactical Lab wird mit `--combat <datei>` gewählt; das Format zeigt `data/example_tactical_lab_import.json`.

## Status

| Teil | Status |
|---|---|
| Bestandsanalyse | vollständig geprüft |
| Aufnahmen | vollständig ausgewertet für die verfügbaren Bestände; menschliche Läufe nach G1 und über L11 fehlen |
| Simulation E1–E7 | prototypisch geprüft: 20 Seeds je Zelle, vorläufige Kampfbänder, Level-Äquivalent als Proxy |
| Handelskonzept | Konzept mit simulierten Varianten; nicht im Produkt |
| Kampfschnittstelle | Format umgesetzt und mit Beispieldatei geprüft; keine echten Tactical-Daten |
| D–S | Rangkurve aus fortgeschriebenen Formeln; kein Inhalt |
