# Avereth .282 – konsolidierter Korrekturpatch nach .281: Abnahme und Installation

**02.12.2026.** Build `4.3.0-c.6.6.282` auf `experiment/211-openrouter-helper-single-runner`.

**Stände.**
- **Ausgang:** Produkt .281 [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) (4.3.0-c.6.6.281); Entwicklungsbranch vor Beginn `6fcf20f6` (nur Dokumentationscommits nach `8d49ec3a`).
- **Ziel:** Produkt .282 [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573), Abschlusscommit „Build 4.3.0-c.6.6.282: version and narrator contract revision; Gesamtabnahme“. Davor: interner Gegenreview [`f8044bb9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f8044bb926c7398e17ad38646668da93f6b1198e), Gesamtabnahme [`b3c7b7aa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b3c7b7aa13fc2a9c1b5a382eb8962f2ce900d4cd) (Hostkampagne, ST-Modus).
- **Auftrag:** Implementierungsauftrag .282 des Nutzers auf Grundlage des [Patchplans .282](AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md) einschließlich §9 (E1-B, E2-A, E3-C, GPT-282-01–04) und der Registereinträge [ENT-369–384](../ideenregister/REGISTER.md#ent-369).
- **Restkorrektur nach dem GPT-Diffreview:** GPT-282-R1/R2 in [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) (§12), gezielt geprüft; die Gesamtabnahme in §5 gilt für `c31c7847`.
- **Hauptquelle:** Paketprotokoll [`docs/BUILD_282_KORREKTUREN.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c31c78473a542deabe4ee7a60ae6d70b73dc3573/avereth-engine/docs/BUILD_282_KORREKTUREN.md) (K1–K13, interner Gegenreview, Gesamtabnahme).
- **Belege:** [Ordner abnahme_282](abnahme_282/README.md): Diffs .281 → .282, Notizen des ST-Laufs.

**Rahmen.**
- Keine Providerrequests, keine natürliche OpenRouter-Abnahme, keine persönliche Spielfreigabe, keine Beta, kein Produktmerge.
- Persönliches SillyTavern-Profil, Installation und Kampagne unberührt; SillyTavern nur in der isolierten Sandbox (`/tmp/avereth-st-sandbox`, eigene Datenwurzel) mit Mockprovider.
- Je Paket ein gepushter Commit auf dem bestehenden Entwicklungsbranch, Remote-HEAD jeweils mit `git ls-remote` geprüft; kein neuer Remote-Branch, kein Force-Push.
- Ein Build für den ganzen Auftrag; Engineversion und Narrator-Revisionszeile erst im Abschlusscommit; jede Vertragsversion höchstens einmal angehoben.
- **Nicht enthalten, wie beauftragt:** F12/F6, D1b–D3, obere F-Dungeons, Rang D, B Paket 3, C-3 Schritt 3.4, C-4, weitere Siedlungen, vereinheitlichte Solo-/Gruppengeometrie, Bild-/Audioassets, versionsübergreifende Spielstandskompatibilität.

## 0. Ergebnis in Kürze

Alle 13 Pakete K1–K13 sind umgesetzt und je mit eigener Rotprobe belegt; ein gebündelter interner Gegenreview mit vier Schwerpunkten fand 19 eigenständige Befunde, davon 17 behoben und 2 als Grenze dokumentiert (§4). S1–S15, E1-B/E2-A/E3-C und GPT-282-01–04 sind umgesetzt oder als bereits erfüllt geschützt (§3).

| Prüfung | Ergebnis |
|---|---|
| Pakete K1–K13 | 10 gepushte Paketcommits (K2+K3, K6+K7, K12+K13 je gemeinsam), §2 |
| Rot/Grün | 13 Paketdateien `tests/v4/r282_k*.test.js` (68 Tests) und `r282_review.test.js` (12 Tests); je Ursache rot auf `8d49ec3a` (Review: auf `f73e834d`), jetzt grün |
| Interner Gegenreview | 4 unabhängige Prüfungen; 19 eigenständige Befunde (3 Doppelbefunde zusammengeführt): 17 behoben mit Rotprobe, 2 Grenzen (1-1 Altstände, 2-8 S9-Wortgleichheit) |
| Node-Suite, final | 4.297/4.297 auf dem Abschlussstand (0 rot, 0 übersprungen); nach dem Gegenreview 4.296/4.296 |
| Replay mit `accepted_r282.json` | 115 Records gegenüber der .281-Abnahme neu abgenommen, jeder mit exaktem Fingerabdruck: protocol 88, mechanical 26, semantic 1; 5 Klassen per Ablation bzw. Normalisierung exakt auf den Vorrecord zurückgeführt, 4 Einzelfälle; 0 Integritätsfehler, 0 veraltet |
| Modern-Replay-Fingerabdrücke (gegen .281) | Planner 126/126 (`plan-c0.4`), Extractor 128/128 (`delta-1.21`), beide Reparaturprompts 10/10, Erzähler 6/118 (je einer Ursache zugeordnet), Party-Entscheidung, Brett und Schmiede unverändert; 19 von 298 Ausgaben geändert, alle .282-Ursachen; der Endstand gleicht dem Stand vor dem Gegenreview vollständig (0 Änderungen) |
| Node-Hostkampagne `r282_campaign` | 1/1 grün: Startstadt (E3-C), Startbrett mit Engine-Einstiegsjagd (S14), Solokampf mit Sprint von Alaric und Gegner (S2), Ankerbesitz, Teilabrechnung mit Regenerate und Swipe, Händler mit stehendem Preis (S13) und Edit, JSON-Speichern/Laden; nur die erwarteten Modellaufrufe |
| Isolierter ST-Lauf `campaign282` (Mockprovider) | **OK 69/69** auf Build 4.3.0-c.6.6.282, 0 Seitenfehler, kein Schlüssel im Browser, kein Providerrequest: Startbrett ohne Einstiegsjagd in der Antwort → Engine-Einstiegsjagd als Karte, Startstadt nur im ersten Erzähleraufruf, „Sprint heran/weg“ im Aktionsentwurf und „Sprint weg“ über das Panel als ganzer Zug ohne Planneraufruf, dazu alle .279/.281-Prüfungen; Gegenlauf mit Brett .281 68/68. Seed gepinnt (§5.5) |
| Modellaufrufe | keiner zusätzlich: Planner einmal je Nachricht, Extractor einmal je Antwort, genau ein Brettaufruf; die Einstiegsjagd entsteht ohne weiteren Aufruf |
| Verträge | `delta-1.21`, `plan-c0.4`, `board-5.7` je einmal; `cmd-1.10`, `extract-5.31`, `interp-4.6` unverändert; Narratorvertrag inhaltlich unverändert, nur Revisionszeile |

## 1. Versionen

| Stelle | Wert | Paket |
|---|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.282` | Abschluss |
| `NARRATOR_CONTRACT_REVISION`, Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.282` | Abschluss |
| Narratorvertrag v4, Inhalt | unverändert (der Sprint erreicht die Erzählung als Kampfrecord-Zeile im Kontextblock, nicht als Vertragsregel) | – |
| Delta-Vokabular | `delta-1.20` → `delta-1.21`: `person.new.distinct_from` nimmt eine ID oder eine Liste (E1-B); Notizen zu Personenkontinuität, `quest.close` (kein Vertrag v2 als gescheitert) | K5, K13 |
| Planner | `plan-c0.3` → `plan-c0.4`: `move.sprint` (true oder null), eine Kampfregelzeile und eine HUD-Bindungszeile | K9 |
| Brett | `board-5.6` → `board-5.7`: eine Zeile im Startbrett-Prompt (Einstiegsjagd) | K3 |
| Kommandos | `cmd-1.10` unverändert: der Sprint ist Teil des Kampfvokabulars des Planners (`move`), nicht von `content/commands.json` (der Patchplan rechnete vorsorglich mit `cmd-1.11`) | – |
| Extractor | `extract-5.31` unverändert: Format, Regeln und Katalogstufen gleich; die Schemaform `string|string[]` folgt aus `delta-1.21`, die Katalogauswahl (K11) wählt nur andere Einträge derselben Form | – |
| Interpreter, Envelope | `interp-4.6`, `envelope-1` unverändert | – |
| Content-Paket (`content/manifest.json`) | `4.2.0` unverändert (wird nicht je Build angehoben) | – |
| Lorebook `Avereth_World_Lore_v0.14.json` | Einträge #47–49 (Alderwatch, Glassmere, Ashbridge) an der SETTLEMENT-Zeile angeglichen; Dateiname und Version unverändert | K12 (E3-C) |

## 2. Abdeckungsmatrix K1–K13

Rot heißt: Der neue Test schlägt auf einer Kopie von `8d49ec3a` fehl. Einzelheiten, angepasste Tests mit Begründung und Grenzen je Paket im Paketprotokoll.

| Paket | Commit | Befunde | Rot/Grün | Grenzen, Beobachtung |
|---|---|---|---|---|
| K1 Event-/Fold-Integrität | [`a9376f1f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a9376f1fb4ad90e5a7f8004e070ed5a2ab09d8c6) | GPT-281-E1-01, E1-03, E3-01, E3-05 (C.1), E7-04/05, T6-Grenze `guild.promoted`; E1-02 nicht erreichbar (BP) | `r282_k1` 6 Tests, 5 rot + 1 Probe | Records ohne `need`/`goal` wie bisher gelesen; Fold liest keinen Buildstempel (Grenze 1-1) |
| K2 Besitzautorität (E2-A) | [`addd9f5e`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/addd9f5e46a460a74d474f75ec0c0896cff26ecd) | GPT-281-E5-01/02, E9-03 (C.2), E12-01 (TAKE-Teil, P1), §9 Nr. 26/27; S5 geschützt | `r282_k2` 3/3 rot | zweites gleichnamiges Stück ohne eigene Quelle bleibt abgelehnt; E2-B nicht beauftragt |
| K3 Questanker, Abrechnung, Startbrett | `addd9f5e` | GPT-281-E12-01 (Anker), E12-02, E12-03, E12-04, E12-06 (C.5), E12-07; S14 mit GPT-282-04 | `r282_k3` 6/6 rot | ohne geeigneten Jagdort der Antwort „S14 limit“-Notiz statt fingierter Erfüllung |
| K4 Soziale/mechanische Autorität | [`9d196a55`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9d196a55a632811bdc181646f9d7ed18835d5847) | GPT-281-E11-01 (C.2, P1), E11-02, E11-03, E11-07 (C.3), E4-04, E5-06, GR2 „Plan-Hörtest“; S9, S10, S11, GPT-282-03; E4-03 teilweise | `r282_k4` 5/5 rot | E4-03 wörtliche Kopie ohne Klassifikator nicht trennbar; PULSE-Halt als S10-Kandidat nicht eigens |
| K5 Personenidentität, Wissen (E1-B) | [`e9ab1b67`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e9ab1b67046b2f363c4aa0f3984e1fbade813c35) | GPT-281-E9-01/02, §9 Nr. 25/28/49, E10-03 Rest (C.1), E8-05, E4-01/02, E12-05, GR1 `person.named` | `r282_k5` 9/9 rot | Flüstern per Pronomen bei mehreren Zuhörern erreicht niemanden (BP) |
| K6 Handel (S13) | [`95dfdb09`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/95dfdb09af6092265e688a8b7f24fbd04ccb3d16) | GPT-281-E5-03/08, E5-04, E5-05, E5-07, E8-02 Rest, E9-06 Rest, GR2 Nr. 19; S13 mit GPT-282-03 | `r282_k6` 6/6 rot | „Deal.“ bei mehreren Einzelpositionen ist eine Rückfrage |
| K7 Ausrüstung (S6–S8) | `95dfdb09` | GPT-281-E6-01, E6-02/05, E6-03, E6-04, E6-W2, §9 Nr. 12; S6, S7, S8-Rest | `r282_k7` 6/6 rot | Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen (BP) |
| K8 Reise, Dungeon, Ankunftskette | [`179a1aa1`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/179a1aa1c60f65d1e42c7523fe21685402895b6c) | GPT-281-E2-01/02, E2-03 Rest, E2-04, E3-04, E8-04, E13-01/02; E2-05 teilweise | `r282_k8` 2/2 rot, `k279_gpt278` ergänzt | E3-03 nicht klein reproduziert (BP) |
| K9 Kampf: Zielwahl und Sprint | [`a737bef2`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a737bef26d7acd3a7744b0f654141740046f5d16) | S1, S2, GPT-282-01, GPT-282-02 (Goblin Chief); Schutz S3, S4 | `r282_k9` 7/7 rot (bei Abschluss nachgeprüft; das Paketprotokoll nennt versehentlich 8 Tests) | Kiting-Gegenmittel wirkt deutlich (BP Kampfdauer) |
| K10 Lernen, Quellenbindung | [`5fb255c1`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5fb255c1705c100b941514946e1c099fdc9ad9af) | GPT-281-E7-01, E7-02 Rest, E7-03, E7-06; §9 Nr. 17; Gegenprobe b16-rogue-sale#71; Schutz S12/S15 | `r282_k10` 4/4 rot | Dedup-Signatur beim Gewähren unverändert |
| K11 Kontextschutz, Kataloge | [`f659c404`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f659c404798f1e9b50367379cf627bc6723331b1) | GPT-281-E8-01/03/06/07, E9-04, E9-05 Rest, GPT-GR1 C.3, GR1 „the Pewter“, Tam | `r282_k11` 4/4 rot | Budget 2.400, Regeln 800 und alle Kappen unverändert |
| K12 Hinweisplatz, PULSE, Startstadt | [`f73e834d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f73e834d46a0fae21bbffdff27b8cdbff504fbf1) | GPT-281-E10-04 (A-klein), E10-05, E10-06, E10-01 (Version), E11-04 Rest, E11-05; E3-C | `r282_k12` 6/6 rot | zurückgestellt (B): E10-02, E11-06 |
| K13 Kleine Restpunkte | `f73e834d` | Importzyklus `contract_terms.js`, `FITS.danger`, Prüfer `sameInvitationSituation`, `deltas.json`-Notizen, ST281-B1, Kommentar `heldWeapon`; `agenda`-Dopplung nicht reproduziert | `r282_k13` 3/3 rot | – |
| Gegenreview | [`f8044bb9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f8044bb926c7398e17ad38646668da93f6b1198e) | §4 | `r282_review` 12/12 rot auf `f73e834d` | 1-1, 2-8 |
| Gesamtabnahme, Version | [`b3c7b7aa`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b3c7b7aa13fc2a9c1b5a382eb8962f2ce900d4cd), [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573) | §5 | `r282_campaign` 1/1, ST `campaign282` 69/69 | Kampfprüfungen im ST hängen am Kampagnen-Seed (§5.5) |

## 3. Stand der Nutzerentscheidungen

### 3.1 S1–S15 (ENT-369–377; Ergänzungen ENT-89/136/143/146/356/363)

| S | Stand nach .282 | Paket, Beleg |
|---|---|---|
| S1 | umgesetzt: taktische Akteure (Charakterbogen, humanoider Körperbau, sapient) dürfen einen gefährlicheren Fernangreifer verfolgen; Tiere nehmen den Erreichbaren; nie Pflicht; erklärte Ziele und Schutzbefehle gehen vor (Review 3-2) | K9; `r282_k9` Goblin Chief, „no duty“; `r282_review` |
| S2 | umgesetzt: Sprint als Ganzzug aus zwei legalen Bandschritten für Spieler (Befehl, HUD), Begleiter und Gegner, auf der Gruppenlinie und im relativen Solokampf; keine Teilbuchung, keine Flucht, kein Angriff | K9; `r282_k9`, `r282_campaign` (Solo), ST `campaign282` (Linie über das Panel) |
| S3 | erhalten: keine Bindung, kein Abfangen, keine Gelegenheitsangriffe; Sprint löst keine Reaktion aus | K9 Schutz |
| S4 | erhalten: Flucht und Fluchtmalus unverändert; Sprint auf einen Fliehenden ist die Verfolgung mit ihrem Wurf (Review 3-1) | K9; `r282_review` |
| S5 | erfüllt, geschützt (Leichen-TAKE am gemeinsamen Ort) | K2 Schutz |
| S6 | umgesetzt: eine Waffenwertetabelle für Spieler und NPCs | K7 |
| S7 | umgesetzt: nur nach Art benannte Erstwaffe eines Abenteurers rangpassend | K7 |
| S8 | umgesetzt (Rest): tatsächlich gehaltene Stücke beim ersten Bogen sind die Ausrüstung | K7 |
| S9 | umgesetzt: Meinungswechsel nur im selben Sachbezug | K4 (Grenze 2-8) |
| S10 | umgesetzt mit GPT-282-03: bedeutsame spätere Erfahrung ermöglicht einen Anker nur mit gezeigter Gewohnheit; geflohene Verbündete teilen nichts (Review 4-5) | K4; `r282_review` |
| S11 | umgesetzt: Kampfhaltung nur mit eigener, gerichteter, nicht verneinter Tat; das eigene „his“ ist kein Ziel, eine Zusage, etwas zu verhindern, ist keine Verneinung (Review 2-2/2-3) | K4; `r282_review` |
| S12 | erfüllt, geschützt (`#abandon` auch im Kampf; `#assign` im Kampf gesperrt, auch im Fold) | K1, K10 |
| S13 | umgesetzt mit GPT-282-03: keine Preiserhöhung derselben Begegnung, auch nicht nach einer Rast in fortlaufender Anwesenheit (Review 4-3); Senkung möglich; spätere Begegnung darf neu bepreisen | K6; `r282_review`, `r282_campaign` |
| S14 | umgesetzt mit GPT-282-04: das erste Brett trägt tatsächlich eine Einstiegsjagd, auch ohne geeignete Antwort und Ersatzjagd; spätere Bretter unverändert | K3; `r282_k3`, `r282_review` (1-2), `r282_campaign`, ST `campaign282` |
| S15 | erfüllt, geschützt (Aufgeben nur über HUD und `#abandon`; Beschriftung E7-06) | K10 |

### 3.2 E1–E3 und GPT-282-01–04

| Entscheidung | Stand | Beleg |
|---|---|---|
| E1-B (ENT-378) | umgesetzt: `distinct_from` als ID oder Liste auf jedem Pfad (Auflösung, Umbenennung, Dienstperson des Ortes, Rufnamenbrücke); Neuanlage nur, wenn jeder Namensträger ausgeschlossen ist, sonst eine Frage mit allen Kandidaten | K5, Review 2-1/2-4; `r282_k5`, `r282_review` |
| E2-A (ENT-379) | umgesetzt: zweites gleichnamiges Stück nur mit eigener Evidenz (anderer Halter, Merkmal des Ortes, ungebundener Auftrag); freie Behälterworte und Mengen genügen nicht, auch nicht gegen ein Stück in fremder Hand (Review 1-3); Geschenk neben TAKE zulässig, nie dessen Erwerb | K2; `r282_k2`, `r282_review` |
| E3-C (ENT-380) | umgesetzt: Startstadt einmal kompakt im ersten Story-Zug, ohne „first visit“, ohne Besuchszähler; danach Kurzform; Lorebook #47–49 angeglichen | K12; `r282_k12`, `r282_campaign`, ST `campaign282` |
| GPT-282-01 (ENT-381) | umgesetzt: Sprint in beiden vorhandenen Geometrien; keine Geometrievereinheitlichung | K9 |
| GPT-282-02 (ENT-382) | umgesetzt: taktische Intelligenz aus vorhandenen Profilmerkmalen, nicht allein `fixed.sapient`; Goblin Chief verfolgt den Magier, Dole sprintet nach | K9 |
| GPT-282-03 (ENT-383) | umgesetzt: Entwicklung ≠ Händlerbegegnung; kein Preisreset durch Kampf, Entwicklung oder Zeitablauf | K4, K6, Review 4-3 |
| GPT-282-04 (ENT-384) | umgesetzt: gültiger Ersatzpfad unter allen Brettprüfungen, ohne Zusatzaufruf; nie neben der Ersatzjagd im variablen Platz am selben Ort (Review 1-2) | K3 |

## 4. Interner Gegenreview

Ein gebündelter Durchgang auf `f73e834d` gegen `8d49ec3a`, vier voneinander unabhängige Prüfungen: (1) Besitz, Anker, Abrechnung, Zustandsintegrität; (2) soziale Autorität, Identität, Wissen; (3) Reise, Dungeon, Kampf, Spielerhoheit; (4) Schnittstellen zwischen den Paketen, besonders GPT-282-01–04. Jeder Befund mit eigener Probe gegen beide Stände; die Prüfer änderten nichts.

| Nr. | Befund | Schwere | Behandlung |
|---|---|---|---|
| 1-1 | Fold-Prüfung „stat.assigned im Kampf“ blockiert Kampagnen aus Builds vor .281 Etappe 7 | hoch (nur Altstände) | **Grenze**: keine versionsübergreifende Kompatibilität verlangt; neue Kampagnen nicht betroffen |
| 1-2 | Einstiegsjagd am Ort der Ersatzjagd im variablen Platz | mittel | behoben (`introSubstitute` prüft gegen den Platz) |
| 1-3 | TAKE eines Stücks in fremder Hand über freie `in`-Worte | mittel (schon .281) | behoben (nur echte Quelle des Ortes) |
| 1-4 | Ankerbindung über ein beliebiges gemeinsames Wort | mittel/niedrig | behoben (Kopfwort des Ankernamens oder gleiche Ware) |
| 2-1 = 4-2 | Listenform `distinct_from` auf zwei Pfaden ignoriert | hoch | behoben (`excludedBy`) |
| 2-2 | eigenes „his“ als Ziel einer Haltung | mittel-hoch | behoben |
| 2-3 | jedes Verneinungswort verweigert Haltung | mittel (Regression K4) | behoben (`stanceDenied`) |
| 2-4 | Rufnamenbrücke bindet Neuling an ausgeschlossenen Namensvetter | mittel (schon .281) | behoben |
| 2-5 | Verneinung nach dem Betrag verweigert echtes Geschenk | mittel-niedrig (Regression K4) | behoben |
| 2-6 | Schreibfläche nur aus der ersten Phrase | niedrig-mittel (Regression K5) | behoben |
| 2-7 | Hörensagen als Gewohnheit gebucht | niedrig | behoben |
| 2-8 | gegenteilige Notiz derselben Sache in anderen Worten kein Sinneswandel | niedrig | **Grenze** (S9, keine Wortliste) |
| 3-1 = 4-6 | Sprint auf Fliehenden ohne Verfolgungswurf | mittel | behoben |
| 3-2 | Begleiter mit Schutzbefehl verfolgt Fernkämpfer | mittel | behoben |
| 3-3 | Eskortierte bleibt beim Aufbruch nach lokalem GO zurück | mittel-niedrig (Regression K8) | behoben |
| 3-4 = 4-4 | Zuschauer auf der Linie nur ein Band des Sprints | niedrig | behoben |
| 4-1 | `sprint: null` (plan-c0.4) bricht HUD-Konfliktpfad | mittel-hoch | behoben |
| 4-3 | Preiserhöhung nach Rast in derselben Anwesenheit gebucht | mittel-niedrig | behoben |
| 4-5 | geflohener Verbündeter zählt als gemeinsam durchgestanden | niedrig | behoben |

**Als korrekt geprüft (Auswahl):** Sprint ganz oder gar nicht in allen drei Pfaden, keine Flucht per Sprint, Ganzzug auch in `orderedPhase` und HUD; `dungeon.cleared` nur erste Räumung; Ordnungsmarken; wiederholtes `quest.created`; `need` von `level.up`/`guild.promoted`; Abrechnung bei Ankunft einmal und nur an das Thekenpersonal; Startbrett nur ohne je abgelegtes Brett und ohne Zusatzaufruf; delta-1.21 ist Obermenge der alten Form; Hinweisschlüssel deterministisch, Motive aus dem Vorzustand; alle 21 aufgezeichneten Chats aus `testrun_10b` und die zehn Replay-Läufe falten fehlerfrei (außer einer Teilfortsetzung ohne Anfang).

**Rot/Grün:** `r282_review.test.js` 12 Tests, auf `f73e834d` 12/12 rot, danach grün. Angepasst: `r281_c1` (C-1-Invariante nennt jetzt das Ziel der Tat).

## 5. Gesamtabnahme

### 5.1 Node-Suite

- Nach dem Gegenreview (`f8044bb9`): 4.296/4.296.
- Final auf dem Abschlussstand: 4.297/4.297 (0 rot, 0 übersprungen).

### 5.2 Mechanisches Replay

`tests/replay/accepted_r282.json` erbt `accepted_r281.json` und nimmt jeden Record der zehn Läufe ab, der von seiner .281-Abnahme abweicht: 115 Records.

| Klasse | Art | Records | Nachweis |
|---|---|---|---|
| `level.up` trägt `need` (K1) | protocol | 77 | mit genau dieser Änderung entfernt: Vorrecord exakt |
| Inhaltsversion des Hinweisschlüssels (K12a) | protocol | 7 | dito |
| `person.named` in einem Ereignis (K5) | protocol | 4 | dito |
| Gegnersprint (K9, S2) | mechanical | 17 | Engine-Kopie ohne Gegnersprint: 17/17 Vorrecord |
| Einstiegsjagd des Startbretts (K3, S14) | mechanical | 6 | Engine-Kopie ohne Einsatz: 6/6 Vorrecord |
| b16-rogue-sale#71 (K10 Gegenprobe) | mechanical | 1 | einzeln: offene Dauerfrage statt NOT LEARNING |
| b17-rogue#247 (K6 Positionswahl) | mechanical | 1 | einzeln: Rückfrage, nichts gekauft |
| b17-warrior#82 (K6 Angebotszwilling) | mechanical | 1 | einzeln: `offer.closed` + `offer.created`, kein Preis-/Münzunterschied |
| b18-rogue#366 (K5 Korrekturtext) | semantic | 1 | einzeln: Korrektur nennt beide Kandidaten |

Keine Integritätsfehler, 0 veraltete Einträge. Die Ablationen wurden nach den Review-Korrekturen wiederholt (unverändert 17/17 und 6/6). Die reinen Promptänderungen (delta-1.21, plan-c0.4, board-5.7, K11, Startvorstellung) ändern keinen Record dieser Läufe.

### 5.3 Modern-Replay-Prompt-Fingerabdrücke

Gemessen mit `tools/replay/modern.mjs` und `AVERETH_REPLAY_AUDIT`, Vergleich .281 (`8d49ec3a`) → final. Der Endstand gleicht dem Stand vor dem Gegenreview vollständig (0 Prompt-, 0 Ausgabe-, 0 Weltänderungen).

| Rolle | geändert | Grund |
|---|---|---|
| plan | 126/126 | `plan-c0.4` |
| extract | 128/128 | `delta-1.21` |
| extract_repair, plan_repair | je 10/10 | enthalten den versionierten Vertrag |
| narrator | 6/118 | Sprint-Positionen im Kampfblock (cypress-250#63); Startstadtvorstellung (martin-251#7, rook-250#7); RECORDED GOODS mit Bedingung/Grenze (oriole-251#75, K6); Ankunftskarte über die Ankunftskette (quill-244#85, K8); Carried-Zeile (sage-248#99, K11) |
| party_decision, board, forge | 0/6, 0/1, 0/1 | das Brett des Korpus ist ein späteres; die Startbrettzeile gilt nur für das erste |

Ausgaben: 19 von 298 geändert, jede mit .282-Ursache – `level.up` mit `need` 8 (K1); `anchor_development` statt `anchor_first_contact` als Ablehnungsgrund 4 (K4/S10, einer davon zusätzlich mit `level.up`); PULSE-Motiv `null` bei gewöhnlicher Ankunft 2 (K12 E10-05); Hinweisschlüssel mit Inhaltsversion 2 (K12a); Gegnersprint 1 (K9); PRICE STANDS 1 (quill-244#86, K6/S13); `skill.learned` mit `goal` 1 (K1). Welthashes ändern sich in 267/298 Fällen durch neue Zustandsfelder (`marks`, `need`/`goal`). Die Prompt-Fingerabdrücke waren in .281 offen; sie sind hiermit erstmals vollständig abgeglichen.

### 5.4 Node-Hostkampagne `r282_campaign`

Eine neue .282-Kampagne im Node-Hostpfad (`prepareGenerationAsync`, `processReplyAny`, `runExtraction`, `onEditedV4`, `onSwipedV4` wie in `index.js`), geskripteter Planner, Extractor und Brettgenerator, Seed 7:
1. Erster Story-Zug: genau eine Zeile „SETTLEMENT — Alderwatch, where his story begins: known for … Landmark … Custom …“, kein „first visit“; im nächsten Zug nicht mehr.
2. Registrierung an der Theke (bezahlt).
3. Startbrett: Antwort ohne jede Einstiegsjagd (drei Wildschweinjagden Stufe 5, Räumung, Vertrag v2 mit Teilstufe, Ersatzjagd Stufe 5) → genau eine Engine-Einstiegsjagd (Stufe 1, minor, ein Wolf, Population [1,1]) anstelle eines Wildschweinaushangs, ein Brettaufruf.
4. Solokampf (relative Bänder) gegen zwei Wölfe: Alarics „Sprint weg“ ENGAGED → MEDIUM als ganzer Zug; der Wolf, den ein Schritt nicht erreicht, sprintet MEDIUM → SHORT → ENGAGED ohne Biss; der Erzähler erhält den Sprint.
5. Vertragsort: REACH gebunden; das Siegel, gefunden bei einem TAKE einer Münze, bleibt am Ort (Ankerbesitz).
6. Theke: Jagd voll, Vertrag v2 auf ausdrückliche Wahl der Teilstufe (Betrag wie veröffentlicht, Siegel nicht eingezogen); Regenerate und Swipe der Antwort ohne Doppelbuchung und ohne Planneraufruf.
7. Händler: Preiserhöhung in derselben Begegnung „PRICE STANDS“, Teilkauf zum stehenden Preis; Edit der Kaufnachricht: einmal neu gebucht.
8. JSON-Speichern/Laden, Spiel fortgesetzt; ganzer Chat: Logschlüssel, `validateState` an jeder Spielergrenze, linearer Prüfer, Fold des gespeicherten Chats.

Gruppenlinie mit Begleiter und Goblin Chief laufen im selben Hostpfad auf der aufgezeichneten User22-Kampagne (`r282_k9` „S1 Goblin Chief“, „S2 planner“).

### 5.5 Isolierter SillyTavern-Lauf `campaign282`

Isolierte Sandbox (`/tmp/avereth-st-sandbox`, SillyTavern 1.19.1, Node 22, Chromium), Mockprovider, kein Providerrequest, persönliches Profil unberührt; `npm run smoke:st:check` vorab grün; Aufruf `node tools/st_live/isolated.mjs --mode campaign282`. Der Lauf ist der von .281 (campaign279 mit Vertrag v2, Regenerate, Edit) auf diesem Build mit den .282-Schritten:
- **Startbrett (S14):** Die Generatorantwort hat keine Einstiegsjagd (der „Pasture wolf“ von .281 als Zweierrudel Stufe 2); das Brett trägt „Cull one wolf at the west pasture“ (Stufe 1, Population [1,1]) als Karte, 5 Karten, ein Brettaufruf. Gegenlauf mit dem Brett von .281: dessen eigene Einstiegsjagd bleibt unverändert (68/68).
- **Startstadt (E3-C):** die SETTLEMENT-Zeile „…, where his story begins: known for …“ genau im ersten Erzähleraufruf der Kampagne.
- **Sprint (S2):** Im Kampf auf der Gruppenlinie mit Hild bietet der Aktionsentwurf „Sprint heran (ganzer Zug, zwei Bänder)“ und „Sprint weg (…)“; „Sprint weg“ über das Panel bucht Alarics ganzen Zug (Linie 0 → −2, kein Schlag), nur Erzähler und Extractor werden aufgerufen.

**Ergebnis: OK 69/69** auf Build 4.3.0-c.6.6.282, 0 Seitenfehler ([Notizen](abnahme_282/host_campaign282_notes.json)).

**Laufgeschichte.** Die ersten Läufe scheiterten an den Kampfprüfungen von campaign279, nie an einer .282-Prüfung: Ein Produktkampagnen-Seed ist zufällig, und die erste Katakombensektion hält dann zwei oder drei Skelette. Mit zwei beenden Alarics Eröffnungslanze und Hild den Kampf im Eröffnungszug (Diagnose des Eröffnungslogs; kein Sprint beteiligt), und es gibt kein Panel zu prüfen. Das war in .281 ebenso möglich. Daneben wurden drei Werkzeugfehler korrigiert:
- eine veraltete Versionsprüfung (`plan-c0.3` → `plan-c0.4` in `aliasBooksFlameLance`);
- zweimal das Lesen des Kampflogs aus `encounter.ended` (ohne Log);
- ein zu enger Wächter des Seed-Pins.

Seither setzt der Modus den Seed 11 als Vorbedingung vor dem ersten Story-Zug in den Startrecord und danach zurück. Seed 11 ergibt drei Skelette, offline mit der Engine bestimmt. Die vollständige Liste der Läufe mit Ursachen steht im Paketprotokoll, Abschnitt „Gesamtabnahme und Version“.

## 6. Erhaltene Funktionen

- Gegnerverhalten außerhalb von S1: instinktive Tiere, erklärte Ziele, Schutzbefehle; Flucht und Fluchtmalus; keine Reaktionsangriffe; First Strike bleibt abgeschafft.
- Kontextbudget 2.400, Regelkontingent 800, Kappen PLACES 24 / ANCESTRY 24 / OBJECTS 16 / QUESTS 6 / PRESENT 12; Schalter aus byte-gleich (`r281_directories`).
- Hinweisplatz: ein Würfel, Chance/Art/PULSE-Verteilung, kein Pflichtplatz, kein Zusatzaufruf, Schalter `hintSlot`.
- Spätere Gildenbretter, Brettprüfungen (Habitat, Konflikte, Wissen), Quotenreparatur.
- Leichen-TAKE (S5), `#abandon` (S12/S15), Abrechnungsbeträge wie veröffentlicht.
- Revision: Regenerate, Swipe, Edit ohne Doppelbuchung; JSON-Speichern/Laden.
- Alte Planner-Antworten ohne `sprint` und alte Extractor-Antworten mit `distinct_from` als String werden weiter gelesen.

## 7. Prompt- und Kontextänderungen je Rolle

| Rolle | Änderung | Paket |
|---|---|---|
| Planner (`plan-c0.4`) | Feld `move.sprint` (true/null) mit Regel- und HUD-Bindungszeile; Kampfsystemnachricht nennt den Sprint; Fakten zeigen „sprinted“ | K9 |
| Extractor (`delta-1.21`, Katalog) | `distinct_from` ID oder Liste; Personenkontinuität; Katalog schützt Handbuch des Lernziels und Lieferziel samt Kette, keine widerlegten Orte, Namen ab 3 Buchstaben | K5, K11, K13 |
| Brettgenerator (`board-5.7`) | eine Startbrett-Zeile zur Einstiegsjagd (nur erstes Brett) | K3 |
| Erzähler (Kontextblock) | Startstadtvorstellung einmal im ersten Story-Zug; Sprintzeile im Kampfrecord; bis 8 Korrekturen à 600 Zeichen; „Carried“-Zeile bei Nennung eigener Dinge; Ersatzstufe für nicht ausgelieferte NAMED-Karten; Hinweise/NOT HERE nach Alarics Wissen | K5, K9, K11, K12 |
| Narratorvertrag | inhaltlich unverändert; Revisionszeile `4.3.0-c.6.6.282` | Abschluss |

## 8. Zurückgestellt (mit Grund)

- **E10-02** Hinweissperre nur bei tatsächlich ausgelieferter Gelegenheit: verlangt die Kopplung von Kontextpackung und gefaltetem Hinweis über mehrere Module; im Standardprofil kein natürlicher Entfall gemessen.
- **E11-06** gemeinsame Gesprächspartnererkennung für „I nod“ mit zwei Personen: kein Umbau; Hinweis bleibt im unklaren Fall zurückhaltend.
- **E2-B** typisiertes Herkunftsfeld: nicht beauftragt (E2-A gewählt).
- **Grenze 1-1** (Altstände vor .281 Etappe 7) und **2-8** (S9-Wortgleichheit), §4.
- Weiterhin außerhalb von .282 (Auftrag): F12/F6, D1b–D3, obere F-Dungeons, Rang D, B Paket 3, C-3 Schritt 3.4, C-4, weitere Siedlungen, vereinheitlichte Geometrie, Assets.

## 9. Beobachtungspunkte für die natürliche Abnahme

1. Sprint: liefert der Planner `sprint: true` nur bei Absicht; Kampfdauer und Kiting nach S1/S2; ob S3 später nötig wird.
2. Goblin Chief und andere taktische Gegner: Verfolgung von Fernkämpfern ohne Dauerjagd.
3. `distinct_from` als Liste in natürlichen Extractor-Antworten; Namensvetter-Rückfragen.
4. Startbrett: Einstiegsjagd sichtbar und spielbar; „S14 limit“-Notizen.
5. Startstadtvorstellung: Länge und Übernahme durch den Erzähler.
6. Händler: „PRICE STANDS“ im Gesprächsfluss; Rückfrage bei „Deal.“.
7. Haltung (S11): ob echte Feindseligkeit mit Zielangabe gemeldet wird.
8. E-Ausrüstung nach S6/S7; F-Gegner mit Qualitätswaffen.
9. Hinweisplatz und PULSE-Motive (neutral bei historischen Populationen).
10. Flüstern per Pronomen bei mehreren Zuhörern; E1-02 Bearbeitung außerhalb der Erweiterung; E3-03.

## 10. Installation (nur nach ausdrücklicher Freigabe)

Gegenüber .281 werden **zwei Dinge ersetzt und eines neu importiert:**
- **Extensionordner:** `avereth-engine` vollständig ersetzen durch den Stand [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) von `experiment/211-openrouter-helper-single-runner` (`c31c7847` plus Restkorrektur GPT-282-R1/R2, §12); nicht darüberkopieren.
- **Description der Avereth-Karte:** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Inhaltlich unverändert gegenüber .281; neu ist nur die Revisionszeile `Contract revision: 4.3.0-c.6.6.282`.
- **World Info (Lorebook):** `avereth-engine/lorebook/Avereth_World_Lore_v0.14.json` erneut importieren (ersetzt den bisherigen Import). Geändert sind nur die Einträge #47–49 (LOCATION SEED Alderwatch, Glassmere, Ashbridge): Spezialität, Wahrzeichen und Brauch stehen jetzt als SETTLEMENT-Zeile der Engine, die übrigen Details bleiben offen. Wer den Import nicht ersetzen will, kann die drei Inhalte einzeln übernehmen.

**Neue Kampagne je Build.** Eine laufende Kampagne wird nicht fortgesetzt (keine Save-Migration). Kampagnen aus Builds vor .281 Etappe 7, in denen im Kampf `#assign` gebucht wurde, falten unter .282 nicht (Grenze 1-1).

**Einstellungen:** unverändert; keine neuen Schalter. Flexibles Budget 2.400 und die vier Schalter aus .281 bleiben an. Persönliche ST-Einstellungen nicht ändern.

**Geändert gegenüber .281** (Produktdateien): `content/deltas.json`, `lorebook/Avereth_World_Lore_v0.14.json`, `manifest.json`, `package.json`, Narratorvertrag v4 (Revisionszeile);
- `src/`: `action_composer.js`, `action_input.js`, `combat.js`, `context.js`, `delta.js`, `display.js`, `economy.js`, `engine.js`, `host.js`, `knowledge.js`, `party.js`, `party_line.js`, `progression.js`, `skill_composer.js`, `state.js`, `threads.js`, `util.js`;
- `src/ui/model/`: `combat_line.js`, `growth.js`, `panes.js`;
- `src/v4/`: `anchors.js`, `catalog.js`, `commands.js`, `contract_terms.js`, `domain.js`, `extract.js`, `growth.js`, `guild.js`, `hint_slot.js`, `identity.js`, `living.js`, `loot.js`, `place_book.js`, `planner.js`, `pulse.js`, `runtime.js`, `settlement.js`, `trade.js`, `world.js`.

`index.js`, `style.css`, `regex/`, `content/commands.json`, `rules.json` und die übrigen Inhalte sind unverändert; außerhalb von `avereth-engine` nichts.

**Im Spiel anders als in .281:**
- **Kampf:** „Sprint heran/weg“ im Aktionsentwurf und als Freitext; Gegner, die ein Schritt nicht erreicht, sprinten heran; taktische Gegner (Goblin Chief) verfolgen gefährliche Fernkämpfer; Begleiter mit Schutzbefehl bleiben beim Schützling.
- **Gilde:** das erste Brett hat immer eine Einstiegsjagd; Teilabrechnung auch, wenn die Antwort ihn weiterführt; Siegel zeigt den aktuellen Stand; vergebene oder verlorene Sachen werden nicht mehr angenommen.
- **Gegenstände:** ein zweites gleichnamiges Stück nur mit eigener Quelle; Ankersachen nur durch den TAKE, der sie meint.
- **Handel:** keine Preiserhöhung in derselben Begegnung; „Deal.“ bei mehreren Positionen wird geklärt; unveränderte Positionen behalten Verkauftes.
- **Ausrüstung:** NPC-Waffen nach derselben Tabelle wie Marktware; nur nach Art benannte Erstwaffen rangpassend.
- **Personen:** Namensvetter bleiben getrennt oder werden erfragt; Hinweise nennen Unbekannte nach Erscheinung.
- **Welt:** Startstadt einmal vorgestellt; neutrale Motive für nur historisch bekannte Populationen.
- **Lernen:** gleiche Technik nur bei gleicher Leitdisziplin; gekauftes und gelesenes Handbuch ist die Quelle.

**Zurück:** den gesicherten Extensionordner, die gesicherte Description und den bisherigen World-Info-Import zurücksetzen.

## 11. Empfehlung und nächste Schritte

1. **Technisch GO für den unabhängigen GPT-Diffreview** `8d49ec3a → c31c7847`, belegt durch §5.
2. Danach die **natürliche Abnahme** nur mit gesondert ausdrücklich freigegebenem Budget; keine persönliche Spielfreigabe durch diesen Bericht.
3. Spätere Fachaufträge unverändert: E2 mit oberen F-Dungeons, D1b–D3 nach Bewährung von D1a, F12/F6 nach Hostmessung; IMM nach eigener Freigabe.

## 12. Gezielte Restkorrektur nach dem GPT-Diffreview: GPT-282-R1 und GPT-282-R2

Der unabhängige GPT-Diffreview von .282 war positiv und ließ zwei Befunde zur gezielten Prüfung offen. Beide wurden bestätigt und in [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) korrigiert: eine Änderung in `src/v4/world.js`, keine neue Version, keine Vertragsänderung. Geprüft wurde nur gezielt; die Gesamtabnahme in §5 bleibt die Abnahme von `c31c7847` und ist für den Korrekturstand nicht wiederholt. Einzelheiten im [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/920d1d7b8e4e5bcf0927bbdf91431c52473b4310/avereth-engine/docs/BUILD_282_KORREKTUREN.md), Abschnitt „Gezielte Restkorrektur“.

### GPT-282-R1 – mechanische Kampfhaltung: bestätigt

**Ursache.** `stanceShown` prüfte Urheber, Ziel und Verneinung, nicht aber, ob die Tat die gemeldete Haltung trägt. „Maren smiled at Alaric“, gemeldet als `hostile`, buchte −20 und gab ihr die Gewaltfreigabe (`mayOpenFight`). „Good morning, Alaric“, gemeldet als `ally`, machte sie zur Verbündeten.

**Änderung** (`stanceRefusal`, nur mit vorhandenen Lesern):
- `hostile` verlangt einen Angriff der Person (`attackCommitted`) im Satz des Belegs oder in den Nachbarsätzen.
- `ally` verlangt einen Angriff der Person auf jemand anderen als Alaric oder eine Zusage in eigenen Worten in erster Person.
- Sonst bleibt der Beleg sozial (`attitude_social`).
- `stand_down`, `attackCommitted`, die S11-Trennung und die NPC-Autonomie sind unverändert.

**Tests.** `tests/v4/r282_r1r2.test.js` 1–2: auf `c31c7847` rot, jetzt grün, mit Schutzfällen (Angriff; Angriff im Folgesatz; Zusage; Angriff auf einen Gegner Alarics). Angepasst ist `r281_c1`: Sein Beleg war eine gezogene Waffe, also die geschlossene Lücke.

**Grenze.** Feindselige Gesten ohne Angriff (gezogene Waffe, Stoßen) bleiben sozial, bis die Geschichte angreift. Zusagen ohne Erstperson-Form bleiben ebenfalls sozial.

### GPT-282-R2 – konkrete TAKE-Autorität und Herkunft: bestätigt (beide Teile)

**Ursache.** `takeStepsFor` las die Besitzautorität über ein gemeinsames Wort (`sameWant`): Ein TAKE „brass buckle“ nahm das gleichzeitig gemeldete Messingsiegel des Vertrags in Alarics Hand. Außerdem zählte `takeArrival` jede nicht gekaufte Übergabe als Ankunft des TAKE: Ein Ausdauertrank, den Wren ihm während seines TAKE eines Heiltranks reicht, ersetzte dessen Erwerb, und der Heiltrank entstand nicht. Die Auswahl der bedingten USE las ebenfalls ein gemeinsames Wort.

**Änderung.**
- Besitzautorität und bedingte USE lesen `sameGoods`: Die Wörter des einen Namens müssen alle im anderen stehen („the brass seal“, „the seal“).
- Ein Ding, das in dieser Antwort in der Hand einer lebenden Person entsteht und ihm übergeben wird, ist deren Geschenk. Es zählt nur als Ankunft des TAKE, wenn es dessen Ware ist.
- Ein vorher bestehendes Ding, das per ID übergeben wird, bleibt der Erwerb seines TAKE von dieser Person.
- Kein Herkunftsfeld; E2-A bleibt verbindlich.

**Tests.** `tests/v4/r282_r1r2.test.js` 3–4: auf `c31c7847` rot, jetzt grün. Schutzfälle: „the brass seal“ nimmt das Siegel; das Geschenk bleibt seines, der genommene Trank wird getrunken; C19, die per ID übergebene Tasche, bleibt sein Erwerb.

**Grenze.** Eine Namensvariante ohne Wortinklusion („the miller's seal“) gibt keine Besitzautorität: Das Ding bleibt gefunden, ein weiterer TAKE nimmt es. Ein ohne Geber direkt in seiner Hand gemeldetes Geschenk ist nicht von einem Fund unterscheidbar.

### Ausgeführte Prüfungen

`r282_r1r2` 4/4 und die unmittelbaren Schutzdateien (Haltung, Gewaltgrenze, alle `tests/v4`-Dateien mit TAKE-Befehlen, `continuity210_objects`, `r282_k2`, `r282_k3`): 374/374 grün.

Nicht ausgeführt, wie beauftragt: Node-Suite, Replay, Hostkampagne, SillyTavern, Provider. GPT-282-R3 und die Beobachtungspunkte (§9) bleiben unverändert.

