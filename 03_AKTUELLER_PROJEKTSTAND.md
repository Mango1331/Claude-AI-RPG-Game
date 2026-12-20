# Avereth Engine – aktueller Projektstand

**Snapshot 20.12.2026 · Pre-Beta · keine automatische Produktfreigabe.** Bei Chatwechsel nur diese Seite und den [GPT-Kurzeinstieg in 01](01_ARBEITSWEISE_GPT_CODEX.md#gpt-kurzeinstieg--pflichtlektüre-bei-chatwechsel) lesen. HEADs vor Arbeit live prüfen.

## Referenzen

| Zweck | Verifizierter Stand |
|---|---|
| Dokumentation und Originale | `main` · nur Dokumentation, kein Produktcode |
| A0 · reguläre Produktlinie | `experiment/211-openrouter-helper-single-runner` · [.326 `0f4fcb4c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91) · [technischer GPT-GO](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW_326.md) |
| GD5 · technisch abgenommener Integrationskandidat | `experiment/avereth-gd5-integration` · [`418d98af`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/418d98af5fbfe6df99265c36a1729395a3241df7) · [GPT-Endabnahme](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_GD5_ENDABNAHME.md); **noch nicht in A0** |
| Kampfforschung abgeschlossen | `experiment/avereth-kampflabor` · [`cdd567b3`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cdd567b39101d8f4ccbfb368f71b42d01890ca17) ab GD5; [Bericht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/BERICHT.md) · [GPT-Gegenreview](recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md); kein Merge |
| Eigener Client – Referenz, kein Auftrag | `experiment/avereth-open-architecture` · [`fd2484f0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd2484f031eab715f06935810325353c1afe1f2b) · [GPT-Review](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW.md) |

A0 und GD5 zeigen beide 4.3.0-c.6.6.326; Commit vergleichen. Planner `plan-c2.1-weapons`; weitere unveränderte Vertragsreferenzen siehe [Archiv](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/03_AKTUELLER_PROJEKTSTAND.md#referenzen). Installation und ungepushte Arbeit unbekannt.

## Stand 20.12.2026

- **A0 .326:** [Mini-Korrektur](recherche/AVERETH_OPEN_ARCHITECTURE/INTEGRATION_326.md) schließt alte gebundene Skillangebote und nicht autorisierte Schalterabschlüsse; .325 brachte vertraute lokale Wege, weiterhin erzählte neue Ziele/Unterbrechungen/Freitext. 1.278/1.278 Release, 81/81 isolierte ST-Prüfung. Bei Update kompletten Erweiterungsordner ersetzen; keine lokale Installation angenommen.
- **GD5 (ENT-522–529):** Rast-/Hausrecht mit 24h-Grenze und neuer Nacht, individuelle Monsterjagd, verdiente Klassenwahl, zwei Skillentwicklungen, erste Gegnerwarnung, Werkstatt und alternative Questlösungen mit persistenter Wegwirkung. Alle fünf Reviewbefunde und beide Anschlusskorrekturen geschlossen. [Integration und Nachweise](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md) · 1.311/1.311 Release, GPT 140/140 gezielt; ST 81/81 auf Vorgänger `70b22b3c`, kein neuer Hostlauf. Kein Tarifpatch. Freigabe/Versionierung/Merge separat durch Nutzer.
- **Kampfforschung:** 591.744 Kämpfe, 242 Offline-Spielbögen, GPT 80.544 Kämpfe exakt reproduziert. Fokus: lesbare unterschiedliche Gegner, Aktionsvorschau, freiwilliger Schutz/Support-Klassenbelege, dynamische Evolutionsalternativen. [Gegenreview](recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md) fachlich abgenommen; keine Produktfreigabe. [HTML-Spielprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/Spielprobe.html) mit 21 vorberechneten Wegen.
- **F/E-Basis:** Frontier II .315 bereits auf A0; keine automatische Massensimulation. [Balancebericht](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/INTEGRATION_315.md). Langfristige Balance erst nach Nutzerfeedback, weitere Rangstufen D+ gesondert.
- **Besitzstand:** [Etappen .311–.326](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), Regeln im [Kanon](02_DESIGN_KANON.md); keine Altaufträge automatisch wiederholen.

## Beschlossene Richtung

Engine ist Autorität für Mechanik, Schutzfolgen, Zustand und Weltgedächtnis; Narrator gestaltet gewöhnliche Szenen. Freitext und HUD ergänzen sich. Keine mechanische Micro-Geografie oder buildübergreifende Save-Migration vor Beta. [ENT-409–417](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis). Entscheidungen und Besitzstand ausschließlich im [Register](ideenregister/register.json).

<a name="nächste-schritte"></a>

## Offene Arbeiten und Freigaben

1. Kampfforschung abgeschlossen und gegengeprüft; Nutzerwahl für Fachpläne/Übernahme. Keine weitere allgemeine Massensimulation vor gezieltem Spieltest.
2. GD5-Produktübernahme und persönliche Testfreigabe noch ausdrücklich entscheiden. Keine verfrühte Übernahme des Kampflabors. Weitere persönliche E-Erfahrung auswerten.
3. [Adventure Lab](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/README.md) und F/E-Studien nutzen; alte Baseline nicht unbesehen übertragen, keine neuen W1/E1-Altaufträge.
4. Zurückgestellt: Feilschwurf/Handelsrest, Preis-/Ökonomiefragen, weltweites Revier, Questhäufigkeiten, Bühnen-/Hardwarebeobachtung und Codekonsolidierung Phase 2. Siehe [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) und Register; keine Beauftragung. Eigenständiger Client bleibt Experiment, C/D-Ränge und Feldschlachten später.

## Letzter persönlicher Usertest

[U39 .323 Glassmere/Waybinder](testrun_10b/user-20261219-170625-323/GPT_USERFEEDBACK_ERSTBEFUND.md): .324-Korrektur und [GPT-GO zur Fortsetzung](testrun_10b/user-20261219-170625-323/GPT_GEGENREVIEW_324.md); persönliche Originale nicht auf main, kein Nachweis Installation .324/.326. [U38 .320 Rogue/Bogen](testrun_10b/user-20261219-100943-320/REVIEW.md) bis L9/F; [U37 .315](testrun_10b/user-20261218-221805-315/REVIEW.md) L17/E, Proven, sechs Verträge. Vollständige Quellen im [Runindex](testrun_10b/README.md). Umfangreichere E-Erfahrung weiter offen.

## Quellen

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/README.md) · [05 Branchrollen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) · [06 Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [07 Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [Forschungsindex](recherche/README.md) · [Medien](recherche/MEDIENINDEX.md) · [Runindex](testrun_10b/README.md).

[Vorige ausführliche Übergabe bis 20.12.2026](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/03_AKTUELLER_PROJEKTSTAND.md) (vollständige Historie .305–.326 und frühere offene Punkte; nicht als aktuelle Aufgabenliste verwenden).
