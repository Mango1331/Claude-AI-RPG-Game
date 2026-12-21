# Avereth – Branch- und Archivstrategie

**Rollenabgleich 21.12.2026.** Aktuelle Arbeitscommits stehen ausschließlich in [03](03_AKTUELLER_PROJEKTSTAND.md). Live-Branchinventur ergab 44 Remote-Branches (ein Teil historische Referenzen, Claude-Arbeitsbranches oder isolierte Werkzeuge). Ein vorhandener Branch ist kein aktiver Auftrag. Keine Branchlöschung oder Tagänderung beauftragt.

## Dauerhafte Rollen

| Branch/Rolle | Zweck |
|---|---|
| `main` | Dokumentation, Projektverwaltung, Archive |
| `experiment/211-openrouter-helper-single-runner` | Reguläre Testlinie A0 mit [GD5, K1–K5 und den Nachkorrekturen .328–.331](testrun_10b/openrouter-20261220-a0-328/ABSCHLUSSBERICHT.md) |
| Historische Referenz `experiment/211-scene-continuity` | Remote-Branch am 20.12. nicht mehr vorhanden; zugehöriger Commit [`c2ddc780`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d) erfolgreich abgerufen, nicht neu anlegen oder bewegen |

## Genehmigte Experimente

| Branch | Rolle |
|---|---|
| `experiment/avereth-open-world-gameplay` | W3, Narrator D, D2/H und Abschlussstand [als .335 in A0 übernommen](testrun_10b/openrouter-20261221-final-335/INTEGRATION_335.md). Der Experimentzweig bleibt als Referenz erhalten. |
| `experiment/avereth-gd5-integration` | [GD5 und K1–K5](recherche/AVERETH_KAMPFLABOR/UMSETZUNG.md) bis `a3d0db2d7` einschließlich GPT-327-01 auf A0 übernommen. Weitere Produktarbeit auf A0 |
| `experiment/avereth-kampflabor` | abgeschlossene, fachlich gegengeprüfte Kampfforschung ab korrigiertem GD5; keine Produktfreigabe/kein Merge |
| `experiment/avereth-open-architecture` | abgeschlossenes Client-/Architekturexperiment als spätere Referenz; ausgewählte unabhängige Verbesserungen in .325/.326 auf A0 |
| `experiment/avereth-game-design`, `experiment/avereth-game-design-codex`, `experiment/avereth-game-design-rast` | GD1–GD5-Forschungsquellen; aktuelle Integration ausschließlich auf GD5-Integrationsbranch |
| `experiment/adventure-simulation-lab`, `experiment/gesamtbalancing-fe-codex` | Simulationswerkzeug bzw. F/E-Balancebelege; nicht direkt als Produkt übernehmen |
| `experiment/tactical-simulation-lab`, `experiment/travel-simulation-lab`, `experiment/economy-simulation-lab` | Vorstufen des vereinten Adventure Labs; keine neuen Parallelaufträge aus alten Plänen |

## Weitere Referenzbranches

Figuren, Rendering, PULSE II, Atlas, Ausrüstung, Skillentwicklung und kreative Studien sind belegte historische Experimentstände bzw. in A0 übernommene Teilstände. Einzelne Übernahmen in [06](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) nachvollziehen. Claude-Sitzungsstatus und ungepushte Änderungen sind nicht aus Git ableitbar.

[Voriger ausführlicher Rollenabgleich](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) enthält historische Referenznamen, Commitstände, UI-Ausnahme, Fast-Forward 14./15.12. und Löschprotokoll. Mehrere damalige Remote-Branch-Namen sind in der heutigen Liste nicht mehr vorhanden; alte Namen nur als historische Quellen, nicht als lebende Arbeitsbranch-Anweisungen verwenden. Ihre Commits nur bei Bedarf direkt abrufen.

## Archivierte Branches (Inventur und Abschluss 02.12.2026)

Damals sieben historische Branches nach Sicherung gelöscht und zehn Tags angelegt; dies ist ein abgeschlossener historischer Lauf, nicht der heutige Branchbestand. [Vollständige Tabelle mit Tags](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md#archivierte-branches-inventur-und-abschluss-02122026) · [Originalprotokoll](recherche/konsolidierung_20261202/branch_cleanup.json) · [Konsolidierungsbericht](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md#3-branches).

## Ausführung (historischer Nachweis; bereits abgeschlossen)

Das damalige Werkzeug `tools/maintenance/prune_remote_branches.mjs` ist **keine aktuelle Löschliste**. Bei einer neuen Inventur zuerst Branchliste und Sicherungen vollständig neu prüfen. [Historische Durchführung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md#ausführung-historischer-nachweis-bereits-abgeschlossen).

## Grundsätze

- Neue parallele Experimentbranch-Arbeit nur ausdrücklich beauftragt, feste Basis, keine konkurrierenden Produktwrites, keine automatische Übernahme.
- Neue Löschung separat genehmigen, eindeutige remote verifizierte Archiv-Tags `archive/heads/<branch>` und SHA-gebundene Löschung. Keine Umschreibung der Git-Historie oder Force-Pushes.
- Testoriginale, Forschungsberichte, binäre Archive und Produktcommits nicht löschen. Alte archivierte Produktbestände: `920d1d7b` (Engine-Dokumente/tests), `d5707a88` (alte V3-Kopie). Frühere SillyTavern-Pakete und entfernte Arbeitskopien bis `cedc7aef` erreichbar ([Index](recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv)).
- Keine Annahme über lokale Sitzungen, Installation oder laufende Arbeit aufgrund von Branchnamen.

[Dauerhafte Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [aktueller Arbeitsstand](03_AKTUELLER_PROJEKTSTAND.md).
