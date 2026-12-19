# Avereth – Mechanik-Verknüpfung und Spielerfluss · Claude-Audit auf .315

**Status: ABGESCHLOSSEN – Analyse und Empfehlung, 19.12.2026.** [Auftrag](../../testrun_10b/user-20261218-221805-315/AUFTRAG_CLAUDE_ABRUNDUNG.md) · [U37-Review](../../testrun_10b/user-20261218-221805-315/REVIEW.md) · [Codex-Gegenreview und Patch U37](../../testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md)

Claude (Opus 5.5). Kein Produktcode, kein Patch, keine Release-Version. Keine Registrierung oder Entscheidung von Ideen, keine kostenpflichtigen Modellaufrufe, keine Massensimulation. Alle Vorschläge sind **Empfehlungen** und keine Nutzerentscheidungen.

## Kurzfassung

- **Die Mechanik ist überwiegend vorhanden und korrekt gebucht.** In U37 wurden 85 Engine-Befehle gebucht, keiner abgelehnt, alle sechs Abgaben bestanden den Proof. HUD, Freitext und `#`-Befehle laufen in dieselben Handler. Die Reiseoptionen haben eine einzige Quelle.
- **Die Lücken liegen in den Anschlüssen.** Der Spieler wich genau dort auf Freitext aus, wo eine vorhandene Funktion keinen Bedienweg am Ort hat: Jagdsuche, Feldarbeit, Beförderung.
- **19 neue Befunde MV-01–19.** Am wichtigsten:
  - **MV-01:** Orte ohne Atlas-Adresse kosten pauschal 60 Minuten Reisezeit (M180: 60 statt rund 315 min).
  - **MV-02:** Feldarbeit gibt es nur im Auftragsblatt.
  - **MV-07:** Eine Wachstumsentscheidung würfelt PULSE.
  - **MV-12/13:** Stealth ist kein durchgängiger Spielstil (HUD-Annäherung nie leise, Rückweg nach dem Vorbeischleichen gesperrt).
  - **MV-09:** Für Waffe und Skill gelten vier verschiedene Regeln.
- **Abgrenzung zu Codex:** Alle U37-Punkte 01–33 sind Codex zugeordnet. Hier stehen nur Querverweise und konkrete Ergänzungen (§6).
- **Empfohlener Ablauf:** sieben kleine Folgepakete. Paket 1 (Reisezeit) ist unabhängig vom U37-Patch. Die übrigen erst gegen Codex' Ergebnis abgleichen.
- **Nutzerentscheidungen:** fünf Regelfragen (§9).
- **Freie Welt:** ein schlanker Atlas-Vorschlag aus vorhandenen Bausteinen (§10).

## 1. Stand, Umfang, Methoden, Grenzen

- **Produktreferenz:** A0 `experiment/211-openrouter-helper-single-runner` bei [`f3717673`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1) (.315 Fährte, Engine `4.3.0-c.6.6.315`).
  - Gelesen und geprüft in einem lokalen, schreibgeschützten Worktree im Detached-HEAD-Zustand.
  - Codex hat A0 während des Audits bis `9e433fbf` (Pakete A1, A2, B1, B2, B3) weiterentwickelt. Alle Befunde beziehen sich auf f3717673.
  - Codex' Änderungen habe ich nur per Diff und Bericht gelesen, um Überschneidungen zu markieren (§7). Weder geprüft noch vorausgesetzt.
- **Dokumentationsbasis:** main `fca69813` bzw. Auftrag `390828fa`. Codex' Berichte `7cfb4760` bis `fadebf69` nur für Querverweise.
- **Originale:** U37 `continuation-01` (M0–268, 134 Eingaben, 186 Ereignisblöcke), aus dem Archiv auf main entpackt.
  - Eigene Auswertung der Eingabekanäle, der Befehlsstatus und der gebuchten Reisezeiten.
- **Methoden:**
  - Statischer Codeabgleich jeder Kette: UI-Einstieg → autoritativer Handler → Rückmeldung → nächste Handlung.
  - Die neun Ketten habe ich breit in fünf parallelen, schreibgeschützten Durchgängen erfasst.
  - **Jeden MV-Befund habe ich selbst am Code nachgeprüft** (Datei:Zeile).
  - Offline-Proben falten den Original-Chat bis zu einer M-Nummer (`foldChat`) und rufen dann reine Engine-Funktionen auf (`travelOptions`, `previewCommand` usw.). Die Probeskripte liegen nur lokal, nicht im Repo.
  - Synthetische Builds (Warrior, Mage, Ranger, Rogue mit Bogen) entstanden durch Umbau des gefalteten Zustands. Das ist keine echte neue Kampagne.
- **Grenzen:**
  - Kein Browser, kein ST-Lauf, kein Mock-Host. Aussagen zur Sichtbarkeit folgen aus dem Render-Code, nicht aus beobachteter Darstellung.
  - Keine vorhandenen Tests ausgeführt, weil die Proben die Befunde direkter klärten.
  - Keine Balance-, Preis- oder Performancebewertung.
  - U37 ist ein einzelner Rogue-Lauf. Befunde zu anderen Builds sind statisch oder synthetisch belegt.

## 2. Wie der Spieler U37 tatsächlich bedient hat

| Kanal | Anzahl | Inhalt |
|---|---:|---|
| HUD-/Bühnenauswahl | 96 | 31 Reisen, 28 Angriffe, 18 Quest-/Brettaktionen, 7 Bewegungen/Sprints, 4 Kombinationen, 5 Handel, 2 Entwicklungen, 1 Registrierung |
| #-Befehl (getippt oder UI-erzeugt) | 22 | 12 `#assign`, 7 `#rest`, 2 `#outfit`, 1 `#passives` |
| Freitext | 16 | 2 Erstellung; **6 Jagd-/Spurensuche** (M31/33/131/159/161/165); **4 Feldarbeit** (M225–231); **2 Beförderung** (M199/201); 2 Annäherung im Gelände (M35/37) |

85 Engine-Befehle wurden gebucht, **keiner abgelehnt**. Der Freitext häuft sich genau dort, wo kein Bedienweg existiert:

- Jagdsuche: U37-07.
- Feldarbeit: MV-02.
- Beförderung: U37-23.

## 3. Matrix der Spielerketten

Legende: ● vorhanden und gut verbunden · ◐ vorhanden, Lücke im Anschluss · ○ fehlt.

| Kette | Einstieg → Handler | Status | Positiv belegt | Lücken |
|---|---|:-:|---|---|
| **Welt / Atlas / Reise** | Atlas, Bühne, Composer, Quest-Pin, Dungeonkarte, `#go` → eine Quelle `travelOptions` (`travel_options.js:121`) → `go`/`journey.continue` | ◐ | Alle Flächen nutzen dieselbe Optionsliste. Nach dem PULSE-Halt stimmt die Restzeit: M208/224 100 + 275 = 375 min, die Direktroute. | **MV-01**, MV-04, MV-05, MV-17 · U37-01/08/22 |
| **Bevölkerung / Jagd / Erkundung** | Freitext → Planner `activity search` → `pulse.js huntSearch` + feste Populationen | ◐ | Freie Jagd ohne Quest findet Regionaltiere; alle 16 Körperbaupläne haben eine Beutetabelle (Probe). | MV-12, MV-15 · U37-03–07/09/12/21/25 |
| **Kampf / Taktik** | HUD/Bühne/Freitext → `runtime.plannedTurn` → `engine.combatTurn` → `combat.runCombat` | ◐ | Ein Handler für HUD und Freitext. Haupt- und Nebenaktion werden validiert, Kosten und Munition stehen in der Vorschau. Die lokale Runde schließt READY und Clear ab. | **MV-09**, MV-08, MV-10, MV-11 · U37-02/18/24/26 |
| **Dungeon / Stealth / Quests** | Torkarte, `sectionStep`, Stealth-Schalter bei `go` → `bookStealth` | ◐ | Torkarte, Zyklus und Erneuerung funktionieren, ebenso der Ausgang nach dem Boss (M98–100). Stealth ist in beiden Ausgängen belegt. | **MV-13** · U37-30/31/32 |
| **Gilde / Aufträge / Progress** | Brett, Auftragsblatt, Pin → `quest.accept/turn_in/abandon`, `board.read` | ● | Sieben Annahmen und sechs Abgaben per UI, 6/6 Proofs. RECOVER-Übergabe automatisch, Abbruch mit Bestätigung. | **MV-02**, MV-03, MV-06 · U37-10/11/23 |
| **Handel / Loot / Ausrüstung** | Tresen `mountCounter`, Atelier-Anprobe → `#outfit`, Beute direkt ins Gepäck | ◐ | Kauf, Verkauf und Ausrüsten M185–245 korrekt, die Goldkette stimmt. Der Tresen vergleicht mit Skillwirkung. | MV-09, MV-14, MV-16 · U37-17/19/20 |
| **Charakter / Wachstum** | Atelier, Hub, Bühnenbuch → `#passives` bzw. `development.*`; `#assign`; `activity train/study` | ◐ | Ein Angebotsmodell für drei Flächen. Lernen ohne Klassensperre. Der Insight nennt seinen Grund. | **MV-07** · U37-13/14/16 |
| **Tageszeit / Rast / Weltzustand** | Bühne „Rest“ → Rastbereich → `#rest` → `activity` (`commands.js:1728`) | ◐ | Ein Handler, klare Panelzeile mit Erholung (M123). Brett, Fristen und Dungeon-Erneuerung hängen an der Zeit. | MV-17 · U37-29 |
| **UI / Engine / Narrator / Save** | HUD, Freitext, `#` → dieselben `HANDLERS`; Revisionsschutz `base_revision` | ● | Gemeinsamer Handlungsvertrag, Vorprüfung auf einer Kopie. Nach einem Reload setzt nur die reservierte Eingabe fort. | MV-18, MV-19 · U37-01/12/19/27 |

## 4. Funktionierende Positivfälle (erhalten, nicht anfassen)

1. **Eine Reisequelle.** `travelOptions` speist alle Flächen:
   - Composer (`action_composer.js:138`), Atlas (`atlas-model.js:43`), Bühne (`ways.js:15`)
   - Quest-Pin (`guild.js:97`), Dungeonkarte (`dungeon_map.js:29`), `#go`.

   Ein Atlas-Klick erzeugt nur einen Entwurf. Die Prüfung erfolgt beim Senden (`action_input.js:259`).
2. **Weiterreise nach einem PULSE-Halt.** Die Szene „On the way to X“ bietet „Continue to X“ mit Restminuten (`travel_options.js:200`). M208→M224 ergibt genau die Direktroute.
3. **Rast als ein Handler.** Rastbereich, `#rest` und Freitext gehen in `activity` mit `pulseClaimPause` und `recoveryEvents`. Die Panelzeile nennt Dauer, Uhrzeit und Erholung (M123).
4. **Auftragskette.** Brett → Annahme → „To objective“ → Abgabe mit Vorschau von Gold, XP und Anteil. Alle Abgaben in U37 liefen über die UI. RECOVER-Gegenstände sind vom Verkauf ausgeschlossen und werden automatisch übergeben (`anchors.js:307`, `saleStock`).
5. **Handel.** Am Tresen gibt es „Affordable“, „Short by X“, Warenkorb und Anprobe mit Skillvergleich. Danach schließt `localTradePanel` den Handel und die Szene kehrt zurück. M189/191/241/245 sind korrekt gebucht.
6. **Kampf.** Haupt- und Nebenaktion werden einheitlich validiert (`combatSlot`). Zwei Nebenaktionen werden klar abgelehnt. Munitionsmangel des Bogenschützen wird vorab abgelehnt. Nach dem Kampf landet die Beute automatisch im Gepäck, und READY bzw. Clear kommen auch nach lokalen Runden an (M40/96/141).
7. **Freie Jagd ohne Vertrag.** `huntSearch` nutzt die festen Regionalpopulationen von .315 ohne Wurf. Probe M225 „bear“ ergibt einen Resin Bear. Ausgelaugte Reste liefern „LOOTED ALREADY“, ohne Zeit zu kosten.
8. **Stealth bei Reise und Dungeonabschnitt.** Erfolg (M74/88, M255–267) und Misserfolg (M60/90) sind belegt, der Hinterhalt im Kampf ebenfalls (M133).
9. **Wachstum.**
   - Passive, Skills und Klassen nutzen ein Modell für Hub, Bühnenbuch und Atelier.
   - Die Atelier-Punktvergabe zeigt eine Vorschau und merkt einen Klick während eines laufenden Zugs vor.
   - Lernen hat keine Klassensperre (`growth.js:249`).
10. **Handlungsvertrag.** HUD, Freitext und `#` münden in dieselben `HANDLERS`. Die Revisionsprüfung verhindert verspätete Buchungen. Nach einem Reload wird nur die reservierte Eingabe fortgesetzt.

## 5. Neue Befunde MV-01 bis MV-19

Ebenen: **A** = kleiner Anschluss/Komfort · **R** = kleine Regelentscheidung · **G** = größerer späterer Ausbau. Größe relativ: klein, mittel, groß. „Abgleich“ bedeutet: nach Codex' U37-Patch gegen dessen Ergebnis neu prüfen.

### Paket 1 · Reise- und Zeitwahrheit (unabhängig vom U37-Patch)

**MV-01 · Pauschal 60 Minuten Reisezeit für Orte ohne Atlas-Adresse** · Kategorie: unvollständiger Übergang (mechanisch) · Ebene A · mittel · **höchste Priorität**
- **Codebeleg:**
  - `routes.js` `plan()` fällt für Endpunkte ohne Position auf `fallback('estimate')` mit `baseMinutes` zurück (`routes.js:109–115`, `173/177`).
  - Liegt kein gemeinsames Siedlungs- oder Habitatumfeld vor, gilt `go_min_elsewhere` = 60 (`rules.json:558`).
  - Die Buchung nutzt dieselbe Planung (`world.js:1890/1909`).
- **Originalbeleg:** M158 Gildenhalle → Shelter Fringe **315 min**. M180 „willow stand along the quill-marked trail“ (vom Narrator erzeugter Unterort von Shelter Fringe) → Gildenhalle **60 min** gebucht.
- **Eigene Probe:**
  - Nach M178, vom Unterort aus, sind **alle** fernen Ziele 60 min entfernt, auch The Stag Roads (sonst 145).
  - Nach M188 zeigt die Stadt „Shelter Fringe 315 min“ und direkt daneben „the willow stand … 60 min“.
- **Spielerwirkung:**
  - Falsche Zeit in allen Oberflächen gleichzeitig. Gefundene Unterorte werden zu Abkürzungen (60 + 15 statt 315).
  - Fehlende Straßenabschnitte verringern die PULSE-Fenster.
  - Das verletzt die Vorgabe „UI-Reisen deterministisch korrekt“.
- **Kleinste Lösung:**
  - In `plan()` einen Endpunkt ohne eigene Adresse über den nächsten Vorfahren mit Adresse bepreisen (vorhandene Abstammung `surroundings()`/`lineage`) und `go_min_same_settlement` für den lokalen Rest addieren.
  - Ziele vom Halt-Punkt einer Passage über die bekannten Endpunkte bepreisen. Dabei keine erfundene Kartenlinie.
- **Akzeptanzfälle:**
  - Unterort → Halle ≈ Gebiet → Halle + lokaler Anteil.
  - Halle → Unterort ≥ Halle → Gebiet.
  - Orte mit Adresse bleiben unverändert.
  - Weiterreise nach einem Halt stimmt.
  - Atlas, Composer und Buchung zeigen dieselbe Zahl.
  - PULSE-Straßenfenster sind auf der korrigierten Strecke vorhanden.
- **Risiko:** mittel. Gebuchte Minuten ändern sich, die Tests `stage_routes`/`welt` sind betroffen. Kein U37-Bezug; Codex' B1 berührt `routes.js` nicht.

**MV-05 · Der Atlas kennt die laufende Reise nach einem Halt nur bei Dungeonzielen** · Kategorie: fehlende UI-Anbindung · A · klein
- **Beleg:**
  - `atlas-model.js:109` setzt `goal` nur aus `scene.approaching`.
  - `ongoing` nimmt nur `kind==='continue'` auf (`:105`). Die Option der Gruppe `underway` („Continue to X“) fehlt dort.
  - Die Bühne bietet sie dagegen an (`ways.js:36`).
- **Lösung:** `goal = approaching ?? passage.to`; Optionen `underway` in `ongoing` aufnehmen.
- **Akzeptanz:**
  - Halt auf dem Weg zu einem gewöhnlichen Ort (wie M208 nach Boar Brow): Der Atlas zeigt Ziel und Weiterreise.
  - Ein Dungeonziel verhält sich unverändert.

**MV-04 · Reiseziele lassen sich in der UI nicht aufgeben** · Kategorie: fehlende UI-Anbindung · A · klein · in U37 nicht aufgetreten
- **Beleg:**
  - Der Handler `intent.drop` existiert (`commands.js:1719`), aber `action_input.js` hat keine Auswahl dafür.
  - Ziele enden nur mit der Ankunft, beim Finden oder per Freitext (`intents.js:63`, `world.js:2821`). Abbruch oder Abgabe eines Auftrags beenden sie nicht.
  - Aktive und pausierte Ziele bleiben als „Continue to X“ bestehen (`travel_options.js:209`).
- **Original:** In U37 endeten alle neun Ziele durch Ankunft (eigene Probe M100/180/236/268). Die Wirkung ist daher nur synthetisch belegt (Durchgang Welt).
- **Lösung:** Auswahl `intent.drop` und ein Knopf „Ziel aufgeben“ an der Zielzeile oder an der Weiterreiseoption.
- **Akzeptanz:**
  - Nach dem Aufgeben verschwindet „Continue to X“ überall.
  - „I continue“ fragt nicht mehr nach diesem Ziel.

**MV-17 · Vor Reise und Rast fehlt die Vorschau auf Ankunftszeit und Erholung** · Kategorie: schwache Rückmeldung · A · klein · reine Anzeige
- **Beleg:**
  - Reisekarten zeigen nur Minuten (`travel_options.js:154ff`).
  - Der Rastbereich zeigt nur die Ortszeile (`action_composer.js:197–211`).
  - `#rest` kennt als Endpunkt nur dawn und morning (`native_actions.js:146`), die Engine dagegen auch noon, evening, night und end_of_day (`commands.js:81`).
- **Original:**
  - M233: Abfahrt 20:33, 375 min Nachtreise, ohne Hinweis. Nachts ist PULSE häufiger (`rules.json` pulse).
  - Rast „until dawn“ dauerte 885/1201/1124 min (M71/123/151, gebuchte `time.advanced`). Nach der Erholungsrate von `recoveryEvents` wären volle HP laut Rechnung des Durchgangs Welt schon nach etwa 540/325/575 min erreicht gewesen.
  - Absichtliches Abwarten eines neuen Brett-Tags ist möglich, daher kein Fehler, nur fehlende Information.
- **Lösung:** rein lesend „Ankunft ≈ hh:mm · Nacht“ (`formatClock`/`dayPart`) und „Erholung bis …“ über `recoveryEvents` auf einer Kopie; optional „bis erholt“ als `#rest N`. Keine Regeländerung.
- **Bezug:** U37-29 (Codex: Uhr und Regeln abgleichen). Beides ergänzt sich, keine Doppelung.

### Paket 2 · Kontextaktionen am Ort und Auftragsabschluss

**MV-02 · Feldarbeit nur im Auftragsblatt, nicht dort, wo der Spieler steht** · Kategorie: fehlende UI-Anbindung · A · klein · **hoher Nutzen**
- **Beleg:**
  - `fieldOptions` wird in der UI nur im Auftragsblatt der Bühnengilde gerendert (`ui/stage/guild.js:253`).
  - Der Quest-Pin (`guildActions`, `guild.js:97–120`) bietet Turn in, To hall/objective, Atlas, Register und Read board, aber **keine** Feldoption. Das gilt, obwohl `hereFirst` genau den Auftrag mit Feldoption am Ort nach vorn sortiert (`panes.js:104–108`).
  - Der klassische Hub-Questbereich hat ebenfalls keinen Knopf.
- **Original:** M225/227/231 Freitext „disable the false signal“, „try again“. M229 endete in einer Rückfrage ohne Zug (M230).
- **Abgleich Codex (A1/B2, gelesen):**
  - Der Knopf im Auftragsblatt läuft jetzt als typed `field.clear`.
  - B2 legt die Jagdsuche in den Pin (`huntSearchChoice` in `guildActions`, A0 `9e433fbf`). Die Feldoptionen fehlen dort weiterhin.
  - Der Platz ist damit vorbereitet; der Befund bleibt bestehen.
- **Lösung:**
  - In `guildActions` für den führenden Auftrag die `fieldOptions` am Ort als Kurzwege ausgeben, über denselben Weg wie das Auftragsblatt.
  - Dieselbe Zeile im Hub.
  - Mit dem Suchknopf aus U37-07 (Codex B) denselben Platz teilen: ein Ort für Kontextaktionen eines Auftrags.
- **Akzeptanz:**
  - Boar Brow mit aktivem DISABLE: Der Pin zeigt „Remove · the false signal“. Der Klick bucht dasselbe wie das Auftragsblatt.
  - Nach dem Erfolg verschwindet die Option.
  - Im Kampf oder bei bevorstehendem Kampf gesperrt.
  - Bei mehreren Aufträgen zählt nur der am Ort.

**MV-03 · Teilabrechnung nur per Chat** · Kategorie: fehlende UI-Anbindung · A · klein
- **Beleg:**
  - Das Auftragsblatt sagt „Reached. Ask in chat to claim the partial reward.“ (`guild.js:216–219`).
  - Die Auswahl `quest.turn_in` kennt nur das Feld `quest` (`action_input.js:282`).
  - Der Handler unterstützt `c.partial === true` bereits (`commands.js:2494–2497`, `contractSettlement`).
- **Lösung:** optionales Feld `partial` in der Auswahl. Knopf „Claim partial reward“ mit Vorschau über dieselbe Abrechnungsfunktion.
- **Akzeptanz:**
  - Erreichte Teilstufe: Der Knopf zeigt den Betrag.
  - Ist das volle Ziel unmöglich, gilt der bisherige Automatismus.
  - Keine doppelte Auszahlung.
  - Freitext unverändert.

**MV-06 · Das Questziel wird zweimal und unterschiedlich hergeleitet** · Kategorie: schwache Rückmeldung · A · klein
- **Beleg:**
  - Die Reiseliste markiert „Quest“ nur bei `hunt.at` und `clear.dungeon` (`travel_options.js:133`).
  - Das Auftragsmodell kennt zusätzlich `target.dungeon` (Bounty), Site-Anker (Reclaim, DISABLE) und den BRING-Wegpunkt (`panes.js:50–54`).
  - Bei Bounty und Feldarbeit fehlt deshalb der Quest-Tag in der Reiseliste. Laut Probe steht dort nur „Target“ aus dem Reiseziel (M56, M110, M208).
  - Außerhalb der Halle verschwindet ohne aktiven Auftrag der Pin (`guild.js:133`), und es gibt keinen Weg zur Halle.
- **Lösung:**
  - Eine Funktion `questTarget(s,q)` aus `questsModel` für Tags, Pin und Atlas.
  - Ohne Auftrag außerhalb der Halle einen Kurzweg „Guild hall“ über `hallOfSettlement`/`travelById`.
- **Akzeptanz:** Bounty, Reclaim, DISABLE und BRING tragen den Quest-Tag. Turn-in-Hallen tragen „Turn-in“.

### Paket 3 · Wachstumsentscheidungen als Verwaltungsakt

**MV-07 · Skill- und Klassenwahl würfeln PULSE, „Later“ kostet einen Zug, `#class` kann nicht wählen** · Kategorie: unvollständiger Übergang · R · klein
- **Beleg:**
  - Passiv-Antworten laufen nativ mit `skipPulse` (`native_actions.js:21/156`).
  - Skill- und Klassenantworten laufen als typed Zug (`action_composer.js:343–346`). `pulseBegin` nimmt nur Lernen aus (`pulse.js:203`).
- **Original:** T76 `#passives accept` ohne `pulse.rolled`. T77 „Accept Needle-Edge Rogue“ und T78 „Accept Rushing Razor Cut“ würfelten je PULSE (p 17 bzw. 18 %, Wildnis).
- **Weitere Schwächen:**
  - Klasse „Later“ liefert `CLASS CHOICE POSTPONED` ohne Events (`commands.js:2414`), kostet aber einen erzählten Zug mit PULSE-Wurf.
  - Hinweise verweisen auf `#class` (`hub.js:229`, `books-hero.js:20`, `display.js:127/445`). `#class` zeigt aber nur ein Panel und kann nicht wählen (`src/commands.js:525`).
  - Ablehnungsgründe zu `development.*` fehlen in der Turncard-Tabelle `STEP` (`turn_changes.js:24`).
- **Lösung:**
  - `pulseBegin` schließt Züge aus, die nur aus `development.*`/`passive.*` bestehen (analog `learning`).
  - „Later“ ohne Zug.
  - `passiveAnswer` zu einem Antwortweg für alle Angebote verallgemeinern (`#class choose|later`, `#skills accept|decline`). Der Handler kann bereits alle Arten.
  - Turncard-Einträge ergänzen.
- **Akzeptanz:**
  - Annahme im Freien würfelt keinen PULSE.
  - Die Erzählung der Annahme bleibt, wenn die Regel das will (Entscheidung E3).
  - „Later“ erzeugt keinen Zug.
  - `#class choose <id>` bucht dasselbe wie der Atelierknopf.
  - Ein Angebot nach Swipe oder Reload bleibt korrekt.
- **Abgleich:** Codex B3 (`9e433fbf`, U37-13/14) erklärt Angebote und Gründe im Siegfenster. `pulse.js` und `native_actions.js` sind unverändert, PULSE-Wurf, „Later“-Zug und `#class` bestehen also weiter. Auf B3 aufsetzen.

### Paket 4 · Kampf-Composer und Kampfende konsistent

**MV-08 · Eine zuerst gewählte Nebenaktion geht verloren; eine reine Nebenaktion kostet unbemerkt den Zug** · Kategorie: schwache Rückmeldung · A · klein
- **Beleg:**
  - `chooseAction` kombiniert nur „Move closer“ mit einem Angriff (HUD-01, `action_composer.js:801–809`).
  - Wer zuerst Trank oder Guard und dann einen Angriff wählt, verliert die Nebenaktion (`minor.value=''`, `:811`).
  - Ein Entwurf nur aus einer Nebenaktion wird ohne Hinweis gesendet. Laut Probe greift danach der Gegner an.
- **Abgleich Codex (A2):** Ein vollständiger Verzicht („Hold“) wurde ergänzt. `chooseAction` blieb unverändert.
- **Lösung:**
  - HUD-01 verallgemeinern: Ist die vorherige Wahl eine Nebenaktion (`combatSlot`) und die neue eine Hauptaktion, wird die vorherige Nebenaktion.
  - Ein Entwurf nur aus Nebenaktion trägt den Hinweis „Nebenaktion · keine Hauptaktion“.
- **Akzeptanz:**
  - Trank → Angriff ergibt Angriff + Trank.
  - Guard → Angriff ergibt Angriff + Guard.
  - Zwei Nebenaktionen werden weiter abgelehnt.

**MV-09 · Waffe und Skill passen zusammen oder nicht – je nach Fläche** · Kategorie: Regelwiderspruch · R · mittel
- **Beleg:**
  - NPCs: Munitions-Skill nur mit Bogen und Pfeilen, kein Nahkampf-ATK-Skill mit Bogen (`combat.js:1230–1234`).
  - Tresenvergleich: dieselbe Regel (`ui/stage/counter-fit.js:28–33`).
  - Atelier-Anprobe: rechnet `rawPower` ohne diese Prüfung (`atelier/app.js:145`).
  - Spielerkampf: zieht Pfeile nur ab, **wenn** ein Bogen geführt wird, und prüft sonst nichts (`combat.js:735`).
- **Probe:** Ein Ranger mit Dolch und 0 Pfeilen führt Aimed Shot aus. Ein Rogue mit Bogen ist mit Razor Cut legal. Der Tresen nennt dieselben Skills „unbrauchbar“.
- **Lösung:** ein gemeinsames Prädikat aus `npcWeaponAllows` für Spielerkampf, HUD-Skillzeile, Tresen und Atelier.
- **Akzeptanz:**
  - Alle vier Flächen sagen dasselbe.
  - Pfeile werden verbraucht oder es wird abgelehnt.
  - Startbuilds aller drei Klassen bleiben unverändert legal.
- **Entscheidung E1 nötig.** Wird mit dem Waffenwechsel aus U37-18 häufiger.

**MV-10 · Verfolgung eines fliehenden Gegners erscheint als normaler Schritt** · Kategorie: unvollständiger Übergang · A · mittel
- **Beleg:**
  - „Move closer“ bzw. Sprint auf ein fliehendes Ziel wird zu `chase()` mit Fluchtwurf (`combat.js:1718/1722`). Ein Fehlschlag bedeutet sofortiges Entkommen.
  - Die Vorschau zeigt einen Bandschritt (`action_input.js stepPreview:86`).
  - `combatView` kennt keinen Status „fliehend“.
  - Die Zeitleiste beschriftet den Fluchtschritt als „Step“.
- **Lösung:**
  - `fleeing()` als Flag in HUD und Bühne.
  - Vorschau „Verfolgung · X % entkommt“ aus der Fluchtformel als reiner Funktion.
  - Zeitleiste „flees“.
- **Akzeptanz:** Fliehendes Ziel markiert. Die Vorschau entspricht der Engine. Keine Regeländerung.

**MV-11 · Keine Beute nach einem verhandelten Kampfende** · Kategorie: unvollständiger Übergang · R · klein
- **Beleg:**
  - `engine.js:1148` überspringt `lootEvents` bei `negotiatedEnd` vollständig, auch für vorher getötete Gegner.
  - Eine spätere Suche an den Leichen ist eine gewöhnliche Suche ohne Beutetabelle.
- **Lösung:** `lootEvents` auch nach einer Verhandlung aufrufen. Die Funktion filtert bereits auf Getötete.
- **Akzeptanz:**
  - Zwei Gegner, einer getötet, einer ergibt sich: Beute nur vom Getöteten.
  - Keine Beute vom Kapitulierenden ohne Vereinbarung.
- **Entscheidung E2 nötig.**

### Paket 5 · Stealth als durchgängiger Spielstil (nach dem U37-Patch)

**MV-12 · Ein HUD-Schritt in der Szene ist nie leise** · Kategorie: fehlende UI-Anbindung · A · klein
- **Beleg:**
  - Der Stealth-Schalter existiert nur für `go` (`action_composer.js:511–513`).
  - `lowerActionSelection` übersetzt `move` ohne `manner` (`action_input.js:132`).
  - Die Bindung akzeptiert eine leise Art am Szenenschritt bereits (HUD-15, `action_input.js:838–855`), `moveStep` würfelt dann. Leise annähern geht damit heute nur über Begleittext.
- **Original:** 18 Treffer „awareness: unknown → no Ambush“ im Chat. Von 13 Kämpfen war nur einer ein Hinterhalt (M133, über eine Extractor-Meldung).
- **Probe M163:** HUD-Schritt bleibt „unknown“. Derselbe Schritt mit Stealth würfelt und ergibt „unaware“.
- **Lösung:** Den vorhandenen Schalter auch für den Szenenschritt außerhalb eines Kampfes anbieten.
- **Akzeptanz:**
  - Leiser Schritt würfelt Stealth.
  - Erfolg ergibt einen Hinterhalt beim folgenden Angriff.
  - Ein Sprint bleibt laut (Codex A2: „Sprint beendet eigene Tarnung“).
  - Im Kampf unverändert.
- **Abgleich:** U37-06/25 (Codex A2) ändern die Reaktion bei offenem Zulaufen. Ein expliziter leiser Weg wird dadurch wichtiger, nicht überflüssig.

**MV-13 · Nach dem Vorbeischleichen ist der Rückweg zum Ausgang gesperrt** · Kategorie: unvollständiger Übergang · R · klein–mittel
- **Beleg:**
  - Ein bekannter Weg durch einen Raum mit zurückgelassenen lebenden Gegnern gilt als `danger` (`dungeon.js dangerAt`, `:193`).
  - Atlas und Composer deaktivieren die Option mit dem Grund „passes through …, **wo er** … left behind“. Das Deutsch steht mitten im englischen Text (`travel_options.js:94`).
  - Der GO-Handler antwortet mit einer Rückfrage „does he go there?“, mit beschreibenden Namen statt Handles (`commands.js:849`, `who()`). Einen Weg, diese Rückfrage zu bestätigen, fand ich nicht.
  - Übrig bleibt Raum für Raum („Back“), also ein Zug je Abschnitt.
- **Probe M268 (Durchgang Dungeon):** „To exit“ und „Exit and continue“ deaktiviert. Die Dungeonkarte zeichnet den Rückweg trotzdem, ohne Grund.
- **Lösung:** Den vorhandenen Halt `encounterOnWay` (`commands.js:1614–1636`) nutzen: Der Weg führt bis zum ersten Raum mit Zurückgelassenen und hält dort. Wer schleicht, würfelt dort wie gewohnt. Text englisch, Namen über `sceneHandle`.
- **Akzeptanz:**
  - Ausgang wählbar mit Hinweis „hält in part X“.
  - Halt im Gefahrenraum.
  - Schleichen dort würfelt.
  - Raum-Dungeons aus Patch 7 unverändert.
- **Abgleich:** gleiche Ursache wie U37-31, andere Folge. Codex A1 hat `dungeon.js`/`travel_options.js` nicht geändert. **Entscheidung E4.**

### Paket 6 · Handel, Beute und Ausrüstung anschließen

**MV-14 · Ausrüstungsverbesserungen aus Beute bleiben unbemerkt; das Inventar erklärt den Verkauf nicht** · Kategorie: unvollständiger Übergang · A · klein
- **Beleg:**
  - Die Belohnungstafel hat nur die Aufrufe „Punkte/Angebote“ (`rewards.js:158`).
  - Das Atelier sortiert nur nach ATK/MATK (`atelier/app.js:274`), nicht nach DEF/MDEF.
  - Verderb (`items.js:755 spoiled/fresh_until`), Richtwert und Abnehmer (`counter.js resale`) nutzt nur der Tresen. Im Inventar fehlen sie.
  - Monstermaterial erscheint als „Consumables“ (`panes.js:131`).
- **Probe (Durchgang Handel):** Der Schild „Floodwatch“ (M67) blieb bis M268 ungenutzt; angelegt hätte er DEF 7→12. Ob der Spieler die Tafel wahrgenommen hat, ist unbelegt.
- **Lösung:**
  - Aufruf „Try on“, wenn die Beute ein anlegbares Stück mit Gewinn enthält.
  - Sortierung DEF/MDEF.
  - Hinweiszeile im Inventar aus einer reinen Funktion, die `resale` mitnutzt.
- **Akzeptanz:** Ein Beute-Upgrade ist mit einem Klick anprobierbar. Inventar und Tresen nennen denselben Richtwert.
- **Abgleich:** U37-17 (Rüstungskategorien) und U37-19 (Tresen) nach Codex B.

**MV-16 · Proviant und Pfeile liegen nie im Regal** · Kategorie: unvollständiger Übergang · R · klein–mittel
- **Beleg:**
  - Regaltypen: `goods` = nur Stamina Tonic (`v4/counter.js:20`).
  - Die SUPPLY-Familie verlangt 3 bzw. 12 Rationen der Warenklasse `provisions` (`quests/families/field.js:125–131`).
  - Travel Rations haben einen Richtpreis (`prices.json:16`).
  - Für `standard_arrow` gibt es **keinen** Richtpreis (`prices.json`). Sechs Skills verbrauchen Pfeile, der Start-Köcher hat 20.
- **Spielerwirkung:** Nachschub für SUPPLY-Aufträge und Bogen-Builds hängt an einem erzählten Angebot.
- **Lösung:** Regalzeilen für Proviant (vorhandener Richtpreis) und Pfeile (neuer Richtpreis).
- **Akzeptanz:**
  - Gemischtwarenhändler: Rationen am Regal.
  - Fletcher bzw. Waffenhändler: Pfeile.
  - Gekaufte Pfeile zählen im Kampf (`ammoStacks`).
  - SUPPLY-Auftrag über das Regal erfüllbar.
- **Entscheidung E5.** Die Preishöhe ist Sache der Wirtschaftsprüfung, nicht dieses Audits.

### Paket 7 · Rückfragen, Weltanzeige und Reste

**MV-15 · Die festen Regionalpopulationen von .315 erscheinen im HUD nie** · Kategorie: schwache Rückmeldung · A · klein
- **Beleg:**
  - `populationsAround` filtert regionale Populationen heraus (`population.js:60`). Die HUD-Zeile (`hud.js:164`) bleibt daher in Stag Roads, Shelter Fringe und Boar Brow leer, auch nach Sichtung oder Tötung (Probe).
  - Eine Suche nach einer Art, die es dort nicht gibt („boars“ in Boar Brow), erhält eine allgemeine Zeile, keinen Hinweis.
- **Lösung:**
  - Population anzeigen, sobald ein Tier daraus gesehen oder getötet wurde.
  - Engine-Zeile „hier leben keine X“, wenn die gesuchte Art im Gebiet fehlt.
- **Bezug:** Datengrundlage für U37-21 (Codex C, Atlas-Gefahreninfo). Zusammen umsetzen, nicht doppelt.

**MV-18 · Rückfrage-Optionen sind nur Text** · Kategorie: schwache Rückmeldung · A · klein–mittel
- **Beleg:**
  - `clarifyPanel` schreibt „Options: … · … Nothing was spent … answer and send your message again“ als Textzeile (`planner.js:935–938`).
  - In `src/ui` und im Composer gibt es keine Auswertung dieser Optionen.
- **Original:** M229 „try again“ → M230 Rückfrage „attempt the false signal · something else“. Der Spieler musste den Satz neu tippen (M231).
- **Lösung:** Die Optionen der letzten Rückfrage als Knöpfe, die den Optionstext in die Eingabe übernehmen. Kein Auto-Senden, keine neue Bestätigungsschleife.
- **Akzeptanz:**
  - Ein Klick übernimmt den Text.
  - Nach Swipe oder Neuantwort verschwinden die Knöpfe.
  - Rückfragen ohne Optionen unverändert.

**MV-19 · Kleine Anzeige-Reste (Sammelposten)** · A · klein
- Deutsche Einsprengsel in englischer Oberfläche: Kampfzeitleiste „EP“, „tot“, „Munition“ (`combat-timeline.js:22/32/39`); „wo er“ (`travel_options.js:94`).
- Kampfknöpfe ohne Wirkung bleiben aktiv: „Move closer“ und „Sprint closer“ bei ENGAGED, erst der Klick lehnt ab.
- Ein Einzelangriff auf ein Ziel, das kapituliert hat, ist legal. Mit Nebenaktion wird derselbe Angriff abgelehnt (`combat.js:636` gegenüber `:1760`, nur per Freitext erreichbar). Regel angleichen.
- `#help` fehlen `#field`, `#party …` und `#passives accept|decline` (`src/commands.js:32–43`). Kein UI-Verweis auf `#help`.

## 6. Ergänzungen zu Codex zugeordneten U37-Punkten (nicht erneut implementieren)

Alle U37-01 bis U37-33 sind laut [Auftrag](../../testrun_10b/user-20261218-221805-315/AUFTRAG_CODEX_U37_PATCH.md) Codex zugeordnet. Die folgenden Beobachtungen sind **Hinweise für Codex**, keine neuen Befunde:

| U37 | Konkreter Anschlusspunkt aus diesem Audit |
|---|---|
| 07/12 | Erledigt laut Codex B2: Search im Pin. Feldoptionen an dieselbe Stelle (MV-02). |
| 13/14 | Laut Codex B3 zeigen die Karten jetzt Gründe und History. Noch abgleichen, ob auch die Werte und „ersetzt X“ enthalten sind. Auf .315 übernahmen Skill- und Evolutionskarten nur `skill.description` (`ui/model/growth.js:46`). Werte (`developmentText`), „ersetzt X“ (`decision.replaces_name`) und Grund (`growth.evidence[key].why`) liegen vor. Der Bestätigungsdialog einer Evolution nennt den ersetzten Skill nicht. |
| 21/22 | `travel_options.js:142` schließt das Umland ausdrücklich aus („not a destination of its own (open travel: Paket 3)“). Regionen der Ebene 3 sind nur als **bekannte** Orte Ziele. Probe M188: Copper Sedge und Thornfell sind „unknown“, obwohl Red Hurdles bzw. Tumbled Grey darin bereits „reported“ sind. Der bekannte Kindort macht die Region also nicht bekannt. Dazu MV-15. |
| 23 | Laut Codex B2 nennt das Brett jetzt Power Rank und Gildenstand über `promotion()`. Hintergrund: `guild.js promotion().text` liefert Bedingung und Stand fertig. Laut Probe war der Spieler schon ab M182 berechtigt („5/5 · Power Rank E“), fragte bei M199 und wurde bei M201 befördert. |
| 29 | Der Atlas zeigt „Closed · 06:00–19:00“ (`ui/stage/world/panel.js:69`). `tradeOpenNow` steuert aber nur, ob Ladenpersonal erzeugt wird (`shop_staff.js:22`). M240–245: Kauf um 02:53 beim Schmied. Bis zur Tagesablauf-Entscheidung die Atlas-Zeile als „usual hours“ formulieren. |
| 03/31 | Slot-Gegner mit `threat:false` (M256): Die Karte zeigt Gefahr 0, `dangerAt` ignoriert sie, das HUD zählt „3 of 3 alive“. Bei der `threat`-Semantik mitprüfen. |
| 18 | Der Waffenwechsel braucht zuerst die gemeinsame Kompatibilitätsregel aus MV-09. |

## 7. Relevanz nach dem U37-Patch

Gelesen: Codex-Bericht bis `fadebf69` und Diff A0 `f3717673..9e433fbf`. Nicht geprüft. Unverändert gegenüber f3717673 sind unter anderem `routes.js`, `pulse.js`, `native_actions.js`, `travel_options.js`, `atlas-model.js`, `dungeon.js` und die Spielerprüfung für Munitions-Skills in `combat.js`.

| Bleibt unabhängig relevant | Gegen Codex' Ergebnis abgleichen |
|---|---|
| MV-01, 03, 04, 05, 06, 10, 11, 16, 17, 18, 19 | MV-02 (Pin hat jetzt Search, keine Feldarbeit · U37-07/28) · MV-07 (B3 erklärt Angebote, PULSE unverändert · U37-13) · MV-08 (Hold neu im Composer · U37-24) · MV-09 (U37-18) · MV-12 (A2: offener Schritt oder Sprint auf wache Angreifer eröffnet jetzt den Kampf, `interceptors` · U37-06/25) · MV-13 (Living-Dungeon-Slots A1 · U37-30/31) · MV-14 (U37-17/19) · MV-15 (U37-21) |

## 8. Empfohlene Reihenfolge der Folgepakete

| # | Paket | MV | Warum jetzt | Abhängigkeit | Größe |
|---|---|---|---|---|---|
| 1 | Reise- und Zeitwahrheit | 01, 05, 04 | Mechanische Korrektheit (Zeit, PULSE), betrifft jede freie Erkundung | keine; vor dem Atlas-Ausbau | mittel |
| 2 | Kontextaktionen und Abschluss | 02, 03, 06 | Beseitigt die Freitextschleifen aus U37 | nach U37-07 | klein |
| 3 | Stealth durchgängig | 12, 13 | Spielstilfreiheit (Nutzerpriorität), ergänzt U37-31 | nach A1/A2 · E4 | klein–mittel |
| 4 | Wachstum als Verwaltung | 07 | Kein PULSE oder Leerzug für eine Menüentscheidung | nach U37-13 · E3 | klein |
| 5 | Kampf-Composer | 08, 10, 11, 09 | Bedienfehler und Regelwidersprüche | E1/E2; 09 mit U37-18 | klein bis mittel |
| 6 | Handel und Ausrüstung | 14, 16 | Builds mit Bogen, SUPPLY-Aufträge, Beutewert | nach U37-17/19 · E5 | klein–mittel |
| 7 | Rückfragen und Reste | 17, 18, 19, 15 | Komfort und Konsistenz | 15 mit U37-21 | klein |

Paket 1 kann vor oder parallel zum Abschluss von .316 beauftragt werden. Die übrigen Pakete erst nach Codex' Abschluss gegen den neuen Stand prüfen. Gemeinsame Testauswahl je Paket nach `docs/TESTS.md` (z. B. `test:quick -- welt` für Paket 1, `-- buehne quests` für Paket 2). Eine Release-Abnahme einmal am Ende eines Bündels.

## 9. Nötige Nutzerentscheidungen

| ID | Frage | Empfehlung (Claude) |
|---|---|---|
| E1 · MV-09 | Gilt für den Spieler dieselbe Regel wie für NPCs: Munitions-Skill nur mit Bogen und Pfeilen, kein Nahkampf-Skill mit Bogen? | Ja. Abhilfe ist der Waffenwechsel (U37-18), keine Ausnahme. |
| E2 · MV-11 | Geben vor einer Kapitulation getötete Gegner ihre Beute? | Ja, nur die Getöteten. |
| E3 · MV-07 | Ist die Annahme eines Skills oder einer Klasse ein Verwaltungsakt ohne PULSE? Soll sie erzählt bleiben? | Kein PULSE. Die Erzählung der Annahme behalten. „Later“ ohne Zug. |
| E4 · MV-13 | Rückweg an Zurückgelassenen vorbei: Weg erlauben und im Gefahrenraum halten? | Ja, wie der vorhandene Halt `encounterOnWay`. |
| E5 · MV-16 | Proviant und Pfeile als feste Regalware? | Ja. Den Pfeilpreis legt die Wirtschaftsprüfung fest. |

Alle übrigen MV-Punkte sind Anschluss- oder Anzeigekorrekturen ohne Regelfrage.

## 10. Freie Welt und Atlas – schlanker Vorschlag

**Ziel des Nutzers (U37-22):** Ein Gebiet wählen, hinreisen und dort selbst entscheiden, ohne Gilde. Eine neue Welt oder Atlasgeneration ist nicht nötig. Die Bausteine existieren:

- `travelOptions` als einzige Zielquelle.
- Regionen der Ebene 3 als Orte (`kind: region`), bereits Ziel, sobald bekannt (Probe: Hearth Bog, Wain Hills).
- Feste Regionalpopulationen samt Beute.
- `huntSearch` ohne Vertrag.
- Reiseziele (`intents`) mit Weiterreise nach einem PULSE-Halt.

**Vorschlag in vier kleinen Schritten:**

1. **Zeit korrekt** (MV-01). Bevor mehr frei gereist wird, müssen Unterorte und Halt-Punkte richtig kosten.
2. **Region bekannt machen, wenn ein Kindort bekannt ist** (Ergänzung zu U37-22). Dann ist die Region ohne neue Logik ein Ziel. Das Umland bleibt nach dem Kommentar in `travel_options.js:142` eine eigene Entscheidung („open travel: Paket 3“). Die Ankunft erfolgt in der Region selbst; dort wirken Suche, Jagd und PULSE bereits.
3. **Was dort lebt, aus Gesehenem** (MV-15 + U37-21). Gesehene oder getötete Populationen samt Stufenband anzeigen, Unbekanntes nicht verraten. Ein persönlicher Gefahrenvergleich bleibt getrennt (Codex C).
4. **Anschlüsse ohne Auftrag.**
   - Ein Kurzweg zur Halle (MV-06).
   - Eine Suchaktion am Ort, dieselbe Stelle wie U37-07, nicht an einen Vertrag gebunden.
   - Reiseziel aufgeben (MV-04).

**Bewusst später (G):**
- Deterministische Wahl des Jagdziels ohne Vertrag. `quarry.js:59` verlangt heute genau einen Jagdvertrag; ohne ihn bestimmen Narrator und Extractor Tier und Gruppe.
- Tiere ohne Vertrag vertreiben oder fangen. Die Würfe in `field_action.js` existieren, die Auswahl entsteht nur aus Vertragszielen (`field.js:90–112`).
- Verstecke, Fallen und Geheimwege in Living Dungeons. Heute erzeugt `living.js` keine Features; eine Suche im Dungeon findet nie etwas aus der Engine.

## 11. Explizit spätere Themen (nicht in den Folgepaketen)

- **Tagesablauf:** Öffnungszeiten mit Verkaufssperre und Wert einer Unterkunft. Heute gilt jedes Gebäude als sicher und die Erholung hängt nicht vom Ort ab (`pulse.js:127`, `commands.js:268`). Gehört zu U37-29.
- **Sammelstellen in Dungeons:** Findet `gatherEvents` die gewünschte Ressource nicht, nimmt es still den ersten Knoten (`living.js:1190`). „gather herbs“ liefert dort also Kristallsplitter. Nur ein Content-Dungeon hat Sammelstellen.
- **Return Stone:** nur als Drop (Guard 25 %, Boss 60 %), nicht käuflich. Unbelegter Bedarf.
- **Lernquellen:** Skill-Steine fehlen unter „Study & practice“, der Weg zum Lehrer wird nicht erklärt. In U37 nie genutzt.
- **Veralteter HUD-Entwurf:** Nach Swipe oder Löschen bleibt der Chip sichtbar, bis „The world has changed“ beim Senden erscheint (`action_composer.js:740`). Unbelegter Verdacht, kein Fehler belegt.
- C/D-Ränge, Schlachtfelder, neue Figuren und Rigs (U37-15), Klassenevolution im Großen (U37-16).

## 12. Nicht geprüft

- Darstellung im Browser oder in ST: Sichtbarkeit von Pin, Turncard, Rückfrage und Atlas. Nur aus dem Code abgeleitet.
- Verhalten echter Modelle (N/X/P) bei freier Jagd, Rückfragen und Verhandlung. Keine Originaldaten außer U37.
- Kampf mit Gefährten, Kapitulationsverhandlung bis zum Ende, Flucht des Spielers im Dungeon und das Wiedertreffen Zurückgelassener.
- Ob MV-01 die PULSE-Häufigkeit messbar senkt (nur statisch abgeleitet).
- Codex' Änderungen ab `f3717673` (nur gelesen, nicht getestet).

---
Abschluss-Commit und URL: siehe Kopf der Commit-Historie dieses Ordners auf `main`.
