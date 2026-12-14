# User31 .289 – Mini-Korrekturpatch und technischer Architekturabschluss

14.12.2026 · Umsetzung und interne Abnahme durch Claude · [Review 01](REVIEW.md) · [Review 02 mit Nutzerfreigabe](snapshot_02/REVIEW.md) · Userfeedback [01](Userfeedback%20Spielgef%C3%BChl(20261214-093818).txt) / [02](snapshot_02/Userfeedback%20Spielgef%C3%BChl(20261214-110915).txt)

**Stand:** Produktkorrekturen auf `experiment/287-architecture-simplification`: Mini-Patch **fbe79bee** auf `9bef629d`, danach Restkorrektur GPT-U31-REST-01 **d53ae656** (§9). Engineversion unverändert `4.3.0-c.6.6.289`, Verträge unverändert. Kein Merge in die reguläre Linie. [GPT-Mini-Patch-Review](GPT_MINIPATCH_REVIEW.md) liegt vor.

**Datenbasis:** Die Originalexporte von User31 (Chat-JSONL, Eventexport, ST-Log) lagen dieser Umsetzung **nicht** vor; der Auftrag nannte sie beigefügt, in der Sitzung kamen keine Dateien an. Grundlage sind die Ereignisangaben der beiden GPT-Reviews und der Code. Alle drei Fälle sind deshalb mechanisch nachgebaut:
- U31-01 und U31-02 auf der User30-Kampagne (Rotte M111/M112: vier Wildschweine der Obstgarten-Population, zwei jung, zwei ausgewachsen);
- U31-04 auf dem Schleich-Fixture `user01_stealth`.

Eine Gegenprüfung an den Originalen bleibt möglich und sinnvoll. Es wurden keine Exporte hochgeladen und keine Modellaufrufe gemacht.

## 1. Ergebnis

| Befund | Ergebnis | Korrektur |
|---|---|---|
| GPT-U31-01 Arcane Wave gegen nicht feindliche Wildschweine | **bestätigt**, schwerer als im HUD sichtbar | ja |
| GPT-U31-02 Identität unmittelbar verfolgter Kreaturen | **bestätigt**, Ursache: Verfolgung wird zu neuem Ort | ja |
| GPT-U31-04 Stealth-Erfolg ohne Ambush beim Ossuary Lord | **Mechanik regelkonform**, keine Engine-Verletzung; Erzähler hält „Detection is PENDING“ nicht ein | nein, Designentscheidung (§4) |
| GPT-U31-03 Klassenentwicklung | untersucht, Ursache der physischen Alternative belegt | nein, Vorschläge (§5) |

## 2. U31-01 – Flächenangriff auf friedliches Wild

**Reproduktion (rot am Stand `9bef629d`):** vier Wildschweine, als „keine Gefahr“ markiert wie in M148 (`entity.updated threat:false`), MEDIUM, unaware.

- `actionBands` gab `[]` zurück: Das HUD meldete „Kein erreichbares Angriffsband“.
- Derselbe Wave-Angriff mit Ziel, also über Freitext oder Planner, traf nur das genannte Tier. Dieses ging als **neutraler** Zuschauer in den Kampf, der sofort endete, mit **0 XP** für den Abschuss.
- Flame Lance auf dasselbe Tier eröffnete dagegen einen normalen Kampf mit dem Tier als Gegner.

Damit war nicht nur die HUD-Auswahl inkonsistent, sondern auch Treffer und Kampferöffnung.

**Ursache:**
- `scene_handles.js tacticalHere`: Seit c.6.6.2 gehört eine Kreatur mit `threat:false` nicht zum feindlichen Feld; die Regel war für Packpferd und Haustiere gedacht. `sideOf` liefert dann `neutral`.
- `action_input.js actionBands` filterte nur `hostile`.
- Die Flächenregel (.148, `skillAreaTarget`) trifft nur Gegner oder ausdrücklich Angegriffene.
- `engine.js` eröffnete Flächenangriffe mit `sideOf`, also mit der Seite `neutral`.
- M192 (neu erzeugte Wildschweine ohne `threat:false`) funktionierte deshalb, M184 (die alten aus M148) nicht. Das erklärt den „keine Ahnung was da anders war“-Befund des Nutzers.

**Korrektur:**
- Neuer Begriff **Wild**: eine Kreatur der Population ihres Habitats, als „keine Gefahr“ markiert, weder verbündet noch in seiner Gruppe.
- Ein bewusst auf Wild gezielter Flächenangriff trifft das Wild derselben Population im gewählten Band und eröffnet den Kampf mit ihnen als Gegnern, wie beim Einzelangriff.
- HUD-Bänder, Vorschau (`previewEncounter`), Treffer vor dem Kampf (`caughtBy`), Treffer im Kampf (`combat.js`) und Kampfseite (`aimedSide`) nutzen dieselbe Funktion.

Code:
- `scene_handles.js` (`quarryOf`, `quarryKin`, `aimedSide`)
- `action_input.js` (Ziel-Merkmal `quarry`, `actionBands`, `previewEncounter`)
- `engine.js` (Seiten, `caughtBy`, `areaLegal`)
- `combat.js` (`explicit`)

**Unverändert:**
- Auf einen Gegner gezielt, bleibt friedliches Wild daneben verschont (.148).
- Packpferd, Ziege und Haustier haben keine Population und sind nie Wild; das Packpferd weicht bei bewusstem Beschuss weiter nur aus (c.6.6.7 G).
- Personen und Verbündete werden nie Wild.
- Ein fehlendes Band wird nie mit Wild gefüllt (`uniqueAreaAim`).
- Reichweiten, Kosten und Balance bleiben, wie sie sind.

## 3. U31-02 – Identität verfolgter Kreaturen

**Unterschied zum funktionierenden Suchpfad:**
- Die gewöhnliche Jagd (M183, `again:true`) findet geflohene Tiere über ihre Fluchtmarke (`left.at` = dieser Ort) wieder.
- Die sofortige Verfolgung „i run after the ones that scattered“ wurde als Weg zu einem neuen Ort „after the scattered boar“ geplant. `world.js madeDestination` legte diesen Ort als Site an. Dort ist `left.at` ein anderer Ort, die Rückkehrregel greift nicht, und die Sau wird neu erzeugt.

**Reproduktion (rot):** Die Rotte flieht (`gone`), danach Verfolgung per GO `{new: "after the scattered boar"}` und eine Antwort mit „a grown sow … the same one that fled you“. Ergebnis: neuer Ort, neue Kreatur `mon.sow`.

**Korrektur:**
1. Ein Weg, dessen Ziel die Verfolgung von Kreaturen ist, die ihm **hier** in diesem oder seinem letzten Zug entkommen sind, legt keinen Ort an (`world.js pursued`):
   - Wortlaut: after, behind, chasing, on the trail of, gefolgt von ihrer Art, oder „them / the ones“ bei nur einer Art.
   - Die Verfolgung wird an Ort und Stelle erzählt.
   - Das Tier, das die Erzählung dort zeigt, ist eines der geflohenen, mit Profil und HP. Das ist die bestehende Patch-5-Rückkehr.
2. Kehren weniger zurück, als geflohen sind, gilt die Altersstufe der Erzählung (ausgewachsen, außer „jung“), sofern genug dieser Stufe flohen. Sonst gilt die BACK-01-Regel wie bisher.
   - Ohne diese Ergänzung wäre im Nachbau ein Ferkel zur „ausgewachsenen Sau“ geworden.
   - Im Nachbau kehrt jetzt `sounder_3` zurück (adult, Level 5, 74 HP, Profil unverändert).

**Unverändert:**
- gewöhnliche neue Orte;
- „after the tinker“ ohne geflohene Kreatur;
- Verfolgung erst zwei Züge später;
- „another boar“ (`more`) als neues Tier;
- Jagdsuche, Populationen und Gruppen.

Es gibt keine pauschale Zusammenführung gleichartiger Kreaturen.

## 4. U31-04 – Stealth bei schleichender Erstanreise

**Reihenfolge (Code):** Ankunft → Bevölkerung des Raums (Antwort-Deltas, Dungeon-Fallback) → Awareness-Zeilen der Antwort → **danach** der Arrival-Stealth-Check (`world.js`: „Only now, after this room's complete population …“).
- Der Erzähler schreibt die Ankunft also immer vor dem Ergebnis.
- Er erhält dazu ausdrücklich: „SNEAKING TRAVEL … Detection is PENDING … Do not invent discovery, guaranteed concealment, Ambush … before the check“ (`commands.js travelManner`).

**Befund M242:**
- Laut Review hat der Erzähler die Entdeckung trotzdem vorweggenommen (Blick, Ansprache). Der Extractor buchte daraufhin `aware`.
- Der Check gelang (76 von 76,19 %). `stealthEvents` setzt einen bereits wachen Beobachter bei Erfolg auf `suspicious`, also kein Ambush in M243.
- Das ist die **bewusst festgelegte .155-Regel**: Test `fix155_sneak_movement`, „155 mixed awareness: existing aware observer becomes suspicious on success, never a free true Ambush“. Dort ist genau dieser Fall abgedeckt, ein in der Ankunftsantwort als wach gemeldeter Beobachter.

**Bewertung:**
- Die Engine rechnet nach geltender Regel, es gibt keine Boss-Sonderregel und keine Boss-Immunität.
- Die Zuständigkeitsverletzung liegt beim Erzähler, der die PENDING-Anweisung nicht einhält. Die Engine übernimmt dessen Meldung nach .155 als vorbestehende Wachheit.
- Ohne Originalexport und ohne Modellaufrufe lässt sich nicht weiter belegen, ob die Wahrnehmung des Bosses plausibel gedeckt war. Seine Behauptung über frühere Tötungen ist keine Wahrnehmung.

**Erprobt und zurückgenommen:** Eine eng begrenzte Variante funktionierte in eigenen Rot-/Grün-Tests. Bei Arrival-Stealth zählt dabei ein `aware`, das eine Zeile derselben Antwort vor dem Check gesetzt hat, nicht als Vorwissen; Erfolg ergibt `unaware`, Ambush wird möglich. Lokales Schleichen und Wachheit aus der Engine bleiben dabei unverändert. Die Variante widerspricht aber der .155-Regel und hätte deren Test geändert. Das ist nach Arbeitsweise eine Nutzerentscheidung, keine Fehlerkorrektur. Sie ist deshalb **nicht** im Commit.

**Offene Designentscheidung (Nutzer):** Soll eine Entdeckung, die die Ankunftsantwort vor dem Check erzählt, bei erfolgreichem Schleichen
- (a) weiter als vorbestehende Wachheit gelten (.155: `suspicious`, kein Ambush), oder
- (b) vom Check überstimmt werden (`unaware`, Ambush möglich)?

Unabhängig davon sollte die UI später „SUCCESS, aber Ziel suspicious → kein Ambush“ deutlich zeigen.

## 5. U31-03 – Klassenentwicklung (Untersuchung, keine Implementierung)

**Was berücksichtigt wird** (`class_growth.js directions`, `feats.js`):

| Quelle | Verwendung |
|---|---|
| Bekannte Skills | Anzahl je Tag (Martial, Defense, Arcane, Precision, Mobility; Control existiert im Inhalt nicht) |
| Tatsächlicher Einsatz | `career.style`: je eingesetztem Skill in einem Kampf jeder Tag plus eine Rolle (`offense` für jeden Angriff, `defense` für Schutzwirkungen, sonst `utility`); Trainingssitzungen zählen ihre Tags |
| Attribute | Investition über 5 × 0,08 plus halbe Passiv-Boni (STR für Offense, VIT für Defense, INT/PER/AGI/WIL nur mit passendem Skill-Tag) |
| Deeds | je Attribut 0,5 |
| Passives | nur Kernattribut-Boni |
| Feats | nur für die Qualität (Rare: Giant Slayer allein oder 3 Feat-Punkte in 2 Kontexten); erste Evolution höchstens Rare |

**Wie Richtung, Qualität und Trait entstehen:**
- **Richtung:** Punktwerte je Richtung, die besten drei. Hybrid ersetzt die dritte bei Arcane plus Martial- oder Precision-Einsatz. Endurance kommt dazu, wenn nur eine Richtung übrig bleibt.
- **Trait:** feste Bausteine je Richtung im Budget der Qualität (Rare: Offensivwert +12, Kosten −15 %, Pool +35).
- **Engine bestimmt:** Richtung, Qualität, Trait und Zahlen.
- **Modell gestaltet:** nur Name und Flavor, validiert; ohne Modell gilt „Arcane Mage“ usw.

**Warum der Mage eine physische Alternative bekam:**
- Jeder Angriffszauber zählt zusätzlich als Rolle `offense`, Gewicht 4.
- Die Richtung `offense` hat aber einen rein physischen Trait: ATK, Martial-STA-Kosten, max STA.
- Ein reiner Zauberer erzeugt damit fast zwangsläufig „Battlecaster's Resolve“ (19 Arcane- und 19 Offense-Einsätze), die für ihn praktisch wertlos ist.
- Das ist technisch beabsichtigt, fachlich aber eine Fehlabbildung: Rolle und Ressource werden vermischt.
- Weitere Lücken:
  - `control` ist im Inhalt mangels Control-Tag nicht erreichbar.
  - Precision ist für Mages nicht erreichbar.
  - Elemente bzw. Aspekte, etwa Feuer bei Flame Lance, spielen keine Rolle.

**Vorschläge** (aus Sicht eines RPG-Designers, zur Besprechung):
1. **Angriffsrolle der Ressource zuordnen:** Offensive Zaubereinsätze stärken arkane Richtungen, Martial-Angriffe die physischen. Die physische Richtung erscheint beim Mage nur bei echtem Waffeneinsatz, dann eher als ehrliche Hybrid-Option.
2. **Spezialisierungen innerhalb einer Spielweise:** Ein reiner Zauberer sollte zwei bis drei verschiedene arkane Wege sehen, abgeleitet aus seinem Einsatzmuster:
   - *Evoker:* Flächen- und Schadenszauber, MATK plus Flächenbonus;
   - *Ley-Speicher:* hohe Zauberzahl, max MP und Kosten;
   - *Wardweaver:* Barrieren, MDEF und Barrierenstärke;
   - *Blinkcaster:* Blink, Bewegung und Abwehr im Nahkampf.
3. **Ein Trait mit Spielwirkung statt nur Zahlen:** pro Klasse eine bedingte Wirkung im bestehenden Budget, z. B. „erster Flächenzauber eines Kampfes kostet weniger“ oder „nach Blink +X MATK für den nächsten Zauber“. Dadurch fühlen sich die Optionen verschieden an.
4. **Begründung sichtbar machen:** Jede Option nennt ihre Belege, z. B. „19 Arcane-Einsätze, 6 Barrieren, INT 18“. Der Spieler versteht so, warum sie erscheint.
5. **Tote Richtungen bereinigen:** Control mit Inhalt versehen (Kontrollzauber) oder aus der Liste nehmen; Elemente bzw. Aspekte als spätere Geschmacksrichtung vormerken.

**Offen für den Nutzer:**
- Soll eine bewusst „fremde“ Option als Wendepunkt bleiben, klar gekennzeichnet?
- Wie viele Optionen sollen es sein?
- Sollen bedingte Traits kommen?
- In welchem Patch?

## 6. Tests und Abnahme

**Neue Tests:** `tests/v4/user31_minipatch.test.js`, 5 Tests, **alle rot am Stand `9bef629d`**, grün danach. Gegenproben siehe §2 und §3. Die Gegenproben-Tests sind am alten Stand rot, weil `quarryOf` fehlt bzw. wegen des Jungtier-Falls.

| Prüfung | Ergebnis |
|---|---|
| Betroffene Flächen-, HUD- und Kampftests (90 Dateien) | 953/953 |
| Jagd-, Kreaturen- und Bewegungstests (258 Dateien) | 2705/2705 |
| Stealth-, Ambush- und Awareness-Tests (78 Dateien, nach Rücknahme U31-04) | alle grün, darunter `fix155` und `fix156` |
| `npm run test:release` | **4898/4898** in 538 Dateien (4893 + 5 neue), nichts übersprungen; Korpusvergleiche FEHLER nur wegen der bekannten offenen Fälle (siehe unten) |
| Batch-Replay (2235 Fälle) | 704 verschieden, 447 angenommen, **257 offen** (`state:mechanical` 163, `protocol` 62, `diagnostic` 32), Replayfehler 0; alle 257 Zeilen zeichengleich mit `9bef629d` |
| Modern-Replay (298 Fälle) | 19 offen plus bekannter Fehlerfall `vale-242#34`, Ausgabe zeilengleich mit `9bef629d`; Audit: **0 von 298** Fällen in Ausgabe, Welt oder Ereignissen verschieden |
| ST isoliert (`campaign_current`, `hud_matrix`) | `campaign_current` **77/77**, `hud_matrix` **98/98** (Sandbox `/tmp/avereth-st-sandbox`, SillyTavern 1.19.1, keine persönlichen Daten) |

**Replay-Unterscheidung:** Alle offenen Replayfälle sind historische Abweichungen der Architektur gegenüber der Referenz `b4abc8ab` und bestanden unverändert schon bei `9bef629d` (und `1d47e23a`). Der Mini-Patch erzeugt **keine** neue Abweichung: In keinem aufgezeichneten Fall ändern die neuen Pfade das Ergebnis. Neue Regressionen: keine gefunden.

## 7. Technische Bereitschaft zur Übernahme

- **Git:** Die reguläre Linie `experiment/211-openrouter-helper-single-runner` (`851f6278`) ist Vorfahr des Experimentbranchs: 0 eigene Commits, 146 auf dem Experiment. Eine Übernahme ist ohne Konflikte als Fast-Forward oder als Merge möglich.
- **Spielstände:** Nach der Beta-Regel vom 30.11.2026 gibt es keine Migrationspflicht. Neue Kampagnen auf .289 sind über `campaign_current` (Node und ST isoliert) abgesichert.
- **Verträge:** Planner `plan-c0.8-exp-arch4`, Extractor `extract-6.2-exp-u30`, Deltas `delta-2.2-exp-u30`. Die Kennungen tragen noch „exp“; eine Umbenennung ist optional und hat keine technische Wirkung.

**Konkretes Übernahmehindernis – Replay-Referenz:**
- Die aktive Referenz ist `b4abc8ab` (reguläre Linie).
- Gegen sie bleiben 257 Batch-Abweichungen (state:mechanical 163, protocol 62, diagnostic 32) und 19 Modern-Abweichungen offen, seit .288 unverändert. Es sind Folgen der beschlossenen Architekturänderungen, aber nicht einzeln abgenommen.
- Nach Arbeitsweise schreibt `--rebase` eine neue Referenz nur, wenn nichts offen ist. `test:release` meldet deshalb FEHLER.
- Vor oder bei der Übernahme braucht es eine **Entscheidung**: (a) die offenen Fälle einzeln oder regelbasiert abnehmen, oder (b) beschließen, dass mit der Architekturfreigabe der .289-Stand die neue Referenz wird. Bei (b) folgt ein einmaliger Rebase auf den Übernahmestand mit Protokoll der alten Abweichungen.

**Sonst kein bekanntes technisches Hindernis.** Proven und das E-Brett sind nicht erprobt (Spielabnahme, kein Übernahmehindernis).

**Empfehlung:** Nach der GPT-/Codex-Gegenprüfung dieses Mini-Patches die Replay-Referenzfrage entscheiden und dann übernehmen. Ein Merge erfolgt nur mit ausdrücklicher Nutzerfreigabe.

## 8. Grenzen

- Ohne Originalexporte ist nicht belegt, ob die User31-Wildschweine exakt den Nachbaubedingungen entsprachen (Population, `threat:false`). Laut Review 01 waren sie aus „gleicher Population wild boar“.
- U31-01: Wild ohne Population, etwa ein einzelnes erzähltes Tier außerhalb jeder Population, bleibt für Flächenangriffe neutral wie bisher. Einzelangriffe sind möglich.
- U31-02: Die Verfolgung wird am Wortlaut des Weges erkannt (after, behind, chasing, trail of). Nennt der Planner das Ziel ganz anders, gilt das alte Verhalten. Die erzählte Laufzeit der Verfolgung bucht die Engine nicht als Reise.
- U31-04: keine Änderung; Entscheidung offen (§4).

## 9. Restkorrektur GPT-U31-REST-01 (nach dem GPT-Mini-Patch-Review)

**Befund bestätigt.** Im Original nannte M152 die Sau „wild boar sow“, die geflohene Rotte hieß „wild boar“ (`threat:true`, `more:null`). Die Sau wurde über ihre Familie derselben Population zugeordnet, behielt aber ihren Namen. Die Rückkehrpfade verglichen den Artnamen exakt, deshalb entstand trotz U31-02 ein neues Tier. Der bisherige Test nutzte den Populationsnamen selbst und deckte diese Variante nicht ab.

**Korrektur** (`world.js`, Commit `d53ae656`):
- Die Verfolgung merkt sich die verfolgten Tiere.
- Nur diese dürfen unter einem anderen Namen ihrer Art zurückkehren, und nur, wenn die Erzählung das Tier über seine Familie genau dieser Population zuordnet. Das gilt im Einzel- und im Gruppenpfad.
- Population, Altersstufe, ID, Profil und HP bleiben erhalten; die Altersstufe der Erzählung wird wie bisher beachtet.
- Ohne Verfolgung, bei `more:true`, für tote Tiere und für andere Populationen bleibt der exakte Namensvergleich. Es gibt keine allgemeine Lockerung der Kreaturenidentifikation.

**Tests:** In `user31_minipatch.test.js` ergänzt:
- der Originalfall mit der M152-Zeile, rot am Stand `fbe79bee`, grün danach: zurück kommt das ausgewachsene `sounder_3`, unverändert, Neuladen gleich;
- Gegenproben „ohne Verfolgung“ und „another“: beide bleiben ein neues Tier.

Gezielt ausgeführt: 7/7. Volle Suiten, Replays und ST wurden auf Auftrag nicht wiederholt; sie folgen bei der technischen Konsolidierung.

**Nutzerentscheidungen:** Die Stealth-/Ambush-Regel (.155) bleibt unverändert (U31-04). Die Klassenentwicklung bleibt unverändert (U31-03).

