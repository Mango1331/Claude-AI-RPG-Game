# Avereth .298 · Phase II-B · UI-orientierter Naturtest

**Für eine weitere persönliche Entwicklungsprobe geeignet.** Aufträge, Kampf, Aufstieg, Lernen und Reisen tragen eine zusammenhängende Geschichte bis zum dritten Spieltag. Die größte Lücke zeigt ein gewöhnlicher Einkauf. Der vom Gildenpersonal empfohlene Händler verkauft genau den erfragten Proviant, doch der Auftrag erkennt kein einziges Stück an. Die Gilde schickt den Spieler daraufhin an einen im Vertrag nicht vorgesehenen Ort. Das sollte vor einem gezielten Test der Beschaffung geklärt sein. Keine Installations-, Release- oder Referenzfreigabe.

[Originale und Wiedergabe](README.md) · [Befunde mit Ursachen](BEFUNDE.md) · [Kosten und Zeitreihen](KOSTEN.json) · [Testabdeckung und historische Batches](TESTABDECKUNG.md)

## Was tatsächlich gespielt wurde

Produkt 8ba56b4e, Teststand 6a32b6ca. Drei voneinander getrennte Spielstände, Codex als Spieler auf der sichtbaren SillyTavern-Bühne. Keine bezahlten Spielerzüge. Zuerst 12 bestätigte Eingaben mit Ivo, nach [Pilotprüfung](messung/PILOT.md) derselbe Charakter und derselbe Verlauf. Keine vorgegebenen Quests, Gratiswerte oder Neustarts nach einem ungünstigen Ergebnis.

| Figur und Start | Seed | Entscheidungen | Eingaben | Davon nach Erstellung UI / Text | Stand |
|---|---:|---:|---:|---:|---|
| Ivo · Mage · Alderwatch | 61307 | 370 | 116 | 81 / 33 | Stufe 9, Novice/F, 325 Gold, Lisbet, fünf volle Abschlüsse, zwei offen, einer aufgegeben |
| Mara · Warrior · Ashbridge | 61309 | 31 | 10 | 7 / 1 | Tod in der ersten Jagd, zwei regelgerechte Fluchtversuche |
| Linn · Rogue · Glassmere | 61313 | 77 | 20 | 12 / 6 | Jagd und Teilverkauf beendet, 67 Gold. Narrator-Timeout beim folgenden Gespräch |
| Gesamt | | 478 | 146 | 100 / 40 | Ein Langlauf, zwei kurze Verläufe |

Nur Ivo erreichte den Zielumfang. Selbst ohne Erstellung und das zustandswirksame Aktualisieren des Brettes I125 bleiben 113 Handlungen. Bloße Menüwechsel, Entwürfe, Abbrüche vor dem Senden und Stopps zählen nicht. I293 wurde nach einer technischen Unterbrechung einmal bestätigt. L78 blieb unbestätigt. Kein durch einen nachgewiesenen Produktabbruch beendeter Lauf. Die früh beendeten Figuren liefern keinen Klassenvergleich über 100 Züge. Auf Wunsch nach Abschluss endete Ivo nach dem Freiräumen des Wegs. Keine weiteren Versuche, den Restbetrag zu nutzen.

## Mechanik und Bedienung

Nach dem [Nutzertest-Raster](../openrouter-20261211-nutzertest/auswertung/RUBRIC.md) sind 140 Eingaben gewöhnliche Handlungen. Zwei Abweisungen entsprechen dem aktuellen Zustand, I195 an der Ebenengrenze und I348 ohne passende Waren. Von den übrigen 138 wurden **128 unmittelbar plausibel ausgeführt (92,8 %)**. Acht blieben unklar, zwei verfehlten die Absicht. Unklare zählen nicht als Erfolge. 99/100 über die UI, 29/38 über Text. Das ist keine Messung derselben Aufgaben auf zwei Wegen. Gespräche und improvisierte Situationen lagen überwiegend im Text. Die Quote bewertet einzelne Züge. Ein korrekt abgebuchter Kauf kann trotzdem für die Aufgabe wertlos sein.

| Bewertete Handlungen | Sofort | Unklar | Spielqualität 1–5 |
|---|---:|---:|---:|
| [Ivo](auswertung/ivo.eval.json) | 106/112 | 5 | 4,24 |
| [Mara](auswertung/mara.eval.json) | 8/8 | 0 | 4,00 |
| [Linn](auswertung/linn.eval.json) | 14/18 | 3 | 4,00 |

- Kein belegter ungewählter Abzug von Spielergold, keine Doppelprämie und keine falsche mechanische Ablehnung nach den gebuchten Voraussetzungen. Eine erfolgreiche Ausführung einer Probe schließt auch einen korrekt ausgewerteten Fehlwurf ein. Der Verlust bei Mara ist real.
- Die reine Quote für bestätigte Eingaben ist identisch. Technische Abbrüche außerhalb dieses Nenners stehen separat im Archiv. Zehn Wiederherstellungsgelegenheiten, keine sicher behoben mit der nächsten Nachricht. Sieben Vorhaben wechselten, zwei wurden fallengelassen, bei L77 fehlt der bestätigte Folgezug. Kein auswertbarer Wiederholungsversuch derselben gestörten Handlung. Die regulären Feldwürfe sind keine technischen Wiederherstellungsversuche.
- Ab Ivos Eingabe 41 noch 69/74 unmittelbar erfolgreich. Die stärksten Brüche treten erst mit wiederkehrenden Rollen und der langen Beschaffung auf. Insgesamt 47 von 48 markierten erneuten NPC-Kontakten mit derselben ID. Auswahl der belegbaren Kontakte, keine vollständige Erkennung aller Personen in der Prosa. Der Fall am Wehr zeigt, warum selbst eine hohe Wiederverwendungsrate wenig über die erzählte Identität aussagt.
- [Mechaniktest vom 10.12.](../../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) 81,3 % sofort in den Langkampagnen, [Nutzertest vom 11.12.](../openrouter-20261211-nutzertest/auswertung/KENNZAHLEN_NUTZERTEST.md) 372/408 bzw. 91,2 % in N3–6. Andere Produkte, Spieler, Abbruchlängen und Aufgabenverteilungen. Keine belastbare Aussage über eine prozentuale Verbesserung. [Profilmessung](auswertung/fidelity.json) mit dem früheren Skript, Erstellung vorher entfernt. Für den Bedieneingang zählt runner_hud. Alte Planner-Metadaten fehlen in der Projektion.

## Wie sich das Spiel anfühlt

**Mara.** Das erste Brett lässt ihr die Wahl zwischen einer lohnenden Ruine und überschaubar wirkender Arbeit. Sie vertagt die Räumung Stufe 5 und nimmt statt Schleim, Thorn Runners oder Iron Adder die zwei Kornkobolde für 45 Gold. M17 erreicht sie über das Auftragsbuch die Long Musters, M21 findet sie drei Gegner. Das ist eine überzeugende Verbindung von Karte und Suche. „Charge“ auf A ist eindeutig. Dann treffen die schnelleren Gegner über zwei Runden sechsmal vor der nächsten eigenen Entscheidung. Von 85 bleiben 34 HP, nach den Würfen 51 und 82 gegen jeweils 20 erst 12 und dann 0. Die Aufregung kippt in Hilflosigkeit. Ein guter Todesfall für Tests, ein harter Einstieg für Spieler.

**Linn.** Sie achtet auf den Preis und will für eine eigene Werkstatt sparen. Das Messer für angeblich acht Gold misslingt als Einstieg in den Handel. Die Krähe erscheint attraktiver als Grotte, Glasfuchs und Eiswidder. Die Kobolde kommen nur zu zweit infrage. L38 schleicht sie näher, als die Kampfwahl noch keine passende Reichweite bietet. L43 trifft Long Lunge A, der zweite Vogel bleibt ahnungslos. L59–61 sind besonders gelungen. Erst ein Gebot, dann der Verkauf von zwei Federn und einer Klaue für sieben Gold. Eine Feder bleibt. Die spätere erneute Verhandlung derselben Ware stört. Handschuhflicken, Partnersuche und Training wirken persönlich. Die angeblich bezahlte Mahlzeit L77 kostet im Zustand nichts. Der technische Abbruch L78 verhindert die weitere Begegnung.

**Ivo.** Der Schleim statt des frühen Warden bezahlt die ersten Fortschritte. Serra vermittelt Volker und eine Schule, der Atlas macht daraus erreichbare Orte. Als die Kupferforderung nicht zu seinem Geld passt, kauft Ivo nach der Kornjagd ein Lehrbuch. „Benutzen“ liest nur. Das Studium über Entwicklung, 57/100 Lernpunkte über Nacht und der erste Einsatz von Primer’s Glyph Veil im Kampf I209 bilden eine der besten längeren Folgen. Der Hecht reagiert auf einen improvisierten Köder. Im Dungeon brauchen vierte Galerie, falscher Wächter und Siegel mehrere Rückwege. Das umschlichene Paar ist bei der Rückkehr noch da. Mit Lisbet werden die Flasche und der Warden zu persönlichen Zielen. Ein einziger Zauber beendet dann den langen Anlauf. Je 225 Kampf-XP, je 300 Auftrags-XP, 73 und 72 Gold. Die Aufteilung ist nachvollziehbar. Die erzählte Armbrust passt nicht zum Stab der Magierin.

**Weltgedächtnis.** Sieben offene PULSE-Impulse bei Ivo, unter anderem Corbin nach der Nacht, Glockentöne in der Galerie, die Fähre am Feuer und der Bote beim Händler. I271 verbindet das vertraute Gasthaus mit dem schon gesehenen Schlammgeist. Statt die 200 Gold zu verdienen, folgt Ivo einer Geste, rettet den Mann am Wehr, gibt die Jagd I293 auf und lehnt privates Fährgeld ab. I354 bringt er den Schein zurück. Für den früheren Fährarbeiter ist das der stärkste Moment. Die Rollenverwechslung schmälert ihn. Der Sprung von der Rettung zum Arbeitsalltag ist überzeugender als die wiederholten Jagden. Ein persönlicher Test sollte gerade diese Übergänge und die langen Kampfpausen beurteilen. Die Bedienprotokolle erlauben kein eigenes Urteil über Bildqualität, Animationen oder Ton.

## Was von den neuen Familien sichtbar wurde

Auf [Maras](auswertung/mara.board.json), [Linns](auswertung/linn.board.json) und [Ivos](auswertung/ivo.board.json) ersten Brettern standen je fünf Angebote, vor allem Jagden sowie Räumung oder Wächter. I125 aktualisiert das Brett, I127 erscheinen zwei Schlangen und ein Schlammgeist. Für den Hecht war Ivo jetzt ausgeruht. Später gingen die Katakomben und die konkrete Notlage an der Fähre vor. Der Baumgeist und die zwei Schlangen blieben ohne ähnlich persönlichen Anlass. Ein sichtbarer Listenname ist keine gelesene Detailkarte.

Am dritten Morgen erscheinen bei Ivo drei neue Familien zugleich. Alle drei wurden gewählt. Die Reihenfolge folgt zunächst der Dringlichkeit und seinem früheren Lampendienst, dann dem Interesse an der Karawane. Als die Versorgung stockt, hilft er den Fuhrleuten.

| Familie | Beobachtung | Ergebnis |
|---|---|---|
| Signal unterbrechen · I306–314 | 18 Stunden ab 06:15. Ende Tag 4 um 00:15. Eine Stunde Weg, lokale Schaltfläche, zehn Minuten Arbeit, eine Stunde zurück. | 38 bei 87,5 %. Abgabe um 08:25, +135 Gold und +600 XP. Lisbet reist mit, kein Beleg gemeinsamer Arbeit wie beim Warden. |
| Beschaffung · I320–348 | Drei Rationen, 45 Gold, kein sichtbares Zeitlimit. Erst auf Nachfrage Händler im Atlas. Zweimal 15 Minuten Reise. | Bezahlt, Bestand drei, anerkannt null. Falscher Hinweis auf Südkai. Offen. |
| Wegöffnung · I358–369 | Eine Stunde zur Furt. Kein sichtbares Zeitlimit. Zwei Aufträge parallel, zuerst ist der andere ausgewählt. | 100 und 82 scheitern, 26 gelingt. Drei Mal zehn Minuten. Abgabebereit, 55 Gold noch nicht verbucht. |

Die beiden örtlichen Aktionen waren klar. Für den Einkauf fehlt die wichtigste Rückmeldung vor dem Geldausgeben. **Q09 bleibt offen.** Drei neue Familien auf einem späten F-Brett liefern keine Häufigkeitsschätzung. Kein natürlicher Aufstieg nach E. Fünf volle Aufträge erreicht, Stärke E noch nicht. Keine Anpassung der Balance auf Grundlage eines einzigen langen Verlaufs.

## Kosten, Wartezeiten und Grenzen

**0,158342500 USD gemessener Schlüsselverbrauch bei maximal 5 USD.** 255 einzeln belegte Antworten für 0,157650488 USD, davon 106 Narrator, 106 Extractor, 41 Planner, eine Gruppenentscheidung und ein Forge. Dazu ein Versand ohne Antwortbeleg. Der Rest von 0,000692012 USD passt zeitlich zu L78, ohne Generations-ID bleibt die Zuordnung indirekt. Mit der gesamten vorsorglichen Reservierung statt der Differenz 0,357650488 USD. 3.362.304 Eingabe- und 97.953 Ausgabetokens der bestätigten Antworten, darin 1.589.632 Cache- und 34.398 Reasoning-Tokens. Keine doppelte Berechnung von Pilot oder Wiederaufbau. Kein Fallback.

| Lauf | Belegte USD | Versandversuche | Aufgezeichnete Zeit inkl. Spieler | Median Eingabe mit Vorbereitung ohne Spieler |
|---|---:|---:|---:|---:|
| Ivo | 0,130976538 | 209 | 105,5 min | 37,0 s |
| Mara | 0,007229460 | 13 | 5,8 min | 19,8 s |
| Linn | 0,019444490 | 34 | 15,5 min | 27,2 s |

Linn enthält finanziell den letzten Planner für 0,000601264 USD, zeitlich nur bestätigte Schritte. Die Summen enthalten keine zusätzlichen Replayzeiten. Ein Modellaufruf dauert im Median 4,13 s, p95 16,88 s. Ivos Narrator-Prompt wächst von 12.591 auf 14.916 Tokens im Blockmedian, Extractor von 11.506 auf 12.970. Parallel wächst der Median eines reinen Navigationsschritts von 2,28 auf 12,06 s. Ivos abschließender Sendeschritt mit Modell dauert im Median 29,9 s, lokal 10,55 s. Das sind Runnerzeiten einschließlich Stabilitätswartezeit, Save-Lesen, Projektion und Zustandsvergleich. Der persönliche Spielclient kann deutlich schneller sein. Die langen Wartezeiten unterbrechen den Spielfluss im Versuch spürbar. Vor einer Produktoptimierung die Zeit von Klick bis sichtbarer Antwort separat messen.

## Entscheidung für die nächste Runde

UI-orientiert weitertesten. Für neue Referenzen zuerst den Pilot als kurze positive Folge und Mara für den Tod einzeln begutachten. Aus Ivo Lernen, Gruppenteilung und Signal isolieren. Linn bleibt ein Präfix. Zuerst Beschaffung, Konsistenz des Handels und Personenidentität prüfen, die Zeitabhängigkeit vor automatischen Gruppen-Replays klären. Identische doppelte Testaufrufe können entfallen. Kein kompletter historischer Batch ist zur Abschaltung freigegeben. Die [Entscheidung je Arm](TESTABDECKUNG.md) trennt spätere Kandidaten von weiterhin nötigen Grenzfällen.
