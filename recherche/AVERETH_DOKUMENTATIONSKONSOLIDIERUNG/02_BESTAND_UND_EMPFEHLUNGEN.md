# Avereth – Bestand und Empfehlungen

**Teil 2 der [Dokumentationskonsolidierung](README.md)** · Stand `main` `ae6ad48f` (17.12.2026) · 16.637 Dateien · 2.789 MiB · nur Empfehlung, nichts verschoben oder gelöscht.

Jede Datei auf `main` gehört zu genau einer der folgenden Gruppen. Die Zuordnung wurde je Teilbestand per Skript gegen die vollständige Dateiliste geprüft (keine Lücke, keine Doppelzählung). Größen in MiB (1.048.576 Bytes) aus der Dateiliste; einzelne Mengenangaben im Begründungstext sind gerundet.

## Lesehilfe

| Kürzel | Bedeutung |
|---|---|
| **A** | Aktiv: aktuell benötigte Entwicklungsgrundlage |
| **B** | Zukunft: Forschungsbibliothek oder einzigartiges kreatives Asset für spätere Erweiterungen |
| **C** | Archivieren: abgeschlossen, historisch relevant; Usertest-Originale ebenfalls C, aber Ziel `belege/usertests/`, nie löschen |
| **D1** | Löschen (nur aus dem aktuellen Baum): byte-identisch oder vollständig aus Branch-Commit bzw. Nachfolger rekonstruierbar |
| **D2** | Löschen (nur aus dem aktuellen Baum): Rohdaten abgeschlossener automatisierter Läufe, deren Auswertung als Bericht vorliegt; bleibt über die Git-Historie abrufbar |
| **E** | Zusammenführen: Erkenntnisse behalten, mehrere Dokumente durch eine gemeinsame Fassung ersetzen |
| **F** | Unklar: Nutzerentscheidung nötig (Fragen gesammelt in [03](03_UMSETZUNGSPLAN.md#nutzerentscheidungen)) |

**Ziel** nennt den Ordner der [vorgeschlagenen Struktur](README.md#künftige-struktur). `ENTFERNEN` heißt: aus dem aktuellen Dateibaum entfernen, die Git-Historie bleibt unverändert. Wo ein Ordner auf mehrere Ziele verteilt ist, gilt für den ersten Umzug die Regel aus [03 · Schritt 5](03_UMSETZUNGSPLAN.md#schritt-5--strukturumzug-per-skript): Ordner geschlossen zum Ziel seines Hauptberichts, Feinaufteilung nur mit skriptgestützter Linkpflege.

## Gesamtbilanz

| Kategorie | Dateien | MiB |
|---|---:|---:|
| A | 367 | 47,0 |
| B | 1.008 | 401,1 |
| C | 8.419 | 506,9 |
| D1 | 183 | 649,6 |
| D2 | 4.393 | 593,6 |
| E | 44 | 0,9 |
| F | 2.223 | 592,3 |
| **Summe** | **16.637** | **2.791,5** |

| Zielbereich | Dateien | MiB |
|---|---:|---:|
| Kern (Wurzel, `ideenregister/`) | 16 | 3,0 |
| `bibliothek/` | 770 | 55,1 |
| `belege/` | 749 | 148,3 |
| `medien/` | 483 | 379,9 |
| `archiv/` | 7.820 | 369,6 |
| entfernen (D1 + D2) | 4.576 | 1.243,3 |
| offen (F) | 2.223 | 592,3 |

## K · Kern: Wurzeldokumente, Ideenregister, Werkzeuge, `archiv/`, `patch_plans_10b/`

125 Dateien · 6,2 MiB · A 9 · B 2 · C 108 · E 5 · F 1

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [K-01](#k-01) | README / Einstieg mit GPT-Startnachricht | **A** | 1 | 0,01 | KERN (README.md bleibt; Inhalt auf Einstiegsindex kürzen) |
| [K-02](#k-02) | 01 Arbeitsweise, Freigaben, Abnahmestrategie | **A** | 1 | 0,03 | KERN |
| [K-03](#k-03) | 02 Design-Kanon (verbindliche Spielregeln) | **A** | 1 | 0,11 | KERN (02 bleibt; optional abgetrennter Anhang 'Herkunft und abgelöste Regelfassungen' nach archiv/fachplaene/ oder nur als Link auf einen festen Commit, wie schon für die Vorfassung 292a4372) |
| [K-04](#k-04) | 03 Projektstand (zentrale Übergabe) | **A** | 1 | 0,02 | KERN |
| [K-05](#k-05) | 04 Ideen- und Entscheidungsübersicht (aus register.json generiert) | **E** | 1 | 0,16 | ideenregister/UEBERSICHT.md (KERN, weiterhin generiert; OUT_04 in register.py, 7 Belege in register.json und die Links anpassen, danach --schreiben) |
| [K-06](#k-06) | 05 Branch- und Archivstrategie | **E** | 1 | 0,01 | Dauerteil nach 01 §Branches; aktuelle Referenzbranches nur in 03; historischer Teil (Inventur 02.12., Archiv-Tags, Ausführung) nach archiv/verwaltung/BRANCHBEREINIGUNG_20261202.md (Abweichung: neue Rubrik archiv/verwaltung/ für Repository- und Branchpflege, passt in keine der vorgegebenen Archivrubriken) |
| [K-07](#k-07) | 06 Etappenindex | **E** | 1 | 0,01 | gemeinsame Etappenchronik als KERN-Datei (z. B. CHRONIK.md im Wurzelverzeichnis) aus 06, den Build-Meldungen in README, den älteren Kopfabsätzen von 03 und der Etappenfolge 1–7 aus 07 |
| [K-08](#k-08) | 07 Roadmap und 08 Endgoal | **E** | 2 | 0,01 | KERN: ein gemeinsames ROADMAP_UND_VISION.md (Restvorrat, Forschungsvorrat A–J, Endgoal als eigener Abschnitt); Etappenfolge 1–7 in die Etappenchronik |
| [K-09](#k-09) | Ideenregister: Datenquelle, Generator, Anleitung | **A** | 3 | 1,30 | KERN |
| [K-10](#k-10) | Register-Detailansicht und Kennungszuordnung (generiert) | **A** | 2 | 1,23 | KERN (bleibt generiert in ideenregister/) |
| [K-11](#k-11) | Werkzeug zur Branchbereinigung (einmalig, 02.12.2026) | **C** | 1 | 0,01 | archiv/verwaltung/werkzeuge/ (Abweichung wie bei 05; alternativ ENTFERNEN mit Commitlink im Bereinigungsbericht) |
| [K-12](#k-12) | Importskript für fünf OpenRouter-Helfer-ZIPs vom 24.11.2026 | **F** | 1 | 0,00 | bei Import: einmal ausführen, danach archiv/verwaltung/werkzeuge/; sonst ENTFERNEN und im Lauf-README vermerken, dass die Originale nicht übernommen wurden |
| [K-13](#k-13) | Ursprungspakete v1.23/v1.24 und frühe Chatexporte (Sept. 2026) | **C** | 32 | 1,86 | archiv/ursprung_v1/ (bleibt; Abweichung: eigene Epoche vor der Engine, eine Umbenennung nach archiv/forschung/e0_… lohnt den Linkaufwand nicht) |
| [K-14](#k-14) | Fachpläne mit offenen Zukunftsanteilen (Stealth S2, Monster-Anatomie A2-4) | **B** | 2 | 0,07 | bibliothek/kampf_npc_ki/ (Monster-Anatomie alternativ bibliothek/ausruestung_handwerk/); ersatzweise im Archiv lassen und nur aus dem Bibliotheksindex verlinken |
| [K-15](#k-15) | Architekturaudit .126 (Claude, Sol, Abschlussreview) | **C** | 6 | 0,09 | archiv/fachplaene/patch_plans_10b/architekturaudit_126/ |
| [K-16](#k-16) | PULSE-Messsonden .159 (Skripte) | **C** | 5 | 0,02 | archiv/fachplaene/patch_plans_10b/pulse_probes/ |
| [K-17](#k-17) | Historische Handels-, Zahlungs- und Finanzpläne (.90–.207) | **C** | 11 | 0,29 | archiv/fachplaene/patch_plans_10b/ |
| [K-18](#k-18) | Historische Kampf-, Beute- und Bosslootpläne (.71–.208) | **C** | 10 | 0,16 | archiv/fachplaene/patch_plans_10b/ |
| [K-19](#k-19) | Historische NPC-E2/E3- und PULSE-Pläne mit Produktdiff-Reviews (.162–.174) | **C** | 21 | 0,41 | archiv/fachplaene/patch_plans_10b/ |
| [K-20](#k-20) | Historische HUD-, Board-, Usertest-, Party- und Technikpläne (.76–.217) | **C** | 21 | 0,39 | archiv/fachplaene/patch_plans_10b/ |
| [K-21](#k-21) | Index des Fachplanarchivs 10B | **C** | 1 | 0,01 | archiv/fachplaene/patch_plans_10b/README.md (mit dem Ordner verschieben, Links anpassen, Verweis auf ideenregister/ statt 04/07) |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="k-01"></a>

**K-01 · README / Einstieg mit GPT-Startnachricht** · A

- Pfade: `README.md`
- Begründung: Einziger Einstiegspunkt mit kopierbarer Startnachricht, aber überladen: Der Kopf enthält sieben Build-Meldungen (.295 bis .303), die die Chronik in 03 doppeln und schon veraltet sind (z. B. '.301: GPT-Gegenreview steht aus', Paket 295 als 'bisheriges Paket'). Außerdem steht dort 'die Dateien 01–07 sind die aktive Arbeitsgrundlage', obwohl 08 existiert und 04–07 nur Wegweiser oder generiert sind. Empfehlung: zu einem schlanken Einstiegsindex umbauen (Inhalt siehe Beobachtungen), die Build-Meldungen in die gemeinsame Etappenchronik verschieben.
- Verlinkt von: 01_ARBEITSWEISE_GPT_CODEX.md (Kopfzeile 'Kopierbare Startnachricht', Anker #einstieg-eines-neuen-gpt-chats)
- Kanon/Register: nein (Navigationsdokument)

<a id="k-02"></a>

**K-02 · 01 Arbeitsweise, Freigaben, Abnahmestrategie** · A

- Pfade: `01_ARBEITSWEISE_GPT_CODEX.md`
- Begründung: Verbindliche Prozessregeln: GPT-Kurzeinstieg, Rollen, Branches, Usertest-Ablauf, Abnahmestrategie und Testarchitektur 2.0, Pre-Beta, Pflege des Registers. Wird von 66 Stellen referenziert und ist aktuell bis 17.12.2026. Hier sollte der kurze Dauerteil aus 05 (drei dauerhafte Branches, Grundsätze für Löschungen) aufgehen.
- Verlinkt von: 02, 03, 04, 05, 06, 07, README.md, ideenregister/REGISTER.md, testrun_10b/README.md
- Kanon/Register: ja, eigene verbindliche Quelle (Prozess); register.json verweist 5-mal auf Anker

<a id="k-03"></a>

**K-03 · 02 Design-Kanon (verbindliche Spielregeln)** · A

- Pfade: `02_DESIGN_KANON.md`
- Begründung: Verbindliche Fachquelle (49 VERBINDLICH-Marken, 67 ENT-Verweise, 61 Belege aus register.json mit Ankerprüfung durch register.py). Mit 117 KB ist die Datei zu groß und chronologisch gewachsen: Sieben build-bezogene Abschnitte vor §0 (~21 KB, darunter zwei Party-Abschnitte .217 und .236–.244) und viele Herkunftsangaben 'VERBINDLICH seit .1xx'. Der Kopf sagt 'bis .286', obwohl Regeln bis .303 drinstehen. §0 zur Kompatibilität ist nach .305 teilweise überholt, §9 enthält eine ENT-Liste parallel zum Register. Empfehlung: nur redaktionell neu gliedern, ohne Regelverlust (siehe Beobachtungen).
- Verlinkt von: 114 eingehende Verweise; u. a. 01, 03, 04, 06, README.md, ideenregister/register.json (61 Belege mit Anker), REGISTER.md, patch_plans_10b/README.md
- Kanon/Register: ja (ist der Kanon)
- **Frage:** Darf 02 rein redaktionell neu gegliedert werden: Build-Abschnitte in die thematischen §§1–9 einordnen, Herkunftsangaben in Fußnoten oder einen Archivanhang verschieben, Kopf aktualisieren? Bedingungen: keine Regeländerung, alle Anker-IDs bleiben, GPT-Regeldiff jeder VERBINDLICH-, GEPLANT- und OFFEN-Marke.

<a id="k-04"></a>

**K-04 · 03 Projektstand (zentrale Übergabe)** · A

- Pfade: `03_AKTUELLER_PROJEKTSTAND.md`
- Begründung: Zentrale, aktuelle Übergabedatei (.305, Verträge, Referenzbranches, aktive Arbeiten), daher unverzichtbar. Enthält aber veraltete Reste: Im Kopf stehen ~10 KB Build-Absätze (.298 bis .305), die mit README und 06 doppelt geführt werden. 'Nächste Schritte' nennt noch die GPT-Prüfung von .301 und die Installation von .295, und der main-Snapshot '28e3a3ed' ist veraltet. Empfehlung: nur den letzten Stand und die offenen Freigaben behalten, die Chronik in die gemeinsame Etappenchronik verschieben.
- Verlinkt von: 69 eingehende Verweise; 01, 02, 04–07, README.md, recherche/README.md, recherche/MEDIENINDEX.md, testrun_10b/README.md
- Kanon/Register: nein (Statusdokument, verweist auf ENT-IDs)

<a id="k-05"></a>

**K-05 · 04 Ideen- und Entscheidungsübersicht (aus register.json generiert)** · E

- Pfade: `04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md`
- Begründung: Wird von register.py --schreiben erzeugt (OUT_04) und ist inhaltlich eine 100-%-Teilmenge von ideenregister/REGISTER.md: ~69 KB Einzeiler zu offenen Ideen, 7 KB UI-Ideenvorrat, ~92 KB Entscheidungstabelle (507 Zeilen, ebenfalls in REGISTER.md). Es gibt keinen eigenständigen Inhalt, und der Name 'Reviews und Patchplan' ist irreführend. Als kompakte Sicht (169 KB gegenüber 1,16 MB) bleibt die Datei nützlich, gehört aber ins Register.
- Verlinkt von: 01, 02, 07, README.md, ideenregister/README.md, ideenregister/REGISTER.md, ideenregister/register.py, patch_plans_10b/README.md; historische Verweise in recherche/AVERETH_276_FORSCHUNG_H_\* (meist commit-gebunden, nicht anfassen)
- Kanon/Register: ja, vollständig durch ideenregister/register.json / REGISTER.md

<a id="k-06"></a>

**K-06 · 05 Branch- und Archivstrategie** · E

- Pfade: `05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md`
- Begründung: Nur der kurze Dauerteil ist aktiv (drei dauerhafte Branches, Grundsätze für Branchlöschung und Historie). Die Tabellen der Referenzbranches doppeln 03 'Verifizierte Referenzen' mit eigenen SHAs (doppelte Pflege). Bereinigung, Inventur und Ausführung vom 02.12.2026 sind abgeschlossene Historie.
- Verlinkt von: 01 (Kopfzeile), 06, README.md, ideenregister/REGISTER.md, register.json (1 Beleg)
- Kanon/Register: teilweise (01 §Branches deckt Teile ab)

<a id="k-07"></a>

**K-07 · 06 Etappenindex** · E

- Pfade: `06_PATCH10B_MASTERPLAN_UND_REVIEWS.md`
- Begründung: Reiner Wegweiser auf abgeschlossene Etappen. Er ist veraltet (endet bei .302; .303, .304, Testarchitektur 2.0 und .305 fehlen) und überschneidet sich mit den Build-Meldungen in README und 03 sowie mit recherche/README (dreifache Pflege). Der Dateiname '10B-Masterplan' passt nicht mehr.
- Verlinkt von: 01, 02 (Kopf 'Fachquellen'), 03, README.md, patch_plans_10b/README.md, recherche/README.md
- Kanon/Register: nein (Navigation)

<a id="k-08"></a>

**K-08 · 07 Roadmap und 08 Endgoal** · E

- Pfade: `07_ROADMAP_NACH_10B_ENTWURF.md`<br>`08_ENDGOAL.md`
- Begründung: 07 mischt die abgeschlossene Etappenfolge 1–7 (historisch), den strategischen Restvorrat (Bereichs-Wegweiser zu Register-IDs, für B-Themen weiter nützlich) und den Forschungsvorrat A–J. Die 'nächste Fachplanfolge' doppelt 03. 08 ist eine kurze, unverbindliche Nutzervision (3 KB) und wird nur von 07 verlinkt. Zusammen ergeben beide eine strategische Vorratsdatei.
- Verlinkt von: 07: 01, 03, 04, 06, README.md, REGISTER.md, register.json (8 Belege), patch_plans_10b/README.md; 08: nur 07
- Kanon/Register: teilweise: Einzelideen vollständig im Register (WELT-, PROG-, HANDEL-, UI-IDs), Vision 08 nicht im Kanon (bewusst unverbindlich)
- **Frage:** Soll das Endgoal (08) als eigenständige Nutzervision sichtbar bleiben oder als Abschnitt in einer gemeinsamen Roadmap- und Visionsdatei aufgehen?

<a id="k-09"></a>

**K-09 · Ideenregister: Datenquelle, Generator, Anleitung** · A

- Pfade: `ideenregister/register.json`<br>`ideenregister/register.py`<br>`ideenregister/README.md`
- Begründung: Verbindliche Quelle (211 Einträge, 507 ENT-Entscheidungen) samt Prüf- und Generatorwerkzeug. register.py prüft, dass Belegdateien und Anker existieren. Jede Verschiebung im Repository muss deshalb hier nachgezogen und neu erzeugt werden (2.220 Pfadverweise auf recherche/, 192 auf testrun_10b/, 49 auf patch_plans_10b/). Inhaltlich hinkt das Register hinterher: .305 und Testarchitektur 2.0 fehlen, TECH-03 'Altpfad-Rückbau' steht noch auf 'nicht umgesetzt'.
- Verlinkt von: README.md, 01, 03, 04, 07, patch_plans_10b/README.md, recherche/README.md
- Kanon/Register: ja (ist die Register-Quelle)

<a id="k-10"></a>

**K-10 · Register-Detailansicht und Kennungszuordnung (generiert)** · A

- Pfade: `ideenregister/REGISTER.md`<br>`ideenregister/ZUORDNUNG.md`
- Begründung: Werden aus register.json erzeugt, sind aber das tatsächliche Leseziel aller ENT- und ID-Anker (REGISTER.md#ent-…). Nicht löschen, obwohl generiert. ZUORDNUNG löst historische Kennungen aus älteren Berichten auf.
- Verlinkt von: README.md, 03, 04, 07, 02 (ENT-Links), recherche/README.md, zahlreiche Berichte in recherche/
- Kanon/Register: ja (Ansicht von register.json)

<a id="k-11"></a>

**K-11 · Werkzeug zur Branchbereinigung (einmalig, 02.12.2026)** · C

- Pfade: `tools/maintenance/prune_remote_branches.mjs`
- Begründung: Einmalwerkzeug mit fest einkodierter Inventur vom 02.12.2026 (z. B. A0 auf 920d1d7b). Heute würde es planmäßig mit STOPP abbrechen und ist daher nicht wiederverwendbar. Es belegt aber das Verfahren der Bereinigung (Archiv-Tags, SHA-gebundenes Löschen), auf das 05 und der Konsolidierungsbericht verweisen.
- Verlinkt von: 05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md, recherche/konsolidierung_20261202/README.md, recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md
- Kanon/Register: nein

<a id="k-12"></a>

**K-12 · Importskript für fünf OpenRouter-Helfer-ZIPs vom 24.11.2026** · F

- Pfade: `tools/maintenance/import_helper_runs.ps1`
- Begründung: Wurde offenbar nie ausgeführt: testrun_10b/openrouter-helper-laufserie-20261124/ hat nur 6 Dateien und keinen Ordner originals/, und das README sagt ausdrücklich, dass die Originalbytes noch nicht auf main liegen. Das Skript gilt nur für einen alten Build und die Rohdaten-ZIPs auf dem Windows-PC des Nutzers.
- Verlinkt von: testrun_10b/openrouter-helper-laufserie-20261124/README.md, recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md
- Kanon/Register: nein
- **Frage:** Liegen die fünf Runner-ZIPs vom 24.11.2026 (zusammen ~42 MB) noch auf deinem PC, und sollen sie als Originalbelege auf main importiert werden? Oder genügt das vorhandene Quellenmanifest mit SHA-256, sodass das Importskript entfallen kann?

<a id="k-13"></a>

**K-13 · Ursprungspakete v1.23/v1.24 und frühe Chatexporte (Sept. 2026)** · C

- Pfade: `archiv/ursprung_v1/**`
- Begründung: Korrekt archiviert: Das README hat SHA-256-Liste und Herkunft, die Bytes sind seit der Konsolidierung vom 02.12. unverändert, und es gibt Verweise auf die nur noch in der Historie liegenden Altbestände. Die Chatexporte (0,87 MB) sind einzigartige Nutzeroriginale, das v1.24-Paket ist die Quelle der früheren Contentmigration und Forschung I. Die Unterordner tools/validation sind kleine generierte Berichte und werden nicht getrennt.
- Verlinkt von: README.md (Zeile 'Historische Originale'), recherche/AVERETH_WELTERWEITERUNG_PHASE_1/01_WELTGRUNDLAGEN.md, recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/11_HISTORISCHE_ENTWUERFE.md, recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md
- Kanon/Register: nein (historische Originale)

<a id="k-14"></a>

**K-14 · Fachpläne mit offenen Zukunftsanteilen (Stealth S2, Monster-Anatomie A2-4)** · B

- Pfade: `patch_plans_10b/PATCH_STEALTH_ACTION_MANNER.md`<br>`patch_plans_10b/FACHPLAN_MONSTER_ANATOMIE_LOOT_A1_A2.md`
- Begründung: Im Register sind die Reste beider Pläne ausdrücklich offen: KAMPF-08 (heimliche Suche/TAKE, leises Überwinden, heimliches drop/give/use; zurückgestellt) und MON-01 (beschlossen, Rest: Standard-Loadouts, Kreatur-Fernkampf, Entwaffnen, A2-4 Ausrüstung in DUNGEON AHEAD). Die Detailausarbeitung steht nur hier. Sie ist Grundlage für NPC-Kampf-KI und Ausrüstung/Beutematerial (Handwerk, HANDEL-08). Kanon §3/§5 verweist auf beide.
- Verlinkt von: 02_DESIGN_KANON.md, ideenregister/register.json (Belege KAMPF-08, MON-01, ENT-39), REGISTER.md, patch_plans_10b/README.md
- Kanon/Register: teilweise: KAMPF-08, MON-01 (Rest offen), Kanon §5 'Monster A1 seit .184', ENT-39

<a id="k-15"></a>

**K-15 · Architekturaudit .126 (Claude, Sol, Abschlussreview)** · C

- Pfade: `patch_plans_10b/architekturaudit_126/**`
- Begründung: Abgeschlossene Audit- und Gegenreview-Serie zur finalen Spezifikation PATCH_ARCHITEKTUR_126 vom 30.10.2026. Der daraus zurückgestellte Altpfad-Rückbau (TECH-03) ist mit der Codekonsolidierung .305 weitgehend erledigt. Historischer Entscheidungsbeleg.
- Verlinkt von: patch_plans_10b/PATCH_ARCHITEKTUR_126_KONSOLIDIERT.md
- Kanon/Register: ja über TECH-03 (Registerstatus veraltet)

<a id="k-16"></a>

**K-16 · PULSE-Messsonden .159 (Skripte)** · C

- Pfade: `patch_plans_10b/pulse_probes/**`
- Begründung: Historische Mess- und Simulationsskripte, die der PULSE-W5–W7-Plan als Ausgangsmessung nennt. Gegen das aktuelle Produkt nicht mehr lauffähig oder aussagekräftig, aber Beleg für die Plangrundlage. Gehören zum Plan, nicht zu belege/messungen (keine Messergebnisse, nur Code).
- Verlinkt von: patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md, patch_plans_10b/FACHPLAN_W5_W6_PULSE.md, architekturaudit_126/AUFTRAG_CLAUDE_ABSCHLUSSREVIEW.md
- Kanon/Register: teilweise (WELT-01 umgesetzt, WELT-15 zurückgestellt)

<a id="k-17"></a>

**K-17 · Historische Handels-, Zahlungs- und Finanzpläne (.90–.207)** · C

- Pfade: `patch_plans_10b/DESIGN_BATCH22_COMBAT_PROGRESS_SHOPS.md`<br>`patch_plans_10b/FACHPLAN_207_HANDELS_HUD.md`<br>`patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md`<br>`patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md`<br>`patch_plans_10b/PATCH_FINANCE_REVIEW142.md`<br>`patch_plans_10b/PATCH_FINANCE_SIMPLIFICATION.md`<br>`patch_plans_10b/PATCH_PAYMENT_CONSOLIDATION.md`<br>`patch_plans_10b/PAYMENT_SYSTEM_AUDIT.md`<br>`patch_plans_10b/REVIEW_207_HANDELS_HUD_GPT_2026-11-23.md`<br>`patch_plans_10b/REVIEW_BATCH187_DREI_ETAPPEN_PRODUKTDIFF_GPT.md`<br>`patch_plans_10b/REVIEW_STABILIZATION_185_PRODUKTDIFF_GPT.md`
- Begründung: Teils umgesetzt (.141–.148, .185, .187, .207), teils verworfen oder zurückgestellt (Engine-Shops: HANDEL-01, ENT-36). Alle sind durch die neue Handels- und Zahlungsarchitektur .303/.304 (ENT-504–507, Kanon 'Preisautorität und lokaler Handel') fachlich abgelöst. Die Restideen stehen im Register. HANDEL-01 und HANDEL-07 sollten dort aber gegen .304 neu bewertet werden.
- Verlinkt von: ideenregister/register.json, REGISTER.md, recherche/AVERETH_HANDELSARCHITEKTUR (03_VARIANTEN.md, analyse/entwurf/BEWERTUNG_J2/J3.md), recherche/PAYMENT_TIEFENANALYSE_183\*.md, testrun_10b/archiv
- Kanon/Register: ja: HANDEL-01, HANDEL-07, TECH-15, UI-24, ENT-36; abgelöst durch ENT-504–507

<a id="k-18"></a>

**K-18 · Historische Kampf-, Beute- und Bosslootpläne (.71–.208)** · C

- Pfade: `patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md`<br>`patch_plans_10b/FACHPLAN_BOSSLOOT_BESONDERE_BELOHNUNGEN.md`<br>`patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md`<br>`patch_plans_10b/GEGENREVIEW_BOSSLOOT_GPT_ENTSCHEIDUNGEN_2026-11-15.md`<br>`patch_plans_10b/PATCH_COMBAT_MAIN_MINOR_ACTIONS.md`<br>`patch_plans_10b/PATCH_KAMPFWERTE_GRUPPEN_FLUCHT.md`<br>`patch_plans_10b/REVIEW_208_FACHPLAN_GPT_2026-11-23.md`<br>`patch_plans_10b/REVIEW_BUILD192_GPT_KONTROLLPRUEFUNG.md`<br>`patch_plans_10b/REVIEW_MONSTER_A1_184_PRODUKTDIFF_GPT.md`<br>`patch_plans_10b/REVIEW_PAID_HERE_MONSTER_A2_186_PRODUKTDIFF_GPT.md`
- Begründung: Die Kernteile sind umgesetzt: Haupt- und Nebenaktion seit .208 (KAMPF-01), Bossloot (MON-02), Monster A1/A2 (.184/.186). Bewegungs- und Distanzlogik ist durch P03-Kampfgeometrie (.290) und Kampfregie (.303) abgelöst. Offene Ideen (KAMPF-12 Konter/Lauer, KAMPF-13 Fluchtmalus, WELT-10) liegen mit eigenem Status im Register. Die Balance-Werte von .71/.72 sind überholt.
- Verlinkt von: 02_DESIGN_KANON.md (PATCH_COMBAT_MAIN_MINOR_ACTIONS), ideenregister/register.json, REGISTER.md, recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md, testrun_10b/archiv
- Kanon/Register: ja: KAMPF-01, KAMPF-12, KAMPF-13, MON-02, WELT-10, TECH-17, QUEST-04, HANDEL-08, ENT-37; Kanon §5

<a id="k-19"></a>

**K-19 · Historische NPC-E2/E3- und PULSE-Pläne mit Produktdiff-Reviews (.162–.174)** · C

- Pfade: `patch_plans_10b/FACHPLAN_NPC_B1_E3_KOMPAKTKARTEN_2026-11-15.md`<br>`patch_plans_10b/FACHPLAN_PULSE_NPC_A_BEGEGNUNGSBUCHUNG_2026-11-15.md`<br>`patch_plans_10b/FACHPLAN_W5_W6_PULSE.md`<br>`patch_plans_10b/NPC_E2_E3_FACHPLAN.md`<br>`patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md`<br>`patch_plans_10b/REVIEW_NPC_*.md`<br>`patch_plans_10b/REVIEW_PULSE16[2-8]*.md`
- Begründung: Umgesetzt und abgenommen: NPC E2-A/E2-B/E3 (.169–.174) und PULSE-Pakete A–C (.162–.168). FACHPLAN_W5_W6 ist laut Kopf ausdrücklich abgelöst. Weiterentwicklung (Welt, PULSE, NPC-Beziehungen) liegt in den neueren Forschungen und Fachplänen B/C in recherche/. Die Restideen (WELT-12, WELT-15) stehen im Register. Die Reviews sind Originalbelege und werden nicht zusammengelegt.
- Verlinkt von: 02_DESIGN_KANON.md (NPC_E2_E3_FACHPLAN, PULSE_W5_W7), ideenregister/register.json, REGISTER.md, recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md, testrun_10b/archiv
- Kanon/Register: ja: NPC-03, WELT-01, WELT-12, WELT-15, ENT-09; Kanon §2/§3 ('VERBINDLICH seit .162/.164/.167/.174')

<a id="k-20"></a>

**K-20 · Historische HUD-, Board-, Usertest-, Party- und Technikpläne (.76–.217)** · C

- Pfade: `patch_plans_10b/FACHPLAN_ACTION_HUD_200_V1_2026-11-17.md`<br>`patch_plans_10b/FACHPLAN_PARTY_SYSTEM.md`<br>`patch_plans_10b/GEGENREVIEW_USER07_FACHPLAENE_A_B_C_GPT_2026-11-21.md`<br>`patch_plans_10b/PATCH_ARCHITEKTUR_126_KONSOLIDIERT.md`<br>`patch_plans_10b/PATCH_FAILSOFT_AND_BATCH4.md`<br>`patch_plans_10b/PATCH_PRE_BATCH_TECHNICAL_RUN22.md`<br>`patch_plans_10b/PATCH_PRIVATJOB_AGENCY.md`<br>`patch_plans_10b/PATCH_RUN11_DELIVERY_AND_FACTS.md`<br>`patch_plans_10b/PATCH_RUN12_DUNGEON_GUILD_WORLD.md`<br>`patch_plans_10b/PATCH_USER01_UI_QOL.md`<br>`patch_plans_10b/PATCH_USER04_START_BOARD_STATE.md`<br>`patch_plans_10b/REVIEW_BUILD190_ARCHITEKTUR_PRODUKTDIFF_GPT.md`<br>`patch_plans_10b/REVIEW_BUILD190_GESAMTARCHITEKTUR_OPUS.md`<br>`patch_plans_10b/REVIEW_FIX160_PRODUKTDIFF_GPT.md`<br>`patch_plans_10b/REVIEW_FIX161_USER_QOL_GPT.md`<br>`patch_plans_10b/REVIEW_USER07_204_ABC_GESAMTDIFF_GPT_2026-11-21.md`<br>`patch_plans_10b/REVIEW_USER07_204_C_KORREKTUR_GPT_2026-11-22.md`<br>`patch_plans_10b/REVIEW_USER08_206_DUNGEON_BOARD_GPT_2026-11-23.md`<br>`patch_plans_10b/USER07_*.md`
- Begründung: In den Plänen selbst als 'abgeschlossen' oder 'umgesetzt' markiert (Run11/12, Failsoft, Vorbatch, Privatjob, User01/04, User07 A–C in .204, User08 in .206, Party .217) oder als historische Spezifikation (Architektur .126; Privatquests mit .305 entfernt). Abgelöst durch Architektur ENT-409/410, die UI-Phase und den Party-Kanon .236–.244. Offene Reste (PLAN-07, TECH-03, WELT-07, TECH-17) stehen im Register.
- Verlinkt von: 02_DESIGN_KANON.md (PATCH_RUN12), ideenregister/register.json, REGISTER.md, recherche/USER07_\*.md, recherche/USER08_\*.md, testrun_10b/user-20261123-\*-207, testrun_10b/archiv (17 Dateien)
- Kanon/Register: ja: PARTY-01, QUEST-08, WELT-07, PLAN-07, TECH-03 (veraltet), TECH-17; Kanon Party- und Gildenabschnitte

<a id="k-21"></a>

**K-21 · Index des Fachplanarchivs 10B** · C

- Pfade: `patch_plans_10b/README.md`
- Begründung: Gut gegliederter Index, der als Archivindex weiterverwendet werden kann. Er verweist noch auf 04 und 07 als Ideenquellen; die Links auf ../recherche/ und ../02 ändern sich bei der Verschiebung. Wichtig: Das README hält fest, dass historische Pläne 'Inhalt und Pfad behalten' und keine Duplikate entstehen. Eine Verschiebung bricht dieses bisherige Prinzip.
- Verlinkt von: README.md, 06, 07, recherche/README.md
- Kanon/Register: nein (Index)
- **Frage:** Das Fachplanarchiv sagte bisher 'Originalpfade bleiben erhalten'. Darf patch_plans_10b/ trotzdem als Ganzes nach archiv/fachplaene/ verschoben werden? Dann müssten 49 Belege in register.json und ~76 verweisende Dateien angepasst und register.py neu ausgeführt werden. Alternative: Pfad lassen und den Ordner nur im Einstiegsindex als Archiv kennzeichnen.

## R1 · `recherche/`: frühe Einzelberichte bis .275 und kleine Belegordner

2.367 Dateien · 46,1 MiB · A 1 · B 43 · C 735 · D1 22 · D2 1.559 · E 7

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [R1-01](#r1-01) | E-Rang-Fachentscheidungen (.263, weiterhin verbindlich) | **A** | 1 | 0,01 | bibliothek/progression_raenge/ als verbindliche Quelle kennzeichnen (Alternative: Inhalt als Abschnitt in 02_DESIGN_KANON übernehmen) |
| [R1-02](#r1-02) | Monsterökologie, Sapienz, Signaturen (Analyse und Auftrag, .109) | **B** | 2 | 0,07 | bibliothek/kampf_npc_ki/ |
| [R1-03](#r1-03) | Ausrüstung, Progression und Kampfbalance .195 | **B** | 1 | 0,08 | bibliothek/ausruestung_handwerk/ |
| [R1-04](#r1-04) | RPG-Vergleich Haupt-/Nebenaktion und Balance (.208) | **B** | 1 | 0,01 | bibliothek/kampf_npc_ki/ |
| [R1-05](#r1-05) | AI-RPG-Vergleichsrecherche (GPT/Claude, 28.10.) | **B** | 1 | 0,02 | bibliothek/llm_kontext_modelle/ |
| [R1-06](#r1-06) | E-bis-S-Balance, Weltmodell und Simulatoren (.261/.262) | **B** | 38 | 0,86 | bibliothek/progression_raenge/ (Werkzeuge als Unterordner werkzeuge_261/, werkzeuge_262/) |
| [R1-07](#r1-07) | LLM-Kontext-, Cache- und Wartezeitforschung .203/.204 | **E** | 5 | 0,17 | bibliothek/llm_kontext_modelle/KONTEXT_PERFORMANCE_GRUNDLAGEN_203.md (gemeinsame Fassung; R203 = PERFORMANCE_EFFIZIENZ als Leitquelle, Originale nur Git-Historie) |
| [R1-08](#r1-08) | Architekturaudits 10B bis Redesign .200 | **C** | 6 | 0,38 | archiv/forschung/e1_bis_250/architektur_10b_200/ |
| [R1-09](#r1-09) | Fachpläne A/B/C und O1/O2 (Ort, Dungeonraum, Bewegung, 12.–14.11.) | **C** | 5 | 0,15 | archiv/fachplaene/ort_dungeon_bewegung_1411/ |
| [R1-10](#r1-10) | Orts-/Reise-Grundanalyse und ST-Smoke-Review (14.11.) | **C** | 3 | 0,08 | archiv/forschung/e1_bis_250/ort_reise_1411/ |
| [R1-11](#r1-11) | NPC-Kontinuität, PULSE×NPC, Payment-Tiefenanalyse (.168–.183) | **C** | 16 | 0,24 | archiv/forschung/e1_bis_250/npc_pulse_payment/ |
| [R1-12](#r1-12) | Performancezyklen und Handels-A/B .203 (Berichte, GPT-Gegenreviews, Messwerkzeuge) | **C** | 38 | 0,79 | archiv/forschung/e1_bis_250/performance_203/ |
| [R1-13](#r1-13) | Rohdaten automatisierter Featherless-/OpenRouter-Läufe .203 | **C** | 11 | 9,69 | archiv/testlaeufe/203_performance_handel/ |
| [R1-14](#r1-14) | HUD-, Handels- und Kampfaktions-Abnahmen .202–.209 (User05/07/08) | **C** | 21 | 0,33 | archiv/abnahmen/202_209_hud_handel_kampf/ |
| [R1-15](#r1-15) | User11 .208: Narrator-Trust B/C, Bewegungs-Firewall, Major/Minor-Gegenvergleich | **C** | 38 | 0,55 | archiv/forschung/e1_bis_250/user11_spielerhoheit_208/ |
| [R1-16](#r1-16) | Spielkontinuität und Langzeittests .209–.213 | **C** | 112 | 0,94 | archiv/abnahmen/209_213_kontinuitaet/ |
| [R1-17](#r1-17) | Abnahmen .214–.221 (Kapitulation, Extractor, Party, User15, Reisezeit, Szene/Rast) | **C** | 9 | 0,13 | archiv/abnahmen/214_221/ |
| [R1-18](#r1-18) | Spieltestserie .222–.251, Party-Organisation, Ortssteuerung | **C** | 33 | 0,61 | archiv/abnahmen/222_251_party_ortssteuerung/ |
| [R1-19](#r1-19) | Validierungsarchitektur „Claim + State“ .251–.260 | **C** | 16 | 0,26 | archiv/forschung/e2_251_bis_289/validierungsarchitektur_251/ |
| [R1-20](#r1-20) | Gesamtarchitektur, Effizienz und Beta-Reife .261 | **C** | 27 | 0,15 | archiv/forschung/e2_251_bis_289/gesamtarchitektur_261/ |
| [R1-21](#r1-21) | Abnahmen Extractor-Recovery, Rangfundament und E-Rang .261–.263 | **C** | 19 | 0,13 | archiv/abnahmen/261_263_rangfundament/ |
| [R1-22](#r1-22) | Ortsidentität, Spielerhoheit, PULSE und G2/G3 .264–.270 (inkl. Claude-Gegenreviews und Architekturdiskussion) | **C** | 70 | 0,51 | archiv/abnahmen/264_270_ortsidentitaet_pulse_szene/ (DISKUSSION nach archiv/forschung/e2_251_bis_289/) |
| [R1-23](#r1-23) | UI-Ausgangsanalyse, UI-01-Prototyp (Layout A/B, Screens .270) und Masterplan-Werkzeuge | **C** | 78 | 6,23 | archiv/forschung/e2_251_bis_289/ui_271_275/ (gemeinsam mit AVERETH_UI01_\*, UI-Masterplan) |
| [R1-24](#r1-24) | UI E0–E10: Meilensteinabnahmen M1–M5 und Gesamtabnahme .271–.275 | **C** | 37 | 2,59 | archiv/abnahmen/ui_271_275/ |
| [R1-25](#r1-25) | Fable/Opus-Gegenreview des UI-Masterplans .275 (Bericht, Soll-Ist-Matrix, Ergebnisse, Bilder, Leitproben) | **C** | 90 | 4,85 | archiv/abnahmen/ui_271_275/gegenreview_275/ |
| [R1-26](#r1-26) | Agenten-Probeskripte und Rohausgaben des Gegenreviews .275 | **D2** | 1.559 | 8,09 | ENTFERNEN |
| [R1-27](#r1-27) | Ausgeschriebene git-Diffs zwischen Builds .269–.282 | **D1** | 22 | 5,92 | ENTFERNEN |
| [R1-28](#r1-28) | Belegordner der Abnahmen .276–.283 (READMEs, Host-Notizen, Kontextmessungen, Screenshots, Proben) | **C** | 95 | 1,95 | archiv/abnahmen/276_283/ (je Build neben dem zugehörigen Bericht) |
| [R1-29](#r1-29) | Belege Repository-Konsolidierung 02.12.2026 (Branchinventur, Cleanup-Protokoll, Testinventar) | **C** | 11 | 0,30 | archiv/forschung/e2_251_bis_289/repository_konsolidierung_1202/ (neben AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) |
| [R1-30](#r1-30) | Logisches Forschungsarchiv-Index und Pflegeprotokoll vor User17 | **E** | 2 | 0,02 | archiv/README.md (neu erzeugter Gesamtindex mit Abschnitt „Pflegehistorie/Pfadabhängigkeiten“) |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="r1-01"></a>

**R1-01 · E-Rang-Fachentscheidungen (.263, weiterhin verbindlich)** · A

- Pfade: `recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md`
- Begründung: Kurze verbindliche Regeln für die spielbare E-Stufe (Populationen, XP, Gilde, Markt, Lernen). Der Kanon (§E/XP), 07, recherche/README und das Archiv verweisen auf die Datei als "weiterhin verbindlich". Sie wird für das Thema E-Spielgefühl und Wirtschaft in der Roadmap aktiv gebraucht.
- Verlinkt von: 02_DESIGN_KANON.md (3 Stellen), 07_ROADMAP_NACH_10B_ENTWURF.md, recherche/README.md, recherche/archiv/README.md, patch_plans_10b/README.md, ideenregister/register.json
- Kanon/Register: teilweise: Kanon Z.226 fasst XP zusammen und verlinkt den Rest; register.json 8 Verweise (PROG-01/02 u. a.)
- **Frage:** Sollen die E-Fachentscheidungen (4 KB) eigenständig in bibliothek/progression_raenge/ bleiben oder vollständig in 02_DESIGN_KANON übernommen werden, sodass die Datei nur noch Historie ist?

<a id="r1-02"></a>

**R1-02 · Monsterökologie, Sapienz, Signaturen (Analyse und Auftrag, .109)** · B

- Pfade: `recherche/MONSTERDESIGN_ANALYSE_20261028.md`<br>`recherche/ANALYSEAUFTRAG_MONSTERDESIGN_20261028.md`
- Begründung: Quelle RMON für WELT-08 (teilweise), KAMPF-04 und MON-05 (nicht umgesetzt). MON-05 steht noch "zur Entscheidung". Pakete A/B/C und die externen Designvergleiche (PF2e, Monster Hunter, Nemesis) sind für die künftige NPC- und Kampf-KI weiter relevant. Den kurzen Auftrag kann man als Anhang beilegen.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json (quellen.RMON), AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md
- Kanon/Register: nein (Kanon); register ja: WELT-08, KAMPF-04, MON-05, ENT-22 (Quelle RMON, commit-gepinnt)

<a id="r1-03"></a>

**R1-03 · Ausrüstung, Progression und Kampfbalance .195** · B

- Pfade: `recherche/AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195_2026-11-15.md`
- Begründung: Empirische Gear-, Derived-Werte- und Kampfsimulationen mit drei unbeschlossenen Varianten. Die Zahlen sind historisch (.195), Methodik und Befunde (F→E-Waffensprung, Schildupgrade, Bossfund vs. Handelsgut) sind aber Grundlage für Ausrüstung und Handwerk. Die neuere AVERETH_AUSRUESTUNGSFORSCHUNG (.302) zitiert die Datei nicht, sie ist also nicht abgelöst.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json (quellen.R195)
- Kanon/Register: nein (Kanon); register: Quelle R195 für ENT-33

<a id="r1-04"></a>

**R1-04 · RPG-Vergleich Haupt-/Nebenaktion und Balance (.208)** · B

- Pfade: `recherche/AVERETH_208_MAJOR_MINOR_RPG_VERGLEICH_BALANCE_2026-11-24.md`
- Begründung: Externer Systemvergleich zu Aktionsökonomie und Balance. Das Major/Minor-System selbst ist umgesetzt und Kanon. Offen sind noch die Balance-Prüfpunkte KAMPF-11 (Sidestep-Dominanz, Solo-Aktionsverhältnis), die für Kampf-KI und Gruppenkampf relevant bleiben.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: teilweise: Major/Minor in Kanon Z.241; register KAMPF-11 (vorgeschlagen), Quelle R208MM

<a id="r1-05"></a>

**R1-05 · AI-RPG-Vergleichsrecherche (GPT/Claude, 28.10.)** · B

- Pfade: `recherche/AI_RPG_RECHERCHE_20261028.md`
- Begründung: Konsolidierter Vergleich externer LLM-RPG-Projekte (Tapestria, Friends & Fables, RPGBench …) mit Designrichtungen. Fraktionsuhren, Bogen-Gedächtnis, Summons und Skills als Weltoperationen sind im Register größtenteils noch offen oder zurückgestellt.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json, 04 §7a (Kurzfassung), AVERETH_276_FORSCHUNG_B/C/H
- Kanon/Register: register ja: WELT-04/05/06, NPC-10, KAMPF-05, PROG-05, PROZ-01 u. a. (11 Verweise)

<a id="r1-06"></a>

**R1-06 · E-bis-S-Balance, Weltmodell und Simulatoren (.261/.262)** · B

- Pfade: `recherche/AVERETH_261_E_BIS_S_BALANCE_WELTMODELL_CLAUDE.md`<br>`recherche/AVERETH_261_E_BIS_S_SPIELDESIGN_BALANCE_WELT_FACHGRUNDLAGE_GPT.md`<br>`recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md`<br>`recherche/claude_261_e_bis_s/**`<br>`recherche/claude_262_e_balance/**`
- Begründung: Kernquellen für die höheren Ränge D–S: Kopplungsmodell Level/Gegner/Gruppe/Party, XP-Varianten, Ausrüstung langfristig, Wirtschaft, Weltmodell. Dazu gehören die reproduzierbaren Simulationsskripte und Ergebnisse. Nur der E-Teil ist entschieden (263). Forschung J (D–S) zitiert die Dateien nicht. Die Werkzeugordner sind Messbelege der Berichte und gehören dazu.
- Verlinkt von: recherche/archiv/README.md (Abschnitt Rankfundament), AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md, ideenregister/register.json, AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN
- Kanon/Register: teilweise: E-Teil über 263-Fachentscheidungen im Kanon; register R261CL, R262 (UI-25/26, UI-I5)

<a id="r1-07"></a>

**R1-07 · LLM-Kontext-, Cache- und Wartezeitforschung .203/.204** · E

- Pfade: `recherche/FORSCHUNGSBERICHT_AVERETH_203_LLM_KONTEXT_SPIELQUALITAET_PERFORMANCE_2026-11-19.md`<br>`recherche/LLM_KONTEXT_ST_RPG_PERFORMANCE_FORSCHUNGSSTAND_2026-11-19.md`<br>`recherche/AVERETH_203_VERTIEFTE_OPTIMIERUNGSRECHERCHE_2026-11-19.md`<br>`recherche/AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md`<br>`recherche/USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md`
- Begründung: Vier am selben Tag entstandene, sich überlappende und gegenseitig kommentierende Forschungsberichte, dazu die Tokenstudie T7. Sie behandeln Promptreihenfolge, Präfix-Cache, Streaming, Board-Reparatur und Extractor-Wartezeit. Ein Teil ist umgesetzt (Streaming auf A0 .302) oder in Forschung F, .283 und der Kontext/Modellarchitektur fortgeführt. Die übrigen Erkenntnisse (Präfixstabilität, Zeit bis zum spielbaren Zug, TECH-05/06) gehören in eine gemeinsame Kurzfassung.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json, AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md, AVERETH_276_FORSCHUNG_H
- Kanon/Register: register teilweise: TECH-01, TECH-05, TECH-06 (Quellen R203, T7)

<a id="r1-08"></a>

**R1-08 · Architekturaudits 10B bis Redesign .200** · C

- Pfade: `recherche/ARCHITEKTUR_AUDIT_10B_FABLE.md`<br>`recherche/ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md`<br>`recherche/ARCHITEKTUR_AUDIT_REDESIGN_ENTSCHEIDUNG_2026-11-16.md`<br>`recherche/ARCHITEKTUR_NEUBEWERTUNG_LLM_SPIELLEITER_ENGINE_2026-11-16.md`<br>`recherche/ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md`<br>`recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md`
- Begründung: Abgelöste Architekturvarianten (B/C1, GM-Alpha, Redesign-Entscheidung .200). Spätere Architekturtransformation, Pfad C und Gesamtarchitektur .298 haben sie ersetzt. Die Ideenreste (PLAN-05, TECH-16) stehen im Register und in Forschung F/H.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: register ja: RFABLE, PLAN-05, ENT-21

<a id="r1-09"></a>

**R1-09 · Fachpläne A/B/C und O1/O2 (Ort, Dungeonraum, Bewegung, 12.–14.11.)** · C

- Pfade: `recherche/FACHPLAN_A_ORTSBUCH_BEWEGUNGSPLAN_2026-11-14.md`<br>`recherche/FACHPLAN_B_DUNGEONRAUM_ARCHITEKTUR_2026-11-14.md`<br>`recherche/FACHPLAN_C_BEWEGUNGSARTEN_ERZAEHLKONTINUITAET_2026-11-14.md`<br>`recherche/FACHPLAN_O1_O2_KAUSALITAET_UND_TEILBEWEGUNG.md`<br>`recherche/GEGENREVIEW_FACHPLAENE_A_B_C_2026-11-14_GPT.md`
- Begründung: Historische Fachpläne ohne Freigabe. Ort, Reise und Szene wurden über G2/G3, .285/.286 und Pfad C anders gelöst. Forschung H hat die Restideen (FA–FC, O12) ins Register übernommen.
- Verlinkt von: recherche/archiv/README.md, ORT_REISE_UMGEBUNG_ARCHITEKTUR_GRUNDANALYSE, AVERETH_276_FORSCHUNG_H_\*/rohsichtung
- Kanon/Register: register: Restideen über Forschung H (D_FORSCHUNGSBERICHTE_RESTIDEEN)

<a id="r1-10"></a>

**R1-10 · Orts-/Reise-Grundanalyse und ST-Smoke-Review (14.11.)** · C

- Pfade: `recherche/ORT_REISE_UMGEBUNG_ARCHITEKTUR_GRUNDANALYSE_2026-11-14.md`<br>`recherche/ORT_REISE_UMGEBUNG_GPT_GEGENREVIEW_2026-11-14.md`<br>`recherche/REVIEW_ST_SMOKE_SANDBOX_2026-11-14_GPT.md`
- Begründung: Ausgangsstudie zu den Fachplänen A/B/C mit GPT-Gegenreview, dazu ein Review der damaligen ST-Smoke-Infrastruktur (.186). Durch die spätere Reisearchitektur bzw. Testarchitektur 2.0 abgelöst.
- Verlinkt von: recherche/archiv/README.md
- Kanon/Register: nicht nötig (historisch)

<a id="r1-11"></a>

**R1-11 · NPC-Kontinuität, PULSE×NPC, Payment-Tiefenanalyse (.168–.183)** · C

- Pfade: `recherche/NPC_KONTINUITAET_ANALYSE_20261104.md`<br>`recherche/NPC_E2_E3_ISTANALYSE_20261108.md`<br>`recherche/NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md`<br>`recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md`<br>`recherche/PAYMENT_TIEFENANALYSE_183.md`<br>`recherche/PAYMENT_TIEFENANALYSE_183_GPT_GEGENREVIEW.md`<br>`recherche/npc_e2_e3_probes/**`
- Begründung: Frühe Ursachenanalysen. Forschung B (Welt/PULSE) und C (NPC-Tiefe) .276 zitieren sie und haben sie aufgegriffen; Payment ist durch die Handelsarchitektur .301 abgelöst. Offene Ideen (NPC-04/07/10/12, WELT-12/18, HANDEL-07, ENT-35) stehen mit commit-gepinnten Quellen im Register.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json, AVERETH_276_FORSCHUNG_B/C/H, AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md, patch_plans_10b/NPC_E2_E3_FACHPLAN.md
- Kanon/Register: register ja: RNPCK, RPULSENPC, HANDEL-07, ENT-35

<a id="r1-12"></a>

**R1-12 · Performancezyklen und Handels-A/B .203 (Berichte, GPT-Gegenreviews, Messwerkzeuge)** · C

- Pfade: `recherche/AVERETH_203_B1_GILDENBOARD_EINZELSLOT_2026-11-19.md`<br>`recherche/AVERETH_203_FEATHERLESS_CACHE_ZYKLUS2_2026-11-19.md`<br>`recherche/AVERETH_203_HANDEL_SCHLUSSABNAHME_2026-11-20.md`<br>`recherche/AVERETH_203_NATUERLICHER_FEATHERLESS_AB_2026-11-19.md`<br>`recherche/AVERETH_203_OPENROUTER_HANDEL_AB_2026-11-20.md`<br>`recherche/AVERETH_203_OPENROUTER_HANDEL_AB_ABSCHLUSS_2026-11-20.md`<br>`recherche/AVERETH_203_OPENROUTER_HANDEL_NEUSTART_2026-11-20.md`<br>`recherche/AVERETH_203_OPTIMIERUNGSSUITE_2026-11-19.md`<br>`recherche/AVERETH_203_PERFORMANCE_INTEGRATION_B1_X1_X2_2026-11-19.md`<br>`recherche/AVERETH_203_PERFORMANCE_ZYKLUS2_2026-11-19.md`<br>`recherche/AVERETH_203_PERFORMANCE_ZYKLUS3_2026-11-19.md`<br>`recherche/GEGENREVIEW_203_*.md`<br>`recherche/performance_cycle2_203/**`<br>`recherche/performance_cycle3_203/**`<br>`recherche/performance_suite_203/**`
- Begründung: Abgeschlossene Optimierungsiterationen auf .203: 11 operative Berichte, 7 GPT-Gegenreviews und kleine Messordner. Die Ergebnisse sind entschieden (Katalogkürzung, B1-Boardrepair) oder durch spätere Architekturen überholt. Die Erkenntnisse fließen in die E-Fassung KONTEXT_PERFORMANCE_GRUNDLAGEN_203 ein.
- Verlinkt von: recherche/archiv/README.md (18 Verweise), gegenseitige Verweise innerhalb der Serie
- Kanon/Register: nicht nötig; register: TECH-01 (teilweise)

<a id="r1-13"></a>

**R1-13 · Rohdaten automatisierter Featherless-/OpenRouter-Läufe .203** · C

- Pfade: `recherche/performance_natural_ab_203/**`<br>`recherche/openrouter_handel_203/**`
- Begründung: Laufdaten-Tarballs (≈9,7 MB) und Kennzahlen automatisierter A/B-Läufe eines alten Builds. Es sind Messbelege der 203-Berichte und keine persönlichen Usertests. Sie gehören ins Testlaufarchiv; Entfernen wäre vertretbar, weil die Kennzahlen-JSONs die Auswertung tragen.
- Verlinkt von: AVERETH_203_NATUERLICHER_FEATHERLESS_AB, AVERETH_203_OPENROUTER_HANDEL_AB\*, GEGENREVIEW_203_\*
- Kanon/Register: nicht nötig

<a id="r1-14"></a>

**R1-14 · HUD-, Handels- und Kampfaktions-Abnahmen .202–.209 (User05/07/08)** · C

- Pfade: `recherche/GEGENREVIEW_USER05_ACTION_HUD_202_FIX_QOL_2026-11-18.md`<br>`recherche/USER07_204_ABNAHME_MESSWERTE.json`<br>`recherche/USER07_204_C_KORREKTUR_ABNAHME.md`<br>`recherche/USER07_204_PATCHABNAHME_A_B_C.md`<br>`recherche/USER08_206_DUNGEON_BOARD_ABNAHME.md`<br>`recherche/USER08_HUD_HANDEL_UND_STRUKTURIERTE_SPIELERAKTIONEN.md`<br>`recherche/GEGENREVIEW_USER08_HUD_HANDEL_GPT_2026-11-23.md`<br>`recherche/ABNAHME_207_HANDELS_HUD.md`<br>`recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md`<br>`recherche/ABNAHME_209_KOMPAKTES_AKTIONS_HUD.md`<br>`recherche/GEGENREVIEW_209_KAMPF_HUD_CODEX.md`<br>`recherche/handel_hud_207/**`<br>`recherche/kampf_hud_209/**`<br>`recherche/abnahme_208/**`
- Begründung: Technische Abnahmen, Fachplan und Gegenreviews der alten HUD-Generation. Die UI wurde über .271–.275, Labor und Spielbühne .290+ vollständig neu gebaut. Die USER\*-Dateien sind Codex-/GPT-Auswertungen, keine Usertest-Originale (die liegen in testrun_10b/). Der Kanon verweist nur bei ABNAHME_208 auf die Quelle.
- Verlinkt von: 02_DESIGN_KANON.md (ABNAHME_208), recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: teilweise: Kanon verlinkt ABNAHME_208; register 3 Verweise (UI-07 u. a.)

<a id="r1-15"></a>

**R1-15 · User11 .208: Narrator-Trust B/C, Bewegungs-Firewall, Major/Minor-Gegenvergleich** · C

- Pfade: `recherche/USER11_208_ENTSCHEIDUNG.md`<br>`recherche/USER11_208_FIREWALLVERGLEICH.md`<br>`recherche/USER11_208_GPT_GEGENREVIEW_TRUST_MAJOR_MINOR_2026-11-24.md`<br>`recherche/CODEX_MAJOR_MINOR_USER11_208.md`<br>`recherche/user11_trust_208/**`<br>`recherche/user11_natural_tools/**`<br>`recherche/user11_balance_208/**`
- Begründung: Entscheidungsvorlage, Varianten- und Gegenproben samt Werkzeugen und Replays. Die Empfehlung (strenge Ortsregel, kompakteres Kampf-HUD) wurde in .209/.210 umgesetzt und später durch Pfad C/Reisearchitektur überholt. Eine Nutzerentscheidung enthält die Gruppe nicht; die Datei heißt nur "Entscheidung", ist aber eine Codex-Empfehlung.
- Verlinkt von: recherche/archiv/README.md
- Kanon/Register: teilweise: Major/Minor im Kanon; Restideen über Forschung H (U11E)

<a id="r1-16"></a>

**R1-16 · Spielkontinuität und Langzeittests .209–.213** · C

- Pfade: `recherche/AVERETH_210_GPT_GEGENREVIEW_SPIELFLUSS_KONTINUITAET_2026-11-24.md`<br>`recherche/AVERETH_210_KONTINUITAET.md`<br>`recherche/AVERETH_211_GPT_GEGENREVIEW_NATUERLICHER_LANGZEITTEST_2026-11-24.md`<br>`recherche/AVERETH_211_GPT_GEGENREVIEW_OFFLINE_2026-11-24.md`<br>`recherche/AVERETH_211_NATUERLICHER_LANGZEITVERGLEICH.md`<br>`recherche/AVERETH_211_SPIELKONTINUITAET_OFFLINE.md`<br>`recherche/AVERETH_212_FACH_UND_ABNAHME.md`<br>`recherche/AVERETH_213_GPT_KONTROLLREVIEW.md`<br>`recherche/kontinuitaet_209_naturtest/**`<br>`recherche/kontinuitaet_210/**`<br>`recherche/kontinuitaet_211/**`<br>`recherche/langzeittest_211/**`
- Begründung: Abgeschlossene Fach-/Abnahmeberichte mit GPT-Gegenreviews, dazu Replays, Kosten- und Messdaten (inkl. .gz) zu Besitz, Reise und Szenenkontinuität. Die Inhalte sind umgesetzt oder durch spätere Kontinuitätsarbeit überholt.
- Verlinkt von: recherche/archiv/README.md (8)
- Kanon/Register: nicht nötig

<a id="r1-17"></a>

**R1-17 · Abnahmen .214–.221 (Kapitulation, Extractor, Party, User15, Reisezeit, Szene/Rast)** · C

- Pfade: `recherche/AVERETH_214_SURRENDER_COMBAT_NEGOTIATION.md`<br>`recherche/AVERETH_215_KAPITULATION_AUTORISIERUNG.md`<br>`recherche/AVERETH_216_EXTRACTOR_NORMALISIERUNG.md`<br>`recherche/abnahme_216_extractor.mjs`<br>`recherche/AVERETH_217_PARTY_SYSTEM.md`<br>`recherche/AVERETH_218_PARTY_GEGENREVIEW.md`<br>`recherche/AVERETH_219_USER15_FACH_UND_ABNAHME.md`<br>`recherche/AVERETH_220_REISEZEIT_UND_MITREISENDE.md`<br>`recherche/AVERETH_221_SZENE_WAHRNEHMUNG_ERINNERUNG_UND_RAST.md`
- Begründung: Technische Fach- und Abnahmeberichte abgeschlossener Builds. Der Kanon verweist auf 217, 219 (User15-D1 verbindlich, D2 verworfen) und 221 als Quelle. Die Regeln selbst stehen im Kanon, deshalb Archiv mit Linkanpassung.
- Verlinkt von: 02_DESIGN_KANON.md (217, 219, 221), recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: ja: User15-D1/D2, Party-Grundregeln, Rast im Kanon; register 214/215

<a id="r1-18"></a>

**R1-18 · Spieltestserie .222–.251, Party-Organisation, Ortssteuerung** · C

- Pfade: `recherche/AVERETH_222_235_OPENROUTER_SPIELTESTSERIE.md`<br>`recherche/AVERETH_235_PARTY_GEGENREVIEW_UND_ENTSCHEIDUNGSVORLAGE.md`<br>`recherche/AVERETH_236_PARTY_UND_EXPLORATIVE_SPIELTESTS.md`<br>`recherche/AVERETH_245_ORTSSTEUERUNG_UND_SPIELTESTS.md`<br>`recherche/openrouter_party_222/**`<br>`recherche/party_236/**`<br>`recherche/ortssteuerung_245/**`
- Begründung: Berichte zu abgeschlossenen Builds samt Mess-/Replaydaten automatisierter Serien. Der Kanon verweist für Sichtkontakt, Party und Ortssteuerung auf 222_235, 236 und 245 als Quelle; die Regeln sind dort übernommen.
- Verlinkt von: 02_DESIGN_KANON.md (222_235, 236, 245), recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: ja (Kanon-Regeln mit Quellverweis); register 245 (3 Verweise)

<a id="r1-19"></a>

**R1-19 · Validierungsarchitektur „Claim + State“ .251–.260** · C

- Pfade: `recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md`<br>`recherche/AVERETH_251_GPT_GEGENREVIEW_CLAUDE_VALIDIERUNGSARCHITEKTUR.md`<br>`recherche/AVERETH_251_VALIDIERUNGSARCHITEKTUR_DISKUSSION_2026-11-27.md`<br>`recherche/AVERETH_252_CODEX_AUFTRAG_VALIDIERUNGSVEREINFACHUNG.md`<br>`recherche/AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md`<br>`recherche/claude_251_analyse/**`
- Begründung: Diskussion, Analyse, Gegenreview, Auftrag und Abnahme einer umgesetzten, inzwischen durch Architekturtransformation und Pfad C abgelösten Validierungsvariante. Die Ausschlüsse (ENT-21) und Reste (PLAN-05) stehen im Register.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: register ja: R251, ENT-21, PLAN-05

<a id="r1-20"></a>

**R1-20 · Gesamtarchitektur, Effizienz und Beta-Reife .261** · C

- Pfade: `recherche/AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md`<br>`recherche/AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW_UND_NAECHSTE_SCHRITTE.md`<br>`recherche/claude_261_analyse/**`<br>`recherche/claude_261_gegenreview/**`
- Begründung: Architektur-/Latenzanalyse mit Auswertungsskripten. Gesamtarchitektur .298, Forschung F (.277) und Codekonsolidierung .304 haben sie fortgeführt und abgelöst. Restpunkte (TECH-16, TECH-06, ENT-21) sind registriert.
- Verlinkt von: recherche/archiv/README.md, ideenregister/register.json, AVERETH_277_FORSCHUNG_F
- Kanon/Register: register ja: R261G, TECH-16

<a id="r1-21"></a>

**R1-21 · Abnahmen Extractor-Recovery, Rangfundament und E-Rang .261–.263** · C

- Pfade: `recherche/AVERETH_261_EXTRACTOR_RECOVERY_ABNAHME.md`<br>`recherche/AVERETH_262_RANGFAEHIGES_FUNDAMENT_ABNAHME.md`<br>`recherche/AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md`<br>`recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md`<br>`recherche/abnahme_262/**`<br>`recherche/avereth_263_abnahme/**`
- Begründung: Technische Abnahmen und GPT-GO abgeschlossener Builds mit kleinen Messdaten. Die gültigen Regeln stehen im Kanon bzw. in den E-Fachentscheidungen (A).
- Verlinkt von: recherche/archiv/README.md, AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md, AVERETH_261_E_BIS_S_\*, ideenregister/register.json
- Kanon/Register: ja über 263-Fachentscheidungen/Kanon

<a id="r1-22"></a>

**R1-22 · Ortsidentität, Spielerhoheit, PULSE und G2/G3 .264–.270 (inkl. Claude-Gegenreviews und Architekturdiskussion)** · C

- Pfade: `recherche/AVERETH_264_ORTSIDENTITAET_USER17_KONSOLIDIERUNG_ABNAHME.md`<br>`recherche/AVERETH_265_NARRATOR_CONTRACT_AB_VERGLEICH.md`<br>`recherche/AVERETH_265_SPIELERHOHEIT_UND_REISEFLUSS.md`<br>`recherche/AVERETH_266_USER18_PARTY_SPIELFLUSS_ABNAHME.md`<br>`recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md`<br>`recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md`<br>`recherche/AVERETH_268_NATUERLICHER_AB_VERGLEICH.md`<br>`recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md`<br>`recherche/AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md`<br>`recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md`<br>`recherche/claude_user17_263/**`<br>`recherche/claude_user18_265/**`<br>`recherche/claude_user18_266/**`<br>`recherche/g23_szenenautoritaet/**`<br>`recherche/phase1_planner/**`<br>`recherche/abnahme_266/**`<br>`recherche/abnahme_267/**`<br>`recherche/abnahme_269/**`<br>`recherche/abnahme_270/st_*.log`
- Begründung: Abnahmen und Gegenreviews abgeschlossener Builds mit Replay-/Probeskripten. Die DISKUSSION enthält die Nutzerentscheidung „Architektur A bleibt, Engine bucht nicht zuerst“; sie ist als ENT-24 im Register gesichert. PULSE-Zählweise .269 steht als ENT-47 im Register. Prototyp-/Analysediffs in g23 und claude_user17/18 sind keine Branch-Commits und bleiben im Archiv.
- Verlinkt von: 02_DESIGN_KANON.md (269), recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: ja: ENT-24 (DISKUSSION), ENT-47 (.269), Kanon verlinkt 269; register 7 Verweise

<a id="r1-23"></a>

**R1-23 · UI-Ausgangsanalyse, UI-01-Prototyp (Layout A/B, Screens .270) und Masterplan-Werkzeuge** · C

- Pfade: `recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md`<br>`recherche/ui01_design/**`<br>`recherche/ui_masterplan/**`
- Begründung: Historische Vorstufe des UI-Ausbaus .271–.275. Labor, Experimente I–IV und Spielbühne .290+ haben ihn abgelöst. Der Prototyp ist laut README nicht Umsetzungsvorgabe, Layout B ist nach D1 entfallen. Die Nutzerentscheidung TTS abgelehnt (29.11.) ist als ENT-17 registriert. Die Screens (50 JPG) sind keine freigegebenen kreativen Assets, deshalb nicht medien/; der Prototyp-Diff ist lokal und nicht auf einem Branch, deshalb bleibt er.
- Verlinkt von: recherche/archiv/README.md (UI-Ausbau), AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md, AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md
- Kanon/Register: register ja: RSTUI, ENT-17, UI-07

<a id="r1-24"></a>

**R1-24 · UI E0–E10: Meilensteinabnahmen M1–M5 und Gesamtabnahme .271–.275** · C

- Pfade: `recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_275_GPT_GESAMTREVIEW_PAKET.md`<br>`recherche/abnahme_271/**`<br>`recherche/abnahme_272/**`<br>`recherche/abnahme_273/**`<br>`recherche/abnahme_274/**`<br>`recherche/abnahme_275/** (jeweils ohne diff_*.diff)`
- Begründung: Abgeschlossene Umsetzungsetappe; .276 hat sie als Teststand abgelöst. Die enthaltenen Nutzerentscheidungen D1–D11/F1–F12 und Regeln (D9 Fallen, F2 Systemaktionen) stehen im Kanon. Berichte und Abnahme-Screenshots bleiben als Archivbelege; die Build-Diffs sind in D erfasst.
- Verlinkt von: 02_DESIGN_KANON.md (Gesamtabnahme .275, abnahme_271, abnahme_273), 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/archiv/README.md, ideenregister/register.json
- Kanon/Register: ja: Kanon Z.272/367/369/375 (D9, F2, Masterplan), register 3 Verweise

<a id="r1-25"></a>

**R1-25 · Fable/Opus-Gegenreview des UI-Masterplans .275 (Bericht, Soll-Ist-Matrix, Ergebnisse, Bilder, Leitproben)** · C

- Pfade: `recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md`<br>`recherche/gegenreview_275/README.md`<br>`recherche/gegenreview_275/BRIEFING.md`<br>`recherche/gegenreview_275/BRIEFING_R2.md`<br>`recherche/gegenreview_275/SOLL_IST_MATRIX.md`<br>`recherche/gegenreview_275/ergebnisse/**`<br>`recherche/gegenreview_275/bilder/**`<br>`recherche/gegenreview_275/proben/lead/**`
- Begründung: Unabhängige Gesamtprüfung (430 Anforderungen), die Forschung A begründet. Bericht, Matrix, strukturierte Agentenergebnisse (mit Datei:Zeile und Ausgaben), Bildschirmfotos und die im Bericht zitierten Leitproben bilden den nachvollziehbaren Beleg. gegenreview_275 ist kein Code-Snapshot: kein Produkt-src, nur Probe-/Testskripte und Ausgaben.
- Verlinkt von: 02_DESIGN_KANON.md, recherche/archiv/README.md (UI-Ausbau, Forschung A), recherche/MEDIENINDEX.md (Archivpflege), recherche/AVERETH_TESTKONSOLIDIERUNG/01_BESTAND_UND_PROFILE.md, ideenregister/register.json
- Kanon/Register: teilweise: Kanon verweist auf den Bericht; register 3 Verweise (Forschung A)

<a id="r1-26"></a>

**R1-26 · Agenten-Probeskripte und Rohausgaben des Gegenreviews .275** · D2

- Pfade: `recherche/gegenreview_275/proben/** außer recherche/gegenreview_275/proben/lead/**`
- Begründung: 1.559 kleine Probeskripte (mjs/js/py/sh), Logs und Textausgaben von etwa 40 Prüfagenten gegen .270/.275. Der Bericht, die Matrix und ergebnisse/\*.json halten die Befunde samt Befehlen und Ausgaben fest. Die Proben sind gegen gepinnte Commits erneut ausführbar und enthalten Duplikate (Harness-Dateien bis viermal identisch). Die Git-Historie bewahrt sie; der Bericht sollte auf einen Permalink zeigen.
- Verlinkt von: AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md (§Belege, proben/&lt;agent>/), gegenreview_275/README.md, recherche/MEDIENINDEX.md
- Kanon/Register: nicht nötig
- **Frage:** Dürfen die Agentenproben des .275-Gegenreviews (1.559 Dateien, 8 MB) aus dem Baum entfernt und durch einen Commit-Permalink ersetzt werden, oder sollen sie als Messbeleg im Archiv bleiben?

<a id="r1-27"></a>

**R1-27 · Ausgeschriebene git-Diffs zwischen Builds .269–.282** · D1

- Pfade: `recherche/abnahme_2[78][0-9]/diff_*.diff (konkret: abnahme_270/diff_269_270.diff, abnahme_271..275/diff_*.diff inkl. diff_review_fixes.diff, abnahme_276..282/diff_*_produkt.diff, diff_*_tests_werkzeuge.diff, abnahme_279/diff_279_gpt279_*.diff)`
- Begründung: 22 reine `git diff <sha> <sha>`-Ausgaben (laut den Beleg-READMEs) zwischen Produkt- bzw. Branch-Commits. Mit den Commits vollständig rekonstruierbar; allein abnahme_281 hat 2,5 MB. Kein eigener Erkenntniswert, sofern die Commits erreichbar bleiben. In den READMEs/Berichten sollte man sie durch GitHub-Compare-Links ersetzen.
- Verlinkt von: abnahme_271..275/M\*_ABNAHME_\*.md, abnahme_276..282/README.md, AVERETH_270_G2G3_SZENENAUTORITAET_ABNAHME.md, AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md, AVERETH_275_GPT_GESAMTREVIEW_PAKET.md, AVERETH_276..279_\*_ABNAHME_UND_INSTALLATION.md, gegenreview_275/BRIEFING.md
- Kanon/Register: nicht nötig

<a id="r1-28"></a>

**R1-28 · Belegordner der Abnahmen .276–.283 (READMEs, Host-Notizen, Kontextmessungen, Screenshots, Proben)** · C

- Pfade: `recherche/abnahme_276/**`<br>`recherche/abnahme_277/**`<br>`recherche/abnahme_278/**`<br>`recherche/abnahme_279/**`<br>`recherche/abnahme_280/**`<br>`recherche/abnahme_281/**`<br>`recherche/abnahme_282/**`<br>`recherche/abnahme_283/** (jeweils ohne diff_*.diff)`
- Begründung: Belege zu Abnahmeberichten AVERETH_276–283, die in einem anderen Teilbestand liegen: Beleg-READMEs, Host-/Kontextmessungen (JSON), Screenshots, Simulationsdaten .279 und Probenpaare .280. Sie gehören jeweils neben ihren archivierten Bericht.
- Verlinkt von: recherche/archiv/README.md (Konsolidierung .276–.284), AVERETH_276..283_\*_ABNAHME_UND_INSTALLATION.md
- Kanon/Register: nicht nötig

<a id="r1-29"></a>

**R1-29 · Belege Repository-Konsolidierung 02.12.2026 (Branchinventur, Cleanup-Protokoll, Testinventar)** · C

- Pfade: `recherche/konsolidierung_20261202/**`
- Begründung: Einmaliger Konsolidierungslauf. Er enthält das unveränderte Nutzerprotokoll des Branch-Cleanups mit SHA-256 und die Liste der Archiv-Tags. Für die Nachvollziehbarkeit gelöschter Branches und damit für die D-Einstufung der Diffs wichtig; deshalb archivieren, nicht löschen.
- Verlinkt von: 05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md, AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md
- Kanon/Register: nicht nötig

<a id="r1-30"></a>

**R1-30 · Logisches Forschungsarchiv-Index und Pflegeprotokoll vor User17** · E

- Pfade: `recherche/archiv/README.md`<br>`recherche/archiv/DOKUMENTATIONSPFLEGE_VOR_USER17_20261128.md`
- Begründung: Der README ist der heutige „in-place“-Archivindex für fast alle Dateien dieses Teilbestands. Beim physischen Verschieben wird er zum Index von archiv/ und muss neu erzeugt werden. Das Pflegeprotokoll enthält eine wichtige Warnung: build_modern.py auf .263 erwartet die 27.11.-Runpfade, deshalb wurde damals bewusst nicht verschoben. Die Warnung gehört als Pflegehinweis in den neuen Index.
- Verlinkt von: recherche/README.md (Historische Etappen), 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, patch_plans_10b/README.md
- Kanon/Register: nicht nötig

## R2 · `recherche/`: thematische Einzelberichte .276–.305, Diskussionen, Indizes

121 Dateien · 5,5 MiB · B 29 · C 89 · E 3

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [R2-01](#r2-01) | Forschungs- und Abnahmeindex (recherche/README) | **E** | 1 | 0,01 | KERN-naher Einstieg: neu als bibliothek/README.md (Themenindex je bibliothek/&lt;thema>/ mit Status-Spalte und Register-IDs), dazu archiv/README.md (zusammengeführt mit recherche/archiv/README.md, nach Epochen e1/e2/e3, abnahmen, testlaeufe, fachplaene) und medien/README.md. Den Abschnitt „Aktuelle Entwicklungsgrundlage“ ersatzlos streichen und nur auf 03 verweisen. |
| [R2-02](#r2-02) | Medien- und Sichtungsindex | **E** | 1 | 0,01 | medien/README.md (neu: je medien/&lt;thema>/ eine Zeile mit Originalpaket-SHA, Galerie, Freigabestatus; ST-Pakete getrennt unter archiv/pakete/ bzw. nur noch als Commit-Verweis). Den Abschnitt „Archivpflege und Umfang“ in archiv/README.md oder 01 übernehmen. |
| [R2-03](#r2-03) | Nutzer-GPT-Diskussion Feldschlachten / skalierbare Kampfbühnen | **B** | 1 | 0,00 | bibliothek/kampf_npc_ki/ |
| [R2-04](#r2-04) | Nutzer-GPT-Diskussion Welt-PULSE, Politik und Gerüchte | **B** | 1 | 0,00 | bibliothek/welt_atlas_politik/ |
| [R2-05](#r2-05) | Nutzer-GPT-Diskussion Welterweiterung, Quests und Weltkarte | **B** | 1 | 0,01 | bibliothek/quests_dungeons/ |
| [R2-06](#r2-06) | Nutzer-GPT-Feedback Handelsvereinfachung (Routinehandel) | **C** | 1 | 0,01 | archiv/forschung/e3_290_bis_305/handel/ (alternativ neben AVERETH_HANDELSARCHITEKTUR in bibliothek/wirtschaft_handel/, falls dieser Ordner dort landet) |
| [R2-07](#r2-07) | Forschung B + Nutzerentscheidungen U1ff. + Fachplan B (Lebendige Welt/PULSE) | **B** | 3 | 0,14 | bibliothek/welt_atlas_politik/ |
| [R2-08](#r2-08) | Forschung C + Nutzerentscheidungen C1–C12 + Fachplan C (NPC/Beziehungen/Begleiter) | **B** | 3 | 0,18 | bibliothek/npc_beziehungen/ |
| [R2-09](#r2-09) | Forschung D + Nutzerentscheidungen N1–N14 + Fachplan D (Abenteuerfamilien/Questarchitektur) | **B** | 3 | 0,16 | bibliothek/quests_dungeons/ |
| [R2-10](#r2-10) | Forschung G + Nutzerentscheidungen G1–G13 + Fachplan G (Spielvielfalt, Weltanker, Entdeckungen) | **B** | 3 | 0,15 | bibliothek/quests_dungeons/ (Weltanker und Entdeckungen gemeinsam mit D) |
| [R2-11](#r2-11) | Forschung E + Nutzerentscheidungen E + Fachplan E + Simulator V2 (Progression F–S, Dungeonbalance, Wirtschaft) | **B** | 4 | 0,20 | bibliothek/progression_raenge/ (Querverweis aus bibliothek/wirtschaft_handel/) |
| [R2-12](#r2-12) | Forschung J – Langzeitprogression D bis S | **B** | 1 | 0,07 | bibliothek/progression_raenge/ |
| [R2-13](#r2-13) | Forschung I + Fachplan I (Weltgestaltung, Geografie, Kulturen, Contentarchitektur) | **B** | 2 | 0,16 | bibliothek/welt_atlas_politik/ |
| [R2-14](#r2-14) | Forschung F + Fachplan F + Performance-Vertiefungen .283 (Langzeitstabilität, Kontext, Latenz) | **B** | 4 | 0,39 | bibliothek/llm_kontext_modelle/ (neben AVERETH_KONTEXT_MODELLARCHITEKTUR) |
| [R2-15](#r2-15) | Forschung H (drei Inventurberichte + Konsolidierung) – Ursprung des Ideenregisters | **C** | 4 | 0,17 | archiv/forschung/e2_251_bis_289/forschung_h_register/ |
| [R2-16](#r2-16) | UI/UX-Designforschung Phase I (Claude) + GPT-Review + HUD-Inspirationssammlung | **B** | 3 | 0,11 | bibliothek/ui_buehne/ |
| [R2-17](#r2-17) | UI/UX-Designforschung Phase II (Claude) + GPT-Gegenreview | **C** | 2 | 0,15 | archiv/forschung/e2_251_bis_289/ui_designforschung_phase2/ (zusammen mit dem Ordner, außer der Ordner geht nach medien/) |
| [R2-18](#r2-18) | UI-Experiment .290 – Masterauftrag UI-0–UI-9 und Abschluss | **C** | 2 | 0,04 | archiv/forschung/e3_290_bis_305/ui_experiment_290/ |
| [R2-19](#r2-19) | UI-Ausbau .271–.275: Designsystem, Masterplan E0–E11, Etappe E1, Aktionskatalog, F1–F12 | **C** | 6 | 0,17 | archiv/fachplaene/ui_271_275/ |
| [R2-20](#r2-20) | Architekturvereinfachung und Narrationsübernahme (Grundlage V4 · Pfad C, ENT-409–417) | **E** | 1 | 0,15 | KERN: §13 + §14 in 02_DESIGN_KANON.md (Architekturabschnitt) bzw. einen kurzen Kern-Anhang übernehmen; Gesamtbericht → archiv/forschung/e2_251_bis_289/architektur_287/ |
| [R2-21](#r2-21) | Architekturtransformation Pakete 1–5, Abschlussreview, Korrekturrunde 1, Kanonentwurf (experiment/287) | **C** | 7 | 0,29 | archiv/forschung/e2_251_bis_289/architektur_287/ |
| [R2-22](#r2-22) | Architektur-Naturtest K14 und Mechanik-Naturtest/Mechanikverbesserungen K17/K18 (Berichte, Fachplan, Änderungsindizes) | **C** | 10 | 0,35 | archiv/testlaeufe/naturtest_287_20261210/ (Berichte neben den openrouter-20261210-\*-Originalen bzw. im Archiv verlinkt); den Fachplan Mechanik alternativ nach archiv/fachplaene/ |
| [R2-23](#r2-23) | Nutzerorientierter Testspieler D1–D7/N1–N8, N9-Abschlusskorrektur, N10 Jagdsuche/PER | **C** | 6 | 0,24 | archiv/testlaeufe/nutzertest_287_20261211/ (bei testrun_10b/openrouter-20261211-nutzertest); N9/N10 nach archiv/abnahmen/ |
| [R2-24](#r2-24) | Reise/Ort/Szene .285–.286: zwei Architekturberichte + Kreuzreviews, Fachplan 3.1 + drei GPT-Reviews, ABC/ABC2/OPT-Läufe | **C** | 11 | 0,44 | archiv/forschung/e2_251_bis_289/reise_ort_szene_285_286/ |
| [R2-25](#r2-25) | Codex-Vertiefung Reise/Ort/Szene .287, Experimentabschluss, A/B-Vergleich K0–K3/B3, reguläre Konsolidierung | **C** | 4 | 0,28 | archiv/forschung/e2_251_bis_289/architektur_287/vergleich_k0_k3/ |
| [R2-26](#r2-26) | Ortsidentität/Szenenautorität .220–.270: User16-Vorlage, User17/18-Gegenreviews, Phase 1 Planner, G2/G3 | **C** | 6 | 0,14 | archiv/forschung/e2_251_bis_289/ortsidentitaet_264_270/ |
| [R2-27](#r2-27) | Party-System Fachplanung (.215, Entscheidungen D1–D12) und Architekturauftrag | **C** | 2 | 0,07 | archiv/fachplaene/party_215_217/ (Epoche e1_bis_250) |
| [R2-28](#r2-28) | Abnahmen und Diffreviews .276–.280 | **C** | 7 | 0,17 | archiv/abnahmen/276_280/ |
| [R2-29](#r2-29) | Fable-Codereviews .279 (Gesamt, Dungeons/Quests/Ereignisse, Wirtschaft/Gegenstände/Progression) | **C** | 3 | 0,14 | archiv/forschung/e2_251_bis_289/fable_reviews_279/ |
| [R2-30](#r2-30) | Konsolidierung .281–.283: Gesamtauftrag, Abnahmen, Restabgleich/Patchplan, IMM-Abnahme, User23-Installation | **C** | 7 | 0,33 | archiv/abnahmen/281_283/ (Gesamtauftrag und Patchplan alternativ archiv/fachplaene/) |
| [R2-31](#r2-31) | Natürliche OpenRouter-Spieltestserie .282 (OR282) | **C** | 1 | 0,09 | archiv/testlaeufe/openrouter_282_naturserie/ (neben dem Originallauf) |
| [R2-32](#r2-32) | Fachplan IMM – automatische Hintergründe, Musik, Umgebungsgeräusche | **C** | 1 | 0,10 | archiv/fachplaene/imm_283/ (Alternative: bibliothek/audiovisuell/) |
| [R2-33](#r2-33) | Abnahmen .286 (Reisekonsolidierung) und .287 (User26-Korrekturen) | **C** | 2 | 0,09 | archiv/abnahmen/286_287/ |
| [R2-34](#r2-34) | Repository-Konsolidierung und Teststrategie (02.12., .282) | **C** | 1 | 0,03 | archiv/forschung/e2_251_bis_289/repo_konsolidierung_282/ |
| [R2-35](#r2-35) | Lorebook v0.15 – Erweiterung und Optimierung der Weltlore | **C** | 1 | 0,04 | archiv/forschung/e2_251_bis_289/lorebook_v015/ |
| [R2-36](#r2-36) | User29-Verbesserungspatch .288 (Fachplan P01–P35, Umsetzung) und User30-Korrekturpatch .289 | **C** | 3 | 0,27 | archiv/fachplaene/user29_288/ (Fachplan); archiv/abnahmen/288_289/ (beide Umsetzungsberichte) |
| [R2-37](#r2-37) | P03 Kampfgeometrie – Fachplan und Umsetzung/Abnahme (.290) | **C** | 2 | 0,12 | archiv/fachplaene/p03_kampfgeometrie_290/ (Epoche e3) |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="r2-01"></a>

**R2-01 · Forschungs- und Abnahmeindex (recherche/README)** · E

- Pfade: `recherche/README.md`
- Begründung: Aktiver Hauptindex. Alle 84 Zeilen verlinken gültige Ziele, es gibt keine defekten Links. Der Index mischt aber vier Rollen: einen Kurzstatus, der 03 doppelt (Builds .298–.305), Fachquellen, historische Etappen und Medien. Fachplan B–J steht unter „Fachquellen“, die zugehörigen Forschungen B–G/I dagegen nur im Archivindex. AVERETH_KREATIVE_QUESTWELT und etwa 38 kleine Belegordner (abnahme_208/262/266…, claude_26x, performance_\*_203 usw.) sind in keinem Index erreichbar. Nach der Umstrukturierung sollte er durch drei schlanke Indizes ersetzt werden.
- Verlinkt von: README.md, 01, 02, 03, 06, 07, testrun_10b/README.md, recherche/archiv/README.md, MEDIENINDEX.md; insgesamt 471 Dateien mit dem Muster „README.md“ (viele davon lokal)
- Kanon/Register: nein (Index)

<a id="r2-02"></a>

**R2-02 · Medien- und Sichtungsindex** · E

- Pfade: `recherche/MEDIENINDEX.md`
- Begründung: Einziger Medien-Einstieg, alle Links sind gültig. Die Umfangsangaben sind veraltet: Stand main 88c96303 mit 16.594 Pfaden, heute sind es 16.637. Der Index verweist auf ST-ZIP-Pakete als „historische Pakete“, ohne sie von einzigartigen Assets zu trennen. Die Empfehlungen zur Archivpflege (Blob-Deduplikation, Belege nicht still verschieben) sind wertvoll und sollten in den künftigen Medienindex übernommen werden.
- Verlinkt von: README.md (Wurzel), 03, 06, recherche/README.md
- Kanon/Register: nein (Index)

<a id="r2-03"></a>

**R2-03 · Nutzer-GPT-Diskussion Feldschlachten / skalierbare Kampfbühnen** · B

- Pfade: `recherche/DISKUSSION_USER_GPT_FELDSCHLACHTEN_20261217.md`
- Begründung: Gesicherte Zukunftsidee des Nutzers (langfristig zurückgestellt) mit fünf Darstellungsvarianten und Leitplanken. Einziger Beleg für KAMPF-26. Steht in keinem Forschungsindex, nur im Register.
- Verlinkt von: ideenregister/register.json (KAMPF-26 belege)
- Kanon/Register: ja, Register KAMPF-26 (nicht umgesetzt, zurückgestellt); nicht im Kanon

<a id="r2-04"></a>

**R2-04 · Nutzer-GPT-Diskussion Welt-PULSE, Politik und Gerüchte** · B

- Pfade: `recherche/DISKUSSION_USER_GPT_WELTPULSE_POLITIK_20261215.md`
- Begründung: Langfristige Nutzeridee: dynamische Herrschaft, Kriege, Gerüchte, Trennung von Weltwahrheit und Spielerwissen. Einziger Beleg für WELT-34. Steht in keinem Index.
- Verlinkt von: ideenregister/register.json (WELT-34)
- Kanon/Register: ja, Register WELT-34 (nicht umgesetzt, zurückgestellt); ENT-08/ENT-66 bleiben gültig

<a id="r2-05"></a>

**R2-05 · Nutzer-GPT-Diskussion Welterweiterung, Quests und Weltkarte** · B

- Pfade: `recherche/DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md`
- Begründung: Unverbindlicher Leitfaden mit Nutzerpräferenzen: Ende der UI-Phase 1, parallele Arbeit, freieres Gildenbrett, Dungeon-Reset-Zyklus, Schwierigkeitsgrade, Weltkarte. Weltkarte und Gildenbrett F/E sind inzwischen umgesetzt (Atlas, Questforschung .296–.298). Dungeonzyklen, Schwierigkeitsvarianz und höhere Ränge sind offen. Die Datei wird im Register nicht referenziert, die Nutzerwünsche sind also nirgends maschinenlesbar gesichert.
- Verlinkt von: 07_ROADMAP_NACH_10B_ENTWURF.md, recherche/README.md, mehrere Ordner (AVERETH_QUESTFORSCHUNG, AVERETH_WELTERWEITERUNG_PHASE_1)
- Kanon/Register: nein (0 Registerverweise); teilweise indirekt über ENT-478ff. (Atlas) und die Questforschung
- **Frage:** Sollen die noch offenen Wünsche aus §2.2–2.4 (Dungeon-Reset-Zyklus, Schwierigkeitsgrade/Varianz, Abenteuer statt Besichtigung) als eigene Registereinträge (QUEST-/WELT-IDs) gesichert werden, bevor die Datei in die Bibliothek wandert?

<a id="r2-06"></a>

**R2-06 · Nutzer-GPT-Feedback Handelsvereinfachung (Routinehandel)** · C

- Pfade: `recherche/DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md`
- Begründung: Nutzerentscheidung ENT-481 (Routinehandel lokal, Sonderhandel narrativ). Über Handel .291 und die Handelsarchitektur Stufen 0–3 (.301–.304) umgesetzt, HANDEL-19 steht auf „umgesetzt“. Die offenen Preis- und Erweiterungsideen in §4/§5 sind in der Handelsarchitektur aufgegangen. Als Entscheidungsbeleg aufbewahren, aber nicht mehr aktiv.
- Verlinkt von: 03 (Zeile Handelsvereinfachung), recherche/README.md, register.json (HANDEL-19, ENT-481)
- Kanon/Register: ja: HANDEL-19 umgesetzt, ENT-481, ENT-486; Kanon „Preisautorität und lokaler Handel“

<a id="r2-07"></a>

**R2-07 · Forschung B + Nutzerentscheidungen U1ff. + Fachplan B (Lebendige Welt/PULSE)** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md`<br>`recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md`
- Begründung: Nur Paket 1 (.278 B1) und Teile über die Lebendige Welt .295 sind umgesetzt. Von 15 Registereinträgen sind 6 umgesetzt, 5 teilweise und 4 nicht umgesetzt. Die Pläne werden noch von LEBENDIGE_WELT und WELTERWEITERUNG_PHASE_1 zitiert. Die Datei mit den Nutzerentscheidungen ist ein verbindlicher Wortlautbeleg. Die Einzeldateien sind die Hauptberichte zu den gleichnamigen Ordnern AVERETH_276_FORSCHUNG_B_…/ (19 Dateien) und AVERETH_FACHPLAN_B_…/ (5) und müssen mit ihnen zusammen verschoben werden.
- Verlinkt von: recherche/README.md (Fachquellen), recherche/archiv/README.md, register.json (≈60 Belege), AVERETH_LEBENDIGE_WELT/README.md, AVERETH_WELTERWEITERUNG_PHASE_1/01_WELTGRUNDLAGEN.md, Fachpläne C/D/E/G/I
- Kanon/Register: teilweise: ENT-57–68 im Register; Kanon §8 (PULSE) nur für Umgesetztes

<a id="r2-08"></a>

**R2-08 · Forschung C + Nutzerentscheidungen C1–C12 + Fachplan C (NPC/Beziehungen/Begleiter)** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md`<br>`recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md`
- Begründung: Nur Stufe C-0 (.278) und Einzelteile sind umgesetzt. Von 21 Registereinträgen sind 6 umgesetzt, 9 teilweise und 6 nicht umgesetzt. Grundlage für spätere NPC-Persönlichkeit und Begleiterentwicklung. Das zeigt sich auch daran, dass der Handel jetzt das Gewerbe neuer Personen erfasst. Die Hauptberichte zu den Ordnern AVERETH_276_FORSCHUNG_C_…/ (33) und AVERETH_FACHPLAN_C_…/ (3) müssen mitwandern.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈130 Belege), patch_plans_10b/NPC_E2_E3_FACHPLAN.md, Fachpläne D/E
- Kanon/Register: teilweise: ENT-87–98, C-F1–F7/GPT-C-01–06 im Register; Kanon nur C-0

<a id="r2-09"></a>

**R2-09 · Forschung D + Nutzerentscheidungen N1–N14 + Fachplan D (Abenteuerfamilien/Questarchitektur)** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md`<br>`recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md`
- Begründung: Die Questarchitektur F/E wurde mit .296–.298 (AVERETH_QUESTFORSCHUNG) neu gebaut und hat Fachplan D für F/E teilweise abgelöst. Die Questforschung zitiert D aber noch als Historie und Quelle für höhere Ränge. Von 17 Registereinträgen sind 11 teilweise, 3 nicht und 3 vollständig umgesetzt. Mit dem Ordner AVERETH_276_FORSCHUNG_D_…/ (10) zusammen verschieben. Fachplan D hat keinen eigenen Ordner.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈100), AVERETH_QUESTFORSCHUNG/arbeitsnotizen/R2,R3, WELTERWEITERUNG_PHASE_1, Fachpläne E/G
- Kanon/Register: teilweise: ENT-73–86 (N1–N14), O1–O12/ENT-117–174 im Register

<a id="r2-10"></a>

**R2-10 · Forschung G + Nutzerentscheidungen G1–G13 + Fachplan G (Spielvielfalt, Weltanker, Entdeckungen)** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md`<br>`recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md`
- Begründung: Überwiegend nicht umgesetzt: 11 von 20 Registereinträgen nicht, 6 teilweise. Gemeinsame Ankerschnittstelle mit D (ENT-174). Wichtige Vorlage für Entdeckungen und Motivation nach F/E. Die Hauptberichte zu AVERETH_276_FORSCHUNG_G_…/ (23) und AVERETH_FACHPLAN_G_…/ (11) müssen mitwandern.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈90), AVERETH_LEBENDIGE_WELT/README.md, AVERETH_QUESTFORSCHUNG/arbeitsnotizen/R5
- Kanon/Register: teilweise: ENT-148–161, O-G1–13/GPT-FG-01–07 im Register

<a id="r2-11"></a>

**R2-11 · Forschung E + Nutzerentscheidungen E + Fachplan E + Simulator V2 (Progression F–S, Dungeonbalance, Wirtschaft)** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md`<br>`recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md`<br>`recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md`
- Begründung: Die Balance für D+ und höhere Ränge ist nicht umgesetzt: von 28 Registereinträgen sind 11 nicht und 12 teilweise umgesetzt. Die Simulator-V2-Kalibrierung (Ordner mit 26 Dateien, 3,4 MB Daten) ist das quantitative Fundament für spätere Rangfreigaben. Lebendige Welt und Handelsarchitektur zitieren Fachplan E noch. Mit den Ordnern AVERETH_276_FORSCHUNG_E_…/ (31), AVERETH_FACHPLAN_E_…/ (11) und AVERETH_277_FACHPLAN_E_SIMULATOR_V2_…/ (26) verschieben.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈160), AVERETH_LEBENDIGE_WELT/01_KAMPF_UND_DUNGEONS.md, AVERETH_HANDELSARCHITEKTUR/analyse/…/R6
- Kanon/Register: teilweise: ENT-33–115 (E-B/E-K/E-W), ENT-162–194 (Fachplan E/V2) im Register; F/E-Werte im Kanon

<a id="r2-12"></a>

**R2-12 · Forschung J – Langzeitprogression D bis S** · B

- Pfade: `recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md`
- Begründung: Kernquelle für höhere Abenteurerränge D–S und außergewöhnliche Fähigkeiten. Nichts davon ist umgesetzt (16 Einträge nicht, 8 teilweise), die Nutzerentscheidungen ENT-228–255 sind bestätigt. Mit dem Ordner AVERETH_FORSCHUNG_J_…/ (35) verschieben.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (52), AVERETH_LEBENDIGE_WELT/04_POPULATIONEN.md, AVERETH_KREATIVE_QUESTWELT/WELT.md
- Kanon/Register: teilweise: ENT-228–255 im Register, nicht im Kanon

<a id="r2-13"></a>

**R2-13 · Forschung I + Fachplan I (Weltgestaltung, Geografie, Kulturen, Contentarchitektur)** · B

- Pfade: `recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md`<br>`recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md`
- Begründung: Die Geografie wurde durch Welterweiterung I–IIIC und den Atlas weitgehend neu und konkreter umgesetzt (ENT-478ff.). Kulturen, Ökologie und Contentarchitektur bleiben aber Bibliothekswissen: 8 Registereinträge teilweise, 7 nicht umgesetzt. WELTERWEITERUNG_PHASE_1 und die Questforschung zitieren beide noch. Mit den Ordnern AVERETH_FORSCHUNG_I_…/ (59) und AVERETH_FACHPLAN_I_…/ (19) verschieben.
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈86), WELTERWEITERUNG_PHASE_1/01,02, QUESTFORSCHUNG/arbeitsnotizen/R5,R6, LEBENDIGE_WELT/README.md
- Kanon/Register: teilweise: ENT-195–227 im Register; die Geografie ist durch ENT-478–488 überholt bzw. konkretisiert

<a id="r2-14"></a>

**R2-14 · Forschung F + Fachplan F + Performance-Vertiefungen .283 (Langzeitstabilität, Kontext, Latenz)** · B

- Pfade: `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md`<br>`recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md`<br>`recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md`<br>`recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT.md`
- Begründung: Viele Pläne bleiben offen (Forschung F: 9 Einträge nicht, 6 teilweise umgesetzt; Fachplan F: ENT-319–343). Die Vertiefungen .283 liefern Messungen zu Extractor-Latenz und Chatgröße, die die Gesamtarchitektur .298 noch zitiert. Einschränkung: Code-Annahmen (Runtime V3, Pfad A) sind durch die Codekonsolidierung .305 und die Kontext-/Modellforschung .302 überholt. In der Bibliothek deshalb als „historischer Plankopf“ kennzeichnen. Mit den Ordnern verschieben: …FORSCHUNG_F_…/ (219), FACHPLAN_F_…/ (86), 283_PERFORMANCE_VERTIEFUNG_CLAUDE/ (72), _GPT/ (22).
- Verlinkt von: recherche/README.md, recherche/archiv/README.md, register.json (≈80), AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/befunde/E.md,H.md, LEBENDIGE_WELT/README.md
- Kanon/Register: teilweise: ENT-226–272 und ENT-319–343 im Register; Fachplan F §2/§5.3/§6.1 korrigiert Forschung F

<a id="r2-15"></a>

**R2-15 · Forschung H (drei Inventurberichte + Konsolidierung) – Ursprung des Ideenregisters** · C

- Pfade: `recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md`<br>`recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md`<br>`recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md`<br>`recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md`
- Begründung: Forschung H ist abgeschlossen, das Ergebnis ist ideenregister/register.json. Die Berichte sind unveränderte Herkunftsbelege. Achtung: register.json führt sie in „quellberichte“ als INV/REG/HIS und zitiert sie in belege (REG 135-mal, HIS 94-mal). Beim Verschieben müssen register.json-Pfade und die generierten Dateien (REGISTER.md, 04, ZUORDNUNG.md) per register.py neu erzeugt werden. Mit den vier gleichnamigen Ordnern (12+9+7+1 Dateien, darunter codebelege_ausgabe.md als Registerbeleg) verschieben. H_KONSOLIDIERUNG könnte alternativ als Entstehungsabschnitt in ideenregister/README.md aufgehen.
- Verlinkt von: 04_IDEENKATALOG (generiert), ideenregister/register.json (quellberichte + ≈230 Belege), recherche/archiv/README.md
- Kanon/Register: ja: vollständig im Register aufgegangen (Quelle register.json)

<a id="r2-16"></a>

**R2-16 · UI/UX-Designforschung Phase I (Claude) + GPT-Review + HUD-Inspirationssammlung** · B

- Pfade: `recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md`<br>`recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md`<br>`recherche/AVERETH_HUD_UI_DESIGN_INSPIRATION.md`
- Begründung: Enthält den Ideenkatalog UX-01–UX-126, fünf Gesamtvisionen und die vom Nutzer bestätigte Auftragshaltung („nur Designkatalogziele sind Muss“). Die UX-IDs kommen weder im Register noch im Kanon vor (0 Treffer). Für spätere UI-Pflege und Komfortideen bleibt der Katalog also einzigartig. Die Bühne wurde über das Codex-Labor und die Experimente .290 umgesetzt. Mit dem Ordner AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ (29 Dateien, 3 MB Mockups) verschieben. Die Mockups sind eher Berichtsbelege als eigenständige Medien.
- Verlinkt von: recherche/README.md (Fachquellen), Phase-2-Bericht, AVERETH_UI_UX_LABOR_CODEX
- Kanon/Register: nein (UX-01–126 nicht im Register)

<a id="r2-17"></a>

**R2-17 · UI/UX-Designforschung Phase II (Claude) + GPT-Gegenreview** · C

- Pfade: `recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md`<br>`recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_GPT_REVIEW.md`
- Begründung: Laut Forschungsindex ein historischer Zwischenstand, der durch das Codex-Labor und die Experimente .290 abgeschlossen ist. Die darin enthaltene Registerneubewertung wurde nicht angewendet. Der gleichnamige Ordner (140 Dateien, 16 MB, bedienbare Prototypen) gehört einem anderen Teilbestand. Wird er als freigegebener Prototyp nach medien/ui_buehne/ verschoben, muss der Bericht dorthin verlinken.
- Verlinkt von: recherche/README.md
- Kanon/Register: nein (Registerneubewertung nicht angewendet)

<a id="r2-18"></a>

**R2-18 · UI-Experiment .290 – Masterauftrag UI-0–UI-9 und Abschluss** · C

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_MASTER_AUFTRAG.md`<br>`recherche/AVERETH_UI_EXPERIMENT_ABSCHLUSS.md`
- Begründung: Abgeschlossenes Experiment. Die Bühne wurde über II/III/IV Plus und Handel .291 auf A0 übernommen. Die Abschlussdatei ist der Hauptbericht zum Ordner AVERETH_UI_EXPERIMENT/ und muss mit ihm wandern. Der Masterauftrag wird von 01, 02 und 05 als Rahmen der Gestaltungsfreiheit zitiert, diese Links sind anzupassen. Die Galerie im Ordner gehört ggf. nach medien/ (Entscheidung beim Ordner-Agenten).
- Verlinkt von: 01, 02 (Zeile ~363), 05, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: teilweise: Register (23 Verweise auf den Masterauftrag); 02 verweist auf den UI-Auftrag

<a id="r2-19"></a>

**R2-19 · UI-Ausbau .271–.275: Designsystem, Masterplan E0–E11, Etappe E1, Aktionskatalog, F1–F12** · C

- Pfade: `recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md`<br>`recherche/AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md`<br>`recherche/AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md`<br>`recherche/AVERETH_UI3_AKTIONSKATALOG.md`<br>`recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md`<br>`recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md`
- Begründung: Umgesetzt in .271–.275 und durch die Bühne ab .290 abgelöst. Die Nutzerentscheidungen D1–D11/F1–F12 gelten weiter, soweit nicht korrigiert, und sind in 02 (§UI, „UMGESETZT in .271–.275“) und im Register verankert. Der Masterplan hat 58 eingehende Verweise. Die Belegordner ui01_design/ und ui_masterplan/ sind separat zu verschieben.
- Verlinkt von: 02 (Masterplan, UI1-Fachplan), recherche/archiv/README.md, register.json, abnahme_271–275/\*, gegenreview_275/\*
- Kanon/Register: ja: 02 UI-Abschnitt, Register (u. a. ENT-25, ENT-466)

<a id="r2-20"></a>

**R2-20 · Architekturvereinfachung und Narrationsübernahme (Grundlage V4 · Pfad C, ENT-409–417)** · E

- Pfade: `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md`
- Begründung: Einzige Einzeldatei dieses Teilbestands, die aktiv maßgeblich ist. 02 verweist für die verbindliche Architektur auf §13 (Abschlussfassung) und §14 (Nutzerfreigabe). ENT-409–417 nennen sie als Beleg. Der übrige Bericht (154 KB Untersuchung, Varianten) ist Architekturgeschichte. Sinnvoll ist, §13/§14 als kurze Architekturgrundlage in den KERN zu übernehmen und den Gesamtbericht zu archivieren.
- Verlinkt von: 02 (mehrfach, Anker §13/§14), 03 (über Kanonlink), 06, 07, recherche/README.md, register.json (ENT-409–417), insgesamt 26 Dateien
- Kanon/Register: teilweise: 02 fasst die Richtung zusammen (ENT-409/410), verweist für die Details aber auf §13/§14; ENT-409–417 im Register
- **Frage:** Darf die Abschlussfassung §13 mit der Nutzerfreigabe §14 wörtlich in 02 (oder einen Kern-Anhang) übernommen werden, damit der lange Architekturbericht ins Archiv kann? Oder soll der Bericht als aktive Quelle neben 02 bleiben?

<a id="r2-21"></a>

**R2-21 · Architekturtransformation Pakete 1–5, Abschlussreview, Korrekturrunde 1, Kanonentwurf (experiment/287)** · C

- Pfade: `recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_1.md`<br>`recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_2.md`<br>`recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_3_4.md`<br>`recherche/AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md`<br>`recherche/AVERETH_ARCHITEKTUR_ABSCHLUSSREVIEW_CLAUDE.md`<br>`recherche/AVERETH_ARCHITEKTUR_KORREKTURRUNDE_1.md`<br>`recherche/AVERETH_ARCHITEKTUR_KANONENTWURF.md`
- Begründung: Umsetzungsberichte des Experimentbranches 287. Er wurde am 14.12. als Standard auf A0 übernommen, und .305 hat alle Parallelpfade entfernt. Der Kanonentwurf ist ausdrücklich ein Entwurf und durch 02 ersetzt. Das Register verweist auf keine dieser Dateien. Abgeschlossene Architekturgeschichte.
- Verlinkt von: recherche/README.md, 06 (Paket 5, KR1), 02 (Kanonentwurf)
- Kanon/Register: ja: Ergebnis in 02 (V4 · Pfad C) und ENT-409–417; keine eigenen Registerbelege

<a id="r2-22"></a>

**R2-22 · Architektur-Naturtest K14 und Mechanik-Naturtest/Mechanikverbesserungen K17/K18 (Berichte, Fachplan, Änderungsindizes)** · C

- Pfade: `recherche/AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md`<br>`recherche/AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md`<br>`recherche/AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md`<br>`recherche/AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md`<br>`recherche/AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md`<br>`recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md`<br>`recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md`<br>`recherche/AVERETH_MECHANIK_NATURTEST_PHASE_1.md`<br>`recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md`<br>`recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md`
- Begründung: Abgeschlossene automatisierte Naturtestserien auf experiment/287 vom 10.12., die übernommen sind. Der Mechanik-Fachplan §12 enthält Nutzerentscheidungen, die im Register gesichert sind (ENT-411/412/414/415, ENT-418–420). Die Originale liegen in testrun_10b/openrouter-20261210-\*. Die beiden Änderungsindizes könnten optional als Anhang in ihre Abschlussberichte übernommen werden (geringer Nutzen, nicht nötig).
- Verlinkt von: recherche/README.md, 06, testrun_10b/README.md, register.json, testrun_10b/openrouter-20261210-\*/README.md
- Kanon/Register: ja: ENT-411–420 im Register, Ergebnisse in 02

<a id="r2-23"></a>

**R2-23 · Nutzerorientierter Testspieler D1–D7/N1–N8, N9-Abschlusskorrektur, N10 Jagdsuche/PER** · C

- Pfade: `recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md`<br>`recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md`<br>`recherche/AVERETH_NUTZERTEST_SPIELERPROFIL.md`<br>`recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md`<br>`recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md`<br>`recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md`
- Begründung: Abgeschlossene Serie vom 11.12. auf experiment/287. Die Entscheidungen D1–D7 und E1–E6 sind im Register (ENT-435–445, WELT-31/32, KAMPF-23). N10 PER ist in 02 als Experimentregel vermerkt. Spielerprofil user_v1–v3 lebt im Runner, die Herleitung liegt im Testrun-Archiv. Der Testspieler wurde in TESTKONSOLIDIERUNG II-A weiterentwickelt.
- Verlinkt von: recherche/README.md, 02 (N10), 06, testrun_10b/README.md, register.json
- Kanon/Register: ja: ENT-119–445 (u. a. ENT-435–445) im Register, 02 (PER-Regel ENT-444/445)

<a id="r2-24"></a>

**R2-24 · Reise/Ort/Szene .285–.286: zwei Architekturberichte + Kreuzreviews, Fachplan 3.1 + drei GPT-Reviews, ABC/ABC2/OPT-Läufe** · C

- Pfade: `recherche/AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md`<br>`recherche/AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md`<br>`recherche/AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE_REVIEW_WORK.md`<br>`recherche/AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md`<br>`recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md`<br>`recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_REVIEW.md`<br>`recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_RESTREVIEW.md`<br>`recherche/AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_ABSCHLUSSREVIEW.md`<br>`recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md`<br>`recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md`<br>`recherche/AVERETH_OPT_REISEKONTINUITAET.md`
- Begründung: Abgeschlossene Grundsatzuntersuchung. E0–E4a wurden in .285/.286 umgesetzt, E4b bleibt gesperrt. Die Richtung ist durch ENT-409/410 (Narrator für gewöhnliche Szenen, keine mechanische Mikrogeografie) abgelöst. Bis auf OPT/ABC2 gibt es keine Registerbelege (ENT-405 über OPT). Fachplan 3.1 hat die drei GPT-Reviews eingearbeitet. Die Reviews könnten deshalb als D-Kandidaten gelten, bleiben aber besser als vollständige Reviewkette zusammen.
- Verlinkt von: recherche/archiv/README.md (#reise-ort-szene-285286), recherche/README.md (Historische Etappen), testrun_10b/openrouter-20261204-abc\*/README.md, openrouter-20261205-opt-reise, register.json (OPT, ABC2)
- Kanon/Register: ja (als abgelöst): ENT-405 u. a.; die aktuelle Richtung steht in ENT-409–417

<a id="r2-25"></a>

**R2-25 · Codex-Vertiefung Reise/Ort/Szene .287, Experimentabschluss, A/B-Vergleich K0–K3/B3, reguläre Konsolidierung** · C

- Pfade: `recherche/AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md`<br>`recherche/AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md`<br>`recherche/AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md`<br>`recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md`
- Begründung: Ein abgelöster Architekturvergleich, der zur Entscheidung ENT-409 (V4 · Pfad C) führte. Die Codex-Vertiefung steht in recherche/README fälschlich noch unter „Fachquellen für spätere Aufträge“. Ihr Urteil zur Szenenbuchung ist durch ENT-409/410 überholt. CODEX_REGULAERE_… ist ein Beleg von ENT-409 und wird in 02 verlinkt. Die Einzeldateien sind Hauptberichte der Ordner AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG/ (9) und AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS/ (30) und müssen mit ihnen wandern.
- Verlinkt von: 02, 05, 06, recherche/README.md, testrun_10b/README.md, register.json (ENT-409)
- Kanon/Register: ja: ENT-409 (Beleg CODEX_REGULAERE), 02 Architekturabschnitt

<a id="r2-26"></a>

**R2-26 · Ortsidentität/Szenenautorität .220–.270: User16-Vorlage, User17/18-Gegenreviews, Phase 1 Planner, G2/G3** · C

- Pfade: `recherche/AVERETH_USER16_ORTS_UND_SZENENARCHITEKTUR_ENTSCHEIDUNGSVORLAGE.md`<br>`recherche/AVERETH_USER17_263_CLAUDE_GEGENREVIEW_ORTSIDENTITAET.md`<br>`recherche/AVERETH_USER18_265_CLAUDE_GEGENREVIEW.md`<br>`recherche/AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md`<br>`recherche/AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md`<br>`recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md`
- Begründung: Historische Vorstufen der Orts- und Szenenarchitektur, mehrfach abgelöst (.285/.286, dann ENT-409/410). G1 ist „weiterhin zurückgestellt“, aber im Register vermerkt (Phase 1: 4 Belege). Die Gegenreviews gehören fachlich zu den Usertests 17/18. Die Belegordner claude_user17_263/, claude_user18_265/, claude_user18_266/, g23_szenenautoritaet/ und phase1_planner/ müssen mitwandern (ein anderer Teilbestand).
- Verlinkt von: recherche/archiv/README.md (§.264–.270), register.json (USER16, PHASE1), DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md
- Kanon/Register: ja (historisch): Register für USER16/PHASE1; Richtung abgelöst durch ENT-409/410

<a id="r2-27"></a>

**R2-27 · Party-System Fachplanung (.215, Entscheidungen D1–D12) und Architekturauftrag** · C

- Pfade: `recherche/AVERETH_PARTY_SYSTEM_FACHPLANUNG.md`<br>`recherche/AVERETH_PARTY_ARCHITEKTUR_FACHPLAN_AUFTRAG.md`
- Begründung: In .217 umgesetzter Fachplan (Fachbericht AVERETH_217_PARTY_SYSTEM.md). 02 verweist für die Regeln von .217 noch auf §12 D1–D12. Die Party-Regeln sind seither mehrfach weiterentwickelt worden.
- Verlinkt von: 02 (Zeile ~61), recherche/archiv/README.md, register.json
- Kanon/Register: ja: 02 (Party-Abschnitt, Verweis auf §12), Register ENT-32

<a id="r2-28"></a>

**R2-28 · Abnahmen und Diffreviews .276–.280** · C

- Pfade: `recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_276_GPT_DIFFREVIEW.md`<br>`recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_280_GPT_DIFFREVIEW.md`
- Begründung: Technische Abnahmen alter Builds. Ihre Installations- und Kompatibilitätshinweise sind ausdrücklich historisch. Sie sind als Belege im Register (Umsetzungsnachweise) und in 02 verlinkt. Zusammen mit den Belegordnern abnahme_276/–abnahme_280/ einordnen.
- Verlinkt von: 01, 02, recherche/archiv/README.md (§.276–.280), register.json, abnahme_27x/\*
- Kanon/Register: ja: Umsetzungsbelege im Register, Regeln in 02

<a id="r2-29"></a>

**R2-29 · Fable-Codereviews .279 (Gesamt, Dungeons/Quests/Ereignisse, Wirtschaft/Gegenstände/Progression)** · C

- Pfade: `recherche/AVERETH_279_FABLE_CODE_REVIEW.md`<br>`recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md`<br>`recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md`
- Begründung: Statische Codereviews auf .279. Die Befunde gingen in .280–.282 ein: Register Wirtschaft-Review 9 umgesetzt und 16 teilweise, ENT-354–368. Handel (.301–.304) und Questarchitektur (.296) sind inzwischen neu gebaut, die Codebefunde sind also veraltet. 279 enthält bestätigte Nutzerentscheidungen, die im Register gesichert sind. Die Einzeldateien sind Hauptberichte der Ordner AVERETH_279_FABLE_CODE_REVIEW/ (28) und AVERETH_FABLE_REVIEW_WIRTSCHAFT_…/ (52) und müssen mit ihnen wandern.
- Verlinkt von: recherche/archiv/README.md, register.json, AVERETH_FABLE_REVIEW_\* gegenseitig
- Kanon/Register: ja: ENT-354–368 u. a. im Register (≈115 Belege)

<a id="r2-30"></a>

**R2-30 · Konsolidierung .281–.283: Gesamtauftrag, Abnahmen, Restabgleich/Patchplan, IMM-Abnahme, User23-Installation** · C

- Pfade: `recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md`<br>`recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md`<br>`recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md`<br>`recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md`<br>`recherche/AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md`
- Begründung: Abgeschlossene Etappen. Die 281er Abnahme ist der meistzitierte Umsetzungsbeleg des Registers (154 Treffer). Deshalb verschieben und nicht löschen, mit automatischer Pfadumschreibung in register.json. Die User23-Installationsnotiz ist historisch und hat kaum Erkenntniswert (D wäre vertretbar), bleibt aber wegen Register- und Archivverweisen hier.
- Verlinkt von: 02, 06, recherche/README.md (IMM), recherche/archiv/README.md, testrun_10b/README.md, register.json (≈225 Belege)
- Kanon/Register: ja: Umsetzungsbelege im Register, Regeln in 02

<a id="r2-31"></a>

**R2-31 · Natürliche OpenRouter-Spieltestserie .282 (OR282)** · C

- Pfade: `recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md`
- Begründung: Bericht zu einem automatisierten Testlauf eines alten Builds mit Korrekturen und Gegenreviews. Die Originale liegen unter testrun_10b/openrouter-20261202-282-naturserie/.
- Verlinkt von: 06, recherche/archiv/README.md, register.json, testrun_10b/openrouter-20261202-282-naturserie/README.md
- Kanon/Register: ja (Register 12 Belege)

<a id="r2-32"></a>

**R2-32 · Fachplan IMM – automatische Hintergründe, Musik, Umgebungsgeräusche** · C

- Pfade: `recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md`
- Begründung: In .283 umgesetzt (ENT-385–393). Die IMM-Medienprüfung ist laut 03 noch offen. Mit dem Ordner AVERETH_FACHPLAN_IMM_…/ (15 Dateien, Assetkatalog) verschieben. Falls audiovisuelle Erweiterungen (Musik, Ambiente) wieder aufgenommen werden, wäre bibliothek/audiovisuell die Alternative, weil der Assetkatalog dort weiterhin nützlich ist.
- Verlinkt von: recherche/archiv/README.md, register.json, AVERETH_283_IMM_ABNAHME
- Kanon/Register: ja: ENT-385–393 im Register

<a id="r2-33"></a>

**R2-33 · Abnahmen .286 (Reisekonsolidierung) und .287 (User26-Korrekturen)** · C

- Pfade: `recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md`<br>`recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md`
- Begründung: Abnahmen alter Builds. Ihre Entscheidungen ENT-405–408 sind im Register gesichert. Beide werden noch in 02 und 06 verlinkt.
- Verlinkt von: 02, 06, recherche/README.md, recherche/archiv/README.md, register.json
- Kanon/Register: ja: ENT-405–408

<a id="r2-34"></a>

**R2-34 · Repository-Konsolidierung und Teststrategie (02.12., .282)** · C

- Pfade: `recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md`
- Begründung: Durch Testarchitektur 2.0 (A0 15c56899) und die Codekonsolidierung .305 abgelöst. Die Inventarbelege liegen in konsolidierung_20261202/. 01 und 05 verweisen noch darauf. Für diese Konsolidierung ist der Bericht ein nützlicher Vorläufer, aber kein aktiver Plan.
- Verlinkt von: 01, 05, 06, recherche/README.md, register.json
- Kanon/Register: teilweise (Register 6 Belege); Abnahmestrategie in 01

<a id="r2-35"></a>

**R2-35 · Lorebook v0.15 – Erweiterung und Optimierung der Weltlore** · C

- Pfade: `recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md`
- Begründung: Ein Endkandidat von Anfang Dezember auf Basis .286. Seither kamen mit Lebendige Welt .295 neue Description, Lore und Preset sowie der Atlas, die Lore-Arbeit ist also fortgeschrieben. Als Herleitungsbeleg archivieren. Hauptbericht des Ordners AVERETH_LOREBOOK_V015_…/ (56 Dateien, Korpus und Messung), beide zusammen verschieben.
- Verlinkt von: recherche/README.md, register.json
- Kanon/Register: teilweise (Register 7 Belege)

<a id="r2-36"></a>

**R2-36 · User29-Verbesserungspatch .288 (Fachplan P01–P35, Umsetzung) und User30-Korrekturpatch .289** · C

- Pfade: `recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md`<br>`recherche/AVERETH_USER29_VERBESSERUNGSPATCH_UMSETZUNG_UND_ABNAHME.md`<br>`recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md`
- Begründung: Umgesetzte Fachpläne und Abnahmen der Experimentbuilds .288/.289. Die Entscheidungen ENT-448–455 sind im Register. Mehrere Ideen sind dort nur teilweise umgesetzt (14), werden aber über die Registereinträge weiterverfolgt.
- Verlinkt von: 06, recherche/README.md, testrun_10b/README.md, testrun_10b/user-20261212-092111-287/README.md, user-20261213-083903-288/README.md, register.json
- Kanon/Register: ja: ENT-448–455; offene Reste als Registereinträge

<a id="r2-37"></a>

**R2-37 · P03 Kampfgeometrie – Fachplan und Umsetzung/Abnahme (.290)** · C

- Pfade: `recherche/AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md`<br>`recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md`
- Begründung: Mit .290 umgesetzt. Die Regeln stehen verbindlich in 02 (relative Rückzugsgrenze, ENT-464). Die Kampfregie .303 baut darauf auf. Mit dem Ordner AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN/ (2 Dateien, HTML-Probe) verschieben.
- Verlinkt von: 02, 05, 06, 07, recherche/README.md, register.json
- Kanon/Register: ja: 02 (ENT-464), ENT-307 u. a.

## R3 · `recherche/`: Fachforschungsordner

1.769 Dateien · 46,2 MiB · A 138 · B 395 · C 1.233 · D1 2 · E 1

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [R3-01](#r3-01) | Ausrüstungsforschung „Rüstkammer“: Bericht 01–08, interaktive Sichtung, Screenshots | **A** | 15 | 4,26 | bibliothek/ausruestung_handwerk/ruestkammer/ (Status aktiv bis zum Fachplan) |
| [R3-02](#r3-02) | Offline-ZIP der Rüstkammer | **D1** | 1 | 1,28 | ENTFERNEN |
| [R3-03](#r3-03) | Codekonsolidierung .304/.305: 176 Befunde, Modulübersicht, Phase 1, GPT-Gegenreviews | **A** | 7 | 0,66 | bibliothek/test_und_qualitaet/codekonsolidierung/ (aktiv) |
| [R3-04](#r3-04) | Testarchitektur 2.0: Bericht, GPT-Gegenreviews, Archivliste | **A** | 5 | 0,07 | bibliothek/test_und_qualitaet/testarchitektur_2/ (aktiv) |
| [R3-05](#r3-05) | Testkonsolidierung 11: Offline-Vorprüfung (preflight) für Naturtests | **E** | 1 | 0,01 | Zielfassung: bibliothek/test_und_qualitaet/testarchitektur_2/README.md (Abschnitt Naturtest-Vorprüfung) bzw. 01_ARBEITSWEISE §Abnahmestrategie; Original danach nach archiv/forschung/e3_290_bis_305/testkonsolidierung/ |
| [R3-06](#r3-06) | Testkonsolidierung Phasen I–II (.293–.298) mit Mess- und Bestandstabellen | **C** | 31 | 0,55 | archiv/forschung/e3_290_bis_305/testkonsolidierung/ |
| [R3-07](#r3-07) | Questforschung, aktiver Teil: Entscheidungen 06, Fachplan 09, Umsetzung 10–12, Questfamilien 13, Review .298 14 | **A** | 10 | 0,18 | bibliothek/quests_dungeons/questforschung/ (aktiv) |
| [R3-08](#r3-08) | Questforschung .295: Bestand, Ansätze, Erfüllungskern, Gildenbrett, Abenteuer, Vereinfachung, Brett-Prototypen und Screenshots | **B** | 24 | 9,80 | bibliothek/quests_dungeons/questforschung/ |
| [R3-09](#r3-09) | 25 handgeschriebene Abenteuermodule (Beschreibung, Modul, Pflicht- und Angriffstests) | **B** | 99 | 0,95 | bibliothek/quests_dungeons/questforschung/prototyp/abenteuer/ (alternativ bibliothek/quests_dungeons/abenteuermodule/ mit Linkanpassung in 05) |
| [R3-10](#r3-10) | Questprototyp: schlankes Brett, Ausbau-Kern, Brettplaner, Weltdaten .295, Werkzeuge | **C** | 53 | 1,18 | archiv/forschung/e3_290_bis_305/questforschung/prototyp/ |
| [R3-11](#r3-11) | Questforschung: Arbeitsnotizen R1–R8, V1–V4, E1–E11, SYNTHESE | **C** | 27 | 0,76 | archiv/forschung/e3_290_bis_305/questforschung/arbeitsnotizen/ |
| [R3-12](#r3-12) | Questforschung: Gesamtentwürfe D1–D5 und Richterbewertung | **C** | 7 | 0,51 | archiv/forschung/e3_290_bis_305/questforschung/entwuerfe/ |
| [R3-13](#r3-13) | Handels- und Zahlungsarchitektur: Forschung 01–10, Fachplan 11 (HF1–HF7), Umsetzung 12/16, Abnahme 14, GPT-Reviews 15/18, Testbedarf 17 | **A** | 19 | 0,54 | bibliothek/wirtschaft_handel/handelsarchitektur/ (aktiv) |
| [R3-14](#r3-14) | Handelsarchitektur: Messbelege (Korpora, Fehler- und Adversarial-Matrizen, OpenRouter-Vergleich 8/8b, Smoke .304, Stufe-3-Testanpassungen) | **A** | 34 | 1,50 | bibliothek/wirtschaft_handel/handelsarchitektur/daten/ (alternativ belege/messungen/handelsarchitektur/) |
| [R3-15](#r3-15) | Handelsarchitektur: Arbeitsnotizen (Bestandsaufnahme R1–R8, Varianten V1–V5, Bewertungen J1–J3, Synthese, Experimentnotizen, Gutachten) | **C** | 29 | 0,73 | archiv/forschung/e3_290_bis_305/handelsarchitektur/analyse/ |
| [R3-16](#r3-16) | Handelsprototyp experiment/trade-architecture: Ergebnisse, Kritik, Messung | **C** | 4 | 0,09 | archiv/forschung/e3_290_bis_305/handelsarchitektur/prototyp/ |
| [R3-17](#r3-17) | Hybride Kampfarchitektur „Kampfregie“: Forschung I–III, Fachplan 12, Integration .303, Sichtung und Bildbelege | **A** | 31 | 3,47 | bibliothek/kampf_npc_ki/kampfregie/ (aktiv) |
| [R3-18](#r3-18) | Kampfarchitektur: Messbelege (Replay, Sandbox-Proben, Kommentarzeiten, R7-Performance) | **A** | 17 | 0,35 | bibliothek/kampf_npc_ki/kampfregie/daten/ (alternativ belege/messungen/kampfregie/) |
| [R3-19](#r3-19) | Kampfarchitektur: Analysenotizen R1–R8 | **C** | 9 | 0,22 | archiv/forschung/e3_290_bis_305/kampfarchitektur/analyse/ |
| [R3-20](#r3-20) | Kampfarchitektur: Mess- und Prüfskripte (drive, cue_replay3, messung, stufe2/3) | **C** | 18 | 0,08 | archiv/forschung/e3_290_bis_305/kampfarchitektur/werkzeuge/ |
| [R3-21](#r3-21) | Kontext- und Modellarchitektur: Bericht 01–07 und Prompt-/Antwortbeispiele | **B** | 12 | 0,28 | bibliothek/llm_kontext_modelle/kontext_modellarchitektur/ |
| [R3-22](#r3-22) | Kontext und Modelle: Messbelege (Blindbewertungen Runde 1/2 und F3, Routen, Budget-Ledger, Schlüsselverbrauch, Narrator/Planner/Extractor-Messwerte) | **B** | 115 | 2,46 | bibliothek/llm_kontext_modelle/kontext_modellarchitektur/daten/ (alternativ belege/messungen/kontext_modelle/) |
| [R3-23](#r3-23) | Kontext und Modelle: Experiment- und Analyse-Skripte | **C** | 47 | 0,09 | archiv/forschung/e3_290_bis_305/kontext_modellarchitektur/werkzeuge/ |
| [R3-24](#r3-24) | Gesamtarchitekturprüfung .298: 87+19 Befunde, Messungen, abschließende Problemliste AP-01 ff., GPT-Gesamtgegenreview | **C** | 15 | 0,67 | archiv/forschung/e3_290_bis_305/gesamtarchitektur_298/ |
| [R3-25](#r3-25) | Gesamtarchitektur .298: 194 Prüf- und Verifikationsskripte (A–H, verify, gegenreview, Prototyp-Diffs) | **C** | 194 | 0,36 | archiv/forschung/e3_290_bis_305/gesamtarchitektur_298/werkzeuge/ (Option: ENTFERNEN) |
| [R3-26](#r3-26) | Korrekturpatch .300: Umsetzung, Abnahme, Abschlusskorrektur, Brett-Messdaten | **C** | 8 | 0,08 | archiv/abnahmen/300_korrekturpatch/ |
| [R3-27](#r3-27) | Kreative Questwelt „Karte der Heimwege“: 150 Auftrags- und Abenteuerideen, II Abenteurerleben (132 F/E-Aufträge in 25 Familien), Lesekataloge | **B** | 32 | 0,43 | bibliothek/quests_dungeons/kreative_questwelt/ |
| [R3-28](#r3-28) | Forschung J: Langzeitprogression D–S (Rangmodelle, Klassen, Fähigkeitskatalog, Nichtkampf, Domains, Gegnermechaniken, Prototypen j01–j06) | **B** | 35 | 0,50 | bibliothek/progression_raenge/forschung_j_d_bis_s/ |
| [R3-29](#r3-29) | Forschung I: Weltgestaltung (Geografie, Kartenentwürfe, Siedlungen, Reiche/Kulturen, Monsterökologie, Dungeons, Legenden, Contentschemata, externe Inspiration) | **B** | 27 | 0,68 | bibliothek/welt_atlas_politik/forschung_i/ |
| [R3-30](#r3-30) | Forschung I: Zensus-Skripte, Zensusausgaben, Registervorschlag | **C** | 32 | 0,40 | archiv/forschung/e2_251_bis_289/forschung_i/ |
| [R3-31](#r3-31) | Fachplan I, Kapitel 01–10: Prompthygiene, Kultur/Lorebook, Siedlungskarten, Regionen/Wegnetz, Fundstätten/Legenden, Dungeons, Artkarten/Sapienz, Contentworkflow | **B** | 11 | 0,18 | bibliothek/welt_atlas_politik/fachplan_i/ |
| [R3-32](#r3-32) | Fachplan I: Proben P1–P3 (Siedlungskatalog, Zyklusparität, Wegstufen, Lorebook-Trigger) | **C** | 8 | 0,03 | archiv/fachplaene/fachplan_i/proben/ |
| [R3-33](#r3-33) | Fachplan IMM, Belege: Assetkatalog v3, Assetlisten IST/SOLL, Laufzeitkatalog-Entwurf, Prüfskripte, Audioleiste-Referenz | **B** | 15 | 0,21 | bibliothek/audiovisuell/fachplan_imm/ |
| [R3-34](#r3-34) | Progressions- und Wirtschaftssimulator v2 (kalibriert .277) mit Ergebnistabellen | **B** | 11 | 0,16 | bibliothek/progression_raenge/simulator_v2/ |
| [R3-35](#r3-35) | Fachplan E: Plansimulator (simplanlib) und Tabellen .276 | **C** | 7 | 0,08 | archiv/fachplaene/fachplan_e/ |
| [R3-36](#r3-36) | Fachplan E und Simulator v2: rohe Simulationsausgaben (Grids, Pläne, Kalibrierungen, Ablation, Vergleiche) | **C** | 19 | 4,58 | archiv/forschung/e2_251_bis_289/fachplan_e_simulation/ (Option: ENTFERNEN) |
| [R3-37](#r3-37) | Fachpläne B, C, G: kleine Prototypen und Proben (Passieren/Reihenfolge, NPC-Prototyp, Ankervorrat/Händlerroute/Unikatpfad) | **C** | 19 | 0,07 | archiv/fachplaene/{fachplan_b,fachplan_c,fachplan_g}/ |
| [R3-38](#r3-38) | Fachplan F, Belege: Persistenz-, Invarianten- und Schnittstellenbelege, Rohdaten basis279/f5_mess/proben/entlastung, Werkzeuge | **C** | 86 | 0,50 | archiv/fachplaene/fachplan_f/ |
| [R3-39](#r3-39) | Forschung F (.277): Langzeitstabilität und LLM-Architektur, Belege, Werkzeuge, Langlauf-Rohdaten | **C** | 219 | 1,87 | archiv/forschung/e2_251_bis_289/forschung_f_277/ |
| [R3-40](#r3-40) | Performancevertiefung .283 (Claude und GPT): Rohdaten, ST-Hostzeit, Prototyp, Werkzeuge, Quellen, Gegenreview | **C** | 94 | 0,76 | archiv/forschung/e2_251_bis_289/performance_283/ |
| [R3-41](#r3-41) | Fable-Reviews .279: Codeproben (Namen, Reise, UI-Party) und Proben zu Wirtschaft, Gegenständen und Progression | **C** | 80 | 0,17 | archiv/forschung/e2_251_bis_289/reviews_279/ |
| [R3-42](#r3-42) | Reise/Ort/Szene .287: Codex-Voruntersuchung und Architekturvergleich (A+, B-Kern, Kandidat, Kontrolle) | **C** | 39 | 0,69 | archiv/forschung/e2_251_bis_289/reise_ort_szene_287/ |
| [R3-43](#r3-43) | Lorebook v0.15: Belege (Korpus-Skripte, Messung, ST-Sandbox, Teilberichte, Gegenreview) | **C** | 56 | 0,53 | archiv/abnahmen/lorebook_v015/ |
| [R3-44](#r3-44) | P03 Kampfgeometrie: Bestandsprobe und HTML-Sichtung | **C** | 2 | 0,03 | archiv/fachplaene/p03_kampfgeometrie/ |
| [R3-45](#r3-45) | Forschung H: generierte ZUORDNUNG.md (Registerstand 30.11.) | **D1** | 1 | 0,14 | ENTFERNEN |
| [R3-46](#r3-46) | Forschung H: Ideen- und Entscheidungsinventur, Rohsichtungen, Codebelege, einmalige Registermigration | **C** | 28 | 0,68 | archiv/forschung/e2_251_bis_289/forschung_h_ideenregister/ |
| [R3-47](#r3-47) | Forschung B (.276): externe Quellen zu lebendiger Welt und PULSE | **B** | 1 | 0,07 | bibliothek/welt_atlas_politik/forschung_b_276/ |
| [R3-48](#r3-48) | Forschung C (.276): externe Recherche zu NPC-Tiefe und Beziehungen | **B** | 1 | 0,09 | bibliothek/npc_beziehungen/forschung_c_276/ |
| [R3-49](#r3-49) | Forschung D (.276): wiedergefundene Ideen, externe Quellen, Beispielabenteuer | **B** | 3 | 0,04 | bibliothek/quests_dungeons/forschung_d_276/ |
| [R3-50](#r3-50) | Forschung E (.276): Kampf/Dungeon Solo/Party, Rangprogression F–S, Klassen/Skills/Begleiter, Wirtschaft/Belohnungen, externe Forschung, Rang- und Dungeontabellen | **B** | 7 | 0,13 | bibliothek/progression_raenge/forschung_e_276/ (05 und TABELLEN ggf. gespiegelt in bibliothek/wirtschaft_handel/) |
| [R3-51](#r3-51) | Forschung G (.276): externe Recherche und Beispiele zu Spielvielfalt und Entdeckungen | **B** | 2 | 0,02 | bibliothek/quests_dungeons/forschung_g_276/ |
| [R3-52](#r3-52) | Forschungen B/C/D/E/G (.276): Ist-Analysen, natürliche Belege, Registervorschläge, Proben, Skripte, Simulationsdaten | **C** | 102 | 2,06 | archiv/forschung/e2_251_bis_289/forschung_276_{b,c,d,e,g}/ |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="r3-01"></a>

**R3-01 · Ausrüstungsforschung „Rüstkammer“: Bericht 01–08, interaktive Sichtung, Screenshots** · A

- Pfade: `recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/README.md`<br>`recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/0[1-8]_*.md`<br>`recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/Sichtung.html`<br>`recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/bilder/*`
- Begründung: Die Forschung ist abgeschlossen, die Designrichtung ist freigegeben (ENT-495–498). Der gemeinsame Fachplan Ausrüstung steht noch aus und baut direkt darauf auf. 08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md ist die verbindliche Entscheidungsgrundlage. Zukunftswert für Ausrüstung und Handwerk (Auftragsarbeit, später eigenes Handwerk) ist sehr hoch. Sichtung.html (3 MB) ist der einzige interaktive Prototyp mit eingebetteten Figuren und Kulissen.
- Verlinkt von: 02_DESIGN_KANON.md, 03_AKTUELLER_PROJEKTSTAND.md, README.md, ideenregister/register.json (README, 05, 08), recherche/README.md, recherche/MEDIENINDEX.md
- Kanon/Register: ja: ENT-495, ENT-496, ENT-497, ENT-498 im Register; 02_DESIGN_KANON verlinkt 08

<a id="r3-02"></a>

**R3-02 · Offline-ZIP der Rüstkammer** · D1

- Pfade: `recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/Avereth-Ruestkammer.zip`
- Begründung: Das ZIP enthält genau eine Datei, Sichtung.html, und deren Inhalt ist bytegleich mit der danebenliegenden Sichtung.html (md5 c2718c88… geprüft). Damit ist es vollständig redundant.
- Verlinkt von: recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/README.md, recherche/README.md, recherche/MEDIENINDEX.md: jeweils auf Sichtung.html umstellen
- Kanon/Register: nicht relevant

<a id="r3-03"></a>

**R3-03 · Codekonsolidierung .304/.305: 176 Befunde, Modulübersicht, Phase 1, GPT-Gegenreviews** · A

- Pfade: `recherche/AVERETH_CODEKONSOLIDIERUNG/*`
- Begründung: Phase 1 ist als .305 umgesetzt, die GPT-Gegenprüfung ist offen, und die Pakete P0–P14 sind die laufende Arbeitsgrundlage. befunde.json ist der maschinenlesbare Rohstand zu 02_BEFUNDE.md und wird für das Abhaken der Pakete gebraucht, daher behalten.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md, recherche/README.md
- Kanon/Register: nein: keine ENT-ID; der Stand steht nur in 03 (technische Konsolidierung)

<a id="r3-04"></a>

**R3-04 · Testarchitektur 2.0: Bericht, GPT-Gegenreviews, Archivliste** · A

- Pfade: `recherche/AVERETH_TESTARCHITEKTUR_2/*`
- Begründung: Gültige Testgrundlage auf A0 seit 15c56899. 01 und 03 verweisen normativ darauf. archiv_dateien.tsv belegt, welche Testdateien archiviert wurden.
- Verlinkt von: 01_ARBEITSWEISE_GPT_CODEX.md, 03_AKTUELLER_PROJEKTSTAND.md, recherche/README.md, testrun_10b/README.md
- Kanon/Register: nein: Prozessregel, steht in 01_ARBEITSWEISE

<a id="r3-05"></a>

**R3-05 · Testkonsolidierung 11: Offline-Vorprüfung (preflight) für Naturtests** · E

- Pfade: `recherche/AVERETH_TESTKONSOLIDIERUNG/11_VORBEREITUNG_II_B.md`
- Begründung: Das einzige Kapitel der Testkonsolidierung, auf das 01_ARBEITSWEISE noch operativ verweist (npm run campaign -- preflight). Der Rest ist durch Testarchitektur 2.0 abgelöst. Den gültigen Ablauf kurz in den Testarchitektur-2-Bericht bzw. in 01 übernehmen, danach mit dem Rest archivieren.
- Verlinkt von: 01_ARBEITSWEISE_GPT_CODEX.md, 03_AKTUELLER_PROJEKTSTAND.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, README.md, recherche/README.md, AVERETH_QUESTFORSCHUNG/README.md
- Kanon/Register: nein: Prozess, in 01 referenziert

<a id="r3-06"></a>

**R3-06 · Testkonsolidierung Phasen I–II (.293–.298) mit Mess- und Bestandstabellen** · C

- Pfade: `recherche/AVERETH_TESTKONSOLIDIERUNG/README.md`<br>`recherche/AVERETH_TESTKONSOLIDIERUNG/0[1-9]_*.md`<br>`recherche/AVERETH_TESTKONSOLIDIERUNG/1[02]_*.md`<br>`recherche/AVERETH_TESTKONSOLIDIERUNG/*.csv`<br>`recherche/AVERETH_TESTKONSOLIDIERUNG/*.json`<br>`recherche/AVERETH_TESTKONSOLIDIERUNG/remote.tsv`
- Begründung: Abgeschlossen. 01 nennt II-A nur noch als frühere Grundlage, und die Batch-, Modern- und Goldreferenz wurde mit Testarchitektur 2.0 archiviert. Die CSV/JSON-Dateien sind die Messbelege dieser Phase und bleiben mit ihr zusammen.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md (10_PHASE_II_A), 01_ARBEITSWEISE_GPT_CODEX.md (10), 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md (09, 10), README.md (12), recherche/README.md, testrun_10b/openrouter-20261216-ui-naturtest/TESTABDECKUNG.md, AVERETH_QUESTFORSCHUNG/README.md, 06, 13, 14
- Kanon/Register: nicht relevant (Prozess)

<a id="r3-07"></a>

**R3-07 · Questforschung, aktiver Teil: Entscheidungen 06, Fachplan 09, Umsetzung 10–12, Questfamilien 13, Review .298 14** · A

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/README.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/06_*.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/09_*.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/1[0-4]_*`
- Begründung: Grundlage des aktuellen Gildenbretts und der Gildenaufträge F/E seit .296–.298. 13 und 14 werden vom Kanon und von 03 als aktueller Questkern verlinkt. Häufigkeiten, Balance und höhere Ränge sind offen.
- Verlinkt von: 02_DESIGN_KANON.md (13, 14), 03_AKTUELLER_PROJEKTSTAND.md, 01_ARBEITSWEISE_GPT_CODEX.md (12, 13), 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, README.md, ideenregister/register.json (13), recherche/README.md, AVERETH_TESTKONSOLIDIERUNG/\*
- Kanon/Register: ja: Kanon „Gildenbrett seit .296“ (02_DESIGN_KANON Z. 247), ENT-494; die 26 Einzelentscheidungen aus 06 sind nicht als ENT-IDs geführt

<a id="r3-08"></a>

**R3-08 · Questforschung .295: Bestand, Ansätze, Erfüllungskern, Gildenbrett, Abenteuer, Vereinfachung, Brett-Prototypen und Screenshots** · B

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/0[1-578]_*.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/Gildenbrett.html`<br>`recherche/AVERETH_QUESTFORSCHUNG/Schlankes-Brett.html`<br>`recherche/AVERETH_QUESTFORSCHUNG/bilder/**`
- Begründung: Die Stufen 2–4 (Geleit, Lösungswege, Sonderformen), der Ausbau-Erfüllungskern (31 Regeln) und die Abenteuerbibliothek (05) sind noch nicht umgesetzt. Sie sind die Fachgrundlage für spätere Quest- und Dungeonerweiterungen. Die beiden HTML-Prototypen sind eigenständige Sichtungen. Die 15 Screenshots (8,6 MB, größter Block im Teilbestand) belegen die Berichtsaussagen. Im selben Ordner wie der A-Teil lassen, damit die internen Relativlinks halten.
- Verlinkt von: recherche/README.md (06, 07, Gildenbrett.html, Schlankes-Brett.html), interne Verweise aus README/06/09
- Kanon/Register: teilweise: Stufen 1a/1b über den Gildenbrett-Kanon umgesetzt; Stufen 2–4 nicht im Kanon

<a id="r3-09"></a>

**R3-09 · 25 handgeschriebene Abenteuermodule (Beschreibung, Modul, Pflicht- und Angriffstests)** · B

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/prototyp/abenteuer/**`
- Begründung: Einzigartiger kreativer Questinhalt mit Orten, Figuren, Lösungswegen und Lohn je Modul. Er wird nach 05_ABENTEUER.md als Ausbaukatalog geführt und nicht portiert. Hoher Zukunftswert für Dungeons/Quests und höhere Ränge.
- Verlinkt von: AVERETH_QUESTFORSCHUNG/05_ABENTEUER.md, prototyp/README.md
- Kanon/Register: nein (Vorschläge)

<a id="r3-10"></a>

**R3-10 · Questprototyp: schlankes Brett, Ausbau-Kern, Brettplaner, Weltdaten .295, Werkzeuge** · C

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/prototyp/README.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/prototyp/FORMAT.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/prototyp/KATALOG.md`<br>`recherche/AVERETH_QUESTFORSCHUNG/prototyp/{schlank,kern,brett,data,tools}/**`
- Begründung: Die schlanke Linie ist ins Produkt (.296) übergegangen. Kern und Brettplaner sind ausdrücklich als nicht zu portierende Prüfstände bezeichnet. Der Code ist reproduzierbar, die Ergebnisse stehen in 03, 04 und 07.
- Verlinkt von: AVERETH_QUESTFORSCHUNG/03, 04, 05, 07 (Relativlinks auf prototyp/ anpassen)
- Kanon/Register: teilweise (schlankes Brett umgesetzt)

<a id="r3-11"></a>

**R3-11 · Questforschung: Arbeitsnotizen R1–R8, V1–V4, E1–E11, SYNTHESE** · C

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/arbeitsnotizen/**`
- Begründung: Laut eigenem README unredigierte Arbeitsstände hinter dem Bericht. Sie sind in die Kapitel 01–07 eingeflossen. SYNTHESE.md ist die verbindliche Linie für 05/07 und bleibt deshalb im Archiv auffindbar.
- Verlinkt von: AVERETH_QUESTFORSCHUNG/05_ABENTEUER.md, 07 (SYNTHESE, E7)
- Kanon/Register: nicht relevant

<a id="r3-12"></a>

**R3-12 · Questforschung: Gesamtentwürfe D1–D5 und Richterbewertung** · C

- Pfade: `recherche/AVERETH_QUESTFORSCHUNG/entwuerfe/**`
- Begründung: Abgelöste Alternativentwürfe. Zusammenfassung und Synthese stehen in 02_ANSAETZE_UND_VERGLEICH.md.
- Verlinkt von: AVERETH_QUESTFORSCHUNG/02_ANSAETZE_UND_VERGLEICH.md
- Kanon/Register: nicht relevant

<a id="r3-13"></a>

**R3-13 · Handels- und Zahlungsarchitektur: Forschung 01–10, Fachplan 11 (HF1–HF7), Umsetzung 12/16, Abnahme 14, GPT-Reviews 15/18, Testbedarf 17** · A

- Pfade: `recherche/AVERETH_HANDELSARCHITEKTUR/README.md`<br>`recherche/AVERETH_HANDELSARCHITEKTUR/[0-1][0-9]_*.md`
- Begründung: Laufende Linie: Stufen 0–3 auf A0 .304, GPT-Gegenprüfung von ce9f897c und der persönliche Usertest stehen aus. 11 ist laut README für Implementierungsaufträge maßgeblich. 01–10 bleiben die Forschungsgrundlage. 08 (H1–H22) ist durch HF1–HF7 bzw. ENT-504–507 entschieden.
- Verlinkt von: 02_DESIGN_KANON.md, 03_AKTUELLER_PROJEKTSTAND.md, 01_ARBEITSWEISE_GPT_CODEX.md (10), README.md, ideenregister/register.json (11–17), recherche/README.md, AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12, AVERETH_TESTARCHITEKTUR_2/README.md
- Kanon/Register: ja: Kanon „Preisautorität und lokaler Handel“, ENT-504–507 (ENT-506 abgelöst)

<a id="r3-14"></a>

**R3-14 · Handelsarchitektur: Messbelege (Korpora, Fehler- und Adversarial-Matrizen, OpenRouter-Vergleich 8/8b, Smoke .304, Stufe-3-Testanpassungen)** · A

- Pfade: `recherche/AVERETH_HANDELSARCHITEKTUR/daten/**`
- Begründung: Messbelege einer laufenden Linie, darunter echte OpenRouter-Vergleichsläufe (vergleich_8/8b mit Kosten). 13 und 14 sowie die ausstehende Gegenprüfung beziehen sich darauf. Wird beim Bericht belassen, damit die Relativlinks halten.
- Verlinkt von: AVERETH_HANDELSARCHITEKTUR/04, 13, 14, 16, 17
- Kanon/Register: nicht relevant (Belege)

<a id="r3-15"></a>

**R3-15 · Handelsarchitektur: Arbeitsnotizen (Bestandsaufnahme R1–R8, Varianten V1–V5, Bewertungen J1–J3, Synthese, Experimentnotizen, Gutachten)** · C

- Pfade: `recherche/AVERETH_HANDELSARCHITEKTUR/analyse/**`
- Begründung: Laut README Arbeitsnotizen. Sie sind in 01–07 verdichtet, und die Varianten sind durch die Zielempfehlung und den Fachplan 11 abgelöst. V5 „Handel als Spielmodus“ ist in 03_VARIANTEN zusammengefasst.
- Verlinkt von: AVERETH_HANDELSARCHITEKTUR/README.md und 01–09
- Kanon/Register: teilweise (Ergebnis über ENT-504–507)

<a id="r3-16"></a>

**R3-16 · Handelsprototyp experiment/trade-architecture: Ergebnisse, Kritik, Messung** · C

- Pfade: `recherche/AVERETH_HANDELSARCHITEKTUR/prototyp/**`
- Begründung: Laut 03 ein Prototyp, der nicht integriert werden soll („kein Prototypmerge“). Die Ergebnisse stehen in 04 und 10. Der Code liegt auf dem Branch e3399c5f.
- Verlinkt von: AVERETH_HANDELSARCHITEKTUR/README.md, 04, 10
- Kanon/Register: nicht relevant

<a id="r3-17"></a>

**R3-17 · Hybride Kampfarchitektur „Kampfregie“: Forschung I–III, Fachplan 12, Integration .303, Sichtung und Bildbelege** · A

- Pfade: `recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/README.md`<br>`recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/[01][0-9]_*.md`<br>`recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/SICHTUNG.html`<br>`recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/bilder/*`
- Begründung: In .303 integriert, Etappe KI-6 (persönlicher Test) ist offen, und 12 regelt die Schnittstellen zu Ausrüstung und Handel. Zukunftswert für NPC-Kampf-KI und adaptive Narration ist hoch. SICHTUNG.html und die Berichte binden die Bilder ein.
- Verlinkt von: 02_DESIGN_KANON.md (12, 13), 03_AKTUELLER_PROJEKTSTAND.md, 01_ARBEITSWEISE_GPT_CODEX.md (11), README.md, ideenregister/register.json (12, 13), recherche/README.md, AVERETH_HANDELSARCHITEKTUR/08–11
- Kanon/Register: ja: Kanon „Kampfregie“, ENT-499–503

<a id="r3-18"></a>

**R3-18 · Kampfarchitektur: Messbelege (Replay, Sandbox-Proben, Kommentarzeiten, R7-Performance)** · A

- Pfade: `recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/daten/**`
- Begründung: Messbelege zur integrierten Kampfregie und zur Replay-Entscheidung ENT-503. Werden beim Bericht belassen.
- Verlinkt von: AVERETH_HYBRIDE_KAMPFARCHITEKTUR/03, 08, 09, 11, 13
- Kanon/Register: nicht relevant (Belege zu ENT-503)

<a id="r3-19"></a>

**R3-19 · Kampfarchitektur: Analysenotizen R1–R8** · C

- Pfade: `recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/analyse/**`
- Begründung: Arbeitsanalysen, die in 01 und 02 verdichtet sind. R6-research enthält externe Recherche, deren Ergebnis in 01, 05 und 10 eingeflossen ist.
- Verlinkt von: AVERETH_HYBRIDE_KAMPFARCHITEKTUR/README.md, 01
- Kanon/Register: nicht relevant

<a id="r3-20"></a>

**R3-20 · Kampfarchitektur: Mess- und Prüfskripte (drive, cue_replay3, messung, stufe2/3)** · C

- Pfade: `recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/werkzeuge/**`
- Begründung: Forschungsskripte gegen Experimentbranches, die im Git und auf combat-commentary erhalten bleiben. Für die laufende Arbeit werden sie nicht gebraucht.
- Verlinkt von: AVERETH_HYBRIDE_KAMPFARCHITEKTUR/README.md, daten/README.md
- Kanon/Register: nicht relevant

<a id="r3-21"></a>

**R3-21 · Kontext- und Modellarchitektur: Bericht 01–07 und Prompt-/Antwortbeispiele** · B

- Pfade: `recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md`<br>`recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/0[1-7]_*.md`<br>`recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/beispiele/*`
- Begründung: Die Forschung ist vorerst abgeschlossen. Nur Streaming und der Erinnerungsfilter sind in .302 übernommen. Rollenmodelle, Budget-Guard, Provider- und Kostenvergleiche liegen auf dem Referenzbranch c1a49aee und sind die zentrale Grundlage für spätere Modell- und Kontextoptimierung.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md (07), README.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/README.md, AVERETH_HANDELSARCHITEKTUR/08, 09, AVERETH_LEBENDIGE_SPIELBUEHNE/atlas-iii/README.md
- Kanon/Register: nein: GLM-5.3-Flash-low als Standard und die Übernahme .302 stehen nur in 03/README, ohne ENT-ID

<a id="r3-22"></a>

**R3-22 · Kontext und Modelle: Messbelege (Blindbewertungen Runde 1/2 und F3, Routen, Budget-Ledger, Schlüsselverbrauch, Narrator/Planner/Extractor-Messwerte)** · B

- Pfade: `recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/daten/**`
- Begründung: Einmalige bezahlte Mess- und Bewertungsläufe (OpenRouter, Featherless), die sich nicht kostenlos wiederholen lassen. Belegbasis für jede spätere Modellwahl. daten/blindbewertung/runde1/INSTRUCTIONS.md und runde2/INSTRUCTIONS.md sind bytegleich (trivial).
- Verlinkt von: AVERETH_KONTEXT_MODELLARCHITEKTUR/04, 05, 07
- Kanon/Register: nicht relevant (Belege)

<a id="r3-23"></a>

**R3-23 · Kontext und Modelle: Experiment- und Analyse-Skripte** · C

- Pfade: `recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/werkzeuge/**`
- Begründung: Arbeitswerkzeuge, die auf experiment/context-model-architecture erhalten bleiben. Die Ergebnisse liegen in daten/ und im Bericht.
- Verlinkt von: AVERETH_KONTEXT_MODELLARCHITEKTUR/README.md, 02, 07
- Kanon/Register: nicht relevant

<a id="r3-24"></a>

**R3-24 · Gesamtarchitekturprüfung .298: 87+19 Befunde, Messungen, abschließende Problemliste AP-01 ff., GPT-Gesamtgegenreview** · C

- Pfade: `recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/{README,BEFUNDE,MESSUNGEN,ABSCHLIESSENDE_PROBLEMLISTE,GPT_GESAMTGEGENREVIEW}.md`<br>`recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/befunde/*`
- Begründung: Die P1/P2-Punkte sind mit dem Korrekturpatch .300 abgearbeitet (AP-01/02/04–11/16). Die Konsolidierung .304/.305 hat eine neuere Gesamtbefundliste. Historisch relevant als Herleitung von .300.
- Verlinkt von: 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/README.md, AVERETH_KORREKTURPATCH_300/README.md, AVERETH_KONTEXT_MODELLARCHITEKTUR/03, AVERETH_HANDELSARCHITEKTUR/02, AVERETH_LEBENDIGE_SPIELBUEHNE/README.md
- Kanon/Register: teilweise: kein ENT; umgesetzte AP-Punkte über KORREKTURPATCH_300
- **Frage:** Sind die übrigen Punkte der Problemliste (AP-03, AP-12 ff., z. B. AP-13 Hybrid-Kampf ist inzwischen erledigt) und die offenen Nutzerentscheidungen im README .298 erledigt oder abgelöst? Oder sollen sie vor dem Archivieren in den Befund-Backlog der Codekonsolidierung (befunde.json) übernommen werden?

<a id="r3-25"></a>

**R3-25 · Gesamtarchitektur .298: 194 Prüf- und Verifikationsskripte (A–H, verify, gegenreview, Prototyp-Diffs)** · C

- Pfade: `recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/werkzeuge/**`
- Begründung: Reines Arbeitsmaterial gegen den Stand 6a32b6ca, dessen Ergebnisse in BEFUNDE und MESSUNGEN stehen. Größter Dateizähler im Teilbestand. Als Option ist auch ENTFERNEN vertretbar, weil es nur Skripte zu einem historischen Commit sind.
- Verlinkt von: AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/README.md, BEFUNDE.md, MESSUNGEN.md
- Kanon/Register: nicht relevant

<a id="r3-26"></a>

**R3-26 · Korrekturpatch .300: Umsetzung, Abnahme, Abschlusskorrektur, Brett-Messdaten** · C

- Pfade: `recherche/AVERETH_KORREKTURPATCH_300/**`
- Begründung: Umsetzung und Abnahme eines abgeschlossenen Builds (Grundlage von .301). Die Messdaten vorher und nachher zur Brettmischung bleiben als Beleg dabei.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/README.md, AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md, atlas-iii/README.md, AVERETH_HANDELSARCHITEKTUR/01, 02
- Kanon/Register: nicht relevant (Abnahme)

<a id="r3-27"></a>

**R3-27 · Kreative Questwelt „Karte der Heimwege“: 150 Auftrags- und Abenteuerideen, II Abenteurerleben (132 F/E-Aufträge in 25 Familien), Lesekataloge** · B

- Pfade: `recherche/AVERETH_KREATIVE_QUESTWELT/**`
- Begründung: Einzigartiger kreativer Fundus für Quests, Dungeons und Begegnungen auf dem Weltstand .295, mit persönlicher Auswahl (AUSWAHL.md) und HTML-Lesekatalogen. Fehlt im Forschungsindex. Nur QUESTFORSCHUNG/11 verweist darauf.
- Verlinkt von: AVERETH_QUESTFORSCHUNG/11_CODEX_ANLEITUNG_QUESTFAMILIEN.md; fehlt in recherche/README.md
- Kanon/Register: nein (Ideenfundus; teilweise in die Questfamilien F/E eingeflossen, ENT-494)

<a id="r3-28"></a>

**R3-28 · Forschung J: Langzeitprogression D–S (Rangmodelle, Klassen, Fähigkeitskatalog, Nichtkampf, Domains, Gegnermechaniken, Prototypen j01–j06)** · B

- Pfade: `recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/**`
- Begründung: Die einzige vertiefte Grundlage für die höheren Abenteurerränge D–S. Es gibt keine D+-Freigabe, der Inhalt ist also reiner Zukunftswert. Die Daten (faehigkeiten_katalog, enginebausteine) und die kleinen Prototypen sind direkt wiederverwendbar. Registervorschlag 11 ist übernommen (21 Registerverweise).
- Verlinkt von: ideenregister/register.json (11, ausgaben/j01), AVERETH_FACHPLAN_I_…/08, Hauptbericht recherche/AVERETH_FORSCHUNG_J_…md
- Kanon/Register: teilweise: Registereinträge (PROG-\*) über 11_REGISTERVORSCHLAG; keine Kanonentscheidung

<a id="r3-29"></a>

**R3-29 · Forschung I: Weltgestaltung (Geografie, Kartenentwürfe, Siedlungen, Reiche/Kulturen, Monsterökologie, Dungeons, Legenden, Contentschemata, externe Inspiration)** · B

- Pfade: `recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/README.md`<br>`recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/[01][0-9]*.md`<br>`recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/karten/*`<br>`recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/schemata/*`
- Begründung: Geografie und Karten sind zum Teil durch Welterweiterung, Phasen 1–3 und Atlas (ENT-478–488) abgelöst. Reiche und Kulturen, Monsterökologie und Sapienz, Dungeons und besondere Orte, Legenden und Schemata bleiben Zukunftsgrundlage für Welt, Politik und Dungeons. Die vier SVG-Kartenentwürfe sind kleine, einzigartige Frühentwürfe und bleiben bei 02_KARTENENTWUERFE.
- Verlinkt von: ideenregister/register.json (01–07, 11), AVERETH_WELTERWEITERUNG_PHASE_1/01_WELTGRUNDLAGEN.md, AVERETH_FACHPLAN_I_…/\*
- Kanon/Register: teilweise: Registerverweise auf 01–07 und 11; Weltkanon später über ENT-478 ff. neu gefasst

<a id="r3-30"></a>

**R3-30 · Forschung I: Zensus-Skripte, Zensusausgaben, Registervorschlag** · C

- Pfade: `recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/skripte/**`<br>`recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/ausgaben/**`<br>`recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/register_vorschlag_forschung_i.json`
- Begründung: Arbeitsmaterial bzw. Messergebnisse zum natürlichen Weltinhalte-Zensus auf .277. Das Ergebnis steht in 10_ZENSUS, der Registervorschlag ist übernommen.
- Verlinkt von: AVERETH_FORSCHUNG_I_…/10_ZENSUS_NATUERLICHER_WELTINHALTE.md, README.md
- Kanon/Register: ja (Registervorschlag übernommen)

<a id="r3-31"></a>

**R3-31 · Fachplan I, Kapitel 01–10: Prompthygiene, Kultur/Lorebook, Siedlungskarten, Regionen/Wegnetz, Fundstätten/Legenden, Dungeons, Artkarten/Sapienz, Contentworkflow** · B

- Pfade: `recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/*.md`
- Begründung: Teile sind durch Lebendige Welt und Atlas umgesetzt oder abgelöst. Dungeons I-P7, Fundstätten und Legenden, Artkarten und Sapienz sowie der Contentworkflow sind offene Grundlage für Welt- und Dungeonerweiterung. Die Welterweiterung (Phasen 1–3B) und Lebendige Welt bauen ausdrücklich darauf auf.
- Verlinkt von: AVERETH_WELTERWEITERUNG_PHASE_1/01, PHASE_2/01, PHASE_3/04, PHASE_3B/08, AVERETH_LEBENDIGE_WELT/README.md, Hauptbericht recherche/AVERETH_FACHPLAN_I_…md
- Kanon/Register: teilweise (über Lebendige Welt ENT-491–493 und Atlas ENT-478/485)

<a id="r3-32"></a>

**R3-32 · Fachplan I: Proben P1–P3 (Siedlungskatalog, Zyklusparität, Wegstufen, Lorebook-Trigger)** · C

- Pfade: `recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/proben/**`
- Begründung: Kleine Prüfskripte mit Ausgaben auf .278. Die Ergebnisse stehen in 10_PROBEN.md.
- Verlinkt von: AVERETH_FACHPLAN_I_…/10_PROBEN.md
- Kanon/Register: nicht relevant

<a id="r3-33"></a>

**R3-33 · Fachplan IMM, Belege: Assetkatalog v3, Assetlisten IST/SOLL, Laufzeitkatalog-Entwurf, Prüfskripte, Audioleiste-Referenz** · B

- Pfade: `recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/**`
- Begründung: Planungsgrundlage für die audiovisuelle Atmosphäre. Die IMM-Medienprüfung ist laut 03 offen. Die Mediendateien liegen nur lokal beim Nutzer, Katalog und Assetlisten sind daher die einzige Repository-Grundlage.
- Verlinkt von: Hauptbericht recherche/AVERETH_FACHPLAN_IMM_…md, AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/QUELLEN.md
- Kanon/Register: teilweise: Register UI-19, UI-I7

<a id="r3-34"></a>

**R3-34 · Progressions- und Wirtschaftssimulator v2 (kalibriert .277) mit Ergebnistabellen** · B

- Pfade: `recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/README.md`<br>`recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/*`<br>`recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/daten/TABELLEN_V2.md`
- Begründung: Jüngste kalibrierte Simulatorfassung für F/E-Progression, Dungeon, Solo/Party und Wirtschaft. Wiederverwendbar für das Balancing höherer Ränge D–S und der Ausrüstungs-/Handelswirtschaft. Löst die Fachplan-E-Simulatoren (sim276, simplan) ab.
- Verlinkt von: recherche/abnahme_279/sim/README.md, AVERETH_279_USER22_278_…md, AVERETH_FORSCHUNG_I_…/12, testrun_10b/user-20261130-195255-277/gegenreview/README.md, Hauptbericht recherche/AVERETH_277_FACHPLAN_E_…md
- Kanon/Register: teilweise: E-Rangentscheidungen im Kanon (.263); keine Balancewerte für D+

<a id="r3-35"></a>

**R3-35 · Fachplan E: Plansimulator (simplanlib) und Tabellen .276** · C

- Pfade: `recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/README.md`<br>`recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/*`<br>`recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/daten/TABELLEN_FACHPLAN_E.md`
- Begründung: Vorgänger des kalibrierten Simulators v2. Tabellen und Code sind als Herleitung von Fachplan E historisch relevant.
- Verlinkt von: Hauptbericht recherche/AVERETH_FACHPLAN_E_…md, AVERETH_277_FACHPLAN_E_…/README.md, sim/floors_v2.json, testrun_10b/user-20261202-204327-283/CODEX_GEGENREVIEW.md
- Kanon/Register: teilweise (Fachplan-E-Entscheidungen im Kanon/Register)

<a id="r3-36"></a>

**R3-36 · Fachplan E und Simulator v2: rohe Simulationsausgaben (Grids, Pläne, Kalibrierungen, Ablation, Vergleiche)** · C

- Pfade: `recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/daten/*.json`<br>`recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/daten/*.json`
- Begründung: Etwa 4,6 MB deterministische Simulationsausgaben, die aus den Simulatoren reproduzierbar sind. Die Aussagen stehen in TABELLEN_\*.md und in den Berichten. Archivieren, alternativ entfernen.
- Verlinkt von: README.md beider Ordner, TABELLEN_\*.md
- Kanon/Register: nicht relevant

<a id="r3-37"></a>

**R3-37 · Fachpläne B, C, G: kleine Prototypen und Proben (Passieren/Reihenfolge, NPC-Prototyp, Ankervorrat/Händlerroute/Unikatpfad)** · C

- Pfade: `recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE/*`<br>`recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN/*`<br>`recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER/**`
- Begründung: Belegskripte umgesetzter oder entschiedener Fachpläne. Die Entscheidungen stehen im Kanon (Fachplan B Pakete 1/2, Fachplan C Stufe C-0 ff.) und im Register.
- Verlinkt von: Hauptberichte recherche/AVERETH_FACHPLAN_B/C/G_…md, AVERETH_276_FORSCHUNG_B_…/ (Verweis aus FACHPLAN_B/README)
- Kanon/Register: ja: 02_DESIGN_KANON nennt Fachplan B (ENT-57/58/60–63 …) und Fachplan C (ENT-137/138/140/144/147)

<a id="r3-38"></a>

**R3-38 · Fachplan F, Belege: Persistenz-, Invarianten- und Schnittstellenbelege, Rohdaten basis279/f5_mess/proben/entlastung, Werkzeuge** · C

- Pfade: `recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/**`
- Begründung: Planungsbelege auf .279, durch spätere Architektur (.287 ff., Kontextforschung .298–.302) überholt. Fold und G18 sind gegengeprüft. rohdaten/basis279/personen_kurzname_user22_p277.json und …_p279.json sind bytegleich (trivial).
- Verlinkt von: Hauptbericht recherche/AVERETH_FACHPLAN_F_…md, recherche/README.md, ideenregister/register.json (Bericht), AVERETH_283_\*, AVERETH_281_\*, AVERETH_TESTKONSOLIDIERUNG/01
- Kanon/Register: teilweise: Registerverweise (Fachplan F) vorhanden

<a id="r3-39"></a>

**R3-39 · Forschung F (.277): Langzeitstabilität und LLM-Architektur, Belege, Werkzeuge, Langlauf-Rohdaten** · C

- Pfade: `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/**`
- Begründung: Belegordner zu einem Bericht der Epoche .277. 187 Langlauf-Rohdateien (calls.jsonl usw.) stammen aus Offline-Prototypen ohne Providerrequests. Fachplan F und die Kontextforschung .298–.302 haben die Aussagen weitergeführt.
- Verlinkt von: AVERETH_FACHPLAN_F_…/README.md und belege/\*, AVERETH_283_\*/README.md, testrun_10b/user-20261202-141141-283/{gegenreview,analysis}/README.md
- Kanon/Register: teilweise (Registerverweise auf den Hauptbericht)

<a id="r3-40"></a>

**R3-40 · Performancevertiefung .283 (Claude und GPT): Rohdaten, ST-Hostzeit, Prototyp, Werkzeuge, Quellen, Gegenreview** · C

- Pfade: `recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/**`<br>`recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/**`
- Begründung: Messbelege zu .283. Die Performanceaussagen sind durch die Kontext- und Modellforschung (.298–.302) und das Streaming in .302 abgelöst. Als Messhistorie archivieren. QUELLEN.md (GPT) enthält Primärquellen und gehört zum Archiv.
- Verlinkt von: Hauptberichte recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_{CLAUDE,GPT}.md, recherche/README.md, testrun_10b/user-20261202-204327-283/CODEX_GEGENREVIEW.md
- Kanon/Register: teilweise (Registerverweis auf den Claude-Bericht)

<a id="r3-41"></a>

**R3-41 · Fable-Reviews .279: Codeproben (Namen, Reise, UI-Party) und Proben zu Wirtschaft, Gegenständen und Progression** · C

- Pfade: `recherche/AVERETH_279_FABLE_CODE_REVIEW/**`<br>`recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/**`
- Begründung: Probenskripte zu zwei Reviewberichten auf .279. Die Befunde sind über die Hauptberichte ins Register übernommen (53 bzw. 46 Registerverweise) und in .281 umgesetzt.
- Verlinkt von: Hauptberichte recherche/AVERETH_279_FABLE_CODE_REVIEW.md und AVERETH_FABLE_REVIEW_WIRTSCHAFT_…md, AVERETH_281_OPUS_GESAMTAUFTRAG_…md, recherche/abnahme_280/README.md, AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/MESSUNGEN.md
- Kanon/Register: ja (über Register, Hauptberichte)

<a id="r3-42"></a>

**R3-42 · Reise/Ort/Szene .287: Codex-Voruntersuchung und Architekturvergleich (A+, B-Kern, Kandidat, Kontrolle)** · C

- Pfade: `recherche/AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG/*`<br>`recherche/AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS/*`
- Begründung: Belege zum Architekturvergleich .287. Die Entscheidung ist mit der Architekturvereinfachung und ENT-409 ff. getroffen und abgelöst. Messbelege abgeschlossener Experimente.
- Verlinkt von: Hauptberichte recherche/AVERETH_REISE_\*.md, AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE\*.md, AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md, AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md
- Kanon/Register: ja: ENT-409–417 (neue Architekturrichtung)

<a id="r3-43"></a>

**R3-43 · Lorebook v0.15: Belege (Korpus-Skripte, Messung, ST-Sandbox, Teilberichte, Gegenreview)** · C

- Pfade: `recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/**`
- Begründung: Abgeschlossene Lorebook-Abnahme (d847e975). Spätere Lore kam mit Lebendige Welt. Messbelege archivieren. st_sandbox/check_endfassung_probe3.txt und …probe4.txt sind bytegleich mit check_d847e975_probe3/4.txt (trivial, beim Archivieren entbehrlich).
- Verlinkt von: Hauptbericht recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md, recherche/README.md, AVERETH_WELTERWEITERUNG_PHASE_1/01, AVERETH_LEBENDIGE_WELT/03_ERZAEHLKONTEXT.md
- Kanon/Register: teilweise (Registerverweise auf den Hauptbericht)

<a id="r3-44"></a>

**R3-44 · P03 Kampfgeometrie: Bestandsprobe und HTML-Sichtung** · C

- Pfade: `recherche/AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN/*`
- Begründung: Belege zum umgesetzten Fachplan P03 (.290, ENT-463/464). Die kleine Sichtung zeigt die Positionslinie und ist zusammen mit dem Fachplan zu archivieren.
- Verlinkt von: Hauptbericht recherche/AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md
- Kanon/Register: ja: ENT-463, ENT-464; 02_DESIGN_KANON verlinkt den Fachplan

<a id="r3-45"></a>

**R3-45 · Forschung H: generierte ZUORDNUNG.md (Registerstand 30.11.)** · D1

- Pfade: `recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/ZUORDNUNG.md`
- Begründung: Laut Kopf aus inventar.json erzeugt und nicht von Hand bearbeitet. Inhaltlich abgelöst durch das gepflegte, aus register.json generierte ideenregister/ZUORDNUNG.md. Generierter Zwischenstand, mit inventar.json und pruefe_inventar.py jederzeit reproduzierbar.
- Verlinkt von: README im selben Ordner prüfen; ideenregister verweist auf Forschung H nur allgemein
- Kanon/Register: ja (ideenregister/ZUORDNUNG.md)

<a id="r3-46"></a>

**R3-46 · Forschung H: Ideen- und Entscheidungsinventur, Rohsichtungen, Codebelege, einmalige Registermigration** · C

- Pfade: `recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/**`<br>`recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE/**`<br>`recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/{README.md,VORSCHLAG_04_IDEENKATALOG.md,codebelege.sh,codebelege_ausgabe.md,inventar.json,pruefe_inventar.py}`<br>`recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG/migration.py`
- Begründung: Vollständig in ideenregister/register.json aufgegangen. Laut migration.py ist das Register seit 30.11. die einzige gepflegte Quelle. Historisch relevant, weil register.json codebelege_ausgabe.md 29-mal und 03_GEGENPROBEN als Belege zitiert. Die Pfade im Register müssen beim Verschieben nachgezogen werden.
- Verlinkt von: ideenregister/register.json (codebelege_ausgabe.md, 03_GEGENPROBEN…), ideenregister/REGISTER.md, ideenregister/README.md, 04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md
- Kanon/Register: ja: in register.json überführt (Meta „Zusammenführung der drei H-Berichte“)

<a id="r3-47"></a>

**R3-47 · Forschung B (.276): externe Quellen zu lebendiger Welt und PULSE** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/quellen_extern.md`
- Begründung: Externe Recherche (74 KB) zu Weltsimulation und Ereignisimpulsen. Grundlage für spätere Weltentwicklung, Politik und PULSE über Fachplan B hinaus.
- Verlinkt von: AVERETH_276_FORSCHUNG_G_…/03, AVERETH_FORSCHUNG_I_…/09a, Hauptbericht recherche/AVERETH_276_FORSCHUNG_B_…md
- Kanon/Register: teilweise (Fachplan B im Kanon)

<a id="r3-48"></a>

**R3-48 · Forschung C (.276): externe Recherche zu NPC-Tiefe und Beziehungen** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/EXTERNE_RECHERCHE.md`
- Begründung: Umfangreiche externe Recherche (91 KB) zu NPC-Gedächtnis, Beziehungen und Initiative. Zukunftswert für NPC-Beziehungen und NPC-Kampfhilfe.
- Verlinkt von: Hauptbericht recherche/AVERETH_276_FORSCHUNG_C_…md
- Kanon/Register: teilweise (Fachplan C Stufe C-0 ff. im Kanon)

<a id="r3-49"></a>

**R3-49 · Forschung D (.276): wiedergefundene Ideen, externe Quellen, Beispielabenteuer** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/0[245]_*.md`
- Begründung: Kreative und historische Questideen sowie ein externer Vergleich. Ergänzt die Questforschung für spätere Abenteuerfamilien. Die KREATIVE_QUESTWELT verweist darauf.
- Verlinkt von: AVERETH_KREATIVE_QUESTWELT/WELT.md, II_ABENTEURERLEBEN/\*, AVERETH_QUESTFORSCHUNG/arbeitsnotizen/R3, R4
- Kanon/Register: teilweise (Registervorschlag 06 übernommen)

<a id="r3-50"></a>

**R3-50 · Forschung E (.276): Kampf/Dungeon Solo/Party, Rangprogression F–S, Klassen/Skills/Begleiter, Wirtschaft/Belohnungen, externe Forschung, Rang- und Dungeontabellen** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/0[2-57]_*.md`<br>`recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/daten/TABELLEN_*.md`
- Begründung: Fachliche Grundlage für Rangprogression bis S und für die Wirtschaftsbalance. Das Register zitiert sie mehrfach (02, 03, 04, 05). Zukunftswert für Ränge D–S und Wirtschaft.
- Verlinkt von: ideenregister/register.json (02–05), AVERETH_HANDEL_291/PRUEFBERICHT.md, AVERETH_277_FACHPLAN_E_…/README.md
- Kanon/Register: teilweise: Registereinträge (PROG-, HANDEL-), E-Rang-Kanon .263

<a id="r3-51"></a>

**R3-51 · Forschung G (.276): externe Recherche und Beispiele zu Spielvielfalt und Entdeckungen** · B

- Pfade: `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/0[34]_*.md`
- Begründung: Externe Vorbilder und Beispiele zu Fundstücken, Seltenheit, Wanderhändlern und Dungeonzyklen. Zukunftswert für Dungeons, Entdeckungen und Ausrüstung/Funde.
- Verlinkt von: ideenregister/register.json (03), AVERETH_FORSCHUNG_I_…/09a, 10, AVERETH_WELTERWEITERUNG_PHASE_1/02_KONTINENT.md
- Kanon/Register: teilweise (Register zitiert 03)

<a id="r3-52"></a>

**R3-52 · Forschungen B/C/D/E/G (.276): Ist-Analysen, natürliche Belege, Registervorschläge, Proben, Skripte, Simulationsdaten** · C

- Pfade: `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/{README.md,ergebnisse/*,probes/*}`<br>`recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/{README.md,REGISTERVORSCHLAG.md,register_vorschlag*.{json,py},ausgaben/*,skripte/*}`<br>`recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/{README.md,01_*.md,03_*.md,06_*.md,prototyp/*}`<br>`recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/{README.md,01_*.md,06_*.md,08_*.md,register_patch.py,daten/*.json,natuerlich/*,sim/*}`<br>`recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/{README.md,01_*.md,02_*.md,05_*.md,register_vorschlag*.{json,py},ausgaben/*,skripte/*}`
- Begründung: Arbeitsmaterial und Messbelege der Forschungsrunde .276. Die Registervorschläge sind übernommen, die Ist-Analysen auf .276 sind überholt, und die Simulatoren sind durch Simulator v2 abgelöst. Mehrere Dateien sind in register.json als Belege zitiert und bleiben daher im Archiv (Pfade im Register nachziehen).
- Verlinkt von: ideenregister/register.json und REGISTER.md (u. a. C/REGISTERVORSCHLAG.md, C/ausgaben/exp02, exp06, C/skripte/exp03, exp05, D/06, D/prototyp/ausgabe.txt, E/01, 06, 08, E/daten/companion_results, econ_model, econ_table, grow_results, G/01, 02, G/ausgaben/g02–g06), Hauptberichte recherche/AVERETH_276_FORSCHUNG_\*.md, AVERETH_FACHPLAN_B/README.md
- Kanon/Register: ja: Registervorschläge übernommen (C REGISTERVORSCHLAG, D 06, E 08, G 05 als Quellen im Register)

## R4 · `recherche/`: UI, Bühne, Welt, Karten, Medien und ST-Pakete

1.525 Dateien · 1.742,2 MiB · A 75 · B 539 · C 695 · D1 146 · E 28 · F 42

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [R4-01](#r4-01) | ST-Paket .292 (Atlas) | **D1** | 1 | 98,42 | ENTFERNEN |
| [R4-02](#r4-02) | Atlas-Kartentisch (vier Ebenen) mit Prüfpfaden und Baukasten | **B** | 20 | 13,39 | medien/karten/atlas_kartentisch/ |
| [R4-03](#r4-03) | Atlas-Übernahme und Abnahme .292 | **C** | 12 | 1,59 | archiv/abnahmen/292_atlas/ |
| [R4-04](#r4-04) | ST-Paket .294 (Feinschliff I) | **D1** | 1 | 98,47 | ENTFERNEN |
| [R4-05](#r4-05) | Feinschliff I .294: Abschlussbericht, Vorher/Nachher-Vergleiche, Bestandsprüfung | **C** | 43 | 5,06 | archiv/abnahmen/294_feinschliff_i/ |
| [R4-06](#r4-06) | ST-Pakete .291 (A0-Paket und Handelsprobe) | **D1** | 2 | 84,19 | ENTFERNEN |
| [R4-07](#r4-07) | Offline-Handelsprüfstand und Film | **B** | 2 | 7,69 | medien/ui_buehne/handel_291/ |
| [R4-08](#r4-08) | Handelsprobe 291: Preisgrundlagen, Monsterteil-Einnahmen, Gegenproben | **B** | 1 | 0,02 | bibliothek/wirtschaft_handel/ |
| [R4-09](#r4-09) | Handel .291: Reviewrunde, Übernahme und Abnahme | **C** | 17 | 1,99 | archiv/abnahmen/291_handel/ |
| [R4-10](#r4-10) | Spielgefühl II / Atlas II+III mit Integration .301 | **A** | 71 | 22,30 | bibliothek/ui_buehne/spielgefuehl_ii_301/ (vorerst unverändert am Ort) |
| [R4-11](#r4-11) | ST-Paket .295 mit Installationsanleitung (letztes installierbares Paket auf main) | **F** | 2 | 98,53 | archiv/pakete/295/ oder ENTFERNEN; INSTALLATION.md ggf. als Vorlage nach bibliothek/test_und_qualitaet/ |
| [R4-12](#r4-12) | Laborstudie Gegneranzahl (9.840 Kämpfe) | **B** | 1 | 0,02 | bibliothek/kampf_npc_ki/ |
| [R4-13](#r4-13) | Populationen, Gefahrenmodell, Jagdgründe-Prüfstand und Laborskripte | **B** | 26 | 0,10 | bibliothek/welt_atlas_politik/populationen/ |
| [R4-14](#r4-14) | Autorenreferenz Jagdgründe und 33 Dungeonziele | **B** | 2 | 0,10 | bibliothek/quests_dungeons/ |
| [R4-15](#r4-15) | Lebendige Welt: Übernahme und Abnahme .295 | **C** | 7 | 0,23 | archiv/abnahmen/295_lebendige_welt/ |
| [R4-16](#r4-16) | Lebendige Welt: Gegenreview, Kontextforschung .293 und Fachplan | **C** | 4 | 0,05 | archiv/fachplaene/295_lebendige_welt/ |
| [R4-17](#r4-17) | UI-Experiment Runde I (.290) | **C** | 40 | 6,34 | archiv/forschung/e3_290_bis_305/ui_experiment_I/ |
| [R4-18](#r4-18) | Spielbühne II (.290) mit Filmen und Galerie | **C** | 141 | 42,75 | archiv/forschung/e3_290_bis_305/ui_experiment_II/ |
| [R4-19](#r4-19) | ST-Paket UI-290-III und III-Medienkatalog | **D1** | 2 | 57,36 | ENTFERNEN |
| [R4-20](#r4-20) | Animationsprüfstand III | **D1** | 55 | 27,15 | ENTFERNEN |
| [R4-21](#r4-21) | Originales Nutzerfeedback zum Animationsprüfstand (15.12.2026) mit Auswertung | **A** | 2 | 0,02 | belege/usertests/20261215-ui-pruefstand-III/ |
| [R4-22](#r4-22) | Designerkenntnisse Animation: Fähigkeitsrezepte, Gesten, Bewegung, Effektbaukasten, Figuren | **E** | 6 | 0,05 | bibliothek/ui_buehne/ANIMATION_UND_FIGUREN.md (gemeinsame Fassung; Rest nach archiv/forschung/e3_290_bis_305/) |
| [R4-23](#r4-23) | Spielbühne III (.290): Bericht, 18 Filme, Bilder | **C** | 85 | 53,22 | archiv/forschung/e3_290_bis_305/ui_experiment_III/ |
| [R4-24](#r4-24) | ST-Pakete UI-290-IV, IV-Plus, IV-Plus-Abschluss | **D1** | 3 | 126,21 | ENTFERNEN |
| [R4-25](#r4-25) | Persönliche Sichtprobe IV Plus: gewählte Standardanimationen | **A** | 1 | 0,01 | belege/usertests/20261215-ui-IV-plus-sichtprobe/ |
| [R4-26](#r4-26) | Animationsprüfstand IV (94 Szenen) und Gestentafeln | **B** | 74 | 32,22 | medien/ui_buehne/animationspruefstand_IV/ |
| [R4-27](#r4-27) | Spielbühne IV Plus: Abschlussbericht, Messwerte, 11 Filme, Bilder | **C** | 72 | 56,03 | archiv/forschung/e3_290_bis_305/ui_experiment_IV/ |
| [R4-28](#r4-28) | Claude UI/UX-Designforschung Phase I: Ist-Bilder und Mockups | **C** | 29 | 2,21 | archiv/forschung/e2_251_bis_289/ui_ux_designforschung_claude_I/ |
| [R4-29](#r4-29) | Claude Phase II: Arbeitsstand (Bausteine, Rohbefunde, Skripte) | **D1** | 79 | 2,16 | ENTFERNEN |
| [R4-30](#r4-30) | Claude Phase II: Prototypen (Engine .289), Registerneubewertung, Bilder | **C** | 61 | 12,84 | archiv/forschung/e2_251_bis_289/ui_ux_designforschung_claude_II/ |
| [R4-31](#r4-31) | Erstes persönliches UI-Feedback: Bühne statt Foliant, sechs Planungsvorgaben | **A** | 1 | 0,01 | belege/usertests/20261214-ui-labor-feedback/ |
| [R4-32](#r4-32) | Codex-UI-Labor: Empfehlung Bühne/Foliant, 94 Befunde, GPT-Review | **B** | 3 | 0,04 | bibliothek/ui_buehne/labor_codex/ |
| [R4-33](#r4-33) | Codex-UI-Labor: Prototypen, Bilder, ST-Versuch, Werkzeuge | **C** | 98 | 19,08 | archiv/forschung/e2_251_bis_289/ui_ux_labor_codex/ |
| [R4-34](#r4-34) | Welterweiterung I: Kontinent, fünf Reiche, Atlasentscheidung | **B** | 4 | 0,05 | bibliothek/welt_atlas_politik/kontinent/ |
| [R4-35](#r4-35) | Kontinentkarten (Relief und politisch) mit Werkstatt | **B** | 8 | 23,51 | medien/karten/kontinent/ |
| [R4-36](#r4-36) | Weltbeschreibung je Reich: Landesprofile (Ph. 2), Landschaftsbücher und Ortsbücher (3C) | **E** | 22 | 0,33 | bibliothek/welt_atlas_politik/reiche/&lt;ash\|cael\|dusk\|fang\|nord\|sued\|vale>.md (+ orte.json) |
| [R4-37](#r4-37) | Welterweiterung II: Abnahme und Grundlagen der sieben Landesblätter | **B** | 2 | 0,01 | bibliothek/welt_atlas_politik/landeskarten/ |
| [R4-38](#r4-38) | Sieben Landeskartenpaare (Geo/Politik, PNG und SVG) mit Vorschau und Zeichenquellen | **B** | 62 | 133,65 | medien/karten/landeskarten/ |
| [R4-39](#r4-39) | Ältere Kartentische Phase 3 und 3B | **D1** | 2 | 7,37 | ENTFERNEN |
| [R4-40](#r4-40) | Hochaufgelöste PNG-Renderings der Orts- und Wildnisblätter 3/3B/3C | **F** | 40 | 405,56 | ENTFERNEN (SVG + vorschau + Kartentisch behalten) oder medien/karten/ortsblaetter_png/ |
| [R4-41](#r4-41) | Orts- und Stadtlore: Ashbridge, Startstädte, Herrschaftssitze, Märkte, Wildnis, Vorbereitungsindex, Gebietsdaten | **B** | 17 | 2,18 | bibliothek/welt_atlas_politik/orte_und_staedte/ |
| [R4-42](#r4-42) | Ashbridge-Gestaltungsstudie (Phase 3): Varianten-SVG, Vorschau, Galerien | **C** | 33 | 18,84 | archiv/forschung/e3_290_bis_305/welterweiterung_3_ashbridge/ |
| [R4-43](#r4-43) | Phase 3B: Entscheidungsvorlage und Werkstatt | **C** | 2 | 0,01 | archiv/forschung/e3_290_bis_305/welterweiterung_3b/ |
| [R4-44](#r4-44) | Phase 3B: 23 Stadt- und Gebietsblätter (SVG), Vorschauen, Zeichenwerkzeuge | **B** | 57 | 40,25 | medien/karten/ortsblaetter_3b/ |
| [R4-45](#r4-45) | Phase 3C: Autorenarchiv-Kartentisch (134 Zeichnungen), 101 SVG-Blätter, 103 Vorschauen, Galerie | **B** | 225 | 117,12 | medien/karten/staedte_wildnis_3c/ |
| [R4-46](#r4-46) | ST-Paket .293 (Heldenatelier) | **D1** | 1 | 98,47 | ENTFERNEN |
| [R4-47](#r4-47) | Freigegebener Prototyp Heldenatelier mit gemeinsamer Anprobe und Quellen | **B** | 34 | 12,03 | medien/ui_buehne/heldenatelier/ |
| [R4-48](#r4-48) | Heldenatelier-Studie: Auswertung der drei Entwürfe | **B** | 1 | 0,02 | bibliothek/ui_buehne/heldenatelier/ |
| [R4-49](#r4-49) | Heldenatelier .293: Übernahme, Replay-Prüfung, Abnahme | **C** | 20 | 2,31 | archiv/abnahmen/293_heldenatelier/ |
| [R4-50](#r4-50) | Erste Heldenatelier-Designstudie (drei Entwürfe), Rundgang, Galerie | **C** | 31 | 10,65 | archiv/forschung/e3_290_bis_305/werkstatt_charakter_erststudie/ |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="r4-01"></a>

**R4-01 · ST-Paket .292 (Atlas)** · D1

- Pfade: `recherche/AVERETH_ATLAS/Avereth-292-ST.zip`
- Begründung: Vollpaket aus dem Produktcommit 2d6d393d. Es ist durch .293–.295 überholt und über Branch und Git-Historie vollständig rekonstruierbar. Kein Zentraldokument verlinkt die ZIP, nur der eigene README/UEBERNAHME-Kopf.
- Verlinkt von: AVERETH_ATLAS/README.md, AVERETH_ATLAS/UEBERNAHME.md (Downloadlinks auf Commit-Link umstellen)
- Kanon/Register: ja (ENT-488)

<a id="r4-02"></a>

**R4-02 · Atlas-Kartentisch (vier Ebenen) mit Prüfpfaden und Baukasten** · B

- Pfade: `recherche/AVERETH_ATLAS/Kartentisch.html`<br>`recherche/AVERETH_ATLAS/README.md`<br>`recherche/AVERETH_ATLAS/WERKSTATT.md`<br>`recherche/AVERETH_ATLAS/bilder/**`<br>`recherche/AVERETH_ATLAS/quelle/**`
- Begründung: Freigegebene Entwurfsprobe des Gesamtatlas und Referenz für weitere grafische Verbesserungen. Enthält die Kartendaten gzip-komprimiert als SVG, es gibt keine Base64-Kopien der PNG-Karten. Die 3C-README nennt ihn den aktuellen Kartentisch. quelle/ ist das Baukastenwerkzeug dazu.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md, recherche/MEDIENINDEX.md, ideenregister/register.json, AVERETH_WELTERWEITERUNG_PHASE_3C/README.md
- Kanon/Register: ja (ENT-485, ENT-488)

<a id="r4-03"></a>

**R4-03 · Atlas-Übernahme und Abnahme .292** · C

- Pfade: `recherche/AVERETH_ATLAS/UEBERNAHME.md`<br>`recherche/AVERETH_ATLAS/abnahme/**`
- Begründung: Abnahme eines alten Builds mit ST-Messungen. Die Entscheidung steht in ENT-488 und im Kanon-Abschnitt Gesamtatlas ab .292. Als Beleg archivieren.
- Verlinkt von: 02_DESIGN_KANON.md, 03_AKTUELLER_PROJEKTSTAND.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/MEDIENINDEX.md, ideenregister/register.json
- Kanon/Register: ja (ENT-488, 02 Abschnitt 'Gesamtatlas ab .292')

<a id="r4-04"></a>

**R4-04 · ST-Paket .294 (Feinschliff I)** · D1

- Pfade: `recherche/AVERETH_FEINSCHLIFF_I/Avereth-294-ST.zip`
- Begründung: Vollpaket aus Commit 3c8da461. Es ist durch .295 abgelöst und zu etwa 85 % mit dessen Einträgen identisch. Aus Branch und Historie rekonstruierbar.
- Verlinkt von: README.md Zeile 19, AVERETH_FEINSCHLIFF_I/README.md
- Kanon/Register: ja (ENT-490)

<a id="r4-05"></a>

**R4-05 · Feinschliff I .294: Abschlussbericht, Vorher/Nachher-Vergleiche, Bestandsprüfung** · C

- Pfade: `recherche/AVERETH_FEINSCHLIFF_I/README.md`<br>`recherche/AVERETH_FEINSCHLIFF_I/BESTAND.md`<br>`recherche/AVERETH_FEINSCHLIFF_I/abnahme/**`
- Begründung: Umgesetzt auf A0 und durch spätere Builds überholt, ENT-490 ist im Kanon. BESTAND.md nennt Restfragen, die 03 noch verlinkt. Vor dem Archivieren prüfen, ob sie im Register stehen.
- Verlinkt von: README.md, 02_DESIGN_KANON.md, 03_AKTUELLER_PROJEKTSTAND.md (Bühnenpflege/Restfragen), 06, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-490); Restfragen in BESTAND.md ungeprüft

<a id="r4-06"></a>

**R4-06 · ST-Pakete .291 (A0-Paket und Handelsprobe)** · D1

- Pfade: `recherche/AVERETH_HANDEL_291/Avereth-291-ST.zip`<br>`recherche/AVERETH_HANDEL_291/Avereth-Handel-291-ST.zip`
- Begründung: Beide Pakete sind zu etwa 95 % identisch und stammen aus den Commits c1ab5d84 und 0c17b4f7. Durch .292–.295 vollständig überholt und rekonstruierbar.
- Verlinkt von: recherche/README.md Zeile 61, AVERETH_HANDEL_291/README.md, UEBERNAHME.md
- Kanon/Register: ja (ENT-486)

<a id="r4-07"></a>

**R4-07 · Offline-Handelsprüfstand und Film** · B

- Pfade: `recherche/AVERETH_HANDEL_291/Avereth-Handel.html`<br>`recherche/AVERETH_HANDEL_291/Handelsprobe.mp4`
- Begründung: Freigegebener und übernommener Handelsprototyp in einer Datei mit eingebetteten WebP-Bildern. Er ist weiter eine Referenz für die laufende Handelsarchitektur (Fachplan 11).
- Verlinkt von: recherche/MEDIENINDEX.md, recherche/README.md
- Kanon/Register: ja (ENT-486)

<a id="r4-08"></a>

**R4-08 · Handelsprobe 291: Preisgrundlagen, Monsterteil-Einnahmen, Gegenproben** · B

- Pfade: `recherche/AVERETH_HANDEL_291/PRUEFBERICHT.md`
- Begründung: Enthält Preis- und Einnahmengrundlagen, die über .291 hinaus gelten. 03 nennt ihn als freigegebenen Stand der Handelsreferenz.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md (Handelsreferenz), 06, recherche/README.md, register.json
- Kanon/Register: teilweise (ENT-481, ENT-486)

<a id="r4-09"></a>

**R4-09 · Handel .291: Reviewrunde, Übernahme und Abnahme** · C

- Pfade: `recherche/AVERETH_HANDEL_291/README.md`<br>`recherche/AVERETH_HANDEL_291/UEBERNAHME.md`<br>`recherche/AVERETH_HANDEL_291/Archivproben.json`<br>`recherche/AVERETH_HANDEL_291/ST-A0-291.json`<br>`recherche/AVERETH_HANDEL_291/ST-Proben.json`<br>`recherche/AVERETH_HANDEL_291/pruefe-archiv.mjs`<br>`recherche/AVERETH_HANDEL_291/bilder/**`
- Begründung: Abgeschlossene Übernahme eines alten Builds. Die Regeln stehen in ENT-486 und im Kanon-Abschnitt Bühnenhandel ab .291. Die fünf Beobachtungspunkte für Usertests sollten im Register stehen.
- Verlinkt von: 02_DESIGN_KANON.md, 03 (fünf Handelsfragen), 05, 06, recherche/README.md, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-486)

<a id="r4-10"></a>

**R4-10 · Spielgefühl II / Atlas II+III mit Integration .301** · A

- Pfade: `recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/**`
- Begründung: Jüngste UI-Integration auf A0 (.301). GPT-Gegenreview und persönliche Spielfreigabe stehen laut README und 03 noch aus. Ordner zusammenhalten: SHA256SUMS und Sichtung.html verweisen relativ auf filme/ und bilder/. Medien erst nach der Freigabe nach medien/ui_buehne/ verschieben.
- Verlinkt von: README.md, 03_AKTUELLER_PROJEKTSTAND.md (Bühnenreferenz, .301), 06, recherche/README.md, recherche/MEDIENINDEX.md
- Kanon/Register: nein (keine Übernahmeentscheidung, Freigabe offen)

<a id="r4-11"></a>

**R4-11 · ST-Paket .295 mit Installationsanleitung (letztes installierbares Paket auf main)** · F

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip`<br>`recherche/AVERETH_LEBENDIGE_WELT/INSTALLATION.md`
- Begründung: Jüngstes Vollpaket auf main (Commit c7958ede), aus dem Branch rekonstruierbar. Für .301–.305 gibt es auf main kein Paket. README (Zeile 17) und 03 (Zeile 82) verlinken es noch als bisheriges Paket. INSTALLATION.md enthält allgemeine Updateschritte (Description, Lore, Preset), die für künftige Pakete wiederverwendbar sind.
- Verlinkt von: README.md Zeile 17, 03_AKTUELLER_PROJEKTSTAND.md Zeilen 51/82, 06, recherche/README.md, AVERETH_LEBENDIGE_WELT/README.md + 06_UMSETZUNG.md
- Kanon/Register: ja (ENT-491–493)
- **Frage:** Soll auf main überhaupt noch ein installierbares ST-Paket liegen? Wenn ja: .295 unter archiv/pakete/ behalten, bis ein .30x-Paket oder GitHub-Release existiert? Wenn nein: entfernen und Installation über Branch-Tag oder Release-Asset beschreiben, INSTALLATION.md als allgemeine Updateanleitung weiterführen.

<a id="r4-12"></a>

**R4-12 · Laborstudie Gegneranzahl (9.840 Kämpfe)** · B

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/01_KAMPF_UND_DUNGEONS.md`
- Begründung: Messbasierte Grundlage für Gruppengröße, Zielentscheidung und Flächenfähigkeiten. Nur teilweise über ENT-493 umgesetzt und weiter für NPC-Kampf-KI und Begegnungsdesign wertvoll.
- Verlinkt von: 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md
- Kanon/Register: teilweise (ENT-493)

<a id="r4-13"></a>

**R4-13 · Populationen, Gefahrenmodell, Jagdgründe-Prüfstand und Laborskripte** · B

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/04_POPULATIONEN.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/Jagdgruende.html`<br>`recherche/AVERETH_LEBENDIGE_WELT/labor/**`
- Begründung: Laut eigener Angabe wurden weder Feinde noch Gefahrmodell ins Spiel übernommen, das ist offene Forschung zu Weltentwicklung und PULSE. labor/ ist die Reproduktionsbasis auch für 01 (kampf.mjs, dungeonlauf.mjs). Die beiden byte-identischen CSV buehne.csv und buehne-produkt.csv sind vernachlässigbar.
- Verlinkt von: recherche/MEDIENINDEX.md, recherche/README.md
- Kanon/Register: teilweise (ENT-491–493)

<a id="r4-14"></a>

**R4-14 · Autorenreferenz Jagdgründe und 33 Dungeonziele** · B

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/07_JAGDGRUENDE.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/08_DUNGEONS.md`
- Begründung: Spoiler-Autorenansicht des Produktindex. Nachschlagewerk für künftige Dungeons und Quests.
- Verlinkt von: recherche/README.md, AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md
- Kanon/Register: teilweise (ENT-492, ENT-494)

<a id="r4-15"></a>

**R4-15 · Lebendige Welt: Übernahme und Abnahme .295** · C

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/abnahme/**`
- Begründung: Abnahme eines alten Builds. Der Kanon verweist für die Lebendige Welt ab .295 auf dieses Dokument, daher Link anpassen.
- Verlinkt von: 01, 02_DESIGN_KANON.md, 03 (Zeilen 35/51), 06, README.md, recherche/README.md, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-491–493)

<a id="r4-16"></a>

**R4-16 · Lebendige Welt: Gegenreview, Kontextforschung .293 und Fachplan** · C

- Pfade: `recherche/AVERETH_LEBENDIGE_WELT/README.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/02_SPIELWELT_UND_HELD.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/03_ERZAEHLKONTEXT.md`<br>`recherche/AVERETH_LEBENDIGE_WELT/05_FACHPLAN.md`
- Begründung: Die Forschung auf .293 und der Fachplan sind in .295 umgesetzt, die Nutzerentscheidungen E1–E3 stehen als ENT-491–493 im Register. Umgesetzter Fachplan.
- Verlinkt von: 06, recherche/README.md, register.json
- Kanon/Register: ja (ENT-491–493)

<a id="r4-17"></a>

**R4-17 · UI-Experiment Runde I (.290)** · C

- Pfade: `recherche/AVERETH_UI_EXPERIMENT/**`
- Begründung: Erste abgeschlossene Bühnenrunde, durch II–IV und die A0-Übernahme abgelöst. Die Vorgaben stehen in ENT-466–472.
- Verlinkt von: 02_DESIGN_KANON.md, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-466–472)

<a id="r4-18"></a>

**R4-18 · Spielbühne II (.290) mit Filmen und Galerie** · C

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_II/**`
- Begründung: Abgeschlossene Runde, durch III/IV abgelöst. Die 116 Bilder und 13 Filme dokumentieren Varianten (actor/clear/flash), darunter drei byte-identische Belohnungsbilder. Die Gegenprüfung zu User32 liegt in testrun_10b.
- Verlinkt von: 02_DESIGN_KANON.md, 06, recherche/MEDIENINDEX.md, register.json, testrun_10b/README.md
- Kanon/Register: ja (ENT-469–472)

<a id="r4-19"></a>

**R4-19 · ST-Paket UI-290-III und III-Medienkatalog** · D1

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_III/pakete/**`
- Begründung: Avereth-UI-290-III.zip (Commit b27ca6c6) ist durch IV/IV Plus überholt. Avereth-III-Medien.zip ist ein Ansichtskatalog aus Kulissen-WebP, Rollen-SVG und Tönen, den das Produktwerkzeug tools/media erzeugt. Die Kulissen liegen zusätzlich in IV/pruefstand/scenery. Beides ist rekonstruierbar.
- Verlinkt von: AVERETH_UI_EXPERIMENT_III/README.md (Abschnitt Installation)
- Kanon/Register: ja (ENT-473–475)

<a id="r4-20"></a>

**R4-20 · Animationsprüfstand III** · D1

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_III/pruefstand/**`
- Begründung: 46 von 55 Dateien (alle PNG/WebP-Kulissen, Bildtafeln und Fonts, etwa 28 MB) sind byte-identisch mit IV/pruefstand. Die 9 abweichenden Code-Dateien (index.html, player.js, samples.js, CSS) sind die Vorgängerfassung des IV-Prüfstands und in der Git-Historie enthalten.
- Verlinkt von: AVERETH_UI_EXPERIMENT_III/README.md, USERFEEDBACK_PRUEFSTAND/REVIEW.md, GALERIE.md
- Kanon/Register: ja (ENT-473–475; Nutzerfeedback separat gesichert)

<a id="r4-21"></a>

**R4-21 · Originales Nutzerfeedback zum Animationsprüfstand (15.12.2026) mit Auswertung** · A

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_III/USERFEEDBACK_PRUEFSTAND/**`
- Begründung: Persönlicher Original-Usertext (Userfeedback Spielgefühl …txt, mit SHA-Beleg) und die zugehörige REVIEW.md. Verbindliche Nutzeräußerung, darf nicht verloren gehen.
- Verlinkt von: ideenregister/register.json, AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md, IV/README.md, AVERETH_FEINSCHLIFF_I/BESTAND.md
- Kanon/Register: teilweise (Basis für ENT-477)

<a id="r4-22"></a>

**R4-22 · Designerkenntnisse Animation: Fähigkeitsrezepte, Gesten, Bewegung, Effektbaukasten, Figuren** · E

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_III/ANIMATIONEN.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/GESTEN.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/BEWEGUNG.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/FIGUREN.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/REISE_UND_HANDEL.md`
- Begründung: Sechs kurze, aufeinander aufbauende Fachtexte zu Geste, Form, Ton und Zeiten je Fähigkeit, Gelenkfiguren, Effektteilen und kosmetischer Figur. III/ANIMATIONEN ist teils durch IV/BAUKASTEN überholt. Ein gemeinsames Animations- und Figurenhandbuch erhält das Designwissen für spätere Bühnenarbeit.
- Verlinkt von: 06, recherche/MEDIENINDEX.md, register.json, IV/README.md, IV/ABSCHLUSS.md
- Kanon/Register: teilweise (ENT-475–477)

<a id="r4-23"></a>

**R4-23 · Spielbühne III (.290): Bericht, 18 Filme, Bilder** · C

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_III/README.md`<br>`recherche/AVERETH_UI_EXPERIMENT_III/GALERIE.md`<br>`recherche/AVERETH_UI_EXPERIMENT_III/*.json`<br>`recherche/AVERETH_UI_EXPERIMENT_III/LIESMICH.txt`<br>`recherche/AVERETH_UI_EXPERIMENT_III/RELEASE.log.txt`<br>`recherche/AVERETH_UI_EXPERIMENT_III/index.html`<br>`recherche/AVERETH_UI_EXPERIMENT_III/filme.js`<br>`recherche/AVERETH_UI_EXPERIMENT_III/medien.py`<br>`recherche/AVERETH_UI_EXPERIMENT_III/paket.py`<br>`recherche/AVERETH_UI_EXPERIMENT_III/bilder/**`<br>`recherche/AVERETH_UI_EXPERIMENT_III/filme/**`
- Begründung: Abgeschlossene Runde, in IV Plus und über .291 auf A0 übernommen. Die Filme dokumentieren Zwischenstände der Animation und sind damit historisch, keine freigegebenen Assets.
- Verlinkt von: 02_DESIGN_KANON.md, 06, recherche/MEDIENINDEX.md, register.json, testrun_10b/README.md
- Kanon/Register: ja (ENT-473–475)

<a id="r4-24"></a>

**R4-24 · ST-Pakete UI-290-IV, IV-Plus, IV-Plus-Abschluss** · D1

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_IV/pakete/**`
- Begründung: Drei aufeinanderfolgende Fassungen derselben UI-Phase. Der Abschlussstand 9e570721 liegt auf experiment/290-ui-stage und steckt über .291 im A0-Produkt. Alle drei sind rekonstruierbar. 03 verlinkt nur ABSCHLUSS.md, nicht die ZIP.
- Verlinkt von: recherche/MEDIENINDEX.md Zeile 10, IV/README.md, IV/ABSCHLUSS.md
- Kanon/Register: ja (ENT-477)

<a id="r4-25"></a>

**R4-25 · Persönliche Sichtprobe IV Plus: gewählte Standardanimationen** · A

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md`
- Begründung: Hält die ausdrückliche Nutzerentscheidung zu den Standardanimationen fest (Quelle von ENT-477). Verbindliche Nutzerentscheidung.
- Verlinkt von: 06, ideenregister/register.json, IV/README.md, IV/ABSCHLUSS.md
- Kanon/Register: ja (ENT-477)

<a id="r4-26"></a>

**R4-26 · Animationsprüfstand IV (94 Szenen) und Gestentafeln** · B

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_IV/pruefstand/**`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/gesten/**`
- Begründung: Auf diesem interaktiven Prüfstand hat der Nutzer die Standardanimationen gewählt. Er ist die einzige verbleibende Fassung, nachdem die Duplikate aus III entfernt sind, und dient als Referenz für spätere Animationsarbeit.
- Verlinkt von: IV/ABSCHLUSS.md, IV/GALERIE.md, IV/GESTEN.md
- Kanon/Register: ja (ENT-477)

<a id="r4-27"></a>

**R4-27 · Spielbühne IV Plus: Abschlussbericht, Messwerte, 11 Filme, Bilder** · C

- Pfade: `recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.json`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/README.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/GALERIE.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/TESTS.md`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/{FILME,HOST,PLUS,PROBEN}.json`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/RELEASE.log.txt`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/index.html`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/filme.js`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/paket.py`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/spielproben.py`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/bilder/**`<br>`recherche/AVERETH_UI_EXPERIMENT_IV/filme/**`
- Begründung: Die erste UI-Phase ist abgeschlossen und über .291 in A0 übernommen. Die 11 Filme halten laut README frühere Fassungen fest. 03 (UI-Referenz) und der Kanon (persönliche Standards) verlinken ABSCHLUSS.md, daher Links anpassen.
- Verlinkt von: 02_DESIGN_KANON.md Zeile 361, 03 Zeilen 29/52, 06, 07 Zeile 16, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-476, ENT-477)

<a id="r4-28"></a>

**R4-28 · Claude UI/UX-Designforschung Phase I: Ist-Bilder und Mockups** · C

- Pfade: `recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/**`
- Begründung: Vorstufe auf .289. Laut MEDIENINDEX ist sie kein laufender Auftrag, die Designrichtung (Bühne) entschied das Codex-Labor. Der Hauptbericht liegt als lose Datei außerhalb dieses Teilbestands und sollte mitwandern.
- Verlinkt von: recherche/README.md (über losen Hauptbericht)
- Kanon/Register: ja (UI-31, Labor-Entscheidung)

<a id="r4-29"></a>

**R4-29 · Claude Phase II: Arbeitsstand (Bausteine, Rohbefunde, Skripte)** · D1

- Pfade: `recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/arbeitsstand/**`
- Begründung: Arbeitskopien und Zwischenbausteine eines angehaltenen Auftrags. Der Bericht ist laut ARBEITSSTAND_FORTSETZUNG inhaltlich fertig, eine Fortsetzung ist laut MEDIENINDEX nicht vorgesehen. Kein externer Verweis.
- Verlinkt von: PHASE2/README.md, ARBEITSSTAND_FORTSETZUNG.md (Hinweis streichen)
- Kanon/Register: nicht relevant

<a id="r4-30"></a>

**R4-30 · Claude Phase II: Prototypen (Engine .289), Registerneubewertung, Bilder** · C

- Pfade: `recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/{README.md,ARBEITSSTAND_FORTSETZUNG.md,PRUEFPROTOKOLL_GPT_PUNKTE.md,QUELLEN.md,REGISTER_NEUBEWERTUNG.md}`<br>`recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/{bilder,daten,prototypen,register_details,werkzeuge}/**`
- Begründung: Nicht freigegebene Vorstufe. Die Registerneubewertung (205 Einträge) wurde nur vorgeschlagen und nie angewendet. prototypen/engine/chats.js (2 MB) sowie proto.css, drei JS-Module und zwei Werkzeuge sind byte-identisch mit dem Codex-Labor. Für ein Archiv ist das tolerierbar.
- Verlinkt von: recherche/README.md (über losen Hauptbericht)
- Kanon/Register: nein (Vorschläge nicht angewendet)

<a id="r4-31"></a>

**R4-31 · Erstes persönliches UI-Feedback: Bühne statt Foliant, sechs Planungsvorgaben** · A

- Pfade: `recherche/AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md`
- Begründung: Verbindliche Nutzerentscheidung zur Designrichtung, auf die der Kanon (UI-31) und die Roadmap direkt verweisen.
- Verlinkt von: 02_DESIGN_KANON.md, 06, 07 Zeile 12, recherche/MEDIENINDEX.md, register.json, AVERETH_UI_EXPERIMENT/START.md
- Kanon/Register: ja (UI-31, 02 Zeile 340)

<a id="r4-32"></a>

**R4-32 · Codex-UI-Labor: Empfehlung Bühne/Foliant, 94 Befunde, GPT-Review** · B

- Pfade: `recherche/AVERETH_UI_UX_LABOR_CODEX/README.md`<br>`recherche/AVERETH_UI_UX_LABOR_CODEX/BEFUNDE.md`<br>`recherche/AVERETH_UI_UX_LABOR_CODEX/GPT_REVIEW.md`
- Begründung: Allgemeine Designerkenntnisse zu Lesespalte, Zielwahl, Breakpoints und Bücherdarstellung, die über die gewählte Richtung hinaus nützlich sind.
- Verlinkt von: 06, 07 Zeile 12, recherche/MEDIENINDEX.md, recherche/README.md
- Kanon/Register: teilweise (UI-31)

<a id="r4-33"></a>

**R4-33 · Codex-UI-Labor: Prototypen, Bilder, ST-Versuch, Werkzeuge** · C

- Pfade: `recherche/AVERETH_UI_UX_LABOR_CODEX/PRUEFUNG.md`<br>`recherche/AVERETH_UI_UX_LABOR_CODEX/galerie.html`<br>`recherche/AVERETH_UI_UX_LABOR_CODEX/{bilder,daten,prototypen,st,werkzeuge}/**`
- Begründung: Spielbares Forschungsergebnis auf .289, dessen Richtung in die UI-Experimente I–IV übergegangen ist. Diese Kopie von chats.js bleibt als Originalfassung erhalten.
- Verlinkt von: AVERETH_UI_UX_LABOR_CODEX/README.md
- Kanon/Register: ja (UI-31)

<a id="r4-34"></a>

**R4-34 · Welterweiterung I: Kontinent, fünf Reiche, Atlasentscheidung** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_1/{README.md,01_WELTGRUNDLAGEN.md,02_KONTINENT.md,03_ATLAS.md}`
- Begründung: Grundlage für Weltlore und Politik (Hochwasser, Grenzen, Machtbeziehungen). 03_ATLAS ist laut 03 die Fachquelle der Atlastrennung. Wertvoll für Weltentwicklung und Politik.
- Verlinkt von: 03 Zeilen 53/62, 07 Zeile 28, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-478, ENT-479)

<a id="r4-35"></a>

**R4-35 · Kontinentkarten (Relief und politisch) mit Werkstatt** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_1/{Avereth.png,Avereth.svg,Grenzstudie.png,Grenzstudie.svg,Uebersicht.png,04_KARTENWERKSTATT.md}`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_1/quelle/**`
- Begründung: Einzigartige, angenommene Karten. ENT-480 verlangt dauerhaften Erhalt beider Ansichten. Uebersicht.png ist eine kleinere Vorschau (4 MB) der Reliefkarte.
- Verlinkt von: recherche/MEDIENINDEX.md, register.json, Phase 2 README
- Kanon/Register: ja (ENT-479, ENT-480)

<a id="r4-36"></a>

**R4-36 · Weltbeschreibung je Reich: Landesprofile (Ph. 2), Landschaftsbücher und Ortsbücher (3C)** · E

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_2/blaetter/**`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/beschreibungen/**`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/orte/**`
- Begründung: Je Reich gibt es drei getrennte Schichten: Profil mit Spielideen F–S, Landschaftsbuch und Ortsbuch, jeweils für 7 Reiche. Sie ergänzen sich ohne Byte-Duplikate. Pro Reich ein gemeinsames Landesbuch wäre die schlanke Fassung für Welt, Politik und Quests. orte.json bleibt als Daten daneben.
- Verlinkt von: Phase-2-README (Tabelle), 3C-README/GALERIE, Phase 3/02_MARK.md
- Kanon/Register: teilweise (ENT-482, ENT-484)

<a id="r4-37"></a>

**R4-37 · Welterweiterung II: Abnahme und Grundlagen der sieben Landesblätter** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_2/README.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_2/01_GRUNDLAGEN.md`
- Begründung: Begründung und Verbindlichkeit der angenommenen Ebene 2 mit Gebietsprofil-Index. Weiter die Referenz für Weltausbau.
- Verlinkt von: 03 Zeile 54, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-480, ENT-482, ENT-483)

<a id="r4-38"></a>

**R4-38 · Sieben Landeskartenpaare (Geo/Politik, PNG und SVG) mit Vorschau und Zeichenquellen** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_2/{GALERIE.md,02_WERKSTATT.md}`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_2/{karten,vorschau,quelle}/**`
- Begründung: Angenommene, einzigartige Karten (ENT-482). PNG mit 6–11 MB sind Renderings der SVG. Bei angenommenen Karten trotzdem behalten. quelle/profile/\*.md sind Kurzprofile als Zeicheneingaben und nicht identisch mit blaetter/.
- Verlinkt von: 03 Zeile 54 (GALERIE), recherche/MEDIENINDEX.md
- Kanon/Register: ja (ENT-482)

<a id="r4-39"></a>

**R4-39 · Ältere Kartentische Phase 3 und 3B** · D1

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3/Kartentisch.html`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/Kartentisch.html`
- Begründung: Die Kartentische enthalten die Zeichnungen gzip-komprimiert. Der 3C-Kartentisch umfasst laut 3C-README alle 134 Zeichnungen einschließlich der 33 aus 3B und der 10 aus Phase 3, und Erinnerungen und Textentwurf funktionieren dort weiter. Vollständig redundant.
- Verlinkt von: recherche/MEDIENINDEX.md Zeilen 24/25, Phase-3- und 3B-README
- Kanon/Register: ja (ENT-483–485)

<a id="r4-40"></a>

**R4-40 · Hochaufgelöste PNG-Renderings der Orts- und Wildnisblätter 3/3B/3C** · F

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3/karten/*.png`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/karten/*.png`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/karten/*.png`
- Begründung: 40 PNG mit je etwa 8–11 MB (425 MB, der größte Einzelposten des Teilbestands). Jede ist ein Rendering der daneben liegenden SVG. Die Zeichnungen stecken zusätzlich im 3C-Kartentisch und als Platten im Produkt (src/ui/stage/world/plates). Vorschaubilder liegen in vorschau/. Phase 3 zeigt nur Vergleichsvarianten (frueh/spaet, riss_kern/teil, plan/bild).
- Verlinkt von: Phase 3 README/STADT.md/UMLAND.md, 3B README, 3C GALERIE.md (Bildlinks)
- Kanon/Register: ja (ENT-483–485, ENT-488)
- **Frage:** Sollen die hochaufgelösten PNG-Renderings der Ortsblätter (Phase 3/3B/3C, 425 MB) aus dem aktuellen Baum entfernt werden? SVG-Quellen, Vorschaubilder, 3C-Kartentisch und Git-Historie bleiben erhalten, die Galerie-Links würden auf SVG oder Vorschau umgestellt. Oder sind die PNG als fertige Bildfassungen gewünscht?

<a id="r4-41"></a>

**R4-41 · Orts- und Stadtlore: Ashbridge, Startstädte, Herrschaftssitze, Märkte, Wildnis, Vorbereitungsindex, Gebietsdaten** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3/01_ASHBRIDGE.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3/02_MARK.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/{01_HEIMKEHR,02_START,03_SITZE,04_MAERKTE,05_WILDNIS,06_INDEX,07_ENTWURF}.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/01_ENTWURF.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/**`
- Begründung: Fünf Herrschaftsformen, Stadtleben, Heimkehrmotive und Vorbereitungstiefe sind Grundlage für Weltentwicklung, Politik, Quests und Wiederkehr. Die Einzeltexte sind kaum im Kanon verankert. gebiete/\*.json sind redaktionelle Gebietsdaten.
- Verlinkt von: recherche/MEDIENINDEX.md, register.json, 3C-README
- Kanon/Register: teilweise (ENT-484, ENT-485)

<a id="r4-42"></a>

**R4-42 · Ashbridge-Gestaltungsstudie (Phase 3): Varianten-SVG, Vorschau, Galerien** · C

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3/{README.md,03_GESTALTUNG.md,04_WERKSTATT.md,STADT.md,UMLAND.md}`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3/karten/*.svg`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3/{vorschau,quelle}/**`
- Begründung: Die Auswahlstudie mit Vergleichsvarianten (Vogelschau/Grundriss, 4/9/16 Anker, Ankunft/Heimkehr) ist durch 3B/3C und den Atlas (ENT-488) abgelöst. Die Zeichnungen stecken auch im 3C-Kartentisch, die Reviewbeschlüsse stehen in ENT-482/483.
- Verlinkt von: 03 Zeile 56, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-482, ENT-483)

<a id="r4-43"></a>

**R4-43 · Phase 3B: Entscheidungsvorlage und Werkstatt** · C

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/README.md`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/08_WERKSTATT.md`
- Begründung: Die Vorlage gehört zum entfernten 3B-Kartentisch und ist durch 3C und den Atlas abgelöst.
- Verlinkt von: 03 Zeile 56, recherche/MEDIENINDEX.md
- Kanon/Register: ja (ENT-484)

<a id="r4-44"></a>

**R4-44 · Phase 3B: 23 Stadt- und Gebietsblätter (SVG), Vorschauen, Zeichenwerkzeuge** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/karten/*.svg`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3B/{vorschau,quelle}/**`
- Begründung: Einzigartige, bearbeitbare Kartenzeichnungen (Glassmere, Cinder Throne, Thornheart …), die Grundlage des Atlas sind. Ohne PNG etwa 42 MB.
- Verlinkt von: 3B-README (nach Archivierung auf neuen Pfad umstellen)
- Kanon/Register: ja (ENT-484, ENT-488)

<a id="r4-45"></a>

**R4-45 · Phase 3C: Autorenarchiv-Kartentisch (134 Zeichnungen), 101 SVG-Blätter, 103 Vorschauen, Galerie** · B

- Pfade: `recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/{README.md,GALERIE.md,02_WERKSTATT.md,Kartentisch.html}`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/karten/*.svg`<br>`recherche/AVERETH_WELTERWEITERUNG_PHASE_3C/{vorschau,quelle}/**`
- Begründung: Vollständigste Kartensammlung einschließlich verborgenen Autorenwissens. Sie macht die Kartentische aus 3 und 3B überflüssig und ist eine einzigartige kreative Grundlage des Atlas. quelle/haeuser.txt ist Zeicheneingabe, kein Nutzertext.
- Verlinkt von: 03 Zeile 56 (README, GALERIE, Kartentisch), recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-484, ENT-485, ENT-488)

<a id="r4-46"></a>

**R4-46 · ST-Paket .293 (Heldenatelier)** · D1

- Pfade: `recherche/AVERETH_WERKSTATT_CHARAKTER/Avereth-293-ST.zip`
- Begründung: Vollpaket, durch .294 und .295 abgelöst und aus Branch und Historie rekonstruierbar. Kein Zentraldokument verlinkt die ZIP direkt.
- Verlinkt von: AVERETH_WERKSTATT_CHARAKTER/README.md, UEBERNAHME.md
- Kanon/Register: ja (ENT-489)

<a id="r4-47"></a>

**R4-47 · Freigegebener Prototyp Heldenatelier mit gemeinsamer Anprobe und Quellen** · B

- Pfade: `recherche/AVERETH_WERKSTATT_CHARAKTER/Heldenatelier.html`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/SAGA.md`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/saga/**`
- Begründung: Laut 03 und ENT-489 freigegebener Prototyp. Die Datei bettet 13 WebP ein. Er ist Referenz für die laufende Ausrüstungsforschung. saga/ enthält Quellen und Ansichten dazu.
- Verlinkt von: 03 Zeile 58, 06, recherche/MEDIENINDEX.md, register.json, AVERETH_FEINSCHLIFF_I/\*, AVERETH_WELTERWEITERUNG_PHASE_3B/01_HEIMKEHR.md
- Kanon/Register: ja (ENT-487, ENT-489)

<a id="r4-48"></a>

**R4-48 · Heldenatelier-Studie: Auswertung der drei Entwürfe** · B

- Pfade: `recherche/AVERETH_WERKSTATT_CHARAKTER/AUSWERTUNG.md`
- Begründung: Designerkenntnisse zu Fortschrittsdarstellung (Sternbild), Entscheidungszeitpunkt und Fundgeschichten. Teils neue Regeln, die noch offen sind, daher wertvoll für Progression und UI.
- Verlinkt von: AVERETH_WERKSTATT_CHARAKTER/README.md (Bildlinks auf archiviertes bilder/ umstellen)
- Kanon/Register: teilweise (ENT-487)

<a id="r4-49"></a>

**R4-49 · Heldenatelier .293: Übernahme, Replay-Prüfung, Abnahme** · C

- Pfade: `recherche/AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/BESTAND.md`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/PRUEFUNG.json`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/abnahme/**`
- Begründung: Abnahme eines alten Builds. Die Entscheidung steht in ENT-489 und im Kanon. 03 nutzt REPLAY_293 als Messbeleg für Handelsfolgen.
- Verlinkt von: README.md Zeile 19, 02_DESIGN_KANON.md, 03 Zeilen 35/58, 06, recherche/MEDIENINDEX.md, register.json, AVERETH_TESTKONSOLIDIERUNG/01+03
- Kanon/Register: ja (ENT-489)

<a id="r4-50"></a>

**R4-50 · Erste Heldenatelier-Designstudie (drei Entwürfe), Rundgang, Galerie** · C

- Pfade: `recherche/AVERETH_WERKSTATT_CHARAKTER/README.md`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/Avereth.html`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/Rundgang.mp4`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/.gitattributes`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/bilder/**`<br>`recherche/AVERETH_WERKSTATT_CHARAKTER/quelle/**`
- Begründung: Die Variantenstudie ist durch den freigegebenen Prototyp Heldenatelier.html abgelöst. Als verworfene Varianten archivieren. .gitattributes (-diff für beide HTML) bei beiden Zielorten mitführen.
- Verlinkt von: 06, recherche/MEDIENINDEX.md, register.json
- Kanon/Register: ja (ENT-487)

## T · `testrun_10b/`: Usertests, automatisierte Läufe, Testarchiv

10.730 Dateien · 945,3 MiB · A 144 · C 5.559 · D1 13 · D2 2.834 · F 2.180

| ID | Gruppe | Kat. | Dateien | MiB | Ziel |
|---|---|:-:|---:|---:|---|
| [T-01](#t-01) | Testbasis-Index (aktuelle Tests + historische Tabellen) | **A** | 1 | 0,01 | belege/README.md (neu gegliedert: usertests / messungen / Verweis archiv/testlaeufe) |
| [T-02](#t-02) | Vergleichsmessungen (Laufzeit/Kosten/Token, .204–.276) | **A** | 4 | 0,02 | belege/messungen/durchschnittsmessungen/ |
| [T-03](#t-03) | Phase II-B UI-Naturtest .298 (aktueller KI-Lauf, 146 Eingaben) | **A** | 114 | 7,88 | belege/messungen/naturtest_298_ui/ (Abweichung: einen eigenen Unterordner belege/naturtests/ gibt es in der Vorgabe nicht) |
| [T-04](#t-04) | Persönliche Usertests User31 (.289, Architektur-Spielabnahme), User32/33 (.290 Bühne), User34 (.298) | **A** | 25 | 3,02 | belege/usertests/ |
| [T-05](#t-05) | Persönliche Usertests User08–User30 (.205–.288, vor der Spielbühne) | **C** | 521 | 117,66 | belege/usertests/ (optional Unterordner vor_buehne/; Ordnernamen unverändert) |
| [T-06](#t-06) | Persönliche Usertests User01–User07 (Okt./Nov., .95–.204) | **C** | 80 | 19,71 | belege/usertests/ (Unterordner e1_bis_250/) |
| [T-07](#t-07) | Helper-Laufserie .211 (Reviews, Vergleich mit Usertests) | **C** | 6 | 0,07 | archiv/testlaeufe/e1_bis_250/ |
| [T-08](#t-08) | Modellserien 24.11. (.208–.211: trust-b/c, kontinuitaet-a/b/pilot/fokus/zusatz-wren, langzeit-211): README, Reviews, JSON | **C** | 266 | 1,95 | archiv/testlaeufe/e1_bis_250/ |
| [T-09](#t-09) | Modellserien 24.11.: Rohdaten (jsonl.gz-Chats, log.gz, json.gz) | **D2** | 316 | 46,08 | ENTFERNEN |
| [T-10](#t-10) | Modellserie 27.11. A–Z/AA–AM + Baumnamen (.222–.251, 65 Läufe): README und SOURCE_MANIFEST | **C** | 143 | 0,21 | archiv/testlaeufe/e1_bis_250/openrouter-20261127/ |
| [T-11](#t-11) | Modellserie 27.11.: Rohdaten (Replay-Quellen des Modern-Korpus) | **F** | 1.590 | 45,22 | ENTFERNEN (nur Git-Historie, z.B. gepinnter Stand 5138718a oder ae6ad48f) oder archiv/testlaeufe/e1_bis_250/openrouter-20261127/ unverändert |
| [T-12](#t-12) | Läufe 28.11. (.262 Fundament, .263 E-Rang, .264 Ortsidentität, .265 Narrator-A/B, .268 User18-A/B): README, A/B-Texte, JSON | **C** | 45 | 0,49 | archiv/testlaeufe/e2_251_bis_289/ |
| [T-13](#t-13) | Läufe 28.11.: Rohdaten (raw-\*.gz, jsonl.gz, log.gz, tar.gz) | **D2** | 526 | 25,28 | ENTFERNEN |
| [T-14](#t-14) | OR282-Naturserie (.282): README, Reviews, Neubewertung | **C** | 55 | 0,97 | archiv/testlaeufe/e2_251_bis_289/ |
| [T-15](#t-15) | OR282-Naturserie: Rohdaten (9 Kampagnen-tar.xz, Journal) | **D2** | 10 | 17,94 | ENTFERNEN |
| [T-16](#t-16) | Reiseexperimente ABC / ABC2 / OPT (.284–.286): README, Auswertung, JSON, json.xz/md.xz, Skripte | **C** | 387 | 12,60 | archiv/testlaeufe/e2_251_bis_289/ |
| [T-17](#t-17) | Reiseexperimente: Rohdaten (Chats, Chat-Completions, Logs) | **D2** | 83 | 25,04 | ENTFERNEN |
| [T-18](#t-18) | Architekturvergleich .287: Codex-A/B, Claude K1–K3, Codex-Konsolidierung: Auswertung, Blindlesungen (tsv), Messung, Technik-JSON, Werkzeuge | **C** | 1.957 | 18,60 | archiv/testlaeufe/e2_251_bis_289/ |
| [T-19](#t-19) | Architekturvergleich .287: Rohdaten (Screens, Server-Logs, Chats) | **D2** | 1.128 | 65,26 | ENTFERNEN |
| [T-20](#t-20) | Codex-Konsolidierung: Modern-Prompt-Dumps (5 × ~8,4 MiB) | **D1** | 10 | 42,50 | ENTFERNEN |
| [T-21](#t-21) | Naturtests .287 (Architektur, Mechanik, Nutzertest D1–D7): README, Auswertung, Messung, Profil, digest.md/report.md je Kampagne, json.xz-Metadaten (calls, run, evaluation, events) | **C** | 1.934 | 42,32 | archiv/testlaeufe/e2_251_bis_289/ |
| [T-22](#t-22) | Naturtests .287: Screens und Server-Logs | **D2** | 713 | 89,62 | ENTFERNEN |
| [T-23](#t-23) | Naturtests .287: Chat-, Chat-Completions- und Player-Rohkorpus | **F** | 590 | 42,95 | belege/messungen/runner_korpus_287/ oder ENTFERNEN (nur Git-Historie) |
| [T-24](#t-24) | Laufarchiv-Index und Batch-Archivmanifest | **C** | 2 | 0,02 | archiv/testlaeufe/e1_bis_250/ |
| [T-25](#t-25) | Frühe Balance- und F→E-Skalierungsstudien (26.–28.10.) | **C** | 3 | 0,09 | archiv/forschung/e1_bis_250/ |
| [T-26](#t-26) | Einzelruns 1–22 (24.–26.10.): REVIEW.md, Gegenreviews, Patch-Reviews | **C** | 33 | 0,45 | archiv/testlaeufe/e1_bis_250/einzelruns/ |
| [T-27](#t-27) | Einzelruns 1–22: Original-ZIPs | **D2** | 18 | 165,19 | ENTFERNEN |
| [T-28](#t-28) | Batches 1–28 (27.10.–03.11.): REVIEW, Reports, evaluation/run.json, MANIFEST.json | **C** | 83 | 1,61 | archiv/testlaeufe/e1_bis_250/batches/ |
| [T-29](#t-29) | Batches: Original-Archive (19 tar.xz, 8-teiliges ZIP Batch 22, 2 ZIPs, gz-Originale) | **D2** | 38 | 143,31 | ENTFERNEN |
| [T-30](#t-30) | NPC-/PULSE-Läufe .174–.191: Reviews, Fachplan Pilot01, Gegenreviews, evaluation/run/npc-pulse | **C** | 28 | 0,60 | archiv/testlaeufe/e1_bis_250/npc_pulse/ |
| [T-31](#t-31) | NPC-Lauf .174: Originalarchiv | **D2** | 1 | 0,68 | ENTFERNEN |
| [T-32](#t-32) | Autonome Codex-Kampagne .204 (Glassmere/Glimmerdeep): README, Review, Kennzahlen, Originalchat | **C** | 7 | 0,17 | archiv/testlaeufe/e1_bis_250/ |
| [T-33](#t-33) | Codex .204: Laufdaten-Archiv | **D2** | 1 | 7,15 | ENTFERNEN |
| [T-34](#t-34) | Camp-Gegencheck zu User07 (OpenRouter) | **C** | 9 | 0,62 | archiv/testlaeufe/e1_bis_250/ |
| [T-35](#t-35) | Prüf-/Entpackskript für Batch-Archive | **D1** | 1 | 0,00 | ENTFERNEN |
| [T-36](#t-36) | User29-Vorbereitungsordner (Weiterleitungs-Stub) | **D1** | 2 | 0,00 | ENTFERNEN |

**Einzelnachweise** (Pfade, Begründung, Verweise, offene Fragen)

<a id="t-01"></a>

**T-01 · Testbasis-Index (aktuelle Tests + historische Tabellen)** · A

- Pfade: `testrun_10b/README.md`
- Begründung: Zentraler Index für die Usertests (User32–34, II-B .298) und für die Grenze aus Testarchitektur 2.0. Er mischt aktuelle und historische Läufe und muss nach dem Umzug neu geschrieben werden: aktueller Teil plus Verweis auf das Archiv.
- Verlinkt von: README.md, 01_ARBEITSWEISE_GPT_CODEX.md, 03_AKTUELLER_PROJEKTSTAND.md, ideenregister/register.json (PROZ-01), recherche/README.md
- Kanon/Register: ja, PROZ-01 verweist auf diese Datei

<a id="t-02"></a>

**T-02 · Vergleichsmessungen (Laufzeit/Kosten/Token, .204–.276)** · A

- Pfade: `testrun_10b/durchschnittsmessungen/**`
- Begründung: Echte Messbelege, verlinkt aus README und 01, im Register als PROZ-04 und TECH-01 geführt. Der Text bezeichnet sich noch als 'aktuelle Messbasis .276' und ist damit inhaltlich veraltet. Er sollte beim Umzug einen Verweis auf die aktuelle Messung recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/MESSUNGEN.md erhalten.
- Verlinkt von: README.md, 01_ARBEITSWEISE_GPT_CODEX.md, ideenregister/register.json, recherche/AVERETH_277_FORSCHUNG_F_…, recherche/AVERETH_268_GPT_GEGENREVIEW_…
- Kanon/Register: ja, PROZ-04 und TECH-01

<a id="t-03"></a>

**T-03 · Phase II-B UI-Naturtest .298 (aktueller KI-Lauf, 146 Eingaben)** · A

- Pfade: `testrun_10b/openrouter-20261216-ui-naturtest/**`
- Begründung: Einziger KI-geführter Lauf auf dem aktuellen Stand. Verlinkt aus 03 und 06 und Datenbasis laufender Forschung (Gesamtarchitektur 298, Kontext-Modellarchitektur, deren replay300/narr300-Werkzeuge ihn lesen). Die Rohdaten (6,75 MiB gz) bleiben vorerst, weil sie aktuell sind.
- Verlinkt von: 03_AKTUELLER_PROJEKTSTAND.md, 06_PATCH10B_MASTERPLAN_UND_REVIEWS.md, recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/\*, recherche/AVERETH_KONTEXT_MODELLARCHITEKTUR/werkzeuge/\*
- Kanon/Register: nicht nötig (aktueller Beleg)

<a id="t-04"></a>

**T-04 · Persönliche Usertests User31 (.289, Architektur-Spielabnahme), User32/33 (.290 Bühne), User34 (.298)** · A

- Pfade: `testrun_10b/user-20261214-061727-289/**`<br>`testrun_10b/user-20261214-180151-290/**`<br>`testrun_10b/user-20261215-024428-290/**`<br>`testrun_10b/user-20261216-071037-298/**`
- Begründung: Originale mit Nutzerbeobachtungen. User31 enthält die verbindliche Architektur-Spielabnahme vom 14.12. (Originale auf Nutzerwunsch nicht auf main), User32–34 bilden die aktuelle Testbasis. Hier gibt es keine Arbeitskopien und keine Duplikate.
- Verlinkt von: 01, 02_DESIGN_KANON.md, 03, 06, 07_ROADMAP, ideenregister/register.json, recherche/MEDIENINDEX.md, recherche/AVERETH_UI_EXPERIMENT_II/III README
- Kanon/Register: ja: ENT-471–475, UI-31, WELT-32, WELT-13, NPC-02; User31 wird in 02 und 07 genannt

<a id="t-05"></a>

**T-05 · Persönliche Usertests User08–User30 (.205–.288, vor der Spielbühne)** · C

- Pfade: `testrun_10b/user-202611*/**`<br>`testrun_10b/user-2026120*/**`<br>`testrun_10b/user-2026121[23]-*/**`
- Begründung: Laut Testarchitektur 2.0 historisch, aber originale Nutzerbelege und Quelle vieler ENT-Entscheidungen. Deshalb erhalten und nicht löschen. Es gibt keine byte-identischen Kopien. Kumulative Exporte (Snapshots in user-288 und user-290, chat_02 in user-287) überlappen im Präfix, sind aber getrennte Originale. Die geteilten ST-Logs (\*.bin mit restore_log.py) sind die einzige Form. Die Probe- und Gegenreview-Skripte (~2,8 MiB, 194 Dateien) sind klein und gehören zu den Reviews.
- Verlinkt von: ideenregister/register.json (über 70 Fundstellen), REGISTER.md, 02_DESIGN_KANON.md (user-276), 06, testrun_10b/README.md, recherche/README.md, recherche/AVERETH_USER30_KORREKTURPATCH_289_…
- Kanon/Register: ja: z.B. user-276 25 IDs (ENT-40, 69–72, 116, KAMPF-08/09), user-277 ENT-273–276, user-283 QUEST-01/04–08, ENT-400/401, user-286 ENT-406–408, user-287 ENT-447–454, user-288 ENT-456–462

<a id="t-06"></a>

**T-06 · Persönliche Usertests User01–User07 (Okt./Nov., .95–.204)** · C

- Pfade: `testrun_10b/archiv/user-*/**`
- Begründung: Originale persönlicher Tests der ersten Architektur mit Nutzerfeedback, Reviews und wenigen Screenshots. Als Belege erhalten, auch wenn sie inhaltlich überholt sind. Klein, keine Duplikate.
- Verlinkt von: testrun_10b/archiv/README.md, patch_plans_10b/\* (u.a. USER07_B_…, REVIEW_USER07_204_C_…)
- Kanon/Register: teilweise (Altentscheidungen, im Register über archiv/README, KAMPF-10)

<a id="t-07"></a>

**T-07 · Helper-Laufserie .211 (Reviews, Vergleich mit Usertests)** · C

- Pfade: `testrun_10b/openrouter-helper-laufserie-20261124/**`
- Begründung: Abgeschlossene Auswertung der Helper-Läufe .211 ohne Rohdaten, umgesetzt in der Abnahme .212.
- Verlinkt von: tools/maintenance/import_helper_runs.ps1 (Pfad im Skript), recherche/AVERETH_212_FACH_UND_ABNAHME.md, recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md, testrun_10b/archiv/README.md
- Kanon/Register: teilweise (Abnahme in recherche/AVERETH_212_FACH_UND_ABNAHME.md)

<a id="t-08"></a>

**T-08 · Modellserien 24.11. (.208–.211: trust-b/c, kontinuitaet-a/b/pilot/fokus/zusatz-wren, langzeit-211): README, Reviews, JSON** · C

- Pfade: `testrun_10b/openrouter-20261124-*/** außer *.gz, *.xz`
- Begründung: Grundlage abgeschlossener Kontinuitäts- und Langzeitentscheidungen .209–.211. Die Auswertung steht in recherche/AVERETH_210_KONTINUITAET.md, AVERETH_211_\* und kontinuitaet_209/210/211.
- Verlinkt von: recherche/AVERETH_210_KONTINUITAET.md, AVERETH_211_NATUERLICHER_LANGZEITVERGLEICH.md, AVERETH_211_SPIELKONTINUITAET_OFFLINE.md, recherche/kontinuitaet_2xx/\*, recherche/gegenreview_275/proben/\*, testrun_10b/archiv/README.md
- Kanon/Register: teilweise (Ergebnisse in den recherche-Berichten .210/.211)

<a id="t-09"></a>

**T-09 · Modellserien 24.11.: Rohdaten (jsonl.gz-Chats, log.gz, json.gz)** · D2

- Pfade: `testrun_10b/openrouter-20261124-*/**/*.gz`<br>`testrun_10b/openrouter-20261124-*/**/*.xz`
- Begründung: Rohdaten früher Builds ohne verbleibenden Erkenntniswert. Die Auswertung liegt in recherche/ vor, die Daten bleiben über die Git-Historie erreichbar. Die Proben in recherche/gegenreview_275 sind abgeschlossen.
- Verlinkt von: recherche/gegenreview_275/proben/\* (Skriptpfade), README-Dateien der Läufe
- Kanon/Register: nicht nötig

<a id="t-10"></a>

**T-10 · Modellserie 27.11. A–Z/AA–AM + Baumnamen (.222–.251, 65 Läufe): README und SOURCE_MANIFEST** · C

- Pfade: `testrun_10b/openrouter-20261127-*/README.md`<br>`testrun_10b/openrouter-20261127-*/*.json`
- Begründung: Kurzbeschreibungen der Party-, Orts- und Validierungsläufe .222–.251, auf die sich die Berichte 235/236/245/251/261 stützen. Die Serie endet mit martin/oriole/reed-251 knapp über der Epochengrenze und wird geschlossen in e1 abgelegt.
- Verlinkt von: recherche/AVERETH_235_…, _236_…, _245_…, _251_…, _261_…, recherche/openrouter_party_222/FORTSCHRITT.md, recherche/AVERETH_TESTKONSOLIDIERUNG/03_REPLAYS.md, testrun_10b/archiv/README.md
- Kanon/Register: teilweise (Berichte 235/236/245/251/261 in recherche)

<a id="t-11"></a>

**T-11 · Modellserie 27.11.: Rohdaten (Replay-Quellen des Modern-Korpus)** · F

- Pfade: `testrun_10b/openrouter-20261127-*/*.gz`
- Begründung: Rohquellen der 33 Modern-Replay-Arme (298 Fälle). Laut archiv/README erwartet tools/replay/build_modern.py auf A0 genau diese Pfade, und die Originale sollen nicht verschoben werden. Seit Testarchitektur 2.0 sind die Korpusvergleiche aus der aktiven Suite archiviert, der importierte Korpus liegt auf A0 in tests/replay/modern.
- Verlinkt von: tools/replay/build_modern.py (A0), recherche/AVERETH_TESTKONSOLIDIERUNG/03_REPLAYS.md, recherche/gegenreview_275/ergebnisse/\*.json
- Kanon/Register: nicht relevant (Testmaterial)
- **Frage:** Sollen die Rohquellen des Modern-Replay-Korpus (45 MiB, 65 Läufe .222–.251) aus dem aktuellen Baum entfernt und nur noch über einen gepinnten Commit erreichbar sein? Dann müssten build_modern.py oder dessen Doku auf A0 auf diesen Commit zeigen. Oder sollen sie wegen der Pfadbindung unverändert im Archiv bleiben?

<a id="t-12"></a>

**T-12 · Läufe 28.11. (.262 Fundament, .263 E-Rang, .264 Ortsidentität, .265 Narrator-A/B, .268 User18-A/B): README, A/B-Texte, JSON** · C

- Pfade: `testrun_10b/openrouter-20261128-*/** außer *.gz, *.xz`
- Begründung: Grundlage für Abnahmen, die alle als Berichte in recherche/ vorliegen: 262, 263, 264, 265, 268.
- Verlinkt von: recherche/AVERETH_262_RANGFAEHIGES_FUNDAMENT_ABNAHME.md, _263_E_RANK_…, _263_UNABHAENGIGER_GEGENREVIEW.md, _264_…, _265_…, _268_…, recherche/AVERETH_276_FORSCHUNG_E_…/natuerlich/\*
- Kanon/Register: ja über die Abnahmeberichte 262–268 (E-Rang umgesetzt)

<a id="t-13"></a>

**T-13 · Läufe 28.11.: Rohdaten (raw-\*.gz, jsonl.gz, log.gz, tar.gz)** · D2

- Pfade: `testrun_10b/openrouter-20261128-*/**/*.gz`<br>`testrun_10b/openrouter-20261128-*/**/*.xz`
- Begründung: Rohdaten abgenommener Builds .262–.268, ausgewertet in recherche/. Über die Git-Historie rekonstruierbar.
- Verlinkt von: recherche/gegenreview_275/proben/\* (Skriptpfade), recherche/AVERETH_276_FORSCHUNG_E_…/natuerlich/NATURAL_SUMMARY.md
- Kanon/Register: nicht nötig

<a id="t-14"></a>

**T-14 · OR282-Naturserie (.282): README, Reviews, Neubewertung** · C

- Pfade: `testrun_10b/openrouter-20261202-282-naturserie/** außer *.tar.xz und journal_kompakt.jsonl`
- Begründung: Historische KI-Kampagnen mit Korrekturbelegen. Der Bericht steht in recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md, das README ist aus register.json (PROZ-01) und 06 verlinkt.
- Verlinkt von: ideenregister/register.json, 06, recherche/AVERETH_282_…, recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT(/QUELLEN.md)
- Kanon/Register: ja, PROZ-01 und Bericht 282

<a id="t-15"></a>

**T-15 · OR282-Naturserie: Rohdaten (9 Kampagnen-tar.xz, Journal)** · D2

- Pfade: `testrun_10b/openrouter-20261202-282-naturserie/*/*.tar.xz`<br>`testrun_10b/openrouter-20261202-282-naturserie/journal_kompakt.jsonl`
- Begründung: Rohkampagnen .282. Die Performance-Vertiefung 283 ist abgeschlossen und dokumentiert, die Werkzeuge dort verweisen nur noch historisch darauf.
- Verlinkt von: recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE/werkzeuge/hostluecken_282.py, recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_GPT/werkzeuge/praefix_journal.py
- Kanon/Register: nicht nötig

<a id="t-16"></a>

**T-16 · Reiseexperimente ABC / ABC2 / OPT (.284–.286): README, Auswertung, JSON, json.xz/md.xz, Skripte** · C

- Pfade: `testrun_10b/openrouter-20261204-abc-reisearchitektur/**`<br>`testrun_10b/openrouter-20261204-abc2-langlauf/**`<br>`testrun_10b/openrouter-20261205-opt-reise/** jeweils außer Rohmuster R`
- Begründung: Abgeschlossene Reiseexperimente. Daraus folgte die Architekturentscheidung ENT-409/410 (Kanon Z. 9). Die Berichte stehen in recherche/AVERETH_ABC_…, ABC2_…, OPT_REISEKONTINUITAET.
- Verlinkt von: recherche/AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md, AVERETH_ABC2_OPENROUTER_LANGLAUF.md, AVERETH_OPT_REISEKONTINUITAET.md, AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG(.md + Ordner), AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS, testrun_10b/README.md
- Kanon/Register: ja, ENT-409/410 im 02_DESIGN_KANON

<a id="t-17"></a>

**T-17 · Reiseexperimente: Rohdaten (Chats, Chat-Completions, Logs)** · D2

- Pfade: `testrun_10b/openrouter-2026120[45]-*/** nur Rohmuster R (*.png, *.log*, *.jsonl, *.jsonl.gz, *.jsonl.xz, *.tar.*, *.zip, *.bin, *.txt.gz)`
- Begründung: Rohdaten der abgeschlossenen Reiseexperimente. Die daraus gewonnene Zeichen-je-Token-Kalibrierung steht bereits in GESAMTARCHITEKTUR_298/MESSUNGEN.md, die Lorebook-Korpusauswertung ist abgeschlossen.
- Verlinkt von: recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/MESSUNGEN.md (Zeile 98, Quellenangabe), recherche/AVERETH_LOREBOOK_V015_…/korpus/survey.json, recherche/AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS/\*.json
- Kanon/Register: nicht nötig

<a id="t-18"></a>

**T-18 · Architekturvergleich .287: Codex-A/B, Claude K1–K3, Codex-Konsolidierung: Auswertung, Blindlesungen (tsv), Messung, Technik-JSON, Werkzeuge** · C

- Pfade: `testrun_10b/openrouter-20261207-claude-k1-abschluss/**`<br>`testrun_10b/openrouter-20261207-codex-ab-architektur/**`<br>`testrun_10b/openrouter-20261207-codex-konsolidierung/** jeweils außer Rohmuster R und außer technik/modern/*prompts.jsonl.gz`
- Begründung: Messgrundlage der beschlossenen Architektur (K0–K3, ENT-409/410). Die Berichte stehen in recherche/AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md und AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md, die viele Auswertungs- und technik-Pfade direkt verlinken.
- Verlinkt von: recherche/AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md (über 50 Pfade), recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md (über 30 Pfade), recherche/AVERETH_TESTKONSOLIDIERUNG/01_BESTAND_UND_PROFILE.md, recherche/AVERETH_QUESTFORSCHUNG/arbeitsnotizen/V4_BRETTLAEUFE.md, testrun_10b/README.md
- Kanon/Register: ja, ENT-409/410 (02_DESIGN_KANON Z. 9)

<a id="t-19"></a>

**T-19 · Architekturvergleich .287: Rohdaten (Screens, Server-Logs, Chats)** · D2

- Pfade: `testrun_10b/openrouter-20261207-*/** nur Rohmuster R (png, log.xz, jsonl.xz/gz, tar.*), außer technik/modern/*prompts.jsonl.gz`
- Begründung: Rohdaten der Architekturvergleiche. Die Ergebnisse sind in den Berichten und Blindlesungen festgehalten, die Entscheidung steht im Kanon. Von den Berichten sind nur einzelne release-\*.log.xz verlinkt; diese Links zeigen danach auf den Archiv-Commit.
- Verlinkt von: recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md (technik/integration/release-first/final.log.xz)
- Kanon/Register: nicht nötig

<a id="t-20"></a>

**T-20 · Codex-Konsolidierung: Modern-Prompt-Dumps (5 × ~8,4 MiB)** · D1

- Pfade: `testrun_10b/openrouter-20261207-codex-konsolidierung/technik/modern/*prompts.jsonl.gz`
- Begründung: Prompt-Dumps des Modern-Vergleichs. A-all-prompts, K-89c3a83c-A-prompts und K-b9c1c4d6-A-prompts sind byte-identisch (16,8 MiB doppelt). Die übrigen Dumps sind generierte Zwischenstände, deren Ergebnis in den Modern-JSON und im Konsolidierungsbericht steht.
- Verlinkt von: recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md (Ordnerlink technik/modern/)
- Kanon/Register: nicht nötig

<a id="t-21"></a>

**T-21 · Naturtests .287 (Architektur, Mechanik, Nutzertest D1–D7): README, Auswertung, Messung, Profil, digest.md/report.md je Kampagne, json.xz-Metadaten (calls, run, evaluation, events)** · C

- Pfade: `testrun_10b/openrouter-20261210-architektur-naturtest/**`<br>`testrun_10b/openrouter-20261210-mechanik-naturtest/**`<br>`testrun_10b/openrouter-20261211-nutzertest/** jeweils außer Rohmuster R`
- Begründung: Laut Testarchitektur 2.0 historisch, die Abschlussberichte stehen in recherche/. Das README von nutzertest ist Quelle von ENT-428–434 (D1–D7). Die kleinen calls.json.xz sind Datenbasis der Runner-Statistik (137 Läufe, 11.087 Aufrufe) in GESAMTARCHITEKTUR_298 und bleiben deshalb hier.
- Verlinkt von: ideenregister/register.json (18 × nutzertest/README.md, 1 × mechanik), recherche/README.md, recherche/AVERETH_ARCHITEKTUR_NATURTEST_\*, AVERETH_MECHANIK_NATURTEST_\*, AVERETH_NUTZERTEST_\*, AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/{MESSUNGEN,BEFUNDE}.md und werkzeuge/A-engine-models/\*.py, AVERETH_HANDELSARCHITEKTUR/analyse/bestandsaufnahme/R5_BELEGE.md, testrun_10b/README.md
- Kanon/Register: ja, ENT-428–434, HANDEL-10, HANDEL-12

<a id="t-22"></a>

**T-22 · Naturtests .287: Screens und Server-Logs** · D2

- Pfade: `testrun_10b/openrouter-2026121[01]-*/**/*.png`<br>`testrun_10b/openrouter-2026121[01]-*/**/*.log.xz`
- Begründung: Screenshots des alten HUD vor der Bühne .290 und Server-Logs (server.log und server.timed.log). Ein Teil der final.png ist byte-identisch mit dem turn-\*-problem.png desselben Laufs. Die Befunde sind in digest.md und den Berichten festgehalten.
- Verlinkt von: keine direkten Datei-Links in Zentraldokumenten (nur Ordner-/kampagnen-Verweise)
- Kanon/Register: nicht nötig

<a id="t-23"></a>

**T-23 · Naturtests .287: Chat-, Chat-Completions- und Player-Rohkorpus** · F

- Pfade: `testrun_10b/openrouter-2026121[01]-*/**/*.jsonl.xz`
- Begründung: Größter natürlicher Runner-Korpus (≈3.650 Züge) mit vollständigen Prompts und Antworten. Aktuelle Werkzeuge in recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/werkzeuge/A-engine-models lesen chat.jsonl.xz per Glob. Für künftige Modell- und Kontextoptimierung (Thema llm_kontext_modelle) möglicherweise noch nützlich.
- Verlinkt von: recherche/AVERETH_GESAMTARCHITEKTUR_298_CLAUDE/werkzeuge/A-engine-models/{calls_json,plan_empty,regard_runner,repair_reasons}.py
- Kanon/Register: nicht relevant (Rohdaten)
- **Frage:** Soll der Prompt-/Antwortkorpus der Naturtests .287 (43 MiB) als Messkorpus für spätere Modell- und Kontextstudien im Baum bleiben (belege/messungen/runner_korpus_287/)? Oder reicht die Git-Historie, weil MESSUNGEN.md die Kennzahlen bereits festhält und künftige Messungen auf neuen Läufen ab .298 stattfinden?

<a id="t-24"></a>

**T-24 · Laufarchiv-Index und Batch-Archivmanifest** · C

- Pfade: `testrun_10b/archiv/README.md`<br>`testrun_10b/archiv/ARCHIV_BATCHES.md`
- Begründung: Historischer Index der Okt./Nov.-Läufe. Er nennt außerdem die logisch archivierten Serien 24.11. und 27.11. und hält die Pfadbindung durch build_modern.py fest. ARCHIV_BATCHES dokumentiert Prüfsummen und die Freigabe des Projektinhabers. Nach dem Entfernen der Archive auf einen gepinnten Commit verweisen lassen.
- Verlinkt von: README.md, 06, ideenregister/register.json, testrun_10b/README.md
- Kanon/Register: nicht nötig

<a id="t-25"></a>

**T-25 · Frühe Balance- und F→E-Skalierungsstudien (26.–28.10.)** · C

- Pfade: `testrun_10b/archiv/BALANCE_ERSTEINDRUECKE_XP_STARTWERTE_20261026.md`<br>`testrun_10b/archiv/ENTWURF_F_RANG_PROGRESSION_UND_E_UEBERGANG.md`<br>`testrun_10b/archiv/scaling_gpt.md`
- Begründung: Entwürfe zur F-Progression, teils in .96 umgesetzt. Für E bis S abgelöst durch recherche/AVERETH_261_E_BIS_S_SPIELDESIGN_BALANCE_WELT_FACHGRUNDLAGE_GPT.md und die Forschung J (D bis S), die beide darauf aufbauen. Keine eigenständige Zukunftsgrundlage mehr.
- Verlinkt von: recherche/AVERETH_261_E_BIS_S_SPIELDESIGN_BALANCE_WELT_FACHGRUNDLAGE_GPT.md, recherche/AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195_…, recherche/ANALYSEAUFTRAG_MONSTERDESIGN_20261028.md, recherche/MONSTERDESIGN_ANALYSE_20261028.md
- Kanon/Register: teilweise (F/E-Rang umgesetzt, weiterführend 261 E–S und Forschung J)

<a id="t-26"></a>

**T-26 · Einzelruns 1–22 (24.–26.10.): REVIEW.md, Gegenreviews, Patch-Reviews** · C

- Pfade: `testrun_10b/archiv/2026102*-current_test/** außer *.zip`
- Begründung: Reviews der ersten Architektur (.9x), historisch relevant für die Entstehung der Patches. Klein.
- Verlinkt von: testrun_10b/archiv/README.md, patch_plans_10b/\*
- Kanon/Register: nicht nötig (historisch)

<a id="t-27"></a>

**T-27 · Einzelruns 1–22: Original-ZIPs** · D2

- Pfade: `testrun_10b/archiv/2026102*-current_test/*.zip`
- Begründung: Rohdaten-ZIPs (18 Stück) der ersten Architektur, ausgewertet in den REVIEW.md. Über die Git-Historie vollständig erhalten.
- Verlinkt von: jeweiliges REVIEW.md
- Kanon/Register: nicht nötig

<a id="t-28"></a>

**T-28 · Batches 1–28 (27.10.–03.11.): REVIEW, Reports, evaluation/run.json, MANIFEST.json** · C

- Pfade: `testrun_10b/archiv/batch-*/** außer original/*.tar.xz, parts/*, *.zip, originals/*.gz, reassemble.py`
- Begründung: Reviews und Manifeste der Batchserien. Die Batches b16–b19 sind Quelle des Batch-Replaykorpus auf A0, dort in tests/replay/corpus kopiert.
- Verlinkt von: testrun_10b/archiv/README.md, ARCHIV_BATCHES.md, patch_plans_10b/DESIGN_BATCH22_COMBAT_P…, recherche/AVERETH_TESTKONSOLIDIERUNG/03_REPLAYS.md
- Kanon/Register: nicht nötig

<a id="t-29"></a>

**T-29 · Batches: Original-Archive (19 tar.xz, 8-teiliges ZIP Batch 22, 2 ZIPs, gz-Originale)** · D2

- Pfade: `testrun_10b/archiv/batch-*/original/*.tar.xz`<br>`testrun_10b/archiv/batch-*/parts/*`<br>`testrun_10b/archiv/batch-*/*.zip`<br>`testrun_10b/archiv/batch-*/originals/*.gz`<br>`testrun_10b/archiv/batch-*/reassemble.py`
- Begründung: Rohdaten der Oktober-Batches (erste Architektur). Die Prüfsummen bleiben in MANIFEST.json bzw. ARCHIV_BATCHES.md. Die Veröffentlichung hat der Inhaber freigegeben, das Entfernen aus dem Baum löscht nichts aus der Historie.
- Verlinkt von: testrun_10b/archiv/ARCHIV_BATCHES.md, batch-20261101-174704Z/ARCHIVE.md, verify_batch_archive.py
- Kanon/Register: nicht nötig

<a id="t-30"></a>

**T-30 · NPC-/PULSE-Läufe .174–.191: Reviews, Fachplan Pilot01, Gegenreviews, evaluation/run/npc-pulse** · C

- Pfade: `testrun_10b/archiv/npc-*/** außer originals/originals.tar.xz`
- Begründung: Abgeschlossene PULSE-Pilotserie. Spätere Welt- und PULSE-Forschung (276-B, Fachplan B) baut darauf auf. Historisch.
- Verlinkt von: testrun_10b/archiv/README.md, patch_plans_10b/REVIEW_STABILIZATION_185_PRODUKTDIFF_GPT.md u.a.
- Kanon/Register: teilweise (PULSE-Linie im Kanon und Register)

<a id="t-31"></a>

**T-31 · NPC-Lauf .174: Originalarchiv** · D2

- Pfade: `testrun_10b/archiv/npc-20261109-160250Z/originals/originals.tar.xz`
- Begründung: Rohdatenarchiv, ausgewertet in REVIEW und Fachplan.
- Verlinkt von: npc-20261109-160250Z/SOURCE_MANIFEST.md
- Kanon/Register: nicht nötig

<a id="t-32"></a>

**T-32 · Autonome Codex-Kampagne .204 (Glassmere/Glimmerdeep): README, Review, Kennzahlen, Originalchat** · C

- Pfade: `testrun_10b/archiv/codex-204-glassmere-20261120/** außer laufdaten.tar.gz`
- Begründung: Historische autonome Kampagne. Klein, der Originalchat (0,12 MiB) bleibt dabei.
- Verlinkt von: testrun_10b/archiv/README.md
- Kanon/Register: nicht nötig

<a id="t-33"></a>

**T-33 · Codex .204: Laufdaten-Archiv** · D2

- Pfade: `testrun_10b/archiv/codex-204-glassmere-20261120/laufdaten.tar.gz`
- Begründung: Rohdaten eines alten Builds, ausgewertet im Review.
- Verlinkt von: codex-204-glassmere-20261120/README.md
- Kanon/Register: nicht nötig

<a id="t-34"></a>

**T-34 · Camp-Gegencheck zu User07 (OpenRouter)** · C

- Pfade: `testrun_10b/archiv/user07-camp-openrouter-20261122/**`
- Begründung: Automatisierter Gegencheck zu User07 mit gesicherten Präfixen. Klein, historisch.
- Verlinkt von: testrun_10b/archiv/README.md
- Kanon/Register: nicht nötig

<a id="t-35"></a>

**T-35 · Prüf-/Entpackskript für Batch-Archive** · D1

- Pfade: `testrun_10b/verify_batch_archive.py`
- Begründung: Ohne die Batch-Archive funktionslos und über die Historie erhalten. Wer die Archive behalten will, legt es nach archiv/testlaeufe/e1_bis_250/batches/.
- Verlinkt von: patch_plans_10b/architekturaudit_126/05_CLAUDE_ABSCHLUSSREVIEW.md, recherche/AVERETH_TESTKONSOLIDIERUNG/archivgruppen.csv
- Kanon/Register: nicht nötig

<a id="t-36"></a>

**T-36 · User29-Vorbereitungsordner (Weiterleitungs-Stub)** · D1

- Pfade: `testrun_10b/user29-vorbereitung/**`
- Begründung: Laut eigenem Text überführt. Die Datei verweist nur auf user-20261212-092111-287, keine Originale, keine doppelte Aufgabenliste.
- Verlinkt von: recherche/AVERETH_TESTKONSOLIDIERUNG/archivgruppen.csv
- Kanon/Register: ja (Inhalt im User29-Runordner)

## Methode und Grenzen

- Sechs parallele, rein lesende Einordnungen über disjunkte Teilbestände; Grundlage waren Dateiliste mit Größen, Überschriften, Index- und Abschlussberichte, eingehende Verweise (Skript über alle `.md`, `.json` und `.html` auf `main`) und Stichproben gegen `02_DESIGN_KANON.md` und `ideenregister/register.json`. Volltexte nur, wo für die Einordnung nötig.
- Byte-identische Dateien über 256 KB wurden per SHA-1 ermittelt (51 Gruppen, 44,5 MiB redundante Kopien); ZIP-Pakete per Eintragsliste und CRC verglichen. Zwei Löschbegründungen wurden zusätzlich direkt nachgeprüft (Rüstkammer-ZIP = `Sichtung.html`, MD5 `c2718c88…`; 3C-Kartentisch enthält laut eigenem README die 33 Blätter aus 3B und die Ashbridge-Zeichnungen).
- Nicht geprüft: Produktbranches. Pfadabhängigkeiten von Werkzeugen auf A0 (etwa `tools/replay/build_modern.py`) sind aus den Dokumenten auf `main` übernommen und vor dem Umzug auf A0 zu bestätigen ([03 · Schritt 0](03_UMSETZUNGSPLAN.md#schritt-0--vorbereitung-ohne-dateiänderung)). Die Erreichbarkeit der Commits hinter den ausgeschriebenen Build-Diffs (R1-27) ist im flachen Klon nicht prüfbar.
- Keine Tests, keine Modellaufrufe, keine inhaltliche Neubewertung von Spielmechaniken.
