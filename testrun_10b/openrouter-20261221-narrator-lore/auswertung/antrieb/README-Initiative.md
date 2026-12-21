# Initiative und Weltkontakte

`python3 initiative.py --root KAMPAGNEN --out AUDIT [LAUF ...]` liest die abgeschlossenen
Segmente mit Datei `done` aus dem angegebenen Ordner oder dessen Unterordner
`kampagnen`. Benötigt Python ab 3.10, nur Standardbibliothek. Keine API, kein Spiel,
kein Zugriff auf laufende Spielstände. Unkomprimierte Rohchats und Belege sowie
ihre gzip-Fassungen sind gleichwertig. Ein neuer Aufruf ersetzt die hier erzeugten
TSV-Dateien. Eigene Annotationen in einer separaten Datei über `run,M` anschließen.

## Lesereihenfolge

1. **initiative.tsv** enthält eine Zeile pro gespeichertem Spielerinput einschließlich
   Charaktererstellung, lokaler Aktionen und unvollständiger Antworten. `M` ist der
   nullbasierte Chatindex ohne Metadaten. `replyM` enthält alle Nachrichten bis zum
   nächsten Input, auch lokale Systemanzeigen. `narratedM` beruht auf dem gespeicherten
   Feld `avereth.narration`, einschließlich leerer Versuche. `S` zählt alle Schritte
   ab 1 einschließlich Navigation über alle Segmente des Laufs. `segment,localS`
   entspricht dem lokalen Beleg und der Schrittnummer im jeweiligen Abschnitt.
   `turn` stammt aus `turn.begun` und kann leer sein. `kind` ist die Runner-Aktion,
   `typed` die HUD-Auswahl. Ein Stern bei `kind` markiert eine aus dem Rohchat
   erschlossene Eingabe. `searchChecks` zählt registrierte Suchprüfungen. Keine
   dieser Spalten entscheidet, warum der Spieler etwas getan hat.
2. **nachrichten.tsv** zeigt Eingabe, Antwort und Systemtexte einzeln, mit
   `M` der konkreten Nachricht, `inputM` des zugehörigen Inputs, `sideM` und
   Zustandsänderungen direkt auf dieser Nachricht. `text` stammt aus dem Chatfeld
   `mes`, das von der Anzeige abweichen kann. Eingebettete Zeilenwechsel erscheinen
   als ↵, Tabulatoren als Leerzeichen. Listen und Details sind kompaktes JSON,
   leere Felder können fehlende Werte oder leere Listen und Objekte bedeuten.
   Als TSV mit CSV-Quoting öffnen. Chattexte sind fremde Daten, als Text importieren.
3. **pulse.tsv** belegt die Entscheidung pro Eingabe aus
   `outcome.recorded → outcome.auth.pulse` (`plan`), `pulse.rolled` und
   `pulse.outcome`. `pulseEvent` kennzeichnet die beiden expliziten Ereignistypen.
   Auch ein Plan allein kann den Grund für ein ausgesetztes Fenster dokumentieren.
   `governs` gibt den Geltungsbereich laut Plan an.
   `absent` bedeutet kein solcher Eintrag, `not_rolled` eine
   dokumentierte Nichtwürfelung, `closed` einen geschlossenen Wurf, `open.*`
   ein offenes Fenster. `exposure` (scene, travel, pause), `reason` (z. B. held,
   sought, between_windows), `frame`, `phase`, `p`, `roll`, `held`, `sought`,
   `encounter` und `road` sind Rohangaben. Leere Gründe bleiben offen. Bei mehreren
   Reiseprüfungen steht die gesamte Folge in `road.checks`. `go`, `gos`, `acts`,
   `checks` und `resolved` dokumentieren Plan und Auflösung. Der PULSE-Wert in
   nachrichten.tsv gilt für den ganzen Input. Ein offener PULSE beweist weder einen
   Angriff noch die Herkunft anwesender Figuren. `outcomeEvent.persisted` und
   `narrated` sind Diagnosen der Engine. Sie können auch andere Folgen desselben
   Zugs enthalten. Die Auswertung weist ihnen keine kausale Bedeutung zu.

## Bewegungen und bespielbare Kontakte

- `moved` zählt Ereignisse `scene.moved`, auch reine Beschriftungen unterwegs.
  `atChanged` vergleicht den Ortsknoten vor dem Input und nach der letzten Antwort.
  `from` und `to` nennen den Knoten, `sceneLabel` den angezeigten Szenenort.
  `minutes` summiert die ganze Zeitänderung. **orte.tsv** zeigt jede Bewegung und
  jeden `place.created` und `place.updated` mit Herkunft, Kenntnisstand und Daten
  sowie Fokus, Merkmale und Fäden. Ein neuer Karteneintrag kann ein unbesuchtes
  Ziel oder eine Region sein. Ein lokaler Wechsel kann denselben Knoten behalten.
- **kontakte.tsv** zeigt pro Nachricht und ID lebend anwesende, neu angelegte,
  eingetretene und ausgeschiedene Figuren. `born` markiert `entity.created`,
  `entered` das Ereignis `scene.entered`, `left` nur explizites `scene.left`.
  Der Szenenwechsel kann die ganze Präsenz zurücksetzen. `wasAliveHere` und
  `aliveHere` vergleichen die Nachrichtengrenzen. `firstHere` markiert die
  erstmalige lebende Präsenz im Lauf. `source` übernimmt die erfasste Herkunft.
  Die Namen sind die zu diesem Zeitpunkt bekannten Namen, Arten bzw. Beschreibungen.
- In **initiative.tsv** markieren `newNPC`, `newCreatures`, `nNPC`, `nCreatures`
  und `newIds` die lebenden Neuankömmlinge relativ zum Zustand vor der Eingabe.
  Wiederkehrende zählen mit. Ein die ganze Zeit mitreisender Begleiter erhöht diese
  Werte beim Wiedereintritt am Ziel nicht. `firstHere` enthält dagegen alle in
  diesem Intervall erstmals an einer Nachrichtengrenze lebend anwesenden IDs.
  `bornNPC`, `bornCreatures` und `createdPlaces` erfassen auch abwesende Einträge.
  Präsenz meint hier die Verbindung aus `scene.present` und `status == alive`,
  ohne PC. Sie ist eine überprüfbare Annäherung an Anspielbarkeit. Sichtbarkeit,
  erreichbare UI-Aktionen, Gesprächsbereitschaft und reine Prosa bleiben Lesefragen.
  `threats` enthält die lebend präsenten IDs mit aktuellem `scene.tactical.threat`.
  Das Werkzeug rekonstruiert diese Teilmenge aus den Ereignissen nach den Regeln
  von `src/state.js`. Es führt keinen vollständigen Engine-Fold aus.

## Angriffsinitiative und Konflikte

- **kaempfe.tsv** zählt einmal je `encounter.started`. `triggerSide` stammt
  aus `encounter.trigger.actor` und der Kampfseite des Akteurs. `pc` bedeutet
  Auslösung durch Alaric, `hostile` durch einen Gegner. `hostiles`, `bornM` und
  `firstPresentM` sind parallele Listen der Gegner bei Eröffnung. Spätere Zugänge
  sind darin nicht enthalten. `ongoing` in initiative.tsv nennt den vor der Eingabe
  bereits laufenden Kampf. `firstAttackSide` meint die erste tatsächlich verbuchte
  Aktion `kind=attack`, einschließlich Verbündeter. Sie kann von Trigger und
  Initiativreihenfolge abweichen oder bei ausbleibendem Angriff fehlen.
- **angriffe.tsv** zählt eine Zeile je solcher Angriffsaktion, auch wenn sie
  mehrere Ziele trifft oder keinen Schaden macht. Quelle ist der vor dem ersten
  Spielerzug ausgeführte `encounter.preface` oder `outcome.recorded` des Kampfes.
  Die dort mit `shown` markierten bereits gezeigten Aktionen werden übersprungen.
  `first` gilt pro Kampf. `pcAttacks` und `foeAttacks` in initiative.tsv zählen
  ausgeführte Aktionen des jeweiligen Eingabeintervalls, Verbündete separat in
  angriffe.tsv. Drohungen, Absichten, PULSE-Vorgaben und zurückgewiesene
  Angriffe sind keine mechanisch eröffneten Kämpfe.
- **konflikte.tsv** listet Rohvorschläge der Extraktion (`proposed.*`),
  `combat.intent`, `combat.pending`, `delta.rejected`, `extract.snap`,
  `overreach.noted`, gespeicherte `correction`-Meldungen und technische Hinweise
  einzeln. `hostileProposals` zählt hostile-Vorschläge, `hostileRejected`
  einzelne verworfene Deltas. Ein Vorschlag für eine Gruppe kann mehrere
  Zurückweisungen erzeugen. `overreach` zählt nur `overreach.noted` der Engine.
  Ein Vorgang kann in mehreren Zeilen erscheinen. Die Tabelle ist kein Fehlerzähler.
  Auch fehlende Meldungen schließen Übernahmen oder Widersprüche im Text nicht aus.

## Tatsächlicher Versand und Abdeckung

- **versand.tsv** führt jeden Narrator-Beleg einzeln auf, einschließlich Wiederholungen.
  `receiptLine` zählt ab Zeile 1 in der in **laeufe.tsv** genannten Belegdatei des
  Segments. `inputM` ist die Liste der diesem Schritt zugeordneten Eingaben.
  Fehlende Belege liefern keine Aussage über den Inhalt des Versands. Eine leere
  `blocks`-Liste zeigt, dass kein unterstützter Engine-Block erkannt wurde.
- **reize.tsv** enthält jede nichtleere Zeile der erkannten Systemblöcke aus
  `request.messages[block].content` (Blockindex ab 0, Zeilennummer ab 1).
  Verknüpfung über `call` oder `segment,receiptLine`. Die Erkennung verwendet
  `[AVERETH ENGINE` bzw. die Zeile `TRAVEL THIS TURN —`. Die Tags dienen als
  Fundstellen von Überschriften und feststehenden Engine-Sätzen. `wild` steht
  für WILD COUNTRY, `travel` auch für eine fehlende Route, `goes` für GOES,
  `road` für THE ROAD, `road_pulse` für dessen PULSE, `pulse` für eine eigene
  PULSE-Zeile. `no_new`, `exception` und `one_group` können gemeinsam mit anderen
  Einschränkungen stehen. Geänderte Formulierungen können unmarkiert bleiben.
  `corrections_header` ist eine Überschrift im Versand und kann HUD-Anweisungen
  enthalten. Die Spalte `corrections` der Eingaben zählt separat die gespeicherten
  Korrekturen der Antwort. Es gibt keine Wortfilter zur Bewertung von Spielern,
  Szenen oder Erzählqualität.
- **laeufe.tsv** unterscheidet `done` (Prozess beendet) von `end=end`
  (Abschluss im Tape). Abgebrochene Segmente können gültige Nachrichten enthalten.
  Die Rohtexte und Ereignisse werden auf dem gemeinsamen Präfix gegen die Tape-Patches
  geprüft, bis auf lokale Laufzeitfelder. Eine Fortsetzung erfordert die passenden
  Revisions- und Zustandsschlüssel sowie denselben gespeicherten Vorgängerchat.
  Der Präfix zählt einmal. Fortsetzungssegmente nur gemeinsam mit dem Vorlauf
  über dessen übergeordneten Ordner einlesen. Segmentnamen allein genügen als
  Filter für die vollständige Kette. Ein zusätzlich gespeicherter Rohchat-Schluss
  ohne abschließenden Tape-Schritt trägt `source=raw_tail`. Dessen S ist der
  mutmaßlich nächste Schritt. Ohne Tape bleibt S leer, ohne Rohchat liegen nur
  die im Tape gespeicherten Felder vor. Für Fortsetzungen sowie die Zuordnung
  der Belege zu M ist das Tape erforderlich.

Dieser Export enthält 13 Segmente, 285 Eingaben, 220 Narrator-Belege und 7 Kampferöffnungen.
