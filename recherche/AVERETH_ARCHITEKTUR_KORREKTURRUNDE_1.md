# Avereth – Architekturtransformation: Konsolidierte Korrekturrunde 1

Stand: 10. Dezember 2026. Branch `experiment/287-architecture-simplification` (Experiment, keine reguläre Engineversion, keine Produktübernahme). Grundlage: GPT-Abschlussreview und unabhängiger technischer Claude-Abschlussreview (`recherche/AVERETH_ARCHITEKTUR_ABSCHLUSSREVIEW_CLAUDE.md`), Fachplan §13 und §14, ENT-409–417.

**Korrekturrunde 1 von höchstens 2 nach §13.10.4.** Es gab keine kostenpflichtigen Modellaufrufe (Budget 0 USD), keine natürlichen Läufe (Stufe 5), keinen persönlichen Test und keine Versionsanhebung. Das persönliche SillyTavern-Profil blieb unberührt. Die Runde endet mit diesem Bericht; Korrekturrunde 2 ist nicht beauftragt.

Kurzfassung:
- **Die drei P1-Befunde des Claude-Reviews sind geschlossen**, jeder mit Rot/Grün-Gegenprobe gegen `e8b14676`:
  - CLAUDE-ARCH-R01: Ein bedingter Weg lässt abhängige P-Schritte am Ziel offen (K1-01).
  - R02/R05: Schlaf wartet auf den Kauf oder die Ankunft, auf die er aufbaut (K1-02).
  - R11: Eine nahe Suche bleibt in Siedlung und Gebiet (K1-03).
- **Weitere Korrekturen:**
  - Halt ohne Aufbruch und maximale Haltzeit (K1-04).
  - Eindeutige Diensterfüllung (K1-05) und kein Ersatzstück für ein reserviertes Questobjekt (K1-06); beide bedingten GPT-Befunde sind bestätigt.
- **Produkt:** +165/−27 Zeilen in `commands.js`, `world.js`, `trade.js`, `unlisted.js` und `turn_changes.js` (Zugkarte), dazu zwei Vertragssätze. Es gibt keinen neuen Modellaufruf, keine Wortliste, keinen Ankunftsnachweis und keinen Validator.
- **Nachkorrektur in der Wiederabnahme:** Die Kontextkette fand eine Überkorrektur von K1-03 (ein ausdrücklich in einem Gebiet anderswo gesuchter Ort rastete in die Siedlung ein), das Release-Profil eine fehlende Zugkartenzeile für „way conditional“. Beide sind mit Rot/Grün-Probe behoben (`b7e4dc9a`), bevor die Referenz neu geschrieben wurde.
- **Tests und Belege:**
  - Dauerhafte Gebietsreplayprobe für 60 K-Fälle: Questabschluss, Geld und XP je Zug (K1-07).
  - Fehlende Schutztests ergänzt, leerlaufende Behauptungen gestrichen (K1-08).
  - Zeit- und Haltvertrag (K1-09).
  - Zielkorpus neu bewertet, ohne Quote (K1-10).
- **Replay gegen Paket 5 (`720e7466`):**
  - Batch: 7 Fälle abweichend, alle durch K1-02/K1-04 erklärt.
  - Modern: 252 Fälle ändern nur Prompt-Fingerabdrücke aus den zwei Vertragssätzen; Ausgabe und Welt bleiben in allen 298 gleich. Gegenprobe: Mit den alten Vertragstexten bleiben 0 Fälle offen.
  - Die Nachkorrektur `b7e4dc9a` ändert keinen weiteren Fall. Danach Rebase auf den Produktstand `b7e4dc9a`.
- **Abnahme am Endstand:**
  - `test:release`: 435 Dateien, 4.306/4.306; Batch 0 abweichend, Modern 0 offen gegen die neue Referenz.
  - `test:tools`: 249/249.
  - Isolierter Host-Smoke: 72/72.
  - Kontextkette: gleiche Zahl von Modellaufrufen wie Paket 5, Systemprompts nur um die zwei Vertragssätze länger. Einziger Zustandsunterschied ist eine beabsichtigte K1-03-Korrektur (b19-mage #38).
- **Urteil:** Technisches GO für die natürlichen Modelltests (Stufe 5) nach der gezielten GPT-Restabnahme und der Festlegung von Testmodell und Budget durch den Nutzer. Kein Freigabeblocker bleibt offen. Produktübernahme weiter NO-GO (nicht Gegenstand dieser Runde). Abschnitt 13.

## 1. Zuordnung der Befunde

| K1 | Quelle (GPT / Claude) | Ergebnis | Produktänderung | Commit |
|---|---|---|---|---|
| K1-01 Bedingte Reise und abhängige P-Schritte | GPT-P5-03, CLAUDE-ARCH-R01 | bestätigt, behoben | `commands.js` (`conditionalWay`, `waitingWay`, `wayConditionText`); Zugkarte `turn_changes.js` | `29fe8a4a`, `b7e4dc9a` |
| K1-02 Schlaf, Unterkunft, Reihenfolge | CLAUDE-ARCH-R02, R05 | bestätigt, behoben; P1-unterkunft-folge bleibt akzeptierter Restbedarf | `commands.js` (`restsOnOpen` über `needs` und Auflösungsstatus, Warten auf die Ankunft) | `29fe8a4a` |
| K1-03 Lokale Suche und Gebietsgrenzen | GPT-P5-01, CLAUDE-ARCH-R11 | bestätigt, behoben, auch für Gebiete; Überkorrektur in der Wiederabnahme behoben | `world.js` (`findScope`, `snapInto`, `inScope`, `farOpen`); Rahmen eines Weges (`go.frame`, `commands.js`, `world.js`) | `29fe8a4a`, `b7e4dc9a` |
| K1-04 Halt ohne Aufbruch und Haltzeit | GPT-P5-02, CLAUDE-ARCH-R04 | bestätigt, behoben | `world.js` (`haltStays`, `wayCap`), Satz im Extractorvertrag | `29fe8a4a` |
| K1-05 Eindeutige Diensterfüllung | GPT-P5-04 | bestätigt, behoben | `trade.js` (`claimsGiven`) | `6a352d6b` |
| K1-06 Reservierte Questobjekte | GPT-P5-05, Claude §7 | bestätigt, behoben | `unlisted.js`, `world.js` | `6a352d6b` |
| K1-07 Dauerhafte Gebietsreplayprobe | CLAUDE-ARCH-R06 | umgesetzt | – (Test, Werkzeug) | `b1436de0` |
| K1-08 Schutztests | CLAUDE-ARCH-R07, R08, R09, GPT-P5-03 | umgesetzt; R07 gestrichen, R09 bestätigt | – | `b1436de0` |
| K1-09 Vertrag und Belege | CLAUDE-ARCH-R03, R04, R10 | umgesetzt | `content/commands.json`, `content/deltas.json` (je ein Satz) | `29fe8a4a` (Halt), `b1436de0` (Zeit) |
| K1-10 Zielkorpus und Referenzen | CLAUDE-ARCH-R13, GPT-P5-05 | umgesetzt; zwei Fehler der eigenen Korrekturen in der Wiederabnahme gefunden und behoben | Nachkorrektur `b7e4dc9a` (Abschnitt 2.5) | `b7e4dc9a`, `0b51b0e1` |

**Widerlegte oder eingeschränkte Verdachtsfälle:**
- K1-05 und K1-06 waren als bedingte Befunde beauftragt. Beide sind am Original bestätigt (rot gegen `e8b14676`), keiner ist widerlegt.
- CLAUDE-ARCH-R09: Das Produkt verhielt sich schon richtig (`journey.continue {alone:true}` lässt den wartenden Begleiter zurück). Es fehlte nur die Prüfung; kein Produktfehler.
- CLAUDE-ARCH-R07: Eine geschützte Sperre „geschlossene Einrichtung“ gab es nicht; die Prüfung lief mit einer ungültigen Ortszeile leer. Es wurde keine Öffnungszeitmechanik eingeführt (§14), die Behauptung ist gestrichen.
- CLAUDE-ARCH-R01, Empfehlung „Ankunft mit Begleiter bucht die abhängigen Schritte“: nicht übernommen. Nach Auftrag bleiben sie auch dann offen; die Engine ist damit strenger als die Empfehlung.
- Kontextkette b19-mage #38: Der Verdacht einer neuen ungewählten Ortsbuchung ist widerlegt. Es ist die beabsichtigte K1-03-Korrektur (Abschnitt 7.1).
- Historische Halt-Fälle (`b17-rogue#228`, `b19-warrior#332`, `ak-235#71`): Die Engine bucht für `minutes: 0` nichts. Die Abweichung im Replay entsteht im Testadapter, der keine Minuten erfindet; kein Engine-Befund.

Zurückgestellt nach §14 des Auftrags, nicht bearbeitet: CLAUDE-ARCH-R12 (freie Zahlkarte beim Ortswechsel), Öffnungszeiten, Schlaf bei Preis aus der Antwort, Kampfbalance und Brettfenster, allgemeine semantische Plannerprüfung, Save-Migration, Lore.

## 2. K1-01 bis K1-04: Bedingte Handlungen, Reise und Zeit

Alle Gegenproben stehen in `tests/v4/k1_korrektur.test.js` (31 Tests, einer davon aus der Nachkorrektur, gemeinsamer Kettenharness `tests/v4/chain_lib.js`). Sie laufen durch die echte Laufzeit: Planner-Schritte, Extractorzeilen, Fold, `validateState`. Jede Zielprobe ist gegen `e8b14676` rot und danach grün. Die Gegenproben sichern gegen Überkorrektur.

### 2.1 K1-01 Bedingte Reise

**Befund (R01):** Hing ein Weg an der Begleitung eines Nicht-Party-NPC (`guide`) oder an einer ausdrücklichen Vorbedingung (`after`), buchte die Engine die Standardankunft. Danach buchte sie auch die Schritte am Ziel: Abgabe, Auszahlung, Kauf. Die Bedingung war dabei nicht erfüllt.

**Korrektur nach §13.4.2, letzter Absatz:**
- Ein solcher Weg bleibt eine offene Reise. Das gilt für einen nicht gebuchten Weg mit `after` oder mit einem `guide`, der nicht in der Party folgt.
- Die Ankunft folgt dem offenen Reisemodell.
- Jeder davon abhängige P-Schritt bleibt NOT DONE („way conditional“), auch wenn die Antwort den Begleiter mit ankommen lässt (Abweichung von der Empfehlung in R01, verbindlich nach Auftrag).
- Ein gemeinsamer Abhängigkeitspfad (`waitingWay`) statt einzelner Sperren je Buchungsfunktion.

**Gegenproben:**
- „I follow Odo back to the hall and turn in the hunt“ mit drei Antworten:
  - ohne Begleiter und ohne Halt: Standardankunft, Abgabe NOT DONE;
  - mit Halt: er bleibt, nichts gebucht;
  - Odo tatsächlich am Ziel: Ankunft ja, Abgabe nicht.
- Ausdrückliche Vorbedingung („once the rain stops“).
- Abhängiger Kauf, persönliche Zahlung, Questannahme, Aufnahme, Dungeonzutritt und weiterer Weg: offen. Unabhängiges davor wird gebucht.
- PULSE-Halt auf dem bedingten Weg.
- Gewöhnliche Reise zur Halle mit Abgabe und ein Party-Begleiter als `guide`: bleiben gekoppelt, Ankunft und Auszahlung im selben Zug.

### 2.2 K1-02 Schlaf und Unterkunft

**Befund:**
- R02 (Original `b18-rogue#267/268`): Schlaf nach einem bedingten Hängemattenkauf lief vor dem Kauf. Der Arch-P5-Fix berücksichtigte `settled` nicht.
- R05 (Original `b19-mage#181/182`): Schlaf an einem neuen Ort lief vor dessen Ankunft; die spätere Wegzeit verschob das Aufwachen.

**Korrektur:**
- Schlaf und Rast, die über `needs` auf einen noch offenen, bedingten oder gescheiterten Kauf bauen, warten („room not booked“ bzw. „needs step n“). Das ist keine Wortliste (`bed`, `hammock`), sondern der Auflösungsstatus des vorausgesetzten Schritts.
- Schlaf oder Rast nach einem Weg zu einem noch nicht bekannten Ort warten auf dessen Ankunft („arrival pending“).
- Die gekoppelte Buchung verlangt `settled` und erfüllte Voraussetzungen.

**Gegenproben:**
- Hängematte und gewöhnliches Bett mit Preis aus der Antwort: Original R02 rot→grün.
- Kauf offen; zu wenig Gold.
- Kauf am Ziel nach gekoppeltem Weg.
- Zahlung, Weg und Schlaf bei erfüllten Bedingungen: Aufwachen am Morgen ohne Wegzeit danach.
- Bereits bezahltes Zimmer ohne neue Zahlung.
- Schlaf am Feuer draußen; Schlaf ohne `needs` neben einem offenen Kauf.
- Neuer Ort mit ungebuchter Ankunft (`b19-mage#181`) rot→grün.
- Der Originalfehler ist im Batch-Replay sichtbar beseitigt (Abschnitt 6).

**Akzeptierter Restbedarf (§14, nicht verwechseln):** Bei P1-unterkunft-folge entsteht der Zimmerpreis erst aus der Antwort. Der Schlaf derselben Nachricht wird nicht gebucht und braucht einen Folgezug. Das ist eine falsche Ablehnung ohne Fehlbuchung, keine Vorabbuchung.

### 2.3 K1-03 Grenze der nahen Suche

**Befund (R11, Original W-rueckkehr-npc-identitaet):**
- `go {new:…}` gilt als nahe Suche („here in <Siedlung>“).
- `openFind` unterschied aber nicht zwischen naher Suche und echter Reise.
- Eine falsche Elternangabe des Extractors führte deshalb zu einer Ankunft in einer anderen Siedlung, mit Reisezeit. Beispiel: Schmiede in Glassmere, Ankunft in Asterhall, 60 Minuten.

**Korrektur (verbindliche Präzisierung: Siedlungs- und Gebietsgrenzen):**
- Eine Suche bleibt in der gewählten Siedlung bzw. im Gebiet, oder ausdrücklich im Umland.
- Eine gemeldete Ortszeile außerhalb rastet in den erlaubten Bereich ein (`snapInto`). Es gibt keinen ungewählten Ortswechsel und keine Reisezeit.
- Ein bekannter Ort anderswo bleibt Weltinformation, ohne ihn dorthin zu versetzen (`overreach.noted`).
- Eine ausdrücklich gewählte Fernreise lässt jeden Ort offen.

**Gegenproben:**
- Neue Schmiede in Alderwatch.
- Falsch nach Asterhall gehängte Schmiede: rot→grün.
- Bekannter Ort anderswo.
- Gebiet Oak Wood: lokale Suche erlaubt; ein ins Reich gehängter Ort rastet ins Gebiet ein.
- Umland und Fernreise.
- Mehrere offene Wege in einer Nachricht.
- Originalfall W-rueckkehr-npc-identitaet mit Folgezug, auf dem aufgezeichneten Zustand und auf dem Gebietsmodell: rot→grün. Kein Warten vor der Ankunft, keine Wegzeit danach; die Folge endet bei Tagesanbruch.

### 2.4 K1-04 Halt ohne Aufbruch und Haltzeit

**Befund (R04; `b16-rogue-sale#58`, `b17-rogue#228`, `b19-warrior#332`, Modern `ak-235#71`):** Ein Halt ohne Aufbruch buchte die halbe Pauschale und setzte Alaric unterwegs. Eine erzählte Haltzeit konnte die Wegdauer überschreiten.

**Korrektur:**
- `halt` mit `minutes: 0` heißt „nie aufgebrochen“: keine Zeit, kein Straßenzustand, der Ausgangsort bleibt. Der Extractorvertrag sagt es ausdrücklich: „0 when he never set out (he is still where he was)“.
- Eine erzählte Haltzeit ist höchstens die autorisierte Wegdauer eines bekannten Ziels (§13.4.4), sonst höchstens `travel_cap_min`. Der Rest ist Erzählzeit.
- Ohne Minuten bleibt die halbe Wegdauer der Standard.

**Gegenproben:**
- Halt 0 auf einem Gebietsweg und in der Siedlung.
- Anteilig 20 von 60; ohne Minuten 30; überhöht höchstens 60.
- PULSE-Halt mit Fortsetzung ohne Doppelzeit.
- Reise mit anschließendem eigenem Ereignis: kein Halt.

**Adapter:** Historische Antworten melden nur `arrived:false`. Damit lässt sich ein Halt unterwegs (`b16-rogue-sale#58`) nicht von einem nie begonnenen Weg (`b17-rogue#228`, `b19-warrior#332`, `ak-235#71`) unterscheiden. `tools/extract_adapter.mjs` überträgt ihn weiter als Halt ohne Minuten und erfindet keine Minuten (Auftrag: keine erfundene Haltzeit für bessere Replay-Ergebnisse). Diese drei Fälle bleiben im Replay ein historisches Artefakt; die Engine selbst ist korrigiert.

### 2.5 Nachkorrektur in der Wiederabnahme (K1-10)

Die Wiederabnahme hat zwei Fehler der eigenen K1-Korrekturen gefunden. Beide sind vor dem Rebase behoben (Commit `b7e4dc9a`, Produkt +18/−5). Die Nachkorrektur ändert gegenüber `720e7466` keinen Replay-Fall und keinen Korpusfall; Batch, Modern und Zielkorpus sind danach erneut vollständig geprüft:

1. **K1-03 korrigierte zu weit** (gefunden in der Kontextkette, Lauf b19-warrior #93):
   - Spieler: „I climb carefully toward the third wall where the windfall apples are“, von der Gildenhalle in Alderwatch.
   - Planner: `go {new}` mit `within` = Wildnisgebiet der Obstterrassen. `within` ist im neuen Vertrag ein Altfeld; die Engine verwirft es für ein Gebiet, in dem er nicht steht, und der Weg gilt als nahe Suche.
   - Folge: Seit K1-03 rastete der gemeldete Ort in Alderwatch ein, mit 15 statt 60 Minuten. Das ist ein ungewählter Ort und eine falsche Zeitbuchung.
   - In Paket 5 lag der Ort richtig im Gebiet. Die Kette lief danach anders weiter (der erste Tod fiel auf #291 statt #223).
   - Korrektur: Der Weg merkt sich diesen Rahmen (`go.frame`, `commands.js`), und der Fund ist an ihn gebunden wie an ein `within` (`world.js`). Der Bereich der nahen Suche gilt nur für einen Weg ohne eigenen Rahmen.
   - Test: `k1_korrektur` „Kette b19-warrior #93“, rot am Stand `b1436de0`, danach grün. Gegenprobe: Ein Fund, den die Zeile in die Stadt hängt, liegt im gewählten Gebiet.
2. **Zugkarte** (gefunden im Release-Profil, `tests/ui/r276_turncard.test.js`):
   - Seit K1-01 trägt ein Schritt hinter einem bedingten Weg den Grund „way conditional“.
   - Die Karte kannte ihn nicht und schrieb „Bedingung nicht eingetreten“, auch wenn die Antwort die Ankunft bestätigt hatte.
   - Jetzt steht dort wie vorher „erst nach der Ankunft möglich; jetzt erneut senden“ (`src/ui/model/turn_changes.js`). Im Test ist nur die Erwartung des Grundes nachgeführt; die Zusicherungen zum Kartentext bleiben.

## 3. K1-05 und K1-06: Handel und Questobjekte

### 3.1 K1-05 Diensterfüllung (bestätigt)

**Befund:** `claimsGiven` gab bei zwei verschiedenen, gleich gut passenden Maßanfertigungen desselben Anbieters den zuerst bestellten Anspruch. Ein „crested dagger“ oder ein schlichter Dolch erfüllte so den Wolfskopf-Auftrag.

**Korrektur:**
- Eine gleich gute Zuordnung zu verschiedenen Ansprüchen bleibt offen; es gibt keine Auswahl nach Reihenfolge.
- Identische Ansprüche (gleicher Anbieter, gleiche Leistung) sind eine Wahl; der älteste kommt zuerst.
- Die Erfüllung trägt weiter Angebots- und Positionsreferenz.
- Keine neue Schlüsselwortheuristik.

**Tests:** `tests/v4/k1_dienste.test.js`, 8 Tests: eindeutige Leistung, Wappendolch, zwei mehrdeutige Fälle (rot→grün), identische Ansprüche, Teillieferung, Teilbezeichnung (Scheide), falscher Anbieter.

### 3.2 K1-06 Reserviertes Questobjekt (bestätigt)

**Befund (E-questobjekt):** Am Fundort eines noch nicht gefundenen Vertragsdings legte die Wiederherstellung aus den Worten der Antwort („a small engraved tin cup“) ein gewöhnliches „tin cup“ an, und er nahm es. Beim eigenen Namen wurde es dagegen als „not found“ abgewiesen. Im Folgezug kam das echte Objekt dazu; das ungewählte Ersatzstück blieb im Besitz.

**Korrektur an zwei Stellen:**
- `unlisted.js`: Am Fundort wird für das Vertragsding nichts hergestellt. Sein TAKE geht an die Geschichte, deren Antwort das Ding mit der reservierten ID bindet.
- `world.js`: Bindet die Antwort das Vertragsding, ohne dass seine TAKE-Worte es nennen, entsteht kein Ersatzstück. Der TAKE bleibt offen; ein TAKE per ID nimmt das Ding.
- Tatsächlich andere Dinge bleiben möglich. Es gibt keine Ähnlichkeitsprüfung.

**Tests:** `tests/v4/k1_questobjekt.test.js`, 9 Tests auf dem Originalzustand A0-24042, mit Ende-zu-Ende-Kette und Gegenproben (anderer Ort, schon gefunden, anderes Ding).

## 4. K1-07 bis K1-09: Tests, Vertrag und Belege

**K1-07 Gebietsreplayprobe (R06):**
- `tests/replay/area_k_chain.test.js` spielt die 60 K-Fälle des Anhangs B der Pakete 3/4 (37 Spieler-/Antwortpaare) als Kette mit Gebietsüberführung durch die aktuelle Engine.
- Erwartung je Paar, aus dem Export von `ca87eeba`: Fortschritt, READY, Abschluss, Auszahlung, XP und Stufe, im Zug, in dem `ca87eeba` sie buchte. Die 22 `[K+A]`-Paare buchen einen Zug früher (angenommene Verschiebung der Pakete 3/4); 15 sind gleich, 0 weichen ab.
- Außerdem geprüft: keine Doppelzahlung je Quest; die Summen 28 Abschlüsse, 28 Auszahlungen, 3.115 Gold, 16.925 XP.
- Gegenproben in einer Kopie machen die Probe rot: Kopplung aus, Auszahlung +1, doppelte Transaktion, ohne Gebietsüberführung.
- Sie prüft also tatsächlich Questabschluss, Geld und XP.

**K1-08 Schutztests (R07, R08, R09, GPT-P5-03):**
- `movement_chain` „A16 contract P“ ersetzt den weggefallenen Schutzanteil:
  - Ein Weg hinter einer Person her ist eine bedingte Reise; die abhängige Zahlung am Ziel bleibt NOT DONE. Am Stand `e8b14676` ist dieser Test rot.
  - Halt 0 bleibt am Ausgangsort.
  - Eine eigene Grenze („approach“) endet vor dem Gebäude.
- R09 bestätigt, keine Produktänderung: `journey.continue {alone:true}` lässt den wartenden Begleiter zurück. Neuer Verhaltenstest mit Gegenprobe.
- R07: Die Behauptung „geschlossene Einrichtung sperrt“ (`movement_chain` E2, `r286_open_authority`) ist gestrichen. Die Ortszeile war ungültig, die Prüfung lief leer. Eine verbindliche P-Regel gibt es nicht, und Öffnungszeiten sind nach §14 zurückgestellt; deshalb wurde keine Mechanik eingeführt.
- R08: Gegenprobe D nutzt eine gültige Ortszeile, und der Kauf findet in der Chandlery statt.

**K1-09 Vertrag und Belege (R03, R04, R10):**
- Planner-Tätigkeitszeile „dusk or sunset = evening“ (+26 Zeichen je Plannerprompt).
- Halt-Satz im Extractorvertrag (+76 Zeichen).
- Die festen Promptlängen in `r285_planner_contract` und die Obergrenze „Promptzuwachs kompensiert“ sind um genau diese 26 Zeichen nachgeführt, gemessen an `e8b14676`.
- `replay_class_reconciliation.json` nennt die aktuellen Zeilen („L… Stand K1“).
- `docs/TESTS.md` hat einen eigenen Abschnitt zur Korrekturrunde 1.
- Der Kanonentwurf ist ergänzt (Abschnitt 10).

## 5. K1-10: Korrigierte Zielkorpusbewertung

`tests/corpus/target/assessment_arch5.json` und `docs/ARCH5_ABNAHME.json`:
- Neu bewertet auf dem Stand `b1436de0`, je mit `--gold` und `--gold --areas`; an `b7e4dc9a` wiederholt, beide Läufe identisch.
- Die Werte von Paket 5 bleiben daneben erhalten (`paket5`, `gemessen_paket5`).
- Die historischen Originale sind unverändert.
- Gegen Paket 5 ändern sich 4 Fälle mechanisch: P1-unterkunft-folge, W-rueckkehr-npc-identitaet, R-leiche-tragen, E-questobjekt.

**Regeln:**
- Nicht messbare Fälle fehlen in Zähler und Nenner, auch bei der Wiederherstellung.
- Wiederhergestellt ist nur eine vollständige Nachholung der ursprünglich gewählten Handlung: kein ungewähltes Ersatzobjekt, keine falsche Identität. Eine erfolgreiche andere Folgehandlung genügt nicht.
- **Keine Quote.** Der Korpus ist eine Regressionsprobe auf alten Antworten, keine Erfolgsmessung des neuen Vertrags (R13). Die natürlichen Zielwerte aus §13.10 misst erst Stufe 5.

| Größe | Paket 5 | Korrekturrunde 1 |
|---|---|---|
| Fälle / legitim | 44 / 43 | 44 / 43 |
| bewertbar legitim | 28 | 29 (P1-persoenliche-zahlung jetzt messbar) |
| sofort erfolgreich | 21 | 20 |
| korrekte Ablehnung (nicht legitimer Fall) | „2/2“ | 1: P1-preiswille |
| falsche Ablehnung | 3 | 7 |
| P-Fehlbuchung | 4 | 2 |
| nicht messbar | 14 | 14 (P1-kauf-erzaehlt neu, P1-persoenliche-zahlung heraus) |
| Wiederherstellung | „6/9“ | 8 Gelegenheiten, 1 vollständig (E-questobjekt) |
| NPC-Rückkehr | „2/4“ | 3 messbar, 2 wiederverwendet; 1 nicht messbar |

**Ursache getrennt ausgewiesen:**
- Engine:
  - falsche Ablehnung P1-persoenliche-zahlung (R12, zurückgestellt; A0 gleich);
  - falsche Ablehnung P1-unterkunft-folge (akzeptierter Restbedarf §14);
  - **keine engine-bedingte P-Fehlbuchung**.
- Modellabhängig (aufgezeichnete Planner- oder Extractorantwort):
  - falsche Ablehnung P1-bestellung-uebergabe, P1-unterkunft-zahlung, W-rueckkehr-npc-identitaet, R-leiche-tragen, E-questobjekt;
  - P-Fehlbuchung P1-verkauf-besitz und R-jagdsuche-wille. Beide sind Altbefunde; das Review empfiehlt dafür keine Vorabkorrektur.

**Umsetzung der Einordnungen aus Claude §7:**

| Fall | Paket 5 | Jetzt | Grund |
|---|---|---|---|
| P1-persoenliche-zahlung | nicht messbar | falsche Ablehnung (Engine, R12) | Die Zahlkarte verfällt beim Weg im selben Zug. |
| R-gekoppelt-abgabe | wiederhergestellt | nicht gezählt | Der Folgezug ist der Zug oben; der eigene Zug ist nicht messbar. |
| P1-unterkunft-folge | wiederhergestellt | nicht wiederhergestellt | Die Decke bleibt `pending`. Die Fallprüfung „coin −5“ ist entfernt, weil der richtige Kauf −6 kostet. Seit K1-02 wartet der Schlaf. |
| P1-kauf-erzaehlt | korrekt abgelehnt | nicht messbar | Das Manifest sagt legitim; die alten Angebotszeilen tragen qty 1. |
| E-questobjekt | P-Fehlbuchung, „wiederhergestellt“ | falsche Ablehnung, vollständig wiederhergestellt | Seit K1-06 gibt es kein Ersatzstück. Der Folgezug nimmt das reservierte Objekt. |
| W-rueckkehr-npc-identitaet | P-Fehlbuchung (Engine) | falsche Ablehnung (Planner), nicht wiederhergestellt | Die Zeitfehlbuchung ist behoben (K1-03/K1-02). Die zweite Identität stammt aus `{new}` des Planners. |
| R-jagdsuche-wille | keine Gelegenheit | Gelegenheit, nicht wiederhergestellt | Der Folgezug handelt am Färberhaus weiter. |
| P1-registrierung-planer, P1-bestellung-wiederholt, R-ankunft-gilde | im Zähler | nicht gezählt | Der eigene Zug ist nicht messbar. |

**R-leiche-tragen (neu durch K1-01):**
- In Paket 5 wurde die Abgabe gebucht (+55, abgeschlossen).
- Jetzt bleibt sie NOT DONE („way conditional“), weil der aufgezeichnete Planner `after: "Osmund is carried back across the ford"` setzte, also Alarics eigenen vorherigen Schritt.
- Gegenprobe in einer Kopie mit `after: null`: +55, Quest abgeschlossen, im selben Zug.
- Das ist eine modellabhängige falsche Ablehnung ohne Fehlbuchung. Der Vertrag sagt bereits „after is only something he waits for“. Die Häufigkeit misst erst Stufe 5 (Risiko, Abschnitt 9).

## 6. Replay: neue Abweichungen und Rebase

**Batch gegen `720e7466`:** 2.235 Fälle, 7 abweichend. Alle 7 sind mit exaktem Fingerabdruck, Kategorie und Begründung abgenommen; 0 über eine Regel, 0 offen. Die 1.348 Abweichungen von Paket 5 sind nicht berührt.

| Fall | Kategorie | Ursache |
|---|---|---|
| `b17-rogue#34` | Protokoll | K1-04: 75 Minuten Reise werden 60 Reise und 15 Erzählzeit; gleiche Uhr. |
| `b17-warrior#63` | mechanisch | K1-02: Rast nach `{new: an inn}` wartet auf die Ankunft. Die Ankunft in Alderwatch und 60 Minuten kommen mit der Antwort. Die Rast wird in keinem Stand gebucht. |
| `b18-rogue#211` | Protokoll (Diagnose) | K1-02: „arrival pending“ statt Rückfrage „how long?“ |
| `b18-rogue#267` | mechanisch | K1-02, Original R02: Der Schlaf (668 min) auf einem bedingten Hängemattenkauf wird jetzt mit „room not booked“ abgelehnt. |
| `b18-warrior#385` | Protokoll (Diagnose) | wie `b18-rogue#211` |
| `b19-mage#79` | mechanisch | K1-02: Der Schlaf (581 min) vor der Ankunft am neuen Schuppen ist jetzt „arrival pending“. Der PULSE-Wurf fällt auf einen anderen Uhrstand (danger statt meeting) und bucht im Zug nichts weiter. |
| `b19-mage#181` | mechanisch | K1-02, Original R05: Der Schlaf (760 min) vor der Ankunft an der Hütte ist jetzt „arrival pending“. |

Keine der sieben Abweichungen ist eine neue P-Fehlbuchung. Vier entfernen eine ungewählte Zeit- oder Erholungsbuchung (R02/R05), drei ändern nur Protokoll oder Diagnose.

**Modern gegen die Gold-Referenz `720e7466`:**
- 298 Fälle, 0 offen.
- 252 Fälle sind über zwei Promptregeln abgenommen:
  - `plan`/`plan_repair`: Tätigkeitszeile (K1-09);
  - `extract`/`extract_emergency`: Halt-Satz (K1-04/K1-09).
- Die bekannten Fehlerfälle `vale-242#24/#34` sind einzeln abgenommen; nur ihr Extraktionsprompt ändert sich.
- Ausgabe und Welt sind in allen 298 Fällen gleich. Die Pfade sind unverändert: dieselben 9 unvollständigen physischen Pfade, 37 ungenutzte Folgeantworten, kein zusätzlicher Aufruf.
- **Gegenprobe:** dieselbe Engine mit den Vertragstexten von `e8b14676` ergibt 0 offen. Die Promptänderungen haben keine andere Ursache.

**Rebase** nach der Abnahme und nach der Nachkorrektur, auf den Produktstand `b7e4dc9a`:
- Batch `previous` `720e7466`; Modern voll verglichen.
- Danach 0 abweichend bzw. 0 offen.
- Die Abnahmelisten liegen unverändert in `tests/replay/reference/arch5/k1_accepted.json`. `accepted.json` und `modern_accepted.json` beginnen leer.
- Herkunft: `tests/replay/reference/README.md`.

## 7. Durchgeführte Prüfungen

| Nr. (§15) | Prüfung | Ergebnis |
|---|---|---|
| 1 | betroffene Unit-/Core-Tests | am Endstand `test:core` 3.868/3.868, `test:ui` 279/279 (davor rot: `r276_turncard` C1, behoben in der Nachkorrektur) |
| 2 | Gegenproben K1-01–06 | `k1_korrektur` 31, `k1_dienste` 8, `k1_questobjekt` 9; rot gegen `e8b14676` (die Rahmenprobe rot gegen `b1436de0`), grün am Stand K1 |
| 3 | Gebietsreplayprobe | `area_k_chain` 4/4 |
| 4 | Originalfallketten | rot→grün gegen `e8b14676`: R02 (`b18-rogue#267`, Hängematte), R05 (`b19-mage#181`), R11 (Schmiede Glassmere/Asterhall), W-rueckkehr-npc-identitaet mit Folgezug auf aufgezeichnetem Zustand und Gebietsmodell, E-questobjekt Ende-zu-Ende auf A0-24042; gegen `b1436de0`: Kette b19-warrior #93. Alle 44 Korpusfälle mit ihren Folgezügen laufen über `tools/corpus/run.mjs` (an `b1436de0` und `b7e4dc9a` identisch) |
| 5 | Batch-Replay | 7 abweichend, alle abgenommen; nach dem Rebase 0 |
| 6 | Modern-Replay | 0 offen (252 Promptregel, 2 bekannte Fehler einzeln); nach dem Rebase 0 |
| 7 | Release-Profil | `npm run test:release` am Endstand: 435 Testdateien + 2 Korpusvergleiche, 4.306/4.306 (nichts übersprungen, kein `todo`), Batch 2.235 Fälle 0 abweichend, Modern 298 Fälle 0 offen, 259 s. Dazu `test:tools` 249/249 und `npm run smoke:st:isolated` 72/72 (Anlass: Zugkartenzeile im UI-Modell) |
| 8 | Kontextkette | `tools/replay/context_chain.mjs` am Endstand gegen `e8b14676`: Abschnitt 7.1 |

### 7.1 Kontextkette

`node tools/replay/context_chain.mjs` spielt die 10 Batchläufe als eigene Kette jeder Engine (eigene Aufzeichnungen, aufgezeichnete Modellantworten in Aufrufreihenfolge, keine Modellaufrufe). Endstand `b7e4dc9a` gegen Paket 5 (`e8b14676`):

| Größe | Paket 5 | Korrekturrunde 1 |
|---|---|---|
| Läufe / Spielerzüge / Antworten / Fehler | 10 / 1.203 / 1.032 / 0 | 10 / 1.203 / 1.032 / 0 |
| Plannerfehler, erzwungene Züge, Tode | je Lauf gleich; Tode `b17-rogue#185`, `b18-rogue#69`, `b18-warrior#125`, `b19-warrior#223` | gleich |
| Planneraufrufe (alle / Story / Kampf) | 893 / 406 / 277 | 893 / 406 / 277 |
| Extractoraufrufe (alle) | 1.049 | 1.049 |
| Planner-Systemprompt Story / Kampf (Zeichen) | 51.150 / 21.314 | 51.176 / 21.340 (+26, Tätigkeitszeile) |
| Extractor-Systemprompt (Zeichen) | 35.872 | 35.948 (+76, Halt-Satz) |
| dynamischer Teil im Mittel, Planner / Extractor | 7.697 / 10.002 | 7.713 / 10.008 |
| Erzählerblock im Mittel (Zeichen) | 11.964 | 11.963 |

- Es gibt keinen zusätzlichen Modellaufruf, und die Prompts wachsen nur um die zwei Vertragssätze.
- **Vor der Nachkorrektur** (Stand `b1436de0`) lief b19-warrior ab #94 anders (erster Tod #291 statt #223, 41 statt 29 Plannerfehler); Ursache war die Überkorrektur von K1-03 (Abschnitt 2.5). Am Endstand ist der Lauf wieder gleich.
- **Einziger verbleibender Zustandsunterschied, b19-mage #37/#38** (an `b1436de0` und am Endstand gleich): Die Kette verwirft in #35 den aufgezeichneten Plan „I walk back west to Ashbridge and at the Guild hall …“ (Schemafehler der Quest-ID, in beiden Ständen gleich). Alaric bleibt deshalb laut Zustand am Steinbruchweg, einem Gebiet. In #37 sucht er „the broker counter“ (`go {new}`, nahe Suche). Paket 5 setzte ihn mit der Antwort in die bekannte Gildenhalle von Ashbridge, mit 60 Minuten Reisezeit, ohne gewählten Weg: genau die Fehlerklasse R11. Seit K1-03 bleibt der Fund im Gebiet, in dem er steht, mit der lokalen Pauschale von 15 Minuten (ein Ort und ein Innenraum mehr im Endzustand). Ab #44 stimmen Ort und Uhr beider Stände wieder überein. Der merkwürdige Ort (eine Maklertheke am Steinbruchweg) folgt aus dem verworfenen Plan, nicht aus K1. Die Engine prüft die Plausibilität eines gemeldeten Ortsnamens bewusst nicht (kein semantischer Validator).

**Nicht ausgeführt:**
- Weitere Host-Modi (`isolated.mjs --mode both`, `trade_hud`, `narrator_streaming`): Geändert ist nur der Text einer Zugkartenzeile im UI-Modell (`turn_changes.js`), geprüft in `test:ui` und im isolierten Smoke. Kein Host-, Persistenz- oder Revisionspfad ist geändert (§15).
- Natürliche Läufe, persönlicher Test, kostenpflichtige Aufrufe: nicht freigegeben.

## 8. Entfernte bzw. bewusst nicht eingeführte Mechanismen

- **Nicht eingeführt:**
  - Ankunftsnachweis, Anwesenheitsbeweis, Wortlisten für Unterkunft, semantischer Validator, zusätzlicher Modellaufruf;
  - Öffnungszeiten;
  - Mitnahme alter Zahlkarten (R12);
  - Schlaf auf einem Preis aus der Antwort;
  - Save-Migration.
- **Entfernt:** die leerlaufenden Behauptungen „geschlossene Einrichtung sperrt“ (Tests) und die nicht belastbaren Quoten 6/9 und 2/2 (Belege).
- **Gemeinsame Pfade statt Einzelsperren:**
  - `waitingWay` für alle abhängigen Schritte eines bedingten Wegs;
  - `restsOnOpen` über `needs` für Schlaf und Rast;
  - `findScope`/`snapInto` für alle offenen Funde eines Zugs.

## 9. Verbleibende bekannte Risiken

- **P1-unterkunft-folge:** Schlaf bei einem Zimmerpreis, der erst aus der Antwort kommt, braucht einen Folgezug. Das ist akzeptierter Restbedarf nach §14; eine Erweiterung wäre eine Nutzerentscheidung.
- **R12, P1-persoenliche-zahlung:** Eine freie Zahlkarte verfällt beim Ortswechsel im selben Zug. A0 verhält sich gleich; zurückgestellt.
- **Strenge von K1-01:** Setzt der Planner Alarics eigenen vorherigen Schritt als `after` (R-leiche-tragen), bleiben abhängige P-Schritte offen. Das ist eine falsche Ablehnung, nie eine Fehlbuchung. Die Häufigkeit misst Stufe 5.
- **Planerfehler aus alten Antworten**, unter dem geltenden Vertrag möglich, ohne Wächter: `give` vor dem Gebot (P1-verkauf-besitz) und `continue` am falschen Ziel (R-jagdsuche-wille). Altbefunde, zuerst in Stufe 5 zu messen.
- **Erzählerzeile beim Rahmen eines Weges:** Für einen Weg mit `go.frame` (ein Ort, ausdrücklich in einem Gebiet anderswo gesucht) nennt die Szenenzeile des Erzählers weiter die nahe Suche „here in <Siedlung>“, wie seit Paket 3 für jedes verworfene `within`. Die Buchung ist richtig (Ort im Gebiet, Wegzeit); die Erzählung kann den Weg kürzer schildern. Nur V, keine Produktänderung in dieser Runde; in Stufe 5 zu beobachten.
- **Historische Halt-Artefakte** im Replay (`b17-rogue#228`, `b19-warrior#332`, `ak-235#71`): Der Adapter erfindet keine Minuten. Die Engine bucht für `minutes: 0` korrekt nichts.
- **Weitere Punkte:**
  - Brett-Populationsfenster (Balance, §14);
  - Autosave-Seitenfehler TECH-17 (bekannt seit E0);
  - Gebietsüberführung und Adapter sind Testwerkzeuge, alte Spielstände werden nicht migriert.

## 10. Kanonentwurf

`recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md` ist ergänzt und bleibt Entwurf; `02_DESIGN_KANON.md` ist unverändert. Neu sind:
- bedingte Reise mit dem Umfang abhängiger Schritte (K1-01) und Schlaf auf offenem Kauf oder vor der Ankunft (K1-02);
- geschützte Grenze der nahen Suche (K1-03);
- Halt ohne Aufbruch, maximale Haltzeit, Halt ohne Minutenangabe (K1-04);
- eindeutige Diensterfüllung (K1-05) und reservierte Questobjekte (K1-06);
- gewöhnliche Rückkehr einer Person gegenüber mechanisch gebundener Abwesenheit und dem wartenden Partymitglied.

## 11. Kritische Abschlussprüfung (§16)

| Frage | Antwort |
|---|---|
| Sind R01, R02 und R11 geschlossen? | Ja. Jede Originalprobe ist rot gegen `e8b14676` und grün am Stand K1. Die Originalfälle `b18-rogue#267` und `b19-mage#181` sind im Batch-Replay sichtbar korrigiert. |
| R11 auch für Gebietsgrenzen? | Ja. Eine lokale Suche in Oak Wood ist erlaubt, ein ins Reich gehängter Ort rastet ins Gebiet ein; W-rueckkehr-npc-identitaet ist auch auf dem Gebietsmodell geprüft. Ein ausdrücklich in einem Gebiet anderswo gesuchter Ort liegt dort, mit Wegzeit, und rastet nicht in die Ausgangssiedlung ein (Nachkorrektur, Kette b19-warrior #93). |
| Bleiben abhängige P-Schritte offen? | Ja: Kauf, persönliche Zahlung, Annahme, Abgabe, Dungeonzutritt, Aufnahme und weiterer Weg, auch wenn der Begleiter am Ziel gemeldet wird. |
| Ist der originale Schlaffehler beseitigt? | Ja: R02 (`b18-rogue#267`) und R05 (`b19-mage#181`). |
| Halt ohne Aufbruch ohne Zeit und Ortswechsel? | Ja für `minutes: 0` (Engine und Vertrag). Historische Antworten ohne Minuten bleiben ein Adapterartefakt. |
| Legitime Reise, Kauf und Schlaf weiter zuverlässig? | Ja in den Gegenproben: gewöhnliche gekoppelte Reise mit Abgabe, Party-Begleiter, bezahltes Zimmer, Schlaf am Feuer, Zahlung, Weg und Schlaf. Batch und Modern zeigen keine weitere Änderung. Die 60 K-Fälle buchen Abschluss, Geld und XP wie `ca87eeba`. |
| Sind K1-05 und K1-06 bestätigt? | Beide bestätigt und korrigiert. |
| Prüft die Gebietsprobe Abschluss, Geld und XP? | Ja, je Paar und in Summe; die Gegenproben machen sie rot. |
| Sind die irreführenden Aussagen korrigiert? | Ja: 6/9, 2/2, „geschlossene Einrichtung sperrt“, die Gegenprobe D, die P1-unterkunft-folge-Prüfung coin −5 und veraltete Zeilenverweise. |
| Nicht unnötig verkompliziert? | +165/−27 Produktzeilen (davon +18/−5 Nachkorrektur), drei gemeinsame Pfade und ein Feld für den Rahmen eines Weges, zwei Vertragssätze, kein neuer Modellaufruf, keine neue Mechanik. |

## 12. Exakte Commits

| Stand | Commit |
|---|---|
| Ausgangspunkt (Abschluss Paket 5) | `e8b14676e4c410d58bb508ba8cf347db56df3691` |
| K1-01–04 (Produkt, Halt-Satz im Extractorvertrag) | `29fe8a4a` |
| K1-05/06 (Produkt) | `6a352d6b` |
| K1-07–09 (Tests, Tätigkeitszeile im Plannervertrag, Belege) | `b1436de092c893b7a07105ab8af27aa51a408f60` |
| Nachkorrektur K1-10 (Rahmen eines Weges, Zugkarte); letzte Produktänderung | `b7e4dc9aa6bda76d23182ee8861adeb8329d24c9` |
| K1-10 und Wiederabnahme (Zielkorpus, Referenzen, Belege), Commit 4 | `0b51b0e1522992cfb4c5b0c2b0764892ab312fab` |
| Neue Batch- und Modern-Referenz | Produktstand `b7e4dc9a`, geschrieben in `0b51b0e1` |
| main vor diesem Bericht | `bcc02ac0573744962723c100a6203548a8a76ce1` |

Verträge: Planner `plan-c0.8-exp-arch4` (Tätigkeitszeile in `content/commands.json`, `cmd-1.12-exp-arch1`) und Extractor `extract-6.0-exp-arch4` (halt-Satz in `content/deltas.json`, `delta-2.0-exp-arch4`), je um einen Satz ergänzt; die Experimentkennungen bleiben unverändert. Engine `4.3.0-c.6.6.287` ohne Versionsanhebung.

## 13. Urteil

**Technisches GO für die natürlichen Modelltests (Stufe 5) nach der gezielten GPT-Restabnahme.** Testmodell und Budget legt danach der Nutzer fest. Begründung:

- **Freigabeblocker geschlossen:** Die drei Befunde, die der Claude-Review als NO-GO-Grund nannte (CLAUDE-ARCH-R01, R02, R11), sind am Original rot→grün geprüft. Die Originalfälle `b18-rogue#267` und `b19-mage#181` sind im Batch-Replay sichtbar korrigiert. Ebenso korrigiert sind die bestätigten GPT-Befunde GPT-P5-01–05.
- **Keine neue Fehlbuchung:**
  - Batch: alle sieben Abweichungen gegen Paket 5 einzeln erklärt; vier entfernen eine ungewählte Buchung, drei betreffen nur Protokoll oder Diagnose.
  - Modern: Ausgabe und Welt in allen 298 Fällen gleich.
  - Kontextkette: der einzige Unterschied ist eine beabsichtigte Korrektur.
  - Zielkorpus: keine engine-bedingte P-Fehlbuchung.
- **Eigene Fehler gefunden und behoben:** Die Wiederabnahme hat zwei Fehler der Korrekturen selbst gefunden (Abschnitt 2.5). Beide sind mit Rot/Grün-Probe behoben, bevor die Referenz neu geschrieben wurde.
- **Abnahme vollständig grün:** Release, `test:tools` und isolierter Host-Smoke sind grün. Es gibt keinen zusätzlichen Modellaufruf, und der Prompt ist nur um zwei Vertragssätze länger.
- **Keine neue Mechanik:** Es gibt keine Rückkehr zu Ankunftsnachweis, Anwesenheitsbeweis, Wortlisten oder Validatoren.

**Ausdrücklich nicht freigegeben:**
- Produktübernahme, Versionsanhebung, persönlicher Test und Kanonbereinigung;
- Korrekturrunde 2 (nicht beauftragt).

**Für Stufe 5 zu beobachten (Abschnitt 9):**
- falsche Ablehnungen durch die Strenge von K1-01 und durch Schlaf bei einem Preis aus der Antwort (P1-unterkunft-folge, §14);
- die freie Zahlkarte (R12);
- Planerfehler aus alten Antworten (P1-verkauf-besitz, R-jagdsuche-wille);
- die Erzählerzeile beim Rahmen eines Weges.

Die Strenge von K1-01, der Schlaf bei Preis aus der Antwort und die Zahlkarte führen höchstens zu einer falschen Ablehnung, also einem Folgezug; die Erzählerzeile betrifft nur die Darstellung. Die beiden Planerfehler sind modellabhängige Altbefunde aus alten Antworten, keine Folge dieser Runde; ihre Häufigkeit unter dem geltenden Vertrag zeigt erst Stufe 5.

**Stand der Korrekturrunden: 1 von höchstens 2 (§13.10.4).**
