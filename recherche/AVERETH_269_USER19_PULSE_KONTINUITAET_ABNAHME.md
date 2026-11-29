# Avereth .269 · PULSE-Balance, Nebenhandlungen und Weltkontinuität (User19) · Umsetzung und Abnahme

29.11.2026 · Build `4.3.0-c.6.6.269` auf `experiment/211-openrouter-helper-single-runner` · Basis `67d39aadee9c118df2aa317dff0f5414913a50f0` · Produktcommit [`95787651`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6)

Die Umsetzung stammt von Claude, auf ausdrücklichen Nutzerauftrag. Codex war für diese Woche am Kontingentlimit. Grundlage: [GPT-Review](../testrun_10b/user-20261129-004725-268/REVIEW.md), [Claude-Gegenreview](../testrun_10b/user-20261129-004725-268/CODEX_GEGENREVIEW.md), [PULSE-Designidee](../testrun_10b/user-20261129-004725-268/PULSE_DESIGN_IDEE.md) und [Spielerfeedback](../testrun_10b/user-20261129-004725-268/PLAYER_FEEDBACK.txt).

Für diese Arbeit gab es keinen Providerrequest, keine Änderung am persönlichen SillyTavern-Profil und keinen Neustart der Kampagne. Der Narrator Contract hat nur eine neue Revisionszeile bekommen. [Vollständiger Produktdiff .268 → .269](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/67d39aadee9c118df2aa317dff0f5414913a50f0...957876512408e64923ecd1b9ab04f3e21c1576d6)

## 1. Kurzfassung

| AP | Ergebnis | Rot → Grün (User19-Original) |
|---|---|---|
| 1 PULSE | additive Chance mit Kappe und drei Zählbereichen; der Dungeon behält seine bisherige Formel | erste Reise nach der üblichen Eröffnung: 50,75 % → 10 % |
| 2 Ortsreferenz | flaches `person.new.at` wird beim Einlesen in die verschachtelte Form umgeschrieben | M16: 6 Ablehnungen → Holzfäller, Thread und Fakten bleiben; die Tochter bleibt Szenenatmosphäre |
| 3 Standpunkt | aus mehreren Erzählsätzen zusammengesetztes Zitat zählt, wenn jeder Teil belegt ist; ein Fehlschlag wird diagnostiziert | M18: stiller Verlust → Standpunkt übernommen |
| 4 Abstecher | `scene.approaching_at`; Schwelle, Torweg und Restweg gelten nur am Halt; Reisezeile und kompakte Questzeile | T11: volle Mossback-Erinnerung → „JOURNEY … side way“ plus eine Hintergrundzeile |
| 5 Dungeonverbindung | Korrektur nach `dungeon_way` | M20: keine Rückmeldung → „not an established way into Mossback Warrens; where it leads is not yet known“ |
| 6 Gildenquest | freier Fakt über einen Auftrag wird zur Questnotiz unter dem Enginestatus; Statuskorrektur bei nicht angenommenem Auftrag | M12: Fakt „spoken for“ → Notiz, Auftrag bleibt listed, Korrektur „still LISTED“ |
| 7 Gegenstände | `equipment:false` und Besitzer eines vorgezeigten Gegenstands in der Extraktion; keine Ausrüstungswerte allein aus dem Namen | Messstab: Fokus MATK 10, frei nehmbar → Werkzeug ohne Profil, im Besitz der Clerk, TAKE wird zur Anfrage |

## 2. Umsetzung

### AP1 · PULSE

- **Formel.** `rules.pulse.additive` mit Grundwert 3; Innenraum +0, Straße +2, Reise +7, Wildnis +12. Abend +2 und Nacht +5 nur bei Reise und Wildnis. Dazu +1 je Fehlwurf, höchstens +10, Kappe 40 % (`pulse.js` `pulseWindow`).
- **Dungeon.** Er behält `pulseChance` (Tabelle `base.dungeon`, Fehlwurfformel) und bekommt seinen eigenen Zähler.
- **Zählbereiche.** `PULSE_REGION`: Reise und Wildnis zählen als `outdoor`, Straße und Innenraum als `settlement`, der Dungeon als `dungeon`.
  - Ein geschlossener Wurf erhöht nur den Zähler seines Bereichs.
  - Ein offenes Fenster setzt nur den Zähler seines Bereichs zurück.
  - Gezählt wird in `domain.js` beim Falten jedes gespeicherten `pulse.rolled`.
- **Bestehende Kampagnen.** Sie brauchen keine Migration: Die Zähler entstehen beim Falten aus ihren gespeicherten Würfen. Gespeicherte Würfe und Events bleiben unverändert. `misses` wird für ältere Leser weitergeführt.
- **Ohne Wurf.** Ausgeschlossene Züge, Kampf, Wiederverarbeitung, Systemaktionen und Pausenblöcke erzeugen wie bisher kein `pulse.rolled` und damit auch keinen Zählerfortschritt.
- **Event.** `pulse.rolled` hat jetzt `v: 2` und das Feld `region`. `misses_before` ist der verwendete Bereichszähler.
- **Unverändert:** Auswahl der Ereignisarten, Rastunterbrechung, Dungeonbegegnung, Suche, Kampf, Ausschlüsse, deterministischer Wurf.

**Nachrechnung der endgültigen Variante** auf den 494 deduplizierten historischen Würfen aus 72 Folgen. 4.000 Monte-Carlo-Läufe mit dem Produktcode (`pulse_sim269.mjs`), Dungeon mit eigenem Zähler und bisheriger Formel:

| | .268 | .269 |
|---|---:|---:|
| Reise | 45,9 % | 11,7 % |
| Wildnis | 26,5 % | 18,2 % |
| Straße | 13,0 % | 7,5 % |
| Innenraum | 8,3 % | 5,9 % |
| Dungeon | 19,0 % | 16,8 % (gleiche Formel, eigener Zähler) |
| Fenster je 10 berechtigte Würfe | 1,93 | 0,96 |
| erste Dungeonreise mit Ereignis | 47,2 % | 10,6 % |

Es gibt keine Routenbewertung und keine Gefahrenkarte. Abgestimmt ist nichts auf den User19-Seed.

### AP2 · Ortsreferenz bei NPC-Erstellung

`extract.js` `flatNewPlaceRefs` greift nur in genau einem Fall: Bei `person.new` hat `at.new` die Form `{new: String, kind, parent}` und enthält keine weiteren Schlüssel.
- **Ein passendes `arrive`.** Nennt genau ein `arrive` derselben Antwort denselben Ort (Name, und Art und Elternort, wo beide sie angeben), wird dessen Ortsreferenz übernommen.
- **Kein eindeutiges `arrive`.** Sonst wird dieselbe Angabe nur verschachtelt.
- **Was unverändert bleibt.** Unvollständige, mehrdeutige oder andere Deltaarten werden nicht angefasst. Es entsteht keine zusätzliche Reparaturrunde und kein neuer Ort.

### AP3 · Standpunkt

`narration_evidence.js` `narratedSummary` nutzt die bestehende `narratedEvent`-Prüfung.
- **Übernahme.** Ein zusammengesetztes Zitat (getrennt an „, and“, „, then“, „;“ oder Punkt) zählt nur, wenn jeder Teil erzählt ist, in der Reihenfolge der Antwort steht und im selben oder direkt folgenden Satz liegt.
- **Keine Ausweitung.** Bestätigt wird nur, was die Teile selbst sagen. Verneinte, geplante, erinnerte oder berichtete Teile werden wie bisher abgelehnt.
- **Diagnose.** Ein nicht übernommener Standpunkt erscheint als `delta.rejected` mit `type: expected` und `rule: standpoint_evidence`, samt Grund (`world.js`).

### AP4 · Abstecher und aktive Quest

- **Reisebezug nur am Halt.** `scene.approaching_at` merkt sich, wo die Reise vor dem Dungeon anhielt. `approachingHere()` liefert das Ziel nur dort. Alte Zustände ohne das Feld verhalten sich wie bisher.
- **Angepasste Stellen.** Reservierte Schwellenbegegnung (`thresholdSlot`), Torweg-Ersetzung (`commands.js`), Restweghinweis (`movement.js`), Planner-Katalog (`catalog.js`) und Extraktionshinweis (`runtime.js`).
- **Unverändert.** Der Plannerhinweis zur möglichen Fortsetzung („His earlier journey stopped short of …“) bleibt, ebenso die Zielidentität bei der Rückkehr.
- **Narrator** (`context.js`):
  - Am Halt: `JOURNEY — on his way to X, not reached yet; he stopped here.`
  - Auf dem Abstecher: ursprüngliches Ziel, Halt, aktueller Ort als selbst gewählter Seitenweg, kein etablierter Weg ins Ziel und spätere Fortsetzung als Spielerwahl.
  - Aufträge dieses Dungeons stehen dann als eine Hintergrundzeile statt als vollständige Questerinnerung. So behalten die Nebenhandlung und ihre Threads Platz im Budget.
- **Ausgeschlossen.** Keine automatische Rückführung und keine erzwungene Aufgabe des Reiseziels.

### AP5 · Abgelehnte Dungeonverbindung

Bei `dungeon_way` von außerhalb des Dungeons schreibt der bestehende Korrekturmechanismus eine sachliche Zeile für die nächste Narration: „The <way> at <place> is not an established way into <Dungeon>; where it leads is not yet known.“
- Ob die Tür verschlossen oder passierbar ist, wird nicht behauptet.
- Die Topologie bleibt geschützt; es gibt keine nachträgliche Genehmigung.
- Für eine erzählte Ankunft im Dungeon gilt die vorhandene Korrektur „Alaric is still in …“.

### AP6 · Gildenqueststatus

- **Statusbehauptungen.** Erkannte Statusbehauptungen lehnt die Firewall weiter mit `engine_owned_fact` ab, einschließlich der bisherigen Statuskorrekturen.
- **Übrige freie Fakten.** Jeder andere freie Fakt über einen Gildenauftrag wird vor der Firewall zur Notiz `quest.detail` (`firewall.js` `contractFactNote`, `world.js`). Er durchläuft die vorhandenen Notizregeln, die Status, Bezahlung, XP und Rang entfernen.
- **Darstellung.** Gespeicherte Notizen und Altfakten erscheinen nur unter dem Enginestatus:
  - Notizen eines noch nicht angenommenen Auftrags als „still available to Alaric; story note, not its status“.
  - Altfakten als „Story note on … (engine status: …)“.
- **Korrektur.** Bei einem gelisteten oder angebotenen Auftrag hört die nächste Narration dessen echten Status.
- **Erhaltene Informationen.** Legitime Angaben bleiben, zum Beispiel posted_by Widow Ashcombe, contact Marta Hessel oder die Schlangennotiz „Bring rope“.

Eine neue Wortliste gibt es nicht, und NPCs dürfen weiter autonom handeln.

### AP7 · Besitz und Funktion von Gegenständen

- **Neues Feld in `deltas.json` (`object.new`).** `equipment: false|true|null` unterscheidet Werkzeug, Instrument oder Inventar von echter Waffe oder Rüstung.
- **Besitz.** Neuer Hinweis: Ein Gegenstand, den eine Person vorzeigt, benutzt oder kurz ablegt, gehört dieser Person.
- **Engine.** Bei `equipment:false` entsteht kein Ausrüstungsprofil aus Namenswörtern („rod“), sondern `use:'tool'` mit `profile:null`. Dafür gilt die bestehende Regel „CANNOT EQUIP … no combat equipment values“. `null` behält die bisherige Namensregel.
- **Übergabe.** Für einen Gegenstand im Besitz einer Person gelten die bestehenden Übergaberegeln: TAKE wird zur Anfrage an sie.
- **Kein Sonderfall** für Messstäbe.
- **Korrektur an meinem Gegenreview.** Alarics Stab ist `starter_arcane_staff_r2` mit MATK 10. Der Messstab war also kein Waffenupgrade, sondern ein unberechtigt verfügbarer Gegenstand mit falschem Profil und Wert 80 cp.

## 3. Eigenständige Prüfung der Claude-Befunde

| Befund / Vorschlag | Ergebnis |
|---|---|
| R1 flaches `at` als einzige Verlustursache | bestätigt, umgesetzt wie vorgeschlagen |
| Standpunkt: Rückgriff auf das letzte Teilzitat | **geändert.** Teilzitat allein könnte einen weiter entfernten Teil bestätigen. Umgesetzt ist „alle Teile belegt, in Ordnung und benachbart“. |
| Abstecherhinweis und kompakte Questerinnerung | umgesetzt, auf Aufträge des Dungeons der unterbrochenen Reise begrenzt |
| Korrektur nach `dungeon_way` | umgesetzt |
| Freie Fakten über Aufträge ablehnen | **verworfen.** Das historische Replay zeigte Verlust legitimer Angaben (posted_by, contact). Stattdessen Umwandlung zur Notiz, Enginestatus bei der Anzeige und Statuskorrektur. |
| Messstab als Waffenupgrade | **korrigiert** (siehe AP7); die Besitz- und Profilursache bleibt bestätigt |
| `across`-Restlücke | bereits in .267/.268 behoben; nicht Teil von .269 |

## 4. Abnahme

| Prüfung | Ergebnis |
|---|---|
| Node-Suite | **3.686/3.686 bestanden** (neu: `tests/v4/pulse_269.test.js` 5, `tests/replay/user19_269.test.js` 7; angepasst: `pulse_a`, `patch5`, `fix181`, `npc_e3_compact` an die beabsichtigten Änderungen) |
| Historisches Replay (`npm run replay:check`) | 2.235 Fälle. 701 Datensätze neu oder geändert abgenommen: 689 nur PULSE, 9 Fakt → Notiz (AP6), 3 `equipment: null` im Rückgabeecho (AP7). Getrennt über einen sonst gleichen Build ohne PULSE-Formel. Keine offene Abweichung. `tests/replay/accepted_pulse269.json` |
| Modernes Replay (`npm run replay:modern`) | 298 Fälle; 293 geändert, alle abgenommen (siehe unten). Dieselben 6 unvollständigen Antwortpfade und 31 ungenutzten Folgeantworten wie .268; keine Änderung der Aufruffolge. `tests/replay/modern/pulse269.json` |
| User19-Original (`tests/replay/user19_269.test.js`) | 7/7: M16, M18, M20, M12, M8, Ortsreferenz-Grenzfälle, Narratorblock T11 und T9 |
| User19-Wiederherstellung offline | siehe §5, alle Prüfpunkte erfüllt |
| SillyTavern 1.19.0 isoliert (Mockprovider) | Party 66/66, Handel 42/42, Szene 33/33, nativer Speicherpfad 31/31. Standard 373/378 und Failsoft 379/384: dieselben 5 Prüfungen (npc169 metAsked, metNarratorArrivalCards, leftNotEntered, stoodLeftNotEntered; npc172 arrivalCard) schlagen identisch auf dem unveränderten .268 fehl. Es sind veraltete Erwartungen der Smokes (z. B. die Ankunftskartenzeile seit .267), keine .269-Regression. Der Standardlauf brauchte das historische Objekt `fc9e1793` im Klon. |

**Modernes Replay im Einzelnen:**
- **Welt** (293): neue abgeleitete Zustandsfelder `pulse.counts` und `scene.approaching_at`.
- **Extraktionsprompts** (128 Fälle, davon 10 mit Reparatur): geänderter `deltas.json`-Text.
- **Narratorprompts:** JOURNEY-Zeile, Notizen und PULSE-Zeilen.
- **Ausgaben** (116): 109 PULSE sowie 7 einzeln begründete Fälle: 5 neue Standpunktdiagnosen, 1 Fakt → Notiz, 1 `equipment`-Echo.
- Die zwei bekannten akzeptierten Fehlerfälle (vale-242 #24/#34) ändern sich nur durch PULSE und den neuen Zustand.

**Werkzeugänderung:** `tools/replay/modern.mjs` nimmt `pulse269.json` in die Reviewkette auf. Ein neuer Schalter `--write-review` schreibt die Feldänderungen als Entwurf; die Begründungen fügt der Prüfer hinzu.

## 5. Wiederherstellung und Fortsetzung von User19

Der Weg ist offline auf dem Originalsave geprüft (`restore19_269.mjs`, archivierte Antworten; Narration und Extraktion von T11 synthetisch):

| Prüfpunkt | Ergebnis |
|---|---|
| neue Extraktion M16 | ein Extraktionsaufruf, **kein PULSE-Wurf**; Holzfäller, Hinweis und Fakten erhalten, die Tochter bleibt Atmosphäre |
| neue Extraktion M18 | Standpunkt übernommen |
| M20 ohne Mossback-Satz, neu extrahiert | `dungeon_way` bleibt abgelehnt, Korrekturzeile für die nächste Narration; Den als Abstecher, kein Schwellenbezug |
| T11 erneut | Wurf Wildnis, Bereich outdoor, Zähler 2, p 17 %, Wurf 37,10, geschlossen (derselbe Wurfwert wie im Original) |
| Nebenhandlung | „the stair below the stone door“ unter dem Den wird ohne Ablehnung gebucht, +10 Minuten |
| Rückkehr | Freitext „zurück zur Gabelung, weiter zum Dungeon“ → GOES to Mossback Warrens (`#go` ist vom Den aus keine bekannte Route) |
| Werte, Inventar, Münzen, Quests | unverändert gegenüber dem Original |
| RNG | gezogene Werte deterministisch, kein Zählerversatz |
| Speichern/Neuladen | gefalteter JSON-Zustand identisch, 0 Foldfehler |

**Anleitung (nach GPT-Diffreview und Freigabe):**

1. **Sicherung.** Den User19-Chat in SillyTavern exportieren oder kopieren und mit der Kopie weiterarbeiten.
2. **Installation.** Den Extensionordner `avereth-engine` vollständig durch .269 ersetzen. In der verwendeten Charakterkarte **Description** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen; gegenüber der .211-Basis ändert sich nur die Revisionszeile. Preset, Lorebook, Regex und übrige Kartenfelder bleiben. SillyTavern neu laden.
3. **M21 und M22 löschen.** Gemeint sind die Eingabe „*i walk down the steps*“ und die Mossback-Erzählung.
4. **M16 minimal bearbeiten**, z. B. „The fork was where he found them.“ → „The fork was where he found them both.“ Mit dem Häkchen speichern und den Weltabgleich abwarten.
   - Kostet einen Extraktionsaufruf über deinen Provider. PULSE würfelt dabei nicht.
   - Das Panel unter M16 sollte den Holzfäller zeigen.
5. **Optional M18 minimal bearbeiten**, für den Standpunkt an der Suhle. Kostet einen weiteren Extraktionsaufruf.
6. **M20 bearbeiten.** „Mossback Warrens' true entrance, or a way into it, though the pool“ ersetzen durch „A way on, though the pool“. Speichern und den Weltabgleich abwarten.
7. **Prüfen.** HUD „the flooded den under the brambles“, 12:35, Quest weiter aktiv, 30 cp, kein Gegner.
8. **„*i walk down the steps*“ erneut senden.** Die Antwort sollte eine eigenständige Treppe unter dem Den erzählen, nicht Mossback. Ob GLM das so tut, ist nicht offline belegbar.
9. **Später zurück zur Reise.** Per Freitext, etwa „I go back to the fork and continue to Mossback Warrens“.

Swipe und Neugenerieren funktionieren wie bisher:
- **Swipe der Narration:** neue Narration und neue Extraktion, kein neuer PULSE-Wurf.
- **Neu senden derselben Eingabe:** derselbe Wurfwert.
- **Achtung beim Bearbeiten:** Wer einen Text genau auf eine frühere Fassung zurücksetzt, stellt deren gespeicherten Record wieder her. Für eine neue Extraktion muss der Text tatsächlich abweichen.

## 6. Installationsänderungen

| Datei | Änderung |
|---|---|
| Extensionordner | vollständig ersetzen (Build .269) |
| Description der Karte | Revisionszeile `4.3.0-c.6.6.269`, Inhalt sonst wie .211 |
| Preset, Lorebook, Regex | unverändert |

## 7. Offene Punkte

- **Modellverhalten unbelegt.** Ob die Extraktion die neuen Felder `equipment` und Besitzer nutzt und ob GLM Abstecherzeile, Questhintergrund und Korrekturzeilen befolgt, ist ohne Modellprobe nicht belegt. Echte Narrationsproben erst nach gesonderter Freigabe.
- **Millpond-Satz im Chat.** Die falsche Aussage von M12 („spoken for“) steht weiter in der Erzählung. Als Notiz erscheint sie nur unter „still available to Alaric“.
- **Holzfäller und Tochter.** Sie lassen sich nur über die neue Extraktion von M16 zurückholen. Eine neue Extraktion kann anders ausfallen als die archivierte Antwort.
- **Dungeon-Rate.** Durch den eigenen Zähler sinkt sie leicht (19,0 → 16,8 %). Die Formel dort ist unverändert.
