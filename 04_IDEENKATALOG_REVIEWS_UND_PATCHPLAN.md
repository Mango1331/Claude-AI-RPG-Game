# Avereth Engine – Ideen- und Entscheidungsübersicht

> **Erzeugt aus [`ideenregister/register.json`](ideenregister/register.json) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten:** Änderungen an Ideen, Status und Entscheidungen erfolgen nur im Register.

Unpriorisierte Übersicht, **keine Implementierungsfreigabe**. Strategische Auswahl künftiger Arbeit: [07](07_ROADMAP_NACH_10B_ENTWURF.md) · verbindliche Regeln: [02](02_DESIGN_KANON.md) · Projektstand: [03](03_AKTUELLER_PROJEKTSTAND.md) · Einzelheiten, Belege und Einwände: [Register](ideenregister/REGISTER.md) · historische Kennungen: [Zuordnung](ideenregister/ZUORDNUNG.md) · Pflege: [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister).

**Stand 2026-12-10:** 186 Einträge (41 umgesetzt, 61 teilweise, 83 nicht umgesetzt, 1 ungeklärt) · 427 Entscheidungen.

**Lesart:** *Umsetzung* beschreibt den Produktstand; *Entscheidung* sagt, wer was entschieden oder nur vorgeschlagen hat. Nutzer und Kanon sind verbindlich; Reviewer (GPT, Claude, Codex, Sol, Fable), Fachpläne und Kataloge machen Vorschläge. Historische Kennungen werden außerhalb ihres Ursprungsdokuments mit Quelle zitiert (z. B. „33er-Liste W8“ → WELT-04).

## Offene, teilweise umgesetzte und ungeklärte Ideen

### WELT – Welt, PULSE und Orte

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [WELT-04](ideenregister/REGISTER.md#welt-04) | Begrenzte NPC- und Fraktionsuhren | nicht umgesetzt | zurückgestellt · Nutzer (Forschung B, 30.11.2026) | wenige Uhren je Region mit kleinen engine-eigenen Folgen; Nach kleineren Weltentwicklungsmaßnahmen und natürlichem Bedarfsbeleg erneut entscheiden. |
| [WELT-05](ideenregister/REGISTER.md#welt-05) | Gerüchte und Wissensweitergabe außerhalb der Szene | teilweise | beschlossen · Nutzer (Forschung B, 30.11.2026) | Kontaktgebundene optionale Gerüchte aus belegten öffentlichen lokalen Vorgängen mit plausibler Quelle und Zeit; echte Weitergabe erst bei erzähltem Vorgang buchen.; Spätere Weltentwicklungs-Etappe, vor WELT-22. |
| [WELT-07](ideenregister/REGISTER.md#welt-07) | Erkundungs- und Fundvielfalt außerhalb von Kämpfen | teilweise | beschlossen · Nutzer (Forschung G, 30.11.2026) | L2 Fundvariation, seltene ortsgebundene Funde, Elite-/Minibossmaterial; Weltanker v1 und sichtbare Funde ohne unnötigen Suchwurf.; Forschung G |
| [WELT-08](ideenregister/REGISTER.md#welt-08) | Monster-Sapienz, Lageanlässe, Populationen, sapiente Anführer, Monsterkulturen | teilweise | vorgeschlagen · Reviewer (Monsteranalyse 28.10.) | Kreaturen im Kampf stets sapient:false; Paket C (C1–C4); Sapienz mit Beleg, Lageanlässe, sapiente Anführer, Artkarte M-E; Forschung E/G |
| [WELT-10](ideenregister/REGISTER.md#welt-10) | Fail-forward bei Hindernissen; faire, vorher erkennbare Natur- und Sturzgefahren | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [WELT-12](ideenregister/REGISTER.md#welt-12) | PULSE: bekannte Personen bevorzugen; Gespräche vor neuen Anlässen schützen | teilweise | beschlossen · Nutzer (Forschung B, 30.11.2026) | Wiederbegegnung reisender Rollen (Fuhrmann, Händler) unterwegs nur über eine typisierte Quelle möglich (Entscheidungsbedarf Etappe 10; keine Wortliste über occupation, ENT-309); schwere Verletzung außerhalb des Kampfes als Zustandshinweis nicht typisiert.; Rest nach Nutzerentscheidung bzw. typisierter Quelle; natürliche Bewährung ausstehend. |
| [WELT-13](ideenregister/REGISTER.md#welt-13) | Städte-Grundgerüst / Stadtgenerator; Offline-Prüfung des Ortsgraphen | teilweise | gewünscht · Nutzer | Generator für Mauer/Distrikte, Ortsgraph-Prüfung; größenabhängige Viertel als späteres Paket |
| [WELT-14](ideenregister/REGISTER.md#welt-14) | Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager) | nicht umgesetzt | vorgeschlagen · Reviewer (Gegenreview .275 §9) | – |
| [WELT-15](ideenregister/REGISTER.md#welt-15) | PULSE Paket D: Auswertung und Feinjustierung | teilweise | zurückgestellt · Nutzer (Forschung B, 30.11.2026) | Weitere natürliche Auswertung; Abklingzeit/Häufung, Stadt-danger nachts, Reset nach Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“ weiterhin nicht beschlossen. U2 ersetzt F1-a als künftige Zielregel, siehe WELT-02. Diagnose zu Arten, Weltbelegen, Anknüpfung und tatsächlichen Folgen als Auswertung in Forschung B.; Weitere natürliche Daten; keine weitere Chancenänderung ohne Entscheidung. |
| [WELT-16](ideenregister/REGISTER.md#welt-16) | Fremde Abenteurergruppen und wiederkehrende Abenteurer | teilweise | vorgeschlagen · Katalog (141er) | wiederkehrende Abenteurer außerhalb von Dungeons |
| [WELT-17](ideenregister/REGISTER.md#welt-17) | Routenbewertung / Gefahrenkarte (sicherer, normaler, gefährlicher Weg) | nicht umgesetzt | vorgeschlagen · Nutzer (PULSE-Designidee User19) | braucht kanonische Geografie, Verkehr und Wachen |
| [WELT-18](ideenregister/REGISTER.md#welt-18) | Wetter und Ressourcen als PULSE-Modifikatoren | nicht umgesetzt | zurückgestellt · Reviewer (Claude 15.11.) | – |
| [WELT-21](ideenregister/REGISTER.md#welt-21) | Markttage, Feste und Händlerzüge als begrenzter Siedlungskalender | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Wenige konsistent abgeleitete besondere lokale Tage aus Seed, Siedlung und Spieltag.; Später mit Forschung G/Stadtgrundgerüst; nicht erster PULSE-Patch. |
| [WELT-22](ideenregister/REGISTER.md#welt-22) | Abgeleitete Entwicklungsstände offener Angelegenheiten | nicht umgesetzt | beschlossen · Nutzer (Forschung B, 30.11.2026) | Nach Gerüchten schrittweise situationsgebundene Entwicklungsanlässe aus vorhandenem Thread und verstrichener Spielzeit ableiten.; Nach WELT-05 und natürlichem Bedarfsbeleg. |
| [WELT-24](ideenregister/REGISTER.md#welt-24) | Weltanker: verborgene Fundstätten, Besonderheiten und Legenden als Weltbestand | teilweise | beschlossen · Nutzer (Forschung G, 30.11.2026) | Weltanker unabhängig von Gildenaufträgen (G-M1 Fundstätten, außergewöhnliche Individuen, Meister, Händler, Legenden): stabile, nicht beliebig neu erzeugbare Weltidentitäten mit Inhalt aus geschlossenem Gebietsrang-Katalog (Ausrüstung, Material, Trank, Wissen, Lehrquelle, später echter Dungeon); Hinweise durch Gerüchte, Karten, Spuren und NPCs; sichtbare Funde direkt, verborgene mit belegter Erkundung/Suche; einmalig. Langfristig wenige feste Legendenanker.; Ankerkern seit .281; G-M1 bis G-M6 nach natürlicher Bewährung von D1a und ausgeschriebenen Inhalten (Auftrag .281 §2). |
| [WELT-25](ideenregister/REGISTER.md#welt-25) | Siedlungseigenart: feste lokale Identität jeder Siedlung | teilweise | beschlossen · Nutzer (Forschung G, 30.11.2026) | Crownheart (Wochentage, I-P1), Cinder Throne und Thornheart (Monstersitz, Gewerbe, M-S offen); Katalog organisch entstandener Siedlungen (O-G12-A); Lesen von institutions, site und trades; Zeilenlänge beobachten.; Vor dem begrenzten Kalender (WELT-21), weil sie bei jedem ersten Besuch wirkt (G03); Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. |
| [WELT-26](ideenregister/REGISTER.md#welt-26) | Freiwillige Zwischenzeit auf ausdrücklichen Spielerwunsch | nicht umgesetzt | zurückgestellt · Reviewer (GPT, Forschung G, 30.11.2026) | G-42: längere Zwischenzeit für Lernen, Erholung oder Aufenthalt; keine erzwungenen Zeitsprünge oder automatische Hintergrundsimulation.; Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung. |
| [WELT-27](ideenregister/REGISTER.md#welt-27) | Regionale Folgen besonderer Bossereignisse | nicht umgesetzt | zurückgestellt · Reviewer (GPT, Forschung G, 30.11.2026) | G-43: lokale erzählerische Folgen gebuchter Bossereignisse, später ggf. mechanisch bei gesondertem Nachweis. Keine automatische Weltänderung durch bloßen Zeitablauf.; Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung. |
| [WELT-28](ideenregister/REGISTER.md#welt-28) | Regionsgerüst und Wegnetz mit Wegstufen (Gerüst + organisches Wachstum) | nicht umgesetzt | beschlossen · Nutzer (Forschung I, 30.11.2026) | Wenige kanonische Landschaften (Ortsart region, im Startbaum unknown) je Reich; feste Wegkanten mit Wegstufe W0–W5 statt Kilometern für Hauptwege; organische Orte hängen sich mit near an Landschaft/Siedlung; organische Wegkanten entstehen beim ersten gereisten Abschnitt und gelten für Hin- und Rückweg.; Nach G-M0/D1a und .278; Detailfachplanung, Reise-/PULSE-Grenzen prüfen. |
| [WELT-29](ideenregister/REGISTER.md#welt-29) | Reichsrichtungen, Teilkulturen und Kulturkarten als Lore | teilweise | beschlossen · Nutzer (Forschung I, 30.11.2026) | Abnahme und Installation von v0.15; Engine-Zeile für den Wochentag als spätere kleine Erweiterung (ENT-279, kein Auftrag); regionale Namensmuster zunächst natürlich erproben, keine Namensregel im Vertrag (Nutzerbewertung 06.12.2026); weitere Teilkulturen nur bei Bedarf.; Konkrete Kulturkarten und Tokenmessung am Host; Wappen/Plakette und Kalendernamen ausarbeiten. |
| [WELT-30](ideenregister/REGISTER.md#welt-30) | Legendeninhalte als Überlieferungen vor dem Legendenanker | teilweise | beschlossen · Nutzer (Forschung I, 30.11.2026) | L0 und L3 mit I-P6; L4–L6 in Reserve; Weltwahrheit erst über G-L2/D3-Anker; Überreste als Weltanker (G-M1).; Überlieferung zuerst L0–L3; tatsächliche Weltwahrheiten und einmalige Funde erst über D/G-Anker. |

### NPC – NPC-Gedächtnis und Beziehungen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [NPC-04](ideenregister/REGISTER.md#npc-04) | Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis, E4) | teilweise | beschlossen · Nutzer (Forschung C, 30.11.2026) | Salienzstufe nach mehreren sozialen Spannen („≥ 2 Spannen“) nicht gebaut; Pin bleibt zurückgestellt (NPC-05).; C0/C1 auf abgenommenem Produktstand nach .277/User22; tatsächliche Erzählqualität noch zu prüfen. |
| [NPC-05](ideenregister/REGISTER.md#npc-05) | Spieler markiert wichtige NPCs (`#npc pin`) | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | Später optionaler #npc pin ausschließlich für Kontextpriorität, sichtbar/aufhebbar; keine zusätzlichen Erinnerungen, Beziehung oder Begegnungsquote.; Nach natürlicher Bewährung C0–C2 bei konkretem verbleibendem Abrufproblem erneut entscheiden. |
| [NPC-06](ideenregister/REGISTER.md#npc-06) | NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5) | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Über NPC-16 umsetzen: ausgesprochene Absichten, Treffpunkte und ein optionaler geteilter Hinweisplatz; glaubwürdige Entwicklungen bei Wiederkehr nach WELT-22, nur tatsächliche neue Weltvorgänge buchen.; C Stufe 2 zusammen mit B2; keine automatische Offscreen-Simulation. |
| [NPC-07](ideenregister/REGISTER.md#npc-07) | Plausible kleine Tagesroutinen | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | wenige typische Orte/Zeiten für Stammpersonal; nur bei belegtem Kontinuitätsbedarf |
| [NPC-08](ideenregister/REGISTER.md#npc-08) | NPC-Gedächtnis einsehbar und gezielt korrigierbar | teilweise | beschlossen · Nutzer (Forschung C, 30.11.2026) | Protokollierte Korrektur nachweislich falscher, dem Spieler sichtbarer gemeinsamer Erinnerung oder Absprache, Herkunft/Revision/Historie erhalten. Vor Umsetzung zwischen falscher Buchung, strittiger Deutung und tatsächlicher Verpflichtung unterscheiden. Kein Löschen echter Schuld, Zusage oder negativer Erfahrungen; keine Geheimniseinsicht oder Manipulation der Haltung.; Spätere gesonderte Fachplanung nach natürlicher Bewährung C0–C2; bis dahin Swipe/Edit. |
| [NPC-10](ideenregister/REGISTER.md#npc-10) | Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen | nicht umgesetzt | zurückgestellt · Nutzer (Forschung C, 30.11.2026) | Event mit Quell-IDs, verfällt mit Quelle; Erneute Entscheidung nur bei belegter Lücke nach natürlicher Bewährung der deterministischen Auswahl. |
| [NPC-11](ideenregister/REGISTER.md#npc-11) | Kontinuitäts-Restbefunde (P3, nur bei natürlichem Befund) | teilweise | zurückgestellt · Reviewer (GPT/Claude) | belegfreier enter-Pfad (D12), Teillieferung relevant (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), U19-P1–P3, getrennter Verbündeter nach Sichtverlust; NPC-Ressourcen im Gespräch, Identitätsbeschreibung, Awareness, met_evidence; gezählte Fehlfälle in natürlichen Läufen; weitere natürliche Evidenz |
| [NPC-12](ideenregister/REGISTER.md#npc-12) | Reichweite von Flirt und Romantik; bewusstes Verblassen unwichtiger Momente | nicht umgesetzt | beschlossen · Nutzer (Forschung C, 30.11.2026) | Qualitative Facetten nach NPC-15; Routinen deterministisch verdichten, persönliche und außergewöhnliche Momente einzeln erhalten (NPC-13/14).; C Stufen 0/1; keine Romanzenmechanik oder automatische Abkühlung. |
| [NPC-16](ideenregister/REGISTER.md#npc-16) | Ausgesprochene Absichten, Treffpunkte und ein optionaler Initiative-Hinweis | teilweise | beschlossen · Nutzer (Forschung C, 30.11.2026) | Anlass warned (Warnung) nicht gebaut; „außer Hörweite“ ohne typisierte Quelle (Gegenreview 2 Nr. 16, Entscheidungsbedarf); Planfenster nach Ankunfts- statt Aufbruchszeit (Gegenreview 2 Nr. 17, als Grenze dokumentiert); abgeleitete Weiterentwicklung mit WELT-22.; C Stufe 2 mit B2 (U4/U5/U12) und nach sinnvoller C0/C1-Grundlage; abgeleitete Weiterentwicklung erst mit WELT-22. |

### PARTY – Party und Begleiter

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PARTY-02](ideenregister/REGISTER.md#party-02) | Party-Onboarding: wann und wie einladen | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [PARTY-04](ideenregister/REGISTER.md#party-04) | P7: Party-Rückübersetzung im X-Vertrag vereinfachen | nicht umgesetzt | zurückgestellt · Nutzer | – |
| [PARTY-05](ideenregister/REGISTER.md#party-05) | Begleiter: Abfangen, Warten, Obergrenze, eigenes Wachstum, Nachlass, E-Söldner | teilweise | vorgeschlagen · Fachplan/Reviewer | Party-Obergrenze, Wachstum der Begleiter, E-Söldner, Mehrfacheinladung in einem Zug; natürliches Spiel; Forschung C |
| [PARTY-06](ideenregister/REGISTER.md#party-06) | Soziale Begleiterschicht: eigene Anliegen, Beziehungskontext bei Einladung, Wiedersehen | teilweise | beschlossen · Nutzer (Forschung C, 30.11.2026) | C-3 Schritt 3.4 (Notizen zwischen Begleitern, erzählte Vorwarnung vor einem Bruch; eigene Entscheidung); Spieleransicht des ausgesprochenen Anliegens (ENT-147 erlaubt sie) nicht gebaut; quantitative Entwicklung mit E.; Nach NPC-15; Zahlen und Ausrüstung mit Forschung E. |
| [PARTY-07](ideenregister/REGISTER.md#party-07) | Rangpassende Ausrüstung neu materialisierter E-NPCs | teilweise | beschlossen · Nutzer (Forschung E, 30.11.2026) | F-Kits ohne Profil-Schnappschuss bleiben technischer Rest; Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen beobachten.; Kleiner späterer Konsistenzpunkt nach .277, gesonderter Auftrag. |
| [PARTY-08](ideenregister/REGISTER.md#party-08) | Reit- und Begleittiere als freiwillige spätere Möglichkeit | nicht umgesetzt | zurückgestellt · Reviewer (GPT, Forschung G, 30.11.2026) | G-40: domestizierte Tiere/Monster oder Reittier; eigener Party-/Reisefachplan nötig, keine Mechanik freigegeben.; Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung. |

### KAMPF – Kampf und Aktionen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [KAMPF-02](ideenregister/REGISTER.md#kampf-02) | Flucht und Verfolgung (Chase) | teilweise | beschlossen · Nutzer | natürliche End-to-End-Abnahme (C0), Optionen C1–C3; natürliche End-to-End-Abnahme; Fluchtwerte/Gruppenmalus; Befund in User21; nur bei reproduzierter Lücke |
| [KAMPF-04](ideenregister/REGISTER.md#kampf-04) | Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Flug, Rudeltaktik, Bossphasen | nicht umgesetzt | vorgeschlagen · Reviewer (Monsteranalyse 28.10.) | zuerst ein konterbarer Signaturtyp; zuerst ein Signaturtyp mit Gegenmöglichkeit; historisches Gate „nach Main/Minor und F→E“ ist seit .208/.263 erfüllt |
| [KAMPF-05](ideenregister/REGISTER.md#kampf-05) | Summons | nicht umgesetzt | vorgeschlagen · Reviewer (Recherche 28.10.) | Hypothese: ein Wesen, Befehl kostet Minor; historisches Gate Main/Minor seit .208 erfüllt |
| [KAMPF-06](ideenregister/REGISTER.md#kampf-06) | Erweiterte AoE (Mehrband, Sektor, Geometrie) | teilweise | zurückgestellt · Kanon | einzelne Mehrband-Skills; konkreter Spielbedarf |
| [KAMPF-07](ideenregister/REGISTER.md#kampf-07) | Kapitulation, Verhandlung und Zusatzwurf | teilweise | zurückgestellt · Nutzer | Zusatz-/Verhandlungswurf, Verhandlung mit Monstern (an WELT-08), mehrstufige Abreden; nur bei spielerischem Mehrwert (keine Freigabe) N6-B beschließt nur spätere vertragsspezifische gewaltfreie Ergebnisse; keine Freigabe des Zusatzwurfs oder allgemeiner Änderungen an Jagd-, Clear- oder Kampf-XP-Regeln. |
| [KAMPF-08](ideenregister/REGISTER.md#kampf-08) | Stealth außerhalb des Kampfes: S2 heimliche Suche/TAKE und weitere leise Handlungen | teilweise | zurückgestellt · Nutzer | S2 heimliche Suche/TAKE, leises Überwinden von Hindernissen (attempt mit Detection), heimliches drop/give/use |
| [KAMPF-10](ideenregister/REGISTER.md#kampf-10) | Bewegliche, verwundbare Gegner (z. B. Magier) gegen Fernkampf-Dominanz | teilweise | gewünscht · Nutzer (Spielerfeedback) | einzelne schwache Arten mit eigener Mobilitätsfähigkeit; Kampfdauer nach S1/S2 in der natürlichen Abnahme beobachten; Balance-Forschung E |
| [KAMPF-11](ideenregister/REGISTER.md#kampf-11) | Kampfbalance-Prüfpunkte: Sidestep-Dominanz, Blink-Zweck, Solo-Aktionsverhältnis, Cleave+Guard | nicht umgesetzt | vorgeschlagen · Reviewer (Codex/Claude .208) | Prüfplan ohne Zahländerung; natürliche Daten; Forschung E |
| [KAMPF-12](ideenregister/REGISTER.md#kampf-12) | Kampfbewegung: Angriff mit Annäherung, Teilbewegung außerhalb des Kampfes, Konter/Lauer, volle Ambush-Phase | teilweise | vorgeschlagen · Fachplan .192 | Entscheidungskarte „reicht nicht“ (A), Teilbewegung (B), Konter/Lauer (C), Ambush-Kombination; Varianten A/B ohne Umsetzungsnachweis; Konter/Lauer in keinem Build; HUD-/Freitextblockaden im Spiel |
| [KAMPF-13](ideenregister/REGISTER.md#kampf-13) | Fluchtmalus −10 → −5 je weiterem Verfolger; Gruppen-Burst | nicht umgesetzt | vorgeschlagen · Fachplan (Kampfwerte .71/.72) | – |
| [KAMPF-14](ideenregister/REGISTER.md#kampf-14) | Echte ortsgebundene Deckung als PC-Nebenaktion | nicht umgesetzt | vorgeschlagen · Fachplan .208 | – |
| [KAMPF-15](ideenregister/REGISTER.md#kampf-15) | Aktionsökonomie-Erweiterungen: Flucht plus defensive Nebenaktion, spätere Minor-Skills, schnellerer Nahkampf | nicht umgesetzt | zurückgestellt · Fachplan (Main/Minor) | – |
| [KAMPF-18](ideenregister/REGISTER.md#kampf-18) | Verbündetenziel für bestehende Schutz-, Heil- und Stärkungswirkungen | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | temp_def, barrier, heal, restore, next_attack_buff auf Verbündete (B-01); größter Hebel im Katalog (J03).; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |
| [KAMPF-19](ideenregister/REGISTER.md#kampf-19) | Abfangen und Linie halten als Schutzrolle | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | Dazwischentreten (Reaktion mit Umleitung, B-04/B-05), Linie halten (B-21) auf der Partylinie; messbare Schutzbeiträge für E-K3.; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |
| [KAMPF-20](ideenregister/REGISTER.md#kampf-20) | Zustände und Kontrolle mit Wirkungsschwelle nach Rang | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | geschlossene Zustandsliste (B-02), erzwungene Bewegung (B-03), Schwelle je Wirkung (B-19), keine globale Resistenz.; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |

### MON – Monster und Beute

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [MON-01](ideenregister/REGISTER.md#mon-01) | Monsterkörper, Bewaffnungsquelle und anatomische Beute | teilweise | beschlossen · Nutzer | A1-β (Körperteilvokabular), A2-4 (Ausrüstung in DUNGEON AHEAD), Kreatur-Fernkampf D2, Standard-Loadouts, Entwaffnen; A2-4 (zurückgestellt), Fernkampfreichweite bewaffneter Kreaturen, Standard-Loadouts als Option |
| [MON-04](ideenregister/REGISTER.md#mon-04) | Stärkere Floor- und Endbosse | nicht umgesetzt | gewünscht · Nutzer (Spielerfeedback) | – |
| [MON-05](ideenregister/REGISTER.md#mon-05) | Artkonsistenz, Artkarte, Content-Ehrlichkeit; Nutzerentscheidungen der Monsteranalyse | nicht umgesetzt | zur Entscheidung · Nutzer | A3 Artkonsistenz, A4 Elite-Text ohne Mechanik, M-E Artkarte; acht Entscheidungen plus zehn Fragen unbeantwortet |
| [MON-06](ideenregister/REGISTER.md#mon-06) | Bossloot-Erweiterungen: Schatzkammer/Hort, benannte Unikate, Passive Stone ab E, höherer Rang, menschliche Elite | nicht umgesetzt | zurückgestellt · Nutzer (Bossloot U1–U11) | – |
| [MON-07](ideenregister/REGISTER.md#mon-07) | Außergewöhnliche Individuen in Populationen (Populationsbesonderheit, Rang-Irrläufer) | nicht umgesetzt | beschlossen · Nutzer (Forschung G, 30.11.2026) | Eine etablierte Population trägt mit kleiner fester Chance (Seed + Population) ein außergewöhnliches Individuum mit Elite-Profil und einem sichtbaren Merkmal; Zeichen vorab erkennbar (Spuren, Schäden, Gerücht). Später ein seltener höherrangiger Irrläufer (E in F-Gebiet) nach gleicher Regel. Möglicher späterer Einzelzielvertrag (DEFEAT_ONE, Fachplan D). Höherrangige Irrläufer sind noch nicht für die erste Stufe freigegeben; gesondert ausgestalten, mit erkennbarer Gefahr und Ausweich-/Rückzugsmöglichkeiten.; Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. nach Weltanker v1 oder gemeinsam damit. |
| [MON-09](ideenregister/REGISTER.md#mon-09) | Artkarten als Lore mit Sapienzstufe, getrennt vom Körperplan | teilweise | beschlossen · Nutzer (Forschung I, 30.11.2026) | Abnahme und Installation; Brettschutz I-M4 Stufe 1 und mechanische Sapienz (M-S1/M-S2) nur mit eigenem Auftrag; weitere Arten bei Bedarf.; Lore zuerst bei wiederkehrenden Arten; mechanische M-S1/M-S2 bei natürlichem Bedarf und gesondertem Auftrag. |
| [MON-08](ideenregister/REGISTER.md#mon-08) | Rangbezogene Wahrnehmung von Kreaturen (Profilwert oder Wahrnehmungssignatur) | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | Kreaturen ohne PER nutzen den Vorschlagswert 5 (checks.js); Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 % (J01).; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |

### PROG – Progression und Ränge

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [PROG-01](ideenregister/REGISTER.md#prog-01) | F→E-Balance, XP und Startwerte | teilweise | beschlossen · Nutzer | natürliche Beobachtung in User21; Kaufkraft beobachten, Materialwert-Drift vor D, F-fine-Schild E-Beobachtung in längerer natürlicher Kampagne: Klassen, PP/Evolution, XP-Teilung, Eröffnung/Hinterhalt, Solo/Party, Rast/Verbrauchsmittel und tatsächliche Kaufkraft. F-fine-Schild ist bereits belegter Besitzstand PROG-03.; Natürliche F-/E-Erfahrung insbesondere nach .277-Kampfkorrekturen; keine D+-Freigabe. |
| [PROG-02](ideenregister/REGISTER.md#prog-02) | Ränge D–S, B+-Passivkapazität, Wirtschaft vor D | nicht umgesetzt | zurückgestellt · Nutzer | Qualitative Rangrichtung und D-Waffen-/Preistabelle beschlossen, konkrete D–S-Mechanik nicht freigegeben (PROG-13/14). Wirtschaftsrahmen HANDEL-09; offene Materialkalibrierung, Skill-Ranggrenzen D–S, B+-Passivkapazität, Rare Defense und E-Einstiege je Startstadt gesondert prüfen.; Ausreichende natürliche E-Erfahrung und ausdrückliche Nutzerfreigabe vor D; B/A/S eigene Fachentscheidungen. |
| [PROG-05](ideenregister/REGISTER.md#prog-05) | Eigene Welteffektarten für Skills (über ability_world hinaus) | teilweise | vorgeschlagen · Reviewer (Recherche 28.10.) | typisierte kreative Welteffektarten (Licht, Barriere, Objekte bewegen, Wege öffnen); Aspekte ohne Enginewirkung; Effekt-Tags (Licht, Barriere, Aufdecken) auf vorhandene Delta-Typen über Hindernisse hinaus |
| [PROG-07](ideenregister/REGISTER.md#prog-07) | Skill-Synergien und Elitefähigkeiten | teilweise | vorgeschlagen · Katalog (141er) | Allgemeine Skill-Synergien/Elitefähigkeiten über diesen Durchbruch hinaus nicht spezifiziert oder beschlossen. Kein separates Synergiesystem beauftragt. |
| [PROG-08](ideenregister/REGISTER.md#prog-08) | Tatenbuch: bedeutsame Taten als Entwicklungsbeleg | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | bedeutsame Taten als Entwicklungsbeleg (solo, Erstbezwingung, Stufenabstand); Tatenbuchstufen für Siege über Höherstufige Phase 2: echte bedeutsame Abenteuerleistungen mit stabilen Tatschlüsseln einmal aufzeichnen; nicht jeden Botengang als außergewöhnliche Tat. Keine automatische neue Wirkung auf classQuality(). E-K1 besondere neue Taten zunächst ohne Klassenwirkung. E-K3 später belegte außergewöhnliche individuelle Gruppenleistung (Schutz/Kontrolle/Rettung/Taktik) als mögliche eigene Nachweisart, ohne heutige ≥50%-Schadensregel zu senken. Kein Rare-Credit aus bloßer Teilnahme.; Aufzeichnung nach D N9/Phase 2, kein classQuality()-Seiteneffekt; konkrete Klassenwirkung und Gruppennachweise erst nach natürlicher E-Erfahrung gesondert entscheiden. |
| [PROG-09](ideenregister/REGISTER.md#prog-09) | E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge) | nicht umgesetzt | zur Entscheidung · Nutzer | – |
| [PROG-10](ideenregister/REGISTER.md#prog-10) | NPC-Wachstum: Statangleichung und Rare+ | teilweise | vorgeschlagen · Roadmap 21.11. | Rare+-Wachstum, NPC-Lernvorhaben, Annahme von Klassen-/Passive-Angeboten; Rare+-Statwachstum: .195 „keine neue Regel“, späterer Wunsch ungeklärt NPC-Signatur-Evolutionen, weitere Lern-/Kauf- und Rare+-Entwicklung gesondert nach C-/E-Daten; keine Stat-/Levelangleichung am PC.; Weitere mechanische Entwicklung nach natürlicher C-/E-Erfahrung; soziale Anliegen PARTY-06 und Erstausrüstung PARTY-07 separat. |
| [PROG-11](ideenregister/REGISTER.md#prog-11) | Dungeonetagen für die obere Bandhälfte (F L10–14, E L25–29) | nicht umgesetzt | beschlossen · Nutzer (Forschung E, 30.11.2026) | Zusätzliche statisch etablierte anspruchsvollere F-/E-Etagen oder Dungeons; M1 als Grundrichtung, optional artgerechtes einzelnes Bossgefolge, kein starres Fünf-Kämpfe-Profil. Bestehende Etagen behalten ihre Profile.; Nach .277/K4-Abnahme und gezielter F-/E-/Rogue-Beobachtung; konkretes Etagenprofil separat kalibrieren; mit D/G und F-Kosten abstimmen. |
| [PROG-12](ideenregister/REGISTER.md#prog-12) | Einkommensdelle am F→E-Übergang (Proven L15–17 unter Novice L12–14) | nicht umgesetzt | zurückgestellt · Nutzer (Forschung E, 30.11.2026) | Richtwertdifferenz beobachten; weder Proven-Lohn jetzt anheben noch Delle endgültig festschreiben. Alternative 300–450 cp bleibt Vorschlag.; Natürliche E-Erfahrung: Auftragssortiment, F-Aufträge nach Beförderung, Risiko/Aufwand, Netto-Kaufkraft, Verkäufe/Parteianteile und Lernzugang. |
| [PROG-13](ideenregister/REGISTER.md#prog-13) | D-Waffen- und Preistabelle vor jeder D-Freigabe | nicht umgesetzt | beschlossen · Nutzer (Forschung E, 30.11.2026) | Explizite vollständige D-Waffentabelle je Qualität und Familie, D-Preistabelle, Prüfung von Rüstung, Schild, Beuteprofilen, Profilauflösung und Handel. Waffen etwa ×1,4, Wirtschaft etwa ×2,5 als Orientierung.; Vor gesondert freizugebender D-Entwicklung; natürliche E-Erfahrung. |
| [PROG-14](ideenregister/REGISTER.md#prog-14) | Qualitative Rangschwellen D–S statt linearer Fortschreibung (Modell R2) | nicht umgesetzt | beschlossen · Nutzer (Forschung E, 30.11.2026) | Moderate Zahlen mit qualitativen Unterschieden; D mögliche Vertiefung, C außergewöhnliche Technik/regionale Bedeutung, B Half-Divine und mögliche neue Mechanik, A/S Seltenheit/Weltwirkung als Leitbilder.; Konkrete D-Planung erst nach E-Erfahrung und Freigabe; B+-Mechanik, Slots, A/S und möglicher späterer R3-Zahlensprung gesondert entscheiden. |
| [PROG-15](ideenregister/REGISTER.md#prog-15) | Unikatmerkmal im gemeinsamen Effektvokabular (einzigartige Ausrüstung) | nicht umgesetzt | beschlossen · Nutzer (Forschung G, 30.11.2026) | Erste F/E-Einführung: Ein Stück aus außergewöhnlicher Herkunft (Trophäen-Anfertigung, Weltanker, Hort) trägt höchstens ein Merkmal aus dem vorhandenen Effektvokabular (core_stat_bonus nur always, stat_bonus, max_bonus, cost_reduction, resist; Bedingungen wie Passive) mit Budget ordinary bzw. rare; als weitere Quelle in effectSources neben Passiven und Klassenmerkmal unter den gemeinsamen Gesamtgrenzen; nur getragen wirksam. Trophäen-Unikate durch Weltinhalt begrenzt (heute höchstens fünf Erstsieg-Rollen). Höhere Ränge später gesondert entscheiden. Echte Ausrüstungspfade (An-/Ablegen, Tausch, Weitergabe, Kampf, Ressourcen, Caps) prüfen.; Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. mit HANDEL-08/HANDEL-09 und E-Wirtschaftsfachplan. |
| [PROG-16](ideenregister/REGISTER.md#prog-16) | Meister und besondere Lehrquellen als Weltanker | nicht umgesetzt | beschlossen · Nutzer (Forschung G, 30.11.2026) | Wenige feste Lehrpersonen mit besonderer Technik (E-Rang oder seltene Disziplin) an festen Orten, mit eigener im Spiel ausgesprochener Bedingung; die Engine prüft nur Belegbares (Tat, P-Stufe, bezeugte Handlung, Lehrzusage) über bestehende Lehrerprüfung. Dazu Lehrstätten (Akademie, Tempel) und Lehrquellen als Fund eines Weltankers. Bedingungen individuell und optional; nicht jeder Meister verlangt Prüfung oder Auftrag.; Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. nach Tatenbuch (Fachplan D §12) und WELT-24. |
| [PROG-17](ideenregister/REGISTER.md#prog-17) | Rang von Hindernissen, Fundstätten und Proben statt fester Schwierigkeit | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | Merkmale und Proben tragen einen Rang; Schwierigkeit relativ zum Rang. J01: feste very_hard-Proben gelingen ab D zu 84–88 %, bei S zu 93–95 %.; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |
| [PROG-18](ideenregister/REGISTER.md#prog-18) | Domain als angekündigtes Gesetzesfeld ohne numerische Rangunterdrückung (Architektur) | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | B+, Ankündigung, ein Gesetz aus geschlossener Regelstellenliste, Unterhalt, Kollaps, Zusammenstoß; J05 13/13; J02: core.19-Unterdrückung entwertet niedrigere Ränge.; Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert. |

### QUEST – Aufträge und Dungeons

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [QUEST-01](ideenregister/REGISTER.md#quest-01) | Neue Abenteuer- und Questfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer) | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | Phase 1 FIND (Suche, D1b); Phase 2 BRING/HANDOVER/DEFEAT_ONE (Rettung, Eskorte, Lieferung, Einzelziel), Folgeaufträge und Tatenbuch; Phase 3 GUARD/LEARN und gewaltfreie Lösungen; weitere Belohnungen mit E (N11).; D1b–D3 nach natürlicher Bewährung von D1a (Auftrag .281 §2); keine Balancefreigabe. |
| [QUEST-02](ideenregister/REGISTER.md#quest-02) | Delivery/Escort-Angebote gezielt reaktivieren | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | HANDOVER: Empfänger-ID, Gildenfracht mit Provenienz, autorisierte Übergabe als Quittung; BRING: Personen-ID, freiwillige/legitim gebuchte Mitreise und tatsächliche Ankunft. Keine Altprofil-Reaktivierung. Engine-Unmöglichkeit bei nicht mehr erfüllbarem Ziel; kein Pfand.; Phase 2 nach Zielbausteinen und natürlicher Bewährung, geeigneten PULSE-Reisen/Personenkontinuität; gesondert beauftragen. |
| [QUEST-03](ideenregister/REGISTER.md#quest-03) | Überlappende Jagden und Spezialziele ohne Doppelcredit | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Einzelziel und Populationsjagd parallel, jeder Kill nur einmal. Nur zuvor tatsächlich anrechenbare Einzelziele aus der allgemeinen Zählmenge entfernen (Alter/Level/Population/Zeit/Mitwirkung); Annahme, Tod und Ende in Ereignisreihenfolge, kein Neuverteilen nach Abbruch. Nichtexklusive unabhängige Aufträge dürfen je Auftraggeber zahlen; Abenteuerleistung/Quest-XP/Tatenbuch derselben Tat höchstens einmal.; Phase 2; gesonderter Auftrag und Gegenproben auch für Alpha außerhalb der Jagd-Levelspanne, Altersklasse, gleiche Züge, Abbruch, Replay. |
| [QUEST-04](ideenregister/REGISTER.md#quest-04) | Dungeonvielfalt (Varianten, seltene Ereignisse, Resetvarianten) | teilweise | vorgeschlagen · Roadmap | Varianten, Hort-Abschnitt, natürliche Ebenen-/Bossbelege E-D1/D2/D3: zusätzliche anspruchsvollere obere F-/E-Etagen mit verteilten Begegnungen und optionalem artgerechtem Gefolge in PROG-11; bestehende Etagenprofile unverändert. Andere Varianten und Hort eigene offene Themen.; Forschung E/G/D; neue Etagen erst auf abgenommenem .277+-Kampfstand mit späterem Fachplan. |
| [QUEST-05](ideenregister/REGISTER.md#quest-05) | Boardzusammensetzung, Qualitätsfilter, Folgetag | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | Tageswechsel und Folgetag; Startbrettlänge in der natürlichen Abnahme beobachten.; Phase 1 mit QUEST-01; keine dauerhafte Quote. |
| [QUEST-06](ideenregister/REGISTER.md#quest-06) | Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration | teilweise | beschlossen · Nutzer (Auftrag .287 nach User26-Review und GPT-Gegenreview GPT-U26-01–04, 07.12.2026; GPT-Restreview GPT-287-01) | Gerüchte als Auftragsinspiration und kausale Folgeaufträge aus Gildenwissen: QUEST-10. Parallele Erzeugung zur Erzählung nicht umgesetzt (Nutzerentscheidung seriell). |
| [QUEST-09](ideenregister/REGISTER.md#quest-09) | Höhere Aufträge: Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege | teilweise | beschlossen · Nutzer (Forschung D, 30.11.2026) | FIND (Phase 1, D1b); BRING/HANDOVER/DEFEAT_ONE Phase 2; GUARD/LEARN und spezifische gewaltfreie Ergebnisse Phase 3; alternative Vollbedingungen; begrenzte Gegenstandsbelohnungen (QUEST-13/QUEST-01).; Staffelung QUEST-01; Teilvergütung und XP mit E; keine Umsetzung beauftragt. |
| [QUEST-10](ideenregister/REGISTER.md#quest-10) | Board mit Weltbezug: kausale Folgeaufträge, regionale Identität | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | ID-gebundene kurze lokale Anliegen aus belegtem Wissen der zuständigen Gilde (auch glaubwürdig weitergegebene öffentliche Gerüchte) als optionale Eingabe für höchstens einen Folgeauftrag je Board; regionale Identität weiterentwickeln. Weiterhin bestehende Lage nach Aufgabe neu ausschreibbar, ohne Doppelvergütung.; Phase 2 nach Zielbausteinen und geeignetem B-Wissenspfad. |
| [QUEST-12](ideenregister/REGISTER.md#quest-12) | Persönliche Vorhaben: ausdrücklich gesetzte Ziele ohne Privatquest | nicht umgesetzt | beschlossen · Nutzer (Forschung D, 30.11.2026) | Optional ein selbst gewähltes Ziel auf vorhandenen IDs/Mechanik, als Orientierung und ggf. Tatenbuch; Erkenntnis oder erreichte Lage ist Abschluss ohne Gildenabgabe.; Später in Phase 3, nach Bewährung der Zielbausteine. |
| [QUEST-14](ideenregister/REGISTER.md#quest-14) | Questlevel einer Etagenräumung aus der Etage ableiten | teilweise | beschlossen · Nutzer (Forschung E, 30.11.2026) | Questtyp je Ebene aus belegter Schwierigkeit: das Feld floors[n].reference.qtype fehlt in Inhalt und establishEvents (E2), daher derzeit immer standard.; Typ mit dem E2-Etagenprofil (zurückgestellt, Auftrag .281 §2). |
| [QUEST-15](ideenregister/REGISTER.md#quest-15) | Bergungsverträge: erzählter Fund außerhalb des Suchgebiets oder als Kopie des reservierten Gegenstands | nicht umgesetzt | zur Entscheidung · Reviewer (Claude, Mechanik-Naturtest 10.12.2026) | Möglichkeiten: Suchgebiet um Orte erweitern, die vom Suchgebiet aus betreten werden; einen erzählten Fund an das reservierte Objekt binden; mindestens den Grund der Ablehnung nennen. |

### HANDEL – Handel und Zahlungen

| ID | Idee | Umsetzung | Entscheidung | Rest / Bedingung |
|---|---|---|---|---|
| [HANDEL-01](ideenregister/REGISTER.md#handel-01) | Engine-Shops mit Katalog als Alternativentwurf; Standardsortiment | nicht umgesetzt | zurückgestellt · Kanon | Designfragen D1–D6 des Fachplans; Alternativentwurf mit sechs offenen Designentscheidungen; Lootankauf, endliche Lager; ausdrücklich zurückgestellt (Review .207, Kanon §2); belegte Handelsreibung |
| [HANDEL-02](ideenregister/REGISTER.md#handel-02) | Bekannte Boards und Angebote ohne erneute Erzählung | teilweise | beschlossen · Nutzer | erneutes Lesen ohne Erzählung; shop.read (Paket B) |
| [HANDEL-03](ideenregister/REGISTER.md#handel-03) | Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen | teilweise | gewünscht · Nutzer | Kleinzahlung ohne Kartenbestätigung, #buy |
| [HANDEL-04](ideenregister/REGISTER.md#handel-04) | Erstgebot direkt verbindlich; eine Preisquelle und Preistransparenz | teilweise | gewünscht · Nutzer (Spielerfeedback) | Erstgebot als einzige Preisquelle über Begegnungen hinweg und Preistransparenz nicht gebaut; ein Paket ohne vorherige Bestellung fällt unter den Preis der stehenden Position (OR282-C01-Grenze) |
| [HANDEL-05](ideenregister/REGISTER.md#handel-05) | Mengenwahl: frei gemischte Mengen, Stapel, Teilmengen, Rest eines Angebots, Warenkorb über Angebote | teilweise | vorgeschlagen · Fachplan Handels-HUD .207 | Verhandeln übernimmt HUD-Teilmengen nicht; Warenkorb über mehrere Angebote; Stapelanzeige (B14, ENT-366). |
| [HANDEL-06](ideenregister/REGISTER.md#handel-06) | Engine-Ankauf für Standardloot; native Kaufkarte | nicht umgesetzt | zurückgestellt · Fachplan (Finanz) | – |
| [HANDEL-07](ideenregister/REGISTER.md#handel-07) | Preis-/Planner-Belegpaket P1a–e/P1g, Rabattsperre mit geprüftem Betrag, pay ohne Verbliste (E-2), Schlaf nur mit Buchung (E-4) | teilweise | zurückgestellt · Nutzer | Belegpaket; Rabattsperre fällt heute durch übereinstimmendes agreed_cp; Status P1a–e/P1g und P9 nach .183 nicht dokumentiert; nur bei Handelsreibung in User21 |
| [HANDEL-08](ideenregister/REGISTER.md#handel-08) | Handwerk/Crafting aus Trophäen und Materialien | nicht umgesetzt | beschlossen · Nutzer (Forschung G, 30.11.2026) | nur als spätere Erweiterung erwähnt, kein Fachplan W6 als langfristige Wirtschaftsrichtung: Materialien/Trophäen später für glaubwürdige freiwillige Anfertigung/Dienste. Keine konkrete Craftingmechanik freigegeben. Freiwillige Anfertigung mit Materialverbrauch, Preis, Zeit und Übergabe; keine Grindvorgabe.; Eigene Fachplanung G/E nach tatsächlicher Kaufkraft; keine verpflichtende Geldsenke. |
| [HANDEL-09](ideenregister/REGISTER.md#handel-09) | Wirtschaftsrahmen D+: einheitlicher Rangfaktor, Sortiment nach Ort, seltene Spitzenstücke, freiwillige Senken | nicht umgesetzt | beschlossen · Nutzer (Forschung E, 30.11.2026) | W1/W2/W4/W5/W6: konsistente Rangrichtwerte, ortsabhängiges Sortiment, glaubwürdig seltene Spitzenware, freiwillige Dienste/Lernen/Anfertigung/Zugang und Materialverwendung; etwa ×2,5 als Orientierung bis B.; Vor D-Freigabe Wirtschaftsfachplan auf Basis natürlicher E-Kaufkraft; W6 mit G, weitere Belohnungen mit D/E; A/S gesondert. |
| [HANDEL-10](ideenregister/REGISTER.md#handel-10) | Zusage zur Gildengebühr: Gebührenkarte im HUD oder Lesart von Zustimmung und Übergabe mit genau dem Gebührenbetrag | nicht umgesetzt | zur Entscheidung · Reviewer (Claude, Mechanik-Naturtest 10.12.2026) | Empfehlung des Berichts: eine Gebührenkarte „Registrierung bezahlen (20 Gold)“, sobald die Gebühr genannt ist oder eine Annahme an der Mitgliedschaft scheitert (strukturierte Bestätigung im Sinn von ENT-425, kein neuer Leser). Alternative: N9 B für die kanonische Gildengebühr lockern. |
| [HANDEL-11](ideenregister/REGISTER.md#handel-11) | Preiswächter „kein höherer Preis in derselben Begegnung“: eine Regel „dieselbe Ware“ | nicht umgesetzt | zur Entscheidung · Reviewer (Claude, Mechanik-Naturtest 10.12.2026) | Vorschlag: verschieden, wenn beide Seiten je ein eigenes Schlüsselwort tragen. Risiko: Eine beschreibende Zusatzangabe könnte eine verbotene Erhöhung durchlassen; vor einer Umsetzung natürlich prüfen. |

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
| [UI-03](ideenregister/REGISTER.md#ui-03) | Ereignis- und Systemkarten (Zugkarte, Quest bereit, Clear, Level-up, Tod) | teilweise | beschlossen · Nutzer | eigene Todeskarte CHARACTER DEAD; eigene Karte mit Swipe-Hinweis nicht belegt (ungeprüft im Spiel) |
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
| [UI-28](ideenregister/REGISTER.md#ui-28) | Dunkler, geringfügig durchscheinender Chathintergrund | nicht umgesetzt | gewünscht · Nutzer (spontanes Feedback User23, 02.12.2026) | Gewünschte dunkle Lesefläche mit nur leicht durchscheinenden Hintergrundfarben abstimmen bzw. vorhandene Theme-Einstellung nutzen.; Lesbarkeit erhalten; bestehende SillyTavern-Themesteuerung zuerst nutzen. |
| [UI-29](ideenregister/REGISTER.md#ui-29) | Verständliche Meldung bei Bindungsfehlern zwischen HUD-Auswahl und Worten (HUD-B09) | nicht umgesetzt | zur Entscheidung · Reviewer (Claude, Mechanik-Naturtest 10.12.2026) | Vorschlag: die Meldung nennt Auswahl, Worte und den Ausweg; ändert Texte, die mehrere Tests prüfen. |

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
| [TECH-19](ideenregister/REGISTER.md#tech-19) | Historischen Domain-Regeltext core.19 im Regelabruf kennzeichnen | nicht umgesetzt | beschlossen · Nutzer (Forschung J, 30.11.2026) | rules_text core.19 (Core v1.21 #19) liegt im BM25-Index für #system-Fragen (context.js ruleParagraphs) und beschreibt nicht geltende Domainzahlen.; Spätere beauftragte Wartung, kein Patch jetzt. |
| [TECH-20](ideenregister/REGISTER.md#tech-20) | F1 – gemeinsamer inkrementeller Revisionsdienst | teilweise | beschlossen · Nutzer (Forschung F, 30.11.2026) | Ein inkrementeller Fingerabdruck je Nachricht, gemeinsamer Dienst für die vier Ganzchat-Pfade, kanonische Berechnung möglichst einmal. Unveränderten Präfix und Änderungen an beliebigen alten Nachrichten, Swipes und Records sicher erkennen.; Verify gegen bisherige Funktionen, In-place-Änderungen, asynchrone Antworten, parallele Schreiber, Hosttests; F1/F2 zusammen planen. |
| [TECH-21](ideenregister/REGISTER.md#tech-21) | F2 – verifizierte Persistenz und rekonstruierbare historische Anzeigen | teilweise | beschlossen · Nutzer (Forschung F, 30.11.2026) | F12-2: weniger Klone und Signaturen je Speicherung sowie effizienter Integritätsnachweis bei unverändertem Schutz. K1-Wiederaufnahme, K2-Einzeleffekt und eine etwaige Diagnosekürzung sind gesondert zu beurteilen.; F1/F2 gemeinsam planen; echte ST-Speicherrennen, Fehler und Reload/Swipe/Edit/Regenerate; Hostmessung bei 1.000/2.500/5.000 Nachrichten. Getrennte Ablage nur bei verbleibendem nachgewiesenem Bedarf und gesonderter Entscheidung. |
| [TECH-22](ideenregister/REGISTER.md#tech-22) | F3 – kontrollierte Extractor-Ausgabekürzung | nicht umgesetzt | beschlossen · Nutzer (Forschung F, 30.11.2026) | Räumungs-quest.ready gezielt vermeiden; Zählverträge mit alternative und erzählte Ziele schützen. Nullfelder und situative Vokabulare separat prüfen; keine pauschale Streichung historisch abgelehnter Deltas.; Gegenprobe auf aktuellem Produktstand, bezahlter semantischer A/B erst mit gesonderter Budgetfreigabe; Party- und Namenskorrekturen berücksichtigen. |
| [TECH-23](ideenregister/REGISTER.md#tech-23) | F4 – gestaffelte universelle Invarianten- und Langzeitprüfung | teilweise | beschlossen · Nutzer (Forschung F, 30.11.2026) | Stufe 3 (Langzeit- und Auditwerkzeuge, Generator als modellbasierter Test) und Tatschlüssel; offene Prüfbefunde OPEN_M6 (Kampfschnappschuss gegen Bogen) und M6 allgemein (35 von 861 Löschpunkten ganz, aber ungültig); Band gleich Linie (S6) nicht untersucht.; Mutationstests und echte Revisionsschutzfälle ergänzen; schnelle Suite getrennt von vollständigen langen Läufen; keine Laufzeitabhängigkeit oder Langzeitprüfung pro Spielzug. |
| [TECH-24](ideenregister/REGISTER.md#tech-24) | F5 – situationsbezogenes Kontext- und Katalogbudget | teilweise | beschlossen · Nutzer (Forschung F, 30.11.2026) | Host- und Gesamtpromptmessung je Rolle mit World Info, Ausgabe- und Reasoningreserve sowie ein echter 5.000er-Lauf; Providergrenze verifizieren (ENT-343); Entscheidungsbedarf Regelkontingent gegen GEAR MARKET, C-F2-B als Diagnose oder Kappe, PRESENT-Startwert, kompakter Extractor-Markt.; Aktuelle C-0/.279-Basis messen, Langläufe 1.000/2.500 Nachrichten und geeignete 5.000-Stichproben; F5-Ziel ≤10 % verworfener relevanter Begleiter-/Kontinuitätsabschnitte als Planungsprüfmaß, keine Pflichtangabe verdrängt. |
| [TECH-25](ideenregister/REGISTER.md#tech-25) | F6 – inkrementeller autoritativer Fold | nicht umgesetzt | beschlossen · Nutzer (Forschung F, 30.11.2026) | Autoritativen Pfad aus geprüften, abgeleiteten Stützpunkten fortsetzen; bei Zweifel vollständiger Fold. Keine persistente zweite Wahrheit.; Nach F1, verlässlicher Invalidierung und Messung verbleibenden Nutzens; M2/Verify gegen Voll-Fold, periodische Vollprüfung, Reload/Swipe/Edit/Regenerate. |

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
| [UI-I7](ideenregister/REGISTER.md#ui-i7) | Optionale Hintergrundmusik und Umgebungsgeräusche | Atmosphärische, abschaltbare lokale Audiowiedergabe, ggf. nach bestätigter Szene oder Kampf; getrennt vom bereits implementierten Hintergrundbildsystem. | umgesetzt |
| [UI-I8](ideenregister/REGISTER.md#ui-i8) | Inventarsuche und Filter | Gegenstände auch in langen Kampagnen schnell finden, z. B. nach Kategorie, Name oder Auftragsbezug; baut auf E7 auf. | nicht umgesetzt |

## Umgesetzter Besitzstand

Vollständig umgesetzte historische Ideen (Einzelheiten im Register):

- **WELT:** [WELT-01](ideenregister/REGISTER.md#welt-01) PULSE: ein deterministisches Ereignisfenster je geeignetem Zug · [WELT-02](ideenregister/REGISTER.md#welt-02) ROAD AHEAD als Reiserahmen des PULSE-Fensters, Reisehalt · [WELT-03](ideenregister/REGISTER.md#welt-03) Gefahr bei Rast und Warten außerhalb sicherer Unterkunft · [WELT-06](ideenregister/REGISTER.md#welt-06) Story Sifting: einzelner Anschlusshinweis aus echten Events · [WELT-09](ideenregister/REGISTER.md#welt-09) Orts- und Bewegungsflexibilität (Reiseabsicht, Bewegungsarten, Suche, Ortsbuch) · [WELT-11](ideenregister/REGISTER.md#welt-11) Vorsicht beim Rasten: Wache und geschütztes Lager · [WELT-19](ideenregister/REGISTER.md#welt-19) PULSE-Fenster an passende Weltbelege binden (Vorschattung) · [WELT-20](ideenregister/REGISTER.md#welt-20) PULSE-Vielfalt innerhalb der Arten und weiches Motivgedächtnis · [WELT-23](ideenregister/REGISTER.md#welt-23) Organische Ortskenntnis getrennt vom Weltbestand (Startwissen)
- **NPC:** [NPC-02](ideenregister/REGISTER.md#npc-02) Stabile NPC-Identität, Wiederbegegnung und Rollenwissen · [NPC-03](ideenregister/REGISTER.md#npc-03) Absprachen und Persönlichkeitsanker (E2-B/E3) · [NPC-13](ideenregister/REGISTER.md#npc-13) Kartenhygiene: persönliche Momente, Begleiterzeilen, Rollen- und Treffpunktschutz · [NPC-14](ideenregister/REGISTER.md#npc-14) Gemeinsame Geschichte als deterministische Kartenzeile · [NPC-15](ideenregister/REGISTER.md#npc-15) Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl
- **PARTY:** [PARTY-01](ideenregister/REGISTER.md#party-01) Dauerhafte Party, gemeinsamer Kampf, Teilung · [PARTY-03](ideenregister/REGISTER.md#party-03) Mehrfacheinladung in einem Zug
- **KAMPF:** [KAMPF-01](ideenregister/REGISTER.md#kampf-01) Haupt- und Nebenaktion je Zug inkl. Charge-Extraband und NPC-Taktik · [KAMPF-09](ideenregister/REGISTER.md#kampf-09) Gegnerinitiative, First Strike, Tier- vs. Intelligenzverhalten · [KAMPF-16](ideenregister/REGISTER.md#kampf-16) Schleichprobe ohne eigene kooperierende Begleiter als Beobachter · [KAMPF-17](ideenregister/REGISTER.md#kampf-17) Zusammengehörige Gegnergruppe über mehrere Distanzbänder; Zielwahl sichtbarer Nichtkämpfer
- **MON:** [MON-02](ideenregister/REGISTER.md#mon-02) Besondere Belohnung Elite/Guardian/Boss (Bossloot V1) · [MON-03](ideenregister/REGISTER.md#mon-03) Lootqualität, automatische Beute, Sammelverkauf, Wertbereiche
- **PROG:** [PROG-03](ideenregister/REGISTER.md#prog-03) Rang-/Qualitätskalibrierung der Ausrüstung (F/E) · [PROG-04](ideenregister/REGISTER.md#prog-04) Organische Skills, Klassen, Passive und Evolution
- **QUEST:** [QUEST-07](ideenregister/REGISTER.md#quest-07) Dungeon-Cull-Credit mit Ortsbezug · [QUEST-08](ideenregister/REGISTER.md#quest-08) Gildenboard-Grundsystem (Erfüllbarkeit, Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard) · [QUEST-11](ideenregister/REGISTER.md#quest-11) Living-Dungeon-Grundstruktur (System-Dungeon, Gate, Ebenen, Rangwarnung, sichere Rückwege) · [QUEST-13](ideenregister/REGISTER.md#quest-13) Vordefinierter Teilerfolg, Fehlschlag und Gildenbeförderung
- **PLAN:** [PLAN-04](ideenregister/REGISTER.md#plan-04) Agency-Regel in der tatsächlich verwendeten Character Description
- **UI:** [UI-01](ideenregister/REGISTER.md#ui-01) Lesbares HUD, Kampf- und Skillanzeige, aktive Aufträge, Designsystem · [UI-02](ideenregister/REGISTER.md#ui-02) Weltabgleich-/Speicherstatus mit Vortippen · [UI-04](ideenregister/REGISTER.md#ui-04) Ziel- und Fokuszeile · [UI-06](ideenregister/REGISTER.md#ui-06) Schematische Dungeonkarte · [UI-07](ideenregister/REGISTER.md#ui-07) Aktionsbereich, Entwürfe, typisierte Züge, Systemaktionen · [UI-19](ideenregister/REGISTER.md#ui-19) Hintergrundbilder je Ort · [UI-I7](ideenregister/REGISTER.md#ui-i7) Optionale Hintergrundmusik und Umgebungsgeräusche
- **TECH:** [TECH-04](ideenregister/REGISTER.md#tech-04) Explorative Architekturvergleiche (Gen4, Resolver, Craft, dynamischer GM) · [TECH-07](ideenregister/REGISTER.md#tech-07) Provider-Caching A/B · [TECH-14](ideenregister/REGISTER.md#tech-14) Architektur- und Gerüstgrundsätze (bindender Zustand, Endzustände, Fakten vs. Behauptungen, Spielerwissen) · [TECH-18](ideenregister/REGISTER.md#tech-18) Lesart seltener Hashziehungen absichern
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
| [ENT-99](ideenregister/REGISTER.md#ent-99) | Verteilte Begegnungen + optionales Bossgefolge | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-100](ideenregister/REGISTER.md#ent-100) | Neue anspruchsvollere Etagen/Dungeons für die obere Ranghälfte | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-101](ideenregister/REGISTER.md#ent-101) | Bestehende F1- und E2-Dungeons erhalten | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-102](ideenregister/REGISTER.md#ent-102) | Moderate Zahlenentwicklung plus qualitative Rangschwellen D–S | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-103](ideenregister/REGISTER.md#ent-103) | Waffenprogression etwa ×1,4 als langfristige Orientierung | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-104](ideenregister/REGISTER.md#ent-104) | Bedeutsame Taten aufzeichnen, Klassenwirkung später entscheiden | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-105](ideenregister/REGISTER.md#ent-105) | Meisterschaftstempo zunächst beobachten | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-106](ideenregister/REGISTER.md#ent-106) | Später außergewöhnliche individuelle Gruppenleistungen anerkennen | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-107](ideenregister/REGISTER.md#ent-107) | Plausible rangpassende Ausrüstung neu materialisierter E-NPCs | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-108](ideenregister/REGISTER.md#ent-108) | Weitere Begleiterentwicklung nach C-/E-Erfahrung entscheiden | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-109](ideenregister/REGISTER.md#ent-109) | Wirtschaftsrahmen W1/W2/W4/W5/W6 kombinieren | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-110](ideenregister/REGISTER.md#ent-110) | Einkommensdelle F→E erst nach natürlichem E-Spiel entscheiden | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-111](ideenregister/REGISTER.md#ent-111) | Questlevel von Dungeonaufträgen aus festem Etagenprofil ableiten | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-112](ideenregister/REGISTER.md#ent-112) | Wirtschaftlicher Rangfaktor etwa ×2,5 als spätere Orientierung | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-113](ideenregister/REGISTER.md#ent-113) | R-A für neue Questfamilien, alternative Belohnungen später | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-114](ideenregister/REGISTER.md#ent-114) | Optionale vordefinierte Teilstufe: 50 % Geld und 50 % Quest-XP | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-115](ideenregister/REGISTER.md#ent-115) | Gewöhnliche Gegenstandsbelohnungen im Vertragsrang, zunächst höchstens fine | festgelegt | Nutzer (Forschung E, 30.11.2026) | gilt |
| [ENT-116](ideenregister/REGISTER.md#ent-116) | First Strike für beide Seiten abgeschafft | festgelegt | Nutzer (User21-Fortsetzung R2-05, 30.11.2026) | gilt |
| [ENT-117](ideenregister/REGISTER.md#ent-117) | Variabler Boardplatz: Ersatzjagd ohne zusätzlichen Aufruf | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-118](ideenregister/REGISTER.md#ent-118) | Questanker als reservierte Identität | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-119](ideenregister/REGISTER.md#ent-119) | Organisch erweiterbares Suchgebiet | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-120](ideenregister/REGISTER.md#ent-120) | Aufgabe und Teilabrechnung getrennt | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-121](ideenregister/REGISTER.md#ent-121) | Teilabrechnung nach angenommener Partnervergütung | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-122](ideenregister/REGISTER.md#ent-122) | Suchziel auch ohne bekannten Namen | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-123](ideenregister/REGISTER.md#ent-123) | Leistungsschlüssel mit konkretem Beleg und Leistungsbezug | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-124](ideenregister/REGISTER.md#ent-124) | Zunächst keine Gegenstandsbelohnung bei Teilabschluss | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-125](ideenregister/REGISTER.md#ent-125) | Enginegeprüfte und frei ausgestaltete Teilziele | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-126](ideenregister/REGISTER.md#ent-126) | Ermittlungen zuerst verankert, langfristig auch offen | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-127](ideenregister/REGISTER.md#ent-127) | Gewaltfreie Lösungen nur bei passenden Vertragszielen | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-128](ideenregister/REGISTER.md#ent-128) | Alte Liefer- und Eskortepfade erst nach Bewährung prüfen | festgelegt | Nutzer (Fachplan D, 30.11.2026) | gilt |
| [ENT-129](ideenregister/REGISTER.md#ent-129) | Zuschauer an tatsächlich belebten offenen Stadtorten | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-130](ideenregister/REGISTER.md#ent-130) | Alaric kann ausdrücklich selbst Wache halten | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-131](ideenregister/REGISTER.md#ent-131) | Tatsächlich genutzter Wetterschutz bei Rast | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-132](ideenregister/REGISTER.md#ent-132) | Gerüchte aus allen plausiblen Wissensquellen | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-133](ideenregister/REGISTER.md#ent-133) | Offene Stadtorte über gespeichertes Merkmal klassifizieren | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-134](ideenregister/REGISTER.md#ent-134) | Mechanische PULSE-Grundlage vor Ereignisausbau separat abnehmen | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-135](ideenregister/REGISTER.md#ent-135) | Gildenwissen mit nachvollziehbarer öffentlicher oder direkter Quelle | festgelegt | Nutzer (Fachplan B, 30.11.2026) | gilt |
| [ENT-136](ideenregister/REGISTER.md#ent-136) | Soziale Begegnung und belegte Persönlichkeitsentwicklung | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-137](ideenregister/REGISTER.md#ent-137) | Situationsabhängiges soziales Kontextbudget | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-138](ideenregister/REGISTER.md#ent-138) | Gemeinsame Kampferlebnisse und belegte kritische Zustände | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-139](ideenregister/REGISTER.md#ent-139) | Absichten im bestehenden Thread-Katalog | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-140](ideenregister/REGISTER.md#ent-140) | Abwesende Begleiter bei Relevanz kompakt erinnern | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-141](ideenregister/REGISTER.md#ent-141) | Gezielte Erinnerungskorrektur erst bei natürlichem Bedarf | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-142](ideenregister/REGISTER.md#ent-142) | Gemeinsame B/C-Hinweissperre nach Belegversion | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-143](ideenregister/REGISTER.md#ent-143) | Dauerfeindschaft und tatsächliche Gewaltfreigabe getrennt prüfen | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-144](ideenregister/REGISTER.md#ent-144) | Dauerhafte Rolle inhaltlich von Tätigkeit und Erfahrung trennen | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-145](ideenregister/REGISTER.md#ent-145) | Haltungsnotizen als datierte Perspektiven mit Geschichte | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-146](ideenregister/REGISTER.md#ent-146) | Erneute Einladung nur bei einladungsrelevanter Veränderung | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-147](ideenregister/REGISTER.md#ent-147) | Bekannte persönliche Informationen für den Spieler zugänglich halten | festgelegt | Nutzer (Fachplan C, 30.11.2026) | gilt |
| [ENT-148](ideenregister/REGISTER.md#ent-148) | Weltverankerte mechanisch wertvolle Besonderheiten | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-149](ideenregister/REGISTER.md#ent-149) | Weltanker v1 plus Narratorführung und Inhalt | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-150](ideenregister/REGISTER.md#ent-150) | Seltene außergewöhnliche Individuen in Populationen | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-151](ideenregister/REGISTER.md#ent-151) | Individuelle Dungeonmerkmale und neue Dungeons | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-152](ideenregister/REGISTER.md#ent-152) | Unikatmerkmale unter bestehenden gemeinsamen Effektgrenzen | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-153](ideenregister/REGISTER.md#ent-153) | Freiwillige Anfertigung durch Handwerker | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-154](ideenregister/REGISTER.md#ent-154) | Meister und besondere Lernquellen | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-155](ideenregister/REGISTER.md#ent-155) | Siedlungseigenart vor Händlerfahrplänen und Kalender | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-156](ideenregister/REGISTER.md#ent-156) | Persönliche Vorhaben und sichtbare Lebensbilanz | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-157](ideenregister/REGISTER.md#ent-157) | Besondere Taten aus tatsächlichen Leistungen ohne Challenge-Bonus | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-158](ideenregister/REGISTER.md#ent-158) | Bossbeute zunächst natürlich beobachten | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-159](ideenregister/REGISTER.md#ent-159) | Feste Legenden mit historischen Spuren | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-160](ideenregister/REGISTER.md#ent-160) | Forschung G vollständig und kollisionsfrei im Register erhalten | festgelegt | Nutzer (Forschung G, 30.11.2026) | gilt |
| [ENT-161](ideenregister/REGISTER.md#ent-161) | Seltenheit per Dürreschutz/Pity, Neu-Würfeln, Echtzeit-Events, Belohnungsmultiplikator für freiwillige Erschwernis | verworfen | Reviewer (Claude, Forschung G, 30.11.2026) | gilt |
| [ENT-162](ideenregister/REGISTER.md#ent-162) | Obere Etagen zunächst in neuen eigenständigen Dungeons | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-163](ideenregister/REGISTER.md#ent-163) | Schwere Körperpläne zunächst als Wächter oder Einzelgegner | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-164](ideenregister/REGISTER.md#ent-164) | Dungeons mit mehreren realistischen Spielweisen kalibrieren | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-165](ideenregister/REGISTER.md#ent-165) | Erste obere Etagen überwiegend mit ein bis zwei Gegnern pro Abschnitt | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-166](ideenregister/REGISTER.md#ent-166) | Kandidatenprofil vor schwierigeren Folgeetagen | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-167](ideenregister/REGISTER.md#ent-167) | Gelegentlich zunächst passendes Nahkampfgefolge beim Boss | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-168](ideenregister/REGISTER.md#ent-168) | Tränke und defensive Fähigkeiten natürlich beobachten | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-169](ideenregister/REGISTER.md#ent-169) | Feste Questreferenz W3-a aus unterer Bossgrenze | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-170](ideenregister/REGISTER.md#ent-170) | Rangpassende E-NPC-Erstausrüstung mit kalibrierbaren Qualitätsgewichten | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-171](ideenregister/REGISTER.md#ent-171) | Klassenwirkung neuer Taten bleibt offen | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-172](ideenregister/REGISTER.md#ent-172) | Einkommensdelle F→E weiter natürlich beobachten | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-173](ideenregister/REGISTER.md#ent-173) | Gemeinsame E/G-Architektur für Wirtschaft, Lernen und besondere Inhalte | festgelegt | Nutzer (Fachplan E, 30.11.2026) | gilt |
| [ENT-174](ideenregister/REGISTER.md#ent-174) | Ein gemeinsamer Ankerbestand für D und G | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-175](ideenregister/REGISTER.md#ent-175) | Erste Weltanker handgeschrieben | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-176](ideenregister/REGISTER.md#ent-176) | Begrenzter erster Inhaltsumfang als Orientierung | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-177](ideenregister/REGISTER.md#ent-177) | Aktive, räumlich passende Umlandsuche | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-178](ideenregister/REGISTER.md#ent-178) | Erste besondere Fundstätten bis superior | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-179](ideenregister/REGISTER.md#ent-179) | Unikatmerkmalsbudget nach tatsächlicher Herkunft | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-180](ideenregister/REGISTER.md#ent-180) | Wertabhängiger Unikat-Wertrahmen statt fixer Aufschläge | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-181](ideenregister/REGISTER.md#ent-181) | Anfertigung mit belegtem Auftragszustand und tatsächlichem Ausfall | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-182](ideenregister/REGISTER.md#ent-182) | Individuelle Meisterbedingungen und freie Zustimmung | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-183](ideenregister/REGISTER.md#ent-183) | Stabile Händlerfahrpläne mit tatsächlich gebuchten Abweichungen | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-184](ideenregister/REGISTER.md#ent-184) | Herkunftsbezogene Fundprüfung später statt pauschaler Common-Grenze | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-185](ideenregister/REGISTER.md#ent-185) | Stabile Eigenarten auch für organisch entstandene Siedlungen | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-186](ideenregister/REGISTER.md#ent-186) | Hybride Zuordnung außergewöhnlicher Populationsindividuen | festgelegt | Nutzer (Fachplan G, 30.11.2026) | gilt |
| [ENT-187](ideenregister/REGISTER.md#ent-187) | Bestehende Machtrangprogression erhalten, obere E-Inhalte zurückstellen | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-188](ideenregister/REGISTER.md#ent-188) | Rastfreiheit zunächst als freiwillige besondere Leistung | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-189](ideenregister/REGISTER.md#ent-189) | Gegnerpositionen aus Szene und tatsächlicher Annäherung | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-190](ideenregister/REGISTER.md#ent-190) | Fernkampfgefolge nach tatsächlicher Schwierigkeit und Ökologie | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-191](ideenregister/REGISTER.md#ent-191) | Startbandannahmen der Simulation von Produktregeln trennen | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-192](ideenregister/REGISTER.md#ent-192) | Individuelles Begleiterwachstum getrennt von Gruppensummen ausweisen | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-193](ideenregister/REGISTER.md#ent-193) | Rangübertritte aus Kampf- und Quest-XP getrennt vollständig erfassen | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-194](ideenregister/REGISTER.md#ent-194) | Gemischte Dungeonbegegnungen am echten Slotpfad abnehmen | festgelegt | Nutzer (E-Kalibrierung V2, 30.11.2026) | gilt |
| [ENT-195](ideenregister/REGISTER.md#ent-195) | Geografiemodell Gerüst und Wachstum | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-196](ideenregister/REGISTER.md#ent-196) | Organische Kenntnis der Startlandschaft | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-197](ideenregister/REGISTER.md#ent-197) | Nord- und Südrand offenlassen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-198](ideenregister/REGISTER.md#ent-198) | Lokale Gewässer | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-199](ideenregister/REGISTER.md#ent-199) | Wegstufen W0–W5 | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-200](ideenregister/REGISTER.md#ent-200) | Eigenart aller acht Inhaltssiedlungen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-201](ideenregister/REGISTER.md#ent-201) | Katalog organischer Siedlungen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-202](ideenregister/REGISTER.md#ent-202) | Einzeln bestätigte natürliche Kanonkandidaten | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-203](ideenregister/REGISTER.md#ent-203) | Kulturelle Reichsrichtungen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-204](ideenregister/REGISTER.md#ent-204) | Kulturkarten im Lorebook | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-205](ideenregister/REGISTER.md#ent-205) | Kleinere Herrschaften offenlassen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-206](ideenregister/REGISTER.md#ent-206) | Stadttext zu anderen Völkern | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-207](ideenregister/REGISTER.md#ent-207) | Einheitliche Gildensymbole | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-208](ideenregister/REGISTER.md#ent-208) | Eigene Wochentagsnamen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-209](ideenregister/REGISTER.md#ent-209) | Intelligente Monster: Lore zuerst | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-210](ideenregister/REGISTER.md#ent-210) | Sapienzformen der Monsterreiche | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-211](ideenregister/REGISTER.md#ent-211) | Kobolde als eigenes Volk im Dominion | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-212](ideenregister/REGISTER.md#ent-212) | Gildenaufträge gegen Angehörige von Monsterreichen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-213](ideenregister/REGISTER.md#ent-213) | Erste neue obere F-Dungeons | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-214](ideenregister/REGISTER.md#ent-214) | Dauerhaftes gewaltfreies Dungeonende zurückstellen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-215](ideenregister/REGISTER.md#ent-215) | Einstiegsdungeons unverändert | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-216](ideenregister/REGISTER.md#ent-216) | Legenden zuerst als Überlieferungen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-217](ideenregister/REGISTER.md#ent-217) | Erste Legenden L0–L3 | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-218](ideenregister/REGISTER.md#ent-218) | Registervorschlag Forschung I übernehmen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-219](ideenregister/REGISTER.md#ent-219) | Weltgerüst und Wissensgrenzen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-220](ideenregister/REGISTER.md#ent-220) | Flexible Wegstufen ohne Pflichtzüge | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-221](ideenregister/REGISTER.md#ent-221) | Eine Siedlungsarchitektur G-K2 | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-222](ideenregister/REGISTER.md#ent-222) | Sapienz und mechanische Autorität | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-223](ideenregister/REGISTER.md#ent-223) | Drei Zugänge als Gestaltungsheuristik | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-224](ideenregister/REGISTER.md#ent-224) | Legendenwahrheit und einmalige Funde verankern | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-225](ideenregister/REGISTER.md#ent-225) | E-Kalibrierung und Slotarchitektur | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-226](ideenregister/REGISTER.md#ent-226) | Lore und Kontext gegen Forschung F prüfen | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-227](ideenregister/REGISTER.md#ent-227) | Prompt-Hygiene ohne Vertragsverlust | festgelegt | Nutzer (Forschung I, 30.11.2026) | gilt |
| [ENT-228](ideenregister/REGISTER.md#ent-228) | Drei-Achsen-Rangarchitektur | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-229](ideenregister/REGISTER.md#ent-229) | Erste qualitative D-Familien | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-230](ideenregister/REGISTER.md#ent-230) | Eigenrang von Hindernissen und Proben | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-231](ideenregister/REGISTER.md#ent-231) | Kreaturenwahrnehmung nach Profil und Rang | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-232](ideenregister/REGISTER.md#ent-232) | Affordanzmatrix für Nichtkampf | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-233](ideenregister/REGISTER.md#ent-233) | Wirkungsspezifische Kontrollschwellen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-234](ideenregister/REGISTER.md#ent-234) | Domain als Gesetzesfeld ohne Rangunterdrückung | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-235](ideenregister/REGISTER.md#ent-235) | Domain und Klassenmerkmal koexistieren | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-236](ideenregister/REGISTER.md#ent-236) | Organische D-Klassenentwicklung | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-237](ideenregister/REGISTER.md#ent-237) | Taten als mögliche spätere Entwicklungsbelege | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-238](ideenregister/REGISTER.md#ent-238) | Erste Gegnersignaturen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-239](ideenregister/REGISTER.md#ent-239) | Tiergefährten und Beschwörungen zurückstellen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-240](ideenregister/REGISTER.md#ent-240) | Unikatbudget nach Herkunft und Rang | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-241](ideenregister/REGISTER.md#ent-241) | Historischen Domain-Regeltext kennzeichnen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-242](ideenregister/REGISTER.md#ent-242) | Vier Passive auch ab B als Planungsrichtung | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-243](ideenregister/REGISTER.md#ent-243) | S-Rang zunächst Welt-NPC-Ebene | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-244](ideenregister/REGISTER.md#ent-244) | Rangprofile als Leitbilder | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-245](ideenregister/REGISTER.md#ent-245) | Weltproben ohne PC-Skalierung | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-246](ideenregister/REGISTER.md#ent-246) | Allgemeine Kampfbausteine nicht künstlich an D binden | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-247](ideenregister/REGISTER.md#ent-247) | Echte Encounterpfade vor Balanceentscheidungen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-248](ideenregister/REGISTER.md#ent-248) | Schutz und Ressourcen ohne kostenlose Zyklen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-249](ideenregister/REGISTER.md#ent-249) | Wirkungsschwellen statt Rangimmunität | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-250](ideenregister/REGISTER.md#ent-250) | Domains erhalten Handlungsmöglichkeiten | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-251](ideenregister/REGISTER.md#ent-251) | Tatenbuch und Klassenwirkung trennen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-252](ideenregister/REGISTER.md#ent-252) | Kontextkosten nach Forschung F | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-253](ideenregister/REGISTER.md#ent-253) | Sapienz und Kampfprofil nach Forschung I trennen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-254](ideenregister/REGISTER.md#ent-254) | S-Entwicklung bleibt grundsätzlich offen | festgelegt | Nutzer (Forschung J, 30.11.2026) | gilt |
| [ENT-255](ideenregister/REGISTER.md#ent-255) | Universelle numerische Rangunterdrückung in Domains (core.19) und feste Freischaltleiter je Rang | verworfen | Reviewer (Claude, Forschung J, 30.11.2026) | gilt |
| [ENT-256](ideenregister/REGISTER.md#ent-256) | Narrator-Streaming als persönliche Einstellung | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-257](ideenregister/REGISTER.md#ent-257) | Cachefähige Providerroute kontrolliert vergleichen | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-258](ideenregister/REGISTER.md#ent-258) | 5.000 Nachrichten als technische Zielgröße | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-259](ideenregister/REGISTER.md#ent-259) | Historische Anzeigen kompakt speichern und rekonstruieren | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-260](ideenregister/REGISTER.md#ent-260) | Extractor-A/B nach gesonderter Budgetfreigabe | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-261](ideenregister/REGISTER.md#ent-261) | Situatives Kontextbudget und feste Anweisungen trennen | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-262](ideenregister/REGISTER.md#ent-262) | Eventlog und Fold als einzige mechanische Wahrheit | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-263](ideenregister/REGISTER.md#ent-263) | Offline-CPU und tatsächliche Hostwartezeit trennen | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-264](ideenregister/REGISTER.md#ent-264) | Revisions- und Persistenzschutz vollständig erhalten | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-265](ideenregister/REGISTER.md#ent-265) | Historische Anzeigen bei Bedarf rekonstruieren | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-266](ideenregister/REGISTER.md#ent-266) | Situationsabhängige Kontextpriorisierung | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-267](ideenregister/REGISTER.md#ent-267) | Katalogauswahl ohne Wissens- oder Handlungsverlust | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-268](ideenregister/REGISTER.md#ent-268) | Extractor-Kürzungen gegen aktuellen Produktstand prüfen | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-269](ideenregister/REGISTER.md#ent-269) | Gestaffelte Invariantenprüfung | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-270](ideenregister/REGISTER.md#ent-270) | Relevante Langzeitabnahme neuer Inhalte | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-271](ideenregister/REGISTER.md#ent-271) | Langzeitfähigkeit ohne Kampagnenlimit | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-272](ideenregister/REGISTER.md#ent-272) | Gemessene Kosten und semantische Qualität | festgelegt | Nutzer (Forschung F, 30.11.2026) | gilt |
| [ENT-273](ideenregister/REGISTER.md#ent-273) | Zielwahl nach tatsächlicher Reichweite statt Verfolgung eines unerreichbaren letzten Angreifers | festgelegt | Nutzer (.279-Auftrag K3, 30.11.2026) | gilt |
| [ENT-274](ideenregister/REGISTER.md#ent-274) | Nicht buchbare Partyanteile bleiben Gespräch; keine Prozentvergütungsarchitektur | festgelegt | Nutzer (.279-Auftrag K2, 30.11.2026) | gilt |
| [ENT-275](ideenregister/REGISTER.md#ent-275) | Kampflinie im HUD (B breit, D schmal, C Markierung) und Taktik im Aktionsentwurf | festgelegt | Nutzer (.279-Auftrag K4, U4, 30.11.2026) | gilt |
| [ENT-276](ideenregister/REGISTER.md#ent-276) | Namenswissen aus einem Quellenmodell ohne Stellvertreterbelege | festgelegt | Nutzer (.279-Auftrag K1, 30.11.2026) | gilt |
| [ENT-277](ideenregister/REGISTER.md#ent-277) | Größere reichsbezogene Namenspools | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-278](ideenregister/REGISTER.md#ent-278) | Einheitliches Gildenwappen und Plakette | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-279](ideenregister/REGISTER.md#ent-279) | Eigene Wochentage mit Engine-Zeile | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-280](ideenregister/REGISTER.md#ent-280) | Regionen als echte Elternorte | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-281](ideenregister/REGISTER.md#ent-281) | Bestehende Sieben-Tage-Kappe | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-282](ideenregister/REGISTER.md#ent-282) | Kurze Reichskultur und gezielte Teilkulturen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-283](ideenregister/REGISTER.md#ent-283) | Region beim natürlichen Anlass kennenlernen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-284](ideenregister/REGISTER.md#ent-284) | Gemischte deterministische Auswahl neuer Dungeoninhalte | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-285](ideenregister/REGISTER.md#ent-285) | Starterdungeons mechanisch unverändert bei späterer Sapienzarbeit | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-286](ideenregister/REGISTER.md#ent-286) | Stadttext anderer Völker | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-287](ideenregister/REGISTER.md#ent-287) | Alte Lieferbeispiele gemeinsam mit I-P0 bereinigen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-288](ideenregister/REGISTER.md#ent-288) | Gewässernamen der Startregionen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-289](ideenregister/REGISTER.md#ent-289) | Startregionen und sechs Inhaltskanten als Grundlage | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-290](ideenregister/REGISTER.md#ent-290) | Acht Siedlungsentwürfe als G-K2-Grundlage | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-291](ideenregister/REGISTER.md#ent-291) | Legenden L1/L2 zuerst als Überlieferung | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-292](ideenregister/REGISTER.md#ent-292) | Organische Wegkanten zunächst aus direkten Reisen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-293](ideenregister/REGISTER.md#ent-293) | Eng begrenzter vorläufiger Board-Schutz | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-294](ideenregister/REGISTER.md#ent-294) | Wildnis-Reiseuntergrenze mit Wegnetz klären | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-295](ideenregister/REGISTER.md#ent-295) | Gemeinsame gemischte Contentauswahl | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-296](ideenregister/REGISTER.md#ent-296) | Regionshierarchie wahrt Wissen und Erreichbarkeit | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-297](ideenregister/REGISTER.md#ent-297) | Wegwissen braucht legitime Quelle | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-298](ideenregister/REGISTER.md#ent-298) | Flexible Wegstufen ohne Pflichtzüge | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-299](ideenregister/REGISTER.md#ent-299) | Kulturkarten als Tendenzen | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-300](ideenregister/REGISTER.md#ent-300) | Sapienz und Kampfverhalten getrennt | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-301](ideenregister/REGISTER.md#ent-301) | Board-Schutz ohne Speziesimmunität | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-302](ideenregister/REGISTER.md#ent-302) | Kontextkosten einschließlich World Info | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-303](ideenregister/REGISTER.md#ent-303) | Besondere Anker und gewöhnliche Funde unterscheiden | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-304](ideenregister/REGISTER.md#ent-304) | Risikoangemessene Contentabnahme | festgelegt | Nutzer (Fachplan I, 01.12.2026) | gilt |
| [ENT-305](ideenregister/REGISTER.md#ent-305) | Erworbene Questvergütung unabhängig vom Austritt erhalten | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-306](ideenregister/REGISTER.md#ent-306) | Vereinbarte taktische Führung mit eigener Kampfhandlung kombinierbar | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-307](ideenregister/REGISTER.md#ent-307) | Gemeinsame Kampfgeometrie erst nach Klärung der Bewegungsregeln | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-308](ideenregister/REGISTER.md#ent-308) | Flächenangriff: Gegnerziel und räumliches Band unterscheiden | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-309](ideenregister/REGISTER.md#ent-309) | Typisierte Bedeutung und belegte Autorität statt wachsender Wortlisten | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-310](ideenregister/REGISTER.md#ent-310) | Kompakte passive Kampfpositionsübersicht | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-311](ideenregister/REGISTER.md#ent-311) | Ein autoritativer Reiseschritt für Halt und Fortsetzung | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-312](ideenregister/REGISTER.md#ent-312) | Temporäre PULSE-Verborgenheit getrennt von tatsächlicher Verborgenheit | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-313](ideenregister/REGISTER.md#ent-313) | Konsistente Mitreise und Eintrittsgruppe | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-314](ideenregister/REGISTER.md#ent-314) | Gemeinsames Namens- und Sprecherevidenzmodell | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-315](ideenregister/REGISTER.md#ent-315) | Questarbeit, Anspruch und Auszahlung austrittspfadunabhängig | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-316](ideenregister/REGISTER.md#ent-316) | Gute Produktpfade erhalten | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-317](ideenregister/REGISTER.md#ent-317) | Geometrieentscheidung getrennt von UI-Projektion | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-318](ideenregister/REGISTER.md#ent-318) | Strukturelle Fehler vor Content-Ausbau, Wartung gebündelt | festgelegt | Nutzer (Fable-Code-Review, 01.12.2026) | gilt |
| [ENT-319](ideenregister/REGISTER.md#ent-319) | Kontextarchitektur vor großer Persistenzoptimierung | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-320](ideenregister/REGISTER.md#ent-320) | Historische Anzeigen nach Bedarf rekonstruieren | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-321](ideenregister/REGISTER.md#ent-321) | Speicheranzahl nur mit gleichwertigem Integritätsnachweis senken | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-322](ideenregister/REGISTER.md#ent-322) | Kontextarchitektur mit messbarem zusätzlichem Budgetspielraum | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-323](ideenregister/REGISTER.md#ent-323) | Bekannte Personen mit legitimer Identitätsbindung auflösen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-324](ideenregister/REGISTER.md#ent-324) | Anlass- und Hinweiszeilen situativ priorisieren | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-325](ideenregister/REGISTER.md#ent-325) | Ausrüstungsmarkt situationsabhängig statt pauschal | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-326](ideenregister/REGISTER.md#ent-326) | Bezahlten Extractor-A/B-Vergleich zurückstellen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-327](ideenregister/REGISTER.md#ent-327) | Fold-Optimierung erst nach gemessenem Restbedarf | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-328](ideenregister/REGISTER.md#ent-328) | Optionaler Audit und gestaffelte Regressionen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-329](ideenregister/REGISTER.md#ent-329) | Mechanischen actionPrefix mit Speicherform abstimmen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-330](ideenregister/REGISTER.md#ent-330) | Geeignete Fallbacks ohne sicheren Browserkontext | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-331](ideenregister/REGISTER.md#ent-331) | Pflichtbudget ist Richtwert, kein Kürzungslimit | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-332](ideenregister/REGISTER.md#ent-332) | Semantisch relevante Kontextinhalte prüfen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-333](ideenregister/REGISTER.md#ent-333) | Identität statt Namensgleichheit | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-334](ideenregister/REGISTER.md#ent-334) | Erreichbarkeit und Wachstum aller Katalogstufen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-335](ideenregister/REGISTER.md#ent-335) | Diagnose- und Originaldaten zunächst erhalten | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-336](ideenregister/REGISTER.md#ent-336) | Historische Rekonstruktion im aktuellen Build absichern | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-337](ideenregister/REGISTER.md#ent-337) | Aktualitätsnachweis vor autoritativer Buchung | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-338](ideenregister/REGISTER.md#ent-338) | Gleichwertiger vollständiger Persistenzbeweis | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-339](ideenregister/REGISTER.md#ent-339) | Speicherform und actionPrefix gemeinsam planen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-340](ideenregister/REGISTER.md#ent-340) | Kleine Bestandskorrekturen ohne Schutzabschwächung | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-341](ideenregister/REGISTER.md#ent-341) | Risikoangemessene Host- und Kontextmessung | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-342](ideenregister/REGISTER.md#ent-342) | Kleine A/B-Messung und absoluter Foldnutzen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-343](ideenregister/REGISTER.md#ent-343) | Provider-Gesamtfenster und Engine-Teilbudget trennen | festgelegt | Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) | gilt |
| [ENT-344](ideenregister/REGISTER.md#ent-344) | Stabile Räumungsaufträge trotz fremder Räumung | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-345](ideenregister/REGISTER.md#ent-345) | Return Stone bleibt persönlich | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-346](ideenregister/REGISTER.md#ent-346) | Bestehende Dungeonbegegnung erneut erreichbar halten | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-347](ideenregister/REGISTER.md#ent-347) | Abgelaufene Dungeonbegegnungen von Siegen trennen | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-348](ideenregister/REGISTER.md#ent-348) | Stabile Identität der tatsächlich gültigen Etageninstanz | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-349](ideenregister/REGISTER.md#ent-349) | Dungeonreise in tatsächlicher Wegreihenfolge | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-350](ideenregister/REGISTER.md#ent-350) | Dauerhafte verdiente Räumungsgutschrift | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-351](ideenregister/REGISTER.md#ent-351) | Weltbestand, Questveröffentlichung und Spielerwissen trennen | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-352](ideenregister/REGISTER.md#ent-352) | Mechanisch notwendige Begegnungsreferenzen in F5 schützen | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-353](ideenregister/REGISTER.md#ent-353) | Mechanische Historie bewahren und Wartung bündeln | festgelegt | Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) | gilt |
| [ENT-354](ideenregister/REGISTER.md#ent-354) | Unabhängige Handelspositionen und ausdrücklich vereinbarte Pakete | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-355](ideenregister/REGISTER.md#ent-355) | Handel mit Begleitern aus tatsächlich persönlichem Besitz | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-356](ideenregister/REGISTER.md#ent-356) | Lernziele aufgeben und gleichwertige Quellen anerkennen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-357](ideenregister/REGISTER.md#ent-357) | Attributpunkte nur außerhalb aktiven Kampfes verteilen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-358](ideenregister/REGISTER.md#ent-358) | Bedingte Gegenstandsbenutzung an tatsächlichen Erwerb binden | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-359](ideenregister/REGISTER.md#ent-359) | Eindeutige Geldbeträge korrekt in ganze Kupfermünzen umrechnen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-360](ideenregister/REGISTER.md#ent-360) | Gemeinsame Handelsgrenze für Auswahl, Paket, Menge und Bestand | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-361](ideenregister/REGISTER.md#ent-361) | Ausdrückliche Preisgrenzen niemals still verlieren | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-362](ideenregister/REGISTER.md#ent-362) | Munition pro tatsächlichem Besitzer einheitlich zählen und verbrauchen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-363](ideenregister/REGISTER.md#ent-363) | Gegenstände auf erreichbaren Leichen regulär aufnehmen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-364](ideenregister/REGISTER.md#ent-364) | Ausrüstungsprofil über alle tatsächlichen Besitzpfade erhalten | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-365](ideenregister/REGISTER.md#ent-365) | Typisierte Zahlungsevidenz und tatsächliche Quelle verbinden | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-366](ideenregister/REGISTER.md#ent-366) | Stapelanzeige und Zusammenführung nur bei mechanischer Gleichwertigkeit | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-367](ideenregister/REGISTER.md#ent-367) | Aktuellen Revisionspfad auf stille Absolutwertfehler prüfen | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-368](ideenregister/REGISTER.md#ent-368) | Bestehende Systemaktionsgrenzen, Legacy-Schutz und Balance erhalten | festgelegt | Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) | gilt |
| [ENT-369](ideenregister/REGISTER.md#ent-369) | Intelligente Gegner dürfen gefährliche Fernkämpfer gezielt verfolgen | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-370](ideenregister/REGISTER.md#ent-370) | Sprint als allgemeine Ganzzugaktion über zwei legale Distanzbänder | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-371](ideenregister/REGISTER.md#ent-371) | Nahkampfbindung, Abfangen und Gelegenheitsangriffe vorerst nicht einführen | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-372](ideenregister/REGISTER.md#ent-372) | Bestehende Fluchtregel und Fluchtmalus unverändert lassen | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-373](ideenregister/REGISTER.md#ent-373) | Gleiche Waffenwertetabelle für Spieler und NPCs | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-374](ideenregister/REGISTER.md#ent-374) | Unspezifizierte Erstwaffe eines Abenteurers rangpassend ausstatten | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-375](ideenregister/REGISTER.md#ent-375) | Auch ehemalige Abenteurer bei Erstausstattung rangpassend ausstatten | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-376](ideenregister/REGISTER.md#ent-376) | Händlerangebote je Begegnung verbindlich halten | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-377](ideenregister/REGISTER.md#ent-377) | Geeigneten Anfängerauftrag nur auf dem Startbrett garantieren | festgelegt | Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) | gilt |
| [ENT-378](ideenregister/REGISTER.md#ent-378) | Mehrere Namensvettern explizit durch distinct_from ausschließen | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-379](ideenregister/REGISTER.md#ent-379) | Gleichnamige Gegenstände und Geschenke anhand vorhandener Belege unterscheiden | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-380](ideenregister/REGISTER.md#ent-380) | Startstadt einmalig kompakt vorstellen | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-381](ideenregister/REGISTER.md#ent-381) | Sprint in vorhandener Solo- und Gruppenkampfgeometrie | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-382](ideenregister/REGISTER.md#ent-382) | Taktisch intelligente Kreaturen in der Zielwahl berücksichtigen | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-383](ideenregister/REGISTER.md#ent-383) | Persönlichkeitsentwicklung von Händlerbegegnung trennen | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-384](ideenregister/REGISTER.md#ent-384) | Startbrettgarantie durch tatsächlich gültigen Ersatzpfad absichern | festgelegt | Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) | gilt |
| [ENT-385](ideenregister/REGISTER.md#ent-385) | Generische Nebenorte auch bei erneuter Ankunft rotieren | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-386](ideenregister/REGISTER.md#ent-386) | Erzählte Siedlungen aus Dorf- und Kleinstadtmotiven darstellen | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-387](ideenregister/REGISTER.md#ent-387) | Kompakte aufklappbare schwarz-goldene Audioleiste unter der Statusleiste | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-388](ideenregister/REGISTER.md#ent-388) | Lagerfeuer und Regen bei tatsächlich belegter Situation automatisch hören | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-389](ideenregister/REGISTER.md#ent-389) | Revisionsstabile Motivrotation aus bestätigten Szenen und Reiseabschnitten | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-390](ideenregister/REGISTER.md#ent-390) | Bücherladen-, Friedhofs- und Moormotive kosmetisch automatisch erschließen | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-391](ideenregister/REGISTER.md#ent-391) | Veraltete Medienladevorgänge und Audiowechsel sicher entwerten | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-392](ideenregister/REGISTER.md#ent-392) | Dynamic-Audio-Konflikte auch während laufender Wiedergabe erkennen | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-393](ideenregister/REGISTER.md#ent-393) | Lokale Medieninstallation und Entfernung mit Besitznachweis absichern | festgelegt | Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) | gilt |
| [ENT-394](ideenregister/REGISTER.md#ent-394) | Abnahmestrategie nach Änderungsart mit Testprofilen | festgelegt | Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) | gilt |
| [ENT-395](ideenregister/REGISTER.md#ent-395) | Rollierende aktive Replay-Referenz statt wachsender Abnahmekette | festgelegt | Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) | gilt |
| [ENT-396](ideenregister/REGISTER.md#ent-396) | Eine fortlaufend gepflegte Standardkampagne statt neuer Vollkampagne je Build | festgelegt | Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) | gilt |
| [ENT-397](ideenregister/REGISTER.md#ent-397) | Genau drei dauerhafte Branches; Archiv-Tag vor jeder Branchlöschung | festgelegt | Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) | gilt |
| [ENT-398](ideenregister/REGISTER.md#ent-398) | Keine GitHub Actions für Routineprüfungen | festgelegt | Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) | gilt |
| [ENT-399](ideenregister/REGISTER.md#ent-399) | Gasthaus über belegten Wirt nur kosmetisch erkennen | festgelegt | Nutzer (Restkorrekturauftrag IMM .283 nach dem GPT-Diffreview, 02.12.2026) | gilt |
| [ENT-400](ideenregister/REGISTER.md#ent-400) | Offene Händlersuche erlaubt einen passenden erzählten Ladeneintritt | festgelegt | Nutzer (Klarstellung nach dem User24-Gegenreview, 03.12.2026) | gilt |
| [ENT-401](ideenregister/REGISTER.md#ent-401) | Ausdrücklich begrenzten Weg bei lokaler Händlersuche vorerst beobachten | festgelegt | Nutzer (nach dem User24-Fixreview, 03.12.2026) | gilt |
| [ENT-402](ideenregister/REGISTER.md#ent-402) | Offene Bewegungsautorität mit verbindlichen Ausnahmen als Produktregel | festgelegt | Nutzer (Auftrag .286 nach dem GPT-Gegenreview OPT §15, 05.12.2026) | gilt |
| [ENT-403](ideenregister/REGISTER.md#ent-403) | Kontinuitätsregeln der Reise ohne Schalter: A1 eng, A3, A4, G1, B3, Q1, „let's“, JSON-Ausgleich, D1, D2 | festgelegt | Implementierer im Nutzerauftrag .286 (übertragene fachliche Entscheidung, 05.12.2026); GPT-Gegenreview .286 einschließlich Restprüfung abgeschlossen | gilt |
| [ENT-404](ideenregister/REGISTER.md#ent-404) | Kein Raumwechsel ohne seinen Schritt (W1) und kein Ortsname aus dem Berichtskopf (B2) | verworfen | Implementierer im Nutzerauftrag .286 (W1 nach GPT §15.2, B2 nach unabhängiger Codeprüfung, 05.12.2026) | gilt |
| [ENT-405](ideenregister/REGISTER.md#ent-405) | Inventartor am aufgelösten Objekt; Wahrnehmung als Engine-Schritt | festgelegt | Implementierer im Nutzerauftrag .286 (GPT-OPT-05, 05.12.2026) | gilt |
| [ENT-406](ideenregister/REGISTER.md#ent-406) | Gildenbrett beim gewährten Weg zur Halle als Weltbestand; ehrlicher Brettzustand für den Erzähler (QUEST-06) | festgelegt | Nutzer (Auftrag .287 nach User26-Review, Claude-Gegenreview §8.5 Fragen 1–3 und GPT-Gegenreview GPT-U26-01–04, 07.12.2026; GPT-Restreview GPT-287-01) | gilt |
| [ENT-407](ideenregister/REGISTER.md#ent-407) | Eine Ortsbeziehung „wo er ist“: offener Grund um ihn ist seine Szene; Weg zu einem Zeichen der eigenen Szene ohne arrive | festgelegt | Nutzer (Auftrag .287, Claude-Gegenreview §8.5 Fragen 4 und 6, GPT-Gegenreview GPT-U26-05/07, 07.12.2026) | gilt |
| [ENT-408](ideenregister/REGISTER.md#ent-408) | Jagdsuche: ab dem ersten Versuch nur das Gesuchte, mit eigener Zeit, nach vergangener Zeit wiederholbar; statische Suche bleibt gesperrt (Patch 6) | festgelegt | Nutzer (Auftrag .287, GPT-Gegenreview GPT-U26-06 statt Claude-Vorschlag S2, 07.12.2026; GPT-Restreview GPT-287-02/03) | gilt |
| [ENT-409](ideenregister/REGISTER.md#ent-409) | Neue Architektur: Engine für Mechanik, Narrator für Szenen; Weltgedächtnis und fehlertoleranter Spielfluss | festgelegt | Nutzer (Architekturdiskussion und ausdrückliche Dokumentationsentscheidung, 08.12.2026) | gilt |
| [ENT-410](ideenregister/REGISTER.md#ent-410) | Dauerhafte Orte und etablierte NPCs; gewöhnliche lokale Standpunkte bleiben Narration | festgelegt | Nutzer (Konkretisierung des Weltgedächtnisses und gewöhnlicher Jagd, 08.12.2026) | gilt |
| [ENT-411](ideenregister/REGISTER.md#ent-411) | Architekturfachplan §13 als Grundlage der Umstrukturierung freigegeben | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-412](ideenregister/REGISTER.md#ent-412) | Offene und gekoppelte Reisen im Hybridmodell | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-413](ideenregister/REGISTER.md#ent-413) | Gegenangebot bei nicht darstellbarem Gebot; institutionelle Gebühren vereinfachen | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-414](ideenregister/REGISTER.md#ent-414) | Kreaturen standardmäßig ausgewachsen; ausdrücklich erzählte Jungtiere erhalten | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-415](ideenregister/REGISTER.md#ent-415) | Gezielter Test-Rückbau und Kanonbereinigung erst nach erfolgreicher Umsetzung | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-416](ideenregister/REGISTER.md#ent-416) | Testmodell und Budget später; großer Atlas nach Architekturabnahme | festgelegt | Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) | gilt |
| [ENT-417](ideenregister/REGISTER.md#ent-417) | Einheitswährung Gold und kreative Angebote im gemeinsamen Handels-HUD | festgelegt | Nutzer (Wirtschaftsdiskussion zum Architekturfachplan, 08.12.2026) | gilt |
| [ENT-418](ideenregister/REGISTER.md#ent-418) | Jagd: Kreaturenfamilie statt wortgleicher Art; Lebensphase gemäß Extractorangabe (N1 B, N2 A, T10) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-419](ideenregister/REGISTER.md#ent-419) | Jagd: stärkere Tiere oberhalb des Stufenfensters zählen bei allgemeinen Aufträgen (N3 B) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-420](ideenregister/REGISTER.md#ent-420) | Jagd: allgemeine Säuberung im ganzen Umland bzw. Wildgebiet, besondere Aufträge am bezeichneten Ziel (N4 B) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-421](ideenregister/REGISTER.md#ent-421) | Kampf: ausdrücklich gewählte zulässige Annäherung ausführen, unerreichbaren Angriff zurückstellen; Annäherung auch vor Kampfbeginn im HUD (N5 B) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-422](ideenregister/REGISTER.md#ent-422) | Besitz: Gebrauch an Ort und Stelle ohne Besitzwechsel; Werkzeug wird nicht verbraucht (N6 A, T8) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-423](ideenregister/REGISTER.md#ent-423) | Reise: Standardankunft der Engine auch an neuen GO-Zielen (N7 A, ursprüngliche Claude-Variante) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-424](ideenregister/REGISTER.md#ent-424) | Reise: flache Reisezeit 15/60 Minuten und feste Routenzeiten bleiben (N8 A); Gebietsvergleich korrigieren | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-425](ideenregister/REGISTER.md#ent-425) | Geld: strukturierte Bestätigung statt weiterer Phrasenregeln bei tatsächlich offener Zustimmung (N9 B) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-426](ideenregister/REGISTER.md#ent-426) | Test: tatsächliche HUD-Nutzung in kostenlosen Browserproben und künftigen natürlichen Läufen (N10 B) | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |
| [ENT-427](ideenregister/REGISTER.md#ent-427) | Gezielte Mechanikentwicklungsrunde nach dem Naturtest auf K14 freigegeben | festgelegt | Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) | gilt |

## Historische Quellen

Die Forschung H hat alle historischen Listen gegen .276 abgeglichen und ist abgeschlossen; ihre Berichte bleiben unveränderte Belege: [INV](recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md) · [REG](recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) · [HIS](recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) · [Konsolidierung](recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md).
Frühere Fassungen dieser Datei: [Katalog bis 30.11.2026](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [verdichteter 141-Punkte-Index, Einzelpunkte nie im Repository](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md). Grundsätzlich ausgeschlossene Auswüchse: [Kanon §10](02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse).
