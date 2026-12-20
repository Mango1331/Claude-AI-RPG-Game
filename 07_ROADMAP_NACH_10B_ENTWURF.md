# Avereth – Roadmap nach 10B

**Strategischer Vorrat, kein Arbeitsauftrag.** Aktive Arbeiten und Freigaben stehen nur in [03](03_AKTUELLER_PROJEKTSTAND.md). Einzelentscheidungen und Mechanik-Besitzstand stehen im [Register](ideenregister/REGISTER.md). Keine erneute Forschung allein aus historischen Fachplanköpfen.

## Etappenfolge (historische Grundlagen und aktuelle Richtung)

1. **Abgeschlossen:** neue Reise-/Ortsarchitektur, .289-Konsolidierung, P03-Kampfgeometrie, erste UI-/Bühnenphase, Weltkarte/Atlas, F/E-Questfamilien, Handel Stufe 3, Kampfregie, Testarchitektur 2.0, Codekonsolidierung Phase 1. [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md); weitere beauftragte Weiterentwicklungen bis A0 .326 dort.
2. **Technisch abgenommen, Übernahme offen:** GD5 (Rast, freie Jagd, Klassen-/Skillentwicklung, Anlauf, Werkstatt und Questalternativen) auf separatem Integrationsbranch. [Endabnahme](recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GPT_GD5_ENDABNAHME.md). Details und Produktfreigabe in 03.
3. **Kampfforschung I + II und Fachplanung abgeschlossen.** [GPT-Gegenreview I](recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md) und [II](recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW_II.md) münden in [fünf Pakete mit Integrationsplan](recherche/AVERETH_KAMPFLABOR/README.md). KAMPF-25/27, PROG-19, KAMPF-04/18/24 und PROG-07 im Verbund betrachten. [Varianten A–L](recherche/AVERETH_KAMPFLABOR/ENTSCHEIDUNGEN.md) vor einem gezielten Spielpilot gegenprüfen und entscheiden. Keine automatische Übernahme.
4. **Persönliche Spielabnahme:** F/E-Spielerfahrung, neue Mechanikverbindungen und Balance. Reguläre Übernahme, Produktversionsnummer, Testfreigabe und tatsächliche Installation getrennt behandeln.
5. **Weitere große Etappen erst nach Nutzerentscheidung:** neue Spielinhalte und D/C, größere Gegnergruppen und Feldschlachten, weiterführende Weltentwicklung, eigenständiger Client. Kein neuer Rewrite oder automatisch umfassender Balanceauftrag.

## Strategischer Restvorrat

| Richtung | Entscheidung erst nach / Restvorrat |
|---|---|
| Kampf & Progression | Aktuelle Kampfforschung, defensive/unterstützende Stile, Gegner-KI, langfristiges Klassen-/Skillwachstum. D/C und höher separat; [Feldschlachten](recherche/DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md) und Forschung J als Ideen, keine Freigabe. KAMPF-*, PROG-*, MON-*. |
| Wirtschaft und Ausrüstung | Handel Stufe 3, eine Kasse/Angebotsbuch; offene Feilsch- und Preisfragen an echten Nutzungsfällen prüfen. Werkstatt erst mit GD5 freigeben. Frontier II F/E-Basis bereits auf A0, E2-Tarife unverändert. HANDEL-*, PROG-15. |
| Quests und Erkundung | F/E-Familien und Atlas vorhanden, Häufigkeiten, natürliche Abgabe, neue Familien und Weltverknüpfung weiter beobachten. GD5-Pilot nicht mit allgemeiner Questüberholung verwechseln. QUEST-*, WELT-*. |
| Welt, NPC, Party | Beauftragte B/C-Anteile im Produkt, später regionale Eigenart, Bevölkerung, Fraktionsuhren/Gerüchte und NPC-Beziehungen (Register, nicht pauschal aktivieren). Welt-PULSE nur Zukunftsidee WELT-34. |
| Simulation und Balance | Vereintes [Adventure Simulation Lab](recherche/AVERETH_ADVENTURE_SIMULATION_LAB/README.md), [Frontier II](recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/README.md). Keine getrennten Altaufträge für bereits vereinheitlichte Simulatoren. Neue Rang-/Mechanikänderungen am aktuellen Code messen statt alte Kurven fortschreiben. |
| Technik & Langzeit | [Phase 2 Codekonsolidierung](recherche/AVERETH_CODEKONSOLIDIERUNG/02_BEFUNDE.md) nicht beauftragt; gezielte Performance-/Kontextmessungen bei belegtem Bedarf. TECH-* |
| UI / audiovisuelle Atmosphäre | Bühne, Atlas, Gelenkfiguren und Rendering-Verbesserungen vorhanden; gezielte Sichtung, Hardware/Firefox/Langzeitverhalten und manuelle IMM-Medienprüfung weiter offen. Keine erneute allgemeine UI-Forschung ohne Anlass. UI-* |
| Eigenständiger Client | [Architekturexperiment / GPT-Gegenreview](recherche/AVERETH_OPEN_ARCHITECTURE/GPT_GEGENREVIEW.md) als Referenz für später. Keine aktuelle Migration von SillyTavern; [Endgoal](08_ENDGOAL.md) ist Vision. |

## Forschungsvorrat A–G (30.11.2026)

Historische Bereiche A–J: A UI, B Welt/PULSE, C NPC/Party, D Abenteuer/Quests, E Progression/Wirtschaft, F Performance/Langzeit, G Spielvielfalt/Weltanker, H Ideeninventur (abgeschlossen), I Weltgestaltung/Content, J D–S-Progression. [Fachquellen](recherche/README.md#fachquellen-für-spätere-aufträge). Frühere Startpakete sind keine aktuellen Aufträge.

### Startpakete für getrennte Forschungsaufträge

[Historische Startpakete und frühere Reihenfolge](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/07_ROADMAP_NACH_10B_ENTWURF.md#startpakete-für-getrennte-forschungsaufträge). Neue Arbeiten nach 01 und ausdrücklicher Nutzerwahl.

## Historische Planung

<a name="2-npc-kontinuität--neue-fachliche-reihenfolge"></a>

[Vollständige vorherige Roadmap](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8380582680f9db5321d45ba05d6786f9991b62b8/07_ROADMAP_NACH_10B_ENTWURF.md) · [Fachplanarchiv](patch_plans_10b/README.md) · [Ideenübersicht](04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md).
