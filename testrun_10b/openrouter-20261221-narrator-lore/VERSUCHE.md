# Von W3 zu vier Erzählvarianten

**Arbeitsfrage** – Kann eine Wanderung allein eine Entscheidung wert sein? Dazu muss die Welt zunächst etwas tun, der Spieler es an Ort und Stelle wahrnehmen und die Engine die **Folge** seiner Reaktion übernehmen. Jede Stufe kann unabhängig von den anderen scheitern.

## Ausgangslage

Die [bisherige Forschung](../openrouter-20261221-open-world-gameplay/ABSCHLUSSBERICHT.md) belegt, dass Jagd, Gruppen und vorbereitete Ziele spielbar sind. Das kann dieselbe Partie gut aussehen lassen, in der freie Wege kaum etwas anbieten. [Abschnitt 6 des Gegenreviews](../openrouter-20261221-open-world-gameplay/GPT_GEGENREVIEW.md) trifft diese Unterscheidung. Drei Befunde schränken die Erklärung ein.

1. **Die alte Vorsicht hatte einen guten Grund.** In den historischen Texten ging es unter anderem darum, dass Figuren Alarics unausgesprochenes Ziel kannten. Für die Behauptung, die heutige Regie sei vollständig aus Beschwerden über Ourdream entstanden, fehlt die Belegkette. Das Weltbild ist bereits fantastische Wildnis mit einer von der Monsterjagd abhängigen Wirtschaft. Problematisch wird die Kombination aus einer weit verstandenen Gleichgültigkeit der Welt, häufigen Verboten und wenig Anleitung, woran der Spieler beim bloßen Gehen teilnehmen kann. [Historische Quellen, Nutzerwünsche und Kanongrenzen](HERKUNFT.md)
2. **Die versendete Reihenfolge zählt.** In den verglichenen frühen Anfragen blieb die Karte einschließlich des langen Vertrags selbst unter W3 gleich. Ein Eintrag im Lorebuch belegt noch keine Aktivierung. Die Engine schreibt am Ende des tatsächlichen Kontextes bereits Ort, Populationen, Absicht, Ergebnis, Bewegung und gegebenenfalls einen engen Ereignisrahmen vor. Eine lebhaftere Rollenbeschreibung verändert keinen gebundenen Zwischenfall. [Rekonstruktion der bisherigen Journale](VERSAND-W3.md)
3. **Die Sperre für neue Angreifer ist real und enger als eine allgemeine Passivität.** Die 155 von 207 alten Anfragen sind Vorkommen einer Anweisung. In 42 getrennten [Gegenproben](GRENZEN.md) mit W3 waren neue Figuren, Folgeszenen, Kämpfe bereits etablierter Angreifer und selbst ein aus einer Meldung hervorgehender Dungeon grundsätzlich möglich. Der Test absichtlich falscher Angriffszuordnungen zeigte auch ein Risiko bei Kämpfen zwischen Dritten. Diese künstlichen Offlinefälle sind keine Beobachtungen aus natürlichen Spielen.

## Was die Engine übernimmt

| Gebiet | Wo die Autorität liegt | Verbleibende Aufgabe der Erzählung |
|---|---|---|
| Reise, Suche und Zeit | Atlas, autorisierte Wegabschnitte, Ankunft, PULSE und Search Checks | An der wirklichen Stelle weiterschreiben. Vorbeigehen, Halt und Ortswechsel unterscheiden. Eine benannte Aussicht schafft noch keinen besuchbaren Zielpunkt. |
| Gegner und Fortschritt | Populationen, Weltübernahme, Identitäten, Encounter, Angriffsreihenfolge, Werte, Kosten, Erfahrung und Beute | Zeigen, wo wer steht, wie viele erreichbar sind, was bemerkt wurde, wessen Angriff wem gilt. Glaubwürdige Gefahr ohne erfundene Treffer. |
| Eigentum und Belohnung | Autorisierte Übergaben, Preis und Buchung, Inventar und Vertragssystem | Eine Offerte offenlassen. Bereits bezahlte Ware verwenden. Ein angekündigtes Geschenk noch keinem Empfänger zuschreiben. Der Spieler erlebt einen Textfehler auch bei korrektem Geldstand. |
| Person und Wissen | Spielerabsicht, verbindliche Auflösung, Identität, Beziehungen und gespeicherte Fakten | Keine erfundene Antwort, Motivation, Erinnerung oder Zustimmung. Kein Wissen aus privaten Spielerabsichten. Der Extraktor kann eine erzählte Antwort nicht ungeschehen machen. |
| Lebendige Welt | Verfügbares Gebiet, gebundene Bewohner, gelegentliche PULSE-Vorgaben und persistierte Änderungen | Motive, lokale Konflikte, Alltag und Magie aus der Region entwickeln. Den Anlass ohne formale Quest spielbar machen. Ruhige Abschnitte und das Weggehen des Spielers zulassen. |

## Stände auf dem Arbeitsbranch

Alle Änderungen liegen hinter [W3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe) auf `experiment/avereth-open-world-gameplay`. Jede Revision hat eine eigene Vertragskennung in Karte, Versionsprüfung und Vertragstest. Die gemeinsame Paketversion .334 allein identifiziert keine Variante. Jeder Commit ist zugleich der genaue Änderungsnachweis.

### [A · Leben vor dem Reisenden](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/21866c0afcda9f4a11cee68450b3deb8b760a419)

Ein enger Versuch mit dem alten Stil und fast dem ganzen bisherigen Vertrag. Die Abschnitte zur Gleichgültigkeit und lebendigen Welt weichen einer Frage an den Erzähler. Was hätten diese Bewohner heute getan, wäre Alaric zu Hause geblieben? Ein Ort kann für ein Tier Deckung und für einen Menschen die einzige Einnahmequelle sein. Eine ungefährliche Begegnung kann die Auswirkungen der Wildnis in die Stadt tragen. Das Profil trennt den Spieler ausdrücklich vom durch ST eingesetzten Namen Alaric. Die Lore-Einträge 0 und 42 bis 46 ergänzen Möglichkeiten für die jeweiligen Länder. Sie etablieren kein Ereignis im Kanon. Risiko sind die Länge und die Wiederverwendung konkreter Beispiele.

### [B · Der Zeuge](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5a79ee8838d60de9243d09d6ebb3e250fbcc8f94)

Eigenständiger Gegenentwurf. Die Charakterkarte des Narrators wird in wenige Abschnitte für Blickpunkt, Spieler, lebendiges Land, Personen und den Vorrang des Zustands umgeschrieben. Der Erzähler wahrt die etablierte Herkunft und Ausstattung. Er darf Alarics private Vergangenheit nicht offenlegen. Eine knappe Stilvorgabe arbeitet mit konkreten Verben, Geräuschen, Geräten und eigenständigen Stimmen. Der Spieler soll eine Entscheidung aus dem Geschehen heraus erkennen können. W3-Lore plus Feldnotizen in Eintrag 1 ersetzt As Beispielsammlung. Wie verändern Arten, Handwerk und die frühere Nutzung des Geländes die Handlungsmöglichkeiten? Keine Änderung der Ankunftshilfe von W3. Risiko sind verlorene Sonderregeln, darunter die ausdrückliche Frühwarnung vor überlegenen Gegnern.

### [C · Eine Gesellschaft von Fremden](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1594ba2bb0a8a98677726475929d08331d2badc5)

Der Akteur mit dem größten eigenen Interesse bewegt die Szene weiter. Aus einer konkreten Erscheinung sollen weitere **Konsequenzen** entstehen, bis der Spieler sie verlässt. Unbeantwortete Fragen, bezahlte Dinge und gegnerische Absicht werden ausdrücklich getrennt. Die Ausgabezeile in `src/context.js` stellt Angriffe unter die Grenzen der aktuellen Handlung und des World Envelope.

Im vorhandenen optionalen Hinweisplatz liest `wildBrief` in `src/v4/local_context.js` die Begegnungsmöglichkeiten aus `rangePreview`. Nur ein tatsächlich passender einzelner Reiseabschnitt bei geschlossenem gewürfeltem PULSE kommt infrage. Gebundene Gefahren, Umwege mit eigenen Bedingungen, offene Ausgänge, laufender Kampf, Dungeons und gesuchte Aktivitäten haben Vorrang. Ein schon beanspruchter Hinweisplatz bleibt belegt. Bei Rückkehr soll Bekanntes weiterleben, am Siedlungsrand darf es ruhig sein. Sonst kann ein örtlich passendes Zeichen für Lager oder altes Mauerwerk auftauchen, ein Geräusch auf Reisende hindeuten oder eine tatsächliche Gruppe im Gelände beschäftigt sein. Die Anweisung gilt erst am Ziel. Der Blick in die vorhandenen Daten schreibt keine Entdeckung in den Spielstand, erzeugt keinen weiteren Zufallswurf und nennt weder Lagerleiter noch geheime Besatzungen. Ein erzähltes Zeichen öffnet auch noch keinen Eingang. Direkte Suche behält den eigenen Weg.

### [D · Eine Gruppe in Reichweite](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8160e384630e703605bc9c7cef3ccafe6379b418)

Abschlussversuch mit der kompakten Stimme, Cs situativer Auswahl und den regionalen Möglichkeiten aus A, Einträge 42 bis 46. Ein konkretes Verhalten tritt an die Stelle eines obligatorischen Waffengeräuschs. Geländezeichen müssen zum vorhandenen Fund passen. Die Regie unterscheidet Neuankömmlinge und bereits anwesende Gegner. Letztere dürfen eine glaubwürdige Öffnung nutzen oder sich lösen. Beobachter sollen von den Beteiligten klar getrennt bleiben. Wer zurückbleibt und was nur angeboten wurde, soll aus dem Text hervorgehen.

Der entscheidende Anlass für die Gruppenregie war Moss M6. Fünf friedliche Keiler und zwei Nattern lagen als getrennte, korrekt extrahierte Gruppen vor. Auf der Bühne konnte man nur die Nattern anwählen. [W3 world.js, Zeilen 1336–1348](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/world.js#L1336-L1348) bewahrt unter den dort genannten Bedingungen Gruppen über vier als Hintergrundfakt. D bittet um eine klare Zahl innerhalb der lokalen Spanne, bei großen friedlichen Herden um eine unterscheidbare Nahgruppe. Große Rudel und entfernte Tiere bleiben möglich. Der Filter ist unverändert. D ist damit eine überprüfbare Regiehypothese, keine Garantie für eine klickbare Gruppe.

## Bewusst offen gelassen

Ich habe die Gleichgültigkeitsregel umgeschrieben und eine andere Aufgabenverteilung im vorhandenen Kontext versucht. Es gibt keine zusätzliche Begegnungsmechanik, keine neue Angriffsbefugnis, keine Erkennung einzelner Sätze und keinen zweiten Atlas. Ein Wegfall des Schutzes hätte den Vergleich mit W3 erschwert und den in den Gegenproben sichtbaren Fehler der Zielzuordnung gefährlicher gemacht. Alaric, seine Herkunft und die kanonischen Grenzen bleiben bestehen. Die frühere Frage nach **echten** unaufgeforderten Angriffen ist damit weiterhin empirisch zu beantworten. Ein passender Satz im Vertrag genügt nicht.

Die [statische Gegenprobe zu D](GEGENPROBE.md) benennt insbesondere verlorene Hinweise zur Wahrnehmung, den zu weit gefassten Belohnungssatz im Lorebuch und den Unterschied zwischen Rückkehr und einem intern bereits als besucht markierten Ort. Die [älteren W3-Befunde](../openrouter-20261221-open-world-gameplay/BEFUNDE.md) bleiben separat offen.

## Der tatsächlich gesendete Kontext

Erste Narrator-Anfrage der jeweiligen Paarreihe. Längen in Unicode-Zeichen, Tokenzahlen aus der Antwort des Providers. Das sind keine Schätzungen nach Dateigröße.

| Stand | Stil | Lore am Berg | Karte | Engine am Berg | Eingabetokens Berg / Umland | Median Eingabetokens im Pilot | Median Modellzeit Erzählung |
|---|---:|---:|---:|---:|---:|---:|---:|
| [W3](auswertung/versand/W3/bloecke.tsv) | 2.235 | 3.946 | 39.279 | 6.232 | 11.210 / 11.018 | 12.673,5 | 8,97 s |
| [A](auswertung/versand/A/bloecke.tsv) | 2.235 | 4.571 | 38.846 | 6.232 | 11.220 / 11.021 | 12.274 | 8,29 s |
| [B](auswertung/versand/B/bloecke.tsv) | 679 | 4.416 | 6.943 | 6.232 | 4.129 / 3.937 | 4.956 | 5,95 s |
| [C](auswertung/versand/C/bloecke.tsv) | 679 | 4.416 | 7.565 | 6.183 | 4.272 / 4.091 | 5.239 | 6,33 s |
| [D · später](auswertung/versand/D/bloecke.tsv) | 679 | 4.682 | 8.245 | 6.185 | 4.458 / 4.268 | 5.454 | 7,87 s |

Beim Bergstart folgen auf Stil, Lore und Karte die Chatöffnung (18 Zeichen), die Initialisierung als Assistant (170), der UI-Satz (25), der Engineblock und die letzte Ausgabeanweisung (599). Der Berg-Engineblock ist bei W3, A und B identisch (`3aec9f966534`). Die erste W3-Karte stimmt auch mit dem historischen Vergleich in §6 überein (`56e524753b17`). ST aktiviert am Berg unter anderem die Duskreach-Lore 44. Die allgemeinen Einträge 0 und 1 sind dort ebenfalls im tatsächlichen Systemblock. Die unveränderte Schlussanweisung bleibt auch nach der Kürzung wirksam. In [D](auswertung/versand/D/bloecke.tsv) liegen für die beiden **anderen** ersten Wege 8.245 Zeichen Karte, 679 Stil und 4.466 bzw. 4.270 Eingabetokens vor. Die Zeile D enthält nur den späteren Paarvergleich Heath und Grove. Die Zahlen zu Cliff und Sedge gehören zu den freien Verläufen.

Die erste B-Anfrage spart am Berg 7.081 Eingabetokens gegenüber W3. Der kleine Umbau A spart dort keine. Die niedrigeren Mediane von B und C gelten für die Erzählrolle der kurzen Partien. Erzählumfang, Vorgeschichte, Netzlast und Anbieterzeiten schwanken. Vor allem können der unveränderte Planer und die Übernahmerolle die Wartezeit eines Spielzugs dominieren. Bei einer UI-Aktion kann auch eine dieser Rollen ganz entfallen. [Alle Aufrufe](auswertung/versand/anfragen.tsv) und [Teiluntersuchung zu Übernahmeabbrüchen](EXTRACTION.md)

Eine positive Regie wirkt außerdem nur dort, wo sie tatsächlich gesendet wird. In den acht Piloten gab es 108 Narrator-Anfragen, 97 davon mit der Zeile für neue Angreifer und **vier** mit WILD COUNTRY. Letztere sind die vier Bergankünfte. Am Ortsrand wurde dieses Feld nie versendet. Der dort sichtbare Unterschied zwischen A, B und C kann somit nicht aus der C-Änderung an diesem Hinweis folgen. Die vollständigen [ausgelieferten Wildnishinweise](auswertung/hinweise.tsv) erlauben die Trennung von Ankunft und Suchhandlung.
