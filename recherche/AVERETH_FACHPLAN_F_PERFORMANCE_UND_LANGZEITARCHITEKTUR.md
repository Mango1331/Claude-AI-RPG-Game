# Avereth – Fachplan F: Performance, Kontextarchitektur, Revisionsdienst und nachhaltige Langzeitstabilität

**Stand 01.12.2026 · Planungsauftrag, keine Produktimplementierung.** **Nutzerentscheidungen nach GPT-Gegenreview und Featherless-Recherche bestätigt (§11/11a). Die bestätigten Präzisierungen haben Vorrang vor früheren technischen Vorschlägen in Hauptbericht und Belegen.** Untersuchungsgrundlage ist der unveränderliche Produktcommit `8ccd337b916cc733a6bb917fe26d1be5a8535ca7` (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`, .279 Paket P5). Während der Arbeit wurde .279 als Produkt `fd1772a7` technisch abgenommen (Laufzeitcode identisch mit `8ccd337b`). Danach wurde es mit `eddeb001` abschließend korrigiert (GPT-279-01–06). Die Pfade von F sind davon inhaltlich unberührt, einzelne Stellen nur verschoben (§1.1). Zum Vergleich dient .277 `cd5a9536`, die Messbasis von [Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md). `main` stand bei Arbeitsbeginn auf `3b1d7f12`, vor der Veröffentlichung auf `3724ab2c`; die parallel entstandenen Dokumente ordnet §1.4 ein. Keine Änderung am Produktbranch, an der persönlichen SillyTavern-Konfiguration, am Kanon oder am Register. Keine kostenpflichtigen Providerrequests.

[Belege, Matrizen, Prototypen und Rohdaten](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/README.md) · [Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Register TECH-20–25, ENT-256–272](../ideenregister/REGISTER.md#tech-20)

**Kennzeichnung in diesem Plan:**

| Marke | Bedeutung |
|---|---|
| **[B]** | bestehende Mechanik im Produktcode (mit Datei:Zeile auf `8ccd337b`) |
| **[E]** | bestätigte Nutzerentscheidung (mit ENT-Kennung) |
| **[V]** | technischer Vorschlag dieses Plans, nicht beschlossen |
| **[G]** | tatsächlich geprüfter Befund dieses Plans (Werkzeug und Rohdaten im Belegordner) |
| **[O]** | noch offene Entscheidung (nummeriert in §11) |

Zahlen sind entweder **gemessen** (offline, CPU dieses Rechners, oder aus Originaldaten), **hochgerechnet** (aus Messungen abgeleitet) oder **theoretisch** (Einsparpotenzial ohne Messung). Erlebte Hostwartezeit im echten SillyTavern ist in diesem Plan **nicht** gemessen (ENT-263); sie steht im Messplan (§9).

---

## 0. Kurzfassung

**Was dieser Plan vorschlägt:** zehn eigenständig beauftragbare Pakete (§10.3). Mit ihnen sollen Kampagnen von 5.000 Nachrichten und mehr tragfähig werden. Dabei bleiben Eventlog und Fold die einzige mechanische Wahrheit, es gibt keine zweite Zustandsbank, keinen Rewrite, keine neuen regulären Modellaufrufe und keine Pflichtmigration.

**Geprüfte neue Befunde** (Offline-Gegenproben und Codelesung auf .279 `8ccd337b`):

1. **Kontext (F5):**
   - Der nie verdrängte Pflichtsockel des Erzählerblocks liegt in langen Kampagnen bei 1.466–1.675 Tokens, über dem Budget von 1.400. Feste Anweisungstexte stecken mit ≈ 265 Tokens (Questkopf), ≈ 71 je Vertrag, ≈ 169 (Gildenangebote) und ≈ 117 (FREE HELP) im gezählten Budget.
   - Die Personenkontinuität erreicht den Erzähler seit C-0 nur in 0–16 % der Züge mit Kandidaten. Passende Erinnerungen und Lore fallen ab 1.000 Nachrichten fast immer weg.
   - Die Begleiter-Mechanik selbst ist seit C-0 sicher (30 von 30 Zügen).
   - Die Personenkontinuität kostet auch Rechenzeit: `npcContinuity` baut Verlauf und gemeinsame Geschichte für jede benannte abwesende Person und behält dann drei. Auf .279 sind das bei 5.000 Nachrichten 0,5–0,6 s je Aufruf, zweimal je Zug (Fable-Befund V6, hier nachgemessen).
2. **Kataloge (F5):**
   - Die Planner- und Extractor-Kataloge sind unbudgetiert, bei 5.000 Nachrichten 20.000 bzw. 30.000 Zeichen.
   - Bekannte, nicht gelistete **Orte** löst die Engine über den Namen auf (36 von 36, keine Duplikate).
   - **Personen** nicht: Eine Rückkehr unter dem Vornamen legt eine zweite Person an (2 von 2 Proben). Vor jeder Kürzung von Personenlisten ist deshalb eine Personenauflösung nötig.
3. **Speicherung (F2):**
   - Je erzähltem Zug laufen **fünf** verifizierte Speicherungen, nicht drei. SillyTavern speichert selbst zweimal ohne Entprellung, die Erweiterung leitet das durch ihren verifizierten Pfad.
   - Die Hostzeit je Zug steigt damit hochgerechnet auf ≈ 9–16 s bei 1.000, ≈ 29–36 s bei 2.500 und ≈ 56 s bei 5.000 Nachrichten. Das ist reine CPU-Zeit, nicht im echten Host gemessen.
4. **Anzeigen (F2):** Rekonstruierbare Anzeigen (`display_text`, HUD, Panel) samt Swipe-Kopien machen 50–62 % jeder Chatdatei aus. Sie lassen sich innerhalb eines Builds zu 100 % byte-gleich aus Fold und Record neu erzeugen (143 von 143 geprüft). Ohne sie für ältere Nachrichten sinkt die Datei um 62–64 % und die CPU-Zeit einer Speicherung um 43 %, bei byte-gleichem Zustand.
5. **Revisionsdienst (F1):** Ein Prototyp mit verketteten, zwischengespeicherten Nachrichten-Fingerabdrücken prüft den Präfix bei 5.000 Nachrichten in 5 ms statt in 691 ms. Er erkennt jede Änderung über die Schreibstelle wie heute. Fremde In-place-Änderungen erkennt er erst beim Vollabgleich, der an festen Punkten läuft.
6. **Extractor (F3):**
   - Die Nullfeld-Zahlen aus Forschung F waren am normalisierten Record gemessen. Physisch sind es 3,8–4,1 % (≈ 0,4 s je Aufruf statt 1,5–2 s).
   - In verschachtelten Feldern verwirft der Parser heute ganze Deltas, wenn ein `|null`-Feld fehlt, obwohl der Prompt das Weglassen erlaubt. Das ist ein latenter Fehler.
   - `quest.ready` und QUEST OUTCOME CHECK sind für neue Kampagnen mechanisch überholt, bis auf drei Nebenwirkungen.
7. **Prüfung (F4):**
   - Im Spiel blockiert nur der Fold-Schutz. Es gibt keine CI.
   - `quest.created` überschreibt einen Vertrag still.
   - Ein linearer Prüfer schafft 5.000 Nachrichten in ≈ 1,5 min statt ≈ 10 min.
8. **Weitere Bestandslücken:** der Geisterabschnitt `branch_register`, `crypto.randomUUID` ohne Fallback ohne sicheren Kontext, still wegfallende Ereignisse bei Textänderung ohne Edit-Ereignis.

**Empfohlene Architektur:**
- **F5:** Kontextquellen-Register mit den Klassen Pflichtfeld, Regeltext, Szenenkern, Kontinuität und Verzeichnis. Dazu Situationsprofile, eine gemeinsame Personenauswahl für alle Rollen, gestufte P/X-Verzeichnisse mit Kappen und eine Personen- und Gegenstandsauflösung nach dem Vorbild des Ortsbuchs.
- **F2:** eine Speicherform ohne alte Anzeigen, die bei Bedarf neu gerendert werden, dazu weniger Klone, Signaturen und Speichervorgänge.
- **F1:** ein Revisionsdienst mit getrennten Umfängen (mechanisch, persistierter Präfix, Host-Snapshot), eingeführt im Schattenmodus.
- **F3:** zuerst Robustheit, Kürzungen nur mit A/B nach Budgetfreigabe.
- **F4:** drei Prüfstufen ohne zweite Validierungsarchitektur.
- **F6:** nur, wenn nach F1/F2 die gemessene Engine-Arbeit der größte Rest ist.

Hochgerechnet sinkt die Hostzeit je Zug nach F1/F2 auf ≈ 3 s bei 1.000 und ≈ 14 s bei 5.000 Nachrichten. Das ist eine theoretische Zahl, die erst die Hostmessung belegen muss.

**Reihenfolge (§10):** F-M0 Basismessung → F0 Bestandskorrekturen → F4a Prüfstufen → F5a Erzählerblock → F5b Verzeichnisse und Auflösung → F12-1 Speicherform → F12-2 Speichervorgang → F12-3 Revisionsdienst. Danach F3A nach Budgetfreigabe und F6 nach Messung. Das bestätigt die GPT-Reihenfolge mit sechs Präzisierungen.

**Offene Entscheidungen:** F-P1–F-P12 (§11), am wichtigsten F-P1 (Reihenfolge), F-P2 (historische Anzeigen), F-P3 (weniger Speichervorgänge), F-P5 (Kurznamen) und F-P6 (Rang der Anlasszeilen).

**Prüfgrenzen:** keine Host-, Browser- oder Providermessung; synthetische Langläufe; .279 abgenommen und abschließend korrigiert (`eddeb001`), aber noch ohne natürlichen Lauf; Registerprüfer fehlerfrei (§12).

---

## 1. Auftrag, Grundlage und Abgrenzung

### 1.1 Stände und Untersuchungsgrundlage

| Referenz | Stand |
|---|---|
| `main` bei Arbeitsbeginn | `3b1d7f12` (GPT-Dokumentation der F-Entscheidungen, Register). Vor der Veröffentlichung erneut geprüft (§12). |
| Entwicklungsbranch | `experiment/211-openrouter-helper-single-runner` @ `8ccd337b` (.279 P5: K1–K6). Nicht verändert, nicht unterbrochen. |
| **Produktbasis dieses Plans** | **`8ccd337b`**, losgelöster Worktree. Bei Arbeitsbeginn war .279 in Arbeit; die Paketversion stand dort noch auf `4.3.0-c.6.6.278`. Alle Codeangaben `Datei:Zeile` beziehen sich auf diesen Commit (Pfade relativ zu `avereth-engine/`). |
| Vergleich | .277 `cd5a9536` (Messbasis von Forschung F). Unverändert zwischen .277 und .279 sind `src/host.js`, `src/action_input.js`, `src/v4/action_persistence.js`, `src/ui/projection.js`, `index.js`, `src/v4/catalog.js`, `src/v4/planner.js`, `src/v4/interpret.js`, `src/v4/place_book.js`, `src/v4/firewall.js`, `src/v4/guild.js`. Geändert haben sich vor allem `src/context.js` (+163), `src/knowledge.js` (+324), `src/v4/pulse.js`, `src/v4/world.js`, `src/party.js`. |
| Spätere Commits (geprüft vor der Veröffentlichung) | Der Entwicklungsbranch steht inzwischen auf `eddeb001`, dem finalen Produkt .279. Hinzugekommen sind vier Commits:<br>• `fd1772a7`, das technisch abgenommene Produkt (`main` `9d273f10`): Versionsstempel `4.3.0-c.6.6.279` (`manifest.json`, `package.json`, `src/util.js:6–9`) und Vertragsrevision; Laufzeitcode sonst gleich<br>• `b3ab8014`, `646f13ad`: ST-Smoke-Werkzeuge (`tools/st_live/…`)<br>• `eddeb001` (`main` `3724ab2c`): Korrekturpaket GPT-279-01–06 in `src/knowledge.js` (Namens- und Dokumentevidenz, Zitatzuordnung), `src/v4/world.js`, `src/party.js`, `src/v4/party_actions.js`, `src/v4/runtime.js` (3 Zeilen) sowie `src/hud.js`, `src/action_composer.js`, `style.css` (passive Kampflinie)<br>Unverändert bleiben `context.js`, `v4/catalog.js`, `host.js`, `action_input.js`, `v4/action_persistence.js`, `ui/projection.js`, `v4/extract.js`, `index.js` und alle übrigen Dateien von F1, F2 und F5. In `knowledge.js` sind `npcContinuity`, `sharedHistory` und `salience` inhaltlich gleich und nur um 57 Zeilen verschoben. In `world.js` verschieben sich die zitierten Stellen um bis zu 39 Zeilen. Alle 43 Chats falten auch mit `eddeb001` fehlerfrei; G18 ergibt dort dieselbe Größenordnung (Beleg 05). Die `Datei:Zeile`-Angaben dieses Plans beziehen sich weiter auf `8ccd337b`. |
| SillyTavern | 1.19.1 (`82b64a45c`), Quelltext nur gelesen. |

**Folge für die Planung:** F1 und F2 treffen auf denselben Code wie Forschung F. F5 muss dagegen .278 (C-0) und .279 (K1, K2, K5) berücksichtigen; die Messungen dazu sind in §2 neu gemacht. Das inzwischen abgenommene .279 (`fd1772a7`) hat denselben Laufzeitcode. Die F5-Messungen dieses Plans gelten deshalb auch dafür; F-M0 ergänzt den natürlichen Lauf und die Hostmessung (§9.2).

### 1.2 Verbindliche Entscheidungen

| Kennung | Inhalt (gekürzt) | Wirkt auf |
|---|---|---|
| ENT-256 (F-N1 A) | Narrator-Streaming als persönliche Einstellung; unvollständiges P/X-JSON ist keine Buchung; sichere Folgeeingabe erst nach vollständiger Verarbeitung | Messplan, Hostwartezeit |
| ENT-257 (F-N2 B) | Cachefähige Route kontrolliert vergleichen, bezahlte Messung nur mit Budgetfreigabe | F3, Präfixstabilität |
| ENT-258 / ENT-271 (F-N3 C, GPT-F-10) | 5.000 Nachrichten technische Zielgröße, kein Limit; getrennte Ablage nur bei nachgewiesenem Restbedarf und gesonderter Entscheidung | F1, F2, F6, Langfristvariante |
| ENT-259 / ENT-265 (F-N4 C, GPT-F-04) | Alte abgeleitete Anzeigen kompakt speichern, bei Bedarf aus dem damaligen Zustand rekonstruieren; Prosa, Events, Swipes, Belege bleiben | F2 |
| ENT-260 / ENT-268 (F-N5 A, GPT-F-07) | Extractor-Kürzungen nur mit späterem bezahltem semantischem A/B; kein X-Skip bei erzählten Zügen; keine Firewall-Abschwächung; verworfene Deltas nicht pauschal nutzlos | F3 |
| ENT-261 / ENT-266 (F-N6 D, GPT-F-05) | Situatives Budget; feste Anweisungstexte vom dynamischen Budget trennen; Pflichtangaben und relevante Anwesende schützen; kein pauschaler Erinnerungsvorrang | F5 |
| ENT-262 (GPT-F-01) | Eventlog und Fold einzige mechanische Wahrheit; kein Rewrite; keine zweite Zustandsbank | alle |
| ENT-263 (GPT-F-02) | Offline-CPU und erlebte Hostwartezeit getrennt; Speicheranzahl und sichere Folgeeingabe im echten Host messen | Messplan, F-M0 |
| ENT-264 (GPT-F-03) | Alle Revisions- und Persistenzschutzfälle erhalten; Revision und Dateigröße allein kein Integritätsnachweis | F1, F2, F6 |
| ENT-267 (GPT-F-06) | Katalogauswahl ohne Wissens- oder Handlungsverlust; eindeutige Referenzen aus dem Gesamtzustand auflösen | F5 |
| ENT-269 (GPT-F-08) | Gestaffelte Invariantenprüfung; keine Langzeitprüfung je Spielzug | F4 |
| ENT-270 (GPT-F-09) | Neue Inhalte aus B–J mit relevanten Langzeitmessungen abnehmen, nicht jedes Mal alle 41 Momentaufnahmen | F5, F4, Messplan |
| ENT-272 (GPT-F-11) | Caching, Modellwechsel, Formatänderungen nach gemessenen Kosten, Zeiten und Qualität; Hochrechnung ist keine Einsparung | F3, Messplan |
| ENT-226, ENT-252 | Lore, Kontextzeilen, Fähigkeiten, Gegnerzustände und Domaininformationen aus I und J gegen Forschung F abnehmen | F5-Prüfmaß |
| TECH-20 … TECH-25 | F1 … F6 als beschlossene Planungsrichtung; Umfang, Reihenfolge und Umsetzung gesondert beauftragen | Pakete §10 |

**Weitere Bindungen aus Kanon und Arbeitsweise:** Engine bucht deterministisch, Zustand aus dem Eventlog, keine zweite frei veränderbare Zustandsbank, kein autoritativer Zug auf defektem Fold (02 §2); Weltbestand, Spielerwissen, Erzählerwissen und Erreichbarkeit getrennt, Modellkataloge zeigen nur Bekanntes (E1-B); C-0-Geschichte ist eine Projektion ohne zweiten Speicher; Speichern, Neuladen, Edit, Swipe und Regenerate innerhalb desselben Builds sind Pflicht, eine Migration zwischen Entwicklungsbuilds nicht (02 §0); keine Umbauten als Nebenfolge (02 §10). Fundstellen: [Schnittstellenbeleg](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/04_SCHNITTSTELLEN_B_BIS_J.md) §c.

### 1.3 Arbeitsweise dieses Plans

- **Codeanalyse** auf `8ccd337b` in vier Matrizen ([Belege 01–04](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/README.md)). Die tragenden Aussagen wurden im Code gegengelesen.
- **Wenige Gegenproben**, jede beantwortet eine konkrete Architekturfrage. Sie laufen offline auf vorhandenen Daten: den 41 Momentaufnahmen aus Forschung F (mit .279 neu gefaltet, 0 Foldfehler), dem natürlichen User22-Chat und 217 archivierten Planner-Records aus 17 Chats. Keine Neugenerierung, keine Modellaufrufe.
- **Nicht gemacht:** Browser- und Hostmessungen, Providerläufe, vollständige Regressionsserien. Sie stehen als spätere Abnahmen im Messplan (§9).

### 1.4 Parallel entstandene Stände bis zur Veröffentlichung

Während der Arbeit kamen auf `main` sechs Dokumentationscommits hinzu (`9d273f10` bis `3724ab2c`). Sie lagen der Analyse nicht vor. Ihre F-Bezüge sind nachträglich geprüft und an den genannten Stellen eingearbeitet. Die Messungen dieses Plans bleiben gültig, weil der Laufzeitcode gleich ist.

| Dokument | F-Bezug | eingearbeitet |
|---|---|---|
| [.279-Abnahme](AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) (Produkt `fd1772a7`) | Laufzeitcode identisch mit `8ccd337b`. Die Kontextmessung der Abnahme über 1.070 kurze Züge (Replaykorpus, User21) ergibt im Mittel 1.567 Tokens Engineblock bei Budget 1.400. KNOWN PEOPLE hat in 100 der 1.070 Züge Einträge. Das bestätigt K1 und K3 unabhängig | §3.2, §9.2, §12 |
| [Abschließendes Korrekturpaket .279](AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) (GPT-279-01–06, Produkt `eddeb001`) | Partyanteil, Dokument als Namensquelle, Zitatzuordnung, Aussage vor dem Abschied, Neuankömmling bei PULSE-Halt, passive Kampflinie. Kontext-, Katalog-, Persistenz- und Revisionspfade bleiben unverändert. Die Personenauflösung (§3.4) nutzt das geschärfte Evidenzmodell. Die passive Kampflinie ändert das Kampf-HUD in `record.hud`; die Rekonstruktionsregel aus §5.4 gilt unverändert | §1.1, §3.4 |
| [Fable-Code-Review .276–.279](AVERETH_279_FABLE_CODE_REVIEW.md) und ENT-305–318 | V6 (Kontinuitätsblock: erst bewerten, dann Text bauen) und W14 (ungenutzte Felder von `sharedHistory`) sind ausdrücklich F5 zugewiesen. U1: Das verborgene alte Charakterpanel in `record.hud` gehört zum Restpaket R4. R5: Promptwachstum je Build. ENT-309/314: typisierte Evidenz und ein gemeinsames Namens- und Sprecherevidenzmodell. ENT-316: gute Produktpfade erhalten. ENT-318: strukturelle Fehler vor Content-Ausbau, Wartung gebündelt | §3.3.4, §3.4, §3.7, §5.4, §10.1, F5a, F-P5 |
| [Fachplan I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) und ENT-273–304 | Regionen als Elternorte (+1 Glied in PLACE ANCESTRY, ENT-280/296). Anlasszeilen SETTLEMENT und LANDSCAPE (Priorität ≥ 1), KNOWN WAY im Reisezug. World Info mit 363–1.712 Tokens je Generierung (Mittel 839) außerhalb des Engine-Budgets. ENT-302: Kontextkosten einschließlich World Info messen. ENT-304: risikoangemessene Contentabnahme. Präfixvariante „Card before Lore“ für die Cache-Messung (ENT-257). `branch_register` unabhängig ebenfalls gefunden | §3.6, §3.7, F-M0, [Beleg 04 §f](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/04_SCHNITTSTELLEN_B_BIS_J.md#f-nachtrag-01122026-parallel-entstandene-dokumente) |

---

## 2. Ausgangslage auf .279 (gemessen)

| Frage | Befund | Werkzeug, Rohdaten |
|---|---|---|
| Falten die .277-Langläufe mit .279? | ja: alle 41 Momentaufnahmen (100–5.000 Nachrichten) sowie User21 und User22 ohne Foldfehler | [G] Beleg 05 (G1) |
| Wie kostet ein Zug heute bei 5.000 Nachrichten? | Engine-Arbeit 3,3 s auf .277, davon Folds 1,3 s; auf .279 kommen ≈ 0,6–0,75 s für `npcContinuity` hinzu (K10). Eine verifizierte Speicherung kostet 10,5–12,6 s (CPU, offline) | Forschung F §2.2; §5.3 dieses Plans |
| Wie groß sind die abgeleiteten Anzeigen? | `display_text`, HUD und Panel samt ihren Swipe-Kopien: **50 %** der Datei (User22, natürlich), **62 %** in allen Langläufen (5.000 Nachrichten: 55 von 89 MB) | [G] §5.2 |
| Sind sie rekonstruierbar? | ja, **100 % byte-gleich** aus Fold und gespeicherten Record-Feldern (User22: 24 von 24 Antworten; `kampf` 500: 119 von 119) | [G] §5.2 |
| Wie oft wird der Begleiterblock verdrängt? | Die Begleiter-Mechanik (`companions`, seit C-0 Priorität 0) in **0 von 30** Zügen; PARTY AGREEMENTS (`party`) weiter in 70–100 % (`npc`: 20 %) | [G] §3.2 |
| Wie oft erreicht die Personenkontinuität (KNOWN PEOPLE) den Erzähler? | nur in **0–16 %** der Züge mit Kandidaten (Sozialanteil verhungert) | [G] §3.2 |
| Was kostet die Personenkontinuität an Rechenzeit? | `npcContinuity` je Aufruf 15–31 ms bei 1.000, 101–207 ms bei 2.500 und 490–577 ms bei 5.000 Nachrichten (finales .279 `eddeb001`: 554–591 ms; .277: 190–202 ms bei 5.000); zweimal je Zug (Erzählerblock, Extractor-Katalog) | [G] §3.3.4, Beleg 05 (G18) |
| Reicht das Budget für die Pflichtteile? | nein: Der Priorität-0-Sockel liegt in vier von fünf Langläufen bei 1.466–1.675 Tokens (Budget 1.400), Überlauf in 10–29 von 30 Zügen | [G] §3.2 |
| Bleiben bekannte, nicht gelistete Orte erreichbar? | ja, **36 von 36** Namensproben trafen die bestehende ID, 0 Duplikate | [G] §3.4 |
| … und Personen? | nein: Rückkehr unter dem Vornamen legt eine **zweite Person** an (2 von 2 Proben auf .279, User22 auch auf .277); mit vollem Namen wird die Rückkehr abgelehnt | [G] §3.4 |
| Wo lagen natürliche Planner-Ziele im Katalog? | 56 von 56 gelistet; 49 unter den ersten 5, 53 unter den ersten 10, spätestens Rang 13 | [G] §3.4 |
| Was kostet ein inkrementeller Revisionsdienst? | Präfixprüfung 5 ms statt 691 ms (5.000 Nachrichten), gleiche Erkennung für alle Änderungen über die Schreibstelle | [G] §4.4 |
| Wie groß sind die physischen Nullfelder der Extractor-Ausgabe? | 3,8–4,1 % (nicht 11,7–15,4 % wie in Forschung F, dort am normalisierten Record gemessen) | [G] §6.1 |
| Registerprüfer | `python3 -I ideenregister/register.py` mit vollständiger `main`-Historie: `OK`, Exitcode 0, keine Fehler und keine Warnungen | §12 |

**Korrekturen an Forschung F**, die dieser Plan belegt (Einzelheiten in den jeweiligen Abschnitten):
1. **Nullfelder** (F §4.2–4.4, §9.2): Die Anteile 11,7 % und 15,4 % sowie die Ersparnis ≈ 1,5–2 s je X-Aufruf beruhen auf dem vom Parser normalisierten `extraction.raw`. Physisch sind es 3,8–4,1 %, ≈ 7–8 Ausgabetokens oder ≈ 0,4 s je Aufruf. Die Offline-Gegenprobe „24/24 weltgleich" galt nur für die Felder, die in User22 vorkamen; bei verschachtelten Feldern kostet ein weggelassenes Nullfeld das ganze Delta (§6.1).
2. **Begleiterblock** (F §2.4, §9.1 Nr. 6): Seit C-0 ist die Begleiter-Mechanik ein eigener, nie verdrängter Abschnitt. Verdrängt werden PARTY AGREEMENTS und vor allem die Personenkontinuität, die das Werkzeug `kontext_verdraengung.mjs` ab .278 nicht mehr vollständig sieht (`diagnostics.social`).
3. **Abgeleitete Daten** (F §6.3, §9.2): Nicht 25–30 %, sondern 50–62 % der Datei, wenn man die Anzeigen in den Swipe-Kopien mitzählt.
4. **`alternative` bei Zählverträgen** (F §4.4 Nr. 1): Bei Verträgen mit `count_rule` wird `alternative` abgelehnt (`src/v4/world.js:2733–2740`); es ist dort kein zu schützendes Signal.

---

## 3. F5 – Kontext- und Katalogarchitektur (Vorrang)

F5 kommt vor F1/F2, weil die Fachpläne B, C, D, G sowie Forschung I und J neue Kontextzeilen bringen und ENT-226, ENT-252 und ENT-270 ihre Abnahme an F binden. Vollständige Versorgungsmatrix aller Abschnitte von Planner, Erzähler und Extractor mit Baustein, Quelle, Rang, Obergrenze, Wachstumstreiber und Perspektive: [Beleg 03](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/03_F5_KONTEXTMATRIX.md).

### 3.1 Wie die Rollen heute versorgt werden [B]

**Erzähler.** `buildContext` (`src/context.js:848–1179`) sammelt Abschnitte mit einer Priorität und packt sie gierig in ein Budget von 1.400 Tokens (`:40`):
- **Eigene Kontingente:** `own`-Abschnitte zählen nicht ins Budget, zum Beispiel `where`, `report`, `corrections` und `envelope`. Die Situationsregeln haben ein eigenes Kontingent von 800 Tokens (`:1094–1109`).
- **Priorität 0** wird immer geliefert und zählt als Sockel (`:1134`, `:1162`).
- **Priorität 1 und höher** wird aufsteigend genommen, solange Platz ist (`:1163–1165`).
- **Ausgabe:** Sie folgt der festen Liste `order` (`:1166`), nicht der Priorität.
- **KNOWN PEOPLE:** Seit .278 erhält dieser Abschnitt einen „Sozialanteil“ (`:1139–1161`).

**Planner und Extractor.** Sie bekommen einen Katalog ohne Budget und ohne Rang (`src/v4/interpret.js:112–152`, `src/v4/catalog.js:413–447`). Das Schema lässt nur Katalog-IDs oder `{new: …}` zu (`interpret.js:159–174`).

### 3.2 Befunde auf .279

| Nr. | Befund | Art |
|---|---|---|
| K1 | **Der Pflichtsockel übersteigt das Budget.** Die gezählten Priorität-0-Abschnitte liegen in vier von fünf Langläufen im Mittel bei 1.466–1.675 Tokens (Budget 1.400). Überlauf in 10–29 von 30 Zügen; in diesen Zügen passt kein Priorität-1-Abschnitt mehr. Größte Posten: `quests` 215–467, `npc_compact` 213–306, `resolved` 154–241, `guild_authority` 45–239, `pc` 77–166, `world_populations` 58–129, `companions` 56–120 | [G] Beleg 03 §4.2 |
| K2 | **Priorität 0 mischt drei Dinge:** mechanische Pflichtangaben (`resolved`, `combat`, Ressourcen in `pc`), ungedeckelte Listen (`roster`, `quests`, Inventar in `pc`) und feste Regeltexte. Feste Texte im gezählten Budget: Kopf von ACTIVE QUEST MEMORY plus QUEST PLAY ≈ 265 Tokens, je Vertrag ≈ 71, OFFICIAL GUILD OFFERS ≈ 169, FREE HELP ≈ 117, Ausrüstungsmarkt ≈ 786 (in Handelszügen) | [B] `context.js:865`, `:942–951`, `:985–1005`, `:1017–1035`; [G] Literalzählung |
| K3 | **Der Sozialanteil verhungert.** Er zieht alle Priorität-1-Abschnitte ab, auch die später verworfenen (`:1150`); ist der Sockel über Budget, bleibt null. KNOWN PEOPLE erreicht den Erzähler nur in 0–16 % der Züge mit Kandidaten. Diese Verluste stehen nur in `diagnostics.social`, nicht in `dropped` | [B] `:1146–1160`; [G] |
| K4 | **Erinnerungen und Lore fallen in langen Kampagnen ganz weg:** `relevant` und `lore` in 29–30 von 30 Zügen ab 1.000 Nachrichten | [G] .279-Basismessung |
| K5 | **Geisterabschnitt:** `branch_register` (Priorität 0) wird gezählt, steht aber nicht in `order` und wird nie ausgegeben (`context.js:946` gegen `:1166`) | [B] Fehler im Bestand |
| K6 | **Sechs Kanäle für abwesende Personen** mit eigenen Auslösern und Kappen: NOT HERE, NAMED NOT PRESENT, KNOWN PEOPLE, AWAY im Begleiterblock, Ankunftskarten, KNOWN AT | [B] Beleg 03 §6 B3 |
| K7 | **Die P/X-Kataloge sind seit .277 unverändert und unbudgetiert.** Bei 5.000 Nachrichten (`mixed`): Planner-Nutzerteil 19.950 Zeichen, davon PLACES 10.217 und OBJECTS 3.363; Extractor 30.091 Zeichen, davon PLACES 10.328 und PLACE ANCESTRY 8.926. GEAR MARKET steht mit 1.817 Zeichen in jedem P/X-Aufruf, auch im Kampf | [G] `katalog_wachstum` .279 |
| K8 | **Die Begleiter-Mechanik ist seit C-0 sicher:** `companions` (Priorität 0) in 30 von 30 Zügen. PARTY AGREEMENTS (`party`, Priorität 1) fällt weiter in 70–100 % der Züge weg (Profil `npc`: 20 %) | [G] |
| K9 | **Perspektiven sind gemischt:** P/X-PRESENT und `partySummary` zeigen wahre Namen (`catalog.js:44`, `party.js:477`), der Erzählerkopf `known_name` | [B] |
| K10 | **Die Personenkontinuität ist teuer gebaut:** `npcContinuity` (`src/knowledge.js:634–676`) bildet Erinnerungsverlauf, gemeinsame Geschichte, Erzähltext und `salience` für **jede** benannte abwesende Person und behält danach höchstens drei. Bei 5.000 Nachrichten (402 Personen, 4.016 Erinnerungen) sind das 0,5–0,6 s je Aufruf, auf .277 noch 0,2 s. Aufgerufen wird sie für Erzählerblock und Extractor-Katalog (`context.js:936`, `v4/catalog.js:439`) | [G] Beleg 05 (G18); Fable V6 |

### 3.3 Zielarchitektur [V]

**Grundsatz:** Rang heißt künftig Wichtigkeit in der aktuellen Lage, nicht Liefergarantie für ganze Abschnitte. Geschützt werden Pflichtangaben als **Datenfelder**, nicht ganze Abschnitte (Beleg 03 §6 B6).

#### 3.3.1 Kontextquellen-Register

Jede Quelle von Modellkontext meldet sich in einem Register an (neues Modul, etwa `src/context_sources.js`). Das gilt für Erzählerabschnitte, P/X-Katalogköpfe und Zeilen künftiger Fachpläne. Ein Eintrag enthält:

| Feld | Inhalt |
|---|---|
| `id`, `roles` | Abschnittsname, Rollen N/P/X/Brett |
| `klasse` | **P** Pflichtfeld · **R** Regeltext · **S** Szenenkern · **K** Kontinuität und Welt · **V** Verzeichnis für P/X |
| `perspektive` | Spielerwissen · Erzählerwissen · Weltbestand (für Identität) |
| `kappe` | Tokens und/oder Einträge, je Rolle |
| `wachstum` | Treiber (z. B. „Verträge“, „Inventar“, „Erkundungsdichte“) |
| `ausgabe` | Position in der Ausgabereihenfolge (aus dem Register abgeleitet, nicht als zweite Liste gepflegt) |
| `situationen` | in welchen Situationsprofilen die Quelle gilt und mit welchem Gewicht |

Ein Test schlägt fehl, wenn eine Quelle Text erzeugt, die nicht registriert ist oder keine Kappe hat. Damit ist ein Geisterabschnitt wie `branch_register` strukturell ausgeschlossen. Neue Inhalte aus D, G, I und J können nicht mehr unbemerkt unbegrenzt wachsen (§3.7).

#### 3.3.2 Budgetordnung des Erzählerblocks

| Schicht | Inhalt | Budget | Verdrängbar |
|---|---|---|---|
| **P – Pflichtfelder** | aufgelöste Mechanik dieses Zuges (`resolved` inkl. STATE NOW, Wachstum, NOT TAKEN), `combat`, Ort und Zeit, Ressourcen aus `pc`, `corrections`, `report`, `envelope`, harte `facts`, Namenswissen in Karten (`pcIdentityFor`), Begleiter-Mechanik, Vertragsstatus und Auszahlung, `price_contract`/`paid_here` im Handel | eigene Kappe (Richtwert 900 Tokens) mit Warnung bei Überschreitung | nie |
| **R – Regeltexte** | QUEST PLAY, Kopf von ACTIVE QUEST MEMORY, OFFICIAL GUILD OFFERS (Regelteil), FREE HELP (Regelteil), Erklärung des Ausrüstungsmarkts, Situationsregeln | das vorhandene Regelkontingent (800 Tokens), situationsbedingt einmal je Zug statt je Eintrag | innerhalb des Regelkontingents nach Situation |
| **S – Szenenkern** | angesprochene und handelnde Anwesende (Karten), Begleiterkarten, aktueller Ort mit Merkmalen, Daten des **verfolgten** Vertrags, Handelsangebote | flexibles Budget: Basis 1.400, erster Kandidat 2.400 nach F-P4 A+ (§11a), garantierte Mindestanteile je Situationsprofil | nur unterhalb der Mindestanteile |
| **K – Kontinuität und Welt** | KNOWN PEOPLE und gemeinsame Geschichte, `relevant`-Erinnerungen, Lore, Populationen, Siedlungsleben, Anlasszeilen (B/C/G), Ziele, übrige Anwesende als Kurzzeile | Rest des flexiblen Budgets, nach gemeinsamem Relevanzwert | ja, mit Quoten gegen Verhungern |

**Wirkung (hochgerechnet, nicht gemessen):** Herausgelöst werden die festen Texte aus `quests`, `guild_authority` und `help`, je nach Lage ≈ 450–550 Tokens. Dadurch sinkt der gezählte Sockel in den Langläufen von 1.466–1.675 auf ≈ 1.000–1.200 Tokens. Die verdrängte Nachfrage bei unbegrenztem Budget betrug 152–474 Tokens für `present`, 108–165 für `party` und 122–169 für KNOWN PEOPLE (Beleg 03 §4.2). Mit der Personenauswahl (§3.3.4) schrumpft `present` auf die Karten der relevanten Personen. Ob die 10-%-Schwelle erreicht wird, entscheidet die Messung (§3.6), nicht diese Hochrechnung.

**Gesamtgröße (ursprüngliche Hochrechnung bei unverändert 1.400):** Die Texte wandern innerhalb des Prompts ins Regelkontingent; Erzählerblock wächst um den frei gewordenen Teil. Nach bestätigtem F-P4 A+ wird zusätzlich ein größerer flexibler Budgetkandidat (2.400, bei Bedarf 3.200) geprüft; siehe §11a. Deshalb gilt die frühere ≈ 400-Tokens-Wachstumsannahme nicht als Obergrenze des neuen Kandidaten.

#### 3.3.3 Situationsprofile

Das Profil ergibt sich deterministisch aus dem gebuchten Ergebnis des Zuges (`outcome`, Zugart, Zustand); es braucht keinen Modellaufruf. Es bestimmt die Mindestanteile von S und die Gewichte von K.

| Profil | Auslöser (Beispiele) | garantiert (S) | K-Gewichte hoch |
|---|---|---|---|
| Kampf | `state.encounter` | Kampfblock, Kämpferkarten nur wo nötig | – (K minimal; Sozialanteil heute schon 0) |
| Gespräch | Interlokutor-Score ≥ 400 | Karte(n) der Angesprochenen | gemeinsame Geschichte und Erinnerungen der Angesprochenen, KNOWN PEOPLE, die im Gespräch genannt werden |
| Handel | Handelsbefehle, Angebote hier | Angebote, Preisvertrag | – |
| Reise/Ankunft | GO, Ankunft | Zielort, Ankunftskarten | Populationen am Ziel, KNOWN WAY (I), Anlasszeilen am Ziel |
| Gilde/Brett | Halle, Brett, Vertragsbefehle | Vertragsdaten | OFFICIAL GUILD OFFERS (Daten) |
| Erkundung/Dungeon | Dungeon, Suche, Merkmale | Raum, Wege, Merkmale | Populationen, Vertragsziel im Gebiet |
| Rast | Rast, Zeit | – | Erinnerungen, Begleiter, Ziele |
| Systemabfrage | `#system` | Regelabsätze | – |

**Quest- und Populationsdaten** sind damit situativ, nicht pauschal nachrangig (ENT-261): In Gilde, Erkundung und bei verfolgtem Vertrag sind sie Szenenkern, sonst Kontinuität mit Relevanzwert.

#### 3.3.4 Gemeinsame Personenauswahl

Eine Funktion ersetzt die sechs Kanäle aus K6, etwa `personenAuswahl(state, zug, perspektive)` in `src/knowledge.js`. Sie liefert eine geordnete Liste von Personen mit einer **Darstellungsstufe**:
- volle Karte
- Kompaktkarte
- Kurzzeile
- nur Name und ID

**Relevanzmerkmale**, alle aus vorhandenen Daten:
- angesprochen oder handelnd: heutiger Interlokutor-Score `context.js:1229–1245`
- Begleiter
- im Spielertext oder in der letzten Antwort genannt, mit vollem Namen oder eindeutigem Kurznamen (§3.4)
- Rückkehr oder Ankunft (`known_at`)
- gemeinsame Geschichte mit Aktualität und `salience` (`knowledge.js:522–531`)
- Vertragsbezug

**Erst bewerten, dann Text bauen** (Fable V6, K10): Die Auswahl rechnet die Relevanz zuerst aus billigen Merkmalen. Dafür reicht ein Durchlauf über die Erinnerungen für alle Personen zugleich (letzte gemeinsame Szene, Zahl der Begegnungen, Ort), dazu Erwähnung, `known_at` und Vertragsbezug. Verlauf, gemeinsame Geschichte und Kartentext entstehen nur für die ausgewählten Personen. Die ungenutzten Felder von `sharedHistory` (`ownFled`, `lastMinute`, `agreements`, `viewer`; `knowledge.js:471–476`, Fable W14) werden dabei entfernt oder genutzt. Ziel [V]: unter 50 ms je Aufruf bei 5.000 Nachrichten statt 0,5–0,6 s, bei gleicher Auswahl wie heute (Vergleich auf der Messmenge).

**Nutzung je Rolle:**
- **Erzähler:** Karten in S und K, je nach Profil.
- **Extractor:** KNOWN PERSON CONTINUITY (heute ≤ 3) aus derselben Liste, ergänzt um alle im Text genannten bekannten Personen.
- **Planner:** wie heute nur Anwesende per ID. Abwesende erreicht er über Namen, die die Auflösung aus §3.4 bindet.

#### 3.3.5 Verzeichnisse für Planner und Extractor

| Verzeichnis | geschützte Stufe (immer) | gereihte Stufe (bis zur Kappe) | Richtkappe [V] | Rest |
|---|---|---|---|---|
| PLACES | aktueller Ort, Ausgänge, RECENT ROUTE (≤ 12), aktive Vertragsorte, Elternort, Siedlung mit Halle, Dungeon des aktuellen Raums, im Spielertext oder in der letzten Antwort genannte bekannte Orte | Geschwister und Kinder nach letztem Besuch, Realmstädte (≤ 4), neue Orte der Siedlung (≤ 6) | 24 Einträge je Rolle | über Namen auflösbar (Ortsbuch, gemessen 36/36) |
| PLACE ANCESTRY (X) | Kette des aktuellen Ortes und der Ziele dieses Zuges | gelistete Orte mit Population oder Jagdbezug | wie PLACES, nur mit Populationsbezug | – |
| OBJECTS | ausgerüstete, eben erhaltene oder benutzte, im Text genannte und Vertragsgegenstände; Dinge hier | übrige gehaltene Gegenstände als Kurzzeile `Name (id)` | 16 Volleinträge + Kurzzeilen | über Namen auflösbar (§3.4, neu) |
| QUESTS / KNOWN CONTRACTS | verfolgter Vertrag, Verträge mit Ziel am Ort | übrige aktive als Kurzzeile | ≤ 6 detailliert | Titel löst `pickQuest` heute schon auf (`v4/commands.js:269–278`) |
| PRESENT | Angesprochene, Handelnde, Begleiter | übrige Anwesende als Kurzzeile | Szenengröße bleibt sichtbar | – |
| GEAR MARKET | in Handelslage oder bei einem Händler | sonst eine Hinweiszeile | – | [O] F-P7 |

**Erwähnungsaufnahme:** Bekannte Namen aus Spielertext und letzter Antwort kommen immer in die geschützte Stufe. Das ist ein billiger Stringabgleich wie heute bei NOT HERE (`context.js:1338–1339`), beschränkt auf Bekanntes (Perspektive).

**Wirkung (hochgerechnet):** Bei 5.000 Nachrichten sinkt der Planner-Nutzerteil von 19.950 auf ≈ 7.700 Zeichen und der Extractor-Nutzerteil von 30.091 auf ≈ 10.300 Zeichen. Gerechnet ist das mit PLACES ≈ 24 × 60 Zeichen, ANCESTRY nur mit Populationsbezug, 16 Volleinträgen in OBJECTS und GEAR MARKET nur im Handel. Bei 1.000 Nachrichten ist der Effekt klein (−15–25 %). Wegen der ausgabegetriebenen Latenz (Forschung F §5.2) spart das vor allem Kosten und Präfill, kaum Wartezeit.

### 3.4 Bekannte, aber nicht gelistete Orte, Gegenstände und Personen (ENT-267)

| Art | Heute [B] | Gegenprobe [G] | Folge |
|---|---|---|---|
| **Orte** | Jede bekannte Orts-ID ist schemagültig (`valid_places`, `catalog.js:363`, `:442`). Namen löst das Ortsbuch auf (`resolvePlaceRef`, `place_book.js:95–129`); Mehrdeutigkeit führt zur Rückfrage CLARIFY (`v4/commands.js:743`) | Bekannte, nicht gelistete Orte, nur beim Namen genannt: **36 von 36** auf die bestehende ID aufgelöst, 0 neue Orte (`npc` 1.000/2.500, `mixed` 5.000). Natürliche Planner-Ziele: 56 von 56 im heutigen Katalog, 53 unter den ersten 10 | Katalogbegrenzung ist für Orte sicher. Lücken: Namensvarianten ohne exakten Namen oder Präfix, Orte fremder Siedlungen mit `parent:null` beim Extractor (Beleg 03 §3.4) |
| **Personen** | Planner nur Anwesende per ID. Extractor: exakte Namen global, **Kurznamen nur für Anwesende** (`delta.js:139–150`). `person.new` mit vollem Namen eines Abwesenden wird abgelehnt (`npc_continuity`, `world.js:1625–1634`) | Rückkehr einer abwesenden Person mit dem Vornamen („Dole“ für Dole Merrow, „Embla“ für Embla Ivers): **2 von 2 legen eine zweite Person an** (`npc.dole_2`), auf .277 und .279. Mit vollem Namen wird die Rückkehr abgelehnt, also kein Duplikat, aber auch keine Anwesenheit | **Vor jeder Kürzung von Personenlisten** braucht es eine Personenauflösung. Das ist zugleich ein Bestandsfehler, unabhängig von F |
| **Gegenstände** | Nur Katalog-IDs und gleichnamige Dinge hier oder bei Anwesenden (`world.js:3599–3608`); `object.new` für ein anderswo vorhandenes Ding legt ein neues an | nicht gesondert geprobt (Codebefund) | Gegenstandsauflösung analog vor einer OBJECTS-Kappe |

**Lösung [V]:**
1. **`resolvePersonRef(state, ref, {scope, perspektive})`** nach dem Vorbild von `resolvePlaceRef`:
   - Ein exakter voller Name ergibt die ID.
   - Ein eindeutiger Kurz- oder Rufname unter den bekannten Personen ergibt die ID. Bekannt heißt hier: Weltbestand der Identität, gefiltert nach „Alaric ist ihr begegnet“.
   - Bei Mehrdeutigkeit wird keine Person angelegt. Das Delta wird mit einer Kontinuitätskorrektur abgelehnt oder bleibt Name.
   - Einbau vor `newEntity` in `person.new` (`world.js:1597–1694`) und in `idOf` (`world.js:621–648`).
   - Eine Rückkehr wird zu `enter`, wenn sie plausibel ist, sonst bleibt es bei der heutigen Ablehnung.
2. **`resolveObjectRef`** für bekannte Gegenstände außerhalb des Katalogs: exakter Name unter den Gegenständen, die Alaric kennt, ergibt die ID. Fehlt ein eindeutiger Treffer, wird kein Gegenstand neu angelegt; `object.new` erhält eine Prüfung „existiert bereits“.
3. **Keine zusätzlichen Pflichtzüge und keine Modellaufrufe:**
   - Die Auflösung läuft in der Engine, nicht im Modell.
   - Eine Rückfrage gibt es nur bei echter Mehrdeutigkeit, wie heute CLARIFY bei Orten.
   - Unbekanntes wird nie aufgelöst. Die Perspektivfilter laufen vor dem Abgleich.
4. **Reihenfolge:** Auflösung und Probe zuerst (Paket F5b, §10); erst danach dürfen OBJECTS- und PRESENT-Listen gekürzt werden.

Die Kurznamen-Regel berührt die Identitätsregeln des Kanons (R2-02, „fuller names do not create new people“). Deshalb steht sie als Entscheidung F-P5 in §11. Sie muss außerdem in das gemeinsame Namens- und Sprecherevidenzmodell passen (ENT-314, ENT-276, ENT-309). Die Auflösung bindet nur die Identität einer schon bekannten Person. Sie ist weder eine Namensquelle noch eine neue Wortliste.

### 3.5 Wissensperspektiven [V]

- **Filtern vor dem Ranking.** Jede registrierte Quelle trägt ihre Perspektive. Gefiltert wird vor der Relevanzauswahl, damit Relevanz nie Unbekanntes einblendet (Kanon E1-B, Forschung F §3.3).
- **Planner/Extractor:** Sie erhalten Identitäten als Weltbestand, weil sie Referenzen binden. Orte bleiben auf Bekanntes beschränkt (heute `catalog.js:117–121`). Die Mischung aus K9 (wahre Namen in PRESENT) wird dokumentiert und nicht in F5 verändert. Sie ist eine Entscheidung des Kanons, keine Leistungsfrage.
- **Erzähler:** Er erhält Spielerwissen für Namen und Erzählerwissen für Verborgenes, wie heute. Die Personenauswahl übernimmt `known_name` und `pcIdentityFor` (K1 aus .279).

### 3.6 Prüfmaß für F5 und für spätere Inhalte

Messmenge nach ENT-270:
- Langläufe: `npc`, `party`, `quest` und `erinnerung` mit 1.000 Nachrichten, `npc` und `mixed` mit 2.500, `mixed` mit 5.000 als Stichprobe.
- natürliche Läufe: User21 und User22
- 20–30 geskriptete Lagen (Gespräch, Handel, Ankunft, Kampf, Gilde, Vertragsverfolgung)
- Kontrolle mit natürlicher Szenengröße wie in Forschung F

| Kennzahl | Definition | Ziel | heute (.279) |
|---|---|---|---|
| **M-P** Pflichtfelder | Feldliste aus §3.3.2 je Zug vorhanden | 0 verdrängt (hart) | Abschnitte P0 immer geliefert; Feldebene nicht geprüft |
| **M-S** Szenenkern | Karten der Angesprochenen/Handelnden und Begleiter-Mechanik | 100 % | Begleiter-Mechanik 100 %; Karten bis 2 |
| **M-K** Kontinuität | Züge mit Kandidaten, in denen KNOWN PEOPLE bzw. die gemeinsame Geschichte geliefert wird; **einschließlich `diagnostics.social`** | ≥ 90 % (≤ 10 % verworfen) als Ausgangswert | 0–16 % |
| **M-E** Erinnerung | Züge mit einem `relevant`-Kandidaten über der Schwelle, in denen mindestens einer geliefert wird | ≥ 80 % [V] | ≈ 0 % ab 1.000 Nachrichten |
| **M-W** Wachstum | P/X-Nutzerteil und Erzählerblock bei 5.000 gegen 1.000 Nachrichten desselben Profils | ≤ 1,2-fach; jede Quelle unter ihrer Registerkappe | `mixed`: P ×1,6, X ×1,7 |
| **M-R** Erreichbarkeit | Namensproben für bekannte, nicht gelistete Orte, Personen und Gegenstände | 100 % aufgelöst oder eindeutige Rückfrage; 0 Duplikate | Orte 36/36; Personen 0/2 ohne Duplikat |
| **M-N** natürliche Ziele | natürliche `go`-Ziele in geschützter oder gereihter Stufe | ≥ 95 % | 56/56 (Rang ≤ 13) |
| **M-Sem** semantisch | je geskriptete Lage eine Liste nötiger Fakten (z. B. Name des Begleiters im Gespräch, Ziel des verfolgten Vertrags, Preis im Handel, Positionen im Kampf), geprüft als Textvorkommen im gebauten Kontext | 100 % | – |
| **M-T** Tokens | Median und p95 des Erzählerblocks, Überlaufzüge | Überlauf nur bei Pflichtfeld-Warnung | Überlauf 10–29/30 |
| **M-WI** World Info | Tokens der ST World Info je Generierung (Lorebook samt Lore-Bridge-Treffern) neben dem Engineblock, Median und p95 (ENT-302) | gemessen, je Quelle unter ihrer Kappe (§3.7) | 363–1.712, Mittel 839 (Fachplan I §4) |
| **M-L** Rechenzeit | Dauer von Kontextaufbau und Katalogbau je Zug, darunter `npcContinuity` | `npcContinuity` ≤ 50 ms je Aufruf bei 5.000 Nachrichten; Kontextaufbau insgesamt nicht langsamer als heute [V] | `npcContinuity` 0,5–0,6 s je Aufruf, zweimal je Zug |

**Werkzeuge:**
- Mit dem Belegordner geliefert:
  - `kontext_verdraengung.mjs` aus Forschung F, erweitert als `f5_kontext279.mjs` um `diagnostics.social`
  - `katalog_wachstum.mjs`
  - `nicht_gelistet_probe.mjs`
  - `personen_kurzname_probe.mjs`
  - `go_ziele_rang.mjs`
  - `personen_kontinuitaet_kosten.mjs` (M-L)
- Im Produkt vorhanden: `tools/context_measure.mjs` (Abnahmemessung .279) und `tools/lorebook_audit.mjs` (M-WI)
- Noch zu bauen:
  - die Pflichtfeldprüfung (M-P)
  - die Faktenliste für M-Sem

**Ausdrücklich:**
- Die 10-%-Schwelle ist ein Ausgangspunkt (TECH-24), kein Ersatz für die semantische Prüfung M-Sem und für natürliche Spieltests.
- Inhaltspakete werden risikoangemessen geprüft (ENT-304, ENT-270): gezielte Schema-, Identitäts- und Kontextprüfungen auf der passenden Teilmenge, keine neue Mock-Kampagne für jedes kleine Lorepaket.

### 3.7 Schutz gegen erneutes unbegrenztes Wachstum (D, G, I, J)

**Registrierungspflicht [V]:**
- Jede neue Kontextzeile eines Fachplans wird im Kontextquellen-Register angemeldet, mit Klasse, Perspektive, Kappe und Situationsbezug.
- Abgenommen wird sie mit den Kennzahlen aus §3.6 auf der relevanten Teilmenge (ENT-270): nur Profile, in denen die Quelle vorkommt, eine Länge mit Wachstum (1.000 oder 2.500) und eine 5.000er-Stichprobe, wenn die Quelle mit der Kampagne wächst.

**Fehlende Kappen** aus den Plänen (Beleg 04 §b) mit Vorschlag [V]:

| Quelle | Plan | Vorschlag |
|---|---|---|
| Vertragsgedächtnis je aktivem v2-Vertrag (+30–80 Tokens) | D1a | Daten in S nur für den verfolgten Vertrag; übrige als Kurzzeile in K; Regeltext einmal in R |
| Anker und Orte in PLACES/ANCESTRY | D, G, I | über die PLACES-Stufen (§3.3.5); Ankerorte nur bekannt und nur im Suchbereich |
| THREADS mit `plan` | C-2 | Kappe 6 bleibt; `plan` nach Relevanz statt Reihenfolge |
| G-Anlasszeilen | G | Klasse K, höchstens 2 Anlasszeilen je Zug über B, C und G zusammen |
| Kampfzeilen E2 und Zustände J | E, J | Pflichtfelder (P) nur für die Mechanik dieses Zuges; Beschreibungstexte in R |
| Lorebook-Gesamtlast (heute 363–1.712 Tokens je Generierung; der Gildeneintrag #26 mit ≈ 544 Tokens feuert über die Lore Bridge in jeder Hallenszene) | I-P1, Fachplan I §4, §10 | eigenes Kontingent (ST World Info) mit gemessener Obergrenze je Zug, gemessen als M-WI (ENT-302) |
| Regionen als Elternorte (+1 Glied in PLACE ANCESTRY) | Fachplan I, ENT-280, ENT-296 | wie jeder Elternort in der geschützten Kette; nur bekannte Regionen (Perspektivfilter vor dem Ranking); Wirkung auf das Ortswachstum mit `katalog_wachstum.mjs` messen |
| SETTLEMENT, LANDSCAPE, KNOWN WAY | Fachplan I | SETTLEMENT und LANDSCAPE Klasse K; KNOWN WAY nur im Reisezug als Teil der Reisemechanik (P) |
| Statische Prompts je Build (.279: Vertrag +110, Planner +81, Extractor +71 Tokens) | alle; Fable R5 | Größe je Build im Register; jede Abnahme misst sie wie die .279-Abnahme (`tools/context_measure.mjs`) |
| Board-Prompt und -Ausgabe | D | Messpunkt T17 mit fester Obergrenze |
| Hinweisversion je Identität (Zustand) | B, C | eine Version je Identität, ältere als Verweis (Form in B/C festlegen) |

**Rangkonflikt Hinweisplatz:** B und C setzen den Hinweisplatz in den nie verdrängten Block `resolved`; G lässt Anlasszeilen bei Budgetdruck weichen. Vorschlag [V]:
- Der Hinweisplatz ist Pflichtfeld (P), wenn er eine in diesem Zug gebuchte PULSE-Tatsache trägt, sonst Kontinuität (K).
- G-Anlasszeilen sind immer K.

Entscheidung F-P6.

### 3.8 Wechselwirkung mit C-0 und .279

| Änderung | Wirkung auf F5 |
|---|---|
| C-0 `companions` (Priorität 0) | bleibt Pflichtfeld (Begleiter-Mechanik); Kurzgeschichte ≤ 80 Zeichen gehört zu K |
| C-0 Kompaktkarte, Sozialanteil | Karten werden Darstellungsstufen der Personenauswahl; der Sozialanteil entfällt zugunsten der Quoten in §3.3.2 |
| C-0 KNOWN PEOPLE hinter den Szenenabschnitten (Abnahmekorrektur T-01) | wird durch die Relevanzwerte ersetzt; das Abnahmeziel „Szene geht vor“ bleibt über die S-Mindestanteile erhalten |
| .279 K1 Namensquellen, Begleiter-Namenswissen | die Personenauswahl nutzt `known_name`/`pcIdentityFor`; die Kurznamenauflösung (§3.4) darf Namenswissen Alarics nicht verändern, sie bindet nur Identität |
| .279 K2 PARTY TALK, `party_share` | PARTY AGREEMENTS bleibt S im Gespräch mit Begleitern und bei Ansprüchen, sonst K |
| .279 K5 NOT PRESENT/AWAY | wird Teil der Personenauswahl (Begleiter abwesend: Kurzzeile) |

---

## 4. F1 – Gemeinsamer inkrementeller Revisionsdienst

Alle 44 Revisions-, Hash-, Identitäts- und Persistenzmechanismen sind mit Datei:Zeile, Datenumfang, Verfahren, Aufrufern, Häufigkeit, Verhalten bei Abweichung und Schutzziel in [Beleg 01](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/01_F1_REVISIONSMATRIX.md) erfasst. Alle sind seit .277 unverändert.

### 4.1 Zuständigkeitsmatrix (verdichtet) [B]

| Gruppe | Mechanismen | prüft | Häufigkeit | Schutzziel |
|---|---|---|---|---|
| **Text- und Eingabebindung im Record** | `text_hash` (Antwort), `input_hash` (Spieler), `action_input_hash`, Felder der HUD-Eingabe (`id`, `revision`, `base_revision`, `origin`), `pending_action_input` | hash32 des Textes bzw. kanonisches JSON der HUD-Eingabe | `text_hash` **je Faltung je Antwort** (`host.js:50`) und je Statuszeilen-Render (`index.js:809`); Eingabe je Zug/HUD-Aktion | veraltete Swipe-Kopie trägt keine Fakten; Eingabe wird genau einmal aufgelöst; HUD-Wahl unveränderlich |
| **Präfix-Fingerabdrücke (flüchtig)** | `historyKey` (`runtime.js:1049–1051`), `current()` der Vorbereitung (`:882`) und der Extraktion (`:1188–1194`) | aktive Nachrichten: Text, gefilterte Events, Extraktionsstatus, Eingabe-Hash; dazu Objektidentitäten | ≈ 7× je Zug, +2 je Reparatur | keine Buchung auf einem während eines Modellaufrufs veränderten Verlauf |
| **Präfix-Fingerabdruck (persistiert)** | `actionPrefix` (`action_input.js:28–30`) | ganzer Record inkl. HUD-HTML und Telemetrie, `swipe_id` | je Render höchstens 1× (Projektion), je HUD-Zug 2× frisch | HUD-Entwurf an Weltstand binden; **zugleich ID-Saat** neuer Party- und Taktik-Ereignisse (`party_actions.js:108`, `:163`) und gespeichert als `base_revision` |
| **Projektionsstempel** | `stampOf`, Cache-Schlüssel, Verify-Option (`ui/projection.js:18–25`, `:86–90`) | 17 Werte je Nachricht, Identität und Inhalt, kein Hash | je Render mehrfach O(n) | nur Cache, nie Autorität |
| **Persistenzbeweis** | `recordSignature` (`action_persistence.js:12`, 5× je Speicherung), Rücklesen (`:33–41`), `signature`/`verifySavedChat` (`continuation.js:4–29`, fünfter Ganzchat-Fingerabdruck) | **alle** ST-Felder aller Nachrichten, fremde Erweiterungen, `chat_metadata` | je Speicherung | kein verzögerter Snapshot überschreibt neuere Felder; Erfolg erst nach bewiesener Persistenz |
| **Nebenläufigkeit** | `avereth_save_revision`, Web Lock, Speicherwarteschlange, Chat-Ursprung (`chatOrigin`/`hostChatKey`), Epoche, `persistenceBlocked`, `worldJobs.belongs`, Provider-Leases, ST-Integrity | Zähler, Ursprung, Identitäten | je Speicherung, je Host-Ereignis, je Job | Lost-Update unter Erweiterungsschreibern; Chat-Identität; Entwertung laufender Arbeit |
| **Revisionsbaum** | Elternschlüssel, Fork, `avereth_inactive`, `avereth_edits`, `avereth_unplayed`, `avereth_protected_edit` (`revisions.js`, `runtime.js:1414–1475`) | indexbasierte Schlüssel, Archiv ganzer Records | je Zug, Edit, Swipe | Edits ändern gebuchte Fakten nie still |
| **Faltungsschutz** | `inputRecordError`, `foldBlock`, `closeLatePending`, Regenerate-Wiederverwendung, `negotiationRevision` (Zustandsebene, im Event) | Gleichheiten, erste Faltungs-Failure | je Faltung | kein autoritativer Schritt auf Teilzustand |

### 4.2 Was zusammengehört und was nicht

**Zusammenführbar** [B, Beleg 01 §b1]:
- die zwei identischen `canonical()`
- die zwei Chat-Ursprungsfunktionen: gleiche Daten, nur anderes Fehlerverhalten
- das Prädikat „Record passt zum Text“ an ≈ 15 Stellen, jedes Mal ein neuer hash32 über den ganzen Text
- die mehrfache `recordSignature` derselben Speicherung
- das doppelte Rücklesen bei Weltabgleich und `not_executed`
- `historyKey`, das ≈ 7× je Zug vollständig neu serialisiert wird

**Nicht blind zusammenlegen** [B, Beleg 01 §b2]:

| Paar | warum nicht |
|---|---|
| `recordSignature` gegen jeden mechanischen Fingerabdruck | Der Persistenzbeweis muss **alle** ST-Felder und fremde Erweiterungen umfassen (Kommentar `action_persistence.js:10–11`; Tests R1 `tests/v4/action_persistence.test.js:59–80`). Umgekehrt würde ein Vollfeld-Fingerabdruck als Aktualitätsprüfung bei jeder harmlosen ST-Mutation abbrechen (`token_count`, `gen_*`, Swipe-Kopie) |
| `historyKey` gegen `actionPrefix` | `actionPrefix` ist persistiert und ID-Saat. Eine neue Definition ändert die IDs neuer Ereignisse und entwertet offene Reservierungen; sie ist nur an einer Build-Grenze zulässig (keine Migrationspflicht vor der Beta) |
| Projektionsstempel gegen Inhaltsfingerabdrücke | Der Stempel ist Cache; seine In-place-Lücke ist dokumentiert (`projection.js:9`) |
| `text_hash`/`input_hash` gegen einen externen Dienst | sind Teil der Fold-Semantik und überleben Reload, Swipe-Kopie und Export; ein flüchtiger Stempel kann sie nicht ersetzen |
| `avereth_save_revision`, Integrity und Web Lock | drei verschiedene Ziele: Lost-Update, Dateiidentität, Serialisierung im Browser |
| Epoche gegen `historyKey` | die Epoche fällt bei jedem Host-Ereignis, `historyKey` erkennt Änderungen ohne Ereignis; beide nötig |

**Ein mechanischer Fingerabdruck ist kein Beweis eines nativen ST-Speichervorgangs** [B]. ST speichert ganze Nachrichtenobjekte samt Kopf (`ST script.js:7421–7445`). Das Verify vergleicht heute die **Platte mit dem gesendeten Snapshot**, nicht mit dem Speicher. Der Vergleich Speicher gegen Snapshot steuert nur den Status (`action_persistence.js:80–82`). Revisionsnummer und Dateigröße allein genügen nicht (ENT-264). Der Zähler erkennt nur Schreiber mit aktiver Erweiterung (Beleg 01 §b3).

### 4.3 Architekturvarianten

| Variante | Idee | Erkennt Inhaltsänderung ohne Ereignis? | Kosten je Abfrage | Persistenzbeweis | Bewertung |
|---|---|---|---|---|---|
| V1 nachrichtenbezogene unveränderliche Revisionen | jede Schreibstelle vergibt eine neue Revisionsnummer je Nachricht; Präfix = Folge der Nummern | **nein** (ST und fremde Erweiterungen vergeben keine) | minimal | nein | nur als Beschleuniger |
| V2 inkrementelle Hashkette | Fingerabdruck je Nachricht, zwischengespeichert mit billigem Gültigkeitsschlüssel; Präfix = Kette | ja, sobald der Gültigkeitsschlüssel anschlägt; fremde In-place-Änderung erst beim Vollabgleich | O(geändert) + O(n) Kombination | ja, mit Vollabgleich der Platte | **empfohlen** |
| V3 hierarchische Fingerabdrücke (Blöcke, Merkle) | Blockdigests über Nachrichtengruppen | wie V2 | O(log n) | ja, und lokalisiert Abweichungen | später für Diff und getrennte Ablage |
| V4 invalidierungsbasierte Präfixberechnung | Ergebnisse je Ende zwischenspeichern, bei Host-Ereignissen verwerfen | **nein** ohne Ereignis | minimal | nein | nur als Beschleuniger |
| V5 getrennte Revisionen in einem Dienst | ein Dienst, mehrere Umfänge: mechanisch, persistierter Präfix, Host-Snapshot | je Umfang wie V2 | wie V2 | ja (Umfang Host) | **empfohlen zusammen mit V2** |

### 4.4 Gegenprobe und Empfehlung

**Prototyp [G]** (außerhalb des Produktcodes): `werkzeuge/revisionsdienst_prototyp.mjs`. Je Nachricht zwei Fingerabdrücke mit genau dem Datenumfang von `historyKey` und `actionPrefix`, zwischengespeichert in einer `WeakMap` mit Gültigkeitsschlüssel aus Identitäten (Text, Swipe-Index, Record-Objekt, Record-Zähler `rev`, HUD-Eingabe), verkettet zu Präfix-Fingerabdrücken.

| Kosten (ms, CPU) | 1.000 | 2.500 | 5.000 |
|---|---:|---:|---:|
| `historyKey` voll | 33 | 101 | 160 |
| `actionPrefix` voll | 197 | 365 | 691 |
| Dienst, Erstaufbau (beide Umfänge) | 222 | 389 | 825 |
| Dienst, Abfrage ohne Änderung | 0,8 | 2,7 | 5,3 |
| Dienst nach neuem Zug (2 Nachrichten neu) | 1,3 | 2,2 | 4,6 |
| Vollabgleich (alle Nachrichten neu) | 131 | 407 | 723 |

| Änderung | `historyKey` | `actionPrefix` | Dienst (mech/voll) | nach Vollabgleich |
|---|---|---|---|---|
| Text einer alten Antwort geändert | erkennt | erkennt | erkennt/erkennt | – |
| Record über Schreibstelle ersetzt | erkennt | erkennt | erkennt/erkennt | – |
| Record in place geändert, Zähler erhöht | erkennt | erkennt | erkennt/erkennt | – |
| Record in place geändert, **ohne** Zähler (fremder Schreiber) | erkennt | erkennt | **nein/nein** | erkennt |
| Anzeigefeld in place geändert, ohne Zähler | – (außerhalb des Umfangs) | erkennt | –/**nein** | erkennt |
| Swipe-Wechsel (ST ersetzt Text und `extra`) | erkennt | erkennt | erkennt/erkennt | – |
| Nachricht gelöscht | erkennt | erkennt | erkennt/erkennt | – |
| Chatwechsel bei gleichem Inhalt | – | – | – | – (eigene Prüfung über Ursprung) |

**Empfehlung [V]: V2 + V5.** Ein Revisionsdienst je Chat-Ursprung mit verketteten Nachrichten-Fingerabdrücken in getrennten Umfängen. Er folgt drei Regeln:
1. Alle Schreibzugriffe der Erweiterung auf Records laufen über **eine** Schreibstelle (`setRec` erhöht `record.rev`). Heute schreiben V4-Pfade neue Objekte; einzige faltungsunwirksame Ausnahmen sind `runtime.js:1020` (`command.posted`) und `host.js:32` (`record.build`).
2. Host-Ereignisse (Edit, Swipe, Löschung, Chatwechsel) verwerfen gezielt ab dem betroffenen Index (V4 als Beschleuniger).
3. Ein **Vollabgleich** läuft an festen Punkten: beim Laden des Chats, bei jeder verifizierten Speicherung im Rahmen des ohnehin nötigen Rücklesens, und im Verify-Modus bei jeder Abfrage. Damit wird eine fremde In-place-Änderung spätestens bei der nächsten Speicherung erkannt, und der Dienst meldet sie als Befund.

Der Persistenzbeweis behält den vollen Feldumfang und braucht weiterhin einen kollisionsfesten Vergleich. 32-Bit-FNV ist dafür zu schwach (Beleg 02 R4). Vorgeschlagen ist ein 53- oder 64-Bit-Digest je Nachricht plus Kette. `crypto.subtle` gibt es nur im sicheren Kontext, deshalb braucht es eine JS-Implementierung.

### 4.5 Vorgeschlagene Schnittstellen und Datenstrukturen [V]

```js
// src/v4/revisions.js (bestehendes Modul, erweitert) – ein Dienst je Chat-Ursprung
createRevisionService({ hash, verify = false }) → {
  digest(msg, scope)          // scope: 'mech' (Umfang historyKey) | 'prefix' (Umfang actionPrefix) | 'host' (alle Felder)
  prefix(chat, end, scope)    // Kette über aktive, gespielte Nachrichten [0,end)
  touch(msg)                  // Schreibstelle: von setRec aufgerufen (record.rev++)
  invalidate(fromIndex)       // Host-Ereignis: Edit, Swipe, Löschung
  reset(origin)               // Chatwechsel: neuer Ursprung, leerer Cache
  sweep(chat, {from, to})     // Vollabgleich; meldet veraltete Einträge (Befund) und korrigiert sie
  stats()                     // Erstaufbau, Treffer, Neuberechnungen, gefundene Fremdänderungen
}
Entry = { key: [mes, swipe_id, is_user, is_system, avereth_inactive, avereth_unplayed,
                extra, extra.avereth, extra.avereth.rev, extra.avereth_action_input, swipe_info, swipes],
          mech, prefix, host }   // Digests; key wird nur mit === verglichen
```

| Heutiger Aufrufer | künftig | Verhaltensgleichheit |
|---|---|---|
| `historyKey(chat, end)` | `svc.prefix(chat, end, 'mech')` | gleiche Entscheidung (andere Zahl; flüchtig, nur innerhalb einer Operation verglichen) |
| `actionPrefix(chat, end)` | bis zur Build-Grenze unverändert berechnet (Wert wird gespeichert und ist ID-Saat); ab einem neuen Build `svc.prefix(…, 'prefix')` mit **verengtem** Umfang ohne Anzeige- und Telemetriefelder | an der Build-Grenze neue Werte; keine Migration (02 §0) |
| `recordSignature` 5× je Speicherung | Snapshot-Digest aus dem Cache plus **ein** Volldigest über die gelesene Platte | gleicher Feldumfang, kollisionsfester Digest |
| `signature` (`continuation.js`) | `svc.prefix(…, 'host')` bis `end` plus Revisionsfelder | gleicher Umfang |
| `stampOf` (Projektion) | darf den Dienst als zusätzlichen Stempel nutzen (schließt die In-place-Lücke `projection.js:9`) | Cache bleibt Cache |
| `hash32(mes)` je Faltung und Render | Memo je (Nachricht, `mes`-String), wie `revisions.js:6–13` | identisch |

### 4.6 Invalidierung und Verhalten je Lage

| Lage | heute [B] | mit Dienst [V] |
|---|---|---|
| Text einer alten Nachricht geändert, ohne Edit-Ereignis | Antwort-Events fallen **still** aus der Faltung (`host.js:50`), bis etwas Späteres scheitert; Spielertext normaler Eingaben wird nicht geprüft | Gültigkeitsschlüssel (`mes`) schlägt an → neuer Digest → Präfix ändert sich; zusätzlich **Befund** „Text ohne Edit-Ereignis geändert“ statt stillem Ausfall |
| In-place-Änderung in einem Record | Faltung liest live; Projektion merkt es nicht, wenn dasselbe Events-Array bleibt | über die Schreibstelle sofort; fremd spätestens beim Vollabgleich der nächsten Speicherung |
| Swipe-Wechsel | ST ersetzt `extra` (neues Objekt) → `text_hash` schützt | neues Objekt → Neuberechnung nur dieser Nachricht |
| Regenerate | Record-Wiederverwendung bei gleicher Eingabe | unverändert; Präfix bis `u` unverändert, nur die neue Antwort kommt hinzu |
| Löschung | ohne Revisionslinks keine Erkennung, die Faltung ändert sich still oder scheitert später | Kette über die tatsächliche Folge → Präfix ändert sich ab dem Index; Befund „Löschung mitten im Chat“ |
| Edit einer alten Nachricht | Fork, Suffix inaktiv, Archiv | `invalidate(index)`; Archivfelder im Umfang `host` |
| Chatwechsel | Ursprung, Epoche, Array-Identität | `reset(origin)`; der Inhaltsdigest ersetzt **nicht** die Ursprungsprüfung |
| Späte Modellantwort | `current()` mit `historyKey` und Identitäten | gleiche Konjunktion, `historyKey` aus dem Dienst |
| Änderung während Async | Snapshot eingefroren, Signatur vor und nach Prior-GET | Digest vor und nach statt voller Signatur |
| Parallele Tabs/Speicherungen | Web Lock (nur sicherer Kontext), Warteschlange, Revisionszähler, Rücklesen | unverändert; Fallback ohne sicheren Kontext ergänzen (§4.8) |
| Fehlgeschlagene oder abgebrochene Buchung | `foldBlock`, `continuation`, `persistenceBlocked` | unverändert; der Dienst ändert keine Buchungsregel |

### 4.7 Übergangsplan [V]

| Schritt | Inhalt | Schalter | Abnahme | Rücknahme |
|---|---|---|---|---|
| 1 Schatten | Dienst rechnet neben den alten Funktionen; jede Abfrage wird verglichen, Abweichungen protokolliert | `revisionService: 'shadow'` | 0 Abweichungen in Suite, Replay, Revisionstests, Langlauf-Momentaufnahmen 1.000/2.500/5.000 und ST-Host-Smokes (Speicher-Rennen) | Schalter aus |
| 2 Staleness | `historyKey` und Prüfungen in `current()` aus dem Dienst; eine Vollberechnung beim Commit bleibt zunächst erhalten | `'on'` | wie 1; zusätzlich Mutationstests „Änderung während Async“ (F4) | Schalter `'shadow'` |
| 3 Persistenz | Signaturen der Speicherung aus dem Dienst, ein Volldigest über die Platte (F2-Schritt 2) | gemeinsam mit F2 | Speicher-Rennen-Smokes, R1-Tests, Messung je Speicherung | Schalter |
| 4 Build-Grenze | verengter `actionPrefix`-Umfang (ohne Anzeigen und Telemetrie) | nur mit neuem Build | neue Kampagne mit Speichern, Laden, Fortsetzen, Revision | Rückkehr zum alten Build |

### 4.8 Bestandslücken, die der Plan gefunden hat [B]

| Lücke | Stelle | Schwere | Paket |
|---|---|---|---|
| Antworttext ohne Edit-Ereignis geändert → Events fallen still weg | `host.js:50` | mittel (still) | F1 (Befund statt Stille) |
| Löschung mitten im Chat ohne Revisionslinks unerkannt | Beleg 01 §c | mittel | F1 |
| Projektionstest „changed in place“ ersetzt in Wahrheit das Events-Array | `tests/ui/projection.test.js:43–50` | gering (Testlücke) | F4 |
| Overswipe löst eine zusätzliche verifizierte Speicherung aus | `index.js:1029–1037` | gering | F2 |
| Ohne sicheren Kontext (ST über `http://` im LAN): kein tabübergreifendes Lock; `crypto.randomUUID` ohne Fallback in der HUD-Eingabe | `action_persistence.js:29`, `action_composer.js:26` | mittel bei LAN-Nutzung | F2-Schritt 2 (Fallback wie `request_control.js:44`) |
| Records dieses Commits tragen noch den Build-Stempel .278 | `src/util.js:6` | Hinweis (Paketversion wird beim Abschluss von .279 gesetzt) | – |

---

## 5. F2 – Persistenz und historische Anzeigen

Vollständiges Datenmodell je Nachricht mit Schreibern, Lesern, Klasse und Rekonstruierbarkeit, SillyTavern-Verhalten und 18 Reduktionskandidaten: [Beleg 02](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/02_F2_PERSISTENZMATRIX.md).

### 5.1 Datenklassen [B]

| Klasse | Inhalt (Beispiele) | Anteil der Datei, natürlich (User22 .277 / User21 .276) |
|---|---|---:|
| **1 Autoritative Ereignisse** | `extra.avereth.events` (aktive Nachricht und je Swipe in `swipe_info`) | 25 % / 29 % (davon in Swipe-Kopien 6 / 7 %) |
| **2 Originaltext** | `mes`, `swipes` | 7 % / 7 % |
| **3 Revision und Identität** | `text_hash`, `input_hash`, HUD-Eingabe mit Hash, `extraction.status`, `continuation`, `command`, Revisionsfelder (`avereth_parent`, `avereth_fork`, `avereth_inactive`, `avereth_unplayed`, `avereth_edits`), `v`, `build` | 2 % / 2 % |
| **4 Abgeleitete Anzeigen** | `extra.display_text`, `hud`, `panel` (je aktive Nachricht und je Swipe-Kopie), `corrections`/`rejected`/`system` | **51 % / 50 %** |
| **5 Diagnose und Messung** | `narration` (inkl. Kontextkopie), `extraction.raw`, `plan.raw`, `llm`, `perf`, `ir`, `interp` | 5 % / 5 % |
| **6 Host-Kopien und Metadaten** | übrige `swipe_info`-Inhalte, ST-Felder (`send_date`, `gen_*`, `token_count`), `chat_metadata` (inkl. `integrity`, `avereth_save_revision`) | 6 % / 6 % |

`swipe_info` allein macht 37 % der Datei aus: SillyTavern klont `extra` vollständig in die Swipe-Information (`ST script.js:6786–6809`, `:6896–6942`), die Erweiterung zusätzlich bei jedem `setRec` (`host.js:38–44`).

### 5.2 Was rekonstruierbar ist [G]

**Gegenprobe** `werkzeuge/rekonstruktion_probe.mjs`: Je Antwort mit Anzeige werden die Zustände vor und nach der Nachricht gefaltet. Damit rechnen die Produkt-Renderer (`worldPanel`, `boardView`, `renderHud`, `showPanel`) Panel, HUD und `display_text` aus den gespeicherten Record-Feldern neu, im selben Build wie der Chat.

| Chat | geprüfte Antworten | Panel byte-gleich | HUD byte-gleich | `display_text` aus Teilen byte-gleich |
|---|---:|---:|---:|---:|
| User22 (.277, natürlich) | 24 | 100 % | 100 % | 100 % |
| `kampf` 500 (.277, jede zweite Antwort) | 119 | 100 % | 100 % | 100 % |

**Größe der rekonstruierbaren Anzeigen** samt ihrer Swipe-Kopien [G]: 50 % der Datei (User22), 62 % in den Langläufen (`kampf` 500, `mixed` 1.000 und 5.000; bei 5.000 Nachrichten 55 von 89 MB).

**Grenzen der Rekonstruktion** [B, Beleg 02 §b]:
- **Renderer-Version:** Ein Neurendern zeigt das Bild des **aktuellen** Renderers. Innerhalb eines Builds ist es byte-gleich. Nach einem Build-Wechsel kann es abweichen; das ist ohnehin kein Pflichtfall (keine Save-Pflicht über Builds).
- **Inhalte außerhalb der Ereignisse:** `system` und `opened` des Panels sind nicht aus Ereignissen ableitbar. Sie stehen im Record und bleiben dort (klein, < 1 %).
- **Letzte Antwort:** Das letzte Kampf-HUD ist Eingabefläche des Composers (`action_composer.js:329–333`). Es muss immer gerendert vorliegen.
- **Spielernachrichten:** Ihr `display_text` ist Text plus Aktionsetikett aus der HUD-Eingabe (User22: 17 Nachrichten, 2,3 KB) und ebenfalls ableitbar.

### 5.3 Speichervorgänge je Zug [B] und ihre Kosten

**Je erzähltem Zug laufen mindestens fünf verifizierte Speicherungen** (Beleg 01 §d2), nicht drei wie in Forschung F angenommen:

| # | Auslöser | Stelle | auf dem kritischen Pfad |
|---|---|---|---|
| 1 | SillyTavern, nach dem Senden | `ST script.js:5915` (`saveChatConditional`, nicht entprellt) | ja |
| 2 | Erweiterung, neuer Spieler-Record | `index.js:525` | ja |
| 3 | Erweiterung, Antwort `pending` | `index.js:664` | ja |
| 4 | SillyTavern, Ende der Generierung | `ST script.js:5573` (streamend `:3815`) | parallel zum Weltjob, CPU im selben Hauptthread |
| 5 | Erweiterung, Weltabgleich | `index.js:370` | ja (Barriere des nächsten Zugs) |

Die nativen Speicherungen leitet die Erweiterung über `fetch` in ihren verifizierten Pfad (`index.js:571–583`). Je Zug fallen damit an:
- **8 Ganzchat-Klone**
- **25 kanonische Ganzchat-Signaturen**
- **15 Vollübertragungen**
- 7× `historyKey`
- 6 Voll-Folds
- 1–2 Vollbackups durch den ST-Server (gedrosselt 10 s)

**Hostzeit je erzähltem Zug, neu hochgerechnet** (gemessene Einzelkosten aus Forschung F §2.2 × fünf Speicherungen; nur CPU, ohne Netz und Browser; **keine** gemessene Wartezeit):

| Nachrichten | Engine-Arbeit (gemessen) | 5 Speicherungen (hochgerechnet) | Hostzeit je Zug (hochgerechnet) |
|---:|---:|---:|---:|
| 1.000 | 0,4–0,7 s | 8,5–15,5 s | **≈ 9–16 s** |
| 2.500 | 1,2–4,0 s | 27,5–31,5 s | **≈ 29–36 s** |
| 5.000 | 3,3 s | ≈ 52,5 s | **≈ 56 s** |

Forschung F nannte mit drei Speicherungen 5,5–10 s, 18–23 s und ≈ 35 s. Die Spalte „Engine-Arbeit“ stammt aus Forschung F (.277) und ist für .279 eine Untergrenze: `npcContinuity` kostet bei 5.000 Nachrichten je Zug ≈ 0,6–0,75 s mehr als auf .277 (K10, G18). Native Speicherungen kosten etwas anders als die eigenen (1 Klon, dazu JSON-Parse und Entpacken statt 2 Klonen). Ob und wie diese CPU-Zeit als Wartezeit erlebt wird, misst erst F-M0 (§9, ENT-263).

**Gegenprobe Entlastung [G]:** Eine Kopie ohne rekonstruierbare Anzeigen älterer Nachrichten (`werkzeuge/anzeigen_entlasten.py`) entfernt `display_text`, `hud` und `panel` außer bei den letzten 20 Nachrichten, auch aus allen Swipe-Kopien. Die CPU-Kosten einer verifizierten Speicherung auf dem .279-Code (`speicherkosten.mjs`):

| Nachrichten | Datei | entlastet | eine Speicherung | entlastet | gefalteter Zustand |
|---:|---:|---:|---:|---:|---|
| 1.000 (`mixed`) | 16,7 MB | 6,3 MB (−62 %) | 2,52 s | 1,44 s (−43 %) | byte-gleich |
| 5.000 (`mixed`) | 88,9 MB | 32,1 MB (−64 %) | 12,6 s | 7,15 s (−43 %) | byte-gleich |

Die Speicherzeit sinkt weniger als die Dateigröße, weil Klone und kanonische Signaturen von der Objektzahl abhängen. Diesen Rest adressiert F1 (§4).

### 5.4 Zielmodell: Arbeitsform und Speicherform [V]

**Grundsatz:** Im Speicher (Arbeitsform) bleibt alles wie heute. Persistiert wird eine **Speicherform**, die die Persistenzschicht beim Schreiben bildet (`persistView`, in `action_persistence.write`). Sie gilt auch für die abgefangenen nativen Speicherungen. Das Verify vergleicht die Platte mit der Speicherform des Snapshots, der Statusvergleich die Speicherform des Speichers.

| Klasse | Speicherform |
|---|---|
| 1, 2, 3 | vollständig, in aktiver Nachricht **und** in jeder Swipe-Kopie (einzige Quelle der Alternativen) |
| 4 Anzeigen | nur für die letzten **K** Antworten (Richtwert K = 20; mindestens die letzte Antwort) und nur in der aktiven Nachricht; in Swipe-Kopien und älteren Nachrichten nicht. Rekonstruktion auch der Alternativen sichern (GPT-FF-06); Entlastungsprobe behielt 20 Nachrichten, nicht Antworten |
| 4 `corrections`/`rejected`/`system` | bleiben (klein; `system`/`opened` nicht ableitbar; Prompt liest das Historienfenster) |
| 5 Diagnose | `extraction.raw`, `narration.context`, `llm`, `perf`, `plan.raw` zunächst vollständig erhalten (GPT-FF-05); spätere Aufbewahrungs-/Archiventscheidung nur bei belegtem Bedarf |
| 6 Host | unverändert; `chat_metadata.integrity` nie anfassen |
| `avereth_edits` | nur faltungsrelevante Teile und Identität; Anzeige beim Wiederherstellen neu rendern |

**Rendern bei Bedarf:**
- Fehlt einer angezeigten älteren Antwort `display_text`, rendert die Erweiterung es aus fold(≤ id) und Record neu: beim Chatwechsel für den sichtbaren Bereich, beim Hochscrollen und beim Swipe zurück. Den Zustand bis zur Nachricht liefern die Stützpunkte der UI-Projektion (`ui/projection.js:49–91`).
- Für inaktive Revisionen gilt die vorhandene Ersatzanzeige (`runtime.js:1380`).
- Neugerenderte Anzeigen werden nicht zurückgeschrieben, solange die Nachricht älter als K ist.
- Ohne Neurendern zeigt SillyTavern nur die Prosa (`ST script.js:2529`). Das ist der sichere Rückfall.

**Wirkung:**
- **Gemessen (offline, CPU):** −62–64 % Datei, −43 % je Speicherung.
- **Hochgerechnet:** Rendern einer älteren Antwort ≈ 2 Faltungen ab Stützpunkt + Renderer, ≈ 10–50 ms bei 5.000 Nachrichten (Stützpunkt-Fortsetzung 26 ms, Forschung F §6.2). Nur für sichtbare Nachrichten.

**Abgleich mit dem Fable-Restpaket (U1, R4) [B]:**
- Außerhalb des Kampfes enthält `record.hud` zwei Tafeln: das alte Charakterpanel und das World-Panel (`hud.js:365–386`).
- Das Charakterpanel blendet nur eine CSS-Regel aus, solange „Altes Charakter- und Party-HUD“ aus ist (`style.css:518–519`). Laut Fable sind das bei User21 ≈ 3,2 kB je Antwort.
- R4 soll es nur noch bei eingeschalteter Option bauen. Das verkleinert Klasse 4 schon vor F12-1.
- F12-1 entfernt danach nur die übrigen Anzeigen älterer Antworten. Beide folgen derselben Regel: Neurendern bei Bedarf, nie für das Kampf-HUD der letzten Antwort. F12-1 plant das Charakterpanel nicht ein zweites Mal.

### 5.5 Weniger Kopien, Serialisierungen, Signaturen, Übertragungen und Speichervorgänge

| Gruppe | Maßnahmen (Beleg 02 §d) | Verhaltensänderung | Entscheidung |
|---|---|---|---|
| **A – reine Implementierung** | R1 ein Klon je Speicherung statt zwei · R2 Signatur vor dem Prior-GET entfällt (die vor dem POST bleibt) · R3 Status-Signatur nur ohne wartenden Folge-Save · R7 Rücklesen an `verifySavedChat` weiterreichen · R10 Texthash-Memo · R17 Statuszeile je Projektionsstand | keine | nein |
| **B – mit F1** | Signaturen aus dem Revisionsdienst, ein kollisionsfester Volldigest über die Platte (R4) | gleicher Prüfumfang | nein |
| **C – Speicherform** | R12 Anzeigen, R13 alte Telemetrie, R15 Edit-Archiv | ältere Antworten zeigen ohne Neurendern nur Prosa | **F-P2** (K, Rendern) |
| **D – Speicheranzahl** | R8: (a) einen nativen Snapshot nur quittieren, wenn bewiesen ist, dass er der zuletzt verifizierten Platte entspricht und sich deren Revision nicht geändert hat; (b) Speicherung 3 durch das ST-Ende der Generierung ersetzen und den Weltjob daran koppeln → **5 → 3 Speicherungen je Zug** | Regel „never merely acknowledged“ (`action_persistence.js:53–55`) wird auf „nur mit Beweis“ geändert | **F-P3** |
| **E – Host** | R5 Kopfzeilen-Endpunkt (ST-Server-Plugin) statt ganzem Prior-GET · R6 gzip-Upload | keine | optional, Host-Eingriff |
| **F – nicht möglich** | R16: SillyTavern klont `extra` in Swipes immer vollständig; Abhilfe nur über ein kleineres `extra` (C) | – | – |

**Hostzeit nach F1/F2, hochgerechnet** (theoretisch; aus gemessenen Teilkosten der Speicherung, Beleg 05):
- **5.000 Nachrichten:**
  - Entlastet kostet eine Speicherung 7,15 s.
  - Ohne zweiten Klon und zwei Signaturen (A) sind es ≈ 5,1 s; mit Digest statt der übrigen Vollsignaturen (B) ≈ 3,6 s.
  - Mit 3 statt 5 Speicherungen (D) kommen ≈ 11 s Speicherzeit je Zug plus 3,3 s Engine zusammen, also **≈ 14 s** statt ≈ 56 s.
- **1.000 Nachrichten:** **≈ 3 s** statt ≈ 9–16 s.
- Erst F-M0 und die Abnahme von F2 messen das im Host.

### 5.6 Getrennte persistente Eventablage (Langfristvariante, nicht festgelegt) [V]

**Idee:** Ereignisse und Records liegen außerhalb der ST-Chatdatei, zum Beispiel als Begleitdatei je Chat über ein ST-Server-Plugin oder in IndexedDB. Der Chat trägt nur Verweise (Nachrichtenidentität, Swipe-Index, `text_hash`). Gespeichert wird nur der neue Zug, append-only.

| Kriterium | Bewertung |
|---|---|
| Nutzen | Speicherkosten unabhängig von der Kampagnenlänge; Chatdatei klein |
| Kanon | zulässig nur, wenn die Ablage die **einzige** Quelle der Ereignisse ist; Chat und Ablage dürfen nicht unabhängig veränderbar sein (ENT-262) |
| SillyTavern | ersetzt `extra` beim Swipe vollständig und trägt bei Neugenerierung den alten Record weiter (`ST script.js:10119–10134`, `:10396–10416`) → Zuordnung vor jeder Faltung und jedem Render neu herstellen; Löschung, Verzweigung, Backup, Export, Import und Gerätewechsel müssen beide Teile gemeinsam behandeln |
| Risiko | hoch: Integrität zweier Dateien, verwaiste Records, Teilwiederherstellung |

**Auslösekriterien (Vorschlag für die gesonderte Entscheidung, ENT-271):** Erst nach F1/F2 (und ggf. F6) wird sie erwogen, und nur wenn die Hostmessung im echten ST bei 5.000 Nachrichten eines der folgenden zeigt:
- Wartezeit bis zur sicheren Folgeeingabe auf der schnellen Route > 2-fach der Modellzeit
- Hostzeit je Zug > 20 s auf dem Referenzrechner
- Chatdatei > 100 MB

Bis dahin keine Festlegung.

### 5.7 Schritte und Rücknahme [V]

F1 und F2 werden gemeinsam geplant, aber in drei unabhängig prüfbaren Schritten umgesetzt. Jeder Schritt hat einen eigenen Schalter.

| Schritt | Inhalt | unabhängig rücknehmbar durch |
|---|---|---|
| **F12-1 Speicherform** | `persistView` (Klassen 4/5 älterer Nachrichten), Rendern bei Bedarf, Verify gegen die Speicherform | Schalter aus: volle Speicherung wie heute; bereits entlastete Chats zeigen alte Antworten weiter über Neurendern oder als Prosa (keine Datenverluste: Klassen 1–3 vollständig) |
| **F12-2 Speichervorgang** | Gruppe A, Fallback ohne sicheren Kontext, optional D (F-P3) | Schalter je Maßnahme |
| **F12-3 Revisionsdienst** | F1 Schritte 1–4 (§4.7) | Schalter `revisionService` |

---

## 6. F3 – Extractor-Effizienz

Kandidatenmatrix mit Zuständigkeit, Parser- und Firewall-Verhalten, semantischen Verlusten, Cache-Präfix, Nutzen und Abnahme: [Beleg 06](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/06_F3_EXTRACTORMATRIX.md). Die drei Rollen bleiben getrennt; kein Extractor-Skip für erzählte Züge; keine Firewall-Abschwächung (ENT-260, ENT-268).

### 6.1 Korrigierte Messgrundlage [G]

| Größe | Forschung F | geprüft | Ursache |
|---|---|---|---|
| Nullfelder der X-Ausgabe | 11,7 % (Korpus), 15,4 % (User22) | **3,8–4,1 %** in den physischen Antworten der ST-Logs (je nach Zählweise User22 3,8–4,1 %, User21 3,9–4,1 %; Beleg 06 §1) | Der Parser füllt fehlende nullbare Felder und `scene` vor dem Speichern auf (`v4/extract.js:337–338`, `:370`); gespeichert wird die normalisierte Antwort (`runtime.js:1325`) |
| `"scene": null` | 4,6 % der Ausgabezeichen | **0** | wie oben |
| erwartbare Ersparnis „Nullfelder weglassen“ | ≈ 1,5–2 s je Aufruf | **≈ 7–8 Ausgabetokens ≈ 0,4 s** | wie oben |
| „Format verlustfrei“ (24/24 weltgleich) | ja | **nur auf der Delta-Oberebene** | In verschachtelten Feldern ist „fehlt“ nicht „null“ (§6.2, 2b) |
| `alternative` bei Zählverträgen schützen | ja | bei `count_rule` wird `alternative` abgelehnt (`world.js:2733–2740`) | Regelwerk 2 |
| 49 `hostile` „außerhalb des Gefahrenfensters“ | Fensterregel | **Prosabeleg** `attack_commitment` innerhalb des Fensters (`world.js:723–745`) | Regelname |
| 86 `party` „words from the speaker“ | offen | .279 K2.3 akzeptiert eindeutige Vornamen (`party.js:30–37`); K2.1 und K6 bringen neue Ablehnungen **mit Korrektur** (`party_share`, `road_halt`) | .279 |

**Folge:** Jede F3-Kürzung wird auf dem aktuellen Produktstand und an **physischen** Antworten gemessen, nicht an `extraction.raw` (ENT-268).

### 6.2 Kandidaten

| Nr. | Kandidat | Zuständigkeit heute [B] | Verlust bei Kürzung | Firewall | Cache-Präfix | Nutzen | Urteil [V] |
|---|---|---|---|---|---|---|---|
| **0** | **Verschachtelte Nullfelder auffüllen** (`offer.lines[].service`, `parent` in `{new: …}`-Ortsreferenzen, `expected.approach.standpoint`, `expected.sell.price_cp`) | Der Prompt erlaubt das Weglassen aller `|null`-Felder (`extract.js:155`); der Parser füllt sie aber nur auf der Oberebene | **heute latent**: fehlt `service` oder `parent`, wird das ganze Delta verworfen, ohne Reparatur [G Parserprobe] | keine | keine (Parserkorrektur) | Robustheit, keine Ersparnis | **zuerst**, unabhängig vom A/B |
| 1a | `quest.ready` bei Ebenenräumung | Engine allein (`contractReady` → `clearDone`, `guild.js:509–511`) | mechanisch keine; es entfallen die Altanzeige „QUEST READY FOR TURN-IN“ (`display.js:162–164`) und `ready_note` | keine | Regel 30 bei 24,6 % des Systemprompts: einmal je Build ändern | klein | mit Ersatz der Anzeige |
| 1b | `quest.ready` bei Zählvertrag | Engine-Zählung (`guild.js:512–518`) | (i) Erzählerkorrektur bei erzählter Übererfüllung (`world.js:2735–2739`) muss die Engine übernehmen; (ii) Zeitpunkt der Honorarvestierung (`world.js:2774–2780`); (iii) Altanzeige | keine | wie 1a | klein | mit drei Ersatzpunkten |
| 1c | `quest.ready` übrige Vertragsarten | X ist **einziges Signal** (Story-Ausgang, Lieferung, Eskorte) | hoch | – | – | – | **behalten** |
| 1d | QUEST OUTCOME CHECK (319 Zeichen je Aufruf) | wird **immer** angehängt (`extract.js:229`) | keiner, wenn er nur bei storyentschiedenen Verträgen erscheint | – | Nutzerende: keine Präfixwirkung | −318 Eingabezeichen je Aufruf ohne Storyvertrag | nur anhängen, wenn ein Vertrag mit Story-Ausgang aktiv ist |
| 2 | Nullfelder auf der Oberebene | Parser füllt auf; `COMPACT`-Schalter existiert (`extract.js:277`, Standard aus) | keiner auf der Oberebene | keine | einmal je Build | ≈ 0,4 s je Aufruf | niedrige Priorität, nur gebündelt im A/B |
| 3a | `position` während Kampf | Engine-Geometrie; Ablehnung ohne Korrektur (`delta.js:484`) | Nichtkombattanten und Startbänder bei Kampfbeginn müssen bleiben | keine (World-Regel bleibt Netz) | als Hinweis am Nutzerende: keine Präfixwirkung; als Vokabularfilter: Gabel bei 83,5 % | klein (59 von 62 Kampf-`position` ohne Wirkung) | Hinweis an der COMBAT-Zeile |
| 3b | `coin.gift` als Gildenzahlung | Firewall `guild_payout` mit Korrektur | außerhalb der Abgabe **Schutzsignal** | – | – | gering | nur im Abgabezug, nur Geber Gilde |
| 3c | `hostile` | Prosabeleg mit Korrektur | **hoch** (einziges Signal einer behaupteten Gewalt) | – | – | – | **nicht umsetzen** |
| 3d | `party` | Partyentscheidung mit Sprecherbeleg, .279 `party_share` mit Korrektur | **hoch** | – | – | – | **nicht umsetzen** (erst Neumessung auf .279) |
| 3e | `offer` ohne Preisbeleg | Ablehnung löst PRICE OPEN aus | **hoch** | – | – | – | **nicht umsetzen** |
| 3f | weitere stets abgelehnte Fälle | z. B. `leave`/`aware` von Kombattanten (`delta.js:477`, `:500`), `quest.close completed` bei Gildenverträgen (`firewall.js:304–310`) | gering | – | kampagnenweite Vokabularwahl wie `worldVocab` (`extract.js:25–38`) | gering | bündeln mit 3a |
| 4 | spätere Modellvarianten | betroffene Stellen: Promptaufbau, Schemadialekt (strikte Ausgabe verlangt alle Schlüssel und widerspricht 2), weiche Formfehler (auf GLM geeicht), Reparaturpolitik, Aufrufparameter, Replay-Wandler | – | – | eigener Präfix je Variante | – | nur mit neuem Korpus physischer Antworten |

### 6.3 Regeln für den Cache-Präfix [V]

- Der X-Systemprompt (55.385 Zeichen auf .279) hängt nur vom Build und vom kampagnenweiten Vokabular ab. Situationsabhängige Hinweise gehören ans **Ende der Nutzernachricht**, wie heute der QUEST OUTCOME CHECK.
- Muss ein Typ situativ aus dem Vokabular fallen, werden die situativen Typen einmalig ans Ende der statischen Deltaliste gestellt und je Situation höchstens wenige Varianten gebildet. So teilen die Varianten den längsten Präfix.
- Solange die persönliche Route 0 gecachte Tokens meldet, ist das eine Leitplanke für ENT-257, kein heutiger Kostenfaktor.

### 6.4 Stufen [V]

| Stufe | Inhalt | Prüfung | Budgetfreigabe |
|---|---|---|---|
| **F3-0 Robustheit** | Kandidat 0; Parser-Unit-Tests „fehlend = null“ je Feld | Unit-Tests, Replay unverändert | nein |
| **F3-1 mechanisch überholte Aufforderungen** | 1a, 1b (mit Ersatz der drei Nebenwirkungen), 1d | Replay mit klassifizierten Differenzen (`npm run replay:check`, neue `accepted_r2xx.json`); Tests, dass jede heutige Korrektur auslösbar bleibt (`quest_count`, `guild_payout`, `attack_commitment`, PRICE OPEN, `party_share`, `road_halt`); A/B §6.5 | **ja** (ENT-260) |
| **F3-2 situative Hinweise** | 3a, 3b, 3f als Hinweise am Nutzerende | wie F3-1 | **ja** |
| **F3-3 Nullfelder** | 2 | gebündelt im A/B | **ja** |
| F3-4 Modellvarianten | 4 | neuer Korpus | gesondert |

Abstimmung mit D1a: D macht `quest.ready` für Verträge mit `terms_v: 2` zur Erinnerung und ändert fünf Deltas (`anchor`/`evidence`). F3-1 und D1a ändern denselben Teil des X-Vertrags. Prompt- und Fingerprintänderungen werden deshalb nur einmal begründet vorgenommen (01).

### 6.5 Kleiner A/B-Messplan (nicht ausgeführt) [V]

| Punkt | Festlegung |
|---|---|
| Ausgangslagen | 40 aufgezeichnete Lagen auf dem aktuellen Build: 20 Kampfrunden (davon 10 Räumung oder Jagd), 10 Reisen mit Ankunft und Begegnung, 5 Handel, 5 Gespräche mit Vertragsbezug. Quelle: natürliche Läufe ab .279 (User23 ff.); fehlende Arten aus dem Generator, nur für Mechanikabdeckung |
| Arme | A = aktueller Prompt; B = Kandidat (F3-1, F3-2, F3-3 einzeln oder gebündelt) |
| Wiederholung | je Lage und Arm 2 Läufe, gleiche Route, gleiches Modell, Temperatur wie im Produkt (0,1) |
| Umfang | 40 × 2 × 2 = 160 X-Aufrufe; ≈ 2,4 Mio. Eingabe- und ≈ 61.000 Ausgabetokens (aus Forschung F §3.1: Ø 15.100 Eingabe, 384 Ausgabe je Aufruf); Kosten je nach Route, vor der Freigabe beziffern |
| Prüfmaß 1 | Weltgleichheit nach der Firewall: gebuchte Ereignisse gleich oder als erwartete Differenz klassifiziert (weniger `delta.rejected`, entfallene Altanzeige) |
| Prüfmaß 2 | **semantische Vollständigkeit**: je Lage eine annotierte Liste erwarteter Deltas (aus der Erzählung, unabhängig vom Modell); Trefferquote der **nicht** gekürzten Deltas in B nicht schlechter als A − 2 Prozentpunkte; keine neuen falschen Deltas |
| Prüfmaß 3 | Ausgabetokens und Dauer je Aufruf (physisch), Reparaturquote |
| Entscheidung | B übernehmen, wenn Prüfmaß 1 und 2 erfüllt sind und die Ausgabetokens um ≥ 5 % sinken; sonst verwerfen |
| Werkzeuge | `tools/bench_extract*.mjs` mit `bench_extract_expectations.mjs`; Präfix-Nachweis `tools/st_live/prompt_prefix_smoke.mjs` |

Bezahlte Läufe nur nach ausdrücklicher Budgetfreigabe des Nutzers (F-P8).

---

## 7. F4 – Invarianten und automatische Prüfsicherheit

Bestand der Produktprüfer, Abgleich mit dem Forschungsprototyp, Lücken und Kosten: [Beleg 07](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/07_F4_INVARIANTENMATRIX.md). Keine zweite Validierungsarchitektur: Der Prototyp liefert nur Ergänzungen zu den vorhandenen Schichten.

### 7.1 Befunde [B, G]

| Nr. | Befund |
|---|---|
| I1 | **Nur der Fold-Schutz blockiert im Spiel** (`foldBlock`, `inputRecordError`; `host.js:82–90`, `:152–161`). `validateState` (71 Prüfstellen, `validate.js:23–185`) läuft bei jedem Render der Statuszeile, aber nur als Anzeige (`index.js:806–809`). Die Ownership-Assertion ist nur in Tests aktiv (`world.js:80–81`). `checkEvents` läuft nur in Replay und Tests |
| I2 | `#audit` prüft keine Invarianten (`commands.js:388–402`) |
| I3 | **Keine CI.** `npm test`: 374 Testdateien, 3.963 Teiltests (Commit `8ccd337b`), lokal je Commit |
| I4 | **`quest.created` überschreibt einen bestehenden Vertrag still** (`domain.js:236–238`); `place.created` dagegen wirft bei Dubletten (`:129–131`). Keine Schicht fängt das |
| I5 | `career.recorded` ist je `source` **still** idempotent (`feats.js:86–89`); eine zweite Tat mit gleichem Schlüssel bliebe unsichtbar. Für künftige Tatschlüssel (D/E) zu schwach |
| I6 | Prototyp M4 prüft nicht den Edit-Pfad des Produkts: Die rohe Textänderung lässt den Zustand gleich (Fold ist rein). Der Produktpfad (`onEditedV4`) macht auf dem User22-Fixture 31 Folgenachrichten inaktiv (Zug 27 → 14); die exakte Wiederherstellung ist byte-gleich [G Agentenprobe] |
| I7 | Kosten [G]: Prototyp 53 s bei 1.000 Nachrichten (jeder Zug, quadratisch). Ein linearer Prüfer bei 5.000 Nachrichten: Logscan 17 ms, `validateState` an allen 2.507 Spielergrenzen 1,3 s, `checkEvents` über alle Records 66 s. Letzteres fast nur wegen eines Zustandsklons je Record (`mechanical_invariants.mjs:4`) |
| I8 | Der Forschungsprototyp füllt echte Lücken: L1 (Zugreihenfolge, Uhr), L3 (ein Encounter-Ende, eine Beute), S1 (Ortsname je Elternort), S3/S4 (Party), S6 (Kampfbänder), S7 (Angebotszeilen) |

### 7.2 Drei Stufen [V]

| Stufe | Inhalt | Kosten | Auslöser |
|---|---|---|---|
| **1 Schnelle Regression** (jedes `npm test`) | linearer Logscan L1–L4 plus neue Schlüssel (`quest.created`, `gift.id`, `looted`, `party.claim` bezahlt ≤ Anspruch); S1/S3/S4/S6/S7 und neu S8 (aktive gespielte Spielernachricht mit Record ⇒ `input_hash == hash32(mes)`) am laufenden Zustand an jeder Spielergrenze; über Replay-Korpus, modernen Korpus und User22-Fixture | Logscan 5–17 ms, `validateState` je Grenze 0,1–1,3 s bei 1.000–5.000 Nachrichten; die Korpus-Chats sind kurz → < 5 s je Suite | jeder Commit |
| **2 Paketbezogene Schutzprüfungen** (F1, F2, F3, F6, D, G und jedes Paket an Fold, Persistenz, Revision, Party oder Gilde) | Mutationstest (9 Klassen + `quest.created` doppelt, Record-Kopie ohne Würfel, Geschenk nach > 6 Gutschriften, Tat/Anker doppelt, Spielertext-Edit ohne Handler, Löschung mitten im Chat, Swipe einer früheren Antwort mit ST-Kopie); Revisionsmetamorphien **über die echten Handler** (`onEditedV4`, `onSwipedV4`, `reconcileRevisions`, Regenerate); Verify-Modi; Speicher-Rennen-Smokes in der ST-Sandbox | Sekunden; Host-Smokes Minuten | Paketabnahme |
| **3 Langläufe** (vor Kapazitäts- und Architekturentscheidungen; für B–J nach ENT-270 nur relevante Teilmengen) | Generatorkampagnen 1.000–5.000 Nachrichten, linearer Prüfer an jeder Spielergrenze, M2 an ≈ 26 Grenzen, Mutationen als Stichprobe | linear ≈ 1,5 min bei 5.000 Nachrichten statt ≈ 10 min | Meilenstein |

**Im Spiel:** Weiterhin nur der Fold-Schutz blockiert. Als Option für `#audit` [O F-P10]: `validateState` plus Logscan auf dem aktuellen Stand, < 1 s bei 5.000 Nachrichten; nie automatisch je Zug (ENT-269).

### 7.3 Erlaubte Wiederverwendung oder unerlaubte Buchung [V]

1. Gelesen werden nur aktive Nachrichten und der aktive Swipe (`messageEvents`). Das macht der Prototyp richtig.
2. Ein identischer Record in `swipe_info` ist **erlaubt** (Alternative).
3. Derselbe **Schlüssel** in **zwei aktiven** Nachrichten ist eine zweite Buchung. Schlüssel sind Auszahlung je Vertrag, Encounter-Ende, Identität, Geschenk-ID, Beute je Entität, künftig Anker und Tat.
4. Doppelte Würfelereignisse fängt die RNG-Monotonie von `checkEvents`. Records ohne Würfel (Geschenk, Party) brauchen den Schlüssel aus 3.
5. Regenerate einer **mittleren** Nachricht nach einer Revision nutzt den gespeicherten Record und bucht nicht neu (M5 erweitert).

### 7.4 Prüfanforderungen künftiger Fachpläne [V]

| Anforderung | natürlicher Eigentümer | Prüfung |
|---|---|---|
| ein Weltanker je Identität | Reducer `anchor.*` in `src/v4/domain.js` (wirft wie `place.created`), reine Prüffunktionen in `src/v4/anchors.js` (G) | Logschlüssel `anchor:<id>:<art>`; `validateState`: Bindung zeigt auf Existierendes, Materialisierung höchstens einmal |
| eine Tat je Tatschlüssel | `applyCareerEvent` (`src/v4/feats.js`) – werfend statt still | Logprüfung „Tatschlüssel einmal“; Regression `classQuality()` unverändert |
| keine doppelte Beute, Auszahlung, Belohnung | `mechanical_invariants.mjs` (vorhanden für Auszahlung/XP), neu: `looted` einmal je Entität, `party.claim` bezahlt ≤ Anspruch, `gift.id` einmal | Stufe 1 |
| konsistente Wissensquellen | Namensquellenmodell .279 (`knowledge.js:325–356`) | S5: jede Namenskenntnis hat eine Quelle; „bekannt“ bucht nichts |
| gemeinsame Ortsidentität | Ortsbuch (`place_book.js`), S1 in `validateState` | S1 als Zustandsprüfung; Namensprobe (F5 M-R) |
| Begleiterautonomie | Partyentscheidung (`party.js`), Ownership | keine Party-Entscheidung ohne Sprecherbeleg oder Spielerbefehl; S3/S4 |
| fehlerfreie Revisionen | Revisionsbaum, Fold-Schutz | M1, M2, M3′, M4′, M6 über echte Handler; S8 |
| Kontextabnahme (ENT-226/252/270) | Kontextquellen-Register | F5-Kennzahlen §3.6 |

---

## 8. F6 – Inkrementeller autoritativer Fold

### 8.1 Bestand [B] und Messung [G]

- **UI-Projektion:** Sie setzt bereits ab geprüften Stützpunkten fort (`ui/projection.js:49–91`) und ist nie Autorität.
- **Autoritativer Pfad:** Er faltet je erzähltem Zug sechsmal vollständig.
- **Fold-Varianten (Forschung F):** Die Fortsetzung ab Stützpunkt (V3) war an allen 600 geprüften Grenzen von 14 Momentaufnahmen byte-gleich. Sie spart je Fold 66–94 %. Der Rest besteht vor allem aus der Kopie des Stützpunkts und wächst mit dem Zustand.

### 8.2 Architektur [V]

| Element | Festlegung |
|---|---|
| Stützpunkt | `{index, präfix: svc.prefix(chat, index, 'mech'), zustand (unveränderliche Kopie), ereignisse}` am Ende eines gespielten Zuges; **abgeleitet**, nie persistiert, nie Quelle |
| Gültigkeit | Stützpunkt gilt, wenn der Präfix-Digest des Revisionsdienstes bis `index` unverändert ist und der Fold bis dorthin fehlerfrei war |
| Invalidierung | jede Änderung vor `index` (Dienst: `invalidate`, Kette); Chatwechsel (`reset`) |
| Speichergrenze | höchstens 3 Stützpunkte (bei 5.000 Nachrichten ≈ 3 × 2,5 MB Zustand), LRU; mindestens der letzte vollständig gebuchte Zug |
| Weiterfaltung | `foldFrom(stützpunkt, chat, to)` mit genau der Nachrichtenlogik von `foldChat` (inkl. Transaktionen für Zahlung, Party, Verhandlung, `host.js:116–131`); `foldChat` wird dafür in Anfangs- und Fortsetzungsteil zerlegt, ohne Semantikänderung |
| Fehler | jede Ausnahme in der Fortsetzung → Voll-Fold; blockiert auch dieser, gilt `foldBlock` wie heute |
| Voll-Fold als Rückfall | immer verfügbar; Schalter `incrementalFold: off/verify/on` |
| Verify-Modus | in Tests und Smokes jede Fortsetzung byte-gleich gegen den Voll-Fold (M2) |
| periodische Vollprüfung | im Spiel: beim Laden, bei jeder verifizierten Speicherung (ohnehin O(Chat)) und mindestens alle 25 Züge |

### 8.3 Nutzen nach F1/F2 (hochgerechnet)

| Nachrichten | Folds je Zug heute (gemessen) | Ersparnis mit Stützpunkt (66–94 %) | Anteil an der Hostzeit nach F1/F2 (§5.5) |
|---:|---:|---:|---:|
| 1.000 | 0,14–0,34 s | ≈ 0,1–0,3 s | ≈ 3–10 % von ≈ 3 s |
| 2.500 | 0,40–1,30 s | ≈ 0,3–1,2 s | ≈ 5–15 % |
| 5.000 | 1,3 s | ≈ 1,1 s | ≈ 8 % von ≈ 14 s |

**Bewertung [V]:** F6 lohnt erst, wenn F1/F2 umgesetzt sind und die Hostmessung zeigt, dass die Engine-Arbeit den größten Rest bildet. Vorgeschlagene Schwelle: Engine-Arbeit > 25 % der gemessenen Hostzeit bei 2.500 Nachrichten (F-P9). Vorher keine Umsetzung (TECH-25).

---

## 9. Messungen und Abnahmetests

### 9.1 Was gemessen, hochgerechnet, theoretisch oder offen ist

| Aussage | Klasse | Grundlage |
|---|---|---|
| Fold der .277-Langläufe mit .279 fehlerfrei | gemessen (offline) | Beleg 05 |
| Erzählerverdrängung, Sozialanteil, P/X-Katalogsizes auf .279 | gemessen (offline, synthetische Langläufe) | Beleg 03 §4.2, Beleg 05 |
| Orte über Namen auflösbar (36/36), natürliche Ziele im Katalog (56/56) | gemessen (offline; natürliche Ziele aus Archiven) | Beleg 05 |
| Personen-Duplikat bei Rückkehr unter dem Vornamen (2/2) | gemessen (offline, Produktpfad mit geskripteter Antwort) | Beleg 05 |
| Revisionsdienst: Kosten und Erkennung | gemessen (Prototyp außerhalb des Produkts) | Beleg 05 |
| Rechenzeit der Personenkontinuität (`npcContinuity` 0,5–0,6 s je Aufruf bei 5.000 Nachrichten) | gemessen (offline, CPU) | Beleg 05 (G18) |
| Anzeigen rekonstruierbar (143/143), Anteil 50–62 %, Speicherung −43 % ohne alte Anzeigen | gemessen (offline, CPU) | Beleg 05 |
| physische Nullfelder 3,8–4,1 %; verschachtelte Felder verlieren Deltas | gemessen (ST-Logs; Parserprobe) | Beleg 06 |
| fünf verifizierte Speicherungen je Zug | Code | Beleg 01 §d2 |
| Hostzeit je Zug ≈ 9–16 / 29–36 / ≈ 56 s bei 1.000 / 2.500 / 5.000 Nachrichten | **hochgerechnet** (Einzelkosten × 5) | §5.3 |
| Hostzeit nach F1/F2 ≈ 3 / ≈ 14 s bei 1.000 / 5.000 Nachrichten | **theoretisch** | §5.5 |
| Erzählerblock nach F5: Sockel ≈ 1.000–1.200 Tokens, Kontinuität ≤ 10 % verworfen | **theoretisch** | §3.3 |
| P/X-Nutzerteil bei 5.000 Nachrichten ≈ 7.700 / 10.300 Zeichen | **theoretisch** | §3.3.5 |
| erlebte Wartezeit im echten ST-Host | **offen** – nicht gemessen | F-M0 |
| Modellverhalten bei geänderten Prompts (F3, F5) | **offen** | A/B und natürliche Tests |

### 9.2 Basismessung F-M0 (vor der Umsetzung)

1. **F5-Basis auf abgenommenem .279:** Die synthetische Messmenge ist mit diesem Plan schon gemessen, auf einem Stand mit demselben Kontext-, Katalog- und Persistenzcode wie das finale .279 (Beleg 05; alle 41 Momentaufnahmen falten mit .279). Offen sind der erste natürliche .279-Lauf (User23), die World-Info-Last (M-WI, ENT-302) und die Rechenzeit M-L im echten Host.
2. **Hostmessung im echten SillyTavern** (ENT-263), ohne Providerkosten: ST-Sandbox mit gepinntem ST 1.19.1 und Stub-Provider (`tools/st_live/isolated.mjs`, Playwright), Chats mit 100, 1.000, 2.500 und 5.000 Nachrichten aus der Kampagnenregie. Je Zug messen:
   - Anzahl und Dauer der Speicherungen (Persistenz-Telemetrie);
   - Hauptthread-Blockaden (Long Tasks) im Browser;
   - Zeit bis zur sicheren Folgeeingabe, mit und ohne Narrator-Streaming (ENT-256);
   - Ladezeit des Chats, Dateigröße, Backup-Größe.
   Optional zusätzlich auf dem Spielerrechner (langsamer als die Cloud-Maschine; braucht den Rechner des Nutzers).
3. **Ergebnisblatt** mit getrennten Spalten: Offline-CPU, gemessene Hostzeit, erlebte Wartezeit.

### 9.3 Abnahme je Paket (Kurzform; vollständig in §10.3)

| Paket | wenige gezielte Abnahmekriterien |
|---|---|
| F0 | Unit-Tests der vier Bestandskorrekturen; Replay unverändert; Suite grün |
| F4a | neue Prüfungen in `npm test` < 5 s Zusatz; Mutationstest erkennt alle Defektklassen; Revisionsmetamorphien über echte Handler grün |
| F5a | Kennzahlen M-P, M-S, M-K, M-E, M-T (§3.6) auf der Messmenge; M-Sem auf den geskripteten Lagen; ein natürlicher Spieltest |
| F5b | M-R (0 Duplikate in Orts-, Personen- und Gegenstandsproben), M-N ≥ 95 %, M-W; natürlicher Spieltest |
| F12-1 | Rekonstruktionsprobe 100 % byte-gleich innerhalb des Builds; Speichern, Neuladen, Edit, Swipe, Regenerate einer neuen Kampagne; Dateigröße und Speicherzeit bei 1.000/2.500/5.000 im Host |
| F12-2 | Speicher-Rennen-Smokes (zwei Tabs, verzögerter nativer Snapshot, Fehler beim Schreiben); R1-Tests; gemessene Speicheranzahl und -zeit |
| F12-3 | Schattenmodus: 0 Abweichungen auf Suite, Replay, Langläufen und Host-Smokes; danach dieselben Smokes im Modus `on` |
| F3A | Replay mit klassifizierten Differenzen; alle Korrekturauslöser bleiben; A/B nach §6.5 |
| F6 | M2 an allen geprüften Grenzen, periodische Vollprüfung, Reload/Swipe/Edit/Regenerate |

---

## 10. Reihenfolge, Abhängigkeiten und Pakete

### 10.1 Prüfung der vorgeschlagenen Reihenfolge

GPT schlug vor: (1) F5 und geeignete Teile von F4 nach aktueller Basismessung, (2) F1/F2 gemeinsam planen und modular umsetzen, (3) F3 nach Nutzen und gesonderter Freigabe, (4) F6 nach verlässlicher Revisionsarchitektur und erneuter Nutzenbewertung.

**Bewertung:** Die Reihenfolge trägt. Sechs Präzisierungen aus den Befunden dieses Plans:

1. **Messung zuerst (F-M0).** Fünf statt drei Speicherungen je Zug verändern das Bild der Hostzeit. Erst die Hostmessung entscheidet, wie dringlich F1/F2 gegenüber F5 sind.
2. **Kleine Bestandskorrekturen vorziehen (F0):**
   - Parserlücke bei verschachtelten Nullfeldern
   - `quest.created` ohne Wächter
   - Geisterabschnitt `branch_register`
   - fehlender Ersatz für `crypto.randomUUID`

   Alle vier sind klein, risikoarm und unabhängig von jeder Architekturentscheidung.
3. **F5 in zwei Teilen:**
   - F5a ordnet den Erzählerblock und betrifft vor allem B, C und G.
   - F5b ordnet die P/X-Verzeichnisse und betrifft vor allem D, G und I. Es beginnt mit der Personen- und Gegenstandsauflösung, weil eine Kürzung ohne sie Duplikate erzeugt (§3.4).
4. **F1/F2: zuerst die Speicherform (F12-1).** Sie hat den größten gemessenen Effekt (−43 % je Speicherung, −62 % Datei) und hängt nicht am Revisionsdienst. Danach folgen der Speichervorgang (F12-2) und der Revisionsdienst (F12-3).
5. **F3** beginnt mit F3-0 (in F0) ohne Budget. Der Rest kommt erst nach Budgetfreigabe und abgestimmt mit D1a.
6. **F6** nur, wenn nach F12 die gemessene Engine-Arbeit den größten Rest bildet.

**Abgleich mit ENT-318** (Fable-Review, nach Arbeitsbeginn bestätigt): Zuerst kommen bestätigte strukturelle Fehler, dann Content-Ausbau. Wartung wird gebündelt, das laufende Korrekturpaket GPT-279-01–06 geht vor. Für F heißt das:
- F0 wird mit dem Restauftrag des Fable-Reviews abgeglichen und, wo es passt, darin gebündelt (etwa `branch_register`, den auch Fachplan I meldet).
- F5a übernimmt V6 und W14 (§3.3.4), wie der Review sie F5 zugewiesen hat.
- Die Reihenfolge F-M0 → F0 → F4a → F5a bleibt.

**Alternative:** F12-1 vor F5. Sinnvoll, wenn lange natürliche Kampagnen (≥ 1.000 Nachrichten) früher beginnen als die Inhalte aus D und G. Die Entscheidung liegt beim Nutzer (F-P1).

### 10.2 Abhängigkeitsgraph

```mermaid
flowchart LR
  M0["F-M0 Basismessung<br/>(.279-Basis, Host)"] --> F5a["F5a Erzählerblock"]
  M0 --> F121["F12-1 Speicherform"]
  F0["F0 Bestandskorrekturen"] --> F4a["F4a Prüfstufen 1/2"]
  F4a --> F5a
  F5a --> F5b["F5b Verzeichnisse P/X<br/>+ Personen-/Gegenstandsauflösung"]
  F5b --> D1a(("D1a / G-M0<br/>Inhalte I, J"))
  F5a --> BCG(("B2 / C-1 ff. / G-Anlässe"))
  F4a --> F121
  F121 --> F122["F12-2 Speichervorgang"]
  F122 --> F123["F12-3 Revisionsdienst"]
  F123 --> F6["F6 Inkrementeller Fold<br/>(nur nach Messung)"]
  F0 --> F3A["F3A Extractor<br/>(Budgetfreigabe, mit D1a)"]
  F4a --> F3A
```

Doppelt umrandet sind Inhaltspläne außerhalb von F. Sie hängen an F5a/F5b (ENT-226, ENT-252, ENT-270).

**Vorgeschlagene Folge für einen Implementierer:** F-M0 → F0 → F4a → F5a → F5b → F12-1 → F12-2 → F12-3 → (F3A nach Freigabe) → (F6 nach Messung).

### 10.3 Pakete

#### F-M0 – Basismessung (keine Produktänderung)

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | F5-Basis offline vorhanden, aber ohne natürlichen .279-Lauf und ohne World-Info-Messung; Hostwartezeit nie im echten ST gemessen; fünf Speicherungen je Zug nur aus Code |
| Produktpfad | keiner (Messung); ST-Sandbox `tools/st_live/isolated.mjs` |
| Zielarchitektur | Messblatt nach §9.2 |
| Dateien | neue Messskripte im Forschungsordner; keine Produktdateien |
| Daten- und Ereignisverantwortung | – |
| Umfang | F5-Werkzeuge auf dem ersten natürlichen .279-Lauf, dazu M-WI (`tools/lorebook_audit.mjs`) und M-L; Host-Smokes mit Persistenz-Telemetrie bei 100/1.000/2.500/5.000 Nachrichten, Streaming an/aus |
| Abhängigkeiten | .279 technisch abgenommen (erfüllt); natürlicher Lauf User23 nach Freigabe |
| Risiken | Sandbox-Abweichung vom Spielerrechner |
| Abnahme | Messblatt mit getrennten Klassen (ENT-263) |
| Rückfall | – |
| offene Entscheidungen | ob zusätzlich auf dem Spielerrechner gemessen wird |

#### F0 – Bestandskorrekturen

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | vier latente Fehler: (1) verschachtelte Nullfelder (`offer.lines[].service`, `parent` in Ortsreferenzen, `expected.approach.standpoint`, `expected.sell.price_cp`) verlieren ganze Deltas, obwohl der Prompt das Weglassen erlaubt; (2) `quest.created` überschreibt still; (3) `branch_register` wird gezählt, aber nie ausgegeben; (4) `crypto.randomUUID` ohne Fallback in der HUD-Eingabe |
| Produktpfad | Extraktion, Gildenvertrag, Erzählerblock, HUD-Eingabe |
| Zielarchitektur | Parser füllt alle nullbaren Felder rekursiv auf; Reducer wirft bei doppeltem `quest.created` (wie `place.created`); `branch_register` in die Ausgabereihenfolge; `uid` mit Fallback wie `request_control.js:44` |
| Dateien | `src/v4/extract.js` (`normalizeSoftFields`, `placeRef`, `EXPECTED_SHAPES`), `src/v4/domain.js:236–238`, `src/context.js:1166`, `src/action_composer.js:26` |
| Daten- und Ereignisverantwortung | unverändert; `quest.created` bleibt Gildenereignis, der Wächter verhindert nur Doppelanlage |
| Umfang | klein |
| Abhängigkeiten | keine |
| Risiken | ein doppeltes `quest.created` in bestehenden Testkorpora würde den Fold sperren → vorher Replay-Prüfung |
| Abnahme | Unit-Tests je Feld; Replay unverändert; Erzählerblock enthält die Registerzeile am Schalter; HUD-Eingabe funktioniert ohne sicheren Kontext |
| Rückfall | Einzelcommits rückgängig |
| offene Entscheidungen | keine |

#### F4a – Prüfstufen 1 und 2

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | nur der Fold-Schutz blockiert; Prototyp quadratisch und mit Lücken (M4, Löschung, Swipe-Verlauf); keine Schlüssel für Geschenk, Beute, Party-Anspruch; `career.recorded` still idempotent |
| Produktpfad | Tests, Replay, Werkzeuge; im Spiel nur optional `#audit` |
| Zielarchitektur | linearer Prüfer als Erweiterung von `tools/replay/mechanical_invariants.mjs` (ohne Klon je Record: „prüfen, dann anwenden“) und `validateState` (S1, S6, S7, S8); Mutations- und Revisionsmetamorphien über echte Handler |
| Dateien | `tools/replay/mechanical_invariants.mjs`, `src/validate.js`, `src/v4/feats.js` (werfender oder protokollierender Tatschlüssel), Tests unter `tests/replay/`, `tests/v4/` |
| Daten- und Ereignisverantwortung | unverändert; Prüfungen lesen nur |
| Umfang | mittel |
| Abhängigkeiten | F0 (Wächter `quest.created`) |
| Risiken | Fehlalarme bei legitimen Trennungen (S3 als Hinweis) |
| Abnahme | Zusatzzeit in `npm test` < 5 s; alle Mutationsklassen erkannt; Revisionsmetamorphien grün |
| Rückfall | Prüfungen sind Tests; einzeln abschaltbar |
| offene Entscheidungen | F-P10 (`#audit`, CI) |

#### F5a – Kontextarchitektur des Erzählerblocks

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | Pflichtsockel über Budget; feste Texte im Budget; Sozialanteil verhungert; Erinnerungen und Lore fallen weg; sechs Personenkanäle; Geisterabschnitt-Klasse; `npcContinuity` rechnet für alle abwesenden Personen (Fable V6, W14) |
| Produktpfad | `buildContext` → `turnBlock` → Narrator-Prompt (`src/host.js:265–269`) |
| Zielarchitektur | §3.3: Kontextquellen-Register, Klassen P/R/S/K, Situationsprofile, gemeinsame Personenauswahl, Pflichtfelder statt Pflichtabschnitte, vollständige Diagnose (jede Verwerfung in `dropped`) |
| Dateien | `src/context.js` (Packalgorithmus, Abschnitte), neues `src/context_sources.js`, `src/knowledge.js` (Personenauswahl), `content/narrator/*` (nur wenn Regeltexte in den Vertrag wandern; Vorschlag: Regelkontingent) |
| Daten- und Ereignisverantwortung | keine neuen Ereignisse; reine Projektion des Zustands |
| Umfang | groß (eine gemeinsame Ursache, ein Paket) |
| Abhängigkeiten | F-M0, F4a |
| Risiken | verändertes Erzählverhalten; Verlust von Pflichtangaben bei falscher Feldliste → M-P als harte Prüfung |
| Abnahme | §3.6 M-P, M-S, M-K, M-E, M-T, M-L, M-WI, M-Sem; ein natürlicher Spieltest |
| Rückfall | Schalter „Kontextplan v2“ aus → heutiger Packalgorithmus |
| offene Entscheidungen | F-P4, F-P6 |

#### F5b – Verzeichnisse für Planner und Extractor, Personen- und Gegenstandsauflösung

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | P/X-Kataloge unbudgetiert (bei 5.000 Nachrichten 20.000/30.000 Zeichen); Personen-Duplikat bei Kurznamen; Gegenstände außerhalb des Katalogs nicht referenzierbar |
| Produktpfad | `buildCatalog`/`catalogPlaces`/`extractorCatalog` → Planner- und Extractor-Prompt; `world.js` `idOf`, `person.new`, `objectRef` |
| Zielarchitektur | §3.3.5 und §3.4: `resolvePersonRef`, `resolveObjectRef` **zuerst**; dann gestufte Verzeichnisse mit Kappen und Erwähnungsaufnahme; GEAR MARKET situativ (F-P7) |
| Dateien | `src/v4/catalog.js`, `src/v4/interpret.js`, `src/v4/planner.js`, `src/v4/extract.js`, `src/v4/world.js`, `src/delta.js`, `src/v4/place_book.js` (Vorbild) |
| Daten- und Ereignisverantwortung | `person.new` bleibt Extractor-Delta; die Auflösung bindet Identität in der Engine (kein neuer Ereignistyp; `enter` statt Neuanlage) |
| Umfang | groß |
| Abhängigkeiten | F5a (Register, Personenauswahl) |
| Risiken | falsche Zuordnung bei Namensgleichheit → bei Mehrdeutigkeit nie zuordnen; Wissensleck → Perspektivfilter vor dem Abgleich |
| Abnahme | M-R (Orte, Personen, Gegenstände: 0 Duplikate), M-N ≥ 95 %, M-W; natürlicher Spieltest |
| Rückfall | Schalter für Kappen (Auflösung bleibt, sie behebt einen Bestandsfehler) |
| offene Entscheidungen | F-P5, F-P7 |

#### F12-1 – Speicherform (historische Anzeigen)

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | rekonstruierbare Anzeigen sind 50–62 % jeder Speicherung |
| Produktpfad | `action_persistence.write` (eigene und abgefangene native Speicherungen), Anzeige alter Nachrichten |
| Zielarchitektur | §5.4: `persistView`; Anzeigen nur für die letzten K Antworten; Rendern bei Bedarf aus fold(≤ id) + Record über die Projektionsstützpunkte |
| Dateien | `src/v4/action_persistence.js`, `index.js` (Render-Ereignisse), `src/host.js` (`showPanel`), `src/v4/runtime.js` (`display`, `restoreEditedView`), `src/ui/projection.js` |
| Daten- und Ereignisverantwortung | Klassen 1–3 unverändert und vollständig; Klasse 4 abgeleitet; keine neue Wahrheit |
| Umfang | mittel |
| Abhängigkeiten | F-M0 (Hostmessung), F4a |
| Risiken | Darstellungslücken alter Antworten (Rückfall: Prosa); Composer braucht die letzte Kampfanzeige → nie entlasten |
| Abnahme | Rekonstruktionsprobe 100 % im Build; neue Kampagne mit Speichern, Neuladen, Edit, Swipe, Regenerate; Hostmessung Speicherzeit und Dateigröße |
| Rückfall | Schalter aus → volle Speicherung |
| offene Entscheidungen | F-P2 |

#### F12-2 – Speichervorgang

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | je Zug 5 verifizierte Speicherungen mit 8 Klonen, 25 Signaturen, 15 Übertragungen; ohne sicheren Kontext kein tabübergreifendes Lock |
| Produktpfad | `action_persistence.js`, `continuation.js`, `index.js:370/525/571–583/664` |
| Zielarchitektur | §5.5 Gruppen A und B; optional D (5 → 3 Speicherungen) |
| Dateien | wie Produktpfad |
| Daten- und Ereignisverantwortung | unverändert |
| Umfang | mittel |
| Abhängigkeiten | F12-1 (Speicherform als Verify-Gegenstand); für B: F12-3 Schritt 1 |
| Risiken | Lost-Update bei falsch quittierten Snapshots (nur mit Beweis, §5.5 D) |
| Abnahme | Speicher-Rennen-Smokes, R1-Tests (`tests/v4/action_persistence.test.js`), gemessene Speicheranzahl und -zeit |
| Rückfall | Schalter je Maßnahme |
| offene Entscheidungen | F-P3, F-P12 |

#### F12-3 – Revisionsdienst

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | fünf Ganzchat-Fingerabdrücke, `historyKey` 7× je Zug, Texthash je Faltung |
| Produktpfad | `runtime.js` (`historyKey`, `current()`), `action_input.js` (`actionPrefix`), `continuation.js`, `ui/projection.js`, `action_persistence.js` |
| Zielarchitektur | §4.4–4.7 |
| Dateien | `src/v4/revisions.js` (Dienst), `src/host.js` (`setRec` → `touch`), Aufrufer laut §4.5 |
| Daten- und Ereignisverantwortung | unverändert; `record.rev` ist Metadatum, kein Ereignis |
| Umfang | mittel bis groß |
| Abhängigkeiten | F4a (Mutations- und Revisionsmetamorphien) |
| Risiken | übersehene In-place-Schreiber → Schattenmodus und Vollabgleich bei jeder Speicherung |
| Abnahme | Schattenmodus 0 Abweichungen; danach `on` mit denselben Smokes |
| Rückfall | Schalter `revisionService` |
| offene Entscheidungen | F-P11 (`actionPrefix` an Build-Grenze) |

#### F3A – Extractor-Kürzungen mit A/B

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | mechanisch überholte Aufforderungen (`quest.ready` bei Räumung/Zählung, QUEST OUTCOME CHECK immer), `position` im Kampf |
| Produktpfad | `src/v4/extract.js`, `content/deltas.json` (Regel 30), `src/v4/world.js:2735–2780`, `src/display.js:162–164` |
| Zielarchitektur | §6.4 Stufen F3-1 bis F3-3 |
| Dateien | wie Produktpfad; Replay-Akzeptanzliste |
| Daten- und Ereignisverantwortung | Ersatz der drei Nebenwirkungen in der Engine (Korrektur bei Unterzählung, Anzeige aus dem `contractReady`-Übergang, Vestierungszeitpunkt prüfen) |
| Umfang | klein bis mittel |
| Abhängigkeiten | F0, F4a; mit D1a abstimmen |
| Risiken | Modellverhalten (darum A/B); Präfixgabelung (Regeln §6.3) |
| Abnahme | Replay klassifiziert; alle Korrekturauslöser bleiben; A/B §6.5 |
| Rückfall | Promptversion zurück |
| offene Entscheidungen | F-P8 |

#### F6 – Inkrementeller autoritativer Fold

| Feld | Inhalt |
|---|---|
| Ausgangsproblem | sechs Voll-Folds je Zug (bei 5.000 Nachrichten 1,3 s) |
| Produktpfad | `foldChat` (`src/host.js:97–145`) und alle autoritativen Aufrufer |
| Zielarchitektur | §8.2 |
| Dateien | `src/host.js` (Zerlegung in Anfangs- und Fortsetzungsteil), `src/v4/runtime.js` (Aufrufer), `src/v4/revisions.js` (Gültigkeit) |
| Daten- und Ereignisverantwortung | unverändert; Stützpunkte abgeleitet und flüchtig |
| Umfang | mittel |
| Abhängigkeiten | F12-3, Hostmessung nach F12 |
| Risiken | falsche Fortsetzung → Verify-Modus, Voll-Fold als Rückfall, periodische Vollprüfung |
| Abnahme | M2 an allen Grenzen; Reload/Swipe/Edit/Regenerate; Zeitersparnis im Host gemessen |
| Rückfall | Schalter `incrementalFold: off` |
| offene Entscheidungen | F-P9 |

---

## 11. Nutzerentscheidungen

| Nr. | Frage | Varianten | Empfehlung und Begründung |
|---|---|---|---|
| **F-P1** | Reihenfolge der Spuren | A: F-M0 → F0 → F4a → F5a → F5b → F12 (wie §10) · B: F12-1 vor F5 · C: F5 und F12 parallel durch zwei Implementierer | **A**, solange natürliche Kampagnen kurz sind und D/G anstehen; **B**, sobald eine natürliche Kampagne ≥ 1.000 Nachrichten absehbar ist. C nur bei getrennten Implementierern (getrennte Dateien) |
| **F-P2** | Historische Anzeigen | A: Anzeigen nur der letzten K = 20 Antworten speichern, ältere bei Bedarf mit dem aktuellen Renderer neu rendern · B: K = alle der laufenden Sitzung, nichts persistiert über K hinaus · C: alles speichern wie heute | **A**: größter gemessener Effekt (−43 % je Speicherung); innerhalb eines Builds byte-gleich; Abweichung nur nach Build-Wechsel, wofür keine Save-Pflicht besteht |
| **F-P3** | Weniger Speichervorgänge je Zug | A: 5 → 3 durch (a) quittierte native Snapshots nur mit Beweis „Platte = Payload, Revision unverändert“ und (b) Kopplung des Weltjobs an das ST-Ende der Generierung · B: nur (b) · C: 5 bleiben | **A**, aber erst nach F12-1 und mit Speicher-Rennen-Smokes: halbiert fast die verbleibende Speicherzeit; die Regel „nie bloß quittieren“ wird zu „nie ohne Beweis quittieren“ |
| **F-P4** | Budget des Erzählerblocks | A: Pflichtfelder (eigene Kappe) und Regeltexte (Regelkontingent) außerhalb, flexibles Budget 1.400 bleibt · B: Budget für lange Kampagnen erhöhen · C: wie heute | **A**: löst den Überlauf strukturell, ohne pauschal mehr Tokens; B verschiebt das Problem |
| **F-P5** | Kurznamen bei Personen | A: eindeutiger Kurz- oder Rufname unter bekannten Personen wird der bestehenden Person zugeordnet (`enter` bzw. Bezug), nie neu angelegt; bei Mehrdeutigkeit Ablehnung mit Kontinuitätskorrektur · B: Kurzname wird immer abgelehnt (keine Neuanlage, keine Zuordnung) · C: wie heute (Neuanlage) | **A**: beseitigt die gemessenen Duplikate und erhält Rückkehrszenen; B verhindert Duplikate, verliert aber die Rückkehr; berührt R2-02 nur bei Identität, nicht beim Namenswissen Alarics; fügt sich in das Evidenzmodell nach ENT-314 ein (keine Namensquelle, keine Wortliste) |
| **F-P6** | Rang der Hinweis- und Anlasszeilen (B/C/G) | A: Hinweisplatz Pflichtfeld nur mit PULSE-Tatsache dieses Zuges, sonst Kontinuität; G-Anlasszeilen immer Kontinuität; höchstens 2 Anlasszeilen je Zug · B: Hinweisplatz immer Pflicht (wie B/C heute vorsehen) · C: alle Anlasszeilen verdrängbar | **A**: löst den Konflikt B/C gegen G; schützt nur, was mechanisch gebucht ist |
| **F-P7** | GEAR MARKET in P/X | A: nur in Handelslage oder bei einem Händler, sonst eine Hinweiszeile · B: immer (heute) | **A** nach Prüfung, dass Kaufbefehle die Ausrüstung auch ohne vollständige Liste auflösen; spart ≈ 450 Tokens je P/X-Aufruf außerhalb des Handels |
| **F-P8** | Budget für den F3-A/B | A: Freigabe des kleinen A/B (§6.5, 160 X-Aufrufe) nach F0 und mit D1a · B: später · C: kein A/B, dann keine F3-Kürzungen | **A**, sobald ein natürlicher .279-Lauf als Quelle der Lagen vorliegt; Kosten vorher beziffern (ENT-260) |
| **F-P9** | Schwelle für F6 | A: umsetzen, wenn die gemessene Engine-Arbeit nach F12 > 25 % der Hostzeit bei 2.500 Nachrichten ist · B: nach F12 immer · C: nicht | **A**: kein Aufwand ohne messbaren Gewinn (TECH-25) |
| **F-P10** | Invariantenprüfung im Spiel und CI | A: `#audit` prüft auf Wunsch `validateState` + Logscan; keine CI · B: zusätzlich CI für die Produktsuite · C: nichts | **A**; CI (B) nur, wenn mehrere Implementierer parallel arbeiten |
| **F-P11** | `actionPrefix` an einer Build-Grenze verengen | A: ab einem neuen Build ohne Anzeige- und Telemetriefelder; offene Entwürfe über die Grenze verfallen · B: Definition bleibt | **A** zusammen mit F12-1: weniger Rechnung, keine Revision durch reine Anzeigeänderung; keine Migrationspflicht vor der Beta |
| **F-P12** | ST ohne sicheren Kontext (LAN über `http://`) | A: Fallbacks einbauen (ID-Erzeugung), Hinweis, dass der tabübergreifende Schutz HTTPS oder localhost braucht · B: nur dokumentieren | **A**: die HUD-Eingabe darf nicht am Kontext scheitern |

---

<a name="bestaetigte-nutzerentscheidungen-fachplan-f"></a>

### Bestätigte Nutzerentscheidungen Fachplan F (01.12.2026)

Nutzer übernimmt die GPT-Empfehlungen und beauftragt ausdrücklich ihre Anpassung an die recherchierte Featherless-Kontextkapazität. F-P1–F-P7 und F-P9–F-P12 A, F-P8 B; F-P4 als präzisierte Variante A+. GPT-FF-01–12 übernommen, GPT-FF-13 als beauftragte Provider-/Budgetpräzisierung ergänzt. Ursprüngliche Varianten bleiben historische Belege. Keine Produktimplementierungs-, Budget- oder persönliche Profilfreigabe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| F-P1 | A – Nach .280 und natürlicher Abnahme F-M0, F0 und geeignete F4a-Prüfungen, dann F5a/F5b; F12 modular anschließend, Priorität nach tatsächlicher Hostmessung. Unabhängige kleine Contentpflege nicht künstlich blockieren. Keine zusätzliche Produktfreigabe. | [ENT-319](../ideenregister/REGISTER.md#ent-319) |
| F-P2 | A – Letzte 20 Antworten mit gespeicherten Anzeigen als Ausgangswert, ältere abgeleitete Anzeigen bei Bedarf rekonstruieren. Diagnose- und Originaldaten, Events, Revisions- und Swipe-Records zunächst erhalten; keine ungeprüfte Kürzung älterer Telemetrie/Modellantworten. Messung mit tatsächlich gewähltem K; Forschungsprobe behielt 20 Nachrichten, nicht 20 Antworten. | [ENT-320](../ideenregister/REGISTER.md#ent-320) |
| F-P3 | A – 5 auf 3 Speicherungen als Prüfziel, nicht garantierter Wert. Native Snapshots nur bei nachweislich identischem aktuellem Plattenstand quittieren, mit gleichwertigem Schutz vor fremden und parallelen Schreibern; Weltjob an verlässliches Host-Ende koppeln, sichere Folgeeingabe und Fehlerfortsetzung erhalten. Bei fehlendem Beweis bisheriger Speicherpfad. | [ENT-321](../ideenregister/REGISTER.md#ent-321) |
| F-P4 | A+ – Pflichtfelder und Regelkontingent vom flexiblen Budget trennen; Pflichtfelder nie abschneiden. 1.400 flexible Tokens als Vergleichsbasis, 2.400 als erster F5a-Planungskandidat, 3.200 bei belegtem Relevanzbedarf und ausreichender Gesamtkapazität. Keine pauschale Maximalauslastung des Providers und keine künstliche Kürzung nur zum Erhalt der alten 1.400. Tatsächliche Gesamtprompts je Rolle, Ausgabelimit, Reasoning, World Info und Reserve berücksichtigen; siehe Fachplan §11a. Persönliches ST-Profil unverändert. | [ENT-322](../ideenregister/REGISTER.md#ent-322) |
| F-P5 | A mit GPT-FF-03 – Eindeutige Kurz-/Rufnamen als Kandidaten einer belegten Rückkehr oder Referenz auflösen; nicht allein wegen Namensgleichheit verbinden. Mehrdeutigkeit angemessen klären, distinct_from und legitime neue gleichnamige Individuen erhalten. Keine Namenskenntnis allein aus Identitätsauflösung. | [ENT-323](../ideenregister/REGISTER.md#ent-323) |
| F-P6 | A – Gebuchte PULSE-Tatsache dieses Zuges Pflichtinformation, sonst relevante Kontinuität; G-Anlasszeilen Kontinuität. Höchstens zwei optionale Anlasszeilen als anfänglicher Richtwert, keine Kürzung zwingender Fakten. Relevanz vor bloßer Menge. | [ENT-324](../ideenregister/REGISTER.md#ent-324) |
| F-P7 | A – Vollständigen GEAR MARKET bei Handel oder tatsächlichem Bezug einblenden (auch Kaufabsicht, Ausrüstungsauskunft und mehrteilige Handlung); sonst kompakter Hinweis. Vorab Referenzauflösung und Schutzfälle prüfen. Bei ausreichender Kapazität notwendige Daten nicht nur zur Tokenersparnis entfernen. | [ENT-325](../ideenregister/REGISTER.md#ent-325) |
| F-P8 | B – Nach korrigiertem physischem Nullfeldanteil (3,8–4,1 %) und theoretisch ca. 0,4 s Ersparnis reine Formatoptimierung zurückstellen. Wenn später sinnvoll, zunächst kleiner repräsentativer A/B, nur bei aussichtsreichem Ergebnis erweitern; keine Freigabe der 160 Aufrufe. F0-Parserrobustheit unabhängig. ENT-260 bleibt als bedingte spätere Möglichkeit gültig. | [ENT-326](../ideenregister/REGISTER.md#ent-326) |
| F-P9 | A mit GPT-FF-12 – Nach F12 absolute und relative verbleibende Zeitersparnis im Host messen. Vorgeschlagene 25-%-Schwelle Engineanteil bei 2.500 Nachrichten Orientierung, kein Automatismus. F6 nur bei tatsächlich lohnendem Nutzen und separater Umsetzung. | [ENT-327](../ideenregister/REGISTER.md#ent-327) |
| F-P10 | A – Optionales #audit mit validateState und Logscan; keine automatische Langzeitprüfung pro Spielzug, keine obligatorische neue CI. Schnelle Regressionen und gezielte paketbezogene Schutzprüfungen, Langläufe nach Risiko und Meilenstein. | [ENT-328](../ideenregister/REGISTER.md#ent-328) |
| F-P11 | A – An neuer Buildgrenze Anzeige- und reine Telemetriefelder aus actionPrefix ausnehmen, bereits mit F12-1 koordinieren. Eingabe- und Autoritätsbindung, Identitäts-/ID-Saat sowie Swipe/Edit/Regenerate und laufende Entwürfe im Build schützen; keine Migrationspflicht über Builds. | [ENT-329](../ideenregister/REGISTER.md#ent-329) |
| F-P12 | A – ID-Erzeugung mit geeignetem Fallback für HTTP-LAN; transparent machen, dass Web Locks HTTPS/localhost benötigen. Fallback darf keinen gleichwertigen tabübergreifenden Speicherschutz vortäuschen; ohne sicheren Nachweis konfliktträchtige Schreibvorgänge absichern oder verweigern. | [ENT-330](../ideenregister/REGISTER.md#ent-330) |
| GPT-FF-01 | Pflichtfelder dürfen auch bei Budgetüberschreitung nicht entfallen. Pflichtbudget ist Richtwert und Diagnose, keine harte Kürzungsgrenze. Provider-Gesamtlimit bleibt eine reale Grenze; bei drohendem Überlauf zunächst optionale Daten verdichten, niemals Autoritätsfakten still auslassen. | [ENT-331](../ideenregister/REGISTER.md#ent-331) |
| GPT-FF-02 | Kontextabnahme prüft tatsächlich benötigte Fakten, Personen und Erinnerungen, nicht bloß das Vorhandensein eines Abschnitts. Relevante Perspektive, Aktualität und Zuordnung prüfen; keine bloße Trefferquote irgendeiner Erinnerung. | [ENT-332](../ideenregister/REGISTER.md#ent-332) |
| GPT-FF-03 | Personen- und Gegenstandsauflösung benötigt legitime Identitätsbindung. Namensgleichheit allein genügt nicht; verschiedene gleichnamige Personen und Gegenstände bleiben möglich. Perspektivfilter vor Auswahl. | [ENT-333](../ideenregister/REGISTER.md#ent-333) |
| GPT-FF-04 | Katalogkappen dürfen referenzierte, erreichbare und mechanisch benötigte Inhalte nicht unzugänglich machen. Auch Kurzlisten und geschützte Stufen auf Wachstum prüfen. Dynamische Kappen sind Relevanzwerkzeuge, keine unnötigen mechanischen Grenzen. | [ENT-334](../ideenregister/REGISTER.md#ent-334) |
| GPT-FF-05 | Historische abgeleitete Anzeigen dürfen entfallen, notwendige Diagnose- und Originaldaten bleiben zunächst erhalten. Keine ungeprüfte Löschung älterer Telemetrie, Kontextkopien oder Modellantworten; gesonderte Entscheidung bei tatsächlich relevantem Größenbedarf. | [ENT-335](../ideenregister/REGISTER.md#ent-335) |
| GPT-FF-06 | Rekonstruktionsabnahme berücksichtigt aktuelle Renderer, historische Zustände, Swipe-Alternativen und Edit-Archive. Sichere Wiederherstellung innerhalb eines Builds bleibt verpflichtend; die 143/143 .277-Proben allein sind kein Nachweis für .279+-Kampflinie und alle Revisionen. | [ENT-336](../ideenregister/REGISTER.md#ent-336) |
| GPT-FF-07 | Inkrementelle Revisionscaches dürfen keine veralteten autoritativen Buchungen ermöglichen. Verlässlicher Aktualitätsnachweis vor dem Commit; Vollabgleich, solange fremde In-place-Änderungen nicht zuverlässig erkannt werden. Cache für unverbindliche UI-Abfragen zulässig, Schattenmodus zum Nachweis. | [ENT-337](../ideenregister/REGISTER.md#ent-337) |
| GPT-FF-08 | Vollständiger Persistenzbeweis bleibt dem bisherigen Integritätsniveau gleichwertig. Keine bloße Quittierung oder schwächere Prüfung anhand von Revision, Größe oder ungeprüftem Cache. 53-/64-Bit-Digest allein ist kein kollisionsfreier Ersatz des vollständigen Inhaltsvergleichs; geeignetes überprüfbares Verfahren und Rückfall vorsehen. | [ENT-338](../ideenregister/REGISTER.md#ent-338) |
| GPT-FF-09 | Verengung von actionPrefix und neue Speicherform gemeinsam abstimmen. Entfallene Anzeigen dürfen keine mechanischen Revisionen, Identitäten oder laufenden HUD-Eingaben verfälschen; Änderung schon mit F12-1 an Buildgrenze, nicht erst am Ende von F12-3. | [ENT-339](../ideenregister/REGISTER.md#ent-339) |
| GPT-FF-10 | F0 korrigiert nur tatsächlich erlaubte Nullfeld-Auslassungen; doppelte Vertragsanlagen möglichst vor der Buchung verhindern. Bestehende idempotente Schutzmechanismen erhalten, unerwartete Wiederholung diagnostizieren statt jeden wirkungslosen Fall zur Fold-Sperre zu machen. branch_register und UUID-Fallback gezielt. | [ENT-340](../ideenregister/REGISTER.md#ent-340) |
| GPT-FF-11 | Hostmessung anhand vorhandener Zustände und weniger repräsentativer Züge. Umfangreiche Wiederholungen nur bei Sicherheitsfragen oder unklaren Ergebnissen. Pro Rolle tatsächliche Gesamttokens inklusive World Info, Geschichte, Output-/Reasoningreserve und p95 erfassen; keine unbelegten Maximalwerte aus Mittelwerten ableiten. | [ENT-341](../ideenregister/REGISTER.md#ent-341) |
| GPT-FF-12 | Extractor-A/B zunächst klein und ergebnisabhängig gestalten. Bezahlte Messungen weiterhin gesondert freigeben. F6 nach absolutem und relativem gemessenem Nutzen beurteilen. Persönliches Featherless Chat-Abo ist für menschlich gesteuertes Rollenspiel, automatisierte Messungen offline oder gesondert freigegebene geeignete Route. | [ENT-342](../ideenregister/REGISTER.md#ent-342) |
| GPT-FF-13 | Ergänzung nach Nutzerauftrag zur Featherless-Recherche: reguläres Chat-Fenster konservativ 32.768 als Planungsannahme, tatsächliches Kontolimit über /v1/plan und Modellgrenze separat verifizieren (offizielles Beispiel 49.152 widerspricht allgemeiner 32K-Angabe). Bei bisheriger Narrator-Ausgabekappe 4.096 als vorsichtiger erster Richtwert Gesamteingabe ca. 24.000 Tokens; tatsächliche Ausgabe-/Reasoningreserve und jeweilige Rolle berücksichtigen. Keine Provider- oder Profiländerung, keine automatische kostenpflichtige Route; 1.400/2.400/3.200 sind flexible Engine-Teilbudgets, nicht Providerlimits. Persönliche Route ist nicht tokenbepreist; Qualität vor marginaler Tokenersparnis, Geschwindigkeit und reale Kontextgrenze weiterhin messen. Keine künstliche Aufblähung des Verlaufs oder Pflichtfelderverlust. | [ENT-343](../ideenregister/REGISTER.md#ent-343) |

**Verbindliche Umsetzungskorrekturen:** F1 vollständiger Aktualitätsnachweis vor autoritativer Buchung, nicht erst nachher bei Save; F2 gleichwertiger Persistenzbeweis, keine bloße Quittierung; Anzeigeentlastung ohne Löschung von Diagnosen, Modellantworten und erforderlichen Originaldaten. actionPrefix schon mit F12-1 an der Buildgrenze abstimmen. F5 tatsächliche semantische Relevanz und legitime Identität statt bloßer Namensgleichheit; flexible Budgeterweiterung nach §11a. F0 schützt echte Doppelanlagen ohne bestehende Idempotenz zu zerstören. F-P8 B hält F3A zurück, kein 160-Aufrufe-Auftrag. F6 nur nach nachgewiesenem absoluten und relativen Nutzen. F-M0 und F4 risikogerecht begrenzen. Keine Produktstatuswechsel; vorhandene TECH-20–25 und verwandte Registereinträge um Querverweise ergänzt. F0 und F4a erst nach laufendem .280-Abschluss, nicht als Unterbrechung; weitere Reihenfolge nach natürlicher Abnahme und aktuellem Besitzstand. Die ursprünglichen Messungen bleiben unverändert und werden nicht als neue Hostmessung ausgegeben.

### 11a. Ergänzung nach Nutzerauftrag: Featherless Chat und tatsächliches Kontextfenster (01.12.2026)

**Öffentliche Tarif-/API-Dokumentation, geprüft am 01.12.2026:** [Featherless Plans](https://featherless.ai/docs/plans), [Chat/Developer Model Compatibility](https://featherless.ai/docs/models-model-compatibility), [Plan endpoint](https://featherless.ai/docs/api-reference-plan), [Pricing](https://webflowcms.featherless.ai/pricing), [GLM-5.3-Flash auf Featherless](https://webflowcms.featherless.ai/blog/glm-5-3-flash-is-live-on-featherless), [OpenRouter model](https://openrouter.ai/z-ai/glm-5.3-flash). Chat: $25/Monat, regulär bis 32K Prompt + Completion, vier concurrent units, interaktiver menschlicher Chat, keine automatisierten Benchmarks. Developer: ausgewählte Modelle einschließlich GLM-5.3-Flash bis 256K, kredit-/tokenbasiert. Modell nativ 1.048.576 Tokens, aber kein Anspruch auf diese Länge im Chat-Tarif. Abweichend zeigt /v1/plan ein Chat-Beispiel mit 49.152 Tokens; deshalb tatsächliches Kontolimit ungeprüft, konservative Planungsannahme 32.768. Effektiv gilt das kleinere Limit aus Tarif und Modell; /v1/models allein reicht nicht. Keine API-Anfrage oder Auslesung des privaten Profils vorgenommen. Bei späterer persönlicher Überprüfung /v1/plan read-only mit eigenem Key, niemals Key in Archiv oder Doku.

**Projektbeleg:** Forschung F §3.1 User22: physisch durchschnittlich P 13.442, N 11.394, X 15.148 Eingabetokens (keine Maxima); User21 P 13.922, N 11.420, X 15.562. Produkt eddeb001 index.js DEFAULTS budget 1400, rulesBudget 800, historyTurns/recentTurns 4, einstellbar 400–6000. Bisherige persönliche Konfiguration dokumentiert mit 32.768 Kontext und 4.096 Narrator-Ausgabe; tatsächliches aktuelles lokales Profil nicht verifiziert. Modell-/Helper-Ausgabekappen sind eigene Grenzen und dürfen nicht pauschal geändert werden.

**Bestätigte Anpassung F-P4 A+ (GPT-FF-13):** 1.400 ist ein freiwillig kleines flexibles Engine-Teilbudget, nicht das Modellfenster. Vergleich auf 1.400; erster Kandidat 2.400 flexible Tokens nach struktureller F5-Trennung, bei weiter belegter relevanter Nachfrage 3.200 prüfen. Dies sind Planungs-/Messwerte, keine sofortige Profil- oder Produktänderung und kein neues Pflichtmaximum. Pflichtfelder/Regeln separat; tatsächliche Gesamteingabe inklusive Systemprompt, Karte, World Info, Historie, Engineblock, Kataloge und tokenizer-/templatebedingtem Overhead messen. Bei angenommener 32.768-Grenze und bisheriger 4.096-Narrator-Ausgabekappe ist ca. 24.000 Eingabetokens ein vorsichtiger erster Soft-Richtwert (noch 4.672 Reserve nach Outputkappe); tatsächliche Rolle, Ausgabelimit, Reasoning und Providerzählung entscheiden. Keine Addition der drei Rollen zu einem gemeinsamen Fenster: jede Anfrage hat ihr eigenes. Keine bloße Nutzung aller freien Tokens; Relevanz, tatsächliche Latenz, Modellqualität und p95/Maxima bestimmen die spätere Einstellung. Bei drohendem Überlauf zuerst optionale Quellen und redundante Regeltexte verdichten, keine mechanischen Pflichtangaben still streichen. Wenn vollständige Pflichtinformationen nicht passen, klarer Fehler/geeignete Lösung statt abgeschnittener mechanischer Autorität.

**Konsequenzen:** F5a Qualität und Wachstumsschutz vor kleinem Prompt um jeden Preis. F5b begrenzt ungebremstes Katalogwachstum weiterhin, muss aber nicht unter einem künstlichen Tokenziel liegen. F-P7 situationsabhängig mit vollständiger Aufnahme bei tatsächlichem Bedarf. History window 4 und Ausgabegrenzen zunächst unverändert; keine pauschale Verlängerung des Chatverlaufs (Relevanzabruf bevorzugen). F-P8 B: marginale X-Formatkürzung später; im Chat-Abo kein direkter Tokenpreis, trotzdem Kontext-/Latenzkosten. ENT-257 bleibt spätere separate Cache-Route-Untersuchung, kein Wechselzwang. F-M0 aktualisiert auf den tatsächlich freigegebenen aktuellen Build, nutzt vorhandene Rohzustände, kleine repräsentative Offline-/Stub-Hostproben und natürliche Usertests; automatisierte Providerläufe nicht über das persönliche Chat-Abo. Keine Kostenfreigabe.

---

## 12. Prüfgrenzen und Veröffentlichung

**Selbst ausgeführt:**
- Codeanalyse auf `8ccd337b` und `cd5a9536`; die tragenden Befunde im Code gegengelesen.
- Gegenproben offline (Beleg 05): .279-Basismessung auf den vorhandenen Momentaufnahmen, Orts- und Personenproben, Prototyp Revisionsdienst, Rekonstruktions- und Entlastungsprobe, natürliche Planner-Ziele.
- Registerprüfer `python3 -I ideenregister/register.py` mit vollständiger `main`-Historie auf dem Veröffentlichungsstand: `OK`, Exitcode 0, keine Fehler, keine Warnungen. Im flachen Klon erscheinen 11 Warnungen wegen fehlender Quellcommits; diese verschwinden mit der vollen Historie.

**Nicht ausgeführt:**
- Browser- und Host-Messungen
- Providerläufe
- natürliche Spieltests
- vollständige Produkt-Regressionsserien
- Messung auf dem Spielerrechner

**Grenzen:**
- Die Langläufe sind synthetisch und mit dem .277-Generator erzeugt, die Faltung mit .279 war fehlerfrei. Das längste natürliche Archiv hat 126 Nachrichten (Build .218), auf .276/.277 sind es 49 und 63. Natürliche Kampagnen über 1.000 Nachrichten gibt es noch nicht.
- .279 ist technisch abgenommen (`fd1772a7`, Laufzeitcode identisch mit der Basis) und mit `eddeb001` abschließend korrigiert. Die Korrekturen berühren die Pfade von F inhaltlich nicht (§1.1); alle 43 Chats falten auch damit fehlerfrei. Offen sind ein Diffreview des Korrekturpakets und der erste natürliche .279-Lauf (User23). Die Befunde zu F1/F2 betreffen Dateien, die seit .277 unverändert sind.
- Die parallel entstandenen Dokumente (§1.4) sind auf ihre F-Bezüge geprüft und eingearbeitet, nicht vollständig nachgeprüft. Fables 35 Proben wurden nicht wiederholt; V6 ist mit eigenem Werkzeug nachgemessen.
- Die Hostzeiten sind CPU-Hochrechnungen (§9.1), keine erlebten Wartezeiten.
- Die Personenprobe deckt die Engine-Auflösung ab, nicht das Verhalten des Modells, das den Kurznamen schreibt.

**Veröffentlicht** wird nur Dokumentation auf `main`:
- dieser Plan mit Belegordner
- Indexzeile im Forschungsindex
- Korrekturhinweis in Forschung F

Keine Produkt- oder Kanonänderung. Registerpflege der bestätigten Entscheidungen gemäß §11.

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**F5a/F5b (GPT-DQ-01/07):** Das Kontextquellenregister behandelt aktuell mechanisch erforderliche DUNGEON-AHEAD-/Roster-, Etageninstanz-, Weg- und Gegnerreferenzen als geschützte situationsbezogene Pflichtinformationen. Der Extractor muss bei legitimer Rückkehr die vorhandene Identität, den tatsächlichen Ort und verbleibende Individuen auflösen können, nicht nur den gerade neu reservierten Slot. Kein Leak unbekannter Gegner, keine Ausgabe abgelaufener Roster als aktuelle Gefahren; Perspektive vor Auswahl. F-P4 A+, GPT-FF-01/02/04 und Featherless-Teilbudgetregeln unverändert, kein neuer Aufruf und keine pauschale Vergrößerung. Abnahme an tatsächlicher Rückkehr, Wanderbegegnung und zurückgestellter Etage, einschließlich kleiner/realistisch voller Kontexte.

**F0/F4a (GPT-DQ-02–05/08):** F0-Doppelanlage und D1a-Statusübergänge aufeinander abstimmen. F4a gezielte Invarianten/Schutzproben: aktive Roster gehören zu tatsächlicher Etageninstanz; Ablauf erzeugt weder Tod noch Flucht, Clear, Loot oder XP; stabile eindeutige Leistungs-/Partyarbeitsschlüssel; erworbene Gutschrift bleibt bei Kürzung der Anzeigehistorie; keine Buchung hinter realem Halt. Nur reproduzierbare und zuständige Invarianten, legitime Wiederverwendung und idempotente Fälle zulassen; optionale Audits und paketbezogene Langläufe nach ENT-328/340/341 statt Zwang pro Zug.

**F12/F6 (GPT-DQ-08):** Historische Kampf-, Loot-, Erstsieg-, Questarbeits- und Leistungsbelege sind mechanische Historie, nicht abgeleitete Anzeigen. Kein Archivieren/Pruning als Nebenfolge der Speicheroptimierung ohne gleichwertigen Nachweis und gesonderte Entscheidung. Fold/Cache müssen nach Swipe/Edit/Regenerate und Reload denselben aktuellen Roster, Credit und Einmaligkeitsbeleg liefern. Kein zweiter autoritativer Speicher, keine Save-Migration vor Beta. Reihenfolge F-P1 bleibt: nach .280 und natürlicher Abnahme F-M0/F0/F4a, dann F5a/F5b; F12/F6 nach tatsächlichem Bedarf.

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**F0/F4a – gezielter Integritätsschutz (T6, GPT-WP-10):** Fables Probe `geld/p17_absolute_value_fold.mjs` entfernt eine frühere Nachricht aus einer archivierten .277-Fixture und faltet am .279-Code. Sie belegt einen stillen Absolutwertkonflikt im isolierten Fold, nicht automatisch alle aktuellen Host-Revisionswege. Reproduziere klein auf einer neu begonnenen Kampagne des tatsächlichen Kandidaten: frühere registrierungs-/geld-/XP-relevante Buchung entfernen/ändern, spätere abhängige Käufe, Gutschriften oder Aufstiege, tatsächliche Delete-/Edit-/Swipe-/Regenerate-/Reload-Wege. Vor autoritativem Folgecommit muss eine Inkonsistenz erkannt werden; sichere, absichtlich neu aufgebaute Verläufe bleiben möglich. Nicht blind `value` gegen `delta` tauschen und spätere abhängige Handlungen neu interpretieren. Bei bestätigtem aktuellen Integritätsfehler gezielte Schutzkorrektur/Abnahme vor betroffener Freigabe; keine historische Save-Migrationspflicht. F-P1-Reihenfolge ansonsten unverändert (F-M0/F0/F4a nach .280 und natürlicher Abnahme). Positive ganzzahlige Mengen, Konsistenz des Inventarspiegels, eindeutige Objekt-/Besitzreferenz, gezielte Prüfung von Doppelbuchung/Überziehung/echtem Vorrat, Besitzer-Munition und tatsächlicher Wirkung/Verbrauch. Beide Begleiter-Geldseiten bei freiwilligem Handel. Nicht pauschal jede Diagnose in eine Fold-Sperre verwandeln; ENT-328/340/341 beachten.

**F5a/F5b (B1/B15/U4/U5/U6, GPT-WP-01/03/04/05):** relevante tatsächliche Handelsposition, Paket-/Restbestandsstatus, Preisgrenze, Gegenpartei, Besitz-/Munition-/Lernquellenreferenz und abhängiger Handlungsschritt als notwendige kontextspezifische Daten schützen. Legitime gleichnamige konkrete Objekte oder ein neues gleichwertiges Handbuch nicht allein durch Namensgleichheit verbinden. Pflichtfakten vor optionalem Katalogbudget; veraltete/geschlossene Angebote nicht als aktuelle Kaufmöglichkeit ausgeben; keine Preis- oder Besitzannahme allein aus Kontext. F-P4 A+, ENT-325 und Featherless-Budgetregeln bleiben. Keine weiteren regulären Modellaufrufe, keine pauschale Katalog-/Promptvergrößerung. Abnahme an tatsächlicher Auswahl, mehreren Waren/Paket, gleichnamigen Objekten, wiederholter Preisgrenze und realistisch kleinem/vollem Kontext; Modellmeldungen und konkrete Evidenz gemeinsam prüfen (ENT-309).

**F12/F6 und Wachstum (§3.7, T5/T8, GPT-WP-09/11):** Wachstumsprofil um alte Angebote/Gebote, `pp_keys`, `career.seen`, konkrete Gegenstände/Teilungen und Herkunft ergänzen. Geschlossene/ersetzte Angebote ggf. aus aktiver Auswahl ausblenden, ohne mechanische Belege zu löschen. Historische Proficiency-/Lern-/Leistungs-/Loot-/Partyansprüche sind keine beliebig kürzbaren Anzeigen (ENT-353). Äquivalenz und Einmaligkeit bei späterer Speicherform, Revision und Fold nachweisen, kein Pruning oder zweite Inventar-Wahrheit ohne gesonderte Entscheidung. B14 zuerst reine Anzeigegruppierung; mechanische Zusammenführung nur bei belegter Gleichwertigkeit und Referenzschutz. T8 (Closures in world.js) und S1–S10 nur paketbezogene Wiederverwendung oder gemessener Bedarf, kein Großrefactor. S9/Legacy: aktuelle Mechaniktests und ENT-80/128 erhalten. Zahlenhinweis Fable: über alle untersuchten Antworten statt je Lauf entdoppelt wurden 20 offer, 7 bid, 7 coin.gift in 323 verschiedenen Antworten berichtet; keine eigene Neuzählung und keine neue natürliche E-Stichprobe. T7 weiter mit natürlicher Bewährung beobachten.
