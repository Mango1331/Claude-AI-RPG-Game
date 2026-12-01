# Fachplan I · Beleg 07 – Neue obere F-Dungeons (I-P7): Identität, Content und Schnittstellen zu E2/G-M6

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Fachplan E §A2/§A6](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a2-datenstruktur-der-etage-e2) · [E-Kalibrierung V2](../AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md) · [Fachplan G §4.3](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#43-neue-entdeckbare-dungeons-und-gründungsmerkmale-g4-b-e-d2-o-a1-a)

**Status:** **[E]** Contententwürfe für ENT-213 (D1 Howling Cleft und D2 Scarp Hold zuerst, D3 Bellwater Crypt und D4 Singing Seam danach). **[X]** Alle Levelspannen sind die experimentellen V2-Ausgangswerte (ENT-166), kein Beschluss. Keine Dungeon-Kalibrierung in diesem Auftrag; keine neue Dungeonmechanik neben E2 und G-M6; Einstiegsdungeons unverändert (ENT-215, ENT-225); keine D+-Inhalte (ENT-187).

---

## 1. Was ein neuer Dungeon braucht (Abgrenzung)

| Bestandteil | Quelle | Status |
|---|---|---|
| Ort, Lage, Thema, Rang, Ebenen, Kontrolle, `living` mit Tor, Kapazität, Reset, Gesellschaften, Slots, Siegel, Ressourcen | `content/lore.json dungeons[]` **[P]** | vorhanden |
| feste Rollenspannen `spans`, gemischte Begegnung `with`, Gefolge `retinue`, Startband `band`, Questreferenz `reference` | Fachplan E2 **[Z Richtung]** | **nicht im Produkt**; E2-Eingriffspunkte `establishEvents`, `floorRun`, `slotEntityEvents`, `slotSay`, `resolved`, `wanderSlot` |
| `public: false`, `living.founding` (`resource`, `signature_reward`, `lore`) | Fachplan G-M6 **[Z Richtung]** | nicht im Produkt |
| Identitätskarte (Herkunft, Ökologie, Geschichte, Wiederkehr) | Forschung I | Lore, keine Mechanik |

**Faustregel (Forschung I):** Ein Ort wird nur dann ein echter Dungeon, wenn eine dauernde Ursache Wesen und Ressourcen immer wieder hervorbringt und wiederholte Besuche tragen. Alles Einmalige ist Fundstätte (Beleg 06).

---

## 2. Technische Befunde, die I-P7 und E2 betreffen

### 2.1 Ein Anker je Slot [P]

Der Produktpfad nimmt an vielen Stellen genau eine Art und einen Anker je Slot an (`living.js:144, 147, 334, 343`; `world.js:887, 934–939, 1698, 2343`; `guild.js:118–133, 1122–1143`; `engine.js:563–583`). Eine gemischte Gruppe kann heute nur über ein synthetisches `entity.updated {group}` entstehen. Wächter und Boss (Anzahl 1) erhalten gar keine Gruppe; ein Gefolgsmann würde ohne E2 nicht mit ihnen zusammen kämpfen. Das bestätigt GPT-EV2-04 (ENT-194): `with` und `retinue` sind echte Engine-Arbeit von E2, nicht nur Content.

### 2.2 Die Anzahlziehung alterniert je Zyklus (Probe P1b) [P]

`between(key, [1, 2])` liest `parseInt(hash32(key), 16) % 2`. Bei FNV-1a hängt das unterste Bit nur von den untersten Bits der Zeichen ab. Der Schlüssel `…|c<Zyklus>|l<Ebene>|<slot>|count` ändert sich von Zyklus zu Zyklus in genau einer Ziffer; die Anzahl springt deshalb **in 24 von 24 geprüften Folgen strikt** zwischen 1 und 2 (Erwartung bei Zufall etwa 0,8 %). Slots mit gleich „paarigem“ Namen springen gemeinsam, sodass ganze Zyklen „alle einzeln“ oder „alle zu zweit“ sind.

**Folgen:**
- Für die Einstiegsdungeons ist das bestehendes, abgenommenes Verhalten; es bleibt (Bitgleichheit, ENT-225).
- Für neue Dungeons ist es ein **Kalibrierfaktor**: Ein Simulator mit unabhängigem Zufall (V2) mittelt über eine Verteilung, die das Produkt so nicht erzeugt. „Überwiegend 1–2 Gegner je Abschnitt“ (ENT-165) wird im Produkt zu „jeder zweite Zyklus doppelt so voll“.
- **Vorschlag [T]:** Dungeons mit dem neuen E2-Feld `spans` (also nur neue Dungeons) ziehen Anzahl und neue Schlüssel (`with`, `retinue`) mit gemischter Lesart (`fmix32` wie `src/rng.js`). Bestehende Dungeons behalten `between`. Das ist eine bewusste Zweitlesart und deshalb Nutzerentscheidung I-N8 (Hauptbericht §14). Alternative: einheitlich die alte Lesart und die Alternation in der E2-Kalibrierung abbilden.

### 2.3 Weitere Produktfakten

- Slot-Arten wählen aus `species`-Listen, Anker ist fest (`living.js:144`).
- Startband ohne Angabe: MEDIUM (`world.js:847, 917, 975, 2343`). E2 `band` und ENT-189 (Startbänder aus Raum und Annäherung) sind nötig, damit ein Gefolge-Nahkämpfer SHORT beginnt.
- Wahrnehmung aller Kreaturen fest 5 (`checks.js:24–29`): Hinterhalt gelingt gegen jede Dungeonkreatur gleich leicht. MON-08 (Forschung J) betrifft Wächter wie den Bären direkt; bis dahin ist Heimlichkeit in den neuen Dungeons kein Kalibrierziel.
- Sonderbelohnung kommt heute nach Slotrolle aus `monsters.json loot.special` (`special_rewards.js:11–16`), nicht aus der Dungeondefinition. `signature_reward` (G-M6) braucht dort einen festen Erstsieg-Zweig.

---

## 3. Identitätskarten

### 3.1 D1 · Howling Cleft (zuerst)

| Feld | Inhalt |
|---|---|
| **Herkunft und Ursache** | Eine warme Manaquelle am Kopf einer engen Waldschlucht zieht in jeder Jahreszeit Wild an; das Wild zieht Jäger an. Der Ort „füllt sich“ aus eigener Ursache (Reset) |
| **Lage und Entdeckung** | the Thornfell (Duskreach), W3 von Ashbridge (Beleg 05 §6.1); `public: false`. Wege: Hirtengeschichten von verlorenem Vieh (Ortskunde B 3A), Heulen in der Dämmerung als Spur im PULSE-Fenster (B 2A), Umlandsuche im Thornfell (G-M1-Muster), später ein Gildenauftrag „Schutz der Herden“ (D3 GUARD) |
| **Ökologie** | Quelle → Rehe und Keiler → Wölfe, Luchse, eine alte Bärin; nach Zerschlagung eines Rudels zieht ein neues aus dem Wald nach |
| **Bewohner** | Wölfe (`wolf`), Keiler (`boar`), Luchs (`feline`), Bärin (`bear`, Wächter), Leitwolf (`wolf`, Boss) |
| **Wiederkehrgrund** | die Quelle zieht immer neue Tiere (Reset nach `reset_days_by_rank`, für F heute 3 Tage; ein eigener längerer Inhaltswert ist möglich und eine Kalibrierfrage) |
| **Besitz/Zuständigkeit** | niemand; die Gilde von Ashbridge führt kein Buch über den Ort (kein Gildentor, `requires: null`, keine Gebühr) |
| **Ressourcen** | keine Sonderressource; gewöhnliche Körperbeute (Pelze, Fänge) |
| **Gründungsmerkmal** | `signature_reward`: Lederrüstung (superior, F) aus dem Pelz des Leitwolfs, nur beim ersten eigenen Räumen der Ebene 1 |
| **Gefahren** | rutschige Felsstufen am Quellkopf (`feature hazard`, D9-Regeln), Nebel aus der Quelle (Erzählung) |
| **Freiwillige Abenteuer** | Hirten schützen statt Rudel ausrotten (D3 GUARD, Fachplan D); die Bärin umgehen (Heimlichkeit) |
| **Sinnvolle Wiederbesuche** | Reset, Pelze, Rudelwechsel als erzählte Veränderung; Tat „Räumung ohne Rast“ (ENT-188) freiwillig |
| **Zeichen am Tor** | warme Nebelschwaden zwischen den Felsen, Kratzspuren in Schulterhöhe |
| **Prüfpunkte** | Bär nie Boss (V2: Warrior 0 %); höchstens ein Nahkampf-Gefolgsmann beim Boss (ENT-167); überwiegend 1–2 Gegner je Abschnitt (ENT-165) |

```json
{
  "id": "loc.howling_cleft", "name": "the Howling Cleft", "near": "loc.ashbridge",
  "region": "loc.thornfell",
  "where": "a narrow wooded cleft in the hills beyond the Thornfell, a long day's walk from Ashbridge",
  "theme": "beast gorge: a cleft fed by a warm mana spring that draws deer and boar, and the wolves, cats and an old bear that hunt them",
  "rank": { "min": "F", "max": "F" }, "levels": { "1": { "min": "F", "max": "F" }, "2": { "min": "F", "max": "F" } },
  "control": "no one holds it; the Guild of Ashbridge keeps no record of it",
  "public": false,
  "lore": { "origin": "a warm spring at the head of the cleft draws game in every season",
            "ecology": "the spring draws prey, the prey draws hunters; when a pack is broken, another moves in from the woods",
            "returns": "the spring keeps drawing beasts, so the cleft refills on its own rhythm" },
  "living": {
    "gate": { "names": ["cleft mouth", "spring cleft"], "text": "the mouth of the cleft, where warm mist drifts out between the rocks", "requires": null, "fee_cp": 0, "keeper": null },
    "capacity": 4, "parties": 1,
    "founding": [ { "kind": "signature_reward", "floor": 1, "base": "leathers", "quality": "superior", "rank": "F", "note": "the pack leader's pelt, first own clear only" } ],
    "floors": {
      "1": { "title": "the lower cleft", "spans": { "minion": [7, 9], "guard": [9, 10], "boss": [10, 11] },
             "slots": [
               { "id": "pack", "role": "minion", "anchor": "wolf", "species": ["grey wolf"], "count": [1, 2] },
               { "id": "boar", "role": "minion", "anchor": "boar", "species": ["spring boar"], "count": [1, 1] },
               { "id": "cat", "role": "minion", "anchor": "feline", "species": ["lynx"], "count": [1, 1] },
               { "id": "bear", "role": "guard", "anchor": "bear", "name": "the old she-bear", "species": "brown bear" },
               { "id": "leader", "role": "boss", "anchor": "wolf", "name": "the pack leader", "species": "grey wolf",
                 "retinue": [ { "anchor": "wolf", "count": 1, "band": "SHORT" } ] } ],
             "manifest": "the howling at the head of the cleft falls silent and the mist lies still over the spring" },
      "2": { "title": "the spring terraces", "spans": { "minion": [8, 10], "guard": [10, 11], "boss": [11, 12] },
             "slots": [
               { "id": "pack", "role": "minion", "anchor": "wolf", "species": ["grey wolf"], "count": [1, 2] },
               { "id": "cats", "role": "minion", "anchor": "feline", "species": ["lynx"], "count": [1, 2] },
               { "id": "bear", "role": "guard", "anchor": "bear", "name": "the scarred boar-killer", "species": "brown bear" },
               { "id": "matriarch", "role": "boss", "anchor": "wolf", "name": "the grey matriarch", "species": "grey wolf" } ],
             "manifest": "the warm spring runs quiet and the terraces empty of tracks" } } }
}
```

**Abweichungen vom Forschung-I-Schema:** `region` (Beleg 05) statt Lage nur als Text; `capacity`/`parties` ausdrücklich klein (abgelegener Ort, kaum fremde Gesellschaften); `lore.history` gestrichen (keine Geschichte nötig, Saatgut statt Drehbuch).

### 3.2 D2 · Scarp Hold (zuerst)

| Feld | Inhalt |
|---|---|
| **Herkunft und Ursache** | Ein Grenzposten eines vergessenen Krieges auf einem Felssporn über den Steinbruchhügeln. Ein großer Goblinbau hat ihn besetzt; der Bau schickt nach jeder Räumung neue Krieger hinauf (Reset). Ortsrede: Aus diesen Hügeln kamen „in dem Sommer, als der Stein ausging“ die Goblins herunter (Regionsrede Beleg 05 §6.1; Mossback bleibt unverändert) |
| **Lage und Entdeckung** | the Ashbridge March, Steinbruchhügel östlich hinter Mossback, W3 von Ashbridge; `public: false`. Wege: Vermessungsbuch in der Quarrymen's Hut (Fundstätte, Beleg 06 §6.1), Goblinüberfälle auf dem Quarry Track (Gerücht), die Ruine ist von der Fahrspur aus sichtbar (Fernblick-Regel: Fernmarke, kein Ort mit Inhalt, bis Bericht oder Ankunft) |
| **Ökologie** | Kriegsbande eines Baus: Späher, Krieger, Häuptling, Kriegsherr; Junge und Vorräte im Hinterhof (Erzählung) |
| **Bewohner** | Goblins (`goblin`), auf Ebene 2 ein Schamane (`goblin_shaman`) im Trupp |
| **Wiederkehrgrund** | der Bau schickt neue Krieger (Reset wie oben, F heute 3 Tage) |
| **Besitz/Zuständigkeit** | niemand; die Ruine liegt auf altem Kronland Duskreachs; die Gilde hat nur Überfallberichte |
| **Ressourcen** | Waffen der alten Besatzung als gewöhnliche Beute (common) |
| **Gründungsmerkmale** | `lore`: das Wachbuch der alten Besatzung (Fakt, später LEARN) · `signature_reward`: der Speer des Kriegsherrn (superior, F), erster eigener Sieg auf Ebene 2 |
| **Gefahren** | eingestürzte Wehrgangstufen (hazard), Fallgrube vor dem Häuptling (D9) |
| **Freiwillige Abenteuer** | Gefangene befreien; Verhandlung mit dem Bau (erst mit M-S2 mechanisch, bis dahin Erzählung und Kapitulation der Goblins über `intent: surrender`) |
| **Sinnvolle Wiederbesuche** | Reset, Wachbuch-Fragmente, Ruhe auf dem Quarry Track |
| **Zeichen am Tor** | Kerbzeichen auf dem Torbogen, Rauch aus den Schießscharten |
| **Prüfpunkte** | Fernkampf nur im Trupp der Ebene 2 (ENT-190 „später“; erste Stufe ohne Schamane); Boss-Gefolge Nahkampf (ENT-167) |

```json
{
  "id": "loc.scarp_hold", "name": "Scarp Hold", "near": "loc.ashbridge", "region": "loc.ashbridge_march",
  "where": "a ruined border fort on a rock spur above the quarry hills, beyond Mossback, a long day's walk from Ashbridge",
  "theme": "goblin hold: an old border fort taken by a large warren, palisaded breaches, war-drums, a warlord in the keep",
  "rank": { "min": "F", "max": "F" }, "levels": { "1": { "min": "F", "max": "F" }, "2": { "min": "F", "max": "F" } },
  "control": "no one holds it; Duskreach's old Crown land, the Guild has only raid reports",
  "public": false,
  "living": {
    "gate": { "names": ["hold gate", "broken gate", "scarp gate"], "text": "the broken gate of the hold, its arch scored with goblin tallies", "requires": null, "fee_cp": 0, "keeper": null },
    "capacity": 6, "parties": 1,
    "founding": [ { "kind": "lore", "fact": "fact.w.scarp_hold.watch_book" },
                  { "kind": "signature_reward", "floor": 2, "base": "spear", "quality": "superior", "rank": "F", "note": "the warlord's spear, first own clear only" } ],
    "floors": {
      "1": { "title": "the outer works", "spans": { "minion": [7, 9], "guard": [9, 10], "boss": [10, 11] },
             "slots": [
               { "id": "scouts", "role": "minion", "anchor": "goblin", "species": ["goblin scout"], "count": [1, 2] },
               { "id": "warband", "role": "minion", "anchor": "goblin", "species": ["goblin warrior"], "count": [1, 2] },
               { "id": "chief", "role": "guard", "anchor": "goblin", "name": "the wall chief", "species": "goblin chief" } ],
             "manifest": "the drums on the outer wall fall silent", "sealed": true },
      "2": { "title": "the keep", "spans": { "minion": [8, 10], "guard": [10, 11], "boss": [11, 12] },
             "slots": [
               { "id": "troop", "role": "minion", "anchor": "goblin", "species": ["goblin warrior"], "count": [1, 1],
                 "with": [ { "anchor": "goblin_shaman", "count": 1, "band": "LONG" } ] },
               { "id": "guards", "role": "minion", "anchor": "goblin", "species": ["goblin brute"], "count": [1, 2] },
               { "id": "warlord", "role": "boss", "anchor": "goblin", "name": "the warlord of the scarp", "species": "goblin warlord",
                 "retinue": [ { "anchor": "goblin", "count": 1, "band": "SHORT" } ] } ],
             "manifest": "the warlord's fire in the keep gutters out and the hold goes quiet" } } }
}
```

**Kalibrierhinweis:** Der Trupp auf Ebene 2 ist die einzige gemischte Begegnung mit Fernwirkung. Er ist der erste Prüffall für `with` am echten Slotpfad (ENT-194). Fällt er in der Kalibrierung durch, wird er durch einen zweiten reinen Kriegertrupp ersetzt (ENT-190).

### 3.3 D3 · Bellwater Crypt (danach)

| Feld | Inhalt |
|---|---|
| Herkunft | ein Flusstempel, der versank, als die Alder ihren Lauf änderte; die Toten wurden nie neu geweiht (Ursache – Bindung – Lösung: ungeweihte Tote, gebunden an die versunkene Glocke, Lösung Weihe; **für die erste Fassung kein gewaltfreies Ende**, ENT-214) |
| Lage, Entdeckung | the Alder Vale flussab der Furt, W2 von Alderwatch; `public: false`; Fischer hören bei Niedrigwasser Glocken (Ortskunde), Archiv der Tempelwächter (Gebühr) |
| Bewohner | Skelette (`skeleton`), Aasghule (`ghoul`), ein Totengeist (`spirit`, nur in einem Abschnitt, nie beim Boss), Boss „the Bell-keeper“ (`ghoul`) mit einem Skelett als Gefolge (SHORT) |
| Unterscheidbarkeit zu Old Crown | Wasser, Schlamm, Glocken statt trockener Galerien; Geist als Wächter des Glockenstuhls; anderer Besitz (niemand statt Tempelwächter) |
| Gründungsmerkmal | `lore`: das Glockenbuch des Tempels |
| Prüfpunkte | Warrior gefordert (V2), Geist nur im Abschnitt; Spannen F_K/F_H wie D1 |

### 3.4 D4 · Singing Seam (danach)

| Feld | Inhalt |
|---|---|
| Herkunft | eine Kristallader in den Spring Hills, die die Akademie nach einem Einsturz schloss; das Kristall „singt“, wenn sich etwas bewegt, und wächst nach (Ressource als Wiederkehrgrund) |
| Lage, Entdeckung | the Spring Hills, W2–W3 von Glassmere; `public: false`; Studentenkarte im verlassenen Vermessungslager (Fundstätte, Beleg 06 §6.3), Akademieakten (Gebühr) |
| Besitz | die Akademie hält den Zugang geschlossen; ohne Erlaubnis ist das Betreten ein Verstoß gegen Akademierecht (Weltfolge über Erzählung, keine Mechanik) |
| Bewohner (bewusst anders als Glimmerdeep) | Felsnattern (`serpent`), Kristallkrabbler (`arthropod`, **keine** Königin), Mineralschleime (`slime`), Wächter „the ironback“ (`armored_beast`), Boss „the Singer“ (`serpent`, manadurchtränkt, leichter als der Wächter, ENT-163) |
| Gründungsmerkmal | `resource`: Adernkern (seltenes Material, Mengen nach E C1) |
| Prüfpunkte | schwerer Wächter, leichter Boss; Abgrenzung zu Glimmerdeep (Kristallkäfer, Schleime, Königin) im Unterscheidbarkeitstest |

---

## 4. Integration (I-P7 = Content von E2 + G-M6)

| Schritt | Wo | Wer |
|---|---|---|
| E2-Struktur (`spans`, `with`, `retinue`, `band`, `reference`) | `living.js`, `world.js`, Contentprüfung | **E2** (Fachplan E) |
| `public: false`, `founding`, Erstsieg-Zweig | `living.js`, `special_rewards.js`, `lore.json` | **G-M6** |
| Region und Weg zum Dungeon | `lore.json regions/routes` | I-P4/I-P5 (optional; ohne sie Lage als `where`) |
| Entdeckungswege über Fundstätten | G-M1-Anker | I-P6 |
| Content D1, D2 | `lore.json dungeons[]` | **I-P7** |
| Kalibrierung | V2-Werkzeuge am technisch abgenommenen Zielstand, gezielte GPT-EV2-Fälle | E2-Abnahme (ENT-194) |

**Ohne Weltanker (G-M0) möglich?** Ja, mit Einschränkung: `public: false` braucht einen Entdeckungsweg. Ohne G-M1 bleiben Bericht in der Erzählung und Ankunft; die Engine meldet den Dungeon beim Bericht über das vorhandene `place.reported` (Name im Startbaum, `unknown`). Empfohlen ist trotzdem I-P6 vorher oder gleichzeitig, damit die Entdeckung nicht allein vom Zufall der Erzählung abhängt.

**Kontextkosten:** wie heute je Dungeon (DUNGEON-Abschnitt, KNOWN DUNGEONS NEAR nur bei Kenntnis); `public: false` verhindert Gildennennung, bis Alaric davon weiß.

---

## 5. Abnahme (Auszug, ergänzt E2/G-M6)

| Nr. | Fall | Erwartung |
|---|---|---|
| DG-01 | neue Kampagne | Howling Cleft und Scarp Hold im Startbaum `unknown`, nicht im Board, nicht in KNOWN DUNGEONS NEAR |
| DG-02 | Bericht über Scarp Hold (Vermessungsbuch) | Ort `reported`, Gilde kennt ihn weiter nicht |
| DG-03 | Ebene 1 Howling Cleft | Bärin Wächter, Leitwolf Boss mit genau einem Wolf SHORT, beide in einer Gruppe |
| DG-04 | Trupp Scarp Hold Ebene 2 | Goblin und Schamane als eine Begegnung, Schamane LONG; Räumung erst nach beiden |
| DG-05 | Gründungsbelohnung | genau einmal beim ersten eigenen Räumen; fremde Räumung ohne PC-Credit |
| DG-06 | Einstiegsdungeons | Definition und Ziehungen bitgleich (Probe mit festem Seed vor/nach) |
| DG-07 | Anzahlziehung neuer Dungeons | Verteilung über Zyklen nach gewählter Lesart (I-N8); keine strikte Alternation, falls gemischt |
| DG-08 | Kalibrierung | V2-Fälle Wolfsklamm/Goblinfeste am echten Slotpfad; Solo je Klasse und Gruppe (Fachplan E §6) |
