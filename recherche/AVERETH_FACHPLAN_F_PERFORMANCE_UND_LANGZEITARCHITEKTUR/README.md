# Fachplan F – Belege, Werkzeuge und Rohdaten

[Fachplan F](../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) · [Forschungsindex](../README.md) · [Forschung F](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Belege Forschung F](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md)

**Status:** Planungsbelege, Stand 01.12.2026, auf dem unveränderlichen Produktcommit `8ccd337b`. Sein Laufzeitcode ist identisch mit dem inzwischen technisch abgenommenen Produkt .279 `fd1772a7`. Das finale Produkt `eddeb001` ändert keine Datei der Kontext-, Katalog-, Persistenz- und Revisionspfade; Fold und G18 sind damit gegengeprüft. Vergleich mit .277 `cd5a9536`.

**Ausgeschlossen:** Produktänderung, Register- und Kanonänderung, Providerrequests, Tests gegen die persönliche SillyTavern-Konfiguration.

Alle Werkzeuge sind Forschungsprototypen: Sie importieren Engine-Module aus einem losgelösten Worktree, verändern ihn nicht und schreiben nur ihre eigene Ausgabe.

## Belege

| Datei | Inhalt |
|---|---|
| [`belege/01_F1_REVISIONSMATRIX.md`](belege/01_F1_REVISIONSMATRIX.md) | 44 Revisions-, Hash-, Identitäts- und Persistenzmechanismen mit Datei:Zeile, Datenumfang, Aufrufern, Häufigkeit und Verhalten bei Abweichung. Dazu redundant gegen verschieden, Verhaltenstabelle und Zählungen je Speicherung und je Zug |
| [`belege/02_F2_PERSISTENZMATRIX.md`](belege/02_F2_PERSISTENZMATRIX.md) | Datenmodell je Nachricht (Schreiber, Leser, Klasse 1–6, Rekonstruierbarkeit), historische Anzeigen, SillyTavern 1.19.1, 18 Reduktionskandidaten |
| [`belege/03_F5_KONTEXTMATRIX.md`](belege/03_F5_KONTEXTMATRIX.md) | Versorgungsmatrix aller Abschnitte von Planner, Erzähler und Extractor, Packalgorithmus, Auflösung nicht gelisteter Entitäten, Änderungen .278/.279, feste Texte im Budget, Befunde für die Relevanzarchitektur |
| [`belege/04_SCHNITTSTELLEN_B_BIS_J.md`](belege/04_SCHNITTSTELLEN_B_BIS_J.md) | Schnittstellen der Fachpläne B–G und der Forschung I/J zu F, neue Kontextlast je Rolle, fehlende Kappen, Regeln aus Kanon und Arbeitsweise, Registerprüfer. Nachtrag §f: .279-Abnahme, Fable-Code-Review und Fachplan I |
| [`belege/05_GEGENPROBEN.md`](belege/05_GEGENPROBEN.md) | **Alle eigenen Proben (G1–G18)** mit Frage, Werkzeug, Engine, Daten, Ergebnis, Rohdaten, Grenzen und Reproduktion |
| [`belege/06_F3_EXTRACTORMATRIX.md`](belege/06_F3_EXTRACTORMATRIX.md) | Extractor-Kandidaten (Zuständigkeit, Parser- und Firewall-Verhalten, Verluste, Cache-Präfix, Abnahme), fehlender Schlüssel gegen `null`, Änderungen .279 |
| [`belege/07_F4_INVARIANTENMATRIX.md`](belege/07_F4_INVARIANTENMATRIX.md) | Bestand der Produktprüfer, Abgleich mit dem Forschungsprototyp, Lücken, Schutz gegen Doppelbuchungen, drei Prüfstufen, Kosten |

## Werkzeuge (`werkzeuge/`)

Aufrufe und Daten je Probe stehen in [Beleg 05 §3](belege/05_GEGENPROBEN.md#3-reproduktion).

| Bereich | Skripte |
|---|---|
| Allgemein | `falten_pruefen.mjs` (Fold und Foldfehler je Chat), `zustand_gleich.mjs` (zwei Chats → byte-gleicher Zustand?) |
| F5 Kontext und Kataloge | `f5_kontext279.mjs`, `f5_bigbudget.mjs`, `f5_social_rows.mjs`, `f5_social_rows2.mjs`, `f5_static.mjs`, `f5_content_sizes.mjs`, `f5_literal.py`, `nicht_gelistet_probe.mjs`, `go_ziele_rang.mjs`, `personen_kurzname_probe.mjs`, `personen_kontinuitaet_kosten.mjs` |
| F1 Revisionsdienst | `revisionsdienst_prototyp.mjs` (Prototyp außerhalb des Produkts) |
| F2 Persistenz | `rekonstruktion_probe.mjs`, `anzeigeanteil.py`, `anzeigen_entlasten.py`, `feldgroessen.py` |
| F3 Extractor | `nullfelder_physisch.py`, `nullprobe.mjs`, `nullprobe2.mjs` |
| F4 Prüfung | `tiercost.mjs`, `editprobe.mjs` |

Diese Skripte aus [Forschung F](../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) wurden unverändert wiederverwendet:
- `kampagnen_regie.mjs`
- `kontext_verdraengung.mjs`
- `katalog_wachstum.mjs`
- `speicherkosten.mjs`
- `st_log_parse.py`
- `invarianten.mjs`

## Rohdaten (`rohdaten/`)

| Pfad | Inhalt |
|---|---|
| `basis279/falten_277_mit_279.txt` | G1: 41 synthetische Momentaufnahmen sowie User21 und User22 mit .279 (`8ccd337b` und `eddeb001`) gefaltet, 0 Foldfehler |
| `basis279/kontext_verdraengung_279.*`, `basis279/katalog_wachstum_279.*` | G2, G4: Erzählerblock und P/X-Kataloge auf .279 |
| `f5_mess/` | G2, G4: Verdrängung mit `diagnostics.social` je Langlauf; Kataloge .277 gegen .279 |
| `basis279/nicht_gelistet_*.json`, `basis279/go_ziele_p279.json`, `basis279/personen_kurzname_*.json` | G6–G8: Auflösung von Orten und Personen, Rang natürlicher Ziele |
| `basis279/revision_*.json` | G9: Revisionsdienst, Kosten und Mutationsklassen |
| `basis279/rekonstruktion_*.json`, `basis279/anzeigeanteil.txt` | G10, G11: Rekonstruktion und Anteil der Anzeigen |
| `entlastung/` | G12: Kosten einer verifizierten Speicherung, Original gegen ohne alte Anzeigen |
| `proben/` | G3, G5, G12–G16, G18: Budgetkontrolle, Prompt- und Textgrößen, Zustandsvergleich, Nullfelder, Parserproben, Edit-Probe, Prüfstufen, Rechenzeit der Personenkontinuität |
| `tier5000.json` | G16: Prüfstufen bei 5.000 Nachrichten |
| `registerpruefer_3b1d7f12.txt` | G17: Registerprüfer auf `main` bei Arbeitsbeginn |
| `registerpruefer_veroeffentlichung.txt` | G17: Registerprüfer auf dem Veröffentlichungsstand (`main` `3724ab2c` plus dieser Plan), volle Historie: `OK`, Exitcode 0, keine Warnungen |

Nicht eingecheckt:
- **Synthetische Chats** (bis 89 MB): Sie entstehen deterministisch neu mit `kampagnen_regie.mjs`.
- **`calls.json`-Auszüge:** Sie enthalten volle Prompts. Sie entstehen mit `st_log_parse.py` neu aus den ST-Logs der Archive in `testrun_10b/`.

## Reproduktion

```bash
git worktree add --detach <p279> 8ccd337b916cc733a6bb917fe26d1be5a8535ca7
```

```bash
git worktree add --detach <p277> cd5a9536642524b8cb8e47140aae1e6258445928
```

Danach gelten `E=<p279>/avereth-engine`, Node ≥ 20 und Python ≥ 3.11. Die einzelnen Aufrufe stehen in Beleg 05 §3. Zeiten sind CPU-Zeiten dieses Rechners (4 vCPU) ohne Browser und SillyTavern-Server; sie sind keine Hostwartezeit.
