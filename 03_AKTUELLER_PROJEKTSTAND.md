# Avereth Engine – aktueller Projektstand

**06.12.2026 · Engine .286 · GPT-GO für den nächsten persönlichen Spieltest User26.** Die Reisearchitekturforschung und die technische Konsolidierung einschließlich GPT-286-01 sind abgeschlossen. Keine weiteren Pflichtkorrekturen vor diesem Usertest identifiziert; keine erneute große Modellmessreihe beauftragt.

[Installation und abschließender GPT-Gegenreview](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#15-abschließender-gpt-gegenreview-und-vorbereitung-user26-06122026) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/REGISTER.md)

## Verifizierte Referenzen

Remote-Abgleich (06.12.2026): main vor dieser Dokumentation `c1eb0dc7`; einziger fortlaufender Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` auf `d847e975` (Lorebook-Endkandidat v0.15; über `bcfd7a58` nur Lorebook, Tests, Messwerkzeuge in `tools/` und Doku, `src/` und `content/` unverändert). Testkandidat für User26 bleibt `bcfd7a58`. Aktuelle Remote-HEADs vor neuer Arbeit erneut prüfen.

| Zweck | Belegter Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` |
| Technisch abgenommener und GPT-geprüfter Testkandidat | **[`.286 · bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f)** |
| Lorebook-Endkandidat v0.15 | [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) auf dem Entwicklungsbranch (über `23f1dbff` und dem ersten Kandidaten `8d6c0d52`, Basis `bcfd7a58`): nur Lorebook, Tests, Messwerkzeuge in `tools/` und Doku; `src/` und `content/` unverändert, Engine `.286`. GPT-Gegenreview GPT-L15-01–03 und Nutzerbewertung der offenen Fragen eingearbeitet; nicht abgenommen und nicht installiert; abschließendes GPT-Gegenreview ausstehend. User26 bleibt auf `bcfd7a58` mit Lorebook v0.14. [Abschlussbericht §11](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026) |
| Persönlicher Test | User26 auf `bcfd7a58` vorgesehen; GPT-GO, Nutzerauftrag zur Vorbereitung. Installation/Runbeginn noch nicht belegt. Keine allgemeine Produkt-/Beta-Freigabe. |
| Engine / Verträge | `4.3.0-c.6.6.286`; Planner `plan-c0.6`, Extractor `extract-5.32`, Erzählerkarte `4.3.0-c.6.6.282` |
| Replay-Referenz | `851cb84a` (.286), durch Restpatch unverändert gültig; 2235 Batch-/298 Modern-Fälle |
| Technische Evidenz | Implementierer: Release 4181/4181, ST 70/70, Reise-Smoke 53/53 auf .286 vor Restpatch; Restpatch 1157/1157 und beide Replay-Korpora ohne Abweichung. GPT: statische Gegenreviews, keine eigenen erneuten Node-/ST-Läufe. |
| Letzter persönlicher Originalbeleg | [User25 .284](testrun_10b/user-20261203-033638-284/README.md), Alderwatch/Wolfsbau, M0–M22, Seed 3285751711; exakter installierter Commit nicht aus Git ableitbar |
| Historische Vergleichsstände | .284 `0fe1ba53`, .285 `fcb0343e`, C-offen2 `caff68c4`, K2 `337acff1`; [Branchrollen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) |
| main | Dokumentation, Projektverwaltung und Originalarchive, kein Produktcode |

<a id="stand"></a>

## Abgeschlossene Etappen seit .283

- User23/24: READY-Anzeige, lokale Händlersuche und Handels-HUD korrigiert; IMM technisch abgenommen; .284 F12-1 kompakte Speicherform.
- User25: Reisefehler führten zu Grundsatzuntersuchung und .285 E0–E4a. ABC, ABC2 und OPT als abgeschlossene Experimente; C-offen2 ausgewählt, K2 nicht als Gesamtpaket übernommen.
- .286: offene Bewegungsautorität, gesicherte Kontinuitätsregeln, Inventartor, GPT-OPT-01–05 und GPT-286-01 bearbeitet. Die beabsichtigte Änderung gilt nach ENT-402–405. Keine neue Charakterbeschreibung, Lore, Klassen- oder Balanceänderung.
- Detailberichte und Originale im [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), [Forschungsarchiv](recherche/archiv/README.md) und [Runindex](testrun_10b/README.md). Frühere Planfassungen sind historische Fachquellen, keine erneut beauftragte Arbeit.

## Nächste Schritte

1. **User26:** [ZIP des geprüften .286-Stands](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/bcfd7a58ceea147e98042579f993fde5d3c99a9f.zip), nur Engine-Ordner vollständig ersetzen. Bestehende Karte .282, Lorebook v0.14, Preset V4, Regex und lokale Bilder/Audio bleiben. Neue Kampagne beginnen; normale Spielweise statt erzwungener Grenzfälle.
2. Beobachtung: natürliche Freitext-/HUD-Reise, Ankunft und Ortsidentität, NPCs/Begleiter, Quest- und Weltkontinuität, unnötige Zusatzzüge. [Bekannte Restbeobachtungen](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#11-zurückgestellt-und-beobachtung) sind keine pauschalen Pflichtfixes. E4b bleibt gesperrt, bis das Gate gesondert nachgewiesen und freigegeben ist.
3. IMM: tatsächliche Medien-/Windows-/Browsererfahrung nach [A1–A12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) weiter offen, einzelne positive Nutzerberichte vorhanden. Performance: sperrende Extraktion und Wartezeiten (Ziel unter 60 s) getrennt beobachten.
4. Lorebook v0.15: abschließendes GPT-Gegenreview des Endkandidaten `d847e975` ([Bericht §11.7](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#117-für-das-abschließende-gpt-gegenreview)); Installation erst nach User26 ([§9](recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#9-tests-werkzeuge-installation)).
5. Bei Upload der Testdaten: Originale und Feedback sichern, GPT-Review nach [01](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf), unabhängigen Claude-/Codex-Gegenreview und Nutzerentscheidung zum nächsten Patch. Kein automatischer Implementierungsauftrag.

Keine Save-Migration vor Beta. Keine neue kostenpflichtige Modellserie oder weitere Produktarbeit aus historischen Aufträgen ableiten.

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

E2 mit oberen F-Dungeons, D1b–D3, F12/F6 nach Hostmessung, B Paket 3, C-3 Schritt 3.4/C-4 und weitere G-/I-Pakete bleiben gesondert zu beauftragen. Maßgeblich sind [Register](ideenregister/REGISTER.md) und [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md), nicht alte Planköpfe. Keine pauschale Umsetzung aller B–J-Fachpläne.

[Voriger ausführlicher Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/03_AKTUELLER_PROJEKTSTAND.md) · [Historischer Stand .283](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b9c61a0f/03_AKTUELLER_PROJEKTSTAND.md).
