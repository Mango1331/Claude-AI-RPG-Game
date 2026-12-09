# Avereth – Architekturtransformation Pakete 3 und 4

Stand: 9. Dezember 2026. Branch `experiment/287-architecture-simplification` (Experiment, keine reguläre Engineversion, keine Produktübernahme). Verbindlicher Plan: `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13 und §14.

Kurzfassung:
- **Paket 3** (Reise, Jagd) ist als Zwischenstand `ac79312e` gesichert, ohne eigene Abnahme (§2 des Auftrags).
- **Paket 4** ist umgesetzt: Extractorvertrag in JSON Lines, zeilenweise Übernahme, `unlisted`, Fehlertoleranz und Handelsabschluss (`8df0b65b`).
- **Abschlusskorrekturen:** Die Abschlusskorrekturen (`5ba2a922`) beheben die beim Einzelabgleich der Tests gefundenen Engine-Regressionen.
- **Restfehler:** Im Endstand sind die Profile core, ui und tools grün (ohne `skip`/`todo`), und der isolierte Host-Smoke besteht mit 72/72. Rot bleibt bewusst der Replay-Check gegen die Referenz .287 mit 1360 offenen Abweichungen; der Rebase gehört zu Paket 5. Die 112 Fälle mit geändertem P-Ergebnis gegenüber `ca87eeba` sind einzeln erklärt (Anhang B). Die Commitnachricht von `8df0b65b` enthält zwei unzutreffende Angaben, die Abschnitt 8.2 richtigstellt: `patch82` war vorher grün, und `user05_qol` gehört nicht zu Paket 5.
- **Nicht geprüft:** Eine vollständige Release-Abnahme, eine bezahlte Modellmessung und ein persönlicher Spieltest fanden nicht statt.

## 1. GPT-P2-01 bis -06

| Punkt | Ergebnis | Ort | Nachweis |
|---|---|---|---|
| GPT-P2-01 Reparatur behält die gewählte Ware | korrigiert: „sword“/„iron sword“ dieselbe Ware, „iron sword“/„iron shield“ nicht; ein gemeinsames Wort genügt nicht | `interpret.js` `narrowConsent` | `tests/v4/arch3_gpt_p2.test.js` (Gegenproben vor der Korrektur rot) |
| GPT-P2-02 Empfängerbedingung am Schalter | schlichte Rolle bleibt institutionell; eine eingeschränkte Rolle („the senior clerk“) ist Empfängerbedingung | `commands.js` `deskTaker` | ebd. |
| GPT-P2-03 eindeutiger Leistungsanspruch | `service.granted` trägt Angebot und Position; gleichartige Positionen und kombinierte Käufe ergeben je einen Anspruch | `trade.js` `bookPurchase`, `domain.js` `soldUnder` (nur für ältere Ereignisse) | ebd.; Replay: 22 Fälle tragen nur `offer`/`line` zusätzlich |
| GPT-P2-04 veränderliche Heimat | Heimat ändert sich nur bei ausdrücklichem Umzug oder Stellenwechsel (`home_change`: moved/new_job); sonst rastet die Heimatangabe ein, ohne Ablehnung; erste Heimat für eine Person ohne Heimat an einem bekannten Ort | `world.js` Personenzeilen | `tests/v4/arch4_people.test.js` |
| GPT-P2-05 Identität getrennt von Präsenz | id/ref → diese Person; Name → genau ein Treffer wird wiederverwendet, mehrere → keine willkürliche Wahl (neue Person ohne Bindung); Rolle ohne Namen → nur die eine lebende Person dieser Rolle hier/mit Heimat hier; Präsenzzeilen ändern nie die Identität | `world.js` `personSteps`, `personIdentity`, `roleBound` | `arch4_people.test.js`; Restrisiko „Dole“ in Abschnitt 10 |
| GPT-P2-06 Rückkehr trotz früherer Abwesenheit | `person {id, here:true}` holt zurück; geschützt sind Tote, anderswo wartende Gefährten und in laufende mechanisch gebundene Handlungen (Kampf andernorts) Gebundene | `world.js` | `arch4_people.test.js` |

Die Punkte 01 bis 03 sind als eigener Commit `ca87eeba` gesichert, 04 bis 06 im Paket-4-Commit.

## 2. Reise und Jagd (Paket 3, §13.4)

### 2.1 Reise
- **Offene Reise:**
  - Die Standardankunft wird vor der Übernahme der Erzählung gebucht (`world.js` Ankunftsschleife, `src/v4/arrival.js`).
  - Die Meldung `halt {step, reason, minutes}` hält ihn unterwegs an.
  - Die Zeit ist proportional: Erzählte Minuten werden höchstens bis zur Reisegrenze gebucht, ohne Angabe die Hälfte der Grundzeit.
  - Bei Unterbrechung gilt der bestehende Fortsetzungspfad (Ziel als Absicht).
  - Es gibt keine Ankunftsbelege mehr.
- **Gekoppelte Reise:**
  - Folgen der Nachricht abhängige P-Schritte, ist die Ankunft schon in der Befehlsphase Tatsache (`commands.js` `COUPLED_STEPS`, `coupledStep`, `coupledPeople`, `go.booked`).
  - Die P-Schritte laufen vor der Erzählung.
  - Ein PULSE-Halt lässt sie NICHT ERFOLGT.
  - Erzählt die Antwort trotzdem eine Unterbrechung, bleibt die Buchung. Es folgen der Hinweis „COUPLED TRAVEL —“ und `moves.coupled_contradiction` mit Swipe.
  - Eine Bedingung einer Nicht-Gruppen-NSC hält die Reise offen.
- **Lokale Bewegung:**
  - Ein neuer Ort in seiner Siedlung, seinem Gebiet oder Dungeon ist kein Weg (`go.nearby`). Dorthin setzt ihn die Ortszeile der Antwort (`place … alaric_here`).
  - Ein bekanntes Gebäude: der Schritt vor seine Tür.
  - Ohne eigenen Schritt wechselt er nie die Siedlung oder das Gebiet.
- **Zeit:**
  - Es gilt eine flache Grundzeit je Ankunft (`arrivalFloor`).
  - Erzählte Zeit wird zuerst gegen Gebuchtes angerechnet; es gibt keine Doppelbuchung.
  - `reportedArrivals` und `lastRoadLeg` sind entfernt.
  - Schlaf im Zimmer und b17-warrior#188: In verketteter Wiedergabe bucht #187 die Nacht schon in der Befehlsphase (691 Minuten, `booked_min` 691, Uhr 2669 → 3360). #188 bucht keine weitere Zeit und lehnt nichts ab; es gibt keine Doppelbuchung. Die Einzelfall-Abweichung von #188 im Replay kommt vom aufgezeichneten Vorzustand des alten Builds (`booked_min` 0).
- **Mikrogeografie entfernt:**
  - Annäherungs-Endpunkte, Durchgangspunkte und `forced_by`-Versetzungen;
  - lokale Zwischenschritte und Ankunftsbelege (Details in Abschnitt 6).

### 2.2 Jagd
- **Populationen und `habitat`:**
  - Populationen liegen an Gebieten (`area.populations`, `src/v4/population.js`).
  - Die Engine setzt `habitat` (nächstes Gebiet der Ortskette).
  - Die Zugehörigkeit wird berechnet (`habitat` plus `sameSpecies`).
- **Jagdort des Bretts:**
  - Der Jagdort wird zum Gebiet aufgelöst, ein ausdrücklich genannter Elternort hat Vorrang (`guild.js` `huntGround`, `namedParent`).
  - Gegenprobe: das Zollhaus.
- **Entfernt:**
  - Ortsketten-Populationen (`populationAt`, `populationsAt`, `place.population`, `entity.population_at`);
  - PLACE ANCESTRY im Katalog und in den Kontextquellen;
  - die Meldung `area`;
  - Geschwister und Kinder im gestuften Verzeichnis.
- **Behalten bzw. aus K3 vereinfacht übernommen:**
  - `quarry` (`src/v4/quarry.js`);
  - `huntOwed` (`pulse.js`);
  - `unreceived` (`turn.js`).
- **Zählbedingungen (`guild.js` `huntCredit`):**
  - Nur eine Tötung durch ihn oder seine Gruppe im Jagdgebiet, an der Zielart und der Lebensstufe des Vertrags, zählt.
  - Kein Kredit gibt es für einen Leichenfund, eine Fremdtötung oder einen nur erzählten Tod (Zeile `dead`: Status mit Quelle Erzählung, `defeatTally` ignoriert sie).
  - Nachweis: `tests/v4/p3h_hunt_area.test.js`, jede Bedingung positiv und negativ.
- **Alte Spielstände:** Es gibt keine Migration (keine Kompatibilitätsschicht). Alte Aufzeichnungen laufen im Test über `tests/helpers/area_model.js` aufs Gebietsmodell, gekennzeichnet als ADAPTED. Ohne diese Überführung fehlen auf alten Spielständen Jagdauszahlungen; mit ihr kehren sie zurück (Gegenprobe im Zwischenstand).

## 3. Extractorvertrag (Paket 4, §13.7)
- **JSON Lines** (`content/deltas.json` delta-2.0-exp-arch4, `extract.js` extract-6.0-exp-arch4):
  - eine Zeile je Folge;
  - Antwortzeilen `{"type":"answer","step":"N", …}`;
  - kein Umschlag `{scene, expected, deltas}` und kein Feld `scene` je Zeile.
- **34 Zeilentypen:**
  - person, gone, creature, dead, object, object_moved, place, dungeon, passage, halt, position, aware, hostile, intent, fact, learn, attitude, memory, thread, time, recover, party, overreach, feature;
  - P: offer, bid, coin.gift, coerce, quest.offer, quest.detail, quest.progress, quest.ready, quest.close, listing.gone.
- **Es gibt keinen parallelen JSON-Extractor.** Alte aufgezeichnete Antworten laufen nur in Tests und Werkzeugen über `tools/extract_adapter.mjs` (gekennzeichnet).
- **Zeilenweise Übernahme:**
  - Eine kaputte Zeile wird einzeln verworfen.
  - Es gibt keine Abhängigkeitskaskade.
  - Eigene Voraussetzungen von P-Zeilen bleiben (z. B. `depends_on` bei Questzeilen, Anwesenheit von Verkäufer oder Empfänger, Zustimmung, Preis, Gebühr, Verwahrung).
- **Einrasten statt Ablehnung bei D/V/S:**
  - Die Regeln place, area, elsewhere, world_canon, identity_subject, entity_fact, group_fact, object_identity (ausgenommen Questobjekte), presence, home, gate, halt und dead rasten ein (Diagnose `snaps`).
  - Entfallen sind npc_presence, npc_continuity, creature_continuity, dungeon_foe_thread und scene_context.
  - Es gibt keine neue Ablehnungsregel.
- **Personen:** siehe Abschnitt 1 (GPT-P2-04 bis -06).
  - Eine P-Referenz wird nie geraten: Bei unklarer Identität bleibt die Buchung offen (`open_p_identity`), mit Hinweis.
  - Eine P-Übergabe durch jemanden, der zu Zugbeginn bei ihm war, gilt nach der Standardankunft (`presentAtStart`).
- **`position`/`aware` nur für Anwesende.** Wahrnehmung versetzt niemanden. Die Wahrnehmung am Zugende bleibt; die Zwischenwahrnehmungen sind entfernt.
- **Prompt:** Der Systemprompt des Extractors schrumpft von 58.405 auf 35.542 Zeichen (leerer Katalog, gleiche Messung beider Stände), die Meldungstypen von 38 auf 34.

## 4. Wiederaufnahme und Fehlertoleranz (§13.7.4, §13.7.5)
- **Ein Aufruf mit vollem Vertrag:**
  - Eine Antwort mit mindestens einer brauchbaren Zeile wird übernommen; verworfene Zeilen markieren den Eintrag als teilweise.
  - Ohne brauchbare Zeile folgt genau eine Notfallwiederholung (`extract_emergency`, verkürzter Vertrag `emergencyVocab`), sofort und unter denselben Schutzbedingungen: Swipe, Bearbeitung, späterer Zug oder gebrochener Fold verwerfen sie.
  - Nach einer abgebrochenen oder verweigerten Anfrage gibt es keine automatische neue Anfrage.
- **Scheitert auch die Notfallwiederholung:**
  - Die Standardergebnisse des Zuges werden gebucht (`failedExtraction`: Weltanwendung ohne Zeile, Status failed plus incomplete), und der Zug ist fortsetzbar.
  - `world_not_applied` beendet nichts mehr.
  - Integritätsfehler von Ereignislog und Fold blockieren weiter.
- **Entfernt:** die zweite Reparaturrunde, die Wiederherstellung mit 6000 Token und der Reparaturdialog des alten Umschlags.
- **Leere Antwort:** Sie ist ein sauberer Bericht von nichts, wenn kein Schritt eine Antwortzeile verlangt, ausgenommen eine bei der Tokengrenze abgeschnittene Antwort.
- **„Erneut übernehmen“:**
  - Nutzeraktion (`reopenExtraction`/`rereadableReply`).
  - Sie ersetzt den Welteintrag als Ganzes.
  - Sie würfelt nicht neu und bucht keine eigene Zeit.
- **Hinweise (`src/v4/reply_hints.js`):**
  - Überreach, Widerspruch zur gekoppelten Reise, unvollständige Weltübernahme und offene P-Buchung, je mit Swipe.
  - Ein erzählter Widerspruch zum gebuchten Kauf folgt derselben Regel wie die gekoppelte Reise: Die Buchung steht, der Hinweis erscheint.
  - Der Korrekturblock des nächsten Erzählerkontexts enthält nur noch P (`pCorrections`; die D/V/S-Liste entspricht der Klassifikation aus Paket 1).
- **Nachweis:** `tests/v4/arch4_failsoft.test.js`.

## 5. Handel (§13.2.3)
- **Gold** ist überall die einzige Währung, mit einem Kaufpfad für HUD und Freitext. Die Gold-Grundregel steht ohne Lorebook-Auslöser im regulären Erzählerkontext (`context.js` `V4_OUTPUT_LINE`).
- **Kreative Ausrüstung im Rahmen:**
  - Ein Angebot für Kampfausrüstung ohne GEAR-MARKET-Basis erhält einmal ein mechanisches Profil aus bestehenden Regeln (`items.js` `creativeGearProfile`).
  - Der erzählte Preis gilt, ist aber nie Maßstab für Werte.
  - Ohne bestimmbare Art wird das Angebot nicht gespeichert.
- **Ansprüche:** Bezahlte Leistungen sind geschuldet. Die erzählte Erbringung erledigt sie (`trade.js` `claimsGiven`, Ereignis `service.fulfilled {offer, line}`, Systemzeile „SERVICE GIVEN —“). Bezahlung allein ist keine Erbringung; es gibt keine Doppelbuchung.
- **Erzählte Widersprüche zum gebuchten Kauf:** Die Buchung steht. Die Antwort erhält die Systemzeile „PURCHASE AS BOOKED —“, `moves.trade_contradiction` und den Hinweis mit Swipe (`trade.js` `tradeContradictions`).
- **Bedingte Zahlung, dann Schlaf:** Wird das Zimmer im selben Zug gebucht, ruht er im Zimmer (`commands.js` `roomFirst`, `lodgedAt`).
- **Nachweis:** `tests/v4/arch4_trade.test.js`. Korpus: W-zeit-schlaf-zimmer läuft jetzt; P1-kauf-erzaehlt gibt zwei Zeilen „PURCHASE AS BOOKED“.

## 6. Tatsächlicher Rückbau

### 6.1 Entfernt
Ohne Kompatibilitätsschicht wurde entfernt:

**Reise**
- Meldung `arrive` samt allen Pfaden, die nur sie speiste:
  - Ankunftsbelege, Endpunkte und Chronologie;
  - `forced_by`-Versetzung;
  - Durchgangspunkte, `reportedArrivals`, `lastRoadLeg`;
  - lokale Annäherungen und Mikroschritte;
  - die Belegfunktionen in `movement.js` (u. a. reportedEndpoints, stepEvidence, allowedArrival) und `travel_continuation.js` `reportedContinuation`.

**Jagd**
- Ortsketten-Populationen;
- PLACE ANCESTRY;
- die Meldung `area`;
- `population_at`;
- Geschwister und Kinder im gestuften Verzeichnis.
- Drei Testdateien prüften nur diese Beschränkungen und sind entfallen (c132_population, patch124_territories, patch126_species_variants). Ihre Zählschutz-Anteile deckt `p3h_hunt_area` ab.

**Extractor**
- der JSON-Umschlag und die Meldungen enter, person.new/person.named, creature.new, object.new/object.mark, object.move, place.reported, guild.branch und area (aufgegangen in den Zeilentypen);
- `run9_evidence.js`;
- die Beleg- und Kaskadenfunktionen in `world.js` (rejectThrough, excludedBy, keptHere, refusePerson, blockCreature, Szenenabgleich u. a.);
- die Belegfunktionen in `narration_evidence.js` (außer `narratedEvent` für Gruppenerholung);
- `movement.js` reportPlaces;
- `extract.js` `localSceneDelta` (Szenenabgleich je Meldung).

**Fehlertoleranz**
- zweite Reparaturrunde, 6000-Token-Wiederherstellung, Leerantwort-Wiederherstellungsprompt.

### 6.2 Begründete Reste
- **`narratedEvent`** (Gruppenerholung, ein P-naher Pfad).
- **Prosaprüfung beim Aufbau einer Gildenniederlassung aus anwesendem Personal:** Sie entscheidet über Funktionsstatus und Questauszahlung und lehnt keine Zeile ab.
- **Tote Leser der entfernten `arrive`-Ablehnung** (`NOT_ARRIVED_RULES` in `display.js`, `host.js`, `turn_changes.js`; `runtime.js` `unbookedArrival` mit Planerzeile): Sie feuern nur noch auf alten Einträgen und sind für Paket 5 („tote Pfade“) vorgesehen.

## 7. Produktumfang, Vertragsrevisionen und Kontext
- **Produktumfang:** Nur der Experimentbranch ist geändert. Es gibt keine reguläre Engineversion, keine Übernahme in den Produktbranch und keine Änderung am persönlichen SillyTavern-Profil.
- **Vertragsrevisionen** (experimentell gekennzeichnet):
  - Meldungen delta-1.24-exp-arch3 (Paket 3) → delta-2.0-exp-arch4;
  - Extractor extract-5.34-exp-arch3 → extract-6.0-exp-arch4;
  - Planer plan-c0.8-exp-arch4 (`unlisted`, `UNLISTED_RULE`, bis 1000 Zeichen jüngster Text).
- **Kontext:**
  - Extractor-Systemprompt −39 % (Abschnitt 3);
  - PLACE ANCESTRY entfällt aus dem Katalog;
  - der Planer wächst um die `unlisted`-Regel.
  - Eine vollständige Kontextmessung (Erzähler, Planer, Extractor über die Kampagnen) ist Paket 5.

## 8. Tests und nicht ausgeführte Prüfungen
### 8.1 Teststand

| Stand | core | ui | tools |
|---|---|---|---|
| Paket-3-Zwischenstand `ac79312e` | 3748, davon 450 rot | nicht gemessen | nicht gemessen |
| Paket 4 vor dem Einzelabgleich | 3785, davon 473 rot | nicht gemessen | nicht gemessen |
| `8df0b65b` (laut Commitnachricht) | 3790, davon 102 rot | 265, davon 5 rot | 249, davon 1 rot |
| Endstand nach den Abschlusskorrekturen | 3793, alle grün | 279, alle grün | 249, alle grün |

Im Endstand ist nichts übersprungen und nichts als `todo` markiert (0 skipped, 0 todo in allen drei Profilen).

### 8.2 Einzelabgleich der roten Tests
- **Umfang:** 473 rote Tests in 137 Dateien. Jeder Test hat eine eigene Zeile im Abgleichsprotokoll (außerhalb des Repos) mit Kategorie, P-Bezug, Maßnahme und Planstelle.
- **Kategorien** (ein Test kann mehrere tragen):
  - A Engine-Regression: 99;
  - B entfernte Beschränkung: 192;
  - C geänderte Erwartung nach Plan: 141;
  - D alte Mockantwort: 102.
- **P (geschützte mechanische Prüfungen):** 82 Zeilen des Abgleichs und 2 aus dem Endabgleich, einzeln in Anhang A.
  - Eine P-Prüfung wurde nur über eine Enginekorrektur (A) oder eine begründete Erwartungsänderung nach Plan (C) geändert.
  - Trägt eine P-Zeile zusätzlich B oder D, betrifft das nur D/V-Regeln oder die Form der Mockantwort; die P-Prüfung selbst bleibt.
- **D, V und S** sind nach Kategorie abgeglichen (B, C, D). Es gibt keine neue Ablehnungsregel und keine pauschale Abschwächung.
- **Gelöscht:**
  - Paket-3-Zwischenstand: drei Dateien, `c132_population`, `patch124_territories` und `patch126_species_variants`. Sie prüften nur Ortsketten-Populationen. Den Zählschutz deckt `p3h_hunt_area` ab.
  - Paket 4: zwei Einzeltests:
    - `continuity211_scene_order` „an already visited scene …“ prüfte die Chronologie über das Feld `scene` je Meldung. Das Feld ist entfallen.
    - `location190_movement` „.190 movement: a local hunt exploration …“ war ein Einheitstest von `movement.allowedArrival`. Die Funktion ist entfernt.
- **Angepasste Mockantworten:** Alte Extractorantworten laufen über `tools/extract_adapter.mjs` und sind als „ADAPTED MOCK“ gekennzeichnet. Originalfixtures, Aufzeichnungen und Archive sind unverändert.
  - `tests/v4/batch191_lib.js` gibt alte Antworten roh weiter. Es ist unverändert; `batch191_fixes` nutzt lokale angepasste Kopien.
- **Endabgleich nach `8df0b65b`:**
  - **`patch82` bench 1:**
    - War an `ca87eeba` grün (15/15) und an `8df0b65b` rot. Die Commitnachricht von `8df0b65b` nennt ihn „schon vorher“ rot; das trifft nicht zu.
    - Ursache: Das Server-Log des Tests führte die aufgezeichnete Antwort im alten Umschlag, und die historische Zeitdrift änderte sich.
    - Anpassung:
      - Die Log-Antwort steht jetzt in JSON Lines (ADAPTED MOCK, Fixture unverändert).
      - Die Drift ist als angepasste Erwartung eingetragen: Die aufgezeichnete Ankunft bucht ihre Reiseminuten, deshalb Minute 742 statt 727.
      - Es gibt keinen P-Unterschied. Ergebnis 15/15.
  - **`user05_qol`:**
    - Die Datei war an `8df0b65b` nicht ladbar (entferntes `resolveRepeatedScene`), ihre 15 Tests waren verdeckt. Die Commitnachricht ordnete sie Paket 5 zu.
    - Jetzt einzeln abgeglichen:
      - I34 liest die aufgezeichnete Antwort als gültig. Eine verweigerte Ankunft ist jetzt eine Haltzeile (`arch4_lines`, `arch4_snapping`).
      - „I34 original first extraction“: Tiefer zu gehen bucht den nächsten Abschnitt des Lebenden Dungeons. Der erzählte „low hollow“ ist dort kein eigener Ort (`dungeon_way`, §13.3, Kategorie C).
    - Ergebnis 15/15.
  - **Namenswissen** (Enginekorrektur, Kategorie A, V-Ebene): neuer Test `tests/v4/arch4_names.test.js`. Ohne die Korrektur sind zwei der drei Tests rot.
    - Die Korrektur stellt in `r281_gr1_context` („NAMENSWISSEN_AUS_AUFLOESUNG“, letzter Fall) die ursprüngliche Erwartung wieder her: Die Antwort sagt „Dole Merrow Ashby“, also kennt er ihren Namen ganz (`null`).
    - Mein Abgleich zu Paket 4 hatte dort „bleibt Dole“ eingetragen und das als verkleinertes Quellenmodell begründet. Das war die Regression; die Erwartung ist zurückgenommen.
- **Enginekorrekturen der Abschlusskorrekturen** (`world.js`, `commands.js`, `arrival.js`, `runtime.js`, `catalog.js`, `delta.js`, `content/deltas.json`), je mit Planstelle im Code (`Arch-P3/4 fix`):
  - **Reise und Halt (§13.4.1, §13.4.3):**
    - Ein Weg in seiner Siedlung, seinem Gebiet oder seinem Dungeon hält dort, wo er ist. Er hält nie auf der Reichsstraße und nie hinter unerreichten Räumen samt ihren Fallen.
    - Ein offener Fund draußen ist kein Halt.
    - Eine Ortszeile `alaric_here` beendet den offenen Fund dieser Nachricht, auch für einen bekannten Ort per Kennung.
    - Ein Weg, der auf einen Kauf oder Verkauf hier wartet, bricht auf, sobald dieser erledigt ist.
  - **Zeit (§13.4.4):**
    - Erzählte Wegzeit wird gegen die Zeit der Engine angerechnet, ohne Doppelbuchung.
    - Die Zeit bis zum PULSE-Halt gilt als Reisezeit für ihn und seine Begleiter.
    - Lokale Wege in Wildnis und Dungeon sind lokal (`arrivalFloor`).
  - **Gekoppelte Reise und Gildenhalle (§13.4.2):**
    - Eine noch unbekannte Gildenhalle in der Nähe bleibt der Weg, auf den die Abgabe wartet (`hallAhead`).
    - Beim gekoppelten Weg gilt `met` der Antwort.
    - Ein bekannter Empfänger ist auch über seinen Namen auflösbar.
  - **Questbereitschaft (§13.2.1 (1), P):** Ein Geleit oder eine Lieferung ist dort bereit, wo die Engine ihn angekommen gebucht hat. Eine nicht gebuchte Ortszeile in eine andere Siedlung oder ein anderes Gebiet zählt nicht.
  - **Dungeonzugang (§13.1, §13.8, P):** Am Tor ist ein neuer Ort „innerhalb“ des Dungeons, der nicht der Weg hinein ist, abgelehnt. Er ist nie der Eintritt in den ersten Abschnitt.
  - **Personen und Kreaturen (§13.5, §13.7.3):**
    - Mehrere namenlose Zeilen einer Rolle binden nicht alle an eine Person.
    - Ein Rufname oder Nachname allein bindet keinen Namensvetter anderswo.
    - Überlebende einer Begegnung, die die Ankunft zurückbringt, sind dieselben Individuen.
    - Eine Kreatur, die ohne ihr Gebiet gemeldet wird, gehört zum Gebiet, in dem sie getroffen wird.
  - **Leere Antwort (§13.7.1, §13.7.4):** Wenn nur Schaltertritte gefragt sind, löst eine leere Antwort keine Notfallwiederholung aus.
  - **Vertragstext:**
    - Die in Paket 4 verlorene Regel zu `stronger` im Kreaturenvertrag ist wiederhergestellt (`content/deltas.json`).
    - Der Hinweis KNOWN PERSON CONTINUITY ist kürzer gefasst und hat dieselbe Bedeutung (`catalog.js`).
  - **Namenswissen (Kanon §2, §13.7.2):** Den Teil eines Namens, den die Antwort oder seine Nachricht sagt, kennt Alaric jetzt unabhängig davon, welche Zeilen die Antwort enthält (`delta.js` `heardNameEvents`, einmal je Antwort in `world.js`). Bisher lief diese Prüfung nur, wenn eine Zeile über `reportToEvents` ging.

### 8.3 Replay, Korpus und Host-Smoke
- **Replay-Check gegen die Referenz .287** (`node tools/replay/replay.mjs --check …`): rot.
  - 2235 Fälle, davon 1360 abweichend und keiner neu angenommen.
  - Aufteilung der Abweichungen: Struktur 10, mechanisch 498, diagnostisch 671, erzählerisch 175, Protokoll 6.
  - Die Referenz ist bewusst nicht neu angenommen. Goldreferenz und Replay-Konsolidierung sind Paket 5 (§12 des Auftrags).
  - Die 10 Strukturmeldungen sind je Lauf die Validierungsmeldungen beim Falten der Originalereignisse: alte Jagdverträge ohne Gebiet („has no hunting population“). An `ca87eeba` waren es 0.
- **P-Abgleich stattdessen:** Vergleich mit `ca87eeba` auf demselben Korpus, alte Extractorantworten über den Adapter. 2235 Fälle verglichen, 1337 abweichend (ein Fall kann mehrere Merkmale tragen: Anwesenheit 237, Zeit 190, Ankunft 89, Ablehnung → eingerastete Zeile 67, Identität 25). 112 Fälle haben ein geändertes P-Ergebnis; jeder ist einzeln erklärt (Anhang B):
  - 60 K: Gebietszählung auf altem Vorzustand (Replay-Artefakt). Mit Überführung aufs Gebietsmodell kehren die Auszahlungen zurück.
  - 37 A: Standardankunft oder gekoppelte Reise, der P-Schritt am Ziel läuft im selben Zug (geplant, §13.4.1, §13.4.2).
  - 13 B: das Brett nach dem Gebietsmodell (§13.4.5).
  - 1 T: kreative Ausrüstung zum erzählten Preis (§13.2.3).
  - 1 I: nur die Kennung ändert sich.
- **Zielkorpus:** Abschnitt 9.
- **Isolierter Host-Smoke** (`npm run smoke:st:isolated`; SillyTavern 1.19.1, Sandbox, nur Mock-Anbieter): 72/72 (Modus `campaign_current`, Lauf vom 9. Dezember 2026 nach den Abschlusskorrekturen).
  - Erster Lauf 39/72: Der Mock-Extractor antwortete im alten Umschlag.
  - Angepasst und gekennzeichnet:
    - `run_c.mjs` wandelt die Skriptantworten beim Ausliefern um (ADAPTED MOCK, Skripte unverändert). Danach 69/72.
    - `campaign_base_smoke.mjs`: Der Lehrling an der Hallentür steht als `here:false, away {where: Halle}`. Der Adapter trägt `at` einer anwesenden Person nicht. Die alte Antwort und die Prüfung sind unverändert.
    - `campaign_current_smoke.mjs` liest die Populationsstufen am Gebiet (Ortspopulation entfernt, §13.4.5). Die Prüfung ist unverändert.
    - `run_c.mjs`: `areaWindowCommitted` heißt jetzt `areaWindowNotFromReply`. Die Meldung `area` ist entfernt (§13.4.5); ein erzähltes Stufenfenster wird nicht übernommen.
  - Danach 70/72. Offen waren zwei Kampfprüfungen: Hild hieß im Kampfpanel „Sellsword“. Das war die Regression beim Namenswissen, behoben in 8.2.

### 8.4 Nicht ausgeführt
- **Abnahme und Kosten:**
  - Es gab keine vollständige Release-Abnahme.
  - Es gab keine bezahlten Modellaufrufe: Korpus und Replay lesen aufgezeichnete Antworten, der Smoke nutzt einen Mock-Anbieter.
  - Es gab keinen persönlichen Spieltest und keine Änderung am persönlichen SillyTavern-Profil.
- **Nicht gelaufen:**
  - `smoke:st`, `smoke:st:v4` und `smoke:st:c` (nicht erlaubt).
  - Weitere Modi von `tools/st_live/isolated.mjs --mode …`; nur der Standardmodus `campaign_current` lief. Der Modus `narrator_streaming` liefert in zwei Fehlerfällen noch eine Extractorantwort im alten Umschlag (`scriptedNarratorResponse`). Er ist weder angepasst noch gelaufen.
  - Die Kontextmessung über die Kampagnen (Paket 5).
  - Läufe mit Aufzeichnungen für `extract_emergency`; es gibt keine.
  - Die alten NPC-Smokes `npc169`/`npc172` (Paket 5).

## 9. Vergleich der Originalfälle
- **Lauf:** `node tools/corpus/run.mjs --gold` mit dem Endstand `5ba2a922`, 44 Fälle. Alte Extractorantworten laufen über den Adapter (ADAPTED MOCK). 0 Fehler.
- **Exakt gegen A0:** 14/44, an `ca87eeba` 38/44.
  - Der Rückgang ist erwartet. Die Standardankunft wird jetzt vor der Übernahme gebucht, D/V/S rasten ein statt abgelehnt zu werden, und alte Antworten laufen über den Adapter.
  - „Exakt“ misst gegen A0, also gegen die alte Architektur.
- **Mechanische P-Bewertung** (Prüfungen aus der Erwartung jedes Falls): unverändert gegenüber `ca87eeba`.
  - 43 Fälle legitim, 1 nicht legitim; 8 messbar.
  - Sofort-Erfolg in 4 der 7 messbaren legitimen Fälle: P1-gebuehr-empfaenger, P1-gebuehr-wartelage, P1-zahlung-vorzeitig, P1-unterkunft-folge.
  - Fehlablehnung 2: P1-bestellung-uebergabe, P1-bestellung-wiederholt.
  - Korrekte Ablehnung 1: P1-preiswille.
  - P-Fehlbuchung 1: P1-besitz-decke, der Gewinn „folded second blanket by the fire“, wie an `ca87eeba`.
  - Kette: P1-preiswille besteht, P1-bestellung-uebergabe nicht.
  - Kein Fall bricht die Fortsetzbarkeit ab.
- **Abweichungen in der Bewertung:** drei Fälle, alle wegen fehlender Aufzeichnungen.
  - E-extractor-ausfall und E-extractor-ausfall-k3: vorher „keine Maschinenprüfung“, jetzt „Aufzeichnung für extract_emergency fehlt“.
  - R-zaehlung-rudel: Der Folgezug ist nicht mehr messbar.
    - Die aufgezeichnete Folgeantwort lässt sich nicht umwandeln, und für die Notfallwiederholung gibt es keine Aufzeichnung.
    - Der Folgezug endet `failed`, die Standardergebnisse sind gebucht.
- **Fälle mit P-relevanter Zustandsänderung:**

| Fall | Erwartung (Korpus) | an `ca87eeba` | jetzt | Einordnung |
|---|---|---|---|---|
| R-leiche-tragen | Reise und Abgabe gebucht, soweit die Voraussetzungen erfüllt sind | Ankunft abgelehnt (`passage`), Abgabe offen, 47 Gold | Standardankunft an der Gildenhalle, Abgabe zahlt 55 Gold (102) | Erwartung jetzt erfüllt (§13.4.1) |
| P1-geld-als-objekt | eindeutiges Geldgeschenk als Guthaben | Wolfsvertrag abgeschlossen, 129 Gold | Vertrag aktiv, 59 Gold | K-Artefakt: Auf altem Vorzustand ohne Jagdgebiet zählt die Jagd 0; mit Gebietsüberführung abgeschlossen, 129 Gold |
| R-ankunft-gilde (Folgezug) | gekoppelte Reise, Abgabe am Ziel | Vertrag abgeschlossen, 70 Gold | Vertrag aktiv, 30 Gold | K-Artefakt; mit Gebietsüberführung abgeschlossen, 70 Gold |
| P1-persoenliche-zahlung (Folgezug) | persönliche Zahlung an einen anwesenden Empfänger | Abgabe bedingt offen, 30 Gold | Abgabe abgelehnt („counts 0 of 1“), 30 Gold | K-Artefakt; mit Gebietsüberführung zahlt die Abgabe am Ziel (65 Gold) |
| W-zeit-schlaf, W-zeit-schlaf-zimmer | Schlaf bzw. Nacht gebucht, keine Doppelzahlung | Aktivität abgelehnt („arrival pending“) | Ankunft und Schlaf gebucht (Minute 1920), keine Doppelzahlung | Erwartung jetzt erfüllt (§13.4.2, §13.2.3) |
| P1-unterkunft-zahlung | gekoppelte Reise mit Zahlung am Ziel, Unterkunft genau einmal bezahlt | Aktivität abgelehnt („arrival pending“) | Aktivität abgelehnt („room not booked“), Zahlung bedingt | die Zahlung bleibt einmal; Schlaf ohne Zimmer weiter abgelehnt |

- **Übrige Fälle:** Abweichungen nur in D/V/S, nämlich Einrasten statt Ablehnung, Anwesenheit, Zeit und Diagnosen. Die Einzelausgabe liegt außerhalb des Repos.

## 10. Risiken
- **Alte Spielstände ohne Migration:**
  - Jagdverträge eines Spielstands vor Paket 3 haben kein Jagdgebiet. Ihre Zählung ergibt 0, die Abgabe zahlt nicht.
  - `#audit` meldet „has no hunting population“ (nur Anzeige, blockiert nichts).
  - Eine Migration widerspräche „keine Kompatibilitätsschicht“. Die Entscheidung über alte Spielstände gehört zu Paket 5.
- **Identitätsvermehrung bei mehrdeutigem Namen** (`r281_resolution`, „Dole“): Mehrere Treffer werden nicht willkürlich aufgelöst. Es entsteht eine neue Person, und Personen können sich vermehren. Das ist die gewählte Regel (GPT-P2-05).
- **Replay-Artefakte:** Das Replay startet jeden Fall vom aufgezeichneten Vorzustand des alten Builds, etwa `booked_min` 0 bei b17-warrior#188 oder Jagdverträge ohne Gebiet. In verketteter Wiedergabe treten diese Abweichungen nicht auf (#187/#188).
- **Grenzen des Adapters** (nur Tests und Werkzeuge):
  - `arrive.with` entfällt.
  - Eine gemeldete und zugleich erreichte neue Ortschaft wird zu einer Zeile zusammengezogen.
  - `at` einer anwesenden Person entfällt (Lehrling im Host-Smoke).
  - Ungültiges JSON ist nicht umwandelbar.
- **Notfallwiederholung:** Für `extract_emergency` gibt es keine Aufzeichnungen. Der Pfad ist nur durch Einheitstests belegt (`arch4_failsoft`).
- **Personenzeile:** `distinct_from` gibt es nicht mehr. Die Unterscheidung „Bruder gegen Drossell“ hängt am Namen und an der Rolle.
- **run14:** Die Zahl der Geschenke steigt von 0 auf 1, weil der Geber laut Plan anwesend ist (§13.5, §13.6). Im Abgleich als C markiert und zu beobachten.
- **r283 R3 (`only`):** Er bleibt jetzt im Badehaus, also im Ort, den er nicht verlassen wollte.
- **Tote Leser der entfernten `arrive`-Ablehnung:** `display.js`, `host.js`, `turn_changes.js`, `runtime.js` `unbookedArrival` und die Planerzeile PREVIOUS ARRIVAL feuern nur auf alten Einträgen.
- **Vokabelquelle:** `tools/gen_vocab.mjs` würde die wiederhergestellte `stronger`-Regel wieder verlieren. `content/deltas.json` ist von Hand gepflegt.
- **run18 T56:** Ein Geschichtenraum eines noch nicht etablierten Lebenden Dungeons wird an seinem Tor erreicht, nicht drinnen.
- **r287 Test 15:** liest den READS-Text.
- **Unnötige Mocks:** Die Schaltermocks in `r281_d1a` und `r281_campaign` wären nicht mehr nötig; sie sind angepasst, nicht entfernt.
- **Kreative Ausrüstung** (b19-warrior#112): Sie kann zu einem billigen erzählten Preis gekauft werden. Der Preis gilt, die Werte bestimmt die Engine (§13.2.3, GPT-W-01).
- **Dungeon-Unterorte:** Erzählte Namen von Unterorten in einem Lebenden Dungeon gehen verloren (`dungeon_way`). Die Abschnitte sind die der Engine (§13.3).
- **Namenswissen:** Die Korrektur gilt ab jetzt. Bereits gespielte Züge behalten ihr damaliges Namenswissen; ein Name wird beim nächsten Nennen gelernt.

## 11. Exakte Commits
Alle Commits liegen auf `experiment/287-architecture-simplification`. Es gibt keinen neuen Branch und keinen Force-Push.

| Nr. | Commit | Inhalt | Umfang |
|---|---|---|---|
| 1 | `ca87eebaf957ef2120b67389cf61c456b4a89bbb` | Restkorrekturen GPT-P2-01 bis -03 | 6 Dateien, +324/−10 |
| 2 | `ac79312e104250f2686a271889386512ed73bf67` | Paket 3, Zwischenstand ohne Abnahme | 102 Dateien, +2324/−3544 |
| 3 | `8df0b65bb3e017e00ec4db90e1394448d88aff86` | Paket 4 | 271 Dateien, +7367/−3668 |
| 4 | `5ba2a922540b34a54a976d2c628759e9fc0d923c` | Abschlusskorrekturen | 28 Dateien, +636/−116 |

Dieser Bericht liegt auf `main` unter `recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md`.

## 12. Arbeiten für Paket 5
- **Aus §12 des Auftrags:**
  - tote Pfade;
  - Modern-Replay-Goldreferenz und Replay-Konsolidierung: Rebase der Referenz .287, der Check ist rot mit 1360 offenen Abweichungen;
  - veraltete Handels-Hosttests (onePurchase, ENT-360);
  - der Abbruch im Charakter-HUD;
  - veraltete NPC-Smokes (`npc169`, `npc172`);
  - Kontextmessung;
  - §13.10 Stufen 1 bis 4;
  - Kanonentwurf.
  - Keine bezahlte Stufe 5 und kein persönlicher Spieltest.
- **Aus diesem Paket:**
  - **Tote Pfade:**
    - die tote `arrive`-Ablehnung samt allen Lesern (`NOT_ARRIVED_RULES` in `display.js`, `host.js`, `turn_changes.js`; `runtime.js` `unbookedArrival`; Planerzeile PREVIOUS ARRIVAL);
    - die verbliebene Prosaprüfung beim Aufbau einer Gildenniederlassung, die geprüft werden muss.
    - drei Kommentare, die noch entfernte Funktionen nennen (`world.js`: `allowedArrival`, `rejectThrough`; `domain.js`: `keptHere`); der Code daneben ist in Gebrauch.
  - **Vokabelquelle:** `tools/gen_vocab.mjs` mit `content/deltas.json` abgleichen (Regel `stronger`).
  - **Adapter:**
    - seine Grenzen (`arrive.with`, zusammengezogene Ortszeilen, `at` anwesender Personen);
    - `tests/v4/batch191_lib.js` auf den Adapter umstellen;
    - den Smoke-Modus `narrator_streaming` anpassen.
  - **Aufzeichnungen und Spielstände:**
    - Aufzeichnungen für `extract_emergency`;
    - die Entscheidung über alte Spielstände (Jagdgebiet).
  - **Unnötige Mocks:** die Schaltermocks in `r281_d1a` und `r281_campaign`.

## Anhang A – P-Tests einzeln

Jede Zeile ist ein Test mit geschützter mechanischer Prüfung (P), der im Abgleich rot war. Kategorien: A Engine-Regression, B entfernte Beschränkung, C geänderte Erwartung nach Plan, D alte Mockantwort. „A → D“ heißt: Nach der Enginekorrektur blieb nur noch die Form der Mockantwort anzupassen. Die Testnamen sind gekürzt.

| Datei | Test | Kat. | P-Bereich | Plan |
|---|---|---|---|---|
| `campaign_current` | .282 campaign (Gesamtabnahme) … only the expected model calls | D+C | Questauszahlung | §13.7.4, §13.4.2 |
| `claim_state252` | rejected declarations retain their dependencies and audit at commit | D | Verwahrung | §13.7.1, §13.7.3 |
| `continuity211_travel` | a narrated continuation never opens a Living Dungeon, unpaid entry or a locked ordinary  … | C | Dungeontor, Gebühr | §13.4.3, §13.7.3 |
| `fix150_batch23` | 150 original return continues the same slot population through combat, floor clear, relo … | D | Gildenauszahlung einmal | §13.4.1, §13.4.3 |
| `patch10b_private_jobs` | PJ1: acceptance alone cannot perform the Run-10 journey, finish the job or earn wages | C | Lohn, Quest | §13.4.3, §13.7.3 |
| `patch10b_private_jobs` | PJ17: GO and conditional GIVE finish a private errand only after the real handover | C | Verwahrung, Lohn | §13.4.2 |
| `patch_generative_guild117` | 117 original plan preserves the explicit handover as a conditional, not a refusal | A | Questabgabe | §13.4.2, §13.4.3 |
| `patch_generative_guild117` | 117 original Stonebrook GO + READY handover pays only after established branch and arrival | A → D (nach der Enginekorrektur `hallAhead`) | Questauszahlung 40 einmal | §13.4.2, §13.4.3 |
| `patch_generative_guild117` | 117 original input through Planner, guard, World extraction, saved record and swipe book … | A → D (nach der Enginekorrektur `hallAhead`) | Questauszahlung einmal | §13.4.3, §13.7 |
| `planner_c2` | live #24 "turn the slip back in": … the right plan gives the contract up at the desk | D | Aufgabe: keine Auszahlung/XP, Schein an die Gilde – unverändert | §13.4.3, §13.7 |
| `planner_c2` | given up earlier, the slip handed back later never pays: a turn-in is refused, the slip  … | D | Abgabe abgelehnt, Gold/XP unverändert | §13.4.3, §13.7 |
| `planner_c5` | 3. the live sentence: arrive at the Guild hall, take the contract (active, slip), then s … | D | Annahme/Schein-Reihenfolge – unverändert | §13.4.3, §13.7 |
| `r282_review` | review (area 1): a TAKE of a piece in someone's hands is no new piece by free words ("at … | C | Verwahrung | §13.7.3, §13.2.1 rule 4 |
| `ui/ui1_travel` | UI-1 case 13 (User20 M48–M50, archived answers): the avoided trap no longer stops the wa … | B+C | Abgabe 90 Gold einmal, abgeschlossen: unverändert | §13.7.3, §13.8, §13.4.4 |
| `ui/ui1_travel` | UI-1 cases 35, 37, 43 (GPR2): a trap that catches him stops the walk … harm on the confi … | B+C | keine Abgabe, kein Gold: unverändert | §13.4.4, §13.7.3, §13.8 |
| `clusters` | the story moves Alaric only after his own go; a new thing is his only after his take (fi … | B | Ablehnung pc_inventory (Verwahrung) unverändert | §13.4.3, §13.7.2, §13.8 |
| `livetest_0930_patch` | C3: an escort is not ready in a reply whose arrival the engine refused; other work of th … | B+A | Geleitquest-Bereitschaft | §13.2.1 (1), §13.7.2 P-Eingänge unverändert, §13.4.3 |
| `patch10b2` | 10B-2 D3 arrival and presence alone cannot force a refused handover | C | Verwahrung/Lieferung | §13.4.2 |
| `patch10b2` | 10B-2 D11 later GO cannot run past a still conditional handover | C | Übergabereihenfolge | §13.4.2 |
| `patch10b2` | 10B-2 D11 an unrelated second destination is blocked, not merely already-here | C | Übergabereihenfolge | §13.4.2 |
| `patch5` | patch 5 (23, 24, 25): a parcel goes the whole way in his pack … the hand-over does, once | D+A | Lieferverwahrung; unverändert | §13.4.3 |
| `r282_or282` | C03: a turn-in on arrival names the shares the engine pays; the next turn knows the shar … | C | Abgabe: Auszahlung, Anteile, Börse | §13.4.2, §13.2 |
| `user08_entry_board` | an unconfirmed entry cannot book the room or the two foes | A | Dungeonzugang/-struktur | §13.3.3, §13.4.1, §13.1 (P: Dungeonzugang) |
| `user08_entry_board` | entry rejects remote scopes, a different destination, and ordinary exploration at the gate | B+A | Dungeonzugang | §13.1 (P: Dungeonzugang), §13.2.1 (1), §13.8 (Dungeon unverä |
| `patch3` | mechanical facts: Alaric's HP and gear are no free facts; … a scar stays | D | HP/Ausrüstung als Fakten | §13.7.1 |
| `c662` | c.6.6.2 time: a short move within the wilds is local (live 10.10.2026 #34) | A | Zeit | §13.4.3, §13.4.4 |
| `continuity210_objects` | C19 and C21 controlled existing-ID moves transfer the same bag; C21 without receipt reta … | C | Verwahrung | §13.4.2 (3rd bullet), §13.6 |
| `continuity210_objects` | B5/6 cargo is not auto-delivered at arrival; explicitly given dill transfers once | A | Verwahrung | §13.4.2, §13.5 |
| `continuity210_objects` | a failed direct-to-PC CREATE naming local property cannot reappear as a boolean TAKE fal … | C | Verwahrung | §13.2.1 rule 4, §13.7.3 |
| `continuity210_objects` | accepted delivery with real GIVE and a matching receipt books the known keg only at the  … | C | Verwahrung | §13.4.2, §13.4.3, §13.2.1 rule 4 |
| `continuity210_objects` | an arrival-pending TAKE cannot collect an origin object or an unconfirmed find at the de … | C | Verwahrung | §13.4.2 |
| `continuity211_objects` | natural C19 focus: present owner may lend; none of an offer, refusal or arrival alone mo … | C | Verwahrung | §13.4.2 (3rd bullet), §13.6 |
| `continuity211_objects` | B5 conditional delivery rejects a physical receipt larger than the entire keg stock | C | Verwahrung | §13.4.2, §13.4.3, §13.2.1 rule 4 |
| `fix181_pulse_road_stop` | .181 P2-2 Mage T44: the open danger window on the leg to the Warrens stops him on the Du … | A | Zeit | §13.4.4 |
| `fix181_pulse_road_stop` | .181 P2-2 story order: a gift the reply puts expressly at the hall he leaves is booked t … | C | Geschenkverwahrung | §13.7.3, §13.8 |
| `fix182_quest_status_forms` | .182 P2-4 Mage T40 kind (User04 I64): the conditional turn-in is booked on arrival; ... | C | Questauszahlung/-abgabe | §13.4.2, §13.7.5 |
| `fix182_quest_status_forms` | .182 P2-4: a quest note told before the arrival ... is told as the reply ends too | C | Queststatus | §13.4.2, §13.7.5 |
| `fix182_quest_status_forms` | .182 P2-4 against: the turn-in does not happen (no arrival): the correction stays ACTIVE … | C | Questauszahlung | §13.4.2 (2nd bullet), §13.7.5 |
| `fix182_quest_status_forms` | .182 P2-4 against: another contract whose status did not change keeps its correction bes … | C | Queststatus | §13.4.2 |
| `fix182_quest_status_forms` | .182 P2-4 several contracts in one reply: ... | C | Questauszahlung/-annahme | §13.4.2 |
| `npc_e2a` | E2-A A3: User04 I64 – GO + conditional turn-in; the clerk ... learns the completion afte … | C | Questabgabe | §13.4.2 |
| `npc_e2a` | E2-A A3c: GO + conditional acceptance – the clerk who logs it knows, only once it was ac … | C | Questannahme | §13.4.2 |
| `patch_batch101_guild` | 101 Guild: an authorized arrival turn-in waits for deferred legacy READY | C | Questauszahlung | §13.4.2 |
| `patch_batch3_guild_purchase` | Batch3 conditional acceptance checks again after the authorized Guild arrival | C | Questannahme | §13.4.2 |
| `patch_batch3_guild_purchase` | Batch3 canonical purchase refuses no arrival | C | Kauf | §13.4.2 |
| `patch_batch3_guild_purchase` | Batch3 canonical purchase settles at an intermediate shop before a later authorized depa … | A | Kauf | §13.4.2 |
| `r281_contract_v2` | T06/T07/T08 (GPT-D-01, O7-A): REACH latches ...; the turn-in pays the fixed amounts once … | C | Questauszahlung/XP, Verwahrung | §13.4.2 |
| `r281_d1a_acceptance` | T16 (D1a acceptance): a new campaign reads the board, takes the contract v2, ... one boa … | C+D | Teilauszahlung 45 einmal, XP einmal | §13.4.2, §13.7.1, §13.7.4 |
| `ui/r276_engine` | B1 guards: short of the trap room nothing is booked; a way not taken books nothing; no s … | D+A | Dungeon-Gefahrenwurf/-struktur | §13.4.1, §13.3.3, §13.8 (Dungeon unverändert) |
| `fixes_4_1_5` | the narrator contract carries its revision; the extractor is told about stronger individ … | C+A | Kreaturenzahl → Defeat-XP | §13.2.1 (2), §13.7.2, §13.8 (Kampf und Progression erhalten) |
| `patch_batch14_integrity119` | 119 original Marsh Hollow plan keeps the handover conditional even when GO names the set … | A | Questabgabe | §13.4.2, §13.4.3, §13.10.1 (falsche Ablehnung) |
| `patch_batch14_integrity119` | 119 untouched Marsh Hollow T117 recognizes the staffed hall but correctly refuses only t … | A | Questabgabe | §13.4.2, §13.4.3 |
| `patch_batch14_integrity119` | 119 a READY control on the exact Marsh Hollow chain pays once after branch and arrival | A | Questauszahlung 140 einmal | §13.4.2, §13.4.3 |
| `patch_batch14_integrity119` | 119 original plan and extraction through Runtime, JSON reload and swipe preserve branch  … | A | Questauszahlung einmal | §13.4.2, §13.4.3 |
| `patch_batch14_integrity119` | 119 a town-id GO with explicit Guild destination also works when already in that town | C+A | Questabgabe | §13.4.3, §13.4.2 |
| `patch_f_progression` | F progression: an unconfirmed arrival does not spawn local targets or complete a hunt | C | Quest-READY unverändert | §13.4.1, §13.4.5, §13.8 (population_at → Gebiet) |
| `patch_f_progression` | F progression: a reported creature enters under its canonical ID and gets its local prof … | D+A | Kreaturenstufe/habitat → Tötungskredit, XP | §13.4.5 (habitat = aktuelles Gebiet), §13.2.1 (2) |
| `patch_guild120` | 120 original T141 completed Viper handover pays 40 once at the established foreign Guild | C | Questauszahlung 40 einmal | §13.4.2 |
| `patch_guild120` | 120 original T127 first founding reaches the desk check and explicitly refuses 5/6, rath … | A | Questabgabe | §13.4.2, §13.4.3, §13.11 row 2 |
| `patch_guild120` | 120 a READY control on the first founding can complete at the same canonical desk | A | Questauszahlung 2×150 | §13.4.2, §13.4.3 |
| `patch_guild120` | 120 a false arrival and no functional hall never pay | C | Questauszahlung 40 einmal | §13.4.2 |
| `patch_guild120` | 120 conditional acceptance checks the active hunt again after actual Guild arrival | C | Zustimmung/Annahme | §13.4.2 |
| `patch_guild120` | 120 original T141 through Planner, Runtime, extraction, Reload and Swipe pays the READY  … | C | Questauszahlung einmal | §13.4.2, §13.4.1 (no arrival proofs) |
| `patch_run12_world` | original E197-E200: unreached camp introduces no local captives, foes or READY | C | Quest-READY (nur Bereitschaft) | §13.4.1, §13.4.3, §13.7.3, §13.8 (scene_context) |
| `patch_run12_world` | rejected source cannot authorize quest READY at the valid current scene | C | Quest-READY, Abhängigkeit | §13.7.2, §13.7.3, §13.8 (scene_context); quest_dependency ke |
| `patch_run12_world` | rejected scene also blocks an unsupported READY without dependency references | C | Quest-READY | §13.7.2, §13.7.3 (no dependent refusals) |
| `patch_run12_world` | quest evidence cannot cite ambiguous/forward step: future=false | C | Quest-READY, Abhängigkeit | §13.7.1 |
| `patch_run12_world` | a later real arrival permits an independent discovery after an earlier refused scene | B | Quest-READY unverändert | §13.7.2, §13.4.3, §13.8 (scene_context) |
| `r281_gr2_settle` | Nr. 3 (ENT-120 O4-C): settle the partial tier and give the contract up in one message: … … | C | Teilauszahlung 45 einmal | §13.4.2 |
| `trade_hud_207` | User08 M61 direct acceptance reproduces the physical sale, purse and original reply with … | D | Verkauf, Börse 472, Gegenstände – Prüfungen unverändert | §13.7.1 |
| `trade_hud_207` | M59 mixed price request with the Skill Stone question preserves the actual bid and locat … | D | Gebot, Gold 120 – unverändert | §13.7.1 |
| `trade_hud_207` | a pure enquiry against the existing 352 cp bid never accepts it, including an Extractor  … | D | kein Verkauf, Gold 120, Angebot offen – unverändert | §13.7.1 |
| `trade_hud_207` | a settlement disguised as a gift does not pay for the retained stock; an independent tip … | D | Gold 121, Ware bleibt – unverändert | §13.7.1 |
| `trade_hud_207` | renegotiating an existing bid leaves both sides free until a separate explicit acceptance | D | Gebot 360, Gold, Annahme – unverändert | §13.7.1 |
| `ui/ui1_scenarios` | UI-1 case 14 (negative): the hall not reached: the turn-in conditional expires, the cont … | C (+D) | P (Prüfungen unverändert) | §13.4.2, §13.7.1 |
| `batch191_fixes` | P2 R T7–T22 chained on the corrected board: … the hunt is credited and paid | C (+D) | P (Prüfungen unverändert) | §13.4.2 |
| `campaign_212` | a single offline campaign connects creation, guild hunts, combat, recovery, trade and re … | D | Prüfungen unverändert | §13.7.1 |
| `live_0930` | C5 / C4 / the fight / C2 / C3/C4 / D (P: 90 gold once) / C6 (P: no second gold, water 1  … | A | Fälle D, C6 | §13.4.1, §13.4.2, §13.8 |
| `golden_v12` | V12 golden path: every turn resolves as gold, PLAYER ACTIONS as gold, state as gold, no  … | D | Angebotsablehnung bleibt | §13.7.1 |
| `golden_v12` | X5: an answer without an expected key is incomplete, not invalid; the repair asks for it … | C | Abgabe abgeschlossen bleibt | §13.7.4, §13.4.1 |
| `hotfix_721` | hotfix 7.2.1: a registration the engine refused is no Guild fact: … | D | Ablehnung der Registrierung bleibt | §13.4.1, §13.7.1 |
| `patch_prebatch99` | 99 GO also blocks immediate offer acceptance at the departure point | C | P (Prüfungen unverändert) | §13.4.2 |
| `patch_run19` | Run19 Hall aliases preserve real interiors; an unstaffed new hall has no branch status | C (nach der Enginekorrektur `hallAhead`) (Endabgleich) | Abgabe: conditional statt refused; kein Gold, keine Niederlassung, Vertrag aktiv – unverändert | §13.4.2, §13.4.3 |
| `user05_qol` | User05 I34 original first extraction closes the real world job without a form repair | C+D (Endabgleich) | Dungeonstruktur: nächster Abschnitt der Engine statt erzähltem Neuort | §13.3, §13.7.3 |

## Anhang B – Replay-Fälle mit geändertem P-Ergebnis

Vergleich des Endstands mit `ca87eeba` auf demselben Replay-Korpus (alte Extractorantworten über den Adapter). Jede Zeile ist ein Fall mit geändertem P-Ergebnis: Schrittausgang oder P-Ereignisse. Ein Fall mit mehreren Ursachen steht unter seiner Hauptkategorie; alle seine Kategorien stehen dann in eckigen Klammern, etwa [K+A].

Zusammen 112 Fälle, davon 35 mit mehreren Kategorien.

### K – Gebietszählung auf altem Vorzustand (Replay-Artefakt, Gegenprobe mit Gebietsüberführung) (60)

- b16-rogue-sale#21: 2:quest.turn_in conditional → refused/the engine counts 0 of 1 stranglewillow sprout — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b16-rogue-sale#22: resolution same; lost coin.changed(45),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b16-rogue-sale#67: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 otterhounds — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b16-rogue-sale#68: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-mage#18: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-mage#67: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 fen adders — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-mage#68: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-mage#81: 3:quest.turn_in refused/road halted → conditional — mit Gebietsüberführung wieder „road halted“ wie vorher: ohne Gebiet zieht der alte Vorzustand keinen Halt im Jagdgebiet
- b17-mage#82: resolution same; lost coin.changed(45),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-mage#137: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 fen adder — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-mage#138: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-mage#199: 3:quest.turn_in refused/not at a Guild hall → refused/road halted — mit Gebietsüberführung wieder „not at a Guild hall“ wie vorher: der Halt entsteht nur aus dem alten Vorzustand ohne Gebiet
- b17-mage#211: 2:quest.turn_in conditional → refused/the engine counts 0 of 6 quarry gnoll — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-mage#212: resolution same; lost coin.changed(300),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-rogue#21: 5:quest.turn_in conditional → refused/the engine counts 0 of 1 banded water snake — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-rogue#22: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-rogue#91: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 bog striders — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-rogue#92: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-rogue#115: 3:quest.turn_in conditional → refused/the engine counts 0 of 1 banded water snake — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-rogue#116: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-rogue#156: resolution same; lost coin.changed(150),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#113: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 wolf — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-warrior#114: resolution same; lost coin.changed(150),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#156: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#158: resolution same; lost coin.changed(35),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#213: 2:quest.turn_in conditional → refused/the engine counts 0 of 6 reed wharf-wasp — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-warrior#214: resolution same; lost coin.changed(160),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#253: 2:quest.turn_in conditional → refused/the engine counts 0 of 2 great tusked boars — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-warrior#254: resolution same; lost coin.changed(300),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#295: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 Barrowfield bramble wolves; 3:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A+B]
- b17-warrior#296: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b17-warrior#335: 2:quest.turn_in conditional → refused/the engine counts 0 of 1 marsh adder — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b17-warrior#336: resolution same; lost coin.changed(45),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-mage#18: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-mage#20: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-rogue#24: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-rogue#25: 2:quest.turn_in conditional → refused/the engine counts 0 of 1 the lone gray wolf — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b18-rogue#26: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#26: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#32: resolution same; lost coin.changed(45),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#154: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#157: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 tusked quarry boars — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b18-warrior#158: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#253: 2:quest.turn_in conditional → refused/the engine counts 0 of 1 banded water serpent — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b18-warrior#254: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b18-warrior#313: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 tusked quarry boar — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b18-warrior#314: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-mage#36: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-mage#126: resolution same; lost quest.ready — READY fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-mage#129: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 otterhounds — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b19-mage#130: resolution same; lost coin.changed(150),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-rogue#31: 2:quest.turn_in conditional → refused/the engine counts 0 of 1 grey lynx — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b19-rogue#32: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-warrior#38: resolution same; lost coin.changed(40),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-warrior#157: 3:quest.turn_in conditional → refused/the engine counts 0 of 4 Thornhollow boar — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b19-warrior#158: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-warrior#309: 3:quest.turn_in conditional → refused/the engine counts 0 of 3 wild boar — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b19-warrior#310: resolution same; lost coin.changed(150),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da
- b19-warrior#399: 2:quest.turn_in conditional → refused/the engine counts 0 of 3 wild boar — Abgabe läuft am Ziel; auf altem Vorzustand zählt die Gebietsjagd 0, mit Gebietsüberführung Auszahlung [K+A]
- b19-warrior#400: resolution same; lost coin.changed(140),transaction.completed,quest.status — Auszahlung fehlt nur auf altem Vorzustand; mit Gebietsüberführung wieder da

### A – Standardankunft/gekoppelte Reise: P-Schritt am Ziel im selben Zug (37)

- b16-rogue-sale#5: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×4 — Brett läuft mit der Standardankunft am Ziel; auf dem alten Vorzustand kann eine der fünf aufgezeichneten Ausschreibungen keinem Gebiet zugeordnet werden (4 statt 5), mit Gebietsüberführung alle 5 [A+B+K]
- b17-mage#5: 3:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b17-mage#53: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 fen adders — Abgabe läuft am Ziel; alter Vorzustand zählt 0, mit Gebietsüberführung 4 von 5 (also auch dann abgelehnt; die Zählung selbst ist Sache der Gebietsjagd) [A+K]
- b17-mage#179: 3:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-rogue#5: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b17-rogue#25: 2:sell refused/arrival pending → refused/nobody to sell to; 3:sell refused/arrival pending → refused/nobody to sell to — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-rogue#169: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-rogue#221: 3:sell refused/arrival pending → pending/no_price; 4:sell refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-rogue#271: 2:quest.turn_in conditional → refused/the engine counts 0 of 5 bog strider — Abgabe läuft am Ziel; alter Vorzustand zählt 0, mit Gebietsüberführung 4 von 5 (also auch dann abgelehnt) [A+K]
- b17-warrior#25: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b17-warrior#145: 2:sell refused/arrival pending → refused/he does not hold it; 3:sell refused/arrival pending → refused/he does not hold it — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-warrior#225: 2:take refused/arrival pending → authorized — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b17-warrior#261: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b17-warrior#293: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-rogue#5: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b18-rogue#85: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-rogue#189: 3:sell refused/arrival pending → refused/nobody to sell to — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-rogue#255: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 snapping turtles — Abgabe läuft am Ziel; Zählung auch mit Gebietsüberführung: counts 0 of 4 snapping turtles 
- b18-rogue#259: 2:sell refused/arrival pending → pending/no_price; 3:sell refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-rogue#269: 2:quest.turn_in conditional → refused/the engine counts 0 of 4 snapping turtles — Abgabe läuft am Ziel; Zählung auch mit Gebietsüberführung: counts 0 of 4 snapping turtles 
- b18-rogue#315: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-warrior#5: 3:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b18-warrior#59: 2:board.read conditional → resolved — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-warrior#191: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b18-warrior#235: 2:board.read conditional → resolved — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-warrior#315: 3:sell refused/arrival pending → refused/nobody to sell to; 4:sell refused/arrival pending → refused/nobody to sell to; 5:sell refused/arrival pending → refused/nobody to sell to; 6:sell refused/arrival pending → refused/nobody to sell to; 7:sell refused/arrival pending → refused/nobody to sell to; 8:sell refused/arrival pending → refused/nobody to sell to — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b18-warrior#325: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b19-mage#47: 2:board.read conditional → resolved — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-mage#131: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-rogue#51: 2:board.read conditional → resolved — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#75: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#161: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#171: 2:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]
- b19-warrior#243: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#319: 2:sell refused/arrival pending → refused/nobody to sell to; 3:sell refused/arrival pending → refused/nobody to sell to; 4:sell refused/arrival pending → refused/nobody to sell to; 5:sell refused/arrival pending → refused/nobody to sell to; 6:sell refused/arrival pending → refused/nobody to sell to; 7:sell refused/arrival pending → refused/nobody to sell to; 8:sell refused/arrival pending → refused/nobody to sell to; 9:sell refused/arrival pending → refused/nobody to sell to; 10:sell refused/arrival pending → refused/nobody to sell to; 11:sell refused/arrival pending → refused/nobody to sell to — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#327: 2:buy refused/arrival pending → pending/no_price — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis
- b19-warrior#351: 3:board.read conditional → resolved; lost quest.created×5; gained quest.created×5 — P-Schritt läuft mit der Standardankunft am Ziel im selben Zug und trägt sein eigenes mechanisches Ergebnis [A+B]

### B – Brett nach Gebietsmodell (13)

- b17-mage#71: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-mage#141: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-rogue#97: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-rogue#219: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-warrior#11: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-warrior#135: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-warrior#159: resolution same; lost quest.created×5; gained quest.created×5 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b17-warrior#217: resolution same; lost quest.created×5; gained quest.created×5 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b18-mage#7: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b19-mage#13: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b19-mage#167: resolution same; lost quest.created×5; gained quest.created×5 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b19-rogue#13: resolution same; lost quest.created×3; gained quest.created×3 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf
- b19-warrior#7: resolution same; lost quest.created×4; gained quest.created×4 — gleiche Zahl Aufträge, andere Kennungen/Felder: das Brett löst Jagdorte auf Gebiete auf

### T – Handel: kreative Ausrüstung (1)

- b19-warrior#112: resolution same; gained offer.closed(repriced) — „common longsword“ ohne base/quality ist jetzt kreative Ausrüstung zum erzählten Preis (10 Gold, §13.2.3 / GPT-W-01) statt Katalogpreis 80; das ältere Angebot derselben Ware schließt als „repriced“

### I – nur Kennung (1)

- b18-rogue#14: resolution same; lost claim.created; gained claim.created — nur die Kennung des Anspruchs (claim.created) ändert sich mit der Zeilennummer der JSON-Lines-Umsetzung; Inhalt gleich
