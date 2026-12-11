# D4 – Bergungsaufträge: der Gegenstand zählt, nicht der Ort (Variante C)

Stand: Branch `d4-recovery`, Commit `74c12d66` (Basis `be606453`), Worktree `/home/user/lab/wt-d4`.
Kein Push, keine Live- oder bezahlten Läufe, keine OpenRouter-Aufrufe.

## 1. Originale und Ursachen

| Original | Was geschah | Ursache im Code (vor D4) |
|---|---|---|
| M4-G-31012 #7–#9 | Der Extraktor legte am Furt-Ort ein freies „Hessa's gutting knife“ an. #8: Ein einfaches TAKE brachte es zum Helden, `quest.ready` wurde abgelehnt („has not been found“). #9: Die Abgabe wurde verweigert, nur Teilerfolg angeboten. | `anchors.js` `bindAnchorEvents`: Er und der Gegenstand mussten im Suchgebiet stehen (`inScope`). Eine Story-Sache ohne Anker wurde nie gebunden. Außerdem verlangte das volle Ziel REACH des Suchorts. |
| M3-R-32061-T1 #9/#10, #12, #37/#59 | Die Ortsaufteilung legte den Fund auf Bramas Lichtung. Das Buch wurde dort als gewöhnliches Objekt mit `for_quests` gemeldet; der Anker blieb leer. #12: Übergabe an den Schreiber per `give`. #37/#59: doppelte Kerbhölzer/Bücher. | `for_quest` allein band nichts, nur das Ankerfeld band. Gebunden wurde außerdem nur im Suchgebiet. Jede weitere Meldung erzeugte eine Kopie. |
| M3-R-32061 #18/#25 | Story-Hippen, eine davon in Marlas Händen, nicht die reservierte. | Es gab keinen Weg „in den Händen einer anwesenden Person“. |
| M1-G-31012 #10 | Ein ähnliches Hauptbuch. | Schutzfall: Ähnlichkeit allein ist kein Fund. |

## 2. Geprüfte Varianten

- **A – Suchgebiet weiten** (Nachbarorte, Hütten, Kinder des Orts): verworfen. Das wäre ein neues Nähe-/Mikrogeografie-System. Bandit und Fischer bleiben dabei weiter außen vor.
- **B – Auftrag ohne Ort, nur Abgabe zählt**: verworfen. Ohne gebundene Identität drohen Kopien und Doppelabgaben, und eine bloße Erwähnung wäre schon ein Fund.
- **C – gewählt** (Nutzerentscheidung mit Präzisierung):
  - Die Identität bleibt die vorhandene: Anker `obj.q.<quest>.<key>` bzw. `bound.self.ref`.
  - Die Suchgebietsprüfung entfällt für Story-Funde eines Quest-Ankers.
  - Die eigene Engine-Suche (`how 'search'`) bleibt an das Gebiet gebunden.
  - Neu ist ein dritter Bindeweg `held`: Ein Story-Gegenstand kommt in diesem Datensatz in seine Hände und trägt den Namen des Auftragsgegenstands.

## 3. Umgesetzte Lösung (Dateien, vorher → nachher)

**`src/v4/anchors.js`**
- Z. 31 vorher: `BIND_HOW = ['object.new','search']`
  → Z. 35 nachher: `['object.new','search','held']`.
- `bindAnchorEvents`, Z. 277 vorher: `if (!inScope(s,id,at,{contract})) → "is not to be found at …"`
  → Z. 286–287 nachher: `anywhere = a.owner?.kind==='quest' && how!=='search'`. Die Prüfung greift nur noch, wenn `!anywhere`.
- Z. 282 vorher: zusätzlich `!inScope(s,id,where.loc)` → nachher dieselbe Prüfung, ebenfalls nur bei `!anywhere`.
- **Bleibt:** Der Gegenstand muss dort liegen, wo er ist (Lineage), bei ihm oder bei einer anwesenden Person. Sonst kommt die Meldung „found where he is, not at …“.

**`src/v4/recovery.js` (neu)**
- `contractThings`: offene RECOVER-Gegenstände seiner aktiven v2-Verträge.
- `namesThing`: Kopfwort plus ein weiteres Wort des Namens, oder `for_quest` des Vertrags, oder dieselbe Ware.
- `taggedThing`: liefert die reservierte Identität für eine `for_quest`-Meldung.
- `searchFailedNow`: meldet eine gescheiterte Suche in diesem Zug.
- `heldEvents`: Bindung beim Besitzwechsel zum Helden. Genau ein Kandidat; nicht gekauft, kein Schein, nicht die Plakette, nicht schon gebunden.

**`src/v4/world.js`**
- Z. 4189–4193 (`objectNew`): `for_quest` ohne Ankerfeld bindet die reservierte Identität. Ist sie schon gebunden, ist die Meldung derselbe Gegenstand (`object_identity`), keine Kopie.
- Z. 4328–4336 (`bindReported`): Nach einer gescheiterten Suche in diesem Zug gibt es keinen Story-Fund (`search_failed`) und eine Korrekturzeile.
- Z. 533–534 (`latch`): `heldEvents` vor `latchEvents` im Antwortteil.

**`src/v4/turn.js`**
- Z. 108–110: `heldEvents` vor `latchEvents` im Befehlsteil, also bei seinem eigenen TAKE oder bei einer Übergabe.

**`src/v4/objectives.js` – vereinfachte Regel**
- Neu, Z. 87: `fullTiers(q)`. Enthält ein Vertrag ein RECOVER, fallen REACH-Ziele aus den Alternativen von `tiers.full`. Reine Erreichen-Aufträge bleiben unverändert.
- `goalState`, Z. 88–89 vorher → Z. 103–107 nachher: liest `fullTiers`. Die Leistungsschlüssel kommen aus der gespeicherten Stufe, gefiltert auf erfüllte Ziele. Damit bleibt die Leistung eines REACH erhalten, das er tatsächlich gemacht hat.

**`src/v4/guild.js`**
- Z. 960 → 968: `contractSettlement` nutzt `fullTiers`.
- Z. 698 → 703: `objectiveLine` zeigt am Brett und im Ziel:
  - „(lost at: X; found anywhere, it counts)“;
  - für REACH in einem Bergungsauftrag „(not needed for the full goal)“.
- Die Erzähler-Szenenzeile „(search area: X)“ ist unverändert; es gibt keine Prompt-Änderung.

**`src/v4/unlisted.js`**
- Z. 226 vorher: Ein nicht gefundener Auftragsgegenstand außerhalb des Gebiets wurde immer mit „not found“ abgelehnt.
- Nachher Z. 227–232:
  - Ein gebundener Gegenstand in den Händen einer anwesenden Person ist dieser Gegenstand.
  - Ein offener Gegenstand eines aktiven Vertrags, den die letzte Antwort hier zeigt, geht an die Story (`null`); die Engine erzeugt nichts.
  - Anker ohne aktiven Vertrag bleiben wie bisher.

**`src/ui/model/panes.js`, Z. 52**
- Quest-Fenster: „(verloren bei: X; ein Fund anderswo zählt auch)“ bzw. „(für das volle Ziel nicht nötig)“.

**`tools/replay/mechanical_invariants.mjs`, Z. 79 (Prüfer)**
- Die Bindung eines Quest-Ankers ohne Engine-Suche ist erlaubt, wenn der Gegenstand dort liegt, wo er ist.

**Unverändert**
- Geschlossene Behälter (`shut_in`) und Halt.
- Aktiver Vertrag, Kopfwort-Regel, eine Identität.
- `completeContract` verbraucht den Gegenstand einmal; die zweite Abgabe zahlt nichts.
- Erreichen- und andere Auftragsarten, Engine-Suche im Gebiet, ausdrücklich verlangte Suchproben.

## 4. Rot/Grün

`tests/v4/d4_recovery.test.js` (neu, 5 Tests). Rot wurde auf `be606453` geprüft (`git stash -- src tools`), Grün auf `74c12d66`.

| # | Fall | rot (Basis) | grün |
|---|---|---|---|
| 1 | M4-G-31012 #7/#8: Story-Siegel am Markt, sein TAKE, gebunden (`held`), READY ohne REACH, +90 einmal, verbraucht, zweite Abgabe 0 | FAIL (nie gebunden) | ok |
| 2 | M3-R-32061-T1 #10: `object.new` mit `for_quest` am Markt bindet die reservierte Identität; zweite Meldung `object_identity`, keine Kopie; TAKE → READY | FAIL | ok |
| 3 | Ankerfeld anderswo mit seinem TAKE → gebunden. Schutz: eine Erwähnung, die in der Halle liegt, wird nicht gebunden | FAIL („not to be found at the market square“) | ok |
| 4 | Schutz: Wachssiegel, gekauftes Siegel, gescheiterte Suche (`search_failed`), verschlossene Truhe (`shut_in`), Engine-Suche außerhalb des Gebiets | FAIL (Kopie entstand) | ok |
| 5 | Schutz: Erreichen-Auftrag bleibt ohne REACH unfertig; Bergungsauftrag nur Teilerfolg ohne Gegenstand | ok (Schutzfall, auch auf der Basis grün) | ok |

**Läufe**

| Lauf | Ergebnis |
|---|---|
| `npm run test:core` | 3910/3910 ok, 387 Dateien |
| `npm run test:replay` | OK, 336/336 |

- Erster `test:core`-Lauf: 1 Fehler in `arch4_unlisted.test.js:221` (Anker ohne Vertrag).
- Behoben im Code, nicht im Test: Der D4-Zweig in `unlisted.js` gilt nur für Gegenstände aktiver Verträge (`contractThings`).

**Angepasste Bestandstests** (alte Ortsregel-Erwartungen):
1. `tests/v4/r281_anchor_core.test.js` (~Z. 264): `how:'search'` außerhalb des Gebiets bleibt „not to be found at“; `object.new` außerhalb bindet jetzt ohne Fehler.
2. `tests/v4/r281_contract_v2.test.js` (~Z. 225): Regex des Brett-`goalText` auf den neuen Text.
3. `tests/v4/r281_gr2_anchor.test.js` (~Z. 161/164): „found where he searches for it“ → „found where he is“.
4. `tests/v4/r281_contract_settle.test.js` (~Z. 444 ff.): deutsche Quest-Fenster-Texte, HTML-Zeile und `goalText`-Regex.

## 5. Replay-Abweichungen

- Keine. `test:replay` auf `74c12d66` und auf `be606453` wurde verglichen.
- Die zehn Kampagnenzeilen (Ereigniszahlen, „vs original build same/different“) sind identisch.
- Baseline `b7e4dc9a`: 2235 Fälle, 231 abweichend, alle mit exakter Ausgabe akzeptiert, 0 nicht akzeptiert.
- Referenz: 298 Fälle, 0 offen.
- Es gibt keinen neuen Fingerprint. Keine Replays wurden neu basiert.

## 6. Restrisiken und offene Punkte

- **Gekaufte Gegenstände** binden nicht über Besitz, sondern nur, wenn der Extraktor sie per `for_quest` oder Ankerfeld meldet (z. B. Rückkauf beim Hehler). Der Schutz gegen das Ladenregal-„brass seal“ ist bewusst gewählt. → Offene Nutzerfrage.
- **`give` an den Schreiber statt Abgabe** (M3-R-32061-T1 #12) ist nicht behandelt. Der Gegenstand geht dann an den Schreiber, ohne Abgabe. → Offene Nutzerfrage.
- **Gescheiterte Suche** im selben Zug sperrt jeden Story-Fund dieses Zugs, auch einen, der unabhängig von der Suche erzählt wird. Das ist bewusst streng: Die Engine hat „nichts Neues“ gesagt.
- **Katalog ANCHORS HERE** des Extraktors wurde nicht erweitert. Funde anderswo binden über `for_quest`, das Ankerfeld oder den Besitz. Ein Fund, den der Extraktor ohne `for_quest` und mit abweichendem Namen meldet (nur das Kopfwort, kein weiteres Wort), bindet erst, wenn er in seine Hände kommt und der Name passt. Sonst bleibt es ein gewöhnlicher Gegenstand.
- **Namensabgleich:** Kopfwort plus ein weiteres Wort. Ein Doppelgänger mit beidem (z. B. „brass seal“ einer anderen Person, nicht gekauft) könnte als Fund gelten. Es gibt keine Herkunftsprüfung jenseits von gekauft/Schein.
- **Verträge vor D4** werden zur Lesezeit über `fullTiers` beurteilt: REACH fällt auch bei bereits veröffentlichten Bergungsaufträgen aus dem vollen Ziel. Die Speicherform ist unverändert.
- **Kommentar im Kopf von `unlisted.js`** (§13.6) ist nicht umformuliert. Die Aussage gilt weiter: Die Engine erzeugt den Gegenstand nie selbst.
