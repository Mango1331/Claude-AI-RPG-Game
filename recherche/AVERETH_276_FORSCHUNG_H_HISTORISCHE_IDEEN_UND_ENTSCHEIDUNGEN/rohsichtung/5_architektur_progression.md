# Forschungsauftrag H · Teilinventur 5: Architektur, Validierung, Orte/Reisen, Performance/Tokenökonomie, Progression E–S

**Stand:** 30.11.2026 · reine Leseauswertung von 26 Dateien unter `recherche/` (Checkout `main`), dazu einzelne Code-Stichproben am read-only Produktstand .276. Keine Änderung am Repo, keine Tests, kein Netzwerk.

## 0. Lesehilfe

**Spalten:** „Status laut Quelle“ gibt wieder, was **die genannte Quelle selbst** sagt (Urteil, Empfehlung, Entscheidung). „Spätere Ablösung“ beginnt mit **Gesamt: …** – das ist der konsolidierte Stand, wie er sich aus **späteren Quellen** ergibt; wo das nur meine Folgerung ist, steht „(Einschätzung)“. Zitate sind wörtlich (Markdown-Hervorhebungen und Backticks entfernt, `|` als `\|` maskiert), Zeilennummern per Skript gegen die Datei geprüft.

**Gesamtstatus-Kategorien:** umgesetzt · teilweise · offen · zurückgestellt · verworfen · ersetzt · ungeklärt.

**Dateikürzel, Datum (Kopf bzw. `git log`) und Bezugsbuild:**

| Kürzel | Datei (unter `recherche/`) | Datum | Build |
|---|---|---|---|
| FA | ARCHITEKTUR_AUDIT_10B_FABLE.md (inkl. §13 V4-Nachtrag, §14 GPT-Gegenreview) | 12.11.2026 (git 22.11.) | .179 |
| OP | ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md (inkl. §12 GPT-Nachreview; P1a–P1g in §5.3) | 12.11.2026 (git 22.11.) | .179 |
| O12 | FACHPLAN_O1_O2_KAUSALITAET_UND_TEILBEWEGUNG.md (inkl. §9 GPT) | 12.11.2026 | .179 |
| GR | ORT_REISE_UMGEBUNG_ARCHITEKTUR_GRUNDANALYSE_2026-11-14.md | 14.11.2026 | .189 |
| FPA / FPB / FPC | FACHPLAN_A_ORTSBUCH… / FACHPLAN_B_DUNGEONRAUM… / FACHPLAN_C_BEWEGUNGSARTEN… | 14.11.2026 | .189 |
| RD | ARCHITEKTUR_AUDIT_REDESIGN_ENTSCHEIDUNG_2026-11-16.md | 16.11.2026 | .200 |
| NB | ARCHITEKTUR_NEUBEWERTUNG_LLM_SPIELLEITER_ENGINE_2026-11-16.md | 16.11.2026 | .200 |
| AR | ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md | 17.11.2026 | .200 |
| P3 | AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md | 19.11.2026 | .203 |
| P3V | AVERETH_203_VERTIEFTE_OPTIMIERUNGSRECHERCHE_2026-11-19.md | 19.11.2026 | .203 |
| T7 | USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md | git 22.11.2026 | .204 |
| V1C | AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md (Stand 2) | 27.11.2026 | .251 |
| V1G | AVERETH_251_GPT_GEGENREVIEW_CLAUDE_VALIDIERUNGSARCHITEKTUR.md | 27.11.2026 | .251 |
| V2A | AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md | git 27.11.2026 | .252–.260 |
| GA | AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md | 27.11.2026 | .261 |
| GB | AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW_UND_NAECHSTE_SCHRITTE.md | 28.11.2026 | .261 |
| ESC | AVERETH_261_E_BIS_S_BALANCE_WELTMODELL_CLAUDE.md | 28.11.2026 | .261/.262 |
| ESG | AVERETH_261_E_BIS_S_SPIELDESIGN_BALANCE_WELT_FACHGRUNDLAGE_GPT.md | 28.11.2026 | .261 |
| EV | AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md | 28.11.2026 | .262 |
| EF | AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md | git 28.11.2026 | .263 |
| EG | AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md | 28.11.2026 | .263 |
| DIS | DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md | 29.11.2026 | .269 |
| PH1 | AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md (G1) | 29.11.2026 | .269 |
| G23 | AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md | 29.11.2026 | .269→.270 |

**Zusätzlich zur Statusklärung gelesen (nicht Teil des Themenblocks):** `02_DESIGN_KANON.md` Z. 80–94 und 160–170 (Entscheidungen D1–D6 vom 14.11., verbindlich seit .190), `03_AKTUELLER_PROJEKTSTAND.md` (Stand .276), `recherche/PAYMENT_TIEFENANALYSE_183.md` Z. 25, Produktdoku `.276/docs/STABILIZATION_185.md` Z. 52, `BUILD_190_LOCATION.md` Z. 26–30, `LOCATION_ARCHITECTURE_190.md` §Stage 5, `AVERETH_262_RANGFAEHIGES_FUNDAMENT_ABNAHME.md`, `AVERETH_263_E_RANK_IMPLEMENTIERUNG_ABNAHME.md` §11/§13, `testrun_10b/archiv/npc-20261114-161005Z/REVIEW.md` §8 (P1f).

**Code-Stichproben** beziehen sich auf `prod276/avereth-engine/` (Pfad aus dem Auftrag). Sie prüfen nur, ob ein klar benanntes Symbol existiert, keine Wirkung.

---

## 1. Inventartabelle

### 1.1 Fable-Audit 10B mit V4-Nachtrag und GPT-Gegenreview (FA)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 1 | V1: Engine bucht Ankunft bei bekanntem lokalem Ziel (Siedlung/Dungeonweg, PULSE zu, kein Stealth) vor der Erzählung | FA §9 V1 Z.355; §14.3 Z.709 | 12.11./.179 | offen; braucht Kanonentscheidung; GPT: nur Entwurfsprüfung | „V1 als höchstrangige gezielte Entwurfsprüfung, nicht als fertigen Patch freigeben“ | **Gesamt: verworfen.** OP §3.9 „NO-GO (jetzt)“, E5 zurückstellen; FPA A5 nicht empfohlen; Kanon D6 (.190) „keine Ankunft vor der Erzählung“; DIS/G23 29.11.: keine Vorabbuchung | – |
| 2 | V1-Nebenvariante: alle Folgebefehle nach Ankunft generell nachholen (Bedingungsbefehle verallgemeinern) | FA §9 V1 Z.368 | 12.11./.179 | verworfen | „Nicht empfohlen: die Bedingungsbefehle verallgemeinern (alle Folgebefehle nach der Ankunft nachholen).“ | **Gesamt: verworfen.** | – |
| 3 | V2: Angriffsautorität als positive Quellentabelle statt Veto mit Ausnahmen | FA §9 V2 Z.370; §14.1 Z.691 | 12.11./.179 | sinnvoll (Fable); GPT: Idee ja, Ausnahme nein | „Idee sinnvoll, konkrete Angriffsausnahme nicht freigeben“ | **Gesamt: zurückgestellt.** OP §4.5/§8 O-3: nur „beim nächsten Anfassen von envelopeAllows“; keine spätere Umsetzung gefunden | nicht geprüft |
| 4 | V2-Teil: `attackCommitted` für Slot- und PULSE-Fenstergegner überspringen (Erstschlag ohne Vollzugsbeleg) | FA §9 V2; OP §4.5 Z.441 | 12.11./.179 | Fable: vorgeschlagen; GPT/Opus: NO-GO | „attackCommitted für Slot- und Fenstergegner überspringen \| NO-GO“ | **Gesamt: verworfen.** | nicht geprüft |
| 5 | Straßenregel (Wege aus dem Dungeon) als toten Pfad entfernen | FA §9 V2/V6; OP §0 Z.46 | 12.11./.179 | Fable: „entfällt“; Opus/GPT: falsch | „Fables Aussage, die Straßenregel sei toter Code, ist falsch“ | **Gesamt: verworfen.** OP §9: bleibt unverändert | `world.js:664` `auth.road === 'quiet'`-Zweig vorhanden |
| 6 | V3: Besitzer als gespeichertes Feld `owner` statt Herkunftsmerkmalen (`laid_by_pc`) | FA §9 V3 Z.388; §14.6 Z.761 | 12.11./.179 | optional, nur bei nächstem D5-Befund; GPT: keine Freigabe | „nicht jetzt als eigener Patch, sondern anstelle des nächsten D5-Herkunftsmerkmals“ | **Gesamt: zurückgestellt.** OP O-4 „eingeschränktes GO beim nächsten natürlichen D5-Befund“; keine Umsetzung in späteren Quellen | kein `.owner` in `world.js`; `laid_by_pc` 4× in `trade.js` → nicht umgesetzt |
| 7 | V4 in §9-Fassung: Preisbeleg nicht prüfen, wenn `agreed_cp` = gespeicherter Preis | FA §13.8 Z.659 | 12.11./.179 | verworfen (NO-GO) | „V4 in der Fassung aus §9 (Beleg überspringen, sobald der Preis gleich ist) \| NO-GO“ | **Gesamt: verworfen.** OP §8 bestätigt | – |
| 8 | V4-Teil: `null`-Textfelder im Extractor lokal behandeln statt ganze Antwort zu reparieren | FA §9 V4; §13.5 Z.605 | 12.11./.179 | nicht weiter bewertet | „Die dritte (null-Felder im Extractor) liegt außerhalb dieses Nachtrags.“ | **Gesamt: ersetzt (Einschätzung).** Inhaltlich durch .251 P3 „Teilübernahme gültiger Deltas“ abgedeckt (umgesetzt .260) | – |
| 9 | §13 S1 = P1a: Mehrfachzitat mit gleichem Betrag gilt als belegt (`playerPrice` nutzt `moneyLiteral`-Toleranz) | FA §13.6/§13.8 Z.656; OP §5.3 | 12.11./.179 | GO | „S1 Mehrfachzitat mit gleichem Betrag \| GO“ | **Gesamt: offen.** PAYMENT_TIEFENANALYSE_183 Z.25: „P1a–P1f sind alle noch offen“; STABILIZATION_185 Z.52: Z5 (P1a–P1g) nicht Teil; keine spätere Umsetzung gefunden | `finance_evidence.js:419` übergibt weiterhin `within: findQuote(…)`; ob `findQuote` Mehrfachtreffer inzwischen anders liefert: nicht geprüft |
| 10 | §13 S2 = P1d: Gleichpreis-Ausnahme bei `offer.accept` mit vier Bedingungen | FA §13.8 Z.657 | 12.11./.179 | GO, nur vollständig | „S2 Gleichpreis-Ausnahme mit den vier Bedingungen \| GO, nur vollständig“ | **Gesamt: offen.** wie Nr. 9 | nicht geprüft |
| 11 | §13 S3 = P1e: kein Zugverlust bei nicht auffindbarem Beleg an `max_cp`/`min_cp` | FA §13.8 Z.658 | 12.11./.179 | GO nur mit `provenNumber` im Zielkauf | „S3 kein Zugverlust bei buy/sell \| GO nur zusammen mit provenNumber im Zielkauf“ | **Gesamt: offen.** wie Nr. 9 | nicht geprüft |
| 12 | Zahl/Beleg lokal auf `null` setzen | FA §13.8 Z.660 | 12.11./.179 | verworfen | „Lokale Normalisierung auf null; Reparatur ganz auslassen \| NO-GO“ | **Gesamt: verworfen.** OP §8 bestätigt | – |
| 13 | Reparatur bei „nicht auffindbarem“ Beleg für buy/sell ganz auslassen | FA §13.6 Z.631 | 12.11./.179 | offen, erst nach Messung | „Sie kann ein gültiges Zitat nachliefern und damit ein belegtes Limit; das spart dann einen Spielerzug. Erst nach Messung entscheiden“ | **Gesamt: offen.** keine Messung gefunden | – |
| 14 | B-3: Rabattsperre darf nicht durch unbelegte `agreed_cp` aufgehoben werden | FA §13.8 Z.662 | 12.11./.179 | offen, Designentscheidung | „die Rabattsperre braucht eine Designentscheidung, ob eine unbelegte Zahl sie aufheben darf“ | **Gesamt: offen.** wird OP P1c/E3 (Nr. 37) | `trade.js:124` hebt Sperre weiter bei `c.agreed_cp === total` ohne Belegprüfung auf |
| 15 | V5: positive Verblisten für `met`/`handled_by` entfernen, nur Fundstelle prüfen | FA §9 V5; §14.6 Z.762 | 12.11./.179 | optional; GPT: kein GO | „V5 – positive Bedeutungslisten bei met/handled_by entfernen \| Aktuell kein GO.“ | **Gesamt: ersetzt.** Durch V1C P1 `admitPresence` (ohne Textbeleg) und P8; E2-A-Satzparser in .252–.260 entfernt (V2A Z.87) | `admitPresence` in `world.js` vorhanden |
| 16 | V6: durch `campaignSupport` unerreichbare Altpfade konstant auflösen | FA §9 V6; §14.6 Z.763 | 12.11./.179 | GPT: nicht pauschal, erst Nutzungskarte | „Grundsätzlich sinnvoll, aber nicht pauschal.“ | **Gesamt: zurückgestellt.** OP: scheibenweise; V1C §13: „später separat“; GB §5: „C, in Etappen“ | `world.js`: 80× `cPath`, 45× `rulesetOf` → nicht zurückgebaut |
| 17 | V7: Replay-Basis neu setzen / Korpus erneuern | FA §9 V7; §14.6 Z.764 | 12.11./.179 | Korpus ja; Basis nur mit Referenz | „Eine neue Baseline darf die alte .126-Fingerprintkette nicht ersatzlos löschen“ | **Gesamt: umgesetzt .262** (moderner Korpus 298 Fälle neben unveränderter .126-Kette); Basis-Reset ohne Referenz verworfen | – |
| 18 | V8: Guard-Bilanz je natürlichem Lauf | FA §9 V8; §14.6 Z.765 | 12.11./.179 | notwendig; GPT: hohe Priorität | „Hohe Priorität als reine Analyse.“ | **Gesamt: ungeklärt.** OP §2 lieferte eine erste Bilanz und Regel „Ursprünge zählen“; ein fester Prozess ist in meinen Quellen nicht belegt | – |
| 19 | V8: Ablehnungsvertrag (gemeinsame Ablehnungsfunktion mit Mindestinhalt) | FA §9 V8 Z.439 | 12.11./.179 | optional, beim Anfassen | „Eine gemeinsame Funktion statt 112 freier Formulierungen, schrittweise beim nächsten Anfassen.“ | **Gesamt: offen.** Teilaspekt: Spielerzeile `NOT ARRIVED` (.190) (Einschätzung) | nicht geprüft |
| 20 | V9: Wachstumsgrenze für `applyWorld` als Arbeitsregel | FA §9 V9 Z.450 | 12.11./.179 | Arbeitsregel, GO | „Keine Neuaufteilung. Eine Arbeitsregel: Neue Fachlogik kommt als reine Funktion in ein Fachmodul“ | **Gesamt: ungeklärt.** GA: `world.js` 4.008 Zeilen „Kopplungs-Hotspot“; Übernahme in Arbeitsweise nicht geprüft | – |
| 21 | Neuaufteilung `applyWorld`, WorldTxn, allgemeines Transaktions-/Identitätssystem | FA §10 Z.494 | 12.11./.179 | verworfen („unverändert lassen“) | „Keine Neuaufteilung von applyWorld, kein WorldTxn, kein allgemeines Transaktions- oder Identitätssystem.“ | **Gesamt: verworfen.** OP §8 „Nicht empfohlen“; GA C2 nur verhaltensneutrale Entflechtung (zurückgestellt) | – |
| 22 | Keine Budget- oder Prioritätserhöhung im Kontext | FA §10 Z.495 | 12.11./.179 | verworfen | „Keine Budget- oder Prioritätserhöhung im Kontext.“ | **Gesamt: verworfen.** P3 bestätigt indirekt (Budgetänderung bringt kaum etwas) | – |
| 23 | Engine-Shop (Fachplan Engine-Shops) als Antwort auf Preisreibung | FA §10 Z.483 | 12.11./.179 | nicht bewertet | „bleibt die grundsätzliche Antwort auf die Preisreibung; eigene Designentscheidung, hier nicht neu bewertet“ | **Gesamt: ungeklärt.** GB nennt „Engine-only-Board und -Handel“ als offenes Kanon-§9-Vorhaben (Nr. 129) | – |
| 24 | Sechs Arbeitsregeln (Engine entscheidet vorher, eine Tatsache ein Schreiber, kein neues positives Vokabular, zweiter Fix = Strukturfall, Guard-Bilanz, Patch nennt Entferntes) | FA §11 Z.503–505 | 12.11./.179 | Vorschläge zur Entscheidung | „ersetzen dort nichts und sind Vorschläge zur Entscheidung.“ | **Gesamt: ungeklärt.** GPT §14.6: Regel 5 „ist zu kategorisch“; OP §7 übernimmt 1–4, 6 mit Zusätzen | – |
| 25 | D3-Kontext: `relevant`-Teillieferung statt Whole-Section-Packer | FA §14.6; OP §8 Z.621 | 12.11./.179 | getrennte Option; Opus GO | „D3 Teillieferung \| GO \| getrennt“ | **Gesamt: ungeklärt** (außerhalb dieses Themenblocks nicht verfolgt) | nicht geprüft |

### 1.2 Opus-5.5-Gegenreview mit GPT-Nachreview (OP)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 26 | O1 (K-A): Ortsprüfung nur für ortsgebundene Meldungen; `fact`, `thread`, `person.named`, `quest.detail` ohne Szenenbindung | OP §3.9 Z.386; §7 K-A | 12.11./.179 | GO nach Kanonentscheidung; GPT §12.2: nicht pauschal | „O1 \| GO nach Kanonentscheidung K-A \| größter belegter Hebel, verkleinert bestehende Regeln“ | **Gesamt: verworfen.** O12 §0 „NO-GO, zurückgezogen“ (Nr. 42); Restidee als O1-B1 → V1C P4 / G3 | – |
| 27 | O2 (K-B): Teilbewegung innerhalb desselben Gebäudes ohne GO | OP §3.9 Z.387 | 12.11./.179 | eingeschränktes GO; GPT: nur mit Handlungsbezug | „O2 \| eingeschränktes GO (Gebäudegrenze) \| ersetzt eine abgeschaltete Sonderregel“ | **Gesamt: ersetzt** durch Kanon D3 (.190): nur eigenes Zimmer bei Schlaf/Rast | – |
| 28 | O3: Suche am Ziel beim GO vorab würfeln (Fallenmuster, statt „arrival pending“) | OP §3.8/§3.9 Z.388 | 12.11./.179 | weitere Daten nötig (optional O-1) | „O3, O4 \| weitere Daten nötig \| natürlicher Lauf auf .179“ | **Gesamt: offen.** In keiner späteren Quelle meines Blocks wieder aufgegriffen | nicht geprüft |
| 29 | O4: Mitgehen, wenn eine anwesende Person Arbeit/Begleitung anführt | OP §3.8/§3.9 Z.388 | 12.11./.179 | weitere Daten nötig | „O3, O4 \| weitere Daten nötig \| natürlicher Lauf auf .179“ | **Gesamt: verworfen/ersetzt.** GR Variante B → FPC C2 → Kanon D2 (.190) „Bedingtes Mitgehen gibt es nicht“; „Ich folge ihr zur Halle“ ist GO (Planner-Regel 7d) | – |
| 30 | K-E: Eröffnungslage (angreifend/wachsam/ahnungslos) von Engine-Begegnungen vor der Erzählung festlegen | OP §4.4/§4.5 Z.444; §7 K-E | 12.11./.179 | optional, weitere Daten nötig | „Eröffnungslage per Engine \| weitere Daten nötig“ | **Gesamt: offen.** GPT §12.5: „eigene, zunächst datengestützte Designfrage“; nicht wieder aufgegriffen | – |
| 31 | V1 mit Stammpersonal (Personal am Ziel gilt als anwesend) | OP §3.9 Z.384 | 12.11./.179 | weitere Daten nötig | „V1 mit Stammpersonal \| weitere Daten nötig“ | **Gesamt: verworfen (Einschätzung).** Mit der V1-Familie durch Nutzerentscheidung 29.11. „keine Vorabbuchung“ erledigt; DIS: Vorab-Platzhalter zurückgezogen | – |
| 32 | V1-total: Engine bucht jede Reise vorab | OP §3.9 Z.385 | 12.11./.179 | NO-GO | „V1-total \| NO-GO \| Neue Orte und Überlandreisen sind vorab nicht entscheidbar“ | **Gesamt: verworfen.** GR Variante D, Kanon D6 | – |
| 33 | Natürlicher Lauf auf .179 vor Paket A; Guard-Bilanz nach Ursprüngen (N1) | OP §8 N1; §10.3 E6 | 12.11./.179 | notwendig; GPT: Lauf zuerst | „neu: 8. Ablehnungen nach Ursprung zählen“ | **Gesamt: ungeklärt** (Läufe ab .180 belegt, ob die Bilanzmethode beibehalten wurde, nicht geprüft) | – |
| 34 | P1b: Zielkauf nach GO mit `provenNumber` | OP §5.3 Z.482 | 12.11./.179 | GO, notwendig | „GO, notwendig, unabhängig von V4“ | **Gesamt: offen.** wie Nr. 9 | `commands.js:1432/1472` nutzen `provenNumber` (direkter buy/sell); Zielkaufpfad nicht geprüft |
| 35 | P1f: größeres Ausgabebudget der ersten Planner-Antwort oder Reasoning-Grenze | OP §5.3; §12.4 Z.786 | 12.11./.179 | Opus GO; GPT: erst Messung | „P1f ist noch kein nachgewiesener Kostengewinn.“ | **Gesamt: teilweise/ersetzt.** .187: nur begrenzte Reparaturanweisung nach leerer `finish=length`-Antwort; .188-Review: „P1f nicht reflexhaft durch höhere Tokenlimits nachbessern“ | nicht geprüft |
| 36 | P1g: befehlsgenaue Planerhaltung (fehlerhafter Befehl entfällt mit Abhängigen, Rest bleibt) | OP §5.3; §12.4 Z.790 | 12.11./.179 | weitere Daten; GPT: noch kein GO | „noch kein GO für befehlsweise Teilannahme P1g“ | **Gesamt: offen.** V1C P3 betrifft nur Extractor-Deltas, nicht Planner (Einschätzung) | nicht geprüft |
| 37 | P1c / E3: Rabattsperre fällt nur bei geprüftem Betrag, sonst `clarify` | OP §5.3 Z.483; §10.3 E3 | 12.11./.179 | GO; offene Nutzerentscheidung E3 | „Die Rabattsperre fällt nur bei geprüftem Betrag: playerPrice verifiziert, gleich dem Gesamtpreis. Sonst clarify“ | **Gesamt: offen.** keine Nutzerentscheidung gefunden | `trade.js:124` unverändert (siehe Nr. 14) |
| 38 | K-C: Kanonsatz „unbelegte Planner-Zahl kann nur sperren“ | OP §7 K-C Z.557 | 12.11./.179 | GO | „Eine vom Planner genannte, nicht belegte Zahl kann nur sperren.“ | **Gesamt: offen.** Satz nicht in `02_DESIGN_KANON.md` gefunden (grep) | – |
| 39 | „Bedingung 3“ (keine andere Zahl in der Nachricht) als allgemeine Sperre | OP §5.3 Z.490 | 12.11./.179 | verworfen | „Bedingung 3 als allgemeine Sperre \| – \| NO-GO (blockiert Mengenwörter)“ | **Gesamt: verworfen.** | – |
| 40 | E5: V1 jetzt zurückstellen, Wiedervorlage nur mit Daten und Personalentscheidung | OP §10.3 Z.707 | 12.11./.179 | Nutzerentscheidung, Empfehlung ja | „V1 jetzt zurückstellen? \| ja; Wiedervorlage nur mit Daten aus N1“ | **Gesamt: verworfen** (29.11. endgültig, siehe Nr. 1) | – |
| 41 | Statt V5: Schalterbearbeiter vor der Erzählung benennen, wenn genau einer infrage kommt | OP §6 Z.516 | 12.11./.179 | weitere Daten | „könnte die Engine den Schalterbearbeiter vor der Erzählung benennen (U1), wenn genau ein bekannter Bearbeiter in Frage kommt“ | **Gesamt: ersetzt** durch V1C P8 (genau ein anwesender Gildenmitarbeiter erhält das Wissen), umgesetzt .252–.260 | – |

### 1.3 Fachplan O1/O2 (O12)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 42 | O1 in früherer Fassung (Typliste ohne Szenenbindung) | O12 §0 Z.22 | 12.11./.179 | verworfen, zurückgezogen | „O1 in meiner früheren Fassung (vier Meldungsarten ohne Szenenbindung, auch nach einer abgelehnten Ankunft) \| NO-GO, zurückgezogen.“ | **Gesamt: verworfen.** V1C P2 (Kaskade lockern) später erneut zurückgezogen | – |
| 43 | O1-C: Rettung nach abgelehnter Ankunft über Quellen-/Sprecherbindung | O12 §0 Z.23 | 12.11./.179 | verworfen | „O1-C Rettung von Meldungen nach einer abgelehnten Ankunft über eine Quellen- oder Sprecherbindung \| NO-GO.“ | **Gesamt: verworfen.** | – |
| 44 | O1-B1: Szene ortsneutraler Meldungen aus der Erzählreihenfolge ableiten (nur schlüssige Kette, vor Ankunft) | O12 §8 Z.363 | 12.11./.179 | eingeschränktes GO, erst nach natürlichem Lauf | „O1-B1 \| eingeschränktes GO \| deterministisch, kein neuer Zustand, keine Prüfung gelockert“ | **Gesamt: ersetzt (Einschätzung).** V1C P4 („ohne scene gehört ein Delta zum Ort des letzten … arrive“), `sceneIssues` als Reparaturgrund entfernt (.260); G3 Szenenzuordnung vor `arrive` (.270) | – |
| 45 | O1-B2: dieselbe Ableitung für alle ortsbezogenen Meldungsarten | O12 §8 Z.364 | 12.11./.179 | weitere Daten nötig | „O1-B2 \| weitere Daten nötig \| Personen und Objekte bei falscher seq am falschen Ort“ | **Gesamt: ungeklärt.** V1C P4 gilt allgemein für Deltas ohne `scene`; ob das O1-B2 vollständig entspricht, ist nicht belegt | – |
| 46 | O2-alt (alte Zimmerausnahme für Ruleset 2 reaktivieren) und O2-move (echte Bewegung ins gebuchte Zimmer) | O12 §8 Z.365 | 12.11./.179 | verworfen | „O2-alt / O2-move \| NO-GO \| kein Handlungsbezug bzw. neue Ablehnungen am Folgemorgen“ | **Gesamt: verworfen, aber Teilrückkehr (Einschätzung):** Kanon D3 (.190) lässt Alaric ohne GO „nur in das Zimmer, das er dort hat“ und nur bei Schlaf/Rast – eine enge Form von O2-move | `world.js:139/144` `lodgedHere`/`roomOfHere` nur für `rulesetOf(s) < 2` |
| 47 | O2-prompt: Ergebniszeile „das Zimmer gehört ihm, die Szene bleibt bei X“ | O12 §6.2 Z.262 | 12.11./.179 | möglich, nicht deterministisch | „möglich, aber nicht deterministisch. Ignoriert der Erzähler die Zeile, bleibt alles wie heute“ | **Gesamt: ungeklärt** (nicht weiterverfolgt) | – |
| 48 | O2-stay: gebuchtes Zimmer gilt als Teil des Gasthauses (Normalisierung `lodgingRoomScope`) | O12 §8; §9.4 Z.455 | 12.11./.179 | Opus eingeschr. GO; GPT: zurückstellen | „Standardmäßig zurückstellen, statt beiläufig eine neue Weltabstraktion einzuführen.“ | **Gesamt: ersetzt** durch Kanon D3 (.190) | kein `lodgingRoomScope`; `firewall.js:427` alte Ausnahme weiter vorhanden |
| 49 | Eigentliche Kaskadenursache: Planner erzeugt bei klarer Bewegung kein GO | O12 §7 Z.350 | 12.11./.179 | nicht Teil des Plans, erst zählen | „GO-Erkennung im Planner bei klarer Bewegung (rec6, rec224, rec830).“ | **Gesamt: zurückgestellt** als G1 (PH1, Nutzer 29.11.) | – |

### 1.4 Grundanalyse Ort/Reise/Umgebung (GR)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 50 | Variante 0: weiter mit gezielten Einzelkorrekturen | GR §7 Z.292 | 14.11./.189 | nur Überbrückung | „Urteil: nur als Überbrückung.“ | **Gesamt: verworfen** als Strategie | – |
| 51 | Variante A: Ortsbuch + Bewegungsplan als Fundament | GR §7 Z.294; §8.2 Z.438 | 14.11./.189 | empfohlen, ohne Kanonänderung | „Ortsbuch + Bewegungsplan (A) als Fundament, darauf Raumnetz für Living Dungeons (C) und Bewegungsarten (B)“ | **Gesamt: umgesetzt .190** in der FPA-A2-Form (Ortsbuch, Bewegungsnachweis) | `place_book.js`, `movement.js` vorhanden |
| 52 | A2-Ursprungsfassung: Ankunft gilt, „wenn sie dem Plan entspricht“ | GR §12 Z.545 | 14.11./.189 | korrigiert | „Autorisierung ist kein Ankunftsversprechen“ | **Gesamt: ersetzt** (Ankunft bleibt bestätigte Meldung, Kanon §2) | – |
| 53 | Variante B: Bewegungsarten `with` (bedingtes Mitgehen) und `part` (Teilbewegung zu Gegenüber) | GR §7; §12 Z.548 | 14.11./.189 | Designentscheidung; nach Selbstprüfung eingeschränkt | „Fragen bleiben Dialog; nur eine ausdrückliche Mitgehzusage, optional“ | **Gesamt: teilweise.** .190: Planner-Regel 7d; `with` verworfen (D2), `part` nur als enge D3 | – |
| 54 | Variante C: Raumnetz für Living Dungeons (Engine erzeugt Räume, Ausgänge, Ebenen) | GR §7; §12 Z.547 | 14.11./.189 | empfohlen, Netz beim Betreten (B6) | „Netz beim Betreten (B6: Hauptgang mit Seitenräumen)“ | **Gesamt: ersetzt** durch B5 lineare Abschnittsfolge (Kanon D1 = B5, .190) | – |
| 55 | Variante D: Engine bewegt immer vor der Erzählung | GR §7 Z.385 | 14.11./.189 | nicht empfohlen | „D löst nur, was A+C einfacher lösen; der größere Rest liegt außerhalb.“ | **Gesamt: verworfen** (Kanon D6, .190) | – |
| 56 | Variante E: vereinfachtes Ortsmodell, Innenräume nur erzählerisch | GR §7 Z.402 | 14.11./.189 | Reserve | „Als Reserve behalten, falls nach A+B die Innenräume weiter auffallen.“ | **Gesamt: zurückgestellt (Reserve).** FPC §8.8: „Abschaffen der Innenräume“ nicht umbauen | – |
| 57 | N1 Szenenkopf statt Korrektursatz | GR §7 Z.406 | 14.11./.189 | sofort, keine Kanonänderung | „N1 – Szenenkopf statt Korrektursatz.“ | **Gesamt: umgesetzt .190** (`WHERE / TRAVEL THIS TURN / NOT HERE`) | – |
| 58 | N2 Klartext „NOT ARRIVED“ für den Spieler | GR §7 Z.410 | 14.11./.189 | sofort | „N2 – Klartext für den Spieler.“ | **Gesamt: umgesetzt .190** | – |
| 59 | N3 einmalige automatische Neuerzeugung nach unautorisierter Ankunft | GR §7 Z.411; §10 D4 | 14.11./.189 | erst messen | „N3 – Einmalige Neuerzeugung vor dem nächsten Zug.“ | **Gesamt: verworfen.** BUILD_190 Z.28 „Automatische Neuerzeugung (D5): entfällt“; Kanon Z.93 | – |
| 60 | N4 Verlaufsmarkierung nur in der Promptkopie | GR §12 Z.551 | 14.11./.189 | neu (aus FPC) | „neu: N4 Verlaufsmarkierung im Modellrequest statt Neuerzeugung“ | **Gesamt: umgesetzt .190** | – |
| 61 | S0 Messwerkzeug „Ortsvorfälle“ | GR §9 Z.481 | 14.11./.189 | geplant | „Werkzeug wie model_budget_report: abgelehnte Ankünfte nach K1–K7“ | **Gesamt: umgesetzt .190** | `tools/location_report.mjs` vorhanden |
| 62 | Zielkennzahlen (Ortsanteil an Ablehnungen < 25 %, widersprüchlicher Ort < 3 %, Engine-Ablehnung autorisierter GO = 0, Reparaturen halbiert) | GR §9 Z.493 | 14.11./.189 | Ziele | „Ortsanteil an allen Ablehnungen \| 40–48 % \| unter 25 %“ | **Gesamt: ungeklärt.** PH1 misst andere Größen (z. B. 0 technische Ankunftsverluste seit .241); keine Gegenmessung zu diesen Zielen gefunden | – |
| 63 | Arbeitsregel: jede Stufe misst Nettozeilen; reine Zusatzschicht gilt nicht als fertig | GR §9 Z.500 | 14.11./.189 | Regel | „Jede Stufe misst Nettozeilen. Eine Stufe, die nur eine Schicht hinzufügt, ist nicht abgeschlossen.“ | **Gesamt: ungeklärt.** | – |

### 1.5 Fachpläne A, B, C (FPA, FPB, FPC)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 64 | A1: ein Auflöser, eine Referenzprüfung | FPA §0 Z.26 | 14.11./.189 | notwendig, allein zu schwach | „A1 Ein Auflöser, eine Referenzprüfung \| notwendig, aber allein zu schwach“ | **Gesamt: umgesetzt .190** (Teil von A2) | – |
| 65 | A3: vollständiger Bewegungsplan mit Weg, Hindernissen, Halten, Bedingungen | FPA §0 Z.28 | 14.11./.189 | nicht empfohlen | „nicht empfohlen: eine zweite Weltsimulation neben applyWorld“ | **Gesamt: verworfen.** | – |
| 66 | A4: Ortswahl statt Ortsbau, eine Ankunftsantwort je Schritt | FPA §0 Z.29; §6 | 14.11./.189 | empfohlen als zweite Stufe | „empfohlen als zweite Stufe“ | **Gesamt: zurückgestellt.** BUILD_190 Z.27 „nicht gleich sicher prüfbar“; LOCATION_ARCHITECTURE_190: „A4 is worth one model probe“; Kanon Z.94 „(A4) ist nicht umgesetzt (D4)“ | – |
| 67 | A5: Ankunft vor der Erzählung für bekannte Ziele (V1 erneut) | FPA §0 Z.30 | 14.11./.189 | nicht empfohlen | „A5 Ankunft vor der Erzählung für bekannte Ziele (V1) \| nicht empfohlen“ | **Gesamt: verworfen.** | – |
| 68 | Kanonwortlaut §2 präzisieren („bestätigte Ankunftsantwort des autorisierten Schritts“) | FPA §7 Z.421 | 14.11./.189 | offene Nutzerbestätigung | „Die Semantik bleibt gleich; die Präzisierung braucht trotzdem deine Bestätigung.“ | **Gesamt: zurückgestellt** (hängt an A4; Kanon §2 unverändert) | – |
| 69 | Rückfrage bei mehrdeutigem GO-Ziel statt neuem Ort | FPA §7 Z.422 | 14.11./.189 | offen, Messgröße | „Rückfrage bei mehrdeutigem GO-Ziel: passt zu §1“ | **Gesamt: umgesetzt .190** („Zwei Kandidaten führen zu einer Rückfrage“) | – |
| 70 | B1: heutiges dynamisches Dungeonsystem mit einer Topologieprüfung | FPB §0 Z.17 | 14.11./.189 | Rückfallweg | „B1 heutiges dynamisches System mit einer gemeinsamen Topologieprüfung \| Rückfallweg“ | **Gesamt: teilweise .190** (Stage 2 „A2 and B1“, Gefällregel) | – |
| 71 | B2: vollständig vorab erzeugtes Raumnetz | FPB §0 Z.18 | 14.11./.189 | nicht empfohlen | „B2 vollständig vorab erzeugtes Raumnetz \| nicht empfohlen“ | **Gesamt: verworfen.** | – |
| 72 | B3: inkrementell engine-erzeugtes Raumnetz (freie Form) | FPB §0 Z.19 | 14.11./.189 | Richtung ja, zu offen | „B3 inkrementell engine-erzeugtes Raumnetz \| richtige Richtung, in freier Form zu offen“ | **Gesamt: verworfen** (nicht gewählt) | – |
| 73 | B4: Hybrid mit festen Schlüsselknoten | FPB §0 Z.20 | 14.11./.189 | Teilgedanke übernommen | „Teilgedanke übernommen (Treppe am Ende der Spur), als eigene Variante unnötig“ | **Gesamt: umgesetzt (Teil) .190** – Kanon D1c: „Weg hinab liegt am Ende der Ebene“ | – |
| 74 | B5: Spur ohne Graph (lineare Abschnittsfolge) | FPB §0 Z.21 | 14.11./.189 | ernsthafte Alternative | „ernsthafte Alternative: entfernt am meisten, verliert Verzweigungen und alternative Wege“ | **Gesamt: umgesetzt .190** (Nutzerentscheidung D1 = B5) | – |
| 75 | B6: Hauptgang mit Seitenräumen (eigene Empfehlung) | FPB §0 Z.22 | 14.11./.189 | empfohlen | „B6 (eigene) Hauptgang mit Seitenräumen \| empfohlen“ | **Gesamt: verworfen** durch Nutzerentscheidung (Kanon D1a: „keine Seitenkammern … keine Schleifen“) | – |
| 76 | Designzahlen zu B6: Seitenkammer-Chance 25–35 % (⅓ verborgen), Treppe im mittleren Drittel, 1–2 ruhige Teile nach Hauptgang | FPB §5.5 Z.310 | 14.11./.189 | zu entscheiden | „Seitenkammer-Chance: Vorschlag 25–35 % je Hauptgangteil, ein Drittel davon verborgen.“ | **Gesamt: verworfen/ersetzt** (D1a keine Abzweige; D1c Ende der Ebene; D1d „Hinter der Spur kommt nichts“) | – |
| 77 | Raum-für-Raum-Navigation nur in echten Living Dungeons (Patch-7-Regel „zwei Räume = raumweise“ entfällt) | FPB §0 Z.24 | 14.11./.189 | eigene Bestätigung nötig | „Die Raum-für-Raum-Navigation gilt nur noch in echten Living Dungeons.“ | **Gesamt: umgesetzt .190** (Kanon D1b) | – |
| 78 | C1: streng explizite Reisen, besserer Plannervertrag, Rückmeldung | FPC §0 Z.16 | 14.11./.189 | empfohlen als Grundlage | „C1 Streng explizite Reisen, besserer Plannervertrag und klare Rückmeldung \| empfohlen als Grundlage“ | **Gesamt: umgesetzt .190** (Regel 7d, N2) | – |
| 79 | C2: bedingte NPC-Begleitung (ausdrückliche Mitgehzusage wird wirksam, wenn NPC aufbricht) | FPC §0 Z.17; §8.7 D2 | 14.11./.189 | nur eng, optional | „C2 Bedingte NPC-Begleitung \| nur eng“ | **Gesamt: verworfen.** Kanon Z.88 „Bedingtes Mitgehen gibt es nicht (D2)“ | – |
| 80 | C3-a: implizite Teilbewegung innerhalb derselben Stätte (Raum ↔ Halle, Zimmer) | FPC §0 Z.18 | 14.11./.189 | empfohlen (nur Stufe a) | „C3 Implizite Teilbewegung \| nur Stufe a“ | **Gesamt: ersetzt** durch engere D3 (.190; nur eigenes Zimmer bei Schlaf/Rast, „Bezahlen allein bewegt ihn nicht“) | – |
| 81 | C3-b/c: Teilbewegung zu Händlern, Gesuchtem oder Gegenübern im Ort | FPC §0 Z.18; §8.8 | 14.11./.189 | verworfen | „nicht zu Händlern, Gesuchtem oder Gegenübern im Ort“ | **Gesamt: verworfen.** Kanon Z.87: „Händler- oder Personensuche bewegen ihn nie“ | – |
| 82 | C4: vereinfachtes Bewegungsmodell – `within` geht in `go` auf, Rückweg über Route statt Wortlisten | FPC §0 Z.19 | 14.11./.189 | Teile übernehmen | „within geht in go auf; Rückweg über die Route“ | **Gesamt: teilweise.** Rückweg-Wortlisten entfernt (.190); BUILD_190 Z.30 „within: bleibt“ | `commands.js:814` `invalid local habitat scope` (within) vorhanden; `BACK_WAY`/`retreatGo` in `planner.js` nicht mehr gefunden |
| 83 | `lodgedHere`/`roomOfHere`-Altpfad durch eine C3-a-Bedingung ersetzen | FPC §5 Z.271 | 14.11./.189 | geplant | „lodgedHere, roomOfHere (world.js:121, firewall.js:411) \| C3-a als eine Bedingung“ | **Gesamt: offen/nicht umgesetzt** (Einschätzung, Code) | `world.js:139/144`, `firewall.js:427` weiterhin vorhanden |
| 84 | Altpfade nach Schattenmodi entfernen als Abnahmebedingung | FPC §6 Z.328 | 14.11./.189 | Pflicht | „Deshalb ist das Entfernen eine Abnahmebedingung, keine Option.“ | **Gesamt: ungeklärt.** | – |

### 1.6 Redesign-Audit, Neubewertung LLM-Spielleiter, Experimente-Archiv (RD, NB, AR)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 85 | Variante A: bestehendes P–N–X gezielt optimieren | RD §7 Z.228 | 16.11./.200 | nur kurzfristig sinnvoll | „Die Variante ist als kurzfristige Stabilisierung sinnvoll, als langfristige Zielentscheidung allein unzureichend.“ | **Gesamt: ersetzt (de facto gewählt).** AR 17.11.: `.200` bleibt Ausgangspunkt; V1C/GA: P/N/X bleibt | – |
| 86 | Variante B: hybride Engine mit Transaktionskoordinator, Journal, Veröffentlichungsschranke | RD §1 Z.9; §11 | 16.11./.200 | empfohlen | „Empfehlung: B – wesentliche Teile umbauen.“ | **Gesamt: verworfen** als Produktweg (AR: B/C1-Prototyp archiviert); Teile übernommen (Nr. 92) | – |
| 87 | Variante C1/C2: gemeinsamer Welt-/Narrationsvorschlag bzw. Weltentwurf vor Darstellung | RD §7 Z.260 | 16.11./.200 | ernsthafter Herausforderer | „C ist ein ernsthafter Herausforderer, kein erwiesenes besseres Gesamtprodukt.“ | **Gesamt: verworfen.** C1 archiviert (AR); GA §9: Narrator mit strukturierter Ausgabe „Nicht empfohlen“ | – |
| 88 | Narration erst zusammen mit bestätigten Weltfolgen veröffentlichen (gepufferte Veröffentlichung) | RD §1 Z.20 | 16.11./.200 | Zielbild | „Narration und bestätigte Weltfolgen werden als zusammengehöriges Ergebnis veröffentlicht.“ | **Gesamt: verworfen (Einschätzung).** Später Narrator-Streaming umgesetzt (GA: „Streaming wirkt“), also gegenteilige Richtung | `narrator_stream.js` vorhanden |
| 89 | Konservatives deterministisches Vor-Routing eindeutiger Aktionen ohne Planner | RD §5.4 Z.187 | 16.11./.200 | vorgeschlagen | „Konservatives deterministisches Vor-Routing \| Bekannte eindeutige Aktion spart Planner.“ | **Gesamt: teilweise.** Native Aktionen `#equip`/`#rest`, HUD-Aktionen (GA §7); Planner bleibt für Freitext (V1C V4 „nein“) | `native_actions.js` vorhanden |
| 90 | Kanonische Regelprojektion: Zahlen aus Engine-Content statt Card/Katalog | RD §5.4 Z.189 | 16.11./.200 | vorgeschlagen | „Kanonische Regelprojektion \| Werte aus Engine-Content und Schemas erzeugen“ | **Gesamt: ungeklärt.** | nicht geprüft |
| 91 | Alte Saves sichern/importieren statt Architekturveto | RD §9.3 Z.341 | 16.11./.200 | Hinweis | „Alte Saves sind ein Aufwand, kein Architekturveto.“ | **Gesamt: ersetzt.** 03 (Stand .276): keine versionsübergreifende Save-Pflicht vor ausdrücklicher Beta | – |
| 92 | Gemeinsame Requeststeuerung (Kapazitätseinheiten, Leases, Abort ≠ Remote-Ende) | RD §9.1 Z.316 | 16.11./.200 | Zielstruktur | „Alle Engine-/Narrator-/Board-/Forge-Aufrufe laufen durch denselben Zulassungspfad.“ | **Gesamt: teilweise** (Code) | `src/v4/request_control.js:1–5` Transport-Leases, `capacity = 4` |
| 93 | Dynamischer GM mit Engine-Werkzeugen (ein kreativer Verantwortlicher) | NB §3 Z.93; §10 Z.250 | 16.11./.200 | empfohlen; ändert frühere Präferenz B | „Damit ändere ich die frühere langfristige Präferenz B ausdrücklich.“ | **Gesamt: verworfen.** Alpha 1/2 archiviert (AR Z.36); P3: „Für die jetzige Priorität zu viel Migrations- und Validierungsaufwand.“; GA §9 „Nicht empfohlen“ | – |
| 94 | „Mechanik zuerst, dann GM“ | NB §3 Z.92 | 16.11./.200 | Alternative, nicht gewählt | „Mechanik zuerst, dann GM“ | **Gesamt: ungeklärt** (nicht gewählt; kein ausdrückliches Verwerfen) | – |
| 95 | Planner und Extractor entfallen als feste Pflichtphasen | NB §5 Z.138 | 16.11./.200 | Zielentscheidung | „Planner als Pflichtrequest für jede freie Eingabe (runtime.js:673–679) \| Entfällt als feste Phase.“ | **Gesamt: verworfen.** V1C §7 „V4 Planner abschaffen \| nein“; GA §11: drei getrennte Rollen bleiben | – |
| 96 | NPC-Agendensimulation E4/E5 | NB §5 Z.150 | 16.11./.200 | nicht erforderlich | „Eine E4/E5-Agendensimulation ist für diesen Architekturwechsel nicht erforderlich.“ | **Gesamt: zurückgestellt.** GB §8: „PULSE D und NPC E4/E5, bis natürliche Läufe Bedarf zeigen“ | – |
| 97 | ST-Hostdurchstich als architekturneutraler Veröffentlichungs-/Fortsetzungsadapter | NB §9 Z.227 | 16.11./.200 | ja, angepasst | „Ja, aber als architekturneutraler Veröffentlichungs-/Fortsetzungsadapter, nicht als nächster Ausbau der festen B-Pipeline.“ | **Gesamt: verworfen** (mit Experimenten archiviert) | – |
| 98 | Archivierung Hybrid B/C1 und dynamischer GM Alpha | AR Z.36 | 17.11./.200 | archiviert, nicht mergen | „Archiviert, nicht zu mergen: Hybrid B/C1 und dynamische GM Alpha samt Berichten“ | **Gesamt: verworfen** (Produktweg); Branch bleibt erhalten | – |
| 99 | Weiter nützliche Restideen aus B/C1: Providerleases, Transaktions-/Persistenzgrenzen, Recovery-Semantik, Requestaufwand auf Fixtures messen | AR Z.12 | 17.11./.200 | als Erkenntnis behalten | „Weiter nützlich: robuste Providerleases, Transaktions-/Persistenzgrenzen, Recovery-Semantik“ | **Gesamt: teilweise** (Leases in `request_control.js`; übrige nicht geprüft) | siehe Nr. 92 |
| 100 | Weiter nützliche Restideen aus GM-Alpha: Request-Receipts, dauerhafte Checkpoints, idempotentes Worldcommit, Schemafaktorisierung, Kontextprojektionen | AR Z.22 | 17.11./.200 | als Erkenntnis behalten | „Weiter nützlich: getrennte Request-Receipts und fachliche Abschlüsse“ | **Gesamt: ungeklärt** | `narrator_stream.js:1–2` trennt „transport receipt“ von regulärem Stop (Teilbefund) |

### 1.7 Performance und Tokenökonomie .203/.204 (P3, P3V, T7)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 101 | Rang 1a: natives Narrator-Streaming (Smooth Streaming aus) | P3 §1 Z.8; §9 | 19.11./.203 | zuerst prüfen | „Für einen früheren ersten Satz würde ich zuerst Narrator-Streaming im echten ST-Host mit kontrollierten Antwortpaketen prüfen.“ | **Gesamt: umgesetzt (vor .261).** Phase-1-Bericht .203 riet zunächst ab; GA §11: „Streaming. Ist umgesetzt und wirkt“ | `src/v4/narrator_stream.js` vorhanden; Presets weiter `stream_openai: false` |
| 102 | Rang 1b: Board-Reparatur nur für den fehlerhaften Slot | P3 §9 Z.217 | 19.11./.203 | priorisiert | „Board-Repair pro fehlerhaftem Slot, dann eigene Erstgenerierungsprobe.“ | **Gesamt: umgesetzt** (Build in meinen Quellen nicht genannt) | `guild.js:1098–1100` Einzelslot-Ersatz (`repair.slot`) |
| 103 | Rang 2: X-Prüfhilfe und kompakter Extractor-Output | P3 §9 Z.218 | 19.11./.203 | priorisiert | „X-Prüfhilfe und kompakter Output.“ | **Gesamt: teilweise.** Prüfwerkzeuge vorhanden; kompakter Output (X2) nicht übernommen, T7 Z.12: „Den normalen Extractorvertrag als Referenz behalten.“ | `tools/bench_extract*.mjs` vorhanden |
| 104 | Rang 3a: Card vor Lore (Preset-Reihenfolge) | P3 §9 Z.219; P3V §2 Z.26 | 19.11./.203 | Presetversuch; P3V: nur offline | „Als Offlineversuch ja, als vorweggenommener Produktpatch nein.“ | **Gesamt: teilweise.** Alternativpreset liegt bei; T7: ein anderes Preset „ohne neue Hypothese geringen Wert“ | `presets/Avereth Narrator V4 - Card before Lore.json` vorhanden |
| 105 | Rang 3b: Verkaufston aus P-/X-Markttext, Handelsdetails situativ | P3 §9 Z.220 | 19.11./.203 | priorisiert | „P-/X-Markttext und zustandsgebundene Regeln.“ | **Gesamt: umgesetzt .204** (Katalogkürzung; T7 Z.11) | – |
| 106 | Rang 4: Kontextauswahl für wiederholt verfehlte Fakten | P3 §9 Z.221 | 19.11./.203 | priorisiert | „Kontextauswahl für wiederholt verfehlte Fakten.“ | **Gesamt: ungeklärt.** | – |
| 107 | Pauschale Senkung des Enginebudgets (1.400 → 900) | P3 §1 Z.16 | 19.11./.203 | abgelehnt | „Eine pauschale Budgetkürzung hat hier das schlechtere Verhältnis von Nutzen zu Risiko.“ | **Gesamt: verworfen.** | – |
| 108 | Rang 5: Modellwechsel, gemeinsame Ausgabe, RAG oder großer Hostumbau | P3 §9 Z.222 | 19.11./.203 | nur bei verbleibendem Engpass | „Modellwechsel, gemeinsame Ausgabe, RAG oder großer Hostumbau.“ | **Gesamt: zurückgestellt**; gemeinsame Ausgabe später verworfen (GA D3) | – |
| 109 | Kleines, phasenspezifisches Modell für X oder P (z. B. Non-Thinking-Modell) | P3 §8 Z.200 | 19.11./.203 | später als Kontrollarm | „Als späteren X-Kontrollarm fest zugeordnetes Modell vor dynamischem Router prüfen.“ | **Gesamt: offen.** GA D1 „Planner auf ein kleineres Modell (A/B-Versuch)“ optional | – |
| 110 | X parallel starten, X auslassen, nächstes Kommando vorab buchen | P3 §8 Z.204 | 19.11./.203 | abgelehnt | „X braucht die fertige Narration.“ | **Gesamt: verworfen.** | – |
| 111 | Selbsthosting, Speculative Decoding, Batch, Prefill/Decode-Splitting | P3 §8 Z.206 | 19.11./.203 | nicht anwendbar | „Reale Techniken, beim heutigen ST-Custom-Pfad fehlt Avereth die Kontrolle über GPU, Cache-Affinität, Draftmodell und Compiler.“ | **Gesamt: verworfen** (für den ST-Pfad) | – |
| 112 | Semantischer Langzeitabruf oder LLM-Zusammenfassung | P3 §8 Z.205; P3V §10 | 19.11./.203 | erst Recall-Ausfall nachweisen | „Erst Trefferrate und Fehlabruf im vorhandenen Recall messen.“ | **Gesamt: zurückgestellt.** | – |
| 113 | Kleines Ausgabeschema / Tool Calling für P/X | P3 §8 Z.201 | 19.11./.203 | erst Capability-Fixture | „Zuerst echtes Capability- und Schemafixture im isolierten Host.“ | **Gesamt: offen.** | – |
| 114 | Character Description vollständig behalten | P3 §1 Z.8 | 19.11./.203 | Entscheidung | „Die große Character Description würde ich zunächst vollständig behalten.“ | **Gesamt: bestätigt** (T7: Streichung der Illustration niedrige Priorität) | – |
| 115 | Aufgabenverteilung Engine/Narrator/ST beibehalten | P3V §1 Z.11 | 19.11./.203 | Empfehlung | „Ich empfehle, die gegenwärtige Aufgabenverteilung für den nächsten Vergleich beizubehalten.“ | **Gesamt: bestätigt** (GA R1: keine Neuarchitektur) | – |
| 116 | Gemeinsame Narration + strukturierte Weltfolgen als längerfristige Alternative | P3V §10 Z.203 | 19.11./.203 | als Alternative beibehalten | „Als ernsthafte längerfristige Alternative beibehalten.“ | **Gesamt: verworfen.** GA §4.6/§9 „nicht empfohlen“; V1G: N+X in einem Call nur spätere Effizienzuntersuchung | – |
| 117 | Eigene laufende NPC- oder Weltsimulation (Offscreen-Entwicklung) | P3V §10 Z.204 | 19.11./.203 | erst bei Passivitätsnachweis | „Erst dann plausibel, wenn Tests zeigen, dass die Welt trotz gut gelieferter Interessen und offener Fäden regelmäßig passiv bleibt.“ | **Gesamt: zurückgestellt** (vgl. Nr. 96) | – |
| 118 | Stabile Ausgabestruktur vs. dynamisches Schema mit allen IDs als Enums | P3V §10 Z.199 | 19.11./.203 | erst testen | „Vor stark wechselnden Unterschemata testen.“ | **Gesamt: offen.** | – |
| 119 | Lokale Wartezeit / Langzeitkampagne im isolierten Host messen | P3V §11 Z.216; GA §13 Z.615 | 19.11./.203 | Priorität 2 | „Lokale Wartezeit und Langzeitkampagne“ | **Gesamt: offen.** GA: „Kein Langzeitlauf über 300 Nachrichten.“ | – |
| 120 | Leitentscheidung: vorhandenes Weltgeschehen besser spielbar machen statt mehr erzeugen | P3V §12 Z.225 | 19.11./.203 | Entscheidung | „Der erste Entwicklungsschritt sollte ein vorhandenes Weltgeschehen besser spielbar machen, nicht mehr Weltgeschehen erzeugen.“ | **Gesamt: ungeklärt** (als Leitsatz nicht weiter nachverfolgt) | – |
| 121 | T7: Prompt-/Kontextdoppelungen je Rolle offline zählen, je Vergleich genau eine Doppelung ersetzen | T7 Kopf Z.3 | ca. 21./22.11./.204 | späteres Forschungsvorhaben | „T7 ist ein späteres Forschungsvorhaben.“ | **Gesamt: zurückgestellt.** Keine Durchführung in meinen Quellen; GA D4 „Prompt-Kürzung ohne Widerspruchsbefund“ nicht empfohlen | – |
| 122 | Streichung der Registrierungsillustration in der Character Description | T7 Z.9 | .204 | niedrige Priorität | „Ihre isolierte Streichung hat niedrige Priorität.“ | **Gesamt: zurückgestellt.** | – |

### 1.8 Validierungsarchitektur .251 → .260 (V1C, V1G, V2A)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 123 | P1: eine Anwesenheitsregel (`enter` als einziger Meldeweg, `admitPresence` mit Zustandsgrenzen, kein Textbeleg) | V1C §0 Z.26; §6 P1 | 27.11./.251 | empfohlen | „Die neue Anwesenheitsregel braucht kein neues Feld und keinen Textbeleg.“ | **Gesamt: umgesetzt .252–.260** | `admitPresence` in `world.js` |
| 124 | Stand-1-Varianten: `seen`-Enum, `arrives`-Flag, Zitatprüfung, Entfernungsgate | V1C §0 Z.26 | 27.11./.251 | verworfen | „Das seen-Enum, das arrives-Flag und die Entfernungsprüfung aus Stand 1 entfallen.“ | **Gesamt: verworfen.** | – |
| 125 | GPT: kurzer Textbeleg bei unsicherer/neuer Ankunft | V1C R.3 Z.73 | 27.11./.251 | Claude: kein Textgate | „Beleg bei Anwesenheit \| „kurzer Beleg kann bei unsicherer oder neuer Ankunft hilfreich sein“ \| kein Textgate“ | **Gesamt: verworfen.** | – |
| 126 | P2: Ablehnungskaskade nach verweigerter Ankunft lockern | V1C §0 Z.27 | 27.11./.251 | zurückgezogen | „P2 (Kaskade lockern). Die Nachprüfung der Originale zeigt“ | **Gesamt: verworfen.** | – |
| 127 | GPT-Variante: P2 nach tatsächlicher Abhängigkeit einteilen | V1C R.3 Z.74 | 27.11./.251 | Claude: keine Änderung | „P2 nach Abhängigkeit \| „kleine, gut begründete Einteilung“ \| keine Änderung“ | **Gesamt: verworfen.** | – |
| 128 | P3: Teilübernahme gültiger Deltas; Reparatur nur bei offener gebuchter Spieleraktion | V1C §6 P3 Z.329 | 27.11./.251 | empfohlen | „Ein ungültiges Delta wird verworfen und protokolliert, die übrigen bleiben.“ | **Gesamt: umgesetzt .260.** V2A Z.263 dokumentiert spielerische Grenze: „Die frühere Zusatzreparatur lieferte in diesen Fällen eine bessere Welt.“ | – |
| 129 | P4: `arrive` als einzige Ankunftsquelle; `expected.go` entfällt; Szene nur bei Abweichung | V1C §6 P4 Z.337 | 27.11./.251 | empfohlen | „Das arrive-Delta ist die einzige Ankunftsmeldung.“ | **Gesamt: teilweise .260.** `met` und `sceneIssues` als allgemeiner Reparaturgrund entfernt; aber V2A Z.226: „GO verlangt regulär die Antwort auf die Zielerreichung.“ | – |
| 130 | P5-A: Planner-Ziel gegen Ortsbuch abgleichen statt Satz-Regex (`chosenKnownRoute`) | V1C §6 P5 Z.346 | 27.11./.251 | empfohlen | „Die Engine gleicht dieses Ziel mit den vorhandenen Mitteln ab“ | **Gesamt: umgesetzt .252–.260** (V2A Z.87: Reiseverberkennung entfernt, `knownRouteTarget`) | `known_routes.js`/`commands.js` importieren Zielabgleich |
| 131 | P5-B: widerspruchsfreier Narratorauftrag bei Zug ohne gebuchte Reise | V1C §6 P5 Z.354 | 27.11./.251 | empfohlen | „Empfehlung 1, Vertrag: den widersprüchlichen Auftrag in“ | **Gesamt: umgesetzt** (Code) | `turn.js:107` „NOTHING TO BOOK … no journey to another place was booked. He ends this reply at WHERE.“ |
| 132 | D4-Nutzerfrage: verfehlter Reisewunsch sichtbar am Ort statt erzählt-aber-nicht-gebucht | V1C §12 Z.493 | 27.11./.251 | Nutzerentscheidung nötig | „Nutzerentscheidung nötig: ob ein verfehlter Reisewunsch künftig sichtbar am Ort bleibt“ | **Gesamt: ungeklärt.** Faktisch durch P5-B-Satz umgesetzt (Einschätzung); ausdrückliche Nutzerentscheidung nicht gefunden | siehe Nr. 131 |
| 133 | P6: Agency-Guard einfrieren, kein `mode`-Feld, Sprachregeln erst nach T2-Messung entfernen | V1C §6 P6 Z.360 | 27.11./.251 | empfohlen | „Kein mode-Feld (Begründung R.3). Der Guard bleibt in .251-Form, eingefroren“ | **Gesamt: offen.** Guard fachlich beibehalten (V2A Z.87); Entscheidung hängt an Etappe F (Nr. 141) | – |
| 134 | GPT: strukturierter Agency-`mode` (do/ask/plan …) | V1C R.3 Z.72 | 27.11./.251 | Claude: nicht einführen | „Agency-mode \| bevorzugt, ohne Default do bei unklaren Antworten \| nicht einführen“ | **Gesamt: verworfen** (nicht in Auftrag .252 aufgenommen) | – |
| 135 | P7: Party-Rückübersetzung aus X entfernen (`accept`/`follow`/`wait`/`coordinate`), NPC-Angebote behalten; Ausnahme für Antwort auf taktische Bitte | V1C §6 P7; V2A Z.28, Z.34 | 27.11./.251 | Nutzer: vollständig zurückgestellt | „Der Nutzer hat P7 nach Prüfung durch GPT und Claude für dieses Paket vollständig zurückgestellt.“ | **Gesamt: zurückgestellt.** GA §12/GB §8: „Party P7“ erst nach natürlicher E-Kampagne bzw. mit `world.js`-Entflechtung | – |
| 136 | P8: Desk-Zeuge ohne Grammatik (genau ein Mitarbeiter → er; mehrere → `handled_by`) | V1C §6 P8 Z.374 | 27.11./.251 | empfohlen | „Nur die Sprachprüfung entfällt.“ | **Gesamt: umgesetzt .260** | – |
| 137 | P9a: Suchbereich von `currency_quote` auf ganze Antwort | V1C §12 Z.495 | 27.11./.251 | empfohlen | „P9a über vorhandenes currency_quote mit erweitertem Suchbereich.“ | **Gesamt: umgesetzt .260** (V2A Z.34 Auftrag; Martin M11 grün) | – |
| 138 | P9b: nur `price_cp` und HUD-Karte als Preisbindung | V1C §6 P9 Z.380 | 27.11./.251 | Kanonfrage, vorerst nicht ändern | „P9b (nur price_cp und HUD-Karte als Bindung): weiterhin eine Kanonfrage. Ich empfehle, sie vorerst nicht zu ändern.“ | **Gesamt: zurückgestellt.** | – |
| 139 | P10: Rückmeldungen nur bei verbleibender relevanter Abweichung, aus Zustand abgeleitet | V1C §6 P10 Z.384 | 27.11./.251 | empfohlen (Etappe A) | „Die vorhandenen corrections werden aus dem bestätigten Zustand abgeleitet und auf drei Fälle konzentriert“ | **Gesamt: ungeklärt.** V2A-Teilstand .252: „P10 stehen noch aus“; Endabnahme .260 nennt P10 nicht | nicht geprüft |
| 140 | Nicht empfohlen: Fuzzy-Matching, Key-Value statt JSON, Vertrauen in erzählte Ankünfte, weitere Verbwörter, Standardanwesenheit von Ladeninhabern, neue Pflichtfelder, Zusatzaufrufe zur Validierung | V1C §6 Z.388 | 27.11./.251 | verworfen | „Fuzzy-Matching für IDs, Beträge und Ziele. Key-Value statt JSON.“ | **Gesamt: verworfen.** | – |
| 141 | Etappe F: T2-Modellmessung je Route; danach Entscheidung zu P6 und zu eingefrorenen Phrasenauslösern (`explicitJourneyClause`, Zimmerregel .247) | V1C R.4 Z.85; §11; V2A Z.281 | 27.11./.251–.260 | nach Freigabe; nicht ausgeführt | „Etappe F und kostenpflichtige Modellabnahme: nicht ausgeführt, Providerkosten 0 USD.“ | **Gesamt: offen.** | – |
| 142 | V2: Narrator und Extractor in einem Call | V1C §7 Z.398; V1G §2 | 27.11./.251 | später als Experiment | „V2 Narrator + Extractor in einem Call \| später als Experiment, nach V1“ | **Gesamt: verworfen.** GA §4.6/§10 D3 „nicht empfohlen“ | – |
| 143 | V3: deterministische NPC-Tagesabläufe | V1C §7 Z.399 | 27.11./.251 | nein | „V3 deterministische NPC-Tagesabläufe \| nein (Kanon § 10)“ | **Gesamt: verworfen.** | – |
| 144 | V4: Planner abschaffen, Narrator entscheidet | V1C §7 Z.400 | 27.11./.251 | nein | „V4 Planner abschaffen \| nein (Spielerhoheit, .208)“ | **Gesamt: verworfen.** | – |
| 145 | Altpfade (`cPath`, Ruleset-Zweige) später separat nach T3 | V1C §13 Z.507 | 27.11./.251 | zurückgestellt | „Altpfade (cPath 80, Ruleset-Zweige 42 in world.js): später separat und erst nach T3.“ | **Gesamt: zurückgestellt** (vgl. Nr. 16, 153) | `world.js` 80× `cPath` |
| 146 | Divergenzmonitor nur als Testdiagnose | V1C §13 Z.508 | 27.11./.251 | Empfehlung | „Divergenzmonitor nur als Testdiagnose, nicht als produktives Gate.“ | **Gesamt: ungeklärt.** | – |
| 147 | `narratedEvent`/`forcedRelocation` (Kapitulation, Reisezeit, Gildenfiliale …) später eigens prüfen | V1C R.4 Z.85 | 27.11./.251 | zurückgestellt | „Das sind seltene, teils mechanische Fälle, die einen eigenen späteren Blick verdienen“ | **Gesamt: zurückgestellt.** | nicht geprüft |

### 1.9 Gesamtarchitektur, Effizienz und Beta-Reife .261 (GA, GB)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 148 | A1: Usertest 17 als natürlicher Nachweis von Claim + State | GA §10 Z.544 | 27.11./.261 | A (vor weiterer Entwicklung) | „Usertest 17 mit .261: X pro Zug, Ablehnungsgründe und gezielt eine Wildnisbegegnung messen“ | **Gesamt: umgesetzt (verschoben).** GB: blockiert nichts mehr; User17 lief auf .263 (PH1, .264-Abnahme) | – |
| 149 | A2: modernes Replay-Korpus, Baseline „beobachtet“, altes Korpus als Zweitschicht | GA §10 Z.545 | 27.11./.261 | A | „Neues Replay-Korpus und neue Baseline aus .24x–.26x-Originalen; altes Korpus als Zweitschicht“ | **Gesamt: umgesetzt .262** (298 Fälle) | – |
| 150 | Manifestklassen `fachlich_bestätigt` / `beobachtet` / `bekannter_fehler_akzeptiert` | GB §4 Z.269 | 28.11./.261 | empfohlen | „Manifestklassen für jede bekannte Abweichung oder Auffälligkeit“ | **Gesamt: teilweise (Einschätzung).** .262: „eigene Ausgabe für geänderte bekannte Fehler“; volle Klassenstruktur nicht geprüft | nicht geprüft |
| 151 | Invarianten-Prüfer (Geld, Besitz, XP, Orte, Party, Quest, Spielerhoheit) über alle Korpora | GB §4 Z.275 | 28.11./.261 | empfohlen | „Invarianten-Prüfer über alle Korpora und synthetischen Fälle“ | **Gesamt: teilweise.** .262: „Ergänzte Testprüfung für Geldbelege, Träger und Queststatus“; Orte/Party/Spielerhoheit nicht belegt | nicht geprüft |
| 152 | Rangneutrale Parametrisierung aller F-Festlegungen (F byte-gleich) | GB §8 Z.363/369 | 28.11./.261 | empfohlen (Variante 3) | „Codex-Großauftrag „.262 · Rangfähiges Fundament und modernes Regressionsnetz“.“ | **Gesamt: umgesetzt .262** | – |
| 153 | B2: Altpfad-Rückbau (Ruleset 1, Pfad A, V3-Kampagnen) | GA §10; GB §5 Z.301 | 27./28.11./.261 | herabgestuft | „Meine frühere Einstufung „B, parallel“ korrigiere ich auf „C, in Etappen beim Arbeiten an betroffenen Modulen“.“ | **Gesamt: zurückgestellt** | siehe Nr. 16 |
| 154 | C1: Chatspeicher-Diät (37 % Swipe-Kopien, 13 % `display_text`) | GA §10 Z.549; GB §8 Z.412 | 27./28.11./.261 | zurückgestellt bis belegtem Engpass | „Chatspeicher-Diät und Fold-Cache bis zu einem belegten Engpass.“ | **Gesamt: zurückgestellt.** | – |
| 155 | C2: Entflechtung `world.js` entlang vorhandener Module | GA §10 Z.550 | 27.11./.261 | C (vor/während Beta) | „Entflechtung world.js entlang vorhandener Module, verhaltensneutral“ | **Gesamt: zurückgestellt** (GB: bis Party P7 oder größere Bewegungsarbeiten) | `world.js` weiterhin Hotspot (nicht vermessen) |
| 156 | C4: historische Replay-Manifeste archivieren (nicht löschen) | GA §10 Z.552 | 27.11./.261 | C | „Historische Replay-Manifeste archivieren (nicht löschen)“ | **Gesamt: offen.** | nicht geprüft |
| 157 | C5: `creature.new` – `population`/`life_stage` nullable vs. Pflicht klären | GA §10 Z.553 | 27.11./.261 | nur bei Verlusten | „creature.new: nullable plus Pflicht klären, nur falls A1 dort Verluste zeigt“ | **Gesamt: verworfen/erledigt.** GB Z.28: „creature.new scheiterte in natürlichem Spiel nie an population/life_stage (0 von 127, D).“ | – |
| 158 | D1: Planner auf kleineres Modell (A/B) | GA §10 Z.554 | 27.11./.261 | D, optional | „Planner auf ein kleineres Modell (A/B-Versuch)“ | **Gesamt: offen.** | – |
| 159 | D2: Fold-Präfix-Cache / Event-Snapshots | GA §10 Z.555 | 27.11./.261 | D, nicht nötig (10 ms) | „D2 \| Fold-Präfix-Cache“ | **Gesamt: zurückgestellt** (GB: bis belegtem Engpass) | – |
| 160 | D3: Rollen zusammenlegen (Narrator gibt Deltas selbst aus u. a.) | GA §4.6; §10 Z.556 | 27.11./.261 | nicht empfohlen | „Rollen zusammenlegen“ | **Gesamt: verworfen.** | – |
| 161 | D4: Prompt-Kürzung ohne Widerspruchsbefund | GA §10 Z.557 | 27.11./.261 | nicht empfohlen | „Prompt-Kürzung ohne Widerspruchsbefund“ | **Gesamt: verworfen.** GB R4/§1: ob größere Kürzungen die Modellqualität verbessern, bleibt nur per A/B offen | – |
| 162 | D5: neue Gesamtarchitektur | GA §10 Z.558 | 27.11./.261 | nicht empfohlen | „Neue Gesamtarchitektur“ | **Gesamt: verworfen.** | – |
| 163 | Zustand als Datenbank statt Event-Sourcing im Chat | GA §9 Z.531 | 27.11./.261 | nicht empfohlen | „ST-Swipe, -Edit und -Regenerate sind dann eine zweite Wahrheit.“ | **Gesamt: verworfen.** | – |
| 164 | Eigenständige Anwendung statt ST-Erweiterung | GA §9 Z.532 | 27.11./.261 | später allenfalls | „Später allenfalls, wenn ST-Grenzen (Chatgröße, UI) real stören.“ | **Gesamt: zurückgestellt.** | – |
| 165 | Narrator-Endwiederholung „FINAL SANDBOX CHECK“ nur nach A/B ändern | GA §11 Z.576 | 27.11./.261 | bewusst nicht optimieren | „Narrator-Vertrag einschließlich der Endwiederholung FINAL SANDBOX CHECK.“ | **Gesamt: zurückgestellt** (Änderung nur mit A/B) | – |
| 166 | B3: natürlicher Kurzlauf als Etappenabschluss bei Prompt-/Extractor-Änderung (Prozessregel) | GA §10 Z.548; GB R11 | 27./28.11./.261 | B; GB: Live-Runner genügt | „Natürlicher Kurzlauf als Etappenabschluss bei Prompt- oder Extractor-Änderung (Prozessregel)“ | **Gesamt: ungeklärt** (Aufnahme in Arbeitsweise nicht geprüft; .262/.263 hatten natürliche Serien) | – |
| 167 | Weitere planner-freie native HUD-Aktionen (Board ansehen, Inventar sortieren), Filter/Gruppierung | GA §7 Z.466 | 27.11./.261 | Komfortpotenzial (C3) | „Häufige reine Engine-Aktionen könnten ohne Planner auskommen“ | **Gesamt: ungeklärt** (UI-Ausbau E0–E10 bis .275 liegt außerhalb dieses Blocks) | – |
| 168 | Synthetischer Skalierungstest; Katalog wächst ungedeckelt mit Inventar/Orten – keine Kappung ohne Entscheidung | GB §3.4; §8 Z.377 | 28.11./.261 | Befund an GPT | „Keine Kappung ohne Entscheidung.“ | **Gesamt: offen** (Werkzeug .262 vorhanden; Kappungsentscheidung nicht gefunden) | – |
| 169 | Fachplan „X-Antwortlänge und Reasoning“ als A/B-Design | GB §8 Z.397 | 28.11./.261 | optional | „Optional: ein Fachplan „X-Antwortlänge und Reasoning“ als A/B-Versuchsdesign“ | **Gesamt: offen.** | – |
| 170 | Lieferung und Eskorte (ruhend) für die Beta reaktivieren | GB §8 Z.404; ESG §7.3 Z.343 | 28.11./.261 | Nutzerentscheidung | „Ob Lieferung und Eskorte (ruhend) für die Beta wieder aktiviert werden sollen.“ | **Gesamt: zurückgestellt.** .263-Abnahme §13: „neue Formate für Liefer-/Eskortaufträge“ außerhalb des Pakets | – |
| 171 | HUD Quick Actions, Engine-only-Board und -Handel | GB §8 Z.403 | 28.11./.261 | Nutzerentscheidung (Kanon §9 offene Vorhaben) | „etwa Quick Actions oder Engine-only-Board und -Handel, die laut Kanon §9 eigene offene Vorhaben sind“ | **Gesamt: offen** (UI .275 nicht geprüft) | – |
| 172 | Zurückgestellt: D–S-Klassen und -Skills, Domains, Passive-Kapazität B+ | GB §8 Z.414 | 28.11./.261 | zurückgestellt | „D–S-Klassen und -Skills, Domains, Passive-Kapazität B+.“ | **Gesamt: zurückgestellt** (EF Z.33; .263-Abnahme §13 „höhere Passive-Budgets“) | – |
| 173 | Zurückgestellt: PULSE D und NPC E4/E5 | GB §8 Z.415 | 28.11./.261 | zurückgestellt | „PULSE D und NPC E4/E5, bis natürliche Läufe Bedarf zeigen.“ | **Gesamt: zurückgestellt.** | – |

### 1.10 Progression E–S (ESC, ESG, EV, EF, EG)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 174 | Weltmodell: E ohne E-Großzonen; Gefahr örtlich, persistent, höhere Ränge selten und konkret | ESC §0 Z.71; §10.1 | 28.11./.261 | Empfehlung, zu entscheiden | „E wird ohne E-Großzonen eingeführt.“ | **Gesamt: umgesetzt .263** (EF „Geografie, Personen und Begegnungen“) | nicht geprüft |
| 175 | GPT-Alternative: ein einheitlicher Rang je großem Gebiet | ESG §8.6 Z.429 | 28.11./.261 | Alternative mit Hauptproblem | „Ein einheitlicher Rang je großem Gebiet \| leicht zu erklären und zu erzeugen“ | **Gesamt: verworfen** (nicht gewählt; Nachteil „künstliche Progressionskarte“) | – |
| 176 | GPT-Alternative: völlig freies LLM ohne Gefahr-/Populationsanker | ESG §8.6 Z.430 | 28.11./.261 | Alternative mit Hauptproblem | „Völlig freies LLM ohne Gefahr-/Populationsanker“ | **Gesamt: verworfen** (nicht gewählt) | – |
| 177 | XP-Rangabstand V0 (−1 Rang × 0,5) beibehalten | ESC §4.2; EF Z.13 | 28.11./.263 | Empfehlung → Entscheidung | „E erhält für F-Gegner den bisherigen 50-%-Satz.“ | **Gesamt: umgesetzt .263** | – |
| 178 | XP-Variante V1 weich (× 0,75) als Rückfallebene | ESC §4.2 Z.273 | 28.11./.261 | Rückfallebene | „V1 ist die Rückfallebene, falls natürliches E-Spiel zähes Grinding zeigt.“ | **Gesamt: zurückgestellt** (Rückfall, nicht aktiviert) | – |
| 179 | XP-Variante V2 Levelabstand statt Rangabstand | ESC §4.2 Z.274 | 28.11./.261 | nicht empfohlen | „Ich empfehle sie nicht.“ | **Gesamt: verworfen.** | – |
| 180 | Keine pauschale XP-Erhöhung oder -Senkung | ESG §1.3 Z.103 | 28.11./.261 | GPT-Bewertung | „Vorläufig keine neue pauschale XP-Erhöhung oder -Senkung.“ | **Gesamt: umgesetzt .263** (EF: XP×5, Schwelle 100 × Level gelten weiter) | – |
| 181 | E-Waffe G1 = F + 4 (10/14/18/22/26) | ESC §7.2 Z.369; §13 | 28.11./.261 | Empfehlung | „E-Waffe = F + 4, also eine Qualitätsstufe“ | **Gesamt: ersetzt** durch F × 1,4 (EV Z.38) → .263: 8/14/20/25/31 | – |
| 182 | Rüstungs-Rangfaktor 0,4 statt 0,75 (G2) | ESC §7.2 Z.370 | 28.11./.261 | nicht empfohlen | „Rangfaktor Rüstung 0,4 statt 0,75“ | **Gesamt: verworfen.** EF: Rüstungen/Schilde behalten ihre Profile | – |
| 183 | Preisformel mit Qualitätsfaktor (E: 196/315/539/910 cp); E-Handelspreistabelle | ESC §7.3 Z.397 | 28.11./.261 | Nutzerentscheidung | „Eine E-Handelspreistabelle (weapon_prices.E, Schlüssel ab .262) ist eine Nutzerentscheidung.“ | **Gesamt: ersetzt** durch .263-Richtpreise 120/200/350/650/1.200 cp (EF-Tabelle) | – |
| 184 | Ortsbeispiele Startstädte: Ashbridge-Grenzterritorium E18–21, Garnison mit E/D-Ausbildern; Alderwatch Tempelaufträge; Glassmere Akademie-Galerien | ESC §10.6, §13 Z.671 | 28.11./.261 | Kanonentscheidung | „Ashbridge-Grenzterritorium, Akademie-Galerien Glassmere, Tempelaufträge Alderwatch \| lore.json (falls übernommen) \| Kanonentscheidung“ | **Gesamt: ungeklärt.** EF: „Der Einstieg kann in verschiedenen Siedlungen organisch entstehen“; keine Übernahme konkreter Orte in meinen Quellen | nicht geprüft |
| 185 | E-Etage in Glassmeres Akademie-Galerien | ESC §10.6 Z.537 | 28.11./.261 | neue Contententscheidung | „Der Kanon kennt sie bereits; eine E-Etage wäre dort glaubwürdig, aber eine neue Contententscheidung.“ | **Gesamt: offen.** | nicht geprüft |
| 186 | Ashbridge als erste E-Unternehmung | ESC §14 Z.690; EV §0 Z.62 | 28.11./.261–.262 | Vorschlag → Testfall | „Ashbridge soll Testfall sein, kein Pflichtweg.“ | **Gesamt: ersetzt** (Testfall statt Pflichtweg; .263 organischer Einstieg) | – |
| 187 | E-Begleiter: E-Abenteurer und -Söldner in Städten mit E-Infrastruktur | ESC §11 Z.621 | 28.11./.261 | Empfehlung | „E-Abenteurer und -Söldner treten in Städten mit E-Infrastruktur auf“ | **Gesamt: teilweise** (Code) | `npc_templates.json:91` `experienced_adventurer` Level 15–29 |
| 188 | Begleiterwachstum bei geteilten Kampf-XP messen | ESC §11 Z.625 | 28.11./.261 | offen | „Wie schnell steigen Begleiter-Level mit, wenn sie nur geteilte Kampf-XP erhalten?“ | **Gesamt: offen.** | – |
| 189 | HUD: bekannte Gefahr im Freien, Vorher/Nachher beim Ausrüsten/Handel | ESC §12; EV §0 Z.61 | 28.11./.261–.262 | fehlt, empfohlen | „Ausrüstungsvergleich und Gefahrenanzeige im Freien fehlen.“ | **Gesamt: umgesetzt .263** (.263-Abnahme §11: Gebietsspanne in Weltübersicht; Itemdetails/Ausrüsten zeigen Werte) | – |
| 190 | HUD: gruppiertes Inventar | ESC §12 Z.638 | 28.11./.261 | empfohlen | „Gruppiertes Inventar bei wachsendem Besitz.“ | **Gesamt: ungeklärt** (.263 nennt es nicht; UI .275 nicht geprüft) | – |
| 191 | HUD: einmaliger Rangaufstieg-Hinweis (F-Gegner nur halbe XP; Verträge als Alternative) | ESC §12 Z.640 | 28.11./.261 | empfohlen | „Rangaufstieg-Hinweis: Bei Machtrang E zeigt das HUD einmal, dass F-Gegner jetzt halbe XP geben“ | **Gesamt: teilweise.** .263: Hinweis auf möglichen Gildenschritt; Halbe-XP-Hinweis nicht belegt | – |
| 192 | Vor D zu entscheiden: Materialfaktor/Ausrüstungswertwachstum, D-Waffenregel, obere Bandhälften in Dungeons | ESC §14 Z.719–721 | 28.11./.261 | vor D, nicht vor E | „Materialfaktor und Ausrüstungswertwachstum (Abschnitt 8).“ | **Gesamt: zurückgestellt** (D+ Forschung) | – |
| 193 | Wirtschaftsdrift ab B/A (Material × 3 je Rang vs. Ausrüstung ≈ quadratisch) | ESC §0 Z.62 | 28.11./.261 | vor D entscheiden | „Für E ist das unkritisch, vor D muss es entschieden werden.“ | **Gesamt: zurückgestellt.** EV/EF: Richtung „etwa 2,5 für wirtschaftliche Werte bis B“ nur als Orientierung | – |
| 194 | GPT „noch nicht nötig“: sieben Rangregionen/Atlas, generative Affix-/Crafting-Großarchitektur, globale Handels-/Währungssimulation | ESG §12 Z.548/553/554 | 28.11./.261 | noch nicht nötig | „generative Affix-/Crafting-Großarchitektur“ | **Gesamt: zurückgestellt.** | – |
| 195 | Skill-Rang S-B: Rang = Grundkraft + stärkere Zusatzwirkungen über `effect_scale` | EV §5.2 Z.300 | 28.11./.262 | empfohlen (mit S-C, S-D) | „S-B Rang = Grundkraft + Wirkungsstärke“ | **Gesamt: offen.** In EF (.263) nicht erwähnt | `skills.js:61–64`, `skill_composer.js:196`: `effect_scale` nur für Heal/Barrier → S-B nicht umgesetzt |
| 196 | Skill-Rang S-C: bewusste Rang-Evolution gemeisterter Techniken | EV §5.2 Z.301 | 28.11./.262 | empfohlen | „S-C bewusste Rang-Evolution“ | **Gesamt: umgesetzt .263** (EF; EG „E/C2/P5/0 PP … belegt“) | – |
| 197 | Skill-Rang S-D: STA-schonendes Kostenband | EF Z.27 | 28.11./.263 | entschieden | „F-Kostenbänder gelten für STA bei gleicher Complexity weiter, MP verwendet das E-Band.“ | **Gesamt: umgesetzt .263** | – |
| 198 | Alternative zu S-D: STA-Vorrat ab E über `class_growth`-Pool | EV §5.2 Z.302 | 28.11./.262 | Alternative | „Alternative: STA-Vorrat ab E über class_growth-Pool.“ | **Gesamt: verworfen** (nicht gewählt; EF: „Der menschliche STA-Grundvorrat bleibt 100.“) | – |
| 199 | O1: offensiver E-Klassenbonus verdoppelt (+8/+12 ATK/MATK) | EV §6 Z.327; EF Z.31 | 28.11./.262–.263 | empfohlen → entschieden | „Neue offensive E-Klassenmerkmale verwenden O1 mit +8 bei Normal und +12 bei Rare“ | **Gesamt: umgesetzt .263** | – |
| 200 | Rare Defense entschärfen (dritte Wirkung auf Ressourcenpool statt HP, oder Resistenz 12 %) | EV §6 Z.343; §12 Z.490 | 28.11./.262 | offen; Empfehlung lassen, beobachten | „Rare Defense \| lassen / Pool statt HP / Resistenz 12 % \| lassen, beobachten“ | **Gesamt: offen** (Beobachtung) | – |
| 201 | Passive-Rang = Kalibrierungsstufe aus Erwerbsgrundlage, keine Auto-Hochstufung | EV §6 Z.350 | 28.11./.262 | empfohlen | „Ein auf L16 durch F-Belege erworbenes Passiv bleibt F.“ | **Gesamt: teilweise.** EF Z.31: „Bestehende Passive erhalten keine automatische Rangentwicklung.“; Erwerbsgrundlage als Rangquelle nicht ausdrücklich bestätigt | nicht geprüft |
| 202 | Passive-Kapazität B+ später | EV §11 Z.475 | 28.11./.262 | später | „Kapazität B+ später“ | **Gesamt: zurückgestellt.** | – |
| 203 | Proven-Vergütung bis 800 cp (statt ≤ 600) | EV §12 Z.494 | 28.11./.262 | empfohlen | „Proven-Vergütung \| ≤ 600 / bis 800 \| bis 800“ | **Gesamt: umgesetzt .263** (EF: L26–29 550–800 cp) | – |
| 204 | Gemeinsamer Wirtschaftsfaktor ≈ × 2,5 je Rang (Vergütung, Material, Preis) | EV §11 Z.472 | 28.11./.262 | Richtung D–S | „gemeinsamer Wirtschaftsfaktor ≈ ×2,5 je Rang für Vergütung, Material, Preis“ | **Gesamt: offen** (EF: „Orientierung“) | – |
| 205 | D–S-Waffen geometrisch × 1,4 je Rang | EV §11 Z.470 | 28.11./.262 | Richtung | „×1,4 je Rang (geometrisch)“ | **Gesamt: offen** (EF: „etwa 1,4 für spätere Waffenstufen … Orientierung“) | – |
| 206 | Bekanntes höherstufiges Einzelwesen an einer Population | EV §8 Z.386 | 28.11./.262 | optional | „optional an einer Population: ein bekanntes Einzelwesen mit eigenem Level und Typ (wie ein Dungeon-Slot)“ | **Gesamt: umgesetzt .263** (EF Z.9: außergewöhnliches Individuum mit F-Population) | nicht geprüft |
| 207 | NPC-Rang über erweiterte Vorlagenbänder und/oder etabliertes Personenlevel (Override) | EV §8 Z.389; §12 Z.493 | 28.11./.262 | empfohlen „beides“ | „NPC-Rang \| Vorlagenbänder / Override / beides \| beides“ | **Gesamt: teilweise** (Vorlagenband belegt; Override nicht geprüft) | `npc_templates.json:91` `experienced_adventurer` 15–29 |
| 208 | Skill-Rang und O1 nur bei Nutzerfreigabe, sonst zweites Paket | EV §13 Z.518 | 28.11./.262 | Nutzerentscheidung | „Skill-Rang S-B/S-C/S-D und O1, nur wenn der Nutzer sie freigibt; sonst als zweites Paket.“ | **Gesamt: teilweise** (S-C, S-D, O1 in .263; S-B siehe Nr. 195) | – |
| 209 | Rangzuordnung pro Weltobjekt statt globaler Schalter (`market_rank`, `composer.entry_rank`, `passive_design.rank`) | ESC §14 Z.685 | 28.11./.261 | zuerst zu entscheiden | „Rangzuordnung statt globaler Schalter (10.8):“ | **Gesamt: umgesetzt .263** (EF: Rangquellen objektgebunden; F- und E-Ausführungen nebeneinander) | nicht geprüft |
| 210 | B/A/S: Half-Divine-Entwicklung, qualitative Schritte, Bedingungen | EF Z.33 | 28.11./.263 | spätere Entscheidungen | „Größere qualitative Schritte und zusätzliche Bedingungen für B/A/S bleiben Gegenstand späterer Entscheidungen.“ | **Gesamt: zurückgestellt** (D+ Forschung) | – |
| 211 | Preisrichtung E: Engine-Grundpreise für reguläre E-Ausrüstung, begrenzter Spielraum bei Materialien; 0,5–2×-Sperre; .264-Wirtschaftspaket | EG Z.12 | 28.11./.263 | GPT-Vorschläge, keine Freigabe | „Keine pauschale 0,5–2×-Sperre, keine neue Finanzarchitektur beschlossen. Ein .264-Wirtschaftspaket ist nicht beauftragt.“ | **Gesamt: offen** (Sperre/Finanzarchitektur: nicht beschlossen) | – |
| 212 | Siedlungsdeckel bzw. festes E-Sortiment je Siedlung | EG Z.13 | 28.11./.263 | abgelehnt | „kein Siedlungsdeckel“ | **Gesamt: verworfen.** .263-Abnahme §13: „Ein festes E-Sortiment für jede Siedlung ist keine Produktregel.“ | – |
| 213 | Skillkalibrierung (Rank-Angebot vor Complexity, ca. +5 % bei Rang-Evolution) | EG Z.14 | 28.11./.263 | beobachten | „Spielgefühl beobachten, keine neue Skillkalibrierung beschlossen.“ | **Gesamt: offen** (Beobachtung) | – |
| 214 | Natürlich ungeprüft: F→E-Aufstieg, Mossback E2, Manual-/Lehrerfolgen, Netto-Kaufkraft, Rogue-Spielweise | EG Z.15 | 28.11./.263 | offen | „F→E-Aufstieg, Mossback E2, längere Manual-/Lehrerfolgen, Netto-Kaufkraft und Rogue-Spielweise noch nicht ausreichend natürlich geprüft.“ | **Gesamt: offen.** | – |

### 1.11 Ort/Reise-Grundsatzdiskussion, Phase 1 (G1), G2/G3 (DIS, PH1, G23)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 215 | „Engine bucht zuerst, Narrator beschreibt“ für Reise, Ort, Anwesenheit | DIS §2 Z.29 | 29.11./.269 | Vorschlag (Prototyp) | „Vorschlag: eine Architekturentscheidung „Engine bucht zuerst, Narrator beschreibt“, nur für Reise, Ort und Anwesenheit.“ | **Gesamt: verworfen.** DIS Z.162: „Fachentscheidung des Nutzers: Architektur A bleibt; keine Vorabbuchung, keine Kanonänderung; G1 zurückgestellt.“ | – |
| 216 | Vorab-Platzhalter der Engine für neue Personen und Dinge | DIS Z.123 | 29.11./.269 | zurückgezogen (außer Dungeon/PULSE) | „Meinen Platzhaltervorschlag ziehe ich außerhalb von Dungeon-Slots und PULSE-Reservierungen zurück.“ | **Gesamt: verworfen.** | – |
| 217 | Städte-Grundgerüst nach Siedlungsgröße / Stadtgenerator | DIS §4; GPT Pkt. 5 Z.102 | 29.11./.269 | späteres eigenes Paket | „Ein Stadtgenerator ist ein späteres, eigenes Paket.“ | **Gesamt: zurückgestellt.** | – |
| 218 | Feste Viertelzahl („immer fünf Viertel mit Nobelviertel“) | DIS §4 Z.63 | 29.11./.269 | abgelehnt | „Ein festes „immer fünf Viertel mit Nobelviertel“ würde ich vermeiden, denn ein Dorf hat kein Nobelviertel.“ | **Gesamt: verworfen.** | – |
| 219 | Ortsbaum („wo“) und Wegenetz („wie hin“) trennen | DIS GPT Pkt. 4 Z.101 | 29.11./.269 | übernommen (Entwurfsgrundsatz) | „Ortsbaum und Wegenetz trennen:“ | **Gesamt: ungeklärt.** Kein Umsetzungsauftrag; Untersuchung beendet (DIS Z.182) | nicht geprüft |
| 220 | Beweislastumkehr: Ankunft als Standard mit begründeter Abweichung (Kanonfrage C) | DIS Z.131; PH1 Z.324; G23 Z.177 | 29.11./.269 | Vorschlag → erledigt | „Die Kanonfrage C ist nach der Fachentscheidung erledigt.“ | **Gesamt: verworfen.** Wiederöffnung nur bei ≥ 3 bewegungsbedingten Verlusten je 100 GO in zwei natürlichen Läufen (PH1 §7 Nr. 4) | – |
| 221 | Faustregel: nach gezieltem Patch und 2–3 kurzen Proben als Modellgrenze akzeptieren und spielerisch abfedern | DIS §1 Z.14 | 29.11./.269 | Vorschlag im Gespräch | „sollte man ihn als Grenze des Modells akzeptieren und spielerisch abfedern, statt neu zu analysieren“ | **Gesamt: ungeklärt.** | – |
| 222 | Narrator-Kontext und Faktentreue (fehlende NPCs durch Budget, falsche Beträge, Munition) | DIS Z.136 | 29.11./.269 | ausgeklammert | „Kontext und Faktentreue des Narrators (fehlende NPCs, falsche Beträge, Munition) bleiben getrennte Themen.“ | **Gesamt: offen.** | – |
| 223 | Variante B (Engine bucht vorab) als Prototyp | PH1 §0 Z.28 | 29.11./.269 | kein Prototyp | „Kein Prototyp für B. Kein vollständiger C-Prototyp und keine Kanonänderung“ | **Gesamt: verworfen.** | – |
| 224 | Variante C (Engine legt fest, Buchung nach Narration, Abweichungsmeldung) als vollständiger Prototyp | PH1 §0 Z.28; §7 | 29.11./.269 | derzeit nicht | „Kein Prototyp für B. Kein vollständiger C-Prototyp und keine Kanonänderung“ | **Gesamt: zurückgestellt** (bedingt, siehe Nr. 220) | – |
| 225 | Ankunftsnachweise für bekanntes Ziel + geschlossenes PULSE abschalten | PH1 §6 Z.272 | 29.11./.269 | kein Gewinn | „Kein Modul fällt weg. Es entsteht ein zusätzlicher Zweig.“ | **Gesamt: verworfen (Einschätzung).** | – |
| 226 | G1: Planner-Regeln für fehlenden GO, „Halt vor der Tür“, Absichtserklärung ≠ Aufbruch | PH1 §7 Z.318 | 29.11./.269 | Vorschlag; Kostenfreigabe nötig | „Für die Prüfung braucht es rund 160 Planner-Aufrufe; das erfordert eine gesonderte Kostenfreigabe.“ | **Gesamt: zurückgestellt** (Nutzer 29.11.; 03 Stand .276: „bleiben unbeauftragt“) | – |
| 227 | G2: Halteidentität bei offenem PULSE | PH1 §7 Z.300 | 29.11./.269 | Vorschlag | „G2 Halteidentität bei offenem PULSE.“ | **Gesamt: umgesetzt .270** (G23 Z.5) | – |
| 228 | G3: Szenenzuordnung aus dem gespeicherten Zug | PH1 §7 Z.305 | 29.11./.269 | Vorschlag | „G3 Szenenzuordnung aus dem gespeicherten Zug.“ | **Gesamt: umgesetzt .270** | – |
| 229 | Unbekannte IDs als Halt (Namensableitung aus IDs) | G23 §5 Z.160 | 29.11./.270 | offene Grenze | „Unbekannte IDs als Halt bleiben beim Reichshalt.“ | **Gesamt: offen** (bewusste Grenze, keine Heuristik) | – |
| 230 | Narration verlässt Dungeon ohne GO (Wächterfälle) | G23 Z.26 | 29.11./.270 | Planner-Fall | „Das ist ein Planner-Fall (G1).“ | **Gesamt: zurückgestellt** mit G1 | – |

### 1.12 Sammelzeilen: vollständig umgesetzte Kernfunktionen (nur kurz)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status laut Quelle | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| S1 | Orts-/Reiseumbau: Ortsbuch, Bewegungsnachweis, B5-Dungeonabschnitte, N1/N2/N4, D2/D3, Planner-Regel 7d, Messwerkzeug | GR, FPA–FPC | 14.11./.189 → .190 | umgesetzt .190 | „Variante A – Ortsbuch und Bewegungsplan (Konsolidierung, ohne Kanonänderung)“ (GR Z.294) | **Gesamt: umgesetzt .190** | `place_book.js`, `movement.js`, `tools/location_report.mjs` |
| S2 | Claim + State: P1, P3, P5-A/B, P8, P9a; netto −564 Zeilen | V1C, V2A | 27.11./.251 → .260 | umgesetzt .260 | „Der Implementierungsauftrag gilt für 0, A, B, C, P8, P9a und E.“ (V2A Z.34) | **Gesamt: umgesetzt .260** | `admitPresence` |
| S3 | Rangfähiges Fundament: modernes Korpus, Rangparameter, Skill-HUD | GA, GB | 27./28.11./.261 → .262 | umgesetzt .262 | „Rangneutrale Parametrisierung“ (GB Z.369) | **Gesamt: umgesetzt .262** | – |
| S4 | Erste spielbare E-Stufe: Fenster 15–29, Proven 100–800 cp, Waffen F × 1,4, Rang-Evolution, O1, objektgebundene Rangquellen, E-Lehr/Markt | ESC, EV, EF | 28.11./.262 → .263 | umgesetzt .263 | „Das zusätzliche E-Angebot verwendet 15–15, 15–17, 18–21, 22–25 und 26–29.“ (EF Z.7) | **Gesamt: umgesetzt .263** (Teststand; D+ bleibt Forschung) | – |
| S5 | G2/G3 begrenzte Szenenautorität | PH1, G23 | 29.11./.269 → .270 | umgesetzt .270 | „Umgesetzt in .270 auf Nutzerauftrag, ohne Erweiterung des Umfangs“ (G23 Z.5) | **Gesamt: umgesetzt .270** | – |

---

## 2. Ausdrücklich verworfene Ansätze (nur mit wörtlichem Beleg)

Gruppiert; „Beleg“ ist das Zitat der verwerfenden Quelle.

**Ankunft und Reise vor der Erzählung**
- V1 enge Vorabbuchung lokaler Ankünfte (Nr. 1, 40, 67) – OP Z.385/§3.9 „NO-GO (jetzt)“; endgültig DIS Z.162: „keine Vorabbuchung, keine Kanonänderung“.
- V1-total / Variante D / Engine bucht jede Reise (Nr. 32, 55) – OP Z.385: „V1-total \| NO-GO“; Kanon: „keine Ankunft vor der Erzählung (D6)“.
- „Engine bucht zuerst“ und Variante B als Prototyp (Nr. 215, 223) – PH1 Z.28: „Kein Prototyp für B.“
- Beweislastumkehr / Kanonfrage C (Nr. 220) – G23 Z.177: „Die Kanonfrage C ist nach der Fachentscheidung erledigt.“
- Vorab-Platzhalter für Personen/Dinge (Nr. 216) – DIS Z.123 „… zurück“.
- Bedingungsbefehle verallgemeinern (Nr. 2) – FA Z.368 „Nicht empfohlen …“.
- A3 vollständiger Bewegungsplan (Nr. 65) – FPA Z.28 „nicht empfohlen: eine zweite Weltsimulation neben applyWorld“.
- N3 / D5 automatische Neuerzeugung (Nr. 59) – FPC Z.20 „Automatische Neuerzeugung (N3) nicht“; BUILD_190 „entfällt“.
- Feste Viertelzahl im Stadtaufbau (Nr. 218) – DIS Z.63.

**Szenenprüfung, Teilbewegung, Begleitung**
- O1-Typliste ohne Szenenbindung (Nr. 26, 42) – O12 Z.22 „NO-GO, zurückgezogen“; O1-C Quellenbindung (Nr. 43) – O12 Z.23 „NO-GO“.
- Kaskade lockern P2 und GPT-Abhängigkeitsvariante (Nr. 126, 127) – V1C Z.27, Z.74.
- O2-alt / O2-move (Nr. 46) – O12 Z.365 „NO-GO“ (mit Teilrückkehr über D3, siehe Tabelle).
- Bedingte NPC-Begleitung C2/O4 (Nr. 29, 79) – Kanon Z.88 „Bedingtes Mitgehen gibt es nicht (D2)“.
- Teilbewegung zu Händlern/Gesuchtem (Nr. 81) – FPC Z.18; Kanon Z.87.
- B2 vorab erzeugtes Raumnetz (Nr. 71) – FPB Z.18 „nicht empfohlen“; B6 Seitenräume/Seitenkammer-Zahlen (Nr. 75, 76) – Kanon „Keine Abzweige: keine Seitenkammern (D1a), keine Schleifen.“

**Kampf, Preis, Belege, Validierung**
- `attackCommitted` für Slot-/Fenstergegner überspringen (Nr. 4) – OP Z.441 „NO-GO“.
- Straßenregel als toten Pfad entfernen (Nr. 5) – OP Z.46 „… ist falsch“.
- V4 §9-Fassung, lokale `null`-Normalisierung, Bedingung 3 als allgemeine Sperre (Nr. 7, 12, 39) – FA Z.659/Z.660, OP Z.490 „NO-GO“.
- Neue Pflichtfelder `seen`/`arrives`/`mode`, Zitatgate bei Anwesenheit (Nr. 124, 125, 134) – V1C Z.26, Z.72, Z.73.
- Fuzzy-Matching, Key-Value statt JSON, generelles Vertrauen in erzählte Ankünfte, weitere Verbwörter, Standardanwesenheit von Ladeninhabern, Zusatzaufrufe nur zur Validierung (Nr. 140) – V1C §6 „Nicht empfohlen“ Z.388.

**Gesamtarchitektur und Rollen**
- Neuaufteilung `applyWorld`, WorldTxn, allgemeines Identitätssystem (Nr. 21) – FA Z.494.
- Variante 0 als Strategie (Nr. 50) – GR Z.292 „nur als Überbrückung“.
- Hybrid B/C1 und dynamischer GM als Produktweg (Nr. 86, 87, 93, 97, 98) – AR Z.36 „Archiviert, nicht zu mergen“.
- Planner/Extractor als Pflichtphasen abschaffen; V3 NPC-Tagesabläufe; V4 Planner abschaffen (Nr. 95, 143, 144) – V1C Z.399–400.
- Rollen zusammenlegen / N+X in einem Call / neue Gesamtarchitektur / Prompt-Kürzung ohne Befund (Nr. 116, 142, 160–162) – GA §10 Klasse „D (nicht empfohlen)“.
- Zustand als Datenbank statt Event-Sourcing (Nr. 163) – GA Z.531.

**Performance/Tokens**
- Pauschale Budgetsenkung (Nr. 107) – P3 Z.16; keine Budgeterhöhung (Nr. 22) – FA Z.495.
- X parallel / X auslassen / nächsten Zug vorab buchen (Nr. 110) – P3 Z.204 „X braucht die fertige Narration.“
- Selbsthosting/Speculative Decoding (Nr. 111) – P3 Z.206.
- Kompakter X-Output X2 als Ersatz (Teil von Nr. 103) – T7 Z.12 „Den normalen Extractorvertrag als Referenz behalten.“

**Progression E–S**
- XP-Variante V2 Levelabstand (Nr. 179) – ESC Z.274 „Ich empfehle sie nicht.“
- Rüstungsfaktor 0,4 (Nr. 182) – ESC Z.370 als Variante, Empfehlung „Rüstung und Schild beim generischen ×1,75 belassen“ (ESC §7.3).
- Siedlungsdeckel / festes E-Sortiment je Siedlung (Nr. 212) – EG Z.13 „kein Siedlungsdeckel“.
- Pauschale 0,5–2×-Preissperre (Teil von Nr. 211) – EG Z.12.

---

## 3. In der Quelle als offene Nutzer-/Designentscheidung markiert

Nur Punkte, die die Quelle selbst als Entscheidung des Nutzers bzw. als Kanon-/Designfrage kennzeichnet. Stand nach späteren Quellen in Klammern.

| Quelle | Entscheidung | Heutiger Stand laut späteren Quellen |
|---|---|---|
| FA §9 V1, §12 | V1 braucht Designentscheidung (Kanon §2 Ankunft) | entschieden: nein (29.11.) |
| FA §13.8 | Rabattsperre: darf eine unbelegte Zahl sie aufheben? | **offen** (= OP E3) |
| FA §10 Nr. 12 | Engine-Shop als eigene Designentscheidung | **offen/ungeklärt** |
| FA §14.7 | Jede Kanonänderung mit Entscheidungstabelle | Arbeitsprinzip, Übernahme ungeklärt |
| OP §10.3 | E1 K-A ortsneutrale Folgen · E2 K-B Teilbewegung · E3 Rabattsperre · E4 Planner-Budget/Reasoning · E5 V1 zurückstellen · E6 Reihenfolge Paket A | E1 zurückgezogen; E2 → D3 (.190); **E3 offen**; E4 teilweise (.187 Reparaturanweisung); E5 erledigt; E6 durch Zeitablauf erledigt |
| O12 §8 | E-1 O1-B1 umsetzen? · E-2 gebuchtes Zimmer = Teil des Gasthauses? · E-3 O1-B2 erst nach Messung? | E-1/E-3 durch .251 P4/.270 G3 überholt (Einschätzung); E-2 → D3 (.190) |
| GR §10, FPC §8.7 | D1 Dungeonraumnetz · D1a Seitenkammer-Chance · D1b Raumnavigation nur in Living Dungeons · D2 Mitgehzusage · D3 Teilbewegung · D4 Kanonwortlaut A4 · D5 Neuerzeugung · D6 Vorab-Ankunft/Innenräume abschaffen | entschieden 14.11. (Kanon .190): D1 = B5, D1a keine Seitenkammern, D1b ja, D2 nein, D3 eng, D4 nicht umgesetzt, D5/D6 entfallen. Ob „Innenräume abschaffen“ ausdrücklich mitentschieden wurde: **ungeklärt** (Kanon nennt bei D6 nur „keine Ankunft vor der Erzählung“) |
| FPA §7 | Bestätigung der Kanonpräzisierung für A4 | **zurückgestellt** (A4 nicht umgesetzt) |
| FPB §5.5 | Designzahlen Seitenkammer, Treppenlage, ruhige Teile | durch B5 entfallen |
| V1C §12 D4 | Verfehlter Reisewunsch sichtbar am Ort statt erzählt-aber-nicht-gebucht | **ungeklärt** (faktisch durch P5-B-Satz umgesetzt) |
| V1C §6 P9b | Nur `price_cp`/HUD-Karte als Preisbindung (Kanonfrage) | **zurückgestellt** |
| V2A | P7-Ausnahme für NPC-Antwort auf taktische Bitte | **zurückgestellt** (Nutzer) |
| GA §6, GB §8 | E-Kanon: Fenster, Gebiete/Dungeons, Rüstung E, Lernquellen, Proven-Profil, XP-Tempo | entschieden .263 (EF) |
| GB §8 | Kostenfreigabe Live-Runner-Serie · HUD Quick Actions / Engine-only-Board und -Handel · **Lieferung/Eskorte reaktivieren** · Termin Usertest 17 | Lieferung/Eskorte **offen/zurückgestellt**; Quick Actions **offen**; Usertest 17 erledigt (.263) |
| ESC §14 | Weltmodell, E-Fenster, Ausrüstungsschritt, Proven-Obergrenze, **E-Einstiegsorte je Startstadt (Ashbridge-Grenzterritorium, Akademie-Galerien Glassmere)**, Rangzuordnung pro Objekt | weitgehend .263; konkrete Startstadt-Orte und Glassmere-E-Etage **offen** |
| ESC §14 „Vor D zu entscheiden“ | Materialfaktor, D-Waffenregel, obere Bandhälften in Dungeons | **zurückgestellt (D+)** |
| ESC §7.3 | E-Handelspreistabelle `weapon_prices.E` | entschieden .263 (Richtpreise) |
| EV §12 | Waffenwerte, Preisprinzip, Skill-Rang S-B/C/D, O1, Rare Defense, Passive-Rang, Rangquellen, NPC-Rang, Proven-Vergütung, E-Fenster | überwiegend .263; **S-B offen**, **Rare Defense offen (beobachten)**, Passive-Rang teilweise |
| EG | Wirtschafts-/Preisrichtung (Engine-Grundpreise, Materialspielraum, .264-Paket) | **offen** |
| DIS Claude-Pkt. 1 / Schritt 0 | Kanonentscheidung „Ankunft als Standard mit begründeter Abweichung“ | entschieden: nein |
| PH1 §7 / G23 | G1 (Planner) mit Kostenfreigabe; Kanonfrage C bei Datenlage wieder öffnen | **G1 zurückgestellt/unbeauftragt** (03 .276) |

---

## 4. Dubletten und Überschneidungen

| Idee | Vorkommen (Dateien, Nr.) | Bemerkung |
|---|---|---|
| Ankunft vor der Erzählung buchen | FA V1 (1), OP V1-eng/V1-total/Stammpersonal/K-D (31, 32, 40), GR Variante D (55), FPA A5 (67), FPC D6, DIS „Engine bucht zuerst“ (215), PH1 Variante B/C (223, 224) | Viermal unabhängig geprüft (12.11., 14.11., 29.11.); jedes Mal abgelehnt bzw. zurückgestellt. Endgültig durch Nutzer 29.11. |
| Szenenbindung ortsneutraler Meldungen / Chronologie aus Reihenfolge | OP O1/K-A (26), O12 O1/O1-B1/O1-B2/O1-C (42–45), GR A3/§12, FPA A4, V1C P2/P4 (126, 129), PH1/G23 G3 (228) | Kette: pauschale Freistellung verworfen → Reihenfolge-Ableitung → P4 (.260) → G3 (.270) |
| Teilbewegung im Gebäude / Zimmer | OP O2/K-B (27), O12 O2-alt/move/prompt/stay (46–48), GR Variante B `part`, FPC C3-a/b/c (80, 81, 83), Kanon D3 | Endform D3 (.190); Altpfad `lodgedHere` blieb im Code |
| Mitgehen mit NPC | OP O4 (29), GR Variante B `with` (53), FPC C2 (79), Kanon D2 | Endform: kein bedingtes Mitgehen, „Ich folge ihr“ = GO |
| Planner erkennt klare Bewegung nicht (fehlender GO) | O12 §7 (49), V1C P5-B (131), PH1 G1 (226), G23 (230) | Engine-Seite (P5-B-Satz) umgesetzt; Planner-Seite G1 zurückgestellt |
| Preisbeleg-Paket P1a–P1g | FA §13 S1–S3 (9–14), OP §5 P1a–P1g (34–39), PAYMENT_183 | Seit 12.11. offen; nur P1f-Ersatz (.187) |
| Rabattsperre ohne geprüften Betrag | FA B-3 (14), OP P1c/E3/K-C (37, 38) | offen; Code unverändert `trade.js:124` |
| Positive Verblisten / Anwesenheitsparser | FA V5 (15), OP V5 + Bearbeiter vorab benennen (41), V1C P1/P8 (123, 136) | Am 12.11. abgelehnt, am 27.11. in anderer Form (ohne Textbeleg) umgesetzt |
| Altpfade / tote Zweige | FA V6 (16), OP V6, V1C §13 (145), GA B2 (153), GB §5, FPC §6 (84) | durchgehend zurückgestellt; Code zeigt viele Zweige |
| Replay-Basis / Korpus | FA V7 (17), OP V7, V1C T3, GA A2/C4 (149, 156), GB §4 (150, 151) | Korpus .262 umgesetzt; Manifest-Archivierung offen |
| Guard-Bilanz / Ursprünge zählen | FA V8 (18), OP N1/Regel 8 (33) | Prozessstatus ungeklärt |
| `applyWorld`/`world.js` nicht neu aufteilen, nur entflechten | FA V9/§10 (20, 21), OP §8, V1C §13, GA C2 (155), GB §8 | durchgehend zurückgestellt |
| Narration + Extraktion in einem Aufruf | RD C1 (87), NB dynamischer GM (93), P3 Rang 5 (108), P3V (116), V1C V2 (142), V1G V2, GA D3/§9 (160) | Fünf Berichte; zuletzt „nicht empfohlen“ (GA) |
| Planner einsparen (Vor-Routing, native Aktionen, Planner abschaffen, kleineres Modell) | RD (89), NB (95), P3 (109), V1C V4/V5 (144), GA §7/D1 (158, 167) | Native Aktionen ja; Abschaffen nein; kleines Modell offen |
| Narrator-Streaming / Veröffentlichungsschranke | RD (88), NB §9, P3 1a (101), P3V §2, GA §11 | Gegensätzliche Richtungen; Streaming setzte sich durch |
| Requeststeuerung / Leases | RD §9.1 (92), AR (99) | teilweise in `request_control.js` |
| NPC-/Weltsimulation | NB E4/E5 (96), P3V (117), V1C V3 (143), GB (173) | zurückgestellt bzw. verworfen (Tagesabläufe) |
| Prompt-Kürzung / Tokendiät | P3 3a/3b/Budget (104, 105, 107), T7 (121), GA D4 (161), GB R4 | Katalogkürzung .204 umgesetzt; weitere Kürzung ohne Befund abgelehnt |
| Lieferung/Eskorte reaktivieren | GB §8 (170), ESG §7.3, .263-Abnahme §13 | zurückgestellt |
| Waffenwerte E | ESC G1 F+4 (181), EV F×1,4 (205/S4), EF | F×1,4 setzte sich durch (.263) |
| Preise E / Wirtschaftsfaktor | ESC Preisformel (183), EV ×2,5 (204), EF Richtpreise, EG Preisrichtung (211) | Richtwerte .263; Systemfrage offen |
| HUD für E (Gefahr, Vergleich, Party, Zielwahl, Inventar, Rang-Hinweis) | ESC §12 (189–191), EV R9, ESG §10.2, GA §7, GB R10 | Teile .263 umgesetzt; gruppiertes Inventar ungeklärt |
| Passive-Rang / Passive-Kapazität B+ | ESC §13, EV §6/§11 (201, 202), GB (172), EF | B+ zurückgestellt; Erwerbsgrundlage teilweise |
| Natürliche Messung vor weiteren Umbauten (Usertest, Live-Runner, Langzeitlauf) | FA §10, OP N1, V1C Etappe F (141), GA A1/B3 (148, 166), GB R11, P3V (119) | Langzeitlauf und T2-Modell weiter offen |

---

## 5. Zählung nach Gesamtstatus (Zeilen 1–230, ohne Sammelzeilen S1–S5)

Gezählt wird je Zeile genau ein Wert: der erste Status hinter „Gesamt:“ (per Skript). Mischangaben zählen nach ihrem ersten Wort: „verworfen/ersetzt“ (Nr. 29, 76) und „verworfen/erledigt“ (Nr. 157) als verworfen, „teilweise/ersetzt“ (Nr. 35) als teilweise, „offen/nicht umgesetzt“ (Nr. 83) als offen; „bestätigt“ (Nr. 114, 115) als umgesetzt.

| Gesamtstatus | Anzahl |
|---|---:|
| verworfen | 65 |
| umgesetzt (inkl. „bestätigt“) | 38 |
| zurückgestellt | 36 |
| offen | 35 |
| ungeklärt | 25 |
| teilweise | 17 |
| ersetzt | 14 |
| **Summe** | **230** |

Dazu 5 Sammelzeilen „umgesetzt“ (.190, .260, .262, .263, .270).

## 6. Grenzen

- Status „laut Quelle“ und „Gesamt“ sind getrennt; „Gesamt“ stützt sich nur auf die hier gelesenen späteren Dokumente und die Code-Stichproben. Andere Forschungsblöcke (z. B. UI .275, Payment, NPC) wurden nicht ausgewertet; dort kann ein Punkt später umgesetzt worden sein.
- Code-Stichproben belegen nur das Vorhandensein bzw. Fehlen eines Symbols, keine Wirkung. „nicht geprüft“ heißt: keine Aussage.
- Die Fable-, Opus- und O1/O2-Dokumente enthalten jeweils angehängte GPT-Reviews; deren Urteile sind der Datei zugeordnet, nicht separat datiert.
