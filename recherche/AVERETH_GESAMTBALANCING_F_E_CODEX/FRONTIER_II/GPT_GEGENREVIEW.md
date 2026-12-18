# Frontier II – unabhängiger GPT-Gegenreview · Fährte

**18.12.2026 · Urteil: GO für einen isolierten persönlichen F/E-Spieltest mit dokumentierten Vorbehalten. Kein allgemeines Balance-GO, kein automatischer Merge und keine Installation.**

## 1. Referenzen und Umfang der Prüfung

Remote vor der Prüfung: main `f1d5757a864d65ddba132e6b983098d54f811728`; A0 .314 `10653b2d6259a4f5f8efd0e5dc161f60a11a3115` (experiment/211-openrouter-helper-single-runner); gemeinsames Lab `9762b0ab85832183b5e9858ae88ba5c685b2045e`; Frontier-Experiment `b0d313427f8db33b6171e3ee629811f0e1987e3c` (experiment/gesamtbalancing-fe-codex). Eingefrorene Regeln und Produktquelle `386d95cb0c2079be7e0b89f6032cd8efddfa7bde`; Roharchiv `7663d93bc48f428dc4e7bb12106b6f0ae993035a`.

Prüfgrundlage: [Folgeauftrag](../FOLGEAUFTRAG_BALANCEPATCH.md), [Abschluss](README.md), [Holdout](HOLDOUT.md), [Archiv](ARCHIV.md), [Reproduktion](REPRODUKTION.md), [technische Abnahme](ABNAHME.md), [Befunde](BEFUNDE.md) und vertiefende Kampf-, Brett-, Passiv-, Handels- und Dungeonberichte. Unabhängige parallele GPT-Prüfungen haben Originalarchive, den tatsächlich ausgelieferten Patch und ausgewählte Mitwirkungspfade des Produktcodes geprüft. Keine externen Modellaufrufe und keine neuen großen Simulationsreihen. Die vollständige Release- und Host-Suite wurde nicht erneut ausgeführt; die Testprotokolle sind die Implementiererevidenz.

## 2. Forschungsauftrag quantitativ erfüllt

| Phase | Einzelkämpfe | Ketten/Dungeons | Karrierejobs |
|---|---:|---:|---:|
| Screening | 43.728 | 0 | 1.200 |
| Hauptvergleich | 80.400 | 4.608 | 2.400 |
| Optimierung | 27.720 | 1.440 | 1.662 |
| Technische Nachprüfung | 0 | 0 | 128 |
| Holdout | 51.264 | 5.952 | 2.592 |
| **Summe** | **203.112** | **12.000** | **7.982** |

223.094 gültige Runnerjobs aus 40 vollständigen Reihen, 6.175,301 Sekunden / rund 103 Minuten gemessene reale Runnerzeit bei vier Workern. 8.352 Ketten und 3.648 Dungeonläufe. 3.360 Jobs der drei unvollständigen Erstversuche werden nicht eingerechnet; die 128 gezielten Nachprüfungen in der Summe sind keine zusätzlichen unabhängigen Karrierepersonen. Alle drei Richtbereiche (150–300 Tsd., 5–12 Tsd., 4–8 Tsd.) sind erfüllt. Frontier I: 8.422 Jobs, also etwa 26,5-fache Jobzahl. Kein direkter Vergleich der Modellkosten oder Denktiefe anhand der Runnerzeit möglich.

**Eigenständig geprüft:** alle 40 archivierten Fall- und Plandateien gelesen und Jobzahl aus Fällen × Varianten × Wiederholungen rekonstruiert. Die 13.620 unterschiedlichen Starttupel (Seedbasis, Paar, Wiederholung) werden über Varianten und Einstellungen absichtlich wiederverwendet; die vier in ARCHIV.md erklärten übergreifenden Paarungen sind nachvollziehbar. Aus V_regular, V_novice, V_roles, V_chain, V_single und V_deep wurden insgesamt 18.336 Ergebniszeilen aus Original-GZIP-Dateien gelesen, SHA-256 verglichen, eindeutige Schlüssel und Status sowie Seedpaarung geprüft. V_novice wurde zusätzlich separat nachgerechnet. Kein vorgetäuschtes Gesamt-N unabhängiger Menschen. Kein Vollabruf sämtlicher 223.094 Ergebniszeilen.

Die 12 Screeningpakete und drei Hauptkandidaten plus anschließende gezielte Einzelentnahmen erfüllen den angeforderten Kombinationsansatz. Vor dem Holdout waren die endgültigen Regeln und Fallgruppen publiziert; technische Runnerfehler wurden danach getrennt korrigiert und betroffene Reihen ersetzt. Der dokumentierte gemeinsame Engine-Kontrollarm „Produkt“ dient dem Vergleich .314; er ist nicht gleichbedeutend mit einer vollständigen Wiederholung jedes Falls auf dem historischen Installationspaket. Die historische Brücke prüft 96 Kämpfe und zwölf Laufbahnen in ausgewählten Feldern. Die 396 Vergleichsfälle mit der aktiven Fährte-Engine (je ein Seed) sowie die erneuten betroffenen Prüfungen sind die geeignete Produktbrücke. Neue Seeds prüfen Übertragbarkeit innerhalb desselben Modells und der definierten Agentenpolitiken, nicht die tatsächliche LLM-Narration oder menschliche Zufriedenheit.

## 3. Fachurteil und Prioritäten

### GPT-F2-01 – Frühes F: wesentliche Zielabweichung, für den persönlichen Test beobachten

Regulär erreichen in allen drei Armen fast alle Figuren L29 (Fährte 192/192, .314 192/192, Frontier 191/192 mit Reload). In F spart Fährte gegenüber .314 5.767 Weltminuten Brettwartezeit, gegenüber Frontier 5.351; gegenüber .314 +4,1 Eingaben, gepaarter Bereich −1,7 bis +9,9. Gegen Frontier −374 aktive Weltminuten, die Eingabedifferenz bleibt unsicher. Der bessere Zugang zum Brett ist belegt, ein generell schnellerer F-Aufstieg nicht. In Lern- und Risikoprofilen fällt F in Eingaben klar länger als .314 aus.

Die unabhängig nachgerechnete Anfängerreihe V_novice hat 96 gepaarte Starts je Arm; alle drei schaffen den ersten bezahlten Auftrag. Fährte erreicht L15 37-mal und L29 30-mal, .314 58/54, Frontier 52/42. Fährte: 59 F-Tode sämtlich am Einsatzort gegen stärkere Gegner, davon 45 mit Levelabstand ≥4, nur ein Tod bis L3. 18 Water Shade, 15 Gale Spirit; L29 Warrior 7/32, Mage 18/32, Rogue 5/32. .314-only 32 und Fährte-only acht L29-Erfolge; Differenz −25 Prozentpunkte. Das Risiko verlagert sich hinter den leichten ersten Auftrag.

**Einordnung:** Das ist ein valider Stresstest, keine prognostizierte Todesrate echter Spieler. Das L0-Profil nimmt keine Ausrüstungskäufe/Flucht/Reload vor und nutzt Zufallsaktionen. Der Laborwähler ([loop.mjs, L98–106](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/386d95cb0c2079be7e0b89f6032cd8efddfa7bde/avereth-engine/tools/sim/adventure/loop.mjs#L98-L106)) filtert nach unterer Stufengrenze bis zur Reichweite und sortiert nach gewünschtem Stufenmittelpunkt und Auszahlung; er interpretiert die Textwarnung nicht. Der aktive Produktcode `src/v4/guild.js:443–449` zeigt gemeldete Levelspanne und mögliche Gruppengröße, warnt ausdrücklich bei einer bereits höheren Mindeststufe. Es ist nicht erwiesen, dass diese Hinweise für Menschen schlecht verständlich sind; ebenso wenig, dass sie das Risiko zuverlässig lösen.

Für den persönlichen Test kein neuer Zahlenpatch vorab. Auf natürliche Auswahl, Ausrüstung, Rast und Ausweichmöglichkeiten achten, vor allem nach dem ersten Aushang. Bei realer Wiederholung zuerst Auswahl-/Warnkommunikation und lokale Brettmischung gezielt prüfen, statt flächendeckend Gegner herabzusetzen oder eine neue große Balancingrunde zu starten. Allgemeine Freigabe offen.

### GPT-F2-02 – Taktischer Kampf und E-Gegner: deutlicher Fortschritt, situative Schwächen erhalten

Im 4.608 Kämpfe je Arm umfassenden Rollenvergleich Fährte 3.772 Siege vs 3.714 Frontier und 2.793 .314. Der große Gewinn ist gegenüber der alten Produktkontrolle, gegenüber Frontier nur +1,26 Prozentpunkte. Neue Startsets sind echte Alternativen, nicht bloß Namen: Warrior Cleave+Guard vs Cleave+Storm Step beim langen Pass 0/64 vs 64/64 Siege, bei kurzer Distanz beide 64/64. Rogue Fan+Twin Fang vs Fan+Evasive Step bei frühen Banditen kurz 61 vs 42 Siege, lang 31 vs 38. Der gemeinsame Nebenaktionsplatz macht Schutz, Schritt und Trank zu einer Entscheidung. Kritquellen und Mehrfachangriffe sind differenziert begrenzt.

E enthält bei regulären Fährte-Figuren 560/1.424 Ortskämpfe mit Gegnern ab L22 (.314 0/898), 32 Fluchten und zehn Tode. 148/192 steigern mindestens eine Starttechnik auf Proficiency 2 (Frontier 109, .314 88). Das erfüllt den Ausbau der Entwicklung besser als bloße XP-Beschleunigung. Die Verlängerung der aktiven Weltzeit gegenüber Frontier erklärt sich allerdings größtenteils durch Wachdienste, nicht automatisch durch abwechslungsreiche menschliche Spielzeit. Gegen .314 bleibt E kürzer: −12,1 Eingaben [−16,6;−7,6] und −5.433 aktive Weltminuten [−6.374;−4.493]; aus Checkpoints der Rohdaten unabhängig nachgerechnet. Das Ziel F kurz/E länger ist insgesamt nur teilweise erreicht.

Vorbehalte: frühe zwei Banditen 105/384 Tode vs 86 Frontier; stark situative Mage-Nachteile gegen körperlichen Druck (Elitebär + Wolf nach Rast 17/64 Siege, alle 33 verbleibenden Tode Mage). Umgekehrt sind einzelne offene/überraschend begonnene Bosslagen fast trivial (574/576 und 576/576 Siege auf der geprüften späten Stufe). Dies sind keine allgemeingültigen Klassenquoten. Im Test Gefahreneinschätzung, Handlungsbudget und tatsächlich verwendete Techniken bewerten, keine Gleichmacherei.

### GPT-F2-03 – Passive und Builds: technische Wahl erreicht, praktisch noch wenig Konkurrenz

122/480 Kernfiguren lernen Rare (Frontier 294), 444/480 haben eine nachgewiesene lokale passive Wirkung; nur fünf volle Slotbelegungen und kein natürlicher Tausch. Legendary nicht beobachtet. 21/32 Magiern im Lernprofil begegnet das gleiche Rückerstattungsmotiv doppelt. Die striktere Seltenheit ist nachvollziehbar, aber vier Plätze sind noch keine häufig wirksame Entscheidung. V_choices trennt Annahme/Verzicht sauber; offensive und defensive Präferenz führen fast nie zu einer anderen Laufbahn. Behauptung umfassend etablierter Buildvielfalt nicht gedeckt. Ausreichend als Basis für natürliche Tests und spätere Ergänzung mit neuen Rängen. Kein künstliches Erzwingen von Rare-/Slotfüllquoten.

### GPT-F2-04 – Wirtschaft: früher Engpass verbessert, späte Kaufgelegenheiten begrenzt

24 G bei gewöhnlichem F-Trank mit 16 % Max-HP (Nebenaktion) statt Frontier-I-48 G. Vor L8 sinken in regulärem Fährte nur 5/192 unter 10 G (.314 46, Frontier 27). Die Kaufkraft sperrt den Einstieg seltener. In zwei normalen Märkten könnten 288/288 Zielankömmlinge eine passende Meisterware zu 1.480 G nach Rücklage bezahlen, das lokale Angebot fehlt jedoch. Nur 13/192 reguläre Figuren kaufen noch ab L22 Ausrüstung; Endgoldmedian 3.360. 192 gekaufte Bücher im Lernprofil, 186 gelernt, 78 Techniken eingesetzt; Light Mend wird durch die Taktik unvollständig bewertet. Viel Gold allein ist kein Bug; die räumlich verfügbaren attraktiven Entscheidungen sind das Thema. Nicht vor dem Spieltest pauschal Preise erhöhen oder Gold künstlich entfernen. Erwerb, Wirkung und persönliche Motivation beobachten.

### GPT-F2-05 – Dungeons und Begleitung: Fortschritt in Ketten, keine allgemeine Dungeonbalance

In der festgelegten Vierer-Kette 593/768 Abschlüsse vs Frontier 587 und .314 400, alle 69 Fährte-Tode solo ohne Rast. Bei echtem bezahltem Glimmerdeep-Auftrag 486/768 Auszahlungen mit Flächenset vs 487 und 494; Solo-Rogue je 21/128 Auszahlungen in beiden Sets. Auf tiefer Ebene tatsächlich nur drei gemeinsame Eintritte von 96 geplanten Begleitungsstarts, daher keine belastbare Zweiergruppenbalance dort. Begleitung im regulären Karrierevergleich +92 Eingaben bis L29 und 16 statt 15 Tode, kein eindeutiger Gesamtschutzgewinn. Lokaler Nutzen in schweren Räumen und Nettofortschritt auf langen Wegen sind getrennte Fragen. Spätere tiefe Dungeons, Gruppen und Schlachtfelder nur bei ihrer wirklichen Einführung wieder vertieft untersuchen.

## 4. Technische Abnahme – echte Produktidentität

**Selbst nachgewiesen:** Archivierter `Frontier-II.patch.gz` aus dem Releaseverzeichnis am Archivcommit; komprimierter und entpackter SHA-256 geprüft (entpackt `4a42cce4df0728a85fe0848a04adc3db6a2c3cfc17132eae551034ed335ca3de`). Alle 68 bereits vorhandenen betroffenen Dateien aus A0 .314 am exakten Commit geladen, Blobidentitäten geprüft, Patch sauber mit `git apply --check --whitespace=error` und anschließend tatsächlich angewandt. Alle 73 resultierenden Datei-SHA-256 stimmen exakt mit `CHANGES.txt`. Keine Laborarchive/-runner im Patch. Dies ist eine Prüfung der tatsächlich betroffenen Dateien, keine vollständige Rekonstruktion des gesamten ZIP. Der Experimentalbranch selbst ist kein installierbares Produkt.

* GPT-FE-04: aktiver `src/v4/passive_insight.js:94–108,115–145` überspringt bereits protokollierte Motive (pending, angeboten, angenommen, abgelehnt) und kann die nächste passende Entwicklung wählen; Encounter-Schutz vorhanden. Positiv.
* GPT-FE-06: aktiver `src/v4/fe_market.js:22–29` lässt E-Quellen auch nach Rangwechsel bestehen und nutzt entdoppelte Händler-/Waren-IDs. Produkttest `tests/v4/stage_trade_routine.test.js:452–486` für Rangwechsel und Händlerrolle. Positiv.
* GPT-FE-07: eindeutiger A0-Patch, alle 73 Dateihashes bestätigt. Tests für die tatsächlichen zwei Startplätze, Krit pro Treffer und Fold/Edit, bezahlten Earth Ward mit einmaligem Steinverbrauch und Reload sowie expliziten Rare-Tausch sind vorhanden. Positiv.

**Zusätzliche eigene gezielte Testausführung:** auf dem unabhängig rekonstruierten aktiven Kandidaten mit Node 24.24.0 und den zusätzlich aus A0 geladenen Abhängigkeiten liefen `node --test tests/unit/frontier_ii.test.js` 4/4 sowie `node --test --test-name-pattern='E admission|Stable prices across rank access' tests/v4/stage_trade_routine.test.js` 2/2 grün. Diese sechs Fälle sind unabhängige Ausführung, nicht bloß Übernahme der Codex-Aussage.

**Aus archivierten Implementierertests, nicht erneut vollständig ausgeführt:** 1.097/1.097 aktive Produkt-Releaseprüfungen, 80/80 isolierte ST-Mock-Schritte, 166/166 Labortests; 396 mechanisch identische Falltypen (je ein Seed), nach technischen Runnerkorrekturen betroffene Dungeon-/Karrieregruppen erneut verglichen. Die Adapterreparaturen belegen Korrektheit unter dem kontrollierten Engine-/Simulationsvertrag, nicht fehlerfreie natürliche Modellreaktion. Keine Blockade aus den geprüften mechanischen Pfaden für den separaten Testkandidaten festgestellt. Die Kernkampfregeln wirken nicht ausschließlich in F/E; D/C werden deshalb nicht durch diese Abnahme balanciert.

## 5. Schlussfolgerung und nächste Entscheidung

**Empfehlung:** Fährte als einzigen vorbereiteten persönlichen F/E-Testkandidaten mit Vorbehalten akzeptieren. Nach ausdrücklicher Nutzerfreigabe den verifizierten isolierten Export/Patch verwenden, nicht das Labor mergen. Frische Kampagne (neue feste Habitate werden bei neuen Spielständen initialisiert), eigener Testchat, klarer Buildname bzw. SHA: der Test trägt weiterhin .314 im Manifest. Keine Pflichtklasse, Pflichtkäufe, geplante Mindeststufe oder künstliche Optimierung. Das natürliche Spiel ist gerade die bisher fehlende Evidenz. Besonders: erster/zweiter Auftrag, Verständnis der Gefahren, taktische Nebenaktion, subjektive Entwicklung/Belohnungen, freiwillige Käufe und später E.

Keine weitere breite F/E-Simulationskampagne nach diesem Test als Standard. Bestehende Rohdaten für die Ableitung möglicher gezielter Korrekturen nutzen; bei konkretem Fehler nur Rot/Grün und betroffene Szenarien, bei neuer Mechanik deren Wechselwirkung gezielt. Eine allgemeine erneute Balanceforschung erst bei substanzieller Systemerweiterung, insbesondere D/C, größeren Schlachtfeldern, Gruppen/Eliten, neuen Progressions- und Ausrüstungsmechaniken. Falls grundlegende Mechaniken schon früher geändert werden, entsprechende gezielte Absicherung. Der Nutzer entscheidet über Freigabe und Spielgefühl.

Frontier II nutzt eine vergleichbar ernsthafte Forschungsarbeit wie die Claude-Reihen, ergänzt diese durch konkrete neue Produktmechaniken und den aktiven Übernahmepatch. Die größere Claude-Grundlagenmenge und Frontier II beantworten unterschiedliche Fragen. Umfang erreicht, dokumentierte Zielkonflikte ausdrücklich nicht kosmetisch beseitigt. Keine Aussage über relative Token-/Modellkosten ohne Messdaten.

**Status:** unabhängiges GPT-GO für persönlichen F/E-Test; allgemeines Produkt-/Balance-GO ausstehend; D/C offen. Keine Produktänderung, kein Merge, keine Installation.
