# Avereth Engine – aktueller Projektstand

**Verbindlich für Folgeaufträge** · [Pre-Beta bis zur ausdrücklichen Beta-Entscheidung](01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026) · [Gezielte Testauswahl](01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · Kurzer Übergabesnapshot. Der Verlauf aller Etappen steht in [06](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md), der [vorige ausführliche Snapshot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/03_AKTUELLER_PROJEKTSTAND.md) im festen Commit `cedc7aef`.

## Stand 17.12.2026

**A0 .306 · [Atlas IV](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iv/INTEGRATION_306.md) · [`2a3df80a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2a3df80ae9e1019c907a3dc617579408de0c63a6)**. Karte, Ortsbuch und Reiseplanung sind vereint. Öffentliche Adressen werden beim Stadtbesuch bekannt. Von .305 nur die ST-Erweiterung ersetzen, Kampagne fortsetzen.

**.305 · [Codekonsolidierung Phase 1](recherche/AVERETH_CODEKONSOLIDIERUNG/05_UMSETZUNG_PHASE_1.md)** · [GPT-GO](recherche/AVERETH_CODEKONSOLIDIERUNG/08_GPT_ABSCHLUSSGEGENREVIEW_PHASE_1.md). Es gilt ausschließlich V4, Pfad C, Ruleset 2 ohne private Quests. Für Chats vor .305 gilt ein Neustart. Offen für die unbeauftragte Phase 2 bleiben c-Flag, `applyWorld`/world.js, Vertrag v1, Alt-Räume und ruleset-geschlüsselte Contentdaten.

**Darunter auf A0:**
- [Testarchitektur 2.0 `15c56899`](recherche/AVERETH_TESTARCHITEKTUR_2/README.md): 155 Testdateien, `test:quick` und `test:release`. Replay-Korpus und Goldreferenz sind archiviert; Spielprüfung über `npm run campaign`.
- [Handel Stufe 3 .304 `a4b83ba0`](recherche/AVERETH_HANDELSARCHITEKTUR/16_UMSETZUNG_STUFE_3.md) und [Stufen 0–2 `e9929a83`](recherche/AVERETH_HANDELSARCHITEKTUR/12_UMSETZUNG_STUFEN_0_2.md): eine Kasse, bindender Engine-Preis und ein gemeinsames Angebotsbuch (ENT-504–507).
- [Kampfregie .303 `91cd56d1`](recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/13_INTEGRATION_303.md) mit dem Standard `adaptive` (ENT-499–503).
- Streaming und Erinnerungsfilter .302. GLM-5.3-Flash `low` bleibt für alle Rollen Standard.
- [Spielbühne, Atlas II/III und Questgenerierung .301](recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md).

## Referenzen

| Zweck | Stand |
|---|---|
| Dokumentation und Originale | `main`. Produktcode liegt nur auf Branches. |
| Entwicklungslinie A0 | `experiment/211-openrouter-helper-single-runner` · .306 `2a3df80a` |
| Aktive Verträge | Engine `4.3.0-c.6.6.306` (`CONTRACT_SINCE` .305) · Planner `plan-c2.0-book` mit `cmd-2.0-trade-book` · Narrator `4.3.0-c.6.6.295` · Extractor `extract-6.3-atlas` · Deltas `delta-2.4-trade` · Brett `board-engine-1` |
| Experimentreferenzen (nicht mergen) | Bühne `experiment/299-living-stage` (in .301 enthalten) · Handel 291 `0c17b4f7` · UI `experiment/290-ui-stage` `52a197ec` · Kampf `9b011d93` (in .303) · Handelsversuch `e3399c5f` · Ausrüstung `0d3af7fb` · Kontext `c1a49aee` |

Gleiche Versionsnummer bedeutet nicht gleicher Commit. Der lokale Installations-SHA, ungepushte Arbeit und laufende lokale Prozesse sind unbekannt.

## Beschlossene Richtung

[ENT-409–417 / Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis): Die Engine führt Mechanik, Schutzfolgen, Zustand und Weltgedächtnis. Der Narrator erzählt gewöhnliche Szenen und Details. Keine mechanische Micro-Geografie, keine Save-Migration vor der Beta. [Architekturfreigabe User31](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md).

## Offene Arbeiten und Freigaben

| Thema | Nächster Schritt |
|---|---|
| **Persönlicher Test** | Kampfregie ([Build .303](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_303_KAMPFREGIE.md)) und Handel ([Usertest-Hinweise](recherche/AVERETH_HANDELSARCHITEKTUR/README.md#nächster-persönlicher-usertest)) auf .305 mit neuer Kampagne. Installation und Kosten brauchen eine eigene Freigabe. |
| **Handel** | Die HU-07/08-Korrektur in `a4b83ba0` hat noch keinen eigenen Gegenreview ([16 §9](recherche/AVERETH_HANDELSARCHITEKTUR/16_UMSETZUNG_STUFE_3.md#9--nachtrag-letzte-korrektur-nach-gpt-gegenreview-18)). Folgeaufträge: Abbau der Wortregeln der Antwortseite und ein Feilschwurf. Die Balancing-Durchsicht der Richtpreise ist offen. |
| **Ausrüstung** | [ENT-495–498](recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md). Designrichtung freigegeben; Fachpläne und Schnittstellenabstimmung mit Kampf und Handel (ENT-498) vor einer gesonderten Integration. Kein Produktauftrag. |
| **Quests** | [F/E-Familien](recherche/AVERETH_QUESTFORSCHUNG/13_QUESTFAMILIEN_F_E.md) auf A0. Häufigkeiten und Balance offen; höhere Ränge unverändert. Kreative Ideen: [Questwelt](recherche/AVERETH_KREATIVE_QUESTWELT/README.md) (QUEST-19). |
| **Codekonsolidierung Phase 2** | [Befund-Backlog](recherche/AVERETH_CODEKONSOLIDIERUNG/02_BEFUNDE.md), offen und nicht beauftragt. Offene Punkte der [Problemliste .298](recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/ABSCHLIESSENDE_PROBLEMLISTE.md) siehe [Abgleich](recherche/AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/05_UMSETZUNG.md#abgleich-problemliste-298-n13). |
| **Bühnenpflege** | [Restfragen Feinschliff I](recherche/AVERETH_FEINSCHLIFF_I/BESTAND.md): Gruppeninszenierung, Name von Arcane Wave, IMM-Medienprüfung. Keine weitere UI-Großrunde. |
| **Welt und Atlas** | [ENT-508](ideenregister/REGISTER.md#ent-508) ergänzt [ENT-478–488](recherche/AVERETH_ATLAS/UEBERNAHME.md). Beide Kontinentansichten bleiben erhalten. Welt-PULSE nur als Zukunftsidee (WELT-34). |

## Letzter persönlicher Usertest

[User34](testrun_10b/user-20261216-071037-298/REVIEW.md) · .298, Alderwatch/Mage bis M78 · [Manifest](testrun_10b/user-20261216-071037-298/MANIFEST.md). Davor [User33](testrun_10b/user-20261215-024428-290/REVIEW.md) · Bühne II .290. Automatisierter Naturtest [II-B](testrun_10b/openrouter-20261216-ui-naturtest/ABSCHLUSSBERICHT.md) auf .298.

## Quellen bei Bedarf

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/register.json) · [06 Etappen](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Medienindex](recherche/MEDIENINDEX.md) · [Runindex](testrun_10b/README.md) · [07 Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) · [08 Endgoal (unverbindliche Vision)](08_ENDGOAL.md).
