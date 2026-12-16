# D · Spielbühne, direkte Befehle und Freitext

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## D-01

**Gleiche eindeutige Handlung kostet je nach Einstieg 0 oder N+X: UI-Flags entscheiden statt der Engine**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket U (Bühne/UI)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie modellaufrufe · Konfidenz des Bereichs hoch

**Problem.** Gilden- und Handelsroutinen laufen nur lokal, wenn die aufrufende UI ein Merkmal setzt: guildRoutine bei der Gilde, direct (wird zu tradeRoutine) beim Handel. Die Bühne setzt es. Der Hub-Reiter „Aufträge“ (Brett lesen, Abgeben), die Aushangkarte im Chat (Annehmen) und der klassische Hub-Handel setzen es nicht. Dieselbe Abgabe, Annahme, Brettlesung oder derselbe Kauf kostet bei ruhigem PULSE auf der Bühne 0 Modellaufrufe, aus Hub oder Chat dagegen N+X. Die Engine hätte alle nötigen Daten selbst: Auswahlart, unveränderter generierter Text, PULSE, Ort und Gegenüber. Für Spieler ist der Unterschied nicht erkennbar. Die Nutzerdoku erwähnt die Systemantwort nur für „eine eindeutige Bühnenwahl“.

**Belege.**

- `src/ui/stage/guild.js:77` – Bühnen-Routine: api.typed(selection,label,{immediate:true,guildRoutine:true}); :154 dasselbe für das Gildenbuch, außer bei quest.abandon
- `src/action_composer.js:310-311` – Hub-Aktionen board/turnIn rufen proposeTyped(...,{immediate:true}) ohne guildRoutine auf, werden also erzählt
- `src/action_composer.js:749` – Die Aushangkarte im Chat (data-avereth-quest) erzeugt einen quest.accept-Entwurf ohne guildRoutine im Modus actionTextMode\|\|'hud_free'
- `src/action_composer.js:258` – local = guildRoutine && immediate && !field.value.trim(); nur dann wird das Merkmal weitergegeben
- `src/v4/guild_routine.js:14-15` – guildRoutine() verlangt input.guildRoutine===true && generated===true && mode==='hud_roleplay'
- `src/ui/stage/counter.js:123` – Bühnen-Tresen: trade.submit({...result,direct:true},stamp,false)
- `src/ui_trade.js:96` – Hub-Handel: submit(result,stamp,...) ohne direct, wird erzählt
- `src/action_composer.js:226` – tradeRoutine nur bei result.direct && !extra
- `src/v4/runtime.js:964-973` – Die Routineentscheidung liest die Merkmale aus dem action_input; tradeRoutine ohne trade.routine wird abgelehnt
- `docs/BUEHNE_290.md:39` – „Eine eindeutige Bühnenwahl ohne eigenen Zusatztext kann bei Registrierung, Brett, Annahme oder Abgabe direkt eine Systemantwort erhalten“

**Messung.** Kosten des erzählten Pfads aus 8 deduplizierten Archivläufen (yield2.mjs): quest.accept 19 Züge, Median N 24,6 s / X 16,1 s; quest.turn_in 17 Züge, N 25,0 s / X 23,8 s; trade.accept 8 Züge, N 21,7 s / X 18,2 s. Die Pfadunterschiede sind aus dem Code abgeleitet und nicht im Browser gemessen. Die Ersparnis von rund 40–50 s Teilzeit je Routinezug ist eine Erwartung, keine Messung.

**Vorarbeiten.** U32-09 wünschte Annahme und Abgabe ohne Narrator bei Routine, umgesetzt wurde es nur für die Bühne. User33 (REVIEW U33-01): fünf lokale Routinezüge ohne memory.recorded. User33 (REVIEW): Wartezeit ist die neue Priorität. Kanon F2 .273 hält Handel erzählt; die spätere Bühnen-Doku weicht davon für den Tresen ab, es handelt sich also nicht um ein Versehen, sondern um eine nicht vereinheitlichte Ausweitung.

**Varianten.**

- **A** (optimieren): Die Routinefähigkeit wird Eigenschaft der Auswahlart (SELECTION_TYPES bzw. Handelsergebnis). Die Engine entscheidet aus Auswahlart, unverändertem generiertem Text und ruhigem PULSE. Die UI-Merkmale entfallen oder bleiben nur als ausdrücklicher Gesprächswunsch (Opt-out). Hub, Aushangkarte, Bühne und # verhalten sich gleich.
- **B** (vereinfachen): Im Bühnenmodus die Gilden- und Handelsknöpfe des Hubs und die Annahme-Schaltfläche der Aushangkarte entfernen bzw. auf die Bühne umleiten.
- **C** (Alternative): Einheitliches Aktionsobjekt mit Zustellart für alle Einstiege (siehe D-06).
- **D** (unverändert): Belassen und den Unterschied dokumentieren.

**Empfehlung des Bereichs (Variante A).** Die Entscheidung „lokal oder erzählt“ in die Engine verlegen, mit derselben Regel für jeden Einstieg. Die bestehende Prüfung in guild_routine.js und localTradePanel bleibt die Autorität; nur die Eingangsbedingung input.guildRoutine bzw. tradeRoutine wird durch eine Eigenschaft der Auswahlart ersetzt. Vor der Ausweitung klären, ob lokale Gildenroutinen ein memory.recorded für den Clerk buchen sollen (U33-01). Wegen Kanon F2 (.273: „Handel bleibt erzählter Zug“) gegenüber BUEHNE_290.md:37 (lokale Routinegeschäfte am Tresen) muss der Nutzer bestätigen, dass Hub-Handel ebenfalls lokal abschließen darf.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | ++ | ++ | 0 | + | + | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Code geprüft: action_composer.js:258 (local = guildRoutine && immediate && leeres Feld), :264 (Flag nur bei local), :310-311 (Hub board/turnIn ohne guildRoutine), :742-750 (Aushangkarte quest.accept ohne Flag), :226 (tradeRoutine nur bei result.direct && !extra), :826-828 (Flags werden ins action_input übernommen); guild_routine.js:12-21 (Kommentar: „a legacy button stays on its regular path“, Bedingung guildRoutine===true && generated && hud_roleplay && Text==naturalText); runtime.js:965-975 (Routine nur mit Flag; Hub-Handel mit Gegenangebot/issued wird abgelehnt, nicht erzählt); stage/guild.js:75-77,152-155 und stage/counter.js:116-123 setzen die Flags; ui_trade.js:96 ohne direct. Eigene Auswertung (verify/V6-buehne-tests-prozess/routine_inputs.py) der Nutzerläufe: User33 (.290, Bühne) alle 5 Gildeneingaben (1 register, 2 accept, 2 turn_in) mit guildRoutine, keine einzige über Hub oder Aushangkarte. Bühnen-Default: frame.js:52 hud=false → avs-fold-hud, frame.css:179 blendet [class*=avereth-board] (Aushangkarten) aus; Hub nur über „Werkzeuge“ (frame.css:65).

*Korrekturen:* Die Code-Fakten stimmen, die Bewertung als Fehler nicht: Die Ungleichbehandlung ist beabsichtigt und dokumentiert. ENT-471 erlaubt lokale Gildenabschlüsse ausdrücklich „nur für die zweite Bühnenrunde und ihre Fortsetzung“ (Kanon :336-340), guild_routine.js:12-13 hält Altknöpfe bewusst auf dem regulären Pfad, BUEHNE_290.md:39 nennt die Systemantwort ausdrücklich nur für Bühnenwahlen (also für Spieler dokumentiert, nicht „nicht erkennbar“). Im Bühnenmodus sind die abweichenden Einstiege standardmäßig verborgen (Aushangkarten per fold-hud, Hub nur über Werkzeuge). Die Kostenmessung (19/17/8 Züge) stammt aus älteren klassischen Läufen und belegt keine Mehrkosten im heutigen natürlichen Spiel. Hub-Handel mit Gegenangebot wird nicht erzählt, sondern abgelehnt (runtime.js:972-975). Der lokale Tresenhandel existiert erst ab .291 (ENT-486), User33 lief auf .290.

*Begründung der Prüfpriorität:* Im natürlichen Bühnenspiel tritt der teure Pfad praktisch nicht auf (User33: 0 Hub-Gildenzüge); betroffen ist nur der bewusst erhaltene Werkzeug-Rückfall und der klassische Modus, für den ENT-471 nicht gilt.

*Prüfhinweis zur Empfehlung:* Variante A würde ENT-471 auf den klassischen Modus und auf Hub-Handel ausweiten und braucht eine Nutzerentscheidung (wie der Befund selbst für Handel einräumt). Einfacher und kanonkonform (ENT-472: Bühne reduziert redundante Anzeigen, klassische Ansicht bleibt zugänglich) ist Belassen oder höchstens im Bühnenmodus die Gilden-/Handelsknöpfe des Werkzeug-Hubs auf die Bühne umleiten (Variante B). Kein Engine-Umbau nötig.


## D-02

**Wiederherstellung verdichteter Antworten faltet für jede Zeile ab Chatanfang (quadratisch)**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket S (Speicherung)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie performance · Konfidenz des Bereichs hoch

**Problem.** Beim Öffnen oder Wechseln eines Chats, beim Nachladen älterer Zeilen und bei jeder vom MutationObserver gemeldeten Zeile baut restoreStoredReply für jede verdichtete Antwort Weltpanel, Brett und HUD neu auf. Dafür ruft es zweimal projection.before auf. Die Projektion hält nur die Checkpoints beforeTurn und head und faltet für alte Indizes jedes Mal ab Nachricht 0. Der Aufwand wächst quadratisch mit der Kampagnenlänge und blockiert den Hauptthread.

**Belege.**

- `src/v4/runtime.js:1137-1153` – restoreStoredReply ruft projection.before pro Antwort zweimal auf
- `src/ui/projection.js` – rebuild behält nur die Checkpoints [beforeTurn, head]; before() faltet ab dem nächsten Checkpoint, für alte Indizes ab 0
- `index.js:1126-1139` – restoreRow je Zeile bei restoreVisible und für jede vom MutationObserver hinzugefügte .mes-Zeile
- `src/host.js:179-227` – foldChat klont bei jedem Aufruf den Startzustand
- `src/v4/persist_view.js` – HTML bleibt nur für die letzten 20 Antworten erhalten, ältere werden zu reply_view-Rezepten

**Messung.** Node v22.23.5, 4 Kerne, Last 0,0–0,15, Medianwerte. user30 (199 Nachrichten, 66 verdichtete Antworten): 374–448 ms für alle Wiederherstellungen (zwei Messreihen), davon Falten rund 340 ms und Rendern 33 ms. user29 (39 verdichtete Antworten): 232–240 ms. Ein Prototyp mit einem aufsteigenden Durchlauf und fortgesetzten Folds (restore_proto.mjs) braucht 101–109 ms bzw. 37–42 ms bei identischen Zuständen. Einschränkung: ST rendert standardmäßig nur einen Teil des Verlaufs. Die Messung entspricht dem vollständig geladenen Verlauf und ist eine Obergrenze für heutige Längen; im Browser wurde nicht gemessen. Erwartet (nicht gemessen): Bei dreifacher Länge steigt der Faltaufwand etwa auf das Neunfache.

**Varianten.**

- **A** (optimieren): restoreVisible bündeln: sichtbare Zeilen sortieren und in einem aufsteigenden Durchlauf mit fortgesetztem Fold rekonstruieren, oder in der Projektion zusätzliche Zwischen-Checkpoints halten (z. B. alle 25 Nachrichten).
- **B** (vereinfachen): Verdichtete alte Antworten gar nicht mehr rekonstruieren, sondern nur den Erzähltext und eine kompakte Änderungszeile zeigen (passt zu D-03).
- **C** (Alternative): HUD-HTML grundsätzlich nicht mehr in Antworten speichern; nur die neueste Antwort trägt eine Live-Ansicht.
- **D** (unverändert): Belassen, weil es heute unter 0,5 s liegt.

**Empfehlung des Bereichs (Variante A).** Zwischen-Checkpoints in projection.js oder einen gebündelten aufsteigenden Durchlauf in restoreVisible einführen. Das ist klein, lokal und mit dem Prototyp als gleichwertig belegt. Den MutationObserver-Pfad beim Nachladen älterer Zeilen gezielt mit einbeziehen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: runtime.js:1137–1153: restoreStoredReply ruft projection.before zweimal auf, wenn eventCount != null. projection.js:78–79 behält nur die Checkpoints beforeTurn und head; before() (:110–115) faltet für ältere Indizes ab 0. index.js:1126–1139 (restoreRow/restoreVisible, MutationObserver) und :1167 (CHAT_CHANGED). host.js:184 klont den Startzustand. Eigenes d02_visible.mjs (persistView-Form, Median aus 5): User30 alle 66 Wiederherstellungen 457 ms. Bei nur den letzten 100 Nachrichten sichtbar: 25 Wiederherstellungen, 229 ms; bei 50: 3 Wiederherstellungen, 40 ms. User29: 261 / 188 / 10 ms. Wiederholte Aufrufe sind billig, weil r.panel nach dem ersten Wiederherstellen gesetzt ist (runtime.js:1139/1148).

*Korrekturen:* Die Kosten fallen einmalig beim Öffnen oder Wechseln eines Chats und beim Nachladen alter Zeilen an, nicht je Zug. Da ST standardmäßig nur die jüngsten Nachrichten rendert, wächst der Aufwand beim Öffnen etwa linear mit der Chatlänge (konstante Zahl sichtbarer Zeilen × Foldkosten O(N)). Quadratisch wird er nur, wenn der volle Verlauf nachgeladen wird. Den genauen ST-Standardwert der Kürzung konnte ich lokal nicht prüfen. Heute sind es ≈ 0,2–0,45 s einmalig.

*Begründung der Prüfpriorität:* Eine einmalige Ladeverzögerung von unter einer halben Sekunde bei natürlichen Kampagnen, kein Engpass im Zug. Mittelfristig wächst sie linear mit (bei 1.000 Nachrichten grob 1 s beim Öffnen).

*Prüfhinweis zur Empfehlung:* Variante A (aufsteigender Durchlauf mit fortgesetztem Fold) ist klein und lokal. Sie gehört aber als optionale Verbesserung auf P3, nicht P2.


## D-03

**Parallele Darstellungsschichten für dasselbe Zugergebnis**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket U (Bühne/UI)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie redundanz · Konfidenz des Bereichs mittel

**Problem.** Ein Zugergebnis wird mehrfach abgeleitet und gezeigt: (1) das englische System- und Weltpanel mit changeLines (display.js), (2) HUD-HTML in jeder Antwort (hud.js renderHud), das im klassischen und im Bühnenmodus bis auf das letzte per CSS ausgeblendet, aber gespeichert und wiederhergestellt wird, (3) die deutsche Zugkarte „Was hat sich geändert?“, deren Kommentar das System-Panel ausdrücklich beibehält, und (4) die Quittungen und das Belohnungsmodell der Bühne. Gold, Gegenstände, HP, XP, Quest- und Reiseänderungen werden in mindestens drei Modulen getrennt aus den Ereignissen gelesen. Spieler meldeten Doppelungen (U32-08: Questkarten doppelt; U33-10: doppelte Zielwahl).

**Belege.**

- `src/v4/runtime.js:1125-1135` – display() schreibt worldPanel + boardView + renderHud in display_text jeder Antwort
- `style.css:537-538` – Im klassischen Modus werden alle av-hud-Blöcke bis auf den letzten ausgeblendet
- `src/ui/stage/frame.css:123,179` – avs-fold-hud blendet historische HUDs, Brett und Partyzeile auf der Bühne aus
- `src/ui/model/turn_changes.js, src/ui/view/turncard.js` – Eigene Ableitung der Änderungen; Kommentar: Das System-Panel der Antwort bleibt, die Karte ergänzt die Klartextzusammenfassung
- `src/display.js:119ff` – changeLines leitet dieselben Änderungen erneut ab

**Messung.** restorebench.mjs: HUD-HTML rund 4.444 Zeichen pro Antwort. fixtures.mjs: Die Chatdatei von user30 ist 1,43 MB groß (199 Nachrichten), 13–22 % der Nachrichten sind is_system. Ob display_text in den Narratorkontext gelangt, wurde nicht geprüft; ein Tokeneffekt ist daher nicht belegt.

**Vorarbeiten.** U32-08 und U33-10 melden Doppelungen. Seit .280 wird das alte Charakterpanel ohne Einstellung nicht mehr erzeugt (Kanon .277/.280); dieser Fund setzt diese Linie fort und widerspricht ihr nicht.

**Varianten.**

- **A** (optimieren): Eine gemeinsame Änderungsableitung (turn_changes) als einzige Quelle; display.js changeLines und die Belohnungsquittungen der Bühne setzen darauf auf.
- **B** (vereinfachen): Eine spielerseitige Zusammenfassung pro Zug. Das System-Panel wird zum aufklappbaren Beleg, HUD-HTML steht nur an der neuesten Antwort und wird nicht mehr gespeichert.
- **C** (Alternative): Der Chat enthält nur Erzähltext; die gesamte Mechanik erscheint ausschließlich in der Projektion von Bühne und Hub.
- **D** (unverändert): Belassen.

**Empfehlung des Bereichs (Variante A).** Kurzfristig die Ableitungen auf turn_changes zusammenführen; das ist ohne sichtbare Produktänderung möglich. Ob das englische System-Panel neben der Zugkarte bleibt (Variante B), ist eine Nutzerentscheidung, weil der Kanon .277 ausdrücklich festhält, dass Weltpanel und Systemzeilen bleiben.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | 0 | 0 | + | + | M | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: runtime.js:1124-1133 (display: worldPanel + boardView + renderHud in display_text), host.js:666-677 (showPanel schreibt nur extra.display_text; Kommentar: Prompts nutzen mes), hud.js:13 („never enters a prompt“), style.css:533-538, persist_view.js:6-40 (compactHistory, Default true laut index.js:49: ältere als die letzten 20 Antworten verlieren panel/hud und display_text), display.js:119 changeLines, turn_changes.js (246 Z.), turncard.js:3 Kommentar. REVIEW-Einträge U32-08 und U33-10 nachgelesen.

*Korrekturen:* style.css:537-538 blendet nicht „alle HUD-Blöcke bis auf den letzten“ aus, sondern in jeder Antwort das alte Charakterpanel und die Partyzeile (ohne legacyHud); das Weltpanel bleibt bewusst (Kanon .277). Die Speicherung ist bereits begrenzt: persist_view.js kompaktiert HUD/Panel aller Antworten außer den letzten 20 (Variante B ist also teilweise umgesetzt). display_text gelangt nachweislich nie in einen Prompt (host.js:666, hud.js:13), ein Tokeneffekt besteht nicht. Die zitierten Spielermeldungen betreffen andere Dinge: U32-08 Narrator wiederholt Aushänge/redundantes Brett-HUD, U33-10 doppelte Kampf-/Zielwahl – beide sind durch ENT-472/473 und frame.css:65/179 auf A0 bereits behandelt und hängen nicht an der doppelten Änderungsableitung.

*Begründung der Prüfpriorität:* Zwei Ableitungen (englisches Systempanel, deutsche Zugkarte) sind gewollte Darstellungen; kein Fehler, kein Token- oder Spielereffekt belegt.

*Prüfhinweis zur Empfehlung:* Zusammenführen auf turn_changes ist reine Codehygiene ohne nachgewiesenen Nutzen und mit Regressionsrisiko an zwei Anzeigen. Nur wenn eine der beiden Ableitungen ohnehin angefasst wird, mitnehmen.


## D-04

**Mischmodus hud_free: großer Abgleichsapparat, praktisch ungenutzt, aber Standard**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket U (Bühne/UI)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie komplexitaet · Konfidenz des Bereichs mittel

**Problem.** Schreibt der Spieler zu einer Auswahl eigenen Text, gilt bei Kampf, Annahme und Handel standardmäßig hud_free („Auch Handlungen im Text berücksichtigen“). Dann laufen Planner, HUD-Bindung und Konfliktabgleich (normalizeHudBinding, hudCommands, hudConflict, reconcileHudPlan, plannedNegotiation) sowie ein eigener HUD-Abschnitt im Planner-Prompt. Der Pfad bringt P zurück, den der HUD-Weg eigentlich vermeidet, und trägt rund 340 Zeilen Abgleichslogik plus Laufzeit- und Planner-Anteile. In Spieltests wurde er seit .207 nicht mehr verwendet.

**Belege.**

- `src/action_input.js:635-973` – normalizeHudBinding :635, hudCommands :652, hudConflict :718, reconcileHudPlan :757–930, plannedNegotiation :931–973
- `src/v4/runtime.js:398-530` – HUD-Abgleich in plannedTurn
- `src/v4/planner.js:543-556` – Abschnitt HOST HUD SELECTION / hud_binding im Planner-Prompt, außerdem :667–671 und :940
- `src/action_composer.js:52` – Auswahlfeld mit hud_free als erster und vorausgewählter Option
- `src/action_composer.js:227,264,627,749` – Standard settings().actionTextMode \|\| 'hud_free' für Handel mit Zusatztext, quest.accept, Kampf und Aushangkarte
- `src/action_composer.js:826` – Nur unveränderter generierter Text wird zu hud_roleplay

**Messung.** modes3.mjs über alle 35 Exporte in testrun_10b (mit Überschneidungen zwischen Snapshots): 1.062 Eingaben. Davon Freitext 488, #-Befehle 129, HUD-Rollenspiel mit generiertem Text 396, HUD-Rollenspiel mit eigenem Text 36, hud_free 13. Alle 13 hud_free sind 'attack' auf den Builds .202/.207 (November 2026), seitdem 0. In den 8 deduplizierten Archivläufen (modes.mjs): 389 Eingaben, hud_free 0. Spieltester sind nicht repräsentativ für alle Spieler.

**Vorarbeiten.** USER08: Der HUD-Pfad überspringt den Planner, N und X bleiben. hud_free führt den Planner für HUD-Züge wieder ein.

**Varianten.**

- **A** (optimieren): Belassen, aber den Standard auf hud_roleplay stellen; hud_free nur auf ausdrücklichen Wunsch.
- **B** (vereinfachen): hud_free entfernen: Die Auswahl ist die Autorität, der Text ist Rollenspiel. Wer zusätzlich handeln will, schreibt Freitext ohne Auswahl.
- **C** (Alternative): Die Auswahl wird in einen Freitextsatz übersetzt und normal geplant, ohne Bindungsabgleich.
- **D** (unverändert): Belassen.

**Empfehlung des Bereichs (Variante B).** Nach Nutzerentscheidung entfernen, mindestens aber den Standard auf Rollenspiel stellen (A). Damit entfallen der Abgleichsapparat, der HUD-Abschnitt im Planner und eine Quelle uneinheitlicher Kosten (D-01). Freitext bleibt als volle Freiheitsachse bestehen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | + | - | + | ++ | M | mittel |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: action_composer.js:52 (hud_free erste Option), :264/:627/:749 (Default settings().actionTextMode || 'hud_free'), :631 (Moduswahl wird dauerhaft in settings gespeichert), :219-221 und runtime.js:982 (trade.accept mit hud_free ohnehin gesperrt); runtime.js:1014-1020 (nur hud_roleplay umgeht den Planner, sonst plannedTurn), :398/:410/:422/:522 (reconcileHudPlan, plannedNegotiation, hudConflict); planner.js:543-556, :667-669; action_input.js:635-973 (339 Zeilen, Funktionen nur von runtime/planner im hud_free-Pfad benutzt). Eigene Zählung (modes_count.py, dedupliziert nach action_input.id über alle 23 testrun_10b/user-*-Läufe): hud_free insgesamt 2 (attack .207, quest.accept .265), seit 28.11. null; hud_roleplay 314.

*Korrekturen:* Die Zahl 13 hud_free (alle attack .202/.207) ergibt sich aus nicht deduplizierten Snapshots; dedupliziert sind es 2, eine davon quest.accept auf .265. Für Handel greift hud_free nur bei trade.ask, trade.accept mit hud_free wird schon heute abgelehnt. Dass die Option seit Ende November nicht mehr vorkommt, liegt vermutlich an der dauerhaft gespeicherten Moduswahl (action_composer.js:631).

*Begründung der Prüfpriorität:* Echter Vereinfachungskandidat (≈340 Zeilen Abgleich plus Planner-Abschnitt nur für einen praktisch ungenutzten Modus), aber ohne Wirkung auf das aktuelle natürliche Spiel.

*Prüfhinweis zur Empfehlung:* Passt zum Grundsatz „Vereinfachung vor Schutzschichten“. Freitext ohne Auswahl bleibt volle Freiheitsachse, damit bleibt „UI ergänzt Freitext“ gewahrt. Minimalschritt ist Variante A (Default hud_roleplay, eine Zeile); Entfernen (B) nur nach Nutzerentscheidung.


## D-05

**Extractor nach Kampfzügen aus dem HUD liefert oft nichts, kostet aber volle X-Zeit und sperrt Aktionen**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket W (Wartezeit)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs mittel

**Problem.** processReplyAny markiert jede nicht leere Antwort als extraktionspflichtig. runExtraction kennt keine Ausnahme oder Kompaktform für mechanisch abgeschlossene Kampfzüge. Während X läuft, sind alle Aktionen gesperrt. Bei Kampfzügen aus dem HUD bucht die Engine die Mechanik bereits selbst; X findet danach oft nichts Zulässiges.

**Belege.**

- `src/v4/runtime.js:1172-1235` – processReplyAny setzt für jede nicht leere Antwort die Extraktion auf ausstehend
- `src/v4/runtime.js:1339-1416` – runExtraction ohne Sonderfall für Kampfzüge, deren Mechanik die Engine bereits gebucht hat
- `src/action_status.js` – worldRunning sperrt alle Aktionen, auch lokale

**Messung.** yield2.mjs und yield3.mjs auf 8 deduplizierten Archivläufen (Fixtures .287/.288, vor dem aktuellen Build). 80 HUD-Kampfzüge: 32 ohne akzeptiertes Weltereignis, 70 verworfene Deltas, X-Median 12,9 s (N 24,3 s). Mitten im Kampf: 21 von 40 Zügen (52 %) ohne akzeptiertes Ereignis. Die übrigen lieferten unter anderem fact.asserted 9, memory.recorded 7, combat.intent 6, scene.position 5 und thread.set 5. Bei kampfbeendenden Zügen: 11 von 40 ohne Ereignis, dafür quest.ready 9, object.marked 15 und entity.updated 14. Ablehnungsgründe: world_rule 43, quest_count 5, time_authority 4, dungeon_way 4, thread_change 4. Zum Vergleich Freitext: 108 Züge, X-Median 19,3 s. Ob ein Weglassen von X Ereignisse verlieren würde, ist nicht gemessen; in der Hälfte der Züge mitten im Kampf entstehen relevante Einträge.

**Vorarbeiten.** User33 REVIEW: 26 N/X-Paare, X-Median 17,98 s; Wartezeit ist die neue Priorität. Dieser Fund betrifft vor allem den Extraktionsbereich und ist dort zu vertiefen.

**Varianten.**

- **A** (optimieren): Kompaktmodus des Extractors für HUD-Kampfzüge mitten im Kampf: kleineres Schema (Szene, Fakten, Erinnerung), kein Quest- oder Handelsteil.
- **B** (vereinfachen): Bei HUD-Kampfzügen mitten im Kampf die Extraktion überspringen oder bis zum Kampfende sammeln.
- **C** (Alternative): Der Narrator liefert für Kampfzüge strukturierte Szenenfakten mit und ersetzt X dort.
- **D** (unverändert): Belassen.

**Empfehlung des Bereichs (Variante A).** Zuerst ein Offline-Replay-Experiment im Extraktionsbereich: Für die archivierten Kampfzüge prüfen, welche akzeptierten Ereignisse ein Kompaktschema oder ein Weglassen verlieren würde. Erst danach entscheiden. Variante B ist wegen der in 48 % der Fälle vorhandenen Einträge (Erinnerung, Fakten, Position) nicht ohne Beleg zulässig.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | + | 0 | 0 | 0 | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: yield2.mjs und yield3.mjs erneut ausgeführt: 80 HUD-Kampfzüge, 32 ohne angenommenes Ereignis, 70 verworfene Deltas, X-Median 12.883 ms, N-Median 24.323 ms. Mitten im Kampf 21 von 40 ohne Ereignis, bei Kampfende 11 von 40; die Ablehnungsgründe stimmen. Datenquelle: tests/v4/fixtures user20–user30 (persönliche Läufe .270–.288). action_status.js:7 und index.js:173-174: worldRunning sperrt auch #-Befehle, weil actionBlocked vor der Slash-Ausnahme zurückkehrt. runtime.js:1219-1235 und :1339-1416 bestätigt.

*Korrekturen:* 'Sperrt Aktionen' stimmt; im natürlichen Kampf wird die Sperre aber selten spürbar (4 von 63 Übergängen binnen 10 s nach Freigabe, slack_kind.py). Die Daten stammen aus älteren Builds, was der Befund selbst sagt.

*Begründung der Prüfpriorität:* Die empfohlene Offline-Auswertung ist billig und klärt C2-F2 mit. Eine Umsetzung lohnt erst bei belegtem Nutzen.

*Prüfhinweis zur Empfehlung:* Das Offline-Replay ist der richtige erste Schritt: aufgezeichnete X-Antworten auf die Zeilentypen eines Kompaktschemas filtern und mit A0 anwenden, ohne Modellaufruf. B bleibt ohne Beleg unzulässig.


## D-06

**Zustellart (still / Quittung außer bei PULSE / erzählt) ist über viele Stellen verstreut**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket U (Bühne/UI)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie erweiterbarkeit · Konfidenz des Bereichs mittel

**Problem.** Dieselben Handlungen existieren in drei Kodierungen: typisierte Auswahl (SELECTION_TYPES), #-Befehlszeichenketten (native_actions, commands.js; previewOutfit kodiert sogar JSON per encodeURIComponent in '#outfit …') und Planner-Befehle. Sie münden in dieselben Handler, das ist gut. Ob eine Handlung aber still, als Quittung außer bei offenem PULSE oder erzählt zugestellt wird, entscheidet sich an fünf Stellen: ADMIN-Menge, guild_routine.js, counter.js, UI-Merkmale und runtime.js:964–973. Eine neue lokale Handlung muss an mehreren Stellen nachgezogen werden, und Abweichungen wie in D-01 entstehen leicht.

**Belege.**

- `src/v4/native_actions.js:81-167` – skipPulse:ADMIN, panelUnlessOpen:true; previewOutfit baut '#outfit '+encodeURIComponent(JSON)
- `src/v4/runtime.js:567-640` – executeMappedTurn: panelUnlessOpen:!!routine; t.command \|\|= localTradePanel/localGuildPanel
- `src/v4/guild_routine.js:54-76` – localGuildPanel mit eigenen Bedingungen (null bei offenem PULSE oder nicht einfachem Ergebnis)
- `src/v4/counter.js:196-217` – localTradePanel mit eigenen Bedingungen; shopKind über Rollen-Regex
- `src/action_composer.js:310-341` – Mischung aus proposeTyped(...) und sendSystem('#equip'/'#use'/'#take'/'#party invite') für Aktionen derselben Art

**Varianten.**

- **A** (optimieren): Eine deklarative Zustelltabelle in der Engine (pro Auswahlart oder Befehl: silent \| receipt_unless_pulse \| narrated, plus Bedingungen), die nativeAction, executeMappedTurn und die UI-Anzeige gemeinsam lesen. #-Befehle bleiben Aliase.
- **B** (vereinfachen): Nur D-01 umsetzen und den Rest belassen.
- **C** (Alternative): Vollständiger Umbau auf ein Aktionsobjekt für alle vier Eingabewege einschließlich der Planner-Ausgabe, mit lokaler Buchung und kurzer Narration als Standard.
- **D** (unverändert): Belassen.

**Empfehlung des Bereichs (Variante A).** Die Tabelle schrittweise einführen, beginnend mit den Fällen aus D-01. Zu den beauftragten Optionen: (1) „Lokale Buchung plus kurze Narration“ spart nur P und eventuell X. Die Latenz wird vom N-Aufruf (Median 22–26 s) bestimmt; ob ein kürzerer Auftrag N spürbar verkürzt, ist ungemessen, der Gewinn ist also unsicher. (2) „Narration nach Bedarf“ (Quittung plus Knopf „Szene erzählen“) nutzt das vorhandene panelUnlessOpen-Muster, braucht keine neue Modellrolle und passt zu ENT-409/410. (3) C ist ohne Nutzerentscheidung zu groß.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | 0 | + | ++ | + | M | mittel |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: native_actions.js:20 (ADMIN), :98, :155 (skipPulse:ADMIN, panelUnlessOpen:true), :206 ('#outfit '+encodeURIComponent(JSON)); runtime.js:608 (panelUnlessOpen:!!routine), :630 (localTradePanel/localGuildPanel); guild_routine.js:54-76; counter.js:196-217; action_composer.js:300-341.

*Korrekturen:* Belegstellen stimmen, aber „fünf Stellen“ ist überzeichnet: Die Zustellart läuft faktisch über zwei Mechanismen (ein Flag panelUnlessOpen an executeMappedTurn und die Routinezulassung). localGuildPanel und localTradePanel enthalten fachliche Quittungsprüfungen (Transaktion, Ergebnis, Gold), die eine deklarative Tabelle nicht ersetzen würde. Es gibt nur zwei lokale Routinearten. encodeURIComponent im #outfit-Befehl ist kosmetisch.

*Begründung der Prüfpriorität:* Neue Abstraktionsschicht ohne belegten Defekt; Nutzen erst bei vielen weiteren lokalen Routinen.

*Prüfhinweis zur Empfehlung:* Eine Zustelltabelle widerspricht für zwei Fälle dem Grundsatz Vereinfachung vor zusätzlichen Schichten. Der interessante Nebengedanke (Quittung plus optionaler Knopf „Szene erzählen“ gegen Wartezeit) ist eine eigene Produktfrage für den Nutzer, kein Grund für den Umbau.


## D-07

**Im Bühnenmodus bleiben mehrere vollständige Einstiege für dieselbe Handlung**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket U (Bühne/UI)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie ui · Konfidenz des Bereichs mittel

**Problem.** Im Bühnenmodus erreicht der Spieler über „Werkzeuge“ den kompletten Hub mit 9 Reitern (Reisen, Aufträge, Personen, Inventar, Party, Handel, Rast, Karte, Bogen). Dazu kommen die Bühne selbst, die Aushangkarten mit Annahmeknopf im Chat und #-Befehle. Mehrere davon lösen dieselbe Handlung mit unterschiedlichem Verhalten aus (D-01). User33 meldete doppelte Zielwahl („Wege & Ziele“ neben dem Atlas). Die Bühnenschicht selbst ist groß, besteht aber überwiegend aus Inhalt (Kampf-Rig, Atelier, Atlas) und koppelt nur lesend an die Engine.

**Belege.**

- `src/ui/stage/frame.css:65` – Hub-Reiter, Bereiche und Aktionsauswahl sind nur ohne .avs-tools ausgeblendet, über „Werkzeuge“ also voll erreichbar
- `src/ui/view/hub.js:367-425` – Aktionsweiche des Hubs für turnIn und board über composer.actions, also erzählt
- `src/hud.js:79` – Aushangkarte im Chat mit data-avereth-quest-Knopf
- `src/action_composer.js:742-750` – Handler der Aushangkarte erzeugt einen quest.accept-Entwurf

**Messung.** graph.mjs: Bühnen-JS 12.648 Zeilen (Kampf/Rig/Besetzung 5.025, Atlas/Wege 1.129 + Welt 969, Atelier 1.274, Gilde/Tresen/Bücher u. a. 3.604), Bühnen-CSS 3.258 Zeilen. Klassischer Hub und Aktionsbereich rund 2.206 Zeilen, V3-Chat-HUD (hud.js + display.js) 1.021, Zugkarten 308. Statischer Importgraph ab index.js: 209 Dateien, 4.919 KB; Bühne lazy zusätzlich 50 Dateien, 411 KB.

**Vorarbeiten.** User33 U33-10 (doppelte Zielwahl, „Wege & Ziele“ auf der Bühne); U32-08 (alte HUDs im Bühnenmodus gezielt ausblenden).

**Varianten.**

- **A** (optimieren): Im Bühnenmodus pro Handlung nur einen Einstieg anbieten: Hub-Werkzeuge auf Dinge ohne Bühnenpendant beschränken (Bogen, Inventarverwaltung, Einstellungen), Aushangkarte ohne Annahmeknopf.
- **B** (vereinfachen): Hub im Bühnenmodus ganz entfernen; ST-Rückfall nur im klassischen Modus.
- **C** (Alternative): Hub und Bühne auf gemeinsame Bausteine umstellen.
- **D** (unverändert): Belassen; der Hub ist bewusster Werkzeug-Rückfall.

**Empfehlung des Bereichs (Variante A).** Nach Nutzerentscheidung zur Rolle des Hubs im Bühnenmodus die doppelten Einstiege ausblenden (reines CSS bzw. Bedingungen in hub.js). Code nicht löschen, weil der klassische Modus ihn braucht. Kein Umbau der Bühnenschicht aus Größengründen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | + | + | S | mittel |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Bühnen-JS 12.648 und -CSS 3.258 Zeilen selbst nachgezählt (find src/ui/stage | wc -l). frame.css:65 (Hub, Reiter, Aktionsauswahl und Zielliste nur mit .avs-tools sichtbar), frame.js:52 und :343-347 (hud-Default false → avs-fold-hud), frame.css:179 (Brett, Party, Skill-HUD im Chat ausgeblendet), hub.js:376-385 (board/turnIn über composer.actions), hud.js:79, action_composer.js:742-750. Kanon ENT-472/473 gelesen.

*Korrekturen:* Die Aushangkarten mit Annahmeknopf sind im Bühnenmodus standardmäßig ausgeblendet (fold-hud), sie sind kein gleichrangiger Einstieg. Der Hub ist nur über den ausdrücklichen Schalter „Werkzeuge“ erreichbar; das ist der kanonisch gewollte Rückfall (ENT-472: Einzelinformationen und klassische Ansicht bleiben zugänglich). Die doppelte Ziel-/Angriffswahl aus U33-10 ist auf A0 schon behoben (frame.css:65 blendet #avereth-action-choices/-targets ohne Werkzeuge aus, ENT-473).

*Begründung der Prüfpriorität:* Verbliebene Redundanz ist opt-in und vom Kanon so vorgesehen; kein Problem im natürlichen Spiel nachgewiesen.

*Prüfhinweis zur Empfehlung:* Variante D (Belassen, Hub als bewusster Werkzeug-Rückfall) entspricht dem aktuellen Kanon. Falls der Nutzer weitere Reduktion will, genügt eine einzige gemeinsame Entscheidung zusammen mit D-01, kein eigenes Paket.

