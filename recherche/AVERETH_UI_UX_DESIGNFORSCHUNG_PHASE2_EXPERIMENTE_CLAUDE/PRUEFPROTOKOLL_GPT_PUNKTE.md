# Prüfprotokoll der GPT-Präzisierungen FP-01 bis FP-08 und §5

Unabhängige Prüfung gegen Engine .289 (`9bef629d`, schreibgeschützter Arbeitsbaum), die Phase-1-Mockups und `ideenregister/register.json`. Nur gelesen, nichts verändert. Pfade mit `engine/` beziehen sich auf den Engine-Arbeitsbaum, die übrigen auf dieses Repository.

## FP-01 – Projektion ist nicht gleich Spielerwissen

**Urteil:** bestätigt

**GPT-Aussage:** createProjection (src/ui/projection.js) ist eine Fold- und Cache-Schicht, keine spoilerfreie Datenbank. Atlas, NPC-Buch, Bestiarium, Chronik und Kampfbühne brauchen spielerbezogene Ansichtsmodelle. Exporte für Prototypen sind explizit zu filtern.

**Befund:**

createProjection hat keinen Filter. Laut Kopfkommentar ist sie 'a cache of foldChat, never a second state store'. Sie gibt den vollständigen gefalteten Zustand als structuredClone heraus, also mit allen verborgenen Teilen. Spielerwissen entsteht erst in den Ansichtsmodellen und in Engine-Abfragen mit Sicht-Parameter.

Modelle, die nachweislich filtern:
- people.js: Whitelist PERSON_FIELDS. Ausgeschlossen sind laut Kommentar Werte, Besitz, Einstellung, geheime Fakten und Anker. Ein Invarianztest verändert geheime Fakten, Einstellung, Besitz, Anker, Erinnerungen und fremde Absprachen; die Karten bleiben gleich.
- dungeon_map.js: nur Räume mit roomKnown, exitsFrom ohne hidden, featuresAt ohne hidden, eine Sperre nur, wenn sie nicht hidden ist, keine Slots und keine Ebenenlänge. Dazu gibt es einen Invarianztest e9.
- panes.js: questVisible, Features ohne hidden, Awareness nach HUD-Regel, nur eigenes Inventar, Zahlungskarten nur für diesen Zug und diesen Ort.
- Außerhalb von src/ui/model filtern ebenfalls: travel_options.js (playerView entfernt versteckte Features, knownPlace), trade_input.remoteOffers (knownPlace) und turn_changes.js (GPR1: der Raum einer versteckten Falle wird nicht genannt).

Einschränkungen:
- people.js:37, panes.js:94 und hud.js:193 lesen die Rolle über truth(occupation)[0] ohne Sichtbarkeitsprüfung. hint_slot.js:234 prüft dagegen streng: public oder knowledge.pc. Im V4-Extraktorpfad sind Fakten öffentlich, aber delta.js und campaign_start kennen visibility 'secret'. Das ist ein kleines Restrisiko und vor allem eine Inkonsistenz.
- combat_line.js gibt HP und MaxHP auch für Gegner aus. Das entspricht dem HUD (hud.js:317) und ist damit eine bewusste Spieleranzeige.

Wo verborgene Daten im Zustand liegen:
- rng {seed, n}: PULSE- und Reiseereigniswürfe hängen am Seed. Mit dem Seed sind künftige Würfe vorhersagbar.
- facts mit visibility 'secret'.
- claims mit dem Feld truth, also ob ein Gerücht wahr ist. knowledgeOf gibt das als 'true' mit aus.
- knowledge anderer Personen.
- Fremde entities[].sheet (Gold, Inventar) und Einstellungs-Relationen.
- encounter.combatants[].fixed: atk, def, mdef, init, attack, temperament, variation.
- pending_combat und pending_intents.
- features.hidden, links.hidden, places[].dungeon.hidden.
- s.places mit known 'unknown' oder 'false', also Orte, die Alaric nicht kennt.
- dungeons[root]: floors.slots, run, ahead.
- Der pulse-Zustand.
- offers: alle Angebote, auch an anderen Orten, Gebote und Kanon-Angebote. Sichtbar sind sie nur über localOffers, remoteOffers und offerLocationWhy.
- last.outcome.conditionals, zum Beispiel der gescheiterte Wurf einer Falle.

Positiv: projection.before() und turns() liefern den Zustand vor und nach jedem Zug. Damit ist eine Chronik mit dem Wissensstand des jeweiligen Zeitpunkts technisch möglich.

**Folge für die Oberfläche:**

Keine neue Fläche darf direkt aus projection.current().state lesen. Jede bekommt ein eigenes Spielersicht-Modell mit Feld-Whitelist und einen Invarianztest nach dem Muster e10/e9: Verborgenes verändern muss die Ausgabe unverändert lassen.

Prototyp-Exporte werden nur über diese Modelle erzeugt. Nie exportiert werden:
- rng
- facts, claims und knowledge im Rohzustand
- fremde sheets
- encounter.fixed
- dungeons
- hidden-Features und -Wege
- places ohne knownPlace
- pending_intents

Gegner-HP darf wie im HUD erscheinen, weitere Gegnerwerte nicht. Für NPC-Rollen gilt im NPC-Buch einheitlich die strenge hint_slot-Regel.

Die Chronik baut Einträge aus projection.turns() mit pre- und post-Zustand des jeweiligen Zuges, auch Namen über playerLabel im damaligen Zustand. Sonst schreibt der Kopfzustand späteres Wissen zurück.

Ein Gerüchte- oder Wissensbuch darf claim.truth nie zeigen.

**Belege:**

- src/ui/projection.js:1-12 (Cache von foldChat, keine zweite Zustandsbank)
- src/ui/projection.js:81 (head.state = structuredClone des vollen Fold-Zustands)
- src/ui/projection.js:109-115, 135-166 (before() und turns(): Zustand vor und nach jedem Zug)
- src/ui/model/people.js:1-6, 16-17 (PERSON_FIELDS, 'Never their values, possessions, attitude, secret facts or anchors')
- src/ui/model/people.js:37; src/ui/model/panes.js:94; src/hud.js:193 (Rolle aus truth(occupation) ohne Sichtbarkeitsprüfung)
- src/v4/hint_slot.js:234 (strenge Regel: public oder knowledge.pc)
- src/knowledge.js:131-133 (truth filtert nicht nach visibility)
- src/delta.js:594; content/campaign_start.json:47-48 (visibility 'secret' existiert)
- src/ui/model/dungeon_map.js:63-69, 83, 91, 97-101 (nur Bekanntes, keine hidden-Wege oder -Features)
- src/v4/dungeon.js:143-145, 255-261 (linksAt/exitsFrom: hidden nur auf ausdrückliche Anfrage)
- src/v4/features.js:32-37 (featuresAt ohne hidden als Standard)
- src/ui/model/panes.js:1-4, 34, 102-104 (questVisible, Features ohne hidden)
- src/v4/travel_options.js:59-66, 139-145 (playerView, knownPlace)
- src/v4/place_book.js:25-34 (known 'unknown' oder 'false' liegt in s.places)
- src/ui/model/combat_line.js:66-74 und src/hud.js:317 (Gegner-HP wird angezeigt)
- src/combat.js:87-92 (verborgene Gegnerwerte in fixed)
- src/state.js:28 (rng seed); src/rng.js:73 (Dice.from); src/v4/commands.js:588 (Reiseereignis aus dem Kampagnen-Seed)
- src/knowledge.js:176-191 (knowledgeOf liefert claim.truth als 'true'); src/delta.js:662, 694
- src/v4/living.js:7-33 (Slots, run, ahead im Zustand)
- src/v4/dungeon.js:13-16 (dungeon.hidden, links.hidden)
- src/v4/domain.js:14-17; src/trade_input.js:55-66 (offers roh und gefiltert)
- tests/ui/e10_people.test.js:32-62; tests/ui/e9_map.test.js:39-53 (Invarianztests als Muster)

## FP-02 – Reisezeit und Karte

**Urteil:** bestätigt

**GPT-Aussage:** arrivalFloor liefert eine Mindest- oder Basiszeit (15 oder 60 Minuten, bei Annäherung 0), keine sichere ETA. PULSE, Halt, offene Reise und erzählte Zeit können sie verändern. Der Ortsbaum ist keine Straßenkante. Keine erfundenen Verbindungen. Aufbrechen ist eine ausdrückliche Handlung.

**Befund:**

arrivalFloor kennt nur zwei Pauschalwerte aus rules.time.engine_clock. Die Regeldatei kennzeichnet sie als 'Prototype C only … Provisional values, no balance'.
- 15 Minuten: Start und Ziel liegen in derselben Siedlung oder außerhalb von Siedlungen im selben Gebiet bzw. Dungeon.
- 60 Minuten: alles andere.
- 0 Minuten: die letzte Strecke zu scene.approaching.

Eine Distanz gibt es nicht. 60 Minuten gelten für den Nachbarort genauso wie für die Hauptstadt eines anderen Reiches, obwohl die Lore ausdrücklich lange Reisen verlangt.

Streng genommen ist der Wert auch keine Mindestzeit. Präzisierung zu GPT:
- Ein PULSE-Halt bucht die halbe Pauschale (floor/2), und Alaric kommt nicht an.
- Ein Halt aus dem Bericht bucht die erzählten Minuten, höchstens die Pauschale. Ein Halt mit 0 Minuten bucht nichts.
- Ein Weg zu einem noch unbekannten Ort hat keine eigene Zeit. Die Erzählung bestimmt sie bis zum Zugdeckel travel_cap_min von 10080 Minuten (7 Tage).
- Die erzählte Zeit eines Reisezugs wird je nach Zuordnung durch den Extraktor gegen die Pauschale verrechnet oder zusätzlich als Erzählzeit gebucht.
- PULSE entscheidet verdeckt schon bei der Autorisierung.
- Bei einer gekoppelten Reise steht die Zeit vor der Erzählung fest, bei einer offenen Reise bucht die Welt sie erst danach.

Auch travel_options.js liefert ausdrücklich keine Zeit, keine Zählung und keinen Ort ('no event, roll, count, time or place is made'). Eine Option enthält nur:
- key, kind und to
- label und say
- sub: Siedlungsart, Dungeon-Rang mit Gerücht-Kennzeichen, 'nur durch Bericht bekannt'
- tags: gehört, besucht, Auftrag, Ziel, Dungeon, Gilde
- group: underway, exits, out, here, far, archive
- scope: action oder destination
- disabled mit Grund
- party

Orte haben die Felder {id, name, kind, sub, parent, realm, tags} und keine Koordinaten. Der Baum ist Zugehörigkeit, kein Weg ('Belonging (the tree) is not the way between rooms'). Echte Kanten existieren nur als links zwischen Räumen eines Dungeons oder Gebäudes. Überland gibt es keine Straßenkanten. Die Gruppe 'far' sammelt zum Beispiel die Geschwister des Elternorts; das ist Gruppierung, kein Nachbarschaftsbeweis.

Der Claude-Bericht überschätzt das an zwei Stellen: A.3 Zeile 195 ('Dauer und Ankunftszeit an jedem Ziel', Quelle 'rules.json (travel)') und UX-41. Die Werte liegen unter time.engine_clock.

Was eine Atlas-Oberfläche ehrlich zeigen kann:
- Gruppen, Status und Tags
- den Dungeon-Graphen der bekannten Wege mit Richtung, Einbahn und bekannter Sperre
- eine Basiszeit-Klasse (nah: Basis 15 Minuten; Reise: Basis 60 Minuten), nur ausdrücklich bedingt
- tatsächlich gebuchte vergangene Reisezeiten aus time.advanced mit why 'travel' im Eventlog
- scene.history (die letzten 16 Orte) als begangene Reihenfolge

**Folge für die Oberfläche:**

Keine ETA, keine Ankunftsuhrzeit, keine Distanzbalken und keine 'nach Einbruch der Dunkelheit'-Warnung als Tatsache. Zeiten höchstens als 'nah (Basis ≈15 Min)' oder 'Reise (Engine-Pauschale 60 Min; Unterwegsereignisse und Erzählung können verlängern oder anhalten)'. Bei Fernzielen lieber weglassen, weil 60 Minuten in die Irre führen.

Die Karte ist schematisch und so gekennzeichnet: eine Containment- bzw. Gruppenansicht (Reich › Gebiet › Siedlung › Ort) mit den Tags aus travelOptions. Linien gibt es nur für bekannte Dungeon-links. Optional eine gestrichelte 'zuletzt gegangen'-Spur aus scene.history bzw. scene.moved im Log, klar als Historie gekennzeichnet und nie als Straße.

Ein Klick erzeugt nur die bestehende Option (travelById bzw. #go mit travelCommands). Aufbrechen bleibt ein eigener, bestätigter Schritt. Doppelklick-Autoreise höchstens als Entwurf. Ein Zielwechsel ist ein neuer GO ohne eigene UI-Logik.

**Belege:**

- src/v4/arrival.js:1-5 (gekoppelte Reise zur Befehlszeit, offene Reise in der Welt nach der Antwort; PULSE und Halt können stoppen)
- src/v4/arrival.js:45-61 (arrivalFloor: approaching → 0, lokal → 15, sonst 60)
- content/rules.json:570-574 (engine_clock 15/60, 'Prototype C only … Provisional values, no balance')
- content/rules.json:563, 565 (default_cap_min 120, travel_cap_min 10080)
- content/lore.json:294 ('Long-distance travel takes meaningful in-world time')
- src/v4/world.js:1678 (Standardankunft bucht arrivalFloor erst in der Weltphase)
- src/v4/world.js:1739-1749 (PULSE-Halt bucht die halbe Pauschale, keine Ankunft)
- src/v4/world.js:1692-1706 (wayShare und wayCap: unbekannter Ort ohne eigene Zeit, bis travel_cap_min)
- src/v4/world.js:1922-1966 (erzählte Wegezeit: ersetzt, verrechnet oder zusätzlich gebucht)
- src/v4/commands.js:588-598 (Reiseereignis aus Seed und Zug, verdeckt)
- src/v4/commands.js:648-662 (gekoppelte Reise: Ankunft und Pauschale vor der Erzählung)
- src/v4/travel_options.js:1-8 (keine Zeit, keine Zählung, kein Ort; GO prüft bei Ausführung erneut)
- src/v4/travel_options.js:114-119, 128-137, 164-182 (Optionsfelder, Tags, sub, scope)
- src/v4/travel_options.js:241-261 ('far' aus Geschwistern, Reich und Berichten: Gruppierung)
- src/v4/domain.js:8-10 (Ortsfelder ohne Koordinaten)
- src/v4/dungeon.js:1-5, 16 (Baum ist kein Weg; links nur zwischen Räumen)
- src/state.js:245 (scene.history, letzte 16 Orte)
- src/v4/known_routes.js:6-15 (nur früher erreichte lokale Ziele)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:195, 432 (UX-41: 'Dauer und Ankunftszeit an jedem Ziel')

## FP-03 – Engine-Zug vs. Narration und Extraktor

**Urteil:** bestätigt

**GPT-Aussage:** Der Zug ist nicht vollständig vor der Narration entschieden. Angebote, manche Ankünfte, Weltfakten und Personen werden erst nach der Narration gebucht. Die Phasen Eingabe/Planung, mechanisch gebucht, Narration, Weltabgleich und persistiert sind zu unterscheiden. Fehler, Abbruch, Swipe, Edit, Regenerate, fehlgeschlagene Extraktion und ausstehende Aktionen sind zu trennen.

**Befund:**

Ablauf und Speicherort:
- Spielernachricht → prepareGenerationAsync: Interpreter bzw. Planer, Agency-Guard, gegebenenfalls Board-Generator. Danach bucht storySequence auf dem Record der Spielernachricht turn.begun, cmd.interpreted, alle Handler-Events und outcome.recorded.
- Antwort → processReplyAny setzt den Record mit events: [] und extraction 'pending'. Der Spieler liest sofort.
- runExtraction und applyExtraction buchen danach die Events aus world.js auf dem Antwort-Record.
- DELTA_WRITES regelt nur Extraktor-Deltas. Engine-Schritte sind dort ausgenommen ('step.kind !== delta → null').

Vor der Erzählung (fest, auf der Spielernachricht):
- Würfe und Checks, PULSE-Wurf
- Münzen und Waren bei offer.accept, buy, pay und sell (bookPurchase)
- Zahlungs- und Kaufkarten (decision.opened)
- Annahme und Abgabe von Verträgen, Registrierung
- Aktivitätszeit
- Synchronisierung der Living Dungeons
- Gekoppelte Reise mit scene.moved, scene.entered und Reisezeit
- Jagdfund: entity.created und scene.entered aus quarry.js
- Einige Engine-Angebote: Registrierung, Gebot aus einem falsch gerichteten Angebot, Torgebühr
- V3-Kampfrunden

Nach der Erzählung (Antwort-Record, world.js):
- Offene Reise mit Standardankunft (scene.moved, scene.entered, Reisezeit), Halt
- Schritte nach der Ankunft (AFTER_TRAVEL_TYPES, auch Käufe)
- Personen und Kreaturen (entity.created, scene.entered)
- fact.asserted, knowledge, memory, thread
- quest.created, quest.detailed, quest.progressed, quest.ready
- offer.created für Erzählangebote und für die Standardware des Schmieds
- Gebote, coin.gift
- Vorab erlaubte Käufe mit Limit (Gate player.buy)
- Kampfbeginn über hostile (Gate envelope.fight)
- recover (Gate player.rest)

offer.created, scene.entered, entity.created und fact.asserted kommen also in beiden Phasen vor. quest.detailed gibt es nur nach der Erzählung.

Fehler- und Sonderfälle:
- Scheitert die Extraktion, bucht failedExtraction trotzdem die Standardergebnisse ohne Zeile (Standardankunft, PULSE-Stop, Reisezeit) und setzt incomplete.
- 'Erneut übernehmen' setzt den Record als Ganzes auf pending zurück. Nichts wird doppelt gebucht.
- Eine leere Antwort ergibt 'skipped'.
- Ein Stream-Abbruch ergibt extraction 'incomplete' mit 'Erzählung unvollständig'.
- applyExtraction verweigert, wenn Text, Swipe oder Verlauf sich geändert haben oder spätere Züge existieren.
- Der nächste normale Zug wartet an einer Barriere auf den Weltabgleich.

Swipe und Regenerate: Der Engine-Record der Spielernachricht wird wiederverwendet, solange input_hash und action_input_hash gleich sind und die Interpretation nicht gescheitert ist ('swipes, regenerations and the fold never re-decide anything'). Jeder Swipe hat ein eigenes extra und eine eigene Extraktion; Events gelten nur bei passendem text_hash. Ein Swipe ändert also den Weltabgleich (Personen, Fakten, Angebote, offene Ankunft), nicht die Würfel.

Edit:
- Antwort: Der alte Record wird archiviert, der neue Text erneut extrahiert.
- Spielereingabe: Sie wird 'unplayed' und erst beim nächsten Generieren neu aufgelöst. Eine bereits gebuchte HUD-Aktion würfelt nicht neu. Nachfolger werden über revisions.js inaktiv.

Systemaktionen (native bzw. #) haben weder Erzähler noch Extraktor.

Die bestehenden Anzeigen trennen das bereits:
- action_status.js: Weltabgleich läuft, Speichern, Erzählung unbestätigt, Weltabgleich offen bzw. unvollständig, Remoteabschluss unbekannt
- turn_changes.js: 'settled' erst bei applied, skipped oder incomplete; world 'pending', 'incomplete' oder 'failed'

**Folge für die Oberfläche:**

Eine Zug-Anzeige braucht mindestens diese Phasen:
0. Entwurf: nichts gebucht, base_revision.
1. Auslegung läuft: Abbruch, Rückfrage oder 'nicht ausgeführt' bedeutet, dass nichts gebucht ist.
2. Engine gebucht: fest, bleibt auch bei Swipe.
3. Erzählung streamt: unbestätigt.
4. Weltabgleich läuft: Personen, Fakten, Angebote und die offene Ankunft fehlen noch.
5. Weltabgleich übernommen, teilweise, mit Standardergebnissen gescheitert oder übersprungen.
6. Gespeichert bzw. handlungsbereit, oder 'Speichern offen' bzw. 'Remoteabschluss unbekannt'.

Dazu kommen die Revisionszustände: inaktive Revision, geänderte Eingabe noch nicht ausgeführt, geschützte Bearbeitung bzw. Fold blockiert.

Wie die Anzeige damit umgeht:
- 'Ergebnis steht fest' gilt nur für die Engine-Teile aus Phase 2.
- Personen, Angebote und die offene Ankunft werden erst in Phase 5 animiert. Dafür die settled-Regel aus turn_changes übernehmen.
- Swipe-Hinweis: 'Würfe bleiben, Erzählung und Weltabgleich neu'.
- Während Phase 4 sind Handels- und Reiseaktionen gesperrt (Barriere). Ein Entwurf bleibt erlaubt.
- Alle Phasen kommen aus den Records (extraction.status) und action_status, ohne zusätzlichen Modellaufruf.
- Keine Animation darf etwas buchen oder vorziehen.

**Belege:**

- src/v4/turn.js:1-9 (Pipeline; Swipe, Regeneration und Fold entscheiden nichts neu)
- src/v4/turn.js:78-158 (storySequence: Engine-Events und outcome.recorded)
- src/v4/runtime.js:22-26 (vor der Erzählung prepareGenerationAsync, danach processReplyV4 und runExtraction, Barriere)
- src/v4/runtime.js:1286-1300 (leere Antwort 'skipped'; sonst events: [] und extraction 'pending')
- src/v4/runtime.js:1405-1482, 1425 (runExtraction; current/stale-Prüfung)
- src/v4/runtime.js:1510-1546 (failedExtraction bucht Standardergebnisse, incomplete)
- src/v4/runtime.js:1548-1617, 1552 (applyExtraction; Abbruch bei späteren Zügen)
- src/v4/runtime.js:1619-1629 (reopenExtraction: Record als Ganzes zurück auf pending)
- src/v4/runtime.js:1012 (Engine-Record wird ohne Eingabeänderung wiederverwendet)
- src/v4/runtime.js:1001 (gebuchte HUD-Aktion würfelt nicht neu)
- src/v4/runtime.js:1698-1702, 1720-1780 (onSwipedV4, onEditedV4)
- src/host.js:7-9, 51-56 (extra pro Swipe; Events nur bei passendem text_hash)
- src/v4/revisions.js:49-51, 56-83 (aktive und inaktive Revisionen)
- src/v4/ownership.js:152, 226-285 (Engine-Schritte ausgenommen; DELTA_WRITES: person.new, fact, offer mit Gate player.buy, hostile mit Gate envelope.fight, quest.detail)
- src/v4/commands.js:648-662 (gekoppelte Ankunft vor der Story)
- src/v4/commands.js:449 (AFTER_TRAVEL_TYPES warten auf die Ankunft)
- src/v4/commands.js:2048 und src/v4/world.js:3011 (Jagdfund in beiden Phasen)
- src/v4/commands.js:374, 2621; src/v4/living.js:778 (Engine-offer.created vor der Story)
- src/v4/world.js:503 (Registrierungsangebot auch in der Weltphase)
- src/v4/world.js:1678 (offene Reise: Ankunft in der Weltphase)
- src/v4/world.js:2841 (quest.detailed nur in der Welt)
- src/v4/world.js:3241 → src/v4/items.js:609-630 (Schmiedebestand in der Weltphase)
- src/v4/world.js:5295 (offer.created aus der Erzählung)
- src/v4/world.js:5296-5327 (vorab erlaubter Kauf erst in der Welt gebucht)
- index.js:117-131, 655-661 (Stream-Abbruch → extraction 'incomplete')
- index.js:447-463 (Barriere vor dem nächsten Zug)
- src/action_status.js:4-13 (bestehende Phasenanzeige)
- src/ui/model/turn_changes.js:88-94, 219 ('settled', world pending/incomplete/failed)
- src/ui/projection.js:18-24 (Stempel enthält extraction.status und die Event-Anzahl)

## FP-06 – Handel und Auswahl

**Urteil:** bestätigt

**GPT-Aussage:** UX-70 ist ein Anzeige-Stack: gleiche Namen können verschiedene Objekte sein, deshalb gruppieren und darunter die exakten IDs erhalten. Ein genannter Stückpreis ist ohne bindendes Angebot nicht sofort kaufbar. Jede Annahme revalidiert Preis, Menge, Gegenüber, Ort und Revision auf dem bestehenden Pfad. Für mehrere Angebote eine klare Auswahl und Summe ohne automatische Verpflichtung.

**Befund:**

Angebotsbindung im HUD: tradeDraft friert die Auswahl ein als {kind, party, at, offer, rows:[{id, units}], direction, total_gold, terms[]}. Sie wird dreimal neu geprüft:
1. Beim Absenden: Der Entwurf wird neu berechnet und kanonisch verglichen ('Position, Preis oder Ort hat sich geändert'). Der Revisionsstempel base_revision wird mit actionPrefix verglichen ('Die Welt hat sich seit der Auswahl geändert'). trade.accept ist nur im Modus hud_roleplay erlaubt ('Preis und Menge ausdrücklich bestätigen'). Das Panel prüft zusätzlich seinen Stempel.
2. Im Handler offer.accept: tradeDraft läuft erneut. Verglichen werden Richtung, Ort, Summe und je Position Name, Objekt, Service, Menge und Preis. Danach lässt tradeTermsWhy nur 'firm' zu.
3. An der Buchungsgrenze bookPurchase, für jeden Pfad: offerAvailability (offen, bindend, Ort, Verkäufer anwesend), Neupreisung, Terms, Frische der Zustimmung, Limit, Restmenge, Münzen, bereits bezahlt.

Das Gegenüber ist über tradePartners (anwesend, am Ort, kein Kampf) und localOffers mit seller === party gesichert.

Inventarstapel: inventoryModel zeigt eine Zeile pro Objekt-ID, ohne Gruppierung. Teilübergaben erzeugen neue IDs mit gleichem Namen. Objekte unterscheiden sich durch marks, for_quests, source.proceeds, delivery_origin und had_pc. Nur object.added vergrößert einen bestehenden Stapel. Der Verkauf läuft über exakte IDs. saleStock schließt Getragenes, die Gildenplakette und Auftragsgebundenes aus.

Preisregel: world.js schreibt im Text 'A price stands only as the story names it'. Nicht bindende Preise (conditional oder unverified) werden als Information gespeichert, sind aber nicht kaufbar: 'NOT A BINDING OFFER'; selectableLine lässt nur firm zu; das Panel markiert 'nur Auskunft'. Ein Stückpreis für mehrere Stück ist kein bindender Gesamtpreis.

Ausnahmen mit Engine-Preis ohne Wortbeleg:
- reguläre F-Standardausrüstung ('PRICE CONFIRMED')
- Kanon-Angebote: Gildengebühr, Torgebühr, Lehrfibeln, Schmiedebestand

Ein neuer Preis desselben Verkäufers schließt die alte Position als 'repriced'.

Mehrfachangebote: Einen Sammelkauf gibt es heute nicht.
- Das Panel wählt genau eine Gegenpartei und eine Quelle, also ein Angebot. tradeCommands erzeugt genau ein offer.accept. Pro Nachricht gibt es nur eine HUD-Auswahl.
- Innerhalb eines Angebots sind mehrere Positionen mit Mengen und Gesamtsumme möglich ('Kaufen · N gold').
- Über mehrere Angebote oder Verkäufer geht es nur per Freitext mit mehreren Schritten. Jeder Schritt wird einzeln geprüft und gebucht, ohne gemeinsame Summe und ohne Alles-oder-nichts. Abhängigkeiten gibt es nur über needs.
- Zustimmung zu einer Preisliste ohne Positionswahl führt zur Rückfrage. Eine Menge bei mehreren Positionen ebenso.
- Angebote anderswo sind nur Auskunft.

**Folge für die Oberfläche:**

Inventar und Verkauf: Gleiche Namen visuell gruppieren, darunter immer die einzelnen IDs mit Menge und Unterscheidungsmerkmal (Auftrag, Markierung, Herkunft oder Erlösanteil). Auftragsgebundenes und Getragenes nie in eine verkaufbare Gruppe mischen. Eine Mengeneingabe auf Gruppenebene nur, wenn die Zuordnung zu IDs sichtbar ist und bestätigt wird. Gesendet werden immer exakte {id, units}.

Preise: Nur offene firm-Positionen über offerRows bzw. selectableLine erscheinen als kaufbar. Ein in der Prosa genannter Preis ohne gebuchtes Angebot erscheint als 'genannt – nicht kaufbar'.

Warenkorb:
- Innerhalb eines Angebots: Auswahl mehrerer Positionen mit Summe. Das existiert schon und kann hübscher werden.
- Über mehrere Angebote: höchstens als UI-Merkliste mit angezeigter Summe. Gekauft wird Angebot für Angebot, jeweils mit eigener Bestätigung und Revalidierung und mit dem Hinweis, dass ein Teilerfolg möglich ist. Jeder Kauf ist ein eigener Zug mit Erzähler und Extraktor, also kein Sammelkauf mit einem Klick.
- Eine echte atomare Mehrangebots-Buchung wäre eine Engine-Erweiterung, keine Aufgabe der Oberfläche.

**Belege:**

- src/trade_input.js:79-136 (tradeDraft friert Partei, Ort, Angebot, Zeilen, Summe und Terms ein)
- src/trade_input.js:138-147 (tradeCommands: genau ein offer.accept; hudTrade wird angehängt)
- src/action_input.js:364-371 ('Position, Preis oder Ort hat sich geändert.')
- src/v4/runtime.js:1043-1046 (base_revision gegen actionPrefix; trade.accept nur hud_roleplay)
- src/ui_trade.js:83-93 (eine Partei, ein Angebot; Stempelprüfung)
- src/v4/commands.js:2570-2577 (Handler revalidiert Richtung, Ort, Summe und jede Position)
- src/v4/commands.js:2579-2581 (tradeTermsWhy: nur firm)
- src/v4/trade.js:826-853 (bookPurchase: Verfügbarkeit, Neupreisung, Terms, Zustimmung, Limit, Menge, Münzen, bereits bezahlt)
- src/v4/trade.js:322-346 (tradeTermsWhy, offerAvailability, offerLocationWhy)
- src/v4/trade.js:438-449 (purchaseQuantityLimit)
- src/trade_input.js:9-15, 64-66 (tradePartners, localOffers)
- src/ui/model/panes.js:127-146 (eine Inventarzeile pro ID)
- src/v4/domain.js:207-219 (Teilübergabe → neue ID, Kopie der Merkmale)
- src/v4/domain.js:242-254 (object.added erweitert einen Stapel)
- src/trade_input.js:68-73, 88-100 (saleStock ohne Getragenes, Plakette, Auftragsgebundenes; Verkauf nach ID)
- src/v4/world.js:5121-5126, 5169-5176 ('A price stands only as the story names it')
- src/v4/world.js:5177-5181 ('NOT A BINDING OFFER … cannot be bought yet')
- src/trade_input.js:31-36; src/ui_trade.js:149 (nur firm wählbar; 'nur Auskunft')
- src/v4/world.js:5158, 5205-5216 (Engine-Preis für F-Standardausrüstung, 'PRICE CONFIRMED')
- src/v4/guild.js:90-94, 1336-1348; src/v4/living.js:778; src/v4/items.js:609-630 (Kanon-Angebote mit Engine-Preis)
- src/v4/world.js:5290 (alte Position 'repriced')
- src/ui_trade.js:100-114, 142-157 (Summe innerhalb eines Angebots; Quellenauswahl)
- src/v4/trade.js:236-278 (pickLines: Menge bei mehreren Zeilen → Rückfrage; pricePositions)
- src/v4/commands.js:2626-2633 (Preisliste ohne Positionswahl → CLARIFY)
- src/v4/commands.js:3540 (Schritte unabhängig, außer über needs)
- src/trade_input.js:55-62; src/ui_trade.js:159-166 (Angebote anderswo nur Auskunft)

## Zusatzbefunde

- Alle Pfade ohne recherche/ und content/ sind relativ zum .289-Worktree Engine-Arbeitsbaum. content/ liegt ebenfalls im Worktree, recherche/ im Repository. Gelesen wurde nur; es wurde nichts verändert.
- Der Claude-Bericht nennt als Quelle der Reisedauern 'content/rules.json (travel)' (A.3 Zeile 195) und verspricht in UX-41 eine 'Ankunftszeit an jedem Ziel'. Tatsächlich stehen die Werte unter time.engine_clock (rules.json:570-574). Sie sind als vorläufig und nur für Prototype C markiert und kennen keine Distanz: 60 Minuten auch für ferne Hauptstädte. UX-41 sollte zu einer 'bedingten Basiszeit' zurückgestuft werden.
- Die Rollen-Sichtregel ist nicht einheitlich: people.js:37, panes.js:94 und hud.js:193 lesen truth(occupation) ungefiltert, hint_slot.js:234 nur public oder knowledge.pc. Ein neues NPC-Buch sollte die strenge Regel nutzen. Der e10-Test prüft geheime Ankerfakten, aber keine geheime occupation.
- knowledgeOf (knowledge.js:176-191) gibt claim.truth als Feld 'true' heraus, also die Weltwahrheit eines Gerüchts. Eine Wissens- oder Gerüchte-Oberfläche darf diese Funktion nicht roh verwenden.
- Der rng-Seed liegt im gefalteten Zustand (state.js:28). PULSE- und Reiseereignisse hängen deterministisch daran (commands.js:588). Jeder Rohexport des Zustands macht künftige Ereignisse vorhersagbar. Der Seed muss in Prototyp-Exporten zwingend fehlen.
- s.places enthält Orte mit known 'unknown' oder 'false' (place_book.js:25-34). Ein Atlas, der s.places direkt zeichnet, verrät unbekannte Weltorte. Darum immer knownPlace bzw. travelOptions verwenden.
- Asset-Auslöser sind auch ein Datenkanal: atmosphere.js:138-147 wählt Bossmusik nach combatant- bzw. profile.type 'boss'. Das ist laut Regeln erlaubt, weil Engine-Daten vorbereitete Assets auslösen. Für neue Bühnen- oder Bestiarium-Effekte gilt trotzdem: nur Daten, die der Spieler sieht oder die durch Evidenz gedeckt sind.
- Vieles aus FP-03 ist schon umgesetzt und sollte wiederverwendet statt neu gebaut werden: action_status.js mit seinen Phasentexten, die settled-Regel in turn_changes.js:88-94 mit world 'pending', 'incomplete' und 'failed', und die Neuzeichnung über den Projektionsstempel mit extraction.status (projection.js:18-24).
- projection.before() und turns() (projection.js:109-166) liefern den Zustand vor und nach jedem Zug. Das ist die richtige Grundlage für eine Chronik ohne nachträgliches Wissen, solange Labels und Namen aus dem damaligen Zustand stammen.
- Pro Nachricht ist nur eine HUD-Auswahl möglich (runtime.js:1041-1043, eine selection). Mehrteilige Oberflächenaktionen wie Warenkorb oder Reise plus Kauf brauchen deshalb entweder Freitext, also eine Planer-Befehlssequenz, oder mehrere Züge mit je einem Erzähler- und Extraktoraufruf. Das ist für die Regel 'keine unnötigen Modellaufrufe' relevant.
- Käufe können auch nach der Erzählung gebucht werden: ein vorab erteiltes Limit (world.js:5296-5327) oder ein Kauf nach der Ankunft (AFTER_TRAVEL_TYPES, commands.js:449). Die Münz- und Inventaranzeige darf deshalb erst nach dem Weltabgleich als 'abgeschlossen' gelten.

## FP-04 – Was P03 tatsächlich ist; UX-125 als eigene Langzeitidee

**Urteil:** bestätigt

**GPT-Aussage:** P03 ist kein 2D-Physiksystem. Relative Bänder liefern paarbezogene Abstände, aber weder XY noch Flanke, Deckung oder Fluchtweg. UX-125 (flächiger Kampf) ist eine langfristige zusätzliche Mechanikidee und gehört nicht stillschweigend zu P03.

**Befund:**

P03 heißt im User29-Fachplan „Einheitliches relatives Bandsystem“. Gemeint ist: Die bestehende 1-D-Party-Linie `enc.line` (ganzzahlige x-Werte von lo −3 bis hi 3; Band = |Δx|, ab 3 gilt LONG) wird auf alle taktischen Kämpfe übertragen, auch auf Solokämpfe. Die Leitplanke lautet ausdrücklich: „keine neue räumliche Simulation“. Der eigentliche Aufwand liegt woanders: An rund 80 Prüfstellen dient `enc.line` zugleich als Schalter für Gruppenlogik (XP-Anteile, Kampfende, Gegnerziel, Flucht als Einzelwurf, Beute, Kampfprompt). Diese Stellen müssten entkoppelt werden.

Status: zurückgestellt (ENT-455), ENT-307 gilt weiter. Die Roadmap 2b plant P03 als eigenen Kampfdistanz-Fachplan („gemeinsames relatives Bandsystem für Solo-, Party- und Helferkämpfe“). 08_ENDGOAL erwähnt P03 nicht; dort stehen nur „animierte Kämpfe“ als ferne Option, ohne vorsorgliche Architekturänderungen. Das Inspirationspapier sagt: „die UI darf [P03] visualisieren, nicht vorentscheiden“.

Der Phase-1-Bericht nennt P03 nicht ausdrücklich 2D. Er koppelt aber UX-125 („mehrachsige Positionen, Flanken, Deckungsobjekte“) in Tabelle C an „P03 + Mech“ und in D.1 Stufe 3 an „flächiger Kampf mit P03“. In B.3 behauptet er, P03 mache die Bühne „deutlich reicher (Paarabstände, Fluchtwege)“. Das ist überzeichnet:
(a) Paarabstände liefert die Linie schon heute in Party- und Helferkämpfen (`lineBand`). Im Solokampf ist `distance()` bereits die Differenz der PC-relativen Bänder. P03 brächte dort vor allem die Seite (links/rechts von Alaric) und den Linienrand hinzu.
(b) Einen Fluchtweg liefert P03 nicht. Am Rand heißt es „Flee to leave it“. Solo-Flucht und Randregeln müsste P03 erst neu festlegen.
(c) Vision C zeigt einen Partykampf mit Ossen. Für diesen Fall gibt es die Linie heute schon. Das Bodenbild in v3 (MEDIUM, SHORT, ENGAGED, SHORT, MEDIUM, LONG, LONG) entspricht genau einer heutigen 7-Punkt-Linie −3…3 mit Alaric bei x=−1. Auch line279 prüft „7 Punkte“.

Teilkorrektur an GPT: „Deckung“ gibt es als Kämpferattribut (`current.cover`, Positionsdelta who/band/cover). Das Badge „Deckung“ an S² ist also durch die Engine gedeckt. Räumliche Deckungsobjekte und Flanken gibt es nicht. UX-125 hat sachlich mehr mit KAMPF-06 (Erweiterte AoE: Mehrband, Sektor, Geometrie; zurückgestellt) und ENT-307 zu tun als mit P03.

**Folge für die Oberfläche:**

Die Kampfbühne in zwei getrennten Studien behandeln. Studie 1 zeigt das heutige Verhalten: Party- und Helferkämpfe auf der echten 7-Punkt-Linie, Solokämpfe auf PC-relativen Bändern ohne Seitenwissen. Studie 2 ist eine optionale P03-Skizze, nur als 1-D-Linie mit Seiten auch im Solokampf. Keine XY-Koordinaten, Flanken, Deckungsobjekte oder Fluchtwege darstellen. Deckung erscheint nur als Status-Badge aus `cover`, Flucht nur als Aktion und Linienrand. UX-125 als eigenes Fernziel mit Bezug zu KAMPF-06 und ENT-307 führen, nicht als Folge von P03.

**Belege:**

- recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md:133-137 (P03 = 1-D enc.line lo −3…hi 3, keine neue räumliche Simulation), :139-166 (rund 80 Gruppenlogik-Stellen), :203-213 (zurückgestellt, Wiederaufnahme nur als eigener Patch)
- ideenregister/REGISTER.md:6917-6921 (ENT-455), :5582-5585 (ENT-307: passive Solo-Übersicht darf relative Bänder zeigen, ohne unbekannte paarweise Positionen vorzutäuschen)
- 07_ROADMAP_NACH_10B_ENTWURF.md:14 (2b Kampfdistanz-Fachplan) und :15
- 08_ENDGOAL.md:7,9,27 (kein P03; keine vorsorgliche Architektur)
- recherche/AVERETH_HUD_UI_DESIGN_INSPIRATION.md:13
- engine/src/party_line.js:1-14 (startLine lo:-3, hi:3), :46-59 (projectedStep: Rand → 'Flee to leave it')
- engine/src/combat.js:368-373 (distance: Solo = Differenz PC-relativer Bänder), :51/:92/:189 (cover als Attribut)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:289-292 (B.3 P03 → Paarabstände, Fluchtwege), :519 (UX-125 P03 + Mech), :551 (Stufe 3 flächiger Kampf mit P03)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v3_buehne_kampf.html:76-82 (7 Bandzellen) und :86-107 (Figurenpositionen)

## FP-05a – Endstand User30 und Szenario „Markt bis Rang E aus User30“

**Urteil:** bestätigt

**GPT-Aussage:** User30 endete auf L13/F, ohne E-Aufstieg und ohne Partytest. E.1 und E.4 dürfen „Markt bis Rang E aus User30“ nicht als eine aufgezeichnete Sequenz bezeichnen. Echte User30-Züge sollen mit separat markierten Party-, E- und Klassen-Fixtures kombiniert werden.

**Befund:**

Das Abschlussreview nennt wörtlich: „Endstand Level 13, F / Novice … F→E/Evolution auf L15, Proven-Aufstieg und E-Spiel nicht erreicht. Kein Nachweis aus diesem Run für Party/Helper“.

Trotzdem schreibt der Bericht in E.1/X1: „User30-Daten … Szenario: Markt → Handel → Reise → Dungeon-Kampf → Rang E“. In E.4 Schritt 1 steht: „etwa zwölf Züge aus User30 (Markt bis Rang E)“. Beides ist so nicht aufgezeichnet.

Im User30-Chat kommen Alderwatch (976), Old Crown (272) und Valedorn (94) vor, aber 0-mal „Ossen“ und 0-mal „Bear Claw“. Die Mockup-Inhalte stammen nachweislich aus den UI-Szenario-Fixtures `tests/ui/fixtures/scenarios.json.gz`. Das sind laut `about` „chat prefixes of archived model series“ aus testrun_10b, also nicht der persönliche Test. Beispiele:
- Clear Old Crown Catacombs: Novice, Level 4, 130 gold
- Cull the Barrow Ghouls: Novice, L8, 280 gold
- Spellweaver's Insight und Mage Warden mit genau den Werten aus d1
- Rimed Aegis Ward, Ossuary Lord, E-Rank Bear Claw/Pelt, Ossen

GPTs Empfehlung ist damit schon datenseitig erfüllbar. s07_kampf und s10_charakter enthalten echte Zustände mit „Power Rank E · Guild Rank Novice“ (Alaric L20/L22, HP 275, MP 472), Klassenangebote und `party.member`-Ereignisse; s09_party ist eine Partyfixture. Sie stammen aus Modellserien, nicht aus User30.

**Folge für die Oberfläche:**

Das Prototyp-Szenario ehrlich zusammensetzen. Die echten User30-Züge (Handel, Reise, Jagd, Dungeon, Endstand L13/F) bilden Teil 1. Rang E, Klassenwahl und Party kommen als ausdrücklich markierte Fixture-Episoden aus s07, s09 und s10 hinzu. Kein durchgehender Erzählfaden „aus User30“, und die Quelle wird in jedem Prototyp angezeigt.

**Belege:**

- testrun_10b/user-20261213-083903-288/ABSCHLUSSREVIEW.md:17
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:595 (X1) und :630 (E.4 Schritt 1)
- testrun_10b/user-20261213-083903-288/originals/chat.jsonl (grep: Ossen 0, Bear Claw 0, Alderwatch 976)
- engine/tests/ui/fixtures/scenarios.json.gz (about; s07_kampf/s10_charakter: Power Rank E, Spellweaver's Insight, Mage Warden; s09_party)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d1_aufstieg_zeremonie.html (Fußzeile „Sandbox-Fixture“)

## FP-05b – Inkonsistenzen in den zehn Phase-1-Mockups

**Urteil:** bestätigt

**GPT-Aussage:** v2 bezeichnet die Handlung als Bärenfelle, das bindende Angebot als Klauen. d4 nennt für denselben Dungeonauftrag 130 Gold statt 60 wie in B und d3. Das sind korrigierbare Illustrationsfehler, alle Varianten sollen aus denselben Daten gespeist werden.

**Befund:**

Beide GPT-Beispiele stimmen. Beim Gold ist die Richtung allerdings umgekehrt: 130 Gold und Stufe 4 entsprechen der Fixture. Falsch sind die 60 Gold, und zwar nicht nur in v2 und d3, sondern auch in v1. Weitere Inkonsistenzen:
1) Handlung: Nur v2 schreibt „Bärenfelle“. v1 („vier Klauen“), v5 und d4 („Bärenklauen“) passen zum Angebot 4× E-Rank Bear Claw.
2) Klassenwahl: Laut d3 ist sie um 11:40 erfolgt, laut d2 gilt „Spellweaver's Insight · seit Tag 9“. v1 („Klassenentwicklung wartet“) und v2 („wählbar“) zeigen sie um 13:00 noch offen.
3) MP-Kosten: Laut d1 senkt Spellweaver Flame Lance von 14 auf 13 MP. d2 zeigt nach gewählter Klasse weiterhin 14 MP, v3 ebenfalls.
4) Ressourcen: v1, v2, v4 und d2 zeigen Stufe 15 mit 182/240 HP und 301/388 MP. v3 zeigt 224/275 HP und 401/472 MP (Fixturewerte bei L20), d5 61/275.
5) d5: In Takt 2 trifft −38 Ossen, in Takt 4 erscheint „HP −38 (Ossuary Lord)“ bei Alarics HP 61/275. Das ist das falsche Ziel, und 224 → 61 lässt sich mit −38 nicht erklären.
6) v3, Erzählung gegen Lage: „first skeleton came apart“, obwohl S¹ (22/55) und S² (55/55) leben. Ossen hat „blade locked against the nearer skeleton“, steht auf dem Boden aber hinter Alaric (x=−3). S¹ steht bei x=0, der Abstand ist also LONG. Dasselbe gilt für d5 und UX-35 („Ossen hält S¹ fest“).
7) Name: v3 schreibt „Rimed Aegis“, d2 und die Fixture „Rimed Aegis Ward“.
8) Zeitlinie am Markt: Laut d3 bricht Alaric um 12:45 auf, braucht 15 min, kommt also um 13:00 an. Der Verkauf steht dort ebenfalls um 13:00. d4 setzt den Käsepreis auf 12:50 und das Angebot auf 12:58, also vor der Ankunft. v4 zeigt die Annahme erst um 13:10.
9) Gold: v4 bucht „−4 Klauen, +20 gold“, der Kopf zeigt aber weiter 1 393, wie vor dem Verkauf in v2. Richtig wäre 1 413.
10) v4 nennt als Ankunft „≈ 14:00“ bei 13:10 plus ≈ 1 h und behauptet zugleich „Reisedauer aus Engine-Regel, nicht geschätzt“ (siehe FP-02).
11) Aufträge: d4 bietet „Cull the Barrow Ghouls“ noch zum Annehmen an, in d3 ist der Auftrag seit 09:50 angenommen. v5 zeigt „Aufträge (1)“, d3 hat zwei angenommene Aufträge.
12) Rangsiegel in d4: Barrow Ghouls (Fixture: Novice, L8) und Boars (Stufe 4) tragen das Siegel „E“. „Proven rank and above“ trägt „Rang D“. In der Engine gilt aber Novice = F, Proven = E, Veteran = D, und Novice-Bretter bieten F-Jagden L1–14.
13) Ossen-Historie: d2 nennt den Eber „Tag 3 · mit Ossen“, v1 „Tag 6“, und laut v1 und d3 folgt Ossen erst „seit Tag 6“. Laut v1 hat Ossen „bei den Ghulen den Rücken freigehalten“, der Ghul-Auftrag wurde aber erst heute angenommen.
14) Kleinere Abweichungen: d2 „Rast zuletzt Tag 8“ gegen d3 „07:30 erwacht in der Copper Kettle“; d1 „7 Aufträge“ gegen d4 „3/5 Gildenaufträge“ (nicht zwingend widersprüchlich).

**Folge für die Oberfläche:**

Alle Vergleichsprototypen aus einem gemeinsamen exportierten Datensatz speisen (Fold/Projektion einer Fixture oder von User30), keine handgeschriebenen Werte. Vor jedem Nutzervergleich eine kurze Konsistenzprüfung: Gold nach Buchung, Uhrzeit je Zug, Klassenstatus und daraus folgende Kosten, Rangsiegel aus `rank_power`, Kampferzählung gegen Linienlage, Auftragsstatus.

**Belege:**

- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v2_abenteurer_rahmen.html:111 (Bärenfelle), :98 (Rang F, 60 gold), :87 (Klassenentwicklung wählbar), :74 (1 393)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v1_chronik_buch.html:59, :69, :72, :99, :120
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d4_handel_gildenbrett.html:72-73 (12:58/12:50), :82 (Stufe 4 · 130 gold), :83-84 (Siegel E, Annehmen), :86 (Proven → Rang D)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d3_chronik_journal.html:49 (60 gold), :50/:63 (Ghouls angenommen 09:50), :64 (11:40 Spellweaver), :65-66 (12:45/13:00), :72
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d1_aufstieg_zeremonie.html:48-49 (14→13 MP)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d2_charakterbuch.html:53 (seit Tag 9), :86 (14 MP), :88 (Rimed Aegis Ward), :92 (Tag 3 mit Ossen)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v3_buehne_kampf.html:86-107, :93 (224/275), :112, :118, :120, :126-128
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d5_zug_rhythmus.html:49 (Ossen −38), :65-66 (61/275, HP −38 Ossuary Lord)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v4_kartentisch_atlas.html:97 (≈ 14:00), :107 (13:10, 1 393), :121 (+20 gold)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v5_layout_a_plus.html:59, :75 (Aufträge (1))
- engine/content/rules.json:553-555 (ranks, rank_levels, rank_power Novice=F/Proven=E/Veteran=D), :541-543 (Novice-Brett F-Jagden L1–14)
- engine/tests/ui/fixtures/scenarios.json.gz (Catacombs Novice L4 reward 130; Barrow Ghouls Novice L8 280; Rimed Aegis Ward)

## FP-07 – Gesperrte Eingabe in d5 gegen UI-02 (Vortippen)

**Urteil:** bestätigt

**GPT-Aussage:** Große Momente ohne Pflichtwartezeit. Die in d5 pauschal gesperrte Eingabe darf UI-02 (Vortippen) nicht unnötig zurücknehmen; kein künstlich verlangsamter Text, keine nicht überspringbare Animation.

**Befund:**

d5 zeigt das Eingabefeld schon in Takt 1 gedimmt (opacity .6) mit dem Text „Eingabe gesperrt bis zum Ende des Zuges · Abbrechen möglich“. Das gilt also auch für Erzählung und „Welt nachtragen“.

UI-02 heißt im Register „Weltabgleich-/Speicherstatus mit Vortippen“, Status umgesetzt (.203), vom Nutzer beschlossen. Laut Code sperrt das Produkt nur das Senden und die Aktionen, nicht das Tippen: `actionStatusView` liefert bei laufendem Weltabgleich „Weltabgleich läuft; Text bleibt als Entwurf erhalten“ (blocked:true), ebenso beim Speichern.

Der verbindliche UI-Masterplan sagt dasselbe:
- „Freitext: Das Eingabefeld bleibt immer frei“
- bei laufendem Weltabgleich „Aktionen gesperrt“
- Abnahmekriterium „Eingabefeld immer bedienbar“
- „das Eingabefeld wird nie verdeckt“

Die Sperre in d5 widerspricht also UI-02, dem Masterplan und der festen Regel „Freitext bleibt immer möglich“. Der Bericht selbst verweist bei UX-90 auf UI-02 und beschreibt die Sperre nirgends als gewollt. Es ist also eine Ungenauigkeit in der Illustration, die aber einen umgesetzten Besitzstand zurücknehmen würde.

Übriges zu FP-07: d1 bietet „Später entscheiden – Angebot bleibt“ und erzwingt damit keinen Klick. UX-92 („Text schreibt sich mit Cursor“) ist nur als echtes Streaming zulässig, nicht als künstliche Verlangsamung.

**Folge für die Oberfläche:**

In jeder Phasenanzeige bleibt das Textfeld tippbar. Gesperrt werden nur Senden und Aktionen, mit dem Begründungstext aus `actionStatusView`. Der Entwurf bleibt erhalten, Stopp ist sichtbar. Prototyp P6 soll Vortippen während Erzählung, Weltabgleich und Speichern ausdrücklich vorführen. Zeremonien und Mechanik-Puls laufen nicht blockierend und lassen sich überspringen.

**Belege:**

- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d5_zug_rhythmus.html:44
- ideenregister/register.json (UI-02: status umgesetzt, entscheidung beschlossen/Nutzer/.203, besitzstand '.203 Weltabschlussstatus')
- engine/src/action_status.js:7-8 ('Weltabgleich läuft; Text bleibt als Entwurf erhalten', 'Speichern läuft; Text bleibt als Entwurf erhalten')
- engine/index.js:172-178 (actionBlocked sperrt Aktionen, nicht das Textfeld)
- recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md:201, :272, :290, :488
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:485 (UX-90 Bezug UI-02), :487 (UX-92)

## FP-08 – Rote Ist-Smokes people275 und line279

**Urteil:** bestätigt

**GPT-Aussage:** people275 47/48 (attackMarkFollowsDraft) und line279 47/49 (reachLive, lineRendered) sind offen. Sie sind weder als Produktregression belegt noch als veraltet abgenommen. Vor Nutzung als Referenz gezielt prüfen; keine allgemeine Reparaturrunde.

**Befund:**

Status: Beide sind gezielte „historische“ Modi in `isolated.mjs`/`MODES`. Seit der Repository-Konsolidierung vom 02.12.2026 läuft standardmäßig nur `campaign_current`; historische Modi laufen nur auf ausdrücklichen Wunsch. Zuletzt grün waren people275 48/48 (.279) und line279 49/49 (.280). In .281 wurden weitere Hostmodi ausdrücklich nicht ausgeführt. In BUILD_282 bis BUILD_289 und in den Abnahmen .282 bis .289 tauchen beide nicht auf; .289 lief nur `campaign_current` 77/77, `trade_hud` 47/47 und `hud_matrix` 98/98. `docs/TESTS.md` führt nur npc169 und npc172 als bekannt veraltet. people275 und line279 sind also nirgends als bekannter offener Punkt dokumentiert. GPT hat damit recht.

Was die Haken prüfen:
- `people275_attackMarkFollowsDraft` (s01_stadt): Basic Attack wählen, Ziel A markieren, dann auf der Personenkarte „Angreifen…“ für B klicken. Danach muss der Entwurfs-Chip B nennen und nicht mehr A. Hintergrund ist Review .275 H1: Der Entwurf griff damals das alte Ziel an.
- `line279_reachLive` (User22, M43, Palisade Chief und Dole): In Runde 2 schlägt der Chief Dole neben sich, ohne sich zu bewegen.
- `line279_lineRendered`: 7 Punkte, 3 Marker, Namen Alaric|Dole|Palisade Chief, Dole und Chief auf einem Punkt (ENGAGED), PC-Band zu beiden gleich.

Zusatzbefund line279 (statisch hergeleitet, nicht ausgeführt): Das Verhalten wurde zweimal absichtlich geändert. BUILD_282 vermerkt unter „Angepasste Tests (beabsichtigte Verhaltensänderung)“: „k279_reach (Chief und Goblin B verfolgen den Magier mit Sprint statt Dole zu schlagen)“. `tests/v4/k279_reach.test.js` dokumentiert den Verlauf: „.279–.281: he struck Dole beside him; .282 K9: … he sprints after him“, und erwartet heute ['sprint','closer'] mit dem Chief ENGAGED beim Magier. Mit .288 P05 starten Begleiter außerdem auf Alarics Seite (Dole bei x −1 statt +1); k279_reach pinnt Dole deshalb per `formation front`. Der ST-Smoke wurde nicht nachgezogen. Beide roten Haken sind damit mit hoher Wahrscheinlichkeit erwartete Alterung, abgenommen ist das aber nicht.

people275: Eine dokumentierte beabsichtigte Änderung habe ich nicht gefunden. Seit .279 gab es mehrere Änderungen am Composer bzw. am Zielpfad (Mechanik-Naturtest HUD-01/02/10, User29 AP1a P01/P02, AP5-Anzeige, .289 B3-Buchstabenlabels). Die Ursache ist offen. Ein echter Fehler im Pfad „Personenkarte → Entwurfsziel“ ist nicht ausgeschlossen. Das wiegt schwer, weil eindeutige Zielauswahl eine feste Regel ist.

**Folge für die Oberfläche:**

Ist-Aufnahmen der Kampflinie und des Personenkarten-Angriffs vorerst nicht als Vergleichsreferenz verwenden. Vorher line279 an die Erwartungen von .282 K9 und .288 P05 anpassen und people275 gezielt reproduzieren, um Alterung von echtem Fehler zu trennen. Prototypen für „Angreifen… auf Person → Zielmarke“ erst auf dem geprüften Pfad bauen. Eine allgemeine Reparaturrunde ist nicht nötig.

**Belege:**

- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:88-95
- engine/tools/st_live/isolated.mjs:1-9 (nur campaign_current standardmäßig), :51-52, :61-62 (MODES)
- engine/docs/TESTS.md:34-37, :58 (nur npc169/npc172 als veraltet)
- engine/docs/BUILD_289_USER30_KORREKTURPATCH.md:131-134 (nur campaign_current/trade_hud/hud_matrix)
- engine/docs/BUILD_282_KORREKTUREN.md:206 (k279_reach beabsichtigt angepasst: Sprint statt Dole schlagen)
- engine/tests/v4/k279_reach.test.js:23-28 (P05-Pin), :55-63 (Verhaltenshistorie .278/.279–.281/.282)
- engine/tools/st_live/line279_smoke.mjs:92-103 (reachLive, lineRendered)
- engine/tools/st_live/people275_smoke.mjs:112-130 (attackMarkFollowsDraft)
- recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md:215 (people275 48/48)
- recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md:36, :184 (line279 49/49)
- recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md:438 (line279 nicht ausgeführt)

## §5a – F.1-Abgleich: fehlende UI-Einträge

**Urteil:** bestätigt

**GPT-Aussage:** Alle UI-I1–I8 sind aufgegriffen. In F.1 fehlen UI-18, UI-23, UI-27 und UI-30 als eigene Zuordnung; UI-02, UI-04 und UI-06 sind nur teilweise implizit behandelt.

**Befund:**

Das Register enthält 28 Einträge: 20 UI und 8 UI-I.
- UI: 01, 02, 03, 04, 06, 07, 08, 09, 18, 19 und 21–30
- UI-05 und UI-20 sind stillgelegt (Alias zu UI-I2 bzw. ENT-17), UI-10 bis UI-17 wurden nie vergeben.

F.1 listet 13 UI- und alle 8 UI-I-Einträge, insgesamt 21. Es fehlen genau die sieben von GPT genannten:
- UI-02 (umgesetzt .203, Vortippen): nur als Bezug von UX-90. d5 widerspricht dem Eintrag (siehe FP-07).
- UI-04 (Ziel- und Fokuszeile, umgesetzt): nur als Bezug von UX-01. Die Registerbeobachtung „Anheften eines Ziels per Klick wäre zusätzlicher Komfort“ setzen v1, v2 und d3 mit „Angeheftet“ direkt um, ohne Zuordnung.
- UI-06 (Schematische Dungeonkarte, F8 .274/.277): nur über F8 und UX-47, ohne ID.
- UI-18 (E11 grafische Charaktererstellung, zurückgestellt, F10 optional): Der Bericht enthält kein Wort zur Charaktererstellung. Die Laufbahn in d2 beginnt bei „Erwacht Tag 1“.
- UI-23 (Aktionsverzeichnis, Turn-Inspector/Debug; teilweise über #audit/#log): fehlt. Relevant für Revision und Sitzungsrückkehr (UX-123, P6).
- UI-27 (gröbere Orts- und Dungeonanzeige; zurückgestellt, „kein Orts-/Dungeonumbau“, nur bei Spielbefund): fehlt. Berührt Atlas-Zoom und Aggregation (UX-40–47).
- UI-30 (HUD-Grundregeln nach D6: Nebenaktion plus getippter Angriff, Gesten bei HUD-Kapitulation, Einladung plus Angriff in einer Nachricht; zurückgestellt, ENT-441): fehlt. Dabei zeigt v3 genau ein Feld „Nebenaktion: keine ▾“ neben Freitext, und v2 hat die Präfixe Frei/Sagen/Tun. Das ist direkt UI-30-Frage (1).

**Folge für die Oberfläche:**

Eine vollständige Abgleichstabelle mit 28 Zeilen anlegen, Status jeweils „bereits enthalten / neue Studie / bewusst nicht verfolgen / außerhalb UI“. Vorschlag:
- UI-18 als neue Studie in P5 (Laufbahn ab Erstellung)
- UI-30 als Prüffrage in P1/P2, weil Nebenaktion und Freitext dort sichtbar sind
- UI-23 in P6
- UI-27 nicht verfolgen, außer als reine Anzeigeaggregation im Atlas
- UI-02, UI-04 und UI-06 als zu schützenden Besitzstand führen.

**Belege:**

- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:639-666 (F.1-Tabelle)
- ideenregister/register.json (eintraege UI-*/UI-I*; stillgelegte_ids UI-05, UI-20)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:379 (UX-01 Bezug UI-04), :438 (UX-47 Dungeonkarte), :485 (UX-90 Bezug UI-02)
- recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md:41, :78, :614-616 (E11/F10)
- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/v3_buehne_kampf.html:133 (Nebenaktion-Feld)
- ideenregister/REGISTER.md (UI-30 siehe ENT-433, ENT-441)

## §5b – F.1-Abgleich: verkürzt oder falsch beschriebene Einträge (UI-21, UI-22, UI-25, UI-26 und weitere)

**Urteil:** bestätigt

**GPT-Aussage:** UI-21 ist mehr als ein Abbruchknopf (Revision, Rücksprung, alternative Erzählung). Bei UI-26 auch Gefahrenzeile und Begleiterrang prüfen. UI-22 nicht auf Schriftgröße reduzieren. UI-25 ist echte mehrdeutige Zielauswahl, nicht nur Autocomplete.

**Befund:**

Alle vier GPT-Punkte stimmen:
- UI-21 heißt im Register „Welt-Swipe-Semantik: ‚letzte Antwort ersetzen‘ vs. ‚anders erzählen‘, sichtbarer Rücksprung“. Laut Analyse .200 §7 bedeutet „anders erzählen“: gleiche Ereignisse, andere Prosa. „Letzte Antwort ersetzen“ heißt: neue Weltfolgen ersetzen die Ereignisse der Antwort. Eine korrigierte Spieleraktion braucht einen sichtbaren Rücksprung. F.1 ordnet nur UX-93 „Abbrechen sichtbar“ zu.
- UI-26 trägt den Titel „E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang“. Offen sind laut Register: Hinweis „F-Gegner nur halbe XP“, Rangaufstiegshinweis und Begleiterrang. F.1 kürzt auf „E-HUD, Rangaufstiegshinweis“ mit UX-05/UX-60. Zu Gefahrenzeile, Begleiterrang und halber XP gibt es im Bericht keine Idee.
- UI-22 umfasst die R3/R4-Befunde, „Zwischenfortschritt in Zugkarte“, „Mengenwahl bei Stapeln“, Touch/Screenreader/Zoom und die Fable-Beobachtungen U2–U6/W10/W13. F.1 reduziert das auf „Zugänglichkeit“ mit UX-101 (Schrift, Kontrast, Bewegung). Besonders die „Mengenwahl bei Stapeln“ ist für die feste Regel zur Mengenauswahl und für UX-70/FP-06 zentral. Touch ist dagegen nach der privaten Zielsetzung „bewusst nicht verfolgen“.
- UI-25 („Zielknöpfe bei mehrdeutigem Ziel“): Laut Register soll eine Rückfrage direkt mit Zielknöpfen beantwortet werden können, auch vor Kampfbeginn; Leitplanke ist „kein automatischer Angriff auf den ‚nächsten‘ Gegner“. F.1 ordnet UX-23 (Kontextmenü) und UX-26 (@-Vervollständigung für Orte und Personen im Freitext) zu. Keines davon beantwortet eine Rückfrage. Die Engine erzeugt solche Rückfragen aber tatsächlich, etwa in `projectedStep`: „Choose which side or opponent to move towards or away from.“

Weitere Ungenauigkeiten in F.1:
(a) UI-09 → UX-27 wird als „✓ jetzt, S“ geführt. Das übergeht die Registerbedingung „nur bei wieder belegter Reparaturlast; seit .200 nicht weiterverfolgt, durch Claim+State .252 entschärft“. Das birgt das Risiko einer künstlichen Wiederbelebung.
(b) UI-29 (verständliche Meldung bei Bindungsfehlern zwischen HUD und Worten, ENT-433/D6) → UX-10 (Handlungsmarke) passt thematisch nur schwach. UX-10 ändert die Anzeige der HUD-Handlung, nicht die Fehlermeldung.
(c) UI-28 → UX-16 „direkt umsetzbar“: Das Register verlangt zuerst die vorhandene ST-Theme-Einstellung, kein Engine-CSS.
(d) Die Spalte „Status heute“ mischt das Registerfeld `status` (umgesetzt/teilweise) mit `entscheidung.stand` (vorgeschlagen/zurückgestellt/zur Entscheidung/gewünscht).

GPTs Feststellung, dass alle acht UI-I-Einträge zugeordnet sind, stimmt.

**Folge für die Oberfläche:**

UI-21 als eigene Revisionsstudie in P6 behandeln: „anders erzählen“, „letzte Antwort ersetzen“ und „sichtbarer Rücksprung“ getrennt, ohne neue Buchung. UI-25 als Zielknopf-Antwort auf echte Rückfragen der Engine oder des Planers, nie als Auto-Ziel. Die UI-26-Gefahrenzeile kommt aus den Gefahrendaten der Engine. Den Begleiterrang nur anzeigen, wenn er belegt ist. Aus UI-22 die Mengenwahl bei Stapeln in P4 übernehmen und Touch ausdrücklich nicht verfolgen. UI-09 nur bei belegter Reparaturlast wieder aufnehmen.

**Belege:**

- recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md:649-657 (F.1 UI-09, UI-21, UI-22, UI-24, UI-25, UI-26, UI-28, UI-29), :397, :408, :411, :412, :488, :495
- ideenregister/register.json (UI-21 titel; UI-22 rest/beobachtung; UI-25 rest/leitplanke; UI-26 titel/rest; UI-09 rest/bedingung; UI-28 bedingung; UI-29)
- recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md:310-311, :331, :369
- recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md:94, :96 (IK-A02, IK-A04)
- engine/src/party_line.js:51 (Rückfrage Seite/Gegner)
- 02_DESIGN_KANON.md:26-28 (Gemischte Rangwelt, Proven-Jagden)

## Zusatzbefunde

- Herkunft der Mockup-Daten: Alderwatch-Markt, Ossen, Spellweaver's Insight/Mage Warden, Ossuary Lord, Rimed Aegis Ward und E-Rank Bear Claw stammen aus den UI-Szenario-Fixtures engine/tests/ui/fixtures/scenarios.json.gz (archivierte Modellserien), nicht aus User30. Diese Fixtures enthalten echte Zustände mit Power Rank E und Partymitgliedern. Für die E-, Klassen- und Party-Episoden der Prototypen sind sie die naheliegende, klar zu markierende Quelle.
- Vision C ist für Partykämpfe schon heute durch Daten gedeckt. Das Bodenbild in v3 mit 7 Zellen entspricht genau der bestehenden Linie lo −3…hi 3 mit Alaric bei x=−1, und die Linie zeigt bereits Geisterringe (line279 prüft ghosts ≥ 1). P03 wäre nur für Solokämpfe nötig.
- Die Rangsiegel in d4 widersprechen der Engine-Zuordnung (content/rules.json guild.rank_power: Novice=F, Proven=E, Veteran=D). Ein künftiges Gildenbrett muss die Siegel aus `rank_power` bzw. dem Quest-Rang ableiten, nicht frei vergeben.
- Verbindung zu FP-02: v4 schreibt „Reisedauer aus Engine-Regel, nicht geschätzt“ und zeigt im selben Fenster ≈-Werte und eine Ankunft „≈ 14:00“, die rechnerisch nicht aufgeht (13:10 + ≈ 1 h).
- Die Doku stuft people275 und line279 nirgends als veraltet oder offen ein. Seit 02.12.2026 laufen historische Modi nur auf ausdrücklichen Wunsch, deshalb ist die Alterung unbemerkt geblieben. Die Ursache für line279 habe ich nur statisch hergeleitet; aus Rücksicht auf den Nur-Lesen-Auftrag habe ich nichts ausgeführt.
- UI-30 betrifft die Visionen direkt: Das Feld „Nebenaktion: keine ▾“ neben dem Freitext in v3 berührt die zurückgestellte D6-Frage „HUD-Nebenaktion plus getippter Angriff“ (ENT-441, ENT-433). Ein Prototyp darf diese Kombination nicht stillschweigend als gelöst darstellen.
- Die Lücken in der Nummerierung sind belegt: UI-05 (→ UI-I2) und UI-20 (→ ENT-17) sind stillgelegt, UI-10 bis UI-17 wurden nie vergeben. „UI-01 bis UI-30“ im Bericht (Z.72) bezeichnet also 20 tatsächliche UI-Einträge.

