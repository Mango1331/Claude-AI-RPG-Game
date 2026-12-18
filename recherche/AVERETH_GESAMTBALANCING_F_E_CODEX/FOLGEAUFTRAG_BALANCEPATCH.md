# Avereth – Frontier II: umfassende Kombinationssimulation und Balancepatch für den persönlichen Spieltest

## 0. Ziel und Auftragsart

Dies ist ein **großer, quantitativ belastbarer Balancing- und Implementierungsauftrag**, kein kurzer Korrekturpatch und keine vierte Grundlagenforschung. Die kreative Entwicklungsrichtung von Frontier ist gelungen, die bisherige Simulationsmatrix war aber ausdrücklich zu klein, um daraus bereits eine finale F/E-Balance abzuleiten.

Der Nutzer möchte zahlreiche unterschiedliche Mechaniken, Werte und **systemübergreifende Kombinationen** simuliert sehen. Ende ist ein begründet ausgewählter, vollständig implementierter, technisch abgenommener und reproduzierbarer **F/E-Balancepatch-Kandidat für einen persönlichen Usertest**, nicht nur eine weitere Studie oder eine Sammlung möglicher Verbesserungen. Das Ergebnis muss für einen unabhängigen GPT-Gegenreview und die anschließende ausdrückliche Freigabe zur Übernahme/Installation vorbereitet sein.

Die bisherige enge Begrenzung auf wenige Gesamtvarianten je Runde gilt für diesen Auftrag nicht mehr. Es bleibt bei Erkenntnisorientierung und einem vernünftigen Ende, aber nicht bei einer kleinen Stichprobe, die nur die Machbarkeit illustriert. Keine Produktänderung auf A0, kein persönliches ST-Profil, keine automatische Produktfreigabe. Keine kostenpflichtigen Provider- oder Modellaufrufe.

## 1. Verbindliche Ausgangsstände und Quellen

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game

Zuletzt verifiziert:
- main: `83363ebf5f273baa9dcef0da53d05d2d107932e4` (GPT-Gegenreview mit Modell-/Runnervergleich; dieser Auftragscommit folgt darauf).
- Reguläre A0 .314: `experiment/211-openrouter-helper-single-runner`, `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`.
- Gemeinsames Lab/Claude I–III: `experiment/adventure-simulation-lab`, `9762b0ab85832183b5e9858ae88ba5c685b2045e`.
- Frontier: `experiment/gesamtbalancing-fe-codex`, Quellstand `80c28745b31f0a24c78d55a233c315eb2bc5f7dd`, Archiv-HEAD `ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a`.

Prüfe zu Beginn aktuelle Remote-Stände und alle neueren relevanten Änderungen. Auf dem bestehenden Frontier-Experimentalbranch fortsetzen, sofern kein konkurrierender Auftrag läuft; die alten Commits, Referenzen und Rohdaten bewahren. Keine Nebenentwicklung auf A0.

Pflichtlektüre:
- `01_ARBEITSWEISE_GPT_CODEX.md`, `03_AKTUELLER_PROJEKTSTAND.md`, relevante Abschnitte des `02_DESIGN_KANON.md` und Registers.
- Vollständiger Frontier-Bericht in diesem Ordner, insbesondere `GPT_GEGENREVIEW.md` einschließlich GPT-FE-01–07, `VALIDIERUNG.md`, `ABNAHME.md`, `FE-combat.md`, `FE-passive.md`, `FE-econ.md`, `FE-orte.md`, `FE-technik.md`, `FE-telemetry.md`, `ATTRIBUTE.md`, `FE-original.md`.
- Claude Balancing I, II und III einschließlich aller Gegenreviews und der Kataloge; gezielt frühere Klassen-, Ausrüstungs-, Handels- und Progressionsforschung für tatsächlich verbliebene Designfragen heranziehen.
- Labor `tools/sim/fe/series.mjs`, `candidate.json`, `PROTOCOL.md`, Telemetrie und vorhandene Runnerkonfigurationen. Roharchive nur für benötigte Kontrollen laden; keine umfassende erneute Historieninventur.

Unterscheide die vier Referenztypen: Produktbaseline .314, historische Claude-Kombination A und A+K1 (Laborvergleiche, keine produktfertigen Builds), ursprünglicher Frontier und neue tatsächliche Kandidaten. Nutze dieselbe Engine-Autorität; keine zweite Simulationsmechanik, keine künstliche nachträgliche Anpassung von Ergebnissen.

## 2. Gleichgewichtiges Balancingziel – aus Spielersicht

Entwickle F und E als zusammenhängende Kampagne, nicht als getrennte Balance-Silos. Keine Gleichmacherei der Klassen, kein Spielerscaling der Welt, keine Optimierung auf eine globale Siegquote.

- **F:** schneller, verständlicher Einstieg; gut lösbare erste Aufträge und echte freiwillige Risikowahl, keine erzwungene Routine oder Todes-/Reload-Schleife. Zielrichtung: F bei vergleichbarer Spielweise mindestens nicht langsamer als .314 und möglichst merklich weniger Eingaben/aktive Zeit als Frontier; hierfür keine pauschale XP-Inflation oder triviales Brett. Ein schwerer bewusst gewählter Auftrag darf gefährlich bleiben.
- **E:** mehr interessante Entwicklung, qualitativ verschiedene Builds, neue Herausforderungen, sinnvolle Abenteuer- und Kaufentscheidungen. E soll erkennbar mehr Entfaltungsraum als F haben, nicht durch reine XP-Erhöhung verkürzt und nicht durch sinnloses Wiederholen künstlich verlängert werden. Höhere Weltstufen müssen tatsächlich vorkommen, aber die Welt darf sich nicht an die Figur anpassen.
- **Kampf:** Warrior, Mage, Rogue mit situativen Stärken/Schwächen. Auch ein klassengemischtes Set ist möglich und soll sich lohnen können. Gruppen, Elite und Bosse dürfen gefährlich sein; normale alte Gegner sollen mit Fortschritt leichter werden. Der Mage bleibt offensiv stark. Kein universeller Trefferwurf als automatische Konsequenz des Kritsystems.
- **Passive:** interessante, organisch verdiente offensive, taktische und defensive Entwicklungen. Frühe Ordinary als grundsätzlich guter Kandidat, aber keine zwangsläufig identische Belohnungsfolge pro Klasse. Rare/Legendary und die Vier-Slot-Wahl bleiben bedeutsam. Keine Belohnung durch bewusstes repetitives Farming.
- **Wirtschaft:** frühe Kaufkraft darf nicht das Spielen blockieren. E-Ausrüstung, besondere Waren, Unterricht und spielrelevante freiwillige Anschaffungen sollen erreichbar und nützlich sein. Kein erzwungener Goldverbrauch und keine pauschal immer höheren Trankpreise allein zum Abbauen eines Überschusses.
- **D/C:** Architektur und Rangübergang schützen; keine Behauptung, D/C sei bereits balanciert.

Keine verbindlichen künstlichen Zielquoten für Sieg, Tod oder Gold festsetzen. Für die eigenen Entscheidungen vor der Hauptsimulation plausible, messbare relative Ziele je Problemlage festhalten. Belege auch Zielkonflikte: bspw. weniger Tode bei mehr Flucht, stärkere Waffen bei weniger echter Herausforderung, früherer Rangwechsel bei weniger Skillentwicklung.

## 3. Zuerst technische und methodische Korrekturen

Abarbeiten und unabhängig prüfen: GPT-FE-04 (Prioritätslogik der Passivmotive einschließlich bereits verbraucht/abgelehnt/pending, kein Farming, einmal je Schlüssel), GPT-FE-06 (Ranggrenze der E-Waren und Zugang beim Aufstieg nach D; Angebotsverfügbarkeit versus Ausrüstbarkeit sauber trennen), GPT-FE-07 (saubere extrahierbare Produktintegration und aktive statt nur deaktivierte Abnahme). Behalte die durch Frontier korrigierten BAL-III-01 bis -05.

Rot/Grün-Nachweis für jeden konkret kausal reproduzierten Fehler. Prüfe, ob weitere echte Ursachen die Simulationspolitik, Messung oder Produktregeln verfälschen; korrigiere diese gezielt, aber ändere nicht im Nachhinein die alten Rohdaten. Trenne Referenzvergleich vor/nach unvermeidlichen Simulatorfixes.

Prüfe die tatsächliche Wirksamkeit der Ausrüstung/Passiven und bei prozentualen/bedingten Wirkungen gemeinsame Limits. Aktive und auf dem Save gesicherte Effekte, echte Skill-Quellen, RNG, Preview, UI/Freitext, Spielernachricht und Fold müssen denselben verbindlichen Mechanikvertrag verwenden.

## 4. Experimentierachsen und tatsächliche Kombinationen

Der konkrete Versuchsplan ist eigenständig zu entwickeln, vor der großen Matrix dokumentieren. Untersuche nicht bloß jeden bereits bekannten Hebel einmal isoliert. Nutze eine strukturierte Teilfaktor-/Paarmatrix, um wichtige Wechselwirkungen aufzuspüren, und anschließend echte kombinierte Kandidaten. Die folgenden Achsen bilden den Mindestrahmen; genaue Parametrierungen sind Versuchsentscheidungen, keine Nutzerfreigaben.

### A – Kampf und Aktionen
- Basisangriff/Ressourcenverbrauch, Trank als Nebenaktion, Trankwirkung und Vorrat; Guard als Hauptaktion versus konkurrierende sinnvolle Nebenaktion bzw. andere situative Schutzoption; Positionierung und Annäherung; vergleiche Alternativen, nicht gleichzeitig Gratis-Nebenaktionen.
- Storm Step, Heavy Slash, Cleave, Guard: mindestens Standard-, Einzelziel-, Anti-Magie- und Gruppenwahl. Thunderstone, Flame Lance, Arcane Wave, alternative Zauber; Twin Fang, Präzisionsangriffe, Evasive Step, Fan of Blades. Teste tatsächliche Skillwahl und ihr Gegenstück (verlorener Skillplatz), neue und alte Sets sowie bezahlte klassenfremde Technik. Ergänze bei Bedarf wenige besonders wertvolle Fertigkeiten oder Ausrüstungseffekte auf dem Experimentalbranch.
- Kritdesign: Technik-/Waffen-/Passivquellen, Chance/Faktor, kombinierter Hinterhalt, Multiplikatordeckel, Mehrfachschlag; ausgewählte Elite-/Bossphasen. Keine übergeneralisierte Magierabsenkung. Die alte A+K1 ist eine Kontrollvariante, keine kostenlose Produktregel.
- ATK/MATK, MDEF/WIL, PER und andere Attribute als budgleich verteilte alternative Builds, Gegnerkörperplan und moderater Levelgap. Verschiedene Stufen, gleichstufige und überlevelte Gegner, Distanz, Eröffnung/Hinterhalt, Ressourcen und Gruppen. Ziel: mechanisch unterschiedliche taktische Entscheidungen, nicht einfach höhere Werte.

### B – Fortschritt und Passive
- Variiere Erwerbsbedingungen und Auswahlmotivation für frühe Ordinary, Rare und spätere E-Disziplinen; Abbruch/Ablehnung und erneute andere Motive, Tausch bei vollen Slots, vorhandene Ausrüstung und Klassenmerkmale. Teste früh/spät, defensiv/offensiv/gemischt. Tatsächlich kausale Anwendung, potenzielle Anwendung und bloßes Vorhandensein trennen. Nicht automatisch passive Erfolgsquote maximieren.
- Untersuche XP-/Lohngewichtung für F und E, Aufgabenarten getrennt (Fang, Treiben, Jagd, tatsächliche Dungeon-/Zielaufgaben). Entfernungs- und Risikoeffekt, Warteanteil am echten Brett, interessante freiwillige Aufträge. Fang-/Treibabschläge nicht ohne Untersuchung auf dieselbe Logik reduzieren.
- E-Schwierigkeit und Progression gemeinsam: feste erweiterte Populationen und geeignete Aufgaben, unterschiedliche Rollen/Gruppen, sinnvolle neue Belohnungen, Proficiency/Evolution, Rangaufstieg. D/C nicht über Hochrechnungen abnehmen.

### C – Wirtschaft und Ausrüstung
- Trankpreise in mehreren sachlich begründeten Stufen (Original, moderat erhöht, Frontier-Wert), Ausrüstungspreise nach Rang/Qualität/Effekt, Verfügbarkeit und echte Marktrollen, regionale Kaufwege und Sparziele, Geld versus Lernzeit. Kaufbarkeit, Ausrüstung, Skill-Lernen, Einsetzbarkeit und tatsächliche Wirkung getrennt messen.
- Flexible Lehrangebote, darunter sinnvolle Optionen für Mage und nicht nur Frost Bolt (Schutz/Kontrolle/Bewegung als Kandidaten). Meisterstücke und freiwillige Sonderanfertigungen: nur implementieren, wenn sie im vorhandenen geschützten Architekturpfad sinnvoll erreichbar und in der Simulation belegbar sind. Keine hypothetischen Pflichtausgaben in Buchungen mischen.
- Kombiniere Geldzufluss, Tranknutzung, Ausrüstungsfortschritt und XP/Rang. Gerade die frühen Ausgaben und Levelgeschwindigkeit sind gekoppelt. Spätes E nicht durch pauschale Goldsenken lösen.

### D – Begegnungen, Dungeons und Welt
- Früh F: Banditen auf Straßen, eins/zwei/drei Gegner, Goblins/Wölfe, aquatische Gruppen, Geist/Fernkämpfer, typische offene F-Aufträge, riskante freiwillige Ausnahme. Normale, vorsichtige und offensive Spieler, auch Anfänger.
- E: gemischte Gegnerrollen, höherstufige feste Habitate, mehrere erworbene Builds, gute Vorbereitung und Vorbelastung, echte Rückzugsmöglichkeit, Elite/Bossphasen. Normale Gegner bleiben wirklich normal. Die Schwierigkeit darf nicht auf die Figur hochskaliert werden.
- Kurze und längere Kampffolgen, mit/ohne Rast und Tränke, solo/mit Gefährten, Ressourcen über mehrere Räume. Separat davon vollständige produktnahe Dungeon-/Auftragsläufe mit Zugang, Aufgabe, Belohnung und Rückreise, soweit bestehende Mechanik dies trägt. Burden/Ausrüstung/Beute nicht gratis simulieren.
- Eine anspruchsvollere späte Kontrollbegegnung muss zwischen plausiblen Builds unterscheiden können (kein reiner 100-%-Sieg- oder 100-%-Flucht-Test). Nutze trotzdem auch normale alltagsnahe sichere Begegnungen.

### Obligatorische Cross-Experimente (nicht nur Einzelhebel)
Mindestens diese Interaktionen am gleichen Seed und vergleichbaren Ausgangszustand explizit messen:
1. Skillset × Gegnerrolle/Distanz × Guard/Gurt.
2. Krit/Passiv/Ausrüstungs-Build × Gegnerabwehr × Mehrfachangriff/Hinterhalt.
3. Trankpreis × Trank-Aktionsslot × Kaufpolitik × frühes Risiko.
4. Fang/Treib/Jagd-Lohn und XP × Brettwahl/Rangtempo × Erwerb von Ausrüstung/Passiven.
5. E-Ausrüstung/Meisterware × E-Gegnerregion/-rollen × reale Technikentwicklung.
6. Solo/Gruppe × Rast/Trank/Skillset × tatsächliche Nettofortschritts- und Belohnungswege.

Es ist nicht nötig, das vollständige kartesische Produkt aller Werte zu rechnen. Nutze ausgewogene Screenings, gepaarte Sensitivitätsproben und echte Gesamtpakete. Zielgröße 12–24 ernsthafte kombinierte Regel-/Contentpakete im Screening zusätzlich zu den unveränderten Kontrollen; offensichtliche Fehlrichtungen dürfen anhand eindeutiger Vorprüfung verworfen werden. Verdichte auf 3–5 Hauptkandidaten, anschließend auf 1–2 ernsthafte Finalisten. Jede Kombination und jede Abweichung von diesem Rahmen nachvollziehbar begründen.

## 5. Verbindlicher Umfang und statistische Aussagekraft

Der Nutzer erwartet eine signifikant umfangreichere Matrix als Frontier I (7.452 Einzelkämpfe, 324 Ketten, 646 Karrierezeilen). **Nicht** erneut nach nur wenigen hundert Laufbahnen oder einer Handvoll Kampfzellen einen Balancepatch empfehlen. Plane für alle neuen Phasen einschließlich Abschluss-Holdout zusammen als Richtbereich:

| Versuchsart | Richtbereich neuer Runnerjobs |
|---|---:|
| Einzelkämpfe (Varianten × Szenarien × Seeds) | 150.000–300.000 |
| Ketten, Dungeon-/Mehrfachbegegnungen | 5.000–12.000 |
| Vollständige F/E-Laufbahnen und relevante kürzere Kontrollkarrieren | 4.000–8.000 |

Das ist ein bewusst größerer Arbeitsrahmen, keine Verpflichtung, die Obergrenze ohne Erkenntnisgewinn auszuschöpfen. Unterhalb des jeweiligen unteren Richtwerts nicht einfach ein globales GO erteilen: stattdessen konkret nachweisen, welche Hypothesen mit ausreichender Genauigkeit beantwortet sind, welche Abdeckung fehlt und warum zusätzliche Läufe keinen relevanten Entscheidungsvorteil bringen würden. Einen niedrigeren Umfang nur bei sachlich begründeter, dokumentierter Abdeckung oder bei einer echten Umgebungs-/Kontingentgrenze verwenden; kommt eine wesentliche Frage wegen einer Grenze zu kurz, Stand als unvollständig sichern und nicht als Endabnahme umdeuten. Keine reine Wiederholung gleicher, nicht informativer Zellen zur Erhöhung der Zahl.

### Mindestqualität der Haupt- und Abschlussmatrix
- Relevante Einzelkampf- und Kettenzellen in bestätigen­den Vergleichen im Regelfall mindestens 30 gepaarte Startseeds; 60–100 oder adaptive Erweiterung für knappe oder seltene Effekte (insb. Elite/Boss, Hinterhalt, seltene Passive, frühe Tode), bis die Entscheidung robust oder ihre Unsicherheit klar ist. In Screening zunächst kleine Pilotproben erlaubt.
- In Haupt- und Holdout-Laufbahnen pro Klasse und wichtigem Spielerprofil/Regelarm regulär 32 gepaarte Starts, in Kernprofilen 64, in seltenen Risiko-/Erwerbsfragen gezielt mehr. Im finale Holdout mindestens drei Klassen × vier echte Spielerprofile × relevante Regelarme (Produkt, Frontier, ausgewählte Finalisten; A+K1 zumindest dort, wo die historische Mechanikfrage geprüft wird). Das lässt ausdrücklich neue Holdout-Seeds und isolierte neue Szenarien neben den bekannten Kontrollfällen zu.
- Profile u.a. normaler Spieler/Sofortkäufer; vorsichtig mit Unterschied bei Auftragswahl; offensiv/riskant; speziellem Build oder Lern-/Sparziel folgend. Anfänger und Gruppe als zusätzliche gezielte Profile. Todespolitik getrennt: realer endgültiger Tod und Reload mit verlorener Weltzeit/Eingaben. Nachspielen bis L29 und nachvollziehbare Markierung eines Überschreitens nach L30; nicht als D-Balance zählen. Für kurze Früh-F-Proben Start-L1 plus weitere betroffene Stufen. Ziel nicht unbedingt erreichen: Abbrüche als Ergebnisse zählen.
- Stadt/Region und Marktverfügbarkeit variieren (mindestens mehrere tatsächlich passende Standorte und einmal ohne garantierten Meister); reale Gildenaufträge und Laborersatz getrennt. Regionale Gefahr und individuelle Gegnerstufen nicht anpassen. Kontrolliert vorgegebene synthetische Builds nur zulässig für isolierte Wirkungsnachweise, nicht zum Nachweis realistischer Erwerbbarkeit.
- Vergleiche innerhalb desselben Falls/Profil/Seeds, ohne zu behaupten, gepaarte Varianten seien unabhängige Stichproben. Neue Zufallswürfe können Pfade verschieben. Gib Nenner, Paarübergänge, Streuung/Quantile und passende Unsicherheitsbereiche für zentrale Quoten an. Unterscheide kleine Differenzen von belastbaren Effekten; keine scheinpräzise Rangfolge bei Rauschen. Wenn unterschiedliche Szenarien/Seedbasen aggregiert werden, begründe Gewichtung und Aussagegrenzen. Modelle der Spielentscheidung dürfen keine künftigen Würfe oder verborgenes Wissen verwenden.
- Vordefinierte Bestätigungsfälle, Profile, Seedbasen und Auswertungsregeln vor Auswahl des Abschlusskandidaten festlegen. Holdout nicht zur laufenden Optimierung nutzen, danach keine stillschweigende Anpassung. Bei einem belegten Fehler gezielt korrigieren und die betroffenen unabhängigen Bestätigungsfälle nachprüfen.

## 6. Ablauf, Effizienz und Abbruch

1. **Phase 0:** Relevante Befunde korrigieren, vereinheitlichte Produkt-/Frontier-Kontrolle, tatsächlichen Code- und Messstand prüfen. Arbeits- und Versuchsplan mit Hypothesen, Matrix, Zielumfang, Prüfungen und grobem Laufzeitbenchmark sichern.
2. **Phase 1 – Screening:** breite Einzelfaktor-/Teilfaktormatrix plus systemübergreifende Kombinationen. Keine neue Grundlagenforschung in bereits beantworteten Fragen. Nutze reale Mechaniken und kennzeichne synthetische Wirkungsproben. Verwerfe schlechte Richtungen mit Beleg.
3. **Phase 2 – Hauptsimulation:** 3–5 kombinierte Kandidaten mit vielen einheitlich gepaarten F/E-Kämpfen, Ketten und vollständigen Laufbahnen je Profil. Separate Metriken und geeignete Kontrollfälle; die besten 1–2 verbessern.
4. **Phase 3 – finale Optimierung:** gezielte weitere Kombinationen/Sensitivität für ungelöste Kernfragen (F, E-Schwierigkeit, Buildvielfalt, Passive, Wirtschaft). Weitere neue Konzepte nur bei konkreter Lücke. Anschließend den Kandidaten und Abschlussmatrix einfrieren.
5. **Phase 4 – Holdout und technische Abnahme:** neue Seeds und neue Szenarien, Produkt/Frontier/Finalist(en), kein Nachoptimieren am Holdout. Gezielt die Schutzfunktionen und aktive Kandidatenmechanik prüfen. Ein konkreter technischer Korrekturpunkt mit geeigneter Nachprüfung erlaubt.

Keine automatische Endlosoptimierung. Wenn ein begründet guter Kandidat die Zielrichtung und Mindestabdeckung erreicht, aufhören. Wenn wichtige Ziele nach großen Versuchen nicht erreichbar sind, Zielkonflikt zeigen und den besten Testkandidaten mit Vorbehalt liefern, statt Zahlen kosmetisch zu korrigieren oder Freigabe zu behaupten. Keine pauschale neue Matrix nach jeder lokalen Korrektur.

**Rechenleistung:** Nutze den vorhandenen Runner parallel mit einer anhand kurzer Benchmarks sinnvollen Workerzahl, begrenzt durch verfügbare CPU, Speicher und stabile Archivausgabe. Claude III verwendete überwiegend vier, teilweise zwei Worker; Frontier I vier. Parallelisierung kann Laufzeit sparen, ersetzt aber keine größere Evidenzbasis. Starte unabhängige Serien kontrolliert parallel nur bei realem Vorteil, getrennte Ausgabepfade und feste Sourcecommits; keine konkurrierenden Produktwrites. Vermeide kostspielige zusätzliche Modell-/Agentenaufrufe für triviale Arbeit oder je Seed; der lokale Simulator braucht keine externen LLM-Aufrufe. Nutze gepaarte Seedreihen und schon vorhandene Rohdaten für Fragen, die damit belastbar beantwortet werden können.

Je Etappe sauber committen und auf den Experimentalbranch pushen; Remote-HEAD überprüfen. Speichere Configs, Rohdaten, Checksummen, Engine-/Content-/Runnerstand, Zeit, Jobs und Workers je Reihe. Trenne Simulationsdauer von Modellarbeitszeit und Tests, soweit messbar. Checkpoint bei Limitunterbrechung mit abgearbeiteten Zellen, verbleibenden Fragen und nächstem Befehl. Bewahre historische Daten/Commits, kein Überschreiben bereits archivierter Reihen.

## 7. Auswertung und Auswahl des Balancepatches

Bewerte nicht ausschließlich Siegquoten und nicht über eine undurchsichtige Gesamtpunktzahl.

- Kampf: Sieg/Flucht/Tod, Kampfaktionen, Schaden und Spitzen (Einzelhit und Gesamtaktion), erlittene Treffer, HP/MP/STA, Tränke bedacht einsetzen, Bewährung gegen unterschiedliche Rollen, Skill-/Guard-/Nebenaktionsnutzung.
- Passive: erhaltene Angebote/Qualität, Erwerbsbedingungen, Level, Entscheidungen und Slot/Tausch, tatsächliche Auslösung und soweit isoliert messbar Wirkung; häufige erste Motive und unnütz bleibende Passive, Legendary als selten.
- Wirtschaft: nachvollziehbare Zahlungen, Preise, Ausgaben und freiwillige Kaufalternativen, finanzielle Engpässe (early/late F/E), tatsächliche Kauf-/Lernzeit, regelkonforme Verfügbarkeit, Meisterstücke und erreichbare Builds, Goldreserve statt bloßer Nominalsaldo.
- Charakterentwicklung: F/E getrennt, Level-/Rangübergänge, gesamte Welt- und aktive Weltminuten/Wartezeit/verlorene Zeit, Eingaben, tatsächlicher Fähigkeitsfortschritt und Ausrüstung. Nicht als gemessene reale menschliche Spielzeit ausgeben.
- Abenteuer: Aufgabe, Gefahr, Kampf am Ort/unterwegs, Rückzug, Reise, Rast, Gruppenvergütung, Beute, Dungeonbelohnung tatsächlich gebucht, unmittelbare und langfristige Entscheidung. Zahlen je Profil/Klasse/Phase; Unterschiede zwischen tatsächlicher Produktwelt und Laborkonstruktion.
- Spielerperspektive: konkrete Entscheidungen und Alternativen, Fortschrittsgefühl, abwechslungsreiche Herausforderung, sichtbare Krits/Passive, Frustrationsrisiken, verständliche Anzeige. Simulation misst keine menschliche Freude.

Ergänze zu den erfolgversprechenden Kombinationen Ablations-/Einzelgegenproben, damit nachvollziehbar ist, *welche* Hebel die Verbesserung tragen. Bei mehreren guten, aber unterschiedlichen Kandidaten Zielkonflikte darstellen. Wähle einen klar benannten empfohlenen Abschlusskandidaten, alternative Option nur wenn wirklich sinnvolle Nutzerentscheidung besteht.

## 8. Produktfähiger Experimentalpatch und Abnahme

Am Ende muss ein tatsächlich aktivierter, installierbarer Testkandidat bereitstehen – keine zweite Engine, keine bloß auf Laborparameter gewonnene Balance. Trenne Laborkonfigurationen, Archivdaten und historische Claude-Kontrollarme vom Produktkandidaten. Bereite einen sauberen Integrations-Patch bzw. nachvollziehbar isolierten Produktkandidaten auf einem lokalen/ausdrücklich erlaubten Experimentalstand vor (kein Merge nach A0); dokumentiere Abhängigkeiten und präzise Übernahmeschritte. Insbesondere finalen Regeln/Content, Kampf/Anzeige, Handel/Buchungen, Passive, Quest und Startoptionen mit tatsächlich aktiviertem Kandidaten prüfen.

- Während der Entwicklung gezielte Tests; sinnvoller Labormeilenstein `node tools/sim/cli.mjs test`; Quick-Gruppen gemäß `avereth-engine/docs/TESTS.md`. Rot/Grün bei Fixes.
- Abschluss: ein Release-Lauf am tatsächlich für die Produktübernahme vorbereiteten Kandidaten mit aktiven Regeln bzw. klar kenntlich gemachten betroffenen aktivierten Profiltests; isolierter ST-Host mit vorhandenem Mock, falls Umgebung verfügbar. Nicht nur die deaktivierte Referenz durchlaufen lassen und das als aktive Abnahme ausgeben. Gezielte Tests neuer Startsets, tatsächlich erworbener Skills, aktiver Passivwirkung/Annahme/Tausch, Krit-Würfel/Fold/Save/Reload/Revision, Trank als Nebenaktion, Handelszahlung/Questbuchung sowie neue UI-Anzeigen. Keine erneute komplette Suite pro Variante.
- Keine persönliche ST-Installation, keine eigene neue Modellversion des Spielers, kein OpenRouter. Dokumentiere nicht ausgeführte Prüfungen und Gründe, nicht als PASS.

## 9. Abschlussdokumentation auf main

Im Frontier-Forschungsordner einen klar abgegrenzten Folgebericht (z.B. `FRONTIER_II/`) erstellen, frühere Berichte unverändert erhalten. Forschungsindex/Projektstand bei wesentlichem Etappenabschluss passend zur dauerhaften Arbeitsweise aktualisieren. Dokumentiere:

- Umfang und tatsächliche Kombinationen je Phase, abgestimmte und verworfene Kandidaten, Parameterhintergründe, Erkenntnisse und Unsicherheiten pro Achse.
- Status jedes GPT-FE-Befunds, direkte Belege und relevante Tests.
- Reproduzierbare Tabellen (F/E, Klasse/Build, Solo/Gruppe, Risiko/Strategie, Gold/Progression, Passive, Ketten und echte Laufbahnen); Referenzen/Seedbasen/Prüfsummen, tatsächlich gemessene Runnerzeit; große Rohdaten auf dem Experimentalbranch.
- Ein klarer **Balancepatch-Changelog für Spieler** gegenüber .314 und ursprünglichem Frontier. Zeige konkrete Beispiel-Builds, erwerbbare Fähigkeiten/Passive, Kauf-/Questentscheidungen und neue Risiken. Keine Behauptung eines ausgewogenen höheren Rangs.
- Eine kompakte **Spieltestvorbereitung**: empfohlener festgelegter Commit/Regelstand, offene Entscheidungen und Beobachtungspunkte für den natürlichen Usertest (kein vorgegebenes Mindestlevel oder künstlich verordnete optimale Spielweise); ein separater technischer Testfallkatalog für schwierige Randfälle, nicht auf den Spieler abwälzen.
- Integrationsvorgehen und technische Abnahme, getrennt von Freigabe. Das Ziel ist ein einziger gut begründeter Abschlusskandidat, den der Nutzer nach GPT-Gegenreview persönlich ausprobieren kann.

## 10. Freigabegrenze und Abschluss

Arbeite eigenständig und experimentell bis zum belastbaren Kandidaten oder einer begründet dokumentierten Grenze. Hole keine Freigabe für jede einzelne Simulationszelle ein. Entscheide nicht eigenmächtig über Kanon, Produktmerge oder persönliche Freigabe.

Der Nutzer hat ausdrücklich eine erheblich größere und kombinatorisch aussagekräftigere Validierung gewünscht, nicht lediglich die im ersten GPT-Review vorgeschlagene kurze Abschlusskorrektur. Dieser Folgeauftrag ersetzt diese enge Empfehlung hinsichtlich Simulationsumfang. Die fachlichen Reviewbefunde bleiben gültig. Eine weitere große Grundlagenforschung ist weiterhin nicht erforderlich. Nach dem unabhängigen GPT-Gegenreview entscheidet der Nutzer über die Übernahme und anschließenden persönlichen Usertest.
