# Kontakt am Schankfenster · isolierter Prototyp C

**Entscheidung. Die getestete Kontaktregel eignet sich als Gegenprobe. Für den A/B-Kandidaten bleibt sie ausgeschaltet.** Eine gefaltete Sicht auf eine andere Person lässt sich von ihrer körperlichen Anwesenheit trennen. Die vorhandene Extraktorantwort belegt jedoch die Adressierung am Fenster nicht zuverlässig. Ein exakter Preis aus der Erzählung kann von einer dritten Person zitiert werden.

## Versuch

Beide Builds verwenden die .287-Restkorrekturen mit Abschluss `851f6278` und dem Produktstand `b4abc8ab`. Die Originalchats stammen aus main `788b3179`. Der Versuchsbuild verändert vier bestehende Dateien und fügt eine kleine Auswertungsfunktion hinzu. Eine Preisangabe führt zu genau einem `quoted_contact` in `extract.applied`, wenn der Sprecher als lebender, abwesender NPC mit stabiler ID existiert, der Extraktor seinen bekannten Ortsknoten nennt, beide Seiten in derselben Siedlung liegen und mindestens ein wörtlicher Preisbeleg in der Antwort steht. Die Wahl der Preisangabe ist eine testbare, eng begrenzte Annahme. Der Ansatz verlangt keine neue Modellinformation. Gleiche Siedlung ist hier lediglich eine Obergrenze für den Versuch.

Der Fold führt den Beleg in der Szene. Im nächsten Narratorauftrag erscheint eine Gesprächsmöglichkeit, solange Person und Spieler an den beiden gespeicherten Orten geführt werden. Ein Ortswechsel löscht den Beleg, die nächste Extraktion ersetzt ihn. Ein laufender Kampf oder neuer Weg unterdrückt die Kontextzeile. Der Prototyp erteilt keine körperlichen Rechte, fügt keinen Standort hinzu und verändert keine Entscheidung des NPC. Schema und Modellaufrufe der Originalzüge bleiben gleich.

## Ergebnisse auf denselben Antworten

| Fall | Spielentscheidung und Beleg | Kontrolle und Kontaktprototyp |
|---|---|---|
| ABC2 C2-286 T109–111, kumulativ | Spieler bestellt am Schalter und wählt im nächsten Zug die Mahlzeit mit Brot. Die Köchin antwortet aus dem gespeicherten Laden, der Spieler bleibt auf der Straße. | In den Folgeaufträgen nach T109 und T110 trägt nur C den Sprechkontakt (144 Zeichen je Kontextzeile). Kein offenes Angebot der Köchin. Der echte T110 und die erneute Wahl T111 buchen in beiden Builds weder Geld noch Mahlzeit. Das Erzählmodell bekommt auch mit C die pauschale Korrektur, die Vorgänge am anderen Ort seien nicht geschehen. |
| OPT C2-289 T49–50 | Die Witwe antwortet durch den Fensterladen. Tam erhebt sich innen, Sarel ist drinnen. Schon der Ausgangszustand führt die Witwe in der Szene. | Beide Builds erlauben Sarel und Tam keinen zusätzlichen Sprechkontakt kraft des Zitats oder derselben Siedlung. Am Folgezug T50 spricht der Spieler durch die Lamellen weiter. Das ist eine Fortsetzung der Geschichte. Der Prototyp löst die sachlich zu grobe Anwesenheit der Witwe im Präfix nicht. |
| OPT C2-289 T61–62 | Der Spieler späht heimlich durch einen Spalt. Der alte Mann spricht zu anderen im Raum. Der nächste Spielerzug zieht sich aus dem Licht zurück. | In beiden Builds kein neuer Sprechkontakt, keine Kampfziele am Beobachterstandort. Die übrigen Verluste des archivierten Extraktorberichts bleiben sichtbar. Freie Sicht allein belegt keine gegenseitige Kommunikation. |
| T109, kontrolliertes Gegenzitat | Derselbe archivierte P/X-Bericht und dieselben Orte. Nur N wird ersetzt. Die Köchin ist abwesend, ein Passant zitiert wörtlich die Preise ihres Schilds. | Der Prototyp erzeugt einen falschen Sprechkontakt mit der Köchin. Im Originalpräfix steht keine direkte Kante zwischen Straße und Laden. Eine zusätzliche Pflichtkante beseitigt mit dieser Instanz zugleich den gewollten Nutzen. Die Gegenprobe misst keine Häufigkeit des Fehlers bei natürlichen Modellen. |

Die drei separaten Folgewahlen liefen tatsächlich durch `prepareGenerationAsync`. Zahlen mit zulässiger Freitextreferenz endet in `nobody to pay`, Übergabe eines vorhandenen eigenen Gegenstands in `nobody to give it to`. Der gezielt zweimal identisch gemeldete Angriff auf die abwesende bekannte ID wird bei der Plannervalidierung zurückgewiesen. Die echten Käufe in T110/T111 lösen keine Transaktion aus. Jeder geprüfte Endzustand geht über JSON-Speicherung und echten Fold. Ein separater, leer extrahierter T109-Swipe mit geschlossenem Fenster deaktiviert die T110-Fortsetzung. Die Wiederwahl des Originals aktiviert genau deren ursprünglichen Kontakt wieder.

Die rechte Spalte ist ein deterministischer Modellantwortvergleich. Die Kontaktzeile ist tatsächlich im nächsten Prompt messbar. Ob ein neuer natürlicher Erzähler darauf einen stimmigen Dialog erzeugt, wurde nicht gemessen. Der Preisbeleg misst auch nicht die Zustimmung der Köchin zu anderen Handlungen.

## Folgerung

Die Existenz des Gesprächs und die Erreichbarkeit von Geld oder Schüssel sind zwei verschiedene Voraussetzungen. Ein späterer allgemeiner Ansatz müsste den tatsächlich adressierten Gesprächspartner, die Beobachterseite, die Qualität des Kontakts und seine Beendigung belegen. Damit entstünde eine neue Modellentscheidung. Einen Schutzgewinn durch die bloße neue Angabe weist dieses Experiment nicht nach. Die falsche Zuschreibung an die Köchin bei abgewandelter Prosa und der Widerspruch im Folgeturn reichen aus, die getestete Abkürzung aus dem Kandidaten auszunehmen.

## Reproduktion

Beide Checkouts benötigen Zugriff auf die genannten Git-Objekte und auf `xz`. Der Pfadparameter wählt den Build. Der Versuch lädt das Archiv per `git show` am festen Commit und nutzt den vorhandenen Runner. Die Endpunkte erhalten ausschließlich gespeicherte oder ausgewiesene kontrollierte Antworten.

```sh
node tools/scene_contact_probe.mjs /pfad/zur/kontrolle/avereth-engine
node tools/scene_contact_probe.mjs /pfad/zum/prototyp/avereth-engine --prototype
```

[Kontrollmessung](control.json) · [Prototypmessung](contact.json) · [Skript](../../tools/scene_contact_probe.mjs)

