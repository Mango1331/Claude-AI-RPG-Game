# 11 · Kampfforschung III: GPT-Gegenreview und Abschluss

[← Übersicht](README.md)

**Stand:** 16.12.2026.
**Kandidat:** `experiment/combat-commentary` @ `9b011d93`, Basis `27c9fdc6` ([10](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md)).
**Rahmen:**
- Die adaptive Kampfarchitektur ist der **bevorzugte Integrationskandidat**.
- keine Produktintegration
- nur unmittelbar betroffene Tests, keine erneute Replay-Auswertung, keine Modellkosten
- Erzählqualität und Wartezeit bleiben **nicht natürlich validiert**

---

## 1. Feedback und Designrichtung

Das GPT-Gegenreview kam mit dem Auftrag des Nutzers vom 16.12.2026. Sein Text liegt nicht im Repository.

| # | Punkt | Abschnitt |
|---|---|---|
| G1 | Kampfzeit: Keine doppelte Buchung, wenn eine spätere Antwort einen bereits beendeten Kampf erzählt. Eigenständige Handlungen danach buchen weiter Zeit. | §2.1 |
| G2 | Soziale Erkennung auch bei Kämpfen, die in einer einzigen Eingabe beginnen und enden: bekannte NPCs, Begleiter, sozial relevante Gegner | §2.2 |
| G3 | Der volle Erzähler erhält nur bestätigte Kampfdaten. Kommentare begründen keine Weltfakten. | §2.3 |
| G4 | Keine veralteten Situationsdetails aus NPC-Beschreibungen; passende Überschrift der kommentierten Quittung | §2.4 |

**Designrichtung des Auftrags:**
- `adaptive` ist der bevorzugte künftige Standard. `mechanical` und `narrated` bleiben erhalten.
- Gewöhnliche Monsterjagden dürfen ohne volle Abschlusserzählung enden. Damit ist E19 aus [10 §9](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#9-entscheidungen-dieser-stufe) entschieden.
- Persönlich relevante Konflikte und bekannte Gegner erhalten den vollen Erzählerkontext.
- Der Kommentar bleibt vorerst blockierend (E24). Spielgefühl und Wartezeit werden später beobachtet.

## 2. Korrekturen

### 2.1 Kampfzeit nach einem unerzählt beendeten Kampf (G1)

**Befund, bestätigt am Stand `27c9fdc6`:**
- Ein Kampf endet in einer lokalen Runde (A oder B), und die Engine bucht seine Zeit.
- Die nächste erzählte Antwort erzählt ihn nach, wie es `combat_since` verlangt. Ihr Zug ist kein Kampfzug, die Sperre `time_authority` greift dort also nicht.
- Meldete X die Zeit des Kampfes, wurde sie ein zweites Mal gebucht.

**Korrektur:**
- `runtime.js` `untoldFightMin` zählt die Kampfzeit der unerzählten Runden seit der letzten erzählten Antwort.
- `world.js` verrechnet die Zeitmeldung dieser Antwort **zuerst** gegen diese Minuten (`fightLeft`, `fightCredit`). Gebucht wird nur der Rest. Das ist dasselbe Muster, mit dem bereits gebuchte Aktivitätszeit verrechnet wird.
- Der Extraktionsauftrag erhält eine Zeile:
  > FIGHT TIME: the fight that ended since the last reply (this reply tells it as what has happened) took N min, already booked by the engine: report no time for that fight; report a time only for what Alaric does after it.
- In einem Kampfzug selbst greift weiter die Kappe 0 (Kapitel 10 §5).

**Prüfung** (s09, `mechanical`, lokales Ende mit 1 min):

| Meldung der Antwort | gebucht |
|---|---|
| 1 min (nur der Kampf) | 0 |
| 12 min (Kampf und Suche danach) | 11 |
| folgende Antwort ohne unerzählten Kampf: 5 min | 5 |

**Grenze:** Meldet X nur die Zeit der Handlung danach, wird diese um die Kampfminuten gekürzt. Das sind bei 10 s je Runde meist 1–2 min. Gewählt ist das, weil es nie doppelt bucht und ohne Wortlisten auskommt.

### 2.2 Soziale Erkennung bei Kämpfen in einer Eingabe (G2)

**Befund, bestätigt:**
- Beginnt und endet ein Kampf in derselben Eingabe, gibt es weder vor noch nach der Runde einen Encounter.
- `socialBeat` fand deshalb keine Kämpfer, und das Kampfende war nie sozial, auch nicht mit Begleiter oder bekanntem Gesicht.

**Korrektur:**
- `combatCue` liest in diesem Fall die Kämpfer aus den Ereignissen der Runde (`roundEncounter`: das letzte `encounter.updated` oder `encounter.started`).
- `socialBeat` nimmt sie als dritte Quelle. „Bekannt“ gilt weiter nur nach dem Stand vor der Runde.

**Prüfung** (synthetischer Kampf in einer Eingabe):

| Lage | Ergebnis |
|---|---|
| allein gegen ein Tier | lokal mit Kommentar |
| mit Gefährtin in der Party | erzählt, Grund `social` |
| Gegner aus einer früheren Begegnung bekannt | erzählt, Grund `social` |

### 2.3 Nur bestätigte Kampfdaten an den Erzähler (G3)

- Die Farbzeile `LAST COMMENTARY THE PLAYER READ` ist aus `combatSinceBlock` entfernt.
- Der volle Erzähler erhält nur die gebuchten Schritte, Buchungen, das Kampfende, die Beute und die Kampfzeit.
- Der Kommentar steht weiter im Record (`combat_local.comment`) und im Panel. Er wird nie extrahiert und erreicht weder Erzähler noch Extractor.
- Innerhalb des Kommentarpfads bleibt `THE LAST COMMENTARY`, damit ein Kommentar sich nicht wiederholt. Das ist Kommentar zu Kommentar und keine Weltwahrheit.

**Prüfung:**
- `kampfregie3` (adaptiv s09): keine Kommentarzeile und kein Kommentartext im Erzählerkontext, der Kommentar steht im Record
- ST `commentNotToNarrator`, `adaptiveEndTold`

**Voller Kontext für persönliche Konflikte:** Ein voll erzählter Zug in `adaptive` hat dieselben Kontextabschnitte wie `narrated`. Hinzu kommen nur `COMBAT SINCE THE LAST REPLY`, `COMBAT BEAT` und `LENGTH`; geprüft an s07, Boss erzählt. Welche Personenblöcke im Kampf erscheinen, bestimmt unverändert die Kontextregistrierung des Produkts. So ist `KNOWN PEOPLE` in der Situation `combat` mit 0 gewichtet; das ist eine bestehende Produktentscheidung und nicht Teil dieser Korrektur.

### 2.4 Kommentarqualität (G4)

**Aussehen einer Person:**
- Neu: die Rolle (`descriptors[0]`) und der erste Teil des Aussehens, gekürzt vor einem Partizip mit Fortsetzung.
- Das Aussehen stammt aus der ersten Begegnung und enthält oft, was die Person dort tat.

| vorher | jetzt |
|---|---|
| wiry man lounging on a bench by the contract board, wears mail | adventurer, wiry man |
| woman with a bow, does the thinking, quick to complain | adventurer, woman with a bow |
| lean man in a patched leather jerkin, smell of cheap ale about him, dice cup in hand | adventurer, lean man in a patched leather jerkin |

**Grenze:** Eine Situation ohne Partizip im ersten Teil bleibt stehen. In s09 ist das einmal der Fall: „bandit, stayed by the cart“.

**Überschrift:**
- Eine Quittung mit Kommentar heißt `[SYSTEM // COMBAT — local round, short commentary]` (`commentedPanel`, gesetzt in `postPanel`).
- Ohne Kommentar, also auch fail-soft, bleibt `local round, no narration`.

![Kommentar mit neuer Überschrift](bilder/k3-gpt-commentary-r1-after.jpg)

*s09 `commentary` Runde 1 in der Sandbox. Die Prosa stammt vom Mock.*

## 3. Prüfresultate

| Prüfung | Ergebnis | Status |
|---|---|---|
| `kampfregie` / `kampfregie2` / `kampfregie3` (3 neue Tests, 3 Erwartungen angepasst; [Protokoll](daten/stufe3_gpt_gezielte_tests.txt)) | 11/11, 12/12, 15/15 = **38/38** | vollständig geprüft |
| Gegenproben: Kampfzeit ohne Verrechnung, soziale Erkennung ohne `roundEncounter` | beide neuen Tests scheitern ohne die Korrektur | vollständig geprüft |
| SillyTavern-Sandbox `kommentar_probe.mjs` (ST 1.19.1, isoliert, Mock; [Daten](daten/stufe3_gpt_sandbox_probe.json)) | **18/18** | teilweise geprüft (Mock, n = 1) |
| Kontextabschnitte `adaptive` (C) gegenüber `narrated` | gleich, plus Kampfblock | vollständig geprüft (s07) |
| Nachbardateien, vollständige Suite, Replay-Auswertung | nicht ausgeführt (auftragsgemäß). Die neuen Parameter wirken nur mit unerzählten lokalen Runden bzw. ohne Encounter vor und nach der Runde, sonst gelten ihre Standardwerte 0 bzw. `null`. | – |
| Erzählqualität, Wartezeit | – | **offen** (Naturtest) |

## 4. Abschluss der Kampfforschung III

**Stand der Entscheidungen** ([10 §9](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#9-entscheidungen-dieser-stufe)):

| # | Stand |
|---|---|
| E18 | Kommentar als Stimme B: **übernommen** (innerhalb von `adaptive`) |
| E19 | Routine-Enden: **kommentiert** (Designrichtung des Nutzers) |
| E20 | `adaptive` ist der **bevorzugte künftige Standard**; bis zur Integration bleibt der Build auf `narrated` |
| E21 | Spielerseitig `narrated`, `adaptive`, `mechanical`; `hybrid`, `hybrid_strict` und `commentary` bleiben Tabellenzeilen |
| E22 | einheitliche Kampfzeit in allen Modi: umgesetzt, mit der Verrechnung aus §2.1 |
| E23 | Goblins und humanoide Gegner als „denkend“: unverändert, im Spiel beobachten |
| E24 | Kommentar blockierend: **beibehalten**, später beobachten |

**Für die gesonderte Integration** gilt der Kandidat `experiment/combat-commentary` @ `9b011d93`. Vorher zu klären:
- Kanonregel E3 in der Fassung mit drei Stimmen
- Verluste an Weltbeiträgen an kommentierten Enden (E11/E19), bewusst hingenommen
- die offenen Grenzen aus §2.1, §2.4 und [10 §7.2](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#72-risiken-und-nachteile)

Die Kampfforschung III ist damit abgeschlossen.

**Nachtrag:** Der Fachplan für die Übernahme steht in [12](12_FACHPLAN_IMPLEMENTIERUNG.md). Er klärt die drei Punkte oben in [§8](12_FACHPLAN_IMPLEMENTIERUNG.md#8-nutzerentscheidungen) (N1) und [§4](12_FACHPLAN_IMPLEMENTIERUNG.md#4-korrekturen-verbindliche-regeln).

| Commit | Inhalt |
|---|---|
| `941c9422` … `27c9fdc6` | Kapitel 10 |
| `9b011d93` | Korrekturen nach dem GPT-Gegenreview (dieses Kapitel): 7 Dateien, +138/−28 |
