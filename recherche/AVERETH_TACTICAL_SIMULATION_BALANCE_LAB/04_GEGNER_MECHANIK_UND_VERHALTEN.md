# 04 · Gegner: Mechanik, Verhalten und Reihenfolge

18.12.2026 · A0 .311, nur gelesen und mit Overlays im Prototyp geprüft. Dieses Kapitel beantwortet die Ergänzung zum Auftrag. Sie fragt:
- ob Monster-, Elite-, Boss- und NPC-Mechanik für ein langfristig aussagekräftiges Balancing reichen;
- wie Gegnerintelligenz darstellbar ist;
- in welcher Reihenfolge Simulator, Gegnererweiterung, NPC-Kampf-KI und F/E-Balancing folgen sollten.

**Keine Produkterweiterung ist umgesetzt.** Alles Weitere ist Vorschlag.

## 1. Ist-Stand im Code

| Bereich | Heute | Beleg |
|---|---|---|
| **Kreaturen (19 Anker)** | Genau **ein** Angriff je Anker (`attack {name, damage_type, range}`). Werte skaliert mit dem Level (HP-Koeffizient 0,2, ATK 0,22, DEF/MDEF 0,2, Init 0,05). Keine Skills, kein MP/STA, keine Status- oder Resistenzwerte. | `content/monsters.json`, `src/npcgen.js scaleCreature` |
| **Elite / Boss** | Nur Multiplikatoren: Elite HP ×1,75, ATK ×1,15, DEF/MDEF ×1,1, Init +2. Boss HP ×2,5, ATK ×1,3, DEF/MDEF ×1,2, Init +3. Variante „strong“ +20 % HP/ATK. | `monsters.json` |
| **Kanonversprechen** | `elite_boss_text`: Elite „may gain one Trait/attack/reaction“, Boss „several coherent mechanics“. **Kein Code führt das aus.** So vermerkt bereits in der [Monsterdesign-Analyse §0](../MONSTERDESIGN_ANALYSE_20261028.md) und in KAMPF-04 („nicht umgesetzt“). | `monsters.json`, Register |
| **Personen-NPCs** (Ruleset 2: commoner, laborer, hunter, guard, bandit, hedge_mage, adventurer) | Echte Klassenbögen mit Skills, Ausrüstung über `materialise`/`creatureGear` und einer Signatur ab Level 5. **Angriffswahl** `npcAttackSkill`: der stärkste Rohschaden in Reichweite, Mehrfachtreffer wie `duelist.flurry` und `ranger.twin_shot` eingeschlossen. **Taktik** `npcTactic`, höchstens 3-mal je Kampf: Schutz passend zur erlittenen Schadensart, Finte, Selbstheilung oder -erholung per Skill unter 50 % HP. | `src/combat.js` 1196, 1424 |
| **Gegenstände von NPCs** | `itemAction(ctx, actorId, …)` ist für jeden Akteur gebaut, wird im Kampf aber **nur für den PC** aufgerufen (`runCombat` → `itemAction(ctx,'pc',…)`). Vorlagen tragen außer 12 Pfeilen des Jägers nichts. Munition von NPCs mit Bogen wird gebucht (`persistCombat` → `ammoSpent`). | `src/combat.js` 934/1664, `npc_templates.json` |
| **Verhalten (Planerpfad c, produktiv)** | In Reichweite angreifen, sonst heranrücken. Eine Person, die aus der Ferne beschossen wird, geht einmal in Deckung. Flucht und Kapitulation entstehen **nur** über erzählte Absichten (`enc.intents`), danach „flieht weiter“. Kein Temperament, keine Moral, kein Gruppenrückzug von Gegnern. | `npcDecide` 1075 ff. |
| **Gruppen** | Gemeinsame Zielwahl über `lineTarget` (instinktiv/taktisch). Taktische Akteure verfolgen Fernkämpfer (ENT-369/382). Rückzug als Gruppe gibt es nur für die Partei des Spielers. | `src/combat.js` |
| **Altpfad** | Temperamente skittish, aggressive, defensive und cautious mit HP-Schwellen für die Flucht stehen noch im Code, sind auf Pfad c aber abgeschaltet. ENT-22 und WELT-08 lehnen eine Moral- oder Temperamentzahl ab. | `npcDecide`, Register |

**Engine-Fähigkeiten, die Gegner heute nicht nutzen:**
- 48 Spieler-Skills mit 10 Effektarten: `area`, `extra_band` (Ansturm), `next_attack_buff` (Finte/Zielen), `barrier`, `temp_def`, `temp_mdef`, `incoming_damage_reduction`, `reposition`, `post_attack_temp_def`, `damage_reduction_next`.
- Mehrfachtreffer über `strikes`.
- `current.effects` am PC, das heute nur für eigene Buffs genutzt wird.

Es gibt **keinen** Statuseffekt (Gift, Blutung, Betäubung), keine Element-Resistenz und keine Abklingzeit.

### Bereits getroffene Nutzerentscheidungen

Aus der parallelen [Diskussion zur Wirtschaftssimulation](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md#schnittstelle-zur-gegnerentwicklung), Stand 18.12.2026, noch nicht im Register. Dieses Kapitel richtet sich danach.

1. **Gewöhnliche Monster** behalten ressourcenfreie Standardangriffe, **kein MP/STA**.
2. **Magische Wesen, Eliten und Bosse** erhalten zusätzliche Optionen. Bosse bekommen nicht nur mehr HP und Schaden.
3. **NPC-Kampfitems** hängen von Rang, Beruf, Wohlstand und Profil ab. Ein armer F-Bandit hat eher keine Tränke, ein junger F-Adliger vielleicht viele.
4. **Temporäres Kampfinventar** für Gegner:
   - Es wird bei Kampfbeginn erzeugt und bleibt während des Kampfes erhalten, auch über Reload.
   - Verbrauch wird tatsächlich abgezogen.
   - Bei überlebenden Gegnern wird es nach Kampfende verworfen und bei einer neuen Begegnung neu erzeugt.
   - Unverbrauchtes kann Beute sein.
   - Die Fortsetzung derselben Begegnung füllt nicht gratis auf.
   - Dauerhafter Besitz bleibt davon getrennt.
5. **Keine endgültige F/E-Kalibrierung** vor gemeinsamer Betrachtung von Kampf, Wirtschaft, Ausrüstung und Progression.

## 2. Reicht das für langfristig aussagekräftiges Balancing?

**Für normale F/E-Gegner reicht es als vorläufige Grundlage. Für Elite und Boss reicht es nicht.**

1. **Mehrere Monsterangriffe.** Eine Kreatur hat einen Angriff. Damit unterscheiden sich Gegner im Kampf nur durch Zahlen, Reichweite und Schadensart. Spieler-Entscheidungen bekommen keine Gegenspieler-Entscheidungen.
   - Folge für die Simulation: Die meisten Kämpfe sind über die Werte entschieden. Der Vorlauf zeigte überwiegend 0 % oder 100 % ([03 §2](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md#2-szenarien)).
   - Die Entscheidungsqualität des Spielers wirkt nur im schmalen Mittelband.
2. **Elite und Boss als Multiplikatoren.** Gleichstufige Elite-, Boss- und Doppelgeisterkämpfe waren im Vorlauf für alle Klassen 0 %. Ein Boss ist heute ein Kampf mit 2,5-facher Dauer ohne neue Entscheidung. Wer Elite und Boss **jetzt** über die Multiplikatoren balanciert, muss das wiederholen, sobald Signaturen oder Phasen kommen (KAMPF-04, ENT-238).
3. **NPC-Inventar und Verbrauchsgegenstände.** Die Mechanik ist vorhanden: `itemAction` für beliebige Akteure, Buchung über `persistCombat`/`usedUp`, `npcTactic` mit der Regel „unter 50 % HP stellt wieder her“. Es fehlen der Aufruf für NPCs und das beschlossene temporäre Kampfinventar (Nutzerentscheidung 4). Für die Balance ist das heute bedeutungslos, weil Gegner keine Tränke tragen. Mit profilabhängigen Kampfitems (Nutzerentscheidung 3) wird es ein eigener Balancefaktor. Beim Spieler entscheidet schon der Zeitpunkt eines einzelnen Tranks Kämpfe ([03 T1](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md#t1--entscheidungsqualität)). Bei Gegnern ist dasselbe zu erwarten.
4. **Gruppenverhalten.**
   - Zielwahl und Verfolgung sind da.
   - Es fehlt jede Reaktion der Gruppe auf Verluste. Wer heute flieht, flieht, weil der Erzähler es sagt.
   - Die Simulation ohne Erzähler bildet deshalb nur „bis zum Tod“ ab. Ob echte Spiele häufiger Gegnerflucht zeigen, kann die historische Auswertung beziffern ([02](02_HISTORISCHE_KAEMPFE.md)).

## 3. Gegenprobe T3: Gefährlichkeit hängt am Verhalten, nicht an der Intelligenz

Vier Verhaltensweisen auf denselben Seeds; der Spieler spielt `kplus`.
- **produktiv:** Kämpft bis zum Tod. Das ist die Baseline.
- **selbsterhaltend:** Flucht unter 35 % HP.
- **ängstlich:** Flucht unter 60 % HP.
- **Gruppenbruch:** Alle fliehen, wenn die Hälfte der Gruppe gefallen ist.

Die Overlays setzen die erzählten Absichten, die die Engine schon heute befolgt (`enc.intents = 'flee'`). Sie sind **Forschung, kein Produktverhalten**.

| Kampf (Spieler `kplus`) | produktiv | selbsterhaltend | ängstlich | Gruppenbruch |
|---|---|---|---|---|
| Schurke L10 gegen 3 Skelette L10 | **6/24** · XP 32 % | 6/24 · 32 % | **30/0** · 100 % | 6/24 · 32 % |
| Schurke L10 gegen 2 Keiler L10 | 18/12 · 67 % | 22/8 · 73 % | 22/8 · 73 % | 18/12 · 67 % |
| Magier L12 gegen Keiler-Elite L13 | 22/8 · 73 % | 22/8 · 73 % | **29/1** · 97 % | 22/8 · 73 % |
| Krieger L5 gegen 3 Goblins L6 | 30/0 · 100 % | 30/0 · 100 % | 30/0 · **87 %** (0,4 entkommen) | 30/0 · 100 % |
| Schurke L6 gegen 4 Wölfe L7, Krieger L5 gegen 3 Wölfe L6, Krieger L8 gegen 2 Schamanen L8 | 30/0 · 100 % | unverändert | unverändert | unverändert |

Jede Zelle zeigt Siege/Tode aus 30 Kämpfen und den **Kill-Anteil**, also getötete Gegner ÷ alle Gegner. Das ist ein Proxy, keine gebuchte XP; im Prototyp hieß das Feld `xpShare` ([TSL-GPT-05](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-05--xpshare-ist-ein-proxy--übernommen)). Mit greedy als Spieler zeigt sich dieselbe Richtung, etwa bei den 2 Keilern: 25/5 produktiv, 27/3 ängstlich. Rohdaten: [daten/experimente/](daten/experimente/).

**Was das zeigt:**
1. **Die Nutzerhypothese stimmt und ist groß.** Drei Skelette, die bis zum Ende kämpfen, töten den Schurken in 24 von 30 Kämpfen. Dieselben Skelette, die unter 60 % HP fliehen wollen, töten ihn nie. Für die Balance ist die Fluchtneigung eines Gegners ein Hebel von bis zu 80 Prozentpunkten Todesrate. Ihre Größe übersteigt die der meisten Zahlenänderungen.
2. **Fliehende Gegner entkommen heute nicht. Sie verschenken Züge.**
   - Sie müssen den Fluchtwurf gegen den ENGAGED stehenden Spieler bestehen und laufen danach weiter weg.
   - Der Spieler schlägt in dieser Zeit frei zu. „Entkommen“ ist in fast allen Zellen 0.
   - Ein Gegner, der „klug“ seine Haut retten will, wählt in dieser Regel also meist schlechter als einer, der weiterkämpft.
   - Ein glaubwürdiges selbsterhaltendes Profil muss dieselbe Fluchtabwägung treffen wie der Spieler ([03 T2](03_ENTSCHEIDUNGSARCHITEKTUR_UND_EXPERIMENTE.md#t2--wann-sollte-der-spieler-fliehen)). Das ist das stärkste Argument für einen **gemeinsamen Bewertungskern** von Spieler- und NPC-Entscheidung.
3. **Schwellen unter 35 % greifen selten.** Spielertreffer nehmen normalen F-Gegnern oft mehr als ein Drittel der HP. Der Gegner fällt, bevor er sich entscheidet. Der Gruppenbruch greift nie, weil die Gruppe den Spieler vorher tötet oder gemeinsam fällt. Wirkung zeigen Verhaltensweisen nur bei längeren Kämpfen (Elite, Boss, starke Gruppen).
4. **XP-Folge.** Entkommene Gegner geben keine XP. Bei ängstlichen Goblins fehlten 13 % der XP. Verhalten verändert also auch Progression und Wirtschaft.
5. **Technische Grenze des Overlays.** Die Absicht wird vor dem Spielerzug gesetzt, nicht im Gegnerzug selbst. Ein Gegner, den der Spielerangriff unter die Schwelle bringt, entscheidet erst eine Runde später. Für präzise Profile braucht die Forschung einen **Verhaltens-Hook** im Gegnerzug, siehe §5.

## 4. Gegnerintelligenz darstellen, ohne „Moralzahl“

Diskussion §4 verlangt getrennte Dimensionen. ENT-22 und WELT-08 schließen eine Moral- oder Temperamentzahl je Art aus. Die [Monsterdesign-Analyse §3.6/C2](../MONSTERDESIGN_ANALYSE_20261028.md) schlägt ereignisgebundene **Lageanlässe** vor: erster Verlust, Anführer gefallen, Hälfte kampfunfähig, Fluchtweg frei. Daraus folgt eine Darstellung als **Profil aus Regeln mit Anlass**, nicht als Zahl:

| Dimension | Darstellung | Beispiel |
|---|---|---|
| Kompetenz | Informationsstufe und Policy (instinktiv: Regel; taktisch: Regel plus Engine-Gegenprobe; Elite/Boss: begrenzter Rollout) | Wolf: instinktiv. Wache: taktisch. Boss: Gegenprobe vor Signatur. |
| Aggression | Wann sie angreift, heranrückt oder hält | Rudel rückt immer nach |
| Selbsterhaltung | Liste von Anlässen, die eine Fluchtprüfung auslösen, plus **dieselbe** Fluchtabwägung wie beim Spieler. Kein fester Schwellwert. | Untoter: keine Anlässe. Goblin: „erster Verlust“, „Anführer gefallen“. |
| Risikobereitschaft | Risikoprofil der Bewertung, wie beim Spieler | Berserker aggressiv, Wache vorsichtig |
| Zielpriorität | Gewichte auf sichtbaren Merkmalen: Nähe, Verwundung, Bedrohung, Fernkämpfer | Rudel: Verwundete. Wache: Bedrohung. |
| Gruppenkoordination | Gemeinsames Ziel (`lineTarget`), Lageanlässe der Gruppe | „Hälfte gefallen“ prüft für alle |

**Trennung (Diskussion §4):**
- **Baseline** heißt die produktive KI ohne Overlay. Gegen sie wird die Balance gemessen.
- **Experiment-Profile** laufen nur auf dem Laborbranch, als benannte Overlay-Sätze mit eigener Kennung im Ergebnis.
- **Sensitivitätsband:** Die Baseline wird zusätzlich mit der historisch beobachteten Rate erzählter Gegnerflucht gerechnet ([02](02_HISTORISCHE_KAEMPFE.md)). So wird sichtbar, wie stark der Erzähler die Schwierigkeit verschiebt.

**Grundlage für die spätere NPC-Kampf-KI (KAMPF-25):** dieselben Bausteine wie beim Spieler.
- `candidates` für einen NPC-Akteur, `fork` mit neuen Würfeln, Gegenprobe und Bewertung.
- Die Sicht ist auf das begrenzt, was die Figur wissen kann. Sie kennt keine Spielertränke im Rucksack und keine verborgenen Werte.

Die KAMPF-25-Leitplanke („nur zugängliche Information, legale Engine-Aktionen, deterministisch, datengetrieben, keine Modellaufrufe“) ist damit erfüllbar. Deterministisch heißt: Die Verzweigungen ziehen ihre Würfel aus einem eigenen, aus Seed und Zähler abgeleiteten Strom. Sie verbrauchen keine echten Würfe.

## 5. Wiederverwendung für spätere Gegnererweiterungen

Nur geprüft, nicht gebaut:

| Erweiterung | Vorhandene Mechanik | Was fehlt |
|---|---|---|
| **Zusätzliche Optionen für magische Wesen, Eliten und Bosse** (gewöhnliche Monster bleiben beim ressourcenfreien Standardangriff) | `skillAction` mit `strikes`, `area`, `extra_band`; `npcAttackSkill` wählt schon zwischen Angriffen | Kreaturen brauchen `fixed.actions`. Da gewöhnliche Monster kein MP/STA haben, liegt für Zusatzoptionen eine Aufladung bzw. Nutzungszahl je Kampf näher als ein Pool; ob magische Wesen einen Pool bekommen, ist offen. Die Wahlregel muss über den stärksten Rohschaden hinausgehen. |
| **Ansturm (ENT-238 Kandidat 1)** | `extra_band` (`warrior.charge`, `rogue.long_lunge`) | Nur Zuordnung zu Ankern und eine Ankündigungsregel (ENT-19: nur starke Angriffe ansagen) |
| **Rudeltaktik (ENT-238 Kandidat 2)** | `lineTarget` mit gemeinsamem Ziel, `next_attack_buff` | Bonusregel bei gemeinsamem Ziel; misst sich im Labor direkt am Rudel-Szenario |
| **Bossfähigkeiten und Phasen** | Effekte `barrier`, `temp_def` und `next_attack_buff` als Phasenwirkung. Verstärkung über `groupJoiners`/`addCombatant`. Gefahren über `hazard`-Features. | HP-Schwellen-Auslöser „genau einmal“, Ankündigung im Zug davor. Keine Zusatzaktion außerhalb des Zuges ohne Nutzerentscheidung (Monsterdesign §7 Frage 5). |
| **NPC-Tränke und Verbrauchsgüter** | `itemAction` (beliebiger Akteur), `npcTactic`-Regel „unter 50 % stellt wieder her“, Buchung `persistCombat`/`usedUp`, Beute über `endEncounterEvents` | Aufruf aus `npcAct`. Temporäres Kampfinventar nach Nutzerentscheidung 4: Erzeugung bei Kampfbeginn aus Profil, Erhalt über Reload, Verwerfen bzw. Beute bei Kampfende. Die Buchung für NPC-Halter ist zu prüfen. ~~Im Labor ist das als Szenario-Parameter „Gegner-Kampfitems“ messbar, bevor es gebaut wird.~~ Zurückgenommen ([TSL-GPT-04](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-04--zu-schmale-aufbauten--übernommen-präzisiert)): Das wäre eine Spielregel im Laborcode. Das Labor misst NPC-Kampfitems erst in einer Engine-Version, die sie enthält. |
| **Gruppenrückzug / Lageanlässe** | `enc.log` (Tode, Fluchten), `actorFlight`, Gruppenrückzug der Partei | Anlassregeln als Daten, nicht als Zahl; Nutzerentscheidung zu ENT-22 und Monsterdesign §7 Frage 4 |
| **Verhaltens-Hook** für die Forschung | `enc.intents` (heute im Labor genutzt) | Additiver Hook in `npcDecide`, Standard = produktiv. Er erlaubt Profile im Gegnerzug selbst. Kleine Produktänderung, braucht einen eigenen Auftrag. |

## 6. Empfohlene Reihenfolge

| Schritt | Inhalt | Warum hier |
|---|---|---|
| **1 · Simulator-Fundament und Baseline** | Gateway auf beiden Pfaden, Policies, Runner, Spuren; Messung gegen die **produktive** KI. Sensitivitätsband mit historischer Erzählerflucht. | Ohne Messinstrument lässt sich keine der folgenden Änderungen bewerten. Es ist billig und berührt kein Produkt. |
| **2a · Vorläufige F/E-Messung normaler Begegnungen** | Normale Gegner, XP-Tempo, Tränke; Übergabe an die parallele Wirtschaftsforschung | Gewöhnliche Monster behalten den Standardangriff (Nutzerentscheidung 1). Der Großteil des F/E-Kampfes lässt sich jetzt messen. Balancevorschläge bleiben vorläufig (Nutzerentscheidung 5). |
| **2b · Erste Gegnersignatur** (nach 2a; korrigiert nach [TSL-GPT-04](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-04--zu-schmale-aufbauten--übernommen-präzisiert)) | Ansturm oder Rudeltaktik (ENT-238) als **Engine-Experiment** auf eigenem Branch; das Labor misst sie mit denselben Fällen und Seeds, vor einer Produktentscheidung. Kein Laborcode mit Spielregeln. | Das Labor zeigt, ob die Signatur Spielerentscheidungen ändert (KAMPF-04: „konterbar“). Wiederverwendung §5. |
| **3 · Gegnererweiterung im Produkt** | Je Signatur mit ihrer **eigenen deterministischen Entscheidungsregel** in `npcTactic`-Art; Elite = 1 Signatur, Boss = Phasenereignisse | Jede Fähigkeit braucht eine Regel, wann sie benutzt wird. Eine allgemeine NPC-KI ist dafür nicht nötig. |
| **4 · NPC-Kampf-KI (KAMPF-25)** | Gemeinsamer Bewertungskern (Kandidaten, Gegenprobe, Profile) für Personen-NPCs, Elite und Boss. Verbrauchsgüter und Lageanlässe. | Erst jetzt ist der Aktionsraum bekannt, den die KI beherrschen muss. Vorher entstünde eine KI für Gegner ohne Optionen. |
| **5 · Gemeinsame F/E-Kalibrierung** | Kampf (einschließlich Elite/Boss und Gegner-Kampfitems), Wirtschaft, Ausrüstung und Progression zusammen; danach D/C | Elite und Boss hängen von 3 und 4 ab; die Endkalibrierung verlangt die gemeinsame Betrachtung (Nutzerentscheidung 5). |

**Gegenposition:**
- Wer **erst alles mit heutigen Gegnern balanciert** und danach erweitert, kommt schneller zu einem stabilen F/E-Stand. Elite und Boss sind dann aber zweimal zu kalibrieren.
- Wer **die NPC-KI vor die Gegnererweiterung** stellt, baut Entscheidungslogik für einen Aktionsraum, der sich danach ändert.

Die Empfehlung oben ist der Mittelweg. Normale Begegnungen werden sofort gemessen, Elite und Boss erst nach den Signaturen. Endgültige Werte gibt es erst in Schritt 5.

**Status:**
- Ist-Analyse **vollständig geprüft**.
- Wiederverwendung **teilweise geprüft**: Codepfade gelesen. NPC-Buchung von Verbrauchsgütern nicht im Lauf geprüft.
- T3 **teilweise geprüft**: kleine Stichprobe, Overlay mit Rundenverzug.
- Reihenfolge: vom Nutzer als **D1** beschlossen ([05 §8](05_FACHPLAN.md#8-beschlossene-entscheidungen-d1d9)), mit der Korrektur zu 2b.
