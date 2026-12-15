# Wann lohnt sich ein weiterer Gegner?

Forschung auf .293, keine Regeländerung. **Zuerst zwei bis drei Gegner mit einer echten Zielentscheidung erproben.** Vier oder fünf bieten ein gutes seltenes Schaustück für Flächenfähigkeiten. Für gewöhnliche Pflichtplätze im frühen Spiel kippt schon der vierte Gegner im Versuch zwei von fünf Grundkonfigurationen von durchgehendem Sieg zu durchgehender Niederlage. Sechs und acht sind nützliche Lastproben. Aus keiner dieser Zahlen folgt eine feste Obergrenze.

## Der Spielzug vor dem Zahlenvergleich

Gleich hinter dem ersten Knick liegt ein aufgerissener Sack Salz. Zwei Krieger knien darüber. Weiter hinten hebt sich ein glimmender Stab aus dem Staub. Wer auf die dicht beieinander stehenden Gegner zielt, lässt die entfernte Magie zunächst frei wirken. Wer den Stab zuerst erreichen will, gibt den anderen Zeit. Bleibt die erste Reihe beim Vorstoß noch im selben Wirkungsband? Das entscheidet die Linie beim tatsächlichen Angriff. Die Bühne zeigt eine Vorschau, die Erzählung wartet das Ergebnis ab.

Das ist die gewünschte Qualität einer neuen Begegnung. Fünf gleiche Angreifer im selben Band können das selten leisten. Ein einzelner gefährlicher Gegner bietet dagegen einen guten Kontrast, gerade wenn die letzte Begegnung die halbe Manareserve gekostet hat.

## A · 9.840 ausgespielte Laborkämpfe

[Programm](labor/kampf.mjs) · [82 Reihen mit allen Mittelwerten](labor/kampf.csv). Produktfunktionen `character`, `scaleCreature`, `initEncounter`, `choose` und `runCombat`. 120 gemeinsame Seeds pro Reihe, jeweils frischer Level-6-Charakter mit Startausrüstung und zwei gewählten Skills, ohne Heilmittel oder Fluchtstrategie. Attribute gewichtet wie in `tools/sim/balance/engine.mjs`, keine manuelle Schadensformel. Standardtaktik probiert den ersten legalen Angriffsskill auf das erste lebende feindliche Ziel. Aufstellung und Gegner sind experimentell gesetzt, die Erzeugung eines Dungeonplatzes und die Auszahlung sind ausgeklammert. Vollständig beendet, kein offener Lauf. „Sieg“ bezeichnet das Ergebnis der Simulation, keinen Jagd- oder Räumungsnachweis.

**Mittlerer eigener HP-Verlust in Prozent** inklusive Niederlagen, gerundet. † bedeutet 0 Siege in 120 Läufen. Alle übrigen Felder dieser Tabelle haben 120 Siege. Drei bis fünf sind normale Goblins L3 auf SHORT. Trio ersetzt einen durch einen Goblinschamanen L3 auf MEDIUM, Schwarm ebenso bei fünf. Elite ist ein einzelner Elite-Goblin L6.

| Figur | Drei | Vier | Fünf | Trio | Schwarm | Elite |
|---|---:|---:|---:|---:|---:|---:|
| Krieger Heavy Slash | 34 | 60 | 94 | 59 | 100† | 36 |
| Krieger Cleave | 11 | 15 | 19 | 34 | 41 | 45 |
| Magier Arcane Bolt | 85 | 100† | 100† | 89 | 100† | 54 |
| Magier Arcane Wave | 43 | 57 | 71 | 59 | 88 | 68 |
| Schurke Razor Cut / Piercing Thrust | 64 | 100† | 100† | 70 | 100† | 54 |

- **Wiederholung.** Heavy Slash bindet gegen drei im Mittel sechs eigene Aktionen, gegen fünf zehn. Cleave braucht in beiden Fällen zwei. Wave braucht gegen drei normale Gegner 28 MP, gegen das Trio 56 MP. Eine einzige geänderte Rolle macht bereits einen zweiten Angriff nötig, wenn die erste Fläche sie nicht erfasst.
- **Kontrollen.** Verschiebt man nur den dritten gewöhnlichen Goblin auf MEDIUM (`Fern`), verliert Wave 35 % statt 43 %. Mit Schamane auf SHORT (`Eng`) bleibt Wave bei 59 %, Cleave fällt jedoch von 34 auf 16 %. Die Gegner bewegen sich. Anfangsdistanz allein erklärt das Ergebnis nicht. Wird der Schamane zuerst eingeordnet (`Fokus`), sinkt die Aktionszahl der Welle von vier auf drei, beim Schurken steigt der HP-Verlust von 70 auf 88 %. Die Reihenfolge ändert auch die Zuordnung der Zufallsfolge. Das ist ein Vergleich der Aufstellungen, kein isolierter Beweis für optimale Zielwahl.
- **Schutz.** Fine-F-Schwerpanzer senkt den Verlust des Kriegers bei fünf von 94 auf 79 %, beim Trio nur von 59 auf 56 %. Stures Abwechseln von Schutz und Angriff (`defensive`) kostet im Trio beim Krieger mit Hieb alle 120 Kämpfe, beim Bolzenmagier bleiben 7 Siege. Die zusätzliche Zeit unter Beschuss ist real. Ein guter nächster Versuch wäre Schutz nur vor einem bereits angekündigten starken Treffer. Die Messung rechtfertigt keinen pauschalen Buff.
- **Begleitung.** Ein mitkämpfender Frontkrieger desselben Levels mit eigenem Blatt drückt im Trio den Verlust des Bolzenmagiers von 89 auf 0 % und den des Schurken von 70 auf 24 %. Im Schwarm siegt der Schurke mit Begleitung 120-mal, verliert aber immer noch 76 %. Keine Begleiter-Niederlage in diesen Reihen. Keinesfalls daraus auf eine stets sichere Eskorte schließen. Eine zweite Aktion, die Formation und die Zielwahl verändern den ganzen Kampf.
- **Grenzen.** Automatische Züge, ein Level, eine Gegnerfamilie, konstante Kampfstarts, keine Vorratskette, keine Menschen als Tester. Schwellen sind in dieser Stichprobe scharf. Siegquote ist weder Spaß noch eine allgemeine Balanceaussage. F-Ende, E mit Evolution, Bogen, Verbrauchsgegenstände, erschöpfte Gruppe, Deckung, Überraschung und Rückzug getrennt nachziehen. D–S bleiben Entwurfsräume.

## B · Was davon die Spielbühne trägt

[Bühnenprobe](labor/buehne.mjs) · [Daten](labor/buehne.csv). Ein Eröffnungszug je Größe und Skill, Seed 173, gleicher Magier L6 mit Wave und Bolt, sichtbare normale Goblins L3 auf SHORT, keine Deckung. Aus `combatView` und `preview` über `playerTurn` zu `combatResult` und `battleScore`, dazu `combatBlock` und `turnContext`. Die Tabelle zeigt Wave. Zeit ist die Summe der Rezeptdauern bei 1×. Zeichen zählen den reinen Engine-Text ohne Lore und ohne ST-Verlauf. Keine gemessene Browserlatenz, keine Modellantwort.

| Gegner | Initiative inkl. PC | gegnerische Aktionsdatensätze | Regieschritte | Dauer 1× | Kampfblock zu Beginn | ganzer Engine-Block danach | PC-HP von 155 |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 4 | 11,57 s | 501 | 4.540 | 133 |
| 3 | 4 | 6 | 10 | 24,99 s | 761 | 5.781 | 89 |
| 4 | 5 | 8 | 13 | 31,70 s | 881 | 6.371 | 65 |
| 5 | 6 | 10 | 16 | 38,41 s | 1.001 | 6.977 | 46 |
| 6 | 7 | 12 | 19 | 45,12 s | 1.121 | 6.833 | 25 |
| 8 | 9 | 15 | 25 | 58,40 s | 1.361 | 8.537 | 0 |

Die Probe prüft das Datenmodell der echten Oberfläche. Bei allen 14 Fällen waren so viele unterschiedliche Beschriftungen, gültige Zieloptionen und anwählbare Feinde wie Gegner vorhanden. Drei gleichnamige wurden A/B/C. Wave bot hier ein gemeinsames Band und traf so viele verschiedene Ziele wie vorher angezeigt. Bolt traf stets eines. Bei drei handeln alle drei vor Alaric und alle drei noch einmal bis zur nächsten Eingabe. Ein einziger Klick kann also mehrere feindliche Aktionsfolgen umfassen. Bei acht fiel der PC. Der Kontext wächst je nach Kampfende, Wirkungen und Auswahl optionaler Teile ungleichmäßig. Bei fünf gegenüber drei sind es hier 1.196 zusätzliche Zeichen pro erster Antwort, grob 279 Token nach der lokalen Zeichenheuristik.

**Konsequenz für IV Plus.** `src/ui/stage/combat.js` führt Figuren und Liste auf denselben Composer, die Initiative zeigt aktive bekannte Figuren, die Vorschau unterscheidet Zielanker, festes Band, Bewegung und frühere Züge. `preview` validiert den Entwurf erneut je Kandidat. Mehrere Bänder, enge Spalten, gleiche Namen, Bewegung vor dem Treffer, Gegner außerhalb der Sicht, Außenstehende und Begleiter sind der nächste wirkliche Belastungstest. Vor einer Ausweitung am Desktop gezielt letzte Figur per Maus und Liste, Tastatur, Farbmarkierung, volle Deckung, Perspektive, Neuwahl nach Revision, Scrollposition, Unterbrechung und Überspringen prüfen. Keine Aussagen zu Pixellesbarkeit oder FPS aus dieser Node-Probe.

Tempo 2×/3× und Überspringen existieren. Bei acht wären selbst 3× rechnerisch rund 19,5 s für diese Folge. Erst Häufigkeit und Choreografie verbessern. Bei Bedarf gleichartige kurze Reaktionen im Bild zusammen zeigen, Fokuswechsel, erste Gefahr, Niederlage und wichtige Effekte lesbar halten. Für die Erzählung identische Fehlschläge bündeln, jede Zustandsänderung, Reihenfolge mit Konsequenz, Zielzuordnung und PC-Entscheidung erhalten. Vollständiges Protokoll und Berechnung bleiben unangetastet. Vor Freigabe mit Menschen Zeit bis zur nächsten sinnvollen Entscheidung, Fehlklicks, übersprungene Sequenzen und Verständnis des letzten Schadens prüfen.

## C · Was der lebende Dungeon schon kann

[Verbindliche Leitplanken `5, `7](../../02_DESIGN_KANON.md) · [Produktquelle living.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine/src/v4/living.js) · [Zeitprobe](labor/bestand.txt)

- Beim ersten relevanten Kontakt etabliert `establishEvents` eine echte Dungeonwurzel. Tor mit Anforderungen, Eintrittsgruppe, Pass, Kapazität, Gesellschaften, Ressourcen, Etagen und feste Begegnungsplätze. Die generischen Plätze sind zwei Minionplätze (2–3 und 1–3) und Wache bzw. finaler Boss. Eigene Definitionen haben Vorrang. `rules.living` sieht F/E/D/C/B/A/S mit 3/4/5/6/7/7/7 Tagen und Kapazitäten 8/8/6/6/5/4/4 vor. Das ist keine zulässige Gegnerzahl. Alle drei redaktionellen Beispiele setzen drei Tage.
- `floorRun` wählt je Zyklus, Etage und Platz **eine** Art aus ihren Alternativen, zieht individuelle Level nach Rolle und nur bei Minions eine Gruppengröße. Die Wache ist kein zweiter Miniontrupp. Bei F etwa 1–5, 4–8 und 5–9 als Rollenspannen. `trackPace` erhält die räumliche Abfolge aus Zyklus 1. Keine per Reset neu erfundenen Wege. `runNow` als Vorschau auf eine fällige Ziehung darf die konkrete laufende Instanz nicht für Fortschritt ersetzen.
- `syncEvents` rechnet fremde Gruppen bis zur Fälligkeit, erneuert, rechnet weiter und prüft Räumung. Kein Reset im Kampf. Eine belegte Etage kann einmal zurückgestellt werden. `resolved` zählt fremd übernommene Plätze oder vollständig erledigte Individuen. Erst wenn alle Plätze erledigt sind, bekommt Alaric die Räumung bei mindestens der Hälfte eigener Plätze **oder** eigenem Hauptplatz. Kein fremder Einzelkill für ihn. Die gewöhnliche Räumungsaufgabe übersteht die Fremdräumung. Die tatsächliche Etageninstanz, überlebende Individuen, das einmalige Recht je Rolle und bereits erworbene Nachweise bewahren. Rückweg in Reihenfolge, Return Stone nur für Alaric.
- **Zeitprobe.** Aus Kopie von U33 bei Eingabeindex 5 alle drei Wurzeln berührt, außerhalb geblieben, Uhr in 12 Tagesschritten fortgeschrieben. 12 Resets, vier Räumungen durch andere, keine durch Alaric. Am Tag 2 schon 1/1/2 fremde Plätze in Warrens/Grotto/Catacombs. In Mossback wechselten die ersten beiden Plätze von je drei Scouts und Warriors auf je zwei Lookouts und Spearmen, Chief L7 auf L6, auf der zweiten Ebene Schamane L21 auf L22. Glimmerdeep zeigte im zweiten Zyklus zwei Glass Beetles und zwei Mineral Slimes auf getrennten Plätzen. Das sind Engine-Ereignisse einer Zeitprobe, keine nachträgliche Behauptung über den gespielten Verlauf.

## D · Drei Gegenentwürfe für neue Belegungen

| Bühne | Heute mit Platzalternativen erzählbar | Späteres Experiment, jeweils gleicher Abschnitt |
|---|---|---|
| Mossback Warrens, F, Salzvorrat | zwei Späher, dann einzeln der Träger, am Ende der Chief | Zweierwache und ein Schamane als ein gemischter Platz. Im nächsten Zyklus drei Träger ohne Hinterreihe. Einzeln gestellte Wache als Kontrast belassen. |
| Glimmerdeep Grotto, F, Kristallhaut | erst Käfer, dann Schleim, dann Königin. Licht im Chitin verrät die Besetzung erst bei Sicht | Ein langsamer Panzer und ein zerbrechlicher magischer Angreifer. Seltener ein besonders großer Käfer anstelle des Paars. Reflexionen sind keine zusätzlichen Gegner. |
| Old Crown Catacombs, E in der Tiefe | wenig Körper, hörbare einzelne Schritte, ein gefährliches Ende | Ein bestätigter Fernkämpfer hinter zwei Gebundenen. Bei der Erneuerung stattdessen ein einzelner Träger einer alten Standarte. Dieselbe Beutefamilie, anderer Eröffnungszug. |
| The Sunk Mill, Atlasziel als Studienfall | zunächst nur Ortsname und Lage. Kein freier Dungeonzugang aus dem Symbol | Ein späterer kurzer Dungeon mit weitem stillem Zulauf, dichtem Mühlenrad und einsamem Hüter. Beim ersten Anblick verraten unterschiedlich tiefe Wasserlinien die Größen der sichtbaren Tiere. Ein freier Rückweg bleibt wertvoll. |

**Fernkampf ehrlich abbilden.** Von 19 Grundankern bieten Geist und Goblinschamane magische Reichweite, die anderen Körper sind im Grundprofil physisch auf Kontakt ausgerichtet. Für einen Schützen erst tatsächlich vorhandene Reichweite, Ausrüstung, Munition und Verhalten prüfen. Für die erste Probe reicht der Schamane. Ein behaupteter Bogen in der Prosa erzeugt keine Fernattacke. [U33](../../testrun_10b/user-20261215-024428-290/REVIEW.md) beschreibt bereits abweichende Waffen und Fehlversuche an der Wegführung. Keine zusätzliche Tür für jede Variation.

**Umsetzungsidee.** Am bestehenden Platz eine kleine Auswahl vollständig überprüfter Besetzungen. Pro Instanz einmal auswählen, Mitglied mit stabiler Identität, Anker, Art, Level, Körper und Rolle materialisieren. Bestehende Einzelart bleibt der Standard. Größe und Art an sämtlichen Lesern prüfen, insbesondere `cullPopulation`, Platzsuche, Fremdübernahme, Darstellung, XP, Leichen, Entkommen, Räumung, Wiedereintritt und Verfall. Die Anzahl offener Plätze bleibt dieselbe. Keine zufällige Neuziehung beim Laden oder nach Sichtung. Gemischte Gruppen zuerst nur an neuen Minionplätzen ohne laufenden artgebundenen Nachweis. Seltene Variante ersetzt ein Mitglied vor der ersten Sichtung, kein zweiter Bossanspruch. Erkundete Geografie und tatsächlich bekannte Besetzung unterscheiden. Verschiedene Dichten zwischen Dungeons redaktionell entwerfen, bestehende Plätze nicht pro Besuch verschieben.

**Was dagegen spricht.** Ein sehr großer gemischter Platz kostet für die Räumung heute so viel wie ein einzelner. Eine fremde Gruppe könnte überproportional viel Arbeit erledigen. Den Platzwert und die Verteilung fremder Übernahmen im Pilot messen, die Kreditregel unangetastet lassen. Keine zweite Gegnerwelle aus PULSE oder einer erzählten Tür. Ein milder dichterer Test ersetzt eine vorhandene Dreiergruppe durch zwei gewöhnliche und ein anderes Mitglied. Ein harter Test ersetzt zwei bestehende kämpfende Personen durch eine Elite. Keine parallele Aufrüstung aller Plätze.

**Progression und Markt.** In B sind pro Goblin 200 XP beim Eintritt festgeschrieben. Bei vollständigem berechtigtem Solosieg wären drei 600 und fünf 1.000 vor etwaigen weiteren Buchungen. Der Schritt L6→7 kostet 600. Die größere Gruppe kann im selben Zwei-Aktionen-Fenster fast zwei Drittel einer weiteren L6-Schwelle und zwei zusätzliche potenzielle Körper bringen. Tod, tatsächliche Beute, Bergung, Marktannahme, XP-Teilung und Questnachweise separat messen. Kein garantierter Goldwert pro Körper, kein zusätzlicher Proficiency-Punkt je Flächentreffer. Ein Archiv mit XP-Testfaktor 1,5 nicht mit dem Labor verwechseln. Pro Expedition XP je berechtigter Person, PP, verdiente Erstbelohnungen, verkäufliche Mengen, tatsächlichen Nettoerlös nach Verbrauch und Heilung, Rastzahl, Fremdanteil und Abbrüche vergleichen. Zuerst Zusammensetzung bei ähnlichem Gesamtbestand variieren.

Der [Fachplan E, `0](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) zeigte schon die Wirkung von Gefolge, Spielpolitik und Aufstieg während einer ganzen Etage. Die [älteren Fehlerfälle des Dungeonreviews](../AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md) eignen sich als Regressionstests, insbesondere Flucht, erneuerte Instanz und verschobener Erstkontakt. Sie sind keine erneute Fehlerdiagnose für .293.

## Reproduktion

Node 24.22.1, `P` zeigt auf `avereth-engine` eines separaten Checkouts von `c6940e92`. Aus diesem Forschungsordner ausführen. Die Programme lesen nur lokale Module, Weltquellen und archivierte Eingaben.

```sh
node labor/kampf.mjs "$P" | diff -u labor/kampf.csv -
node labor/buehne.mjs "$P" | diff -u labor/buehne.csv -
node labor/bestand.mjs "$P" | diff -u labor/bestand.txt -
```

Optionale letzte Zahl bei `kampf` ändert die Wiederholungen, bei `buehne` protokolliert sie die gewählte Größe und bei `bestand` den ausgewählten Archivindex. CSV-Zähler für Sieg, Ausfall und offene Kämpfe sind absolut. Ab Runden folgen Mittelwerte. Mehrziel zählt PC-Aktionen mit mindestens zwei verschiedenen Strike-Zielen. `skill` zählt separate Skill-Aktionen, Angriffe werden als Angriff geführt. Der Rundenzeiger kann schon auf der nächsten Runde stehen.
