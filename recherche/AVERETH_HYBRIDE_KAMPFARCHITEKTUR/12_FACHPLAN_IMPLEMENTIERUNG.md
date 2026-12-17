# 12 · Fachplan: Übernahme der adaptiven Kampfarchitektur

[← Übersicht](README.md)

**Stand:** 16.12.2026 · Fachplan. **Integriert am 17.12.2026 in .303** (KI-0 bis KI-5, mit den GPT-Korrekturen des Umsetzungsauftrags): [13 Integration .303](13_INTEGRATION_303.md). Abweichungen vom Plan sind dort und hier markiert („umgesetzt .303“).
**Ausgangsbuild:** A0 .302, `experiment/211-openrouter-helper-single-runner` @ `8a79798b` (Remote-HEAD am 16.12. geprüft).
**Integrationskandidat:** `experiment/combat-commentary` @ `9b011d93`: elf Commits direkt auf .302, 23 Dateien, +2412/−37.
**Grundlagen:**
- Kapitel 01–11 dieses Berichts mit allen GPT-Gegenreviews, zuletzt [11](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md)
- Ausrüstungsentscheidungen ENT-495–498 ([Ausrüstungsforschung 08](../AVERETH_AUSRUESTUNGSFORSCHUNG/08_GEGENREVIEW_UND_ENTSCHEIDUNGEN.md))
- [Handelsforschung](../AVERETH_HANDELSARCHITEKTUR/README.md) als Schnittstellenreferenz: [06 R6 und §9](../AVERETH_HANDELSARCHITEKTUR/06_ZIELEMPFEHLUNG.md#9--bezug-zum-gemeinsamen-fachplan-ent-498), [09 Stufe 1 und §7](../AVERETH_HANDELSARCHITEKTUR/09_STUFENPLAN.md#7--abstimmung-mit-anderen-vorhaben), [10 §6 GPT-Gegenreview](../AVERETH_HANDELSARCHITEKTUR/10_PRUEFUNG.md)
- [Abnahmestrategie](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) und [Spielstände vor der Beta](../../01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026)

**Rahmen:** keine neue Grundlagenforschung, keine Modellaufrufe, kein Produktcode. Nach dem GPT-Gegenreview dient der Plan unmittelbar als Grundlage des Implementierungsauftrags (§11).

Statusmarken wie im Bericht: vollständig geprüft · teilweise geprüft · zurückgestellt · offen.

---

## 0. Kurzfassung

- Die Integration übernimmt den Kandidaten `9b011d93` als Ganzes auf A0. Sie läuft in sieben Etappen **KI-0 bis KI-6**, jede mit Gate und Rückbau (§3).
- Spielerseitig gibt es drei Modi: **`adaptive`** (künftiger Standard), `narrated`, `mechanical`. `hybrid`, `hybrid_strict` und `commentary` bleiben interne Zeilen der Stimmentabelle für Tests und Replay (E21).
- **Die Engine entscheidet allein** über Schritte, Schaden, Tod, Beute, Zeit, Quests und Belohnungen. Welche Stimme eine Runde erhält, folgt nur aus gebuchten Daten. Der Kommentar bindet nichts und erreicht den Erzähler nicht.
- Alle Korrekturen aus Stufe 2 und Kampfforschung III gehen unverändert mit. §4 legt je Thema Regel, Mechanismus, Schutztest und Restgrenze fest.
- **Ausrüstung** (§5): eine feste Kampfschnittstelle aus gebuchten Schrittfeldern, einer Effektquelle über die Passivmechanik, einer Rundung und begrenzter Auslösung. Dieser Plan enthält keine Ausrüstungsmechanik.
- **Handel** (§6): Kampf und Handel teilen einen Vertrag für lokale Buchungen seit der letzten Erzählung. Die Kampfintegration bringt den Doppelbuchungsschutz ins Produkt und erfüllt damit das Gate der Handels-Stufe 1; der Handel schließt seine lokale Quittung daran an.
- **Abnahme** (§7): gezielte Tests je Etappe, **eine** Release-Abnahme mit `smoke:st:isolated` am Abschlussstand, danach eine kurze natürliche Spielprobe durch den Nutzer.
- **Nutzerentscheidungen** (§8): N1 Kanonregel mit drei Stimmen, N2 Zeitpunkt des Standards `adaptive`. Erst im Abnahmeschritt kommt N3 dazu, die Freigabe einer Replay-Referenzänderung.

## 1. Zielbild

### 1.1 Spielermodi

| Modus | Was der Spieler erlebt | Archiv: C/B/A · Aufrufe · Modellzeit je Kampf |
|---|---|---|
| **`adaptive`** | Momente mit Personen, bekannten Gesichtern, Begleitern und Bossen werden voll erzählt. Andere Wendepunkte und das Ende gewöhnlicher Monsterkämpfe erhalten einen kurzen Kommentar. Routinerunden zeigen nur Bühne und Quittung. | 30/42/21 · 98 · 33,9 s |
| `narrated` | jede Runde erzählt, wie in .302 | 93/0/0 · 174 · 74,3 s |
| `mechanical` | alles lokal außer Alarics Tod, Entwicklung und Weltantwort | 15/0/78 · 28 · 19,8 s |

Archivbasis: 93 Kampfeingaben in 50 Kämpfen ([10 §4.2](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#42-zahlen-über-das-archiv)). Die Modellzeit ist geschätzt und nicht natürlich validiert.

### 1.2 Drei Stimmen

| Stimme | Inhalt | Aufrufe | Autorität |
|---|---|---|---|
| **A** mechanisch | kompakte Quittung und Bühne | 0 | keine eigene; zeigt die Buchung der Engine |
| **B** Kommentar | 30–80 Wörter immersive Prosa über die gebuchten Fakten der Runde: keine Zahlen, keine Spielbegriffe, keine wörtliche Rede, nichts Erfundenes (`COMMENT_SYSTEM`; Verstöße markiert `flags` als Diagnose). Zweck `comment`, `temperature` 0,8, `maxTokens` 220, Kürzung ab 120 Wörtern an der Satzgrenze | 1 | **keine:** kein Planner, kein Extractor, kein Ereignis, keine Erinnerung. Der Text liegt nur in `combat_local.comment` und im Panel. |
| **C** Erzählung | Erzähler und Extractor wie heute, dazu `combat_since` | wie heute | Extractor unter Firewall, `engine_booked` und `time_authority` |

Der Kommentar nutzt denselben Aufrufweg wie Planner und Extractor (`v4Llm`). Welches Modell antwortet, bestimmt die Verbindung des Nutzers. Ein eigener Modellschalter ist nicht vorgesehen.

### 1.3 Stimmentabelle (verbindlich)

| Modus | always | social | beat | scope | none |
|---|---|---|---|---|---|
| **adaptive** | C | C | B | A | A |
| mechanical | C | A | A | A | A |
| intern: hybrid | C | C | C | A | A |
| intern: hybrid_strict | C | C | C | C | A |
| intern: commentary | C | B | B | B | B |

`narrated` steht nicht in der Tabelle. Dort ist jede Runde C, bevor die Tabelle gelesen wird.

**Wie die Tabelle gelesen wird:**
- Die stärkste Stimme der Runde gilt.
- `always`: Alarics Tod, Entwicklung (`growth`), Weltantwort am Antwortende (`world`, E15).
- **Sozial** ist ein Wendepunkt nur in Modi, in denen `social` und `beat` verschiedene Stimmen haben:
  - immer: `opening`, `talker`, `ally`
  - `cast` bei `joined` nur mit einer Person; `champion` bei Boss oder Person; `last` bei einer Person
  - `closing` bei Boss, denkendem Gegner oder bekanntem Gesicht
- **Denkend** ist ein Charakter, ein sapientes Wesen oder ein humanoider Anker. **Bekannt** ist ein Partymitglied oder jemand mit gemeinsamer Erinnerung **vor** der Runde.
- Bei einem Kampf, der in einer Eingabe beginnt und endet, liefert `roundEncounter` die Kämpfer.
- **Vor der Tabelle immer C:** eigene Worte, Schalter „Runde erzählen“, Verweigerung, Systemzüge (`turn_kind.js`), Verhandlung.
- **Ohne Bühne** (klassische Ansicht) erzählt `adaptive` jede Runde; `mechanical` bleibt lokal (E14).
- Die Schwellen stehen zentral in `THRESHOLDS`: Gefahr 25 %, Ansprechbare 50/25 %, elite/boss 50 % (E9).

### 1.4 Invarianten

Jede Etappe muss diese Invarianten halten. Ihre Schutztests stehen in §4 und §7.3.

| # | Invariante |
|---|---|
| I1 | **Engine-Autorität.** Schritte, Schaden, Tod, Beute, Gold, XP, Quests, Siegel und Kampfzeit kommen nur aus der Engine. Die Stimme entscheidet keine Modellfrage und keine Textprüfung. |
| I2 | **Kommentar ohne Wirkung.** Kein Ereignis, keine Extraktion, keine Erinnerung. Der Kommentar erreicht weder Erzähler noch Extractor (G3). |
| I3 | **Vollständige Übergabe.** Jede unerzählte Runde erreicht den nächsten erzählten Zug über `combat_since`: Schritte, Buchungen, Ende, Beute, Kampfzeit. Der Block hat 420 Tokens Kappe, ältere Kämpfe werden gefaltet. |
| I4 | **Keine Doppelbuchung.** Beute (`engine_booked`), Kampfzeit (`fightLeft`) und Antwortende (`localTurnEnd`, genau einmal) werden je einmal gebucht. |
| I5 | **Einheitliche Kampfzeit.** 10 s je gefochtener Runde, mindestens 1 min, am Kampfende gebucht, in jedem Modus. |
| I6 | **`narrated` bleibt `narrated`.** Kontext und Record weichen von .302 nur in E16 (Erinnerungstext) und E22 (Kampfzeit) ab. |
| I7 | **Zustandsintegrität** nach der [Vorgabe vor der Beta](../../01_ARBEITSWEISE_GPT_CODEX.md#spielstände-vor-der-beta--verbindlich-seit-30112026): Start, Save, Reload, Fold, Edit, Swipe, Regenerate, Chatwechsel, Kampagnentrennung. |
| I8 | **Fail-soft.** Scheitert der Kommentar, bleibt die Quittung allein; die Runde bleibt gebucht. |
| I9 | **Modus jederzeit umstellbar.** Der Modus wird je Zug gelesen. Unerzählte Runden kommen aus den Records, unabhängig vom aktuellen Modus. |

## 2. Übernahmeumfang

### 2.1 Dateien des Kandidaten

| Datei | Inhalt | Übernahme |
|---|---|---|
| `src/v4/combat_director.js` (neu, 700 Zeilen) | Regie, `VOICES`, Beats, `socialBeat`, `localTurnEnd`, `combatClock`, Quittung, `combat_since`, Kommentarauftrag, `marksOf` | übernehmen; P1, P5 |
| `src/v4/turn_kind.js` (neu, 41) | Systemzustände aus einer Quelle (`specialTurn`, `panelTurn`, `toldReply`, `negotiating`) | übernehmen |
| `src/v4/runtime.js` (+111) | Regiezweig, `combat_local`/`combat_cue`, Kampfzeit, `commentRound`, X-Zeilen `COMBAT`, `FIGHT TIME`, `ENGINE GRANTED … SINCE THE LAST REPLY`, `untoldOf`, `untoldFightMin`, `lostPanel` | übernehmen |
| `src/v4/world.js` (+42) | `untold` in `firewallContext`, Kappe 0 im Kampfzug, `time_authority`, `fightLeft`/`fightCredit` | übernehmen |
| `src/v4/loot.js` (+11), `src/v4/turn.js` (+4) | `engineGrants(s, untold)`, Durchreichen | übernehmen |
| `src/engine.js` (+39) | Kampferinnerung `foeGroups`, `creatureKind` (E16) | übernehmen |
| `src/host.js` (+17), `src/context.js` (+3), `src/context_sources.js` (+1) | `lastToldIndex`, Quelle `combat_since` (Klasse P) | übernehmen |
| `index.js` (+35) | Einstellung, `combatStage`, Kommentar im Panel, Wartezweig | anpassen: P1–P3 |
| `src/action_composer.js` (+9) | Schalter „Runde erzählen“ | anpassen: P4 |
| `src/ui/stage/frame.js` (+1), `frame.css` (+2), `style.css` (+1) | `isActive()`, Layout des Schalters | übernehmen |
| `tests/v4/kampfregie.test.js`, `kampfregie2`, `kampfregie3` (38 Tests) | Schutzfälle der Regie | übernehmen |
| `tests/unit/combat_targets.test.js`, `tests/v4/r281_context_register.test.js` | angepasste Erwartungen: Kampferinnerung nach E16 („3 cellar rats — …“), Quellenreihenfolge mit `combat_since` | übernehmen |
| `tools/st_live/kampfregie_probe.mjs`, `kommentar_probe.mjs`, `run_c.mjs` | Sandbox-Proben, Mock-Zweck `comment` | anpassen: P6 |

Nicht übernommen werden die Forschungswerkzeuge (`werkzeuge/`), Archiv-Replays und Bilder. Sie bleiben im Bericht.

### 2.2 Produktanpassungen gegenüber dem Kandidaten

| # | Anpassung |
|---|---|
| P1 | **Drei Spielermodi.** Export `PLAYER_MODES = ['adaptive', 'narrated', 'mechanical']`; die Auswahl in den Einstellungen bietet nur diese an, mit kurzem Tooltip. `combatNarration()` liest weiter alle Tabellenzeilen (Tests, Replay). |
| P2 | **Normalisierung.** Ein gespeicherter Wert außerhalb von `PLAYER_MODES`, etwa aus einem Experimentierbuild, wird beim Laden auf den Standard gesetzt. Das geschieht in `migrateSettings`, ohne neue Schicht. **Umgesetzt .303 (GPT-Korrektur):** Der Standard trägt eine Revision (`COMBAT_DEFAULT = { mode, rev }` in `src/settings.js`); eine unter anderer Revision gespeicherte Wahl nimmt den Standard einmal an. So greift auch der Rückfall auf `narrated` bei bestehenden Einstellungen. |
| P3 | **Standard.** `DEFAULTS.combatNarration` nach N2 (Empfehlung: `adaptive` ab KI-5). **Umgesetzt .303:** `{ mode: 'adaptive', rev: 2 }`; ohne Einstellungen (Replay, Tests) bleibt die Engine bei `narrated`. |
| P4 | **Schalter „Runde erzählen“** in jedem Modus außer `narrated`: `combatNarration(settings()) !== 'narrated'` statt der festen Liste. |
| P5 | **Codekommentare:** Vermerke wie „Experiment“ und Branchnamen durch den Produktbezug ersetzen. Kein Verhalten ändert sich. |
| P6 | **Sandbox-Proben als gezielte Modi** `kampfregie` und `kommentar` in `tools/st_live/isolated.mjs` (`MODES`), statt eigenständiger Skripte. Die Mock-Zählung erzählter Endrunden wird korrigiert (bisher drei „narrator“ in `hybrid`). |
| P7 | **Node-Gegenstück:** ein kurzer Haken in `tests/v4/campaign_current.test.js`. Er spielt einen Routinekampf in `adaptive` mit Kommentar-Mock und einen folgenden erzählten Zug. |
| P8 | **Build-Dokument** `docs/BUILD_<Nummer>_KAMPFREGIE.md` mit den Einstellungen für den persönlichen Test, nach dem Muster von .302. |

## 3. Etappen

```
KI-0 Basis ─► KI-1 Kern ─► KI-2 Lücken ─► KI-3 Host ─► KI-4 Kanon ─► KI-5 Standard + Abnahme ─► KI-6 Naturprobe
                                                                                    └─► Handel Stufe 0 (parallel zu KI-6)
```

Die Release-Abnahme läuft **nur in KI-5**, einmal am unveränderten Abschlussstand. KI-1 bis KI-4 prüfen gezielt.

### KI-0 · Ausgangslage

- A0-HEAD bestätigen. Steht A0 nicht mehr auf `8a79798b`, wird der Kandidat in KI-1 per Merge auf den neuen HEAD gebracht. Konflikte sind nur in den Dateien aus §2.1 zu erwarten.
- **Basis messen**, je einmal am Ausgangsbuild:
  - die 38 Nachbardateien aus [daten/stufe3_gezielte_tests.txt](daten/stufe3_gezielte_tests.txt) mit `npm run test:quick -- <Liste>`
  - `npm run test:replay`
- Fehlschläge mit Testname und Fehlertext ablegen.
- Bekannt sind 7 Fehlschläge der Nachbarauswahl (auf `c610c7bb` und `27c9fdc6` identisch) und 19 Bestandsfehler der Handelsforschung auf .301. Beide Listen gelten erst nach der Neumessung.

**Gate:** Die Basislisten liegen vor. Ein Fehlschlag der Basis zählt nie als bestanden; er wird nur zugeordnet.

### KI-1 · Kern übernehmen, Standard `narrated`

- Kandidat `9b011d93` per Merge-Commit auf A0, damit die Herkunft nachvollziehbar bleibt.
- Danach P1, P2, P4 und P5 als eigener Commit. Der Standard bleibt `narrated`.

**Gate:**
- `kampfregie`, `kampfregie2`, `kampfregie3`: 38/38; dazu `combat_targets` und `r281_context_register`
- Nachbarauswahl: keine neuen Fehlschläge gegenüber KI-0 (Testname und Fehlertext)
- **T1** (`narrated`-Gleichheit, §7.3) grün
- `npm run test:replay` einmal. Jede Abweichung wird einer der erwarteten Klassen zugeordnet (§7.4); unerwartete werden behoben. Die Referenz bleibt unverändert.

**Rückbau:** Revert des Merge.

### KI-2 · Lücken schließen

| # | Inhalt | Ebene |
|---|---|---|
| a | **T2** Gildenjagd bis zur Auszahlung: lokal beendeter Jagdkampf, Siegel, Abgabebereitschaft, Abgabe am Schalter, Auszahlung genau einmal; in `adaptive` und `mechanical` (offen seit 08 §3) | Node |
| b | **T5** Speichern und Laden zwischen unerzählten Runden: `combat_since`, `untoldOf` und `untoldFightMin` gleich nach dem Fold | Node |
| c | **T7** Moduswechsel mitten im Kampf: `adaptive` → `narrated` → `mechanical` ohne Lücke und ohne Doppelbuchung | Node |
| d | **T10** Bekannter Gegner: Der erzählte Zug enthält die Personenkarte (`present`: regard, `shared with Alaric`, `last personal`), in `adaptive` wie in `narrated` | Node |
| e | **T11** Einstellungsnormalisierung (P2) | Node |
| f | **Z-K10** Eröffnungsbasis: HP vor dem Kampf statt `max_hp`, mit Test. Die Korrektur ist klein; greift sie über `combatBeats` hinaus, wird sie zurückgestellt und dokumentiert. | Node |

**Gate:**
- Jeder neue Test scheitert ohne den geprüften Code (gezielte Gegenprobe, wo sich der Fehler nachstellen lässt).
- Neue Tests und `kampfregie` 1–3 grün.
- Nachbarauswahl ohne neue Fehlschläge.

### KI-3 · Host und Zustandsintegrität

- Umsetzung von P6 und P7.
- In der isolierten Sandbox mit Mock werden geprüft:
  - Runden mit A, B und C in `adaptive`
  - **T6** Regenerate: neues Panel und neuer Kommentar, keine Buchung; Swipe und Continue brechen ab
  - **T3** Edit, bisher ungetestet: Ein Edit des Kommentarpanels ändert nur die Anzeige. Edit oder Löschen der lokalen Eingabe folgen dem Produktpfad für HUD-Eingaben (Revision, Fold), ohne Restbuchung.
  - **T4** Chatwechsel während des Kommentaraufrufs: keine Schreibvorgänge im fremden Chat; die Runde ist gebucht (`saveAtOrigin` vor dem Aufruf) und steht im nächsten erzählten Zug. Ein fehlendes Panel im verlassenen Chat ist zulässig, der Befund wird festgehalten.
  - **T5** Neuladen mitten im Kampf; Kampagnentrennung
  - **T12** Fail-soft: Fehler, leere Antwort, Zeitüberschreitung

**Gate:** `smoke:st:isolated --mode kampfregie,kommentar` grün, `smoke:st:isolated` (`campaign_current`) grün. Die Erzählqualität bleibt „offen“, weil nur Mock-Antworten laufen.

### KI-4 · Kanon und Register

- Kanontext nach N1 in `02_DESIGN_KANON.md`.
- ENT-Einträge über `ideenregister/register.json` und `register.py`, ab der nächsten freien Nummer (derzeit ENT-499):
  - Kampfregie mit drei Stimmen
  - Kommentar ohne Autorität
  - Kampfzeit in allen Modi
  - Spielermodi und Standard
- Kein Node- oder ST-Lauf ([Dokumentationsregel](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie)).

**Gate:** `python3 -I ideenregister/register.py` fehlerfrei.

### KI-5 · Standard und Abschlussabnahme

- P3 (Standard nach N2), P8, Buildnummer nach der Konvention der Produktlinie.
- **Einmal am unveränderten Abschlussstand:** `npm run test:release`, `npm run smoke:st:isolated` und `--mode kampfregie,kommentar` (§7.4).
- Replay-Abweichungen einzeln abnehmen; eine Referenzänderung nur nach N3.
- Ein gebündelter Dokumentationscommit: Snapshot in `03`, Zeile im Forschungsindex, Status dieses Berichts auf „integriert“.

**Gate:**
- keine neuen Fehlschläge gegenüber KI-0
- jede Abweichung klassifiziert
- kein Abbruch, kein Skip, kein TODO

**Rückbau:** §9.

### KI-6 · Natürliche Spielprobe

Der Nutzer spielt den Build (§7.5). Das Ergebnis entscheidet:
- der Standard bleibt `adaptive`,
- gezielte Nachkorrektur, oder
- Rückfall auf `narrated` (eine Zeile in `DEFAULTS`).

Handels-Stufe 0 darf parallel beginnen, auf dem Build aus KI-5 als neuer Basis (§6.3).

## 4. Korrekturen: verbindliche Regeln

| Thema | Regel | Mechanismus (Kandidat) | Schutz | Restgrenze, bewusst hingenommen |
|---|---|---|---|---|
| **Kampfzeit** ([10 §5](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#5-kampfzeit-restbefund-und-korrektur), [11 §2.1](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#21-kampfzeit-nach-einem-unerzählt-beendeten-kampf-g1)) | 10 s je gefochtener Runde, mindestens 1 min, gebucht am Kampfende in jedem Modus. Ein gefochtener Kampfzug bucht keine Erzählzeit. Ein später erzählter Zug verrechnet seine Zeit zuerst gegen die gebuchten Kampfminuten. | `combatClock`; `fightTurn` setzt die Kappe auf 0; `time_authority`; `untoldFightMin` → `fightLeft`/`fightCredit`; X-Zeilen `COMBAT …` und `FIGHT TIME` | `kampfregie3` mit Gegenprobe ohne `fightLeft`; T9 | Endet ein Kampf über einen Story-Zug, bucht die Engine keine Zeit. Zeit nach dem Kampf im selben Kampfzug geht verloren. Eine Folgehandlung kann um 1–2 min gekürzt werden. V3 bleibt unberührt. |
| **Beute** (CS-08, [09 K3](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12)) | Was ein lokales Kampfende gewährt, ist für den nächsten erzählten Zug Engine-Gabe: kein zweiter Stapel, keine Neuerfindung. | `combat_local.grants`, `untoldGrants`/`untoldOf`, X-Zeile `ENGINE GRANTED … SINCE THE LAST REPLY … same_as`, Firewall und World mit `engine_booked` (`untoldBooked`, `firewallContext`, `engineGrants(s, untold)`). **Umgesetzt .303:** `grants` ist ein Schnappschuss der Gabe (`{id, name, qty, kind, use, holder}`); die Gabe bleibt geschützt, auch wenn sie vor der Erzählung verbraucht, teilweise weitergegeben oder verkauft wurde | `kampfregie2` K3, `kampfregie4` (verbrauchte Beute), ST-Probe; T8 | Neue Objekte ohne ID erkennt die Firewall am Namen (§6.1 V6). Geschützt sind nur Gaben an Alaric. |
| **Questfortschritt, Siegel, Antwortende** ([09 K1](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k1--antwortende-bei-lokalen-runden-g2-g3-früher-kr-rt-06-06-r13r14-z-c12)) | Eine lokale Runde führt das Antwortende genau einmal selbst aus. Öffnet, nimmt auf oder korrigiert es etwas, wird die Runde erzählt (`world`, E15). | `localTurnEnd`: Siegel, Abgabebereitschaft, Dungeonebene, Wahrnehmung, Selbstvorstellung, `openCommitted` | `kampfregie2` K1; **T2** neu | Die Übergabe am Schalter wurde bisher nicht ausgeführt → T2. |
| **Soziale Gegner** ([10 §3.2](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#32-was-sozial-ist), [11 §2.2](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#22-soziale-erkennung-bei-kämpfen-in-einer-eingabe-g2)) | Personen, bekannte Gesichter, Begleiter und Bosse werden mit vollem Kontext erzählt. Die anwesende Person erscheint mit ihrer Karte und deren Erinnerungen. | `socialBeat`, `minded`, `known(before)`, `roundEncounter`; Kontextregistrierung unverändert | `kampfregie3` (`known before`, Kampf in einer Eingabe); **T10** neu | `KNOWN PEOPLE` betrifft Abwesende und bleibt im Kampf bei 0 (Produktregel). Goblins zählen als denkend (E23, wird beobachtet). |
| **Kontextübergabe** ([11 §2.3](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#23-nur-bestätigte-kampfdaten-an-den-erzähler-g3), [09 K5](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k5--combat_since-mit-kappe-bei-mehreren-kampfenden-g5-z-k1-kr-rt-07-cs-09-c8)) | Jede unerzählte Runde erreicht den nächsten erzählten Zug, nie ein Kommentar. Gezählt wird ab der letzten Antwort, die erzählt hat. In Systemantworten steht kein Block. | `combat_since` (Klasse P, 420 Tokens, gestufte Verdichtung), `lastToldIndex`/`toldReply` | `kampfregie` 1–3, `r281_context_register` | Die Chronik enthält keine lokalen Runden (KR-RT-11, zurückgestellt). Ausgeblendete HUD-Sätze verlassen die Historie (E7). |
| **Kommentar** ([11 §2.4](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#24-kommentarqualität-g4)) | Der Kommentar bindet nichts und erreicht weder Erzähler noch Extractor. Er ist fail-soft. ~~Er blockiert bis zur Antwort oder zum Fehler (E24).~~ **Umgesetzt .303 (GPT-Korrektur):** Die Bedienung wartet höchstens 15 s (`COMMENT_TIMEOUT_MS`); danach steht die Quittung allein, eine späte Antwort wird verworfen. | `commentRequest` (nur Fakten der Runde, Ende der letzten Erzählung, letzter Kommentar), `commentText`, `commentRound` (Ereignisschlüssel, `isCurrent`), `commentedPanel` | `kampfregie3`, `kampfregie4` (Timeout); ST `commentNotToNarrator`, `failSoftTimeout*`; T12 | Die Prosa kann der Buchung widersprechen (R2); der Spieler liest das, gebucht wird es nicht. Wartezeit 2–11 s geschätzt. |
| **Zustandsintegrität** | Lokale Runden verhalten sich wie jede HUD-Eingabe. Regenerate einer lokalen Runde postet das Panel neu und holt einen neuen Kommentar ohne Buchung. Swipe und Continue brechen ab. | `lostPanel`, `panelTurn`, `saveAtOrigin` vor dem Kommentar | ST 32/32 (Stufe 2), 18/18 (III); **T3–T7** | ~~Ein Edit des Kommentarpanels ist in ST noch ungetestet → KI-3.~~ In KI-3 geprüft: Er ändert nur die Anzeige. |

## 5. Schnittstelle zur Ausrüstung (ENT-495–498)

Dieser Abschnitt legt nur fest, wie künftige Ausrüstungseffekte den Kampf erreichen. Effektliste, Werte, Qualitätsquoten und Herstellung bleiben beim gemeinsamen Ausrüstungs-Fachplan.

### 5.1 Grundsatz

- Ausrüstung wirkt nur in der Engine: deterministisch und über die vorhandene Passivmechanik, ohne parallele Bonusengine (ENT-496).
- Die Regie, die Quittung, der Kommentar und `combat_since` **lesen gebuchte Felder; sie rechnen nie**.
- Kein Effekt entsteht in Prosa, Kommentar, Planner oder Extractor.

### 5.2 Schrittfelder im Record

Die Felder stehen in `outcome.records[]` (Aktion) und `strikes[]` (Treffer).

| Feld | heute in .302 | künftig (reserviert, optional; ein fehlendes Feld bedeutet das heutige Verhalten) |
|---|---|---|
| Treffer | `hit.success` | unverändert |
| Krit | `crit: { ambush: true, multiplier }`: nur ein echter Hinterhalt, ×1,5 | `crit.source` (`ambush`, `gear`, `skill`, `passive`) und `crit.ref` (Objekt- oder Effekt-ID); `ambush` bleibt für den heutigen Fall |
| Schaden | `final`, `hp_before`, `hp_after`, `defeated`, `steps` | unverändert; `steps` nennt jeden neuen Faktor |
| Element | – | `element` (z. B. `fire`), nur bei elementarem Treffer |
| Widerstand | `resisted` (Prozent, physisch oder magisch aus den Kampfpassiven) | `resisted` bleibt; neu `resist_type` (`physical`, `magical` oder Element) |
| Barriere | `absorbed` | unverändert |
| aktive Kampfpassive | `record.passive` (Namen) | `effects: [{ id, kind, value, source: { kind: 'item' \| 'passive' \| 'class', ref } }]` für ausgelöste Effekte; Dauerboni stecken in den Werten |
| Kosten | berechnet in `skillCostAmount` (Passivrabatt, eine Rundung) | `cost: { resource, amount }` am Aktionsrecord, wie gebucht |
| Ressourcenbonus | – | Ereignis `resource.changed` mit Quelle (`effect`, `ref`) in den Ereignissen der Runde |
| sichtbare Notiz | – (die `marks` des Kandidaten sind in .303 entfernt: keine vorsorglichen Platzhalter, GPT-Korrektur) | legt der Ausrüstungs-Fachplan fest, wenn ein Effekt eine Notiz braucht |

**Leser je neuem Feld:** Je eine Zeile in `stepCore` (Quittung), `commentRequest` (Kommentarfakten, etwa „a critical strike“, „partly resisted“) und `fightLines` (`combat_since`). Dazu je ein Test für Quittung, Kommentarfakten und `combat_since`. Die Stimme bleibt unverändert, solange keine Markierung mit Gewicht hinzukommt.

### 5.3 Die Kampffragen aus ENT-498

Die folgenden Antworten sind die Vorgabe der Kampfseite. Verbindlich werden sie mit dem gemeinsamen Ausrüstungs-Fachplan.

| Frage | Regel |
|---|---|
| Welche Ereignisse belegen Krit, Treffer und Element? | Nur der Schritt-Record der Engine aus ihrem eigenen Wurf, im Ereignis `outcome.recorded`. Kein Modell, kein Kommentar, keine Prosa. |
| Wann gelten Widerstände? | Am Ziel, je Treffer, an der Stelle der heutigen Typwiderstände in `combat.js`: nach Verteidigung, Streuung, Krit, Deckung und Schutzeffekten, vor der Barriere. Je Treffer gibt es höchstens einen Widerstandsschritt. Seine Werte kommen aus derselben gedeckelten Summe (`passiveRules(content).total.resist`). Welcher Widerstand bei Elementschaden gilt, legt der Ausrüstungs-Fachplan fest. |
| Kosten und Rundung | Kosten nur in `skillCostAmount`. Prozentrabatte aller Quellen werden addiert, gedeckelt (`passiveRules(content).total.cost_reduction`) und einmal gerundet (`roundHalfUp`); der Meisterschaftsschutz bleibt. Beispiel ENT-496: Flame Lance 16 → 15 MP bei −5 %, Arcane Bolt bleibt 10 (9,5 → 10). Beim Schaden entsteht keine neue Zwischenrundung; neue Faktoren nutzen die Rundung der Nachbarschritte. |
| Mehrfachtreffer | Jeder Eintrag in `strikes[]` würfelt Krit, Element und Widerstand für sich. Ein Effekt „bei Treffer“ gilt je Treffer, einer „je Aktion“ einmal je Aktion, ein Ressourcenbonus „bei Tötung“ einmal je getötetem Ziel. |
| Reaktionsketten | Auslösetiefe 1: Ein ausgelöster Effekt löst keinen weiteren aus. Je Effektquelle und Treffer gibt es höchstens eine Auslösung. Effekte „einmal je Kampf“ werden im Encounter gezählt (Schlüssel: Objekt-ID und Effekt-ID). Ablegen und Neuanlegen setzen den Zähler nicht zurück. |
| Grenzen zwischen Ausrüstung, Passiven und Klasse | Eine Effektliste (`effectSources`), um angelegte Gegenstände erweitert. Eine Summe, eine Obergrenze (`passiveRules(content).total`). |
| Anprobe mit entfallenden Boni | nach dem Muster von `passiveGain(sheet, content, def, without)`: Heute zeigt die Funktion für Passive den tatsächlichen Gewinn innerhalb der Obergrenzen, auch nach Abgabe eines anderen. Für Gegenstände wird sie erweitert, nicht nachgebaut. |
| Wechsel ohne Gratisheilung | Max-HP- und Max-MP-Boni: Ablegen kappt den aktuellen Wert auf das neue Maximum. Anlegen hebt das Maximum, nicht den aktuellen Wert. Im Kampf gilt das vorhandene `refreshCombatGear`. |
| NPC-Träger | Dieselbe Ableitung je Träger (`refreshCombatGear(s, content, enc, id)`), für Begleiter und Gegner gleich. |
| Speichern, Laden, Revision | Effekte werden im Fold aus Ereignissen und Inhalt abgeleitet. Außerhalb des Folds gibt es keinen zwischengespeicherten Bonuszustand. Regenerate und Revision rechnen gleich. |

### 5.4 Ausrüstung in der Regie

- Ein Effekt ändert die Stimme nicht von selbst. ~~Nur eine Markierung (`marks`) mit Gewicht `beat` oder `always` macht eine Runde nach Modus erzählt oder kommentiert.~~ **Umgesetzt .303:** Ein Schrittfeld außerhalb der Engine-eigenen ist keine Eingabe der Regie (Test in `kampfregie2`); ob und wie Ausrüstung eine Stimme erhält, legt der Ausrüstungs-Fachplan fest.
- Standardgewicht für Ausrüstungsmarkierungen ist `quiet`: sichtbar in Quittung und `combat_since`, nie ein Grund zu erzählen. Ausnahmen, etwa ein Einzelstück eines Bosses, legt der Ausrüstungs-Fachplan fest.
- Ein Krit allein ist kein Wendepunkt.
- **Die Kampfintegration liefert:** ~~`marksOf` mit Gewicht, Markierungen in Quittung, `combat_since` und Kommentarfakten (Tests in `kampfregie2`) und~~ die Leserstellen aus §5.2 (`stepCore`, `commentRequest`, `fightLines`). `marksOf` entfällt in .303.
- **Sie liefert nicht:** neue Felder, Effekte, Werte oder Qualitäten.

## 6. Abstimmung mit dem Handel

### 6.1 Gemeinsamer Vertrag: lokale Buchung seit der letzten Erzählung

| # | Regel | Kampf (dieser Plan) | Handel ([09 Stufe 1](../AVERETH_HANDELSARCHITEKTUR/09_STUFENPLAN.md#2--stufe-1-ein-buch-sichtbare-preise)) |
|---|---|---|---|
| V1 | Jede lokale Eingabe hält in ihrem Record fest, was sie gebucht hat und was ein Erzähler wiederholen könnte. | `combat_local.grants` (**umgesetzt .303:** Schnappschüsse `{id, name, qty, kind, use, holder}` statt bloßer Objekt-IDs); die Kampfzeit als Ereignis `time.advanced` (`why: 'combat'`) | eigenes Record-Feld mit Objekten hinein und hinaus und Gold |
| V2 | Gezählt wird ab der letzten Antwort, die erzählt hat. Systemantworten und leere Antworten zählen nicht. | `lastToldIndex`, `toldReply` (`turn_kind.js`) | dieselben Funktionen |
| V3 | Der nächste erzählte Zug erhält einen registrierten Block (Klasse P, eigene Kappe, ältere Einträge gefaltet, nie in Systemantworten) und eine X-Zeile mit IDs. | `combat_since`; `ENGINE GRANTED … SINCE THE LAST REPLY … same_as` | H14-Block nach demselben Muster; beide Blöcke können zusammen stehen |
| V4 | Die Firewall lehnt Wiederholungen mit `engine_booked` ab. | Gaben an Alaric | dazu Gold und abgegebene Objekte (GPT-H-04) |
| V5 | Ein Leser je Art an einer Stelle, keine zweite Liste. | `untoldOf` (runtime.js) → `engineGrants(s, untold)` (loot.js) | ergänzt dort seinen Record-Leser |
| V6 | IDs vor Namen (GPT-H-03): Bezug über die Objekt-ID (`same_as`). Namen nur dort, wo X ein neues Objekt ohne ID meldet. | Firewall-Abgleich gegen die gewährten Namen | gleich |

Die Kampfintegration baut keine Handelsfelder vorab. Sie stellt sicher, dass V2, V3 und V5 je eine Stelle haben, an die der Handel anschließt.

### 6.2 Beute, Profil, Eigentum (R6)

- Engine-Beute entsteht mit Profil (Material, Rang; später Qualität und Effekt nach ENT-495/496). Das Profil steht **ab Entstehung fest**. Kein erzählter Zug ändert oder verdoppelt es.
- Kampfbeute an Alaric trägt `source.how = 'loot'` und den Zug der Runde, auch bei lokalen Enden. Daraus nimmt das Ankaufsfenster sie ohne Erfassung auf ([09 §7](../AVERETH_HANDELSARCHITEKTUR/09_STUFENPLAN.md#7--abstimmung-mit-anderen-vorhaben)).
- `owner` leitet der Fold ab (Handel Stufe 0/1). Eine Sperre gilt nur bei `had_pc` und lebendem Eigentümer. Beute von Toten bleibt frei (ENT-363).
- Einzelstücke von Bossen sind Gaben wie andere; der Doppelschutz greift. Wiederverkauf liest Profil und Kaufpreis (Handel).
- Die Kampfintegration ergänzt dafür nichts. Sie braucht stabile IDs und `source` am Objekt; beides besteht.

### 6.3 Reihenfolge

Die Reihenfolge folgt der GPT-Empfehlung: Kampf, Handel, mechanische Ausrüstungserweiterung, gemeinsame Abnahme.

1. Kampfintegration KI-0 bis KI-5. Ab KI-1 liegt der Doppelbuchungsschutz für lokale Buchungen im Produktcode; mit dem Build aus KI-5 ist das Gate der Handels-Stufe 1 erfüllt.
2. Handels-Stufe 0 auf dem Build aus KI-5, mit neuer Basismessung dort; KI-6 läuft parallel. So berühren nicht zwei Vorhaben gleichzeitig `world.js`, `firewall.js` und `runtime.js`.
3. Handels-Stufen 1–2 mit V1–V6.
4. Mechanische Ausrüstungserweiterung nach eigenem Fachplan auf §5.
5. Gemeinsame technische und natürliche Abnahme am gemeinsamen Kandidaten. Das größte Profil läuft dort einmal (GPT-H-06).

### 6.4 Gemeinsame Schutzfälle für die spätere Abnahme

| # | Fall | Erwartung |
|---|---|---|
| G-A | lokales Kampfende mit Beute, lokaler Verkauf der Beute, erzählter Zug, der beides erneut nennt | die Ware ist fort, das Gold einmal gebucht; die Erzählung erzeugt die Ware nicht neu |
| G-B | Kampf und Handel seit der letzten Erzählung | beide Blöcke, jeder unter seiner Kappe |
| G-C | Ausrüstungseffekt in einem lokalen Kampf | Quittung, Kommentarfakten und `combat_since` zeigen das gebuchte Feld; nach dem Neuladen keine zweite Auslösung |

## 7. Test- und Abnahmestrategie

### 7.1 Grundsätze

Es gilt die [Abnahmestrategie](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie):
- Gezielte Auswahl während der Umsetzung, **eine** Release-Abnahme am Abschlussstand, die Hostprüfung separat.
- Keine Assertion wird abgeschwächt. Abbruch, fehlender Status, Skip und TODO zählen nie als bestanden.
- Bis KI-5 laufen keine bezahlten Aufrufe; alle Modellantworten kommen vom Mock.
- `test:replay` läuft in KI-1 und in KI-5. Dazwischen ändert sich der Stand; das ist keine Doppelprüfung im Sinne der Strategie.

### 7.2 Gezielte Tests je Etappe

| Etappe | Auswahl | Befehl |
|---|---|---|
| KI-0 | Nachbarauswahl (38 Dateien), Replay | `npm run test:quick -- <Liste>`, `npm run test:replay` |
| KI-1 | `kampfregie` 1–3, `combat_targets`, `r281_context_register`, Nachbarauswahl, T1; Replay einmal | wie KI-0 plus die Kampfdateien |
| KI-2 | T2, T5, T7, T10, T11, Z-K10 und `kampfregie` 1–3; aus der Nachbarauswahl die betroffenen Dateien (`quest_families`, `mech_hunt`, `fix182_quest_status_forms`, `runtime`, `extractor261`) | `npm run test:quick -- <Dateien>` |
| KI-3 | Sandbox-Modi und `campaign_current` (Node und ST) | `npm run smoke:st:isolated -- --mode kampfregie,kommentar`, `npm run smoke:st:isolated` |
| KI-4 | Register | `python3 -I ideenregister/register.py` |
| KI-5 | Release-Abnahme | §7.4 |

### 7.3 Schutzfälle

Ergebnisse je Fall: [13 §3](13_INTEGRATION_303.md#3-schutzfälle-t1t13).

| # | Fall | Erwartung | Etappe | Stand |
|---|---|---|---|---|
| T1 | `narrated`-Gleichheit | Kontext und Record eines erzählten Kampfzugs gleich .302 bis auf E16 (Erinnerungstext) und E22 (Kampfzeitereignis, X-Zeile `COMBAT`, `time_authority`) | KI-1 | neu; bis Stufe 1 byte-gleich geprüft |
| T2 | Gildenjagd bis zur Auszahlung | Siegel, Abgabe am Schalter, Auszahlung einmal; `adaptive` und `mechanical` | KI-2 | neu |
| T3 | Edit | Kommentarpanel: nur Anzeige. Lokale Eingabe: Produktpfad ohne Restbuchung | KI-3 | neu |
| T4 | Chatwechsel während des Kommentars | nichts im fremden Chat, Runde gebucht und weitergegeben | KI-3 | neu |
| T5 | Save und Reload zwischen unerzählten Runden | `combat_since`, `untoldOf`, `untoldFightMin` gleich | KI-2, KI-3 | neu |
| T6 | Regenerate, Swipe, Continue | neues Panel und neuer Kommentar ohne Buchung; Abbruch | KI-3 | vorhanden (ST) |
| T7 | Moduswechsel mitten im Kampf | vollständige Übergabe, keine Doppelbuchung | KI-2 | neu |
| T8 | Beute nach lokalem Ende | ein Stapel, auch wenn die Antwort die Ware nennt | KI-1 | vorhanden (`kampfregie2`, ST) |
| T9 | Kampfzeit: Kampfzug, unerzähltes Ende, Handlung danach | keine Doppelbuchung, Handlung danach bucht | KI-1 | vorhanden (`kampfregie3`) |
| T10 | bekannter Gegner | Personenkarte mit Erinnerung im erzählten Zug | KI-2 | neu |
| T11 | Einstellungsnormalisierung | Altwert → Standard, Spielermodi bleiben; seit .303: eine Wahl unter anderer Revision → Standard | KI-2 | neu |
| T12 | Fail-soft | Quittung allein, Runde gebucht, Fehler im Record; seit .303 auch nach 15 s ohne Antwort | KI-3 | vorhanden (ST) |
| T13 | `campaign_current` | Routinekampf in `adaptive` und erzählter Folgezug | KI-3 | neu |

### 7.4 Abschlussabnahme (KI-5)

Am unveränderten Abschlussstand laufen je einmal:
- `npm run test:release`
- `npm run smoke:st:isolated`
- `npm run smoke:st:isolated -- --mode kampfregie,kommentar`

**Bestanden heißt:**
- keine neuen Fehlschläge gegenüber KI-0 (Testname und Fehlertext); ein unbekannter Fehlschlag wird einzeln an der Basis nachgeprüft
- alle Kampfdateien und Schutzfälle grün
- **Replay:** Zustandswirksame Abweichungen werden einzeln mit Fingerabdruck abgenommen. Erwartet sind nur drei Klassen:
  1. Erinnerungstext E16 (`state:narrative`)
  2. Kampfzeit E22, also das Ereignis `time.advanced` mit `why: 'combat'` und der Uhrversatz danach (`state:mechanical`)
  3. abgelehnte Erzählzeit im Kampfzug (`time_authority`)
- Jede andere Abweichung ist ein Befund.
- Eine Referenzänderung gibt es nur nach N3, nie automatisch.

**Nachweis:** Stand, Umfang, Status, Dauer, Fehlerstelle, Abweichungen und Auslassungen, knapp. Die Erfolgsprotokolle bleiben lokal.

### 7.5 Natürliche Spielprobe (KI-6)

**Aufbau:**
- Persönliches Spiel des Nutzers mit dem Build aus KI-5, neue Kampagne, Bühne aktiv.
- Einstellung „Kampfregie“ vorher prüfen. ~~Ein früher gespeicherter Spielermodus bleibt erhalten (P2 setzt nur Werte außerhalb der Spielermodi zurück).~~ **Umgesetzt .303 (GPT-Korrektur):** Der Standard trägt eine Revision; .303 stellt jede gespeicherte Wahl einmal auf `adaptive`, ein Rückfall stellt sie ebenso auf `narrated`. Das Build-Dokument (P8) nennt den Schritt.
- Erzähler über Featherless mit dem Narrator-Preset von .302 (Streaming).
- Bezahlte Aufrufe nur durch den Nutzer selbst.
- Block `adaptive` mit 8–10 Kämpfen, darunter möglichst:
  - eine Gruppe
  - ein elite- oder boss-Gegner
  - eine Person oder ein bekanntes Gesicht
  - ein Kampf mit Begleiter
  - eine Gildenjagd mit Abgabe
- Dazu ein kurzer Vergleichsblock `narrated` mit 2–3 Kämpfen.

**Messgrößen** (aus den Records, ohne Zusatzwerkzeug):

| Größe | Quelle | Richtwert |
|---|---|---|
| Stimmen je Kampf (C/B/A) | `combat_local` mit `voice: 'comment'` = B, ohne `voice` = A, sonst C; Grund in `combat_cue.reason` | – |
| Wartezeit je kommentierter Runde | `combat_local.comment.ms` | Median ≤ 5 s, keine Runde über 15 s |
| Kommentarausfälle | `combat_local.comment.error` | höchstens 1 von 10; sonst `LLM.comment.maxTokens` in `runtime.js` prüfen (R3) |
| Kommentarlänge | `combat_local.comment.words` | 30–80 |
| Immersion | `combat_local.comment.flags` (Zahl, Spielbegriff, Rede) | 0 |
| Doppelbuchungen | Ablehnungen `engine_booked`, `time_authority`; Bestände und Uhr | **0 gebuchte Duplikate (hart)** |
| Zeit je Kampfeingabe | `perf` im Record (Engine, Erzähler, Extractor; `perfSummary`), bei lokalen Runden `combat_local.ms` und `comment.ms` | Vergleich `adaptive` gegen `narrated` |

Die Richtwerte sind Orientierung. Über Erzählqualität und Spielgefühl entscheidet der Nutzer.

**Prüffragen:**
1. Wirkt der Kampf flüssiger, ohne zu hetzen?
2. Tragen die Kommentare an Routine-Enden, oder fehlt eine Erzählung?
3. Widerspricht ein Kommentar dem Gebuchten (R2)?
4. Fehlen nach kommentierten Enden Weltdetails, die wichtig gewesen wären (R1)?
5. Werden Personen und bekannte Gesichter voll und mit ihrer Vorgeschichte erzählt?
6. Stört die Wartezeit des Kommentars (E24; seit .303 höchstens 15 s)?
7. Sind Goblins als „denkend“ zu oft voll erzählt (E23)?
8. Ist die Quittung verständlich, und wird „Runde erzählen“ gebraucht?

**Rückfall:** Häufen sich Widersprüche oder sind Routine-Enden unbefriedigend, wird der Standard auf `narrated` zurückgestellt (eine Zeile). Die Nachkorrektur folgt als eigener kleiner Auftrag.

## 8. Nutzerentscheidungen

### 8.1 Notwendig

| # | Frage | Empfehlung | Begründung |
|---|---|---|---|
| **N1** | Kanonregel „Kampfregie“ mit drei Stimmen (E3) übernehmen, einschließlich der bewusst hingenommenen Weltverluste an kommentierten Enden (E11/E19)? | **ja, Text unten** | Der Kanon nennt bei Bedrohung „Erzählung … oder Kampfsteuerung“; ob das eine Runde ohne Prosa oder mit Kommentar deckt, ist Auslegung. Die Verluste sind gemessen: 19 Eingaben, davon 13 Enden ([10 §7.2](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#72-risiken-und-nachteile)). |
| **N2** | Wann wird `adaptive` Standard? a) im Build aus KI-5, die Naturprobe prüft den Standard · b) erst nach der Naturprobe | **a** | Der Nutzer hat `adaptive` als künftigen Standard gewählt. Die Naturprobe soll bewerten, was ein Spieler ohne Umstellung erlebt. Ein voll erzählter Zug in `adaptive` hat denselben Kontext wie `narrated`. Der Rückfall ist eine Zeile. |
| **N3** | *Erst im Abnahmeschritt KI-5:* Replay-Referenz neu aufnehmen? | **ja, wenn** alle zustandswirksamen Abweichungen in die drei Klassen aus §7.4 fallen | Die Abnahmestrategie verlangt eine ausdrückliche Freigabe vor `--rebase`. Die Abweichungen folgen aus E16 und E22, die bereits entschieden sind. **Entschieden am 17.12.2026, Option a:** Die 186 Batch-Fälle sind gezielt mit Fingerabdruck angenommen, ohne `--rebase`. Modern bleibt unverändert, weil alle 24 Einträge schon vorher offen waren ([13 §5.1](13_INTEGRATION_303.md#51-entscheidung-n3-a-und-umsetzung), ENT-503). |

**Vorschlag für den Kanontext (N1):**

> **Kampfregie.** Die Engine löst jede Kampfrunde auf und bucht Schritte, Schaden, Tod, Beute, Belohnungen und Kampfzeit. Wie eine Runde erscheint, bestimmt der gewählte Kampfmodus allein aus gebuchten Daten, nie eine Modellfrage oder eine Textprüfung: als volle Erzählung mit Extraktion, als kurzer Kommentar oder als Quittung und Bühne. Eigene Worte, der Wunsch „Runde erzählen“, Verhandlung, Systemfragen, Alarics Tod, Entwicklungen und eine Weltantwort am Antwortende werden immer erzählt; im Modus `adaptive` auch Momente mit Personen, Begleitern, bekannten Gesichtern und Bossen. Ein Kommentar ist Darstellung ohne Wirkung: Er bucht nichts, wird nicht extrahiert und erreicht den Erzähler nicht. Nicht erzählte Runden erreichen den nächsten erzählten Zug vollständig als gebuchte Fakten; dieser bucht nichts davon erneut. Endet ein gewöhnlicher Kampf ohne volle Erzählung, entstehen an diesem Ende keine Weltdetails aus Prosa; der nächste erzählte Zug darf die Welt erweitern. In nicht erzählten Runden handeln Nichtspielerfiguren nur nach den Regeln der Engine. Flucht, Aufgabe und Eingreifen aus der Erzählung bleiben an erzählten Momenten möglich.

### 8.2 Festgelegt, keine Entscheidung mehr nötig

| # | Festlegung | Grund |
|---|---|---|
| E5 | NPC-Initiative zwischen Wendepunkten: wie die Engine sie regelt; KAMPF-25 als künftige Engine-Lösung | Soziale Momente sind in `adaptive` erzählt (C). |
| E6 | Eröffnung lokal, außer bei Ansprechbaren und Wendepunkten | Eröffnungen gegen Kreaturen sind Routine; gegen Ansprechbare ist `opening` sozial und wird erzählt. |
| E9 | Schwellen wie in §1.3 | Spielgefühl; zentral einstellbar |
| E10 | Kampfende in `mechanical` lokal | Der Beuteschutz besteht. T2 sichert die Gilde ab. |
| E13 | Stufenaufstieg nicht eigens erzählt; er erscheint in Quittung, Belohnungsplakette und `combat_since` | Verhalten des Kandidaten; eine Entwicklung (`growth`) bleibt `always` |
| E14 | Lokale Runden in `adaptive` nur mit Bühne | Ohne Film bliebe nur ein Panel. |
| E15, E17 | Weltantwort immer erzählt; Längenhinweis nicht in `narrated` | Stufe 2 |
| E16 | Lesbare Kampferinnerung in allen Modi | Korrektur eines Fehlers (rohe IDs, abgeschnittene Beschreibungen); Replay-Klasse 1 in §7.4 |
| E18–E22, E24 | wie [11 §4](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#4-abschluss-der-kampfforschung-iii) | bereits entschieden |
| E23 | Goblins als denkend | wird in der Naturprobe beobachtet (Prüffrage 7); Stellschraube `minded` |
| KR-RT-11 | Keine Chronikseite für lokale Runden | zurückgestellt; die Kampferinnerung und der nächste erzählte Zug halten den Kampf fest |

## 9. Risiken und Rückbau

| # | Risiko | Gewicht | Gegenmittel |
|---|---|---|---|
| R1 | Weltbeiträge an kommentierten Enden fehlen | hoch, Spielentscheidung | N1; Prüffrage 4 |
| R2 | Der Kommentar widerspricht der Buchung | mittel | nur Fakten im Auftrag; Prüffrage 3 |
| R3 | Bei Modellen mit Reasoning liefert der Kommentar mit 220 Tokens nichts; beim Planner ist das schon vorgekommen (Hinweis zu `LLM` in `runtime.js`, c.6.6.51) | mittel, ungeprüft | fail-soft; Messgröße Ausfälle; Stellschraube `LLM.comment.maxTokens` |
| R4 | Wartezeit von 2–11 s je kommentierter Runde | mittel | parallel zum Film; Messgröße; E24 später |
| R5 | Uhrversatz durch E22 zieht viele Replay-Abweichungen nach sich | mittel | Messung schon in KI-1; Klassen in §7.4; N3 |
| R6 | Parallele A0-Arbeit in `runtime.js`, `world.js`, `firewall.js` | mittel | Reihenfolge §6.3; Merge-Punkt KI-1 |
| R7 | Bestandsfehler verdecken Regressionen (7 + 19) | niedrig | Vergleich über Testname und Fehlertext gegen KI-0 |
| R8 | Zu viel volle Erzählung durch denkende Gegner (E23) | niedrig | Beobachtung; Stellschraube `minded` |

**Rückbau, gestuft:**
1. **Standard zurück** auf `narrated`: eine Zeile in `DEFAULTS`.
2. **Kommentar entfernen:** die B-Zellen der Tabelle, `commentRequest`, `commentText`, `commentRound` und der Wartezweig in `index.js` ([10 §7.3](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#73-welche-architektur-ist-langfristig-einfacher)). Das Feld im Record bleibt harmlos.
3. **Ganze Integration:** Revert des Merge aus KI-1. Kampagnen, die mit dem Build begonnen wurden, werden nach der Vorgabe vor der Beta neu begonnen.

## 10. Nicht-Ziele

- Ausrüstungsmechanik: Effekte, Werte, Qualitätsquoten (Superior, Exceptional), Herstellung (ENT-495–498, eigener Fachplan)
- Umsetzung des Handels (eigener Fachplan) und Handelsfelder im Record
- NPC-Kampf-KI (KAMPF-25)
- nicht blockierender Kommentar (E24)
- Chronikseite für lokale Runden (KR-RT-11)
- Balance und Kampfwerte
- Änderungen der Kontextregistrierung außer `combat_since`; Extractor-Vertrag
- V3-Pfad
- Kompatibilität mit alten Spielständen oder Experimentbuilds über P2 hinaus
- Smartphone und Touch

## 11. Vorlage für den Implementierungsauftrag

> **Auftrag: Integration der adaptiven Kampfarchitektur auf A0.**
> **Grundlage:** `recherche/AVERETH_HYBRIDE_KAMPFARCHITEKTUR/12_FACHPLAN_IMPLEMENTIERUNG.md` nach GPT-Gegenreview; Entscheidungen N1 und N2.
> **Basis:** A0 `experiment/211-openrouter-helper-single-runner` am aktuellen HEAD. **Kandidat:** `experiment/combat-commentary` @ `9b011d93`.
> **Umfang:** Etappen KI-0 bis KI-5 nach §3 mit P1–P8 und den Schutzfällen T1–T13. KI-6 übernimmt der Nutzer.
> **Grenzen:** Nicht-Ziele nach §10; keine bezahlten Aufrufe; keine Referenzänderung ohne N3; kein Force-Push.
> **Abnahme:** §7.4, mit Status je Etappe.
> **Ergebnis:** ein Build auf A0 mit Build-Dokument (P8), Kanon und Register (KI-4) und einem gebündelten Dokumentationscommit.

**Fertig ist die Umsetzung, wenn:**
- alle Gates KI-0 bis KI-5 erfüllt sind
- I1–I9 durch die Schutzfälle belegt sind
- die Release-Abnahme mit ST-Hostprüfung ohne neue Fehlschläge durchgelaufen ist
- jede Abweichung klassifiziert ist
- der Build für die Naturprobe bereitsteht
