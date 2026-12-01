# Fachplan I · Beleg 08 – Monsterökologie, Artkarten, intelligente Kreaturen und Gildenaufträge (I-P8/I-P9)

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Forschung I Beleg 05](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · [Forschung J Beleg 07](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/07_GEGNERMECHANIKEN.md)

**Status:** **[T]** technische Vorschläge · **[E]** Artkarten als Contententwürfe. Grundlage: ENT-209–ENT-212, ENT-222, ENT-231, ENT-245, ENT-253, MON-08, MON-09, WELT-08. Keine Kampfwertänderung, keine Ökosimulation, keine Fraktionsverwaltung, keine Moral- oder Temperamentzahl.

---

## 1. Ist-Zustand der Produktpfade (.278) [P]

Zeilen in [Beleg 01 §4](01_CODEBELEGE_278.md#4-kreaturen-sapienz-und-dungeonslots).

### 1.1 Wo die Ebenen heute liegen

| Ebene | Datenort heute | Wer entscheidet | Befund |
|---|---|---|---|
| Körperplan | `entity.anchor`, `entity.profile` (19 Anker, `monsters.json`) | Engine über `speciesAnchor`/`anchorFor` (Alias-Tabelle, längster Treffer gewinnt) | Kobold ist Alias von `goblin`, Troll von `ogre` |
| Spezies | `entity.species` (≤ 40 Zeichen) | Erzählung/Extractor bzw. Slot | reiner Text |
| Sapienz | **keine eigene Angabe**: `sapient = kind !== 'creature'` (`envelope.js:37`), im Kampf `fixed.sapient` (`combat.js:48/88`) | Entitätsart | jede Kreatur ist mechanisch nicht sapient |
| Persönlichkeit | Karte, E3-Anker | nur Personen | Kreaturenkarte zeigt nur Art, Ausrüstung, Aufmerksamkeit (`context.js:217–243`) |
| Gesellschaft | `group`, Dungeon-`slot` | Erzählung, Slot | Gruppe nur gleicher Art und gleichen Ankers (`world.js:934–939`) |
| Zugehörigkeit | **nicht vorhanden** | – | Dominion und Court kommen im Code nur als Reichsorte vor; `allegiance` nur als freies Faktprädikat (`knowledge.js:48`) |
| Tatsächliche Feindschaft | Kreatur standardmäßig `side: 'hostile'` (`combat.js:84`); im C-Pfad ist das Temperament `null`, jede Kreatur damit „aggressive“ und darf angreifen (`envelope.js:38–40, 67`, `policy.js:13`) | Engine | Ausnahme nur über `threat: false` (Hintergrundtiere, friedlich erzählte Kreaturen) |
| Mechanische Gefährlichkeit | Level, Rang, Typ (normal/elite/boss) | Engine | unverändert |

### 1.2 Pfade für intelligente Kreaturen

| Pfad | Personen | Kreaturen heute | Stelle |
|---|---|---|---|
| Gespräch | frei erzählt, Karte mit Haltung und Wissen | frei erzählt, Karte ohne Haltung und Wissen | `context.js:217–243` |
| Wissensvermittlung | `learn from` erlaubt | **abgelehnt** (Quelle muss PC oder Person sein) | `world.js:1853` (.279: `:1907`) |
| Lehre | Trainer = Person mit `training` | nicht möglich | `growth.js:121` |
| Handel | UI-Partner nur Personen | UI nein; der Welt-Applier prüft bei `offer`/`bid` keine Art | `trade_input.js:8–13`, `world.js:3803, 4077` |
| Absprachen, Schulden, Bitten | Personen | nicht möglich | `world.js:1931–1932` |
| Kapitulation **gegenüber Alaric** | Verhandlung über `negotiators` | nur über erzählte Absicht `intent: surrender`; keine Verhandlung, keine Bedingungen | `surrender.js:7–9`, `world.js:1752–1762` |
| Kapitulation **Alarics** | an Personen | „No eligible recipient“ | `engine.js:185–192` |
| Gildenaufträge | nie gegen Personen (Brett) | Jagd auf **Populationen** (Ort + Art + Anker + Levelfenster), „Kill N X at Y“ | `guild.js:835, 380–384, 1300–1306` |
| Wahrnehmung | PER der Figur | fester Wert 5 für alle Kreaturen | `checks.js:24–29`, `rules.json:516–520` |

**Folge:** Ein sprechender Goblinhäuptling ist mechanisch entweder eine Kreatur (Goblin-Werte, keine Verhandlung, kein Wissen, keine Absprache) oder eine Person (Verhandlung, aber menschliches Werteblatt). Forschung I hat diese Lücke benannt; der Audit bestätigt sie und zeigt ihren Umfang: rund zwanzig Stellen prüfen ausdrücklich `kind === 'npc'`.

---

## 2. Zielmodell: sieben getrennte Ebenen (ENT-222, ENT-253)

| Ebene | Ziel | Datenort | Wer darf sie setzen | Paket |
|---|---|---|---|---|
| Körperplan | unverändert | Anker | Engine aus Art/Slot | – |
| Spezies | Weltname der Art | `species` + Artkarte (Lore) | Erzählung, Inhalt | I-P1 (Lore) |
| **Sapienz** | mechanisch wirksame Angabe für wenige Arten | **Inhalt**: Artenvorgabe in `rules.json` + optionale Abweichung an Slot oder Population | nur Inhalt; nie die Erzählung | M-S1 (später) |
| Persönlichkeit | wie Personen, später | Karte | Erzählung mit Beleg | M-S4 (später) |
| Gesellschaft | Lore der Art; mechanisch nur Gruppe und Slot | Artkarte, Slot | Inhalt, Erzählung | – |
| **Zugehörigkeit** | **individuell**, nie aus der Art | gebuchtes Faktum (`allegiance`, Eid) an der Entität | Erzählung mit Beleg | I-M4 Stufe 2 |
| Tatsächliche Feindschaft | Lage, nicht Art | vorhandene Gewaltregeln + Erzählung | Engine/Erzählung | unverändert |
| Gefährlichkeit | Werte, später Wahrnehmungsprofil und Signatur | Profil, MON-08, KAMPF-04 | Engine | J-Pakete |

**Regeln [T]:**
1. Eine Artkarte (Lore) erzeugt **keine** mechanische Berechtigung (ENT-222). Mechanisch wirksam wird Sapienz nur über ein Inhaltsfeld, das die Engine liest.
2. Reichszugehörigkeit ist kein Artmerkmal. Ein Kobold ist nicht automatisch eidgebunden, loyal oder feindlich (ENT-211); ein Wolf im Waldsaum ist nicht automatisch Mitglied einer Court-Linie.
3. Rang folgt Gebiet, Dungeon und Individuum, nie Art oder Reich (ENT-253). „Hochrangig“ heißt nicht „feindlich“.
4. Die Erzählung kann keine Sapienz und keine Zugehörigkeit hochstufen, die der Inhalt nicht kennt (Gegenstück zur Designation Lock für Elite).

---

## 3. Artkarten [E]

### 3.1 Aufbau und Ort

Artkarten sind **Lorebook-Einträge** (Wissensklasse Ö, Beleg 03 §1), geschlüsselt auf Artnamen, mit fester Gliederung. Sie sind kein Bestiarium und keine Datenbank (MON-09, UI-I4 bleibt Spielerwissen). Gegenüber dem Forschungsschema entfallen `diet` und `needs` als eigene Felder (gehen in HABITAT AND NEEDS auf) und `realms` (gehört nicht zur Art).

```text
SPECIES — <name> [PUBLIC KNOWLEDGE]
Body: <anchor in plain words; the engine decides stats>.
Mind: <S0–S5 in words>. Society: <form>.
Habitat and needs: <where, what it lives on, what draws it to people>.
Signs: <2–4 readable signs>.
Why it might not fight: <2–3 situational reasons>.
Danger: <rank tendency by place, not by species>.
```

**Wahrnehmung (Forschung J, ENT-231):** Die Artkarte darf Sinne beschreiben („wolves track by scent“). Mechanisch wirkt das erst mit MON-08 (Profilwert je Art/Rang oder Wahrnehmungssignatur). Bis dahin ist der Satz Erzählhilfe; er darf keine Probe ersetzen.

### 3.2 Entwürfe

**Goblins** (Schlüssel `goblin`, `goblins`, `warren`; P3: 19–25 % der Erzählerzüge in natürlichen Läufen, davon viele in Mossback-Läufen)
```text
SPECIES — GOBLINS [PUBLIC KNOWLEDGE]
Body: small, quick and wiry; the engine's goblin body; a few become hexers (goblin shaman).
Mind: fully sapient — speech, tools, plans and lies. Society: warrens under a chief and often a shaman, dozens strong; also outposts of a warren, rootless raider bands, trading families, and hired troops.
Habitat and needs: hills, old workings and forest edges; space, metal, salt and food, which draw them to stores, quarries and tools in winter.
Signs: tally marks on stone, stolen tools, snares, smoke from earth holes.
Why it might not fight: a ransom or a trade in salt or metal, a boundary truce, fear of a stronger beast that drove them out.
Danger: mostly low; old warrens hold a few tougher ones. A warren is a people, not a pest; independent warrens near human land are treated as raiders when they raid.
```

**Kobolds** (Schlüssel `kobold`, `kobolds`; ENT-211)
```text
SPECIES — KOBOLDS [PUBLIC KNOWLEDGE]
Body: small, scaled, goblin-sized (the engine uses the goblin body); not goblins.
Mind: fully sapient; a people of the Ashen Scale Dominion with its own oath tradition and craft pride — miners, carriers, interpreters, traders at border markets.
Society: oath-groups bound to a lineage or to each other; an oath is public and remembered.
Signs: oath-cords knotted at the wrist, soot-dark hands, careful speech in more than one tongue.
Why it might not fight: an oath-witness is present, trade is better than blood, a broken oath shames the whole group.
Not automatic: a kobold may be oathless, an exile, a merchant who thinks oaths old-fashioned, or simply hostile. Loyalty is personal, never a rule of the species.
```

**Ogres** (Schlüssel `ogre`, `ogres`, `troll`, `trolls`; P3: 0 % in natürlichen Läufen)
```text
SPECIES — OGRES [PUBLIC KNOWLEDGE]
Body: huge and slow to start; one blow can kill a novice (the engine's ogre body; "troll" is a local word for the same kind).
Mind: sapient, slow to reason but long to remember slights and favours. Society: alone or in pairs.
Habitat and needs: hills, deep woods, under bridges and in caves; they eat a great deal, which pushes wolves and boars into farmland.
Signs: snapped saplings, huge tracks, a bridge where a toll is "asked".
Why it might not fight: food as toll, a contest or a riddle, a detour, a go-between it trusts.
```

**Restless dead** (Ergänzung zu Beleg 03 §8; Schlüssel wie dort): Artkarten für `skeleton` und `ghoul` entfallen als eigene Einträge; der Eintrag „The restless dead“ trägt Ursache, Bindung und Lösung für beide. **Aasghule** (F) an schlecht bestatteten Armen- und Schlachtfeldern erklären die natürlichen Gräberfeld-Jagden; **Gruftghule** (E) liegen tiefer in gebundenen Grüften. Untote vermehren sich nicht; ihre Population folgt den Toten und der Ursache.

**Spirits** (Beleg 03 §8): Orts-, Toten-, Irr-, Mana- und Court-Geister; nicht automatisch feindlich. Die aggressive Kampftendenz des Ankers `spirit` bleibt mechanischer Standard und ist keine Weltaussage.

**Wolves** (Schlüssel `wolf pack`, `wolves`; Ökologie, keine Sapienz)
```text
SPECIES — WOLVES [PUBLIC KNOWLEDGE]
Body: the engine's wolf body. Mind: animal cunning; they learn traps and remember people.
Society: a family pack of three to ten holds a territory the size of a whole stretch of country, not a copse.
Habitat and needs: woods and moor edges; deer and boar, and sheep where folds are unguarded.
Signs: howling at dusk, kills at the edge of the woods, bundled tracks.
Why it might not fight: fire and noise, a guarded fold, a full belly, a cornered pack that is let go.
Not every wolf belongs to the Verdant Fang Court; lineage wolves of the Court are rare, larger and speak.
```

**Crystal beetles and mineral slimes** (Schlüssel `crystal beetle`, `mineral slime`; Ökologie der Kristalladern; Glimmerdeep bleibt unverändert, die Karte nennt keinen Dungeon)
```text
SPECIES — CRYSTAL BEETLES AND MINERAL SLIMES [PUBLIC KNOWLEDGE]
Beetles graze on mana-bearing crystal and live in nests around a queen; slimes clean up what dies or crumbles near the veins. Both live only where crystal grows. Neither plans; beetles defend nests, slimes are a danger without intent.
Signs: chewed crystal faces, glittering dust trails, wet sheen on the rock.
Why it might not fight: they ignore those who keep away from the nest and the queen.
```

**Pike and eels** (Schlüssel `giant pike`, `eel`; bewusst knapp, damit Aalmotive nicht dominieren, ENT-202)
```text
SPECIES — RIVER PIKE AND EELS [PUBLIC KNOWLEDGE]
Big pike hold deep pools; eels run the reeds and are trapped by fishers. Neither leaves the water; a very large pike is a danger to fords and small boats, not to the road.
```

### 3.3 Kosten

| Karte | Zeichen | Tokens | Trefferrate (P3, Chattext) | mittlere Mehrkosten |
|---|---:|---:|---:|---:|
| Goblins | ≈ 780 | ≈ 195 | 19–25 % | 37–49 |
| Kobolds | ≈ 640 | ≈ 160 | in Startkampagnen ≈ 0 % | ≈ 0 |
| Ogres | ≈ 560 | ≈ 140 | 0 % | ≈ 0 |
| Wolves | ≈ 600 | ≈ 150 | nicht gemessen (häufige Jagdart) | geschätzt 15–30 |
| übrige | 250–450 | 60–110 | gering | unter 10 |

Die Goblinkarte ist der teuerste Posten, weil Mossback-Läufe das Wort oft nennen. Sie kann auf ≈ 450 Zeichen gekürzt werden, wenn die Messung es verlangt (ENT-204, ENT-226).

---

## 4. M-S1/M-S2 – mechanische Sapienz bei tatsächlichem Bedarf (ENT-209)

### 4.1 Bedarfskriterium [T]

M-S1/M-S2 wird erst beauftragt, wenn natürliche Belege zeigen, dass Spieler mit intelligenten Kreaturen **verhandeln, handeln oder Wissen erfragen** wollen und daran mechanisch scheitern. Messbar in Usertests:
- abgelehnte `learn from <Kreatur>`-Deltas,
- verweigerte Kapitulations- oder Verhandlungsversuche gegenüber Kreaturen (`No eligible recipient`, Korrekturzeilen),
- erzählter Handel mit Kreaturen ohne Buchung.

Ein einzelner Fall genügt nicht, wenn Swipe oder Erzählung ihn tragen (Arbeitsweise: keine Sonderregel ohne allgemeine Ursache).

### 4.2 M-S1 – Quelle der Sapienz

| Variante | Beschreibung | Urteil |
|---|---|---|
| **S-A Inhaltstabelle + Instanzabweichung** | `rules.json creatures.sapience`: Artenvorgabe über vorhandene Alias-Treffer (`goblin`, `goblin_shaman`, `kobold`, `ogre` → sapient; Tiere → nicht); optionale Abweichung `sapient: true/false` an Dungeon-Slot oder Population | **empfohlen**: explizit, klein, determiniert |
| S-B Feld am Extractor-Delta `creature.new` | Erzählung meldet Sapienz | verworfen: Prosa würde Mechanik setzen |
| S-C Artkarte lesen | Engine liest Lorebook | verworfen: ENT-222 |

**Wirkung:** `actorTraits` und `creatureCombatant` lesen `sapientCreature(content, entity)` statt nur `kind`. Ein sapienter Kreaturgegner verhält sich in `opensViolence` wie eine Person (vorsichtig als Standard, Angriff bei Feindseligkeit, Schaden oder Rolle), sucht Deckung und flieht bei niedrigen LP wie Personen (`combat.js:957–1000`). **Keine Wertänderung**; Körperplan und Profil bleiben.

**Prüfpunkt:** Diese Wirkung verändert das Kampfverhalten von Goblins in Mossback (vorsichtiger Standard statt „aggressive“). Das berührt mittelbar einen Einstiegsdungeon. Deshalb ist für M-S1 ausdrücklich zu entscheiden, ob Slot-Kreaturen der Einstiegsdungeons ausgenommen bleiben (`sapient: false` am Slot) oder mitwirken (Hauptbericht, Entscheidung I-N9).

### 4.3 M-S2 – Verhandlung, Wissen, Handel

| Gate | Heute | Mit M-S2 |
|---|---|---|
| `negotiators` (`surrender.js:7–9`) | `kind === 'npc'` | `kind === 'npc'` **oder** sapiente Kreatur |
| Kapitulation Alarics (`engine.js:185–192`) | nur an Personen | auch an sapiente Kreaturen |
| `learn from` (`world.js:1853`) | PC oder Person | auch sapiente Kreatur (Quelle mit eigenem Wissen) |
| Handels-UI (`trade_input.js`) | Personen | auch sapiente Kreaturen, die anwesend sind |
| Absprachen, Schulden, Karte mit Haltung | Personen | **nicht** in M-S2 (M-S4 bzw. M-S3) |

Etwa 5–6 Stellen statt aller zwanzig. Die übrigen `npc`-Prüfungen bleiben, bis ein wiederkehrender intelligenter Einzelcharakter tatsächlich Gedächtnis, Absprachen und Karte braucht.

### 4.4 Intelligente Kreatur gegenüber NPC-Entität – Übergangsregel ohne Engineänderung

| Lage | Darstellung heute | Begründung |
|---|---|---|
| Goblin, Kobold, Oger als Gegner in Habitat oder Slot | Kreatur | Körperplan und Slotbindung zählen |
| ein Kobold-Händler am Grenzmarkt, ein Gesandter, ein Einsiedler-Oger, der Wissen teilt | **Person** (`npc`) mit Artangabe im Beschreibungstext | braucht Karte, Wissen, Handel, Absprachen; kämpft selten |
| ein Häuptling, mit dem verhandelt wird | heute nur erzählt; mit M-S2 als sapiente Kreatur | Verhandlung ohne Personenwerte |

Ein Individuum wechselt seine Entitätsart nicht. Wer als Person eingeführt wurde, bleibt Person; das ist die bewusste Lücke, die erst M-S3 (Person mit Körperplan-Werteblatt) schlösse. M-S3 wird nicht empfohlen, solange kein natürlicher Fall es verlangt.

---

## 5. I-M4 – Gildenaufträge gegen Taten, nicht gegen Arten (ENT-212)

### 5.1 Regel

- Ein Gildenauftrag gegen Angehörige anerkannter Monsterreiche richtet sich gegen eine **konkrete Tat auf menschlichem Gebiet**.
- Er ist nur zulässig, wenn **kein wirksamer Eid- oder Paktschutz** besteht (Gesetzlose, Eidbrecher).
- Innerhalb anerkannter Monsterreiche gibt es keine Gildenaufträge.
- Zugehörigkeit allein bewirkt weder Immunität noch Feindschaft. Zu prüfen sind Tat, Zuständigkeit und Schutzabrede.
- Unabhängige Goblinpopulationen bleiben unberührt: Raubende Warrens nahe menschlicher Siedlungen sind weiter gewöhnliche Jagd- und Räumungsziele.

### 5.2 Stufe 1 – Schutz im Board (klein, sofort möglich) [T]

| Baustein | Inhalt |
|---|---|
| Inhalt | `rules.json guild.protected_peoples`: Artwörter anerkannter Völker der Monsterreiche, zunächst `kobold`, `kobolds`, `lineage`, `line of` |
| Prüfung | `habitatWhy` lehnt eine Jagdpopulation ab, deren Art ein geschütztes Volk nennt (`protected_people`); Ersatzjagd über den vorhandenen variablen Platz bzw. die Neugenerierung |
| Board-Prompt | ein Schutzsatz: „Never post a hunt on a people of the Ashen Scale Dominion or the Verdant Fang Court (kobolds, lineage beasts). Ordinary goblin warrens and wild beasts on the realm's own land stay ordinary hunts.“ |
| Kosten | ≈ +35 Tokens im statischen Board-Systemprompt (Cache-Präfix ändert sich einmal je Build) |
| Wirkung heute | präventiv: In natürlichen Läufen gab es keine Kobold-Jagd. Der Alias `kobold` → `goblin` würde eine solche Ausschreibung heute aber zulassen. |

### 5.3 Stufe 2 – Tataufträge (mit D2b und M-S1) [T]

| Feld am Vertrag v2 (Fachplan D) | Bedeutung | Prüfung bei Veröffentlichung |
|---|---|---|
| `deed {act, where, when}` | konkrete Tat: Raub, Überfall, Mord, Viehdiebstahl | `where` liegt im Reich der Gildenhalle (menschliches Gebiet); Tat stammt aus gebuchtem Weltgeschehen (Gerücht B 3A, Bericht) oder aus dem Boardgenerator mit Ortsbezug |
| `target` | Einzelziel (`DEFEAT_ONE`, `FIND`, `BRING`) mit Anker, nie eine Art | reservierte Identität (Fachplan D O2-B) |
| `standing` | `outlaw` oder `oathbreaker`; `protected` blockiert | `protected`, wenn ein gebuchtes, nicht gebrochenes Eid- oder Paktfaktum an der Zielidentität hängt |
| Lösung | „bring before the oath-stone court“ als gleichwertige Abschlussbedingung (`BRING` an Eidzeugen) | gewaltfreie Alternative ohne Pflicht |

Erzählerische Seite: Die Gildenschreiberin erklärt, dass die Gilde keine Kopfgelder auf Kobolde ausschreibt, sondern Taten verfolgt; ein Eidzeuge des Dominion kann Schutz bestätigen oder entziehen. Keine neue Fraktionsverwaltung: Schutz ist ein gebuchtes Faktum an einer Person, kein Reichszustand.

---

## 6. Ökologie ohne Simulation

| Leitbild | Umsetzung ohne neue Mechanik |
|---|---|
| Beute häufig, Räuber selten, Spitzenräuber sehr selten | Artkarten und Region (`windows`) als Richtwert für den Boardgenerator |
| Reviere von Landschaftsgröße | ein Wolfsrudel je Region als Erzählregel; das Board legt keine zweite Wolfspopulation in derselben Region an (Prüfung möglich mit I-P4: gleiche Art + Region ⇒ vorhandene Population verwenden) |
| Untote haben Ursachen | Lorebook „restless dead“; Board-Habitate für Ghule nur an Orten mit Gräberfeldbezug (Narratorführung, keine Prüfung) |
| Verdrängungsketten | Erzählsaat in Artkarten (Oger treibt Wölfe ins Feld) |
| Mana als Umweltfaktor | Region `landform` + Lore; Elite nur über MON-07 |

**Nicht vorgesehen:** Bestandsrechnung, Vermehrung, Erholung aus Abschüssen, Wanderung über Zeit (ENT-22, ENT-65).
