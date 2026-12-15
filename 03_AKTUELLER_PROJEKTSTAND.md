# Avereth Engine – aktueller Projektstand

**15.12.2026 · IV Plus zur technischen Gegenprüfung.** Das [Abschlusspaket](recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus-Abschluss.zip) auf `9e570721` übernimmt die [persönliche Auswahl](recherche/AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md). Ausrüstung, Klassenentwicklung und die Wahrnehmung sichtbarer Gegner sind im [Abschlussbericht](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md) belegt. Der [Prüfstand](recherche/AVERETH_UI_EXPERIMENT_IV/GALERIE.md) umfasst 94 Proben. GPT-Gegenprüfung und persönliche Freigabe bleiben offen. Die reguläre .290 behält das [P03-GO](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md) für `bc4de733`. Keine Übernahme oder Beta-Freigabe.

Die Spielbühne ist das Grundgerüst für die weitere Pflege. Der nächste größere Schwerpunkt liegt auf [Quests, Weltkarte und Spielinhalten](recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md).

## Verifizierte Referenzen

| Zweck | Stand bei dieser Dokumentationspflege |
|---|---|
| Dokumentation und Originale | `main`, [User33](testrun_10b/user-20261215-024428-290/MANIFEST.md) bis `79804965`, danach [Gegenprüfung](testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md) und [Sichtprobe IV Plus](recherche/AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md) auf `5bfc8312` |
| Abgeschlossener Architekturbranch | `experiment/287-architecture-simplification`, HEAD [`d53ae656`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d53ae6560809d10810da9ed609369e98f4ad0b34); unveränderte Referenz, keine parallele Weiterentwicklung |
| Letzter persönlicher Run | [User33](testrun_10b/user-20261215-024428-290/REVIEW.md), Bühne II .290, Paket `4b246b8f`. Der lokale Installations-SHA ist im Export nicht belegt. |
| Persönliche Spielreferenz User28 | N10.1 [`d257bf64`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d257bf642af6812064497b2cbf1585dc66d96ca5); tatsächlicher lokaler Installations-SHA nicht belegt |
| Reguläre Entwicklungslinie (A0), feste Produktbasis | `experiment/211-openrouter-helper-single-runner`, HEAD [`bc4de733`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bc4de7331ba1bf06d8bac366860411d689489c7f), P03-Restfixe und GPT-GO. Während des UI-Experiments unverändert lassen. |
| UI-Experiment | `experiment/290-ui-stage` ab `bc4de733`. [Runde I](recherche/AVERETH_UI_EXPERIMENT_ABSCHLUSS.md), [Runde II](recherche/AVERETH_UI_EXPERIMENT_II/README.md), [Paket III `b27ca6c6`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine). [Paket IV `b5a52d87`](recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV.zip), [IV Plus `217958ba`](recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus.zip), [Abschluss `9e570721`](recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md). Keine reguläre Übernahme. |
| Aktive Produktversion | Engine `4.3.0-c.6.6.290`, Planner `plan-c0.9-p03`. Unverändert sind Erzählerkarte `4.3.0-c.6.6.288`, Extractor `extract-6.2-exp-u30`, Deltas `delta-2.2-exp-u30` und Brett `board-5.9` |
| Historische .287-Verträge | Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8`, Erzählerkarte `4.3.0-c.6.6.282` (historischer Abnahmestand, [Bericht](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md)) |
| Replay | 2.235 Batch- und 298 Modern-Fälle. Goldreferenzen von `b7e4dc9a` über `d53ae656` (AP0) auf `70ccd880` (P03) fortgeschrieben. Auf 70ccd880 keine offenen oder veralteten Abweichungen laut Abschlussbericht. REST-Stand bc4de733: neun gezielte Replays, acht identisch, b18-warrior#293 als einzelner Protokollfingerabdruck akzeptiert, kein Rebase. Bekannte Altfehler und unvollständige Aufzeichnungen bleiben ausgewiesen. [Belege](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md) |

HEADs und Vertragsrevisionen vor neuer Arbeit live prüfen. Gleiche Engineversionsnummer bedeutet nicht gleicher Produktstand. Installations-SHA, lokale Änderungen und laufende Prozesse sind aus Git nicht ableitbar.

## Beschlossene Entwicklungsrichtung

[ENT-409–417 und Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) bestimmen die Richtung: Engine = Mechanik, Schutzfolgen, dauerhafter Event-/Fold-Zustand und Weltgedächtnis; Narrator = freie gewöhnliche Szenen und Details. Keine mechanische Micro-Geografie; wiederbesuchbare Orte, NPC-Identitäten und relevante Weltfolgen bleiben. UI ergänzt Freitext. Die Zielarchitektur ist am 14.12.2026 vom Nutzer als neuer Standard angenommen; der reguläre Branch wurde auf ausdrückliche Nutzerfreigabe auf `d53ae656` vorgezogen. Technische Konsolidierung in AP0 (`fdfc745a`) abgeschlossen. [Fachplan §13/14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) · [Kanonentwurf](recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md) (kein Ersatz des verbindlichen Kanons).

Die späteren Entscheidungen sind im [Register](ideenregister/REGISTER.md) maßgeblich: N1–N10/T1–T9 (ENT-418–427; N7 ursprüngliche Claude-Variante, T10 entfällt), D1–D7 (ENT-428–434; D7 Bewertungsmaßstab), E1–E6 und Priorisierung (ENT-435–441), Bergungspause (ENT-442), Jagd/PER (ENT-443–446), User28-Korrekturen (ENT-447), User29-Patchrichtung E1–E7 und Umfang (ENT-448–455, in .288 umgesetzt, Bestandteil der übernommenen .289), User30-Korrekturpatch: Handel A3, menschliche Gruppen, Einzel-/Gruppenjagd, Umfang, keine XP-Senkung, neue Kampagne, Test-XP-Faktor (ENT-456–462, in .289 umgesetzt und übernommen). [UI-31 und ENT-465 bis ENT-475](ideenregister/REGISTER.md#ui-31) halten die Vorgaben für die Bühne einschließlich Gilde, HUD, Ton, Quittungen und laufender Darstellung fest. P03 E1/E2 (ENT-463/464) legen die gemeinsame Positionslinie und die relative Rückzugsgrenze fest. E3 (ENT-437): keine Balanceänderung außer den in ENT-450/451 beschlossenen Werten nach Umsetzung. Gewöhnliche Suche und Spurverfolgung ohne Würfel, PER nur für wirklich Verborgenes; Initiative floor(AGI + PER × 0,5), gezielte physische Fertigkeiten im bisherigen Budget mit PER. Keine Save-Migration vor Beta.

<a id="stand"></a>

## Letzter belegter persönlicher Usertest

[User33 · Spielprobe der zweiten Bühne](testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md) bis M82. Ashbridge, Mage, Stufe 10/F, Novice, 212 Gold. 41 Eingaben und 654 übereinstimmende Ereignisse. Gildenroutine, Hinterhalt, zwei Gruppenkämpfe, Palisade Chief, Rückkehr und Verkäufe. [User32](testrun_10b/user-20261214-180151-290/CODEX_GEGENREVIEW.md) bleibt die Vergleichsprobe von Runde I.

[User31, abgeschlossen](testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md): Alderwatch/Mage, Seed 2558708647, .289 / `9bef629d`, M0–246, 123 Eingaben, Level 16/E, Leybound Savant Rare, sieben Questabschlüsse, 16 Siege/21 Gegner, 867 Gold; Tod am E-Boss. Klassenentwicklung und E-Dungeon erprobt, Proven/E-Brett nicht erprobt. Nutzerfreigabe der Architektur am 14.12.2026. Originalexporte auf Nutzerwunsch nicht auf main. [User30-Abschluss](testrun_10b/user-20261213-083903-288/ABSCHLUSSREVIEW.md) bleibt historischer Beleg.

## Abgeschlossene Mechanik- und UI-Vorbereitung

- **User31-Mini-Patch abgeschlossen:** Arcane Wave gegen friedliches Populationswild, unmittelbare Verfolgung ohne künstlichen Ort und Wiederkehr derselben Kreatur auch unter Familiennamen derselben Population. Nutzer belässt Stealth/Ambush (.155) und Klassenentwicklung unverändert. [Claude-Bericht](testrun_10b/user-20261214-061727-289/MINIPATCH_UMSETZUNG_UND_ABNAHME.md) · [GPT-Abschlussreview](testrun_10b/user-20261214-061727-289/GPT_MINIPATCH_REVIEW.md). Release-Einzeltests 4898/4898, isoliert ST 77/77 und HUD 98/98 beziehen sich auf `fbe79bee`; Restfix `d53ae656` nur zielgerichtet 7/7 laut Claude, GPT statisch geprüft.
- **UI-Forschung abgeschlossen:** [Codex-Labor](recherche/AVERETH_UI_UX_LABOR_CODEX/README.md), gepinnte .289 `9bef629d`, 20 Spielzustände, zwei Hauptvarianten, 42/42 Klickproben und echte isolierte ST-Rahmenprobe laut Bericht. [GPT-Gegenreview](recherche/AVERETH_UI_UX_LABOR_CODEX/GPT_REVIEW.md). Bühne als Hauptoberfläche gewählt, keine weitere allgemeine Designforschung. Kein vollständiger Produktclient. Das Labor erprobte keine persönlichen Medien oder laufenden Party-/Helferkämpfe im neuen UI. Die spätere Gruppenprobe ist im [Experiment](recherche/AVERETH_UI_EXPERIMENT/AGENTEN.md) dokumentiert.
- **Maßgebliche UI-Planungsvorgaben:** [Nutzerfeedback und sechs angenommene Entscheidungen](recherche/AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md): direkte Kampfsteuerung, gemeinsame alternative Liste, flexible feste Lesespalte, grafische Attributverteilung zusätzlich zu `#assign`, kompakter Grundstatus, sofortige Animation gebuchter Ergebnisse, vorhandene ST-Revision. Questkarten zentral, Musik und Umgebung mit eigenen Reglern, ab Runde III zusätzlich Effektton, hierarchischer Atlas mit stabilen Namen/Funktion, Plus/Minus und bestehender Handelskomfort, lesbare Party-HP/MP/STA. Die [feste Kontinentkarte mit Stadtangeboten](ideenregister/REGISTER.md#welt-33) bleibt ein späterer Wunsch.

## Nächste Schritte

1. **Bewegungsvarianten beurteilen.** [Szenen](recherche/AVERETH_UI_EXPERIMENT_IV/GALERIE.md), [Gesten](recherche/AVERETH_UI_EXPERIMENT_IV/GESTEN.md) und [Komponenten](recherche/AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md) mit III vergleichen.
2. **Persönliche Spielprobe.** Beim [vierten Paket](recherche/AVERETH_UI_EXPERIMENT_IV/README.md#installation) insbesondere Greifen und Laufen, die Nahkontakte, den Wellenverlauf, Gruppen und die Rückkehr zur Folgewahl mit den eigenen Medien beurteilen.
3. **Nutzerentscheidung.** Erst nach ausdrücklicher Freigabe über reguläre Übernahme und Ablösung alter Nachrichten-HUDs verfügen. Keine automatische Übernahme, keine Beta-Freigabe.

## Abgeschlossene Etappen seit .283

Historische Abnahmen und Zwischenkandidaten sind keine neuen Aufträge. Die ausführliche Chronik liegt im [Etappenindex](06_PATCH10B_MASTERPLAN_UND_REVIEWS.md) und im [Forschungsindex](recherche/README.md).

| Etappe | Ergebnis / Quelle |
|---|---|
| .290 · P03, AP0 bis AP5 und REST-01–03 (GPT-GO) | [Umsetzung, Replay-Fortschreibung und Schnittstelle](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md) |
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
