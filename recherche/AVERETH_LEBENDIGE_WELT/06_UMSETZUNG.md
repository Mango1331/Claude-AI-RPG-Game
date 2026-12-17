# Lebendige Welt · Übernahme .295

[Installation](INSTALLATION.md) · [ST-Paket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip) · [Jagdgründe](07_JAGDGRUENDE.md) · [Dungeons](08_DUNGEONS.md) · [Fachplan](05_FACHPLAN.md) · [Gegenreview](README.md)

**A0 · 15.12.2026 · [c7958ede](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c7958ede8960a07794b1c5d13a6504baf937d4d3) einschließlich Feinschliff I.** Für bestehende Installationen sind neben der Erweiterung auch die Description der Charakterkarte, die Character Lore und das aktive Preset zu aktualisieren. [Prüfergebnisse](abnahme/release.txt) · [Persönliche Spielprobe](#persönliche-spielprobe)

## Was sich in einer Kampagne ändert

Von Ashbridge aus kann Alaric von **Wolf Steam** erfahren. Die bloße Ortsangabe reicht zum Aufbruch. Auf der Karte steht dann noch kein Gefahrenurteil. Eine eindeutige Einschätzung eines identifizierten Gewährsmanns, eine entsprechende Karte, ein Schriftstück oder der Besuch selbst können die grobe Gefahr sichtbar machen. Ein Gerücht, eine andere Risikostufe und ein bloßes Dungeonsymbol genügen nicht. Entfernt eine Revision den Beleg, verschwindet auch die Anzeige.

Über dem heißen Spalt von Thornfell kann ein einzelner Ruf von einer zweiten Fährte ablenken. Bei einer erfolgreichen Suche nach dem dortigen Wolf kommen ein bis neun Tiere infrage, kleinere Funde sind häufiger. Entkommene Mitglieder behalten ihre Identität. Im selben Gebiet verraten bergauf wandernde Steine einen anderen Körper und ein anderes Risiko. In den warmen Senken von Howling Cleft liegt unter der ersten Rudelzone eine zweite Etage mit eigener E-Besetzung. Der Spieler kann der Spur folgen, umkehren oder etwas ganz anderes unternehmen.

Im Speicher von Blind Ledger drängen sich schwache Tiere zwischen umgestürzten Messgefäßen. In Scarp Hold stehen die Stachelkäfer hinter den vorderen Goblins. Ein zweiter Käfer verändert Reichweite, Zielwahl und den Wert eines Flächentreffers. Im Court sind eingepflanzte Ahnen, Wurzelgänge und die Rückkehr klaren Wassers das Motiv von Heartwell. Die Dungeons haben unterschiedliche Abstände zwischen Begegnungen. Auch leere Strecken gehören dazu.

## Freigabe und Grenzen

Die drei Beschlüsse vom 15.12.2026 gelten zusammen mit ENT-409/410, ENT-478 und ENT-488. Die frühere Engführung auf wenige Piloten endete mit dem positiven Review. Die Questforschung, mögliche zusätzliche Rangregeln D–S und die Verkürzung langer Kampfsequenzen bleiben eigenständige Arbeiten.

| Beschluss | Umsetzung | Bewusst zurückgestellt |
|---|---|---|
| E1 B · Gefahr | Gering, erhöht, hoch oder sehr hoch im Blatt des belegten Teilgebiets. Quellengebundenes Ortsereignis mit optionaler Einschätzung. | Keine Anzeige geheimer Arten, exakter Level oder künftiger Überfälle. |
| E2 A · Häufigkeit | Regionale Arten können in einem bestehenden Ereignis vorkommen. Für das bisherige Zusatzgewicht und den automatischen Bezug eines Wegs zählen weiterhin nur Kampagnenbuchungen. | Keine höhere Unterbrechungschance nach Risikofarbe. |
| E3 B · Gruppen | Lokale Verteilungen, normale größere Rudel, Einzelgänger, eigenständige Mitglieder je Formation. Eine bereits gebuchte Gruppe behält ihre Größe. | Keine globale Anhebung, keine Levelanpassung, keine Pflichtbegleiter. Die bisherige Eingabesicherung für einen einzelnen ungeprüften Bericht ist keine Grenze des Kampfsystems. |

## Ort, Wissen und Aktion

Der aus den freigegebenen Platten und Phase 3C erzeugte **Ortsindex 1** enthält die fünf Reiche und die beiden unabhängigen Ränder, 98 Landschaften, 392 Teilgebiete, 42 Städte, 65 Dörfer, 132 Viertel, 578 Anlaufstellen, 33 Dungeonziele und weitere Schauplätze. `tools/atlas/world.mjs` liest den main-Checkout. Der Index in `src/v4/geography_data.js` enthält weder Kartenbilder noch einen zweiten Kampagnenzustand. Die Zuordnung läuft über `geography.js` und die bestehenden Ortsereignisse. Beim Start entstehen keine neuen Kreaturen oder Dungeonläufe.

- Ein Stadtdienst braucht den passenden Ort. Der Kreidebruch „Old Quarry“ ist nur im passenden Teilgebiet eindeutig. Es gibt keine nachträgliche Umbenennung oder Verschmelzung älterer Standorte. Die Funktionen des Gildenhauses, Anwesenheit, Inventar und Verkaufsbereitschaft bleiben gesonderte Tatsachen.
- Ein Weg darf die Hierarchie überspringen. Ein gefundener Ort braucht keine Kette von Besuchen durch Reich, Landschaft und Viertel. Beide freien Grenzgebiete erhalten bei Bedarf eine eigene Ortswurzel. Wohnräume und gewöhnliche Innenansichten bleiben erzählerisch.
- Bei einer Antwort zu einem bereits vor dem Atlas geplanten Zug gelten die damaligen Ortsrechte weiter. In alten Verträgen standen mitunter nur Namen im Text. Die Regressionen für Thornwick, Stonebrook und Mill Ford sichern diese vorab belegten Ziele. Neu geplante Züge in aktuellen Kampagnen dürfen keine beliebigen Siedlungen oder Viertel anlegen. Neue lokale Geschäfte, Werkstätten, Familien, Lager und Geschichten bleiben zulässig.
- Das Modell erhält ausgewählte Hinweise zur aktuellen Umgebung und einem tatsächlichen Ziel, bei Bedarf eine örtliche Anlaufstelle. Das ist Autorenwissen. Ein einzelner Hinweis gestattet weder die Handlung noch das Wissen aller Figuren. Verborgene und widerlegte Ziele bleiben aus dem Zielauszug. Sechs Populationen werden nach benannter Beute und reihum nach Gebiet gewählt. Die Liste einer vollen Landschaft kann die nächste nicht allein verdrängen. Keine zusätzlichen Modellanfragen.

## Population und Instanz

**98 Landschaftsprofile und 29 örtliche Familien** greifen auf die 392 vorhandenen Kombinationen aus Lage, Habitat, Tieren und Gefahr zu. [Vollständige Liste](07_JAGDGRUENDE.md). Das Profil liefert eine Art, einen geprüften Körper, eine bestehende F/E-Spanne, eine typische Gruppengröße und eine Spur. Die allgemeine Tierwelt bleibt auch friedlich erzählbar. Aus einem gezeichneten Wald entstehen weder Quoten noch eine globale Simulation. Besondere Exemplare nutzen die bestehende individuelle Variation und belegte Lebensstadien. Ein pauschaler Elitewurf pro Kartenfeld und eine neue seltene Beutetabelle sind nicht freigegeben.

**13 eigene Dungeonwurzeln** sind möglich. Die bisherigen drei bleiben unangetastet. Zehn zusätzliche F/E-Entwürfe ergeben zusammen elf zusätzliche Etagen. Zwanzig weitere Ziele bleiben vorerst reine Ortsadressen ohne eigene vorbereitete Besetzung. [Alle Ziele und Besetzungen](08_DUNGEONS.md). Die erste Klassifikation der neuen Ziele ist verdeckt. Erst beim relevanten Kontakt bindet die vorhandene Instanzlogik die Besetzung an die Etage. Ein Platz im Ablauf enthält eine Liste einzelner Körper mit eigenen Namen, Reichweiten, Leveln und Identitäten. Die zweite Reihe kann physisch auf mittlere Distanz wirken oder einen bestehenden magischen Körper verwenden. Die jeweiligen Werte folgen den vorhandenen Rangfenstern.

Eine Gruppe ist weiterhin ein Begegnungsplatz für Fremdräumung, Fortschritt und Clear-Credit. Für einen konkreten Jagdauftrag zählen die passenden einzelnen Mitglieder. Nur die erste Figur einer Sonderbegegnung hat die Sonderrolle. Begleitern fallen keine zusätzlichen Wächter- oder Bossbelohnungen zu. Die bestehende Sperre gegen doppelte Erstbeute bleibt erhalten. Ein Reset wechselt die Belegung der erneuerten Instanz. Ein Wiederbesuch zieht keine neue Besetzung.

## Was die Kämpfe zeigen

[Versuch](labor/produkt.mjs) · [30 Reihen](labor/produkt.csv). Je 60 feste Seeds, fünf Ausrichtungen auf Level 6, sechs Kontakte mit gewöhnlichen Gegnern auf einheitlich Level 3. Die Formationen stammen aus den neuen Profilen. Das kontrollierte Niveau dient nur dem Vergleich. Das Programm prüft im ersten Durchlauf jeder Formation auch die Zielauswahl der Welle in der Bühnenvorschau. Es zählt die tatsächlichen Kosten und die erste Beute und prüft beim zweiten Abruf auf Doppelbuchung.

| Kontakt | HP-Verlust Hieb / Welle / Schurke | MP Welle | XP-Pool | Material und Gegenstände in Gold¹ | direktes Gold |
|---|---|---:|---:|---:|---:|
| Ein Späher | 3,74 / 14,14 / 7,14 % | 28 | 200 | 8,00 | 1,78 |
| Scarp Hold, zwei vorne | 20,00 / 41,97 / 46,70 % | 42 | 580 | 22,27 | 3,90 |
| Scarp Hold, zwei hinten | 9,99 / 41,27 / 29,89 % | 42 | 560 | 19,50 | 1,78 |
| Fünf Wölfe | 28,13 / 25,81 / 51,54 % | 14 | 900 | 59,80 | 0 |
| Sieben Speicherratten | 13,12 / 18,06 / 54,19 % | 14 | 1.260 | 10,50 | 0 |
| Kryptenchor | 49,74 / 61,28 / 74,84 % | 56 | 585 | 10,00 | 0 |

¹ Gemittelter hinterlegter Gegenstandswert, soweit vorhanden. Der tatsächliche Verkauf hängt vom Handel ab. Keine simulierten Marktverkäufe. Der XP-Pool steht vor einer möglichen Aufteilung.

In dieser leichten Vergleichsreihe gewannen alle fünf Ausrichtungen jeden Einzelkampf. Die Hiebfolge im Speicher verbrauchte 49 Ausdauer und ließ 21 gegnerische Aktionen zu. Die Welle kostete dort 14 MP. Der Chor mit nur drei Körpern verlangte dagegen 56 MP. Mehr XP und mehr Verkaufserlös laufen auseinander. Das spricht dafür, größere Gruppen gezielt zu setzen und im Usertest Vorratsverbrauch, Rast, Wiederholungsjagd und Ertrag über mehrere Etagen zu beobachten. Es wäre verfrüht, hierfür XP oder Preise global zu kürzen. Weitere Grenzfälle und die früher gemessene lange Aktionsfolge stehen im [Kampfbericht](01_KAMPF_UND_DUNGEONS.md). Die Zahlen der früheren Bühne sind keine Messung eines späteren Feinschliffs.


### Räumung unter tatsächlichen Instanzbedingungen

[Hostlauf](labor/dungeonlauf.mjs) · [Einzelergebnisse](labor/dungeonlauf.csv). Je ein frischer Durchgang pro Wurzel, vom Kartenhinweis über die Anreise bis zum Ende. Die Räume und Begegnungen bucht die Engine. Lokale Testantworten bestätigen die jeweilige Formation. Die Figur greift mit Flame Lance jeweils einen Gegner an. Die Hilfsfunktion kann vor einem neuen Kampf MP nachfüllen. Es gibt keine taktischen Rückzüge, Gruppe, gezielte Anprobe oder planmäßigen Heilpausen.

- Mit der üblichen verstärkten Testfigur auf L40 gelangen sieben von elf Etagen. Dazu gehören alle sechs F-Etagen sowie Crayfish Vault auf E. In Howling Cleft fiel die Figur auf der zweiten Etage gegen einen einzelnen Spring Bear L24. In Nine Furnaces blieb nach fünf Glutkäfern zu wenig Reserve für zwei Kiln Crawler L19/18. Heartwell (Graft Spirit L21) und Frozen Fold (Rime Tusker L20) endeten ebenfalls tödlich. Keiner dieser Fälle gab unverdienten Räumungserfolg. Der Reload erhielt den Tod.
- Für die unabhängige **Funktionskontrolle** erhielt die Figur auf L99 die Attributzugaben der Testhilfe dreimal. Unter dieser ausdrücklich künstlichen Bedingung ließen sich alle elf Etagen mit 30 Begegnungen und 67 Individuen abschließen. Jede Etage hatte genau eine Sonderrolle. Alle Individuen waren verschieden, besiegt und geplündert. Die Figur erhielt den Räumungserfolg. Der aus dem JSON-Chat neu gelesene Etagenstand stimmte jeweils überein. Das prüft auch den Abstieg im zweistöckigen Bau.

Diese kleine Stichprobe trennt die technische Erreichbarkeit von der tatsächlichen Schwierigkeit. Gerade die Abfolge in Nine Furnaces und der Übergang nach E in Howling Cleft verdienen einen persönlichen Versuch mit regulärer Ausrüstung, Vorbereitung und der Möglichkeit zum Rückzug. Die Zahlen rechtfertigen weder einen allgemeinen Abschlag noch eine automatische Anpassung an Alaric.

### Zielauswahl und Regie

[14 Wiederholungen auf .295](labor/buehne-produkt.csv) · [Skript](labor/buehne.mjs). Gegen acht Gegner gab es acht getrennte Bezeichnungen, neun Initiativeplätze und acht Zieloptionen. Die Welle traf in der vorbereiteten Lage alle acht, der Bolzen einen. Die Welle führte zu 15 gegnerischen Aktionsdatensätzen und 25 Regieschritten. Die Figur fiel in beiden Fällen. Der Kampfblock zu Beginn wuchs zwischen einem und acht Gegnern von 501 auf 1.361 Zeichen. Der gesamte Engine-Kontext nach der Welle stieg von 4.540 auf 8.537 Zeichen.

Die vorgesehene Abspieldauer bei 1× beträgt im Acht-Ziel-Beispiel weiterhin **58,4 Sekunden**. Das ist die Summe der Rezepte, keine gemessene Browserblockade. [Feinschliff I](../AVERETH_FEINSCHLIFF_I/BESTAND.md) führt die Gruppenregie separat. Eine spätere Bündelung gleichartiger Bilder muss Initiative, tatsächliche Treffer und Protokoll erhalten.

## Erzähler, Heldenatelier und Gedächtnis

Bei der archivierten Figur `s10_charakter` ist das Atelier am späten Kontrollpunkt auf **Proven**. Der Erzähler liest dieselbe aktive Mitgliedschaft. Früher im Chat gilt weiter **Novice**. Ein veralteter Rangfakt steht nicht zusätzlich neben der aktuellen Mitgliedschaft. Die bisherigen Werte und bestätigten Attributänderungen bleiben erhalten. Bei einer Klassen- oder Skillentwicklung entfällt nur die doppelte Buchungszeile, wenn der konkrete Vorgang schon im Ergebnis steht.

Nach einer bestätigten lokalen Anprobe vergleicht der Host die tatsächlich belegten Plätze mit dem Stand nach der letzten Szene. Beim nächsten passenden Erzählzug kann etwa `weapon → Starter Arcane Staff` als kurze Rückschau erscheinen. Zurückgenommene Änderungen und die bloße Vorschau zählen nicht. Änderungen aus dem erzählten Zug selbst werden nicht nochmals aufgezählt. Persönliche Chronik, Sterne, Favoriten, Kartenansicht und Inventarfilter liefern keinen weiteren Modellkontext.

Im Fall **Ossen** bleibt die alte Bitte historisch erkennbar. Sie erscheint weder als gegenwärtige Absprache noch als automatisch übertragene Pflicht. Bei ausdrücklicher Frage nach seinem Tod darf die jüngste selbst miterlebte Kampferinnerung auch dann in den bestehenden relevanten Erinnerungen stehen, wenn ihr Spielzug noch zum jüngsten Fenster zählt, die eigentliche Szene aber aus dem Chatfenster gerutscht ist. Die Erinnerung belegt die Teilnahme und den Verlust. Eine Aussage über den letzten Treffer verlangt einen eigenen Beleg. Für ältere Ereignisse gilt weiter der reguläre Abruf.

## Änderungen der Verträge und Importe

| Bestandteil | Geltender Stand und Änderung |
|---|---|
| Character Card V2 | Die Begrüßung und die Zuordnung zur Welt bleiben erhalten. Beide Description-Felder im Import sind identisch mit `content/narrator/Avereth_Narrator_Contract_v4.txt`. Version und Vertragszeile lauten `4.3.0-c.6.6.295`. |
| Erzähler V4 | Feste Gebiets- und Siedlungsnamen, örtliche kreative Freiheit, Trennung von Kartenwissen, Anwesenheit und Zugang. Vorzeichen einer vermeidbaren Gefahr, wirkliche Zusammensetzung einer Gruppe und wiederkehrende Einzelne. |
| Character Lore v0.15 | Unveränderter Zuordnungsname und 75 Einträge. #0 Kontinent, #1 Freiraum und Wissen, #2 Binnenlage und Entfernungen, #29 Alltag in gegebenen Siedlungen, #36 Instanz und Besetzung, #47–49 lokales Kolorit in Alderwatch, Glassmere und Ashbridge. Die entsprechenden Weltgrundlagen in `content/lore.json` wurden abgeglichen. Der Ortskatalog bleibt außerhalb der Lore. |
| Avereth Narrator V4 | Eine lokale Beobachtung trägt das Umfeld. Die Änderung betrifft den Stilprompt. Englisch, dritte Person, Vergangenheit, Temperatur 0,9, Kontext 131.072 und Ausgabelimit 4.096 bleiben erhalten. |
| Planner `plan-c1.0-atlas` | `7a` trennt Anschauen und Aufbruch, nutzt bekannte Ziele und Rückwegbezüge und fügt keine Zwischenstationen ein. Die alte Regelfassung bleibt rekonstruierbar. |
| Extractor `extract-6.3-atlas` · `delta-2.3-atlas` | Optionales `danger` an einer belegten Ortsangabe mit vier möglichen Stufen. Kein Gefahrenwert aus Tiername, Gerücht oder bloßer Ortserwähnung. Eine gebuchte Formation hat eine Referenz und Gesamtzahl. Die Engine setzt ihre Mitglieder um. |
| Brett `board-5.9` | Unverändert. Ortsadressen, bekannte Ziele, passende Populationen, Instanzen, individuelle Ergebnisse und tatsächlicher Räumungserfolg sind Anschlüsse für die weitere Questarbeit. Keine Vorentscheidung über Angebote oder Belohnungsformeln. |

**Installation auch nach Feinschliff I.** Die reine Ordneraktualisierung von .294 reicht für .295 nicht aus. [Vollständige Anleitung für bestehende und neue Kampagnen](INSTALLATION.md).


## Was wir zusammengeführt haben

Grundlage war A0 `c6940e92` mit dem integrierten Heldenatelier. Die Arbeitspakete umfassten Rang und Erinnerungen (`900b79e8`), Atlas und Populationen (`8a967050`), Instanzen (`127f0d95`), Modellverträge (`5ccc0436`), die einzeln geprüften Replay-Fingerabdrücke (`caf02e71`) sowie historische Vertragsziele (`a3c0c36c`, `dc0fbe41`).

Währenddessen erreichte Feinschliff I auf A0 [3c8da461](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3c8da461065d90bd7e0ddae98e71af212a1d96ba) und belegte .294. Der Merge `d0ec3a82` erhielt beide Entwicklungslinien. Die zwei Textkonflikte betrafen die mitgelieferten Anleitungen. Bei der Atlasprojektion wurde der gemeinsame Stand gegen die .294-Seite geprüft. Die Favoriten und die Kamera bleiben lokal. Im abschließenden Adressvergleich fielen elf Namenspaare aus Viertel und Einrichtung in Open Palm, Thornheart, Cordmarket und Fleeceport auf. Die Ortsart unterscheidet beispielsweise die beiden Einträge „Cold Table“.

**Gemeinsamer Prüfstand** ist [c7958ede8960a07794b1c5d13a6504baf937d4d3](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c7958ede8960a07794b1c5d13a6504baf937d4d3/avereth-engine) auf `experiment/211-openrouter-helper-single-runner`. Auf main baut die Dokumentation auf Feinschliff I einschließlich `20253ab6` und ENT-490 auf. Die Weltbeschlüsse folgen als [ENT-491](../../ideenregister/REGISTER.md#ent-491), [ENT-492](../../ideenregister/REGISTER.md#ent-492) und [ENT-493](../../ideenregister/REGISTER.md#ent-493).

## Technische Abnahme

### Geografie, Wissen und Revisionen

- [Alle Adressen](labor/adressen.mjs) · [Ergebnis](abnahme/adressen.json). 1.495 Einträge einschließlich der sieben Wurzeln. Für die 1.488 anderen Ziele wurde jeweils aus demselben Ausgangsstand eine Kartenmeldung durch Parser und Ortsbuchung geprüft, bei örtlichen Einrichtungen mit passendem Elternort. Fünf schon vorhandene Gildenhallen liefen ausdrücklich über ihre bisherigen Betriebskennungen und anschließend durch die Atlasprojektion. Keine neuen Bewohner oder Instanzen durch die Meldungen. Bei allen 392 Teilgebieten blieb die Ortsangabe allein ohne Gefahrenanzeige. Zusätzlich wurden Besuch, namentliche Auskunft und Gerücht geprüft.
- [Atlas in SillyTavern](labor/st_gebiet.mjs) · [Prüfprotokoll](abnahme/result.json) · [Bild aus dem Browser](abnahme/wolf-steam.jpg). In einem isolierten Chat mit Start bei Ashbridge wurden der Ausgangsstand, der per Ortsereignis ergänzte Kartenbericht und der Stand ohne diesen Bericht geladen. Nur der mittlere Stand zeigte bei Wolf Steam „Gefahr sehr hoch“. Die Ansicht verriet keine typischen Gegner. Beim Öffnen und Durchgehen der Karte blieben Standort und Ereigniszahl gleich. Keine Anfragen oder Browserfehler. Das ist eine kontrollierte Zustandsprobe. Die echten Bedienvorgänge für Swipe, Edit und Regenerate gehören zur separaten ST-Kampagne.
- `tests/v4/living_world.test.js` und `tests/ui/living_world_context.test.js` sichern unter anderem alle Plattenbezüge, gültige Körper und Levelspannen, organische Orte, gesperrte erfundene Städte, Quellenwechsel, Zielkontext trotz zehn zusätzlicher Arten, Einzelrollen, die Erneuerung aller zehn neuen Wurzeln, bestätigte Anprobe und den archivierten Rangverlauf. Bei 2.000 paarweisen PULSE-Entscheidungen blieb die Ereignisart mit und ohne regionale Vorlage gleich. Die Kontrollgruppe mit einer echten Buchung zeigte den bisherigen Zuschlag. Die Rudelgrößen waren bei geänderter Heldenstufe gleich.


### Release und SillyTavern

[Release-Auszug](abnahme/release.txt) · [ST-Kampagne und tatsächliche Promptblöcke](abnahme/st_kampagne.json) · [Vergleichsprogramm](labor/st_importe.py)

- `npm run test:release` auf `c7958ede` umfasste 431 Core-, 85 UI-, 68 Replay- und eine Hostdatei. **5.141 von 5.141** bestanden, keine ausgelassen. Beide Korpusvergleiche liefen auf demselben Stand. 2.235 Batch-Fälle ohne Unterschied und 298 Modern-Fälle ohne offenen Unterschied. Details zu den geänderten Modellanfragen stehen unten.
- Isoliertes SillyTavern 1.19.1 in Chromium mit lokalem Testanbieter, keine kostenpflichtige Anfrage. Der reguläre Kampagnenlauf prüfte unter anderem Save, Reload, Edit, Swipe in beide Richtungen und Regenerate. **78 von 78** bestanden. Die Testkopie erzwingt einzelne Ereignisse als Testvoraussetzung. Für die Wahrscheinlichkeit gilt die getrennte PULSE-Gegenprobe.
- Der Vergleich mit den **tatsächlich gesendeten** Nachrichten zeigte eine Besonderheit bei Updates. ST kann ein bereits aktives gleichnamiges Preset mit der bisherigen Stilzeile im Benutzerprofil behalten. Trotz 78 grüner Prüfungen enthielten in dieser Konstellation null von sechs exportierten normalen Erzählanfragen den neuen Stilabschnitt. Der Kartenvertrag war bereits sechsmal korrekt. Daher das Preset ausdrücklich wechseln und kontrollieren.
- Beim Wechsel über `Default` enthielten alle sechs Anfragen den neuen Stil, einmal den aktuellen Kartenvertrag je Anfrage und die passenden Lore-Einträge. Der Lauf endete mit **77/78** wegen `AbortReason @ openai.js:4565`. Diese Konsolenausgabe stammt aus dem ST-Statusabruf der Verbindung (`/api/backends/chat-completions/status`). Sie wurde als Fehler gezählt. Mit aktivem neuen Preset ergab die Wiederholung ohne Änderung an Produkt oder Prüfkriterien **78/78**. Alle sechs exportierten Erzählanfragen stimmten bei Stil, Description nach Namensersetzung und World Info mit dem Paket überein. Das Prüfwerkzeug rekonstruierte die sechs Loreblöcke auch in der richtigen Reihenfolge.
- Die sechs Anfragen sind die vom Runner exportierten regulären Erzählungen. Die zusätzlichen Modulproben zählen separat. Die ST-Karte der Probe verwendet die Vertragsdatei und einen kontrollierten Start in Alderwatch. Das JSON für die persönliche Installation wurde zusätzlich direkt mit den versendeten Inhalten verglichen. Das Verhalten eines echten Erzählmodells bleibt zur persönlichen Beurteilung offen.

### Replay-Prüfung

Die Referenz `2d6d393d` bleibt unverändert. Im Batch-Korpus stehen tatsächliche Ergebnisse und ihre Folgezustände im Vordergrund. Erst die fehlende Unterscheidung zwischen heutigen Kartenregeln und älteren, bereits zugesagten Ortszielen brachte Abweichungen. Die Korrektur liegt in der Behandlung der früheren Verträge. Alte Handels- und Reiseaufzeichnungen wurden nicht umgeschrieben.

Im Modern-Korpus unterscheiden sich die Anfragen an das Modell. Die [Fallliste mit exakten Prüfsummen](abnahme/replay.csv) dokumentiert für jeden geänderten Eintrag das betroffene Feld und die betroffenen Zwecke. Alle Unterschiede lagen ausschließlich im Feld `prompts`. Die Wiedergabe mit den aufgezeichneten Antworten ergab dieselben Ausgaben und Weltzustände. Die 258 Fälle umfassen 128 Extraktionen, 126 Planungen, 110 Erzählkontexte, zehn Planreparaturen und zwei erneute Extraktionsversuche. Mehrere Zwecke können denselben Fall betreffen. Nur der konkrete geprüfte Eintrag wird akzeptiert. Eine pauschale Ausnahme für Promptänderungen gibt es nicht.

Darin sind zwei **bekannte Archivfehler** (`vale-242#24` und `vale-242#34`) gesondert markiert. Geändert hat sich jeweils der Extraktor-Prompt. Der historische Fehler selbst ist geblieben. Auch die Hinweise des Prüfwerkzeugs auf unvollständig archivierte Pfade bleiben relevant. Gleichheit bei eingespielten Antworten sagt nichts darüber aus, ob ein echtes Modell die geänderten Hinweise zuverlässig umsetzt.

## Persönliche Spielprobe

Drei Situationen genügen als Einstieg. Die Beispiele verlangen keine festgelegte Reihenfolge.

1. **Nach dem Weg fragen.** In Ashbridge nach einem Jagdgrund in der Umgebung fragen. Erst den Hinweis prüfen, dann nach konkreten Warnzeichen fragen und die Karte erneut ansehen. Eine Quelle darf sich irren. Den Atlas öffnen und schließen darf weder bewegen noch Zeit verbrauchen.
2. **Umkehren.** Nach einer tatsächlichen Begegnung ausweichen oder einen Bau verlassen. Vor dem nächsten Reset zurückkehren. Auf identifizierbare Überlebende, vorhandene Spuren und die Kosten einer weiteren Etage achten. Die Kenntnis eines Eingangs verrät keine geheime Besetzung.
3. **Ausrüstung und Personen.** Im Atelier etwas anprobieren, verwerfen und anschließend einen anderen Wechsel bestätigen. Die nächste passende Szene sollte zum belegten Zustand passen. Bei einer Frage nach früheren Begleitern besonders auf historische Einordnung achten.

Für die anschließende Besprechung sind natürliches Erzählverhalten, Klarheit der Warnzeichen, die Dauer großer Kämpfe und das Verhältnis von Vorräten und Beute interessant. Eine neue Questgeneration, höhere PULSE-Gewichte, geänderte D–S-Progression und eine neue Kampfregie sind offen.


## Kontextgröße und Laufzeit

[Messprogramm](labor/abruf.mjs) · [Daten .295](labor/abruf-produkt.csv) · [frühere Reihe .293](labor/abruf.csv). Aus der archivierten Kampagne werden Kopien mit künstlichem Zugabstand und zusätzlichen Episoden gebildet. Je sechs Warmläufe und 30 Messungen des lokalen Kontextaufbaus mit derselben Frage nach Ossen. Node 24.22.1, parallele Prüfungen in der Umgebung. Enthalten sind weder Netzzeit noch Inferenz oder das vollständige Laden eines ST-Chats.

| Zusätzliche Episoden | Zeichen im Engine-Block | Median | 95. Perzentil |
|---|---:|---:|---:|
| Keine | 9.594 | 3,87 ms | 10,30 ms |
| 100 Alltag | 9.594 | 5,05 ms | 6,81 ms |
| 1.000 Alltag | 9.594 | 22,71 ms | 38,83 ms |
| 1.000 mit Ossen | 9.592 | 19,67 ms | 72,31 ms |
| 3.000 Alltag | 10.633 | 54,55 ms | 64,25 ms |

Sowohl der Status als auch die passende Kampferinnerung blieben in allen fünf Reihen auffindbar. Gegenüber der früheren Reihe enthält der Block hier jeweils 245 zusätzliche Zeichen. Bei 3.000 Alltagsepisoden wuchs der gespeicherte Erinnerungsanteil um 926.776 Byte. Die Suche wird teurer. Die früheren 34,17 ms Median bei 3.000 und die aktuellen 54,55 ms stammen aus getrennten Läufen. Für einen ursächlichen Versionsvergleich wäre gleiche Maschinenlast nötig. Es gibt keinen zusätzlichen Modellaufruf und keinen dauerhaft mitgesendeten Atlas.

## Paket und Nachprüfung

Das [Paket für SillyTavern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip) umfasst 597 Dateien der Erweiterung, drei Importe, die Anleitung und `SHA256SUMS.txt`. Alle 597 stimmen bytegenau mit dem geprüften Produkt überein. Alle Pfade des .294-Pakets blieben erhalten. Die Prüfliste umfasst alle 601 übrigen Dateien. [Paketbau](labor/paket.py) verwendet die Kartenhülle aus dem Feinschliff-Paket und prüft beim Erzeugen auch die Zuordnung der Importe.

SHA-256 des ZIP (103.318.463 Byte)

`8678403e0d706262aa26d37bc3751a4f1e782bb1b98b3f37655ce8c658bac0e2`

Die Programme in `labor` für Adressen, Räumungen, Kampf, Bühne, Katalog und Gedächtnis nehmen als erstes Argument das Verzeichnis `avereth-engine` eines Produkt-Checkouts. Für den 154.691 Byte großen Atlasindex aus diesem Verzeichnis `node tools/atlas/world.mjs /Pfad/zum/main-Checkout` ausführen. Die Ausgabe muss der eingecheckten Datei `src/v4/geography_data.js` entsprechen. Für die isolierte Kampagne gelten die [ST-Hinweise des Produktstands](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c7958ede8960a07794b1c5d13a6504baf937d4d3/avereth-engine/docs/ST_SMOKE_ISOLATED.md). Die Anfragen der Prüfsitzung bleiben lokal.
