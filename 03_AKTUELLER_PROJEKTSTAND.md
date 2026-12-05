# Avereth Engine – aktueller Projektstand

**05.12.2026 · Engine .286, endgültiger Produktcommit für den persönlichen Spieltest `bcfd7a58`: Konsolidierung der offenen Reisearchitektur.**
- C-offen2 ist die Bewegungsgrundlage, ergänzt um geprüfte Kontinuitätsregeln aus K2 und das Inventartor.
- Technische Abnahme des Implementierers liegt vor: Release grün, Replay 0 offen und neu basiert, ST-Standardkampagne 70/70, Reise-Smoke 53/53.
- GPT-Gegenreview §13: Architektur und Umsetzung bestätigt; Restbefund GPT-286-01 (Rast trotz versperrtem Zugang) bestätigt und in `bcfd7a58` korrigiert ([§14](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#14-bewertung-gpt-286-01-durch-den-implementierer-05122026)).
- **Nächster Schritt: abschließender GPT-Gegenreview.** Die persönliche Spielfreigabe folgt danach.
- E4b bleibt gesperrt.

[Abnahme .286](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/REGISTER.md)

## Verifizierte Referenzen

Remote-Abgleich für diese Übergabe: main vor diesem Dokumentationscommit `3ac91176`, Entwicklungsbranch `bcfd7a58`. Der Dokumentationscommit ändert den Produktstand nicht.

| Zweck | Belegter Stand |
|---|---|
| Einziger fortlaufender Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · `bcfd7a58` (GPT-286-01 korrigiert; Replay-Referenz `851cb84a` gilt unverändert) |
| Technisch abgenommener Produktstand (Implementierer) | **.286 · [`bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f)** (= `851cb84a` plus GPT-286-01), Engine `4.3.0-c.6.6.286`, Planner `plan-c0.6`, Extractor `extract-5.32`, Erzählerkarte .282; abschließender GPT-Gegenreview ausstehend; keine persönliche Spielfreigabe |
| Vorheriger Produktstand | .285 · `fcb0343e` (Reise/Ort/Szene E0–E4a); .284 · `0fe1ba53` (F12-1) mit User24-Korrektur `2dcdcd7a` |
| Aktive Replay-Referenz | Produkt .286 `851cb84a` (Batch 2.235, Modern 298 Fälle); die Kette seit .282 ist beendet |
| Experimentstände (unverändert, nicht gelöscht) | `experiment/abc2-reise`: A2 `61de352f`, C-offen2 `caff68c4`, C-modified `bd870c47`/`2510b130`, K1 `53b5b8c5`, K2 `337acff1`; `experiment/285c-open-arrival` `a22d03a5` |
| Letzter archivierter persönlicher Test | **User25 .284**, Alderwatch/Wolfsbau, M0–M22, Seed `3285751711`, [Originale und Review](testrun_10b/user-20261203-033638-284/README.md) |
| Davor | User24 .283 (Glassmere, M0–M62), [Originale, Reviews, Fixpatch](testrun_10b/user-20261202-204327-283/README.md); User23 .283 (Ashbridge, M0–M44) |
| Tatsächlich im persönlichen SillyTavern installiert | aus Git nicht ableitbar; zuletzt belegt Build .284 im User25-Export |
| main | Dokumentation und Originalarchive; Produktcode ausschließlich auf dem Entwicklungsbranch |

<a id="stand"></a>

## Abgeschlossene Etappen seit .283

- **User24 und .284:**
  - Lokale Händlersuche und Handels-HUD (`2dcdcd7a`, ENT-400); ausdrücklich begrenzter Weg zur Beobachtung zurückgestellt (ENT-401).
  - F12-1 kompakte Speicherform (`0fe1ba53`, Build .284).
  - Performance-Forschung .283 mit GPT-Gegenreview.
  - [User24](testrun_10b/user-20261202-204327-283/README.md).
- **User25 .284 und Reise-/Ortsuntersuchung:**
  - Persönlicher Run.
  - Grundsatzuntersuchung über neun Runs mit Gegenreviews von Claude und GPT Work.
  - [Fachplan Reise/Ort/Szene 3.1](recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md) nach drei GPT-Reviewrunden (`1a055b4e`).
- **.285 (`fcb0343e`):**
  - Einheitliche Reise-, Orts- und Szenenbuchung in E0–E4a: Abnahmegerüst AK1–AK5, lokaler Auflöser, Szenenbindung, Planner-Vertrag `relation/mark/after/guide/alone`, Rückbau der Engine-Sonderwege.
  - E4b nur nach eigenem Gate.
  - Protokoll `avereth-engine/docs/BUILD_285_REISE_ORT_SZENE.md` am Entwicklungsbranch.
- **ABC und ABC2 (OpenRouter, keine Produktänderung):**
  - [A/B/C-Pilot](recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md): 0,4838 USD.
  - [Langläufe A2 / C-offen2 / C-modified](recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md): 959 Züge, 2,2419 USD.
  - Ergebnis: Die strenge Endprüfung verwarf strittige richtige Ankünfte; die offene Autorität ist die bestbelegte Grundlage.
- **OPT ([Bericht](recherche/AVERETH_OPT_REISEKONTINUITAET.md), 2,1784 USD):**
  - Kandidat K2 (C-offen2 plus Kontinuitätsregeln) gegen C-offen2.
  - GPT-Gegenreview §15 empfiehlt C-offen2 als Grundlage und einzelne geprüfte K2-Bausteine statt des Gesamtpakets; GPT-OPT-01–05.
- **.286 ([Abnahme](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md)):**
  - Offene Bewegungsautorität als Produktregel mit verbindlichen Ausnahmen (ENT-402): Ortsidentität, eigenes Limit, dritte Siedlung, passierte Orte, Hindernisse, Dungeon, PULSE-Halt, Kampf, Bedingungen, `no_go`.
  - Übernommen: A1 eng, A3, A4, G1, B3, Q1, „let's“, JSON-Ausgleich, D1, D2 – ohne Schalter (ENT-403).
  - Nicht übernommen: W1, B2; B1 zurückgestellt (ENT-404).
  - Inventartor am aufgelösten Objekt (ENT-405).
  - GPT-OPT-01–05 bestätigt und behoben; neun Befunde der unabhängigen Codeprüfung behoben.

## Nächste Schritte

1. **Abschließender GPT-Gegenreview .286** zu [§14](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#14-bewertung-gpt-286-01-durch-den-implementierer-05122026) (GPT-286-01). Danach gesondert über eine Installationsanleitung und die persönliche Spielfreigabe auf `bcfd7a58` entscheiden.
2. **Persönliches Spiel als Maßstab:** natürlicher Reisefluss, wenige Zusatzzüge, NPC-Kontinuität. Beobachtungspunkte in [Abnahme §11](recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#11-zurückgestellt-und-beobachtung). Keine neue große Messreihe für Einzelregeln.
3. **E4b** bleibt gesperrt, bis das Gate gesondert nachgewiesen ist.
4. **IMM** [A1–A12](recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) bleiben bis zu tatsächlichen Nutzerbelegen offen. Die Performance (sperrende Extraktion, Ziel unter 60 s) bleibt gesonderter Forschungsauftrag.

Keine allgemeine Produktfreigabe, keine Beta, kein Produktmerge. Spielstandskompatibilität über Builds hinweg bleibt vor Beta nicht erforderlich. Budget und neue Produktarbeiten werden nicht aus alten Chats fortgeschrieben.

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

Weiterhin nur nach gesondertem Auftrag: E2 mit oberen F-Dungeons, D1b–D3, F12/F6 nach Hostmessung, B Paket 3, C-3 Schritt 3.4/C-4 und weitere G-/I-Pakete. [Register](ideenregister/REGISTER.md) enthält den getrennten Entscheidungs- und Umsetzungsstand, [07](07_ROADMAP_NACH_10B_ENTWURF.md) die strategischen Richtungen.

Die vorige Fassung (Stand .283, 02.12.2026) bleibt unter [b9c61a0f](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b9c61a0f/03_AKTUELLER_PROJEKTSTAND.md) erhalten, ältere Fassungen unter [48905068](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/48905068a000f1920d2296b120106befb1903815/03_AKTUELLER_PROJEKTSTAND.md) und [d5707a88](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/03_AKTUELLER_PROJEKTSTAND.md).
