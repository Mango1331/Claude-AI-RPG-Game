# UI-1 – Gemeinsame Designentscheidung, Gegenreview der GPT-Diffbefunde und Abnahmeplan (29.11.2026)

**Grundlagen:**
- Produktbasis .270 (`5ae062b93819102ac056a87f4a4e15c6f1f6749c`).
- Lokaler Prototyp laut [Prototyp-Diff](ui01_design/prototype_ui01_gegen_5ae062b9.diff).
- [UI-01-Bericht](AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md), [ST-UI-Analyse §7/§8](ST_UI_HUD_REISEN_ANALYSE_20261129.md), [User20-Gegenreview](../testrun_10b/user-20261129-173129-270/CODEX_GEGENREVIEW.md).

Dies ist eine reine Design-, Analyse- und Planungsabstimmung. Es gibt keine Produktänderung, keine Version, keine Kanonänderung, keinen Branch und keine Provideranfrage. Die Proben in §2 liefen offline gegen den lokalen Prototyp.

> **Stand nach dem UI-Masterplan (29.11.2026).** Dieser Abnahmeplan bleibt die Grundlage von UI-1. Drei Punkte sind seither entschieden und im [Fachplan der Etappe 1](AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) ausgearbeitet:
> - **D8:** User20 R3 wird zusammen mit UI-1 in einem Produktbuild umgesetzt. Die Einstufung „bekannter Defekt, nicht Teil von UI-1“ in §3 und in den Fällen 13 und 14 ist damit überholt.
> - **D9:** Nach erfolgreichem Ausweichen vor einer Falle geht die autorisierte Reise weiter (beschlossene spätere Kanonänderung).
> - **D10 und D11:** Der kombinierte Rückweg aus dem Dungeon wird schon mit UI-1 angeboten; es gibt einen Stealth-Schalter mit Beschriftung nach Art des Schritts. Die offenen Fragen in §5 sind damit beantwortet.
>
> Die erweiterte Abnahmematrix (Fälle 30–46 und geänderte Erwartungen) steht im Fachplan §8. Gesamtüberblick: [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md).

## 1. Getroffene Entscheidungen (Nutzer, GPT zugestimmt, Claude übernimmt)

| # | Entscheidung | Folge für UI-1 |
|---|---|---|
| 1 | Nur Layout A, B entfällt (Entwurf bleibt archiviert) | kein Seitenpanel, keine Breitenumschaltung |
| 2 | Bronze-/Gold-Farbwelt und Designsystem übernehmen | UI-1 übernimmt nur die nötigen Bausteine: Tokens, Optionskarte, Tags, Auswahl-Chip, Fokus- und Sperrzustand |
| 3 | Sofortaktion oder Entwurf nach Art der Handlung, keine pauschalen Bestätigungen | Reiseauswahl und Kampfeinstieg sind Entwürfe mit bewusstem Senden; Rasten, Party-Buttons und „Annehmen“ bleiben unverändert |
| 4 | `#go` auf alle zulässigen bekannten Ziel-IDs | `#go <id>` nutzt dieselbe Zielmenge wie die Buttons (§2 UI-R2) |
| 5 | Zugkarte nur bei Änderungen oder wichtigen Hinweisen | nicht in UI-1. Für UI-2: der Chip „Keine mechanische Änderung“ des Prototyps entfällt (§2 UI-R6) |
| 6 | Automatische Hintergründe mit manuellem Vorrang | nicht in UI-1 (UI-4); Kandidatenkette des Prototyps wie gezeigt |
| 7 | Erstes Produktpaket: UI-1, nur die dafür nötigen Designbausteine, dazu User20 R1 | Tab-Hub, Statusleiste und vollständiges Restyle (UI-D/UI-H) sind eigene Folgepakete |

## 2. Gegenreview der GPT-Diffbefunde

Proben: [`ui01_design/tools/probe_ui1_binding.mjs`](ui01_design/tools/probe_ui1_binding.mjs) und [`probe_ui1_inside.mjs`](ui01_design/tools/probe_ui1_inside.mjs).

### UI-R1 – hud_free: bestätigt

**Bindung scheitert praktisch immer.**
- `reconcileHudPlan` (`action_input.js`, Prototyp) vergleicht **alle** Felder von `hudCommands(selection)` mit dem gebundenen Planner-Befehl. Für GO gehören dazu `quote`, `gateFirst` und `manner`.
- Der Planner-Prompt verlangt aber ausdrücklich „Bound commands need no invented quote“ (`planner.js:395`).
- `gateFirst` steht nicht im Planner-Vertrag: `go` hat nur `to` und `within` (`content/commands.json`). Gesetzt wird es nur intern im GO-Handler (`commands.js:736`, `:751`).
- `manner` ist nur mit `scope` zulässig (`planner.js:557–564`).

**Probe:**

| Planner-Antwort | Ergebnis |
|---|---|
| GO ohne Zitat | abgelehnt |
| GO mit eigenem Zitat | abgelehnt |
| Tor ohne `gateFirst` | abgelehnt |
| GO, die das Label wörtlich als Zitat wiederholt | angenommen |

**Duplikat nicht erfasst.** Die Prüfung „steht nochmals im Plan“ greift nur bei gleichem Skill, gleichem Objekt oder `move`. Eine zweite GO zum selben Ziel wird gebunden (Probe: angenommen).

**Keine Rückübernahme.**
- Nur Handelsauswahlen werden nach der Bindung durch den vom Host geprüften Befehl ersetzt (`runtime.js:491–497`, `boundTradeCommand`).
- Für GO läuft der Planner-Befehl selbst weiter, bei gebundenen Befehlen ohne `guardCommands`.
- Die Abwehr liegt allein im Feldvergleich, und der ist für GO zu streng.

**Lösung im Rahmen UI-1** (kein zweiter Handler, kein neuer Befehl):
1. **Bindungsvergleich für `go`:** nur `type` und `to`; für `journey.continue` nur `type`. Das Zitat und die Felder, die nur der Host setzt (`gateFirst`, `manner`), werden vom Planner nicht erwartet.
2. **Rückübernahme wie beim Handel:** Der gebundene Befehl wird durch `travelCommands(validierte Option)` ersetzt. Seq und `needs` aus dem Plan bleiben erhalten. So bleiben Ziel, Tor, Eintritt und Stealth die Auswahl des Spielers. Der Planner bestimmt nur Zusatzhandlungen, Reihenfolge und Bedingungen.
3. **Duplikat:** Eine ungebundene GO zum selben Ziel oder eine weitere `journey.continue` wird abgelehnt. Eine weitere GO zu einem **anderen** Ziel bleibt zulässig (normale Mehretappe).
   - Ist Stealth gewählt, gilt die bestehende Regel „eine Etappe pro Stealth-Bewegung“ (`planner.js:699`). Weil der Host `manner` erst nach der Prüfung anhängt, prüft er diese Regel selbst noch einmal.
   - Widerspruch oder Ersatz („doch nicht dorthin, lieber …“) bleibt `decision:"conflict"`, ohne Buchung.
4. **Prompt:** Nach dem Muster der Handelszeile kommt ein Satz dazu: „Bind this travel step as {"type":"go","to":"<id>"}; how he goes (gate, entry, stealth) is the host's.“ Keine weiteren Regeln.

### UI-R2 – Gemeinsame Zielvalidierung: bestätigt

- **Tor:** `#go` im Prototyp sucht `travelChoice({to})` und dann `{to, gate:true}`, aber nie `enter:true`. Am Tor wird `#go <Dungeon>` deshalb abgelehnt. Grund: Die Eintreten-Option hat `enter:true`, und `add()` überspringt den eigenen Standort.
- **Fortsetzung:** Die echte Fortsetzung (`journey.continue`) hat keine Ziel-ID.
- **Unerkundete Abschnitte:** `{new:'on'|'down'}` ist keine ID.
- **Lösung:**
  - `#go <id>` wählt die eine nicht gesperrte Option mit diesem `to`, gleich welcher Art (Weg, Tor, Eintritt). Gibt es mehrere, entscheidet die Lage: außen das Tor, am Tor das Eintreten.
  - Fortsetzung und unerkundete Abschnitte bleiben Buttons oder Freitext. Kein `#continue`, kein `#go on`, kein zweiter GO-Handler.
  - `knownRoutes` (.270) wird durch die gemeinsame Zielmenge ersetzt (Entscheidung 4).

### UI-R3 – Dungeon-Rückwege: bestätigt (teilweise mit anderer Folgerung)

**Bestätigt.**
- Die Zeilen „Zurück zum Weg“ und „Weiter nach <Reiseziel>“ (`travel_options.js:81–85`) entstehen **vor** der Einschränkung für Dungeoninnenräume. Nur die Intents sind geschützt (`:89`).
- Probe: User20 M48 (`l1_s4`) mit gesetztem `scene.approaching` bietet „Weiter nach Alderwatch“ an.

**Andere Folgerung.** Das ist **kein Teleport**.
- Der GO-Handler führt eine GO von innen zu einem fernen Ort über die bekannten Räume hinaus. Beleg: User20 M49, seq2 von s3 zur Guild hall, autorisiert mit `stop` in s2.
- Die eigentliche Schwäche liegt woanders: Der Prototyp ist hier mit sich selbst uneinheitlich. Und jede solche kombinierte GO, die an einem Fallenhalt endet, erzeugt auf .270 den Defekt User20 R3.

**Mehrere Räume in einem Zug** sind heute möglich: „Zum Ausgang“ führt über alle bekannten, offenen Abschnitte (Probe A im User20-Gegenreview). Es gibt keine Pflicht zu einem Zug pro Raum.

**Lösung:**
- Die Optionen entstehen **nach** der Lagebestimmung.
- Innen werden angeboten: bekannte Ausgänge, „Zum Ausgang“, nächster oder unterer Abschnitt nach der Abschnittsregel.
- Optional und **gesondert zu entscheiden** (§5, offene Frage 1): eine Option „Hinaus und weiter nach X“ für Reise- und Intent-Ziele. Bedingung ist ein bekannter, offener Weg zum Tor (`wayBetween` ohne Blocker und ohne Gefahrrückfrage). Halt, Zeit, PULSE und Ankunft entscheidet der unveränderte GO-Handler.

### UI-R4 – Stealth: bestätigt

- Der Prototyp erzeugt `manner:{kind:'stealth'}` ohne `scope`. Der Planner-Vertrag verlangt `scope:"action"|"destination"` (`planner.js:86`, `:557–564`).
- Ohne `scope` behandelt der Handler die Bewegung wie `action` (`commands.js:592`, `world.js:566`, `:2378`, `:2619`).
- Für eine Überlandreise ist das der falsche Fall: `destination` heißt dort, normal zu reisen und erst am Ziel zu schleichen.
- **Lösung:** Der Host setzt `scope` aus der Art der Option, ohne neue Mechanik:
  - Ausgänge im Dungeon und Wege im selben Ort: `action` („leise gehen“);
  - Reise zu einem anderen Ort: `destination` („leise ankommen“).
- **Weiter gilt:** Stealth nur außerhalb des Kampfes und nur bei einer einzelnen Etappe. Bei `journey.continue` gibt es Stealth nur mit `scope`, wie der Planner es kennt.

### UI-R5 – Abnahmetiefe: bestätigt

Die drei Gleichheitsproben (`tests/ui01/travel_ui01.test.js`) vergleichen das Ergebnis von `prepareGenerationAsync`, also Befehle, Ereignisse vor der Erzählung und PULSE. Nicht geprüft sind Extraktion, Ankunft, Zeit, gebuchter Zustand, Reload und ST-Revisionen. Die Matrix in §4 schließt das mit den Ebenen Z (voller Zug) und H (Host).

### UI-R6 – Zugkarte (späteres Paket): bestätigt

- **Ablehnung:** In User20 M50 ist die Ablehnung `type:"expected"`, `rule:"arrival_evidence"`, dazu `cmd.expired` für die Abgabe. Der Prototyp sucht nur abgelehnte `arrive`-Einträge (`turncard.js:34`).
- **Unterbrechung nicht sichtbar:** Die Karte zeigt Ort und +1 h 35 min, aber weder „Guild hall nicht erreicht (Halt in part 2)“ noch „Auftrag nicht abgegeben“. Eine teilweise gelungene Bewegung mit Halt erkennt sie nicht als unterbrochene Reise.
- **Kosten:** Jeder Neuaufbau faltet den Chat zweimal pro Antwort (6–128 ms für die letzten 12 Antworten).
- **Für UI-2:**
  - Bewegung aus `auth.gos` lesen, ebenso Halt, nicht erreichte Ziele und verfallene Konditionale. Daraus wird Klartext.
  - Wirkung zeigen, nicht die Chance.
  - Fold-Cache pro Revision.
  - Keine Karte ohne Änderung (Entscheidung 5).

## 3. Abgrenzung UI-1

**In UI-1:**
- Zielquelle `travelOptions`, rein lesend, mit den Korrekturen UI-R2, UI-R3 und UI-R4.
- Typisierte GO-Auswahl in `action_input` mit Entwurf, bewusstem Senden und Standard `hud_roleplay`; `hud_free` mit UI-R1.
- `#go <id>` über dieselbe Menge.
- Panel „Wege & Ziele“ im bestehenden Composer, ohne Tab-Hub, mit den nötigen Bausteinen aus Entscheidung 2.
- **User20 R1:**
  - Außerhalb des Kampfes gibt es statt „Weitere Aktionen / Ziele“ einen eigenen, klar benannten Bereich „Kampf beginnen“. Er erscheint nur bei anwesenden Feinden oder einem gewählten Ziel.
  - Er nutzt den bestehenden Kampfcomposer. Eine Zielwahl markiert nur, angreifen tut erst der gesendete Entwurf.
  - „Gegenstände“ bleiben getrennt.

**Nicht in UI-1:** Tab-Hub, Statusleiste, Charakterblatt, Inventar-, Auftrags- und Anwesende-Panes, Zugkarte (UI-2), Hintergrund (UI-4), vollständiges Restyle (UI-D), Layout B.

**Bekannte Produktdefekte auf .270**, nicht Teil von UI-1 und nicht ungefragt zu beheben:

| Defekt | Quelle | Wirkung auf UI-1-Abnahme |
|---|---|---|
| User20 R3a: widersprüchliche Narrator-Anweisungen bei Halt (`commands.js:889`, `:336` ohne Blick auf `go.stop`) | User20-Gegenreview §2.1 | Fälle mit Fallenhalt werden mit „bekannter Defekt“ markiert, nicht als UI-Fehler |
| User20 R3b: Reiseminuten über den Halt hinaus gebucht (`viaStop`, `pendingRoadTime`) | §2.2 | ebenso |
| User20 R3c: Falle eines anderen Orts kopiert (`world.js:1863`) | §2.3 | ebenso |
| Party-Einladeliste zeigt unbenannte Anwesende als „null“ (`ui_party.js`) | UI-01-Bericht §1 | betrifft UI-1 nicht; im Prototyp behoben, eigener Mini-Fix bei Freigabe |
| Handel wählt den Gefährten statt des Händlers vor | UI-01-Bericht §1 | betrifft UI-1 nicht |

## 4. Abnahmematrix UI-1

Ebenen der Prüfung:
- **P:** `prepareGenerationAsync` offline mit Planner-Mock. Prüft Befehle, Ereignisse vor der Erzählung, PULSE und Narrator-Anweisungen.
- **Z:** voller Zug offline. Synthetische oder archivierte Narration und Extraktion, dann Fold, Ankunft, Zeit, Ressourcen, Aufträge. Anschließend Reload (Chat als JSON serialisieren, neu einlesen, neu falten, Gleichheit prüfen).
- **H:** isoliertes ST 1.19.x mit Mock-Provider im Browser.

Gleichheit heißt: `#go`, typisierte Auswahl und geplanter Freitext ergeben dieselben mechanischen Ereignisse, abgesehen von Eingabezitaten. In `hud_roleplay` gibt es keinen Planner-Aufruf. In keinem Fall gibt es eine zusätzliche Pflicht-Modellanfrage.

| # | Fall | Ebene | Erwartung | Prototyp heute |
|---|---|---|---|---|
| 1 | Stadt: Ort derselben Siedlung | P, Z | gleiche Ereignisse, Ankunft und Zeit (go_min_same_settlement) | P bestanden (s01), Z offen |
| 2 | Überland: Siedlung desselben Reichs | P, Z | gleicher PULSE-Wurf, Reiseabschnitt, Ankunft nur bei Bestätigung | offen |
| 3 | Rückreise zum Ausgangsort | P, Z | wie 2, Rückweg ohne Sonderregel | offen |
| 4 | nur berichteter Ort | P, Z | wählbar, Tag „gehört“; widerlegt: nicht angeboten | P (Optionen) bestanden, Z offen |
| 5 | PULSE-Fenster offen und geschlossen | P, Z | identisch zwischen den drei Wegen; Auswahl würfelt nicht neu | P geschlossen bestanden, offen offen |
| 6 | Reiseunterbrechung (Halt) | P, Z | Halt am Ort der Antwort (G2); Fortsetzung danach | P bestanden (s05), Z offen |
| 7 | Fortsetzung (`journey.continue`) | P, Z, H | Button „Weiter“ = Freitext „ich reise weiter“ | offen |
| 8 | Abstecher und Rückkehr zum Weg | P, Z | „Zurück zum Weg“ nur außerhalb des Dungeons; approaching bleibt | offen |
| 9 | Dungeontor von außen | P, Z | endet am Tor (`gateFirst`), kein Eintritt | P bestanden |
| 10 | Eintreten am Tor, Gebühr, Siegel, gesperrte Passage | P, Z | bestehende Torprüfung; Gebühr bleibt offene Entscheidung; gesperrt: deaktiviert mit Grund | offen |
| 11 | unerkundeter Abschnitt (weiter, hinab) | P, Z | nur nach der Abschnittsregel; versiegelt: deaktiviert | Optionen bestanden, P/Z offen |
| 12 | vollständiger bekannter Rückweg ohne Fallenhalt | P, Z | „Zum Ausgang“ über alle Abschnitte in einem Zug | offen |
| 13 | vollständiger Rückweg mit Fallenhalt (User20) | P, Z | Halt im Fallenraum, Prüfung der Engine; **bekannter Defekt R3 a/b/c markiert** | P bestanden (Gegenprobe A), Z zeigt Defekt |
| 14 | Questabgabe nur nach bestätigter Ankunft | Z | `hud_free` „zur Halle und abgeben“: Konditional; Auszahlung nur bei Ankunft | offen |
| 15 | Party folgt oder wartet | P, Z | Folgende reisen mit, Wartende bleiben; keine Zustimmung durch Klick | offen |
| 16 | Stealth `action` und `destination` | P, Z | `scope` nach Optionsart; nur eine Etappe; nicht im Kampf | offen (UI-R4) |
| 17 | `hud_free` mit Zusatzhandlung | P, Z | Rückübernahme des Host-Befehls; Zusatz geplant | **scheitert heute** (UI-R1) |
| 18 | `hud_free` mit Bedingung („nur wenn …“) | P | `needs` bleibt; Reise erst nach Bedingung | offen |
| 19 | `hud_free` widersprüchlich („doch nicht dorthin“) | P | conflict, nichts gebucht | offen |
| 20 | `hud_free` mit Doppel-GO zum selben Ziel | P | abgelehnt | **heute angenommen** (UI-R1) |
| 21 | `#go` für jede zulässige ID, auch Tor und Eintritt | P | dieselbe Option wie der Button; unzulässig: abgelehnt ohne Zug | Tor bestanden, Eintritt **scheitert** (UI-R2) |
| 22 | Dungeon innen: keine fernen Ziele ohne Entscheidung | Optionen | keine „Weiter nach X“ vor der Lagebestimmung | **heute angeboten** (UI-R3) |
| 23 | User20 R1 „Kampf beginnen“ | H | eigener Bereich, Zielwahl greift nicht an, Entwurf und Senden greift an | offen |
| 24 | Vorschau und Abbruch | H | keine Ereignisse, kein Aufruf | bestanden (Screenshot-Läufe) |
| 25 | veraltete Auswahl | P, H | abgelehnt mit Hinweis, kein Aufruf | P bestanden |
| 26 | Doppelsenden | H | einmal gebucht | offen |
| 27 | ST-Revisionen: Swipe, Edit, Regenerate | H | Auswahl folgt der Revision; keine Doppelbuchung | offen (313/313 gilt für .270 ohne UI-1) |
| 28 | Reload und Chatwechsel | H | Entwurf verworfen oder sauber wiederhergestellt; Zustand gleich | offen |
| 29 | Gesamtsuite, historische und moderne Replays | – | keine unbegründete Abweichung | Suite und Replays für den Prototyp bestanden |

Für 13 und 14 nutzen Z-Proben die archivierten User20-Antworten bzw. synthetische Extraktionen. Natürliche Modellproben gibt es nur nach gesonderter Freigabe.

## 5. Offene Fragen (am 29.11.2026 entschieden: D8, D10, D11)

Die folgenden Fragen sind der Stand vor der Entscheidung und bleiben als Beleg stehen. Ergebnis: Frage 1 → D10 (bereits mit UI-1, zusammen mit R3), Frage 2 → D11 (ein Schalter mit automatischem `scope`), Frage 3 → D8 (ein Build).

1. **Kombinierter Rückweg aus dem Dungeon** („Hinaus und weiter nach X“ in einem Zug):
   - in UI-1 anbieten und den bekannten Defekt R3 bei Fallenhalt in Kauf nehmen;
   - oder erst nach dem R3-Enginepaket anbieten;
   - in UI-1 bleibt dann „Zum Ausgang“ und danach die Wahl des Ziels.

   Meine Empfehlung: erst nach dem R3-Paket, oder beide zusammen freigeben.
2. **Beschriftung von Stealth:** „leise gehen“ (Weg im Dungeon oder Ort) und „leise ankommen“ (Reise), oder ein gemeinsamer Schalter mit automatischem `scope`.
3. **Reihenfolge R3-Enginepaket und UI-1:** getrennt, wie GPT festhält. Gemeinsame Freigabe nur, wenn Frage 1 das so will.
