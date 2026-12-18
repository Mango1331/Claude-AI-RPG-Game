# U36 – Persönlicher Usertest .311: GPT-Review und Feinschliff-Sammlung

**18.12.2026 · Glassmere, Warrior Alaric Red · bis M60 · A0 .311.** [Quellenmanifest](MANIFEST.md) · [Feedback 1](feedback/01.txt) · [Feedback 2](feedback/02.txt) · [Feedback 3](feedback/03.txt).

**Nutzerentscheidung nach dem Review:** Befunde und Spielgefühl zunächst aus weiteren natürlichen Usertests sammeln. Erst anschließend einen zusammenhängenden mittleren bis größeren „Kleinigkeiten“-Patch beauftragen. Kein isolierter Sofortpatch, keine neue Architektur-, Produkt- oder persönliche Installationsfreigabe. Balancing und neue Mechaniken separat anhand des Adventure Simulation Labs untersuchen. Dieses Dokument ist ein Sammel- und Prüfstand, kein Implementierungsauftrag.

## 1. Technischer Spielverlauf und Gegenprüfung

30 Spielereingaben (26 mit `turn.begun`, vier Attributzuweisungen), 61 Chatnachrichten M0–60, 460 Events in 44 Exportblöcken, alle Eventblöcke identisch mit dem Chat. 08:31–08:59 MEZ (Zeitstempel; tatsächliche Bedienung/Reviewpausen nicht isoliert). GLM-5.3-Flash low; ST 1.19.1. Produktreferenz A0 [5beeb9e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66), Build im Export .311; exakter lokaler Installations-SHA nicht belegt.

Warrior (Quick Slash + Cleave), Gildenregistrierung 20 Gold aus 50, Annahme der Glimmer Queen, Reise, vier Dungeonabschnitte, drei siegreiche Begegnungen (vier Beetles, ein Ooze, Queen), Rast, Rückreise und mechanische Gildenabgabe. XP 990 + 450 + 1800 + 1688 = 4928, Stufe 10/F, 175 Gold (30 + 145), am Bossende 13/115 HP, keine weitere Heilung im Kampf. Stufe 10 wird erst mit der Auftragsabgabe erreicht. E-Aufstieg, Handel und Bestandswechsel nicht gespielt; keine Schlussfolgerung zu deren Zuverlässigkeit. Der Spieler hat keinen Tod/Rücksprung erprobt.

### Performance und Modellpfade

| Messung | Ergebnis |
|---|---:|
| Engine-Verarbeitung, 30 Eingaben | Ø 15,42 ms, Maximum 27 ms |
| Normale Vollnarration N + X, 13 Fälle | Ø 24,17 s; Median 24,01 s; 15,10–39,22 s |
| Narrator | Ø 16,31 s |
| Extractor | Ø 7,86 s; 13/13 applied, 5 einzelne Deltas abgewiesen |
| ST-Requestzählung | 30: 13 Narrator + 13 Extractor + 3 Kurzkommentare + 1 Passivbenennung |
| Eingaben ohne Modellaufruf | 14/30; 13 Vollnarrationen und 3 Kommentar-Eingaben |
| Erster Gildenbesuch/Board (M5) | 5 Quest-created in Engine-Gesamtschritt 15,7 ms; keine isolierte Generatorzeit |

Laufzeiten erfassen die protokollierten Phasen, nicht verlässlich jede UI-/Wartezeit bis zur nächsten möglichen Eingabe. Kein Vergleich auf identischer Hardware/Szenario; 30-s-Zielwert aus Nutzerdiskussion dient nur Orientierung. Alle Extractor-Aufrufe erfolgreich, kein Planner-Request in dieser Aufnahme. Keine eigene Browser-, Replay- oder Testausführung.

### Kampfnarration: konkret beobachtete Fälle

| Nachricht | Befund |
|---|---|
| M17/M19, M27/M29 | Ambush mechanisch; Siege mit kurzem Kommentar (4,053 bzw. 4,459 s), kein Extractor |
| M43/M45 | Queen-Runden 1/2 rein mechanisch |
| M47 | Runde 3; Boss unter 50 % HP: `combat_cue.reason=social`, `champion`-Beat, N 11,856 + X 3,241 s, X ohne Deltas |
| M49 | Runde 4; 13/115 HP, `peril`-Beat, Engine 20 ms, Kommentar-Timeout 15.000 ms, Ergebnis dennoch mechanisch veröffentlicht |
| M51/M52 | Runde 5, Sieg, Growth-Angebot und Dungeonabschluss: vollständige Narration, zusätzlich Aufruf zur Passivbenennung; X ohne Deltas |

Codeabgleich `src/v4/combat_director.js`: Adaptive A (lokal), B (Kurzkommentar, 1 Request, kein X), C (Vollnarration mit X); `socialBeat` hebt Boss-`champion` auf social, `peril` bei 25 %, `COMMENT_TIMEOUT_MS=15000`. Boss ist kein intelligenter Gegner: Glimmer Queen `sapient:false`. Fehler ist nicht die reine Schadensrechnung, sondern die Wartezeit des optionalen Kommentars. Exakter sichtbarer Animationsbeginn mangels Browsertrace nicht messbar. 

### Schleichen und Annäherung

M14 Eintritt Beetles mit Stealth AGI 5/PER 5, 50 %, Wurf 40, Erfolg; M15 vier Positionen MEDIUM→SHORT, kein `encounter.started`, kein neuer Stealthcheck, trotzdem N+X 16,586 s. M17 erst Bewegung + Cleave mit `encounter.started`, Opening Ambush und korrektem garantierten kritischen Angriff; gegnerische Folgezüge. M24 Ooze Stealth 73,68 %, Erfolg, M25 Annäherung N+X 18,438 s, M27 Ambush. M38 Queen Stealth 76,19 %, Wurf 86, fehlgeschlagen (aware); M39/M41 Position/ Sprint N+X 17,212 / 24,006 s, M43 erster Angriff ohne Ambush. Insgesamt rund 76,24 s Modellzeit in vier reinen Positionsaktionen. Kein mechanischer vorzeitiger Kampfstart in diesem Run. Ob die UI davor inkonsistent Opening-Aktionskombinationen anzeigt, bleibt offen.

### Questqualität und Lösbarkeit

M5 Board: `quest.a_slate_crow_in_slatefold` hat DEFEAT 1 slate crow bei Broken Leaves, 30 Gold; Ziel im Zustand vorhanden, Nutzer konnte es dem Aushang nicht entnehmen. `rescue` M5 „Before the fever rises · Moult Shelf“ hat BRING sick gatherer lebend zur Gilde, 135 Gold; Nutzer moniert fehlenden plausiblen Abenteurerbedarf, kein Defekt der Zahlung belegt. `capture` „A living specimen · Starshade“, Bark Walker Stufe 12–14, 525 Gold, BRING; Nutzer kennt keinen Lösungsweg. Code `src/v4/field.js` fieldOptions bietet bei sichtbarem lebendem Auftragstier „Lebend fangen“, `src/v4/field_action.js` fieldEvents: AGI easy check, 10 Minuten, Erfolg setzt custody:pc, `bringEvents` führt Tier bei Reise mit. Es existiert also ein mechanischer Fangweg, keine tatsächliche Fangprobe in U36; nicht mit Schwächen/Surrender verwechseln. Handlungsweg sichtbar machen, Gestaltung/Wert der trivialen Fangprobe später untersuchen.

## 2. Zusammengeführtes Nutzerfeedback und GPT-Empfehlungen

Priorität dient späterer Bündelung, keine unmittelbare Patchfreigabe. „Belegt“ = Event/Code/Log; „Spielerbeobachtung“ = persönlich sichtbar, ohne eigene UI-Reproduktion; „Idee“ = neue Designoption.

| ID | Bereich / Priorität | Beobachtung und Empfehlung |
|---|---|---|
| U36-01 | UI Reise / hoch | Spielerbeobachtung: Zwischen Ende Narration und Weltabgleich springt Bühne kurz zum Ausgangsort, dann zur Ankunft. Übergang/letzten gültigen Zustand bis autorisierter Ankunft halten; PULSE-Abbruch respektieren. |
| U36-02 | UI NPC / mittel | Clerk sieht kampfbereit aus. Glaubwürdig rollenbezogene Zivilkleidung statt generischer Kampfoutfits. |
| U36-03 | UI Figuren / niedrig | Hände unbewaffneter NPCs gefallen nicht; gezielter optischer Feinschliff. |
| U36-04 | Quest-UI / hoch | Slate Crow-Ziel vorhanden, im Aushang nicht verständlich. Konkrete Ziele aller Familien sichtbar machen (nicht nur Verhalten/Atmosphäre). |
| U36-05 | Questdesign / mittel | Sick gatherer plausibler begründen (warum Abenteurer, Gefahr/Entfernung/Hilfe), keine belanglosen Aufgaben. F/E und tatsächlich verfügbare Mechanik maßgeblich; keine neue Questarchitektur. |
| U36-06 | Questdesign / mittel | Live capture ist implementiert, aber Lösung nicht am Aushang erkennbar. Zugang verständlich darstellen; Fangmechanik später sinnvoller (Risiko/Schwächung/Items optional) bewerten, keine ungeauftragte Erweiterung. |
| U36-07 | Positiv | Automatische englische Sätze bei mechanischen Abwicklungen gefallen. Erhalten; keine pauschalen Sprechblasen für Narrator-Dialoge. |
| U36-08 | UI Minimap / mittel, Idee | Nutzer wünscht Ankunft/Anim-Ende ca. 3–5 s vor Abschluss der üblichen Reise-Wartezeit. An Beobachtungen adaptieren, ohne Ankunft vorzutäuschen; bei PULSE nur tatsächlichen Haltepunkt darstellen. Bei schneller Antwort nicht künstlich warten. |
| U36-09 | Stealth / Designidee | Zweiter Check bei näherem Schleichen; Erfolg bleibt unentdeckt, Misserfolg führt mechanisch zu Entdeckung; keine pauschale Zusatzprobe jeder kleinen Animation. Vor Implementierung konkrete Regel festlegen, intelligente Gegner situativ narrativ reagieren lassen. |
| U36-10 | Kampfvorbereitung / hoch | Belegt: einfache HUD-Annäherung/Sprint vor Kampf löst N+X aus, auch bei ahnungslosen Monster-Gegnern. Mechanische Pfade für Positions-/Awareness-Änderung, ohne Erzählerzwang, soweit keine echte narrative Weltreaktion erforderlich ist. |
| U36-11 | Opening / Prüfpunkt | Vermuteter vorzeitiger Kampfstart nicht bestätigt. U36 zeigt korrektes Ambush beim tatsächlichen Angriff. UI-/Aktionsauswahl und erlaubte Kombinationen aus Annäherung+Angriff gezielt prüfen; kein blindes Patchen des Starts. |
| U36-12 | UI Performance / mittel | Allgemeines Ruckeln deutlich besser; Kampfanimationen okay, kurz beim erstmaligen Aufbau neuer Szenen. Nur initialen Aufbau untersuchen; Langzeitperformance noch unbelegt. |
| U36-13 | Skillbalancing / Idee | Basic Attack 5 STA, Quick Slash 5 STA. `content/classes.json`: Basic 4+1,25×STR+ATK, Quick 6+0,875×STR+0,625×AGI+ATK. Bei STR13/AGI16/ATK10 30,25 vs. 37,375 Rohschaden (~24 %). Basic kann bei STR-lastigen Builds stärker sein; Vorteil für Basic über geringere Kosten (z. B. 2–3 STA als Kandidat) mit Simulation prüfen. Keine Wertänderung jetzt. |
| U36-14 | Hybridregie / hoch | Boss-HP-Schwelle löst N+X auch für nicht sapienten Gegner aus (M47). Regel prüfen: einfache und nicht intelligente Gegner mechanisch oder verkürzter Kommentar; vollständige Narration bei tatsächlicher Weltveränderung, Gespräch, relevanten intelligenten Figuren, Growth nur soweit nötig. |
| U36-15 | Hybridregie / hoch | M49 optionaler Kommentar blockiert 15 s (Timeout). Mechanik und Animationsbeginn unmittelbar; optionalen Kommentar nicht zur Freigabebedingung machen, alte Antworten bei Folgeaktion/Swipe nicht falsch einbuchen. |
| U36-16 | UI Popup / niedrig | Spielerbeobachtung: Level „10“ bricht als „1“ / „0“ um. Layout gezielt für mehrstellige Level prüfen. |
| U36-17 | Balance / Beobachtung | Level 1→10 in einem Dungeonauftrag (4928 XP), Bosskampf knapp mit 13 HP; vier Beetles und Ooze früh, 1 h Rast. Gute Stichprobe für gemeinsame F/E-Kalibrierung, noch kein allgemeiner Zielwert; Bossoptionen/Skillwahl/Regeneration untersuchen, wenn Simulation bereit. |

## 3. Sammelstand für späteren Feinschliff

- **Mechanikkorrekturen:** U36-10/11/14/15; U36-09 ist Vorschlag und benötigt Designentscheidung.
- **Questgenerierung/-darstellung:** U36-04/05/06 gemeinsam, bestehende Architektur beibehalten, konkrete lösbare und plausible F/E-Aufträge.
- **UI/Animation:** U36-01/02/03/08/12/16; positives U36-07 erhalten.
- **Balancing:** U36-13/17 als Beleg und Kandidaten an die gemeinsame Simulation übergeben; keine neuen Fähigkeiten oder Balancewerte bereits freigegeben.
- Weitere Userfeedbacks in ihrem jeweiligen Run sammeln und hier bzw. im zukünftigen Sammelauftrag referenzieren. Keine doppelte Befundzählung und keine Wiederholung der früheren Architektur- oder Volltests aus diesem Review.

**Abgrenzung:** statische Code-/Logprüfung, persönliche Sichtbeobachtungen des Nutzers, keine unabhängigen eigenen Produkttests. Keine Produktänderung, keine Abnahme, kein GPT-GO; Nutzer möchte erst weitere Feinschliffe sammeln.


## 4. Fortsetzung 02 – M61–90 (18.12.2026)

[Originalfeedback 04](feedback/04.txt) · [Manifest, Fortsetzung 02](MANIFEST.md). Gleiche Kampagne, Seed und Build .311. Der neue Eventexport enthält alle 44 bisherigen Blöcke unverändert plus 26 neue. 91 Nachrichten M0–90, 45 Eingaben, 727 Events kumulativ; 15 neue Eingaben, 267 neue Events. Im Chatpräfix wurden vier alte Anzeige-/Panel-/HUD-Felder (M6/12/14/16) verändert; Texte, mechanische Events und übrige Felder gleich. Keine zweite Kampagne, keine Doppelzählung. Der Lauf geht bis 09:21 MEZ.

### Neuer Spielverlauf und Messungen

Rast bis Tagesanbruch (M61, 1092 Spielminuten, HP 13→150, STA 78→100), Slate-Crow-Auftrag angenommen, 190 min Reise nach Broken Leaves, Suche (20 min), vier Crows gefunden, alle vier mit einem Cleave im regulären Kampf besiegt (+720 XP, L11, 14 Federn/6 Krallen), Rückreise nach 80 von 190 min durch PULSE-Gefahr unterbrochen. Bandit (F/L4, normal, sapient) in drei Runden besiegt (+360 XP, +6 Gold), Tollmann bleibt nichtfeindlicher NPC, Dialog und Weiterreise ohne Zahlung, restliche 110 min korrekt gebucht. M89 Slate-Crow-Auftrag einmalig abgegeben (+30 Gold, +173 XP).

**Endstand des Uploads:** L11/F, 211 Gold, 105/165 HP, STA 100, 681 Rest-XP, 6181 kumulative XP, 5 siegreiche Begegnungen mit 11 Gegnern, 2 Auftragsabschlüsse. Kein Handel, kein E-Aufstieg.

| Metrik | Nur M61–90 | Kumulativ |
|---|---:|---:|
| Eingaben | 15 | 45 |
| Engine Ø / Maximum | 24,53 / 33 ms | 18,46 / 33 ms |
| N+X Vollnarrationen | 11 | 24 |
| N+X Ø / Median | 34,18 / 29,93 s | 28,76 / 25,32 s |
| N / X im Mittel | 21,23 / 12,94 s | 18,57 / 10,19 s |
| N+X Maximum | 52,21 s (M64) | 52,21 s |
| X erfolgreich | 11/11 | 24/24 |
| ST Requests | 25 | 55 |

Neue Requests: 11 N + 11 X + 2 Planner + 1 Kurzkommentar. Kumulativ 24 N + 24 X + 4 Kommentare (davon 1 Timeout) + 2 Planner + 1 Passivbenennung. N+X erfasst nicht ggf. zusätzliche Planner-Zeit und nicht die vollständige Zeit bis UI-Freigabe. Die Fortsetzung ist merklich langsamer, vor allem bei der laufenden Pflichtnarration; Engine bleibt schnell. Kein Beleg einer allgemeinen Browser- oder Renderingregression.

### U36-20 – Krähen: Spielerhoheit und Rollenmarker (hoch, belegt)

**M67:** Spieler fordert lediglich „i look around for a slate crow“. Planner `plan-c2.0-book` (3,059 s) korrekt: eine Suchaktivität, kein Angriff. Engine bucht HUNT SUCCESS und autorisiert das Auffinden, nicht Töten. Tatsächlicher ST-Narrator-Request #36: `SEARCHES a slate crow ... he finds slate crow here: show the animal itself (or its group, as such animals live here) in sight and in reach ... what he does next is his choice.` Allgemeiner Vertrag enthält explizit Spielerhoheit und nur autorisierte Aktionen. `stop: undefined`, max_tokens 4096, reasoning low. Der Prompt veranlasst keinen Angriff.

**M68:** Anfang entspricht dem Suchauftrag. In der tatsächlichen Providerantwort (ST-Log #36, `finish_reason: stop`, 787 completion tokens) steht sichtbar einmal `<|user|>`, gefolgt von wiederholtem Text und eigenmächtigem Angriff/Tötung einer Krähe. Marker war nicht im zugehörigen Requesttext. Dass die Ausgabe den Rollenwechsel nicht beendet hat, ist belegt; ob Modell, Chattemplate oder Provider-Handling die Ursache ist, lässt sich aus einem Fall nicht endgültig trennen. Keine Benutzeranweisung durch dieses Zeichen.

Extractor #37 erkennt wörtlich die nicht gebuchte Aktion (`overreach.noted`), erzeugt vier **lebende** Crows, bucht nur autorisierte Suchzeit 20 min. Vor M71 kein `encounter.started`, keine Tötung, kein XP/Beute, kein READY; in M71 tatsächliche Cleave mit vier lebenden Gegnern und korrekter XP-/Loot-/READY-Buchung. Die Mechaniksicherung funktionierte, sichtbare Erzählung und Verlaufstext blieben jedoch fehlerhaft. Kein komplett unveränderter Weltzustand: erlaubte Funde wurden persistiert.

**Empfehlung für Sammelpatch:** gezielt prüfen, ob Provider/ST unterstützte Rollen-Stopsequenzen zuverlässig anwendet; zusätzlich klar abgegrenzte literale Protokoll-Rollenmarker generisch an der Narrator-Ausgabegrenze erkennen und sicher beenden, auch über Stream-Chunk-Grenzen, bevor Folgeprosa Extractor/gedächtnisrelevantem Verlauf übergeben wird. Gültigen ersten Abschnitt möglichst erhalten, nicht pauschal jede unpassende Prosa nach Schlüsselwörtern abschneiden. Bei leerem/praktisch unbrauchbarem Ergebnis bestehende Recovery nutzen und keine Mechanik erneut buchen. Einen gezielten Gegenfall mit dem Originalmarker sowie normalen Dialogen belegen. Kein allgemeiner Promptumbau und kein Krähen-Sonderfall. 

### U36-21 – Positionsberechnung vor und während Kampf (mittel, belegt/Design)

M76: Tollmann und Bandit beide SHORT; kein Gruppen-/Clusterbeleg in den Positionsevents, beide stehen erzählerisch am gleichen Wegabschnitt. M77 gezielte Annäherung an Bandit setzt ausschließlich diese auf ENGAGED. M78 erzählt, dass der Spieler am Tollmann vorbeigeht; keine mechanische Neupositionierung des Tollmanns. M79 aktive Kampfgerade: PC x=0, Bandit x=0, Tollmann x=1. Code `scene_handles.js::approachedBy` nutzt vor Kampf bei explizitem Target nur [moveTarget], in `encounter.line` dagegen Projektion der Koordinaten aller Personen. `party_line.js` baut die Linie aus zuvor gespeicherten Bändern. **Die Distanzarchitektur existiert; die Vor-Kampf-Szene nutzt sie noch nicht durchgängig.** Ein gleiches Band allein beweist jedoch nicht dieselbe Position (Personen können auf verschiedenen Seiten stehen). 

Empfehlung: Vor-Kampf- und Kampfbewegung konsistent verbinden, soweit bekannte Gruppen-/Positionsinformationen das zulassen. Bei ausdrücklich zusammenstehenden Figuren Bewegung nachvollziehbar gemeinsam projizieren; nicht automatisch alle Personen im gleichen Band in Reichweite ziehen. Gezielt M76–79 sowie zwei getrennte Personen im gleichen Band prüfen. Bestehende einfache Raumabstraktion behalten, keine neue geometrische Welt.

### U36-22 – Normaler Bandit: Kurzkommentar statt Vollnarration (hoch, neue ausdrückliche Nutzerpräferenz)

M79, M81, M83 alle drei Runden mit C (social: Opening, HP-Schwelle, Closing): N+X 24,890 + 43,016 + 24,843 = **92,749 s** Modellzeit. Engine pro Runde 29/23/27 ms, echter Gegner F/L4 und normal. M80 versucht Position der aktiven Gegnerin zu ändern: Engine weist ab. M82 X ohne Deltas. M84 X liefert Thread-Auflösung und NPC-Fakt, also nicht pauschal alle Weltreaktionen streichen. M85 expliziter Dialog mit Tollmann ist weiterhin eine reguläre Szene. Statisch `combat_director.js::socialBeat` wertet opening/talker immer social, closing bei sapient/minded oder bekanntem Gegner; die heutige Entscheidung beruht nicht auf Rang oder Wichtigkeit.

**Jüngere Nutzerpräferenz (ersetzt die frühere reine sapient/nicht-sapient-Unterscheidung als Wunsch):** gewöhnliche Banditen und andere normale anonyme NPC-Gegner sollen ebenfalls nur Kurzkommentare erhalten (oder mechanisch bleiben). Vollnarration für besondere Boss-/Elite-/starke bzw. storyrelevante NPC-Situationen, tatsächlichen Gesprächswunsch oder relevante Weltänderungen; nicht automatisch jede Runde eines Bosses/Elite. Offene Aufgabe ist die präzise Auswahlregel; kein generelles Ranglimit für Gespräche. Unveränderte mechanische Wahrheit und NPC-Autonomie. Optionaler Kommentar niemals blockierend (U36-15). U36-14 konkretisieren statt als zweites unabhängiges Problem zählen.

### U36-23 – Wiederholung und erneute autonome Reise/Übernachtung (mittel, neu belegt)

M64 nimmt korrekten Crow-Auftrag an, PULSE meeting legitim. Narration wiederholt die frühere 145-Gold-Abgabe, erfindet eine Inn-Nacht und den erneuten Gang zur Gilde. X verwirft doppeltes Gold (`guild_payout`) und zusätzliche 600 Minuten (`time_authority`), erfasst `overreach.noted travel`; kein zweites Geld oder zusätzliche Zeit gebucht. Der vom Spieler gebuchte Rastvorgang war bereits M61 in der Gilde (keine Inn-Buchung). Ein neuer Inn-Ort wird jedoch als Weltwissen angelegt; legitime PULSE-Carterin/Angebot sind separat erhalten. M76 erzählt auch die bereits mechanisch aufgelöste Crow-Schlacht vor der Reise erneut. Kein neuer Spielerwunsch, keine Mechanikdoppelung. 

Empfehlung: gezielt Kontextgrenze für schon verbuchte mechanische Zusammenfassungen/Kommentar-Historie und die aktuelle Aktion prüfen; vorherige Aktionen nicht im nächsten Turn erneut erzählen oder um eigenmächtige Entscheidungen erweitern. Zusammenhang mit U36-20 untersuchen, aber die Rollenmarker-Leckage nicht als Ursache sämtlicher Wiederholungen voraussetzen. Kein umfangreiches allgemeines Narrator-Redesign.

### U36-18/19 – Jagdanimationen und Population-Assets (Spielerfeedback)

| ID | Priorität | Beobachtung / Empfehlung |
|---|---|---|
| U36-18 | mittel, UI | Jagd-Findeszenen erscheinen nicht oder zu schwach animiert. Such-/Spurensucher-Animation während realer Wartezeit, Abschluss/Begegnung erst nach Weltabgleich, analog U36-08. Nutzerbeobachtung; keine eigene Browserprobe und kein Beweis, dass alle Hunt-Animationen fehlen. |
| U36-19 | mittel, Content/Assets | Slate Crows ohne passende Figuren laut Nutzer. Größere getrennte Asset-Runde anhand realer Weltpopulation in Zukunft, gelenkige Tier-/Monsterfiguren und passende Bewegungen mit wiederverwendbaren Körperbau-Familien und artspezifischen Varianten, Abdeckungsübersicht; nicht blind alle Arten als individuelles Unikat neu erstellen. Nicht Teil eines kleinen Sofortpatches. |

**Sammelstand nach M90:** U36-01 bis 23, keine neuen Sofortaufträge. Höchste Priorität Spielerhoheit/Rollenmarker und blockierende Modellpfade, danach Szene-Positionskonsistenz, Jagd/Quest-UI und sichtbare Feinschliffe. Neuen ausdrücklichen Bandit-Kommentar-Wunsch bei späterem Auftrag berücksichtigen. Umfangreiche Monster-Asset-Runde als geplante separate Arbeit vormerken; Balancebelege L11 und leichter Crow-Kampf an Simulation. Positiv: PULSE-Halt und Fortsetzung 80+110=190 min korrekt, zwei Gildenabgaben und Goldbuchung korrekt, Vergangenheit nicht als zweite Kampagne zählen. Keine neue Produkt- oder Testfreigabe. 


## 5. Ergänzendes Nutzerfeedback nach M90 (18.12.2026)

- **U36-24 – Questtexte (hoch):** Questnamen und Beschreibungen ausdrücklich überarbeiten, zusätzlich zu U36-04/05/06. Konkrete Ziele, plausible Auftraggeber und Gründe, abwechslungsreiche natürliche Titel statt kryptischer oder erzwungen poetischer Sprache. GPT-Beispiele unverbindlich: Slatefold Crow Hunt, Rescue at Moult Shelf, Secure the Trade Route, Capture a Bark Walker. Tatsächliche Ziele, Bedingungen und Fristen korrekt wiedergeben; keine neuen Pflichtschritte erfinden. Bestehende Architektur behalten.
- **U36-12 – aktualisierte Performancebeobachtung (hoch):** Ruckeln bei jedem Szenenwechsel, nicht nur erstmaligem Aufbau. Gezieltes Profiling wiederholter Szenenwechsel (Hintergrund/Bilddekodierung, Figurenaufbau, DOM, HUD, Animationen). Ursache messen statt voraussetzen; keine eigene Browserreproduktion, keine pauschale Rendering-Neuentwicklung.
- **U36-25 – modernes Englisch (hoch):** Gesamtes sichtbares Spiel einheitlich auf natürliches modernes Englisch, keine Deutsch-Englisch-Mischung, kein erzwungen mittelalterlicher/Fantasy-Sprachstil. HUD, Menüs, Buttons, Tooltips, Questtexte, Fähigkeiten, Gegenstände, Status-/Systemmeldungen, Kommentare, Dialoge und Narration. Welt bleibt High Fantasy, keine moderne Technik. GPT empfiehlt etablierte Eigennamen und technische IDs/Verträge unverändert zu lassen; keine Übersetzung interner Schlüssel oder Projektdokumentation nötig. Narrator-Stil enthält bereits eine entsprechende Präferenz; tatsächliche Ausgaben und Textquellen prüfen.

Sammelstand U36-01 bis 25. U36-12 korrigiert, nicht doppelt zählen. Späterer gebündelter Feinschliff, keine Implementierungsfreigabe.
