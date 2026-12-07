# Suchziel, Herkunft und wirklicher Fundort

Die Messung verwendet die Spieler- und Erzählertexte sowie Planer- und Extraktorantworten aus B0-19015-r1 und B1-19018. Für jede Eingabe wird der archivierte Chat unmittelbar vor dem gewählten Spielerzug gefaltet. Dann laufen Spielerzug, benannte Antworten und Speicher-Rundlauf durch den normalen Runtime-Einstieg. Verglichen werden A1 auf `b304f65135f09e7747810c76310e4570aa976042` und der lokale integrierbare Suchstand auf `371307ea8d43151c095154ab2f7f18f63bdc2cef`. Die vollständige K-Integration erhält durch das Übernehmen der Commits eine eigene SHA. Diese Messung enthält weder neue Modellantworten noch neue natürliche Verläufe.

## Vier archivierte Eingaben

| Archiv / Eingabe | Wurf | Ergebnis nach Speichern |
| --- | ---: | --- |
| B0-19015-r1 / 57 | 41, Erfolg | Beide Stände haben das durch die Originalantwort belegte Reedsnake-Individuum `mon.creedsnake_den` als HUD-Ziel. Das Spielerzitat nennt nur „snake“. K gewinnt hier keine allein aus der Art abgeleitete Vorabreservierung. 1/3 und kein aktiver Kampf. |
| B0-19015-r1 / 59 | 15, Erfolg | Nach dem gewählten Schritt zu einer bekannten Stelle ist die ausdrücklich gesuchte dritte Reedsnake selbst noch außer Sicht. Die lokale offene Spur `thread.t54.1` ist in K dem Suchwurf zugeordnet. 2/3, leeres Angriffszielmenü und 25 Minuten auf beiden Ständen. |
| B1-19018 / 48 | 64, Fehlschlag | Die Originalantwort meldet keine vierte Leech. Beide Stände behalten 3/4, ohne Angriffsziel und ohne Kampf. K kann die gewählte Population mit dem vorhandenen Gebiet und Jagdvertrag verbinden. |
| B1-19018 / 53 | 57, Fehlschlag | Nach dem lokalen Schritt zum Becken bleibt die Suche erfolglos. Beide Stände behalten 3/4, ohne Angriffsziel und ohne Kampf. Im Original hängt der angekündigte Angriff von der Sichtung ab. |

Eine fünfte Wiedergabe ersetzt allein bei Eingabe 59 die Extraktordeltas durch die originalen Zeitdeltas. Andere Extraktorfelder, Planerantwort, Erzählung und Wurf bleiben gleich. K verknüpft den praktisch weiterverfolgbaren neuen Hinweis `thread.t59.1` mit der Suche. Beide Stände verbuchen 25 Minuten und belassen den Zähler bei 2/3. Das ist eine deterministische Ausfallvariante und kein zusätzlicher natürlicher Erfolg. Die JSONL-Dateien nennen die eindeutigen Spielereingaben, die Folgeeingabe, alle Suchwürfe, Referenzen, Uhr und echte angeforderte Rollen. Für Eingabe 59 musste genau ein B-spezifisches `search.outcome` im alten Präfix für beide Linien entfernt werden, damit die reguläre Engine es lesen kann. Die vier ausgewählten Eingaben und ihre tatsächlich archivierten Antworten bleiben erhalten. Alle fünf Wiedergaben pro Stand verbrauchten einen lokalen Planer- und Extraktoraufruf. Der gemeinsame Hostadapter verbraucht hierfür kein Modellbudget.

## Schutzproben und Reproduktion

Die Produktdateien `tests/v4/consolidated_search.test.js` und `tests/v4/r281_gr2_anchor.test.js` führen die Varianten über die Runtime. Die echte User26-Suche wurde mit Original-X, nur Zeit und fehlendem X gespielt. Der Kontakt ist nach Laden angreifbar. Sein Fund allein gibt keinen passiven PER-Fortschritt und schließt keinen Kampf oder Abschuss ab. `r287_user26_chain.test.js` enthält die vollständige unabhängige Kette mit drei Kämpfen, 3/3, Laden und Vertragsabgabe. 

Auf A1 scheiterten drei der ersten vier Gruppen. Die Kontrolle des lebenden, derzeit abwesenden Individuums bestand bereits. Auf `9a505884` fehlten die GO-Erzählerbedingung am Ziel und die eindeutige Bindung zweier lokaler Suchobjekte, dokumentiert in `rot-integration.log`. Die beiden Kontrollfälle für eine sachfremde Spur und einen gescheiterten Wurf bei geschlossener PULSE bestanden dort bereits. Bei festem Wurf wurden zusätzlich in der unabhängigen Gegenprobe am tatsächlichen A0-Fundort zwei Schatullen in vier Varianten unterschieden. Siehe die gesonderte Integrationsmessung. Auf `dfe07455` gelang die vollständig nominale Auswahl des nächsten bekannten Tieres noch nicht. `rot-ellipse.log` dokumentiert diesen Fehlschlag. `gruen-schluss.log` umfasst 94 bestandene Prüfungen in den neun unten genannten Dateien auf dem genannten lokalen Suchstand.

Für den Archivvergleich steht `ARCHIV` für den veröffentlichten Runordner `testrun_10b/openrouter-20261207-codex-ab-architektur`. `ENGINE` ist das Verzeichnis `avereth-engine` der zu prüfenden Version. Mit der jeweiligen Engine ausführen:

```sh
node replay.mjs "$ENGINE" "$ARCHIV"
```

Die gezielte Abnahme läuft aus dem Produktverzeichnis mit Bash:

```sh
node --test tests/v4/{r281_gr2_anchor,r281_contract_v2,r281_d1a_acceptance,consolidated_search,r287_hunt,r287_user26_chain,patch6,patch7,patch9c_completion}.test.js
```

Die Population stammt aus der belegten Weltzuordnung des aktiven Auftrags und ihrem Habitat. Bei einer frischen, noch unbestimmten Suche oder mehrdeutiger Zuordnung bleibt die Erzählung offen. Befindet sich ein bekanntes lebendes Mitglied an einem anderen Ort, wird es durch die Suche weder zurückgeholt noch verdoppelt. Eine tatsächlich erreichte Stelle mit einer verfolgten Spur kann einen weiteren verwendbaren Hinweis ergeben. Vorab bestimmbar ist ein einzelnes Tier hier nur bei klarer Suche nach dem Individuum, erfolgreichem bezahltem Wurf und unabhängiger lokaler Evidenz. Unmittelbar nach einer lokal belegten Tötung kann die gesamte Spielereingabe stattdessen den nächsten bereits bestimmten Gegenstand nennen, etwa „The next ditch serpent.“. Die Probe prüft daneben dieselbe Nominalphrase als herausgeschnittenes Zitat aus „I wait for the next ditch serpent to leave.“. Freie Synonyme, sprachübergreifende Artbezeichnungen und beliebige Aussagen über ein Tier liefern allein keine sichere Individualzuordnung. Ein unabhängiges offenes PULSE-Ereignis kann weiterhin anderes Geschehen am Ort tragen.

## Drei Befunde der integrierten Releaseprüfung

Die gezielte Gegenprüfung in `release-a1.log` und `release-rot.log` zeigt alle drei ursprünglichen Tests auf A1 grün und auf dem integrierten Stand `f706d24a658de493ae0b465321ad07443b2d5232` rot. Der Korrekturcommit `1e6ac95d4ce1627deefe19315a2071bcb35d6401` behebt eine fehlende Zustandsdeklaration und berichtigt zwei Testverträge.

- Die Engine führt tatsächlich einen kanonischen Suchverlauf. `search.quarry` verwies auf eine bislang undefinierte Zustandsart. Die Deklaration umfasst Suchwürfe und ihre Ergebnisse sowie die tatsächlich geänderte Zustandsregion. Das bestehende Ankunftsrecht gilt erst nach der bestätigten Ankunft, wenn eine eigene vorgemerkte Suche besteht. Freie Extraktordeltas können diesen Zustand nicht schreiben.
- PULSE A6 erwartete noch das uneingeschränkte frühere Feld für eine spätere GO-Etappe. Die Probe belegt nun den Zielort und die GO-Nummer, das Fehlen des unmittelbar geltenden Feldes und die unterschiedlichen Ergebnisse vor und nach bestätigter Ankunft. Die örtlich sofort vollzogene erfolgreiche Suche bleibt als eigener Fall erhalten. Der neue Gegenfall beginnt innerhalb derselben Population, ein ihrer Art angehörender Eber ist real vorhanden. Seine Feindseligkeit am Ausgangsort scheitert an der ruhigen Etappe.
- Der Verbrauchstest verlangte zwei Ölflaschen, obwohl Angebot und geplante Buchung nur eine enthielten, und prüfte anschließend den Verbrauch einer einzigen. Der unveränderte Handelscode lässt diese widersprüchliche Anfrage klären. Der korrigierte Test prüft dabei offenen Angebotsstatus, Geld und Inventar. Mit der anschließenden Bestellung einer Flasche und des Seils bezahlt der Spieler 23 Kupfer. Nur das Öl wird verbraucht.

`release-gruen.log` enthält fünf gezielte Prüfungen mit beiden Vertragsgegenproben. `release-umfeld.log` enthält außerdem alle 42 Prüfungen der vier Dateien `gen35_ownership`, `pulse_a`, `consolidated_search` und `r287_user26_chain`. Die Nenner überschneiden sich.
