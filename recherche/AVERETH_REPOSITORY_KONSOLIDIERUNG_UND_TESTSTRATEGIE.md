# Avereth – Repository-Konsolidierung und Teststrategie

**02.12.2026 · Claude (Opus 5.5) · Auftrag „Repository-Gesamtkonsolidierung: Inventur, Bereinigung und schlankere Testarchitektur“ · Infrastruktur, Tests und Dokumentation; keine Produktänderung, keine neue Version (Build bleibt 4.3.0-c.6.6.282), keine Providerrequests.** [Inventarbelege](konsolidierung_20261202/README.md)

## 1. Ergebnis in Kürze

- **Tests:**
  - Jede der 438 Testdateien gehört genau einer Klasse an (`core`, `ui`, `replay`, `host`, `tools`, `legacy`). Zehn Profile sind als npm-Befehle festgelegt.
  - `npm test` prüft den aktuellen Produktbestand mit 388 Dateien und 3.924 Tests. Vorher liefen alle 437 Dateien mit 4.301 Tests, einschließlich Live-Runner-, P0-, Simulator-, V3-Legacy- und Abnahmeketten-Tests.
  - `npm run test:release` ist die vollständige aktuelle Abnahme: 389 Dateien, 3.932/3.932 Tests, beide Korpusvergleiche, 187 s.
- **Replay:**
  - Neue aktive Referenz am Produkt .282 (`920d1d7b`) statt .126-Baseline mit 52 Abnahmelisten.
  - Jede offene Abweichung wird am echten Vorzustand eingeordnet (`state:mechanical`, `state:narrative`, `diagnostic`, `protocol`). Protokoll- und Diagnoseabweichungen dürfen per begründeter Regel abgenommen werden. `--rebase` schreibt die nächste Referenz nur ohne offene Einträge.
  - Das Modern-Replay war seit .276 dauerhaft rot (291/298 Fälle); es ist jetzt gegen eine ausdrücklich gekennzeichnete Referenz grün.
- **Host:**
  - Eine fortlaufend gepflegte Standardkampagne `campaign_current` ersetzt die Einzelkampagnen campaign279/281/282 und ist der Standard von `npm run smoke:st:isolated`.
  - Vorher liefen standardmäßig die 22 historischen Modul-Smokes in `standard` und `failsoft` (802 Prüfungen, seit .275 wegen fünf veralteter Prüfungen nie grün).
  - Sandbox-Lauf: **OK 69/69**, 0 Seitenfehler, 114 s.
- **Aktiver Bestand:**
  - Entwicklungsbranch: 361 Dateien entfernt (234 Engine-Dokumente, 60 Replay-Archivdateien, 35 Einmal-Werkzeuge, 31 doppelte Ursprungsoriginale, ein Altbericht), Arbeitsbaum 63 → 45 MB.
  - `main`: veraltete V3-Engine-Kopie (136 Dateien) und drei Weiterleitungsdateien entfernt, Ursprungspakete und Chatexporte nach `archiv/ursprung_v1/` verschoben, Verweise in 17 Dateien auf unveränderliche Commits umgestellt.
- **Dokumentation:**
  - verbindliche [Abnahmestrategie in 01](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie);
  - kompakter [Projektstand 03](../03_AKTUELLER_PROJEKTSTAND.md);
  - [Branchstrategie 05](../05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md);
  - README, Roadmap, Etappen- und Forschungsindex;
  - IMM-Abnahmeumfang ([Fachplan §11.0](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#110-abnahmeumfang-nach-der-teststrategie-vom-02122026));
  - Register ENT-394–398.
- **Branches:** Beim ursprünglichen Cloud-Auftrag nicht gelöscht (Tag-Push HTTP 403). **Lokaler Abschluss am 02.12.2026 erfolgreich:** sieben Branches gelöscht, zehn Tags angelegt und verifiziert; drei Branches erhalten. GPT-Remoteprüfung bestätigt alle Referenzen. Siehe §3 und [Originalprotokoll](konsolidierung_20261202/branch_cleanup.json).

## 2. Ausgangs- und Abschlussstände

| | Ausgang | Abschluss |
|---|---|---|
| `main` | [`d5707a88`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c) (.282-Bericht mit GPT-282-R1/R2) | Werkzeugcommit `262e077` und Konsolidierungscommit dieses Berichts (Remote-HEAD in der Abschlussmeldung) |
| Entwicklungsbranch | [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/920d1d7b8e4e5bcf0927bbdf91431c52473b4310) (Produkt .282 mit GPT-282-R1/R2) | [`375a9c03`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/375a9c03530f62fe013950ba4bcfdc968c41169d) |
| `experiment/211-scene-continuity` | `c2ddc780` | unverändert |

**Restprüfungen GPT-282-R1/R2:** Vor Beginn geprüft und abgeschlossen. Sie sind in `920d1d7b` korrigiert und gezielt geprüft ([Bericht .282 §12](AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#12-gezielte-restkorrektur-nach-dem-gpt-diffreview-gpt-282-r1-und-gpt-282-r2)). Der Entwicklungsbranch stand auf diesem Commit.

**Sicherung der Ausgangsstände:**
- Die Tags `archive/pre-consolidation-20261202/main` und `…/dev` waren hier nicht anlegbar (§3); beim späteren lokalen Lauf wurden sie angelegt und remote verifiziert.
- Beide Ausgangscommits bleiben ohne Tag dauerhaft erreichbar. Es gab keine Historienumschreibung und keinen Force-Push.
- `920d1d7b` ist zugleich der Archivstand aller aus dem Entwicklungsbranch entfernten Dateien.

Die Entwicklungsbranch-Commits:

| Commit | Paket |
|---|---|
| `37c6f6a3` | Replay-Referenz |
| `57ec9264` | Testprofile |
| `1a3072ef` | `campaign_current` |
| `c1f140bb` | Bereinigung |
| `869ae434`, `375a9c03` | Zählkorrekturen in README/Kommentar |

## 3. Branches

**Vor dem lokalen Abschluss (10 Branches; unverändert während des Cloud-Auftrags):** `main`, `experiment/211-openrouter-helper-single-runner`, `experiment/211-scene-continuity` und sieben zu archivierende Branches. [Inventur mit Vergleichen](konsolidierung_20261202/branchen_inventur_20261202.json): keine Remote-Tags, keine offenen Pull Requests, keiner der sieben mit laufender Arbeit (jüngster Commit 30.11., vollständig in `main`).

| Ehemaliger Branch | HEAD vor Löschung | eigene Commits ggü. Entwicklungsbranch | Archiv-Tag (verifiziert) |
|---|---|---|---|
| `Testrun-v1` | `06b53578` | 1 | `archive/heads/Testrun-v1` |
| `chatgpt/narrator-gm-tools-2026-10-02` | `717e2f7a` | 30 | `archive/heads/chatgpt/narrator-gm-tools-2026-10-02` |
| `claude/c-planner-prototype-2026-10-02-gpt-c666` (.200) | `0cd14806` | 0 | `archive/heads/…`, `archive/product-200-frozen` |
| `claude/exciting-cray-8hwydz` | `f3f86376` | 0 ggü. `main` | `archive/heads/claude/exciting-cray-8hwydz` |
| `claude/pulse-package-a` | `60682c84` | 1 | `archive/heads/claude/pulse-package-a` |
| `experiment/architecture-prototype-201` | `80d5fcb8` | 1 | `archive/heads/experiment/architecture-prototype-201` |
| `experiment/dynamic-gm-model` | `d8baa91f` | 12 | `archive/heads/experiment/dynamic-gm-model` |

**Werkzeug:**
- Das PowerShell-Skript enthielt die Inventur vom 24.11. (34 Branches) und wäre heute sofort abgebrochen.
- PowerShell ist in der Cloud-Umgebung nicht verfügbar; das Nachladen einer fremden Binärdatei wurde von der Sicherheitsprüfung abgelehnt.
- Ersatz ist der Node-Port `tools/maintenance/prune_remote_branches.mjs` mit allen Sicherungen des Originals: exakte Inventur, erwartete SHAs, nie überschriebene Tags, Löschung erst nach Remote-Verifikation aller Tags, SHA-gebundenes Löschen. Er läuft unter Windows, Linux und macOS.
- [Dry Run](konsolidierung_20261202/branchen_dry_run_20261202.json): 7 zu entfernen, 3 zu behalten, 8 Archiv-Tags neu, dazu 2 Sicherungstags der Ausgangsstände.

**Ausführung:** Der erste Tag-Push lieferte `HTTP 403` vom Git-Proxy der Sitzung. Der REST-Weg antwortete: „Write access to this GitHub API path is not permitted through this proxy … If the push is refused, go by that refusal.“ Nach Auftrag §3 blieben die Branches deshalb während der Cloud-Sitzung bestehen; kein Ersatzverfahren. Ein Merge der Branchspitzen in `main` hätte ihre Commits zwar erhalten, aber die Produkthistorie in die Dokumentationslinie gezogen. **Abschluss lokal (erledigt):** Der Nutzer führte nach Aktualisierung von `main` zuerst den Dry Run und dann `node tools/maintenance/prune_remote_branches.mjs --apply --log branch_cleanup.json` aus. Das [Originalprotokoll](konsolidierung_20261202/branch_cleanup.json) (02.12.2026, 02:38:33 UTC / 03:38:33 MEZ) belegt sieben SHA-gebundene Löschungen, zehn angelegte und geprüfte Tags und genau drei verbliebene Branches (`main` 4100d715, Entwicklung 375a9c03, Kontinuität c2ddc780). GPT hat nach dem Upload alle drei Branches und sämtliche zehn Tag-Ziele direkt auf GitHub bestätigt. Das vorherige GPT-GO für die Konsolidierung bleibt bestehen; auch der lokale Abschluss ist geprüft. Keine weitere Repository-Bereinigung beauftragt. Keine Produktänderung und keine neue Spielfreigabe.

## 4. Inventur und Bereinigung

Methode: programmatische Datei- und Referenzlisten, ein Importgraph vom Erweiterungseinstieg `index.js`, Suche nach Importen, `new URL(...)`-Verweisen, Pfadangaben und npm-Skripten, dazu gezielte Inhaltsprüfung. Keine manuelle Vollanalyse historischer JSON-Dateien und Testläufe.

### 4.1 Produktcode

Alle 126 Module unter `src/` sind von `index.js` aus erreichbar. Es gibt keinen ungenutzten Produktcode. Gemeinsame V3/V4-Funktionen bleiben unverändert. Runtime V3 bleibt wählbar; nur ihre historischen Testrun-Fixtures sind ins Profil `legacy` ausgelagert.

### 4.2 Entwicklungsbranch ([vollständige Liste](konsolidierung_20261202/aenderungen_entwicklungsbranch.tsv))

| Einordnung | Bestand | Begründung |
|---|---|---|
| **behalten** | `src`, `content`, `lorebook`, `presets` (V3/V4), `regex`, `schemas`, `index.js`, `style.css`, `manifest.json`; alle 437 Testdateien; Korpora `tests/replay/{corpus,corpus191,modern,g23,location,user18,user19}`, `tests/v4/fixtures`, `tests/eval`; `p0_out/` (eingecheckt trotz `.gitignore`, von `unit/v4_agency`, `unit/v4_firewall` und P0-Tests gelesen); `tools/p0` (Live-Runner und Tests nutzen `lib/`); `tools/sim`; Live-Runner; Replay-Werkzeuge mit Nutzern; alle ST-Module der Modi | in Verwendung oder Produkt |
| **zusammengeführt** | `campaign279/281/282_smoke.mjs` → `campaign_base_smoke.mjs` + `campaign_current_smoke.mjs`; `tests/v4/r282_campaign.test.js` → `campaign_current.test.js`; `replay.test.js` (35 Tests → 10) | §6, §7 |
| **archiviert** (am Commit `920d1d7b`) | 234 Engine-Dokumente (Patch-/Build-Protokolle seit Testrun-v1, Pläne V3/V4/Gen 3.5/Prototyp C, Balance-/P0-Berichte, `BUILD_281_ETAPPEN.md` mit `build281/`); `ABSCHLUSSBERICHT.md`; .126-Baseline mit 52 Abnahmelisten und 29 Kettentests; Modern-Prüfkette (7 Dateien) | aktive Arbeitsgrundlage entlastet; Verweise auf `main` zeigen auf den Commit; [Dokumentindex](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/README.md) |
| **entfernt** (ohne jeden Nutzer; historisch am Commit erreichbar) | 35 Werkzeuge: 16 Replay-Einmalproben .217–.268, drei 203-Extraktor-Benchmarks, zwei 203-Brett-Slot-Werkzeuge, vier `user07_*_check`, `ui_perf`, `v3_combat`, `sim/progression262`, `testrun_compare.js` (npm `compare`), `migrate_content.py` (npm `migrate`; hätte den heutigen Content mit dem Stand v1.24 überschrieben), vier unregistrierte ST-Skripte, dazu `campaign282_smoke.mjs` (in `campaign_current` aufgegangen) | |
| **entfernt** (Duplikat) | `Avereth_RPG_v1.24_PERFEKTIONIERT/`, `Avereth_RPG_Test_Baseline_v1.23.zip`, zwei Chatexporte im Wurzelverzeichnis | Originale liegen auf `main` (§4.3) |
| **neu gefasst** | Engine-README (233 → 45 Zeilen; die alte beschrieb Build .205), `docs/README.md`, `docs/TESTS.md`, `docs/ST_SMOKE_ISOLATED.md` | |

Die drei Verweise auf `main`, die per Branchname auf entfernte Dokumente zeigten (`BUILD_281_ETAPPEN.md`), zeigen jetzt auf `920d1d7b`.

### 4.3 `main` ([vollständige Liste](konsolidierung_20261202/aenderungen_main.tsv))

| Einordnung | Bestand |
|---|---|
| **verschoben, unverändert** | Ursprungspakete v1.24 (28 Dateien) und v1.23 (ZIP), Chatexporte „Chat 1/2“ → [`archiv/ursprung_v1/`](../archiv/ursprung_v1/README.md) mit SHA-256. Ihre gegenseitigen relativen Verweise bleiben gültig. Forschung I (einzige Fachquelle) hat einen Pfadhinweis erhalten. |
| **entfernt, am Commit erreichbar** | `avereth-engine/` auf `main`: V3-Kopie von Ende September 2026 mit Lorebook v0.12 und Testrun-Dokumenten V1–V11, von keinem Link benutzt, am Commit `d5707a88`. Die Weiterleitungsdateien `01_ARBEITSWEISE_CHATGPT_CLAUDE.md`, `03_PROJEKTSTAND_ARCHIV_BIS_20261024.md` und `08_SPIELFLUSS_…_2026-11-17.md`: Verweise in 17 Dateien zeigen jetzt direkt auf die gepinnten Originale (`510846a3`, `292a4372`); das Register führt `08` als Quelle `SZ08` mit Commit. |
| **ersetzt** | `tools/maintenance/prune_remote_branches.ps1` → `.mjs` (§3) |
| **behalten, historisch gekennzeichnet** | `patch_plans_10b/` (eigene historische README, viele feste Verweise), `recherche/archiv/`, `testrun_10b/` (Originale, unverändert), `tools/maintenance/import_helper_runs.ps1` (Import der fünf Helfer-ZIPs nach `testrun_10b/openrouter-helper-laufserie-20261124/originals/` steht noch aus) |
| **unverändert, Bewertung zurückgestellt** | `recherche/` (67 MB) und `testrun_10b/` (533 MB): Originalbelege und Berichte mit festen Verbraucherpfaden; keine Verschiebung, keine Historienkomprimierung (Auftrag §4.2). Der Gewinn an Orientierung liegt in den aktiven Dokumenten und Indizes. |

### 4.4 Dokumentation

- `README` mit Strukturüberblick und Prüfverweis.
- `01` mit verbindlicher Abnahmestrategie und angepassten Prüfregeln.
- `03` als kurzer Snapshot statt Chronik .276–.282 (20,5 → 7 KB). Die alte Fassung ist verlinkt.
- `05` mit neuem Branchstand.
- `06` und der Forschungsindex mit Konsolidierungszeile; .282-Status aktualisiert (GPT-Diffreview positiv, R1/R2 korrigiert).
- `07` ohne abgelaufene Kontingent- und Arbeitsgrenzenangaben.
- Der Kanon `02` ist unverändert; er enthält Produktregeln, keine Prüfregeln.

Kein neues Register und keine erneute Öffnung historischer Entscheidungen.

## 5. Testprofile

Umsetzung `tools/test_profile.mjs` (ohne Abhängigkeit). Jede Datei gehört genau einer Klasse an; `tests/unit/test_profiles.test.js` prüft das, ebenso die npm-Befehle und die Existenz der explizit zugeordneten Dateien. Ein Profil läuft in einem `node --test`-Aufruf, jede Datei einmal. Befehle in `avereth-engine`:

| Profil | Aufruf | Klassen | Dateien / Tests |
|---|---|---|---|
| Quick | `npm run test:quick -- <Filter> …` | core, ui, replay, host nach Pfadfilter | nach Filter |
| aktuell | `npm test` | core + ui + replay | 388 / 3.924 |
| Core | `npm run test:core` | mechanische Produktregressionen, Node-Hostkampagnen | 353 / 3.648 |
| UI | `npm run test:ui` | HUD, Darstellung, Bedienung, Projektionen | 27 / 211 |
| Replay | `npm run test:replay` | Replay-Tests, dann `replay:check` und `replay:modern` | 8 / 65 + 2 Vergleiche |
| Host | `npm run test:host`, dann `npm run smoke:st:isolated` | Sandbox-Schutztests, Standardkampagne | 1 / 8 + ST |
| Release | `npm run test:release` | core + ui + replay + host, dann beide Vergleiche | 389 / 3.932 + 2 |
| Tools | `npm run test:tools` | Live-Runner, Simulator, P0, Berichts-/Benchmarkwerkzeuge | 37 / 248 |
| Legacy | `npm run test:legacy` | V3-Testrun-Fixtures 1–11 (Runtime V3) | 12 / 99 |
| Alle | `npm run test:all` | alle | 438 / 4.279 |

Vorher und nachher: 437 Dateien mit 4.301 Tests vorher, 438 mit 4.279 nachher. Davon fallen 29 Kettentests der archivierten Abnahmelisten weg; 3 Profiltests und 4 Tests zu Referenz, Klassen und Regeln kommen hinzu. Eine Testdatei wurde umbenannt, keine gelöscht. Keine Assertion wurde abgeschwächt, kein Test übersprungen. Zwei Prüfungen, die Eigenschaften der .126-Baseline voraussetzten, beschreiben jetzt die geprüfte .282-Buchung:
- Datensatz 78: seit .144 bindet ein Gebot ohne Gesamtpreis nichts mehr (PRICE OPEN/PRICE CONTRACT).
- Brettzug in `fold_integrity`: Der Vergleich mit der Referenz schließt jetzt auch die Ereignisse ein; das ist strenger als vorher.

[Testinventar mit Messwerten und Klassen](konsolidierung_20261202/testinventar_20261202.tsv).

## 6. Neue aktive Replay-Referenz

- **Batch-Korpus** (`tests/replay/reference/batch.json.gz`): Ausgaben aller 2.235 Fälle am Produkt `920d1d7b`.
  - Geschrieben durch das neue `--rebase`, und zwar nur, weil die .126-Baseline mit der vollständigen Kette (`accepted_r282.json`) 1.482 abweichende Fälle zeigte, alle mit exaktem Fingerabdruck abgenommen, 0 offen, 0 veraltet.
  - Inhaltlich identisch mit einer Aufzeichnung am unveränderten Checkout `920d1d7b`.
  - Damit übernimmt die Referenz keine ungeprüfte Abweichung, sondern genau den abgenommenen Stand.
- **Modern-Korpus** (`modern.json`, 298 Fälle):
  - Einträge von `920d1d7b`; sie gleichen denen von `c31c7847` (0/298 Abweichungen), deren .282-Änderungen der Abnahmebericht §5.3 nach Ursache prüft.
  - Die zuletzt **einzeln** geprüfte Kette endete bei .269 (.270 und .275 ohne Änderung). 293 Fälle unterscheiden sich davon; ihre Änderungen aus .276–.281 sind nie Fall für Fall abgenommen worden.
  - Sie sind in `notes.changed_since_reviewed_chain` als **Beobachtungsstand** benannt, nicht still abgenommen. Ebenso benannt sind die sechs unvollständigen physischen Pfade und die seit .269 veränderten Fälle mit bekanntem Fehler (`vale-242#24/#34`).
- **Einordnung jeder offenen Abweichung** (`classifyDiff`), berechnet am echten Vorzustand des Falls:
  - `state:mechanical`: Die Welt danach ist anders, darunter Besitz, Geld, Kampf, Quest, Ort, Zeit, Progression.
  - `state:narrative`: nur Erinnerung, Fakten, Wissen, Beziehungen, Fäden, PULSE.
  - `diagnostic`: nur die Anzeige-/Diagnoseaufzeichnung des letzten Zugs (`last`, `inputs`).
  - `protocol`: Die Welt ist gleich; geändert sind Diagnoseereignisse, Recordfelder oder Korrekturtexte.
  - `structure`: Ein Fall ist neu, entfallen oder fehlgeschlagen.
- **Regeln:**
  - Eine Regel braucht eine Begründung und deckt nur `protocol`/`diagnostic`.
  - Ein Test zeigt: Eine Regel, die `coin.changed` nennt, lässt eine echte Buchung trotzdem offen.
  - Im Modern-Korpus deckt eine Regel nur geänderte Prompt-Fingerabdrücke benannter Zwecke, nie Ausgabe oder Welt.
- **Probe:** Die 1.482 Abweichungen .126 → .282 verteilen sich auf 648 `state:mechanical`, 495 `state:narrative`, 267 `diagnostic` und 72 `protocol` ([Klassifikation](konsolidierung_20261202/replay_klassifikation_126_zu_282.json)). Rund ein Viertel wäre regelbasiert statt einzeln abnehmbar gewesen; die zustandswirksamen bleiben Einzelfallprüfung.
- **Ablauf künftig:**
  - Abweichungen eines Patches prüfen, dann abnehmen: einzeln oder per Regel.
  - Am Abschlussstand `--rebase`; die Liste beginnt danach leer.
  - Die Kette bleibt eine Referenz lang.
- **Historische Vollprüfung:** am Commit `920d1d7b` unverändert verfügbar; Befehl in [`tests/replay/reference/README.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/tests/replay/reference/README.md).
- **Behoben nebenbei:**
  - `npm run replay:check` verwies noch auf `accepted_r281.json` statt `r282`.
  - `npm run replay:modern` war seit .276 dauerhaft rot.

## 7. Mockkampagnen und SillyTavern-Smokes

- **Untersuchung der Kampagnen .276–.282** (Prüfschlüssel je Datei):
  - campaign282 ist bereits campaign279 + Haken von .281 + Haken von .282 (69 Prüfungen). Abgedeckt sind Start und Charakter, Gilde und Name, Startbrett (S14), Vertrag v2, 60:40/50:50, Unterwegs-Ereignis, Katakomben mit Hild, Kampf über das Panel, Sprint (S2), Startstadt (E3-C), Speichern, Neuladen, Fortsetzung, Swipe und zurück, Regenerate, Edit.
  - Einzigartig in **campaign277**: Partyreise ins Tor mit Torkarte, Gebühr, Ortswissen nur der eigenen Stadt beim Start, gemeldeter Weg, Altpanel verborgen.
  - Einzigartig in **campaign278**: Rückweg-Halt, Kapelle, Begleiter folgt, Personen- und Erzählerkartenhistorie, soziale Diagnose, Rastpanel.
  - Einzigartig in **campaign276** (`fix276_smoke`): Tastatur, Doppelklick, Lesekarte, Scrollen, Reise, Rast, Ablegen.
- **Ersetzt:**
  - `campaign279/281/282` → `campaign_current` (Basis `campaign_base_smoke.mjs`, Haken in `campaign_current_smoke.mjs`; Notizen `campaign_current_notes.json`).
  - Node-Gegenstück: `tests/v4/campaign_current.test.js`; `r281_campaign.test.js` bleibt als eigenständiger Schutzfall in `core`.
  - Künftig bekommt ein Build einen kurzen Haken oder einen gezielten Modus, keine weitere Vollkampagne.
- **Standardaufruf:**
  - `npm run smoke:st:isolated` spielt nur `campaign_current`.
  - `--mode` nimmt gezielte Modi auch als Liste; `--mode both` (22 Module × standard/failsoft) nur ausdrücklich.
  - Sandboxschutz unverändert: markierte Sandbox, Mockprovider, nie persönliche Daten.
- **Prüflauf** ([Bericht](konsolidierung_20261202/st_campaign_current_report.md), [Notizen](konsolidierung_20261202/st_campaign_current_notes.json)):
  - SillyTavern 1.19.1 (`82b64a4`), Node 22, Chromium 158, Engine 4.3.0-c.6.6.282.
  - Ergebnis: **OK 69/69**, 0 Seitenfehler, 114 s; Gesamtlauf mit erstmaligem Sandboxaufbau 137 s.
  - Gleiche Prüfzahl wie campaign282 auf .282 (69/69).
  - Der Lauf erfolgte vor dem Commit auf dem Arbeitsstand, daher die Kennung „920d1d7 (uncommitted changes)“. Die ST-Werkzeuge sind danach unverändert in `1a3072ef` eingegangen.
- **Zurückgestellt:**
  - `campaign276/277/278` bleiben als ausdrückliche Modi. Ihre einzigartigen Hostanteile (oben) sind noch nicht als kurze Haken in `campaign_current` übertragen; das braucht wiederholte Sandboxläufe zum Einpassen der Mockantworten.
  - Bis dahin gehen sie nicht verloren, laufen aber nicht standardmäßig. Ihre mechanischen Kerne sichern die Node-Tests `r277_*`, `b278_*`, `c278_*` und `tests/ui/r276_*`/`r277_*` in `core`/`ui`.
  - Die fünf seit .275 veralteten NPC-Prüfungen im Modus `standard` bleiben unverändert (keine Abschwächung); bekannt aus Abnahme .275/.276.

## 8. Erhaltene wesentliche Schutzfälle

- Alle mechanischen Regressionstests: Besitz, Geld, Kampf, Quest, Fold, Save, Revision; `r277`–`r282`, `patch*`, `fix*`, `continuity*`, Gen 3.5, `mechanical262` mit dem linearen Prüfer über den gesamten Korpus.
- Node-Hostkampagnen `.281` und `campaign_current` mit Speichern, Laden (JSON), Swipe, Regenerate, Edit.
- Fold-Integrität A2, die reale Fallreplays `g23_270`, `location264`, `user18_266`, `user19_269`.
- Der vollständige Batch- und Modern-Korpusvergleich, jetzt gegen .282 mit Fingerabdruck- und Klassenschutz.
- Sandbox-Schutztests und die Standardkampagne im Host.
- Runtime V3 über `legacy` und die V3-Szenarien in `core`.

## 9. Gemessene Laufzeiten

Gemessen in dieser Cloud-Umgebung: 4 Kerne, Node 22.23.

| Messung | Wert |
|---|---|
| Alte `npm test`-Suite vor der Konsolidierung (437 Dateien, einmalige Ausgangsmessung) | 4.301/4.301 grün, 95 s Wandzeit; Summe der Einzeldateien 362 s |
| Davon künftig außerhalb von `npm test` | tools 19,8 s, legacy 5,6 s, Kettentests der Abnahmelisten (im alten `replay.test.js`, 10,7 s Datei) |
| `npm run test:release` am Abschlussstand | 389 Dateien 3.932/3.932 (Node-Teil 95 s); Batch 2.235 Fälle 0 Abweichungen; Modern 298 Fälle 0 offen; gesamt 187 s |
| Batch-Korpusvergleich `replay:check` | rund 75 s; mit Klassifikation aller 1.482 historischen Abweichungen 92 s |
| Modern-Korpusvergleich | rund 14 s |
| Isolierter ST-Smoke `campaign_current` | 114 s (mit Sandboxaufbau 137 s) |

Die Wandzeit des Node-Teils sank kaum: 95 s vorher wie nachher. Sie wird vom parallelen Durchsatz der großen mechanischen Dateien bestimmt; die ausgelagerten 48 Dateien tragen nur rund 25 s Einzelzeit bei. Der Gewinn liegt woanders:

- in der **Zahl und Art der Läufe**: keine Vollsuite nach jeder Korrektur, gezielte Profile, ein Release-Lauf am Abschluss;
- in der **Replay-Pflege**: keine wachsende Kette, Regeln statt hunderter Einzelfreigaben für Protokollfelder;
- im **Host**: eine Kampagne von zwei Minuten statt 802 Modulprüfungen mit bekannten Altfehlern.

Für die Standard-/Failsoft-Läufe sind keine belastbaren historischen Laufzeiten dokumentiert; ein Zeitvergleich wird deshalb nicht behauptet.

## 10. Verbleibende historische Abhängigkeiten und bekannte Grenzen

- **Branches:** lokaler Werkzeuglauf abgeschlossen (§3), genau drei dauerhafte Branches. Kein offener Bereinigungsschritt.
- Code- und Testkommentare nennen weiter `docs/<NAME>.md`; diese Dokumente liegen am Commit `920d1d7b` (`docs/README.md` erklärt das). `content/classes.json` und ein Messbeleg in `build281/` nennen entfernte Werkzeuge als Herkunft.
- `p0_out/` ist trotz `.gitignore` eingecheckt und Testfixture. `smoke:st`, `smoke:st:v4` und `smoke:st:c` laufen gegen ein konfiguriertes SillyTavern; für Abnahmen sind nur die isolierten Befehle zugelassen (`docs/TESTS.md`, 01).
- **Registergenerator:** `python3 -I ideenregister/register.py` meldet OK. Er gibt 82 Warnungen „Commit lokal nicht vorhanden“ aus, weil diese Sitzung `main` nur flach geklont hat; gepinnte Quellcommits sind daher hier nicht einzeln gegengeprüft.
- **Modern-Referenz:** 293 Fälle sind Beobachtungsstand, keine Einzelabnahme (§6).
- **Hostanteile 276/277/278** zurückgestellt (§7).
- `import_helper_runs.ps1`: Import der Helfer-ZIPs steht weiter aus (lokal beim Nutzer).
- `recherche/` und `testrun_10b/` sind nicht verkleinert; Originale sind keine Bereinigungsmasse.
- Während der Bereinigung wurde **kein Produktfehler** gefunden. Zwei Beobachtungen:
  - Der .282-Brettzug `b19-mage#…` lässt eine aufgezeichnete Modellantwort ungefragt (`unused_answers: 1`). Das ist abgenommenes Verhalten seit der Kette, kein Befund.
  - Die fünf veralteten Prüfungen im ST-Modus `standard` (§7).

## 11. Nachweis: keine unbeauftragte Produktentwicklung

- `git diff 920d1d7b 375a9c03 -- avereth-engine/{src,content,index.js,lorebook,schemas,presets,regex,manifest.json,style.css}`: **0 Zeilen**.
- Version unverändert 4.3.0-c.6.6.282, keine neue Spielmechanik, keine Prompt- oder Vertragsänderung. Die Modern-Fingerabdrücke aller Prompts sind gleich der Referenz.
- Keine Providerrequests, keine Installation, kein Produktmerge, keine GitHub Actions, kein Force-Push, keine Historienumschreibung, keine Löschung von Originalen.
- IMM ist nicht implementiert; nur der Abnahmeumfang des bestätigten Plans ist angepasst (§11.0; ENT-385–393 unverändert).
- Keine zusätzlichen Agenten-Gegenreviews, keine erneute Produktfehlerinventur. Insgesamt liefen genau:
  - eine Ausgangsmessung der alten Suite;
  - eine notwendige Referenzprüfung beider Korpora;
  - eine Klassifikationsprobe;
  - gezielte Tests der geänderten Runner;
  - ein Sandbox-Smoke;
  - eine Release-Abnahme.

## 12. Registereinträge

[ENT-394](../ideenregister/REGISTER.md#ent-394) (Abnahmestrategie und Testprofile), [ENT-395](../ideenregister/REGISTER.md#ent-395) (rollierende Replay-Referenz mit Klassen und Regeln), [ENT-396](../ideenregister/REGISTER.md#ent-396) (Standardkampagne `campaign_current`), [ENT-397](../ideenregister/REGISTER.md#ent-397) (drei dauerhafte Branches, Archiv-Tags vor Löschung), [ENT-398](../ideenregister/REGISTER.md#ent-398) (keine GitHub Actions für Routineprüfungen); [PROZ-02](../ideenregister/REGISTER.md#proz-02) aktualisiert.
