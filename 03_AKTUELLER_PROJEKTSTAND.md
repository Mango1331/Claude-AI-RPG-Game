# Avereth Engine – aktueller Projektstand

**02.12.2026 · Build 4.3.0-c.6.6.282 mit Restkorrektur GPT-282-R1/R2 · Repository-Konsolidierung abgeschlossen. Keine persönliche Spielfreigabe, keine Beta, kein Produktmerge.**

## Stand

- **Produkt .282**: konsolidierter Korrekturpatch K1–K13 nach .281 mit gebündeltem internem Gegenreview, Abschlusscommit [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573), technisch abgenommen ([Abnahme .282](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)). Der GPT-Diffreview war positiv. Die beiden gezielt geprüften Befunde GPT-282-R1 (Kampfhaltung nur mit Angriff bzw. Zusage) und GPT-282-R2 (TAKE-Autorität über die Ware selbst) sind in [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) korrigiert ([Bericht §12](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#12-gezielte-restkorrektur-nach-dem-gpt-diffreview-gpt-282-r1-und-gpt-282-r2)). Installationsstand: `920d1d7b`.
- **Repository-Konsolidierung 02.12.2026** ([Bericht](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md)): Infrastruktur, Tests und Dokumentation, **keine Produktänderung** (Diff gegen `920d1d7b` über `src`, `content`, `index.js`, `lorebook`, `schemas`, `presets`, `regex`, `manifest.json`, `style.css`: 0 Zeilen). Ergebnisse:
  - Testprofile, `npm test` = aktueller Produktbestand;
  - aktive Replay-Referenz .282 statt .126-Kette;
  - Standardkampagne `campaign_current`;
  - schlanker aktiver Bestand.

  Die verbindliche Abnahmestrategie steht in [01](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie).
- **Branches:** Die Archivierung der sieben historischen Remote-Branches als Tags ist vorbereitet, aber noch nicht ausgeführt. Die Cloud-Sitzung durfte keine Tags anlegen. Alle zehn Branches bestehen unverändert; lokal ausführbar mit `node tools/maintenance/prune_remote_branches.mjs --apply` ([05](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)).
- **.276** bleibt der letzte freigegebene Teststand (User21). **User22** lief auf .277; die Korrekturen stecken in .279.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [`375a9c03`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/375a9c03530f62fe013950ba4bcfdc968c41169d) (Produkt wie `920d1d7b`, plus Konsolidierung von Tests, Werkzeugen und Dokumentation) |
| Produkt .282 mit GPT-282-R1/R2, Installationsstand | [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310); zugleich Commit der aktiven Replay-Referenz und Archivstand aller historischen Tests, Abnahmelisten und Engine-Dokumente |
| Produkt .282, technische Abnahme | [`c31c7847`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c31c78473a542deabe4ee7a60ae6d70b73dc3573) |
| Produkt .281 | [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) |
| Letzter freigegebener Teststand .276 | [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (User21) |
| Letzter persönlicher Test | User22 auf .277 · [GPT-Erstreview](testrun_10b/user-20261130-195255-277/REVIEW.md) · [Claude-Gegenreview](testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [`c2ddc780`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [`0cd14806`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b); Archiv-Tag `archive/product-200-frozen` vorbereitet |

`main` ist Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion bestätigen.

## Maßgebliche Quellen

- [Abnahme und Installation .282](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md): Abdeckungsmatrix K1–K13, S1–S15, E1-B/E2-A/E3-C, GPT-282-01–04, Prüfungen, Promptänderungen je Rolle, Zurückgestelltes, Beobachtungspunkte (§9), Installation (§10), Restkorrektur R1/R2 (§12); [Belege](recherche/abnahme_282/README.md); [Paketprotokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c31c78473a542deabe4ee7a60ae6d70b73dc3573/avereth-engine/docs/BUILD_282_KORREKTUREN.md).
- [Repository-Konsolidierung und Teststrategie](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md): Testprofile, Replay-Referenz, `campaign_current`, Archivierungen, Branchstand.
- [Design-Kanon](02_DESIGN_KANON.md) · [Arbeitsweise und Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md) · [Register](ideenregister/REGISTER.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Testindex](testrun_10b/README.md).
- Fachpläne mit Restumfang: [B](recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) (Paket 3), [C](recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) (C-3 Schritt 3.4, C-4), [D](recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) (D1b–D3), [E](recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) (E2 mit oberen F-Dungeons), [F](recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) (F12/F6 nach Hostmessung), [G](recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md), [I](recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md), [IMM](recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (bestätigt, ENT-385–393).
- Die bisherige ausführliche Fassung dieses Projektstands mit den Ständen .276–.281 liegt am Commit [`d5707a88`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/03_AKTUELLER_PROJEKTSTAND.md). Ältere Meilensteine: [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) und [Forschungsarchiv](recherche/archiv/README.md).

## Nächste Schritte

1. **Branchbereinigung lokal abschließen** (optional, jederzeit): `node tools/maintenance/prune_remote_branches.mjs`, dann mit `--apply`. Das Werkzeug legt zuerst die Archiv-Tags an und prüft sie, erst danach löscht es die sieben historischen Branches ([05](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)).
2. **Nach gesonderter ausdrücklicher Freigabe:** natürliche OpenRouter-Abnahme mit eigenem Budget als neue Kampagne ([Installation §10](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#10-installation-nur-nach-ausdrücklicher-freigabe), [Beobachtungspunkte §9](recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#9-beobachtungspunkte-für-die-natürliche-abnahme)); User23 nur nach ausdrücklicher Freigabe.
3. **Fachplan IMM** (Hintergründe, Musik, Umgebungsgeräusche) nur auf gesonderten Auftrag. Abnahmeumfang nach der neuen Teststrategie: [Fachplan §11.0](recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#110-abnahmeumfang-nach-der-teststrategie-vom-02122026).
4. **Weitere Etappen** nur auf gesonderten Auftrag:
   - E2 mit oberen F-Dungeons;
   - D1b–D3 nach Bewährung von D1a;
   - F12/F6 nach Hostmessung;
   - B Paket 3;
   - C-3 Schritt 3.4 und C-4;
   - weitere G- und I-Pakete.

   Alle Vorschläge und Entscheidungen stehen im [Register](ideenregister/REGISTER.md); die [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) wählt Richtungen aus.
