# Avereth – Tactical Simulation & Balance Lab: Nutzer-/GPT-Diskussion

18.12.2026 · Grundlage für einen Forschungs- und Fachplanauftrag, **keine Produktfreigabe, keine Balanceänderung**. Ausgangsbasis zum Zeitpunkt der Dokumentation: A0 .311 `5beeb9e77a235e91e4f35de2025a620cbb541d66` (Integration laut [Abnahme](../AVERETH_TESTARCHITEKTUR_2/06_INTEGRATION_311.md), 1.067/1.067). Der tatsächliche Zielstand ist bei Forschungsbeginn erneut festzuhalten.

## 1. Ziel und Nutzerintention

Die große technische Umstrukturierung ist weitgehend abgeschlossen; als nächste Entwicklungsrichtung stehen F/E-Balancing und spätere Rangerweiterungen D/C an. Es soll nicht einfach anhand von Einzelkämpfen bis zum Tod und isolierten Siegquoten balanciert werden. Der Nutzer möchte die vorhandenen Simulationen auf eine intelligentere, belastbare Grundlage stellen, die große Mengen an Kämpfen mit unterschiedlichen Leveln, Skills, Ausrüstungsprofilen, Gegnern und Entscheidungen reproduzierbar untersucht.

Nutzervorbild ist die allgemeine Idee taktischer rundenbasierter Spiel-KI (Pokémon als Beispiel): sichere oder wahrscheinliche Kills erkennen, andere Aktionen abwägen, Initiative und darauf folgende Angriffe berücksichtigen, bei Bedarf Utility statt Schaden wählen, Flucht sinnvoll planen. Es geht nicht um das Nachbilden einer konkreten fremden Spiel-KI, sondern um ein eigenständiges, auf Avereth zugeschnittenes System.

Der Nutzer folgt hier der fachlichen Empfehlung von GPT und lässt die genaue technische Auswahl offen. Die folgenden Architekturideen sind **Forschungsziele und Hypothesen**, keine beschlossenen Implementierungsdetails.

## 2. Bestehende Grundlagen und natürliche Evidenz

- Aktueller Produktbranch `experiment/211-openrouter-helper-single-runner`, insbesondere [tools/sim](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/tools/sim): `combat.mjs`, `balance/engine.mjs`, `balance/run.mjs`, `balance/followup.mjs`, README/Baselines.
- [Forschung .276](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/README.md) mit Simulationsskripten, Rohdaten und natürlichen Belegen; [Fachplan E](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md).
- [Simulator V2 .277](../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md) inklusive `sim/strategies.mjs`: Bereits klassenbezogene Strategien, legaler HUD-Sichtbereich, Kills, Ressourceneinsatz, Bewegung, Begleiter, Rückzug, Dungeons und reproduzierbare Zellen/Seeds. GPT hat diese vorhandenen Ansätze beim Erstellen des Auftrags identifiziert; die Funktionsfähigkeit auf .311 und konkrete Lücken sind noch zu untersuchen. Nicht neu erfinden, sondern wiederverwenden, portieren, vereinfachen oder gezielt ersetzen.
- [Runindex](../../testrun_10b/README.md), persönliche [U35 .305](../../testrun_10b/user-20261217-141700-305/REVIEW.md), [Naturtest .305](../../testrun_10b/openrouter-20261217-naturtest-305/GPT_GEGENREVIEW.md), [Naturtest .307k](../../testrun_10b/openrouter-20261218-naturtest-307k/GPT_GEGENREVIEW.md). Rohaufnahmen nutzen, Berichte als Wegweiser; frühere Naturtests und Userläufe nach Relevanz ergänzen.
- Archivierte Batch-Korpora/ältere Usertests dürfen ausdrücklich wieder als **Forschungsdaten** erschlossen werden. [Archivstand a4b83ba0 und Verzeichnis](../AVERETH_TESTARCHITEKTUR_2/README.md#3--archiv). Keine Reaktivierung alter Testpflichten, Goldreferenzen oder historischer Regressionserwartungen. Kumulative Präfixe und Wiederholungen nicht doppelt zählen. Bei Versionswechseln Mechanik, Skills, Ausrüstung, Gegnerprofile, Quest-/Goldregeln, Ressourcen, Reise, Progression und neue Systeme getrennt auf Vergleichbarkeit prüfen; historische Daten als beobachtete Situationen statt zeitlose Sollwerte verwenden.
- [Kampfarchitektur .303](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/13_INTEGRATION_303.md), [Ausrüstung I/II .309](../AVERETH_AUSRUESTUNGSFORSCHUNG/11_UMSETZUNG_309.md), [Questfamilien F/E](../AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md), [Kanon](../../02_DESIGN_KANON.md), [Ideenregister](../../ideenregister/register.json) gezielt. Insbesondere das neue Gear mit situativen Effekten und die beabsichtigte spätere Preissteigerung besonderer Ausrüstung bei gemeinsamer Balance beachten.

## 3. Taktische Spielersimulation

Ziel ist eine intelligente, schnelle, nachvollziehbare Entscheidung zwischen legalen Aktionen. Mögliche Ansätze: datenbasierte Utility AI, regelbasierte Heuristik als günstige Basis, begrenzte taktische Vorausschau und Monte-Carlo-Rollouts nur dort, wo sie echten Mehrwert bringen. Das Verfahren ist ergebnisoffen. Keine zweite Kampfengine: tatsächliche Produktregeln und legale Aktions-/Vorschau-/Buchungspfade nutzen; falls für Tempo vereinfachte Zustandsrepräsentationen nötig sind, deren Übereinstimmung mit der Engine belegen. Kein LLM im massenhaften Simulations-Hotpath.

Mögliche Entscheidungskriterien:
- sichere bzw. wahrscheinliche Kills unter Schadensvarianz, Initiative und bevorstehenden Aktionen; der größte Schaden ist nicht automatisch optimal,
- Zielpriorisierung (Bedrohung, Lebenspunkte, Reichweite, Gegnerzahl), Kombination von Bewegung und Hauptaktion, Distanzmanagement,
- Buffs/Defensiv-/Utility-/Flächenfähigkeiten, Ressourcen- und Itemnutzung, aktuelle Gear-Effekte, sinnvoller Skill-/Ausrüstungswechsel zwischen Begegnungen,
- Überlebenswahrscheinlichkeit, Opportunitätskosten, Risiko gegenüber möglichem Ertrag; Tränke, Pause, Rückzug, Flucht vor einem aussichtslosen Kampf, soweit mechanisch legal.

Spielerprofile für vergleichbare Auswertung: einfache/anfängerartige, aggressive, ausgewogene, vorsichtige und taktisch erfahrene Strategien; langfristig Ressourcen über mehrere Begegnungen verwaltende Profile. Historische Spielentscheidungen als Kalibrierung, nicht als einzig richtiges Verhalten. Keine omniscienten Spieler: verfügbare HUD-/bekannte Informationen; perfekte Information allenfalls separat als theoretische Obergrenze. Fehler und riskante Entscheidungen realer Spieler nicht wegoptimieren.

## 4. Gegnerverhalten: Intelligenz ist nicht gleich Gefahr

Explizite Nutzerergänzung: Einfache, rücksichtslose Monster oder Rudel können gefährlicher sein als taktisch intelligente Gegner, weil sie ohne Rücksicht auf Verluste angreifen und bis zum Tod kämpfen. Das darf der Spieler nicht dadurch umgehen, dass jede KI auf maximale individuelle Überlebenschance optimiert wird.

Getrennt zu untersuchende Dimensionen: taktische Kompetenz (Informationsnutzung/Vorausschau), Aggression, Selbsterhaltung, Risikobereitschaft, Zielpriorisierung und Gruppenkoordination. Selbsterhaltung ist nicht gleich Intelligenz. Beispielsweise:
- schlichtes Monster: direkte einfache Angriffe, kaum Utility;
- rücksichtsloses Rudel: gemeinsamer Druck, keine oder geringe Rückzugsneigung, Verluste werden hingenommen;
- instinktiver Jäger: opportunistisch, abhängig vom Profil ggf. Rückzug;
- Untoter: kann ohne Selbsterhaltung kämpfen;
- Goblin: ggf. einfache Taktik oder feige/opportunistische Haltung;
- ausgebildeter humanoider Kämpfer: koordiniert, defensive Aktionen, Ressourcen-/Zielmanagement;
- Elite/Boss: passende komplexere Taktik und begrenzte Anpassung.

Das sind illustrative Profile, **keine neuen verbindlichen Speziesregeln**; produktive Profile und Kanon bleiben maßgeblich. Eine gemeinsame erweiterbare Bewertungsgrundlage könnte später bei der bereits vorgemerkten NPC-Kampf-KI helfen. Keine perfekte Kenntnis verborgener Spielerwerte oder zukünftiger Zufallswürfe; Wissen und Motiv der Figur begrenzen.

Strikte Trennung: Baseline gegen die **aktuelle produktive Gegner-KI** und Experimente mit intelligenteren/anders motivierten Gegnern. Nicht das heutige Spiel gegen noch nicht integrierte NPC-Verhaltensweisen ausbalancieren. Keine NPC-KI-Änderung im Produkt ohne separaten Auftrag.

## 5. Messumfang und späteres Labor

Startfokus F/E, alle weiteren Ränge architektonisch erweiterbar. Unterschiedliche Klassen, Builds, Skillfortschritt, Ressourcen, Qualität und situative Gear-Effekte, Level-, Gegnerzahl-, Initiative- und Distanzvarianten; Solospiel und Gruppe; Begegnungstypen normal/Elite/Boss und Dungeonabschnitte.

1. Einzelkampf: Sieg/Tod/Flucht (auch gescheitert), Dauer/Runden, Rest-HP, Schaden, MP/STA, Itemverbrauch, Skill- und Utility-Nutzung, Effektaktivierung, Ziel-/Fluchtentscheidungen, Risiko und Unsicherheit.
2. Dungeon: Folgebegegnungen, Erholung, Ressourcen, rechtzeitige Umkehr/Abbruch, Abschlusswahrscheinlichkeit und Ertrag. Keine ausschließliche Simulation bis zum Tod.
3. Perspektive Abenteurertag: Reisen, Quests, Kämpfe, Zeit, Rast, Einnahmen/Ausgaben, Kaufkraft, Aufwand/Gefahr/Belohnung.
4. Perspektive Progression: Level-/Rangaufstiege, XP und Gold pro Spielzeit, Skill-/Gear-Kauf, Klassenunterschiede. Keine voreilige Gleichmacherei.

Massenläufe sollen perspektivisch bis in Millionen Kombinationen/Kämpfe skalieren können, sofern wirtschaftlich und technisch sinnvoll. Zunächst Durchsatz messen statt Größenordnung versprechen; gepaarte reproduzierbare Seeds, kontrollierte Stichproben, gezielte Grenzfälle, Unsicherheitsmaße und ggf. Parallelisierung. Nicht alle Kombinatorik blind vollständig enumerieren. Gleiche Szenarien zum Vergleich, Auswertung und Entscheidungsspuren für aussagekräftige Stichproben; keine riesigen Rohlogs jedes Wurfs auf main.

Besonders wichtige Frage: **Wann sollte der Spieler fliehen?** Fluchtwahrscheinlichkeit, vor/nach Initiative, vorher erwarteter Gegenschaden, Gegenmaßnahmen, frühzeitig vermeiden, vermeidbare Tode anhand historischer Zustände mit alternativen Entscheidungen untersuchen. Alternative Verläufe sind simulationsabhängige Gegenfaktuale, kein Beweis, dass ein realer Tod falsch war. Historische F-Dungeon-Tode nicht automatisch als Nerf-Anlass; Nutzer wünscht auch gefährliche F-Gegner.

Späteres optionales **Balance Lab**: lokale/Offline-Bedienung (CLI, HTML oder anderes geeignetes Frontend) zur Konfiguration, Auswertung und Gegenüberstellung von Parametervarianten bei gleicher Engine/Seeds, ohne Produktcode je Vergleich zu ändern. Keine Pflicht für eine große grafische Oberfläche; technische Schnittstelle und sinnvolle Ergebnisdarstellung zuerst.

## 6. Nächste Schritte und Status

Beauftragt werden soll zunächst nur **Bestandsanalyse, fokussierte Forschung, gezielte kleine Gegenproben und ein umsetzbarer Fachplan**. Kein komplettes Labor, keine millionenlangen Läufe, keine flächendeckende Neu-Kalibrierung, keine Anpassung von Werten oder NPC-KI, kein Produktmerge. Experimentelle Wegwerfproben bei Erkenntnisbedarf auf getrenntem Branch; historische Dateien unverändert. Kein OpenRouter-Budget.

Erst nach Fachplan-/GPT-Gegenreview und Nutzerentscheidung: Umsetzung/Erweiterung der Simulationswerkzeuge, aktuelle Baseline messen, anschließend F/E-Balanceentscheidungen, darauf aufbauend D/C und später höhere Ränge. Gemeinsame KI-Komponenten perspektivisch für NPCs prüfen, aber nicht mit dieser Vorbereitung zwangsweise umsetzen.
