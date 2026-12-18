# 12 · Aktualisierung auf .314 und PULSE II

18.12.2026 · [Übersicht](README.md) · [Umsetzung der Gegenreview 11](11_GEGENREVIEW_UMSETZUNG.md) · [PULSE II](../AVERETH_PULSE_II/README.md) · [Laborschnittstelle](../AVERETH_PULSE_II/SCHNITTSTELLE.md) · **Werkzeug, keine Produktfreigabe**

## Stand

Geprüfte Remote-HEADs zu Beginn: A0 .314 (`experiment/211-openrouter-helper-single-runner`) `10653b2d`, Labor `be46ba08`, main `0bf2b9af`.

| Commit auf dem Laborbranch | Inhalt |
|---|---|
| [`248c4e5c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/248c4e5c) | Merge von A0 .314 ohne Konflikt. Außerhalb von `tools/sim` gleicht der Baum `10653b2d`; einzige Abweichung ist die Laborzeile in `.gitignore`. |
| [`258870f5`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/258870f5) | Anpassungen des Labors, Remote-HEAD geprüft |

A0 und `src/`, `content/`, `tests/` blieben unverändert.

## Automatisch übernommen

Vor jeder Anpassung liefen 57 von 58 Werkzeugtests. Der zuvor bewusst gesetzte Hash-Schutz des Reiseadapters war dabei schon freigegeben.

- **Regionale PULSE-Begegnungen.** Die Reise rief bereits `roadPulse` auf. Seit .314 tragen dieselbe Entscheidung und dasselbe `pulse.rolled` Land, Familie und Gruppe. Chance, Fenster, Halt und die Buchung nur bezahlter Minuten blieben gleich.
- **Weltpopulation und Gegnerlevel.** Diesen Weg nehmen Gegner der Welt (`creature.new` über `applyWorld`, Profil über `materialise`) schon immer. Bei Gegnern ohne festes Level zieht die Engine es aus Populationsfenster, Gebiet oder Contentregel.
- **Questmechaniken.** Jagdzählung, Fang, Vertreiben und Abgabe liefen ohne Änderung.
- **Reiseunterbrechung und Fortsetzung.** `passageAt` und `travelPlan` setzen die Reise nach dem Halt fort. Die Zeitbilanz blieb in allen Proben exakt.
- **Reiseadapter.** In `routes.js` sind nur die acht Wegbezeichnungen ins Englische übersetzt; Geschwindigkeiten, Exposition und Graph sind gleich. Nach Prüfung der Anker ist der Hash jetzt der von .314, und die Referenzroute behält ihre Minuten.

## Notwendige Schnittstellenanpassungen

| Stelle | Anpassung |
|---|---|
| Gegnerauswahl | Die Labortabelle `DANGER`, `dangerSituation` und das Skalieren am Spielerlevel (`danger_level`, `danger_offset`) sind entfernt. Ein Gefahrenhalt kämpft gegen `d.encounter.group`: NPC-Typ bzw. Körperbau, Anzahl und bei bekanntem Abschnitt die Art der Population. Die Level setzt die Welt (Banditen über `encounterHumanLevel` mit dem Schlüssel aus `world.js`). Es gibt keine eigenen Regionalprofile, Familien oder Populationsregeln. |
| Ort des Halts | Das Produkt stellt den Helden beim PULSE-Halt auf das bekannte Gebiet des Wegabschnitts, sonst auf die Reichsstraße (`world.js bookOnTheWay`). Das Labor ließ ihn bisher am Ausgangsort stehen. Dadurch übernahm die Welt benannte Populationen mit dem falschen Habitat: 1 von 9 Probekämpfen passte. Die Ortswahl ist im Produkt nicht exportiert. Sie ist deshalb in `haltPlace` gespiegelt, markiert und durch einen Test abgesichert; danach passten 9/9. |
| Abgleich | Jeder Gefahrenhalt prüft die simulierten Gegner mit `fitsDanger` des Produkts, Anzahl und Populationsfenster (`halt.match`). Die Abenteuerzeilen tragen `road_pulse`, der Bericht eine Zeile dazu. |
| Kleinigkeiten | Eine englische Produktmeldung im Handelstest. Fixture-Seeds, deren Straßenverlauf sich geändert hat. Konfiguration `e3_journeys` ohne die entfallenen Schlüssel. Die Laborauswahl der Kämpfe am Arbeitsort von Laborbrett-Aufträgen ist jetzt eigene, markierte Konstante im Wirtschaftsmodul, nicht mehr die Straßentabelle. |

## Verbleibende Annahmen

Sie sind gekennzeichnet in jeder Reise und jeder Abenteuerzeile:

- `pulse-group-full`: Die ganze Gruppe greift an; `count` ist im Produkt die Obergrenze.
- `danger-fought`: Jede Gefahr wird ausgefochten, kein Ausweichen oder Verhandeln.
- `road-opening`: Eröffnung und Distanz.
- `pulse-anonymous`: Unbesuchter Abschnitt; nur Körperbau und Anzahl, das Artwort stammt aus dem Körperbau.
- `danger-without-group`: Halt ohne Kampf. In .314 kam das nicht vor; alle zehn Gefahrenfamilien liefern eine Gruppe.

## Abnahme

| Prüfung | Ergebnis |
|---|---|
| `node tools/sim/cli.mjs test` am Endstand | 59/59, darunter ein neuer PULSE-II-Test auf einer Atlasroute (benannt und anonym). Alle 22 Konfigurationen bestehen die Schlüsselprüfung. |
| Regionale Proben | Sieben Atlasrouten des Produkttests, 24 Seeds, je einmal mit besuchten und mit nur gemeldeten Wildgebieten, insgesamt 336 Reisen, Stufe 20. Alle sieben Länder vale, cael, dusk, ash, fang, nord und sued kamen vor. |
| Abgleich in den Proben | Besucht: 29/29 Kämpfe passend, davon 23 benannte Populationen, Level stets im Fenster, Halt im Gebiet des Abschnitts. Unbesucht: 29/29 passend, 23 davon anonym auf der Reichsstraße. Zeitbilanz in allen 336 Reisen exakt. |
| Abenteuer `e9_pulse.json` | Drei Klassen, drei Wiederholungen. 9/9 gültige Zeilen, keine Zustandsverletzung, alle erreichen Rang E, 60 Abgaben. 25 Straßenkämpfe, 25/25 passend (Land cael 24, other 1). |

## Befund für die Balancingplanung

Die Fernwege zwischen den acht Kampagnenstädten sind geschätzte Überlandwege. PULSE ordnet sie Land `other` zu und wählt dort fast nur Banditen. Banditen ziehen ohne Gebietsangabe ihr Level aus dem ganzen Band ihrer Vorlage (1–6). Auf der Strecke Glassmere → Blackgate starb ein Krieger der Stufe 6 dadurch häufiger als mit der alten Labortabelle. Das ist Produktverhalten und keine Laborannahme. Es gehört in die F/E-Balancingrunde. Benannte Populationen erscheinen erst auf besuchten Abschnitten. Die Gildenreisen um Glassmere liefern derzeit vor allem anonyme Fauna aus `cael`.

## Weiter

Das Labor steht auf dem aktuellen Produktstand. Das F/E-Balancing nach [Kapitel 10](10_GPT_GEGENREVIEW.md) kann unmittelbar beginnen.
