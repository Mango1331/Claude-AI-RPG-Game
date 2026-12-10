# Avereth – Forschungs- und Abnahmeindex

Aktuelle Quellen zuerst. Dieser Index enthält keine zweite Aufgabenliste. Abgeschlossene Etappen und überholte Planfassungen sind im [Forschungsarchiv](archiv/README.md) bzw. [Fachplanarchiv](../patch_plans_10b/README.md) erschlossen; Originale bleiben für Registerbelege, Links und Reproduktion am bisherigen Pfad. Aktueller Stand in [03](../03_AKTUELLER_PROJEKTSTAND.md).

## Aktuelle Architekturplanung und letzte Teststände

| Zweck | Maßgebliche Quelle |
|---|---|
| **Naturtest · Claude-Gegenreview und Fachplan Mechanikverbesserungen · 10.12.2026**: unabhängiger Review vor Kenntnis des GPT-/Nutzerfeedbacks (CLAUDE-NAT-01–11; Jagdzählung über wortgleiche Artnamen als Regression gegenüber A0, Kampfeinstieg aus MEDIUM an der Ein-Band-Regel mit irreführender Meldung, HUD ohne Annäherung vor Kampfbeginn, neue Ziele ohne Engine-Ankunft, Besitz bei bloßem Gebrauch); danach Abgleich und Fachplan mit zehn Korrekturen ohne Wahl (T1–T10) und zehn Entscheidungen (N1–N10, beantwortbar als „N1: B, …“; vier Empfehlungen ändern frühere Festlegungen ausdrücklich: N1 und N4 §13.4.5, N3 ENT-414, N8 §13.4.4). Kostenlose Gegenproben archiviert; Teststrategie mit grober Schätzung 0,6–0,9 USD **nicht freigegeben**. Nutzerauswahl N1–N10 endgültig (N7 A nach ursprünglicher Claude-Variante; GPT A* zurückgestellt; N8 A; T10 entfällt), Register ENT-418–427, bereinigter Umsetzungsrahmen §12.6; gezielte Mechanikrunde auf K14 freigegeben, Umsetzung läuft, kein Budget | [Fachplan](AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md) · [Entscheidungen §12](AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Gegenreview Claude](AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md) · [Gegenproben](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/claude_gegenproben/README.md) |
| **Naturtest · GPT-Gegenreview und Nutzerfeedback · 10.12.2026**: HUD/Freitext-Kampfvergleich ausdrücklich gewünscht, Artgruppen/individuelle Profile, Jagdgebiet/Besitz/Reise als Prüfvarianten; Auswahl siehe Fachplan §12; unabhängiger Claude-Naturtestreview und konsolidierter Fachplan liegen vor (Zeile darüber). Keine Implementierungs- oder Budgetfreigabe. | [GPT-/Nutzerfeedback](AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md) |
| **Architektur-Naturtest Abschluss · 10.12.2026**: Phase 2 mit 15 freien Kampagnen-IDs und 776 Eingaben (sechs Läufe mit 76–80 Eingaben), Gegenproben K13 und K14 aus KR2-13/14; Zielwerte §13.10.2 nicht erreicht (am Vergleichsstand sofort 80,4 %, wiederhergestellt 38,0 %, 9 P-Fehlbuchungen; NPC 91,5 %); wiederkehrende Blockaden Jagdzählung und Kampfeinstieg; 0 produktbedingte Abbrüche; Endabnahme K14 `11d7ab1b` grün, Revisionsprobe 2.142/2.142; beide Korrekturrunden genutzt, A0 bleibt regulär; **NO-GO** für den persönlichen Featherless-Test, Befunde zur Nutzerentscheidung; 2,312 von 3,00 USD | [Abschlussbericht](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md) · [Änderungsindex](AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md) · [Archiv](../testrun_10b/openrouter-20261210-architektur-naturtest/README.md) |
| **Architektur-Naturtest Phase 1 · 10.12.2026** (Zwischenbericht): OpenRouter GLM-Flash, 263 Eingaben in 8 Startlagen × 2 Seeds und 115 Eingaben in 7 Gegenproben; Korrekturrunde 2 (KR2-01–11, Produkt `7682d321`, Phase-2-Stand `d75211ce`); Zielwerte §13.10.2 nicht erreicht (sofort 75,2 %, Fehlbuchungen 9 bzw. 6), keine Regression durch KR2; Phase 2 abgeschlossen (Zeile darüber); keine Produktfreigabe | [Bericht Phase 1](AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md) |
| **Architekturtransformation Korrekturrunde 1 · 10.12.2026**: Runde 1 von höchstens 2 nach den Abschlussreviews von GPT und Claude; CLAUDE-ARCH-R01/R02/R11 und GPT-P5-01–05 behoben (letzte Produktänderung `b7e4dc9a`), Gebietsreplayprobe, Schutztests, Vertrag, Zielkorpus ohne Quote, neue Referenzen; technische Wiederabnahme ohne Modellkosten; gezielte GPT-Restabnahme abgeschlossen, danach Naturtest (oben); keine Produktfreigabe | [Bericht Korrekturrunde 1](AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md) · [Kanonentwurf](AVERETH_ARCHITEKTUR_KANONENTWURF.md) |
| **Architekturtransformation Pakete 1–5 · 09.12.2026**: Umsetzung auf `experiment/287-architecture-simplification`, technische Abnahme Stufen 1–4 ohne Modellkosten; technischer Abschlussreview (Claude, statt Codex/Astra): NO-GO für natürliche Modelltests vor Korrekturrunde 1 (R01, R02, R11), danach GO; GPT-Abschlussreview liegt vor, beide Reviews in Korrekturrunde 1 bearbeitet (Zeile darüber); keine Produktfreigabe | [Bericht Paket 5](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md) · [Abschlussreview Claude](AVERETH_ARCHITEKTUR_ABSCHLUSSREVIEW_CLAUDE.md) · [Kanonentwurf](AVERETH_ARCHITEKTUR_KANONENTWURF.md) · [Paket 1](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_1.md) · [Paket 2](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md) · [Pakete 3/4](AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md) |
| **Architekturvereinfachung und Weltgedächtnis · 08.12.2026**: §13 Abschlussfassung und Nutzerentscheidungen §14 freigegeben; Einheitswährung und kreative Handelsangebote beschlossen; Umsetzung als Experiment in den Paketen 1–5 | [§13 Fachplan](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) · [§14 Nutzerentscheidungen](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · [Kanon](../02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) · ENT-409–417 |
| .287 · Reguläre Architektur konsolidiert (K0); Claude-Fortsetzung K1–K3 technisch abgenommen, natürlicher Vergleich mit 22 Läufen abgeschlossen, keine Übernahme | [Konsolidierungsbericht](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md) · [Gesicherter Stand und Übergabe](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/abschluss/UEBERGABE.md) · [Claude-Fortsetzung K1–K3](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md#claude-fortsetzung-k1k3-technische-abnahme-und-natürlicher-abschlussvergleich) · [Originale K1–K3](../testrun_10b/openrouter-20261207-claude-k1-abschluss/README.md) |
| .287 · Natürlicher OpenRouter-Vergleich mit experimentellen Korrekturen an A und B, Originalreplays und Kosten | [Architekturvergleich und Entscheidung](AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md) · [Originalkampagnen und Auswertung](../testrun_10b/openrouter-20261207-codex-ab-architektur/README.md) |
| .287 · Entwicklung und technische Abnahme des Experimentbranches vor dem natürlichen Vergleich | [Entwicklungs- und Abnahmebericht](AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md) · [Daten und Reproduktion](AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS/README.md) |
| .287 · User26-Korrekturen: Gildenbrett, lokale Szene, Jagdsuche; GPT-Restkorrekturen GPT-287-01–04 (§17); technisch abgenommen, GPT-Restreview in der Zusammenarbeit abgeschlossen, keine persönliche Freigabe | [Umsetzung, Abnahme und Installation](AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) |
| .286 · Abschluss der Reisekonsolidierung; GPT-GO User26 auf `bcfd7a58` | [Umsetzung, Abnahme, GPT-Gegenreviews und Installation](AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) |
| Lorebook v0.15 · Endkandidat auf `experiment/211…` `d847e975` nach GPT-Gegenreview, nicht installiert (erst nach User26 und abschließendem GPT-Gegenreview) | [Abschlussbericht Weltlore v0.15](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md) (§11 Endfassung) · [Belege](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/README.md) |
| Persönliche Spielbeobachtung | [Letzter Originalrun User26](../testrun_10b/user-20261207-020724-286/README.md) · [Runindex](../testrun_10b/README.md) |
| IMM · technisch umgesetzt, reale Medienbelege noch unvollständig | [Abnahme §6](AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md#6-offene-manuelle-prüfungen-a1a12-nutzer-echte-medien-neue-kampagne) · [GPT-Abgleich](AVERETH_283_IMM_GPT_DIFFREVIEW.md) |
| Performance/Langzeit | [.283 Vertiefung Claude](AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md) · [GPT](AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT.md) · Fachplan F unten; Beobachtung statt neuer Auftrag |
| Abnahmestrategie | [Konsolidierungsbericht](AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Verbindliche Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) |

## Fachquellen für spätere Aufträge

Nur teilweise umgesetzte bzw. zurückgestellte Pakete; kein automatischer Auftrag. Vor neuer Beauftragung Status/Entscheidungen im [Register](../ideenregister/REGISTER.md) abgleichen, nicht historische Planköpfe als Ist-Stand verwenden.

| Thema | Fachquelle |
|---|---|
| Reise, Ort und Szene · .287 | [Unabhängige Codex-Untersuchung mit Gegenproben und Architekturvergleich](AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md) |
| B · Welt/PULSE | [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) |
| C · NPC/Beziehungen | [Fachplan C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) |
| D · Abenteuer | [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) |
| E · Progression/Wirtschaft | [E-Fachentscheidungen](AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Fachplan E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) · [V2-Kalibrierung](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md) |
| F · Performance | [Fachplan F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) |
| G · Spielvielfalt | [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) |
| I · Content | [Fachplan I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) |
| J · Langzeitprogression | [Forschung J](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) |

## Historische Etappen

| Gruppe | Archiv |
|---|---|
| Reise/Ort/Szene .285–.286, ABC/ABC2/OPT, drei GPT-Fachplanreviews | [Reisearchitektur](archiv/README.md#reise-ort-szene-285286); E4b bleibt gesperrt |
| .281–.284, IMM und Korrekturpakete | [Konsolidierung](archiv/README.md#konsolidierung-281284) |
| .276–.280 und A–J | [Abnahmen und Forschungsursprung](archiv/README.md#konsolidierung-276280) |
| UI .271–.275 und frühere Forschung | [Historisches Forschungsregister](archiv/README.md) |
| Frühere Fachpläne | [Fachplanarchiv](../patch_plans_10b/README.md) |

[Vollständiger früherer Forschungsindex mit allen Detailbelegen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/383a19d464f20c25dd07a2bf338735b6b9607f98/recherche/README.md) · [Etappenindex](../06_PATCH10B_MASTERPLAN_UND_REVIEWS.md). Keine Originalberichte oder Messarchive gelöscht; die alte Aufgaben-/Statusdarstellung ist durch diese Übersicht ersetzt.
