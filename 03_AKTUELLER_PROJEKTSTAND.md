# Avereth Engine – aktueller Projektstand

**10.12.2026 · Architekturtransformation: Korrekturrunde 1 (1 von höchstens 2) auf dem Experimentbranch umgesetzt und ohne Modellkosten technisch wieder abgenommen; keine Produktfreigabe.** Als Nächstes folgt ausschließlich die gezielte GPT-Restabnahme der tatsächlich vorgenommenen Korrekturen; danach legt der Nutzer Testmodell und Budget der natürlichen Modelltests fest. Reguläre .287 bleibt auf `851f6278`; K0–K3 und B3 sind abgeschlossene Experimente, keine Produktübernahme. Letzter persönlicher Originalrun User26 (.286).

[Abnahme .287](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [User26 Originale und Reviews](testrun_10b/user-20261207-020724-286/README.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/REGISTER.md)

## Beschlossene Entwicklungsrichtung

**Mechanik = Engine + erzählerische Details des Narrators. Szenen = Narrator + Engine als Speicher und Wiederaufruf.** Die Engine soll eine dauerhaft wiedererkennbare Welt mit wiederbesuchbaren Orten und etablierten NPCs ermöglichen, nicht die Micro-Geografie jeder Szene simulieren. Gewöhnliche Unterorte, Wegbiegungen oder Tierbauten werden nicht mechanisch benötigt; Zeit und tatsächliche mechanische Folgen bleiben. Möglichst unkomplizierte Narrationsübernahme und zuverlässige Fortsetzung nach einem gelegentlichen Modellfehler sind das Ziel.

Verbindlich: [Architekturentscheidung](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) · ENT-409/410 · [§13 Abschlussfachplan](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) · [Nutzerfreigabe §14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · ENT-411–417. Alle zehn Wahlentscheidungen und die ergänzende Wirtschaftsfestlegung sind dokumentiert; Fachplanung abgeschlossen. Einheitswährung Gold, ganzzahliges Guthaben, Standard- und kreative Angebote (Waren/Dienste) im gemeinsamen HUD/Freitext-Kaufpfad sind beschlossen (§13.2.3). Die Umsetzung erfolgte als beauftragtes Experiment in den fünf Paketen aus §13.9 (unten); keine Produktübernahme.

## Verifizierte Referenzen

Remote-Abgleich (10.12.2026): main vor dieser Dokumentation `bcc02ac0` (technischer Abschlussreview Claude), fortlaufender Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` unverändert `851f6278` (.287), Architektur-Experimentbranch `experiment/287-architecture-simplification` auf `0b51b0e1` (Korrekturrunde 1). K3-Experimentbranch `experiment/287-codex-ab-control-optimisation` auf `ac67d8aa`, B3 zuletzt `e4215721`. Aktuelle Remote-HEADs vor neuer Arbeit erneut prüfen.

| Zweck | Belegter Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` |
| Technisch abgenommener regulärer Kandidat | **[`.287 · b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)** (Produkt mit GPT-287-01–04), Abschlusscommit [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c) · [Abnahme §17](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#17-gpt-restkorrekturen-gpt-287-0104); erster .287-Produktstand `0f3ef322` (Abschluss `fc7a5c4d`) |
| Zuletzt GPT-geprüfter und gespielter Stand | [`.286 · bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f) (User26) |
| Lorebook-Endkandidat v0.15 | [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) auf dem Entwicklungsbranch (über `23f1dbff` und dem ersten Kandidaten `8d6c0d52`, Basis `bcfd7a58`): nur Lorebook, Tests, Messwerkzeuge in `tools/` und Doku; `src/` und `content/` unverändert, Engine `.286`. GPT-Gegenreview GPT-L15-01–03 und Nutzerbewertung der offenen Fragen eingearbeitet; im Auftrag .287 vom Nutzer als abgeschlossen bezeichnet und Basis von .287; noch nicht installiert (User26 spielte `bcfd7a58` mit Lorebook v0.14). [Abschlussbericht §11](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026) |
| Persönlicher Test | User26 auf `bcfd7a58` gespielt (07.12.2026), archiviert und geprüft. GPT-Restreview in der Zusammenarbeit abgeschlossen (GO als möglicher User27-Kandidat, keine persönliche Freigabe); tatsächlicher Installationsstand nicht neu belegt. Keine allgemeine Produkt-/Beta-Freigabe. |
| Engine / Verträge | `4.3.0-c.6.6.287`; Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8`, Erzählerkarte `4.3.0-c.6.6.282` |
| Replay-Referenz | `b4abc8ab` (.287 mit GPT-Restkorrekturen), zuvor `0f3ef322` (.287) und `851cb84a` (.286); 2235 Batch-/298 Modern-Fälle |
| Technische Evidenz | .287 GPT-Restkorrekturen: 10 Zieltests rot an `fc7a5c4d`, grün am Produkt; `npm test` 4212 Tests (6 Bewegungstests auf den beabsichtigten Hallenbrettaufruf angepasst); Batch 55 und Modern 5 Abweichungen einzeln begründet, danach Rebase und 0 Abweichungen; ST isoliert 72/72. .287 Implementierer: Release 4211/4211 mit beiden Korpusvergleichen gegen die neue Referenz ohne Abweichung, ST isoliert 72/72; Rot/Grün je Paket. .286: Release 4181/4181, ST 70/70, Reise-Smoke 53/53, GPT-Gegenreviews. |
| Letzter persönlicher Originalbeleg | [User26 .286](testrun_10b/user-20261207-020724-286/README.md), Ashbridge/Mage, M0–M24, Seed 4140012654 |
| Historische Vergleichsstände | .284 `0fe1ba53`, .285 `fcb0343e`, C-offen2 `caff68c4`, K2 `337acff1`; [Branchrollen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| K0–K3 und B3 | K0 `2d12cdd2`, K1 `3eed710d`, K2 `561deb9a`, K3 `ac67d8aa`; B3 `e4215721`. K3 Release 4299/4299, ST isoliert 72/72, Codex unabhängig Release/Replays bestätigt; 22 natürliche Läufe, 1170 Eingaben, keine belastbare Gesamtüberlegenheit, konkrete Regressionen. Keine unveränderte Übernahme. [Gemeinsamer Bericht](recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md) |
| Architekturtransformation (Experiment) | `experiment/287-architecture-simplification` ab A0 `851f6278`. Paket 1 `89a0e855`/`a8bd4cb7`, Paket 2 `3afc89f8`/`ca87eeba`, Pakete 3/4 `ac79312e`/`8df0b65b`/`5ba2a922`, Paket 5 `dd8336f7`–`e8b14676` (letzte Produktänderung `720e7466`). Release 4.250/4.250 mit neuer Batch-/Modern-Referenz `720e7466`, `test:tools` 249/249, ST isoliert 72/72, Module 398/400 und 403/406 (rot nur Altbefunde R2 und TECH-17), Handel 46/46, Streaming 59/59. Korrekturrunde 1 (1 von höchstens 2) `29fe8a4a`, `6a352d6b`, `b1436de0`, `b7e4dc9a` (letzte Produktänderung), `0b51b0e1`: CLAUDE-ARCH-R01/R02/R11 und GPT-P5-01–05 behoben, Gebietsreplayprobe, Schutztests, Vertrag, Zielkorpus ohne Quote; neue Batch-/Modern-Referenz `b7e4dc9a`, Release 4.306/4.306 (435 Dateien; Batch 0 abweichend, Modern 0 offen), `test:tools` 249/249, ST isoliert 72/72, keine engine-bedingte P-Fehlbuchung im Zielkorpus. Keine natürlichen Läufe, kein persönlicher Test, keine Versionsanhebung. [Bericht Korrekturrunde 1](recherche/AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md) · [Bericht Paket 5](recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md) · [Kanonentwurf](recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md) · Pakete [1](recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_1.md), [2](recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md), [3/4](recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md) |
| main | Dokumentation, Projektverwaltung und Originalarchive, kein Produktcode |

<a id="stand"></a>

## Abgeschlossene Etappen seit .283

- User23/24: READY-Anzeige, lokale Händlersuche und Handels-HUD korrigiert; IMM technisch abgenommen; .284 F12-1 kompakte Speicherform.
- User25: Reisefehler führten zu Grundsatzuntersuchung und .285 E0–E4a. ABC, ABC2 und OPT als abgeschlossene Experimente; C-offen2 ausgewählt, K2 nicht als Gesamtpaket übernommen.
- .286: offene Bewegungsautorität, gesicherte Kontinuitätsregeln, Inventartor, GPT-OPT-01–05 und GPT-286-01 bearbeitet. Die beabsichtigte Änderung gilt nach ENT-402–405. Keine neue Charakterbeschreibung, Lore, Klassen- oder Balanceänderung.
- User26/.287: Gildenbrett vor der Ankunftserzählung als Weltbestand mit ehrlichem Brettzustand (QUEST-06, ENT-406). Offener Grund um Alaric ist seine Szene, Zeichenweg ohne Ankunft (ENT-407). Jagdsuche geht mit Zeit weiter (ENT-408). Brettgenerator schlanker, Edit ohne Neugenerierung. GPT-U26-01–07 bearbeitet. GPT-Restkorrekturen GPT-287-01–04: Brett auch nach Ankunft über Mitternacht oder aus einer anderen Siedlung vor der nächsten Erzählung in der Halle, nie vom falschen Tag; Jagdsuche mit eigener Zeit und ab dem ersten Versuch nur das Gesuchte; durchgehende User26-Kette. Technisch abgenommen; GPT-Restreview in der Zusammenarbeit abgeschlossen, keine persönliche Freigabe.
- Detailberichte und Originale im [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), [Forschungsarchiv](recherche/archiv/README.md) und [Runindex](testrun_10b/README.md). Frühere Planfassungen sind historische Fachquellen, keine erneut beauftragte Arbeit.

## Nächste Schritte

1. **Gezielte GPT-Restabnahme der Korrekturrunde 1:** nur die tatsächlich vorgenommenen Korrekturen K1-01–10 anhand des [Berichts](recherche/AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md) und `avereth-engine/docs/ARCH5_ABNAHME.json`; keine weitere allgemeine Architekturprüfung. Korrekturrunde 2 ist nicht beauftragt.
2. **Danach Nutzerentscheidung** über Testmodell, Providerbudget und die natürliche Spielabnahme (Stufe 5). Bis dahin keine kostenpflichtigen Aufrufe, kein persönlicher Test, keine Versionsanhebung, keine Übernahme des Experimentbranches.
3. **Kanon:** Der [Kanonentwurf](recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md) ersetzt `02_DESIGN_KANON.md` nicht. Die Bereinigung erfolgt erst nach natürlicher Spielabnahme und ausdrücklicher Nutzerannahme (ENT-415). Atlas und größere Welterweiterung später (ENT-416).
4. .287-Installationshinweise bleiben in der [Abnahme §14](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#14-commit-verträge-installation); Lorebook v0.15 ist Basis von .287, User26 spielte v0.14. IMM-Medienprüfung, Wartezeiten und andere noch offene Beobachtungen bleiben erhalten. E4b bleibt gesperrt. Spätere Testuploads nach [01](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) behandeln.

Keine Save-Migration vor Beta. Keine neuen Providerkosten, Branchoperationen oder Produktarbeit durch diese Dokumentationspflege.

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

E2 mit oberen F-Dungeons, D1b–D3, F12/F6 nach Hostmessung, B Paket 3, C-3 Schritt 3.4/C-4 und weitere G-/I-Pakete bleiben gesondert zu beauftragen. Maßgeblich sind [Register](ideenregister/REGISTER.md) und [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md), nicht alte Planköpfe. Keine pauschale Umsetzung aller B–J-Fachpläne.

[Snapshot unmittelbar vor der Neuausrichtung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/99020a9846372d52476a6f770d70895e34a3151e/03_AKTUELLER_PROJEKTSTAND.md) · [Voriger ausführlicher Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/03_AKTUELLER_PROJEKTSTAND.md) · [Historischer Stand .283](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b9c61a0f/03_AKTUELLER_PROJEKTSTAND.md).
