# Avereth Engine – aktueller Projektstand

**13.12.2026 · User29-Verbesserungspatch im Experiment umgesetzt (.288).** Alle 34 Punkte des [Fachplans](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md) (P01–P35 ohne P03) auf `experiment/287-architecture-simplification` bis [`a4274641`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a4274641cf237beeb6bddd2138c766fb69489767), Engine `4.3.0-c.6.6.288`. Implementiert und intern technisch geprüft ([Umsetzungs- und Abnahmebericht](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md)); unabhängig statisch gegengeprüft (alle drei Restkorrekturen angenommen, Bericht §14.7), **GO-Empfehlung** für persönlichen Usertest; Nutzerfreigabe und reguläre Gesamtabnahme ausstehend. P03 bleibt zurückgestellt.

## Verifizierte Referenzen

| Zweck | Stand bei dieser Dokumentationspflege |
|---|---|
| Dokumentation und Originale | `main`, vor diesem Pflegecommit `0cb6c15a` |
| Aktiver experimenteller Arbeitsbranch | `experiment/287-architecture-simplification`, HEAD [`a4274641`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a4274641cf237beeb6bddd2138c766fb69489767) (User29-Verbesserungspatch .288 auf User28-Korrekturen `e8f4cf8c`, Abschluss `a95b8ca0` plus Restkorrekturen GPT-U29-01–03; intern technisch geprüft, [Bericht](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md)); unabhängig statisch gegengeprüft (§14.7), keine reguläre Gesamtabnahme |
| Laufender persönlicher Run | [User29](testrun_10b/user-20261212-092111-287/README.md) auf Referenz `e8f4cf8c`, tatsächlicher Installations-SHA nicht belegt |
| Persönliche Spielreferenz User28 | N10.1 [`d257bf64`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d257bf642af6812064497b2cbf1585dc66d96ca5); tatsächlicher lokaler Installations-SHA nicht belegt |
| Reguläre Entwicklungslinie (A0) | `experiment/211-openrouter-helper-single-runner` auf [`851f6278`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851f6278268222d7be73aa454c069f900884486c), Produkt `b4abc8ab`, technisch abgenommen; keine allgemeine oder Beta-Freigabe |
| Experimentversion | Engine `4.3.0-c.6.6.288`, Erzählervertrag `Contract revision: 4.3.0-c.6.6.288`, Planner `plan-c0.8-exp-arch4`, Extractor `extract-6.1-exp-u29`, Deltas `delta-2.1-exp-u29`, Brett `board-5.9` (Code bestätigt). Vorher (`e8f4cf8c`): Engine `.287`, Vertrag `.282`, Extractor `extract-6.0-exp-arch4` |
| Reguläre Verträge | Planner `plan-c0.6`, Extractor `extract-5.33`, Brettgenerator `board-5.8`, Erzählerkarte `4.3.0-c.6.6.282` (historischer Abnahmestand, [Bericht](recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md)) |
| Replay | regulär Referenz `b4abc8ab` (2235 Batch-/298 Modern-Fälle); experimentelle Abnahmen und Abweichungen siehe N8/N9/N10-Berichte, keine Vollabnahme von N10.1 oder User28-Korrekturen behauptet |

HEADs und Vertragsrevisionen vor neuer Arbeit live prüfen. Gleiche Engineversionsnummer bedeutet nicht gleicher Produktstand. Installations-SHA, lokale Änderungen und laufende Prozesse sind aus Git nicht ableitbar.

## Beschlossene Entwicklungsrichtung

[ENT-409–417 und Kanon](02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) bestimmen die Richtung: Engine = Mechanik, Schutzfolgen, dauerhafter Event-/Fold-Zustand und Weltgedächtnis; Narrator = freie gewöhnliche Szenen und Details. Keine mechanische Micro-Geografie; wiederbesuchbare Orte, NPC-Identitäten und relevante Weltfolgen bleiben. UI ergänzt Freitext. Die Zielarchitektur ist im Experiment implementiert und mehrfach überarbeitet; sie ist noch **nicht** als regulärer Produktstand übernommen. [Fachplan §13/14](recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#13--abschlussfassung-des-architekturfachplans) · [Kanonentwurf](recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md) (kein Ersatz des verbindlichen Kanons).

Die späteren Entscheidungen sind im [Register](ideenregister/REGISTER.md) maßgeblich: N1–N10/T1–T9 (ENT-418–427; N7 ursprüngliche Claude-Variante, T10 entfällt), D1–D7 (ENT-428–434; D7 Bewertungsmaßstab), E1–E6 und Priorisierung (ENT-435–441), Bergungspause (ENT-442), Jagd/PER (ENT-443–446), User28-Korrekturen (ENT-447), User29-Patchrichtung E1–E7 und Umfang (ENT-448–455, im Experiment .288 umgesetzt, nicht übernommen). E3 (ENT-437): keine Balanceänderung außer den in ENT-450/451 beschlossenen Werten nach Umsetzung. Gewöhnliche Suche und Spurverfolgung ohne Würfel, PER nur für wirklich Verborgenes; Initiative floor(AGI + PER × 0,5), gezielte physische Fertigkeiten im bisherigen Budget mit PER. Keine Save-Migration vor Beta.

<a id="stand"></a>

## Letzter belegter persönlicher Usertest

[User29, Zwischenstand 02](testrun_10b/user-20261212-092111-287/REVIEW_02.md), Ashbridge/Warrior, 76 Eingaben, 65 turn.begun, 1028 Events, Level 8, 242 Gold, drei Questabschlüsse. Inn-Blockade durch anderes Inn umgangen; neuer Kauf korrekt 10 Gold. Relative Kampfdistanzen erneut auffällig, schnellere STA-Regeneration, Sprint vor Kampf, HUD-Konzept gewünscht. Passive rettet PC beim Chief (2 HP); bezahlte Physicker-Behandlung ohne HP-Zuwachs. U29-05/13 gezielte Patchkandidaten, U29-02/12 taktisches Konzept; keine neue Patchfreigabe.

**Voriger Run:**

[User28, Glassmere/Mage](testrun_10b/user-20261212-025145-287/README.md), Seed 60954234, GLM-5.3-Flash low, ST 1.19.1, Lorebook-v0.15-Inhalte im Log belegt. M0–M156, 78 Eingaben, 69 turn.begun, 1144 Events, Level 10, sieben Kämpfe, drei Questabschlüsse, 178 Gold. Suche ohne Würfel und korrekte Questzählung natürlich beobachtet. Beide Handelsversuche mit alten Wolfsbeute-IDs abgelehnt, keine Geld-/Besitzfehlbuchung. Originale, Feedback und Reviews vollständig archiviert; GPT-Gegenprüfung der Claude-Reviews in der Zusammenarbeit angenommen mit Präzisierungen. Keine Browser-/Reload-Reproduktion in diesem Review.

[Review 01](testrun_10b/user-20261212-025145-287/REVIEW.md) · [Review 02](testrun_10b/user-20261212-025145-287/REVIEW_02.md) · [Manifest](testrun_10b/user-20261212-025145-287/manifest.json).

## Nächste Schritte

**Gezielte User28-Korrekturen auf dem Experimentbranch – umgesetzt und statisch gegengeprüft.** 
- U28-15: exakte Verkaufsentscheidungen und eindeutige ID-Zuordnung (Käufer, Identität, Menge); Eigentum, Preis und Zustimmung schützen; verständliche Ablehnung; keine zusätzlichen Modell-Reparaturaufrufe.
- U28-03: Standard MEDIUM für tatsächlich anwesende neue Kreaturen ohne Band, explizite Distanz bleibt vorrangig; keine Phantom-Kampfziele.
- U28-17: Active-Scene-Anzeige auch für vor der Narration eingesetzte Kreaturen, keine redundante Wiederankündigung.
- U28-02: bestehende Band-/Gegner-Anker-Auswahl verständlicher machen, keine neue Kampfmechanik.
- U28-08/24: Einzelstücke direkt, verständliche Mengenwahl, Alles-Button bei Stapeln, Bestandsgrenze erhalten.

**Umsetzungsstand:** Die fünf Korrekturen sind in `61bd3dc0`, `052de44b`, `26b01f10`, `1537d5ca` und `b9cde171` gepusht, die Replay-Annahme der Schnellläufe in `e8f4cf8c`. Laut [Implementiererbericht](testrun_10b/user-20261212-025145-287/UMSETZUNG_KORREKTUREN.md) sind die Zieltests rot auf N10.1 und grün nach der Änderung. Betroffene Profile sind grün, darunter `test:core` 3975/3975 und `test:ui` 293/293. Die isolierte ST-Prüfung ergab `trade_hud` 46/46, `hud_matrix` 98/98 und `campaign_current` 72/72. Die vollständigen Batch- und Modern-Korpora bleiben offen; die 117 im Batch geänderten Datensätze stammen nur aus U28-03 und U28-15. Der unabhängige GPT-Diffreview ist abgeschlossen: alle fünf Korrekturen angenommen, U28-02 mit kleiner HUD-Textanmerkung. Keine selbst ausgeführten Node-/Browser- oder Modelltests im GPT-Review.

**Jetzt:** Der [User29-Verbesserungspatch](recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md) ist im Experiment umgesetzt: acht Paket-Commits AP3 → AP2 → AP7 → AP4 → AP1a/b → AP5 → AP6 und der Abschluss `a95b8ca0`. Er ist intern technisch geprüft: Zieltests rot/grün, `test:release` (4834/4834), volle Batch- und Modern-Auswertung gegen die AP0-Ausgangsmenge und isolierte ST-Modi `campaign_current`, `trade_hud`, `hud_matrix`, `narrator_streaming` mit neuen Haken für P01, P08, P16 und P30. Die 257 bestehenden Batch- und 19 Modern-Abweichungen von `e8f4cf8c` bleiben offen und ungeklärt, als dieselbe ID-Menge (nicht Teil dieses Patches; Korpusurteil daher weiter FEHLER). Neue Abweichungen sind einzeln mit `U29-…` angenommen. Natürliche Modellwirkungen (u. a. P06-Bitte, P11, P17–P19, P21, P27, P31, P33) sind offline nur am Vertrag geprüft. GPT hat die Umsetzung grundsätzlich angenommen (Bericht §13); die drei Restkorrekturen GPT-U29-01–03 (P17 Neuanlage des Physicker-Gehilfen und strengere Rückkehrbelege, P27 Bewegungsziel im HUD-Satz, P04 Sprint nur über sichtbare Gegner) sind mit `a4274641` umgesetzt und gezielt geprüft (§14: Zieltests rot/grün, Core 4100/4100, UI 299/299, Batch und Modern unverändert, ST `hud_matrix` 98/98). **Abgeschlossen:** kurze unabhängige GPT-Diffprüfung der drei Restkorrekturen (§14.7), alle angenommen; GO-Empfehlung für persönlichen Architektur-Usertest (Vorbereitung §14.6; vollständige Engine und Narratorkarte `.288`, Lorebook v0.15, neue Kampagne). Nutzerfreigabe ausstehend. Parallel sind gemäß [beschlossener Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) UI-Design und separater Kampfdistanz-Fachplan vorgesehen, noch keine Produktimplementierung. Keine Produktübernahme.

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

<a id="maßgebliche-quellen"></a>

## Späterer Vorrat

[Roadmap](07_ROADMAP_NACH_10B_ENTWURF.md) und [Register](ideenregister/REGISTER.md) sind die Quellen für spätere Optionen. Keine Wiederaufnahme historischer E4b-/B–J-Pakete ohne ausdrücklichen Auftrag; Atlas und größere Welterweiterung nach Architekturabnahme. IMM-Medienprüfung weiter offen.

[Voriger ausführlicher Snapshot (N10.1 vor User28)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/430ea2675131a1f3701dfa5ee8a94c8bab02fd2a/03_AKTUELLER_PROJEKTSTAND.md) · [Arbeitsweise](01_ARBEITSWEISE_GPT_CODEX.md) · [Runindex](testrun_10b/README.md).
