# Belege zum Abschlussbericht Lorebook v0.15

Bericht: [AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md](../AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md). Kandidat: `avereth-engine/lorebook/Avereth_World_Lore_v0.15.json` auf `experiment/211-openrouter-helper-single-runner`, Commit [`8d6c0d52`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d6c0d521d20e26d9a7a4a93b5c092c63becf7bc).

Die Skripte liefen in der Messsitzung mit absoluten Arbeitspfaden (`/home/user/dev/avereth-engine` = Entwicklungsbranch, `/home/user/Claude-AI-RPG-Game` = dieses Repository, Scratchpad für Zwischenstände). Für eine Wiederholung diese Pfade ersetzen. Der Korpus selbst (2.646 Generationen, ≈ 40 MB) ist nicht eingecheckt; `korpus/build_corpus.py` und `korpus/combine_selected.py` erzeugen ihn aus `testrun_10b/` neu.

| Ordner | Inhalt |
|---|---|
| `quellen/` | `new_entries.py` (neue Einträge und Reichsabsätze), `mods.py` (Änderungen am Bestand mit Begründung je Eintrag), `build.py` (baut v0.15 aus v0.14 `bcfd7a58`; `python3 -I build.py v0.14.json out.json` ergibt die eingecheckte Datei bytegleich) |
| `korpus/` | Korpusaufbau aus Nutzer- und Runnerarchiven: ST-Log-Parser, Projektion wie `projectPromptHistory`, Bridge-Schlüssel aus dem Produktcode, Prüfung gegen Header und echten WI-Block; Übersicht und Statistik |
| `messung/` | Proben (`make_probes.py`, `probes.jsonl`), Endmessung v0.14 gegen v0.15 auf dem ausgewählten (1.117) und dem vollen Korpus (2.646) als JSON/Text, Budgetvergleich, Zerlegung der Mehrlast, Schlüsselstatistik, Bridge-Kollisionen, Budgetschnitte |
| `teilberichte/` | 01 SillyTavern-1.19.1-World-Info-Regeln aus dem Quellcode und Abgleich `wi_sim`; 02 Korpus; 03 Bestand gegen Vertrag und Engine .286 (Widersprüche C1–C14, Doppelungen S1–S21); 04 Preset „Card before Lore“ und Prompt-Cache |
| `st_sandbox/` | isolierter SillyTavern 1.19.1 mit Mock-Provider: Smoke-Berichte der vier Läufe (je `campaign_current` 70/70), Probesätze und Ergebnis von `tools/lorebook_st_check.mjs` je Lauf |
