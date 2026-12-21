# U42 · persönlicher Usertest A0 .336 – erster Freiweltversuch

21.12.2026 · [Originale und Prüfsummen](originale/MANIFEST.json) · [Nutzerfeedback](originale/USERFEEDBACK.txt) · [Isolierte Gruppenprobe](GRUPPENPROBE.json) · [Vorgänger U41](../user-20261221-121844-335/REVIEW.md).

**Persönlicher Spielgefühlbefund negativ.** Erneut Aufteilung einer gleichzeitig anwesenden Monstergruppe in zwei Encounters. Nicht als neue allgemeine Forschung oder Balancefrage behandeln. Gezielte Korrektur der gemeinsamen Gruppen-/Reaktionslogik empfohlen; daneben Entscheidung zur Sichtbarkeit vorbereiteter Abenteuer im Atlas. Keine Produktimplementierung durch GPT.

## Referenzen und Beleggrenzen

Remote A0 `experiment/211-openrouter-helper-single-runner` steht unverändert auf [f5e9b49c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f5e9b49c9cafe0452dfb551ab50be90a640cc7e2), main vor Archivierung `d76b0a04`. Alle 14 Exportblöcke melden `4.3.0-c.6.6.336`. 21 Nachrichten M0–M20 ohne Kopf, zehn Spielereingaben, 14 Records/Exportblöcke, 175 Events, alle Blöcke nach Index und Inhalt identisch mit dem JSONL. Seed 3814801135. Keine Logdatei oder Screenshots vorhanden; keine Rekonstruktion des Providerstatus außerhalb der in den Records vorhandenen Telemetrie. Vollständiges U42-Replay nicht ausgeführt.

## U42-01 – Wiederkehrender Gruppenreaktionsfehler (höchste Priorität)

**Originalbeweis:** M10 (The Long Musters) schildert einen Grain Imp, der einen Wegzoll verlangt, und weitere seiner Art, die ihn aus den Halmen beobachten. Extractor meldet in zwei Zeilen einen einzelnen `grain_imp` und zwei `grain_imps_others`, beide ausdrücklich `threat:false`. Alle drei werden lebend, am selben Ort und aware gebucht. M11 kommt per gebundener HUD-Auswahl (route v3, kein Planner und keine Narration). Initiative und Begegnung `enc.t6` enthalten ausschließlich pc und Imp A. B und C stehen weiterhin auf der Kampfline in MEDIUM, sind aber keine Combatants. Das HUD kündigte nur A an. M13 tötet A (65 XP), beendet die Begegnung; M15 eröffnet `enc.t8` mit B und C; erst jetzt sprinten und kämpfen sie, M17 beide besiegt (+130 XP). Damit ist die vom Nutzer beanstandete künstliche Teilung objektiv belegt. Arcane Wave gegen A in SHORT muss B und C in MEDIUM nicht treffen – der Fehler ist ihre fehlende Reaktion, nicht die AoE-Geometrie.

**Zwei unabhängige Ursachen im aktuellen Produktcode:**

1. `src/v4/world.js::newEntity` setzt `group` nur bei count > 1 oder eindeutigem Anschluss an eine vorhandene Gruppe. A hat keine group, B/C teilen grain_imps_others. Das vorhandene `foesTogether` konsolidiert nur bedrohliche NPC-Gruppen, nicht diese Kreaturen. `extract.js` übergibt ref, count, more und threat, aber keinen allgemeinen expliziten Anschluss an die Gruppe des separat berichteten A.
2. `src/v4/group_combat.js::groupJoiners` ignoriert Gruppenmitglieder mit threat:false, bis auf spezifische Ausnahmen (Slime-Kolonie; im selben Dungeon-Slot exponierte Gegner). Die allgemeine Nahfeindregel nutzt `scene_handles.js::tacticalHere({friendly:false})`, welche solche Kreaturen ebenfalls ausschließt. Die vor dem Angriff korrekte Beobachtung „greift noch nicht an“ wirkt dadurch nach Angriff auf ein Mitglied wie eine fortbestehende Nichtreaktionsentscheidung. `engine.js::combatTurn` und `action_input.js::previewEncounter` benutzen denselben Resolver, somit stimmt die falsche Vorschau mit der falschen Ausführung überein. B/C beim zweiten Angriff sind jedenfalls beide im selben AoE-Zielband; daraus folgt gerade nicht, dass die Gruppenreaktion funktioniert.

**Isolierte eigene Gegenprobe** (Original M10-relevante Entity-/Scene-Daten, tatsächliche Funktionskörper groupJoiners/tacticalHere aus f5e9b49c, keine NPC-Zweige; kein vollständiger Fold): Original A → keine Joiner; nur A.group auf B/C setzen → weiterhin keine; bei unveränderten Gruppen B/C threat:true → beide joinen; gemeinsame Gruppe und gefüllter gemeinsamer Dungeon-Slot → beide joinen; unrelated passive Tiere bleiben weiterhin außen. Ergebnis [GRUPPENPROBE.json](GRUPPENPROBE.json). Es reicht daher weder, den Extractor zu einer gemeinsamen Zeile zu bewegen, noch nur die fehlende ID zu reparieren. Keine pauschale threat:true-Umschreibung, weil sie vor Provokation PULSE-/Hostility- und Friedlichkeitsregeln verfälschen würde.

**Warum die früheren Korrekturen nicht reichten:** U38-03 (.321) erweiterte die Reaktion um nahe bereits als feindlich erfasste Gegner, U40-01 (.334) schloss die Sonderlücke von passiv gemeldeten, exponierten Engine-Slotgegnern im Dungeon. U42 ist freie, vom Narrator etablierte, nicht slotgebundene Kreaturengruppe mit separat beschriebenem Sprecher. Die gemeinsame Ursache ist nicht neuer Providerfehler, sondern die Vermischung von sozialem Gruppenverband, anfänglicher Bedrohungsmeldung und Reaktion auf die Spielerprovokation. Die alten Spezialfälle lösen sie nicht.

**Empfohlene Korrektur:** Kein weiterer Monster-/Orts- oder Dungeon-Sonderfall. Gemeinsamen Gruppenverband und situationsabhängige Verteidigungs-/Fluchtreaktion getrennt von threat (aktuelle Bedrohung) modellieren; eindeutigen erzählten Zusammenhang zwischen Anführer und Begleitern auch bei getrennten Reports erfassen, ohne gleiche Spezies pauschal zusammenzufassen. Bei Angriff auf ein Mitglied reagieren verfügbare, wahrnehmende Verbandsmitglieder plausibel im selben Kampf (verteidigen, ausweichen, fliehen, aufgeben nach den vorhandenen Regeln); keine stillen Zuschauer bzw. gesonderten Kill-Encounters einer aktiven Gegnergruppe. Neutrale unabhängige Herden/NPCs, tatsächlich getrennte Gruppen, volle Deckung, echte Ambush-Eröffnung und Stand-down erhalten. Die Engine entscheidet anhand des gebuchten Zustands; keine Modellanfrage pro Angriff. HUD-Vorschau, Legalitätstrial, Kampföffnung, autonome Eröffnung, aktive Beitritte, Loot/XP, PULSE und Dungeon-Slots müssen sich dieselbe Entscheidung teilen.

## U42-02 – Hunt & Scout verrät vorbereitete Abenteuer (Design, Nutzerpräferenz)

Sorge des Nutzers ist berechtigt, aber nicht pauschal für alle Dungeons/Bosse. `src/v4/wild_search.js::options` listet Populationsjagd und Gruppenspuren, zusätzlich unmittelbar:
- camp: Scout the watchfires mitsamt Signatur und Schwierigkeitsfenster. `range_sites.js` enthält feste regionale Lager, Anführer und Zeichen; die konkrete Siedlung/Besetzung entsteht erst bei Entdeckung.
- ruin: Trace the old masonry mitsamt Zeichen. `ranges.js::ruinAt` berechnet vorbereitete mögliche Eingänge, schließt u.a. Regionen mit einem vorhandenen Atlas-Kind vom Typ D aus. `expedition` ruft direkt discoverDungeon auf, kein Beleg, dass jeder fest benannte Dungeon/Boss über diese Option preisgegeben wird.
- voices: Follow the clash of weapons, wenn eine Skirmish-Site verfügbar ist.
`ui/stage/world/panel.js` rendert alle Optionen für die aktuelle Region unter Hunt & scout. Zusätzlich `ui/stage/wild.js::rangeRumour` erzeugt anhand rangePreview sogar in kartierten, noch nicht besuchten Gebieten generische Hinweise auf Lagerrauch, altes Mauerwerk und andere Jäger (keine Namen/Koordinaten der verborgenen Orte).

**Empfehlung entsprechend Nutzerfeedback:** Hunt & Scout in erster Linie als komfortables Jagdmenü behalten: gewöhnliche jagdbare Arten, Populationsfenster, Gruppensuche und bereits etablierte Fährten. Verborgene Ruinen, Bosse, Lager, Ereignisse und andere Abenteurer nicht durch vorberechnete CTA oder ungefundene Hinweise vorab anzeigen; vorhandene Inhalte und Generierung behalten. Allgemeine Erkundung, gezielte freie Suche, PULSE, Gerüchte, schon entdeckte Spuren führen zu ihnen; erst ein tatsächlich etablierter Hinweis macht einen konkreten Weg auswählbar. Bekannte Atlas-Orte und offen publizierte Kartengeographie nicht grundsätzlich verschleiern. Das ist keine neue Jagdarchitektur. Der Run hat die fraglichen Sonder-CTAs nicht betätigt; Befund über Code, nicht tatsächliche Entdeckung eines Lagers. Explizite Nutzerentscheidung über Umfang der Kartengerüchte nicht erraten; die gewünschte Grenze im nächsten Auftrag bestätigen.

### Nutzerentscheidung U42-02 · 22.12.2026

**Hunt & Scout ausschließlich auf die lokalen jagdbaren Populationen beschränken.** Diese Entscheidung ersetzt insbesondere die oben zunächst empfohlene separate Gruppensuche.

- Pro jagdbarer Monstersorte/Tierart genau die normale Jagdoption anbieten. Keine Auswahl „einzeln“, „Gruppe“ oder „Elite“, kein festes vorab wählbares Gegnerpaket und keine spezifischen Lager-, Ruinen-, Boss- oder Ereignisangebote.
- Bei tatsächlicher Jagd bestimmt die Engine aus der lokalen Population und den Gebietsregeln zufällig, wie viele Individuen und welche Level begegnen (einschließlich eines möglichen Einzeltiers). Nicht nach dem Spielerlevel bzw. einer gewünschten Gruppenstärke skalieren. Die allgemeine Gefahreninformation des Gebiets bleibt erhalten; die konkrete Zusammensetzung ist eine Überraschung.
- Alles Übrige – Lager, Ruinen, Bosse, Abenteurer und besondere Begebenheiten – durch freie Erkundung, PULSE oder gefundene Spuren/Hinweise erschließen, nicht durch ungesehene vorberechnete Suchoptionen. Bereits entdeckte, tatsächlich bekannte Ziele und Spuren können über die normale Reise-/Spurenmechanik verfolgt werden. Keine Löschung des vorbereiteten Weltinhalts.
- Technische Anschlussanforderung (GPT-Präzisierung): bestehende persistente Population, RNG und gebuchte Begegnungen weiterverwenden; weder Menüöffnung noch Reload/Swipe darf durch erneutes Würfeln eine bereits gefundene Gruppe ersetzen. Keine neue Jagdarchitektur oder feste Gruppe für diesen Fall.

Die genaue Präsentation allgemeiner Gebietsrisiken bleibt unberührt. Keine Produktimplementierung durch diese Dokumentation.

## Weitere Befunde (geordnet nach Relevanz)

- **U42-03 · Bewegungszeit bei freier Erkundung:** M9 verlangt bewusst weiteres Gehen tief in die Long Musters. Planner klassifiziert go.to.scene/relation continue, commands.js autorisiert „within the place“ ohne Wegzeit. M10 berichtet 20 Minuten; X meldet time/during travel, world.js weist mit time_authority ab und bucht nur 1 Minute für das Gespräch. Das ist die frühere Regel für kurze Schritte an einem Ort, jetzt auch auf ausgedehnte Wildnisbewegung angewandt. Gezielt prüfen: echte lokale Erkundungsdauer/Zeitrahmen von kostenfreien taktischen Mikroschritten trennen, ohne neue Micro-Ortszwänge oder Doppelbuchung. Keine genaue 20-Minuten-Sonderregel.
- M5/M6 Landmarkensuche erreicht Brücke/Tannerei innerhalb Ashbridge und bucht 15+15 min lokale Wege sowie 20 min Suche. Kein Überspringen in fremde Region; das kann der freigegebenen lokalen Ortsgestaltung entsprechen. Kein Pflichtfehler aus generischer Suchanweisung ableitbar. M7/M8 direkter Weltweg The Long Musters 145 min korrekt, PULSE trace öffnet mit Lagerzeichen (ein einzelner Stiefel), danach gültige Ankunft. M9/M10 geschlossene PULSE-Gefahr erlaubt die nicht angreifende Begegnung. Keine Belege für unzulässigen Angriff aus PULSE.
- M10 thread.change abgewiesen, anschließendes thread.set aktualisiert denselben offenen Leiterhinweis dennoch. Aufruf schafft keine belegte blockierte Aufgabe; nicht allein anhand der Ablehnungszahl überkorrigieren.
- Die Kreaturen sprechen („Pay. Walk.“), bleiben als Creature mechanisch cautious und sapient:false. Eine mögliche Verhandlungsauthentizitätsfrage, nicht in diesem Lauf geprüft. Keine neue NPC-/Monster-Konvertierung auf diese Stichprobe stützen.

## Leistungswerte und positives Spiel

Start Ashbridge, Mage/Waybinder (Arcane Wave/Flame Lance), 50 Gold. Keine Gilde, erreicht The Long Musters, lokale freie Bewegung und Begegnung ohne Quest. Am Ende Level 2/F, 95/200 XP, 57 Gold, 195 XP kumulativ, INT 11 nach Zuweisung. Zwei als Siege beendete Encounters, tatsächlich drei getötete Imps derselben geschilderten Gruppe. Keine Providerfehler in den drei erhaltenen Extraktionen, alle applied. Kein neuer Nachweis der .336-Wiederherstellung (kein Timeout).

| Nachricht | Narrator | Extractor | Engine-Kontextschätzung |
|---|---:|---:|---:|
| M6 | 29,808 s | 17,099 s | 1264 |
| M8 | 13,477 s | 12,531 s | 1577 |
| M10 | 16,927 s | 27,604 s | 1352 |

Drei Narrationen, eine Planneranfrage in M9 (6,064 s), vier lokal ausgeführte Kampfzüge ohne Modelle. Enginezeit der erfassten Spielinputs 2–30 ms (nach Charaktererstellung 7–30 ms). Erzähl-Median 16,927 s, X-Median 17,099 s; geringe Stichprobe, kein ST-Konsolenlog/TTFT, keine belastbare Provider-Leistungsänderung. Keine kostenpflichtigen zusätzlichen Tests.

## Nächster Schritt

.336 bleibt technisch integrierter Referenzstand, persönliche Spielgefühlabnahme **nicht bestanden** (U42-01 erneut). Keine generelle Architektur- oder Forschungsrunde. Empfohlener gezielter Folgepatch nach Nutzerauftrag: 1) universelle Gruppenreaktion und korrekte Gruppenerfassung zusammen, 2) Jagd-/Entdeckungsgrenze gemäß Nutzerentscheidung, 3) lokale Erkundungszeit gezielt korrigieren. Original M10→M11 als zwingende Regression im echten Handler mitsamt HUD; zusätzlich dieselbe Gruppe aus Singular+Plural sowie aus einer Gruppenzeile, unterschiedliche Gruppen derselben Art, unabhängige passive Tiere/NPCs, legitime Flucht und echte Tarnung, bisherige U38/U40-Schutzfälle. Ein kurzer Bühnen-Smoke mit echter Auswahl und Versand, keine langen bezahlten Naturtests. Jagdmenü ohne unentdeckte Abenteuer-CTAs; Entdeckung und Jagd weiterhin spielbar; Save- und Swipe-Sicherheit. Erst danach weitere persönliche freie Welterkundung. Kein Produktcode, keine Nutzerfreigabe durch diesen Review.
