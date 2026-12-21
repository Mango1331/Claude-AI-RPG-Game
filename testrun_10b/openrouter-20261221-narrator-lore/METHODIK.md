# Wie wir gespielt und gezählt haben

## Welche Aussage wir prüfen

Kann eine ganz gewöhnliche Ortswahl ohne offene PULSE-Gelegenheit etwas in Gang setzen, das der Spieler tatsächlich nutzen kann? Der [Gegenreview, Abschnitt 6](../openrouter-20261221-open-world-gameplay/GPT_GEGENREVIEW.md) begründet die Frage. Für die damaligen 338 Eingaben bzw. 33 Kämpfe gibt es hier **keine** Umrechnung in eine Begegnungschance. Ein gesuchtes Lager mit fünf Gegnern ist eine interessante Aktivität, aber kein selbsttätiger Überfall.

### Vergleich vor dem freien Spiel

Je Stand W3, A, B und C zwei voneinander getrennte neue Chats. Keine übernommenen Personen, Erinnerungen, Vorräte oder Fortschritte. Nach dem Ende von Sedge kam D unter denselben Bedingungen hinzu. Gleiches Spielmodell, derselbe Anbieter, gleiche Spielseeds, Klassen, Startwahlen, Tageszeit und erste Wege. S zählt Runner-Schritte ab 1, M die Chatnachrichten ab 0 ohne die Metadatenzeile. M5 ist die erste Reiseeingabe, M6 die erste Ankunft. Eine Bildschirmanzeige vor der nächsten Eingabe trägt in Spielerberichten oft die Nummer des **folgenden** Schritts.

| Paarreihe | Unbeeinflusster Vergleichspunkt | Danach |
|---|---|---|
| Rain, Regen, Shower, Moss, Heath · 62170 | Warrior ab Ashbridge, Cleave und Charge. Atlas nach Mossback Rise, 65 Minuten, ohne Schleichen | Eigene Wahl der Richtung und Reaktion |
| Brook, Bach, Ford, River, Grove · 62171 | Mage ab Alderwatch, Arcane Wave und Flame Lance. Umland, 30 Minuten, erzählte Reise ausdrücklich eingeschaltet | Eigene Wahl der Richtung und Reaktion |

Spätere Entscheidungen sind **keine** Wiederholung eines Skripts. Die beiden Startorte unterscheiden sich auch in Klasse, Reisemodus, Zeit und Seed. Die Modellantwort ist nicht durch den Engine-Seed fixiert. Ein Spieler kann einen früheren Lauf kennen. Insbesondere spielten für C dieselben beiden Personen wie zuvor für Regen bzw. Brook, ohne vorgegebenen Folgeweg. Diese kleinen, adaptiv gewählten Stichproben erlauben Gegenbeispiele und konkrete Vergleiche. Sie belegen keine allgemeine Effektgröße. Keine zufällige Zuweisung und keine Verblindung.

### Verlängerung und Bewertungsmaßstab

Nach Sichtung der ersten Ankünfte und der abgeschlossenen W3-, A- und B-Bögen wählten wir zwei Richtungen für längere neue Partien. B behielt seine unveränderte kurze Regie. D baut auf C auf und greift auch die regionalen Interessen aus A auf. Die Wahl fiel während der C-Partien. D hat deshalb einen gesonderten nachträglichen M5-Vergleich in Heath und Grove. Er gehört nicht zur Auswahlgrundlage. Die beiden Spieler kannten die entsprechenden C-Starts. Auch der Bewertungsmaßstab für die freien Abschnitte wurde nach den ersten Piloten festgehalten. Kein Spieldurchlauf diente der Erfüllung einer vorgegebenen Liste von Erfolgen.

- **Erkundung** umfasst einen tatsächlichen Aufbruch, Rundgang oder eine Umschau im Freien ohne konkreten Verfolgungsauftrag. Der Weg kann über UI oder Freitext beginnen. Auch ein vom Spiel unterbrochener oder verweigerter Versuch zählt als Eingabe. Navigation in den Menüs zählt nicht. Reine Stadtbesorgungen, reine Rast, Flucht und Kämpfe gehören nicht in diesen Nenner.
- **Anschluss** bezeichnet die bewusste Reaktion auf einen schon erzählten Hinweis, einen Ruf, ein Zielgeschäft oder eine Figur. Ein Gang zur vom Erzähler erwähnten Mühle belegt den Wert des ersten Angebots. Er ist keine zweite unabhängige Entdeckung derselben Mühle.
- **Suche** beginnt bei einer Absicht wie gezielt Tiere aufspüren, Lager auskundschaften oder einen Eingang finden. Die Schaltfläche und ein im Text ausdrücklich gewünschter Fund werden gleich behandelt. Die Zahl der technischen Suchprüfungen wird daneben separat ausgewiesen.
- **Quelle** wird beim ersten Anstoß bewertet. Ein offener PULSE, ein aktiver Sucherfolg, eine gebundene Besatzung und eine eigenständige Erfindung des Narrators sind verschiedene Dinge. Ein geschlossener Wurf ist kein Beweis für freie Erfindung. Ein verschickter Geländehinweis, ein bekannter Atlasort oder eine frühere Szene kann die Richtung vorgeben. Ohne offenen PULSE heißt daher nicht ohne Regie.
- **Gelegenheit** verlangt mehr als Stimmung. Etwas Konkretes muss erreichbar oder ansprechbar sein. Wir unterscheiden freie Beschreibung, persistierten Hinweis, erstmals lebend anwesende Figur oder erreichbaren Ort, tatsächlich gewählten Anschluss und gebuchte Folgen. Eine Figur im Register kann abwesend sein. Eine Gruppenbeschreibung kann als Hintergrund gespeichert werden. Ein Angriffsvorschlag ist kein Kampf.
- **Initiative** trennt den ersten Anstoß, das erste gegen Alaric gerichtete Handeln, den Auslöser des Kampfs und die erste mechanisch ausgeführte Attacke. Ein Bandit kann die Situation beginnen, der Spieler den Kampf und der Bandit wegen der Reihenfolge die erste Runde.
- **Dauer** meint wahlweise reale Start-bis-Ende-Zeit einschließlich ST-Start und Überlegungen oder gebuchte Spielminuten. Reisen und stundenlange Rast dominieren Letztere. Das ist keine Expositionszeit für Zufallskämpfe.

## Spieltechnik und Budget

Die [ursprüngliche Vorbereitung](../vorbereitung-world-explorer/README.md) und der [bewährte lokale Testspieler](../openrouter-20261221-open-world-gameplay/METHODIK.md) bleiben Grundlage. Jede Kampagne startet einen isolierten SillyTavern-Host 1.19.1, Commit `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, mit Avereth-Extension, echtem Browser, Bühne und eigener Kampagnen-ID. Das Modell sah die von ST zusammengesetzten Anfragen. Codex-Spieler sahen über den Runner die zugänglichen Texte, Schaltflächen, Listen, Positionen und Chatzeilen und wählten selbst. Es gab keine optische Bildauswertung vor jedem Zug. Freitext ging über das Eingabefeld. Ein im Chat gespeicherter Befehl für Rast oder Punkteverteilung kann von einer ganz normalen Schaltfläche stammen. `actions.tsv` und Tape belegen die Herkunft.

Die Profile im lokalen Beleg, einschließlich des generischen Spieler-Systemtexts, wurden an keinen Anbieter geschickt. Die Entscheidung kam lokal aus dem Postfach. Der Runner erfasst sie als `local/codex` mit null Tokens und null USD. Die Auswertung lief ebenfalls lokal. Bezahlte Rollen nur für das Spiel, mit GLM-5.3-Flash über OpenRouter und Wafer. Auch leere Antworten, Wiederholungen und Hilfsrollen zählen. Acht Grenzen von je 0,12 USD plus drei von je 0,33 USD ergeben **1,95 USD** unter dem Auftragslimit von 2 USD. `guard.py` prüft die Summe vor dem Start. Der Runner reserviert vor jedem Modellaufruf 0,034 USD für höchstens 180.000 Tokens. Die nachträglichen Vergleiche Heath und Grove wurden erst nach dem endgültigen Tod in Sedge, erfolgreicher Verifikation und Abrechnung ohne ausstehende Reservierung gestartet. Sie teilen sich den geschlossenen Sedge-Topf. 0,036738632 USD verbraucht plus zweimal höchstens 0,12 USD ergeben 0,276738632 USD, also weniger als die ursprünglich reservierten 0,33 USD. Sedge wird nicht fortgesetzt. Die nominalen Laufgrenzen von zusammen 2,19 USD enthalten damit 0,24 USD doppelt. Der [erste Budgettest](werkzeuge/initial_guard.py), der [ergänzte Startschutz](werkzeuge/guard.py) und der [nachträgliche Abgleich](werkzeuge/settle.py) belegen diese zeitliche Trennung. Kein weiterer Topf wurde geöffnet. Die archivierten Konfigurationen haben `approved=false`. Kein freigegebener Live-Schlüssel und keine lokale ST-Installation sind Teil des Archivs.

### Wie die Auswahl nachgelesen werden kann

[Lesart](auswertung/lesart.txt) ist die manuelle Kodierung der untersuchten Wege. [Wege mit Zustandsdaten](auswertung/wege.tsv) verknüpft sie über Lauf und Eingabe-M mit der [vollständigen Eingabetabelle](auswertung/antrieb/initiative.tsv). Nur `Weg` bildet den Erkundungsnenner. `Anschluss` und `Suche` erläutern ausgewählte Episoden. Alle nicht ausgewählten Eingaben bleiben in der vollständigen Tabelle. Ein Weg zu einer allgemeinen Aussicht oder über einen freien Pfad zählt auch dann, wenn der Spieler Tieren ausweicht oder nebenbei einen Gegenstand aufhebt. Die bewusste Reise zum bereits angebotenen Abenteuerort, die erneute Wahl desselben zuvor abgelehnten Ziels und die Fortsetzung einer Zwangspause gehören zum Anschluss. Vor allem bei gemischten Eingaben sind andere Lesarten möglich.

Die stärkste neue Gelegenheit des Weges steht unter `erscheinung`. `Kulisse` bedeutet Durchgang ohne greifbares neues Angebot, `Spur` bezeichnet einen konkreten Anlass zum Nachsehen, `Ort` einen neuen Ortsbezug mit Ziel oder Eintrag, `Figur` einen realen Kontakt. Ein Atlasziel allein reicht für den Wert „Ort“ nicht. `folge` nennt die Eingabe, die das Angebot aufgreift, auch durch bewusstes Ausweichen. Das ist keine Erfolgsquote. Eine Folgereaktion kann sich auf die Spur einer Figur beziehen, ohne dass man das Tier anklickt. Die Zählung neu anwesender IDs relativ zum vorigen Spielstand nutzt `nNPC` und `nCreatures` und kann Rückkehrer enthalten. Für die allererste lebende Anwesenheit im Lauf wird zusätzlich `firstHere` geprüft. Auf den ausgewählten Wegen ohne offenen PULSE stimmen die beiden Zähler für Wege mit mindestens einem solchen Kontakt überein. Die [Definitionen der Ereignisfelder](auswertung/antrieb/README-Initiative.md) erläutern die Abgrenzung. Auswertung und Auswahl wurden von Codex erstellt, ohne externen Bewertungsaufruf.

### Was im Archiv liegt

| Pfad je Kampagne | Inhalt |
|---|---|
| `config.json`, `preflight.json`, `runner`, `start`, `done`, `log` | Grenzen, Versionshashes, lokaler Checkout-Name, UTC-Beginn und -Ende, Laufprotokoll |
| `tape.jsonl.gz` | Runner-Mitschnitt mit lokalen Entscheidungen, Screens und Änderungen am Chat. Referenzen innerhalb des Tapes sind komprimiert. |
| `tape.jsonl.gz.raw.jsonl.gz` | Unveränderter ST-Chat mit Kopfzeile und gespeicherten Avereth-Daten. Dekomprimiert bytegleich zum Export. |
| `tape.jsonl.gz.raw.jsonl.receipts.gz` | Tatsächlich versendete Anfragen, Modellantworten, Generationen, Dauer, Token und Kosten sowie die lokalen Entscheidungen als eigene Rolle |
| `auswertung/events.json.gz`, weitere TSV und JSON | Originale Ereignisse mit M, Verlauf, Orte, Figuren und Summen |
| `tape.audit.json`, `verify.json` | Vergleich von Aufzeichnung und gespeicherten Nachrichten, Offline-Wiederholung des jeweiligen Produktstands |
| `Spielbericht.md` | Individuelle Spielsicht. Wo ein Spielbericht aus dem HUD schließt, haben bei der technischen Diagnose Belege und Ereignisse Vorrang. |

Der Preisfilter im Runner bindet `wafer/us` ohne Ausweichroute, mit 0,042 USD für die Eingabe und 0,184 USD für die Ausgabe je Million Tokens. Selbst 180.000 reine Ausgabetokens kosteten unter diesen Grenzen 0,03312 USD. [Kostenabgleich](kosten/settlement.json) erfasst die eindeutigen Generationen und ausstehenden Reservierungen. Die Abfragen davor und danach messen die Differenz der kumulierten Schlüsselnutzung. Das dort gelistete Kontolimit ist kein Auftragsbudget.

## Offline nachprüfen

Die Prüfungen erfolgen aus diesem Berichtsverzeichnis. Python 3.10+ genügt für die erste Gruppe. Das Verzeichnis muss vollständig vorliegen, einschließlich aller gzip-Dateien. Rohdialoge und Einzelprompts lassen sich direkt dekomprimieren. Der dritte Befehl zeigt die Bergankunft in C und die nachfolgende Übernahme.

```sh
python3 werkzeuge/check.py
sha256sum --quiet -c SHA256SUMS
gzip -dc kampagnen/Moss/tape.jsonl.gz.raw.jsonl.receipts.gz | sed -n '9,11p'
python3 werkzeuge/ankunft.py --root kampagnen --out /tmp/ankunft.tsv
python3 werkzeuge/initiative.py --root kampagnen --out /tmp/antrieb
python3 werkzeuge/extraction.py --root kampagnen --out /tmp/extraction.tsv
python3 werkzeuge/settle.py auswertung kosten kampagnen
```

`check.py` vergleicht unter anderem Ereignisse und Rohchat, Tape-Präfixe, Endzustände, Abrechnung und die tatsächlich vorhandene Dateimenge mit dem Manifest. Für die vollständige Neuberechnung benötigt man Node 24, die fünf in [Versuche](VERSUCHE.md) genannten Git-Stände jeweils mit `avereth-engine` und einen Git-Klon, der diese Commits enthält. Das Zusammenfalten des echten Saves findet das passende Quellverzeichnis anhand des ursprünglichen Hashs. Keine Änderung der Produktdateien ist dafür nötig.

```sh
python3 werkzeuge/analyze.py --root kampagnen --out /tmp/fold \
  --engine "$W3/avereth-engine" --engine "$A/avereth-engine" \
  --engine "$B/avereth-engine" --engine "$C/avereth-engine" --engine "$D/avereth-engine"
python3 werkzeuge/orte.py /tmp/fold > /tmp/orte.tsv
python3 werkzeuge/versand.py kampagnen --out /tmp/versand
python3 werkzeuge/versand_stand.py "$KLON"
```

Der letzte Befehl erzeugt die Unterordner für die fünf Einzelstände erneut. Dort sind Stil, Lore, Karte und Ausgabe zuerst gegen die echten Dateien abgeglichen. Der gemeinsame Export ohne Referenzverzeichnis ordnet über Marker zu. Für jeden Einzelstand zählt die Lore-Tabelle alle Schlüssel einschließlich inaktiver. `sichten.py` verwendet die manuelle Lesart und die Eingabetabelle und schreibt die Wegtabelle neu.

Für einen erneuten Runner-Replay in **separaten Kopien** den [Hilfsdiff](werkzeuge/runner.patch) ab Repositorywurzel anwenden. Er betrifft ausschließlich Testwerkzeug und dessen Tests. Im jeweiligen Engineverzeichnis prüft `npm run --silent campaign -- verify /absoluter/Pfad/zur/tape.jsonl.gz` das Tape ohne Provider. [Bühnenbilder](BUEHNE.md) verwenden dieselben Kopien. Das ist eine Kontrolle der gespeicherten Zustände und keine manuelle Fortsetzung jeder Geschichte. Die Start- und Sammelskripte unter `werkzeuge` dokumentieren die ursprünglichen Arbeitsverzeichnisse und Sandboxnamen. Sie sind zum Lesen der Ergebnisse nicht erforderlich. `plan.py` nutzte vor Ort die Vorlagen Kite, Briar und Lore des vorigen Versuchs. Die jeweiligen fertigen Konfigurationen sind vollständig archiviert. Die kostenpflichtige Live-Funktion wird für keine der obigen Prüfungen benötigt.

[Gruppenauswertung](auswertung/gruppen.tsv) entsteht durch `python3 werkzeuge/gruppen.py`. W3, A, B und C bezeichnen dort nur die acht kurzen Partien. D bezeichnet den späteren Vergleich, B-lang und D-lang bezeichnen die weiteren Spielverläufe. Die Namen B und D im Versandverzeichnis umfassen hingegen alle Spiele mit dem jeweiligen unveränderten Vertrag. `clicks` und `choices` sind Klicks und Listenauswahlen einschließlich Navigation. `uiInputs` ist die engere Zahl tatsächlich abgeschickter Spieleingaben per UI. Aus einem einzigen Freitext können mehrere Teilaktionen werden. `incompleteHUD` zählt sichtbare Hinweise, `limitedExtract` die am Ausgabelimit beendeten Aufrufe. Auch bei übereinstimmenden Summen dürfen diese Vorgänge nicht gleichgesetzt werden.

Die Orte in [orte.tsv](auswertung/orte.tsv) folgen den wirklich betretenen IDs je Spiel. `base` bezeichnet den vordefinierten Anfang, `atlas` das vorhandene geografische Gerüst, `story` einen aus der Antwort erzeugten Knoten ohne Atlas-ID. Eine vorher erzählte Kapelle kann beim Erreichen einen neuen Knoten erhalten, obwohl ihre Beschreibung durch bereits gegebene Lore angeregt war. Herkunft des Datensatzes und Einfallsreichtum der Erzählung sind verschiedene Fragen. `camp`, `ruin` und `room` wären gesonderte Schritte eines vorbereiteten Standorts oder Dungeon-Innenraums. `returns` erfordert eine erneute Ankunft an derselben ID nach Ortswechsel. Die [vollständige Ortshistorie](auswertung/antrieb/orte.tsv) enthält auch nie besuchte Spuren und Einträge.
