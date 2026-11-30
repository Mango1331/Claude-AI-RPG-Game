# User21 auf .276 – unabhängiger Gegenreview

30.11.2026 · Gegenreview zum [GPT-Erstreview](REVIEW.md) · [Quellenmanifest](README.md) · [Spielerfeedback](originals/feedback.txt) · [Messung](PERFORMANCE.md) · [Gegenproben](gegenreview/probes.mjs) mit [Ausgabe](gegenreview/probes_out.txt)

Produkt .276 = `d2a4ba58` (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`), Archivcommit `fadcfc46`. Bei Abschluss stand `main` auf `4f263027`. Seit dem Archiv kamen nur die Forschungen B, D und H hinzu. Sie sind berücksichtigt und nicht verändert. Kein Produktcode, keine Änderung am Entwicklungsbranch, keine Provider- und keine SillyTavern-Läufe. M bezeichnet die nullbasierte Chatnachricht ohne Metadatenzeile, T den nummerierten Enginezug. Codeverweise beziehen sich auf `d2a4ba58`, Pfade relativ zu `avereth-engine/`.

## 0. Ergebnis

| Befund | Erstreview | Gegenreview | Art | Gewicht |
|---|---|---|---|---|
| R2-01 Doran ohne Lohnanteil | bestätigt | **bestätigt.** Widerspricht dem Kanon. Die Korrektur muss Erfassung *und* Abrechnung gleich einordnen. | Mechanik, Geld | hoch |
| R2-02 Begleiter kennen den Namen nicht | fehlende Wissensbuchung | **bestätigt, Ursache präzisiert.** Der Name wurde nie erworben, nichts ging verloren. Ursache sind die Extraktionsregel und ein Teilname, den das Wissensmodell nicht abbilden kann. | Mechanik, Wissen und Kontinuität | hoch |
| R2-03 Schleichprobe gegen Sera | bestätigt | **bestätigt und allgemein:** jede Schleichprobe mit Begleitern, auch ganz ohne Gegner. Der Erfolgszweig setzt zusätzlich die Begleiter auf „unaware“. | Mechanik, Probe | hoch |
| R2-04 Torkarte „His party: 1“ | bestätigt, Anzeige | **bestätigt, Anzeige.** Die Kapazitätsprüfung rechnet richtig. Die Karte kann aber „OPEN“ zeigen, wo die Gruppe abgewiesen würde. | Anzeige mit falschem Status | mittel |
| UI-09 Begleiterfortschritt im Kampfprotokoll | Komfort | **teilweise anders eingeordnet:** namenlose Begleiterzeilen und `#assign`-Hinweise für Begleiter sind eine falsche Anzeige | Anzeige | mittel |
| UI-10 Punkteverteilung | entbehrlich | **bestätigt.** Die offene Entscheidung [ENT-40](../../ideenregister/REGISTER.md#ent-40) („nach User21“) ist damit vom Spieler beantwortet. | Anzeige, Entscheidung | niedrig |

Weiterspielen mit .276 bleibt möglich. Zwei Fehler wirken bis zur Korrektur in jeder neuen Party:
- **R2-01:** Ein Begleiter mit questgebundener Abrede ohne Gebühr geht leer aus.
- **R2-03:** Gemeinsames Schleichen würfelt gegen den aufmerksamsten Gefährten.

## 1. Quellen und Vorgehen

- **Gelesen:** der vollständige Erstreview, das Spielerfeedback (29 Zeilen), `PERFORMANCE.md` und der Chatexport (49 Nachrichten, 42 Eventrecords, 649 Events). Das Fold des archivierten Chats läuft ohne Fehler. Gezielt ausgewertet: alle `party.*`-, `quest.*`-, `knowledge.gained`-, `scene.awareness`-, `check.recorded`-, `stat.assigned`- und `level.up`-Events sowie alle 18 `delta.rejected`.
- **ST-Log, sechs Teile:** Alle 44 Requests sind zerlegt und den Rollen zugeordnet (Planner 5, Narrator 17, Extractor 17, Brett 2, Einladung 3, wie in `PERFORMANCE.md`). Gelesen wurden die Identitätszeilen aller 17 Narrator-Prompts, die Namensregel im Extractor-Prompt und alle `learn`-Deltas der Extractor-Antworten. Es sind nur zwei, keines betrifft Alarics Namen.
- **Code:** statisch auf `d2a4ba58`. Dazu gezielte Offline-Gegenproben mit dem .276-Code auf Präfixen des archivierten Chats, mit Würfeln aus dem Lauf. Ergebnis: 9 von 9 Prüfungen reproduzieren den Befund oder belegen die Korrekturrichtung (Skript und Ausgabe unter [`gegenreview/`](gegenreview/)).
- **Faktenabgleich des Erstreviews:** Endstand L3, 119/300 XP, HP 80/90, MP 53/112, STA 100, 43 cp. Die Begleiter haben L4 und je 119 XP, Doran 0 cp. Die Abgabe lief genau einmal. Die Auszahlungswiederholung in M44 wurde als Schemafehler verworfen, es gab keine Doppelzahlung. Alles stimmt.

## 2. Mechanische Hauptbefunde

### R2-01 · Doran bekommt keinen Anteil – bestätigt

**Verlauf.**
- **M14:** Doran bietet an: „We split the fifty and whatever carries out four ways, evenly. You'd be the fifth.“ `termsFrom` (`src/party.js` L176–213) bucht `{quest, combat:true, text}` ohne `half` und ohne `cp`. `splitPot` erkennt die Gleichteilung nur, wenn „evenly“ direkt auf den Betrag folgt. Hier steht „and whatever carries out four ways“ dazwischen.
- **M15:** Die Abrede wird nativ angenommen.
- **M19:** Brenna, Sera und Tam erhalten Standardabreden.
- **M24:** Doran bekräftigt im Klartext: „Fifty copper, five ways … Agreed on the road already, but now it's real.“
- **Dungeon:** Alle drei Abschnitte buchen `quest.party_work` mit allen fünf, `standard_workers` aber nur mit Brenna, Sera und Tam.
- **M43:** Auszahlung Brenna 13, Sera 12, Tam 12, Alaric behält 13, Doran 0. Die Quest-XP gehen dagegen an alle fünf (`src/v4/guild.js` L574–575 liest `party_work`). Geld und XP fallen also auseinander.
- **M44 und letzter Narrator-Prompt:** Die falsche Teilung steht dort als Tatsache („RECENT GUILD SETTLEMENT … Brenna … Sera … Tam“) und geht damit in die Erzählung ein.

**Codekette** (`src/party_rewards.js`):
1. `workAgreement` liefert Dorans questgebundene Abrede (L3–7).
2. `recordWork` schließt ihn deshalb aus `standard` aus (L14).
3. `vestQuest` errechnet mit `questFee` 0 cp, es entsteht kein Anspruch (L29–30).
4. `settleQuest` hat keinen Sonderanspruch zu reservieren. Für den gewöhnlichen Topf zieht es `standard_workers` ab den Mitgliedern mit Abrede ab (L81) und teilt durch Alaric plus drei (L82).

**Kanon.** [02 „Dauerhafte Party“](../../02_DESIGN_KANON.md#dauerhafte-party-ab-der-serie-236244-verbindlich) sagt: „Für gewöhnliche Aufträge teilen die Beteiligten die Gildenvergütung gleichmäßig … Echte Sonderansprüche werden vor der Verteilung des verbleibenden Betrags berücksichtigt“ und „Geld und Sachbeute folgen der angenommenen Abrede“. Die angenommene Abrede lautet auf gleiche Teilung. Der Code macht daraus „kein Anspruch“. Das ist kanonwidrig.

**Gegenprobe** ([Ausgabe](gegenreview/probes_out.txt), Zustand nach M42):
- Die Abrechnung wird exakt reproduziert (0/13/12/12, Alaric 13).
- Doran als gewöhnlicher Beteiligter *und* in der Standardliste ergibt je 10 cp.
- Wird nur die Abrede neutralisiert, die eingefrorene `standard_workers` aber unverändert gelassen, bleibt Doran bei 0. Eine Korrektur allein in `settleQuest` reicht also nicht.
- Die echten Sonderwege bleiben intakt: `half` ergibt 25 für Doran, `cp:10` ergibt 10, der Rest wird gleich geteilt.

**Einordnung gegenüber dem Erstreview.**
- Es handelt sich nicht um ein „uneindeutiges Angebot“, sondern um eine fehlende Klasse: eine questgebundene Abrede ohne Gebühr.
- Der Widerspruch „four ways … fifth“ stammt aus der Formulierung des Narrators. Beide Lesarten, vier plus Alaric oder fünf Teile, ergeben eine Gleichteilung, keine ergibt null.
- Die Duplikate in `quest.party_work.standard` (M25: neun Einträge für drei Personen) entstehen in `src/v4/living.js` L740–741 aus der Liste je Gegner. Das Fold dedupliziert sie, also nur kosmetisch.

**Korrekturrichtung.**
- Eine einzige Einordnung „hat einen echten Sonderanspruch“ (`half`, `cp`, Rate/`due`) für `recordWork`, `vestQuest` und `settleQuest`.
- Eine questgebundene Abrede ohne Gebühr gilt als gewöhnlicher Anteil.
- `settleQuest` bestimmt die gewöhnlich Beteiligten aus `party_work` und dieser Einordnung, nicht allein aus der eingefrorenen Liste.
- Abwesenheit (offene Forderung), Tod (gesperrt) und Austritt bleiben wie im Kanon.
- Bei der Gelegenheit die Standardliste deduplizieren.
- **Zu entscheiden (E2):** Eine reine Sachbeute-Abrede (`terms.loot` ohne Geld) schweigt über die Gildenvergütung. Empfehlung: Sie erhält den gewöhnlichen Geldanteil, solange sie ihn nicht ausdrücklich ausschließt.
- Keine nachträgliche Reparatur des User21-Spielstands: Der Auftrag ist abgeschlossen, Doran hat die Party verlassen.

**Abnahme.**
- Rot/grün: das User21-Präfix ergibt 5 × 10 cp.
- Gemischte Gruppen mit `half`, `cp`, Rate und Sachbeute.
- Abwesend, tot, vor der Abgabe ausgetreten.
- Summe gleich Vergütung, genau eine Zahlung je Person.

### R2-02 · Namenskenntnis nach der Quest – bestätigt, Ursache präzisiert

**Wann die Information tatsächlich erworben wurde:**

| Zeitpunkt | Geschehen | Gebucht |
|---|---|---|
| T4/M7–8 | „Hello im Alaric Red“ an der Theke | Nur der Clerk erhält `f.pc.name` und `f.pc.given_full_name` (`selfIntro`, `src/engine.js` L1083–1143). Die vier existierten noch nicht als Personen. |
| T7/M14 | Doran entsteht durch PULSE und sagt „Red, was it?“ | Nur `f.pc.appearance` (gesehen). Kein `learn`. |
| M17–18 | Der Spieler bittet um Vorstellung. Brenna, Sera und Tam nennen ihre Namen, Alaric nennt seinen nicht. | nichts |
| M24 | „Tam chalks all five of theirs“ auf die Tafel | nichts |
| M45 | `#party disband` | nur `party.member … left`, kein Wissensevent berührt. Es wird also nichts gelöscht. |
| M48 | letzter Narrator-Prompt: Doran und Brenna „has seen him, does NOT know his name“, Erinnerungen nennen ihn „the stranger“ | Folge: Doran fragt nach dem Namen und stellt alle noch einmal vor. |

**Warum der Prompt das ausdrücklich sagt.** `pcIdentityFor` (`src/knowledge.js` L156–160) findet keinen der beiden Namensfakten. Also Stufe „seen“ und damit die Zeile in `src/context.js` L229–231. Im ganzen Export gibt es 54 `knowledge.gained`, keines betrifft die Namensfakten der vier.

**Ursache, zwei Teile.**
1. **Die Extraktionsregel.** `content/deltas.json` L16 erlaubt Namenswissen nur, wenn Alaric den Namen sagt oder sichtbar zeigt. Dass ein NPC ihn in eigener Rede benutzt („Red, was it?“) oder ihn selbst aufschreibt (Tafel), zählt nicht. Die Extractor-Antworten folgen dem: Über den ganzen Lauf gibt es zwei `learn`-Deltas, keines zum Namen.
2. **Das Wissensmodell kennt keinen Teilnamen.** Gegenprobe: `learn` mit „Alaric“ oder „Alaric Red“ würde gebucht. `learn` mit „Red“, also genau dem, was Doran sagt, wird abgewiesen: „contradicts world truth pc name Alaric“ (`src/delta.js` L596). Selbst ein regelgerecht gemeldeter Teilname ginge heute verloren.

Der Weg über die eigene Vorstellung funktioniert: Mit der Probeeingabe „I'm Alaric, by the way“ vor der Gruppe (Zustand nach M18) lernen alle vier `f.pc.name`.

**Vergleich mit User18** ([REVIEW_04_266](../user-20261128-163231-265/REVIEW_04_266.md), [Gegenreview](../../recherche/AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md)). Damals kannte Dann den Namen, Sera nicht. Beanstandet wurde vor allem die erneute Vorstellung der NPCs (Alarics Wissen über sie). .267 ergänzte dafür „(known name: …)“ in der Personenliste. Die Klasse ist dieselbe, eine Erwerbslücke, kein Verlust. Der Befund ist aber nicht identisch. In User21 umfasst „sie kennen die Namen nicht“ beide Richtungen. Die zweite (die Vorstellung in M48) folgt hier unmittelbar aus der ersten.

**Abweichung vom Erstreview.** Den Vorschlag, den fehlenden Wissensrecord „neutral statt als absolute Unkenntnis“ zu formulieren, empfehle ich nicht. Die klare Zeile schützt vor Namenslecks; genau dafür wurde sie eingeführt (vgl. `src/v4/guild.js` L85, delta-0.5). Mit richtig gebuchtem Erwerb ist sie korrekt.

**Korrekturrichtung.**
1. **Extraktionsregel ergänzen:** Eine Person, die Alaric in eigener direkter Rede mit einem seiner Namen anspricht oder nennt oder ihn dort liest, wo die Antwort das zeigt, kennt diesen Namen. Erzählerprosa in der dritten Person bleibt kein Beleg. Revision von Vertrag und Extraktion nachziehen.
2. **Engine:** Ein Teil des vollen Namens (Vor- oder Nachname) wird als Namenskenntnis mit genau diesem Etikett gebucht (Karte „knows him as Red“). Ein fremder Name bleibt abgewiesen, die geheime Herkunft unberührt.
3. **Keine automatische Kenntnis durch Partybeitritt** (wie der Erstreview).
4. **Optional, Anzeige:** Die Person- oder Partykarte zeigt „kennt deinen Namen nicht“. Dann kann der Spieler sich gezielt vorstellen.

**Abnahme.** Offline: `learn` mit Vorname, Nachname, vollem Name, falschem Namen, abwesender Person und reiner Erzählerprosa. Ob der Extractor die neue Regel anwendet, lässt sich offline nicht belegen. Das gehört in den nächsten Spieltest, nicht in einen bezahlten Lauf dieses Reviews.

### R2-03 · Schleichprobe gegen die eigene Begleiterin – bestätigt

**Verlauf.**
- **M35:** Der Planner bucht `go on` mit `manner stealth, scope action`.
- **M36:** Ankunft in Teil 4. Anwesend sind die vier Begleiter und die Queen. Die Probe lautet „Stealth (AGI 5) vs Detection of Sera (PER 10)“, 33,33 %, Wurf 81, misslungen. Sera wird „aware“, die anderen drei und die Queen „suspicious“.
- **M37/38:** Das Kampfpanel zeigt „First Strike (no Ambush)“. Die Probe gegen die Verbündete hat also über den Hinterhalt entschieden.

**Code.**
- `stealthEvents` (`src/checks.js` L37–61) nimmt jede anwesende, nicht tote Gestalt außer Alaric als Beobachter, würfelt gegen den besten PER und setzt dann alle Beobachter: bei Erfolg „unaware“, bei Misserfolg der beste „aware“, die anderen „suspicious“.
- `localStealth` (`src/v4/world.js` L2381) würfelt schon, sobald irgendjemand anwesend ist. Mit Begleitern gibt es daher auch ohne jeden Gegner eine Probe.

**Gegenprobe** (Zustand unmittelbar vor der Probe in M36):
- Reproduziert.
- Ohne Begleiter ginge die Probe gegen die Queen (Kreaturen-Standard PER 5): 50 %.
- Mit demselben Wurf 81 wäre auch sie misslungen, die Queen wäre dann „aware“ gewesen statt nur „suspicious“. Der Fehler hat dem Spieler hier zufällig genützt. Bei Wurf 40 gelingt sie.
- Der Erfolgszweig setzt alle vier Begleiter auf „unaware“ gegenüber Alaric.

**Korrekturrichtung.**
- Beobachter sind anwesende, nicht tote Gestalten, die nicht zu Alarics Party gehören (Mitglieder mit `follow` oder `wait`, nicht ausgetreten).
- Das Bewusstsein der Mitglieder gegenüber Alaric bleibt unberührt.
- Sind nur Begleiter anwesend, gilt die Probe wie „niemand anwesend“: automatisch, ohne Wurf.
- Ob Begleiter mitwürfeln, ob das schwächste Mitglied zählt und ob sie mitverborgen sind, ist eine eigene Designfrage ([KAMPF-08](../../ideenregister/REGISTER.md#kampf-08), Forschung G). Sie gehört nicht in den Patch.
- Ein bewusstes Verbergen vor den eigenen Gefährten ist heute keine eigene Aktion. Es muss nicht nachgebildet werden.

**Abnahme.**
- Ankunfts- und lokales Schleichen mit Begleitern und Gegner.
- Nur Begleiter anwesend.
- Bewusstseinswerte nach Erfolg und Misserfolg.
- Alleingang unverändert.

### R2-04 · Torkarte zählt einen Reisenden – bestätigt, Anzeige

**Verlauf.** Die Karte in M22 zeigt „Status: OPEN · Inside: 0/6 · His party: 1“, obwohl vier Begleiter dabei sind. Der Eintritt der fünf in M24 ist korrekt.

**Code.**
- **Alle Eintrittsprüfungen rechnen mit der echten Gruppe:** `src/v4/commands.js` L546–549 und L752–753, `src/v4/world.js` L3098–3099, `src/v4/movement.js` L70–71, `src/v4/travel_options.js` L76–77. Die Optionsliste zählt dabei nur Folgende, keine Schutzbefohlenen, anders als `commands.js`.
- **Ohne `group` (Standard 1) rufen auf:** die Ankunftskarte (`src/display.js` L304), die Karte beim Betrachten des Tors (`src/v4/commands.js` L947) und das Gebührenangebot (`src/v4/living.js` L515).
- **Wer zählt:** `following` (`src/party.js` L17) zählt nur folgende, anwesende, lebende Mitglieder. Wartende und Tote zählen also nicht. Abwesende, die schon im Dungeon sind, belegen über `occupancy` (`src/v4/living.js` L441–452) Plätze. Das ist fachlich richtig.

**Gegenprobe:**
- Karte ohne Gruppe: 1, mit Gruppe: 5.
- Kapazität 6: 5 und 6 offen, 7 abgewiesen.
- Ist eine andere Gruppe von 1 drin, bleibt es offen. Bei einer Gruppe von 2 wird abgewiesen, **die Karte zeigt aber weiter „OPEN · His party: 1“**.
- Tam wartend ergibt Gruppe 4, Tam tot ergibt 3.

**Einordnung.** Reine Anzeige, aber nicht nur eine falsche Zahl: Der Status kann falsch sein. An einem Tor mit Gebühr könnte außerdem ein Gebührenangebot entstehen, obwohl die Gruppe wegen Kapazität abgewiesen würde. In diesem Lauf ist das nicht aufgetreten, das Tor war gebührenfrei für den Auftrag.

**Korrekturrichtung.**
- Eine gemeinsame Funktion für die Eintrittsgruppe (1 + Folgende + Schutzbefohlene) in allen Aufrufern, einschließlich Karte, Torblick, Gebührenangebot und Optionsliste.
- Die Karte zeigt „Gruppe: 5 (Alaric + 4)“.

**Abnahme.** 5+1 und 5+2 (Karte „FULL“), wartend, tot, Schutzbefohlene, Gebührentor.

## 3. UI-Punkte und Spielerfeedback

Arten: **A** Anzeige/Komfort · **M** Mechanik · **E** offene Designentscheidung · **F** Forschung

| Punkt | Art | Gegenreview |
|---|---|---|
| Bronze/Gold, HP/MP/STA-Balken | – | Ausdrücklich gelobt, Besitzstand. Alle Vorschläge unten bleiben innerhalb des bestehenden Designs. |
| UI-01a Ziele zu früh bekannt | E | **Teilweise bestätigt.** „Weiter weg“ listet ab Spielbeginn alle Siedlungen des Reiches, die nahen Dungeons und jeden bekannten Ort (`src/v4/travel_options.js` L206–216). `knownPlace` gilt für jeden vorgesetzten Ort (`src/v4/place_book.js` L21–29). Das ist gewollt (D4, Startwelt), also kein Fehler. Neues Argument: Alaric kommt von der Erde (M0). Allgemeines Regionswissen ist für ihn erzählerisch fraglich. Optionen: (a) beibehalten, gekennzeichnet als „allgemein bekannt“, (b) nur die Startstadt mit Gilde, alles andere erst durch Bericht (Brett, Gespräch, Karte), (c) Hauptstädte und Startstadt, Dungeons erst über Gildenakte oder Brett. Das betrifft auch `#go` und den Ortsauflöser, nicht nur die Anzeige. **Nutzerentscheidung E1** vor jeder Umsetzung. |
| UI-01b „Siedlung“ für Glassmere und Asterhall | A | **Bestätigt.** `src/v4/travel_options.js` L132 schreibt für jede Siedlung „Siedlung“ und übergeht `sub` (`city`, `capital`, `seat`). Anzeige „Stadt“, „Hauptstadt“, „Herrschersitz“ aus `sub`. |
| UI-02 Questorte vor der Erzählung | – | **Kein Fehler.** Das Lesen des Bretts ist der getippte Zug M11. Er bucht Aushänge und drei Jagdorte (`known: reported`) im Spieler-Record, vor der Erzählung M12. Ein Swipe von M12 lässt das Brett unverändert, Löschen von M11 entfernt alles mit (ereignisbasiert). Dass auch Orte nicht angenommener Aufträge „nur durch Bericht bekannt“ erscheinen, ist folgerichtig. Optional ein Kennzeichen „vom Gildenbrett“. |
| UI-03 Knöpfe mit „…“ | A | **Präzisiert.** „…“ bedeutet zweierlei: „Rückfrage folgt“ (Aufgeben…, Annehmen…, Verteilen…) und „Entwurf ins Eingabefeld“ (Ansprechen…, Untersuchen…, Versuchen…, Take…). „Ansprechen…“ hat keinen Tooltip (`src/ui/view/hub.js` L128). Entwürfe einheitlich kennzeichnen, Tooltip „schreibt einen Entwurf in dein Eingabefeld; nichts wird gesendet“. |
| UI-04 Dungeonziel mit voller Beschreibung | A | **Bestätigt** (`src/v4/travel_options.js` L132–133 hängt `dungeonText` vollständig an). Kurz „Dungeon · Rang F“, Details auf Wunsch. „Nur durch Bericht bekannt“ bleibt. Die Knöpfe werden damit von selbst kleiner (Feedback Z. 16–17). |
| UI-05 Charakter dreifach | A | **Bestätigt und präzisiert.** (i) Der alte HUD steht in jeder Antwort (F4-Kompatibilität). (ii) Der Charakterreiter übernimmt alle `characterRows` (`src/ui/model/panes.js` L123–128). (iii) Statusleiste, Inventar und Aufträge zeigen dasselbe noch einmal. Der Reiter zeigt künftig nur Werte, Kampfwerte, Fähigkeiten (je Fähigkeit aufklappbar), Passive und Effekte. Den alten HUD bis zu einer eigenen Entscheidung (E4) nicht anfassen. |
| UI-06 Einladung, zunächst nur Doran erkannt | – | **Kein Mechanikfehler.** In M14 wurden die drei beschriebenen, noch namenlosen Personen nicht angelegt; die Extraktionsfaktenzeile über Dorans Gruppe wurde abgewiesen. M18 holt das nach, M19 lädt alle drei ein. Der Spieler bestätigt den Verlauf. Kein Patch. |
| UI-07a Checkboxen nebeneinander | A | **Bestätigt** (`src/ui_party.js` L91–97, `fieldset` mit Zeilenumbruch). |
| UI-07b Reiter nach dem Senden schließen | A/E | **Bestätigt, mit Einschränkung.** Schließen nach einem gesendeten erzählten Zug. **Offen bleiben** nach Systemaktionen im selben Bereich (F2: Ausrüsten, Ablegen, Nehmen in Folge) sowie bei Entwurf oder Fehler. Heute setzt der Hub nur bei Wechsel des Besitzers zurück (`src/action_composer.js` L322). |
| UI-08 Dungeonkarte | A | **Bestätigt, Ursache gefunden.** Die Linien laufen von Mitte zu Mitte unter halbtransparenten Kästen („gesehen“ 0,6, „hier“ 0,55, `style.css` L339/L341). Beschriftungen werden bei 15 Zeichen in 100 px Breite abgeschnitten (`src/ui/view/dungeon_map_svg.js` L7/L30), Abschnittsnamen stehen auf Englisch. Lösung: deckende Füllung oder Linien bis zur Kastenkante, Beschriftung passend (zweizeilig oder „Teil 1“). |
| UI-09 Begleiterfortschritt im Kampfprotokoll | A | **Teilweise anders eingeordnet: falsche Anzeige.** In M38 stehen fünf „LEVEL UP“-Zeilen ohne Namen, vier davon gehören Begleitern. Jede sagt „spend them with #assign“, obwohl die Engine deren Punkte bereits verteilt hat (`stat.assigned` in M37). Auch die PP-Zeilen nennen keinen Besitzer (`src/display.js` L466–480). Ins Kampfende gehören nur Alarics Zeilen. Begleiterwachstum in den Partybereich oder als eine Sammelzeile, nie mit `#assign`-Hinweis. Die Buchung bleibt unverändert. |
| UI-10 Levelup-Ansicht entbehrlich | A/E | **Bestätigt.** Wiederkehrender Wunsch: User18 → .267 entfernte den Editor (AP8) → E8/.274 baute die Verteilfläche wieder ein → [ENT-40](../../ideenregister/REGISTER.md#ent-40) „Entscheidung nach User21“. Jetzt beantwortet: Verteilfläche (`src/ui/view/hub.js` L215–217) entfernen. Punktestand, Hinweis „#assign …“ und `#assign` bleiben. |
| UI-11 Rückweg und Abgabe | – | **Kein Fehler** (wie Erstreview). Der Spieler hat es nicht beanstandet. |
| Partygröße an der Dungeontür (Feedback Z. 19) | A | = R2-04 |
| Namen am Ende (Feedback Z. 29) | M | = R2-02 |
| Dungeon-Balance (Feedback Z. 21) | F | siehe §5, keine Neubalance |

## 4. Was der Erstreview übersieht oder anders einordnet

1. **R2-01:** Eine Korrektur nur in der Abrechnung genügt nicht. Die Standardliste wird bei der Arbeit eingefroren (Gegenprobe). Die Kanonstelle macht den Befund eindeutig.
2. **R2-02:** Selbst ein korrekt gemeldeter Teilname („Red“) würde abgewiesen. Die Lücke liegt in Regel *und* Modell. Den neutralen Wortlaut der Identitätszeile nicht ändern.
3. **R2-03:** Die Probe läuft mit Begleitern auch ganz ohne Gegner. Bei Erfolg werden die Begleiter „unaware“. Gegen die Queen wäre derselbe Wurf ebenfalls misslungen.
4. **R2-04:** Die Karte kann einen falschen Status zeigen. Auch Gebührenangebot und Optionsliste weichen bei der Gruppengröße ab.
5. **UI-09 ist ein Anzeigefehler**, kein reiner Komfortpunkt.
6. **UI-10 ist eine wiederkehrende Entscheidung** (ENT-40), nicht nur eine neue Vereinfachung. Ein Registereintrag sollte das nachtragen. Das ist Sache der H-Pflege; dieser Review ändert die Registerdateien nicht.
7. **UI-03:** Das doppelt belegte „…“ ist die eigentliche Ursache der Verwirrung.
8. **UI-07b:** Automatisch schließen darf Verwaltungsketten nach F2 nicht unterbrechen.
9. **Beziehungen (Beobachtung, kein Patch):** In 19 Zügen gibt es kein einziges Einstellungsevent. Beim Abschied stehen alle vier mit „no established attitude“, obwohl die Erzählung Wärme zeigt („You kept your head down there“). Für die Begleiterkontinuität ist das eine Frage an die NPC- und Partyforschung.

## 5. Forschung und Abgrenzung

- **Balance:** Fünf Personen und sechs Gegner in drei Kämpfen, keine Rast. Der Boss fällt in Runde 1. Das ist Beleg, keine Abnahme. Keine Neubalance wegen dieses Laufs. Das Nutzerziel („starker F-Rang solo mit Rast oder Tränken, 3–4er-Gruppe leicht; mehr, verteilte Begegnungen“) ist Eingabe für die Forschung (E/G). Die Dungeon-Chance B4 aus Forschung B bleibt davon getrennt.
- **PULSE und Abenteuerfamilien:** 7 Würfe, 1 offenes Fenster (das Treffen mit Doran). Forschung B hat User21 bereits ausgewertet. Das Brett zeigt nur Jagd und Dungeon, für Forschung D nicht mehr.
- **Performance (Forschung F):** `PERFORMANCE.md` wird als Ausgangsbeleg übernommen. Nur zwei Hinweise:
  - Der Extractor dominiert: Median 34 s, Maximum 96,8 s in M36. Das ist genau der Zug mit vier abgewiesenen Schwellen-Deltas (R3 des Erstreviews).
  - Narrator und Extractor zusammen brauchen je Zug im Median etwa 91 s.
  - Keine eigene Performanceuntersuchung.

## 6. Empfohlenes nächstes Korrekturpaket (.277, Vorschlag)

**K1 Mechanik, Kern:**
- R2-01 einheitliche Anteilsklasse.
- R2-03 Beobachterauswahl.
- R2-04 gemeinsame Eintrittsgruppe in allen Aufrufern.
- R2-02 Engine-Teil (Teilname buchbar) zusammen mit der ergänzten Extraktionsregel und Revisionsstand.

Klein, allgemein, ohne neue Architektur.

**K2 Anzeige, gebündelt im bestehenden Design:**
- UI-01b Ortstyp.
- UI-04 kompakte Dungeonziele.
- UI-05 Charakterreiter.
- UI-08 Karte.
- UI-09 Kampfende nur für Alaric.
- UI-10 Verteilfläche entfernen.
- UI-03 Entwurfskennzeichnung.
- UI-07a Checkboxen.
- UI-07b Schließen nach erzähltem Zug.
- Optional der Namenshinweis auf der Personenkarte.

**Nicht im Paket:** UI-01a Startwissen (erst E1), gemeinsames Gruppenschleichen, Gruppeneinladung, Balance, PULSE, D, F.

**Vom Nutzer zu entscheiden:**
- **E1** Startwissen über Orte (a/b/c).
- **E2** Geldanteil bei reiner Sachbeute-Abrede.
- **E3** Reichweite des automatischen Schließens wie vorgeschlagen.
- **E4** Alter HUD in jeder Antwort weiter anzeigen?

**Abnahme:**
- Rot/grün je Punkt, auch auf dem User21-Präfix wie in [`gegenreview/probes.mjs`](gegenreview/probes.mjs).
- Node-Suite und gezielte Host-Smokes für Torkarte, Kampfende, Charakterreiter und Karte.
- Eine Mock-Kampagne mit gemischter Party.
- Das Extraktionsverhalten zu Namen prüft erst der nächste Spieltest.
- Nach der Regel „Spielstände vor der Beta“ ist eine neue Kampagne empfohlen. Der User21-Spielstand bleibt spielbar, ohne nachträgliche Auszahlung an Doran.

Die Patchentscheidung treffen GPT und der Nutzer gemeinsam. Dieser Gegenreview gibt keine neue Freigabe.
