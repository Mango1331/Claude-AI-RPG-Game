# A0 .335 · Übernahme am 21.12.2026

Der Nutzer hat die Gesamtimplementierung abgenommen und die Integration in A0 beauftragt. Der [GPT-Gegenreview](GPT_GEGENREVIEW.md) empfiehlt die unveränderte Übernahme und den persönlichen Spieltest. Die Entscheidung ist als [ENT-536](../../ideenregister/REGISTER.md#ent-536) erfasst. Der [Kandidatenbericht](README.md) und seine Belege bleiben im Stand vor dieser Entscheidung erhalten.

| Referenz | Verifizierter Stand |
|---|---|
| A0 vorher | [.334 · af46ae90d007f8c9f2d65d8cf49f69744f0efb4c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c) |
| A0 nachher und Experiment | [.335 · 567ebaa757c7b4ed3328a907d30ec5c6dd287f80](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/567ebaa757c7b4ed3328a907d30ec5c6dd287f80) |
| Git-Baum | `88d4e38cc553a764115e585bfb69f597a21bffe1` |
| Erweiterung | Manifest, Paket und Laufzeit melden `4.3.0-c.6.6.335` |
| Verträge | D2 · `plan-c2.4` · `extract-H.1` · `envelope-2` · `delta-2.6-fauna` |

Der bisherige A0-Commit lag vollständig in der Historie des Kandidaten. Der Fast-Forward auf `experiment/211-openrouter-helper-single-runner` übernahm 48 Commits mit 136 geänderten Dateien. Die Remote-Abfrage und der erneute Abruf von A0 ergaben den geprüften Commit. Der Zweig `experiment/avereth-open-world-gameplay` blieb unverändert. Es gab keinen weiteren Produktpatch.

## Installation und Nachweis

**Avereth-4.3.0-c.6.6.335-567ebaa7.zip** · 93.187.365 Byte · SHA-256 `2dde23cc41a47e27ee684af4fd4e980c284008eda805ed927364654d776c5c8b`.

Das bereits gelieferte ZIP gilt unverändert für A0. Nach der Übernahme wurden Prüfsumme, CRC, alle 1.244 Erweiterungsdateien gegen die Git-Objekte, Kartenbeschreibung, Weltbuchzuordnung, Weltbuch und Preset geprüft. Die Experimentbezeichnung in der mitgelieferten Startanleitung beschreibt den ursprünglichen Paketbau. Für die [Neuerstellung samt Importdateien](README.md#installation) gibt es den [Paketbauer](werkzeuge/pack.py). Das [GitHub-Quellarchiv](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/567ebaa757c7b4ed3328a907d30ec5c6dd287f80.zip) enthält nur den Git-Stand.

Für den persönlichen Test die Erweiterung sauber installieren, die mitgelieferte Karte mit Weltbuch und Preset verwenden und einen frischen V4-Chat beginnen. Beim getesteten OpenRouter-Custom-Profil mit GLM 5.3 Flash gilt `reasoning_effort: low`. Optionales externes Audio ist separat. Das persönliche ST-Profil wurde nicht verändert.

Die [Abnahme desselben Commits](PRUEFUNGEN.md) gilt weiter. 1.545 von 1.545 Releaseprüfungen und 82 von 82 isolierten ST-Prüfungen bestanden. Bei paralleler Last hatte die Schreibsperre einmal einen veralteten Speicherversuch abgewehrt. Der Spielstand blieb in der Probe korrekt. Die Integration erforderte keine neuen Modellaufrufe und keine erneute Vollabnahme. Die 228 archivierten Prüfsummen stimmen.

## Im persönlichen Spiel beobachten

Ein Gruppenangriff bei geschlossenem PULSE ist [auf der Bühne kontrolliert belegt](SPIELPROBEN.md#cairn-in-cloudfall). Die Häufigkeit spontaner Modellangriffe, erzählerische Orts- und Gruppenangaben, schnelle Bearbeitung mit Swipe und die längerfristige Jagdbalance bleiben [offene Beobachtungen](GPT_GEGENREVIEW.md#5-offene-punkte--beobachtung-statt-neuer-großauftrag).
