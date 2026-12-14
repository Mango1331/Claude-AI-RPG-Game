# Avereth Engine – aktueller Projektstand

**14.12.2026 · User30-Korrekturpatch im Experiment umgesetzt (.289).** A1–A4 (Reise/PULSE, menschliche Gegnergruppen, Handelsvereinfachung, Populationen und Gruppenjagd mit natürlich stärkeren Gegnern), B1/B3–B7 und ein temporärer Test-XP-Faktor neuer Kampagnen auf `experiment/287-architecture-simplification` bis [`9bef629d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9bef629d216704946edf94c91f113906797ae87b), Engine `4.3.0-c.6.6.289`. Implementiert und intern technisch geprüft ([Umsetzungs- und Abnahmebericht](recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md)); GPT-Codereview: AP1–AP6 angenommen, Restbefunde GPT-U30-01 bis -03 korrigiert (Bericht §13). Kurze GPT-Abschlussprüfung, Nutzerfreigabe und reguläre Gesamtabnahme ausstehend. Zuvor: User30 (.288) auf Nutzerwunsch beendet und dreifach reviewt; User29-Patch .288 `a4274641`.

## Verifizierte Referenzen

| Zweck | Stand bei dieser Dokumentationspflege |
|---|---|
| Dokumentation und Originale | `main`, vor diesem Pflegecommit `d7ce2453` |
| Aktiver experimenteller Arbeitsbranch | `experiment/287-architecture-simplification`, HEAD [`9bef629d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9bef629d216704946edf94c91f113906797ae87b) (User30-Korrekturpatch .289 auf `a4274641` mit Restkorrekturen nach GPT-Codereview; intern technisch geprüft, [Bericht](recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md)); GPT-Abschlussprüfung ausstehend, keine reguläre Gesamtabnahme |
| Letzter persönlicher Run | [User30](testrun_10b/user-20261213-083903-288/README.md) auf Referenz `a4274641` (.288), beendet; tatsächlicher Installations-SHA nicht belegt. Nächster Test laut Nutzerentscheidung: neue Kampagne auf .289 (ENT-461), nur nach Freigabe |
| Persönliche Spielreferenz User28 | N10.1 [`d257bf64`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d257bf642af6812064497b2cbf1585dc66d96ca5); tatsächlicher lokaler Installations-SHA nicht belegt |
| Reguläre Entwicklungslinie (A0) | `experiment/211-openrouter-helper-single-runner` auf [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c), Produkt `b4abc8ab`, technisch abgenommen; keine allgemeine oder Beta-Freigabe |
| Experimentversion | Engine `4.3.0-c.6.6.289`, Erzählervertrag unverändert `Contract revision: 4.3.0-c.6.6.288`, Planner `plan-c0.8-exp-arch4`, Extractor `extract-6.2-exp-u30`, Deltas `delta-2.2-exp-u30`, Brett `board-5.9` (Code bestätigt). Vorher (`a4274641`): Engine `.288`, Extractor `extract-6.1-exp-u29`, Deltas `delta-2.1-exp-u29` |
| Reguläre Verträge | Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8`, Erzählerkarte `4.3.0-c.6.6.282` (historischer Abnahmestand, [Bericht](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md)) |
| Replay | regulär Referenz `b4abc8ab` (2235 Batch-/298 Modern-Fälle); experimentelle Abnahmen und Abweichungen siehe N8/N9/N10-Berichte, keine Vollabnahme von N10.1 oder User28-Korrekturen behauptet |

HEADs und Vertragsrevisionen vor neuer Arbeit live prüfen. Gleiche Engineversionsnummer bedeutet nicht gleicher Produktstand. Installations-SHA, lokale Änderungen und laufende Prozesse sind aus Git nicht ableitbar.

## Beschlossene Entwicklungsrichtung

[ENT-409–417 und Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) bestimmen die Richtung: Engine = Mechanik, Schutzfolgen, dauerhafter Event-/Fold-Zustand und Weltgedächtnis; Narrator = freie gewöhnliche Szenen und Details. Keine mechanische Micro-Geografie; wiederbesuchbare Orte, NPC-Identitäten und relevante Weltfolgen bleiben. UI ergänzt Freitext. Die Zielarchitektur ist im Experiment implementiert und mehrfach überarbeitet; sie ist noch **nicht** als regulärer Produktstand übernommen. [Fachplan §13/14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) · [Kanonentwurf](recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md) (kein Ersatz des verbindlichen Kanons).

Die späteren Entscheidungen sind im [Register](ideenregister/REGISTER.md) maßgeblich: N1–N10/T1–T9 (ENT-418–427; N7 ursprüngliche Claude-Variante, T10 entfällt), D1–D7 (ENT-428–434; D7 Bewertungsmaßstab), E1–E6 und Priorisierung (ENT-435–441), Bergungspause (ENT-442), Jagd/PER (ENT-443–446), User28-Korrekturen (ENT-447), User29-Patchrichtung E1–E7 und Umfang (ENT-448–455, im Experiment .288 umgesetzt, nicht übernommen), User30-Korrekturpatch: Handel A3, menschliche Gruppen, Einzel-/Gruppenjagd, Umfang, keine XP-Senkung, neue Kampagne, Test-XP-Faktor (ENT-456–462, im Experiment .289 umgesetzt, nicht übernommen). E3 (ENT-437): keine Balanceänderung außer den in ENT-450/451 beschlossenen Werten nach Umsetzung. Gewöhnliche Suche und Spurverfolgung ohne Würfel, PER nur für wirklich Verborgenes; Initiative floor(AGI + PER × 0,5), gezielte physische Fertigkeiten im bisherigen Budget mit PER. Keine Save-Migration vor Beta.

<a id="stand"></a>

## Letzter belegter persönlicher Usertest

[User30, beendet](testrun_10b/user-20261213-083903-288/ABSCHLUSSREVIEW.md), Alderwatch/Mage, Seed 2666876678, Referenz `a4274641` (.288), M0–264, 132 Eingaben, 121 Turns, 2413 Events, Endstand Level 13, 742 Gold, 17 gewonnene Kämpfe, sieben Abschlüsse; L15/E-Spiel nicht erreicht. Befunde: Reise/PULSE-Anwesenheit, menschliche Gruppen, Handel, Familien/Populationen und Jagd. [Claude-Gesamtprüfung](testrun_10b/user-20261213-083903-288/CLAUDE_ABSCHLUSSREVIEW.md) · [GPT-Gegenreview](testrun_10b/user-20261213-083903-288/GPT_GEGENREVIEW_CLAUDE.md); umgesetzt im Korrekturpatch .289.

**Voriger Run:** [User29, Zwischenstand 02](testrun_10b/user-20261212-092111-287/REVIEW_02.md), Ashbridge/Warrior, 76 Eingaben, Level 8; Befunde im User29-Patch .288 umgesetzt.

## Nächste Schritte

**Jetzt:** Der [User30-Korrekturpatch .289](recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md) ist im Experiment umgesetzt: AP1 `bd5fe39d`, AP2 `0f613366`, AP3 `3af968e0`, AP4 `bee563c9`, AP5 `4bb1deaf`, AP6 `56033f5e`, Abschluss `8166f07d`/`1b63eedf`/`1d47e23a`, Restkorrekturen nach GPT-Codereview `9bef629d` (GPT-U30-01 Handelszustimmung, -02 Einzelreferenzen der Gruppenjagd, -03 getrennte menschliche Gruppen; Bericht §13). Er ist intern technisch geprüft: Zieltests rot/grün, `test:release` 4893/4893, isolierte ST-Modi `campaign_current` 77/77, `trade_hud` 47/47 und `hud_matrix` 98/98 (Mock, Sandbox). Die 257 bestehenden Batch- und 19 Modern-Abweichungen von `a4274641` bleiben offen, als dieselbe ID-Menge (Korpusurteil daher weiter FEHLER); neue Abweichungen sind einzeln mit `U30-…` bzw. `User30 .289` angenommen. Natürliche Modellwirkungen (Extraktor `count`/`more`, Planer `sell`/`offer.accept` ohne Angebot, Erzählung der Jagdgruppe) sind offline nur am Vertrag geprüft. Offen: kurze GPT-Abschlussprüfung der Restkorrekturen (Prüfpunkte im Bericht §13.5) und die ausdrückliche Nutzerfreigabe für den nächsten persönlichen Test (neue Kampagne, optional XP-Faktor 1,5 nach Bericht §11). Keine Installation, kein Merge.

**Beobachten / später:** Szenenabgänge (Ferrywoman), dauerhafte Ortsidentität vs. vergängliche Tätigkeit/Spur, Phantom-Entitäten, NPC-Wissen und Namen, Dungeon-Dichte, HP-Erzählton, Skill-Stone-Angebote, Questbrett-Latenz. Kein Auftrag hierzu. Finanzleser, GIVE-DESK, Stückwaren, Listenpreise, Kartenverfall und übrige ENT-441-Restpunkte bleiben zurückgestellt; Bergungsaufträge auf neuen Brettern pausiert (ENT-442). Vor einer regulären Übernahme stehen passende technische Gesamtabnahme einschließlich voller Replays und ausdrückliche natürliche Abnahme/Nutzerannahme aus.

## Abgeschlossene Etappen seit .283

Historische Abnahmen und Zwischenkandidaten sind keine neuen Aufträge. Die ausführliche Chronik liegt im [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) und im [Forschungsindex](recherche/README.md).

| Etappe | Ergebnis / Quelle |
|---|---|
| .283–.287 regulär, User23–26, Lorebook v0.15 | [Abnahmen und Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md); A0 `851f6278`, Lorebook-Endkandidat `d847e975` |
| K0–K3/B3 | Vergleich abgeschlossen, keine Gesamtübernahme; [Bericht](recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md) |
| Architekturtransformation, KR1/KR2 bis K14 `11d7ab1b` | [Architektur-Naturtest](recherche/AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md), damaliges NO-GO, durch spätere Entwicklungsphasen überholt |
| Mechanikrunde und Naturtest K17/K18 | [Umsetzung](recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Naturtest](recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md); damaliges NO-GO |
| D1–D7, N8 `b7dc9559` | [Nutzertest mit GPT-Gegenreview und E1–E6](recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md), 89,2 % sofort erfolgreich laut Bericht; D7 erlaubt persönlichen Entwicklungstest mit Einschränkungen, keine Produktabnahme |
| N9 `62ab7868` | [Gezielte Abschlusskorrektur](recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md), Release 4662/4662, ST 72/72 laut Bericht; Bergung pausiert |
| N10 `ad27c757`, N10.1 `d257bf64` | [Jagdsuche und PER](recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md); N10.1 Zieltests 5/5, Suchregression 1741/1741 laut Bericht, keine volle Release-/Replay-Abnahme; User28 liefert natürliche Teilbelege |
| User28-Korrekturen `e8f4cf8c` | [Implementiererbericht](testrun_10b/user-20261212-025145-287/UMSETZUNG_KORREKTUREN.md), fünf Korrekturen, GPT-Diffreview angenommen |
| User29-Patch .288 `a4274641` | [Umsetzung und Abnahme](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md), Release 4834/4834, GPT-GO für persönlichen Test; User30 darauf gespielt |

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

[Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) und [Register](ideenregister/REGISTER.md) sind die Quellen für spätere Optionen. Keine Wiederaufnahme historischer E4b-/B–J-Pakete ohne ausdrücklichen Auftrag; Atlas und größere Welterweiterung nach Architekturabnahme. IMM-Medienprüfung weiter offen.

[Voriger ausführlicher Snapshot (N10.1 vor User28)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/430ea2675131a1f3701dfa5ee8a94c8bab02fd2a/03_AKTUELLER_PROJEKTSTAND.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Runindex](testrun_10b/README.md).
