# B · Weltzustand und Weltgedächtnis

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## B-01

**Faktenabfragen ohne Index: quadratisches Wachstum von Katalog und Kontext**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket O (Orte/Identität)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie performance · Konfidenz des Bereichs hoch

**Problem.** currentFacts filtert bei jedem Aufruf Object.values(state.facts) vollständig. truth und statusOf bauen darauf auf und werden in rund 70 Iterationszeilen je Entität, Ort oder Objekt aufgerufen. Die Kosten wachsen daher mit Entitäten mal Fakten. Bei heutigen Kampagnenlängen fällt das nicht auf. Bei langen Kampagnen wird es zum dominierenden Engine-Kostenfaktor je Zug. Auch resource.changed durchläuft bei jeder HP-Änderung des Spielers alle Fakten.

**Belege.**

- `src/knowledge.js:126-128` – currentFacts = Object.values(state.facts).filter(factLive && filter); factLive wird vor dem Filter für jeden Fakt ausgewertet
- `src/knowledge.js:135-144` – truth(s,p) und statusOf(id) rufen currentFacts für jede einzelne Abfrage auf
- `src/v4/world.js:3960-3962` – roleBound: Object.values(s.entities).filter mit statusOf und truth je Entität, also Entitäten × Fakten
- `src/state.js:349-353` – resource.changed iteriert bei jeder pc-HP-Änderung über alle Fakten
- `grep src` – statusOf 73 Aufrufstellen, truth 73, currentFacts 9; kein Index, kein Cache

**Messung.** scale.mjs (echter .288-Zustand, NPCs/Kreaturen/Fakten/Erinnerungen k-fach kopiert, Median aus 5, heute erneut bestätigt): ×1 48 Ent./92 Fakten → buildCatalog 2,6 ms / extractorCatalog 3,7 ms; ×5 → 81/88 ms; ×10 (471/758) → 318/346 ms; ×20 (941/1498) → 1633/1819 ms. CPU-Profil bei ×10 (prof.mjs): 80,1 % Selbstzeit in currentFacts, 3,1 % truth. Synthetischer Scan (scan.mjs): 0,49 → 9,7 → 45 → 236 ms bei 50/250/500/1000 Entitäten. Hochgerechnet (nicht gemessen): ×10 entspricht bei 2 KB/Zug Wachstum etwa 900-1000 Zügen. Die Kopien liegen an denselben Orten; die Kosten von currentFacts hängen aber nicht von der Lokalität ab.

**Vorarbeiten.** 277 F hielt abgeleitete Indizes nur bei gemessenem Bedarf für sinnvoll (Lookups < 0,1 ms). Für kleine Zustände stimmt das. Der quadratische Verlauf war bisher aber nicht gemessen. ARCHITEKTUR_VEREINFACHUNG §13.3.4 vermutete lineare Durchläufe; tatsächlich sind sie quadratisch.

**Varianten.**

- **A** (optimieren): Abgeleiteter, nie persistierter Index der lebenden Fakten nach (s,p), gepflegt in den Fakt-Reducern (fact.asserted/ended) oder lazy über eine WeakMap mit Revisionszähler. truth/statusOf lesen O(1). Die resource.changed-Schleife nutzt einen Index auf scope.hurt.
- **B** (vereinfachen): Nur die Reihenfolge in currentFacts tauschen (Filter vor factLive) und statusOf zuerst entity.status lesen lassen: halbiert die Kosten etwa, bleibt aber quadratisch.
- **C** (Alternative): ECS-artige Spaltenspeicher für Fakten. Für das Problem überdimensioniert.
- **D** (unverändert): Unverändert lassen, bis Fachplan-F-Schwellen erreicht sind. Die Kosten fallen dann aber unbemerkt im Katalog an, nicht im Fold.

**Empfehlung des Bereichs (Variante A).** Einen Index nach (s,p) einführen, der beim Fold abgeleitet wird. Er bleibt unsichtbar für Persistenz und Projektion. Die öffentlichen Funktionen truth/statusOf/currentFacts behalten ihre Signatur, damit die 146 Aufrufstellen unverändert bleiben. Die Messung scale.mjs dient als Regressionsprobe. Erwartung (nicht gemessen): Katalogaufbau bei ×10 sinkt von rund 320 ms auf einstellige ms.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | ++ | 0 | + | + | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: knowledge.js:126–128 (currentFacts = Object.values(facts).filter), :135–144 (truth/statusOf je Abfrage ein voller Scan) und state.js:349–353 (Schleife über alle Fakten bei jeder pc-HP-Änderung) bestätigt. scale.mjs neu ausgeführt: ×1 3,0/4,6 ms, ×5 92/103, ×10 337/372, ×20 1722/1828 ms. Eigenes b01_reloc.mjs mit Kopien an fremden Orten: identische Scanzahlen (523 → 10.371 je buildCatalog) und Zeiten, die Kosten sind also ortsunabhängig. Eigenes b01_callers.mjs (Stack-Stichprobe je Faktenscan, User30-Zustand): ≈ 85 % der Scans stammen aus der Jagdzählung in guild.js (defeatTally :265–268, huntAllocation :402–406, huntMisses :427–428, engineEnd :331). Grund: catalog.js:373 ruft defeatTally je aktivem Auftrag zweimal auf, jeder Aufruf berechnet huntAllocation neu, und status(e) wird je Wesen dreimal ausgewertet. roleBound (world.js:3960) taucht unter den Top-Aufrufern nicht auf. b01_real.mjs auf echten gefalteten Zuständen: User33 (83 Nachr.) 1,6/1,8 ms, User28 (157) 3,1/2,2 ms, User30 (199) 5,8/6,7 ms. Synthetische Kampagne aus Forschung F mit 2.500 Nachrichten (297 Entitäten, 295 Fakten): nur 0,9/9,1 ms bei 13/140 Scans, weil am Ende keine Jagd aktiv war. Prototyp b01_localfix.mjs (Kopie unter verify/, Statusfakt einmal je Zustand nachschlagen, nur in guild.js): Katalogausgaben hashgleich, ×5 89→25 ms, ×10 348→97 ms; bei ×20 bleiben 838 ms aus anderen Lesern.

*Korrekturen:* Der Mechanismus E×F ist richtig. Der gemessene Hotspot ist aber die Jagdzählung in guild.js, nicht roleBound. Die Kosten wachsen etwa mit (aktive Jagden) × (tote Kreaturen) × (Fakten) und hängen stark vom Inhalt ab. Ohne aktive Jagd bleibt auch eine Kampagne mit 2.500 Nachrichten bei ≈ 1–9 ms. 'Dominierender Engine-Kostenfaktor bei langen Kampagnen' gilt nur für jagdlastige Verläufe. Die Hochrechnung '×10 ≈ 900–1000 Züge' beruht auf der Wachstumsrate von User30 (≈ 1 Fakt, 0,5 Entitäten je Zug); die synthetische Kampagne wächst etwa 4× langsamer. Bei heutigen Längen kostet ein Katalog unter 7 ms (< 0,1 % der Zugzeit). Selbst bei ×10 sind es ≈ 0,7 s je Zug, also ≈ 1,5 % von 45 s. 'Risiko niedrig' für einen reducergepflegten Index ist optimistisch. factLive hängt von encounter, pc-HP, Szene und Uhr ab, und resource.changed verändert f.until direkt im Objekt (state.js:351).

*Begründung der Prüfpriorität:* Bei realistischen Kampagnenlängen nicht spürbar, und um 1–2 Größenordnungen kleiner als E-01. Erst bei sehr langen jagdlastigen Kampagnen relevant (ENT-258). Optional, mit einem lokalen Fix günstig zu haben.

*Prüfhinweis zur Empfehlung:* Statt eines globalen (s,p)-Index zuerst lokal in guild.js vereinfachen: Statusfakten je Aufruf einmal sammeln (eine Map aus einem Scan), huntAllocation je Katalog einmal berechnen, defeatTally in catalog.js:373 nur einmal aufrufen. Gemessen sind −72 % bei ×10 mit identischer Ausgabe, ohne neue Invarianten in knowledge.js. Ein globaler Index erst, wenn reale lange Kampagnen ihn nachweislich brauchen.


## B-02

**Zu viele Namens- und Referenzauflöser mit verschiedener Normalisierung: Erkennung hängt vom Pfad ab**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket O (Orte/Identität)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: ja · Kategorie redundanz · Konfidenz des Bereichs hoch

**Problem.** Personen werden von rund 14 Funktionen aufgelöst, Orte von rund 15. Sie normalisieren auf mindestens fünf Arten: normText exakt, label ohne Satzzeichen und Artikel, key mit oder ohne Apostroph, normName ohne Diakritika, Wortteilmengen. Sie gehen auch unterschiedlich mit Mehrdeutigkeit und mit unbekannten Orten um. Derselbe Name wird deshalb je nach Codepfad als bekannt, neu oder gar nicht erkannt. knownByName liefert stets den ersten Treffer, ohne Mehrdeutigkeitsprüfung.

**Belege.**

- `src/v4/known.js:16-22` – knownByName: normText exakt, Object.values(...).find → erster Treffer, keine Mehrdeutigkeit; ohne reportedOnly auch unbekannte Orte
- `src/v4/place_book.js:99` – resolvePlaceRef: eigene label-Normalisierung, liefert existing/ambiguous/new/invalid
- `src/v4/place_refs.js:78` – placeIdentity kombiniert normText, knownByName, resolvePlaceRef und Alias „the “
- `src/v4/geography.js:42` – matchAddress mit eigenem key und eigenem Namensindex über den Atlas
- `src/v4/dungeon.js:285, 334` – knownRoomNamed (Wortteilmenge) und roomByName (normText exakt)
- `src/v4/domain.js:628` – guildDestination: eigene Possessiv-Normalisierung
- `src/delta.js:101; src/v4/identity.js:130; src/v4/place_book.js:185; src/v4/commands.js:667` – Personen: makeResolver (V3-Punktesystem), resolvePersonRef, usualPersonNamed, knownPersonNamed, dazu world.js idOf/ownNamed/personIdentity/roleBound
- `src/v4/world.js:227-316` – resolvePlace ruft nacheinander guildDestination, matchAddress, resolvePlaceRef, fixedAddress, placeIdentity, roomByName, placeIdentity auf

**Messung.** names.mjs, Differentialtest auf dem echten .288-Zustand. „Mitre and Key“: knownByName null, place_book existing, placeIdentity existing. „the mitre & key“: überall nicht erkannt. „Adventurers Guild hall“ ohne Apostroph: knownByName null, place_book NEU, placeIdentity hall. „the Old Crown Catacombs“: knownByName null, die anderen existing. Sechs Aufrufer von knownByName (commands.js 1054/1448/1458/1776, world.js 1571, place_refs.js 102) erhalten damit andere Ergebnisse als das Ortsbuch.

**Vorarbeiten.** Frühere Patches haben Einzelfälle jeweils lokal repariert (Patch 7.2B identity.js, Ortsbuch). Eine gemeinsame Normalisierung wurde nie eingeführt.

**Varianten.**

- **A** (optimieren): Eine gemeinsame Funktion nameKey (Kleinschreibung, Diakritika, &/and, Apostroph, Artikel) in allen Auflösern. knownByName auf resolvePlaceRef umleiten, mit Mehrdeutigkeit statt erstem Treffer.
- **B** (vereinfachen): Die Auflöser auf zwei Kerne (Person, Ort) zusammenlegen, Policy-Regeln wie Ownership oder Rückkehr als Parameter.
- **C** (Alternative): Einen abgeleiteten Alias- und Namensindex je Realm und Eltern im Fold, aus dem alle Auflöser lesen. Die Policy bleibt in den Aufrufern.
- **D** (unverändert): Unverändert. Jede neue Namensvariante bleibt ein Live-Fehler, der einzeln geflickt wird.

**Empfehlung des Bereichs (Variante A).** Zuerst nameKey vereinheitlichen und knownByName an das Ortsbuch anschließen (Aufwand klein, hoher Nutzen). Danach den gemeinsamen Namensindex aus Variante C einziehen, sinnvollerweise zusammen mit B-01, weil beide abgeleitete Indizes im Fold sind. Den Differentialtest aus names.mjs als Tabellentest übernehmen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | 0 | + | + | + | M | mittel |

**Prüfung (V3-identitaet-quests).** Geprüft: Alle Belegstellen im Worktree gelesen: known.js:16-22 knownByName (normText exakt, Object.values(...).find, liefert den ersten Treffer, keine Mehrdeutigkeitsprüfung); place_book.js:17 eigene label-Normalisierung, :99 resolvePlaceRef, :185 usualPersonNamed; geography.js:7 key ohne Apostroph, :42 matchAddress; dungeon.js:285/334; domain.js:628 guildDestination; delta.js:101 makeResolver; identity.js:130 resolvePersonRef; commands.js:667 knownPersonNamed; world.js:227-316 mit der Kette guildDestination → matchAddress → resolvePlaceRef → fixedAddress → placeIdentity → roomByName. names.mjs erneut auf state288.json ausgeführt, die Ausgabe ist identisch: „Mitre and Key“ liefert bei knownByName null, im Ortsbuch existing. „the mitre & key“ und „Hart and Hide“ erkennt kein Auflöser. „Adventurers Guild hall“ liefert im Ortsbuch new, bei placeIdentity die Halle. Gleichnamige Orte je Reich gibt es in .288 nur bei den Gildenhallen, und die fängt guildDestination vorher ab. In .288 (User30) kamen Ortsangaben überwiegend als Buttontext, und der Planner gibt bekannte Orte als ID weiter (msg 63: to "loc.alderwatch.my_room").

*Korrekturen:* „Sechs Aufrufer bekommen andere Ergebnisse als das Ortsbuch“ ist überzogen. commands.js:1054 (namedPlace), commands.js:1458→1465 und place_refs.js:102→107 fallen bei null auf resolvePlaceRef zurück. Allein auf knownByName stützen sich nur commands.js:1448, commands.js:1776 (intent.set) und world.js:1571 (sought). Die Messung ist ein synthetischer Differentialtest. Ein Fehler in natürlichen Läufen auf A0-nahen Builds ist im Befund nicht belegt. Ähnlich gelagert ist nur der GPT-Minipatch-Review zu .289: Kreaturen kehren nur bei exakt gleichem normalisiertem Artnamen wieder. Die Duplikate aus B-03 behebt eine gemeinsame Namensnormalisierung nicht.

*Begründung der Prüfpriorität:* Die Divergenz ist im Code echt, und ein gemeinsamer nameKey wäre eine Vereinfachung. Im natürlichen Spiel ist aber kein aktueller Fehlfall nachgewiesen, und der Planner übergibt bekannte Orte meist als ID. Die volle Konsolidierung von rund 15 Auflösern hat mittleres Risiko. Den kleinen ersten Schritt (gemeinsamer nameKey mit &/and, Artikel und Apostroph) kann man bei der nächsten Identitätsarbeit mitnehmen.

*Prüfhinweis zur Empfehlung:* Den ersten Schritt aus Variante A (eine gemeinsame Normalisierung, knownByName mit Mehrdeutigkeit statt erstem Treffer) unterstütze ich. Den Index aus Variante C erst angehen, wenn B-01 ohnehin einen Index einführt. Keine weitere Schutzschicht einziehen.


## B-03

**Personenidentität hängt an der exakten Orts-ID: Wiederkehrer werden doppelt angelegt**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket O (Orte/Identität)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: hoch · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie zuverlaessigkeit · Konfidenz des Bereichs mittel

**Problem.** roleBound bindet eine namenlose Rollenzeile wie „the innkeeper“ an eine bestehende Person nur, wenn deren belongsAt oder home exakt eine der aktuellen hereIds ist. Liegt die Szene in einem Unterort, der als eigener Ort angelegt ist, etwa „my room“ als site unter der Stadt statt als Innenraum des Gasthauses, findet die Rollenbindung den Wirt nicht. Er wird neu angelegt.

**Belege.**

- `src/v4/world.js:3959-3963` – bound = NPCs mit present \|\| here.includes(belongsAt(e)) \|\| here.includes(e.home); nur bei genau einem Treffer wird gebunden
- `state288.json (testrun_10b .288)` – npc.innkeeper_mitre_key (Zug 26, Heimat the_mitre_and_key) und npc.innkeeper_mitre (Zug 30, Heimat loc.alderwatch.my_room). my_room wurde in Nachricht 62 als site unter Alderwatch angelegt. Ähnliches Paar: bath_boy_mitre_key / mitre_keyboy
- `dupes.mjs auf .287` – skillstone_shopkeeper / skill_stone_shopkeeper in derselben Stadt; .290 ohne Paare

**Messung.** dupes.mjs (Paare gleicher Rolle in derselben Stadt) über drei echte Läufe: .288 zwei Paare, .287 ein sicheres Paar und ein unsicheres, .290 keines. Die Läufe stammen von Builds vor A0. Dass derselbe Ablauf auf A0 erneut ein Duplikat erzeugt, ist abgeleitet, nicht gemessen.

**Vorarbeiten.** ARCHITEKTUR_VEREINFACHUNG §13.5 führt den Identitätsschutz „gleiche Rolle am gleichen Ort“ ein. Das NPC-E2/E3-Audit hatte schon ein Duplikat beim Woolpack-Fuhrmann. Die Ortsbindung als Ursache wurde nicht benannt.

**Varianten.**

- **A** (optimieren): roleBound vergleicht nicht die exakte ID, sondern das umschließende Lokal bzw. die Siedlung über die Elternkette (placeHolder/umland_of). Zusätzlich die eigene Unterkunft (my room/Zimmer) als Innenraum des Lodging-Orts anlegen.
- **B** (vereinfachen): Rollenbindung über die Szene hinaus auf die letzte bekannte Anwesenheit stützen (zuletzt gesehen am Lokal).
- **C** (Alternative): Den Extraktor zwingen, Wiederkehrer immer mit Handle zu nennen. Verschiebt die Last aufs Modell.
- **D** (unverändert): Unverändert. Duplikate bleiben selten, beschädigen aber Gedächtnis und Beziehungen.

**Empfehlung des Bereichs (Variante A).** Die Rollenbindung auf eine Ortsgleichheit über die Elternkette umstellen, mit Abbruch bei Mehrdeutigkeit wie bisher. Die zwei realen .288-Abläufe als Replay-Test aufnehmen. Hängt fachlich an B-02, weil dort dieselbe Orts- und Namensgleichheit gebraucht wird.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | + | 0 | 0 | S | mittel |

**Prüfung (V3-identitaet-quests).** Geprüft: world.js:3949-3966 roleBound: gebunden wird nur, wer present ist oder dessen belongsAt(e)/e.home in hereIds liegt. world.js:443: hereIds = [scene.at, holderOf(scene.at)]. place_refs.js:61-64: holderOf steigt nur über interior auf. diff gegen den .288-Commit a4274641 ist für roleBound und holderOf leer. .288 = User30, natürlicher Lauf (chat snapshot_03): msg 61 Planner go {new:"my room"}; msg 62 place.created loc.alderwatch.my_room, kind site, parent loc.alderwatch, obwohl s.lodging = the_mitre_and_key bis 3977 und die Erzählung ihn in den Schankraum führt; msg 64 Extractor-Zeile person ref npc.innkeeper_mitre, name null, role innkeeper, here true. Daraus entsteht der neue NPC innkeeper_mitre mit home my_room. Auf A0 legt world.js:1699-1727 madeDestination ein {new} weiterhin als site unter der Stadt an. r286_continuity.test.js:233-236 erwartet für {new:'my room'} weiterhin 'place not known yet'. dupes.mjs auf user-20261212-025145-287 (natürlich) erneut ausgeführt: skillstone_shopkeeper (home market_district) und skill_stone_shopkeeper (home skill_stone_shop), beide Orte direkt unter Glassmere.

*Korrekturen:* Das zweite .288-Paar (bath_boy_mitre_key „inn servant“ und mitre_keyboy „innkeeper's boy“) ist kein Ortsfall. Die Kopfwörter servant und boy unterscheiden sich, also würde roleBound auch am selben Ort nicht binden. Beim .287-Paar weichen die Beschreibungen ab („spare woman with ink-stained fingers“ gegenüber „woman of about sixty, small and quick“), es ist also nicht sicher ein Duplikat. Ursache im .288-Fall ist vor allem madeDestination: „my room“ wird trotz gebuchter Unterkunft (domain.js:592 lodgedAt) ein eigener Ort. Arch-Paket 2 §13.3.3 legt nur ein vom Extractor gemeldetes interior mit dem Gasthaus zusammen (fix150_batch23.test.js:104-121). Eine Rollenbindung auf Siedlungsebene würde in Städten mit zwei Gasthäusern oder Läden falsch zusammenlegen. Das .287-Paar mit abweichenden Beschreibungen zeigt dieses Risiko.

*Begründung der Prüfpriorität:* Im natürlichen Spiel zweimal aufgetreten (.287, .288). „Ich gehe auf mein Zimmer“ ist eine tägliche Routinehandlung. Der Wirt der eigenen Unterkunft wird verdoppelt, Gedächtnis und Beziehungen leiden. Die Ursache ist auf A0 unverändert.

*Prüfhinweis zur Empfehlung:* Nur die zweite Hälfte von Variante A umsetzen: In madeDestination ein Zimmerwort (commands.js:105 ROOM_WORDS) bei lodgedAt(s, start) auf den Unterkunftsort abbilden, so wie Arch-Paket 2 das für interior schon tut. Die Ortsgleichheit über die Elternkette auf Siedlungsebene in roleBound nicht einführen, weil sie falsche Bindungen riskiert. Den .288-Ablauf als Replay-Test aufnehmen.


## B-04

**world.js applyWorld ist eine Gottfunktion von 5.438 Zeilen**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie komplexitaet · Konfidenz des Bereichs hoch

**Problem.** Eine Funktion übernimmt alles, was die Erzählung in den Weltzustand schreibt: Identität, Bewegung und Reise, Handel und Münzen, Objekte, Quests, Wissen und Fakten. Sie arbeitet über rund 175 innere Helfer und rund 83 veränderliche Closure-Variablen. Wirkungen sind nur über den gemeinsamen Closure-Zustand nachvollziehbar. Die Datei hat etwa 130 Tsd. Tokens und passt in kein Arbeitsfenster eines Agenten oder Reviewers. Jede Änderung trifft potenziell alle 166 Tests, die über applyWorld laufen.

**Belege.**

- `src/v4/world.js:394` – export function applyWorld(...) beginnt; Ende etwa Z. 5831; Datei 5.885 Zeilen / 505 KB
- `src/v4/world.js:1968-2974` – Delta-Switch mit rund 43 Fällen; zweiter Switch ab Z. 3491
- `src/v4/world.js:786, 1140, 1545-1806, 3706-3949, 4005-4498, 4692-4925, 5074-5579` – Familien: Identität (~1000 Z.), Reise (~1600), Handel (~1200), Objekte (~400), Quests/Schalter (~500)
- `deps.mjs` – world.js Fan-out 53 Module; Zyklus engine↔world↔commands↔planner↔action_input↔trade_input↔quarry

**Messung.** funcs.mjs, inner.txt, inner_sizes.txt: Zeilen- und Helferzählung. deps.mjs: Importgraph mit einem Zyklus über 33 Module um state.js und einem über 7 Module um world.js.

**Vorarbeiten.** ARCHITEKTUR_VEREINFACHUNG hatte world.js als Großmodul benannt. Seitdem ist es durch Atlas-, Reise- und Handelslogik weiter gewachsen.

**Varianten.**

- **A** (optimieren): Schrittweise: zuerst ein explizites WorldTx-Objekt (s, emit, refs, steps, rejected, …) statt Closure-Variablen. Danach Familien als eigene Module mit WorldTx-Parameter herauslösen, beginnend mit Personenidentität, dann Handel und Reise. Jeder Schritt bytegleich gegen die bestehenden Replays.
- **B** (vereinfachen): Nur die größten Familien (Handel, Reise) herausziehen und den Rest lassen.
- **C** (Alternative): Neuentwurf als Pipeline von Handlern je Delta-Art mit eigener Validierung. Hohes Risiko, und die Replay-Gleichheit wäre schwer zu halten.
- **D** (unverändert): Unverändert lassen. Jede Erweiterung vergrößert die Funktion.

**Empfehlung des Bereichs (Variante A).** Die Zerlegung mechanisch und verhaltensgleich angehen: WorldTx einführen, dann eine Familie pro Etappe. Die 166 Tests über applyWorld, replyTurnV4 und processReplyV4 sichern jede Etappe ab. Mit Personenidentität beginnen, weil B-02 und B-03 dort ansetzen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: Mit acorn (fnsize.cjs, toplevel.cjs, inner.cjs unter verify/V5-altlasten): applyWorld world.js:394-5829 = 5.436 Zeilen; Datei 5.885 Z. / 505.075 Byte; 174 innere Helfer über alle Blocktiefen, 167 auf oberster Ebene; 29 let und 62 Sammlungs-consts auf oberster Ebene; Delta-Switch 1968-2979 mit 40 case-Gruppen; zweiter Switch 3491-3534 mit nur 3 Fällen; 3.111 Zeilen in Helfern, 1.670 Zeilen direkte Anweisungen. Historie per git show: .179 3.091, .230 3.700, .281 4.340, .290 5.419, .298 5.436.

*Korrekturen:* Kleinigkeiten: 5.436 statt 5.438 Zeilen, Ende bei 5829 statt 'etwa 5831'. Der zweite Switch ist unbedeutend. 'Gottfunktion' stimmt formal. Faktisch ist es ein Modul in einer Closure: Das Problem ist der von 167 Helfern geteilte veränderliche Zustand, nicht die Zeilenzahl allein. Der Abhängigkeitszyklus (deps.mjs) wurde nicht nachgeprüft. Die Entflechtung ist bereits Teil von TECH-03 (zurückgestellt). Der .126-Plan hatte eine Neuaufteilung abgelehnt.

*Begründung der Prüfpriorität:* Ein Wartbarkeitsproblem ohne direkte Spielerwirkung. Bei einer agentenentwickelten Codebasis kostet es echt Review-Qualität (rund 126.000 Tokens). Eine eigenständige Zerlegung lohnt jetzt aber nicht: ENT-409/410 zielt auf den Rückbau von Micro-Validatoren, also zuerst Inhalt löschen, dann verschieben. Auslagern nur gekoppelt an inhaltliche Arbeit (B-02/B-03, ENT-318).

*Prüfhinweis zur Empfehlung:* Ein vorgezogenes WorldTx-Objekt für den gesamten Closure-Zustand ist selbst ein großer querschnittlicher Diff. Verhältnismäßiger: die berührte Familie mit expliziten Parametern auslagern, sobald sie inhaltlich geändert wird, beginnend mit der Personenidentität bei B-02/B-03.


## B-05

**Kompatibilitätszweige und Ruleset-1-Testbasis für nicht mehr unterstützte Kampagnen**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie altlast · Konfidenz des Bereichs mittel

**Problem.** campaignSupport lehnt alles außer V4-C, Ruleset 2, private_quests=false und Start-Build ab .132 ab. Trotzdem enthält der Code 163 Verzweigungen über rulesetOf, rund 58 ausdrücklich kommentierte Rücksichten auf ältere Kampagnen in Reducern und Weltübernahme sowie legacyMap/oldQuest für Planner plan-c0. rulesetOf fällt ohne meta.ruleset auf Ruleset 1 zurück. Die Test-Hilfe loadContent startet Kampagnen bewusst mit Ruleset 1 und einer Legacy-Welt. 107 Testdateien prüfen damit eine Konfiguration, die das Produkt ablehnt. Laut Kanon gibt es Pre-Beta keine Save-Kompatibilität zwischen Versionen. Gleichzeitig sollen historische Replays gültige Mechaniken schützen. Diese Spannung ist bisher nicht entschieden.

**Belege.**

- `src/v4/runtime.js:109-125` – CONTRACT_SINCE = '4.3.0-c.6.6.132'; campaignSupport lehnt Ruleset ≠ 2, Pfad ≠ c und private_quests ab
- `src/content.js:105-108` – LEGACY_RULESET = 1; rulesetOf liefert 1, wenn meta.ruleset fehlt
- `tests/helpers.js:21-35` – loadContent: campaign_start mit ruleset 1, Legacy-Startwerten und tests/legacy_world.json (6 Orte, 3 Fraktionen)
- `src/v4/domain.js:333-337` – quest.created berechnet clearTarget beim Falten aus dem Questtext, Kommentar „older campaign … no migration“
- `src/v4/runtime.js:1437-1441` – legacyMap/oldQuest für Planner plan-c0.*, aktuell plan-c1.0-atlas (planner.js:93)
- `src/engine.js:1471` – zweites, ungenutztes foldChat(eventLists) ohne Fehlerbehandlung neben host.js foldChat

**Messung.** grep: rulesetOf-Vergleiche in src 163, davon world.js rund 50. Kommentarformeln „older campaign/record/history … no migration“ 58×. Testdateien mit loadContent() (Legacy, Ruleset 1) 107, mit loadProductContent 400, insgesamt 640. Einschränkung: Die isC/cPath-Unterscheidung (world.js:519) bleibt auch in C-Kampagnen erreichbar, weil #-Befehle, Charaktererstellung und toter Spieler über den deterministischen Steuerkanal laufen (runtime.js:957-964). Nur die Ruleset-<2- und plan-c0-Zweige sind für unterstützte Kampagnen tot.

**Vorarbeiten.** Kanon ENT-409/410: Pre-Beta keine Kompatibilität zwischen Versionen; „Historische Replays schützen weiterhin gültige Mechaniken“. Der Widerspruch zur Ruleset-1-Testbasis wird in keinem Bericht benannt.

**Varianten.**

- **A** (optimieren): Eine Protokollepoche festlegen (etwa die heutige Untergrenze .132 oder neuer). Ruleset-<2-, plan-c0- und Reducer-Kompatibilitätszweige entfernen. Die 107 Legacy-Tests auf Produktinhalt und Ruleset 2 umstellen oder als Mechanik-Fixtures mit ausdrücklichem Ruleset-1-Status kennzeichnen.
- **B** (vereinfachen): Nur die Tests umstellen und die Zweige vorerst behalten.
- **C** (Alternative): Alte Replays einmalig in das neue Protokoll übersetzen (Migrationswerkzeug) und dann löschen.
- **D** (unverändert): Unverändert. Die Legacy-Zweige werden weiter mitgepflegt und von Tests geschützt, die das Produkt nicht spielt.

**Empfehlung des Bereichs (Variante A).** Zuerst eine Nutzerentscheidung über die Protokollepoche treffen. Danach in einem eigenen Paket entfernen: Ruleset-1-Zweige, plan-c0-Adapter, engine.js foldChat und die domain.js-Faltberechnungen aus Text. Die Testhilfe auf Ruleset 2 umstellen. Erwartete Wirkung: deutlich weniger Verzweigung in world.js und den Reducern, Tests prüfen den echten Produktpfad.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | + | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: runtime.js:103-133; content.js:105-108 (rulesetOf fällt auf 1 zurück); tests/helpers.js:28-37 und 57-60 (Game löscht bei Ruleset 1 private_quests); domain.js:314-338 (clearTarget beim Falten); runtime.js:1434-1442 legacyMap/oldQuest; engine.js:1470-1473 foldChat ohne Importeur (0 Treffer). Testzählung: 107 Dateien mit loadContent(), davon 88 ohne loadProductContent, 403 mit Produktinhalt, 640 gesamt; bestätigt. Eigene Zählung der Ruleset-Vergleiche: etwa 202 (151× '>= 2', 50× '< 2', 1× '===1'), 271 Zeilen mit rulesetOf in 36 Dateien.

*Korrekturen:* 1) ENT-409/410 sind die Architekturrichtung, nicht die Pre-Beta-Regel. Maßgeblich sind Kanon §0 und 01_ARBEITSWEISE 'Spielstände vor der Beta' (30.11.). 2) 'In keinem Bericht benannt' ist falsch: TESTKONSOLIDIERUNG/01_BESTAND_UND_PROFILE.md:73 (Kennzeichen L: alte Welt, Ruleset 1), 02_SCHUTZ_UND_ENTSCHEIDUNGEN.md ('Alte Spielstände und Übergangscode') und TECH-03 ('78/356 Testdateien berühren Altpfade'). 3) Die 'Spannung' ist in 01 bereits entschieden: Replays schützen heutige Mechaniken und begründen keine Ladepflicht für alte Saves. 4) Die Entfernung der domain.js-Faltung (clearTarget) ist riskant. TESTKONSOLIDIERUNG/02 warnt ausdrücklich, dass q.clear bei heutigen alternativen Erzeugern relevant sein kann. 5) Die Einschränkung, cPath bleibe in C-Kampagnen erreichbar, ist überzeichnet. In C laufen alle mechanisch aufgelösten Züge mit c:true (runtime.js:587, 608; native_actions.js:155). c=false haben nur Steuerzüge ohne Extraktion (Panels, #system mit system_answer runtime.js:1213, Charaktererstellung) und die erzählte Antwort nach Alarics Tod. 6) legacyMap/oldQuest bedient auch das verbindliche Batch-Replay: Alle 10 Läufe tragen plan-c0.1-Records, und laut replay.mjs:1-5 laufen Antwortfälle auf dem gespeicherten Spielerrecord.

*Begründung der Prüfpriorität:* Dublette des TECH-03-Pakets (F-02/A-04). Ihr eigenständiger Anteil (Reducer- und Weltzweige) ist korrekt beschrieben, enthält aber mit der domain.js-Faltung und dem plan-c0-Adapter gerade die riskantesten Löschkandidaten.

*Prüfhinweis zur Empfehlung:* 'Zuerst Nutzerentscheidung zur Protokollepoche' ist richtig. Die Löschliste muss aber nach Writer- und Replay-Nutzung gefiltert werden: domain.js-clearTarget und plan-c0 erst nach Prüfung bzw. Korpusentscheidung, engine.js foldChat sofort mitnehmbar.


## B-06

**Dieselbe Tatsache wird mehrfach gehalten und kann widersprüchlich werden (Status, Beruf, Vertrag, Inventar)**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket O (Orte/Identität)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie datenmodell · Konfidenz des Bereichs mittel

**Problem.** Der Status einer Entität steht als entity.status und als status-Fakt; statusOf bevorzugt den Fakt. Der Beruf steht als occupation-Fakt und in descriptors/role. Verträge stehen im Quest-Status und zusätzlich als pc-Fakten accepted_contract/completed_contract, die als Wissensträger dienen. Das Inventar wird aus objects nach sheet.inventory gespiegelt. Die Weltübernahme nimmt Fakten über Engine-eigene IDs (feat./obj./quest.) an, weil missingEntityRef nur npc./mon./loc. prüft. Im echten Lauf entstand so ein Widerspruch zwischen Mechanik und Erzählung.

**Belege.**

- `src/knowledge.js:140-144` – statusOf: Statusfakt hat Vorrang vor entity.status
- `src/v4/world.js:834-835` – missingEntityRef prüft nur ^(npc\|mon)\. und ^loc\.; ein Fakt über feat.1 wird angenommen
- `src/v4/world.js:2380-2440` – fact-Fall der Weltübernahme schreibt setFactEvents für beliebige Subjekte
- `src/v4/guild.js:52, 198` – recordFact legt accepted_contract (und completed_contract) als pc-Fakten zusätzlich zum Quest-Status an
- `src/v4/domain.js:134-143` – mirror() spiegelt pc-Objekte in sheet.inventory und item_names
- `state288.json` – features['feat.1'] status active (hard STR hazard, flooded ford), gleichzeitig Fakt f.t85.m184.d5_3.1 s=feat.1 p=status o=„flooded ford eased …“

**Messung.** Auswertung des .288-Zustands (peek.mjs/count.mjs): 25 von 26 Statusfakten stimmen mit entity.status überein, die eine Abweichung ist feat.1 mit echtem Widerspruch. 18 von 24 Berufsfakten stimmen mit descriptors/role. 20 von 21 Inventareinträgen sind Spiegel von obj.*. sheet.inventory hat 25 Lesestellen, Objekte im Besitz von pc 31. Ob der Erzähler den feat.1-Fakt in seinem Kontext sieht, wurde nicht geprüft.

**Vorarbeiten.** Die Vertragsfakten sind als Zeugenwissen bewusst eingeführt (knowledge.js:811 momentsWith, context.js:327). Das ist ein legitimer Zweck, aber eine Doppelhaltung.

**Varianten.**

- **A** (optimieren): Fakten über Engine-eigene IDs (feat./obj./quest./enc.) und mechanische Prädikate (status bei Entitäten mit Mechanikstatus) in der Weltübernahme abweisen oder in das zuständige Event übersetzen. statusOf liest für solche IDs nur das Feld.
- **B** (vereinfachen): Den Statusfakt ganz abschaffen und status ausschließlich über entity.status bzw. features führen. Den Beruf nur in descriptors halten.
- **C** (Alternative): Ein einheitliches Faktenmodell, in dem auch Mechanikfelder Fakten sind. Großer Umbau.
- **D** (unverändert): Unverändert. Seltene Widersprüche zwischen Erzählung und Mechanik bleiben möglich.

**Empfehlung des Bereichs (Variante A).** missingEntityRef um Engine-IDs erweitern bzw. eine Ownership-Regel je Präfix einführen. statusOf für Mechanikobjekte auf das Mechanikfeld festlegen. Vertragsfakten und Inventarspiegel als bewusste, abgeleitete Doppelhaltung dokumentieren und bei einem späteren Index (B-01) als abgeleitete Sicht statt als gespeicherte Kopie führen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | + | 0 | + | + | M | mittel |

**Prüfung (V3-identitaet-quests).** Geprüft: knowledge.js:140-144 statusOf: ein Statusfakt hat Vorrang. world.js:834-835 missingEntityRef prüft nur npc./mon. und loc. world.js:2380-2440 (fact-Fall): keine Sperre für feat./obj./quest. als Subjekt. guild.js:52-56 recordFact und :198 accepted_contract. domain.js:134-143 mirror. state288.json: features['feat.1'] ist status active (hard STR, cross), daneben der Fakt f.t85.m184.d5_3.1 s=feat.1 p=status o=„flooded ford eased …“. Es ist der einzige Fakt auf einer Engine-ID im ganzen Zustand. deltas.json:962ff: Es gibt eine eigene Zeile 'feature' mit status active|destroyed. grep: statusOf wird nirgends für Features aufgerufen, context.js:1357-1363 zeigt Features aus features.js.

*Korrekturen:* Echt ist nur die Lücke, dass Fakten über Engine-IDs angenommen werden. mirror() hält das Inventar im Reducer stets synchron, und die Vertragsfakten sind bewusstes Zeugenwissen. Beides kann nicht widersprüchlich werden, die Überschrift „dieselbe Tatsache mehrfach“ vermengt das mit der Lücke. „statusOf für Mechanikobjekte festlegen“ ist für Features gegenstandslos, weil statusOf für feat.* gar nicht gelesen wird. Der Widerspruch bleibt auf erzählte Fakten beschränkt, die Mechanik liest weiter features[].status.

*Begründung der Prüfpriorität:* Ein Vorkommen in 248 Records eines natürlichen Laufs. Die Folge ist eine harte Furt-Probe, nachdem die Erzählung die Furt entschärft hat. Selten und kleiner Schaden.

*Prüfhinweis zur Empfehlung:* Schmal halten: Fakten mit Subjekt feat./obj./quest./enc. abweisen (Snap mit Hinweis auf die feature-Zeile) oder in missingEntityRef aufnehmen. Den Rest (statusOf-Änderung, Doku der abgeleiteten Kopien) nicht als Arbeitspaket führen.


## B-07

**Weltgedächtnis wächst unbegrenzt, gut ein Fünftel davon sind tote namenlose Kreaturen**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket S (Speicherung)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie datenmodell · Konfidenz des Bereichs hoch

**Problem.** Außer einigen Ringpuffern wird nichts verdichtet. Getötete, namenlose Kreaturen behalten Profil, Sheet, social- und end_marks-Einträge, Fakten, Wissenseinträge und Erinnerungen. Das ist zulässig, weil Ereignisse erhalten bleiben sollen. Es verstärkt aber B-01 und belastet jeden Leser, der über alle Entitäten iteriert. Episoden speichern die Spielereingabe wörtlich (160 Zeichen) als Erinnerung.

**Belege.**

- `src/state.js:26-54` – emptyState ohne Kappung für entities/facts/memories/knowledge; Kappen nur für scene.history 16, inputs 12, carry 3
- `src/state.js:274` – socialMet wird für jede Nicht-pc-ID beim Szeneneintritt aufgerufen, auch für Kreaturen
- `src/engine.js:1416` – episode() speichert die Eingabe als memory der Art episode; context.js begrenzt nur die Nutzung (MAX_EPISODES)
- `src/engine.js:1297-1311` – perceiveAll legt je wahrnehmendem NPC knowledge.gained und memory.recorded an

**Messung.** growth.mjs: linear rund 2,05 KB Zustand je Zug; je 100 Züge etwa 53 Entitäten, 100 Fakten, 112 Erinnerungen, 100 Wissenseinträge. .288 bei Zug 91: 224.522 B, davon memories 19,1 %, entities 16,0 %, quests 13,7 %, facts 12,4 %, knowledge 8,2 %. 25 tote Kreaturen: 23 KB Entitäten, 28 Fakten (7 KB), 55 Wissenseinträge (9,1 KB), 13 Erinnerungen (9,6 KB), zusammen rund 49 KB ≈ 22 % des Zustands.

**Vorarbeiten.** LEBENDIGE_WELT 02 prüfte das Gedächtnis durch Hochzählen des Zugzählers ohne neue Einträge, also nicht als Langzeitkampagne. Fachplan F §3.7 schützt nur den Kontext, nicht den Zustand.

**Varianten.**

- **A** (optimieren): Beim Tod einer namenlosen Kreatur, die keine Quest oder Beziehung trägt, das Sheet und social/end_marks im Reducer abstreifen. Ein Leichen-Stub bleibt (id, Name, Ort, Todeszug). Fakten und Wissen über sie enden.
- **B** (vereinfachen): Leser filtern tote Kreaturen vorab über einen Index der Lebenden (zusammen mit B-01). Der Zustand bleibt gleich groß.
- **C** (Alternative): Ein periodischer Verdichtungsschritt als Event (memory.consolidated), der alte Episoden zusammenfasst.
- **D** (unverändert): Vorerst unverändert, solange B-01 die Leserkosten entschärft.

**Empfehlung des Bereichs (Variante B).** Zuerst B-01 umsetzen und dort einen Index der Lebenden mitführen. Das senkt die Kosten ohne Gedächtnisverlust. Echte Verdichtung (A/C) erst nach einer Nutzerentscheidung über bewusstes Vergessen, weil dann Erzählbezüge auf tote Gegner verloren gehen können.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | + | 0 | 0 | 0 | M | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: state.js:26–54 emptyState ohne Kappen bestätigt. state.js:274: socialMet wird beim Szeneneintritt für jede Nicht-pc-ID aufgerufen. engine.js:1405–1420: episode speichert die Eingabe wörtlich, laut Kommentar bewusst ('verbatim text beats extracted artifacts'). engine.js:1297–1311: perceiveAll betrifft nur kind 'npc', keine Kreaturen. Eigenes b07_dead.py auf state288.json: 25 tote Kreaturen (1 benannt), zusammen ≈ 50 KB = 22,3 % von 224.522 B. Das bestätigt die ≈ 22 %.

*Korrekturen:* Der Zustand wird nicht gespeichert, er existiert nur im Speicher (bei Zug 91 224 KB). Seine Größe hat für sich keine gemessene Spielwirkung. Die Kopplung an B-01 ist falsch gerichtet. Der eigentliche Hotspot (Jagdzählung in guild.js:402/427) muss tote Kreaturen bewusst durchlaufen, um Abschüsse zu zählen. Ein 'Index der Lebenden' (empfohlene Variante B) entschärft ihn daher nicht. Die Wissenseinträge über tote Kreaturen stammen nicht aus perceiveAll (das ist NPC-only).

*Begründung der Prüfpriorität:* Das Wachstum ist im ereignisbasierten Gedächtnis gewollt (Kanon: Engine als Weltgedächtnis). Es gibt keine gemessene Spielwirkung, und die empfohlene Maßnahme trifft den Kostentreiber nicht.

*Prüfhinweis zur Empfehlung:* Unverändert lassen. Falls B-01 lokal in guild.js entschärft wird, entfällt auch das indirekte Kostenargument.


## B-08

**Event-Payloads zu einem großen Teil Audit, Reducer lesen dennoch daraus**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket S (Speicherung)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie datenmodell · Konfidenz des Bereichs hoch

**Problem.** 35-46 % der Event-Bytes sind Audit (outcome.recorded allein 31 %, rund 2,3 KB je Zug), 36-46 % ganze Objekte, nur 18-19 % echte Deltas. Gleichzeitig hängen Reducer an Audit-Feldern: scene.moved liest state.last.outcome.auth.go, das outcome.recorded gesetzt hat. encounter.updated ersetzt den ganzen Kampf mit rund 7 KB je Event. Audit und Zustandsableitung sind damit nicht sauber getrennt.

**Belege.**

- `src/state.js:233-267` – scene.moved liest state.last.outcome.auth.go (Z. 237, 240)
- `src/state.js:545-554` – outcome.recorded setzt last.outcome und hint_recent und ist damit zustandswirksam
- `src/host.js:30-49` – syncSwipe kopiert den gesamten Record (inkl. Events) zusätzlich nach swipe_info

**Messung.** evpeek.mjs und evcat.mjs auf drei echten Läufen. Event-Bytes .288 gesamt 671.534. Anteile Audit / ganze Objekte / Deltas: .288 43,2/38,3/18,5 %, .287 46,2/35,7/18,1 %, .290 35,3/45,6/19,1 %; 6,0-7,4 KB je Zug. recs.mjs (.288-Datei 2.352.144 B): avereth-Record 1.232.452 B (events 673 KB, narration-Telemetrie 309 KB), swipe_info-Kopie 667 KB.

**Vorarbeiten.** BUILD_284_SPEICHERFORM: Kompaktspeicherung spart 62,8 % (persistView). Die Event-Payloads selbst wurden dabei nicht verschlankt. 277 F lehnte Snapshots im Chat zu Recht ab.

**Varianten.**

- **A** (optimieren): Die vom Reducer gelesenen Audit-Felder (auth.go u. a.) in eigene schlanke Events ziehen. encounter.updated als Teil-Delta statt Vollersetzung.
- **B** (vereinfachen): Audit aus den Events in einen separaten, nicht gefalteten Record-Teil verschieben.
- **C** (Alternative): Snapshot plus Event-Tail. Verworfen, weil gegen Kanon §2.
- **D** (unverändert): Unverändert. Die Dateigröße ist bei 90 Zügen unkritisch, der Fold bleibt billig.

**Empfehlung des Bereichs (Variante A).** Bei der nächsten Protokollepoche (B-05) die Reducer-Abhängigkeit von outcome.recorded lösen. Bis dahin keine Payload-Umbauten nur der Größe wegen; Speicher- und Zeitfragen liegen bei Bereich E.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | 0 | 0 | + | + | M | mittel |

**Prüfung (V2-performance-speicher).** Geprüft: state.js:233–241: scene.moved liest state.last.outcome.auth.go. state.js:543–553: outcome.recorded steht unter dem Kommentar '// audit only', setzt aber last.outcome und hint_recent. Zusätzlich liest domain.js:426 last.outcome.c. host.js:44–47 syncSwipe kopiert den ganzen extra-Block nach swipe_info. Eigene Zählung in User30: 671.534 Event-Bytes, davon outcome.recorded 31,3 % (≈ 2,1 KB je Spielerzug), encounter.updated 4,3 %. In User30 steht scene.moved in den Antwort-Records und liest damit bewusst das outcome des vorangehenden Spielerzugs. swipe_info macht 28,9 % der Datei aus (eigenes ctx_share.py).

*Korrekturen:* Die Kopplung ist gewollt (der #go-Zug des Spielers wirkt auf das scene.moved der folgenden Antwort) und beim Falten deterministisch. Einen Fehler belegt der Befund nicht. Fachlich falsch ist nur der Kommentar 'audit only'. encounter.updated ist mit 28,8 KB (4,3 %) in User30 kein nennenswerter Größentreiber, trotz ≈ 7 KB je Einzelereignis.

*Begründung der Prüfpriorität:* Die Größenfrage ist durch E-01 abgedeckt und für sich kosmetisch. Die Kopplung funktioniert. Neue schlanke Ereignistypen hinzuzufügen hieße mehr Reducerfälle, also mehr statt weniger Komplexität.

*Prüfhinweis zur Empfehlung:* Höchstens den irreführenden Kommentar 'audit only' (state.js:543) korrigieren und die Abhängigkeit dokumentieren. Keine neuen Ereignistypen, kein Payload-Umbau.


## B-09

**Statische Weltdaten in sechs Quellen, verbunden über Namensgleichheit**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket O (Orte/Identität)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie datenmodell · Konfidenz des Bereichs hoch

**Problem.** Die Welt kommt aus content/lore.json (8 Orte, 6 Fraktionen, 3 Dungeons), dem generierten Atlas geography_data.js (1495 Einträge, aus 58 MB UI-Platten unter src/ui erzeugt), habitats.js, regional_dungeons.js und quests/reach_data.js. Seed-Orte ohne atlas-Feld werden über den Namen an den Atlas gebunden. seedPlaces erzeugt in jedem Reich eine Gildenhalle mit identischem Namen. Die Engine hängt damit an Daten, die im UI-Baum liegen.

**Belege.**

- `src/v4/geography.js:25-33` – fixedAddress: Seed-Orte (by==='content') per Namensgleichheit (names.get(key(p.name))) und only() an den Atlas gebunden
- `src/v4/domain.js:1001-1032` – seedPlaces erzeugt Reiche, Siedlungen, Umland, Gildenhallen mit überall gleichem HALL_NAME, Dungeons und Start
- `tools/atlas/README.md` – sagt „Keine Kartenkennung in den Spielstand schreiben“, world.js schreibt seit Commit 8a967050 atlas in place.created

**Messung.** atlasjoin.mjs: Die Namensbindung trifft 16 von 16 Inhaltsorten eindeutig. Von 42 Atlasstädten stehen 8 in lore.json. .288-Kampagne: 0 von 44 Orten mit atlas-Feld (älter als der Atlas). Zwei gleichnamige „Adventurers' Guild hall“ je Reich im Zustand. Plattenverzeichnis 58 MB, 229 Dateien.

**Varianten.**

- **A** (optimieren): Atlas-IDs explizit in lore.json eintragen und seedPlaces setzt atlas direkt. Die Namensbindung entfällt.
- **B** (vereinfachen): Seed vollständig aus dem Atlas erzeugen; lore.json nur noch für Fraktionen und Erzähltexte.
- **C** (Alternative): Eine gemeinsame Weltdatenbank (JSON) außerhalb von src/ui als Quelle für Atlas, Habitats und Dungeons.
- **D** (unverändert): Unverändert. Die Bindung funktioniert heute eindeutig.

**Empfehlung des Bereichs (Variante A).** Atlas-IDs explizit an die Inhaltsorte schreiben (kleiner Schritt, entfernt eine Namensheuristik). Die README des Atlas korrigieren. Die Platzierung der Quelldaten unter src/ui mit Bereich UI klären.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | + | + | S | niedrig |

**Prüfung (V3-identitaet-quests).** Geprüft: geography.js:25-33 fixedAddress: Namensbindung nur für by==='content' bei settlement oder dungeon.real, über only(). domain.js:1001-1032 seedPlaces und domain.js:41 HALL_NAME. tools/atlas/world.mjs erzeugt geography_data.js offline aus src/ui/stage/world/plates und den Forschungsdaten. Zur Laufzeit liest die Engine keine Plattendaten. atlasjoin.mjs erneut ausgeführt: 16 von 16 Inhaltsorte eindeutig, 44 von 44 Orte mit Atlasumgebung. tools/atlas/README.md (Commit 2d6d393d) liegt sechs Commits vor 8a967050, der atlas in place.created schreibt.

*Korrekturen:* „Die Engine hängt an Daten im UI-Baum“ gilt nur für die Erzeugung, nicht zur Laufzeit. Die README-Regel „Keine Kartenkennung in den Spielstand schreiben“ steht im Absatz über projection.js (UI) und ist nur sprachlich veraltet. Gildenhallen gibt es je Siedlung mit Zweigstelle, nicht je Reich. Die Namensbindung trifft auf statischem, versioniertem Inhalt deterministisch 16 von 16 und ist nicht fragil. Für Altkampagnen (in .288 haben 0 von 44 Orten ein atlas-Feld) bliebe der Rückfall ohnehin nötig, außer man liest die Atlas-ID aus content statt aus dem Zustand.

*Begründung der Prüfpriorität:* Kein beobachteter oder plausibler Spielfehler. Inhalt und Atlas werden gemeinsam erzeugt, und ein Test kann die Eindeutigkeit absichern.

*Prüfhinweis zur Empfehlung:* Lassen. Höchstens die Atlas-README beim nächsten Atlasstand umformulieren.


## B-10

**Event-Schema und Datenmodell-Doku weichen stark vom Code ab**

- Priorität: Bereich P4 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: ja · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** schemas/event.schema.json nennt 43 Eventtypen und wird von keinem Code gelesen. docs/DATENMODELL.md nennt 42. Die Reducer behandeln 124 case-Typen. Wer die Doku liest, bekommt ein falsches Bild vom Weltmodell.

**Belege.**

- `schemas/event.schema.json` – enum mit 43 Typen, zuletzt 2026-09-23 geändert, keine Referenz im Code
- `docs/DATENMODELL.md` – 42 Typen beschrieben
- `src/state.js, src/v4/domain.js:60-80, living.js, anchors.js` – 124 case-Typen in den Reducern

**Messung.** grep über Reducer-case-Labels gegenüber Schema-enum und Dokumentation.

**Varianten.**

- **A** (optimieren): Schema und Doku aus den Reducern generieren (Liste der case-Labels plus Kurzbeschreibung).
- **B** (vereinfachen): Schema löschen und DATENMODELL.md auf eine Übersicht nach Reducer-Datei reduzieren.
- **D** (unverändert): Unverändert.

**Empfehlung des Bereichs (Variante B).** Das ungenutzte Schema entfernen und in DATENMODELL.md eine aus dem Code erzeugte Typenliste je Reducer pflegen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | + | + | S | niedrig |

**Prüfung (V3-identitaet-quests).** Geprüft: schemas/event.schema.json: enum mit 43 Typen. Kein Code oder Test liest die Datei: tests/unit/content.test.js:10 FILES enthält 'event' nicht, grep auf 'schemas/' in src, tools und tests findet nur Inhaltsschemas. docs/DATENMODELL.md:95 „Event-Katalog (42 Typen; schemas/event.schema.json)“, zuletzt 2026-12-06 geändert. Distinkte case-Labels in state.js, domain.js, living.js und anchors.js: 125 (Befund: 124). docs/README.md:14 führt DATENMODELL.md als Referenz für Ereignisse, Zustand und Fold.

*Korrekturen:* Zusätzlich behauptet src/validate.js:12, Ereignisse würden gegen schemas/ geprüft. Das stimmt nicht. Die Zahl 124 gegenüber 125 ist eine unwesentliche Zählabweichung.

*Begründung der Prüfpriorität:* Die Spielwirkung ist null. Die Entwicklung läuft aber über KI-Agenten, die docs/README.md als Einstieg lesen, und ein Katalog mit 42 von 125 Typen führt sie in die Irre. Der Aufwand ist sehr klein. P4 („keine Änderung“) widerspricht der eigenen Empfehlung des Befunds.

*Prüfhinweis zur Empfehlung:* Variante B: das ungenutzte Schema löschen, den Kommentar in validate.js:12 korrigieren und in DATENMODELL.md eine aus den case-Labels erzeugte Liste je Reducer einfügen. Keine Kurzbeschreibungen pflegen.


## B-11

**Voll-Fold je autoritativem Schritt bewusst beibehalten**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: ja · Kategorie performance · Konfidenz des Bereichs hoch

**Problem.** Jeder autoritative Schritt faltet von emptyState neu, mehrfach je Zug. Das sieht nach Verschwendung aus, ist aber beim gemessenen linearen Wachstum billig und die einfachste Garantie für Swipe-, Edit- und Reload-Korrektheit.

**Belege.**

- `src/v4/runtime.js:931, 950, 1078, 1095, 1197, 1241, 1345, 1363, 1494, 1565, 1654` – foldChat-Aufrufe in prepareGeneration, processReply, extractionRequest, runExtraction, applyExtraction, reopenExtraction, restoreEditedView
- `src/host.js:179-228` – foldChat startet bei emptyState oder einem übergebenen Startzustand; nur die UI-Projektion nutzt Startpunkte

**Messung.** foldtime.mjs (9 Läufe, Node v22, 4 Kerne, Last 0,2-0,6): Voll-Fold von 91 Zügen kalt 20,5 ms, Median 8,3 ms. Aufgezeichnete turnPerf-Werte: im Median ein Fold in prepare mit 5 ms, späte Züge 7-9 ms.

**Vorarbeiten.** Fachplan F §8 F6 plant einen inkrementellen Fold erst ab 25 % Engine-Anteil bei 2.500 Nachrichten. Die Messung stützt diese Schwelle.

**Varianten.**

- **A** (optimieren): In-Memory-Stützpunkt (letzter Fold plus Stempel) für den autoritativen Pfad nach Fachplan F6.
- **C** (Alternative): Persistierte Snapshots. Verworfen (Kanon §2).
- **D** (unverändert): Unverändert lassen; die Kosten der Leser (B-01) sind das eigentliche Langzeitproblem.

**Empfehlung des Bereichs (Variante D).** Nicht umbauen. Zeitmessung bei langen Läufen bleibt Aufgabe von Bereich E. Zuerst B-01 umsetzen, weil dort die quadratischen Kosten liegen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: Die foldChat-Aufrufe in runtime.js an allen genannten Zeilen per grep bestätigt. host.js:179–184: Startpunkt nur für die UI-Projektion. Eigene Foldzeit (foldtime.mjs, 15 Läufe): User30 Median 7,5 ms, min 6,0 ms (Befund: Median 8,3 ms).

*Korrekturen:* Die Schlussbemerkung 'Zuerst B-01 umsetzen, weil dort die quadratischen Kosten liegen' ist zu stark. B-01 ist bei realistischen Längen ebenfalls nicht dringlich (P3).

*Begründung der Prüfpriorität:* Der volle Fold ist billig und die einfachste Garantie für Swipe, Edit und Reload. Keine Änderung nötig.

*Prüfhinweis zur Empfehlung:* Inhaltlich identisch mit E-04 (Variante D) und H-05 (Fold-Kosten); im Bericht zusammenführen.

