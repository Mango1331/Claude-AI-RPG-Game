# Registerneubewertung – Details: UI-22 bis UI-30, UI-I1 bis UI-I8

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## UI-22 – .275/.276-Restpunkte (R3 C2–C14, R4 N1–N22, GPT-01–05, T6, Bildschirmleser/Zoom)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; nach Spieltest User21) · Rest: R3/R4-Befunde, Zwischenfortschritt in Zugkarte, Mengenwahl bei Stapeln, Touch/Screenreader/Zoom  
*Kategorie:* **in heutiger Form nicht mehr nötig** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-101, UX-07, UX-13, UX-47, UX-70, UX-74

Der Eintrag ist ein Sammelbehälter. Er enthält drei Arten von Punkten, die sich bei einer neuen Oberfläche verschieden verhalten.

(1) Mängel genau der heutigen Form, also des Aktionsbereichs in der ST-Spalte:
- C11: zwei Tab-Zeilen bei 1180 px; der Bereich nimmt geschlossen 21–34 % der Höhe ein.
- C12: Knöpfe 19–22 px, Sekundärtext 8,5–11,2 px; Systemaktionen erscheinen als 31-px-Überschrift mit Rohbefehl im Chat.
- C13: Dungeonkarte 702 px breit in 553 px Fläche.
- N14: Kontrast 2,34:1; Aufklapper schließen sich beim Neuzeichnen.
- Fable U2–U6 (Registerfeld beobachtung): Zugkarten-Vergleich gegen innerHTML, doppelter Skilltext, Weltpanel doppelt zur Statusleiste, sich überschneidende Einstellungen hud/legacyHud, Folgen beim Rollen.
Diese Punkte entfallen in einem Rahmen als Einzelkorrekturen und werden zu Gestaltungsanforderungen.

(2) Engine und Host. Diese Punkte bleiben unabhängig von jeder Oberfläche bestehen: C5 (Systemaktionen zählen als Zug), C6 (D9-Randfälle), C8, C14 (Sperre nach ST-Slash-Befehlen), N1–N4, N16, N20, N21, N22.

(3) Komfort, der in einer neuen UI einen natürlichen Ort bekommt:
- GPT-03: Zwischenfortschritt der Aufträge
- GPT-04: Mengenwahl
- GPT-05/N13: Dungeonkarte mit liegen gelassenen Dingen und Ebenenfortschritt
- C9: Abgabe mit Nettobetrag
- N7: bekannte Sperren mit Grund

Zugänglichkeit: Zoom, Schriftgröße und Tastatur bleiben relevant. Bei einer Vollbildfläche mit festem Layout gewinnen sie an Gewicht. Touch ist laut GPT-Review §1 und F11 kein Ziel.

Phase-1-Zuordnung: F.1 nennt nur UX-101. Das deckt allein den Teil Bildschirmleser/Zoom ab und ist zu schmal. GPT §5 verlangt ausdrücklich, die alten Restpunkte gezielt mit dem heutigen Stand abzugleichen. Status und Bündelung nach ENT-318 bleiben gültig.

**Neues Bedienkonzept:** Die Restpunkte werden zum Abnahmekatalog des neuen Rahmens, statt eine Wartungsliste des alten HUD zu bleiben.

(a) Darstellungsvertrag:
- Mindestgrößen: Knöpfe ≥ 28 px, Text ≥ 13 px.
- Kontrast ≥ 4,5:1, auch auf Bühnenbildern.
- Neuzeichnen nach Schlüssel, sodass geöffnete Details offen bleiben.
- Keine Rohbefehle in der Erzählung; Systemaktionen erscheinen als ruhige Protokollzeile.
- Ein Einstellungsbuch „Darstellung“ mit UI-Skalierung (90–150 %), Schriftgröße, „Bewegung reduzieren“ und „hoher Kontrast“.

(b) Interaktionsvertrag, übernommen aus .275/.276:
- Jede Aktion trägt eine Ikone ihrer Sendeart (sofort, Entwurf ✎, System, Bestätigung).
- Ein Klick markiert die Zeile sofort als „läuft“.
- Eine Rückfrage erscheint nie unter dem Zeiger des ersten Klicks (B6/B7).
- Tastatur wirkt nur im fokussierten Bereich und wird nie an ST weitergereicht (B5).

(c) Komfort am natürlichen Ort:
- Mengenstepper in jeder Stapelzeile des Inventarbuchs und der Liste „Am Boden“ (Aufheben, Fallenlassen, Geben).
- Zwischenfortschritt als Fortschrittsband am angehefteten Auftrag im Rahmen und als Zeile in der Ergebniszeile („Wolfsfelle 3/5“).
- Abgabeknopf mit Netto und Anteil („Abgeben · 165 gold für dich, 165 gold an Mira“).
- Gesperrte Aktionen grau mit Grund statt ausgeblendet.
- Dungeonkarte mit bekannten liegen gelassenen Gegenständen und dem Ebenenstand.

(d) Die Engine- und Hostpunkte (C5, C6, C8, C14, N1–N4, N16, N20–N22) wandern in eine eigene technische Liste außerhalb der UI-Planung.

**Im Prototyp:** Ausgangslage: Nach einem Dungeonkampf auf Ebene 1 liegen „Wolfsfell ×7“ und „Rostdolch ×2“ am Boden. Der Auftrag lautet „5 Wolfsfelle“ (markierte Fixture).

Ablauf:
1. Der Spieler öffnet „Am Boden“, stellt den Stepper auf 5 und wählt „Aufheben“.
2. Die Ergebniszeile zeigt „Auftrag Wolfsplage: 5/5 – abgabebereit“.
3. Er stellt den Browserzoom auf 125 % und die Schrift auf „groß“. Geprüft wird, dass Rahmen und Bücher nicht überlaufen und nichts abgeschnitten ist.
4. Er doppelklickt schnell auf „Fallen lassen“. Die Aktion darf nur einmal wirken, und die Rückfrage erscheint nicht unter dem Zeiger.
5. Er drückt im Inventarbuch die Pfeiltaste. Es darf kein ST-Swipe ausgelöst werden.
6. Er gibt den Auftrag mit Begleiterin ab. Der Knopf zeigt Netto und Anteil.

**Alte Einschränkung:** C11, C13, N14 und U4/U6 entstehen aus drei Ursachen:
- der ST-Chatspalte von etwa halber Fensterbreite (Gegenreview .275 §9.7),
- der Regel „offen höchstens 46 % der Fensterhöhe“ (Masterplan §6.4),
- dem gespeicherten HUD-Markup unter Antworten (F4).
C14 entsteht aus dem Ereignisablauf von ST: Ein Slash-Befehl erreicht GENERATION_AFTER_COMMANDS nie. B5 entsteht aus den Pfeiltasten von ST, die auf Dokumentebene als Swipe wirken.

**Architektur:** Vor jeder Übernahme gegen .289 abgleichen. Einiges ist bereits bearbeitet:
- Mengenfeld bei „Geben“: src/ui/view/hub.js:186 (data-av-give-qty).
- Angreifen auf Personenkarten nur mit Ziel aus attackTargetHere, nicht gegen eigene Begleiter: src/ui/model/people.js:44–46 (Richtung C3).
- Zugkarte mit Kommentaren „review B3/C1“ in src/ui/model/turn_changes.js.
Andere Punkte sind nicht geprüft.

Ein Overlay braucht eine eigene Kapselung der Tastaturereignisse vor den Handlern von ST auf Dokumentebene, sonst kehrt B5 zurück. Die Mengenwahl ruft nur die vorhandenen Auswahltypen take/drop/give (Aktionskatalog §5, E7) mit Menge auf und führt keine Stapel zusammen (ENT-366).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (nebenkategorien): ["ausserhalb_ui","unveraendert_relevant","einfacher_mit_neuer_ui"] — *Grund:* Die Analyse sagt selbst, C11–C13 und N14 „werden zu Gestaltungsanforderungen“, und B5 „kehrt zurück“ ohne eigene Tastaturkapselung. N14 und Fable U2 (Neuzeichnen per Vergleich gegen zurückgelesenes innerHTML, turncard.js:54) sowie B6/B7 (Zeigergeometrie) sind Render- und Hostlogik. Ein Rahmen behebt sie nicht von allein. Für „automatisch erfüllt“ gibt es im Eintrag keinen Teil.
- *ergaenzung* (begruendung (Zugänglichkeit)): Ergänzung: Den Bildschirmleser ausdrücklich einordnen, etwa als „bewusst nicht verfolgen“ (privates Projekt für einen Nutzer, GPT §1) oder nur als semantische Grundpflege der Tastaturbedienung, statt ihn stillschweigend fallen zu lassen. — *Grund:* Registerrest „Touch/Screenreader/Zoom“; Abnahme .276 §6: „Touch, Bildschirmleser und Zoom sind nicht geprüft“. Die Analyse bewertet Touch, Zoom und Tastatur, den Bildschirmleser aber nicht.
- [im Text korrigiert] *Währung* (neues_bedienkonzept): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.

<sub>Belege: - Register UI-22: Felder titel, status, entscheidung, rest, bedingung, beobachtung, siehe ENT-318. - recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md §4.3 (C1–C14), §4.4 (N1–N22), §9.7 - recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md §6 (u. a. „Touch, Bildschirmleser und Zoom sind nicht geprüft“) - recherche/AVERETH_276_GPT_DIFFREVIEW.md Z. 22–26 (GPT-01–05) - recherche/AVERETH_279_FABLE_CODE_REVIEW.md (U2–U6, W10, W13) - Phase-1-Bericht F.1 (UI-22 → UX-101) - GPT-Review §5 - avereth-engine/src/ui/view/hub.js:186 - avereth-engine/src/ui/model/people.js:44–46</sub>

## UI-23 – Aktionsverzeichnis als Grundlage für UI-I1–I8; Turn-Inspector / Debug-Ansicht

*Register:* teilweise · Entscheidung: vorgeschlagen (Reviewer (Gegenreview .275 §9)) · Rest: Architekturvereinfachungen ohne Auftrag  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-20, UX-23, UX-24, UX-25, UX-33, UX-90, UX-114

Gegenreview .275 §9.6 stellt fest: Das geplante einheitliche propose() gibt es nicht. Vier Einstiegsfunktionen prüfen fast dasselbe, mit unterschiedlichen Sperrtexten. Für weitere Flächen (UI-I1 bis UI-I8) lohne sich ein Verzeichnis je Aktion (Art, Bestätigung, Sperrgründe).

Eine umfassende Spieloberfläche vervielfacht die Einstiege: Aktionsleiste, Schnellleiste, Kontextmenü auf Stichworten, Szenenspalte, Kampfbühne, Reiseplan im Atlas, Handelsfenster, Bücher und Befehlspalette. Ohne gemeinsames Verzeichnis entstünden je Fläche eigene Prüfketten und Sperrtexte. Die „eine Sendetür“, die laut Gegenreview §7 getragen hat, würde ausgehöhlt. Aus einer Architekturvereinfachung wird damit eine Voraussetzung.

Der Turn-Inspector existiert als #audit. Laut src/commands.js:41 zeigt er Würfe, abgelehnte Berichte und Korrekturen des letzten Zugs; seit .281 auch die Integrität des Kampagnenprotokolls (commands.js:406). In einem Rahmen wird er zu einem Protokollbuch. Bei Overlay oder eigenem Client wird er für die Fehlersuche wichtiger, etwa um die Phasen nach FP-03 zu unterscheiden.

Phase-1-Zuordnung: keine (GPT §5: fehlt). Der Rest „Architekturvereinfachungen ohne Auftrag“ bleibt bestehen; es gibt keinen Auftrag.

**Neues Bedienkonzept:** Ein Aktionsverzeichnis ist die einzige Quelle aller Bedienflächen. Je Aktion enthält es:
- id
- Sendeart: sofort, Entwurf, System oder Bestätigung
- zulässige Ziele
- Sperrgrund, aus den vorhandenen Prüfungen übernommen
- Vorschau aus festen Regeln
- Ikone und Tastenkürzel

Jede Fläche zeigt nur einen Ausschnitt davon:
- Aktionsleiste: höchstens 6–8 Einträge je Bühnenmodus.
- Kontextmenü: Aktionen, deren Ziel die angeklickte Person, der Ort oder das Ding ist.
- Schnellleiste 1–8: vom Spieler belegte Verweise auf Verzeichniseinträge.
- Befehlspalette (Strg+K): unscharfe Suche über das ganze Verzeichnis; gesperrte Einträge stehen sichtbar mit Grund da.

Der Turn-Inspector wird zum Buch „Protokoll“. Je Zug zeigt er:
- die Phasen Eingabe/Planung → gebuchte Mechanik → Erzählung → Weltabgleich → gespeichert,
- die gebuchten Ereignisse und Ablehnungen im Klartext,
- Würfe zum Aufklappen.
Die Inhalte stammen aus #audit, #combat und #log. Ein Entwicklermodus mit Rohdaten ist getrennt, deutlich markiert und im Spiel nie standardmäßig offen.

**Im Prototyp:** Gildenhalle Alderwatch mit zwei aktiven Aufträgen, einer davon abgabebereit (READY).

Ablauf:
1. Der Spieler drückt Strg+K und tippt „abg“.
2. Die Palette zeigt „Auftrag abgeben: Wolfsplage“ mit Sendeart sofort und den zweiten Auftrag grau mit dem Grund aus der vorhandenen Prüfung.
3. Ein Rechtsklick auf die Wirtin zeigt aus demselben Verzeichnis „Ansprechen ✎ / Handeln / Geben…“.
4. Geprüft wird, dass Aktionsleiste, Kontextmenü und Palette identische Sperrtexte zeigen.
5. Danach öffnet er das Protokollbuch. Der letzte Zug zeigt „Engine ✓ · Erzählung ✓ · Weltabgleich ✓“ und eine gebuchte Ablehnung im Klartext. Mit einem Klick klappt er die Würfe auf.

**Alte Einschränkung:** Die vier Einstiegsfunktionen entstanden durch den schrittweisen Ausbau einzelner Panels im ST-Hub (Gegenreview .275 §7 Nr. 7). Das ist keine harte ST-Grenze, sondern eine Folge des Panelzuschnitts von Layout A.

**Architektur:** Das Verzeichnis erfindet keine Prüflogik. Es bündelt die vorhandenen Prüfungen:
- validateActionSelection (src/action_input.js)
- adminBlocked (src/v4/native_actions.js:51)
- actionStatusView (src/action_status.js)
Jede Aktion endet in der einen Sendestrecke des Composers.

Das Verzeichnis ist eine reine Funktion (state, content) → Liste und unabhängig von ST, damit es in Overlay und Client wandern kann (UX-114). Nur das Brückenmodul kennt ST. Der Inspector liest Records und schreibt nie. Der Entwicklermodus ist keine Spieleransicht (FP-01).

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (neues_bedienkonzept / architektur_hinweis (Protokollbuch)): Die Spieleransicht des Protokollbuchs liest nur das gefilterte Zugkartenmodell (src/ui/model/turn_changes.js mit rejectionLevel) und gebuchte, wahrnehmbare Ereignisse. #audit und #combat erscheinen ausschließlich im getrennten Entwicklermodus. — *Grund:* #combat (src/commands.js:344–358) gibt vollständige Statblöcke aus: interner Name, Level, Rang, HP, ATK, DEF, MDEF, Init und DefeatXP. #audit (commands.js:426–444) zeigt Prüfwürfe, Ablehnungsgründe, interne Objekt-IDs und den RNG-Seed. turn_changes.js:238–240 hält fest, dass Ablehnungstexte verborgene Features, Wege oder Fallenräume nennen können; die Engine-Buchhaltung bleibt deshalb „in #audit and the export, not in the details“. Das wäre ein Verstoß gegen FP-01 und gegen .275 N4 (verdeckte Würfe sind vor der Enthüllung unterscheidbar).

<sub>Belege: - Register UI-23: titel, status, besitzstand „#audit/#log“, rest, belege. - recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md §7 Nr. 7, §9.6 - avereth-engine/src/commands.js:41 (#audit-Hilfetext), :406 - Masterplan §5.3 (eine Funktion für alle Panels) - GPT-Review §5 (UI-23 fehlt in F.1) - Phase-1-Bericht C.3 (UX-20 bis UX-25), C.12 (UX-114)</sub>

## UI-24 – Weitere typisierte Aktionen: Kampf als Vorrang-Panel (F3 b), Untersuchen, Suche, Verkauf, Registrierung, Engine-Angebote, Popup-Dialog

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; F3 b: erst nach M2-Test bzw. bei Bedarf) · Rest: Katalogvorschläge ohne Umsetzung; „Untersuchen“ erst bei Bedarf  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-23, UX-30, UX-31, UX-37, UX-72, UX-73, UX-110, UX-20

Der Eintrag bündelt drei Teile.

(a) F3 b, Kampf als Vorrang-Panel. In Layout A war das die Frage „Kampfsteuerung in der Nachricht oder im Aktionsbereich?“ (Entscheidungsvorlage F3). In einem Rahmen mit dynamischer Hauptbühne lautet sie anders: Die Kampfbühne ist die einzige Kampfsteuerung, und die Kampfnachricht wird zum Protokoll. Das ist ein anderes Konzept und verlangt eine Neubewertung von F3 (Phase 1 B.3, OE-2, X2; GPT §2: „keine parallele Kampfsteuerung“).

(b) Weitere typisierte Aktionen. Sie bekommen in der neuen UI natürliche Orte:
- Untersuchen und Suche als Kontextaktion auf Stichwort, Szenenmerkmal oder Hotspot. Sie bleiben Entwurf (Typ C), weil approach und stat eine Deutung der Absicht sind (Aktionskatalog §3.5).
- Verkauf und Engine-Angebote (Torgebühr, Registrierung, Gildenfibeln) im Handels- bzw. Gildenmodus der Bühne (Aktionskatalog §3.4).

(c) Der Popup-Dialog wird in einer Vollbildfläche durch Buchseiten und Modale des Rahmens ersetzt. Das ST-Popup (UX-110) gilt nur für Stufe A+.

Die Leitplanke bleibt: Freie soziale Handlungen werden nicht typisiert (Aktionskatalog §4), und Spielerwürfe per Knopf bleiben verworfen (ENT-17).

Phase-1-Zuordnung (UX-23, UX-30): Sie passt für Untersuchen und Kampf, ist aber unvollständig. Für Verkauf, Engine-Angebote und Registrierung fehlen UX-72 und UX-73, für den Popup-Dialog UX-110.

**Neues Bedienkonzept:** Kampf: Bucht die Engine einen Kampfbeginn, wechselt die Hauptbühne in den Modus Kampf. Sie zeigt:
- einen Bandboden ENGAGED/SHORT/MEDIUM/LONG mit Figuren als Archetyp-Silhouetten nach der Spielerbezeichnung,
- die Initiativleiste,
- Skillkarten mit ehrlicher Vorschau: Reichweite ✓/✗, Kosten, Rest-MP/STA, Wirkung „erst nach Engine-Buchung“,
- einen zweiten Slot für Bewegung oder Nebenaktion,
- „Aktion senden“.
Ein Klick auf eine Figur wählt das Ziel. Eine Figur außer Reichweite zeigt den Grund („MEDIUM – erst näher“). Die Kampfnachricht im Verlauf enthält danach nur das gebuchte Rundenprotokoll ohne Knöpfe: eine Steuerung an einem Ort.

Außerhalb des Kampfes:
- Kontextmenü auf Personen, Orten und Merkmalen: Untersuchen ✎ und Suchen ✎ als Entwurf mit eindeutiger Feature-ID.
- Bühnenmodus Handel mit „Verkaufen“ über den vorhandenen Auswahltyp trade.accept.
- Engine-Angebote (Torgebühr, Registrierung, Fibeln) als bestätigungspflichtige Angebotskarten.
- Bühnenmodus Gildenbrett mit Registrierung.

Dialoge werden zu modalen Buchseiten im Rahmen.

**Im Prototyp:** Fixturewerte sind markiert.

Ausgangslage: Dungeon Old Crown, Ebene 1. Wolf A steht ENGAGED, Wolf B MEDIUM, Begleiterin Mira SHORT.

Ablauf:
1. Beim gebuchten Kampfbeginn wechselt die Bühne in den Kampfmodus.
2. Der Spieler wählt die Skillkarte „Heavy Slash“. Wolf A leuchtet, Wolf B ist gedimmt mit „MEDIUM – außer Reichweite“.
3. Er wählt „Näher gehen“ im Nebenslot und Ziel Wolf B. Die Vorschau zeigt Kosten aus den Fixturewerten.
4. Er sendet. Die Nachricht im Chat zeigt nur das Protokoll. Ein zweiter Klick auf eine alte Kampfnachricht bewirkt nichts.

Variante: Am Stadttor erscheint die Torgebühr (offer.gate.*) als Angebotskarte mit „Bezahlen (Bestätigung)“.

**Alte Einschränkung:** - F3 und „keine zweite Kampfsteuerung im Aktionsbereich“ bestehen wegen Layout A (Masterplan §3a, §6.4).
- In .mes_text eingefügte Bedienflächen werden bei Bearbeiten, Swipe und Übersetzen überschrieben (Phase 1 F.3).
- Der Popup-Dialog war als ST-Popup gedacht.

**Architektur:** F3 bleibt bis zur Nutzerentscheidung in Kraft (GPT §2).

Die Kampfbühne nutzt nur die vorhandenen Auswahltypen (phase, attack, skill, move, flee, surrender, sidestep; Aktionskatalog §2) und das Kampflinienmodell (src/ui/model/combat_line.js). Es gibt keine zweite Kampfsimulation, und P03 bleibt getrennt (FP-04).

Für Engine-Angebote ist im Aktionskatalog §3.4 noch „[offen]“, ob tradeDraft Angebote ohne anwesenden Händler zulässt. Das ist vor dem Bau zu klären. „Untersuchen“ ohne Wurf wäre direkt typisierbar, ist aber laut Registerrest „erst bei Bedarf“ vorgesehen.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (architektur_hinweis): F3 und ENT-310 bleiben bis zur Nutzerentscheidung in Kraft (GPT §2). Eine Kampfbühne mit Zielwahl per Klick auf Figuren berührt beide; OE-2 muss deshalb ENT-310 mitnennen. — *Grund:* Register ENT-310 („Kompakte passive Kampfpositionsübersicht“, Nutzer, 01.12.2026, gilt): „Keine zusätzlichen Zielbuttons“. Kanon (02_DESIGN_KANON.md Z. 192, GPT-279-06): „keine Zielknöpfe, keine HP, gewählt wird in der Tabelle“. Die Analyse nennt nur F3.

<sub>Belege: - Register UI-24: titel, entscheidung, rest, leitplanke, belege. - recherche/AVERETH_UI3_AKTIONSKATALOG.md §2, §3.4, §3.5, §4 - recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F3 - Masterplan §3a F3, §6.4 - Register ENT-17 (Spielerwürfe per Knopf verworfen) - Phase-1-Bericht B.3, E.3 OE-2, F.1 (UI-24 → UX-23, UX-30) - GPT-Review §2, §3, FP-04</sub>

## UI-25 – Zielknöpfe bei mehrdeutigem Ziel

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (.262)) · Rest: Rückfrage direkt mit Zielknöpfen beantworten, auch vor Kampfbeginn  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-23, UX-30, UX-52

Die Engine liefert die Rückfrage strukturiert:
- Der Planner erzeugt intent.kind 'ambiguous_target' mit candidates (src/v4/planner.js:1375–1376).
- Der Record trägt target_question (src/v4/runtime.js:598).

Codebefund am Stand .289 (Registerstatus prüfen): Seit Commit fc686cc0 (28.11.2026, „… actionable target clarification“) gibt es bereits Zielknöpfe in der Antwort-HUD:
- hud.js:371 targetChoices
- runtime.js:1161
- action_composer.js:677–685
Ein Klick legt die alte Eingabe plus „(Target: Bezeichnung, ID.)“ als Text in die Eingabe; nichts wird gesendet. Der Registerstatus „nicht umgesetzt“ wirkt deshalb veraltet oder meint den engeren Teil „direkt beantworten, auch vor Kampfbeginn“. Das muss bei der Auswertung geklärt werden. Das Register wird hier nicht geändert.

Die heutige Form hängt an der ST-Nachricht: Knöpfe in der Antwort und ein wiederverwendeter Spielersatz. Auf einer Bühne mit Figuren ist die Antwort auf die Rückfrage ein Klick auf eine der leuchtenden Kandidatenfiguren. Weil die Bühne immer da ist, gibt es auch vor Kampfbeginn eine Fläche dafür. Die Lücke „noch keine Kampfnachricht“ beschreibt der Kommentar in people.js:44–46.

Phase-1-Zuordnung (UX-23, UX-26): Sie passt nur teilweise. GPT §5 sagt: „UI-25 ist echte mehrdeutige Zielauswahl, nicht lediglich Autocomplete.“ UX-26 (@-Vervollständigung) ist keine Abdeckung.

**Neues Bedienkonzept:** Die Zielrückfrage wird zu einem Zustand der Bühne. Trägt der letzte Record target_question, zeigt die Hauptbühne einen Hinweisstreifen „Welches Ziel? Wähle eine Figur.“ Das gilt im Kampfmodus und im Erzählmodus mit Figurenreihe.

- Nur Kandidaten sind anklickbar. Sie tragen ihre Spielerbezeichnung (sceneHandle, z. B. „Untoter B“); alle anderen sind gedimmt.
- Der Klick erzeugt eine typisierte Auswahl (attack bzw. skill mit Ziel-ID) als Entwurf mit sichtbarer Sendeart. Der ursprünglich genannte Skill bleibt vorbelegt.
- Tastatur: Ziffern 1–n wählen den Kandidaten, Esc verwirft.
- Es gibt keinen Vorschlag „nächster Gegner“ und keine Auswahl nach Zeitablauf.

Außerhalb des Kampfes gilt dasselbe Muster für „Ansprechen“ bei mehreren möglichen Personen. Es nutzt das vorhandene Entwurfsmuster talkDraft „(Target: label, id.)“ aus people.js.

**Im Prototyp:** Ausgangslage: Wildnis bei Thornheart, kurz vor Kampfbeginn. Drei Untote sind in Sicht (A, B, C).

Ablauf:
1. Der Spieler tippt „I strike the nearest undead“. Das ist der A/B-Fall „nächster Untoter“ aus .262 §10.
2. Die Antwort trägt target_question [A, B].
3. Die Bühne zeigt drei Figuren: A und B pulsieren, C ist gedimmt.
4. Er klickt B. Der Entwurf „Heavy Slash → Untoter B“ steht im Eingabebereich, und er sendet.

Kontrollen:
- Nach 30 s ohne Klick passiert nichts.
- Ein Kandidat, der inzwischen tot oder nicht mehr anwesend ist, ist nicht anklickbar. targetChoices filtert das heute schon (hud.js:372).

**Alte Einschränkung:** Zielknöpfe gibt es nur als HUD-Markup in der Antwortnachricht. Der Klick baut den alten Spielersatz in die ST-Eingabe zurück (action_composer.js:682) und bedient nur die letzte Nachricht (chat.length === index + 2). F3 hält die übrige Zielwahl in der letzten Kampfnachricht.

**Architektur:** Die UI liest target_question und berechnet keine eigenen Kandidaten; eine zweite Mechanik entsteht so nicht. Ein Klick erzeugt einen vorhandenen Auswahltyp, und beim Senden läuft validateActionSelection.

Vor Kampfbeginn ist zu prüfen, ob „Kampf beginnen“ (people.js attackTargetHere) und target_question dieselbe Kandidatenmenge liefern. Kandidaten sind nur wahrgenommene, anwesende Personen (FP-01).

Die heutige Lösung über Text („(Target: …)“ und erneute Planung) kann im neuen Rahmen durch eine typisierte Auswahl ersetzt werden. Das spart einen Planner-Aufruf.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-23","UX-30","UX-52"]. UX-26 höchstens als ungenügende Altzuordnung aus F.1 vermerken. — *Grund:* Der Eintrag widerspricht sich selbst: Die Begründung sagt „UX-26 (@-Vervollständigung) ist keine Abdeckung“, listet UX-26 aber trotzdem. UX-26 (C.3) ist eine Freitext-Vervollständigung. GPT §5: „echte mehrdeutige Zielauswahl, nicht lediglich Autocomplete“.
- *ergaenzung* (architektur_hinweis / belege): Ergänzung: Klickbare Kandidatenfiguren im Kampfmodus berühren ENT-310 und F3. Für den Befund, dass der Registerstatus veraltet ist, kommen zwei weitere Belege hinzu: Kanon Z. 305 („.263-Skill-/Ziel-/Gefahren-/Ausrüstungsanzeigen sind vorhandener Besitzstand“) und .262 §10, Z. 458 (Zielknöpfe gab es schon; vorgeschlagen war, die Engine-Rückfrage mit denselben Knöpfen zu beantworten). Laut planner.js:1376 entsteht ambiguous_target auch vor Kampfbeginn. — *Grund:* Die Analyse stützt die Veraltung nur auf git fc686cc0. Die Entscheidung ENT-310 („keine zusätzlichen Zielbuttons“) fehlt.

<sub>Belege: - Register UI-25: titel, status, entscheidung, rest, leitplanke, belege (.262 §10, .245). - recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md §10 - avereth-engine/src/v4/planner.js:1375–1376 - avereth-engine/src/v4/runtime.js:598, :1161 - avereth-engine/src/hud.js:371–375 - avereth-engine/src/action_composer.js:677–685 - avereth-engine/src/display.js:104 - avereth-engine/src/ui/model/people.js:44–46 - git fc686cc0 (28.11.2026) - Phase-1-Bericht F.1 (UI-25 → UX-23, UX-26) - GPT-Review §5</sub>

## UI-26 – E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; .263) · Rest: Hinweis „F-Gegner nur halbe XP“; Rangaufstiegshinweis (halbe XP) und Begleiterrang nicht belegt  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-05, UX-60, UX-66

Die Daten für den Rest liegen vor.
- Halbe XP: content/rules.json xp.rank_gap mit "-1": 0.5. Ein Gegner einen Rang unter Alaric gibt halbe XP. Das ist eine feste Regel, die nach der Wahrheitsregel „Quelle oder nichts“ angezeigt werden darf.
- Rangaufstiegshinweis: Die Meldung „POWER RANK E — …“ existiert (display.js, eingeführt mit fc686cc0), nennt die halbe XP aber nicht.
- Gefahrenzeile: „Known danger“ steht als Zeile im alten Welt-HUD (src/hud.js:161, Gebietsstufen).
- Begleiterrang: Er steht im Text von partyView („L… · Rank …“, src/party.js:635; ebenfalls seit fc686cc0). Der Registerteil „Begleiterrang nicht belegt“ ist deshalb mit dem Code abzugleichen.

Heute verteilen sich diese Angaben auf das gespeicherte Welt-HUD (F4) und Partytext. Im Rahmen hat jede einen festen Ort: Partyporträts, Ortskarte im Atlas, Gegnerplakette und Rangzeremonie. Weil der Spieler auf „L15/E“ hinspielt (Phase 1 A.2 Nr. 3), gewinnen der Rang- und der XP-Hinweis an Gewicht.

Phase-1-Zuordnung (UX-05, UX-60): Sie deckt nur den Rangaufstiegshinweis. GPT §5 verlangt, Gefahrenzeile und Begleiterrang gezielt zu prüfen.

**Neues Bedienkonzept:** Drei feste Orte im Rahmen:

(1) Partyporträts in der Charakterspalte tragen Rangsiegel und Stufe („Mira · L12 · F“). Bei Abwesenheit sind sie gedimmt und zeigen „zuletzt gesehen …“ aus lastSeen.

(2) Gefahr: Ortskarte und Reiseplan im Atlas zeigen „Bekannte Gefahr: L18–21“ nur bei einem bekannten Gebiet. Die Quelle ist dieselbe wie bei „Known danger“. Unbekannt heißt: keine Zeile und kein „???“.

(3) XP-Hinweis:
- Kein Siegel an einzelnen Gegnern. Umgesetzt wird nur der allgemeine Regelhinweis aus dem Registerrest („F-Gegner nur halbe XP“): eine Zeile in der Rangzeremonie E und „Regeln deines Rangs“ im Charakterbuch. Ein Siegel je Gegner kommt nur in Frage, wenn die Engine Rang oder Level des Gegners als Spielerwissen ausweist und den Faktor selbst liefert. Darüber entscheidet der Nutzer. Der Tooltip zeigt die Regel aus rules.json.
- In der Rangzeremonie E steht die Zeile „Ab jetzt geben F-Gegner halbe XP (Regel)“.
- Im Charakterbuch gibt es dauerhaft „Regeln deines Rangs“.

**Im Prototyp:** Ausgangslage: Alaric erreicht Rang E. Das ist eine markierte Fixture, weil User30 auf L13/F endete (FP-05).

Ablauf:
1. Die Zeremonie zeigt Siegel E und die Zeile zur halben XP.
2. Es folgt ein Kampf gegen „Wolf F“. Die Plakette trägt „½ XP“.
3. Begleiterin Mira steht in der Partyspalte mit „L12 · F“.
4. Im Atlas zeigt das besuchte Gebiet „Bekannte Gefahr: L18–21“ (Beispiel aus .262 §10). Ein nur gehörtes Gebiet zeigt keine Gefahrenzeile.

**Alte Einschränkung:** - Die Gefahrenzeile lebt im gespeicherten Welt-HUD unter jeder Antwort (hud.js; F4).
- Der Begleiterrang steht nur als Text im Party-Panel bzw. bei #party, weil die Statusleiste eine Zeile hat (Masterplan §6.4).

**Architektur:** Die UI zeigt nur den Regelfaktor aus rules.json und rechnet keine XP-Summe nach; eine zweite Berechnung entsteht nicht.

Der Begleiterrang stammt aus sheet bzw. lastSeen.sheet wie in partyView. Für den Rahmen braucht es dafür eine strukturierte Modellfunktion statt des zusammengesetzten Textes.

Die Gefahr kommt nur aus bekannten Gebietsdaten, geprüft mit der Geheimhaltungsprobe nach Masterplan §9: Verborgenes ändern, Anzeige muss gleich bleiben.

Der Rangbuchstabe eines Gegners ist in der Spieleransicht nicht sichtbar. Das „F“ in „Wild Boar F“ ist der Szenenbuchstabe aus sceneHandle, kein Rang. Rang und Level eines Gegners stehen nur im Encounter-Audit #combat, zusammen mit HP, ATK, DEF und DefeatXP.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): Der Rangbuchstabe eines Gegners ist in der Spieleransicht nicht sichtbar. Das „F“ in „Wild Boar F“ ist der Szenenbuchstabe aus sceneHandle, kein Rang. Rang und Level eines Gegners stehen nur im Encounter-Audit #combat, zusammen mit HP, ATK, DEF und DefeatXP. — *Grund:* recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md Z. 228 nennt in derselben Aufzählung „Ziel Wild Boar F“ und „Ziel Boar A“. Das sind Szenenbuchstaben aus avereth-engine/src/v4/scene_handles.js:48–60, dort mit dem Beispiel „Goblin K“. Rang und Level eines Gegners erscheinen nur in #combat (src/commands.js:344–358) und nicht in hud.js, combat_line.js oder people.js.
- [im Text korrigiert] *fragwuerdig* (neues_bedienkonzept (3) XP-Hinweis): Kein Siegel an einzelnen Gegnern. Umgesetzt wird nur der allgemeine Regelhinweis aus dem Registerrest („F-Gegner nur halbe XP“): eine Zeile in der Rangzeremonie E und „Regeln deines Rangs“ im Charakterbuch. Ein Siegel je Gegner kommt nur in Frage, wenn die Engine Rang oder Level des Gegners als Spielerwissen ausweist und den Faktor selbst liefert. Darüber entscheidet der Nutzer. — *Grund:* defeatXp (src/progression.js:23–28) leitet die Rangstufe aus rankOf(targetLevel) ab und vergleicht sie mit Alarics Rang bei Kampfbeginn. Ein Siegel vor dem Kampf würde also den verborgenen Level des Individuums verraten. Das verstößt gegen FP-01 („keine … Gegnerwerte“; vgl. Vision C, Marke 7: „Ziel-Abwehr unbekannt“). Außerdem müsste die UI die XP-Regel aus Buchstaben nachrechnen, also eine zweite Ableitung neben der Engine führen.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-05","UX-60","UX-66"]. Für Gefahrenzeile und Begleiterrang gibt es in Abschnitt C keine passende Idee; beide sind als neue Studie zu führen (am nächsten liegt Vision B, Charakterspalte „Party“). — *Grund:* UX-41 (C.5) behandelt Reisedauer und Ankunft aus rules.json, nicht Gefahr. UX-35 stützt sich auf Bestiariumswissen, nicht auf die XP-Regel. UX-42 nennt nur „Wegereignis möglich (allgemein) … keine verborgenen Gefahren“. GPT §5 verlangt, Gefahrenzeile und Begleiterrang gezielt zu prüfen; das spricht gegen eine Scheinabdeckung.
- *ergaenzung* (neues_bedienkonzept (2) Gefahr): Die Gefahrenzeile erscheint wie im Quellvorschlag bei einer etablierten Population oder bei Gildeninformation, auch für Gebiete, die Alaric nur aus einem Gildenauftrag kennt. Für alle anderen gehörten Gebiete gibt es keine Zeile. — *Grund:* .262 §10 (Tabelle, Z. 457) knüpft die Zeile an „etablierter Population oder Gildeninformation“. Auftragskarten zeigen schon heute die Gefahr des Zielgebiets (src/v4/contract_terms.js:120; hud.js:76 goalText mit danger:true), auch wenn das Gebiet noch nicht besucht wurde.

<sub>Belege: - Register UI-26: titel, status, entscheidung, besitzstand, rest, belege. - avereth-engine/content/rules.json (xp.rank_gap "-1": 0.5) - avereth-engine/src/party.js:635 - avereth-engine/src/hud.js:161 - git fc686cc0 (display.js POWER RANK E, party.js Rank) - recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md §10 - recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md (D6-Belege mit „Wild Boar F“) - Phase-1-Bericht F.1 (UI-26 → UX-05, UX-60) - GPT-Review §5, FP-05</sub>

## UI-27 – Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (Analyse .200); kein Orts-/Dungeonumbau) · Rest: –  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-40, UX-43, UX-44, UX-47

Der HIS-Bericht §4 (IK-A04) führt die Idee als „Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail, Abschnitte zusammenfassen, vereinfachtes Ortsmodell als Reserve)“. Sie ist zurückgestellt mit dem Vermerk „Nur bei Spielbefund“; der Registerhinweis lautet „kein Orts-/Dungeonumbau“.

Der Anzeigeteil lässt sich in einer neuen Oberfläche ohne Modellumbau als semantischer Zoom lösen:
- Atlas: Welt › Reich › Stadt › Ort.
- Dungeonkarte: Ebene › Abschnitt › Raum.
- Schalter und Nischen sind keine Kartenknoten, sondern Szenendetails der Bühne. Nur nicht verborgene Merkmale (featuresAt, Aktionskatalog §3.5) erscheinen unter „Bemerkenswert hier“.

Damit entfällt der Anlass, die Datenebene zu vergröbern, um eine übersichtliche Anzeige zu erhalten. Der Modellteil „vereinfachtes Ortsmodell“ bleibt Engine und liegt außerhalb der UI.

Phase-1-Zuordnung: keine. GPT §5 nennt UI-27 ausdrücklich als fehlend.

**Neues Bedienkonzept:** Semantischer Zoom statt gröberer Datenebene.

Atlas: Die Zoomstufe bestimmt die Körnung.
- Auf Reichsebene sind Städte Knoten mit Zähler („Alderwatch · 7 bekannte Orte“).
- Auf Stadtebene erscheinen Bezirke und Gebäude.
- Auf Ortsebene erscheinen Räume.

Dungeonkarte:
- Die Ebenenansicht fasst die bekannten Abschnitte einer Ebene zu einem Band zusammen („Ebene 1 · 4 Abschnitte bekannt“). Eine Gesamtlänge wird nie genannt (Masterplan §6.8: „Nie die Gesamtlänge einer Ebene“).
- Ein Klick zoomt auf die Abschnittskette mit Standort, Abstieg und Siegel.

Schalter, Hebel, Nischen und Türen erscheinen nicht als Knoten. Sie stehen in der Szenenspalte unter „Bemerkenswert hier“ mit Kontextaktion (Untersuchen ✎).

Bedienung: Mausrad oder +/−; die Zoomstufe wird je Modus lokal gemerkt.

**Im Prototyp:** Ausgangslage: Living Dungeon mit drei bekannten Ebenen. Alaric steht auf Ebene 2 in Abschnitt 5 (gefilterter echter Spielstand bzw. markierte Fixture).

Ablauf:
1. Die Karte öffnet in der Ebenenansicht: drei Bänder, die eigene Ebene ist markiert.
2. Zoom auf Ebene 2 zeigt die Abschnittskette mit Standort.
3. In Abschnitt 5 ist ein rostiger Hebel bekannt. Er steht nicht auf der Karte, sondern unter „Bemerkenswert“ in der Szenenspalte mit „Untersuchen ✎“.

Zum Vergleich läuft dieselbe Zoombedienung in der Stadt Alderwatch: Reich → Stadt → Marktplatz.

Kontrolle: Ein verborgener Abschnitt oder Weg ändert die Anzeige nicht.

**Alte Einschränkung:** Die Dungeonkarte im 553-px-Panel zwang zu gekürzten Namen und abgeschnittenen Räumen (Gegenreview .275 C13). Mit einer Vollfläche und Zoom entfällt der Platzdruck, der eine gröbere Anzeige nahelegt. Ob IK-A04 ursprünglich auch aus Platzgründen entstand, ist im gelesenen Material nicht belegt.

**Architektur:** Es geht nur um Anzeigeaggregation über die vorhandenen Modelle:
- src/ui/model/dungeon_map.js
- src/v4/domain.js (parent, childrenOf :658)
- featuresAt (nur nicht verborgen)
Orts-IDs und Ortsmodell bleiben unverändert. Die Zoomstufe ist lokaler UI-Zustand. Die Lesegrenze von src/ui (Masterplan §5.2) gilt weiter.

<sub>Belege: - Register UI-27: titel, status, entscheidung, rest (leer), aliase HIS:IK-A04, belege. - recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md §4 (IK-A04) - recherche/AVERETH_UI3_AKTIONSKATALOG.md §3.5 - Masterplan §6.8 - Gegenreview .275 C13 - avereth-engine/src/v4/domain.js:658 - GPT-Review §5 (UI-27 fehlt)</sub>

## UI-28 – Dunkler, geringfügig durchscheinender Chathintergrund

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (spontanes Feedback User23, 02.12.2026); Konkreter Transparenzwert und Umsetzung offen; zuerst bestehende ST-Theme-Einstellungen prüfen, kein Engine-CSS-Auftrag.) · Rest: Gewünschte dunkle Lesefläche mit nur leicht durchscheinenden Hintergrundfarben abstimmen bzw. vorhandene Theme-Einstellung nutzen.  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-16, UX-14, UX-46

Der Spielerwunsch lautet: „Dunkler Chat, minimal durchsichtig, nur etwas Farbe aus dem neuen Hintergrundbild“.

In einem Rahmen, in dem das Hintergrundbild die Bühne ist, liegt über dem Bild eine von Avereth gestaltete, dunkle, leicht durchscheinende Erzählfläche. Das ist genau dieses Wunschbild (Phase 1 Vision E, Marke 2; UX-16). Die Einschränkung „zuerst ST-Theme, kein Engine-CSS-Auftrag“ besteht nur, weil heute ST die Chatfläche besitzt.

Zugleich gewinnt die Bedingung „Lesbarkeit erhalten“ an Bedeutung. Größere Bühnenbilder, Figuren und Wetterüberlagerungen hinter dem Text verlangen eine echte Kontrastsicherung.

Die Leitplanke „rein kosmetisch“ bleibt vollständig erfüllt.

Phase-1-Zuordnung (UX-16, „direkt umsetzbar“): Sie passt; GPT §3 bestätigt den „dunklen durchscheinenden Chat“.

**Neues Bedienkonzept:** Die Erzählfläche ist „dunkles Glas“ über der Bühne.
- Grundfarbe aus dem warmdunklen D2-Token, Deckkraft standardmäßig etwa 85–90 %, leichte Unschärfe des Bühnenbilds dahinter. Die Bildfarbe tritt nur als schwacher Farbstich und an den Rändern durch.
- Im Darstellungsbuch gibt es einen Regler „Durchsicht“ (0–25 %).
- Kontrastwächter: Fällt der Kontrast zwischen Text und gemittelter Bildhelligkeit hinter der Fläche unter 4,5:1, erhöht die Fläche ihre Deckkraft selbst.
- Je Bühnenmodus gilt ein eigener Standard: Erzählung durchlässiger, Kampf und Atlas mit fast deckender Textfläche.

In Stufe A+, also weiter in der ST-Spalte, bleibt der im Register genannte Weg über die ST-Theme-Einstellungen.

**Im Prototyp:** Drei Bühnenbilder nacheinander, jeweils mit demselben Erzähltext von etwa 300 Wörtern:
1. heller Marktplatz am Mittag,
2. Taverne am Abend,
3. Dungeon bei Nacht.

Der Spieler stellt die Durchsicht auf 0, 10 und 20 % und beurteilt Lesbarkeit und Stimmung. Kontrolle: Beim hellen Markt greift der Kontrastwächter sichtbar ein.

**Alte Einschränkung:** Die Hinweise „zuerst bestehende ST-Theme-Einstellungen prüfen, kein Engine-CSS-Auftrag“ und „bestehende SillyTavern-Themesteuerung zuerst nutzen“ gelten nur, solange ST die Chatfläche rendert.

**Architektur:** Die Änderung ist reines CSS bzw. reine Ansicht. Die Einstellung wird lokal je Gerät gespeichert, wie die Audioeinstellungen (localStorage). Es gibt keinen Einfluss auf Prompt oder Zustand.

Die Kontrastmessung läuft im Client über das geladene Bild (Pixelauswertung), ohne Netz. Im Overlay gehört die Fläche Avereth. Das ST-Theme bleibt unberührt; analog zur IMM-Leitplanke werden keine fremden ST-Einstellungen geändert.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (kategorie): einfacher_mit_neuer_ui; automatisch_erfuellt höchstens bedingt, nämlich erst wenn OE-1/D1 für eine Avereth-eigene Erzählfläche entschieden ist — *Grund:* Der Wunsch gilt jetzt („Darstellung ausprobieren“, Registerfeld spielerwunsch). Laut der Analyse selbst bleibt in Stufe A+ der Weg über das ST-Theme. Das eigene Konzept verlangt Gestaltungsarbeit (Regler für die Durchsicht, Kontrastwächter mit Pixelauswertung, Standards je Modus). Registerfeld beobachtung: „eigene Einstellung für die Transparenz der Chatfläche nicht implementiert“. Nichts davon erfüllt sich ohne Bau.

<sub>Belege: - Register UI-28: titel, status, entscheidung, rest, beobachtung, bedingung, leitplanke, spielerwunsch, siehe UI-19/UI-I7. - testrun_10b/user-20261202-141141-283/USER_FEEDBACK_REVIEW.md Z. 11 - Phase-1-Bericht B.5 (Vision E, Marke 2), C.2 (UX-14, UX-16), F.1 - GPT-Review §3</sub>

## UI-29 – Verständliche Meldung bei Bindungsfehlern zwischen HUD-Auswahl und Worten (HUD-B09)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D6); ENT-433 (D6, Variante C); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen; A0 `851f6278` …  
*Kategorie:* **wird einfacher** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-10, UX-13, UX-21, UX-27

Die Regel nach ENT-433 gilt für jede Oberfläche unverändert: Bei einem echten Widerspruch entscheidet die Engine nicht selbst, und Rollenspieltext neben einer Aktion bleibt erlaubt. Die Meldung erzeugt die Engine (action_input.js hudConflict :647, reconcileHudPlan :686).

Die neue UI ändert die Darstellung an zwei Stellen:
(1) Vorbeugung. Auswahl und Text stehen im Eingabebereich sichtbar getrennt, und der Textmodus ist dauerhaft sichtbar. Im Modus „Text ist nur Rollenspiel“ gibt es keinen Planner-Aufruf (Masterplan §5.3) und damit keinen Konflikt.
(2) Die Korrekturwege werden zu Knöpfen statt Lesetext.

Laut Registerbeobachtung wurden im Nutzertest 8 echte Widersprüche richtig abgelehnt, bei 0 Fehlbuchungen. Erklärungslücken führten zu HUD-18 und HUD-19. Eine strukturierte Konfliktkarte mit Auswahl, Zitat und abweichendem Planschritt zielt genau auf diese Lücke.

Der Rest „Übernahme in einen regulären Stand“ ist ein Prozessschritt und liegt außerhalb der UI.

Phase-1-Zuordnung (UX-10): Sie passt nur teilweise. UX-10 ändert, wie die HUD-Handlung im Chat erscheint, nicht die Konfliktmeldung. Besser passen zusätzlich UX-13 (Ergebniszeile mit Folgeentscheidung), UX-21 und UX-27.

**Neues Bedienkonzept:** Wird ein Zug mit hud_conflict abgelehnt, erscheint statt einer Systemzeile im Chat eine Konfliktkarte direkt über der Eingabe. Sie zeigt:
- links „Gewählt: Zurückweichen“ als Handlungsmarke,
- rechts „Dein Text: ‚i stab at the glassy body…‘“ als Zitat,
- in der Mitte den Widerspruch in Spielerbegriffen („zweite Kampfhandlung“),
- darunter die Korrekturwege aus der Engine-Meldung als Knöpfe: „Nur Auswahl (Text als Rollenspiel)“, „Nur Text (Auswahl entfernen)“, „Aktion + Nebenaktion wählen“.

Die Knöpfe setzen nur Entwurf und Modus und senden nie selbst (D3).

Zur Vorbeugung steht die gewählte Aktion als Chip vor dem Textfeld, daneben ein Umschalter „Rollenspiel – ändert nichts / Zusatzhandlung – wird gedeutet“.

**Im Prototyp:** Ausgangslage: Kampf gegen Feral Dog D auf ENGAGED.

Ablauf:
1. Der Spieler wählt auf der Bühne „Zurückweichen“ und tippt „i stab at the glassy body with my dagger“. Das ist der Originalfall P3-R-43002-N8-T1 #29.
2. Die Ablehnung erscheint als Konfliktkarte.
3. Er klickt „Nur Text“. Die Auswahl verschwindet, der Text bleibt stehen, und das Senden bleibt sein eigener Schritt.

Kontrollfall: Arcane Bolt mit dem Text „easy now, i came all this way“ im Modus Rollenspiel. Es gibt keinen Planner und keine Karte.

**Alte Einschränkung:** Im ST-Chat landen die HUD-Auswahl als generierter Spielersatz in mes und der getippte Text in derselben Nachricht (Phase 1 A.2 Nr. 6). Die Ablehnung erscheint als Systemzeile der Antwort. Ein eigener Eingabebereich in Overlay oder Client kann Auswahl und Text als getrennte, sichtbare Felder führen. Die Bindungsregel selbst bleibt.

**Architektur:** Die Konfliktdaten werden strukturiert gelesen (code bzw. plan.hud_conflict laut D6-Abschnitt), nicht aus dem Meldungstext geparst. Die Engine bleibt Entscheider; die Karte bietet nur Wege an.

Der Besitzstand gibt es nur im Experimentstand experiment/287-architecture-simplification, und die Übernahme ist nicht beschlossen. Prototypen dürfen also nicht stillschweigend A0 voraussetzen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (gpt_status): neue_studie — *Grund:* Die Analyse begründet selbst, dass UX-10 die Konfliktmeldung nicht abdeckt („ändert, wie die HUD-Handlung im Chat erscheint, nicht die Konfliktmeldung“). F.1 ordnet UI-29 nur UX-10 zu, und in Abschnitt C gibt es keine Idee für eine Konfliktkarte. Die Konfliktkarte ist also eine neue Studie.

<sub>Belege: - Register UI-29: alle Felder, u. a. besitzstand, rest, beobachtung, leitplanke, siehe ENT-426/ENT-433/UI-30. - Register ENT-433 - recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md §D6 (Umsetzung, natürliche Belege P3-R-43002-N8-T1 #29, P3-M-43003-N8-T3 #10) - avereth-engine/src/action_input.js:647, :686 - Masterplan §5.3 - Phase-1-Bericht F.1 (UI-29 → UX-10)</sub>

## UI-30 – HUD-Grundregeln nach D6: Nebenaktion plus getippter Angriff, Gesten bei einer HUD-Kapitulation, Einladung und Angriff in einer Nachricht

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: Fragen: (1) HUD-Nebenaktion als Hauptauswahl plus getippter Angriff automatisch kombinieren (D6-Variante V3, nicht umgesetzt)? (2) Gesten bei einer HUD-Kapitulation („I drop my knife“) als …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-30, UX-31

Alle drei Fragen sind Bindungs- und Spielregeln:
- (1) wie die Engine eine HUD-Nebenaktion und einen getippten Angriff kombiniert (KAMPF-01: Haupt- und Nebenaktion),
- (2) ob eine Geste bei der Kapitulation Gegenleistung oder Rollenspiel ist (KAMPF-07),
- (3) ob „eine Art je Nachricht“ für Einladung plus Angriff durchbrochen wird.
Die Entscheidung ist ausdrücklich bis nach dem Usertest zurückgestellt (ENT-441, Registerfeld bedingung).

Eine neue Oberfläche kann Frage (1) praktisch entschärfen: Die Kampfbühne bietet beide Slots, Nebenaktion und Hauptaktion, per Klick an. Die typisierte Kombination aus Nebenaktion und Angriff existiert als HUD-Auswahl. P3-W-43001-N8 #79 war jedoch eine falsche Ablehnung (Klasse 1): Beim Kampfbeginn fiel der Schritt weg, mit dem falschen Grund „no movement was declared“. Behoben ist das in N9-02 `71251a0c` (KAMPF-23, in .289 enthalten); bei #80 gelang dieselbe Wahl. Die Automatik V3 würde dann seltener gebraucht. Die Fragen (2) und (3) bleiben Regelfragen. Die UI darf sie nicht über Knopfkombinationen nebenbei entscheiden.

Phase-1-Zuordnung: keine (GPT §5: fehlt). GPT sieht aber ausdrücklich keinen Bedarf, zurückgestellte Mechaniken deshalb umzusetzen.

**Neues Bedienkonzept:** Die UI ersetzt die Regelentscheidung nicht, bietet aber einen Zugbaukasten auf der Kampfbühne:
- Zwei sichtbare Slots: „Bewegung/Nebenaktion“ und „Hauptaktion“.
- Darunter eine Satzvorschau dessen, was als Auswahl gesendet würde (z. B. „Näher gehen, dann Heavy Slash auf Wolf B“).

Bei „Kapitulieren“ trennt die Karte die Gegenleistung (Auswahl: ohne / Angebot) Das Wortfeld läuft im Textmodus, den der Spieler gewählt hat. Ein fester Rollenspielmodus für Gesten bei der Kapitulation entfällt, solange UI-30 (2) offen ist. Der Hinweis auf einen möglichen Widerspruch erscheint nur im Modus „Zusatzhandlung“.

Für Einladung plus Angriff bietet die UI keinen kombinierten Knopf.

**Im Prototyp:** Fall 1: Kampf gegen einen Banditen, Alaric hat 20 % HP (Fixture). Der Spieler wählt „Kapitulieren · ohne Gegenleistung“ und schreibt ins Wortfeld „I drop my knife“. Der Prototyp zeigt die Satzvorschau und den Hinweis zur offenen Regel.

Fall 2: Statt Nebenaktion im HUD plus getipptem Angriff stellt der Spieler beides per Klick zusammen („Näher gehen“ + „Heavy Slash“). Verglichen wird, wie oft die V3-Frage im Alltag überhaupt noch auftritt.

**Alte Einschränkung:** Dass Auswahl und Freitext gemeinsam in einer ST-Nachricht stehen (generierter Spielersatz in mes, Phase 1 A.2 Nr. 6), begünstigt Mischformen, die Regeln brauchen. „Eine Art je Nachricht“ ist dagegen eine Engine-Regel und keine ST-Grenze.

**Architektur:** Die UI kombiniert nie selbst Text und Auswahl; eine zweite Mechanik entsteht so nicht. Die Slots erzeugen nur vorhandene Auswahltypen. Über die Regeln entscheidet der Nutzer nach dem Usertest (Registerfeld bedingung). Die Leitplanke nach ENT-433 gilt: Bei echtem Widerspruch entscheidet die Engine nicht selbst.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (begruendung): Die typisierte Kombination aus Nebenaktion und Angriff existiert als HUD-Auswahl. P3-W-43001-N8 #79 war jedoch eine falsche Ablehnung (Klasse 1): Beim Kampfbeginn fiel der Schritt weg, mit dem falschen Grund „no movement was declared“. Behoben ist das in N9-02 `71251a0c` (KAMPF-23, in .289 enthalten); bei #80 gelang dieselbe Wahl. — *Grund:* recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md Z. 237; AVERETH_NUTZERTEST_AENDERUNGSINDEX.md Z. 623 und 669; AVERETH_N9_ABSCHLUSSKORREKTUR.md Z. 35. Mit git merge-base geprüft: 71251a0c ist Vorfahre von 9bef629d.
- [im Text korrigiert] *fragwuerdig* (neues_bedienkonzept): Das Wortfeld läuft im Textmodus, den der Spieler gewählt hat. Ein fester Rollenspielmodus für Gesten bei der Kapitulation entfällt, solange UI-30 (2) offen ist. Der Hinweis auf einen möglichen Widerspruch erscheint nur im Modus „Zusatzhandlung“. — *Grund:* Im Modus „Text ist nur Rollenspiel“ bleiben Worte mechanisch wirkungslos (D1–D7 Z. 231: #69 „leise Annäherung ohne Schleichwurf“). Ein Gestenfeld, das fest in diesem Modus läuft, beantwortet Frage (2) („Gesten als Rollenspiel statt Gegenleistung“) per Oberfläche. Genau das schließt die eigene Begründung aus („Die UI darf sie nicht über Knopfkombinationen nebenbei entscheiden“), ebenso Registerfeld bedingung und ENT-441. Außerdem kann im Rollenspielmodus gar kein Widerspruch entstehen; der Hinweis wäre dort falsch.

<sub>Belege: - Register UI-30: titel, status, entscheidung, rest, beobachtung, bedingung, leitplanke, siehe ENT-433/UI-29/KAMPF-07/KAMPF-01/ENT-441. - Register ENT-441 - recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md §D6 („Offen beim Nutzer“, P3-W-43001-N8 #79) - recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md (über ENT-441) - GPT-Review §5</sub>

## UI-I1 – Schematische Welt- und Reisekarte

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: Weltkarte bekannter Orte und Verbindungen  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-02, UX-40, UX-41, UX-42, UX-43, UX-44, UX-45

Ein Atlas mit Zoomstufen gehört ausdrücklich zum Nutzervorhaben. Das Spielerprofil stützt ihn: Reise- und Ortsfehler beendeten 8 von 19 Tests (Phase 1 A.4). User24 schlug übergeordnete Ziele mit aufklappbaren Unterorten vor, damit bei vielen Wegen mehr Platz bleibt (Registerfeld beobachtung).

Die Daten liegen vor:
- Ortshierarchie über parent (src/v4/domain.js:8, childrenOf :658)
- Wissensstand known 'reported'/'visited' mit Tag „gehört“ und „nur durch Bericht bekannt“ (src/v4/travel_options.js:130, :175)
- Ortsverlauf scene.history (Phase 1 A.3)

Heute gibt es nur eine Liste im Panel. GPT §2 sieht D als großen Atlas und eigenen Modus, nicht als stets sichtbare Hauptansicht.

Die Präzisierungen aus FP-02 gelten:
- arrivalFloor liefert eine Mindest- bzw. Basiszeit und keine ETA (src/v4/arrival.js:49).
- Eine Elternbeziehung ist keine Straßenkante.
- Doppelklick-Autoreise ist kritisch.

Phase-1-Zuordnung (UX-02, UX-40–45): Sie passt.

**Neues Bedienkonzept:** Der Atlas ist ein Bühnenmodus (Taste M) mit vier Zoomstufen: Welt › Reich › Stadt › Ort.

Darstellung:
- Das Layout wird topologisch aus dem parent-Baum berechnet und trägt den Stempel „Schematisch“.
- Besuchte Orte sind fest gezeichnet. Nur gehörte Orte sind gestrichelt und nennen ihre Quelle („gehört von Ossen“). Gerüchte ohne Lage stehen am Rand.

Ortskarte beim Anklicken: Art, zuletzt hier, bekannte Personen dort, aktive Aufträge dort, bekannte Gefahr.

Reiseplan:
- „Aufbrechen“ als typisierter go-Zug über dieselbe Zielquelle wie #go (D4).
- „✎ Als Entwurf“.
- Die Zeit erscheint nur als „mind. 60 min (Basis)“.
- Es gibt keine Autoreise per Doppelklick ohne ausdrückliches „Aufbrechen“.

Weitere Bedienung:
- Suche: Tippen filtert die Orte.
- Ein Wegpunkt-Pin ist eine rein lokale Markierung und kein Weltzustand.
- Der Ortspfad im Rahmen (Reich › Stadt › Ort) öffnet den Atlas auf der jeweiligen Stufe.
- Der Reiseteil der Aktionsleiste zeigt nur übergeordnete Ziele und klappt Unterorte auf (Wunsch User24).

**Im Prototyp:** Ausgangslage: gefilterter echter Spielstand aus User30. Alaric ist in der Gildenhalle von Alderwatch, ein Auftrag führt in den Dungeon Old Crown, und zwei Orte sind nur gehört.

Aufgabe: „Erst zum Händler am Markt, dann zum Dungeon.“

Ablauf:
1. Atlas öffnen, Reich → Alderwatch zoomen, „Markt“ suchen, „Aufbrechen“.
2. Danach Reiseplan zum Dungeon mit Basiszeit und dem allgemeinen Hinweis „Wegereignis möglich“.

Gemessen werden: Klicks bis zum richtigen Ziel, Fehlwahlen und ob ein gehörter Ort als sicher erreichbar missverstanden wird.

**Alte Einschränkung:** - Das Reise-HUD liegt im Panel der ST-Spalte, offen höchstens 46 % der Höhe (Masterplan §6.4). User24 berichtet, dass bei vielen Wegen der Platz fehlt.
- D1 („kein Seitenpanel, keine Breitenumschaltung“) verhindert eine angedockte Karte.

**Architektur:** Das Atlasmodell entsteht aus dem Spielerwissen, nicht aus der rohen Projektion (FP-01). Es enthält nur bekannte Orte und keine verborgenen Wege. Die Zielquelle bleibt travel_options.js, gemeinsam mit Klick und #go (Masterplan §5.2, D4).

Das berechnete Layout wird je Kampagne lokal gemerkt, damit neue Orte die alten nicht verschieben; das ist kosmetisch. Für Flächen, die viele alte Stände lesen, braucht es mitlaufende Verzeichnisse statt wiederholter Folds (Gegenreview .275 §9.8).

<sub>Belege: - Register UI-I1: titel, status, entscheidung, rest, leitplanke, nutzen, beobachtung, belege (Forschung I 02_KARTENENTWUERFE, User24). - testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md Z. 9 - avereth-engine/src/v4/travel_options.js:130, :175 - avereth-engine/src/v4/domain.js:8, :658 - avereth-engine/src/v4/arrival.js:49 - Phase-1-Bericht A.3, A.4, B.4, C.5, F.1 - GPT-Review §2, FP-02, P3</sub>

## UI-I2 – Erweitertes Abenteuerjournal

*Register:* teilweise · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: erweitertes Journal; erweitertes Abenteuerjournal UI-I2 aus vorhandenen Records; Q5 als Ganzes siehe H-A03/H-A05/H-A07  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-15, UX-64, UX-66, UX-123, UX-91

Große Bücher, darunter eine Chronik, gehören zum Nutzervorhaben. Laut Phase 1 A.3 hält die Engine bereits:
- Erinnerungen mit importance 1–10, Art, Ort und Zeugen,
- Wendepunkte ab Wichtigkeit 8 (knowledge.js:875),
- Absichten und Fäden mit Frist (commands.js:456).
Sichtbar ist davon heute nur #journal-Text und ein Auszug im Weltpanel.

GPT §3 trennt die Aufgaben: Chronik, Journal, Personen und Bestiarium sollen nicht mehrfach dieselben Fakten blättern lassen. ENT-156 verbindet Journal, Tatenbuch und Bestiarium zu einer Lebensbilanz ohne Zähler-Pflichtlisten; ENT-77 plant persönliche Vorhaben erst später.

Neu wichtig ist FP-01: Eine Chronik darf späteres Wissen nicht unbemerkt in frühere Einträge zurückschreiben.

Phase-1-Zuordnung (UX-15, UX-64, UX-123, d3): Sie passt.

**Neues Bedienkonzept:** Das Chronikbuch (Taste J) hat drei Register.

(1) Journal: angeheftete Aufträge mit Zielhäkchen, eigene Absichten mit Zitat des Spielers, Fäden mit Fristuhr. thread.plan bleibt verborgen.

(2) Chronik:
- Tagesleiste von Tag 1 bis n mit Strichen für Wendepunkte.
- Je Tag Einträge aus den Erinnerungen mit Ort, Zeugen und Uhrzeit.
- Filter: Kampf, Gespräch, Handel, Entdeckung.
- Wendepunkte als hervorgehobene Seite.

(3) Tatenbuch und Lebensbilanz: Taten aus feats, Klassen- und Skillverlauf, Gildenrang; keine Pflichtzähler (ENT-156).

Namen erscheinen im damaligen Wissensstand mit Zusatz „(heute bekannt als …)“. Jeder Eintrag verlinkt Ort (Atlas) und Personen (Personenbuch). Beim Laden einer Sitzung kann optional „Was bisher geschah“ als erste Seite erscheinen, ohne Modellaufruf.

**Im Prototyp:** Ausgangslage: gefilterter Spielstand nach rund 9 Spieltagen (User30), ergänzt um eine markierte Fixture mit Wendepunkt.

Ablauf: Der Spieler kehrt nach einer Woche Pause zurück und öffnet das Chronikbuch.

Aufgaben:
1. „Welchen Auftrag hattest du angenommen, und wer hat ihn vergeben?“
2. „Welcher Faden läuft bald ab?“

Gemessen wird die Zeit bis zur Antwort ohne Scrollen im Chat.

Kontrolle: Ein Eintrag von Tag 3 zeigt „hagerer Mann“ und nur als Zusatz „heute bekannt als Ossen“.

**Alte Einschränkung:** Heute erscheint das Journal nur als #journal-Text bzw. als drei Zeilen im Weltpanel (Phase 1 A.3, hud.js:212). Ursache sind die Leitregel „ein offenes Hauptpanel“ und die 46-%-Grenze (Masterplan §4, §6.4).

**Architektur:** Die Daten kommen nur aus Records bzw. der Faltung (Leitplanke „keine zweite Zustandsquelle“).

Der Anzeigename je Eintrag stammt aus dem damaligen Spielerlabel oder steht ausdrücklich als Zusatz da. Bei langen Chats braucht es einen mitlaufenden Index statt eines Folds je Tag (Gegenreview .275 §9.8).

thread.plan und Erzählerpläne werden nie gezeigt (Phase 1 A.3). Die Lebensbilanz bleibt ohne Bonus-XP und ohne neue Ziele (ENT-156).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (architektur_hinweis): Ergänzung: Der gespeicherte Erinnerungstext ist nicht der damalige Spielerstand. memoryText ersetzt nur {pc}, und Kampferinnerungen enthalten entityLabel. Der mitlaufende Index muss deshalb die Bezeichnung zum jeweiligen Zeitpunkt aus IDs und known_name führen und darf m.text nicht ungefiltert zeigen. — *Grund:* src/knowledge.js:1097–1112 (memoryText); src/engine.js:1192–1194 (Text mit entityLabel); knowledge.js:1155–1167 (playerLabel mit known_name).

<sub>Belege: - Register UI-I2: titel, status, entscheidung, besitzstand, rest, leitplanke, nutzen, beobachtung, siehe ENT-77/QUEST-12/WELT-24/ENT-156. - Register ENT-77, ENT-156 - Phase-1-Bericht A.3, F.1, F.6 d3 - GPT-Review §3, FP-01 - Gegenreview .275 §9.8</sub>

## UI-I3 – NPC-Verzeichnis

*Register:* teilweise · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: Verzeichnis; Korrektur siehe NPC-08; Übersicht bekannter Personen (Rolle, Erlebnisse, letzter Ort); heute #npc einzeln und Personenkarten F9  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-11, UX-50, UX-51, UX-52, UX-53

Ein Personenbuch ist Teil der „großen Bücher“. Die Daten liegen im Personenmodell bereits vor:
- sharedHistory mit viewer 'pc'
- momentsWith
- agreementsWith
- Rolle aus truth(…'occupation')
(src/ui/model/people.js:29–40)
Für abwesende Begleiter gibt es lastSeen in partyView. Heute gibt es Karten nur für Anwesende.

Mit Porträts (UX-51) und Figuren auf der Bühne wächst der Bedarf nach einer durchgehenden Personenidentität: dieselbe Silhouette bzw. dasselbe Porträt auf Bühne, im Buch und am Stichwort.

Die Grenzen bleiben:
- F9 und ENT-90: nur Alarics Miterlebtes.
- ENT-94: Ein Korrekturpfad kommt später; kein freies Editieren.
- Haltungswerte werden nie gezeigt (Phase 1 D.3).

Phase-1-Zuordnung (UX-11, UX-50–53): Sie passt.

**Neues Bedienkonzept:** Personenbuch (Taste P).

Linke Seite, Verzeichnis:
- Porträt: generisch nach Rolle und fest je NPC-ID; Initialen als Rückfall.
- Name oder Spielerbezeichnung („Wirt der Grauen Gans – Name unbekannt“).
- Rolle und „zuletzt gesehen“ lesbar formuliert („Markt, Tag 9 mittags“).
- Filter: anwesend, Begleiter, Gilde, Händler, alle; dazu eine Suche.

Rechte Seite, Personenseite:
- gemeinsame Geschichte, letzte Momente,
- offene Absprachen und Schulden,
- Link auf den Ort im Atlas,
- Aktionen nur, wenn die Person anwesend ist (Ansprechen ✎, Handeln, Geben…).

Es gibt keine Haltungsbalken. In der Erzählung öffnet ein Stichwort-Link auf einen bekannten Namen die Seite. Auf der Bühne erscheinen Anwesende mit derselben Porträt- bzw. Silhouettenzuordnung.

**Im Prototyp:** Fixturewerte sind markiert.

Ablauf: Der Spieler sucht die Schmiedin, bei der er vor drei Tagen etwas vereinbart hat. Er öffnet das Personenbuch und wählt den Filter „Händler“. Der Eintrag lautet „Schmiedin · zuletzt Alderwatch, Schmiede, Tag 6“. Die Seite zeigt die offene Absprache und den Atlas-Link.

Kontrollen:
- Eine Person, deren Namen Alaric nie hörte, erscheint nur mit Bezeichnung.
- Ihre Haltung und ihre Pläne erscheinen nirgends.
- Ändert man verborgene Felder im Zustand, bleibt die Anzeige gleich.

**Alte Einschränkung:** Personenkarten gibt es nur für Anwesende im Reiter „Anwesende“. Ursache sind ein offenes Panel und die 46-%-Grenze (Masterplan §4, §6.4); eine Übersicht über Abwesende hatte dort keinen Platz.

**Architektur:** Wie bei E10 braucht es eine Erlaubnisliste der Felder mit Modelltest (Masterplan E10, Zeile 8) und die Geheimhaltungsprobe. Namen kommen aus sceneHandle bzw. playerLabel.

Abwesende Personen brauchen einen mitlaufenden Index aus Records statt eines Folds je Person.

Die Porträtzuordnung ist lokal und kosmetisch. Das Bild darf keine verborgene Eigenschaft verraten: Es wird nach Spielerbezeichnung und Rolle gewählt, nicht nach interner Art oder verborgenem Fakt.

<sub>Belege: - Register UI-I3: titel, status, entscheidung, besitzstand, rest, leitplanke, nutzen, beobachtung, siehe NPC-08/NPC-14/ENT-90/ENT-94. - Register ENT-90, ENT-94 - avereth-engine/src/ui/model/people.js:29–40 - avereth-engine/src/party.js:624–635 (partyView, lastSeen) - Masterplan E10 - Phase-1-Bericht A.3, C.6, D.3, F.1 - GPT-Review §3, FP-01</sub>

## UI-I4 – Bestiarium

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: Ansicht aus vorhandenem Wissen  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-121, UX-35, UX-36

Mit einer Kampfbühne und 2D-Figuren rückt das Bestiarium vom Extra in den Kern:
- Die Bühne zeigt Archetyp-Silhouetten.
- Das Bestiarium zeigt, was Alaric über diese Wesen weiß.
- UX-35 „Was weiß Alaric?“ speist Taktikhinweise aus genau diesem Wissen.

Datenbasis: Jede Kampferinnerung führt die Gegner als IDs (who) und im fightRecord. Der gespeicherte Text nutzt entityLabel (e.name bzw. ersten Deskriptor), nicht playerLabel. Bestiariumseinträge sind deshalb aus den IDs über playerLabel bzw. die Basis von sceneHandle zu beschriften, nie aus m.text. (killed, fled, surrendered, accepted terms, survived), Ort und Zeit sowie einen fightRecord (src/engine.js:1187–1200). Die Stufen gesehen → bekämpft → besiegt sind daraus ohne neue Mechanik ableitbar.

Für „Eigenheiten bekannt“ und Populationsbesonderheiten (Forschung G, G-29) bräuchte es gebuchte Wissensfakten. Das ist Mechanik und liegt außerhalb der UI.

Die Leitplanke nach ENT-22 bleibt: keine Artendatenbank.

Phase-1-Zuordnung (UX-35, UX-121): Sie passt.

**Neues Bedienkonzept:** Das Bestiarium ist ein Buch (Taste B) und zugleich ein Tooltip auf der Bühne.

Einträge stehen je Spielerbezeichnung der Art („Wolf“, „Feral Dog“, „glasiges Wesen“). Jeder Eintrag zeigt:
- ein Wissenssiegel: gesehen, bekämpft oder besiegt,
- gesehene Rangbuchstaben und Stufen,
- die eigene Kampfbilanz: Begegnungen und Ausgang,
- die Orte der Begegnungen mit Atlas-Link,
- Wirkungen nur dann, wenn sie gebucht und erlebt wurden.

Die Silhouette ist dieselbe Archetypgrafik wie auf der Kampfbühne. Für Ungesehenes gibt es keinen Eintrag und keine „???“-Plätze.

Auf der Kampfbühne öffnet ein Rechtsklick auf einen Gegner „Was weiß Alaric?“ mit zwei bis drei Zeilen aus dem Eintrag.

**Im Prototyp:** Ausgangslage: Fixture mit drei Wolfskämpfen (alle killed) und einer Begegnung mit einem Ghul, der überlebt hat.

Ablauf:
1. Das Bestiarium zeigt „Wolf · besiegt ×3 · Thornheart-Umland“ und „Ghul · bekämpft · überlebt“.
2. Im nächsten Wolfskampf öffnet der Spieler „Was weiß Alaric?“. Er sieht nur Bilanz und Orte, keine HP- oder Abwehrwerte, die er nie erfahren hat.

Kontrolle: Zwei gleich aussehende Wesen verschiedener interner Art fallen nicht durch getrennte Einträge auf.

**Alte Einschränkung:** Es gibt keine spezifische Layout-A-Grenze. Heute ist das Wissen nur über #combat (Encounter-Audit, read-only) bzw. #log erreichbar, weil eine Buchfläche fehlt.

**Architektur:** Abgrenzung zu ENT-22: Einträge entstehen nur aus Records, ohne Inhaltsdatenbank.

Gruppiert wird nach Spielerlabel, nicht nach versteckter Art-ID. Sonst entsteht ein Leck: Die Anzahl der Einträge würde verraten, was gleich aussieht, aber verschieden ist.

Wissen über Eigenheiten bräuchte einen eigenen Mechanikauftrag, also gebuchte Wissensfakten. Die Ansicht liest Erinnerungen und schreibt nichts.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (begruendung): Jede Kampferinnerung führt die Gegner als IDs (who) und im fightRecord. Der gespeicherte Text nutzt entityLabel (e.name bzw. ersten Deskriptor), nicht playerLabel. Bestiariumseinträge sind deshalb aus den IDs über playerLabel bzw. die Basis von sceneHandle zu beschriften, nie aus m.text. — *Grund:* src/engine.js:1192–1194 baut den Text mit entityLabel. knowledge.js:1139–1142 gibt dafür e.name zurück. playerLabel (knowledge.js:1155–1167) ist laut Kommentar die Spieleransicht und beachtet known_name. Sonst gelangen Namen ins Buch, die Alaric nie gehört hat (FP-01).
- *ergaenzung* (begruendung): „Bekämpft“ und „besiegt“ (fate: killed, fled, surrendered, accepted terms, survived) lassen sich aus den Kampferinnerungen ableiten. „Gesehen“ ohne Kampf lässt sich daraus nicht ableiten. Dafür braucht es eine eigene belegte Wahrnehmungsquelle, sonst entfällt die Stufe. — *Grund:* fightMemory entsteht nur am Kampfende (src/engine.js:1187–1200). Eine Begegnung ohne Kampf hinterlässt keine solche Erinnerung.
- *ergaenzung* (alte_einschraenkung): Alarics erworbenes Wissen über Wesen steht heute nur verstreut in #log. #combat ist ein Audit mit vollständigen Gegnerwerten und keine Quelle für Spielerwissen. — *Grund:* src/commands.js:344–358 gibt Level, Rang, HP, ATK, DEF, MDEF und DefeatXP aus. Das widerspricht der eigenen Kontrolle der Analyse („keine HP- oder Abwehrwerte, die er nie erfahren hat“).

<sub>Belege: - Register UI-I4: titel, status, entscheidung, rest, leitplanke, nutzen, beobachtung, siehe ENT-22/MON-07/ENT-156. - Register ENT-22 (grund: „UI-I4 ist eine Spieleransicht erworbenen Wissens, keine Artendatenbank“) - avereth-engine/src/engine.js:1187–1200 (fightMemory) - avereth-engine/src/commands.js:36 (#combat) - Phase-1-Bericht C.4 (UX-35, UX-36), C.13 (UX-121), F.1 - GPT-Review §3, FP-01</sub>

## UI-I5 – Erweiterter Ausrüstungsvergleich

*Register:* teilweise · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: erweiterter Vergleich; erweiterter Vergleich UI-I5  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-70, UX-71

Die Engine berechnet den Vergleich selbst. equipmentComparison (src/v4/items.js:211–219) liefert Rang, Qualität, ATK/MATK/DEF/MDEF „equipped alt, ±Δ → neu“ und die Rangsperre. Genutzt wird die Funktion an mehreren Stellen:
- im Inventarmodell (panes.js:145), dort als Aufklapper „Vergleich“ (hub.js:198),
- in den Angebotskarten des Handels (items.js:230),
- bei #item (commands.js:299).
Die Leitplanke „keine zweite Berechnung“ ist deshalb gut erfüllbar.

In einem großen Inventar- und Charakterbuch mit Ausrüstungsfigur (d2; GPT §6 „Ausrüstungspapierpuppe“) wird der Vergleich zum nebeneinanderstehenden Paar beim Überfahren, statt hinter einem Aufklapper zu liegen.

ENT-158 bleibt: Bossbeute wird beobachtet; ein vorsorglicher UI-Patch gilt nicht als Motivationsfix.

Phase-1-Zuordnung (UX-70, UX-71): Sie passt.

**Neues Bedienkonzept:** Inventarbuch (Taste I): links die Ausrüstungsfigur mit Slots nach gear.json, rechts das Gepäckraster.

Überfahren eines Gegenstands öffnet neben dem angelegten Stück eine Vergleichskarte:
- Rang und Qualität,
- je Wert eine Zeile alt → neu mit grünem bzw. rotem Δ,
- Rangsperre rot mit Grund („nutzbar ab Rang E“).

Ausrüsten geschieht per Ziehen auf den Slot oder per Klick auf „Ausrüsten“. Das ist eine Systemaktion (F2). Mit einem Gegner in der Nähe ist sie gesperrt und nennt den Grund (adminBlocked).

Im Handelsmodus zeigt die Angebotskarte dieselbe Vergleichskarte, aber nur für Ware mit bekanntem Profil.

**Im Prototyp:** Ausgangslage: Nach einem Bosskampf liegt eine Sonderwaffe im Gepäck (Fixture).

Ablauf:
1. Der Spieler fährt über die Waffe. Die Vergleichskarte zeigt ATK +Δ und die rote Rangsperre.
2. Danach fährt er über ein Lederwams. Es zeigt DEF +Δ.
3. Er zieht das Wams auf den Rüstungsslot. Das Ergebnis erscheint als Systemzeile ohne Erzählung.

Kontrolle: Mit einem wachen Gegner in der Szene ist das Ziehen gesperrt, und der Grund wird genannt.

**Alte Einschränkung:** Der Vergleich ist ein Aufklapper in einer Listenzeile des Inventar-Reiters. Ursache sind ein offenes Panel und die 46-%-Grenze (Masterplan §4, §6.4).

**Architektur:** equipmentComparison liefert heute eine Textzeile. Eine grafische Darstellung braucht eine strukturierte Variante derselben Funktion mit derselben Rechnung, ähnlich dem Vorschlag skillRows() in Fable U3. Die UI darf die Zeichenkette nicht parsen oder nachrechnen.

Drag & Drop ist nur eine alternative Geste für denselben Systembefehl. Händlerware wird nur mit bekanntem Profil verglichen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-70","UX-71"] plus Detailstudie d2 (Charakterbuch mit Ausrüstungsfigur) — *Grund:* UX-62 (C.7) ist der Attribut-Stepper für #assign und hat mit dem Ausrüstungsvergleich nichts zu tun. Die Ausrüstungsfigur steht in F.6 d2 (Marke 1) bzw. in GPT §6 („Ausrüstungspapierpuppe“).
- [im Text korrigiert] *faktisch_falsch* (phase1_ux): ["UX-70", "UX-71"] — *Grund:* UX-62 ist laut Phase 1 C.7 der „Attribut-Stepper“ (± je Attribut, #assign, F2). Er deckt keinen Ausrüstungsvergleich ab. F.1 ordnet UI-I5 nur UX-70/UX-71 zu, und die eigene Begründung bestätigt auch nur diese beiden. UX-62 steht zwar in Detailstudie d2 (Charakterbuch), hat aber mit UI-I5 nichts zu tun.

<sub>Belege: - Register UI-I5: titel, status, entscheidung, besitzstand, rest, leitplanke, nutzen, beobachtung, siehe ENT-158. - Register ENT-158 - avereth-engine/src/v4/items.js:211–219, :230 - avereth-engine/src/ui/model/panes.js:145 - avereth-engine/src/ui/view/hub.js:198 - avereth-engine/src/commands.js:299 - recherche/AVERETH_279_FABLE_CODE_REVIEW.md U3 - Phase-1-Bericht C.8, F.1, F.6 d2 - GPT-Review §6</sub>

## UI-I6 – Individuell konfigurierbare HUDs

*Register:* teilweise · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: individuell konfigurierbare Anzeige (F4 b/c: ältere HUDs ausblenden, Einstellung immer/nur ältere/nie)  
*Kategorie:* **durch neues Konzept ersetzen** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-100, UX-101, UX-01

Der Rest ist an das gespeicherte HUD-Markup unter Antworten gebunden: „ältere HUDs ausblenden, Einstellung immer/nur ältere/nie“. Davon ist schon viel erledigt:
- E4-C (ENT-72) blendet redundante alte Charakter- und Party-HUDs aus.
- Seit .280 werden sie ohne Einstellung gar nicht mehr erzeugt (Kanon §9).
- Übrig sind Weltpanel und Kampfpanels; laut Fable U4 wiederholt das Weltpanel die Statusleiste.

In einem Rahmen zeigt der Rahmen den aktuellen Stand, und der Verlauf zeigt Erzählung und Handlungsmarken. Gespeicherte Alt-HUDs werden zu einer Detailansicht des Verlaufs. Die F4-Frage verschiebt sich, bleibt aber offen. Historische Weltpanels standardmäßig auf einen Zeitstempel zu verkürzen ist genau die Ausblendung, die F4 bis nach persönlicher Spielerfahrung zurückstellt. Im ST-Overlay bleibt das gespeicherte Markup in den Nachrichten. Das braucht eine Nutzerentscheidung.

An ihre Stelle treten Dichteprofile (UX-100: Immersion / Abenteuer / Kommandotisch) und einklappbare Rahmenteile. GPT §3 sagt: „Ein paar konsistente Dichtevarianten … keine Pflicht zu vielen Themes“. Phase 1 D.3 rät von frei verschiebbaren Fenstern ab.

Phase-1-Zuordnung (UX-100): Sie passt.

**Neues Bedienkonzept:** Drei Dichteprofile als Schalter im Rahmen:
- Immersion: Rahmen nur mit Ortspfad, Tageszeit und HP-Band; Seitenspalten eingeklappt; große Bühne; Zahlen nur bei Änderung.
- Abenteuer (Standard): Charakter- und Szenenspalte sichtbar, Zahlen an den Ressourcen.
- Kommandotisch: alle Zahlen, Würfe aufgeklappt, Protokollspalte statt Bild.

Je Profil lassen sich die Seitenspalten ein- und ausklappen; die Wahl wird lokal gespeichert. Frei verschiebbare Fenster gibt es nicht.

Historische HUDs erscheinen im Verlauf nur als einzeiliger Zeitstempel an der Nachricht („Stand Tag 6, 14:20“). Ein Klick öffnet den gespeicherten Stand als Seitenansicht. So bleibt Weltwissen erreichbar (ENT-72).

**Im Prototyp:** Dieselbe Szene (Markt, Handel mit einem Fellhändler) läuft nacheinander in allen drei Profilen. Das entspricht X6 aus Phase 1.

Fragen an den Spieler:
- Welches Profil würdest du im Alltag wählen?
- Fehlt dir in „Immersion“ etwas?
- Stört dich in „Kommandotisch“ die Dichte?

Zusätzlich klickt er auf einen alten Zeitstempel. Es erscheint das gespeicherte Welt-HUD von damals, ohne den aktuellen Stand zu verdecken.

**Alte Einschränkung:** F4 und die Einstellung „Altes Charakter- und Party-HUD in den Antworten zeigen“ gibt es nur, weil der Zustand als Markup in ST-Nachrichten gespeichert und unter jeder Antwort angezeigt wird (Masterplan §5.1, Kanon §9).

**Architektur:** Die Profile sind reine Ansicht über dieselben Modelle; die Einstellungen liegen lokal (wie bei IMM). Gespeichertes HUD-Markup alter Antworten bleibt unverändert (ENT-72: gespeicherte historische Zustände nicht löschen).

Bei der Neuordnung der Einstellungen werden auch die überschneidenden Einstellungen hud und legacyHud zusammengeführt (Fable U5; src/hud.js:383 hudMode).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Die F4-Frage verschiebt sich, bleibt aber offen. Historische Weltpanels standardmäßig auf einen Zeitstempel zu verkürzen ist genau die Ausblendung, die F4 bis nach persönlicher Spielerfahrung zurückstellt. Im ST-Overlay bleibt das gespeicherte Markup in den Nachrichten. Das braucht eine Nutzerentscheidung. — *Grund:* F4 (Masterplan §3a, „verbindlich“) sagt: „Keine vorzeitige Entfernung; über eine Ausblendoption wird nach persönlicher Spielerfahrung entschieden.“ register.json UI-I6 hat dazu bedingung „nach Spielerfahrung (F4)“ und nutzen „F4 zunächst wie beschlossen beibehalten“. Das Konzept entscheidet diese Frage stillschweigend vorweg.

<sub>Belege: - Register UI-I6: titel, status, entscheidung, besitzstand, rest, bedingung, nutzen, beobachtung (E4-C), siehe UI-23/ENT-72. - Register ENT-72 - 02_DESIGN_KANON.md §9 (Seit .277/.280) - recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F4 - recherche/AVERETH_279_FABLE_CODE_REVIEW.md U4, U5 - avereth-engine/src/hud.js:383 - Phase-1-Bericht C.11 (UX-100), D.3, E.1 X6, F.1 - GPT-Review §3</sub>

## UI-I7 – Optionale Hintergrundmusik und Umgebungsgeräusche

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Fachplan IMM, 02.12.2026); Bestätigte IMM1–IMM12 nach Inhalt, O3-A/O4-B und GPT-IMM-01–05; umgesetzt in Build .283 (technische Abnahme 9fce9429; Restkorrektur GPT-283-R1–R3 e2f1db16, GPT-Restpatchreview mit R6-Korrektur 9c25d4ea, Installationsreferenz 6699fb75; begrenzter GPT-Abschlussreview §7 erledigt; weitere manuelle A1–A12-Fälle offen). …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-06, UX-80, UX-82, UX-84, UX-92, UX-04

Das System ist umgesetzt: zwei Kanäle, Vorrangtabellen in src/ui/model/audio_select.js, die Leiste in src/ui/view/atmosphere_bar.js. Der Nutzer wünscht für die neue Oberfläche ausdrücklich „Musik und Ambiente situativ“, und dieses System ist die Grundlage dafür.

Mit Bühnenmodi (Kampf, Atlas, Handel, Rast) wird die Kopplung wichtiger. Dieselbe Situationsableitung atmosphereSituation (src/ui/model/atmosphere.js:192) kann Bühne, Bild und Ton speisen.

Der Spielerwunsch aus User23 lautet: Umgebung oft zu leise, die Schmiede eventuell nur mit Umgebung. Ein Mischpult im Rahmen ist dafür der natürliche Ort.

Die Form „Leiste unter der Statusleiste“ (ENT-387, O3-A) ist an Layout A gebunden und wird im Rahmen ersetzt (form_ueberholt). Medienmeldungen gehören nicht in den Status (Phase 1 A.2 Nr. 9, UX-06). Ein Kanal für Ereignisklänge (UX-82) fehlt bisher.

Phase-1-Zuordnung (UX-06, UX-80, UX-84): Sie passt. UX-82 ist eine sinnvolle Ergänzung.

**Neues Bedienkonzept:** Audio wird Teil des Rahmens.
- In der Rahmenleiste sitzt ein Klangsymbol: Klick schaltet stumm, das Mausrad regelt die Gesamtlautstärke.
- Ein langer Klick öffnet das Mischpult: Regler für Musik, Umgebung und Effekte; Sperren, Titelwahl, Automatik, Aus.

Bühnenmodus und Audiosituation sind gekoppelt:
- Kampfbühne → Kampfmusik; Boss nur bei boss.
- Atlas → Musik der aktuellen Lage, nicht des angeschauten Ziels.
- Handel → die Ortsmusik bleibt.

Der Wunsch „Schmiede nur Umgebung“ wird zur Spielersperre je Ort, lokal gespeichert. Medienfehler und „Mediendateien prüfen“ stehen nur im Einstellungsbuch, nicht in der Hauptfläche.

**Im Prototyp:** Ablauf:
1. Markt: Marktmusik und Marktumgebung.
2. Atlas öffnen: Die Musik bleibt Marktmusik, weil Alaric noch am Markt steht.
3. „Aufbrechen“ zur Schmiede: Umgebung mit Hammerklang, Musik per Ortssperre aus.
4. Kampf im Umland: Kampfmusik, die Umgebung bleibt Wald.
5. Nach dem Kampf setzt die Musik an der Merkstelle wieder ein.

Der Spieler stellt die Umgebung lauter und beurteilt den Mix. Wiedergabe nur mit lokal installierten Medien.

**Alte Einschränkung:** - Die Position „eigenständige Leiste als Geschwister unter der Avereth-Statusleiste“ (ENT-387) ist durch Layout A bedingt.
- Der Abgleich mit SillyTavern Dynamic Audio (ENT-392) ist durch ST bedingt.
- Medienhinweise erscheinen mitten im Status (Phase 1 A.2 Nr. 9).

**Architektur:** Für Musik und Umgebung gilt die Leitplanke unverändert: Kampf ändert nur die Musik, kein Zug wartet auf Medien, keine Modellrequests. Drei Teile des Konzepts gehen über sie hinaus und brauchen eine eigene Nutzerentscheidung: der Effekte-Regler bzw. die UI-Klänge (UX-82) als dritter Kanal, ein Herzschlag-Ambience bei niedrigen HP (UX-04), das im Kampf den Umgebungskanal ändern würde, und eine ortsabhängige Musikabschaltung („Schmiede nur Umgebung“). Die heutige Sperre hält dagegen einen Titel fest (atmosphere_bar.js:35).

Die Atlasansicht darf die Musik nicht nach dem angeschauten Ziel wählen. Lesen ist folgenlos, und der Ton würde sonst Eigenschaften des Ziels verraten.

Ereignisklänge kommen nur aus gebuchten, wahrnehmbaren Ereignissen und erst zum Enthüllungszeitpunkt (FP-03).

Im ST-Overlay bleiben der Dynamic-Audio-Abgleich (ENT-392) und das Autoplay-Warten nötig. Im eigenen Client entfällt Dynamic Audio. Die Medieninstallation folgt weiter ENT-393.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (architektur_hinweis): Für Musik und Umgebung gilt die Leitplanke unverändert: Kampf ändert nur die Musik, kein Zug wartet auf Medien, keine Modellrequests. Drei Teile des Konzepts gehen über sie hinaus und brauchen eine eigene Nutzerentscheidung: der Effekte-Regler bzw. die UI-Klänge (UX-82) als dritter Kanal, ein Herzschlag-Ambience bei niedrigen HP (UX-04), das im Kampf den Umgebungskanal ändern würde, und eine ortsabhängige Musikabschaltung („Schmiede nur Umgebung“). Die heutige Sperre hält dagegen einen Titel fest (atmosphere_bar.js:35). — *Grund:* Die Leitplanke in register.json UI-I7 lautet „Zwei unabhängige Kanäle … Kampf ändert grundsätzlich nur die Musik“. Das Mischpult mit Effekten, UX-82 und UX-04 (beide in phase1_ux) widersprechen dem wörtlich. Außerdem sind UX-82 laut Phase 1 C.9 „UI-Klänge (Blättern, Münzen, Siegel)“ und keine Ereignisklänge. Zur Ortsregel sagt das Spielerwunschfeld: „Konkrete Mischungs-/Ortsregel nicht beschlossen“.

<sub>Belege: - Register UI-I7: alle Felder, u. a. besitzstand, leitplanke, spielerwunsch User23, beobachtung, siehe ENT-385/387/388/391/392/393/399/UI-19. - Register ENT-387, ENT-392, ENT-393 - avereth-engine/src/ui/model/audio_select.js:11–25 - avereth-engine/src/ui/model/atmosphere.js:192 - avereth-engine/src/ui/view/atmosphere_bar.js - Phase-1-Bericht A.2 Nr. 9, C.9, F.1</sub>

## UI-I8 – Inventarsuche und Filter

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Nutzer (Ideenvorrat 30.11.); Erweiterungsidee, kein Implementierungsauftrag) · Rest: Suche/Filter in langen Kampagnen auf Basis von E7  
*Kategorie:* **wird einfacher** · *UI-Bezug:* mittel · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-70, UX-25

inventoryModel gruppiert das Gepäck bereits nach Kategorie (CATEGORY, src/ui/model/panes.js:147). Suche, Filter und Sortierung fehlen.

B14 bzw. ENT-366 legen fest: zuerst gleichwertige Stapel übersichtlich darstellen und dabei einzelne IDs und tatsächliche Mengen auswählbar halten. Physisch zusammengeführt wird nur bei mechanischer Gleichwertigkeit.

Ein großes Inventarbuch hat Platz für Suchfeld, Filterchips und Sortierung. Die Befehlspalette (UX-25) kann Gegenstände auch von außerhalb finden.

GPT FP-06 sagt: Anzeige gruppieren, exakte IDs und Mengen erhalten; keine Änderung von Eigentum, ID oder Preis.

Phase-1-Zuordnung (UX-70): Sie passt; UX-25 ergänzt sie sinnvoll.

**Neues Bedienkonzept:** Kopfzeile des Inventarbuchs:
- Suchfeld: Tippen filtert sofort nach Namen.
- Filterchips nach Engine-Feldern: die Kategorien aus inventoryModel (Ausrüstung, Verbrauchsgüter, Nahrung, Werkzeug und Sonstiges; panes.js:108 CATEGORY), dazu „Auftrag“ aus for_quests und „Beute“ nur als Herkunftsfilter (source.how = loot).
- Sortierung nach Rang, Menge, Herkunft oder „zuletzt erhalten“.

Anzeigestapel: Gleiche Anzeigenamen mit gleichen relevanten Eigenschaften werden als „Wolfsfell ×7“ gezeigt. Aufgeklappt erscheinen die Einzel-IDs mit Herkunft, Frische und Auftragsbindung. Unterschiede in Qualität oder Auftragsbindung trennen den Stapel sichtbar.

Die Mengenwahl beim Handeln, Geben und Fallenlassen sitzt am Stapel. Strg+K findet Gegenstände aus jeder Ansicht.

**Im Prototyp:** Ausgangslage: Spielstand mit rund 40 Gegenständen, als Fixture aus einem langen Archivchat.

Aufgabe: 5 auftragsgebundene Wolfsfelle für die Abgabe finden und 3 freie verkaufen.

Ablauf:
1. Der Filter „Auftrag“ zeigt die gebundenen Felle.
2. Der Stapel „Wolfsfell ×8“ teilt sich sichtbar in „×5 (Auftrag Wolfsplage)“ und „×3“.

Kontrollen: Verschiedene IDs werden nicht zusammengelegt, und verkauft werden nur die 3 freien.

**Alte Einschränkung:** Der Inventar-Reiter teilt sich die 46-%-Fläche mit Tab-Zeile und Entwurf (Masterplan §6.4; Gegenreview .275 C11). Für Suche und Filter war dort kein Platz.

**Architektur:** Gruppiert wird nur in der Ansicht. Exakte IDs und Mengen bleiben Grundlage der Auswahl (ENT-366, FP-06). Herkunft, Rang und Frische kommen aus den Objektfeldern (Phase 1 A.3: panes.js source.how, fresh_until).

Suche und Filter sind lokaler UI-Zustand und lösen keinen Aufruf aus (Masterplan Leitregel 4).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-70", "UX-25"] — *Grund:* UX-74 ist die „Am Boden“-Liste: nach dem Kampf Einzel- und Alles-Aufnehmen per #take (Phase 1 C.8). Mit Suche, Filter oder Sortierung im Gepäck hat das nichts zu tun. Die Begründung rechtfertigt auch nur UX-70 und UX-25.
- [im Text korrigiert] *fragwuerdig* (neues_bedienkonzept): - Filterchips nach Engine-Feldern: die Kategorien aus inventoryModel (Ausrüstung, Verbrauchsgüter, Nahrung, Werkzeug und Sonstiges; panes.js:108 CATEGORY), dazu „Auftrag“ aus for_quests und „Beute“ nur als Herkunftsfilter (source.how = loot). — *Grund:* Die Chips weichen von der Engine-Einteilung ab. „Nahrung“ ist eine eigene useOf-Kategorie und fehlt. „Beute“ ist keine Nutzungskategorie, sondern eine Herkunft. Erfindet die UI eine eigene Einteilung, entsteht eine zweite Wahrheit. Die Begründung selbst stützt sich auf CATEGORY.
- *ergaenzung* (architektur_hinweis): Herkunft, Rang und Frische stehen in den Objektfeldern: source {turn, how} (z. B. src/v4/loot.js:198), fresh_until und spoiled (src/v4/items.js:597/601), Rang und Qualität über profileOf. inventoryModel (panes.js:117–150) gibt sie in .289 nicht aus (Rückgabe nur id, name, units, use, quest, compare usw.). Das Modell braucht eine strukturierte Erweiterung; die Ansicht leitet nichts selbst ab. — *Grund:* Codestichprobe: panes.js in .289 enthält weder source.how noch fresh_until (grep leer). Der Verweis aus Phase 1 A.3 auf panes.js:127 trifft im Stand .289 nicht mehr zu. Die Kategorie „einfacher_mit_neuer_ui“ hält, setzt aber diese Modellerweiterung voraus.

<sub>Belege: - Register UI-I8: titel, status, entscheidung, rest, nutzen, beobachtung (B14), siehe ENT-366. - Register ENT-366 - avereth-engine/src/ui/model/panes.js:117–150 - Phase-1-Bericht A.3, C.8 (UX-70, UX-74), C.3 (UX-25), F.1 - GPT-Review §3, FP-06</sub>

## Gruppenfazit des Bewertungsagenten

Gewertet wurden 17 Einträge: UI-22 bis UI-30 und UI-I1 bis UI-I8.

**Verteilung der Hauptkategorien**
- gewinnt_bedeutung (6): UI-23, UI-I1, UI-I2, UI-I3, UI-I4, UI-I7
- einfacher_mit_neuer_ui (5): UI-25, UI-26, UI-29, UI-I5, UI-I8
- ersetzen_durch_neues_konzept (3): UI-24, UI-27, UI-I6
- form_ueberholt (1): UI-22
- automatisch_erfuellt (1): UI-28
- ausserhalb_ui (1): UI-30

**GPT-Status**
- bereits_enthalten (11): UI-24, UI-28, UI-29, UI-I1 bis UI-I8
- neue_studie (5): UI-22, UI-23, UI-25, UI-26, UI-27
- ausserhalb_ui (1): UI-30

**Prüfung der Phase-1-Zuordnung (F.1)**
Die Zuordnung passt bei den UI-I-Einträgen und bei UI-28. Bei fünf Einträgen ist sie zu schmal oder schief:
- UI-22: UX-101 deckt nur die Zugänglichkeit ab.
- UI-24: Es fehlen UX-72, UX-73 und UX-110.
- UI-25: UX-26 ist Autocomplete, keine Zielwahl.
- UI-26: Gefahrenzeile und Begleiterrang fehlen.
- UI-29: UX-10 betrifft die Anzeige der Handlung, nicht die Konfliktmeldung.

**Codebefunde am Stand .289, die bei der Auswertung zu klären sind**
Das Register wird hier nicht geändert.
- Zielknöpfe bei mehrdeutigem Ziel existieren seit fc686cc0 (28.11.2026): hud.js:371 targetChoices, runtime.js:1161, action_composer.js:677–685. Der Status von UI-25 „nicht umgesetzt“ wirkt deshalb veraltet oder meint den engeren Teil „vor Kampfbeginn“.
- Der Begleiterrang steht in partyView (party.js:635). Der Rest von UI-26 „Begleiterrang nicht belegt“ ist entsprechend abzugleichen.

**Wichtigste Erkenntnis**
Für viele Einträge hält die Engine die nötigen Daten bereits strukturiert vor:
- target_question
- equipmentComparison
- rules.json xp.rank_gap
- fightMemory
- Ortsbaum mit known
- sharedHistory
- atmosphereSituation

Bei diesen Einträgen ist die Sperre vor allem räumlich. Sie kommt aus dem alten HUD (D1, 46 %, ein Panel, F3, F4, ST-Spalte), nicht aus fehlender Mechanik.

**Was eine umfassende Oberfläche zuerst braucht**
Drei Fundamente, die das Register nicht oder nur teilweise führt:
1. das Aktionsverzeichnis (UI-23),
2. eine Spielerwissens-Schnittstelle mit Verborgenheits-Differenzprobe (FP-01),
3. einen Bühnenmodus-Auflöser mit Enthüllungszeitpunkt (FP-03).

**Was mechanisch bleibt**
Die D6-Grundregeln (UI-30), die Engine- und Hostanteile von UI-22 sowie das Ortsmodell aus UI-27 bleiben Mechanik bzw. Prozess. Eine neue UI darf sie nicht nebenbei entscheiden.

**Nötige Entscheidungen vor Produktarbeit**
D1, F3 und F4 sind neu zu bewerten. Bis dahin können isolierte Prototypen alle Konzepte ohne Bindung an diese Entscheidungen erproben.

