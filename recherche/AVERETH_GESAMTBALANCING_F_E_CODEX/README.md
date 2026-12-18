# Avereth · Gesamtbalancing F und E

**Frontier ist mein Vorschlag für den unabhängigen Gegenreview.** Das Paket eröffnet neue Spielweisen über tatsächlich erlernte Techniken, verdiente Passive, handelbare Einzelstücke und zwei regionale Jagdziele. Es hat zwei wesentliche Schwächen. Der Einstieg dauert für die geprüfte Standardfigur länger und kann unerfahrene Spieler früh überfordern. Im späten E gewinnen gut ausgerüstete Figuren selbst gegen gleichstufige Jagdgegner noch sehr zuverlässig.

[Was würde ich als Spieler merken?](SPIELERSICHT.md) · [Bestätigung mit neuen Seeds](VALIDIERUNG.md) · [Quellstand und Abnahme](ABNAHME.md) · [Experiment und Rohdaten](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim/results/fe)

**Stand 18.12.2026.** Vier Entwicklungsrunden und eine Abschlussvalidierung abgeschlossen. 8.422 Ergebniszeilen in 17 Serien. Quelle `80c28745b`, Archiv `ab82dc8c4` auf `experiment/gesamtbalancing-fe-codex`. Der Auftrag wurde mit dem verfügbaren Codex-Modell bearbeitet. Ein Wechsel zu der gewünschten Modellkonfiguration Astra 6.3 Ultra war in dieser Sitzung nicht möglich. Kein externer Modellaufruf. A0 .314, das gemeinsame Labor, Kanon und persönliche Installation sind unverändert. **Vor jeder Übernahme stehen der unabhängige GPT-Gegenreview und die ausdrückliche Nutzerentscheidung aus.**

## Was die Entscheidung trägt

Im Bestätigungslauf in Glassmere traten je acht Warrior, Mage und Rogue pro Regelstand an. Alle nutzten die ursprünglichen Flächensets, denselben Kaufstil, das echte Gildenbrett und Neuladen nach Tod. Die Startseeds waren gepaart. Die neuen Techniken waren als Wahl verfügbar, aber in dieser Probe bewusst nicht gewählt.

| Bis zum ersten abgeschlossenen Zyklus ab Stufe 29 | Produkt .314 | Frontier |
|---|---:|---:|
| Figuren mit später wirksamem Passiv | 2/24 | **24/24** |
| Einzelne Angebote mit späterer Wirkung | 2/6 | 59/64 |
| Figuren mit E-Waffe am Ende | 0/24 | 24/24 |
| Aktive Welttage bis E, Median | 3,95 | 4,21 |
| Aktive Welttage im Abschnitt ab E, Median | 14,03 | 8,67 |
| Modellierte Eingaben bis 15 / Ende, Median | 139,5 / 307,5 | 156,5 / 297,5 |
| Gold am Ende, Median | 5.565,5 | 3.396,5 |
| Läufe mit mindestens einem Tod | 4/24 | 5/24 |
| Einsatzortkämpfe ab 22 mit wenigstens einem Gegner auf Augenhöhe oder darüber | 0/87 | 35/93 |
| Siege in diesen Stufen am Einsatzort insgesamt | 87/87 | 93/93 |

Die Stärke des Pakets liegt in dem, was man unterwegs mit seinem Charakter machen kann. Die Standardkarriere erzielt fast keine zusätzliche späte Gefahr. Die fünf Vergleichsarme, der Test ohne Neuladen und der zweite Gildenstandort stehen in der [Validierung](VALIDIERUNG.md). Die Ergebnisse sind keine prognostizierten Siegquoten im freien Spiel.

## Was Frontier verändert

1. **Zwei Plätze, neue Kombinationen.** Storm Step verbindet Annäherung mit kurzzeitigem Magieschutz. Thunderstone bringt Magiekraft gegen körperliche Abwehr. Twin Fang belohnt Präzision und Initiative, zahlt aber zweimal für Rüstung. Eine der bisherigen Techniken muss dafür weichen. Heilen konkurriert mit Bewegung. Guard bleibt eine Hauptaktion. So behält Schutz einen spürbaren Preis. Die günstigere Guard-Variante aus Kombination A bleibt eine Alternative, falls der persönliche Versuch zu wenige echte Schutzentscheidungen zeigt.
2. **Kritquellen und Gegenwehr.** Ein echter W100 prüft jeden berechtigten Schlag. Skill, Waffe, PER, Vorbereitung und tatsächlich aktive Effekte zählen. Der garantierte Hinterhalt kann mit dem eigenen Krit höchstens ×2,4 erreichen. Keine allgemeine Verfehlchance, kein regulärer Flächenkrit. Elite und Boss haben unterschiedliche gefährliche Phasen. Bei Ogern und Panzerbestien sinkt die körperliche Rüstung zugunsten einer magischen Hülle. WIL schützt zusätzlich, der Stufeneffekt beträgt zwei Prozent je Abstand bis maximal zwölf Prozent. Die längere Ogerreichweite entfällt.
3. **Entwicklung aus tatsächlichem Spiel.** 24 mögliche Kampfmotive im Schlussstand, je nach Können, Einsatz und Gegner. Die erste Disziplin berücksichtigt geübte Techniken. In E belohnt ein weiterer Weg genutzte Kombinationen und entwickelte Angriffe. Bei ausgeschöpfter magischer Angriffskraft kann Forked Light auf eine noch freie Kritwirkung ausweichen. Es gelten weiterhin Qualitätsbudget, gemeinsame Grenzen und vier Plätze. Annahme, Ablehnung und Austausch bleiben echte Entscheidungen. Trainings- und Tatwege bleiben erhalten.
4. **Eine Wahl für 400 Gold.** Eine Waffe mit eigenem Effekt, ein magischer Fokus oder sofortiges Lernen konkurrieren um dasselbe Geld. Ein günstigeres Buch kostet Lernzeit. In E kann ein Meister eine passende Waffe für 1.480 G anbieten. Der doppelte Trankpreis bindet in F etwas Geld. Bei Fängen beeinflussen die Tierstufe und der Entfernungsring den Lohn. Bei User36 waren 525 G und 2.700 EP genau eine korrekte Buchung, einschließlich EP-Testfaktor 1,5. Neue Preise ändern keine alten Verträge.
5. **Gefahr hat einen Ort.** Banditen erhalten ihre Signatur stufenweise nach individueller Ausbildung. Regionale Wege, fest angesiedelte Weißbären und Sturmgreife bleiben unabhängig von der Spielfigur. Erst später kann die Gilde passende Arbeit anbieten. Der Weg zum Gebiet kann schon vorher gefährlich sein.

## Wie sich der Entwurf verändert hat

| Runde | Ergebnis, das die nächste Entscheidung geändert hat |
|---|---|
| 1 · Distanz, Tempo, Training und Forge | 14/15 Forge-Karrieren mit Angebot bis zum ersten E-Stopp. Schon 13 von 24 Angeboten Rare. Der Entwurf honorierte zu leichte Erfolge. Für Runde 2 musste die tatsächliche Stärke des Gegners mehr zählen. |
| 2 · Craft | Bei gleichen Starts 7 statt 14 Rare bis zum Ziel ab 29. Nur zwei von 22 Angeboten entstanden ab E. Für späte Ausrüstung und Tränke blieben im letzten Abschnitt kaum Ausgaben. 38 von 39 von Warrior oder Rogue erlernten Eisblitzen wurden benutzt, bei Magiern keiner von 20. Daher eine spät erworbene Disziplin und freiwillige Meisterwaren. |
| 3 · Weave | 14/15 gezielte Käufer erreichten ihre Wunschwaffe. Der Anschlusskampf erzeugte 60/60 Fluchten und trennte die Käufe nicht. Die E-Disziplin funktionierte für Warrior und Rogue, aber die Magier stießen an die MATK-Grenze. Längere Ogerreichweite änderte in 180 Paaren keinen Ausgang. Die größte Lücke war das späte Brett. |
| 4 · Frontier | Zwei feste Reviere. In 36 Läufen 62 erfüllte neue Jagden, 34/137 späte Einsatzkämpfe mit mindestens einem ebenbürtigen Gegner. Fünf Magier erhielten die Ausweichoption, vier nutzten sie später. Erreichbarkeit verbessert, Schwierigkeit weiter offen. |
| Bestätigung | Die Erwerbswege blieben auf neuen Seeds wirksam. In Asterhall kauften 16/18 spezialisierte Figuren ihre Wunschwaffe. Der Nutzen der teuren Spitze bleibt schwer zu isolieren. Bei Anfängern ohne Ausrüstungskäufe und ohne Neuladen erreichten 5/12 das Ziel, unter .314 waren es 7/12. |

## Was ich für die Freigabe trennen würde

**Am stärksten belegt** sind die Erwerbswege aus gezeigter Leistung, nutzbare Alternativen am Effektlimit, der Zugang zu E-Waren und die Trennung von Weltstufe und Spielerwissen. Waffenboni gelten erst, wenn die Figur das passende Stück tatsächlich trägt. Der [Rogue, der einen Eisblitz erlernte und damit Spellweave entwickelte](FE-passive.md), ist der überzeugendste einzelne Beleg für eine offene Entwicklung.

**Persönlicher Spieltest nach Gegenreview.** Einmal Storm Step mit Heavy Slash statt Cleave gegen einen Geist und anschließend eine Gruppe spielen. Als Mage vor dem Kauf entscheiden, ob ein weiterer Fernangriff den Preis wert ist. Mit dem Rogue aus mittlerer Entfernung den ersten Kontakt suchen, dann die gleiche Rolle aus einem echten Hinterhalt erleben. Auf die Verständlichkeit der Warnungen, das erste Passivangebot und das Gefühl beim Verzicht auf eine teure Anschaffung achten. Wer seine ersten vier Plätze füllt, sollte ausdrücklich den Austausch bewerten. Die Simulation sah dafür zu wenige natürliche Fälle.

**Offene Nutzerentscheidungen**

- Soll F vor allem schnell sein oder darf das Erlernen zweier Techniken zusätzliche Aufträge kosten? Bei Priorität auf Tempo würde ich als Erstes den Wert einfacher Feldarbeit prüfen. Die beobachteten zehn Versuche bis E sind kein verbindliches Ziel.
- Sollen Meisterstücke eine gelegentliche Entdeckung bleiben oder ein verlässliches Sparziel sein? Die Ergebnisse hängen stark von dieser Verfügbarkeit ab. Ein pauschaler weiterer Trankaufschlag erreicht den späten Überschuss kaum.
- Ist das häufige erste Ordinary erwünscht? Im festen Standardset wird das erste Motiv pro Klasse vorhersehbar. Die spätere Kombination differenziert stärker. Seltene defensive Wendungen wie Red Reckoning können weiterhin wenig Nutzen bringen. Legendary und Austausch sind technisch geprüft, ihre natürliche Häufigkeit bleibt offen.
- Wie viel Risiko soll ein normaler E-Auftrag haben? Die neuen Reviere schließen Angebotslücken. Für eingespielte Figuren fehlen dort weiterhin Überraschungen. Unterschiedliche Aufgaben innerhalb eines Kampfes, eine Eskortentscheidung oder eine Wahl zwischen Beute und Rückzug wären eher einen persönlichen Versuch wert als weitere pauschale Lebenspunkte.
- Ist ein regelmäßiger Krit mit gruppenabhängigen Spitzen und einem Deckel pro Schlag die gewünschte Kampfsprache? Frontier rettet in einzelnen Situationen viele Siege, erzeugt beim Mage aber mehr Trankverbrauch und beim Warrior mehr Tote als A+K1. Auf dieser Grundlage würde ich keine starre Klassenkorrektur beschließen.

## Lesepfade

- [Spielersicht](SPIELERSICHT.md), [Originalprüfung User36 und User29](FE-original.md)
- [Quellen, Entscheidungen und Annahmen](VERFAHREN.md), [Kampf und Schadensspitzen](FE-combat.md), [Attribute und Entwicklung](ATTRIBUTE.md)
- [Passivkatalog und Erwerb](FE-passive.md), [Wirtschaft und Handel](FE-econ.md), [Reviere und Gildenbrett](FE-orte.md)
- [Ergebnisse der Bestätigung](VALIDIERUNG.md), [Tabellen nach Strategie](TABELLEN.md), [Bedeutung der Messfelder](FE-telemetry.md)
- [Korrekturen der historischen Auswertung](FE-technik.md), [Abnahme, Archiv und Reproduktion](ABNAHME.md)
