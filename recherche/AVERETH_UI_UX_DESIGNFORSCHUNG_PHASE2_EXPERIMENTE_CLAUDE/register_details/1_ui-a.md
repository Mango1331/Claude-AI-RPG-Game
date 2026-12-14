# Registerneubewertung – Details: UI-01 bis UI-21

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## UI-01 – Lesbares HUD, Kampf- und Skillanzeige, aktive Aufträge, Designsystem

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); User21 UI-01b/04/05/09/10, E4-C; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K4 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-01, UX-04, UX-30, UX-31, UX-33, UX-34, UX-35, UX-36, UX-62, UX-100

Der Besitzstand (9A-HUD, Action-HUD .201–.209, .263-Skillanzeige, .277 K2, .279 K4 Kampflinie) hängt an der Form „HUD in der Nachricht plus Statusleiste über der ST-Eingabe“. Der Status steht in der Statusleiste und in den Alt-HUDs (heute ausgeblendet), die Charakterwerte im Reiter. Der Kampf läuft als Tabelle mit Knopfgruppen und passiver Kampflinie in der letzten Kampfnachricht (F3, ENT-310). Eine umfassende Oberfläche verteilt dieselben Inhalte neu: auf den Rahmen (Identität, Ressourcen, Wirkungen, Party, Ort, Zeit, Ziel), auf die dynamische Hauptbühne (Kampfbühne mit 2D-Figuren auf den heutigen Distanzbändern) und auf das Charakterbuch. Daher die Hauptkategorie „ersetzen“: Die Funktion bleibt, die Form wird abgelöst.

Unverändert relevant bleiben:
- das Bronze/Gold-Designsystem und die HP/MP/STA-Balken (Beobachtung: „ausdrücklich gelobt; bleiben unverändert“, D2);
- die Bandlogik aus lineBand und „Solo nur relative Bänder“ (ENT-317: keine erfundene absolute Geometrie);
- „keine HP-Dopplung“ als Grundsatz: jeder Wert steht an genau einer Stelle.

Die Kampfanzeige gewinnt an Bedeutung, weil Kampf als Erlebnis (UX-30/34, U28:13 HP-Dramatik) der größte Hebel für das Spielgefühl ist (GPT §2, Vision C).

Drei Punkte nennen weder Phase 1 noch das GPT-Review:
1. ENT-310 (passive Übersicht, „keine zusätzlichen Zielbuttons“) gibt es nur, weil die Zielwahl in der Kampftabelle liegt. Wird die Bühne die einzige Zielwahl, entfällt die Dopplung. ENT-310 muss dann aber ausdrücklich neu gefasst werden, zusätzlich zu F3 und UI-24 („Kampf als Vorrang-Panel“, F3 b).
2. ENT-40 erlaubt eine Attribut-Verteilfläche nur nach ausdrücklicher Nutzerentscheidung. UX-62 (Attribut-Stepper im Charakterbuch, Teil von Phase-1-Stufe 1) wäre genau so eine Fläche.
3. Die Beobachtung endet mit „Kein neues UI-Großpaket“ (Stand .280). Eine umfassende Oberfläche braucht daher einen eigenen Nutzerauftrag.

Der Teil „aktive Aufträge“ wandert in die Fokuszeile (UI-04) und ins Journal (UI-I2).

Phase-1-Zuordnung: F.1 nennt UX-01, UX-30 und UX-31. Das passt, ist aber unvollständig: Es fehlen UX-04 (HP-Dramatik), UX-33 (Kampfprotokoll), UX-34 (Treffer-Juice) und UX-36 (Wirkungs-Icons).

**Neues Bedienkonzept:** Rahmen (Vision B, links oder als Statusband oben):
- Porträt, Name, Stufe, Klasse, Machtrang und Gildenrang;
- HP/MP/STA/XP als Balken mit Zahl; ein Geisterbalken zeigt Verlust oder Gewinn seit dem letzten Zug;
- Wirkungs-Icons mit Tooltip aus #effects;
- Party-Marken: anwesende Begleiter mit Werten, abwesende mit „zuletzt gesehen“.
Diese Werte stehen nur hier; Bühne und Bücher verweisen auf sie.

Kampfmodus: Sobald encounter oder pending_combat besteht, wechselt die Hauptbühne zur Kampfbühne.
- Boden mit den Bändern ENGAGED, SHORT, MEDIUM und LONG; die Figuren (2D-Platzhalter, später Sprites) stehen je Band gestapelt.
- Eine Geisterposition erscheint nur bei gebuchter Bewegung.
- Die Initiativleiste zeigt die Reihenfolge nur so weit, wie das heutige Kampf-HUD sie zeigt (enc.order; Vorbehalt nach ENT-308 bei unbekannter Initiative).
- Unter der Bühne liegen Skillkarten (Reichweite ✓/✗ zum gewählten Ziel, Kosten, Rest-MP/STA, Meisterschaft, „Wirkung erst nach Buchung · Ziel-Abwehr unbekannt“), Bewegungs- und Nebenaktionen und „Taktik anfragen“ je Begleiter.
- Ein Klick auf eine Figur ist die einzige Zielwahl und ersetzt die Tabelle. Skillkarte plus „Aktion senden“ läuft über denselben Composer.
- Nach der Buchung spielt die Bühne die gebuchten Treffer ab (schwebende Zahlen, Trefferblitz, Reduced-Motion wird beachtet). Das Kampfprotokoll ist aufklappbar.
- Unter 1100 px erscheint die Bandliste statt der Bühne, wie die heutige schmale Variante.

Charakterbuch (Taste C):
- Attribute und abgeleitete Werte mit Herleitung aus den Regeln;
- Fähigkeiten aufklappbar mit Meisterschaft, Passive und Effekte;
- freie Punkte mit Hinweis und #assign.
Einen Stepper gibt es nur nach einer Nutzerentscheidung zu ENT-40. Die Dichteprofile (UX-100) steuern nur, wie viele Zahlen sichtbar sind.

**Im Prototyp:** Kampf im Dungeon aus einer separat markierten Fixture (FP-05). Alle Varianten werden aus demselben gefilterten Export gespeist.

Lage: Alaric (Mage, L13/F) mit einem Begleiter unter vereinbarter Führung gegen zwei Wölfe auf ENGAGED und einen Goblin-Bogenschützen auf MEDIUM.

Ablauf:
1. Der Rahmen zeigt den HP-Verlust aus der Vorrunde als Geisterbalken.
2. Gegen den Goblin auf MEDIUM erreichen beide Skills ihr Ziel: Arcane Bolt (band MEDIUM) zeigt ✓, Flame Lance (band LONG) ebenfalls ✓. Ein echtes ✗ zeigt in dieser Lage etwa Arcane Burst (band ENGAGED, area caster_engaged) gegen den Goblin. Alternativ steht der Goblin auf LONG; dann zeigt Arcane Bolt ✗ mit dem Engine-Hinweis zu „Näher gehen“ (Schritt reicht oder reicht nicht, approach_only) und Flame Lance ✓.
3. Er sendet.
4. Wiedergabe: Bolzen, Schadenszahl, ein Wolf rückt vor, der Geist bleibt stehen.

Vergleich gegen die heutige Tabelle mit Kampflinie (X2 aus Phase 1): Zeit bis zur Aktion, Fehlklicks, Verständnis der Lage, empfundene Dramatik.

Prüfen:
- genau eine Zielwahl, keine HP-Dopplung;
- ein Swipe ändert die Wiedergabe nicht;
- Freitext „*i shout at the goblin to surrender*“ bleibt möglich;
- die 760-px-Fassung funktioniert.

**Alte Einschränkung:** - F3: Kampfsteuerung nur in der letzten aktiven Kampfnachricht; daraus folgt ENT-310: Kampflinie nur passiv, ohne Zielknöpfe.
- F4/ENT-72: Alt-HUDs stehen in den Antworten, das Weltpanel bleibt.
- Die Statusleiste sitzt nur über dem ST-Composer.
- Layout A (D1): Spalte von rund 590 px bei 1180 px Fensterbreite.
- In der schmalen Ansicht eine Kampfliste statt der Linie.
- Gespeichertes HUD-Markup in den Records lässt sich nur über Klassen umgestalten, einschließlich ST-Präfix custom-.

**Architektur:** Wiederverwendbar sind die reinen Ansichtsmodelle src/ui/model/status.js, combat_line.js, panes.js und growth.js sowie die Tokens --av-* in style.css (UX-114).

Die Kampfbühne darf nur enc.line/lineBand, enc.order und gebuchte Strike-Records lesen. Flanken oder Deckung werden nicht erfunden (FP-04, ENT-317).

Animationen der Wiedergabe lesen Records. Sie verändern nie die Faltung und laufen nie vor der Buchung (FP-03).

Ältere Antworten behalten ihr gespeichertes Markup; Records werden nicht umgeschrieben.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (prototyp_situation): Gegen den Goblin auf MEDIUM erreichen beide Skills ihr Ziel: Arcane Bolt (band MEDIUM) zeigt ✓, Flame Lance (band LONG) ebenfalls ✓. Ein echtes ✗ zeigt in dieser Lage etwa Arcane Burst (band ENGAGED, area caster_engaged) gegen den Goblin. Alternativ steht der Goblin auf LONG; dann zeigt Arcane Bolt ✗ mit dem Engine-Hinweis zu „Näher gehen“ (Schritt reicht oder reicht nicht, approach_only) und Flame Lance ✓. — *Grund:* content/classes.json: mage.arcane_bolt range.band MEDIUM, mage.flame_lance range.band LONG. src/combat.js:394–396 rangeReaches: Ein Ziel ist erreichbar, wenn sein Band höchstens das gelistete Band ist; LONG deckt also MEDIUM ab. Die Fixture würde ein ✗ zeigen, das die Engine nicht kennt, also eine UI-eigene Reichweitenwahrheit.
- *ergaenzung* (architektur_hinweis): Ergänzen: Reichweite ✓/✗ und die Kosten-Vorschau der Skillkarten kommen ausschließlich aus validateActionSelection bzw. dessen preview, einschließlich Annäherung („step closer first“, approach_only), nie aus einem eigenen Bandvergleich der Bühne. Bühnenfiguren zeigen nur, wer nicht in scene.concealed steht und nicht in voller Deckung ist. — *Grund:* src/combat.js:612–634 bezieht eine erklärte Annäherung in die Reichweite ein; src/action_composer.js:516–525 (reachHint) nutzt dafür validateActionSelection. Ein eigener Vergleich in der UI wäre eine zweite Reichweitenmechanik. Sichtbarkeit wird in src/v4/scene_handles.js:184 und src/ui/model/atmosphere.js:148 bereits so gefiltert.

<sub>Belege: - register.json UI-01: besitzstand (.277 K2, .279 K4); beobachtung („Bronze-/Gold-Design und HP/MP/STA-Balken ausdrücklich gelobt; bleiben unverändert“, „Solo nur relative Bänder“, „Kein neues UI-Großpaket“); siehe ENT-40/72/275/310/317/357 - entscheidungen: ENT-310 (grund: „Keine zusätzlichen Zielbuttons, keine HP-Dopplung“), ENT-40 (reaktivierung: „Erneute Einführung nur nach ausdrücklicher Nutzerentscheidung.“), ENT-317, ENT-308 - recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3a F3/F4 - Phase 1: AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md C.1, C.4, D.1 Stufe 1 (UX-62), F.1 - GPT-Review §2 (Vision C), §4 FP-03/FP-04 - Code: src/ui/model/combat_line.js, src/ui/model/status.js, src/hud.js:335 (enc.order), style.css:249</sub>

## UI-02 – Weltabgleich-/Speicherstatus mit Vortippen

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; .203) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-90, UX-91, UX-92, UX-93

Seit .203 umgesetzt als abgeleitete Statusansicht. src/action_status.js (actionStatusView) liefert unter anderem:
- „Weltabgleich läuft; Text bleibt als Entwurf erhalten“,
- „Speichern läuft; …“,
- „Erzählung unbestätigt – bei Abbruch per Swipe oder Regenerate neu erzählen“,
- „Weltübernahme unvollständig · erneut übernehmen“.

In Layout A zeigt ST einen Teil der Rückmeldung selbst (Streaming, Stopp-Knopf, Zustand des Sendeknopfs); die Avereth-Zeile ergänzt nur. Über einer Vollbildfläche sind diese ST-Anzeigen verdeckt. Die neue Oberfläche muss deshalb jede Phase selbst ehrlich zeigen und das Vortippen in ihrer eigenen Eingabe erhalten.

Zugleich wird die Phasenanzeige bei 58 s mittlerer Zugdauer (Phase 1 A.2 Nr. 8) zum Zugrhythmus (UX-90, d5). Daher gewinnt der Eintrag an Bedeutung.

Zwei Prüfpunkte:
- FP-03: Die Phasen nicht zu „Ergebnis steht fest“ vereinfachen. Eingabe und Planung, gebuchte Mechanik, Narration, Weltabgleich und „gespeichert“ bleiben getrennt.
- FP-07: Die Studie d5 sperrt die Eingabe pauschal und nimmt damit UI-02 zurück. Das darf nicht übernommen werden.

Die Beobachtung „Ehrlichkeit der Anzeige in User21 beobachten“ gilt weiter. Bericht D §5.2 Nr. 4 nennt die Speicheranzeige als zweimal berichtet.

Phase-1-Zuordnung: F.1 nennt UI-02 nicht. UX-90 trägt in C.10 den Bezug UI-02, ist in F.1 aber UI-08 zugeordnet. Richtig ist UI-02 (GPT §5: „teilweise implizit“).

**Neues Bedienkonzept:** Zugleiste am unteren Rand der Bühne: vier ehrliche Marken mit verstrichener Zeit, ohne Prozentwerte.
1. „Engine prüft“
2. „Mechanik gebucht“ (nur, wenn vor der Narration gebucht wurde)
3. „Welt erzählt“ (Streaming sichtbar)
4. „Welt nachgetragen · gespeichert ✓“ (erst nach Speichern und Read-back)

Die Eingabezeile bleibt in allen Phasen beschreibbar; Entwürfe und Auswahlen lassen sich vorbereiten. Bis „gespeichert“ zeigt „Senden“ den Sperrgrund aus actionStatusView. Bücher, Atlas und Personen bleiben lesbar.

Fehlerzustände erscheinen an derselben Stelle, jeweils mit genau der vorhandenen Aktion („Abschluss prüfen“, „Erneut übernehmen“). Es gibt kein automatisches Wiederholen und kein automatisches späteres Absenden.

Ein sichtbarer „Stopp“ nennt die Folge: „Erzählung abgebrochen – Swipe oder Regenerate erzählt neu; gebuchte Mechanik bleibt“. Optional erscheinen neben der Zugleiste Wartekarten aus Spielerwissen (UX-91).

**Im Prototyp:** Ein Reisezug per Knopf von der Gildenhalle zum Dungeon (User30-Reise). Mock-Latenzen nach den User20-Medianen aus Masterplan §7: Planner 6 s, Narration 27 s, Extraktion 24 s.

Ablauf: Während „Welt erzählt“ tippt der Spieler „*i check my gear*“ und öffnet das Inventarbuch. Senden bleibt mit Grund gesperrt; nach „gespeichert ✓“ sendet er.
- Variante 2: Die Extraktion scheitert → „Weltübernahme unvollständig · erneut übernehmen“.
- Variante 3: Der Spieler drückt Stopp mitten in der Narration.

Prüfen:
- kein Textverlust, keine Doppelbuchung;
- die Phasenwechsel stimmen mit den Host-Ereignissen überein;
- Escape stoppt die Generierung nicht versehentlich.

**Alte Einschränkung:** - Die Statuszeile hängt an der ST-Eingabe (#send_form).
- Stopp, Streaming und Sendezustand zeigt ST selbst.
- ST stoppt die Generierung mit Escape (hub.js:321); die Oberfläche muss das abfangen.

**Architektur:** actionStatusView bleibt die einzige Quelle der Phasen.

Das Overlay braucht eine Brücke zu GENERATION_STARTED/ENDED/STOPPED, zu den worldJobs und zum Save-Read-back (Analyse .200 §8).

Den Entwurf je Chat bewahren und beim Chatwechsel nicht übertragen.

<sub>Belege: - register.json UI-02: status, entscheidung (hinweis .203), beobachtung („Ehrlichkeit der Anzeige in User21 beobachten“), quellen_d (.200-Zielbild §4, U05C Z9, U17 Z1) - src/action_status.js - Phase 1: A.2 Nr. 8, C.10 (UX-90 mit Bezug UI-02), F.1 (UX-90 bei UI-08) - GPT-Review §4 FP-03/FP-07, §5 - recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md §8 - recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md §5.2 Nr. 4</sub>

## UI-03 – Ereignis- und Systemkarten (Zugkarte, Quest bereit, Clear, Level-up, Tod)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer) · Rest: eigene Todeskarte CHARACTER DEAD; eigene Karte mit Swipe-Hinweis nicht belegt (ungeprüft im Spiel)  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-05, UX-12, UX-13, UX-37, UX-60, UX-61, UX-66

Heute erscheinen Ereignisse als Karten oder Zeilen im Chat:
- Zugkarte „Was hat sich geändert?“ (src/ui/model/turn_changes.js, D5/F6) und Boardkarten;
- Level-up als Zeile der Zugkarte („Stufe n erreicht · freie Attributpunkte“, turn_changes.js:145);
- Meilensteine als Systemzeilen (display.js);
- Tod nur als Ergebnisfloskel („Alaric is dead“, display.js:525; „COMBAT END — Alaric defeated“, runtime.js:1576).

Eine neue Oberfläche ersetzt die Karte im Chat durch drei Schichten:
- Ergebniszeile bzw. Mechanik-Puls an der Erzählung (UX-12/13);
- Momente für echte Meilensteine (UX-60/61/37);
- eine Hinweisglocke im Rahmen (UX-05) für „Quest bereit“.
Die Leitplanke „kein Knopf ohne echte Funktion“ bleibt bindend.

Phase-1-Zuordnung: Sie passt für Zugkarte, Level-up und Clear. Der Rest des Eintrags fehlt aber ganz: Für den Tod gibt es keine UX-Idee.

Zum Swipe-Hinweis: Ein Kampftod wird im Spielerzug vor der Narration gebucht. Swipe oder Regenerate erzählen ihn nur neu (Analyse .200 §7, Tabelle „Zeitpunkt der Buchung“). Ein Swipe-Hinweis, der eine Rettung andeutet, wäre unehrlich und widerspräche „keine kostenlose Rettung“ (besitzstand). Ehrlich ist nur: „Swipe erzählt neu, der Ausgang bleibt“. Ein Rücksprung vor den Kampf wäre eine eigene Entscheidung zu UI-21.

FP-07 gilt: Zeremonien ohne Pflichtklick und ohne zusätzlichen Erzähleraufruf; Angebote bleiben bei „Später“.

**Neues Bedienkonzept:** 1. Ergebniszeile („Hauptbuch“) direkt unter der Erzählung: Klartext und echte Zahlen (Schaden, Erholung, Zeit, XP, Gold); Würfe und Details aufklappbar (F6); die passende Folgeaktion daneben, etwa „Angebot ansehen“ oder „Abgeben…“. Einstellbar als Puls vor der Erzählung, aber nur für bereits gebuchte, wahrnehmbare Ergebnisse.

2. Momente:
- Level-up als goldener Lauf über die XP-Leiste mit Chip „+5 Punkte“, ohne Unterbrechung;
- Rangaufstieg, Klassenwahl und Skill-Entwicklung als ruhige Vollbildseite mit Vorher/Nachher aus den Formeln und „Später entscheiden“;
- Dungeon-Clear als Kampfabschlussseite mit XP, Zeit, Verletzungen und „Am Boden ansehen“ (kein Autoloot).

3. Todesbildschirm: Die Bühne verdunkelt sich, die Figur fällt. Eine Lebensbilanz aus Laufbahn und Chronik zeigt Tage, Kämpfe, Aufträge und Rang.
- Knöpfe nur mit echter Funktion: „Chronik lesen“, „Neue Kampagne beginnen“.
- Hinweis: „Swipe erzählt neu, ändert den Ausgang nicht“.
- „Zum Zug vor dem Kampf zurück“ nur, falls UI-21 einen sichtbaren Rücksprung beschließt.

4. Die Glocke im Rahmen sammelt READY-Aufträge, freie Punkte und offene Angebote. Ein Klick führt zur Stelle der Entscheidung.

**Im Prototyp:** Drei Momente aus klar markierten Fixtures:
- (a) Wolfsjagd erfüllt (User30-Auftragsart) → Auftrag READY → die Glocke leuchtet. Ein Klick öffnet das Journal mit „Abgeben“ (in der Halle sofort, sonst „Zur Halle“).
- (b) Ein Kampf endet mit Stufe 12→13 → XP-Lauf und „+5 Punkte“, ohne Pop-up.
- (c) Todes-Fixture gegen einen Ebenenwächter → Todesbildschirm. Der Spieler swiped zur Probe: Der Bildschirm bleibt, nur die Prosa ändert sich.

Prüfen:
- kein Moment doppelt nach Reload oder Swipe;
- keine Chancen sichtbar, kein erzwungener Klick;
- die Ergebniszeile stimmt mit turn_changes überein.

**Alte Einschränkung:** - Die Zugkarte muss nach jedem Neu-Rendern in .mes_text eingesetzt werden; beim Laden eines Chats sendet ST keine RENDERED-Ereignisse (Phase 1 F.3).
- Das Systempanel UNDERSTOOD/REFUSED/NOT ARRIVED steht als Textblock in der Antwort.
- HTML in Nachrichten läuft durch DOMPurify mit Präfix custom-.
- In der schmalen Spalte ist wenig Platz.

**Architektur:** Quelle bleibt projection.turn(chat, index) mit turn_changes.js; nur die aktive Revision bekommt Ergebnis und Moment.

Momente brauchen eine „gesehen“-Markierung als Anzeigeeinstellung, keine Änderung des Spielzustands.

Die Todesdaten kommen aus combat.js (pc_dead, combat.js:1879–1880) und der Kampfzusammenfassung in engine.js. Die Lebensbilanz nutzt feats und memories nur als Spielerwissen.

<sub>Belege: - register.json UI-03: besitzstand („Tod in Ergebnis- und Statuszeile; keine kostenlose Rettung“), rest, leitplanke („kein Knopf ohne echte Funktion“) - Code: src/ui/model/turn_changes.js:141–145; src/display.js:525; src/v4/runtime.js:1576; src/combat.js:1879–1880 - recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md §7 - Phase 1: C.2, C.4, C.7, F.1, Detailstudien d1 und d5 - GPT-Review §4 FP-03/FP-07</sub>

## UI-04 – Ziel- und Fokuszeile

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-01, UX-02, UX-05, UX-41, UX-42

Umgesetzt über intent.set (GOALS) und „Wege & Ziele“ (.271). Die Klassifikation nennt INV „teilweise“ mit dem Rest „frei angeheftetes Ziel“; die Beobachtung lautet „Anheften eines Ziels per Klick wäre zusätzlicher Komfort“.

In Layout A hat das Ziel keinen dauerhaften Platz. Die Statusleiste (src/ui/model/status.js) führt kein Zielfeld; Ziele stehen im Reiter „Wege & Ziele“, der nur einzeln und bis 46 % Höhe öffnet. Ein fester Rahmen beantwortet die Frage „Was ist mein Ziel?“ ständig (Phase 1 D.1). Damit wird das Anheften einfach.

Die Bedeutung steigt durch das Spielerprofil: Der Spieler folgt dem Ritual Gilde → Brett → Dungeon, und 8 von 19 Tests endeten nach Orts- oder Reisefehlern.

Wichtige Abgrenzung: GOALS sind Spielzustand und stehen im Erzählerkontext (context.js:1341, „his own decisions … never act … for him“). Ein Ziel entsteht nur durch Alarics eigene Befehle (src/v4/intents.js). Ein UI-Pin muss deshalb eine reine Anzeigewahl unter vorhandenen Zielen und Aufträgen sein, kein verdecktes intent.set. Ein neues Ziel bleibt Freitext oder ein später ausdrücklich beschlossener typisierter Zug.

Phase-1-Abdeckung: nur implizit (UX-01 mit Bezug UI-04; Vision A Marke 6 und Vision B Marke 2 „angehefteter Auftrag“). F.1 hat keine Zeile für UI-04; die Zuordnung ist zu ergänzen.

**Neues Bedienkonzept:** Fokuszeile im Rahmen: ein angeheftetes Ziel (Auftrag oder Absicht) mit
- Ort,
- Basisreisezeit „mind. 15/60 min, Ankunft nicht garantiert“ (FP-02),
- Status (READY-Siegel, gehört/besucht, pausiert),
- genau einer Hauptaktion: „Hinreisen“ erzeugt die go-Option derselben Zielquelle als Entwurf oder sendet wie heute; in der Halle „Abgeben“.

Jeder Auftrag und jede Absicht trägt in Journal, Atlas und Brett ein Pin-Symbol. Ohne Pin wählt die Anzeige automatisch das einzige aktive Ziel bzw. den READY-Auftrag und kennzeichnet das als „automatisch“.

Der Pin ist eine lokale Anzeigeeinstellung je Chat. Er ändert keinen Zustand, keinen Prompt und keinen Replay-Fingerprint.

Im Atlas markiert der Pin den Zielort; im Dungeon zeigt die Fokuszeile den bekannten Rückweg.

**Im Prototyp:** User30-Lage in Alderwatch nach Annahme eines Dungeonauftrags: zwei aktive Aufträge, eine Absicht.

Ablauf: Der Spieler pinnt „Etage räumen“; der Rahmen zeigt Ziel und Basiszeit. Er reist über die Fokuszeile und kämpft. Der Auftrag wird READY, die Fokuszeile wechselt zu „Zurück zur Gilde · abgeben“.

Messen: Klicks und Fehlreisen im Vergleich zum heutigen Reiter.

Prüfen:
- der Pin übersteht Reload;
- er folgt einem Swipe ohne eigene Wahrheit;
- er verschwindet bei erledigtem Ziel;
- der Erzählerkontext bleibt unverändert.

**Alte Einschränkung:** - Ziele stehen nur im Reiter „Wege & Ziele“ (ein offenes Panel, höchstens 46 % Höhe).
- Die einzeilige Statusleiste hat kein Zielfeld.
- Die Spalte ist schmal.

**Architektur:** Quellen:
- travel_options.js (Gruppen underway, exits, out, here);
- activeIntents (src/v4/intents.js);
- questsModel und contractReady.

Den Pin getrennt halten von NPC-05 (#npc pin) und QUEST-12 (persönliche Vorhaben). Gespeichert wird er nur als Anzeigeeinstellung, nicht in Records.

<sub>Belege: - register.json UI-04: besitzstand, codebelege (content/commands.json intent.set), klassifikation, beobachtung - Code: src/ui/model/status.js; src/context.js:1341; src/v4/intents.js (Kopfkommentar); src/v4/arrival.js:49 (arrivalFloor) - Phase 1: A.4, B.1 Marke 6, B.2 Marke 2, C.1, D.1 - recherche/AVERETH_NUTZERTEST_SPIELERPROFIL.md §3 - GPT-Review §4 FP-02, §5</sub>

## UI-06 – Schematische Dungeonkarte

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); User21 UI-08; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-02, UX-40, UX-43, UX-45, UX-47

F8 seit .274; mit .277 deckende Kästen, Wege bis zum Rand und höchstens zwei Beschriftungszeilen.

Das Modell (src/ui/model/dungeon_map.js) liest dieselbe Quelle wie #map: bekannte Räume, bekannte Wege ohne verborgene, besuchte Abschnitte, Standort. Außerhalb eines Dungeons liefert es null („null outside one“), und der Reiter „Karte“ erscheint nur im Dungeon. Diese Enge ist durch Layout A bedingt: begrenzte Panelhöhe, Beschriftung auf zwei Zeilen, keine Ansicht von außen.

In einer Atlas-Oberfläche mit Zoomstufen wird die Dungeonkarte die innerste Stufe (Reich › Stadt/Umland › Dungeon › Ebene). Im Dungeonmodus dient sie als Minikarte oder als Hauptbühne. Mit mehr Fläche wird das einfacher. Die Karte gewinnt zugleich an Bedeutung, weil sie, vom Nutzer als „cool“ gelobt (U21), der Maßstab für den Atlas ist.

F8 bleibt bindend: schematisch, nur Bekanntes, keine erfundene Geometrie; ein Klick ist die Reiseoption derselben Quelle.

Neu zu klären bei der Ansicht von außen: Dungeonebenen erneuern sich (ENT-347, im Code bei leftIn in dungeon_map.js). Die Karte darf dann nur „Stand deines letzten Besuchs, Tag n“ zeigen.

Die Reste N13/C13 (H-A16) gehören zu UI-22 (.275/.276-Restpunkte R3 C2–C14, R4 N1–N22).

Phase-1-Zuordnung: F.1 hat keine Zeile. Implizit decken UX-47 (Räumungen aus living.js, display only) und der Atlas mit UX-40/43 den Eintrag ab.

**Neues Bedienkonzept:** Atlas-Zoomkette: Im Stadt- oder Umland-Zoom tragen bekannte Dungeons ein Torsymbol. Ein Klick öffnet die Dungeonansicht:
- Ebenen als Register, je Ebene eine Abschnittskette;
- Standort, Tor, bekannter Rückweg, Abstieg, bekanntes Siegel, bekannte Sperre;
- „unerkundet“ nur am eigenen Standort.

Ein Klick auf einen erreichbaren Knoten öffnet den Reiseplan derselben Option („Aufbrechen“ oder „✎ Als Entwurf“), nie eine eigene Bewegung.

Außerhalb des Dungeons ist die Ansicht nur lesbar und trägt „Stand deines letzten Besuchs“.

Im Dungeonmodus:
- Minikarte in der Bühnenecke, Vollansicht per Taste M;
- ein neu entdeckter Abschnitt erscheint mit kurzem Tintenstrich (UX-45);
- „zuletzt geräumt Tag n“ als Anmerkung (UX-47).

**Im Prototyp:** Gefilterter Export eines echten Spielstands mit einem Dungeon über zwei bekannte Ebenen (FP-01: nur Spielerwissen).

Ablauf:
1. Alaric steht auf Ebene 2. Der Spieler zoomt vom Reich bis zur Ebene und sieht den bekannten Rückweg.
2. Am Tor wählt er den kombinierten Rückweg zur Gilde (D10).
3. Nach der Rückkehr öffnet er die Dungeonkarte aus der Stadt: nur lesbar, mit Zeitstand.

Geheimhaltungsprobe: Verborgene Features, Fallen und Streckenlänge im Export verändern → die Darstellung bleibt gleich.

**Alte Einschränkung:** - Der Reiter „Karte“ erscheint nur innerhalb eines Dungeons (hub.js tabStates; dungeon_map.js „null outside one“).
- Panelhöhe höchstens 46 %.
- Beschriftung höchstens zwei Zeilen wegen der Spaltenbreite.

**Architektur:** dungeonMapModel und dungeon_map_svg.js wiederverwenden; die getestete Deckungsgleichheit mit mapText bleibt.

Eine Ansicht von außen braucht eine lesende Funktion über den zuletzt bekannten Stand, ohne verborgene Daten (Lesegrenze Masterplan §5.2).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (begruendung): Die Reste N13/C13 (H-A16) gehören zu UI-22 (.275/.276-Restpunkte R3 C2–C14, R4 N1–N22). — *Grund:* register.json: Der Alias INV:H-A16 gehört zu UI-22, nicht zu UI-27. Der UI-22-Titel umfasst „R3 C2–C14, R4 N1–N22“. UI-27 hat die Aliase INV:H-A... ohne H-A16, und sein rest ist leer.

<sub>Belege: - register.json UI-06: besitzstand („F8 .274; .277 …; Reste N13/C13 siehe H-A16“), siehe UI-I1, ENT-25 - Code: src/ui/model/dungeon_map.js (Kopfkommentar, „null outside one“, leftIn mit ENT-347); src/ui/view/hub.js tabStates - Masterplan §6.8, §3a F8 - Phase 1: A.1, A.3 (living.js:261), C.5 - GPT-Review §5 („UI-02/04/06 sind teilweise implizit behandelt“), §7 P3</sub>

## UI-07 – Aktionsbereich, Entwürfe, typisierte Züge, Systemaktionen

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); User21 UI-03/07, E3-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-07, UX-10, UX-20, UX-21, UX-22, UX-23, UX-24, UX-25, UX-104

Zwei Schichten sind zu trennen.

Die Form: Aktionsbereich mit Reitern E0–E10, ein offenes Panel, Reiter schließen beim Start erzählter Züge (ENT-71), Kampf ausgenommen (F3). Sie ist die Antwort auf eine schmale ST-Spalte. In einer umfassenden Oberfläche wird sie ersetzt:
- situative Aktionsleiste im Rahmen;
- kontextuelle Aktionen an Personen, Bodenobjekten und Wegen der Bühne;
- Verwaltung in Büchern;
- Kampfaktionen auf der Kampfbühne.

Der Kern: Er bleibt unverändert relevant und ist das Fundament jeder neuen Oberfläche (Masterplan §4/§5.3):
- drei Sendearten: sofort, Entwurf ✎, Bestätigung (D3);
- drei Wege: Systemaktion, typisierter Zug, Freitext;
- eine Sendestrecke über den Composer mit Revisionsbindung und erneuter Prüfung beim Senden;
- Freitext jederzeit vollwertig; Öffnen und Lesen bleiben folgenlos.

Offene Gestaltungsfrage (OE-4): P27 (natürlicher Satz in mes; Experiment .288, nicht übernommen) gegen UX-10 (Handlungsmarke über extra.display_text, Prompt unverändert).

Phase-1-Zuordnung (UX-10, UX-20, UX-22–UX-26): passt im Wesentlichen. UX-26 (Ziel-Vervollständigung) und UX-23 (Kontextmenü) betreffen eher UI-25 und UI-24; für UI-07 sind sie nur Zugangswege.

**Neues Bedienkonzept:** Handlungszone am unteren Rand des Rahmens, immer sichtbar:
1. eigene Eingabezeile, an ST gebrückt, mit Präfix-Chips „Frei/Sagen/Tun“;
2. Entwurfschip ✎ mit „Aktion senden“;
3. Modusleiste mit höchstens sechs situativen Aktionen plus „Mehr“. Der Modus folgt dem Enginezustand (Stadt, Reise, Handel, Dungeon, Rast, Gespräch); im Kampf übernimmt die Kampfbühne;
4. Schnellleiste 1–8 für Verbrauchsgüter und Skills, vom Spieler belegt, nie automatisch.

Auf der Bühne tragen bekannte Personen, Bodenobjekte und Wege ein kleines Aktionsmenü: Ansprechen ✎, Handeln, Geben…, Einladen, Aufnehmen als F2-Systemaktion.

Jede Aktion zeigt ihre Sendeart als Symbol (sofort · Engine, ✎ Entwurf, ⚙ System); gesperrte Aktionen zeigen ihren Grund.

Weitere Bedienung:
- Befehlspalette Strg+K über alle Aktionen;
- globale Tasten (C/I/J/M/P, 1–8, Esc) nur, wenn die Eingabe keinen Fokus hat;
- im Chat erscheint eine HUD-Handlung als kompakte Marke statt als Spielersatz.

**Im Prototyp:** User30-Alltag in Alderwatch: Marktplatz → Gildenhalle → Brett lesen → Auftrag annehmen → Aufbruch zum Dungeon. Einmal mit dem heutigen Hub, einmal mit Handlungszone und Bühnenaktionen, beide aus demselben Export. Zwischendurch Freitext „*i ask the clerk about the old mine*“ und ein F2-Ausrüsten.

Messen: Klicks und Zeit bis zur nächsten Aktion, Fehlbedienungen.

Prüfen:
- die Sendeart ist sichtbar;
- eine veraltete Auswahl wird mit „Die Welt hat sich seit der Auswahl geändert“ abgelehnt;
- null Aufrufe beim Öffnen;
- keine Tastenkonflikte mit ST.

**Alte Einschränkung:** - Ein offenes Hauptpanel, höchstens 46 % Höhe, sechs bis acht Hauptaktionen.
- ENT-71: Reiter schließen, damit der Text wieder sichtbar ist.
- F3: keine Kampfsteuerung im Aktionsbereich.
- Keine globalen Tastenkürzel, weil ST die Pfeiltasten (Swipe) und Escape (Stopp) belegt (hub.js:319–322, guard.js).
- Die HUD-Beschriftung wird zur Spielerrede im Chat.
- Unter 760 px nur Symbole.

**Architektur:** Jede neue Fläche liefert nur Aktionsbeschreibungen {label, sub, tags, disabled?, send, confirm?} an propose() (Masterplan §5.3); keine eigene Sendestrecke.

Das Overlay braucht eine Brücke für Textarea, Senden, Generate und Reservierung (action_composer.js). validateActionSelection und die Laufzeitprüfung bleiben maßgeblich.

ENT-330 (ID-Fallback ohne sicheren Kontext) gilt unverändert.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (begruendung / alte_einschraenkung): P27 ist in der Referenz .289 aktiv (Zweig experiment/287-architecture-simplification): src/action_text.js, src/action_composer.js:697/755, src/v4/runtime.js:1341. P27 ist nur nicht im regulären Produktstand und nicht unabhängig abgenommen (register UI-07 beobachtung). Für .289 heißt die alte Einschränkung daher: „Ohne eigene Worte wird ein generierter englischer Spielersatz zu mes; Beschriftung und Kosten stehen klein darunter.“ Die rohe Beschriftung als Rede war der Stand vor P27. — *Grund:* docs/BUILD_289_USER30_KORREKTURPATCH.md nennt .289 als Experimentstand auf Basis von .288. Der Kopfkommentar von action_text.js beschreibt den natürlichen Satz statt der Beschriftung. Phase 1 A.2 Nr. 6 belegt den Satz „I head for …“ aus User30. OE-4 vergleicht also den bestehenden P27-Stand mit UX-10, nicht einen verworfenen Ansatz.

<sub>Belege: - register.json UI-07: besitzstand („Aktionsbereich mit Reitern E0–E10; ST-Quick-Replies bewusst nicht verwendet“, .277), siehe ENT-71/306/308/310/330/340, beobachtung (P27 im Experimentstand .288, nicht im regulären Stand) - Masterplan §4, §5.3, §6.4, §3a F3 - 02_DESIGN_KANON.md §9 (.277-Absatz) - Code: src/ui/view/hub.js:14–23 und 314–322 - Phase 1: A.2 Nr. 6, C.3, F.1, E.3 OE-4 - GPT-Review §3 - recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md P27</sub>

## UI-08 – Rast, Warten und Reise als Systemweg

*Register:* teilweise · Entscheidung: beschlossen (Nutzer) · Rest: allgemeiner #wait, modellfreier Rückweg, Rast am Reisehalt; kein #wait-Befehl, keine modellfreie Schnellreise, Rast am Reisehalt ungeklärt  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-20, UX-41, UX-42, UX-120

Der UI-Anteil ist umgesetzt:
- #rest mit Dauer und „until dawn“, dazu „Bis zum Abend“;
- Rast-Reiter mit qualitativer Ortszeile (src/ui/model/rest.js, ohne Chancen);
- #go auf alle bekannten Ziele (D4) und kombinierter Rückweg (D10).

Der Rest besteht aus Engine- und Prozessfragen:
- ein allgemeiner #wait-Befehl. Heute gibt es nur die Planner-Aktivität wait mit watch/shelter (content/commands.json, cmd-1.10); die #help-Liste in src/commands.js kennt kein #wait;
- modellfreie Rückreise bzw. Schnellreise. Leitplanke: kein Teleport (ENT-16); Rast behält ihre PULSE- und Zeitregeln (F2);
- Rast am Reisehalt (ungeklärt).
Keine Oberfläche kann das lösen, ohne eine zweite Mechanik zu bauen.

Mit Atlas und Reiseplan (ein Klick zum Aufbrechen) und bei 58 s mittlerer Zugdauer wird der Wunsch nach schneller, ereignisarmer Reise und nach Warten aber sichtbarer. Daher die Nebenkategorie „gewinnt an Bedeutung“, mit Verweis auf TECH-15 (weitere sichere Fastpaths) und WELT-26 (freiwillige Zwischenzeit, zurückgestellt). P14/P30 aus dem Experimentstand .288 betreffen Rasterholung und Rastmeldungen, nicht den Rest.

Phase-1-Zuordnung:
- UX-41/UX-42 passen (FP-02: nur Basiszeit, keine garantierte Ankunft).
- UX-90 passt nicht. Es meint die Wartephase des Modells und gehört zu UI-02.
- Es fehlen UX-20 (Rast-Modus der Leiste) und UX-120 (Lagerfeuer-Rast).

**Neues Bedienkonzept:** Rastbühne: Zimmer oder Lagerfeuer als Bühne mit den Begleitern.
- Die qualitative Ortszeile aus rest.js, z. B. „Unter freiem Himmel: Eine Rast kann gestört werden.“
- Die bestehende #rest-Systemaktion bietet: 30 min, 1 h, 2 h, bis Tagesanbruch (06:00), bis zum Morgen (08:00) und eine eigene Dauer bis 1440 min. „Bis zum Abend“ gibt es heute nur beim Lernen und Üben. Für die Rast wäre es eine Erweiterung von #rest (Engine-Auftrag) oder Freitext über den Planner (UNTIL evening).
- Vorschau „bei voller Dauer: HP/MP/STA“ aus rules.recovery.
- Wache und Unterstand als Entwurf ✎ (Planner-Felder watch/shelter).
- Ergebnis als lesbare Rastmeldung, bei Unterbrechung mit Grund.

Reiseplan im Atlas: Ziel, Basiszeit, „Wegereignis möglich“ ohne Spoiler (D10), „Aufbrechen“ oder „✎ Als Entwurf“.

Kommt später ein #wait oder eine Rast am Reisehalt, erscheint in derselben Fläche nur eine weitere Option. Die UI bucht keine Zeit selbst.

**Im Prototyp:** Nach einem Dungeonkampf mit 30 % HP im Umland: Die Rastbühne zeigt die Ortszeile, der Spieler wählt 2 h. Eine Fixture mit PULSE-Unterbrechung nach 60 min zeigt „Rast 60 Minuten · jetzt Tag 3, 14:20 · erholt … · unterbrochen durch …“. Danach Atlas → Rückweg zur Stadt.

Gegenprobe zur Bedarfsklärung: In der Taverne will der Spieler „bis zum Abend warten“, ohne zu rasten. Das geht heute nur per Freitext. Beobachten, ob er eine Warteaktion vermisst; das wäre der Beleg für einen späteren Engine-Auftrag.

**Alte Einschränkung:** Kaum eine alte UI-Einschränkung: Rast und Reise sind je ein Reiter-Panel. Die eigentlichen Grenzen sind Mechanik und bleiben bei jeder Oberfläche bestehen: #wait fehlt, es gibt keine modellfreie Reise, die Rast am Reisehalt ist ungeklärt.

**Architektur:** Grundlagen: rest.js/pauseSafety, native_actions.js (Rast als Systemaktion mit PULSE-Fenster), travel_options.js und arrivalFloor (nur Mindestzeit 15/60 min, FP-02).

Die UI bucht keine Zeit. Neue Wartearten kommen nur nach einer Engine-Entscheidung.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (neues_bedienkonzept): Die bestehende #rest-Systemaktion bietet: 30 min, 1 h, 2 h, bis Tagesanbruch (06:00), bis zum Morgen (08:00) und eine eigene Dauer bis 1440 min. „Bis zum Abend“ gibt es heute nur beim Lernen und Üben. Für die Rast wäre es eine Erweiterung von #rest (Engine-Auftrag) oder Freitext über den Planner (UNTIL evening). — *Grund:* src/v4/native_actions.js:139–145 erkennt nur „until dawn|morning“. Die Rast-Optionen stehen in src/action_composer.js:96. „Bis zum Abend“ steht in src/ui/model/growth.js:25–36 (LEARN_DURATIONS, .276 B8). Planner-UNTIL steht in src/v4/commands.js:83. Die Formulierung „#rest … „Bis zum Abend““ im Registerbesitzstand ist für die Rast missverständlich.
- *ergaenzung* (architektur_hinweis): Die Vorschau braucht eine lesende Vorschaufunktion der Engine mit derselben Formel wie recoveryEvents. Weder darf die UI die Formel nachbauen, noch darf sie recoveryEvents importieren, denn diese Funktion erzeugt Ereignisse. Die Vorschau bleibt bedingt: „bei voller Dauer; PULSE kann unterbrechen“. — *Grund:* src/v4/commands.js:465–481 (recoveryEvents: deriveCharacter, Abrundung, Kappung am Maximum, fullMana). Masterplan §5.2, Lesegrenze: Module unter src/ui/ importieren keine Ereigniserzeugung. Ein eigener Nachbau wäre eine zweite Rechnung.

<sub>Belege: - register.json UI-08: besitzstand, rest, leitplanke („kein Teleport (ENT-16); … Rast behält PULSE- und Zeitregeln“), forschung A/B, beobachtung (P14/P30 im Experiment .288) - entscheidungen ENT-16; Register WELT-26, TECH-15 - Code: src/commands.js HELP (kein #wait); content/commands.json (activity wait, watch/shelter); src/ui/model/rest.js; src/v4/arrival.js:49 - 02_DESIGN_KANON.md §9 F2 - Phase 1: C.5, C.10, C.13, F.1 - GPT-Review §4 FP-02 - recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md P14/P30</sub>

## UI-09 – Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ statt Repairrunden; nachträgliches Ortswahlfeld

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Analyse .200); weitgehend durch Kanon §1 (.265) und Claim + State (.252) entschärft) · Rest: Auswahlkarte nur bei echtem Konflikt; seit .200 nicht weiterverfolgt, Reparaturlast durch Claim+State .252 gesenkt  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-27

Die ursprüngliche Form ist weitgehend überholt: eine Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ als Ersatz für Reparaturrunden und ein nachträgliches Ortswahlfeld. Die Reparaturlast ist gesunken durch
- Kanon §1 (.265: „Ein gelegentlicher Swipe ist für den Nutzer besser als wiederkehrende Bestätigungen…“),
- Claim + State (.252),
- die offene Bewegungsautorität (.286, ENT-402–405).
Die Bedingung lautet „nur bei wieder belegter Reparaturlast“.

Der verbleibende Bedarf teilt sich in zwei Teile:
- (a) Die Engine fragt selbst nach. Beispiele: ein Betrag in Silber oder Kupfer („the engine asks him“, cmd-1.12-exp-arch1, experimentell, ENT-417); eine Zustimmung zu mehreren Angebotspositionen ohne Auswahl („which the engine clarifies“, cmd-1.10); „Weltübernahme unvollständig · erneut übernehmen“ (action_status.js). Dafür braucht es eine einheitliche Klärungskarte mit echten Wahlknöpfen (Nähe zu UI-25).
- (b) Eine falsche letzte Weltfolge soll korrigiert werden. Das ist UI-21 („letzte Antwort ersetzen“) bzw. NPC-08.

Eine echte „So übernehmen“-Bestätigung bräuchte zudem einen Enginepfad: die Bestätigung als Spielerentscheidung im Eventpfad, mit Revalidierung (Analyse .200 §5, Präzisierung). Das ist keine reine Oberfläche.

Phase-1-Zuordnung: UX-27 ist formal passend, liefert aber nur die Gestaltung, ohne Bedingung und ohne Enginepfad.

**Neues Bedienkonzept:** Einheitliche Klärungskarte in der Bühne, nur wenn die Engine tatsächlich nachfragt:
- eine Frage im Klartext;
- die echten Optionen als Knöpfe aus Engine-Daten: Angebotspositionen mit Menge und Summe in Gold, mögliche Ziele, Betrag in Gold statt Silber oder Kupfer;
- daneben „✎ anders sagen“ als Freitext und „Verwerfen“ (lokal, folgenlos).

Ein Knopf erzeugt die bestehende typisierte Auswahl oder den Entwurf. Ohne Senden wird nichts gebucht; beim Senden wird neu geprüft. Im Normalfall erscheint keine Karte.

Falsche Weltfolgen der letzten Antwort korrigiert der Spieler über die Revisionsknöpfe (UI-21), nicht über eine zweite Bestätigung. Das nachträgliche Ortswahlfeld entfällt.

**Im Prototyp:** Handelsszene aus dem gefilterten User30-Export: Ein Händler bietet drei Positionen an, der Spieler tippt „i take it“. Die Engine fragt nach. Die Klärungskarte zeigt die drei Positionen mit Summe und „alle“; die Auswahl sendet über den bestehenden Handelsweg.

Gegenproben:
- Eine normale Szene ohne Konflikt zeigt keine Karte.
- „i pay 5 silver“ zeigt die Karte „Betrag in Gold?“ statt einer stillen Umrechnung.

**Alte Einschränkung:** - Engine-Rückfragen erscheinen heute als Systemzeile oder als Erzählung in der Antwort und müssen per Freitext beantwortet werden.
- Außerhalb der Reiter gibt es keinen Platz für Wahlknöpfe.

**Architektur:** Nur vorhandene Rückfragen der Engine anzeigen; die UI erkennt keine Konflikte selbst. Die Knöpfe nutzen vorhandene Auswahltypen der action_input-Tabelle oder Entwürfe.

Eine echte Vorschlagsbestätigung mit lokaler Buchung wäre ein Engine-Auftrag nach Analyse .200 §5.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (architektur_hinweis / neues_bedienkonzept): Die Rückfragen der Engine-Handler liefern heute nur Text ({status:'clarify', reason, line}); die Kandidaten-IDs werden nicht herausgegeben. Die Planner-Rückfrage hat zwar options, wird aber als Textpanel ausgegeben. Knöpfe brauchen deshalb eine kleine Engine- bzw. Host-Erweiterung, die strukturierte Kandidaten mitgibt. Die UI darf nicht selbst ableiten, welches Angebot oder welcher Ort gemeint war. Beim Gold-Fall gibt es nur ein freies Feld „Betrag in Gold“, keinen vorbelegten oder umgerechneten Wert. — *Grund:* src/v4/commands.js:229 (whichOffer), :880 (which way), :1277 (which journey), :1468 (which place): nur reason/line. src/v4/planner.js:895–899 und 1176–1181: clarifyPanel aus Text. ENT-417 schließt Umrechnung aus: „keine Stückelung, Umrechnung“, „keine stillen Buchungen aus anderen Münzeinheiten“. Ohne strukturierte Daten entstünde eine zweite Deutungslogik in der UI.
- [im Text korrigiert] *fragwuerdig* (gpt_status / kategorie): Konsistent machen. Variante 1: Die Klärungskarte gilt als Nachfolger von UI-09, dann ist gpt_status neue_studie. Variante 2: Der Eintrag bleibt bewusst_nicht_verfolgen, dann lautet die Kategorie form_ueberholt/ausserhalb_ui und die Klärungskarte steht nur als eigene neue Idee. Für jede „So übernehmen“-Form bleibt die Bedingung „nur bei wieder belegter Reparaturlast“ bindend. — *Grund:* register.json UI-09: bedingung „nur bei wieder belegter Reparaturlast“. Phase 1 F.1 ordnet UX-27 UI-09 zu. GPT §5: „Keine künstliche Wiederbelebung erledigter oder abgelehnter Ideen“. „Ersetzen durch neues Konzept“ und „bewusst nicht verfolgen“ widersprechen sich.

<sub>Belege: - register.json UI-09: entscheidung (vorgeschlagen, Reviewer Analyse .200; hinweis), rest, bedingung („nur bei wieder belegter Reparaturlast“), siehe PLAN-06, aliase HIS:IK-A01 - recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md §5, §7 - 02_DESIGN_KANON.md §1 (.265; .286 ENT-402–405) - content/commands.json (cmd-1.10 offer.accept, cmd-1.12-exp-arch1) - src/action_status.js - Register NPC-08 - Phase 1: C.3 (UX-27), F.1 - GPT-Review §5 („Keine künstliche Wiederbelebung erledigter oder abgelehnter Ideen“)</sub>

## UI-18 – E11 grafische Charaktererstellung

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; F10: optional, nicht beauftragt) · Rest: Auswahlkarten senden die gewöhnliche Erstellungsnachricht  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig

Der Masterplan (E11) beschreibt optionale Auswahlkarten für Klasse und zwei Starterfähigkeiten. Sie senden die gewöhnliche Erstellungsnachricht, ohne Engineeingriff. Weil die Erstellung nur einmal je Kampagne vorkommt, ist sie niedrig priorisiert (Aktionskatalog §3.9).

Heute ist die Erstellung Freitext mit Systempanel. Auswahltypen sind in der Erstellung gesperrt, und alle Hub-Reiter tragen „Charaktererstellung läuft.“ (hub.js tabStates).

In einer umfassenden Spieloberfläche ist die Erstellung aber der erste Bildschirm und der Anfang der Laufbahn, die Rahmen, Charakterbuch und Zeremonien später fortsetzen (GPT-Review §3: „Charaktererstellung als fehlenden Anfang derselben Laufbahn hinzufügen“; §6 „RPG-Laufbahn von Anfang an“; P5). Im Vollbild ist ein eigener Erstellungsbildschirm natürlich.

Alle Daten liegen als lesende Funktionen vor:
- startClasses (Ruleset 2: warrior, mage, rogue);
- starterPool (starter_aoe_pools, je Klasse sechs Skills), choose_skills 2;
- kitOf und deriveCharacter.

Grenzen aus der Engine:
- Der Name ist fest (pc.name „Alaric“, full_name „Alaric Red“).
- Die Startstadt wählt das {{pick}}-Makro der First Message.
- Aussehen und Herkunft gibt es nicht; ein Porträt wäre rein kosmetisch.

Bedingung „optional, unbeauftragt“ und F10 bleiben; eine Umsetzung braucht eine Nutzerentscheidung. Phase 1 hat keine Zuordnung (GPT §5).

**Neues Bedienkonzept:** Erstellungsbildschirm im Vollbild, in den zwei Engine-Schritten.

Schritt 1/2: drei große Klassenkarten mit Silhouette, Rolle, Grundangriff, Startausrüstung (kitOf) und abgeleiteten Startwerten HP/MP/STA (deriveCharacter). Die Auswahl wird hervorgehoben; „Weiter“ sendet die gewöhnliche Nachricht mit dem Klassennamen.

Schritt 2/2: die sechs Skillkarten des Starterpools mit Band bzw. Reichweite, Kosten und Art. Genau zwei sind wählbar; der Knopf „Abenteuer beginnen“ wird erst bei genau zwei aktiv und sendet die zwei Skillnamen. Rechts eine Papierpuppe mit der Startausrüstung.

Optional kosmetisch: Porträtwahl aus einem lokalen Bildsatz je Klasse. Sie dient nur der Anzeige im Rahmen und geht nicht in den Prompt.

Danach fließender Übergang in die Startszene mit dem Bühnenbild der per Makro gewählten Stadt. Freitext bleibt als Alternative („Klasse tippen“).

**Im Prototyp:** Neue Kampagne im isolierten ST mit Mock-Anbieter: Der Spieler wählt Mage, dann Arcane Bolt und Arcane Ward.

Abnahme wie bei E11:
- Gleichheitsprobe: dieselben Ereignisse creation.class_selected und creation.completed wie bei getippter Eingabe;
- echte Makroauflösung der First Message;
- keine Wahl außerhalb des Starterpools möglich;
- ein Reload zwischen Schritt 1 und 2 setzt korrekt fort.

Bewerten: Wirkt der Start wie ein RPG-Anfang? Ist die Wahl ohne #help verständlich?

**Alte Einschränkung:** - Die Erstellung läuft als Systempanel im schmalen Chat.
- Auswahltypen sind in der Erstellung gesperrt (Aktionskatalog §3.9), ebenso alle Reiter.
- In der Spalte wären die Karten klein.

**Architektur:** Nur lesende Funktionen aus src/content.js (startClasses, starterPool, kitOf) und src/derived.js.

Gesendet wird eine gewöhnliche Nachricht (Typ A). Es braucht keine Engineänderung und keinen neuen Auswahltyp. Ein PC-Porträt bleibt eine Anzeigeeinstellung.

<sub>Belege: - register.json UI-18: entscheidung (zurückgestellt; F10), rest, bedingung („optional, unbeauftragt“), belege (UI-Masterplan E11) - Masterplan §8.2 E11, §3a F10 - recherche/AVERETH_UI3_AKTIONSKATALOG.md §3.9 - Code: src/creation.js; src/content.js:132–140; content/campaign_start.json (pc, creation, rulesets.2); src/ui/view/hub.js tabStates - GPT-Review §3, §5, §6, §7 P5</sub>

## UI-19 – Hintergrundbilder je Ort

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (E5 und Fachplan IMM, 02.12.2026); IMM1–IMM12 nach bestätigtem Inhalt; O1-B/O2-B, GPT-IMM-01/02/05; Gasthaus über belegten Wirt ENT-399; umgesetzt in Build .283 (technische Abnahme 9fce9429; Restkorrektur nach GPT-Diffreview e2f1db16, GPT-Restpatchreview mit R7-Korrektur 9c25d4ea, Installationsreferenz 6699fb75; begrenzter GPT-Abschlussreview §7 …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-06, UX-46, UX-52, UX-81, UX-83, UX-124

Umgesetzt mit E5 und IMM .283:
- automatische Projektion des bestätigten Orts und der Tageszeit;
- Motivkatalog (src/ui/model/media_catalog.js) und Situationsmodell (atmosphere.js);
- Auswahlkette und Rotation (background.js, ENT-385/389/390);
- manuelle Zuordnung und ST-Sperre.

In Layout A liegt das Bild als Ebene über ST-#bg1 hinter einer Spalte mit 94–96 % deckenden Flächen (--av-panel). Sichtbar ist es vor allem an den leeren Rändern; daher kommt auch UI-28.

In einer Bühnen-Oberfläche wird das Ortsbild die Hauptbühne selbst: Träger für Figuren, Tageszeit- und Regentönung, Hotspots und Momente. Damit gewinnt der Eintrag an Bedeutung. Weil Katalog, Situationsmodell und Auswahlkette reine Funktionen sind, ist die Übertragung einfach.

Unverändert gelten:
- die Leitplanke („Kein neues mechanisches Orts-, Wetter- oder Weltmodell… Bildwahl bleibt kosmetisch; feste Städte und Dungeons bleiben stabil“);
- die Bedingung („Installation und Spielfreigabe nur nach ausdrücklicher Nutzerfreigabe“);
- die offenen manuellen Prüfungen A1–A12.

Phase-1-Zuordnung (UX-46, UX-81, UX-83): passt. Das Wetter-Overlay aus UX-81 darf nur auf dem vorhandenen strukturierten Wetterfakt beruhen (O4-B, atmosphere.js:180–188), nie auf Prosa oder Zufall. Ergänzend gehören UX-124 (Erkundungsbühne) und UX-06 (Medienmeldungen raus aus dem Status) dazu.

**Neues Bedienkonzept:** Bühnenbild: Das Ortsbild füllt die Hauptfläche.
- Die Tageszeit ist eine Variante derselben Motivfamilie; Abend und Nacht als Tönungsfilter.
- Regen nur bei aktuellem Wetterfakt.
- Leichte Parallaxe optional; Reduced-Motion schaltet sie ab.
- Oben links eine Ortsplakette mit Ortspfad, Tag und Uhrzeit.

Vor dem Bild stehen die Anwesenden als Figuren oder Porträtkarten (aus scene.present mit sceneHandle; Unbenannte als Rolle mit Buchstabe). Bodenobjekte und bekannte Wege erscheinen als Marken in einer Leiste am unteren Bildrand. Keine Pixelposition im Bild behauptet räumliche Wahrheit.

Die Erzählung steht auf dunklem Glas (UI-28) im unteren Bilddrittel oder als Seitenfläche. Ihre Lesbarkeit hat Vorrang; bei hellen Bildern dunkelt die Fläche automatisch ab.

„Bild für diesen Ort“ und die Automatik bleiben in den Einstellungen. Medienfehler erscheinen nur dort, nie in der Bühne. Fehlt eine Datei, greift ein neutraler Rückfall (Farbverlauf in Tokenfarben).

**Im Prototyp:** Ortsfolge aus User30 mit dem lokalen Medienkatalog: Landstraße vor Alderwatch (Tag) → Marktplatz → Gildenhalle (Innenraum) → Dungeontor (Abend) → Dungeonabschnitt. Dazu eine Taverne mit belegtem Wirt (ENT-399) und ein Ort mit aktuellem Regenfakt.

Prüfen:
- Bildwechsel nur bei bestätigter Ankunft, kein Wechsel je Nachricht oder Entwurf;
- Reload und Swipe sind reproduzierbar;
- die Erzählung bleibt über hellen Bildern lesbar;
- eine fehlende Datei erzeugt keinen sichtbaren Fehler;
- die manuelle Zuordnung hat Vorrang.

**Alte Einschränkung:** - Bildebene über ST-#bg1 hinter der Spalte.
- Bilder nur aus dem ST-Hintergrundordner (/api/backgrounds/all).
- ST-Chat-Sperre (custom_background) und ST-Handwahl haben Vorrang.
- Flächen 94–96 % deckend (style.css:249).
- Medienhinweise erschienen mitten im Status (Phase 1 A.2 Nr. 9).

**Architektur:** chooseBackground, atmosphere.js (Ortsart, Tageszeit, combatSituation, Wetterfakt) und media_catalog.js lassen sich direkt wiederverwenden. atmosphere.js eignet sich auch als Grundlage des Bühnenmodus.

Im Overlay oder Client trägt ein eigener Bildträger das Bild statt #bg1. Die Medien bleiben lokal außerhalb von Git (ENT-393); der manuelle Vorrang nach D6 bleibt.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (neues_bedienkonzept): Figuren aus scene.present ohne die Einträge in scene.concealed (und ohne volle Deckung). Das entspricht atmosphere.js:148 und scene_handles.js:184. Unentdeckte Hinterhaltsgruppen erscheinen nicht auf der Bühne. — *Grund:* src/v4/world.js:640–648 setzt eine ungesehene Hinterhaltsgruppe auf scene.concealed, obwohl sie anwesend ist. src/ui/model/people.js:24 filtert heute nur nach present. Eine Bühne auf dieser Basis würde verborgene Gegner zeigen (FP-01, Spielerwissen).

<sub>Belege: - register.json UI-19: besitzstand (.283 IMM), bedingung, leitplanke, beobachtung (A1–A12 offen; User23 berichtet funktionierende Bilder), siehe ENT-385/386/387/389/390/393/399, UI-I7 - Code: src/ui/view/background_layer.js (Kopfkommentar, /api/backgrounds/all); src/ui/model/atmosphere.js:143–188; style.css:249 - Masterplan §6.7, §6.3 (Farben) - Phase 1: A.2 Nr. 1 und 9, C.5, C.9, C.13, F.1 - GPT-Review §6 (Interaktive Szenenillustration, Atmosphärische Varianten)</sub>

## UI-21 – Welt-Swipe-Semantik: „letzte Antwort ersetzen“ vs. „anders erzählen“, sichtbarer Rücksprung

*Register:* nicht umgesetzt · Entscheidung: zur Entscheidung (Nutzer; Analyse .200 §7/§9) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-93

Offene Nutzerentscheidung aus Analyse .200 §7/§9. Zur Wahl stehen:
- „Anders erzählen“: gleiche verbindliche Ereignisse, neue Prosa, keine erneute Buchung;
- „Letzte Antwort ersetzen“: eine andere NPC- oder Weltfortsetzung aus demselben Ausgangszustand, solange keine spätere Buchung darauf aufbaut; die Spielermechanik bleibt fest;
- dazu ein sichtbar getrennter Rücksprung für echte Eingabekorrektur.

Heute bedient der Spieler Revisionen über die ST-Swipe-Pfeile und Edit. Die Semantik ist unsichtbar: Records liegen je Swipe vor (revisions.js, world_jobs.js), die Spielerauflösung wird wiederverwendet.

Das Spielerprofil zeigt nur einen Swipe unter 46 Reaktionen auf Ablehnungen und Fehler. Kanon §1 nennt den gelegentlichen Swipe dagegen als bevorzugtes Korrekturmittel. Das deutet auf geringe Sichtbarkeit oder geringes Vertrauen.

Über einer Vollbildfläche verschwinden die ST-Pfeile hinter der eigenen Oberfläche. Die Spieloberfläche muss die Revision dann selbst anbieten und dabei die Semantik zeigen. Deshalb gewinnt der Eintrag deutlich an Bedeutung.

Die Entscheidung selbst (Maß der Swipe-Freiheit) und „anders erzählen mit gebundenen Weltfolgen“ sind Engine- und Nutzerfragen; die Oberfläche kann sie nicht ersetzen.

GPT §5: Der Eintrag ist mehr als ein Abbruchknopf; die Phase-1-Zuordnung UX-93 deckt nur den Stopp ab.

**Neues Bedienkonzept:** Revisionsleiste an der jüngsten Antwort, nur dort aktiv:
- „↻ Anders erzählen“ mit Hinweis „Würfe, Kosten und Ausgang bleiben“.
- „⇄ Letzte Antwort ersetzen“ mit Hinweis „neue Fortsetzung der Welt; deine Handlung bleibt“. Der Knopf wird mit Grund gesperrt, sobald eine spätere Buchung (neuer Zug, #pay, Korrektur) darauf aufbaut. Ein bloßer Entwurf sperrt ihn nicht.
- Variantenzähler „2/3“ mit Vergleich der gebuchten Weltfolgen je Variante (Ort, Geld, Personen, Wissen aus den Records), damit der Spieler bewusst wählt.
- „✎ Eingabe korrigieren“ als getrennter, deutlich gekennzeichneter Rücksprung (neuer Zug, neue Würfe), nur falls beschlossen.
- „Stopp“ während der Erzählung mit Hinweis auf die Folge.

Ältere Antworten sind nur lesbar. Welche Knöpfe erscheinen, hängt von der Nutzerentscheidung ab; auch eine Variante „nur anders erzählen“ ist darstellbar.

**Im Prototyp:** Gildenhalle (User30): Antwort A führt Alaric mit einem Schreiber in einen Nebenraum (Weltrecord: neuer Ort, ein bekannter Name).

Ablauf:
1. Der Spieler wählt „Letzte Antwort ersetzen“ → Variante B ohne Nebenraum. Der Vergleich zeigt „Ort: Nebenraum ↔ Halle“.
2. Auf einem Kampfzug wählt er „Anders erzählen“: Schaden und Würfe bleiben, nur die Prosa ändert sich.

Gegenprobe: Nach einem #pay ist „Ersetzen“ mit Grund gesperrt; ein vorgetippter Entwurf sperrt nicht.

Messen: Versteht der Spieler ohne Erklärung, was jeder Knopf tut?

**Alte Einschränkung:** - Revision nur über ST-Swipe-Pfeile und Pfeiltasten an der letzten Nachricht (ST belegt die Pfeiltasten, hub.js:319) und über ST-Edit.
- Keine eigene Revisionsbedienung; die Semantik ist nicht sichtbar.

**Architektur:** Revisionen und Records je Swipe existieren (src/v4/revisions.js, world_jobs.js mit swipeId, extra je Swipe in swipe_info laut Phase 1 F.3). Das Overlay muss Swipe und Regenerate über die Brücke auslösen.

Doppelbuchungen sind auszuschließen; späte Antworten scheitern am alten Revisionsbezug (Analyse .200 §7).

Bezüge: TECH-20 (Revisionsdienst) und NPC-08 (Gedächtniskorrektur).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung / neues_bedienkonzept): PLAN-06 ergänzen: Es ist beschlossen (Nutzer, Kanon §1 ab .265), status teilweise, und sein rest nennt ausdrücklich „„Anders erzählen“ als eigene Bedienung“ (siehe UI-09, UI-21). „↻ Anders erzählen“ ist damit eine beschlossene Zielrichtung. Zur Entscheidung stehen nur „Letzte Antwort ersetzen“ (wie viel Freiheit bei der Swipe-Auswahl) und der sichtbare Rücksprung. — *Grund:* register.json PLAN-06: entscheidung beschlossen, rest „… „Anders erzählen“ als eigene Bedienung“, siehe [UI-09, UI-21]. Analyse .200 §9, letzte Zeile: Nur „das gewünschte Maß an Swipe-Auswahlfreiheit“ bleibt eigene Entscheidung.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-93"] (UX-123 gehört zur Sitzungsrückkehr bzw. zu UI-I2) — *Grund:* Phase 1 C.13: UX-123 „Was bisher geschah“ ist ein Rückblick beim Laden einer Sitzung und betrifft weder Revision noch Swipe-Semantik. F.1 ordnet UX-123 UI-I2 zu. Die Analyse verwendet UX-123 selbst für die neue Idee „Sitzungsrückkehr“.
- *ergaenzung* (neues_bedienkonzept): Der Vergleich je Swipe läuft nur über das spielerseitige Änderungsmodell (turn_changes.js bzw. dieselbe Projektion je Revision), nie über rohe Weltrecords. Haltung, Glauben und NPC-Fakten erscheinen nicht. — *Grund:* Welt- und Extraktionsrecords enthalten unter anderem attitude, believe und facts (src/context.js:1605, STORY_KEYS). F9 und Kanon verbieten Haltungswerte, FP-01 verlangt spielerbezogene Ansichtsmodelle.

<sub>Belege: - register.json UI-21: entscheidung (zur Entscheidung, Nutzer, Analyse .200 §7/§9), aliase HIS:IK-A02 - recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md §7 (zwei Korrekturrechte, Tabelle „Zeitpunkt der Buchung“), §9 (letzte Zeile: Swipe-Auswahlfreiheit offen) - 02_DESIGN_KANON.md §1 (gelegentlicher Swipe) - recherche/AVERETH_NUTZERTEST_SPIELERPROFIL.md §3 (Swipe 1 von 46) - Code: src/v4/revisions.js; src/v4/world_jobs.js; src/ui/view/hub.js:319 - Phase 1: C.10 (UX-93), F.1 - GPT-Review §5, §6 (Sitzungsrückkehr und Revision), §7 P6 - recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md §5.4</sub>

## Gruppenfazit des Bewertungsagenten

Von UI-01 bis UI-21 gibt es im Register elf Einträge. UI-05 ging in UI-I2 auf, UI-20 in ENT-17; UI-10 bis UI-17 sind nicht vergeben.

Eine neue Oberfläche macht keinen Eintrag überflüssig, aber fast alle ändern ihre Form:
- Ersetzt durch neue Bedienkonzepte: UI-01 (Rahmen, Kampfbühne, Charakterbuch), UI-03 (Ergebniszeile, Momente, Glocke), UI-07 (Handlungszone, Bühnenaktionen) und UI-09 (Klärungskarte plus Revision).
- An Bedeutung gewinnen: UI-02 (Zugrhythmus mit Vortippen), UI-18 (Beginn der Laufbahn), UI-19 (Ortsbild als Bühne) und UI-21 (eigene Revisionsbedienung).
- Einfacher mit festen Flächen und Atlas: UI-04 und UI-06.
- Außerhalb der UI: der Rest von UI-08 (#wait, modellfreie Reise, Rast am Reisehalt) ist Engine-Sache.

Unverändert gilt das Fundament: das Sende- und Wahrheitsmodell aus UI-07 und dem Masterplan (drei Sendearten, eine Sendestrecke, Revalidierung, Lesen folgenlos) sowie das gelobte Designsystem aus UI-01.

Neu gegenüber Phase 1 und GPT-Review:
1. ENT-40 (Verteilfläche nur nach Nutzerentscheidung) kollidiert mit UX-62 aus Stufe 1 der Phase-1-Empfehlung.
2. ENT-310 (passive Kampflinie ohne Zielknöpfe) muss neben F3 neu gefasst werden, wenn die Bühne die Zielwahl übernimmt.
3. Die Beobachtung zu UI-01 vermerkt „Kein neues UI-Großpaket“. Eine umfassende Oberfläche braucht daher einen eigenen Nutzerauftrag.
4. F.1 ordnet UX-90 fälschlich UI-08 zu; richtig ist UI-02.
5. Für die Todeskarte aus UI-03 gibt es keine UX-Idee. Ein Swipe-Hinweis darf keine Rettung andeuten, weil der Kampftod vor der Narration gebucht wird.
6. Ein UI-Pin für Ziele darf kein verdecktes intent.set sein, weil GOALS im Erzählerkontext stehen.
7. Die Klärungsfälle aus UI-09 gibt es bereits als Engine-Rückfragen und sollten als ein einheitliches Muster erscheinen.

GPT-§5-Abgleich: bereits enthalten sind UI-01, -02, -03, -04, -06, -07 und -19; UI-02, -04 und -06 nur implizit, die F.1-Zuordnung ist zu ergänzen. Neue Studien sind UI-18 und UI-21. UI-09 wird als eigenständige Karte bewusst nicht verfolgt. UI-08 liegt außerhalb der UI.

Für Prototypen eignen sich am meisten: die Kampfbühne mit einziger Zielwahl (UI-01), der Zugrhythmus mit Vortippen (UI-02), die Momente einschließlich Tod (UI-03), der Erstellungsbildschirm (UI-18), das Bühnenbild mit Marken (UI-19) und die Revisionsleiste (UI-21). Alle Varianten speisen sich aus demselben gefilterten Export (FP-01, FP-05).

