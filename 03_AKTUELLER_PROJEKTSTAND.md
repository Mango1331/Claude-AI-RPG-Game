# Avereth Engine – aktueller Projektstand

**07.12.2026 · Engine .287 mit GPT-Restkorrekturen GPT-287-01–04 technisch abgenommen (Implementierer) · abschließender gezielter GPT-Restreview ausstehend.** User26 (.286) ist archiviert und geprüft. .287 korrigiert Gildenbrett (QUEST-06), lokale Szenenkontinuität und Jagdsuche; die GPT-Restkorrekturen schließen Brett bei jeder regulären Ankunft, Zeit und einheitliche Semantik der Jagdsuche sowie die durchgehende User26-Kette ab. Keine persönliche Spielfreigabe; keine Modellmessreihe beauftragt.

[Abnahme .287](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [User26 Originale und Reviews](testrun_10b/user-20261207-020724-286/README.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/REGISTER.md)

## Verifizierte Referenzen

Remote-Abgleich (07.12.2026): main vor dieser Dokumentation `788b3179` (darin die fremde Codex-Untersuchung Reise/Ort/Szene, unverändert übernommen); einziger fortlaufender Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` auf `851f6278` (.287 mit GPT-Restkorrekturen auf Basis `d847e975`, .286 plus Lorebook v0.15). Aktuelle Remote-HEADs vor neuer Arbeit erneut prüfen.

| Zweck | Belegter Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` |
| Technisch abgenommener Kandidat (GPT-Restreview ausstehend) | **[`.287 · b4abc8ab`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b4abc8abb76923c8e0ed48a9bd0db388770a26eb)** (Produkt mit GPT-287-01–04), Abschlusscommit [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c) · [Abnahme §17](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#17-gpt-restkorrekturen-gpt-287-0104); erster .287-Produktstand `0f3ef322` (Abschluss `fc7a5c4d`) |
| Zuletzt GPT-geprüfter und gespielter Stand | [`.286 · bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f) (User26) |
| Lorebook-Endkandidat v0.15 | [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) auf dem Entwicklungsbranch (über `23f1dbff` und dem ersten Kandidaten `8d6c0d52`, Basis `bcfd7a58`): nur Lorebook, Tests, Messwerkzeuge in `tools/` und Doku; `src/` und `content/` unverändert, Engine `.286`. GPT-Gegenreview GPT-L15-01–03 und Nutzerbewertung der offenen Fragen eingearbeitet; im Auftrag .287 vom Nutzer als abgeschlossen bezeichnet und Basis von .287; noch nicht installiert (User26 spielte `bcfd7a58` mit Lorebook v0.14). [Abschlussbericht §11](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026) |
| Persönlicher Test | User26 auf `bcfd7a58` gespielt (07.12.2026), archiviert und geprüft. Nächster Test erst nach GPT-Restreview und Freigabe von .287. Keine allgemeine Produkt-/Beta-Freigabe. |
| Engine / Verträge | `4.3.0-c.6.6.287`; Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8`, Erzählerkarte `4.3.0-c.6.6.282` |
| Replay-Referenz | `b4abc8ab` (.287 mit GPT-Restkorrekturen), zuvor `0f3ef322` (.287) und `851cb84a` (.286); 2235 Batch-/298 Modern-Fälle |
| Technische Evidenz | .287 GPT-Restkorrekturen: 10 Zieltests rot an `fc7a5c4d`, grün am Produkt; `npm test` 4212 Tests (6 Bewegungstests auf den beabsichtigten Hallenbrettaufruf angepasst); Batch 55 und Modern 5 Abweichungen einzeln begründet, danach Rebase und 0 Abweichungen; ST isoliert 72/72. .287 Implementierer: Release 4211/4211 mit beiden Korpusvergleichen gegen die neue Referenz ohne Abweichung, ST isoliert 72/72; Rot/Grün je Paket. .286: Release 4181/4181, ST 70/70, Reise-Smoke 53/53, GPT-Gegenreviews. |
| Letzter persönlicher Originalbeleg | [User26 .286](testrun_10b/user-20261207-020724-286/README.md), Ashbridge/Mage, M0–M24, Seed 4140012654 |
| Historische Vergleichsstände | .284 `0fe1ba53`, .285 `fcb0343e`, C-offen2 `caff68c4`, K2 `337acff1`; [Branchrollen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| main | Dokumentation, Projektverwaltung und Originalarchive, kein Produktcode |

<a id="stand"></a>

## Abgeschlossene Etappen seit .283

- User23/24: READY-Anzeige, lokale Händlersuche und Handels-HUD korrigiert; IMM technisch abgenommen; .284 F12-1 kompakte Speicherform.
- User25: Reisefehler führten zu Grundsatzuntersuchung und .285 E0–E4a. ABC, ABC2 und OPT als abgeschlossene Experimente; C-offen2 ausgewählt, K2 nicht als Gesamtpaket übernommen.
- .286: offene Bewegungsautorität, gesicherte Kontinuitätsregeln, Inventartor, GPT-OPT-01–05 und GPT-286-01 bearbeitet. Die beabsichtigte Änderung gilt nach ENT-402–405. Keine neue Charakterbeschreibung, Lore, Klassen- oder Balanceänderung.
- User26/.287: Gildenbrett vor der Ankunftserzählung als Weltbestand mit ehrlichem Brettzustand (QUEST-06, ENT-406). Offener Grund um Alaric ist seine Szene, Zeichenweg ohne Ankunft (ENT-407). Jagdsuche geht mit Zeit weiter (ENT-408). Brettgenerator schlanker, Edit ohne Neugenerierung. GPT-U26-01–07 bearbeitet. GPT-Restkorrekturen GPT-287-01–04: Brett auch nach Ankunft über Mitternacht oder aus einer anderen Siedlung vor der nächsten Erzählung in der Halle, nie vom falschen Tag; Jagdsuche mit eigener Zeit und ab dem ersten Versuch nur das Gesuchte; durchgehende User26-Kette. Technisch abgenommen, GPT-Restreview ausstehend.
- Detailberichte und Originale im [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), [Forschungsarchiv](recherche/archiv/README.md) und [Runindex](testrun_10b/README.md). Frühere Planfassungen sind historische Fachquellen, keine erneut beauftragte Arbeit.

## Nächste Schritte

1. **Abschließender gezielter GPT-Restreview .287:** GPT-287-01–04 am Abschlussstand `851f6278` (Produkt `b4abc8ab`) nach [Abnahme §17.8](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#178-für-den-gpt-restreview). Danach Nutzerentscheidung über den nächsten persönlichen Test.
2. **Nächster persönlicher Test (erst nach Freigabe):** Installation nach [Abnahme §14](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#14-commit-verträge-installation): Engine-Ordner vollständig ersetzen, keine Spielstandmigration; Karte .282, Preset, Regex und Medien bleiben. Beobachtung: Gildenankunft per Freitext/HUD und erste Lesung, Jagd nach mehreren Tieren am selben Ort, Wartezeit des Ankunfts- bzw. ersten Hallenzugs ([Risiken §13](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#13-risiken-und-beobachtung), [§17.7](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#177-installation-und-risiken)). E4b bleibt gesperrt.
3. IMM: tatsächliche Medien-/Windows-/Browsererfahrung nach [A1–A12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) weiter offen, einzelne positive Nutzerberichte vorhanden. Performance: sperrende Extraktion und Wartezeiten (Ziel unter 60 s) getrennt beobachten.
4. Lorebook v0.15: Basis von .287; Installation zusammen mit dem nächsten freigegebenen Teststand ([§9](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#9-tests-werkzeuge-installation)).
5. Bei Upload der Testdaten: Originale und Feedback sichern, GPT-Review nach [01](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf), unabhängigen Claude-/Codex-Gegenreview und Nutzerentscheidung zum nächsten Patch. Kein automatischer Implementierungsauftrag.

Keine Save-Migration vor Beta. Keine neue kostenpflichtige Modellserie oder weitere Produktarbeit aus historischen Aufträgen ableiten.

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

E2 mit oberen F-Dungeons, D1b–D3, F12/F6 nach Hostmessung, B Paket 3, C-3 Schritt 3.4/C-4 und weitere G-/I-Pakete bleiben gesondert zu beauftragen. Maßgeblich sind [Register](ideenregister/REGISTER.md) und [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md), nicht alte Planköpfe. Keine pauschale Umsetzung aller B–J-Fachpläne.

[Voriger ausführlicher Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/03_AKTUELLER_PROJEKTSTAND.md) · [Historischer Stand .283](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b9c61a0f/03_AKTUELLER_PROJEKTSTAND.md).
