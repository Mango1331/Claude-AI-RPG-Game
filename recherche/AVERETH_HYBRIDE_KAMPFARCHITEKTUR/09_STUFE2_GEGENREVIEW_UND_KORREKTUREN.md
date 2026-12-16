# 09 · Zweite Stufe: GPT-Gegenreview und technische Fortsetzung

[← Übersicht](README.md)

**Stand:** 16.12.2026.
**Kandidat:** `experiment/hybrid-combat-architecture` @ `c610c7bb`. Das ist `06e4660a` plus eine Kommentarkorrektur. Basis ist die erste Stufe `796b7155`.
**Rahmen:**
- keine Produktintegration
- der Standard bleibt `narrated`
- keine bezahlten Modellaufrufe
- keine vollständige historische Suite und keine Anpassung veralteter Referenzen

**Ergebnis:**
- Alle fünf technischen Korrekturen sind umgesetzt und gezielt geprüft. Dazu gehört der Beuteschutz nach lokalem Kampfende (CS-08), der in der ersten Stufe zurückgestellt war.
- Die vier Kampfmodi bestehen in einer isolierten SillyTavern-Sandbox **32/32 Prüfungen**, jeweils mit Speichern, Neuladen und Regenerate.
- Die gezielten Nachbartests stehen bei **503/507**. Die vier Fehlschläge treten auf `796b7155` identisch auf.

**Neue Abweichung vom Produkt:**
- Die lesbarere Kampferinnerung gilt in **allen** Modi, auch in `narrated`.
- Damit ist `narrated` nicht mehr byte-gleich zu .302. Der einzige Unterschied ist der Text der Kampferinnerung (§5, E16).

---

## 1. Herkunft des Feedbacks

Der Text des GPT-Gegenreviews liegt nicht im Repository. Seine Punkte kamen mit dem Auftrag des Nutzers vom 16.12.2026 und werden hier als dessen Übermittlung behandelt. Der Auftrag übernimmt die Kampfregie mit vier Modi als Entwicklungsrichtung und verlangt:

| # | Punkt (aus dem Auftrag) | Abschnitt |
|---|---|---|
| G1 | Doppelte Beutebuchungen nach mechanischen Kampfenden zuverlässig verhindern | §2 K3 |
| G2 | Questfortschritt, Gildensiegel und Abgabebereitschaft unabhängig von einer erzählten Antwort sicherstellen | §2 K1 |
| G3 | Deterministische Weltbuchungen (Wahrnehmung, Selbstvorstellung, offene Kampfbeitritte) auch bei lokalen Runden ausführen | §2 K1, K2 |
| G4 | Systemzustände aus einer gemeinsamen Quelle erkennen | §2 K4 |
| G5 | Zusammenfassung unerzählter Kämpfe absichern, auch bei mehreren Kampfenden | §2 K5 |
| G6 | Lokale Quittungen deutlich kompakter, die Bühne stärker nutzen | §3.1 |
| G7 | Kürzere Narrationen vorbereiten (etwa 80–120 Wörter, kein starres Limit) | §3.2 |
| G8 | Einfache engine-basierte Kampfzeit prüfen und gegebenenfalls umsetzen | §3.3 |
| G9 | `fightMemory` verständlicher machen | §3.4 |
| G10 | Kontinuität zwischen lokal und erzählt verbessern | §3.5 |
| G11 | Schnittstellen für Ausrüstung und KAMPF-25 berücksichtigen, ohne sie zu implementieren | §4 |

Eine neue umfassende Forschungsrunde fand auftragsgemäß nicht statt.

## 2. Technische Korrekturen

### K1 · Antwortende bei lokalen Runden (G2, G3; früher KR-RT-06, 06 R13/R14, Z-C12)

**Vorher:**
- Eine lokale Runde übersprang das Antwortende (`applyWorld` in `world.js`).
- Gildensiegel, Dungeonebene, Wahrnehmung und Selbstvorstellung warteten bis zur nächsten erzählten Antwort.
- Im mechanischen Modus konnte die Abgabe eines Vertrags deshalb ausbleiben (06 R14).

**Jetzt:**
- `localTurnEnd()` (`combat_director.js`) führt nach jeder lokalen Runde dasselbe Antwortende aus wie eine Antwort, nur mit leerem Bericht (`{expected:{}, deltas:[]}`, keine Prosa).
- Dabei werden gebucht:
  - Synchronisation
  - Fenster
  - Siegel (`object.marked`)
  - Dungeonebene
  - Wahrnehmung (`perceive`)
  - Selbstvorstellung (`selfIntro`)
  - Materialisierung
  - zugesagter Kampf (`openCommitted`)
  - Ausrüstungsbestand
  - Ansprüche und Verwahrung
- Die Events hängen am Spieler-Record der lokalen Runde. Der Eintrag `r.combat_local.world` hält die Weltzeilen fest, `end_ms` die Dauer.
- Die Quittung zeigt die Weltzeilen, etwa `GUILD SEAL — <Vertrag>: READY`, `CONTRACT — …` oder `LEVEL CLEARED — …`. Der nächste erzählte Zug erhält sie in `combat_since` unter „BOOKED AT ITS END (the engine's; already in effect)“.

**Prüfung:**
- `kampfregie2` Test 1, synthetisch: Vertrag s09 mit Jagdgebiet und Lebensraum.
  - Das lokale Ende bucht `time.advanced` und `object.marked` (READY).
  - `contractReady` meldet abgabebereit (4/4).
  - Die Quittung und der nächste Kontext nennen es.
- `kampfregie2` Test 2 als Kontrolle: In `narrated` bucht die Antwort das Siegel genau einmal.
- Das Antwortende dauert 1–19 ms (`end_ms`, Node, s07/s09).

**Grenze:**
- Die Übergabe am Gildenschalter selbst ist nicht ausgeführt. Geprüft ist die Abgabebereitschaft, die dieser Pfad liest.
- Der Vertrag im Fixture s09 ist eine ältere Fassung (`hunt.at` statt `area`, Kreaturen ohne Lebensraum). Er zählt deshalb auch im Produkt 0/4; das ist **vorbestehend** (§7).

**Status:** vollständig geprüft für Siegel, Abgabebereitschaft und Kontext. Teilweise geprüft für Wahrnehmung und Selbstvorstellung: Sie laufen durch denselben Aufruf, ein eigener Test mit lokaler Runde fehlt.

### K2 · Offene Kampfbeitritte und Weltantworten (G3)

- **Kampf öffnet, jemand tritt bei, Korrektur oder Ablehnung:** Liefert das Antwortende einer lokalen Runde eine dieser Weltantworten, wird die Runde **in jedem Modus erzählt** (neuer Beat `world`, Gewicht `always`).
  - Das Probe-Ende wird dann verworfen, und das Antwortende läuft wie immer mit der Antwort.
  - So entsteht keine Doppelbuchung, und der Erzähler kann den Beitritt einführen.
- **Beitritt mitten im Kampf:** Ein zugesagter Beitritt (`pending_combat`) während eines laufenden Kampfs wird schon von der Kampfengine in der nächsten Runde aufgenommen. Synthetisch geprüft: „Ghoul A joined the fight“. `openCommitted` am Antwortende greift nur ohne laufenden Kampf. Hier war keine Änderung nötig.
- **Prüfung:** `kampfregie2` Test 5 (joined, started, Korrektur in `hybrid`, `hybrid_strict`, `mechanical`).
- **Status:** vollständig geprüft (synthetisch).

### K3 · Beuteschutz nach lokalem Kampfende (G1; CS-08, 06 R12)

**Vorher:**
- Endete ein Kampf lokal, wusste die nächste erzählte Antwort nichts von der gebuchten Beute.
- Erzählte sie die Beute, legte der Extraktor neue Stapel an. Das sind doppelte Gegenstände am Ort.

**Jetzt:**
- `r.combat_local.grants` hält die IDs fest, die das lokale Ende gewährte.
- Für die nächste erzählte Antwort sammelt `untoldOf(chat, id)` alle Gaben der unerzählten Kampfenden seit der letzten erzählten Antwort. Sie wirken auf drei Wegen:
  1. **Extraktionsauftrag:** Er enthält die Zeile `ENGINE GRANTED THIS TURN OR IN A FIGHT END SINCE THE LAST REPLY … write no object line for them; if you do, give its id as same_as`.
  2. **Firewall:** `booked.grants` und `engineObjects` erhalten die Namen dieser Gaben. Eine Objektzeile dafür wird mit `engine_booked` abgelehnt.
  3. **Duplikatprüfung:** `engineDuplicate` kennt dieselben IDs.

**Prüfung:**
- `kampfregie2` Test 3: zwei Ablehnungen `engine_booked`; am Ende nur die beiden Engine-Stapel.
- Kontrolle Test 4 (ohne `grants`, wie in Stufe 1): **vier** Stapel, davon zwei Duplikate am Ort.
- In SillyTavern:
  - `mechanicalGrantsNamedToExtractor`: Der echte Extraktionsauftrag nennt `11× F-Rank Gnasher Lizard Scale`, `9× F-Rank Gnasher Lizard Tooth`.
  - `mechanicalNoDuplicateLoot`: Die gescriptete Antwort meldet beide erneut; zweimal `engine_booked`, Objektbestand unverändert.

**Grenze:** Geschützt ist, was die Engine gewährte. Erfindet die Prosa einen *anderen* Gegenstand, gilt der übliche Weg, wie heute auch.

**Status:** vollständig geprüft.

### K4 · Systemzustände aus einer Quelle (G4; 05 §4)

- **Neu: `src/v4/turn_kind.js`.**
  - `SPECIAL_TURN` listet die Sondermarken eines Spieler-Records, je mit Bedeutung: `command`, `action_error`, `target_question`, `own_phase_refused`, `party_call`, `party_calls`.
  - `specialTurn(r)` liefert die erste gesetzte Marke.
  - `panelTurn(r)` erkennt einen Panel-Zug, `toldReply(r)` eine erzählte Antwort.
  - `negotiating()` erkennt Verhandlungen.
- Regie, Runtime (Panelprüfung, Kampfzeit) und Host (`lastToldIndex`) lesen nur noch diese Datei.
- **Prüfung:** `kampfregie2` Test 6.
- **Status:** vollständig geprüft.

### K5 · `combat_since` mit Kappe bei mehreren Kampfenden (G5; Z-K1, KR-RT-07, CS-09, C8)

**Vorher:** Mehrere lokal beendete Kämpfe zwischen zwei Antworten konnten die Kappe (420 Tokens) überschreiten. Die Packung meldete dann nur `overCap`.

**Jetzt** wird in festen Stufen gekürzt, bis der Block passt:
1. Ältere Runden werden auf 6 gekürzt.
2. Frühere Kampfenden werden zu je einer Zeile verdichtet: `The fight ENDED (untold): …; N loot or reward lines, already in his pack (no new find); <Welt>`.
3. Danach werden auch alle Enden verdichtet.
4. Dann werden frühere Kämpfe zu einer Sammelzeile zusammengelegt.
5. Zuletzt greift eine harte Kappe.

Der jüngste Kampf behält sein volles Ende, solange Platz ist.

**Gemessen** (synthetisch, `werkzeuge/stufe2/since_kappe.mjs`):

| lokal beendete Kämpfe | 1 | 2 | 3 | 5 | 8 | 12 |
|---|---|---|---|---|---|---|
| Tokens (Kappe 420) | 323 | 354 | 410 | 401 | 418 | 373 |

**Prüfung:** `kampfregie2` Test 7: 2/3/5/8/12 Kämpfe ≤ 420; bei 3 Kämpfen sind die früheren verdichtet und der letzte vollständig; Sammelzeile bei 8; `cap: 40` wird hart gekappt.

**Status:** vollständig geprüft (synthetisch). Echte Läufe mit mehreren lokalen Kampfenden gibt es nicht.

## 3. Spielgefühl und Performance

### 3.1 Kompakte Quittung, Bühne (G6; E8, C7)

Mit aktiver Bühne zeigt die lokale Quittung:
- je Runde eine Zeile mit den eigenen Schritten
- „down: …“ nur für Gegner, die durch andere fielen
- eine Zeile mit den Pools (HP, MP, STA, eigene Seite, Gegner)
- bei Kampfende `COMBAT END`, `LOOT` in einer Zeile, Kampfzeit und Weltzeilen
- als Schluss `Every step: the stage, Zugbilanz.`

Ohne Bühne bleibt die vollständige Zugtabelle wie bisher, dann ergänzt um Kampfzeit und Weltzeilen.

| Kampf (mechanical, Node) | Runde 1 | Runde 2 |
|---|---|---|
| s07 Ossuary Lord, kompakt / vollständig | 5 / 19 Zeilen | 5 / 13 Zeilen |
| s09 vier Gnasher (Ende in Runde 2), kompakt / vollständig | 6 / 33 Zeilen | 9 / 14 Zeilen |

Beispiel (s07, Runde 1, so auch in SillyTavern):

```
[SYSTEM // COMBAT — local round, no narration]
COMBAT START
R1: Alaric Flame Lance -> Ossuary Lord 161 (MP 451->437)
Alaric 224/275 HP · MP 437/472 · STA 100/100 — his side: Ossen 51/155 — foes: Ossuary Lord 272/540
Every step: the stage, Zugbilanz.
```

**Bühne:** Eine neue Bühnenkomponente gab es nicht. Die Zugbilanz der Bühne (`combat-motion.js`) enthält bereits jeden Schritt, die Belohnungsplatte enthält Beute und XP. Die Quittung verweist dorthin, statt sie zu wiederholen. Eine eigene Komponente brächte keinen Inhalt, den die Bühne nicht schon hat.

**Prüfung:**
- `kampfregie` Test 2: exakte kompakte Quittung.
- `kampfregie2` Test 9: ≤ 10 Zeilen, `LOOT` einzeilig; klassisch mit Initiative und > 20 Zeilen.
- SillyTavern: `hybridReceiptCompact`, `mechanicalEndReceipt`.

**Status:** vollständig geprüft. Ob die Quittung so gut lesbar ist, zeigt erst der Naturtest.

### 3.2 Kürzere Narration (G7)

- In den Regie-Modi erhält ein erzählter Kampfmoment, wenn der letzte Zug ein Kampfzug war, eine Zeile im Block `combat_since`:
  > LENGTH (a told moment of the fight): about 80–120 words is the guide, not a limit; take more only when the moment needs it. The stage has already shown the blows: tell what they mean, not each one again.
- `narrated` erhält sie nicht; dort bleibt der Produktpfad unverändert.
- Es gibt kein `max_tokens` und keine Kürzung. Die Länge legt weiter das ST-Preset fest.
- **Prüfung:** `kampfregie2` Test 12 (hybrid ja, narrated nein); SillyTavern `hybridLengthGuide`, `strictScopeTold` (Zeile vorhanden), `narratedAsProduct` (Zeile fehlt).
- **Status:** umgesetzt und geprüft. Die **Wirkung** auf einen echten Erzähler ist **offen** und wird im Naturtest geklärt.

### 3.3 Kampfzeit (G8; E4)

**Geprüft:**
- Erzählte Kämpfe buchen heute praktisch keine Zeit. In den Fixtures buchte 1 von 31 Kampfantworten 5 min (X-Deckel im Kampf: 10 min).
- Mit lokalen Runden stünde die Uhr ganz.

**Umgesetzt** (`combatClock`):
- Endet ein Kampf in einer Regie-Runde, ob lokal oder erzählt, bucht die Engine `time.advanced {minutes: max(1, ⌈Runden × 10 s / 60⌉), why: 'combat', rounds}`.
- Ein Kampf mit 2 Runden dauert also 1 min, einer mit 12 Runden 2 min.
- Die Quittung zeigt `Fight time: N min (R rounds)`.
- Die Extraktion einer erzählten Endrunde erfährt: „and booked the fight's own time (N min): report no time for the fight itself“.
- Sondermarken (K4) buchen keine Zeit.
- `narrated` bucht weiterhin keine (Produktpfad).

**Begründung:**
- E4 empfahl feste Minuten je Kampf. Abgeleitet aus den Runden ist der Wert genauso einfach und deterministisch und wächst mit dem Kampf.
- 10 s je Runde ist eine Setzung (klassische Rundenlänge), kein Balancing.

**Prüfung:**
- `kampfregie2` Test 8 (Einheit; mechanical +1 min mit Panelzeile; erzählte Endrunde bucht und X hört es).
- SillyTavern: `hybridEndTime` (erzählte Endrunde, 1 Buchung) und `mechanicalEndReceipt` (`minutes` = Buchung = Zeile).

**Status:** vollständig geprüft. Wirkung auf PULSE und Effektdauern: unverändert, die Uhr läuft jetzt nur überhaupt.

### 3.4 Kampferinnerung (G9)

**Vorher:**
- `fightMemory` reihte jedes Gegenüber mit `entityLabel` auf.
- Unbenannte Kreaturen erschienen mit ihrer abgeschnittenen ersten Beschreibung, je Tier einmal: „the long-bodied, grey-brown, the length of a — killed; the long-bodied, …“ (s09, viermal).

**Jetzt** (`foeGroups`, `creatureKind`, `engine.js`):
- Unbenannte Kreaturen einer Art bilden eine Gruppe mit gezählten Schicksalen.
- Name der Art ist ihr Aussehen, wenn das ein kurzer Name derselben Art ist („cellar rat“ für eine Ratte). Sonst ist es die Art.
- Ein mitten im Satz abgeschnittenes Aussehen steht nie für die Art.
- Benannte Gegner und Personen bleiben einzeln.

| Kampf | Erinnerung (Ausschnitt) |
|---|---|
| s09 | `… (Arcane Wave) vs 4 gnasher lizards — killed.` |
| Kellerratten (Test) | `… vs 3 cellar rats — 1 killed, 2 survived.` |
| gemischt | `2 killed, 1 fled`; einzeln `a/an <Art>` |

**Prüfung:**
- `kampfregie2` Test 11 (s09 exakt).
- `combat_targets` (angepasst, §6).
- `c278_npc`, `retrieval_p1`, `r282_k4`, `r282_k6`, `k279_gpt278`, `scenarios/review` grün.

**Status:** vollständig geprüft. Folge für `narrated`: siehe §5.

### 3.5 Kontinuität zwischen lokal und erzählt (G10)

Der nächste erzählte Zug erhält:
- die unerzählten Runden, wie bisher
- die Weltbuchungen der lokalen Runden (K1: „BOOKED IN THESE ROUNDS“ bzw. „AT ITS END“)
- verdichtete frühere Enden (K5)
- die Beute als „already in his pack … no new find“
- die Kampfzeit (über X)
- den Längenhinweis (§3.2)

Die Markierungen (§4) erscheinen in Quittung und Block genau einmal.

Ein erzählter Zug nach einem lokalen Kampfende in SillyTavern (`mechanicalUntoldEndTold`) zeigt im Erzählerkontext:
- „The fight ENDED in these rounds (no reply has told its end): … LEVEL UP -> Level 2 …“
- „LOOT (automatic at the fight's end, already in his pack; it took no time; no new find)“

**Status:** geprüft, was der Erzähler erhält. **Offen**, wie er es aufnimmt (Naturtest).

## 4. Schnittstellen für Ausrüstung und KAMPF-25 (G11)

Beide Systeme sind **nicht** implementiert. Vorbereitet ist ein gemeinsamer Erweiterungspunkt: die **Markierung** an einem Schritt.

```js
// outcome.marks oder records[].marks (combat_director.js, marksOf)
{ id, text, weight?: 'quiet' | 'beat' | 'always', source?: { kind: 'gear' | 'tactic' | …, ref } }
```

- **Ausrüstung** (`recherche/AVERETH_AUSRUESTUNGSFORSCHUNG/05_Machbarkeit.md`, Branch `experiment/gear-research`):
  - Die Forschung verlangt, Ursprung und Verbrauch eines Effekts am auslösenden Ereignis festzuhalten. Bei Relevanz genügt dem Erzähler ein Satz wie „Flutwacht hielt in der Enge stand“.
  - Genau das trägt eine Markierung `{source: {kind: 'gear', ref: <Objekt-ID>}, text: 'Flutwacht held in the narrow passage'}` am Schritt.
  - Mit `quiet` erscheint sie nur in Quittung und Block, mit `beat` macht sie die Runde in `hybrid` erzählt.
- **KAMPF-25** (NPC-Kampf-KI): Eine taktische Entscheidung eines Gegners (Flucht, Aufgeben, Rufen, Zielwechsel) wäre eine Markierung `{source: {kind: 'tactic', ref: <Kampfteilnehmer>}}`. Damit schließt sich die Lücke der NPC-Initiative zwischen Wendepunkten (07 E5), ohne die Regie zu ändern.
- **Anzeige:** Die Quittung zeigt eigene Markierungen hinter dem Schritt (`stepText`) und fremde einzeln. `combat_since` zeigt sie im Rundenschritt. Der Beat `mark` entscheidet über `weight`; ohne Gewicht zählt `beat`, `quiet` erzählt nie.
- **Prüfung:** `kampfregie2` Test 10 (quiet bleibt lokal, beat wird in hybrid erzählt, mechanical bleibt lokal; Block und Quittung zeigen sie einmal).
- **Noch schreibt die Engine keine Markierung.** Der Weg ist bereit, die schreibenden Systeme fehlen.

**Status:** Schnittstelle vollständig geprüft (synthetisch). Die Systeme selbst sind zurückgestellt (auftragsgemäß).

## 5. `narrated` gegenüber dem Produkt

Der Vergleich gegen .302 (`8a79798b`) lief mit `werkzeuge/stufe2/narrated_vergleich.mjs`:
- s07 (3 Runden, Kampf läuft weiter) und s09 (2 Runden, Kampfende)
- je ohne Einstellung und mit `combatNarration: 'narrated'`
- dieselben gescripteten Antworten

Verglichen wurden Kontext, Spieler-Record, Antwort-Record und Kampferinnerung.

| Lauf | Abweichungen |
|---|---|
| s07, ohne und mit Einstellung | keine (bis auf `base_revision`/`action_input_hash`) |
| s09, ohne und mit Einstellung | nur Runde 2: der Text der Kampferinnerung im Record und dessen Zeile im Erzählerkontext |

`base_revision` und `action_input_hash` weichen auch zwischen zwei Läufen von .302 selbst ab: Zeitfelder in den Records gehen in den Präfix-Hash ein. Das ist Rauschen.

**Folge:**
- `narrated` ist **nicht mehr byte-gleich** zu .302, weil die Kampferinnerung (§3.4) in allen Modi gilt.
- Alles andere dieser Stufe wirkt nur in den Regie-Modi: Kampfzeit, Antwortende lokal, Beuteschutz, Längenhinweis, Quittung.
- Der Beuteschutz wirkt technisch auch in `narrated` mit, bleibt dort aber leer, weil es keine lokalen Enden gibt. Das ist durch den Vergleich belegt.
- Für die Integration ist die Kampferinnerung eine eigene Entscheidung (E16, §8). Gespeicherte Chats behalten ihren alten Text, denn die Erinnerung steht im Record. Neue Kämpfe erhalten den neuen.

## 6. Prüfresultate

| Prüfung | Ergebnis | Status |
|---|---|---|
| `tests/v4/kampfregie.test.js` (Stufe 1, Test 2 auf die kompakte Quittung angepasst) | 11/11 | vollständig geprüft |
| `tests/v4/kampfregie2.test.js` (neu) | 12/12 | vollständig geprüft |
| Gezielte Nachbartests: Kampf, Quest/Gilde, Kontext, Weltbuchung/Beute, Party, Replay, Bühne; 56 Dateien ([Liste](daten/stufe2_gezielte_tests.txt)) | **503/507**; die 4 Fehlschläge sind auf `796b7155` identisch (§7) | vollständig geprüft |
| SillyTavern-Sandbox `kampfregie_probe.mjs` (isoliert, ST 1.19.1, Mock, n = 1; [Daten](daten/stufe2_sandbox_probe.json)) | **32/32** | teilweise geprüft (Mock, keine echte Sitzung) |
| `narrated` gegen .302 | gleich bis auf die Kampferinnerung (§5) | vollständig geprüft |
| Vollständige historische Suite, Replay-Migration, Referenzanpassung | nicht ausgeführt (auftragsgemäß) | – |

**Eine angepasste Erwartung:** `tests/unit/combat_targets.test.js` erwartete „the cellar rat — killed“ (eine Zeile je Ratte). Die neue Form „3 cellar rats — 1 killed, 2 survived“ ist gewollt (§3.4). Die Absicht des Tests bleibt erhalten: keine Kampfetiketten in Erinnerung, Fakten oder Ansprüchen. Die Erwartung prüft jetzt `3 cellar rats — … killed`. Es ist der einzige neu verursachte Fehlschlag, und er ist behoben.

### 6.1 SillyTavern: alle vier Modi

Die Sandbox ist markiert (`/tmp/avereth-st-sandbox`). Es gibt keine persönlichen Daten und keinen Anbieter; der Mock-Erzähler antwortet sofort.

| Modus | Lage | Prüfungen | Ergebnis |
|---|---|---|---|
| `hybrid` | s07 Ossuary Lord mit Ossen | Runde 1 lokal ohne jeden Modellaufruf, kompakte Quittung · Speichern und Neuladen mit unerzählter Runde · Regenerate auf das Panel (kommt zurück, kein Aufruf) · Runde 2 erzählt (Beat `champion`, `COMBAT SINCE`, Längenhinweis) · Runde 3 erzähltes Ende mit Kampfzeit · Neuladen · **Regenerate auf das erzählte Ende**: Erzähler 1× neu, Gegner, XP, Objekte und Uhr unverändert | 13/13 |
| `hybrid` mit „Runde erzählen“ | s07 | erzählt; nicht klebrig | 2/2 |
| `hybrid_strict` | s07 mit Ossen | erzählt durch den Umfang (`company`), mit Längenhinweis · Neuladen · Regenerate auf die erzählte Runde ohne Doppelbuchung | 3/3 |
| `mechanical` | s09 vier Gnasher mit Dann und Sera | jede Runde lokal ohne Aufruf · Ende lokal mit `COMBAT END`, `LOOT` einzeilig, `Fight time: 1 min (2 rounds)` · Neuladen · Regenerate auf das Endpanel · danach freier Text: Erzählerkontext mit dem unerzählten Ende, Extraktionsauftrag mit beiden Gaben, Antwort meldet sie erneut, zweimal `engine_booked`, kein neuer Stapel · Neuladen | 9/9 |
| `narrated` | s07 | wie Produkt (kein `combat_since`, kein Längenhinweis, keine Kampfzeit) · Regenerate ohne Doppelbuchung · Neuladen | 3/3 |
| übergreifend | – | kein Schlüssel im Browser, keine unerwarteten Seitenfehler | 2/2 |

**Zeiten in der Sandbox** (Mock, Wandzeit ab Senden bis Ruhe, n = 1; sie zeigen den Hostpfad, kein Modell):

| Zug | Ruhe nach |
|---|---|
| hybrid Runde 1 lokal | 5,8 s |
| mechanical Runde 1 / 2 lokal | 4,5 s / 4,4 s |
| hybrid Runde 2 erzählt | 9,9 s |
| hybrid_strict Runde 1 erzählt | 8,6 s |
| narrated Runde 1 | 10,8 s |

**Grenze:**
- `hybrid_strict` blieb in SillyTavern nicht lokal. Alle Fixture-Kämpfe ohne Begleiter sind Goblins (`minds`) oder Wölfe in den letzten Runden (`closing`, `last`); geprüft mit `werkzeuge/stufe2/strict_lagen.mjs`.
- Der lokale Pfad ist für alle Modi derselbe Code und in SillyTavern mit `hybrid` und `mechanical` geprüft. Die Strict-Entscheidung „allein gegen ein Tier → lokal“ prüft `kampfregie` Test 8 („the mode decides what a beat does“) in Node.

## 7. Vorbestehende Fehler (nur dokumentiert)

| Test / Befund | auf `796b7155` | Bezug zur Kampfregie |
|---|---|---|
| `fix182_quest_status_forms` „.182 P2-5 Rogue T38 kind“ (Zeitbuchung `5 travel`/`15 narration` vertauscht) | identisch | keiner |
| `living_world` „Scarp Hold through the host, mixed encounter“ (erwartet 3, erhalten 0) | identisch | keiner (Produktpfad) |
| `quest_families` „the real walk from the hall takes 15 minutes“ (erhalten 5) | identisch | keiner |
| `r281_context_register` „F5a switch off“ (Digest `b16-rogue-sale#5@1400`) | identisch, schon in Stufe 1 | keiner |
| `r277_places` (nicht in dieser Auswahl) | in Stufe 1 auf .302 identisch | keiner |
| Vertrag im Fixture s09 zählt 0/4 (ältere Vertragsfassung) | identisch | Testdaten; K1 deshalb synthetisch geprüft |
| SillyTavern-Mock: Die erzählte Endrunde in `hybrid` zählt 3 Aufrufe, die der Mock als „narrator“ einordnet | identisch in Stufe 1 | nicht verursacht; Ursache nicht untersucht (der Mock ordnet jeden unbekannten Systemprompt als „narrator“ ein) |

## 8. Entscheidungen dieser Stufe und neue Fragen

| # | Entscheidung / Frage | Stand |
|---|---|---|
| E4 | Kampfzeit | **umgesetzt** als 10 s je Runde, mindestens 1 min, nur in den Regie-Modi; endgültig nach dem Naturtest |
| E8 | Form der Quittung | **umgesetzt**: kompakt mit Bühne, vollständig ohne |
| E10 | `mechanical` erst mit Beuteschutz | Voraussetzung **erfüllt** (K3) |
| E15 (neu) | Wird eine lokale Runde, deren Antwortende einen Kampf öffnet, jemanden aufnimmt oder etwas korrigiert, in jedem Modus erzählt? | **ja** (umgesetzt); auch `mechanical` erzählt dann, weil sonst die Welt ohne Erzählung wüchse |
| E16 (neu) | Kampferinnerung in Gruppen für alle Modi oder nur für die Regie-Modi? | **alle Modi** empfohlen (Lesbarkeitsfehler des Produkts); bricht die Byte-Gleichheit von `narrated` nur im Erinnerungstext, keine Migration nötig |
| E17 (neu) | Längenhinweis auch in `narrated`? | **nein** für jetzt; erst nach dem Naturtest der Regie-Modi |

## 9. Was diese Stufe nicht tut oder zurückstellt

| Punkt | Grund |
|---|---|
| neue Bühnenkomponente | Die Zugbilanz trägt bereits jeden Schritt (§3.1) |
| hartes Längenlimit (`max_tokens`) | Auftrag: Orientierung, kein starres Limit; die Länge bleibt beim ST-Preset |
| Kampfzeit in `narrated` | Der Produktpfad bleibt unverändert; dort bucht X wie bisher |
| Ausrüstungseffekte, NPC-Kampf-KI | auftragsgemäß nur die Schnittstelle (§4) |
| Übergabe am Gildenschalter nach lokalem Ende in SillyTavern | Abgabebereitschaft geprüft, die Übergabe nutzt den unveränderten Gildenpfad |
| Chronik ohne lokale Runden (KR-RT-11), Eröffnungsbasis bei verwundetem Einstieg (Z-K10) | unverändert offen (08 §3) |

## 10. Stand des Experimentierbranchs

| Commit | Inhalt |
|---|---|
| `b6039999` · `5f9d2d4a` · `796b7155` | Stufe 1 ([08](08_PRUEFUNG.md#stand-des-experimentierbranchs)) |
| `06e4660a` | Stufe 2: GPT-Gegenreview umgesetzt (dieses Kapitel) |
| `c610c7bb` | Kommentar zu `marksOf` an das Verhalten angeglichen |

**Umfang:**
- Diff `796b7155` → `06e4660a`: 12 Dateien, +782/−67.
- Gesamt gegenüber .302 (`8a79798b`): 20 Dateien, +1592/−30.
- Darin `combat_director.js` mit 485 Zeilen und `turn_kind.js` mit 41 Zeilen.

**Neu oder geändert in Stufe 2:**
- `src/v4/turn_kind.js` (neu)
- `combat_director.js`
- `runtime.js` (HUD- und Planner-Zweig, Extraktionsauftrag)
- `world.js` und `loot.js` (Beuteschutz)
- `turn.js`
- `host.js` (Längenhinweis, `lastToldIndex`)
- `engine.js` (Kampferinnerung)
- Tests `kampfregie2.test.js` (neu), `kampfregie.test.js`, `combat_targets.test.js`
- Probe `tools/st_live/kampfregie_probe.mjs`
