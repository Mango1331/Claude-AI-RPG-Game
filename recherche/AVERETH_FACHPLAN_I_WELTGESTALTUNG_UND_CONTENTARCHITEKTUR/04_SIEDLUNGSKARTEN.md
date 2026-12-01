# Fachplan I · Beleg 04 – Siedlungseigenart über G-K2: Datenstruktur, acht Inhaltssiedlungen, organische Siedlungen

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Fachplan G §7.1](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#71-siedlungseigenart-welt-25-zuerst) · [Forschung I Beleg 03](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/03_SIEDLUNGSBAUKASTEN.md)

**Status:** **[T]** technischer Vorschlag zur Weiterentwicklung von G-K2 · **[E]** Contententwürfe. Bestätigt sind G-K2 (ENT-155), O-G12-A (ENT-185), ENT-200, ENT-201, ENT-202 und ENT-221 („Siedlungseigenart ausschließlich über G-K2; keine zweite Siedlungsdatenbank, automatische NPC-Erzeugung oder simulierte Warenbestände“).

---

## 1. Produktbestand .278 [P]

| Baustein | Befund | Ort |
|---|---|---|
| Inhaltssiedlungen | acht Einträge mit `id`, `name`, `kind` (`city`; Sitze/Hauptstädte über `size_of` als `city`), `realm`, `source`, `facts[]` (je ein Satz: „Alderwatch is a walled city in Valedorn Crown; the campaign may start on the public roadside verge outside it.“) | `content/lore.json` `locations[]` |
| Größe und Gewerbe | Größe `village`/`town`/`city`; neun Alltagsgewerbe mit Mindestgröße; Straßenbelebung nach Tageszeit | `content/rules.json` `settlements`, `src/v4/settlement.js` |
| Erzählte Siedlung | eine von der Erzählung angelegte Siedlung ist ein Dorf, bis der Inhalt etwas anderes sagt | `rules.json` `settlements._rule`, `default_size` |
| Offene Stadtorte (.278) | Ort einer Siedlung wird über Art, Tags, Quartier, Merkmal `arrive.open`, Namenswörter eingeordnet | `settlement.js townExposure` |
| Lorebook-Saaten | #47–#49 (Startstädte): „Exact districts, economy, rulers and history are intentionally open“ | Lorebook v0.14 |
| Narratorzugang | Abschnitt SETTLEMENT LIFE im Engineblock (Größe, Tageszeit, Gewerbe); Einzelheiten Beleg 01 §3 | `src/context.js` |

**Widerspruch, der mit G-K2 aufgelöst werden muss:** Die Lorebook-Saaten #47–#49 erklären Wirtschaft und Geschichte der Startstädte für „bewusst offen“. Eine Engine-Zeile mit fester Spezialität widerspräche ihnen. G-K2 ändert deshalb **gleichzeitig** die drei Saaten: „Its established character is given by the engine on arrival; districts, officials, households and history stay open until play needs them.“

---

## 2. Datenstruktur `character` (Erweiterung des bestätigten G-K2-Felds)

### 2.1 Stabile Merkmale und veränderliche Lage

| Feld | Bedeutung | Stabil? | G-K2 bestätigt? | Engine-Verbraucher | Pflicht |
|---|---|---|---|---|---|
| `purpose` | warum die Siedlung existiert (ein Satzteil) | stabil | neu [T] | Kontextzeile | nein |
| `specialty` | was nur dieser Ort kann | stabil | **ja** | Kontextzeile, später E C2 (Sortiment) | **ja** |
| `landmark` | woran man den Ort von Weitem erkennt | stabil | **ja** | Kontextzeile, Journal | eines von `landmark`/`custom` |
| `custom` | was Einheimische tun, das Fremde bemerken | stabil | **ja** | Kontextzeile | eines von `landmark`/`custom` |
| `trades` | Betonung vorhandener Engine-Gewerbe (IDs aus `rules.json settlements`) | stabil | **ja** | heute nur Erzählung; später Sortiment | nein |
| `institutions` | öffentliche Einrichtungen ohne Personen („the temple wardens' lodge“, „the Crown road office“) | stabil | neu [T] | Kontextzeile (nur bei Bezug), Gerüchte B 3A | nein |
| `site` | Lage in einem Satzteil, bis das Regionsgerüst sie trägt („on a slow grey river below the quarry hills“) | stabil | neu [T] | Kontextzeile | nein |
| `pressures` | **typische** örtliche Drucklagen als Saat (2–3), keine aktuelle Lage | stabil als Vorrat | neu [T] | Kontextzeile beim ersten Besuch: eine davon | nein |
| `on_adventurers` | Haltung zu Abenteurern in einem Wort aus geschlossener Liste: `needed`, `useful`, `tolerated`, `wary` | stabil | neu [T] | Kontextzeile | nein |
| `specialists` | Anker-IDs (`anchor.w.…`), erst mit G-M3 | stabil | **ja** | G-M3 | nein |

**Bewusst nicht im Datensatz:**
- **Reichsfarbe:** kommt aus der Kulturkarte des Reichs (Beleg 03); keine Wiederholung je Siedlung.
- **Aktueller Druck:** Was die Siedlung *jetzt* drückt, ist Kampagnenzustand (Erzählung, Thread, Gerücht B 3A, Kalender WELT-21) und keine Inhaltsangabe. `pressures` liefert nur Saaten. Sobald die Erzählung eine Lage etabliert hat, gilt sie.
- **NPCs, Waren, Preise, Aufträge:** nie (ENT-221).
- **Landschaft als Text:** Sobald I-P4 die Region im Ortsbaum trägt, wird `site` nicht mehr gebraucht; der Elternort liefert die Landschaft.

### 2.2 Wo die Daten liegen

| Siedlung | Ort der Eigenart | Entstehung | Revision |
|---|---|---|---|
| Inhaltssiedlung | `content/lore.json locations[].character` | handgeschrieben (ENT-200) | Inhalt, unveränderlich im Build |
| Organisch entstanden (Erzählung, Bericht) | **im Ereignis `place.created`** als Feld `character` (Vorschlag) | Engine wählt bei der Erstbuchung aus dem Katalog (O-G12-A) | fällt mit dem Zug, der die Siedlung angelegt hat |

**Warum im Ereignis und nicht als reine Lesefunktion [T]:** Fachplan G nennt „deterministisch aus Seed + ID“. Beides ist deterministisch. Die Buchung im Ereignis hat drei Vorteile: Die Eigenart ist im Eventlog sichtbar und prüfbar (Diagnose), eine spätere Katalogänderung innerhalb desselben Entwicklungsstands verändert keine bestehende Siedlung, und das Journal liest sie ohne Kataloglogik. Der Mehrspeicher liegt bei etwa 200 Byte je organischer Siedlung; natürliche Läufe erzeugten in 21 Läufen genau eine (Marrow's Ford).

### 2.3 Auswahl für organische Siedlungen (O-G12-A, ENT-201)

| Regel | Technik |
|---|---|
| Katalog | Forschung I Beleg 03 §8 (je 16 Spezialitäten, Bräuche, Wahrzeichen) als `content/rules.json settlements.character_catalog`; jeder Eintrag mit Tags (`river`, `hills`, `moor`, `lake`, `forest`, `farmland`, `frontier`) und optional Reich |
| Gewichtung | passender Tag (Landschaft aus Elternregion oder Wortanker im Namen: *-ford*, *-mere*, *-moor*) doppelt, Reich passend doppelt; nie ausgeschlossen |
| **Lesart [T, Probe P1]** | **nicht** `parseInt(hash32(key),16) % n`. Bei n = 16 liest das nur die unteren vier Bits des FNV-1a-Hashs; sie hängen nur von den unteren Bits der Zeichen ab. In Probe P1 waren dadurch Spezialität, Brauch und Wahrzeichen **vollständig gekoppelt** (gleiche Spezialität ⇒ zu 100 % gleicher Brauch). Stattdessen das Hashwort mischen (`fmix32` wie in `src/rng.js`) oder `uniform(seed, n)` mit eigenem Feldzähler. Mit Mischung entsprach die Wiederholung genau der Unabhängigkeit (1,1 % der Paare in zwei Feldern gleich). |
| Wiederholung | ohne Ausschlusslogik: bei 10 organischen Siedlungen eines Reichs teilen 17,5 % der Paare ein Merkmal, 1,1 % zwei; mit Gewichtung 19,7 % bzw. 1,4 % (Probe P1). Eine Ausschlussregel „nicht schon vergeben“ würde die Eigenart von der Entstehungsreihenfolge abhängig machen und wird nicht empfohlen. |
| Etabliertes zuerst | Die Engine wählt nur Felder, die beim Anlegen nicht schon über die Erzählung feststehen. Erkennbar ist das nur grob. Die Kontextzeile sagt deshalb „unless the story has already shown otherwise“. Keine zusätzliche Extractor-Pflicht. |
| Größe | unverändert: erzählte Siedlungen sind Dörfer; der Katalog setzt keine Größe |

---

## 3. Kontextzeile und Anzeige

**Zeitpunkt [T]:**
- **Erster Besuch** (Ankunft mit `known` vorher ≠ `visited`): volle Zeile mit `purpose`, `specialty`, `landmark` oder `custom`, einer Saat aus `pressures`, `on_adventurers` (≈ 30–45 Tokens).
- **Spätere Ankunft von außerhalb** (neue Ankunft nach Verlassen der Siedlung): Kurzform mit `landmark` und `custom` (≈ 12–18 Tokens). Das ist der Konsistenzhebel gegen „Ashbridge mit einer bzw. drei Brücken“.
- **Innerhalb der Siedlung:** keine Wiederholung; Viertel und Orte innerhalb erhalten keine Zeile.
- **Budget:** Die Zeile ist eine Anlasszeile im Abschnitt SETTLEMENT LIFE und weicht bei Budgetdruck vor mechanischem Kontext (Fachplan G §15, F5).

**Beispiel (Ashbridge, erster Besuch) [E]:**
```text
SETTLEMENT — Ashbridge, first visit: a walled river city that lives by tanning monster hides and boiling bone glue for the realm's armourers; known for the stone bridge with a blackened old beam set in its parapet, which returning hunters touch for luck. Often pressing here: tannery stink and river rights downstream. Adventurers are needed here. Use where the story has not already shown otherwise.
```

**Spieler-UI [T]:** Nach dem ersten Besuch zeigt der Orts- bzw. Journaleintrag Spezialität, Wahrzeichen und Brauch (Fachplan G §7.1). Vor dem Besuch nichts, auch nicht bei bekanntem Namen (Spoilerschutz ENT-219).

---

## 4. Die acht Inhaltssiedlungen [E]

Grundlage: Forschung I Beleg 03 §9 (I-S1 bestätigt, ENT-200) und die einzeln bestätigten natürlichen Kanonkandidaten (I-S3, ENT-202). Erste praktische Einführung in den Startstädten; die übrigen fünf sind Content für spätere Besuche.

### 4.1 Ashbridge (Duskreach, Startstadt)

```json
"character": {
  "purpose": "a walled river city at the old stone crossing, built from the stone of the quarry hills east of it",
  "specialty": "tanning monster hides and boiling bone glue for the realm's armourers",
  "landmark": "the stone bridge with a blackened old beam set into its parapet",
  "custom": "returning hunters touch the blackened beam for luck",
  "trades": ["monster_parts", "leather", "smith"],
  "institutions": ["the Guild hall that keeps the warrens' ledger", "the Crown toll at the bridge", "the tanners' yards downstream"],
  "site": "on a slow grey river where the quarry track leaves for the hills",
  "pressures": ["tannery stink and quarrels over river rights downstream", "goblin raids on the quarry track", "hired blades between contracts"],
  "on_adventurers": "needed"
}
```

**Begründung und Kanonbezug:**
- Flussstadt mit Gerbereien flussabwärts: bestätigter natürlicher Kandidat (ENT-202; U13, U15, U19, U22).
- Aalfischerei **ohne dominierendes Motiv** (ENT-202): bewusst **nicht** in `specialty` oder `pressures`; ein Satz im Duskreach-Lorebook-Zusatz bzw. in der Region (Beleg 05 §6) genügt („eel traps in the reeds downstream“), damit Aalreusen nicht wieder zum Standardhabitat werden (Forschung I: Aalreusen im Schilf in 9 Läufen, teils Prompt-Echo).
- **Steinbruch-Vorgeschichte von Mossback** (ENT-202) liegt in `purpose` und im Regionstext, **nicht** im Dungeoneintrag Mossback (ENT-215: Einstiegsdungeons auch in der Lore unverändert). Die natürliche Ortsrede „the year the stone ran out, the summer the goblins came down“ (U22) wird als Redewendung der Region geführt (Beleg 05 §6).
- Brückenbalken und Brauch: Brücke aus Forschung I; die Legende L1 (Beleg 06) erzählt verschiedene Versionen über denselben Balken, ohne die Wahrheit festzulegen.

### 4.2 Alderwatch (Valedorn, Startstadt)

```json
"character": {
  "purpose": "a walled market city of the alder vale, where the King's road meets the river",
  "specialty": "alder-wood joinery for mill wheels and river piles, and cloth dyed dark with alder bark",
  "landmark": "the old west watchtower, older than the walls, facing the road to the ruined chapel",
  "custom": "at dusk the temple wardens ring the west gate shut; latecomers name their business at the wardens' lodge",
  "trades": ["leather", "apothecary", "smith"],
  "institutions": ["the temple wardens' lodge, whose wardens wear grey", "the Crown road office", "the Crown orchards beyond the east gate"],
  "site": "on a river among alder marshes and mill villages",
  "pressures": ["tithes owed to the temple against dues owed to the lord", "wolves in the alder marshes", "pilgrims and their quarrels"],
  "on_adventurers": "useful"
}
```

- Graue Tempelwächterkleidung, Kronstraßenamt und Kronobstgärten (ENT-202) stehen in `institutions`, als Einrichtungen ohne Personen.
- Der Brauch nennt die Wächter, nicht die Katakomben. Old Crown bleibt unberührt (ENT-215).

### 4.3 Glassmere (Caelreth, Startstadt)

```json
"character": {
  "purpose": "a walled lake city of cutters and students, close to the academy's crystal cleft",
  "specialty": "crystal cutting and lens grinding for the academies",
  "landmark": "the observatory dome above the mere",
  "custom": "lanterns are set on the water the night after a full moon for those the mere has taken",
  "trades": ["arcane", "apothecary", "leather"],
  "institutions": ["the academy, whose people wear blue", "the cutters' halls by the shore", "the Guild hall"],
  "site": "on the shore of a clear mere, hills with springs to the north",
  "pressures": ["students digging where they have no right", "academy fees and debts", "who may cut crystal and who may only carry it"],
  "on_adventurers": "useful"
}
```

- Blaue Akademiekleidung (ENT-202) in `institutions`.
- Glassmere ist `city`. User21 hielt sie für zu klein („sollte das nicht eine Großstadt sein?“); Kuppel und Kristallschliff machen die Großstadt erkennbar (Forschung I UN6).
- Der See (Glassmere-See, ENT-198) ist Teil von `site` und später der Region.

### 4.4 Crownheart (Hauptstadt Valedorn)

```json
"character": {
  "purpose": "the Crown's seat and the kingdom's greatest river harbour and temple city",
  "specialty": "the royal mint and the great hospices of the healer orders",
  "landmark": "the bell towers of the great temple above the river harbour",
  "custom": "petitions are read aloud on the court steps every Restday",
  "trades": ["arcane", "apothecary", "leather", "monster_parts", "smith"],
  "institutions": ["the great temple and its healer orders", "the Guild's great hall", "the courts of the great houses"],
  "pressures": ["houses competing for the Crown's favour", "who is granted a soul-return", "pilgrim crowds and their thieves"],
  "on_adventurers": "tolerated"
}
```

### 4.5 Asterhall (Hauptstadt Caelreth)

```json
"character": {
  "purpose": "the capital of colleges, archives and old mage houses",
  "specialty": "the great archives and the Skill-Stone exchange",
  "landmark": "the star-roofed college hall",
  "custom": "a scholar's first treatise is nailed to the hall door for a month of public dispute",
  "trades": ["arcane", "apothecary", "leather", "smith"],
  "institutions": ["the Council of Seals", "the Skill-Stone exchange", "the archives"],
  "pressures": ["colleges against the old houses", "a stolen or disputed technique", "students without patrons"],
  "on_adventurers": "useful"
}
```

### 4.6 Blackgate (Hauptstadt Duskreach)

```json
"character": {
  "purpose": "the garrison capital of the marches, facing east",
  "specialty": "armouries and the court that judges mercenary contracts",
  "landmark": "the black-iron gate in the eastern wall",
  "custom": "the black gate is closed only when the eastern beacons burn",
  "trades": ["smith", "monster_parts", "leather", "apothecary"],
  "institutions": ["the contract court", "the war council", "the Guild hall that serves as a second garrison"],
  "pressures": ["mercenary companies between wars", "news from the eastern forts", "the realm's missing S-rank"],
  "on_adventurers": "needed"
}
```

### 4.7 Cinder Throne (Sitz des Dominion)

```json
"character": {
  "purpose": "the seat of the oldest scaled lineages in a sleeping caldera",
  "specialty": "obsidian, sulphur and drake-scale trade under oath",
  "landmark": "the throne hall cut into the caldera wall",
  "custom": "visitors swear guest-oath on a warm stone before they pass the outer ring",
  "institutions": ["the oath-keepers of the outer ring", "the kobold trading halls"],
  "pressures": ["young lines against old", "an oath whose wording is disputed"],
  "on_adventurers": "wary"
}
```

### 4.8 Thornheart (Sitz des Court)

```json
"character": {
  "purpose": "the grove where the Court's lineages bargain over territory",
  "specialty": "the grove-council of the lineages",
  "landmark": "a living hall of interwoven thorn and ancient trees",
  "custom": "guests carry a cut thorn as a sign of the Court's peace and give it back when they leave",
  "institutions": ["the grove-council", "the spirit messengers"],
  "pressures": ["overlapping claims of two lineages", "scholars from Caelreth who went too far"],
  "on_adventurers": "wary"
}
```

**Hinweis:** Cinder Throne und Thornheart haben keine Gildenhalle (Kanon: begrenzter Kontakt) und keine Engine-Gewerbe; `trades` fehlt deshalb.

---

## 5. Organischer Startkatalog (O-G12-A, ENT-201)

Der Katalog aus Forschung I Beleg 03 §8 wird übernommen. Drei Korrekturen [T]:

| Korrektur | Grund |
|---|---|
| Spezialität #1 „smoked river eel and pike“ nur mit Tag `river` **und** nicht in Duskreach-Ashbridge-Nähe gewichten | Aalmotiv soll nicht dominieren (ENT-202) |
| Wahrzeichen #5 „a ring of standing stones above the fields“ streichen oder als `rare` markieren | kollidiert mit möglichen Fundstätten (Cairn Hollow, Beleg 06); ein Katalogsatz darf keinen Weltanker vortäuschen (Fachplan G: kein Wert aus erzählten Orten) |
| Katalog um ein Feld `pressures` (8 Saaten, nach Tag) ergänzen | gleicher Aufbau wie die Inhaltssiedlungen; Saat, keine Lage |

**Lesart:** gemischt (§2.3). **Abnahmeprobe:** Gleichverteilungstest je Feld und Unabhängigkeitstest zwischen Feldern (Probe P1 als Regressionstest, TECH-18).

---

## 6. Integration in G-K2 (Paketvorschlag I-P3 = G-K2+)

| Schritt | Datei | Änderung | Neu? |
|---|---|---|---|
| 1 | `content/lore.json` | `character` für Ashbridge, Alderwatch, Glassmere (zuerst), danach die übrigen fünf | Content |
| 2 | Lorebook #47–#49 | „intentionally open“ → „established character given by the engine on arrival; …“ | Lore |
| 3 | `src/v4/settlement.js` | `settlementCharacter(s, content, placeId)` liest Inhalt oder Ereignisfeld; `characterLine(…, {first})` | klein |
| 4 | `src/context.js` | Zeile im Abschnitt SETTLEMENT LIFE bei erster bzw. erneuter Ankunft | klein |
| 5 | Ortsanlage (`world.js`/`known.js`, Ereignis `place.created` einer Siedlung) | Katalogwahl mit gemischter Lesart, Feld `character` im Ereignis | klein (O-G12-A) |
| 6 | `content/rules.json` | `character_catalog`; Stadttext Z. 472 (Beleg 03 §7) | Content |
| 7 | UI Orts-/Journaleintrag | Anzeige nach erstem Besuch | klein |
| 8 | Contentprüfung | Pflichtfeld `specialty` + eines von `landmark`/`custom`; `trades` ⊆ Engine-Gewerbe; keine Personennamen in `institutions`; Länge je Feld ≤ 140 Zeichen | Werkzeug |

**Nicht enthalten:** Spezialisten-Anker (G-M3), Sortimentswirkung von `specialty` (E C2), Kalender (WELT-21), Viertel-Grundgerüst (WELT-13).

**Abnahme (Auszug, vollständig im Hauptbericht §6):** Eigenart stabil über Swipe, Reload, Revision; Zeile nur bei erster bzw. erneuter Ankunft; kein NPC, keine Ware, kein Preis gebucht; Startstadt-Lorebook ohne Widerspruch; Probe P1 als Regressionstest; Kontextmessung mit `kontext_verdraengung.mjs` (Forschung F) auf einem Siedlungsprofil.
