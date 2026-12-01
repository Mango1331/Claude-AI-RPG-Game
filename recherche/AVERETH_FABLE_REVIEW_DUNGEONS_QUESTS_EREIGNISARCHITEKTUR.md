# Avereth – unabhängiger technischer Review der Dungeon-, Quest- und Ereignisarchitektur (Fable)

**01.12.2026 · Prüfgegenstand: Produkt [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076) (.279 final), Kopf von `experiment/211-openrouter-helper-single-runner` · Dokumentationsbasis: `main` [`65cea2b0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65cea2b0039450223b5d0994ecef322feb42b62b).**

Auftrag: tiefgehender Code-Review der Lebenszyklen von Gildenbrett, Gildenauftrag und Living Dungeon vor der Erweiterung durch Fachplan D, E, G und I. Keine Produktänderung, keine Kanon- oder Registeränderung, keine Implementierungsfreigabe, kein neuer Branch. Die Reise-, PULSE-, Namens- und Partybefunde des [Fable-Reviews .276–.279](AVERETH_279_FABLE_CODE_REVIEW.md) werden nicht wiederholt.

Einordnung jedes Punkts:

- **bestätigt**: am festen Commit durch Code und Offline-Probe belegt
- **Risiko**: aus dem Code abgeleitet, nicht reproduziert oder nur unter Bedingungen wirksam
- **[kurzfristig]** vor oder mit dem nächsten Build · **[später]** sinnvolle spätere Verbesserung · **[Fachplan]** Voraussetzung eines bestätigten Fachplans · **[Besitzstand]** gut gelöst, unverändert lassen

Zeilenangaben gelten für `avereth-engine/` am Commit `eddeb001`.

---

## 0. Ergebnis in Kürze

1. **Das Fundament trägt.** Dungeon, Brett und Vertrag sind eventbasiert, deterministisch und an wenigen Stellen entschieden. 168 gezielte Bestandstests zu Dungeon, Brett und Vertrag laufen am festen Commit grün.
2. **Drei Fehler entstehen erst im Zusammenspiel von Flucht, Rückkehr und Reset** und sollten vor dem nächsten persönlichen Dungeontest behoben werden:
   - Nach einer Flucht sind die Überlebenden einer Begegnung im selben Zyklus nicht mehr erreichbar. Die Ebene kann bis zum Reset nicht geräumt werden (B1).
   - Diese Überlebenden bleiben nach dem Reset dauerhaft als „Gefahr auf dem Weg“ bestehen und weisen jeden Gang durch ihren Abschnitt mit einer Rückfrage ab (B2).
   - Wer nach einem Reset direkt in einen tiefen bekannten Abschnitt geht, trifft die erste offene Begegnung dort statt in ihrem eigenen Abschnitt (B3).
3. **Zwei Identitätsschwächen** sind heute kaum spürbar, werden aber von Fachplan D, E und G direkt berührt: Die Räumungsgutschrift hängt an einem auf 24 Einträge gekürzten Log (B4), und Ebene plus Zyklus ist kein eindeutiger Schlüssel einer Räumung (B5).
4. **Eine Regel ist in zwei Produktpfaden gegensätzlich gebaut:** Der Weltpfad schützt Alarics Tagesangebote vor fremden Abenteurern, der Dungeonpfad nimmt sie ihm weg und lässt aktive Räumungsaufträge scheitern (B6). Das braucht eine Nutzerentscheidung.
5. **Vor D1a lohnt eine Bereinigung:** Die Altpfade (Pfad A, Ruleset 1) verdoppeln fast jede Vertragsregel. Die Arbeitsweise verlangt vor der Beta keine alten Spielstände mehr.

---

## 1. Gut gelöste Architektur und vorhandene Wiederverwendung [Besitzstand]

| Nr. | Baustein | Warum er trägt |
|---|---|---|
| G1 | Deterministische Ziehung (`src/v4/living.js:33–35`, `137–154`) | Jede Ziehung ist ein Hash aus Kampagnen-Seed, Dungeon, Zyklus und Gegenstand. Sie steht im Event, Swipe und Neufalten würfeln nichts neu. `runNow` (`795–800`) nutzt dieselbe Ziehung für Brett und Reset, deshalb stimmen Auftragsmenge und späterer Zyklus überein. |
| G2 | Ein Prädikat für „erledigt“ (`living.js:249–253`: `DONE`, `resolved`, `byPc`) | Räumung, Siegel, HUD, Roster und Sonderbelohnung lesen denselben Zustand aus den Individuen. Das ist der eine Eingriffspunkt für Gefolge und gemischte Gruppen aus Fachplan E2. |
| G3 | Ein Abgabetor (`src/v4/guild.js:508–587`: `contractReady`, `completeContract`) | Alle drei Abgabewege (am Schalter `commands.js:1730`, bei Ankunft `world.js:3630`, nach zurückgestellter Prüfung `world.js:2542`) rufen dieselbe Funktion. Sie bucht nur aus `active`, damit ist die Auszahlung einmalig. Annahme und Aufgabe sind genauso gebündelt (`acceptContract`, `abandonContract`). |
| G4 | Abgeleitete statt gespeicherter Rechte | Das READY-Siegel (`guild.js:490–497`), der Gebührenerlass (`living.js:487–492`) und die Beförderung (`guild.js:1344–1359`) werden aus dem Zustand gelesen. Ein aufgegebener oder gescheiterter Auftrag verliert seine Wirkung ohne Aufräumcode. |
| G5 | Ein Torzustand (`living.js:499–525`: `gateState`, `gateCheck`) | Torkarte, Eintrittsprüfung, Gebührenangebot und Reiseoptionen lesen dieselbe Quelle, mit einer Gruppenzählung (`entryCompany`, `451–464`). Die Gebühr läuft über den normalen Angebots- und Kaufpfad und ist ortsgebunden (`trade.js:292`). |
| G6 | Abschnitte als Vorschau und Bestätigung (`src/v4/sections.js`) | Ein Abschnitt entsteht erst mit der bestätigten Ankunft und behält seine Kennung `<dungeon>.l<n>_s<k>`. Erzählte Räume, Treppen und Ebenen werden abgelehnt. |
| G7 | Populationsbindung (`src/v4/population.js:23–55`, `guild.js:238–249`) | Zugehörigkeit wird am bestätigten Ort und seinen Elternorten geprüft, nie aus dem Namen abgeleitet. Jagden zählen Mitglied, Alter und Stufenfenster. |
| G8 | Mechanische Zielschlüssel (`guild.js:118–145`: `huntTargets`) | Doppelte Jagden werden über `population:<ort>` und `slot:<dungeon>:<ref>` erkannt, nicht über Titel. Das ist bereits der Exklusivschlüssel aus Fachplan D §3.3. |
| G9 | Einmalige Beute (`src/v4/loot.js:84–88`, `154`; `special_rewards.js:24–27`) | Jeder Gegner wird einmal geplündert (`looted`), Objektkennungen folgen aus Kampf und Gegner. Fremde Gruppen erzeugen nie Individuen, also weder XP noch Beute für Alaric. |
| G10 | Autoritätsgrenze (`src/v4/firewall.js:300–311`, `world.js:2267–2301`) | Die Erzählung darf Bereitschaft feststellen, aber nie abschließen, auszahlen oder ein gerade gezeigtes Angebot entfernen. |

Die Testbibliothek `tests/v4/patch8_lib.js` spielt Dungeons über den echten Hostpfad mit geskriptetem Planner und Extractor. Sie eignet sich unverändert für die Abnahme der Etappen E2, G-M6 und I-P7.

---

## 2. Tatsächlich bestätigte Fehler

### B1 · Nach einer Flucht sind die Überlebenden nicht mehr erreichbar; die Ebene bleibt bis zum Reset unräumbar [kurzfristig]

**Ablauf (Probe P4):** Alaric trifft die erste Begegnung von Ebene 1 (zwei Skelette), tötet eines und flieht. Er kehrt in denselben Abschnitt zurück.

**Beobachtet:**
- Die Engine meldet für den Rückweg „the next part of level 1 he goes into holds no foe … no fight there“, obwohl das überlebende Skelett dort gebucht ist.
- Nach der Ankunft ist niemand anwesend. Der Extractor-Katalog nennt die Kennung des Überlebenden nicht.
- Meldet die Antwort das Skelett nach seiner Art zurück, wird es abgelehnt: `dungeon_foe: only the engine adds the foes … risen bones is no encounter of this level`. Nur die exakte Engine-Referenz wird angenommen, und die steht nicht im Katalog.
- Die zweite Begegnung erscheint noch. Der Wächter erscheint nicht mehr: „previously met foes of level 1 still stand; no further encounter is placed“. Die Ebene bleibt ungeräumt.

**Ursachen:**
- `src/engine.js:936–952`: Nach Alarics Flucht verlässt der Gegner die Szene und erhält `left.at`, während Alaric im selben Raum bleibt.
- `living.js:255–263`: `nextWaiting` überspringt jede bereits getroffene Begegnung. Ein Wächter oder Boss wird erst gesetzt, wenn alle früheren Minion-Begegnungen erledigt sind.
- `world.js:932–943`: Im Living Dungeon greift die Ablehnung `dungeon_foe`, bevor der allgemeine Rückkehrpfad für zurückgelassene Gegner (`world.js:966–981`) erreicht wird.
- `living.js:1047–1053`: Der Katalog nennt Roster und Referenz nur in dem Zug, in dem die Engine die Begegnung gerade vorausgesetzt hat.
- `living.js:744–747`: Fremde Gruppen übernehmen nur ungetroffene Begegnungen. Auch die Welt löst den Zustand also nicht.

**Auswirkung:** Räumung, Siegel zur nächsten Ebene, Räumungsauftrag und Wächterbelohnung sind für den Zyklus blockiert. Der Spieler erfährt nicht, wo der Rest steht. Flucht ist ein Grundvorgang, deshalb höchste Priorität dieses Reviews.

**Einschränkung:** Die Probe zeigt das Engineverhalten mit geskripteten Modellantworten. In den archivierten Läufen auf `main` (Klartext und `.gz`; Zeilen „DUNGEON AHEAD“ in 249 Dateien) kommt die Zeile „previously met foes of level“ nicht vor. Ein natürlicher Beleg fehlt also.

### B2 · Überlebende eines alten Zyklus bleiben nach dem Reset eine dauerhafte „Gefahr auf dem Weg“ [kurzfristig]

**Ablauf (Probe P5):** Wie B1, danach verlässt Alaric den Dungeon. Nach dem Reset geht er vom Tor in den zweiten bekannten Abschnitt.

**Beobachtet:** In Zyklus 2 und in Zyklus 5 antwortet die Engine mit `[SYSTEM // CLARIFY] the way he knows to Second gallery leads back through First gallery, where he left the risen bones: does he go there? Nothing was booked`. Das Skelett trägt weiter `slot.cycle: 1` und `left.at` des ersten Abschnitts. Im neuen Zyklus kann es nicht mehr auftreten (B1, Ablehnung `dungeon_foe`).

**Ursachen:**
- `living.js:227–234`: `dungeon.reset` erneuert die Begegnungen, schließt aber die Individuen des alten Zyklus nicht ab.
- `src/v4/dungeon.js:190–192`, `227–228`: `dangerAt` wertet jede lebende Kreatur mit `left.at` als Gefahr auf einem Zwischenraum, ohne Zyklusprüfung.

**Auswirkung:** Jeder Gang über mehr als einen Abschnitt durch diesen Raum wird dauerhaft abgewiesen. Der Spieler muss jeden Abschnitt einzeln ansteuern. In einem linearen Dungeon liegt der erste Abschnitt auf jedem Weg.

### B3 · Wiederbetreten nach Reset: Direktgang in einen tiefen Abschnitt verschiebt die Begegnung [kurzfristig]

**Ablauf (Probe P1):** Alaric hat Ebene 1 der Old Crown Catacombs erkundet (Begegnungen in den Abschnitten 1, 2 und 4). Nach dem Reset geht er vom Tor direkt in Abschnitt 4.

**Beobachtet:**
- Die Engine setzt die nächste offene Begegnung (Abschnitt 2) an das Ziel: „inside level 1: a skeletal gravekeeper. If the journey reaches this section, bring exactly this encounter“. Sie wird in Abschnitt 4 gebucht (`slot.at`).
- Der Weg dorthin wird als „rooms he knows … nothing new on the way“ erzählt.
- Der Wächter erscheint erst, nachdem Alaric einen Abschnitt zurück- und wieder vorgeht. Die Zeile nennt den bekannten Abschnitt „a part of level 1 he has not seen“.

**Ursachen:**
- `src/v4/commands.js:565–578`: Bei einem Vorwärtsgang in einen bekannten Abschnitt zählt nur das Ziel, nicht die Abschnitte dazwischen.
- `living.js:299–309`: `nextSlot` setzt die Begegnung, sobald der Zielabschnitt **mindestens** so weit liegt wie ihr eigener (`section >= at`).
- Der Engine-Vorschlag derselben Datei (`living.js:342–345`, `ownSection`) verlangt bereits Gleichheit. Die Regel existiert also, wird aber an dieser Stelle nicht benutzt.

**Auswirkung:** Die Kanonregel „Begegnungen liegen in jedem Zyklus im selben Abschnitt“ (§7) wird verletzt. Am Ende der Spur steht der Spieler vor „nichts weiter“, obwohl der Wächter noch aussteht. Der Bestandstest zum Wiederbetreten prüft nur den Gang in Abschnitt 1.

### B4 · Die Räumungsgutschrift lebt nur im gekürzten `clears`-Log [später]

**Ablauf (Probe P3):** Alaric räumt Ebene 1 mit aktivem Räumungsauftrag. Danach folgen 24 weitere Räumungseinträge anderer Zyklen.

**Beobachtet:** Vorher `dungeon_clear` und READY-Siegel. Danach verweigert der Schalter mit `not_cleared`, der Auftrag bleibt aktiv, das Siegel zeigt weiter READY.

**Ursachen:** `living.js:225` kürzt `clears` auf 24 Einträge. `clearDone` (`840–852`) und `withdrawnEvents` (`780–788`) lesen Alarics Gutschrift nur dort.

**Auswirkung:** Selten und spät. In der Abwesenheitsmessung P2 entstanden in den Mossback Warrens bis zu 10 Einträge in 24 Spieltagen, also frühestens nach rund zwei Monaten Spielzeit ohne Abgabe. Danach kann eine fremde Räumung den längst verdienten Auftrag auch noch scheitern lassen.

### B5 · Ebene und Zyklus sind kein eindeutiger Schlüssel einer Räumung [Fachplan]

**Ablauf (Probe P6):** Alaric steht auf Ebene 1, während der Reset fällig wird. Die Ebene wird für ihn zurückgehalten. Er räumt sie, geht hinaus, die Ebene erneuert sich, er räumt sie erneut.

**Beobachtet:** Zwei Events `dungeon.cleared` mit `floor: 1, cycle: 2, credit: pc`. Die Individuen der ersten Räumung tragen gemischt `slot.cycle` 1 und 2, ihre Referenzen lauten weiter `_c1_`.

**Ursachen:** `living.js:661–684` erhöht `x.cycle` sofort, lässt aber den zurückgehaltenen Lauf stehen. `slotEntityEvents` (`363–373`) und `clearEvents` (`773`) stempeln danach den neuen Zyklus auf den alten Lauf.

**Auswirkung heute:** gering, kein Zeitgewinn für den Spieler. Für Fachplan D (`clear:<dungeon>:<floor>:<cycle>`), die Taten aus E4 und die Gründungsbelohnung aus G-M6 ist der Schlüssel aber nicht eindeutig.

### B6 · Zwei Produktpfade behandeln „fremde Abenteurer nehmen Arbeit weg“ gegensätzlich [Nutzerentscheidung]

- **Weltpfad:** `world.js:2289–2298` lehnt ab, dass ein fremder Abenteurer ein Tagesangebot entfernt (`board_stable_player`). `takenByOthers` läuft auf Pfad C gar nicht (`commands.js:1798`).
- **Dungeonpfad:** `living.js:775`, `779–788` setzt ein gelistetes Räumungsangebot auf `taken_by_other` und einen aktiven Räumungsauftrag auf `failed`, sobald eine fremde Gruppe die Ebene zuerst räumt. Das Brett wird dabei nicht nachgeführt (kein `board.refreshed`). Der Bestandstest „patch 8 (3)“ erwartet dieses Verhalten.
- **Kanon §6:** „Angebote nicht heimlich durch fremde Abenteurer entfernen.“

**Häufigkeit (Probe P2, 8 Seeds, je 8 volle Zyklen ohne Alaric):** Fremde Gruppen räumten Ebene 1 der Catacombs in 15 von 64 Zyklen (23 %), der Warrens in 29 von 64 (45 %). Ein angenommener Räumungsauftrag, den Alaric einen Zyklus liegen lässt, scheitert also mit spürbarer Wahrscheinlichkeit.

Das gelistete Angebot widerspricht dem Kanonsatz. Ob ein aktiver Auftrag scheitern soll, ist eine Fachentscheidung aus Patch 8, die durch die spätere Regel zum stabilen Tagesbrett nie neu bestätigt wurde.

---

## 3. Konkrete Risiken der Zustands- und Ereignisübergänge

| Nr. | Risiko | Codepfad | Einordnung |
|---|---|---|---|
| R1 | Das Tagesbrett wird gebucht, bevor Alaric die Halle erreicht. Erreicht die Antwort die Halle nicht, existieren Angebote und neue Jagdorte (`known: 'reported'`) trotzdem, und das Brett gilt für den Tag als erneuert. | `commands.js:1801–1805` (Buchung), `1814–1818` (nur die Anzeige ist bedingt) | Risiko, nicht reproduziert [später] |
| R2 | Der Statuswechsel prüft den Ausgangszustand nicht. `quest.status` setzt jeden Zielstatus; nur die Aufrufer sichern ab. Mit Teilabgabe und Unmöglichkeit aus Fachplan D kommen weitere Aufrufer dazu. | `src/v4/domain.js:239–254` | Risiko [Fachplan D] |
| R3 | Auszahlung und Questlevel stammen ungeprüft vom Brettgenerator. Das Schema verlangt nur `payout_cp ≥ 0`; ein Wert außerhalb des Richtwerts erzeugt nur einen Audit-Vermerk. | `guild.js:616`, `1266` | Risiko; für Räumungen durch E1/W3-a abgedeckt, für Jagden offen |
| R4 | Ein verhandeltes Kampfende gibt keine Beute, auch nicht für Gegner, die vorher im selben Kampf fielen. Sie werden nie als geplündert markiert. Ein so gefallener Wächter verliert seine Sonderbelohnung. | `engine.js:967`, `loot.js:88` | Risiko, nicht reproduziert [später] |
| R5 | Der Reset vernichtet jedes Objekt auf einer erneuerten Ebene, das Alaric nie hielt. Künftige Auftrags- oder Ankerobjekte im Dungeon wären betroffen. | `living.js:691–699` | Risiko [Fachplan D, G] |
| R6 | Der Erstsieg wird durch Durchsuchen aller Entitäten bestimmt. Die Regel hält nur, solange Entitäten nie archiviert werden. Ob Fachplan F das vorsieht, wurde hier nicht geprüft. | `special_rewards.js:24–27` | Risiko [Fachplan G] |
| R7 | Der Return Stone versetzt nur Alaric. Begleiter bleiben im Raum zurück und belegen weiter Plätze. | `living.js:881–893`, `src/state.js:174–186` | Fachfrage, kein Kanonsatz dazu |
| R8 | Nach dem zweiten fälligen Reset wird auch die Ebene erneuert, auf der Alaric steht. Anwesende Gegner des alten Laufs bleiben als Individuen ohne Begegnung zurück (gleiche Klasse wie B2). | `living.js:669–670` | Risiko, nicht geprüft |
| R9 | Die Menge einer Dungeonjagd wird am Zyklus des Brettlesens festgelegt, die Art je Zyklus neu gezogen. Die Menge kann in einem einzelnen Zyklus unerreichbar sein; Kills summieren sich aber über Zyklen. | `living.js:144`, `guild.js:1163` | theoretisch, niedrig |

Nicht geprüft wurden Kapitulation und Tod Alarics im Dungeon sowie die Fallen auf dem Weg aus einem Dungeon heraus.

---

## 4. Unnötige Dopplungen und Vereinfachungsmöglichkeiten

- **V1 · Altpfade in der Vertragslogik.** `guild.js` enthält rund 12 Ruleset- und 19 Pfadschalter, `commands.js` rund 40 und 104, `world.js` rund 45 und 83 (Zählung per Textsuche). `contractReady` kennt dadurch fünf Erfolgswege (`dungeon_clear`, `engine_count`, `goods`, `story_outcome`, `legacy_verification`). Seit der Entscheidung „keine Spielstandspflicht vor der Beta“ dienen Pfad A und Ruleset 1 nur noch alten Replays. Fachplan D würde sonst einen sechsten Weg danebenstellen. Empfehlung: vor D1a entscheiden, welche Altwege entfallen.
- **V2 · „Welcher Abschnitt gehört zu welcher Begegnung“ steht dreimal** im Code: `nextSlot` (`living.js:305–309`), `ownSection` (`living.js:344`) und `trackOf` (`sections.js:24–31`), mit zwei verschiedenen Vergleichen. Eine gemeinsame Funktion behebt B3 nebenbei.
- **V3 · Ebenen und Dungeons werden viermal aus Text gelesen** (`living.js:830`, `guild.js:917`, `guild.js:1146`, `dungeon.js:437`), obwohl `q.clear`, `q.dungeon` und `q.floor` seit Patch 8.1 gebucht sind. Laufzeitleser sollten nur die Felder nutzen; das Textlesen gehört allein in `parseBoard`.
- **V4 · Vier Wege, auf denen ein Angebot verschwindet:** Weltmeldung (`world.js:2267–2301`), fremde Räumung (`living.js:779–788`), Tagesablauf (`commands.js:1804`) und `takenByOthers` (`guild.js:1322–1340`, auf Pfad C tot, Rate 0). Nur einer führt das Brett nach. Eine Funktion mit Grund klärt auch B6.
- **V5 · Drei Rückkehrmechaniken für zurückgelassene Gegner:** exakte Referenz (`world.js:884–924`), eine Kreatur gleicher Art (`966–981`), Gruppe kurz danach (`1018–1030`). Im Dungeon ist nur die erste erreichbar. Dort sollte allein das Roster der Begegnung gelten; das ist zugleich die Korrektur für B1.

Keine der Vereinfachungen ändert eine Spielregel.

---

## 5. Technische Voraussetzungen für kommende Fachpläne

| Bedarf | Fachplan | Stand im Code | Lücke |
|---|---|---|---|
| Exklusivschlüssel `population:` und `slot:` | D §3.3 | vorhanden (`guild.js:118–134`) | `slot:` enthält die Zyklusreferenz (`…_c<n>_l<n>_e<n>`) und ist nicht zyklusstabil; das Format ist im Plan offen. |
| Leistungsschlüssel `clear:<dungeon>:<floor>:<cycle>` | D §3.3, O7-A | `dungeon.cleared` trägt `cycle` | nicht eindeutig (B5); Gutschrift nur im gekürzten Log (B4). |
| Vergleich nach Eventreihenfolge (`turn.seq`) | D §8.1, §9.2 | Annahme und Tod werden zugweise verglichen (`guild.js:225–229`) | feinere Position fehlt. |
| Abschluss nur aus `active`, Ergebnisstufen | D §9.4, N14 | nur in `completeContract` (`guild.js:559`) | Reducer prüft nicht (R2). |
| Gefolge und gemischte Gruppen | E2, I-P7 | ein Körperbau je Begegnung (`living.js:137–155`, `334`, `345`); ein Erledigt-Prädikat (G2) | `slotForNew` und `slotEntityEvents` setzen einen Anker und eine Anzahl voraus (im Fachplan I bereits belegt). |
| Räumungslevel aus der Etage | E1/W3-a | Spannen stehen im gebuchten `dungeon.established` (`living.js:183–188`) | keine Lücke; reine Brettänderung. |
| Erste eigene Räumung, Gründungsbelohnung | E4, G-M6, I DG-05 | Erstsieg je Rolle über Entitätensuche (R6) | dauerhafter Vermerk je Dungeon und Ebene fehlt. |
| Tat „ohne Rast“, Solo-Räumung | G10-B, E-K1 | Ein- und Austritt nur abgeleitet (`insideOf`); `dungeon.pass` existiert nur bei Gebühr | kein Expeditionsdatensatz (Eintritt, Austritt, Teilnehmer). |
| Anker überstehen den Reset | G §3.4, D2 | `decayEvents` schont nur, was Alaric hielt | Ausnahme für Auftrags- und Ankerobjekte fehlt (R5). |
| Regionen als Elternorte, `near` am Habitat | I-N4, G §3.3 | Habitat hängt am Ort oder Reich (`guild.js:1278–1282`) | in den Plänen bereits belegt. |
| Individuen eines Zyklus sauber beenden | E2 (Gefolge wandert nie), G-L4 | fehlt (B2, R8) | Voraussetzung, sobald Begegnungen mehr Mitglieder haben. |

Bereits durch die Pläne selbst belegt und hier nicht erneut untersucht: Brettlevel und -lohn (QUEST-14), der strikte Wechsel bei `count [1,2]`, das Promptbeispiel `guild.js:808`, Habitate ohne Populationsgröße.

---

## 6. Empfohlene Behandlung und Priorität

| Rang | Punkt | Behandlung |
|---|---|---|
| 1 | B1, B2 | **Kurzfristig, vor dem nächsten persönlichen Dungeontest.** Eine getroffene, unerledigte Begegnung muss in ihrem Abschnitt wieder geführt werden (Roster in DUNGEON AHEAD und Katalog, Annahme nach Roster statt nur exakter Referenz). Der Reset muss die Individuen des alten Laufs abschließen. Rot-Grün-Tests liegen mit P4 und P5 praktisch vor. |
| 2 | B3 | **Kurzfristig, kleiner Eingriff.** Eine gemeinsame Abschnittsregel (V2); ein Gang durch bekannte Abschnitte endet am ersten Abschnitt mit offener Begegnung, wie heute schon bei einer Falle. |
| 3 | B6 | **Nutzerentscheidung.** Gelistete Angebote dem Kanonsatz angleichen; für aktive Räumungsaufträge entscheiden, ob fremde Räumung sie beendet, ruhen lässt oder unberührt lässt. Danach V4. |
| 4 | B4, B5, R2, R5, R6 | **Mit D1a bündeln.** Gutschrift und Erstsieg als dauerhafte Vermerke, eindeutige Zykluskennung des zurückgehaltenen Laufs, Übergangsprüfung im Reducer, Reset-Ausnahme für Auftragsobjekte. Jede dieser Lücken ist klein, alle sind Voraussetzungen der neuen Schlüssel. |
| 5 | V1, V3, V5 | **Vor D1a entscheiden,** damit Vertrag v2 nicht neben die Altwege gebaut wird. |
| 6 | R1, R3, R4, R7–R9 | **Beobachten.** R7 ist eine Fachfrage zur Party, R3 gehört zur Brettkalibrierung in Fachplan E. |

Die Reihenfolge ist eine Empfehlung dieses Reviews, keine Freigabe. Neue Mechanik, Balance und Weltankerarchitektur waren nicht Gegenstand.

---

## Anhang: Proben und Grenzen

Alle Proben laufen offline am Commit `eddeb001` über `tests/v4/patch8_lib.js` (echter Hostpfad, geskriptete Planner- und Extractorantworten, Standard-Seed 7, Old Crown Catacombs). Kein Providerrequest, kein Browser, keine Produktänderung. Die Skripte liegen nicht im Repository; die Abläufe sind hier vollständig beschrieben.

| Probe | Ablauf | Ergebnis |
|---|---|---|
| P1 | Ebene 1 vollständig erkunden, hinaus, 3 und 6 Tage warten, vom Tor per `go` in den letzten bekannten Abschnitt, dann zurück und vor | Begegnung des Abschnitts 2 wird in Abschnitt 4 gebucht; Wächter erst nach Zurück-und-Vor (B3). Nebenbefund: nach 3 Tagen hatte eine fremde Gruppe bereits die erste Begegnung genommen. |
| P2 | 8 Seeds, je Dungeon 24 Tage in Halbtagsschritten ohne Alaric, Catacombs und Warrens | Ebene 1 von anderen geräumt in 15/64 und 29/64 vollen Zyklen (B6). |
| P3 | Räumungsauftrag über `bookBoard`, Ebene 1 räumen, 24 `dungeon.cleared` anderer Zyklen einspielen | `dungeon_clear` wird zu `not_cleared`, READY-Siegel bleibt (B4). |
| P4 | Erste Begegnung treffen, angreifen, fliehen, hinaus und zurück; Überlebenden nach Art und nach Engine-Referenz melden; weiter bis zum Ende der Ebene | „holds no foe“, Art abgelehnt, Referenz angenommen, Wächter nie gesetzt (B1). |
| P5 | Wie P4, danach Reset, `go` vom Tor in Abschnitt 2 in Zyklus 2 und 5 | CLARIFY in beiden Zyklen (B2). |
| P6 | In Abschnitt 1 den Reset abwarten, Ebene räumen, hinaus, erneut räumen | zwei Räumungen mit gleichem Zyklus und gleicher Ebene (B5). |

**Bestandstests:** 168 von 168 grün in 17 Dateien (`patch8`, `patch83`, `patch843`, `location190_sections`, `bossloot193`, `pulse_b`, `r277_gate_group`, Brett- und Vertragstests). Die vollständige Node-Suite wurde nicht ausgeführt.

**Grenzen:**
- `world.js` (4.388 Zeilen) wurde nur in den Teilen zu Kreaturen, Ankunft, Auftragsbereitschaft und Angeboten gelesen.
- Die Proben belegen Engineverhalten, nicht Modellverhalten. Ob Narrator und Extractor B1 in natürlichem Spiel gelegentlich umgehen, ist offen.
- Keine Dungeon-Simulationsserien, keine Balanceaussagen, keine Prüfung von Kampfmechanik, Reise, PULSE, Namen und Party.
- Die Anforderungen der Fachpläne D, E, G und I wurden aus den Plandokumenten auf `main` übernommen, nicht neu bewertet.

---

<a name="bestaetigte-nutzerentscheidungen-dungeon-quest-review"></a>

## 7. GPT-Gegenreview und bestätigte Nutzerentscheidungen (01.12.2026)

Nutzer hat alle GPT-Empfehlungen übernommen: **DQ1-B, DQ2-A, GPT-DQ-01–08**. Der ursprüngliche Fable-Bericht einschließlich Proben bleibt unverändert. Basis der unabhängigen statischen Prüfung: `eddeb001` (.279 final). Fables 168 Bestandstests und sechs Offline-Proben sind berichtete, nicht von GPT erneut ausgeführte Ergebnisse; kein natürlicher Beleg für B1–B3 nach Flucht/Reset. GPT hat die Produktpfade in `living.js`, `dungeon.js`, `commands.js`, `world.js`, `guild.js`, `sections.js`, `domain.js`, `engine.js`, `state.js`, `loot.js` und `special_rewards.js` statisch geprüft. B1–B6 bestätigt. B5 höher gewichtet: `clearEvents` nutzt auch für `recordWork` den globalen Zyklus; betrifft bereits Partyarbeit. G4 präzisiert: READY wird abgeleitet, dann als Objektmarkierung gespeichert (`slipMarks`); Anzeige und Abgabe können bei B4 auseinanderlaufen. B1-Roster muss tatsächlichen Ort (auch Wanderbegegnung) berücksichtigen, nicht blind den festen Slotabschnitt. R1/R2/R3/R5/R6/R7/R8 als Codepfad bzw. Risiko bestätigt, R4/R9 Beobachtung. V1 nur gezielt, ENT-80/128 unverändert.

| Entscheidung | Bestätigter Inhalt | Register |
|---|---|---|
| DQ1-B | Gelistete Tagesangebote bleiben bis zum regulären Tagesablauf verfügbar, angenommene gewöhnliche Räumungsaufträge über Resets hinweg aktiv. Fremde Gruppen räumen weiterhin tatsächlich, öffnen gegebenenfalls Siegel und erhalten ihren eigenen Credit; Alaric bekommt keinen fremden Sieg. Bei fremder Räumung verständlicher Zustand und Möglichkeit eigener Räumung nach Erneuerung. Keine künstliche Reservierung für Alaric, kein automatisches Scheitern oder Entfernen wegen fremder Räumung; bereits erworbene Gutschrift bleibt. Explizit zyklusgebundene Sonderverträge erst nach gesonderter Entscheidung. | [ENT-344](../ideenregister/REGISTER.md#ent-344) |
| DQ2-A | Ein Return Stone transportiert nur den Anwender Alaric; keine automatische Teleportation der Party. Vor der Verwendung muss verständlich sein, dass Begleiter zurückbleiben. Zurückbleibende Begleiter behalten Identität, tatsächlichen Ort, korrekten Anwesenheits-/Partystatus und Kapazitätswirkung. Keine stillschweigende Auflösung, keine ungefragte Mitreise, keine neue Gruppenökonomie. Gemeinsame Nutzung mehrerer Stones bleibt spätere Idee, keine Freigabe. | [ENT-345](../ideenregister/REGISTER.md#ent-345) |
| GPT-DQ-01 | Nach eigener Flucht oder sonstiger Trennung die bestehende unaufgelöste Begegnung am tatsächlichen Ort mit denselben Individuen, verbleibenden HP und Status wieder zugänglich machen; bekannte Referenzen in DUNGEON AHEAD und Extractor bedarfsgerecht bereitstellen. Rückkehr in denselben Raum, Rückweg und wandernde Minions schützen. Keine Artgleichheits-Neuerzeugung, keine Wiederbelebung, kein zusätzlicher XP-/Lootcredit. | [ENT-346](../ideenregister/REGISTER.md#ent-346) |
| GPT-DQ-02 | Reset beendet ausschließlich die erneuerten Etageninstanzen und ihre alten aktiven Encounterbezüge; historische Individuen und Belege bleiben. Ablauf nicht als Tod, Flucht, Kapitulation, Sieg, Loot oder Questcredit ausgeben. Alte Gegner nicht mehr als aktuelle Gefahr, Gegnerreferenz oder aktive Szene behandeln; erzwungenen Reset bei Anwesenheit und wartende Begleiter als Schutzfälle prüfen. Keine Änderung von Resetdauer oder Kampf-/XP-Regeln. | [ENT-347](../ideenregister/REGISTER.md#ent-347) |
| GPT-DQ-03 | Globalen Resetkalender, feste Etage/Slotdefinition und konkrete Etageninstanz unterscheiden. Eine zurückgestellte Etage behält ihre Instanz bis zum tatsächlichen Reset. Begegnungs-, Räumungs-, Sonderbelohnungs-, Questarbeits- und spätere Leistungsschlüssel konsistent auf tatsächliche Instanz bzw. konkretes Belegevent beziehen; Erstbelohnungsschlüssel nach Dungeon/Etage/Rolle bleibt ein davon getrennter einmaliger Anspruch. Keine doppelten Credits bei wiederholter Auswertung; strukturelle Grundlage mit B1–B3/B5, D/E/G-Ausbau später. | [ENT-348](../ideenregister/REGISTER.md#ent-348) |
| GPT-DQ-04 | Eine autorisierte Etappe verarbeitet bekannte Abschnitte, tatsächliche Hindernisse, Begegnungen und Fallen in ihrer Wegreihenfolge. Der erste reale Halt begrenzt Ankunft, Zeit, Folgeaktionen und weitere Würfe/Reservierungen. Sichere Abschnitte kompakt durchlaufen; keine Pflichtnachricht je Raum, keine automatische Attacke oder Preisgabe verborgener Gegner. Bestehende Wanderbegegnung, Heimlichkeit, Tor, Siegel und PULSE-Schutz erhalten; gemeinsame autoritative Etappe nach ENT-311 nutzen. | [ENT-349](../ideenregister/REGISTER.md#ent-349) |
| GPT-DQ-05 | Erworbene Gutschrift unabhängig von gekürzter Anzeigehistorie und späterer Fremdräumung aus konkreten Events bzw. auftragsbezogenem Fold-Zustand erhalten. READY-Siegel, Abgabeberechtigung, Partyarbeit und Auszahlung konsistent; nur tatsächliche Leistung seit Annahme in Eventreihenfolge. Keine doppelte Zahlung, XP oder Tat. Revision entfernt die jeweilige Leistung. B4 spätestens D1a, bei B6-Änderung den Schutz bereits erworbener Ansprüche unmittelbar nachweisen. | [ENT-350](../ideenregister/REGISTER.md#ent-350) |
| GPT-DQ-06 | D1a: vorbereitete oder im Weltbestand existierende Angebote und Jagdorte verleihen kein Spielerwissen vor bestätigtem Lesen/legitimem Bericht; Ankunft, Publikation/Anzeige und Offenlegung in Eventreihenfolge. Kombinierte Ankunft und Lesen ohne Zusatzpflichtzug; kein Board-/Wissensverlust durch ausbleibende Ankunft, kein zweiter Generatoraufruf als Selbstzweck. Gemeinsame D/G-Anker und organisches Ortswissen schützen. | [ENT-351](../ideenregister/REGISTER.md#ent-351) |
| GPT-DQ-07 | F5a/F5b: tatsächlich relevante aktuelle Begegnungs-, Etagen-, Weg- und Gegnerreferenzen einschließlich verbliebener Individuen vor optionaler Katalogkürzung schützen. Perspektivfilter und wirkliche Erreichbarkeit berücksichtigen; unbekannte Gegner und verdeckte Merkmale nicht als Spielerwissen ausgeben. Historische/abgelaufene Roster nicht in aktive Pflichtdaten aufnehmen; keine zusätzlichen Modellaufrufe und keine pauschale Budgetanhebung. | [ENT-352](../ideenregister/REGISTER.md#ent-352) |
| GPT-DQ-08 | Historische Kampf-, Loot-, Questarbeits- und Tatenbelege nicht ungeprüft entfernen, insbesondere bei Reset und F-Persistenz/Fold. Eindeutige Altpfade nur mit passendem Paket bereinigen; ENT-80/128 (Delivery/Escort erst nach D2a-Bewährung und gesonderter Entscheidung) sowie gemeinsame Mechanismen und sinnvolle Regressionen erhalten. V2/V5 mit Dungeonfix, V3/V4 mit zuständigem Questpaket; keine flächendeckende Legacy-Bereinigung. Fable-R4/R9 und Balance weiter beobachten; keine neue Mechanik-/Budget-/Spielfreigabe. | [ENT-353](../ideenregister/REGISTER.md#ent-353) |

### Paketzuordnung und Übergabe an die bereits laufende .280-Arbeit

**Nutzer meldet .280 bereits in Bearbeitung.** Beim Dokumentationsabgleich war Remote-HEAD des Entwicklungsbranches `eddeb001`; ungepushte Arbeit ist nicht einsehbar. Keine zusätzliche Produktimplementierung durch GPT, kein konkurrierender Auftrag. Nach Abschluss bzw. an einem sicheren Zwischenstand derselben Claude-Sitzung tatsächlichen Diff und offene Befunde abgleichen. Wenn noch passend integrierbar, zusammenhängendes Dungeon-Grundlagenpaket ergänzen; sonst fokussierter Folgepatch vor dem nächsten persönlichen Dungeontest. Keine bereits behobenen Fälle erneut bauen und keinen laufenden Abnahme-/Freeze-Schritt ungeprüft erweitern.

| Befund | Zielpaket / Behandlung |
|---|---|
| B1, B2, B3, B5, R8, V2, V5 | Kurzfristige Dungeon-Grundlage vor persönlichem Dungeontest: vorhandene Gegner und tatsächliche Etageninstanz, Ablauf ohne Scheinsieg, tatsächliche Wegreihenfolge. Mit .280 Reise-Restauftrag abstimmen ([B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#dungeon-quest-gegenreview-schnittstelle)). |
| B6 / DQ1-B, V4 | Gewöhnliche Clear-Aufträge stabil halten, reguläre Tagesabläufe erhalten, nachvollziehbare Anzeige. Kurzfristig mit Dungeon-Grundlage, falls passend; sonst gesondert vor D1a. Schutz erworbener Credits unmittelbar nachweisen. |
| B4, R1, R2, R5, V3 | Spätestens D1a: dauerhafter Credit, READY, Status/Idempotenz, tatsächliche Boardkenntnis und Ankerobjekte ([D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#dungeon-quest-gegenreview-schnittstelle)); B4 bei B6-Korrektur bereits insoweit vorziehen, wie Schutz bestehender Ansprüche nötig. |
| R3 | E1/W3-a und D-Boardkalibrierung; Jagden separat, keine neue harte Lohnkappe. |
| R6, B5-Folgen, gemischte Gegner | E2/E4, G-M6/G-L4 und I-P7: Lebenszyklus vor Ausbau, dauerhafte Erst-/Tatschlüssel, Gefolge individuell ([E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#dungeon-quest-gegenreview-schnittstelle), [G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#dungeon-quest-gegenreview-schnittstelle), [I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#dungeon-quest-gegenreview-schnittstelle)). |
| R7 / DQ2-A | Persönlicher Return Stone bleibt; vor Verwendung Trennung klar machen und tatsächlichen Parteizustand erhalten. Kleiner Schutzfall in Dungeon-/Party-Restpaket, keine Gruppenökonomie. |
| F5/F4/F12/F6-Schnittstelle | [F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#dungeon-quest-gegenreview-schnittstelle): legitime aktuelle Roster/Referenzen als Pflichtdaten, Invarianten und historische Belege schützen. Reihenfolge F-P1 unverändert. |
| V1, R4, R9 | Wartung nur paketbezogen; alte Delivery/Escort erst nach D2a-Bewährung und gesonderter Entscheidung. Loot bei Verhandlung und zyklusübergreifende Jagd beobachten, keine Regeländerung. |

**Abnahmeschutz:** gezielte Rot/Grün-Fälle für Flucht/Rückkehr in denselben Raum, Hin-/Rückweg, wandernde Minions, gleiche Individuen/HP, zurückgestellten und erzwungenen Etagenreset, keine Phantomgefahr oder Scheinsiege, Begegnung/Falle in tatsächlicher Wegreihenfolge (auch Falle hinter Halt), Partyarbeit und Return Stone. B6/B4: fremde Räumung, Tageswechsel, eigener Clear, mehr als 24 spätere Clears, Abgabe genau einmal. D1a: tatsächliche Boardkenntnis, Ankerobjekte und Statusübergänge. Neue Kampagne, Save/Reload und Revision innerhalb des Builds; normale finale Node-Suite, gezielte Hostpfade nach Änderung, keine wiederholte Vollhistorienserie. Keine kostenpflichtigen Anfragen oder persönliche Freigabe.
