# Avereth .276 – Forschung E: Nutzerentscheidungen nach unabhängigem GPT-Gegenreview

**30.11.2026 · bestätigt durch den Nutzer · fachliche Zielentscheidungen, keine Produktimplementierung, keine D+-Freigabe.** Forschungsbasis `.276` (`d2a4ba58`). Die laufende .277-Etappe K1–K4 und User22 bleiben getrennt. Produktkanon 02, Roadmap und aktuell geltende F/E-Werte bleiben unverändert. Laufender Status ausschließlich im [zentralen Register](../ideenregister/REGISTER.md).

[Forschung E: Abschlussbericht](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Belege 01–08, Simulationen und Rohdaten](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/README.md) · [Forschung B](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Forschung C](AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Forschung D](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md).

## Bestätigung des Nutzers (Wortlaut)

> Meine Designentscheidungen zu Forschung E:
> E-D1: A – Verteilte Begegnungen + optionales Bossgefolge
> E-D2: A – Neue anspruchsvollere Etagen/Dungeons
> E-D3: A – Unverändert erhalten
> E-R1: A – Moderate Zahlen + qualitative Rangschwellen
> E-R2: A – Etwa ×1,4 als Orientierung
> E-K1: A – Aufzeichnen, Wirkung später entscheiden
> E-K2: A – Beobachten
> E-K3: B – Später außergewöhnliche individuelle Gruppenleistungen anerkennen
> E-N1: A – Plausibel rangpassend
> E-N2: A – Nach C-/E-Erfahrung entscheiden
> E-W1: A – W1/W2/W4/W5/W6 kombinieren
> E-W2: C – Erst nach natürlichem E-Spiel entscheiden
> E-W3: A – Aus festem Etagenprofil ableiten
> E-W4: A – ×2,5 als spätere Orientierung
> E-B1: A – R-A mit späteren alternativen Belohnungen
> E-B2: A – 50 % Geld / 50 % XP
> E-B3: A – Vertragsrang, zunächst höchstens fine
> Übernehme auch die zugehörigen GPT-Präzisierungen und dokumentiere die Entscheidungen im zentralen Register auf main. Noch keine Produktimplementierung und keine D+-Freigabe.

<a name="gegenreview"></a>

## Gegenreview, Evidenzgrenzen und zusätzliche Schutzfälle

GPT prüfte vollständigen Hauptbericht, ausgewählte Belege, zentrale Simulationsskripte (`sim276lib.mjs`, Dungeon-, Grow-, Rank-, Sensitivity- und Wirtschaftsmodelle), ausgewählte Rohdaten, tatsächliche User21-Events und relevante Produktfunktionen (`progression.js`, `combat.js`, `derived.js`, `npcgen.js`, `living.js`, `items.js`, `guild.js`, `feats.js`, `skill_growth.js`, `rules.json`) statisch. Keine Wiederholung der umfangreichen Offline-Simulationen oder vollständige unabhängige externe Quellenprüfung. Kein natürlicher persönlicher E-Lauf; User08–21 verschiedene Builds, nur Mage; E-Fixtures keine natürliche E-Abnahme. Keine Aussagen zu tatsächlicher D–S-Bewährung.

- Enginekampfmechanik wird benutzt; Expeditionsablauf, Gegneraufstellung, Slotziehungen, Rast/PULSE, PC-Politik und Wachstum sind Simulation bzw. teilweise nachgebildet. M1 ist aussagekräftige Richtung; neue obere Ranghälfte mit genau einem Gefolgsmann nicht direkt simuliert. M2 ändert auch Gegnerzahl; kein universeller Ausschluss starker Einzelgegner. Fokus-Test variiert PC-Zielpriorität, nicht koordinierte Gegnerfokussierung. Gruppenräumquote keine Unverwundbarkeit (einzelne Begleiterverluste, End-HP primär PC/erfolgreiche Läufe). Rast/Trank teilweise gemeinsam variiert. Kein direkter First-Strike-A/B-Nachweis; .277 K4 ändert Eröffnung und Gruppenbindung, echter Ambush, Fallen und Gelände nicht vollständig simuliert.
- Mehr Gegner bewirken auch mehr XP, Beute, PP-Gelegenheiten und Aufstiege. Experiment V (L1-Mage, Glimmerdeep, erfolgreiche Expeditionen mit Wachstum): M0 durchschnittlich L6,0 / 1778,5 Kampf-XP / 1,42 Rasten, M1 L7,25 / 2600,5 XP / 2,55 Rasten. Der Grow-Modus bildet Levelwachstum nur angenähert ab, nicht den vollständigen fortlaufenden PC-/individuellen Begleiter-/Ausrüstungs-/Proficiency-Pfad. Keine Kompensationskürzung beschlossener XP. Später Rast und Trank separat prüfen, Aufstiege, Beute, Verluste und zusätzlichen Modellaufwand messen.
- Natürliche Skilldaten korrigiert: User21-Fortsetzung M67 und M73: Basic Attack P2 (am Ende 22 PP), Flame Lance P2 (15 PP). Zwei PC-Beförderungen zusätzlich zu der für frühere persönliche Läufe berichteten User15-Beförderung. Kein natürlicher Evolutionsbeleg. Bei durchgehend 18 PP und 50/75/100 PP je Beförderung P5 frühestens nach 12/17/23 qualifizierten Kämpfen pro Skill; 11/17/22 sind gerundete Werte. Kombinationsdurchbruch in .276-Code belegt: PROG-07 auf teilweise korrigiert, kein allgemeines Synergiesystem.
- Rare: ≥50%-Schadensregel in fightFeats gilt für persönliche Gegnerleistung, keine ausdrückliche Solo-Pflicht. E-K3 beschließt spätere individuelle Gruppenbelege als Ziel, keine sofortige Anerkennung oder Änderung classQuality().
- Wirtschaft: Szenarien mit angenommenen Verkäufen, theoretischer Beuteaufteilung und Bossloot-Erwartungswerten sind keine gemessenen Netto-Münzen. D+-Preis-/Waffenfortschreibung Orientierung, keine Pflichtformel. F/E-Besitzstand und gebuchte Preise nicht ändern. Questlevel aus stabilem Etagenprofil statt zufälliger Bossstufe; keine Spoiler.
- Neue Questfamilien: R-A als Startpunkt, keine starre Nichtkampf-XP-Benachteiligung und kein automatischer Mehrlohn je Baustein. 34–68 % nur Vergleich mit drei gleichstufigen Normalgegnern; Questtyp/Vergütung an ausgeschriebenem Ziel ausrichten. Bei L5 ergibt Produktformel mit Rundung vor ×5 beispielsweise 565 minor, 750 standard, 1125 dangerous XP; Jagdbeispiel 750+900=1650. T1 als anfänglicher Standard, N3/N7/N12/N14 bleiben; keine neue Klassenwirkung aus N9.

## Verbindliche Auslegung der Nutzerentscheidungen

<a name="e-d1"></a>

### E-D1-A – Verteilte Begegnungen + optionales Bossgefolge

Neue anspruchsvollere Etagen nach M1-Grundrichtung: mehr artgerechte, sinnvoll über Abschnitte verteilte Begegnungen, gelegentlich ein passender Gefolgsmann beim Boss (abgeschwächtes M5). Kein Pflichtgefolge, keine universelle Raum-/Kampffolge. Starker angemessen entwickelter Solist soll mit vernünftiger Vorbereitung, Rast und Ressourcenmanagement bewältigen können; geeignete Gruppe aus 3–4 vergleichsweise leicht. Kein pauschaler Bossbuff, keine PC-/Party-Skalierung und keine Änderung der Dungeon-PULSE-Chance. M2 nur als getestete Variante wenig wirksam; M3/M5/M6 belasten Rogue und E-Solisten. Konkrete neue obere Etage mit genau einem Gefolgsmann nicht direkt simuliert. Erst auf abgenommenem .277+-Kampfstand mit regulärer Initiative, gemeinsamer Gruppenbindung, tatsächlichem Ambush und realistischem Level-/PP-/Ausrüstungswachstum für alle Klassen kalibrieren. Mehr Gegner erhöhen auch XP, Beute und Modellaufrufe; vorhandene XP-Regeln bleiben, kein kompensatorischer Nerf. Simulationsquoten und Rasten/Tränke sind Orientierung, keine festgeschriebenen Zahlen.

Register: [ENT-99](../ideenregister/REGISTER.md#ent-99) · [PROG-11](../ideenregister/REGISTER.md#prog-11) · [QUEST-04](../ideenregister/REGISTER.md#quest-04) · [MON-04](../ideenregister/REGISTER.md#mon-04) · [KAMPF-04](../ideenregister/REGISTER.md#kampf-04) · [KAMPF-11](../ideenregister/REGISTER.md#kampf-11) · [ENT-59](../ideenregister/REGISTER.md#ent-59).

<a name="e-d2"></a>

### E-D2-A – Neue anspruchsvollere Etagen/Dungeons für die obere Ranghälfte

Zusätzliche statische Weltinhalte für starke F-Abenteurer (Orientierung L10–14) und später obere E-Bandhälfte (L25–29), eigene fest etablierte Etagen-/Populationsprofile statt globaler Anhebung von role_spans. Neue Etagen oder Dungeons, keine Pflichtfolge. Gebiet, Ökologie und Individuen bestimmen Schwierigkeit, nicht PC-Level, Party oder Entfernung. Kein neuer starrer Levelzugangsriegel; bestehende Gate-/Kapazitäts-/Zugangsregeln und glaubwürdige Gefahrenhinweise bleiben. Konkrete Spannen, Anzahl, Verteilung, Boss-/Guardian-Gestaltung erst im Fachplan; D+ nicht freigegeben.

Register: [ENT-100](../ideenregister/REGISTER.md#ent-100) · [PROG-11](../ideenregister/REGISTER.md#prog-11) · [QUEST-04](../ideenregister/REGISTER.md#quest-04) · [PROG-01](../ideenregister/REGISTER.md#prog-01).

<a name="e-d3"></a>

### E-D3-A – Bestehende F1- und E2-Dungeons erhalten

Bestehende Etagen/Schwierigkeit, etablierte Gegnerprofile, Slot-/Zyklusidentitäten und Welthierarchie nicht global auf M1 umstellen. Einstiegsinhalte für neue Charaktere und freiwillige Herausforderungen erhalten. Allgemeine K4-Kampfkorrekturen aus .277 bleiben getrennt wirksam; keine Forderung nach exakt identischen simulierten Kampfergebnissen über verschiedene Produktregeln. Neue anspruchsvollere Varianten als eigener Weltinhalt; kein neuer PULSE- oder Balancepatch jetzt.

Register: [ENT-101](../ideenregister/REGISTER.md#ent-101) · [QUEST-04](../ideenregister/REGISTER.md#quest-04) · [PROG-11](../ideenregister/REGISTER.md#prog-11) · [ENT-33](../ideenregister/REGISTER.md#ent-33).

<a name="e-r1"></a>

### E-R1-A – Moderate Zahlenentwicklung plus qualitative Rangschwellen D–S

Modell R2 als langfristige Designrichtung: moderater numerischer Unterbau, qualitative Spezialisierung und neue nachvollziehbare mechanische Möglichkeiten statt ausschließlich größerer Zahlen. F Grundlagen, E Spezialisierung, D mögliche Vertiefung, C herausragende Techniken/regionale Bedeutung, B mögliche Half-Divine-Entwicklung gemäß Lore, A/S außergewöhnliche Seltenheit/Weltwirkung sind Leitbilder, keine festen Freischaltlisten oder Klassenbäume. Keine universelle geometrische Rangmacht (R1); begrenzte größere quantitative Sprünge ab B (R3) später ergebnisoffen prüfen. Keine endgültigen D–S-Formeln, Signatur-/Domänenregeln, B+-Slotzahl oder Freigabe weiterer Ränge. Ausreichende natürliche E-Erfahrung und gesonderte Nutzerentscheidung vor D.

Register: [ENT-102](../ideenregister/REGISTER.md#ent-102) · [PROG-02](../ideenregister/REGISTER.md#prog-02) · [PROG-14](../ideenregister/REGISTER.md#prog-14) · [KAMPF-04](../ideenregister/REGISTER.md#kampf-04).

<a name="e-r2"></a>

### E-R2-A – Waffenprogression etwa ×1,4 als langfristige Orientierung

Geltende F/E-Tabellen erhalten; ungefähr 1,4-facher Waffenwert je weiterem Rang als rechnerische Planungsrichtung, keine jetzt anzuwendende globale Formel oder verbindliche D–S-Tabelle. Vor jeder D-Freigabe explizite D-Tabelle pro Familie/Qualität mit konsistenten Werten und Preisen, inklusive Prüfung von Rüstung, Schild, Beute, Profilauflösung und Handel. Kein generischer Rückfall unter E; gespeicherte Einzelstücke und Angebote bleiben. A/S-Besonderheiten und qualitative Rangwirkung gesondert kalibrieren. Keine automatische Aufwertung.

Register: [ENT-103](../ideenregister/REGISTER.md#ent-103) · [PROG-13](../ideenregister/REGISTER.md#prog-13) · [PROG-03](../ideenregister/REGISTER.md#prog-03) · [PROG-02](../ideenregister/REGISTER.md#prog-02) · [HANDEL-09](../ideenregister/REGISTER.md#handel-09).

<a name="e-k1"></a>

### E-K1-A – Bedeutsame Taten aufzeichnen, Klassenwirkung später entscheiden

N9 bleibt: neue bedeutsame Abenteuerleistungen mit stabilem Tatschlüssel und tatsächlichem Beleg einmal aufzeichnen, zunächst ohne neue Wirkung auf classQuality(). Geeignete spätere Kandidaten: außergewöhnliche Solo-Etage/Erstbezwingung, persönlicher Sieg über erheblich Stärkere, außergewöhnliche Überlebens-, Schutz-, Erkenntnis-, Rettungs- oder Erkundungsleistung. Keine bloßen Kill-/Auftrags-/Tageszähler oder Pflichtlisten. Bestehende Feats und Normal-/Rare-Freigabe unverändert. Konkrete D+/Rare-/Legendary-Wirkung und Abstufungen erst nach natürlicher E-Erfahrung und neuer Entscheidung.

Register: [ENT-104](../ideenregister/REGISTER.md#ent-104) · [PROG-08](../ideenregister/REGISTER.md#prog-08) · [PROG-04](../ideenregister/REGISTER.md#prog-04) · [ENT-81](../ideenregister/REGISTER.md#ent-81).

<a name="e-k2"></a>

### E-K2-A – Meisterschaftstempo zunächst beobachten

PP, Affinitäten, Kampfqualifikation, Kosten, Beförderungsbedarf und Evolution unverändert. Levelanstieg in beobachteten F-Läufen schneller als Skill-Meisterschaft; keine natürliche Evolution belegt. Bei 18 PP je qualifiziertem Kampf benötigen vier Beförderungen à 50/75/100 PP mindestens 12/17/23 qualifizierte Kämpfe desselben Skills (mit Übertrag). Letzte User21-Fortsetzung: Basic Attack P2/22 PP, Flame Lance P2/15 PP, zusätzlich zur früher berichteten User15-Beförderung. Längere natürliche F→E-Kampagne mit tatsächlicher Skillnutzung, Lernangeboten, PP und Rank-Evolution beobachten; erst bei belegtem Missverhältnis neu entscheiden. Kein XP-/PP-Eingriff.

Register: [ENT-105](../ideenregister/REGISTER.md#ent-105) · [PROG-04](../ideenregister/REGISTER.md#prog-04) · [PROG-01](../ideenregister/REGISTER.md#prog-01) · [PROG-07](../ideenregister/REGISTER.md#prog-07) · [ENT-48](../ideenregister/REGISTER.md#ent-48).

<a name="e-k3"></a>

### E-K3-B – Später außergewöhnliche individuelle Gruppenleistungen anerkennen

Langfristig neben persönlichen offensiven Leistungen auch außergewöhnliche individuelle Schutz-, Kontroll-, Rettungs- oder taktische Beiträge in Gruppen anerkennen können, sofern mechanisch überprüfbar. Die bestehende persönliche Schadensregel ≥50 % bei gegnerbezogenen Feats und bisherige E-Klassenregeln bleiben bis zu gesonderter Entscheidung unverändert; keine ausdrückliche Solo-Pflicht und keine pauschale Senkung des Schwellenwerts. Kein Rare-/Legendary-Credit allein aus Anwesenheit, gemeinsamem Bosssieg oder Prosa. Individuelle kausale Beiträge, Gefahr, Einmaligkeit und nachweisbare Wirkung später klären. Keine neue Klassenwirkung aus N9 jetzt.

Register: [ENT-106](../ideenregister/REGISTER.md#ent-106) · [PROG-08](../ideenregister/REGISTER.md#prog-08) · [PROG-04](../ideenregister/REGISTER.md#prog-04) · [KAMPF-04](../ideenregister/REGISTER.md#kampf-04) · [ENT-81](../ideenregister/REGISTER.md#ent-81).

<a name="e-n1"></a>

### E-N1-A – Plausible rangpassende Ausrüstung neu materialisierter E-NPCs

Kleiner späterer Konsistenzpunkt: neu materialisierte E-Abenteurer können zu Herkunft, Tätigkeit und Ausstattung passende E-Ausrüstung erhalten statt stets F-Vorlagenwerte. Kein Anspruch jedes E-NPC auf E-Gear; arme, ehemalige oder nicht aktiv kämpfende Personen können F-/gewöhnliche Gegenstände besitzen. Kampfstärke, Beruf, Vermögen und Besitz getrennt. Gültige konkrete Profile/IDs, bekannte NPC-Ausrüstung, Besitz, Einwilligung, Preise und Herkunft erhalten. Materialisierung, Partybeitritt, Wiederkehr, Reload und Revision dürfen keine wiederholte Beute-/Aufwertungserzeugung bewirken. Kein PC-Scaling.

Register: [ENT-107](../ideenregister/REGISTER.md#ent-107) · [PARTY-07](../ideenregister/REGISTER.md#party-07) · [PARTY-05](../ideenregister/REGISTER.md#party-05) · [PROG-10](../ideenregister/REGISTER.md#prog-10) · [PROG-03](../ideenregister/REGISTER.md#prog-03).

<a name="e-n2"></a>

### E-N2-A – Weitere Begleiterentwicklung nach C-/E-Erfahrung entscheiden

Individuelle XP/PP, Attributverteilung, Ausrüstung, Autonomie und tatsächliche Ansprüche beibehalten. Weitere mechanische Lern-/Signatur-/Rank-Evolutionen, Rare+-Entwicklung, Ausrüstungskäufe aus eigenen Mitteln und langfristige Entwicklung erst auf Basis natürlicher C-/E-Erfahrung gesondert planen. Soziale Anliegen und Entscheidungskontext gemäß PARTY-06 bleiben beschlossen, ersetzen keine Lern-/Kaufbelege. Keine automatische Angleichung an Alaric, kein ungefragter Einsatz seines Geldes.

Register: [ENT-108](../ideenregister/REGISTER.md#ent-108) · [PROG-10](../ideenregister/REGISTER.md#prog-10) · [PARTY-05](../ideenregister/REGISTER.md#party-05) · [PARTY-06](../ideenregister/REGISTER.md#party-06) · [PARTY-07](../ideenregister/REGISTER.md#party-07) · [ENT-97](../ideenregister/REGISTER.md#ent-97) · [ENT-98](../ideenregister/REGISTER.md#ent-98).

<a name="e-w1"></a>

### E-W1-A – Wirtschaftsrahmen W1/W2/W4/W5/W6 kombinieren

Konsistente rangbezogene Richtwerte (W1), orts- und anbietergerechte Sortimente (W2), seltene hochwertige Stücke mit glaubwürdiger Herkunft (W4), freiwillige Ausgaben für Lernen/Anfertigung/Zugang/Dienste (W5), Verwendung von Materialien/Trophäen für spätere Anfertigung (W6). Höherwertige Ware nicht grundsätzlich unverkäuflich: tatsächlich etablierte spezialisierte Händler und glaubwürdige Einzelstücke möglich, keine beliebige Verfügbarkeit. Keine globale Angebot-/Nachfragesimulation, Pflicht-Engine-Shops, Preisdeckel, Zwangssenken/Unterhaltspflicht oder Scaling nach PC-Level/Vermögen. Verbindlicher F-Gear-Preis und variable E-/Verkaufspreise bleiben gemäß Kanon. Konkrete D+-Werte, Crafting, regionale Anbieter, weitere Dienste und Spitzenstücke gesondert planen; A/S-Seltenheit offen.

Register: [ENT-109](../ideenregister/REGISTER.md#ent-109) · [HANDEL-09](../ideenregister/REGISTER.md#handel-09) · [HANDEL-01](../ideenregister/REGISTER.md#handel-01) · [HANDEL-04](../ideenregister/REGISTER.md#handel-04) · [HANDEL-08](../ideenregister/REGISTER.md#handel-08) · [PROG-02](../ideenregister/REGISTER.md#prog-02) · [ENT-36](../ideenregister/REGISTER.md#ent-36).

<a name="e-w2"></a>

### E-W2-C – Einkommensdelle F→E erst nach natürlichem E-Spiel entscheiden

Bestehende Lohnrichtwerte nicht ändern. F L12–14 350–600 cp gegenüber E L15–17 100–200 cp sind belegte Richtwertdifferenz; riskante F-Arbeit darf mehr als einfache E-Arbeit zahlen. Ein dauerhaftes Kaufkraft-/Zugangsproblem ist natürlich unbelegt. Beobachten: tatsächlich wählbare F-/Proven-Aufträge nach Beförderung, Risiko/Anzahl/Weg, Verkaufserlöse, Parteianteile, Lehrer-/Ausrüstungszugang und tatsächliche Ausgaben. A (frühe Proven-Richtung etwa 300–450 cp) bleibt spätere Alternative, nicht freigegeben.

Register: [ENT-110](../ideenregister/REGISTER.md#ent-110) · [PROG-12](../ideenregister/REGISTER.md#prog-12) · [PROG-01](../ideenregister/REGISTER.md#prog-01) · [HANDEL-09](../ideenregister/REGISTER.md#handel-09).

<a name="e-w3"></a>

### E-W3-A – Questlevel von Dungeonaufträgen aus festem Etagenprofil ableiten

Kleine spätere Konsistenzkorrektur: mechanischen Referenzwert einer Räumung aus fest etabliertem Etagenprofil, nicht freier Board-Levelwahl oder zufällig gezogenem exaktem aktuellem Bosslevel ableiten. Questtyp nach tatsächlich belegter und bekanntmachbarer Schwierigkeit. Keine Offenlegung verborgener Gegner/Slots; veröffentlichte Konditionen unveränderlich, Revision konsistent. Lohn innerhalb glaubwürdiger Richtwerte flexibel, Auftraggeber und tatsächliche zusätzliche Arbeit können Unterschiede begründen. Gleiche mechanische Etage soll nicht wegen freier Zahlwahl stark unterschiedliche Quest-XP erzeugen. Kämpfe, XP-Regeln, Etagenprofile, bereits angenommene Verträge, Gate und Beförderung unverändert.

Register: [ENT-111](../ideenregister/REGISTER.md#ent-111) · [QUEST-14](../ideenregister/REGISTER.md#quest-14) · [QUEST-08](../ideenregister/REGISTER.md#quest-08) · [QUEST-04](../ideenregister/REGISTER.md#quest-04) · [PROG-01](../ideenregister/REGISTER.md#prog-01).

<a name="e-w4"></a>

### E-W4-A – Wirtschaftlicher Rangfaktor etwa ×2,5 als spätere Orientierung

Gemeinsame langfristige Rangorientierung für gewöhnliche Löhne, Materialwerte und Ausrüstungspreise (historische Orientierung bis B), um Kaufkraft nicht ungewollt zu entwerten. Kein exakt gleicher Faktor für jedes Material: Seltenheit, Verwendung, tatsächliche Qualität/Herkunft rechtfertigen Unterschiede. Aktuelle F/E-Materialwerte und gespeicherte Preise/Angebote nicht rückwirkend ändern; konkrete Angleichung vor D gesondert mit natürlicher E-Kaufkraft ausarbeiten. Keine Preisdeckelung/Marktverwaltung. A/S-Ökonomie nicht verbindlich hochrechnen. Wirtschaftsmodelle mit angenommenem Verkauf, theoretischer Beuteteilung und erwartetem Bossloot sind Szenarien, kein tatsächliches Münzeinkommen.

Register: [ENT-112](../ideenregister/REGISTER.md#ent-112) · [HANDEL-09](../ideenregister/REGISTER.md#handel-09) · [PROG-02](../ideenregister/REGISTER.md#prog-02) · [PROG-13](../ideenregister/REGISTER.md#prog-13) · [PROG-12](../ideenregister/REGISTER.md#prog-12).

<a name="e-b1"></a>

### E-B1-A – R-A für neue Questfamilien, alternative Belohnungen später

Für Forschung D Phase 1 als Ausgangsmodell R-A: vorhandene Lohnrichtwerte mit plausibler familien-/aufgabenbezogener Orientierung, vorhandene Quest-XP-Formel und Typ nach tatsächlicher Schwierigkeit und belegter Gefahr. Berichtsfaktoren 0,5–1,4 und Beispielwerte sind Kalibrierungsvorschläge, keine starre Familie/Rang-Regel oder feste Geld-/XP-Grenze. Nichtkampf nicht automatisch geringer bewerten: anspruchsvolle Ermittlung/Rettung kann mehr wert sein als gewöhnliche Jagd. 34–68 % gegenüber einer Jagd sind nur Beispiel mit drei gleichstufigen Normalgegnern. Zusätzliche Zielbausteine erzeugen nicht automatisch +0,2 Lohn; wirklicher Aufwand, Risiko und Ziel statt technischer Anzahl. XP-Typ/Vergütung vor Annahme fixieren, spätere Schwierigkeiten ändern Vertrag nicht automatisch. Kampf-XP separat, dieselbe Abenteuerleistung höchstens einmal Abenteuer-XP/Tatenbuch (N7), keine Doppelvergütung. R-C als spätere optionale Ergänzung ab Forschung D Phase 2 (nicht Rang D): tatsächlich gebuchter Lernzugang, Gegenstand, Ortskenntnis oder Kontakt aus nachvollziehbarer Quelle; keine frei erfundenen mechanischen Belohnungen. R-B nicht als starre Weltstundenformel übernehmen.

Register: [ENT-113](../ideenregister/REGISTER.md#ent-113) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [QUEST-03](../ideenregister/REGISTER.md#quest-03) · [QUEST-13](../ideenregister/REGISTER.md#quest-13) · [ENT-79](../ideenregister/REGISTER.md#ent-79) · [ENT-83](../ideenregister/REGISTER.md#ent-83) · [ENT-85](../ideenregister/REGISTER.md#ent-85).

<a name="e-b2"></a>

### E-B2-A – Optionale vordefinierte Teilstufe: 50 % Geld und 50 % Quest-XP

T1 als erster Standard für geeignete Verträge: optional vorab definierte Teilstufe mit 50 % des vereinbarten Geldlohns und 50 % voller Quest-XP; konkrete ganzzahlige Beträge, Rundung und stabile Teilungsreihenfolge im Fachplan eindeutig festlegen. Kein Zwangsteilerfolg. Abrechnung nur nach tatsächlich erreichter Teilbedingung und gewähltem Teilabschluss beziehungsweise nach N3/N12 bei unmöglichem Vollziel; vorher weiter Vollerfüllung versuchen. Kein voller oder anteiliger Beförderungscredit (N14), keine automatische Zahlung, Doppelvergütung oder künstliche Rang-/Geldstrafe. T2/T3 erst bei Bedarf neu entscheiden; historische Verträge unverändert.

Register: [ENT-114](../ideenregister/REGISTER.md#ent-114) · [QUEST-13](../ideenregister/REGISTER.md#quest-13) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [QUEST-08](../ideenregister/REGISTER.md#quest-08) · [PARTY-01](../ideenregister/REGISTER.md#party-01) · [ENT-75](../ideenregister/REGISTER.md#ent-75) · [ENT-84](../ideenregister/REGISTER.md#ent-84) · [ENT-86](../ideenregister/REGISTER.md#ent-86).

<a name="e-b3"></a>

### E-B3-A – Gewöhnliche Gegenstandsbelohnungen im Vertragsrang, zunächst höchstens fine

Für gewöhnliche neue Gildenverträge und erste Einführung: tatsächlicher Gegenstand aus glaubwürdiger Herkunft/Bestand eines berechtigten Auftraggebers, gültiges Engineprofil im Vertragsrang, zunächst höchstens fine. Vorab zugesicherte Kondition, keine freie Erfindung mechanischer Werte oder nachträgliche Aufwertung. Bossloot, vorhandene Beute und garantierter Erstfund bleiben unverändert. Kein dauerhaftes allgemeines Verbot höherwertiger Questbelohnungen: außergewöhnliche seltene Ausnahmen später gesondert fachlich begründen und freigeben, nicht aus gewöhnlichem Board würfeln. Weitere Belohnungsarten und konkrete Werte mit D/E abstimmen.

Register: [ENT-115](../ideenregister/REGISTER.md#ent-115) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [PROG-03](../ideenregister/REGISTER.md#prog-03) · [HANDEL-09](../ideenregister/REGISTER.md#handel-09) · [ENT-83](../ideenregister/REGISTER.md#ent-83).

## Empfohlene Entwicklungsfolge (nicht beauftragt)

1. .277 K1–K4 und unabhängiger Diffreview, danach User22. Kein E-Ausbau in den Patch hineinziehen. Längere natürliche Kampagne bis E wünschenswert, keine vorgeschriebene Testroute oder Pflichtspielstil.
2. E0: natürliche Beobachtung F/E, Warrior-/Rogue-Stärken und E-Wirtschaft, Skill-Evolution, Rare-Pfade und Begleiter. E1 nach gesondertem Auftrag: fixe Etagen-Questreferenz und plausible E-NPC-Erstausrüstung als kleine Konsistenzpunkte.
3. E2: statische neue obere F-/E-Etagen nach verteilten Begegnungen und optionalem artgerechtem Gefolge; tatsächliche Etagen-/Bossprofile am dann abgenommenen Kampfstand kalibrieren. Mit D/G und F-Kosten abstimmen.
4. E3: R-A/T1 für geeignete neue Verträge aus Forschung D, spätere optionale R-C-Belohnungen; nach natürlicher E-Erfahrung Einkommensdelle und Meisterschaftstempo erneut bewerten. Individuelle außergewöhnliche Gruppenleistungen und spätere Klassenwirkung fachlich vorbereiten, nicht freigeben.
5. E4: vor gesonderter D-Freigabe vollständige D-Ausrüstungs-/Preis-/Skill-/Gegner-/Klassenfachplanung, Wirtschaftsrahmen und qualitative Rangentwicklung. B+ (Half-Divine, mögliche qualitative und begrenzte quantitative Sprünge, Passive-Kapazität, Domänen, A/S-Seltenheit) gesondert. Keine festen Buildnummern oder Pflichtzahl persönlicher Tests.

## Spätere Abnahme

Bericht §12 ist Planungsgrundlage, keine bereits beschlossene numerische Zielquote. Zusätzliche Gegenproben: identische fest etablierte Gegner-/Etagenprofile unabhängig vom PC-/Party-Level; alte F1/E2-Etagen nicht global umstellen; .277-Eröffnung/Mehrband-Gruppierung, echter Rogue-Hinterhalt, alle Klassen, Rast-/Trankpolitiken separat, reale Level-/PP-/Loot-Fortschritte, Ressourcen und Verluste aller Gruppenmitglieder; zusätzliche Encounter und Modellaufwand messen. Questlevel/Typ aus Profil ohne Spoiler, stabile Boardkonditionen, frühere Verträge unverändert, Revision/Reload. Neue E-Abenteurer plausibel ausgestattet, arme/andere E-NPCs und bekannte NPCs unverändert, kein mehrfacher Gegenstandsgewinn. N9 ohne classQuality()-Seiteneffekt; kein allgemeiner Rare- oder XP-Nerf. R-A tatsächliche Leistung statt Bausteinzahl, T1 Geld/XP einmalig ohne Beförderung, Partyansprüche und N7-Dedup, plausible Quellen/Qualitäten von Belohnungen. Neue Kampagne und reguläre Suite/gezielte Hosttests/unabhängiger Diffreview je später beauftragtem Ausbau. Keine neuen Providerrequests oder Produktänderung aus dieser Entscheidung.

## Registerpflege

Sieben Sachideen aus Beleg 08 unter PROG-11–14, QUEST-14, HANDEL-09 und PARTY-07 aufgenommen. PROG-07 erhält aufgrund tatsächlich vorhandener Kombinationstechnik den Status teilweise; alle übrigen alten Umsetzungsstände bleiben. Die zwölf C- und alle früheren Entscheidungen bleiben erhalten (nur ergänzende Quellen zu ENT-33 und ENT-59). 17 Entscheidungen ENT-99–ENT-115 entsprechen E-D1…E-B3 in Nutzerreihenfolge. Der bisher zweistellige ENT-Prüfer wird ausschließlich im Dokumentationswerkzeug auf mindestens zwei Stellen erweitert; bestehende IDs, stillgelegte IDs, Aliase und historische Zuordnungen bleiben unverändert. E-Beleg 08 und sein Anwendungsskript sind unveränderte historische Vorschläge und nicht erneut anzuwenden. Kein Kanon-/Produktstandwechsel durch diese Pflege.
