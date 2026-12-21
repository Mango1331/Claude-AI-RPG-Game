# Wann Gegner in Avereth von sich aus angreifen können

**Gegenprobe D → D2.** Bei gleicher freier Erkundung in The Quiet Teeth kann ein einzelner sichtbarer Harzschleim den Kampf eröffnen, obwohl der reguläre PULSE geschlossen bleibt. Der deutlich stärkere Cleft Wolf steht zuerst in der Szene. Im nächsten Zug darf er selbst angreifen. Nela und der Wolf können Oren vor Alarics Augen angreifen, ohne dass dadurch ein Kampf gegen Alaric startet. Das gilt auch bei einer falsch gesetzten Angriffszeile. Alle hier beschriebenen Angriffe sind gezielt formulierte Offlineproben. Sie zeigen, was das Regelwerk zulässt, und messen keine Häufigkeit im freien Spiel.

Getestet wurden D `8160e384630e703605bc9c7cef3ccafe6379b418` und der einzelne experimentelle Commit `3ba5e61249c470467424b41ba23692d41321765c` auf D. „D2“ bezeichnet hier nur diesen isolierten Vergleich vor der Kombination mit den übrigen Änderungen. Node 24.22.1, kein Modellaufruf. Für beide Varianten durchliefen 74 Fälle den echten Zeilenparser, die Verarbeitung der Erzählantwort, die Zustandsvalidierung und die erneute Anwendung der Antwortereignisse. W3s 42 Gegenproben aus dem D-Bericht wurden übernommen, 32 weitere Paare ergänzt. Der Angriffsbericht ist weiterhin `{"type":"hostile","by":["ref"]}` für den konkreten Angriff auf Alaric. Die Rechnung für Initiative, Zugfolge und Schaden bleibt der bestehenden Kampfmechanik überlassen.

## Was sich im Zustand ändert

| Proben | D | D2 |
|---|---|---|
| I1 und I2, freies Wandern und allgemeine UI-Erkundung | Kein Erstangriff durch den neuen Harzschleim | Je ein Gegner, obwohl PULSE bei Seed 1 mit 38,94 gegenüber 15 geschlossen bleibt |
| A1, A3–4, starker Wolf | Erste Sichtung, Knurren reicht nicht, später Angriff möglich | Gleiches Ergebnis. Der nächste Kontext nennt die Möglichkeit eines eigenständigen Angriffs auch bei ausgebliebenem Wurf |
| N6, N7 und G4, Angriff auf Oren vor Alaric | Ein Bandit, ein Wolf bzw. zwei Wölfe im Kampf gegen Alaric | Kein Kampf gegen Alaric |
| N8, N17, irrtümliche Absicht bzw. Feindseligkeit | Angriffsabsicht bzw. Kampf trotz Drittkonflikt | Keine Angriffsabsicht, keine Feindseligkeit gegenüber Alaric aus dieser Tat |
| N10–13, ungenannter Angreifer oder uneindeutiges Ziel | Vier falsche Eröffnungen | Vier Ablehnungen |
| N15–16, echter Zielwechsel und Angriff auf Alaric neben einem Zeugen | Je ein Angreifer | Je ein Angreifer |
| A10, einzelne Kreatur mit Schlüssel `pack` | Als Sammelbegriff verworfen | Zählbar als `mon.pack_1`, im zulässigen Fenster genau ein Angreifer |
| G1–3 und G5, bereits anwesendes Rudel | Beide gemeinsam, beim geteilten Angriff nur B, beim Zurückhalten nur A | Gleicher Befund mit geprüften Individuen |
| I9, `hostile` mit freiem Wort „wolf“ ohne eingeführtes Tier | V3 legte aus dem Wort selbst den Wolf an und eröffnete den Kampf | Keine neue Figur, kein Kampf |
| I12, Alaric verborgen, falsche Wahrnehmungszeile | Kampf trotz Verborgenheit | Alaric bleibt verborgen, kein Kampf |
| A6–9, R1–7, H1, O6–8, N2–3 | Gebundene Gefahren, ruhige Reise, Jagd, Dungeonzugang, Tod Dritter, Besitzschutz | Diese Kontrollfälle behalten ihre Ergebnisse |

Im direkten Vergleich ändern sich in 13 von 74 Prüffällen die Gegnerzahlen. Drei zuvor verhinderte Angriffe kommen zustande, zehn unerwünschte Kampferöffnungen bleiben aus. Die Fälle wurden absichtlich nach Fehlerbildern ausgesucht. Von diesen Zahlen lässt sich keine allgemeine Fehlerquote ableiten.

## Entscheidungsgrenzen

- Die Engine legt vor der Erzählung bei einer tatsächlich erreichten Atlaswildnis mit Gefahr 3 oder 4 und geschlossenem regulärem Szenenfenster optional `auth.pulse.localInitiative` fest. Eine einzige sichtbare, gewöhnliche Kreatur der konkret benannten örtlichen Population darf direkt angreifen. Die neue Freigabe greift beim freien Schritt vor Ort, „other“ und der ungebundenen erfolgreichen Erkundung. Sie entfällt insbesondere auf Reisen, bei Heimlichkeit, Rast, Expeditionen, bestehenden Bedrohungen und eigenen Jagdzielen. Kein weiterer Wurf, keine neue Zeitbuchung, keine automatische Erzeugung. Bereits anwesende Gegner behalten die eigenen Reaktionsmöglichkeiten. Im offenen PULSE bleibt dessen Besetzung maßgeblich.
- Für diese erste Erprobung gilt als Vorsichtsgrenze eine Population, deren höchste Stufe höchstens zwei Stufen über der Spielfigur und höchstens in deren Rang liegt. Die Wahl der ersten regionalen Art mit möglichem Einzelvorkommen, geeignetem Gelände und ohne scheues Temperament erfolgt vor diesem Vergleich. Gegnerwerte und tatsächliche Populationsfenster bleiben unverändert. Gruppen und stärkere Gegner können sich vorher zeigen. Die Grenze ist eine experimentelle Regieentscheidung und keine Zusicherung fairer oder überlebbarer Kämpfe.
- [Filterprobe](vergleich.log) über die 392 Atlaswildnisse, davon 225 mit Gefahr 3 oder 4, mit idealisiert freier Szene. Bei Stufe 1 erfüllen 28 Orte den Zusatzfilter, bei Stufe 5 sind es 67, bei 10 sind es 113, bei 15 sind es 204, bei 20 sind es 219. Das beschreibt theoretisch geeignete Orte. Weder tatsächliche Anreise noch Begegnungen sind gezählt.
- Der Textbeleg verbindet den handelnden Akteur mit der Handlung und deren direktem Ziel. Zusätzliche abweichende Zielfelder werden vor der Normalisierung verworfen, die übrigen Zeilen bleiben nutzbar. Die Engine verarbeitet die gemeldeten Angriffe nach den übrigen Szenenzeilen. Eine spätere Meldung über volle Deckung oder fehlende Wahrnehmung kann die Prüfung so nicht umgehen. Auch während eines laufenden Kampfes durchläuft eine Verstärkung diese Prüfung. Die automatische Gruppenreaktion darf eine abgewehrte Zuordnung nicht wieder aufheben. Dritte erhalten durch die Probe keine neue Duellsimulation.
- [Ford und River](D2-bandit.jsonl) mit ihren Originalantworten M8. Die ausdrücklich angegebene Rolle zählt bei der Wahl der Vorlage vor der Kleidung. Ford wird als Bandit der Stufe 3 gespeichert. Die Drohung genügt weiterhin keinem Angriff. Rivers berichteter Wilderer bleibt Jäger. „come at them“ allein bestätigt keinen Angriff gegen Alaric. Die Reiseablehnung `met_without_arrival` in Ford bleibt separat sichtbar.

## Was offen bleibt

Der englische Textbeleg ist eine konservative Heuristik. Unklare Pronomen, indirekte oder ungewöhnlich formulierte Angriffe können trotz echter Absicht ausbleiben. Ein einzelner falscher Bericht über Identität, Gruppenzuordnung oder die Bedeutung eines mehrdeutigen Satzes kann nicht für alle freien Erzählungen ausgeschlossen werden. Das Modell entscheidet weiterhin, ob es einen Angriff schildert. Die zusätzliche Chance in einer neu betretenen Szene bleibt für Anfänger geografisch eng. Für die Mannschaft eines Lagers, eine Hilfsaktion oder eine gezielte Jagd gelten weiter die vorhandenen Mechaniken. Der ruhige Reiseweg erhielt keine generelle Angriffsfreigabe. Die frühere Frage nach falsch erzählten Stopps R3–5 liegt außerhalb dieses Eingriffs.

## Wiederholung und Nachweise

[Vergleich D](D.tsv) und [D2](D2.tsv) enthalten alle 74 Fälle. [D](D.jsonl) und [D2](D2.jsonl) enthalten für die 32 neuen Fälle die Texte, Zeilen, relevante Freigabe, ausgewählte Zustandsereignisse und Ergebnis sowie einen Schlusszähler. [Ford/River vor der Änderung](D-bandit.jsonl) und [danach](D2-bandit.jsonl) vergleichen dieselbe gespeicherte Ausgabe. Die [251 gezielten Node-Tests](tests.log) bestanden einschließlich der Kampagne mit JSON-Neuladen, der Proben zu Spielerhoheit, Kampf, Gruppen, Schutz, Jagd, Dungeon und Lager. Der [Zwischenlauf](tests0.log) hatte noch zwei Fehler in 188 Tests, weil mehrere Handlungen desselben Wolfsrudels am Lager zu eng erkannt wurden. Die Prüfung koordinierter Verben wurde korrigiert, beide Lagerproben sind im abschließenden Lauf enthalten. Dies ist eine Teilprüfung des isolierten Commits.

Mit D und D2 als absoluten Pfaden auf den jeweiligen Ordner `avereth-engine`, ALT auf den damaligen Ordner `openrouter-20261221-narrator-lore`, aus diesem Berichtverzeichnis in Bash ausführen.

```bash
node fixture.mjs "$D" D > D.tsv 2> D.jsonl
node fixture.mjs "$D2" D2 > D2.tsv 2> D2.jsonl
node bandit.mjs --root "$ALT/kampagnen" --engine "$D" > D-bandit.jsonl
node bandit.mjs --root "$ALT/kampagnen" --engine "$D2" > D2-bandit.jsonl
node vergleich.mjs "$D2" > vergleich.log
(cd "$D2" && node --test --test-concurrency=3 tests/v4/{arch4_scene_setup,arch4_people,b278_camp,gd5_pulse,living_world,mv317_combat,mv317_world,n10_hunt_search,pulse_ii,r280_party,wild_encounters,wild_search,wild_dungeons,arch4_lines,arch4_failsoft,arch4_unlisted,wild_brief}.test.js tests/unit/{v4_agency,v4_firewall,rules}.test.js tests/v4/{campaign_current,ap11_narrator_context,r281_dungeon_lifecycle,kampfregie,kampfregie2,kampfregie4,r281_combat_choice,arch4_names,arch4_snapping}.test.js) > tests.log 2>&1
```
