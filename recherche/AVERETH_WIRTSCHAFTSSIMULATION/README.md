# Avereth · Wirtschaftssimulation, Progression und Handelsvielfalt

**18.12.2026 · Forschungsbericht und Fachplan auf A0 .311 `5beeb9e7` · nach GPT-Gegenreview korrigiert, U1–U13 übernommen**

[Fachplan (korrigiert)](05_FACHPLAN.md) · [Stellungnahme zum GPT-Review](06_STELLUNGNAHME_GPT_REVIEW.md) · [Nutzerentscheidungen U1–U13](05_FACHPLAN.md#8-nutzerentscheidungen) · [Auftrag und Diskussion](00_DISKUSSION_USER_GPT.md) · Prototyp auf `experiment/economy-simulation-lab`: [korrigiert `3bb2f4cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3bb2f4cfd81ab83b86cffb25c201107f1930272c/economy-lab) · [erster Stand `c796d6cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c796d6cfdc256409b1f6cf463cb8ecff529ed295/economy-lab)

> **Korrekturstand 18.12.2026:** Alle acht Befunde des GPT-Gegenreviews (WIRT-GPT-01 bis 08) sind übernommen. Korrigiert sind:
> - Kampfschnittstelle je Begegnung mit ausgewiesener Abdeckung;
> - Rücksprung beim Tod ohne Buchung;
> - sichere Buchung der Auftragsanfertigung;
> - Questfamilien auf der Gebietsgefahr;
> - stabile Markt-Identität;
> - engine-treue Gruppenteilung.
>
> Gezielte [Gegenproben](daten/checks/CHECKS.md) belegen die Korrekturen. Die Richtung des Handelskonzepts hält. Einzelne Zahlen unten stammen vom ersten Lauf und gelten als Größenordnung. Insbesondere ist **Gruppenspiel korrigiert langsamer statt schneller**. Details stehen in [06](06_STELLUNGNAHME_GPT_REVIEW.md).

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
2. **Ein konkreter Grund liegt im Sortiment.** Das ist kein Nachweis einer alleinigen Ursache (WIRT-GPT-08). Sichtbarkeit, Sparabsicht und Spielweise können mitwirken.
   - Leichte Rüstung, Roben und Schilde liegen in keinem Spezialistenlager. Ausgerechnet leichte Rüstung wurde gesucht.
   - E-Ware gibt es nur als einzelnes feines Meisterstück.
   - Die Hauptstadt bietet dasselbe wie jede Stadt, eine Reise bringt +0,02 Level-Äquivalent.
   - Magier sind am schlechtesten ausgestattet und sterben am häufigsten. Ein kausaler Zusammenhang ist nicht belegt.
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
   - Zwei Effekt-Grundart-Kombinationen zeigen im LE-Modell keinen Nutzen. Das ist ein Prüffall, kein erwiesener Fehler (WIRT-GPT-06).
   - Empfohlen sind Gleichwert-Aufschläge nach Rang × Platzgruppe × Stärkeklasse.
9. **Die Kampfannahmen sind der größte Unsicherheitsfaktor** (Gold am E-Ende 440–3.260 je nach Kampfband). Endgültige F/E-Werte folgen deshalb erst gemeinsam mit dem Tactical Lab. Die Schnittstelle dafür ist definiert und umgesetzt ([05 §3](05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab)).

## Lesewege

| Kapitel | Inhalt |
|---|---|
| [01 · Bestand und Befunde](01_BESTAND_UND_BEFUNDE.md) | Wirtschaft, Preise, Effekte, Handelsarchitektur, Atlas, Werkzeuge, Leitplanken; Befunde B1–B10 |
| [02 · Reale Progression aus Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) | Tempo, XP und Gold je Eingabe, Geldflüsse, Quests vor und nach G1, Kaufverhalten, Klassen, Risiko · [Datensatz](daten/CALIBRATION.md) · [Werkzeuge](werkzeuge/) |
| [03 · Simulation und Experimente](03_SIMULATION_UND_EXPERIMENTE.md) | Prototyp, Abenteurermodell, Level-Äquivalent; E1 Kalibrierung bis E7 Sensitivität · [Ergebnisse](daten/sim/RESULTS.md) |
| [04 · Handels- und Verfügbarkeitskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) | Ortsstufen, Regionen, Auftrag, Funde, Reisehändler, Auktion, Rangschloss, Effektpreise, Unikate, Rotation, Alternativen |
| [05 · Fachplan](05_FACHPLAN.md) | korrigiert: Zielarchitektur A0–A4; Schnittstellen zu Kampf, Reise, Klassen und Quest; Buchungsregeln; Etappen W0–W8; Kennzahlen; Risiken; U1–U13 übernommen |
| [06 · Stellungnahme zum GPT-Review](06_STELLUNGNAHME_GPT_REVIEW.md) | WIRT-GPT-01 bis 08 mit Codebeleg, Korrektur, Gegenprobe und Abweichungen |
| [daten/](daten/) | Kalibrierung aus Aufnahmen; Zusammenfassungen E1–E7 (JSON, erster Lauf); [Gegenproben G1–G7](daten/checks/CHECKS.md) |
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

**Gegenproben** zum Korrekturstand (rund 2 min; `--old` zeigt den ersten Stand daneben):

```bash
git worktree add --detach /tmp/econ-old c796d6cf
```

```bash
cd /tmp/econ-lab/economy-lab && node sim/checks.mjs --seeds 20 --old /tmp/econ-old
```

## Status

| Teil | Status |
|---|---|
| Bestandsanalyse | vollständig geprüft |
| Aufnahmen | vollständig ausgewertet für die verfügbaren Bestände; menschliche Läufe nach G1 und über L11 fehlen im extrahierten Bestand. User31 (.289, L16/E) ist als separate dokumentierte Referenz ergänzt. |
| GPT-Gegenreview | WIRT-GPT-01 bis 08 übernommen, [Stellungnahme](06_STELLUNGNAHME_GPT_REVIEW.md); U1–U13 übernommen |
| Simulation | Prototyp korrigiert (`3bb2f4cf`), Gegenproben G1–G7 grün. E1–E7 stammen vom ersten Lauf (20 Seeds, vorläufige Kampfbänder, LE als Proxy) und wurden bewusst nicht neu als Matrix erzeugt. |
| Handelskonzept | Richtung übernommen; nicht im Produkt |
| Kampfschnittstelle | begegnungsweise umgesetzt, mit Prüfimporten geprüft; keine echten Tactical-Daten |
| D–S | Rangkurve aus fortgeschriebenen Formeln; kein Inhalt |

---

## GPT-Gegenreview · 18.12.2026

**Prüfstand:** Bericht `4e65cd5d`, Prototyp `c796d6cf`, Produkt A0 .311 `5beeb9e7`. Unabhängige statische Prüfung der Kapitel 01–05, Kalibrier-/Ergebnisberichte, wirtschaftlichen Modellmodule und einschlägiger Produktfunktionen; ergänzend dokumentierter U31-Verlauf. Keine eigenen Simulationsläufe, keine zusätzliche historische Vollerhebung, keine Produktabnahme. Originalbericht unverändert.

### Ergebnis und Mehrwert

**Forschung gelungen. Handelskonzept weitgehend übernehmen; Wirtschaftsmodell vor der gemeinsamen Kalibrierung gezielt korrigieren.** Das vorhandene Angebotsbuch und die Engine-Preis-/Buchungsautorität bleiben erhalten. Keine erneute Handelsarchitekturforschung, keine Volkswirtschaft oder erzwungenen Goldsenken.

Die 246 extrahierten Kampagnen (137 mit mindestens 20 Eingaben) sind als Forschungsdaten wertvoll, aber versions- und spielerverhaltensabhängig. Persönliche Läufe der ausgewerteten Stichprobe: je 100 Eingaben rund 506 Gold Einnahmen (466 aus Gildenaufträgen, 40 aus Beute/Verkauf), rund 381 Nettoüberschuss und keine Ausrüstungsausgaben. Ein sehr nützlicher konkreter Befund ist die Sortimentslücke (leichte Rüstung, Roben, Schild im Spezialistenlager). Fehlende Sichtbarkeit, Sparabsicht und Spielweise können ebenfalls eine Rolle spielen; kein kausaler Nachweis, dass das Sortiment allein die Kaufzurückhaltung oder die höhere Magier-Todesrate verursacht.

Aktuelle außergewöhnliche F/E-Waffe: 480/1.200 Gold; schwere Rüstung 104/294; leichte Rüstung und Schild 88/252. Hochwertige Ausrüstung soll eine sinnvolle freiwillige Investition sein. Ein hoher Goldüberschuss ohne Käufe ist akzeptabel. Verhältnisse zwischen den Plätzen und Effektaufschläge erst mit echten Kampfwerten kalibrieren. Die heute fortgeschriebene D-Waffen-Inversion ist ein plausibler konkreter Handlungsbedarf vor D-Freigabe, nicht Anlass, jetzt sämtliche Ränge bis S zu balancieren.

### Korrekturen

| ID | Priorität | Befund / Empfehlung |
|---|---|---|
| WIRT-GPT-01 | Hoch | `combat_interface.mjs · outcome`: in der Schleife über Kämpfe wird jeweils `foes.slice(0, …)` verwendet, also dieselbe erste Gegnergruppe. Sobald irgendeine Encounter-Zeile passt, entfällt der vorläufige Risikoausgang für die gesamte Aktivität, auch für nicht passende Kämpfe. Tatsächliche Gruppen, Guardian/Boss, Gegnerprofile, Ausgänge und Fallback **je Begegnung** abbilden; Import mit gemischten Gruppen sowie teilweise fehlender Abdeckung gezielt prüfen und Importquote angeben. Nicht Trefferquote, Runden, Flucht oder Verbrauch synthetisch als vollständig gemessenen Kampfausgang ausgeben. |
| WIRT-GPT-02 | Hoch | `adventurer.mjs · fightOnce/work`: bei Tod werden XP/Beute teilweise aus hypothetisch getöteter Gegnerzahl gebucht und die Kampagne wird nach bloßem Todeszähler fortgesetzt. Explizit zwischen endgültigem Tod, ggf. tatsächlich gewähltem Reload/Neustart und lebendiger Flucht/Rückzug unterscheiden. Ausgebuchte oder verworfene Verläufe nicht mit erfolgreicher Progression mischen; keine Gratisressourcen, nicht gewährte XP oder Beute nach Tod. Tatsächliche Buchungen gemäß TSL-GPT-05 übernehmen. |
| WIRT-GPT-03 | Hoch | `adventurer.mjs · town`: fertige Anfertigung zieht den Restbetrag ungeprüft ab und legt das Stück an. Anzahlung, Restzahlung und tatsächliche Abholung/Übergabe trennen; ausreichendes Gold prüfen, kein Negativsaldo oder Gratis-Ausrüstung. Auch andere modellierte Käufe und Reise-/Versorgungskosten auf einfache Buchungsinvarianten prüfen. Aufträge sollen freiwillig und einfach zu benutzen bleiben. |
| WIRT-GPT-04 | Hoch | Der Arbeitszyklus modelliert unterschiedliche Gildenfamilien überwiegend als einheitliches Kampf-/Zeitband um das PC-Level. Für gemeinsame Kalibrierung aktuelle F/E-Familien und tatsächliche Gebietsgefahr berücksichtigen, nicht wieder eine versteckte Spielerlevel-Skalierung der Quests. Culls, Bring/Delivery, Escort und weitere tatsächlich vorhandene Familien nach Ziel, Begegnungsmix, Strecke, Zeit, Ressourcen und festem Lohn/XP unterscheiden. Risikoreiche Lieferungen dürfen mehr lohnen als ungefährliche, aber nicht pauschal wie reine Kampfaufträge. Mit Quest-, Reise- und Tactical-Schnittstellen abstimmen, keine zweite Questengine und keine neue vollständige Questforschung im Korrekturauftrag. |
| WIRT-GPT-05 | Mittel | `market.mjs`: Schlüssel basieren in der Versuchsfassung teilweise nur auf Tier/Periode/Variante und Katalog/Losrang bzw. Regionalwahl auf PC-Rang oder Klasse. In der produktiven Zielarchitektur stabile orts-/händler-/perioden-/kampagnengebundene Identitäten, gekaufte Einzelstücke bleiben gekauft. Spielerprofil darf Auswahl/Anzeige und Entscheidung beeinflussen, nicht heimlich den physischen Warenbestand erzeugen. Rangschloss als Angebots-/Zugangsregel prüfen, keine automatische neu gewürfelte Ware bei Rangaufstieg. |
| WIRT-GPT-06 | Mittel | LE ist ein vereinfachtes 1:1-Rotationsmodell ohne echte taktische Entscheidungen, Kampfeffekte und mehrere Gegner. Preis-/LE-Verhältnisse und vermeintlich wirkungslose Effektkombinationen nicht als endgültig erwiesene Balancefehler behandeln. Insbesondere *Counterweight* und *Last Light* nicht allein aufgrund aktueller Modellrotationen entfernen; mit tatsächlicher Mechanik, zukünftigen Builds und taktischen Messungen abgleichen. Rüstungs-/Schildpreise und Aufschläge nach Rang, Platz, Qualität/Stärkeklasse sowie situativer Nutzung erst gemeinsam bestimmt; nicht jede Preisreihe zwanghaft pro LE identisch machen. |
| WIRT-GPT-07 | Mittel | `strategies.mjs · gruppe` nennt einen Begleiter; Fachplan spricht von zwei und einem Drittel Anteil. `party_share: 0.33` zieht bloß rund ein Drittel des Gildenlohns ab, die Kampf-/Beute-XP-Teilung wird nicht entsprechend gebucht. Primär Solo, ein und zwei echte Gefährten, größere Gruppen offen; tatsächliche Empfänger, Aufgabenpersonen-Ausnahme N1, gebuchte Gold-/XP-/Beuteanteile und gruppenspezifische Ressourcen-/Kampfkraft aus gemeinsamen Schnittstellen übernehmen. Keine fiktive NPC-Ökonomie. |
| WIRT-GPT-08 | Hoch (Bericht) | „Kein Lauf erreicht E“ gilt nur für den maschinell extrahierten Bestand. [User31 .289, Snapshot 02](../../testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md) belegt als separat dokumentierter, nicht roh verfügbarer historischer Lauf L16/E, 123 Eingaben, 867 Gold, Tag 5, echte Klassenevolution. Originale bewusst nicht auf Git; nicht nachträglich erraten, nicht doppelt zählen oder als .311-Kalibrierung verwenden. Grenzen der Tempo-/Kalenderaussagen präzisieren: G1-Vergleich (wenige KI vs. alte persönliche Tests) ist keine isolierte Kausalprobe. |

### Designentscheidungen U1–U13 für den Folgeauftrag

| ID | Empfohlene Richtung zur Übernahme |
|---|---|
| U1 | b: freiwillige attraktive Ausrüstung, Lernquellen, Anfertigungen und Reiseziele. Überschuss ohne Käufe akzeptabel; keine Zwangssenken, Vermögensskalierung, Verschleiß. |
| U2 | c: F zügig, E beobachten; D/C später besonders interessante Spielphasen. Ist-Daten und gemeinsame Simulation vor endgültigen Zielwerten. Kein persönlicher Langtest als Blocker für das Laborfundament. |
| U3 | b: angemessene Aufschläge nach Stärke, Platzgruppe und Rang; situative Wirkung, Seltenheit und Kaufkraft berücksichtigen; noch keine Zahlen freigeben. |
| U4 | W2/W8: Tendenz, hochwertige Rüstung/Schilde ebenfalls stärker als Investition zu bepreisen, nicht Waffen pauschal verbilligen. Erst echte Kampfdaten bewerten. |
| U5 | b: konsistenter gemeinsamer wirtschaftlicher Rangrahmen, in dem Lohn, XP, Beute, Ausrüstung und Kaufkraft zusammenpassen; nicht zwangsläufig derselbe Multiplikator für jede Preisreihe. D-Tabelle vor D-Freigabe; B–S nur extensibel. |
| U6 | b: Dörfer Grundversorgung / einzelne Traditionen, alle Standard-Grundarten ab Kleinstadt; größere Städte zusätzlich breitere und hochwertigere Ware. Grundsortiment in größeren Städten **nicht** entfernen. Sichtbare Standardläden und Atlas-/HUD-Warenübersicht, seltene Fundstücke auch in Dörfern. |
| U7 | b: echte regionale Spezialisierung und seltenere Spitzenware, regionale Angebote an den Ort binden (WIRT-GPT-05). Keine Pflicht-Heimatregion je Klasse. |
| U8 | c: Grundsortiment eigener Rang, gelegentliche begründete Angebote des nächsten Rangs über Meister, Reisehändler, Auktionen. Anlegen frei, auch höherstufige Beute/Geschenke. Nicht den gesamten Weltmarkt nach PC-Rang neu erzeugen; Zugangs-/Verfügbarkeitsregel getrennt vom Bestand. |
| U9 | b: Auftragsanfertigung, vor allem größere Städte, Wahl von Grundart/Qualität/ggf. Effekt, nachvollziehbare Zeit und Materialanrechnung. Anzahlung nur so weit nötig, einfache Kasse, sichere Restzahlung. 0,5–2 Tage sind Kandidaten, nicht endgültige Dauer; zukünftiges eigenes Handwerk separat. |
| U10 | b, optional getrennt: Wochenauktionen je geeigneter Hauptstadt, versetzte Termine, transparenter Katalog und feste simulierte Gebotsobergrenzen; keine komplexe NPC-Börse. Nicht jeder F-Spieler muss eine Auktion erleben. Kalendertakt und Reise-/Warteaufwand erst gemeinsam bewerten; keine künstliche Verkürzung als Pflicht. |
| U11 | b: deterministische Reisehändler mit wenigen nachvollziehbaren Routen/Halten, echte Weltlage hat Vorrang. Takt als Kandidat, kein vollständiger Fahrplan-Overhead. |
| U12 | nicht vorschnell a: erst echte Engine-/Tactical-Prüfung (WIRT-GPT-06); nachweislich nutzlose Kombinationen entfernen oder sinnvoll korrigieren, nicht nützliche zukünftige Builds ausschließen. |
| U13 | b: Werkzeuge zusammen unter `avereth-engine/tools/sim`; gemeinsame Runner-/Seed-/Szenario-/Ergebnisinfrastruktur mit Tactical und Reise, getrennte fachliche Modelle. Eigener kleiner Werkzeugtest, keine langen Simulationen in der Release-Suite. |

### Bewertung und Abschluss

Architektur 8/10, Wirtschafts-/Datenanalyse 9/10, Handelskonzept 9/10, aktuelle Simulationsaussagekraft 6/10, langfristiger Nutzen 10/10 (qualitative GPT-Bewertung). Kein Anlass für eine zweite breite Forschungsrunde. Die Handelsrichtung ist deutlich weiter als die Aussagekraft der konkreten Balancezahlen. Gezielte Prüfung und Korrektur der Befunde; bei Bedarf kleine reproduzierbare Proben oder klar benannte Umsetzungspflichten im korrigierten Fachplan. Keine erneute Vollauswertung, keine große Matrix und keine endgültigen Preis-/Progressionsänderungen. Produktarbeit und Integration bleiben gesonderte Aufträge.

### Stellungnahme

Die Prüfung der Befunde, die Korrekturen und die Gegenproben stehen in [06 · Stellungnahme zum GPT-Review](06_STELLUNGNAHME_GPT_REVIEW.md). Der korrigierte [Fachplan](05_FACHPLAN.md) übernimmt U1–U13.
