# GPT-Gegenreview · Frontier (Gesamtbalancing F/E)

**18.12.2026 · Urteil: GO für einen gezielten Korrektur- und Spieltestkandidaten, kein GO für die ungeprüfte Gesamtübernahme.**
Der kreative Masterauftrag ist als Forschungs- und Experimentauftrag weitgehend erfüllt. Die neue Entwicklungs- und Kaufvielfalt ist ein erheblicher Fortschritt. Die eigentliche F/E-Zielkurve, die Solotauglichkeit unterschiedlicher Builds und die verbleibenden technischen Punkte sind jedoch noch nicht ausreichend gelöst. Keine fünfte breit angelegte Forschungsrunde.

## 1. Geprüfte Referenzen und Evidenz

Remote am Prüfzeitpunkt: main `c3656f8d0eda86440733acd874904e8db3adff96`, A0 .314 `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`, gemeinsames Adventure Lab `9762b0ab85832183b5e9858ae88ba5c685b2045e`, Frontier `80c28745b31f0a24c78d55a233c315eb2bc5f7dd` mit Archiv-HEAD `ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a`. Die beiden Referenzbranches sind unverändert. Kein Produktmerge, keine Installation.

Eigenständig gelesen: Abschluss- und Fachberichte, maßgebliche Produkt- und Laborpfade (Krit, Passive, Erwerb, Content, Handel, Aushangpreise, Kampfvorschau, Auswahl der Validierungsfälle). Die vier komprimierten Abschlussarchive V_fight, V_path, V_styles und V_earned wurden lokal gelesen: alle vier SHA-256 stimmen mit den jeweiligen SHA256SUMS überein. Alle 3.654 Zeilen sind status=ok und haben eindeutige Schlüssel aus Fall, Wiederholung und Variante. Reihen: 3.360 Einzelkämpfe (672 Startseeds), 120 Standardkarrieren (24), 120 Profilkarrieren (12), 54 erworbene Builds (18). Die 646 Karrierezeilen aller Entwicklungsrunden sind nicht 646 unabhängige Starts. Mehrere Pakete teilen die Starts.

Die zentralen Einzelkampf-, Endgold-, Todes-, Ziel- und Passivzahlen aus der Bestätigung stimmen in meiner eigenen Auswertung. Zahlreiche Ergebnisse der früheren Runden sind Fachberichtsevidenz; ich habe nicht alle 17 Archive neu ausgewertet oder die komplette Suite neu ausgeführt. Die angegebenen 1.088 Release- und 80 Hostprüfungen sind Codex-Abnahmeergebnisse, keine von GPT wiederholte Abnahme. Release läuft laut Abnahme auf Referenzregeln, der Host auf aktiviertem Frontier. Ein lokaler vollständiger Git-Checkout war trotz Repository-Connector nicht direkt verfügbar; deshalb statisches Code-Review, gezielte isolierte Funktionsprobe und Rohdatenprüfung, kein neuer umfassender Engine-Run.

## 2. Stärken des Auftrags

- **Reale Entwicklung statt Gratisboni:** Die Effekte für Krit, Lebensraub, Rückerstattung, Waffen und Passive werden über bestehende Engine-Pfade verarbeitet. Vergabe, Ausrüstung, Verkauf, Lehrmittel, Verbrauch und Aushangpreise sind nicht nur Tabellen. Der Reviewbefund BAL-III-03 ist für Frontier damit substanziell adressiert. Der klassengemischte Rogue mit gekauften Eiszaubern und Spellweave ist ein guter Designbeleg, keine allgemeine Häufigkeitsschätzung.
- **Passive:** 24/24 statt 2/24 Standardfiguren mit beobachteter Wirkung, 43 Ordinary und 21 Rare statt 6 Rare, 59/64 statt 2/6 später genutzte Angebote. Technisch schöne Entscheidung, angebotenen MATK-Zuwachs am Limit durch eine andere tatsächlich noch freie Wirkung zu ersetzen. Der Effektzähler ist kein Nachweis kausal gewonnener Kämpfe.
- **Wirtschaft:** Alle 24 Standardfiguren kaufen E-Waffen anstelle von 0/24 in der Produktreferenz. Endgoldmedian 5.565,5 → 3.396,5 G. Echte Kaufalternativen (400-G-Waffe versus sofort erlernbare Technik; Manual billiger gegen Lernzeit) sind wichtiger als weitere pauschale Preiserhöhungen.
- **Kampf:** Echte einzelne W100 für berechtigte Krits, ausgewählte Quellen, keine allgemeine Miss-Regel, separate Gegnerphasen, additive Hinterhaltsstapelung mit Deckel. Die Regeln erlauben nicht lediglich drei Klassenmultiplikatoren. Thunderstone als magisch skalierender physischer Angriff, Twin Fang als zwei getrennte Rüstungskontakte, Storm Step als Annäherung plus MDEF sind unterschiedliche Mechaniken. Ein Trank als Nebenaktion konkurriert mit Bewegung. Keine universelle Magierkürzung.
- **Welt:** Die festen neuen Populationen statt dynamischem Spielerscaling sind richtig. Die stärkere Welt wird nicht an eine Figur angepasst; alte Jagden werden mit Fortschritt leichter.
- **Methodik:** Vier begrenzte Iterationen, dokumentierte Fehlversuche, Holdout mit neuen Seeds, keine Behauptung, dass Simulation menschlichen Spielspaß beweise. BAL-III-01 wurde im Auswertungscode tatsächlich auf Minuten pro Einzelfall korrigiert, BAL-III-02 durch konservative Killprognose adressiert, BAL-III-05 durch nachvollziehbare Obergrenze und Unterscheidung Schlag/Aktion. BAL-III-04 verbessert, aber wegen Hypothesen über Markt und Käufer nicht als abschließend gelöst bewerten.

## 3. Eigene zusätzliche Auswertung und Designbefunde

### GPT-FE-01 · F/E-Kurve verfehlt das gewünschte Verhältnis (hoch)

| V_path, 24 je Arm | Produkt | Frontier |
|---|---:|---:|
| Modellierte Eingaben bis 15 (Median) | 139,5 | 156,5 |
| Modellierte Eingaben insgesamt (Median) | 307,5 | 297,5 |
| Aktive Welttage bis 15 (Median, Codex) | 3,95 | 4,21 |
| Aktive Welttage E (Median, Codex) | 14,03 | 8,67 |
| Mindestens ein Tod | 4 | 5 |
| Todesversuche, Warrior/Mage/Rogue | 4/2/1 | 2/1/6 |

Je acht Figuren pro Klasse. Eigene F-Eingabemediane W 152,5→167, M 128,5→132,5, R 137,5→157. Bei Rogue drei betroffene Figuren statt einer; die ersten Frontier-Tode der drei Figuren betreffen Goblingruppen auf eigener Stufe 2 sowie zwei Wassergegner auf Stufe 6 (Seeds 1781230977, 268482671, 1004168962). Kleine Stichprobe; keine Aussage über allgemeine Todesraten. Die Anfängerprobe ohne Reload bestätigt nur ein Warnsignal (5/12 Zielerreicher Frontier, 7/12 Referenz); sie ist ein sehr restriktives Profil ohne Ausrüstungskäufe.

F wird im Median nach Eingaben rund 12 % länger, E aktiv rund 38 % kürzer. Insgesamt leicht weniger Eingaben sind gerade keine Lösung des vom Nutzer gewünschten zügigen Einstiegs und langen E-Entfaltungsraums. Fang-/Treibabschlag, anfänglicher Trankpreis, Brett-/Risikoauswahl und höhere E-Erlöse müssen als zusammenhängende Hebel betrachtet werden. Empfehlung: gezielt frühe risikoärmere Aufträge verlässlich anbieten, ohne gefährliche Aufträge zu entfernen; Fang-Gold und Fang-XP nicht zwangsläufig gleich stark reduzieren, Treiben separat kalibrieren. Keine pauschale Erhöhung sämtlicher XP, kein Gegnerlevelscaling. Nur eine kleine gepaarte F-Nachprobe gegen Frontier und Produkt plus persönlicher Startlauf.

### GPT-FE-02 · Einzelkampfgewinn wird stark von einer Begegnung getragen (hoch)

Eigene Nacherhebung V_fight, je 224 Kämpfe pro Klasse/Arm (Sieg/Flucht/Tod):

| Klasse | Produkt | A+K1 | Frontier |
|---|---|---|---|
| Warrior | 84/124/16 | 126/94/4 | 128/87/9 |
| Mage | 186/17/21 | 212/2/10 | 201/6/17 |
| Rogue | 84/135/5 | 97/120/7 | 113/105/6 |

Von 88 zusätzlichen Siegen gegenüber Produkt kommen 47 aus dem eigenen Hinterhalt gegen den gepanzerten Boss. Der Standard-Warrior flieht 28/28 vor Geist+Goblin auf LONG, 28/28 vor Oger+Schamane und 28/28 im Elitebären-Hinterhalt; A+K1 gewinnt im letztgenannten Fall 13/28. Im Zweibanditenfall siegt Frontier-Warrior 16/28, stirbt 9/28; A+K1 21/28 und 3/28. Der neue Storm-Step-Build war in V_fight bewusst nicht gewählt. Die getrennten R1/R3-Proben zeigen seinen situativen Nutzen, beweisen aber nicht den Standard-Krieger als gelöst. Beim Rogue kommen 22/29 der zusätzlichen Siege aus genau der Bosszelle; nur vier Siege in 28 Zweibanditenfällen, drei in 28 Geist+Goblin. Die Magierwerte rechtfertigen keine weitere generelle Abschwächung.

Die R2-Ketten prüfen Craft, nicht den abschließenden Frontier mit erworbenen Fähigkeiten. Bei Keep/Hollow mit Rast gingen unter Craft alle Soloerfolge an Mage. L0/defensiv/Gruppe in V_styles sind wertvolle Ergänzungen, ersetzen aber kein echtes Dungeonprofil mit Erkundung, Kauf, Heilung, Beute und Rückzug. Die neuen Spezialtechniken im Holdout V_earned sind nur innerhalb Frontier verglichen; der identische 54/54-Sieg im Nachkampf kann keine Überlegenheit oder gleichwertige Build-Alternativen belegen. Die Vorladung einer bestimmten Meisterperson ist eine Zugangsannahme.

Empfehlung: Storm Step/Twin Fang/Thunderstone und den Kritentwurf persönlich testen; A+K1 dient gezielt als Vergleich, nicht automatisch als Produktpaket. Keine breite Neuoptimierung. Ein anspruchsvoller, diskriminierender E-Nachkampf und eine kurze echte Dungeonfolge mit real erworbenem Set, ohne Gratisboni, reichen zur nächsten Entscheidung. Guard als Hauptaktion versus Nebenaktion mit konkurrierenden Optionen bleibt eine Nutzerentscheidung, kein bewiesener gelöster Kriegerhebel.

### GPT-FE-03 · E-Gegner erreichbar, aber die Herausforderungen noch nicht überzeugend (hoch)

35/93 späte Einsatzkämpfe mit mindestens gleichstufigem Gegner gegenüber 0/87, aber alle 93/93 bzw. 87/87 Siege. Diese Kämpfe gehören zu wiederholten, fortgeschriebenen Karrieren, sind keine unabhängigen Stichproben; Reload und gewählte Politik beeinflussen die Nenner. Die regionale Ergänzung ist richtig, löst die Herausforderung aber nicht. Lieber einige feste gefährlichere Rollen/Gruppenzusammensetzungen, herausfordernde optionale Aufgaben und sinnvolle Belohnungen statt pauschal HP multiplizieren oder gewöhnliche Wölfe zu Bossen machen. Es braucht keinen allgemeinen Neustart der Weltforschung. D/C ist offen; keine Balancefreigabe für diese Ränge.

### GPT-FE-04 · Passiv-Priorität blockiert weitere wirklich erfüllte Motive (Korrektur vor Testfreigabe)

[passive_insight.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/80c28745b31f0a24c78d55a233c315eb2bc5f7dd/avereth-engine/src/v4/passive_insight.js#L39-L108): grant() liefert null, wenn der Schlüssel bereits in evidence existiert. Die höher priorisierten Wege benutzen jedoch direkt return grant(...). Ein zweiter zulässiger Elite- oder Übermachtsieg nach verbrauchtem/abgelehntem Motiv beendet dadurch die ganze Prüfung, bevor die noch freie Cadence- oder Practice-Regel erreicht wird. Dasselbe Muster besteht bei weiteren Prioritäten. Einmaligkeit des Motivs ist sinnvoll; die Blockade anderer erfüllter Motive ist es nicht.

Gezielte isolierte Ausführung der Originalfunktion (nur importierte Hilfsfunktionen als deterministische Test-Fixtures; kein vollständiger Engine-Test): L17 E-Figur, gelernte E-Attacke mit tatsächlichem Offensivbeleg und besiegtem ebenbürtigem Gegner. Erstes Eliteereignis → insight:elite; dieselbe Qualifikation mit schon verbrauchtem insight:elite → null; derselbe Kampf mit Normalgegner und demselben alten Elitebeleg → insight:cadence; +6-Gegner nach verbrauchtem insight:giant → null. Das ist eine reale Kontrollflussfrage, kein empirisch gemessener Häufigkeitsfehler.

Lösung: bereits verbrauchtes Motiv bei der Kandidatenprüfung überspringen, die nächste noch zulässige Priorität prüfen, weiter höchstens ein neuer Insight je Kampf und Schlüssel. Rot/Grün für verbraucht/abgelehnt/noch pending und mehrere gleichzeitig erfüllte Stufen; sicherstellen, dass kein wiederholtes Rare-Farming entsteht. Keine zusätzliche passive Vergabe durch Testimplementierung auf A0.

### GPT-FE-05 · Die Vielfalt im Katalog ist deutlich größer als die im tatsächlichen Spiel (mittel)

V_path: alle acht Warrior Tempered Edge plus Draw Breath; alle acht Rogue Steady Point plus Follow Through; alle acht Mage Spell Rhythm. Das erfüllt die frühere Unterversorgung mit offensiven Motiven, aber die standardisierte Erst-/Zweitentwicklung ist vorhersehbar. 24/24 mit Wirkung ist nicht automatisch 24 verschiedene Builds. Legendary und Austausch nicht durch natürliche Laufbahnen belegt. Keine neue Prozentlotterie allein um die Quote zu drücken; verhaltensbasierte Variation über tatsächlich benutzte Fertigkeiten und Entscheidung zwischen sinnvollen Alternativen prüfen. Eine frühe Ordinary als sichtbarer Fortschritt ist aus GPT-Spielersicht grundsätzlich gut. Rare/Legendary sollen wirklich selten und erinnerungswürdig bleiben. Die Rechenprobe aus User29/U36 zeigt, dass defensive Passive wertvoll sein können; nicht aus dem Katalog entfernen, nur die Dominanz brechen.

### GPT-FE-06 · Wirtschaft: Zugang und Vielfalt ja, spätes Goldproblem nur teilweise gelöst (mittel)

Die realen Kaufpreise und Buchungswege sind die beste Änderung. Im späten E bleiben aber laut Bericht im Standardarm rund 2.242 G Vertragszufluss, nur rund 90 G Ausrüstungsausgaben und keine weiteren regulären Heiltrankkäufe je Lauf. Meisterstücke erhöhen mögliche Ausgaben, ohne belegten Zusatznutzen im 54/54-Nachkampf. Frost Bolt war in R2 für Mage 0/20 erworbene Rangtechniken in Verwendung. Daher künftig lieber wenige attraktive, qualitativ verschiedene Lehrangebote (Schutz/Kontrolle/Bewegung neben Angriff) und eine bedeutungsvolle freiwillige Sonderanfertigung, keine Pflicht-Goldsenke oder nächster pauschaler Trankaufschlag. Der Nutzwert einer Reserve ist kein Fehler an sich.

[fe_market.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/80c28745b31f0a24c78d55a233c315eb2bc5f7dd/avereth-engine/src/v4/fe_market.js#L11-L16): reachE setzt exakt Rang E voraus. Damit entstehen reguläre E-Artikel beim Rangaufstieg und die neuen E-Zusatzangebote werden bei Rang D nicht mehr projiziert, sofern sie nicht bereits als Angebot gespeichert sind. Das kann als Zugangsregel für F/E vorgesehen sein, ist aber keine rein ortsgebundene Warenverfügbarkeit und ein offener Übergang D. Vor Integration klären: vorhandenes Angebot versus Kauf-/Anlegerecht getrennt; mindestens E-Zugang nicht am Aufstieg auf D verlieren. Kein D-Balancing dafür nötig. Gezielte Ranggrenzprobe F/E/D genügt.

### GPT-FE-07 · Produktübernahme muss extrahierten Kandidaten und aktivierte Mechanik abnehmen (hoch)

Der Vergleich A0→80c28745 zeigt 43 Commits, darunter viele Laboränderungen und das experimentelle Modul lab_combat.js. Nicht den gesamten Laborbranch samt Archiv und historischen Regelvarianten auf A0 mergen und auch nicht blind nur die neun nach 9762b0ab entstandenen Commits cherry-picken. Die tatsächlichen Abhängigkeiten prüfen, Frontier ausdrücklich aktivieren, alte Referenz- und Laborfunktionen getrennt halten. Der Release-PASS auf deaktiviertem Paket belegt Standardregression, nicht vollständige aktivierte Produktabnahme. Die schon vorhandene aktivierte Hostkampagne ist wertvoll, wählt aber laut Abnahme nicht jede neue Technik einzeln. Nach Korrektur gezielte aktivierte Tests (Startauswahl, Skills, Mischaktionen, Krit, Passive/Grenzen, Kauf/Reload/Revision) und bei finaler Produktintegration einmal release/isolierter Host gemäß Testarchitektur 2.0. Kein weiterer Volltest je Kleinfix.

## 4. User36: unabhängig bestätigt

Die kumulativen privaten Originale aus Fortsetzung 03 wurden über die zugehörigen Nutzerdateien lokal geprüft: 801.403 und 1.513.346 Bytes, beide SHA-256 identisch zum Manifest. 139 Chatnachrichten, 105 Exportblöcke, 1.108 Events, davon 104 in beiden Quellen identisch. M138 hat die beiden später gebuchten Abschlussereignisse. M5 bietet den Fang für 525 Gold; M97 AGI 30 gegen 3, angezeigte 90,91 %, Wurf 26, kein Kampf im betreffenden Abschnitt; M101 genau eine coin.changed +525 (Endgold 736), transaction.completed quittiert dieselbe Zahlung, xp.changed +2.700. Keine zweite Auszahlung. M51 belegt Rare-Beleg nach Sieg über Glimmer Queen +3 und 11 % Rest-HP, Wurf 4 bei 40 %. Der Testfaktor 1,5 und der Grundwert 1.800 XP gemäß Bericht sind konsistent. Die tatsächliche 7-Runden-Engine-Gegenprobe zur Annahme der Passive habe ich nicht erneut ausgeführt; ihr berichtetes Ergebnis ist nicht der Nachweis eines verhinderten endgültigen Todes, Runde 3 blieb offen. Originale wurden nicht erneut veröffentlicht.

## 5. Empfehlung für den nächsten Schritt

**Kreative Forschung abgeschlossen; Frontier bleibt ein guter gemeinsamer Testkandidat. Kein allgemeiner A0-GO.** Kein erneuter großer Balancing-Masterauftrag. Ein kurzer, klar begrenzter Folgeauftrag soll GPT-FE-04 und die Zugangsgrenze aus GPT-FE-06 technisch korrigieren, frühe F-Reibung gezielt entschärfen (nicht bloß Gegner abschwächen), den bereits nachgewiesenen E-Erwerbsgewinn erhalten und eine aussagekräftige späte Begegnung/einen kurzen Dungeon als Alternative zur aktuellen 100-%-Siegzelle testen. Frontier gegen unveränderte Referenz halten; keine neue große Variationsmatrix. Nicht alle konzeptionellen Fragen müssen vor dem persönlichen Test implementiert werden.

Empfohlene Nutzerentscheidungen: frühe Ordinary beibehalten, Rare/Legendary nicht künstlich garantieren; Trank als Nebenaktion grundsätzlich behalten, pauschalen doppelten Preis vorläufig als Abstimmungsparameter behandeln; E-Zugang, vier Werkstattmuster und echte Lernwege übernehmen wollen, nicht als Pflichtkauf; keine Mage-Pauschalabsenkung, festen Weltstufen treu bleiben. Für den Krieger vor allem Storm Step + Heavy Slash im Einzelziel und als Alternative Cleave für Gruppen; keine stillschweigende Grundauswahl. Ein persönlicher Test soll F-Tempo, erste Passive, tatsächliche Taktikwahl, Vorrat und später E-Entwicklung erfassen, nicht nur den Sieg. D/C behutsam vorbereiten, nicht freigeben.

Keine Produktänderung, kein Merge, keine Änderung der Regeln, keine Providerkosten durch diesen Review.


## 6. Nachtrag – Vergleich Claude I–III und Codex Frontier (Arbeitsqualität, Simulationstiefe und Zeit)

**Fazit:** Codex hat für den ausdrücklich kreativen Folgeauftrag mindestens gleichwertige, hinsichtlich konkreter Spielmechaniken und experimenteller Produktnähe sogar bessere Ergebnisse geliefert. Das ist kein Beweis, dass Codex generell das bessere Forschungsmodell ist. Claude war in der Breite der Ursachenforschung, kontrollierten Einzelhebel und statistischen Abdeckung deutlich tiefer. Codex hat diese bereits erarbeiteten Grundlagen gezielt genutzt statt sie zu wiederholen, und dadurch wesentlich effizienter aus Hypothesen tatsächlich spielbare Entwürfe gemacht. Die wesentlich kleinere Simulationsmatrix erklärt einen großen Teil der beobachteten kürzeren Zeit.

### Messbarer Vergleich

Direkt ausgewertet wurden die archivierten `perf.json` (Claude) und `perf.json.gz` (Codex) auf den festgehaltenen Labor- und Archivcommits. Gezählt sind die in den **erhaltenen Runnerprotokollen** angegebenen Jobs (Einzelkampf, Kette oder Karriere, nicht jeweils ein identischer Aufwand und nicht unabhängige Stichproben). Die Summe der je Reihe angegebenen Millisekunden ist **summierte Runner-Walltime**, keine gemessene End-to-End-Zeit der Modellsitzung, keine CPU-Zeit, keine Tokenzahl und keine Abrechnung. Überlappende Reihen, frühere nicht archivierte Fehlversuche, Export, Codeentwicklung, Review, Testausführung und Modelllaufzeit sind nicht als äquivalente Zeit enthalten.

| Stand | Archivierte Serien | Runner-Jobs | Summierte Runnerlaufzeit |
|---|---:|---:|---:|
| Claude Balancing I | 13 | 100.104 | 5,28 min |
| Claude Balancing II, Hauptserien | 12 | 156.396 | 15,49 min |
| Claude Balancing II, Kontrollserien nach Review | 9 | 90.576 | 8,03 min |
| Claude Balancing III | 25 | 605.082 | 91,18 min |
| Claude I–III einschließlich II-Kontrollen | 59 | 952.158 | 119,98 min |
| Codex Frontier, vier Entwicklungsrunden plus Holdout | 17 | 8.422 | 9,32 min |

Quellen: [I](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/results/balancing1), [II](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/results/balancing2), [III](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9762b0ab85832183b5e9858ae88ba5c685b2045e/avereth-engine/tools/sim/results/balancing3), [Frontier](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim/results/fe). Die gerundeten Umfangsangaben der älteren Forschungsberichte können von den archivierten Runnerjobs abweichen; einzelne Sonderversuche außerhalb des Runners oder überschriebenen Erstläufe sind hier bewusst nicht hinzugerechnet. Plausibilitätskontrolle: III 551.910 Einzelkämpfe + 31.860 Ketten + 21.312 Karrieren = 605.082; Frontier 7.452 + 324 + 646 = 8.422.

Allein Claude III hat somit rund **72-mal so viele archivierte Runnerjobs** und knapp **9,8-mal so viel summierte Runnerzeit** wie Codex Frontier. Besonders große Claude-Reihen: 161.280 Hinterhaltsfälle, 77.760 Kritfälle; Karriere-Reihen 6.912 (c1), 5.760 (c2), 4.608 (c3). Die Codex-Karrieren reichen dafür bis L29 und enthalten echte Erwerbs- und Zahlungswege; ein Job ist nicht mit einem synthetischen Einzelkampf auf vorgegebener Stufe gleichzusetzen. Der Umfang allein misst nicht Erkenntnisgewinn.

### Wo Claude stärker war

- **Grundlagen und kausale Isolation.** Claude hat Gruppenstärke, Ganzzahlschwellen, Reichweite, Banditensignaturen, Kritstapelung, Trank- und Schutzökonomie, Attribut- und Levelhebel systematisch über deutlich mehr Szenarien und Varianten getrennt. Das liefert die robuste Ursache-Wirkungs-Grundlage für spätere Designs.
- **Messbreite.** In III häufig 20–30 Wiederholungen pro Kampfzelle, Karriere-Reihen 32–96 je Konfigurationszelle. Codex in Entwicklung oft 5–6 Karrieren pro Klasse/Arm, im finalen V_path 8, in V_styles 4 pro Klasse/Profil/Arm; V_fight mit 28 ist je Einzelzelle durchaus vergleichbar, umfasst aber nur acht Begegnungsfälle pro Klasse und fünf Regelarme. Die seltenen Passive, Todes-/Fluchtrisiken, spezifische E-Builds und Dungeonoptionen haben dadurch deutlich schwächere allgemeine statistische Absicherung als in großen Claude-Matrizen. Auch dort sind gepaarte Varianten keine zusätzlichen unabhängigen Personen.
- **Grenzfälle und Variantenmatrix.** Die 324 Codex-Ketten betreffen den Zwischenentwurf Craft, der finale Holdout ist keine breite Dungeon-Matrix. Claude untersuchte 31.860 Ketten im III. Teil. Frontier muss noch nicht in jeder Lage besser sein. Geringe Unterschiede sind kein Anlass für scheinpräzise Spielbalance.

### Wo Codex stärker war

- **Mechaniktiefe und reale Erreichbarkeit.** Statt eines Labor-Klassenfilters für Krit oder Anti-Magie erwirbt die Figur tatsächlich eine passende Fähigkeit, Passive oder Waffe, bezahlt sie, setzt sie ein und erleidet ihre Opportunitätskosten. Vorhandene Produktmechaniken und geschützte Buchungen bleiben der gemeinsame Pfad.
- **Kreative Entwurfsarbeit.** Sturmangriff, magisch skalierender physischer Angriff, Mehrfachschlag, 24 verschiedene Passivmotive inklusive E-Disziplin und Ausweichangebot am gemeinsamen Limit, Werkstattmuster und zwei ortsfeste Reviere. Deutlich konkreterer Fortschritt in Richtung eines spielbaren RPG als ein weiteres großes Parameter-Screening.
- **Arbeitsweise.** Vier bewusst begrenzte Iterationen; erfolglose Hebel wurden verworfen (Ogerreichweite), neue Beobachtungen lösten nächste Runden aus (zu viele Rare → Erwerbsbedingungen, MATK-Limit → Forked Light, fehlendes E-Gegnerangebot → feste Reviere). Getrennter Holdout mit neuen Seeds, ohne anschließendes Tuning. User36-Originale wurden gezielt zum konkreten Fang und zur Passivenentscheidung verwendet statt historische Vollinventur.
- **Technische Produktnähe.** Claude III hatte gezielte Laborprüfungen, keine Release- oder Hostabnahme; Codex meldet zusätzlich 1.088/1.088 Releaseprüfungen (Paket deaktiviert), 80/80 isolierte aktive Hostprüfungen und gezielte Rot/Grün-Nachweise. Das ist für einen tatsächlich implementierten Experimentkandidaten angemessen, kein pauschaler Vergleich der Codequalität zweier unterschiedlicher Auftragsarten. GPT-FE-04/-07 bleiben offen.

### Konsequenz für die nächsten Aufträge und Modellwahl

Die Geschwindigkeit ist **nicht** allein dem Modell zuzuschreiben. Neben der wesentlich kleineren Matrix profitiert Codex von drei bereits vorhandenen Grundlagenrunden, dem gemeinsam aufgebauten Simulator und der klaren Auftragsschranke (vier Entwicklungsiterationen + eine Validierung). Die großen Claude-Simulationen waren zum Aufzeigen unerwarteter Ursachen und für Grenzwerte sinnvoll; sie nochmals vollständig zu wiederholen wäre hier ineffizient gewesen. Codex hat bei geringerem Stichprobenumfang jedoch keine gleichwertige allgemeine statistische Sicherheit erzeugt. Deshalb übernehmen wir die kreative Richtung und nicht jede Zahl als endgültige Balance.

**Wichtig zur Modellkonfiguration:** Im [Abschlussbericht](README.md) steht ausdrücklich, dass der Wechsel zum gewünschten Astra 6.3 Ultra in dieser Sitzung nicht möglich war und der Auftrag mit dem verfügbaren Codex-Modell bearbeitet wurde. Der tatsächlich aktive Modellname/Denktiefe sowie der Verbrauch des Wochenbudgets sind aus diesen Repositorydaten nicht belastbar. Keine Schlussfolgerung „Ultra war schneller und günstiger“ oder Versprechen eines bestimmten Kontingentverbrauchs. Falls die Oberfläche tatsächlich Ultra anzeigte, muss dies von Codex' dokumentiertem Selbstbericht getrennt betrachtet werden.

Empfohlener künftiger Workflow: Für stark unbekannte Ursachen zuerst gezielte tiefgehende Grundlagenanalyse (Claude oder Codex, begrenzte Breite). Für kreative Mechaniken und Produktumsetzung bevorzugt Codex mit kleiner Vorselektion und ausdrücklich vorher festgelegter Holdout-Grenze. Große Matrizen nur bei einer konkreten Entscheidung, bei seltenen Folgen oder wenn Ergebnisse von wenigen Seeds/Begegnungen getragen werden. Regelmäßig günstiger eingestellte Denktiefe für klar definierte Umsetzung und gezielte Tests; höchste Denktiefe nur für wirklich offene, komplexe Architektur-/Designentscheidungen, nicht für jeden Patch. Keine zusätzlichen Provideraufrufe und keine automatische Mehrfachreview-Kaskade. Der jetzige Korrekturauftrag braucht weder einen neuen Ultra-Gesamtauftrag noch eine weitere Balancing-Grundlagenforschung.

