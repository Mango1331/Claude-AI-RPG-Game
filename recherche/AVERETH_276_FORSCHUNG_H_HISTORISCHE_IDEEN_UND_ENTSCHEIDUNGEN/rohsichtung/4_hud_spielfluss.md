# Forschungsauftrag H · Block 4 – HUD, Bedienung, Spielfluss-Vereinfachung, Board, Camp/Suche (Fachpläne vor und um den UI-Masterplan)

**Erstellt 30.11.2026, reine Leseauswertung.** Nichts im Repository geändert, keine Tests, kein Netzwerk. Grundlage: `main`-Checkout `/home/user/Claude-AI-RPG-Game` und für Code-Stichproben der read-only Produktstand **.276** (`…/scratchpad/prod276/avereth-engine`, `package.json` = `4.3.0-c.6.6.276`).

## 0. Lesart

- **Status** gibt den Stand nach den Quellen dieses Blocks wieder. Hat eine *spätere* Quelle desselben Blocks (oder der aktuelle Kanon `02_DESIGN_KANON.md`, Kürzel K) den Ausgang dokumentiert, steht sie in Klammern dabei. **[E]** kennzeichnet **meine Einschätzung** und keine Quellenaussage.
- Statuswörter (für die Zählung jeweils das erste fett gesetzte Wort): **umgesetzt**, **teilweise**, **offen** (laut Quelle offen bzw. als Entscheidung markiert), **zurückgestellt** (später/vertagt/nicht in dieser Runde), **verworfen** (abgelehnt, nicht gewählt oder nicht empfohlen), **ersetzt** (durch etwas anderes abgelöst), **ungeklärt** (Ausgang nicht eindeutig belegt; der Grund steht dabei).
- Builds der UI-Etappen leite ich aus MP L63 („vorgesehene Builds .271–.275“) und MP L419 („M1 = E0+E1 · M2 = E2–E5 · M3 = E6+E7 · M4 = E8+E9 · M5 = E10“) ab: E1 → .271, E2–E5 → .272, E6/E7 → .273, E8/E9 → .274, E10 → .275 [E]. Den Stand „E0–E10 umgesetzt“ belegt MP L3, für F2 „ab .273“ der Kanon §9.
- Zitate sind wörtlich. Nur Markdown-Hervorhebungen (`**`) und Linkziele sind entfernt; „…“ markiert eine Auslassung am Rand.

### Quellen (Kürzel · Datei · Datum laut Kopf / git · Build)

| Kürzel | Datei | Datum | Build/Basis |
|---|---|---|---|
| U1 | `patch_plans_10b/PATCH_USER01_UI_QOL.md` | 05.11.2026 (git 22.11.) | Basis .155, Umsetzung .157 (L180) |
| U4 | `patch_plans_10b/PATCH_USER04_START_BOARD_STATE.md` | 07.11.2026 (git 22.11.) | Basis .159, Umsetzung .160 (L5) |
| R161 | `patch_plans_10b/REVIEW_FIX161_USER_QOL_GPT.md` | 07.11.2026 | Build .161 |
| B08 | `git show 292a437:08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md` | 17.11.2026 | Basis .200 |
| A200 | `recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md` | 17.11.2026 (git 22.11.) | Basis .200 (`0cd1480`) |
| FH | `patch_plans_10b/FACHPLAN_ACTION_HUD_200_V1_2026-11-17.md` | 17.11.2026 | Basis .200 → Experiment `action-hud-200-v1` |
| G5 | `recherche/GEGENREVIEW_USER05_ACTION_HUD_202_FIX_QOL_2026-11-18.md` | 18.11.2026 (git 22.11.) | Build .202 |
| 7A/7B/7C | `patch_plans_10b/USER07_A_…`, `USER07_B_…`, `USER07_C_…` | kein Datum im Kopf; Gegenreview 21.11., git 22.11. | Basis .204 (`b51e850`) |
| G7 | `patch_plans_10b/GEGENREVIEW_USER07_FACHPLAENE_A_B_C_GPT_2026-11-21.md` | 21.11.2026 | .204 |
| R7 | `patch_plans_10b/REVIEW_USER07_204_ABC_GESAMTDIFF_GPT_2026-11-21.md` | 21.11.2026 | Kandidat `4ff1500` (.204-Experiment) |
| R7C | `patch_plans_10b/REVIEW_USER07_204_C_KORREKTUR_GPT_2026-11-22.md` | 22.11.2026 | `52d9c04` (.204) |
| R8 | `patch_plans_10b/REVIEW_USER08_206_DUNGEON_BOARD_GPT_2026-11-23.md` | 23.11.2026 | .206 (`cecc2c37`) |
| H8 | `recherche/USER08_HUD_HANDEL_UND_STRUKTURIERTE_SPIELERAKTIONEN.md` | 23.11.2026 | .205/.206 |
| ST | `recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md` | 29.11.2026 | .270 |
| EV | `recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md` | 29.11.2026 | .270 |
| MP | `recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md` | 29.11.2026, Stand 30.11. | .270 → .271–.275, .276 |
| K | `02_DESIGN_KANON.md` (aktueller `main`, nur für Ablösungsverweise) | 30.11.2026 | .276 |

Code-Pfade in der letzten Spalte beziehen sich auf `prod276/avereth-engine/` (ohne `src/` dort, wo eindeutig: `v4/…` = `src/v4/…`, `ui/…` = `src/ui/…`).

## 1. Inventartabelle

**155 Einträge, gezählt nach dem ersten Statuswort:** umgesetzt 21 (überwiegend Sammelzeilen) · teilweise 6 · offen 31 · zurückgestellt 32 · verworfen 51 · ersetzt 6 · ungeklärt 8.

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| H4-001 | **Sammelzeile U1:** Board als kompakte Karten mit Details, dauerhafte Etagenkennung, Awareness in der Zielansicht, Combat-Snapshot-Filter, Bodenfundliste, eindeutiges Band-AoE, korrigierte Clear-Erklärung | U1 §4–6, §9, L180 | 05.11.26 · .155→.157 | **umgesetzt** .157 | „U1–U3 sind zusammen in .157 umgesetzt“ | [E] Darstellung später durch .161-Entwürfe und das Designsystem/den Hub (E2/E3, .272) überformt | – |
| H4-002 | U2-Variante: aufklappbare Fundliste mit „Nehmen“-Textvorschlag im Eingabefeld | U1 §5 L109 | 05.11.26 · .155 | **ersetzt** (in .157 zurückgestellt, in .161 als „Take…“-Entwurf umgesetzt, R161 §3; seit .273 F2-Systemaktion) | „Erst nach UI-Entscheidung.“ | MP §3a F2; K §9 „ab .273“ | `v4/native_actions.js:17` (`take` im ADMIN-Satz) |
| H4-003 | U2-Variante: sofort buchender „Nehmen“-Button | U1 §5 L110, L180 | 05.11.26 · .155/.157 | **ersetzt** (für .157 nicht empfohlen; mit F2 als typisiertes Aufnehmen bzw. Systemaktion eingeführt) | „Für diesen ersten UI-Schritt nicht empfohlen.“ | EV F2, MP §3a F2 (.273) | `v4/native_actions.js:17` |
| H4-004 | Bekannter Inhalt geschlossener Behälter getrennt mit „Behälter zuerst öffnen“ anzeigen | U1 §5 L118 | 05.11.26 · .155 | **zurückgestellt** (aus dem kleinsten Umfang ausgelassen) | „…ohne versteckte Inhalte zu verraten; für den kleinsten Umfang aus der aufnehmbaren Liste auslassen.“ | [E] ST §7.3 („öffnen … nur soweit vorhandene Aktion eindeutig“); eigener Hinweis nicht belegt | `ui/model/panes.js:78` listet nicht verborgene Features mit Status; eigene „öffnen“-Zeile nicht geprüft |
| H4-005 | Board nach „Gewinnchance“ sortieren, automatische Questwahl | U1 §4A L76 | 05.11.26 · .155 | **verworfen** | „Keine neue Sortierung nach vermeintlich garantierter Gewinnchance, keine automatische Questwahl.“ | – | – |
| H4-006 | Engine-Shops (eigener Fachplan `FACHPLAN_ENGINE_SHOPS.md`) | U1 §9 L175 | 05.11.26 · .155 | **offen** (ausdrücklich ausgeklammert) | „Engine-Shops bleiben im eigenen offenen Fachplan“ (Linktext) | H8 §6 Nr. 3 zurückgestellt; 04-Katalog „Standard-Engine-Shops“ | nicht geprüft |
| H4-007 | **Sammelzeile U4:** Basis 5 für neue Charaktere; `board.read`-Narration ohne Katalogwiederholung (REFERENCE ONLY); aktuelle Awareness- und Siegelhinweise vor älterer Szene | U4 §2–4, §8, L5 | 07.11.26 · .159→.160 | **umgesetzt** .160 | „Nach Nutzerfreigabe als .160 implementiert und abgenommen“ | Katalogwiederholung trat später wieder auf (G5 §5 L106; H8 L11), siehe H4-074 | – |
| H4-008 | Board-Alternativen: nur globaler Narratorvertragszusatz, nachträgliche Questprosa-Filterung, Engine-only ohne Narrator | U4 §3.2 L95 | 07.11.26 · .159 | **verworfen** | „Diese Alternativen werden nicht gewählt.“ | – | – |
| H4-009 | Rückfrage-Erkennung bzw. separater Questdetail-Retriever statt Referenzdaten | U4 §3.2 L93 | 07.11.26 · .159 | **verworfen** (nicht gewählt) | „Die Referenzdaten zu behalten ist kleiner und verlässlicher als neue Rückfrage-Erkennung oder einen separaten Questdetail-Retriever einzubauen.“ | – | – |
| H4-010 | Globale Regel „nach jedem Angriff sehen ihn alle“ bzw. Löschen von `scene.concealed` | U4 §4.1 L123 | 07.11.26 · .159 | **verworfen** | „…wäre eine neue Awareness-/Stealthregel und wird verworfen.“ | – | – |
| H4-011 | Überlebensgarantie bzw. Balanceausgleich für den tödlichen Basis-5-Erststart | U4 §2.2 L64, §7.1 L193 | 07.11.26 · .159 | **zurückgestellt** (separates Balancepaket, falls normales Starterspiel ebenso tödlich ist) | „Eine Überlebensgarantie wäre eine zusätzliche Designentscheidung und gehört nicht in diesen Schnitt.“ | in diesem Block nicht erkennbar | – |
| H4-012 | **Sammelzeile .161:** Boardkarten-Details, editierbare Annahme- und Take-Entwürfe ohne Senden, First-Strike-Hilfe, Dungeonzeilen, CSS, Korrekturen für Frühstück, LONG-Rückzug und Mischsuche | R161 §2–4 | 07.11.26 · .161 | **umgesetzt** .161 | „KEIN KRITISCHER PRODUKT-DIFF-STOPPER.“ | Quest-Entwurf später durch direkte typisierte Annahme ersetzt (G5 §5; 7A L34 „Die direkte Annahme in I7 funktionierte.“) | – |
| H4-013 | N1: Entwurfsbuttons in historischen Nachrichten schlagen veraltete Aufträge vor | R161 §2 L23 | 07.11.26 · .161 | **ersetzt** (in .161 nur Beobachtungsgrenze; später historische Buttons inaktiv) | „…Nachricht kann einen nicht mehr aktuellen Auftrag vorschlagen.“ | 7A L46 „Historische Kampfbuttons bleiben inaktiv.“; MP §5.5 (ältere Brett-/Kampfknöpfe keine Eingabefläche) | – |
| H4-014 | N2: Reihenfolge „erst weggehen, dann zaubern“ nicht umgesetzt (Bewegung nach dem Angriff) | R161 §4 L39 | 07.11.26 · .161 | **zurückgestellt** (nur bei erneuter Reibung als eigenes Thema) | „Nur bei erneuter tatsächlicher Reibung im natürlichen Run als eigenes Design-/Mechanikthema behandeln.“ | [E] K L142: Haupt- und Nebenaktion „in frei gewählter Reihenfolge“, „seit .208 umgesetzt“ | `action_input.js:80` (`major`-Slot) – Reihenfolge nicht geprüft |
| H4-015 | G1: Verkaufsvermittlung (Tam/Broker) nur als Planner-Promptkorrektur; natürliche Befolgung unbelegt | R161 §5 L45 | 07.11.26 · .161 | **offen** (beobachten) | „Verkaufshilfe ist nur Promptkorrektur.“ | [E] Das Handels-HUD (H8, ST L49) ändert den Bedienweg; die Vermittlungsfrage selbst ist ungeklärt | – |
| H4-016 | G2: Verbrauch von Inventar (Knochen) aus der Prosa buchen | R161 §5 L46 | 07.11.26 · .161 | **zurückgestellt** (Befund bleibt offen) | „Das Zurückstellen ist begründet, der ursprüngliche physische Kontinuitätsbefund bleibt real und offen.“ | in diesem Block nicht erkennbar | nicht geprüft |
| H4-017 | N3/N4: Mahlzeit-Parser und Suchsplit bewusst eng | R161 §5 L47–48 | 07.11.26 · .161 | **zurückgestellt** (nur nach wiederholtem Fehlschlag erweitern) | „Beim User-Run nur nach wiederholtem tatsächlichem Fehlschlag vergrößern.“ | – | – |
| H4-018 | Dynamischer GM bzw. Alpha als neue Produktarchitektur | B08 L4, L6; A200 §1 L15 | 17.11.26 · .200 | **verworfen** (ersetzt durch Weiterentwicklung von .200) | „Es ersetzt die früheren Empfehlungen, einen dynamischen GM als neue Produktarchitektur aufzubauen.“ | A200 L15 „…archiviert, keine nachgelagerte Entwicklungsoption dieses Auftrags.“ | – |
| H4-019 | Erzählte Reiseankunft ohne formelles `arrive` übernehmen | B08 L12 | 17.11.26 · .200 | **zurückgestellt** (in B08 „zu testende Lockerung“; FH L23 nimmt Reise-/Ortslockerungen aus) | „…auch ohne perfekt ausgefülltes formelles `arrive` übernehmen können“ | [E] teilweise durch K L65 (Gewichtung ab .265): „Bei einer gewählten Reise darf der Narrator den gewöhnlichen Weg zusammenhängend ausführen.“ | nicht geprüft |
| H4-020 | „So übernehmen / Bearbeiten / Verwerfen“-Vorschlagskarte statt LLM-Repairs | B08 §2 L41; A200 §5 L142 | 17.11.26 · .200 | **offen** (in FH nicht enthalten; keine Folgeentscheidung im Block) | „Der Nutzer kann eine unvollständige Formangabe reparieren, ohne erneuten Modellaufruf.“ | – | Keine generische Vorschlagskarte gefunden (Grep nach `übernehmen`/`proposal` trifft nur `v4/party_actions.js`, `v4/firewall.js`) |
| H4-021 | Kleine Käufe und Zahlungen ohne Pflichtbestätigung; Grenze für implizite Bestellungen | B08 §3 L51 | 17.11.26 · .200 | **offen** | „…die Grenze für bislang unbekannte Preise und implizite Bestellungen bleibt offen.“ | FH L23/L427 vertagt | `ui/model/panes.js:54`: Zahlungskarten mit `needs_confirmation` bestehen weiter |
| H4-022 | `#buy` und ähnliche Direktbefehle | B08 §3 L53 | 17.11.26 · .200 | **offen** | „…ähnliche direkte Befehle sind mögliche, nicht beschlossene Erleichterungen.“ | – | kein `#buy` gefunden; `v4/native_pay.js:19–21` akzeptiert nur `#pay <id>` |
| H4-023 | Automatische Statusanzeige zum Weltabgleich statt Checkbox; nächster Text als Entwurf | B08 §4 L57 | 17.11.26 · .200 | **umgesetzt** (FH §7.3; spätestens .202, nach G5 §3 korrigiert) | „Statt manueller Checkbox eine automatische Statusanzeige“ | G5 §3 (abgeleiteter Status) | `action_status.js:5–10` („Weltabgleich läuft; Text bleibt als Entwurf erhalten“) |
| H4-024 | NPC-Gedächtnis: Umfang älterer Korrekturen, technische Einsicht in Geheimnisse | B08 §6 L70 | 17.11.26 · .200 | **offen** (Nutzerentscheidung) | „Umfang älterer Korrekturen und technische Einsicht in Geheimnisse noch entscheiden.“ | FH L19: kein Memoryeditor; MP F9: nur Spielerwissen → UI-I3 (nur lesend) | keine Korrekturoperation gefunden (Grep nach `memory.correct`/`correctMemory` ohne Treffer) |
| H4-025 | Nutzerentscheidung vor der Umsetzung gelockerter Reise-, Shop- und Weltfolgen | B08 L84 | 17.11.26 · .200 | **teilweise** (G5 L17: Begleittext, Routineautonomie und Retries entschieden; Shop und Reise nicht) | „…besonders für bewusst gelockerte Reise-, Shop- und Weltfolgen.“ | G5 L17 | – |
| H4-026 | **Sammelzeile A200-Kern:** Action-HUD über vorhandener Mechanik, Statuszeile, Request-/Save-Absicherung (Alpha-Lehren §8), abgestimmte Agency | A200 §1 L15, §6.1, §8 | 17.11.26 · .200 | **umgesetzt** (über FH; spätestens .202 laut G5 L14/L17) | „Bevorzugtes Nutzerziel ist nun ein kontextabhängiges Action-HUD für vorhandene Mechanik“ | FH; G5 | `index.js:30` (`request_control`), `v4/runtime.js:942` (`hud_roleplay`) |
| H4-027 | Isolierter Skill-/Ziel-Sonderbutton (Flame Lance) | A200 Kopf L7, §10.2 L397 | 17.11.26 · .200 | **ersetzt** durch eine gemeinsame Aktionsbasis | „Ein isolierter Flame-Lance-Sonderbutton wäre zu kurz gedacht.“ | FH §4 | – |
| H4-028 | Routineautonomie: Mitgehen in Nebenräume, NPC-Initiative und nichtmechanische Weltfakten ohne Wortlautbeweis | A200 §3 (Tabelle), §9 | 17.11.26 · .200 | **zurückgestellt** (FH L294 vertagt) | „Das allgemeine Mitgehen in Nebenräume und neue Zahlungsfreigaben sind bewusst vertagt.“ (FH L294) | [E] teilweise K L61–67 (Gewichtung ab .265); G5 L180/L202 weitere Ausweitung offen | nicht geprüft |
| H4-029 | Weniger Orte: Schalter und Nischen als Szenendetail statt eigenem `place` | A200 §3 L84 | 17.11.26 · .200 | **zurückgestellt** (G5 L185: kein Orts-/Dungeonumbau) | „Nicht jede erzählte räumliche Nuance als `place` anlegen.“ | G5 L185 | nicht geprüft |
| H4-030 | Globale Ortszusammenlegung nach gleichem Parent; zweite Zonen-/Raumdatenbank | A200 §3 L86, L88 | 17.11.26 · .200 | **verworfen** | „Keine zweite Zone-/Raumdatenbank einführen.“ | – | – |
| H4-031 | Nachträgliches Ortswahlfeld, wenn bei bestätigter Ankunft nur `arrive` fehlt | A200 §3 L90 | 17.11.26 · .200 | **ungeklärt** (Vorschlag ohne Folgeentscheidung im Block) | „Ein Ortswahlfeld für den Spieler ist dann ehrlicher als stilles Zwangsbuchen oder mehrere automatische Repairs.“ | [E] E1 „Wege & Ziele“ wählt das Ziel *vor* der Reise und ersetzt diesen Fall nicht | nicht geprüft |
| H4-032 | `#pay` direkt adressiert (Empfänger + Betrag) | A200 §4 L120 | 17.11.26 · .200 | **offen** | „…eine direkt adressierte Form wäre eine gezielte Erweiterung.“ | – | `v4/native_pay.js:19–21`: nur Karten-ID |
| H4-033 | Freie Zahlung aus eindeutiger Entscheidung direkt buchen (Kartenbestätigung abschwächen) | A200 §4 L119, §9 | 17.11.26 · .200 | **zurückgestellt** (FH L23 „freie Zahlungsbuchung“, L427) | „Damit wird die bisherige obligatorische Kartenbestätigung bewusst abgeschwächt.“ | [E] K L63 (ab .265) verlangt weiter eine Zahlungsautorisierung | `ui/model/panes.js:54`; `ui/view/hub.js:43` (sendet `#pay <id>`) |
| H4-034 | Wiederkehrende Angebote speichern; Varianten getrennt (Zimmer ODER Zimmer mit Essen, Bad als Zusatz) | A200 §2 L44, §4 | 17.11.26 · .200 | **offen** | „Wiederkehrende Dienste brauchen sauber dargestellte Varianten.“ | – | nicht geprüft |
| H4-035 | Angebote nach tatsächlicher Gültigkeit statt pauschalem Ablauf | A200 §4 L122 | 17.11.26 · .200 | **offen** | „…eine Prüfung der tatsächlichen Gültigkeit sinnvoll“ | – | nicht geprüft |
| H4-036 | Abweichung von Einzelpreisen und Paketpreis (199/169 cp) vor dem Abschluss sichtbar machen | A200 §4 L124 | 17.11.26 · .200 | **teilweise** [E] (H8 §1/§3: Gesamtpreis vor dem Klick, Paketgebot im Handels-HUD) | „Eine Preisdifferenz wie 199/169 cp braucht eine konkrete Klärung“ | H8 | `trade_input.js:90–96` (Gesamtpreis im Auswahllabel) |
| H4-037 | Kleiner vorbereiteter Grundkatalog (Standardsortiment) | A200 §4 L128, §9 | 17.11.26 · .200 | **offen** (Sortimente, Preise und Mengen als Nutzerentscheid) | „…ein kleiner vorbereiteter Katalog die bessere Quelle“ | H8 §6 Nr. 3 zurückgestellt; 04 „Standard-Engine-Shops“ | nicht geprüft (außer: kein UI-Treffer für Standardsortiment) |
| H4-038 | Universeller Shop je NPC; vollständige Wirtschaftssimulation; Pflichtmenüs | A200 §4 L128, L136 | 17.11.26 · .200 | **verworfen** | „Kein universeller Shop für jeden erwähnten NPC.“ | – | – |
| H4-039 | Betrieb als Gegenpartei (Shopidentität statt wechselnder Bedienung) | A200 §4 L136 | 17.11.26 · .200 | **zurückgestellt** | „Für den ersten Versuch wäre dieser Umbau zu groß“ | – | – |
| H4-040 | Einstellbare Ausgabengrenze | A200 §4 L132 | 17.11.26 · .200 | **offen** | „Eine einstellbare Ausgabengrenze kann hilfreich sein, ist aber kein Ersatz für Kaufwillen“ | – | – |
| H4-041 | Toleranter Sonderfall: erstmals erzählter Preis, danach einmalige Engineübernahme (`PENDING TRADE IS A HARD STOP` lockern) | A200 §4 L138 | 17.11.26 · .200 | **offen** (ausdrücklich „zur Entscheidung“) | „Bewusst toleranter Sonderfall zur Entscheidung:“ | FH L23 vertagt | – |
| H4-042 | Bereits bezahlte Dienste anzeigen und Restpositionen lokal wählen | A200 §4 L134, §10.1 L388 | 17.11.26 · .200 | **offen** | „„Noch offen: Essen und Bad; Zimmer bereits bezahlt“ aus vorhandenen Servicebelegen anzeigen.“ | – | `paidLodging` nur in `v4/trade.js:415`, `v4/catalog.js:2` (Schutz vor Doppelbuchung); kein Treffer in `src/ui` |
| H4-043 | Spontane Käufe ohne ausdrückliche Bestellung | A200 §9 L371 | 17.11.26 · .200 | **verworfen** (vorerst) | „Für spontane Käufe ohne ausdrückliche Bestellung empfehle ich vorerst keine Freigabe.“ | – | – |
| H4-044 | Erweitertes `#npc` mit Detailbereich, technischer Ansicht und Herkunft/Revision der Einträge | A200 §5 L162 | 17.11.26 · .200 | **teilweise** (FH L19: kein Memoryeditor; E10-Personenkarten nur mit Spielerwissen, MP F9) | „…bleibt eine lokale Abfrage und erhält einen optionalen aufklappbaren Detailbereich mit stabiler NPC-Auswahl.“ | MP §6.9 (.275) → UI-I3 | `commands.js:349–362`: `#npc` mit Mehrdeutigkeitsrückfrage, ohne Herkunft/Revision |
| H4-045 | Korrektur des NPC-Gedächtnisses als protokollierte Operation im Eventlog | A200 §5 L176, L182 | 17.11.26 · .200 | **zurückgestellt** (FH L19) | „Im heutigen Code ist ein allgemeiner Editor noch nicht vorhanden.“ | 7B L37 (NPC-Gedächtnisreform als eigene Entscheidung); nicht in UI-I1–I8 | kein Korrektursymbol gefunden |
| H4-046 | Verpflichtender LLM-Klassifikator bzw. breiter Regexfilter „gesprächig → mechanisch bedeutungslos“ | A200 §6 L208 | 17.11.26 · .200 | **verworfen** | „…keinen breiten Regexfilter, der aus „gesprächig“ auf „mechanisch bedeutungslos“ schließt.“ | – | – |
| H4-047 | Neuer großer universeller GM-Werkzeugkatalog | A200 §6 L218 | 17.11.26 · .200 | **verworfen** | „…ein neuer großer universeller GM-Werkzeugkatalog wäre hier unnötig.“ | – | – |
| H4-048 | Begleittextmodus H („Text ist nur Rollenspiel“) neben dem Freitextweg F | A200 §6.2 L247, §9 | 17.11.26 · .200 | **umgesetzt** (Nutzerentscheidung, G5 L17; spätestens .202) | „Das akzeptable Restrisiko dieses komfortableren Modus bleibt eine Nutzerentscheidung.“ | MP F5: `hud_roleplay` als Standard neuer Typen | `v4/runtime.js:942`; `action_composer.js:31` |
| H4-049 | Zusätzliche Menüs zur Absicherung jedes Halbsatzes | A200 §6.2 L247 | 17.11.26 · .200 | **verworfen** | „Zusätzliche Menüs zur Absicherung jedes Halbsatzes würde ich verwerfen.“ | – | – |
| H4-050 | Neues Main/Minor bzw. automatisch angehängter Dash im HUD | A200 §6.3 L251; FH L23 | 17.11.26 · .200 | **verworfen** (für das HUD .200); Main/Minor kam später als eigene Entscheidung | „Kein neues Main/Minor und kein automatisch angehängtes Dash.“ | K L142: Main/Minor „seit .208 umgesetzt“ | `action_input.js:80` (`major`) |
| H4-051 | Komplexe HUD-Sequenzeditoren | A200 §6.3 L254; FH L23 | 17.11.26 · .200 | **verworfen** | „…komplexe HUD-Sequenzeditoren wären neue Bürokratie.“ | – | – |
| H4-052 | Extractor-Skip per kleiner Narrator-Selbstauskunft („keine neuen dauerhaften Informationen“) | A200 §6.4 L262–264 | 17.11.26 · .200 | **zurückgestellt** (FH L304; G5 §6: X bleibt aktiv) | „Tatsächliches Auslassen erst nach bewusster Zustimmung zum verbleibenden Auslassungsrisiko“ | [E] 04-Katalog „sichere Fastpaths (F)“ | `v4/runtime.js:1109`: `skipped` nur bei leerer Antwort |
| H4-053 | Globale Regel „Combat braucht nie Memory“ | A200 §6.4 L264 | 17.11.26 · .200 | **verworfen** | „Keine globale „Combat braucht nie Memory“-Regel.“ | – | – |
| H4-054 | Swipe-Semantik: „Anders erzählen“ und „letzte unabhängige Antwort ersetzen“ als sichtbare Vorgänge | A200 §7 L310–311 | 17.11.26 · .200 | **zurückgestellt** (FH L23: „neue alternative Swipe-Semantik“ nicht enthalten) | „Solange keine spätere Zustandsbuchung darauf aufbaut, darf der Spieler eine andere NPC-/Weltfortsetzung wählen.“ | – | nicht geprüft |
| H4-055 | Wie viel Swipe-Auswahlfreiheit erlaubt ist (günstigere Welt-Varianten wählen) | A200 §7, §9 L371 | 17.11.26 · .200 | **offen** (eigenständige Entscheidung) | „Das gewünschte Maß an Swipe-Auswahlfreiheit bleibt eine eigenständige Entscheidung.“ | – | – |
| H4-056 | Allgemeiner Zeitreiseeditor, Reroll-/Refundmechanismus, Swipe ändert vorab gebuchte Spieleraktionen | A200 §7 L313, L331, §9 L369; FH L232 | 17.11.26 · .200 | **verworfen** | „Nein; Swipe erzählt sie erneut.“ | – | – |
| H4-057 | Entwurf später automatisch absenden; globale Schreibsperre; versteckte Warteschlange | A200 §8 L349 | 17.11.26 · .200 | **verworfen** (von FH §7.3 übernommen) | „Eine globale Schreibsperre wäre unnötig, eine versteckte Warteschlange ebenfalls.“ | – | `action_status.js:5` |
| H4-058 | Narration bis zum Speichern unsichtbar puffern (wie in Alpha) | A200 §8 L351 | 17.11.26 · .200 | **verworfen** | „Vollständig unsichtbares Puffern wie in Alpha verlängert die Zeit bis zum ersten lesbaren Text.“ | – | – |
| H4-059 | Menü für jede Geste, Oberflächen je Spielsystem, Befehlskatalog als Globalprompt, automatisch erledigte Absprachen, Auslassungsfilter mit Verbotsregex | A200 §10.1 L393 | 17.11.26 · .200 | **verworfen** | „Nicht empfehlenswert wären ein Menü für jede Geste, separate Oberflächen pro Spielsystem“ | – | – |
| H4-060 | **Sammelzeile A200 §10.1 (Auswahlhilfen):** Questvertrag wählen, TAKE per Objekt-ID, bekannte Reiseziele, Rast bis zum Morgen, Entwicklung per ID | A200 §10.1 L382–386 | 17.11.26 · .200 | **umgesetzt** (Questannahme laut 7A L34; E1/E6/E7/E8 laut MP L3, .271–.274 [E-Zuordnung]) | „Planner für das eindeutige Ziel sparen; weniger neue Dublettenorte.“ | MP | `action_input.js:94` (`go`), `:111`, `:121`, `:174`; `v4/travel_options.js:92`; `v4/native_actions.js:17` |
| H4-061 | Offene Absprache als Gesprächsanker („Darauf ansprechen“) | A200 §10.1 L387 | 17.11.26 · .200 | **teilweise** (E10: „Ansprechen…“ und Absprachen auf der Personenkarte, nicht an die Absprache gebunden) | „„Darauf ansprechen“ verankert den richtigen Vorgang und NPC im nächsten freien Gespräch.“ | MP §6.9 (.275) → UI-I2/UI-I3 | `ui/view/hub.js:128`, `:137` |
| H4-062 | Standardsortimente und gröbere harmlose Szenen erst nach dem kleineren Eingabeversuch | A200 §10.1 L389 | 17.11.26 · .200 | **zurückgestellt** | „Mittel bis größer; deshalb nach dem kleineren Eingabeversuch, nicht gemeinsam als Großpatch“ | siehe H4-037, H4-029 | – |
| H4-063 | **Sammelzeile FH:** typisierte Eingabe für Angriff, Defense, Bewegung und Gegenstand; Wege H/F; Eingabe-Snapshot/Hash; `request_control`; zielgebundener Save mit Read-back; Statuszeile; Agency-Kern; Extractor bleibt aktiv | FH §1–9 | 17.11.26 · .200 → Exp. | **umgesetzt** (Experimentlinie, spätestens .202; G5 L14) | „Der Extractor bleibt für reguläre Narratorantworten aktiv.“ | Korrekturen G5 §2–4 | `index.js:30`; `action_status.js`; `v4/runtime.js:909` |
| H4-064 | Neue Konter-/Laueraktionen (Warten/Kontern aus den Kampffällen von .192) | FH §1 L23; A200 §6.3 | 17.11.26 · .200 | **zurückgestellt** (nicht enthalten) | „Main/Minor, neue Konter-/Laueraktionen, neue Skills oder Checks, Balance, Shops, freie Zahlungsbuchung“ | [E] .208 Main/Minor deckt Bewegung und Angriff ab, Lauern nicht erkennbar | Keine PC-Aktion `ready`/`wait`/`counter` in `combat.js`/`v4/planner.js` gefunden (nur NPC-`hold`); nicht abschließend geprüft |
| H4-065 | Vorschau durch probeweises vollständiges `playerTurn` | FH §4.3 L125 | 17.11.26 · .200 | **verworfen** | „Keine Vorschau durch probeweises vollständiges `playerTurn` mit anschließendem Wegwerfen“ | – | – |
| H4-066 | Begleittext absichern per Keyword-/Regex-Firewall, Pflichtcheckbox je Runde oder Modalassistent | FH §3.2 L76, L78; §12 L426 | 17.11.26 · .200 | **verworfen** | „Keine Garantie durch Keywordfilter und keine weitere Pflichtcheckbox pro Runde.“ | – | – |
| H4-067 | Bei unbekanntem Remoteabschluss: Freigabe nach TTL, Hintergrundprobes, Retryketten | FH §7.2 L272 | 17.11.26 · .200 | **verworfen** | „Keine Hintergrundprobes oder unbeschränkten Klick-/Reload-Retryketten.“ | – | – |
| H4-068 | Bei unbekanntem Remoteabschluss: ein sichtbar gewählter Neuversuch oder Sperre bis zur Freigabe | FH §12 L428 | 17.11.26 · .200 | **umgesetzt** (als Entscheidung „keine automatischen Retries“, G5 L17) | „Alternativ bleibt die Verbindung bis bestätigter Freigabe gesperrt.“ | G5 L17 | MP L125 nennt die Sperre „unbekannter Remoteabschluss“ in `action_status.js` |
| H4-069 | Mehrere gleichzeitig schreibende Browser bzw. Serverclients je Chat | FH §6.2 L219 | 17.11.26 · .200 | **offen** (bewusst nicht zugesichert) | „…parallele andere Browser/Serverclients bleiben eine ausdrücklich nicht zugesicherte Mehrbenutzersituation.“ | – | nicht geprüft |
| H4-070 | Alpha-Scheduler bzw. neues Spielzugjournal | FH §7.2 L248 | 17.11.26 · .200 | **verworfen** | „Kein Alpha-Schedulerimport und kein neues Spielzugjournal.“ | – | – |
| H4-071 | Kürzung aller Narrator- und Plannerkataloge (Prompt/Kontext) | FH §11 L416; G5 L169 | 17.11.26 · .200 | **zurückgestellt** (→ T7) | „Es ist keine neue Kürzung aller Narrator-/Plannerkataloge vorgesehen.“ | G7 L15; R7C L34 („T7 … zurückgestellt“) | – |
| H4-072 | Bestehende TAKE- und Questboard-Entwurfsbuttons auf die typisierte Basis umstellen | FH §1 L23 | 17.11.26 · .200 | **ersetzt** (in FH zurückgestellt; Questannahme direkt spätestens .204, Aufnehmen per F2 ab .273) | „TAKE-/Questboard-Entwurfsbuttons bleiben funktionsfähig; sie werden hier nicht sämtlich umgestellt.“ | 7A L34; MP §3a F2 | `action_input.js:121`; `v4/native_actions.js:17` |
| H4-073 | **Sammelzeile G5:** einheitlicher HUD-Bindungsvertrag mit enger Normalisierung, abgeleiteter Zugstatus, Ein-Schritt-Bedienung im aktuellen Combat-HUD, lesbare Ziellabels, Band-AoE-Auswahl, Items nach konkreter Aktion gruppiert, typisierte Questannahme | G5 §2–5, §8 | 18.11.26 · .202 | **umgesetzt** (belegt durch 7A L34 auf Basis .204: direkte Annahme, Composer im Kampfpanel; einzelne Punkte nicht separat belegt) | „Die direkte Annahme in I7 funktionierte.“ (7A L34) | – | `action_input.js:356` (`target_band`); `action_status.js` |
| H4-074 | Board nur einmal darstellen: Enginekataloge von SELECTION LISTS ausnehmen | G5 §5 L106 | 18.11.26 · .202 | **ungeklärt** (H8 L11: bei .205 wiederholt die Prosa die Aufträge noch) | „Enginekarten bilden die offizielle Liste einmal ab.“ | H8 L11 „Beim ersten Boardbesuch wiederholt die Prosa auch die fünf Aufträge der Karten.“ | nicht geprüft |
| H4-075 | Deterministische Neuerfindung des Boards | G5 §5 L106 | 18.11.26 · .202 | **zurückgestellt** | „…eine deterministische Boardneuerfindung gehört nicht in diese Runde.“ | – | – |
| H4-076 | I34: enge lokale Auflösung einer identischen, vollständig angegebenen neuen Ortsreferenz | G5 §5 L114–116 | 18.11.26 · .202 | **ungeklärt** (Vorschlag; Umsetzung in diesem Block nicht belegt) | „Kein Parent aus der Umgebung raten, keine Ankunft erfinden“ | – | nicht geprüft |
| H4-077 | Kanonische Wegbeschreibung des Ziels bei Annahme bzw. Reise mitliefern | G5 §5 L120 | 18.11.26 · .202 | **ungeklärt** (Umsetzung nicht belegt) | „…kein vollständiges Lorebook zusätzlich injizieren“ | – | nicht geprüft |
| H4-078 | Phantomgegner: semantischer Wächter bzw. neue Reparaturphase für die Narration | G5 §5 L121, L124 | 18.11.26 · .202 | **verworfen** (Vorrang für den gültigen Begegnungsbestand bleibt als Vorschlag ungeklärt) | „Ein umfassender semantischer Wächter oder eine neue Narrative-Reparaturphase wäre nicht gerechtfertigt.“ | – | – |
| H4-079 | Gröbere Dungeonanzeige („Glimmerdeep · Ebene 1“) bzw. Abschnitte zusammenlegen | G5 §7 L185 | 18.11.26 · .202 | **zurückgestellt** | „Kein Orts-/Dungeonumbau in dieser Runde.“ | [E] E9-Dungeonkarte (.274) zeigt Abschnitte schematisch, das ist kein Zusammenlegen | `ui/model/dungeon_map.js` |
| H4-080 | Schnellerer Nahkampf: zwei Bandschritte oder Sprint | G5 §7 L187 | 18.11.26 · .202 | **zurückgestellt** („Getrennte Designentscheidung“) | „Zwei Bandschritte/Sprint würden Aktionsökonomie und Reichweiten ändern.“ | [E] teilweise K L142 (.208: Bandschritt als Minor-Slot) | – |
| H4-081 | Weitere Ausweitung freiwilliger Routinehandlungen | G5 §7 L180, §8 L202 | 18.11.26 · .202 | **offen** (spätere Entscheidung) | „Künftige Erweiterung der Routineautonomie wäre eine bewusste Entscheidung.“ | [E] teilweise K L65 (.265, Reise) | – |
| H4-082 | ST-Generationstyp mitloggen (Ursache der Zusatzantwort I41) | G5 §7 L183 | 18.11.26 · .202 | **offen** (später) | „Später den ST-Generationstyp mitloggen.“ | – | nicht geprüft |
| H4-083 | Relevante Kontextmodule und engere Schemas | G5 §6 L169 | 18.11.26 · .202 | **zurückgestellt** (→ T7) | „Relevante Kontextmodule und engere Schemas sind spätere Optimierungsoptionen“ | G7 L15; R7C L34 | – |
| H4-084 | Parallele P/N/X-Aufrufe als Abkürzung, Tarifwechsel, kostenpflichtige Diagnoseläufe | G5 §6 L170 | 18.11.26 · .202 | **verworfen** | „Fehlende Cachetokens rechtfertigen weder einen Tarifwechsel noch kostenpflichtige Diagnoseläufe ohne Auftrag.“ | – | – |
| H4-085 | **Sammelzeile 7A:** G1 freie Novice/F-Verteilung ohne Pflicht-Einzeljagd und ohne Mittel-/Hochquote; G3 Einzelslotreparatur angepasst; U1/U2 kontrastreiche Avereth-Buttons | 7A | ~21.11.26 · .204 | **umgesetzt** (.204-Experiment, A `9fc2607`; R7 L7) | „Die Gilde darf an einem Tag fünf für Alaric zu schwere oder fünf für ihn leichte Aufträge aushängen.“ | [E] Buttonfarben später durch das Bronze/Gold-Designsystem überformt (MP D2 L50, E2) | – |
| H4-086 | `progression` als Ganzes abschalten | 7A L19 | ~21.11.26 · .204 | **verworfen** | „…als Ganzes abzuschalten würde auch die Habitatprüfung und die bekannten Jagdorte aus dem Auftrag entfernen.“ | – | – |
| H4-087 | Globale CSS-Regel für alle ST-Buttons | 7A L36 | ~21.11.26 · .204 | **verworfen** | „Eine globale Regel für ST-Buttons träfe fremde Oberflächen.“ | – | – |
| H4-088 | Allgemeines Board-Repairframework, weitere Reparaturstufen, dritter Boardrequest | 7A L28, L30; G7 L21 | 21.11.26 · .204 | **verworfen** | „Ein umfangreicher General-Repair nur wegen eines einzelnen teuren Boardrequests wäre nicht evidenzbasiert.“ | R8 (.206): nur enger `parseInitialBoard`-Sonderfall | – |
| H4-089 | Wirkung der freien Boardverteilung (Monotonie, Verständlichkeit, Häufigkeit) | 7A L50 | ~21.11.26 · .204 | **offen** (beobachten) | „Häufigkeit und Sekundenwirkung künftiger Boards bleiben offen.“ | – | – |
| H4-090 | **Sammelzeile 7B:** G6 Registrierung als Routine am Gildenort; W1 Bewegung endet im zugewiesenen Dungeonabschnitt ohne Gabelungsaufforderung; T1 enge Startort- und Populationshilfe | 7B; R7 §B | ~21.11.26 · .204 | **umgesetzt** (.204-Experiment, B `2c465aa`) | „…entfernt den missverständlichen `fork`-Hinweis.“ (R7 L22) | – | – |
| H4-091 | T3: allgemeiner Formhinweis (`fact.s` als String, flaches `object.new`) | 7B L25; R7 L23 | 21.11.26 · .204 | **verworfen** (nach nachteiliger Gegenprobe nicht übernommen) | „Der vorgeschlagene allgemeine T3-Formhinweis wurde nach nachteiliger Gegenprobe nicht übernommen.“ | – | – |
| H4-092 | Pauschal `independent`, pauschale Zuordnung zum Tor, Alias `object`, eigener T2-Parserpfad, neuer Regelblock für alle Requests | 7B L23–27; G7 L33 | 21.11.26 · .204 | **verworfen** | „Kein globales `independent`, keine pauschale Umzuordnung zum Tor, keine Aliasannahme `object` für beliebige Deltas.“ | – | – |
| H4-093 | Spätere Erinnerung an Dungeon-Raumspuren (Raumfakten an der kanonischen ID im Folgekontext) | 7B L37; R7 L24; R7C L30 | 21./22.11.26 · .204 | **offen** | „Offen bleibt insbesondere, ob der spätere Abruf der Raumfakten einen eigenen Befund ergibt.“ | – | nicht geprüft |
| H4-094 | Neue Dungeonverzweigungen; allgemeine Reform des NPC-Gedächtnisses | 7B L37 | ~21.11.26 · .204 | **offen** (eigene Designentscheidungen) | „Neue Dungeonverzweigungen und eine allgemeine NPC-Gedächtnisreform wären eigene Designentscheidungen.“ | – | – |
| H4-095 | T4: Zeit bis zur sicheren Folgeeingabe messen | 7B §T4/T5; R7 L45 | 21.11.26 · .204 | **teilweise** (Testwerkzeug vorhanden, keine persönliche Dauertelemetrie) | „Der Browserbeobachter liegt in den Testwerkzeugen und ist nicht automatisch eine persönliche ST-Dauertelemetrie.“ | – | `tools/st_live/safe_input_timing.mjs` vorhanden |
| H4-096 | T5: Zielzeiten 20/30/40/60 s | 7B L54; G7 L14 | 21.11.26 · .204 | **offen** (unverbindliches Langzeitziel, keine SLA) | „20/30/40/60 Sekunden bleiben langfristige Wünsche“ | – | – |
| H4-097 | T7: Prompt-, Kontext- und Tokenforschung; keine automatische Kürzung von Character, Preset und Lore | G7 L15; R7C L34 | 21./22.11.26 · .204 | **zurückgestellt** | „L2 und T7 bleiben zurückgestellt.“ | [E] möglicher Bezug: 04 „Kontextverdichtung (F)“ | – |
| H4-098 | **Sammelzeile 7C/L1:** sichtbare Campausstattung, verborgene Suche und TAKE getrennt; Annäherung im selben Zug; Bestandsvermerk; Korrekturen R1/R2 | 7C §L1; R7 §C; R7C | 21./22.11.26 · .204 | **umgesetzt** (.204-Experiment, `4ff1500` + `52d9c04`) | „Die beiden zuvor blockierenden C-Fehler sind im Code gezielt geschlossen“ (R7C L34) | – | `v4/camp.js` vorhanden |
| H4-099 | L2: Fundvariation (Beutewahrscheinlichkeiten, Mengen- und Qualitätsstufen, Seltenheit, Obergrenze) | 7C L3, L28; G7 L45; R7 L30; R7C L34 | 21./22.11.26 · .204 | **zurückgestellt** | „Neue Beutewahrscheinlichkeiten für L2 bedürfen einer Designentscheidung.“ | 04 „Erkundung und Beute“ verweist auf 7C | – |
| H4-100 | L2-Frage: Ist ein verlassenes Lager grundsätzlich frei zugänglich oder nur ausdrücklich herrenlose Ausrüstung? | 7C L27 | ~21.11.26 · .204 | **teilweise** [E] (R7C L18: im örtlich bestätigten verlassenen Lager genügt eine direkte Aufzählung gewöhnlicher Ausrüstung) | „Gilt ein tatsächlich verlassenes Lager grundsätzlich als frei zugänglich, oder nur ausdrücklich herrenlose Ausrüstung?“ | R7C L18 | – |
| H4-101 | L2-Frage: Vorräte nur durch belegtes Weltgeschehen erneuern | 7C L29 | ~21.11.26 · .204 | **offen** (empfohlen, nicht beschlossen) | „Soll nur ein belegtes Weltgeschehen Vorräte erneuern dürfen? Empfohlen.“ | – | – |
| H4-102 | Lootbeispiel „3 oder 6 Silber und Schwert“ als Katalog | G7 L45 | 21.11.26 · .204 | **verworfen** (kein freigegebener Lootkatalog) | „Das frühere Zahlenbeispiel „3 oder 6 Silber und Schwert“ ist kein freigegebener Lootkatalog.“ | – | – |
| H4-103 | Zweites Lootinventar, neue Inventarebene, generelle Lockerung des Objekt- und Ankunftsschutzes | 7C L21; R7 L39 | 21.11.26 · .204 | **verworfen** | „Kein zweites Lootinventar oder neues Questobjektformat.“ | – | – |
| H4-104 | Gefahr (Gewitter) sperrt neue frei verfügbare Campausstattung (`camp.free=false`) | R7C L28 | 22.11.26 · .204 | **offen** (bewusst erhalten, beobachten, kein Pflichtfix) | „…sichtbare Dinge dürfen langfristig nicht ohne guten Grund unsichtbar oder unerreichbar wirken.“ | – | nicht geprüft |
| H4-105 | Natürliche Trefferquote von `visibleSupply` (spielerisch leere Lager) | R7 L41 | 21.11.26 · .204 | **offen** | „Erst natürliche Evidenz kann zeigen, ob L2 oder eine weitere Anpassung nötig ist.“ | – | – |
| H4-106 | Nutzerfragen G7: (1) Camp im selben Zug betreten, (2) L2 sofort oder später, (3) A zuerst separat | G7 L61 | 21.11.26 · .204 | **umgesetzt** als Entscheidungen: (1) ja (R7 L30), (2) später (R7 L30, R7C L34), (3) A→B→C | „Beides nicht still entscheiden.“ | – | – |
| H4-107 | **Sammelzeile R8:** R1 Dungeoneintritt am Root ohne überschüssiges `within`; R2 einmalige Korrektur des Körperbauankers beim Erstboard | R8 §1 | 23.11.26 · .206 | **umgesetzt** (.206-Experiment `cecc2c37`) | „Die beiden an User08 beobachteten Fehler sind am Code und den Testfällen schlüssig adressiert“ | – | – |
| H4-108 | Beliebige freie Fantasiespezies lokal korrigieren | R8 L17 | 23.11.26 · .206 | **verworfen** | „Es gibt keinen allgemeinen Anspruch, jede freie Fantasiespezies lokal korrigieren zu können.“ | – | – |
| H4-109 | Persistenzpatch wegen einer einmaligen „Stale origin“-Meldung | R8 L25 | 23.11.26 · .206 | **zurückgestellt** (bei erneutem Auftreten mit Save-Fehler P0/P1) | „Ein bloß einmaliger, korrekt abgewehrter Testschreibversuch rechtfertigt derzeit keinen neuen Persistenzpatch“ | – | – |
| H4-110 | Enger Zitatfilter beim Dungeoneintritt; komplexe Formulierungen ggf. neu formulieren | R8 L11 | 23.11.26 · .206 | **offen** (bewusste Restgrenze) | „Der Zitatfilter ist bewusst eng; komplexe oder unklare Formulierungen können weiterhin einer Neuformulierung bedürfen.“ | [E] E1 typisierter Eintritt (MP §6.2) entschärft den Fall | nicht geprüft |
| H4-111 | Händlerpreis-Kohärenz, Handels-HUD, NPC-/Ortskontinuität, PULSE-Pacing | R8 L31 | 23.11.26 · .206 | **zurückgestellt** (außerhalb des Patches) | „Händlerpreis-Kohärenz, Handels-HUD, NPC-/Ortskontinuität und PULSE-Pacing bleiben außerhalb dieses Patches“ | Handels-HUD später umgesetzt (H8 → ST L49) | `ui_trade.js` |
| H4-112 | **Sammelzeile H8:** eingeklappte Handelsansicht, Gebot erfragen, ausdrückliche Annahme des gespeicherten Gesamtpreises mit Zahlungsrichtung | H8 §2–3, §6 L80 | 23.11.26 · .205/.206 | **umgesetzt** (spätestens .270; ST §1 L49) | „Empfohlen sind eine eingeklappte Handelsansicht mit kurzem Hinweis auf neue Gebote“ | ST §1 | `ui_trade.js:27`; `trade_input.js:74–96` |
| H4-113 | Frei gemischte Kaufmengen je Zeile (Zielbild „21-cp-Warenkorb“) | H8 §3 L43, §6 L73, L80 | 23.11.26 · .205/.206 | **ungeklärt** (als gezielte Erweiterung separat zu entscheiden; der Code zeigt nur Teile) | „Mehrere freie Mengen je Kauf erst als gezielte Erweiterung.“ | – | `trade_input.js:77` (`pricePositions` je Zeile) vs. `trade_input.js:100` (`offer.accept` nur mit Zeilen-IDs) und `v4/trade.js:200` (Rückfrage bei einer Menge über mehrere Zeilen); nicht abschließend |
| H4-114 | Umgang mit dem Rest eines angenommenen Angebots | H8 L80 | 23.11.26 · .205/.206 | **offen** | „Separat zu entscheiden sind frei gemischte Kaufmengen und der Umgang mit dem Rest eines angenommenen Angebots.“ | – | – |
| H4-115 | Warenkorb über mehrere Angebots-IDs | H8 L43 | 23.11.26 · .205/.206 | **offen** | „Ein Warenkorb über mehrere Angebots-IDs ist eine weitere, eigenständige Erweiterung, auch beim selben Händler.“ | – | – |
| H4-116 | Maschinell gebundene reine Preisanfrage bei offenem Gebot (ohne Annahme) | H8 §3 L42 | 23.11.26 · .205/.206 | **ungeklärt** [E] (`trade.ask` existiert laut ST L49; ob die Anfrage-Schranke belegt ist, nicht geprüft) | „Solange das nicht am echten Eingabepfad belegt ist, bleibt dieser Weg beim Lesen und Entwerfen.“ | – | `trade_input.js:50` (`trade.ask`) |
| H4-117 | Mengenwähler für `#assign` | H8 §6 L73 | 23.11.26 · .205/.206 | **umgesetzt** (E8, .274 [E-Zuordnung]) | „…wäre unabhängig davon der kleinste weitere Bediengewinn.“ | MP E8 | `ui/view/hub.js:217` |
| H4-118 | Questabgabe als Knopf; Reise nicht in Pflichtklicks zerlegen | H8 §4 L54 | 23.11.26 · .205/.206 | **umgesetzt** (E6, .273 [E-Zuordnung]) | „Die Reise in mehrere Pflichtklicks zu zerlegen erzeugt weitere Erzähl- und Weltabschlüsse.“ | MP §6.6 | `action_input.js:121` (`quest.turn_in`) |
| H4-119 | Optionales Dauerfeld für Rast | H8 §4 L55 | 23.11.26 · .205/.206 | **umgesetzt** (spätestens .270: „30 min / 1 h / 2 h / eigene Dauer“, ST L51) | „Ein optionales Dauerfeld könnte den Wunsch übergeben.“ | E6 „bis zum Morgen“ | `ui/model/rest.js` |
| H4-120 | Automatisch bestückte Shops je Marktbezirk, universelle Rückkaufpreise, Abwicklung ohne erzählten Zug | H8 §6 L74 | 23.11.26 · .205/.206 | **zurückgestellt** („Vorläufig zurückstellen“) | „Automatisch bestückte Shops in jedem Marktbezirk, universelle Rückkaufpreise und eine Abwicklung ganz ohne erzählten Spielzug verändern Wirtschaft und Weltfortschritt.“ | 04 „Standard-Engine-Shops“ | – |
| H4-121 | Universelles Aktionsmenü, Paketpreise aus Prosa errechnen, zusätzliche Modellaufrufe zur Deutung von Klicks | H8 §6 L74 | 23.11.26 · .205/.206 | **verworfen** (vorläufig: „versprechen hier wenig“) | „…zusätzliche Modellaufrufe zur Deutung von Klicks versprechen hier wenig.“ | – | – |
| H4-122 | Menüs für neue Geheimwege, alle Dialogantworten oder „optimale“ Taktik | H8 §4 L56 | 23.11.26 · .205/.206 | **verworfen** | „Ein Menü für neue Geheimwege, alle möglichen Dialogantworten oder „optimale“ taktische Entscheidungen verrät Wissen oder nimmt Entscheidungen vorweg.“ | MP L403 (nicht typisieren) | – |
| H4-123 | Reine Verkaufsmaske ohne Raum für eine soziale Zusatzfrage | H8 §1 L13 | 23.11.26 · .205/.206 | **verworfen** | „Eine reine Verkaufsmaske würde hier tatsächlich Spielinhalt verlieren.“ | – | – |
| H4-124 | **Sammelzeile ST:** Wege & Ziele, Zugkarte, Aufträge/Rast/Brett „Zum Ziel“, Inventar, Anwesende, Dungeonkarte, Hintergrund je Ort | ST §3–5 | 29.11.26 · .270 | **umgesetzt** (E1–E10, .271–.275; MP L3) | „Der größte Hebel ist ein Reisepanel „Wege & Ziele“.“ | MP | `v4/travel_options.js:92`; `ui/model/turn_changes.js`; `ui/view/hub.js:105` („Zum Ziel“) |
| H4-125 | Sprachausgabe (TTS) | ST L17, L341 | 29.11.26 · .270 | **verworfen** (Nutzerentscheidung) | „Sprachausgabe (TTS): nein.“ | – | – |
| H4-126 | Dynamic Audio / Ambient-Ton passend zum Hintergrund | ST L184, L341; MP L343 | 29.11.26 · .270 | **zurückgestellt** | „Keine TTS; Dynamic Audio zunächst zurückgestellt.“ | → UI-I7 | kein Treffer für `audio` in `src/`, `index.js` |
| H4-127 | Quick Replies, Function Calling, LLM-Ausdrücke, parallel installierte Community-Tracker | ST L40, L89, L304–305 | 29.11.26 · .270 | **verworfen** | „Quick Replies, Function Calling, LLM-Ausdrücke und Community-Tracker sind nicht sinnvoll“ | ST §7.1 korrigiert technische Details, bestätigt die Ablehnung („Für Avereth trotzdem unnötig.“) | kein Treffer für `QuickReply` |
| H4-128 | Character Expressions mit lokaler Klassifikation / Visual-Novel-Modus | ST L72 | 29.11.26 · .270 | **ungeklärt** (LLM-Variante verworfen, H4-127; lokale nur „begrenzt sinnvoll“, keine Entscheidung) | „Nur begrenzt sinnvoll: Sprites hängen an der ST-Figur“ | – | – |
| H4-129 | Bildgenerierung im Zug; Bilder an Sprachmodelle übermitteln | ST L76, L193, L338; MP L343 | 29.11.26 · .270 | **verworfen** | „Kein Bild-Upload in Modellprompts.“ | – | – |
| H4-130 | Spielerwürfe per Button; zusätzliche Generationsaufrufe für Anzeigen; vom Modell befüllte Tracker | ST L189–191 | 29.11.26 · .270 | **verworfen** („Nicht vorgeschlagen“) | „Spielerwürfe per Button: Unsere Proben würfelt die Engine; ein Button wäre nur Kosmetik.“ | – | – |
| H4-131 | ST-MessageFormatter statt `display_text` | ST L67, L366 | 29.11.26 · .270 | **offen** („zu prüfen“; nicht in UI-1) | „Möglicher sauberer Weg für Panels und Karten statt `display_text`; zu prüfen“ | – | kein Treffer für `MessageFormatter` |
| H4-132 | ST-Popup-API für Bestätigungen mit Bedingungen (Gebühr, Gefährten, leise gehen) | ST L68 | 29.11.26 · .270 | **ungeklärt** (als Option genannt, keine Folgeentscheidung) | „Bestätigungen mit Bedingungen: Gebühr, Gefährten, leise gehen“ | [E] MP nutzt eigene Bestätigungen im Hub | kein Treffer für `Popup` |
| H4-133 | Slash-Command-Alias für `#go` | ST L69 | 29.11.26 · .270 | **verworfen** („nicht nötig“) | „Alias für `#go` usw. möglich, nicht nötig“ | – | – |
| H4-134 | ST-Timelines (Graph aus Zweigen und Swipes) | ST L77 | 29.11.26 · .270 | **offen** | „Für Tester interessant; mit unserem Ereignisfold ungetestet“ | – | kein Treffer für `timeline` |
| H4-135 | Rast am Reichs-Halt (unterwegs) | ST L182 | 29.11.26 · .270 | **offen** | „Ob eine Rast am Reichs-Halt sinnvoll ist, wäre zu prüfen.“ | – | nicht geprüft |
| H4-136 | Nutzen messen: Panelnutzung vs. Freitext; Testtreiber für typisierte Eingaben | ST L215, L374 | 29.11.26 · .270 | **offen** | „Automatisierte reine Freitextserien profitieren nicht ohne angepassten Testtreiber.“ | – | – |
| H4-137 | Host-Formatter-Wechsel und HUD-Gesamtredesign in UI-1; erneuter interaktiver Stat-Assign-Umbau | ST L366, L332 | 29.11.26 · .270 | **zurückgestellt** | „Kein Host-Formatter-Wechsel und kein HUD-Gesamtredesign in UI-1.“ | HUD-Redesign später E2/E3 (.272) | – |
| H4-138 | F1 b): Überlandteil des kombinierten Dungeon-Rückwegs erhält ein PULSE-Fenster | EV F1 L35; MP L69 | 29.11.26 · .270 | **zurückgestellt** (zusammen mit PULSE-Paket D) | „b) zusammen mit PULSE Paket D entscheiden.“ | K L179: PULSE-Paket D [GEPLANT] | – |
| H4-139 | F2 a) alles Neue als erzählter Zug / c) Schalter „mit Erzählung“ je Aktion | EV F2 L45, L47 | 29.11.26 · .270 | **verworfen** (b gewählt, MP L70) | „rund 50 s Wartezeit für jedes Aufheben, Ablegen oder Trinken“ | – | – |
| H4-140 | F3 b): Kampf als Vorrang-Panel im Aktionsbereich | EV F3 L62; MP L71 | 29.11.26 · .270 | **zurückgestellt** (erst nach M2-Test, falls die Bedienung im Chat stört) | „b) erst erwägen, wenn der persönliche Test von Meilenstein M2 zeigt, dass die Kampfbedienung im Chat stört.“ | – | – |
| H4-141 | F4 b)/c): HUD-Zeilen bei der letzten Antwort ausblenden bzw. Einstellung „immer / nur ältere / nie“ | EV F4 L76; MP L72 | 29.11.26 · .270 | **zurückgestellt** (nach persönlicher Spielerfahrung) | „…über eine Ausblendoption wird nach persönlicher Spielerfahrung entschieden.“ (MP L72) | → UI-I6 | – |
| H4-142 | F6 b): Proben immer mit Wert und Wurf im Lesefluss | EV F6 L94 | 29.11.26 · .270 | **verworfen** (a gewählt, MP F6 präzisiert) | „mehr Transparenz, mehr Zahlen im Lesefluss“ | – | – |
| H4-143 | F7 a) nur manuelle Bildzuordnung / c) neues Engine-Tag für die Ortsfunktion | EV F7 L115, L117 | 29.11.26 · .270 | **verworfen** (b gewählt, MP L75) | „…aber Änderung an Extraktor-Vertrag und Weltdaten nur für Kosmetik“ | – | `ui/model/background.js:40` (Abendvariante aus F7) |
| H4-144 | F8 b): räumlich gezeichnete Dungeonkarte | EV F8 L128 | 29.11.26 · .270 | **verworfen** | „…behauptet aber Lage, Abstände und Abzweige, die es in der Engine nicht gibt“ | Leitplanke gilt auch für UI-I1 | – |
| H4-145 | F9 b) Persönlichkeitsanker / c) Haltung und Beziehung auf NPC-Karten | EV F9 L141–142 | 29.11.26 · .270 | **verworfen** | „…wäre ein sichtbares Beziehungssystem, das der Kanon ausschließt“ | Leitplanke für UI-I3 | – |
| H4-146 | F10 / E11: Charaktererstellung über Auswahlkarten | EV F10 L148; MP L3, L614–616 | 29./30.11.26 · .270–.276 | **zurückgestellt** (optional, nicht beauftragt) | „Nur auf ausdrücklichen Wunsch (F10).“ | 04-Katalog vermerkt E11 als optionale spätere Etappe | nur Sperre während der Erstellung (`ui/view/hub.js:87`), keine Erstellungskarten gefunden |
| H4-147 | F11: Smartphone-/Touch-Optimierung | EV F11 L152; MP L79 | 29.11.26 · .270 | **zurückgestellt** (nicht Abnahmeziel) | „…keine eigene Smartphone-Optimierung.“ (MP L79) | – | – |
| H4-148 | **Sammelzeile MP:** E0–E10 (Host 1.19.1, Wege & Ziele, Designsystem, Hub, Zugkarte, Hintergründe, Aufträge/Rast, Inventar/F2, Entwicklung/Zahlungskarte, Dungeonkarte, NPC-/Partyfläche) | MP L3, §3a | 29./30.11.26 · .271–.275, .276 | **umgesetzt** .271–.275, konsolidiert .276 | „E0–E10 umgesetzt (Builds .271–.275).“ | K §9 | `src/ui/**` |
| H4-149 | D1: Layout B, Seitenpanel, Schalter `uiLayout` | MP L49 | 29.11.26 · .270 | **verworfen** | „Ausschließlich Layout A; Layout B entfällt“ | – | – |
| H4-150 | Typisierter Gesprächsbefehl | MP §6.9 L359 | 29.11.26 · .270 | **verworfen** | „Es gibt keinen typisierten Gesprächsbefehl, und es wird keiner eingeführt.“ | – | `ui/view/hub.js:128` („Ansprechen…“ nur als Entwurf) |
| H4-151 | Neues sichtbares Beziehungssystem | MP §6.9 L364 | 29.11.26 · .270 | **verworfen** | „Kein neues Beziehungssystem.“ | – | – |
| H4-152 | Prototyp-Chip „Keine mechanische Änderung“ auf der Zugkarte | MP §6.5 L320 | 29.11.26 · .270 | **verworfen** | „Der Chip „Keine mechanische Änderung“ des Prototyps entfällt.“ | – | – |
| H4-153 | „Bekannte Wege“ (höchstens 8 besuchte Orte derselben Stadt) | MP §6.4 L291; ST L52 | 29.11.26 · .270 | **ersetzt** durch Wege & Ziele (E1, .271) | „„Bekannte Wege“ entfällt mit E1.“ | – | `v4/known_routes.js` wird noch für `knownRouteTarget` importiert (`v4/commands.js:1`); die Oberfläche nicht geprüft |
| H4-154 | Gespräche, Verhandlungen, freie Suche und kreative Lösungen typisieren | MP §7 L403 | 29.11.26 · .270 | **verworfen** | „Gespräche, Verhandlungen, freie Suche und kreative Lösungen bleiben Sprache.“ | – | – |
| H4-155 | Lernen als Systemaktion (ohne Erzählung) | MP E8 L572; EV F2 | 29.11.26 · .270 | **verworfen** | „Lernen darf keine Systemaktion werden“ | – | – |

## 2. Ausdrücklich verworfene Ansätze (nur mit wörtlichem Beleg)

**Architektur und Modellaufrufe**
- Dynamischer GM bzw. Alpha als Produktarchitektur: „Es ersetzt die früheren Empfehlungen, einen dynamischen GM als neue Produktarchitektur aufzubauen.“ (B08 L4) · „Keine Wiederaufnahme der archivierten Alpha.“ (B08 L6)
- Verpflichtender LLM-Klassifikator bzw. Regexfilter für „mechanisch bedeutungslos“: „…keinen breiten Regexfilter, der aus „gesprächig“ auf „mechanisch bedeutungslos“ schließt.“ (A200 L208)
- Universeller GM-Werkzeugkatalog: „…ein neuer großer universeller GM-Werkzeugkatalog wäre hier unnötig.“ (A200 L218)
- Globale Regel „Combat braucht nie Memory“: „Keine globale „Combat braucht nie Memory“-Regel.“ (A200 L264)
- Narration unsichtbar puffern: „Vollständig unsichtbares Puffern wie in Alpha verlängert die Zeit bis zum ersten lesbaren Text.“ (A200 L351)
- Alpha-Scheduler bzw. Spielzugjournal: „Kein Alpha-Schedulerimport und kein neues Spielzugjournal.“ (FH L248)
- TTL-Freigabe, Hintergrundprobes, Retryketten: „Keine Hintergrundprobes oder unbeschränkten Klick-/Reload-Retryketten.“ (FH L272)
- Parallele P/N/X-Aufrufe, Tarifwechsel, bezahlte Diagnose: „Fehlende Cachetokens rechtfertigen weder einen Tarifwechsel noch kostenpflichtige Diagnoseläufe ohne Auftrag.“ (G5 L170)
- Semantischer Wächter bzw. Reparaturphase für die Narration: „Ein umfassender semantischer Wächter oder eine neue Narrative-Reparaturphase wäre nicht gerechtfertigt.“ (G5 L124)
- Zusätzliche Modellaufrufe zur Deutung von Klicks: „…zusätzliche Modellaufrufe zur Deutung von Klicks versprechen hier wenig.“ (H8 L74, unter „Vorläufig zurückstellen“)
- Function Calling, Quick Replies, LLM-Ausdrücke, Community-Tracker: „Quick Replies, Function Calling, LLM-Ausdrücke und Community-Tracker sind nicht sinnvoll“ (ST L40) · „Für Avereth trotzdem unnötig.“ (ST L305)
- Bildgenerierung, Bilder im Prompt: „Kein Bild-Upload in Modellprompts.“ (ST L338) · MP „Nicht enthalten: Bildgenerierung, Übermittlung von Bildern an Sprachmodelle, Ambient-Ton.“ (L343)
- TTS: „Sprachausgabe (TTS): nein.“ (ST L17)

**HUD, Bedienung, Menüs**
- Isolierter Skill-/Zielbutton: „Ein isolierter Flame-Lance-Sonderbutton wäre zu kurz gedacht.“ (A200 L397)
- Menüs für jeden Halbsatz: „Zusätzliche Menüs zur Absicherung jedes Halbsatzes würde ich verwerfen.“ (A200 L247)
- Sequenzeditoren: „…komplexe HUD-Sequenzeditoren wären neue Bürokratie.“ (A200 L254)
- Main/Minor bzw. Dash im HUD .200 (später als eigene Entscheidung in .208 eingeführt, K L142): „Kein neues Main/Minor und kein automatisch angehängtes Dash.“ (A200 L251)
- Menü je Geste, Oberflächen je System, Befehlskatalog als Globalprompt, automatisch erledigte Absprachen, Auslassungsfilter: „Nicht empfehlenswert wären ein Menü für jede Geste, separate Oberflächen pro Spielsystem“ (A200 L393)
- Keywordfilter, Pflichtcheckbox, Modalassistent: „Keine Garantie durch Keywordfilter und keine weitere Pflichtcheckbox pro Runde.“ (FH L426)
- Probeweises `playerTurn` als Vorschau: „Keine Vorschau durch probeweises vollständiges `playerTurn` mit anschließendem Wegwerfen“ (FH L125)
- Automatisches spätes Absenden, Schreibsperre, Warteschlange: „Eine globale Schreibsperre wäre unnötig, eine versteckte Warteschlange ebenfalls.“ (A200 L349)
- Board nach Gewinnchance sortieren bzw. automatisch wählen: „Keine neue Sortierung nach vermeintlich garantierter Gewinnchance, keine automatische Questwahl.“ (U1 L76)
- Sofort-„Nehmen“-Button in .157: „Für diesen ersten UI-Schritt nicht empfohlen.“ (U1 L110). Später durch F2 ersetzt.
- Globale ST-Buttonregel: „Eine globale Regel für ST-Buttons träfe fremde Oberflächen.“ (7A L36)
- Reine Verkaufsmaske: „Eine reine Verkaufsmaske würde hier tatsächlich Spielinhalt verlieren.“ (H8 L13)
- Menüs, die Wissen verraten (Geheimwege, Dialogantworten, optimale Taktik): „…verrät Wissen oder nimmt Entscheidungen vorweg.“ (H8 L56)
- Slash-Alias für `#go`: „Alias für `#go` usw. möglich, nicht nötig“ (ST L69)
- Würfelbutton, Zusatzaufrufe für Anzeigen, modellbefüllte Tracker: „Spielerwürfe per Button: Unsere Proben würfelt die Engine; ein Button wäre nur Kosmetik.“ (ST L189)
- Layout B: „Ausschließlich Layout A; Layout B entfällt“ (MP L49)
- Typisierter Gesprächsbefehl: „Es gibt keinen typisierten Gesprächsbefehl, und es wird keiner eingeführt.“ (MP L359)
- Beziehungssystem: „Kein neues Beziehungssystem.“ (MP L364) · F9 c): „…wäre ein sichtbares Beziehungssystem, das der Kanon ausschließt“ (EV L142)
- Persönlichkeitsanker auf NPC-Karten: „…wirkt wie ein Tracker und zeigt Hilfsdaten des Erzählers“ (EV L141)
- Räumlich gezeichnete Dungeonkarte: „…behauptet aber Lage, Abstände und Abzweige, die es in der Engine nicht gibt“ (EV L128)
- F2 a)/c): „rund 50 s Wartezeit für jedes Aufheben, Ablegen oder Trinken“ (EV L45) · „volle Wahl, mehr Bedienelemente und doppelte Testmatrix“ (EV L47)
- F6 b): „mehr Transparenz, mehr Zahlen im Lesefluss“ (EV L94)
- F7 c): „…aber Änderung an Extraktor-Vertrag und Weltdaten nur für Kosmetik“ (EV L117)
- Prototyp-Chip: „Der Chip „Keine mechanische Änderung“ des Prototyps entfällt.“ (MP L320)
- Freies Spiel typisieren: „Gespräche, Verhandlungen, freie Suche und kreative Lösungen bleiben Sprache.“ (MP L403)
- Lernen als Systemaktion: „Lernen darf keine Systemaktion werden“ (MP L572)

**Swipe, Korrektur, Welt**
- Zeitreiseeditor, Reroll/Refund, Swipe ändert gebuchte Aktionen: „…kein allgemeiner Zeitreiseeditor.“ (A200 L313) · „kein nebenbei neu eingeführter Reroll-/Refundmechanismus“ (A200 L331) · „Nein; Swipe erzählt sie erneut.“ (A200 L369) · „keinen neuen Refund-/Retconmechanismus einführen“ (FH L232)
- Globale Ortszusammenlegung, zweite Raumdatenbank: „…keine globale Zusammenlegung nach gleichem parent“ (A200 L86) · „Keine zweite Zone-/Raumdatenbank einführen.“ (A200 L88)
- Awareness-Pauschalregel: „…wäre eine neue Awareness-/Stealthregel und wird verworfen.“ (U4 L123)
- Board-Alternativen (Vertragszusatz allein, Prosafilter, Engine-only): „Diese Alternativen werden nicht gewählt.“ (U4 L95)

**Handel, Zahlungen**
- Universeller Shop je NPC: „Kein universeller Shop für jeden erwähnten NPC.“ (A200 L128) · „Vollständige Wirtschaftssimulation oder Pflichtmenüs wären kein Fortschritt.“ (A200 L136)
- Spontane Käufe ohne Bestellung (vorerst): „Für spontane Käufe ohne ausdrückliche Bestellung empfehle ich vorerst keine Freigabe.“ (A200 L371)

**Board, Extractor, Camp**
- Board-Repairframework: „Ein umfangreicher General-Repair nur wegen eines einzelnen teuren Boardrequests wäre nicht evidenzbasiert.“ (G7 L21) · „Keine Buchung aus dem Entwurf, kein dritter Boardrequest.“ (7A L28)
- `progression` komplett abschalten: „…als Ganzes abzuschalten würde auch die Habitatprüfung und die bekannten Jagdorte aus dem Auftrag entfernen.“ (7A L19)
- Fantasiespezies pauschal lokal korrigieren: „Es gibt keinen allgemeinen Anspruch, jede freie Fantasiespezies lokal korrigieren zu können.“ (R8 L17)
- T3-Formhinweis: „Der vorgeschlagene allgemeine T3-Formhinweis wurde nach nachteiliger Gegenprobe nicht übernommen.“ (R7 L23)
- Pauschales `independent`, Torzuordnung, Alias `object`: „Kein globales `independent`, keine pauschale Umzuordnung zum Tor, keine Aliasannahme `object` für beliebige Deltas.“ (G7 L33) · „Kein eigener T2-Parserpfad.“ (7B L24)
- Lootkatalog aus dem Beispiel: „Das frühere Zahlenbeispiel „3 oder 6 Silber und Schwert“ ist kein freigegebener Lootkatalog.“ (G7 L45)
- Zweites Lootinventar, Inventarebene, Schutz lockern: „Kein zweites Lootinventar oder neues Questobjektformat.“ (7C L21) · „…generellen Objekt-/Ankunftsschutz lockern, keine neue Inventarebene“ (R7 L39, als „Keinen …“)

## 3. In den Quellen als offene Nutzer- oder Designentscheidung markiert

Nur Punkte, die laut den Quellen dieses Blocks **noch offen** sind oder auf eine spätere Entscheidung warten. Bereits getroffene Entscheidungen wie F1–F12, D1–D11 und die Fragen aus G7 sind nicht aufgeführt.

1. **Kleinzahlungen und Kaufwille:** Grenze für unbekannte Preise und implizite Bestellungen (B08 L51); freie Zahlung ohne Kartenbestätigung (A200 L119; FH L427 „Weitergehende Raum-/Paymentlockerungen bleiben späteren Entscheidungen vorbehalten.“); toleranter Sonderfall „Preis erst in der Erzählung“ (A200 L138 „zur Entscheidung“); Ausgabengrenze (A200 L132). Laut A200 L371 dürfen sie „nicht als bloß technische Fehlerbehebung an ihm vorbeigehen.“
2. **Standardsortimente und Preise:** „Sortimente, Dienstpreise, verfügbare Mengen und Kleinzahlungsgrenze noch offen“ (A200 §9, Tabelle). Engine-Shops als eigener offener Fachplan (U1 L175). Auto-Shops sind zurückgestellt (H8 L74).
3. **Handelsmengen:** „Separat zu entscheiden sind frei gemischte Kaufmengen und der Umgang mit dem Rest eines angenommenen Angebots.“ (H8 L80); dazu der Warenkorb über mehrere Angebote (H8 L43).
4. **NPC-Gedächtnis:** „Umfang älterer Korrekturen und technische Einsicht in Geheimnisse noch entscheiden.“ (B08 L70); in A200 §9: „Umfang der administrativen Geheimniseinsicht und Umgang mit bereits eingetretenen Folgeentscheidungen bleiben zu wählen“; NPC-Gedächtnisreform als eigene Designentscheidung (7B L37).
5. **Swipe-Freiheit:** „Das gewünschte Maß an Swipe-Auswahlfreiheit bleibt eine eigenständige Entscheidung.“ (A200 L371)
6. **Extractor-Skip:** Auslassen nur „nach bewusster Zustimmung zum verbleibenden Auslassungsrisiko“ (A200 L264); in FH bewusst nicht aufgenommen.
7. **Routineautonomie und Reise:** „Künftige Erweiterung der Routineautonomie wäre eine bewusste Entscheidung.“ (G5 L180); gröbere autoritative Orte und Dungeonabschnitte sowie Gegnerbewegung/Balance „bleiben eigene spätere Entscheidungen“ (G5 L202). [E] Die Reise ist im Kanon seit .265 teilweise gelockert (K L65).
8. **Schnellerer Nahkampf** (zwei Bandschritte, Sprint): „Getrennte Designentscheidung“ (G5 L187). [E] Durch .208 Main/Minor teilweise berührt.
9. **Camp L2:** Beutewahrscheinlichkeiten (7C L3), Zugänglichkeit verlassener Lager (7C L27), Mengen- und Qualitätsstufen (7C L28), Erneuerung (7C L29). G7 L61 dazu: „Beides nicht still entscheiden.“ Ausgang laut R7C L34: zurückgestellt.
10. **Dungeon:** neue Verzweigungen (7B L37); grobe Abschnittsanzeige als „reversible Darstellungsoption“ (G5 L185).
11. **Balance Basis 5:** Überlebensgarantie als „zusätzliche Designentscheidung“ (U4 L64), gegebenenfalls ein separates Balancepaket (U4 L193).
12. **Spätere Bedienentscheidungen nach Spielerfahrung:** F3 b) Kampf-Vorrang-Panel nach dem M2-Test (EV L62); F4 Ausblendoption für HUD-Zeilen (MP L72); F1 b) PULSE auf dem kombinierten Rückweg mit Paket D (EV L35); E11 Erstellungskarten nur auf Wunsch (MP L616); Touchziel nur bei Bedarf (EV L152).
13. **Offene Prüfaufträge ohne Entscheidungsdruck:** MessageFormatter („zu prüfen“, ST L67), Timelines (ST L77), Rast am Reichs-Halt (ST L182), Panelnutzung messen (ST L215), Verlauf künftiger Boards (7A L50), T5-Zielzeiten (G7 L14), Erinnerung an Raumspuren (7B L37), Gewitter-Sperre der Campausstattung (R7C L28), Zitatfilter beim Dungeoneintritt (R8 L11), Verkaufsvermittlung über den Prompt (R161 L45).

## 4. Dubletten, Überschneidungen und Zuordnung zu UI-I1–I8

### 4.1 Dubletten über mehrere Quellen

| Thema | Vorkommen | Konsolidierter Stand |
|---|---|---|
| Standard-Shops / Grundsortiment | B08 §3; A200 §4 L128; U1 L175; FH L23; H8 L74 | offen bzw. zurückgestellt; im 04-Katalog unter „Standard-Engine-Shops“ (Mechanik) und „Handel und kleine Zahlungen“, **nicht** in UI-I |
| Kleinzahlungen ohne Bestätigung, `#pay` adressiert, `#buy` | B08 §3; A200 §4/§9; FH L23/L427 | offen; Code: weiter nur `#pay <id>` und Zahlungskarten. Nicht in UI-I |
| „So übernehmen / Bearbeiten“-Karte | B08 §2; A200 §5 | offen, in FH nicht enthalten. Nicht in UI-I |
| NPC-Gedächtnis lesen und korrigieren | B08 §6; A200 §5; FH L19; 7B L37; ST §4 D; EV F9; MP §6.9 | Lesen teilweise in E10 (.275) umgesetzt, Korrektur zurückgestellt. Lesen geht in **UI-I3** über; Korrigieren steht in **keiner** UI-I-Idee |
| Absprachen und Zusagen wiederfinden | A200 L387; H8 §4 („offene Zusagen lassen sich nachsehen“); ST §4 D; EV F4 (Journal-Weltzeile ohne Panel) | teilweise (E10, `#journal`) → **UI-I2** |
| Board-Prosa ohne Katalogwiederholung | U4 §3 (.160); G5 §5 L106; H8 L11 (.205) | zweimal adressiert, bei .205 noch beobachtet; Stand ungeklärt |
| Main/Minor, Bewegung + Angriff, Sprint | A200 L251; FH L23; R161 L39 (N2); G5 L187 | durch .208 Main/Minor abgelöst (K L142) |
| Routineautonomie und Reiselockerung | B08 L12; A200 §3/§9; FH L294; G5 L180/L202 | FH vertagt; Kanon ab .265 teilweise; weitere Ausweitung offen |
| Extractor-Skip | A200 §6.4; FH L304; G5 §6 | zurückgestellt; [E] Bezug zu 04 Technik „sichere Fastpaths (F)“ |
| Ortsgranularität | A200 §3 L84; G5 L185 | zurückgestellt |
| Kürzung von Prompt und Kontext | FH L416; G5 L169; G7 L15; R7C L34 | als T7 zurückgestellt; [E] Bezug zu 04 „Kontextverdichtung (F)“ |
| Aufnehmen vom Boden | U1 §5 (drei Varianten); R161 („Take…“); FH L23; EV/MP F2 | über .157 → .161 → .273 (F2) abgelöst |
| Questannahme per Klick | U4/R161 (Entwurf); G5 §5; 7A L34 | Entwurf durch direkte Annahme abgelöst (spätestens .204) |
| Rast mit Dauer bzw. bis zum Morgen | A200 L385; H8 L55; ST §4 E | umgesetzt (.270 Dauer, E6 bis zum Morgen); offen nur noch „Rast am Reichs-Halt“ |
| Ambient-Ton bzw. Audio | ST L184/L341; MP L343 | zurückgestellt → **UI-I7** (TTS dagegen ausdrücklich verworfen und **nicht** Teil von UI-I7) |
| Camp L2 und Fundvariation | 7C; G7 L45; R7 L30; R7C L34 | zurückgestellt; 04 „Erkundung und Beute“ verlinkt 7C |

### 4.2 Ältere Ideen und ihre UI-I-Nummer

| UI-I | Ältere Idee(n) in diesem Block | Bemerkung |
|---|---|---|
| **UI-I1** Welt-/Reisekarte | ST §4 F (Karte nur für den Dungeon → E9); A200 L384 (bekannte Reiseziele → E1); EV F8 b) (räumliche Geometrie verworfen) | Einen direkten Vorläufer für eine *Weltkarte* gibt es in diesen Quellen nicht. Die Leitplanke „keine erfundene Geometrie“ stammt aus F8 (H4-144) |
| **UI-I2** Abenteuerjournal | A200 L387 (Absprache als Gesprächsanker, H4-061); H8 §4 (Zusagen nachsehen); ST §4 D; EV F4 (Journal-Weltzeile) | Code: `#journal` als Textbefehl vorhanden (`commands.js:411`); das erweiterte Journal ist offen |
| **UI-I3** NPC-Verzeichnis | A200 §5 L162 (erweitertes `#npc`, H4-044); B08 §6 (H4-024); ST §4 D; EV F9 (H4-145) | Nur Lesen und nur Spielerwissen. Die Memory-**Korrektur** (H4-045) ist nicht abgedeckt |
| **UI-I4** Bestiarium | – | Kein Vorläufer in diesen Quellen gefunden |
| **UI-I5** Ausrüstungsvergleich | ST §7.3 („Inventar: Ausrüsten, vergleichen …“) → E7 „Vergleichstext“ | Grundvergleich vorhanden (`ui/model/panes.js:116`, `equipmentComparison`); UI-I5 ist eine Erweiterung |
| **UI-I6** Konfigurierbare HUDs | EV F4 b)/c) und MP L72 (H4-141); ST-Leitregel 2 (zugeklappt) | direkte Fortsetzung der zurückgestellten F4-Ausblendoption |
| **UI-I7** Musik/Ambient | ST L184/L341, MP L343 (H4-126) | TTS (H4-125) ist verworfen und gehört nicht zu UI-I7 |
| **UI-I8** Inventarsuche/Filter | ST §7.3 („weitere per Mehr/Suche“); U1 §5 („Längere Listen aufklappen“) | nur schwache Vorläufer, keine eigene ältere Idee |

### 4.3 Restideen ohne UI-I-Entsprechung (Verlustgefahr beim Archivieren)

[E] Diese Punkte sind laut Quelle offen oder zurückgestellt, und ich finde sie weder unter UI-I1–I8 noch als eigene Zeile im aktuellen 04-Katalog. Teils gibt es dort nur einen Sammelbegriff.
- „So übernehmen / Bearbeiten“-Vorschlagskarte (H4-020) und nachträgliches Ortswahlfeld (H4-031)
- NPC-Memory-Korrektur als protokollierte Operation (H4-045)
- Freie Zahlung ohne Karte, `#pay` mit Empfänger und Betrag, `#buy`, Ausgabengrenze, toleranter Preissonderfall, Anzeige bereits bezahlter Dienste, Angebotsgültigkeit und Varianten (H4-021/022/032/033/034/035/040/041/042). Im 04-Katalog nur allgemein unter „Handel und kleine Zahlungen“
- Mengen je Zeile, Rest eines Angebots, Warenkorb über mehrere Angebote (H4-113–115)
- Neue Swipe-Semantik und Maß der Swipe-Freiheit (H4-054/055)
- Konter-/Laueraktionen im Kampf (H4-064)
- Ortsgranularität, gröbere Dungeonanzeige (H4-029/079)
- Kampf-Vorrang-Panel F3 b) (H4-140), PULSE auf dem Rückweg F1 b) (H4-138, Bezug PULSE-Paket D)
- MessageFormatter, Popup-API, Timelines, Rast am Reichs-Halt, ST-Generationstyp loggen (H4-131/132/134/135/082)
- Inventarverbrauch aus Prosa (H4-016), Balancepaket Basis-5-Start (H4-011)
- Raumspuren-Erinnerung T3 (H4-093), Gewitter-Sperre der Campausstattung (H4-104), Erneuerung von Campvorräten (H4-101)

## 5. Methodik und Grenzen

- Gelesen habe ich vollständig: B08, U1, U4, R161, 7A, 7B, 7C, G7, R7, R7C, R8, H8 und EV. Von A200 §§1–10, von FH §§1, 3, 4, 7–9, 11–13 (§5–6 per Grep auf Entscheidungssprache), von G5 §§1–8 sowie die §§1–8 aus ST. Aus MP stammen §§1–4 und 5.7, 6.5–6.9 und E11; die übrigen Teile habe ich per Grep auf „entfällt / nicht enthalten / später / optional / kein …“ durchsucht.
- Alle Zitate sind mit `grep -F` gegen die Dateien geprüft (Hilfsskript `…/scratchpad/agents/_q.sh`; Kopie von B08 unter `…/scratchpad/agents/_08brief_292a437.md`).
- Die Code-Stichproben sind kurze Greps im Produktstand .276. „Kein Treffer“ heißt nur, dass das benannte Symbol fehlt. Eine Funktion unter anderem Namen ist damit nicht ausgeschlossen.
- Mit „spätestens .202/.204/.270“ markierte Umsetzungsstände folgen aus späteren Quellen, die den Zustand beschreiben. Den exakten Einführungsbuild habe ich nicht im Git geprüft.
