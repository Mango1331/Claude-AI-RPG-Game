# Avereth Engine – aktueller Projektstand

**15.12.2026 · Schwerpunktwechsel zu Spielinhalten.** Architektur und P03 sind abgeschlossen. Handel .291 samt Spielbühne IV Plus ist auf A0 übernommen. Weltkarte, Quests und Charakterwerkstatt sind die aktuellen Themen. Dieser Snapshot ist ein Einstieg, keine zweite Chronik oder Freigabe. HEADs und neue relevante Commits live prüfen.

## Verifizierte Referenzen

| Zweck | Stand |
|---|---|
| Dokumentation und Originale | `main`, zuletzt abgeglichen bis `f3719fc5`; spätere Commits berücksichtigen |
| Reguläre Entwicklungslinie A0 | `experiment/211-openrouter-helper-single-runner` · `c1ab5d84` · [Übernahme Handel .291 mit IV Plus](recherche/AVERETH_HANDEL_291/UEBERNAHME.md) · [ST-Paket](recherche/AVERETH_HANDEL_291/Avereth-291-ST.zip) |
| Handelsreferenz | `experiment/291-trade-stage` · `0c17b4f7` · [freigegebener Stand](recherche/AVERETH_HANDEL_291/PRUEFBERICHT.md). |
| UI-Referenz | `experiment/290-ui-stage` · HEAD `52a197ec` · [Abschlusspaket IV Plus `9e570721`](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md). Drei spätere Commits ausschließlich Prüfwerkzeuge; Produktdateien unverändert. |
| Architekturreferenz (inaktiv) | `experiment/287-architecture-simplification` · `d53ae656`, am 14.12. als neuer Standard auf A0 übernommen; AP0 technisch konsolidiert. |
| Aktive Verträge | Engine `4.3.0-c.6.6.291`, Planner `plan-c0.9-p03`, Narrator `4.3.0-c.6.6.288`, Extractor `extract-6.2-exp-u30`, Deltas `delta-2.2-exp-u30`, Brett `board-5.9`. Auf A0 geprüft. |
| Replay | Goldreferenz `70ccd880` (2.235 Batch/298 Modern); gezielte REST-Abnahme auf `bc4de733`, ein akzeptierter Protokollfingerabdruck, kein Rebase. [Belege](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md). |

Gleiche Versionsnummer bedeutet nicht gleicher Commit. Lokaler Installations-SHA, ungepushte Arbeit und laufende lokale Prozesse unbekannt.

## Beschlossene Entwicklungsrichtung

[ENT-409–417 / Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis): Engine für Mechanik, Schutzfolgen, Event-/Fold-Zustand und Weltgedächtnis; Narrator für gewöhnliche Szenen und Details; keine mechanische Micro-Geografie. UI ergänzt Freitext. Keine Save-Migration vor Beta. [Architektur-Spielabnahme User31](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md).

## Aktive Arbeiten und Freigaben

| Thema | Stand / nächster Schritt |
|---|---|
| **Spielbühne IV Plus** | Technische Prüfungen berichtet (456/456 UI, 47/47 isolierte ST-Bühne, 94/94 Browserproben, 10/10 Paket). GPT-Abschlussreview im Gespräch vom 15.12.: GO zur persönlichen Spielprobe, keine zwingende Restkorrektur. [Abschlussbericht](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md) enthält die technischen Belege; vollständiger früherer GPT-Review noch nicht auf main belegt. Als Grundlage von Handel .291 auf A0 übernommen. Lokale Installation unbekannt. |
| **Weltkarte Ebene 1** | [Phase 1](recherche/AVERETH_WELTERWEITERUNG_PHASE_1/README.md) abgeschlossen, ENT-478/479. Fünf Reiche und zwei unabhängige Randgebiete; Crownheart am Zusammenfluss, Valedorn Binnenland, keine sechste Großmacht, ca. 1.940 × 1.340 km nur gestalterisch. [ENT-480](ideenregister/REGISTER.md#ent-480) · Beide Kontinentansichten angenommen, dauerhaft erhalten und später umschaltbar. |
| **Weltkarte Ebene 2** | [Phase 2 angenommen · ENT-482/483](recherche/AVERETH_WELTERWEITERUNG_PHASE_2/README.md) · [Sieben Kartenpaare](recherche/AVERETH_WELTERWEITERUNG_PHASE_2/GALERIE.md) mit 98 benannten Landschaften, Orts- und Wegverzeichnissen. Beide Ansichten bleiben erhalten. Keine Produktintegration. |
| **Atlas · alle vier Ebenen** | [Desktop-Kartentisch](recherche/AVERETH_ATLAS/Kartentisch.html) zur [persönlichen Sichtung](recherche/AVERETH_ATLAS/README.md). Sieben Landesblätter, 98 Landschaften, 392 Teilgebiete, 107 Siedlungen, 132 Viertel und 578 vorbereitete Anlaufstellen. [ENT-485](ideenregister/REGISTER.md#ent-485) · Standort und Aufträge mit Beispielständen geprüft. [Werkstatt](recherche/AVERETH_ATLAS/WERKSTATT.md). Keine Produktintegration. |
| **Frühere Ortsstudien** | [Ashbridge und Umland](recherche/AVERETH_WELTERWEITERUNG_PHASE_3/README.md) · [Phase 3B](recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/README.md) mit Heimkehr und Erinnerungen · [Phase 3C](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/README.md) mit Ortsbüchern, [Galerie](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/GALERIE.md) und [Autorenarchiv](recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/Kartentisch.html). [ENT-484](ideenregister/REGISTER.md#ent-484) bleibt gültig. |
| **Quests** | [Nutzer-GPT-Diskussion](recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md): freieres Brett, räumbarer Dungeon, weiterer Kampfauftrag, Einstieg unter L5, größere Levelvarianz, echte Abenteuer. Forschung mit Claude vorgesehen, kein fertiger Fachplan oder Produktauftrag. |
| **Charakterwerkstatt** | [Heldenatelier](recherche/AVERETH_WERKSTATT_CHARAKTER/Heldenatelier.html) persönlich gesichtet. Gestaltung beibehalten, [gemeinsame Anprobe](recherche/AVERETH_WERKSTATT_CHARAKTER/SAGA.md#anprobe) zur kurzen Abschlusssichtung. [ENT-487](ideenregister/REGISTER.md#ent-487). [Drei frühe Entwürfe](recherche/AVERETH_WERKSTATT_CHARAKTER/README.md) erhalten. Keine Produktübernahme. |
| **Handelsvereinfachung** | [Nutzer-GPT-Feedback](recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md) · HANDEL-19 / ENT-481. [Handelsprobe 291 · 0c17b4f7](recherche/AVERETH_HANDEL_291/README.md) mit Handel F–S, Anprobe, gemeinsamen Warenkörben, Fundstücken, nachlieferbaren Standardlosen und bezahlten Diensten. [Preisvergleich und Prüfungen](recherche/AVERETH_HANDEL_291/PRUEFBERICHT.md). Nach positivem GPT-Review vom Nutzer freigegeben und auf A0 übernommen. [ENT-486 und fünf Beobachtungspunkte](recherche/AVERETH_HANDEL_291/UEBERNAHME.md). |
| **Laufende Pflege** | Kleine UI-/Mechanikverbesserungen nach Bedarf; keine weitere allgemeine UI-Großrunde. Cleave/Frisuren später, Arcane-Wave-Name offen, IMM-Medienprüfung offen. |

**Atlas · [ENT-478](ideenregister/REGISTER.md#ent-478) und [ENT-485](ideenregister/REGISTER.md#ent-485).** Die Ebenen 1 und 2 sind vollständig vorgegeben. Die Ebenen 3 und 4 verbinden feste Orte mit dauerhaft gemerkten Ergänzungen. Eine Karte gleichzeitig, Ansichtswechsel ohne Reise. Spielerwissen, Weltbestand, Weltgedächtnis und Erreichbarkeit getrennt. [Fachquelle](recherche/AVERETH_WELTERWEITERUNG_PHASE_1/03_ATLAS.md).

<a id="stand"></a>

## Letzter belegter persönlicher Usertest

[User33](testrun_10b/user-20261215-024428-290/REVIEW.md) · Bühne II .290, Paketreferenz `4b246b8f`, M0–82, Ashbridge/Mage, L10/F, 212 Gold, 41 Eingaben, 654 übereinstimmende Events. Gilde, Jagd, Gruppen, Dungeonboss, Handel. [Originalmanifest](testrun_10b/user-20261215-024428-290/MANIFEST.md) · [Codex-Gegenreview](testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md). Feedback größtenteils in III/IV bearbeitet. Kein Installations-SHA. User32/31 und frühere Runs nur bei Bedarf nachlesen.

## Nächste Schritte

Bei der nächsten persönlichen Spielprobe den [Stand .291](recherche/AVERETH_HANDEL_291/UEBERNAHME.md) verwenden und die fünf Handelsfragen beobachten. Parallel die Weltforschung fortführen, die gemeinsame Anprobe im Heldenatelier kurz sichten und die Questforschung gesondert starten. Keine automatische Produktänderung.

<a id="maßgebliche-quellen"></a>

## Quellen bei Bedarf

[01 Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [02 Kanon](02_DESIGN_KANON.md) · [Register](ideenregister/register.json) · [06 Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) · [Forschungsindex](recherche/README.md) · [Runindex](testrun_10b/README.md) · [07 Roadmap / Optionen](07_ROADMAP_NACH_10B_ENTWURF.md).

[Voriger ausführlicher Snapshot mit Entscheidungskennungen, historischen Verträgen, Usertests und Abnahmechronik](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/570506dd1cdcf2be96afcfc57931be40b5892792/03_AKTUELLER_PROJEKTSTAND.md). Keine dieser historischen Etappen ist durch den Chatwechsel wieder beauftragt.
