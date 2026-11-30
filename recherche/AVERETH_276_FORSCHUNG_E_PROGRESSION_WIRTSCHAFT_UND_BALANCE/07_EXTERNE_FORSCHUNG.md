# Beleg 07 · Externe Forschung: Progression, Solo-/Gruppenbalance, Ökonomie, organische Entwicklung

**Forschung E · 30.11.2026.** Webrecherche eines beauftragten Hilfsagenten (59 Quellen), von Claude gelesen und für Avereth eingeordnet. Kennzeichnung im Text: **[F]** dokumentierte Fakten, **[E]** externe Erfahrungsberichte/Kritik, **[I]** Schlussfolgerung des Hilfsagenten. Fan-Wiki-/Forenbelege sind am Ende markiert und vor harten Entscheidungen am Primärtext zu prüfen. [Hauptbericht](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

## Prüfvermerk Claude (gilt vor den [I]-Aussagen unten)

| Stelle | Einordnung |
|---|---|
| §3.1 „Bei festen Monster-XP steigt die Zahl der nötigen Begegnungen linear“ | **Trifft auf Avereth nicht zu.** Monster-XP wachsen linear mit dem Gegnerlevel (60 × Level); gleichstufige Kills je Level bleiben konstant 1,67 (Beleg 03 §1). Die „Hell Level“-Sorge betrifft nur die Rangdelle bei F-Gegnern ab L15 (×0,5) und fehlende passende Inhalte (Beleg 02 §3). |
| §2.1 Lanchester „S ≈ 7,5 F-Kämpfer“ | Rechnet nur mit ×1,4 Waffenstärke je Rang, nicht mit Levelwachstum. Die Fortschreibung der Produktformeln (Beleg 03 §2) zeigt einen weit größeren Abstand zwischen F und S, aber **schrumpfende relative Abstände zwischen benachbarten Rängen**. Die Kernaussage „×1,4 allein macht S nicht qualitativ besonders“ bleibt richtig. |
| §8.1 XP-Abschlag nach Erfolgswahrscheinlichkeit (Koster-Glocke) | Widerspricht der Kanonfestlegung ENT-48 (kein Farmnerf ohne Beschluss) nicht zwingend, wäre aber eine Formeländerung. Nicht empfohlen ohne natürlichen Farmbefund. |
| §2.2/§8.4 „Fray“-Nebenaktion, Moral/Flucht der Gegner | Neue Kampfmechanik; „Moral“ würde die Kanonregel „Flucht/Kapitulation aus Erzählabsicht, nicht aus Etikett“ berühren. Als Ideen in KAMPF-04/KAMPF-11 zu führen, nicht als Empfehlung. |
| §2.3/§8.5 Licht, Nahrung, Patrouillen je Abschnitt | Würde PULSE-/Zeitregeln ändern (U3-A, ENT-59: Dungeon-PULSE unverändert). Ausgeschlossen im Rahmen dieser Forschung; Ressourcendruck nur über Begegnungsverteilung (Beleg 02 §7). |
| §6 Gefährten-XP nach Beitrag | Widerspricht der geltenden gleichmäßigen Teilung (Kanon Party D4). Nur als Nutzerentscheidung denkbar; nicht empfohlen. |
| §8.10 Fertigkeitsbremse/Rost | Proficiency ist bereits je Skill und Kampf einmal, mit Gegnerschwelle und Siegbedingung gebremst; Rost widerspricht „keine Strafmechanik ohne Befund“. Nicht empfohlen. |
| §4/§8.7 Händler mit begrenztem Geld, regionale Sättigung | Mit der Handelsregel (Engine-Shop nur als separater Alternativentwurf, keine globale Marktverwaltung) nur als **örtliche, erzählte** Grenze vereinbar; Option im Wirtschaftsbeleg 05. |
| §7 Tabelle ungeeigneter Mechaniken | Übernommen; deckt sich mit Kanon §10 und ENT-03/ENT-33/ENT-36. |


Stand: 30.11.2026 · Web-Recherche, keine Codeänderungen.

**Kennzeichnung der Aussagen**
- **[F]** Dokumentierte Fakten: Regeltexte/SRD, offizielle Quellen, Entwickleraussagen.
- **[E]** Erfahrungsberichte und Kritik von außen: Designer-Blogs, Postmortems, GDC-Talks, Presse, Wikis, Foren. Die Belastbarkeit ist jeweils angegeben.
- **[I]** Eigene Schlussfolgerung für Avereth, nicht extern belegt.

Die Zahlen in eckigen Klammern verweisen auf die Quellenliste am Ende.

---

## 0. Die zehn wichtigsten Befunde

1. **[F/E] Das Tempo einer Progression ergibt sich aus der Zahl der Begegnungen pro Stufe, nicht aus der XP-Kurve.** Koster rät, Stufenabstände als gleichmäßige Rampe von „number of successful encounters“ zu definieren und die XP pro Monster daraus abzuleiten [37].
2. **[F] Mehrere schwache Gegner sind gefährlicher, als ihre Summe vermuten lässt.** D&D 5e (2014) multipliziert die Monster-XP mit ×1,5 bis ×4 [1]. Koster rechnet vor: „Two 90% matches simultaneously is not an 80% match!“ [37].
3. **[F] Eine Gruppengröße wird in den Systemen über die Anzahl der Gegner ausgeglichen, nicht über stärkere Einzelgegner.** PF2e sagt das ausdrücklich [2]. Für Avereth ist das ohne Skalierung nicht verfügbar. Ein Solo-SC muss die Lücke deshalb über Ort, Taktik und Gefährten schließen.
4. **[F] Begrenzte Genauigkeit hält Horden niedriger Stufe relevant.** Belegt ist das für 5e (bounded accuracy) und für PF2e mit der Variante „Proficiency without Level“: „a large group of low-level monsters can still be a significant threat to a high-level PC“ [3][5].
5. **[F/E] Nutzungsbasierte Steigerung lädt zum Farmen ein**, wenn man sie nicht absichert. Beispiele sind FF2 (Angriffe auf die eigene Gruppe), Oblivion (Efficient Leveling) und Skyrim [17][18][19]. RuneQuest/BRP bremst das mit dem „Roll-over“-Wurf und einer Prüfung erst am Ende des Abenteuers [14].
6. **[F] Ohne Skalierung funktionieren Kenshi, Gothic und Elden Ring über eine harte Welt am Anfang und die Freiheit, später zurückzukehren** [21][22][23]. Das Gegenbeispiel ist ESO mit „One Tamriel“ [20].
7. **[F/E] Wirtschaften scheitern an zu schwachen Senken und an Subventionen.** UO: „not nearly enough drains“; durch Login-Belohnungen verlor Gold etwa das Hundertfache an Wert [28]. Path of Exile macht jedes Währungsitem selbst zur Senke [32].
8. **[F] XP für Gold, Entdeckung oder Gelübde lenkt das Spielverhalten weg vom Töten.** B/X: „usually 3/4 or more“ der XP stammen aus Schätzen [10]. Numenera vergibt XP für Entdeckungen [34], Ironsworn für erfüllte Gelübde [12].
9. **[F/E] Sonderfähigkeiten aus Taten funktionieren, wenn sie ereignisgebunden, einmalig und nicht abzählbar sind.** Beispiele: PF1 Mythic Trials, Pendragon-Traits, Wildermyth-Themes [38][39][41]. Wer stattdessen Tötungen zählt, landet beim LOTRO-Slayer-Grind mit Beschleunigern aus dem Shop [44].
10. **[F/E] Bei Gefährten setzen moderne CRPGs auf geteilte XP für alle rekrutierten Figuren** (BG3) [46]. Wird nur die aktive Gruppe belohnt, fallen die Gefährten auf der Bank zurück (Pathfinder WotR) [48].

---

## 1. Progressionskurven und Rangsysteme

### 1.1 D&D 5e
- **[F] Begrenzte Genauigkeit.** Rodney Thompson führte den Begriff 2012 in der Kolumne „Legends & Lore“ ein. Der Übungsbonus steigt nur von +2 auf +6 [3]. Der Fortschritt verlagert sich auf Trefferpunkte, Schaden und Optionen. David Hartlage merkt an: „Mobs of weak monsters can threaten higher level characters“ [3].
- **[F] Spielstufen** (DMG 2014, S. 36): 1–4 „Local Heroes“, 5–10 „Heroes of the Realm“, 11–16 „Masters of the Realm“, 17–20 „Masters of the World“. Die Stufen sind laut Basisregeln „don’t have any rules associated with them“ [4]. Sie beschreiben also die Reichweite der Erzählung, keine Mechanik.
- **[F] Begegnungsbudget (2014).** Grundlage sind XP-Schwellen pro Charakter und Stufe, z. B. Medium 50 auf Stufe 1, 500 auf Stufe 5 und 5.700 auf Stufe 20. Die Monster-XP werden mit der Anzahl der Monster multipliziert: 1 = ×1, 2 = ×1,5, 3–6 = ×2, 7–10 = ×2,5, 11–14 = ×3, 15+ = ×4. Bei weniger als drei SC gilt der nächsthöhere Multiplikator [1].
- **[F] Abenteuertag.** „about six to eight medium or hard encounters in a day“, dazu etwa zwei kurze Rasten [1].
- **[E] DMG 2024.** Die Schwierigkeiten heißen jetzt low, moderate und high. Laut Community-Lesart fehlt der ausdrückliche Multiplikator. Sly Flourish urteilt, viele Monster mit niedrigem CR seien „way too hard“, während „single big CR monsters are going to die fast“ [6].

### 1.2 Pathfinder 2e
- **[F] Übungsränge.** Untrained +0; trained, expert, master und legendary ergeben Stufe +2, +4, +6 bzw. +8. Master ist ab Stufe 7 möglich, legendary ab Stufe 15 [7].
- **[F] Budget** für eine Gruppe von vier SC. Trivial 40, low 60, moderate 80, severe 120, extreme 160 XP. Jede weitere Person erhöht das Budget um 10/20/20/30/40.
- **[F] Wert eines Gegners nach Stufenabstand.** Von SC-Stufe −4 bis +4: 10, 15, 20, 30, 40, 60, 80, 120 und 160 XP. Das entspricht etwa **×√2 ≈ 1,41 pro Stufe**.
- **[F] Zur Gruppengröße** heißt es, das zusätzliche Budget solle in mehr Gegner oder Gefahren fließen, „not making one enemy tougher“. Die Belohnung bleibt gleich [2].
- **[F] „Proficiency without Level“** nimmt die Stufe aus dem Bonus heraus. Begründung: „even the world's best soldier can't guarantee a win against a large group of moderately skilled mercenaries.“ Die Annahme „2 Monster der Stufe n ≈ 1 Monster der Stufe n+2“ gilt in dieser Variante nicht mehr [5].
- **[F] Für kleine Gruppen** bietet PF2e Varianten an: Dual-Class (volle Merkmale zweier Klassen) und Free Archetype [8].

### 1.3 OSR (B/X, OSE), DCC
- **[F] XP für Gold in B/X.** 1 GM ergibt 1 XP, magische Gegenstände bringen keine XP. Moldvay schreibt: „most of the experience the characters will get will be from treasure (usually 3/4 or more)“ [10].
- **[E] Ursprung laut The Alexandrian.** Gygax revidierte die Monster-XP, weil Spieler Monster als „walking XP“ behandelten [9]. Ziel sei gewesen, „the treasure without fighting the monsters“ zu bekommen. XP seien „an efficient way of saying this is important“.
- **[F] Dungeon-Prozedur (OSE).** Ein Zug dauert 10 Minuten. Auf wandernde Monster wird typischerweise alle zwei Züge gewürfelt, mit 1:6. Pro Stunde ist ein Zug Rast nötig [11]. Licht, Zeit und Vorräte zusammen machen den Dungeon zu einem Spiel um Ressourcen.
- **[E] DCC-Funnel.** Jede Person spielt mehrere, meist bis zu vier Figuren der Stufe 0. Die Überlebenden werden Stufe 1 [13].

### 1.4 Forged in the Dark, Ironsworn/Starforged
- **[F] Blades in the Dark.** Stress ist eine eigene Ressource, mit der man Konsequenzen abwehrt. Ist die Leiste voll, entsteht ein permanentes Trauma [15]. Damit wird Abnutzung jenseits der Trefferpunkte erzählbar.
- **[F] Ironsworn.** Herausforderungen haben Ränge von troublesome bis epic. Eine Markierung bringt je nach Rang 3 Kästchen, 2, 1, 2 Ticks oder 1 Tick. Erfüllte Gelübde bringen 1–5 XP je nach Rang. Das Spiel ist „primarily intended for solo and small group play“ [12].
- **[F] Starforged** kennt Legacy Tracks für Quests, Bonds und Discoveries [12].
- **[I] Bezug zu Avereth.** Ironsworn ordnet den Rang einer Herausforderung der Fiktion zu, nicht der Stufe des SC. Das passt zur Regel „Gefahr folgt dem Ort“.

### 1.5 Nutzungsbasierte Steigerung: BRP/RuneQuest, Mythras, Elder Scrolls, FF2
- **[F] BRP/RuneQuest.** Eine erfolgreiche Nutzung bringt nur einen Haken. Erst am Ende des Abenteuers folgt ein Wurf, der **über** dem aktuellen Wert liegen muss. Gelingt er, steigt die Fertigkeit um 1W6 [14].
- **[E] Kritik an BRP.** Das Verfahren soll Verlangsamung bei hohen Werten abbilden. Hohe Werte erzeugen aber mehr Haken [14].
- **[E] Mythras.** Hier vergibt der SL Erfahrungswürfe pro Sitzung, statt sie an die Nutzung zu koppeln. Begründet wird das in Foren mit der Versuchung, Fertigkeiten nur fürs Abhaken einzusetzen. Dieser Beleg ist schwach.
- **[F] Oblivion.** Zehn Steigerungen in Hauptfertigkeiten ergeben eine Stufe, und Gegner werden mitskaliert. UESP beschreibt das „Efficient Leveling“ [17].
- **[E] Kritik an Oblivion.** PC Gamer nennt das System „busted“: Wer ineffizient steigt, unterliegt am Ende Banditen [17].
- **[F] Skyrim.** Jede Steigerung einer Fertigkeit zählt zur Charakterstufe. Begegnungszonen setzen bei Unterschreiten eine Mindeststufe [18].
- **[E] Exploits in Skyrim.** Es gibt Berichte über Charaktere der Stufe 100, die kaum die Startregion verlassen haben [18].
- **[F/E] Final Fantasy II.** Waffen, Zauber und Werte wachsen durch Gebrauch. GameSpot beschreibt das Ausnutzen „by bashing other party members in an elaborate seesaw of attacking and healing“ [19].

### 1.6 Abnutzung im Videospiel
- **[F] Darkest Dungeon: Licht.** Das Licht wirkt als Regler zwischen Risiko und Belohnung. Wenig Licht bedeutet mehr Gegnerschaden (+10–12,5 %) und mehr Stress (bis +40 %), aber auch deutlich mehr Beute [24].
- **[F] Darkest Dungeon: Lager.** Brennholz begrenzt die Zahl der Lager. Nahrungsstufen kosten 0, 2, 4 oder 8 Rationen. Es gibt 12 Respite-Punkte, und nach dem Lager droht mit 33 % ein nächtlicher Hinterhalt [24].
- **[F] Darkest Dungeon: Designziel.** Stress und Afflictions sollen „capture the human response to stress“ [25].
- **[F] Slay the Spire.** Trefferpunkte bleiben über die Kämpfe hinweg erhalten. Am Rastplatz wählt man zwischen Heilen und Verbessern. Das Balancing lief über Metriken wie die Wahlrate einer Karte und ihren Anteil in Siegerdecks [26].

### 1.7 Gegenstandsstufen und Seltenheit
- **[F] Diablo II.** Die Qualität reicht von low quality über normal, superior, magic und rare bis set und unique. Zuerst wird der Basisgegenstand bestimmt, dann die Qualität. Sets und Uniques setzen eine Mindest-qlvl voraus und haben relative Seltenheitsgewichte [30].
- **[F] Diablo III.** Jay Wilson sagte auf der GDC 2013, das Auktionshaus habe „really hurt the game“. Blizzard schaltete es ab, weil es „undermines Diablo's core game play: kill monsters to get cool loot“. Loot 2.0 brachte weniger, aber bessere Drops [31].
- **[F] Monster Hunter.** Ausrüstung wird aus Monster- und Umweltmaterialien geschmiedet. Ränge (Low, High, Master) schalten Materialstufen frei [29].
- **[F] Guild Wars 2.** Es gibt bewusst keine Ausrüstungs-Tretmühle [27].
- **[E] Kritik an GW2.** Die Einführung von Ascended-Gear galt vielen als Bruch dieses Versprechens [27].

### 1.8 Emergente Entwicklung ohne Klassen
- **[F] Kenshi.** „The world does not level up along with you, and the shops don't change their inventory“. Außerdem: „almost everyone will be stronger than you“ [21].
- **[E] Training in Kenshi.** Zähigkeit steigt laut Fan-Wikis durch erlittenen Schaden [21].
- **[F] Dwarf Fortress.** Ungenutzte Fertigkeiten rosten und verlieren nach Jahren dauerhaft Erfahrung [42].
- **[F] Caves of Qud.** Stufenaufstiege geben Mutationspunkte. Für 4 Punkte wählt man aus drei zufälligen Mutationen; außerdem gibt es Quellen in der Welt [43].
- **[F] Mount & Blade.** Ein Held mit der Fertigkeit „Trainer“ gibt jede Mitternacht Gruppenmitgliedern niedrigerer Stufe XP [50].

### 1.9 Gildenränge als Genre-Konvention
- **[E] Solo Leveling.** Die Leiter reicht von E bis S. Darüber steht ein inoffizielles „National Level“ mit nur einer Handvoll Figuren [36]. Diese Belege sind fanbasiert.
- **[E] Isekai-Gilden.** Sie reichen meist von F bis S. Aufträge niedriger Ränge sind Botengänge, Kräutersuche und Rattenjagd. Teilweise begrenzt das schwächste Mitglied den Rang der ganzen Gruppe [35]. Die Belege sind schwach, es handelt sich um Worldbuilding-Seiten.
- **[I] Folgerung.** Im Genre ist S kein „größeres A“, sondern eine kleine, namentlich bekannte Elite mit Wirkung auf politischer Ebene. Das passt zum Ziel „B–S qualitativ besonders und selten“.

---

## 2. Solo gegen Gruppe ohne Skalierung

### 2.1 Aktionsökonomie und Lanchester
- **[F] Lanchesters Gesetze.** Kann jede Einheit jedes Ziel angreifen und Feuer bündeln, gilt das Quadratgesetz: Kampfkraft ∝ Qualität × N². Bei Nahkampf mit begrenzter Front gilt das lineare Gesetz [51].
- **[F] Koster.** „Even halving their HP makes a very close thing. Add randomness and you die half the time.“ [37]
- **[I] Herleitung.** Mit Schaden d und Trefferpunkten h gilt im Quadratgesetz: Stärke ∝ d·h·N². Für Avereth ergibt sich daraus:
  - Steigen Schaden und Trefferpunkte pro Rang um je ×1,4, wiegt ein Kämpfer k Ränge höher im offenen Kampf nur etwa **1,4^k** Gegner auf. Ein S gegen F entspräche dann etwa 7,5 F-Kämpfern.
  - Im Engpass (lineares Gesetz) sind es etwa **1,96^k**, für S gegen F also etwa 57.
  - Positionierung (Tür, Brücke, Korridor) entscheidet folglich, ob die Überlegenheit trägt.
  - ×1,4 pro Rang allein macht S-Rang **nicht** qualitativ besonders. Das müssen nichtlineare Effekte leisten: Fähigkeiten, Reichweite, Flächenwirkung, Zusatzaktionen und Immunitäten.
- **[I] PF2e als Vergleich.** Dort ist eine Stufe etwa √2 wert. Dass „2 Monster der Stufe n ≈ 1 Monster der Stufe n+2“ ergeben, entspricht genau dem Quadratgesetz. Ein Faktor von ×1,4 pro Rang ist also eine Spreizung der Größenordnung, die Pathfinder pro Stufe verwendet.

### 2.2 Wie Regelwerke kleine Gruppen behandeln
- **[F] D&D 5e** verwendet bei weniger als drei SC den nächsthöheren Multiplikator [1].
- **[F] D&D-Sidekicks.** Im Essentials Kit (Stufen 1–6) und in Tasha's Cauldron (Stufen 1–20) gibt es vereinfachte Begleiter: Expert, Spellcaster und Warrior [16].
- **[F] PF2e** bietet für kleine Gruppen Dual-Class und Free Archetype an [8].
- **[E] Scarlet Heroes**, eine OSR-Variante für einen Spieler und einen SL [52]:
  - Der „Fray die“ verursacht jede Runde automatisch Schaden an schwächeren Gegnern, auch ohne Angriff.
  - Eine Schadenstabelle staucht die Würfelergebnisse.
  - „Defy Death“ bietet einen letzten Ausweg.
  - Ein Rezensent hält die Abenteuer für „slightly on the easy side“.
- **[F] Ironsworn** ist von Grund auf für Solo-Spiel gebaut [12].
- **[I] Folgerung.** Ohne Skalierung braucht ein Solo-SC eigene Werkzeuge gegen Überzahl, etwa:
  - einen „Fray“-artigen Nebenaktionseffekt gegen deutlich schwächere Gegner,
  - Einsatz des Geländes,
  - Moral und Flucht der Gegner, wie in OSR üblich,
  - die Anwerbung von Gefährten.
  Gegner abzuschwächen wäre dagegen verboten.

### 2.3 Abnutzung über den Tag statt härterer Einzelmonster
- **[F]** Die Grundlage bilden der Abenteuertag in 5e mit sechs bis acht Begegnungen [1], die wandernden Monster in OSR mit Zeitdruck [11] und die Kombination aus Licht, Nahrung und Lager in Darkest Dungeon [24].
- **[E] Sly Flourish** kommt für 2024 zum gleichen Bild: Einzelne Bosse sterben schnell, Mengen kleiner Gegner sind gefährlich [6].
- **[I] Folgerung.** Avereth kann die Schwierigkeit über Tiefe und Dauer steuern, nicht über Zahlen:
  - Jeder Abschnitt einer Dungeonetage kostet Zeit.
  - Zeit kostet Licht und Nahrung und löst Patrouillenwürfe aus.
  - Tiefer und länger heißt gefährlicher.
  - Die Gefahr folgt damit dem Ort, wie die Designregel es verlangt.

### 2.4 Bosse gegen die Aktionsökonomie
- **[F] Legendäre Kreaturen (5e SRD)** handeln außerhalb ihres Zuges. Lair Actions finden bei Initiative 20 statt [53].
- **[E] Matt Colville** prägte „Action-oriented monsters“, kurz gefasst als „position, escape, explode“. In „Flee, Mortals!“ (MCDM) gibt es Villain Actions: drei pro Begegnung, je eine pro Runde, in fester Reihenfolge. Hinzu kommen Minions [54].
- **[F] PF2e** sieht einen Solo-Boss der Stufe +4 als „extreme threat“ [2].
- **[I] Für Avereth** (eine Haupt- und eine Nebenaktion pro Zug):
  - Wächter erhalten Zusatzaktionen am Ende gegnerischer Züge, fest begrenzt pro Runde.
  - Phasen werden an Trefferpunkt-Schwellen ausgelöst.
  - Diener werden aus Lager oder Raum nachgezogen.
  - All das stammt aus der Etage, also aus dem Ort, und hängt nicht von der Gruppengröße ab.

---

## 3. Kurvenformen, Rangabstand, Bedeutung niedriger Gebiete

### 3.1 Kurven
- **[E] Drei Grundformen** beschreibt Game Developer [55]:
  - linear,
  - exponentiell, mit dem Problem: „very difficult to find the right coefficient“,
  - linear wachsende Abstände als Kompromiss.
- **[E] Sara Jensen Schubert (GDC Online 2011).** Eine flache Kurve fördert die Rückkehr zu alten Inhalten. Man solle aber „cap experience from significantly higher mobs“ [56].
- **[E] Koster.** „Number of encounters is the real pace“ [37].
  - Eine „Hell Level“ ist eine Stufe, deren Schwierigkeit nicht zu den Nachbarstufen passt. Sie erzeugt Abwanderung.
  - „Bottom feeding“: Spieler suchen sich Kämpfe mit hohem Ertrag gegen unterlegene Gegner, „because players are smart“.
  - Er schlägt vor, Belohnungen als Glockenkurve nach Erfolgswahrscheinlichkeit zu vergeben. Bei einem Abstand von −4 bis +4 gibt es 0 %, 10 %, 50 %, 80 %, 100 %, 80 %, 50 %, 10 % und 0 %.
  - Zufall sollte wie ein Kartenstapel funktionieren statt wie Würfel, um Pechsträhnen zu vermeiden.
- **[I] Rechnung für Avereth.** Die Schwelle pro Stufe beträgt 100 × Stufe, wächst also linear; die Summe wächst quadratisch.
  - Bis Stufe 15 sind das 10.500 XP, bis Stufe 30 insgesamt 43.500 XP.
  - Der Schritt 29→30 kostet 29-mal so viel wie der Schritt 1→2.
  - Bei festen Monster-XP steigt die Zahl der nötigen Begegnungen linear. Man soll deshalb in gefährlichere Orte ziehen; das ist gewollt.
  - Dann muss es aber **auffindbare** passende Gefahr geben. Andernfalls entstehen „Hell Levels“, besonders am Übergang von F nach E zwischen Stufe 14 und 15.

### 3.2 Vertikal gegen horizontal
- **[E] Definition.** Vertikal heißt mehr Zahlen, horizontal heißt mehr Optionen. Bei horizontaler Progression ist der Abstand zwischen neuen und erfahrenen Spielern („power-gap“) kleiner [27][57].
- **[E] Machtinflation** entwertet alte Inhalte samt deren Ausrüstung [57].
- **[F] Monster Hunter und GW2** gelten als Beispiele für horizontale Progression [27][29].
- **[I] Folgerung.** Für Avereth bietet sich ein Hybrid an:
  - von F bis B gemäßigt vertikal (×1,4),
  - ab B überwiegend horizontal und qualitativ: neue Handlungsarten, Zugänge und Verantwortung, keine bloßen Multiplikatoren.

### 3.3 Niedrige Gebiete relevant halten, ohne zu skalieren
- **[F] Gegenbeispiel ESO „One Tamriel“.** Alle Zonen werden skaliert, Stufen- und Allianzsperren entfallen [20].
- **[E] Kritik an ESO.** Der Fortschritt fühle sich weniger spürbar an [20].
- **[E] Koster zur „Database Deflation“.** Höherstufige Inhalte bringen stärkere Items. Diese „filter down“ in eine Wirtschaft mit zu wenig Senken. Alte Gebiete werden trivial, und das Aufleveln wird zum „prelude to the real game“ [28b].
- **[E] Gothic.** Die Welt ist handgemacht, nicht skaliert, und hat endliche XP. Manche Gebiete sind anfangs tödlich [22]. Diese Belege sind fanbasiert.
- **[F] Gothic: Lehrer.** Fertigkeiten lernt man bei Lehrern gegen Lernpunkte, teils gebunden an eine Fraktion [22].
- **[F] Elden Ring.** Miyazaki nennt die Freiheit, „return to a challenge later“ [23].
- **[F] Kenshi** siehe Abschnitt 1.8 [21].
- **[I] Mechanismen, die ohne Skalierung funktionieren:**
  - Begrenzte Genauigkeit bzw. eine Mindestwirkung, damit Horden niedriger Ränge eine Gefahr bleiben.
  - Materialbedarf: Gegenstände höherer Ränge brauchen Grundstoffe aus niedrigen Gebieten. Dieser Grundstoff stammt aus Monster Hunter.
  - Gebiete verändern sich (Seuche, Krieg, ein Dungeon-Reset mit Wächterwechsel). Die Gefahr steigt dann **durch Weltereignisse**, nicht durch die Stufe des SC.
  - Soziale Bindung durch Gildenpflichten: Ausbildung, Eskorten von Neulingen.

---

## 4. Langlebige Ökonomien

- **[F] Ultima Online (Koster).**
  - Modell 1: Adaptive NPC-Läden scheiterten, weil Handwerker zur Steigerung ihrer Fertigkeiten überproduzierten.
  - Modell 2: Ein geschlossener Kreislauf scheiterte am Horten; es gab „not nearly enough drains“.
  - Modell 3: Nach der Renaissance-Erweiterung und mit Login-Belohnungen war eine Goldmünze „a hundred times less“ wert. Koster spricht von einer „radical subsidy … for, well, logging on“ [28].
  - Auf UO geht der Begriff „faucet/drain“ zurück [28a].
- **[F] EVE Online.** Ein Faucet erzeugt ISK aus dem Nichts, etwa durch Missionsbelohnungen und Verkäufe an NPCs. Eine Senke vernichtet ISK, etwa durch Gebühren, Steuern und Reparaturen. CCP veröffentlicht dazu monatliche Berichte [29a].
- **[E] World of Warcraft.** Trotz Senken war die Inflation „inevitable“, weil das Spiel unbegrenzt Gold erzeugt [29b].
- **[F] Path of Exile.** „each currency item is its own sink“. Die meisten Tauschgeschäfte enden damit, dass das Item sofort verbraucht wird [32].
- **[F] Bannerlord.** Preise entstehen pro Stadt und Kategorie aus Angebot und Nachfrage der örtlichen Produktion. Karawanen gleichen sie aus, Kriege verzerren sie [33].
- **[E] Kosters „Gritty Systems“-Deck** behandelt Belohnung je Risiko und Zeit [37]:
  - Die Belohnung soll sich an der Erfolgswahrscheinlichkeit ausrichten.
  - Das Begegnungstempo hängt von Reisezeit und Spawnrate ab.
  - Handel verändert implizit die Preise.
- **[F] Alternativen zu XP für Kills:**
  - XP für Gold (B/X) [10].
  - XP für Entdeckungen (Cypher/Numenera): „You don't earn XP for killing foes … Discovery is the soul“ [34].
  - In Torment gibt es XP für eine gelöste Begegnung, nicht für den Kill [34].
  - Ironsworn vergibt XP für erfüllte Gelübde, Starforged zusätzlich Legacy für Bonds und Discoveries [12].
- **[I] Folgerungen für Avereth (Einzelspieler, deterministische Engine):**
  - Ohne andere Spieler ist die Inflation vor allem ein **Problem der Subvention**: Monster werfen Münzen ab, NPCs kaufen unbegrenzt an.
  - Händler sollten nur begrenzt Geld haben und je Region eine begrenzte Nachfrage mit Preisabschlag bei Sättigung.
  - Beute eines B-Rangs lässt sich in einem F-Dorf nicht zum vollen Preis verkaufen.
  - Nötig sind echte Senken:
    - Unterhalt: Reparatur nach Qualitätsstufe, Lagerung, Gildengebühren nach Rang.
    - Ausbildungskosten bei Lehrern.
    - Verbrauch von Material beim Handwerk.
    - Optionale Luxus- und Statusausgaben.
  - Keine Login- oder Zeitbelohnungen.
  - Nichtkampfaufträge (Bote, Eskorte, Ermittlung) sollten nach **Risiko × Zeit × Seltenheit der Fertigkeit** bezahlt werden, nicht nach Kampfäquivalent.
  - Zusätzlich sollten sie Ruf und Kontakte als nichtmonetären Lohn bringen.

---

## 5. Organische Entwicklung, Taten und Titel

- **[F] Pathfinder 1 Mythic.** Tiers werden über „trials“ erreicht, „independently of experience point progression“. Der SL bestimmt, was als Trial gilt, die Obergrenze liegt bei 10 Tiers [38].
- **[F] Pendragon.** Es gibt 13 gegensätzliche Traitpaare mit der Summe 20.
  - Ab 16 heißt ein Trait „Famous“, bei Exalted „can never act otherwise“.
  - Einen Haken gibt es bei kritischem Erfolg, bei normalem Erfolg nur, wenn die Handlung für die Geschichte zählt.
  - Steigerungen werden in der Winterphase ausgewürfelt.
  - Passionen inspirieren mit +5 oder +10, können aber in Wahnsinn kippen [39].
- **[E] Ultima IV.** Acht verborgene Tugendwerte. Ein Cheat, der sie sichtbar machte, führte sofort zum Min-Maxing [40].
- **[F] Wildermyth.** „Themes“ verändern Aussehen und Fähigkeiten durch bestimmte Ereignisse, teils erst nach einer Verstümmelung. Helden im Ruhestand kehren als Legacy-Figuren mit Stufen zurück [41].
- **[F] XCOM 2: War of the Chosen.** Negative Eigenschaften entstehen durch Verwundung durch bestimmte Gegner, durch wiederholtes Scheitern oder durch Erschöpfung. Die Krankenstation heilt sie, gebundene Kameraden helfen [45].
- **[F] Battle Brothers.** Der Hintergrund bestimmt Werte, Eigenschaften und Ereignisse. Verborgene Eigenschaften zeigen sich erst nach Anwerbung oder Probe [49].
- **[E] Dragon's Dogma.** Pawns erwerben Wissen über Gegner (0–3 Sterne) durch tatsächliche Kills und den richtigen Elementeinsatz [47]. Diese Belege sind fanbasiert.
- **[F/E] D&D.** Epic Boons gibt es 2014 erst ab Stufe 20 und nach Wahl des SL, 2024 als Talente ab Stufe 19. Jenseits von Stufe 20 gibt es laut Crawford weitere nach XP [58].
- **[E] Fallgrube LOTRO.** Slayer-Deeds sind Zähllisten für Kills, und Beschleuniger aus dem Shop verdoppeln die Kill-Credits [44].
- **[I] Folgerungen für Avereth:**
  - Freischaltungen an **einmalige, benannte Weltereignisse** binden, nicht an Zähler: z. B. „Wächter der 3. Etage von X ohne Rast besiegt“ statt „100 Goblins“.
  - Bedingungen verdeckt halten und erst im Nachhinein erzählen. Daraus folgt eine Engine-Regel: Die Bedingung prüft die Engine, das LLM erzählt nur.
  - Die „Entwicklung nach Meisterschaft und echten, unterschiedlichen Begegnungen“ ist bereits gegen Farmen geschützt. Gezählt werden sollten **verschiedene** Gegnertypen, Orte und Umstände, nicht Mengen.
  - Ein Gegengewicht wie Rost (Dwarf Fortress) oder ein zweiter Erfahrungswurf (BRP) verhindert, dass P5 einfach gesammelt wird.

---

## 6. Gefährten

- **[F] Baldur's Gate 3.** XP erhalten in der Regel alle rekrutierten Gefährten, auch die im Lager. Neue Gefährten werden auf die XP der Hauptfigur gesetzt [46].
- **[E] Dragon Age: Origins.** Gefährten im Lager bleiben eine Stufe hinter der Hauptfigur [46a]. Diese Belege sind fanbasiert.
- **[F/E] Pathfinder Kingmaker/WotR** lassen die Verteilung als Option wählen [48]:
  - Mit „Only active companions receive XP“ gilt: XP für sechs, geteilt durch die Gruppengröße. Ein Solo-SC erhält also das Sechsfache.
  - Der Vorteil verpufft, weil die Schwellen steigen.
  - Gefährten auf der Bank fallen zurück.
- **[F] Mount & Blade.** Die Fertigkeit Trainer gibt Gefährten niedrigerer Stufe täglich XP. Gefährten mit gegenseitiger Abneigung verlassen die Gruppe [50].
- **[F] Wildermyth und Battle Brothers.** Gefährten tragen Narben, Traits und Legacy und sind nicht austauschbar [41][49].
- **[I] Folgerungen für Avereth:**
  - Auch Gefährten ohne XP-Teilung organisch entwickeln: durch Nutzung, Lehrer und Taten, mit eigenem P-Fortschritt.
  - Gefährten-XP vom Beitrag abhängig machen, damit kein „Twinking“ entsteht, bei dem ein starker Gefährte den SC durch einen C-Dungeon trägt.
  - Einen Rückstand bewusst zulassen, ihn aber über Training (das Trainer-Prinzip) aufholbar machen.

---

## 7. Mechaniken, die für Avereth ungeeignet sind

| Mechanik | Warum ungeeignet | Beleg |
|---|---|---|
| Stufenabhängige Beute | Gläserne Rüstung bei Banditen zerstört Glaubwürdigkeit und den Seltenheitswert; die Gefahr folgt dann nicht mehr dem Ort | [E] Oblivion-Kritik [17][59] |
| Mitskalierende Gegner und Zonen | Verstößt gegen die Grundregel; Fortschritt wird unsichtbar; nicht-kämpferische Steigerung bestraft | [F] ESO, Oblivion, Skyrim [17][18][20] |
| Tägliche Login- oder Zeitbelohnungen | Subvention ohne Leistung, Inflation; in einem erzählten Spiel ohne Fiktion | [F] UO, Wert der Münze um das Hundertfache gesunken [28] |
| Gear-Score-Gates | Ersetzen die Weltlogik durch eine Zahl; Gilde und Prüfungen sollten erzählbare Taten verlangen | [I] |
| Globales Auktionshaus mit Festpreisen | Hebelt regionale Knappheit aus und untergräbt „kill monsters to get cool loot“ | [F] D3 [31], [F] Bannerlord als regionales Gegenmodell [33] |
| Respec auf Knopfdruck | Widerspricht organischer, nutzungsbasierter Geschichte; nur als teure, erzählte Umschulung (Lehrer, Zeit) denkbar | [I], vgl. Gothic: Lernpunkte sind dauerhaft [22] |
| Feste Klassenbäume | Widersprechen der organischen Entwicklung; Taten und Lehrer statt vorgegebener Knoten | [I] |
| Kill-Zähler als Fortschritt | Farmbare Checklisten, Grind, Druck zur Monetarisierung | [E] LOTRO [44] |
| Reine Nutzung ohne Bremse | Selbstangriffe, Endlosschleifen, Leveln durch Handwerk | [F/E] FF2, Skyrim [18][19] |
| Exponentielle Statistiken ohne Deckel | Alte Gebiete und Horden werden irrelevant (Mudflation), S verkommt zur bloßen Zahl | [E] Koster [28b], [F] Begrenzte Genauigkeit [3] |
| Würfel-Zufall für Seltenes ohne Pech-Schutz | Lange Pechsträhnen verursachen Abwanderung; ein Kartenstapel- oder Pity-System ist besser | [E] Koster [37] |

---

## 8. Ableitungen für Avereth

1. **Gefahrgrade nach Ort.** Jeder Ort und jede Etage bekommt einen Gefahrgrad, der dem Gildenrang zugeordnet ist (Ironsworn-Prinzip). XP und Beute ergeben sich aus dem Gefahrgrad des Ortes und dem Erfolgsrisiko, nicht aus dem Rang des SC. Gegen „Bottom Feeding“ hilft ein Faktor für die relative Unterlegenheit der Gegner (Koster-Glocke, PF2e-Tabelle). Das ist eine Belohnungs-Skalierung, keine Weltskalierung.
2. **Stufen über die Zahl der Begegnungen planen.** Vorgeschlagen wird etwa „8–12 passende Kämpfe pro Stufe auf F“. Daraus folgt der Faktor „Monster-Stuff“ pro Gefahrgrad. Der Übergang von F14 nach E15 sollte mit Zwischenetagen und Prüfungsaufträgen abgefedert werden.
3. **Formel für Überzahl.** Eine Anzeige von Gefahr und Belohnung nach D&D-Multiplikator oder Lanchester, abhängig von Gegnerzahl und Fokusfeuer. Keine Anpassung der Gegner an die Gruppengröße.
4. **Werkzeuge für Solo-SC.** Fray-Nebenaktion gegen klar Unterlegene, Engpass-Vorteile (lineares Gesetz), Moral und Flucht der Gegner, Gefährten anwerben.
5. **Abnutzung als Schwierigkeit.** Licht, Nahrung, Rasten und Patrouillen pro Abschnitt und Etage. Den Lichtregler nach dem Vorbild von Darkest Dungeon als freiwilliges Risiko für bessere Beute einsetzen.
6. **Hohe Ränge qualitativ.** Ab B nichtlineare Fähigkeiten: Reichweite, Flächenwirkung, Immunitäten, legendäre Passiven und Zugang zu Etagen, Fraktionen und Entscheidungen. ×1,4 pro Rang allein ergibt rechnerisch nur einen Faktor von 7,5 von F bis S.
7. **Wirtschaft.** Die Einkommen steigen pro Rang um ×2,5, also von F bis B um ×39. Dagegen stehen begrenzte Liquidität der Händler, regionale Nachfrage, Senken nach Rang (Gebühren, Unterhalt, Lehrer) und keine Zeitbelohnungen.
8. **Taten statt Zähler.** Einmalige Weltereignisse lösen Titel, Passiven und Entwicklungen aus. Die Bedingungen prüft die Engine, das LLM erzählt. Verdeckt halten, damit kein Min-Maxing wie bei Ultima IV entsteht.
9. **Gefährten.** Wachstum über eigene Nutzung und Training, Rückstand aufholbar machen, keine automatische Angleichung an den SC.
10. **Fertigkeitsbremse.** Einen P-Aufstieg erst nach Abschluss eines Einsatzes prüfen, mit einem Haken pro unterschiedlicher, riskanter Anwendung (BRP-Prinzip). Optional Rost für sehr lange ungenutzte Fertigkeiten.

---

## Quellen

1. D&D Basic Rules (2014), Building Combat Encounters: https://www.dndbeyond.com/sources/dnd/basic-rules-2014/building-combat-encounters
2. PF2e GM Core, Encounter Budget (AoN): https://2e.aonprd.com/Rules.aspx?ID=2716
3. Bounded Accuracy, D. Hartlage: https://dmdavid.com/tag/tag/bounded-accuracy/ ; Thompson, L&L 4.6.2012 (Archiv): https://web.archive.org/web/20120707065112/wizards.com/DnD/Article.aspx?x=dnd/4ll/20120604
4. Tiers of Play (Roll20 Compendium): https://roll20.net/compendium/dnd5e/Rules:Level%20Advancement ; https://arcaneeye.com/dm-tools-5e/what-are-the-tiers-of-play-in-dd/
5. PF2e Proficiency without Level: https://2e.aonsrd.com/rules/839-proficiency-without-level
6. Sly Flourish, 2024 DMG vs. Lazy Benchmark: https://slyflourish.com/2024_dmg_encounter_building_versus_the_lazy_benchmark.html ; D&D Beyond: https://www.dndbeyond.com/posts/1901-creating-combat-encounters-using-the-new-dungeon
7. PF2e Proficiency (AoN): https://2e.aonprd.com/Rules.aspx?ID=2098
8. PF2e Dual-Class/Free Archetype: https://2e.aonprd.com/Rules.aspx?ID=1327
9. The Alexandrian, Reactions to OD&D XP: https://thealexandrian.net/wordpress/4131/roleplaying-games/reactions-to-odd-experience-points
10. Delta's D&D, Expected Treasure and XP (Moldvay-Zitat): https://deltasdnd.blogspot.com/2011/10/on-expected-treasure-and-xp.html
11. OSE SRD Dungeon Adventuring: https://oldschoolessentials.necroticgnome.com/srd/index.php/Dungeon_Adventuring ; Alexandrian Running Sheet: https://thealexandrian.net/creations/running-sheets/dungeon-running-sheet-erichs.pdf
12. Ironsworn SRD: https://tedtschopp.github.io/Ironsworn-SRD/Ironsworn%20SRD.html ; Starforged Legacy: https://rsek.github.io/starforged-srd/moves/legacy
13. DCC Funnel (Sekundärquellen): https://www.tribality.com/2015/06/04/level-0-characters-for-a-dungeon-crawl/ ; https://olddungeonmaster.com/wp-content/uploads/2023/03/dcc-rules-for-5e-players.pdf
14. BRP Experience: https://brp.chaosium.com/basic-roleplaying/3-0-system/3-5-experience/ ; RQ Wiki: https://rqwiki.chaosium.com/rules/experience.html
15. Blades in the Dark, Stress & Trauma: https://roll20.net/compendium/BITD/Stress%20and%20Trauma
16. Sidekicks (D&D Beyond): https://www.dndbeyond.com/posts/906-how-to-play-sidekicks-like-heroes-in-tashas ; https://www.dndbeyond.com/posts/529-play-one-on-one-or-party-style-with-the-d-d
17. UESP Oblivion Efficient Leveling: https://content1.uesp.net/wiki/Oblivion:Efficient_Leveling ; PC Gamer: https://www.pcgamer.com/games/rpg/praise-the-nine-oblivion-remastered-doesnt-make-you-grind-your-minor-skills-to-level-efficiently-and-increasing-endurance-boosts-your-hit-points-retroactively/
18. Skyrim Encounter Zone (CK-Wiki): https://ck.uesp.net/wiki/Encounter_Zone ; UESP Leveling: https://en.uesp.net/wiki/Skyrim:Leveling ; GamesRadar: https://gamesradar.com/skyrim-player-explains-how-levelling-exploit-broke-their-whole-game
19. GameSpot FF II Review: https://www.gamespot.com/reviews/final-fantasy-ii-anniversary-edition-review/1900-6176175/ ; https://goombastomp.com/not-final-fantasy-ffiis-intriguing-flawed-progression-system/
20. UESP One Tamriel: https://en.m.uesp.net/wiki/Online:One_Tamriel ; PC Gamer: https://pcgamer.com/one-tamriel-open-up-the-elder-scrolls-online-to-every-explorer
21. Kenshi Release (RPG Codex): https://rpgcodex.net/article.php?id=11062 ; Toughness: https://kenshi.fandom.com/wiki/Toughness
22. Gothic (Steam-Diskussion): https://steamcommunity.com/app/65540/discussions/0/3084376689312864808/?ctp=4 ; Gothic II Training: https://strategywiki.org/wiki/Gothic_II%3A_Night_of_the_Raven/Training
23. VGC, Miyazaki zu Elden Ring: https://www.videogameschronicle.com/news/from-software-hasnt-intentionally-made-elden-ring-easier-but-expects-more-players-to-finish-it
24. Darkest Dungeon Wiki: https://darkestdungeon.wiki.gg/wiki/Camping ; https://darkestdungeon.wiki.gg/wiki/Light_Meter
25. Sigman/Bourassa, Affliction Deep Dive: https://gamedeveloper.com/design/game-design-deep-dive-i-darkest-dungeon-s-i-affliction-system ; GDC 2016 Postmortem: https://gdcvault.com/play/1023089/Darkest-Dungeon-A-Design
26. Slay the Spire Metrics (Game Developer): https://gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder ; GDC: https://gdconf.com/news/learn-slay-spires-successful-metrics-driven-approach-game-balancing-gdc-2019
27. GW2 Endgame-Wiki: https://wiki.guildwars2.com/wiki/Endgame ; PC Gamer Ascended: https://pcgamer.com/arenanet-guild-wars-2-gear-debate ; TenTonHammer: https://www.tentonhammer.com/articles/guild-wars-2-and-the-horizontal-progression-revolution
28. Koster, Evolution of UO's economy: https://www.raphkoster.com/?p=16263 ; [28a] Simpson 1999: https://gwern.net/doc/economics/1999-04-07-simpson-theingameconomicsofultimaonline.html ; [28b] Database Deflation: https://raphkoster.com/gaming/databasedeflation.shtml
29. Monster Hunter Crafting (PC Gamer): https://www.pcgamer.com/how-crafting-and-armor-skills-work-in-monster-hunter-world ; [29a] EVE Sinks/Faucets: https://www.engadget.com/2010-10-24-eve-evolved-isk-sinks-and-faucets.html , MER: https://forums.eveonline.com/t/monthly-economic-report-february-2021/302188 ; [29b] WoW Gold Sinks: https://www.engadget.com/2012-07-06-wow-archivist-an-expensive-history-of-gold-sinks.html
30. Diablo II Item Quality/Treasure Class: https://www.purediablo.com/d2wiki/Item_quality ; https://www.purediablo.com/d2wiki/Treasure_class
31. Jay Wilson GDC 2013: https://pcgamer.com/diablo-3-auction-house-jay-wilson ; Blizzard AH-Abschaltung: https://news.blizzard.com/en-us/article/10974978/diablo-iii-auction-house-update ; Loot 2.0: https://pcgamer.com/diablo-3-reaper-of-souls-loot-system-designed-to-cut-the-legs-out-from-the-auction-house
32. PoE Dev Diary, Rethinking Gold: https://pathofexile.com/forum/view-thread/55102
33. Bannerlord Dev Blog Economy & Trade: https://gamebanshee.com/k4cr3
34. Monte Cook, Cypher XP: https://www.montecookgames.com/cypher-system-experience-points/ ; dmdavid: https://dmdavid.com/tag/steal-this-rule-numenera-and-xp-for-discovery/
35. TV Tropes Adventure Guild: https://tvtropes.org/pmwiki/pmwiki.php/Main/AdventureGuild ; Isekai-Smartphone-Wiki: https://isekai-smartphone.fandom.com/wiki/Adventurer_Guild
36. Solo Leveling Wiki: https://solo-leveling.fandom.com/wiki/S-Rank ; https://solo-leveling.fandom.com/wiki/National_Level_Hunters
37. Raph Koster, „Gritty Systems Design for Retention“ (Folien): https://www.raphkoster.com/wp-content/uploads/2026/07/Gritty-Systems-Design.pdf
38. PF1 Mythic: https://legacy.aonprd.com/mythicAdventures/mythicGame.html ; https://pathfinder.d20srd.org/mythicAdventures/mythicHeroes.html
39. Pendragon Wiki (Chaosium): https://pendragonwiki.chaosium.com/rules/traits-and-passions.html ; https://pendragonwiki.chaosium.com/rules/the-winter-phase.html
40. Ultima IV Morality: https://lycaeum.ultimacodex.com/morality/ ; https://www.filfre.net/?p=1444
41. Wildermyth Wiki Theme: https://wildermyth.com/wiki/Theme ; RPGamer Review: https://rpgamer.com/?p=98272
42. Dwarf Fortress Rust: https://dwarffortresswiki.org/index.php/Rust
43. Caves of Qud Mutations: https://wiki.cavesofqud.com/wiki/Mutations
44. LOTRO Deeds: https://lotro-wiki.com/wiki/Deed ; https://www.tentonhammer.com/guides/lotro-deeds-virtues-master-list ; https://massivelyop.com/2022/12/13/lotro-legendarium-why-the-new-class-trait-system-changes-are-a-bigger-deal-than-youd-think/
45. XCOM 2 WotC Negative Traits: https://xcom.fandom.com/wiki/Negative_Traits
46. BG3 Experience: https://bg3.wiki/wiki/Experience ; [46a] Dragon Age Party Camp: https://dragonage.fandom.com/wiki/Party_Camp
47. Dragon's Dogma Pawns: https://dragonsdogma.wiki.fextralife.com/Pawns
48. WotR Shared XP Guide: https://djalis-pathfinder-wrath-of-the-righteous-hub.readthedocs.io/en/latest/Guides/SharedXP/active_xp/ ; Kingmaker (Steam): https://steamcommunity.com/app/640820/discussions/0/4340987401314915454
49. Battle Brothers Dev Blog #33/#49: https://battlebrothersgame.com/?p=1345 ; https://battlebrothersgame.com/?p=5655
50. Mount & Blade Skills/Companions: https://mountandblade.fandom.com/wiki/Skills ; https://strategywiki.org/wiki/Mount%26Blade/Companions
51. Lanchester & Spielbalance: https://giantbattlingrobots.blogspot.com/2010/07/lanchesters-laws-and-attrition-modeling.html ; https://en.wikipedia.org/wiki/Lanchester%27s_laws
52. Scarlet Heroes: https://beyondthebundle.com/2014-11-12/scarlet-heroes-brings-old-school-adventuring-into-1p/ ; https://projects.inklesspen.com/fatal-and-friends/angrymog/scarlet-heroes/
53. 5e SRD Legendary Creatures: https://5thsrd.org/gamemaster_rules/legendary_creatures/
54. Sly Flourish, Action-Oriented Monsters: https://slyflourish.com/action_oriented_monsters.html ; Flee, Mortals!: https://www.dndbeyond.com/posts/1729-creature-roles-how-flee-mortals-helps-you
55. Quantitative design – XP thresholds: https://www.gamedeveloper.com/design/quantitative-design---how-to-define-xp-thresholds-
56. GDC Online 2011, Schubert RPG Math: https://www.engadget.com/2011/10/12/gdc-austin-2011-kingsisles-sara-jensen-schubert-talks-rpg-math/
57. Vertical vs. Horizontal (Engadget): https://www.engadget.com/2014-02-05-mmo-mechanics-comparing-vertical-and-horizontal-progression.html ; Massively OP: https://massivelyop.com/2025/04/03/vague-patch-notes-whats-so-hopeless-about-horizontal-progression-in-mmos/
58. Epic Boons 2024: https://comicbook.com/gaming/news/dungeons-dragons-epic-boons-level-20-characters ; https://arcaneeye.com/mechanic-overview/dnd-2024-epic-boon-feats/
59. Oblivion leveled loot: https://www.pcgamer.com/games/the-elder-scrolls/oblivion-remastered-modder-has-already-fixed-its-awful-levelled-loot-system-after-very-reasonably-blacking-out-in-an-incomprehensible-fury

**Hinweise zur Belastbarkeit.** Folgende Angaben stützen sich nur auf Fan-Wikis oder Foren und sollten vor einer harten Designentscheidung am Primärtext geprüft werden:
- die Einordnung von DCC, Dragon Age, Gothic (Nicht-Skalierung), Solo Leveling und Isekai,
- das Fehlen des Multiplikators im DMG 2024,
- die Kingmaker-Formel.

Das Koster-Deck ist als PDF mit Upload-Datum 07/2026 abgelegt. Das ursprüngliche Vortragsdatum ist unbekannt.
