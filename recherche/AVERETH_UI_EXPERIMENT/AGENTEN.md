# Spielproben der Agenten

[Arbeitsstand und Aufteilung](START.md) · [Stand der Gesamtprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine) · [Auftrag](../AVERETH_UI_EXPERIMENT_MASTER_AUFTRAG.md)

Acht Codex-Agenten arbeiteten in getrennten Modulen oder als Prüfer. Die folgenden Berichte fassen ihre tatsächlichen Beobachtungen und die Nachproben des Lead zusammen. Sechs Spezialisten begleiteten die Entwicklung. Der Kritiker hatte keinen eigenen Produktbereich. Ein weiterer Prüfer untersuchte gezielt Kampfausgänge. Das sind technische und qualitative Stichproben. Persönliche Spielerurteile und externe Gegenreviews stehen noch aus.

Die Spielproben liefen in getrennten markierten Installationen von SillyTavern 1.19.1 mit Chromium und lokalem Testserver. Bei der letzten Probe lief nur die Ergebniskomponente in Chromium. Ausgangsstände sind Kopien gebündelter Historien. „Präfix 83“ verwendet die ersten 83 Nachrichten einschließlich Begrüßung. Die folgenden Klicks und Eingaben lösen neue .290-Buchungen aus. Der Testserver liefert dafür vereinbarte Pläne, Erzählungen und Auswertungen. Die Proben stammen aus unterschiedlichen Integrationsständen. Sie ergeben zusammen keine lückenlose Kampagne.

## atlas · Entdecken

**Frage.** Lässt sich ein Auftrag aus einem langen Verlauf wiederfinden und ohne versehentliche Reise erkunden?

- User30, Präfix 199. In Hart & Hide zuerst Umgebung, Verlauf, Wege und Umland öffnen. Beide Unterorte der Furt aufrufen, „leat“ suchen, Enter drücken und über „Mein Ort“ zurück. Kupferstich und Sternenkarte umschalten. Bei 760 × 740 bleiben der Atlas und seine Navigation erreichbar.
- Bei 199 Nachrichten und 1.742 Ereignissen bleiben Betrachten und Reiseentwurf ohne Buchung. Senden führt mit genau einem Zug zur Gilde. Im Dungeon von Präfix 89 zeigen vier bekannte Räume den belegten Ausschnitt. Über den Auftragsbezug öffnet sich die passende Karte. 11 von 11 Hostprüfungen erfolgreich.
- Ein zusätzlicher verdeckter Raum, ein Weg, eine Falle, eine fremde Stadt und eine verborgene Person änderten in der Chromium-Gegenprobe das Atlas-DOM nicht. Der Test der [Ortsprojektion](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine/tests/ui/stage_atlas.test.js) prüft auch den Umfang der angebotenen Wege.
- **Eindruck und Folge.** Der helle Stich macht die Ortszeichen schnell unterscheidbar. Die dunkle Fassung war bei Nacht angenehmer. Die Kreisradien der kleinen Ansicht wurden nach überlappenden Zielen angepasst. Zwei fast gleiche Figuren in Hart & Hide sowie wiederholte Berufsbezeichnungen erschwerten die Zuordnung. Zusätzliche Gastmotive und getrennte Zeilen für Funktion und Namen helfen. Rollenbilder können der Beschreibung weiterhin widersprechen.

**Getrennter Ortsbefund.** In `user30_288.json.gz` liegt `scene.at` nach 65 Nachrichten auf `loc.alderwatch.my_room`, `lodging.at` auf `loc.alderwatch.the_mitre_and_key`. Beide haben `parent = loc.alderwatch`, auch nach 199 Nachrichten. Das Mietverhältnis liefert keine autoritative neue Ortskante. Der Atlas zeigt die gespeicherte Zuordnung. Eine Bereinigung historischer Weltzustände bleibt eine eigene Fachfrage.

## combat · Taktik mit zwei Flanken

**Erwartung.** Zwei Zielzugänge sollen denselben Zug vorbereiten. Ein neuer Teilnehmer gehört bereits vor der Erzählung in die Bilanz.

Die [G20-Integration](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine/tools/st_live/stage_combat.mjs) ergänzt User22, Präfix 27, für die Probe um weitere Figuren. Die Zusätze sind Testdaten. Die Folgeereignisse stammen aus der .290-Engine.

1. In der Begegnung mit zwei Goblin Lookouts die bisher außenstehende Rita angreifen. Die gebuchte Bilanz verzeichnet Rita und das neue Gruppenmitglied Dole je einmal vor Flame Lance. Die Kosten betragen 16 MP. Die Erzählung wartet noch.
2. Getrennter Ausgang mit Hild und Dole. Nach links zu A gehen, die feste Fläche ENGAGED wählen und den Entwurf prüfen. Die Welle kostet 14 MP. Hild sprintet, B behält fünf HP. Nach dem Neuladen ist derselbe Kampf in Runde drei aktiv.
3. B als mitwandernden Anker wählen. Die weitere Welle verbraucht 14 MP. Die Begegnung endet mit 165 EP. Alle fünf Hostprüfungen einschließlich der Fehlerkontrollen erfolgreich.

**Folge.** Die Aufteilung nach Seiten und die Unterscheidung zwischen festem Band und Anker bleiben. Im kleinen Fenster kann der Kampf innen scrollen. Nach dem Sieg blieben erledigte Gegner zunächst aufrecht stehen. Der Figurenstatus berücksichtigt nun den bereits vorliegenden Lebensstatus.

## books · Charakter und zweiter Taktikzugang

- **Punkte.** In `s10_charakter`, Präfix 83, zweimal Verstand und einmal Zähigkeit erhöhen. Abbrechen lässt die Verteilung offen. Wiederholen und die Bestätigung doppelt anklicken. Ein `#assign VIT 1 INT 2` ergibt zwei `stat.assigned`, 83 → 85 Nachrichten, zehn → sieben freie Punkte, VIT 25 → 26 und INT 46 → 48. HP 224 und MP 401 bleiben gleich. Kein `turn.begun`. Das Vorschaufenster macht die Folgen vor der Bestätigung sichtbar.
- **Entscheidung und Inventar.** In weiteren Kopien die angebotene Entwicklung „Spellweaver's Insight“ wählen. Es folgen `class.evolved` und `decision.closed`. Die Probe im Inventar übergibt vier Gegenstände an Ossen.
- **Fremdprobe Kampf.** In `s07_kampf`, Präfix 81, Flame Lance per Tastatur fokussieren und mit Enter auswählen. Den Ossuary Lord anklicken. Noch 81 Nachrichten, 829 Ereignisse und 415 MP. Einmal senden ergibt 83 Nachrichten, 856 Ereignisse, 401 MP und 224 HP. Kampf und Dungeon sind abgeschlossen, zwei Stufenaufstiege sowie das Entwicklungsangebot sind verbucht.
- **Folge.** Der Knopf zeigte dort zuerst den Grundpreis 16, der Entwurf den gültigen Preis 14. Jetzt zeigt die Auswahl den effektiven Preis der Engine. Die Abweichung ist als Regression festgehalten. Für die spätere Attributkorrektur vergleicht der [Vorschautest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine/tests/ui/stage_books.test.js) die Werte mit der echten Verarbeitung und prüft den unveränderten Eingangszustand.

**Erneute ST-Probe am Kandidaten d137b9ba.** 10/10 mit Abgleich der installierten Befehls- und Buchdateien. Maximalwerte in der Vorschau für HP 285 → 290, MP 472 → 488. Die aktuellen 224 HP, 401 MP und 100 STA bleiben bei 856 → 858 Ereignissen erhalten. Nach dem Neuladen stimmen auch Zustand und Revision überein. Kein Modellaufruf. Bei 760 × 740 passt der Bogen ohne horizontalen Überlauf in das 553 Pixel hohe Buch.

## guild · Aufträge, Reise und Einkauf

**Frage.** Sind Annahme, Weg, Fortschritt, Auszahlung und Ware über wenige gezielte Aktionen erreichbar?

| Ausgang | Bedienung | Beobachtung |
|---|---|---|
| Stadt, 15 Nachrichten | Auftragskarte, „Im Atlas“, Mossback Warrens, „Zum Tor“ | Vor Senden bleiben 86 Ereignisse und Revision `18aa4dc0`. Danach ein Zug, 17 Nachrichten, 100 Ereignisse, Ziel erreicht. |
| Gilde, 13 Nachrichten | Aushang öffnen und annehmen | 15 Nachrichten und ein verbindlicher Zug. |
| Gilde, 67 Nachrichten | Abgabebereiten Auftrag abschließen | 44 → 224 Gold, 900 EP, 69 Nachrichten. |
| Wirt, 77 Nachrichten | Ware und Menge wählen, Preis prüfen, verbindlich kaufen | 149 → 141 Gold und 79 Nachrichten. |

Die Fälle beginnen jeweils an eigenen gespeicherten Zuständen. Beim ersten Agentenlauf störte ein Speicherkonflikt beim Einstieg. Die wiederholte Hostprobe des Lead ergab 9/9 einschließlich Auftragsbuch und Fehlerkontrollen. Die Auftragskarte bleibt im direkten Zugriff. „Alle“ bezieht sich auf eine endliche verfügbare Menge. Ein unbegrenztes Angebot hat keinen erfundenen Gesamtbestand. Ein bekannter Zahlbetrag lässt sich so vom noch offenen Gegenangebot unterscheiden.

## visibility · Spielerwissen

Aus `s08_handel` wurden Varianten mit unbekannten Eigennamen, privaten Rollen und verborgenen Personen erzeugt. Vier echte Ansichten wurden einschließlich Titel, zugänglicher Attribute und SVG verglichen. Zusätzliche Geheimnisse sollten weder Form noch Inhalt verändern. Erst `knowledge.gained` machte die geprüfte Berufsangabe sichtbar. 5/5 Hostprüfungen, keine zusätzliche Modellanfrage. Im [Gegentest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine/tests/ui/stage_visibility.test.js) bleibt auch ein unsichtbarer Handelspartner gesperrt. Abwesende Gruppenmitglieder zeigen ihre letzte Beobachtung. Die autoritative Prüfung der Aktion arbeitet weiter auf dem vollständigen Zustand.

## sandbox · Host und Revision

Der [Bühnendurchlauf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine/tools/st_live/stage_journey.mjs) kombiniert die Erschaffung, Freitext, direkte Zielwahl, zusätzlichen Rollenspieltext, Doppelklick, getrennt angehaltene Erzählung und Auswertung, Überspringen, erneutes Senden bei offenem Abgleich, Swipe, Neugenerierung, Stopp, native Bearbeitung, Neuladen und Rückweg. Der Agent prüfte die eingebettete Oberfläche am installierten Host. Die Bilanz zeigte den Abzug von 72 auf 56 MP schon während der blockierten Antwort. Das Überspringen änderte keine Ereignisse.

Zwei reale Probleme in der ersten Integration waren die zusammenfallende Dokumenthöhe bei schmalem ST-Fenster und die weiterhin intern umbrochene Erzählung beim Einklappen. Das Dokument erhält nun bei aktiver Bühne eine definierte Höhe. Der verborgene Chat behält seine normale Breite und ist für Eingaben gesperrt. Das Ausklappen verwendet weiter denselben Verlauf.

## critic · Freie Sitzung ohne Modulentwicklung

Bei 760 × 850 in Hart & Hide beginnen. Den begonnenen Text beim Wechsel der Lesefläche und des Atlas erhalten, zur Gilde navigieren, den Entwurf entfernen und erneut wählen. Mit Umschalt+Enter eine zweite Zeile ergänzen, dann Enter. Der Prüfer verglich den Text, den gebuchten Zug und anschließend die Rast.

| Zustand | Nachrichten | Ereignisse | Revision | Weltzeit |
|---|---:|---:|---|---|
| Eingang bis einschließlich zweizeiligem Entwurf | 199 | 1.742 | `bc03705c` | 09:15 |
| Nach einem Zug zur Gilde | 201 | 1.755 | `de3a617c` | 09:30 |
| Nach `#rest 30` | 203 | 1.762 | `390742a8` | 10:00 |

558 Gold, keine Faltungsfehler. Für die Rast war kein weiterer Modellaufruf nötig. Die Karte half beim Wechsel zwischen Reise und Erzählung. Der Prüfer musste in der kleinen Werkzeugfläche erst zur Rast scrollen. Wiederholte Status- und Medienhinweise beanspruchten Platz. Im Anschluss wurden die doppelten Hinweise in dieser Ansicht reduziert, der Avatar verkleinert und der Fokus nach „Entfernen“ zur Eingabe zurückgeführt. Bei der Nachprobe an 760 × 640 war die Rast direkt sichtbar. Ein vorhandener Text hielt den verbindlichen Start gesperrt.

## outcomes · Kampfausgänge und freiwillige Hilfe

Der zusätzliche Agent prüfte die Ergebniskomponente und die Faltung mit dem .290-Kern an `a13ab5a1`. Der Lead hat die sechs Fälle am Kandidaten `d137b9ba` wiederholt. [Ausführbare Gegenprobe](ausgaenge.mjs) aus dem Ordner `avereth-engine` mit Node, Playwright und `CHROMIUM=/pfad/zum/browser node /pfad/zu/ausgaenge.mjs`. Die Laufzeit lädt nur Dateien aus dem Checkout. Präfixe 97 und 101 von User29 stammen aus .287. Die Eingaben und Zusatzfigur Hild sind vorgegeben.

- Flucht gelang mit Wurf 48 bei Chance 70. Neun Wartezüge ab dem gleichen Präfix führten beim letzten Treffer von zwei auf null HP und zum Tod. Eine alternative Folge zweier NPC-Absichten führte zur Kapitulation beider Goblins und zum Sieg mit null EP.
- Hild trat freiwillig als Helferin bei und sprintete von −1 über 0 nach +1. Die Folgeäste prüften den Rückzug und den Seitenwechsel. Im zweiten Ast fiel Alaric von 95 auf 78 HP.
- Sechs Bilanzen, 38 animierte Statusmeldungen und elf zusätzlich animierte Miniaturen bei Wegen oder Treffern. Bei abgeschalteter Bewegung blieben sämtliche Zeilen und Überschriften gleich. Für Flucht und Aufgabe gibt es Text und Status ohne erfundenen Weg. Geprüft wurde die Ergebniskomponente ohne komplettes Kampffeld und ohne ST.

## Nachlauf des Lead und Import des Kritikers

Nach der ersten Gesamtprüfung hat der Kritiker die drei unveränderten Importdateien mit ST-Dateifeldern eingelesen. In der Testinstallation wurden Weltinfo und Preset zur Unterscheidung mit Dateinamenszusätzen versehen. Alle 14 Prüfungen bestanden. Nach dem Wechsel zur importierten Weltinfo waren 75 Einträge geladen. Beim manuellen Speichern der Karte änderte ST nur die Zeilenenden. Der Text der Begrüßung und des Vertrags blieb erhalten.

Die beiden Tests zur schnellen Wiederholung betrafen unterschiedliche Ursachen. Im Handelsfall änderte der Test selbst die Markierung eines Knopfs. In der Bühne belegten „Neu“ und der danach sichtbare Stopp denselben Klickbereich. Der Lead hat die Position des Stoppknopfs korrigiert und den tatsächlichen Abbruch der lokalen Verbindung in der [Bühnenprobe am Auslieferungsstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e056ebac3832e01deed14cee914f9aea30adcc6b/avereth-engine/tools/st_live/stage_journey.mjs) gemessen. 45/45, dazu 5/5 in der [gesonderten Abbruchprobe](stopp.mjs). Diese Probe aus dem Produktordner mit den gleichen Umgebungsvariablen für einen markierten Testhost wie bei der Medienprobe starten. [Messwerte](PROBEN.json) und [Galerie](GALERIE.md) trennen Produktstände und Entwicklungsproben.

## Aussagegrenze

Die Agenten konnten Handlungsfolgen, Aufwand, Bedienhindernisse und Wiederholungen benennen. Die Auswahl der Motive, das Gefühl eines langen Spiels und das gewünschte Animationstempo bleiben persönliche Urteile. Die Beobachtungen sind keine Abstimmung über Spielregeln.
