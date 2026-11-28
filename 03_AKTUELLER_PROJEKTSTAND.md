# Avereth Engine – aktueller Projektstand

**28.11.2026 · Build 4.3.0-c.6.6.266 · User18 abgeschlossen · nächster Schritt: Patchpaket .267, danach User19 als neue Kampagne.**

User18 lief nach der Wiederaufnahme auf .266 bis T36/M92 weiter: erster natürlicher Partykampf mit Questabgabe und Gleichteilung, kompletter Solo-Dungeon Old Crown F1 mit Stealth-Ambush, Level 6. Der Spieler beendete den Run bewusst wegen sich häufender Immersionsfehler. Mechanisch abgebrochen ist er nicht. Die Fehler liegen vor allem im Narratorprompt:
- Auszahlungsbeträge
- Anwesende fehlen im Prompt
- lokale Annäherung statt Ortswechsel
- fehlende Zeit und Wahrnehmung
- Threadüberschreibung

[GPT-Reviews 04–06](testrun_10b/user-20261128-163231-265/REVIEW_06_266_FINAL.md) · [Claude-Gegenreview .266 mit Ursachen, Gegenproben und .267-Vorschlag](recherche/AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md) · [Abnahme .266](recherche/AVERETH_266_USER18_PARTY_SPIELFLUSS_ABNAHME.md)

User17 brach auf .263 am bekannten Dungeonzugang ab. Die korrigierte Kette erreicht auf .264 den ersten Abschnitt mit regulärer Begegnung. [Abnahme und Restrisiken](recherche/AVERETH_264_ORTSIDENTITAET_USER17_KONSOLIDIERUNG_ABNAHME.md)

Erste spielbare E-Erweiterung seit .263: gemischte F/E-Welt, Proven-Jagden, individuelle Rangprofile, E-Ausrüstung, Lernquellen und Rank-Evolution, O1 und HUD. Keine vollständige D–S-Implementierung.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [89a0989f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/89a0989fa40f39e909044c79f420cda136cf78fc) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Produktabnahme .263](recherche/AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md) · [unabhängiger GPT-/Claude-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. Gemeinsame Patchentscheidung .267 aus GPT R9–R16 und dem [Claude-Gegenreview .266](recherche/AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md#6-empfehlung-für-267), danach Codex-Auftrag. Vorrang haben Geld im Narratorprompt, Anwesende vor abwesender Erinnerung und Ortswechsel bei lokaler Annäherung. Den Umbau von Shares, XP, Dungeon und Progression sowie neue pauschale Validierung schließt der Gegenreview aus. Echte Narrationsproben nur nach separater Freigabe. Anschließend User19 als neue Kampagne.
2. Natürliches F→E-Spiel, Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Einzelheiten ausschließlich im [Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md).
3. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

Ein .264-Wirtschaftspaket wurde erwogen, aber nicht beauftragt. Keine automatische Budgetübertragung oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Historischer Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/03_AKTUELLER_PROJEKTSTAND.md)
