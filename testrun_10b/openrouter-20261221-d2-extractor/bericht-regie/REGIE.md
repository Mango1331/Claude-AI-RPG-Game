# D2 · Was beim Wandern schon im Gange ist

**Experimenteller Einzelstand** `e465ebdd1ed0fdc69f01e1cf11919a23870b3d3c` auf D `8160e384`. Vertragskennung `exploration-D2`, Engine .334. Dieser Stand umfasst Vertrag, drei redaktionelle Lore-Einträge, Kontext und Tests. Die Konfliktmechanik, Zielwahl und neue Extraktion werden separat geprüft. Keine Modellaufrufe, ST-Prüfung oder Release-Abnahme in dieser Teilprobe.

## Regie

Der Erzähler beginnt näher an B. Schon unterwegs kann Alaric mitten in eine laufende Jagd oder fremde Expedition geraten. Was er weiterverfolgt, soll andere Interessen an derselben Sache sichtbar machen. In gefährlichem Gebiet haben reale Kampfgelegenheiten Vorrang. Niemand braucht vorher einen Auftrag oder eine explizite Bitte um Begegnungen. Es gibt keine Quote. Der Vertrag blieb mit 8.041 Zeichen gegenüber 8.245 bei D kompakt, jeweils ohne Abschlusszeilenumbruch.

Die Regie fordert vor einer riskanten Entscheidung erkennbare Stärke, Abstand, Deckung, mögliche Umgehung, Aufmerksamkeit und eine unterscheidbare Gruppe. In einer laufenden Auseinandersetzung sollen die Kontrahenten und die Richtung ihrer Aufmerksamkeit erkennbar sein. Ein Angriff benennt Handelnden, Handlung und Ziel gemeinsam. Schon anwesende Gegner können eine Gelegenheit nutzen. Für Neuankömmlinge gilt die konkrete Erlaubnis der Engine, etwa über `LOCAL INITIATIVE`. PULSE kann ein zusätzliches Ereignis einbringen. Den Kampf, die Initiative und die Wirkung löst die Engine auf. Dieser Einzelstand vergibt selbst kein neues Angriffsrecht.

Bei einer ruhigen Reise gilt die tatsächliche Etappe bis zur Ankunft oder zum Tagesende. Am Ziel stehen lokale Gefahr, feste Rang- und Gruppenbereiche und Eigenheiten der regionalen Tiere als private Regieinformationen zur Verfügung. Die früheren pauschalen Biombeispiele weichen den örtlichen Daten. Ein möglicher Lager- oder Ruinenhinweis verwendet das Zeichen der Gebietserkundung. Die Besatzung und der eigentliche Zugang bleiben der Erkundung vorbehalten. Beim ausgespähten Lager dient die Stufenspanne der Besatzung als Größenordnung für die Warnung. Nach erfolgreicher Kartierung ersetzt der bekannte Zielname den Fundhinweis. Die Annäherung bleibt eine eigene Entscheidung.

Die letzten tatsächlich verlassenen Schauplätze in `scene.history` tragen den Rückkehrhinweis. Die Chronik umfasst bis zu 16 Einträge. Besuchsstatus einer Oberregion und eine bloße Kreaturenadresse reichen nicht. Die Belegung durch überlebende Jagdtiere folgt der bestehenden Ankunftsfunktion. Es gibt keine pauschale Sperre für Erstbegegnungen bei Rückkehr und keine frei erfundene Neubesetzung einer geräumten Stelle. Reguläre Dungeonzyklen bleiben wirksam. Die Lore unterscheidet Angebote, erbrachte Leistungen und gebuchte Belohnungen. Eigenständige garantierte Gewinne und das Überspringen von Prüfungen bleiben ausgeschlossen.

## Was die Proben zeigen

- [143 von 143 gezielten Tests](tests-regie.log) auf dem genannten Commit unter Node 24.22.1, kein Skip. [Dateiauswahl](tests-regie.sh) einschließlich Vertrag, Kontext, Ankunft, Gruppen, Jagd, Lager, Dungeonzyklen, Wahrnehmung, PULSE und History. Ein früher Entwicklungsdurchlauf traf zwei veraltete Textannahmen in `wild_brief.test.js`. Die Tests prüfen jetzt das Geländemerkmal im Atlastext, das konkrete W3-Zeichen sowie den Unterschied zwischen Gebietsmarkierung und Rückkehr. [Vorprüfung](vorpruefung.log) vor dem Commit ebenfalls 143 von 143.
- [33 archivierte freie Wege](probe-regie.json) aus dem vorigen Narratorvergleich, Auswahl `absicht=Weg` aus `auswertung/wege.tsv`. Die alten tatsächlich gesendeten Anfragen über W3 und A–D enthielten achtmal `WILD COUNTRY`. Auf denselben gefalteten Spielerzuständen erschien mit D2 im lokal erzeugten Standardkontext 17-mal die optionale Zeile. Die neun zusätzlichen Fälle waren fünf sichere Umlandankünfte, drei örtliche Schritte innerhalb von Mossback Rise und eine kurze Reise nach Ashbridge March. Alle 33 Kontexte enthielten Populationen, 20 eine örtliche Atlasgefahr. Kein zusätzlicher Hinweis neben einem offenen PULSE oder der gehaltenen Bedrohung. Alle 33 Zustände bestanden die Validierung und blieben beim Kontextbau unverändert.
- [392 synthetische Wildnisziele](probe-felder.json) mit derselben angenommenen, ruhigen Ankunft, anschließend Projektion der Feldoptionen am Ziel. In allen 42 Lagergebieten (je 14 Banditen, Goblins, Orcs) und 67 Ruinengebieten (47 F, 20 E) stimmte das Zeichen mit der angebotenen Aktion überein. Kein verborgener Lager- oder Anführername stand in der Ankunftszeile. Alle 225 Gebiete der Gefahrenstufen 3 oder 4 erhielten die erhöhte Warnung, keines der übrigen 167. Die größte Zeile lag nach der lokalen Schätzung bei 79 Tokens, das Hinweisbudget bei 140.

**Reichweite.** Die archivierten Ereignisse wurden bis einschließlich der Eingabe gefaltet. Keine neue Planung oder Gefahrenfreigabe, kein vollständiger Hostversand, kein Nachspielen der Modellantwort. Alte Receipts und neu berechneter Standardkontext sind unterschiedliche Messpunkte. Bei belegtem oder abgeschaltetem Hinweisplatz, gebundenen Funden und laufender Gefahr entfällt die optionale Regie. Erneute Erwähnung eines zuvor eingesammelten Zeichens vor der Kartierung bleibt eine Frage der Erzählkontinuität. Die D2-Proben belegen weder ein häufigeres Eingreifen von Gegnern noch eine abgeschlossene Progression oder die sichere Übernahme eines organisch erfundenen Dungeons.

## Wiederholung

Vom Verzeichnis `avereth-engine` des Einzelstands aus. `REGIE` bezeichnet diesen Berichtsordner, `ALT` den vorherigen Berichtsordner `openrouter-20261221-narrator-lore`.

```bash
bash "$REGIE/tests-regie.sh"
node "$REGIE/probe-regie.mjs" . "$ALT"
node "$REGIE/probe-felder.mjs" .
```
