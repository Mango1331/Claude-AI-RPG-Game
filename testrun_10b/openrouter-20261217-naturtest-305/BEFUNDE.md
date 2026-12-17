# Befunde Naturtest .305 (17.12.2026)

**Notation:** Fundstelle `aufnahme:Schritt` (Schritt ab 1). Die Belege stehen in `kampagnen/*/<aufnahme>.gz` (Ereignisse in `patch.tail[*].extra.avereth.events`) und kompakt in `auswertung/<aufnahme>.inputs.json` bzw. `.trade.json`.

**Kategorien** nach Auftrag: Produktfehler · Modellfehler · Erzählerische Schwäche · Spielerentscheidung · Runnerfehler · Providerfehler.

**Priorität:** hoch = verfälscht Spielstand, Geld oder Progression oder blockiert das Spiel · mittel = merkliche Fehlbedienung mit Umweg · niedrig = Kosmetik oder Einzelfall.

## Produktfehler

| # | Prio | Befund | Original-Belege |
|---|---|---|---|
| P1 | hoch | **Belohnungsausreißer „Spill House“ (Glassmere).**<br>Ein Novice-Auftrag zahlt 475 Gold und 1.800 XP, damit steigt die Figur in einem Zug von Stufe 1 auf Stufe 6.<br>Zum Vergleich: Die übrigen Novice-Aushänge liegen bei 30–180 Gold und 58–150 XP (Fangauftrag 155 Gold/600 XP). Der Fehler trat in 2 von 2 Glassmere-Seeds mit diesem Ort auf. | `bero-c2:12` Brett „Before the next convoy · Spill House / Novice · 475 Gold“.<br>`bero-c2:28` eine HUD-Aktion „Beseitigen · the false signal“.<br>`bero-c2:32` `xp.changed +1800`, 5× `level.up`, `coin.changed +475`.<br>`tavi-e:62` „A guide for the farrier · Spill House“ ebenso. |
| P2 | hoch | **Sackgasse im Kampf-HUD beim Nahkampfeinstieg.**<br>Lage: Die Gegner stehen vor Kampfbeginn als „Ahnungslos/Unbekannt · Außenstehend“ auf MEDIUM.<br>Der Entwurf meldet „no movement was declared with it (step closer first)“. Das Panel bietet aber keinen Bewegungsbereich, und „Kampfplätze“ hat keine sichtbare Wirkung. Freitext wird abgewiesen, solange der Entwurf gesetzt ist. Der einzige Ausweg ist „Entfernen“ und danach Text; der Hinweis darauf steht nur im Fehlertext.<br>Betroffen: zwei Kampagnenabbrüche (Stillstandsregel) und ein langer Umweg. Im laufenden Kampf gibt es dagegen „Nebenaktion · Näher gehen“ (`tavi-c:24`). | `tavi-b:98–113` (Schurke, 4 Glass Beetles).<br>`bero-c2:80–102` (Krieger, 3 Slate Crows, „Kampfplätze“ ×12).<br>`B1-handel:25–34` (3× Text `unsent` mit leerem Toast).<br>Technischer Vorlauf `vorlauf2/tavi-a` (F3). |
| P3 | hoch | **Handel mit Doppelbuchung, falscher Zuordnung und Buchung gegen die Erzählung (tavi-a).**<br>S22: `pay 2` für „stew and the truth“, bezahlt in S25; der Engine-Preis war 3. S30: Die nachgelegte dritte Münze wird als neuer Vollkauf `trade offer.t12.2` über 3 Gold gebucht. Ergebnis: 5 Gold für ein 3-Gold-Angebot, während der Erzähler von drei Münzen spricht.<br>S117: „cheap broth“ wird auf dieselbe Zeile „stew with the truth …“ gemappt.<br>S121: erneuter Kauf derselben Zeile **ohne Zahlungskarte** (`transaction.completed` ohne `decision`), 20 → 17 Gold. Im selben Zug schiebt der Wirt die Münzen zurück („Keep them. Nothing to sell you just now.“).<br>Die Goldkette selbst ist in allen 19 Aufnahmen rechnerisch lückenlos (`auswertung/*.trade.json`). | `tavi-a:22, 25, 30, 33, 117, 119, 121` |
| P4 | mittel–hoch | **Handlungen in der dritten Person werden als Nebenfigur verworfen.**<br>Der Planner-Guard `npc_actor`/`npc_speech` streicht „He walks …“ oder „She counts out the coins …“, auch wenn der Satz davor die Spielfigur „Alaric“ nennt.<br>Umfang: 34 von 209 Freitexten (16 %) mit verworfenen Befehlen, davon 18 vollständig.<br>Folgen:<br>– nicht gebuchte Reisen, worauf der Erzähler trotzdem bewegt und es zu `overreach.noted` kommt;<br>– Zahlungen und Abgaben, die nur erzählt werden;<br>– ein `attempt` mit Kraftprobe entfällt ohne Würfel. | `bero-a:26` (go verworfen → „reply took Alaric to the weir pond“).<br>`ivo-b:107` („Alaric crouches … He eases down the bank“ → go+activity verworfen).<br>`tavi-a:66`, `bero-b:283` (pay verworfen).<br>`bero-b:126` (quest.turn_in verworfen).<br>Liste: `auswertung/intent.json` (`cls` = dropped_all/dropped_part). |
| P5 | hoch (Prüfbarkeit, Saves) | **F2: Revisionsstempel enthält Zeitfelder lokaler Kampfrunden.**<br>`revisionRecord` (src/action_input.js) entfernt `ms`, `end_ms`, `comment.ms` und `comment.call` aus `combat_local` nicht. Die `base_revision` hängt damit von der Zeit ab.<br>Folgen:<br>– Wiederaufnahme nach einer lokalen Kampfrunde scheitert;<br>– Engine-Offline-Replay weicht an der ersten lokalen Runde ab.<br>Normales Speichern und Neuladen ist nicht betroffen: 7/7 regulär beendete Läufe bestanden den Abschluss-Reload. | `technische_vorlaeufe/wiederaufnahmen/ivo-a2` (S26), `bero-a2` (S37), `tavi-d2` (S43).<br>Engine: B1 S49, B4 S58, B5b S29, ivo-d2 S21.<br>Kampffreie B6: vollständig identisch. |
| P6 | mittel | **Geldgabe einer Nebenfigur wird nicht gebucht.**<br>Ein Junge übergibt die versprochenen 12 Gold, der Spieler nimmt sie und gibt 2 zurück.<br>Gebucht wird: `take {new:"the rag-wrapped twelve gold"}` als authorized („the story decides“); `pay` zurück wird als `not_paying` verworfen. Der Extraktor meldet keine Münzbewegung, das Gold bleibt bei 240 statt erzählter +10. | `B6-fortsetzen:94` |
| P7 | mittel | **Erzählter Preis weicht vom Engine-Preis ab.**<br>Die Engine setzt korrekt ihren Preis durch („es gilt der Engine-Preis“), der Erzähler nennt aber andere Beträge: Heiltrank „8 gold“ gegen 24 Gold gebucht, Verkauf des Gels „10“ (`reported_gold 10`) gegen 4 Gold Gebot, Eintopf „two coins“ gegen 3. | `B1-handel:69` (`said` in `offer.created`), `B1-handel:64`, `tavi-a:22` |
| P8 | mittel | **Klick bleibt im Kampf- bzw. Inventarkontext hängen.**<br>Das Element ist sichtbar und stabil, der Klick kommt aber auch nach 30 s nicht durch. Vermutlich überdeckt ein Overlay die Schaltfläche (offene „Zugbilanz · Sieg“ bzw. „Details & Aktionen“); nicht verifiziert.<br>Runner- oder Produktanteil unklar. | `ivo-b:188` (nach Hinterhalt-Kill, Zielwahl).<br>`B5-dungeon:34` (Inventar im Kampf).<br>4-s-Frist: `ivo-a:48`, `bero-a:167`, `tavi-a:322`. |
| P9 | niedrig | **Ein `attempt` geht bei der Planner-Reparatur ohne Vermerk verloren.**<br>Der Planner entwarf zweimal `attempt` (STR, Platte anheben); `cmd.interpreted` meldet `commands:[]` und `dropped:[]`. Der Erzähler erzählt den Erfolg ohne Probe. | `B3-reise:57` |
| P10 | niedrig | **Erneute Gruppeneinladung eines Mitglieds** liefert „PARTY — No available party action“ statt eines Hinweises „bereits in der Gruppe“. | `B4-gefaehrten:65` |
| P11 | Beobachtung | **Renderer-Speicher wächst in langen Sitzungen auf über 2 GB.**<br>Der Kernel-OOM beendete zwei Browser (2,35 GB bzw. 2,19 GB anon-rss) nach etwa 170–290 Schritten. Ob die Stage oder das Chat-DOM leckt, ist nicht geprüft. | `bero-b:288`, `ivo-c:171` (15:40:07); `messung/logs/*.log` „Target crashed“ |

## Modell- und Providerverhalten

| # | Kategorie | Befund | Belege |
|---|---|---|---|
| M1 | Provider-/Modellverhalten | **Reasoning-Volumen bei `reasoning_effort:"low"` stark erhöht.**<br>Requests, Tokenlimits, Route, Endpoint und Modellversion sind identisch zum 16.12. Die Reasoning-Mediane: Extractor 2.306 (16.12.: 148), Narrator 647 (60), Planner 263 (26).<br>Der Extractor endet in 110 von 417 Aufrufen (26 %) an der 4.000-Token-Grenze, oft mit leerem Inhalt. Das führte zu 24 Zügen mit `extract.failed`; das Spiel blieb jeweils bedienbar, mit dem Hinweis „Weltübernahme unvollständig“.<br>Bewertung: keine abweichende Einstellung. Wahrscheinlich Verhalten von Wafer/GLM; ohne kontrollierten Neuversand nicht bewiesen, der bezahlte A/B-Versand wurde nicht ausgeführt. | [diag/REQUESTVERGLEICH.md](diag/REQUESTVERGLEICH.md), `messung/generationen.json.gz` |
| M2 | Modellfehler | **Planner scheitert 4×** („NOT EXECUTED — planner failed“): nichts gebucht, saubere Meldung. | `B2-quest:51`, je 1× in Magier-, Krieger- und Schurken-Kampagnen (`auswertung/intent.json`, `planner_failed`) |
| M3 | Modellfehler | **Extraktor-Zeilen abgelehnt:** 208 `delta.rejected`. Die häufigsten Gründe sind namenlose Szenenfiguren (`ambient`), abgeschnittene Zeilen, ungültige `thread.change` und die Gildenkanon-Sperre. Die Guards greifen erwartungsgemäß. | `auswertung/world.json` |
| M4 | Provider | **Verfügbarkeit ohne Befund:** 1× `finish=error` (0 USD, wiederholt), keine Fallbacks, 0 HTTP-Fehler im Spiel. | `messung/account.jsonl` |

## Erzählerische Schwächen

- **Begleiterin ohne Namen:** Sie bleibt durchgehend „Adventurer“, auch in der Initiative (`B4-gefaehrten:56–70`).
- **Pronomenwechsel:** Bei weiblichen Tester-Personas schreibt der Erzähler über „Alaric“ mit „she“ (`B5-dungeon:30`, `tavi-c:28`). Das folgt aus Persona-Texten in der dritten Person, wirkt aber uneinheitlich.
- **Insgesamt hohe erzählerische Qualität.** Kampfkommentare (Stimme B) sind kurz und decken sich mit der Mechanik. Der Tod in `tavi-c:28` ist mechanisch und erzählerisch stimmig.

## Spielerentscheidungen (kein Produktfehler)

- **Tod der Schurkin auf Stufe 1:** Sie nahm sofort die Katakomben L1 an (180 Gold), traf auf 2 Risen Bones, und die Flucht scheiterte (d100 54 > 35). `tavi-c:28`, `pcDead`.
- **Vertreibungsauftrag gescheitert:** „Keep them off the drying racks“ scheitert als `impossible` („a member of the group died“), weil der Schädling getötet wurde. Der Aushang sagt „DRIVE OFF (no kills)“. Fundstellen: `bero-b:29`, `tavi-a:203`. UX-Hinweis: Das Kampf-HUD warnt nicht.
- **B5b verfehlt sein Ziel (Dungeon):** Die Hälfte der 20 Eingaben ging an einen sechsrundigen Schleimkampf.

## Runner- und Umgebungsfehler (dokumentiert, kein Produkturteil)

| Ereignis | Folge | Behandlung |
|---|---|---|
| Klickfrist 4 s bei frühen Kampagnen (ohne Hook) | ivo-a, bero-a, tavi-a beendet | `timeout.mjs` (30 s) für neue Läufe |
| Testspieler wählt 3× einen ungültigen `choose`-Wert (Rastdauer) | tavi-d beendet | neue Kampagne |
| Stillstandsregel (3 Kreisläufe in 24 Schritten) | tavi-b, bero-c2 beendet (Ursache P2) | neue Kampagne bzw. Klassenziel erreicht |
| Todesbildschirm wird nicht als Ende erkannt („stage not visible“) | tavi-c ohne `end`-Zeile | Aufnahme bis zum Tod vollständig |
| Portkollision beim Doppelstart | tavi-c Erststart vor dem ersten Aufruf gescheitert (0 USD) | Neustart |
| OOM bei vier parallelen langen Sitzungen | bero-b, ivo-c beendet | Auffüllkampagnen |
| Quotenstopp per SIGTERM überspringt die Abschluss-Reload-Prüfung | tavi-e ohne `end` (bero-c, ivo-d bewusst vor Kampf angehalten und fortgesetzt) | ab 15:43 Quote über `maxInputs` (bero-c2, ivo-d2) |
| Persona-Name ≠ Figurenname | Extraktor lehnt „Ivo is not a name of Alaric's“ ab (4×), korrekt | Setup wie am 16.12. |
