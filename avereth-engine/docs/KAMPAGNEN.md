# Kampagnen auf der Spielbühne · Phase I

Die neue Betriebsart des Live-Runners verwendet dessen Playwright-Treiber, Instanzaufbau, Startkampagne, Rollenerkennung und Stub. Sie importiert kein persönliches Profil. Sie arbeitet ausschließlich mit der markierten [SillyTavern-Sandbox](ST_SMOKE_ISOLATED.md), einer leeren temporären Instanz, der Projektkarte und dem Projektpreset. Der bisherige Runner bleibt für seine eigenen Versuche erhalten. **Kein Live-Lauf und keine Modell- oder Kostenfreigabe in Phase I.**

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

- `demo` erzeugt eine **technische** Probe mit lokalem Spieler- und Modellstub. 14 Entscheidungen mit echter Klassenerstellung und Skillwahl, Freitext, Regenerate, `#item`, Atlas, Ortsbuch, Inventar und Aufträgen. Der Spieler bekommt keine Ereignisse oder vorberechneten Lösungen.
- `battle` ist die zweite lokale Probe mit eigenem Dateinamen. In zehn Entscheidungen betritt der Mage einen Bau, öffnet Kampf, wählt Flame Lance und Barkscorpion A und bestätigt den Entwurf über den echten ST-Aktionsbereich. Die Begegnung verwendet die bestehende ST-Vorlage ohne erzwungenes PULSE-Fenster. Die Kreaturen greifen nicht eigenmächtig an. Der Prüfer fordert genau eine Eingabe, einen Spielerangriff mit dem gewählten Ziel, 16 MP Verbrauch und den nachgewiesenen Zielzustand.
- `verify` kontrolliert Produkt- und Inhaltshashes, Kampagne, Reihenfolge, Datenkette, gespeicherte Revision, Fold und Bilanz. Es führt keine UI aus.
- `engine` spielt die tatsächlich eingegangenen Nutzerzeilen einschließlich typisierter Eingaben und die von ST gerenderten Antworten über die V4-Verarbeitung neu ein. Bei der Regeneration ersetzt die neue Antwort den vorherigen Zweig. Geprüft werden Ereignisse je Nachricht und Zustand je Schritt. Keine Klicks in diesem Modus.
- `replay` startet eine neue Desktopinstanz. Sie konsumiert je Schritt die Spielerantwort, führt die eine öffentliche Aktion aus und vergleicht auch die daraus entstandene Eingabe. Eingaben aus Klicks werden niemals ein zweites Mal gesendet. Fehlende, übrig gebliebene oder vertauschte Antworten, andere Requests, sichtbare Unterschiede oder eine abweichende Revision stoppen den Lauf. Kein Netzwerkersatz für fehlende Antworten. Nur Loopback zum lokalen ST und Antwortdienst. `AVERETH_VERBOSE=1` zeigt Schrittnummern.

Jeder Versuch beginnt mit einem reproduzierbaren, ungespielten Gruß. Danach laufen Entscheidungen über die normale Seite. `stage_player.mjs` liest sichtbaren Text, Beschriftungen, Feldwerte und Bedienelemente einschließlich offener Shadow-DOMs. Ein Dialog begrenzt die Auswahl. Die Antwort ist genau ein Objekt, etwa `{"key":3}`, `{"key":4,"value":0}` für eine Auswahlliste, `{"key":5,"value":"2"}` für die Menge, `{"text":"I ask about the ferry."}` oder `{"stop":true}`. Die Aktionsleiste des ST-Editors wird separat erfasst. Schlüssel gelten nur für die aktuelle Ansicht. Ein optionaler kurzer `note`-Text begleitet die nächsten Entscheidungen. Der Prüfer hält Chat, Revision, Spielzustand und Speichernachweis getrennt. Bei veraltetem Element, nicht bereiter Seite, mehrdeutiger Antwort oder unsicherem Save wird angehalten. Kein automatischer zweiter Klick.

## Aufzeichnung

`avereth-stage-1` enthält pro Datensatz ein gzip-Mitglied mit einer JSON-Zeile. `campaign_trace.mjs` löst wiederkehrende lange Nachrichten über SHA-256-Verweise auf frühere Inhalte auf. Die Kette dient zur Konsistenzprüfung, sie ist keine Signatur.

| Zeile | Inhalt |
|---|---|
| `start` | UUID, Stadt, Seed, Persönlichkeit, Versuchstyp, Planungsgrenze, Browser, Git-Commit, Engine, ST-Pin, Hashes von Code, Inhalt, CSS, Regex, Lore und Preset, Planner-, Forge-, Board-, Delta-, Extractor- und Narratorvertrag, Startchat und Zustandswert |
| `step` | Vorgängerhash, Spielerentscheidung, ausgeführte Aktion, tatsächliche Inputs als Indizes in den rekonstruierten Chat, ersetzter Nachrichtenschwanz ab `patch.from` einschließlich Ereignissen und Swipe-/Elternbezug, sichtbarer Bühnen- und Antworttext, gespeicherte Revision und Zustand |
| `step.calls` | Kampagne, Schritt, Ordinal, Rolle, tatsächlich verwendete Prompt- und Erzeugungsparameter, Modell, Textantwort, Abschluss, Verbrauch. `local` bezeichnet eine Aktion ohne weiteren Modellaufruf nach dem Spieler. Auch diese Spielerentscheidung zählt für das Budget. |
| `end` | Abschluss nach Speichern, erneutem Öffnen desselben ST-Chats und Vergleich. Verbrauch und letzter Hash. Ohne diese Zeile gilt der Lauf als unvollständig. |

Bei der Aufnahme liefert der Browser die echten zufälligen UUIDs für Auswahl und Aktionsbindung. Zur Reproduktion protokolliert `actionIds` diese UUIDs. Ein kurzzeitiger Playwright-Helfer liefert sie nur beim Aufruf aus dem Aktionseditor über `randomId` wieder. Andere Aufrufer, ST-Identitäten und Spielwürfe bleiben unberührt. Bei abweichender Reihenfolge oder Zahl schlägt die Wiedergabe fehl. Die Herkunftsprüfung über den Chromium-Aufrufstapel ist nach Änderungen am Editor und bei anderer Bündelung erneut zu prüfen.

Die technische Sicht vergleicht den vollständig zurückgelesenen ST-Speicherstand mit der Persistenzprojektion und den rekonstruierten Zustand mit dem vollständigen Chat. Die Aufnahme enthält die hierfür benötigten Engine-Daten. Laufzeitfelder `ms` bei Interpretation und Extraktion, Profil, API-Schlüssel, Header, interne Gedankengänge und rohe ST-Logs gehören nicht hinein. Die Auswertung nennt echte Ereignistypen, Eingaben, lokale Schritte sowie Aufrufe, Tokens und USD je Rolle. Stub-Tokens sind Näherungen. Aufnahmen bleiben lokale Prüfdaten und werden nie automatisch zur Referenz.

## Erst nach gesonderter Pilotfreigabe

Fünf offene Spielstile sind vorbereitet. Mara sucht als Warrior eine erzählenswerte Ruinengeschichte, Ivo als Mage Erklärungen für Magie und eine sichere Heimreise. Linn ist eine preisbewusste Rogue mit einer Schwäche für Handwerkskunst. Bero versucht als Warrior, seine Gruppe zusammenzuhalten. Tavi folgt als Rogue widersprüchlichen Geschichten. Alle dürfen aufgeben, umkehren oder Prioritäten ändern. Die rund 320 Entscheidungen sind ein Planungsvorschlag. Lokale Navigation und tatsächlich gebuchte Züge separat zählen.

Die externe JSON-Konfiguration je Kampagne bleibt bis zur Entscheidung gesperrt. Die folgende Vorlage ist bewusst unvollständig.

```json
{
  "approved": false,
  "person": "Ivo",
  "city": "Glassmere",
  "seed": 1234,
  "steps": null,
  "maxCalls": null,
  "maxTokens": null,
  "maxUsd": null,
  "models": {
    "player": {"id": null, "tokensPerCall": null, "usdPerCall": null},
    "narrator": {"id": null, "tokensPerCall": null, "usdPerCall": null}
  }
}
```

Zulässige Städte sind Glassmere, Ashbridge und Alderwatch. Pro benötigter Rolle einen Eintrag mit Modellkennung `Anbieter/Modell` und genehmigten Grenzen ergänzen. Neben `player` und `narrator` sind `plan`, `interpret`, `extract`, `board`, `forge`, `forge_repair` und `party_decision` möglich. Unbekannte oder nicht freigegebene Rollen werden vor Versand blockiert. Wiederholungen und Hilfsaufrufe laufen durch dieselbe Bilanz. Reparaturen zählen einzeln unter ihrer erkannten Rolle. Der gemeinsame Dienst erlaubt keine automatischen Provider-Fallbacks. Die Entscheidung über Anbieter und Modelle bleibt offen.

Der spätere Befehl lautet `npm run campaign -- live NEUE_DATEI KONFIGURATION`. Er verlangt die explizite Freigabe und `OPENROUTER_API_KEY` im aufrufenden Prozess. ST erhält nur eine lokale Dummy-Verbindung. Vor jedem Versand werden die Gesamtschranken gegen die komplette Einzelreserve geprüft. Die Tokenvorprüfung verwendet die UTF-8-Länge der Nachrichten, Nachrichtenaufschlag und Ausgabelimit. Daraus kann eine vorsichtige Ablehnung entstehen. Aus Einzelreserve und Tokenrahmen folgt ein Anbieterpreislimit je Million Tokens. Abgerechnet wird nach gemeldetem Verbrauch. Fehlende Kosten, Überschreitung, ungewisser Abschluss oder Zeitüberschreitung stoppen den Lauf. Das lokale Limit ersetzt kein beim Anbieter gesetztes Schlüssellimit. Vor dem Pilot Preise, Tokenisierung, Unterstützung der Preisgrenzen und Kostenfelder gesondert prüfen. Gesamtausgaben über mehrere Kampagnen durch Aufteilung der genehmigten Summe und ein gemeinsames Schlüssellimit begrenzen.

`resume` statt `live` benötigt eine **neue** Ausgabedatei und zusätzlich `prefix` mit dem Pfad zur bisherigen Live-Aufnahme. Stadt, Seed und Person müssen übereinstimmen. `steps` und alle Budgets gelten kumulativ. Der Präfix wird zuerst vollständig offline nachgespielt. Erst dann können neue Entscheidungen entstehen. Ein explizites Spielerende, ein defekter Datensatz oder eine offene `.pending`-Reservierung sperren diese Fortsetzung. Bei Abbruch zuerst Anbieterbilanz und letzten verifizierten Checkpoint abgleichen. Keine automatische Löschung offener Reservierungen und keine blinde Wiederholung.

Nach dem Quest-Merge Rollen, Promptformate, UI-Beschriftungen, Modalität, Revisionen, Kostenmeldungen und die tatsächlichen Spielwege erneut prüfen. Ein geänderter Produktfingerabdruck sperrt die Gleichheitsprüfung. Neue Aufnahmen und bewusst geprüfte fachliche Unterschiede brauchen einen eigenen Review.
