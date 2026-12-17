# Renderingarchitektur auf A0 · Build 4.3.0-c.6.6.307

Am 17.12.2026 bestätigte der Nutzer die neue grafische Richtung und gab die Übernahme nach dem [GPT-Gegenreview](GPT_GEGENREVIEW.md) frei. Er bevorzugt die weiterentwickelte bestehende Kampfbühne gegenüber den alternativen Kampfkonzepten. [ENT-509](../../ideenregister/REGISTER.md#ent-509) hält die Entscheidung fest. Die Bedingung UIR-GPT-01 ist erfüllt. Der einmalige Release-Lauf bestand nach den Regeln der Testarchitektur 2.0 mit den beiden bereits registrierten Altfehlern.

## Integrierter Stand

| Station | Git-Stand |
|---|---|
| A0 vor der Übernahme, Atlas IV .306 | [`2a3df80ae`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2a3df80ae9e1019c907a3dc617579408de0c63a6) |
| Gegenreview und ursprüngliche Messungen | [`319f8ad5f`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/319f8ad5f5f555c0adac547bbb2d997202a27c23) |
| UIR-GPT-01 auf `experiment/ui-rendering-architecture` | [`aee56611a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/aee56611a344da8a50739c4552b57a4e7019c823) |
| A0 auf `experiment/211-openrouter-helper-single-runner`, Build .307 | [`ddcf289b9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddcf289b958dddd59578342a038788f296694846) |

A0 übernahm den korrigierten Stand per Fast-Forward. Seit dem Gegenreview änderten sich ausschließlich die zwei Atlas-Prüfungen samt Testhilfen sowie die Buildangaben in `manifest.json`, `package.json`, `src/util.js` und die Produktdokumentation. Die Protokollgrenze bleibt .305. Erzählerkarte, Preset und Lorebook bleiben unverändert. [Versionshinweise](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ddcf289b958dddd59578342a038788f296694846/avereth-engine/docs/BUILD_307_BUEHNE.md)

## Gestaltung und User35

**UIR-GPT-03 ist entschieden.** In der Nahaufnahme bleiben die modularen SVG-Figuren und Web Animations mit überarbeiteten Proportionen, Standbein-IK und Stoffnachlauf. Canvas zeichnet Effekte, HTML die Bedienung. Die Bühne verwendet Figuren wieder, bündelt Zeichenanforderungen und beendet überholte Animationen. Von der Reisestudie wurde die Kompassblende übernommen. Die [fünf freien Bildstudien](README.md#welche-bildsprache-zu-avereth-passt) und das [Formationslabor](labor/README.md) bleiben separat. Die [HTML-Sichtung](Sichtung.html) zeigt den damaligen Produktvergleich und die Studien ohne SillyTavern.

Aus [User35 auf .305](../../testrun_10b/user-20261217-141700-305/REVIEW.md) gingen U35-04 bis 09 in die Bühne ein. Der Chat zeigt die gebuchte Ausrüstungsänderung. Kampfkommentare erhalten die Textfarbe der Narration. Die Reise bleibt über die Lücke nach dem Stream sichtbar, bis ein bestätigtes Ergebnis vorliegt oder die Darstellung abbricht. Das Siegfenster zeigt PP einschließlich Rangwechsel und Restpunkten. Die Bühne reduziert unnötige Arbeit bei Szenen- und Tabwechseln. Nach dem Tod führt die Chronik ins Heldenatelier. [Umsetzung je Befund](README.md#user35-im-spiel)

Die Engine entscheidet weiterhin über Spielereignisse. Dungeonhinweise, F-/E-Balancing und der Einsatzbereich von Short Commentary bleiben unverändert.

## UIR-GPT-01 und Abnahme

Die [ursprüngliche Abnahme](abnahme.json) des Experiments meldete vier Fehler. Zwei unregistrierte Namensprüfungen scheiterten ebenso auf .306. Die [Korrektur](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aee56611a344da8a50739c4552b57a4e7019c823/avereth-engine/tests/v4/living_world.test.js) erhält die fachlichen Prüfungen.

1. Für jede Atlas-ID müssen Typ und Eltern-ID zum Kartenblatt passen. Außerhalb von Vierteln bleibt der volle Name identisch. Bei Vierteln werden das Funktionslabel, der ursprüngliche Eigenname als Alias, der volle Name und die eindeutige Auflösung im Ortskontext getrennt geprüft.
2. In Open Palm bezeichnet „Cold Table“ je nach Ortsart das Viertel `town.palm.0` oder die Einrichtung `town.palm.at1`. Das Kartenblatt ordnet die Einrichtung dem Viertel zu. Beide Meldungen hängen im Ortsbuch an der Siedlung. Die Prüfung kontrolliert die jeweils gemeldete ID und verlangt, dass eine erneute Meldung über die Stadt dasselbe Ziel trifft.

Nach Kontrolle der Dateiauswahl mit `--list` liefen in `avereth-engine/` genau die beiden beauftragten Prüfungen. Die Browserfälle im Release nutzten Chromium 156.0.8078.79, die Suite Node 24.22.1.

| Stand und Aufruf | Dateien | Bestanden | Registrierte Fehler | Neue Fehler | Dauer | Profil |
|---|---:|---:|---:|---:|---:|---|
| `aee56611a` · `npm run test:quick -- living_world.test` | 1 | 7/8 | 1 | 0 | 1,229 s | OK |
| `ddcf289b9` · `npm run test:release` | 156 | 1.034/1.036 | 2 | 0 | 125,503 s | OK |

Beide Läufe endeten mit Exitcode 0, ohne Abbruch, Skip oder TODO. Die [registrierten Signaturen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ddcf289b958dddd59578342a038788f296694846/avereth-engine/tests/suite.json#L240-L268) blieben unverändert.

- [Scarp Hold, Zeile 178](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ddcf289b958dddd59578342a038788f296694846/avereth-engine/tests/v4/living_world.test.js#L178) meldet null statt drei Gegner. Das betrifft beide Läufe.
- [Gildenweg, Zeile 513](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ddcf289b958dddd59578342a038788f296694846/avereth-engine/tests/v4/quest_families.test.js#L513) bucht fünf statt 15 Minuten. Der Fall gehört nur zum Release-Lauf.

## Messgrenzen und Host

**UIR-GPT-02 bleibt eine Messgrenze.** Die [bisherigen Messungen](messung/README.md) vergleichen .306 mit dem Experiment in Chromium ohne Hardware-GPU. Der beobachtete Zuwachs an DOM-Knoten und Listenern entfiel zwischen Duell 2 und 30. Der erste Duellstart blieb in der Paarprobe etwas langsamer. Beim Reisestream stieg der p95 des Bildabstands in der Hauptreihe von 50,1 auf 83,3 ms, in der Paarprobe ohne vorherigen Tabwechsel sank er von 50,0 auf 33,4 ms. Die größere Differenz bei der Atlasöffnung bestätigte sich in der Paarprobe nicht. Aussagen zu Firefox, Hardwarebeschleunigung, dem persönlichen Laptop und längeren Spielsitzungen bleiben offen.

Der [isolierte ST-Lauf](abnahme.json) mit 79/79 stammt von `21ab49ad0`. Der einmalige HTTP-500-Fehler beim ersten Start blieb ungeklärt. Seitdem gab es keine weitere Hoständerung. Für .307 entfielen die erneute ST-Kampagne und weitere Messreihen. Die Integration erfolgte ohne OpenRouter-Aufrufe und ohne Eingriff in die persönliche Installation.
