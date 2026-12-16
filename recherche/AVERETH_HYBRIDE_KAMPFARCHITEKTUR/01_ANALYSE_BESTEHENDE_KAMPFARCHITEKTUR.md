# 01 · Analyse der bestehenden Kampfarchitektur (.302)

**Basis:** Produktstand .302, `experiment/211-openrouter-helper-single-runner` @ `8a79798b`. Gelesen wurde der Code, nicht nur frühere Berichte.
**Kennzeichnung:** **[V]** am Code oder an den Daten verifiziert · **[M]** gemessen · **[I]** eigene Schlussfolgerung.
Zeilenangaben beziehen sich auf `avereth-engine/` in `8a79798b`.

[← Übersicht](README.md)

---

## 1. Kurzfassung

1. **Die Mechanik ist schon vollständig deterministisch und lokal** [V][M].
   - `runCombat` (`src/combat.js:1837`) löst je Spielereingabe die Aktion von Alaric und alle Züge von Gegnern, Gefährten und Helfern bis zu Alarics nächstem Zug auf.
   - Das dauert etwa 0,1 ms. Ein ganzer Kampf einschließlich XP, Beute, Questfortschritt und Kampferinnerung dauert im Engine-Lauf 26 ms.
   - Der einzige Zufall sind zählerbasierte Würfel (`rng.js`), die sich wiederholen lassen.
2. **Trotzdem kostet jede Kampfeingabe heute genau einen Erzähler- und einen Extraktoraufruf (N+X), seriell** [V][M].
   - Gemessen an Modellzeit N + X je Kampfeingabe (Median über die 93 Kampfeingaben aus [03 §1](03_MESSUNGEN.md#1-datengrundlage)): II-B 6,1 s, persönliche Fixtures 41,3 s (ohne u28, dessen 12 Kampfeingaben keine Erzählerzeit aufgezeichnet haben; mit ihnen 37,3 s), User34 (Featherless) im Mittel 45 s.
   - Die erste Messrunde R7 kam über 95 Kampfzüge (mit den zwei Story-Zügen, die einen Kampf eröffneten, und allen Rollen) auf 7,7 s (II-B) und 37,9 s (Fixtures; ohne u28 41,8 s) ([analyse/R7](analyse/R7-measure.md)).
   - Die Engine braucht davon 21 ms.
   - Gesperrt ist der Composer, solange N erzählt **und** X läuft (Status „Weltabgleich läuft“, `index.js:138`, `action_status.js`, `action_composer.js`). In dieser Zeit lässt sich die nächste Eingabe nur vormerken.
   - Die Barriere `index.js:463–470` ist nur eine Rückfallsicherung. In den persönlichen Aufnahmen hat sie nie gewartet (`wait_ms` wird nur geschrieben, wenn sie wartet, und fehlt in allen Records); II-B trägt keine `perf`-Telemetrie. Ob der Spieler vor dem Ende von X schon bereit gewesen wäre, ist nicht aufgezeichnet.
3. **Die Bühne braucht keine Erzählung** [V].
   - Der Kampffilm entsteht nur aus gebuchten Engine-Ereignissen und startet vor dem Erzähler.
   - Ein Pfad ohne Erzählung existiert bereits für Gilde und Handel: der Panel-Pfad.
4. **Was die Welt aus einem Kampf braucht, bucht die Engine schon selbst** [V].
   - Dazu gehören Tote, Verletzungen, Ressourcen, Beute, Gold, XP, Stufen, PP/LP, Jagd- und Questzähler, `dungeon.cleared`, Flucht und die Kampferinnerung.
   - Nur X liefert: spontane NPC-Absichten aus der Erzählung (Flucht, Kapitulation, Abwarten; Engine-Ausnahmen in §3), neue Wesen und Objekte, Haken (Threads), Fakten, soziale Erinnerungen und Kampfzeit.
5. **Aus Kampfprosa entsteht Mechanik, die die Engine verwerfen muss** [M].
   - Gemessen: 17 verworfene X-Deltas mechanikeigener Felder in 15 von 95 Kampfantworten (Questziel 1, Questzähler 5, Zeit 4, Kampf 2, neue Kreaturen 2, Fakten 3), darunter Tote vor dem Tod, erledigte Quests, Zeitsprünge.
   - Mindestens 5 davon sind Überlesungen des Extraktors bei korrekter Prosa, keine Erfindungen des Erzählers (z. B. u21 #67: der dritte Ghul „has not moved … watching him“, X bucht ihn als getötet; u28 #113: „The second reedcat was still out there“, X bucht 2 von 2).
   - Gegen erfundene Kampfprosa gibt es zusätzlich eine eigene Wahrheits-Firewall mit englischen Regex-Familien (`src/combat_truth.js:63ff`).

## 2. Ablauf einer HUD-Kampfaktion heute

| # | Schritt | Code | Modell? |
|---|---|---|---|
| 1 | Auswahl auf Bühne, Liste oder Tastatur → **ein** Kampfentwurf (ENT-465) | `action_composer.js:545–628` | – |
| 2 | Senden: leeres Feld wird mit dem natürlichen Satz gefüllt → `mode:'hud_roleplay'`, `generated:true` | `action_composer.js:813–830` | – |
| 3 | Bind-Save der Eingabe (3 HTTP-Roundtrips mit Read-back) | `action_composer.js:831–844` | – |
| 4 | Interceptor: **Barriere** auf das X der vorigen Antwort | `index.js:455–475` | wartet auf X(n−1); nur Rückfallsicherung, weil der Composer bis zum Ende von X gesperrt ist |
| 5 | `prepareGenerationAsync`: `hud_roleplay` → `executeMappedTurn` **ohne Planner** → `playerTurn` → `runCombat` | `runtime.js:1014–1017`, `engine.js:106–162` | – |
| 6 | `withGrowth`: bei fertigem Lernziel oder Kampfende ggf. **Forge**-Aufruf zur Benennung | `runtime.js:646–757` | Forge (selten) |
| 7 | Record mit Events auf die Spielernachricht, `turnBlock` baut den Engine-Block | `host.js:394–436` | – |
| 8 | `stage.book(…, narrated=true)`: **Kampffilm startet**, vor dem Erzähler | `index.js:545` | – |
| 9 | Save, dann ST-Generierung: **Narrator N** (seit .302 gestreamt) | `index.js:546–550` | **N** |
| 10 | `processReplyAny`: Antwort-Record `pending`, Save, `startWorld` | `runtime.js:1172–1234` | – |
| 11 | **Extractor X**: liest die Prosa und bucht Weltfolgen über die Firewall | `runtime.js:1339–1410` | **X** |
| 12 | Save, Turn-Card, Freigabe der nächsten Eingabe | `index.js:384–404` | – |

- Mit getipptem Begleittext im Standardmodus `hud_free` kommen 1–3 Planner-Aufrufe dazu.
- Swipe und Regenerate erzählen dieselben gebuchten Würfel neu (`runtime.js:935`). Ein Swipe einer früheren Antwort mitten im Kampf erzeugt einen Revisionszweig.
- **Der Würfelstand der nächsten Runde hängt vom X der vorigen Antwort ab**: `world.js:440/484 rng_to` [V]. Daraus folgt [I]: Ein lokaler Modus kann nicht „dieselben“ späteren Runden würfeln wie der erzählte. Gleich ist nur die jeweils aktuelle Runde.

## 3. Was die Engine bucht und was nur X liefert

**Engine-eigen** (auf der Spielernachricht, vor N) [V, `measure/engineside.json`]:
- **Kampfmitte:** `encounter.updated` (Snapshot), `resource.changed`, `entity.status`, `knowledge.gained`.
- **Kampfende:**
  - `entity.status`, `fact.asserted`/`knowledge.gained` (Niederlage)
  - `xp.changed`, `level.up`, `skill.progress`, `growth.noted`, `career.recorded`
  - `encounter.ended`
  - `memory.recorded` (Kampferinnerung `fightMemory`, `engine.js:1234`, ausgelöst in `persistCombat` `:1164`)
  - Beute als `object.created`/`object.added`, dazu `coin.changed`
  - `dungeon.cleared`, `quest.party_work`
- **Flucht:** Gegner, die zurückbleiben, werden `scene.left`; geflohene Gegner `entity.updated fled`, das zählt für `killed_or_fled`-Verträge.
- **Kapitulation** (Spieler gegenüber sapienten NPCs): eigener Verhandlungsfluss (`surrender.js`, `engine.js:965`).

**Nur über X** (also nur bei erzählten Zügen) [V]:

| Beitrag | Wirkung | Code |
|---|---|---|
| NPC-Absicht `flee/surrender/hold/parley` | **einzige Quelle** für Flucht, Aufgabe oder Abwarten von Gegnern auf dem Produktpfad, mit zwei Engine-Ausnahmen: Ein sapienter Gegner, der weder verletzt noch feindselig ist, hält sich zurück (`combat.js:1130–1131`); eine begonnene Flucht setzt sich fort (`:1136`). Der Gruppenrückzug (`:1304–1313`) betrifft keine Gegner: Dort folgen Alarics Gefährten seinem HUD-Befehl „Gemeinsamer Rückzug“ (`:1687`). Die Temperament-KI ist tot (`temper = null`). | `combat.js:1101, 1137–1144` |
| neue Angreifer, Verstärkung, Helfer wechseln die Seite | Kampf-Schlüssel der Weltübernahme | `world.js:1430, 2423, 2552` |
| neue Wesen und Objekte, Haken, Fakten, soziale Erinnerungen | Weltgedächtnis aus der Prosa | `applyWorld` |
| **Kampfzeit** | Die Engine bucht für Kampfrunden **keine** Zeit. Kampfzeit entsteht nur aus einem `time`-Delta von X (Deckel 10 min). | `world.js:729`, `content/rules.json:553` |
| Verhandlungsergebnis | N-Prosa entscheidet über Annahme oder Ablehnung; eine spezielle X-Anfrage liest sie | `runtime.js:1243`, `surrender.js:209` |

## 4. X im Kampf: Ertrag und Kosten (aus R7, gemessen)

| | II-B Kampf | II-B Story | Fixtures Kampf | Fixtures Story |
|---|---|---|---|---|
| Antworten mit X | 18 | 88 | 77 | 242 |
| **ohne akzeptierten Beitrag** | **11 (61 %)** | 9 (10 %) | **38 (49 %)** | 30 (12 %) |
| verworfene Deltas | 10 | 58 | 67 | 132 |

- **Runden in der Kampfmitte ohne eigene Worte** liefern selten etwas, aber nicht nie: 4 von 14 mit akzeptiertem Beitrag, 2 davon mit Weltwert.
  - II-B: 3/3 X-Antworten wörtlich `{"type":"nothing"}`.
  - Fixtures: 11 solche Runden, 4 mit Beitrag, alle aus einer Sitzung (u29): eine Position, eine Kampfabsicht, eine soziale Erinnerung (#31) und ein Haken (#99).
  - Mit eigenen Worten kommen in der Kampfmitte 3 Fixture-Runden dazu; zusammen sind es dort 14 Runden mit 6 Beiträgen.
- **Die meisten Verwerfungen** sind Kampfpositionen, die der Prompt X ausdrücklich verbietet (`delta.js:523`).
- **Kampfende-Züge** tragen dagegen Weltinhalt: überlebende oder geflohene Gruppen, neue Personen, Objekte, Haken und Zeugen-Erinnerungen.
  - Siehe [03 §4](03_MESSUNGEN.md#4-was-auf-lokalen-runden-verloren-ginge).
  - Ergebnis aus dem Replay: Die Kampfregie erzählt 44 Züge nur wegen des Kampfendes. Davon tragen 22 irgendeinen X-Beitrag und 15 einen mit Weltwert (neue Wesen, Objekte, Haken, Erinnerungen, Questnotizen).

## 5. Der Erzähler im Kampf

- **Eingabe je Kampfzug** ≈ 13,5–14,5k Tokens [M, R4]:
  - Vertrag ≈ 9,1k
  - Engine-Block 2,4–2,8k, davon kampfspezifisch ≈ 750
  - Historie ≈ 930
  - Lore
- **Ausgabe:** 215–265 Wörter, nur 10–15 % kürzer als Story-Prosa.
- **Latenz:** wächst etwa linear mit der Ausgabe, ≈ 110–127 ms je Wort in den jüngeren persönlichen Sitzungen. Eine Kampfrunde kostet damit fast eine volle Story-Erzählung.
- **Engine-Block:**
  - `RESOLVED THIS TURN` enthält nur die Records des **aktuellen** Zugs.
  - `COMBAT CHRONICLE` zählt nur Fähigkeitseinsätze.
  - `BOOKED SINCE THE LAST REPLY` (`host.js:376–392`) kennt Kampf-Records **nicht**.
  - Folge [V]: Würden Runden ohne Antwort gebucht, wüsste N beim nächsten Zug nur den Endzustand. Nicht, wer wen getroffen hat, und bei einem Kampfende in einer stillen Runde weder XP noch Beute.
- **Fehlerklassen** der Kampfprosa (KMA/05):
  - erfundene Treffer ≈ 38
  - Positionen gegen die Engine ≈ 17
  - Engine-Begriffe in der Prosa ≈ 17

## 6. Die Bühne

- **Quelle des Films** sind ausschließlich gebuchte Events (`combat-timeline.js`), nie Erzähltext [V].
- **Zeitpunkt:** `stage.book` startet vor N. Swipe und Regenerate spielen den Film nicht erneut.
- **Dauer bei 1×:** Basic Attack 2,7 s, Flame Lance 5,8 s, Gruppenzug bis ≈ 30 s [M, R5].
- **Panel-Pfad ohne Modell** (`index.js:527–540`):
  - Generierung abbrechen, Spielernachricht `is_system=true`
  - `stage.book(…, narrated=false)`, Systempanel posten, speichern
  - **Kein N, kein X.** Swipe oder Regenerate auf das Panel ergibt `abort`.
  - Heute genutzt von `#`-Befehlen, Zielfrage, `localGuildPanel` und `localTradePanel` (ENT-471).
- **Vormerkung:** Während X läuft, lassen sich Fähigkeit und Ziel vormerken. Gesendet wird erst nach Freigabe. Tastenkürzel funktionieren auch während des Films.
- **Engpass** ist nicht der Film, sondern die N+X-Sperre bis `extraction.status==='applied'`.

## 7. Erweiterbarkeit und Altlasten (Kampfcode)

- **Fähigkeiten:**
  - Neue **Werte** kommen ohne Code über Daten (`content/classes.json`, `state.skill_defs`).
  - Eine neue **Effektart** braucht Code an ≥ 6 Stellen: Schema, Anwendung, Lesen, Vorschau (`damagePreview`, eine Handkopie der Treffer-Pipeline), NPC-Taktik, Simulator (C2-F4).
- **Ausrüstung:** wirkt nur über abgeleitete Werte; keine Procs.
- **Kreaturen:** genau ein natürlicher Angriff je Anker.
- **Bosse:** **keine Boss-Mechaniken** wie Phasen, Spezialzüge, Adds oder Raserei [V grep].
- **Umgebung:** nur `ability_world` (Kosten und Prüfwurf, ohne Kampfwirkung).
- **Doppelungen:**
  - 4 Eröffnungspfade (`engine.js:411/439/739/1369`)
  - Treffer-Pipeline gegenüber `damagePreview`
  - Altpfade (Temperament-KI tot, `enc.line`, `ctx.c`)
  - verdreifachte Wachstums-Pipelines
  - Das gemeinsame Aufräumen ist laut AP-33 „bei AP-13 gemeinsam ordnen“.

## 8. Bindende Vorgaben für jede Neugestaltung

| Regel | Inhalt | Folge für den Kampf |
|---|---|---|
| KANON l.20 (ENT-409/410) | „keine Verpflichtung zu neuen Modellrollen oder zusätzlichen regelmäßigen Aufrufen“ | keine neue Modellrolle, kein Zusatzaufruf je Kampf |
| ENT-260 / TECH-22 | „Kein X-Skip bei erzählten Zügen“ | wenn erzählt wird, läuft X; lokal ist nur ein Zug **ohne** Prosa |
| ENT-27 (bindend) / TECH-06 (vorgeschlagen) | keine Heuristik aus Narratortext (ENT-27); Extraktor-Experimente nur isoliert, mit gleichen Weltresultaten und Nutzerzustimmung (TECH-06, Vorschlag) | Entscheidung „erzählen?“ nur aus gebuchten Daten |
| ENT-471 (Register) | „Keine Modellfrage zur Wahl des Antwortwegs“ | deterministische Regie, kein Router-Modell |
| H-07 / P4 (.298) | kein Router-Modell, keine Vorklassifikation von Freitext | eigene Worte werden nicht klassifiziert, sondern immer erzählt |
| ENT-465 | eine Eingabe höchstens eine Buchung; ein Entwurf | kein Auto-Kampf, keine Rundenwarteschlange |
| ENT-469 / ENT-475 | Animation hält weder Eingabe noch Buchung auf; keine Mindestwartezeit, keine zusätzliche Modellanfrage | lokale Runde = Film + Freigabe, keine künstliche Pause |
| ENT-474 | „Routinen erhalten kompakte Quittungen, größere Erfolge eine ausführliche Anzeige“ | lokale Runden brauchen eine kurze Quittung |
| ENT-28, KANON §10 l.375 | keine Temperament-/Fluchtschleifen, keine unnötigen LLM-Aufrufe | keine Moral-Automatik ohne Beschluss |
| ENT-19 | keine Gegnerabsicht in jedem Zug als Großumbau | Wendepunkte nicht als Absichtsanzeige |
| C2-F3 (Problemliste l.465) | Antwort eines NPC auf Kapitulations- oder Verhandlungsangebote des Spielers: bewusst beibehalten; empfohlen später Variante B, vorerst D; die deterministische Variante C wurde nicht empfohlen (nicht „abgelehnt“) | Gegnerkapitulation bleibt erzählt; die verbindliche Grenze gegen Moral-Automatik ist ENT-28 |
| KANON l.363 (F2, .276) | mit Bedrohung am Ort keine stillen Systemaktionen, sondern „Erzählung … oder Kampfsteuerung“ | **eine unerzählte Kampfrunde braucht eine eigene Nutzerentscheidung** ([07](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)) |
| AP-13 / N3 / GG-11 (.298) | Hybrid nur als getrenntes Experiment, zuerst kostenloses Offline-Replay; Abnahme „keine verlorenen relevanten Deltas; Rückkehr zur Erzählung“ | genau dieser Auftrag; Ergebnis in [03](03_MESSUNGEN.md) |
| Featherless | 4 Einheiten, GLM-5.3-Flash kostet 4 → alle Aufrufe strikt seriell | keine Hintergrund-Erzählung parallel zur nächsten Runde |

## 9. Was Nutzer bisher zum Kampfgefühl gesagt haben

- **U34-07:** Der Nutzer schlägt selbst Solo-Jagden gegen sprachlose Kreaturen **ohne Erzähler** vor, dazu einen optional voll mechanischen Modus.
  - Erzählt bleiben sollen Gruppe, intelligente Gegner, Kapitulation, Flucht und Verfolgung sowie echte Folgen.
  - Fakten, XP, Beute, Erinnerung und Rückkehr zur Erzählung müssen erhalten bleiben.
- **Teil II S5:** drei Varianten Narrativ / Hybrid / Mechanisch.
  - „Zehn gewöhnliche Slimes müssen nicht zehn ähnlich ausführliche Niederlagenbeschreibungen erhalten.“
  - Bei Rivalen, Begleitern, Kapitulation und Verhandlung ist die Erzählung wertvoll.
- **U34-08:** Kurze Duelle wirken zu abrupt. Der Nutzer will die nächste Aktion während der Weltsynchronisation vorbereiten und **keine künstliche Verlängerung**.
- **User33:** Wartezeit ist die neue Priorität. Animation ist Mindeststandard.
- **TECH-01** (User23): „Durchschnitt unter einer Minute, keine Drei-Minuten-Spitzen.“
