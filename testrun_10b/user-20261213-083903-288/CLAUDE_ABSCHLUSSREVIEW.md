# User30 .288 – Unabhängige Claude-Gesamtprüfung (14.12.2026)

Dieser Bericht prüft den abgeschlossenen persönlichen Usertest User30 unabhängig. Die GPT-Reviews [01](REVIEW.md), [02](snapshot_02/REVIEW.md), [03](snapshot_03/REVIEW.md) und das [Abschlussreview](ABSCHLUSSREVIEW.md) bleiben unverändert.

**Was geprüft wurde.**
- Basis: finaler kumulativer Export (3), M0–M264, vom Nutzer direkt beigefügt und nicht auf Git hochgeladen: Chat, Events und ST-Log.
- Produktcode am Referenzcommit `a4274641cf237beeb6bddd2138c766fb69489767` (Engine/Narrator-Vertrag 4.3.0-c.6.6.288, Planner plan-c0.8-exp-arch4, Extractor extract-6.1-exp-u29).
- Methode: Ich habe den Chat mit `foldChat` vollständig neu gefaltet. Verdächtige Stellen habe ich mit den Produktfunktionen direkt nachgerechnet: `defeatTally`, `huntWhyNot`, `familyOf`, `openConditionNear`, `pcNameSourceCheck`, `populationOf` sowie die Angebotszustände über die Faltung.
- Grenzen: keine Modellaufrufe, keine Produktänderung, keine Freigabe.

**Vorgehen.**
- **Phase A:** Ich habe den gesamten Verlauf ohne Kenntnis der GPT-Reviews und Fehlerlisten geprüft. Die Ergebnisse habe ich vor Phase B festgehalten.
- **Phase B:** Abgleich mit U30-01 bis U30-23. Dabei habe ich eine eigene Phase-A-Annahme korrigiert (siehe §6).
- **Phase C:** Dieser Bericht.

Verweise: M = Chatnachricht, T = Turn, Code-Stellen beziehen sich auf den Referenzcommit.

---

## 1. Verifizierter Testumfang und tatsächlicher Endstand

| Größe | Wert |
|---|---|
| Nachrichten | M0–M264 (265 ohne Metadatenzeile) |
| Spielereingaben | 132 |
| … davon HUD | 74 |
| … davon Freitext | 45 |
| … davon #-Systembefehle | 13 |
| Gebuchte Turns | 121 (T1–T121) |
| Route v4 / v3 | 98 v4 (Planner, Narrator, Extractor) / 34 v3 (HUD-Kampf, #assign) |
| Records / Events | 248 / 2413; alle Exportrecords entsprechen den Chat-Events |
| Neufaltung | 0 Fehler |
| Planner-Aufrufe | 44 + 2 Reparaturen; 1 endgültiger Fehlschlag (M193) |
| Extraktionen | 116; alle angewendet |
| Narrationen | 116; 1 gespeicherter Swipe (M144) |
| ST-Log | 283 Requests, alle mit GLM-5.3-Flash. Keine Fehlerantworten: Treffer auf „error" sind Prompttext, dazu eine lokale Konsolenmeldung ohne Bezug zum Spiel. |
| Latenz | Planner Ø 9,8 s (max 35,9 s), Extractor Ø 19,4 s (max 55,5 s), Narrator Median 28 s (p90 50 s, max 118 s). Prompt-Cache 0. |

**Endstand der Engine.**
- Zeit und Charakter: T121, Tag 3, 20:30. Alaric Red, Mage L13, F/Novice, XP 815/1300, 742 Gold.
- Werte: INT 41, AGI 16, WIL 13, PER 12, STR 5, VIT 5. HP 130/140, MP 380/380.
- Skills: Basisangriff, Flame Lance, Arcane Wave, alle Prof 1. Keine neuen Skills, keine Ausrüstungswechsel.
- Bilanz: 17 gewonnene Kämpfe, 32 besiegte Gegner, sieben abgeschlossene Aufträge.
- `quest.cull_boars_in_the_hollowbrook_orchards_2` steht auf Status **active**, nicht READY. Die Engine zählt 4/2, die Abgabe hätte also funktioniert (§4, C30-04).
- Ort laut Engine: Hollowbrook-Obstgärten, Label „On the way to Adventurers' Guild hall". Anwesend sind PC, vier tote Keiler, der tote Banditenführer und `npc.west_gate_warden`.

**Nicht erreicht:** Level 15, Klassenentwicklung F→E, Gildenaufstieg Proven, natürliches E-Spiel. Der Nutzer hat den Test bewusst vorher beendet.

---

## 2. Gesamtbewertung der Architektur-Vereinfachungen

Die Kette Planner (arch4) → Engine → Narrator → Extractor → Engine-Buchung trägt einen 121-Turn-Lauf stabil und ohne Faltungsfehler:
- nur ein Planner-Fehlschlag in 44 Aufrufen;
- keine misslungene Extraktion;
- keine doppelte Zahlung, kein Quest-Softlock, kein Kampf-Softlock.

Die Schutzregeln haben alle erzählten Fremdbuchungen abgefangen: Gildenauszahlungen, doppelte Münzen, Bewegungen im Kampf und Questbehauptungen. Der HUD-Pfad ist inzwischen der dominante und verlässlichste Eingabeweg (74 von 119 Spielzügen).

Die verbleibenden echten Fehler sitzen nicht im Kern, sondern an **Randregeln**, die per Heuristik über die Gültigkeit einer Meldung entscheiden:
- ein Bedingungs-Regex im Handel;
- die Ersetzungsregel für Gebote;
- die „ambient"-Personenregel;
- die Kopfnomen-Regel für Arten;
- die Platzierung von Reisehalten.

Wenn eine dieser Regeln falsch entscheidet, fehlt dem Spieler oft ein natürlicher Ausweg: Die Annahme landet ins Leere, der Kill zählt nicht, die Gruppe existiert nicht. Eine neue Grundarchitektur ist nicht nötig. Nötig sind gezielte, allgemeine Korrekturen dieser Randregeln (§8 A) und an zwei Stellen eine Vereinfachung statt weiterer Sonderregeln (Handel, Gruppen).

---

## 3. Nachweislich funktionierende Mechaniken (Gegenbelege)

**Gilde**
- Registrierung, Brett, Annahme, Abgabe und Auszahlung bei sieben Aufträgen (M27, M53, M101, M131, M161, M185, M239).
- Erzählte Fremdzahlungen wurden korrekt abgewiesen: `coin.gift:guild_payout` (M28, M54, M102), `coin_already_received` (M202).

**Dungeon Old Crown Catacombs L1 (M73–M101)**
- Vier Abschnitte, Schleichankunft (M92), Boss, `dungeon.cleared`, Ausgang und Abgabe vollständig.
- `dungeon_way`-Schutz (M90, M92) war berechtigt.

**Kampf über HUD**
- Initiative, Flächenziele, Band-Anker, Level-ups, Beute und Erfahrung sind mechanisch sauber.
- `position:world_rule` hat Bewegungen in aktiven Kämpfen zwölfmal korrekt blockiert.

**PULSE**
- Halt M15/M16: Wölfe ×3 als Kreaturengruppe, Angriff nicht vorweggenommen (`attack_commitment`), der Spieler griff selbst an (M17).
- Halt M23/M24: überflutete Furt.
- Fortsetzung und Ankunft M25–M27.
- Beide Halte starteten in einer Siedlung bzw. an einem Ort des Umlands. Der Stopp wurde korrekt nach `loc.alderwatch.umland` gesetzt, mit `reset_present`.
- Weitere Fenster unauffällig: M61, M177, M187, M203, M207, M231.

**Gruppen mit count**
- Wölfe ×3 (M16, M180–M181) und Keiler ×4 (M248–M251, Art „boars", Level 5–7): korrekt angelegt, korrekt gezählt (4/2).

**Jagdzählung bei Einzelarten**
- M123: 1/2. M127: 2/2, dann `quest.ready` (M128).
- Goblins 4/4 (M145–M161).

**Handel**
- HUD-Gebot mit Annahme: 52 Gold, 11 Stapel, Objekte bewegt (M199–M201).
- Freitext beim Schmied: „I sell … for 60 gold … for 20 gold" → zwei `offer.accept` mit korrekten IDs → zwei Transaktionen (M207–M209).
- Gasthaus-Käufe per HUD (M59, M165).

**Identität und Gedächtnis**
- Garrick wird über `expected.met` wiedererkannt, ohne Dublette (M184–M188).
- NPC-Erinnerungen werden fortgeschrieben.

**Ressourcen**
- Rast (M33, M65, M169), Reiseregeneration und `#assign` funktionieren.

---

## 4. Konsolidierte Befundliste (ohne Doppelungen)

**Kategorien**
- MF = mechanischer Fehler
- NA = Narratorabweichung
- PX = Planner- oder Extractorfehler
- ES = berechtigter Engine-Schutz
- UR = unnötig restriktive Architektur oder Regel
- AB = Anzeige- oder Bedienproblem
- DE = bestehende Designentscheidung
- ZE = zukünftige Erweiterung

**Spalten:** C30 = eigene Nummer, U30 = Bezug zur GPT-Nummer, Bel. = Belege, Prio = Prioritätsklasse (§8).

### 4.1 Hauptbefunde (C30-01 bis C30-08)

| C30 | U30 | Befund | Kat. | Bel. (Nachricht/Turn) | Ursache, Code-Stelle | Prio |
|---|---|---|---|---|---|---|
| 01 | 11 | Klares Paketgebot gilt als bedingt und ist nicht annehmbar | MF | M192/T89, M193 | Konzessives „even if" in „I'd not go higher even if you sit here…" wird als offene Bedingung gelesen (`openConditionNear`, finance_evidence.js:480/443). Folge: `dealTerms` setzt „unverified" (world.js:5190–5223), `offerAvailability` meldet „bid does not bind" (trade.js:328), das Gebot fehlt in BIDS. Planner setzt `offer:null`, Reparatur `sell object:null` scheitert am Schema: NOT EXECUTED (46 s, 2 Aufrufe). Nachgerechnet: ohne den „even if"-Halbsatz gibt die Funktion `null` zurück. | A |
| 02 | 11 | Alternativgebote derselben Antwort verdrängen sich; das annehmbare verschwindet | MF + PX | M196/T90, M197/T91, M198 | Zwei Probleme. (1) Ein neues verifiziertes oder bedingtes Gebot schließt alle überlappenden Gebote desselben Käufers, auch die Alternative aus derselben Antwort (world.js:5314). Dadurch wird `offer.t196.7` (39 Gold, firm) sofort `expired`; offen bleibt nur `offer.t196.8` (42 Gold, conditional). (2) Der Extractor (PX) macht aus einer bloßen Warenabgrenzung („bones and dust stay with Alaric") eine Bedingung und lässt beim 39er-Paket 2 von 11 Positionen weg. Ergebnis: kein annehmbares Gebot. Der Planner baut `sell {new:"the whole lot"}`, die Engine antwortet CANNOT SELL. Der Narrator erzählt in M198 trotzdem den Verkauf (NA, korrekt als overreach behandelt). | A |
| 03 | 01 | Sammelname als Art: getötete Rotte zählt nicht | MF | M112/T51, M113, M114 | Der Extractor legt „boar sounder" ×4 an. `familyOf` nimmt das Kopfnomen „sounder" (domain.js:778), also gilt `huntWhyNot` „another kind" (guild.js:381). Zusätzlich gibt es keine Populationszuordnung, deshalb Level 1 / HP 41 statt Fenster 4–7; auch die Levelprüfung wäre gescheitert. Nachgerechnet: `familyOf("boar sounder")` = sounder, ebenso „goblin band" = band, „wolf pack" = pack; „sounder of boars" = boar. Das gemischte Alter ist **nicht** ursächlich, alle vier waren adult. Der Guard (quest_count 0/2) war richtig; falsch war die Einordnung. | A |
| 04 | – | Zweiter Keilerauftrag bleibt „active" trotz Engine-Zählung 4/2 | AB | M251/T116, Endstand | `quest.ready` bucht nur der Extractor (world.js:3341). Die Abgabe würde funktionieren, weil `contractReady` bei `count_rule` die Engine-Zählung nutzt (guild.js:904–910). Status, Panel und Erzählerwissen bleiben aber auf „active". GPT nennt den Stand „READY"; das stimmt nicht. | B |
| 05 | 05, 10 | Jagdsuche liefert genau ein Tier; Gruppen zerfallen, Suchketten werden lang | UR + PX | M143–M157 (T65–T72) | `findIndividual` erzeugt pro Suche ein Tier (quarry.js:100–120). In M144 meldet der Extractor `count:4` auf der bestehenden Einzel-ID; die Menge geht verloren (world.js ~1911ff., von GPT belegt, hier bestätigt). In M146 entstehen 3 „survivors" ohne habitat; sie gehören damit keiner Population an. Die folgenden Suchen erzeugen deshalb neue Einzeltiere (M147, M151, M155). Ergebnis: 4 Suchen + 4 Kämpfe, 3 verwaiste lebende IDs. Auftrag und Bezahlung waren trotzdem korrekt. | B |
| 06 | 09, 10 | Pluralnamen bei Einzeltieren; Gegnerbuchstaben laufen über Begegnungen hinweg weiter | AB | M122–M127, M143–M157, M191, M207 | quarry.js:109 und Extractor-Populationen übernehmen die Art im Plural: „Boars A", „Goblins E", „F-Rank Boars Hide", „Crude Goblins Spear", „Boar Sounder Tusk". Das Matching über Wortstämme ist korrekt, die Anzeige nicht. | B |
| 07 | 23 | PULSE-Halt bei Aufbruch aus einem Wildnisgebiet bleibt am Startort: Tote bleiben anwesend, Ziel wird nie erreicht | MF | M255–M264 (T117–T121) | `bookOnTheWay` setzt den Halt in das Gebiet, in dem der Aufbruch erfolgt (world.js:1344ff., openArea). Die Obstgärten sind selbst ein Gebiet (kind `wilderness`), also gilt Straße = Start. Es entsteht nur `scene.moved {place:"On the way…"}` ohne `at`, `reset_present` oder Ortswechsel; `pulse.outcome` hält den Stopp an den Obstgärten fest. Vergleich M16/M24: Start in Siedlung oder Ort → Stopp `loc.alderwatch.umland` mit `reset_present`. M262 wiederholt denselben Pfad über den Extractor-Halt (C30-09). Dabei werden 210 Minuten Reisezeit gebucht, ohne Ortswechsel, und der Torwächter wird an den Obstgärten aufgenommen. M264: Der Narrator dementiert Tor und Ankunft. | A |
| 08 | 22 | PULSE verlangt „ONE group of people", die Personenregeln lassen aber nur Einzelne mit Handlung zu | UR | M256/T117, M258, M260, M262 | PULSE-Narratorzeile laut ST-Log: „DANGER: ONE group of this land's people or creatures…". Kreaturen haben `count`, Personen nicht. Die Gruppenreferenz wird als `collective_person` abgelehnt (world.js:1814). Fünf einzelne Banditen mit `threat:true` werden als `ambient` abgelehnt (world.js:1817–1825), weil die Regel `threat` nicht berücksichtigt. Ergebnis: sechs erzählte Zöllner, mechanisch einer; ein Flame Lance mit 126 Schaden beendet die „Gefahr". Insgesamt 13 ambient-Ablehnungen in M258–M262. | A |

### 4.2 Weitere Befunde (C30-09 bis C30-26)

| C30 | U30 | Befund | Kat. | Bel. (Nachricht/Turn) | Ursache, Code-Stelle | Prio |
|---|---|---|---|---|---|---|
| 09 | 23 | Extractor meldet die Ankunft am Stadttor als Halt | PX | M262/T120 | `halt` „stopped in the cart queue at Alderwatch's west gate … minutes 0". movement.js:130 definiert das Erreichen von Tor oder Wächtern ausdrücklich als Ankunft. Der Fehler verstärkt C30-07. | A (mit 07) |
| 10 | 02 | HUD-Reisesätze enthalten deutsche UI-Präfixe | AB | M21, M25, M75, M77, M85, M87, M91, M97, M261 | `naturalText` case `go` nutzt `s.label` (action_text.js:78): „I head for Weiter nach …", „Zum Tor: …", „Weiter (unerkundet): …". Eingeführt mit User29 P27; die Auswahl bleibt maßgeblich. | B |
| 11 | 08 | „Just call me Alaric" wird nicht als Vorstellung erkannt | UR | M139/T63, M140 | `pcSaysName` (knowledge.js:251–308) erlaubt vor „call me" nur Grußwörter oder Namen; „just" blockiert. Nachgerechnet: hearers = []. Die Wirkung ist gering, Garrick reagiert in der Prosa richtig. | B |
| 12 | 19 | Gegner wirken zu schwach, Aufstieg zu schnell | DE | M17, M113, M224, M236, M251, M259 | XP-Formel: 12 × Gegnerlevel × 5 × Rangabstand. Es gibt keine Abstufung nach Levelabstand innerhalb des Rangs. F-Brettjagden haben Level 4–7 (Ökologie, nie PC-Level). Gegen L12/13 mit INT 41 macht Arcane Wave 61–67 Schaden auf vier Ziele. Vier Keiler bringen 1520 XP (mehr als ein Level). L1→L13 in 121 Turns. | C (beobachten in E) |
| 13 | – | Extractor legt Kreaturen aus Spuren an | PX | M246 | „tracks … more than one set" wird zu `mon.crboars_hollowbrook_1..2` (lebend, kein habitat). Weitere Waisen: Hirschherde ×4, Überlebende ×3. Derzeit ohne Spielwirkung. | D |
| 14 | 06 | Der Müller bleibt bei der lokalen Verfolgung anwesend | PX | M143–M147 | Faltung bestätigt: Müller anwesend während der Goblinmulde. Kein `gone` gemeldet. | D |
| 15 | 16 | Falsche Besuchserinnerung („twice in two days") | NA | M202 | Wird als NPC-Memory gespeichert („repeat seller worth keeping"), nicht nur als Prosa. Geringe Wirkung. | D |
| 16 | 17 | Gleichnamige Beute wird nicht gestapelt angezeigt | AB | M207 | Getrennte Loot-IDs pro Gegner sind intern legitim. Zusammenfassung gehört in den HUD-Plan. | C |
| 17 | 20 | Dungeonzyklus steht nicht am Brett | AB | M241/M242 | `renewText` gibt es (living.js:1253), sie wird aber nur im Dungeon-Panel genutzt. Das Brett bietet den Räumungsauftrag täglich an, obwohl die F-Ebene erst nach 3 Tagen zurückgesetzt wird. | B |
| 18 | 04 | „Half a day" Weg, aber 60 Minuten gebucht | DE | M108, M118, M120, M130, M246 | Der Reiseboden ignoriert Entfernungsangaben im Ortsnamen. | C |
| 19 | 03, 15 | Brett wiederholt dieselben Muster | DE | M67, M171, M242 | IDs und Auszahlung korrekt. | C |
| 20 | 07, 12 | Garrick: Rang Proven nur erzählt; Gedächtnis bleibt erhalten | DE | M102, M138, M184–M188 | Keine mechanische E-Zuweisung. | D |
| 21 | 13, 14, 18 | „my room" als Reiseziel, Reiseknopf für Regionsziele, Ortsgranularität | AB / ZE | M62, M167, M175, Nutzerfeedback 4 | Gehört in den Orts-/HUD-Plan. | C |
| 22 | 21 | Alle Positionen der Keiler auf MEDIUM gesetzt | ZE | M248 | Gehört zum relativen Kampfsystem. | C |
| 23 | – | Panelrauschen: Primer-SHOP-Zeilen bei jedem Brettlesen | AB | M238, M242 | – | B (klein) |
| 24 | – | Latenz und Modellkosten | DE | alle | Freitextzug ≈ 10 + 28 + 19 s. Extraktion auch nach reinen HUD-Kampfzügen. Prompt-Cache 0. | D (später) |
| 25 | – | Lebensstufe bei erzählter gemischter Rotte | PX | M248 | „two half-grown young" werden als vier erwachsene L5–7 angelegt; zugunsten des Spielers. | D |
| 26 | – | Gasthaus „room and a bath" ohne Preis: NOT BOUGHT, danach HUD-Kauf | DE | M57–M59 | Zweistufig wie entworfen. | D |

### 4.3 Berechtigter Engine-Schutz (keine Änderung)

| Regel | Belege | Bemerkung |
|---|---|---|
| `guild_payout` | M28, M54, M102 | – |
| `coin_already_received` | M202 | – |
| `position:world_rule` | 12×, im Kampf | – |
| `attack_commitment` | M16 | – |
| `dungeon_way` | M90, M92 | – |
| `quest_count` | M114, M124 | Regel richtig, aber in M114 Folge von C30-03 |
| `pc_inventory` | M60 | – |
| `recover` | M52 | – |
| `place:schema` | M118, M184 | – |
| `ambient` | M30, M32, M190, M196 | Echte Szenenfarbe |
| `regard_evidence` | 9× | Teils Beziehungsmomente verloren; beobachten |

---

## 5. Ursachenanalyse

### 5.1 Handel: das Angebot muss vier Filter überstehen

Bevor eine Annahme buchbar ist, muss das Gebot nacheinander bestehen:
1. die Extraktion (Positionen, Preis, Phase, Bedingung);
2. den Preiswortnachweis (`priceEvidence`);
3. den Bedingungs-Regex (`openConditionNear`);
4. die Ersetzungsregel (world.js:5314).

Danach muss der Planner genau dessen ID wählen, oder `tradeTarget` muss über eine existierende Objekt-ID zuordnen.

Die Buchung selbst ist robust (M201, M209). Alle Fehlschläge entstanden vorher:
- **M193:** Filter 3 hat ein klares Gebot entwertet.
- **M196/M197:** Filter 4 hat die annehmbare Alternative gelöscht, der Extractor hat eine Warenabgrenzung als Bedingung markiert.

Danach fehlte jeweils jeder natürliche Landeplatz für „deal / 37 gold / 39 gold". Die erfolgreichen Verkäufe M201 (HUD) und M209 (Freitext mit IDs) zeigen: Sobald ein bindendes Gebot im Katalog steht, funktionieren HUD und Freitext.

**Bewertung:** Die Schutzziele (Eigentum, Bestand, Zahlung, Zustimmung, keine Doppelbuchung) sind richtig. Zu komplex ist der Lebenszyklus der Gebote und die Zuordnung der Annahme, nicht die Buchung. Ein formulierungsspezifischer Fix nur für „even if" würde den nächsten Fall nicht verhindern.

**Vorschlag für einen natürlicheren, freien und sicheren Handelsablauf („Annahme gegen sichtbare Optionen")**

1. **Optionen statt Ersetzung.**
   - Alle Gebote, die eine Antwort mit nachgewiesenem Gesamtpreis nennt, bestehen nebeneinander, als Alternativen desselben Händlers.
   - Ersetzt wird nur über Antworten hinweg: eine neue Antwort ersetzt ältere überlappende Gebote.
2. **Bedingung nur bei echter Voraussetzung.**
   - Als Bedingung gilt nur ein künftiges Ereignis, eine Erlaubnis, eine Frist oder eine Leistung des Spielers.
   - Konzessive Wendungen („even if", „even though", „whatever you say") sind keine Bedingung; das ist eine allgemeine Sprachregel.
   - Eine Warenabgrenzung („die Knochen behältst du") gehört in die Positionen und ist ebenfalls keine Bedingung.
3. **Die Engine ordnet die Annahme zu, nicht allein der Planner.** Bei Zustimmung des Spielers (Freitext `offer.accept`/`sell` mit fehlender oder unbekannter ID, oder HUD), anwesendem Gegenüber und offenen Optionen:
   - genau eine Option mit dem genannten Gesamtpreis → diese Option;
   - ohne Preis und genau eine bindende Option → diese Option;
   - mehrere Optionen ohne Unterscheidung → eine Rückfrage-Karte mit den Optionen als HUD-Knöpfen.

   Eigentum, Bestand, Preis und Geldbörse prüft weiter derselbe Buchungspfad.
4. **Echte bedingte Optionen sichtbar machen.** Sie erscheinen in HUD und Katalog mit ihrer Bedingung („conditional: appraiser approval"). Annehmen bucht nichts, sondern bittet den Narrator, die Bedingung aufzulösen.

**Wirkung:** M193 wäre mit Punkt 2 (bzw. 3) gebucht worden, M197 mit Punkt 1 + 3. Keine Schutzregel wird gelockert.

### 5.2 PULSE: ein Ortsfehler und eine Modelllücke

**(a) Platzierung des Halts.** Die Regel „Stopp im Gebiet des Aufbruchs" hat einen Randfall: Ist der Startort selbst das Gebiet (wilderness/region), fällt Stopp und Start zusammen. Dann:
- gibt es keinen Ortswechsel und kein `reset_present`;
- bleiben Tote und Ortsfiguren anwesend;
- sind die Gegner am alten Ort, während die Prosa eine Brücke beschreibt.

Jede Rückreise aus einem Jagdgebiet mit PULSE-Gefahrenhalt ist betroffen. PULSE-Fenster öffneten sich hier je Reiseetappe mit 10–13 %; ein Teil davon sind Gefahrenhalte. Die früheren Erfolge M16/M24 hatten andere Startorte. Das ist kein allgemeiner PULSE-Defekt.

**(b) Extractor-Halt am Ziel.** M262 meldet die Ankunft am Tor als Halt mit 0 Minuten. Der zweite Fehler läuft in denselben Randfall (a) und bucht zusätzlich 210 Minuten ohne Ortswechsel.

**(c) Menschliche Gruppen.** PULSE fordert ausdrücklich eine Gruppe, das Personenmodell kennt aber keine.

**(d) Was funktionierte:**
- Kampf gegen den materialisierten Anführer: Encounter, XP, Beute.
- Wegfortsetzung nach dem Halt (M261 GO erlaubt, PULSE geschlossen).
- Schutz vor vorzeitigem Angriff.

### 5.3 Gruppen und Jagd: vier Gruppenmodelle, gleiche Symptome, verschiedene Ursachen

| Modell | Beispiel | Ergebnis |
|---|---|---|
| Kreaturenzeile mit `count` und Pluralart | M16, M180, M248 | Korrekt |
| Kreaturen mit Sammelnamen als Art | M112 | Zählt nicht, falsches Level (C30-03) |
| Engine-Einzeltier + erzählte Gruppe | M143–M157 | Menge geht verloren, Waisen, lange Suchketten (C30-05) |
| Personengruppe | M256–M262 | Nicht abbildbar (C30-08) |

Die Symptome „Gruppe fehlt / zählt nicht / Jagd dauert lange" sehen ähnlich aus, entstehen aber an drei verschiedenen Stellen. Die Pluralnamen (C30-06) sind eine vierte, reine Anzeigeursache.

Der Lebenszyklus gewöhnlicher Gegner (TECH-02) ist für keinen dieser Fehler ursächlich und muss jetzt nicht vorgezogen werden.

### 5.4 Schwache Gegner

Hier wirken drei bestehende Entscheidungen zusammen:
1. Brettjagden folgen der Ökologie und nicht dem PC-Level.
2. Es gibt keine XP-Abstufung nach Levelabstand innerhalb eines Rangs.
3. Der Spieler hat konsequent INT gesteigert, und der Mage hat starke Flächenzauber.

Daraus folgt das schnelle Leveln gegen immer schwächere Gegner. Das ist kein Buchungsfehler, sondern eine Balancefrage für das relative Kampfsystem. Erst das E-Spiel zeigt, ob der Rangwechsel die Lücke schließt.

---

## 6. Abweichungen zwischen dieser Prüfung und den GPT-Reviews

### 6.1 Bewertung U30-01 bis U30-23

| U30 | Status | Kommentar |
|---|---|---|
| 01 | **korrigiert (Ursache)** | Symptom bestätigt. Ursache ist das Kopfnomen „sounder" (keine Familie, keine Population, Level 1). Gemischtes Alter ist nicht ursächlich, `takeOver` nicht beteiligt. Einstufung: A statt „beobachten". |
| 02 | bestätigt | Kleiner B-Fix in action_text.js, unabhängig vom späteren UI-Plan; die Abweichung stammt aus unserem P27. |
| 03 | bestätigt | C (Questvielfalt). |
| 04 | bestätigt | 60 Minuten statt eines halben Tags; C. |
| 05 | **bestätigt, erweitert** | Zusätzlich: Überlebende ohne habitat → keine Populationsmitglieder → neue IDs. Ursache gemeinsam mit „eine Suche = ein Tier". |
| 06 | bestätigt | Gering, D. |
| 07 | bestätigt | D. |
| 08 | **bestätigt, Ursache gefunden** | `pcSaysName` lässt vor „call me" nur Grüße zu; „just" blockiert. B. |
| 09 | bestätigt | B. |
| 10 | bestätigt | Buchstaben pro Begegnung als B; Lebenszyklus bleibt zurückgestellt. |
| 11 | **bestätigt, vertieft** | Zusätzlich: die 42er-„Bedingung" war eine Warenabgrenzung (Extractor). Allgemeiner Lösungsvorschlag in §5.1. A. |
| 12 | bestätigt (positiv) | – |
| 13 | bestätigt | C. |
| 14 | **noch nicht abschließend bewertbar** | Ohne Live-HUD-Zustand nicht prüfbar; C. |
| 15 | bestätigt | C. |
| 16 | **bestätigt, erweitert** | Die falsche Prämisse wurde als NPC-Memory gespeichert; D. |
| 17 | bestätigt | C (UI). |
| 18 | bestätigt als Designidee | C. |
| 19 | **teilweise bestätigt** | Zusätzliche Ursache: XP ohne Levelabstand. C, in E beobachten. |
| 20 | bestätigt | `renewText` existiert, wird aber am Brett nicht genutzt. B. |
| 21 | bestätigt | C. |
| 22 | **bestätigt, Ursache präzisiert** | Die ambient-Regel ignoriert `threat`. Strukturell widerspricht die PULSE-Vorgabe „ONE group of people" dem Personenmodell. A. |
| 23 | **bestätigt, Ursache geklärt** | Halt bei Start im Wildnisgebiet ergibt Stopp = Start (M256). In M262 meldet der Extractor einen Torhalt mit 0 Minuten, der wieder in denselben Pfad läuft; dabei werden 210 Minuten ohne Ortswechsel gebucht. A. |

### 6.2 Korrekturen an GPT und an meiner eigenen Phase A

- **GPT** nennt den zweiten Keilerauftrag „4/2 READY". Tatsächlich steht er auf **active** (C30-04).
- **Eigene Phase-A-Annahme** zu M197 („bindendes 39er-Gebot vorhanden, Planner wählt falsch"): Das war falsch. Laut Faltung war `offer.t196.7` bei M197 bereits `expired`. GPT hatte die Ersetzungsregel korrekt benannt.

---

## 7. Bisher nicht erkannte Fehler oder Zusammenhänge

1. **PULSE-Prompt vs. Personenmodell (C30-08):** Die Lücke ist strukturell. Jede PULSE-Gefahr mit Menschen erzeugt höchstens eine kampffähige Person.
2. **Halt-Platzierung bei Start im Wildnisgebiet (C30-07):** Das ist die eigentliche Ursache der „mitgeschleppten" Toten. Tote werden nicht mitgenommen; der Spieler verlässt den Ort nie.
3. **Extractor-Torhalt + 210 Minuten ohne Ortswechsel (C30-09):** Zeit wird gebucht, Bewegung nicht.
4. **Sammelnamen-Fehler betrifft auch „wolf pack", „goblin band" (C30-03):** Nicht nur Wildschweine sind betroffen; das Level fällt dabei auf 1, weil die Population fehlt.
5. **Zählung fertig, Status „active" (C30-04):** Eine engine-gezählte Jagd wird nie automatisch READY.
6. **„Just call me" (C30-11):** Konkrete Regelursache des Namensverlusts.
7. **XP ohne Levelabstand innerhalb des Rangs (C30-12):** Mechanische Hauptursache des Eindrucks „nur schwache Gegner".
8. **Kreaturen aus Spuren, Waisen-IDs (C30-13), Memory aus falscher Prämisse (C30-15):** Geringe Wirkung.
9. **Latenz:** Extractor Ø 19 s, auch nach HUD-Kampf; Prompt-Cache 0 (C30-24).

---

## 8. Priorisierte Empfehlungen

### A – vor einer Standardfreigabe erforderlich

| Paket | Inhalt | Befunde |
|---|---|---|
| A1 Reisehalt und Anwesenheit | Ist der Startort selbst das Gebiet, liegt der Halt in der übergeordneten Region bzw. auf der Straße, nie am Start; dabei `reset_present` wie bei allen Halten. Ein gemeldeter Halt an Tor, Wache oder Hof des Ziels gilt als Ankunft (bestehende Regel movement.js:130 auch für die Halt-Prüfung). Reisezeit nur zusammen mit einem tatsächlich gebuchten Wegpunkt (keine 210 Minuten ohne Ortswechsel). Gegenproben: M16, M24, geschlossene PULSE-Fenster. | C30-07, C30-09 |
| A2 Menschliche Gegnergruppen | Personen mit `threat:true` sind nie „ambient". Feindliche Personengruppen erhalten dasselbe Modell wie Kreaturen (Gruppenreferenz + `count`, Mitglieder mit Template des Landes), mindestens für PULSE-Gefahren. Die Crowd-Regel für echte Szenenfarbe bleibt. | C30-08 |
| A3 Handel – Optionen und Annahme | Alternativen derselben Antwort bleiben nebeneinander bestehen. Konzessive Wendungen und Warenabgrenzungen sind keine Bedingung. Die Engine ordnet eine Zustimmung über Gegenüber + Gesamtpreis einer offenen Option zu; bei Mehrdeutigkeit eine Rückfrage-Karte (§5.1). | C30-01, C30-02 |
| A4 Sammelnamen bei Arten | Kollektivnomen (sounder, pack, band, herd, flock, troop, swarm …) aus dem Inhalt sind nie das Kopfnomen; Familie und Population fallen auf die Tierart bzw. den Anker zurück. Gegenprobe: „boars", „wolves", „sounder of boars". | C30-03 |

### B – sinnvolle kleine Korrekturen

1. Eine Jagd mit erreichter Engine-Zählung wird automatisch READY (C30-04).
2. Gruppenjagd:
   - `count` auf einer bestehenden Jagd-ID materialisiert die fehlenden Mitglieder derselben Population, begrenzt durch den Restbedarf;
   - geflohene Mitglieder behalten ihr habitat und werden bei späteren Suchen wieder getroffen statt neu erzeugt (C30-05).
3. Anzeige im Singular („Boar A", „Goblin Spear"); Buchstaben beginnen pro Begegnung neu; interne IDs und Populationen bleiben unverändert (C30-06).
4. HUD-Reisesatz aus dem Zielnamen bzw. der semantischen Aktion statt aus dem UI-Label (C30-10).
5. Kurze Einleitungswörter vor „call me" / „I'm" zulassen (just, you can, please, simply) (C30-11).
6. Dungeonzyklus bzw. „Ebene in diesem Zyklus bereits geräumt" in der Brettzeile (C30-17).
7. Primer-SHOP-Zeilen nur einmal pro Szene anzeigen (C30-23).

### C – geplante Weiterentwicklung (in der vom Nutzer gewünschten Reihenfolge)

1. **HUD/UI-Designplan:**
   - Stapelanzeige gleichartiger Beute;
   - gemeinsamer Verkauf mehrerer Angebote;
   - Reiseknopf für Regionsziele;
   - Ortsgranularität (feste Regionen, ausgewählte dauerhafte Unterorte);
   - „my room" als Unterraum (C30-16, C30-21).
2. **Relatives Kampf- und Distanzsystem:**
   - erzählte Einzelpositionen;
   - Balance Mage/Flächenzauber;
   - XP-Stufung nach Levelabstand;
   - Gegnerstärke außerhalb von Dungeons (C30-12, C30-22).
3. **Welterweiterung und Questvielfalt:**
   - weniger Wiederholung;
   - Reisedauer nach Entfernung;
   - freiere Queststärken (C30-18, C30-19).
4. **Gegner-Lebenszyklus (TECH-02):** Erst bei konkretem Anlass; nicht vorziehen.

### D – beobachten / keine Änderung nötig

- Alle Schutzregeln aus §4.3.
- Müller-Anwesenheit (C30-14), Garrick-Rang (C30-20), falsche Händler-Erinnerung (C30-15), Kreaturen aus Spuren (C30-13), Lebensstufe der Rotte (C30-25), zweistufiger Gasthauskauf (C30-26).
- Latenz und Caching (C30-24): kein Fehler; Kandidat für eine spätere Optimierung (z. B. leichtere Extraktion nach reinen HUD-Kampfzügen), nicht vor der Freigabe.

---

## 9. Offene Abnahmepunkte

1. **Level 15 und Klassenentwicklung F→E** sind nicht natürlich erprobt: Angebot, Auswahl, Buchung, Gildenaufstieg Proven, E-Brett, E-Kampf, eventuell Dungeon-Ebene 2. Technische Tests existieren, ein Naturbeleg fehlt.
   - Der User30-Stand (L13, XP 815/1300) liegt nahe an L15.
   - Eine Fortsetzung ist der kürzeste Weg, sobald A1 bis A4 umgesetzt sind.
2. **Handel nach A3:** natürlicher Freitext mit Gegenangebot, parallelen Alternativen, „deal"/Betrag ohne ID und HUD-Annahme.
3. **PULSE nach A1/A2:** Halt bei Rückreise aus einem Jagdgebiet mit menschlicher Gruppe; Kampf, Flucht und Zahlung als Varianten; anschließende Ankunft.
4. **Gruppenjagd nach A4/B2:** Rotte, Rudel und Bande zählen; Überlebende werden wiedergefunden.
5. Ungeprüft aus diesem Lauf: Party und Helfer, bezahlte Behandlung, verdeckter Sprint (P04), vollständige Namensvetterprobe (P17).

---

## 10. Gesamtbewertung und Voraussetzungen für eine spätere Standardfreigabe

**Gesamtbewertung**
- Der Stand .288 ist im Spielgefühl und in der Verlässlichkeit der Kernmechanik deutlich besser als frühere Versionen; das deckt sich mit dem Nutzerurteil.
- Gilde, Dungeon, HUD-Kampf, Fortschritt, Rast und der HUD-Handel laufen stabil.
- Die Schutzregeln verhindern Fehlbuchungen zuverlässig.
- Die verbleibenden Blocker sind wenige, klar lokalisierte Randregeln. Sie treffen aber genau die Bereiche, die der Nutzer selbst als freigaberelevant nennt: Handel und PULSE, dazu die Gruppenjagd als Kern-Spielschleife.

**Voraussetzungen für die Standardfreigabe**
1. Die Pakete A1 bis A4 sind umgesetzt, mit Rot/Grün-Tests aus diesen Originalfällen: M192–M197, M112–M114, M255–M264, M256/M258.
2. Gegenproben aus den funktionierenden Fällen bleiben grün: M16, M24, M201, M209, M248.
3. Volle Regression und Replays (Batch, Modern) sind ohne unerklärte Abweichung.
4. Eine kurze natürliche Abnahme deckt §9 Punkte 1 bis 4 ab, insbesondere die Klassenentwicklung bei Level 15 und etwas E-Spiel.
5. Der Nutzer entscheidet ausdrücklich über die Freigabe. Regulärer Stand und Experiment bleiben bis dahin getrennt.

**Offene Nutzerentscheidungen**
1. **Handel:** vollständiges Paket A3 (Optionen + Zuordnung durch die Engine + Rückfrage-Karte) oder nur die beiden Minimalfixe (konzessive Wendung, keine Ersetzung innerhalb einer Antwort)?
2. **Menschliche Gruppen:** alle Mitglieder einzeln kampffähig (wie bei Kreaturen) oder eine Gruppe als ein Kampfverband mit Anzahl?
3. **Jagd:** soll eine Suche künftig die Gruppe der Population liefern (kürzer, gefährlicher) oder bei einem Tier pro Suche bleiben, nur mit gebundener Erzählmenge (B2)?
4. **Paketzuschnitt:** die B-Anzeigefixe gemeinsam mit A oder im HUD-Plan?
5. **Level 15:** die User30-Kampagne fortsetzen oder eine neue Kampagne?
