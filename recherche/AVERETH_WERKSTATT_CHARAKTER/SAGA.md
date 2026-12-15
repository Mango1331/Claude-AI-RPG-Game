# Heldenatelier · Ausrüstung und Chronik

**[Gesamtprototyp öffnen oder herunterladen](Heldenatelier.html)** · [Erste Designstudie und drei Entwürfe](README.md) · [Daten der ersten Studie](BESTAND.md)

15. Dezember 2026 · Gezielte Anpassung nach persönlicher Sichtung. Der bisherige Vergleichsprüfstand [Avereth.html](Avereth.html) bleibt als eigener Forschungsstand erhalten. **Heldenatelier.html** enthält die neue, in sich geschlossene Fassung. Auf GitHub die Datei über *Download raw file* speichern und im Browser öffnen. Die Auswahl oben rechts wechselt den Beispielstand.

<a id="anprobe"></a>

## Ausrüstung gemeinsam anprobieren

**[Die aktuelle HTML-Datei herunterladen](Heldenatelier.html)** und im Browser öffnen. Die persönliche Sichtung bestätigt die Gestaltung des Heldenateliers. [ENT-487](../../ideenregister/REGISTER.md#ent-487) hält die gezielte Überarbeitung des Wechsels fest. Vor einer Produktübernahme steht die kurze Sichtung dieser Fassung aus.

![Mira mit drei geplanten Änderungen, passenden Schilden und der Gesamtwirkung](saga/ansichten/Montur.jpg)

### Ein Rundgang mit Mira

1. **Inventar → Ausrüstung** öffnet die getragenen Stücke. Die vier Plätze an der Figur führen direkt zur jeweiligen Auswahl. Über **Anprobieren** auf einer Inventarkarte beginnt die Vorschau bereits mit diesem Stück.
2. **Waffe → Nachtglas**, dann **Rüstung → Plattenpanzer der Wacht** und **Nebenhand → Mondschild** wählen. Jeweils die E-Ausführung ohne Ortszusatz verwenden. Links stehen Getragenes und Vorschau zusammen, in der Mitte nur passende Stücke. Die Suche findet auch Rang und Qualität. Ein weiterer Klick auf ein anderes Stück ersetzt nur den Plan für diesen Platz.
3. **Gesamtwirkung** prüfen. MATK steigt von 28 auf 39, DEF von 8 auf 26 und MDEF von 13 auf 20. Sechs Angriffe gewinnen Rohkraft. Bei Arcane Wave sind es 93,5 → 104,5 vor Kampfeinflüssen. Die drei dauerhaften passiven Effekte gelten in beiden Rechnungen und lassen sich aufklappen. [Auf dem Smartphone](saga/ansichten/AnprobeSchmal.jpg) springt **Wirkung ↓** zur Bilanz und **Plätze ↑** zurück.
4. Über den Rückpfeil an der Rüstung nur diesen Wechsel zurücknehmen. Mit Stab und Schild bleiben MATK 39, DEF 14 und MDEF 18. Den Panzer erneut wählen und **Änderungen übernehmen** drücken. Nun zeigen auch Charakterbogen, Fähigkeiten, Bühne und Buch den neuen Stand. Die beiden ersetzten Stücke liegen im Gepäck.
5. Die Nebenhand erneut öffnen, **Ablegen** wählen und die Vorschau mit **Esc** schließen. Das Schild bleibt getragen. Dieselbe Auswahl mit **Änderungen übernehmen** bestätigen, um den Platz tatsächlich zu leeren.

**Verwerfen**, das Schließkreuz, ein Klick außerhalb und Esc verwerfen den gesamten offenen Plan. Navigation zu anderen Ansichten setzt das Schließen des Fensters voraus. Bestätigte Ausrüstung bleibt beim Blättern und beim Wechsel zwischen Beispielen erhalten. Ein Neuladen der HTML-Datei stellt die Ausgangsstände wieder her. Die persönlichen Sterne werden separat gespeichert. Punkteentwürfe fließen nicht in die Anprobe ein.

### Technische Grenze

[Platzwahl und Vergleich](saga/anprobe.js) verwenden einen [gemeinsamen Entwurf](saga/montur.mjs). Jede Stelle verweist auf genau ein verfügbares Exemplar oder bleibt frei. Die Vorlage enthält die durch die Engine geprüften Einzelwechsel der acht Beispiele. Der Entwurf setzt das komplette geplante Ausrüstungsprofil ein und berechnet den Bogen mit `deriveCharacter` und `effectiveStats` neu. Bekannte Angriffe und Barrieren verwenden `rawPower` und `effectValue`. Die in diesen Beispielen vorhandenen passiven Merkmale sind dauerhaft. Die Anprobe erfindet keine zusätzlichen Ausrüstungseffekte.

Beim Bestätigen werden Bestand, Platz und Zulässigkeit des gesamten Plans erneut geprüft. Erst danach ersetzt der fertige neue Beispielstand den bisherigen. Die Vorschau erzeugt keine Spielereignisse. Auch die lokale Bestätigung hat keine Verbindung zu SillyTavern. Für eine spätere Übernahme muss die Engine die gesamte Auswahl am dann gültigen Kampagnenstand prüfen und gemeinsam oder gar nicht buchen. Eine Folge separat gesendeter Einzelbefehle erfüllt das nicht.

## Mit der letzten Überfahrt beginnen

![Miras aufgeschlagenes Reisebuch am Ende des achten Kapitels](saga/ansichten/Saga.jpg)

Mira steht wieder an dem Fluss, an dem sie auf Machtrang F aufgebrochen ist. Die Fährfrau aus dem ersten Kapitel begegnet ihr im letzten wieder. Ihr erster Stab fehlt im Gepäck. In der Chronik lässt sich nachlesen, was aus ihm geworden ist.

**Mira ist eine erfundene Langzeitprobe.** Ihre Geschichte, Figuren, Ortsnamen, Klassennamen und Entscheidungen sind Designbeispiele. Die Zahlen des Charakterbogens stammen aus der großen technischen E-Probe. Sie sagen nichts über eine zu erwartende Stufe, Klassenfolge oder Ausrüstung nach 2.000 Zügen aus.

### Fünf Wege durch den Prototyp

1. **Eine Erinnerung retten.** Auf *Werdegang* nach „Weidenstab“ suchen. Den Fund öffnen und *Merken* wählen. In *Erinnerungen* bleibt der in Zug 286 verkaufte Stab sichtbar. Er hat keinen Link ins Inventar. Bei *Nachtglas* ist der Link vorhanden. Die Sterne in der Chronik und auf der Inventarkarte gehören zusammen.
2. **Den Verlauf ändern.** Im achten Kapitel die Sterne bei Linn und der letzten Überfahrt setzen. Unter den Kapitelbildern *Fassung A* öffnen und zu B wechseln. Das Floß ersetzt die letzte Überfahrt. Linn behält ihren Stern. Bei der Rückkehr zur ersten Fassung kommt die verworfene Markierung nicht wieder.
3. **Den eigenen Weg sehen.** In *Klassenweg* führt Miras Spur von Mage über Funkenleserin und Spiegelhüterin zur Gezeitenweberin. Eine Station öffnen und zum Kapitel springen. *Höhepunkte* zeigt vierzehn ausgewählte Erfolge aus allen acht Kapiteln.
4. **Eine wirkliche Wahl nachvollziehen.** Auf *Vor der Wahl* wechseln. Die zwei offenen Entscheidungen im Buch lesen. Über *Charakter → Sternbild → Evolutionen* prüfen, was zu diesem Zeitpunkt schon geschehen ist. Im Archivstand *Neue Klasse* dieselbe Seite öffnen und zur Bewegung der weiterentwickelten Flammenlanze springen.
5. **Ein Fundstück anprobieren.** Unter *Nach dem Sieg → Inventar* die Häuptlingsaxt auswählen. *Anprobieren* zeigt Original, Vorschau und die roten Rückgänge bei drei Angriffen. Auf der *Bühne* öffnen die Ziffern 1–9 außerhalb der Texteingabe die jeweiligen Fähigkeiten. Das Öffnen einer Kunst verbraucht nichts.

Ein Klick auf den Stern löst die Markierung wieder. *Entwurf verwerfen* verwirft den freien Text und die Punkteplanung. Die persönlichen Sterne bleiben. Beim Standwechsel werden freie Eingabe, Anprobe und Punkte zurückgesetzt. Esc schließt das Detailfenster. Der Prüfstand sendet nichts an das Spiel.

## Was zusammengewachsen ist

| Einstieg | Aufgabe und gestalterische Entscheidung |
|---|---|
| [Bühne](saga/ansichten/Buehne.jpg) | Die Szene bleibt offen. Ein Gürtel führt direkt zur gewünschten Übung, daneben stehen vier kurze Wege zur Planung. Die freie Eingabe hat Vorrang vor den Tasten. |
| [Charakter](saga/ansichten/Punkte.jpg) | Figur, Plätze und die unmittelbaren Folgen des Punkteentwurfs stehen im Sternensaal zusammen. Ein Klick auf einen Kampfwert schlüsselt seine Herkunft auf. |
| [Inventar](saga/ansichten/Inventar.jpg) | Raster, Karten und [Liste](saga/ansichten/Liste.jpg) teilen Auswahl, Suche und Anprobe. Das goldene Wappen bezeichnet den Rang. Der türkisfarbene Stein steht für die Qualität. In der Karte stehen beide Bezeichnungen ausgeschrieben. Unbekannte Werte bleiben offen. |
| [Anprobe](saga/ansichten/Vergleich.jpg) | Getragenes und Anprobe stehen nebeneinander. Sinkende Werte in den eigenen Angriffen oder Barrieren sind rot. Beide Zahlen und der Richtungspfeil bleiben sichtbar. Die Rohkraft ist ein Wert vor Abwehr und weiteren Kampfeinflüssen. |
| [Fähigkeiten](saga/ansichten/Kunst.jpg) | Im Reisebuch bleibt die laufende Übung neben der Beschreibung sichtbar. Kosten, Reichweite, Wirkung, PP, Proficiency und Herkunft stehen offen. Die Formel erscheint auf Wunsch. *Vergleichen* hält die erste Kunst beim Wechsel fest. |
| [Werdegang](saga/ansichten/Ashbridge.jpg) | Links stehen das Kapitelbild mit der heutigen persönlichen Figur, ein kurzer Text und die Kapitelübersicht. Rechts lassen sich die Aufzeichnungen durchsuchen und nach Thema filtern. [Auf schmalen Geräten](saga/ansichten/Schmal.jpg) folgen die Seiten aufeinander. |

Die vier Blicke auf dieselbe Geschichte haben unterschiedliche Aufgaben. Die Chronik gibt den zeitlichen Zusammenhang, [Höhepunkte](saga/ansichten/Taten.jpg) liefern einen schnellen Rückblick, der [Klassenweg](saga/ansichten/Klassenweg.jpg) zeigt die eigene Identität. Im [Schatzbuch](saga/ansichten/Schatzbuch.jpg) trennt die Überschrift eigene Sterne von weiteren belegten Fundstücken. Die persönliche Auswahl kann auch einer Begegnung gelten. Jedes Bild führt zurück zum Kapitel. Der [verkaufte Stab](saga/ansichten/Weidenstab.jpg) besitzt nur noch seinen historischen Eintrag.

### Drei Fragen an das Sternbild

- [Attribute](saga/ansichten/Attribute.jpg) zeigen direkte Abhängigkeiten in Angriffs- und Barriereformeln. Der einzelne freie Punkt wird am getragenen Ausgangsstand erprobt, unabhängig vom offenen Punkteentwurf.
- [Familien](saga/ansichten/Familien.jpg) gruppieren physische und magische Angriffe, Schutz und Bewegung. Ein Bogen fasst die Mitglieder einer Familie zusammen. Miras vier Schutzkünste gehören in dieselbe Familie, obwohl nur drei davon direkt mit Wille skalieren. Diese Unterscheidung ist der eigentliche Nutzen des zweiten Blicks.
- [Evolutionen](saga/ansichten/Evolution.jpg) brauchen eine vollzogene Verwandlung und die zugehörige heutige Technik. An Mastery M83 lässt sich die leere Ansicht trotz offenem Angebot prüfen. Ab M84 ist die Entwicklung von Flame Lance belegt. Ein Pfeil führt zur heutigen Kunst. Die Studie zeigt dafür die belegte einzelne Stufe, keine Prognose über weitere Ränge.

## Quellen, Verdichtung und Revisionen

Die [Bestandsaufnahme](BESTAND.md) und die [erste Auswertung](AUSWERTUNG.md) bleiben gültige Quellen für das Vergleichslabor. Die neue Fassung folgt dem übergebenen Konsolidierungsauftrag. Ein separater neuer GPT-Abnahmebericht zum Gesamtprototyp liegt hier nicht vor. Die verwendeten Produktfunktionen stammen vom [UI-Stand 52a197ec](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/52a197ec1e58612e0ff33ba2f5db356296ed1939/avereth-engine). Die reguläre Linie stand bei `bc4de733`, main zu Beginn bei `26301049`.

| Beispiel | Grundlage und Umfang |
|---|---|
| Ankunft / Nach dem Sieg | User33 M5 und M61. Ein bzw. zehn Einträge. Von Ashbridge über den ersten erfüllten Auftrag zu Mossback Warrens. Der Sieg auf Ebene eins bedeutet noch keine beim Auftraggeber abgegebene Quest. |
| Vor der Wahl / Neue Klasse | Technisches Mastery-Archiv M83 und M89. 16 bzw. 18 Einträge mit Ossen, zwei geräumten Ebenen, Meisterschaft, Stein, Evolution und Klassenwahl. M zählt Nachrichten nach dem Archivkopf, die Chronik nennt zusätzlich den tatsächlichen Zug. |
| Volles Gepäck | 98 Positionen, zwölf Techniken und drei passive Merkmale im erweiterten Test. Die 18 Archivstationen stammen aus M89. Für die hinzugefügten Stücke entstehen keine fiktiven Fundereignisse. |
| Warrior / Rogue | Erzeugte Startproben mit den gewählten Techniken und jeweils einer Anfangsstation. |
| Mira | Eigene Testkampagne. Die [synthetische Eingabe](saga/saga.mjs) hat 2.000 Positionen, davon 1.960 Routinehandlungen und 40 ausgestaltete Stationen. Acht Kapitel, vier Klassenstationen, zwölf Techniken, drei Passive und 80 Teststücke. Das ist eine Darstellungsprobe, kein durchgespielter Lauf über 2.000 Spielzüge. |

**Wie Einträge entstehen.** [Chronikprojektion](saga/chronik.mjs) und [Datenprüfung](saga/daten.mjs) nutzen die aktiven Ereignisse aus `messageEvents` und den geprüften Stand aus `foldChat`. Nur tatsächlich betretene ausgewählte Orte kommen ins Buch. Namen stammen aus den bekannten Orts-, Objekt-, Quest- und Figurendaten. Für gemeinsame Momente wird die Beteiligung im Weltgedächtnis abgeglichen. Der Hinweis im Detail verrät keine internen Gedächtnistexte. Ein Sieg mit benanntem Gegner benötigt in diesen Beispielen zusätzlich den passenden Sonderfund und einen belegten besiegten Gegner. Räumungen, Trophäen, Annahme und Abschluss einer Quest bleiben eigene Sachverhalte. Aufstiege innerhalb derselben Nachricht werden verdichtet. Einkaufslisten, Routineangriffe und einzelne PP-Buchungen fehlen bewusst auf der Hauptseite.

**Abweichung im Archiv.** Im Mastery-Stand liefert die ältere Anzeige über `guildRankOf` den Fakt „Novice“. Das befördernde Ereignis und `guild.membership.rank` belegen „Proven“. Der Prototyp verwendet dort die Mitgliedschaft. Eine spätere Übernahme sollte die Zuständigkeit für den Gildenrang verbindlich klären. Der Produktcode wurde nicht geändert.

**Sterne und Gültigkeit.** [Das Buch](saga/buch.js) speichert je Beispielkampagne ausschließlich Kennungen unter `avereth.saga.v1.*` in `localStorage`. Es kopiert keine Freitexte, Inventare oder Ereignistexte in diesen Speicher. Ohne Speicherzugriff bleiben Sterne für das geöffnete Fenster erhalten. Ein anderer Browser oder Dateipfad kann einen getrennten Speicher verwenden. Das Anzeigen einer früheren Archivaufnahme blendet spätere Sterne aus. Ein tatsächlich ersetzter Verlauf verwirft den Stern des ersetzten Eintrags. Die zweite Fassung von Zug 2.000 ist ein lokaler Testwechsel. Beim Neuladen startet die Probe wieder in Fassung A.

**Grenze des Nachweises.** Beim Bau werden auf getrennten Kopien von Mastery M83 eine Bearbeitung, ein Swipe und eine neue Antwort simuliert. Die Prüfung verwendet `reconcileRevisions` und die tatsächlichen Elternbezüge. M46 bleibt erhalten, M84 und M86 verschwinden. Der Browser prüft zusätzlich die Löschung veralteter Markierungen an zwei fiktiven Enden. Das HTML enthält feste Projektionen, liest keine laufenden Chats und empfängt keine Live-Ereignisse aus SillyTavern. Für das Produkt wären Änderungen des aktiven Verlaufs erneut zu projizieren und anhand beständiger Ereignis- und Objektkennungen abzugleichen. Die Beispielkennungen verwenden auch Nachrichtenposition und Inhalt. Beim Umsortieren eines echten Chats könnten dadurch Markierungen verloren gehen.

## Empfehlung und offene Gestaltung

**Ich würde das Reisebuch mit der zuletzt besuchten Kapitelseite und der heutigen Figur weiterverfolgen.** Der Einstieg über den letzten Erfolg lässt die Geschichte bei der aktuellen Spielfigur beginnen. Wer ein bestimmtes Erlebnis sucht, kann sofort über alle Kapitel suchen. Ein Stern hebt auch einen persönlich wichtigen, spielmechanisch unauffälligen Fund hervor. Den Wechsel zwischen den beiden Antworten würde ich im Labor belassen. Im Produkt sollte sich das Buch selbst an die gültige Geschichte anpassen.

| Frage für die persönliche Sichtung | Empfehlung für einen möglichen nächsten Schritt |
|---|---|
| Ist die Kapitelgliederung hilfreich, wenn die Kampagne länger und unregelmäßiger wird? | Im Produkt Kapitel an prägende Aufbrüche oder abgeschlossene Handlungsabschnitte knüpfen. Miras acht Kapitel sind handgeschrieben. Ein starres Intervall von 250 Zügen wäre willkürlich. |
| Braucht jeder Klassenwechsel eine neue Illustration? | Zunächst die belegten Namen und eigenen Siegel verwenden. Die Figur im Bild zeigt stets die heutige Optik. Für frühere Ausrüstung und Frisuren bräuchte es einen belegten damaligen Zustand. |
| Wie viel gehört von selbst ins Schatzbuch? | Belegte Sonderfunde als Vorschläge getrennt halten. Die oberste Reihe sollte der Spieler selbst zusammenstellen. Auf der Bühne genügt der kurze Weg zum Fund. |
| Wie lange sollte die Leiste auf der Bühne sein? | Bei zwölf Künsten ist sie auf kleinen Displays bereits dicht. Bei einer Übernahme würde ich freie Favoriten und die vollständige Sammlung im Reisebuch voneinander trennen. |

**Was noch fehlt.** Regeln für bedeutende Erstbesuche, eine dauerhafte Zuordnung von Begleitern und gemeinsamen Erlebnissen sowie belastbare Herkunftsketten nach Umbenennung, Teilung oder Verkauf sind gesondert zu klären. Der verkaufte Stab ist ein kontrolliertes Beispiel mit bekanntem Schicksal. Eine bloße Abwesenheit im Inventar belegt keinen Verkauf. Auch für eine selbst gewählte Beschreibung oder eine geräteübergreifende Sammlung bräuchte es eine Speicherentscheidung. Der gezeigte Weg benötigt weder zusätzliche Modelltexte noch neue Werte, Belohnungen oder Ränge.

Bei einer späteren Freigabe zuerst die Eindeutigkeit von Objekt und Ereignis, den aktiven Verlauf und das Zurücknehmen einer Änderung auf echten, isolierten Testkopien absichern. Erst dann die Darstellung und die vorhandenen bestätigungspflichtigen Aktionen anbinden. Eine persönliche Sichtung steht aus. Das Labor enthält weder eine ST-Installation noch eine Produktänderung.

## Prüfung und Nachbau

[Prüfergebnis](saga/PRUEFUNG.json) · [Testlauf und Bildaufnahmen](saga/pruefen.cjs) · [Sternbild](saga/sterne.js) · [Gesamtansicht](saga/app.js)

Die 137 Layoutprüfungen umfassen zwölf Breiten zwischen 320 und 1.440 Pixeln mit jeweils vier Chronikseiten, vier weiteren Ansichten und zwei Anproben sowie neun Sternbildprüfungen und acht zusätzliche Listen- und Kartenprüfungen. Der Lauf kontrolliert horizontale Überläufe mit einer Toleranz von zwei Pixeln und die Höhe der illustrierten Seite. 192 Anlege- und Ablegeproben prüfen beide Figuren und die Werte. Die [Datenprüfung der Anprobe](saga/montur-pruefen.mjs) vergleicht außerdem jeden Einzelwechsel und Rückwechsel mit den ursprünglichen Engine-Proben. Sie prüft vier Plätze zusammen sowie acht Ablehnungen ohne Teilübernahme. 44 Aufrufe öffnen die Techniken über alle acht Beispiele, einschließlich Wiederholungen. Dazu kommen Textfokus, Pause, reduzierte Bewegung, gespeicherte und zurückgenommene Sterne, gesperrter Speicher, fremde Anfragen und Browserfehler. Die Messung belegt weder sämtliche möglichen Inhalte noch eine persönliche Spielabnahme.

Die lokale Chromium-Richtlinie der Testumgebung blockiert `file://`. Geprüft wurde die unveränderte HTML-Datei über einen kurzlebigen Server auf 127.0.0.1. Die Seite selbst hat keine externen Abhängigkeiten. Falls der eigene Browser lokale HTML-Dateien sperrt, lässt sich im Ordner der Datei mit `python3 -m http.server 8765 --bind 127.0.0.1` ein lokaler Server starten. Die Seite liegt dann unter `http://127.0.0.1:8765/Heldenatelier.html`.

Zum Nachbau im Forschungsordner gelten dieselben Voraussetzungen wie im [Vergleichslabor](README.md). `UI_REPO` bezeichnet den unveränderten Checkout der UI-Referenz. Der Bau verwendet die archivierte User33-Eingabe und die Datenfunktionen der ersten Studie. Die neuen Quellen liegen in `saga/`. Der Bau überschreibt nur `Heldenatelier.html`. Der Test prüft die Seite und legt bei Erfolg einen Bericht mit ihrem SHA-256-Wert ab.

```sh
node saga/build.mjs "$UI_REPO/avereth-engine" ../../testrun_10b/user-20261215-024428-290/*.jsonl "$(node -p "require.resolve('esbuild')")"
node saga/pruefen.cjs --ausruestung
```
