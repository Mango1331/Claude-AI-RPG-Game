# Avereth · Unabhängige Gesamtarchitekturprüfung A0 .298 (Claude)

**Forschungsbericht · 16.12.2026 · Basis A0 `.298`, `experiment/211-openrouter-helper-single-runner`, HEAD `6a32b6ca`**

Keine Produktimplementierung, keine Änderung auf A0, keine Modellaufrufe, keine Freigabe und keine vorweggenommene Nutzerentscheidung. Alle Empfehlungen sind Vorschläge für das GPT-Gegenreview und für den Nutzer.

[Befundverzeichnis (87 Befunde + 19 Ergänzungen)](BEFUNDE.md) · [Messungen](MESSUNGEN.md) · [Werkzeuge und Prototyp-Diffs](werkzeuge/README.md)

---

## Inhalt

- [Vorgehen und Grenzen](#vorgehen-und-grenzen)
- [1 Management-Zusammenfassung](#1-management-zusammenfassung)
- [2 Tatsächliche Gesamtarchitektur und Verantwortlichkeiten](#2-tatsächliche-gesamtarchitektur-und-verantwortlichkeiten)
- [3 Positive Entscheidungen, die bleiben sollen](#3-positive-entscheidungen-die-bleiben-sollen)
- [4 Konkrete Schwächen mit Codebelegen](#4-konkrete-schwächen-mit-codebelegen)
- [5 Messungen und experimentelle Belege](#5-messungen-und-experimentelle-belege)
- [6 Alternative Varianten](#6-alternative-varianten)
- [7 Priorisierte Empfehlungen](#7-priorisierte-empfehlungen)
- [8 Nutzen, Aufwand und Risiko](#8-nutzen-aufwand-und-risiko)
- [9 Sinnvolle Reihenfolge künftiger Arbeiten](#9-sinnvolle-reihenfolge-künftiger-arbeiten)
- [10 Offene Nutzerentscheidungen](#10-offene-nutzerentscheidungen)
- [Abgleich mit User34](#abgleich-mit-user34-erschienen-während-der-prüfung)
- [Gesamturteil](#gesamturteil)

---

## Vorgehen und Grenzen

1. **Zehn Prüfbereiche parallel** auf dem festen A0-Stand: A Engine und Modellarchitektur, B Weltzustand und Gedächtnis, C1 Quests und Gilde, C2 Kampf und Progression, C3 Gegenstände, Handel, Gruppe und Reisen, D Bühne gegen Freitext, E Performance, F Altlasten und Testarchitektur, G frühere Entscheidungen von Claude, GPT und Codex, H klassische Spiel- und LLM-Architekturen (externe Recherche). Jeder Befund enthält Codebelege, Messung, die Varianten A optimieren · B vereinfachen · C Alternative · D unverändert, eine Empfehlung und die acht Bewertungskriterien des Auftrags.
2. **Eine adversariale Prüfrunde** in sechs Batches. Die Prüfer sollten jeden Befund widerlegen, Zahlen nachrechnen und Prioritäten gegen das natürliche Spiel stellen. Dazu kam eine Vollständigkeitsprüfung. Gemäß 01_ARBEITSWEISE gab es keine weitere Skeptikerkaskade.
   **Ergebnis:** 40 Befunde bestätigt, 47 teilweise bestätigt (mit Korrekturen), keiner ganz widerlegt. Die Prioritäten sanken deutlich: vorher 4 × P1 und 35 × P2, danach kein P1 und 12 × P2. Dazu kommen 19 Ergänzungen.
3. **Eigene Stichproben.** Ich habe die Sendesperre (`action_status.js:7`), die Thekenprüfung (`counter.js:146–148`), die Ortsanlage „my room“ (`world.js:1699–1727`), den deutschen Atlas-Text im Erzählerblock und die Zwischenfilme (`frame.js:386–394`) selbst nachgesehen. `npm test` lief auf A0 grün: 4.972/4.972.

**Grenzen:**
- Kein Browser-Heap gemessen.
- Keine bezahlten Modellaufrufe. Alle Latenzen stammen aus vorhandenen Aufnahmen.
- Die Ergebnisse von Codex' Phase II-B (`testrun_10b/openrouter-20261216-ui-naturtest/`) sind während der Prüfung erschienen. Sie wurden auftragsgemäß weder ausgewertet noch verändert.
- User34 (`.298`) erschien ebenfalls währenddessen. Er wird [unten](#abgleich-mit-user34-erschienen-während-der-prüfung) nur abgeglichen, nicht neu analysiert.

**Datengewichtung:** Maßstab für Spielrelevanz sind die persönlichen Läufe (Featherless, GLM-5.3-Flash). Zahlen aus dem KI-Runner (OpenRouter) gelten nur als Hinweis auf seltene Fehlerbilder ([MESSUNGEN](MESSUNGEN.md#zwei-datenquellen-getrennt-gewertet)).

---

## 1 Management-Zusammenfassung

**Die Architektur ist tragfähig.** Der Kern ist für ein LLM-RPG ungewöhnlich sauber und muss nicht neu gebaut werden:
- Event Sourcing je Nachricht und Swipe mit Voll-Fold.
- Eine deterministische Engine als einzige Autorität über Mechanik, Geld und Verträge.
- Drei getrennte Modellrollen mit gedeckelten Wiederholungen.
- HUD- und Bühnenwege ohne Planner.
- Das Gildenbrett ohne Modell seit .296.
- Eine einzige Buchungsgrenze im Handel.

Nach der Gegenprüfung gibt es **kein P1-Problem** und **keinen grundlegenden Strukturfehler**.

**Die Wartezeit ist ein Routen- und Präsentationsthema, kein Engine-Thema:**
- Ein erzählter Zug kostet im natürlichen Spiel im Median 45 s Modellzeit. Die Engine braucht davon 17 ms (0,045 %).
- Der Spieler wartet vor allem auf die ≈ 27 s vor dem ersten sichtbaren Text, und das **ohne Streaming**: Drei persönliche ST-Logs zeigen ausschließlich `stream:false`, entgegen ENT-256. Streaming einzuschalten ist der billigste Hebel.
- Während des Weltabgleichs (Extractor, Median 16,5 s) ist das Senden gesperrt. Die meisten Züge kommen zwar erst lange danach (Median 100 s nach Erzählungsende), aber die Sperre ist spürbar (User33, User34).
- Die Telemetrie `wait_ms` misst diese Sperre nicht.

**Kleine, lokale Spielfehler mit großem Hebel:**
- **„Mein Zimmer“ wird eigener Ort.** Daraus entstehen Wirt-Duplikate.
- **Die Theke kauft bei erzählten Aufkäufern ohne Ladenwort im Namen nicht an.** Das trifft die Kernschleife Jagen und Verkaufen.
- **Der Erzählerblock bekommt deutschen Atlas-Text**, und die Tierangaben widersprechen teils den Populationen.
- **Fangen, Geleit und Bewachen sind per Freitext nicht vollwertig spielbar.** Das verstößt gegen „UI ergänzt Freitext“.

Jeder der vier Punkte ist mit einem kleinen Eingriff behebbar.

**Die eigentlichen Schulden betreffen Prozess und Altlasten, nicht den Entwurf:**
- Das additive Muster „eine Wortliste pro Beobachtung“ kehrt nach dem Rückbau zurück.
- 27 benutzte Ablehnungsgründe haben keine Klasse und gelten deshalb still als P.
- Das Kompatibilitätsfenster ab .130/.132 und die Ruleset-1-Testbasis erzeugen bei jeder Vertragsänderung neuen Altcode (TECH-03).
- `applyWorld` ist eine Funktion mit 5.436 Zeilen.

Nichts davon schadet dem Spiel heute. Alles verteuert die Weiterentwicklung durch Agenten.

**Was nicht getan werden sollte:**
- Rollen zusammenlegen.
- Router-Modelle einführen.
- Für Prompt-Caching umbauen.
- Snapshots oder Upcasting einführen, den Voll-Fold ersetzen.
- ECS- oder GAS-Frameworks übernehmen.
- Performancearbeit an der Engine.
- Den Handel ohne Kanonentscheidung umbauen.

Dazu kommen 28 Befunde, die nach der Prüfung P4 sind (bewusst lassen oder künstlich).

**Empfehlung:** Nach Abschluss von II-B eine **begrenzte Konsolidierung**: ein Paket kostenloser Korrekturen und eine Entscheidung zu den Altpfaden. Danach den Schwerpunkt **auf Inhalt und Spielgefühl** legen. Das deckt sich mit Teil II des User34-Reviews.

---

## 2 Tatsächliche Gesamtarchitektur und Verantwortlichkeiten

### 2.1 Zugablauf auf A0

Ein Spielerzug ist eine deterministische Engine-Hülle um im Normalfall höchstens drei Modellrollen: Planner, Erzähler und Extractor. Selten kommen Forge und `party_decision` hinzu.

| Schritt | Ort | Modell | Aufgabe |
|---|---|---|---|
| 1 Eingang | `index.js` Interceptor, `src/action_composer.js` | – | Jede Eingabe (Bühne, Hub, #-Befehl, Freitext) wird eine echte ST-Nachricht. UI-Wege tragen ein gebundenes `action_input`. Während des Weltabgleichs ist Senden gesperrt (`action_status.js:7`). |
| 2 Vorbereitung | `src/v4/runtime.js` `prepareGenerationAsync` | – | Fold des ganzen Chats, `readTurn`, Weiche nach Eingabeart. |
| 3a Steuerkanal | `src/commands.js`, `src/v4/native_actions.js`, `engine.js playerTurn` | – | #-Befehle, Verwaltung, Erstellung, Tod, ohne Modell. |
| 3b HUD-Auswahl | `executeMappedTurn` | – | Typisierte Auswahl bucht direkt. Bei ruhigem PULSE und Routine (Gilde, Theke) gibt es ein lokales Panel ohne Erzählung (ENT-471). |
| 3c Freitext | `plannedTurn` → `planMessage` | Planner (`plan-c1.0-atlas`, höchstens 3 Aufrufe) | Absicht deuten, dann `parsePlan` → Agency-Guard → `mapPlan` → V4-Befehle (27 Handler in `commands.js`) oder V3-Intention (Kampf). |
| 4 Buchung | `commands.js`, `combat.js`, `trade.js`, `quests/` | Forge und `party_decision` selten | Würfel, Mechanik, Ereignisse am Nachrichtenrecord. |
| 5 Erzählung | ST-Generierung, `context.js` Engine-Block | Erzähler (Vertrag 39.315 Zeichen) | Szene erzählen. Den Engine-Block setzt `setExtensionPrompt`. |
| 6 Weltabgleich | `processReplyAny` → `runExtraction` | Extractor (`extract-6.3-atlas`, JSON Lines, 1 Notvertrag) | Jede nicht leere Antwort wird extrahiert. Firewall und `world.js applyWorld` übernehmen die D/V/S-Folgen. |
| 7 Persistenz | `src/v4/action_persistence.js` | – | Verifizierte Ganzchat-Speicherung: dirty, pending, applied, dazu native ST-Saves. |

Swipe und Regenerate erzählen dieselbe gebuchte Mechanik neu, ohne neuen Planner-Aufruf und ohne neuen Wurf (`runtime.js:935`).

Im natürlichen Spiel erreichen nur **92 von 367 Zügen** den Planner. Der Rest läuft über HUD, Bühne, #-Befehle oder Panels. Im Mittel sind es 1,84 Modellaufrufe je Zug.

### 2.2 Verantwortlichkeiten nach Kanon und nach Code

| Verantwortung | Kanon (ENT-409/410, §13) | Ist auf A0 |
|---|---|---|
| Mechanik, Geld, XP, Verträge, Kampf | Engine | Engine. Gildenbrett seit .296 ohne Modell. Die Firewall verhindert Vertragsabschlüsse durch den Extractor (`firewall.js:314–327`). |
| Szene, Atmosphäre, Nebenfiguren | Erzähler | Erzähler. Die Engine liefert Rahmen, keine Mikrogeographie. **Neu seit 15.12.:** Die Zeile `LOCAL SETTING` bringt deutschen Atlas-Text in den englischen Block (K-01). |
| Dauerhafte Weltfolgen (D/V/S) | Extractor, fehlertolerant, keine sprachlichen Belegprüfungen | Extractor plus `applyWorld`. Fehlertoleranz (snap, openP) ist umgesetzt. Sprachheuristiken für Ansehen, Wesenszüge, Pläne und Versprechen bestehen aber weiter (A-01, G-02). Die Prosafilter in `ownership.js` laufen im Produkt. |
| Deutung von Freitext | Planner | Planner, dazu mehrere Regex-Leser über denselben Text (A-03). Sie sind selten wirksam. |
| Preise und Zustimmung beim Handel | Engine bucht, keine ungewählte Buchung (ENT-417/425) | Eine Buchungsgrenze (`bookPurchase`/`bookSale`) mit sechs Eingängen davor und einem Prosa-Preisnachweis im Planner-Vertrag (C3-01, C3-02). |
| Lokal oder erzählt | ENT-471: lokal nur für Bühnenwahlen | Entscheidung über UI-Flags (`guildRoutine`, `tradeRoutine`, `readGuildOnArrival`), Engine prüft nach. Kanonkonform, aber mit mehreren Einspeisepunkten (D-01). |
| Zustand und Gedächtnis | Event Sourcing, keine zweite Zustandsbank | Ereignisse je Nachricht und Swipe, Voll-Fold ab Nachricht 0, UI-Projektion nur als Cache. |

### 2.3 Größe und Verteilung

- **Code:** Engine-Kern `src/*.js` ≈ 19.100 Zeilen in 43 Dateien. V4-Schicht `src/v4` ≈ 37.000 Zeilen in 86 Dateien, dazu `quests/` 1.219 Zeilen. UI-JavaScript ≈ 16.400 Zeilen in 124 Dateien.
- **Assets:** `src/ui` belegt ≈ 101 MB, fast nur Bühnenbilder und Audio. Sie werden bei Bedarf geladen. Das ST-Paket enthält keine Tests.
- **Tests und Werkzeuge:** Tests ≈ 115.000 Zeilen in 640 Dateien, Werkzeuge ≈ 31.700 Zeilen.
- **Größte Einzelstellen:**
  - `world.js applyWorld` ist eine Funktion mit 5.436 Zeilen (167 Helfer, 62 geteilte Sammlungen).
  - `commands.js` hat 3.756 Zeilen, davon 1.783 im Handler-Objekt.
  - `context.js buildContext` 479 Zeilen, `planner.js mapPlan` 341, `parsePlan` 283.
- **Statische Prompts:** Planner 52.533 Zeichen (≈ 87 % des Requests), Extractor 38.199, Erzählervertrag 39.315. Die dynamischen Teile sind gedeckelt (`historyTurns` 4, `contextBudget` 2400).
- **Kommentare:** 24 % der `src`-Bytes. Davon sind 31–50 % Build- und Review-Historie (F-06).

### 2.4 Gemeinsamer Kern und Altzweige

V3 und V4 teilen echten Kern, der **kein Legacy-Code** ist:
- `engine.js playerTurn` (Kampf, Erstellung, #-Befehle).
- `delta.js reportToEvents` mit 13 gemeinsam genutzten Schlüsseln über die Brücke `v3()` (`world.js:988–994`).
- Hilfen aus `interpret.js` (`planner.js:5/40`, `catalog.js:23`, `runtime.js:50`), `guardCommands` (`runtime.js:419/433`) und `playerTurnV4` (`native_actions.js:154`).

Ein Rückbau nach dem Wortlaut von A-04 („interpret.js stillgelegt“) würde genau diese Funktionen treffen. Davor warnt Kanon §0.

Echte Altzweige lehnt `campaignSupport` (`runtime.js:112–133`) im Produkt ab: V3-Kampagnen, Pfad A (Interpreter), Ruleset 1, private Aufträge, Builds vor .130/.132. Sie leben trotzdem in Runtime, Planner, Kampf, Weltübernahme und vor allem in den Tests weiter (Abschnitt 4, HB-7).

---

## 3 Positive Entscheidungen, die bleiben sollen

Diese Systeme sind gut gelöst. Für keines empfiehlt die Prüfung einen Neubau.

| System | Warum es trägt | Beleg |
|---|---|---|
| **Event Sourcing je Nachricht und Swipe, Voll-Fold, Ergebnisse statt Würfe** | Swipe, Edit und Löschen sind ohne Sondermechanik korrekt. Der Fold ist billig und linear. Snapshots und Upcasting lösen heute kein Problem. | Fold User30 6–8 ms (199 Nachr.), synthetisch 2.500 Nachr. ≈ 50 ms; `host.js:179`; H-05, B-11, E-04 |
| **UI-Projektion nur als Cache** | Keine zweite Wahrheit, begrenzter Speicher | `projection.js:79–81` (Kopf plus höchstens zwei Checkpoints) |
| **Getrennte Rollen Planner, Erzähler, Extractor; JSON Lines mit einem Notvertrag** | Die Fusion war in .203 messbar schlechter. Der Extractor überlappt meist die Lesezeit. Die Begründung „vollständig verdeckt“ ist aber falsch und sollte durch die Zeitstempelmessung ersetzt werden. | A-07, H-04, G-06; `slack.py` |
| **Gedeckelte Wiederholungen** | Planner höchstens 3 Aufrufe (nicht 4, wie G-07 annahm), Extractor 1 Notfall. Natürlich 3,9 % Planner-Reparaturen. | `runtime.js:233–321` |
| **HUD- und Bühnenwege ohne Planner** | 75 % der natürlichen Züge brauchen keinen Planner | 92 von 367 Zügen mit Planner |
| **Engine-Gildenbrett, `defineBlock`, ein Richter, Firewall** | Questfamilien sind Daten (9–117 Zeilen je Familie). Der Extractor kann keine Verträge abschließen. | `quests/blocks.js:56–62`, `firewall.js:314–327`; H-08, C1-06 |
| **Datengetriebene Skills, Monster, Klassen mit Effektbudgets; Forge nur Prosa** | Neue Inhalte ohne Engine-Code; Forge hat keine mechanische Macht | `skills.js:19/86–90`, `forge.js` (111 Zeilen); C2-F8 |
| **Deterministische, ereignisgebundene Beute** | Replay-fest. Eine Ziehungskopplung (K-03) ist dokumentiert und gehört zur Replay-Epoche. | `loot.js:1–26`, `rng.js:22–30` |
| **Eine Buchungsgrenze im Handel, nur Gold, `#pay` auf Klon, Entscheidungen verfallen nach jeder C-Antwort** | Keine Doppelzahlung, keine ungewählte Buchung | `world.js:3135–3136`; C3-Bericht |
| **`campaignSupport` am Host** | Prüft an jedem Eintritt (`index.js:433, 652, 796, 373, 758`). Eine zusätzliche Prüfung in `prepareGenerationAsync` wäre eine überflüssige Schutzschicht. | V5-Querbefund |
| **PULSE, Dungeon-Zyklen, Populationen** | Deterministisch, klein, ohne Modellaufruf. PULSE: 131 Ziehungen, 11 offen, 10 erzählt, 0 Ablehnungen. „Kein perfekter Weltsimulator“ ist eingehalten. | K-05, K-06, K-07 |
| **Charaktererstellung, Tod, NPC-Begleiter** | Schlank, ohne Modell; im natürlichen Spiel kaum Last | K-09, K-10, K-14 |
| **Bühne ohne Modellaufrufe, Lazy Assets, `display_text` nie im Prompt** | Die UI ergänzt den Freitext, ersetzt ihn nicht | `host.js:666–677`, `hud.js:13`; K-11, K-13 |
| **Gedeckelte Prompts, Lore-Brücke als gescanntes, nicht eingefügtes Prompt** | Kein Wachstum der dynamischen Teile | `index.js:49`, `index.js:238–242` |
| **Testprofile (II-A), Telemetrie im Record, `persistView`-Kompaktierung** | Grün heißt wieder etwas; Messung ohne Browser möglich | `tools/test_profile.mjs`; E-Bericht |

**Lobpunkte, die die Prüfung korrigiert hat:**
- `ownership.js` ist keine reine Testinvariante: Nur die Assertion ist aus, die Prosafilter laufen im Produkt.
- Die Beute ist deterministisch, aber die Ziehungen sind gekoppelt.
- Die Rollentrennung stimmt, ihre Begründung nicht (siehe oben).

---

## 4 Konkrete Schwächen mit Codebelegen

Zwölf Hauptbefunde (HB) bündeln alle Befunde mit Endpriorität P2 und die wichtigsten P3-Themen. Alle Einzelheiten, Korrekturen und Varianten stehen im [Befundverzeichnis](BEFUNDE.md).

### HB-1 · Wartezeit: kein Streaming, Sendesperre, falsche Messstelle · P2

*Befunde E-02, E-03, G-06, N-05, E-06, G-05; Bezug D-05, C2-F2, U34-02/07/08*

**Was wartet der Spieler?**
- Ein erzählter Zug kostet im Median **45,2 s Modellzeit**: Erzähler 23,9 s, Extractor 16,6 s, Planner 5,8 s.
- Vor dem ersten sichtbaren Text vergehen im Median **26,6 s**, p90 70 s.
- Das ausgelieferte Preset setzt `stream_openai:false` (`presets/Avereth Narrator V4.json:18`). Die persönlichen ST-Logs zeigen ausschließlich `stream:false`: User26 34/34, User29 70/70, User30 130/130 Anfragen. ENT-256 („Streaming als persönliche Einstellung“) ist im Profil des Nutzers also nicht umgesetzt.

**Was passiert danach?**
- Während der Extractor läuft, ist Senden gesperrt, auch für HUD-Aktionen und #-Befehle. Nur ein Textentwurf bleibt möglich: `action_status.js:7` → `index.js:136–141/173–178` → `action_composer.js:696–739`.
- Die Bühne zeigt seit .291 einen Zwischenfilm bis zum Ende des Weltabgleichs (`frame.js:386–394`, ENT-475).
- Die Zeitstempel zeigen, dass der Spieler im Median **100 s** nach Erzählungsende sendet und nur in **6 %** der Fälle binnen 10 s nach der Freigabe. Der Extractor überlappt also meist die Lesezeit. Die Sperre ist trotzdem spürbar, besonders im Kampf und beim Vorbereiten der nächsten Aktion (User33, User34).

**Was misst die Telemetrie?**
- `wait_ms` (`index.js:449–469`, `runtime.js:894–901`) erfasst nur die Interceptor-Barriere. Weil die UI vorher sperrt, wird diese Barriere nie erreicht. Das Feld fehlt in allen 404 natürlichen perf-Records.
- Die erlebte Sperrzeit ist damit nicht messbar. Daraus entstand der Widerspruch zwischen A-07 und E-02.
- Auch die Hostzeit der Speicherungen landet nur in der Browserkonsole (E-06).

### HB-2 · Verifizierte Ganzchat-Speicherung wächst linear · P2

*Befunde E-01, E-06; Bezug D-02*

**Mechanismus:** `action_persistence.js` signiert je Schreibvorgang fünfmal den ganzen Chat kanonisch (`:14, 39, 53, 73, 79, 86`). Dazu kommen Vorab-Lesen, Schreiben und Rücklesen, und das bei fünf verifizierten Speicherungen je Zug (dirty, pending, applied und native ST-Saves).

**Kosten heute:** Die Client-CPU liegt bei User30 (2,35 MB) bei 229 ms je Speicherung. Mit Hostzeit sind es realistisch ≈ 2–2,5 s je Zug, also 4–5 % der Zugzeit. Das ist heute nicht spürbar.

**Wachstum:** linear, ≈ +0,8 s je Zug je 100 Nachrichten. Ab ≈ 500 Nachrichten sind es ≈ 10 % der Zugzeit, ab 1.000 ≈ 20 %.

**Zwei kleine Hebel sind belegt:**
- `narration.context` ist reine Diagnose (`runtime.js:1188/1457/1545`). Nur für die letzten 20 Antworten gespeichert, wird die Datei um −20 % kleiner.
- Klartext-Signatur mit dem kanonischen Vergleich als Rückfall: −47 bis −60 % (Prototyp-Diff).

### HB-3 · Ortsidentität: „Mein Zimmer“ wird eigener Ort, Wirt doppelt · P2

*Befunde B-03 mit Ursache N-02, B-02; Bezug U34-01*

**Ursache:** `madeDestination` (`world.js:1699–1727`) legt ein `go {new}` als `site` unter der Stadt an. Ob der Spieler eine Unterkunft gebucht hat (`lodgedAt`, `domain.js:592`), prüft es nicht. Die Planner-Regel 7e (`planner.js:121`) gibt „I go up to my room“ ausdrücklich als `go {"new":"my room"}` aus.

**Natürlicher Fall .288 (User30):**
- msg 62: `loc.alderwatch.my_room` entsteht, obwohl `s.lodging = the_mitre_and_key`.
- msg 64: Ein zweiter Wirt entsteht, weil `roleBound` den ersten nicht findet.
- msg 68: Der Wirt wird nach `my_room` verschoben.

**Abgrenzung:** Die vorgeschlagene Rollenbindung auf Siedlungsebene (B-03 A) behandelt das Symptom, die Ursache liegt bei `madeDestination`.

**Nebenbefund B-02:** Die Ortsauflöser normalisieren Namen unterschiedlich. „the mitre & key“ wird von keinem der drei Wege erkannt.

### HB-4 · Theke kauft bei erzählten Aufkäufern nicht an · P2 (neu)

*Befund N-01; Bezug C3-06*

`counterQuotes` liefert Ankaufquoten (`resale`, `counter.js:185`) nur, wenn neben `shopKind` auch `venue` zutrifft (`counter.js:146–148`). `venue` verlangt einen `trade:`-Tag, einen passenden `place.sub` oder `place.kind`, oder ein Ladenwort im Namen. „buyer“ ist kein solches Wort.

**Natürlicher Fall User30 T88:** „Hart & Hide — Buyer of Beast Parts“ hat `kind` `site`, keine Tags und die Rolle „monster-parts buyer“. Ergebnis: `shopKind = loot`, `venue = false`, also keine deterministische Ankaufquote. Der Verkauf fällt auf `trade.ask` und ein Erzählergebot zurück.

**Warum es zählt:** Genau diesen Aufkäufer soll .291 bedienen, und Jagen und Verkaufen ist die Kernschleife des Spielers (User28 REVIEW_02).

### HB-5 · Feldfamilien per Freitext nicht vollwertig · P2

*Befund C1-04*

**Befund:** `custody:'pc'` setzt nur `field_action.js:45`. Erreichbar ist es nur über `#field` (`native_actions.js:100`) und einen Bühnenknopf (`ui/stage/guild.js:245`). `content/commands.json` hat keinen Planner-Befehl für Fangen, Geleit, Bewachen oder Vertreiben. Alle 21 Feldtests laufen über `#field`.

**Freitext-Folgen:**
- „Ich halte Wache bis zur Ablösung“ scheitert in drei von vier Fällen in einem Zeitsprung, weil Freitext-Warten nicht am Alarm hält.
- Geleit geht nur über `party invite`. Dann bekommt die Schutzperson einen gleichen Beuteanteil.

**Kanon:** Das widerspricht dem verbindlichen Grundsatz „UI ergänzt Freitext“ (ENT-409/410). Die neuen Familien erscheinen etwa auf jedem zweiten Brett. Der Erzähler kann außerdem einen Erfolg schildern, den die Engine nie bucht.

### HB-6 · Additives Prosa-Muster und unklassifizierte Ablehnungen · P2

*Befunde G-01, G-02; Bezug A-01, A-03, G-03, F-04*

**Das Muster kehrt zurück:**
- Die Arch-Pakete 1–5 haben netto Code entfernt, die benannten Wortmuster aber nicht gesenkt: 228 → 231.
- Seit .289 kamen 24 Regex-Stellen hinzu, überwiegend in `src/ui/stage` und `quests/counter`.
- Das Verhältnis von Hinzufügen zu Entfernen lag in einer Korrekturphase bei 7,9 : 1.

**27 Gründe ohne Klasse:**
- `reply_hints.js:9–15` klassifiziert 25 Gründe. Alle übrigen gelten als P, und die Korrektur landet im nächsten Erzählerkontext (`:28–41`).
- Von 97 benutzten Gründen sind 70 klassifiziert. 9 Einträge der Klassifikation sind tot.
- Darunter sind die D-Belegprüfungen `regard_evidence`, `regard_mood`, `anchor_first_contact` und `anchor_mood` (`world.js:350–372, 974–986`). Sie haben den Rückbau nach §13 überlebt.

**Wirkung:** Im natürlichen Spiel wurden von 15 Einstellungsnotizen **0 übernommen**. Die Ablehnungen treffen 2–6 % der Antworten.

### HB-7 · Altpfade und Kompatibilitätsfenster (TECH-03) · P2, Nutzerentscheidung

*Befunde F-02, F-03, A-04, B-05, C2-F1, C1-01, C1-02, G-04, F-07*

**Zwei Fenstergrenzen:** `FLAGLESS_SINCE .130` und `CONTRACT_SINCE .132` (`runtime.js:103/109`) lassen Kampagnen vieler Builds zu.

**Folge bei Vertragsänderungen:** Jede Änderung erzeugt Kompatibilitätscode. Beispiel: .294 fügte mit `plan-c1.0` sofort `legacyMap` und `oldQuest` ein (`runtime.js:1437–1442`, `world.js:227–276`). Seit .287 kamen netto +39 `rulesetOf`-Zeilen hinzu, meist neue `>= 2`-Wächter. Insgesamt gibt es ≈ 202 Ruleset-Vergleiche in 36 Dateien.

**Testbasis:**
- 88–107 Testdateien laufen über `loadContent()` auf Ruleset 1. Die Harness-Kampagne hat standardmäßig Pfad A und würde im Produkt abgelehnt.
- Der v1-Gildenvertrag ist ein zweiter Richter ohne Erzeuger (C1-01).
- Private Aufträge sind unerreichbar (C1-02).
- Einstellungen und README bieten V3 und Pfad A noch an (F-03; `index.js:259` kündigt „package E“ an).

**Wichtige Korrekturen der Prüfung:**
- Der Batch-Korpus ist V4-C/Ruleset 2, nicht Ruleset 1. Ein R1-Rückbau berührt die Goldreferenzen also nicht.
- `plan-c0`-Zweige und der linienlose Kampfzweig sind dagegen im verbindlichen Batch-Replay aktiv.
- ENT-353 (01.12.) verlangt „nur mit passendem Paket, keine flächendeckende Legacy-Bereinigung“.
- Ein Rückbau braucht deshalb eine ausdrückliche Nutzerentscheidung und muss mit der Korpusentscheidung zusammengehen.

### HB-8 · Handel: sechs Eingänge, Preisnachweis über Modellzitat · P3 auf heutiger Route

*Befunde C3-01, C3-02, H-02, G-03, C3-03; Ergänzung K-04*

**Struktur:** Vor einer Buchungsgrenze liegen sechs Eingänge mit eigenen Vorprüfungen. Der Planner-Vertrag verlangt `price_evidence`. Rund 325 Regexe stehen über sieben Module verteilt. `finance_evidence.js` ist von 420 auf 753 Zeilen gewachsen.

**Datenlage:**
- Der Runner (.287) zeigt 33,8 % Reparaturen bei Handelszügen.
- Im natürlichen Spiel wurden 8 von 290 Freitextzügen mit Handel geführt, 81 % der Transaktionen liefen über HUD/Bühne, und seit .287 gab es **0 Handelsreparaturen**.
- Der Zuwachs der Sprachregeln war vom Nutzer beauftragt (ENT-456).

**Bewertung:**
- Das Hauptargument ist Codeabbau, nicht Zuverlässigkeit.
- C3-01 B („Freitext bindet nicht mehr“) kollidiert mit der Nutzerentscheidung vom 15.12.
- C3-02 B (Engine liest Beträge aus dem Spielertext statt aus einem Modellzitat) ist der kleinste sinnvolle Schritt. Er wird P2, falls der Routenvergleich ENT-257 zu einer OpenRouter-Route führt.

### HB-9 · Release-Gate: exakte Goldreferenz · P2, Nutzerentscheidung

*Befund F-01*

**Heutige Regel:** Die exakte Goldreferenz über die historischen Korpora (`replay.mjs:44–46` ignoriert nur `ms`/`version`) ist bei großen Produktänderungen Release-Pflicht. 61 von 344 Commits seit 02.12. berühren `tests/replay/reference`. Seit II-A laufen die drei strengen Vergleiche nur noch in `history`/`replay`/`release`/`deep`.

**Prototyp Invarianten-Replay:** 109 s Laufzeit, 0 Fehlalarme. Die Mutationsprobe zeigt aber Lücken:

| Injizierter Fehler | Erkannt |
|---|---|
| geleerte Records | 0 von 425 |
| entfernte Zeitereignisse | 0 von 148 |
| Ortsereignisse | 54 von 174 |

Damit erfüllt das Invarianten-Replay das festgelegte Ablösekriterium (TESTKONSOLIDIERUNG README, Schritt 6) noch nicht.

**Nebenbefund:** Die Notiz in `accepted.json` („83 offen“) ist veraltet und führt Agenten in die Irre.

### HB-10 · `applyWorld` ist eine Funktion mit 5.436 Zeilen · P3

*Befunde B-04, F-04, A-06*

**Umfang:** `world.js:394–5829` hat 167 Helfer auf oberster Ebene, 29 `let`, 62 geteilte Sammlungen und einen Switch mit 40 Fallgruppen. Die Funktion ist von .179 (3.091 Zeilen) auf .290 (5.419 Zeilen) gewachsen.

**Was das Problem ist:** Faktisch ist es ein Modul in einer Closure. Problematisch ist der geteilte veränderliche Zustand, nicht die Zeilenzahl allein.

**Kosten:** ≈ 126.000 Tokens Lesekontext je Review. Es gibt keine Spielerwirkung.

**Hebel:** zuerst Validatoren entfernen (ENT-410), dann berührte Familien auslagern. Keine eigenständige Zerlegung.

### HB-11 · Deutscher Atlas-Text im englischen Erzählerblock · P2 (neu)

*Befund K-01*

**Seit `8a967050` (15.12.):** `localBrief` (`local_context.js:46–62`) übernimmt `row.description` und im Wildgebiet `row.animals` in die Zeile `LOCAL SETTING` mit Priorität 0 (`context.js:1266–1269`). 1.148 von 1.495 Atlasbeschreibungen und 313 Tierfelder sind deutsch.

**Nachgewiesen in A0-Wiederholung von User30, Zug 197:** `Here · Alder Vale / Alderwatch / Obstgärten und Erlen versorgen Alderwatch mit Most und Fassholz.`

**Widerspruch zu den Populationen:** Bei Thornfell nennt die Beschreibung Luchse (`geography_data.js:527`), die Population ist aber „cleft wolf“. Daneben steht die englische Liste `ESTABLISHED WORLD POPULATIONS`.

**Offen:** Die Wirkung ist ungemessen. User34 ist der erste natürliche Lauf mit dieser Zeile; seine Chatdatei liegt nicht auf main.

### HB-12 · Historischer Text an autoritativen Stellen · P3

*Befunde G-08, F-06, C3-12*

**Kanon:** Der Kanon nennt bei `[VERBINDLICH ab .281]` noch Kupfermünzen (`02_DESIGN_KANON.md` Zeilen 22 und 151), obwohl ENT-417 nur Gold festlegt.

**Codekommentare:** Sie tragen veraltete Beispielwerte, etwa `planner.js:61–62` „3 cp“ und „smoked eel“. Zwischen 31 und 50 % des Kommentartexts sind Build-Historie.

**Risiko:** Beides kann KI-Agenten zu falschen Patches verleiten.

### Weitere Schwächen (P3, bei Berührung)

| Thema | Befunde | Kern |
|---|---|---|
| Kampf-Extraktion | D-05, C2-F2 | 16 von 54 HUD-Kampfzügen liefern keine Deltas, kosten aber volle X-Zeit und Sperre. Vor jeder Änderung Offline-Replay der archivierten Kampfzüge. Bezug U34-07 (mechanischer Kampf). |
| Faktenindex, Jagdzählung | B-01, N-04 | Quadratisch erst ab ×5 Zustand. Der Hotspot ist `guild.js` (85 % der Scans). Ein lokaler Fix bringt −72 % mit hashgleicher Ausgabe. |
| Mehrfachhaltung | B-06 | Status, Beruf, Vertrag, Inventar doppelt; 25/26 bzw. 18/24 übereinstimmend |
| Inhaltsdecke Veteran | C1-05, N-03 | Kein Wildprofil über Level 25, Proven-Band bis 29. Aufstieg nach Veteran praktisch blockiert. |
| Brettvielfalt, SUPPLY-Lohn, Vertragsnachlauf | C1-09, C1-08, C1-07 | 59,5 % der Novice-Bretter nur Kampf (User34: nur Hunt/Clear angeboten) |
| Extractor-Prompt mit v1-Regeln | C1-03 | ≈ 1.850 Zeichen je Aufruf ohne Wirkung in neuen Kampagnen |
| Prosa-Leser neben dem Planner | A-03, A-01, A-02 | `localApproach` 0 Treffer aus 552 leeren Plänen; Einstellungsnotizen 0/15 |
| Kampf und Progression | C2-F4..F7 | Verteidigungsliste sechsfach kopiert, doppelte Angebotslogik, vier Eröffnungswege, Simulator meldet 13 % Unentschieden als Artefakt |
| Handelsnebenpunkte | C3-03..C3-07, C3-09, C3-11 | Besitzdarstellungen, Rangkurven an drei Stellen, Händlererkennung ≈ 30 %, Dienstarten verstreut |
| Bühne | D-01, D-02, D-04 | Lokal/erzählt nach UI-Flags (kanonkonform), quadratische Wiederherstellung (einmalig), `hud_free` als Standard eines praktisch ungenutzten Modus |
| Gedächtnis des Gildenschreibers | K-02 | Lokale Routinen buchen Wissen, aber keine Episode. „shared with Alaric“ und „last personal“ bleiben beim letzten erzählten Besuch stehen. Beantwortet die Nutzerfrage aus User33. |
| Beutekopplung | K-03 | Eine Zeile, ändert aber Replay-Fingerabdrücke; mit der Epoche bündeln |
| Erzählerverlauf | H-06 | Nur 4 Züge wörtlich; ein Einstellungsversuch mit mehr Verlauf ist billig |
| Prompts | A-05, H-01 | Statischer Planner-Prompt ≈ 12,1k Tokens; Kürzung nur mit messbarem Gleichheitskriterium |
| Testorganisation | F-05 | Nur vorwärts: neue Tests mit Buildern für aktuelle Verträge; keine Migration alter Tests |

---

## 5 Messungen und experimentelle Belege

Vollständige Tabellen, Methoden und Skripte stehen in [MESSUNGEN.md](MESSUNGEN.md). Die wichtigsten Messungen:

| Größe | Wert | Art |
|---|---|---|
| Testsuite A0 | 4.972/4.972 bestanden, 185 s | gemessen |
| Modellzeit je erzähltem Zug | Median 45,2 s (Erzähler 23,9 · Extractor 16,6 · Planner 5,8) | natürlich, 9 Kampagnen |
| Engine-CPU je Zug | Median 17 ms = 0,045 % | natürlich |
| Zeit vor sichtbarem Text | Median 26,6 s, p90 70 s, ohne Streaming | natürlich |
| Abstand Erzählungsende → nächste Sendung | Median 100 s; 6 % binnen 10 s nach Freigabe | natürlich, 280 Übergänge |
| Aufrufe je Zug | 1,84; Planner nur in 92 von 367 Zügen | natürlich |
| Planner-Reparaturen | 3,9 % (natürlich) gegen 8,3 % (Runner) | beides |
| Speicherung je Zug | ≈ 1,1 s Client-CPU (User30), real ≈ 2–2,5 s; linear | gemessen und hochgerechnet |
| Fold | 6–8 ms (199 Nachr.); 50 ms (2.500 Nachr.) | gemessen |
| Katalog bei ×10 Zustand | 318/346 ms; lokaler Jagdzählungs-Fix 348 → 97 ms | Prototyp |
| Einstellungsnotizen | 0 von 15 übernommen | natürlich |
| Unklassifizierte Ablehnungsgründe | 27 von 97 | statisch |
| Invarianten-Replay | 109 s, 0 Fehlalarme; erkennt 0/425 geleerte Records | Prototyp |
| Handel per Freitext | 8 von 290 Zügen; 0 Reparaturen seit .287 | natürlich |

**Was nicht gemessen ist:**
- Die Zeit bis zum ersten Prosatoken mit Streaming. Das Reasoning-Modell kann den Gewinn schmälern.
- Die Wirkung des deutschen Atlas-Texts auf die Prosa.
- Der Browser-Heap.
- Die echte Hostzeit der Speicherungen.

---

## 6 Alternative Varianten

Für jeden Hauptbefund die vier Varianten des Auftrags. Die empfohlene ist **fett**.

| HB | A optimieren | B vereinfachen | C Alternative | D unverändert |
|---|---|---|---|---|
| **HB-1 Wartezeit** | Extractor-Ausgabe kürzen (`compactOutput`), nur mit kleinem A/B | **Streaming im Spielerprofil (E-03) und Messstelle korrigieren (N-05, E-06); Eingaben während des Weltabgleichs vorbereiten lassen, Senden weiter sperren** | Schnellere Extractor-Route vergleichen (ENT-257, in .282 Median 3,7 s statt ≈ 17 s); Nutzer- und Budgetentscheidung, **danach** | Nur Zwischenfilme (auf A0 schon umgesetzt) |
| **HB-2 Speicherung** | **Klartext-Signatur mit kanonischem Rückfall, `narration.context` nur letzte 20, Hostzeit im Record** | Weniger verifizierte Saves je Zug | Getrennte append-only-Ablage neben dem Chat (ENT-258/271) | Heute vertretbar (4–5 %), wächst linear |
| **HB-3 Ortsidentität** | Rollenbindung über die Elternkette | **Ursache beheben: Zimmerwort plus `lodgedAt` ergibt den Unterkunftsort; Replay-Test aus .288** | Extractor zwingt Handles; verschiebt Last aufs Modell | Duplikate bleiben selten, beschädigen aber Gedächtnis |
| **HB-4 Theke-Ankauf** | **„buyer“ in die Ortswörter oder Ortsprüfung bei eindeutiger Aufkäuferrolle entfallen lassen** | Atlas-Diensttypen und `trade:`-Tags erzeugen (C3-06 A) | Händlererkennung über Katalog statt Regex | Verkauf fällt weiter auf Erzählergebote zurück |
| **HB-5 Feldfamilien** | **Ein Planner-Befehl `field {act, target}` auf die vorhandene `fieldAction`-Prüfung** | Beim Annehmen den Weg erklären (HUD-Zeile) | Extractor setzt `custody`; abgelehnt (Modellautorität) | Kanonverstoß bleibt |
| **HB-6 Prosa-Muster** | **Vollständigkeitstest der Klassifikation, tote Einträge streichen, Pflichtzeile „entfernt:“; vier D-Prüfungen auf Einrasten** | Einmaliger Konsolidierungsschnitt aller Prosa-Leser | P nur noch über HUD/Native/Plan, Prosa nie lesen; kollidiert mit ENT-409/410 | Muster wächst weiter |
| **HB-7 Altpfade** | Fenster behalten, Altzweige mit Ablaufbuild markieren | **Ein Entscheidungspaket: UI/README ehrlich (F-03 A) sofort; Harness auf Pfad C und Produktinhalt; Epoche zusammen mit Korpusentscheidung; Altzweige gezielt nach Writer- und Replay-Nutzung entfernen** | Nur Ruleset 1 entfernen, Fenster lassen | Jede Vertragsänderung erzeugt neuen Altcode |
| **HB-8 Handel** | Vorprüfungen in eine `tradeIntent`-Funktion bündeln | Freitext bindet nicht mehr vorab; kollidiert mit Entscheidung 15.12. | Handel ganz aus dem Planner; kollidiert mit Kanon | **Auf heutiger Route belassen; nur C3-02 B, falls die Route wechselt oder der Nutzer vereinfachen will** |
| **HB-9 Release-Gate** | Gold-Abnahme automatisieren (Regeln statt Fingerabdrücke) | Invarianten-Replay als alleiniges Gate | **Invarianten-Replay als schneller Zusatzcheck, drei Lebendigkeitsinvarianten ergänzen, Gold erst ablösen, wenn die Mutationsprobe besteht; kleiner neuer Korpus ab .294** | Rebase-Last bleibt |
| **HB-10 `applyWorld`** | `WorldTx`-Objekt, dann Familien auslagern | **Berührte Familie bei inhaltlicher Arbeit mit expliziten Parametern auslagern; Ratchet begrenzt nur Wachstum** | Neuentwurf als Handler-Pipeline; hohes Risiko | Funktion wächst weiter |
| **HB-11 Atlas-Text** | Beim Atlas-Export übersetzen | **Beschreibung und Tiere aus der Erzählerzeile streichen; Tiere nur aus der Population** | Zweisprachige Atlasdaten pflegen | Wirkung ungemessen, Widerspruch bleibt |
| **HB-12 Historischer Text** | **Zwei Kanonstellen als überholt markieren; Kommentarregel „Begründung ja, Herkunft nein“ bei Berührung** | Kanon nach P/D/V/S neu gliedern; nicht nötig | Großbereinigung der Kommentare; nicht empfohlen | Irreführungsrisiko bleibt |

---

## 7 Priorisierte Empfehlungen

P1 bleibt leer: Kein geprüfter Befund schadet nachweislich dem natürlichen Spiel so, dass er vor allem anderen kommen müsste. Der Ortsfehler U34-01, den das User34-Review als P1 führt, wurde hier nicht untersucht ([Abgleich](#abgleich-mit-user34-erschienen-während-der-prüfung)).

### P2 · Als Nächstes, nach Abschluss von II-B

| # | Empfehlung | HB | Entscheidung nötig? |
|---|---|---|---|
| E1 | Streaming im persönlichen Profil einschalten oder Spieler-Preset mit `stream_openai:true`. Danach Zeit bis zum ersten Prosatext einmal messen und die Bühne im Streaming-Modus prüfen. | 1 | ja, kurz bestätigen |
| E2 | Messstelle der Wartezeit korrigieren: abgewiesene Sendeversuche, Zeit von Erzählungsende bis Freigabe und Hostzeit der Speicherungen in `perf`. Keine neue Speicherung, nur Felder. | 1 | nein |
| E3 | „Mein Zimmer“ bei gebuchter Unterkunft auf den Unterkunftsort abbilden. Den .288-Ablauf als Replay-Test aufnehmen. | 3 | nein |
| E4 | Theke-Ankauf für erzählte Aufkäufer öffnen. Vorher im nächsten persönlichen Lauf beobachten (Beobachtungspunkt 4 aus Handel .291). | 4 | nein |
| E5 | Atlas-Beschreibung und Tiere aus `LOCAL SETTING` streichen oder übersetzen; Tiere nur aus der Population | 11 | nein |
| E6 | Vollständigkeitstest der Ablehnungsklassifikation (einmal für G-01 und G-02), 9 tote Einträge streichen, Pflichtzeile „entfernt:“ in Commits mit neuen Mustern. Mustersperre nur als Bericht, nicht als harter Test. | 6 | nein |
| E7 | Die vier D-Belegprüfungen (`regard_evidence`, `regard_mood`, `anchor_first_contact`, `anchor_mood`) auf Einrasten umstellen. Vorher Offline-Replay der gespeicherten X-Antworten mit und ohne `shownBy`. | 6 | nein (§13-Richtung beschlossen) |
| E8 | Feldbefehl im Planner | 5 | **ja** |
| E9 | Speicherung: `narration.context` nur für die letzten 20 Antworten, Klartext-Signatur mit Rückfall | 2 | ja für die Diagnosetiefe |
| E10 | Altpfad-Entscheidungspaket (TECH-03), siehe Variante B in Abschnitt 6 | 7 | **ja** (Ausnahme zu ENT-353) |
| E11 | Release-Gate nach README Schritt 6 entscheiden: Invarianten-Replay mit Lebendigkeitsinvarianten als Zusatz, Gold bis zum Bestehen der Mutationsprobe; veraltete Notiz in `accepted.json` korrigieren | 9 | **ja** |

### P3 · Wenn das Gebiet ohnehin berührt wird

- **Kanon und Kommentare (HB-12):** zwei Kanonstellen zur Währung (Nutzerbestätigung) und die Kommentarregel.
- **Kleine Bereinigungen:**
  - v1-Regeln aus dem Extractor-Prompt (C1-03).
  - Simulator-Unentschieden (C2-F7, ≈ 5 Zeilen).
  - V3/Pfad A aus UI und README (F-03 A), falls E10 nicht kommt.
- **Lokale Fixes:**
  - Jagdzählung (N-04).
  - Einheitlicher Namensschlüssel der Ortsauflöser (B-02).
  - Episode des Gildenschreibers bei lokalen Routinen als feste Zeile ohne Prosa (K-02, deckt sich mit User34 I.5).
- **Kampf:** Kampf-Extraktion erst nach Offline-Replay (D-05, C2-F2), siehe Nutzerentscheidung N3.
- **Inhalt:** Inhaltsdecke Level 21–29 und Brettvielfalt (C1-05, N-03, C1-09).
- **Bühne:** `hud_free`-Standard auf Rollenspiel (D-04 A).
- **Erzählerverlauf:** Versuch mit `historyTurns` > 4 (H-06), getrennt von anderen Änderungen.
- **Mit der Protokollepoche bündeln:** `applyWorld`-Familien bei Berührung auslagern (HB-10) und die Beutekopplung (K-03).
- **Restliche P3-Befunde:** siehe [Verzeichnis](BEFUNDE.md#übersicht-nach-endpriorität).

### P4 · Bewusst nicht tun

| Nicht tun | Grund | Befunde |
|---|---|---|
| Erzähler und Extractor zusammenlegen, JSON-Anhang des Erzählers, ST-Toolcalling | In .203 schlechter; Extractor überlappt meist die Lesezeit | A-07, H-04, G-06 C |
| Router-Modell oder deterministische Vorklassifikation von Freitext | Kaum Einsparung, Risiko für Spielerhoheit | H-07 |
| Umbau für Prompt-Caching | Featherless ohne Cache, Wafer ohne Preisvorteil | H-03, E-05 |
| Snapshots, Upcasting, inkrementeller Fold | Fold kostet Millisekunden | H-05, B-11, E-04 |
| ECS, Gameplay Ability System, QBN, Treasure Classes | Registermuster genügen | H-08 |
| Engine-Performancearbeit für die Latenz | 0,045 % der Zugzeit | E-04 |
| Zustelltabelle, Darstellungsschichten zusammenführen, einheitlicher Ablehnungstyp, Pack-Skript | Neue Schichten ohne Defekt | D-06, D-03, F-08, F-09 |
| Tote Kreaturen verdichten, Payloads umbauen | Kein Problem bei heutiger Länge; Erzählbezüge gingen verloren | B-07, B-08 |
| Historische Tests migrieren oder inventarisieren | Laut Auftrag ausgeschlossen | F-05 (Rest), G-08 (Rest) |

---

## 8 Nutzen, Aufwand und Risiko

Skala: ++ deutlich besser, + besser, 0 neutral, − schlechter.

Aufwand:
- **S:** ein kleiner Patch in einem Paket.
- **M:** ein eigenes kleines Paket mit Tests.
- **L:** mehrere Pakete oder Korpusarbeit.

| # | Zuverlässigkeit | Performance | Tokens | Spielspaß/-freiheit | Erweiterbarkeit | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|---|
| E1 Streaming | 0 | ++ (gefühlt) | 0 | + | 0 | 0 | S | niedrig; Zeit bis zum ersten Token mit Reasoning ungemessen |
| E2 Wartezeit messen | 0 | 0 | 0 | 0 | + | 0 | S | niedrig |
| E3 Mein Zimmer | + | 0 | 0 | + | 0 | 0 | S | niedrig–mittel |
| E4 Theke-Ankauf | + | 0 | 0 | + | 0 | 0 | S | niedrig |
| E5 Atlas-Text | + | 0 | + | + | 0 | + | S | niedrig |
| E6 Klassifikationstest | + | 0 | 0 | 0 | ++ | + | S | niedrig |
| E7 D-Prüfungen einrasten | + | 0 | 0 | + | + | + | S–M | niedrig |
| E8 Feldbefehl | + | 0 | − (etwas Prompt) | ++ | + | − (ein Befehl mehr) | M | mittel |
| E9 Speicherung | 0 | + (wächst) | 0 | + | 0 | 0 | M | niedrig |
| E10 Altpfade | + | 0 | + | 0 | ++ | ++ | L | mittel (Replay, Gold-Abweichungen) |
| E11 Release-Gate | 0 | + (Entwicklung) | 0 | 0 | ++ | ++ | M | mittel (Erkennungslücken) |

**Größter Wert je Aufwand:**
- Fürs Spielgefühl: E1, E3, E4 und E5.
- Für die Weiterentwicklung: E6 und E10.

---

## 9 Sinnvolle Reihenfolge künftiger Arbeiten

Keine Produktänderung parallel zu II-B. Das deckt sich mit der Empfehlung im User34-Review.

| Stufe | Inhalt | Voraussetzung |
|---|---|---|
| **0 · ohne Code** | Streaming einschalten (E1). Nutzerentscheidungen aus Abschnitt 10 sammeln. | Bestätigung des Nutzers |
| **1 · ein Korrekturpaket** | E2 Messstelle, E3 Mein Zimmer, E4 Theke, E5 Atlas-Text, E6 Klassifikationstest, E7 D-Prüfungen, Kanon-Währung (HB-12), C2-F7 Simulator, C1-03 Extractor-Prompt, N-04 Jagdzählung, K-02 Schreiber-Episode. Dazu U34-01 untersuchen (Marktbesuch nicht gebucht, gleicher Bereich wie HB-3). | II-B abgeschlossen |
| **2 · natürlicher Lauf** | Ein persönlicher Lauf mit Streaming und neuer Messstelle. Danach entscheiden, ob der budgetierte Routenvergleich ENT-257 nötig ist. | Stufe 1 |
| **3 · Entscheidungspakete** | E10 Altpfade mit Protokollepoche und Korpusentscheidung, E11 Release-Gate. Die Beutekopplung (K-03) mitnehmen. | Nutzerentscheidungen N6, N7 |
| **4 · Spielfreiheit** | E8 Feldbefehl. Handel nur nach Entscheidung N8. | Nutzerentscheidung |
| **5 · bei Berührung** | `applyWorld`-Familien auslagern, Speicherung (E9), Faktenindex erst bei langen Kampagnen | inhaltliche Arbeit am Gebiet |
| **6 · Inhalt und Spielgefühl** | Populationen und Aufträge über Level 21, Brettvielfalt, Rangkurven (D-Rang), danach die User34-Runde „Spielgefühl II“ (Animationen, NPC-Figuren, Hybrid-Kampf nach Offline-Replay) | Stufen 1–3 |

---

## 10 Offene Nutzerentscheidungen

Jede Zeile ist eine Frage an den Nutzer. Die Empfehlung ist begründet, aber nicht vorweggenommen.

| # | Frage | Empfehlung | Begründung | Befunde |
|---|---|---|---|---|
| N1 | Spielst du bewusst ohne Streaming? | **Einschalten** | ENT-256 sieht es vor; billigster Hebel auf die erlebte Wartezeit | E-03 |
| N2 | Budget für den Routenvergleich des Extractors (ENT-257)? | **Erst nach Streaming und einem Lauf mit neuer Messstelle** | Die Sperre trifft nur 6 % der Übergänge direkt; erst messen, dann zahlen | E-02, G-06 |
| N3 | Mechanischer oder hybrider Kampf ohne Erzählung für geschlossene HUD-Züge (U34-07)? | **Ja zum Experiment, aber zuerst ein kostenloses Offline-Replay der archivierten Kampfzüge** | Die Engine hat das Muster schon: lokale Routine mit Panel. 16 von 54 HUD-Kampfzügen liefern keine Deltas, aber 48–70 % liefern welche. Blindes Überspringen verliert NPC-Absichten. | D-05, C2-F2, D-06 |
| N4 | Darf man während des Weltabgleichs die nächste Aktion vorbereiten? | **Ja, vorbereiten erlauben, Senden weiter sperren.** Kein automatisches Senden außer einem revalidierten Einzelfall wie `#assign` (U34-02). | Die Sperre schützt Fold und Revision; das Vorbereiten nimmt das Gefühl des Leerlaufs | HB-1 |
| N5 | Feldaufträge per Freitext (Fangen, Geleit, Bewachen)? | **Ein Planner-Befehl auf die vorhandene Prüfung** | Kanon „Freitext bleibt vollwertig“; die Engine bleibt einzige Wahrheit | C1-04 |
| N6 | Altpfade gezielt zurückbauen (Ausnahme zu ENT-353, TECH-03 neu bewerten), Protokollepoche statt `FLAGLESS_SINCE`/`CONTRACT_SINCE`? | **Ja, als ein Paket nach II-B, Epoche zusammen mit der Korpusentscheidung** | Jede Vertragsänderung erzeugt sonst neuen Altcode; die Pre-Beta-Regel verbietet Kompatibilitätsschichten | F-02, F-03, A-04, B-05, C2-F1, C1-01, C1-02, G-04 |
| N7 | Release-Gate: Goldreferenz oder Invarianten-Replay? | **Ebenenmodell weiterführen; Invarianten zusätzlich; Gold erst ablösen, wenn die Mutationsprobe besteht** | Prototyp erkennt 0/425 geleerte Records | F-01 |
| N8 | Handel vereinfachen (Freitext bindet nicht mehr, Preisnachweis ohne Modellzitat)? | **Auf heutiger Route nicht.** C3-02 B nur bei Routenwechsel oder ausdrücklichem Vereinfachungswunsch. | 0 Handelsreparaturen im natürlichen Spiel; C3-01 B kollidiert mit der Entscheidung vom 15.12. | C3-01, C3-02, H-02, G-03 |
| N9 | Standardmodus der Aktionsauswahl: `hud_free` oder Rollenspiel? | **Standard auf Rollenspiel; Entfernen später** | `hud_free` ist dedupliziert nur zweimal genutzt, trägt aber ≈ 340 Zeilen Abgleich | D-04 |
| N10 | Lokale Routine auch aus Hub, Aushangkarte und klassischem Modus (ENT-471 ausweiten)? | **Nein, belassen** | Im Bühnen-Standard verborgen; kein Mehraufwand im natürlichen Spiel | D-01, D-07 |
| N11 | Veteran und Elite: Inhalt zuerst oder Zwischenlösung? | **Inhalt für Level 21–29 zuerst, bis dahin die ehrliche Zwischenlösung** | Inhaltsdecke bei Level 25 | C1-05, N-03 |
| N12 | `localApproach` entfernen (E4b nicht freigegeben)? | **Entfernen** | 0 Treffer in 552 leeren Plänen | A-03 |
| N13 | Diagnosetiefe der Erzähleraufzeichnung | **Nur die letzten 20 Antworten** | −20 % Datei, reine Diagnose | E-01 |
| N14 | Längerer wörtlicher Erzählerverlauf als Versuch? | **Ja, als einzelner Einstellungsversuch, nicht im selben Lauf wie Streaming** | Kontinuität hängt heute an der Extraktion | H-06 |
| N15 | Lokale Gildenroutinen als gemeinsame Episode beim Schreiber buchen? | **Ja, feste Zeile ohne Prosa** | Nutzerfrage aus User33; deckt sich mit User34 I.5 | K-02 |
| N16 | Kanonstellen zur Kupferwährung als überholt markieren? | **Ja** | ENT-417 gilt; die Altregel steht als VERBINDLICH da | G-08 |

---

## Abgleich mit User34 (erschienen während der Prüfung)

User34 (`testrun_10b/user-20261216-071037-298/`, GPT-Review vom 16.12.) spielte Produktcode, der in `src` identisch mit A0 ist (`8ba56b4e` ist Vorfahr von `6a32b6ca`, ohne Unterschied in `src`). Die Chatdatei liegt nicht auf main. Der Abgleich nutzt nur Review und Manifest und analysiert nichts neu.

| User34 | Bezug in diesem Bericht | Einordnung |
|---|---|---|
| U34-01 Marktbesuch erzählt, nicht gebucht (P1 laut Review) | HB-3, B-02 (Ortsauflösung neuer Zielnamen) | Gleicher Bereich wie „my room“; Ursache hier nicht untersucht. Gemeinsam mit E3 prüfen. |
| U34-02 Attributverteiler, Bestätigen während Narration wirkungslos, Kampfaktion gesperrt | HB-1 (Sendesperre `action_status.js:7` gilt auch für HUD-Aktionen) | Bestätigt die Sperre als spürbares Problem. Siehe N4. |
| U34-04 Standardorte beim Betreten, Atlas-Navigation, Reisezeiten | B-09 (Weltdaten in sechs Quellen) | Designwunsch; keine Architekturhürde gefunden |
| U34-05 Mage zu leicht | C2-F7 (Simulator-Artefakt verfälscht die Baseline) | Vor Balancing den Simulator korrigieren |
| U34-07 Mechanischer Kampfmodus, 10 Kampfeingaben = 451,7 s Modellzeit | D-05, C2-F2, D-06 | Das lokale Panel existiert schon; erst Offline-Replay (N3) |
| U34-08 Nächste Aktion während des Weltabgleichs vorbereiten | HB-1 | Wie N4 |
| I.5 Clerk erfindet ungenutzte Reaktionen; deterministische Kontinuitätszeile bei Abgabe | K-02 | Gleiche Lösung: feste Episode ohne Prosa |
| I.1 Nur Hunt/Clear angeboten | C1-09 (59,5 % der Novice-Bretter nur Kampf) | Bestätigt die Messung |
| Zeiten: Erzähler Median 28,8 s, Extractor 16,8 s | MESSUNGEN (23,9 s / 16,6 s) | Plausibel; Streaming-Status auf main nicht belegbar |
| Teil II Spielgefühl | Stufe 6 | Kein Widerspruch; die Architektur trägt diese Runde |

---

## Gesamturteil

**Ist die Architektur tragfähig?**
Ja. Event Sourcing, eine Engine als einzige Mechanikautorität, getrennte und gedeckelte Modellrollen, modellfreie HUD- und Bühnenwege, das Engine-Gildenbrett mit Bausteinregister und eine Buchungsgrenze im Handel sind die richtigen Grundentscheidungen für ein LLM-RPG. Sie entsprechen bewährten Mustern klassischer Spielarchitektur: deterministische Simulation, Ereignislog, datengetriebene Inhalte, UI als Projektion. Gemessen ist die Engine weder Latenz- noch Speicherengpass.

**Gibt es grundlegende Strukturprobleme?**
Nein. Es gibt zwei wiederkehrende **Prozessmuster**, die man begrenzen sollte:
- **Additive Prosa-Leser:** Jede Beobachtung bekommt eine neue Wortliste.
- **Kompatibilitätsfenster:** Jede Vertragsänderung bekommt einen neuen Altzweig.

Dazu kommt ein **Wartbarkeitsrest**, der Monolith `applyWorld`. Alle drei sind lösbar, ohne den Entwurf zu ändern.

**Welche Vereinfachungen bringen den größten Wert?**
- Fürs Spiel: Streaming (kostenlos) und vier kleine lokale Korrekturen: Zimmer, Theke, Atlas-Text, Feldbefehl.
- Für die Weiterentwicklung: der Klassifikationstest mit dem Einrasten der D-Prüfungen und ein einmaliges, entschiedenes Altpfad-Paket mit Protokollepoche.

Eine große Handelsvereinfachung lohnt auf der heutigen Route nicht.

**Was soll unverändert bleiben?**
Alles in [Abschnitt 3](#3-positive-entscheidungen-die-bleiben-sollen), dazu die P4-Liste in [Abschnitt 7](#p4--bewusst-nicht-tun). Besonders: keine Rollenfusion, kein Caching-Umbau, keine Snapshots, keine Frameworks, keine Engine-Performancearbeit.

**Mehr Architekturarbeit oder Inhalt und Feinschliff?**
Nach II-B eine **kurze, begrenzte Konsolidierung**: ein Korrekturpaket und zwei Entscheidungspakete. Danach klar **Inhalt und Spielgefühl**. Die Architektur ist nicht mehr der Engpass für Spielspaß. Engpässe sind die erlebte Wartezeit, die Inhaltsdecke ab Level 21, die Vielfalt der Aufträge und die Lebendigkeit der Bühne. Die ersten beiden lassen sich ohne Architekturarbeit angehen, die letzten beiden sind Inhalt.
