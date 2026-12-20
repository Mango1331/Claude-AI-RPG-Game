# Avereth Engine – aktueller Projektstand

**Verbindlich für Folgeaufträge** · [Pre-Beta bis zur ausdrücklichen Beta-Entscheidung](01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026) · [Gezielte Testauswahl](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · [Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Ausführlicher Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/03_AKTUELLER_PROJEKTSTAND.md)

## Stand 20.12.2026

**GD5 · [Prüfstand und Übergabe](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md) · [418d98af](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7) · [Änderungen gegenüber .326](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91...418d98af5fbfe6df99265c36a1729395a3241df7)**

- Die sechs Fachpläne R, B, D, A, C und E sind auf `experiment/avereth-gd5-integration` in neun Etappen integriert. A0 bleibt auf .326. Die Versionsanzeige der Prüflinie bleibt ebenfalls .326. Stand anhand des Commits unterscheiden.
- [Unabhängige GPT-Gegenreview](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_INTEGRATION_GEGENREVIEW.md) und [Korrekturen 01–05](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md#korrektur-und-endabnahme) zu Antwortschutz, Skillwahl, Aufenthalt, PULSE und Folgeauftrag. ENT-522–529. Auf dem Vorgänger `70b22b3c` bestanden 1.307/1.307 Release-Tests in 188 Dateien und 81/81 Prüfungen der isolierten ST-Kampagne ohne Seitenfehler. Keine Tarifänderung.
- [Gegenreview zum Vorgänger](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_KORREKTUR_GEGENREVIEW.md) und [GD5-K-01/02](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md#anschlusskorrektur-zum-aufenthaltsrecht) auf `418d98af`. Auch lokale Suche und Sammeln beachten den Ladenschluss. Ein Tagesmitarbeiter allein belegt keinen Nachtbetrieb. Engine-Abnahme 1.311/1.311 in 188 Dateien.
- R-A und R-B sind entschieden. Je Rastblock höchstens 24 Stunden, jede neue Nacht mit regulärem PULSE-Fenster. Gilde öffentlich 06–22 Uhr. Nachts gelten belegtes Recht oder tatsächlicher Nachtbetrieb. Der Anschlussfix steht zur unabhängigen Gegenprüfung bereit. Kein Produktmerge, keine Freigabe.

**A0 .326 · Skill-Kompatibilität und Gildenschalter** · [Abnahme und Update](recherche/AVERETH_OPEN_ARCHITECTURE/INTEGRATION_326.md) · [`0f4fcb4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91)

- GPT-325-01 und -02 korrigiert. Ältere Kombinationen und dynamische Weiterentwicklungen bleiben an ihre Waffen gebunden. Mechanische Schalteraktionen erfordern eine verfügbare Person, das öffentliche Brett bleibt frei zugänglich.
- Release **1.278/1.278**, isolierte SillyTavern-Kampagne **81/81**. Ab .325 den Erweiterungsordner vollständig ersetzen.

**A0 .325 · Vertraute Wege in SillyTavern** · [Integration, Prüfberichte, Vergleich und Update](recherche/AVERETH_OPEN_ARCHITECTURE/INTEGRATION_325.md) · [`47d63d4`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/47d63d409a376eb1556a2ee390ffbe676bcb3f84)

- Gewöhnliche, bereits gegangene HUD-Wege können lokal abschließen. „Narrate journey“ gilt für den einzelnen Weg, „Narrate every journey“ dauerhaft. Neue Ziele, PULSE-Ereignisse, Dungeons und frei formulierte Handlungen bleiben erzählt.
- Wiederkehrende Gildenbesuche nutzen das Personal aus .324. E1–E6 und GPT-324-01/02 korrigiert. Kampfprotokoll nach Runden gegliedert, bestehende Aktionsflächen besser lesbar.
- Auf der A0-Teststrecke mit aktiver Kampfbühne in beiden Varianten 12 → 10 simulierte Modellaufrufe. Der Experimentbranch bleibt unverändert.
- Release **1.271/1.271**, ST-Reisevergleich **10/10**, isolierte Standardkampagne **81/81** vor der letzten Verschärfung der Reisebedingungen. Ab .324 den vollständigen Erweiterungsordner ersetzen.

## Stand 19.12.2026

**A0 .324 · Gildenschalter und Runenbuch** · [User39, technische Abnahme und Installation](testrun_10b/user-20261219-170625-323/CODEX_INTEGRATION_324.md) · [`c3c9b1217`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c3c9b12176365211140e4be44145059c14c23066)

- U39-01 und -02 korrigiert. Der Schalter verwendet eine gemeinsame Person für Bühne und Registeraktion. Ein betroffener .323-Spielstand in der Halle kann sich beim nächsten freien Austausch erholen. Das Runenbuch hat eigene Gürtel-, Trage- und Zauberposen.
- GPT-322-01 und -02 korrigiert. Waffenprüfung für Schnitt- und Stichtechniken sowie vor Aktivierung des Skill Stones.
- Release **1251/1251**, isolierte SillyTavern-Kampagne **81/81**. Ab .323 den vollständigen Erweiterungsordner ersetzen. Persönliche Installation unverändert.

**A0 .323 · Figuren- und Skill-Overhaul integriert** · [Abnahme, Galerie und Installation](recherche/AVERETH_FIGUREN_OVERHAUL/INTEGRATION_323.md) · [`cd2985d28`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd2985d28ce861d1434055a5d26a191f50212e6b)

- Nutzerfreigabe für Figurengestaltung, Baukasten und Elite-/Bossvarianten. [FO-GPT-01 und -02](recherche/AVERETH_FIGUREN_OVERHAUL/GPT_GEGENREVIEW.md) korrigiert. Kampf und Heldenatelier teilen die Rezeptlogik für entwickelte Skills. 35 Rangaufstiege und 60 funktionale Entwicklungen mit Kampfbelegen geprüft.
- Release **1.245/1.245**, isolierte SillyTavern-Kampagne **81/81**. Die Galerie zeigt 86 Abläufe. Der Bildausschnitt für die Runenbuchfigur und die Beschriftung der gemischten Gruppe sind im Browser geprüft.
- Ab .322 den Erweiterungsordner vollständig ersetzen. Persönliche Installation unverändert. Keine Änderung an Balance, Modellverträgen oder Medienpaket.

**A0 .322 · Grundlage des Figuren-Overhauls** · [Integration und Abnahme](testrun_10b/user-20261219-100943-320/CODEX_INTEGRATION_322.md) · [`65b5d621`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/65b5d6212d204c3098549ac965643cc2df69a528)

- Blindside, Reedwatch, Bell Ward, Long Measure, Waybinder und Kiln Walker mit sechs neuen Techniken. Alle 97 Paare durch die Erstellung geprüft. Bei neun mehrdeutigen Paaren wartet das System auf die Stilwahl.
- CS-01 bis CS-04 und U38-GPT-321-01 bis -03 bearbeitet. Waffen und Nebenhand gelten auch für Nachfolger, Handbücher und Praxis. Reale Erwerbswege und P5 → E einschließlich kombinierter Angebote geprüft.
- Release **1.238/1.238**, isolierte SillyTavern-Kampagne **81/81**, Chromium-Bühne bei 1440 × 900 und 760 × 900 mit Kauf, Anprobe und Praxis. [Paket und Prüfsumme](testrun_10b/user-20261219-100943-320/CODEX_INTEGRATION_322.md#6-commits-und-update-zip).
- i120 bleibt als Erzähltreue des Modells offen. Persönliche Installation unverändert. Keine Nutzer- oder Beta-Freigabe und keine abschließende Balanceentscheidung.

**A0 .321 · Grundlage der Integration · [U38-Patch](testrun_10b/user-20261219-100943-320/CLAUDE_U38_UMSETZUNG_321.md) · [`76e88463`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/76e8846327036e0fe2ad6332daa7114797ba2dd0)**. Alle U38-Punkte disponiert (i120-Erzähltreue begründet offen):
- Startstile aus den Daten; Rogue Dolch oder Bogen ab Start spielbar.
- Waffenbindung nach Daten und Mechanik, auch für entwickelte Skills; Bogenwachstum ohne PP-Farm.
- Köcher als Anprobe-Platz; lesbare Knöpfe; „X von N“ Pfeile und Verlusthinweis.
- Der erste Angriff weckt nahe Feinde.
- Selbstpraxis wie Rast.
- Stadtmengen und klare Beschaffungsaufträge.

[Mechanik-Anschlusscheck](01_ARBEITSWEISE_GPT_CODEX.md#anschlusscheck) verbindlich. Release 1.209/1.209 auf `b335ad40`, isolierte ST-Kampagne 81/81 auf `76e88463`, Desktop-Browser-Gegenprobe normal/geteilt. Die sechs Codex-Stile und Anschlusskorrekturen folgten mit .322. Persönliche Installation unverändert, keine Freigabe.

**A0 .320 · gezielt geprüfter Usertest-Stand (U38-Grundlage)** · [Munitions-Hotfix](recherche/AVERETH_MUNITION_318/05_GPT_HOTFIX_320.md) · [`b2b42a16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b2b42a164781b8c5340970d1a177d211721b8572). Die drei in der [.319-Gegenreview](recherche/AVERETH_MUNITION_318/04_GPT_KORREKTUR_GEGENREVIEW_319.md) reproduzierten Restfälle G319-01–03 behoben: normale erzählte Pfeile zu 1 Gold, kanonische magische Köcher behalten ihren Effekt, Angriff trotz erhaltener Munition und vollem Köcher. 105/105 Engine- und 4/4 UI-Modelltests; drei neue Regressionstests rot auf .319, grün auf .320. Kein neuer vollständiger Release-/ST-/Browserlauf und kein ZIP. Persönliche Installation unverändert. Nächster Schritt: persönlicher E-Rank-Usertest.

**A0 .319 · [Korrekturen nach Gegenreview](recherche/AVERETH_MUNITION_318/03_CLAUDE_KORREKTUREN_319.md) · [`66a0deec`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/66a0deece3d8e7505f6f1af1c9cfbc84e0c1f973)**. Alle fünf Befunde des [GPT-Gegenreviews](recherche/AVERETH_MUNITION_318/02_GPT_GEGENREVIEW.md) behoben:
- Nachfüllen neben einem Schuss, auch mit Spezialsorten.
- Pfeilwahl auch im Hinterhalt und beim Schuss auf Dinge.
- Beschworene Pfeile auch erzählt unverkäuflich.
- Erzählte Pfeile und Köcher mit Engine-Profil und Richtpreis.
- Frost und Widerhaken halten bis zum eigenen nächsten Zug.

Standardpfeil weiter 1 Gold. Release 1.174/1.174 in 171 Dateien, isolierte ST-Kampagne 80/80 auf `66a0deec`. Persönliche Installation unverändert.

**A0 .318 · [Munition und Köcher](recherche/AVERETH_MUNITION_318/01_UMSETZUNGSBERICHT.md) · [`01a87750`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/01a877507fe7906882a56f63a0aae2167e623f68)**.
- Pfeile mit Rang, Qualität und Effekt (Durchschlag, Frost, Widerhaken) über die bestehende Ausrüstungs-, Handels- und Effektarchitektur; der einfache F-Pfeil bleibt 1 Gold und +0.
- Köcher als Ausrüstung mit Kapazität: im Kampf ist nur der Köcherinhalt griffbereit, Nachfüllen ist eine Nebenaktion. Magische Köcher; ab C ein feiner Pfeil je Spielstunde.
- Pfeilleiste bei Bogenangriffen, Köcher in Inventar und Atelier.
- Nach dem Kampf eine Aktion zum Einsammeln; die Pfeile verfallen beim Verlassen des Ortes.
- Gift nicht umgesetzt (keine Schaden-über-Zeit-Primitive). Keine Modellverträge geändert.
- Release 1.168/1.168 in 170 Dateien, isolierte ST-Kampagne 80/80.
- Persönliche Installation unverändert.

**A0 .317 · [Mechanik-Verknüpfung](recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/05_CLAUDE_UMSETZUNGSBERICHT.md) · [`389631ee`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/389631eef1a153f6bffa7a64bfac5aae1dbf1a50)**. 32 von 33 Audit- und Reviewpunkten (MV, GV, CP) umgesetzt, 1 teilweise. Reise, Kampf, Wachstum, Aufträge und Handel greifen sichtbarer ineinander. Keine Modellverträge geändert. 1.145/1.145 Releaseprüfungen in 168 Dateien und 80/80 Schritte in der isolierten ST-Kampagne auf `dbcd2d11`. Nach dem [GPT-Gegenreview](recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/06_GPT_UMSETZUNG_GEGENREVIEW.md) vier kleine Restkorrekturen mit gezielten Tests; Pfeile zu 1 Gold beim Waffenschmied. Bereit für den nächsten Nutzertest. Persönliche Installation unverändert.

**A0 .316 · [U37-Korrekturen und technische Abnahme](testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md) · [`2449bca04`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2449bca04f95fa7edb65c8144cbcb2e3bf3017f8)**. Testkandidat nach Fährte (ENT-521). Bounty trotz umgangener Wachen, Reaktion vor Initiative, Feldarbeit, Jagd, Waffenwechsel, Rüstung, Entwicklung, Atlas und Handel. 1.111/1.111 Releaseprüfungen in 163 Dateien und 80/80 Schritte in der isolierten ST-Kampagne. Nächster Schritt ist der unabhängige Gegenreview des Abschlussdiffs. Persönliche Installation unverändert.

Der [Claude-Audit](recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/01_CLAUDE_AUDIT.md) und die [GPT-Prüfung des Audits](recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/02_GPT_GEGENREVIEW.md) nennen gesonderte Folgeentscheidungen, unter anderem zu erlernten Waffenskills und gefährlichen Rückwegen. Kein automatischer Folgeauftrag.

**A0 .315 · [Fährte](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/INTEGRATION_315.md) · [`f3717673e`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1)**. Auf Nutzerauftrag nach GPT-Gegenreview für den persönlichen F/E-Spieltest übernommen (ENT-520). Archivpatch 73/73 vor Versions- und Anzeigearbeiten. Gezielte Abnahme 68/68 und Chromium 2/2. [Neue Kampagne im eigenen Chat](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/SPIELTEST.md). Keine persönliche Installation. Balanceentscheidung nach Feedback.

**A0 .314 · [PULSE II](recherche/AVERETH_PULSE_II/README.md#integration) · [`10653b2d6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/10653b2d6259a4f5f8efd0e5dc161f60a11a3115)**. Auf Nutzerauftrag integriert (ENT-519). 51 regionale Begegnungsfamilien und verbindliche Gegnerauswahl. Auslösung und Haltregeln bleiben bestehen. Release 1.088/1.088, isolierte ST-Kampagne 80/80. Die [Anbindung des Simulationslabors](recherche/AVERETH_PULSE_II/SCHNITTSTELLE.md) ist separat. Persönliche Installation unberührt.

**A0 .313 · [Rendering II](recherche/AVERETH_UI_RENDERING_ARCHITEKTUR_II/README.md#integration) · [`6a0d35d2b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6a0d35d2b705cb8bf64d32e1dd5a9a073b46c2f9)**. Nach vom Nutzer bestätigter positiver GPT-Gegenreview auf .312 übernommen (ENT-518). Optimierte Gelenkspuren, Kamera- und Kulissenwechsel für U36-12. Release 1.076/1.076 in 161 Dateien, isolierte ST-Kampagne 80/80. Spielregeln, Kampagnen und Modellverträge unverändert. Persönliche Installation unberührt.

**A0 .312 · [Feinschliff nach User36](recherche/AVERETH_FEINSCHLIFF_U36/README.md) · [`c8a04e55`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c8a04e5536e4bbc08d26bde295ded6490f4ef2ce)**. Englische Oberfläche, klarere Aufträge, lokale Routinekämpfe und Annäherungen, Rollenmarkerschutz, getrennte Kampfbesetzung, Reise und Zivilfiguren. Release 1.075/1.075, isolierte ST-Kampagne 80/80. Keine Änderungen an Preisen, Wachstum oder Regeneration. Persönlicher Usertest und unabhängiger Gegenreview offen.

**A0 .311 · [Integration und Abnahme](recherche/AVERETH_TESTARCHITEKTUR_2/06_INTEGRATION_311.md) · [`5beeb9e7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66)**. Korrekturen aus den Naturtests nach [GPT-GO](testrun_10b/openrouter-20261218-naturtest-307k/GPT_GEGENREVIEW.md):
- G1: Gildenarbeit wird nach Aufgabe vergütet.
- G2: Annäherung vor dem Kampf über das HUD.
- G4: Fortsetzen nach lokalen Kampfrunden.
- N1: Die Person eines Bring-Auftrags erhält keinen Anteil.
- N2: Das Siegfenster gibt die Kampffiguren frei.

Release 1.067/1.067 in 161 Dateien ohne Testausnahmen; gezielte ST-Browserprüfung N2 OK. Verträge wie .310. [Naturtest .307k](testrun_10b/openrouter-20261218-naturtest-307k/ABSCHLUSSBERICHT.md) archiviert. Persönliche Installation unverändert.

**A0 .310 · [Referenzabnahme](recherche/AVERETH_TESTARCHITEKTUR_2/05_REFERENZ_310.md) · [`0c52c0c0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0c52c0c032078b13340b2e66095c244022a2b3fb)**. Release 1.055/1.055, isolierte ST-Kampagne 80/80. Keine Testausnahmen. Scarp Hold und Gildenweg berücksichtigen die tatsächlichen Reisezeiten. Das isolierte Profil startet mit dem lokalen Mock. Spielregeln und Verträge wie in .309.

**.309 · [Ausrüstung I + II](recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/11_UMSETZUNG_309.md) · [`5aa71dff9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5aa71dff9e4195503dcd6957732559197592dde0)**. F/E mit 14 Varianten, einmaliger zusätzlicher Fundchance von 20 %, zwei garantierten Einzelstücken, Vergleich und Inspektion (ENT-516). Release 1.051/1.053 mit den beiden registrierten Altfällen. Isolierte ST-Abnahme 78/79. Der Nutzer akzeptierte den Horde-Hostfehler für diesen Commit als Ausnahme. Erweiterungsordner ersetzen und neu laden. Keine neuen Modellverträge.

**.308 · [Nachtfalter](recherche/AVERETH_CREATIVE_PLAYGROUND/integration/README.md) · [`0d9f8acf7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0d9f8acf704e925ebb512d81a40371b5e28e6461)**. Nach positiver GPT-Gegenreview und persönlicher Sichtung ist `31e058153` integriert (ENT-515). Atlas, Schauglas, Reise, englische NPC-Bestätigungen zu gebuchten Aktionen und sieben Magieraktionen mit eigenem Nachhall sind übernommen. Weitere spektakuläre Zauberanimationen werden im Zuge der Rangerweiterungen entwickelt.

Release nach Testarchitektur 2.0 bestanden mit 1.041/1.043, ausschließlich die registrierten Altfälle Scarp Hold und Gildenweg. [Sichtung](recherche/AVERETH_CREATIVE_PLAYGROUND/integration/Sichtung.html) · [Installation](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0d9f8acf704e925ebb512d81a40371b5e28e6461/avereth-engine/docs/BUILD_308_NACHTFALTER.md). Die persönliche Installation blieb unverändert. [Claudes Korrektur G1/G2/G4](testrun_10b/openrouter-naturtest-307k-vorbereitung/GPT_GEGENREVIEW.md) und der laufende OpenRouter-Naturtest bleiben separat.

**.307 · [Renderingarchitektur](recherche/AVERETH_UI_RENDERING_ARCHITEKTUR/INTEGRATION_307.md) · [`ddcf289b9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddcf289b958dddd59578342a038788f296694846)**. Freigegeben ist die weiterentwickelte Kampfbühne (ENT-509). U35-04 bis 09 und die Atlas-Testkorrektur UIR-GPT-01 sind integriert. Release OK mit 1.034/1.036, nur die registrierten Altfälle Scarp Hold und Gildenweg. Persönliche Installation unverändert.

**.305 · [Codekonsolidierung Phase 1](recherche/AVERETH_CODEKONSOLIDIERUNG/05_UMSETZUNG_PHASE_1.md)** · [GPT-GO](recherche/AVERETH_CODEKONSOLIDIERUNG/08_GPT_ABSCHLUSSGEGENREVIEW_PHASE_1.md). Es gilt ausschließlich V4, Pfad C, Ruleset 2 ohne private Quests. Für Chats vor .305 gilt ein Neustart. Offen für die unbeauftragte Phase 2 bleiben c-Flag, `applyWorld`/world.js, Vertrag v1, Alt-Räume und ruleset-geschlüsselte Contentdaten.

**Grundlage auf A0**

- [Atlas IV .306 `2a3df80a`](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iv/INTEGRATION_306.md) vereint Karte, Ortsbuch und Reiseplanung. Öffentliche Adressen werden beim Stadtbesuch bekannt.
- [Testarchitektur 2.0](recherche/AVERETH_TESTARCHITEKTUR_2/README.md) mit aktuell 163 Dateien, `test:quick` und `test:release`. Spielprüfung über `npm run campaign`. Replay-Korpus und Goldreferenz sind archiviert.
- [Handel Stufe 3 .304 `a4b83ba0`](recherche/AVERETH_HANDELSARCHITEKTUR/16_UMSETZUNG_STUFE_3.md) und [Stufen 0–2 `e9929a83`](recherche/AVERETH_HANDELSARCHITEKTUR/12_UMSETZUNG_STUFEN_0_2.md): eine Kasse, bindender Engine-Preis und ein gemeinsames Angebotsbuch (ENT-504–507).
- [Kampfregie .303 `91cd56d1`](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/13_INTEGRATION_303.md) mit dem Standard `adaptive` (ENT-499–503, ab .312 präzisiert durch ENT-517).
- Streaming und Erinnerungsfilter .302. GLM-5.3-Flash `low` bleibt für alle Rollen Standard.
- [Spielbühne, Atlas II/III und Questgenerierung .301](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md).

## Referenzen

| Zweck | Stand |
|---|---|
| Dokumentation und Originale | `main`. Produktcode liegt nur auf Branches. |
| Entwicklungslinie A0 | `experiment/211-openrouter-helper-single-runner` · .324 `c3c9b1217` |
| Aktive Verträge | Engine `4.3.0-c.6.6.324` (`CONTRACT_SINCE` .305) · Planner `plan-c2.1-weapons` mit `cmd-2.0-trade-book` · Narrator `4.3.0-c.6.6.295` · Extractor `extract-6.4-sections` · Deltas `delta-2.4-trade` · Brett `board-engine-1` |
| Experimentreferenzen (nicht mergen) | Figuren `c116987b8` (in .323) · PULSE II `75747b714` (in .314) · Rendering II `3a50320fc` (Produktteil in .313) · Naturtest-Korrekturen `ce45d067` (in .311) · Nachtfalter `31e058153` (in .308) · Rendering `aee56611a` (in .307) · Bühne `experiment/299-living-stage` (in .301 enthalten) · Handel 291 `0c17b4f7` · UI `experiment/290-ui-stage` `52a197ec` · Kampf `9b011d93` (in .303) · Handelsversuch `e3399c5f` · Ausrüstung `68210881` (Plan, Labor `0d3af7fb`) · Kontext `c1a49aee` |

Die Version allein belegt keinen Commit. Lokaler Stand und Prozesse sind unbekannt.

## Beschlossene Richtung

[ENT-409–417 / Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis): Die Engine führt Mechanik, Schutzfolgen, Zustand und Weltgedächtnis. Der Narrator erzählt gewöhnliche Szenen und Details. Keine mechanische Micro-Geografie, keine Save-Migration vor der Beta. [Architekturfreigabe User31](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md).

## Offene Arbeiten und Freigaben

| Thema | Nächster Schritt |
|---|---|
| **Persönlicher Test** | [Gegenreview .322](testrun_10b/user-20261219-100943-320/GPT_CODEX_INTEGRATION_GEGENREVIEW_322.md) positiv für persönlichen F/E-Test. GPT-322-01 und -02 in .324 korrigiert. [Glassmere](testrun_10b/user-20261219-170625-323/CODEX_INTEGRATION_324.md) kann fortgesetzt werden. [Spielhinweise](testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md#naechster-test) für freie Jagd, Annäherung, Stealth, Rüstungswahl und Waffenwechsel. Balance offen. |
| **Handel** | Die HU-07/08-Korrektur in `a4b83ba0` hat noch keinen eigenen Gegenreview ([16 §9](recherche/AVERETH_HANDELSARCHITEKTUR/16_UMSETZUNG_STUFE_3.md#9--nachtrag-letzte-korrektur-nach-gpt-gegenreview-18)). Folgeaufträge: Abbau der Wortregeln der Antwortseite und ein Feilschwurf. Die Balancing-Durchsicht der Richtpreise ist offen. |
| **Ausrüstung** | [Umsetzung .309](recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/11_UMSETZUNG_309.md) zur GPT-Gegenreview. Weitere Balance in der nächsten Runde. Persönliche Installation unverändert. |
| **Quests** | [F/E-Familien](recherche/AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) auf A0. Häufigkeiten und Balance offen; höhere Ränge unverändert. Kreative Ideen: [Questwelt](recherche/AVERETH_KREATIVE_QUESTWELT/README.md) (QUEST-19). |
| **Tactical Simulation & Balance Lab** | [Forschungsbericht](recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/README.md) auf .311 mit GPT-Gegenreview und [Stellungnahme](recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/06_STELLUNGNAHME_GPT_REVIEW.md). Der [Fachplan](recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md) ist schlank korrigiert: erst ein brauchbarer Simulator (E1), dann die Baseline F/E (E2). [D1–D9](recherche/AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md#8-beschlossene-entscheidungen-d1d9) sind beschlossen. Der Export geht im Schema des Wirtschaftslabors, mit gemeinsam festgelegten Profilnamen (`anfänger`, `natürlich`, `vorsichtig`, `erfahren`, `draufgänger`). `fight(situation)` bedient die Reisesimulation. Keine Produktfreigabe. Prototypen auf `experiment/tactical-simulation-lab` `c1cfa4ab`, nicht mergen. |
| **Adventure Simulation Lab** | Gemeinsame mechanische Simulationsengine aus Kampf-, Reise-, Wirtschafts- und Klassenforschung unter `avereth-engine/tools/sim/` auf `experiment/adventure-simulation-lab`. [Etappenstand](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/README.md): Etappen 0 (Architektur), 1 (Fundament), 2 (Kampf), 3 (Reise), 4 (Wirtschaft), 5 (Progression), 6 (Abenteuerschleife) und 7 (Reihen) abgeschlossen; [Abschlussbericht](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/09_ABSCHLUSSBERICHT.md) und [GPT-Gegenreview](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/10_GPT_GEGENREVIEW.md); [Umsetzung](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/11_GEGENREVIEW_UMSETZUNG.md): ASL-01 bis ASL-10 bestätigt und korrigiert (Etappen A–D), Lebendfang über das Produkt, `replay`, Gesamttest 55/55. Bereit für die erste F/E-Runde. Werkzeug, keine Produktfreigabe. |
| **Frontier II** | [Gegenreview](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/GPT_GEGENREVIEW.md) abgeschlossen. Bei der weiteren Erprobung besonders die Gefahr nach dem ersten Aushang, Konkurrenz um die Nebenaktion, Lernfortschritt und späte Kaufgelegenheiten beobachten. D/C offen. |
| **Gesamtbalancing F/E** | [Frontier und Spielersicht](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/README.md) auf `experiment/gesamtbalancing-fe-codex` ab Lab `9762b0ab`. Quelle `80c28745b`, [Archiv](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ab82dc8c45b7c3ad0217397b4af10c9e6ce1e88a/avereth-engine/tools/sim/results/fe) `ab82dc8c4`. Vier Runden und [Validierung](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/VALIDIERUNG.md) abgeschlossen. [GPT-Gegenreview](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/GPT_GEGENREVIEW.md) liegt vor. Folgeauftrag in Frontier II. Keine Übernahme in A0. |
| **Wirtschaftssimulation und Handelsvielfalt** | [Forschungsbericht](recherche/AVERETH_WIRTSCHAFTSSIMULATION/README.md) auf .311 mit GPT-Gegenreview und [Stellungnahme](recherche/AVERETH_WIRTSCHAFTSSIMULATION/06_STELLUNGNAHME_GPT_REVIEW.md). Alle Befunde WIRT-GPT-01 bis 08 sind übernommen. Der [Fachplan](recherche/AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md) ist korrigiert: Kampfschnittstelle je Begegnung, Rücksprung beim Tod, sichere Auftragsbuchung, Gruppenteilung wie in der Engine, Schnittstellen zu Reise, Klassen und Quest. [U1–U13](recherche/AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#8-nutzerentscheidungen) sind übernommen. Handelserweiterungen bleiben Angebote im bestehenden Angebotsbuch. Nächster Schritt: W1 Laborfundament unter `tools/sim/econ` als eigener Auftrag. Keine Produktfreigabe. Prototyp auf `experiment/economy-simulation-lab` `3bb2f4cf`, nicht mergen. |
| **Codekonsolidierung Phase 2** | [Befund-Backlog](recherche/AVERETH_CODEKONSOLIDIERUNG/02_BEFUNDE.md), offen und nicht beauftragt. Offene Punkte der [Problemliste .298](recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md) siehe [Abgleich](recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/05_UMSETZUNG.md#abgleich-problemliste-298-n13). |
| **Bühnenpflege** | UIR-GPT-02 bleibt offen. Duellstart und Streamwechsel auf echter Hardware, Firefox und längere Sitzungen sind unbelegt. [Restfragen](recherche/AVERETH_FEINSCHLIFF_I/BESTAND.md) zu Gruppen, Arcane Wave und IMM bleiben offen. |
| **Welt und Atlas** | [ENT-508](ideenregister/REGISTER.md#ent-508) ergänzt [ENT-478–488](recherche/AVERETH_ATLAS/UEBERNAHME.md). Beide Kontinentansichten bleiben erhalten. Welt-PULSE nur als Zukunftsidee (WELT-34). |

## Letzter persönlicher Usertest

[User38](testrun_10b/user-20261219-100943-320/REVIEW.md) · .320, Rogue mit Bogenwechsel bis Stufe 9/F. 65 Eingaben, 90 abgeglichene Ereignislisten. [Originale](testrun_10b/user-20261219-100943-320/originale/README.md). Der Lauf führte zu den Korrekturen in .321 und .322. Der persönliche E-Test steht noch aus.

[User37](testrun_10b/user-20261218-221805-315/REVIEW.md) · .315, Ashbridge/Rogue bis M268, Stufe 17/E, Proven und sechs erfüllte Verträge. [Quellen](testrun_10b/user-20261218-221805-315/MANIFEST.json) und [Fortsetzung](testrun_10b/user-20261218-221805-315/continuation-01/MANIFEST.json). XP ×1,5. Nach E nur ein Kampf gegen fünf L1-Wölfe. Die Bounty auf den Schamanen war beim Ende des Exports offen.

[User36](testrun_10b/user-20261218-083104-311/REVIEW.md) · .311, Glassmere/Warrior bis M138, Stufe 14/F, drei Aufträge/6 Siege/759 Gold, PC-Tod gegen drei Ice Rams. [Manifest und fünf Feedbackdateien](testrun_10b/user-20261218-083104-311/MANIFEST.md). Ruckeln bei jedem Szenenwechsel laut Nutzer; unnötige Vollnarration einfacher Banditen/Positionsaktionen, Rollenmarker-Leckage mit geschützter Mechanik, Questtexte und einheitliches modernes Englisch, Kampfbesetzung ohne neutrale Zuschauer als vollwertige Figuren. Fangquest korrekt, 525 Gold/2.700 XP für eine leichte Probe als Balancebefund, PULSE 167+293=460 min korrekt; HP regenerieren auf Reisen derzeit nicht. U36-01 bis 28. [Gebündelter Patch .312](recherche/AVERETH_FEINSCHLIFF_U36/README.md) auf A0 umgesetzt. Szenenwechsel ab .313 mit [Rendering II](recherche/AVERETH_UI_RENDERING_ARCHITEKTUR_II/README.md). Balancing über gemeinsame Simulation. Persönlicher Test belegt Build .311, nicht exakten lokalen Installationscommit.

Vorheriger persönlicher Test: [User35](testrun_10b/user-20261217-141700-305/REVIEW.md) · .305, Ashbridge/Mage bis M66 · [Manifest](testrun_10b/user-20261217-141700-305/MANIFEST.md). Keine Änderung am F-/E-Balancing und keine zusätzliche Dungeonwarnung. Short Commentary außerhalb von Kämpfen (U35-10) bleibt eine Idee. Separat archiviert ist der [Naturtest .305](testrun_10b/openrouter-20261217-naturtest-305/ABSCHLUSSBERICHT.md). Der [Naturtest .307k](testrun_10b/openrouter-20261218-naturtest-307k/ABSCHLUSSBERICHT.md) bestätigte G1/G2/G4. Seine Restbefunde N3–N10 bleiben beobachtet, die Bootsüberfahrt folgt mit den Verkehrsmitteln. [Frühere Tests](testrun_10b/README.md).

## Quellen

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/register.json) · [06 Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Medienindex](recherche/MEDIENINDEX.md) · [Runindex](testrun_10b/README.md) · [07 Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [08 Endgoal (unverbindliche Vision)](08_ENDGOAL.md).
