# UI-3 – Aktionskatalog: typisierbare Spieleraktionen, vorhandene Handler und Autorisierung (29.11.2026)

Ergänzt den [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) (Etappen E6–E8, E11). Reine Planung auf Produktbasis .270 (`5ae062b93819102ac056a87f4a4e15c6f1f6749c`); alle Zeilenangaben beziehen sich auf diesen Commit. Die Angaben stammen aus dem Codeaudit dieses Auftrags. Mit **[geprüft]** markierte Zeilen habe ich zusätzlich selbst an der Quelle nachgelesen, **[offen]** ist nicht belegt und vor der Umsetzung zu klären.

**Schreibweise:** `commands.js` ohne Pfad meint `src/v4/commands.js` (die Handler der Planner-Befehle). Die `#`-Befehle stehen in `src/commands.js` und sind mit Pfad genannt.

## 1. Die drei Eingabewege, die es heute gibt

| Weg | Ablauf | Modellaufrufe |
|---|---|---|
| **Systemaktion** (`#equip`, `#rest`, `#party wait/follow …`, `#assign`, `#pay`) | Der native Befehl ruft denselben Handler wie der Planner-Befehl auf (`native_actions.js:6–34`). Öffnet sich kein PULSE-Fenster, ist das Ergebnis ein Systempanel ohne Erzählung **[geprüft]**. | 0 (bei `#party invite/tactic` ein `party_decision`-Aufruf) |
| **Typisierter Zug** (`action_input`, Modus „Auswahl + Rollenspiel“) | geprüfte Auswahl, Absenkung auf den Engine-Befehl, danach Erzählung und Weltabgleich (`runtime.js:935–938`) | Narration + Extraktion, kein Planner |
| **Freitext** oder gemischter Modus | Planner, danach wie oben | Planner + Narration + Extraktion |

Wartezeiten im jüngsten persönlichen Test (User20, Median): Planner 6,2 s, Narration 26,6 s, Extraktion 23,5 s. Der Unterschied zwischen Systemaktion und typisiertem Zug ist also größer als der zwischen typisiertem Zug und Freitext.

**Folgerung für UI-3.** Jede Aktion bekommt zwei Einordnungen:

- **Typ A–D** nach Auftrag: A deterministisch und direkt typisierbar; B typisierbar mit Bedingung, Zustimmung oder Bestätigung; C Freitextentwurf; D nicht oder noch nicht sicher typisierbar.
- **Zugart:** Systemaktion (reine Verwaltung ohne Weltreaktion) oder typisierter Zug (die Welt reagiert, die Erzählung gehört dazu).

**Sendeart nach D3:** *sofort* (wie heute „Annehmen“: wird gesendet, wenn das Eingabefeld leer ist), *Entwurf* (Chip, bewusstes Senden) oder *Bestätigung* (ein ausdrücklicher zweiter Schritt bei unumkehrbarem Verlust oder Zahlung).

**Kein neuer Buchungsweg.** Neue Auswahltypen senken auf vorhandene Befehle des Planner-Vertrags ab (`content/commands.json`). Neue Systemaktionen erweitern nur die Tabelle in `native_actions.js` um Befehle, deren Handler schon heute sofort bucht. Es entsteht kein Handler, keine Regel und kein Prompt.

## 2. Bestand an Auswahltypen und Systembefehlen

**Auswahltypen** (`action_input.js:84`): `phase`, `surrender`, `negotiation_answer`, `sidestep`, `flee`, `attack`, `skill`, `move`, `use`, `quest.accept`, `trade.ask`, `trade.accept`. Mit E1 kommt `go` dazu.

**Systembefehle:** Anzeigen (`#status #skills #skill #class #passives #feats #domain #equipment #bag #item #quests #quest #effects #combat #npc #log #journal #map #audit #help`, `src/commands.js:452–471`), `#system`, `#assign` (`src/commands.js:473–495`), `#pay` (`src/commands.js:496–506`, `native_pay.js`), `#equip`, `#rest` (`native_actions.js`), `#party …` (`runtime.js:914–918`), `#go` (`runtime.js:921–925`).

**Reihenfolgeregel, die jede typisierte Fläche beachten muss:** Nach einer GO derselben Nachricht werden `activity`, `attempt`, `take`, `use`, `buy`, `offer.accept`, `sell`, `pay`, `equip`, `unequip` als „Ankunft steht aus“ abgelehnt (`commands.js:2114–2115`, `:2133`). Im Kampf sind Story-Befehle gesperrt (`planner.js:948–953`).

## 3. Katalog

Spalten: **Handler** = vorhandener Befehl und Fundstelle; **Prüfung** = was der Handler heute prüft; **Vorschlag** = Typ · Zugart · Sendeart · was neu zu bauen ist.

### 3.1 Aufträge und Gildenbrett

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Brett lesen | `board.read {rank}` · `commands.js:1713` | nur in einer Halle (oder nach einer GO dorthin als Konditional). Der erste Blick des Tages ruft den Brett-Generator (`runtime.js:757–812`); schlägt er fehl, wird nichts gebucht | **A** · typisierter Zug · sofort · neuer Auswahltyp `board.read`. Der Generatoraufruf bleibt (kein Planner) |
| Auftrag annehmen | `quest.accept` · `commands.js:1602` | gelistet, heutiges Brett, Mitglied, Rang, richtige Halle, keine Doppeljagd (`guild.js:148–152`); Vorschau `previewQuestAcceptance` | vorhanden, unverändert |
| Auftrag abgeben | `quest.turn_in` · `commands.js:1644` **[geprüft]** | in einer Halle: `completeContract` bucht sofort Auszahlung, XP und Partyanteile oder „the desk refuses“. Sonst abgelehnt bzw. Konditional einer GO | **A** in der Halle bei `contractReady` · typisierter Zug · sofort · neuer Auswahltyp `quest.turn_in`. Außerhalb der Halle: deaktiviert mit Grund und „Zur Halle“ (Reiseentwurf aus E1) |
| Auftrag aufgeben | `quest.abandon` · `commands.js:1685`, `:284–300` | nur aktiv; am Schalter geht der Schein zurück, sonst bleibt er; keine Auszahlung, keine XP | **B** · typisierter Zug · Bestätigung · neuer Auswahltyp `quest.abandon` |
| Zum Auftragsziel | – | Reiseoption aus E1 | **A** · Verweis auf den Reiseentwurf, keine eigene Aktion |
| Abgabebereitschaft anzeigen | `contractReady` (`guild.js:508–555`), `readyText` (`:358–364`), `defeatTally` (`:224`) | reine Anzeige | Anzeige im Aufträge-Pane |
| Fristen | `schedule.deadline` ist immer `null` (`guild.js:1265`). Listen laufen täglich ab; ein Räumungsauftrag scheitert, wenn andere die Ebene räumen (`living.js:754–761`) | – | keine Fristanzeige erfinden; gezeigt wird nur „Brett von heute“ |
| Registrieren, Beförderung | `guild.register` (`:1696`), `guild.promote` (`:1705`); Gebühr als Angebot `offer.registration` | Gebühr braucht Zustimmung | **C** zunächst (Freitextentwurf); **B** über die Angebotszustimmung, sobald 3.4 „Engine-Angebot annehmen“ steht |

### 3.2 Inventar, Ausrüstung, Boden

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Ausrüsten | `equip {object,slot}` · `commands.js:1762`; `#equip` | getragen, Ausrüstungsprofil, Rang, Slot; tauscht das bisherige Stück | **A** · Systemaktion · sofort · Fläche sendet `#equip <ID>` |
| Ablegen (Ausrüstung) | `unequip` · `commands.js:1811` | sofort | **A** · Systemaktion · sofort · `#unequip` in die Tabelle von `native_actions.js` aufnehmen |
| Vergleichen | `equipmentComparison` (`v4/items.js:137–146`), nur Text | reine Anzeige; es gibt keine strukturierte Vorschau | Anzeige des vorhandenen Vergleichstexts auf der Gegenstandskarte; keine neue Rechnung |
| Benutzen | `use {object,qty}` · `commands.js:1209`; Auswahltyp `use` | Heilmittel sofort und gedeckelt, Werkzeug bleibt, Nahrung wird verbraucht; Angriffsgegenstand außerhalb des Kampfes abgelehnt | vorhanden. Das Menü zeigt heute nur Angriffsgegenstände, Heilmittel, Rückkehrstein und gültige Skill Stones (`action_input.js:209–218`), die Prüfung lässt mehr zu (`:164`). **A**: Menü auf die geprüfte Menge erweitern. Zugart siehe Entscheidungsvorlage F2 |
| Aufnehmen (Boden) | `take {object,qty}` · `commands.js:1097` | freies Bodenobjekt (`groundAccess`, `features.js:247–252`) wechselt sofort; abgelehnt: unbekannt, schon gehalten, verschlossener Behälter, Ware eines Händlers. Bei anwesendem Hüter nur eine erzählte Übergabe | **A** für freie Bodenobjekte · neuer Auswahltyp `take` · Entwurf · Zugart siehe Entscheidungsvorlage F2. Mit Hüter oder verschlossenem Behälter: **C** (heutiger „Take…“-Entwurf bleibt). **Kanonbezug:** §9 hält fest, dass TAKE im Planner-/Enginepfad bleibt; ein typisiertes TAKE ist ein neuer Bedienweg und braucht die Freigabe aus F2 |
| Ablegen (fallen lassen) | `drop` · `commands.js:1165` | getragen; legt vorher ab; sofort | **B** · Bestätigung nur bei ausgerüsteten oder auftragsgebundenen Stücken, sonst Entwurf · neuer Auswahltyp `drop` |
| Geben | `give {object,qty,to}` · `commands.js:1182` **[geprüft]** | getragen; Empfänger anwesend: **sofort gebucht, ohne Zustimmungsprüfung des NPC**; Verkaufswortlaut: schwebend; nach einer GO oder bei abwesendem Empfänger: Konditional `hand_over` | **B** · typisierter Zug · Bestätigung (Eigentum geht sofort über) · neuer Auswahltyp `give`, Empfänger nur aus den Anwesenden. Die fehlende Annahmeprüfung ist Bestand und wird von der UI nicht geändert |
| Verkaufen | über den Handel (3.4) | – | Verweis in das Handelspanel |

### 3.3 Rasten und Schlafen

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Rast 30/60/120 min, eigene Dauer | `activity {kind:'rest',minutes}` · `commands.js:914`; `#rest` | nicht im Kampf; Zeit und Erholung je Stunde (HP 10 %, MP 15 %, STA 25 %) für ihn und folgende Begleiter; PULSE-Pause entscheidet vor der Buchung (`pulse.js:151–176`) | vorhanden, unverändert |
| Rast bis zum Morgen / bis Tagesanbruch | der Planner-Befehl kennt `until` mit den Werten `dawn`, `morning` und weiteren (`commands.json:136–146`), `untilMinutes` (`commands.js:192–199`) **[geprüft]**, Zeiten aus `rules.json time.until` (dawn 360, morning 480). `#rest` nimmt heute nur Minuten (`native_actions.js:22–24`) | gleiche Buchung | **A** · Systemaktion · sofort · `#rest until dawn` und `#rest until morning` im nativen Parser auf `untilMinutes` abbilden; beide Zeiten als Einträge der vorhandenen Dauerauswahl („bis Tagesanbruch 06:00“, „bis zum Morgen 08:00“). Keine neue Zeitregel |
| Schlafen statt Rasten | `activity {kind:'sleep'}`; gleiche Erholungssätze. Ein im selben Zug genommenes Zimmer muss gebucht sein (`commands.js:2096–2097`) | – | keine eigene Fläche: Erholung und Pausenfenster sind dieselben wie bei der Rast, der Unterschied liegt nur im Wortlaut. Wer ausdrücklich schläft, schreibt Freitext |
| Warnung „unsicherer Ort“ | `pauseSafety` (`pulse.js:93–99`): `dungeon`, `safe`, `street`, `exposed` | reine Anzeige | qualitative Zeile im Rast-Pane, nie eine Chance |

### 3.4 Handel, Angebote, Zahlungen

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Sortiment und Gebot erfragen | Auswahltyp `trade.ask` (`trade_input.js:45–57`) | nie Zustimmung | vorhanden |
| Kaufen, Verkaufen, Paketgebot bestätigen | Auswahltyp `trade.accept` → `offer.accept` (`commands.js:1453`) | nur im Modus „Auswahl + Rollenspiel“ (`runtime.js:907–910`); der Handler preist neu, verlangt feste Bedingungen und bucht sofort | vorhanden |
| Preisgrenze, Mindestpreis, eigenes Gebot | `buy {max_cp, any_price}`, `sell {min_cp}` | zählen nur mit den eigenen Worten des Spielers (`provenNumber`, `commands.js:103–107`) | **C** · bleibt Freitextentwurf. Eine getippte Zahl ohne Worte hat bewusst keine Wirkung |
| Freie Zahlung | Zahlungskarte, danach `#pay <ID>` (`native_pay.js:28–50`) | Karte offen, selber Zug, selber Ort, Empfänger anwesend, Münzen | vorhanden; die Karte bekommt im Designsystem einen Bestätigungsknopf, der `#pay <ID>` sendet (**B** · Systemaktion · Bestätigung) |
| Engine-Angebot annehmen (Torgebühr, Registrierung, Gildenfibeln, Schmiedeware) | `offer.accept {offer, lines}`; Angebote aus der Engine: `offer.gate.*` (`living.js:517`), `offer.registration` (`guild.js:68`), Fibeln (`guild.js:700–713`) | wie Kauf | **B** · typisierter Zug · Bestätigung. **[offen]**: ob `tradeDraft` Angebote ohne anwesenden Händler (Verkäufer „gate“) bereits zulässt. Wenn ja, über `trade.accept`; wenn nein, bleibt es beim Freitext, bis ein enger Auswahltyp für kanonische Engine-Angebote freigegeben ist |
| Vorauswahl des Handelspartners | `tradePartners` (`trade_input.js:7–13`) ist `scene.present` in Eintrittsreihenfolge; die mitreisende Party steht zuerst | **Ursache des bekannten Fehlers** „Gefährte statt Händler vorausgewählt“ | Reihenfolge der Auswahl: zuerst Personen mit offenem Angebot oder Händlerrolle, Partymitglieder zuletzt. Die Händlerprüfung gibt es schon (`traderHere`, `planner.js:193–199`), sie ist aber modulintern und muss lesend bereitgestellt werden. Reine Anzeige |

### 3.5 Bekannte Umgebung, Türen, Hindernisse

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Bekanntes Hindernis öffnen, überwinden, entschärfen, untersuchen | `attempt {feature, aim, approach, stat, tool, possible}` (nur Planner, `planner.js:78`) → `attemptEvents` (`features.js:182–211`) | Feature bekannt, nicht verborgen, am Ort; Untersuchen ohne Wurf; Werkzeug erleichtert; d100-Probe, sofort gebucht | **C** in E8 (Entwurf mit eindeutiger Feature-Bezeichnung): `approach` und `stat` sind eine Deutung der Spielerabsicht und bleiben beim Planner. Nur „Untersuchen“ (ohne Wurf) wäre direkt typisierbar; das wird erst bei belegtem Bedarf gebaut |
| Suchen | `activity {kind:'search'}` · `commands.js:1052–1094` | PER-Probe; kein erneuter Wurf für dieselbe Suche | **C** · Entwurf (was er sucht, ist Sprache) |
| Durch einen versperrten Weg gehen | GO | abgelehnt (BLOCKED) | Reiseoption deaktiviert mit bekanntem Grund (E1) |
| Bekannte Features anzeigen | `featuresAt` (nur nicht verborgene, `features.js:35–38`), `featureText` | reine Anzeige | Zeile im Umgebungsteil des Anwesende-Panes |

### 3.6 Charakterentwicklung

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Attributpunkte verteilen | `#assign <STAT> <n> …` · `src/commands.js:473–495` | atomar, sofort; Worte geben nie Punkte aus | **A** · Systemaktion · Bestätigung (unumkehrbar) · Verteilfläche im Charakter-Pane, die genau einen `#assign`-Befehl zusammensetzt |
| Passive annehmen, ablehnen | `passive.accept/decline` · `commands.js:1545–1594`, `acceptPassive` (`passive_growth.js:300–366`) | nicht im Kampf, noch angeboten, Slots und Ersatz, Stein noch gehalten; Ablehnen ist endgültig | **B** · typisierter Zug · Bestätigung · neue Auswahltypen; bei vollen Slots mit Wahl des zu ersetzenden Passivs |
| Skill oder Evolution annehmen, ablehnen | `development.accept/decline`, `acceptSkill` (`skill_growth.js:269–309`) | nicht im Kampf, Vorgänger auf P5, Rang; Ablehnen ist endgültig | **B** · wie oben |
| Klassenwahl (E, Stufe 15) | `acceptClass` (`class_growth.js:136–152`); Entscheidung `dec.class.e` mit Optionen | sicherer Zustand; Ablehnen verschiebt nur | **B** · wie oben, als Auswahlkarten |
| Offene Angebote anzeigen | `state.decisions[]` (Art `passive`, `skill`, `class`), höchstens drei offen | reine Anzeige | Zähler am Charakter-Tab, Karten im Pane |

### 3.7 Skill Stones, Manuals, Lehrer

| Aktion | Handler | Prüfung und Buchung | Vorschlag |
|---|---|---|---|
| Skill Stone verwenden | `use` → `stoneActivation` (`growth.js:280–291`) | nicht im Kampf, gehalten, Rang, Technik etabliert, noch nicht bekannt. Skill wird nach dem Zug gewährt, der Stein verbraucht; ein Forge-Aufruf benennt ihn (`runtime.js:620–630`) | **B** · typisierter Zug · Bestätigung („verbraucht den Stein“) über den vorhandenen Auswahltyp `use`. Der Forge-Aufruf bleibt |
| Manual studieren | `activity {kind:'study', learn, material, minutes oder until}` → `learningActivity` (`growth.js:315–434`) | Dauer nötig, Manual gehalten, Rang, höchstens drei Lernziele; Zeit und LP sofort (10 LP/h allein, Tagesgrenze 40, Technik 100 LP) | **B** · Dauerwahl wie bei der Rast · neuer Auswahltyp `study` mit Material-ID und Minuten · typisierter Zug. Eine Systemaktion scheidet aus: Der native Pfad ruft `withGrowth` nicht auf (`runtime.js:568`, `:591` gegenüber `:933`), der Abschluss eines Lernziels würde dort nicht gewährt |
| Bei einem Lehrer üben | `activity {kind:'train', teacher, …}` | Lehrer anwesend, ausgebildet, passende Tags, und eine Lehrzusage (gekaufte Stunde oder Fakt „teaches Alaric“, `growth.js:167–175`) | **B**, wenn eine Lehrzusage besteht; die Stunde selbst wird über den Handel gekauft. Ansprechen und Aushandeln: **C** |
| Bekannten Skill üben, Attribut trainieren | `growth.js:344–362`, `:442–478` | einmal täglich PP bzw. Fortschritt zu einem Passiv | **B** · wie Manual |

### 3.8 Party (Bestand, gehört fachlich zu UI-6)

`#party invite/tactic/wait/follow/remove/disband/accept/pay` (`runtime.js:914–918`, `party_actions.js:68–181`). Einladung und Taktik rufen `party_decision`; Warten, Folgen, Entfernen und Auflösen sind Verwaltung. Details und Einordnung im Masterplan, Abschnitt UI-6.

### 3.9 Charaktererstellung

- Heute reiner Freitext ohne Planner und ohne Erzählung: Schritt 1 erkennt den Klassennamen, Schritt 2 zwei Namen aus dem Starterpool (`intent.js:233–247`, `creation.js:6–47`). Die Antwort ist ein Systempanel.
- Auswahltypen sind in der Erstellung gesperrt (`action_input.js:96`).
- **A · Systemaktion · sofort**, ohne Engineänderung: Auswahlkarten senden eine gewöhnliche Nachricht mit dem Klassennamen bzw. den zwei Fähigkeitsnamen. Daten: `startClasses`, `starterPool`, `kitOf` (`content.js:136`, `:141`, `:115`), `state.creation`.
- Niedrige Priorität (einmal je Kampagne), siehe E11.

## 4. Was bewusst nicht typisiert wird (Typ D)

- Freie soziale Handlungen: überreden, lügen, drohen, flirten, um Arbeit bitten. Der Einstieg ist ein Entwurf (C), der Inhalt bleibt Sprache.
- Preisverhandlung mit eigenen Zahlen (3.4).
- Suche mit freiem Gegenstand, kreative Nutzung von Werkzeug und Umgebung.
- Jede Handlung, deren Erfolg von einer NPC-Entscheidung abhängt, als fertiges Ergebnis. Die UI stellt nur die Frage.
- Spielerwürfe per Knopf: Proben würfelt die Engine.

## 5. Neue Bausteine in Summe

| Baustein | Etappe |
|---|---|
| Auswahltypen `board.read`, `quest.turn_in`, `quest.abandon` | E6 |
| `#rest until …` im nativen Parser | E6 |
| Auswahltypen `take`, `drop`, `give`; `#unequip`; erweitertes Benutzen-Menü | E7 |
| Verteilfläche für `#assign`; Auswahltypen `passive.*`, `development.*`; `study`/`train` | E8 |
| Reihenfolge der Handelspartner; Bestätigungsknopf der Zahlungskarte | E6 (Partner), E8 (Karte) |
| Auswahlkarten der Charaktererstellung | E11 (optional) |

Alle neuen Auswahltypen laufen über dieselbe Tabelle, Prüfung und Revisionsbindung wie `go` (Masterplan §5.3). Für jeden gilt die Gleichheitsprobe: typisierte Auswahl und geplanter Freitext mit demselben Befehl ergeben dieselben Ereignisse.
