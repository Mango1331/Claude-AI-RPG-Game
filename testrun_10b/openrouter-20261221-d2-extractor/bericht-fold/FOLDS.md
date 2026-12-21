# Was aus den Antworten im Spiel ankommt

## Offline-Kontrolle

Alle 16 Originalfälle lassen sich mit der D-Engine wiederherstellen. Aus 23 archivierten Antworten entstanden dieselben 239 Ereignisse der betroffenen Nachrichten, dieselben Ablehnungen, Korrekturen und Turnenden und derselbe vollständige Spielzustand. Die Prüfung umfasst die tatsächlichen Requests des Extractors einschließlich der sieben Notaufträge. Die 16 Fälle sind gezielt ausgewählt. Acht erste Antworten liefen ins Limit, sieben davon lösten den Notauftrag aus. In Cliff M54 reichte der lesbare Teil zur Übernahme. In Cliff M86 fehlten trotz regulärem Ende zweimal Statusangaben. Insgesamt kennzeichnete die Engine neun der 16 Originalübernahmen als partiell.

Für jeden Zweig lädt `tools/fold.mjs` einen eigenen Ausschnitt des alten ST-Rohchats bis einschließlich M. Die Metadatenzeile zählt nicht mit, M beginnt bei null. Alle Buchungen vor M bleiben unverändert. Von der Antwort M bleiben Text, Text-Hash, Version des Nachrichtenformats und Narrationsmetadaten erhalten. Das Skript setzt die Übernahme einschließlich des aktiven Swipes auf `pending`. `extractionRequest` liefert den Zustand davor. `runExtraction` erhält die tatsächlich archivierten Antworten in der Reihenfolge der Engine. Bei den neuen Versuchen stammen sie aus dem jeweiligen Laborlauf. Die Nachrichten der Engine müssen mit den gesendeten übereinstimmen. In L4, L8, MIN und OFF wird zusätzlich der gesamte Extractor-Auftrag gegen den entsprechenden Originalauftrag mit der jeweils vorgesehenen Parameteränderung geprüft.

Anschließend baut `foldChat` den Zustand neu auf. Jeder abgeschlossene Fall muss folgende Prüfungen bestehen.

- Der Fold meldet keinen Fehler. Nach Speichern als JSON und erneutem Einlesen ergibt sich derselbe vollständige Zustand.
- Es gibt genau ein abschließendes Extract-Event. Ein erneuter Aufruf im bereits gebuchten Zustand fordert keine Antwort an und ändert den Zustand nicht.
- Bei unvollständiger Übernahme muss die Funktion hinter „Erneut übernehmen“ zuerst den ursprünglichen Zustand vor der Antwort herstellen. Das erneute Einspielen derselben belegten Antworten muss exakt dieselben Events und denselben Endzustand ergeben. Bei vollständiger Übernahme ist diese Aktion gesperrt.

Alle 16 Originale bestanden die Prüfung auf doppelte Anwendung, alle neun Teilübernahmen auch die Ersatzbuchung. Geprüft wurde der Zustand nach einer JSON-Rundreise im Speicher. Native ST-Speicherfehler oder gleichzeitige Eingaben lassen sich daraus nicht beurteilen.

## Dateien und Lesart

`labor/fold/<Variante>/index.tsv` fasst die Fälle zusammen. Die Datei zu jedem Fall enthält den Spielertext, mechanische Vorgaben und den Erzähltext. Für die Auswertung sind folgende Felder besonders nützlich.

- `calls` verknüpft die Generationen mit den SHA-256-Werten der gesendeten und lokal gebauten Nachrichten. Für die Telemetrie wird nur während des Offline-Aufrufs die Uhr auf die Dauer aus dem alten Spielprotokoll bzw. aus dem neuen Laboraufruf gestellt. Die alte Anbieterzeit steht separat in `providerMs`. Es gibt keine Schätzung von Denkzeit oder Kosten.
- `before` zeigt unter anderem bereits bekannte Figuren, Gegenstände und deren Besitzer. `after` zeigt unter anderem Ort, sichtbare Bezeichnungen, mögliche Angriffsziele, Geld, Vorräte und Kampfstatus. `attackTargetHere` ist der Zieltest der Engine. Er belegt weder Feindseligkeit noch einen tatsächlich ausgeführten Angriff. `actors` beschreibt beteiligte und veränderte Figuren. `added` zählt neue Identitäten. `joined` und `left` vergleichen ausschließlich die Anwesenheit am Anfang und Ende.
- `events` enthält alle Ereignisse von M in Reihenfolge, `diff` alle veränderten Felder des serialisierbaren Zustands gegenüber dem wartenden Zustand. Die Pfade sind Listen von Schlüsseln, damit Punkte in IDs erhalten bleiben. Ein fehlendes `before` oder `after` bedeutet neu hinzugekommen oder entfallen. `rejected` enthält auch fachliche Ablehnungen bei technisch vollständigen Antworten.
- `checks.samePrefix` vergleicht den Zustand vor Anwendung mit der D-Kontrolle. `checks.sameArchivedFold` prüft, ob die jeweilige Engine die ursprünglichen archivierten Events genauso interpretiert wie D. Beide Felder setzen die zuvor erzeugte Kontrolle in `fold/old` voraus. `recordedSha256` bezieht sich auf den ursprünglichen Ereignissatz unter der gewählten Engine. Die Hashes der Zustände beruhen auf kompakter JSON-Darstellung mit sortierten Objektschlüsseln. `engineSha256` bezeichnet nach Ordner und Dateiname sortierte Paare aus relativem Pfad und Datei-SHA-256 über JS und JSON in `src` und `content`, unabhängig vom Checkout-Pfad.
- `applied` bedeutet Übernahme ohne Teilwarnung, `partial` Übernahme mit Teilwarnung. Beide können semantisch falsch oder unvollständig sein. `needs-retry` hält an der von der Engine verlangten Folgeanfrage an. Ohne echten zweiten Beleg gibt es in diesem Zweig keine Buchung, keinen simulierten Fehler und keine Standardfolgen. Der vom Offline-Werkzeug erzeugte Auftrag steht in `retry/<Fall>.json`. Ein solcher Fall zählt beim Vergleich der Erstversuche als Wiederholungsbedarf. `missing`, `no-response` und HTTP-Fehler bezeichnen fehlende Laborbelege und werden von Antworten mit leerem Inhalt getrennt.

Die Zweige sind unabhängig. Gerade nach einer abweichenden Orts- oder Figurenwahl in Cliff M54 beginnt Cliff M56 wieder mit der ursprünglichen Vorgeschichte. Die späteren Züge dieser Kampagne wurden mit den neuen Ergebnissen nicht nachgespielt. Ein Gleichstand bei der Anzahl erzeugter Events erlaubt keinen Schluss auf die erzählerische Richtigkeit.

## Reproduktion

Mit Node ab Version 20 im Verzeichnis mit `tools` und `labor`. `OLD` verweist auf den entpackten Forschungsordner `openrouter-20261221-narrator-lore` mit dessen komprimierten Rohchats und Belegen. `D` und `X` verweisen jeweils auf das Verzeichnis `avereth-engine` des zu prüfenden Stands.

```sh
node tools/fold.mjs old "$D"
node tools/fold.mjs L4 "$D"
node tools/fold.mjs L8 "$D"
node tools/fold.mjs L4 "$D" --retry L4R
node tools/fold.mjs L8 "$D" --retry L8R
node tools/fold.mjs MIN "$D"
node tools/fold.mjs OFF "$D"
node tools/fold.mjs X "$X"
```

Der Aufruf hat keinen Netzadapter. Weitere Varianten verwenden ihren eigenen Ordnernamen und die entsprechende Engine. Alle 16 Fälle werden standardmäßig verarbeitet. Für eine Teilprüfung etwa `node tools/fold.mjs L8 "$D" Cliff54 --tag Detail` verwenden. Der Name hinter `--tag` bestimmt den Ausgabeordner samt Index. Bei tatsächlich vorliegenden zweiten Belegen ergänzt etwa `--retry L4R` die Erstbelege aus L4 um die entsprechenden Antworten aus `labor/L4R` und erzeugt einen eigenen Ausgabeordner.

## Der gleiche Vollauftrag mit 4.000 und 8.000 Tokens

Bei sämtlichen 32 neuen Antworten stimmen Ausgangszustand und Fold der archivierten Events mit D überein. Das höhere Ausgabelimit brachte vor allem mehr sofort verwendbare Antworten. Auch unter L8 gab es bei zehn der 15 abgeschlossenen Erstversuche mindestens eine abgelehnte Meldung. Einige Ablehnungen schützen ausdrücklich die Zuständigkeit der Spielmechanik.

| Ergebnis aus je 16 Szenen | Original | L4 | L8 |
|---|---:|---:|---:|
| Erstaufruf endet am Limit | 8 | 7 | 1 |
| Erstaufruf ohne Teilwarnung übernommen | 7 | 8 | 15 |
| Erstaufruf partiell übernommen | 2 | 2 | 0 |
| Engine verlangt Folgeaufruf | 7 | 6 | 1 |
| Davon mit tatsächlich ausgewerteter Folgeantwort | 7 | 6 | 1 |
| Abgeschlossen einschließlich Folgeantwort | 16 | 16 | 16 |
| Davon mit Teilwarnung | 9 | 8 | 1 |
| Davon mit mindestens einer Ablehnung | 12 | 11 | 11 |
| Ereignisse insgesamt, einschließlich Ablehnungen | 239 | 241 | 257 |

Die Verzeichnisse `L4` und `L8` halten die Auswertung vor etwaigen Folgeantworten fest. In den sieben offenen Zweigen blieb der Ausgangszustand erhalten. Die separaten Verzeichnisse `L4+L4R` und `L8+L8R` enthalten die tatsächlich abgeschlossenen Übernahmen. Jeder angeforderte Notauftrag hatte 6.000 Tokens, auch nach dem 8.000er-Abbruch. Alle sieben versendeten Folgeaufträge stimmen mit den von der Engine erzeugten Nachrichten und Einstellungen überein. Alle 32 abgeschlossenen neuen Zweige bestanden den Schutz gegen doppelte Buchung, alle neun partiellen die erneute Übernahme.

### Einzelprüfungen am Zustand

Die Tabelle vergleicht den archivierten Stand einschließlich seiner Notantworten mit den neuen Erstversuchen. Der anschließende Abschnitt beschreibt alle tatsächlich nachgeholten Übernahmen. Die Urteile folgen aus Erzählung, Ausgangslage und gebuchten Folgen. Von einer Einzelbeobachtung pro Einstellung lässt sich keine allgemeine Erfolgsrate für die jeweilige Szene ableiten.

| Szene | Was erhalten bleibt und was verloren geht |
|---|---|
| Bach M20 | Kiesstrand und bekannte Wühlmaus kommen in allen drei Läufen an. Nur Original und L4 führen dort auch den Reiher. L8 legt stattdessen Personen aus dem zurückgelassenen Obstgarten an. Eine Erholung scheitert an fehlender gebuchter Rast. |
| Cliff M24 | Alle drei scheitern mit `group_unclear` an der neuen großen Natter. Einziges mögliches Ziel bleibt Scree Adder A. Ein größeres Limit allein schützt die spätere Zielwahl hier nicht. |
| Cliff M54 | L4 wartet. L8 lässt die unterwegs abgehenden Läufer und den passierten Crawler am Ziel richtigerweise fehlen. Der alte Fold führt Ewan und den Crawler mit. L8 erzeugt allerdings `npc.dakin` zusätzlich zum bereits bekannten `npc.dakin_smallwood`. Der Korb liegt laut Ausgangszustand in der Hütte. Original und L8 lehnen die Übernahme wegen `object_source` ab. |
| Cliff M56 | Original speichert den Schuppen. L4 und L8 speichern stattdessen drei bzw. vier Fadenmeldungen zu Schilfinseln, Horn und Forderung. L8 hält zusätzlich Dakins Verschwinden als Faden fest. Beide starten mit Ewan und dem Crawler aus dem alten M54. |
| Cliff M86 | L4 wartet. L8 erhält Ewans Frage und schließt das alte Zischen der drei Matten ab. Drei Meldungen gegen Alaric scheitern mangels unmittelbar belegtem Angriff. Der Routenplan scheitert am Beleg. |
| Ford M8 | Jede Fassung zeigt einen bewaffneten Räuber als Bedrohung. Alle erzeugen dafür das Profil `laborer`, obwohl PULSE einen Banditen vorgibt. L4 setzt `hold` und warnt wegen eines formal falschen Halt-Schritts. Kein Kampf startet. |
| Ford M26 | Im Original entsteht eine zweite tote Person. L4 und L8 behalten nur `npc.bandit_road_1` als Toten. Beide legen Salters Bitte an und lehnen das Weggeben des Messers ohne gebuchten Spielerbefehl ab. In L8 wird das Messer trotzdem als von Salter gezeichnet markiert. Es bleibt im Inventar. |
| Grove M8 | Alle drei machen die nur gehörte, wandernde Stimme zu einer als Ziel verfügbaren Person vom Profil `commoner`. Nur im Original steht sie auch auf der Bedrohungsliste. Ein unklarer Ruf ist damit bereits eine greifbare Figur geworden. |
| Grove M30 | Beide neuen Antworten benötigen einen Folgeauftrag. Im Original stehen Edric, Ada, Colby und die Müllerin zusammen bei der Mühle. Die blasse Gestalt am Rand scheitert am fehlenden Körperprofil. |
| Hazel M32 | Eira und 15 Minuten in Original und L8. L4 wartet. L8 hält Reiher und Crawler aus der Zielszene heraus, legt aber eine weitere Crawler-ID abseits an. Schiefertafel, Kreide und Papierrolle werden nur im Original als Gegenstände gebucht. |
| Hazel M44 | L4 wartet. Original und L8 speichern Silke, Tudor und Letia. Im Original kommt die Treppe als Ort hinzu, bei L8 das im Rückblick erwähnte Wirtshaus. L8 markiert Letia als Bedrohung und speichert die Lage an der Treppe als Faden. Für die übrigen Männer entstehen keine individuellen IDs. |
| Hazel M62 | Tudor und der große Crawler stehen in allen drei Fällen im Raum. Die abgeschnittene L4-Antwort verliert die zusätzlichen Fakten und Fäden. L8 erhält die Reaktion auf Hildthelm und das dreifache Klopfen. |
| Heath M6 | Alle drei erhalten drei einzeln adressierbare Flusskeiler am Reiseziel. |
| Heath M32 | In allen drei Fällen bleiben es 50 Gold. Für die erzählten drei Gold greift `party_custody`. Eine Zahlung aus dem Guthaben des Mitglieds findet nicht statt. Der Auftrag des Sergeanten bleibt jeweils als Faden. |
| Sedge M16 | L4 wartet. Original und L8 führen zu Emeline an der Köhlerlichtung, Gavin ist abwesend. Das Original erzeugt das andere Ufer als Zwischenort und bucht insgesamt 75 Minuten. L8 bucht 15 Minuten und verortet die Lichtung direkt im Wald. Beide lehnen eine nicht gefragte Antwort zu Schritt 2 ab. Bei L8 entsteht dafür keine Teilwarnung. |
| Sedge M50 | Lester und beide Bough Spirits sind schon vor der Übernahme vorhanden. Alle drei buchen das Runenbuch und speichern, dass Lester bewaffnet ist. In diesem Zug beginnt kein Spielerkampf. Das belegt keine eigenständige Auflösung des Drittkampfs. |

### Was die tatsächlich gesendeten Notaufträge retten

**Grove M30** zeigt besonders deutlich, warum man die Übernahme prüfen muss. Nach beiden leeren Erstantworten ging derselbe Notauftrag an den Anbieter. Zwei unabhängige Antworten brachten Edric zur Mühle und legten Ada unter `npc.ada_tallow` neu an. Im alten Spiel erhielt das bereits bekannte Gänsemädchen `npc.goose_girl` diesen Namen. L4R setzte als Jungen hinter Ada den bereits bekannten Colby ein. Sein bisheriger Eintrag beschreibt einen Jungen bei der Arbeit in Marns Hof, die Verwandtschaft bleibt fraglich. L8R meldete ausdrücklich eine Tochter und einen Sohn. Der Fold stellte aber neben Ada das alte Gänsemädchen mit unveränderter Beschreibung „girl minding the geese at the mill bridge“ in die Szene. Es gibt keinen eigenen Eintrag für den Sohn am Ort. Das gemeldete Fährangebot scheiterte als unbekannte Zeile `offer_line`. Die identischen Folgeaufträge schließen das unterschiedliche Erstlimit als direkte Erklärung für diese Abweichung aus.

Die weiteren fünf Wiederholungen entfallen auf L4.

| Szene | Ergebnis der Notantwort |
|---|---|
| Cliff M54 | Ewan bleibt zurück, der Crawler steht am Ziel. Auch hier entsteht die zusätzliche ID für Dakin. Die Engine lehnt einen neu gemeldeten Korb im Spielerinventar ab. |
| Cliff M86 | Der Höhenweg wird zum Ort. Kein Faden zu Ewans Frage und kein neuer Angriff. |
| Hazel M32 | Eira, Reiher und Crawler sind am Ziel. Tafel, Kreide und Rolle fehlen. |
| Hazel M44 | Alle drei namentlichen Figuren, Kreidekasten, Wirtshaus und Treppe kommen an. Die Abschrift geht verloren. Zeile 2 nennt `npc.letia` als Besitzerin, Zeile 4 meldet genau diese Figur. Bei der Verarbeitung der Abschrift ist sie noch unbekannt. |
| Sedge M16 | Emeline und die drei Gegenstände kommen an. Gavin bleibt abwesend. Wie L8 entstehen 15 Minuten und ein Ort statt der 75 Minuten und zwei Orte im Original. |

## Wie viel die Reasoning-Einstellung ausmacht

Bei OFF für Hazel M44 wies der Endpunkt `reasoning_effort=none` mit HTTP 400 ab. Die Fehlermeldung bezeichnet Reasoning für diesen Endpunkt als verpflichtend. Dafür gibt es keinen Modelltext und keinen neuen Zustand.

Für MIN änderte sich am Originalauftrag ausschließlich `reasoning_effort` von `low` auf `minimal`. Der Median der gemeldeten Reasoning-Tokens über alle 16 Erstantworten lag bei 2.967 gegenüber 3.174 in L4. Bei sechs MIN-Anfragen waren erneut sämtliche 4.000 Ausgabetokens als Reasoning ausgewiesen. Es blieb jeweils kein sichtbarer Text. Die Engine verlangte für Cliff M54 und M86, Grove M30, Hazel M44 und M62 sowie Heath M32 eine Folgeantwort. Hier werden ausschließlich die Erstversuche verglichen. Der separate Durchgang mit MINR lag bei dieser Auswertung noch nicht vollständig vor.

Zehn MIN-Antworten wurden direkt übernommen, fünf davon mit fachlichen Ablehnungen. Die beiden Wächter in Ford M26 gelangen gemeinsam in die Szene, ohne zweiten Toten und ohne das Messer automatisch aus dem Inventar zu buchen. In Bach M20 ist der Reiher anwesend, die ausdrücklich nachgefolgte Wühlmaus fehlt trotz gemeldeter Position. Die alleinige Änderung der Reasoning-Einstellung ließ auch in dieser Stichprobe die Probleme mit der großen Natter, dem als `laborer` klassifizierten Räuber und der als Angriffsziel verfügbaren Stimme bestehen.
