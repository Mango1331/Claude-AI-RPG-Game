# Fachplan F – Anlage 05: Gegenproben (offline, ohne Modellaufrufe)

**Herkunft:** Anlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md). Hier stehen alle eigenen Proben des Plans: Frage, Werkzeug, Engine, Daten, Ergebnis, Rohdaten und Grenzen. Die Anlagen 01–04, 06 und 07 werten die Ergebnisse fachlich aus. Diese Anlage zeigt, wie sie entstanden und wie man sie wiederholt. Alle Proben liefen am 30.11. und 01.12.2026. G1, G3, G12 (Zustandsvergleich), G13, G14, G15 und G16 liefen am 01.12. für die Rohdaten erneut. G18 kam am 01.12. hinzu, als Nachmessung eines Befunds aus dem parallel erschienenen Fable-Code-Review.

## 0. Rahmen

- **Engines:** nur gelesen, als losgelöste Worktrees; der Produktbranch bleibt unberührt.
  - `.279` = `8ccd337b` (Entwicklungsbranch, Paket P5): `git worktree add --detach <p279> 8ccd337b`. Das später technisch abgenommene Produkt `fd1772a7` hat denselben Laufzeitcode, nur Versionsstempel und Vertragsrevision sind anders. Das finale Produkt `eddeb001` (GPT-279-01–06) ändert keine Datei der Kontext-, Katalog-, Persistenz- und Revisionspfade. G1 und G18 sind damit gegengeprüft: `git worktree add --detach <p279final> eddeb001`.
  - `.277` = `cd5a9536` (Messbasis von Forschung F): `git worktree add --detach <p277> cd5a9536`
  - Die Werkzeuge importieren Engine-Module und schreiben nur ihre eigene Ausgabe.
- **Synthetische Langläufe:** 41 Momentaufnahmen der Kampagnenregie aus Forschung F (`kampagnen_regie.mjs`, erzeugt mit .277).
  - Profile mit Seed: `mixed` 101, `kampf` 102, `npc` 103, `reisen` 104, `party` 105, `handel` 106, `quest` 107, `gegenstaende` 108, `erinnerung` 109.
  - Checkpoints: 100, 300, 500 und 1.000 Nachrichten, bei `kampf`, `npc` und `reisen` zusätzlich 2.500, bei `mixed` 2.500 und 5.000.
  - Nicht eingecheckt (bis 89 MB); deterministisch neu erzeugbar (§3).
- **Natürliche Archive im Repository:**
  - User22: `testrun_10b/user-20261130-195255-277` (.277, 63 Nachrichten).
  - User21: `testrun_10b/user-20261130-143042-276` (.276, 49 Nachrichten; Fortsetzung `fortsetzung_2`).
  - Für die `go`-Ziele: alle 17 Chats in `testrun_10b/` mit Planner-Records (217 Records, Builds .155–.277); 14 davon enthalten `go`-Befehle auf eine bestehende ID.
- **Physische Extractor-Antworten:** aus den SillyTavern-Konsolenlogs der User21- und User22-Archive, gelesen mit Forschung F `st_log_parse.py` (§3).
- **Engine-Fixture** `tests/v4/fixtures/user22_277.jsonl.gz` des .279-Checkouts (Edit-Probe).
- **Rechner:** dieser Container, 4 vCPU, Node 22.23.5, Python 3.13.
  - Zeiten sind CPU-Zeiten einzelner Läufe, ohne Browser, Netz und SillyTavern-Serverprozess.
  - Wiederholungen schwanken um bis zu ≈ 25 % (G16).
  - Sie sind **keine** Hostwartezeit (ENT-263).
- **Ausgeschlossen:** Modell- und Providerrequests, eine SillyTavern-Instanz, die persönliche Konfiguration. Braucht ein Produktpfad eine Modellantwort, ersetzt eine geskriptete Antwort das Modell.

## 1. Übersicht

| Nr | Frage | Werkzeug | Engine | Daten | Ergebnis | Rohdaten (`rohdaten/…`) |
|---|---|---|---|---|---|---|
| G1 | Falten die .277-Chats mit .279? | `falten_pruefen.mjs` | .279 (`8ccd337b` und finales `eddeb001`) | 41 Momentaufnahmen, User21, User22 | **43 von 43 ohne Foldfehler**, mit beiden Ständen. Ein Vollfold dauert 2–243 ms (5.001 Nachrichten, 656 Entitäten) | `basis279/falten_277_mit_279.txt` |
| G2 | Erzählerblock: Sockel, Verdrängung, Personenkontinuität | `f5_kontext279.mjs`; Forschung F `kontext_verdraengung.mjs` | .279 (Vergleich: .277-Werte aus Forschung F) | `erinnerung`, `party`, `quest`, `npc` je 1.000, `mixed` 2.500; letzte 30 Spielerzüge, Budget 1.400 | P0-Sockel 1.466–1.675 Tokens in vier von fünf Läufen (`npc` 1.059). Überlauf in 10–29 von 30 Zügen (`npc` 1). `relevant` und `lore` verworfen in 29–30/30. KNOWN PEOPLE mit Eintrag in 0–16 % der Kandidatenzüge. `companions` 30/30 | `f5_mess/*_279.json`, `.log`; `basis279/kontext_verdraengung_279.*` |
| G3 | Verdrängte Nachfrage, Budgetrest | `f5_bigbudget.mjs`, `f5_social_rows.mjs`, `f5_social_rows2.mjs` | .279 | dieselben Läufe; `npc` 2.500 | Mit Budget 5.000 würden `present` (152–474 Tokens), `party` (108–165) und KNOWN PEOPLE (122–169) geliefert. Bei leerem KNOWN PEOPLE bekam `npc`@1.000 in 9 von 25 Zügen P2-Abschnitte (Ø ≈ 123 Tokens). ≥ 120 Tokens Rest blieben in 0 bzw. 1 Zug | `proben/f5_bigbudget_279.txt`, `proben/f5_social_rows_279.txt`, `proben/f5_social_rows2_279.txt` |
| G4 | Wachstum der P/X-Kataloge | Forschung F `katalog_wachstum.mjs` | .279 und .277 | sechs Momentaufnahmen 100–5.000 | Bei 5.000 Nachrichten: P 19.950, X 30.091 Zeichen (PLACES 10.217/10.328, PLACE ANCESTRY 8.926). .277 → .279: P gleich, X −1 % bis ±0 | `basis279/katalog_wachstum_279.*`; `f5_mess/katalog_277.*`, `katalog_279.*` |
| G5 | Feste Texte und Systemprompts | `f5_static.mjs`, `f5_content_sizes.mjs`, `f5_literal.py` | .277 und .279 | Quellcode | P-System 47.717 → 48.065, X-System 54.062 → 55.110 Zeichen. Feste Texte im gezählten Budget: Questkopf ≈ 265 Tokens, je Vertrag ≈ 71, Gildenangebote ≈ 169, FREE HELP ≈ 117 | `proben/f5_static.txt`, `proben/f5_content_sizes_279.txt`; Beleg 03 §5 |
| G6 | Bekannter, nicht gelisteter Ort nur beim Namen | `nicht_gelistet_probe.mjs` | .279 | `npc` 1.000/2.500, `mixed` 5.000, je 12 Proben | **36/36** auf die bestehende ID aufgelöst, 0 neue Orte | `basis279/nicht_gelistet_*.json` |
| G7 | Rang natürlicher `go`-Ziele im PLACES-Katalog | `go_ziele_rang.mjs` | .279 | 17 Archivchats, 217 Planner-Records, 56 `go`-Befehle mit ID | 56/56 gelistet. Rang ≤ 5: 49, ≤ 10: 53, höchstens 13. Liste ≤ 18 Einträge | `basis279/go_ziele_p279.json` |
| G8 | Rückkehr einer abwesenden Person unter dem Vornamen | `personen_kurzname_probe.mjs` | .279 (User22 auch .277) | User22, `npc`@300 | Vorname → **neue Person** (2/2: `npc.dole_2`, `npc.embla_2`). Voller Name → Ablehnung `npc_continuity` (2/2), keine Zuordnung | `basis279/personen_kurzname_*.json` |
| G9 | Revisionsdienst: Kosten und Erkennung | `revisionsdienst_prototyp.mjs` | .279 | `npc` 1.000, `mixed` 2.500/5.000 | Präfixabfrage ohne Änderung 0,8 / 2,7 / 5,3 ms statt `actionPrefix` 197 / 365 / 691 ms. Erkennung siehe §2.4 | `basis279/revision_*.json` |
| G10 | Anzeigen aus Fold und Record rekonstruierbar? | `rekonstruktion_probe.mjs` | .277 (Build der Chats) | User22 (24 Antworten), `kampf`@500 (119) | **143/143** byte-gleich (Panel, HUD, `display_text`) | `basis279/rekonstruktion_*.json` |
| G11 | Anteil der Anzeigen an der Datei | `anzeigeanteil.py` | – | User22, `kampf`@500, `mixed`@1.000/5.000 | 50 % (User22), 62 % (Langläufe); 55 von 89 MB bei 5.000 Nachrichten | `basis279/anzeigeanteil.txt` |
| G12 | Wirkung ohne alte Anzeigen | `anzeigen_entlasten.py`, `zustand_gleich.mjs`; Forschung F `speicherkosten.mjs` | .279 | `mixed`@1.000/5.000 | Datei −62 / −64 %. Eine verifizierte Speicherung 2,52 → 1,44 s bzw. 12,6 → 7,15 s (−43 %). Gefalteter Zustand byte-gleich | `entlastung/*.json`, `proben/zustand_gleich_*.txt` |
| G13 | Physische Nullfelder in Extractor-Antworten | `nullfelder_physisch.py` | – | ST-Logs: User22 (24 Antworten), User21 (30) | 3,8 % bzw. 4,1 % der Antwortzeichen; `scene: null` 0-mal | `proben/nullfelder_physisch.txt` |
| G14 | Fehlender Schlüssel gegen `null` im Parser | `nullprobe.mjs`, `nullprobe2.mjs` | .279 | geskriptete Antworten | Oberste Ebene gleichwertig. Verschachtelt verwirft ein fehlendes Feld das Delta oder macht `expected` unvollständig, Einzelheiten §2.6 | `proben/nullprobe_279.txt`, `proben/nullprobe2_279.txt` |
| G15 | Edit über den Produktpfad gegen rohen Edit | `editprobe.mjs` | .279 | User22-Fixture, Spielernachricht 31 | Roher Edit: Zustand unverändert. Produkt (`onEditedV4`): Nachricht ungespielt, 31 Nachrichten des Folgezweigs inaktiv, Zug 27 → 14. Die exakte Wiederherstellung ist byte-gleich | `proben/editprobe_279.txt` |
| G16 | Kosten der Prüfstufen | `tiercost.mjs` | .279 | `quest`@1.000, `npc`@2.500, `mixed`@5.000 | `checkEvents` linear 2,0–2,4 s / 14–19 s / 66 s. `validateState` an jeder Spielergrenze 0,1 / 0,4–0,5 / 1,3 s. Logscan 4–17 ms. 0 Verletzungen | `tier5000.json`, `proben/tier_*.json`; Beleg 07 §7 |
| G17 | Zentraler Registerprüfer | `ideenregister/register.py` | – | `main` | OK (181 Einträge, 272 Entscheidungen) | `registerpruefer_3b1d7f12.txt`, `registerpruefer_veroeffentlichung.txt` (Veröffentlichungsstand: OK, 318 Entscheidungen) |
| G18 | Rechenzeit der Personenkontinuität (Fable V6) | `personen_kontinuitaet_kosten.mjs` | .279 (`8ccd337b`, finales `eddeb001`) und .277 | `npc` 1.000/2.500, `mixed` 2.500/5.000, `erinnerung` 1.000 | `npcContinuity` je Aufruf: 15–31 ms bei 1.000, 101–207 ms bei 2.500, **490–577 ms bei 5.000** Nachrichten (402 abwesende Personen, 4.016 Erinnerungen); finales .279: 554–591 ms. Auf .277 bei 5.000: 190–202 ms. Zweimal je Zug | `proben/personen_kontinuitaet_kosten_279.txt`, `_279final.txt`, `_277.txt` |

## 2. Einzelheiten und Grenzen

### 2.1 Fold-Verträglichkeit (G1)

Alle synthetischen Chats entstanden auf .277. Sie falten mit .279 ohne Fehler, ebenso die natürlichen Archive User21 und User22. Damit lassen sich die Messwerkzeuge aus Forschung F auf .279 wiederverwenden, ohne neue Generatorläufe. Das ist die Grundlage für F-M0 (§9.2 des Plans).

**Grenze:** Ein fehlerfreier Fold zeigt nur, dass die Ereignisse gültig bleiben. Ob .279 dieselben Züge anders gebucht hätte, zeigt er nicht.

Die Fortsetzung `fortsetzung_2/…/chat_M49_M78.jsonl` (User21) beginnt mitten in der Kampagne. Sie faltet allein nicht (37 Foldfehler) und fehlt deshalb in G1 und G7.

### 2.2 Kontext und Kataloge (G2–G5)

- G2 nutzt die Produktdiagnose von `buildContext`. Dazu gehören `diagnostics.social` seit .278 und eine Kontrolle mit kleiner Szene (Alaric, ein Begleiter, eine weitere Person).
- Die .277-Vergleichswerte stammen aus Forschung F `rohdaten/langlauf/kontext_verdraengung.json`: dasselbe Werkzeug, dieselben Chats.
- G3 hebt das Budget auf 5.000 und zeigt so die verdrängte Nachfrage. `private_recall` bleibt in diesen synthetischen Läufen leer.
- G4 baut je Momentaufnahme einen Zug und zählt die physischen Nutzerteile von Planner und Extractor je Abschnitt.

- **G18:** Gemessen wird `npcContinuity` auf dem Endzustand, fünfmal ohne Suchtext und mit dem Namen einer abwesenden Person, als Median. Seit .278 (C-0) baut die Funktion zusätzlich gemeinsame Geschichte und Erzähltext für jede Person. Daher ist sie auf .279 bei 5.000 Nachrichten etwa 2,5- bis 3-mal so teuer wie auf .277.

**Grenzen:**
- Die Läufe sind synthetisch.
- `turnBlock` nutzt die Engine-Lore. Im Produkt mit Lorebook entfällt `lore`; das ändert nur Priorität 3.
- Größen fester Texte sind Literalzählungen ohne Einsetzungen.
- Tokens sind als Zeichen ÷ 4,3 geschätzt, wie im Produkt (`estimateTokens`, `src/util.js:87–89`).

### 2.3 Auflösung bekannter Entitäten (G6–G8)

- **G6:** Je Probe wählt das Werkzeug einen bekannten, nicht gelisteten Ort. Eine geskriptete Planner-Antwort nennt ihn nur beim Namen (`go` mit `{new: Name}`). Das Werkzeug folgt dem Produktpfad bis zur Buchung und meldet:
  - Auflösung auf die bestehende ID,
  - Rückfrage oder Ablehnung,
  - oder einen neu angelegten Ort.
- **G7:** Für jeden archivierten Planner-Befehl `go` mit bestehender ID bildet das Werkzeug die Ortsliste des Produkts (`catalogPlaces`) auf .279. Gemessen wird der Rang des Ziels.
- **G8:** Gewählt wird eine bekannte, gerade abwesende Person mit eindeutigem zweiteiligem Namen. Eine geskriptete Extractor-Antwort meldet ihre Rückkehr als `person.new`, einmal mit dem Vornamen und einmal mit dem vollen Namen. In `npc`@1.000 gab es keinen Kandidaten, weil sich die Vornamen wiederholen.

**Grenzen:**
- G6 und G8 prüfen die Auflösung der Engine, nicht, wie das Modell schreibt.
- G7 nutzt ältere Builds. Die Ziele stammen von ihren Planner-Antworten, die Liste ist die von .279.

### 2.4 Revisionsdienst-Prototyp (G9)

Der Prototyp liegt außerhalb des Produktcodes. Je Nachricht bildet er zwei Fingerabdrücke mit genau dem Datenumfang der heutigen Ganzchat-Funktionen:
- `mech` wie `historyKey`,
- `full` wie `actionPrefix`.

Die Fingerabdrücke liegen in einer WeakMap je Nachrichtenobjekt. Ihr Gültigkeitsschlüssel besteht aus Identitäten: Text, Swipe-Index, Flags, Record-Objekt, `record.rev`, Eingabe-Record. Verkettet ergeben sie Präfix-Fingerabdrücke.

| Kosten (ms) | `npc` 1.000 | `mixed` 2.500 | `mixed` 5.000 |
|---|---:|---:|---:|
| `historyKey` heute, ganzer Chat | 33 | 101 | 160 |
| `actionPrefix` heute, ganzer Chat | 197 | 365 | 691 |
| Dienst: erster Aufbau (beide Umfänge) | 222 | 389 | 825 |
| Dienst: Abfrage ohne Änderung | 0,8 | 2,7 | 5,3 |
| Dienst: nach Anfügen (2 Nachrichten neu berechnet) | 1,3 | 2,2 | 4,6 |
| Vollabgleich (alle Nachrichten neu) | 131 | 407 | 723 |

| Mutation (je 5.000 Nachrichten) | `historyKey` | `actionPrefix` | Dienst `mech` / `full` | nach Vollabgleich |
|---|---|---|---|---|
| Text einer alten Antwort geändert (Edit) | erkennt | erkennt | erkennt / erkennt | – |
| Record über die Schreibstelle ersetzt | erkennt | erkennt | erkennt / erkennt | – |
| Record in place geändert, Zähler erhöht | erkennt | erkennt | erkennt / erkennt | – |
| Record in place geändert, **ohne** Zähler (fremder Schreiber) | erkennt | erkennt | **nein** / **nein** | erkannt |
| Anzeigefeld in place geändert, ohne Zähler | – (nicht im Umfang) | erkennt | nein / nein | `full` erkannt |
| Swipe-Wechsel | erkennt | erkennt | erkennt / erkennt | – |
| Nachricht gelöscht | erkennt | erkennt | erkennt / erkennt | – |
| Chatwechsel mit gleichem Inhalt | nein | nein | nein / nein | nein (gewollt: gleicher Inhalt) |

**Grenzen:**
- Der Prototyp misst Node, nicht den Browser-Hauptthread.
- Der Digest ist 32-Bit-FNV wie heute. Für den Persistenzbeweis schlägt der Plan einen 53- oder 64-Bit-Digest vor (§4 des Plans).

### 2.5 Anzeigen und Speicherung (G10–G12)

- **G10:** Je Antwort mit Anzeige werden die Zustände vor und nach der Nachricht gefaltet. Daraus rechnen die Produkt-Renderer (`worldPanel`, `boardView`, `renderHud`, `showPanel`) Panel, HUD und `display_text` aus den gespeicherten Record-Feldern neu, byte-genau verglichen. Die Probe muss mit dem Build laufen, der den Chat schrieb, hier .277.
- **G11:** Zählt `display_text`, `hud` und `panel` in der aktiven Nachricht und in allen Swipe-Kopien und setzt sie ins Verhältnis zur Dateigröße.
- **G12:**
  - Eine Kopie ohne `display_text`, `hud` und `panel` außer bei den letzten 20 Nachrichten (auch aus allen Swipe-Kopien) wird mit dem Original verglichen.
  - Der gefaltete Zustand ist byte-gleich (2,54 MB bei 5.000 Nachrichten).
  - Die Kosten einer verifizierten Speicherung misst Forschung F `speicherkosten.mjs` auf dem .279-Code (`action_persistence.js` ist seit .277 byte-gleich).

**Grenzen:**
- In beiden Chats kommt nur der HUD-Modus `closed` vor.
- Byte-Gleichheit gilt innerhalb eines Builds. Nach einem Build-Wechsel zeigt ein Neurendern das Bild des neuen Renderers.
- Die Speicherkosten sind CPU-Arbeit ohne Netz und Browser. Die Hochrechnungen des Plans (§5.3, §5.5) sind Einzelkosten mal Anzahl der Speicherungen, keine Messung im Host.

### 2.6 Extractor (G13, G14)

**G13** zählt in jeder physischen Extractor-Antwort die Zeichen der Felder mit Wert `null`, bezogen auf die einzeilige Neuserialisierung der Antwort. Anders als Forschung F `x_korpus.py` liest es nicht das gespeicherte `extraction.raw`, das der Parser normalisiert. Daraus ergibt sich die Korrektur der Nullfeld-Zahlen (Beleg 06 §1).

**G14**, geskriptete Antworten an `parseExtraction`, jeweils mit fehlendem Schlüssel gegen `null`:

| Fall | fehlend | `null` |
|---|---|---|
| oberste Ebene (`scene`, `expected`), `arrive.with`, `memory.who`, `expected.<n>.at` (`go`) | gültig | gültig |
| weggelassene Nullfelder bei `party`, `hostile`, `position`, `bid`, `thread`, `person.new`, `quest.ready.alternative`, `offer.lines[].pricing` | gültig | nicht einzeln geprüft |
| `offer.lines[].service` | **Delta verworfen** | gültig |
| `at.new.parent` bei `person.new`, `place.reported`, `arrive` (auch verschachtelt) | **Delta verworfen** | gültig (bei `person.new` und `arrive` geprüft) |
| `expected.<n>.approach.standpoint`, `expected.<n>.price_cp` (`sell`) | **`expected` unvollständig** | gültig |
| `creature.new.count`, `creature.new.anchor` | `count` gültig, `anchor` verworfen (Pflicht) | **verworfen** |

Fehlt ein verschachteltes Feld, verwirft der Parser also das ganze Delta, obwohl der Prompt das Weglassen erlaubt. Das ist ein latenter Fehler, F0 im Plan.

**Grenzen:**
- G13 stützt sich auf zwei natürliche Läufe mit 54 Antworten.
- G14 prüft den Parser, nicht, wie oft das Modell Felder weglässt.

### 2.7 Edit und Prüfstufen (G15, G16)

- **G15:** Der Forschungsprototyp prüfte Edits als rohe Textänderung (M4). Der Produktpfad `onEditedV4` behandelt eine geänderte Spielernachricht als neue Revision: Er archiviert den Record, markiert die Nachricht als ungespielt, und `reconcileRevisions` setzt den Folgezweig inaktiv. Der Prototyp verfehlt diesen Pfad (Beleg 07 §3).
- **G16:** Gemessen sind:
  - Voll-Fold,
  - `checkEvents` linear über einen laufenden Zustand,
  - `validateState` an jeder Spielergrenze mit inkrementellem Fold,
  - ein Logscan nach Art L1–L4.

  Den Wert von `checkEvents` bestimmt der `structuredClone` des Zustands je Record. Die Wiederholung vom 01.12. ergab 2,0 s und 14,5 s statt 2,4 s und 19,1 s (Beleg 07 §7, damals mit parallelen Läufen).

### 2.8 Hochrechnungen des Plans (keine Proben)

| Aussage im Plan | Rechnung | Quelle der Einzelwerte |
|---|---|---|
| Hostzeit je Zug ≈ 9–16 / 29–36 / ≈ 56 s (§5.3) | Engine-Arbeit + 5 × eine verifizierte Speicherung | Forschung F §2.2 (gemessen, CPU) |
| ≈ 14 s bzw. ≈ 3 s nach F1/F2 (§5.5) | entlastete Speicherung (G12) ohne zweiten Klon und zwei Signaturen, mit Digest, 3 statt 5 Speicherungen | G12; Teilkosten in `entlastung/*.json` |
| Sockel ≈ 1.000–1.200 Tokens nach F5a (§3.3) | P0-Sockel (G2) minus feste Texte (G5) | G2, G5 |
| P/X-Nutzerteil ≈ 7.700 / 10.300 Zeichen bei 5.000 Nachrichten (§3.3.5) | Kappen der vorgeschlagenen Verzeichnisstufen auf die Abschnittsgrößen aus G4 | G4 |

## 3. Reproduktion

```bash
# Engines (lesend, losgelöst)
git worktree add --detach <p279> 8ccd337b
git worktree add --detach <p277> cd5a9536
E=<p279>/avereth-engine
E7=<p277>/avereth-engine
F=recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge
W=recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/werkzeuge

# Langläufe neu erzeugen (mit .277, deterministisch; Beispiel mixed bis 5.000, ≈ 78 min)
node $F/kampagnen_regie.mjs --engine $E7 --profile mixed --seed 101 --messages 5000 --checkpoints 100,300,500,1000,2500,5000 --out <runs>/mixed_101 --corpus .

# G1
ENGINE=$E node --max-old-space-size=6000 $W/falten_pruefen.mjs <runs>/*/chat_*.jsonl testrun_10b/user-20261130-195255-277/originals/chat.jsonl

# G2–G5
node $W/f5_kontext279.mjs --engine $E --chats <runs>/npc_103/chat_1000.jsonl --k 30 --json npc_103_1000_279.json
node $F/kontext_verdraengung.mjs --engine $E --chats <runs>/npc_103/chat_1000.jsonl,<runs>/mixed_101/chat_2500.jsonl --k 30
node $W/f5_bigbudget.mjs $E <runs>/npc_103/chat_1000.jsonl …
node $W/f5_social_rows.mjs $E <runs>/npc_103/chat_1000.jsonl …
node $F/katalog_wachstum.mjs --engine $E --chats <runs>/npc_103/chat_100.jsonl,<runs>/mixed_101/chat_5000.jsonl
node $W/f5_static.mjs $E7 $E
node $W/f5_content_sizes.mjs $E

# G6–G9
node $W/nicht_gelistet_probe.mjs --engine $E --chat <runs>/npc_103/chat_1000.jsonl --n 12 --json out.json
node $W/go_ziele_rang.mjs --engine $E --repo . --json out.json
node $W/personen_kurzname_probe.mjs --engine $E --chat testrun_10b/user-20261130-195255-277/originals/chat.jsonl --json out.json
node $W/revisionsdienst_prototyp.mjs --engine $E --chat <runs>/mixed_101/chat_5000.jsonl --json out.json

# G10–G12
node $W/rekonstruktion_probe.mjs --engine $E7 --chat testrun_10b/user-20261130-195255-277/originals/chat.jsonl --json out.json
python3 -I $W/anzeigeanteil.py <runs>/mixed_101/chat_5000.jsonl
python3 -I $W/anzeigen_entlasten.py <runs>/mixed_101/chat_5000.jsonl <tmp>/chat_5000.jsonl 20
node $W/zustand_gleich.mjs --engine $E <runs>/mixed_101/chat_5000.jsonl <tmp>/chat_5000.jsonl
node --expose-gc $F/speicherkosten.mjs --engine $E --chat <tmp>/chat_5000.jsonl

# G13, G14 (calls.json enthalten volle Prompts und bleiben außerhalb des Repositorys)
cat testrun_10b/user-20261130-143042-276/originals/st_log_0[1-6].txt testrun_10b/user-20261130-143042-276/fortsetzung_2/originals/st_log_{07,08,09,10}.txt > <tmp>/u21_log.txt
python3 -I $F/st_log_parse.py <tmp>/u21_log.txt <tmp>/u21_calls.json
python3 -I $F/st_log_parse.py testrun_10b/user-20261130-195255-277/originals/st_log_01.txt <tmp>/u22_calls.json
python3 -I $W/nullfelder_physisch.py <tmp>/u22_calls.json <tmp>/u21_calls.json
node $W/nullprobe.mjs $E
node $W/nullprobe2.mjs $E

# G15, G16
node $W/editprobe.mjs $E
node --max-old-space-size=6000 $W/tiercost.mjs $E <runs>/mixed_101/chat_5000.jsonl

# G18
node --max-old-space-size=6000 $W/personen_kontinuitaet_kosten.mjs --engine $E <runs>/npc_103/chat_1000.jsonl <runs>/mixed_101/chat_5000.jsonl

# G17
python3 -I ideenregister/register.py
```

## 4. Was diese Proben nicht zeigen

- keine erlebte Wartezeit im echten SillyTavern und keine Browser-Hauptthread-Blockaden (F-M0);
- kein Modellverhalten unter geänderten Prompts (F3- und F5-A/B, nach Budgetfreigabe);
- keine natürliche .279-Langzeitkampagne: .279 ist technisch abgenommen, aber noch ungespielt. Das längste natürliche Archiv hat 126 Nachrichten (Build .218), auf .276/.277 sind es 49 und 63;
- keine Prüfung über Build-Grenzen hinweg (nicht Pflicht, Kanon 02 §0).
