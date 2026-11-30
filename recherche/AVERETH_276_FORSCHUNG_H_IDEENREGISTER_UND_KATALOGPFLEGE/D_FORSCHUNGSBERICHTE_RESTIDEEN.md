# Forschung H · Detailbeleg D: Rest- und Entscheidungsideen aus den Forschungsberichten

Teil des Berichts [Forschung H – Ideenregister](../AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md). Grundlage: Berichte unter `recherche/` (Hauptdateien vollständig, übrige per Stichwortsuche) und die gelöschte Craft-Notiz aus der Git-Historie (`git show d6b5c99d^:recherche/CRAFT_RPG_RECHERCHE_20261129.md`). Bugs ohne Folgeidee sind nicht aufgenommen.

**Statuskennzeichnung:** „Nutzer“ = ausdrücklich vom Nutzer entschieden; „Reviewer“ = nur Empfehlung von GPT, Claude, Fable oder Codex. **[C]** = am .276-Code nachgeprüft. Stichproben (A200 §9, G2G3-Entscheidung Z. 7–10, V252C Z. 126) wurden gegen die Originaldateien geprüft. **Kan.** = Registereintrag im Hauptbericht §3/§4.

## Quellenkürzel

Alle unter `recherche/`.

| Kürzel | Datei |
|---|---|
| AIR | AI_RPG_RECHERCHE_20261028.md |
| A200 | ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md |
| AEX | ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md |
| B261 / N261 | AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md / AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW_UND_NAECHSTE_SCHRITTE.md |
| C261 / G261 | AVERETH_261_E_BIS_S_BALANCE_WELTMODELL_CLAUDE.md / AVERETH_261_E_BIS_S_SPIELDESIGN_BALANCE_WELT_FACHGRUNDLAGE_GPT.md |
| E262 / E263 / A263 / R263 | AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG… / AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md / …_IMPLEMENTIERUNG_ABNAHME.md / …_UNABHAENGIGER_GEGENREVIEW.md |
| P203U / P203V / FB203 / T7 | AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE… / AVERETH_203_VERTIEFTE_OPTIMIERUNGSRECHERCHE… / FORSCHUNGSBERICHT_AVERETH_203… / USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md |
| MON / AK195 / MM208 | MONSTERDESIGN_ANALYSE_20261028.md / AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195… / AVERETH_208_MAJOR_MINOR_RPG_VERGLEICH_BALANCE… |
| NKA / NKO / PUL / G268 | NPC_KONTINUITAET_ANALYSE_20261104.md / NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md / PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md / AVERETH_268_GPT_GEGENREVIEW… |
| PSF / P235 / V251G / V252C | AVERETH_PARTY_SYSTEM_FACHPLANUNG.md / AVERETH_235_PARTY_GEGENREVIEW… / AVERETH_251_GPT_GEGENREVIEW… / AVERETH_252_CODEX_AUFTRAG_VALIDIERUNGSVEREINFACHUNG.md |
| G23 / PH1 / DOR / O12 / FA–FC / ORG / U11E | AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md / AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md / DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md / FACHPLAN_O1_O2… / FACHPLAN_A/B/C_…_2026-11-14.md / ORT_REISE_UMGEBUNG_GPT_GEGENREVIEW_2026-11-14.md / USER11_208_ENTSCHEIDUNG.md |
| UIM / UIF / UI3 / UI01 / STUI / U08H | AVERETH_UI_MASTERPLAN… / AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md / AVERETH_UI3_AKTIONSKATALOG.md / AVERETH_UI01_DESIGNSYSTEM… / ST_UI_HUD_REISEN_ANALYSE_20261129.md / USER08_HUD_HANDEL_UND_STRUKTURIERTE_SPIELERAKTIONEN.md |
| K276 / G276 / F275 | AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md / AVERETH_276_GPT_DIFFREVIEW.md / AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md |
| CRAFT | gelöschte Craft-Notiz (Git-Historie, s. o.) |

## D.1 Weltleben, NPC und PULSE

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| Rastgefahr als Zeitrate λ | ersetzt durch PULSE Paket C (ein Fenster je Zug) | AIR §4.1; Kanon §8 | VERW-11 |
| **Vorsichtsmaßnahmen senken das Rastrisiko** (Wache, versteckter Lagerplatz, Feuer aus) | offen; in Paket C nicht übernommen (nur „Dach/sichere Unterkunft“) **[C]** `pulse.js:90–108` | AIR Z. 64 | WELT-11 |
| Rastbegegnung aus echter Belegung (Slots, Wanderer) | Dungeon umgesetzt (.167), außerhalb offen | AIR Z. 66 | WELT-03 |
| NPC- und Fraktionsuhren (≈3 je Region, kleine Folgen) | offen; „kleiner Prototyp nach Main/Minor“ | AIR §4.2 | WELT-04 |
| Wissensverbreitung (Kette `told:<id>`, Geheimnisse verbreiten sich nie) | offen, „bei nachgewiesenem Bedarf“ | AIR §4.3 | WELT-05 |
| Gerüchte-Stufenabstieg, globaler Ruf | verworfen (Reviewkorrektur angenommen) | AIR Z. 92–99 | VERW-18 |
| Bogen-Gedächtnis (Zusammenfassung bei Szenenbruch) | zurückgestellt bis Messung | AIR §4.4; NKA §5.11 | TECH-05 |
| Story Sifting als Hinweis; „als Thread buchen“ | Hinweis offen; Threadbuchung verworfen | AIR §4.5 | WELT-06, VERW-18 |
| Skills als Weltoperationen (Effekt-Tags) | offen; teilweise durch `ability_world` **[C]** | AIR §4.6 | PROG-05 |
| Summons (1 Wesen, Befehl = Minor) | Hypothese, später | AIR §4.7 | KAMPF-05 |
| Vektor-DB/RAG als Pflicht, parallele ST-Memory-Erweiterungen, Multi-Agent-LLMs | nicht verfolgen (Konsens Reviewer); RAG nur bei Recall-Lücke | AIR §5; FB203 §7; P203V §10 | VERW-07 |
| **Spielgefühl-Metriken** (unsichtbare Wände je 100 Eingaben, Zeit je Handlung, Wiederholungsmaß, Stichprobenprotokoll) | als „jetzt“ vorgesehen, Umsetzung unklar | AIR §4.9 | PROZ-01 |
| Vergleichstest mit anderer KI-RPG-Plattform | optional | AIR §6; CRAFT §4.2 | TECH-10 |
| Offene Absprachen als freiwillige Gesprächsanlässe (Storylets) | kleiner Versuch, teils über E2-Karten | FB203 §8; P203V §7; A200 §10.1 | WELT-06 |
| Eigene NPC-/Weltsimulation, NPC-Agent je Figur | nicht empfohlen (Reviewer) | P203V; NKA §6 | VERW-07 |
| Deterministische NPC-Tagesabläufe als Engine-Zustand | „nicht nötig“ (GPT), „keine Tagespläne als Engine-Zustand“ (NKA) – **Konflikt** mit `04` „plausible Tagesroutinen“ | V251G Z. 95; NKA Z. 271 | NPC-07, N9 |
| PULSE-Taktung 5–8 Nachrichten, pauschale Cooldowns, automatische NPC-Ticks | kein belegter Vorteil (Reviewer) | PUL Z. 388 | – |
| PULSE bevorzugt bekannte Personen bei passendem Anlass | offene Nutzerentscheidung (Empfehlung: ja, sparsam) | PUL §10.1 | WELT-12 |
| **Persönlicher Gesprächsschutz vor neuen PULSE-Anlässen** | offene Nutzerentscheidung | PUL §10.2 | WELT-12 |
| PULSE Paket D | geplant; teilweise durch .269 | Kanon §8; N261 | WELT-01 |
| F1-b: PULSE-Fenster auf dem Überlandteil des kombinierten Dungeon-Rückwegs | mit Paket D zu entscheiden (Nutzer wählte F1-a) | UIF Z. 26–35 | WELT-01 |
| NPC E4 Salienz + `#npc pin/unpin` | offene Nutzerentscheidung; GPT: Pin erst nach Bedarf | NKA §5.9, §7.1 | NPC-04, NPC-05 |
| NPC E5 Beziehungsverlauf, E6 Eigenleben | zurückgestellt bis Bedarf | NKA §6; N261 | NPC-06 |
| Haltung mit Begründung, Vergessen; keine Romanzen-/Beliebtheitsmechanik | offene Fragen; Romanzenmechanik nicht empfohlen | NKA §5.4, §7 | NPC-04 |
| E3-Ankerhinweis im Extractor (V-1) | „eingeschränktes GO“, offen | NKO §6 | NPC-03 |
| NPC-Ressourcen (Munition) in Dialogen | zurückgestellt bis Evidenz | G268 U19-P1 | NPC-04 |
| **NPC-Gedächtnis einsehbar und gezielt korrigierbar** (Herkunft, Alt→Neu, „nicht so passiert“) | **Richtung vom Nutzer bestätigt** („Bestätigt ist die Richtung“, A200 §9); nie umgesetzt **[C]** (`#npc` und Personenkarten nur lesend) | A200 §5, §9 | **NPC-08** |
| Vorschlagskarte „So übernehmen / Bearbeiten“ statt Reparaturzwang | Vorschlag; regulärer Bestätigungsabschluss verworfen (FB203 §9), durch .265-Gewichtung (Swipe statt Bestätigung) weitgehend ersetzt | A200 §5; FB203 §9; Kanon §1 | UI-09 |
| Welt-Swipe „Letzte Antwort ersetzen“ vs. „Anders erzählen“; sichtbarer Rücksprung statt Reroll | Empfehlung; eigenständige Nutzerentscheidung offen | A200 §7, §9 | UI-21 |

## D.2 Handel und Zahlungen

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| Routinemitgehen in Nebenräume; gelockerte Zahlungsfreigabe | im Action-HUD-Plan vertagt; Mitgehen teils durch .245/.265 gelöst | A200 §3 | WELT-09, HANDEL-03 |
| **Kleinzahlungen ohne zweite Bestätigung, einstellbare Ausgabengrenze**, tolerante Preisnennung | Richtung bestätigt; Zahlen nicht beschlossen | A200 §4, §9 | HANDEL-03 |
| Grundsortimente/Standardkataloge, Betrieb als Gegenpartei, universelle Rückkaufpreise | „für ersten Versuch zu groß“, zurückgestellt | A200; U08H §6.3 | HANDEL-01 |
| Mehrere freie Mengen je Kauf; Mengenwähler für Stapel (GPT-04) | gezielte Erweiterung, offen | U08H §6.2; G276 | HANDEL-05 |
| Preisorientierung an der Quelle, Engine-Grundpreise | GPT-Vorschlag, keine Freigabe | R263 | HANDEL-04 |
| Affix-/Crafting-Großarchitektur, globale Währungswirtschaft | „noch nicht nötig“ (GPT) | G261 §12 | – |

## D.3 Architektur, Modellrollen, Performance

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| Selektiver Extractor-Skip per Narrator-Hinweis | kontrollierter Versuch nur mit Nutzerzustimmung; pauschaler Kampf-Skip nicht gerechtfertigt | A200 §6.4; FB203 §9 | TECH-06 |
| Kompakte Extractor-Ausgabe (X2) | geprüft, geringer Wert | AIR §4.8; T7 | – |
| Kleineres Modell je Rolle | optional, nur A/B | B261; P203U §8 | TECH-11 |
| Narration und Deltas in einem Aufruf | nicht empfohlen (B261), „spätere Effizienzuntersuchung“ (GPT) | B261; V251G | TECH-11 |
| Planner abschaffen; Rollen zusammenlegen; Ein-Agent mit Tool-Calls; Datenbank statt Event-Sourcing | nicht empfohlen (Reviewer) | B261 §10; N261 | VERW-19 |
| Eigenständige App statt ST-Erweiterung | „später allenfalls, wenn ST-Grenzen real stören“ | B261 | TECH-12 |
| Dynamischer GM (Alpha), Hybrid B/C1 | archiviert, nicht zu mergen | AEX | VERW-13 |
| Fold-Präfix-Cache, Chatspeicher-Diät, mitlaufende Verzeichnisse für Journal/NPC/Karte | zurückgestellt bis Engpass | B261; N261; F275 §9.8 | TECH-05 |
| Altpfad-Rückbau, Entflechtung von `world.js` (4168 Zeilen **[C]**) | zurückgestellt | B261; N261 | TECH-03 |
| Bestätigung jeder unsicheren Weltfolge, Menü je Geste, Auslassungs-Regex, HUD-Sequenzeditor | verworfen bzw. nicht empfohlen | FB203 §9; A200 | VERW-06 |
| Selbsthosting, Speculative Decoding, Batch | für ST-Pfad nicht anwendbar | P203U §8 | – |
| Turn-Inspector (Debug-Ansicht der P/N/X-Anfragen) | Vorschlag, unklar | CRAFT #2 | UI-23 |
| Zweiter Prosa-Pass gegen Puppeting | nicht empfohlen | CRAFT #7 | VERW-19 |
| AGENTS.md für Content-Arbeit | Vorschlag, unklar | CRAFT #9 | TECH-13 |

## D.4 Monster, Kampf, Progression, Party

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| Monster A3 Artkonsistenz; A4 Content-Ehrlichkeit; M-E Artkarte `species.established` | offen; Artkarte offene Nutzerentscheidung 8 **[C]** kein Feld | MON Z. 348, 381–382 | MON-05 |
| Rollen-Standardloadouts | teils in A2 (.186) | MON §10.2 | MON-01 |
| C1 `sapient`-Feld; C2 Lageanlässe statt Moralzahl; C3 Populationen/Gruppengröße/Tag-Nacht; C4 wiederkehrende sapiente Anführer (kein Nemesis-Nachbau) | offene Nutzerentscheidungen 3/4; teils (binäres `sapient` **[C]**) | MON Z. 397–407 | WELT-08 |
| **B1 Signaturbaukasten** (Gift/Blutung, angekündigter Atem, Resistenz/Schwäche, Flug, Rudeltaktik); B3 Bossphasen; B4 Gefahrenerkennung über Artwissen | offen; „erst nach Main/Minor + F→E“ (beides inzwischen erfüllt); Paket B vorziehen = Nutzerentscheidung 6 | MON Z. 425–474 | KAMPF-04 |
| Ökosimulation, LLM-Statblock je Art | nicht empfohlen | MON Z. 35–40 | VERW-20 |
| E-Waffenvarianten | ersetzt durch F×1,4 (.263) | AK195; E263 | – |
| F-fine-Schild 4/3 → 5/3 | Empfehlung, unklar | AK195 §7.4 | PROG-03 |
| Pauschaler Bossbuff, Rüstungsnerf | kein klarer Nutzen (Reviewer) | AK195 | MON-04 |
| Skill-Rang S-B (Wirkungsstärke) | teilweise: `effect_scale` 1,5 für Barriere/Heilung auf E **[C]** `skills.js:61–64` | E262 §5.2 | PROG-04 |
| Passive-Kapazität B+ | später | E262; N261 | PROG-02 |
| **E-Einstiege je Startstadt** (Glassmere-Galerien, Alderwatch-Tempel, Ashbridge) | Vorschläge, Kanonentscheidung offen; nur Ashbridge als Testfall | C261 §10.6 | PROG-09 |
| Markt und Lehre nach Siedlungsgröße | ersetzt („kein Siedlungsdeckel“) | C261; A263 | – |
| Auftragsfamilien ab E (organisierte Jagd, Expedition, institutionell; Aufklärung/Schutz offen) | offen | C261 §9; G261 §7.3 | QUEST-01 |
| D–S-Einbettung, D–S-Klassen/Skills/Domains | zurückgestellt | C261 §10.9; A263 §13 | PROG-02 |
| Gruppiertes Inventar; Inventar- **und Skill**filter ab E | Vorschlag; Skillfilter nicht in `04` | C261 §12.3; B261 C3 | UI-I8 |
| Sidestep als dominante Wahl, Zweck von Blink, Nahkämpfer auf Distanz; Solo-Aktionsverhältnis | Designfragen offen | MM208 §2 | KAMPF-11 |
| AP-Architektur, neue Reaktionen, Geländesystem | nicht begründet (Reviewer) | MM208 §4 | – |
| Begleiter fängt Angriffe ab; „Ich warte auf X“ bei Flucht; Party-Obergrenze; Begleiterwachstum | offen | PSF §4, §10, §12 | PARTY-05 |
| Wiederbelebung, Downed-Zustand, Ersatzheld | ausgeschlossen (Planung, vom Nutzer bestätigt) | PSF D7 | VERW-10 |
| Aufnahmevarianten A/B/C; XP-Alternativen | ersetzt durch umgesetzte Varianten | P235; PSF §7 | – |
| **P7 Party-Akte im X-Vertrag vereinfachen** | **zurückgestellt (Nutzer)** | V252C Z. 126 | PARTY-04 |

## D.5 Ort und Reise

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| „Engine bucht zuerst“: Vorabbuchung, Umkehr der Ankunftsregel | **abgelehnt (Nutzer)**: Architektur A bleibt; Wiedervorlage nur bei ≥ 3 Verlusten je 100 GO | G23 Z. 7–10; DOR | VERW-22 |
| **G1 Planner-Regeln** (fehlender GO, Halt an der Schwelle) | **zurückgestellt (Nutzer)**; in `03` als unbeauftragt genannt | G23; PH1 §7 | PLAN-03 |
| **Stadtgenerator** (Nutzeridee: Mauer + feste Distrikte) | GPT: keine feste Viertelzahl; späteres eigenes Paket | DOR Z. 54, 102 | WELT-13 |
| Ortsbaum/Wegenetz trennen; Offline-Prüfung des Ortsgraphen | Vorschlag, unklar | DOR Z. 101; CRAFT #4 | WELT-13 |
| O2-stay, kontextbezogenes „zurück zur Gaststube“ | zurückgestellt | O12 §9.4 | WELT-09 |
| Teilbewegung zum Gegenüber (C3-b/c); bedingte Mitgehzusage (C2) | C3-b/c nicht empfohlen; C2 optional eng | FC; ORG | WELT-09 |
| Auto-Swipe bei no_go, vorab erzeugtes Raumnetz, Ankunft vor Erzählung | nicht empfohlen | FA–FC; ORG §6 | VERW-22 |
| Reiseregel B/C als Standard; „vierte Richtung am Planner“ | keine als Standard; vierte Richtung offen | U11E | PLAN-03 |

## D.6 UI und HUD

| Idee | Status | Quelle | Kan. |
|---|---|---|---|
| E11 Charaktererstellung über Auswahlkarten | später, optional, nicht beauftragt (Nutzer F10) | UIM; UIF | UI-18 |
| Layout B (Seitenpanel) | entfällt (Nutzer D1) | UIM | VERW-23 |
| F3-b Kampf als Vorrang-Panel | erst bei Bedarf | UIF Z. 53–62 | UI-24 |
| F4 Ausblendoption alter HUD-Zeilen | nach Spielerfahrung (Nutzer) | UIM; UIF | UI-I6 |
| F7-c Engine-Tag für Ortsfunktionen; F8-b räumliche Dungeonkarte; F9-b/c Anker/Haltung auf NPC-Karten | nicht empfohlen bzw. kanonwidrig; Nutzer wählte jeweils a | UIF | VERW-23 |
| F11 Smartphone/Touch | keine eigene Optimierung (Nutzer) | UIM F11; K276 §6 | FEST-08 |
| TTS | abgelehnt (Nutzer 29.11.) | STUI Z. 17 | VERW-15 |
| Dynamic Audio / Ambient | zunächst zurückgestellt | STUI Z. 39, 341 | UI-I7 |
| Bildgenerierung im Zug, Function Calling, ST-Quick-Replies, modellbefüllte Tracker, LLM-Ausdrücke | nicht vorgeschlagen / nicht sinnvoll | STUI | VERW-15 |
| Spielerwürfe per Knopf | später nicht vorgeschlagen | STUI §4; CRAFT #3 | VERW-15 |
| Popup-Dialog für Gebühr/Aufgabe; „Untersuchen“ typisiert; Engine-Angebote als Auswahltyp | offen | UI01 Z. 294; UI3 §3.4–3.5 | UI-24 |
| **.276 bewusst ausgelassene R3/R4-Punkte** (C5 Systemaktion als Zug, N1 Dungeonräume als Ziel, N2, N5, N7, C11 Reiterverdichtung) | „nach Spieltest“ | K276 §6; F275 | UI-22 |
| **GPT-01 bis GPT-05** (anderer Dungeon endet am Tor; Räume als Ziele; Zwischenfortschritt in Zugkarte; Mengenwahl bei Stapeln; liegengelassene Gegenstände/Ebenenfortschritt auf Karte) | für User21 erhalten | G276 Z. 21–28 | UI-22 |
| **F275 §9 Architekturfragen** (Laufweg als ein Wert; Zugkarte nur aus gebuchten Ergebnissen; **Obhut von Bodenobjekten als Zustand**; Zeitbuchung für Systemaktionen; **Aktionsverzeichnis als Grundlage für UI-I1–I8**; Hidden-State-Differenzproben) | kein Auftrag | F275 §9 | WELT-14, UI-23, PROZ-02 |
| VN-Sprites/Expressions als Spielgefühltest | klein, kein Produktpatch; LLM-Ausdrücke nicht sinnvoll | CRAFT #8; STUI | VERW-15 |

## D.7 Befund

- Die Forschungsberichte enthalten **viele ausdrücklich offen gelassene Nutzerentscheidungen** (Monsteranalyse 3–8, PULSE §10.1/10.2, Welt-Swipe, Memorykorrektur-Umfang, Kleinzahlungsgrenze). Sie stehen in keinem Entscheidungsregister und werden nur gefunden, wer den Einzelbericht kennt.
- Eine **vom Nutzer bestätigte Richtung** (A200 §9: „einsehbares und gezielt korrigierbares NPC-Memory“) ist weder umgesetzt noch in `04`/`07` geführt. UI-I3 ist ausdrücklich nur lesend.
- Reviewer-Ablehnungen (Tagesroutinen als Engine-Zustand, Narration+Deltas in einem Aufruf) widersprechen teils noch offen geführten Ideen. Das Register sollte Reviewer-Einwände neben dem Status zeigen, ohne sie als Nutzerentscheidung auszugeben.
