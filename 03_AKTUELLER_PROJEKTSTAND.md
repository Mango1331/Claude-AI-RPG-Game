# Avereth Engine – aktueller Projektstand

**29.11.2026 · Build 4.3.0-c.6.6.269 · bereit für den unabhängigen GPT-Diffreview · danach Fortsetzung von User19 auf demselben Spielstand.**

User19 (neue Kampagne auf .268) läuft. Zwischenstand T11/M22: An der Weggabelung gingen zwei NPCs verloren, die Narration band eine unabhängige Höhle an Mossback Warrens, und der Spieler empfindet PULSE als zu häufig. .269 setzt um:
- additive PULSE-Chance mit getrennten Zählern für draußen, Siedlung und Dungeon;
- robuste Ortsreferenz und Standpunktübernahme;
- Abstecher statt fortbestehendem Reisebezug;
- Korrektur abgelehnter Dungeonverbindungen;
- Gildenauftragsstatus nur aus der Engine;
- Besitz und Funktion vorgezeigter Gegenstände.

Umgesetzt hat Claude auf ausdrücklichen Nutzerauftrag. [Abnahme, Rot/Grün, Replays und Wiederherstellungsanleitung](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [User19-Quellen und Reviews](testrun_10b/user-20261129-004725-268/README.md)

Vorgeschichte: User18 endete auf .266; .267/.268 konsolidierten Auszahlung, Anwesenheit, Ortsübernahme, Zeit, Wahrnehmung, Threads und HUD. [Abnahme .267/.268](recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md) · [A/B-Vergleich](recherche/AVERETH_268_NATUERLICHER_AB_VERGLEICH.md) · [GPT-Gegenreview .268](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md)

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Aktiver Entwicklungs-/Testbranch | `experiment/211-openrouter-helper-single-runner` · [95787651](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6) |
| Fester Kontinuitätsvergleich | `experiment/211-scene-continuity` · [c2ddc780](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) |
| Eingefrorenes Produkt .200 | `claude/c-planner-prototype-2026-10-02-gpt-c666` · [0cd14806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0cd14806cd0c7fe2ab0d54b8463c486ee572714b) |

main ist die Dokumentations- und Originalarchivlinie. Vor neuer Arbeit Remote-HEADs und Engineversion prüfen.

## Maßgebliche Quellen

- [Design-Kanon](02_DESIGN_KANON.md) · [E-Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)
- [Produktabnahme .263](recherche/AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md) · [unabhängiger GPT-/Claude-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md)
- [Aktuelle Tests](testrun_10b/README.md) · [Vergleichsmessungen](testrun_10b/durchschnittsmessungen/README.md) · [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md)

## Nächste Schritte

1. Unabhängiger GPT-Diffreview .268 → .269, danach Nutzerfreigabe und Fortsetzung von User19 auf demselben Chat. Die Anleitung steht im [Abnahmebericht §5](recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md#5-wiederherstellung-und-fortsetzung-von-user19). Kein Neustart der Kampagne.
2. Offen bleibt die Wirkung im echten Modell: neue Extraktionsfelder, Abstecher- und Korrekturzeilen, PULSE-Rate im Spielgefühl. Echte Narrationsproben nur nach gesonderter Freigabe. Die [Beobachtungspunkte .268](recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md) gelten weiter.
3. Natürliches F→E-Spiel, Handel/Wirtschaft, Manual-/Lehrerfolgen, Rank-/Complexity-Evolution und gemischte Welt beobachten. Details: [E-Rank-Gegenreview](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md). Die erste spielbare E-Erweiterung seit .263 ist keine vollständige D–S-Implementierung.
4. Neue Originale und Feedback gemäß [Usertest-Ablauf](01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren; unabhängige Reviews, danach gemeinsame Patchentscheidung.

Ein .264-Wirtschaftspaket wurde erwogen, aber nicht beauftragt. Keine automatische Budgetübertragung, weiteren Providerrequests oder Produktmerge. Nutzer entscheidet über Kanon, Prioritäten und Freigaben.

[Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [GPT-Startnachricht](README.md#einstieg-eines-neuen-gpt-chats) · [Vorheriger Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e63dffa373a353073cbe5fe364a28c3279855371/03_AKTUELLER_PROJEKTSTAND.md)
