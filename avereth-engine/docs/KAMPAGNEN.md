# Kampagnen auf der Spielbühne · Vorbereitung Phase II-B (.298)

Die neue Betriebsart des Live-Runners verwendet dessen Playwright-Treiber, Instanzaufbau, Startkampagne, Rollenerkennung und Stub. Sie importiert kein persönliches Profil. Sie arbeitet ausschließlich mit der markierten [SillyTavern-Sandbox](ST_SMOKE_ISOLATED.md), einer leeren temporären Instanz, der Projektkarte und dem Projektpreset. Der bisherige Runner bleibt für seine eigenen Versuche erhalten. **Kein Live-Lauf ohne gesonderten Auftrag.** Der ältere Einzelrunner `live:st:openrouter` hat andere Einstellungen und Kostenregeln. Für die folgenden Schritte ausschließlich `campaign` verwenden.

## Offline aus `avereth-engine`

Eine bereits eingerichtete Sandbox mit dem vorgesehenen ST-Commit, Node 24, Playwright und Chromium verwenden. `AVERETH_ST_DIR` ist das Unterverzeichnis `SillyTavern` der markierten Sandbox. Einen freien Dateinamen außerhalb des Repositories wählen.

```sh
export AVERETH_ST_DIR="$AVERETH_ST_SANDBOX/SillyTavern"
out="$(mktemp -d)/spiel.jsonl.gz"
npm run campaign -- demo "$out"
npm run campaign -- verify "$out"
npm run campaign -- engine "$out"
npm run campaign -- replay "$out"
# Separat kann die Kampfprobe statt demo aufgezeichnet werden.
```

- `demo` erzeugt eine **technische** Probe mit lokalem Spieler- und Modellstub. 13 Entscheidungen für 14 Bedienhandlungen mit echter Klassenerstellung und Skillwahl, Freitext, Regenerate, `#item`, Atlas, Ortsbaum, Inventar und Aufträgen. Der Spieler bekommt keine Ereignisse oder vorberechneten Lösungen.
- `battle` ist eine lokale Probe mit eigenem Dateinamen. In zehn Entscheidungen betritt der Mage einen Bau, öffnet Kampf, wählt Flame Lance und Barkscorpion A und bestätigt den Entwurf über den echten ST-Aktionsbereich. Die Begegnung verwendet die bestehende ST-Vorlage ohne erzwungenes PULSE-Fenster. Die Kreaturen greifen nicht eigenmächtig an. Der Prüfer fordert genau eine Eingabe, einen Spielerangriff mit dem gewählten Ziel, 16 MP Verbrauch und den nachgewiesenen Zielzustand.
- `verify` kontrolliert Produkt- und Inhaltshashes, Kampagne, Reihenfolge, Datenkette, gespeicherte Revision, Fold und Bilanz. Es führt keine UI aus.
- `engine` spielt die tatsächlich eingegangenen Nutzerzeilen einschließlich typisierter Eingaben und die von ST gerenderten Antworten über die V4-Verarbeitung neu ein. Bei der Regeneration ersetzt die neue Antwort den vorherigen Zweig. Geprüft werden Ereignisse je Nachricht und Zustand je Schritt. Keine Klicks in diesem Modus.
- `replay` startet eine neue Desktopinstanz. Sie konsumiert je Schritt die Spielerantwort, führt die eine öffentliche Aktion aus und vergleicht auch die daraus entstandene Eingabe. Eingaben aus Klicks werden niemals ein zweites Mal gesendet. Fehlende, übrig gebliebene oder vertauschte Antworten, andere Requests, sichtbare Unterschiede oder eine abweichende Revision stoppen den Lauf. Kein Netzwerkersatz für fehlende Antworten. Nur Loopback zum lokalen ST und Antwortdienst. `AVERETH_VERBOSE=1` zeigt Schrittnummern.

## Gezielte Bedienproben

Anstelle von `demo` pro Fall einen der folgenden Modi mit eigener neuer Datei einsetzen. Jeder Lauf startet eine isolierte Instanz. Der Runner erzeugt einen aktuellen Kampagnenstart und ergänzt für diese sieben Modi vor dem ersten Klick eine kopierte Testhistorie. Die Quelldateien bleiben unverändert. Die Proben übernehmen keine alten Speicherformate. Vor .284 banden Aktionen auch Laufzeitdetails in die Revision ein. Die aktuelle Projektion enthält Spielbelege, keine Laufzeitmessungen. Die Eingaberevision der echten UI bleibt unverändert.

| Modus | Geprüfte Folge |
|---|---|
| `trade` | Teilmenge und zweite Position, ein Kauf, beide Stapel und Kontostand |
| `atelier` | Zwei Slots vor und nach Verwerfen, gemeinsame Bestätigung, INT vergeben, Arcane Wave üben |
| `study` | Handbuch auswählen, Lernziel eröffnen und Lernpunkte buchen |
| `party` | Dann in der Gilde warten lassen, mit Sera über den Atlas aufbrechen |
| `field` | Aktuelles lokales Brett mit Seed 25. Geleit auswählen, annehmen, Aufträge erneut öffnen, den gebundenen Reisenden über Mitnehmen ins Gefolge holen. |
| `guild` | Vertrag am Brett annehmen und Schein erhalten |
| `payout` | Mit erfülltem Vertrag zur Gilde reisen und Gold und XP genau einmal abrechnen |

Für jede Aufnahme anschließend `engine` und `replay` mit derselben Datei ausführen. Die Aufzeichnung prüft den zurückgelesenen Chat je Schritt und nach Reload. Die Fallprüfungen in `campaign_paths.mjs` zählen nur neu entstandene Ereignisse. Die beiden Gildenproben sind unabhängig. Der zusammenhängende Weg von Annahme über Reise und Erfüllung bis zur Abrechnung bleibt für den Naturtest zu bewerten.

## Entscheidungen

Der Spieler nutzt die sichtbaren Bedienelemente für Gilde und Feldarbeit, Reise, Kampf, Fähigkeiten, Inventar, Handel, Ausrüstungsänderungen, Lernen und Gruppen. Dialog, Rollenspiel und eigene Ideen bleiben Freitext. Der natürliche Spieler soll auf Ergebnisse reagieren, ohne vorgegebene Questliste. Von Hand eingegebene Systembefehle sind in Naturkampagnen gesperrt. Technische Proben dürfen beispielsweise `#item` verwenden.

Nach einer verweigerten oder klärungsbedürftigen Texteingabe bleibt der erste Versuch in der Aufnahme. Der nächste Spieleraufruf erhält bei bedienbarer Oberfläche die Anweisung, einen passenden Schalter zu wählen oder das Ziel zu wechseln. Die Eingabezeile bleibt für diese Entscheidung gesperrt. Weder Weltzustand noch interne Begründungen werden als Lösung übermittelt. Abweichende Spielerantworten stoppen die Probe. Wiederholte identische Klicks oder Wechsel zwischen zwei Ansichten ohne Fortschritt stoppen beim dritten identischen Durchgang. Das Werkzeug sendet eine gescheiterte Eingabe nicht selbstständig erneut. Eine neue Entscheidung des Spielers kann weiterhin irren.

Nur beim Schließen über `Buch schließen` darf er mit `thenOpen` ausdrücklich Atlas, Inventar oder Spellbook anfordern. Die zweite Navigation erscheint als `action.next` im selben Schritt. Der Runner prüft dazwischen Identität und unveränderten Speicherstand und verlangt ein eindeutiges Navigationsziel. Kein weiterer Spieleraufruf. Alle fachlichen Entscheidungen bleiben beim Spieler. Danach laufen Entscheidungen über die normale Seite. `stage_player.mjs` liest sichtbaren Text, Beschriftungen, Feldwerte und Bedienelemente einschließlich offener Shadow-DOMs. Ein Dialog begrenzt die Auswahl. Die Antwort ist genau ein Objekt, etwa `{"key":3}`, `{"key":4,"value":0}` für eine Auswahlliste, `{"key":5,"value":"2"}` für die Menge, `{"text":"I ask about the ferry."}` oder `{"stop":true}`. Die Aktionsleiste des ST-Editors wird separat erfasst. Schlüssel gelten nur für die aktuelle Ansicht. Ein optionaler kurzer `note`-Text begleitet die nächsten Entscheidungen. Der Prüfer hält Chat, Revision, Spielzustand und Speichernachweis getrennt. Bei veraltetem Element, nicht bereiter Seite, mehrdeutiger Antwort oder unsicherem Save wird angehalten. Keine automatische Wiederholung.

## Aufzeichnung

`avereth-stage-2` enthält pro Datensatz ein gzip-Mitglied mit einer JSON-Zeile. `campaign_trace.mjs` löst wiederkehrende lange Nachrichten über SHA-256-Verweise auf frühere Inhalte auf. Die Kette dient zur Konsistenzprüfung, sie ist keine Signatur.

| Zeile | Inhalt |
|---|---|
| `start` | UUID, Stadt, Seed, Persönlichkeit, Versuchstyp, Planungsgrenze, Browser, Git-Commit, Engine, ST-Pin, Hashes von Runner, Code, Inhalt, CSS, Regex, Lore und Preset, Planner-, Interpreter-, Forge-, Board-, Delta-, Extractor- und Narratorvertrag, Startchat und Zustandswert |
| `step` | Vorgängerhash, Spielerentscheidung, ausgeführte Aktion, tatsächliche Inputs als Indizes in den rekonstruierten Chat, ersetzter Nachrichtenschwanz ab `patch.from` einschließlich Ereignissen und Swipe-/Elternbezug, sichtbarer Bühnen- und Antworttext, gespeicherte Revision und Zustand |
| `step.calls` | Kampagne, Schritt, Ordinal, Rolle, tatsächlich verwendete Prompt- und Erzeugungsparameter, angefragtes und gemeldetes Modell, Textantwort, Abschluss, Verbrauch, Kosten und Aufrufdauer in ms. Soweit gemeldet auch Provider und Generations-ID. `local` bezeichnet eine Aktion ohne weiteren Modellaufruf nach dem Spieler. Auch diese Spielerentscheidung zählt für das Budget. |
| `end` | Abschluss nach Speichern, erneutem Öffnen desselben ST-Chats und Vergleich. Verbrauch und letzter Hash. Ohne diese Zeile gilt der Lauf als unvollständig. |

Bei der Aufnahme liefert der Browser die echten zufälligen UUIDs für Auswahl und Aktionsbindung. Zur Reproduktion protokolliert `actionIds` diese UUIDs. Ein kurzzeitiger Playwright-Helfer liefert sie nur beim Aufruf aus dem Aktionseditor über `randomId` wieder. Andere Aufrufer, ST-Identitäten und Spielwürfe bleiben unberührt. Bei abweichender Reihenfolge oder Zahl schlägt die Wiedergabe fehl. Nach Änderungen an Editor, Bündelung oder Chromium die direkten und verschachtelten Aufrufer sowie Abbruch und Wiederherstellung in `tests/live_runner/campaign.test.js` prüfen. Dann `battle`, Reise und Handel mit neuen Dateien aufnehmen und offline abgleichen. Fehlt die beim Senden erzeugte Kennung, muss die Probe stoppen. Der Adapter setzt Chromium-Aufrufstapel und sichere Loopback-UUIDs voraus. Auch neue Spielerprompts ändern den exakten Request. Alte Arbeitsaufnahmen mit der ursprünglichen Runner-Version prüfen.

Die technische Sicht vergleicht den vollständig zurückgelesenen ST-Speicherstand mit der Persistenzprojektion und den rekonstruierten Zustand mit dem vollständigen Chat. Die Aufnahme enthält die hierfür benötigten Engine-Daten. Laufzeitfelder `ms` bei Interpretation und Extraktion, Profil, API-Schlüssel, Header, interne Gedankengänge und rohe ST-Logs gehören nicht hinein. Die Auswertung nennt Ereignistypen, Eingaben, UI- und Textentscheidungen, Questwechsel und Auffälligkeiten mit Schrittnummer sowie Aufrufe, Tokens, Dauer und USD je Rolle. `elapsedMs` summiert die Schrittdauern vom Spieleraufruf bis zum gelesenen Ergebnis. Start, Instanzabbau und abschließender Reload liegen außerhalb. Replay verwendet die ursprünglichen Messungen. `local` bedeutet ohne weiteren Aufruf nach dem Spieler und ist keine UI-Quote. `delta.rejected` kann eine korrekte Schutzreaktion sein. Bei `extract.failed` bleibt der Schritt mitsamt Kosten erhalten. Nur wenn der Spieler unmittelbar **Apply again** auswählt und dieselbe Antwort erfolgreich eingelesen wird, geht es weiter. Sonst endet die Kampagne ohne bestätigten Abschluss. Die Freigabe ungewisser Provideranfragen und die Wiederholung von Speicheroperationen sind keine Spieleraktionen. Stub-Tokens sind Näherungen. Aufnahmen bleiben lokale Prüfdaten und werden nie automatisch zur Referenz.

## Erst nach gesonderter Pilotfreigabe

Fünf offene Spielstile sind vorbereitet. Mara sucht als Warrior eine erzählenswerte Ruinengeschichte, Ivo als Mage Erklärungen für Magie und eine sichere Heimreise. Linn ist eine preisbewusste Rogue mit einer Schwäche für Handwerkskunst. Bero versucht als Warrior, seine Gruppe zusammenzuhalten. Tavi folgt als Rogue widersprüchlichen Geschichten. Alle dürfen aufgeben, umkehren oder Prioritäten ändern. Für .298 zunächst Ivo mit höchstens 40 Entscheidungen und zwölf bestätigten Eingaben vorschlagen. Nach Auswertung Mara und Linn, bei fachlichen Lücken Bero und Tavi ergänzen. Lokale Navigation und tatsächlich gebuchte Züge separat zählen.

[Gesperrte Pilotvorlage](phase-ii-b.pilot.json) außerhalb des Repositories kopieren. Die Modellkennung ist ein Beispiel aus dem älteren Einzelrunner. Verfügbarkeit, Antwortkennung und Preis wurden nicht online geprüft. Keine privaten Daten oder Schlüssel in die Konfiguration. `npm run campaign -- preflight docs/phase-ii-b.pilot.json` prüft lokal Stadt, Spieler, Seed, Rollen, Reserven und Grenzen und zeigt die Versionswerte. Es prüft weder die Verfügbarkeit des Anbieters noch die Sandbox. Dafür zusätzlich die technische Probe `field` mit `engine` und `replay` nutzen.

`steps` begrenzt Spielerentscheidungen einschließlich reiner Navigation. `maxInputs` begrenzt bestätigte Eingaben im Chat, einschließlich von der UI erzeugter Befehle. Beim Erreichen der ersten dieser beiden Grenzen folgen Speichern und Kontrolle nach Reload. Ein vorzeitiges Spielerende bleibt zulässig. Die Konfiguration muss für `player`, `narrator`, `plan`, `interpret`, `extract`, `forge`, `forge_repair` und `party_decision` jeweils Modell, Tokens und USD je Aufruf enthalten. Die Grenzen gelten auch für Reparaturen, kein eigener Brettaufruf. Eine Rolle allein aus dem Tokenlimit zu erraten ist für diese Kampagnen gesperrt. Unbekannte Rollen, leere Antworten, abweichende Modellkennungen und widersprüchliche Verbrauchswerte stoppen die Aufzeichnung. Der Spieler benötigt JSON-Objektausgabe. Die API erhält Preisgrenzen und deaktivierte Fallbacks. Es gibt keine feste Bindung an das Rechenzentrum oder die Reasoning-Einstellung des alten Einzelrunners. Falls eine bestimmte Route verbindlich sein soll, diese vor einem Pilot gesondert absichern.

Der spätere Befehl lautet `npm run campaign -- live NEUE_DATEI KONFIGURATION`. Er verlangt die explizite Freigabe und `OPENROUTER_API_KEY` im aufrufenden Prozess. ST erhält nur eine lokale Dummy-Verbindung. Vor jedem Versand werden die Gesamtschranken gegen die komplette Einzelreserve geprüft. Die Tokenvorprüfung verwendet die UTF-8-Länge der Nachrichten, Nachrichtenaufschlag und Ausgabelimit. Daraus kann eine vorsichtige Ablehnung entstehen. Aus Einzelreserve und Tokenrahmen folgt ein Anbieterpreislimit je Million Tokens. Abgerechnet wird nach gemeldetem Verbrauch. Fehlende Kosten, Überschreitung, ungewisser Abschluss oder Zeitüberschreitung stoppen den Lauf. Das lokale Limit ersetzt kein beim Anbieter gesetztes Schlüssellimit. Vor dem Pilot Preise, Tokenisierung, Unterstützung der Preisgrenzen und Kostenfelder gesondert prüfen. Gesamtausgaben über mehrere Kampagnen durch Aufteilung der genehmigten Summe und ein gemeinsames Schlüssellimit begrenzen.

`resume` statt `live` benötigt eine **neue** Ausgabedatei und zusätzlich `prefix` mit dem Pfad zur bisherigen Live-Aufnahme. Stadt, Seed und Person müssen übereinstimmen. `steps`, `maxInputs` und alle Budgets gelten kumulativ. Der Präfix wird zuerst vollständig offline nachgespielt. Erst dann können neue Entscheidungen entstehen. Ein explizites Spielerende, ein defekter Datensatz oder eine offene `.pending`-Reservierung sperren diese Fortsetzung. Bei Abbruch zuerst Anbieterbilanz und letzten verifizierten Checkpoint abgleichen. Keine automatische Löschung offener Reservierungen und keine blinde Wiederholung.

Das Brett wird seit .296 von der Engine erzeugt. `board` ist keine buchbare Modellrolle. Vor einem bezahlten Pilot Modellkennungen, Preisgrenzen, Abrechnung und die tatsächlich erreichbaren Spielwege abgleichen. Ein geänderter Produktfingerabdruck sperrt die Gleichheitsprüfung. Neue Aufnahmen und bewusst geprüfte fachliche Unterschiede brauchen einen eigenen Review.
