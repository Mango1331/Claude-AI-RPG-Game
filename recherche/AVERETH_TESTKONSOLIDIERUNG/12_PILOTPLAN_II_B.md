# Phase II-B · Durchführungsvorschlag für .298

**Entwurf ohne Kostenfreigabe.** [Technik und Vorprüfungen](11_VORBEREITUNG_II_B.md) · [Gesperrte Pilotvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a32b6ca/avereth-engine/docs/phase-ii-b.pilot.json) · [Bedienung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6a32b6ca/avereth-engine/docs/KAMPAGNEN.md)

## Erst eine kurze Probe, dann drei Perspektiven

Mit Ivo beginnen. Nach höchstens **12 bestätigten Eingaben oder 40 Entscheidungen** anhalten. Den Verlauf lesen, Kosten mit dem Anbieter abgleichen, `verify`, `engine` und `replay` ausführen. Erst nach dieser Prüfung und im freigegebenen Rahmen denselben Verlauf per `resume` fortsetzen. Keine veränderten Startwerte, keine vorab angenommenen Aufträge. Pro neuer Kampagne eigener Seed, eigene Datei und neuer Chat.

| Kampagne | Richtwert Eingaben / maximale Entscheidungen | Spielinteresse und mögliche Aufträge |
|---|---:|---|
| Ivo · Mage · Alderwatch | 60 / 180 einschließlich Pilot | Wie kommt der Magier nach dem Lernen mit genug Kraft zurück? Geleit, Retten, Signal unterbrechen oder Bewachen. |
| Mara · Warrior · Ashbridge | 70 / 210 | Ruine und Umland, Abwägen von Rückzug, Jagd, Räumung, Rückerobern, Wegöffnung oder Vertreiben. |
| Linn · Rogue · Glassmere | 55 / 165 | Kleiner Handel und gute Ausrüstung, Warenkorb, Teilmengen und Gegenstände. Beschaffung, Bergung oder Lebendfang, wenn es sich ergibt. |

Drei Kampagnen ergeben bis zu 185 Eingaben. Zur gezielten Ergänzung **höchstens zwei weitere** mit je 45 Eingaben und 135 Entscheidungen vorschlagen. Bero für Reise mit Gruppe, Anteile und Schutzaufträge. Tavi für Ortswissen, Rückkehr und Gespräche. Erst nach Sichtung der tatsächlich fehlenden Abdeckung entscheiden. Rang E nur bei erreichtem Fortschritt bewerten. Wenn E fehlt, lieber einen geeigneten bestehenden Lauf verlängern als weitere Einstiege finanzieren. Eine Verlängerung braucht neue Grenzen.

## Wie spielen und auswerten?

- Sichtbare Funktionen bevorzugen. Brett, Abgabe, Feldarbeit, Atlas, Kampf, Warenkorb, Gegenstände, Ausrüstung, Lernen und Gruppe direkt bedienen. Bei Angeboten Ziel und Bedingungen lesen. Im Gespräch, bei einer unerwarteten Begegnung oder einer Idee ohne Schalter frei formulieren. Erwartung etwa zwei Drittel UI-Entscheidungen, ohne Quote. Klicks, verbindliche Eingaben und Modellaufrufe getrennt zählen.
- Den ersten misslungenen Versuch erhalten. Die passende Funktion verwenden oder ein anderes Ziel wählen. Keine Kette von Umformulierungen. Bei unklarer Buchung vor jeder Wiederholung den sichtbaren Bestand prüfen.
- Pro Angebot mit Schrittbeleg festhalten, was gesehen, angenommen, abgelehnt, abgeschlossen oder abgebrochen wurde und warum. Waren Ziel, Frist, Weg, Wirkung und Lohn verständlich? Wo entstanden Leerlauf, Widersprüche oder unnötige Klicks? Nach jedem Lauf zwei gute und zwei schwierige Momente mit Bildschirmtext, Aktion und tatsächlichem Ergebnis belegen, soweit vorhanden. Spielspaß gesondert beurteilen.
- Bei unsicherem Save, Identitätsverlust, fehlender Abrechnung, ungewisser Antwort, Schleife oder Budgetstopp anhalten. Keine automatische Wiederholung. Bei fachlichen Auffälligkeiten wie doppelter Zahlung oder verlorenem Begleiter den Abschnitt vor jeder Fortsetzung prüfen. Keine eigenständige Korrektur der Aufnahme.

## Budgetvorschlag in USD

Pilot **4 USD** mit 96 Aufrufen und 1,5 Mio. Tokens. Für den Hauptteil je Kampagne insgesamt **15 USD**, bis zu 480 Aufrufe und 6 Mio. Tokens. Das ergibt **45 USD einschließlich Pilot**. Die beiden optionalen Ergänzungen würden mit je 10 USD, 320 Aufrufen und 4 Mio. Tokens die Obergrenze auf 65 USD erhöhen. Die jeweils erste erreichte Schranke beendet oder blockiert weitere Schritte. Kein automatischer Übertrag ungenutzter Budgets.

Die Vorlage rechnet konservativ mit einem erlaubten Höchstpreis von 2,50 USD je Million Eingabe- und Ausgabetokens und null Grundpreis je Anfrage. Einzelreservierung je Rolle 0,08 bis 0,40 USD. Diese Grenzwerte sind weder Tarifauskunft noch Verbrauchsprognose. Vor dem Pilot konkrete Modellkennungen und Routen, JSON-Unterstützung, Preis- und Kostenfelder sowie gemeinsames Schlüssellimit bestätigen. Die Beispielkennung stammt aus dem älteren Einzelrunner. Keine Modellentscheidung vorweggenommen.

## Wann ersetzt eine Aufnahme einen alten Batch?

1. Nur abgeschlossene, überprüfte Aufnahmen mit freigegebenem Datenumfang, vollständigem Rollen- und Kostenprotokoll, überprüfter Speicherung und identischer Offline-Wiedergabe in Engine und Browser berücksichtigen. Keine Geheimnisse, personenbezogenen Inhalte oder ungeprüften Modellfehler als Soll übernehmen.
2. Pro alter Familie den ursprünglichen Fehler und den neuen Schritt mit **derselben überprüfbaren Konsequenz** benennen. Beispielsweise Kampftreffer und Ressourcenkosten bei Mara, Handelssaldo und Restbestand bei Linn, Begleiteridentität bei Ivo oder Bero. Gleicher Questname allein genügt nicht.
3. Wo möglich den früheren Fehler lokal simulieren. Ein neuer Schutzfall muss die fehlerhafte Buchung erkennen. Fehlende Randfälle als kleine Regression erhalten, insbesondere Revision, doppelte Zahlung, Dungeonreset und Questabschluss ohne Beleg. Die [frühere Abdeckungsmatrix](04_NEUE_KAMPAGNEN.md) als Ausgangspunkt nutzen.
4. Erst nach Einzelreview und ausdrücklicher Referenzfreigabe ersetzen. Originale archiviert lassen. Die neue Arbeitsaufnahme ist kein direkter Ersatz für eine Batch-Golddatei. Für spätere Builds einen gesonderten fachlichen Vergleich entwerfen. Der exakte Runner weist geänderte Produkt- und Werkzeugstände absichtlich zurück.
