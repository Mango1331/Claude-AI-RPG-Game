# 13 · Integration .303: Kampfregie im Produkt

[← Übersicht](README.md)

**Stand:** 17.12.2026 · Umsetzung des [Fachplans 12](12_FACHPLAN_IMPLEMENTIERUNG.md), Etappen KI-0 bis KI-5.
**Produkt:** A0 .303, `experiment/211-openrouter-helper-single-runner` @ `91cd56d1` (Engine `4.3.0-c.6.6.303`; Code-Endstand `996833b8`, danach nur die Replay-Annahme nach N3 a), aufbauend auf .302 `8a79798b`.
**Auftrag:** Umsetzungsauftrag „Adaptive Kampfarchitektur“ vom 17.12.2026 mit sechs GPT-Korrekturen und den Nutzerentscheidungen N1 (Kanon), N2 a (`adaptive` ab KI-5 Standard) und N3 a (gezielte Annahme der Replay-Abweichungen, §5.1).
**Build-Dokument mit den ST-Einstellungen für den persönlichen Test:** [BUILD_303_KAMPFREGIE.md](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/211-openrouter-helper-single-runner/avereth-engine/docs/BUILD_303_KAMPFREGIE.md).

Keine Modellaufrufe, keine Anbieterkosten, keine neue Grundlagenforschung, keine Reparatur unabhängiger Altfehler. Alle Sandbox-Läufe mit Mock-Antworten in der markierten Sandbox (ST 1.19.1). Statusmarken: vollständig geprüft · teilweise geprüft · zurückgestellt · offen.

---

## 0. Kurzfassung

- Der Kandidat `9b011d93` ist als Ganzes übernommen, mit den Anpassungen P1–P8 aus [12 §2.2](12_FACHPLAN_IMPLEMENTIERUNG.md#22-produktanpassungen-gegenüber-dem-kandidaten) und den sechs GPT-Korrekturen (§2). Standard ist ab .303 **`adaptive`**; der Rückfall auf `narrated` ist eine Zeile mit neuer Revision und erreicht auch gespeicherte Einstellungen.
- Kanon und Register: Absatz „Kampfregie“ in [02 §5](../../02_DESIGN_KANON.md#5-kampf-und-progression) mit dem N1-Text, Entscheidungen ENT-499–502.
- **Abnahme:** `test:release` einmal am Abschlussstand, danach drei veraltete Ereigniserwartungen nachgezogen (§4.1); `smoke:st:isolated` und die Modi `kampfregie,kommentar` einmal am Endstand (§4.2). Keine neuen Fehlschläge gegenüber der Basis .302.
- **Replay:** 186 neue offene Batch-Fälle und 24 geänderte Modern-Einträge, alle in den drei erwarteten Klassen (Kampferinnerung E16, Kampfzeit E22, abgelehnte Erzählzeit im Kampfzug). Am Endstand fingerabdruckgleich mit KI-1. **N3 a umgesetzt** (`91cd56d1`): Die 186 Batch-Fälle sind mit Fingerabdruck angenommen. Die 24 Modern-Einträge waren schon an der Basis offen und bleiben offen (§5.1).
- **Befunde** (§6): Nach einem Anbieterfehler des Kommentars greift die bestehende Anfragesperre „Remoteabschluss unbekannt“ (ein Klick gibt frei, die Runde bleibt gebucht). ST bietet auf Systempanels kein Swipe an. Interne Modi sind in ST nicht erreichbar. Nach einem Chatwechsel während des Kommentars fehlt im Ursprungschat das Panel der Runde; die Runde selbst ist gebucht und wird weitergegeben.
- Erzählqualität, Tempo mit echtem Modell und Spielgefühl bleiben **offen** für KI-6 (persönlicher Test).

## 1. Umsetzung je Etappe

| Etappe | Commit | Inhalt | Gate | Status |
|---|---|---|---|---|
| KI-0 | – | Basis .302 gemessen: Nachbarauswahl 457 Tests (7 bekannte Fehlschläge), `test:replay` (10 bekannte Fehlschläge), Batch 247 offen, Modern 241 offen | Ausgangswerte | vollständig geprüft |
| KI-1 | `70e198d1` Merge, `178dc4d3` | Kandidat übernommen; P1 Spielermodi, P2 Normalisierung mit Revision, P4 „Runde erzählen“ außer in `narrated`, P5 Produktkommentare; GPT-Korrekturen 1–6 (§2) | Nachbarauswahl wie Basis; Replay klassifiziert | vollständig geprüft |
| KI-2 | `9e822efa` | Schutzfälle T2, T5, T7, T10, T11; Eröffnungsbasis Z-K10 (wer verletzt einsteigt, überschreitet keine Schwelle, unter der er schon war) | `kampfregie` 1–4 grün (48), Nachbarn wie Basis | vollständig geprüft |
| KI-3 | `3b5503d6` | P6 Sandbox-Modi `kampfregie` und `kommentar` in `smoke:st:isolated`; P7 `campaign_current` mit HUD-Runden in `adaptive` | Modi und Kampagnentest grün | vollständig geprüft (Endlauf §4.2) |
| KI-4 | Dokumentation | Kanon nach N1, ENT-499–502 | `register.py` fehlerfrei | vollständig geprüft |
| KI-5 | `5669ce9f`, `996833b8` | P3 Standard `adaptive` (Revision 2), Build .303, P8 Build-Dokument; drei Ereigniserwartungen an E22 angepasst | gezielte Tests 65/65; Abschlussabnahme §4 | vollständig geprüft |
| N3 a | `91cd56d1` | 186 Batch-Fälle mit Fingerabdruck in `accepted.json`; `modern_accepted.json` unverändert | offline: 186 angenommen, 247 offen wie an der Basis, 0 stale | vollständig geprüft (§5.1) |
| KI-6 | – | persönlicher Test des Nutzers ([12 §7.5](12_FACHPLAN_IMPLEMENTIERUNG.md#75-natürliche-spielprobe-ki-6)) | – | offen |

**Umfang gegenüber .302:** 37 Dateien, +3154/−60; davon `src/` und `index.js` 16 Dateien, +1029/−42.

## 2. GPT-Korrekturen

| # | Korrektur | Umsetzung | Nachweis | Status |
|---|---|---|---|---|
| 1 | Eigener Fail-soft-Timeout für Kampfkommentare | `COMMENT_TIMEOUT_MS = 15000` (`combat_director.js`). `commentRound` wartet per `Promise.race` höchstens so lange; dann steht die Quittung allein, der Record hält `comment: { error: 'timeout', ms, call }`. Die Anfrage wird nicht abgebrochen (ein Abbruch erzeugte einen unbekannten Remoteabschluss); ihre späte Antwort wird verworfen. | `kampfregie4` (Timeout); ST `failSoftTimeout` (Antwort 18,6 s nach dem Klick: 2,5 s Buchung + 15 s), `failSoftTimeoutLateDropped` (späte Antwort nach 22,4 s verworfen), `failSoftTimeoutNextRound` | vollständig geprüft |
| 2 | Identische Buchungen bei identischen UI-Handlungen in allen drei Modi | Die Regie liest nur gebuchte Daten und läuft nach der Auflösung; der Modus wählt nur die Darstellung. | `kampfregie4`: derselbe HUD-Kampf bucht in `narrated`, `adaptive` und `mechanical` dasselbe; T7 Moduswechsel mitten im Kampf | vollständig geprüft |
| 3 | Doppelbuchungsschutz auch bei verbrauchter oder verkaufter Beute | `combat_local.grants` hält einen Schnappschuss der Gabe (`grantSnapshot`: `{id, name, qty, kind, use, holder}`). `untoldGrants` → `engineGrants(s, untold)` kennt auch Gaben, die nicht mehr im Bestand sind (`gone`); die Firewall lehnt ihre Wiederholung mit `engine_booked` ab („used up or handed on since“). | `kampfregie4`: verbraucht, teilweise weitergegeben oder verkauft, kein zweiter Stapel; `kampfregie2` CS-08; ST `mechanical` mit Schnappschussnamen | vollständig geprüft |
| 4 | Vollständige mechanische Speicherung von der verdichteten `combat_since`-Übergabe unterscheiden; Tokenlimit beibehalten | Ereignisse und `combat_local` jeder Runde bleiben vollständig im Record; `combat_since` ist nur die Übergabe an den nächsten erzählten Zug, Kappe unverändert 420 Tokens (`SINCE_CAP`). | `kampfregie4`: Zustand und Records halten jede Buchung, `combat_since` bleibt unter der Kappe; `kampfregie2` mehrere Kampfenden | vollständig geprüft |
| 5 | Rückfall auf `narrated` auch bei bestehenden Einstellungen | `COMBAT_DEFAULT = { mode, rev }` (`settings.js`); `migrateSettings` setzt eine unter anderer Revision gespeicherte Wahl einmal auf den Standard. Rückfall: `{ mode: 'narrated', rev: 3 }`. | `kampfregie4` T11 (generisch gegen `COMBAT_DEFAULT`) | vollständig geprüft |
| 6 | Keine vorsorglichen Platzhalter für Ausrüstungseffekte | `marks` und `marksOf` des Kandidaten entfernt; ein Schrittfeld außerhalb der Engine-eigenen ist keine Eingabe der Regie. | `kampfregie2`: fremdes Schrittfeld ohne Wendepunkt, ohne Anzeige, ohne Übergabe | vollständig geprüft |

## 3. Schutzfälle T1–T13

| # | Fall | Nachweis | Status |
|---|---|---|---|
| T1 | `narrated`-Gleichheit | Replay ohne Einstellungen = `narrated`: alle Abweichungen in den Klassen E16/E22 (§5) | vollständig geprüft |
| T2 | Gildenjagd bis zur Auszahlung | `kampfregie4` T2: Siegel, Abgabe am Schalter, Auszahlung einmal in `adaptive` und `mechanical` | vollständig geprüft |
| T3 | Edit | ST `kampfregie`: Edit der gebuchten HUD-Eingabe nimmt den Produktpfad (`avereth_protected_edit`, Eingabe ungespielt, Record bleibt, kein Aufruf); Wiederherstellung = Zustand vorher; Löschen ohne Rest. ST `kommentar`: Edit des Kommentarpanels ändert nur die Anzeige | vollständig geprüft |
| T4 | Chatwechsel während des Kommentars | ST `kommentar`: im anderen Chat nichts; im Ursprungschat Runde gebucht, nächste Antwort erzählt sie (`combat_since`); Panel fehlt (§6 B4) | vollständig geprüft |
| T5 | Save und Reload zwischen unerzählten Runden | `kampfregie4` T5; ST Reload in beiden Modi | vollständig geprüft |
| T6 | Regenerate, Swipe, Continue | ST: Regenerate holt neues Panel und neuen Kommentar ohne Buchung; Continue fragt nichts; Swipe bietet ST auf dem Systempanel nicht an (§6 B2) | vollständig geprüft |
| T7 | Moduswechsel mitten im Kampf | `kampfregie4` T7 | vollständig geprüft |
| T8 | Beute nach lokalem Ende | `kampfregie2` CS-08 mit Gegenprobe, `kampfregie4`, ST `mechanical` | vollständig geprüft |
| T9 | Kampfzeit | `kampfregie2`, `kampfregie3` (Kampfzug, unerzähltes Ende, Handlung danach) | vollständig geprüft |
| T10 | bekannter Gegner | `kampfregie4` T10: Personenkarte im erzählten Zug wie in `narrated` | vollständig geprüft (Node) |
| T11 | Einstellungsnormalisierung | `kampfregie4` T11 | vollständig geprüft |
| T12 | Fail-soft | ST `kommentar`: leer, Fehler, Zeitüberschreitung; `kampfregie3`, `kampfregie4` | vollständig geprüft |
| T13 | `campaign_current` | Node: HUD-Runden in `adaptive` mit Kommentar, Kampfzeit einmal, `combat_since` ohne Kommentar; ST Standardkampagne (§4.2) | vollständig geprüft |

## 4. Abschlussabnahme

### 4.1 `npm run test:release`

- **Lauf** an `5669ce9f`, 605 Dateien, 391,9 s: Node 5110/5135, 25 Fehlschläge, kein Abbruch, kein Skip, kein TODO; Batch und Modern mit offenen Fällen (§5).
- **Abgleich mit der Basis** (Testname und Fehlerstelle; dieselben Dateien an `8a79798b` gezielt nachgeprüft): 22 der 25 schlagen an .302 identisch fehl (Reise-, PULSE-, Schalter-, Dungeon- und Kontextfälle sowie die historischen Referenzen K1-07, A2 und „four quick runs“). Sie bleiben unberührt.
- **Drei neu:** `r277_ui` UI-09, `action_input` A09, `user10_phase208`. Alle drei legen die exakte Ereignisliste eines Kampfzugs fest; neu ist allein das beschlossene Ereignis `time.advanced` (`why: 'combat'`) am Kampfende (E22, ENT-501, auch beim Tod). Die Erwartungen nennen es jetzt genau (`996833b8`); die drei Dateien danach 42/42. Keine Assertion gelockert.
- **Korrektur zu KI-0:** Das Testprofil druckt nur die ersten fünf Fehlschläge einer Phase. An der Basis hatte `test:replay` 10 Fehlschläge (419/429), nicht 5; KI-1 ebenso. Die vollständigen Listen stammen hier aus demselben Reporter mit derselben Dateiauswahl.
- **Status:** vollständig geprüft; keine neuen Fehlschläge gegenüber der Basis.

### 4.2 SillyTavern-Sandbox

Beide Läufe an `996833b8` (sauber), ST 1.19.1 in der markierten Sandbox, Mockprovider, keine persönlichen Daten:

| Lauf | Ergebnis | Dauer | Status |
|---|---|---|---|
| `npm run smoke:st:isolated` (`campaign_current`: Start, Gilde, Party, Reise, Kampf, Speichern, Neuladen, Fortsetzung, Swipe, Regenerate, Edit) | OK 77/77 | 2 min 21 s | vollständig geprüft |
| `npm run smoke:st:isolated -- --mode kampfregie,kommentar` | `kampfregie` OK 35/35, `kommentar` OK 26/26 | 5 min 39 s | vollständig geprüft |

- **`kampfregie`:** `adaptive` (lokale Runde mit Quittung, Reload, Regenerate, Continue, erzählte Fortsetzung mit `combat_since`, erzähltes Ende einmal mit gebuchter Kampfzeit), Wunsch „Runde erzählen“, `mechanical` bis zum Ende mit Beuteschnappschuss und CS-08, Edit und Löschen einer gebuchten Runde (T3), `narrated` als Produktpfad.
- **`kommentar`:** ein Kommentaraufruf ohne Erzähler und Extractor, Prosa über der Quittung, Kommentar neben dem Film, Reload, Regenerate, Edit des Panels nur Anzeige, erzähltes Ende ohne Kommentar im Kontext; fail-soft leer, Fehler mit Anfragesperre und Freigabe (B1), Zeitüberschreitung mit verworfener später Antwort und freier nächster Runde; Chatwechsel (T4); `adaptive` am Boss.
- **Probenkorrekturen vor dem Endlauf** (keine Produktänderung): Der Kommentar-Fehlerfall prüft die Anfragesperre und ihre Freigabe (B1). Die Edit-Prüfung erwartet, dass der Fold die geänderte Eingabe als genau einen Fehler meldet und davor endet (B5).
- Erzählqualität, echte Modellzeiten und persönliche ST-Profile sind damit nicht geprüft: offen für KI-6.

## 5. Replay-Abweichungen und Vorlage N3

Referenz ist weiterhin .292 (`2d6d393d`); `accepted.json` war bis N3 leer. Die Basis .302 hatte bereits 247 offene Batch-Fälle (233 zustandswirksam-mechanisch, 11 diagnostisch, 2 zustandswirksam-erzählerisch, 1 Protokoll) und 241 offene Modern-Fälle aus früheren Builds. Sie sind nicht Teil dieser Integration.

**Batch (2.235 Fälle):** .303 hat 433 offene Fälle. Davon sind 247 die der Basis mit unverändertem Fingerabdruck, **186 sind neu**: 184 zustandswirksam-mechanisch, 2 diagnostisch. Am Endstand sind alle 433 Fingerabdrücke gleich denen von KI-1; KI-2 bis KI-5 ändern das Replay nicht (ohne Einstellungen bleibt die Engine bei `narrated`).

| Klasse nach [12 §7.4](12_FACHPLAN_IMPLEMENTIERUNG.md#74-abschlussabnahme-ki-5) | Fälle | Inhalt |
|---|---|---|
| 1 + 2 · Kampferinnerung E16 und Kampfzeit E22 am Kampfende | 118 | Erinnerungstext nennt Kreaturname und Anzahl statt der Beschreibung; dazu `time.advanced` (`why: 'combat'`) |
| 2 · Kampfzeit E22 allein | 1 | `b17-rogue#213`, Kampfende ohne geänderten Erinnerungstext |
| 3 · abgelehnte Erzählzeit im Kampfzug | 65 | Erzählzeit → `delta.rejected` `time_authority`. Folgen des Uhrversatzes: Erinnerungsminute −2 bis −10 min (16 Fälle); `dungeon.booked` entfällt in 5 Fällen, weil die Dungeonbuchung der Uhr folgt (`b17-rogue#188`, `#214`, `#244`, `#258`, `#270`) |
| 3 · nur neuer Begründungstext | 2 (diagnostisch) | `b17-mage#30`, `#44`: `time_authority` lehnte schon vorher ab |

**Modern (298 Fälle):** weiter 241 offen und 15 akzeptiert. Gegenüber der Basis sind 24 Einträge geändert, am Endstand identisch mit KI-1. 12 Extraktor-Einträge ändern nur den Prompt (X-Zeile „keeps the fight's time … report no time for this turn“). 12 Erzähler-Einträge zeigen die Uhr +1 min, 6 davon zusätzlich den neuen Kampferinnerungstext (`output`/`world`).

**Bewertung:** Jede Abweichung fällt in eine der drei erwarteten Klassen; keine andere Abweichung. Die fünf entfallenen `dungeon.booked` sind Folge der Uhr (Klasse 2/3), keine verlorene Buchung der Kampfregie.

**Vorlage N3 (Nutzerentscheidung):** Sollen die 186 neuen Batch-Fälle und die 24 Modern-Einträge der Kampfregie mit ihren Fingerabdrücken als akzeptiert eingetragen werden?
- **a)** Ja, nur diese (Kategorie `mechanical`, Grund E16/E22). Die 247 bzw. 241 vorbestehenden offenen Fälle bleiben unverändert offen. **Empfehlung.**
- **b)** Vollständiger `--rebase` auf .303. Das verlangt auch die Abnahme der vorbestehenden Fälle aus .293–.302 und wäre ein eigener Auftrag.
- **c)** Nichts eintragen; die Abweichungen bleiben dokumentiert offen.

### 5.1 Entscheidung N3 a und Umsetzung

**Entscheidung des Nutzers (17.12.2026):** Option a. Die 186 neuen Batch-Abweichungen der Kampfregie werden gezielt angenommen. Bei den 24 Modern-Einträgen darf keine vorbestehende offene Abweichung mitfreigegeben werden. Kein vollständiger Rebase, keine weitere Vollsuite. Im Register als ENT-503.

**Batch:** `tests/replay/reference/accepted.json` @ `91cd56d1`. Status: vollständig geprüft.

| Ursache | Fälle | Kategorie | Inhalt |
|---|---|---|---|
| `KR303-END-E16E22` | 118 | `mechanical` | Kampfende: neuer Erinnerungstext (E16) und Kampfzeit (E22), dazu nur die Uhrfolge |
| `KR303-END-E22` | 1 | `mechanical` | `b17-rogue#213`: Kampfzeit am Kampfende ohne neuen Erinnerungstext |
| `KR303-AUTH-E22` | 65 | `mechanical` | Erzählzeit im Kampfzug abgelehnt. Folgen nur aus dem Uhrversatz: Uhr und Minutenfelder in Erinnerung, `thread.set`, `fact.asserted`, `entity.updated`. In 5 Fällen entfällt `dungeon.booked` mit der Uhr (`b17-rogue#188`, `#214`, `#244`, `#258`, `#270`) |
| `KR303-REASON-E22` | 2 | `protocol` | `b17-mage#30`, `#44`: nur der Begründungstext der Ablehnung, Zustand gleich |

- **Fingerabdruck:** Jeder Eintrag trägt den exakten Fingerabdruck seiner Ausgabe am Stand `5669ce9f`. Bis `996833b8` ist das Replay identisch, ebenso seit KI-1. Eine andere Ausgabe oder ein nicht mehr abweichender Fall lässt die Prüfung scheitern.
- **Einzelprüfung vor dem Eintrag:**
  - Alle 186 Fälle waren an der Basis .302 (`8a79798b`) referenzgleich. Je Fall wurden Ereignisse und Felder gegen den Basisstand verglichen.
  - Als Abweichung kommen nur vor: der Kampferinnerungstext, die Kampfzeit, die abgelehnte Erzählzeit und deren Uhrfolge in Minutenfeldern.
  - Die zunächst gemeldeten 24 Inhaltsabweichungen in `thread.set`, `fact.asserted` und `entity.updated` betreffen nur `since.minute`, `updated.minute` und `left.minute`.
  - Bei `b17-mage#44` ändert sich nur der Begründungstext der ersten von zwei Ablehnungen.
- **Verifikation** offline gegen das gespeicherte Endstand-Ergebnis:
  - 2.235 Fälle verglichen, 433 abweichend: **186 angenommen, 247 offen, 0 stale**.
  - Die 247 offenen Fälle stimmen in Kennung und Fingerabdruck mit der Basis .302 überein: 233 zustandswirksam-mechanisch, 11 diagnostisch, 2 zustandswirksam-erzählerisch, 1 Protokoll.
  - `npm run replay:check` meldet sie weiter als offen; das entspricht dem Stand der Basis.
- **Referenz:** Kein `--rebase`; die Referenz bleibt .292 (`2d6d393d`).
- **Test A2:** Der Test A2 in `fold_integrity` liest aus `accepted.json` nur `b19-mage#13`, und dieser Fall ist nicht eingetragen.

**Modern:** `modern_accepted.json` bleibt unverändert. Status: vollständig geprüft.
- Die Kampfregie ändert 24 Einträge:
  - cypress-250: #64, #66–68
  - heron-250: #121–122
  - moss-242: #49–52, #68, #70, #72, #74–76
  - vale-242: #31–32, #36, #38–40
  - y-234: #39–40
- Alle 24 waren an der Basis .302 schon offen, mit Abweichungen aus früheren Builds.
- Ein Fingerabdruck am .303-Stand würde diese älteren Abweichungen mitfreigeben. Deshalb bleiben die 24 Einträge offen, und Modern steht weiter bei 241 offen und 15 akzeptiert.

## 6. Befunde aus der Integration

| # | Befund | Einordnung | Status |
|---|---|---|---|
| B1 | **Anfragesperre nach Kommentarfehler.** ST 1.19.1 reicht jeden Fehler eines Custom-Endpunkts als HTTP 200 mit Fehlerkörper weiter. Die Anfragesteuerung (.211) kann daran nicht erkennen, ob die Erzeugung beim Anbieter beendet ist, und sperrt die nächste Anfrage bis zu einer Freigabe („Remoteabschluss unbekannt – kein automatischer neuer Versuch“, Knopf „Abschluss prüfen / fortsetzen“ mit Rückfrage). | Bestehende Schutzregel für jeden Aufruf (Erzähler, Extractor, Planner), unverändert gelassen. Die Runde bleibt gebucht, die Quittung steht; ein Klick gibt frei (ST `failSoftErrorGate`, `failSoftErrorGateReleased`). Im Build-Dokument unter „Worauf achten“. | vollständig geprüft; Bewertung im persönlichen Test offen |
| B2 | **Swipe auf Systempanels.** ST bietet auf dem Systempanel einer lokalen Runde keinen Swipe an. | Kein Pfad, den der Spieler auslösen kann; Regenerate und Continue sind geprüft. | vollständig geprüft |
| B3 | **Interne Modi in ST.** Der Host liest Einstellungen über `migrateSettings`; `hybrid`, `hybrid_strict` und `commentary` fallen dort auf den Standard. | Gewollte Rückfallregel (P1/P2). Die Kommentarprobe läuft deshalb in `adaptive`. Die Engine kennt die internen Zeilen weiter für Tests und Replay. | vollständig geprüft |
| B4 | **Chatwechsel während des Kommentars.** Die Runde ist vor dem Kommentar im Ursprungschat gespeichert; ihr Panel wird nach dem Wechsel nicht mehr gepostet. | Kein Verlust: Buchung und Übergabe an den nächsten erzählten Zug bestehen (T4). Sichtbar fehlt nur die Quittung dieser Runde. | vollständig geprüft; als Restgrenze hingenommen |
| B5 | **Edit einer gebuchten HUD-Eingabe.** Der Produktpfad markiert die Eingabe (`avereth_protected_edit`), nimmt sie aus dem Fold (der Fold meldet genau diese Eingabe und endet davor) und sperrt das Senden, bis Text und Auswahl wiederhergestellt sind. | Verhalten von .302 für jede HUD-Eingabe; die Kampfregie ändert daran nichts. | vollständig geprüft |
| B6 | **Mock-Zählung.** Die „narrator“-Aufrufe eines erzählten Endes waren eine Erzählung und zwei Skill-Benennungen nach dem Stufenaufstieg. Die Proben zählen jetzt nur Erzählungen mit Engine-Block ohne Nachfrage (`story`). | Korrektur der Probe (P6), kein Produktbefund | vollständig geprüft |
| B7 | **Laufende späte Kommentaranfrage.** Nach dem Timeout läuft die Anfrage beim Anbieter weiter. Laut Code wartet die nächste Anfrage über die Sperre der Anfragesteuerung (ein Läufer je Anbieter), bis sie endet. | In der Sandbox nicht eigens gemessen: Die Probe gibt die gehaltene Antwort vor der nächsten Runde frei. | offen (persönlicher Test, Prüffrage 6) |

**Messwerte der Sandbox** (Mock-Antworten, keine Modellzeiten): Kommentarauftrag ≈ 566 Tokens (`maxTokens` 220, Temperatur 0,8) gegenüber ≈ 14.560 Tokens Erzählerkontext; eine lokale Runde ist 1–5 s nach dem Klick gebucht, der Film startet etwa 0,5–0,8 s danach und läuft, während der Kommentar gefragt wird (`commentBesideFilm`).

## 7. Schnittstellen zu Handel und Ausrüstung

- **V1, Formänderung für den Handel:** `combat_local.grants` hält seit .303 Schnappschüsse `{id, name, qty, kind, use, holder}` statt bloßer Objekt-IDs (GPT-Korrektur 3). Die Kampfzeit steht als Ereignis `time.advanced` (`why: 'combat'`) im Record. Der Handel liest seine lokalen Buchungen nach demselben Muster.
- **V2, V3, V5** haben je eine Stelle: `lastToldIndex`/`toldReply` (`turn_kind.js`), `combat_since` mit X-Zeile `ENGINE GRANTED … SINCE THE LAST REPLY`, `untoldOf` → `engineGrants(s, untold)`. Handelsfelder sind nicht vorab gebaut.
- **Damit ist das Gate der Handels-Stufe 1 erfüllt** ([12 §6.3](12_FACHPLAN_IMPLEMENTIERUNG.md#63-reihenfolge)): Der Doppelbuchungsschutz für lokale Buchungen steht im Produkt, auch für zwischenzeitlich verbrauchte oder verkaufte Ware.
- **Ausrüstung:** keine Felder, Effekte oder Markierungen vorab (GPT-Korrektur 6). Die Leserstellen `stepCore`, `commentRequest` und `fightLines` aus [12 §5.2](12_FACHPLAN_IMPLEMENTIERUNG.md#52-schrittfelder-im-record) bestehen; der Ausrüstungs-Fachplan legt fest, was sie lesen.

## 8. Offen und nächste Schritte

1. **KI-6:** persönlicher Test des Nutzers nach [12 §7.5](12_FACHPLAN_IMPLEMENTIERUNG.md#75-natürliche-spielprobe-ki-6) und dem Build-Dokument. Offen sind Erzählqualität, Tempo mit Featherless, Kommentarqualität, die Weltverluste an kommentierten Enden (R1) und B1/B7 im echten Spiel.
2. **N3:** erledigt, Option a umgesetzt (§5.1, ENT-503). Die 247 Batch- und 241 Modern-Fälle aus früheren Builds bleiben offen. Ein vollständiger `--rebase` wäre ein eigener Auftrag.
3. Handel und Ausrüstung bleiben getrennte Aufträge.
