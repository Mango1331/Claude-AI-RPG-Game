# Forschung H – Beleg 03: Gegenproben

**Stand 30.11.2026 · main `f8a2047` (Linkcheck, Auffindbarkeit) · Produkt .276 `d2a4ba58` (Legacy-Messung).** Reproduzierbar mit den Skripten in [`werkzeuge/`](werkzeuge/); vollständiger (unshallow) Klon nötig, keine Netzwerkzugriffe außer der einmaligen Commitprüfung über die GitHub-REST-API.

## 1. Offline-Linkcheck

Aufruf: `python3 werkzeuge/linkcheck.py . 01_ARBEITSWEISE_GPT_CODEX.md 02_DESIGN_KANON.md 03_AKTUELLER_PROJEKTSTAND.md 04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md 05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md 07_ROADMAP_NACH_10B_ENTWURF.md 08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md README.md patch_plans_10b/README.md recherche/README.md recherche/archiv/README.md`

| Ergebnis | Anzahl |
|---|---:|
| Geprüfte Links (relativ und GitHub-Blob/Tree/Commit dieses Repos, ohne Code-Spans) | 400 |
| Datei oder Anker fehlt | 0 |
| Links auf Commits außerhalb der lokalen main-Historie | 20 (15 verschiedene Commits) |

Stand: main `a163436` plus dieser Bericht (die H-Zeilen im Forschungsindex sind mitgezählt). Ein erster Lauf auf `f8a2047`, damals noch einschließlich zitierter Links in Code-Spans, ergab 393 Links mit demselben Ergebnis.

Die 15 Commits (Kanon-Patchnotes .162–.197, Branch-HEADs in 03/05) wurden einzeln über `gh api repos/…/commits/<sha>` gefunden. Über `compare/<sha>...<branch>` ist jeder davon Vorfahre von `experiment/211-openrouter-helper-single-runner` (Status `ahead` bzw. `identical`); `0cd14806` ist zugleich der .200-Kopf. Eine Ablösung des .200-Branches durch einen Tag gefährdet diese Kanonbelege also nicht.

Plausibilitätsprobe des Prüfers: ein absichtlich falscher relativer Anker und ein falscher historischer Anker wurden als `REL_ANKER_FEHLT` bzw. `ANKER_FEHLT` erkannt, die richtigen akzeptiert. Codeblöcke und Inline-Code werden übersprungen, damit wörtlich zitierte Markdown-Links nicht als Fehler zählen (ebenfalls per Probe geprüft).

**Nicht maschinell erkennbar:** semantisch verwaiste Verweise. Gefunden durch Lesen: Kanon §8 `[Roadmap W5/W6/W7](07_ROADMAP_NACH_10B_ENTWURF.md)` – die Datei existiert, enthält W5–W7 aber nicht mehr; 04 bezeichnet `0ebf449` als „ursprüngliche 141-Punkte-Sammlung“, dort steht nur der verdichtete Index.

## 2. Auffindbarkeit offener historischer Ideen

Aufruf: `python3 werkzeuge/findability.py .` – Stichwortsuche (case-insensitive) in 02, 03, 04, 07. Ein Treffer belegt nur, dass das Stichwort vorkommt. Deshalb wurde jeder Treffer manuell bewertet.

| Thema (Suchmuster im Skript) | Treffer | Manuelle Bewertung |
|---|---|---|
| W3 Tagesroutinen | 04 | auffindbar (04, Historische Ideen) |
| W4/E5 NPC-Eigeninitiative | 07 | auffindbar (Forschung C) |
| W8 Uhren | 04 | auffindbar |
| W9 Gerüchte | 04, 07 | auffindbar |
| W10 Story Sifting | 04 | auffindbar |
| **Bogen-Gedächtnis (Ebene 4)** | – | **still verloren** |
| E4 Salienz/Pins | 04 | auffindbar („NPC-Favoriten“) |
| PULSE Paket D | 02 | auffindbar (Kanon §8 GEPLANT) |
| Q1 Engine-Shops | 02, 04 | auffindbar |
| Q2 Board/Offerten | 04 | auffindbar |
| Q3 Warten/Schnellreise | 02 | weitgehend umgesetzt; Treffer betrifft Rast |
| **Q4 Chase natürliche Abnahme** | – | **still verloren** |
| Q6 Questmeilensteine | 03, 07 | auffindbar („mehrstufige Aufträge“, Forschung D) |
| Q7 Delivery/Escort | 02, 04, 07 | auffindbar |
| Q8 Überlappende Jagden | 04 | auffindbar |
| Q9 Dungeonvielfalt | 07 | auffindbar (G „Dungeonvarianten“) |
| K3 Sapienz/Kulturen | 04 | auffindbar |
| K4 Bossphasen/Resistenzen | 02, 04 | auffindbar (04) |
| K5 World-Skills | 04 | auffindbar |
| K6 Summons | 04 | auffindbar |
| K7 AoE-Geometrie | 02, 04 | auffindbar (04) |
| T2 Lebenszyklus | 04 | auffindbar |
| **T3 Legacy-Bereinigung** | 02 | **Scheintreffer** (Kanon §0 warnt nur vor dem Entfernen geteilter Funktionen) → still verloren |
| **T5 Gen4/Resolver** | – | still verloren, aber sachlich abgeschlossen (archivierte Prototypen) |
| **K18 Combat-Extractor-lite** | – | **still verloren** |
| **Kampf-Annäherung/Teilbewegung/Konter (.192)** | 02 | **Scheintreffer** („Gewöhnliche Teilbewegungen einer gewählten Handlung“) → still verloren |
| Stealth S2 | 04 | auffindbar |
| **Monster A2-4 / Loadouts** | – | **still verloren** |
| **Ausrüstungs-Rang-/Qualitätskalibrierung (.195)** | – | nicht auffindbar, sachlich aber erledigt (.198 Schild, .263 E-Waffen; Beleg 02 §2) |
| Campfunde L2 / Explorationsbeute | 04 | auffindbar |
| Zusatzwurf Kapitulation | 04 | auffindbar |
| **Preis-/Planner-Belege P1a–P1e** | – | **still verloren** |
| **Batch28 Objektidentität (Hessa)** | – | **still verloren** |
| **NPC-Wachstum Rare+/NPC-Angleichung** | – | **still verloren** |
| Spielgefühl messen | 07 | auffindbar (nur als Ziel in A/F, Kennzahlen nicht) |
| Kontextverdichtung/T7 | 04, 07 | auffindbar |
| Sichere Fastpaths | 04 | auffindbar |
| Spielerentscheidung statt Repair | 02 | ersetzt durch Kanon §1 (Swipe statt Repairrunden) |
| **Tolerantere Reise/Weltfolgen** | – | Stichwort fehlt, Inhalt aber als Kanon §1 ab .265 umgesetzt – kein Verlust |
| E11 | 02, 03, 04, 07 | auffindbar |
| G1 | 03 | auffindbar |
| R3a | 03 | auffindbar |
| UI-I1–I8 | 04, 07 | auffindbar |
| **Kausale Folgeaufträge** | – | **still verloren** |
| Wiederkehrende Abenteurer | 02 | nur für Dungeons umgesetzt; außerhalb nicht vermerkt (Grenzfall) |
| Persönliche Langzeitziele (G) | 07 | auffindbar |
| Besondere Händler/Lehrer (G) | 07 | auffindbar |
| Startklassen-Umbau #71 | – | Stichwort fehlt; sachlich erledigt: am 22.10. durch Patch 9 umgekehrt, drei Startklassen im Kanon §8 (`91d2f47`) |

**Ergebnis:** 48 Themen, davon 12 ohne Treffer und 2 Scheintreffer, also 14 nicht auffindbar. Drei davon sind inhaltlich erledigt („Tolerantere Reise“ als Kanon §1 ab .265, die .195-Kalibrierung durch .198/.263, #71 durch Patch 9). Es bleiben **11 offene oder abgeschlossene Themen, die in den aktuellen Steuerdateien nicht mehr auffindbar sind**: Bogen-Gedächtnis, Chase-Abnahme, Combat-Extractor-lite, Kampf-Annäherung, Legacy-Rückbau, Monster A2-4, Preisbelege P1, Batch28-Objektidentität, NPC-Entwicklung Rare+, kausale Folgeaufträge sowie die abgeschlossene Architekturentscheidung T5.

## 3. Umfang der Altformat-Pfade im Produktcode (.276)

Stichwortzählung, obere Schranken (ein Treffer kann auch ein Kommentar sein):

| Muster | Treffer | Dateien |
|---|---:|---:|
| `rulesetOf(` / `deliveryRuleset(` (Ruleset-Weichen) | 192 | 28 |
| `legacy` | 57 | 23 |
| `V4-A`, `v4a`, `V3` | 70 | 25 |
| Ruleset-1-/`< 2`-Vergleiche | 26 | 14 |
| Pfad A (`path === 'a'`, `campaignPath`) | 6 | 3 |
| `runtime === 'v3'`, `route: 'v3'` | 9 | 7 |

Module mit Altpfad-Herkunft sind **nicht isoliert**: `src/v4/interpret.js` (315 Zeilen, Pfad A) liefert `commandVocabFor`, `catalogText` und Prompthelfer an `planner.js` und `catalog.js`; `src/intent.js` (370) wird von `delta.js`, `planner.js`, `engine.js` und `ir.js` importiert; `src/ir.js` (61) von `runtime.js` und `turn.js`; `src/v4/private_jobs.js` (62) von `planner.js`, `commands.js` und `world.js`; `src/v4/run9_evidence.js` (59) von `world.js`. Gesamter Quellumfang `src/`: ca. 40 160 Zeilen. `rulesetOf()` fällt ohne `meta.ruleset` auf `LEGACY_RULESET` zurück (`src/content.js:110–111`).

Tests: 356 Testdateien; in bis zu 73 kommen `ruleset: 1`, `path: 'a'`, `runtime: 'v3'` oder `legacy` vor (Stichwort, obere Schranke).

**Deutung:** Die Nutzerentscheidung vom 30.11.2026 (keine versionsübergreifenden Spielstände vor der Beta) beseitigt die frühere Migrationssorge, die T2 (Zustandsverdichtung) und T3 (Legacy-Bereinigung) blockierte. Sie macht beide aber nicht billig: Die Weichen sind über 28 Dateien verteilt, die Altpfad-Module werden vom aktiven C-Pfad mitbenutzt (Rückbau heißt Entflechtung, nicht Löschen), und ein Teil der Regressionssuite benutzt Altformate als Testaufbau. Kanon §0 verlangt zudem, gemeinsam genutzte Funktionen nicht als vermeintlichen Legacy-Code zu entfernen.
