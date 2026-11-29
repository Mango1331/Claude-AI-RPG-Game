# UI-1 – Fachplan der Etappe 1: Wege & Ziele mit User20 R1/R3 und D8–D11 (29.11.2026)

Ergänzt den [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) (Etappe E1). Grundlage bleibt der [UI-1-Abnahmeplan](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md); dieser Fachplan wiederholt ihn nicht, sondern legt fest, was sich durch D8–D11 und die Aufnahme von User20 R3 ändert, und erweitert die Abnahmematrix.

**Rahmen:** reine Planung. Keine Produktänderung, keine Version, kein Providerrequest. Produktbasis ist .270 (`5ae062b93819102ac056a87f4a4e15c6f1f6749c`, Remote-HEAD geprüft). Alle Zeilenangaben beziehen sich auf diesen Commit; Dateinamen ohne Pfad liegen unter `avereth-engine/src/` oder `src/v4/` (`commands.js` ist `src/v4/commands.js`). Die Gegenproben in §7 liefen offline auf einer losgelösten Kopie.

## 1. Was sich gegenüber dem Abnahmeplan ändert

| Abnahmeplan | Neuer Stand |
|---|---|
| §3: R3a/b/c sind „bekannte Produktdefekte, nicht Teil von UI-1“ | **D8:** R3 ist Teil desselben Produktbuilds. Die Markierung „bekannter Defekt“ in den Fällen 13 und 14 entfällt. |
| §5 Frage 1: kombinierter Rückweg vor oder nach R3 | **D10:** bereits mit UI-1, zusammen mit R3 (§3.2). |
| §5 Frage 2: Beschriftung von Stealth | **D11:** ein Schalter, Beschriftung nach Art des Schritts (§3.4). |
| §5 Frage 3: Reihenfolge R3 und UI-1 | **D8:** ein Build, getrennte Zwischencommits (§6). |
| User20-Gegenreview §2.6: Halt auch bei vermiedener Falle? | **D9:** Nach erfolgreichem Ausweichen geht die autorisierte Reise weiter (§4.4). Beschlossene spätere Kanonänderung; bis zur Umsetzung gilt Patch 7. |

Alle übrigen Festlegungen des Abnahmeplans (§1 Entscheidungen 1–7, §2 UI-R1 bis UI-R6, §3 Abgrenzung, §4 Ebenen P/Z/H) gelten unverändert.

## 2. Umfang der Etappe 1

Ein Produktbuild mit drei getrennt prüfbaren Teilen:

- **Teil A – Reiseauswahl:** Zielquelle, typisierte GO-Auswahl, `#go` auf dieselbe Menge, Panel „Wege & Ziele“, Stealth-Schalter, kombinierter Rückweg.
- **Teil B – User20 R1:** verständlicher Kampfeinstieg außerhalb des Kampfes.
- **Teil C – User20 R3 mit D9:** Narrator-Anweisungen beim Halt, Zeit nur für die zurückgelegte Strecke, Feature-Identität, Fallenlogik.

Nicht enthalten: Tab-Hub, Statusleiste, Zugkarte, Hintergrund, vollständiges Restyle (Folgeetappen des Masterplans).

## 3. Teil A – Fachregeln der Reiseauswahl

### 3.1 Zielquelle

Die Zielquelle `travelOptions(state, content)` bleibt rein lesend und nutzt nur vorhandene Funktionen (Ortsbuch, `routePlaces`, `exitsFrom`, `sectionStep`, `journeyReady`, `scene.approaching`, Auftrags- und Intentziele, `gateState`). Gegenüber dem Prototyp gilt:

1. **Reihenfolge (UI-R3):** Zuerst wird die Lage bestimmt (im Dungeon jenseits des Tors, am Tor, in einer Siedlung, draußen). Erst danach entstehen Optionen. Die Zeilen „Zurück zum Weg“ und „Weiter nach …“ entstehen nicht mehr vor dieser Bestimmung.
2. **Nur Spielerwissen:** Die Zielquelle liest keine verborgenen Features und ruft `firstStop` nicht auf. Ob auf einem Weg eine verborgene Falle liegt, darf Angebot, Reihenfolge, Beschriftung und Sperrzustand einer Option nicht beeinflussen (Fall 38).
3. **Bekannte Sperrgründe:** Eine Option ist deaktiviert und nennt den Grund, wenn dieser dem Spieler bekannt ist:
   - versperrter bekannter Weg (`blockerOf`, nur nicht verborgene Features);
   - Weg durch einen Raum, in dem er lebende Kreaturen zurückließ (`wayBetween` liefert `danger`; heute fragt der Handler dort zurück, `commands.js:517`);
   - versiegelte Ebene (`sectionStep`/`sealRefusal`);
   - Tor nur für Gildenmitglieder oder voll (`gateState`, `living.js:473`).

   Alles andere entscheidet wie bisher der Handler beim Senden.

### 3.2 Kombinierter Rückweg aus dem Dungeon (D10)

**Angebot.** Steht Alaric in einem Dungeon jenseits des Tors, gibt es neben den bekannten Ausgängen und „Zum Ausgang“ eine kurze Gruppe „Hinaus und weiter“. Sie enthält höchstens vier Ziele, nur aus vorhandenen Quellen und in dieser Reihenfolge:

1. das Ziel der laufenden Reise (`scene.approaching`);
2. Orte aktiver oder pausierter Ziele (`intents`);
3. eine bekannte Gildenhalle, wenn ein Vertrag abgabebereit ist (`contractReady`): die der Siedlung, von der er aufgebrochen ist, sonst die Halle, an der er den Vertrag annahm. Abgeben kann er an jeder Halle;
4. der Ort, von dem er zum Dungeon aufgebrochen ist (jüngster Eintrag aus `routePlaces` außerhalb des Dungeons).

Räume erscheinen nie als Fernziel. Alle übrigen Orte wählt er nach „Zum Ausgang“ am Tor.

**Bedingung.** Die Option ist aktiv, wenn `wayBetween(hier, Tor)` einen Weg liefert. Bei bekanntem Blocker oder bekannter Gefahr ist sie deaktiviert mit Grund (§3.1). Ist ein Blocker selbst verborgen, bleibt die Option aktiv und der Handler entscheidet beim Senden (`blockerOf` prüft die Verborgenheit nicht selbst). Die Wegprüfung selbst bleibt die des GO-Handlers (`dungeonGo`, `commands.js:475`).

**Ausführung.** Die Option ist eine einzige GO zum Fernziel. Der Handler führt sie über die bekannten Räume hinaus (belegt: User20 M49 seq 2 und Gegenprobe §7). Halt, Zeit, Ankunft, Party und Gebühren entscheidet der unveränderte Handler zusammen mit Teil C.

**Keine Folgeautomatik.** Die Option gibt nichts ab und nimmt nichts an. Eine Abgabe ist eine eigene Handlung in der Halle oder im gemischten Modus ein Konditional der Ankunft (Fall 14).

> **Spielmechanisch relevant (bestehende Regel, keine Änderung):** Eine Reise, die im Inneren eines Living Dungeons beginnt, öffnet kein PULSE-Fenster (`pulse.js:425`, Grund `dungeon_leg`). Das gilt heute schon für den Freitext (User20 M49) und damit auch für den Überlandteil des kombinierten Rückwegs. Wer dagegen erst „Zum Ausgang“ wählt und am Tor neu aufbricht, reist mit dem normalen Reisefenster. Der Button macht den fensterlosen Weg bequemer erreichbar. UI-1 ändert daran nichts (D10: die bestehende Wegprüfung bleibt maßgeblich). Ob der Überlandteil künftig ein Fenster bekommen soll, steht als Frage F1 in der [Entscheidungsvorlage](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md).

### 3.3 Typisierte Auswahl, `#go` und Eingabemodi

Unverändert nach Abnahmeplan §2 (UI-R1, UI-R2):

- Auswahltyp `go` im bestehenden `action_input` mit `move`, `to`, `gate`, `enter`, `stealth`, `label`. Er wird beim Wählen und beim Senden gegen die aktuelle Zielmenge geprüft und auf dieselbe GO bzw. `journey.continue` abgesenkt.
- `#go <id>` wählt die eine nicht gesperrte Option mit diesem Ziel (außen das Tor, am Tor das Eintreten, innen auch das Fernziel des kombinierten Rückwegs). Keine Option: Ablehnung ohne Zug. `knownRoutes` entfällt als Prüfmenge.
- Ein Klick erzeugt nur einen Entwurf. Standard der Reiseauswahl ist `hud_roleplay` (kein Planner-Aufruf), `hud_free` bleibt wählbar. Die allgemeine Nutzerpräferenz `actionTextMode` für Kampf und Handel wird nicht umgestellt.
- `hud_free`: Bindungsvergleich für `go` nur über `type` und `to`, für `journey.continue` nur über `type`. Der gebundene Befehl wird durch den Host-Befehl der geprüften Option ersetzt, `seq` und `needs` bleiben. Eine zweite GO zum selben Ziel oder eine weitere `journey.continue` wird abgelehnt.

**Technische Festlegung:** Die Rückübernahme wird nicht als zweiter Sonderfall neben dem Handel gebaut, sondern als eine Stelle für „hostgeführte“ Auswahltypen (`trade.*`, `go`). Das ist ein kleiner Umbau von `runtime.js:486–497` ohne Änderung am Planner und erspart den erneuten Umbau in UI-3.

### 3.4 Stealth (D11)

- **Ein Schalter.** Er steht in der Zeile der gewählten Reise, weil seine Bedeutung vom gewählten Schritt abhängt. Im Panel selbst gibt es keinen zweiten.
- **Beschriftung und `scope` setzt der Host** nach derselben Unterscheidung, mit der der Handler die Zeitgrenze wählt (`commands.js:812–813`):

  | Schritt | Beschriftung | `manner` |
  |---|---|---|
  | Ziel in derselben Siedlung, bekannter Ausgang oder „Zum Ausgang“ im selben Dungeon, nächster oder unterer Abschnitt, Eintreten am Tor | „Leise gehen“ | `{kind:'stealth', scope:'action'}` |
  | Ziel außerhalb der Siedlung, „Zum Tor“ von außen, Fortsetzung der Reise, kombinierter Rückweg | „Leise ankommen“ | `{kind:'stealth', scope:'destination'}` |

- **Grenzen wie im Planner-Vertrag:** nur außerhalb des Kampfes, nur eine Reiseetappe. Im gemischten Modus prüft der Host die Regel „eine Etappe je Stealth-Bewegung“ (`planner.js:699`) nach der Rückübernahme selbst, weil er `manner` erst dann anhängt.
- Kein garantierter Erfolg. Die Entdeckung prüft die Engine nach der bestätigten Ankunft.

### 3.5 Tor, Eintritt, Gebühr und Zugang

- „Zum Tor: X“ (von außen, `gateFirst`) und „Eintreten“ (am Tor) bleiben getrennte Optionen. Eine Reise ist nie Zustimmung zum Eintritt oder zur Gebühr.
- Die Karte „Eintreten“ zeigt die bekannten Bedingungen aus `gateState`: fällige Gebühr, Erlass durch einen Vertrag, bezahlter Pass, „nur für Gildenmitglieder“, „voll“.
- Ist eine Gebühr fällig, antwortet die Engine wie heute mit `ENTRY FEE` und dem einen Angebot des Tors (`offer.gate.<Dungeon>`, `living.js:502`). Bezahlt wird über den bestehenden Weg. UI-1 fügt keine eigene Zahlungsfläche hinzu; eine typisierte Zustimmung zu diesem Angebot gehört zu UI-3 (Aktionskatalog, Zeile „Torgebühr“).

### 3.6 Unterbrechung, Fortsetzung und Abstecher

Wie Abnahmeplan Fälle 6–8: „Weiter“ ist `journey.continue`, wo die gespeicherte Reise zutrifft, sonst GO zum Ziel. „Zurück zum Weg“ gibt es nur außerhalb des Dungeons. Der Haltort folgt .181/.270.

### 3.7 Party

Das Panel zeigt, wer folgt und wer wartet. Folgende reisen nach den bestehenden Regeln mit, Wartende bleiben. Der Klick ersetzt keine Zustimmung und ändert keinen Partymodus.

## 4. Teil B und C – R1 und R3

### 4.1 R1: Kampfeinstieg außerhalb des Kampfes

Heute stehen die Angriffsfähigkeiten außerhalb des Kampfes unter „Weitere Aktionen / Ziele“ (`action_composer.js:182`).

- Der Bereich heißt außerhalb des Kampfes **„Kampf beginnen“**. Mit anwesenden Feinden ist er sichtbar, sonst zugeklappt und nur vorhanden, wenn es ein angreifbares Ziel gibt. Ohne angreifbares Ziel gibt es ihn nicht.
- Ziel- und Fähigkeitswahl markieren nur. Angegriffen wird erst mit dem gesendeten Entwurf („Aktion senden“).
- „Gegenstände“ bleibt ein eigener Bereich.
- Auswahltypen, Prüfung und Absenkung (`attack`, `phase`) bleiben unverändert. Es geht um Benennung, Gliederung und Sichtbarkeit.

### 4.2 R3a: widerspruchsfreie Narrator-Anweisungen

Heute stehen bei einem Halt drei Zeilen, die zum Ziel treiben, neben einer, die anhält (Gegenprobe §7).

**Regel:** Sobald für einen GO-Schritt ein Halt feststeht (`go.stop`), nennt keine Zeile dieses Zuges mehr die Ankunft am Ziel als Auftrag.

| Zeile | Quelle | bei Halt |
|---|---|---|
| „GOES — … Carry the way forward in this reply until he arrives …“ | `commands.js:888–891` | Fassung ohne „until he arrives“: der Weg endet im Haltraum, das Ziel wird in dieser Antwort nicht erreicht |
| „THE ROAD — this leg … is uneventful … carry the travel forward until he arrives“ | `pulse.js:394` (PULSE-Kampagnen), `commands.js:336` (ältere) | entfällt für diesen Schritt |
| Konditionale der Ankunft („TURNS IN, when he reaches …“, `commands.js:1680`; ebenso Annahme, Aufgabe, Registrierung) | jeweiliger Handler | erhalten den Zusatz, dass das Ziel in dieser Antwort nicht erreicht wird; gebucht wird wie bisher nur bei Ankunft |
| spätere GO-Schritte derselben Nachricht | GO-Handler | werden als „nach dem Halt nicht mehr in dieser Antwort“ ausgewiesen |
| „THE WAY — … the walk stops in …“ | `commands.js:876` | bleibt |

Der User20-Gegenreview nannte für THE ROAD nur `commands.js:336`. In PULSE-Kampagnen wie User20 stammt die Zeile aus `pulse.js:394`; beide Stellen sind anzupassen.

Es kommen keine neuen Regeln für das Modell hinzu, nur andere Fassungen vorhandener Zeilen. Die Wirkung auf die Erzählung lässt sich offline nur am Prompt prüfen (Fall 43). Eine Narrationsprobe mit echtem Modell braucht eine gesonderte Freigabe.

### 4.3 R3b: Zeit nur für die zurückgelegte Strecke

- Wird eine gemeldete Ankunft auf den Halt umgelenkt (`viaStop`, `world.js:2886`), werden die an diese Ankunft gebundenen erzählten Reiseminuten abgelehnt (`past_stop`). Das ist Regel 1 der [Probekorrektur](../testrun_10b/user-20261129-173129-270/claude_gegenreview/probe_fix_r3.diff).
- Minuten bis zum Halt werden wie bisher gebucht.
- Die bestehende Mindestzeit je Zug (`go_min_same_settlement` 15 min, `go_min_elsewhere` 60 min, `world.js:2188–2197`) bleibt. **Es gibt keine neue pauschale Zeit je Dungeonraum.**
- Für eine ganz abgelehnte Ankunft gilt schon heute „No travelled leg was established“ (`world.js:2186`); daran ändert sich nichts.

### 4.4 D9: Fallen auf dem Weg

> **Beschlossene spätere Kanonänderung.** Bis zur Umsetzung gilt Patch 7: Ein Weg durch mehrere Räume endet an der ersten verborgenen Falle, auch wenn Alaric ausweicht. Der geltende Kanon wird erst mit dem freigegebenen Produktpaket angepasst.

**Heute:** `firstStop` (`dungeon.js:309`) liefert den ersten Raum auf dem Weg mit einer verborgenen, aktiven Falle. Der Handler setzt dort `go.stop`, würfelt einmal (`pendingSpring`, `features.js:153`) und sagt dem Narrator „the walk stops“ (`commands.js:868–876`). Der Wurf steht vor der Erzählung fest.

**Künftig:**

1. Der Handler geht die Räume des bekannten Wegs in Reihenfolge durch. An jeder verborgenen, aktiven Falle (Auslöser „enter“ im Raum oder „cross“ auf dem Weg hinein) würfelt er wie bisher.
2. **Erfolg:** kein Halt. Die Falle wird als passiert vorgemerkt, der Weg geht weiter zur nächsten Falle oder zum Ziel.
3. **Fehlschlag:** Halt in diesem Raum wie heute (`go.stop`), mit den Zeilen aus §4.2. Fallen dahinter werden in diesem Zug nicht gewürfelt.
4. **Mehrere Fallen:** jede in Wegreihenfolge, bis zum ersten Fehlschlag. Die Würfelreihenfolge ist damit festgelegt und bei Swipe und Regenerate dieselbe.
5. **Falle am Zielraum:** unverändert (Wurf, Folge bei bestätigter Ankunft).
6. **Der Narrator** erfährt jede passierte Falle mit der vorhandenen Zeile „HIDDEN DANGER, IF HE GETS IN — …“ in der Fassung „he avoids it, unharmed; the walk goes on“.
7. **Andere Haltgründe bleiben:** bekannte Blocker, zurückgelassene Kreaturen, Torprüfung, Siegel, DUNGEON AHEAD, PULSE dort, wo es gilt. „Sofern keine neue Spielerentscheidung erforderlich ist“ heißt: Nur der vermiedene Fallenwurf hält nicht mehr an.

**Buchung nur bei bestätigtem Durchgang:**

- Die Folgen einer passierten Falle (Probe, gefunden, unschädlich) werden gebucht, sobald die Antwort eine Ankunft bestätigt, deren bekannter Weg vom Aufbruchsort den Fallenraum enthält, oder die Ankunft im Fallenraum selbst. Heute greift die Buchung nur bei Ankunft genau im Fallenraum (`world.js:3337`).
- Endet die bestätigte Bewegung vor dem Fallenraum, wird nichts gebucht. Die Falle bleibt verborgen und aktiv, ein späterer Weg würfelt neu.
- Schaden entsteht nur beim Fehlschlag und nur mit der bestätigten Ankunft im Haltraum (wie heute).

### 4.5 R3c: Feature-Identität

Reihenfolge der Zuordnung einer gemeldeten Falle oder eines Hindernisses (`world.js:1863`):

1. **Ausdrückliche ID.** Nennt die Meldung die ID eines vorhandenen Features, ist dieses gemeint. Liegt es am aktuellen Ort, gilt der bisherige Pfad. Liegt es an einem anderen Ort, wird nichts kopiert (`elsewhere`).
2. **Name am aktuellen Ort:** wie bisher dasselbe Feature.
3. **Name an einem Fallenraum dieses Zuges** (Räume der Fallen-Konditionale des Zuges, also Halt oder passierte Fallen): nicht kopiert (`elsewhere`).
4. Sonst entsteht wie bisher ein neues Feature.

Regel 3 ist bewusst eng. Zwei verschiedene Räume dürfen weiterhin je eine gleichnamige Falle haben (Gegenbeispiel in Fall 36).

### 4.6 Keine Abgabe ohne Ankunft

Unverändert und Abnahmefall: Abgabe, Annahme und Auszahlung in der Halle bleiben Konditionale der bestätigten Ankunft. Wird die Halle nicht erreicht, verfällt der Schritt (`cmd.expired`), der Vertrag bleibt abgabebereit und unbezahlt.

## 5. Betroffene Dateien

| Datei (.270) | Eingriff | Teil |
|---|---|---|
| `src/v4/travel_options.js` (neu) | Zielquelle nach §3.1/§3.2, `travelChoice`, `travelCommands` mit `scope` | A |
| `src/action_input.js` | Auswahltyp `go` (Felder, Prüfung, Absenkung); Bindungsvergleich `go`/`journey.continue`; Duplikatregel | A |
| `src/v4/runtime.js` | `#go` über `travelChoice` (`:921–925`); Rückübernahme hostgeführter Auswahltypen (`:486–497`); Host-Nachprüfung der Stealth-Etappe | A |
| `src/v4/planner.js` | ein Satz zur Bindung der Reiseauswahl nach dem Muster der Handelszeile (`:395–397`); sonst unverändert | A |
| `src/action_composer.js` | Panel „Wege & Ziele“ statt „Bekannte Wege“ (`:80–100`); Entwurf über den vorhandenen Weg; Stealth-Schalter in der Auswahlzeile; „Kampf beginnen“ (`:179–182`) | A, B |
| `src/ui/view/components.js` (neu), `style.css` | Tokens, Optionskarte, Tag, Auswahl-Chip, Fokus- und Sperrzustand (nur diese Bausteine, Masterplan §6.3) | A |
| `src/v4/known_routes.js` | `knownRoutes` nicht mehr Prüfmenge von `#go`; `knownRouteTarget` und `explicitJourneyClause` bleiben | A |
| `src/v4/commands.js` | Fallenschleife statt einzelnem `firstStop`-Halt (`:868–877`); Fassungen der GOES-Zeile und der Konditionalzeilen bei Halt (`:888–891`, `:296`, `:1634`, `:1680`, `:1703`); `roadLine` (`:336`) | C |
| `src/v4/dungeon.js` | `firstStop` zu einer geordneten Liste der Fallenräume des Wegs verallgemeinert (`:309`) | C |
| `src/v4/features.js` | `pendingSpring` mit Kennzeichen „passiert“ und Zeilenfassung (`:153`) | C |
| `src/v4/pulse.js` | THE-ROAD-Zeile entfällt für einen Schritt mit Halt (`:394`) | C |
| `src/v4/world.js` | `past_stop` (`:1357`, `:2886`); Feature-Zuordnung (`:1863`); Buchung passierter Fallen (`:3337`) | C |
| `tests/…` | §6 | A–C |
| `docs/`, `package.json`, Contract-Revision | Patchnote, Version, Revisionszeile des Narrator Contract | – |

`content/commands.json` und der Planner-Vertrag für `go` bleiben unverändert (`gateFirst` und `manner` setzt der Host).

## 6. Zwischencommits und Rücksetzpunkte

1. **C1 – R3b und R3c** (`world.js`): Rot auf .270 mit dem User20-Original, Grün auf dem Kandidaten. Entspricht der Probekorrektur, die die Suite bereits vollständig bestand.
2. **C2 – D9 Fallenlogik** (`commands.js`, `dungeon.js`, `features.js`, `world.js`).
3. **C3 – R3a Anweisungsfassungen** (`commands.js`, `pulse.js`).
4. **C4 – Zielquelle, Auswahltyp `go`, `#go`** ohne UI.
5. **C5 – `hud_free`-Bindung und Rückübernahme.**
6. **C6 – Panel, Bausteine, Stealth-Schalter.**
7. **C7 – R1 „Kampf beginnen“.**
8. **C8 – Version, Patchnote, Abnahmebericht.**

Jeder Commit wird sofort gepusht und der Remote-HEAD geprüft. C1–C3 sind ohne UI lauffähig, C4–C5 ohne Panel. Fällt Teil A in der Abnahme durch, bleibt C1–C3 ein für sich abnahmefähiger Stand.

## 7. Offline-Gegenproben dieses Auftrags

Auf unverändertem .270 mit dem [vorhandenen Skript](../testrun_10b/user-20261129-173129-270/claude_gegenreview/probe20_plan.mjs), Zustand User20 M48 (`l1_s4`), eine einzige GO zur Gildenhalle, wie sie der kombinierte Rückweg erzeugt:

| Beobachtung | Ergebnis |
|---|---|
| Autorisierung | eine GO, `mode: travel`, `stop: l1_s2` |
| Anweisungen | „GOES … Carry the way forward in this reply until he arrives“, „THE WAY … the walk stops in part 2“, „THE ROAD … uneventful … carry the travel forward until he arrives“ nebeneinander |
| Fallenwurf | vor der Erzählung entschieden: d100 = 10, Erfolg |
| PULSE | `rolled: false`, `reason: dungeon_leg` |

Folgerungen: Der Widerspruch R3a entsteht auch ohne Doppel-GO und ohne Abgabe-Konditional. Der kombinierte Rückweg braucht deshalb Teil C im selben Build (D8). Und der Überlandteil ist nach bestehender Regel fensterlos (§3.2).

## 8. Erweiterte Abnahmematrix

Die Fälle 1–29 des [Abnahmeplans §4](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md#4-abnahmematrix-ui-1) gelten weiter. Geändert oder neu:

**Geänderte Erwartungen**

| # | Fall | Neu |
|---|---|---|
| 10 | Eintreten am Tor, Gebühr, Siegel, gesperrte Passage | Karte zeigt die Bedingungen aus `gateState`; Gebühr bleibt die eine offene Zahlungsentscheidung des Tors; „nur Gilde“/„voll“ deaktiviert mit Grund |
| 13 | vollständiger Rückweg mit Falle (User20 M48–M50) | **Rot/Grün am Original.** .270 (belegt): Halt in s2, 95 min, feat.2, Halle nicht erreicht. Erwartung für den Kandidaten mit denselben archivierten Antworten, in der Umsetzung am Original zu belegen: kein Halt (d100 = 10, Erfolg), feat.1 unschädlich beim bestätigten Durchgang, keine feat.2, Ankunft in der Halle, Abgabe und 90 cp gebucht, Zeit nur für erzählte, tatsächlich zurückgelegte Strecken |
| 14 | Questabgabe nur nach bestätigter Ankunft | ohne Vorbehalt; zusätzlich Negativfall: Halt oder abgelehnte Ankunft, dann keine Auszahlung, Vertrag bleibt abgabebereit |
| 16 | Stealth | ein Schalter; Beschriftung und `scope` nach §3.4 |
| 21 | `#go` für jede zulässige ID | zusätzlich das Fernziel des kombinierten Rückwegs von innen |
| 22 | Dungeon innen: keine fernen Ziele ohne Entscheidung | Gruppe „Hinaus und weiter“ nach §3.2; nie ein Raum als Fernziel; keine Option vor der Lagebestimmung |
| 23 | R1 „Kampf beginnen“ | wie §4.1; die Bezeichnung „Weitere Aktionen / Ziele“ gibt es außerhalb des Kampfes nicht mehr |

**Neue Fälle**

| # | Fall | Ebene | Erwartung |
|---|---|---|---|
| 30 | Kombinierter Rückweg, offener bekannter Weg, keine Falle | P, Z | eine GO; Ankunft nur bei Bestätigung; PULSE `dungeon_leg` in allen drei Eingabewegen gleich |
| 31 | Kombinierter Rückweg mit vermiedener Falle | P, Z | kein Halt; Zeilen ohne Widerspruch; Fallenfolgen erst beim bestätigten Durchgang |
| 32 | Erzählung endet vor dem Fallenraum | Z | keine Fallenbuchung, Falle bleibt verborgen und aktiv, keine Minuten jenseits; nächster Weg würfelt neu |
| 33 | Zwei Fallen auf einem Weg | P, Z | beide in Wegreihenfolge gewürfelt; erste vermieden, zweite löst aus: Halt dort, erste als passiert gebucht; beide vermieden: Weg bis zum Ziel |
| 34 | Falle am Zielraum und Falle auf dem Weg hinein (`cross`) | P, Z | wie .270 |
| 35 | Fallenfehlschlag mit Folgebefehlen | P, Z | Halt, Schaden bei bestätigter Ankunft im Haltraum; spätere Schritte nicht ausgeführt (`cmd.expired`); keine Auszahlung |
| 36 | Feature-Identität | Z | ID eines Features an anderem Ort: keine Kopie; Name am Fallenraum dieses Zuges: keine Kopie; **Gegenbeispiel:** gleichnamige neue Falle in einem nicht passierten Raum bleibt anlegbar; bekanntes Feature am Ort: unverändert dasselbe |
| 37 | Zeit bei Halt | Z | Minuten jenseits des Halts abgelehnt (`past_stop`), Minuten bis zum Halt gebucht, Mindestzeit je Zug unverändert, keine Zeit je Raum |
| 38 | Kein Verrat verborgener Gefahren | Optionen | Zielmenge, Reihenfolge, Texte und Sperrzustand sind mit und ohne verborgene Falle auf dem Weg identisch; bekannter Blocker und zurückgelassene Kreaturen: deaktiviert mit Grund |
| 39 | Kandidaten des kombinierten Rückwegs | Optionen | höchstens vier, nur aus den vier Quellen in §3.2; widerlegter Bericht nie; ohne Weg zum Tor deaktiviert |
| 40 | Stealth-Grenzen | P | lokal `action`, Überland/Fortsetzung/kombiniert `destination`; im Kampf nicht wählbar; `hud_free` mit zweiter GO und Stealth: vom Host abgelehnt |
| 41 | Party beim kombinierten Rückweg | P, Z | Folgende reisen mit, Wartende bleiben am Ort; keine Modusänderung durch den Klick |
| 42 | Halt und Fortsetzung | Z | nach Fallenfehlschlag bietet das Panel am Haltraum Ausgänge, „Zum Ausgang“ und „Hinaus und weiter“; die ausgelöste Falle hält nicht erneut |
| 43 | Narrator-Anweisungen widerspruchsfrei | P | Textprüfung je Lage (Halt, passierte Falle, keine Falle; einzelne GO, Doppel-GO, kombinierter Rückweg; mit Abgabe-Konditional): nie „until he arrives“ oder THE ROAD zusammen mit „the walk stops“ |
| 44 | Planner fügt im gemischten Modus eine eigene GO zu einem Raum auf dem Weg hinzu (Muster User20 seq 1) | P | zulässige Mehretappe, eine gebundene GO; zweite GO zum selben Ziel abgelehnt |
| 45 | Revisionen mit passierten Fallen | H | Swipe und Regenerate: derselbe Wurf, keine Doppelbuchung; Reload faltet gleich |
| 46 | Replays | – | historisch und modern ohne unbegründete Abweichung; erwartete Abweichungen (User20-Fixture, Fälle mit Fallenhalt) einzeln begründet in einer neuen `accepted_*`-Datei |

Für die Fälle 31–37 werden die archivierten User20-Antworten und synthetische Extraktionen verwendet. Ein zweites verborgenes Feature (Fall 33) und ein Fehlschlag (Fall 35) werden im Testzustand über Ereignisse bzw. den Würfel-Seed hergestellt, nicht über Produktsonderwege.
