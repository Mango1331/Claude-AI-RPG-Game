# Was hilft beim Übergang von Erzählung zu Spielzustand?

**Der einfachste wirksame Hebel war Ausgabelänge.** Mit exakt demselben Text und 8.000 statt 4.000 Ausgabetokens gelang in 15 von 16 Fällen eine technisch vollständige Übernahme. Auf derselben Engine erreichten die gespeicherten L8-Antworten und H jeweils 19 vollständige fachliche Folgen. H war im Versuch schneller und günstiger. Die kleinste Grammatik und die höchste formale Erfolgsquote waren jeweils schwächere Auswahlkriterien.

## Gegenversuch vor dem Umbau

Aus den [Originalen](labor/old/) wurden 16 anspruchsvolle Szenen mit und ohne historische Abbrüche ausgewählt. Der Nenner ist absichtlich mit Problemfällen angereichert. Die unabhängige [Sollbewertung](bericht-referenz/SOLL.md) fragt pro Szene nach zwei konkreten Folgen. Fünf der 32 waren bereits mechanisch festgelegt. Den 27 übrigen stehen auch mögliche Schäden gegenüber. Jede Variante erhält dieselbe Geschichte bis zur betreffenden Erzählerantwort. Es gibt keine nachträgliche Erzähländerung und keinen von einer anderen Variante geerbten Folgezustand. Die [Übernahmeprüfung](bericht-fold/FOLDS.md) beschreibt den Wiederaufbau des Chats. Entscheidend sind die Ereignisse nach dem Parser, den Identitäts- und Zustandsprüfungen und der erneuten Zustandsbildung.

[L4](labor/L4/) wiederholt den produktiven Auftrag einschließlich Temperatur 0,1 und niedrigem Reasoning. [L8](labor/L8/) ändert genau das Ausgabelimit. Zuerst liefen diese 32 Erstaufrufe. Das Modell war durchgehend `z-ai/glm-5.3-flash` bei Wafer, ohne Ausweichanbieter. Das Modell spielte ausschließlich die Spielrolle Extractor. Abschalten lehnte der [Endpunkt](labor/OFF/Hazel44.json) mit HTTP 400 ab. Die gesonderte Einstellung minimal wurde transportiert, doch die gemeldeten Reasoning-Tokens blieben hoch. Ein akzeptierter Parameter belegt keine bestimmte interne Rechenstrategie. Für sechs leere L4-Erstantworten ging das gesamte Ausgabebudget an Reasoning. Bei L8 stieg dessen Median sogar. Trotzdem blieb häufiger Platz für verwertbare Fakten.

## Vergleich der Verfahren

Alle Zeiten sind Mediane der summierten Anfragezeiten je Szene inklusive realer Notaufrufe, keine Gesamtdauer der parallelen Laborserie. Eingabe, Ausgabe und Reasoning sind Mediane der Erstaufrufe in Tokens. Die Reasoning-Spalte ist ein Teil der Ausgabe. Kosten umfassen alle Aufrufe der Zeile. V, T und F stehen für vollständige, teilweise und fehlende fachliche Folgen.

| Verfahren | Limit | Eingabe | Ausgabe | Reasoning | Limit erreicht / leer | Notaufrufe | Teilstände | Sekunden | USD | V / T / F |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---|
| L4 | 4.000 | 11.157 | 3.443 | 3.174 | 7 / 6 | 6 | 8 | 41,4 | 0,021246 | 11 / 9 / 7 |
| L8 | 8.000 | 11.157 | 4.984 | 4.596 | 1 / 1 | 1 | 1 | 44,7 | 0,021331 | 18 / 7 / 2 |
| MIN | 4.000 | 11.157 | 3.369 | 2.967 | 6 / 6 | 6 | 6 | 59,1 | 0,020781 | 12 / 8 / 7 |
| X | 4.000 | 4.737 | 2.301 | 1.876 | 4 / 2 | 2 | 5 | 19,3 | 0,011049 | 13 / 9 / 5 |
| Y | 4.000 | 4.531 | 2.334 | 1.969 | 4 / 1 | 1 | 5 | 39,0 | 0,011352 | 15 / 9 / 3 |
| Z | 6.400 | 4.939 | 2.170 | 1.740 | 0 / 0 | 0 | 0 | 25,3 | 0,010419 | 13 / 10 / 4 |
| H mit D2 | 6.400 | 6.678 | 2.373 | 1.922 | 1 / 1 | 1 | 1 | 29,9 | 0,012679 | 19 / 7 / 1 |

[Ungekürzte Kennzahlen](labor/comparison.tsv) · [Einzelfälle](labor/cases.tsv) · [129 Generationen](labor/ledger.tsv) · [fachliche Auswertung](bericht-referenz/AUSWERTUNG.md) · [144 Einzelurteile](bericht-referenz/WERTUNG.tsv)

## Welche Arbeit bleibt beim Modell?

1. **X** (`daf47e47`) gibt dem Leser ein kompaktes, aus dem Vokabular abgeleitetes Zeilenformat. Bei fehlenden Vertrags- und Board-IDs entfällt der lange Gildenteil. Die repräsentative Systemnachricht schrumpft von 39.030 auf 11.367 Zeichen. Durch das gleiche JSONL bleiben einzelne fehlerhafte Zeilen lokal isolierbar. Der Preis ist fehlende Feldbedeutung. Dass ein Name aus einem Bericht stammen kann, ohne dass sein Träger anwesend ist, folgt aus keinem Datentyp.
2. **Y** (`20f2e486`) verschiebt die Formatübersetzung in einen Adapter. Der Typ ist der Schlüssel der jeweiligen Meldung. Das Modell schreibt z. B. eine Person als `{"person":{…}}`. Der gemeinsame Parser erhält normalisierte Meldungen. Bekannte Verweise aus dem nahen Gespräch kommen ins Blickfeld. Das spart etwas Eingabe (9.990 Zeichen im System), erzeugt jedoch eine zweite Schreibweise und mehr Übersetzungsbedarf. Interessant bleibt die zweite Natter in Cliff M24. Der einzelne Treffer dort rechtfertigt den zusätzlichen Pfad noch nicht.
3. **Z** (`ae3ae0f0`) kehrt zu direkten Zeilen zurück. Es ordnet den Leseauftrag nach tatsächlichem Bedarf, priorisiert Übergänge, vorhandene Identitäten und die offenen Antworten der Engine. Die kurze Liste jüngerer Referenzen bleibt. 11.586 Systemzeichen, 6.400 Erstausgabe, 8.000 bei reinem Längenabbruch ohne nutzbare Antwort. Formal kam jede Szene durch. Die gelegentlich falschen Fäden und Zuordnungen sind gefährlicher als ein offensichtlicher Abbruch. Dieselben Antworten mit der zusammengeführten D2-Engine (`combined`) ergeben 14 / 9 / 4 statt 13 / 10 / 4. Dafür fiel kein weiterer Modellaufruf an.
4. **H** (`e296e8ce`) verbindet Z mit gezielter Semantik aus den vorhandenen Beschreibungen für elf Typen, darunter Identität, Population, Bewegung von Gegenständen, Feindseligkeit, Zeit, Fäden, Dungeons und Geld. Ohne Gilde sind es 19.127 Systemzeichen. Der Kontext liefert Namen, mögliche bestehende Ziele, mechanische Resultate und ausstehende Bestätigungen. Das Modell soll berichten, wer tatsächlich erschien und was sich änderte. Es würfelt weder Angriff noch Belohnung aus. Ein Gegenstand im Angebot gehört dadurch noch niemandem. Für einen bloßen Hilferuf braucht es keinen neuen Kampfgegner.

Die wiederholte Übernahme einer leeren Ausgabe ist auf einen echten Notaufruf beschränkt. L4, L8, MIN, X und Y erhielten bei diesen Ausfällen die historische 6.000er-Notanfrage. Die 8.000 in L8 betreffen nur den ersten Aufruf. Einzelne brauchbare Zeilen dürfen erhalten bleiben. Das vermeidet einen zweiten vollständigen Weltentwurf und seine konkurrierenden IDs, riskiert aber Lücken. Ein [Beispiel für die Reichweite des Notformats](labor/fold/H+HR/Hazel44.json) ist die erhaltene Inschrift als Faden. Der verkürzte Auftrag nennt sechs Typen, der Parser prüft nach wie vor gegen das volle Vokabular. Die Begrenzung ist eine Bitte an das Modell. Die Schreibrechte folgen aus der Zustandsprüfung. Der Fall bleibt als teilweise Übernahme ausgewiesen.

## Urteil und Gegenargument

H kostet hier 40,6 Prozent weniger als L8, der Median je Szene sinkt um 14,8 Sekunden. Mit 102 Sekunden im langsamsten Fall ist auch H zu langsam für ungestörten Spielfluss. Die Reihenfolge der Varianten war fest. Die Last des Anbieters konnte zwischen den Messungen schwanken. Es gibt je Eingabe nur eine Stichprobe pro Verfahren. Allein der D2-Gewinn in Ford M8 erklärt bereits den Abstand von einer vollen Folge zwischen H und L8. Zudem hat H fünf Szenen mit Fehlfolge gegenüber vier bei L8. Wer nur das Ausgabelimit ändern will, hat mit L8 eine ernsthafte Vergleichsoption. Wer Z auswählt, weil dort alle 16 Übernahmen technisch vollständig waren, übersieht sechs fachlich vollständige Folgen Abstand zu H.

Das Experiment lässt die Erzähllänge und die Zahl der Menschen in einer Szene frei. Als nächster Architekturversuch lohnt die ausdrückliche Zuordnung von Quelle, Handelndem und Betroffenem über vorhandene Referenzen vor der Übernahme. Der wichtigste nächste Vergleich wäre H gegen L8 mit identischer End-Engine und wiederholten, durchmischten Anfragen. Hier wurde dafür kein weiterer Betrag ausgegeben.

## Gegenprobe auf identischer Schluss-Engine

Nach den natürlichen Läufen habe ich die 17 **bereits bezahlten** L8-Antworten nochmals als Eingabe für die Übernahme auf dem unveränderten Schlussstand `1e330921` benutzt. Kein neuer Auftrag an ein Modell. Der [Vergleich](cross/index.json) prüft je Szene vorab identische Geschichte und Zustände. Er bindet die Eingaben über Generation, Nachrichtensignatur und verifiziertes L8-Archiv. Das sind absichtlich fremde Antworten an der Stelle, an der der Kandidat H anfordern würde. Das ist keine Live-Messung einer Kombination aus L8 und D2.

* 14 von 16 Endzuständen sind einschließlich Hash gleich. Die Ereignislisten tragen durchweg einen anderen Versionsnamen in `extract.applied`.
* In [Cliff M86](cross/Cliff86.json) ändert sich die Reihenfolge der vier Ablehnungen. Die drei Angriffszeilen stehen nun hinter der Ablehnung von Mortens Plan. Die inhaltliche Bewertung bleibt V / T.
* In [Ford M8](cross/Ford8.json) steht derselbe einzelne Bewaffnete mit langem Messer im Weg. Er hat nun das Kampfprofil `bandit` und Stufe 4. Sein Drohen löst weder einen Kampf noch einen Verlust aus. Das erfüllt [Kriterium B](bericht-referenz/SOLL.md) vollständig. Die alte Bewertung E / T wird für diese Projektion E / V.

Damit erreicht **L8 auf D2 ebenfalls 19 / 7 / 1**. Beide Kriterien ohne beobachtete Fehlfolge erfüllen bei beiden Verfahren acht Szenen. Die ursprüngliche Wertung bleibt unverändert im Archiv. Der Gleichstand spricht gegen eine Überlegenheit von H bei der fachlichen Genauigkeit. Sein Vorteil in dieser Stichprobe liegt im Aufwand. Die [Gegenprobe](werkzeuge/kreuz.py) läuft aus dem Berichtsordner mit Python 3, Node 24, dem sauberen Engine-Verzeichnis bei `1e330921` als erstem Parameter und einem neuen Ausgabeordner.

```sh
python3 werkzeuge/kreuz.py "$ENGINE" ../openrouter-20261221-narrator-lore labor "$AUSGABE"
diff -qr cross "$AUSGABE"
```
