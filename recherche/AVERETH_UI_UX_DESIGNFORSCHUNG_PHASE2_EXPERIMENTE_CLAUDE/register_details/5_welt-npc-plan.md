# Registerneubewertung – Details: WELT, NPC, PLAN

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## WELT-01 – PULSE: ein deterministisches Ereignisfenster je geeignetem Zug

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; Pakete A/C/B .162–.168; Zählweise .269 (ENT-47)) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-42, UX-84

PULSE ist reine Engine-Mechanik: ein Wurf je Zug nach Kanon §8. Eine neue Oberfläche berührt PULSE nur an zwei Stellen. (1) Ein Reiseplan darf allgemein „Wegereignis möglich“ zeigen (UX-42, D10). Chance, Fehlwurfzähler oder ein Fensterergebnis vor der Erzählung zeigt er nie. (2) Bühne und Musik wechseln erst bei einem gebuchten Kampf oder einer gebuchten Begegnung, nicht schon beim offenen Fenster. Der Mechanik-Puls (UX-12) darf ein PULSE-Faktum erst zeigen, wenn es wahrnehmbar gebucht ist (FP-03). Einen eigenen UI-Auftrag gibt es nicht.

**Architektur:** Keine UI-eigene Chancen- oder Gefahrenanzeige. Der Musik- und Bühnenwechsel folgt nur dem gebuchten Kampfzustand (UI-I7-Vorrangtabellen).

<sub>Belege: register.json WELT-01 (status, codebelege src/v4/pulse.js:340–344, content/rules.json pulse.additive); 02_DESIGN_KANON.md §8; Masterplan D10; GPT-Review FP-03</sub>

## WELT-02 – ROAD AHEAD als Reiserahmen des PULSE-Fensters, Reisehalt

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U1-B/U2-B; umgesetzt in .278 (B1); .279 GPT-278-01/02 korrigiert) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-42

Der Reisehalt ist gebuchte Wahrheit: go.halt, ein Etappenwert je Antwort (world.js leg) und die Fortsetzung. Mit einer dynamischen Hauptbühne wird „unterwegs“ zu einem eigenen sichtbaren Zustand aus Ausgangsort, tatsächlichem Halt oder Wegpunkt, offenem Ziel und „Weiterreisen“. Heute erscheint das nur als Statuszeile (scene.place „On the way to …“) und in der Zugkarte. Phase 1 deckt mit UX-42 nur den Plan vor dem Aufbruch ab, nicht den laufenden Zustand. Die Bedeutung steigt, weil jede Abweichung in einer Reiseanzeige sofort sichtbar wird: ein Halt am falschen Ort, ein verlorenes Ziel oder ein Ortssprung. Die offenen Punkte betreffen genau diese Anzeige (GPT-Gegenreview 1 B.2; A1 nur im Experiment .289 umgesetzt, nicht abgenommen). Die Mechanik bleibt bei der Engine. Die UI liest Etappe und Halt aus dem gefalteten Zustand und bietet die Fortsetzung über die vorhandene Option kind:'continue' an.

**Neues Bedienkonzept:** Reisebühne im Rahmen: Ein Etappenband (Ausgangsort – gebuchter Halt oder Wegpunkt – Ziel) liegt über dem Reisehintergrund. Bei einem Halt zeigt sie den Zustand „Reise unterbrochen“ mit dem Grund aus der Meldung, dazu „Weiterreisen“ als typisierte Fortsetzung und daneben Freitext. Es gibt keine Fortschrittsprozente und keine erfundene Strecke.

**Im Prototyp:** Der Phase-2-Atlas (recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/js/atlas.js) zeigt Ziele aus travelOptions und die Grundzeit aus arrivalFloor. Einen laufenden Reisezustand mit Halt stellt er nicht eigens dar.

**Alte Einschränkung:** Der Reisezustand erscheint nur als Zeile in der Statusleiste bzw. Zugkarte innerhalb der Nachricht (Layout A).

**Architektur:** Die Anzeige stammt nur aus go.halt bzw. dem gefalteten Szenenzustand der aktiven Revision; die UI rechnet keine eigene Etappe. Es gibt keine garantierte Ankunft (FP-02); die Ankunft bucht erst der Weltabgleich (FP-03).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (kategorie / phase1_ux / begruendung): Hauptkategorie "gewinnt_bedeutung", nebenkategorie "ausserhalb_ui", passend zu ui_bezug stark, gpt_status neue_studie und dem eigenen Bedienkonzept. phase1_ux nur ["UX-42"] (teilweise). UX-41 beschreibt eine Ankunftszeit vor dem Aufbruch und ist nach FP-02 unzulässig. UX-46 ist eine Ortsvignette ohne Reisezustand. Die offenen Punkte nach B.2 (chronologische Haltegrenze, bestätigter Etappenbeginn) sind Engine-Semantik, keine Anzeige: „werden in einer Reiseanzeige sichtbar“ statt „betreffen genau diese Anzeige“. — *Grund:* Die Analyse sagt selbst, Phase 1 decke „mit UX-42 nur den Plan vor dem Aufbruch ab, nicht den laufenden Zustand“. Phase-1 C.5 UX-41/UX-46; GPT-Review FP-02; WELT-02 beobachtung (B.2 „chronologische Haltegrenze, bestätigter Etappenbeginn“ für den Korrekturpatch).

<sub>Belege: WELT-02 besitzstand und beobachtung (go.halt, world.js leg, auth.pulse.leg, A1 im Experiment .289); codebelege src/v4/world.js stopRoad/passPoint/bookPassingPoint; src/v4/travel_options.js:120 (travelOptions, Optionen kind 'go'\|'continue'); Masterplan §6.7 (Reichshalt „On the way to …“); GPT-Review FP-02/FP-03</sub>

## WELT-03 – Gefahr bei Rast und Warten außerhalb sicherer Unterkunft

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); Paket C bleibt Besitzstand; U7-B umgesetzt in .278 (B1)) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-120

Die Rastgefahr ist Engine (Kanon §8 Paket C, .278 U7). Die heutige UI hat dafür schon eine ehrliche qualitative Zeile ohne Chance (src/ui/model/rest.js restPlaceLine aus pauseSafety/townExposure, z. B. „Auf der Straße: … eine Rast kann gestört werden“). Ein Rast- oder Lagerfeuerbildschirm (UX-120) übernimmt diese Zeile unverändert, der Umbau ändert am Eintrag nichts. Die Zeile muss eine Regelaussage bleiben und darf nicht zur Gefahrenprognose werden.

<sub>Belege: WELT-03 besitzstand und codebelege (src/v4/settlement.js townExposure, src/v4/pulse.js pauseSafety); src/ui/model/rest.js:1–29; 02_DESIGN_KANON.md §8 (Paket C, .278 offene Stadtorte)</sub>

## WELT-04 – Begrenzte NPC- und Fraktionsuhren

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Forschung B, 30.11.2026); U10-A: echte Uhren erst bei belegtem Bedarf; abgeleitete Entwicklung separat WELT-22) · Rest: wenige Uhren je Region mit kleinen engine-eigenen Folgen  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* bewusst nicht verfolgen

Die Mechanik ist zurückgestellt und hat keine Daten. In Spieloberflächen läge eine sichtbare Fraktions- oder NPC-Uhr nahe (Blades-Muster). Das widerspräche aber der Leitplanke „Uhr bildet Absicht ab“: NPC-Absicht ist kein Spielerwissen (Phase-1 A.3 „Nie zeigen“). Auch ENT-66 steht dagegen. Falls die Uhren je kommen, erscheinen nur ihre gebuchten Folgen in Chronik oder Journal.

<sub>Belege: WELT-04 entscheidung und leitplanke; ENT-56, ENT-66; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md A.3 („Nie zeigen“)</sub>

## WELT-05 – Gerüchte und Wissensweitergabe außerhalb der Szene

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U9-B: Gerüchte zuerst, ohne auf Passivitätsbeleg warten zu müssen; kein Implementierungsauftrag) · Rest: Kontaktgebundene optionale Gerüchte aus belegten öffentlichen lokalen Vorgängen mit plausibler Quelle und Zeit; echte Weitergabe erst bei erzähltem Vorgang buchen.  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-122, UX-40

Die Engine unterscheidet Quellenwissen bereits nach told, rumor und inferred. Bei rumor und inferred gilt die Haltung „suspects“ (src/delta.js:636–667), Orte können „by rumour“ bekannt sein (src/v4/known.js:109). Das ist Spielerwissen mit Quelle und eignet sich gut für eine Gerüchtewand oder eine Journalseite „Gehörtes“ (UX-122) sowie für unverortete Gerüchte am Atlasrand (Vision D, UX-40). In einer großen UI wird ein Gerücht zur sichtbaren Spur, der man nachgehen kann, statt einer vergessenen Prosazeile. Das erhöht den Wert des offenen Rests (kontaktgebundene Gerüchte; P21/P29 nur im Experiment .288). Phase 1 ordnete UX-122 keinem Registereintrag zu. Die Zuordnung zu WELT-05 passt unter zwei Bedingungen: Verbindungen zwischen Zetteln entstehen nur aus gebuchten Bezügen (who, recall_at, Quelle), und ein Gerücht erscheint nie als bestätigt („Hörensagen bleibt Hörensagen“).

**Neues Bedienkonzept:** Journalseite „Gehörtes“: Zettel mit Quelle (wer, wie, wo, wann) und Stempel „unbestätigt“ bzw. „widerlegt“ (known: false). Verknüpfungen zum Ort im Atlas oder zur Person im Personenbuch entstehen nur über gebuchte IDs. „Nachgehen ✎“ legt einen Entwurf an.

**Architektur:** Nur Spielerwissen (stance/source aus Alarics Sicht). Keine engine-erfundene Verfälschung, keine Ausbreitungsgrafik. Eine Revision entfernt das Gerücht samt Quelle (FP-01).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (architektur_hinweis): „Widerlegt“ nur aus Alarics eigenem Wissen: bei Orten known:false über place.updated, sonst ein späteres Wissensereignis von pc. Nie aus claim.truth, denn die Engine setzt diesen Wert aus der Weltwahrheit ('false', wenn eine funktionale Tatsache widerspricht). Er wäre verborgenes Wissen. — *Grund:* src/delta.js:656–662 (claim.created mit truth 'false'/'unknown' aus current world truth; Spielerhaltung nur 'suspects'/'believes'); src/v4/known.js:38–39 (known:false nur, wenn die Geschichte den Bericht widerlegt); GPT-Review FP-01.

<sub>Belege: WELT-05 besitzstand, rest, leitplanke und beobachtung; src/delta.js:636–667; src/v4/known.js:104–111 (knownNote: by rumour, in writing, on a map); Phase-1 C.13 UX-122 und B.4 Vision D; ENT-20</sub>

## WELT-06 – Story Sifting: einzelner Anschlusshinweis aus echten Events

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U12-B: optionale Anknüpfungen, sofern passend) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Der Hinweisplatz ist Erzählerkontext (hint_slot.js: „A hint is never presence, never a booking“; NOT YET SHOWN). Zeigt die UI ihn an, etwa in der Hinweis-Glocke (UX-05) oder als Spur, verrät sie dem Spieler, welche Option der Erzähler bekam, bevor etwas erzählt ist. Das verletzt „Gezeigt heißt gewusst“ und FP-01. Einziger UI-Punkt: Der vorhandene Schalter hintSlot gehört in die Einstellungen.

**Architektur:** auth.hint und pulse.rolled erscheinen höchstens in einer Diagnoseansicht (UI-23), nie in der Spielerfläche oder der Hinweis-Glocke.

<sub>Belege: WELT-06 besitzstand (Schalter hintSlot) und leitplanke; src/v4/hint_slot.js Kopfkommentar; 02_DESIGN_KANON.md §8 (.281 Hinweisplatz); GPT-Review FP-01</sub>

## WELT-07 – Erkundungs- und Fundvielfalt außerhalb von Kämpfen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G1/G2 Zielrichtung; keine Implementierungsfreigabe) · Rest: L2 Fundvariation, seltene ortsgebundene Funde, Elite-/Minibossmaterial; Weltanker v1 und sichtbare Funde ohne unnötigen Suchwurf.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-74, UX-37, UX-70

Der Rest ist Content und Mechanik. Die neue UI macht Funde aber sichtbarer: eine „Am Boden“-Liste (UX-74), der Kampfabschluss mit „Am Boden ansehen“ (UX-37), Rang-Badges im Inventar (UX-70) und nach GPT §6 anklickbare bekannte Gegenstände in der Szene. Damit steigt der wahrgenommene Wert echter Funde. Sichtbare Bodenfunde kommen schon heute aus presentModel.ground (groundAccess/takeBlocked). Einen Autoloot-Knopf über Kanon §9 hinaus gibt es nicht.

<sub>Belege: WELT-07 besitzstand, rest und spielerwunsch (User01/02/04/07); src/ui/model/panes.js:90–107 (presentModel.ground); 02_DESIGN_KANON.md §9; GPT-Review §6 (Interaktive Szenenillustration)</sub>

## WELT-08 – Monster-Sapienz, Lageanlässe, Populationen, sapiente Anführer, Monsterkulturen

*Register:* teilweise · Entscheidung: vorgeschlagen (Reviewer (Monsteranalyse 28.10.); Nutzerentscheidungen der Monsteranalyse §7 offen (MON-05)) · Rest: Kreaturen im Kampf stets sapient:false; Paket C (C1–C4); Sapienz mit Beleg, Lageanlässe, sapiente Anführer, Artkarte M-E  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-121, UX-35

Monster-Sapienz ist Engine und Lore. Für die UI folgt daraus nur, dass die Trennung von Personenbuch (npc) und Bestiarium (creature) der Engine-Art folgen muss, nicht einer UI-Einschätzung. Ein sapienter Anführer der Art npc gehört ins Personenbuch, ein Kreaturengegner ins Bestiarium mit Wissensstufen (UX-121). Einen eigenen UI-Auftrag gibt es nicht.

<sub>Belege: WELT-08 rest und beobachtung (Forschung I: envelope.js sapient = kind !== 'creature'); Phase-1 UX-121</sub>

## WELT-09 – Orts- und Bewegungsflexibilität (Reiseabsicht, Bewegungsarten, Suche, Ortsbuch)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; .190–.265) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-40, UX-43, UX-02, UX-23, UX-26

Das Rückgrat jedes Atlas sind drei Dinge: das Ortsbuch (place_book.js), die lokale Reichweite (movement.js localReach: ein Ort der Siedlung oder ein Standpunkt hier, alles darüber ist Reise) und die offene Bewegungsautorität aus .285/.286. Eine Stadt-Zoomstufe macht die heute nur im Prompt erklärte Grenze zwischen lokal und Reise sichtbar. Bekannte Unterorte lassen sich dann direkt typisiert wählen. Streichen oder abschwächen. Bei M61/M62 suchte der Spieler einen unbekannten Händler. Der Erzähler betrat einen nur gemeldeten Laden, die Ortsprüfung verwarf den Eintritt, und die Faltung behielt das Bad. Das ist ein Engine- bzw. Faltungsfehler. Ein Klick auf bekannte Ziele berührt ihn nicht, zumal die Suche nach Unbekanntem laut Analyse Freitext bleibt. Der Spielerwunsch „Geschäfte zeigen und wählen lassen“ wird für bekannte Läden zur Klickauswahl. Die offene Suche nach unbekannten Läden bleibt Freitext bzw. Planner (ENT-400), weil unbekannte Orte nicht gezeigt werden dürfen (ENT-69). Zur Phase-1-Zuordnung: UX-40 und UX-43 (Atlas, Stadtansicht), UX-02 (Ortspfad) sowie UX-23 und UX-26 (Kontextmenü, @-Ziele) passen. UX-43 setzt allerdings Stadtteile voraus, die es als Daten nicht gibt (siehe WELT-13).

**Neues Bedienkonzept:** Atlas mit den Zoomstufen Reich › Umland/Region › Siedlung › Ort. In der Siedlungsstufe erscheinen bekannte Orte als Knoten mit Gewerbesymbol. Ein Klick löst innerhalb der Siedlung einen typisierten lokalen Gang aus, außerhalb einen Reiseplan. Daneben gibt es immer „Nach … suchen ✎“ als Entwurf für Unbekanntes.

**Im Prototyp:** Der Phase-2-Atlas setzt das schon mit echten .289-Daten um: werkzeuge/views.mjs atlasView (knownPlace, Eltern nur, wenn bekannt, scene.history) und prototypen/js/atlas.js (Zoom Reich → Ort → Dungeon). Die Lage ist Darstellung, die Nachbarschaft echt.

**Alte Einschränkung:** „Wege & Ziele“ ist ein flaches Raster im einzigen offenen Panel (Leitregel 2: 6–8 Hauptaktionen, Rest unter „Mehr“). Der User24-Wunsch nach einer hierarchischen Reiseansicht entstand aus Platzmangel.

**Architektur:** Typisierte Auswahl über travelOptions bzw. #go aus einer Zielmenge (D4). Die Engine prüft beim Senden neu, und der Planner kann das Ziel einer typisierten Auswahl nicht ändern (Masterplan M7).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Streichen oder abschwächen. Bei M61/M62 suchte der Spieler einen unbekannten Händler. Der Erzähler betrat einen nur gemeldeten Laden, die Ortsprüfung verwarf den Eintritt, und die Faltung behielt das Bad. Das ist ein Engine- bzw. Faltungsfehler. Ein Klick auf bekannte Ziele berührt ihn nicht, zumal die Suche nach Unbekanntem laut Analyse Freitext bleibt. — *Grund:* WELT-09 beobachtung (User24 M61/M62: „Erzähler betritt den nur gemeldeten Laden, die Ortsprüfung verwirft den Eintritt und der Fold behält das Bad … Der belegte Fehler ist der im Bad verbliebene Spielstand“); ENT-400.

<sub>Belege: WELT-09 besitzstand (Ortsbuch .190, localReach OR282, .285/.286), spielerwunsch (User24, ENT-400) und beobachtung (M61/M62); src/v4/travel_options.js:116–140; UI-I1 beobachtung (User24: hierarchische Reiseansicht); 02_DESIGN_KANON.md „Organische Ortskenntnis“</sub>

## WELT-10 – Fail-forward bei Hindernissen; faire, vorher erkennbare Natur- und Sturzgefahren

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback); Fachplan .208 §2 stellte tödliche Sturzsimulation zurück) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig

Fail-forward selbst ist Mechanik; Fachplan .208 stellte die Sturzsimulation zurück. Der zweite Teil, faire und vorher erkennbare Gefahren, hat aber eine echte UI-Seite. Bekannte, nicht verborgene Merkmale und Hindernisse der Szene liegen bereits als Projektion vor (presentModel.features, nur ohne hidden) und erscheinen heute als Liste im Reiter. Eine Szenenillustration mit Hotspots oder eine Merkmalsleiste („Steile Böschung · bekannt“) macht Gefahren vor der Handlung sichtbar, ohne Verborgenes zu verraten. Das berührt auch UI-27 (Schalter und Nischen als Szenendetail, zurückgestellt). Die fehlende Mechanik ersetzt es nicht.

**Architektur:** Nur Features ohne hidden. blockerOf prüft hidden selbst nicht (Masterplan §6.8), der Filter in der Ansicht muss daher bleiben.

<sub>Belege: WELT-10 entscheidung, spielerwunsch (User09) und quellen_d (Fachplan .208 §2); src/ui/model/panes.js:104 (features ohne hidden); GPT-Review §6 (Interaktive Szenenillustration); Masterplan §6.8 (Sperre nur, wenn das Feature nicht verborgen ist); UI-27</sub>

## WELT-11 – Vorsicht beim Rasten: Wache und geschütztes Lager

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U6-B umgesetzt in .278 (B1): Gefahrenfolgen, nicht Häufigkeit) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-120

Wache und geschütztes Lager sind umgesetzt, werden aber nur über Worte oder Begleitertaktik ausgelöst. Seit .281 liefert der Planner dafür die typisierten Felder activity.watch und activity.shelter. Ein Rast- oder Lagerfeuerbildschirm (UX-120 nennt ausdrücklich die Wache) kann dieselben Entscheidungen als Auswahl anbieten: wer wacht (Alaric selbst oder ein Begleiter mit Taktik Wache) und ob das eigene Zelt aufgeschlagen wird. Er kann auch ehrlich zeigen, dass Wachende sich nicht erholen. Das ist einfacher und bewusster als Freitext. Voraussetzung ist ein typisierter Weg, der genau die Felder erzeugt, die heute der Planner liefert; sonst entsteht eine zweite Deutung. Die Rast behält ihre PULSE- und Zeitregeln (F2).

**Neues Bedienkonzept:** Lagerbühne: Lagerhintergrund, Gefährten am Feuer, Wahl der Rastdauer (#rest-Optionen), Wache (Person), Unterstand (Zelt, falls im Besitz), Hinweiszeile aus restPlaceLine. „Rasten“ ist ein typisierter Zug.

**Architektur:** Die Rastoption ist nur Eingabe in den bestehenden Befehls- bzw. Planner-Pfad (activity.watch/shelter). Die Engine prüft, es gibt keine Wahrscheinlichkeitsanzeige und keine Senkung der PULSE-Chance (Leitplanke).

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (kategorie / neues_bedienkonzept / architektur_hinweis): Die Kategorie steht unter Vorbehalt. Einen typisierten Weg für Wache oder Unterstand gibt es nicht: #rest nimmt nur eine Dauer an. watch und shelter sind ausschließlich Planner-Felder. Die Wache eines Begleiters ist eine Taktikanfrage, über die party_decision entscheidet, also ein Modellaufruf mit NPC-Autonomie. Kanon §8 bindet das Zelt an „in seinen Worten“. Eine Auswahl im Lagerbildschirm braucht daher eine Engine-Erweiterung von #rest und eine Kanonprüfung analog M8. Bis dahin legt sie nur einen Entwurf ✎ für den Planner an, und der Gewinn gegenüber Freitext ist gering. — *Grund:* src/commands.js:39 („#rest <minutes> … until dawn“); src/v4/planner.js:127 (8b: watch/shelter als Felder von rest/sleep/wait); src/v4/party_actions.js:19 (Taktik 'watch'); Masterplan §6.9 („Einladung und Taktik sind Anfragen; die Entscheidung trifft … party_decision“); 02_DESIGN_KANON.md §8 („ein eigenes Zelt nur, wenn er es in seinen Worten aufschlägt“); Masterplan §5.7 M8.

<sub>Belege: WELT-11 besitzstand, leitplanke und beobachtung (.281 activity.watch/activity.shelter mit Objekt-ID, Menge, Halter); codebelege src/v4/pulse.js shelterOf/watchersOf; src/ui/model/rest.js; 02_DESIGN_KANON.md §8 (.278 Wache, geschütztes Lager); Masterplan F2</sub>

## WELT-12 – PULSE: bekannte Personen bevorzugen; Gespräche vor neuen Anlässen schützen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U4-B und U5-B; U12-B zur passenden Weltverankerung) · Rest: Wiederbegegnung reisender Rollen (Fuhrmann, Händler) unterwegs nur über eine typisierte Quelle möglich (Entscheidungsbedarf Etappe 10; keine Wortliste über occupation, ENT-309); schwere Verletzung außerhalb des Kampfes als Zustandshinweis nicht typisiert.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-52

Wiederbegegnungspräferenz und Gesprächsschutz sind Erzählerzeilen am Hinweisplatz (NOT YET SHOWN). Die UI darf eine mögliche Wiederbegegnung nicht vorab andeuten, etwa mit einer Marke „X könnte auftauchen“. Erst die erzählte und gebuchte Ankunft erscheint in der Porträtreihe der Anwesenden. Einen UI-Auftrag gibt es nicht.

<sub>Belege: WELT-12 besitzstand und leitplanke („keine automatische Anwesenheit“); 02_DESIGN_KANON.md §8 Hinweisplatz</sub>

## WELT-13 – Städte-Grundgerüst / Stadtgenerator; Offline-Prüfung des Ortsgraphen

*Register:* teilweise · Entscheidung: gewünscht (Nutzer; Nutzeridee Mauer + Distrikte (Diskussion 29.11.)) · Rest: Generator für Mauer/Distrikte, Ortsgraph-Prüfung; größenabhängige Viertel als späteres Paket  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-43, UX-40

Stadtgenerator (Mauer, Distrikte) und Ortsgraph-Prüfung sind Engine und Content, für eine Stadt-Zoomstufe aber zentral. Ohne Viertel bleibt die Siedlungsebene eine flache Menge bekannter Orte. „district“ ist zwar eine Ortsart (src/v4/domain.js:30 PLACE_KINDS), doch content/lore.json kennt keine Viertel. Phase-1 UX-43 („Stadtteile als Knoten um den Ortskern“, Abhängigkeit „jetzt“) passt deshalb nur eingeschränkt: Heute lassen sich nur Unterorte direkt unter der Siedlung darstellen. Die Ortsgraph-Prüfung gewinnt zusätzlich an Bedeutung, weil ein Atlas falsche Elternwahl (WELT-32) sofort zeigt. Die Leitplanke „keine feste Viertelzahl“ gilt auch für die Darstellung.

**Neues Bedienkonzept:** Stadtzoom als Schaubild: Ortskern (Tor, Markt, Gildenhalle) mit bekannten Unterorten. Viertel erscheinen erst, wenn die Engine sie führt. Bis dahin ordnet die Anzeige nach Ortsart oder Gewerbe, mit dem Stempel „schematisch“.

**Architektur:** Die Gruppierung ist reine Anzeige. Die UI erzeugt keine Orts-IDs und keine Viertel (ENT-432: keine neue Identitätsarchitektur).

<sub>Belege: WELT-13 rest, leitplanke und beobachtung (Forschung I: Siedlungsbaukasten mit größenabhängigem Viertel-Rahmen); src/v4/domain.js:30; content/lore.json locations (keine Viertel; „district“ nur in content/deltas.json und content/rules.json); Phase-1 UX-43</sub>

## WELT-14 – Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager)

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Gegenreview .275 §9); Architekturfrage) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-74

Die Obhut von Bodenobjekten ist eine Architekturfrage. Eine „Am Boden“-Liste zeigt nur, was groundAccess und takeBlocked heute erlauben (presentModel.ground mit Begründung why). Ohne Obhutszustand kann die UI kein „dein Lager“ anzeigen, und sie darf einen solchen Zustand auch nicht selbst führen (keine zweite Zustandsbank).

<sub>Belege: WELT-14 entscheidung (Architekturfrage); src/ui/model/panes.js:100–103; 02_DESIGN_KANON.md §10 (zweite Zustandsbank)</sub>

## WELT-15 – PULSE Paket D: Auswertung und Feinjustierung

*Register:* teilweise · Entscheidung: zurückgestellt (Nutzer (Forschung B, 30.11.2026); U3-A: keine weitere Chancenänderung; übrige Paket-D-Optionen nicht freigegeben.) · Rest: Weitere natürliche Auswertung; Abklingzeit/Häufung, Stadt-danger nachts, Reset nach Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“ weiterhin nicht beschlossen. U2 ersetzt F1-a als künftige Zielregel, siehe WELT-02. Diagnose zu …  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Es geht um Balance und Auswertung. PULSE-Diagnosen (pulse.rolled) gehören höchstens in eine Entwickleransicht (UI-23), nie in die Spielerfläche.

<sub>Belege: WELT-15 entscheidung und rest; 02_DESIGN_KANON.md §8 ([GEPLANT] PULSE Paket D)</sub>

## WELT-16 – Fremde Abenteurergruppen und wiederkehrende Abenteurer

*Register:* teilweise · Entscheidung: vorgeschlagen (Katalog (141er)) · Rest: wiederkehrende Abenteurer außerhalb von Dungeons  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-50

Fremde Gruppen sind Content und Engine (living.js). Wiederkehrende Abenteurer erscheinen in der UI wie jede bekannte Person im Personenbuch. Eine Gruppenzeile wäre reine Anzeige, sobald die Engine die Zugehörigkeit bucht. Einen eigenen UI-Bedarf gibt es nicht.

<sub>Belege: WELT-16 besitzstand und rest; codebelege src/v4/living.js:414</sub>

## WELT-17 – Routenbewertung / Gefahrenkarte (sicherer, normaler, gefährlicher Weg)

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Nutzer (PULSE-Designidee User19); in .269 ausdrücklich nicht umgesetzt) · Rest: braucht kanonische Geografie, Verkehr und Wachen  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-42, UX-41

Eine Routen- oder Gefahrenbewertung ist ein klassisches Atlaselement. In einer Kartenoberfläche gewänne sie deutlich an Wert, etwa für die Reiseplanung bei Tag und Nacht oder für bekannten Weg gegenüber Wildnis. Sie ist aber Mechanik: content/rules.json vermerkt ausdrücklich „No route rating“, und der Rest verlangt kanonische Geografie, die erst WELT-28 (Wegkanten, Wegstufen) liefern würde. Bis dahin darf die UI nur zeigen, was aus festen Regeln folgt und kein Weltwissen verrät: den Rahmen (Reise, Wildnis, Straße) und die Tageszeit nach Kanon §8, als qualitativen Satz wie im Rastbereich. Prozentwerte je Route, Populations- oder Begegnungsangaben sind ausgeschlossen (D10). Phase-1 UX-42 („Wegereignis möglich“, allgemein) ist die heute zulässige Form; eine echte Gefahrenkarte deckt Phase 1 nicht ab.

**Neues Bedienkonzept:** Der Reiseplan bekommt eine qualitative Rahmenzeile aus Regelrahmen und Tageszeit, z. B. „Wildnis bei Nacht: unterwegs kann mehr geschehen“. Eine echte Routenstufe kommt erst mit einer Engine-Bewertung.

**Architektur:** Nur Regelableitung, nichts aus Populationen, ungebuchten Begegnungen oder Weltfeldern, die Alaric nicht kennt. Keine garantierte Ankunftszeit (FP-02).

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (begruendung / neues_bedienkonzept): Für einen Reiseabschnitt kennt die Engine nur den Rahmen 'travel'. Wildnis oder Straße als Rahmen einer Route gibt es nicht. Die Art „danger“ hängt außerdem von Populationen des Gebiets ab, also von Weltbestand. Eine qualitative Routen- oder Gefahrenzeile im Reiseplan wäre deshalb eine UI-eigene Routenbewertung, und die ist nach WELT-17 nicht beschlossen. Zulässig bleibt nur das allgemeine „Wegereignis möglich“ (UX-42) ohne Vergleich nach Tageszeit oder Gebiet. Eine Rahmenzeile käme erst mit einer Engine-Funktion analog restPlaceLine/pauseSafety. — *Grund:* src/v4/pulse.js frameOf (:481ff.: exposure.type === 'travel' → frame = 'travel'); kindOf (danger halbiert ohne populationsOf/encounter_levels = Weltbestand); content/rules.json pulse.additive.note „No route rating“; WELT-17 Entscheidung „vorgeschlagen“ und Hinweis „in .269 ausdrücklich nicht umgesetzt“. Der Vorschlag widerspricht dem eigenen WELT-01-Hinweis „Keine UI-eigene Chancen- oder Gefahrenanzeige“ und src/ui/model/rest.js:1–3 („never a chance“).

<sub>Belege: WELT-17 rest und beobachtung (Forschung B: bekannter Weg −3 Prozentpunkte; Forschung I: WELT-28 als geforderte Geografie); codebelege content/rules.json pulse.additive.note „No route rating“; 02_DESIGN_KANON.md §8 (Rahmen und Tageszeit); Masterplan D10</sub>

## WELT-18 – Wetter und Ressourcen als PULSE-Modifikatoren

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (Claude 15.11.); „jetzt nicht begründet“) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-81

Einen Wettermodifikator der Chance gibt es nicht. Für die UI bleibt nur ein Hinweis: Wetter-Overlays (UX-81) sind kosmetisch und lesen nur gebuchte, aktuelle Wetterfakten (atmosphere.js, O4-B). Sie dürfen keine mechanische Wirkung nahelegen.

<sub>Belege: WELT-18 entscheidung und beobachtung; src/ui/model/atmosphere.js:180–188; UI-I7 besitzstand (O4-B)</sub>

## WELT-19 – PULSE-Fenster an passende Weltbelege binden (Vorschattung)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U12; Zielrichtung, keine Implementierungsfreigabe) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Der Weltbeleg ist Diagnose und Erzählerhinweis. Im Dungeon kann er die Art des nächsten freien Minions nennen, also verborgene Information. Er darf deshalb nie in Spielerfläche, Wartekarten (UX-91) oder Bühne erscheinen; sichtbar wird erst, was erzählt und gebucht ist.

**Architektur:** Wartekarten nur aus Spielerwissen (Bestiarium, Journal), nie aus pulse.rolled oder auth.pulse.

<sub>Belege: WELT-19 besitzstand und leitplanke; 02_DESIGN_KANON.md §8 (Hinweisplatz, B-Quellen); GPT-Review FP-01</sub>

## WELT-20 – PULSE-Vielfalt innerhalb der Arten und weiches Motivgedächtnis

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U12; Zielrichtung, keine Implementierungsfreigabe) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-22

Spielarten und Motivgedächtnis sind Erzählerkontext. Ein möglicher UI-Bezug: Kanon §8 nennt nach einem Ereignis ausdrücklich die Wahl „übergehen, beobachten, nachgehen“. Diese drei könnten als Buchoptionen (UX-22) bzw. Entwürfe ✎ erscheinen, aber erst nach der Erzählung und ohne die Spielart vorab zu verraten. Sonst gibt es keinen UI-Bezug.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (begruendung / phase1_ux): Keine PULSE-spezifischen Optionen in der UI. Wann sie erscheinen sollen, ließe sich nur aus dem offenen Fenster bestimmen (pulse.rolled/auth.pulse, laut Kanon Diagnose). Die Optionen würden dann verraten, dass ein Engine-Ereignis vorlag und welche Haltung es dem Erzähler anbot. Das gilt auch dann, wenn der Erzähler das Ereignis nur atmosphärisch erzählt. Die Wahl bleibt Freitext oder allgemeine Buchoptionen ohne PULSE-Bezug. phase1_ux leer. — *Grund:* 02_DESIGN_KANON.md §8: das Fenster „nennt … die Wahl, es zu übergehen, zu beobachten oder ihm nachzugehen“ (an den Erzähler); „Diagnose: Das Fenster vermerkt … in pulse.rolled und auth.pulse“. Der Vorschlag widerspricht den eigenen Hinweisen zu WELT-06/WELT-19 („auth.hint und pulse.rolled … nie in der Spielerfläche“); GPT-Review FP-01.

<sub>Belege: WELT-20 besitzstand (rules.json pulse.cues, Haltung ignore/watch/follow up); 02_DESIGN_KANON.md §8 (Spielarten und Ortsmotive); Phase-1 UX-22</sub>

## WELT-21 – Markttage, Feste und Händlerzüge als begrenzter Siedlungskalender

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U8; Zielrichtung, keine Implementierungsfreigabe) · Rest: Wenige konsistent abgeleitete besondere lokale Tage aus Seed, Siedlung und Spieltag.  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-01, UX-03

Der Siedlungskalender ist Content bzw. Mechanik und hat keinen Auftrag. Die Wochentage sind als reine Funktion des Spieltags beschlossen (ENT-279), die Engine-Zeile ist aber nicht beauftragt. Feste sind nur Erzählerwissen (Lorebook v0.15, nicht installiert). Ein Statusband mit Tag und Tageszeit (UX-01, UX-03) ist der natürliche Anzeigeort für den Wochentag und später einen bekannten Markttag, ganz ohne Modellaufruf. Damit gewinnt der Kalender Spielwert, etwa für die Planung „morgen ist Markttag in Alderwatch“. Den Wochentag darf die UI erst zeigen, wenn die Engine ihn liefert, sonst entsteht eine UI-eigene Wahrheit. Schließzeiten darf sie nicht erfinden (ENT-279: keine automatische Händler-Schließung).

<sub>Belege: WELT-21 rest, bedingung, leitplanke und beobachtung (Fachplan I §4.5, Lorebook v0.15, Nutzerbewertung 06.12.2026); ENT-279; Phase-1 UX-03</sub>

## WELT-22 – Abgeleitete Entwicklungsstände offener Angelegenheiten

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung B, 30.11.2026); U9; Zielrichtung, keine Implementierungsfreigabe) · Rest: Nach Gerüchten schrittweise situationsgebundene Entwicklungsanlässe aus vorhandenem Thread und verstrichener Spielzeit ableiten.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Abgeleitete Entwicklungsstände sind Engine. Das Journal (Detail d3 „Fristuhren“, UI-I2) darf eine Angelegenheit nur mit gebuchtem Stand und gebuchter Frist zeigen. Eine tickende Anzeige „verschlimmert sich“ aus bloßem Zeitablauf widerspräche der Leitplanke „Alter allein ist kein Ausgang“.

<sub>Belege: WELT-22 leitplanke; Phase-1 A.3 (Fäden {lead, deadline, sign}, Journal mit Fristuhren d3)</sub>

## WELT-23 – Organische Ortskenntnis getrennt vom Weltbestand (Startwissen)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); E1-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-40, UX-45, UX-02, UX-11, UX-17

Organische Ortskenntnis ist die Wahrheitsgrundlage jedes Atlas: die Stufen unknown, reported, visited und false mit Berichten (by, how, where), revisionssicher. Für Orte erfüllt sie „Gezeigt heißt gewusst“ schon in der Engine. Mit einem großen Atlas wird sie vom Detail zur tragenden Säule. Entdeckung wird sichtbar: Aus einer Ortsmeldung wird ein Kartenknoten mit Quelle (UX-45), und „gehört von …“ (UX-40, Phase-1 D.2 Nr. 5) macht die Quelle zum Spielinhalt. Zugleich steigt das Leckrisiko. Ein Layout, das Elternketten über unbekannte Orte oder Regionen auflöst, verrät Weltbestand (Forschung I Beleg 02: eine ungefilterte Karte ist ein Spoiler). Die Phase-1-Zuordnung UX-40/45/02 passt. UX-11 und UX-17 (Stichwort-Links, Neu-Glanz) passen für Orte ebenso, wenn nur bekannte IDs verlinkt werden.

**Neues Bedienkonzept:** Atlas-Knoten in drei Zuständen: besucht fest, gehört gestrichelt mit Quellenzeile, widerlegt durchgestrichen. Die Entdeckungsanimation läuft nur beim tatsächlichen place.updated-Ereignis der aktiven Revision; ein Swipe nimmt den Knoten wieder weg.

**Im Prototyp:** werkzeuge/views.mjs atlasView filtert mit knownPlace und hängt Orte nur an bekannte Eltern; sonst wird ein Ort Wurzel. Das ist die richtige Lesegrenze.

**Alte Einschränkung:** Ortswissen erscheint heute nur als Text „known only by report …“ (knownNote) in „Wege & Ziele“; für Quelle und Lage fehlt in Layout A der Platz.

**Architektur:** Ein spielerseitiges Ansichtsmodell statt Rohzustand (FP-01): knownPlace, reports, scene.history. Keine Elternpfade über unknown. Entdeckungseffekte hängen an Revisionen, damit späteres Wissen nicht in frühere Züge zurückwirkt.

<sub>Belege: WELT-23 besitzstand und leitplanke; 02_DESIGN_KANON.md „Organische Ortskenntnis“ (.277); ENT-69, ENT-219; src/v4/known.js:13–125 (KNOWN, reportPlace, knownNote, visitEvents); recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md (Autorenartefakt, ungefiltert = Spoiler)</sub>

## WELT-24 – Weltanker: verborgene Fundstätten, Besonderheiten und Legenden als Weltbestand

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G1-B, G2-B, G12-B; Zielrichtung, keine Implementierungsfreigabe) · Rest: Weltanker unabhängig von Gildenaufträgen (G-M1 Fundstätten, außergewöhnliche Individuen, Meister, Händler, Legenden): stabile, nicht beliebig neu erzeugbare Weltidentitäten mit Inhalt aus geschlossenem Gebietsrang-Katalog (Ausrüstung, Material, Trank, …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-122, UX-64, UX-74

Weltanker (Fundstätten, Besonderheiten, Legendenüberreste) sind die „Wunder in der Welt“ aus dem Spielerwunsch. Eine große UI kann sie als Sammlung, Atlasmarke und Laufbahnmoment feiern. Der Ankerkern hat eine spielerseitige Sicht (anchorsHere(…,{audience:'player'}), src/v4/anchors.js:180), für die es laut Phase-1 A.3 keinen Abnehmer gibt. Im .289-Code nutzen nur Erzähler-, Extraktor- und Engine-Sichten den Kern (unlisted.js:222, catalog.js:684, guild.js:830, commands.js:1259), src/ui gar nicht. Es fehlt also eine UI-Idee mit eigener Kennung: „Bemerkenswert hier“ in der Szene, gefundene Anker im Journal („Lebensbilanz“, UI-I2 beobachtung G-29) und Hinweise (Gerücht, Karte, Spur) als Zettel (UX-122). Der Rest (G-M1 ff.) bleibt Content und Engine. Leitplanken: keine Spoiler, kein Fund ohne Weltvorgang; eine Revision entfernt Fund und Wissen.

**Neues Bedienkonzept:** Kapitel „Funde und Wunder“ im Chronik- bzw. Journalbuch: nur gebundene und gefundene Anker mit Ort und Tag. Hinweise darauf erscheinen als unbestätigte Zettel, eine Atlasmarke nur für bekannte Fundstätten, ein Entdeckungsmoment beim Fund-Ereignis.

**Architektur:** Ausschließlich audience 'player'. Die Sichten narrator, engine und extractor (reserved, unbound) gehören nie in die UI (FP-01). Kein Zähler „x von y“.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (phase1_ux / architektur_hinweis): phase1_ux nur ["UX-122"]. UX-64 (Laufbahn aus feats) und UX-74 (Bodenliste nach Kampf) decken keine Anker ab, und die Analyse sagt selbst, eine eigene Kennung fehle. Zusatz: anchorsHere liefert auch für 'player' nur Anker in der Elternkette eines Ortes. Für das Kapitel „Funde und Wunder“ und für Atlasmarken an anderen Orten braucht es eine engine-seitige Spielerliste. Die UI darf anchorsOf (engine-Sicht mit reserved/ungebundenen Ankern) nicht selbst filtern, sonst entsteht eine zweite Sichtbarkeitslogik. — *Grund:* src/v4/anchors.js:170–199 (anchorsHere: `if (!up.has(a.place)) continue`; Publikumsregeln); Phase-1 C.7 UX-64, C.8 UX-74; Phase-1 A.3 („Bemerkenswert hier“ ohne UX-Kennung); GPT-Review FP-01.

<sub>Belege: WELT-24 besitzstand, rest, leitplanke, beobachtung und spielerwunsch (User01/02/04/07); src/v4/anchors.js:180; Verwendungen src/v4/unlisted.js:222, src/v4/catalog.js:684, src/v4/guild.js:830, src/v4/commands.js:1259; Phase-1 A.3 („Bemerkenswert hier“, kein Abnehmer); UI-I2 beobachtung</sub>

## WELT-25 – Siedlungseigenart: feste lokale Identität jeder Siedlung

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G8-B; Zielrichtung, keine Implementierungsfreigabe) · Rest: Crownheart (Wochentage, I-P1), Cinder Throne und Thornheart (Monstersitz, Gewerbe, M-S offen); Katalog organisch entstandener Siedlungen (O-G12-A); Lesen von institutions, site und trades; Zeilenlänge beobachten.  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-46, UX-43

Die Siedlungseigenart liegt als fester Inhalt vor: content/lore.json locations[].character mit purpose, specialty, landmark, custom und trades für Alderwatch, Glassmere, Ashbridge, Asterhall und Blackgate. Heute erreicht sie nur den Erzähler, als volle Zeile bei der ersten Ankunft und als Kurzform bei Wiederkehr. Eine große UI kann ihr einen dauerhaften, modellfreien Ort geben. Über dem Stadtbild erscheint ein Ankunftstitel; UI-19 hat dafür bereits feste Bildfamilien für Ashbridge, Alderwatch und Glassmere. Nach dem Besuch zeigt der Atlas ein Ortsporträt mit Wahrzeichen, Brauch und Spezialität. Das erfüllt den Spielerwunsch aus User21 („Glassmere als Großstadt erkennbar“) visuell und ohne Prompttokens. Phase 1 hat dafür keine eigene Idee; UX-46 (Szenen-Vignette) deckt nur Ort, Wetter und Tageszeit. Grenzen: Sichtbar erst ab tatsächlicher Ankunft (die Startstadt gilt als besucht), und aus dem Gewerbefeld entstehen keine NPCs, Waren oder Preise (Leitplanke U8).

**Neues Bedienkonzept:** Eine Ankunftskarte mit Name, Reich, Wahrzeichen und Brauch, einmalig, überspringbar und ohne Pflichtwartezeit (FP-07). Danach steht dieselbe Karte als Seite der Siedlung im Atlas.

**Alte Einschränkung:** Das Bild der Stadt kommt heute über die ST-Hintergrundebene (#bg1, ST-Hintergrundordner) statt über eine eigene Bühne.

**Architektur:** Lesen nur über settlementCharacter (src/v4/settlement.js:280), den einzigen Lesepunkt. Die Sichtbarkeit hängt an settlementVisited; trades sind nur Beschreibung, nie Angebot.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (architektur_hinweis): Zusätzlich gehört ein Feldfilter dazu. settlementCharacter gibt den ganzen Datensatz zurück, also auch purpose, institutions, site, pressures und on_adventurers (Erzählersaat). Die UI zeigt nur specialty, landmark und custom, wie die Kanon-Vorstellung der Startstadt „ohne Zweck/Druck“. pressures erscheinen nie. — *Grund:* content/lore.json locations[].character (Felder purpose, specialty, landmark, custom, trades, institutions, site, pressures, on_adventurers); src/v4/settlement.js (pressures: „seeds of what often presses there, never its current state“); 02_DESIGN_KANON.md §8 Siedlungseigenart (E3-C: „Spezialität, Wahrzeichen, Brauch … ohne Zweck/Druck“); Phase-1 A.3 („nur gefilterte Teile“).

<sub>Belege: WELT-25 besitzstand, rest, leitplanke und spielerwunsch (User21); content/lore.json locations[].character; src/v4/settlement.js:280–358 (settlementCharacter, settlementVisited); UI-19 besitzstand (feste Bildfamilien); 02_DESIGN_KANON.md §8 Siedlungseigenart</sub>

## WELT-26 – Freiwillige Zwischenzeit auf ausdrücklichen Spielerwunsch

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (GPT, Forschung G, 30.11.2026); Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · Rest: G-42: längere Zwischenzeit für Lernen, Erholung oder Aufenthalt; keine erzwungenen Zeitsprünge oder automatische Hintergrundsimulation.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Die Idee ist zurückgestellt. Eine Zwischenzeit wäre klassisch ein eigener Bildschirm (Dauer, Tätigkeit), braucht aber Engine-Regeln und eine Nutzerentscheidung. Sie überschneidet sich mit UI-08 (kein #wait, Rast und Warten als Systemweg). Die UI greift nicht vor und löst keine erzwungenen Zeitsprünge aus.

<sub>Belege: WELT-26 entscheidung, rest und leitplanke; UI-08 rest</sub>

## WELT-27 – Regionale Folgen besonderer Bossereignisse

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (GPT, Forschung G, 30.11.2026); Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · Rest: G-43: lokale erzählerische Folgen gebuchter Bossereignisse, später ggf. mechanisch bei gesondertem Nachweis. Keine automatische Weltänderung durch bloßen Zeitablauf.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Es geht um erzählerische Folgen gebuchter Bossereignisse. Sichtbar werden sie höchstens als gebuchte Einträge in der Chronik; einen eigenen UI-Bedarf gibt es nicht.

<sub>Belege: WELT-27 rest und leitplanke</sub>

## WELT-28 – Regionsgerüst und Wegnetz mit Wegstufen (Gerüst + organisches Wachstum)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung I, 30.11.2026); I-G1, I-G2, I-G3, I-G4, I-G5, GPT-I-01, GPT-I-02 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · Rest: Wenige kanonische Landschaften (Ortsart region, im Startbaum unknown) je Reich; feste Wegkanten mit Wegstufe W0–W5 statt Kilometern für Hauptwege; organische Orte hängen sich mit near an …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-40, UX-42, UX-44

Das Regionsgerüst mit Wegkanten und Wegstufen ist die fehlende Weltgrundlage für den gewünschten Atlas mit Zoomstufen. Heute ist der Ortsbaum flach (Reich → Siedlung bzw. Dungeon, Forschung I). Es gibt keine Straßenkanten und nur eine Mindestzeit (arrivalFloor 15/60 min, src/v4/arrival.js:49–61). Ohne WELT-28 kann ein Atlas ehrlich nur Baum und Nachbarschaft zeigen: Linien zwischen Orten wären erfundene Geometrie (FP-02: eine Elternbeziehung ist keine Straßenkante), und Reisedauer ist nur als Untergrenze zulässig. Mit den Wegstufen W0–W5 wird eine ehrliche Größenordnung darstellbar („etwa ein Tagesmarsch“), mit organischen Wegkanten ein gereister Weg wie in Vision D. Phase-1 UX-41 („Dauer aus rules.json und Ankunftszeit“) passt deshalb nicht, solange es nur arrivalFloor gibt. UX-44 (Regionen statt Jagdspuren) beschreibt genau diesen Eintrag. Eine Vorstufe gibt es nur im Experimentstand .289: Je Inhaltssiedlung legt die Engine ein Umland als kind region an (src/v4/domain.js:1003), das beim Stadtbesuch bekannt wird (src/v4/known.js:96 visitEvents). Es eignet sich als mittlere Zoomstufe. Die Forschung-I-Karten sind Autorenartefakte und dürfen im Spiel nur gefiltert erscheinen.

**Neues Bedienkonzept:** Atlas in zwei Horizonten (GPT §6). Jetzt topologisch: Reich › Umland › Siedlung › Ort, gereiste Übergänge aus scene.history als dünne Spur, die Grundzeit als „mindestens“. Nach WELT-28 kommen Regionen als Flächen, bekannte Wegkanten mit Wegstufe und ein Reiseplan mit Größenordnung hinzu. Eine gemalte Kartenillustration bleibt unbeschrifteter Hintergrund hinter den Markern (Phase-1 D.3).

**Im Prototyp:** Der Phase-2-Atlas weist die Grundzeit ausdrücklich als Untergrenze und die Lage als Darstellung aus (prototypen/js/atlas.js Kopfkommentar). Das Umland erscheint in atlasView als umland-Flag (werkzeuge/views.mjs).

**Alte Einschränkung:** „Wege & Ziele“ ist eine Liste in einer Spalte ab 760 px (D1, F11). Der Kartenwunsch (U24:5, U28b:8) hatte keine Fläche.

**Architektur:** Keine Kilometer, kein Pathfinding und keine Schnellreise per Doppelklick (ENT-16, FP-02). Eine Region wird erst beim natürlichen Anlass bekannt (ENT-283). Wissensgrenzen gelten auch für indirekte Elternpfade (ENT-280, ENT-219).

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (begruendung / neues_bedienkonzept / prototyp_situation): arrivalFloor ist in .289 eine Pauschale ohne Distanz und keine Untergrenze. Ein GO bucht genau diesen Wert, und ein nicht beendeter Weg bucht höchstens ihn. Die Anzeige sollte lauten: „Pauschale (ohne Entfernung) – keine Reisedauer, keine Ankunftszeit“. Dieselbe Formulierung nutzt der Phase-2-Atlas in seinem eigenen UI-Text. Der Kopfkommentar von atlas.js („eine Untergrenze“) widerspricht diesem UI-Text und views.mjs. — *Grund:* src/v4/commands.js:656–660 (booked_min = floor); src/v4/world.js:1702–1706 („at most the way's authorized duration – its flat time … (arrivalFloor)“); src/v4/arrival.js:45–48 („the flat travel time“); Phase-2 werkzeuge/views.mjs:82 („weder Reisedauer noch echte Untergrenze“); prototypen/js/atlas.js:130 („Pauschale … keine Reisedauer, keine Ankunftszeit. Ein Halt unterwegs bucht weniger“) gegenüber atlas.js:4.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-40","UX-42","UX-44"]. UX-41 streichen. UX-44 deckt nur die Gruppierung von Jagdgründen als Regionen ab, nicht Wegnetz und Wegstufen W0–W5. Also „teilweise“ statt „genau“. — *Grund:* Die Analyse sagt selbst „UX-41 … passt deshalb nicht“, führt UX-41 aber in phase1_ux. UX-41 verspricht „Dauer aus rules.json und Ankunftszeit“, und das verwirft GPT-Review FP-02. Phase-1 C.5: UX-44 „Jagdgründe als benannte Regionen gruppiert“ (Abh. Mech), keine Wege.

<sub>Belege: WELT-28 rest, leitplanke, beobachtung und codebelege (src/v4/domain.js PLACE_KINDS, content/rules.json time.engine_clock); src/v4/arrival.js:49–61; src/v4/domain.js:592–606 und :1003; ENT-16, ENT-219, ENT-280, ENT-283; GPT-Review FP-02 und §6 („Lebendige Karte mit zwei Horizonten“); recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md</sub>

## WELT-29 – Reichsrichtungen, Teilkulturen und Kulturkarten als Lore

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung I, 30.11.2026); I-K1, I-K2, I-K3, I-K4, I-K5, I-K6, GPT-I-08 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · Rest: Abnahme und Installation von v0.15; Engine-Zeile für den Wochentag als spätere kleine Erweiterung (ENT-279, kein Auftrag); regionale Namensmuster zunächst natürlich erproben, keine Namensregel im Vertrag …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig

Reichs- und Teilkulturen sind heute reines Erzählerwissen (Lorebook v0.15, nicht installiert). Für eine große UI gibt es zwei echte Anknüpfungen. (1) Das beschlossene Gildenwappen samt Stahlplakette (ENT-278) taugt als Gestaltungsmotiv für Charakterbuch, Gildenbrett und Statusband: Schwert und Stab hinter rundem Schild, Bronze auf Dunkelgrün; die Plakette trägt Name, Halle, Registernummer und Kerben je Gildenrang. (2) Reiche können als Atlas-Reiter mit eigener Anmutung erscheinen (Bauweise, Farben, Musik), als reine Darstellung. Ein Kodex mit Kulturtexten dürfte nur zeigen, was Alaric tatsächlich erfahren hat (gebuchte Fakten und Erinnerungen), nie den Lorebook-Text; sonst zeigt die UI Narratorwissen. Phase 1 hat dazu keine Idee; A.3 nennt nur „Öffentliches Wissen im Buch ‚Wissen‘, nur gefilterte Teile“.

**Neues Bedienkonzept:** Plakette im Charakterbuch mit Kerben aus dem Engine-Gildenrang, ohne Machtrang (ENT-278). Wappen und Farbstimmung je Reich im Atlas. Eine Kodexseite nur aus gebuchtem Spielerwissen.

**Architektur:** Das Lorebook bleibt Prompt-Inhalt; die UI liest es nicht als Spielerwissen. Keine Ruf- oder Haltungszahl (ENT-09, ENT-20).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (neues_bedienkonzept / architektur_hinweis): Eine Registernummer führt die Engine nicht. Die UI erfindet keine, und das Feld entfällt, bis die Engine es führt. Die Plakette erscheint erst nach gebuchter Registrierung: obj.guild_plate bzw. guild.membership mit registered_name, rank, since und branch. — *Grund:* src/v4/domain.js:457 (guild.membership ohne Nummer); src/v4/guild.js:28 PLATE_ID; src/v4/commands.js:2654; ENT-278 (Planungsrichtung, keine Produktimplementierung); 02_DESIGN_KANON.md §10/D.3 (keine erfundenen Fakten in der Wahrheitsfläche).

<sub>Belege: WELT-29 besitzstand, rest und leitplanke; ENT-278, ENT-279; Phase-1 A.3 (Ortscharakter, Lore-Einträge, Fraktionen)</sub>

## WELT-30 – Legendeninhalte als Überlieferungen vor dem Legendenanker

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung I, 30.11.2026); I-L1, I-L2, GPT-I-05, GPT-I-06 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · Rest: L0 und L3 mit I-P6; L4–L6 in Reserve; Weltwahrheit erst über G-L2/D3-Anker; Überreste als Weltanker (G-M1).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-122

Legenden sind Überlieferungen im Lorebook; zur Weltwahrheit werden sie erst über Anker. Eine Legenden- oder Überlieferungsseite wäre reizvoll, etwa als Zusammentragen nach Art von Outer Wilds. Außer gebuchten Erinnerungen und Fäden des Spielers hat sie aber heute keine Engine-Datenbasis. Wichtig für die UI: keine Fortschrittsanzeige („2/5 Hinweise“), weil unauflösbare Legenden erlaubt sind und keine Pflichtkette entstehen darf, und keine Liste L0–L6. Die Anzeige gehört zu WELT-24 (Überreste als Anker) und UX-122.

<sub>Belege: WELT-30 besitzstand, rest, leitplanke und beobachtung (keine konkrete Legende im Bestand); ENT-02, ENT-159</sub>

## WELT-31 – Gesehene, nicht bekämpfte Anwesende fehlen nach Rückzug und Rückkehr (RETURN-01)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441 (N9-01); umgesetzt nur im Experimentstand, keine Produktübernahme.) · Rest: Natürliche Bewährung steht aus (persönlicher Usertest).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-52, UX-124

Die Korrektur liegt in der Engine (left.standing, witnessedOccupants) und nur im Experimentstand. Eine Bühne mit stehenden Figuren (UX-124, Szenenillustration nach GPT §6) oder eine Porträtreihe der Anwesenden (UX-52) macht genau diesen Fehlertyp sichtbar: Fehlt eine gesehene Gegnerin nach der Rückkehr, steht der Spieler vor einer leeren Bühne. Die UI darf trotzdem nichts behalten, was die Engine nicht in scene.present führt, sonst entsteht eine zweite Wahrheit. Mit Bühne wird die Bewährung des Fixes wichtiger.

<sub>Belege: WELT-31 besitzstand und beobachtung (P3-R-43002-N8-T1 #37–#41); src/ui/model/panes.js:90–98 (presentModel aus scene.present)</sub>

## WELT-32 – Ortskontinuität: bekannte Orte, Zimmer und Höfe entstehen als neue Orte (Ortsdrift)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441 (N9-03, nur echte Rückkehrprobleme); keine Geografie- oder Namensarchitektur.) · Rest: Elternwahl erzählter Orte (P3-M-43003-N8 #25 Steinbruchweg als Stadtort, N4-M-42009 #15 Heilerhütte unter dem Mühlhof) und die Wiederverwendungsquote (N8 11/20) nicht …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-40, UX-43

Ortsdrift ist im Chat-HUD eine Randerscheinung, in einem Atlas aber sofort sichtbar: doppelte Knoten (Schankraum neben dem Gasthaus), falsche Elternwahl (Heilerhütte unter dem Mühlhof) und nahe Orte auf Reichsebene (+60 min). Das Register misst die Ortskontinuität auf N8 mit 11 von 20 und duldet harmlose Abweichungen bewusst (ENT-432, ENT-409). Diese Duldung passt zur Erzählung, kollidiert aber mit einer Karte, die Orientierung geben soll. Für die Spieloberfläche wird der Rest (Elternwahl, Wiederverwendungsquote) daher wichtiger. Die UI kann abmildern: Elternbezüge schematisch zeigen, gleichnamige Orte unter derselben Siedlung nur in der Anzeige gruppieren (nicht zusammenlegen), einen Hinweis „zuletzt hier“ geben. Eine Ortskorrektur durch den Spieler wäre ein eigener Korrekturpfad analog NPC-08 und ist nicht beschlossen.

**Neues Bedienkonzept:** Vor jeder Gestaltungsentscheidung einen Atlas-Testlauf auf echten Driftdaten (N4-M-42009, N8). Gruppierung nur in der Anzeige, mit aufklappbaren exakten IDs (wie FP-06 bei Stapeln).

**Alte Einschränkung:** Bisher gab es nur die Liste in „Wege & Ziele“, in der Drift als zusätzliche Zielzeile kaum auffiel.

**Architektur:** Die UI legt keine Orts-IDs zusammen (ENT-432); die Gruppierung ist rein darstellend, maßgeblich bleibt die Elternwahl der Engine.

<sub>Belege: WELT-32 rest, leitplanke und beobachtung (N8 11/20; N4-M-42009 #15/#18/#77; N2-Fälle +60 min); ENT-432, ENT-409; GPT-Review FP-06 (Anzeige gruppieren, exakte IDs erhalten)</sub>

## NPC-02 – Stabile NPC-Identität, Wiederbegegnung und Rollenwissen

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); R2-02; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K1 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-11, UX-17, UX-50, UX-51, UX-52

Stabile Identität und getrenntes Namenswissen sind die Voraussetzung für Personenbuch, Porträts und Stichwort-Links. Rufname, Nachname und voller Name kommen nur aus einer Quelle im Zug, Unbekannte erscheinen nach ihrer Erscheinung, distinct_from trennt Namensvettern, und bei Mehrdeutigkeit gibt es eine Rückfrage mit allen Kandidaten. Mit Porträts fest je NPC-ID (UX-51) und einer Porträtreihe (UX-52) wird eine Doppelperson sofort als zwei Gesichter sichtbar; Identität gewinnt also an Gewicht. Zugleich wird die Mehrdeutigkeitsrückfrage einfacher: Kandidaten erscheinen als Karten mit Porträt und letztem gemeinsamen Moment statt als Textrückfrage (berührt UI-25). Die Phase-1-Ideen UX-11, UX-17 und UX-50–52 passen. UX-11 aber nur mit exakter Zuordnung nach Spielerwissen (playerLabel), damit ein vom Erzähler genannter, Alaric unbekannter Name keine Identität verrät.

**Neues Bedienkonzept:** Personenkarte mit bekanntem Namen oder „Name unbekannt · Erscheinung“. Ein Namenserwerb wird zum kleinen Moment („Du kennst jetzt: <Name>“), nur beim gebuchten Lernereignis. Bei Namensvettern wählt der Spieler aus einer Kandidatenauswahl.

**Im Prototyp:** peopleBook in werkzeuge/views.mjs nutzt playerLabel, momentsWith und sharedHistory; das ist die richtige Lesegrenze.

**Alte Einschränkung:** Personen erscheinen nur im Reiter „Anwesende“ (peopleModel aus scene.present) bzw. einzeln über #npc.

**Architektur:** Nur playerLabel bzw. sceneHandle, nie den rohen entities[].name. Die Porträtzuordnung ist rein visuell und deterministisch je ID (UX-51 R); die UI trifft keine Identitätsentscheidung.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (begruendung / neues_bedienkonzept): Streichen. Die „Rückfrage mit allen Kandidaten“ aus NPC-02 besitzstand (.282 K5) ist keine Frage an den Spieler. Sie ist eine Ablehnung der Extraktormeldung: Es gibt weder Zusammenlegung noch eine neue Person, und die Diagnose steht in #audit. Eine Spielerwahl der Identität wäre ein neuer Identitätsweg und keine UI-Aufgabe. UI-25 betrifft nur die vorhandenen CLARIFY-Fragen zu Spielerbefehlen, etwa zu Ort, Angebot, Auftrag oder Ware. — *Grund:* src/v4/identity.js:103–150 (resolvePersonRef → {ambiguous}); src/v4/world.js:3618–3623 („an open identity is refused (no merge, no new person); its diagnosis is #audit's“, reject 'identity_ambiguous'); src/v4/rejection_visibility.js:36 (identity_ambiguous: 'detail'). Spielerseitige CLARIFY-Zeilen gibt es nur in src/v4/commands.js (z. B. :880, :1468, :2127, :2732), nicht für Namensvettern. Der Vorschlag widerspricht dem eigenen architektur_hinweis („die UI trifft keine Identitätsentscheidung“) und ENT-432/ENT-333.

<sub>Belege: NPC-02 besitzstand (.277 K1.2, .279 K1, .282 K5 distinct_from); src/ui/model/people.js:19–51 (sceneHandle, playerLabel); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/werkzeuge/views.mjs peopleBook; Phase-1 UX-11 (Arch. „nur Spielerwissen und Namensregeln; nur exakte Treffer“); GPT-Review §5 (UI-25 als echte Zielauswahl)</sub>

## NPC-03 – Absprachen und Persönlichkeitsanker (E2-B/E3)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; D1–D13 (09.11.), .172–.183) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-50

Absprachen (promise/debt mit Parteien) sind Spielerwissen und stehen heute schon auf den Personenkarten (agreementsWith in peopleModel). Personenbuch und Journal übernehmen sie unverändert. Persönlichkeitsanker (voice/manner/interest) sind Erzählerdaten und bleiben unsichtbar (Masterplan §6.9: nichts aus Ankern). Am Eintrag ändert der Umbau nichts.

<sub>Belege: NPC-03 besitzstand; src/ui/model/people.js:19–51 (agreementsWith); Masterplan §6.9</sub>

## NPC-04 – Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis, E4)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C2-B/C4-B/C7-A/C10-B: Salienz und qualitative Beziehungen statt Punktesystem; kein Implementierungsauftrag) · Rest: Salienzstufe nach mehreren sozialen Spannen („≥ 2 Spannen“) nicht gebaut; Pin bleibt zurückgestellt (NPC-05).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-50

Salienz steuert die Kontextauswahl, nicht die Anzeige. Für die UI heißt das: Salienz nie anzeigen (Phase-1 A.3 „Nie zeigen: salience“) und das Personenbuch auch nicht danach sortieren, weil die Reihenfolge sonst internes Gewicht verrät. Sortiert wird nach spielersichtbaren Merkmalen: Party, offene Absprachen, zuletzt gemeinsam erlebt, Name. Einen Beziehungsbalken gibt es nicht (D.3).

<sub>Belege: NPC-04 leitplanke und codebelege (src/knowledge.js salience); ENT-09, ENT-93; Phase-1 A.3 und D.3</sub>

## NPC-05 – Spieler markiert wichtige NPCs (`#npc pin`)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Forschung C, 30.11.2026); C7-A: automatische Salienz zuerst; Pin nur bei belegtem Bedarf; kein Implementierungsauftrag) · Rest: Später optionaler #npc pin ausschließlich für Kontextpriorität, sichtbar/aufhebbar; keine zusätzlichen Erinnerungen, Beziehung oder Begegnungsquote.  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-50

Der Spielerwunsch aus User01, wichtige NPCs zu merken, entstand, weil es kein Verzeichnis gab (#npc nur als Einzelpanel). Mit einem Personenbuch lässt sich der sichtbare Teil des Wunsches durch ein rein lokales Lesezeichen erfüllen: Anheften im Buch, nur für Sortierung und Schnellzugriff, ohne Kontextpriorität, Prompt- oder Weltwirkung. Das ist kein #npc pin im Sinn des Registers. Die Engine-Priorität bleibt nach C7-A zurückgestellt und braucht weiter einen Bedarfsbeleg. Phase 1 kennt kein Anheften; UX-50 ist die Grundlage.

**Neues Bedienkonzept:** Ein Lesezeichen an der Personenkarte, eine Leiste „Angeheftet“ oben im Personenbuch und ein Eintrag im Kontextmenü (UX-23). Gespeichert wird lokal je Kampagne, nie im Spielstand oder Prompt, und die Funktion heißt ausdrücklich „nur Merkhilfe“.

**Alte Einschränkung:** #npc ist nur ein Einzelinfopanel; in Layout A gibt es keine Personenübersicht.

**Architektur:** Lokale UI-Einstellung analog zu den Hintergrundzuordnungen (Masterplan §6.7). Keine Wirkung auf die Salienz (ENT-93).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (kategorie): "gewinnt_bedeutung" (neue Studie: lokales Lesezeichen als Merkhilfe). Der Registereintrag (#npc pin für Kontextpriorität) und ENT-93 bleiben unverändert und zurückgestellt. Ergänzung: Lesezeichen außerhalb des Spielstands müssen gegen die aktive Revision gefiltert werden. Eine Person, die Alaric nach Swipe oder Revision nicht mehr kennt, darf in „Angeheftet“ nicht erscheinen. — *Grund:* Die Begründung sagt selbst „Das ist kein #npc pin im Sinn des Registers. Die Engine-Priorität bleibt nach C7-A zurückgestellt“. „Ersetzen“ widerspricht dem und würde ENT-93 („#npc pin erst nach natürlichem Bedarfsbeleg erneut entscheiden“) ohne Nutzerentscheidung überholen. GPT-Review FP-01 (Revision).

<sub>Belege: NPC-05 rest, spielerwunsch (User01) und codebelege („src/commands.js (#npc nur Infopanel)“); ENT-93; Masterplan §6.7 (lokale Zuordnungen nur in den Erweiterungseinstellungen)</sub>

## NPC-06 – NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C5-B/C6-B: konkrete Absichten und sparsame Initiative statt Abwesenheitssimulation; kein Implementierungsauftrag) · Rest: Über NPC-16 umsetzen: ausgesprochene Absichten, Treffpunkte und ein optionaler geteilter Hinweisplatz; glaubwürdige Entwicklungen bei Wiederkehr nach WELT-22, nur tatsächliche neue Weltvorgänge …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Eigeninitiative läuft über NPC-16 und den Hinweisplatz, also über Erzählerkontext. Sichtbar wird nur, was als Weltvorgang gebucht und erzählt ist (Chronik, Personenbuch). Initiativhinweise erscheinen nie vorab; einen UI-Auftrag gibt es nicht.

<sub>Belege: NPC-06 rest und leitplanke; ENT-08</sub>

## NPC-07 – Plausible kleine Tagesroutinen

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Forschung C, 30.11.2026); C5-B: keine automatisch abgeleiteten Tagesroutinen; konkrete ausgesprochene Pläne separat NPC-16; kein Implementierungsauftrag) · Rest: wenige typische Orte/Zeiten für Stammpersonal  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* bewusst nicht verfolgen

Tagesroutinen sind zurückgestellt; als Engine-Zustand lehnt sie ein Reviewereinwand ab (ENT-56). Ein in Spielen übliches „Wo ist wer wann“ im Personenbuch hätte keine Datenbasis und würde Anwesenheit versprechen. Das wird bewusst nicht verfolgt; gesagte Pläne laufen über NPC-16.

<sub>Belege: NPC-07 entscheidung, einwaende und leitplanke; ENT-56</sub>

## NPC-08 – NPC-Gedächtnis einsehbar und gezielt korrigierbar

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C8-B: begrenzte gezielte Korrektur später; kein Implementierungsauftrag) · Rest: Protokollierte Korrektur nachweislich falscher, dem Spieler sichtbarer gemeinsamer Erinnerung oder Absprache, Herkunft/Revision/Historie erhalten. Vor Umsetzung zwischen falscher Buchung, strittiger Deutung und tatsächlicher Verpflichtung …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-50, UX-53

Für Anwesende ist die Einsehbarkeit mit Personenkarten (F9) schon teilweise erfüllt. Ein Personenbuch (UX-50/53) erfüllt sie für alle Bekannten praktisch automatisch, weil gemeinsame Momente, Geschichte und Absprachen bereits spielerseitig projiziert werden (momentsWith, sharedHistory, agreementsWith). Für den Rest, die protokollierte Korrektur, bietet die neue UI den natürlichen Ort: einen Einspruch an genau dem sichtbaren Moment oder der Absprache, mit Begründung, als protokolliertes Ereignis über die Engine. Das ersetzt den heutigen Umweg über Swipe/Edit. Phase 1 hat keine Korrekturbedienung; GPT §6 („Sitzungsrückkehr und Revision“) berührt sie. Die Unterscheidung zwischen falscher Buchung, strittiger Deutung und echter Verpflichtung bleibt Fachplanung.

**Neues Bedienkonzept:** Am Eintrag im Personenbuch öffnet „Stimmt so nicht …“ einen kleinen Dialog (Art des Fehlers, eigene Worte). Daraus entsteht ein Korrekturantrag, den die Engine prüft und protokolliert; der ursprüngliche Eintrag bleibt als Historie sichtbar.

**Alte Einschränkung:** Bis dahin gibt es nur Swipe/Edit von SillyTavern (NPC-08 bedingung).

**Architektur:** Kein freies Editieren von JSON, keine Löschung echter Schuld oder negativer Erfahrung, keine Einsicht in NPC-Geheimnisse oder Haltung (Leitplanke). Die UI stellt nur einen Antrag, das Ereignis bucht die Engine.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (kategorie / nebenkategorien): kategorie "gewinnt_bedeutung", ohne "automatisch_erfuellt". Die Einsehbarkeit ist schon Besitzstand: #npc-Infopanel, auch für Abwesende, und Personenkarten. Offen ist nur die protokollierte Korrektur, und die braucht einen neuen Engine-Ereignistyp samt gesonderter Fachplanung. Die UI liefert dafür nur den Ort des Einspruchs. — *Grund:* NPC-08 besitzstand („#npc-Infopanel, Personenkarten mit Spielerwissen (UI-I3 nur lesend)“), rest (protokollierte Korrektur, Unterscheidung falsche Buchung/strittige Deutung/Verpflichtung) und bedingung („Spätere gesonderte Fachplanung …; bis dahin Swipe/Edit“); ENT-94; Masterplan §4 (UI erzeugt keine Ereignisse).

<sub>Belege: NPC-08 besitzstand, rest, bedingung („bis dahin Swipe/Edit“) und leitplanke; ENT-94; src/ui/model/people.js:19–51; Masterplan §4 (UI erzeugt keine Ereignisse)</sub>

## NPC-10 – Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Forschung C, 30.11.2026); C4-B/C10-B: deterministische Geschichte zuerst; modellgestütztes Bogen-Gedächtnis nicht jetzt; kein Implementierungsauftrag) · Rest: Event mit Quell-IDs, verfällt mit Quelle  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-123

Das Bogen-Gedächtnis ist modellgestützter Erzählerkontext und zurückgestellt. Den spielerseitigen Bedarf („Was war mit dieser Person?“) deckt das Personenbuch deterministisch aus sharedHistory und momentsWith, ebenso ein Rückblick „Was bisher geschah“ (UX-123) ohne LLM. UI-Zusammenfassungen per Modell schließt Phase-1 D.3 aus.

<sub>Belege: NPC-10 entscheidung und rest; Phase-1 D.3 (keine UI-Inhalte aus zusätzlichen Modellaufrufen)</sub>

## NPC-11 – Kontinuitäts-Restbefunde (P3, nur bei natürlichem Befund)

*Register:* teilweise · Entscheidung: zurückgestellt (Reviewer (GPT/Claude); kein Vorabpatch) · Rest: belegfreier enter-Pfad (D12), Teillieferung relevant (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), U19-P1–P3, getrennter Verbündeter nach Sichtverlust; NPC-Ressourcen im Gespräch, Identitätsbeschreibung, Awareness, met_evidence  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-52

Die Kontinuitätsreste liegen in der Engine. Mit Porträtreihe oder Bühne werden einige sichtbarer, etwa ein getrennter Verbündeter nach Sichtverlust oder viele Karten „Name unbekannt“ für unbenannte NPCs. Die UI zeigt nur scene.present und Spielerwissen; einen eigenen Auftrag gibt es nicht.

<sub>Belege: NPC-11 rest und beobachtung</sub>

## NPC-12 – Reichweite von Flirt und Romantik; bewusstes Verblassen unwichtiger Momente

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C9-B/C10-B: qualitative Zuneigung, Verblassen als Auswahl; kein Implementierungsauftrag) · Rest: Qualitative Facetten nach NPC-15; Routinen deterministisch verdichten, persönliche und außergewöhnliche Momente einzeln erhalten (NPC-13/14).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* bewusst nicht verfolgen

Romantik und Zuneigung bleiben qualitativ und ohne Währung (ENT-09). Eine Zuneigungs- oder Romanzenanzeige schließt Phase-1 D.3 ausdrücklich aus. Für das Personenbuch übernimmt die UI dieselbe Auswahlidee: persönliche und außergewöhnliche Momente einzeln, Routine verdichtet. Das ist eine Anzeige vorhandener Erinnerungen, keine Gefühlsbehauptung.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Nur mit engine-geführter Einordnung (importance/kind der Erinnerungen, sharedHistory). Eine UI-eigene Einteilung in Routine und persönlich wäre eine zweite Deutung vor der Engine, denn das Verdichten von Routinen ist laut NPC-12-Rest nicht gebaut. — *Grund:* NPC-12 status „nicht umgesetzt“, rest („Routinen deterministisch verdichten …“), leitplanke; Masterplan §4 (Zuständigkeiten).

<sub>Belege: NPC-12 rest und leitplanke; ENT-09; Phase-1 D.3</sub>

## NPC-13 – Kartenhygiene: persönliche Momente, Begleiterzeilen, Rollen- und Treffpunktschutz

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C1-B/C3-A/C7-A/C10-B; C5-Treffpunktschutz; kein Implementierungsauftrag) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-50

Die Kartenhygiene betrifft die Erzählerkarten (context.js npcCard, Begleiterblock). Mittelbar profitiert das Personenbuch: Der Rollenschutz liefert stabile Rollen (truth occupation), der Treffpunktschutz korrekte Verabredungen. Einen eigenen UI-Bedarf gibt es nicht.

<sub>Belege: NPC-13 besitzstand und codebelege (src/context.js npcCard/compactNpcCard, src/v4/world.js roleReading)</sub>

## NPC-14 – Gemeinsame Geschichte als deterministische Kartenzeile

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C4-B: gemeinsame Geschichte aus tatsächlich belegtem Erleben; kein Implementierungsauftrag; .279 GPT-278-03 umgesetzt) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-53, UX-50, UX-123, UX-120

Die perspektivgebundene gemeinsame Geschichte (sharedHistory/historyText) ist schon jetzt der wertvollste Inhalt eines Personenbuchs. Sie speist sich aus Kennenlernen, Partyspannen, dem Kampfdatensatz mit Teilnahmespannen und Verträgen mit eigenem Anteil. Heute bleibt sie auf #npc und die Personenkarten Anwesender beschränkt. Im großen Personenbuch wird sie für alle Bekannten zum Kernerlebnis („Gemeinsam erlebt“, UX-53), auch für Abwesende und Verstorbene. Rückblick (UX-123) und Lagerfeuer-Rast (UX-120) bekommen daraus Material ohne Modellaufruf. Phase-1 UX-53 und UX-50 passen genau.

**Neues Bedienkonzept:** Eine Personenbuch-Seite mit Zeitleiste der gemeinsamen Geschichte (Kämpfe, Reisen, Aufträge). Die wichtigsten Momente sind hervorgehoben, ein Sprung führt in die Chronik zum betreffenden Zug.

**Im Prototyp:** peopleBook nutzt sharedHistory(viewer 'pc') und historyText(form 'player'), also die richtige Perspektive.

**Alte Einschränkung:** Die Geschichte steht nur auf den Karten Anwesender (peopleModel) und einzeln über #npc.

**Architektur:** historyText mit form 'player' verwenden, nicht fightRecord roh; Gegner dürfen nicht zu Mitstreitern werden (Leitplanke). Chronik-Sprünge zeigen frühere Züge mit damaligem Wissen (FP-01).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (architektur_hinweis): Für die Zusammenfassungszeile historyText(form 'player') verwenden. Die vorgeschlagene Zeitleiste mit Chroniksprung braucht dagegen Einträge mit Zugbezug: momentsWith (Alarics Erinnerungen über memoryText(…,'pc'), mit minute und turn, inklusive bezeugter Abgaben) und die strukturierten Felder von sharedHistory(viewer 'pc'). turningPoints und lastPersonal sind rohe Erinnerungen und nur über memoryText(…,'pc') zu zeigen, wegen Namenswissen und „{pc}“. fightRecord nie roh. — *Grund:* historyText ist eine einzelne Zeile mit höchstens 400 Zeichen ohne Zug- oder Zeitbezug je Ereignis (src/knowledge.js:896–926). Daraus lässt sich keine Zeitleiste mit Sprung „zum betreffenden Zug“ bauen. momentsWith (src/knowledge.js:807–818) liefert turn und Alarics Sicht, und der Prototyp peopleBook nutzt es schon (views.mjs:96). Sonst widersprechen sich Bedienkonzept und Hinweis.

<sub>Belege: NPC-14 besitzstand, leitplanke und codebelege (src/knowledge.js sharedHistory/historyText, src/ui/model/people.js history); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/werkzeuge/views.mjs peopleBook</sub>

## NPC-15 – Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C2-B/C9-B/C10-B: qualitative Haltung ohne Kampfwirkung; kein Implementierungsauftrag) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* bewusst nicht verfolgen

Die Leitplanke sagt wörtlich: „Qualitative Notiz nie im Spieler-HUD“. Das gilt für jede neue Oberfläche unverändert. Personenbuch, Porträts (keine Mimik nach Haltung), Farben der Stichwort-Links und die Bühne dürfen regard und attitude_social nicht spiegeln. Sichtbar bleibt wie heute nur „feindlich“ (sideOf === 'hostile') und die Partyzugehörigkeit (party.members, mode). Ein „verbündet“ aus sideOf für anwesende Nicht-Mitglieder beruht auf der Kampfhaltungszahl rel.<id>.attitude.pc ≥ STANCE. Es ist heute kein Personenfeld und darf in keiner neuen Oberfläche als Anzeige erscheinen. Eine Haltungs- oder Sympathieanzeige wird bewusst nicht verfolgt.

**Architektur:** Auch indirekte Lecks vermeiden: keine Porträt-Expression oder Farbcodierung aus regard.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Sichtbar bleibt wie heute nur „feindlich“ (sideOf === 'hostile') und die Partyzugehörigkeit (party.members, mode). Ein „verbündet“ aus sideOf für anwesende Nicht-Mitglieder beruht auf der Kampfhaltungszahl rel.<id>.attitude.pc ≥ STANCE. Es ist heute kein Personenfeld und darf in keiner neuen Oberfläche als Anzeige erscheinen. — *Grund:* src/ui/model/people.js:27 und panes.js:96/125 werten nur 'hostile' aus. src/v4/scene_handles.js:291–295 gibt 'ally' außerhalb der Party über (state.relations['rel.<id>.attitude.pc'].value ?? 0) >= STANCE zurück, mit STANCE = 20 (src/policy.js:17). Eine Ally-Anzeige würde diese verborgene Zahl spiegeln. Die Leitplanke verbietet das: „Keine Beziehungszahlen/Balken“. Mittelbar taucht 'ally' nur in der Schutzzielliste der Partytaktik auf (src/v4/party_actions.js:36).

<sub>Belege: NPC-15 leitplanke und codebelege (src/v4/scene_handles.js sideOf); Phase-1 D.3; Masterplan F9</sub>

## NPC-16 – Ausgesprochene Absichten, Treffpunkte und ein optionaler Initiative-Hinweis

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung C, 30.11.2026); C5-B/C6-B: ausgesprochene Pläne und ein geteilter optionaler Hinweisplatz; kein Implementierungsauftrag) · Rest: Anlass warned (Warnung) nicht gebaut; „außer Hörweite“ ohne typisierte Quelle (Gegenreview 2 Nr. 16, Entscheidungsbedarf); Planfenster nach Ankunfts- statt Aufbruchszeit (Gegenreview 2 Nr. 17, als Grenze …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig

Ausgesprochene Absichten (thread kind plan mit who, recall_at, window, said) sind anders als der Initiativhinweis Wissen, das Alaric gehört hat. Eine große UI kann sie als Verabredungen im Journal und als Marke am bekannten Ort im Atlas zeigen, etwa „sagte: abends im Gasthaus“ mit Zitat. Das kommt dem Spielerwunsch sichtbar entgegen: In User02/16/18 sollte ein NPC eine Angelegenheit selbst aufgreifen, in User18 ging eine Treffabsicht verloren. Grenzen: nie als Anwesenheit („wird dort sein“), keine Garantie, nur Pläne, deren Quelle Alaric wahrgenommen hat. Genau dafür fehlt laut Rest noch die typisierte Quelle „außer Hörweite“; bis sie existiert, ist die Filterung unsicher (FP-01). Der Initiativhinweis selbst bleibt unsichtbar. Phase 1 deckt NPC-Pläne nirgends ab, sondern schließt sie ausdrücklich aus. A.3 sagt: „`thread.plan` bleibt dem Erzähler vorbehalten“ und „Nie zeigen (Kanon/F9): … eigene Anliegen und Pläne von NPCs …, Erzählerpläne in Fäden“. In d3 steht: „Fäden mit Fristuhr (Pläne bleiben verborgen)“. Die „Absichten“ in A.3 und d3 sind Alarics eigene Ziele (state.intents, „Absichten mit Zitat des Spielers“). Der Vorschlag widerspricht also Phase 1. Dieser Widerspruch ist als Entscheidungsbedarf zu benennen, zumal der Code plan-Threads schon in HUD und #journal zeigt.

**Neues Bedienkonzept:** Ein Journalabschnitt „Verabredungen“ mit Person, Ort, Zeitfenster (Tag und Tagesabschnitt), Zitat und dem Stempel „gesagt, nicht zugesagt“. Dazu eine Atlasnadel am Ort; „Hingehen“ erzeugt den normalen Reiseentwurf.

**Alte Einschränkung:** Verabredungen (Thread-Art plan) stehen heute gerade nicht auf der Personenkarte. Dort erscheinen nur promise/debt über agreementsWith (src/context.js:200–201, src/ui/model/people.js:29/40). Sie stehen als bloße Textzeile „<Text> (plan)“ in der HUD-Weltzeile Here/Leads (src/hud.js:218–224) und in #journal unter OPEN THREADS bzw. NO LONGER CURRENT (src/commands.js:456–480). Eine eigene Fläche mit Person, Zeitfenster (planWhen), Zitat und Ort gibt es nicht.

**Architektur:** Nur Pläne mit belegtem Hören. plansAt taugt nicht als Quelle eines Verabredungsjournals. Spielerseitig ist von der Fadenansicht wie in #journal und HUD auszugehen (currentThreads/threadCurrent mit planPast, Anzeige des Fensters über planWhen). Dazu kommt ein spielerbezogener Hörfilter, der laut Rest noch fehlt. Der Hinweisplatz wird nicht gelesen. Die Grenze des Planfensters (Ankunfts- statt Aufbruchszeit) ist zu beachten.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (alte_einschraenkung): Verabredungen (Thread-Art plan) stehen heute gerade nicht auf der Personenkarte. Dort erscheinen nur promise/debt über agreementsWith (src/context.js:200–201, src/ui/model/people.js:29/40). Sie stehen als bloße Textzeile „<Text> (plan)“ in der HUD-Weltzeile Here/Leads (src/hud.js:218–224) und in #journal unter OPEN THREADS bzw. NO LONGER CURRENT (src/commands.js:456–480). Eine eigene Fläche mit Person, Zeitfenster (planWhen), Zitat und Ort gibt es nicht. — *Grund:* Der Code .289 widerlegt die Aussage in beide Richtungen. agreementsWith filtert auf ['promise','debt']. currentThreads/threadCurrent nehmen offene plan-Threads auf, solange ihr Fenster nicht vorbei ist, und HUD sowie #journal geben sie aus. Daraus folgt auch: Das Hörproblem („außer Hörweite“, NPC-16 rest) besteht in HUD und #journal schon heute. Eine neue UI würde es nicht erst erzeugen.
- [im Text korrigiert] *faktisch_falsch* (begruendung): Phase 1 deckt NPC-Pläne nirgends ab, sondern schließt sie ausdrücklich aus. A.3 sagt: „`thread.plan` bleibt dem Erzähler vorbehalten“ und „Nie zeigen (Kanon/F9): … eigene Anliegen und Pläne von NPCs …, Erzählerpläne in Fäden“. In d3 steht: „Fäden mit Fristuhr (Pläne bleiben verborgen)“. Die „Absichten“ in A.3 und d3 sind Alarics eigene Ziele (state.intents, „Absichten mit Zitat des Spielers“). Der Vorschlag widerspricht also Phase 1. Dieser Widerspruch ist als Entscheidungsbedarf zu benennen, zumal der Code plan-Threads schon in HUD und #journal zeigt. — *Grund:* recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md, Tabelle A.3, Zeile „Absichten {goal,status,since,quote,why}“ mit dem Zusatz „thread.plan bleibt dem Erzähler vorbehalten“; „Nie zeigen“-Absatz unter A.3; F.6 d3, Marken 2 und 3. Die Analyse verwechselt Alarics Ziele mit den ausgesprochenen Absichten von NPCs.
- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): plansAt taugt nicht als Quelle eines Verabredungsjournals. Spielerseitig ist von der Fadenansicht wie in #journal und HUD auszugehen (currentThreads/threadCurrent mit planPast, Anzeige des Fensters über planWhen). Dazu kommt ein spielerbezogener Hörfilter, der laut Rest noch fehlt. Der Hinweisplatz wird nicht gelesen. — *Grund:* plansAt(state, place, minute) (src/knowledge.js:1020–1029) liefert nur offene Pläne dieses Ortes, deren Fenster die angegebene Minute enthält (window.from <= minute < to). Ein „abends“-Plan erscheint morgens also nicht, und künftige Verabredungen fehlen. Dazu ist plansAt die Erzählerprojektion („a preference for who may be met there“) ohne Wahrnehmungsfilter. Alle Aufrufer sind erzählerseitig: hint_slot.js:277/334, catalog.js:73, context.js:1674.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): [] (kein Phase-1-Vorschlag; Phase 1 A.3 und d3 schließen thread.plan ausdrücklich aus) — *Grund:* UX-50 (Personenbuch) nennt „zuletzt gesehen, gemeinsame Momente, Wendepunkte, Name unbekannt“ und keine Absichten oder Treffpunkte. Phase 1 will Pläne ausdrücklich verborgen halten (A.3, d3 Marke 3).

<sub>Belege: NPC-16 besitzstand (thread kind plan, plansAt), rest, leitplanke, spielerwunsch (User02/16/18) und beobachtung (User18); content/deltas.json (thread plan: window, mode, said, recall_at; „never presence“); Phase-1 A.3 (Absichten, Fäden)</sub>

## NPC-17 – Kuratierter lokaler NPC-Namenspool mit kleiner Narratorauswahl unbenutzter Namen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Avereth – Fachplan großer User29-Verbesserungspatch“, 12.12.2026) – E7 = C, ENT-454; Beschlossen als Planungsrichtung des User29-Patches (P18), keine Implementierungsfreigabe. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme …  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Der Namenspool dient dem Erzähler (Experiment .288) und erscheint nirgends in der Oberfläche. Mittelbar hilft er: Weniger gleichnamige Personen erleichtern Personenbuch und Porträtzuordnung.

<sub>Belege: NPC-17 besitzstand und rest</sub>

## PLAN-01 – Mehrere Absichten in einer Nachricht zuverlässig umsetzen

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback); laut User12-Review „wichtigstes Signal“) · Rest: –  
*Kategorie:* **wird einfacher** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-24

Mehrere Absichten in einer Nachricht sind ein Planner-Problem. Die neue UI kann den Bedarf aber senken. Verwaltung (Ausrüsten, Essen, Aufheben) läuft vorab als Systemaktion ohne Zug (F2), Reise und Handel als typisierte Auswahl; nur der erzählerische Rest bleibt Freitext. Heute trägt eine Nachricht genau eine typisierte Auswahl (avereth_action_input.selection, src/action_composer.js:645) plus Text. Eine sichtbare Aktionsfolge im Entwurf, deren Schritte die Engine einzeln in Reihenfolge prüft, wäre eine neue Studie und berührt UI-30 (zurückgestellt). Die Zuverlässigkeit des Planners selbst liegt außerhalb der UI.

**Neues Bedienkonzept:** Aktionsfolge als Entwurfsleiste: Systemaktionen laufen sofort, ein erzählter Schritt mit optionalen Folgeschritten erscheint als nummerierte Liste. Ohne Bestätigung des Spielers wird nichts automatisch kombiniert.

**Alte Einschränkung:** Eine typisierte Auswahl je Nachricht; das ist eine Entscheidung der Aktionspipeline, kein SillyTavern-Zwang.

**Architektur:** Keine zweite Deutung: Reihenfolge und Ziel bleiben Eingabe, die Engine validiert jede Auswahl.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Heute trägt eine Nachricht eine typisierte Auswahl plus Text. Der Senden-Pfad liegt bei src/action_composer.js:760, Zeile 645 ist nur der Revisionsweg. Zwei Mehrfachwege gibt es aber schon. (1) Mit mode 'hud_free' („Auch Handlungen im Text berücksichtigen“, action_composer.js:50) plant der Planner die Auswahl zusammen mit weiteren Handlungen aus dem Text („HUD + FREE ACTIONS … combined plan“, src/host.js:349). (2) Die Auswahlart 'phase' enthält mehrere Schritte, die die Engine einzeln in Reihenfolge prüft (validateActionSelection(step, …, {ordered:true}) und orderedPhase, src/action_input.js:156–163), bisher nur für Kampfakte. Eine Aktionsfolge im Entwurf wäre deren Erweiterung auf Nicht-Kampf, mit UI-30 als Grenze. — *Grund:* Die Analyse zitiert {ordered} zwar, beschreibt den Ist-Zustand aber so, als gäbe es keinen Mehrfachweg. Für PLAN-01 sind hud_free und die phase-Auswahl die nächstliegenden vorhandenen Bausteine. Der Satz „Diese Handlung ist kein Kampfakt“ (action_input.js:160) markiert die heutige Grenze.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-24"] (nur mittelbar über die F2-Verwaltung); die Aktionsfolge stammt aus GPT-Review §6 „kombinierte Entwürfe“, nicht aus Phase 1 — *Grund:* Laut Phase 1, Abschnitt C.3 liefern UX-22 (Buchoptionen I–IV) und UX-25 (Befehlspalette: „Entwurf, Zug oder Systembefehl“) je genau eine Handlung. Keine der drei Ideen behandelt mehrere Absichten in einer Nachricht. UX-24 senkt den Bedarf nur über Verbrauchsgüter und Verwaltung.

<sub>Belege: PLAN-01 entscheidung („wichtigstes Signal“) und spielerwunsch (User12, User18); src/action_composer.js:645; src/action_input.js:354 validateActionSelection(…, {ordered}); UI-30; 02_DESIGN_KANON.md §9 (F2); GPT-Review §6 („kombinierte Entwürfe“)</sub>

## PLAN-02 – Smalltalk nicht als Mechanik deuten

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-21

Smalltalk wird als Mechanik gedeutet, wenn der Planner Freitext auslegt. Die UI kann das erleichtern: Typisierte Aktionen laufen standardmäßig als hud_roleplay ohne Planner (F5), und ein klarer Gesprächsmodus („Sagen“) könnte Text als reines Rollenspiel kennzeichnen. Phase-1 UX-21 (Präfix-Chips) passt nur teilweise, weil dort die Deutung ausdrücklich beim Planner bleibt. Ohne einen Planner-Vertrag für „nur Rede“ löst ein Chip das Problem nicht; nötig ist eine neue Studie samt Planner-Folgen.

**Architektur:** Ein Gesprächsmodus ändert die Planner-Eingabe. Das ist eine Mechanikschnittstelle, keine reine Anzeige, und muss gesondert entschieden werden.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (kategorie): ausserhalb_ui (Nebenkategorie einfacher_mit_neuer_ui nur für Rede neben einer typisierten Aktion) — *Grund:* Die Begründung sagt selbst: „Ohne einen Planner-Vertrag für „nur Rede“ löst ein Chip das Problem nicht“. Der Architekturhinweis nennt den Gesprächsmodus eine Mechanikschnittstelle. hud_roleplay („Text ist nur Rollenspiel“) gibt es nur zusammen mit einer typisierten Auswahl: action_composer.js:50, runtime.js:1043 akzeptiert nur hud_roleplay/hud_free. Reiner Smalltalk geht weiter durch den Planner, und um diesen Fall geht es in U02/U12 („rest“, Verkauf). Die UI allein macht den Kern nicht einfacher.

<sub>Belege: PLAN-02 spielerwunsch (User02, User12); Masterplan F5 (hud_roleplay ohne Planner); Phase-1 UX-21 (Arch. „R: keine neue Mechanik“)</sub>

## PLAN-03 – G1: Planner-Regeln für fehlenden GO und Halt an der Schwelle

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; 29.11.; Kostenfreigabe nötig) · Rest: fehlender GO, Halt vor Tür; Wiederöffnungskriterium für Variante C  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-40, UX-42

Es geht um Planner-Regeln für einen fehlenden GO und den Halt vor der Tür. Mit Atlas und typisierter Reise (schon heute 36 von 40 Reisen per Knopf, Phase-1 A.1) sowie getrenntem „Eintreten“ (travelChoice mit gate/enter) tritt der Fall bei UI-Reisen kaum noch auf. Für Freitext bleibt er bestehen. Der Bedarf sinkt; der Eintrag bleibt ein Planner-Thema mit Kostenfreigabe.

<sub>Belege: PLAN-03 rest und bedingung (Kostenfreigabe ~160 Planner-Aufrufe); src/v4/travel_options.js:273 (travelChoice gate/enter); Phase-1 A.1 (36 von 40 Reisen per Knopf)</sub>

## PLAN-04 – Agency-Regel in der tatsächlich verwendeten Character Description

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; Richtung bestätigt (Analyse .200 §9)) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Die Agency-Regel steht im Narratorvertrag, den SillyTavern als Character Description führt. Für die Oberfläche ist das unerheblich. In einem eigenen Client wäre der Vertrag als eigenes Promptmodul zu führen.

**Alte Einschränkung:** Der Erzählervertrag lebt in der SillyTavern-Character-Description.

<sub>Belege: PLAN-04 besitzstand („Narratorvertrag v4 als Description (.265 ff.)“)</sub>

## PLAN-05 – Agency-Guard und Validierungsreste (P5/P6, Angriffsautorität als Quellentabelle, owner-Feld, Ablehnungsvertrag, Eröffnungslage, Suche am Ziel)

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Fable/Opus/Claude); Etappe F der Validierung nicht ausgeführt) · Rest: Guard einfrieren, messen, Regeln entfernen oder halten; Angriffsautorität als positive Quelle  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Es geht um Validierungs- und Guard-Reste. Die UI berührt das nur bei der Darstellung von Ablehnungen („NOT DONE …“) als Karte (UI-29); ein Ablehnungsvertrag würde deren Inhalt festlegen. Einen UI-Auftrag gibt es nicht.

<sub>Belege: PLAN-05 rest und beobachtung; Datei src/v4/rejection_visibility.js; UI-29</sub>

## PLAN-06 – Narratorfreiheit und tolerantere Weltfolgen statt Sonderfall-Validatoren

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; Kanon §1 ab .265; Claim + State .252) · Rest: weitere Routineautonomie (Mitgehen in Nebenräume, Fakten ohne Wortlautbeweis); erweiterte Routineautonomie, „Anders erzählen“ als eigene Bedienung  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-93

Der Hauptteil (Routineautonomie, Fakten ohne Wortlautbeweis) ist Erzähler- und Engine-Architektur. Der ausdrücklich genannte Rest „„Anders erzählen“ als eigene Bedienung“ ist dagegen reine Bedienung. Heute hängt er an der SillyTavern-Swipe-Semantik, die „anders erzählen“ und „Zug ersetzen“ vermengt (UI-21, zur Entscheidung). In einem Vollbildrahmen oder eigenen Client gehören beide als getrennte, klar beschriftete Steuerungen in die Zugleiste. „Anders erzählen“ behält die gebuchte Mechanik und erzeugt neue Prosa; „Zug zurücknehmen“ ist eine Revision. Wegen FP-03 entsteht ein Teil der Buchungen erst nach der Erzählung (Extraktor). „Anders erzählen“ muss diese Buchungen aus dem Weltabgleich neu bilden, ohne die Mechanik vor der Erzählung neu zu würfeln. Die neue Erzählung ist ein Modellaufruf, aber nur auf ausdrücklichen Spielerwunsch, wie heute ein Swipe. Phase-1 UX-93 deckt nur das Abbrechen ab; GPT §5 betont, dass UI-21 mehr als ein Abbruchknopf ist.

**Neues Bedienkonzept:** Eine Zugleiste mit „Anders erzählen ↻“ (die Mechanik bleibt, der Mechanik-Puls kennzeichnet es) und „Zurück vor diesen Zug ⟲“ (sichtbarer Rücksprung mit Hinweis auf die Folgen).

**Alte Einschränkung:** Der SillyTavern-Swipe ist die einzige Bedienung für eine neue Erzählung.

**Architektur:** Maßgeblich bleiben die Revisionen (src/v4/revisions.js, Host). Die UI ruft nur vorhandene Host-Wege auf.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Genau das leistet der heutige Swipe schon. Die Spielernachricht wird einmal aufgelöst, und Swipe bzw. Regenerate verwenden Deutung, Brett und Würfel wieder (src/v4/runtime.js:977–980, 1141–1165). Jede Swipe-Antwort trägt ihre eigenen Extraktorbuchungen (src/host.js:7–9). „Anders erzählen“ ist damit eine beschriftete Swipe-Bedienung ohne neue Hostlogik und kostet wie heute Narrator plus Extraktor. Neu ist nur die sichtbare Trennung vom Rücksprung (Revision). — *Grund:* Die Begründung stellt als Anforderung dar, was im Code .289 schon gilt. Das stützt den Architekturhinweis („Die UI ruft nur vorhandene Host-Wege auf“). Die Aussage „Die neue Erzählung ist ein Modellaufruf“ unterschlägt den erneuten Extraktoraufruf.

<sub>Belege: PLAN-06 rest und siehe (UI-09, UI-21); UI-21 entscheidung („zur Entscheidung“); GPT-Review §5 und FP-03; Phase-1 UX-93</sub>

## PLAN-07 – Eine Ankunftsantwort je Schritt (A4)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; D4 (14.11.): nicht umgesetzt; „eine Modellprobe wert“) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Eine Ankunftsantwort je Schritt wäre eine Architekturfrage der Modellaufrufe; die Probe ist zurückgestellt. Eine Reise-UI erzeugt ohnehin meist einen Schritt je Nachricht (typisiertes GO), sodass der Bedarf bei UI-Reisen sinkt. Maßgeblich bleibt Kanon §4 (keine Pflicht-Continues). Einen UI-Auftrag gibt es nicht.

<sub>Belege: PLAN-07 entscheidung (D4 vom 14.11.) und klassifikation; 02_DESIGN_KANON.md §2 und §4</sub>

## Gruppenfazit des Bewertungsagenten

Bewertet wurden 54 Einträge (WELT 32, NPC 15, PLAN 7). Für eine umfassende Spieloberfläche sind rund 20 davon tragend, in vier Feldern: (1) Ortswissen und Atlas mit WELT-23, WELT-28, WELT-09, WELT-13, WELT-32 und WELT-25; (2) Reise und Rast mit WELT-02, WELT-11, WELT-03 und WELT-17; (3) Personen mit NPC-02, NPC-14, NPC-16, NPC-08 und NPC-05; (4) Gerüchte, Funde und Legenden mit WELT-05, WELT-24 und WELT-30. Die Engine liefert dafür bereits spielerseitige Daten mit Quelle: known/reports, knownNote, sharedHistory, momentsWith, agreementsWith, die Haltung „suspects“ bei Gerüchten, restPlaceLine, presentModel.features, settlementCharacter und anchorsHere(audience player). Die neue UI muss also vor allem darstellen, nicht rechnen.

Die größte inhaltliche Lücke ist geografisch. Ohne Regionen und Wegkanten (WELT-28) bleibt der Atlas topologisch, und Reisedauer ist nur als Untergrenze (arrivalFloor) zulässig. Phase-1 UX-41 passt hier nicht. Das Umland aus dem Experiment .289 kann als Zwischenstufe dienen. Ortsdrift (WELT-32, 11/20) und fehlende Viertel (WELT-13; UX-43 hat keine Daten) werden mit einem Atlas sichtbar und gewinnen an Gewicht.

Viele PULSE- und Hinweisplatz-Einträge (WELT-01, 06, 12, 19, 20, NPC-06) liegen außerhalb der UI und ergeben vor allem Verbote. Hinweisplatz, Weltbeleg und angekündigte Wiederbegegnungen dürfen nie angezeigt werden (FP-01). Bewusst nicht verfolgt werden außerdem Uhren, Tagesroutinen sowie Haltungs- und Zuneigungsanzeigen (WELT-04, NPC-07, NPC-12, NPC-15); das Personenbuch darf auch nicht nach Salienz sortieren (NPC-04).

Phase-1 F.1 ordnete keinem WELT-, NPC- oder PLAN-Eintrag Ideen zu. Die hier genannten UX-Kennungen sind abgeleitet und geprüft. Nur teilweise passen UX-41 (Dauer), UX-43 (Stadtteile), UX-21 für PLAN-02 und UX-93 für PLAN-06/UI-21. Neu und ohne Registerkennung sind unter anderem: Reisebühne mit Halt, Ankunftskarte, Personen-Lesezeichen, „Zuletzt gesehen“ aus Alarics Wahrnehmung, Verabredungen im Atlas, „Funde und Wunder“ und ein Kodex nur aus gebuchtem Wissen.

Die meisten Grenzen von heute verschwinden mit einem Vollbildrahmen oder eigenem Client: eine Spalte und ein Panel, Personen nur als Anwesende, Swipe als einzige Revision, Bilder über #bg1, der Narratorvertrag in der Character Description. Die Wahrheitsgrenzen bleiben unverändert: ENT-69, F9, D10, FP-01 bis FP-03, Kanon §9 und §10. Die PLAN-Einträge sind überwiegend Planner-Themen. Die neue UI senkt aber den Bedarf bei PLAN-01 und PLAN-03 und macht „Anders erzählen“ aus PLAN-06 zu einer eigenen Bedienung.

