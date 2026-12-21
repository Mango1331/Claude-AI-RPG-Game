# W3 · Atlas, Flucht und Handel

Offline-Prüfung auf D (`8160e384`) mit den drei isolierten Änderungen `7b461377`, `ca4c485a` und `b1f58e58`. Quelle sind die Originalbänder Flint und Kite unter `testrun_10b/openrouter-20261221-open-world-gameplay/kampagnen`. M0 ist die erste Nachricht nach der Kopfzeile. Die Bänder bleiben unverändert. Kein Provideraufruf und keine ST-Sitzung für diese Prüfung. Die beobachteten Ergebnisse beziehen sich auf diesen Teilstand vor der Zusammenführung.

## Atlas · Welcher Rang bildet Gruppen?

Bei D reichten zwei getrennte Merkmale im Revier. Blind Facets (`cael-02a`) erschien bei E + Packs, obwohl dort der andere Rang die entsprechenden Gruppen bildet. [Der neue Test auf D](atlas-vorher.log) zeigt den falschen Treffer. Seit `7b461377` wird die Gruppengröße an den Populationen des gewählten Rangs geprüft. Das gilt auch für das dazugehörige Zeichen in der Übersicht. Blind Facets bleibt bei F + Packs, Twilight Downs (`cael-10d`) bei E + Packs. [Die sechs Atlas-Tests](atlas.log) bestehen.

In einer Kontrollprojektion aller 490 öffentlichen Revierprofile gibt es 148 mit E, davon 132 mit Gruppen irgendeines Rangs. 99 besitzen tatsächlich entsprechende E-Gruppen. Die 33 ausgeschlossenen Orts-IDs stehen in [der ersten Zeile des Protokolls](kontrollen.jsonl). Die Sichtbarkeit im Spiel hängt weiter von den bekannten Gebieten ab. Die Prüfung gibt keine Garantie für einen Gruppenspawn bei einem einzelnen Besuch.

## Flint · Wer hat den Rückzug geschafft?

Ab dem unveränderten Stand M102 spielt der Test die gemeinsame Flucht M103 über die Engine. Alaric entkommt. Osric würfelt 65 bei einer Chance von 50 und bleibt mit 58 von 105 HP bei Old Bristle. Im Original war er schon M104 wieder bei Alaric. Die Korrektur `ca4c485a` hält ihn am tatsächlichen Kampfort mit `mode=wait`, dem letzten Kontakt und den verbliebenen Gegner-IDs fest. Das Kampfprotokoll nennt den misslungenen Wurf, die Gruppenansicht zeigt den letzten Ort und den Grund der Trennung. Der Kontext führt Osric nicht als anwesenden Kämpfer.

Von M104 bis M118 wurden die vorhandenen Rohdeltas erneut verarbeitet und die dazwischenliegenden lokalen Ereignisse aus dem Band übernommen. Der falsche Wiedereintritt und die daran gekoppelte gemeinsame Erinnerung scheitern in M104. M106 bleibt Osric ebenfalls zurück. M118 führt Alaric in Teil 5 der ersten Ebene des Blackroot Press of Crown’s Tail zurück. Dort steht derselbe Old Bristle mit 360 HP. Osric fehlt weiterhin in der Szene. Die Neuberechnungen wurden aus serialisierten Ereignissen rekonstruiert und verglichen. `validateState` meldete bei jedem Schritt keine Fehler.

Drei unabhängige Kontrollzweige ab M118 zeigen die Folgen.

- Viermal Flame Lance bei unveränderten Kampfwerten endet mit Alarics Tod. Old Bristle hat noch 226 HP.
- Nach einem Angriff kann Alaric mit 110 HP wieder fliehen. Osric bleibt zurück.
- **Künstliche Schlussrunde** mit vorher auf 1 HP gesetztem Boss. Erst der reguläre Sieg bringt Osric zurück in die Szene. Er bleibt wartend, erhält keine nachträgliche Beteiligung und behält seine 130 XP. Erst die bestehende Aktion „Follow · Osric“ stellt die Gefolgschaft wieder her. Ein natürlicher Rettungserfolg ist damit offen.

Die [vier gezielten Gruppentests](party-stand.log) verwenden zusätzlich die ältere Dole-Fixture `user22_277` und zwei vorgegebene Seeds für beide Fluchtausgänge. Sie prüfen unter anderem mehrere Gegner, tote Gefährten, die vorhandenen UI-Aktionen und Wiederherstellung aus serialisierten Ereignissen. Die alte Fixture hat bereits drei unabhängige Populationsdiagnosen in der Vollvalidierung. Deshalb ist Flint der Beleg für die fehlerfreie Zustandsvalidierung an aktuellen W3-Daten. Die Korrektur simuliert keinen unbeobachteten Kampf, schreibt frühere Spielstände nicht um und prüft keine beliebigen Erinnerungsformulierungen semantisch. Die Auslegung der vorherigen gemischten Eingabe M101/102 bleibt unverändert.

## Kite · Wessen Preis gilt?

Der vorhandene Fachplan `recherche/AVERETH_HANDELSARCHITEKTUR/11_FACHPLAN_IMPLEMENTIERUNG.md` bestimmt in §§ 2.1 R3, 2.4, 5.2 und 7.2 Punkt 1.5 den Ankauf für jeden Käufer und 75 % für Monsterressourcen (ENT-486). Die enge Auslegung in `b1f58e58` ist, dass ein bereits belegtes, festes Gebot die Nachfrage für dieses konkrete Los belegt, auch außerhalb des üblichen Sortiments. Bei einer Ressource aus einem Engine-Kampf mit Material, Begegnungsherkunft und positivem Wert greift dann der bestehende Stücktarif. Ein Wert von 3 ergibt nach Rundung 2 Gold pro Stück. Zusätzlich behält eine zunächst nur erwähnte, neu angelegte Person das gemeldete typisierte Gewerbe. In M16 ist das für Ludger Garside `loot`.

Jede Zeile verwendet separat den Originalstand vor der jeweiligen Nachricht, auch wenn dort Ludgers Gewerbe noch fehlt. Der Test verarbeitet das Originaldelta erneut. Für die bezeichneten Kontrollverkäufe bindet er die Auswahl über den UI-Befehlspfad und führt sie im nächsten Spielerzug aus. Das ist eine lokale Simulation der Zustimmung, kein Browserklick und kein fortlaufend neu gespielter Kontoverlauf.

| Nachricht | Original | Bestätigtes Gebot und Anzeige | Gold vor und nach simulierter Annahme |
| --- | ---: | ---: | --- |
| M18 · 6 Platten, Ludger | 30 | 12 | 50 → 62 |
| M34 · 5 Platten, Ludger | 13 | 10 | keine Annahme |
| M36 · bedingt | 14 | bleibt bedingt | keine Buchung |
| M50 · 5 Platten, Schmied | 100 | 10 | 80 → 90 |
| M114 · 3 Posten, Ludger | 150 | 40 | 40 → 80 |

Allein durch ein Gebot verändert sich der Goldstand nie. Bei den drei simulierten Verkäufen stimmen bestätigte Zeile, UI-Auswahl und Goldzugang überein. Sämtliche verkauften Objekt-IDs wechseln zum jeweiligen Käufer. Die alte Auswahl ist anschließend ungültig. Rein rechnerisch ergäben die beiden Verkäufe M18 und M50 zusammen bei 50 Startgold 72 Gold. Der Dolch für 140 wäre so nicht finanzierbar.

Die Änderung erzeugt keine neuen Angebote, ändert keine normalen Händlerregale und bewertet reine Erzählware ohne Preisregel nicht neu. Bedingte Gebote bleiben unverbindlich. Für ein Gesamtlos müssen weiterhin alle Positionen berechenbar sein. Eine Aufteilung von Mischlosen mit unbewerteten Stücken ist nicht untersucht. Kein neuer Wirtschaftstarif und keine Änderung des Extraktionsvertrags.

## Reproduktion

Vom Verzeichnis `avereth-engine` aus die Pfade zum Ordner dieses Berichts und zum W3-Kampagnenordner einsetzen. [Das Skript](anschluss.mjs) liest die archivierten Eingaben und prüft die Zustände mit Assertions. [Die Ausgabe](kontrollen.jsonl) enthält unter anderem Fluchtwurf, Anzeigetexte, Szenenbesetzung, Preise und Buchungen.

```bash
node "$BERICHT/anschluss.mjs" "$W3/kampagnen"
node --test --test-concurrency=2 tests/v4/{party_return,r280_party,arch4_people,arch4_unlisted,k4_rescue,kampfregie*,r281_dungeon_lifecycle,wild_*,living_world,local_travel}.test.js tests/ui/{wild_stage,stage_books,stage_combat,stage_combat_timeline,e3_hub,e10_party_pane,stage_resident}.test.js tests/v4/{ap09_engine_prices,ap10_trade_venue,handel_stufe*,trade_cart_207,trade_hud_207,mv317_trade_quests,d3_trade,u38_trade,stage_trade_routine}.test.js
```

[Gesamter gezielter Lauf](anschluss.log) mit 313 bestandenen Tests, 0 Fehlern und 0 übersprungenen Tests. Die vollständige Release-Abnahme und die natürliche Spielprüfung des zusammengeführten Kandidaten sind separat zu bewerten.
