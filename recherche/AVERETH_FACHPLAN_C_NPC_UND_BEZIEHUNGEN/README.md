# Fachplan C – Belege

[Fachplan](../AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) · [Forschung C](../AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidungen C1–C12](../AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md)

**Kein Produktcode.** `fc_prototyp.mjs` ist ein isolierter Prototyp für die Kontextbeispiele und Messwerte in Fachplan §2, §4.2, §4.9 und §5. Er liest den Code des laufenden .277-Stands (nur lesend) und den vollständigen User21-Verlauf (Fixture `tests/v4/fixtures/user21_276_full.jsonl.gz` desselben Stands). Keine Providerrequests, kein Schreiben außer `fc_prototyp_ausgabe.json`.

```bash
git worktree add /tmp/prod277 27bd6846c8f2d901b9a35c1a7540af19e992fba7
```

```bash
ENGINE=/tmp/prod277/avereth-engine node recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN/fc_prototyp.mjs 35,41,47,77
```

| Ausgabe | Inhalt |
|---|---|
| `fc_prototyp_ausgabe.json` | je Index: Budgetbelegung, entfallene Abschnitte, heutiger und vorgeschlagener Gesprächspartnerblock, perspektivgebundene gemeinsame Geschichte, Variante „Begleiterblock ersetzt Kopfeintrag und Roster“ mit Tokens |

Der Prototyp ist bewusst eng: Er zeigt Machbarkeit und Größenordnung der Projektion aus vorhandenen Events. Er enthält keine Haltungsnotizen und keine Absichten (dafür fehlen in User21 die Buchungen; Beispiele dazu im Fachplan sind ausdrücklich synthetisch). Tokens sind `estimateTokens`-Schätzungen des Produkts.
