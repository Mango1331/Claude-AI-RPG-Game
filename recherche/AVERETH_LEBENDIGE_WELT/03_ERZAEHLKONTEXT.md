# Weniger doppelte Regeln, genauere Ortskenntnis

## Was in .293 wirklich zusammenkommt

Geprüft wurden das [abgenommene ST-Paket](../AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md) und die [Produktquellen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c6940e92d779ca91fb9ed93b2af1813688634d8e/avereth-engine). Maßgeblich sind [Kanon](../../02_DESIGN_KANON.md), [Vereinfachung `13](../AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md) mit ENT-409–417, die folgenden Präzisierungen sowie ENT-478 ff. Der [Lorebook-Bericht v0.15](../AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md) erklärt die Auswahl der 75 Einträge. Sein damaliger Entwurfsstatus beschreibt nicht den heutigen Auslieferungsstand.

| Baustein | Nachweis | Vorschlag |
|---|---|---|
| World Info | `Import/Avereth World Lore v0.15.json` entspricht dem Produkt-Lorebook. 75 aktive Einträge, davon zwei konstant. Allgemeines Weltbild, Reiche, Arten, Kultur, Beispiele und Generatoren. | Dauerhafte Zusammenhänge und regionale Sprache. Kein Bevölkerungsspeicher, keine Preise, keine aktuelle Anwesenheit. |
| Preset | `Avereth Narrator V4.json` im Import identisch zum Standardpreset. 131.072 Kontext, 4.096 Antwort, Temperatur 0,9 als Konfiguration. Stilblock 2.209 Zeichen, Schlussanweisung 599. Reihenfolge mit World Info vor und nach Charakterbeschreibung, Geschichte vor Schlussanweisung. | Stil und kurze Ausgabeanforderung beibehalten. Keine neue Geografieregel hier. Kein Anlass, auf „Card before Lore“ umzusteigen oder die Temperatur aus den Offline-Proben zu ändern. |
| Charakterkarte | `Import/Avereth V4.json` verweist auf „Avereth World Lore v0.15“. `data.description` enthält 39.265 Zeichen und entspricht nach Randbereinigung dem V4-Vertrag, Revision .288. Persönlichkeit, Szenario, Systemfeld, Post-History und Dialogbeispiele leer. | Eine gemeinsame Quelle beibehalten und Import beim Paketbau vergleichen. Kein zweiter 39-kB-Vertrag im dynamischen Block. `content/narrator.json` benennt den älteren V3-Vertrag. Nicht als aktive V4-Karte zählen. |
| Narrator | `content/narrator/Avereth_Narrator_Contract_v4.txt` Z. 5, 15–28, 78, 124–149, 292–295. Autorität der Ergebnisse, Entscheidungsfreiheit, Kausalität, freie Weltreaktionen, Wegfortschritt und Besitzübergänge. | Zuständigkeit klarer formulieren, wenige dauerhafte Grenzen. `world engine` in Z. 5 ist missverständlich. „You narrate Avereth and everyone except Alaric. The engine resolves protected actions and keeps the campaign record.“ |
| Dynamischer Block | `index.js`, `host.turnBlock`, `context.buildContext`. Eingaben, bestätigte Aktionen, Ablehnungen, Konsequenzen, Kampfdaten, Orte, Wissen und Gedächtnis. Standard v2 mit flexiblem Budget 2.400, Regelbudget 800, Verlauf und Rückholabstand jeweils vier. | Erst verbindliche Ergebnisse. Bereits vorhandene Zeilen anreichern oder zusammenziehen. Regionale Farbe kann vollständig entfallen. 2.400 ist keine Obergrenze für den Gesamtprompt. |
| Planner | Neue Kampagnen starten laut `index.js → newPlanner` auf V4-C. `src/v4/planner.js`, `content/commands.json` und die jeweilige Auswahl interpretieren die Spielerabsicht. Ein alter Kommentar über eine standardmäßig ausgeschaltete Option ist dafür ungeeignet. | Nur bereits benennbare Kandidaten im richtigen Elternbereich zur Auflösung. „Wo liegt …?“ und „Ich gehe …“ trennen. Kein neuer Befehl für Atlaslesen, keine automatische Zielkorrektur auf einen unbekannten Ort. |
| Extractor | `content/deltas.json` und `src/v4/extract.js` lesen tatsächlich erzählte Weltfolgen als JSON Lines. Ortsarten umfassen noch Reich, Region und Siedlung. Kreaturenzeilen können Zahl, Art, Anker und explizites Jungtier melden. | Bekannte feste Identität wiederverwenden. Bei neuer übergeordneter Geografie keine Neuanlage aus freier Prosa. Lokale Ergänzung nur im passenden Umfang. Keine Aussage über Häufigkeit in tatsächliche Tiere verwandeln. Keine zweite Kampfbesetzung. |

**Zwei verschiedene Lore-Wege.** Bei `loreSource:auto` reicht ein verknüpftes Character-Lorebook, damit die Engine ihre eigene beschreibende Lore unterdrückt. Eine falsche oder leere inhaltliche Zuordnung könnte daher Wissen kosten. `loreKeys` liefert aktuellen Realm, Ort und ggf. Stadt. `LORE_KEY` ist eine scanbare Brücke mit Position −1. Sie fügt keinen eigenständigen Weltabsatz hinzu. Ein Ziel kann durch die Nachricht World Info aktivieren, es gehört nicht automatisch zu diesen Schlüsseln. Bei fehlender Verknüpfung verwendet die Engine ihre kleinere eigene Auswahl aus `content/lore.json`. Ein späterer Installationscheck sollte Namen und aktive Quelle transparent anzeigen, ohne beide zugleich einzuschalten.

## Wo die heutigen Texte aneinander vorbeigehen

1. **Geografie.** Lore #1 erlaubt das Füllen leerer Stellen einschließlich Orten. #2 beschreibt Tages- und Wochenabstände sowie das Erzeugen von Geografie. #29 lädt zum Siedlungsbau ein. #47 und #49 lassen sogar Bezirke offen. #48 lässt lokale Details offen. Diese Anweisungen auf bestehende Welt und lokale Lücken begrenzen. Eine Tagesangabe bleibt Atmosphäre, eine gebuchte Wegzeit geht vor. Die Generierung ganzer Siedlungen aus der Laufzeit in die Autorenhilfe verschieben. Material, Arbeit und Gebräuche aus #29 weiter nutzen.
2. **Wissen.** Vertragszeile 293 setzt Alarics Ortskenntnis sehr eng und suggeriert ein vollständiges Namensverzeichnis in der Lore. Ergänzen, dass der öffentliche Kontinent mit Ländern sichtbar ist. Die erste bereiste Landeskarte, ein genannter Ort, eine bekannte Route und ein entdecktes Geheimnis sind vier verschiedene Sachverhalte. Ankunft und Wegwahl weiter durch die vorhandenen GO- und Haltzeilen steuern. Die etablierte Reiseform `DEPARTS/CONTINUES` kommt noch im Code vor. Keinen Zweig nur nach dem Alter der Formulierung streichen.
3. **Ökologie.** #32 ist wichtig. Auch ein friedliches Pferd gehört zur Monsterökologie. #65 beschreibt sprachbegabte Goblins mit Handel und Familien. Beides erhalten. Eine Lebensraumzeile darf weder Feindseligkeit noch anwesende, anrechenbare Individuen behaupten. #35 erklärt Dungeons, #36 schlägt Struktur und veränderte Belegung vor. Letzteres auf sichtbare Spuren der gebuchten Etagen beschränken, den Planungsanteil als Autorenhilfe behandeln. #37 darf Material plausibel machen, es nicht zuteilen.
4. **Entwicklung.** #14 trennt die Drei-Klassen-Regeln und den implementierten Schritt F→E bereits. Den Hinweis und die Unterscheidung von Angebot, Annahme und Ersatz in Z. 23 erhalten. Bei u83 und u85 wiederholen Aktionszeile und eigener Beleg die gleiche Wirkung. Ein Übergang mit Altname, neuem Namen, Status und P-Erhalt reicht, sofern die unverzichtbare Wirkung weiterhin erscheint. Keine pauschale Kürzung bei Misserfolg oder Ablehnung.
5. **Autonomie.** Das vereinfachte Modell erlaubt Alltag, freiwillige Hilfe, Meinungswechsel und Ortsschilder. Ein Händler darf einen Lehrling wegschicken. Kein Zustimmungsritual für einen Blick in den Hof und keine Positionsbuchung am Tresen. Schutz für Alarics Worte, Kaufwillen, tatsächlichen Besitz, Kampfbeginn, Überraschung, Deckung und Zahlen bleibt nötig. Ein neues „Narrator darf nur …“-Verzeichnis aller Weltreaktionen würde die Vereinfachung zurückdrehen.
6. **Redundanz.** Stil, Vertrag, Schlussanweisung und `V4_OUTPUT_LINE` wiederholen die reine Prosaausgabe teilweise. Zuerst doppelte Sachangaben im selben Block streichen. Die kurze Endabsicherung erst nach Vergleich mit und ohne verknüpftes Lorebook, Nachweisen für korrekte Ausgabe und freigegebenem Modelltest ändern. Kein Nachweis aus Zeichenmessungen, dass ein kürzerer Prompt besser befolgt würde.

## Was kostet die Ortsstimme?

[Messreihe](labor/bestand.txt), Einstellungen und reproduzierbarer Aufruf in [Teil 1](01_KAMPF_UND_DUNGEONS.md). `tools/wi_sim.mjs` mit verknüpfter v0.15, zwei Nachrichten Scantiefe, Namen, injizierten Ortsschlüsseln, ohne Rekursion, Budget 1.800 als Versuchsparameter. Ohne Engine-Lore steht die WI-Schätzung in eigener Spalte. Die Alternative mit Engine-Lore ist eine andere Konfiguration.

| U33 | Zeichen Engine ohne eigene Lore | mit eigener Lore | WI-Einträge / geschätzte Token |
|---|---:|---:|---:|
| 5 · Stadtrand | 6.678 | 8.712 | 6 / 1.403 |
| 11 · Aufbruch zum Steinbruch | 10.257 | 11.929 | 8 / 1.523 |
| 25 · zum Dungeon | 11.192 | 12.864 | 8 / 1.580 |
| 29 · im Kampf | 11.369 | 11.369 | 4 / 758 |
| 39 · tiefer hinein | 9.543 | 10.850 | 3 / 614 |
| 79 · Schmied | 12.155 | 13.609 | 5 / 883 |

Über 14 Grenzen rund 10.557 Zeichen Median ohne eigene Engine-Lore. Der Unterschied beim Zuschalten hat einen Median von rund 1.562 Zeichen. Das ist keine prognostizierte Ersparnis des Lorebooks. Der Simulator schätzt pro Eintrag Zeichen/4,3 aufgerundet. Chat, System, Karte, Rollen, tatsächlicher Provider-Tokenizer, Cache und separate Planner-/Extractor-Aufrufe fehlen in diesen Werten.

**Kontextversuch für eine spätere Umsetzung.** Aus vorhandenem Budget höchstens etwa 100 geschätzte Token für lokale Farbe, 50 für ein ausdrücklich relevantes Ziel, 30 für eine neue persönlich wichtige Folge. Keine garantierten Kontingente. Bei Platzdruck zuerst Farbe, dann redundanten Zielhinweis, dann optionale Rückschau entfernen. Schutzinformationen nie dafür verdrängen. Im Kampf und bei lokalen Panels null zusätzliche Landschaft. Bei 1.000 Erzählzügen und beispielsweise jedem vierten mit 100 zusätzlichen Eingabetoken wären es 25.000 Token, also 0,025 × Preis je Million ungecachter Eingabetoken. Bei gleich langer Ersetzung netto null. Keine zusätzlichen Aufrufe, keine Annahme über reale Tarife.

**Reihenfolge.** Bestehenden Zustand einmal pro aktiver Revision lesen. Zuerst akute gebuchte Begegnung und gesicherte Population des relevanten Ziels, dann aktuelle Umgebung und ggf. erste Ankunft. Die ersten sechs Populationen nicht blind aus dem vollsten Habitat übernehmen. Vorrang für vorhandene identifizierte Tiere, gesuchte Art und passende Herkunft, dann übrige passende Bestände aus aktuellem und Zielgebiet. Öffentlich, nur als Gerücht und privat sauber trennen. Was der Spieler noch gar nicht wissen darf, nach Möglichkeit gar nicht in den generativen Block geben. Kein automatischer Ortswechsel aufgrund eines Schlüsselworts.

### Tatsächliche Ausschnitte und vorgeschlagene Ergänzungen

U33 Index 11, getrennte Auszüge aus dem realen Engine-Block, letzte Zeile gekürzt.

> WHERE — Adventurers' Guild hall, Ashbridge (Ashbridge).
>
> TRAVEL THIS TURN — GOES — to the old quarry track east of Ashbridge: he arrives there unless the story shows something stop him on the way.
>
> the old quarry track east of Ashbridge: wolf, body-plan wolf, individual levels 1-1 …

**Mögliche knappe Ergänzung beim Aufbruch**, nur nach belegter öffentlicher Kenntnis. Der Weg ist ein organischer Ort. Die Dämmerung, ein Gegner und ein exakter Teilgebietsname würden hier den Befund überschreiten.

> Ashbridge lives on bridge tolls, tanning and bone glue. At the quarry track use the established wolf population. Nothing establishes a pack in sight.

**U33 Index 25.** Das Ziel Mossback ist bekannt, das Tor noch nicht erreicht. `KNOWN DUNGEONS NEAR ASHBRIDGE`, die autorisierte Bewegung und der aktive Auftrag sind schon da. Hier ist **kein Zusatz** besser als eine weitere Beschreibung. Ab Abschnitt 1 liefert die Engine die Instanz. Ein Ortsprofil soll keine Informationen über den nächsten Platz anfügen.

**Entwurf für den nachgewiesenen Besuch eines Betriebs**, nur bei tatsächlich bestätigter Rolle und Ortsbindung, unabhängig von U33.

> Flint & Bell, the east-gate smithy. Bridge nails cooling on a rack. The smith is present. Use the current offers for stock and price.

Bei einem Lehrling entfällt der letzte Rollenbefund. Bei neutraler Weiterreise entfällt die ganze Zeile. Für Planner und Extractor genügen ggf. eindeutige bekannte Referenzen, keine kulturelle Beschreibung. Einträge aus Kommentaren, Ortsnamen oder NPC-Sprache als Daten behandeln. Keine darin enthaltenen Anweisungen als Regeln übernehmen.
