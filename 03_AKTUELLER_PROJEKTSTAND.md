# Avereth Engine – aktueller Projektstand

**Snapshot 20.12.2026 · Pre-Beta · keine automatische Produktfreigabe.** Bei Chatwechsel nur diese Seite und den [GPT-Kurzeinstieg in 01](01_ARBEITSWEISE_GPT_CODEX.md#gpt-kurzeinstieg--pflichtlektüre-bei-chatwechsel) lesen. HEADs vor Arbeit live prüfen.

## Referenzen

| Zweck | Verifizierter Stand |
|---|---|
| Dokumentation und Originale | `main` · nur Dokumentation, kein Produktcode |
| A0 · reguläre Produktlinie | `experiment/211-openrouter-helper-single-runner` · [.334 `af46ae90d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c) · [vollständiges ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c.zip) · [U40-Korrekturkandidat](testrun_10b/user-20261220-191349-333/KORREKTUR_334.md) |
| GD5 und K1–K5 · in A0 enthalten | `experiment/avereth-gd5-integration` bis [`a3d0db2d7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a3d0db2d7459b94515fb41d896c12b2c50768732) einschließlich GPT-327-01 · [Umsetzung .327](recherche/AVERETH_KAMPFLABOR/UMSETZUNG.md) · [Gegenreview](recherche/AVERETH_KAMPFLABOR/GPT_UMSETZUNG_GEGENREVIEW_327.md) |
| Kampfforschung I + II · abgeschlossen | `experiment/avereth-kampflabor` · [`8fe3d41d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae) ab GD5 · [Berichte, Gegenreviews und Gegenproben](recherche/AVERETH_KAMPFLABOR/PRUEFBASIS.md) |
| Eigener Client – Referenz, kein Auftrag | `experiment/avereth-open-architecture` · [`fd2484f0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd2484f031eab715f06935810325353c1afe1f2b) · [GPT-Review](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW.md) |

A0 `4.3.0-c.6.6.334` · Planner `plan-c2.3-handover`, Extractor `extract-6.6-life`, Deltas `delta-2.5-life`. **[GPT-GO .334 als World-Explorer-Testbasis](testrun_10b/user-20261220-191349-333/GPT_GEGENREVIEW_334.md). [World Explorer auf .334](testrun_10b/openrouter-20261220-world-explorer-334/ABSCHLUSSBERICHT.md) nach isolierter ST-Probe im genehmigten Budget abgeschlossen. Keine persönliche Spieltestfreigabe/Installation für .334 belegt.** Das [frühere GPT-GO](testrun_10b/openrouter-20261220-a0-328/GPT_GEGENREVIEW_333.md) betraf .333.

## Stand 20.12.2026

- **A0 .334 · [U40-01–04 und -06](testrun_10b/user-20261220-191349-333/KORREKTUR_334.md)**. Sicht und Gruppenalarm im Dungeon, Sammelaktion auf der Bühne, Fangregie, Atlas mit öffentlicher Schätzung und direkter Gebietsreise, Lebenszustand vor Materialisierung. Release 1.436/1.436 grün; [GPT-Gegenreview](testrun_10b/user-20261220-191349-333/GPT_GEGENREVIEW_334.md): Originalproben, gezielte 12/12 Tests, kein weiterer Produktfix vor Weltnaturtest empfohlen. U40-05 bewusst offen.
- **A0 .333 · [Nachprüfung von GPT-332-01 und -02](testrun_10b/openrouter-20261220-a0-328/KORREKTUR_333.md)**. Die Kofferübergabe löst auch bei irrtümlich allein vorgeschlagener Questabgabe keine Auszahlung aus. Frage, Ankündigung und Verneinung bleiben ohne Abrechnung. Die Rettung kann weiterhin separat abgerechnet werden. Der Lesetext unterscheidet Kampfhilfe und Fluchtdeckung. [Unabhängiger GPT-Gegenreview](testrun_10b/openrouter-20261220-a0-328/GPT_GEGENREVIEW_333.md): 52/52 gezielte Tests, Originalproben byteidentisch. Nach Nutzerpräzisierung keine weitere Überkorrektur einzelner Sprachvarianten; deterministische UI als Rückfallweg. Kontrollierte Restfälle beobachten, kein weiterer Fix vor der persönlichen Probe.
- **A0 .332 · Abschlusskorrektur** zu [GPT-331-01 bis 03](testrun_10b/openrouter-20261220-a0-328/GPT_GEGENREVIEW_331.md). Im originalen D14 bleiben Warenübergabe und Abgabe des Vertrags getrennte Entscheidungen. Der GPT-Gegenreview bestätigt den Originalfall und 223/223 eigene gezielte Tests, findet jedoch einen Host-Bypass bei turn-in-only bzw. Frage/Zukunftsformulierung. [GPT-332-01/02](testrun_10b/openrouter-20261220-a0-328/GPT_GEGENREVIEW_332.md). Der Questpin zeigt den tatsächlichen Bestand. Figurenmodell, Geländeanzeige, Lesetext, Rast und Ausrüstungsanzeige wurden mit Archivdaten und Chromium geprüft. Keine weiteren Modellaufrufe. [Testnachweise](testrun_10b/openrouter-20261220-a0-328/KORREKTUR_332.md).
- **A0 .328–.331 · ENT-535** übernimmt alle GD5- und K1–K5-Commits auf Basis von [.326](recherche/AVERETH_OPEN_ARCHITECTURE/INTEGRATION_326.md). Der tote Wächter sperrt nach Rückzug die Fracht nicht dauerhaft. Restgefahr und Ort bleiben verbindlich. Nachtests korrigierten die Werkstattauswahl, den Platz für die Rundenzusammenfassung und den doppelten Sprintpreis im Entwurf. [Release 1.432/1.432](testrun_10b/openrouter-20261220-a0-328/pruefung/331release.json) und [ST 82/82](testrun_10b/openrouter-20261220-a0-328/pruefung/331st.json) auf `ef040b5c7`. GPT: 204/204 gezielte Tests, GPT-327-01 eigenständig grün, Originalarchive und Replay byteidentisch verifiziert; [Integration technisch GO, drei gezielte Spielerhoheits-/Bühnenbefunde](testrun_10b/openrouter-20261220-a0-328/GPT_GEGENREVIEW_331.md).
- **GD5 · ENT-522–529** umfasst Rast und Hausrecht, individuelle Jagd, Klassen- und Skillentwicklung, Anlauf, Werkstatt und alternative Questlösungen. [Endabnahme der Basis](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_GD5_ENDABNAHME.md). Der reguläre Tarif bleibt erhalten.
- **K1–K5 · ENT-530–534** mit [Fachplänen und Gegenproben](recherche/AVERETH_KAMPFLABOR/README.md) und [gezielter ST-Spielprobe](testrun_10b/openrouter-20261220-a0-328/ABSCHLUSSBERICHT.md). Bell Vale auf .329, Ergänzungen auf .330. Auf .331 abschließende lokale Sprint- und Hostprüfung. [Originale und Kosten](testrun_10b/openrouter-20261220-a0-328/README.md) mit 43 OpenRouter-Aufrufen für insgesamt 0,027411418 USD. Kontrollierte Einstiegssituationen und visuelle Bühnenprüfung, kein persönlicher Langzeittest.
- **F/E-Basis:** Frontier II .315 bereits auf A0; keine automatische Massensimulation. [Balancebericht](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/INTEGRATION_315.md). Langfristige Balance erst nach Nutzerfeedback, weitere Rangstufen D+ gesondert.
- **Besitzstand** · [Etappen .311–.334](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), Regeln im [Kanon](02_DESIGN_KANON.md). Keine Altaufträge automatisch wiederholen.

## Beschlossene Richtung

Engine ist Autorität für Mechanik, Schutzfolgen, Zustand und Weltgedächtnis; Narrator gestaltet gewöhnliche Szenen. Freitext und HUD ergänzen sich. Keine mechanische Micro-Geografie oder buildübergreifende Save-Migration vor Beta. [ENT-409–417](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis). Entscheidungen und Besitzstand ausschließlich im [Register](ideenregister/register.json).

<a name="nächste-schritte"></a>

## Offene Arbeiten und Freigaben

1. **[World Explorer · GPT-Gegenreview](testrun_10b/openrouter-20261220-world-explorer-334/GPT_GEGENREVIEW.md)**: 441 Inputs, Originalevents/Orte/Kosten unabhängig abgeglichen; 57 besuchte Antwortorte, 15 Rückkehren, kein Länderwechsel/echter Dungeon. Vorrang: bindende Handlungsscope, erstmaliger Reichszugang/Fernhinweise, Beute/Versorgung und Ownership T1. Freie Dungeonentdeckung und U40-05 als Gameplay-Designauftrag; Nutzerentscheidung abwarten, keine Folgeimplementierung beauftragt. Persönlicher Usertest nur nach persönlicher Freigabe mit frischem V4-Chat. Bell Vale ergänzend vorgemerkt.
2. **Beobachten** bleiben die Ortsdeutung nach Flucht, natürliche Sprache über Ise und die Fracht, B1v, Paarpreis, Rüstung sowie Lesbarkeit und Timing auf persönlicher Hardware. Vor weiteren Änderungen die persönliche F/E-Erfahrung auswerten. Keine neue Massensimulation.
3. [Adventure Lab](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/README.md) und F/E-Studien nutzen; alte Baseline nicht unbesehen übertragen, keine neuen W1/E1-Altaufträge.
4. Zurückgestellt: Feilschwurf/Handelsrest, Preis-/Ökonomiefragen, weltweites Revier, Questhäufigkeiten, Bühnen-/Hardwarebeobachtung und Codekonsolidierung Phase 2. Siehe [Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) und Register; keine Beauftragung. Eigenständiger Client bleibt Experiment, C/D-Ränge und Feldschlachten später.

## Letzter persönlicher Usertest

[U40 .333 Glassmere/Rogue-Reedwatch](testrun_10b/user-20261220-191349-333/REVIEW.md): persönliche Spielprobe bis L10/F, vier volle Questabgaben, 393 Gold. [Originale und Manifest](testrun_10b/user-20261220-191349-333/originale/MANIFEST.json). U40-01–06: Dungeon-Gruppenwahrnehmung, Pfeil-CTA, Fangregie, Atlas-Zugang, freier Jagdloop, Kadaver-Kampf; technische Integration .333 bleibt, keine persönliche Gesamtfreigabe. [Bearbeitungsstand .334](testrun_10b/user-20261220-191349-333/KORREKTUR_334.md) mit Gegenproben und Screenshots. Nur U40-05 ist außerhalb dieses Pakets.

[U39 .323 Glassmere/Waybinder](testrun_10b/user-20261219-170625-323/GPT_USERFEEDBACK_ERSTBEFUND.md): .324-Korrektur und [GPT-GO zur Fortsetzung](testrun_10b/user-20261219-170625-323/GPT_GEGENREVIEW_324.md); persönliche Originale nicht auf main, kein Nachweis Installation .324/.326. [U38 .320 Rogue/Bogen](testrun_10b/user-20261219-100943-320/REVIEW.md) bis L9/F; [U37 .315](testrun_10b/user-20261218-221805-315/REVIEW.md) L17/E, Proven, sechs Verträge. Vollständige Quellen im [Runindex](testrun_10b/README.md). Umfangreichere E-Erfahrung weiter offen.

## Quellen

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/README.md) · [05 Branchrollen](05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) · [06 Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [07 Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [Forschungsindex](recherche/README.md) · [Medien](recherche/MEDIENINDEX.md) · [Runindex](testrun_10b/README.md).

[Vorige ausführliche Übergabe bis 20.12.2026](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/03_AKTUELLER_PROJEKTSTAND.md) (vollständige Historie .305–.326 und frühere offene Punkte; nicht als aktuelle Aufgabenliste verwenden).
