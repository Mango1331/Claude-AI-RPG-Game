# Avereth – Roadmap nach 10B

Den nächsten Schritt nennt ausschließlich der [Projektstand](03_AKTUELLER_PROJEKTSTAND.md#nächste-schritte). Claim + State, Rangfundament und erste E-Implementierung sind abgeschlossen. Diese Roadmap wählt nur strategische Richtungen aus; einzelne Ideen, ihr Umsetzungs- und Entscheidungsstand stehen ausschließlich im [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md) ([Übersicht 04](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)).

| Thema | Entscheidung erst nach |
|---|---|
| E-Spielgefühl und Wirtschaft | Natürliche Spieltests; [Beobachtungsfragen](recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md). Kein beauftragter .264-Patch. Register: PROG-01, HANDEL-01–08. |
| D und weitere Ränge | E-Erfahrungen; [Fachentscheidungen](recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) und [Balanceforschung](recherche/README.md). Waffenrichtung ca. ×1,4, Wirtschaft ca. ×2,5 bis B; konkrete Werte offen. Register: PROG-02. |
| B/A/S | Gesonderte qualitative Entwicklungsbedingungen, Seltenheit und besondere wirtschaftliche Sprünge A/S. |
| Neue Abenteuerfamilien | Jagd/Dungeon sowie D1a mit Aufsuchen/Bergung sind Besitzstand. D1b–D3, Schutz/Rettung und Lieferung/Eskorte erst nach weiterer Fachentscheidung und Bewährung. Register: QUEST-01–04, QUEST-09. |
| Weltleben, NPC und Party | Natürliche Befunde zu Kontinuität, Ereignissen, Begleitern und Verhandlungen. [Historische Fachpläne](patch_plans_10b/README.md). Register: WELT-*, NPC-*, PARTY-*. |
| UI und Skalierung | E0–E10 auf .276 umgesetzt/konsolidiert; audiovisuelle Atmosphäre auf .283 technisch abgenommen, reale Medienprüfung im nächsten Usertest offen; neue UI-Pakete nur nach natürlichen Spielbefunden. Grundlage: [Fachplan IMM](recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) (ENT-385–393), [UI-Ideen](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) bleiben erhalten. Kontext-/Speicherumbau erst bei belegtem Nutzen. Register: UI-*, UI-I1–I8. |

**Aktueller Übergang:** Die beauftragten Anteile von B/C/D/E/F/G/I und IMM sind bis .283 umgesetzt bzw. überprüft; kein pauschaler Abschluss aller Fachpläne. Aktive Restumfänge und nächste Spielbeobachtung stehen in [03](03_AKTUELLER_PROJEKTSTAND.md). Die folgenden Forschungsstarts dokumentieren den damaligen Vorschlag, keinen neu laufenden Auftrag.

## Forschungsvorrat A–G (30.11.2026)

Ergänzt um H nach dem .276-Diffreview; A–H bilden einen Ideen- und Forschungsvorrat, keine Produktaufträge. Die Überschrift bleibt als stabiler Archivanker erhalten.

**Ideen für gesondert zu beauftragende Forschung, keine Implementierungsfreigabe und keine aktive Aufgabenliste.** Priorisierung nach Nutzen und verfügbarem Kontingent; auch negative Ergebnisse sind wertvoll.

| ID | Forschungsgebiet | Untersuchungsrahmen |
|---|---|---|
| A | UI-Gesamtqualität | Große Grundprüfung abgeschlossen auf .275, Konsolidierung .276 und GPT-Diffreview abgeschlossen. [Gegenreview](recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) · [GPT .276](recherche/AVERETH_276_GPT_DIFFREVIEW.md). Weiter nur zielgerichtet nach User21 (Gestaltung, Bedienung, Langzeitverhalten, Restbefunde), kein erneuter Voll-Audit. |
| B | Lebendige Welt und PULSE | Ereignisverteilung, Abwechslung nach Ortsart, Reise- und Rückwegfenster (F1), wiederkehrende NPCs, fortlaufende Ereignisse und organische Nebenhandlungen; alternative Ereignisauswahl experimentell vergleichen. |
| C | NPC-Tiefe und Beziehungen | Persönlichkeit, Erinnerung, Eigeninitiative, Freundschaft, Rivalität, Vertrauen und Begleiterentwicklung; keine künstlichen Beziehungspunkte, NPC-Autonomie erhalten. |
| D | Neue Abenteuerfamilien | Aufklärung, Erkundung, Rettung, Schutz, Beschaffung/Bergung, Lieferung/Eskorte, mehrstufige Aufträge und organische Abenteuer außerhalb der Gilde. Vorhandene ruhende Pfade und Fachpläne nutzen. |
| E | Progression F–S und Wirtschaft | Auf E-Fachentscheidungen aufbauen; qualitative Rang- und Klassenentwicklung, Spezialisierungen, Ausrüstung, Seltenheit, Kaufkraft, Monster-/Dungeon-Skalierung und Balance-Simulationen. D+ erst nach E-Erfahrung freigeben. |
| F | Performance nach UI-Ausbau | Neue Messbasis, Systemaktionen und vermiedene Modellaufrufe, Prompt-/Kontextgröße, Rollenverteilung, Modellkombinationen, lokale Kontextverdichtungsversuche, lange Kampagnen. Bestehende Performanceforschung nutzen. |
| G | Explorative Spielideen | Besondere Begegnungen, seltene Entdeckungen, Dungeonvarianten, besondere Händler/Lehrer, persönliche Langzeitziele, sinnvolle Verwendung seltener Materialien und Gegenstände. |
| H | Historische Ideen und Entscheidungen | **Abgeschlossen 30.11.2026:** drei unabhängige Berichte und ihre Konsolidierung ([Bericht](recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md)). Ergebnis ist das gemeinsame [Ideen- und Entscheidungsregister](ideenregister/REGISTER.md); Pflege nach [01](01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister). Die Forschungen B–G nutzen das Register als Eingangsliste. |

**Historischer Startvorschlag parallel zu User21 (30.11.2026):** H (Ideen-/Entscheidungsinventur), B (Weltleben/PULSE) und F (Performance und Tokenökonomie, zunächst Offline-Basis) in getrennten Chats; D (Abenteuerfamilien) als nächste unabhängige Untersuchung, C/E/G nach Kapazität. A erst wieder bei neuen UI-Spielbefunden. H ist abgeschlossen; laufende Analysen dürfen die H-Berichte oder das Register nutzen, ohne auf weitere Pflege zu warten. E/D+ bleiben Forschung bis zur E-Spielerfahrung. Die endgültige Priorisierung entscheidet der Nutzer.

**Erwartete Ergebnisse je beauftragtem Thema:** Code- und Originaldatenanalyse, bestehende Fachquellen statt Wiederholung alter Forschung, Alternativen mit Vor-/Nachteilen, bei Nutzen isolierte Offline-Prototypen und Messungen, offene Designentscheidungen, später nutzbarer Fach-/Implementierungsplan mit Abnahmematrix. Berichte und reproduzierbare Belege unter `recherche/` ablegen und im [Forschungsindex](recherche/README.md) verlinken; Status als Forschung, nicht als beschlossener Kanon.

**Arbeitsgrenzen:** Den im [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) genannten Produktstand verwenden (die Forschungen A–H liefen auf .276 `d2a4ba58`); vor jedem Auftrag tatsächlichen Remote-HEAD dokumentieren. Lokale isolierte Prototypen nur, wenn sie einen Erkenntnisgewinn liefern. Keine konkurrierenden Produktänderungen, neuen Remote-Branches, Force-Pushes, Migrationen oder kostenpflichtigen Provideranfragen ohne gesonderten Auftrag. Keine Wiederholung der großen .275-Audits, 157 Kampagnen oder 430 Soll-Ist-Zeilen. Historische Originale nur gezielt als Evidenz. Dokumentation je Auftrag in eigenem Bericht/Belegordner; vor main-Push zwischenzeitliche fremde Commits integrieren.

**Modell-/Kontingentstrategie:** siehe [01](01_ARBEITSWEISE_GPT_CODEX.md#modelle-und-prüfaufwand-arbeitsstandard-nach-276). Opus 5.5 Extra hoch, Ultracode aus, Schnellmodus aus; Fable für gezielte Analysen Hoch/Extra hoch ohne Ultracode, sobald verfügbar. Tatsächliches Kontingent prüft der Nutzer. Prüfumfang nach der [Abnahmestrategie](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie). Keine künstliche Tokenverbrennung oder redundanten Agentenkaskaden. Umfangreiche Forschung in eigenständige abschließbare Berichte teilen; Zwischenbefunde rechtzeitig sichern.

### Startpakete für getrennte Forschungsaufträge

| ID | Erste Untersuchungsrichtung und Ergebnis |
|---|---|
| H | Abgeschlossen; siehe Register und [Konsolidierung](recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md). |
| B | Gegenwärtigen PULSE-/Weltzustand lesen; Ereignisvielfalt und Abwechslung, fortlaufende Konflikte, Gerüchte, Rückkehr von NPCs und Reisefenster untersuchen. Alternativen und kurze Offline-Prototypen nur bei Bedarf. Kein neuer paralleler Encounter-Würfel. |
| F | .276-Modellpfade, vermiedene Aufrufe, Promptgrößen und UI-/Hostkosten mit bisheriger Performanceforschung abgleichen; Kosten/Token pro brauchbarer Handlung und Messplan für User21. Keine aktuelle natürliche .276-Messung behaupten, bevor Originale vorliegen. Claude-Entwicklungszeit und OpenRouter-Spielkosten getrennt. |
| D | Vorhandene Questfamilien, ruhende Delivery/Escort, Aufklärung, Schutz/Rettung, Bergung und organische Abenteuer fachlich untersuchen; überprüfbare Ziele und Varianten, keine Doppelbuchung und keine starre Plotfolge. |

Jeder Auftrag bekommt einen eigenen Dateinamen `recherche/AVERETH_276_FORSCHUNG_<ID>_<THEMA>.md` und bei Bedarf einen gleichnamigen Belegordner. Neue Ideen und Restpunkte werden nach [01](01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister) dem Register zugeordnet; keine parallelen eigenmächtigen Änderungen an Kanon, Roadmap oder Produkt. Keine automatische neue Spielmechanikfreigabe.

## Historische Planung

<a name="2-npc-kontinuität--neue-fachliche-reihenfolge"></a>

[Vorherige Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md) · [Ältere Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [Ideenkatalog](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md).
