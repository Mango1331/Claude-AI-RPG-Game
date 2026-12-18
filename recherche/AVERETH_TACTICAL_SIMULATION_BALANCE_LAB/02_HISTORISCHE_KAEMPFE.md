# 02 · Historische Kämpfe als Forschungsdaten

18.12.2026 · Die Erhebung lief automatisch mit [`werkzeuge/historische_kaempfe.py`](werkzeuge/historische_kaempfe.py). Sie liest nur, ohne Netz und ohne Modellaufrufe. Datensatz, Quellen, Deduplizierung und Feldbeschreibung: [daten/HISTORISCHE_KAEMPFE.md](daten/HISTORISCHE_KAEMPFE.md).

Alte Tests und Regressionserwartungen werden dadurch **nicht** reaktiviert. Die Daten sind beobachtete Situationen unterschiedlicher Builds, Spieler und Regeln, keine Sollwerte.

## 1. Umfang

- **Quellen:** 322 Dateien aus drei Beständen:
  - Dateibaum `testrun_10b`;
  - Archivstand `a4b83ba0` mit den Batch-Korpora 16–19;
  - Git-Historie `cedc7aef` mit den Serien vom 24.–28.11., der .282-Naturserie und Batch-Chats.
- **Begegnungen:** 1.038 Rohbegegnungen. 349 Duplikate wurden entfernt (kumulative Präfixe, Chat plus Export, Fortsetzungen). Es bleiben **689 Kämpfe** in 158 Kampagnen, davon 664 mit Kampfrecords.
- **Ären:** 294 Kämpfe vor .277 (mit First Strike), 353 in .282–.298, 39 in .305/.307. **Für .309+ (Ausrüstung mit Passiven) gibt es keine Daten.** E-Rang: nur 7 Kämpfe. 60 % der Kämpfe auf PC-Level 1–3.
- **Nicht verfügbar** auf `main`: die Originale von User31 (Tod am E-Boss), User34 und User35. Sehr frühe Batches unter .120 wurden wegen anderer Regeln nicht entpackt.

## 2. Was die Daten für das Labor bedeuten

| Befund (Datensatz §4) | Folge für Simulation und Plan |
|---|---|
| Sieg 92,5 %, Tod 3,9 %, PC-Flucht 7 Kämpfe. Tod steigt mit dem Levelabstand: 0–3 % bis gleiches Level, 6,8 % bei +1…+2, 20,8 % ab +3. Ebenso mit der Gegnerzahl: 97 % Siege allein, 55 % ab 4 Gegnern. | Echte Spieler wählen ihre Kämpfe. Die historische Todesrate ist keine Zielgröße für zufällige Begegnungen. Das Labor muss **Begegnungsauswahl** getrennt von Kampfqualität messen (Vorab-Einschätzung, [05 §2.2](05_FACHPLAN.md#22-policies-informationsstufen-und-profile-d3-d4)). |
| 26 Tode: 23 gegen ≥ 2 Gegner, 16 mit +3 Levelabstand. Gehäuft auf **Dungeonebene 1** in Slots mit einem L5-Gegner gegen PC L1–3: Old Crown `bones`, Mossback `scouts`, Glimmerdeep `beetles`. Magier 16 der 26. | Kandidaten für den Messkatalog der Baseline E3. Ob das gewollt gefährlich ist, entscheidet der Nutzer nach der Messung (Diskussion §5: „auch gefährliche F-Gegner“). |
| **Kein Tod nach PC-Hinterhalt**; in 14 Toden handelte ein Gegner zuerst | Eröffnung und Initiative gehören in die Szenario-Spezifikation. Der Kernpfad ohne `combatTurn` unterschätzt sie. Deshalb die Kreuzprobe Kern gegen Spielzug ([05 §2.1](05_FACHPLAN.md#21-gateway-und-engine-treue)). |
| **Flucht:** 26 Versuche, 8 gelungen. Alle 12 Versuche mit 15–20 % Chance (meist im Nahkampf gehalten) scheiterten. Von 10 Kämpfen mit nur fehlgeschlagener Flucht bei ≤ 30 % HP endeten 7 tödlich. Geflohen wurde nur nach dem HP-Absturz, nie zur Vermeidung vor dem Kampf. | Bestätigt T2 ([03](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md#t2--wann-sollte-der-spieler-fliehen)) unabhängig: späte Flucht ist die schlechteste Wahl, die Entscheidung gehört vor den Kontakt. |
| **Tränke:** Nur 20 Kämpfe begannen mit Trank im Inventar. Im gesamten Korpus gibt es **eine** Tranknutzung im Kampf. Kein gestorbener PC hatte einen Trank. | Tränke sind heute kein gelebter Teil des Kampfes. Profile brauchen einen Parameter „trägt/nutzt Tränke“. Ein „natürliches“ Profil rechnet ohne. Wie stark Tränke die Balance tragen sollen, ist eine Designfrage. |
| **Aktionen:** 85 % Angriff, 12 % Bewegung, 1,9 % Flucht, 0,8 % Defensiv-/Utilityskill. Defensivskills standen in 282 Kämpfen im Loadout und wurden in 7 eingesetzt. 9 von 10 gestorbenen PCs mit Defensivskill nutzten ihn im tödlichen Kampf nicht. Bei ≤ 30 % HP griffen die meisten weiter an (User 8 von 11, OpenRouter 18 von 31). | Grundlage für das **Fehlermodell** und die Kalibrierung der Profile. Reale Spieler liegen nahe `greedy`/`novice`. Ein „erfahrenes“ Profil liegt am oberen Ende, es ist nicht die Norm. Die Quellgruppen (Mensch, OpenRouter, Agent/Batch) werden getrennt kalibriert. |
| **Flächenangriffe:** Magier 38 % der Angriffe bei ≥ 2 Gegnern, Krieger 15 %, Schurke 10 % | Spieler nutzen Fläche deutlich seltener als die Prototyp-Policies. Das ist ein Kalibrierungspunkt für „natürliche“ Profile. |
| **Ressourcen:** MP/STA waren in keinem Tod die Ursache; Knappheit am Kampfende bei 9 Magierkämpfen | Ressourcen werden erst in der Begegnungskette relevant ([05 §2.5](05_FACHPLAN.md#25-begegnungskette-regeneration-und-gruppen)) |
| **Gegner:** 77 % Angriff, 21 % Bewegung. **Kein Gegner griff mehr als einmal pro Runde an.** Skills nur bei Personen-NPCs (10 Kämpfe). **Keine** Item-Nutzung, **Gegnerflucht in 3 von 664 Kämpfen**. Elite und Boss unterschieden sich nur über Werte. | Bestätigt [04 §1–2](04_GEGNER_MECHANIK_UND_VERHALTEN.md#2-reicht-das-für-langfristig-aussagekräftiges-balancing). **Erzählte Gegnerflucht ist selten (≈ 0,5 %).** Die Baseline „bis zum Tod“ entspricht dem echten Spiel weitgehend. Das Sensitivitätsband bleibt klein. |
| **User gegen OpenRouter:** Persönliche Tester kämpften riskanter (≥ +3 in 33 % gegen 8 %, Dungeon 63 % gegen 13 %, Todesrate 5,6 % gegen 3,9 %) | Zwei getrennte Kalibrierungsquellen. Persönliche Läufe zeigen Risikobereitschaft, OpenRouter-Läufe zeigen „vorsichtige Durchschnittsspieler“. |

## 3. Vergleichbarkeit

- Vor .277 gab es **First Strike**: Der PC begann fast immer. Initiative- und Eröffnungsfragen sind daraus nicht ableitbar. Für Aktionswahl und Ressourcennutzung bleiben die Daten brauchbar.
- `pp.trial.start/low` sind gerundete HP-Prozente. Die Start-HP wurden gegen den ersten Treffer validiert (453/453).
- Frühe Batchläufe (.120–.154) hatten andere Skills und eine andere HP-Skala.
- **Daten für .309+ fehlen ganz.** Situative Gear-Effekte lassen sich historisch nicht kalibrieren, nur simulieren.

## 4. Gegenfaktische Entscheidungspunkte

Der Datensatz nennt **15 Entscheidungspunkte** mit Datei, Begegnung und Runde ([Datensatz §5](daten/HISTORISCHE_KAEMPFE.md#5--entscheidungspunkte-für-kontrafaktische-simulation)). Darunter sind:
- Fluchten, die bei 15 % Chance scheiterten;
- ungenutzte Wards und ungenutzter Guard;
- die einzige Tranknutzung;
- ein Elite-Sieg mit 2 HP dank Passive.

**Nutzung:**
1. **Zustandsimport** in das Gateway aus `encounter.updated` (Kombattanten `fixed/current`, Bänder bzw. `line.x`, Reihenfolge) und dem gefalteten Spielzustand (PC-Bogen, Inventar, Seed, RNG-Zähler).
   - Für Builds ab .290 ist das mit A0 annähernd möglich und als „angenähert“ zu kennzeichnen.
   - Für ältere Builds braucht es den Original-Build.
2. Dann alternative Aktionen per Rollout bewerten (Informationsstufe L1/L2).

Ergebnis ist eine **simulationsabhängige Gegenfrage**, kein Beweis, dass eine reale Entscheidung falsch war (Diskussion §5). Nach dem korrigierten Fachplan nur bei Bedarf als gezielte Frage in E3, etwa für die Kalibrierung des Profils „natürlich“ ([05 §3](05_FACHPLAN.md#3-etappen)). **In dieser Forschung nicht ausgeführt.**

**Status:**
- Erhebung **vollständig geprüft** für die verfügbaren Bestände. Grenzen: fehlende Originale, sehr frühe Batches, kein .309+.
- Kalibrierung der Profile und Gegenfaktik: **offen**, eingeplant.
