# Avereth .279 – unabhängiger technischer Code-Review der Builds .276–.279 (Fable)

**30.11.2026 · Prüfgegenstand: Produkt [`fd1772a7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd1772a7dabb2306cfef8a54289b01ce8c55943a) (.279) am Branch-Kopf [`646f13ad`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/646f13adcafbf5def13910b7bd7e919457953be3) von `experiment/211-openrouter-helper-single-runner` · Vergleichsbasis: .275 (`588de253`), der Stand des [früheren Fable-Reviews](AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md).**

Auftrag: unabhängiger technischer Code-Review der Produktentwicklung seit .275. Schwerpunkt ist die Implementierungsqualität. Keine Produktänderung, keine Kanonänderung, kein neuer Branch im ursprünglichen Review. **Nach GPT-Gegenreview am 01.12.2026: Nutzerentscheidungen und Registerübernahme bestätigt (§9).** Forschung F und I und der frühere Architekturaudit werden nicht wiederholt. [Belege und Proben](AVERETH_279_FABLE_CODE_REVIEW/README.md).

Einordnung jedes Befunds:

- **[kurzfristig]** notwendige Korrektur vor oder mit dem nächsten Build
- **[später]** sinnvolle spätere Verbesserung
- **[Fachplan]** bereits durch einen Fachplan oder eine bestätigte Entscheidung abgedeckt
- **[Besitzstand]** gut gelöst, unverändert lassen

---

## 0. Ergebnis in Kürze

1. **Die Kernmechanik der vier Builds ist sauber gebaut.** Kampfgeometrie, Zielwahl nach Reichweite, gemeinsame Geschichte, PULSE-Fenster vor den abhängigen Schritten und der Klickschutz sind klein, deterministisch und an einer Stelle entschieden (§2). Die 153 gezielten Tests der Builds .276–.279 laufen am festen Commit grün.
2. **Neunzehn Fehler sind am festen Commit reproduziert** (§3). Keiner macht einen Spielstand unlesbar. Vier betreffen den Reisehalt und sollten vor User23 behoben werden, weil sie bei jedem PULSE-Halt auftreten können:
   - Ein korrekt gemeldeter Halt verliert die Gefahrengruppe und erzeugt eine falsche Korrektur (Regression seit .278).
   - Nach einem Halt gibt es keine fortsetzbare Reise.
   - Ein lokaler Schritt vor der Etappe bucht den Halt am Abreiseort.
   - Die Verborgenheit einer „unseen“-Gruppe wird nie aufgehoben.
3. **Die Namensregeln lecken an drei Stellen**, weil Alarics Nachname „Red“ auch ein Farbwort ist und „seine eigenen Worte“ als bloßes Vorkommen des Namens in der Spielernachricht gelesen wird.
4. **Der wichtigste Strukturbefund:** .278 und .279 haben 18 neue benannte Wort- und Satzmuster eingeführt (196 → 214), die Erzählerprosa oder Spielertext ein zweites Mal lesen. Sieben der neunzehn Fehler entstehen genau dort. Die Engine hat dafür bereits zwei bessere Wege: ein typisiertes Feld vom Planner oder Extractor, und ein wörtliches Belegzitat, das nur auf Vorkommen geprüft wird (§4).
5. **Kampflinie:** Positionen und Bänder kommen korrekt und ausschließlich aus der Engine. Die Anzeige ist aber eine zweite Bedienfläche geworden: Sie ist höher als die Zieltabelle darunter, wiederholt Namen und HP, verschwindet unter 440 px ganz und existiert nur in Kämpfen mit Begleitern. Eine einzeilige Positionsleiste ohne HP löst alle vier Punkte (§6).
6. **Taktikanfrage:** Sie ruft das Hilfsmodell auch dann, wenn die Abrede dem Spieler die taktische Führung gibt, übergibt keine Kampflage und schreibt ein deutsches UI-Etikett in den englischen Erzählerblock.

---

## 1. Prüfumfang und Methode

| | |
|---|---|
| Fester Commit | `646f13ad`; gegenüber dem Produkt `fd1772a7` nur Prüfwerkzeuge. Remote-HEADs bei Beginn und vor der Veröffentlichung geprüft: Der Entwicklungsbranch stand beide Male auf `646f13ad`, ein abschließender Diffabgleich war nicht nötig. |
| Gelesen | Arbeitsweise, Projektstand, Kanon (gezielt), früherer Fable-Review, Abnahmebericht .279, Forschung F §4 und §7. Produktdiff .275 → .279 (53 Dateien, +2.244/−396 Zeilen) und die geänderten Funktionen mit ihren Aufrufern im heutigen Stand. |
| Selbst gelesen (.279) | `party_line.js`, `combat.js` (Angriff, Gegnerzug, Zielwahl), `ui/model/combat_line.js`, `ui/model/tactic_ask.js`, `hud.js`, `action_composer.js`, `party.js`, `v4/party_actions.js`, `knowledge.js` (Namensquellen, gemeinsame Geschichte), `v4/extract.js`, `v4/world.js` (Lernen, Halt, Ankunft), `engine.js` (Kampfdatensatz), `ui/view/guard.js`. |
| Drei parallele Teilprüfungen | .278 Reise und PULSE; .277–.279 Namen, Identität, gemeinsame Geschichte; .276/.277 UI und Party. Jeder dort gemeldete Fehler wurde von mir am festen Commit erneut ausgeführt und im Code nachgelesen, bevor er hier steht. |
| Ausgeführt | 153 gezielte Tests (`k279_*`, `b278_*`, `c278_npc`, `r277_*`, `tests/ui/r27*`): 153/153. Rund 35 kleine Proben über die Produktpfade (Harness, Originalchat User22). Ein statisches Rendering des Kampf-HUD in zwei Breiten. Vergleichsläufe gegen .277 und .278 für den Reisehalt. |
| Nicht ausgeführt | Vollständige Node-Suite, Replay-Korpus, SillyTavern-Smokes, Kampagnen, Langzeitmessungen, Providerrequests. |
| Grenzen | Zwei UI-Punkte (§6.3, als „nicht im Browser geprüft“ markiert) sind nur mit einem DOM-Nachbau oder aus dem Code belegt. Die Proben verwenden gebaute Extractor-Antworten. Wie oft ein echtes Modell die jeweilige Form liefert, zeigen sie nicht; wo natürliche Belege vorliegen, sind sie genannt. Aus dem Dungeon heraus (Fallen am gehaltenen Weg) wurde nicht geprüft. |

---

## 2. Besonders gut gelöst [Besitzstand]

| | Was | Warum es als Muster taugt |
|---|---|---|
| G1 | **Eine Kampfgeometrie** (`src/party_line.js`, 89 Zeilen): `enc.line.x` ist die einzige gespeicherte Position, `lineBand` die einzige Bandrechnung, `current.band` nur eine Projektion. | Engine, HUD-Modell und Aktionsentwurf lesen denselben Wert. Die neue Linienanzeige konnte ohne eigene Distanzrechnung gebaut werden. |
| G2 | **Zielwahl nach Reichweite** (`combat.js:1110` `reachesThisTurn`, `party_line.js:62` `lineTarget`): Die Reichweite ist ein Trockenlauf der echten Angriffsprüfung (`attackAction … validateOnly`), kein zweites Reichweitenmodell. `lineTarget` bekommt sie als Funktion gereicht. | 33 Zeilen Diff, keine Würfel, keine Ressource, nichts bewegt. Derselbe Trockenlauf dient schon der Vorschau des Spielers. Künftige Regeln (Sprint, Bindung) wirken automatisch auf die Zielwahl. |
| G3 | **Gemeinsame Geschichte als reine Projektion** (`knowledge.js:434` `sharedHistory`): kein eigener Speicher, an die Sicht gebunden (`viewer`), aus Erinnerungen, Party-Spannen und dem Kampfdatensatz der Engine abgeleitet. `fate_at`/`when` sind additive Felder; alte Datensätze lesen wie zuvor. | Swipe, Edit und Neufalten sind ohne Zusatzarbeit korrekt. Keine zweite Zustandsbank (Kanon §10). |
| G4 | **PULSE entscheidet sein Fenster vor den abhängigen Schritten** (`pulse.js` `pulseClaimLeg`/`pulseReleaseLeg`). | Nichts wird gebucht und zurückgenommen. Ziehungen hängen an `seed|turn|tag`, die Wachprüfung ist ein aufgezeichnetes Ereignis, es gibt keinen veränderlichen Modulzustand. |
| G5 | **Enger Leser vor der Schemaprüfung** (`extract.js:600` `readAsMeant`): zwei wiederkehrende, eindeutige Versehen des Extractors werden gelesen, wie sie gemeint sind. | Kein Repair-Aufruf, keine allgemeine Lockerung, zwei benannte Fälle mit Originalbeleg. |
| G6 | **Klick- und Tastenschutz** (`ui/view/guard.js`): `clickGuard` ist rein, Zeit und Tasten werden hineingereicht; ein Schutz für den ganzen Aktionsbereich. | Ohne Browser testbar. Neue Flächen (auch die Linienfiguren) sind automatisch geschützt. |
| G7 | **Modell und Ansicht getrennt** (`ui/model/combat_line.js`, `tactic_ask.js`): Die Ansicht zeichnet Werte, die das Modell aus dem Zustand liefert. | Die Tests prüfen das Modell am Originalstand User22. |
| G8 | **Namenswissen als gewöhnliches Wissen** (`knowledge.js` `pcNamesKnown`, `pcNameEvents`): drei Fakten hinter einer Abfrage, idempotent gegen bereits vorgemerkte Ereignisse, jede Ablehnung trägt ihren Grund. | Die Datenhaltung ist richtig; die Fehler in §3 liegen in der Erkennung davor. |
| G9 | **Eine Anteilseinordnung für Arbeit, Anwartschaft und Abrechnung** (`party_rewards.js` `feeAgreement`, .277). Die Rundung erhält jede Münze (Auszahlung 53 ergibt 11+10+11+11+10); eine zweite Abrechnung zahlt nichts. | Die Ausnahme F18 liegt in einem Filter daneben, nicht in der Einordnung. |
| G10 | **Eine Eintrittsgruppe** (`living.js` `entryGroup`, .277): eine Zählung an acht Aufrufstellen. Heimlichkeit schließt die eigene Gruppe durchgehend aus (Probe, Kontext, Erinnerungen, Namenshören). | |
| G11 | **Rot/Grün am Original:** Die neuen Tests spielen die User22-Züge mit den originalen Extractor-Antworten durch den Produktpfad. | Deutlich aussagekräftiger als gebaute Fälle. |
| G12 | **Promptgröße begrenzt:** Karte 200, Kurzform 80 Zeichen, eigener Rahmen für KNOWN PEOPLE, Diagnose nennt Verdrängtes. .279 braucht keinen zusätzlichen Modellaufruf. | |

---

## 3. Bestätigte Fehler

Alle Fehler sind am festen Commit mit einer Probe reproduziert. „Seit“ nennt den Build, der das Verhalten eingeführt hat.

### 3.1 Reise und PULSE

**F1 – Ein korrekt gemeldeter Halt verliert die Gefahrengruppe und erzeugt eine falsche Korrektur. [kurzfristig] · seit .278 (Regression gegen .277)**

- **Stelle:** `src/v4/world.js:1458–1473`.
- **Ablauf:** PULSE hält die Etappe. Der Extractor meldet den Halt, wie seine eigene Regel es verlangt („report that actual stop“, `extract.js:762`), als `arrive` an der Reichsstraße und danach den Anführer der Gruppe als `person.new`.
- **Wirkung:**
  - Die Ankunft wird als `road_halt` abgelehnt.
  - Die neue Person wird als `scene_context` abgelehnt; in der Szene steht nur Alaric.
  - Der Erzähler bekommt im nächsten Zug „Alaric did not reach Mossback Warrens …“, obwohl die Antwort das nie behauptet hat.
  - Meldet der Extractor die Person zuerst, bleibt sie erhalten, die falsche Korrektur aber auch.
- **Ursache:** `halted = (haltNew && usableRoad) || …` kennt keine Ausnahme für den Straßenort selbst; `stopBooked !== roadWindow` macht aus dem Halt eine Ablehnung.
- **Empfehlung:** Eine Ankunft, die auf das Straßenfenster oder den gebuchten Haltepunkt auflöst, ist der Halt (`travel ok`). `staying` auf beide Teile der Bedingung anwenden.
- **Beleg:** `reise/p6_arrive_road.mjs`; auf .277 keine Ablehnung, auf .278 und .279 wie beschrieben.

**F2 – Nach einem Halt oder einem Unterwegs-Ereignis ohne Ankunft gibt es keine fortsetzbare Reise. [kurzfristig] · seit .278**

- **Stelle:** `src/v4/commands.js:893, 939`; das Reiseziel wird nur gesetzt, wenn `goSetsGoal` zutrifft (`intents.js:71`).
- **Wirkung:** Auf der Etappe Gildenhalle → Warrens bleibt nach dem Halt keine aktive Absicht. „I continue“ endet mit „NOTHING TO DEPART ON“. Der Spieler muss das Ziel neu nennen.
- **Empfehlung:** Für jede gehaltene oder unvollendete Etappe mit bekanntem Ziel das Ziel „erreiche X“ setzen.
- **Beleg:** `reise/p4_resume.mjs`.

**F3 – Ein lokaler Schritt vor der Etappe bucht den Halt am Abreiseort. [kurzfristig] · seit .181, von B1 nicht behoben**

- **Stelle:** `src/v4/world.js:1200–1213, 1252, 1283`.
- **Ablauf:** „Ich gehe in die Gildenhalle, dann breche ich zu den Warrens auf“, PULSE hält die zweite Etappe.
- **Wirkung:** Alaric und der Bandit stehen in der Gildenhalle; `pulse.outcome.stop` ist leer. Die Korrektur lautet „He is on the road (Adventurers' Guild hall, Ashbridge)“. Bei einem Unterwegs-Ereignis wird der Neuankömmling in der Halle gebucht.
- **Ursache:** Das Straßenfenster liest das erste GO der Nachricht, und beide Buchungsfunktionen verlangen `s.scene.at === startAt`. Der Halt gehört aber dem GO mit `go.halt`.
- **Empfehlung:** Fenster und Startpunkt aus dem gehaltenen GO ableiten.
- **Beleg:** `reise/p1_local_then_leg.mjs`.

**F4 – Die Verborgenheit einer „unseen“-Gruppe wird nie aufgehoben. [kurzfristig] · seit .278**

- **Stelle:** gesetzt in `src/v4/world.js:552`, zurückgesetzt nur beim Szenenwechsel (`src/state.js:186`).
- **Wirkung:** Wölfe, die in einem unterbrochenen Schlaf als `unseen` gemeldet wurden und nicht angreifen, bleiben über drei weitere Züge am Feuer verborgen. Ihr Angriff im vierten Zug ist noch ein Hinterhalt (`encounter.ambush = true`). Bis dahin fehlen sie in den sichtbaren Bedrohungen (`display.js:251`) und den Flächenzielen (`scene_handles.js:217`).
- **Empfehlung:** Die Verborgenheit an die Antwort oder den Zug binden und aufheben, wenn kein Kampf begann. Das gilt unabhängig von der noch offenen Nutzerentscheidung zum Merkmal `unseen`.
- **Beleg:** `reise/p5_stale_concealed.mjs`.

**F5 – Die Wegwörter-Prüfung von .279 stellt den Neuankömmling wieder an den Abreiseort. [kurzfristig] · seit .279 (GPT-278-02)**

- **Stelle:** `src/v4/world.js:300–316, 1277` (`toldOnTheWay`).
- **Wirkung:** „Halfway there, a peddler … hails him“ und „Alaric sets out. Before the first mile is done he reaches for his waterskin. A peddler …“ buchen den Händler in der Gildenhalle. Nur der Satz mit „road“ wirkt. Im zweiten Fall liest die Liste `ARRIVING` „reaches for“ als Ankunft.
- **Bewertung:** Das ist der Mangel, den B1 beheben sollte (ENT-57), jetzt abhängig vom Wortlaut. Der Abnahmebericht nennt die Grenze als Beobachtungspunkt 5; die Probe zeigt, dass schon gewöhnliche Sätze sie auslösen.
- **Empfehlung:** Nach der Reihenfolge der Deltas relativ zur Ankunft der Etappe und nach dem `scene`-Feld des Extractors entscheiden, nicht nach englischen Wegwörtern.
- **Beleg:** `reise/p7_told_on_way.mjs`.

**F6 – Gewöhnliche Straßennamen gelten als Gebäude und damit als sichere Unterkunft. [später]**

- **Stelle:** `src/v4/settlement.js:35, 58` (Namensrückfall in `townExposure`).
- **Wirkung:** „Temple Square“, „Chapel Street“, „Mill Lane“, „Keep Gate“, „Stable Yard“ und das Beispiel des Codes selbst, „the Tannery Rows“, ergeben `inside`: sichere Rast, Gedränge 0. „Bishop's Square“, „Mushroom Green“ und „Marshall's Yard“ ebenso, weil die Endungsliste „shop“, „room“ und „hall“ im Wortinneren findet.
- **Reichweite:** nur, wenn der Ort ohne `arrive.open` entstand.
- **Empfehlung:** Nach dem Kopfnomen einordnen (letztes Wort vor einer Präposition).
- **Beleg:** `reise/p2_town_names.mjs`.

**F7 – Ob ein folgender Begleiter eine Etappe mitgeht, hängt vom Extractor ab. [später] · vorbestehend**

- **Stelle:** `src/v4/commands.js:845–849, 866–877`; `world.js:1244–1249`.
- **Wirkung:** Auf einer Etappe Stadt → bekannter Ort in der Wildnis bleibt ein folgender Begleiter bei Halt, Unterwegs-Ereignis und ruhiger Ankunft in der Halle, wenn der Extractor kein `with` meldet. Auf einer Straßenetappe geht er mit.
- **Ursache:** Drei Mechanismen entscheiden (`go.with/along`, `go.followers`, `expected.with`).
- **Empfehlung:** Eine Regel: Wer folgt und anwesend ist, geht mit, außer Alaric geht ausdrücklich allein.
- **Beleg:** `reise/p3_follower_leg.mjs`.

### 3.2 Namen, Identität, NPC-Kontinuität

**F8 – „Seine eigenen Worte“ heißt: Der Name kommt irgendwo in der Spielernachricht vor. [kurzfristig] · seit .279 (K1.1)**

- **Stelle:** `src/knowledge.js:333–334, 346` (`namedIn(input)`).
- **Wirkung:** Bei gleicher Antwort und gleichem Lern-Delta lernt der Holzfäller den Namen nicht, wenn der Spieler „I wait …“ schreibt. Er lernt ihn mit `told:pc`, wenn der Spieler in dritter Person schreibt („Alaric waits by the counter …“), den Namen nur denkt (`*nobody needs to know I am Alaric*`) oder die Nennung ausdrücklich verweigert.
- **Ursache:** Zwei Prüfer entscheiden dieselbe Frage verschieden. `engine.js:1127` (`discloseName`) ist streng (Vorstellungsformel, Gedanken ausgenommen, Adressat), `pcNameSourceCheck` zählt jedes Vorkommen.
- **Empfehlung:** Eine Funktion `pcSaysName(input)` (welcher Namensteil, gesprochen oder gedacht, an wen), die beide Pfade benutzen.
- **Beleg:** `namen/p1_thirdperson.mjs`.

**F9 – Der Nachname „Red“ wird als Farbwort gelesen. [kurzfristig] · seit .277**

- **Stelle:** `src/delta.js:634–640`; `src/knowledge.js:173–179, 197`.
- **Wirkung:** Spieler: „I pull my red scarf tighter …“. Der Extractor meldet korrekt, dass die Schreiberin die Farbe des Schals sieht (`o: "red"`). Danach kennt sie Alarics Nachnamen; ihre Karte zeigt „knows him by name (Alaric Red)“.
- **Ursache:** Jeder Fakt über Alaric, dessen Wert ein Namensteil ist, gilt als Namenslernen. Der Vergleich ignoriert Groß- und Kleinschreibung.
- **Empfehlung:** Namen mit Großschreibung vergleichen und die Brücke in `delta.js:634` auf namensartige Prädikate begrenzen (`registered_name`, Unterschrift).
- **Beleg:** `namen/p7_red.mjs`.

**F10 – Der Nachname leckt über den Erinnerungstext. [kurzfristig] · seit .277**

- **Stelle:** `src/delta.js:685`; Ausgabe in `knowledge.js:538–550` (`memoryText`).
- **Wirkung:** „Alaric Red argued …“ wird als „{pc} Red argued …“ gespeichert. Wer nur „Alaric“ kennt, bekommt „Alaric Red argued …“; wer keinen Namen kennt, „the stranger Red argued …“.
- **Empfehlung:** Zuerst den vollen Namen durch `{pc}` ersetzen, dann den Rufnamen.
- **Beleg:** `namen/p2_memory_surname.mjs`.

**F11 – Der Rollenschutz speichert Tätigkeiten des Augenblicks als dauerhafte Fakten. [kurzfristig, klein] · seit .278 (C-0)**

- **Stelle:** `src/v4/world.js:176–189, 1878` (`roleReading`).
- **Wirkung:** Drei Meldungen ergeben drei gleichzeitig gültige `doing`-Fakten, die fünf Spieltage später noch abgerufen werden („the woodcutter doing sweeping the hall floor“). Echte Rollen werden falsch abgelegt: „Guild clerk on the night desk tonight“ als Tätigkeit, „blacksmith, once a soldier“ und „retired ferryman“ als Erfahrung. Eine Person ohne Rolle bekommt dann keine.
- **Empfehlung:** `doing` nicht speichern oder an die Szene binden; bei gemischten Formulierungen den Rollenteil behalten.
- **Beleg:** `namen/p11_doing.mjs`, `namen/p6_role_request.mjs`.

**F12 – Der Treffpunktschutz wird von seiner eigenen Wortliste ausgehebelt. [später] · seit .278 (C-0)**

- **Stelle:** `src/threads.js:119, 205–218` (`CHANGE`).
- **Wirkung:** „he has not moved from the Guild hall“, „has not changed his mind“ und „not at all pleased“ ersetzen Text und Treffpunkt der Bitte. Eine echte Änderung ohne Signalwort („wants to meet at the mill at midnight“) wird übergangen.
- **Empfehlung:** Ein ausdrückliches Feld `changed` vom Extractor statt der Wortliste.
- **Beleg:** `namen/p6_role_request.mjs`.

**F13 – Die erste Meldung eines unbekannten Ortes wird zweimal gebucht. [kurzfristig, klein] · seit .277**

- **Stelle:** `src/v4/known.js:43–44`. Zwischen den beiden `if` fehlt ein `else`; das erste setzt `known` auf `reported`, das zweite trifft dann ebenfalls.
- **Wirkung:** Zwei `place.updated`-Ereignisse, zwei gleiche Quellen am Ort.
- **Beleg:** `namen/p9_place_report.mjs`.

### 3.3 Party, Kampf, Taktik

**F14 – Die Erkennung „nicht buchbarer Anteil“ lehnt gültige Angebote ab. [kurzfristig] · seit .279 (K2.1)**

- **Stelle:** `src/party.js:38–52` (`UNSUPPORTED_SHARE`), angewandt in `partyDecision` bei Angebot (`:278`) und Annahme (`:301`).
- **Wirkung:** „I'm 100 percent with you. Half the pay and I fight with you“ und „Give me a quarter of an hour to fetch my gear. Ten copper and I fight with you“ werden als `party_share` abgelehnt. Erzähler und Zugkarte erfahren, „a quarter of“ sei ein nicht buchbarer Anteil. Ein offenes Angebot, dessen gespeicherter Text ein solches Wort enthält, kann nie angenommen werden.
- **Ursache:** Die Muster prüfen Zahlen, Prozente, Zahlenpaare und Bruchwörter im ganzen Satz, ohne Bezug zu einem Anteil.
- **Empfehlung:** Das Muster nur werten, wenn im selben Teilsatz ein Anteilswort steht (share, split, cut, take, payout, for me/you), oder nur das vom Extractor zitierte Angebot prüfen.
- **Beleg:** `probe_share.mjs`.

**F15 – Die Antwort auf eine Taktikanfrage steht mit deutschem UI-Etikett im englischen Erzählerblock. [kurzfristig, klein] · seit .275, durch .279 verlängert**

- **Stelle:** `src/v4/party_actions.js:118–119` baut die Zeile aus `option.label`; `runtime.js:940` legt sie in `outcome.party_answer`; `context.js:507` gibt sie dem Erzähler.
- **Wirkung:** Der Erzähler liest „Dole agreed: Person schützen · Alaric (greift an, wer diese Person trifft; fängt keine Angriffe ab)“.
- **Empfehlung:** Die Erzählerzeile aus `kind` und `target` englisch bilden; das Etikett bleibt Anzeige.
- **Beleg:** `probe_tactic.mjs`.

**F16 – Die Linie zeigt eine „before“-Marke, obwohl die Figur steht, wo sie stand. [später, klein] · seit .279**

- **Stelle:** `src/ui/model/combat_line.js:15` liest `r.after_move` vor `r.move`.
- **Wirkung:** Schließt Alaric mit einem Zusatzband-Skill auf, trifft, weicht zurück und endet am Ausgangspunkt, schreibt `combat.js:500–504` nur `after_move` als Text („1 → 0“). Das Modell nimmt den Zwischenpunkt als frühere Position.
- **Empfehlung:** `after_move` mit Zahlen `from`/`to` schreiben und die Textauswertung (`/(-?\d+)\s*→\s*(-?\d+)/`) entfernen; „vorher“ ist die erste Position des Fensters.
- **Beleg:** `probe_line_ghost.mjs` (am Modell; im Spiel nur in dieser seltenen Kombination).

**F17 – Die Vorschau verspricht eine Kampferöffnung, die auf Alarics Zug abgelehnt wird. [kurzfristig] · seit .277 (Abschaffung des Erstschlags)**

- **Stelle:** `src/action_input.js:34–45, 67–83` prüft die Auswahl an einer Vorschau ohne Zugreihenfolge (`initEncounter … preview:true`) und stempelt `expected_band`; `src/combat.js:1495` lehnt auf seinem echten Zug ab, wenn sich das Band geändert hat.
- **Wirkung:** User21 M57 mit „Arcane Wave, Band MEDIUM, danach zurück“: Die Prüfung im HUD sagt ok, zeigt Ziel und 14 MP. Nach dem Senden beginnt der Kampf, der schnellere Ghul rückt auf SHORT, und Alarics Aktion wird abgelehnt („Das gewählte Angriffsband ist vor dem eigenen Zug nicht mehr erreichbar“). Kein MP ist verbraucht und er ist weiter am Zug, aber ein erzählter Zug ist verloren. Dieselbe Welle ohne `expected_band` folgt dem Ziel und trifft auf SHORT.
- **Empfehlung:** Bei einer Eröffnung auf seinem Zug auf das Band des Nennziels neu zielen, oder die Vorschau mit der echten Reihenfolge rechnen (`fixed.init` ist deterministisch, nur Gleichstände würfeln) und „X handelt vor dir“ zeigen.
- **Beleg:** `ui_party/probe_opening_preview.mjs`.

**F18 – Wer vor der Abgabe geht, wird je nach Abrede entgegengesetzt behandelt. [kurzfristig; die Regel selbst ist eine Nutzerentscheidung] · seit .277**

- **Stelle:** `src/party_rewards.js:38–40` (`vestQuest` überspringt `mode === 'left'`) gegen `:95–96` (`ordinary` hat keinen solchen Filter und schließt über `feeAgreement` aus).
- **Wirkung:** Ein Begleiter mit gewöhnlichem Anteil, der vor der Abgabe gegangen ist, behält seinen Anspruch (10 cp bleiben geschuldet; ein Test hält das fest). Derselbe Begleiter mit halber Auszahlung oder festem Betrag, gleiche Arbeit, bekommt nichts; sein Teil wird auf die anderen und Alaric verteilt.
- **Empfehlung:** Eine Regel für beide Klassen an der Abrechnung. Welche gilt, ist kurz zu entscheiden.
- **Beleg:** `ui_party/probe_left_worker.mjs`.

**F19 – Ein erzählter Abschied und „Entfernen“ im Party-Reiter buchen verschiedene Ansprüche. [später] · älter als .277**

- **Stelle:** `src/party.js:441–442` sichert nur den Auftrag der aktuellen Abrede; `src/v4/party_actions.js:93–96` sichert jeden fertigen Auftrag.
- **Wirkung:** Liegt die Betragsabrede in `quest_agreements`, weil eine spätere Abrede aktuell ist, bucht der Knopf 25 cp Anspruch, der erzählte Abschied keinen; die Abgabe zahlt dem Begleiter dann 0.
- **Einschränkung:** Die Probe stellt diesen Zustand von Hand her; im Spiel entsteht er durch die Annahme einer zweiten Abrede (`party.js:333–334`).
- **Empfehlung:** Eine Funktion `leaveEvents()` für beide Wege.
- **Beleg:** `ui_party/probe_leave.mjs`.

---

## 4. Technische Verbesserungspotenziale

### V1 – Wortmuster über Prosa: der gemeinsame Ursprung von sieben Fehlern [später, vor weiterem Ausbau]

**Messung** (`muster_zaehlen.sh`, `git grep` über `avereth-engine/src`):

| Build | Regex-Stellen | Benannte Wort-/Satzmuster |
|---|---:|---:|
| .275 | 318 | 196 |
| .276 | 318 | 196 |
| .277 | 320 | 196 |
| .278 | 331 | 204 |
| .279 | 343 | 214 |

Neu seit .278: `READING`, `PRONOUN`, `QUOTES`, `DEPARTURE`, `UNSUPPORTED_SHARE`, `EQUAL_SPLIT`, `ROLE_CHANGE`, `EXPERIENCE`, `DOING`, `CHANGE`, `ON_THE_WAY`, `ARRIVING`, `WATCHING`, `PUTS_UP`, `NOT_USED`, `NAME_PREDICATE`, `NAME_WORD`, `PARTY_WORDS`.

Diese Muster lesen ein zweites Mal, was ein Modell bereits gelesen hat: der Extractor die Erzählung, der Planner die Spielernachricht. F5, F6, F8, F9, F11, F12, F14 und die Fehlklassifikationen in V2 entstehen dort. Jedes Muster war durch einen Befund aus User22 begründet und hat seinen Rot/Grün-Test; die Tests prüfen aber die Sätze, an denen das Muster gebaut wurde. Das ist die Richtung, vor der der Kanon warnt (§1, §10: keine neue Wortliste für eine gelegentliche erzählerische Abweichung).

Zwei vorhandene Wege tragen besser:

1. **Typisiertes Feld statt Wortlaut.** Wo die Engine eine Entscheidung des Spielers oder eine Tatsache der Erzählung braucht, liefert sie das Modell, das den Text ohnehin liest.
   - `activity.watch` und `activity.shelter` vom Planner statt `WATCHING`, `PUTS_UP`, `NOT_USED` (`pulse.js:130–131, 158`). Heute gilt „I sleep under the stars; the tent stays in my pack“ als geschützt und „I wait for Doran to take the watch“ als Alarics eigene Wache (`reise/p8_words.mjs`).
   - `thread.changed` vom Extractor statt `CHANGE` (F12).
   - Die Reihenfolge der Deltas und das `scene`-Feld statt `ON_THE_WAY`/`ARRIVING` (F5).
2. **Wörtliches Belegzitat statt Satzanalyse.** Der Extractor nennt `from` und ein wörtliches Zitat. Die Engine prüft nur, dass das Zitat in der Antwort steht, den Namen enthält und `from` Alaric, ein anwesender Wissender oder ein gehaltenes Dokument ist. Das Muster gibt es bereits in `v4/narration_evidence.js`.

### V2 – Die Sprecher- und Leserzuordnung irrt in beide Richtungen [später]

- **Stelle:** `src/knowledge.js:215–294` (`speakerOf`, `speaksName`, `readsDocument`).
- **Abgelehnt, obwohl die Antwort die Quelle zeigt:** indirekte Rede („introduces him … as Alaric“), Dialog in einfachen Anführungszeichen, ein quer durch die Halle gerufener Name, die Plakette als „brass tag“, Alarics eigene Zeile vom Erzähler geschrieben. Die Person bleibt „does NOT know his name“; das ist das Symptom aus User22 M50, das K1 beheben sollte.
- **Angenommen, obwohl falsch:** `"Alaric, is it?" The clerk does not look up … as the woodcutter grins.` ergibt `told:npc.pclerk`: Die erste nach dem Zitat genannte Person gilt als Sprecher.
- **Natürlicher Beleg:** In Forschung F ist `party_decision` mit „The decision needs words from the identified speaker.“ die zweitgrößte Ablehnungsklasse des natürlichen Korpus (86 Fälle, [§4.2](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md)). Das ist die zweite, getrennte Sprecherzuordnung in `party.js` (W1).
- **Empfehlung:** V1 Weg 2. Das entfernt rund 150 Zeilen und die Listen `READING`, `PRONOUN`, `STOP`.
- **Beleg:** `namen/p4_false_negative.mjs`.

### V3 – Taktikanfrage: Autorität, Modellaufruf, Inhalt [später; ein Punkt braucht eine Entscheidung]

- **Stelle:** `src/v4/party_actions.js:104–119`.
- **Uneinheitliche Autorität:** Im Freitextpfad (`party.js:422–428`) gilt eine Anweisung sofort, wenn die angenommene Abrede dem Spieler die taktische Führung gibt (`terms.tactics`). Der Knopfpfad (`#party tactic`, Party-Reiter und seit .279 der Aktionsentwurf) fragt immer das Hilfsmodell und kann ablehnen.
- **Vermeidbarer Aufruf:** Bei vereinbarter Führung ist der Aufruf überflüssig.
- **Dünne Anfrage:** Das Hilfsmodell erhält Name, Bitte, Klasse, Merkmale, Ort, bisherige Priorität und Formation. Lebenspunkte, Bänder und wer gerade getroffen wird, fehlen. Die Entscheidung kann die Lage nicht berücksichtigen.
- **Empfehlung:** Bei `terms.tactics` direkt buchen. Sonst die Lage mitgeben (HP-Anteil, Band zum Ziel, ob die zu schützende Person angegriffen wird).
- **Entscheidung nötig:** ob eine Anweisung innerhalb vereinbarter Führung im Kampf weiterhin Alarics Zug kostet.
- **Beleg:** `probe_tactic.mjs`.

### V4 – Der Halt als ein Wert [später; knüpft an den Review .275 §9 Nr. 1 an]

Der Zustand eines Halts steht an vier Stellen: `P.haltedAt`, `go.halt`, `auth.pulse.halt` (auch für Rastunterbrechungen gesetzt) und `haltNew`/`haltedGo` in `world.js`. F1 und F3 entstehen, weil zwei davon verschiedenes sagen. `applyWorld` ist eine Funktion von 3.985 Zeilen (bei .275: 3.835) mit rund 28 veränderlichen Variablen im Funktionsrumpf; die Ankunft liest sieben davon (`haltNew`, `usableRoad`, `roadStop`, `stopBooked`, `roadWindow`, `haltedGo`, `staying`).

**Empfehlung:** Ein Wert je Antwort, einmal abgeleitet: welches GO gehalten wurde, wo sein Fenster begann, welcher Punkt der Halt ist. Ankunft, Buchung des Haltepunkts, Korrektur und Diagnose lesen ihn. Das Teilen von `world.js` selbst ist in Forschung F §7.3 Variante D eingeordnet. **[Fachplan]**

### V5 – Widersprüchliche und doppelte Erzähleranweisung am Halt [kurzfristig, klein]

- `eventCue` (`src/v4/pulse.js:526`) hängt an einen blockierenden Hindernishalt „allow ignoring a clue when the route is clear“. Das lädt zu der Ankunft ein, die die Engine danach ablehnt.
- Ein Halt wird dem Erzähler dreimal gesagt (GOES-Zeile, THE ROAD-Zeile, jede NOT-DONE-Zeile). Ein Unterwegs-Ereignis wiederholt „in passing / carry on“ in `lineFor` und `eventCue`.

### V6 – Kontinuitätsblock: erst bewerten, dann Text bauen [Fachplan]

`npcContinuity` (`src/knowledge.js:654–676`) baut Erinnerungsverlauf, `sharedHistory` und `salience` für jede benannte abwesende Person und behält dann drei. Gemessen 0,1 ms bei 7 Personen, rund 370 ms je Aufruf bei 300 Personen und 4.000 Erinnerungen (synthetisch). Es läuft je Kontextaufbau und je Extractor-Katalog. Reihenfolge umdrehen. Gehört zu den Leistungspaketen aus Forschung F.

### V7 – Reste abgeschaffter Regeln [später, klein]

- `first_strike` wird seit .277 nicht mehr geschrieben, aber noch gelesen: `hud.js:344, 349` (Hilfetext „First Strike explained“), `display.js:459, 500`, `context.js:410`.
- Die Meldung „… oder offenen Erstschlag“ (`action_input.js:69`) und das CSS des Hilfetexts (`style.css:162`) gehören dazu.
- `pcWatches` (`pulse.js:175`) wird im Produkt nicht benutzt.
- Totes CSS `style.css:337–340` (`.av-points`, `.av-point`, `.av-pt-n`), ungenutztes Feld `growthModel.free` (`ui/model/growth.js:50`).
- Der `emit = null`-Zweig von `roadLeg` (`commands.js:349`) ist unerreichbar.

---

## 5. Vereinfachung und Wiederverwendung

| | Doppelt vorhanden | Stellen | Vorschlag |
|---|---|---|---|
| W1 | **Wer spricht dieses Zitat?** Zwei unabhängige Zuordnungen mit verschiedenen Fähigkeiten. `party.js` kennt nur Namen (seit .279 auch den Rufnamen), `knowledge.js` auch Rolle, Merkmale und Pronomen. Fehler werden in jeder einzeln behoben. | `party.js:66–108` (`evidenceOf`), `knowledge.js:238–256` (`speakerOf`) | Ein Modul; mit V1 Weg 2 entfällt der größte Teil. |
| W2 | **Zitate erkennen**, viermal; nur eine Fassung kennt einfache Anführungszeichen. | `knowledge.js:216`, `world.js` (`toldOnTheWay`), `v4/narration_evidence.js`, `engine.js` (`combatSpeech`) | Eine exportierte Funktion aus `narration_evidence.js`. |
| W3 | **Anteilswörter**, vier Listen für „gleich“, „halb“ und „Bruchteil“, mit verschiedenem Wortschatz. | `party.js:25` (`halfShare`), `:56` (`EQUAL_SPLIT`), `:38–52` (`UNSUPPORTED_SHARE`), `:162` (in `unchangedAnswer`) | Eine Einordnung `shareOf(text)` → gleich, halb, nicht buchbar, keiner. Behebt F14 mit. |
| W4 | **Namensprädikate**, fünf abweichende Listen. | `knowledge.js:18`, `delta.js:579`, `world.js:38`, `world.js:782`, `extract.js:599` | Ein Export aus `knowledge.js`. |
| W5 | **Rufname einer Person** als erstes Wort des Namens, dreimal eigens gebaut. | `party.js:32`, `context.js:334`, `world.js:779` | Eine Hilfsfunktion. |
| W6 | **„Nennt dieser Text diese Person?“**, acht Fassungen mit verschiedenen Mindestlängen und Feldern; `known_name ?? name` steht fünfzehnmal im Code, einmal als `||` mit anderem Verhalten bei leerem Namen (`knowledge.js:486`). | u. a. `delta.js` (`makeResolver`), `threads.js:125`, `knowledge.js:221–236`, `context.js:614` | `knownName(e)` und ein Treffer-Helfer. |
| W7 | **Haltepunkt und Unterwegs-Punkt buchen:** zwei Funktionen, die sich in zwei Variablen unterscheiden. | `world.js:1250–1295` | Eine Funktion mit der Art als Parameter. |
| W8 | **„Ist das dem Namen nach ein Gebäude?“**, zweimal mit verschiedenen Wortlisten und Verfahren; `busy_words` ist eine von Hand gepflegte Teilmenge von `open_words`. | `pulse.js:178–188` (`roofed`), `settlement.js:31–58` (`townExposure`) | `townExposure` ist bereits die eine Quelle für Rahmen, Sicherheit, Gedränge und Anzeige; `roofed` darauf stützen. |
| W9 | **Hinderniskarten:** `CUES.obstacle` und `OBSTACLE_HALTS` sind zwei Listen, die über ihre Reihenfolge zusammenhängen. | `pulse.js:501–515` | Eine Tabelle mit Text und Haltmerkmal. |
| W10 | **Taktikanfrage:** Party-Reiter und Aktionsentwurf bauen Wert und Knopftext getrennt („Fragen und eigenen Zug abwarten“ gegen „Fragen und Zug abwarten“). | `ui_party.js:78–86`, `ui/model/tactic_ask.js` | Der Party-Reiter liest dasselbe Modell. |
| W11 | **Zwei Kampfgeometrien:** Die Linie gibt es nur in Kämpfen mit Begleitern (`combat.js:214`); Solokämpfe rechnen mit einem Band je Gegner. Rund 65 Weichen in 13 Dateien. | `combat.js` (29), `engine.js` (9), `v4/commands.js` (6) u. a. | Die Linie für jeden Kampf. Das ändert die Bewegung im Solokampf und braucht deshalb eine Entscheidung. |
| W12 | **„Wer ist bei ihm?“**, sechs Fassungen. Folge: Der Schützling einer Eskorte zählt am Tor mit, gilt aber weiter als Beobachter der Heimlichkeit (`checks.js:40–41`) und blockiert „Aufheben“ als „Person“. `entryCompany` bekommt den Schützling über einen Seiteneffekt beim Laden von `catalog.js`. | `knowledge.js:556` (`companionsHere`), `party.js:17` (`following`), `living.js:451` (`entryCompany`), `v4/commands.js:312` (`companionOf`), `native_actions.js:32` (`othersHere`), `hud.js:320` | Eine Funktion mit benannten Varianten; hängt mit F7 zusammen. |
| W13 | **Ungenutzte Bausteine neben Handarbeit:** `optionCard` und `confirmRow` haben keinen Aufrufer; der Aktionsentwurf baut dieselbe Karte von Hand, sechs Bestätigungszeilen ebenso. Drei HTML-Escaper. | `ui/view/components.js:23, 51`; `action_composer.js:107–116`; `hub.js:50, 107, 175, 177, 215`; `ui_party.js:63` | Die Bausteine verwenden oder entfernen; ein Escaper. |
| W14 | Ungenutzte Felder von `sharedHistory`: `ownFled`, `lastMinute`, `agreements` (durchsucht je Aufruf alle Threads), `viewer`. | `knowledge.js:471–476` | Entfernen oder verwenden. |

---

## 6. UI

### 6.1 Kampflinie

**Technisch korrekt [Besitzstand]:** Positionen sind `enc.line.x`, jedes Band kommt aus `lineBand`, die Ansicht misst nichts. Das Modell ist klein und getestet.

**Als Anzeige zu groß.** Gemessen am statischen Rendering des User22-Stands M43 (`render_line.mjs`) und an den [Bildern der Abnahme](abnahme_279/bilder/line_44_st.png):

| Beobachtung | Stelle |
|---|---|
| Die Linie belegt bei drei Figuren rund 215 px Höhe, mehr als die Zieltabelle darunter (rund 170 px). Für drei Figuren stehen fünf Kästen da: Jede „before“-Marke ist so groß wie eine Figur. | `hud.js:273–290`, `style.css` (`.avereth-line-cell`, `min-height: 3.4em`) |
| Name und HP jeder Figur stehen doppelt: in der Linie und in der Tabelle direkt darunter. Beides sind Zielknöpfe; das gewählte Ziel ist zweimal markiert. | `hud.js:279`, `hud.js:304` |
| Unter 440 px Panelbreite verschwindet die Linie ganz. Auf schmalen Ansichten gibt es dann keine grafische Übersicht. | `style.css` (`@container avereth-combat (max-width: 440px)`) |
| Die Linie gibt es nur in Kämpfen mit kampfbereiten Begleitern. Im Solokampf erscheint sie nie. | `combat.js:214`; `combat_line.js:39` |
| Weil die Figuren Zielknöpfe sind, muss das CSS die vorhandenen Knopfstile überstimmen: neun Deklarationen und drei Seitenfarben stehen doppelt. | `style.css` (`.avereth-line-fig` und `button…[data-avereth-select-target]`) |
| Der Aktionsentwurf holt Bänder und Reichweite aus `data-`Attributen des gezeichneten Panels (JSON aller Paare) zurück und liest den Zielnamen aus dem ersten Textknoten eines Knopfs. | `action_composer.js:411–422` |
| Neue Texte englisch („Line · bands from Alaric“, „moved, no attack“, „before“), die Taktikanfrage daneben deutsch. | `hud.js:281–290` |

**Empfehlung: eine einzeilige Positionsleiste. [kurzfristig, wenn die Linie vor User23 bleiben soll; sonst später]**

- Eine Zeile fester Höhe (rund 2 em), eine Zelle je Punkt der Linie, darunter das Band als kleine Marke.
- Figuren als kleine Marken in der Seitenfarbe mit Kürzel (A für Alaric, Anfangsbuchstabe oder die Nummer der Tabellenzeile). Kein Name, keine HP; beides steht in der Tabelle.
- „Vorher“ als hohle Marke mit Pfeil, nicht als eigener Kasten.
- Gewähltes Ziel als goldener Ring, Reichweite der gewählten Attacke als hinterlegte Zellen (beides vorhanden).
- Die Tabelle bleibt die einzige beschriftete Zielauswahl. Die Marken dürfen anklickbar bleiben, müssen es aber nicht.
- Sieben Zellen zu je rund 40 px passen in 300 px. Die Umschaltung bei 440 px und die Aufteilung in zwei Varianten entfallen, ebenso die doppelten CSS-Regeln.
- Der Aktionsentwurf ruft `combatLine(state)` selbst auf, statt die Werte aus dem DOM zu lesen.
- Für Solokämpfe lässt sich dieselbe Leiste aus `current.band` zeichnen (alle Gegner auf einer Seite). Das ist reine Anzeige und unabhängig von W11.

### 6.2 Taktikanfrage im Aktionsentwurf

- **Sie erscheint auch außerhalb eines Kampfes** (`action_composer.js:424–436`; `tactic_ask.js` liefert dann Wache, Wache beenden, vorne, hinten). Dort wiederholt sie den Party-Reiter ohne Mehrwert und belegt dauerhaft eine Zeile. **Empfehlung:** nur im Kampf zeigen. **[kurzfristig, klein]**
- **Die Erklärung steht im Auswahltext jeder Schutzoption** („Person schützen · Alaric (greift an, wer diese Person trifft; fängt keine Angriffe ab)“). In schmalen Auswahllisten wird das abgeschnitten. **Empfehlung:** die Erklärung in die Notiz unter der Auswahl, sobald eine Schutzoption gewählt ist. Zusammen mit F15 beheben. **[später]**

### 6.3 Aktionsbereich und ältere Flächen (.276/.277)

| | Befund | Stelle | Empfehlung |
|---|---|---|---|
| U1 | **Das alte Charakterpanel ist verborgen, nicht entfernt.** `renderHud` baut es für jede Antwort und speichert es in `record.hud`; nur eine CSS-Regel mit `:has(~ …)` blendet es aus. Am User21-Original rund 3,2 kB je Antwort, 96 kB eines Chats von 661 kB. | `hud.js:365–386`; `style.css:518–519` | Das Panel nur bauen, wenn „Altes Charakter- und Party-HUD“ eingeschaltet ist; die CSS-Regel für bereits gespeicherte Antworten behalten. Berührt die Speichergröße aus Forschung F. **[kurzfristig, klein]** |
| U2 | **Zugkarten werden gegen zurückgelesenes `innerHTML` verglichen.** `esc()` schreibt `&#39;`/`&quot;`, ein geöffnetes „Details“ bekommt `open=""`; solche Karten gelten nie als gleich, werden bei jedem Durchlauf neu geschrieben, und ein geöffnetes „Details“ klappt zu. Mit einem DOM-Nachbau belegt, nicht im Browser geprüft. Passt zum Befund N14 des Reviews .275 (Aufklapper schließen sich beim Neuzeichnen). | `ui/view/turncard.js:54` | Gegen eine gespeicherte Kopie der Zeichenkette vergleichen. **[später, klein]** |
| U3 | **Jede Skill-Aufklappung zeigt Rang, Proficiency und Kosten doppelt** (Titel, dann der englische Block `[SYSTEM // SKILL]`) in einem deutschen Reiter. Das Modell zerlegt dafür den Anzeigetext des alten HUD an `'\n'` und `' · '` und ordnet Zeilen über ihren Index zu. | `ui/model/panes.js:130–140`; `hud.js:380–383` | Eine strukturierte Funktion `skillRows()` für beide. **[später]** |
| U4 | **Das Weltpanel jeder Antwort wiederholt Statusleiste und „Anwesende“;** sein englischer Entwurf „✎ Take“ steht neben dem sofortigen „Aufheben“ des Reiters für dasselbe Objekt. | `hud.js` (Weltpanel), `ui/view/hub.js` | Im Weltpanel nur zeigen, was der Aktionsbereich nicht zeigt. **[später]** |
| U5 | **Die Einstellungen `hud` und `legacyHud` überschneiden sich.** | `index.js:41` | Zu einer Wahl zusammenführen. **[später]** |
| U6 | **Folgen beim Rollen kann den Leser überstimmen:** `following` ändert sich nur bei Rollereignissen; wächst der Chat durch eine neue Antwort ohne ein solches, springt die Ansicht ans Ende. Betrifft Spieler ohne SillyTaverns automatisches Rollen. Aus dem Code gelesen, nicht im Browser geprüft. | `index.js:1069–1082` | Beobachten. |

Der Klickschutz hat in der Prüfung weder einen hängenden Zustand noch ein Listener-Leck gezeigt. Die Oberflächenkosten sind unkritisch: Reitermodelle unter 0,6 ms, zwölf warme Karten 0,26 ms.

---

## 7. Risiken, die nur beobachtet werden sollten

| | Risiko | Woran man es erkennt |
|---|---|---|
| R1 | **Namenswissen im natürlichen Spiel.** Die Satzanalyse lehnt Quellen ab, die eine Antwort zeigt (V2). | Anteil der Ablehnungen „nobody here gave … the name“ je Kampagne; Personen, die Alaric nach einer Vorstellung weiter „the stranger“ nennen. |
| R2 | **Sprecher bei Party-Angeboten.** Die Erzähleranweisung PARTY TALK soll die Zuordnung sichern; die Engine verlässt sich weiter auf Namen neben dem Zitat. | Ablehnungen `party_decision` mit „needs words from the identified speaker“. |
| R3 | **Begleiterlast nach K3.** Technisch korrekt und in der Abnahme benannt (Begleiter stirbt in der Simulation bei knappem Mana deutlich öfter). Sprint, Bindung und Abfangen sind Nutzerentscheidungen. | Kampfverläufe in User23. |
| R4 | **Deckung statt Angriff nach dem Zielwechsel.** `npcDecide` (`combat.js:981–983`) prüft „aus der Distanz beschossen, außer Reichweite“ am letzten Schuss des Spielers, auch wenn das Ziel jetzt ein Begleiter in Schrittweite ist. Höchstens ein verlorener Gegnerzug; nicht reproduziert. | Ein Gegner, der neben einem erreichbaren Begleiter Deckung nimmt. |
| R5 | **Promptwachstum.** `rules.json` +8 %, `deltas.json` +3 %, Erzählervertrag +3 % seit .275. Die Abnahme misst +110/+81/+71 Tokens für .279. | Gehört zum Budget aus Forschung F. **[Fachplan]** |
| R6 | **Zweite Person mit bekanntem Namen.** Ein Fährmann „Tam“ an einem anderen Ort wird als bekannte abwesende Person abgelehnt, auch mit `distinct_from` (`world.js:1604–1636`, Code aus .107, außerhalb der vier Builds). Die Korrektur fordert den Erzähler auf, ihn als die bekannte Person zu behandeln. | Zwei verschiedene Personen gleichen Namens in einer Kampagne. |
| R7 | **`ordinaryEqualSplit` hängt am Planner.** Die gewöhnliche Einladung greift nur, wenn der Planner `invite` wählt; bei `offer` ohne Auftrag scheitert „fifty-fifty“ wie vor .279 (`runtime.js:461`). | Abgelehnte Gegenvorschläge mit „The work and compensation must match the quoted terms.“ |

---

## 8. Empfohlene Reihenfolge

**Vor User23 (kleine, abgegrenzte Korrekturen):**

1. Reisehalt: F1, F2, F3, F4, dazu V5. F1 und F3 teilen eine Ursache; mit V4 als Leitbild lösen, ohne `world.js` umzubauen.
2. Namen: F8, F9, F10.
3. Party und Kampf: F14 (am einfachsten über W3), F17, und F18 nach kurzer Entscheidung der Regel.
4. Kleinigkeiten: F11, F13, F15, U1, Taktikanfrage nur im Kampf (§6.2).
5. F5 nur, wenn die reihenfolgebasierte Lösung klein bleibt; sonst als bekannte Grenze stehen lassen.
6. Kampflinie: Entscheidung, ob die Leiste (§6.1) vor oder nach User23 kommt. Die heutige Fassung ist korrekt und spielbar.

**Danach, als eigene kleine Etappe:**

7. V1 mit V2: Belegzitat für Namensquelle und Party-Sprecher (W1, W2), typisierte Felder für Wache, Unterstand und Treffpunktänderung. Das ändert Planner- und Extractor-Vokabular und braucht deshalb einen eigenen Rot/Grün-Lauf an den User22-Originalen.
8. V3 (Taktik) nach der Entscheidung zum Zug.
9. F19 und W3–W13 jeweils dort, wo ohnehin gearbeitet wird.

**Nicht empfohlen:** weitere Wortlisten, um einzelne Sätze aus §3 zu treffen.

---

## 9. GPT-Gegenreview und bestätigte Nutzerentscheidungen (01.12.2026)

<a name="bestaetigte-nutzerentscheidungen-fable-code-review"></a>

### Bestätigte Nutzerentscheidungen Fable-Code-Review

FV1–FV5 jeweils C, FV6 B; GPT-FABLE-01–08 vollständig bestätigt. Die historische Fable-Bewertung bleibt als Beleg erhalten. Die nachfolgenden bestätigten Präzisierungen haben Vorrang vor abweichenden Vorschlägen. Insbesondere wird ENT-275 nur hinsichtlich Darstellung und vereinbarter taktischer Führung präzisiert, nicht hinsichtlich Initiative, autonomer neuer Anfragen oder Kampfmechanik. Keine Produktimplementierung durch GPT, keine Budget- oder Spielfreigabe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| FV1 | C – Tatsächlich erworbene Ansprüche bleiben bei gewöhnlicher Gleichteilung, halber Auszahlung, fester Gebühr und Rate auch nach Austritt erhalten. Maßgeblich sind geleistete auftragsbezogene Arbeit und die angenommene Abrede einschließlich ihrer Erfüllungsbedingungen. Kein automatischer voller Sonderanspruch bei nicht erfüllter Bedingung, keine doppelte Zahlung; Abwesenheit lässt Auszahlung offen, Tod sperrt Auszahlung gemäß bisherigem Kanon. Erzählter Abschied und Entfernen im HUD führen zu derselben Anspruchsbehandlung. | [ENT-305](../ideenregister/REGISTER.md#ent-305) |
| FV2 | C – Innerhalb einer wirksam angenommenen taktischen Führungsabrede gewöhnliche taktische Anweisungen ohne erneute Zustimmung und ohne zusätzlichen eigenen Turn zusammen mit der eigenen Kampfhandlung erlauben. Die tatsächliche Aktion des Begleiters bleibt in seiner Initiative und Aktionsökonomie. Neue Verpflichtungen oder Anfragen außerhalb der Abrede benötigen weiterhin dessen autonome Entscheidung; eigenständige Anfrage im Kampf bleibt nach ENT-275 ein eigener Zug. Keine zusätzliche Attacke, kein Abfangen oder Zwang außerhalb der Abrede. Konkrete Umsetzung des HUD-Pfads gesondert beauftragen. | [ENT-306](../ideenregister/REGISTER.md#ent-306) |
| FV3 | C – Solo- und Gruppenkampfgeometrie später vereinheitlichen, erst nach fachlicher Klärung der Bewegung und Grenzen. Keine sofortige Übertragung der Partyliniengrenzen auf Solokämpfe, kein neuer Sprint, Bindung oder Abfangen. Eine passive Solo-Übersicht darf schon vorher relative Bänder zeigen, ohne unbekannte paarweise Positionen vorzutäuschen. | [ENT-307](../ideenregister/REGISTER.md#ent-307) |
| FV4 | C – Ein ausdrücklich gewählter Gegner als Ziel eines Flächenangriffs darf bei geänderter Lage vor der eigenen Initiative weiterhin als Ziel gelten, sofern die Handlung dann legal ist. Ein ausdrücklich gewähltes räumliches Band bleibt die Wahl des Spielers und wird nicht still auf ein anderes Band umgelenkt. Vorschau weist auf voraussichtlich früher handelnde Gegner hin; keine Garantie bei unbekannter Initiative, keine Wiederbelebung von First Strike, kein stiller Zielersatz. | [ENT-308](../ideenregister/REGISTER.md#ent-308) |
| FV5 | C – Typisierte Meldungen aus vorhandenem Planner/Extractor mit konkreter Quelle und deterministischer Prüfung von Identität, Autorität, Legalität und Chronologie bevorzugen. Wörtliches Zitat allein beweist weder Sprecher noch Zustimmung. Bestehende sinnvolle Schutzprüfungen erhalten; keine pauschale semantische Freigabe und keine zusätzlichen regulären Modellaufrufe. Keine flächendeckende Neuarchitektur, sondern dort konsolidieren, wo konkrete Fehler belegt sind. | [ENT-309](../ideenregister/REGISTER.md#ent-309) |
| FV6 | B – Interaktive zweite Kampflinien-Bedienfläche durch kompakte passive Übersicht ersetzen. Keine zusätzlichen Zielbuttons, keine HP-Dopplung; bestehende Auswahl und Datenmodell erhalten, Zielmarkierung dezent. Bewegung nur bei belegter Positionsänderung; schmale Ansichten berücksichtigen. Keine mechanische Änderung der Geometrie, auch nicht im Solokampf. Ersetzt nur den Darstellungsanteil von ENT-275, mit FV2 gesonderter Präzisierung der Taktik. | [ENT-310](../ideenregister/REGISTER.md#ent-310) |
| GPT-FABLE-01 | Reisehalt, Haltepunkt und Fortsetzung aus derselben autoritativen Etappe ableiten. Vorherige lokale Schritte, echter Halt/Unterwegs-Ereignis, Gefahrengruppe, ursprüngliches Ziel und Folgeaktionen konsistent behandeln; kein Ziel hinter dem Halt buchen, keine Zusatzfenster oder Pflichtzüge. | [ENT-311](../ideenregister/REGISTER.md#ent-311) |
| GPT-FABLE-02 | Temporäre PULSE-Verborgenheit von tatsächlich fortbestehender Verborgenheit unterscheiden. Nur die vom konkreten Fenster verliehene Eigenschaft darf nicht unbegrenzt fortwirken; echte weiterhin verborgene Gegner und legitime Hinterhalte bleiben möglich. Wach-Gegenwert und bisherige Balance bleiben Beobachtungspunkte. | [ENT-312](../ideenregister/REGISTER.md#ent-312) |
| GPT-FABLE-03 | Mitreise, Begleiterstatus und Eintrittsgruppe aus einem konsistenten Modell ableiten; ausdrückliches Alleingehen, Warten und echte Abwesenheit bleiben möglich. Ein tatsächlich folgender anwesender Begleiter wird nicht durch fehlendes Extractor-with zurückgelassen. Keine neue Begleiterverpflichtung. | [ENT-313](../ideenregister/REGISTER.md#ent-313) |
| GPT-FABLE-04 | Gemeinsames Namens- und Sprecherevidenzmodell; ein vorhandenes Zitat allein beweist keine Sprecherautorität. Gesprochene Selbstvorstellung, legitime Zuhörer, tatsächlich passende gelesene Dokumente, Namensprädikate, konkrete Aussage vor Abschied und perspektivische Erinnerungen zusammenhängend absichern. Keine neue Wortlistenarchitektur. | [ENT-314](../ideenregister/REGISTER.md#ent-314) |
| GPT-FABLE-05 | Questarbeit, erworbene Ansprüche und tatsächliche Auszahlung unabhängig vom Austrittspfad konsistent behandeln. Tatsächliche Bedingungen, idempotente Vestierung, gleiche Regel für gewöhnlichen und Sonderanteil, bestehende Zahlungen und Abwesenheit/Tod berücksichtigen. | [ENT-315](../ideenregister/REGISTER.md#ent-315) |
| GPT-FABLE-06 | Bestehende gute Produktpfade erhalten; keine flächendeckenden Refactorings ohne konkreten Nutzen. Insbesondere deterministische Event-/Fold-Wahrheit, tatsächliche Angriffslegalität, eine Linienberechnung, gemeinsame Geschichte als Projektion, Klickschutz und Modell-/Ansichtstrennung beibehalten. | [ENT-316](../ideenregister/REGISTER.md#ent-316) |
| GPT-FABLE-07 | Solo- und Gruppengeometrie erst nach fachlicher Klärung vereinheitlichen; UI-Projektion unabhängig davon. Keine erfundene absolute Geometrie aus relativen Solobändern. | [ENT-317](../ideenregister/REGISTER.md#ent-317) |
| GPT-FABLE-08 | Bestätigte strukturelle Fehler vor weiteren Content-Erweiterungen beheben; reine Wartungsarbeiten mit passenden Paketen bündeln. Laufendes GPT-279-01–06-Korrekturpaket zuerst abgleichen, nur verbleibende Befunde beauftragen. Risikoangemessene Prüfungen statt Wiederholung aller Serien; kein Budget oder persönlicher Test durch Registerpflege freigegeben. | [ENT-318](../ideenregister/REGISTER.md#ent-318) |

### Abgleich mit laufendem GPT-Korrekturpaket .279

Verifizierter Remote-Stand vor dieser Dokumentationspflege: main `f9232a75`, Entwicklungsbranch `646f13ad`, Produkt `fd1772a7`. Das beauftragte Korrekturpaket GPT-279-01–06 war noch nicht remote veröffentlicht. Die Tabelle kennzeichnet **Auftragsabdeckung**, keine bestätigte Behebung. Der Restauftrag muss bei Start den tatsächlichen Korrekturcommit, Diff und Abnahmebericht prüfen; bereits behobene Fälle nicht erneut implementieren.

| Fable-Befund | Bisherige Abdeckung | Empfohlener Restpfad |
|---|---|---|
| F1 | neu | R1: Straßen-/Haltepunktankunft akzeptieren, Gefahrengruppe und Diagnose korrekt |
| F2 | neu | R1: ursprüngliche Reiseabsicht für fortsetzbare gehaltene/unvollendete Etappe |
| F3 | teilweise GPT-279-05 | R1: Fenster an tatsächlichen GO samt Startpunkt binden |
| F4 | neu | R1: nur temporäre PULSE-Verborgenheit zeitlich begrenzen |
| F5 | GPT-279-05 | R1: tatsächliche Etappenchronologie; keine neue Reisewortliste |
| F6 | neu | R1: echte Ortsmerkmale bevorzugen, gemeinsamer enger Fallback |
| F7 | neu | R1: anwesende Folgende konsistent mitnehmen, explizit allein schützen |
| F8–F10 | neu, gleiche Ursache wie GPT-279-02/03 | R2: Selbstvorstellung, Namensprädikat/Farbwort, Erinnerungsperspektive; vorhandenes Quellenmodell konsolidieren |
| F11 | neu | R2: momentanes Tun nicht dauerhaft als Identität; stabile Rolle bewahren |
| F12 | neu | C1/C2: belegte Treffpunktänderung, typisierte Meldung; nicht im Restpaket |
| F13 | neu | R4: erste Ortsmeldung idempotent |
| F14/R7 | teilweise GPT-279-01 | R3: beide Untertypen, falsche Ablehnung und legitime Gleichteilung absichern |
| F15 | neu | R4: englische Narratorzeile von deutschem UI-Etikett trennen |
| F16 | teilweise GPT-279-06 | R4: erste tatsächliche Position im Fenster statt Zwischenposition |
| F17 | neu | R3: Zielart und Initiative gemäß FV4 |
| F18/F19 | neu | R3: Anspruch bei Austritt und gemeinsame Abgangsbuchung gemäß FV1 |
| V3 | neu, Entscheidung FV2 | R3 soweit eng integrierbar: direkte vereinbarte Führung; neue Anfrage autonom; Lagekontext falls bestehender Aufruf nötig |
| U1 / §6.2 | neu | R4: unnötiges verborgenes HUD nur bei nachgewiesen sicherer Rekonstruktion/Anzeige vermeiden; Taktikanfrage im Entwurf nur Kampf |
| V6 / W14 | Fachplan F5 | später mit Kontextarchitektur |
| U2–U6 / V7 / W8–W13 | Wartung oder Beobachtung | nur unmittelbare Wiederverwendung im Restpaket, sonst spätere passende Arbeit |
| R1–R6 | Beobachtungen | nach gezielten Korrekturen natürliche Bewährung, keine neue Balance- oder Identitätsarchitektur |

**GPT-Gegenprüfung:** Produktpfade zu Anspruch/Vestierung (`party_rewards.js`), Reiseabsicht (`intents.js`), temporärer Verborgenheit (`state.js`), erster Ortsmeldung (`known.js`), Selbstvorstellung (`engine.js`), Taktik (`party.js`, `party_actions.js`, `runtime.js`, `planner.js`), Angriffsband (`action_input.js`, `combat.js`) und Ortsklassifikation (`settlement.js`) statisch geprüft. Fables 35 Proben nicht erneut vollständig ausgeführt. Fable F1–F19 sind am Ausgangscommit reproduzierte Befunde laut Originalreview; aktuelle Behebung noch unbewiesen. Die sechs GPT-279-Befunde bleiben ebenfalls im Korrekturabgleich. Keine neuen Modellaufrufe oder flächendeckende Wortlisten-/Schemaänderung als Selbstzweck.

**Reihenfolge:** laufendes Korrekturpaket abschließen → kurzer Diff-/Befundabgleich → ein gemeinsamer Restauftrag mit Reise/PULSE, Evidenz, Vergütung/Initiative und kleinen UI-/Kontinuitätskorrekturen → gezielte Regressionen und einmal Node-Gesamtprüfung → unabhängiger Diffreview → gesondert budgetierte natürliche OpenRouter-Läufe. FV3 (gemeinsame Geometrie), F12 (Treffpunkt), allgemeine F5-Performance und Wartung bleiben spätere Arbeit. FV2 nur als eng begrenzter bestehender Führungsfall, keine freie zusätzliche Kampfaktion. Die Planung ist keine Freigabe für weitere Contentarbeit oder den persönlichen User23-Test.

Register: ENT-305–ENT-318; vorhandene Sachideen um Belege/Querverweise ergänzt. Keine neue konkurrierende Sachideenliste, keine Produktstatuswechsel; historische Kennungen unverändert.

---

## Anhang: Belege und Reproduktion

[`AVERETH_279_FABLE_CODE_REVIEW/`](AVERETH_279_FABLE_CODE_REVIEW/README.md) enthält die Proben. Jede läuft ohne Netz gegen einen Checkout des Produkts:

```bash
AVERETH_ENGINE=/pfad/zum/checkout/avereth-engine node probe_share.mjs
```

Die Proben ändern nichts am Checkout. Vergleichsläufe gegen .277 (`cd5a9536`) und .278 (`208b9b1d`) verwenden dieselben Dateien mit einem anderen `AVERETH_ENGINE`.

---

## Nachtrag 01.12.2026: Dungeon-/Quest-Grundlage

Der Nutzer hat den später auf .279 final veröffentlichten [Fable-Dungeon-/Quest-Review mit GPT-Gegenreview und Paketzuordnung](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) bestätigt ([ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353)). .280 ist laut Nutzer bereits in Arbeit; den gemeinsamen Restauftrag nicht parallel duplizieren. B1–B3/B5/R8 und DQ1/DQ2 mit tatsächlichem .280-Diff abgleichen, verbleibende Grundlagen vor persönlichem Dungeontest in derselben Sitzung oder einem gezielten Folgepaket abnehmen. Spätere D/E/F/G/I-Anforderungen stehen direkt in den jeweiligen Fachplänen; dieser Nachtrag ändert keine bereits bestätigte .280-Abnahme oder Freigabe.
