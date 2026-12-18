# 10 · GPT-Gegenreview der gemeinsamen Simulationswerkzeuge

18.12.2026 · [Abschlussbericht 09](09_ABSCHLUSSBERICHT.md) · [Messreihen 08](08_REIHEN.md) · [Aufbau 01](01_ARCHITEKTUR.md) · [Werkzeugstand 3051499f](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3051499f8c4295abc100cf90b1a4860a6ef5e001/avereth-engine/tools/sim)

## Urteil und Reichweite

**Die gemeinsame V1 behalten. Vor der ersten breiten Balancingrunde die Messfehler korrigieren.** Einzelne mechanische Fragen lassen sich jetzt schon prüfen. Für Änderungen an XP, Gegnerwerten, Preisen oder Belohnungsteilung reichen die bisherigen Laufbahnen allein nicht aus. Dieses Kapitel ergänzt den Originalbericht. Es erteilt keine Produktfreigabe und ändert keine Spielregel.

| Stand | Bedeutung |
|---|---|
| `experiment/adventure-simulation-lab` · `3051499f` | Geprüftes Werkzeug, Grundlage [A0 .311](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66). Der Vergleich mit der Basis berührt nur `avereth-engine/tools/sim/` und `.gitignore`. |
| `main` · `580bd6cc` vor diesem Nachtrag | Dokumentation, einschließlich der Abschlussberichte und des [persönlichen Laufs U36](../../testrun_10b/user-20261218-083104-311/REVIEW.md). |
| [A0 .313](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9) | Neuerer Produktstand mit [.312 Feinschliff](../AVERETH_FEINSCHLIFF_U36/README.md) und [.313 Rendering](../AVERETH_UI_RENDERING_ARCHITEKTUR_II/README.md). Die nachstehenden Messwerte gehören zu .311. Keine Aussage über die lokale Installation. |

**Was sich bewährt.** Eine Figur mit gemeinsamem Zustand und Journal durchläuft Gilde, Handel, Reise, PULSE, Kampf, Rast, Abgabe und Entwicklung. Spielzüge, Buchungen und Aufstieg verwenden weitgehend die produktiven Funktionen. Einzelaufgaben, Varianten im Speicher, wiederholbare Zufallsfolgen und parallele Ausführung sind die richtige Basis für weitere Module. Diese Trennung beibehalten. Die Produktregeln bleiben in der Engine. Alle Vergleiche müssen lokal ohne LLM, OpenRouter, Erzählung oder SillyTavern möglich sein.

**Wichtigste Einschränkung.** Eine korrekte Buchung beweist weder eine sinnvolle Spielerentscheidung noch einen korrekten Gruppenvergleich. Ein und dieselbe Figur kann zwanzigmal am selben Gegner scheitern, während das Journal jedes Mal korrekt zurückspringt. Für Spielgefühl, Sterberisiko und verlorene Eingaben braucht es dann drei verschiedene Auswertungen.

### Einstieg für die Umsetzung

- **Zuerst die Messung absichern.** ASL-01 bis ASL-04 behandeln vermischte Vergleichsgruppen, Rücksprünge, Gruppenanteile und Ankünfte. Das sind die größten Risiken für falsche Entscheidungen.
- **Dann die vorhandenen Module verbinden.** ASL-05 bis ASL-07 betreffen die Vorschau, die Zugprotokolle, den Schnellmodus, die Statistik und wirksame Konfigurationen.
- **Mit einem kleinen Praxisfall abschließen.** ASL-08 bis ASL-10 verbinden eine Fangaufgabe mit klarer Herkunft, Gegnergruppen und den tatsächlich genutzten Fähigkeiten aus U36.
- **Abschnitt 6 begrenzt die Abnahme.** Die Experimente in Abschnitt 5 sind der spätere Arbeitsvorrat. Im Korrekturschritt bleiben die Produktwerte unverändert.

## 1 · Eigene Nachprüfung

Lokaler Export des geprüften Stands, Node 24, Befehle ab `avereth-engine/`. Keine Produktänderung und keine kostenpflichtigen Aufrufe. Die vier Reihen wurden für diese Gegenreview nachgerechnet. Sie sind **keine** Liste vollständig zu wiederholender Pflichtläufe.

| Prüfung | Eigener Befund |
|---|---|
| `node tools/sim/cli.mjs test` | 44 von 44 Werkzeugtests bestanden. |
| `e2_crosscheck` | 25 von 25 Gruppen, 260 von 260 Spielzug-/Kernvergleichen stimmen in den geprüften Merkmalen überein. Das prüft weder alle Zwischenschritte noch die Unverändertheit des aufrufenden Zustands. |
| `e7_spirit` | 864 Einzelkämpfe. Zusätzlich alle 72 Kämpfe auf L10 gegen zwei gleichstufige Geister mit Aktionsprotokoll nachgestellt. |
| `e7_rise` | 336 Laufbahnen, sieben Strategien auf 48 gemeinsamen Seeds. 328 erreichen E, acht enden am Rücksprunglimit. |
| `e7_risk` | 384 Laufbahnen, vier Strategien und zwei Todesregeln auf 48 gemeinsamen Seeds. 74 Todesfälle in den 192 Läufen mit endgültigem Tod. |
| Beide Laufbahnreihen | Keine gemeldeten Zustandsverletzungen. Die nachfolgenden Gegenproben zeigen Lücken der Messung außerhalb dieser Prüfungen. |

Reproduktion einer Reihe mit `node tools/sim/cli.mjs run tools/sim/configs/e7_rise.json --workers 4`. Für die anderen Reihen den Dateinamen ersetzen. Die Detailauswertung stützt sich auf `results.jsonl` und die tatsächlich ausgeführten Aktionen. Rohzahlen verschiedener Strategien auf demselben Seed sind gepaart. Bei der Interpretation der 720 Laufbahnen ist die Wiederverwendung dieser Seeds zu berücksichtigen. Die Etappe-6-Laufzeiten, die übrigen Reihen und die 960 Laufbahnen aus Kapitel 09 bleiben Angaben des Implementierers, soweit hier keine eigene Gegenprobe genannt ist.

## 2 · Was die Todeszahlen tatsächlich zeigen

### 2.1 Ersttod, Wiederholungen und Gegnerstufe

| Auswertung aus `e7_rise` | Ergebnis |
|---|---|
| Todesereignisse einschließlich erneuter Versuche | 237, davon 174 mit Gegneranker `spirit` |
| Laufbahnen mit mindestens einem Tod | 43 von 336 |
| Laufbahnen mit mindestens einem Geistertod | 12 von 336, verteilt auf neun verschiedene Seeds |
| Erster Tod je betroffener Laufbahn | 24 mit Anker `goblin`, 9 `spirit`, 5 `boar`, 2 `armored_beast`, 2 `aquatic`, 1 `arthropod` |
| Geistertode in den acht Läufen am Rücksprunglimit | 164 der 174. Sechs Läufe mit je 21, zwei mit je 19 Geistertoden. |
| Zahl und Art der Geister bei diesen 174 Todesereignissen | Immer **ein** Gegner am Jagdort, 171 Water Shades und 3 Gale Spirits. In jedem Fall war genau ein Abschuss gefordert. |
| Tatsächliches Gegnerlevel minus PC-Level beim Tod | +4 in 27, +5 in 51, +6 in 71, +7 in 16, +8 in 9 Fällen. Kein gleichstufiger Geist. |

Zur Kontrolle je Laufbahn die Einträge mit `death` in `contract_log` in Reihenfolge lesen. Für die Erstursache den ersten Eintrag verwenden. Die obige Zuordnung nimmt den ersten protokollierten Gegneranker, keinen behaupteten letzten Treffer. Bei gemischten Gruppen künftig alle Gegner und, wenn belegt, den tatsächlichen Verursacher erfassen. Den Abstand aus `death.foes` und `pc_level` bilden, nicht aus der Mitte des Aushangfensters.

In `e7_risk` mit `death_policy=end` entfallen von 74 Todesfällen 35 auf den Goblin-Anker (30 am Ziel, fünf auf dem Heimweg) und 19 auf Geister. Der Goblin-Anker umfasst mehrere Arten. Die Klasse allein erklärt die Unterschiede nicht. Der Extremfall `riskant` sucht Arbeit sechs bis acht Stufen über dem eigenen Level und kauft keine Heiltränke nach. Er gehört separat ausgewiesen.

**Folgerung für B1–B3.** Die wiederholten Fehlschläge sind ein echter Befund über die aktuelle Laborstrategie. Wie gefährlich ein Gegner pro Begegnung ist, lässt sich erst mit der Zahl aller entsprechenden Begegnungen bestimmen. Zuerst Levelabstand, Auftragswahl, Startdistanz, Gruppengröße und Verhalten nach einer Niederlage kontrollieren. Die Werte der Geister und MDEF bleiben plausible Prüfvarianten.

### 2.2 Warum der Schurke gegen zwei Geister gewinnt

`e7_spirit`, Level 10, gleiches Gegnerlevel, Startdistanz `MEDIUM`, Gegner erklären den Kampf, Profil `natürlich`, Starterausrüstung, Flächenset und zwei HP-Tränke. Gegen **einen** Geist gewinnen alle drei Klassen je 24 von 24 Kämpfen. Gegen **zwei** Geister zeigen die tatsächlichen Kampfaufzeichnungen Folgendes.

| Klasse | Siege | Tatsächlich ausgeführte Züge auf L10 |
|---|---:|---|
| Warrior | 0/24 | In allen 24 Fällen zuerst Bewegung, dann Cleave, dann zwei Gegenstandsaktionen. |
| Rogue | 24/24 | In allen 24 Fällen zuerst am Zug und dreimal Fan of Blades. Der Schurke erreicht die Gruppe sofort mit seinem Angriff. |
| Mage | 0/24 | In allen 24 Fällen handeln zuerst die Gegner. 17-mal Arcane Wave und zwei Gegenstandsaktionen, fünfmal zwei Arcane Waves und eine Gegenstandsaktion, zweimal zwei Arcane Waves. |

Kontrollseeds für `fight` mit `trace:'all', keepRecords:true` sind `2358195218` (Warrior), `2785385013` (Rogue) und `1124343764` (Mage). Bei L5 gegen zwei Geister gewinnt der Warrior ebenfalls keinen Kampf, kann aber in drei Fällen fliehen. Niederlage, Flucht und Tod getrennt lassen.

Die Kombination aus Reichweite, Initiative, Schadensverteilung und dem Zugverbrauch für Heilung ist eine begründete Erklärung. Der jeweilige Einzelanteil ist noch offen. Ein Angriffsversuch, der tatsächlich nur zur Annäherung führt, kostet wertvolle Zeit. Ein Trank kann den nächsten Treffer abfedern oder bloß einen aussichtslosen Kampf verlängern. Deshalb dieselbe Situation auch mit anderer Startdistanz, einer anderen legalen Fertigkeitenauswahl und einer veränderten Trankentscheidung prüfen, jeweils **eine** Änderung pro Vergleich.

## 3 · Korrekturen am Werkzeug

Die Pfade beziehen sich auf [`avereth-engine/tools/sim/` bei 3051499f](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3051499f8c4295abc100cf90b1a4860a6ef5e001/avereth-engine/tools/sim). **P0** schützt die Aussage der ersten Vergleichsreihen. **P1** schützt die Verwendung des jeweiligen Moduls in gemeinsamen Laufbahnen. **P2** kennzeichnet spätere Erweiterungen. Wo die Review nur einen Pfad im Code belegt, steht die praktische Auswirkung ausdrücklich als Prüfpunkt.

### ASL-01 · P0 · Vergleichsgruppen und Paare eindeutig machen

**Reproduziert.** `tactics/tasks.mjs` gruppiert mit `CELL`, darin fehlen u. a. Ausrüstung, Skillset, Attributverteilung, Tränke und Eröffnung. Ein sonst gleicher Kampf mit `gear = starter / exceptional` und vier Wiederholungen pro Seite ergibt eine Zelle mit acht Kämpfen. Damit verschwindet genau der Unterschied, den wir messen wollen. Das Problem betrifft die Zusammenfassung und daraus abgeleitete Exporte. Die einzelnen Rohfälle sind unterscheidbar.

`adventure/tasks.mjs` trennt in den Detailzellen die Variante, in `series`, `classes` und dem Referenzschlüssel aus `pair`, `rep` und `death_policy` fehlt sie. Zwei Strategien × zwei Varianten ergaben vier Detailzellen, zwei zusammengefasste Strategiereihen und nur einen vermischten Paarvergleich. In der Referenz-Map kann die spätere Variante die frühere überschreiben. Die ursprüngliche E7-Reihe arbeitet mit nur einem Contentstand. Dieser konkrete Variantenfehler betrifft vor allem die als Nächstes geplanten A/B-Läufe.

**Codeprüfung.** Auch `travel/tasks.mjs` lässt u. a. `prefer`, Tierparameter, Tempo und Frist aus dem Gruppenschlüssel und gibt die erste Planzeit der Gruppe aus. Weitere Zusammenfassungen wie Kampfketten, Builds und Schnellmodus mit demselben kleinen Prüfmuster kontrollieren. Die Markdown-Berichte enthalten teilweise ungeschützte `|` innerhalb des Zellnamens, wodurch Spalten verrutschen.

**Korrektur und Nachweis.**

- Die vorhandenen normalisierten Fälle des Runners nutzen. Pro Messung effektive Parameter, eindeutige Fallkennung, Variante, Wiederholung und Seed nachvollziehbar machen. Ein Anzeigename allein ist kein Schlüssel.
- Detailgruppen standardmäßig getrennt lassen. Zusammenfassungen dürfen nur ausdrücklich gewählte Dimensionen zusammenfassen. Die entfernten Dimensionen und die Zahl gültiger Fälle ausweisen.
- Strategien **innerhalb** derselben Variante vergleichen. Beim Vergleich von Contentvarianten dieselbe Strategie und denselben übrigen Fall festhalten. Gleicher Seed allein beweist kein gültiges Paar. Fehlende, doppelte oder mehrdeutige Referenzen ausweisen und den betroffenen Vergleich sperren. Reihenfolge der Varianten darf das Ergebnis nicht verändern.
- Kleine Gegenproben genügen. Zwei Ausrüstungen × vier Wiederholungen müssen 2 × 4 ergeben. Zwei Strategien × zwei Varianten müssen vier Detailgruppen und bei Strategie als Vergleichsachse zwei getrennte Vergleiche ergeben. `fast` und `sheltered` auf derselben Strecke müssen erkennbar bleiben. JSON, Markdown und Export müssen übereinstimmen.

### ASL-02 · P0 · Rücksprung, Wiederholungen und Ergebnisgrößen

**Reproduziert.** `adventure/loop.mjs` stellt den Journalstand vor dem Zyklus wieder her. Mehrere Laborkennzahlen werden vorher in `run` verändert. Bei Seed `4`, Warrior L1, Glassmere, keine HP-Tränke, Profil `draufgänger`, Strategie `draufgaenger` mit `work_offset:[4,5,6]`, `potion_stock:0` und `comfort:1`, nur ein Auftragsversuch, bleiben nach dem Rücksprung 30 Gold. `gold_by` enthält nur −20 Registrierung. Trotzdem stehen eine Übernachtung und 20 Gold als Minimum in der Auswertung. Die −10 Gold für die Herberge liegen im verworfenen Abschnitt. Ein zwischenzeitliches Minimum ist als Erfahrungswert nützlich, braucht aber eine eigene Bezeichnung.

**Korrektur.** Zwei Perspektiven sauber trennen.

1. Im gültigen Spielstand zählen tatsächlich verbliebene Käufe, Verkäufe, Übernachtungen, Goldminimum, Ausrüstung, Fortschritt, offene Ziele und Abgaben. Aus dem Journal ableiten oder die relevanten Zähler und Entscheidungen am Rücksprungpunkt wiederherstellen. Auch Zielkauf, Bedarf und weitere entscheidungswirksame Felder prüfen.
2. Im gesamten Spieleraufwand zählen zusätzlich gescheiterte Versuche, verworfene Eingaben, Todesfälle, Rücksprünge und verlorene Zeit. Diese Daten niemals wegfiltern. Das Gedächtnis der Laborstrategie über einen gerade gescheiterten Versuch bewusst getrennt vom Spielstand halten.

`contracts` zählt heute auch Versuche. Eine Quest-ID, ein Versuch und eine erfolgreiche Abgabe sind unterschiedliche Einheiten. Jeweils gesondert ausgeben, einschließlich Herkunft, Wiederholung, Abbruchgrund und Fortschritt vor dem Tod. Für Laboraufträge eine stabile Kennung verwenden. Bei `maxReloads=20` erfolgt zurzeit die 21. Wiederherstellung vor dem Abbruch. Die Grenze vor dem nächsten Rücksprung prüfen. 21 Todesfälle können bei 20 Rücksprüngen legitim sein. Bei Limit 0 darf es keine Wiederherstellung geben.

**Empfehlung zur Spielweise.** Die bisherige beharrliche Wiederholung als eigenen Belastungsfall behalten. Im normalen Profil nach ein bis zwei gleichartigen Niederlagen die Wahl anhand bekannter Informationen ändern, etwa erst rasten, Vorräte ändern, ein anderes Ziel nehmen oder abbrechen. Wenn keine Alternative besteht, das sichtbar beenden. Keine Vorschau auf versteckte Würfe und kein automatisches Erzwingen eines Sieges.

**Pflichtzahlen.** Anteil der Laufbahnen mit mindestens einem Tod, erster Tod, Ereignisse einschließlich Wiederholungen, Begegnungen je Art und Levelabstand mit Ausgang, Verluste pro Laufbahn, erreichte Ziele und Abbrüche. Gold am ersten Erreichen von E getrennt von Gold am Laufende aller Figuren messen. Für jede Kennzahl Zähler, Nenner und Zeitpunkt nennen. `rank !== 'F'` genügt nur in der derzeitigen engen F/E-Frage. Künftige Rangziele explizit vergleichen.

### ASL-03 · P0 · Gruppenlohn und XP vergleichbar berichten

**Reproduziert.** In 95 der 96 Gruppenlaufbahnen von `e7_rise` weicht die Summe von `contract_log[].xp` vom persönlichen Journal `xp_by.quest` ab. Bei `gruppe1`, Seed `1723553350`, stehen 10.258 XP im Auftragsprotokoll und 5.608 XP im persönlichen Journal. Die Gilde misst persönliche Differenzen. Der Ersatzauftrag übernimmt in `adventure/loop.mjs` aus `econ/career.mjs::payContract` den Gesamtwert vor Teilung. Der gleiche Unterschied ist bei `pay` zu beachten. Das belegt einen Berichtsfehler. Es gibt hier keinen Nachweis einer doppelten Produktbuchung.

**Korrektur und Nachweis.** Pro Quelle Gruppenbrutto, persönlicher Nettoanteil, Anteile der Gefährten und ggf. offene Forderungen getrennt führen. In Solo- und Gruppenfällen mit echter Gildenabgabe und Laborauftrag müssen die persönlichen Summen zu den entsprechenden Journalposten passen. Beim Gold auch spätere Auszahlungen und anderweitige Einnahmen trennen. Rücksprünge bei der Summenbildung berücksichtigen. Keine nachgebaute Belohnungsformel.

### ASL-04 · P0 · Ankunft, Frist und Abgabe trennen

**Zwei eigene Gegenproben.** Jeweils Warrior L6 ohne zusätzliche Tränke, Profil `vorsichtig`, Start `loc.glassmere`, Ziel `loc.blackgate`, Gefahr `{level:'pc',offset:[-1,1]}`.

- Seed `6`, `travel/journey.mjs::journey`, `deadlineMinute:999999`. Ergebnis `returned`, Endort Glassmere. Trotzdem enthält `deadline` eine Ankunft zur Minute 1161 und `late:false`. Das Ziel wurde nie erreicht.
- Seed `8`, `econ/career.mjs::job` mit `{fam:'probe',site:'loc.blackgate',level:6,row:{fight:false}}` und Heimort Glassmere. Hinweg `arrived`, Rückweg `returned`, Endort Blackgate, Gesamtausgang `done`. Die Arbeit am Ziel kann beendet sein, der Rückweg bleibt offen. Der Laborpfad kann bei `done` bereits die Belohnung veranlassen. Ob in einem konkreten regulären Gildenlauf Geld falsch ausgezahlt wurde, wurde dadurch nicht nachgewiesen.

**Korrektur und Nachweis.** Getrennte Ergebnisse für Ziel erreicht, Arbeit erledigt, Heimkehr und mögliche Abgabe. Frist ab dem tatsächlichen Erreichen des vorgeschriebenen Orts berechnen. Bei Umkehr ohne Ankunft keinen positiven Zeitpuffer ausweisen. Für pünktlich, verspätet und nicht angekommen eindeutige Nenner führen. Ein abgebrochener Heimweg darf keine Ortsänderung zur Gilde vortäuschen. Die vorhandenen Abgaberegeln der Engine verwenden. Die beiden Seeds und eine reguläre Heimkehr reichen als kleine Gegenprobe.

### ASL-05 · P1 · Schneller Kampfpfad und ehrliches Aktionsprotokoll

**Reproduziert.** `tactics/fight.mjs` verspricht für `path:'core'` einen unveränderten Abenteurer. `spawn` und Zähler laufen bereits vor der Kopie. Bei einem isolierten Kernkampf gegen zwei Wölfe auf L5 blieben zwei Gegner und 14 zusätzliche Journalereignisse beim Aufrufer. Frische Figuren pro Einzelkampf begrenzen derzeit die Wirkung. Als Vorschau innerhalb einer laufenden Karriere könnte der Aufruf Folgezustände verfälschen.

**Korrektur.** Vor dem ersten verändernden Schritt isolieren. Bei einer reinen Vorschau müssen Zustand, Journal, Zähler und Zufallsfolgen für den nächsten echten Zug unverändert bleiben. Einen anschließenden echten Kampf mit und ohne vorherige Vorschau vergleichen. `play` bleibt der verbindliche Buchungspfad für Karrieren. Die 25 Vergleichsgruppen nach diesem Eingriff einmal prüfen.

**Ebenfalls reproduziert.** Beim L10-Warrior aus 2.2 steht im ersten `trace.booked` Cleave, im tatsächlichen PC-Kampfprotokoll `move`. `choose` übernimmt bei erfolgreichem Schritt die vorgeschlagene Aktion. Eine angenommene Deklaration kann zunächst Bewegung oder nur Gegneraktionen auslösen. Gewünscht sind Entscheidung, angenommene Deklaration, tatsächlich ausgeführte Aktion(en), Akteur und ggf. Ablehnung/Ersatz. Kompakte Zusammenfassung als Standard, vollständiger Verlauf nur auf Abruf. Bei Gegnergruppen zusätzlich Startdistanz, Zugreihenfolge und Zahl der Gegneraktionen vor dem nächsten eigenen Zug festhalten, soweit aus dem Kampf ableitbar.

### ASL-06 · P1 · Statistik, Fehler und wirtschaftlicher Schnellmodus

- **Reproduziert.** `core/stats.mjs` liefert für `mcnemar(550,550)` den Wert `NaN`. Bei symmetrischen 1.100 abweichenden Paaren ist der zweiseitige p-Wert 1. Die direkte Berechnung von Binomialkoeffizient und `0.5 ** n` läuft numerisch aus dem Bereich. Eine stabile Berechnung verwenden, kleine exakte Fälle, Symmetrie, große ausgeglichene sowie stark einseitige Fälle prüfen. Effektgröße und Fallzahl vor dem p-Wert zeigen. Bei methodischer Näherung diese benennen.
- **Codeprüfung.** `core/runner.mjs` kann eine Ausnahme als Zeile mit `status:'error'` weiterreichen. Der CLI-Abschluss zählt dann Zeilen. Gültige, fehlerhafte, unvollständige und ungepaarte Fälle offen ausweisen. Unvollständige Reihen dürfen nicht als bestandener Vergleich erscheinen. Einen absichtlich fehlerhaften Minifall verwenden. Auswertbare übrige Zeilen zur Diagnose erhalten.
- **Codeprüfung.** `tactics/tasks.mjs::econRows` exportiert einen Gegnernamen. `econ/sim/combat_interface.mjs::findEncounter` wählt per `find` nach Typ, Klasse, Stufe, Abstand, Anzahl usw., ohne die konkrete Gegnerart einzubeziehen. Bei mehreren ansonsten passenden Zeilen entscheidet damit die Reihenfolge. Eindeutige Zuordnung über strukturierte Angaben oder einen bewusst definierten, gewichteten Pool verlangen. Bei unzureichenden Angaben die Näherung kenntlich machen oder verweigern. Export umdrehen und dasselbe Ergebnis bzw. dieselbe eindeutige Fehlermeldung verlangen. Dieser Befund betrifft den Schnellmodus, die vollständig durchgespielte E7-Reihe verwendet den Spielzugpfad.
- **Später, P2.** Der Runner hält Aufträge und Ergebnisse als Arrays. Vor Millionenläufen Speicher und Durchsatz an einem begrenzten Raster messen. Erst bei Bedarf blockweise verarbeiten, Wiederaufnahme und deterministische Reihenfolge sichern. Keine neue Infrastruktur für die erste F/E-Runde.

### ASL-07 · P1 · Tatsächlich wirksame Einstellungen und Versionswechsel

**Codeprüfung.** `adventure/tasks.mjs` baut die Figur aus Klasse, Level, Build-Gewichten, Tränken und Gefährten. Ein mitgegebenes `kit` oder `gear` wird hier nicht wie in der Kampfaufgabe durchgereicht. Der Warrior startet standardmäßig mit Cleave und Guard. `adventure/loop.mjs` kennt `danger`, der Aufgabenaufruf reicht es nicht durch. `econ/career.mjs::job` übergibt der Reise im Wesentlichen Ziel und Gefahr. Die separaten Reisemittel- und AGI-Experimente aus `travel.journey` sind damit noch keine entsprechenden Abenteuerreihen. Ein Profil allein setzt auch keine vollständige Kaufstrategie. Standard ist `sofortkaeufer`.

**Korrektur.** Unterstützte Einstellungen über die vorhandenen gemeinsamen Funktionen bis zur Nutzung weitergeben und die tatsächliche Wahl in den Ergebnissen kenntlich machen. Für den Einstieg mindestens Skillset, Ausrüstung, Gefahrenprofil und die gewählte Kombination aus Kampf- und Kaufstrategie prüfen. Wo eine Option in dieser Aufgabe noch fehlt, mit verständlicher Meldung ablehnen. Bei alternativen Reisemitteln und AGI reicht zunächst die ausdrückliche Begrenzung auf die Reiseaufgabe. Kein stiller Rückfall auf Fußreise oder Standardausrüstung. Ein Gegenbeispiel mit zwei unterschiedlichen, legalen Startsets muss bereits am ersten Zustand erkennbar sein.

**Version.** `travel/atlas.mjs` prüft eine feste Prüfsumme und passt anschließend den Quelltext von `src/v4/routes.js` im Speicher an. Im direkten Dateivergleich .311 gegen .313 unterscheiden sich dort acht übersetzte Wegbezeichnungen. Die bisherige Prüfsumme passt daher auf .313 nicht. Das ist eine sinnvolle Warnung beim Wechsel. Den Schutz beibehalten, die erwarteten Ersetzungsstellen und eine Referenzroute kontrollieren. Weitere Änderungen von .312, insbesondere an Aufträgen, getrennt prüfen. Kein pauschales Austauschen von Hashes. Diese Review hat keinen Lauf auf .313 durchgeführt.

**Für spätere Wiederholungen.** Vorhandene `meta.json` weiterverwenden. Werkzeugrevision, tatsächlich verwendete Produktbasis, Content und Variante, Konfiguration, Schema, Node-Version, Seed und Aufgabenkennung müssen rekonstruierbar bleiben. Im Git-freien Export ist `commit` erwartbar leer. Dann Quellstand extern festhalten und die Prüfsummen nutzen. Der bestehende `sourceFingerprint` umfasst `src` und `content`, die Laborlogik benötigt zusätzlich einen eindeutigen Werkzeugstand. Bei einem Basiswechsel zuerst einen kleinen bekannten Fall gegen beide Stände vergleichen und Unterschiede erklären. Die .311-Reihen als historischen Bezug behalten. Das Labor kann dafür vorerst auf .311 bleiben. Für die spätere aktuelle Balancingbasis empfiehlt sich eine isolierte Kompatibilitätsprobe gegen den dann festgehaltenen A0-Stand. Kein Merge des Labors auf A0.

### ASL-08 · P1 · Ohne Erzählung realistischere Abenteuer

**Grenze des gegenwärtigen Modells.** Der echte Gildenpfad bewältigt bisher Weltjagden. Danach kommen Warten oder das markierte Laborbrett infrage. In `e7_rise` stammen bei `sofortkaeufer` 123 von 370 Auftragsversuchen aus dem Labor, bei `vorsichtig` 171 von 380. Das sind rund 33 % und 45 %. Diese Quoten beziehen sich auf gewählte Versuche und sind von der Verteilung der Aushänge zu unterscheiden. `board.listed` summiert Listen beim Erstellen des Bretts. Für eine Aussage über verschiedene verfügbare Aufträge nach ID, Ort und betrachtetem Zeitraum zählen. Wiederholt sichtbare Angebote separat auswerten.

Die 6,2 Tage beim Sofortkäufer enthalten im Median vier Wartevorgänge bis zum Morgen. Ein Wartevorgang ist kein fester 24-Stunden-Block. Tatsächlich gewartete Minuten getrennt von Reise, Arbeit, Erholung und Kampf angeben. Aufstiegstempo nach Versuchen, erfolgreichen Abgaben, Kämpfen, geschätzten Eingaben und Spielzeit berichten. Modellierte Eingaben sind keine gemessenen realen Bedienzeiten.

**Korrektur für den Einstieg.** Zwei explizite Ansichten vorsehen. Ein reiner Gildenlauf kann mit `fallback:'wait'` an fehlendem Angebot scheitern. Eine gemischte Laufbahn mit `fallback:'lab'` darf fortgesetzt werden und weist die Beiträge nach Quelle getrennt aus. Die Auswahl der reinen Läufe muss vor dem Start feststehen. Nur nachträglich die erfolgreichen Läufe ohne Ersatzaufträge herauszufiltern würde das Ergebnis verzerren.

**Kleine erste Erweiterung.** [`src/v4/field_action.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3051499f8c4295abc100cf90b1a4860a6ef5e001/avereth-engine/src/v4/field_action.js#L23-L78) enthält `fieldChoices` und `fieldEvents` für Fang (AGI), Vertreiben (WIL) und weitere Feldaktionen. Ein fehlender Szenenaufbau ist eine eigene Aufgabe. Das Labor darf die nötige Anwesenheit ausdrücklich als Annahme vorbereiten. Verfügbarkeit, Probe, Zeit, Erfolg, Rückkehr und Auszahlung sollen über die regulären Mechaniken laufen. Zuerst eine echte Fangaufgabe mit Erfolg und Fehlschlag abbilden. Vertreiben danach, wenn derselbe Weg trägt. Fehlende Voraussetzungen benennen. Keinen automatischen Erfolg, erfundene XP oder einen nachgebauten Questgenerator einführen.

### ASL-09 · P1 · Gegnerzahl und Entscheidungen der Testspieler

`adventure/loop.mjs::huntWork` zieht zwischen eins und `min(3, restliche Abschüsse)`. Bei einem letzten benötigten Tier steht der Figur somit immer nur ein Gegner gegenüber. Diese Laborwahl koppelt den Schwierigkeitsgrad direkt an die Restquote. Sie erklärt auch, weshalb Einzelgeister in der Laufbahn und Geisterpaare im Einzeltest unterschiedliche Fragen beantworten.

**Empfehlung.** Zuerst eine kleine, getrennt konfigurierbare Begegnungsregel einführen. Verfügbare verbindliche Angaben zu Art, Rudel und Ort verwenden. Wo Angaben fehlen, mit markierten festen Szenarien von einem, zwei oder drei Gegnern beginnen. Die alte Regel als Vergleich erhalten. Eine Aufgabe mit einem noch benötigten Abschuss muss gegen ein Rudel möglich sein. Die Engine entscheidet über angerechnete Fortschritte und die Folgen aller Gegner. Kein neuer produktiver Spawn- oder Populationsalgorithmus.

**Profile beibehalten.** `anfänger`, `natürlich`, `vorsichtig`, `erfahren` und `draufgänger` sind brauchbare Vergleichsstrategien. Die Werte in `core/profiles.mjs` sind Annahmen. Für `vorsichtig` liegen die nominellen Flucht-/Trankgrenzen bei 30/45 % HP, für `draufgänger` bei 5/15 %. In `tactics/policies.mjs` blockiert bereits ein vorhandener HP-Trank die reguläre Fluchtentscheidung der Heuristik. Die Trankschwelle kann einen weiteren Trank auslösen, selbst wenn dessen Heilung die Lage kaum verbessert. `erfahren` prüft aktuell ausgewählte Alternativen in Gefahr. Das ist keine umfassende optimale Spielweise.

**Kleine Verbesserung statt einer neuen KI.** Mit sichtbaren Informationen prüfen, ob der gewählte Angriff in diesem Zug tatsächlich trifft oder zunächst Bewegung kostet. Einen sicheren Abschluss bevorzugen, sonst die Zahl der noch vor dem nächsten eigenen Zug bedrohlichen Gegner, den Nutzen eines Tranks, einer Abwehraktion und einer möglichen Flucht abwägen. Flucht mit Resttrank zulassen, wenn die Heilung voraussichtlich keinen zusätzlichen handlungsfähigen Zug bringt. Die Einschätzung darf sich irren. Keine verborgenen Würfe oder vollständigen Gegnerdaten in natürliche Profile geben. Die bestehende Heuristik als Vergleich behalten. Eine neue, komplexe NPC-KI bleibt ein eigenes Thema.

### ASL-10 · P1 · Erwartungswert und persönliches Spielgefühl zusammen prüfen

[User36](../../testrun_10b/user-20261218-083104-311/REVIEW.md) ist eine wertvolle Gegenprobe. Warrior ab Glassmere mit Quick Slash und Cleave erreichte nach drei Aufträgen und sechs Siegen Stufe 14/F und 759 Gold. Eine leichte Fangprobe brachte 525 Gold und 2.700 XP. Später folgte der Tod gegen drei Ice Rams. Ein schneller, überwiegend leichter Einstieg und eine einzelne tödliche Gruppensituation können im selben Lauf auftreten.

- Ein kleines U36-nahes Szenario mit den tatsächlich gewählten Skills, mindestens einer Nichtjagd, einer Kampfserie ohne Gratisheilung und einer getrennten Dreierbegegnung aufbauen. Unbekannte Werte als Annahme ausweisen. Keine Kopie persönlicher Rohdaten im Werkzeug nötig.
- Den Start mit `warrior.quick_slash` und `warrior.cleave` gegen die Laborvorgabe `warrior.cleave` und `warrior.guard` stellen. Bei beiden Reihen gleiche sonstige Voraussetzungen. Zusätzliche Szenarien für Rogue und Mage bleiben von dieser einzelnen Spielerbeobachtung unabhängig.
- Mit der Stufe nach drei erfolgreichen Aufträgen, dem Anteil der Quest-XP, Gold nach Käufen, verbliebenen HP/MP/STA und dem Abstand bis E vergleichen. Eine Messung auf diese eine Geschichte hin zu optimieren wäre irreführend. Den Lauf als Plausibilitätskontrolle verwenden, mehrere Profile weiterführen.
- Nutzerziel ist eine kurze F-Phase. Ein Spieler darf schnell nach E kommen. Als Erstes sehr hohe Belohnungen bei geringem Aufwand sowie abrupte Schwierigkeitssprünge prüfen. Weder die gesamte XP-Kurve absenken noch die ganze F-Stufe erleichtern, solange der Unterschied im Auftragsmix ungeklärt bleibt.

## 4 · Antworten auf die vier Fragen aus Kapitel 09

1. **Reichen Weltjagden?** Ja für isolierte Jagd-, Kampf- und Wegfragen. Für allgemeines F/E-Tempo und Verdienst zuerst Fang als zweites mechanisches Beispiel einbeziehen. Anschließend Vertreiben, später Begleitung und eine kurze Dungeon-/Bosskette. Nur den benötigten Szenenaufbau im Labor ergänzen.
2. **Sind fünf Profile und Kaufstrategien tragfähig?** Ja als bewusst verschiedene Testspieler. Taktik, Risiko, Einkauf und Gruppengröße getrennt steuerbar halten. Die tatsächlich aktiven Werte ausgeben. Die alten Schwellen vorerst als kontrollierbare Referenz verwenden. Mit Trank, ohne Trank und nach einer Niederlage kleine Entscheidungen gegenprüfen.
3. **Welche Hypothesen zuerst?** Nach ASL-01 bis ASL-07 zuerst B3/B2 und B1 gemeinsam untersuchen, dann B5/B6/B7 sowie B9/B10. Gefahr und Auswahl sind zu trennen, ebenso Sortiment und Preis. Nur die jeweils getestete Ursache variieren. Die folgenden Prioritäten sind Empfehlungen für Experimente.
4. **Woher kommt die Gruppengröße?** Aus vorhandenen belastbaren Art- und Ortsregeln, sonst aus getrennt gekennzeichneten Laborszenarien. Abschussziel und Begegnungsgröße unabhängig führen. Keine erfundene allgemeine Rudelregel als Produktverhalten darstellen.

## 5 · Bewertung aller Vorschläge B1–B13

| Befund | Einordnung und nächster sinnvoller Vergleich |
|---|---|
| B1 · Geister | **Zuerst.** Einzelgeist und Duo, gleiche Stufe und definierter Abstand, gleiche Startdistanz. Erst nach der Taktikprobe MDEF der Rüstung und Angriffswert des Geistes getrennt variieren. Der Schurke zeigt, wie stark die Zugfolge wirkt. |
| B2 · F-Risiko | **Zuerst.** Die 9 von 48 vorsichtigen Laufbahnen mit endgültigem Tod sind eine Belastungsprobe. Die normale Rücksprungregel zusätzlich über Ersttod, verlorene Eingaben und Abbruchkosten bewerten. Risiko je Begegnung und pro Lauf getrennt betrachten. |
| B3 · Aushänge | **Zuerst.** Welche Fenster sieht die Figur, welche wählt sie, welchem Gegner begegnet sie? Vergleich derselben Angebote mit anderer Wahlregel. Gefährliche Aufträge können sichtbar bleiben. Warnung oder freiwillige Risikoauswahl vor Eingriffen ins Brett prüfen. |
| B4 · Banditen | NPC-Vorlagen, eingesetzte Fähigkeit, Ausrüstung, Eröffnung und Gruppengröße kontrollieren. Die Einzelwerte aus Kapitel 09 begründen eine Prüfung. Zusätzliche Bossaktionen, Elitefähigkeiten und NPC-Verbrauchsgegenstände erst als eigene Varianten behandeln. |
| B5 · Gold | Ersten E-Zeitpunkt vom Ende einer L29-Reihe trennen. Bargeld, Ausrüstungswert, reale Kaufgelegenheiten, Verbrauch, Reserve und Zeit bis zum nächsten sinnvollen Upgrade erfassen. Erst Sortiment variieren, dann Preis. Keine pauschale Goldsenkung aus einem leeren Angebot ableiten. |
| B6 · Leichte Rüstung | **Frühes Wirtschaftsexperiment.** Den bestehenden Tresen gegen einen mit passender leichter F-Rüstung vergleichen. Bei gleichem Startbudget Waffe gegen Rüstung prüfen. Kaufquote, verbleibendes Gold und Kampffolgen zusammen ausgeben. |
| B7 · Effekte | `content/prices.json` enthält aktuell neutrale Effektfaktoren. Der Aufschlag für besondere Stücke ist eine eigene Preisfrage. `e5_builds` setzt Ferryman’s Due gezielt auf `fine`. Die reguläre Chance in `content/gear.json` ist für `superior` 25 % und `exceptional` 100 % für einen Effekt. Die berichteten 252 von 288 Paaren beschreiben den kontrollierten Nutzen dieses Effekts, nicht seine Häufigkeit im Handel. Regulär verfügbare Qualität und künstlich gesetzter Effekt getrennt. |
| B8 · Kauf vor Tragbarkeit | Verhalten und Verständlichkeit separat prüfen. Aktuell bevorzugt einen klaren Hinweis zur Tragbarkeit vorsehen. Keine spontane Verkaufssperre aus der Simulation ableiten. Den [Wirtschaftsfachplan](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md) zur künftigen Verfügbarkeit und Tragbarkeit beachten. |
| B9 · Tempo | Gemischte Aufträge mit reinen Jagden vergleichen. Mediane und Streuung für ersten E-Aufstieg und tatsächliche Spielhandlungen, zusätzlich Warte- und Reiseanteil. F darf zügig enden. Erst danach die Belohnungen einzelner Familien prüfen. |
| B10 · Gefährten | `sofortkaeufer`, `gruppe1` und `gruppe2` verwenden verschiedene `work_offset`-Werte und Dungeonanteile. Die berichteten fünf bzw. zehn zusätzlichen Tage enthalten mehrere Effekte. Dieselbe Kaufstrategie und Zielwahl mit 0/1/2 Gefährten vergleichen. Überleben, persönliche XP, Gold, Tempo und Vorräte gemeinsam messen. |
| B11 · Beförderung | Erreichen der Auftragszahl, Erreichen des Machtrangs, nächster Besuch der Gilde und tatsächliche Beförderung getrennt protokollieren. Ob Gildenrang und Machtrang später auseinanderlaufen sollen, bleibt Designfrage. |
| B12 · Klassen | Für Swift und Steadfast auch Initiative, Bewegung, Fernkampf und Ketten auswerten. Gleiche End-HP im Nahkampf beweisen keine allgemeine Gleichheit. Für Iron Mage gibt es einen konkreten Codepfad. [`feats.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3051499f8c4295abc100cf90b1a4860a6ef5e001/avereth-engine/src/v4/feats.js#L41-L47) zählt auch qualifizierende magische Angriffe als `offense`. [`class_growth.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3051499f8c4295abc100cf90b1a4860a6ef5e001/avereth-engine/src/v4/class_growth.js#L42-L85) gewichtet `used('offense')` mit vier und benennt die Richtung `Iron`. Ein Martial-Tag ist dafür keine notwendige Voraussetzung. Bei Bedarf die konkrete Angebotswertung protokollieren. |
| B13 · Ward | Sichtbarkeit und legale Ausführbarkeit im selben Zustand prüfen. Im normalen Profil nur zugängliche Aktionen verwenden. Eine technisch erlaubte, für den Spieler unsichtbare Eröffnung als eigene Variante kennzeichnen. Separater UI-Prüfpunkt. |

**Gesonderter Produktverdacht aus Kapitel 08.** Den Fall einer wiederverwendeten Kreaturenreferenz mit `more:true` getrennt erhalten. Das Labor sollte bei einer vorbereiteten Begegnung Soll- und Istbesetzung vergleichen und einen ungültigen Aufbau melden. Für eine Produktkorrektur zuerst einen isolierten Nachweis führen. Dies ist kein Auftrag, `src/v4/world.js` zu ändern.

## 6 · Stabile Grundlage und begrenzte Abnahme

**Leitlinie für zukünftige Erweiterungen.** Eine neue Mechanik soll über denselben Zustand und dieselben Messgrößen als Einzelversuch und, soweit sinnvoll, als Abschnitt einer Laufbahn nutzbar sein. Ein Beispiel, eine kleine Gegenprobe und eine verständliche Beschreibung der Annahmen reichen normalerweise. Kein neues Framework pro System.

| Ebene | Mindestanforderung |
|---|---|
| Ausgangslage | Produktbasis, Werkzeugstand, wirksames Regelwerk, Profil, Startzustand, Begleiter, Seed und absichtlich variierter Faktor sind bekannt. |
| Mechanik | Vorhandene Produktfunktion verwenden. Alternative Contentwerte im Speicher, künstliche Ausgangslage und Entscheidung des Testspielers getrennt kennzeichnen. Fehlende Mechanik explizit ausweisen. |
| Übergang | Ressourcen, Zeit, Ort, Beute, aktive Aufträge und Fortschritt gehören zum selben Zustand. Mehrere Kämpfe verbrauchen dieselben Vorräte. Erholung nur durch tatsächlich ausgeführte Regeln. |
| Ergebnis | Zielerreichung und Abbruchgrund, Zähler und Nenner, wirksame und verworfene Buchungen, Aufwand, Herkunft und Unsicherheit sind aus den Einzelzeilen nachvollziehbar. |
| Vergleich | Ausgangs- und Vergleichsfall ändern genau die beabsichtigte Größe. Ungültige, fehlende oder doppelte Paare verhindern eine irreführende Aussage. Ein auffälliger Seed ist gezielt wiederholbar. |

**Abfolge für den nächsten Auftrag** · je Teilpaket regulär auf dem bestehenden Laborbranch sichern, nach dem Push HEAD prüfen. Die unten genannten Dateien sind die vorhandenen Werkzeugtests. Den passenden kleinen Gegenfall dort ergänzen. Je Etappe ein gebündelter Lauf, bei Fehlern nur den betroffenen Fall wiederholen. Befehle gelten in `avereth-engine/`.

| Etappe | Inhalt und knapper Nachweis |
|---|---|
| A · Auswertung | ASL-01 und ASL-06. `node --test tools/sim/core/core.test.mjs tools/sim/tactics/tactics.test.mjs tools/sim/progression/progression.test.mjs`. Kleine Paarungs-, Export- und Statistikfälle direkt als Werkzeugtests, ohne große Messreihe. |
| B · Laufbahn | ASL-02 bis ASL-04. `node --test tools/sim/adventure/adventure.test.mjs tools/sim/econ/career.test.mjs tools/sim/travel/journey.test.mjs`. Einschließlich der belegten Rücksprung-, Teilungs- und Umkehrfälle. |
| C · Taktik und Konfiguration | ASL-05, ASL-07 und ASL-09. Bei Änderung des Kampfpfads `node tools/sim/cli.mjs run tools/sim/configs/e2_crosscheck.json --workers 4` genau einmal. Falls der Reiseadapter angepasst wird, zusätzlich nur `node --test tools/sim/travel/lab.test.mjs` und eine Referenzroute. |
| D · Kleiner Praxisnachweis | ASL-08 und ASL-10. Eine kompakte Konfiguration oder ein Werkzeugtest für Fang, getrennte Herkunft und zwei legale Startsets. Eine kurze gemeinsame Laufbahn mit engem Limit und ein Folgekampf ohne künstliche Auffüllung. Wenn Szenenvoraussetzungen fehlen, Grenze und kleinsten fehlenden Baustein belegen. |
| Abschluss | Einmal `node tools/sim/cli.mjs test`. Einmal `node tools/sim/cli.mjs run tools/sim/configs/e7_rise.json --workers 4 --reps 2` als Funktionsprobe mit 42 Laufbahnen beim bisherigen Raster. Fehler, Verletzungen, Nenner, Paare und Trennung der Quellen prüfen. Kleine Stichprobe nicht für neue Balanceaussagen verwenden. |

Keine Produkt-Suite, ST-Probe, HUD-Matrix, historischen Batches oder bezahlten Aufrufe für diesen reinen Werkzeugauftrag. Keine vollständige Wiederholung von Etappen 1–7. Bei abweichendem Befund die Gegenprobe und den betroffenen Code nennen. Eine nachgewiesene Widerlegung ist ein gültiger Abschluss eines Punkts.

**Bewusst später.** Der direkte Start in `core/character.mjs` unterstützt Level 1 bis 29. Eine Hochrechnung auf D/C hat damit noch keine belastbare Grundlage. Erst nach den ersten F/E-Ergebnissen weitere Gebiete, längere Dungeons und Regeneration, Statuswirkungen, Boss-/Eliteaktionen, verschiedene NPC-Profile, zusätzliche Reisearten, Lernwege, Anfertigungen und Auktionen schrittweise ergänzen. Die Ergebnisse für spätere Ränge müssen die konkret vorhandenen Regeln und alle angenommenen Inhalte erkennen lassen.

**Abschlusskriterium.** Eine andere Person kann eine einzelne Balancingfrage als kleine Konfiguration stellen, zwei Varianten ohne vermischte Gruppen vergleichen und eine auffällige Laufbahn bis zur entscheidenden Aktion zurückverfolgen. Dann ist der Einstieg in die erste F/E-Runde sinnvoll. Die Festlegung von Produktwerten bleibt ein nachgelagerter Schritt.
