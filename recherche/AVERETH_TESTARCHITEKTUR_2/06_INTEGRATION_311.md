# A0 .311 · Korrekturen aus den Naturtests integriert

18.12.2026 · [Produktcommit `5beeb9e7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66) · [Vergleich mit .310](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0c52c0c032078b13340b2e66095c244022a2b3fb...5beeb9e77a235e91e4f35de2025a620cbb541d66) · [Korrekturdoku](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5beeb9e77a235e91e4f35de2025a620cbb541d66/avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md)

**Grundlage:** [Abschließende GPT-Gegenreview des Naturtests .307k](../../testrun_10b/openrouter-20261218-naturtest-307k/GPT_GEGENREVIEW.md) mit GPT-GO für die gezielte Übernahme von G1, G2, G4, N1 und N2 auf A0 .310. Die Integration hat der Nutzer beauftragt.

## Integration

Der Korrekturbranch `claude/a0-307-korrektur-g1-g2-g4` (`ce45d067`, Basis .307 `ddcf289b`) wurde unverändert per Merge-Commit auf A0 .310 `0c52c0c0` übernommen. Damit bleiben die getesteten Commits in der Historie erhalten.

| Korrektur | Inhalt | Dateien |
|---|---|---|
| G1 | Vergütung kampffreier Gildenarbeit nach Gefahr und Weg, Ranguntergrenze nur in Gebieten dieses Rangs | `content/rules.json`, `schemas/rules.schema.json`, `src/v4/quests/core.js`, `src/v4/quests/families/field.js` |
| G2 | Nahkampfeinstieg vor dem Kampf über „Näher gehen + Angriff“ im HUD | `src/action_composer.js`, `src/action_input.js`, `src/ui/stage/combat.js` |
| G4 | Revisionsstempel ohne Laufzeitdiagnose lokaler Kampfrunden (Fortsetzen nach lokalem Kampf) | `src/action_input.js` |
| N1 | Die Person eines Bring-Auftrags erhält weder Gruppenanteil noch Auftrags-XP | `src/party_rewards.js`, `src/v4/guild.js` |
| N2 | Siegfenster über dem Kampfbrett lässt Klicks zu den Figuren durch und schließt sich mit dem nächsten Schritt | `src/ui/stage/rewards.css`, `src/ui/stage/rewards.js` |

**Konflikte:** Nur `docs/README.md` (Tabelleneintrag) musste von Hand gelöst werden. `src/v4/guild.js` und `tests/suite.json` wurden automatisch zusammengeführt.
- In `guild.js` bleibt die Gildenausstattung aus .309 erhalten.
- In `tests/suite.json` bleiben die Testeinträge von .310 und die leere Liste `bekannte_fehler` erhalten.
- Die beiden Altfallkorrekturen aus .310 sind unverändert.

**Neue Tests und ihre Themen:**
- quests: `g1_work_reward` und `n1_bring_ward` (mit einem 68-KB-Ausschnitt des Originalchats);
- kampf: `g2_approach_entry`;
- save: `g4_revision_timing`;
- bühne: ein neuer Fall in `stage_rewards`.

Hinzu kommt das Werkzeug `tools/st_live/stage_g2_approach.mjs` aus der G2-Prüfung.

**Build:** `4.3.0-c.6.6.311` in `src/util.js`, `manifest.json` und `package.json`. README und Installationshinweis sind auf .311 aktualisiert. Weitere Produktänderungen gibt es nicht. Die Modellverträge sind unverändert (`CONTRACT_SINCE` .305, Planner, Narrator, Extractor, Deltas, Brett wie .310).

## Abnahme

| Prüfung | Umfang und Ergebnis |
|---|---|
| Einmaliges Release auf `5beeb9e7` nach abgeschlossener Integration | `npm run --silent test:release -- --json`: **1.067/1.067** in 161 Dateien, 88,4 s, `dirty:false`. Keine bekannten, neuen oder veralteten Fehler, keine Abbrüche, Skips oder TODOs. [Kurzbericht](abnahme_311/release.json) |
| Gezielte ST-Browserprüfung N2 auf `5beeb9e7` | Markierte Sandbox, SillyTavern 1.19.1, lokaler Mock, Erweiterung .311. **OK**, keine Seitenfehler, kein Schlüssel im Browser. [Ergebnis](abnahme_311/browser_n2.json) · [Probe](abnahme_311/stage_n2_victory.mjs) |

### Browserprüfung N2 im Einzelnen

**Ausgangslage:** Originalchat A3-magier-r3 bis Bell Vale, mit den drei Flussschleimen (Nachrichten 0–18, [Seed](abnahme_311/seed.json.gz)). Gespielt wird wie im Original über Kampf → Flame Lance → River Slime A → Aktion senden.

**Ablauf:**
1. Die Engine bucht exakt den Originalzug: 36 Schaden, Kampfende, +60 XP, F-Rank River Slime Gel, Flame Lance auf 18/75 PP.
2. Das Siegfenster erscheint ([Szene](abnahme_311/n2-plate-scene.jpg)).
3. Bei offenem Fenster wird wie im Abbruchfall A3 S33 „Kampf“ erneut geöffnet. Das Fenster liegt danach über dem Kampfbrett ([vorher](abnahme_311/n2-plate.jpg)).

| Prüfpunkt | Ergebnis |
|---|---|
| Kampfansicht aktiv (`avs-fighting`) | ja |
| Fenster liegt über der Mitte von River Slime B (Originallage) | ja (Figur 544/258, 257×436; Fenster 275/339, 680×270) |
| Punkt unter dem Fenster trifft die Figur | ja |
| × bleibt bedienbar | ja |
| Echter Playwright-Klick auf River Slime B | kommt nach 231 ms an (früher Abbruch nach 30 s) |
| Fenster nach dem Klick | geschlossen |
| Entwurf | „Ziel · River Slime B“ gewählt ([nachher](abnahme_311/n2-after.jpg)) |

Außerhalb der Kampfansicht hält das Fenster wie bisher Klicks ab und wartet auf das Schließen. Das sichert der Unit-Fall in `stage_rewards`. Die Probe lief außerhalb des Produktbranchs; der Engine-Pfad im Skript ist der des Integrationsbaums.

## Grenzen

- Kein erneuter OpenRouter- oder Live-Lauf, keine isolierte ST-Gesamtkampagne, keine historischen Testaufarbeitungen (nach Auftrag).
- G1, G2 und G4 sind im Naturtest auf .307 live belegt. N1 ist durch den Originalfall im Unit-Test belegt, N2 durch die Browserprobe. Die Kombination mit .308–.310 ist durch das Release und die N2-Probe abgedeckt, nicht durch einen Live-Spielverlauf.
- Bereits ausgezahlte Anteile alter Spielstände werden nicht korrigiert (keine Save-Migration vor der Beta). Bereits ausgehängte Aufträge behalten ihre Vergütung.
- Offen bleiben die Restbefunde des Naturtests (N3 Bootsüberfahrt mit Verkehrsmitteln, N4–N10, Runner R1/R2) gemäß GPT-Gegenreview §4.

**Installation:** Erweiterungsordner vollständig ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben unverändert, laufende Kampagnen lassen sich fortsetzen. Die persönliche Installation wurde nicht verändert.

**Nächster Schritt laut GPT-Gegenreview:** ein persönlicher, zusammenhängender Usertest statt eines weiteren bezahlten Naturtests.
