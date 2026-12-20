# GD1 · Was auf .326 noch trägt

Ergänzung zu [Zwischenbericht §§4–7](ZWISCHENBERICHT.md) und [GPT-Prüfung](GPT_ZWISCHENREVIEW_GD1.md). Gültig für die folgenden Experimente. Alle ursprünglichen Urteile und Rohprotokolle bleiben datiert erhalten.

- Ausgangspunkt [main bae2d456](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/bae2d456ed4bce3534749c39a6a1112eda812869), zuletzt technisch abgenommenes [A0 .326](../AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW_326.md) bei `0f4fcb4c`. Der Kopf von 03 und das Review sind aktueller als dessen Referenztabelle (.324). Die dort berichtete Release-/ST-Abnahme gehört A0.
- [Fortsetzungsbranch, erster Stand bf45f91b](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/bf45f91be35139f3476126059f92086db2200bfe/avereth-engine/tools/gd) mit allen 202 Dateien bytegleich zu [Claude 6e0a2309](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/6e0a230938fd9d1bf48c1d73cb08e75806ac1021/avereth-engine/tools/gd). Aus dem Vergleich `git diff c3c9b121 0f4fcb4c -- avereth-engine/src avereth-engine/content avereth-engine/tools/sim` folgen vor allem Änderungen an Reise, Schalter, Anzeige und Skillannahme. Kampfauflösung, PP-Schwellen, Klassenwertung, Beute, Board-Generator und alter Kampfsimulator blieben dort unverändert. Das erneuert keine historische Messung.
- Die neun [Linsen](linsen/) liefern laut [Rohdaten](linsen/gd1_results.json) 100 Befunde und 95 Chancen. Die vorhandenen sechs Prüfungen (43 bestätigt, 15 eingeschränkt, 8 widerlegt) bleiben erhalten. Nur die fehlenden 34 Einzelurteile werden separat ergänzt. Qualitative Zuspitzungen gelten jeweils nur innerhalb der geprüften Stichprobe.

## Korrekturen zu den sechs bereits geprüften Linsen

| Quelle | Arbeitsstand für GD2–4 |
|---|---|
| [Kampf](linsen/kampf.md) K-P1–10, T1–4 | Statische Anker und Anreize für Nebenaktionen tragen. Guard gegen Nichtstun misst keine Überlegenheit über Trank, Wechsel oder Schritt. Kit-Reihenfolge ist entfernungsabhängig, K-P4/7/10 bleiben eingeschränkt. Personen nutzen Taktiken. Das Initiativrecht gilt auch für den ersten Zug. Die Kreatur darf auf offene Annäherung schon seit .316 reagieren (U37-25). |
| [Progression](linsen/progression.md) S-1–12, T7 | S-3/6/10/11 bleiben widerlegt. Ascendant behält P5, Rare kann Ordinary ersetzen, Bogentechniken wachsen seit .321, Angebote sind seit .316 benannt. .326 prüft außerdem alte Angebote und dynamische Nachfolger auf die passende Waffe. Weder ein simuliertes Wunschprofil noch ein Ausrüstungswechsel beweist Nutzung. S-5/8 bleiben bedingt, PER zählt für mehrere Techniken. Gleichstufige S-12-Fälle beschreiben keine mitskalierende Welt. |
| [Sozial](linsen/sozial.md) S1–10, T2 | Kapitulation kostet heute Kampf-XP, Tat- und weitere Belege. Ein späterer Kill kann XP geben, aber weder Beute noch volle Tatengutschrift. TARGET kann durch Aufgabe erfüllt sein. 0/600 ohne Erzählabsichten ist kein Häufigkeitsschätzer für Gespräche. Hilfskosten, Ansprüche und bezeugte Folgen unterscheiden sich. Rivalen sind sichtbar (S10 widerlegt). Kein neuer Gruppen- oder Rufwert. |
| [Erlebnis](linsen/erlebnis.md) ERL-01–10 | ERL-05 teilweise überholt. [Vertraute Wege](../AVERETH_OPEN_ARCHITECTURE/INTEGRATION_325.md) können lokal enden, neue Ziele, Ereignisse und Dungeons bleiben erzählt. Die alten Wartezeiten gelten nicht für .326. ERL-07/10 widerlegt. ERL-02 hat ein schmales Mittelband, ERL-08/09 sind zeitabhängig. Fäden können als Hinweis zurückkehren. Die neue Schalterprüfung trennt öffentliches Lesen von einer Buchung mit ansprechbarer Person. |
| [Kanon](linsen/kanon.md) S1–14, T8/11 | S7 widerlegt. Nur Fang und Treiben sind speziell abgezinst. S2 trennt freie Jagd, stärkere Variante und echte Ausnahme. S12 ist gewollt. G01/J01 stammen von .277. Insbesondere KAMPF-04 steht auf Vorschlag, [ENT-238](../../ideenregister/REGISTER.md#ent-238) beschließt die Prüfplanung. KAMPF-18/20 bleiben vorerst D+. Die 25 Einträge umfassen auch neun D+-Fälle und Verwaltungsarbeit. |
| [Simulation](linsen/simulation.md) SIM-01–10, T10 | Eröffnungsfehler und Politikbindung im A0-Beispiel, keine pauschale Abwertung des [Frontier-II-Labors](../AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/README.md). SIM-05/06/08 präzisiert. Fang, Risikoreihen, Vielfalt und Nebenaktionen gibt es dort bereits. Alte Laufbahnen mit Laboraufträgen, verschiedenen Einkaufsstrategien oder ungepaarten Medianen eignen sich nicht als Vergleichsarm. Keine blinde Ersetzung der .314-Hashprüfung. |

### Zwei Originalkontrollen

Aus dem Engine-Ordner auf dem Fortsetzungsbranch, `MAIN` ist der Pfad zur main-Arbeitskopie. Beide Vergleiche ergaben leere Diffs.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
P=tools/gd/probes/gd1/progression/probes
node "$P/p1_runlog.mjs" "$MAIN/testrun_10b/user-20261218-221805-315/continuation-01/events.original.json.gz" | diff -u "$P/u37_timeline.txt" -
node "$P/p1_runlog.mjs" "$MAIN/testrun_10b/user-20261219-100943-320/originale/events.original.json.gz" | diff -u "$P/u38_timeline.txt" -
```

[U37](../../testrun_10b/user-20261218-221805-315/REVIEW.md) enthält mit Faktor 1,5 insgesamt 19 XP-Buchungen und vier Doppelsprünge. Die **letzten PP stammen aus demselben Ereignis wie L10 → L12** (M141). Nach M141 gibt es noch drei Kampferfolge, darunter fünf sehr schwache Wölfe nach E. M169 öffnet die Klassenwahl, M173 nimmt der Spieler Needle-Edge an, M177 die Kombination. Daraus folgt kein genereller Stillstand jeder Entwicklung. Die [Rückmeldung U38](../../testrun_10b/user-20261219-100943-320/originale/) zu Bogen, Pfeilen und Selbstpraxis stammt von .320. Sie begründet die Anschlussproben, keine erneute Defektmeldung.

## Prüffolgen aus GD-GPT-01 bis 07

1. **Telegraphie.** Der alte Langschwertfall ist 100 → 0 → 100 Prozent. Archiv `kampf/p6_a.txt`, TH=0.3, HOLD=0, in `p6.mjs` Seeds 300–339. Bisheriger Trockenlauf kann die Zukunft kennen, Erfolg prüft teils nur das Überleben. In GD3 zählen echte Alternativen, Ausgang gegen A0 und Ressourcen. Kein Lesen der künftigen Würfel.
2. **Bruch.** Korrektur der Fortsetzungsanleitung. Nur `p6.mjs` erreicht B (700–739), `p6b/c` enden vorher. Auch in B steht `||true`. Die Ausgabe 3,77/4 Kills trennt weder erfolgreiche Flucht noch Auftragsertrag. `sozial/p8_breakpoint.mjs` ist eine hypothetische XP-Rechnung. Keine Gnaden- oder Rudelregel aus diesen Zahlen ableiten. Vor einer Umsetzung alle Schicksale, Wiederkontakt, Ansprüche, PP, Insight, Tat und Einmaligkeit separat bis zum Reload prüfen.
3. **Stichprobe.** `p1.json` fehlt dem Archiv. Die 1.577 Extremzellen aus 1.800 bleiben Claudes Befund. Die 2.816 Fehler aus 21.800 Versuchen betreffen einen anderen Runner. Keine Hochrechnung auf Weltbegegnungen oder erneute 54.000er-Serie. GD3 trennt Stile, Punkte und Taktik.
4. **Supply.** 12 Gold Aufwand und 380 Gold plus 1.690 XP belegen den erzwungenen Fall. Verfügbarkeit am Brett, wirklicher Einkauf, Bestand und Übergabe sind eigene Beweisfragen. Keine generelle Streichung von Beschaffungs-XP.
5. **Klasse.** „Swift ohne Wirkung“ wird zurückgenommen. Normal bringt +20 STA und günstigere Mobilität, Rare zusätzlich u. a. Schutz. Identische Siegquoten sind keine identischen Ressourcenverläufe. `offense` bei magischer Nutzung ist ein Richtungsproblem, kein Beweis, dass ein Magier niemals Iron wollen kann.
6. **Dungeon.** `erlebnis/sim/dungeon_clock.json` misst Schwelle 3, nicht 4. 19/28 Prozent Tod bei Rogue/Warrior, 54 Prozent schon im Mage-Vergleichsarm. Keine generelle Uhr aus diesen Daten. [Solo mit geeigneter Vorbereitung](../../testrun_10b/user-20261130-143042-276/REVIEW.md) schützen.
7. **Spielgefühl.** Ein klarer Sieg nach guter Vorbereitung zählt positiv. Die Befunde unterscheiden erzwungene Reaktion, freiwilliges Risiko und tatsächlich unterschiedliche Auszahlung, Zeit oder Folgetechnik. Eingaben und handhabbare Entscheidungen sind Messgrößen. Eine Wertung über menschlichen Spaß braucht weiterhin einen Spieltest.

## Abschluss der drei fehlenden Verifier

| Nachtrag | Bestätigt | Eingeschränkt oder unsicher | Widerlegt | Folgerung |
|---|---:|---:|---:|---|
| [Wirtschaft](GD1_WIRTSCHAFT.md) | 4 | 5 | 3 | Echte Fertigung erreicht Marktwerte. Die Beziehung zwischen Teil und Profil fehlt. |
| [Gilde](GD1_GILDE.md) | 4 | 6 | 2 | SUPPLY gelingt über den echten Ladentisch. Eine gerechnete Auftragsfolge ohne Reset und Kampf belegt keine dominante Dungeonroute. |
| [Welt](GD1_WELT.md) | 3 | 5 | 2 | Drei feste Populationen reichen bis L29. Selektive Jagd und Fristen existieren. |
| Mit den sechs erhaltenen Prüfungen | **54** | **31** | **15** | **9/9 geprüft**. Gezählt wird das jeweilige Haupturteil, auch wenn ein Teilbefund fortbesteht. |

[Vier ausführbare Gegenproben und vier Messdateien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/1e9b9d98f814f1e7abdcd40792e7016947359989/avereth-engine/tools/gd/verify). Die drei Verifier prüften unabhängig am Code. Die Redaktion hat alle vier Ausgaben mit den archivierten Ergebnissen verglichen, jeweils bytegleich. Die Originalberichte und das JSON der ersten Sitzung bleiben unverändert.
