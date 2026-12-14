# Registerneubewertung – Details: KAMPF, MON, PARTY

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## PARTY-01 – Dauerhafte Party, gemeinsamer Kampf, Teilung

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); R2-01/E2-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K2/K5 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-52, UX-50, UX-05

Die Mechanik ist umgesetzt: Anteilsklasse, nicht buchbare Anteile als PARTY DISCUSSION, NOT PRESENT, Abgabe mit settlementSplit, „Already settled“ (besitzstand). Die Oberfläche ändert daran nichts, die Party wird aber vom Hub-Reiter zum ständig sichtbaren Rahmenelement. Vision B setzt sie in die Charakterspalte, auf der Kampfbühne bekommt jedes Mitglied eine eigene Figur. Dadurch wächst der Darstellungsbedarf: Modus (folgt, wartet, nicht anwesend), taktische Führung je Begleiter (GPT-280-06/07), offene Ansprüche, Verwahrung (P12, nur Experiment .288), Abgabeanteile, Begleiterhandel aus beiden Börsen (I2/ENT-355) und die vorab transparente Trennung bei Return Stone oder GO-Etappe (Beobachtung B5/R7). Phase 1 hat keine eigene Partystudie, nur die Partyspalte in Vision B sowie UX-52 und UX-50. GPT FP-05 verlangt eine eigene Party-Fixture.

**Neues Bedienkonzept:** Ein Party-Rahmen zeigt Porträts mit HP/MP/STA, eine Modusmarke (folgt · wartet in <Ort> · nicht anwesend seit <lesbare Zeit>) und eine Führungsmarke. Ein Klick öffnet die Partybuch-Seite der Person mit: Abredetext des Auftrags (ohne Prozent- oder Schieberegler), offenen Ansprüchen mit „Auszahlen…“ und Bestätigung, „Already settled“ und Verwahrung. Vor einer GO-Etappe oder einem Return Stone erscheint die Vorschau „kommt mit / bleibt zurück“. Die Abgabekarte zeigt die Anteile wie an der Theke. Ein Tausch mit dem Begleiter öffnet das Handelsfenster mit beiden Börsen.

**Im Prototyp:** Party-Fixture (nicht User30, GPT FP-05): zwei Begleiter, davon einer NOT PRESENT, ein abgabebereiter Auftrag mit Hälfte-Abrede und gewöhnlichem Anteil. Abgabe an der Theke mit Anteilen und „Already settled“, danach Return Stone mit Trennungsvorschau.

**Alte Einschränkung:** Die Partyzeile in den Antworten ist standardmäßig ausgeblendet (ENT-72, .277/.280 U1). Die Partyzeile in den Antworten ist standardmäßig ausgeblendet (ENT-72, .280 U1). Schon heute zeigt die Statusleiste ständig kompakte Partymarken mit Name, HP und dem Titel folgt, wartet oder nicht hier. Abreden, Ansprüche, Taktik, MP/STA, Skills und Ausrüstung stehen nur im Party-Reiter (ein offenes Hauptpanel). Dass der Kampfabschluss nur Alarics Fortschritt zeigt, ist ein ausdrücklicher Spielerwunsch und keine Einschränkung, die eine neue Oberfläche aufheben sollte.

**Architektur:** Die Oberfläche liest nur partyView, membersOf, claimsOf und agreementsOf (Masterplan §6.9/E10). Einladung und Taktik lösen genau die vorhandene Anfrage aus (party_decision), Zahlungen laufen über #party pay mit Bestätigung. Keine Prozentarchitektur: Ein nicht buchbarer Anteil bleibt Gespräch (Kanon .279 K2). Kein Klick erzeugt Zustimmung. „Zuletzt gesehen“ zeigt nur den letzten bekannten Stand, lesbar formuliert statt roher Orts-ID und Minute.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (alte_einschraenkung): Die Partyzeile in den Antworten ist standardmäßig ausgeblendet (ENT-72, .280 U1). Schon heute zeigt die Statusleiste ständig kompakte Partymarken mit Name, HP und dem Titel folgt, wartet oder nicht hier. Abreden, Ansprüche, Taktik, MP/STA, Skills und Ausrüstung stehen nur im Party-Reiter (ein offenes Hauptpanel). Dass der Kampfabschluss nur Alarics Fortschritt zeigt, ist ein ausdrücklicher Spielerwunsch und keine Einschränkung, die eine neue Oberfläche aufheben sollte. — *Grund:* src/ui/view/hub.js:31 und :36 (statusHtml, av-party-marks mit p.hp/p.max), src/ui/model/status.js:24 (membersOf). testrun_10b/user-20261130-143042-276/originals/feedback.txt Z. 25 (Skillfortschritt der Partymitglieder nach Kämpfen nicht nötig, „Das selbe für deren Level ups“); PATCHENTSCHEIDUNG_277.md Z. 54 (K2: „Kampfabschluss nur PC-Fortschritt“).
- *ergaenzung* (architektur_hinweis): Einladung und Taktikanfrage außerhalb einer Abrede lösen genau die vorhandene Anfrage aus (party_decision, im Kampf Alarics Zug). Innerhalb einer angenommenen Abrede mit taktischer Führung gilt eine gewöhnliche Anweisung sofort, ohne Modellaufruf und ohne eigenen Zug (FV2/ENT-306). Die Führungsmarke muss diese beiden Sendearten sichtbar unterscheiden. — *Grund:* Kanon §5 („Seit .280 (FV2, ENT-306; F16)“); src/v4/party_actions.js:59 (tacticalLead); register PARTY-01 beobachtung („Anweisung innerhalb vereinbarter Führung ohne Modellaufruf und Zug (FV2)“).

<sub>Belege: register PARTY-01 besitzstand und beobachtung (K2, K5.3, OR282-C03, B5/R7, I2, GPT-280-06/07, P05/P12); 02_DESIGN_KANON.md „Dauerhafte Party“; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.9, E10; avereth-engine src/ui_party.js (ASK pay/remove/disband); recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md Z. 83; Phase-1-Bericht B.2, A.3 (src/party.js:634 roh); GPT-Review FP-05, §5</sub>

## PARTY-02 – Party-Onboarding: wann und wie einladen

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-103, UX-104, UX-52, UX-23, UX-90

Quelle ist User18 (USER_FEEDBACK.txt Z3/Z15). Der Party-Knopf war ohne Erklärung nicht verständlich, die Einladeknöpfe waren ohne Grund gesperrt, das Panel war weiß und stilfremd. Der Nutzer fragte, wann er hätte einladen sollen. In USER_FEEDBACK_02 Z1 vermutet er als Ursache der Sperre den noch laufenden Weltabgleich. Die bemängelte Form ist durch Designsystem und Party-Pane überholt (Masterplan E2/E10), und das ist im Spiel belegt: In User21 (.276) lud der Nutzer drei Personen über die Checkboxen des Party-Panes ein und wünschte sich nur eine waagerechte Anordnung. Offen bleibt der Kern: eine Erklärung, wann und wen man einladen kann, und Sperrgründe je Person. Offen ist der Kern: verständlich machen, wann und wen man einladen kann. Heute listet partyControls nur Anwesende, die available sind (anwesend, NPC, lebend) und kein offenes Angebot haben. Sonst steht dort nur „Keine Gefährten oder verfügbaren Einladungen.“, ohne Grund je Person. In einer Rahmen-Oberfläche wird Einladen eine Aktion an der Person, und Sperrgründe sowie Erstkontakte passen natürlich hinein (Leitregel 1). Phase-1-UX-23 nennt im Kontextmenü kein „Einladen“.

**Neues Bedienkonzept:** „Einladen…“ steht an jeder Personenkarte und Figur der Szenenspalte. Ist es gesperrt, nennt die Oberfläche den Grund, etwa „Weltabgleich läuft noch“, „Bitte zuerst ihr Angebot beantworten“ oder „bereits in deiner Party“. Beim ersten einladbaren Abenteurer erscheint ein einmaliger Hinweis: „Gefährten entscheiden selbst, Vergütung wird im Gespräch vereinbart.“ „Was kann ich hier tun?“ zeigt Einladen als Möglichkeit.

**Im Prototyp:** Gildenhalle mit drei Abenteurern: einer ist schon Mitglied, einer hat ein offenes Gegenangebot, einer ist neu. Erster Besuch mit Erstkontakthinweis, dazu eine Sperre während des Weltabgleichs.

**Alte Einschränkung:** Seit E10 hat jede Personenkarte der Anwesenden einen Knopf „Einladen“ (eine Anfrage, die Person entscheidet). Er erscheint aber nur außerhalb des Kampfes und nur, wenn partyControls eine Einladung anbietet. Sonst fehlt er still und die Karte nennt keinen Grund. Der Party-Reiter nennt globale Sperren („Erzählung läuft.“, „Begegnung zuerst auflösen.“, vorbereitete Eingabe, Hostsperre), aber keinen Grund je Person und keine Erklärung, wann Einladen sinnvoll ist.

**Architektur:** Sperrgründe stammen nur aus Daten, die partyControls/available und die Zugsperre ohnehin nutzen. Die Oberfläche sagt keine NPC-Entscheidung voraus; party_decision und NPC-Autonomie bleiben (Masterplan §6.9). Keine Haltungswerte (F9). Die Wiederholungssperre (ENT-146) wird nicht als „wird ablehnen“ angezeigt.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (alte_einschraenkung): Seit E10 hat jede Personenkarte der Anwesenden einen Knopf „Einladen“ (eine Anfrage, die Person entscheidet). Er erscheint aber nur außerhalb des Kampfes und nur, wenn partyControls eine Einladung anbietet. Sonst fehlt er still und die Karte nennt keinen Grund. Der Party-Reiter nennt globale Sperren („Erzählung läuft.“, „Begegnung zuerst auflösen.“, vorbereitete Eingabe, Hostsperre), aber keinen Grund je Person und keine Erklärung, wann Einladen sinnvoll ist. — *Grund:* Code .289: src/ui/model/people.js:22 und :46 (actions.invite = calm && npc && invites.has(id)), src/ui/view/hub.js:143 (button 'Einladen', Titel „eine Anfrage: die Person entscheidet“). Masterplan §6.9: „Von der Karte aus: … Einladen stellt die Anfrage.“ Globale Sperrgründe: src/ui_party.js:34–36 (reason.textContent = why || organisation) mit src/action_composer.js:98–102.
- [im Text korrigiert] *faktisch_falsch* (begruendung): Die bemängelte Form ist durch Designsystem und Party-Pane überholt (Masterplan E2/E10), und das ist im Spiel belegt: In User21 (.276) lud der Nutzer drei Personen über die Checkboxen des Party-Panes ein und wünschte sich nur eine waagerechte Anordnung. Offen bleibt der Kern: eine Erklärung, wann und wen man einladen kann, und Sperrgründe je Person. — *Grund:* testrun_10b/user-20261130-143042-276/originals/feedback.txt Z. 14 („in der Party anzeige bitte nebeneinander die Checkboxen“); register PARTY-03 besitzstand („User21 .276 M19–20 … im aktuellen Produkt und natürlichen Test belegt“).
- [im Text korrigiert] *fragwuerdig* (kategorie): unveraendert_relevant (nebenkategorien: form_ueberholt, einfacher_mit_neuer_ui) — *Grund:* Der Einstieg an der Person existiert bereits seit E10. Der offene Kern (Erstkontakt-Erklärung, UX-103, und Sperrgrund je Person nach Leitregel 1) hängt nicht am Rahmen und ist in Layout A genauso umsetzbar. Eine neue Oberfläche erleichtert ihn nur.

<sub>Belege: register PARTY-02 (spielerwunsch User18, quellen_d U18 Z3, Z15); testrun_10b/user-20261128-163231-265/USER_FEEDBACK.txt Z3/Z15, USER_FEEDBACK_02.txt Z1; avereth-engine src/v4/party_actions.js:15 (available), :95 ff. (partyControls); src/ui_party.js (Anwesende einladen, Leertext); Masterplan §4 Leitregel 1, §6.9; Phase-1 C.3 UX-23, C.11 UX-103/104</sub>

## PARTY-03 – Mehrfacheinladung in einem Zug

*Register:* umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-52

Besitzstand seit .276 M19–20: Ein Zug lädt mehrere Personen ein, jede trifft ihre eigene Entscheidung. Im Hub ist das die Checkbox-Gruppe „Anwesende einladen“ mit „Auswahl einladen“ (src/ui_party.js). Laut Beobachtung ist eine automatische Gruppeneinladung eine eigene Erweiterung. Eine neue Oberfläche muss die Mehrfachauswahl erhalten; mit Porträts geht das leichter. Phase 1 erwähnt es nicht.

**Neues Bedienkonzept:** Mehrere Porträts in der Szenenspalte per Umschalt- oder Strg-Klick markieren, dann „3 ausgewählt · Einladen“. Nach der Buchung zeigt die Ergebniszeile Annahme, Ablehnung oder Gegenangebot je Person.

**Im Prototyp:** Teil der Partystudie: drei Anwesende gemeinsam einladen, unterschiedliche Antworten.

**Architektur:** Weiter ein Befehl „#party invite a,b,c“, keine Gruppenentscheidung; die Einzelentscheidungen bleiben bei party_decision und der Engine.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Zusätzlich: Für die heutige Form gibt es einen Spielerbeleg. User21 nutzte die Checkbox-Gruppe erfolgreich und wünschte, die Checkboxen nebeneinander statt untereinander anzuordnen. Dieser kleine Layoutwunsch ist offen, und eine Porträtauswahl erfüllt ihn von selbst. UX-52 deckt nur den Klick auf ein Porträt ab, keine Mehrfachauswahl. — *Grund:* testrun_10b/user-20261130-143042-276/originals/feedback.txt Z. 14; Phase-1 C.6 UX-52 („Klick öffnet Karte und Aktionen“).

<sub>Belege: register PARTY-03 besitzstand (#party invite npc.brenna,npc.sera,npc.tam) und beobachtung; avereth-engine src/ui_party.js (fieldset „Anwesende einladen“, „Auswahl einladen“); testrun_10b/user-20261128-163231-265/USER_FEEDBACK_02.txt Z1</sub>

## PARTY-04 – P7: Party-Rückübersetzung im X-Vertrag vereinfachen

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; bis natürliche E-Kampagne) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Interne Rückübersetzung der Party-Akte im Erzähler- bzw. Extraktorvertrag, ohne Bedienfläche. Zurückgestellt bis zu einer natürlichen E-Kampagne.

<sub>Belege: register PARTY-04 (quellen_d V252C Z. 126; Beleg recherche/AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md)</sub>

## PARTY-05 – Begleiter: Abfangen, Warten, Obergrenze, eigenes Wachstum, Nachlass, E-Söldner

*Register:* teilweise · Entscheidung: vorgeschlagen (Fachplan/Reviewer) · Rest: Party-Obergrenze, Wachstum der Begleiter, E-Söldner, Mehrfacheinladung in einem Zug  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Obergrenze, Wachstum, Nachlass und E-Söldner sind Begleitermechanik (Forschung C/E). Abfangen ist durch S3-A zurückgestellt (ENT-371, KAMPF-19). Mit einem Partybuch werden Stufe, Rang, Werte und Ausrüstung der Begleiter aber dauernd sichtbar. Damit wird UI-26 „Begleiterrang nicht belegt“ zur Darstellungsfrage, und Wachstum wird erlebbar. Registerinkonsistenz (nur gemeldet, nicht geändert): Der Rest nennt noch „Mehrfacheinladung in einem Zug“, PARTY-03 führt sie aber als umgesetzt (.276 M19–20).

**Neues Bedienkonzept:** Eine Begleiterseite im Partybuch zeigt nur lesend Stufe, Rang, Werte, Skills mit P-Stufe sowie Ausrüstung mit Rang und Qualität. Stufenaufstieg und Skillfortschritt der Begleiter bleiben standardmäßig still und sind im Partybuch nachlesbar. Ein sichtbarer Moment am Porträt ist höchstens eine Option und braucht eine Nutzerentscheidung. Es gibt keine Verteilfläche für Begleiterpunkte.

**Alte Einschränkung:** Der Begleiterfortschritt erscheint nur im Partybereich, nicht im Kampfabschluss (.277 K2).

**Architektur:** Begleiter verteilen Punkte nach eigenem Profil (Kanon .217 D10). Keine fremden #assign-Zeilen (PATCHENTSCHEIDUNG_277 K2). Keine automatische Angleichung und keine Nutzung von Alarics Geld (beobachtung).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (neues_bedienkonzept): Stufenaufstieg und Skillfortschritt der Begleiter bleiben standardmäßig still und sind im Partybuch nachlesbar. Ein sichtbarer Moment am Porträt ist höchstens eine Option und braucht eine Nutzerentscheidung. — *Grund:* Der Nutzer hat ausdrücklich gesagt, dass er den Fortschritt und die Level-ups der Begleiter nach Kämpfen nicht sehen muss; „in Zukunft nochmal drüber schauen wenn es um schüler oder gefährten geht“ (testrun_10b/user-20261130-143042-276/originals/feedback.txt Z. 25). Das ist als .277 K2 umgesetzt; register PARTY-06 spielerwunsch zitiert dieselbe Stelle.
- *ergaenzung* (begruendung): partyView zeigt im Party-Reiter schon heute für jeden Begleiter Stufe, Klasse, Rang, HP/MP/STA, XP, Skills mit P-Stufe und PP, Ausrüstung (nur Namen), Gold und Gepäck. Der Begleiterrang (UI-26) wird also bereits angezeigt. Neu im Partybuch wären nur die Buchform sowie Rang und Qualität der getragenen Stücke (E6-01). — *Grund:* src/party.js:624–651, besonders :635 („· Rank “ + deriveCharacter(...).rank) und :645 (Skills mit P/PP).

<sub>Belege: register PARTY-05 rest und beobachtung (E-N1/E-N2, I4, S3-A); register PARTY-03 besitzstand; register UI-26 rest; testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md K2; 02_DESIGN_KANON.md „Party im Entwicklungskandidaten .217“</sub>

## PARTY-06 – Soziale Begleiterschicht: eigene Anliegen, Beziehungskontext bei Einladung, Wiedersehen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C11-B/C12-B: eigene Anliegen und Kontext bei Einladung; kein Implementierungsauftrag) · Rest: C-3 Schritt 3.4 (Notizen zwischen Begleitern, erzählte Vorwarnung vor einem Bruch; eigene Entscheidung); Spieleransicht des ausgesprochenen Anliegens (ENT-147 erlaubt sie) nicht gebaut; quantitative Entwicklung mit E.  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-50, UX-53, UX-120, UX-11

Der Rest enthält einen reinen Oberflächenpunkt: Die Spieleransicht des ausgesprochenen Anliegens, die ENT-147 erlaubt, ist nicht gebaut. Personenbuch, Partybuch und Lagerfeuer-Rast machen die soziale Schicht erst sichtbar: gemeinsame Geschichte, Wiedersehen, ausgesprochene Ziele. Prüfung der Phase-1-Zuordnung: A.3 „Nie zeigen: … eigene Anliegen und Pläne von NPCs“ ist strenger als ENT-147. Ausgesprochene Wünsche dürfen als belegtes Spielerwissen erscheinen. Umgekehrt filtert ownConcern() nur visibility !== 'secret' (src/knowledge.js:1005), nicht, ob Alaric das Anliegen gehört hat. Die Spieleransicht braucht deshalb ein spielerbezogenes Ansichtsmodell (FP-01).

**Neues Bedienkonzept:** Die Personenbuch- bzw. Partybuch-Seite zeigt „Gemeinsam erlebt“ (sharedHistory aus Alarics Sicht) und „Was <Name> gesagt hat, was ihr wichtig ist“ (Zitat mit Ort und Tag, nur wenn Alaric es gehört hat). Ein Wiedersehen wird ein Chronikeintrag. Die Lagerfeuer-Rast zeigt die Gefährten ums Feuer und gemeinsame Momente, nur als Darstellung. Nie Haltungsbalken, Anker oder Gedanken.

**Im Prototyp:** Wiedersehen mit einem Begleiter nach einer Trennung: Das Personenbuch zeigt gemeinsame Momente und ein in Alarics Gegenwart ausgesprochenes Anliegen, danach folgt eine erneute Einladung.

**Alte Einschränkung:** Gemeinsame Geschichte steht nur auf den Personenkarten Anwesender (Phase-1 A.3). Abwesende erscheinen nur als „zuletzt gesehen“ im Party-Reiter.

**Architektur:** ENT-147: belegtes Spielerwissen ja, fremde Gedanken und Beziehungspunkte nein. ENT-77: keine Begleiter-Privatquests, daher erscheint ein Anliegen nie als Auftrag oder Questmarker (besitzstand: kein Handels-, Lern-, Quest- oder Münzpfad liest es). Kein zusätzlicher Modellaufruf. Die Rastregeln bleiben unverändert.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (alte_einschraenkung): In den Bedienflächen steht die gemeinsame Geschichte nur auf den Personenkarten Anwesender. Für Abwesende liefert sie heute nur der Befehl #npc, mit derselben Lesart (sharedHistory aus Alarics Sicht). Abwesende Begleiter erscheinen im Party-Reiter mit rohem „last seen … minute N“. — *Grund:* src/commands.js:392 (#npc: historyText(sharedHistory(..., {viewer:'pc'}))); ENT-147 grund („#npc und Personenkarte zeigen die gemeinsame Geschichte aus Alarics Sicht“); src/party.js:633.

<sub>Belege: register PARTY-06 besitzstand, rest, leitplanke und beobachtung; ENT-147, ENT-77, ENT-146 (register entscheidungen[]); avereth-engine src/knowledge.js:999–1007 (ownConcern), src/v4/hint_slot.js:372; Phase-1 A.3 „Nie zeigen“; GPT-Review FP-01</sub>

## PARTY-07 – Rangpassende Ausrüstung neu materialisierter E-NPCs

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-N1; Zielrichtung, keine Implementierungsfreigabe) · Rest: F-Kits ohne Profil-Schnappschuss bleiben technischer Rest; Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen beobachten.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Betrifft die Erstausrüstung bei der NPC-Erzeugung (Engine). Die Oberfläche berührt es nur bei der Anzeige von Rang und Qualität getragener Stücke im Begleiterbogen (Beobachtung E6-01: „Rang und Qualität einer etablierten Waffe im NPC-Blatt“).

**Architektur:** Keine Aufwertung durch Anzeige; die Anzeige zeigt das konkrete Stück und sein Profil.

<sub>Belege: register PARTY-07 besitzstand, leitplanke und beobachtung; avereth-engine src/npcgen.js:114–149 (codebelege)</sub>

## PARTY-08 – Reit- und Begleittiere als freiwillige spätere Möglichkeit

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (GPT, Forschung G, 30.11.2026); Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · Rest: G-40: domestizierte Tiere/Monster oder Reittier; eigener Party-/Reisefachplan nötig, keine Mechanik freigegeben.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Eine zurückgestellte Mechanik. ENT-239 setzt den Tiergefährten im Partysystem vor das Rufen, erst nach der C-Planung. Eine 2D-Oberfläche könnte Tiere später als Begleiterfiguren zeigen. Bis dahin werden keine Reittier- oder Tierslots vorbereitet (Leitplanke: keine Mechanik freigegeben, kein Modellaufruf ohne Entscheidung).

<sub>Belege: register PARTY-08 rest, bedingung und leitplanke; ENT-239</sub>

## KAMPF-01 – Haupt- und Nebenaktion je Zug inkl. Charge-Extraband und NPC-Taktik

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; designbeschlossen, .208) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-30, UX-31, UX-24, UX-33

Kern der Kampfbedienung: je Zug eine Haupt- und eine Nebenaktion in freier Reihenfolge, dazu Ganzzugaktionen (Flucht, seit .282 Sprint, ENT-370/381), Charge-Extraband, vereinbarte Führung mit eigener Handlung kombinierbar (FV2/ENT-306) sowie Ziel- oder Bandwahl (FV4/ENT-308, expected_band). Heute erscheint das als Tabelle mit Skillzeilen in der letzten Kampfnachricht (src/hud.js), gewählt wird in Tabelle und Aktionsentwurf. Eine Figurenbühne macht die Aktionsökonomie direkt sichtbar: zwei Slots, Ganzzug belegt beide, Schritt und Schlag als Folge auf dem Bandboden. Das Bedienkonzept „Tabelle plus passive Linie“ wird durch „Figur = Ziel, Karte = Aktion“ ersetzt. Die Mechanik bleibt unverändert.

**Neues Bedienkonzept:** Klick auf eine Figur wählt das Ziel. Skillkarten sind Hauptaktionen, Bewegungschips (Schritt, Ausweichen, Seitwärts) Nebenaktionen. „Sprint“ und „Fliehen“ sind Ganzzug-Karten, die beide Slots füllen. Die Vorschau zeigt nur Legalität und Kosten aus der Engine sowie „Gegner, die vorher handeln können“ (F17). Das Etikett lautet „Ziel X“ oder „Band Y“ (area_aim.js). Gesendet wird über den bestehenden Composer, der Begleiter handelt in seiner eigenen Initiative.

**Im Prototyp:** Dieselbe Runde zweimal: als Party-Linienkampf und als Solokampf mit relativen Bändern. Gezeigt werden Schritt plus Heavy Slash, Sprint und ein Flächenangriff mit Band- bzw. Zielwahl.

**Alte Einschränkung:** F3: Die Kampfbedienung bleibt in der letzten aktiven Kampfnachricht, der Aktionsbereich bekommt keine zweite Steuerung. ENT-310: Die Linie ist passiv, ohne Zielknöpfe und ohne HP, gewählt wird in der Tabelle. In schmaler Ansicht wird die Linie zur Liste (Kanon K4, F11).

**Architektur:** Jede Auswahl wird beim Senden neu geprüft (Masterplan §4). Keine Ergebnisvorschau über Legalität und Kosten hinaus, keine Zusatzaktion. Die Taktikanfrage außerhalb der Führung bleibt Alarics Zug (ENT-275/306). Es gibt genau einen Ort der Kampfsteuerung.

<sub>Belege: register KAMPF-01 besitzstand und beobachtung (F17, FV2, FV4, GPT-280-05/06, ENT-370/381); 02_DESIGN_KANON.md §5 (Main/Minor, K4, Sprint); avereth-engine src/hud.js:336–364 (Kampf-HUD), src/ui/model/area_aim.js, src/ui/model/tactic_ask.js; Masterplan F3; ENT-310; Phase-1 C.4, B.3; GPT-Review §3 (UX-30/31)</sub>

## KAMPF-02 – Flucht und Verfolgung (Chase)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; Mechanik seit .154; C1–C3 nur Optionen) · Rest: natürliche End-to-End-Abnahme (C0), Optionen C1–C3; natürliche End-to-End-Abnahme; Fluchtwerte/Gruppenmalus  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Die Mechanik besteht seit .154 (pcFlee/escapeRoll/chase). Der Rest ist Abnahme und Balance; S4-A/ENT-372 lässt Regel und Malus unverändert. Für die Oberfläche: Flucht ist eine Ganzzugaktion und wird schon in jedem Kampfbild angeboten (Beobachtung in KAMPF-21). Auf einer Bühne wird der Fluchtrand sichtbar (Linienrand und LONG sind laut Kanon §5 der Flucht vorbehalten). Die Leitplanke „kein neues Chase-Minispiel“ gilt hier besonders, weil eine 2D-Bühne zu interaktiven Verfolgungen verleitet.

**Neues Bedienkonzept:** „Fliehen“ als Ganzzug-Karte mit markiertem Fluchtrand. Nach der Buchung eine kurze Wiedergabe: Figur zum Rand, Verfolger folgen. Die Fluchtchance erscheint erst nach Abschluss und aufklappbar (F6).

**Architektur:** Keine Fluchtsimulation in der Oberfläche, keine Reaktionsspiele. Dargestellt werden nur gebuchte escapeRoll- und chase-Records.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (belege): src/combat.js:1551–1556 (escapeRoll), :1559 ff. (actorFlight), :1574 ff. (pcFlee) — *Grund:* Im Referenz-Worktree .289 (9bef629d) zeigen die Zeilen 1348–1351 den Kreaturangriff (attackAction/closeIn), keine Flucht. Die Analyse hat den veralteten Registerbeleg ungeprüft übernommen.

<sub>Belege: register KAMPF-02 rest, leitplanke und beobachtung; ENT-372; src/combat.js:1551–1556 (escapeRoll), :1559 ff. (actorFlight), :1574 ff. (pcFlee); src/action_composer.js:383 (flee); 02_DESIGN_KANON.md §5 Sprint-Absatz; Masterplan F6</sub>

## KAMPF-04 – Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Flug, Rudeltaktik, Bossphasen

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Monsteranalyse 28.10.); Gate (Main/Minor, F→E) erfüllt; Nutzerentscheidungen der Monsteranalyse offen) · Rest: zuerst ein konterbarer Signaturtyp; zuerst ein Signaturtyp mit Gegenmöglichkeit  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-32, UX-36, UX-35, UX-121

Nicht umgesetzte Mechanik mit Leitplanke „nur mit Enginewirkung“. Für eine Bühne ist der Signaturbaukasten der größte Darstellungshebel (Ankündigung, Statussymbole, Bossphasen, Flug), aber nur mit Engine-Daten (Phase-1 UX-32 „Mech“). Die Zuordnung zu UX-32 passt nur eingeschränkt: Der Bezug „Slay the Spire“ legt Absichtsanzeigen in jedem Zug nahe, und das ist verworfen (ENT-19: nur starke Angriffe ankündigen). Forschung J (J04, Beobachtung) hält eine Ankündigung auf ENGAGED wegen der freien Nebenaktion für wertlos und empfiehlt Ansturm oder Rudeltaktik als erste Signatur. Dann bräuchte die Bühne eher Anlauf- oder Rudelmarker als Absichtssymbole. Resistenz und Schwäche gehören erst nach Erfahrung ins Bestiarium.

**Neues Bedienkonzept:** Erst wenn die Engine eine Signatur bucht, erscheint ein Marker an der Figur, z. B. „setzt zum Ansturm an“ oder „Rudel umkreist“. Bossphasen zeigen sich als Wechsel der Plakette, dazu kommen Wirkungs-Icons. Nach dem Kampf ergänzt das Bestiarium „beobachtet: …“.

**Architektur:** Nur gebuchte, wahrnehmbare Ereignisse. Keine Traits aus elite_boss_text ohne Engine-Effekt (MON-05 A4), keine Resistenzen aus Statblöcken (FP-01).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (belege): src/combat.js:432–434 und :470–474 (Resistenz nur über passiveNow/guard.resist) — *Grund:* In .289 ist combat.js:413 ein Kommentarende. Die Resistenzlogik steht bei 432 ff. und 470 ff.

<sub>Belege: register KAMPF-04 rest, leitplanke, einwaende und beobachtung (J04, M5/M6); ENT-19 (verworfen: Gegner-Intent jeden Zug); src/combat.js:432–434 und :470–474 (Resistenz nur über passiveNow/guard.resist); content/monsters.json elite_boss_text; Phase-1 C.4 UX-32</sub>

## KAMPF-05 – Summons

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Recherche 28.10.); Gate „nach Main/Minor“ erfüllt) · Rest: Hypothese: ein Wesen, Befehl kostet Minor  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Nicht umgesetzte Mechanik. ENT-239 stellt Beschwörungen hinter den Tiergefährten zurück. Auf einer Bühne wäre ein gerufenes Wesen eine weitere Figur mit Befehl als Nebenaktion. Ohne Entscheidung keine Vorarbeit in der Oberfläche.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (belege): src/combat.js:77 (Kommentar „future allies/summons stay on Alaric's side“) — *Grund:* In .289 ist Zeile 75 nur „}“.

<sub>Belege: register KAMPF-05 rest, leitplanke und beobachtung (Forschung J B-07); ENT-239; src/combat.js:77 (Kommentar „future allies/summons stay on Alaric's side“)</sub>

## KAMPF-06 – Erweiterte AoE (Mehrband, Sektor, Geometrie)

*Register:* teilweise · Entscheidung: zurückgestellt (Kanon; Kanon §9: erst bei konkretem Bedarf) · Rest: einzelne Mehrband-Skills  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-30, UX-31, UX-125

Band-AoE ist Besitzstand (eindeutiges Band .157, extra_band). Mehrband, Sektor und Geometrie sind zurückgestellt; Kanon §9 erlaubt AoE-Geometrie erst bei konkretem Bedarf. Für die Bühne wird die bestehende Band-AoE einfacher: Wirkungsband auf dem Boden, Ziel- oder Bandwahl nach FV4 (area_aim.js). Kegel, Sektoren oder Radien dürfen nicht gezeichnet werden. Sie würden Geometrie behaupten, die die Engine nicht führt (FP-04, ENT-317).

**Neues Bedienkonzept:** Ein Flächenskill lässt das betroffene Band aufleuchten und markiert die Figuren darin. Klick auf eine Figur heißt „Ziel“, Klick auf den Bandstreifen „Band“.

**Architektur:** Grundlage sind nur actionBands und areaAim der Engine, keine eigene Distanzrechnung. Mehrband nur, wenn ein Skill es führt.

<sub>Belege: register KAMPF-06 besitzstand, leitplanke und beobachtung (FV4, GPT-280-05, Fable W11); 02_DESIGN_KANON.md §9; ENT-308, ENT-317; avereth-engine src/ui/model/area_aim.js; GPT-Review FP-04</sub>

## KAMPF-07 – Kapitulation, Verhandlung und Zusatzwurf

*Register:* teilweise · Entscheidung: zurückgestellt (Nutzer; Zusatzwurf ausdrücklich ohne Freigabe (04)) · Rest: Zusatz-/Verhandlungswurf, Verhandlung mit Monstern (an WELT-08), mehrstufige Abreden  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Kapitulation und Übergabe sind Besitzstand (.214/.215); der Aktionsentwurf hat dafür ein Angebotsfeld mit surrenderAssets. Der Rest ist Mechanik ohne Freigabe. Für die Oberfläche gilt die UI-24-Leitplanke „keine Typisierung sozialer Handlungen, keine Spielerwürfe per Knopf“: Ein Knopf „Verhandeln (Wurf)“ ist ausgeschlossen. Die Gesten bei einer HUD-Kapitulation bleiben eine eigene offene Frage (UI-30).

**Neues Bedienkonzept:** Das Kapitulationsangebot wird eine Karte mit konkreten Gegenständen aus surrenderAssets. Die Antwort der Gegenseite erscheint als gebuchtes Ergebnis. Rollenspieltext bleibt im selben Zug neben der Angebotskarte erlaubt (ENT-433). Ob Gesten wie „I drop my knife“ als Rollenspiel statt als Gegenleistung gelten, ist die offene Frage UI-30 (2). Ein eigenes „Sagen“-Feld mit eigener Deutung käme erst nach dieser Nutzerentscheidung in Frage und bräuchte eine Änderung am Planner.

**Alte Einschränkung:** Ein Zug ist eine Chatnachricht. Gesten im Freitext neben einer HUD-Kapitulation enden heute als erklärte Ablehnung (Beobachtung in UI-30).

**Architektur:** Die Bindungsregel D6 (ENT-433) bleibt: Bei einem Widerspruch entscheidet die Engine nicht selbst.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (neues_bedienkonzept): Rollenspieltext bleibt im selben Zug neben der Angebotskarte erlaubt (ENT-433). Ob Gesten wie „I drop my knife“ als Rollenspiel statt als Gegenleistung gelten, ist die offene Frage UI-30 (2). Ein eigenes „Sagen“-Feld mit eigener Deutung käme erst nach dieser Nutzerentscheidung in Frage und bräuchte eine Änderung am Planner. — *Grund:* register UI-30 rest Frage (2) und leitplanke (ENT-433); ENT-433 grund („Rollenspieltext neben HUD-Aktionen bleibt erlaubt“). Die Analyse nennt UI-30 selbst als offen, das Feld würde die Antwort aber vorwegnehmen.

<sub>Belege: register KAMPF-07 besitzstand, rest und bedingung; register UI-24 leitplanke; register UI-30 rest und beobachtung; avereth-engine src/action_composer.js:44, :390–413 (surrender-terms)</sub>

## KAMPF-08 – Stealth außerhalb des Kampfes: S2 heimliche Suche/TAKE und weitere leise Handlungen

*Register:* teilweise · Entscheidung: zurückgestellt (Nutzer; bis nach persönlichem Test (Fachplan 05.11.)) · Rest: S2 heimliche Suche/TAKE, leises Überwinden von Hindernissen (attempt mit Detection), heimliches drop/give/use  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

S1 und der D11-Schalter („Leise gehen“, „Leise ankommen“) sind Besitzstand, S2 ist zurückgestellt; Leitplanke: keine Diebstahl- oder Geräuschsimulation. In einer neuen Oberfläche kann der D11-Schalter als Modus in der Modusleiste sitzen. Die Wahrnehmung durch andere steht schon heute als Spalte im Kampf-HUD. Keine eigene UI-Studie nötig.

<sub>Belege: register KAMPF-08 besitzstand, rest und leitplanke; Masterplan D11; avereth-engine src/v4/planner.js:86</sub>

## KAMPF-09 – Gegnerinitiative, First Strike, Tier- vs. Intelligenzverhalten

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21-Fortsetzung R2-05, 30.11.2026); First Strike für beide Seiten abgeschafft (ENT-116); umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K3 reach umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend); S1–S4 für den Korrekturpatch entschieden (ENT-369–372).; S1/S2 mit GPT-282-01/02 in .282 umgesetzt (technisch …  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-30, UX-33

Umgesetzt sind: kein First Strike, reguläre Initiative, Zielwahl nach Reichweite, Sprint und taktische Zielwahl intelligenter Akteure. Die N10-Initiativformel gibt es nur im Experimentstand (ENT-444). Heute erscheint die Reihenfolge als Textzeile „Turn order“ in der Kampfnachricht, dazu die Vorschau „Gegner, die vorher handeln können“. Eine Initiativleiste mit Porträts (Vision C Marke 1) und eine Wiedergabe der Gegnerzüge seit Alarics letzter Aktion machen das direkt lesbar. Laut Bedingung soll das Spielgefühl ohne First Strike beobachtet werden (langsamer F-Rang gegen viele schnellere Gegner); dafür ist diese Lesbarkeit wichtig.

**Neues Bedienkonzept:** Eine Initiativleiste über der Bühne zeigt Porträts in Reihenfolge, der aktuelle Akteur ist hervorgehoben und „handelt vor dir“ stammt aus der Engine-Vorschau. Gegnerzüge laufen als Wiedergabe ab: Sprint als Doppelschritt, Bewegung ohne Angriff als Geist.

**Im Prototyp:** Ein Magier auf Stufe 2 gegen vier schnellere Wölfe: Initiativleiste, zwei Wölfe sprinten heran, Wiedergabe der Runde.

**Alte Einschränkung:** Die Reihenfolge ist eine einzeilige Textliste in der letzten Kampfnachricht (F3).

**Architektur:** Leitplanke „keine Gegner-KI-Simulation“: keine Vorhersage, wen ein Gegner angreift. Reihenfolge und Vorschau kommen nur aus der Engine. Alte Records behalten die First-Strike-Beschriftung (Kanon §5).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (phase1_ux / belege): ["UX-30","UX-33"]; src/hud.js:361 (Kampf-HUD „Turn order“) bzw. :206 (Weltpanel) — *Grund:* Laut Phase-1 C.4 enthält UX-30 die Initiativ-Leiste und Geisterpositionen; für die Wiedergabe gebuchter Gegnerzüge passt UX-33 (Kampfprotokoll). UX-31 (Reichweite, Kosten, Rest-MP, P-Stufe) und UX-34 (Schadenszahlen, Trefferblitz) decken weder Reihenfolge noch „handelt vor dir“ ab. In .289 enthält hud.js:336 keine Turn-order-Zeile.

<sub>Belege: register KAMPF-09 besitzstand, bedingung, leitplanke und beobachtung; ENT-116, ENT-381, ENT-382, ENT-444; 02_DESIGN_KANON.md §5 (Kein First Strike, Sprint); avereth-engine src/hud.js:336 (Turn order), src/ui/model/combat_line.js; Phase-1 B.3 Marke 1</sub>

## KAMPF-10 – Bewegliche, verwundbare Gegner (z. B. Magier) gegen Fernkampf-Dominanz

*Register:* teilweise · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) · Rest: einzelne schwache Arten mit eigener Mobilitätsfähigkeit; Kampfdauer nach S1/S2 in der natürlichen Abnahme beobachten  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Gegnerinhalt und Balance. Sprint (.282) ist das allgemeine Gegenmittel, Weiteres wird beobachtet. Die Bühne zeigt Bewegung ohnehin aus gebuchten Records.

<sub>Belege: register KAMPF-10 besitzstand, rest und beobachtung; ENT-370</sub>

## KAMPF-11 – Kampfbalance-Prüfpunkte: Sidestep-Dominanz, Blink-Zweck, Solo-Aktionsverhältnis, Cleave+Guard

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Codex/Claude .208); vor Zahländerung messen) · Rest: Prüfplan ohne Zahländerung  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Ein Mess- und Prüfplan für die Balance, ohne Oberfläche.

<sub>Belege: register KAMPF-11 rest und beobachtung</sub>

## KAMPF-12 – Kampfbewegung: Angriff mit Annäherung, Teilbewegung außerhalb des Kampfes, Konter/Lauer, volle Ambush-Phase

*Register:* teilweise · Entscheidung: vorgeschlagen (Fachplan .192; Variante A durch .208 entschärft) · Rest: Entscheidungskarte „reicht nicht“ (A), Teilbewegung (B), Konter/Lauer (C), Ambush-Kombination; Varianten A/B ohne Umsetzungsnachweis; Konter/Lauer in keinem Build  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-31, UX-30

Der Rest enthält mit der Entscheidungskarte „reicht nicht“ (A) eine echte Bedienidee. Bedingung sind HUD- und Freitextblockaden im Spiel, Leitplanke ist „keine stille Teilbuchung der Bewegung“. P01, P02 und P04 (Annäherung ohne Pflichtziel, Flächenangriff mit Annäherung, Sprint vor Kampfbeginn) gibt es nur im Experiment .288. Teilbewegung (B), Konter und Lauern (C, Forschung J B-04) sowie die volle Ambush-Phase sind Mechanik. Auf einer Bühne wird der Fall „Ziel außer Reichweite“ schon vor dem Senden sichtbar. Statt der Ablehnung „… reaches … at most and no movement was declared with it (step closer first)“ (src/combat.js:634) kann die Oberfläche die legalen Alternativen anbieten.

**Neues Bedienkonzept:** Wählt der Spieler ein Ziel außerhalb der Skillreichweite, erscheint eine Auswahlkarte: „Schritt + Angriff“ (wenn ein Schritt reicht), „Sprint (ganzer Zug)“, „anderer Skill“, „anderes Ziel“. Jede Option stammt aus dem Legalitäts-Trockenlauf der Engine, keine wird still gewählt.

**Im Prototyp:** Ein Magier wählt Arcane Bolt auf einen Gegner in LONG, ein Goblin-Speerträger steht in MEDIUM; einmal auf der Party-Linie, einmal solo.

**Alte Einschränkung:** Die Bedingung „HUD-/Freitextblockaden“ entsteht, weil HUD-Auswahl und getippter Text in derselben Chatnachricht gebunden werden (D6, UI-29/UI-30).

**Architektur:** Legalität kommt nur aus der Engine (projectedStep, actionBands; P01/P02). Keine Teilbuchung. Konter und Lauern werden nicht vorbereitet, solange nicht entschieden ist.

<sub>Belege: register KAMPF-12 rest, bedingung, leitplanke und beobachtung (P01/P02/P04, Forschung J); recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md Z. 185–189, 1386–1389; avereth-engine src/combat.js:634, :665, :1735; src/action_composer.js:382–383, :452, :567–582</sub>

## KAMPF-13 – Fluchtmalus −10 → −5 je weiterem Verfolger; Gruppen-Burst

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Fachplan (Kampfwerte .71/.72); historischer Balancekandidat) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Ein historischer Balancekandidat; S4-A/ENT-372 schließt ihn ausdrücklich aus. Keine Bedienfrage.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (begruendung / belege): Ein historischer Balancekandidat. S4-A/ENT-372 nimmt ihn ausdrücklich nicht in den Korrekturpatch auf („Historische Alternativen sind kein aktueller Auftrag“), verwirft ihn aber nicht dauerhaft. Code .289: src/combat.js:1549–1553 (escapeRoll: −10 je weiterem Halter, Grenzen 15–85). — *Grund:* ENT-372 grund; register KAMPF-13 beobachtung („jetzt ausdrücklich nicht im Korrekturpatch umsetzen“). In .289 zeigt combat.js:1350 „if (r.illegal)“ im Kreaturangriff; der Registerbeleg ist veraltet.

<sub>Belege: register KAMPF-13 beobachtung; ENT-372; avereth-engine src/combat.js:1350</sub>

## KAMPF-14 – Echte ortsgebundene Deckung als PC-Nebenaktion

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Fachplan .208; vorerst Seitwärtsschritt) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-125

Nicht umgesetzte Mechanik. Deckungswerte (none, partial, full) gibt es schon; das Kampf-HUD zeigt sie in der Spalte „Cover / awareness“ (src/hud.js:317). Die Bühne darf Deckung als Zustand an der Figur zeigen, aber keine Deckungsobjekte oder Positionen erfinden. UX-125 („Deckungsobjekte“) bleibt nach FP-04 eine langfristige Mechanikidee.

<sub>Belege: register KAMPF-14 (quellen_d Fachplan .208 Z. 54); avereth-engine src/hud.js:317; GPT-Review FP-04</sub>

## KAMPF-15 – Aktionsökonomie-Erweiterungen: Flucht plus defensive Nebenaktion, spätere Minor-Skills, schnellerer Nahkampf

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Fachplan (Main/Minor); braucht neue Nutzerentscheidung) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Eine zurückgestellte Mechanik; laut Forschung J keine Zusatzaktion in Domains oder Reaktionen ohne eigene Entscheidung. Eine Slot-Darstellung (KAMPF-01) muss solche Erweiterungen später aufnehmen können, mehr nicht.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Eine zurückgestellte Mechanik; laut Forschung J keine Zusatzaktion in Domains oder Reaktionen ohne eigene Entscheidung. — *Grund:* register KAMPF-15 beobachtung: „keine Zusatzaktion in Domains oder Reaktionen ohne eigene Entscheidung“. Die Analyse lässt die Bedingung weg und macht aus einem Entscheidungsvorbehalt ein Verbot.

<sub>Belege: register KAMPF-15 beobachtung; siehe ENT-248, ENT-250</sub>

## KAMPF-16 – Schleichprobe ohne eigene kooperierende Begleiter als Beobachter

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); R2-03; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Umgesetzte Probenregel. Für die Oberfläche zählt nur eine Regel aus dem Besitzstand: Die Verbraucher von scene.concealed (Karte, Erinnerung, Erstsicht, Name) behandeln die Party als sehend. Jede neue Ansicht (Bühne, Personenbuch, Atlas) muss dieselbe Regel einhalten.

**Architektur:** Neue Ansichtsmodelle lesen Verborgenheit über dieselbe Logik wie die bestehenden Verbraucher.

<sub>Belege: register KAMPF-16 besitzstand und leitplanke; 02_DESIGN_KANON.md „Party im Entwicklungskandidaten .217“ (Schleichen mit eigener Party)</sub>

## KAMPF-17 – Zusammengehörige Gegnergruppe über mehrere Distanzbänder; Zielwahl sichtbarer Nichtkämpfer

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21-Fortsetzung R2-06, K4-Auftrag 30.11.2026); umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-30, UX-23

Umgesetzt: Eine Gruppe kann über mehrere Bänder verteilt stehen, jedes Wesen behält seine Position. Ein sichtbarer Nichtkämpfer ist als Ziel wählbar; in den Kampf kommt er erst durch den Angriff. Heute steht er im dritten Tabellenabschnitt „Visible · not in the fight yet“ mit HP „—“ (src/hud.js:334). Auf einer Figurenbühne steht jedes Wesen auf seinem Band, und jede sichtbare Figur ist anklickbar. Der Befund aus User21 („HUD ohne Zielknopf für C“) kann dort strukturell nicht auftreten. Menschengruppen als einzelne Gegner (ENT-457) gibt es nur im Experiment .289.

**Neues Bedienkonzept:** Eine gemeinsame Gruppenmarke erscheint nur, wo die Engine die Gruppe führt; verteilte Bänder sind sichtbar. Neutrale oder abseits stehende Figuren sind gedimmt und als „nicht im Kampf“ markiert. Ein Klick markiert nur, erst „Angreifen“ sendet.

**Im Prototyp:** Zwei Ghule einer Grabung in SHORT und MEDIUM, dazu ein neutraler Händler in Sichtweite: verteilte Gruppe, Markieren und Angreifen eines Nichtkämpfers.

**Alte Einschränkung:** Drei Tabellenabschnitte in der Kampfnachricht, und die Linie hat keine Zielknöpfe (ENT-310, F3).

**Architektur:** Leitplanke: keine Gruppen-KI und keine Gruppierung nach Art, Population oder Nähe. Markieren ist keine Handlung (Masterplan §4 Leitregel 4).

<sub>Belege: register KAMPF-17 besitzstand, leitplanke und beobachtung (User21 M64–M67, ENT-457); 02_DESIGN_KANON.md §5; avereth-engine src/hud.js:317–334; ENT-310</sub>

## KAMPF-18 – Verbündetenziel für bestehende Schutz-, Heil- und Stärkungswirkungen

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O2, GPT-J-03, GPT-J-05 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: temp_def, barrier, heal, restore, next_attack_buff auf Verbündete (B-01); größter Hebel im Katalog (J03).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* stark · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-30, UX-31

Beschlossen ist nur die Planungsrichtung; die Mechanik ist nicht freigegeben. In einer Rahmen-Oberfläche wird sie wichtiger: Sichtbare Party-Porträts mit HP-Balken wecken die CRPG-Erwartung „Gefährten anklicken zum Heilen oder Schützen“. Solange KAMPF-18 nicht umgesetzt ist, darf die Oberfläche das nicht anbieten oder muss den Sperrgrund zeigen (Leitregel 1). Nach einer Freigabe ist das Verbündetenziel auf Porträt oder Figur sehr einfach zu bedienen.

**Neues Bedienkonzept:** Nach einer Umsetzung: Ein Heil- oder Schutzskill hebt Verbündete als Ziele hervor. Bis dahin zeigt ein Hinweis „wirkt nur auf Alaric“.

**Architektur:** Die Oberfläche deutet kein Ziel um. ENT-168: Schutz von Verbündeten ist für F/E nicht freigegeben; ENT-246: keine automatische Einführung.

<sub>Belege: register KAMPF-18 rest und bedingung; ENT-168, ENT-229, ENT-246; Masterplan §4 Leitregel 1</sub>

## KAMPF-19 – Abfangen und Linie halten als Schutzrolle

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O2, GPT-J-03, GPT-J-05 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: Dazwischentreten (Reaktion mit Umleitung, B-04/B-05), Linie halten (B-21) auf der Partylinie; messbare Schutzbeiträge für E-K3.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Mechanik, im Korrekturpaket zurückgestellt (S3-A, ENT-371). Risiko für die Oberfläche: Laut Kanon K4 heißt „Person schützen“: Der Begleiter greift an, wer diese Person trifft; er fängt keine Angriffe ab. Ein Schildsymbol oder eine Schutzlinie auf der Bühne würde Abfangen vortäuschen. Die Beschriftung muss die tatsächliche Wirkung nennen.

**Architektur:** Schutzabsprachen nur als gebuchte Taktik zeigen, mit der Wirkung aus dem Kanon.

<sub>Belege: register KAMPF-19 rest und beobachtung; ENT-371; 02_DESIGN_KANON.md §5 K4 („Person schützen“)</sub>

## KAMPF-20 – Zustände und Kontrolle mit Wirkungsschwelle nach Rang

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O2, J-O6, GPT-J-03, GPT-J-06 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: geschlossene Zustandsliste (B-02), erzwungene Bewegung (B-03), Schwelle je Wirkung (B-19), keine globale Resistenz.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-36

Planungsrichtung ohne Freigabe. Wird sie umgesetzt, braucht die Bühne Wirkungs-Icons mit Dauer (UX-36) und eine Wiedergabe erzwungener Bewegung. Heute gibt es nur bestehende Wirkungen wie temp_def, deren Ende an den nächsten Zug ihrer Quelle gebunden ist.

**Architektur:** Icons nur aus gebuchten Wirkungen; keine Darstellung von Schwellenwerten, die Alaric nicht kennt.

<sub>Belege: register KAMPF-20 rest und bedingung; ENT-233, ENT-249; avereth-engine src/combat.js:1479; Phase-1 C.4 UX-36</sub>

## KAMPF-21 – Kampfbalance auf niedrigen Stufen: Gruppen gegen Helden der Stufe 2–4

*Register:* nicht umgesetzt · Entscheidung: abgelehnt (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-437 (E3 A): bisherige Schwierigkeit beibehalten; keine Absenkung der Gegnerstärke und keine Neubalance allein aufgrund der LLM-Läufe. Tatsächliche Kampf- und Fluchtfehler bleiben korrigierbar.) · Rest: Frage: Sollen Gruppen auf niedrigen Stufen deutlicher gewarnt, schwächer …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-04, UX-30, UX-84

Abgelehnt (ENT-437): Die Schwierigkeit bleibt, das Risiko liegt beim Spieler. Die Beobachtung stammt aus LLM-Läufen: fünf Tode auf Stufe 2–4, meist gegen Gruppen, obwohl Flucht in jedem Kampfbild angeboten wurde und Warnungen vorhanden waren. Die Oberfläche führt deshalb keine zusätzliche Warn- oder Bestätigungsmechanik ein; das wäre die nicht gewählte Option „deutlicher gewarnt“. Eine Bühne zeigt ohnehin sichtbare Gegnerzahl, Initiativleiste und HP-Dramatik unter 25 % (UX-04). Das macht die bestehende Gefahrenanzeige (Kanon §5) lesbarer, ohne neue Regel.

**Architektur:** Keine Flucht- oder Siegesgarantie und keine verborgenen Werte (Kanon §5 Gefahrenanzeige). Kein blockierender Rückfragedialog vor dem Kampf.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (gpt_status / begruendung): gpt_status: ausserhalb_ui. ENT-437 (E3 A) entscheidet nur die Schwierigkeit: keine Absenkung der Gegnerstärke, keine Neubalance. Über Warnungen sagt die Entscheidung nichts. Kanon §5 „Gefahrenanzeige“ verlangt ohnehin, bekannte Gruppen- und Levelrisiken zu zeigen. Eine lesbarere Anzeige bekannter Risiken (Gegnerzahl, Initiative, UX-04) ist daher zulässig. Ausgeschlossen bleiben verborgene Werte, Garantien und blockierende Rückfragen. In der Beobachtung war außerdem ein Tod produktbedingt (SURR-01), und nur ein Fall nennt ausdrücklich eine Warnung. — *Grund:* recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md Z. 442 (E3 A: „Bisherige Schwierigkeit beibehalten; keine Absenkung … oder neue Balanceüberarbeitung“); 02_DESIGN_KANON.md §5 Gefahrenanzeige; register KAMPF-21 beobachtung.

<sub>Belege: register KAMPF-21 rest, beobachtung und leitplanke; ENT-437; 02_DESIGN_KANON.md §5 (Gefahrenanzeige); Phase-1 C.1 UX-04</sub>

## KAMPF-22 – Schleichen und Überfall: wann ein gelungenes Schleichen einen Hinterhalt ergibt

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: Frage: Wann ergibt ein gelungenes Schleichen einen Überfall?  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Mechanik bzw. Extraktion: Der Extraktor bucht das Ziel als „aware“, und ohne gebuchte Unaufmerksamkeit gibt es keinen Hinterhalt. Die Wahrnehmung je Ziel steht schon heute im Kampf-HUD (Spalte „Cover / awareness“). Eine Bühne könnte „unaufmerksam“ als Zustand der Figur zeigen und damit erklären, warum kein Überfall entstand, aber nur aus dem gebuchten Zustand.

<sub>Belege: register KAMPF-22 rest, beobachtung und bedingung; ENT-441; avereth-engine src/hud.js:317 (awareness)</sub>

## KAMPF-23 – Kampfbeginn und Kampfmeldungen: HUD-Annäherung im ersten Kampfzug, „no movement was declared“, falsche „killed none“-Korrekturen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441 (N9-02, nur die HUD-Annäherung); Kampfmeldungen bewusst zurückgestellt.) · Rest: Irreführende Kampfmeldungen („no movement was declared“ bei „wrench free“, falsche „killed none“-Korrekturen) bewusst zurückgestellt (ENT-441).  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-12, UX-33, UX-90, UX-31

Zwei Teile. (1) Die HUD-Annäherung im ersten Kampfzug ist ein Fehler im Engine-Pfad: approachInstead prüfte state.encounter (src/combat.js:1735 ff.). Er trifft jede Oberfläche, die denselben typisierten Zug sendet; behoben ist er nur im Experiment (N9-02). (2) Die irreführenden Meldungen sind Engine-Texte, nämlich „no movement was declared“ (src/combat.js:634/665) und die falschen „killed none“-Korrekturen (src/v4/combat_truth.js:178). Eine neue Oberfläche behebt beides nicht von selbst, sie zeigt dieselben Texte. Sie kann sie aber geordnet darstellen, etwa „Schritt nicht ausgeführt: Grund“, und Korrekturen des Weltabgleichs aus dem Erzählfluss herausnehmen (UX-90, GPT FP-03). Phase 1 behandelt die Kampferöffnung nicht.

**Neues Bedienkonzept:** Ein Kampfprotokoll zeigt gebuchte Records als Einträge statt Fließtext. Ablehnungen erscheinen als Hinweis mit Grund, Korrekturen als Zeile „Weltabgleich: …“ unter der Erzählung.

**Im Prototyp:** Wiedergabe von P3-W-43001-N8 #79 („Näher gehen → Heavy Slash“ im ersten Kampfzug) und P3-R-43002-N8-T3 #20 („wrench free“ aus ENGAGED).

**Alte Einschränkung:** Das Kampflog steht als Systemzeilen über der Antwort, das HUD darunter, beides in derselben ST-Nachricht (src/host.js:624–654).

**Architektur:** Die Formulierung wird in der Engine korrigiert, nicht durch eine Umformulierung in der Oberfläche, die die Bedeutung ändert. Die Oberfläche zeigt nur gebuchte Records; kein zweiter Wahrheitsort.

<sub>Belege: register KAMPF-23 besitzstand, rest und beobachtung; ENT-441; avereth-engine src/combat.js:634, :665, :1735–1739, :1848; src/v4/combat_truth.js:178; src/host.js:624–654; GPT-Review FP-03</sub>

## KAMPF-24 – Vorübergehende NPC-Kampfhilfe ohne Party (Absprache und autonome Teilnahme)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Avereth – Fachplan großer User29-Verbesserungspatch“, 12.12.2026) – E2 = C, ENT-449; Beschlossen als Planungsrichtung des User29-Patches (P06), keine Implementierungsfreigabe. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme …  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-52, UX-23

Nur im Experiment .288: Eine anwesende Person außerhalb der Party hilft in einem Kampf, entweder auf eine Bitte hin (party_decision) oder aus eigenem ally-Stand. Sie bekommt kein XP, keine Beute und keinen Anteil; die Hilfe verfällt mit Kampfende oder Szenenwechsel. Heute steht „Um Kampfhilfe bitten · <Name> (eigener Zug)“ im Party-Panel (src/ui_party.js, partyControls act 'help'). Ohne Party wäre dieses Panel sonst verborgen; die Platzierung folgt aus dem Zuschnitt des Hubs. In einer Rahmen-Oberfläche gehört die Bitte an die Person. Auf der Bühne erscheint der Helfer als Verbündeter mit eigener Kennzeichnung, getrennt von Party-Mitgliedern. Phase 1 behandelt das nicht.

**Neues Bedienkonzept:** „Um Hilfe bitten“ steht an Porträt oder Figur; im Kampf ist das als Alarics Zug gekennzeichnet. Der Helfer trägt die Marke „Helfer · nur dieser Kampf · kein Anteil“. Ein Rückzug oder Seitenwechsel wird sichtbar, wenn er gebucht ist.

**Im Prototyp:** Eine Torwache wird gegen angreifende Wölfe um Hilfe gebeten: einmal lehnt sie ab, einmal tritt sie selbst ein.

**Alte Einschränkung:** Die Hilfe-Bitte steht im Party-Reiter statt an der Person. Das Party-Panel ist nur sichtbar mit Party, im Story-Modus oder wenn Hilfe möglich ist (src/ui_party.js, panel.hidden).

**Architektur:** Die Entscheidung liegt bei der Person (ENT-449): keine dauerhafte Party, kein Anteilsvertrag. Freundlichkeit oder Anwesenheit allein machen niemanden zum Helfer (src/v4/fight_help.js). Eine Übernahme in den regulären Stand braucht eine Nutzerentscheidung.

<sub>Belege: register KAMPF-24 besitzstand, rest und bedingung; ENT-449; avereth-engine src/v4/fight_help.js:1–25; src/v4/party_actions.js:118–124; src/ui_party.js (panel.hidden, data-party-help)</sub>

## MON-01 – Monsterkörper, Bewaffnungsquelle und anatomische Beute

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; A1 .184, A2 .186) · Rest: A1-β (Körperteilvokabular), A2-4 (Ausrüstung in DUNGEON AHEAD), Kreatur-Fernkampf D2, Standard-Loadouts, Entwaffnen; A2-4 (zurückgestellt), Fernkampfreichweite bewaffneter Kreaturen, Standard-Loadouts als Option  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-124, UX-30, UX-51

Die Mechanik ist teilweise umgesetzt (A1/A2: Körper, Bewaffnungsquelle, anatomische Beute). Für 2D-Figuren gewinnt die Körperplan-Zuordnung an Bedeutung. Jede Kreatur trägt einen festen Profilanker (entities[id].profile.anchor, src/combat.js:70), einen von 19 in content/monsters.json (Rat bis Goblin caster), dazu ggf. eine gezeigte Waffe und ihren Typ (normal, Elite, Boss). Das ist ein deterministischer Schlüssel für Figurenarchetypen; das Endgoal und GPT §6 nennen generische Kreaturenarchetypen als Rückfall. Die Leitplanke „kein globaler Art→Anker-Lock“ passt dazu, wenn die Figur dem Anker des einzelnen Wesens folgt, nicht dem Artnamen. Der Rest A2-4 (Ausrüstung in DUNGEON AHEAD) ist selbst eine Anzeigefrage (zurückgestellt).

**Neues Bedienkonzept:** Ein Figurenkatalog je Anker (Silhouette, Grundhaltung) mit Overlay für die gezeigte Waffe. Eine Typplakette gibt es nur bei fester Elite- oder Boss-Festlegung. Im Kampfabschluss steht die anatomische Beute mit Artname und Rang.

**Im Prototyp:** Wolf, Goblin mit Speer, Goblin caster und Ghul auf der Bühne; einer davon mit unbekanntem Anker als Rückfallsilhouette.

**Architektur:** Die Bildwahl ergibt sich deterministisch aus profile.anchor, gezeigter Waffe und fixed.type und bleibt bei Neuladen und Revision stabil. Keine Bildgenerierung zur Laufzeit. Fernangriffe genau so darstellen, wie die Engine sie bucht: Spirit („Magical discharge“) und Goblin caster („Hex bolt“) greifen schon heute magisch auf MEDIUM an. Offen ist nur D2, also Fernkampf einer Kreatur aus einer gezeigten Waffe wie einem Bogen. Ein solcher Schuss wird nicht gezeichnet, solange die Engine ihn nicht bucht.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): Fernangriffe genau so darstellen, wie die Engine sie bucht: Spirit („Magical discharge“) und Goblin caster („Hex bolt“) greifen schon heute magisch auf MEDIUM an. Offen ist nur D2, also Fernkampf einer Kreatur aus einer gezeigten Waffe wie einem Bogen. Ein solcher Schuss wird nicht gezeichnet, solange die Engine ihn nicht bucht. — *Grund:* content/monsters.json anchors: spirit range MEDIUM, goblin_shaman range MEDIUM (beide magical). src/combat.js:769: eine Waffe benennt nur den Nahkampfangriff von Humanoiden. Register MON-01 rest: „Kreatur-Fernkampf D2 … Fernkampfreichweite bewaffneter Kreaturen“.
- *ergaenzung* (architektur_hinweis): Zusätzlich: profile.anchor ist ein Engine-Profil und kein Spielerwissen. Eine Figur erscheint nur für sichtbare, nicht verborgene Wesen (scene.concealed, dieselbe Regel wie KAMPF-16). Sie darf keine Fähigkeiten verraten, die Szene, Bezeichnung oder Erzählung nicht zeigen. Im Zweifel steht die Grundsilhouette des Körperplans. — *Grund:* Phase-1 §2.2 Wahrheitsregel 2 („Gezeigt heißt gewusst“); GPT-Review FP-01 (Projektion ist nicht Spielerwissen, keine Gegnerwerte); register KAMPF-16 besitzstand (scene.concealed-Verbraucher).

<sub>Belege: register MON-01 rest, leitplanke und beobachtung; avereth-engine content/monsters.json (anchors, 19 Einträge; elite/boss); src/combat.js:70, :769; src/v4/loot.js (speciesName, lootStackOf); 08_ENDGOAL.md „Technische Leitidee“; GPT-Review §6 (2D-Vertical-Slice)</sub>

## MON-02 – Besondere Belohnung Elite/Guardian/Boss (Bossloot V1)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; U1–U11, .193/.194) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-37, UX-74

Umgesetzt; die Engine bucht die Belohnung (specialReward in src/v4/loot.js). Eine Oberfläche macht daraus einen Moment (UX-37 Kampfabschluss-Karte). P33 gibt es nur im Experiment .288 (keine doppelte Belohnung als Bodenobjekt). Das betrifft eine „Am Boden“-Liste (UX-74), die ein solches Duplikat sonst anklickbar machen würde.

**Neues Bedienkonzept:** Die besondere Belohnung bekommt eine eigene Zeile oder einen eigenen Moment auf der Kampfabschluss-Karte, getrennt von gewöhnlicher Beute und Bodenfunden.

**Architektur:** Nur die gebuchte Gutschrift zeigen. Die Erstbelohnung gilt je Dungeon, Etage und Rolle (Beobachtung R4/R6).

<sub>Belege: register MON-02 besitzstand und beobachtung (R4/R6, P33); avereth-engine src/v4/loot.js (specialReward-Import); recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md Z. 1418, 1592</sub>

## MON-03 – Lootqualität, automatische Beute, Sammelverkauf, Wertbereiche

*Register:* umgesetzt · Entscheidung: beschlossen (Kanon) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-37, UX-70, UX-72, UX-74

Umgesetzt sind automatische Beute am Kampfende, Qualitätsstufen, Gebotsverkauf mehrerer Teile und Stückidentität (E2-A/ENT-379). Der Kopf von src/v4/loot.js lautet: „Prototype C … automatic loot at the end of a fight Alaric won“. Die Phase-1-Zuordnung passt nur mit Korrektur: UX-37 („Am Boden ansehen“ statt Autoloot) und D.3 („Autoloot nicht verfolgen“) lesen sich wie ein Ersatz der Engine-Beute. Kanon §9 „kein Autoloot“ meint aber nur, dass die Oberfläche keine Beute bucht; die Gutschrift der Engine am Kampfende ist Besitzstand. Richtig wäre: Die Kampfabschluss-Karte zeigt die gebuchte Engine-Beute (engineGrantGroups) und getrennt davon die Bodenliste für bewusstes TAKE, etwa von Leichen (ENT-363). Ein Inventarraster mit Rang- und Qualitätsbadge und gruppierter Anzeige gewinnt stark (B14 „Stapel gruppiert darstellen“ ist zurückgestellt; FP-06: Anzeige gruppieren, Identitäten erhalten). Dasselbe gilt für ein Handelsfenster zum Sammelverkauf.

**Neues Bedienkonzept:** Die Kampfabschluss-Karte hat drei Bereiche: „Erhalten“ (Engine-Beute nach Stapeln), „Besondere Belohnung“ und „Am Boden“ (TAKE). Das Inventarbuch zeigt ein Raster mit Rang- und Qualitätsbadge, Herkunft und aufklappbaren Stapeln. Im Handelsfenster lassen sich mehrere Teile auswählen; der Sammelverkauf ist ein Entwurf.

**Im Prototyp:** Nach einem Wolfskampf: Engine-Beute (Felle verschiedener Ränge als getrennte Stapel), eine Leiche mit Gegenstand am Boden, danach Sammelverkauf beim Händler.

**Alte Einschränkung:** Das Inventar zeigt heute nur Name und Menge (Phase-1 A.3, src/ui/model/panes.js:127).

**Architektur:** Anzeige-Stapel ändern keine Objekt-IDs. Preise kommen nur aus Erzählung und Engine, jede Annahme wird neu geprüft (FP-06). Keine automatische Zusatzbeute (Beobachtung).

<sub>Belege: register MON-03 besitzstand, klassifikation und beobachtung (B7/B8/B14, ENT-363, E2-A/ENT-379); avereth-engine src/v4/loot.js:1–11, :280–290 (engineGrants, engineGrantGroups); 02_DESIGN_KANON.md §9; Phase-1 C.4 UX-37, D.3; GPT-Review FP-06</sub>

## MON-04 – Stärkere Floor- und Endbosse

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback); seit 22.11. nicht mehr geführt) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Balance: kein pauschaler Bossbuff (ENT-33). Forschung E schlägt Gefolge und verteilte Begegnungen als Etagenrichtung vor. Ein Bossauftritt mit Plakette und Musik kann das Bossgefühl stärken, darf aber keine Stärke vortäuschen.

<sub>Belege: register MON-04 einwaende; ENT-33, ENT-101</sub>

## MON-05 – Artkonsistenz, Artkarte, Content-Ehrlichkeit; Nutzerentscheidungen der Monsteranalyse

*Register:* nicht umgesetzt · Entscheidung: zur Entscheidung (Nutzer; Monsteranalyse §7 (acht Entscheidungen, u. a. Artkarte, Sapienz-Modell, Paket B vorziehen)) · Rest: A3 Artkonsistenz, A4 Elite-Text ohne Mechanik, M-E Artkarte; acht Entscheidungen plus zehn Fragen unbeantwortet  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-121, UX-35

Inhalts- und Entscheidungsfrage. Die Form „Artkarte“ (M-E) ist teilweise überholt: MON-09 führt Artkarten als Lore, UI-I4 das Bestiarium als Spielerwissen, und Forschung I sieht viele MA-Fragen als de facto beantwortet (Beobachtung). Für die Oberfläche gewinnt A4 („Elite-Text ohne Mechanik“) an Bedeutung. elite_boss_text verspricht Traits und Reaktionen, die die Engine nicht führt. Eine 2D-Bühne darf solche Merkmale nicht als Symbol oder Aura zeigen, solange keine Engine-Wirkung dahintersteht.

**Architektur:** Elite- oder Boss-Darstellung nur bei fester Festlegung (Designation Lock) und nur mit Merkmalen, die gebucht wirken.

<sub>Belege: register MON-05 rest, einwaende und beobachtung; avereth-engine content/monsters.json elite_boss_text (DESIGNATION LOCK, „An Elite may gain one explicit defining … Trait“); register MON-09, UI-I4</sub>

## MON-06 – Bossloot-Erweiterungen: Schatzkammer/Hort, benannte Unikate, Passive Stone ab E, höherer Rang, menschliche Elite

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Bossloot U1–U11); eigener E+-Fachplan) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Zurückgestellter Inhalt und Mechanik (eigener E+-Fachplan). Die Oberfläche wäre erst bei benannten Unikaten (Gegenstandskarte) und beim Hort (Belohnungsmoment) beteiligt.

<sub>Belege: register MON-06 beobachtung (G04, PROG-15); avereth-engine src/v4/commands.js:1285–1286</sub>

## MON-07 – Außergewöhnliche Individuen in Populationen (Populationsbesonderheit, Rang-Irrläufer)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G3-B; Zielrichtung, keine Implementierungsfreigabe) · Rest: Eine etablierte Population trägt mit kleiner fester Chance (Seed + Population) ein außergewöhnliches Individuum mit Elite-Profil und einem sichtbaren Merkmal; Zeichen vorab erkennbar (Spuren, Schäden, Gerücht). Später ein seltener höherrangiger Irrläufer (E …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-121, UX-122

Mechanik und Inhalt, als Zielrichtung beschlossen. Der Rest verlangt „Zeichen vorab erkennbar (Spuren, Schäden, Gerücht)“ und „erkennbare Gefahr“; für die Darstellung sind das Gerüchtewand, Atlas und Bestiarium (G-29: Populationsbesonderheiten als Einträge). Im Kampf braucht das sichtbare Merkmal eine Figurmarke. Der Teilschritt ENT-460 (stärkere Einzeltiere) gibt es nur im Experiment .289.

**Architektur:** Elite nur als feste Festlegung, nie aus Prosa (Leitplanke). Zeichen nur aus gebuchtem Spielerwissen, nie aus Population.js-Daten.

<sub>Belege: register MON-07 rest, leitplanke und beobachtung; ENT-460; register UI-I4 beobachtung (G-29); avereth-engine src/v4/population.js:13–58</sub>

## MON-09 – Artkarten als Lore mit Sapienzstufe, getrennt vom Körperplan

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung I, 30.11.2026); I-M1, I-M2, I-M3, I-M4, GPT-I-04 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · Rest: Abnahme und Installation; Brettschutz I-M4 Stufe 1 und mechanische Sapienz (M-S1/M-S2) nur mit eigenem Auftrag; weitere Arten bei Bedarf.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-121, UX-35, UX-91

Lore-Inhalt (Lorebook v0.15 als Kandidat, nicht installiert). Die Leitplanke sagt: Das Bestiarium bleibt Spielerwissen (UI-I4), kein Inhaltsverzeichnis der Arten. Für die Oberfläche heißt das: Artkarten sind Erzählerkontext, nicht automatisch Alarics Wissen (FP-01). Ein Bestiarium oder „Was weiß Alaric?“ zeigt nur Erfahrenes oder Erzähltes. Die Sapienz ist eine Tendenz und erscheint nie als Zahl.

**Architektur:** Lorebook-Inhalte nur als gefiltertes öffentliches Wissen und mit Quelle. Keine Moral- oder Temperamentzahl (ENT-22).

<sub>Belege: register MON-09 besitzstand, rest und leitplanke; ENT-22, ENT-253; avereth-engine src/v4/envelope.js (actorTraits); GPT-Review FP-01; Phase-1 A.3 (Lore-Einträge nur gefiltert)</sub>

## MON-08 – Rangbezogene Wahrnehmung von Kreaturen (Profilwert oder Wahrnehmungssignatur)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O4, GPT-J-02, GPT-J-10 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: Kreaturen ohne PER nutzen den Vorschlagswert 5 (checks.js); Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 % (J01).  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Probenwerte der Kreaturenwahrnehmung (ENT-231/245). Die Oberfläche zeigt keine Probenchancen vorab (F6), daher kein Bezug.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register (Eintrag abgeschnitten)): Status: nicht umgesetzt · Entscheidung: beschlossen (durch: Nutzer (Forschung J, 30.11.2026); Hinweis: J-O4, GPT-J-02, GPT-J-10 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: Kreaturen ohne PER nutzen den Vorschlagswert 5 (checks.js); Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 % (J01). Vorschlag zur Bewertung: ui_bezug gering, kategorie ausserhalb_ui, gpt_status ausserhalb_ui. Die Oberfläche zeigt nur die gebuchte awareness (Kampf-HUD „Cover / awareness“), nie PER-Werte oder Schleich-Erfolgschancen von Kreaturen. — *Grund:* register MON-08 (status, entscheidung, rest, leitplanke „Profil der Art/Population, keine PC-Skalierung“, bedingung „Gesonderte Freigabe …“); src/hud.js:317/360 (awareness-Spalte).

<sub>Belege: register MON-08 rest und leitplanke; ENT-231, ENT-245; Masterplan F6</sub>

## Gruppenfazit des Bewertungsagenten

Von 40 Einträgen (8 PARTY, 23 KAMPF, 9 MON) ist die Mehrheit Mechanik: 23 haben die Hauptkategorie „außerhalb UI“, 5 sind nicht UI-relevant. Mit der Oberfläche einfacher werden 6 (PARTY-02, KAMPF-01, -09, -12, -17, -24), an Bedeutung gewinnen 4 (PARTY-01, PARTY-06, MON-01, MON-03), unverändert relevant bleiben 2 (PARTY-03, KAMPF-23). Nach GPT-§5 sind 5 bereits enthalten (KAMPF-01, -09, -17, MON-02, -03), 8 brauchen eine neue Studie (PARTY-01, -02, -03, -06, KAMPF-12, -23, -24, MON-01), 1 wird bewusst nicht verfolgt (KAMPF-21), 26 liegen außerhalb der UI.

Die Kernaussagen:

(1) Die umgesetzte Kampfbedienung lässt sich auf eine Figurenbühne übertragen, ohne die Mechanik zu ändern: Haupt- und Nebenaktion, Initiative, Gruppen über mehrere Bänder, Ziel gegen Band. Dafür muss der Nutzer zwei Entscheidungen neu treffen, F3 (Kampf in der letzten Nachricht) und ENT-310 (passive Linie ohne Zielknöpfe und HP).

(2) Phase 1 übersieht, dass die Engine zwei Kampfgeometrien führt: relative Solobänder und die Party-Linie. Die Bühne braucht deshalb getrennte, geometrietreue Darstellungen.

(3) Die größte Lücke ist die Party. Phase 1 hat keine Partystudie. Party-Rahmen, Ansprüche, Onboarding, Mehrfachauswahl, Kampfhilfe und die erlaubte Anzeige ausgesprochener Anliegen sollten gemeinsam mit einer eigenen Party-Fixture erprobt werden (FP-05). Der Grundsatz „kein Prozentregler“ bleibt.

(4) Zwei Phase-1-Zuordnungen sind zu korrigieren. Erstens UX-37/D.3 „statt Autoloot“: Die Engine-Beute am Kampfende ist Besitzstand, der Kanon schließt nur Beute aus, die die Oberfläche selbst bucht. Zweitens A.3 „Nie zeigen: eigene Anliegen“: Das ist strenger als ENT-147, das ausgesprochene Anliegen erlaubt; nötig ist dafür ein Filter auf Alarics tatsächliches Wissen. Außerdem passt UX-32 nur zu gebuchten Ankündigungen, nicht zu Absichten in jedem Zug (ENT-19).

(5) Mehrere nicht umgesetzte Mechaniken bekommen durch eine CRPG-artige Oberfläche mehr Gewicht: Verbündetenziel (KAMPF-18), Zustände (KAMPF-20), Signaturen (KAMPF-04) sowie Figurenarchetypen und Elite-Ehrlichkeit (MON-01, MON-05). Die Oberfläche darf diese Mechaniken nicht vortäuschen, sondern muss Sperrgründe und ehrliche Beschriftungen zeigen.

(6) Registerinkonsistenz, nur gemeldet: Der Rest von PARTY-05 nennt noch die Mehrfacheinladung, die PARTY-03 als umgesetzt führt.

