# Avereth – Forschung F: Langzeitstabilität, Performance und nachhaltige LLM-Architektur

**Stand 30.11.2026 · Produktbasis .277 (`cd5a9536642524b8cb8e47140aae1e6258445928`) · Forschung, keine Produktimplementierung.**
Keine Kanon- oder Produktänderung, keine kostenpflichtigen Providerrequests, keine neuen Remote-Branches. **Nach GPT-Gegenreview: Nutzerentscheidungen und Registerübernahme bestätigt (§9.6/9.8).** Die parallel entstandene Version .278 (technisch abgenommen am 30.11., [Abnahme](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)) und der [Claude-Gegenreview User22](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) wurden nicht verändert und nur zum Abgleich gelesen.

> **Korrekturhinweis 01.12.2026:** [Fachplan F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) (§2, §5.3, §6.1) korrigiert auf .279 mit Gegenproben fünf Aussagen dieses Berichts:
> 1. Je erzähltem Zug laufen mindestens **fünf** verifizierte Speicherungen, nicht drei. SillyTavern speichert zweimal selbst, und die Erweiterung leitet diese Speicherungen durch ihren verifizierten Pfad. Die hochgerechnete Hostzeit je Zug steigt damit auf ≈ 9–16 s (1.000 Nachrichten), ≈ 29–36 s (2.500) und ≈ 56 s (5.000).
> 2. Rekonstruierbare Anzeigen machen samt ihrer Swipe-Kopien **50–62 %** der Chatdatei aus, nicht 25–30 %.
> 3. Die physischen Nullfelder der Extractor-Antworten liegen bei **3,8–4,1 %** (≈ 0,4 s je Aufruf). Die hier genannten 11,7–15,4 % (≈ 1,5–2 s) wurden am vom Parser normalisierten `extraction.raw` gemessen. Fehlt ein verschachteltes Nullfeld, verwirft der Parser das ganze Delta.
> 4. Der „Begleiterblock“ ist seit .278 (C-0) geteilt: Die Mechanik (`companions`) wird nie verdrängt. Verdrängt werden PARTY AGREEMENTS und die Personenkontinuität.
> 5. Bei Verträgen mit `count_rule` lehnt die Engine `alternative` ab. Dort ist es kein schützenswertes Signal.
>
> Einzelkorrekturen zu Codestellen stehen in [Beleg 01 des Fachplans](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/belege/01_F1_REVISIONSMATRIX.md) (letzter Abschnitt). Der übrige Text dieses Berichts bleibt unverändert.

[Belege, Werkzeuge und Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) · [Roadmap F](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) · [Register TECH/PLAN](../ideenregister/REGISTER.md)

---

## 0. Kurzfassung

**Die vier wichtigsten Befunde**

1. **Die Spielzeit pro Zug wird heute fast vollständig von den Modellen bestimmt, nicht von der Engine.** Im natürlichen User22-Lauf (.277, GLM-5.3-Flash, `stream:false`, Featherless-Route) braucht der Extractor im Median 29,7 s. Seine Dauer folgt der **Ausgabelänge** (≈ 6 s fest + ≈ 53 ms je Ausgabetoken, Theil-Sen-Schätzung über 24 Aufrufe), kaum der Eingabelänge. Die Engine selbst braucht bei 63 Nachrichten 2–22 ms je Zug.
2. **Rund 81–84 % aller Eingabetokens sind byteidentische Präfixe, und kein einziges wird gecacht.** In User21 (.276) und User22 (.277) sind die Prompts von Planner, Narrator und Extractor zu 76–92 % ein über alle Aufrufe derselben Rolle gleicher Anfang. Gemeldet wurden 0 gecachte Tokens bei 1,66 Mio. Eingabetokens. Das ist der größte **theoretische** Kostenhebel. Er hängt am Provider bzw. Tarif, nicht am Code.
3. **In langen Kampagnen wird nicht der Fold zum Engpass, sondern die vollständige Chat-Persistenz.** Jede verifizierte Speicherung (`src/v4/action_persistence.js`) klont den ganzen Chat zweimal, bildet etwa fünf kanonische Gesamtsignaturen und überträgt den ganzen Chat dreimal (Vorab-Lesen, Schreiben, Rücklesen). Gemessen (nur CPU, ohne Netz) kostet eine Speicherung 0,16 s bei 63 Nachrichten, 0,8–1,1 s bei 500, 1,7–3,1 s bei 1.000, 5,5–6,3 s bei 2.500 und 10,5 s bei 5.000 Nachrichten. Mit mindestens drei Speicherungen je Zug ergibt das eine Hostzeit je erzähltem Zug von 2,5–3,5 s bei 500 Nachrichten, 5,5–10 s bei 1.000, 18–23 s bei 2.500 und ≈ 35 s bei 5.000 (§2.2). Ein Chat wächst um rund 13–18 KB je Nachricht. Davon sind nur rund 21 % Ereignisse; rund 38 % sind die Swipe-Kopie, die SillyTavern selbst anlegt, und rund 25 % abgeleitete Anzeigen (Display, HUD).
4. **Lange Kampagnen kosten Kontinuität, bevor sie Zeit kosten.** Die Planner- und Extractor-Kataloge wachsen ohne Obergrenze mit bekannten Orten, gehaltenen Gegenständen und Verträgen, bei 2.500 Nachrichten um ≈ 3.700 und bei 5.000 um ≈ 4.650 Tokens je Extractor-Aufruf. Der budgetierte Erzählerblock bleibt im Rahmen. Ab ≈ 1.000 Nachrichten verwirft er aber auch bei natürlicher Szenengröße in den Profilen `party`, `quest`, `erinnerung` und `mixed` in 67–80 % der Züge den Begleiterblock, die Personenkontinuität in 20–70 %. Ursache sind höher eingestufte, mitwachsende Abschnitte, vor allem die festen Questanweisungen aktiver Verträge, dazu Populationen und Figurenkarten (§2.4). Im begegnungsreichen Profil `npc` sind es nur 3–27 %.

**Tragfähigkeit langer Kampagnen** (Langläufe in 9 Profilen bis 5.000 Nachrichten, §2.2, §8.2):
- **Konsistenz:** Die Engine bleibt konsistent. Die Invariantenprüfungen fanden in allen Langläufen bis 5.000 Nachrichten keine Verletzung, und das Neuladen war in allen 41 Momentaufnahmen bytegleich. Ein Swipe kostet auch bei 5.000 Nachrichten nur 240 ms, eine Edit-Neufaltung 77 ms.
- **Grenze:** Begrenzend ist die Hostzeit der Ganzchat-Speicherung. Auf der persönlichen Route wird sie ab ≈ 2.500 Nachrichten erheblich (≈ 30 % der Modellzeit), bei 5.000 Nachrichten sind es ≈ 35 s je Zug und damit mehr als die Hälfte der Modellzeit. Auf einer schnellen Route mit Streaming verdoppelt sie die Wartezeit schon ab ≈ 1.000 Nachrichten.

**Was davon belastbar und was theoretisch ist** steht je Hebel in [§9.2](#92-belastbare-und-theoretische-einsparpotenziale). Der Kern: Nachgewiesen sind die Verteilungen (Prompt-Anatomie, Extractor-Ausgabe, Speicherzusammensetzung) und die Offline-Kosten der Engine-Pfade. Theoretisch sind alle Aussagen über Modellqualität bei veränderten Prompts oder Schemata. Diese brauchen einen bezahlten, kontrollierten A/B-Vergleich, den dieser Auftrag nicht enthält.

**Empfehlung in einem Satz:** Kurzfristig messen und Provider-/Streaming-Einstellungen klären (Nutzerentscheidung), mittelfristig die Persistenz und die Ganzchat-Fingerabdrücke entschlacken und den Extractor um nachweislich wirkungslose Ausgabe kürzen (mit A/B), langfristig eine geprüfte Checkpoint-Faltung und eine optional getrennte Zustandsablage. Kein Rewrite.

---

## 1. Ausgangslage, Abgrenzung und Methode

### 1.1 Verifizierter Stand

| Referenz | Stand bei Auftragsbeginn |
|---|---|
| `main` | `ca01c709` (User22-Originale archiviert). Während der Arbeit hinzugekommen: `40cab0a1` (.278 technisch abgenommen), `46401291` (Claude-Gegenreview User22), `40ec3e1f` (Forschung J), `f93cac1c` (Forschung I) sowie `dcd71096` und `633d48e3` (bestätigte Entscheidungen zu I und J im Register). Alle wurden vor jedem Push eingearbeitet, nichts davon verändert. |
| Entwicklungsbranch | `experiment/211-openrouter-helper-single-runner` @ `d3887115` (.278). Für diese Forschung nicht verwendet. |
| **Produktbasis dieser Forschung** | **.277 `cd5a9536`**, als lokaler, losgelöster Worktree ausgecheckt (`git worktree add --detach`). Kein Remote-Branch. |
| SillyTavern | 1.19.1, Release `82b64a45c` (laut User22-Export). Quelltext derselben Version zum Lesen nachgeladen (öffentliches Repository, Tag 1.19.1). |

Einen früheren Abschlussbericht zu Forschung F gab es nicht. Die Roadmap ([07](../07_ROADMAP_NACH_10B_ENTWURF.md)) führt F als „Performance nach UI-Ausbau“. Das Register ordnet ihr vor allem TECH-01, -02, -03, -05, -06, -07, -09, -10, -11, -15, -16, -17 sowie PLAN-05 und PLAN-07 zu.

### 1.2 Bereits abgeschlossene Forschung, die nicht wiederholt wird

Die folgenden Ergebnisse gelten weiter. Sie werden nur verlinkt und, wo nötig, mit .277-Daten fortgeschrieben.

| Thema | Ergebnis | Quelle |
|---|---|---|
| Rollenmessung, Reasoning-Anteil, Latenz folgt Ausgabelänge | Spearman ρ X 0,81 / N 0,75 / P 0,49 zur Ausgabelänge, kaum zur Eingabe | [.203 R1](AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md) |
| Streaming | Erster Satz im Paarvergleich −11,25 s (Featherless); persönliche Läufe blieben `stream:false` | [Zyklus 2](AVERETH_203_PERFORMANCE_ZYKLUS2_2026-11-19.md), [natürlicher A/B](AVERETH_203_NATUERLICHER_FEATHERLESS_AB_2026-11-19.md) |
| Featherless-Cache | User04 54 % Treffer, danach 0/64 und 0/86; Tarif „Chat“ schließt automatisierte Benchmarks aus | [Cache Zyklus 2](AVERETH_203_FEATHERLESS_CACHE_ZYKLUS2_2026-11-19.md) |
| Kompaktes X-Format (X2) | −24,5 % sichtbare Ausgabe offline, aber in 3 natürlichen Paaren abweichende Welten; aus | [Integration B1/X1/X2](AVERETH_203_PERFORMANCE_INTEGRATION_B1_X1_X2_2026-11-19.md) |
| X-Skip bei leeren `expectedKeys`, Modul-Router | Alle 17 betroffenen Zustände wichen ab; Router NO-GO | [Zyklus 3](AVERETH_203_PERFORMANCE_ZYKLUS3_2026-11-19.md), [Suite](AVERETH_203_OPTIMIERUNGSSUITE_2026-11-19.md) |
| N+X in einem Aufruf | 67,3 % statt 87,4 % semantische Treffer | [.203 R1](AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md) |
| Synthetische Katalog-Skalierung | +1.000 Geschwisterorte: Extractor-Request 209 KB | [.262 Abnahme](AVERETH_262_RANGFAEHIGES_FUNDAMENT_ABNAHME.md) |
| Fold bis 843 Nachrichten, Projektion | Fold 20–28 ms, `actionPrefix` 74–118 ms; +1 Zug aus Schnappschuss 6 ms | [UI-Masterplan §7](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md), [Messung .270](ui_masterplan/ergebnisse/fold_messung_270.txt) |
| Architektur- und Validierungsaudits | Kein Rewrite; Rückbau nur nach Nutzungskarte | [Fable-Audit](ARCHITEKTUR_AUDIT_10B_FABLE.md), [Validierung .251](AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md), [Gesamtarchitektur .261](AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md) |
| Erzähler-Engineblock | Budget 1400, über 1.070 Züge keine Pflichtangabe verdrängt; C-0 +40 Extractor-Tokens | [.278 §4.4](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) |

**Offen gebliebene Fragen, die dieser Bericht bearbeitet:** Langlauf über 300 Nachrichten (TECH-16), Fold- und Promptwachstum (TECH-02, TECH-05), Chatspeicher-Diät, Extractor-Skip und kompakte Ausgabe als kontrollierbare Varianten (TECH-06), Provider-Cache-Fortführung (TECH-07), Modell- und Schemaexperimente (TECH-11), Invariantenprüfer, Altpfade (TECH-03) und die Validierungsreste (PLAN-05).

### 1.3 Methode und Evidenzklassen

| Klasse | Inhalt | Kennzeichnung |
|---|---|---|
| **A Originaldaten** | User22 (.277) und User21 (.276): physische ST-Requests und Antworten aus den ST-Logs (58 bzw. 74 Requests); 1.082 archivierte natürliche Extractor-Antworten aus 78 Läufen der Builds .222–.277 | „gemessen (Original)“ |
| **B Offline-Messung** | Realer .277-Code im losgelösten Worktree, mit geskripteten Modellantworten; synthetische Langkampagnen 100–5.000 Nachrichten; Profile, Fold-Varianten, Speicherkosten | „gemessen (offline)“, CPU dieses Rechners |
| **C Codeanalyse** | Produktcode .277 und SillyTavern 1.19.1 | „Code“ mit Datei:Zeile |
| **D Externe Quellen** | Providerdokumentation und Fachliteratur | „extern“ |
| **E Hochrechnung** | Aus A–C abgeleitet, nicht selbst gemessen | „theoretisch“ |

Bytes, Zeichen und Tokens werden getrennt. Tokenwerte stammen aus der `usage` der Provider. Zeichen/Token je Rolle: Planner 4,0, Extractor 4,3, Narrator 4,6 (User22).

**„Persönliche Route“ / „Featherless-Route“:** Die persönlichen Läufe liefen nach den früheren Messungen über Featherless ([Vergleiche .204–.213](../testrun_10b/durchschnittsmessungen/archiv/VERGLEICHE_204_BIS_213.md)). Im User22-Log steht kein Anbieter; die Modellkennung `zai-org/GLM-5.3-Flash` und `stream:false` passen dazu. Die OpenRouter/Wafer-Werte stammen aus den automatisierten Serien.

---

## 2. Langzeitkampagnen und Skalierung

### 2.1 Werkzeug: Kampagnenregie auf der echten Engine

[`werkzeuge/kampagnen_regie.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/kampagnen_regie.mjs) spielt Kampagnen durch den Produktpfad von `index.js`: Spielernachricht → `prepareGenerationAsync` → Erzählerantwort → `processReplyAny` → `runExtraction`. Die Modellantworten sind geskriptet und werden aus dem gefalteten Zustand gewählt:

- **Planner:** `go`, `guild.register`, `offer.accept`, `board.read`, `quest.accept`, `quest.turn_in`, `activity`, `use_skill`, `give`, `#party invite`.
- **Extractor:** `person.new`, `learn`, `fact`, `memory`, `thread`, `arrive` mit neuen Orten, `place.reported`, `offer`, `bid`, `creature.new` mit gebundener Population, `time`.
- **Brettgenerator:** im echten Generatorformat; Vorlage ist die User22-Antwort.

Erzählprosa besteht aus echten Absätzen der archivierten Läufe User17–22. Alles ist reproduzierbar (gleiche Engine, gleiches Profil, gleicher Seed, gleiche Länge).

**Realismusprüfung (gemessen):**

| Prüfgröße | Synthetisch | Natürlich |
|---|---|---|
| Planner-Prompt | 55.419 Zeichen, Nutzerteil 7.702 (`mixed`, 300 Nachrichten, Median der letzten 30 Aufrufe) | User22: 53.850 |
| Extractor-Prompt | 65.244 Zeichen, Nutzerteil 11.182 | User22: 64.588 |
| Chatgröße | 15,2 KB/Nachricht | User22: 18,2 KB |
| Abgelehnte Deltas | 0–10 je Lauf mit 500–1.259 Zügen (unter 1 % der Züge) | User22: 32 in 27 Zügen |

Die Kampagnen sind damit eher konservativ: weniger Ablehnungen, keine Swipes, keine Dungeonläufe.

**Profile.** Die Gewichtungen stehen im Skript.

| Profil | Schwerpunkt |
|---|---|
| `mixed` | Mischung aller Szenenarten |
| `kampf` | Kämpfe, Gruppen ab Stufe 3 |
| `npc` | viele Begegnungen |
| `party` | Begleiter |
| `handel` | Angebote, Käufe, Verkäufe |
| `reisen` | viele Orte und Dörfer |
| `quest` | Brett, Jagd, Abgabe |
| `gegenstaende` | Gegenstände und Weitergabe |
| `erinnerung` | viele Erinnerungen |

**Grenzen:**
- **Keine Living-Dungeon-Läufe.** Kampf-Encounter mit Gruppen kommen vor; Dungeons werden aus den Originalen kalibriert (gemessen, Zustand je Nachricht gefaltet):

  | Lauf | im Dungeon | außerhalb |
  |---|---|---|
  | User22 (.277) | 21,8 KB und 11,3 Ereignisse je Nachricht (30 Nachrichten) | 14,4 KB und 6,6 (32) |
  | User21 (.276, vier Begleiter) | 27,0 KB und 19,4 Ereignisse (20) | 15,7 KB und 9,3 (28) |

  Eine Kampagne mit wiederholten Dungeonbesuchen wächst damit 1,5–1,7-mal so schnell in Bytes und 1,7–2-mal so schnell in Ereignissen. Sie erreicht die größenabhängigen Schwellen der Speicherung (§2.2, §6.2) entsprechend früher, etwa die Hälfte der Nachrichten bei reinen Dungeonphasen.
- **Keine UI, keine Swipes, kein SillyTavern.** Diese Kosten werden getrennt modelliert (§2.2, §6).
- **Generatorfehler in der ersten Version:** Namensvetter ohne `distinct_from` führten zu `npc_identity`-Ablehnungen. Behoben vor den Langläufen.

### 2.2 Ergebnisse der Langläufe (gemessen, offline)

**Messbedingungen:**
- Node 22 auf 4 Kernen. Gemessen ist reine CPU-Zeit, ohne Browser, Netz und ST-Server.
- Ein Teil der Messungen lief neben einem noch arbeitenden Generator. Die Größenordnungen sind belastbar, Einzelwerte schwanken um etwa ±30 %.
- Die Werte bei 5.000 Nachrichten stammen aus einer nacheinander ausgeführten Wiederholung. Die erste Messung lief parallel zu drei anderen und lag 10–60 % höher (Rohdaten `rohdaten/langlauf/parallel_5000/`).
- Grundlage sind 41 Momentaufnahmen aus 9 Profilen (§2.1). Die Spannen unten reichen über die Profile, bei 5.000 Nachrichten gibt es nur `mixed`.
- Vollausgabe je Momentaufnahme: [`rohdaten/langlauf/tabellen.md`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/langlauf/tabellen.md). Die JSON-Einzelwerte liegen in `rohdaten/langlauf/messung/`, die Zugkosten in `rohdaten/langlauf/zugkosten.jsonl`. Beide Tabellen dieses Abschnitts erzeugt [`kerntabelle.py`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/kerntabelle.py).

**Begriffe in den Tabellen:**
- **Eine Speicherung:** die CPU-Arbeit einer verifizierten Speicherung.
- **Engine-Arbeit:** ein erzählter Zug ohne Modell, ohne Speicherung und ohne UI, als Median aus drei Zügen.
- **Swipe:** Neufaltung nach dem Wechsel der letzten Antwort.
- **Edit-Neufaltung:** Faltung bis zur bearbeiteten Nachricht.
- **RSS:** Speicherbedarf des Node-Prozesses mit geparstem Chat und Zustand.

**Kernwerte je Kampagnenlänge:**

| Nachrichten | Profile | Chat | Ereignisse | Zustand | Fold | Engine-Arbeit je Zug | eine Speicherung | Laden | Swipe | Edit-Neufaltung | RSS |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 63 (User22, echt) | – | 1,1 MB | 551 | 67 KB | 8 ms | 0,09 s | 0,16 s | – | – | – | – |
| 100 | 9 | 1,3–1,5 MB | 519–638 | 56–76 KB | 3–7 ms | 0,05–0,09 s | 0,16–0,27 s | 17–26 ms | 3–4 ms | 1–2 ms | 81–90 MB |
| 300 | 9 | 4,3–4,7 MB | 1.685–2.029 | 127–194 KB | 8–28 ms | 0,12–0,20 s | 0,47–0,70 s | 55–96 ms | 10–31 ms | 3–10 ms | 134–151 MB |
| 500 | 9 | 7,2–8,3 MB | 2.846–3.393 | 211–304 KB | 17–48 ms | 0,20–0,31 s | 0,77–1,08 s | 83–159 ms | 16–48 ms | 5–11 ms | 171–180 MB |
| 1.000 | 9 | 15,0–18,2 MB | 5.709–7.527 | 422–623 KB | 39–118 ms | 0,38–0,74 s | 1,7–3,1 s | 177–325 ms | 42–80 ms | 11–36 ms | 240–272 MB |
| 2.500 | 4 | 39,5–44,9 MB | 15.838–21.286 | 1,0–1,5 MB | 92–240 ms | 1,2–4,0 s | 5,5–6,3 s | 0,50–0,84 s | 104–220 ms | 37–70 ms | 451–500 MB |
| 5.000 | 1 | 88,9 MB | 34.064 | 2,5 MB | 262 ms | 3,3 s | 10,5 s | 1,06 s | 240 ms | 77 ms | 871 MB |

**Speichern und Neuladen** ergaben in **allen** Momentaufnahmen einen bytegleichen Zustand.

**Weitere Pfade (gleiche Messung):**

| Pfad | 1.000 Nachrichten | 2.500 Nachrichten | 5.000 (`mixed`) |
|---|---:|---:|---:|
| Regenerate (wiederverwendeter Record, Neufaltung) | 29–85 ms | 86–167 ms | 232 ms |
| UI-Projektion nach einem neuen Zug | 17–27 ms | 53–76 ms | 98 ms |
| 50 Personensuchen nach Namen | 0,1–0,9 ms | 1,1–3,4 ms | 3,5 ms |

Ortssuchen sind noch billiger. Eigene Indizes für Personen und Orte lohnen sich deshalb nicht.

**Wachstum:**
- **Linear je Nachricht:**

  | Größe | Zuwachs je Nachricht |
  |---|---|
  | Chat | 13–18 KB. Datensätze werden mit wachsendem Zustand etwas größer (HUD, Anzeige, `outcome.recorded`). |
  | Ereignisse | 6–7, `kampf` 8,5 |
  | Zustand | 0,4–0,6 KB, vor allem Episoden-Erinnerungen |

- **Linear je Vorgang, damit quadratisch über die Kampagne:**
  - Fold;
  - `historyKey`;
  - `actionPrefix` (90–160 ms bei 1.000 Nachrichten, 270–390 ms bei 2.500, 567 ms bei 5.000);
  - Speicherung;
  - Laden.
- **Kampfreiche Kampagnen** kosten je Zug mehr Engine-Arbeit. Bei 2.500 Nachrichten braucht `kampf` 4,0 s, die übrigen Profile 1,2–1,4 s. Ursache sind die großen Kampfschnappschüsse in `encounter.updated`. Dungeonreiche Kampagnen wachsen 1,5–1,7-mal so schnell in Bytes (Kalibrierung §2.1).
- **Der Fold allein ist nicht das Problem.** Swipe, Regenerate und Edit bleiben auch bei 5.000 Nachrichten unter 0,25 s (Swipe 240 ms, Regenerate 232 ms, Edit 77 ms).

**Hostzeit je erzähltem Zug (Schätzung):** Engine-Arbeit plus drei verifizierte Speicherungen (Mindestzahl nach Code, §6.2). Die Spannen gelten je Profil.

| Nachrichten | Profile | Engine | 3 Speicherungen | Hostzeit je Zug |
|---:|---:|---:|---:|---:|
| 100 | 9 | 0,05–0,09 s | 0,48–0,81 s | **0,54–0,89 s** |
| 300 | 9 | 0,12–0,20 s | 1,4–2,1 s | **1,6–2,2 s** |
| 500 | 9 | 0,20–0,31 s | 2,3–3,2 s | **2,5–3,5 s** |
| 1.000 | 9 | 0,38–0,74 s | 5,1–9,3 s | **5,5–10,0 s** |
| 2.500 | 4 | 1,2–4,0 s | 16,6–18,8 s | **17,8–22,8 s** |
| 5.000 | 1 | 3,3 s | 31,6 s | **35,0 s** |

Diese CPU-Zeit fällt im Browser auf dem Hauptthread an, dazu kommen Netz und ST-Server. Der Spielerrechner ist laut UI-Masterplan langsamer als dieser Rechner.

**Bewertung gegen die Wartezeitziele (TECH-09: 20/30/40/< 60 s je Zugart, unverbindlich):**
- **Persönliche Featherless-Route:** Die Modellzeit beträgt ≈ 60–70 s je Zug (P+N+X, `stream:false`). Die Hostzeit liegt bei 500 Nachrichten bei rund 5 % davon, bei 1.000 bei 8–15 %, bei 2.500 bei 25–35 % und bei 5.000 (`mixed`) bei 50–60 %. Ein erzählter Zug dauert dann zusammen ≈ 95–105 s.
- **Schnelle Route mit Streaming:** Auf OpenRouter oder Wafer ist der Zug bis zur sicheren Folgeeingabe nach ≈ 8–10 s bedienbar. Schon bei ≈ 1.000 Nachrichten verdoppelt die Hostzeit diese Wartezeit.

**Speicherzusammensetzung (gemessen, `messung.mjs`, `mixed`, 300 Nachrichten, 4,5 MB):**

| Anteil | Bytes | % |
|---|---:|---:|
| Swipe-Kopie des aktiven `extra` (SillyTavern-Datenmodell) | 1.869.464 | 41 |
| `extra.display_text` (gerenderte Anzeige) | 755.262 | 17 |
| `avereth.hud` (gerenderte HUD-Ansicht) | 604.037 | 13 |
| `avereth.events` (Eventlog, die eigentliche Wahrheit) | 572.857 | 13 |
| Nachrichtentext und Swipe-Texte | 275.937 | 6 |
| Telemetrie (`narration`, `extraction`, `plan`, `ir`, `interp`, `perf`) | ≈ 335.000 | 7 |

Im echten User22-Chat (1,15 MB, 63 Nachrichten) ist es ähnlich:

| Anteil | % |
|---|---:|
| Ereignisse | 21 |
| Swipe-Kopie | 38 |
| Display | 16 |
| HUD | 9 |

**Größte Eventtypen nach Bytes:**
- User22: `outcome.recorded` 24 %, `encounter.updated` 16 % (9,5 KB je Kampfschnappschuss), `encounter.started` 9 %.
- Synthetisch: zusätzlich `memory.recorded` (eine Episode je Zug durch die Engine).

**Engine-Kosten eines Zuges bei 1.000 Nachrichten** (gemessen, `zugprofil.mjs`, ohne Modell, ohne Speicherung, ohne UI):

| Kennzahl | Wert |
|---|---|
| Gesamt je Zug | 0,38–0,74 s (9 Profile) |
| Voll-Folds je erzähltem Zug | 6 |
| Foldzeit je Zug | 0,14–0,34 s |

CPU-Profil über fünf Züge (3,0 s):

| Anteil | Ursache |
|---|---|
| 26 % | `structuredClone` |
| 17 % selbst, 26 % inklusive | `historyKey` (`runtime.js:1047`): serialisiert den ganzen Chat bei jeder Aktualitätsprüfung neu |
| 8 % | Garbage Collector |
| 8 % | `hash32` (jeder Fold hasht jeden Antworttext neu) |

Die Speicherkosten wachsen proportional zur Chatgröße (Kernwerte oben). Weil jeder Spielzug mehrere Speicherungen auslöst (§6.2), wachsen die Gesamtkosten einer Kampagne **quadratisch** mit ihrer Länge.

### 2.3 Hypothetische Zusatzlast der Fachpläne B–E und G

**Kennzeichnung: hypothetische Zustandslast, keine vorhandene Produktmechanik.** [`werkzeuge/hypothese_bg.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/hypothese_bg.mjs) setzt die Datensätze der Fachpläne als minifizierte JSON-Beispiele an (Größen und Quellzeilen im Skript und in [Beleg 02](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/belege/02_FACHPLAENE_ZUSTANDSLAST.md)). Mengen leitet es aus der gemessenen Kampagne ab: Kämpfe, Gespräche, Brettlesungen, Begegnungen. Die Raten sind Annahmen, weil die Pläne keine nennen.

Ergebnis für `mixed`:

| Nachrichten | Zustand | Eventlog | Fold |
|---:|---|---|---|
| 1.000 | +63 KB (+12 % von 524 KB) | +73 KB (+4 % von 1,9 MB) | ≈ +2 ms |
| 2.500 | +118 KB (+9 % von 1,3 MB) | +136 KB (+3 % von 4,9 MB) | ≈ +4 ms |
| 5.000 | +205 KB (+8 % von 2,5 MB) | +233 KB (+2 % von 9,9 MB) | ≈ +8 ms |

Die größten Posten:
- **Hinweisversion je angebotener Identität** (B, Form noch offen): einziger Posten ohne festgelegte Obergrenze; hier zählt jede Person und jeder Ort einmal.
- **Questanker je Vertrag** (D).
- **Weltanker bei erstem Kontakt** (G).

**Bewertung:** Für Speicher und Fold sind die Pläne unkritisch. Sie vergrößern den Zustand um 8–12 % und das Eventlog um 2–4 %. Kritisch kann die **Kontextseite** werden. Zwei Bedingungen müssen gelten:
- Anlasszeilen bleiben gedeckelt. Die Pläne sehen das vor: G 887, C 80, B 167.
- Anker und Vorhaben erscheinen nicht ungebremst in den Katalogen PLACES, OBJECTS und KNOWN CONTRACTS von Planner und Extractor, deren Größe heute schon mit der Kampagne wächst (§3.3).

Offen und zu entscheiden: die Form der B/C-Hinweisversion je Identität, B 130 / C 362.

### 2.4 Promptwachstum über die Kampagnenlänge (gemessen, offline)

**Planner und Extractor: der dynamische Teil wächst in jedem Profil.**

Median der Nutzerteile in Zeichen, aus den protokollierten Aufrufen der Langläufe ([Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/langlauf/promptwachstum_aus_calls.json)). Der statische Systemteil bleibt konstant (≈ 47.700 bzw. 54.100 Zeichen).

| Profil | P bei 100 | P bei 1.000 | P bei 2.500 | X bei 100 | X bei 1.000 | X bei 2.500 |
|---|---:|---:|---:|---:|---:|---:|
| mixed | 8.349 | 12.263 | 17.802 | 10.685 | 18.217 | 26.671 |
| npc | 6.841 | 9.835 | 12.181 | 9.030 | 14.235 | 17.688 |
| party | 7.267 | 14.389 | – | 9.202 | 19.464 | – |
| handel | 7.411 | 13.421 | – | 9.171 | 18.684 | – |
| quest | 7.389 | 12.390 | – | 9.426 | 17.057 | – |
| kampf | 8.792 | 10.811 | 12.109 | 10.461 | 14.859 | 17.532 |
| reisen | 6.168 | 11.484 | 7.369 | 8.234 | 18.081 | 11.301 |
| gegenstaende | 8.523 | 12.583 | – | 11.067 | 17.808 | – |
| erinnerung | 6.848 | 10.798 | – | 9.498 | 15.003 | – |

Bei `mixed` mit 2.500 Nachrichten trägt jeder Extractor-Aufruf rund 16.000 Zeichen (≈ 3.700 Tokens) mehr als zu Beginn, beim Planner sind es ≈ 9.450 Zeichen (≈ 2.350 Tokens). Bei 5.000 Nachrichten liegen die Nutzerteile bei 19.965 (P) und 30.668 Zeichen (X), also ≈ 20.000 Zeichen (≈ 4.650 Tokens) mehr je Extractor-Aufruf. Das Wachstum flacht ab: Von 2.500 auf 5.000 Nachrichten kommen nur +2.163 (P) und +3.997 Zeichen (X) hinzu.

**Welche Abschnitte wachsen** ([`katalog_wachstum.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/katalog_wachstum.mjs), ein Zug auf jeder Momentaufnahme, [Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/langlauf/katalog_wachstum.json)):

| Abschnitt | Wachstumstreiber | Beispiel |
|---|---|---|
| PLACES (P und X) | ≈ 60 Zeichen je gelistetem Ort. `catalogPlaces` (`catalog.js:108`) deckelt fast alle Teillisten (6 eigene Orte der Siedlung, 4 Städte, 2 Dungeons, 4 berichtete Orte). **Ungedeckelt sind nur Kinder und Geschwister des aktuellen Ortes:** Die Liste wächst mit der Erkundungsdichte eines Knotenortes, nicht mit der Kampagnenlänge an sich | `npc`: 823 → 5.012 Zeichen bei 17 → 84 bekannten Orten; `mixed` bei 5.000 Nachrichten 10.217 Zeichen bei 154 bekannten Orten; `reisen` (über Dörfer verteilt) bei 2.500 Nachrichten nur 7.369 / 11.301 Zeichen P/X-Nutzerteil |
| PLACE ANCESTRY (nur X) | wächst wie PLACES | `npc` 1.024 → 4.379 Zeichen; `mixed` bei 5.000 Nachrichten 8.926 |
| OBJECTS (P und X) | ≈ 107 Zeichen je gehaltenem Gegenstand | `handel`: 31 Gegenstände → 3.324 Zeichen |
| QUESTS / KNOWN CONTRACTS | mit Zahl der aktiven und gelisteten Verträge | `party` 1.000: 1.749 Zeichen |
| KNOWN PERSON CONTINUITY | begrenzt (Relevanzauswahl) | 330–762 Zeichen |

**Bewertung:** Damit ist der .262-Befund (1.000 Geschwisterorte) nicht mehr nur synthetisch: Auch ein realistisch strukturierter Langlauf vergrößert die Kataloge ohne Obergrenze, sobald ein Knotenort (Startstadt, Gildenstadt) viele erkundete Unterorte hat oder Alaric viele Gegenstände trägt. Für die Latenz der persönlichen Route ist das wenig, weil die Eingabe kaum Zeit kostet (§5.2). Für Kosten und künftige Cache-Präfixe zählt es.

**Narrator: Der Engineblock bleibt im Budget, verdrängt aber Kontinuität.**

[`kontext_verdraengung.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/kontext_verdraengung.mjs) liest die Produktdiagnose `context.diagnostics` (geliefert, verworfen, Überlauf) für die letzten 30 Spielerzüge jeder Momentaufnahme ([Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/langlauf/kontext_verdraengung.json)).

Kontrolle: Derselbe Zustand mit natürlicher Szenengröße, also Alaric, ein Begleiter und eine weitere Person. Damit wird ausgeschlossen, dass die größeren Gruppen der synthetischen Knotenorte das Ergebnis tragen; User22 hatte im Median 3 Anwesende, die Langläufe 4–5, an Gildenhallen bis 14.

| Kampagne | Begleiterblock `party` verworfen (voll / kleine Szene) | `npc_continuity` verworfen (voll / klein) | `present` verworfen (voll / klein) | Überlauf |
|---|---:|---:|---:|---:|
| npc 100 | 0 / 0 | 0 / 0 | 0 / 0 | 0 |
| party 100 | 0 / 0 | 4 / 3 | 1 / 1 | 0 |
| npc 1.000 | 19 / 3 | 7 / 1 | 19 / 0 | 1 |
| party 1.000 | 26 / **22** | 7 / 8 | 30 / 3 | 23 |
| quest 1.000 | 24 / **20** | 19 / **18** | 7 / 6 | 18 |
| erinnerung 1.000 | 30 / **24** | 26 / **19** | 30 / 2 | 10 |
| npc 2.500 | 24 / 8 | 10 / 4 | 23 / 0 | 4 |
| mixed 2.500 | 30 / **24** | 25 / **21** | 30 / 7 | 27 |
| mixed 5.000 | 24 / **21** | 22 / 6 | 30 / 3 | 11 |

Je Zelle von 30 Zügen.

**Befunde:**
- **`present`:** Das Verwerfen der Anwesendenliste hängt überwiegend an der Szenengröße. Die synthetischen Knotenorte übertreiben es.
- **Begleiterblock und Personenkontinuität:** In langen Kampagnen verwirft der Erzählerblock auch bei natürlicher Szenengröße den Begleiterblock in 67–80 % der Züge (`party`, `quest`, `erinnerung`, `mixed`), die Personenkontinuität in 20–70 %. Bei 100 Nachrichten geschieht das in höchstens 10 % der Züge.
- **Gegenprobe `npc`:** Das begegnungsreiche Profil verliert beides nur in 3–27 % der Züge. Bei 1.000 Nachrichten stand dort in keinem der 30 Züge ein Questabschnitt im Block. Bei 2.500 stand er in allen 30, und der Begleiterblock fiel in 8 von 30 Zügen weg. Die Verdrängung hängt also an der Summe der vorrangigen Abschnitte, nicht an einem allein.
- **Ursache:** Höher priorisierte Abschnitte wachsen mit der Kampagne. Angegeben ist der Mittelwert in Tokens je Zug über die letzten 30 Spielerzüge, 0 wenn der Abschnitt fehlt (Rohdaten `tokens_avg_per_turn`):

  | Abschnitt | 100 Nachrichten | 1.000–5.000 Nachrichten |
  |---|---:|---|
  | `quests` | 0–239 | 215–467, sobald ein Vertrag aktiv ist (`npc` 1.000: kein Vertrag, 0). Davon sind nach Code-Lesart ≈ 250 Tokens feste Anweisungstexte (ACTIVE QUEST MEMORY, QUEST PLAY, `context.js:938–946`) |
  | `world_populations` | 0–65 | 58–129 (`npc` 1.000: 0) |
  | `pc` | 61–76 | 77–166 |
  | `npc_compact` | 29–182 | 190–245 |

- **Bezug .277/.278:** Das ist ein Langzeiteffekt, den die .278-Messung über 1.070 kurze natürliche Züge nicht sehen konnte. Die .278-Abnahme zeigt dort, dass `present` schon in kurzen Läufen in 185 von 1.070 Zügen am Budgetrand entfällt. Er betrifft gerade die Begleiterkontinuität, die Fachplan C stärkt; .278 hat den Begleiterblock verändert und muss gesondert gemessen werden.

### 2.5 Nichtlineares Wachstum und Mehrfachverarbeitung (Zusammenfassung)

- **Linear je Zug, quadratisch über die Kampagne:** Voll-Fold (6× je erzähltem Zug), `historyKey` (mehrfach je Zug), `actionPrefix` (je HUD-Aktion, je Projektionsstand), verifizierte Speicherung (mehrfach je Zug: Klone, Signaturen, drei Übertragungen), die Text-Hashes jedes Folds, die Ereigniszählung der Statuszeile.
- **Unbegrenzt mit dem Spielinhalt:** PLACES und PLACE ANCESTRY (Kinder und Geschwister eines dicht erkundeten Knotenortes), OBJECTS (Inventar), QUESTS in Planner und Extractor; Episoden-Erinnerungen (eine je Zug) im Zustand.
- **Begrenzt (gut):** Narrator-Engineblock (Budget), Verlauf (4 Züge), Personenkontinuität für X, `pulse.recent`.
- **Mehrfachverarbeitung ohne Zusatznutzen:** derselbe Chat wird je Zug bis zu sechsmal vollständig gefaltet und mehrfach vollständig serialisiert, um dieselbe Frage zu beantworten: „Ist das noch derselbe Stand?“ (§7.2).

---

## 3. Informationsarchitektur und Kontextauswahl

### 3.1 Anatomie der physischen Prompts (gemessen, Original)

[`werkzeuge/st_log_parse.py`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/st_log_parse.py) liest die ST-Konsolenlogs ohne Auswertung von Code. Es repariert die cp850-Fehldekodierung der Windows-Konsole. [`prompt_anatomie.py`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/prompt_anatomie.py) misst je Rolle, Werte [User22 / User21](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/):

| Rolle | Aufrufe | Ø Eingabe (Tokens) | Ø Ausgabe | gemeinsames Präfix aller Aufrufe | gecacht |
|---|---:|---:|---:|---:|---:|
| Planner | 7 / 8 | 13.442 / 13.922 | 28 / 46 | 92,4 % / 89,5 % | 0 |
| Narrator | 25 / 31 | 11.394 / 11.420 | 429 / 432 | 77,1 % / 75,6 % | 0 |
| Extractor | 24 / 30 | 15.148 / 15.562 | 384 / 405 | 86,8 % / 83,7 % | 0 |
| **Summe** | 58 / 74 | 733.916 / 927.934 gesamt | | **84 % / 81 %** tokengewichtet | **0** |

Das gemeinsame Präfix *aller* Aufrufe einer Rolle ist die konservative Untergrenze dessen, was ein Präfix-Cache wiederverwenden könnte. Ein Cache braucht nur Gleichheit mit dem jeweils vorigen Aufruf.

**Statische Teile (Systemprompt, Zeichen):**

| Rolle | Statischer Teil | Größe | Gliederung |
|---|---|---:|---|
| Planner | Regeln und Befehle | 47.717 | Regeln 3.498 · Befehlsteil 38.911 (davon 12.318 eigentliche Befehlsspezifikationen, Rest Beispiele und nummerierte Regeln) · „Commands for that“ 5.112 |
| Extractor | Regeln und Delta-Katalog | 54.062 | Regeln 30.132 · Delta-Katalog 23.751 (37 Deltatypen) |
| Narrator | Stilteil, Erzählervertrag v4 als Kartenbeschreibung, Figurbeschreibung | 2.209 + 38.067 + 286 | Größte Vertragsabschnitte: ENGINE AUTHORITY 7.876 · „Keep in view and preserve“ 5.991 · QUEST FRICTION 2.134 |

**Dynamische Teile (Mittel je Aufruf, Zeichen, Anteil der Aufrufe mit diesem Abschnitt):**

| Rolle | Abschnitt | Zeichen | Anteil |
|---|---|---:|---:|
| Planner | BOARD | 2.580 | 43 % |
| | GEAR MARKET | 1.818 | 100 % |
| | RECENT | 705 | 100 % |
| | QUESTS | 543 | 14 % |
| | KNOWN SKILLS | 501 | 100 % |
| | PLACES | 494 | 100 % |
| | OBJECTS | 485 | 100 % |
| Extractor | BOARD | 2.683 | 29 % |
| | GEAR MARKET | 1.818 | 100 % |
| | REPLY | 1.512 | 100 % |
| | PLACES | 990 | 100 % |
| | PLACE ANCESTRY | 904 | 100 % |
| | OBJECTS | 757 | 100 % |
| | KNOWN CONTRACTS | 591 | 54 % |
| Narrator (Engineblock Ø 6.414) | RESOLVED THIS TURN | 1.272 | 28 % |
| | ACTIVE QUEST MEMORY | 1.170 | 36 % |
| | OFFICIAL GUILD OFFERS | 903 | 48 % |
| | QUEST PLAY | 821 | 36 % |
| | Verlauf der letzten 4 Spielerzüge | ≈ 4.900 | 100 % |

**Doppelungen:**
- **Rollenübergreifend:** Planner und Extractor teilen je Zug rund 3.000–3.600 Zeichen gleicher Zeilen, vor allem GEAR MARKET, FREE HELP, PLACES und OBJECTS. Narrator und Extractor teilen rund 600. Das ist inhaltlich begründet: beide brauchen den Katalog. Kosten entstehen nur, weil nichts gecacht wird.
- **Innerhalb eines Requests:** keine nennenswerten Wiederholungen (< 10 Zeichen).

### 3.2 Zuordnung: Herkunft, Bedarf und Dynamik der Promptbestandteile

Quellstellen per Volltextsuche im .277-Code ermittelt ([Beleg 03](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/belege/03_PROMPT_ZUORDNUNG.md) mit allen 101 gemessenen Abschnitten). Spaltenlegende:
- **Bedarf:** P/N/X = Planner/Narrator/Extractor; ● nötig, ○ nur situativ, – nicht nötig.
- **Wachstum:** begrenzt = durch Budget oder Situation; unbegrenzt = wächst mit der Kampagne.

| Bestandteil | Herkunft (Zustand → Baustein) | P | N | X | Dynamik | Wachstum | Darf nicht entfallen |
|---|---|:-:|:-:|:-:|---|---|---|
| Befehls-/Delta-Vokabular, Regeln, Beispiele | Content `commands.json`, `deltas.json` → `planner.js`, `extract.js` | ● | – | ● | statisch | – | Kernregeln der Spielerhoheit und Autorität |
| Erzählervertrag v4 | Kartenbeschreibung | – | ● | – | statisch | – | ENGINE AUTHORITY, PLAYER OWNERSHIP |
| GEAR MARKET | Content `gear.json` → `items.js:180` | ○ | – | ○ | statisch je Build | – | nur bei Handel |
| HERE / PRESENT / ALARIC | `s.scene`, `s.entities` → `catalog.js` | ● | ● | ● | je Zug | begrenzt | ja |
| PLACES | `s.places` (bekannt) → `planner.js:67`, `catalogPlaces` | ● | ○ | ● | je Zug | **unbegrenzt** (bekannte Orte) | Ziel-IDs für GO |
| PLACE ANCESTRY | `s.places` Elternkette + Population → `catalog.js:439` | – | – | ● | je Zug | **unbegrenzt** | Populationsbindung der Jagd |
| OBJECTS | `s.objects` (gehalten, hier) → `planner.js:64` | ● | ○ | ● | je Zug | **unbegrenzt** (Inventar) | Gegenstands-IDs |
| BOARD / KNOWN CONTRACTS / QUESTS | `s.quests`, `s.guild.boards` → `commands.js:1759`, `planner.js:116` | ○ | ○ | ○ | situativ (Halle) | begrenzt (5 Aushänge), QUESTS wächst mit aktiven | Vertrags-IDs |
| RECENT / RECENT ROUTE | `s.inputs`, letzte Wege → `planner.js:63,373` | ● | – | ○ | je Zug | begrenzt | Bezugsauflösung |
| KNOWN PERSON CONTINUITY | `npcContinuity` über Personen und Erinnerungen → `catalog.js:439` | – | – | ● | je Zug | begrenzt (Relevanzauswahl) | Wiederbegegnung ohne Doppel-NPC |
| Engineblock (RESOLVED, WHERE, Szene, Interlokutoren, Quests, Erinnerungen) | `buildContext` mit `retrieveRelevant`, Budget 1400/800 → `context.js` | – | ● | – | je Zug | **begrenzt** (Budget, [.278 §4.4](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)) | Mechanik dieses Zuges |
| Verlauf | ST-Chat, `projectPromptHistory` (4 Spielerzüge) | – | ● | – | gleitend | begrenzt | Gesprächskontinuität |
| PLAYER ACTIONS / REPLY / PLAYER MESSAGE | Ergebnis des Zuges → `world.js:2767`, `extract.js:221–226` | ● | ● | ● | je Zug | begrenzt | ja |
| QUEST OUTCOME CHECK | Anweisung je aktivem Vertrag → `extract.js:228` | – | – | ○ | je Zug (100 %) | wächst mit aktiven Verträgen | nur für erzählte Ziele (§4.3) |

### 3.3 Bewertung

- **Rollenabhängige Module.** Die Rollen sind bereits getrennt: P, N und X bekommen verschiedene Kataloge. Eine weitere Zerlegung nach Szene wurde in .203 als Modul-Router geprüft und wegen abweichender Welten verworfen ([Suite](AVERETH_203_OPTIMIERUNGSSUITE_2026-11-19.md)). Neu ist: Die statischen Teile sind zu ca. 77–92 % präfixstabil (Textpräfix, Tokenanteil geschätzt; kein garantierter Cache-Treffer). **Prompt-Caching und Modularisierung sind Gegenspieler.** Jede szenenabhängige Variante des Systemprompts teilt den Cache in mehrere kürzere Präfixe auf. Mit funktionierendem Cache kostet der statische Teil nur noch einen Bruchteil (extern: Lesepreis 0,1–0,5 × Eingabepreis, [OpenRouter](https://openrouter.ai/docs/guides/features/prompt-caching)); die Modularisierung brächte dann wenig und hätte ihr Qualitätsrisiko. **Empfehlung:** statische Teile stabil halten und an den Anfang stellen (heute schon so); nicht modularisieren, solange die Cachefrage offen ist.
- **Szenenabhängige Informationen.** Der Narrator ist schon budgetiert und relevanzgerankt (`retrieveRelevant`, `context.js:678`). Das ist der richtige Ansatz und wurde in .278 über 1.070 Züge geprüft.
- **Dynamische Kataloge von Planner und Extractor.** Sie sind **nicht budgetiert**. PLACES (über Kinder und Geschwister des aktuellen Ortes), PLACE ANCESTRY und OBJECTS wachsen mit der Erkundungsdichte eines Knotenortes und dem Inventar; .262 zeigte bei 1.000 Geschwisterorten 209 KB Extractor-Request, die Langläufe zeigen bei 5.000 Nachrichten ≈ +20.000 Zeichen je Extractor-Aufruf (§2.4). Das ist der einzige gemessene Pfad, auf dem Planner- und Extractor-Prompts mit dem Spielinhalt unbegrenzt wachsen. **Systematische Lösung:** derselbe Mechanismus wie beim Narrator, also Relevanzauswahl mit Budget. Vorrang haben das Ziel des Zuges, die aufgelösten Bezüge des Planners und die Orte auf dem Weg. Dazu eine Rückfrage statt eines Fehlers, wenn ein nicht gelisteter bekannter Ort genannt wird; die Ortsauflösung über `placeIdentity` gibt es schon.
- **Selektiver NPC-Abruf.** Er existiert für X (`npcContinuity`) und N (KNOWN PEOPLE, Karten). Er ist begrenzt und gut.
- **Questinformationen.** QUESTS und KNOWN CONTRACTS sind situativ. Die Extractor-Anweisung QUEST OUTCOME CHECK steht aber in 100 % der Aufrufe und lässt X auch Verträge bewerten, deren Erfüllung die Engine selbst zählt (§4.3).
- **Orte und Reiseverlauf.** RECENT ROUTE ist begrenzt. PLACE ANCESTRY wiederholt je Zug die ganze Elternkette jedes gelisteten Ortes. Sie ist für die Populationsbindung nötig, aber nur für Orte mit Population oder im Suchgebiet.
- **Wissensperspektiven.** Spielerwissen, Narratorwissen und Weltbestand sind getrennt (Kanon E1-B). Die Kataloge zeigen nur Bekanntes. Bei einer künftigen Katalogauswahl muss diese Trennung zuerst kommen; Relevanz darf nie Unbekanntes einblenden.
- **Weltanker und künftige Inhalte (G, D).** Die Pläne sehen Anlasszeilen vor, die zuerst entfallen (G 887). Für die Planner- und Extractor-Kataloge ist dagegen noch keine Obergrenze beschrieben; das sollte die D1a/G-M0-Planung festlegen (§9.5).
- **Konflikt kompakter Kontext gegen Kontinuität.**
  - Extern belegt: ChatRPG führte einen Rückgang der Geschichtsverfolgung darauf zurück, dass je Zug der ganze Spielzustand gesendet wurde ([arXiv 2502.19519](https://arxiv.org/abs/2502.19519)).
  - Intern belegt: Pflichtangaben sind wichtiger als Kürze ([.278 §4.4](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)).
  - Ergebnis: Auswahl ja, Kürzung als Selbstzweck nein (Leitplanke TECH-05).

**Systematische Auswahl statt weiterer Einzelregeln?** Ja, für die *dynamischen Kataloge*: Ein Budget mit Rangfolge ersetzt künftig Sonderfallzeilen. Nein, für die *Regeltexte*: Sie sind statisch, cachefähig und kanontragend. Ihre Länge kostet ohne Cache Geld, aber kaum Zeit (§5.2). Keine Schutzregel wird vorsorglich entfernt.

---

## 4. Extractor-Architektur und Schemaeffizienz

### 4.1 Strukturelle Ursache von Tokenmenge und Laufzeit

- **Eingabe.** ≈ 15.100–15.600 Tokens je Aufruf, davon 84–87 % statischer Teil: 30.132 Zeichen Regeln und 23.751 Zeichen Delta-Katalog. Der dynamische Teil (≈ 10.500 Zeichen) ist Katalog, Spielerzug und Antworttext.
- **Ausgabe.** Ø 384 Tokens (User22) für Inhalt plus Reasoning. Im Mittel 765 Zeichen JSON und 562 Zeichen Reasoning, das Reasoning macht also rund 42 % der Ausgabezeichen aus (`reasoning_effort: low`).
- **Laufzeit.** Die Dauer folgt der Ausgabe:

  | Quelle | Dauer |
  |---|---|
  | User22, Featherless | ≈ 6 s + 53 ms je Ausgabetoken (Theil-Sen; OLS 8,1 s + 61 ms, R² 0,64), Median 29,7 s, Maximum 82,6 s bei 1.196 Ausgabetokens |
  | Korpus, persönliche Läufe (93 Jobs) | Median 24,1 s |
  | Korpus, OpenRouter/Wafer-Serie (988 Jobs) | Median 3,7 s, gleiche Modellfamilie |

  Die Route bestimmt die Geschwindigkeit, nicht der Prompt. Das ist kein kontrollierter Vergleich (andere Builds und Szenen), aber ein sehr großer Abstand.

### 4.2 Was der Extractor tatsächlich liefert (gemessen, 1.082 natürliche Antworten)

[`werkzeuge/x_korpus.py`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/x_korpus.py) verbindet jede archivierte Extractor-Antwort mit dem Zug, der sie auslöste. Quelle: 78 Läufe, Builds .222–.277, ohne doppelt gezählte kumulative Exporte.

| Zugart (aus dem gebuchten Ergebnis) | Züge | Δ/Zug | leer | angenommen | Häufigste Deltas (angenommen) |
|---|---:|---:|---:|---:|---|
| Reise/GO | 541 | 3,81 | 0,6 % | 84 % | arrive 539 (512), fact 339 (275), time 210 (206), thread 201 (191), creature.new 152 (115) |
| Kampfrunde | 207 | 2,36 | 6,8 % | 74 % | fact 209 (177), position 62 (**3**), quest.ready 58 (44), memory 45 (44), object.new 31 (31), attitude 27 (27), party 14 (**0**) |
| Gespräch ohne Befehl | 128 | 4,18 | 3,9 % | 82 % | fact 216 (176), thread 85 (85), quest.detail 40 (40), place.reported 32 (32), offer 30 (9) |
| Gilde | 90 | 2,32 | 1,1 % | 64 % | fact 73 (**17**), person.new 29 (28), object.new 25 (25), learn 16 (**2**) |
| Handel/Zahlung | 46 | 2,02 | **41,3 %** | **31 %** | thread 17 (3), fact 16 (8), coin.gift 11 (**0**), arrive 8 (**0**), overreach 7 (7) |
| Rast/Suche/Lernen | 41 | 2,24 | 24,4 % | 82 % | time 28 (28), fact 28 (13), thread 19 (18) |

**Ausgabe ohne Wirkung (Anteil an allen Ausgabezeichen):**
- **11,7 %** sind Felder mit `null`; allein `"scene": null` macht 4,6 % aus.
- **19,6 %** gehören zu Deltas, die die Firewall verwirft.
- Die größten verworfenen Klassen:

  | Delta | verworfen | Regel |
  |---|---:|---|
  | `position` | 127 | `world_rule`, im Kampf gehört die Geometrie der Engine |
  | `party` | 86 | `party_decision`: „The decision needs words from the identified speaker.“ |
  | `hostile` | 49 | `attack_commitment`, außerhalb eines offenen Gefahrenfensters |
  | `offer` | 20 | Preisbeleg fehlt |
  | `coin.gift` | 15 | `guild_payout`, die Engine bucht die Gildenzahlung selbst |

- **Redundante Klasse:** 57 von 58 `quest.ready`-Deltas in Kampfrunden betrafen Räumungsverträge. Deren Erfüllung entscheidet die Engine allein aus dem Ebenenzustand (`contractReady`, `guild.js:508`: „a contract to clear a level of a Dungeon is done when he cleared it“). Bei gezählten Jagden zählt sie die Kills selbst. Dort ist `quest.ready` nur mit `alternative` wirksam („die übrigen flohen“).

**Reparaturen** sind auf aktuellen Builds selten: 1 von 93 Jobs in den persönlichen Läufen .263–.277, gegenüber 29 % in der älteren Serie .222–.251.

### 4.3 Vergleich der Varianten

| Variante | Befund | Grenze / Risiko | Status |
|---|---|---|---|
| Vollständiger Extractor (heute) | Liefert in 93 % der Kampfrunden und 99 % der Reisezüge Deltas, mit 74–84 % Annahme | Kosten durch statischen Prompt und Ausgabe | Referenz |
| **Situative Delta-Module** | Nach Firewallregeln: was in einer Situation immer verworfen wird, braucht X nicht anzubieten (z. B. `position` im Kampf, `coin.gift` für Gildenzahlungen, `hostile` ohne Fenster) | Jede Änderung des Vokabulars ändert das Modellverhalten (.203: Router NO-GO); außerdem kleinere Cache-Präfixe | theoretisch, nur mit A/B |
| **Combat-Extractor-lite** | Kampfrunden liefern echte Weltinformation: 362 angenommene Deltas in 207 Runden (fact, memory, object.new, attitude, thread, leave). Ein Lite-Prompt müsste diese behalten | Kein Wegfall; nur Kürzung um `position`, `party`, Räumungs-`quest.ready` | theoretisch |
| Reine Dialog-, Reise-, Handels-, Einführungsextraktion | Gespräch: fact/thread/place.reported/quest.detail dominieren. Reise: arrive/time/creature.new. Handel: 41 % leer, aber `overreach` (7, alle angenommen) ist ein Schutzsignal | Zugart steht vor X fest (gebuchtes Ergebnis), aber die Antwort kann mehr enthalten als die Zugart erwarten lässt (Reise mit Begegnung: 152 creature.new) | nur als Prompt-Schwerpunkt, nicht als Ausschluss |
| **Kompaktes Ausgabeformat** (Nullfelder weglassen) | −11,7 % Ausgabezeichen im Korpus, −15,4 % bei User22. **Offline-Gegenprobe auf .277** ([`x_gegenprobe_kompakt.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/x_gegenprobe_kompakt.mjs), [Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/x_gegenprobe_kompakt_user22.json)): alle 24 archivierten Antworten ergeben ohne Nullfelder dieselben Weltereignisse und denselben Weltzustand; nur die gespeicherte Kopie verworfener Deltas ist kürzer. Zeitersparnis ≈ 1,5–2 s je Aufruf in der Featherless-Route (**theoretisch**: ≈ 9 % der Ausgabetokens, weil ≈ 42 % der Ausgabe Reasoning ist) | Das Format ist mechanisch verlustfrei (belegt). Offen ist allein das Modellverhalten: .203 X2 sah abweichende Welten in 3 natürlichen Paaren → semantischer A/B nötig | Format belegt, Wirkung theoretisch |
| Kompakte referenzierbare Schemata (kurze Schlüssel) | Weniger Ausgabetokens, aber höheres Fehlrisiko bei Mittelklassemodellen | Lesbarkeit im Archiv, Prüfwerkzeuge | nicht empfohlen |
| **Native Structured Outputs** (`response_format: json_schema`, strict) | OpenRouter unterstützt es je Endpunkt ([Doku](https://openrouter.ai/docs/guides/features/structured-outputs)); ST leitet `custom`-Parameter durch; Featherless unbelegt | Tam et al. 2024: strenge Formatvorgaben verschlechtern Reasoning ([EMNLP 2024](https://aclanthology.org/2024.emnlp-industry.91)); .203 `schema_keep` lieferte gültiges JSON mit falschen Schlüsseln | nicht empfohlen vor A/B; höchstens für reine Klassifikation (Partyentscheidung) |
| Tool-Calling | Gleiches Grundproblem wie Structured Outputs, zusätzlich Providerunterschiede | – | nicht empfohlen |
| Gezielte Reparatur ungültiger Teilantworten | Bereits teilweise Annahme (.261 Extractor-Recovery); Reparaturen heute ~1 % | kaum Restpotenzial | erledigt |
| **Deterministische Erfassung bekannter Mechanik** | Räumungs- und Zählverträge entscheidet die Engine; `QUEST OUTCOME CHECK` für diese Vertragsarten ist wirkungslos | Für Zählverträge muss `alternative` erhalten bleiben | **belastbar** (Code), Wirkung auf Ausgabe theoretisch |
| X ganz auslassen bei eindeutig mechanischen Zügen | Systemaktionen F2 laufen schon ohne X (.273). Für erzählte Züge: Kampf 93 % nicht leer, Reise 99 %, Handel 59 % | Eine ausgelassene Extraktion verliert NPC-Handlungen, neue Fakten, Erinnerungen, Fluchten, Fundgegenstände | **nur für Züge ohne Erzählung** (Status quo); für erzählte Züge nicht empfohlen |

**Grenzen des Auslassens (ausdrücklich):** Ein Kriterium vor der Erzählung kann nicht wissen, was die Erzählung zusätzlich etabliert. Das bestätigen 152 neue Kreaturen und 86 neue Personen in Reisezügen, 31 Fundgegenstände in Kampfrunden und 7 Übergriffsmeldungen in Handelszügen. Ein Kriterium nach der Erzählung (Länge, Großbuchstaben, Dialog) wurde verworfen (ENT-27). Das Auslassen bleibt deshalb auf Züge ohne Erzählung beschränkt.

### 4.4 Empfehlung zum Extractor

1. **Belastbar und risikoarm:** `QUEST OUTCOME CHECK` und `quest.ready` für Räumungsverträge entfallen lassen. Für Zählverträge nur noch nach einer *Abweichung* fragen (`alternative`). Erwartete Wirkung: weniger Ausgabe in Kampfrunden der Räumung.
2. **Mit A/B (bezahlt, gesonderte Freigabe):**
   - Firewall-abgeleitete situative Vokabulare: `position` im Kampf, `coin.gift` als Gildenzahlung, `hostile` ohne Fenster.
   - Nullfelder weglassen.
   - Prüfmaß: semantische Vollständigkeit der *übrigen* Deltas gegen die Referenz, nicht nur gleiche Welt.
3. **Nicht ohne Fachentscheidung:** das `party`-Delta kürzen. 86 Ablehnungen hängen mit dem offenen Befund U22-R3 zusammen (natürliche Partyeinigung nicht buchbar). Das ist eine Produktfrage, keine reine Effizienzfrage.

---

## 5. Modellarchitektur und Aufrufstruktur

### 5.1 Aufrufe je Zug heute (gemessen, User22)

| Zug | Aufrufe |
|---|---|
| Freitext-Erzählzug | P + N + X (7 von 27 Zügen hatten einen Planner) |
| HUD-/typisierte Züge, Kampfaktionen über das HUD | N + X (kein P) |
| Brettlesung | + 1 Brettaufruf (1.162 Ausgabetokens; 61 s nur unsichere Schätzung, keine verifizierte Dauer (User22-Gegenreview)) |
| Partyeinladung | + 1 Entscheidungsaufruf |
| Systemaktionen (F2) | 0 Modellaufrufe |

Summe User22: 58 Requests, 733.916 Eingabe- und 20.906 Ausgabetokens.

### 5.2 Latenzmodell

Für die persönliche Route (Featherless, `stream:false`) gilt, gemessen:

| Rolle | Dauer |
|---|---|
| Planner | Median 5,2 s (28 Ausgabetokens) |
| Narrator | Median 30 s (429 Ausgabetokens) |
| Extractor | Median 29,7 s (384 Ausgabetokens) |

Fester Anteil ≈ 5–8 s je Aufruf, danach ≈ 16–19 Tokens/s. **Eingabetokens wirken auf die Zeit kaum, Ausgabetokens stark.** Für die OpenRouter/Wafer-Route mit Streaming ist die Größenordnung eine andere: erster Satz ≈ 3 s, sicher bedienbar ≈ 8–9 s ([.268](AVERETH_268_NATUERLICHER_AB_VERGLEICH.md)).

### 5.3 Vergleich der Architekturen

| Variante | Nutzen | Risiko / Grenze | Evidenz |
|---|---|---|---|
| **Drei spezialisierte Rollen (heute)** | Klare Autorität: Planner deutet, Engine bucht, Narrator erzählt, Extractor erfasst. Externe Systeme konvergieren auf dieselbe Trennung (ChatRPG: Narrator + Archivist; „Plan–Diff–Validate–Apply“, [arXiv 2606.16014](https://arxiv.org/abs/2606.16014)) | Drei Latenzen in Folge | belastbar, beibehalten |
| Kleineres Modell für den Planner | P-Ausgabe ist winzig (28 Tokens); Zeit vor allem fester Anteil und Präfill | Kleinere Modelle deuten Mehrfachabsichten schlechter (PLAN-01). Gewinn ≈ 1–3 s je P-Zug, nur 7/27 Züge | theoretisch, A/B nötig |
| Kleineres Modell für Teile des Extractors | X-Zeit ist ausgabegetrieben; ein schnelleres Modell bringt mehr als ein kürzerer Prompt | Semantische Treffer in .203 nur bei großen Modellen stabil; Fallback-Kosten | theoretisch |
| Gemeinsame Rolle (N+X) | spart einen Aufruf | .203: 67,3 % statt 87,4 % semantische Treffer | **verworfen** (TECH-11-Einwand) |
| Selektive Aufrufe | P wird heute schon übersprungen (HUD, Systemaktionen) | weiteres Überspringen nur für Züge ohne Erzählung | belastbar (Status quo) |
| Deterministische Fastpaths | F2-Systemaktionen, `#go`, Brett-Panel ohne Modell | – | belastbar; weitere nur nach Nutzen (TECH-15) |
| Parallele Aufrufe | X der Vorrunde und P des nächsten Zuges sind kausal abhängig (Zustand) | .203: Kapazitätsgrenze 4 Einheiten; Planner braucht gebuchten Zustand | **nicht sinnvoll** im autoritativen Pfad |
| **Streaming der Erzählung** | erster lesbarer Satz −11 s (gemessen .203) | in den persönlichen Läufen aus (`stream:false` in allen 58 User22-Requests) | belastbar, **Nutzereinstellung** |
| Hintergrundverarbeitung im selben Zug | X läuft heute nach der sichtbaren Prosa (Soft-World V4, `runtime.js:1112`) | Die nächste Eingabe wartet auf den Abgleich, das ist Absicht | Status quo |
| **Prompt-Caching** | 81–84 % präfixstabil; Lesepreis 0,1–0,5 × (extern); kürzere Präfillzeit | Persönliche Route: 0 Treffer in User05, im A/B, in User21 und User22. Automatisches Präfix-Caching des Anbieters braucht keine ST-Einstellung und wirkte auf OpenRouter/Wafer bereits (41–58 % gecachte Tokens, [.203](AVERETH_203_OPENROUTER_HANDEL_AB_ABSCHLUSS_2026-11-20.md)). Explizite Cache-Marken setzt ST 1.19.1 nur für Claude (`claude.cachingAtDepth`, `enableSystemPromptCache`, `chat-completions.js:107–110`) | belastbar als Struktur, **Provider-/Tarifentscheidung** |
| Wiederverwendung statischer Promptteile | Ist durch die Reihenfolge schon erfüllt (statisch vorne) | – | erfüllt |

### 5.4 Fähigkeiten und Grenzen der verwendeten Umgebung (Code)

- **SillyTavern 1.19.1:**
  - **Speicherung (`script.js:7395`):** Jede Speicherung sendet den ganzen Chat. Der Server schreibt das JSONL vollständig neu und legt eine Sicherung an (`chats.js:532–543`).
  - **Swipe-Kopie (`syncMesToSwipe`, `script.js:6896`):** ST kopiert das `extra` der aktiven Nachricht per `structuredClone` in die Swipe-Information. Die Verdopplung ist also Teil des Datenmodells.
  - **Caching:** Explizite Cache-Marken (`cache_control`) setzt ST nur für Claude-Endpunkte. Automatisches Präfix-Caching anderer Anbieter wirkt unabhängig von ST, sofern der Anbieter es anbietet.
- **Engine:** `generateRaw` für P/X/Brett über die Hostschnittstelle. Streaming für den Narrator ist implementiert (S1). Telemetrie je Aufruf (`callMeta`) erfasst `cached` und `reasoning`, wenn der Provider sie meldet.
- **Provider (extern):**
  - **OpenRouter:** reicht Caching durch, mit Sticky Routing für Cache-Treffer. TTLs gelten nur je Provider. Unterhalb einer Mindestlänge wird ohne Meldung nicht gecacht.
  - **vLLM-basierte Anbieter:** Präfix-Caching nur für volle, byteidentische Blöcke ([vLLM](https://docs.vllm.ai/en/v0.26.0/design/prefix_caching/)).
  - **Featherless:** keine öffentliche Dokumentation zum Caching gefunden. Die eigenen Messungen ([.203](AVERETH_203_FEATHERLESS_CACHE_ZYKLUS2_2026-11-19.md)) bleiben maßgeblich.

### 5.5 Vergleichbare Systeme und Literatur (extern)

| Quelle | Kernaussage | Bezug zu Avereth |
|---|---|---|
| ChatRPG, Jørgensen et al. 2025 ([arXiv 2502.19519](https://arxiv.org/abs/2502.19519)) | Spielleitung aus Narrator und Archivar, der den Weltzustand pflegt; der Rückgang der Geschichtsverfolgung lag am Senden des ganzen Spielzustands je Zug | bestätigt die Rollentrennung und die Auswahl statt Vollzustand (§3) |
| Orchestrated Reality ([arXiv 2606.16014](https://arxiv.org/abs/2606.16014)) | Plan–Diff–Validate–Apply; ungeprüfte Schreibzugriffe führen zu Drift | entspricht Planner → Engine → Firewall → Fold |
| Generative Agents, Park et al. 2023 ([arXiv 2304.03442](https://arxiv.org/abs/2304.03442)) | Erinnerungsabruf nach Aktualität, Wichtigkeit und Relevanz | Vorbild für Relevanzauswahl in Katalogen und Erzählerblock (§2.4, F5) |
| MemGPT, Packer et al. 2023 ([arXiv 2310.08560](https://arxiv.org/abs/2310.08560)) | Kontext als Hauptspeicher, Rest ausgelagert und bei Bedarf abgerufen | Muster für lange Kampagnen: Katalog nur mit dem Nötigen, Rest über Auflösung (`placeIdentity`) |
| Lost in the Middle, Liu et al. 2023 ([arXiv 2307.03172](https://arxiv.org/abs/2307.03172)) | Informationen in der Mitte langer Kontexte werden schlechter genutzt | Engineblock steht schon am Ende; wachsende Kataloge schieben wichtige Zeilen in die Mitte |
| RouteLLM, Ong et al. 2024 ([arXiv 2406.18665](https://arxiv.org/abs/2406.18665)) | Routing zwischen starkem und schwachem Modell nach erwarteter Schwierigkeit | Grundlage eines späteren P-Modell-Versuchs; nur mit A/B |
| Tam et al. 2024 ([EMNLP Industry](https://aclanthology.org/2024.emnlp-industry.91)) | Strenge Formatvorgaben verschlechtern Reasoning, zweistufig bleibt die Qualität | spricht gegen Structured Outputs für X (§4.3) |

### 5.6 Theoretische gegen nachgewiesene Einsparungen

Siehe [§9.2](#92-belastbare-und-theoretische-einsparpotenziale). Keine der Modellvarianten wurde in diesem Auftrag bezahlt gemessen. Die Tabelle trennt deshalb strikt.

---

## 6. Eventlog, Fold und Speicherung

### 6.1 Heutige Architektur (Code)

- **Ablage:** Jede Nachricht trägt ihre Ereignisse in `extra.avereth`; ST hält je Swipe eine Kopie (`host.js:1–10`). Der Zustand ist allein `fold(events)`, es gibt keine zweite Zustandsbank (Kanon §2).
- **Autoritativer Pfad:** faltet immer vollständig vom Anfang (`host.js:97`; „the authoritative turn path never passes one“). Je erzähltem Zug 6 Voll-Folds (gemessen), dazu `historyKey` mehrfach je Zug (Aktualitätsprüfung, `runtime.js:1047`) und `actionPrefix` je HUD-Aktion (`action_input.js:28`).
- **UI-Projektion:** cacht den Kopfzustand mit Stempeln je Nachricht und setzt an geprüften Stützpunkten fort (`ui/projection.js`). In .275 gegen 2.829 Präfixe verifiziert.
- **Verifizierte Speicherung:** (`action_persistence.js:24–91`) je Vorgang:
  - 2 × `structuredClone` des ganzen Chats;
  - ≈ 5 × `recordSignature` (kanonisches, schlüsselsortiertes JSON des ganzen Chats);
  - Vorab-Lesen, Schreiben, Rücklesen des ganzen Chats.

  `index.js:570` leitet auch die nativen ST-Speicherungen durch diesen Pfad.

**Schutzmechanismen, die jede Speicher- oder Foldvariante erhalten muss (Code):**

| Fall | Heutiger Schutz | Stelle |
|---|---|---|
| Veraltete Swipe-Kopie (ST kopiert `extra` in einen neuen Swipe) | Record gilt nur, solange `text_hash` zum Text passt; sonst zählen seine Ereignisse nicht | `host.js:47–52` |
| Defekter oder nicht mehr anwendbarer Record (Edit, Löschung) | `foldBlock`: kein Modellaufruf, keine Buchung, kein Speichern auf Teilzustand | `host.js:152` |
| Geänderte bezahlte oder HUD-Eingabe | `inputRecordError` sperrt die Faltung an dieser Nachricht | `host.js:82` |
| Spät eintreffende oder fehlgeschlagene Extraktion | Status `pending`/`failed` bleibt sichtbar; der nächste Zug schließt sie mit Korrekturhinweis (`closeLatePending`) | `runtime.js:822` |
| Veraltete asynchrone Antwort (Swipe oder neuer Zug während eines Aufrufs) | `current()` vergleicht `historyKey`, Record-Identität und Text vor jeder Buchung | `runtime.js:880`, `runtime.js:1186` |
| Regenerate/Swipe nach gebuchtem Zug | gespeicherter Record wird wiederverwendet (keine neuen Würfel); Prüfung M5 | `runtime.js:850–1033` |
| Parallele Schreiber (zweiter Tab, verspätete native Speicherung) | Warteschlange mit Web Locks, Revisionszähler `avereth_save_revision`, Vorab-Lesen und Rücklesen | `action_persistence.js:24–91` |

Inkrementelle Faltung, schlanke Speicherung und Revisionsdienst dürfen keinen dieser Fälle schwächen. Gerade `historyKey` und das Rücklesen sind deshalb teuer: Sie sind die Beweise gegen veraltete Zustände. Ein Ersatz muss dieselben Fälle mindestens ebenso sicher erkennen (Verify-Modus, Mutationstest).

### 6.2 Gemessene Kosten

| Pfad | 1.000 Nachrichten | 2.500 Nachrichten | 5.000 (`mixed`) | Anmerkung |
|---|---:|---:|---:|---|
| Voll-Fold (Produkt) | 22–79 ms | 63–162 ms | 221 ms | linear in den Ereignissen; je erzähltem Zug sechsmal |
| Fold mit Optimistic Staging (V2) | 17–31 ms | 83–122 ms | 128 ms | bytegleich, aber **nicht robust schneller** (Speichermehraufwand der Hash-Merkliste) |
| Fold ab Stützpunkt vor dem letzten Zug (V3) | 4–5 ms | 16–24 ms | 26 ms | bytegleich an allen 600 geprüften Grenzen von 14 Momentaufnahmen (0 Abweichungen); −66 bis −94 %. Der Rest ist vor allem die Kopie des Stützpunkts und wächst mit dem Zustand |
| Engine-Arbeit eines erzählten Zuges (ohne Modell) | 0,38–0,74 s | 1,2–4,0 s | 3,3 s | Median aus drei Zügen je Profil |
| davon die sechs Voll-Folds | 0,14–0,34 s | 0,40–1,30 s | 1,3 s | 30–55 % der Engine-Arbeit |
| Eine verifizierte Speicherung (CPU, ohne Netz) | 1,7–3,1 s | 5,5–6,3 s | 10,5 s | wächst mit der Chatgröße |
| `actionPrefix` (je HUD-Aktion, je Projektionsstand) | 90–158 ms | 272–385 ms | 567 ms | kanonisches JSON des ganzen Chats |
| `historyKey` (mehrfach je Zug) | 12–24 ms | 45–60 ms | 94 ms | JSON des ganzen Chats |

Werte als Spanne über die Profile, bei 1.000 Nachrichten 9, bei 2.500 vier, bei 5.000 nur `mixed` ([Vollausgabe](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/langlauf/tabellen.md)). Die Fold-Zeilen stammen aus `fold_varianten.mjs`. Das Werkzeug faltet vor der Zeitmessung rund 40 Grenzen zum Gleichheitsvergleich, misst also warm. Die Spalte „Fold“ in §2.2 ist der Median aus drei bis fünf Faltungen in `messung.mjs`, in einem frischen Prozess ohne Aufwärmen und teils unter Parallellast. Sie liegt deshalb bis ≈ 2-mal höher. Variantenvergleiche gelten nur innerhalb desselben Prozesses.

**Speicherungen je Zug (Code, nicht im ST gemessen):**
1. nach der Vorbereitung (`index.js:525`, wenn ein Record entstand);
2. nach Erhalt der Erzählung (`index.js:664`);
3. nach dem Weltabgleich (`index.js:1031`);
4. jede native ST-Speicherung, die durch `fetch` umgeleitet wird.

Mindestens drei verifizierte Speicherungen je erzähltem Zug sind also wahrscheinlich. Wie viele ST selbst zusammenfasst (`saveChatDebounced`), muss im Host gemessen werden (Messplan §9.9).

**Harte Grenzen (Code, ST 1.19.1):**
- Der ST-Server nimmt JSON-Anfragen bis 500 MB an (`src/server-main.js:110`). Bei 13–27 KB je Nachricht (synthetisch bis Dungeonphase, §2.1) entspricht das ≈ 18.000–38.000 Nachrichten. Lange vorher wird die Speicherzeit zur praktischen Grenze.
- Im Browser hält die verifizierte Speicherung den Chat, zwei strukturierte Kopien und die serialisierte Anfrage gleichzeitig. Schon der Node-Prozess mit Chat und Zustand braucht bei 5.000 Nachrichten (`mixed`, 89 MB) 871 MB.

### 6.3 Vergleich der Varianten

| Variante | Nutzen | Wirkung auf Swipe/Regenerate/Revision/Rollback | Save/Reload, Determinismus | Fehlerfälle (Abbruch, Teilbuchung, Wiederholung, Parallelität, Verwaisung) | Bewertung |
|---|---|---|---|---|---|
| **Voll-Fold (heute)** | maximal einfach, beweist den Zustand je Schritt | korrekt durch Neufaltung | Reload = Fold, deterministisch (M1 geprüft) | `foldBlock` sperrt bei defektem Record | bis ≈ 1.000 Nachrichten unkritisch |
| **Inkrementeller Fold** (Fortsetzung ab Stützpunkt) | −66 bis −94 % Foldzeit gemessen (V3, 14 Momentaufnahmen, 1.000–5.000 Nachrichten) | Stützpunkt muss bei jeder Änderung davor verworfen werden; die Projektion hat das schon gelöst | gleicher Zustand (V3 bytegleich, M2) | Stempelvergleich muss In-place-Änderungen sicher erkennen (bekannte Grenze der Projektion) | **mittelfristig**, für den autoritativen Pfad mit periodischer Vollprüfung |
| Temporäre Projektionen | UI schon so (E2) | – | – | – | vorhanden |
| Checkpoints im Speicher | wie oben, ohne Persistenz | wie oben | Reload faltet einmal voll | – | als Teil des inkrementellen Folds |
| Persistente Snapshots im Chat | Reload ohne Voll-Fold | Snapshot wird bei Revision ungültig; zweite Wahrheit | **Widerspruch zu Kanon §2** („keine zweite Zustandsbank“); bei .261 verworfen | Snapshot und Log können auseinanderlaufen | nicht empfohlen |
| Abgeleitete Indizes (Personen, Orte, Kills) | schnellere Abfragen | als Teil des Folds abgeleitet, nie gespeichert | deterministisch | – | nur bei gemessenem Bedarf (Lookups heute < 0,1 ms) |
| Kompakte historische Projektionen (alte Anzeigen) | Chatgröße −25–35 % (Display und HUD alter Nachrichten) | Alte Nachrichten zeigten dann eine schlichte Anzeige | Ereignisse unverändert | – | **mittelfristig**, Nutzerentscheidung zur Darstellung |
| Große Zustände im ST-Chat (heute) | eine Datei, ST-Sicherungen, Swipes nativ | Swipe-Kopie verdoppelt jeden Record | Speicherkosten O(Chatgröße) je Vorgang | Schutz gegen veraltete Speicherung durch Rücklesen | bis ≈ 500 Nachrichten gut |
| Getrennte lokale Zustandsablage (später) | Chat nur Text und Verweise; Ereignisse in eigener Datei oder IndexedDB; Speicherung inkrementell | Swipe-Zuordnung über Nachrichten-ID und Swipe-Index statt ST-Kopie | Zwei Dateien müssen zusammen gesichert werden; Integritätskette nötig | Verwaiste Records bei gelöschten Nachrichten müssen erkannt werden | **langfristig**, nur wenn Langkampagnen gewollt sind; berührt TECH-12 |

**Keine Save-Migration:** Alle Varianten gelten für neu begonnene Kampagnen eines Builds. Die Entscheidung vom 30.11.2026 (Spielstände vor der Beta) bleibt unberührt.

---

## 7. Langfristige Engine-Wartbarkeit

### 7.1 Inventar .277 (gemessen, Methode wie Forschung H: `git grep -c -E <Muster> <Commit> -- avereth-engine/src`, Zeilenzählung)

| Größe | .261 | .270 | .276 | .277 |
|---|---:|---:|---:|---:|
| `src` gesamt (Zeilen) | 36.648 | 37.532 | 40.160 | 40.472 |
| `world.js` | 4.008 | 4.138 | 4.168 | 4.175 |
| `v4/commands.js` | 2.215 | 2.253 | 2.303 | 2.317 |
| `runtime.js` | 1.427 | 1.466 | 1.473 | 1.473 |
| `index.js` | 962 | 962 | 1.091 | 1.099 |
| `rulesetOf(` / mit `deliveryRuleset(` | | | 181 / 192 | 181 / 192 (27 / 28 Dateien) |
| Testdateien / mit Altpfad-Markern | | | 356 / 73 | 366 / 74 |

Der Kern ist seit der Validierungsvereinfachung (.252–.260) stabil; das Wachstum .261 → .277 liegt fast ganz in der UI-Schicht. Die in TECH-03 zitierte Zahl „78/356“ ist mit keiner Mustervariante reproduzierbar; 73 (.276) bzw. 74 (.277) sind es.

### 7.2 Konkrete Strukturbefunde

1. **Vier Ganzchat-Fingerabdrücke mit verschiedener Bedeutung:**

   | Fingerabdruck | Stelle | Inhalt |
   |---|---|---|
   | `historyKey` | `runtime.js:1047` | Text, Ereignisse, Extraktionsstatus, HUD-Eingabe |
   | `actionPrefix` | `action_input.js:28` | kanonisch über Text, Swipe, Record |
   | `recordSignature` | `action_persistence.js:12` | kanonisch über alles |
   | `stampOf` | `ui/projection.js` | Identitäten |

   Drei davon serialisieren bei jedem Aufruf den ganzen Chat. Die Hilfsfunktion `canonical` existiert doppelt (`action_input.js:24`, `action_persistence.js:8`). Wartungs- und Performancebefund zugleich: Jede neue Schutzprüfung wählt einen dieser Wege oder erfindet einen fünften.
2. **19 `foldChat`-Aufrufstellen;** ein erzählter Zug faltet sechsmal voll. Der Grundsatz „kein Zug auf defektem Fold“ ist richtig; die Wiederholung ist es nicht.
3. **Die Statuszeile prüft bei jedem Neuzeichnen** `validateState` und zählt alle Ereignisse des Chats (`index.js:806–808`). Bei langen Kampagnen ist das spürbarer UI-Aufwand ohne Spielwirkung.
4. **Altpfade (TECH-03):**
   - 181 `rulesetOf(`-Zeilen, davon 41 „< 2“-Vergleiche in 15 Dateien.
   - `campaignSupport` lässt nur Pfad C / Ruleset 2 zu ([.261](AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md)).
   - Mit der Spielstandsentscheidung vom 30.11. ist der Rückbau **neu abwägbar**: Alte Kampagnen müssen nicht mehr laden.
   - Nach Kanon §0 bleiben gemeinsam genutzte Funktionen; Delivery/Escort ruhen.
   - Nutzen (gemessen): keiner für die Laufzeit (die Weichen kosten nichts Messbares). Der Nutzen ist allein Lesbarkeit und Testlast. Empfehlung bleibt: Nutzungskarte zuerst, Rückbau in Scheiben mit Replay-Differenz 0.
5. **Validierungsreste (PLAN-05):** Bis heute ungemessen sind die Guard-Messung (P6), die GO-Erkennung (P5), Angriffsautorität als positive Quellentabelle, das `owner`-Feld und der Ablehnungsvertrag. Dieser Bericht liefert für diese Messung das Korpuswerkzeug (`x_korpus.py`) und die Ablehnungsstatistik (§4.2): `position` 127, `party` 86, `hostile` 49. Die eigentliche „T2-Messung je Route“ verlangt natürliche Läufe; offline ist sie nicht vollständig möglich.
6. **Positiv** (bestätigt, behalten):
   - Fold-Schutz (`foldBlock`) und Ereignisse als Ergebnisse.
   - Entscheidungseigentum (`DELTA_WRITES` als Testassertion, `tests/helpers.js:13`).
   - Firewall-Autoritätstabelle und PULSE vor der Erzählung.

### 7.3 Spätere Architekturvarianten

| Variante | Inhalt | Nutzen (belegt) | Aufwand | Risiko | Empfehlung |
|---|---|---|---|---|---|
| A Status quo + gezielte Korrekturen | Pakete F1–F6 (§9.7) | Speicherzeit −30–50 % (F2), Engine-Arbeit −20–25 % (F1) und mit F6 weitere 20–50 % (aus §6.2 und §9.2 hochgerechnet); Speicherkosten bleiben proportional zur Chatgröße | klein–mittel | gering | **ja** |
| B Hostkern „Revisionsdienst“ | Ein inkrementeller, je Nachricht gecachter Fingerabdruck ersetzt `historyKey`, `actionPrefix`, `recordSignature` und `stampOf`; Folds und Speicherung nutzen ihn | O(geänderte Nachrichten) statt O(Chat) je Prüfung | mittel | mittel (Erkennung von In-place-Änderungen, Verify-Modus nötig) | mittelfristig |
| C Getrennte Zustandsablage | Ereignisse außerhalb des ST-Chats, inkrementell gespeichert | Speicherkosten unabhängig von der Kampagnenlänge | groß | hoch (Integrität zweier Dateien, Swipe-Zuordnung) | nur bei Langkampagnen-Ziel |
| D `world.js` entlang der Domänen teilen | Reine Domänenfunktionen auslagern (Kanon §10: keine Umbauten als Nebenfolge) | Lesbarkeit; keine Laufzeitwirkung | groß | mittel | nur bei ohnehin anstehender Arbeit dort |
| E Neubau / eigene Anwendung (TECH-12) | – | nicht belegt | sehr groß | sehr hoch | **nein** |

---

## 8. Automatische Invarianten- und Langzeitprüfung

### 8.1 Vorhandene Prüfschichten (Code)

| Schicht | Prüft | Stelle |
|---|---|---|
| `validateState` | ≈ 55 Zustandsprüfungen: Werte, Inventar, Fähigkeiten, Szene, Kampf, Fakten, Wissen, Quests, Objekte, Angebote | `src/validate.js`; läuft in Tests und in der Statuszeile |
| `checkEvents` | Record-Ebene: Geld, XP, eine Gildenzahlung je Vertrag, Quest-XP-Berechtigung, Halter, Statusübergänge, Stufenaufstieg, RNG | `tools/replay/mechanical_invariants.mjs` (.262), nur Replay |
| Projektion `verify` | Cache gegen Voll-Fold | `ui/projection.js` |
| Entscheidungseigentum | Delta schreibt nur erlaubte Ereignisarten | `world.js assertOwnership`, nur Tests |

### 8.2 Prototyp: wenige universelle Invarianten

[`werkzeuge/invarianten.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/invarianten.mjs) ergänzt die vorhandenen Schichten um Querschnittsprüfungen. Er wertet `validateState` und `checkEvents` mit aus. Die Prüfungen laufen nach jedem Spielerzug.

| ID | Invariante | Ebene |
|---|---|---|
| L1 | Spielerzüge streng steigend, Uhr nie rückwärts | Log |
| L2 | höchstens eine Gildenzahlung je Vertrag, eine Quest-XP je Vertrag und Person | Log |
| L3 | ein XP-Pool und eine Beute je Encounter | Log |
| L4 | jede Identität (Person, Objekt, Ort) wird genau einmal erzeugt | Log |
| S1 | kein zweiter Ort gleichen Namens im selben Elternort (Kanon E1-B) | Zustand |
| S2 | Objekte mit einem Halter und positiver Menge | Zustand |
| S3 | Partymitglieder existieren, sind Personen, folgen nicht tot; folgende Mitglieder sind bei Alaric (Hinweis) | Zustand |
| S4 | niemand wartet anderswo und ist zugleich anwesend | Zustand |
| S5 | jede Namenskenntnis Alarics über eine Person hat eine Quelle (R2-02) | Zustand |
| S6 | Kampfbänder gültig, Linienpositionen nur für Kampfteilnehmer | Zustand |
| S7 | keine negativen Angebotszeilen | Zustand |
| M1 | Speichern und Neuladen ergibt bytegleichen Zustand | metamorph |
| M2 | Fortsetzung ab Stützpunkt = Voll-Fold, auch die UI-Projektion | metamorph |
| M3 | Swipe auf eine Alternative und zurück ändert nichts | metamorph |
| M4 | Edit und Wiederherstellen ändert nichts | metamorph |
| M5 | Regenerate eines gebuchten Zuges nutzt den gespeicherten Record: kein neuer Modellaufruf, keine neue Buchung | metamorph |

**Ergebnisse (gemessen):**

| Kampagne | geprüfte Zustände | Verletzungen | Hinweise |
|---|---:|---:|---:|
| User22 (.277, echt, 63 Nachrichten) | 32 | 0 | 1: M55 `npc.dole` folgt, ist aber nicht bei Alaric – deckt sich mit Befund **U22-R7** (GPT-Review, [Claude-Gegenreview](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md)) |
| `party`, 300 Nachrichten (synthetisch) | 151 | 0 | 0 |
| sechs Profile mit je 1.000 Nachrichten (`erinnerung`, `gegenstaende`, `handel`, `party`, `quest`, `npc`) | je 501–514 Zustände, 967–995 Record-Prüfungen, 25–26 Fortsetzungen | 0 | 0 |
| `npc`, `reisen`, `kampf`, `mixed` mit je 2.500 Nachrichten (jeder 5. Zug) | 252–253 Zustände, 2.462–2.485 Record-Prüfungen, je 26 Fortsetzungen | 0 | 0 |
| `mixed`, 5.000 Nachrichten (jeder 10. Zug) | 252 Zustände, 4.960 Record-Prüfungen, 26 Fortsetzungen, 10 min | 0 | 0 |

**Mutationstest** ([`werkzeuge/mutationen.mjs`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/mutationen.mjs), `quest`, 500 Nachrichten, [Rohdaten](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/rohdaten/mutationstest_quest107_500.json)): Von 9 eingespielten Defektklassen wurden alle 8 echten Defekte erkannt.

| Defekt | erkannt durch |
|---|---|
| doppelte Gildenzahlung | L2 und `checkEvents` |
| doppelter Encounter-Abschluss | L3 |
| doppelte Person | L4 und Fold-Sperre |
| zweiter Ort gleichen Namens | S1 |
| negatives Geld | `validateState` |
| rückläufiger Zug | L1 |
| Partymitglied an zwei Orten | Fold-Sperre |
| Objekt mit zwei Haltern | S2 und `checkEvents` |

Die neunte Mutation, ein veralteter Swipe-Record, wird absichtlich ignoriert (`text_hash`) und ist kein Defekt.

### 8.3 Modellbasierte und eigenschaftsbasierte Tests

- **Der Kampagnengenerator ist bereits ein modellbasierter Testtreiber.** Er wählt aus dem gefalteten Zustand gültige Aktionen und spielt sie durch die echte Engine. Seeds sind reproduzierbar.
- **Kombination mit den Invarianten:**
  - Ein Fehlschlag nennt Seed und Zug.
  - Verkleinern (Shrinking) wie in fast-check ([modellbasiertes Testen](https://fast-check.dev/docs/advanced/model-based-testing/)) wäre die nächste Stufe. Das Repository hat bewusst keine Laufzeitabhängigkeiten; eine Testabhängigkeit müsste gesondert entschieden werden.
- **Grenzen:**
  - Geskriptete Antworten finden Engine-Fehler, keine Modellfehler. Natürliche Läufe bleiben eine eigene Evidenz.
  - S3 und S4 sind Heuristiken mit legitimen Ausnahmen (echte Trennung) und deshalb als Hinweis geführt.

---

## 9. Ergebnis

### 9.1 Flaschenhälse (Rangfolge nach heutiger Spielwirkung)

1. **Modelllatenz der persönlichen Route.** Ausgabegetrieben, ohne Streaming: X Median 29,7 s, N Median 30 s.
2. **Kein Prompt-Cache** bei 81–84 % präfixstabiler Eingabe (Kosten, Präfillzeit).
3. **Verifizierte Speicherung** mit Ganzchat-Kosten: 0,8–1,1 s je Speicherung bei 500 Nachrichten, 1,7–3,1 s bei 1.000, 5,5–6,3 s bei 2.500 und 10,5 s bei 5.000, mindestens dreimal je Zug (§2.2, §6.2).
4. **Ganzchat-Fingerabdrücke und Voll-Folds im Zug:** Engine-Arbeit 0,4–0,7 s je Zug bei 1.000 Nachrichten, 1,2–4,0 s bei 2.500 und 3,3 s bei 5.000. Davon entfallen 30–55 % auf die sechs Voll-Folds.
5. **Unbudgetierte Planner- und Extractor-Kataloge** (PLACES, ANCESTRY, OBJECTS): ≈ +3.700 Tokens je X-Aufruf bei 2.500 Nachrichten, ≈ +4.650 bei 5.000 (`mixed`).
6. **Kontinuitätsverlust im Erzählerblock langer Kampagnen** (Spielqualität, nicht Zeit): Ab ≈ 1.000 Nachrichten fällt der Begleiterblock in den Profilen `party`, `quest`, `erinnerung` und `mixed` in 67–80 % der Züge aus dem Budget, die Personenkontinuität in 20–70 %, auch bei natürlicher Szenengröße (§2.4).

### 9.2 Belastbare und theoretische Einsparpotenziale

| Hebel | Belastbar (gemessen) | Theoretisch (hochgerechnet) | Voraussetzung |
|---|---|---|---|
| Streaming der Erzählung | erster Satz −11 s (.203, Featherless-Paare) | – | Nutzereinstellung |
| Prompt-Cache | 81–84 % präfixstabil (User21/22) | Eingabekosten −40–75 %, je nach Lesepreis 0,1–0,5 × | Provider/Tarif mit Cache |
| X ohne Nullfelder | −11,7 % Ausgabezeichen (Korpus), −15,4 % (User22); Weltwirkung 24/24 identisch (Offline-Gegenprobe) | ≈ −1,5–2 s je X-Aufruf (Featherless; ≈ 9 % der Ausgabetokens) | A/B auf semantische Vollständigkeit (Modellverhalten) |
| X ohne stets verworfene Deltas | −19,6 % der Delta-Ausgabezeichen im Korpus | ≈ −2–3 s je X im Mittel, mehr in betroffenen Zügen | A/B; `party` erst nach Fachentscheidung |
| Räumungs-`quest.ready` entfallen | 57/58 Kampf-`quest.ready` wirkungslos (Code) | kleine Ausgabeersparnis | gering, ohne Modellrisiko für die Buchung |
| Inkrementeller Fold | −66 bis −94 % je Fold (1.000–5.000 Nachrichten, bytegleich an 600 Grenzen) | ≈ −0,1–0,3 s je Zug bei 1.000, ≈ −0,3–1,2 s bei 2.500, ≈ −1,1 s bei 5.000 (6 Folds) | Revisionsdienst, Verify-Modus |
| Speicherung entschlacken | Anteil abgeleiteter Daten 25–30 %, Swipe-Kopie verdoppelt | Speicherzeit −30–50 % | Darstellungsentscheidung alter Nachrichten |
| Signaturen inkrementell | `historyKey` 26 % der Engine-Zeit je Zug | −20–25 % Engine-Zeit | Revisionsdienst |
| Kleineres P/X-Modell | – | ±, unbekannt | bezahltes A/B |
| Prioritäten im Erzählerblock (feste Anweisungstexte aus dem Budget, Begleiter/Anwesende vor Quest- und Populationslisten) | Verdrängung gemessen, Ursache je Abschnitt belegt (§2.4) | Kontinuität in langen Kampagnen ohne Mehrtokens | Prüfung auf .278 (C-0), Nutzerentscheidung zur Rangfolge |

### 9.3 Risiken für Spielqualität und Kontinuität

- **Prompt- und Vokabularänderungen** verändern Modellverhalten. Belegt in .203: X2, Modul-Router. Jede Kürzung braucht einen semantischen A/B, nicht nur Weltgleichheit.
- **Ein ausgelassener Extractor** verliert Weltfolgen (§4.3). Deshalb nur für Züge ohne Erzählung.
- **Inkrementeller Fold:** Ein unerkannter In-place-Eingriff würde einen falschen Stützpunkt fortsetzen. Gegenmittel: Verify-Modus in Tests und eine periodische Vollprüfung im Spiel.
- **Schlankere Speicherung:** Ältere Nachrichten zeigen schlichter an (Darstellungsfrage).
- **Katalogbudgets:** Ein nicht gelisteter Ort darf nie zu einem „Ort unbekannt“-Fehler führen; die Ortsauflösung muss bleiben.
- **Erzählerbudget in langen Kampagnen:** Ohne Anpassung verliert der Erzähler Begleiter- und Personenkontinuität; mit Anpassung dürfen keine Pflichtangaben (Mechanik, Ort, Autorität) entfallen. Abnahme über `kontext_verdraengung.mjs` auf Langläufen, nicht nur auf kurzen natürlichen Läufen.

### 9.4 Empfehlungen

**Kurzfristig (vor der nächsten Kapazitätsrunde, ohne Produktrisiko):**
- Messplan §9.9 für User22/23. Dazu Provider- und Streaming-Einstellung klären (Nutzerentscheidung), und ob ein Cache-fähiger Tarif in Frage kommt.

**Mittelfristig (Pakete F1–F5, jeweils mit Rot/Grün, Verify und gezieltem A/B):**
- Persistenz und Fingerabdrücke entschlacken (F1, F2).
- Extractor um wirkungslose Ausgabe kürzen (F3).
- Invariantenprüfer in die reguläre Suite (F4).
- Katalogbudget für P/X und Rangfolge im Erzählerblock (F5).

**Langfristig:**
- Inkrementeller autoritativer Fold (F6).
- Getrennte, inkrementell gespeicherte Zustandsablage, wenn Kampagnen über ≈ 1.000 Nachrichten Ziel sind (F-N3).

**Was die Langläufe für die Reihenfolge bedeuten:**
- Bis ≈ 500 Nachrichten ist die Hostzeit mit 2,5–3,5 s je Zug klein gegen die Modellzeit der persönlichen Route.
- Bei 1.000 Nachrichten sind es 5,5–10 s. F1 und F2 senken die Speicherzeit theoretisch um 30–50 %, die Hostzeit also auf ≈ 3–7 s.
- Bei 2.500 Nachrichten sind es 18–23 s, bei 5.000 ≈ 35 s. Jede Ganzchat-Speicherung bleibt proportional zur Chatgröße, auch nach F1/F2. Konstante Hostzeit je Zug bringt erst eine Ablage, die nur den neuen Zug schreibt (§6.3, letzte Zeile).

### 9.5 Kompatibilität mit den Fachplänen B–E und G

- Alle Pakete sind mit B–E/G vereinbar. Keine Empfehlung verändert Ereignissemantik oder Kanon.
- Die Pläne erhöhen den Zustand um ≈ 8–12 % und das Eventlog um ≈ 2–4 % (hypothetisch, §2.3).
- Zu ergänzen in der Planung von D1a/G-M0: eine Obergrenze oder Relevanzauswahl für Anker in den Planner- und Extractor-Katalogen.
- Zu ergänzen für B/C: die Form der Hinweisversion je Identität (B 130 / C 362), damit sie nicht unbegrenzt wächst.
- Paket F4 (Invarianten) bekommt für D/G die Prüfungen „ein Anker je Schlüssel“ und „Tat einmal je Schlüssel“.
- Forschung I und J: Der Nutzer hat inzwischen festgelegt, dass zusätzliche Lore- und Kontextzeilen ([ENT-226](../ideenregister/REGISTER.md#ent-226)) sowie Fähigkeiten, Gegnerzustände und Domaininformationen ([ENT-252](../ideenregister/REGISTER.md#ent-252)) gegen Forschung F abgenommen werden. Als Prüfmaß eignen sich `kontext_verdraengung.mjs` (Begleiterblock, Personenkontinuität, Quest- und Autoritätsabschnitte im Erzählerblock) und `katalog_wachstum.mjs` (P/X-Kataloge) auf den Langläufen, mit den Schwellen von F5.
- Fachplan C (Begleiterblock, Personenkarten): Die Langlaufverdrängung (§2.4) betrifft genau seine Inhalte. Die Abnahme von C-1 ff. sollte neben kurzen natürlichen Läufen Langläufe mit `kontext_verdraengung.mjs` enthalten; .278 (C-0) ist darauf noch nicht gemessen.

### 9.6 Nutzerentscheidungen

| Nr. | Frage | Optionen |
|---|---|---|
| F-N1 | Streaming in der persönlichen Konfiguration einschalten? | an / aus |
| F-N2 | Providerroute/Tarif mit Prompt-Cache prüfen? | Featherless bleibt / Cache-fähige Route testen (bezahlter Messlauf, gesonderte Freigabe) |
| F-N3 | Ziel-Kampagnenlänge bis zur Beta? | ≤ 500 / ≤ 1.000 / darüber (bestimmt, ob F1/F2 reichen oder Variante C, die getrennte Zustandsablage aus §7.3, nötig wird) |
| F-N4 | Darstellung alter Nachrichten bei schlanker Speicherung | volle Karten / schlichte Anzeige ab Alter N |
| F-N5 | Bezahlter A/B für Extractor-Kürzungen (F3) | ja / nein |
| F-N6 | Rangfolge im Erzählerblock langer Kampagnen | Begleiter und Anwesende vor Quest-/Populationslisten / heutige Rangfolge / feste Anweisungstexte aus dem Budget nehmen |

<a name="bestaetigte-nutzerentscheidungen-forschung-f"></a>

#### Bestätigte Nutzerentscheidungen Forschung F (30.11.2026)

F-N1 A, F-N2 B, F-N3 C, F-N4 C, F-N5 A, F-N6 D bestätigt. Alle GPT-F-01–11 übernommen. Die obige Tabelle bewahrt die ursprünglichen Varianten; C bei F-N4 und D bei F-N6 stammen aus dem GPT-Gegenreview. Keine Änderung der persönlichen ST-Konfiguration, keine kostenpflichtigen Requests, keine Produktfreigabe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| F-N1 | A – Narrator-Streaming einschalten; unvollständiges P/X-JSON ist keine gültige Buchung, sichere Folgeeingabe erst nach vollständiger Verarbeitung. Persönliches ST-Profil nicht durch diesen Dokumentationsauftrag ändern. | [ENT-256](../ideenregister/REGISTER.md#ent-256) |
| F-N2 | B – Cachefähige Providerroute/Tarif kontrolliert gegen bisherige Route vergleichen; tatsächliche Kosten, Latenz, Cache-Treffer und semantische Qualität messen. Bezahlte Messungen nur nach gesonderter Budgetfreigabe; kein automatischer Providerwechsel. | [ENT-257](../ideenregister/REGISTER.md#ent-257) |
| F-N3 | C – Kampagnen deutlich über 1.000 Nachrichten; 5.000 Nachrichten als technische Zielgröße, kein Kampagnenlimit und keine erzwungenen Neustarts. Getrennte persistente Ablage nur bei nachgewiesenem verbleibendem Bedarf und gesonderter Architekturentscheidung. | [ENT-258](../ideenregister/REGISTER.md#ent-258) |
| F-N4 | C – Alte abgeleitete Anzeigen kompakt speichern und bei Bedarf aus dem damaligen Zustand rekonstruieren. Originalprosa, Events, Swipes, notwendige Diagnose- und Quelleninformationen erhalten; keine Änderung des persönlichen Profils oder heutiger UI durch diesen Auftrag. | [ENT-259](../ideenregister/REGISTER.md#ent-259) |
| F-N5 | A – Später kontrollierter semantischer A/B-Vergleich für Extractor-Kürzungen auf aktuellem Produktstand; bezahlte Messungen erst nach ausdrücklicher gesonderter Budgetfreigabe. Kein X-Skip bei erzählten Zügen, keine Firewall-Abschwächung. | [ENT-260](../ideenregister/REGISTER.md#ent-260) |
| F-N6 | D – A und C kombinieren: relevante Begleiter und aktuelle Szene priorisieren, feste Anweisungstexte vom dynamischen Budget trennen; mechanische Pflichtangaben schützen, situationsrelevante Quest-/Populationsfakten erhalten. Kein pauschaler Vorrang aller Erinnerungen. | [ENT-261](../ideenregister/REGISTER.md#ent-261) |
| GPT-F-01 | Eventlog und deterministischer Fold bleiben die einzige mechanische Wahrheit. Kein Rewrite, keine zweite unabhängig veränderbare Zustandsbank. | [ENT-262](../ideenregister/REGISTER.md#ent-262) |
| GPT-F-02 | Offline-CPU-Messungen und tatsächlich erlebte Hostwartezeit getrennt ausweisen. Speicheranzahl, Hintergrundverarbeitung und sichere Folgeeingabe im realen ST-Host messen. | [ENT-263](../ideenregister/REGISTER.md#ent-263) |
| GPT-F-03 | Revisionsdienst und Persistenz müssen alle bestehenden Schutzfälle erhalten. Revisionsnummer und Dateigröße allein genügen nicht als Integritätsnachweis. | [ENT-264](../ideenregister/REGISTER.md#ent-264) |
| GPT-F-04 | Alte abgeleitete Anzeigen nach Möglichkeit bei Bedarf rekonstruieren. Events, Originalprosa, Swipe-Varianten und erforderliche Belege bleiben erhalten. | [ENT-265](../ideenregister/REGISTER.md#ent-265) |
| GPT-F-05 | Kontextbudget situationsabhängig organisieren. Mechanische Pflichtangaben und relevante anwesende Personen schützen. Keine pauschale Vorrangregel für alle Erinnerungen. | [ENT-266](../ideenregister/REGISTER.md#ent-266) |
| GPT-F-06 | Katalogauswahl darf bekannte Ziele und Gegenstände nicht unerreichbar machen, unbekannte Inhalte nicht offenbaren und keine zusätzlichen Pflichtzüge erzeugen. Eindeutige Referenzen weiterhin über den bestehenden Gesamtzustand auflösen. | [ENT-267](../ideenregister/REGISTER.md#ent-267) |
| GPT-F-07 | Historisch abgelehnte Deltas nicht als grundsätzlich nutzlos behandeln. Keine Abschwächung der Firewall; Extractor-Kürzungen auf dem tatsächlich aktuellen Produktstand prüfen. | [ENT-268](../ideenregister/REGISTER.md#ent-268) |
| GPT-F-08 | Invariantenprüfer mit gestaffeltem Aufwand einsetzen. Mutationstests und echte Revisionsschutzfälle ergänzen; keine vollständige Langzeitprüfung pro Spielzug. | [ENT-269](../ideenregister/REGISTER.md#ent-269) |
| GPT-F-09 | Für neue Inhalte aus B–J die relevanten Langzeitmessungen berücksichtigen, nicht jedes Mal sämtliche 41 Messmomentaufnahmen wiederholen. Bereits bestätigte Kontextabnahmen I/J bleiben verbindlich. | [ENT-270](../ideenregister/REGISTER.md#ent-270) |
| GPT-F-10 | 5.000 Nachrichten als technische Zielgröße, nicht als Kampagnenlimit. Getrennte persistente Ablage nur bei nachgewiesenem verbleibendem Bedarf und gesonderter Architekturentscheidung. | [ENT-271](../ideenregister/REGISTER.md#ent-271) |
| GPT-F-11 | Caching, Modellwechsel und Formatänderungen nach tatsächlichen Kosten, Zeitmessungen und semantischer Qualität beurteilen. Keine Hochrechnung als erwiesene Einsparung behandeln. | [ENT-272](../ideenregister/REGISTER.md#ent-272) |

**Prüfvorbehalte des GPT-Gegenreviews:** Die ca. 35 s bei 5.000 Nachrichten sind aus Einzeloperationen und drei angenommenen Speicherungen abgeleitet, nicht gemessene End-to-End-Wartezeit im ST-Host. Der Präfixanteil ist eine Schätzung, nicht belegtes Cachepotenzial eines konkreten Providers. Die kompakte X-Gegenprobe ist 24/24 weltgleich, aber nur 20/24 im vollständigen Vergleich nach Normalisierung; 22/24 ursprüngliche Replays stimmen mit dem Original überein. Historisch verworfene Deltas können nach Fachkorrekturen gültig werden. Langlaufkontext auf C-0/.279 gesondert messen. Der Invariantenprüfer hat die Edit-Wirkung teilweise nur informativ klassifiziert; echte Revisionsschutzfälle ergänzen. Synthetische Messung ist keine natürliche Langzeitabnahme. Die Forschungsrohdaten bleiben unverändert.

**Vorgeschlagene fachliche Reihenfolge (noch kein Auftrag):** F5 und geeignete Teile von F4 zuerst nach aktueller Basismessung; F1/F2 gemeinsam planen; F3 und F6 nach Nutzen und gesonderter Freigabe. Ein ausführlicher Fachplan F bleibt zu erstellen. Bestehende F/E-Produktfreigaben, laufende .279-Arbeit und persönliche Usertests bleiben unabhängig.

### 9.7 Eigenständige Implementierungspakete

| Paket | Inhalt | Abnahme |
|---|---|---|
| F1 Revisionsdienst | ein inkrementeller Fingerabdruck je Nachricht; ersetzt die vier Ganzchat-Pfade; `canonical` einmal | Verify-Modus gegen die alten Funktionen in allen Tests; Zugprofil bei 1.000 Nachrichten |
| F2 Persistenz | weniger Klone und Signaturen je Speicherung; effizienter, gleichwertiger Integritätsnachweis beim Rücklesen (Revision und Größe allein genügen nicht); historische Anzeigen kompakt und rekonstruierbar | Speicher-Rennen-Smokes (ST 1.19.1), Speicherkosten-Messung |
| F3 Extractor-Ausgabe | Räumungs-`quest.ready` entfällt; Nullfelder; firewall-abgeleitete Situationsvokabulare | bezahlter A/B mit semantischem Prüfmaß; Firewall unverändert |
| F4 Invarianten | Prüfer in die reguläre Suite und als `#audit`-Werkzeug; Generator als modellbasierter Test | Mutationstest 8/8; keine Laufzeitabhängigkeit |
| F5 Kontext- und Katalogbudget | Relevanzauswahl für PLACES/ANCESTRY/OBJECTS; im Erzählerblock feste Anweisungstexte der Questabschnitte außerhalb des Budgets oder gekürzt, situationsabhängige Rangfolge mit geschützten Pflichtangaben und relevanten Begleitern/Anwesenden | Langläufe 1.000/2.500 Nachrichten mit `kontext_verdraengung.mjs` und `katalog_wachstum.mjs`: Begleiterblock und Personenkontinuität ≤ 10 % verworfen, keine Pflichtangabe verdrängt |
| F6 Inkrementeller Fold | autoritativer Pfad nutzt geprüfte Stützpunkte | M2 an allen Grenzen, periodische Vollprüfung |

### 9.8 Registerbezug (übernommen)

Nach [01](../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister) übernommen. Bestehende Produktstatus bleiben unverändert; die nachstehenden Beobachtungen und Querverweise wurden ergänzt:

| Eintrag | Ergebnis dieses Berichts |
|---|---|
| TECH-02 | gemessenes Wachstum liegt vor; Zählung bleibt zurückgestellt |
| TECH-05 | Katalogbudget F5 |
| TECH-06 | §4 mit Korpus |
| TECH-07 | Cache-Struktur belegt, Tarif offen |
| TECH-11 | §5.3 |
| TECH-16 | Langlauf und Invariantenprüfer ausgeführt |
| PLAN-05 | Messwerkzeug geliefert, natürliche T2-Messung offen |
| TECH-03 | neu abwägbar, Nutzen nur Wartung |
| ENT-226, ENT-252 (bestehend) | Abnahme gegen Forschung F: Prüfmaß und Schwellen nach §2.4 und F5 |

Neue Sachideen (jeweils beschlossen als Planungsrichtung, nicht umgesetzt):

| Paket | Registerkennung |
|---|---|
| F1 | [TECH-20](../ideenregister/REGISTER.md#tech-20) |
| F2 | [TECH-21](../ideenregister/REGISTER.md#tech-21) |
| F3 | [TECH-22](../ideenregister/REGISTER.md#tech-22) |
| F4 | [TECH-23](../ideenregister/REGISTER.md#tech-23) |
| F5 | [TECH-24](../ideenregister/REGISTER.md#tech-24) |
| F6 | [TECH-25](../ideenregister/REGISTER.md#tech-25) |

Die sechs Nutzerentscheidungen und elf GPT-Präzisierungen stehen unter ENT-256–ENT-272. TECH-05/06/16 bleiben übergreifende Bestandseinträge; die konkreten Pakete sind über Querverweise verbunden, kein zweiter Implementierungsplan. Zusätzlich sind TECH-01/09/14 als betroffene Mess-/Architekturleitplanken verknüpft. Keine Produktstatuswechsel.

### 9.9 Messplan für natürliche Tests

Je Spielzug erfassen, wie in [durchschnittsmessungen](../testrun_10b/durchschnittsmessungen/README.md) vorgesehen:

- Build und Route je Rolle;
- `stream` an/aus;
- Eingabetyp;
- Aufrufe;
- Eingabe-, Ausgabe-, Cache- und Reasoning-Tokens;
- vier Zeitpunkte: Senden, erster Satz, Erzählende, sichere Folgeeingabe.

Neu hinzu kommen:
- **Speicherungen je Zug:** Zahl und Dauer, Telemetrie des Persistenzpfads.
- **Chatgröße in MB** bei jedem Abschnitt.
- **Ausgabe des Extractors** je Zugart.

Keine neuen bezahlten Serien ohne Freigabe.

---

## 10. Reproduktion

```bash
git worktree add --detach /tmp/p277 cd5a9536642524b8cb8e47140aae1e6258445928
```

Danach die Skripte aus [`werkzeuge/`](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/) mit `--engine /tmp/p277/avereth-engine` aufrufen. Aufrufe und Laufzeiten stehen im [Beleg-README](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md). Die synthetischen Chats (bis 89 MB) werden nicht eingecheckt; sie entstehen deterministisch neu.

Reihenfolge für die Langlaufergebnisse (§2.2, §2.4, §6.2, §8.2):
1. `kampagnen_regie.mjs` je Profil und Seed (Tabelle im Beleg-README) erzeugt die Momentaufnahmen und die Aufrufprotokolle.
2. `langlauf_auswertung.sh` misst alle Momentaufnahmen.
3. `zugkosten_reihe.sh` misst die Engine-Arbeit je Zug.
4. `kerntabelle.py`, `langlauf_tabellen.py` und `promptwachstum.py` erzeugen die Tabellen.
5. `katalog_wachstum.mjs`, `kontext_verdraengung.mjs` und `invarianten.mjs` liefern die Inhalts- und Konsistenzprüfungen.
