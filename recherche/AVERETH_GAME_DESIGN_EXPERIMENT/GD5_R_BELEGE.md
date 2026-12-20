# R · Was die Nacht tatsächlich kostet

[Auftrag](AUFTRAG_CODEX_FACHPLAENE_RAST.md) · [Labor samt Reproduktion](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/8769a6199bffa5b5371b60280ee7954359e20635/avereth-engine/tools/gd/rest) · [Einzelzeilen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8769a6199bffa5b5371b60280ee7954359e20635/avereth-engine/tools/gd/rest/pause.tsv) · [Fallauszug](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8769a6199bffa5b5371b60280ee7954359e20635/avereth-engine/tools/gd/rest/originals.json) · [Alternativen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8769a6199bffa5b5371b60280ee7954359e20635/avereth-engine/tools/gd/rest/choices.json)

## Erst den Spielverlauf lesen

Aus dem [U37-Bericht, insbesondere U37-29](../../testrun_10b/user-20261218-221805-315/REVIEW.md) und den drei Exporten auf main. Gemeinsame sechs Pausen von Original und Fortsetzung nur einmal gezählt. M bezeichnet den Nachrichtenindex im Export. Die Tabelle enthält alle expliziten Zeitbuchungen mit Grund `rest/sleep/wait` dieser Auswahl, sämtlich `rest`. Für U38 .320 liefert dieser Filter keinen Treffer. Das sagt nichts über andere Zeitgründe.

| U37 | Beginn → Ende | Ort laut Ereignissen | min | Erholung HP / MP / STA |
|---|---|---|---:|---|
| M29 | 10:02 → 11:02 | draußen | 60 | 9 / 0 / 26 |
| M55 | 12:39 → 14:39 | Halle | 120 | 19 / 0 / 7 |
| M71 | 15:15 → 06:00 | Dungeon | 885 | 95 / 0 / 19 |
| M85 | 06:16 → 08:16 | Dungeon | 120 | 27 / 0 / 15 |
| M123 | 09:59 → 06:00 | Halle | 1201 | 81 / 0 / 11 |
| M151 | 11:16 → 06:00 | Halle | 1124 | 172 / 0 / 0 |
| M247, Fortsetzung | 02:53 → 06:00 | Schmiedeadresse | 187 | 35 / 0 / 0 |

Das stärkste Argument für die Gilde ist die **Zielzeit**. Zwei Rasten beginnen am hellen Vormittag und überspringen bis zum nächsten Morgen 20 h 01 bzw. 18 h 44. Keine der drei Hallenpausen hat ein aktives gebuchtes Quartier am Ort. Alle drei sind als sicher gewertet. Eine reine Prüfung „jetzt offen?“ würde beide langen Fälle durchlassen. Ein Verbot des Wortes „schlafen“ träfe keinen. Ein halbstündiges Maximum träfe auch den unauffälligen M55. M247 steht an einer Adresse mit `street`-Sicherheit. Orts-ID und geschlossene Theke belegen keinen Einbruch. Der Unterschied zwischen Vorplatz und Innenraum ist spielrelevant. M71 ist ein Schutzfall für Soloexpeditionen. Aus sieben Buchungen folgt keine optimale Dauer.

## Gepaarte Probe auf .326

32 Szenarien × dieselben 128 Seeds (1–128), erster Wurf jeweils Zug 10, keine vorherigen Fehlwürfe. Gleiche L12-Schildfigur, Start **10/0/0** bei Maximum **250/60/100**. Zeit absolut, Ende relativ zum Versuchstag. Pale Wicks hat regionale Profile. „Bestand“ setzt im selben Habitat zusätzlich eine gebuchte Population. „Schutz“ variiert den Namen zur anerkannten Felsdeckung. Old Crown wurde mit lokalem Testhost betreten und die erste Gruppe beseitigt, für die Kontrolle wurden alle übrigen Minionplätze als vergeben markiert. Zeiten, Figur, Startszenen und Begleiter sind kontrollierte Eingangsbedingungen. Kein Vergleich von Reisekosten bis zum Standort.

Der Spielerzug läuft über `playerTurnV4`, zusätzlich zwei echte `nativeAction`-Wege. Keine generierte Handlung, kein erzwungener PULSE-Treffer. Ende beim ersten Einschnitt, auch wenn dieser erst am Schrittende liegt. **Offen** zählt Spielerläufe mit einem Ereignisfenster, **Gefahr** die feindliche Kontaktfreigabe, **Stopp** die Unterbrechung. Kein Wert zählt vollzogene Angriffe. Im Dungeon zusätzlich zehn reservierte Begegnungen, keine Behauptung über später erzählte Übernahmen. Ressourcen sind Mittelwerte der individuellen Endstände einschließlich aller ungestörten Fälle. Eingaben zählen Absichten bis zum Stopp, keine gemessenen Bedienzeiten. Kein Modellaufruf.

| 480 min außer bei ausdrücklicher Angabe | p beim Start | offen | Gefahr | Stopp | Ø min | Ø HP / MP / STA |
|---|---:|---:|---:|---:|---:|---|
| Halle oder gebuchtes Bett, 22 Uhr | 3 % | 7 | 0 | 0 | 480 | 210 / 60 / 100 |
| Red Nails oder Pip & Pint ohne Bett | 3 % | 7 | 0 | 0 | 480 | 210 / 60 / 100 |
| Straße | 5 % | 12 | 0 | 7 | 461,99 | 202,48 / 57,93 / 99,16 |
| Wildnis, 08 Uhr | 15 % | 25 | 2 | 10 | 460,47 | 201,82 / 57,88 / 99,13 |
| Wildnis, 22 Uhr | 20 % | 31 | 7 | 19 | 434,97 | 191,16 / 54,88 / 97,45 |
| gleicher Ort mit Bestand | 20 % | 31 | 13 | 21 | 429,52 | 188,89 / 54,30 / 97,94 |
| unter Felsüberhang | 20 % | 31 | 7 | 18 | 437,86 | 192,38 / 55,22 / 97,52 |
| warten oder selbst Wache halten | 20 % | 31 | 7 | 19 | 434,97 | 10 / 0 / 0 |
| Gefährtin hält Wache | 20 % | 31 | 7 | 19 | 434,97 | 191,16 / 54,88 / 97,45 |
| Ebene 1 mit freiem Platz | 15 % | 25 | 10 | 10 | 459,89 | 201,59 / 57,81 / 98,89 |
| Ebene 1 ohne freien Platz | 15 % | 25 | 0 | 0 | 480 | 210 / 60 / 100 |

Die Spalte p ist die Schwelle der Engine. Die Häufigkeiten dieser kleinen, durch denselben Hash gekoppelten Stichprobe sind keine neu geschätzten Spielchancen. Beide Wachen bemerkten 5/7 Annäherungen in diesen Fixtures. Der Wachende erholte sich nicht. Bei Seed 4, 22:00, endet die Nacht nach 176 min um **00:56 mit 83/26/100**. Die übrigen 304 Minuten wurden nie gebucht. Rest, Schlaf, `#rest 480` und `#rest until dawn` stimmen je Seed überein. Vor dem Beseitigen der Gruppe ergab ein gesonderter direkter Aufruf mit anwesenden Gegnern `held` und dennoch 480 min. Das ist eine Lücke an der Handlergrenze. Ob der Composer die Eingabe in dieser Situation zulässt und wie ein späterer Antwortzug reagiert, wurde damit nicht festgestellt.

## Das Problem beim Aufteilen

| gleicher Wunsch von acht Stunden | Würfe gesamt | offen / Gefahr / Stopp | Ø min | Ø HP / MP / STA | Ø Eingaben |
|---|---:|---|---:|---|---:|
| 22:00 in einem Zug | 128 | 31 / 7 / 19 | 434,97 | 191,16 / 54,88 / 97,45 | 1 |
| 2 × 240 | 128 | 31 / 7 / 19 | 424,23 | 186,69 / 53,36 / 95,53 | 1,85 |
| 8 × 60, variiert oder identisch | 128 | 31 / 7 / 19 | 413,23 | 182,08 / 51,68 / 88,81 | 6,96 |
| 15 + 465 | 128 | 31 / 7 / 19 | 410,98 | 180,35 / 51,39 / 86,94 | 1,85 |
| `#rest 60` zweimal identisch, dann `#rest 360` | **237** | 41 / 8 / 30 | 399,98 | 176,52 / 50,57 / 88,81 | 2,70 |
| 23:15 bis 07:15 | 128 | 31 / 7 / 19 | 434,97 | 191,16 / 54,88 / 97,45 | 1 |
| um Mitternacht geteilt | 128 | 31 / 7 / 19 | 412,09 | 180,80 / 51,54 / 87,89 | 1,85 |
| 18:15 bis 02:15 | 128 | 31 / 7 / 19 | 434,97 | 191,16 / 54,88 / 97,45 | 1 |
| 18:15, 15 + 465 | 128 | **25 / 2 / 10** | 443,67 | 193,92 / 55,47 / 93,13 | 1,92 |
| 18:15, erst 15 warten | 128 | 25 / 2 / 10 | 443,67 | 187,92 / 55,31 / 92,19 | 1,92 |

1. Der Pausenblock ist an Ort und unmittelbar vorherigen Zug gebunden. Folgepausen setzen `pulse.pause` fort. `repeat` wird vorher geprüft und lässt diesen Eintrag aus. Acht identische Eingaben bleiben durch Wiederholung ruhig, der Wechsel nach exakt gleicher Wiederholung erzeugt bei 109 Fortsetzern ein zweites Fenster. Bei einzeln nummerierten Stunden gab es 763 Blockfortsetzungen. Das lässt sich ohne neue Chance korrigieren.
2. Je kürzer der erste Abschnitt, desto früher die mögliche Störung. Alle 19 Einschnitte nach 29 min lagen am Ende, bei 30 min genau bei Minute 15. In einer Nachricht mit 15 + 465 stoppten in 19 Fällen auch alle Folgeschritte. Abrundung je Buchung kostet gelegentlich einen Punkt (Seed 1, 209 statt 210 HP). Keine Erholung fürs Warten, kein zusätzlicher Wurf um 00:00.
3. Der erste Abschnitt bestimmt die Tagesphase. Seed 4 ergibt um 18:15 bei 480 min Gefahr, bei 15 min eine Spur und anschließend ruhige 465 min. Derselbe Effekt bei Warten plus Rast in **einer** Nachricht. Der Nutzer kennt den Seed nicht, kann durch einen kurzen Einstieg aber den Rahmen verschieben.
4. **Gezielter Gegenentwurf** in `choices.mjs`. Nur bei bisher geschlossenem Fenster die ursprüngliche Zahl für die nun höhere Nachtschwelle verwenden. Den ersten Abschnitt respektieren und ausschließlich im noch offenen Teil unterbrechen. Sechs zusätzliche Öffnungen liefern 31 / 2 / 14, Ø 433,38 min und 189,64 / 54,28 / 92,61. Die bereits friedlich geöffneten Tagesfenster bleiben friedlich. Damit ist die Öffnungszahl angeglichen, die Gefahr bleibt ungleich. Zusätzliche Speicherung und Korrektur der Fehlserie wären nötig. Diesen Entwurf zurückstellen. Bei vorab bekannter Gesamtdauer ist die gewöhnliche Langprobe bereits die passende Gegenprobe.

## Was Zugang verändern würde

Schattenrechnung mit denselben Ressourcen bei ungestörtem Ablauf. Eine Hallenbank von 120 Minuten, Ruheende 22 Uhr und ein verfügbares **Beispielangebot** von 2 G sind Testannahmen. Die fünf Minuten Halle → Pip & Pint liefert `arrivalFloor`. Es gibt keine Annahme eines allgemein verfügbaren Zimmers zu diesem Preis. Der Rechner trennt „voll oder gar nicht“, eine ausdrücklich gewählte kürzere Zeit und eine bekannte Alternative. Er bucht weder Geld noch einen automatischen Weg.

| Wunsch | heutige Buchung | voller Wunsch abgelehnt | direkt wählbare Alternative |
|---|---|---|---|
| Halle 09:59 bis 06:00 | 1201 min, 250/60/100 | 0 min, 10/0/0 | 120 min, 60/18/100 oder 5 min Weg und 1196 min im Bett, 250/60/100 |
| Halle 22:00 bis 06:00 | 480 min, 210/60/100 | 0 min, 10/0/0 | 5 + 475 min, 207/60/100, 2 G |
| vorbehaltlich erlaubter Bank 18:40 bis nach Ladenschluss | 480 min | 0 min | bis 19:00 genau 20 min, 18/3/16 |
| gültiges Bett bis 22:45 ab 22:00 | 480 min | 0 min | 45 min, 28/6/37 oder vorher verlängern |

Ein abgelehnter Wunsch und die anschließende neue Wahl kosten zwei Absichten. Eine von Anfang an sichtbare passende Teilzeit kostet eine. Weg und Leistung haben zwei fachliche Schritte, die bei vollständig bekannten Bedingungen gemeinsam wählbar wären. Im Labor kein gemessener Klickvorteil. Die entscheidende Komfortfunktion ist „bis zum Morgen“ auch **nach** dem Ortswechsel. Ein Bett ausschließlich als Heilbonus löst dieses Problem nicht.

## Anschlussprobe mit Ankunft und Praxis

[Programm](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/770c48af896247d015acfdec546cde270207e832/avereth-engine/tools/gd/rest/boundaries.mjs) und [acht Zustandsvergleiche](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/770c48af896247d015acfdec546cde270207e832/avereth-engine/tools/gd/rest/boundaries.json). Aus jedem Eingangsstand die erzeugten Events erneut gefaltet. Keine angenommene Qualität einer Modellantwort.

- Ein lokaler Zug aus der Halle mit zwei vorgegebenen Befehlen erreichte Pip & Pint um 22:05. Die Engine buchte 5 Reiseminuten, dann 475 Rastminuten bis zum ursprünglichen Ziel, 207/60/100. Es gab genau ein Reisefenster. Das war eine Ankunft ohne Zimmerkauf. Die gemeinsame Zeitplanung funktioniert hier bereits. Der ungesicherte Schlafanspruch ist die offene Stelle.
- Bei am Gasthaus gebuchtem Quartier mit 45 und sogar genau 0 verbleibenden Minuten war die aktuelle Ortsprüfung positiv. In beiden Fällen wurden 480 Minuten gebucht. Dieses Ergebnis begründet die Intervallprüfung im Entwurf. Die heutige allgemeine Rast funktioniert im selben Ort auch ohne Quartier.
- Heavy Slash auf dem Feld um 22:00 brachte bei Seed 1 nach 60 Minuten 18 PP. Bei Seed 4 endete die Übung nach 31 Minuten mit 0 PP. Start um 23:00 brachte bis Mitternacht 18 PP für den auslaufenden Tag. Start um 23:30 ergab zweimal 30 Minuten an verschiedenen Tagen und noch keine PP. Erst die nächsten 30 Minuten gaben 18 PP. Der Folgezug trug den Grund `pause_block`. Alle fünf Praxisabschnitte blieben ohne natürliche Erholung.
