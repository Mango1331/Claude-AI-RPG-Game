# User20 · T1–23 auf .270 · unabhängiger Gegenreview (Claude)

29.11.2026 · Produkt `5ae062b93819102ac056a87f4a4e15c6f1f6749c` (Build 4.3.0-c.6.6.270) · GLM-5.3-Flash

Ergänzt den [GPT-Zwischenreview](REVIEW_01_270.md) und das [Spielerfeedback](PLAYER_FEEDBACK.txt). Der Dateiname folgt dem Usertest-Ablauf.

Für diesen Review gab es keine Produktänderung, keinen Providerrequest und keine Änderung am persönlichen ST-Profil. Die Probekorrektur in §2.5 lief nur in einer lokalen Wegwerfkopie. Skripte: [claude_gegenreview/](claude_gegenreview/README.md).

**Einordnung der Aussagen:**

| Kennzeichnung | Bedeutung |
|---|---|
| **bestätigt** | offline reproduziert oder an Code und Originaldaten nachgewiesen |
| **plausibel** | passt zu Prompt und Code, aber ohne Modellprobe nicht isoliert bewiesen |
| **Korrektur** | weicht vom GPT-Review ab |
| **Designidee** | braucht eine Nutzerentscheidung |

## Kurzfassung

- **R3, Rückweg:** Alle drei Teile sind **bestätigt**, und jeder hat eine eigene, allgemeine Ursache:
  1. Der Narrator bekommt **widersprüchliche Anweisungen**. Die Zeile „THE WAY“ nennt den Halt. Daneben stehen unabhängig davon „Carry the way forward … until he arrives“, das Konditional für die Abgabe und „THE ROAD … uneventful“.
  2. Die Erzählung beschreibt den Weg über den Halt hinaus. Die Minuten dieses Wegs werden **trotzdem gebucht**: Die Ankunft wird auf den Halt umgelenkt, ihre Reisezeit bleibt aber an ihr hängen.
  3. Eine **Falle eines anderen Ortes**, per ID benannt, wird am aktuellen Ort **neu angelegt** (feat.2).
- **Abrechnung:** Auszahlung, Questfortschritt und die Ablehnungen in T23 sind korrekt.
- **Planner:** Dessen Wahl von s3 entscheidet nichts. Jeder Weg hinaus führt durch s2.
- **Probekorrektur** für 2. und 3. (zwei kleine allgemeine Regeln, nur lokal):
  - Das User20-Replay ist in 45 von 47 Schritten gleich. M50 ändert sich wie beabsichtigt (Endzeit 13:55 statt 15:15, keine feat.2), M52 nur in der Uhrzeit.
  - Die volle Testsuite besteht 3702 von 3702.
  - Teil 1 (Anweisungen an den Narrator) ist nur ohne Modellprobe begründbar.
- **R2 und die Frage im Feedback:** PULSE unterbricht eine Rast mitten drin, aber nur bei Ereignissen, die an diesem Ort unterbrechen dürfen. Im Dungeon ist das nur „danger“. Eine Spur wie in T13 unterbricht nie und wird beim Hinsetzen oder am Ende erzählt. Das ist kein Defekt, sondern die Regel.
- **R1 und UI-01:**
  - Zugestimmt.
  - Neuer Befund: Die Zugkarte des UI-01-Prototyps zeigt für M50 den richtigen Ort und +1 h 35 min. Sie zeigt aber **nicht** „Guild hall nicht erreicht“ und „Auftrag nicht abgegeben“. Genau diese Anzeige hätte dem Spieler T23 erspart.
- **R4:**
  - **Korrektur:** Das Messer ist im Inventar, nur der Bronzestreifen blieb im Kästchen.
  - Die Laterne ist bestätigt: Sie wurde nie erworben, die Erzählung nutzt sie trotzdem.

## 1. Quellen und Reproduktion

- **ST-Log:** `restore_log.py` stellt den Log aus den 20 Teilen her (7.008.162 Bytes, Prüfsummen wie im Manifest). Die Ausgabe liegt nur lokal.
- **Zuordnung:** `st_answers20.py` ordnet alle **55 physischen Requests** zu: 12 Planner, 1 Board, 21 Narrationen (alle textgleich geprüft), 21 Extraktionen, keine Reparatur. Die Prompttokens stimmen mit den Records überein.
- **Originalgetreue Reproduktion:** `replay20.mjs` spielt alle archivierten Antworten durch die echte Runtime auf `5ae062b9`. **47 von 47 Verarbeitungsschritten liefern dieselben Ereignisse**, ohne Foldfehler. Endstand ist `loc.old_crown_catacombs.l1_s2`, Minute 915.
- **Wartezeiten** (Median/Max):

  | Aufruf | Median | Max |
  |---|---|---|
  | Planner | 6,2 s | 29,7 s |
  | Narration | 26,6 s | 49,3 s |
  | Extraktion | 23,5 s | 64,3 s |

  8 typisierte HUD-Eingaben und `#rest` liefen ohne Planner (wie im GPT-Review).

## 2. R3: Rückweg T22 (M49/M50) und Folge T23

**Ausgangslage** (`states20.mjs`, M48):
- Alaric steht in `l1_s4`, dem Ende von Ebene 1.
- Der Weg hinaus führt s4 → s3 → s2 → s1 → Tor.
- In s2 liegt seit T14 die verborgene Falle `feat.1` (trigger enter).
- Der Auftrag ist `active`/READY.

**Planner:**
- seq1 GO s3, seq2 GO Guild hall, seq3 `quest.turn_in` als Konditional bei Ankunft.
- Die Engine autorisiert beide GOs. Für seq2 berechnet sie den Halt `stop = l1_s2`. Grundlage ist `firstStop`, das nur verborgene, aktive Fallen auf dem Weg betrachtet (`dungeon.js:309`). Der Fallenwurf ist schon vor der Erzählung entschieden: d100 = 10, Erfolg.
- PULSE würfelt nicht (`dungeon_leg`).

### 2.1 Widersprüchliche Anweisungen an den Narrator: bestätigt (Prompt), Wirkung plausibel

Der Narrator-Request von M50 enthält nebeneinander:
- „2. GOES — to Adventurers' Guild hall … Carry the way forward in this reply until he arrives …“ (`commands.js:889`, gesetzt nach dem Modus der GO, **ohne Blick auf `go.stop`**);
- „3. TURNS IN, when he reaches the Guild hall … on actual arrival the Guild pays 90 cp“;
- „THE WAY — … the walk stops in part 2 of level 1 … goes on only by his next decision“ (`commands.js:876`);
- „THE ROAD — this leg toward Adventurers' Guild hall is uneventful … carry the travel forward until he arrives“ (`commands.js:336`, ebenfalls ohne Blick auf den Halt).

Drei Zeilen treiben zum Ziel, eine hält an. Der Narrator folgt der Mehrheit. Den Fallenerfolg erzählt er korrekt, danach erzählt er weiter bis zur Auszahlung. Ohne Modellprobe ist das als Ursache plausibel, nicht isoliert bewiesen.

**Gegenprobe A** (`probe20_plan.mjs`): Dieselbe Lage mit einer einzigen GO „Zum Ausgang“, so wie UI-1 sie anbietet.
- Der Halt in s2 bleibt.
- Die Anweisungen sind aber **widerspruchsfrei**: „Follow the established way to the chosen place or its actual obstruction“ und „THE WAY … stops in part 2“. Es gibt keine Zeile „until he arrives“, keine Straße und kein Abgabe-Konditional.

### 2.2 Gebuchte Zeit über den Halt hinaus: bestätigt

**Reihenfolge der Ereignisse in M50:**
1. +15 min, Ankunft s3;
2. `feature.set feat.2`;
3. +20 min („through part 1 and out the entry stair“);
4. +60 min („the road back to Alderwatch“);
5. `scene.moved` nach s2, Fallenprüfung, feat.1 `disabled`.

**Ursache:**
- `viaStop` (`world.js:2886`) lenkt die gemeldete Ankunft in der Guild hall auf den Halt s2 um.
- Die Reiseminuten vor einer gemeldeten Ankunft sind aber schon an genau diese Ankunft gebunden (`pendingRoadTime`, `world.js:1325`). Beim Umzug werden sie vollständig gebucht (`world.js:3233`).
- Der Halt verkürzt den Ort, aber nicht die Zeit.
- **Folge:** 95 statt 15 Minuten, Uhr 15:15 statt 13:55, MP-Erholung unterwegs 72 statt 61.

### 2.3 Doppelte Falle feat.2: bestätigt

Der Extraktor nennt die Falle mit ihrer ID `feat.1`, allerdings nach der Ankunft in s3. Der Fall `feature` (`world.js:1863`) erkennt eine ID nur, wenn deren Ort der aktuelle ist. Sonst legt er eine neue Falle mit gleichem Namen an.

**Wirkung:**
- feat.2 ist sichtbar und aktiv. Sie stoppt keinen Weg (`firstStop` betrachtet nur verborgene Fallen) und sperrt keinen Durchgang (`blockerOf` nur an Wegen).
- Sie ist aber eine falsche Weltangabe in s3, die die Erzählung bei einer Rückkehr wieder aufgreifen kann.
- feat.1 in s2 ist korrekt `disabled`, der Fallenwurf korrekt gebucht.

### 2.4 Was richtig lief

- **Gebucht wurde nichts Falsches:** keine Ankunft in der Guild hall, keine Auszahlung, `cmd.expired` für seq3. Der Auftrag bleibt READY, das Geld bleibt bei 60 cp.
- **T23:** Abgabe und Brett werden korrekt abgelehnt. M52 korrigiert die Erzählung ausdrücklich auf s2.
- **Planner:** seq1 = s3 statt Ausgang ändert nichts am Ergebnis. Auch „Zum Ausgang“ endet in s2 (Gegenprobe A).
- **Fortsetzung** (Gegenprobe B) von M52 mit „aus den Katakomben zur Guild hall, Auftrag abgeben“:
  - kein Halt mehr (feat.1 ist `disabled`);
  - Weg durch s1 als bekannte Räume, Abgabe als Konditional bei Ankunft;
  - kein PULSE-Wurf (`dungeon_leg`).

  Die Fortsetzung ist sauber spielbar, wie der GPT-Review empfiehlt.

### 2.5 Probekorrektur (nur lokal, kein Produkt)

[`probe_fix_r3.diff`](claude_gegenreview/probe_fix_r3.diff), 2 Regeln in `world.js`:
1. **Ankunft auf den Halt umgelenkt:** Die an sie gebundenen erzählten Reiseminuten werden abgelehnt (`past_stop`).
2. **Bekannte Falle eines anderen Ortes**, per ID oder per Namen am Halt dieses Zuges benannt: Sie wird nicht kopiert (`elsewhere`).

**Ergebnis:**
- **User20-Replay:** 45 von 47 Schritten gleich.
- **M50:**
  - nur 15 min, Endzeit 13:55;
  - keine feat.2;
  - Fallenwurf, feat.1 `disabled` und Halt in s2 unverändert.
- **M52:** nur die Minute im Gedächtniseintrag.
- **Testsuite:** 3702 von 3702.

**Offen:**
- Der Weg s3 → s2 bekommt jetzt 0 eigene Minuten. Ein fester kleiner Wert pro Raum wäre zu entscheiden.
- Die historischen Replays außerhalb der Suite sind nicht gelaufen.

**Für die Anweisungen** (2.1) wäre die passende allgemeine Regel:
- Bei `go.stop` entfällt die Zeile „until he arrives“, ebenso THE ROAD und spätere Konditionale.
- Stattdessen steht dort ein Satz „the walk ends in X; Y is not reached in this reply“.

Das lässt sich nur mit Modellproben belegen und ist deshalb hier nicht probiert.

### 2.6 Designidee: Halt bei einer vermiedenen Falle

Die Engine kennt den Ausgang des Fallenwurfs vor der Erzählung. Heute hält jeder Weg an einer verborgenen Falle, auch wenn Alaric ausweicht (Patch 7: „the walk ends there“). Würde der Weg nur bei einem Fehlschlag (Schaden) enden, wäre die Erzählung von M50 im Kern richtig gewesen:
- ausgewichen, weiter;
- Ankunft in der Halle, Abgabe.

Die Zeit- und Featureregeln aus 2.5 wären dann trotzdem nötig. Das ist eine Kanonfrage und deine Entscheidung.

## 3. R1: Angriff unter „Weitere Aktionen/Ziele“

Zugestimmt. Für UI-01 kommen zwei Befunde aus `probe20_ui01.mjs` (Prototyp-Engine) dazu:

- **Zugkarte M50:**
  - Sie zeigt „⌖ part 2 of level 1 · ◷ +1 h 35 min · MP +13“.
  - Sie zeigt aber nicht, dass die Guild hall nicht erreicht und der Auftrag nicht abgegeben wurde. Die Ablehnung ist vom Typ `expected/arrival_evidence` und `cmd.expired`, und beides liest der Prototyp nicht.
  - **Ergänzung für UI-2:** nicht erreichte GO-Ziele (mit dem Halt) und verfallene Konditionale ausdrücklich anzeigen.
- **Wege & Ziele:**
  - Von s4 bietet der Prototyp „part 3 of level 1“, „Zum Ausgang: Old Crown Catacombs“ und „Hinab (unerkundet)“ an. Von s2 aus bietet er „part 1“, „part 3“ und „Zum Ausgang“ an.
  - Die Guild hall erscheint im Dungeon bewusst nicht, es gibt keinen Teleport.
  - Mit UI-1 hätte der Spieler also „Zum Ausgang“ gewählt. Der Halt in s2 käme trotzdem, aber mit widerspruchsfreien Anweisungen (Gegenprobe A).
  - **UI-1 löst R3 nicht allein.** Es ersetzt aber den Mehrfachauftrag, der die Anweisungen widersprüchlich macht.

## 4. R2: Rast und PULSE (deine Frage im Feedback)

**Bestätigt, kein Defekt.** `pulseClaimPause` (`pulse.js:151`) entscheidet das Fenster vor der Buchung der Rast.

Ein offenes Fenster schneidet eine Rast nur ab, wenn seine Art dort unterbrechen darf (`pulse.js:46`):

| Ort | Unterbrechende Arten |
|---|---|
| Dungeon | nur `danger` |
| Draußen | `danger`, `obstacle`, `strange` |
| Straße einer Siedlung | `trouble` |
| Sichere Unterkunft | nie |

Wann die Unterbrechung kommt:
- Ab 30 gebuchten Minuten geschieht sie an einer festen Minute zwischen 15 und M−15. Gebucht werden nur diese Minuten und ihre Erholung.
- Unter 30 Minuten tritt das Ereignis am Ende ein, die Rast ist voll gebucht.

**In T13:**
- Rast im Dungeon, p 15, Wurf 13,04, offen, Art `trace`.
- Das unterbricht nicht: „before he settles or as his rest ends“, die Rast bleibt wie gebucht.
- **Antwort auf deine Frage:** Ja, eine Spur oder ein Fund passiert nie mitten in der Rast. Ein Angriff schon.

Insgesamt gab es 6 Würfe, einer war offen. „filled back up … full“ bei MP 86/140 ist ungenaue Erzählung, mechanisch ist alles korrekt.

## 5. R4: weitere Beobachtungen

- **Korrektur (T21/M48):**
  - Das antlergriffige Messer ist durch die Suche im Inventar (`holder: pc`).
  - Nur der Bronzestreifen blieb im Steinkästchen (`holder: loc …l1_s4`). Das passt zur Erzählung in M50 („The bronze strip stayed in its coffer“).
  - +30 cp sind gebucht.
- **Laterne bestätigt:**
  - Die Schreiberin rät in M14 zu „a lamp or a lantern“.
  - Gekauft oder aufgenommen wurde keine, die Erzählung nutzt aber seitdem eine.
  - Eine geringe Wirkung, kein Patchgrund. Im Inventar-Pane von UI-01 wäre das Fehlen sichtbar.
- **Übrige Punkte:** Skelettgruppe, `creature.new` an der Schwelle und die abgelehnten Positionsdeltas im Kampf liefen im Replay mit denselben Ereignissen. Einzeln nachgeprüft habe ich sie nicht. Der Einschätzung „korrekter Schutz, kein verlorenes Monster“ widerspreche ich nicht.

## 6. Empfehlung

1. **R3 als kleines, allgemeines Paket** nach User20 oder im nächsten Patch, deine Entscheidung:
   - Minuten über den Halt hinaus nicht buchen;
   - bekannte Fallen nicht kopieren;
   - Anweisungen beim Halt widerspruchsfrei machen.

   Das sind keine sprachlichen Sonderregeln, sondern Zustandsintegrität und Konsistenz der Anweisungen. Die Probe zeigt, dass die ersten beiden Regeln nichts Bestehendes brechen. Die dritte braucht eine Narrationsprobe.
2. **Designentscheidung 2.6:** Halt nur bei misslungener Falle?
3. **UI-2 (Zugkarte):** nicht erreichte Ziele und verfallene Konditionale anzeigen. Ich nehme das in die UI-01-Abnahmematrix auf. R1 und R3 gehören in die Reisefallmatrix.
4. **User20 fortsetzen** wie in Gegenprobe B, ohne M50 zu editieren.
5. **Keine PULSE-Änderung.** Der fehlende PULSE-Wurf auf dem Rückweg aus einem Dungeon (`dungeon_leg`) ist eine bestehende Regel. Ich halte ihn hier nur als Beobachtung fest.
