# Avereth – Fachplan I: Weltgestaltung, Geografie, Kulturen und nachhaltige Contentarchitektur

**30.11.2026 · technischer Fach- und Implementierungsplan auf Grundlage von Forschung I und den bestätigten Nutzerentscheidungen ENT-195–ENT-227 (I), ENT-228–ENT-254 (J) und ENT-256–ENT-272 (F).** Keine Produktimplementierung, keine Änderung des Design-Kanons, keine Providerrequests, keine neuen Remote-Branches. **Nach GPT-Fachgegenreview am 01.12.2026: Nutzerentscheidungen und Registerübernahme bestätigt (§14/15). Die bestätigten Präzisierungen haben Vorrang vor früheren technischen Vorschlägen in Hauptbericht und Belegen.** Fachplan F entsteht parallel; Fachplan I berücksichtigt dessen bestätigte Leitplanken und entwickelt keine eigene Kontextarchitektur.

**Verifizierte Basis:**
- **Dokumentation:** `main` [`3b1d7f12`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3b1d7f1277750395fde5c2256dd0b4f735511022) bei Arbeitsbeginn; unmittelbar vor der Veröffentlichung erneut geprüft (§17).
- **Produkt:** technisch abgenommenes **.278** [`208b9b1d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9), gelesen in einem isolierten Arbeitsbaum. Alle Zeilenangaben beziehen sich darauf.
- **Entwicklungsbranch:** `experiment/211-openrouter-helper-single-runner` auf [`8ccd337b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8ccd337b916cc733a6bb917fe26d1be5a8535ca7) mit den laufenden .279-Commits P1–P5. .279 ändert Namensquellen, Partyverhandlung, Zielwahl und HUD; Ortsbaum, Reise, Siedlung, Lorebook, Dungeons, Brett und Planner sind unverändert ([Beleg 01 §0](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/01_CODEBELEGE_278.md#0-279-gegenüber-278-s)).
- **Nachtrag vor der Veröffentlichung:** Während der Arbeit wurde **.279 technisch abgenommen** (`main` [`9d273f10`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9d273f10a421ed5de3ec1e835c8179fdd01ec656), Produkt [`fd1772a7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd1772a7), Branch-HEAD `646f13ad`). Gegenüber `8ccd337b` kamen nur Versionsnummern und die Vertragsrevisionszeile hinzu. **Alle Befunde dieses Plans gelten für .279 unverändert.** Zeilen verschieben sich nur in `world.js` (Reiseuntergrenze `:2310` → `:2371`, Halteort `:1183–1187` → `:1208`, `learn` → `:1882ff.`) und `context.js` (+9: SETTLEMENT LIFE `:972`, Ausgabereihenfolge `:1166`, `branch_register` `:946`); `guild.js`, `planner.js`, `deltas.json:738`, `rules.json`, `lore.json`, `living.js`, `domain.js`, `known.js`, `settlement.js`, Lorebook und Presets sind identisch. Spätere Umsetzungsaufträge arbeiten gegen .279 oder neuer.

[Belegordner](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/README.md) · [Forschung I](AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) · [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) · [Fachplan E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) · [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) · [Forschung F](AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Forschung J](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [Register](../ideenregister/REGISTER.md)

| Beleg | Inhalt |
|---|---|
| [01 Codebelege .278](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/01_CODEBELEGE_278.md) | Zeilen zu Prompts, Ortsbaum, Reise, Lorebook, Kontext, Kreaturen, Slots, Hash-Lesarten; Herkunft selbst/delegiert |
| [02 Prompt-Hygiene I-P0](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/02_PROMPTHYGIENE_I-P0.md) | Befundmatrix aller Promptbeispiele, Funktionsklassen, Wiederkehr, Bereinigungspaket |
| [03 Kultur und Lorebook](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/03_KULTUR_UND_LOREBOOK.md) | Wissensklassen, Kulturkarten der fünf Mächte, Gildenwappen, Wochentage, Namen, Stadttext, Untote und Geister |
| [04 Siedlungskarten](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/04_SIEDLUNGSKARTEN.md) | Datenstruktur `character`, acht Inhaltssiedlungen, organischer Katalog, Integration in G-K2 |
| [05 Regionen und Wegnetz](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/05_REGIONEN_UND_WEGNETZ.md) | Region im Ortsbaum, Wegkanten, Wegstufen in der Reisebuchung, Wissensschichten, Startgerüste, Kartenvorbereitung |
| [06 Fundstätten und Legenden](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/06_FUNDSTAETTEN_UND_LEGENDEN.md) | Drei Stufen der Legenden, L0–L3, Fundstättenkatalog, erste Fundstätten je Startreich |
| [07 Dungeons I-P7](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/07_DUNGEONS_I-P7.md) | Howling Cleft, Scarp Hold, Bellwater Crypt, Singing Seam; Slot- und Zufallsbefunde |
| [08 Artkarten und Sapienz](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/08_ARTKARTEN_UND_SAPIENZ.md) | sieben Ebenen, Produktpfade, Artkarten, M-S1/M-S2, I-M4 Tataufträge |
| [09 Contentworkflow und Schemata](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/09_CONTENTWORKFLOW_UND_SCHEMATA.md) | Dateien, Schemakritik, IDs, Validierung, Paketschnitt, Abläufe für Coding-Agents |
| [10 Proben](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/10_PROBEN.md) | P1 Katalog/Hash, P1b Zyklusparität, P2 Wegstufen, P3 Lorebook-Treffer; [Skripte](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/proben/) |

**Kennzeichnung:** **[K]** bestehender Kanon · **[Z]** bestätigte Nutzerentscheidung · **[P]** tatsächlicher Produktbestand .278 · **[T]** neuer technischer Vorschlag · **[E]** unverbindlicher Contententwurf · **[O]** noch offene Entscheidung (§14) · **[X]** Planungs- oder Ausgangswert, keine Balance.

---

## 0. Kurzfassung

1. **Eine Welt, sieben Bestandsklassen, keine zweite Datenbank.** Verbindlicher Weltbestand, fester Content, kampagnenbezogene Weltinhalte, Spielerwissen, NPC- und Narratorwissen, Offenes und Weltanker haben je genau einen Ort: Inhalt (`lore.json`, `rules.json`), Eventlog und Fold, Ortswissen `known`, Claims, Lorebook, `s.anchors`. Fachplan I ergänzt **Listen im vorhandenen Inhalt** (Regionen, Wege, Siedlungseigenart, Anker) und **keine** neue Zustandsbank (§2).
2. **I-P0 ist kleiner und präziser als in Forschung I angenommen** [P]. Die eine echte Contentvorlage ist das Board-Beispiel „bog strider colony at the eel-weirs of the Reed Flats“ (`guild.js:808`), wiederkehrend in 7 von 18 natürlichen Nutzerläufen und reichsübergreifend; der Extractor verstärkt das Motiv (`deltas.json:738`). Die Lieferbeispiele (Fenwick, Gretha at Thornhollow) sind im Produktpfad unerreichbar. „Sister Maren“ kehrt nicht nachweisbar wieder. „Fenwick“ und „Old Harl“ stammen aus dem achtköpfigen Anführer-Namenspool, nicht aus Beispielen. Das Paket ersetzt vier Stellen durch Platzhalter, ohne Schutzregeln oder Testbindungen anzufassen (§3).
3. **Das Lorebook erreicht nur den Narrator, und die Lore Bridge macht Reichseinträge faktisch konstant** [P]. Die Engine meldet Reichs-, Stadt- und Ortsnamen bei jeder Generierung als Suchtext an die World Info. Ein Reichseintrag feuert dadurch in **jeder** Szene seines Reichs, der Gildeneintrag (≈ 544 Tokens) in jeder Hallenszene. Kulturzusätze bleiben deshalb kurz (≤ 110 Tokens), Teilkulturen und Legenden hängen an engen Schlüsseln, nie an Stadt- oder Reichsnamen (§4).
4. **Siedlungseigenart wird G-K2 mit klarer Trennung von stabil und veränderlich** [T]. Stabil: Zweck, Spezialität, Wahrzeichen, Brauch, Einrichtungen, Haltung zu Abenteurern; veränderlich bleibt der tatsächliche Druck (Kampagnenzustand). Die Startstadt-Saaten im Lorebook („economy intentionally open“) müssen im selben Paket angepasst werden. Organische Siedlungen buchen ihre Katalogeigenart im Ereignis `place.created` (§5).
5. **Probe P1: Die naheliegende Katalogziehung ist strukturell fehlerhaft** [P/T]. `parseInt(hash32(key),16) % 16` liest nur die unteren Bits des FNV-1a-Hashs; Spezialität, Brauch und Wahrzeichen würden **vollständig gekoppelt**. Eine Mischung (`fmix32` wie in `src/rng.js`) ergibt exakt unabhängige Werte. Derselbe Mechanismus lässt die vorhandene Living-Dungeon-Anzahl `count [1,2]` über Zyklen **strikt alternieren** (Probe P1b, 24/24 Folgen) – für Einstiegsdungeons abgenommenes Verhalten, für die E2-Kalibrierung neuer Dungeons ein bisher unbekannter Faktor (§5, §8).
6. **Regionen als echte Elternorte, Wege als Inhalt plus Projektion** [T]. Die Ortsart `region` ist mit Elternregeln vorbereitet und wird vom Code schon wie ein Reich behandelt. Regionen werden Elternorte der Inhaltsorte, Board-Habitate und Halteorte. Wegkanten sind **Inhalt** für Hauptwege und **Fold-Projektion** aus vorhandenen Ereignissen (`scene.moved` + `time.advanced`) für organische Wege – ohne neue Eventfamilie, revisionssicher durch Konstruktion (§6).
7. **Wegstufen ersetzen die pauschale 60-Minuten-Untergrenze auf bekannten Kanten** [T]. Probe P2: „Erste Reise setzt die Stufe“ widerspräche der kanonischen Lage in 4 von 12 Läufen, eine tolerante Prüfspanne hätte nur 2 von 17 Buchungen still angehoben. W0 bleibt unverändert (94 von 157 Bewegungen sind Szenenbewegungen), W5 bleibt bei der 7-Tage-Antwortkappe, keine zusätzlichen PULSE-Fenster, keine Pflichtzüge (§6).
8. **Legenden in drei Stufen auf der einen Ankerarchitektur** [T]. S1 Überlieferungs-Lore (jetzt möglich, nur Versionen, mit Schutzzeile gegen erfundene Relikte), S2 Überreste als G-M1-Fundstätten, S3 Wahrheit über G-L2 + D3. L1 und L2 eignen sich für S1 vor dem Ankerkern, L0 und L3 kommen mit ihren Fundstätten (§7).
9. **Neue F-Dungeons sind Content für E2 und G-M6, keine neue Mechanik** [T/E]. Howling Cleft und Scarp Hold liegen als Identitätskarten und `lore.json`-Entwürfe vor. Der Audit bestätigt, dass gemischte Begegnungen und Gefolge echte E2-Engine-Arbeit sind (ein Anker je Slot an rund zwanzig Stellen) (§8).
10. **Intelligente Monster: Lore jetzt, mechanische Sapienz nur auf Bedarf** [T]. Heute ist jede Kreatur nicht sapient, im C-Pfad standardmäßig angriffsbereit, keine Wissens- oder Verhandlungsquelle. M-S1 (Sapienz aus Inhalt, nie aus Prosa) und M-S2 (fünf bis sechs Gates) sind klein, wenn der Bedarf belegt ist. I-M4 bekommt eine sofort mögliche Stufe 1 (geschützte Völker nicht als Jagdpopulation, ≈ 35 Tokens Board-Prompt) und eine Stufe 2 (Tataufträge mit `deed`, Zuständigkeit und Schutzabrede auf Vertrag v2) (§9).
11. **F-Schnittstelle: fast nichts in den Planner- und Extractor-Katalogen** [T]. Fachplan I fügt den P/X-Katalogen nur ein Glied in PLACE ANCESTRY hinzu (Region); alles andere sind Anlasszeilen des Narrators oder Lorebook. Regionen als Elternorte könnten das von Forschung F gemessene Geschwisterwachstum der Ortskataloge sogar dämpfen (zu messen) (§10).
12. **Pakete nach gemeinsamer Ursache gebündelt** (§12) und **18 offene Nutzerentscheidungen** mit Empfehlung (§14). I-P1 und I-P2 sind ein Paket (Narratorseite), I-P8 zerfällt in einen sofort möglichen Board-Schutz (I-P8a) und die spätere Sapienz (I-P8b). Unabhängig sofort: I-P0, I-P1/I-P2 mit I-P8a, I-P3 (= G-K2) und I-P4. Vier Pakete sind reiner Inhalt bereits bestätigter Pakete: I-P3 → G-K2, I-P6 → G-M1, I-P7 → E2/G-M6, I-P10 → G-L2/D3. Wirklich neue Enginearbeit: Regionen und Wegnetz (I-P4/I-P5), M-S1/M-S2, die Board-Schutzprüfung, die Wochentagsfunktion und die gemischte Katalogziehung.

---

## 1. Auftrag, Vorgehen und Grenzen

**Auftrag:** tiefer technischer Fach- und Implementierungsplan, der Avereth von einer mechanisch umfangreichen, aber oft generisch erzählten Welt zu einer wiedererkennbaren, langfristig entdeckbaren Fantasywelt weiterentwickelt, ohne die Stärken des freien LLM-Rollenspiels (organische Entstehung, Spielerhoheit, NPC-Autonomie, nicht skalierende Welt) zu schwächen.

**Vorgehen:**
1. **Selbst gelesen:** Arbeitsweise, Kanon (relevante Abschnitte vollständig), Projektstand, Roadmap, Forschung I mit Belegen 01, 03–08 und Zensus §3.5–§4 und Schemata, Fachplan G (vollständig in den Abschnitten 1–3, 7, 9–16), Fachplan D (Zusammenfassung, Wissensschichten, LEARN, Etappen), Fachplan E (E2-Struktur, Kalibrierung), Fachplan B (Kurzfassung), Forschung F (Kurzfassung, Prompt-Anatomie, Empfehlungen, Entscheidungen, Pakete), Forschung J (Kurzfassung, Gegner, Nichtkampf), alle Registerentscheidungen ENT-60–ENT-272 im Wortlaut der Gründe und die Einträge WELT-05/08/13/16/17/21/23–30, MON-05/07–09, PROG-11/17, QUEST-01, TECH-05/18/24, UI-08/I1/I2/I4, KAMPF-04.
2. **Code:** Kernstellen selbst geprüft (Board- und Planner-Beispiele, Boardprofil, Ortsarten, Halteort, Reiseuntergrenze, Lore Bridge, Kontextreihenfolge, Stadttext, Slotziehung, Hash-Lesarten). Vier nur lesende Unteragenten-Audits (Promptbeispiele, Ortsbaum und Reise, Lorebook und Kontext, Kreaturen und Slots) mit stichprobenhafter Gegenprüfung; jede Codeaussage trägt in Beleg 01 ihre Herkunft.
3. **Proben:** vier gezielte Offline-Proben (Beleg 10) zu offenen Architekturfragen.

**Grenzen:**
- Keine natürliche Narrationsprobe, keine Host-Tokenmessung, keine Langlaufmessung (Fachplan F läuft parallel); Kontextangaben sind Zeichen/4 und müssen in der Paketabnahme gemessen werden.
- Keine Dungeon-Kalibrierung; Levelspannen sind V2-Ausgangswerte.
- Contententwürfe sind Gestaltungsangebote; ihre Spielwirkung ist nicht gemessen.
- Delegierte Audits sind gekennzeichnet; einzelne Zeilenangaben wurden nicht alle selbst geöffnet.

---

## 2. Übergeordnete Weltarchitektur: Gerüst + organisches Wachstum

### 2.1 Sieben Bestandsklassen und ihr einziger Ort

| Klasse | Was | Ort heute [P] | Ergänzung durch Fachplan I [T] | Wer sieht es |
|---|---|---|---|---|
| **1 Verbindlicher Weltbestand** | Reiche, Inhaltsorte, Dungeons, Körperpläne, Regeln | `content/*.json`, Startbaum (`campaign.started`) | Regionen, Inhaltskanten, Siedlungseigenart, Anker-Stubs | Engine; Spieler und Modelle nur gefiltert |
| **2 Fest vorgegebener Content** | Texte und Tabellen ohne Zustand | `lore.json`, `rules.json`, Lorebook, Narratorvertrag | Kulturkarten, Artkarten, Legenden-S1, Katalog organischer Siedlungen | Narrator (Lorebook), Engine (Tabellen) |
| **3 Kampagnenbezogen entstanden** | erzählte und gebuchte Orte, Personen, Habitate, Lagen | Eventlog → Fold (`s.places`, `s.entities`, Claims, Threads) | organische Kanten (Projektion), Katalogeigenart organischer Siedlungen (im Ereignis) | je nach Wissen |
| **4 Spielerwissen** | was Alaric weiß | `places[].known`, Alarics Fakten und Claims, Journal-Projektion | Regionen und Kanten nach denselben Regeln | HUD, „Wege & Ziele“, `#go`, Planner |
| **5 NPC- und Narratorwissen** | was Figuren wissen; was der Narrator sieht | Personenwissen mit Quelle (`knows`/`suspects`); Engineblock; Lorebook = Narratorwissen, nicht NPC-Wissen (Lorebook #1) | Anlasszeilen LANDSCAPE, KNOWN WAY, SETTLEMENT, Legenden-S1 nur als Hörensagen | Narrator; Figuren nur mit Quelle |
| **6 Unbekannt oder bewusst offen** | Nord- und Südrand, kleinere Herrschaften, Pantheon, Hauptstadtlage | Leerraum (Lorebook #1, ENT-197, ENT-205) | bleibt offen; Startgerüste füllen nur die Umgebung der Startstädte | niemand; Erfindung nach Bedarf |
| **7 Besondere Weltanker** | einmalige Funde, Meister, Legendenwahrheiten | geplant: `s.anchors` (G-M0, D1a) | Inhalte für G-M1/G-M3/G-L2 | Engine; Spieler nach Entdeckung |

### 2.2 Grundsätze [T]

1. **Nicht jeder erzählte Inhalt wird Kanon.** Gewöhnliche Orte, Personen, Konflikte und Begegnungen entstehen weiter organisch (Narratorvertrag „Invent freely only where Avereth has genuine blank space“). Sie werden gebucht, wenn das Spiel sie etabliert, und gelten dann nur in dieser Kampagne (Klasse 3).
2. **Wert hängt an Ankern.** Einzigartige Gegenstände, besondere Lehrmeister, bedeutsame Wahrheiten und einmalige Fundstätten entstehen ausschließlich über die gemeinsame D/G-Ankergrundlage (ENT-174, ENT-224), nie aus Lorebook-Text oder Prosa.
3. **Inhalt beschreibt Bedingungen, nicht Ereignisse** („Saatgut statt Drehbuch“, Forschung I Beleg 08 §3).
4. **Weltgerüst, Spielerwissen, Narratorwissen und Erreichbarkeit bleiben getrennt** (ENT-219). Ein Weg verrät keinen Ort, eine Region keine Kinder, eine Legende keine Wahrheit; keine Struktur dieses Plans beschränkt, wohin Alaric reisen darf.
5. **Mechanischer Wert braucht Engineautorität**; Lore und Narratorführung tragen Farbe, Konsistenz und Hinweise.

---

## 3. I-P0 – Prompt-Hygiene

Ausführlich: [Beleg 02](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/02_PROMPTHYGIENE_I-P0.md).

### 3.1 Befund und Korrektur gegenüber Forschung I [P]

| Fall | Forschung I | Befund .278 |
|---|---|---|
| Reed Flats / bog strider / eel-weirs | Prompt-Echo | **bestätigt**: `guild.js:808`, statisch in jedem Board-System; 7 von 18 Nutzerläufen; Caelreth und Duskreach; einmal mit falschem Körperplan gebucht; Verstärkung durch `deltas.json:738` im Extractor |
| Aalreusen | Prompt-Echo | Teil desselben Satzes; daneben organisches Motiv (Ashbridge, ENT-202: ohne Dominanz) |
| Fenwick, Quarry Gate Toll Station, Gretha at Thornhollow | Prompt-Echo | **im Produkt unerreichbar** (Zählprofil, `noDelivery`, `guild.js:720`); Echo nur in älteren Läufen; wird mit Fachplan D2a wieder erreichbar. „Fenwick“ der natürlichen Läufe ist überwiegend die Anführerin „Mira Fenwick“ aus `rules.json:676` |
| Sister Maren | Prompt-Echo | **nicht bestätigt**: 0 Wiederkehr in Prosa; der Planner schreibt keine Prosa |
| Namensmonotonie (Brenna, Tam, Marda …) | teils Prompt | **kein** Prompt enthält diese Namen; Modellvorliebe. „Old Harl“ ist Pool, nicht Beispiel |

### 3.2 Paket I-P0 [T]

| | |
|---|---|
| **Ziel und Spielwert** | keine reichsfremden Weltmotive aus Formatbeispielen; Boards und Erzählung entwickeln eigene, regional passende Orte |
| **Architektur** | abstrakte Platzhalter in Formatbeispielen (Variante V1); Satzbau, Pflichtwörter und Parserformen bleiben; keine Laufzeitrotation (Cache) |
| **Daten und Dateien** | Pflicht: `guild.js:808`, `deltas.json:738`, `guild.js:832–833`, `rules.json:472` (Stadttext, ENT-206). Wahl: `planner.js:138`, `interpret.js` („smoked eel“) |
| **Bestehende Mechanik** | alle Schutz- und Abgrenzungsbeispiele bleiben (`guild.js:800–818, 826, 842`, Planner-Regeln, Interpreter-Mindestbeispiele) |
| **Neue Mechanik** | keine |
| **Abhängigkeiten** | keine; vor D2a sinnvoll (Lieferbeispiele) |
| **Kontextkosten** | ±0 Tokens; statische Präfixe von Board und Extractor ändern sich einmal je Build |
| **Risiken** | Versionsstifte in 3–4 Tests (`board-5.5`, `extract-5.28`/5.29, Delta-Freigabelisten) müssen mitgezogen werden; Platzhalter könnten wörtlich übernommen werden (prüfbar) |
| **Abnahme** | Prompt-Snapshot vorher/nachher ohne die Motivwörter, mit allen Formwörtern; Node-Suite grün ohne Testabschwächung; Präfixvergleich (`prompt_prefix_smoke.mjs`); natürliche Beobachtung neuer Motivwiederkehr |
| **Offene Entscheidungen** | I-N1 (Anführer-Pool), I-N11 (Lieferbeispiele jetzt) |

---

## 4. I-P1/I-P2 – Weltlore, Kulturen und Narratorführung

Ausführlich: [Beleg 03](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/03_KULTUR_UND_LOREBOOK.md), Artkarten [Beleg 08 §3](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/08_ARTKARTEN_UND_SAPIENZ.md#3-artkarten-e), Legenden [Beleg 06 §4](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/06_FUNDSTAETTEN_UND_LEGENDEN.md#4-legenden-l0l3-e).

### 4.1 Wie Lore heute ankommt [P]

| Weg | Empfänger | Auslösung |
|---|---|---|
| Lorebook v0.14 (ST World Info, Position „before“) | **nur Narrator** | 2 konstante Einträge (≈ 390 Tokens); 48 über Schlüsselwörter in den letzten 2 Nachrichten; keine Rekursion; Budget 1 800 |
| Lore Bridge (`index.js:220–224`, `context.js:1176–1186`) | Suchtext für World Info, nie eingefügt | Reichs-, Stadt- und Ortsname **jeder** Generierung |
| Engineblock (SETTLEMENT LIFE, KNOWN DUNGEONS NEAR, LORE nur ohne Kartenlorebook) | Narrator | Engine |
| Kataloge (Orte, Dungeontexte) | Planner, Extractor, Board | Engine; keine Lorebook-Inhalte |

Gemessene World-Info-Last: 363–1 712 Tokens je Generierung, Mittel 839.

### 4.2 Kulturkarten (I-P1)

- **Ein Reich, eine Grundordnung, mehrere Teilkulturen** nach ENT-203: Valedorn (verbriefte Rechte; Häuser in der Hauptstadt; Straße und Strom in Flussstädten), Caelreth (Kollegien gegen Häuser in den Städten; Grenzgelehrte im Westen; skeptisches Bauernland), Duskreach (Mark der Verträge; Garnisonsreich in Blackgate und den Ostforts; Gemeine Mark in Moor und Hügeln), Dominion (Eidgeflecht; Gedächtnisherrschaft als Konfliktquelle; Hortwirtschaft gedämpft), Court (Revierordnung; Pflichten des Waldes für Menschen; Herausforderungshof selten).
- **Inhalt je Karte:** Architektur und Landschaft, Handwerk und Wirtschaft, Institutionen und Garantie, Rangverständnis, Gilde und Abenteurer, Lehrtraditionen, Religion und Tod, Umgang mit Monstern, Begrüßung, Beleidigung und Namen, Spannungen – als Lorebook-Prosa mit fester Gliederung und einer **Gegenregel** („tendencies of a people, not rules for every person … at least one person in a scene may contradict the custom“). Keine Ruf- oder Haltungszahl.
- **Platzierung [T]:** Reichszusatz ≤ 450 Zeichen im vorhandenen Reichseintrag (faktisch konstant im Reich über die Lore Bridge, ≈ +90–110 Tokens je Zug in Startkampagnen); Teilkulturen als eigene Einträge mit engen Schlüsseln (Tempelwächter, Kollegien, Grenzmarkt zuerst). Entscheidung I-N6.

### 4.3 Wissensgrenzen, Spoiler, Umfang

| Regel [T] | Grund |
|---|---|
| Lorebook enthält nur öffentliche Überlieferung und Narratorregeln (Wissensklassen Ö und R); nie Weltwahrheiten (Klasse W) | Lorebook ist Narratorwissen; der Narrator könnte Wahrheit als bekannt behandeln (ENT-216) |
| Legendeneinträge: nur Versionen, Schutzzeile „No relic, heir, proof, treasure or place of this tale exists until play establishes it in the world“ | verhindert erfundene einzigartige Belohnungen (ENT-224, O-G11-C-Lücke bei erzählten Funden) |
| Legenden- und Teilkulturschlüssel nie Stadt- oder Reichsnamen | Lore Bridge würde sie in jeder Szene am Ort auslösen |
| Einträge zu unbekannten Orten nennen keine Wege und Inhalte | ENT-219 |
| Größe: Reichszusatz ≤ 450 Zeichen, sonst ≤ 800 | World-Info-Budget 1 800, Narrator-Gesamtprompt |
| Startstadt-Saaten #47–#49 an G-K2 anpassen | sonst Widerspruch „economy intentionally open“ gegen feste Spezialität |

**Unterscheidung im Spiel [T]:**
- **Öffentliche Überlieferung** = Lorebook (Ö) + Figurenrede.
- **Kampagnenbezogene Information** = gebuchte Claims mit Quelle.
- **Objektive Weltwahrheit** = geheimer Fakt in `s.anchors`, erreichbar nur über LEARN aus zulässiger Quelle.

Das Journal (UI-I2) zeigt Versionen als Hörensagen und nur bestätigte Wahrheiten als Wissen.

### 4.4 Wechselwirkung mit Narratorvertrag und Forschung F

- Der Vertrag (statisch, als Kartenbeschreibung) regelt bereits: Narratorwissen ≠ NPC-Wissen, Erfindung nur im Leerraum, etablierte Namen bleiben, Monster greifen nur mit Ursache an. Fachplan I ändert diese Regeln nicht.
- **Prompt-Präfix:** Im Standardpreset steht World Info vor dem ≈ 38 000 Zeichen langen Vertrag; jeder wechselnde Eintrag verschiebt den Beginn des veränderlichen Teils davor. Die vorhandene Variante „Card before Lore“ (Vertrag vor World Info, mit `prompt_prefix_smoke.mjs` abgesichert) ist dafür gebaut. Neue Einträge vergrößern den Nutzen dieser Variante; die Wahl gehört zur Cache-Messung nach ENT-257 und damit zu Fachplan F.
- **F5:** World Info liegt außerhalb des Engine-Budgets (1 400) und verdrängt dort nichts. Neue Engine-Anlasszeilen (§5, §6) sind Priorität ≥ 1 und weichen vor Pflichtangaben.

### 4.5 Gilde, Woche, Namen, Stadttext, Untote (I-P1)

| Thema | Vorschlag | Art |
|---|---|---|
| **Gildenwappen und Plakette** (ENT-207) | Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf dunklem Grün; Plakette aus dunklem Stahl mit Name, Halle, Registernummer; je Gildenrang über Novice eine Kerbe; zeigt nie den Machtrang | Lore, I-N2 |
| **Wochentage** (ENT-208) | Hearthday · Ploughday · Millday · Forgeday · Marketday · Lampday · Restday; Wochentag als reine Funktion des Spieltags in der Zeitangabe des Engineblocks (≈ +3 Tokens); Lorebook-Eintrag auf irdische und Avereth-Namen geschlüsselt | Lore + kleine Engine-Zeile, I-N3 |
| **Namen** | Lautmuster je Reich mit höchstens drei Beispielmustern, keine Namenslisten; Narratorregel gegen doppelte Vornamen und Standardnamen; Gasthausnamen als reichsgebundener Vorrat (ENT-202) | Lore + Vertrag |
| **Stadttext anderer Völker** (ENT-206) | „now and then travellers from other realms in their own dress“; sapiente Monster nur in Siedlungskarten echter Grenzmärkte | Content, I-N10 |
| **Untote und Geister** | zwei Einträge: Ursache – Bindung – Lösung, Untote vermehren sich nicht, Aasghule (F) und Gruftghule (E); Geister an etwas gebunden, nicht feindlich von Natur; Old Crown bleibt ungenannt (ENT-215) | Lore |

### 4.6 Narratorführung (I-P2)

Kurze Vertragsregeln, gebündelt mit der nächsten Vertragsrevision (statisch, ein Präfixwechsel):
1. **Wegbeschreibung:** Richtung + Wegmarke + Alltagsdauer; einmal Gesagtes gilt; keine Kilometer; Ortskundige können sich irren.
2. **Fernblick:** Ein ferner Ausblick zeigt auf Bekanntes oder bleibt eigenschaftslose Fernmarke.
3. **Kulturhebel:** höchstens zwei je Szene, konsistent zur Eigenart.
4. **Feind ist eine Situation:** Begegnungen mit Lesezeichen und gewaltfreien Optionen; Artzugehörigkeit begründet keinen Angriff.
5. **Namen:** keine Wiederholung bekannter Vornamen, keine Standardnamen.
6. **Überlieferungen sind Hörensagen;** keine Relikte, Erben oder Beweise ohne Weltbeleg.

Dazu die Engine-Zeilen der Wochentage (§4.5), LANDSCAPE und KNOWN WAY (§6), SETTLEMENT (§5). **Kontextkosten der Vertragsregeln:** ≈ 150–200 Tokens statisch (cachefähig).

---

## 5. I-P3 – Siedlungsidentität über G-K2

Ausführlich: [Beleg 04](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/04_SIEDLUNGSKARTEN.md).

### 5.1 Datenstruktur [T]

`lore.json locations[].character` mit den bestätigten G-K2-Feldern (`specialty`, `custom`, `landmark`, `trades`, `specialists`) plus `purpose`, `institutions`, `site`, `pressures` (Saaten, keine Lage) und `on_adventurers`. **Stabil:** alles in `character`. **Veränderlich:** der tatsächliche örtliche Druck, Feste, Händler, Personen – Kampagnenzustand. Reichsfarbe kommt aus der Kulturkarte, Landschaft später aus der Elternregion.

### 5.2 Die acht Inhaltssiedlungen [E]

| Ort | Spezialität | Wahrzeichen | Brauch | natürliche Kandidaten (ENT-202) |
|---|---|---|---|---|
| Ashbridge | Gerben von Monsterhäuten, Knochenleim für die Rüstmacher | Steinbrücke mit geschwärztem Balken | Jäger berühren den Balken | Flussstadt mit Gerbereien; Aal nur Nebenmotiv; Steinbruch-Vorgeschichte im Ort/der Region, nicht im Mossback-Eintrag |
| Alderwatch | Erlenholz für Mühlräder und Flusspfähle, dunkles Erlenrindentuch | alter Westturm | Tempelwächter läuten abends das Westtor zu | graue Tempelwächterkleidung, Kronstraßenamt, Kronobstgärten |
| Glassmere | Kristall- und Linsenschliff | Observatoriumskuppel über dem See | Laternen auf dem See nach Vollmond | blaue Akademiekleidung |
| Crownheart | königliche Münze, Hospize der Heilerorden | Glockentürme über dem Flusshafen | Bittschriften jeden Restday | – |
| Asterhall | Archive, Skill-Stone-Börse | sternengedeckte Kollegienhalle | Erstlingsschrift einen Monat an der Hallentür | – |
| Blackgate | Waffenkammern, Gericht für Söldnerverträge | schwarzes Eisentor | Tor schließt nur, wenn die Ostfeuer brennen | – |
| Cinder Throne | Obsidian, Schwefel, Drakenschuppen unter Eid | Thronhalle in der Caldera | Gasteid auf dem warmen Stein | – |
| Thornheart | Hainrat der Linien | lebende Halle aus Dorn und Urbäumen | Gäste tragen einen Dorn als Friedenszeichen | – |

Gasthausnamen bleiben Namensvorrat, keine festen Orte. Einführung zuerst in den drei Startstädten (ENT-200).

### 5.3 Organische Siedlungen (O-G12-A)

Katalog aus Forschung I Beleg 03 §8 mit drei Korrekturen (Aalmotiv nicht dominieren lassen, Steinkreis-Wahrzeichen streichen, Saaten ergänzen). Auswahl beim Anlegen mit **gemischter Hash-Lesart** (Probe P1), gebucht im Ereignis `place.created`; kein Neuwürfeln, keine Ausschlusslogik nach Reihenfolge, Etabliertes geht vor.

### 5.4 Integration und Paket I-P3 (= G-K2+)

| | |
|---|---|
| **Ziel und Spielwert** | Städte sind bei jedem Besuch dieselben; User21-Wunsch „Großstadt erkennbar“ |
| **Architektur** | Feld `character` + Anlasszeile SETTLEMENT bei erster Ankunft (≈ 30–45 Tokens) und Kurzform bei erneuter Ankunft von außen (≈ 12–18); Anzeige im Ortseintrag nach erstem Besuch |
| **Daten und Dateien** | `lore.json`, `rules.json` (Katalog, Stadttext), Lorebook #47–#49, `settlement.js`, `context.js`, Siedlungsanlage im Ereignis, UI Ortseintrag |
| **Bestehende Mechanik** | SETTLEMENT LIFE (Priorität 1), `visitEvents` (`visited`), Gewerbe nach Größe |
| **Neue Mechanik** | Lesefunktion, Anlasszeile, Katalogwahl; erste Ankunft der Startstadt braucht einen `visited`-Vermerk auch bei Startwissen (heute ohne `known`) |
| **Abhängigkeiten** | G-K2 (bestätigt), .278 abgenommen; unabhängig von D1a |
| **Kontextkosten** | Anlasszeile; im Mittel wenige Tokens je Zug |
| **Risiken** | Widerspruch zu bereits Erzähltem in laufender Kampagne (keine Migrationspflicht); zu viel Text, wenn alle Felder gezeigt werden |
| **Abnahme** | Eigenart stabil über Swipe/Reload/Revision; Zeile nur bei Ankunft; kein NPC, keine Ware, kein Preis; Lorebook ohne Widerspruch; Probe P1 als Regressionstest; Kontextmessung Siedlungsprofil |
| **Offene Entscheidungen** | I-N14 (Siedlungsentwürfe als Basis) |

---

## 6. I-P4/I-P5 – Regionsgerüst und Wegnetz

Ausführlich: [Beleg 05](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/05_REGIONEN_UND_WEGNETZ.md).

### 6.1 Ausgangslage [P]

`region` ist als Ortsart mit Elternregeln vorbereitet und wird im Code bereits wie ein Reich behandelt; nichts seedet sie. Halte- und Unterwegspunkte hängen am Reich, Board-Habitate am Reich oder an der Stadt, jeweils ohne `near`. Reisezeit ist Erzählung mit Untergrenzen (15 Min. bei gleicher Siedlung, auch zwischen zwei Wildnisorten; sonst 60) und Kappen (7 Tage, 12 h, 2 h). Es gibt kein Entfernungsmaß, keine Wegkanten außerhalb von Dungeons, eine Dungeonkarte, keine Landkarte.

### 6.2 Regionen (I-P4) [T]

- **Hierarchie (Variante R-A):** Regionen werden Elternorte von Inhaltssiedlungen, Inhaltsdungeons, organischen Wildnisorten, Halteorten (`regionOf(start) ‖ realmOf(start)`) und Board-Habitaten (Region der Gildenstadt, `near` = Gildenstadt). Identität, Daten und Mechanik der Inhaltsorte bleiben; nur der Elternort im Startbaum einer neuen Kampagne ändert sich (Entscheidung I-N4).
- **Daten:** `lore.json regions[]` mit `id`, `name`, `realm`, `landform`, `lead`, `waters`, `windows` (Richtwert), `members`. Keine Populationsliste (wäre ein Parallelbestand).
- **Nur Inhalt und Engine legen Regionen an**; ein Extractor-`{new: kind region}` wird Wildnisort.
- **Bekanntwerden (ENT-196):** durch Bericht, durch ein Brett mit Habitat in der Region oder durch die erste Etappe ins Freie innerhalb der Region (Engine-Meldung). Die Ahnenregel der Ankunft (`known.js:83–92`) gilt für Regionen nicht (Entscheidung I-N7).
- **Kontext:** LANDSCAPE-Zeile beim Eintritt in eine bekannte Region (≈ 25–35 Tokens); Region als Vorfahre in PLACE ANCESTRY.

### 6.3 Wegkanten (I-P5) [T]

| Aspekt | Lösung |
|---|---|
| **Stabile Identität** | `route.<a>~<b>` mit alphabetisch sortierten Endpunkten; Hin- und Rückweg sind dieselbe Kante |
| **Endpunkte** | Wurzelorte (Siedlung, Dungeonwurzel, Stätte, Wildnisort außerhalb einer Siedlung); nie Räume, Viertel, Innenräume |
| **Wegstufe W0–W5** | Größenordnung, keine Zeitformel; W0 hat keine Kante |
| **Wegart** | `road`, `track`, `path`, `river`, `pass`, `none` |
| **Bekannte Wegmarken** | `via` (0–3 Texte), keine Orte |
| **Belegte Abweichungen** | gebuchte Ursachen im Zug (PULSE-Hindernis oder -Halt, Rast, Kampf, Umweg mit Beleg) erlauben längere Reisen; Übergänge sind gewöhnliche Stätten mit Merkmalen |
| **Wissensstatus** | Inhaltskante bekannt erst aus legitimer Wegquelle, bei bekannten Endpunkten allein noch nicht (`via` erst nach Begehung oder Wegbericht); organische Kante mit der Begehung |
| **Richtungsabhängige Ursachen** | nur `stage_dir` bei Flusswegen; zu Fuß eine Stufe für beide Richtungen |
| **Entstehung** | Inhaltskanten als reine Funktion des Inhalts; organische Kanten als **Fold-Projektion** der ersten direkten Reise (Abfahrt und Ankunft in derselben Nachricht) aus `scene.moved` + `time.advanced {why: 'travel'}`; Revision entfernt sie mit ihrem Zug |
| **Natürliche Grenzen, Übergänge, Regionsbeziehungen** | Grenzen als Text in Region und Wegmarken; Übergänge als gewöhnliche Stätten mit vorhandenen Merkmalen, per `crossing` referenziert; Beziehungen zwischen Regionen nur über Kanten und Reich, kein Nachbarschaftsfeld (Beleg 05 §4.7) |

### 6.4 Reisebuchung mit Wegstufen [T]

| Fall | Regel |
|---|---|
| Gewöhnliche Szenenbewegung (W0) | unverändert, keine zusätzliche Zeit (ENT-199) |
| Reise auf bekannter Kante | Untergrenze der toleranten Spanne (≈ ⅔ des Richtwerts) ersetzt die 60 Minuten; die Engine hebt still an, ohne Rückfrage oder Bestätigungsrunde |
| Längere Reise | Spanne als Richtwert und Diagnose; belegte schnellere/langsamere Reise möglich, keine starre Kappung je Strecke (GPT-FI-04); bestehende allgemeine Antwortkappe bleibt |
| Tatsächlich gewählte Reiseart | keine neue Angabe nötig; die tolerante Untergrenze deckt Reittier und Wagen; Flussweg über `stage_dir` |
| Teilreise, Unterbrechung | Untergrenze erst bei Ankunft, abzüglich der auf derselben Reise gebuchten Minuten; Halt bucht wie heute die tatsächlich vergangene Zeit |
| PULSE | unverändert ein Fenster je Nachricht; keine zusätzlichen Fenster je Stufe (ENT-220) |
| Neue Orte unterwegs | Halteorte unter der Region der Etappe; sie werden nicht Teil der Kante |
| Organische Ortskenntnis | Kante verrät keine anliegenden Orte; unbekannte Endpunkte machen die Kante unsichtbar |
| Dungeonwege | Kante endet am Tor; innen gelten `s.links`, D9 und B1 unverändert |
| Rückkehr zu bekannten Orten | dieselbe Kante; KNOWN-WAY-Zeile mit Wegmarken rückwärts |
| Mehrtägige Reisen, maximale Reisebuchung | 7 Tage je Antwort bleiben; W5 braucht wie heute mehrere Nachrichten, jede mit einem Fenster (Entscheidung I-N5) |

**KNOWN WAY:** „Ashbridge to Mossback Warrens: out by the east gate, past the abandoned quarry, to the mossy hill; about half a day on foot (the same coming back)“ (≈ 25–30 Tokens) im Abschnitt WHERE / TRAVEL THIS TURN, nur im Reisezug auf bekannter Kante.

### 6.5 Trennung der Schichten und spätere Karte

| Schicht | Region | Kante |
|---|---|---|
| Weltbestand | alle Inhaltsregionen `unknown` im Startbaum | alle Inhaltskanten |
| Spielerwissen | nach Bericht, Brett, erster Etappe mit Quellenbeleg | nach legitimer Wegquelle bzw. Begehung, nicht allein durch bekannte Endpunkte |
| Narratorwissen | LANDSCAPE nur bei bekannter Region | KNOWN WAY nur auf bekannter Kante |
| Erreichbarkeit | unverändert | **Kanten beschränken Reisen nie** |

Eine spätere Kartenansicht (UI-I1) ist eine Projektion aus Spielerwissen nach dem Vorbild der Dungeonkarte: Knoten = bekannte Wurzelorte, Gruppen = bekannte Regionen, Linien = bekannte Kanten mit Stufe, Lage nur aus `bearing` (Inhalt oder gebuchter Bericht), sonst schematisch. Keine separate Kartenwelt, keine erfundene Geometrie.

### 6.6 Startgerüste [E]

| Reich | Regionen | Gewässer (ENT-198) | Inhaltskanten |
|---|---|---|---|
| Duskreach | the Ashbridge March (Ashbridge, Mossback) · the Thornfell | the Greywater | Ashbridge ~ Mossback W2 track · Ashbridge ~ Blackgate W4 road |
| Valedorn | the Alder Vale (Alderwatch, Old Crown) · the Westmoor | the Alder | Alderwatch ~ Old Crown W1 track · Alderwatch ~ Crownheart W4 road |
| Caelreth | the Glassmere Lakelands (Glassmere) · the Spring Hills (Glimmerdeep) | the Glassmere | Glassmere ~ Glimmerdeep W2 path · Glassmere ~ Asterhall W4 road |

Nord- und Südrand, kleinere Herrschaften und Lage der Hauptstädte bleiben offen (ENT-197, ENT-205). Entscheidungen I-N12 und I-N13.

### 6.7 Pakete I-P4 und I-P5

| | I-P4 Regionen | I-P5 Wegnetz |
|---|---|---|
| **Ziel/Spielwert** | stabile Gegenden für Habitate, Halteorte, Anker; Ortspfad im HUD | konsistente Reisezeiten hin und zurück; Erinnerung an Wege |
| **Daten/Dateien** | `lore.json regions[]`; `domain.js seedPlaces`; `known.js visitEvents`; `world.js` Halteort; `movement.js onTheWay`; `guild.js bookBoard`; `extract.js`; `travel_options.js`; `context.js`; UI | `lore.json routes[]`; neues `src/v4/ways.js`; Fold-Fall in `domain.js`; `ownership.js`; Untergrenze in `world.js:2310–2321`; `context.js` WHERE; `validate.js` |
| **Bestehende Mechanik** | Ortsart, Elternregeln, „wie Reich“-Listen, `place.reported`, Brettmeldung | `scene.moved`, `time.advanced`, Untergrenzen, Kappen, Reiseziele |
| **Neue Mechanik** | Seed, Elternwahl, Bekanntwerden ohne Ahnenregel, LANDSCAPE | Kantenprojektion, kantenbezogene Untergrenze, KNOWN WAY |
| **Abhängigkeiten** | keine harte; günstig nach I-P3 und vor G-M1 (Anker brauchen `near`/Region) | I-P4 |
| **Kontextkosten** | ≈ 30 Tokens bei Eintritt; +1 Glied in PLACE ANCESTRY | ≈ 25–30 Tokens im Reisezug |
| **Risiken** | Stellen, die „Reich = Straße“ annehmen; Spoiler über den Regionsnamen | still angehobene Zeiten widersprechen der Prosa (Narrator sieht die Zeile vorher) |
| **Abnahme** | W-01, W-02, W-10–W-12, W-14 (Beleg 05 §8) | W-03–W-09, W-13, W-14; Probe P2 als Regressionsdaten |
| **Offene Entscheidungen** | I-N4, I-N7, I-N12, I-N13 | I-N5, I-N16, I-N18 |

---

## 7. I-P6/I-P10 – Fundstätten, Legenden und historische Kontinuität

Ausführlich: [Beleg 06](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/06_FUNDSTAETTEN_UND_LEGENDEN.md).

### 7.1 Drei Stufen auf der D/G-Ankerarchitektur [T]

| Stufe | Inhalt | Mechanik | Paket |
|---|---|---|---|
| S1 Überlieferung | Versionen mit Trägern im Lorebook; keine Wahrheit | Lorebook + vorhandene Claims | I-P1 (Legenden-S1) |
| S2 Überreste | Fundstätten, Objekte, Personen, Fakten mit `links` | G-M1, G-M3 | I-P6 |
| S3 Legendenanker | geheime Wahrheit, zugeordnete Versionen, LEARN, Tat | G-L2 + D3 | I-P10 |

Legendendatensatz nach Fachplan G §3.7, präzisiert: `truth` nur als IDs geheimer Fakten, `unresolvable`, `versions[].grade` (nur Engine), typisierte `holders`, `remains`, `lore_entry`.

### 7.2 L0–L3 [E]

| Legende | Überlieferung (Auswahl) | Weltwahrheit (nur S3) | Überreste | einzigartige Belohnung |
|---|---|---|---|---|
| L0 Der Hohle König | schläft mit drei Wächtern · Krone im Grab · fiel ehrenhaft gegen das Dominion | verraten vom eigenen Bannerträger, dessen Familie angesehen ist | Cairn Hollow, zerbrochener Schrein | feiner F-Dolch mit Herkunft |
| L1 Die Asche der Brücke | gegen das Dominion gehalten · ein Drache · Asche als Eidzeichen · Eschen am Ufer | Verteidiger brannten die Brücke vor Flüchtlingen; Namensherkunft **unauflösbar** | Brückenbalken (öffentlich, kein Anker), Eidstein (später) | nur Wissen |
| L2 Die Kompanie vom Grauen Furt | Gildenrolle „vermisst“ · Verrat durch den Patron · Lied von der Laterne · der Einsiedler war einer von ihnen | Hauptfrau gebunden als Wache; ein Überlebender (E, ≈ 90 J.) | Greyford Watch, Abzeichen, der Einsiedler (Meister) | Lehrzugang mit Bedingung „Abzeichen übergeben“ |
| L3 Die Schule ohne Dach | Aberglaube · Erfindung eines Hauses · Steinsitze der Himmelslehrer · vom Wald gelernt | Hügelmeister mit Quellgeist; Technik gestohlen | Seats of the Spring, Manualfragment, Quellgeist | legitime F-Lernquelle |

Unvollständige, widersprüchliche und unauflösbare Überlieferung ist ausdrücklich vorgesehen. Die **Drei-Zugänge-Regel** ist eine Prüftabelle beim Inhaltsbau (Beleg 06 §4.5), keine Pflichtkette (ENT-223). **Keine Hauptquest:** Keine Legende erzeugt Auftrag, Ziel oder Hinweis von selbst; ein Spieler kann sie als persönliches Vorhaben setzen (D3).

### 7.3 Fundstättenkatalog und erste Fundstätten

- **Katalog:** verlassene Gebäude, Ruinen, historische Schauplätze, besondere Naturorte, alte Werkstätten, vergessene Lehrstätten, Überreste von Ereignissen – je mit Eignung (gewöhnlicher Ort, Fundstätte, Dungeon), Zugang, Inhaltsrahmen nach G §3.2 (≤ superior), Zeichen, Wissensweg und „Nichts Wertvolles“ als gültigem Inhalt.
- **Grundregel:** Gewöhnliche Ruinen bleiben gewöhnliche Orte; nur handgeschriebener Inhalt trägt Wert (ENT-175).
- **Erste Fundstätten [E]** (O-G3-A: 2–4 je Startreich): Duskreach Cairn Hollow, Broken Shrine, Quarrymen's Hut (mit Hinweis auf Scarp Hold); Valedorn Greyford Watch, Einsiedler, Drowned Mill (Eigentum der Erben); Caelreth Seats of the Spring, Abandoned Survey Camp (mit Hinweis auf Singing Seam).

### 7.4 Pakete

| | I-P6 Fundstätten und Überreste | I-P10 Legendenanker |
|---|---|---|
| **Was** | Inhalt für G-M1/G-M3 (§7.3), Lore L0/L3 (S1) | Legendendatensätze, Versionen als zugeordnete Claims, LEARN, Tat |
| **Mechanik** | ausschließlich G-M0/G-M1/G-M3 | G-L2 + D3 |
| **Abhängigkeit** | G-M0 (= Teil D1a), I-P4 empfohlen (`near`/Region) | D3, B 3A, G-M1 |
| **Neue Mechanik durch I** | keine | keine |
| **Kontext** | Ankerzeilen nach Fachplan G (45–55 Tokens im Umfang) | nur LEARN-Szene |
| **Abnahme** | TG04–TG10 (Fachplan G), Einmaligkeit, kein Wert ohne Anker | Wahrheit nie ohne zulässige Quelle; Journal trennt Hörensagen und Wissen |

---

## 8. I-P7 – Neue obere F-Dungeons

Ausführlich: [Beleg 07](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/07_DUNGEONS_I-P7.md).

| | Howling Cleft (D1) | Scarp Hold (D2) | Bellwater Crypt (D3, später) | Singing Seam (D4, später) |
|---|---|---|---|---|
| Ursache | warme Manaquelle zieht Wild an | Goblinbau besetzt alten Grenzposten | ungeweihte Tote eines versunkenen Flusstempels | singende Kristallader, wächst nach |
| Lage/Entdeckung | the Thornfell, W3; Hirtengeschichten, Heulen, Umlandsuche | Steinbruchhügel hinter Mossback, W3; Vermessungsbuch, Überfälle, Fernblick | Alder Vale, W2; Glocken bei Niedrigwasser, Wächterarchiv | Spring Hills; Studentenkarte, Akademieakten |
| Bewohner | Wölfe, Keiler, Luchs; Bärin Wächter; Leitwolf Boss + 1 Wolf SHORT | Goblins; Häuptling Wächter; Kriegsherr Boss + 1 Goblin SHORT; Ebene 2 Trupp mit Schamane LONG | Skelette, Aasghule, Totengeist nur im Abschnitt; Glöckner (Ghul) + 1 Skelett | Felsnattern, Kristallkrabbler (keine Königin), Schleime; Panzerschildkröte Wächter; „the Singer“ (Natter) Boss |
| Gründungsmerkmal | Lederrüstung superior aus dem Pelz (Erstsieg) | Wachbuch (Fakt) + Speer des Kriegsherrn superior | Glockenbuch (Fakt) | Adernkern (Ressource) |
| Besitz | niemand | niemand (altes Kronland) | niemand | Akademie hält ihn geschlossen |
| Spannen [X] | F_K / F_H (V2) | F_K / F_H (V2) | wie D1 | wie D1 |

**Technische Befunde für E2 [P]:**
- **Ein Anker je Slot:** Gemischte Begegnungen und Gefolge brauchen echte E2-Arbeit an rund zwanzig Stellen; Wächter und Boss haben heute keine Gruppe (GPT-EV2-04, ENT-194).
- **Anzahl alterniert je Zyklus:** `count [1,2]` springt strikt zwischen 1 und 2 (Probe P1b); ganze Zyklen sind „alle einzeln“ oder „alle zu zweit“. Für neue Dungeons wird eine gemischte Lesart vorgeschlagen, Einstiegsdungeons bleiben bitgleich (Entscheidung I-N8).
- Startband ohne Angabe MEDIUM; Kreaturwahrnehmung fest 5 (MON-08) – Heimlichkeit ist bis zu J-Paketen kein Kalibrierziel.

**Paket I-P7:** Content von E2 + G-M6; keine eigene Mechanik; Abhängigkeiten E2-Struktur und Kalibrierung, G-M6, empfohlen I-P6 (Entdeckungswege); Abnahme DG-01–DG-08 (Beleg 07 §5) zusätzlich zur E2-Abnahme. Keine Änderung der Einstiegsdungeons, keine künstlichen Rastverbote, keine PC-Skalierung, keine D+-Freigabe.

---

## 9. I-P8/I-P9 – Monsterökologie, sapiente Monster und Gildenaufträge

Ausführlich: [Beleg 08](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/08_ARTKARTEN_UND_SAPIENZ.md).

### 9.1 Sieben Ebenen und ihr Datenort

| Ebene | heute [P] | Ziel [T] |
|---|---|---|
| Körperplan | Anker über Alias-Tabelle | unverändert |
| Spezies | Text am Wesen | + Artkarte (Lore) |
| Sapienz | `kind !== 'creature'` | später M-S1: Inhaltstabelle + Instanzabweichung, nie aus Prosa |
| Persönlichkeit | nur Personen | später M-S4 |
| Gesellschaft | Gruppe, Slot | Lore; Gruppe/Slot unverändert |
| Zugehörigkeit | nicht vorhanden | **individuell** als gebuchtes Faktum, nie aus der Art |
| Tatsächliche Feindschaft | Kreatur standardmäßig feindlich, im C-Pfad angriffsbereit; Ausnahme `threat: false` | unverändert mechanisch; Narratorführung „Feind ist eine Situation“ |
| Gefährlichkeit | Level, Rang, Typ | später MON-08 (Wahrnehmung), KAMPF-04 (Signaturen) |

### 9.2 Produktpfade für intelligente Kreaturen [P]

Gespräch frei erzählt (Kreaturenkarte ohne Haltung und Wissen) · Handel nur in der UI ausgeschlossen, im Welt-Applier ohne Artprüfung · Kapitulation einer Kreatur nur als erzählte Absicht, keine Verhandlung · Alarics Kapitulation nur an Personen · Wissensvermittlung und Lehre nur durch Personen · Gildenaufträge zählen Populationen, nie Personen · Kobold ist Alias von Goblin, Troll von Oger.

### 9.3 Artkarten [E]

Goblins, Kobolde (eigenes Volk des Dominion, Eidtradition, Loyalität individuell, ENT-211), Oger, Untote und Geister (Beleg 03 §8), Wölfe (Court-Linien sind selten und sprechen), Kristallkäfer und Mineralschleime, Hechte und Aale (bewusst knapp). Jede Karte nennt Körper, Geist, Gesellschaft, Lebensraum und Bedarf, Zeichen, Gründe gegen Kampf und Gefahr nach Ort statt Art. Sinne als Erzählhilfe; mechanisch erst mit MON-08.

### 9.4 M-S1/M-S2 bei tatsächlichem Bedarf [T]

- **Bedarfskriterium:** wiederholte abgelehnte `learn from <Kreatur>`, verweigerte Verhandlungen mit Kreaturen, erzählter Kreaturhandel ohne Buchung in natürlichen Läufen.
- **M-S1:** `rules.json creatures.sapience` (Goblin, Goblin-Schamane, Kobold, Oger sapient) mit Slot-/Populationsabweichung; wirkt auf `actorTraits`/`fixed.sapient` (vorsichtiger Standard, Deckung, Flucht wie Personen). Keine Wertänderung. Für Einstiegsdungeons Entscheidung I-N9.
- **M-S2:** fünf bis sechs Gates (`negotiators`, Kapitulation Alarics, `learn from`, Handels-UI). Absprachen, Schulden, Karte bleiben Personen vorbehalten.
- **Übergangsregel ohne Engine:** Händler, Gesandte, Einsiedler unter den Monstervölkern erscheinen als Personen mit Artangabe; Gegner in Habitat oder Slot als Kreaturen. Ein Individuum wechselt die Entitätsart nicht. M-S3 (Person mit Körperplan-Werten) nur bei klarem Bedarf.

### 9.5 I-M4 – Taten statt Arten (ENT-212) [T]

- **Stufe 1 (I-P8a, sofort möglich):** `rules.json guild.protected_peoples` (`kobold`, Linienbegriffe); `habitatWhy` lehnt Jagdpopulationen geschützter Völker ab; ein Schutzsatz im Board-Prompt (≈ 35 Tokens). Heute würde der Alias eine Kobold-Jagd zulassen; natürlich vorgekommen ist sie nicht. Unabhängige Goblinwarrens bleiben Jagd- und Räumungsziele.
- **Stufe 2 (mit D2b und M-S1):** Vertrag v2 mit `deed {act, where, when}` auf menschlichem Gebiet der Gildenhalle, Einzelziel als Anker, `standing` (`outlaw`, `oathbreaker`; `protected` blockiert bei gebuchtem, ungebrochenem Eid oder Pakt), gewaltfreie Abschlussbedingung „vor die Eidzeugen bringen“. Keine Fraktionsverwaltung, keine Aufträge innerhalb der Monsterreiche.

### 9.6 I-P9 Grenzlande

R4 (Glutmark) und R5 (Waldsaum) mit Eidsteinen, Grenzmärkten, Kobold-Händlern und Gelehrtenposten folgen nach I-P1, I-P4 und I-M4 Stufe 1. Kein Inhalt in diesem Plan über die Kulturkarten hinaus; Hochrangiges bleibt fern (ENT-187, ENT-243).

---

## 10. Schnittstellen zu Fachplan F

### 10.1 Einordnung aller vorgeschlagenen Inhalte

| Inhalt | dauerhaft gespeichert | situativ benötigt | statische Lore | dynamische Erzählerinfo | verstecktes Wissen | Identitäten im Modellkontext |
|---|---|---|---|---|---|---|
| Kulturkarten | – | – | Lorebook | – | – | keine |
| Artkarten, Untote, Geister | – | – | Lorebook | – | – | keine |
| Legenden S1 | – | – | Lorebook (nur Versionen) | – | – | keine |
| Legenden S3 | `s.anchors` (Wahrheit) | LEARN-Szene | – | HIDDEN nur in LEARN | Wahrheit | Fakt-ID nur in LEARN |
| Siedlungseigenart | Inhalt bzw. Ereignis `place.created` | erste/erneute Ankunft | – | SETTLEMENT-Zeile | – | keine neuen |
| Regionen | Startbaum (Ereignis) | Eintritt | – | LANDSCAPE | unbekannte Regionen | +1 Glied in PLACE ANCESTRY (X) |
| Wegkanten | Inhalt + Fold-Projektion | Reisezug | – | KNOWN WAY | unbekannte Kanten | keine (nicht in Katalogen) |
| Fundstätten | `s.anchors` | im Umfang | – | Ankerzeile (G) | verborgene Inhalte | nach Fachplan G nur im Umfang |
| Neue Dungeons | Inhalt + `s.dungeons` | im Dungeon | – | wie heute | `public: false` | wie heute |
| Wochentag | – (Funktion) | jeder Zug | – | +3 Tokens in der Zeitangabe | – | keine |
| Board-Schutz | Inhalt | Brettgenerierung | – | – | – | +35 Tokens Board-System (statisch) |

### 10.2 Bewertung gegen die bestätigten Anforderungen

- **Kein ungebremstes Katalogwachstum (ENT-267, TECH-24):** Fachplan I fügt den P/X-Katalogen keine Liste hinzu. Regionen könnten das Geschwisterwachstum der Ortskataloge dämpfen (§6.2); zu messen mit `katalog_wachstum.mjs`.
- **Keine Verdrängung (ENT-226, ENT-266):** Neue Engine-Zeilen sind Anlasszeilen der Priorität ≥ 1 (SETTLEMENT, LANDSCAPE). KNOWN WAY gehört zu WHERE / TRAVEL THIS TURN mit eigenem Platz, weil sie Reisemechanik trägt; F5 kann sie bei Bedarf einordnen. Lorebook liegt außerhalb des Engine-Budgets.
- **Statische Texte stabil halten (ENT-272, Forschung F §3.3):** I-P0, Vertragsregeln und Board-Schutz bündeln; jeder statische Teil wechselt höchstens einmal je Build. Keine Rotation von Beispielen.
- **Langzeitabnahme nach Relevanz (ENT-270):** Pakete mit Narratorzeilen messen `kontext_verdraengung.mjs` auf einem passenden Profil; Pakete mit Lorebook messen `lorebook_audit.mjs`; keine Wiederholung aller 41 Momentaufnahmen.
- **Nebenbefunde für Fachplan F:** Der Gildeneintrag #26 (≈ 544 Tokens) feuert über die Lore Bridge in jeder Hallenszene; der Abschnitt `branch_register` wird gebaut (`context.js:937`), steht aber nicht in der Ausgabereihenfolge (`context.js:1157`) und wird nie ausgegeben.

---

## 11. Contentarchitektur und Autorenworkflow

Ausführlich: [Beleg 09](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/09_CONTENTWORKFLOW_UND_SCHEMATA.md).

- **Eine Heimat je Inhaltsart:** `lore.json` (Orte, Eigenart, Regionen, Wege, Dungeons, Anker), `rules.json` (Kataloge, Schutzlisten, später Sapienz), Lorebook (Kultur, Arten, Legenden-S1), Narratorvertrag (Regeln).
- **Schemakritik:** Forschung-I-Schemata werden **nicht** ungeprüft übernommen. Gestrichen sind Felder ohne Verbraucher (Populationen an Regionen, Wissensfelder im Inhalt, Wegrahmen, Herrschaftsaufzählung, Sinneseindrücke); Kultur- und Artkarten werden Prosa statt JSON; Manifest wird Prüfliste statt Produktformat.
- **Stabile IDs:** `loc.<slug>`, `route.<a>~<b>`, `anchor.w.<reich>.<slug>`, `obj.w.<anker>.<key>`, `fact.w.<thema>.<slug>`, Lorebook-Präfixe `CULTURE —`, `SPECIES —`, `LEGEND —`.
- **Validierung:** Node-Inhaltstest mit zehn Prüfungen (Eindeutigkeit, Querverweise, geschlossene Listen, Grenzen ≤ E/superior, Bitgleichheit der Einstiegsdungeons, Wissensgrenzen im Lorebook, Größen, Namen, Katalogverteilung, Wege).
- **Kleine Pakete nach Ort:** „Ashbridge I–IV“ statt Datentyp-Pakete; danach Alderwatch und Glassmere.
- **Abläufe** für neuen Dungeon, neue Kultur- oder Artkarte und neue Fundstätte mit Dateien, Prüfungen und Tests.

---

## 12. Implementierungsreihenfolge und Pakete

### 12.1 Paketübersicht

| Paket | Inhalt | gehört zu | neue Enginearbeit | Abhängigkeiten | Größe [X] |
|---|---|---|---|---|---|
| **I-P0 Prompt-Hygiene** | 4 Pflicht- + 2 Wahlstellen | eigenständig | keine | keine | ≈ 10–20 Zeilen + Versionsstifte |
| **I-P1/I-P2 Weltlore und Narratorführung** | Kulturzusätze, Teilkulturen, Gildensymbole, Woche, Untote/Geister, Artkarten, Legenden-S1 L1/L2; Vertragsregeln; Wochentag im Engineblock | eigenständig; Vertragsrevision bündeln (B Paket 2 oder nächste Revision) | Wochentagsfunktion (klein) | Tokenmessung (ENT-204) | ≈ 12–15 Lorebook-Einträge, 6 Vertragsregeln, ≈ 20 Zeilen |
| **I-P8a Schutz anerkannter Völker** | Board-Prüfung + Schutzsatz | mit I-P1 oder I-P0 bündelbar | Prüfung in `habitatWhy` | Artkarte Kobolde | ≈ 20–40 Zeilen + Tests |
| **I-P3 Siedlungseigenart** | `character`, Katalog, Anlasszeile, Lorebook #47–#49, Stadttext | = **G-K2** (+O-G12-A) | klein (Lesefunktion, Zeile, Katalogwahl) | .278 | ≈ 60–100 Zeilen + Inhalt |
| **I-P4 Regionen** | Regionen, Elternwahl, Bekanntwerden, LANDSCAPE | eigenständig, vor G-M1 günstig | ja (klein–mittel) | I-P3 empfohlen | ≈ 150–250 Zeilen + Inhalt |
| **I-P5 Wegnetz** | Inhaltskanten, Projektion, Untergrenze, KNOWN WAY | nach I-P4 | ja (mittel) | I-P4 | ≈ 200–350 Zeilen + Inhalt |
| **I-P6 Fundstätten und Überreste** | Inhalt für G-M1/G-M3, Lore L0/L3 | = Inhalt von **G-M1** (G-M0 = Teil **D1a**) | keine durch I | G-M0, I-P4 empfohlen | Inhalt |
| **I-P7 Neue obere F-Dungeons** | Howling Cleft, Scarp Hold (später D3/D4) | = Inhalt von **E2 + G-M6** | keine durch I (Lesart I-N8 als E2-Detail) | E2, G-M6, I-P6 empfohlen | Inhalt + Kalibrierung |
| **I-P8b M-S1/M-S2** | Sapienz aus Inhalt, Verhandlung/Wissen/Handel | eigenständig, später | ja (klein–mittel) | natürlicher Bedarf | ≈ 80–150 Zeilen + Tests |
| **I-P9 Grenzlande** | R4/R5-Inhalte | später | keine | I-P1, I-P4, I-P8a | Inhalt |
| **I-P10 Legendenanker** | L0–L3 als Anker mit Wahrheit | = Inhalt von **G-L2 + D3** | keine durch I | D3, G-M1, B 3A | Inhalt |

### 12.2 Reihenfolge

```
sofort, unabhängig ─┬─ I-P0 Prompt-Hygiene
                    ├─ I-P1/I-P2 Lore + Vertrag (+ I-P8a Board-Schutz)
                    └─ I-P3 = G-K2 (+O-G12-A)            ─┐
                                                           ├─ I-P4 Regionen ─ I-P5 Wegnetz
D1a (enthält G-M0) ─ G-M1 ─ I-P6 Fundstätten ──────────────┤
E2-Struktur + Kalibrierung, G-M6 ─ I-P7 Dungeons ──────────┘
D2b + M-S1 ─ I-M4 Stufe 2 · natürlicher Bedarf ─ I-P8b M-S1/M-S2
D3 + G-L2 + B 3A ─ I-P10 Legendenanker · danach I-P9 Grenzlande
```

| Frage (Auftrag §13) | Antwort |
|---|---|
| unabhängig umsetzbar | I-P0, I-P1/I-P2, I-P8a, I-P3 (= G-K2), I-P4 |
| Bestandteil bestätigter Pakete | I-P3 → G-K2 · I-P6 → G-M1 (G-M0 in D1a) · I-P7 → E2/G-M6 · I-P10 → G-L2/D3 |
| von F5 abhängig | keines zwingend; I-P5 (KNOWN WAY) und I-P3 sollten ihre Zeilen in die F5-Rangfolge einordnen, sobald F5 kommt |
| Lore vorher sinnvoll | Kulturkarten, Artkarten, Untote/Geister, Legenden-S1 L1/L2 vor allen Ankerpaketen; L0/L3 mit I-P6 |
| wirklich neue Enginearbeit | Regionen (I-P4), Wegnetz (I-P5), M-S1/M-S2, Board-Schutz, Wochentagsfunktion, Katalogwahl mit gemischter Lesart |

### 12.3 Paketkarten

I-P0 (§3.2), I-P3 (§5.4), I-P4 und I-P5 (§6.7) sind oben vollständig beschrieben. Die übrigen Pakete:

**I-P1/I-P2 – Weltlore, Kultur und Narratorführung**
- **Ziel und Spielwert:** wiedererkennbare Reiche und Teilkulturen, gleiches Gildenbild überall, Avereth-Wochentage, Untote und Geister mit Ursache, intelligente Monster als Völker statt Beute; weniger generische Erzählung.
- **Architektur:** Lorebook-Einträge der Wissensklassen Ö und R (Reichszusätze ≤ 450 Zeichen, Teilkulturen, Arten, Gilde, Woche, Untote, Geister, Legenden-S1 L1/L2); sechs kurze Vertragsregeln; Wochentag als reine Funktion des Spieltags im Engineblock.
- **Daten und Dateien:** `lorebook/Avereth_World_Lore_v0.15.json` (neue Version), `content/narrator/Avereth_Narrator_Contract_v4.txt`, Zeitangabe in `src/util.js`/`context.js`, Inhaltstest.
- **Bestehende Mechanik:** World Info mit Lore Bridge, Claims für Hörensagen, Narratorvertrag.
- **Neue Mechanik:** nur die Wochentagsfunktion (wenige Zeilen).
- **Abhängigkeiten:** keine; Vertragsregeln mit der nächsten Vertragsrevision bündeln (Fachplan B Paket 2 oder eigener Anlass).
- **Kontextkosten:** Reichszusatz ≈ 90–110 Tokens je Zug im Reich (Lore Bridge); Teilkulturen, Arten, Legenden nur bei Treffer (P3: 0–25 %); Vertrag ≈ 150–200 Tokens statisch; Wochentag ≈ 3 Tokens.
- **Risiken:** Narrator nimmt Hörensagen als Wahrheit (Schutzzeile, nur Versionen); World-Info-Budget; Präfixwechsel im Standardpreset (Variante „Card before Lore“ vorhanden).
- **Abnahme:** Inhaltstest P6–P8 (keine Wahrheitsmarker, keine Stadt-/Reichsschlüssel bei Legenden, Größen); `lorebook_audit.mjs` vorher/nachher über die Mock-Kampagnen; Wochentag in Engineblock und HUD konsistent über Mitternacht und Revision; keine Änderung an Planner/Extractor-Prompts.
- **Offene Entscheidungen:** I-N2, I-N3, I-N6, I-N10, I-N15.

**I-P8a – Schutz anerkannter Völker im Board (I-M4 Stufe 1)**
- **Ziel und Spielwert:** keine Kopfgelder auf Kobolde oder Court-Linien über einen Alias; Monsterreiche bleiben Gemeinwesen.
- **Architektur:** Inhaltsliste `guild.protected_peoples`; Ablehnung in `habitatWhy`; ein Schutzsatz im Board-System.
- **Daten und Dateien:** `content/rules.json`, `src/v4/guild.js`, Tests.
- **Bestehende Mechanik:** Board-Validierung, Ersatzjagd bzw. Neugenerierung.
- **Neue Mechanik:** eine Prüfregel.
- **Abhängigkeiten:** Artkarte Kobolde (I-P1); bündelbar mit I-P0 (dieselbe Board-Datei, ein Präfixwechsel).
- **Kontextkosten:** ≈ +35 Tokens im statischen Board-System.
- **Risiken:** zu weite Wortliste blockiert gewöhnliche Wolfs- oder Goblinjagden (deshalb nur Volks- und Linienbegriffe).
- **Abnahme:** Rot/Grün: Kobold-Habitat abgelehnt, Goblin- und Wolfshabitat unverändert angenommen; `board-5.5`-Stift nachziehen.
- **Offene Entscheidungen:** I-N17.

**I-P6 – Fundstätten und Überreste**
- **Ziel und Spielwert:** entdeckbare, einmalige Orte mit Herkunft; Legenden bekommen greifbare Spuren.
- **Architektur:** handgeschriebene Weltanker nach Fachplan G §2.2 (Beleg 06 §6), `links` auf Legenden; Lore L0/L3 (S1).
- **Daten und Dateien:** `content/lore.json anchors[]`, Lorebook.
- **Bestehende Mechanik:** G-M0/G-M1/G-M3 (nach deren Umsetzung), Suchprobe, Ortswissen, Lagerbestand.
- **Neue Mechanik:** keine durch Fachplan I.
- **Abhängigkeiten:** G-M0 (= Teil von D1a), G-M1; I-P4 empfohlen (`near`, Region).
- **Kontextkosten:** Ankerzeilen nach Fachplan G (≈ 45–55 Tokens im Umfang), Lorebook bei Treffer.
- **Risiken:** Lokalisierung ohne eigene Leistung; Spoiler über Ortskunde.
- **Abnahme:** TG04–TG10 aus Fachplan G mit diesen Ankern; Inhaltstest P1–P4; kein Wert ohne Anker.
- **Offene Entscheidungen:** keine neue (Inhalt nach ENT-175/176).

**I-P7 – Neue obere F-Dungeons**
- **Ziel und Spielwert:** anspruchsvollere F-Inhalte mit eigener Identität und Entdeckung (User04/21-Wunsch).
- **Architektur:** Content im vorhandenen `living`-Format mit E2-Feldern und G-M6-Gründungsmerkmal (Beleg 07).
- **Daten und Dateien:** `content/lore.json dungeons[]`.
- **Bestehende Mechanik:** Living Dungeons, Tor, Reset, Slots, Siegel; nach E2 `spans`/`with`/`retinue`/`band`; nach G-M6 `public`/`founding`.
- **Neue Mechanik:** keine durch Fachplan I; die Lesart neuer Ziehungen (I-N8) ist ein E2-Detail.
- **Abhängigkeiten:** E2-Struktur und Kalibrierung, G-M6; I-P6 für Entdeckungswege empfohlen.
- **Kontextkosten:** wie bestehende Dungeons.
- **Risiken:** gemischte Slots am echten Pfad (ENT-194); Zyklusparität verfälscht Kalibrierung.
- **Abnahme:** DG-01–DG-08 (Beleg 07 §5) neben der E2-Abnahme; Einstiegsdungeons bitgleich.
- **Offene Entscheidungen:** I-N8.

**I-P8b – M-S1/M-S2 (bei Bedarf)**
- **Ziel und Spielwert:** verhandeln, Wissen erfragen und handeln mit intelligenten Monstern, ohne Werteänderung.
- **Architektur:** Sapienz aus Inhaltstabelle mit Instanzabweichung; fünf bis sechs Gates (Beleg 08 §4).
- **Daten und Dateien:** `content/rules.json`, `src/v4/envelope.js`, `src/combat.js`, `src/v4/surrender.js`, `src/engine.js`, `src/v4/world.js`, `src/trade_input.js`.
- **Bestehende Mechanik:** Kapitulation, Verhandlung, `learn`, Handel für Personen.
- **Neue Mechanik:** Sapienzquelle und Gate-Erweiterung.
- **Abhängigkeiten:** belegter natürlicher Bedarf.
- **Kontextkosten:** gering (vorhandene Verhandlungszeilen).
- **Risiken:** verändertes Kampfverhalten sapienter Kreaturen; Einstiegsdungeons (I-N9).
- **Abnahme:** Rot/Grün je Gate; Mossback bitgleich bei Variante A von I-N9; keine Prosa-Hochstufung.
- **Offene Entscheidungen:** I-N9.

**I-P9 – Grenzlande**
- **Ziel und Spielwert:** Grenzmärkte, Eidsteine, Kobold-Händler, Gelehrtenposten; Monsterreiche erstmals erlebbar ohne Hochrang.
- **Architektur:** Regionen, Kanten, Siedlungskarten und Anker der Grenzlande; Kulturkarten als Lore.
- **Daten und Dateien:** `content/lore.json`, Lorebook.
- **Bestehende Mechanik:** I-P1, I-P3, I-P4, I-P8a; ggf. M-S2 für Handel mit Kobolden als Kreaturen (sonst als Personen).
- **Neue Mechanik:** keine.
- **Abhängigkeiten:** I-P1, I-P4, I-P8a.
- **Kontextkosten:** wie die Bausteine.
- **Risiken:** Hochrangiges zu früh (ENT-187, ENT-243).
- **Abnahme:** Inhaltstest; keine Gildenaufträge innerhalb der Monsterreiche.
- **Offene Entscheidungen:** Inhalt später.

**I-P10 – Legendenanker**
- **Ziel und Spielwert:** Wahrheit als langfristige Entdeckung mit eigener Leistung; Taten ohne Bonus.
- **Architektur:** Legendendatensätze in `s.anchors`, Versionen als zugeordnete Claims, LEARN (L-1), Tat `legend:<id>:truth`.
- **Daten und Dateien:** `content/lore.json anchors[]`.
- **Bestehende Mechanik:** G-L2 und D3 nach deren Umsetzung; Claims, Tatenbuch.
- **Neue Mechanik:** keine durch Fachplan I.
- **Abhängigkeiten:** D3, G-M1, B 3A.
- **Kontextkosten:** nur LEARN-Szene.
- **Risiken:** Narratorspoiler; Wahrheit aus unzulässiger Quelle.
- **Abnahme:** Wahrheit nie ohne zulässige Quelle; Journal trennt Hörensagen und Wissen; unauflösbare Fragen bleiben offen.
- **Offene Entscheidungen:** keine neue.

### 12.4 Kleine Nebenbefunde ohne eigenes Paket

| Befund | Empfehlung |
|---|---|
| Untergrenze zwischen zwei verschiedenen Wildnisorten ist 15 Minuten (`null === null`, `world.js:2313`) | mit I-P5 lösen (Kante oder 60 Minuten zwischen verschiedenen Wildnisorten); Entscheidung I-N18 |
| `hash32 % 2^k` koppelt Felder bzw. alterniert | Leitlinie für alle neuen Ziehungen (TECH-18); bestehende Ziehungen unverändert |
| `branch_register` nie ausgegeben | an Fachplan F/Wartung melden |
| Lorebook #24 und #26 nennen „Alaric“ fest | bei nächster Lorebook-Pflege prüfen (nicht Teil von I) |

---

## 13. Testumfang und Abnahme

- **Risikoangemessen je Paket (GPT-FI-10):** gezielte Schema-, Identitäts- und Schutzprüfungen; Rot/Grün bei Verhaltenskorrekturen; reguläre Node-Suite für zusammenhängende Produktpakete. Neue Mock-Kampagne mit Speichern, Neuladen, Fortsetzen und Revision bei entsprechendem Risiko, nicht für jedes kleine Lorepaket; gezielte Host-Smokes bei relevanter Host- oder Vertragsänderung; unabhängiger Diffreview.
- **Kontext:** `lorebook_audit.mjs` (Lorebook-Pakete), `kontext_verdraengung.mjs`/`katalog_wachstum.mjs` (Pakete mit Narratorzeilen bzw. Ortsbaum), Präfixvergleich (statische Prompts).
- **Inhalt:** Node-Inhaltstest (Beleg 09 §4), Probe P1 als Regressionstest, Bitgleichheit der Einstiegsdungeons.
- **Natürliche Bewährung:** in persönlichen Läufen beobachten: Motivwiederkehr (I-P0), Wiedererkennbarkeit der Startstädte (I-P3), Reisezeiten hin/zurück (I-P5), Legendennennungen (S1), Verhandlungsversuche mit Kreaturen (Bedarf M-S1/M-S2). Theoretische Designentscheidungen dürfen aufgrund natürlicher Belege begründet geändert werden.

---

## 14. Nutzerentscheidungen

| Nr. | Frage | Varianten | Empfehlung |
|---|---|---|---|
| **I-N1** | Anführer- und Gesellschaftsnamen (8 + 8, reichsunabhängig; „Old Harl“ in 6, „Mira Fenwick“ in 4 von 18 Läufen) | A unverändert · B reichsgebundene, größere Pools (Content + kleine Auswahländerung, Replay-/Fixtureprüfung) · C nur Pool vergrößern | **B** als kleiner eigener Schritt nach I-P0; nicht in I-P0, weil die Auswahl an der Poolgröße hängt |
| **I-N2** | Gildenwappen und Plakette (ENT-207) | A Schwert und Stab hinter rundem Schild, Bronze auf Dunkelgrün, Stahlplakette mit Kerben je Gildenrang · B Hand unter Stern, Metall je Rang · C regionale Wappen | **A**: knüpft an die häufigsten natürlichen Motive an, neutral, trennt Gilden- und Machtrang |
| **I-N3** | Wochentage (ENT-208) | A Hearthday … Restday + Engine-Zeile · B nummeriert · C je Reich | **A**: Alltagsbedeutung ohne Pantheon, „Marketday“ löst UN4; Engine-Zeile beseitigt irdische Namen verlässlich |
| **I-N4** | Regionen als echte Elternorte der Inhaltsorte (Lesart von WELT-28 „keine Änderung bestehender Inhaltsorte“) | A Hierarchie (Identität/Daten unverändert, nur Elternort in neuen Kampagnen) · B Überlagerung per Feld · C nur Lore | **A**: nutzt vorhandene Regeln, trägt Habitate und Anker, dämpft womöglich Katalogwachstum |
| **I-N5** | W5-Reisen und 7-Tage-Antwortkappe | A Kappe bleibt (mehrere Nachrichten, je ein Fenster) · B bekannte W5-Kanten bis 21 Tage in einer Antwort | **A**: keine neue Regel, Reisen bleiben belebt; B nur bei natürlichem Wunsch |
| **I-N6** | Ort der Reichskultur | A kurzer Zusatz im Reichseintrag (faktisch konstant im Reich, ≈ 110 Tokens) + enge Teilkulturen · B nur enge Teilkulturen · C Engine-Zeile bei erster Ankunft | **A**: Konsistenz der örtlichen Kultur ist der Zweck; Kosten begrenzt und gemessen |
| **I-N7** | Bekanntwerden der Startregion (Präzisierung ENT-196) | A erste Etappe ins Freie meldet sie (plus Bericht/Brett) · B nur Bericht, Brett, Karte | **A**: natürlicher erster Anlass, kein Pflichtzug, kein Wissen schon beim Stadtbesuch |
| **I-N8** | Zufallslesart neuer Dungeons (`count`, `with`, `retinue`) | A gemischte Lesart für Dungeons mit `spans`, alte für Einstiegsdungeons · B überall alte Lesart, Alternation in der Kalibrierung abbilden | **A**: Kalibrierung bildet echte Verteilungen ab; Einstiegsdungeons bitgleich |
| **I-N9** | M-S1 und Einstiegsdungeons (falls M-S1 kommt) | A Slotkreaturen der Einstiegsdungeons ausgenommen · B wirken mit (vorsichtigere Goblins in Mossback) | **A**: Bitgleichheit (ENT-215/225); spätere Änderung gesondert |
| **I-N10** | Stadttext anderer Völker (ENT-206) | A „travellers from other realms in their own dress“ + Grenzmarkt-Karten · B mit Kobold-Händlern in jeder Stadt · C unverändert | **A** |
| **I-N11** | Lieferbeispiele trotz Unerreichbarkeit in I-P0 bereinigen | A jetzt (vor D2a) · B mit D2a | **A**: gleiche Datei, kein Zusatzaufwand, verhindert Rückkehr des Echos |
| **I-N12** | Lokale Gewässer (ENT-198) | the Greywater (Ashbridge), the Alder (Alderwatch), the Glassmere (See) bestätigen · andere Namen | Arbeitsnamen **bestätigen** oder umbenennen; „the Alder“ erfüllt das Namensversprechen von Alderwatch |
| **I-N13** | Startgerüste (Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands, Spring Hills) und sechs Inhaltskanten | A als Inhaltsbasis für I-P4/I-P5 · B überarbeiten · C weniger Regionen (je eine) | **A**, mit Namensänderungen nach Wunsch |
| **I-N14** | Siedlungsentwürfe (Beleg 04 §4) | A als Basis für I-P3, zuerst Startstädte · B überarbeiten | **A** |
| **I-N15** | Legenden-S1 vor den Ankerpaketen | A L1 und L2 früh, L0/L3 mit I-P6 · B alle vier sofort · C alle erst mit I-P6 | **A**: L1/L2 haben keine Überreste mit Wert, die die Erzählung vortäuschen könnte |
| **I-N16** | Organische Wegkanten | A nur aus direkter Reise in einer Nachricht · B auch über Halte und mehrere Nachrichten | **A** zuerst; B nur bei natürlichem Bedarf |
| **I-N17** | I-M4 Stufe 1 (Board-Schutz) | A jetzt mit I-P1/I-P0 · B mit Stufe 2 | **A**: klein, präventiv, verhindert Kobold-Jagden über den Alias |
| **I-N18** | Untergrenze Wildnis zu Wildnis | A eigener kleiner Fix jetzt · B mit I-P5 · C belassen | **B**: Kanten lösen den Hauptfall; ohne Kante wirkt die Regel erst mit Belegen |

---

<a name="bestaetigte-nutzerentscheidungen-fachplan-i"></a>

### Bestätigte Nutzerentscheidungen Fachplan I (01.12.2026)

I-N1 und I-N18 mit B, I-N2 bis I-N17 mit A bestätigt; I-N12 A bestätigt die vorgeschlagenen Gewässernamen. GPT-FI-01–10 ausdrücklich übernommen. Die ursprünglichen Optionen bleiben als Beleg erhalten. Die nachfolgenden bestätigten Präzisierungen gelten auch dann vorrangig, wenn ein älterer Abschnitt oder Beleg eine abweichende technische Variante beschreibt. Keine Produktimplementierungsfreigabe; konkrete nicht bestätigte Contentdetails und Spannen bleiben Entwürfe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| I-N1 | B – Anführer- und Gesellschaftsnamen als größere reichsgebundene Pools ausarbeiten; eigener kleiner Schritt nach I-P0, Auswahländerung und Fixture-/Replayfolgen prüfen. Keine laufende neue Namensgenerator-Architektur. | [ENT-277](../ideenregister/REGISTER.md#ent-277) |
| I-N2 | A – Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün; dunkle Stahlplakette mit Name, Halle, Registernummer und Kerben je Gildenrang über Novice. Kein Machtrang auf der Plakette. | [ENT-278](../ideenregister/REGISTER.md#ent-278) |
| I-N3 | A – Hearthday, Ploughday, Millday, Forgeday, Marketday, Lampday, Restday; Wochentag als reine Funktion des Spieltags. Keine automatische Schließung von Händlern an anderen Tagen und kein neues Pflichtkalendersystem. | [ENT-279](../ideenregister/REGISTER.md#ent-279) |
| I-N4 | A – Regionen als Elternorte im Ortsbaum neuer Kampagnen, bestehende Ortsidentitäten und Mechanik erhalten; Wissensgrenzen und Erreichbarkeit auch in indirekten Elternpfaden schützen. | [ENT-280](../ideenregister/REGISTER.md#ent-280) |
| I-N5 | A – Bestehende 7-Tage-Antwortkappe auch bei W5 beibehalten; längere Reisen können mehrere Nachrichten benötigen, je vorhandenes zulässiges PULSE-Fenster, keine künstlichen Pflichtzüge oder zusätzlichen Fenster allein aus Wegstufe. | [ENT-281](../ideenregister/REGISTER.md#ent-281) |
| I-N6 | A – Kurzer Reichszusatz (Planungswert ca. 110 Tokens), enge Schlüssel für Teilkulturen; tatsächliche World-Info- und Gesamtkontextkosten prüfen. Kultur als Tendenz, nicht Szenenpflicht. | [ENT-282](../ideenregister/REGISTER.md#ent-282) |
| I-N7 | A – Bei erster bestätigter Etappe ins Freie innerhalb der Region oder legitimer Quelle (Bericht, Brett, Karte) bekanntmachen; Quellenbeleg erforderlich, kein zusätzlich erzwungener Zug, kein automatisches Wissen beim Stadtbesuch. | [ENT-283](../ideenregister/REGISTER.md#ent-283) |
| I-N8 | A – Neue Dungeons mit E2-Spans, gemischten Slots und Gefolge nutzen gemischte deterministische Ziehungen; bestehende Einstiegsdungeons bleiben bitgleich. Kalibrierung verwendet den tatsächlichen Produktpfad, keine globalen Hash-/RNG-Änderungen. | [ENT-284](../ideenregister/REGISTER.md#ent-284) |
| I-N9 | A mit GPT-FI-06 – M-S1/M-S2 bei tatsächlichem Bedarf; bisherige Kampfmechanik der Einstiegsdungeons erhalten, Sapienz nicht durch einen falschen Weltfakt verneinen. Sapienz, Körperplan und Kampfverhalten getrennt; spätere Mechanikänderung gesondert entscheiden. | [ENT-285](../ideenregister/REGISTER.md#ent-285) |
| I-N10 | A – Stadttext mit „travellers from other realms in their own dress“ präzisieren; sapiente Monster über passende Grenzmarkt-Karten, nicht automatisch in jeder Stadt. | [ENT-286](../ideenregister/REGISTER.md#ent-286) |
| I-N11 | A – Derzeit im Produkt unerreichbare Lieferbeispiele schon mit I-P0 neutralisieren, bevor D2a sie erneut erreichbar macht. Format- und Schutzvertrag erhalten. | [ENT-287](../ideenregister/REGISTER.md#ent-287) |
| I-N12 | A – the Greywater bei Ashbridge, the Alder bei Alderwatch, the Glassmere als See bestätigen. Kontinentales Gewässersystem bleibt offen. | [ENT-288](../ideenregister/REGISTER.md#ent-288) |
| I-N13 | A – Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands und Spring Hills samt sechs Inhaltskanten aus §6.6 als Inhaltsbasis für I-P4/I-P5 übernehmen; konkrete Geometrie, offene Ränder und weitere Regionen nicht festschreiben. | [ENT-289](../ideenregister/REGISTER.md#ent-289) |
| I-N14 | A – Beleg 04 §4 als Basis für I-P3/G-K2 übernehmen, zuerst die drei Startstädte. Stabile Eigenart und veränderliche Lage trennen; keine zweite Datenbank, automatische NPC- oder Warenanlage. | [ENT-290](../ideenregister/REGISTER.md#ent-290) |
| I-N15 | A – L1 Die Asche der Brücke und L2 Die Kompanie vom Grauen Furt früh als Überlieferungen; L0 Der Hohle König und L3 Die Schule ohne Dach mit I-P6. Wahrheit und einzigartige Belohnungen erst über legitime D/G-Anker. | [ENT-291](../ideenregister/REGISTER.md#ent-291) |
| I-N16 | A – Organische Kanten zunächst aus eindeutig belegten direkten Reisen ohne Halt in einem erzählten Zug projizieren; Rast, Kampf, Umweg und Dungeonzeit nicht als Wegmaß übernehmen. Mehrzügige Ableitung erst bei natürlichem Bedarf. | [ENT-292](../ideenregister/REGISTER.md#ent-292) |
| I-N17 | A mit GPT-FI-07 – I-M4 Stufe 1 mit I-P1/I-P0 vorbereiten: gewöhnliche Artenjagden auf anerkannte Völker verhindern; keine pauschale Speziesimmunität oder breite Wortfilter. Spätere Tataufträge nach Tat, Zuständigkeit und wirksamem Schutz gemäß ENT-212. | [ENT-293](../ideenregister/REGISTER.md#ent-293) |
| I-N18 | B – Untergrenze zwischen verschiedenen Wildnisorten zusammen mit I-P5 korrigieren; tatsächliche Ortsbeziehung, Wegstufe und Reiseursache berücksichtigen. Keine isolierte Zeitregel oder zusätzliche Pflichtzüge. | [ENT-294](../ideenregister/REGISTER.md#ent-294) |
| GPT-FI-01 | Neue deterministische Contentziehungen nutzen eine gemeinsame gemischte Auswahlfunktion. Keine globale Änderung von hash32, RNG oder bestehenden Revisionsprüfungen. | [ENT-295](../ideenregister/REGISTER.md#ent-295) |
| GPT-FI-02 | Regionen als Elternorte dürfen weder unbekannte Namen offenlegen noch bestehende Erreichbarkeit, Ortsidentität oder Reiseautorität verändern. Auch Elternpfade, Dungeonausgänge und Kataloge prüfen. | [ENT-296](../ideenregister/REGISTER.md#ent-296) |
| GPT-FI-03 | Bekannte Endpunkte allein beweisen nicht, dass der Spieler die konkrete Verbindung kennt. Wegwissen benötigt eine legitime Quelle; keine unbekannten Wege oder Wegmarken durch Katalog oder Karte offenlegen. | [ENT-297](../ideenregister/REGISTER.md#ent-297) |
| GPT-FI-04 | Wegstufen bleiben Größenordnungen. Organische Kanten nur aus geeigneten Reisezeiten ableiten; keine zusätzlichen Pflichtzüge, keine starren Zeitkappen je Strecke und keine zusätzliche PULSE-Lotterie. Bestehende 7-Tage-Antwortkappe bleibt. | [ENT-298](../ideenregister/REGISTER.md#ent-298) |
| GPT-FI-05 | Lorebook-Kulturkarten sind Tendenzen, keine verbindlichen Verhaltensvorschriften. Keine künstlich erzwungenen Kulturmerkmale oder Gegenbeispiele in jeder Szene. | [ENT-299](../ideenregister/REGISTER.md#ent-299) |
| GPT-FI-06 | Sapienz, Körperplan und Kampfverhalten getrennt behandeln. Starterdungeons mechanisch unverändert lassen, ohne sapienten Bewohnern ihre Intelligenz abzusprechen. | [ENT-300](../ideenregister/REGISTER.md#ent-300) |
| GPT-FI-07 | Früher Board-Schutz verhindert gewöhnliche Artenjagden auf anerkannte Völker. Keine pauschale Speziesimmunität oder breite Wortfilter; spätere Tataufträge folgen ENT-212. | [ENT-301](../ideenregister/REGISTER.md#ent-301) |
| GPT-FI-08 | Kontextkosten einschließlich World Info messen. Auch außerhalb des Enginebudgets liegende Lore kann relevante Informationen verdrängen oder Modellkosten erhöhen. F5 und bestätigte F-Abnahmeregeln berücksichtigen. | [ENT-302](../ideenregister/REGISTER.md#ent-302) |
| GPT-FI-09 | Besondere Fundstätten und einzigartige Belohnungen benötigen D/G-Anker. Gewöhnliche organische Orte und legitime gewöhnliche Funde bleiben möglich. | [ENT-303](../ideenregister/REGISTER.md#ent-303) |
| GPT-FI-10 | Contentänderungen erhalten gezielte Schema-, Identitäts- und Schutzprüfungen. Keine vollständige neue Mock-Kampagne für jedes kleine Lorepaket ohne entsprechenden Bedarf. Gesamtpakete und sicherheitskritische Änderungen weiterhin angemessen prüfen. | [ENT-304](../ideenregister/REGISTER.md#ent-304) |

**Verbindliche Abgrenzung für die spätere Fachumsetzung:** Wegwissen nicht allein aus bekannten Endpunkten ableiten; keine starren Zeitkappen je Strecke neben der bestehenden Antwortkappe. Starterdungeons mechanisch erhalten, keine falsche Sapienzkennzeichnung. Frühen Board-Schutz auf gewöhnliche Artenjagden anerkannter Völker begrenzen, keine allgemeine Artimmunität. Kein erzwungenes Kulturgegenbeispiel je Szene. Kontextabnahme einschließlich World Info und risikogerechte Tests. Die vorgeschlagenen Paketfolgen sind keine Produktaufträge; die endgültige Reihenfolge mit Fachplan F und dem aktuellen Produktstand abgleichen.

---

## 15. Register- und Kanonbezug (übernommen)

Nach [01](../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister) übernommen. Bestehende Sachideen wurden mit Beobachtungen und Querverweisen ergänzt; keine neue Sachidee erforderlich, keine Änderung des Produktstatus oder Design-Kanons. Die ursprüngliche Zuordnung folgt:

| Eintrag | Vorschlag |
|---|---|
| WELT-28 | Beleg Fachplan I §6; technische Präzisierung Region als Elternort, Kanten als Inhalt + Projektion |
| WELT-29 | Beleg §4; Lore-Bridge-Kostenbefund |
| WELT-30 | Beleg §7; Stufen S1–S3 |
| WELT-25, WELT-21 | Beleg §5, Wochentag als Funktion |
| MON-09, WELT-08 | Beleg §9; Produktpfadmatrix |
| TECH-18 | Beobachtung: `% 2^k` koppelt Felder (P1) und alterniert (P1b) |
| PROG-11 | Beobachtung: Zyklusalternation als E2-Kalibrierfaktor (P1b) |
| TECH-05/TECH-24 | Nebenbefunde Gildeneintrag über Lore Bridge, `branch_register` |
| ENT-195–ENT-227 | Forschungsentscheidungen bleiben gültig; Fachplanentscheidungen und GPT-FI-Präzisierungen unter ENT-277–ENT-304 |

---

## 16. Grenzen dieser Untersuchung

- Keine Produktimplementierung, keine Host- oder Langlaufmessung, keine natürliche Erprobung, keine Providerrequests.
- Codeaussagen am Produkt .278; .279 nur auf Abweichungen geprüft. Delegierte Audits sind gekennzeichnet; Kernaussagen (Board-Beispiel, Profil, Lore Bridge, Kontextreihenfolge, Halteort, Untergrenze, Slotziehung) selbst geprüft.
- Probe P2 nutzt nur den vorhandenen Zensusauszug; P3 misst Chattext ohne Lore Bridge (Untergrenze für Reichsschlüssel).
- Contententwürfe und Spannen sind Gestaltungs- und Ausgangswerte.
- Forschung I wurde in zwei Punkten korrigiert („Sister Maren“ kein belegtes Echo; Lieferbeispiele im Produkt unerreichbar, „Fenwick“ überwiegend aus dem Anführerpool).

---

## 17. Veröffentlichung

Veröffentlicht wird ausschließlich diese Dokumentation mit Belegordner und einer Sammelzeile im [Forschungsindex](README.md). Der Remote-HEAD von `main` wurde unmittelbar vor dem Commit geprüft; parallele Arbeiten (Fachplan F und sonstige Dokumentation) bleiben erhalten.

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**I-P7 / obere F-Dungeons:** Vor der Contentimplementierung den bestehenden Lebenszyklus B1–B3/B5/R8 auf dem tatsächlich freigegebenen Produkt abnehmen (gemeinsamer E2/G-M6-Schutz). Identität von festem Raum/Slot und tatsächlicher Etageninstanz unterscheiden; Begegnungen beim Rückweg/Wiederbetreten korrekt verorten, wandernde Gegner nach realer Position, keine neuen Individuen aus bloßer Rückkehr. Reise- und Fallenreihenfolge gemäß B/ENT-311, keine neue Abzweig-, Reset- oder Teleportmechanik. DQ1-B: fremde Abenteurer dürfen die Welt verändern, gewöhnliche Clear-Verträge bleiben bestehen; DQ2-A persönliche Return Stones. Beispielregionen und Dungeonkandidaten bleiben Fachplanung, keine Freigabe oder neue Werte.

**I-P4/P5 und I-P6/P10:** bestätigte Ortskenntnis von existierendem Weltbestand und bloßer Angebotsvorbereitung trennen (R1/D1a, GPT-DQ-06). Fundstätten/Legenden und besondere Ankerobjekte vor generischem Resetablauf schützen (R5; gemeinsam D/G); echte Zerstörung bleibt möglich. I-P7-Gründungsmerkmal nutzt G-M6-Einmaligkeitsbeleg statt begrenzter Historie. Kein paralleler Anker-, Reise- oder Räumungszustand. F5-Schnittstelle liefert notwendige aktuelle Referenzen und respektiert Perspektive; keine Spoiler, keine Kataloginflation.

**Abnahme:** E2/G-M6-Mechaniktests wiederverwenden; neue Inhalte gegen Etageninstanz, tatsächlichen Abschnitt, Rangwarnung, individuelle Gegner, klare Fremd-/Eigenleistung, Ankerreset und Revision prüfen. Keine pauschale Wiederholung großer Balance- oder Hostserien ohne geänderte Mechanik.

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**Content-Schnittstelle zu E1/G §5–7/F5:** Konkrete Ausrüstung, Alltagswerkzeuge, Waren und Lehrquellen nach tatsächlich etabliertem Profil/Identität statt Namenswörtern oder Trägerlevel führen (B7/I1/I3/I5). Keine Kampfwerte für eine bloße Namensähnlichkeit, keine automatische Rang-/Qualitätsaufwertung. Regionale Händler/Spezialisten nutzen bestehende Einzelangebots-/Paketlogik, tatsächlichen Vorrat, Preisgrenzen und Ort; kein paralleles Marktmodell. Lehrquellen bleiben konkrete legitime Quellen (WP3-B), keine automatisch gelernte Technik aus Lore oder Anker. Stabile Gegenstands-/Ankerreferenzen und Perspektive in F5 erhalten; Quest-/Ankerbindung und tatsächliche Besitzwechsel in D/G, keine zweite Datenbank. Die Ergänzung ist eine Schutzvoraussetzung für die späteren Contentpakete, kein Anlass, bestehende Regionen, Profile, Zahlen oder Rangfreigaben zu verändern.
