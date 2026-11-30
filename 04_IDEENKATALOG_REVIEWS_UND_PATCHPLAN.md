# Avereth Engine – Ideen- und Entscheidungsübersicht

> **Erzeugt aus [`ideenregister/register.json`](ideenregister/register.json) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten:** Änderungen an Ideen, Status und Entscheidungen erfolgen nur im Register.

Unpriorisierte Übersicht, **keine Implementierungsfreigabe**. Strategische Auswahl künftiger Arbeit: [07](07_ROADMAP_NACH_10B_ENTWURF.md) · verbindliche Regeln: [02](02_DESIGN_KANON.md) · Projektstand: [03](03_AKTUELLER_PROJEKTSTAND.md) · Einzelheiten, Belege und Einwände: [Register](ideenregister/REGISTER.md) · historische Kennungen: [Zuordnung](ideenregister/ZUORDNUNG.md) · Pflege: [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister).

**Stand 2026-11-30:** 147 Einträge (19 umgesetzt, 50 teilweise, 76 nicht umgesetzt, 2 ungeklärt) · 98 Entscheidungen.

**Lesart:** *Umsetzung* beschreibt den Produktstand; *Entscheidung* sagt, wer was entschieden oder nur vorgeschlagen hat. Nutzer und Kanon sind verbindlich; Reviewer (GPT, Claude, Codex, Sol, Fable), Fachpläne und Kataloge machen Vorschläge. Historische Kennungen werden außerhalb ihres Ursprungsdokuments mit Quelle zitiert (z. B. „33er-Liste W8“ → WELT-04).

## Offene, teilweise umgesetzte und ungeklärte Ideen

### WELT – Welt, PULSE und Orte

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [WELT-02](ideenregister/REGISTER.md#welt-02) | ROAD AHEAD als Reiserahmen des PULSE-Fensters, Reisehalt | teilweise | beschlossen · Nutzer (Forschung B, 30.11.2026) | U1: harmlose offene Reisefenster ohne Zwangshalt. U2: gewöhnliches Überlandfenster hin und zurück auch bei kombinierten Dungeonreisen; nur tatsächlicher Halt stoppt.; Beschlossene Zielregel, Umsetzung gesondert zu beauftragen. |
| [WELT-03](ideenregister/REGISTER.md#welt-03) | Gefahr bei Rast und Warten außerhalb sicherer Unterkunft | teilweise | beschlossen · Nutzer (Forschung B, 30.11.2026) | U7: offene Stadtorte richtig klassifizieren; kein sicherer Innenraum am öffentlichen Stadtrand, Tor oder Markt.; Umsetzung gesondert zu beauftragen. |
| [WELT-04](ideenregister/REGISTER.md#welt-04) | Begrenzte NPC- und Fraktionsuhren | nicht umgesetzt | zurückgestellt · Nutzer (Forschung B, 30.11.2026) | wenige Uhren je Region mit kleinen engine-eigenen Folgen; Nach kleineren Weltentwicklungsmaßnahmen und natürlichem Bedarfsbeleg erneut entscheiden. |
| [WELT-05](ideenregister/REGISTER.md#welt-05) | Gerüchte und Wissensweitergabe außerhalb der Szene | teilweise | beschlossen · Nutzer (Forschung B, 30.11.2026) | Kontaktgebundene optionale Gerüchte aus belegten öffentlichen lokalen Vorgängen mit plausibler Quelle und Zeit; echte Weitergabe erst bei erzähltem Vorgang buchen.; Spätere Weltentwicklungs-Etappe, vor WELT-22. |
| [WELT-06](ideenregister/REGISTER.md#welt-06) | Story Sifting: einzelner Anschlusshinweis aus echten Events | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Bei offenem Fenster höchstens einen passenden Hinweis aus tatsächlichem Zustand; räumlich und zeitlich plausible aktuelle Angelegenheit, vorhandenes Wissen und Parteien prüfen; sonst neue Ereignisse.; Lebendigere Ereignisse; Umsetzung gesondert zu beauftragen. |
| [WELT-07](ideenregister/REGISTER.md#welt-07) | Erkundungs- und Fundvielfalt außerhalb von Kämpfen | teilweise | gewünscht · Nutzer (Spielerfeedback) | L2 Fundvariation, seltene ortsgebundene Funde, Elite-/Minibossmaterial; Forschung G |
| [WELT-08](ideenregister/REGISTER.md#welt-08) | Monster-Sapienz, Lageanlässe, Populationen, sapiente Anführer, Monsterkulturen | teilweise | vorgeschlagen · Reviewer (Monsteranalyse 28.10.) | Kreaturen im Kampf stets sapient:false; Paket C (C1–C4); Sapienz mit Beleg, Lageanlässe, sapiente Anführer, Artkarte M-E; Forschung E/G |
| [WELT-10](ideenregister/REGISTER.md#welt-10) | Fail-forward bei Hindernissen; faire, vorher erkennbare Natur- und Sturzgefahren | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [WELT-11](ideenregister/REGISTER.md#welt-11) | Vorsicht beim Rasten: Wache und geschütztes Lager | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Mechanisch wirksame frühere Wahrnehmung/Vorbereitung durch tatsächliche Wache, keine Garantie; plausibler Wetterschutz des gewählten Lagers.; Umsetzung gesondert zu beauftragen. |
| [WELT-12](ideenregister/REGISTER.md#welt-12) | PULSE: bekannte Personen bevorzugen; Gespräche vor neuen Anlässen schützen | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Optionale plausible Wiederkehr bekannter NPCs mit echter Ortsbindung und gemeinsamer Erinnerung; laufende Gespräche weich schützen, begründete Gefahr bleibt möglich.; Lebendigere Ereignisse; Umsetzung gesondert zu beauftragen. |
| [WELT-13](ideenregister/REGISTER.md#welt-13) | Städte-Grundgerüst / Stadtgenerator; Offline-Prüfung des Ortsgraphen | teilweise | gewünscht · Nutzer | Generator für Mauer/Distrikte, Ortsgraph-Prüfung; größenabhängige Viertel als späteres Paket |
| [WELT-14](ideenregister/REGISTER.md#welt-14) | Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager) | nicht umgesetzt | vorgeschlagen · Reviewer (Gegenreview .275 §9) | – |
| [WELT-15](ideenregister/REGISTER.md#welt-15) | PULSE Paket D: Auswertung und Feinjustierung | teilweise | zurückgestellt · Nutzer (Forschung B, 30.11.2026) | Weitere natürliche Auswertung; Abklingzeit/Häufung, Stadt-danger nachts, Reset nach Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“ weiterhin nicht beschlossen. U2 ersetzt F1-a als künftige Zielregel, siehe WELT-02. Diagnose zu Arten, Weltbelegen, Anknüpfung und tatsächlichen Folgen als Auswertung in Forschung B.; Weitere natürliche Daten; keine weitere Chancenänderung ohne Entscheidung. |
| [WELT-16](ideenregister/REGISTER.md#welt-16) | Fremde Abenteurergruppen und wiederkehrende Abenteurer | teilweise | vorgeschlagen · Katalog (141er) | wiederkehrende Abenteurer außerhalb von Dungeons |
| [WELT-17](ideenregister/REGISTER.md#welt-17) | Routenbewertung / Gefahrenkarte (sicherer, normaler, gefährlicher Weg) | nicht umgesetzt | vorgeschlagen · Nutzer (PULSE-Designidee User19) | braucht kanonische Geografie, Verkehr und Wachen |
| [WELT-18](ideenregister/REGISTER.md#welt-18) | Wetter und Ressourcen als PULSE-Modifikatoren | nicht umgesetzt | zurückgestellt · Reviewer (Claude 15.11.) | – |
| [WELT-19](ideenregister/REGISTER.md#welt-19) | PULSE-Fenster an passende Weltbelege binden (Vorschattung) | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Bei passendem Fenster auf vorhandene Population/Slot, echte frühere Ereignisse, harmlose Lebewesen oder konkrete Entdeckungsmöglichkeiten verweisen.; Lebendigere Ereignisse; Umsetzung gesondert zu beauftragen. |
| [WELT-20](ideenregister/REGISTER.md#welt-20) | PULSE-Vielfalt innerhalb der Arten und weiches Motivgedächtnis | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Mehr Spielarten und ortsgebundene Motive je bestehender Art; die letzten zwei tatsächlichen Vorfälle bei passenden offenen Fenstern als kurze abgeleitete Erinnerung. Diagnosefelder zur Auswertung.; Lebendigere Ereignisse; Umsetzung gesondert zu beauftragen. |
| [WELT-21](ideenregister/REGISTER.md#welt-21) | Markttage, Feste und Händlerzüge als begrenzter Siedlungskalender | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Wenige konsistent abgeleitete besondere lokale Tage aus Seed, Siedlung und Spieltag.; Später mit Forschung G/Stadtgrundgerüst; nicht erster PULSE-Patch. |
| [WELT-22](ideenregister/REGISTER.md#welt-22) | Abgeleitete Entwicklungsstände offener Angelegenheiten | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Nach Gerüchten schrittweise situationsgebundene Entwicklungsanlässe aus vorhandenem Thread und verstrichener Spielzeit ableiten.; Nach WELT-05 und natürlichem Bedarfsbeleg. |
| [WELT-23](ideenregister/REGISTER.md#welt-23) | Organische Ortskenntnis getrennt vom Weltbestand (Startwissen) | nicht umgesetzt | beschlossen · Nutzer (User21/.277, 30.11.2026) | E1-B: Startort, Startstadt, genanntes Reich, öffentlich auffindbare örtliche Gilde; andere Städte/Dungeons/Orte erst durch glaubwürdige Information oder Entdeckung bekannt. Gemeinsame, revisionssichere Wissensgrundlage für UI, #go und Freitext.; Gezielte Umsetzung und Abnahme nach gesondertem Start des Claude-Auftrags. |

### NPC – NPC-Gedächtnis und Beziehungen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [NPC-02](ideenregister/REGISTER.md#npc-02) | Stabile NPC-Identität, Wiederbegegnung und Rollenwissen | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Namenswissen (Teilname/voller Name) und legitimer Erwerb in Engine/Extractor; tatsächliches Namensetikett in NPC-Erinnerungen und anderen Verbrauchern, keine Namenslecks oder automatische Partykenntnis. |
| [NPC-04](ideenregister/REGISTER.md#npc-04) | Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis, E4) | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Automatische Salienz, tatsächliche gemeinsame Geschichte und belegte qualitative Haltungsnotizen über NPC-13/14/15. Pin bleibt zurückgestellt (NPC-05).; C0/C1 auf abgenommenem Produktstand nach .277/User22; tatsächliche Erzählqualität noch zu prüfen. |
| [NPC-05](ideenregister/REGISTER.md#npc-05) | Spieler markiert wichtige NPCs (`#npc pin`) | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | Später optionaler #npc pin ausschließlich für Kontextpriorität, sichtbar/aufhebbar; keine zusätzlichen Erinnerungen, Beziehung oder Begegnungsquote.; Nach natürlicher Bewährung C0–C2 bei konkretem verbleibendem Abrufproblem erneut entscheiden. |
| [NPC-06](ideenregister/REGISTER.md#npc-06) | NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5) | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Über NPC-16 umsetzen: ausgesprochene Absichten, Treffpunkte und ein optionaler geteilter Hinweisplatz; glaubwürdige Entwicklungen bei Wiederkehr nach WELT-22, nur tatsächliche neue Weltvorgänge buchen.; C Stufe 2 zusammen mit B2; keine automatische Offscreen-Simulation. |
| [NPC-07](ideenregister/REGISTER.md#npc-07) | Plausible kleine Tagesroutinen | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | wenige typische Orte/Zeiten für Stammpersonal; nur bei belegtem Kontinuitätsbedarf |
| [NPC-08](ideenregister/REGISTER.md#npc-08) | NPC-Gedächtnis einsehbar und gezielt korrigierbar | teilweise | beschlossen · Nutzer (Forschung C, 30.11.2026) | Protokollierte Korrektur nachweislich falscher, dem Spieler sichtbarer gemeinsamer Erinnerung oder Absprache, Herkunft/Revision/Historie erhalten. Vor Umsetzung zwischen falscher Buchung, strittiger Deutung und tatsächlicher Verpflichtung unterscheiden. Kein Löschen echter Schuld, Zusage oder negativer Erfahrungen; keine Geheimniseinsicht oder Manipulation der Haltung.; Spätere gesonderte Fachplanung nach natürlicher Bewährung C0–C2; bis dahin Swipe/Edit. |
| [NPC-10](ideenregister/REGISTER.md#npc-10) | Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | Event mit Quell-IDs, verfällt mit Quelle; Erneute Entscheidung nur bei belegter Lücke nach natürlicher Bewährung der deterministischen Auswahl. |
| [NPC-11](ideenregister/REGISTER.md#npc-11) | Kontinuitäts-Restbefunde (P3, nur bei natürlichem Befund) | teilweise | zurückgestellt · Reviewer (GPT/Claude) | belegfreier enter-Pfad (D12), Teillieferung relevant (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), U19-P1–P3, getrennter Verbündeter nach Sichtverlust; NPC-Ressourcen im Gespräch, Identitätsbeschreibung, Awareness, met_evidence; gezählte Fehlfälle in natürlichen Läufen; weitere natürliche Evidenz |
| [NPC-12](ideenregister/REGISTER.md#npc-12) | Reichweite von Flirt und Romantik; bewusstes Verblassen unwichtiger Momente | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Qualitative Facetten nach NPC-15; Routinen deterministisch verdichten, persönliche und außergewöhnliche Momente einzeln erhalten (NPC-13/14).; C Stufen 0/1; keine Romanzenmechanik oder automatische Abkühlung. |
| [NPC-13](ideenregister/REGISTER.md#npc-13) | Kartenhygiene: persönliche Momente, Begleiterzeilen, Rollen- und Treffpunktschutz | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Leere soziale Haltung weglassen; Identität, Awareness und mechanische Feindseligkeit eindeutig erhalten. Letzter relevanter persönlicher Moment vor technischem Routinekampfbericht, bedeutende Kampfmomente nicht verlieren; Monster-Todeszeilen nur bei tatsächlichem Bezug. Jede anwesende Begleitperson mit kompakter Karte oder Kurzzeile; Salienz statt Alphabet bei Gleichstand. Rollen-/Berufsschutz ohne starre Wortliste; nichtdestruktive Thread-Updates für weiterhin gültige Ort-/Zeit-/Bedingungsangaben.; C Stufe 0 nach .277-Abnahme und User22; gemeinsamer späterer Fachplan mit NPC-14. Keine feste Buildnummer oder Zahl zusätzlicher Usertests beschlossen. |
| [NPC-14](ideenregister/REGISTER.md#npc-14) | Gemeinsame Geschichte als deterministische Kartenzeile | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Kompakte perspektivgebundene Geschichte aus bestehenden Events, Erinnerungen, Fakten und tatsächlichen Absprachen/Teilnahmen; auch in #npc und Personenkarten nur dem Spieler bekannte Erlebnisse. Persönlicher Moment und bedeutsame Wendepunkte, Routinekämpfe/Reisen zusammenfassen. Clerk: bezeugte Abgaben; R2-07 in .277 bleibt separater Minimalfix.; C Stufe 0 nach .277-Abnahme und User22; vorhandenen R2-07-Fix berücksichtigen, nicht doppeln. |
| [NPC-15](ideenregister/REGISTER.md#npc-15) | Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Haltungsnotizen mit Facette aus geschlossener Liste (trust/distrust, respect/contempt, gratitude/resentment, warmth/coolness, attraction, rivalry, fear, obligation) und Ursache, nur aus gezeigten Worten/Verhalten der Figur, als gekennzeichnete Erinnerung; Karte zeigt jüngste ein bis zwei unterschiedliche Facetten; Ambivalenz erlaubt; Wendepunkte statt Persönlichkeitswechsel; Extractorhinweis analog E3-V-1 Die vorhandene numerische attitude-Meldung auf tatsächlich mechanisch feindseligkeits-/bündnisrelevante Vorgänge begrenzen; nicht nur neuen Notiztyp hinzufügen. Unterschiedliche Facetten nebeneinander, spätere Versöhnung/Veränderung nur belegt. Keine automatisch erzeugte Zuneigung oder erfundener Wendepunkt.; C Stufe 1 nach NPC-13/NPC-14; natürliche Bewährung und spätere Abnahme. Kein zusätzlicher Provideraufruf. |
| [NPC-16](ideenregister/REGISTER.md#npc-16) | Ausgesprochene Absichten, Treffpunkte und ein optionaler Initiative-Hinweis | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Eigene konkret ausgesprochene Absicht mit belegtem Ort, gegebenenfalls Zeitfenster und Quelle; Gewohnheit und unverbindliche Möglichkeit separat behandeln, kein Terminversprechen erfinden. Absichtsänderung/Widerruf möglich, Ablauf nur Historie. Optional ein Initiative-Anlass aus Absprache, belegtem Wiedersehen, Dankbarkeit, Absicht oder tatsächlich eingetretener Lage; gemeinsamer Hinweisplatz mit WELT-06. Sperre an stabile Anlass-ID und tatsächliche soziale Begegnung statt scene.since oder Raumwechsel binden.; C Stufe 2 mit B2 (U4/U5/U12) und nach sinnvoller C0/C1-Grundlage; abgeleitete Weiterentwicklung erst mit WELT-22. |

### PARTY – Party und Begleiter

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PARTY-01](ideenregister/REGISTER.md#party-01) | Dauerhafte Party, gemeinsamer Kampf, Teilung | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Einheitliche Anteilsklasse in recordWork/vestQuest/settleQuest. Sachbeute ohne abweichende Geldabrede bleibt gewöhnlicher Anteil; bestehende Ansprüche, Austritt, Abwesenheit, Tod und Zahlungen schützen. |
| [PARTY-02](ideenregister/REGISTER.md#party-02) | Party-Onboarding: wann und wie einladen | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [PARTY-04](ideenregister/REGISTER.md#party-04) | P7: Party-Rückübersetzung im X-Vertrag vereinfachen | nicht umgesetzt | zurückgestellt · Nutzer | – |
| [PARTY-05](ideenregister/REGISTER.md#party-05) | Begleiter: Abfangen, Warten, Obergrenze, eigenes Wachstum, Nachlass, E-Söldner | teilweise | vorgeschlagen · Fachplan/Reviewer | Party-Obergrenze, Wachstum der Begleiter, E-Söldner, Mehrfacheinladung in einem Zug; natürliches Spiel; Forschung C |
| [PARTY-06](ideenregister/REGISTER.md#party-06) | Soziale Begleiterschicht: eigene Anliegen, Beziehungskontext bei Einladung, Wiedersehen | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Ausgesprochenes eigenes Anliegen als agenda, frei erzählt, veränderbar und beendbar, kein Auftrag/Turn-in. Bestehende individuelle Einladungsentscheidung mit eigener relevanter Geschichte, qualitativen Notizen, Ankern und Anliegen; keine Gruppenmeinung als zusätzlicher Aufruf. Tatsächlich veränderte relevante Situation/Beziehung kann erneute Einladung ermöglichen, Schutz vor identischer Wiederholung/Spam/Re-Roll bleibt. Wiederaufnahme und qualitative Wendepunkte, freiwillige Kooperation und Widerspruch; quantitative Entwicklung mit E.; Nach NPC-15; Zahlen und Ausrüstung mit Forschung E. |

### KAMPF – Kampf und Aktionen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [KAMPF-02](ideenregister/REGISTER.md#kampf-02) | Flucht und Verfolgung (Chase) | teilweise | beschlossen · Nutzer | natürliche End-to-End-Abnahme (C0), Optionen C1–C3; natürliche End-to-End-Abnahme; Fluchtwerte/Gruppenmalus; Befund in User21; nur bei reproduzierter Lücke |
| [KAMPF-04](ideenregister/REGISTER.md#kampf-04) | Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Flug, Rudeltaktik, Bossphasen | nicht umgesetzt | vorgeschlagen · Reviewer (Monsteranalyse 28.10.) | zuerst ein konterbarer Signaturtyp; zuerst ein Signaturtyp mit Gegenmöglichkeit; historisches Gate „nach Main/Minor und F→E“ ist seit .208/.263 erfüllt |
| [KAMPF-05](ideenregister/REGISTER.md#kampf-05) | Summons | nicht umgesetzt | vorgeschlagen · Reviewer (Recherche 28.10.) | Hypothese: ein Wesen, Befehl kostet Minor; historisches Gate Main/Minor seit .208 erfüllt |
| [KAMPF-06](ideenregister/REGISTER.md#kampf-06) | Erweiterte AoE (Mehrband, Sektor, Geometrie) | teilweise | zurückgestellt · Kanon | einzelne Mehrband-Skills; konkreter Spielbedarf |
| [KAMPF-07](ideenregister/REGISTER.md#kampf-07) | Kapitulation, Verhandlung und Zusatzwurf | teilweise | zurückgestellt · Nutzer | Zusatz-/Verhandlungswurf, Verhandlung mit Monstern (an WELT-08), mehrstufige Abreden; nur bei spielerischem Mehrwert (keine Freigabe) N6-B beschließt nur spätere vertragsspezifische gewaltfreie Ergebnisse; keine Freigabe des Zusatzwurfs oder allgemeiner Änderungen an Jagd-, Clear- oder Kampf-XP-Regeln. |
| [KAMPF-08](ideenregister/REGISTER.md#kampf-08) | Stealth außerhalb des Kampfes: S2 heimliche Suche/TAKE und weitere leise Handlungen | teilweise | zurückgestellt · Nutzer | S2 heimliche Suche/TAKE, leises Überwinden von Hindernissen (attempt mit Detection), heimliches drop/give/use |
| [KAMPF-09](ideenregister/REGISTER.md#kampf-09) | Gegnerinitiative, First Strike, Tier- vs. Intelligenzverhalten | teilweise | gewünscht · Nutzer (Spielerfeedback) | Gegner, die bereits angreifen, eröffnen; einfache Monstertaktik (nicht jeder rennt zum Spieler); Beobachtung User21; Forschung E |
| [KAMPF-10](ideenregister/REGISTER.md#kampf-10) | Bewegliche, verwundbare Gegner (z. B. Magier) gegen Fernkampf-Dominanz | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | einzelne schwache Arten mit zwei Bändern Bewegung oder Mobilitätsfähigkeit; Balance-Forschung E |
| [KAMPF-11](ideenregister/REGISTER.md#kampf-11) | Kampfbalance-Prüfpunkte: Sidestep-Dominanz, Blink-Zweck, Solo-Aktionsverhältnis, Cleave+Guard | nicht umgesetzt | vorgeschlagen · Reviewer (Codex/Claude .208) | Prüfplan ohne Zahländerung; natürliche Daten; Forschung E |
| [KAMPF-12](ideenregister/REGISTER.md#kampf-12) | Kampfbewegung: Angriff mit Annäherung, Teilbewegung außerhalb des Kampfes, Konter/Lauer, volle Ambush-Phase | teilweise | vorgeschlagen · Fachplan .192 | Entscheidungskarte „reicht nicht“ (A), Teilbewegung (B), Konter/Lauer (C), Ambush-Kombination; Varianten A/B ohne Umsetzungsnachweis; Konter/Lauer in keinem Build; HUD-/Freitextblockaden im Spiel |
| [KAMPF-13](ideenregister/REGISTER.md#kampf-13) | Fluchtmalus −10 → −5 je weiterem Verfolger; Gruppen-Burst | nicht umgesetzt | vorgeschlagen · Fachplan (Kampfwerte .71/.72) | – |
| [KAMPF-14](ideenregister/REGISTER.md#kampf-14) | Echte ortsgebundene Deckung als PC-Nebenaktion | nicht umgesetzt | vorgeschlagen · Fachplan .208 | – |
| [KAMPF-15](ideenregister/REGISTER.md#kampf-15) | Aktionsökonomie-Erweiterungen: Flucht plus defensive Nebenaktion, spätere Minor-Skills, schnellerer Nahkampf | nicht umgesetzt | zurückgestellt · Fachplan (Main/Minor) | – |
| [KAMPF-16](ideenregister/REGISTER.md#kampf-16) | Schleichprobe ohne eigene kooperierende Begleiter als Beobachter | nicht umgesetzt | beschlossen · Nutzer (User21/.277, 30.11.2026) | R2-03: eigene anwesende lebende Party nicht in gegnerische Beobachterauswahl einbeziehen; ihre Awareness nicht ändern. Nur Begleiter: kein unnötiger Widerstandswurf. scene.concealed-Verbraucher und NPC-Darstellung prüfen.; Gezielte Umsetzung und Abnahme nach gesondertem Start des Claude-Auftrags. |

### MON – Monster und Beute

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [MON-01](ideenregister/REGISTER.md#mon-01) | Monsterkörper, Bewaffnungsquelle und anatomische Beute | teilweise | beschlossen · Nutzer | A1-β (Körperteilvokabular), A2-4 (Ausrüstung in DUNGEON AHEAD), Kreatur-Fernkampf D2, Standard-Loadouts, Entwaffnen; A2-4 (zurückgestellt), Fernkampfreichweite bewaffneter Kreaturen, Standard-Loadouts als Option |
| [MON-04](ideenregister/REGISTER.md#mon-04) | Stärkere Floor- und Endbosse | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [MON-05](ideenregister/REGISTER.md#mon-05) | Artkonsistenz, Artkarte, Content-Ehrlichkeit; Nutzerentscheidungen der Monsteranalyse | nicht umgesetzt | zur Entscheidung · Nutzer | A3 Artkonsistenz, A4 Elite-Text ohne Mechanik, M-E Artkarte; acht Entscheidungen plus zehn Fragen unbeantwortet |
| [MON-06](ideenregister/REGISTER.md#mon-06) | Bossloot-Erweiterungen: Schatzkammer/Hort, benannte Unikate, Passive Stone ab E, höherer Rang, menschliche Elite | nicht umgesetzt | zurückgestellt · Nutzer (Bossloot U1–U11) | – |

### PROG – Progression und Ränge

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PROG-01](ideenregister/REGISTER.md#prog-01) | F→E-Balance, XP und Startwerte | teilweise | beschlossen · Nutzer | natürliche Beobachtung in User21; Kaufkraft beobachten, Materialwert-Drift vor D, F-fine-Schild; E-Erfahrung User21; Forschung E |
| [PROG-02](ideenregister/REGISTER.md#prog-02) | Ränge D–S, B+-Passivkapazität, Wirtschaft vor D | nicht umgesetzt | zurückgestellt · Nutzer | Materialfaktor, D-Waffen ≈ ×1,4, Wirtschaft ≈ ×2,5, Skill-Rang S-B, Rare Defense; qualitative Rangschritte, E-Einstieg je Startstadt; E-Spielerfahrung |
| [PROG-05](ideenregister/REGISTER.md#prog-05) | Eigene Welteffektarten für Skills (über ability_world hinaus) | teilweise | vorgeschlagen · Reviewer (Recherche 28.10.) | typisierte kreative Welteffektarten (Licht, Barriere, Objekte bewegen, Wege öffnen); Aspekte ohne Enginewirkung; Effekt-Tags (Licht, Barriere, Aufdecken) auf vorhandene Delta-Typen über Hindernisse hinaus |
| [PROG-07](ideenregister/REGISTER.md#prog-07) | Skill-Synergien und Elitefähigkeiten | ungeklärt | vorgeschlagen · Katalog (141er) | nie spezifiziert; kein Code, kein Fachplan |
| [PROG-08](ideenregister/REGISTER.md#prog-08) | Tatenbuch: bedeutsame Taten als Entwicklungsbeleg | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | bedeutsame Taten als Entwicklungsbeleg (solo, Erstbezwingung, Stufenabstand); Tatenbuchstufen für Siege über Höherstufige Phase 2: echte bedeutsame Abenteuerleistungen mit stabilen Tatschlüsseln einmal aufzeichnen; nicht jeden Botengang als außergewöhnliche Tat. Keine automatische neue Wirkung auf classQuality().; Aufzeichnung Phase 2; Wirkung auf Klassenqualität und abgestufte Solo-Bosstaten weiterhin mit E entscheiden. |
| [PROG-09](ideenregister/REGISTER.md#prog-09) | E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge) | nicht umgesetzt | zur Entscheidung · Nutzer | – |
| [PROG-10](ideenregister/REGISTER.md#prog-10) | NPC-Wachstum: Statangleichung und Rare+ | teilweise | vorgeschlagen · Roadmap 21.11. | Rare+-Wachstum, NPC-Lernvorhaben, Annahme von Klassen-/Passive-Angeboten; Rare+-Statwachstum: .195 „keine neue Regel“, späterer Wunsch ungeklärt |

### QUEST – Aufträge und Dungeons

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [QUEST-01](ideenregister/REGISTER.md#quest-01) | Neue Abenteuer- und Questfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer) | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Phase 1: ein variabler Boardplatz, REACH/FIND/RECOVER für tatsächlich prüfbare Erkundung, Suche und Bergung. DEFEAT/CLEAR unverändert anbinden. Phase 2: BRING/HANDOVER/DEFEAT_ONE (Rettung, Eskorte, Lieferung, Einzelziel), Folgeaufträge und Tatenbuch. Phase 3: GUARD/LEARN und ausgewiesene gewaltfreie Lösungen; persönliche Vorhaben separat. Weitere Belohnungen mit E (N11).; Nach .277, notwendiger B-/C-/E-Abstimmung je Phase und gesondertem Auftrag. Keine feste Buildnummer oder Balancefreigabe. |
| [QUEST-02](ideenregister/REGISTER.md#quest-02) | Delivery/Escort-Angebote gezielt reaktivieren | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | HANDOVER: Empfänger-ID, Gildenfracht mit Provenienz, autorisierte Übergabe als Quittung; BRING: Personen-ID, freiwillige/legitim gebuchte Mitreise und tatsächliche Ankunft. Keine Altprofil-Reaktivierung. Engine-Unmöglichkeit bei nicht mehr erfüllbarem Ziel; kein Pfand.; Phase 2 nach Zielbausteinen und natürlicher Bewährung, geeigneten PULSE-Reisen/Personenkontinuität; gesondert beauftragen. |
| [QUEST-03](ideenregister/REGISTER.md#quest-03) | Überlappende Jagden und Spezialziele ohne Doppelcredit | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Einzelziel und Populationsjagd parallel, jeder Kill nur einmal. Nur zuvor tatsächlich anrechenbare Einzelziele aus der allgemeinen Zählmenge entfernen (Alter/Level/Population/Zeit/Mitwirkung); Annahme, Tod und Ende in Ereignisreihenfolge, kein Neuverteilen nach Abbruch. Nichtexklusive unabhängige Aufträge dürfen je Auftraggeber zahlen; Abenteuerleistung/Quest-XP/Tatenbuch derselben Tat höchstens einmal.; Phase 2; gesonderter Auftrag und Gegenproben auch für Alpha außerhalb der Jagd-Levelspanne, Altersklasse, gleiche Züge, Abbruch, Replay. |
| [QUEST-04](ideenregister/REGISTER.md#quest-04) | Dungeonvielfalt (Varianten, seltene Ereignisse, Resetvarianten) | teilweise | vorgeschlagen · Roadmap | Varianten, Hort-Abschnitt, natürliche Ebenen-/Bossbelege; Forschung D/G |
| [QUEST-05](ideenregister/REGISTER.md#quest-05) | Boardzusammensetzung, Qualitätsfilter, Folgetag | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | Ein variabler Platz statt einer Jagd, geeigneter Dungeonplatz und sinnvoller F-Einstieg erhalten; bei ungeeignetem neuem Angebot Jagdersatz ohne zusätzlichen Quoten-Aufruf. Freiere spätere Boardzusammensetzung nicht freigegeben. Sandbox-Frage zu Pflicht-L1-Quest bleibt separat offen.; Phase 1 mit QUEST-01; keine dauerhafte Quote. |
| [QUEST-06](ideenregister/REGISTER.md#quest-06) | Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration | nicht umgesetzt | vorgeschlagen · Katalog 04 | Board früher erzeugen Frühere Boarderzeugung bleibt eigener Vorschlag; kausale Folgeaufträge aus nachweisbarem Gildenwissen sind nach N10 beschlossen, siehe QUEST-10. |
| [QUEST-09](ideenregister/REGISTER.md#quest-09) | Höhere Aufträge: Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | Geschlossene Bibliothek: DEFEAT/CLEAR (bestehend), REACH/FIND/RECOVER Phase 1, BRING/HANDOVER/DEFEAT_ONE Phase 2, GUARD/LEARN und spezifische gewaltfreie Ergebnisse Phase 3. 1–3 feste Ziele, höchstens zwei alternative Vollbedingungen, optional eine Teilstufe. Vorübergehende belegte Ergebnisse durch Engine-Event einrasten, dauerhafte Bedingungen aus Weltzustand prüfen. Einrastung bei tatsächlicher Erfüllung seit Annahme, Handlungen/Fristen nach Eventreihenfolge, nicht nur Zugendzustand.; Staffelung QUEST-01; Teilvergütung und XP mit E; keine Umsetzung beauftragt. |
| [QUEST-10](ideenregister/REGISTER.md#quest-10) | Board mit Weltbezug: kausale Folgeaufträge, regionale Identität | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | ID-gebundene kurze lokale Anliegen aus belegtem Wissen der zuständigen Gilde (auch glaubwürdig weitergegebene öffentliche Gerüchte) als optionale Eingabe für höchstens einen Folgeauftrag je Board; regionale Identität weiterentwickeln. Weiterhin bestehende Lage nach Aufgabe neu ausschreibbar, ohne Doppelvergütung.; Phase 2 nach Zielbausteinen und geeignetem B-Wissenspfad. |
| [QUEST-11](ideenregister/REGISTER.md#quest-11) | Living-Dungeon-Grundstruktur (System-Dungeon, Gate, Ebenen, Rangwarnung, sichere Rückwege) | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Gemeinsame Eintrittsgruppe in Karte, Torblick, Gebührenangebot, Reiseoptionen, Eintritt und bestätigter Ankunft; Belegung nicht doppelt zählen. |
| [QUEST-12](ideenregister/REGISTER.md#quest-12) | Persönliche Vorhaben: ausdrücklich gesetzte Ziele ohne Privatquest | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Optional ein selbst gewähltes Ziel auf vorhandenen IDs/Mechanik, als Orientierung und ggf. Tatenbuch; Erkenntnis oder erreichte Lage ist Abschluss ohne Gildenabgabe.; Später in Phase 3, nach Bewährung der Zielbausteine. |
| [QUEST-13](ideenregister/REGISTER.md#quest-13) | Vordefinierter Teilerfolg, Fehlschlag und Gildenbeförderung | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Bei geeigneten Verträgen eine vorher festgelegte Teilstufe; freiwillig bei Gilde abrechnen oder bei unmöglichem Vollziel erreichte Teilstufe einlösen. Unmöglichkeit aus echten Weltbelegen. Teilvergütung und anteilige Quest-XP nur wie vereinbart; kein Beförderungscredit für Teilabschluss. Fehlschlag ohne künstliche Strafe, reale Folgen bleiben.; Fachplanung Phase 1; konkrete Geld-/XP-Anteile und Balance mit E. Keine Produktimplementierung beauftragt. |

### HANDEL – Handel und Zahlungen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [HANDEL-01](ideenregister/REGISTER.md#handel-01) | Engine-Shops mit Katalog als Alternativentwurf; Standardsortiment | nicht umgesetzt | zurückgestellt · Kanon | Designfragen D1–D6 des Fachplans; Alternativentwurf mit sechs offenen Designentscheidungen; Lootankauf, endliche Lager; ausdrücklich zurückgestellt (Review .207, Kanon §2); belegte Handelsreibung |
| [HANDEL-02](ideenregister/REGISTER.md#handel-02) | Bekannte Boards und Angebote ohne erneute Erzählung | teilweise | beschlossen · Nutzer | erneutes Lesen ohne Erzählung; shop.read (Paket B) |
| [HANDEL-03](ideenregister/REGISTER.md#handel-03) | Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen | teilweise | gewünscht · Nutzer | Kleinzahlung ohne Kartenbestätigung, #buy |
| [HANDEL-04](ideenregister/REGISTER.md#handel-04) | Erstgebot direkt verbindlich; eine Preisquelle und Preistransparenz | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [HANDEL-05](ideenregister/REGISTER.md#handel-05) | Mengenwahl: frei gemischte Mengen, Stapel, Teilmengen, Rest eines Angebots, Warenkorb über Angebote | teilweise | vorgeschlagen · Fachplan Handels-HUD .207 | Verhandeln übernimmt HUD-Teilmengen nicht; Rest/Warenkorb |
| [HANDEL-06](ideenregister/REGISTER.md#handel-06) | Engine-Ankauf für Standardloot; native Kaufkarte | nicht umgesetzt | zurückgestellt · Fachplan (Finanz) | – |
| [HANDEL-07](ideenregister/REGISTER.md#handel-07) | Preis-/Planner-Belegpaket P1a–e/P1g, Rabattsperre mit geprüftem Betrag, pay ohne Verbliste (E-2), Schlaf nur mit Buchung (E-4) | teilweise | zurückgestellt · Nutzer | Belegpaket; Rabattsperre fällt heute durch übereinstimmendes agreed_cp; Status P1a–e/P1g und P9 nach .183 nicht dokumentiert; nur bei Handelsreibung in User21 |
| [HANDEL-08](ideenregister/REGISTER.md#handel-08) | Handwerk/Crafting aus Trophäen und Materialien | nicht umgesetzt | zurückgestellt · Fachplan (Bossloot) | nur als spätere Erweiterung erwähnt, kein Fachplan; eigene Planung; Forschung G (seltene Materialien) |

### PLAN – Planner, Validierung und Spielerhoheit

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PLAN-01](ideenregister/REGISTER.md#plan-01) | Mehrere Absichten in einer Nachricht zuverlässig umsetzen | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [PLAN-02](ideenregister/REGISTER.md#plan-02) | Smalltalk nicht als Mechanik deuten | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [PLAN-03](ideenregister/REGISTER.md#plan-03) | G1: Planner-Regeln für fehlenden GO und Halt an der Schwelle | nicht umgesetzt | zurückgestellt · Nutzer | fehlender GO, Halt vor Tür; Wiederöffnungskriterium für Variante C; Kostenfreigabe (~160 Planner-Aufrufe) |
| [PLAN-05](ideenregister/REGISTER.md#plan-05) | Agency-Guard und Validierungsreste (P5/P6, Angriffsautorität als Quellentabelle, owner-Feld, Ablehnungsvertrag, Eröffnungslage, Suche am Ziel) | nicht umgesetzt | vorgeschlagen · Reviewer (Fable/Opus/Claude) | Guard einfrieren, messen, Regeln entfernen oder halten; Angriffsautorität als positive Quelle; T2-Messung je Route; Messung; Forschung F |
| [PLAN-06](ideenregister/REGISTER.md#plan-06) | Narratorfreiheit und tolerantere Weltfolgen statt Sonderfall-Validatoren | teilweise | beschlossen · Nutzer | weitere Routineautonomie (Mitgehen in Nebenräume, Fakten ohne Wortlautbeweis); erweiterte Routineautonomie, „Anders erzählen“ als eigene Bedienung |
| [PLAN-07](ideenregister/REGISTER.md#plan-07) | Eine Ankunftsantwort je Schritt (A4) | nicht umgesetzt | zurückgestellt · Nutzer | Modellprobe mit Kostenfreigabe |

### UI – Bedienung und Anzeige

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [UI-01](ideenregister/REGISTER.md#ui-01) | Lesbares HUD, Kampf- und Skillanzeige, aktive Aufträge, Designsystem | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Ortstypen, kompakte Dungeonziele, Charakterreiter ohne Doppelungen, Skills aufklappbar, alte Charakter-/Party-HUDs standardmäßig ausblenden; einzigartige Weltinformationen und gespeicherte historische Daten erhalten. Kampfabschluss nur PC-Fortschritt; Begleiterentwicklung bleibt gebucht und im Partybereich nachvollziehbar. Verteilfläche entfernen, #assign und Punktestand erhalten. |
| [UI-03](ideenregister/REGISTER.md#ui-03) | Ereignis- und Systemkarten (Zugkarte, Quest bereit, Clear, Level-up, Tod) | teilweise | beschlossen · Nutzer | eigene Todeskarte CHARACTER DEAD; eigene Karte mit Swipe-Hinweis nicht belegt (ungeprüft im Spiel) |
| [UI-06](ideenregister/REGISTER.md#ui-06) | Schematische Dungeonkarte | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Knotenbeschriftung und Linienführung im vorhandenen schematischen Konzept korrigieren, keine Geometrie oder Spoiler. |
| [UI-07](ideenregister/REGISTER.md#ui-07) | Aktionsbereich, Entwürfe, typisierte Züge, Systemaktionen | teilweise | beschlossen · Nutzer (User21/.277, 30.11.2026) | Entwürfe von Bestätigungen unterscheiden, Party-Checkboxen nebeneinander/Umbruch, Reiter beim Start erzählter Züge schließen, Verwaltung/Entwurf/Bestätigung/Fehler offen lassen. Bestehenden Klick-/Tastatur-/Generierungsschutz erhalten. |
| [UI-08](ideenregister/REGISTER.md#ui-08) | Rast, Warten und Reise als Systemweg | teilweise | beschlossen · Nutzer | allgemeiner #wait, modellfreier Rückweg, Rast am Reisehalt; kein #wait-Befehl, keine modellfreie Schnellreise, Rast am Reisehalt ungeklärt |
| [UI-09](ideenregister/REGISTER.md#ui-09) | Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ statt Repairrunden; nachträgliches Ortswahlfeld | nicht umgesetzt | vorgeschlagen · Reviewer (Analyse .200) | Auswahlkarte nur bei echtem Konflikt; seit .200 nicht weiterverfolgt, Reparaturlast durch Claim+State .252 gesenkt; nur bei wieder belegter Reparaturlast |
| [UI-18](ideenregister/REGISTER.md#ui-18) | E11 grafische Charaktererstellung | nicht umgesetzt | zurückgestellt · Nutzer | Auswahlkarten senden die gewöhnliche Erstellungsnachricht; optional, unbeauftragt |
| [UI-21](ideenregister/REGISTER.md#ui-21) | Welt-Swipe-Semantik: „letzte Antwort ersetzen“ vs. „anders erzählen“, sichtbarer Rücksprung | nicht umgesetzt | zur Entscheidung · Nutzer | – |
| [UI-22](ideenregister/REGISTER.md#ui-22) | .275/.276-Restpunkte (R3 C2–C14, R4 N1–N22, GPT-01–05, T6, Bildschirmleser/Zoom) | nicht umgesetzt | zurückgestellt · Nutzer | R3/R4-Befunde, Zwischenfortschritt in Zugkarte, Mengenwahl bei Stapeln, Touch/Screenreader/Zoom; Auswertung User21; Forschung A nur zielgerichtet |
| [UI-23](ideenregister/REGISTER.md#ui-23) | Aktionsverzeichnis als Grundlage für UI-I1–I8; Turn-Inspector / Debug-Ansicht | teilweise | vorgeschlagen · Reviewer (Gegenreview .275 §9) | Architekturvereinfachungen ohne Auftrag |
| [UI-24](ideenregister/REGISTER.md#ui-24) | Weitere typisierte Aktionen: Kampf als Vorrang-Panel (F3 b), Untersuchen, Suche, Verkauf, Registrierung, Engine-Angebote, Popup-Dialog | nicht umgesetzt | zurückgestellt · Nutzer | Katalogvorschläge ohne Umsetzung; „Untersuchen“ erst bei Bedarf |
| [UI-25](ideenregister/REGISTER.md#ui-25) | Zielknöpfe bei mehrdeutigem Ziel | nicht umgesetzt | vorgeschlagen · Reviewer (.262) | Rückfrage direkt mit Zielknöpfen beantworten, auch vor Kampfbeginn |
| [UI-26](ideenregister/REGISTER.md#ui-26) | E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang | teilweise | beschlossen · Nutzer | Hinweis „F-Gegner nur halbe XP“; Rangaufstiegshinweis (halbe XP) und Begleiterrang nicht belegt |
| [UI-27](ideenregister/REGISTER.md#ui-27) | Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail) | nicht umgesetzt | zurückgestellt · Reviewer (Analyse .200) | – |

### TECH – Technik und Performance

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [TECH-01](ideenregister/REGISTER.md#tech-01) | Modellaufrufe, Latenz und Kosten je Handlung messen und senken | teilweise | beschlossen · Nutzer | Zeit je Handlung gegen die Wartezeitziele des Nutzers (20/30/40/<60 s, unverbindlich), X-Länge/Reasoning, kleines Planner-/X-Modell; Forschung F |
| [TECH-02](ideenregister/REGISTER.md#tech-02) | Gegner-Lebenszyklus und kompakte Zählung | nicht umgesetzt | zurückgestellt · Roadmap | Messung von Entity-/Fold-/Promptwachstum; nur bei gemessenem Wachstum (Forschung F) |
| [TECH-03](ideenregister/REGISTER.md#tech-03) | Altpfad-Rückbau (Ruleset 1, V3/V4-A, Pfad A, Privatquest-Reste) und Entflechtung world.js | nicht umgesetzt | zurückgestellt · Roadmap | 192 Ruleset-Weichen in 28 Dateien; vom C-Pfad mitbenutzte Altmodule; Testfixtures; 181 Ruleset-Weichen (41 Altpfade), Altklassen-Content, 78/356 Testdateien berühren Altpfade; Nutzungsinventar; durch Spielstandsentscheidung 30.11. neu bewertbar |
| [TECH-05](ideenregister/REGISTER.md#tech-05) | Kontext- und Tokenökonomie: Promptpflege, Kontextverdichtung, T7, Fold-Messung | teilweise | zurückgestellt · Roadmap | T7, szenenabhängige Module, Raumfakten-Abruf; Messung vor Cache; belegter Nutzen; Forschung F; nur bei gemessenem Engpass |
| [TECH-06](ideenregister/REGISTER.md#tech-06) | Extractor-Skip / Combat-Extractor-lite / kompakter X-Output | nicht umgesetzt | vorgeschlagen · Reviewer | nur als isoliertes Experiment mit identischen Weltresultaten; gemessener Nutzen |
| [TECH-08](ideenregister/REGISTER.md#tech-08) | Alte Einzelbefunde ohne Folgebeleg (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5) | ungeklärt | zur Entscheidung · Nutzer | sollte gegen 10B-Umsetzungen geprüft werden; Prompts seither mehrfach neu gefasst, kein Befund dokumentiert; keine spätere Reproduktion dokumentiert; Testfall in natürlichem Lauf |
| [TECH-09](ideenregister/REGISTER.md#tech-09) | Wartezeitziele je Zugart (20/30/40/< 60 s) | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [TECH-10](ideenregister/REGISTER.md#tech-10) | Vergleichstest mit anderer KI-RPG-Plattform | nicht umgesetzt | vorgeschlagen · Reviewer (Recherche 28.10.) | – |
| [TECH-11](ideenregister/REGISTER.md#tech-11) | Modell-/Schema-Experimente: kleineres Modell je Rolle, Ausgabeschema, Antwortlänge/Reasoning, Zusammenlegung von Aufrufen | nicht umgesetzt | vorgeschlagen · Reviewer | – |
| [TECH-12](ideenregister/REGISTER.md#tech-12) | Eigenständige Anwendung statt ST-Erweiterung | nicht umgesetzt | zurückgestellt · Reviewer (Claude .261) | – |
| [TECH-13](ideenregister/REGISTER.md#tech-13) | AGENTS.md für Content-Arbeit mit Coding-Agents | nicht umgesetzt | vorgeschlagen · Reviewer (Craft-Recherche) | – |
| [TECH-15](ideenregister/REGISTER.md#tech-15) | Modellfreie Systemansichten und -aktionen (Panels, F2-Systemaktionen) | teilweise | beschlossen · Nutzer | weitere sichere Fastpaths; reines Board-Lesen als Engine-Panel (Paket A), X-Skip als Versuch; Forschung F |
| [TECH-16](ideenregister/REGISTER.md#tech-16) | Architektur-Restarbeiten: Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Katalog-Skalierungstest, Invarianten-Prüfer | nicht umgesetzt | zurückgestellt · Reviewer (Claude .261) | gemessener Bedarf (Forschung F) |
| [TECH-17](ideenregister/REGISTER.md#tech-17) | Technik-Beobachtungsfälle: eng gehaltene Parser, Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner no_result | nicht umgesetzt | zurückgestellt · Reviewer | automatische Objektlöschung aus Prosa; faire Sturz-/Todesregeln; belegter Spielbedarf |

### PROZ – Prozess und Qualitätssicherung

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PROZ-01](ideenregister/REGISTER.md#proz-01) | Natürliche Langzeittests und Spielgefühl-Metriken | teilweise | beschlossen · Nutzer | „unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je Handlung; objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug; User21-Auswertung, Forschung F |
| [PROZ-03](ideenregister/REGISTER.md#proz-03) | R3a: echte Narrationsprobe mit Modell | nicht umgesetzt | zurückgestellt · Nutzer | echte Modellprobe der Haltzeilen; gesonderte Providerfreigabe |
| [PROZ-04](ideenregister/REGISTER.md#proz-04) | Weitere Prüfarten: kreative Freiheit, abgelehnte Deltas, Latenz/Promptwachstum je Release | teilweise | vorgeschlagen · Katalog (141er) | feste Release-Latenzprüfung, Kennzahl unsichtbare Wände; Forschung F |

## UI-Ideenvorrat nach .275 (30.11.2026)

Unpriorisierte Erweiterungsideen, kein Implementierungsauftrag; Text unverändert seit 30.11.2026, Status aus dem Register.

| ID | Idee | Möglicher Nutzen / Leitplanke | Umsetzung |
|---|---|---|---|
| [UI-I1](ideenregister/REGISTER.md#ui-i1) | Schematische Welt- und Reisekarte | Bekannte Siedlungen, Orte und tatsächlich bekannte Verbindungen außerhalb von Dungeons; bessere Orientierung und Reiseentwürfe, keine erfundene Geometrie oder Offenlegung unbekannter Orte. | nicht umgesetzt |
| [UI-I2](ideenregister/REGISTER.md#ui-i2) | Erweitertes Abenteuerjournal | Erlebte Ereignisse, offene Handlungsstränge, Zusagen und Ziele leichter wiederfinden; aus den bestehenden Records ableiten, keine zweite Zustandsquelle. | teilweise |
| [UI-I3](ideenregister/REGISTER.md#ui-i3) | NPC-Verzeichnis | Übersicht bereits kennengelernter Personen, bekannte Rollen, gemeinsame Erlebnisse und letzter bekannter Aufenthaltsort; keine verborgene Haltung oder internen Persönlichkeitsdaten. | teilweise |
| [UI-I4](ideenregister/REGISTER.md#ui-i4) | Bestiarium | Entdeckte Monster und tatsächlich erworbenes Wissen über sie; keine vorzeitige Offenlegung unbekannter Werte, Fähigkeiten oder Begegnungen. | nicht umgesetzt |
| [UI-I5](ideenregister/REGISTER.md#ui-i5) | Erweiterter Ausrüstungsvergleich | Verständlicher Vergleich von getragenen und verfügbaren Gegenständen, vorhandenen Werten und relevanten Auswirkungen; keine zweite Berechnung der Spielmechanik. | teilweise |
| [UI-I6](ideenregister/REGISTER.md#ui-i6) | Individuell konfigurierbare HUDs | Anzeigeumfang, historische HUDs und Informationsdichte nach Spielerpräferenz anpassen; F4 zunächst wie beschlossen beibehalten. | teilweise |
| [UI-I7](ideenregister/REGISTER.md#ui-i7) | Optionale Hintergrundmusik und Umgebungsgeräusche | Atmosphärische, abschaltbare lokale Audiowiedergabe, ggf. nach bestätigter Szene oder Kampf; getrennt vom bereits implementierten Hintergrundbildsystem. | nicht umgesetzt |
| [UI-I8](ideenregister/REGISTER.md#ui-i8) | Inventarsuche und Filter | Gegenstände auch in langen Kampagnen schnell finden, z. B. nach Kategorie, Name oder Auftragsbezug; baut auf E7 auf. | nicht umgesetzt |

## Umgesetzter Besitzstand

Vollständig umgesetzte historische Ideen (Einzelheiten im Register):

- **WELT:** [WELT-01](ideenregister/REGISTER.md#welt-01) PULSE: ein deterministisches Ereignisfenster je geeignetem Zug · [WELT-09](ideenregister/REGISTER.md#welt-09) Orts- und Bewegungsflexibilität (Reiseabsicht, Bewegungsarten, Suche, Ortsbuch)
- **NPC:** [NPC-03](ideenregister/REGISTER.md#npc-03) Absprachen und Persönlichkeitsanker (E2-B/E3)
- **PARTY:** [PARTY-03](ideenregister/REGISTER.md#party-03) Mehrfacheinladung in einem Zug
- **KAMPF:** [KAMPF-01](ideenregister/REGISTER.md#kampf-01) Haupt- und Nebenaktion je Zug inkl. Charge-Extraband und NPC-Taktik
- **MON:** [MON-02](ideenregister/REGISTER.md#mon-02) Besondere Belohnung Elite/Guardian/Boss (Bossloot V1) · [MON-03](ideenregister/REGISTER.md#mon-03) Lootqualität, automatische Beute, Sammelverkauf, Wertbereiche
- **PROG:** [PROG-03](ideenregister/REGISTER.md#prog-03) Rang-/Qualitätskalibrierung der Ausrüstung (F/E) · [PROG-04](ideenregister/REGISTER.md#prog-04) Organische Skills, Klassen, Passive und Evolution
- **QUEST:** [QUEST-07](ideenregister/REGISTER.md#quest-07) Dungeon-Cull-Credit mit Ortsbezug · [QUEST-08](ideenregister/REGISTER.md#quest-08) Gildenboard-Grundsystem (Erfüllbarkeit, Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard)
- **PLAN:** [PLAN-04](ideenregister/REGISTER.md#plan-04) Agency-Regel in der tatsächlich verwendeten Character Description
- **UI:** [UI-02](ideenregister/REGISTER.md#ui-02) Weltabgleich-/Speicherstatus mit Vortippen · [UI-04](ideenregister/REGISTER.md#ui-04) Ziel- und Fokuszeile · [UI-19](ideenregister/REGISTER.md#ui-19) Hintergrundbilder je Ort
- **TECH:** [TECH-04](ideenregister/REGISTER.md#tech-04) Explorative Architekturvergleiche (Gen4, Resolver, Craft, dynamischer GM) · [TECH-07](ideenregister/REGISTER.md#tech-07) Provider-Caching A/B · [TECH-14](ideenregister/REGISTER.md#tech-14) Architektur- und Gerüstgrundsätze (bindender Zustand, Endzustände, Fakten vs. Behauptungen, Spielerwissen)
- **PROZ:** [PROZ-02](ideenregister/REGISTER.md#proz-02) QS-Praxis (Golden-/Replaytests, Regressionen, Livetests)

<a name="historische-ideen-und-entscheidungsgedächtnis"></a>

## Entscheidungsgedächtnis

Verworfene, ersetzte und festgelegte Ansätze. Sie werden nicht still wiederbelebt; eine Wiederaufnahme braucht eine ausdrückliche Nutzerentscheidung.

| ID | Ansatz | Art | Entscheider | Gültigkeit |
|---|---|---|---|---|
| [ENT-01](ideenregister/REGISTER.md#ent-01) | Harte Traglast, Waffenhaltbarkeit, Hunger/Durst | verworfen | Kanon | gilt |
| [ENT-02](ideenregister/REGISTER.md#ent-02) | Geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch | verworfen | Kanon | gilt |
| [ENT-03](ideenregister/REGISTER.md#ent-03) | Feste spätere Skill- und Klassenbäume | verworfen | Kanon | gilt |
| [ENT-04](ideenregister/REGISTER.md#ent-04) | #71 Umstellung der Startklassen | ersetzt | Nutzer | gilt |
| [ENT-05](ideenregister/REGISTER.md#ent-05) | PC-Level-Skalierung von NPCs, Monstern und Boards | verworfen | Kanon | gilt |
| [ENT-06](ideenregister/REGISTER.md#ent-06) | Formale Privatquests, Arbeitsnachweise, Trophäen | verworfen | Kanon | gilt |
| [ENT-07](ideenregister/REGISTER.md#ent-07) | Pflichtmenüs, Autopilot-PC, Pflicht-Continues, Bestätigung jeder unsicheren Weltfolge | verworfen | Kanon | gilt |
| [ENT-08](ideenregister/REGISTER.md#ent-08) | Laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustands-/Memorybank, Vektor-DB als Pflicht | verworfen | Kanon + Reviewerkonsens | gilt |
| [ENT-09](ideenregister/REGISTER.md#ent-09) | Beziehungs-/Sympathiepunkte, automatische Zuneigung aus Flirt | verworfen | Kanon | gilt |
| [ENT-10](ideenregister/REGISTER.md#ent-10) | Persistentes turn.mode-Feld / großes Router-Framework | verworfen | Reviewer (Konsens 21.10.) | gilt |
| [ENT-11](ideenregister/REGISTER.md#ent-11) | Starrer Narrator-Längen-Cap (150 Wörter) | verworfen | Reviewer (Konsens 21.10.) | gilt |
| [ENT-12](ideenregister/REGISTER.md#ent-12) | Kostenlose Rettung beim PC-Tod; Wiederbelebung, Downed-Zustand, Ersatzheld | verworfen | Nutzer (bestätigt) | gilt |
| [ENT-13](ideenregister/REGISTER.md#ent-13) | PULSE nach Zeitexposition, Hybrid, λ-Zeitrate; Reisegate ausweiten | verworfen | Nutzer | gilt |
| [ENT-14](ideenregister/REGISTER.md#ent-14) | Eigenständiger ROAD-AHEAD-Encounterwurf | ersetzt | Nutzer | gilt |
| [ENT-15](ideenregister/REGISTER.md#ent-15) | Dynamischer GM / Architekturalpha, Hybrid B/C1 als Produktpfad | archiviert | Nutzer | gilt |
| [ENT-16](ideenregister/REGISTER.md#ent-16) | Teleport bzw. universelle Schnellreise | verworfen | Kanon | gilt |
| [ENT-17](ideenregister/REGISTER.md#ent-17) | TTS, Bildgenerierung im Zug, Function Calling, ST-Quick-Replies, modellbefüllte Tracker, Spielerwürfe per Knopf | verworfen | Nutzer (TTS 29.11.) / Analyse | gilt |
| [ENT-18](ideenregister/REGISTER.md#ent-18) | User15-D2 (P2-Regel für Basic Attack) | verworfen | Nutzer | gilt |
| [ENT-19](ideenregister/REGISTER.md#ent-19) | Gegner-Intent jeden Zug als Großumbau | verworfen | Reviewer (Konsens 21.10.) | gilt |
| [ENT-20](ideenregister/REGISTER.md#ent-20) | Gerüchte-Stufenabstieg, globaler Ruf, Story Sifting als gebuchter Thread | verworfen | Reviewer (Korrektur 28.10.) | gilt |
| [ENT-21](ideenregister/REGISTER.md#ent-21) | Planner abschaffen, Rollen zusammenlegen, Ein-Agent mit Tool-Calls, DB statt Event-Sourcing, zweiter Prosa-Pass; weitere Validierungs-/Architekturausschlüsse | verworfen | Reviewer (.251/.261) | gilt |
| [ENT-22](ideenregister/REGISTER.md#ent-22) | Großes Arten-Bestiarium als Inhaltsdatenbank (M-A), LLM-Statblock je Art, Ökosimulation, Moral-/Temperamentzahl, Lootbox-Mechanik, Nemesis | verworfen | Reviewer (Monsteranalyse) / Kanon (Temperamentloops) | gilt |
| [ENT-23](ideenregister/REGISTER.md#ent-23) | Endliche Händlerlager, Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation als Reparatur | verworfen | Fachplan / Reviewer | gilt |
| [ENT-24](ideenregister/REGISTER.md#ent-24) | „Engine bucht zuerst“: Vorabbuchung, Umkehr der Ankunftsregel, Ankunft vor Erzählung | verworfen | Nutzer | gilt |
| [ENT-25](ideenregister/REGISTER.md#ent-25) | Layout B, Engine-Tag für Ortsfunktionen (F7 c), räumliche Dungeonkarte (F8 b), Anker/Haltung auf Personenkarten (F9 b/c) | verworfen | Nutzer | gilt |
| [ENT-26](ideenregister/REGISTER.md#ent-26) | Persistenter, replay-riskanter Fold-Cache | verworfen | Reviewer | gilt |
| [ENT-27](ideenregister/REGISTER.md#ent-27) | Combat-Extractor-lite per Dialog-/Großbuchstabenheuristik | verworfen | Reviewer | gilt |
| [ENT-28](ideenregister/REGISTER.md#ent-28) | Globale Temperamentmaschine / Fluchtloops | verworfen | Kanon | gilt |
| [ENT-29](ideenregister/REGISTER.md#ent-29) | Katalog unerwünschter Auswüchse | ausgeschlossen | Kanon | gilt |
| [ENT-30](ideenregister/REGISTER.md#ent-30) | Dungeon-Seitenkammern und Schleifen (D1a) | ausgeschlossen | Nutzer | gilt |
| [ENT-31](ideenregister/REGISTER.md#ent-31) | Bedingtes Mitgehen (D2 .190) | ausgeschlossen | Nutzer | gilt |
| [ENT-32](ideenregister/REGISTER.md#ent-32) | Party-Ausschlüsse (Verträge reparieren, Default-Ja/Nein, XP an Anwesende, Gruppeninventar, Loyalitätsdatenbank, Agency lockern) | ausgeschlossen | Nutzer | gilt |
| [ENT-33](ideenregister/REGISTER.md#ent-33) | Balance ohne Datenbeleg (pauschaler Bossbuff, Rüstungsnerf, Rüstungsgewicht) | verworfen | Reviewer / Arbeitsweise | gilt |
| [ENT-34](ideenregister/REGISTER.md#ent-34) | Nicht gewählte E-Rang-Varianten | ersetzt | Nutzer | gilt |
| [ENT-35](ideenregister/REGISTER.md#ent-35) | PULSE-Frequenzhebel ohne Beleg | verworfen | Reviewer | gilt |
| [ENT-36](ideenregister/REGISTER.md#ent-36) | Engine-Shop als Notfallback; Shopangebote über canon:true; Pflicht-Verhandlungsphase | verworfen | Fachplan / Reviewer | gilt |
| [ENT-37](ideenregister/REGISTER.md#ent-37) | Stille Teilbuchung der Bewegung bei Angriff mit Annäherung | verworfen | Fachplan .192 | gilt |
| [ENT-38](ideenregister/REGISTER.md#ent-38) | Satzparser und neue Sonderwortlisten für Bewegung | verworfen | Arbeitsweise | gilt |
| [ENT-39](ideenregister/REGISTER.md#ent-39) | Stealth-Ressource, Geräuschtabelle, Observer-KI, Dauerstealth | ausgeschlossen | Fachplan | gilt |
| [ENT-40](ideenregister/REGISTER.md#ent-40) | Separater Attributpunkte-Editor | ersetzt | Nutzer | gilt |
| [ENT-41](ideenregister/REGISTER.md#ent-41) | Zahlungen: Bagatellschwelle, „alles bestätigen“, Bestätigung per Worten oder zweitem pay, Geschenkdeckel, Betragsduplikatsperre, weitere Verbmuster | verworfen | Fachplan / Reviewer | gilt |
| [ENT-42](ideenregister/REGISTER.md#ent-42) | Preise aus Prosa errechnen (Bündel/Stück, Teilpreise), Ankauf über value_cp | verworfen | Kanon | gilt |
| [ENT-43](ideenregister/REGISTER.md#ent-43) | Kampf: Main + Minor + Gratisschritt, Main→Minor-Tausch, Aktionsart aus Tags/LLM, AP-Pool/Geländesystem, Prozent-Siegchancen, garantierte Flucht | verworfen | Fachplan | gilt |
| [ENT-44](ideenregister/REGISTER.md#ent-44) | PULSE-Umsetzungsvarianten (Wurf in playerTurnV4, Wandergegner-Spawner, wandernder Guard, Rast voll buchen und zurücknehmen, Commit nach Extraktion, 5–8-Nachrichten-Takt, Chancen nach Modellurteil) | verworfen | Fachplan / Reviewer | gilt |
| [ENT-45](ideenregister/REGISTER.md#ent-45) | Technik: pauschal höheres Tokenbudget, Auto-Respawn, automatische Reparatur alter Saves, reichsweites Kill-Zählen, X parallel oder auslassen, Selbsthosting | verworfen | Diverse Reviewer | gilt |
| [ENT-46](ideenregister/REGISTER.md#ent-46) | Bedienung .200: isolierter Skill-Button, Menüs je Halbsatz, Sequenzeditoren, Pflichtcheckbox, typisierter Gesprächsbefehl, Lernen als Systemaktion, Zeitreise-/Reroll-Editor | verworfen | Analyse .200 / UI-Entscheidungen | gilt |
| [ENT-47](ideenregister/REGISTER.md#ent-47) | PULSE-Zählweise: relative globale Serie → additive Chance mit Bereichszählern | festgelegt | Nutzer | gilt |
| [ENT-48](ideenregister/REGISTER.md#ent-48) | XP ist nicht zu wenig; kein Farmnerf ohne Beschluss | festgelegt | Nutzer (Spielerfeedback User01) | gilt |
| [ENT-49](ideenregister/REGISTER.md#ent-49) | CLARIFY statt Narrator-Token bei Unklarheit beibehalten | festgelegt | Nutzer (Spielerfeedback User01) | gilt |
| [ENT-50](ideenregister/REGISTER.md#ent-50) | Board-Dopplung durch den Narrator tolerieren, solange keine relevante Zeit verloren geht | festgelegt | Nutzer (Spielerfeedback User07) | gilt |
| [ENT-51](ideenregister/REGISTER.md#ent-51) | Keine Mikrooptimierung für wenige Tokens; Streaming ist keine Wartezeitlösung | festgelegt | Nutzer (Spielerfeedback User07) | gilt |
| [ENT-52](ideenregister/REGISTER.md#ent-52) | Paraphrase der Spielerrede: beobachten | festgelegt | Nutzer (Spielerfeedback User12) | gilt |
| [ENT-53](ideenregister/REGISTER.md#ent-53) | Abnahme über natürliche Spielfolgen statt nur grüner Einzeltests | festgelegt | Arbeitsweise (01) | gilt |
| [ENT-54](ideenregister/REGISTER.md#ent-54) | Spielstände nur innerhalb eines Builds bis zur Beta | festgelegt | Nutzer (30.11.) | gilt |
| [ENT-55](ideenregister/REGISTER.md#ent-55) | Keine eigene Smartphone-/Touch-Optimierung | festgelegt | Nutzer (F11) | gilt |
| [ENT-56](ideenregister/REGISTER.md#ent-56) | Uhr als Drehbuch; LLM-Bewerter als Abnahmekriterium; Tagespläne als Engine-Zustand | verworfen | Reviewer (Recherche 28.10., GPT .251) | gilt |
| [ENT-57](ideenregister/REGISTER.md#ent-57) | Reisefenster: Halt nur bei Gefahr und tatsächlichem Hindernis | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-58](ideenregister/REGISTER.md#ent-58) | PULSE auf dem Überlandweg zum Dungeon und zurück | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-59](ideenregister/REGISTER.md#ent-59) | Dungeon-PULSE-Chance unverändert | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-60](ideenregister/REGISTER.md#ent-60) | Plausible Wiederbegegnung bekannter NPCs | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-61](ideenregister/REGISTER.md#ent-61) | Weicher Schutz laufender Gespräche | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-62](ideenregister/REGISTER.md#ent-62) | Wache und geschütztes Lager beeinflussen Gefahrenfolgen | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-63](ideenregister/REGISTER.md#ent-63) | Offene Stadtorte korrekt klassifizieren | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-64](ideenregister/REGISTER.md#ent-64) | Begrenzter Siedlungskalender, später | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-65](ideenregister/REGISTER.md#ent-65) | Gerüchte zuerst, Weltentwicklung schrittweise | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-66](ideenregister/REGISTER.md#ent-66) | Echte Fraktions- und NPC-Uhren zurückgestellt | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-67](ideenregister/REGISTER.md#ent-67) | Forschung B in das zentrale Register übernehmen | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-68](ideenregister/REGISTER.md#ent-68) | Weltverankerung passend und freiwillig | festgelegt | Nutzer (Forschung B, 30.11.2026) | gilt |
| [ENT-69](ideenregister/REGISTER.md#ent-69) | Organische Ortsentdeckung statt allgemeinem Regionswissen | festgelegt | Nutzer (User21/.277, 30.11.2026) | gilt |
| [ENT-70](ideenregister/REGISTER.md#ent-70) | Gewöhnlicher Geldanteil trotz reiner Sachbeutevereinbarung | festgelegt | Nutzer (User21/.277, 30.11.2026) | gilt |
| [ENT-71](ideenregister/REGISTER.md#ent-71) | Aktionsreiter beim Start erzählter Züge schließen | festgelegt | Nutzer (User21/.277, 30.11.2026) | gilt |
| [ENT-72](ideenregister/REGISTER.md#ent-72) | Redundante alte HUDs ausblenden, Weltwissen erhalten | festgelegt | Nutzer (User21/.277, 30.11.2026) | gilt |
| [ENT-73](ideenregister/REGISTER.md#ent-73) | Ein variabler Platz im Gildenboard | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-74](ideenregister/REGISTER.md#ent-74) | Stabile Questidentitäten bei Veröffentlichung binden | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-75](ideenregister/REGISTER.md#ent-75) | Optionale vordefinierte Teilstufe für geeignete Verträge | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-76](ideenregister/REGISTER.md#ent-76) | Erkundungsabgabe ist zugleich der Bericht | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-77](ideenregister/REGISTER.md#ent-77) | Optionale persönliche Vorhaben später | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-78](ideenregister/REGISTER.md#ent-78) | Vertragsspezifische gewaltfreie Lösungen später | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-79](ideenregister/REGISTER.md#ent-79) | Spezifisches Einzelziel vor allgemeiner Jagd; Tat einmal | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-80](ideenregister/REGISTER.md#ent-80) | Lieferung und Eskorte als neue Bausteine in Phase 2 | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-81](ideenregister/REGISTER.md#ent-81) | Neue bedeutsame Abenteuerleistungen ohne Klassenwirkung aufzeichnen | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-82](ideenregister/REGISTER.md#ent-82) | Kausale Folgeaufträge aus belegtem Gildenwissen | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-83](ideenregister/REGISTER.md#ent-83) | Weitere Belohnungsarten später mit Forschung E | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-84](ideenregister/REGISTER.md#ent-84) | Fehlschlag: natürliche Weltfolgen statt künstlicher Strafen | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-85](ideenregister/REGISTER.md#ent-85) | Erkundung, Entdeckung und Aufklärung nach tatsächlichem Ziel unterscheiden | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-86](ideenregister/REGISTER.md#ent-86) | Nur vollständige Vertragserfüllung zählt zur Gildenbeförderung | festgelegt | Nutzer (Forschung D, 30.11.2026) | gilt |
| [ENT-87](ideenregister/REGISTER.md#ent-87) | Fehlende soziale Haltung nicht ausdrücklich anzeigen | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-88](ideenregister/REGISTER.md#ent-88) | Qualitative Haltungsnotizen getrennt von Kampfseite und Gewaltberechtigung | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-89](ideenregister/REGISTER.md#ent-89) | Persönlichkeit organisch aus tatsächlichem Spiel entwickeln | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-90](ideenregister/REGISTER.md#ent-90) | Gemeinsame Geschichte aus gebuchten Erlebnissen | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-91](ideenregister/REGISTER.md#ent-91) | Belegte ausgesprochene NPC-Absichten und Treffpunkte speichern | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-92](ideenregister/REGISTER.md#ent-92) | Ein optionaler Initiative-Anlass aus vorhandenen Weltbelegen | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-93](ideenregister/REGISTER.md#ent-93) | Automatische Salienz zuerst, NPC-Pin später bei Bedarf | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-94](ideenregister/REGISTER.md#ent-94) | Gezielte protokollierte Korrektur belegbar falscher Erinnerungen später | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-95](ideenregister/REGISTER.md#ent-95) | Zuneigung und Romantik als qualitative Facetten | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-96](ideenregister/REGISTER.md#ent-96) | Routineereignisse verdichten, besondere persönliche Momente erhalten | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-97](ideenregister/REGISTER.md#ent-97) | Eigene freiwillige Anliegen von Begleitern | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |
| [ENT-98](ideenregister/REGISTER.md#ent-98) | Gemeinsame Geschichte bei Partyeinladungen berücksichtigen | festgelegt | Nutzer (Forschung C, 30.11.2026) | gilt |

## Historische Quellen

Die Forschung H hat alle historischen Listen gegen .276 abgeglichen und ist abgeschlossen; ihre Berichte bleiben unveränderte Belege: [INV](recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md) · [REG](recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) · [HIS](recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) · [Konsolidierung](recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md).
Frühere Fassungen dieser Datei: [Katalog bis 30.11.2026](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [verdichteter 141-Punkte-Index, Einzelpunkte nie im Repository](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md). Grundsätzlich ausgeschlossene Auswüchse: [Kanon §10](02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse).
