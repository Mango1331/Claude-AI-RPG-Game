# Labor offline prüfen

Im Stammverzeichnis des archivierten Berichts genügt Python 3 mit Standardbibliothek.

```sh
python werkzeuge/check_lab.py labor
```

Im Arbeitsverzeichnis lautet der Aufruf `python tools/check_lab.py labor`. Der Prüfer liest ausschließlich Dateien. Er schreibt keine Ergebnisse zurück und beendet sich bei Abweichungen mit einem Fehlercode. Er sucht [WERTUNG.tsv](WERTUNG.tsv) unter dem Berichtsstamm. Mit `--wertung PFAD` lässt sie sich gezielt angeben.

Das benachbarte Originalarchiv `../openrouter-20261221-narrator-lore` wird automatisch einbezogen. Bei anderer Ablage kann man `--original PFAD` anhängen. Dann muss das Archiv vorliegen. Der Prüfer gleicht die 23 historischen Belege aus 16 Fällen einschließlich der Folgeaufträge mit ihren Zeilen in den Originaljournalen ab. Er prüft außerdem die Zuordnung zu M und S sowie Erzählertext, Events, Extraktion, Korrekturen, Ablehnungen und Abschluss im alten Chat. Ohne Originalarchiv meldet er ausdrücklich, dass dieser externe Abgleich entfällt.

## Erwarteter Befund

* L4 stimmt mit dem ursprünglichen Erstauftrag überein. L8 ändert dessen Limit auf 8.000, MIN den Reasoning-Wert auf `minimal`, OFF auf `none`. Die weiteren Varianten werden gegen die gespeicherten Aufträge geprüft. Modell, Anbieterbindung und Kostenoptionen werden jeweils mitgeprüft.
* 112 Erstaufträge und 17 Folgeaufträge ergeben 129 unterschiedliche abgerechnete Generationen mit **0,108858174 USD**. Der Prüfer vergleicht Tokenzahlen, Kostenbestandteile, `.charge`-Beträge, Einzelbuchungen und Summen. In diesen Belegen entsprechen eine Million reguläre Eingabetoken 0,042 USD, zwischengespeicherte Eingabetoken 0,041 USD und Ausgabetoken 0,184 USD.
* OFF liefert ausschließlich bei Hazel M44 einen HTTP-400-Beleg. Die übrigen 15 Einträge sind als fehlend markiert. Der separate Vorbehalt von **0,034 USD** ergibt zusammen mit den abgerechneten Leistungen höchstens **0,142858174 USD** für dieses Labor. Die historische Stichprobe und die Wiederverwendung von Z in combined verursachen hier keine weitere Buchung.
* Die 256 Fold-Einträge enthalten 16 OFF-Statuszeilen. Geprüft werden unter anderem Nachrichten-Hashes, IDs und Reihenfolge der Aufrufe, der unveränderte Zustand vor dem Folgeauftrag, die Vergleichstabellen und die Zuordnung der 144 Einzelwertungen zum jeweiligen Endstand.

## Grenzen

Die festgehaltene SHA-256-Prüfsumme umfasst 698 Dateien mit den Endungen `.json`, `.tsv` und `.charge` unter `labor/`. Sie bezieht sich auf ein kompaktes UTF-8-JSON-Objekt mit sortierten relativen Pfaden und den SHA-256-Werten der Dateien. Für die Dateien und den gesonderten Hash der Wertung wird CRLF auf LF vereinheitlicht. Eine reine Laufzeitsperre gehört nicht zum Datenbestand.

Die Prüfung erkennt Änderungen gegenüber diesem Bestand, solange der Prüfer selbst unverändert bleibt. Die Zustands-Hashes stammen aus dem Engine-Lauf. Die gespeicherten Ausschnitte reichen für ihre Neuberechnung nicht aus. Ein erneuter Engine-Lauf und eine fachliche Neubewertung sind daher getrennte Prüfungen.
