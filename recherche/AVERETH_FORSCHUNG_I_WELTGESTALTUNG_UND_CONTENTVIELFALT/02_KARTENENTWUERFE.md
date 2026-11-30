# Forschung I · Beleg 02 – Schematische Kartenentwürfe

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Geografie und Reise](01_GEOGRAFIE_UND_REISE.md)

**Status:** Entwürfe, **kein Kanon**. Kanonisch sind ausschließlich die Grundrichtungen der fünf Reiche, die Reichszugehörigkeit der acht Inhaltsorte, „Küsten nur an den fernen Rändern“ und die drei relativen Dungeonlagen (Mossback östlich von Ashbridge, Glimmerdeep nördlich von Glassmere, Old Crown westlich von Alderwatch). Alle Punktlagen, Flüsse, Straßen, Umrisse und Namen ohne **[K]** sind Vorschläge **[V]** oder Beispiele aus Forschung/Fachplan G **[B]**.

Die Karten sind **Autorenartefakte** (Variante G5): Sie dienen Nutzer, Autoren und Coding-Agents zur Orientierung. Im Spiel darf eine Karte nur als Projektion aus Alarics tatsächlichem Wissen erscheinen (K3, ENT-69; Journal UI-I2); eine ungefilterte Karte wäre ein Spoiler.

Erzeugt mit [`skripte/i01_karten_svg.py`](skripte/i01_karten_svg.py) (deterministisch, ohne Abhängigkeiten; `python3 -I …/skripte/i01_karten_svg.py`).

---

## 1. Kontinentaler Lageplan

![Schematischer Lageplan Avereth](karten/avereth_lageplan_entwurf.svg)

**Lesart:**
- Die Reichsumrisse sind **schematisch**: Kanon sind nur die Himmelsrichtungen und Nachbarschaften (Caelreth ↔ Verdant Fang Court, Duskreach ↔ Ashen Scale Dominion). Grenzen zwischen Valedorn und den anderen Menschenreichen sind offen.
- **Norden und Süden/Südwesten sind ausdrücklich offen** [O]. Hier könnten später kleinere Herrschaften, freie Städte oder unabhängige Hochrangige liegen (Lorebook #0), oder die Ränder bleiben Wildnis. Nutzerentscheidung I-G3.
- Der **Hauptstrom** ist eine Option, kein Befund: Valedorn hat kanonisch „Flusshandel“, Duskreach ist Moor- und Hügelland, das Dominion ein Hochland. Ein Fluss aus dem Osthochland durch Duskreach und Valedorn wäre plausibel (Wasserscheide im Osten), ebenso zwei getrennte Systeme. Nutzerentscheidung I-G4.
- **Hauptstädte und Startstädte**: Die Punktlagen sind frei gewählt; nur ihre Reichszugehörigkeit ist Kanon.
- **Ashbridge** liegt im Entwurf am Westrand Duskreachs nahe Valedorn – passend zu „Duskreach stützt sich auf Bündnisse mit Valedorn“ [K], aber nicht zwingend.

### ASCII-Fassung (für Textumgebungen)

```
                 N O R D E N   –   offen [O]
 +----------------+------------------+-------------------+
 | VERDANT FANG   |    CAELRETH      |   VALEDORN CROWN  |      ASHEN SCALE
 | COURT          |   (Westen)       |    (zentral)      |      DOMINION
 | alte Westwälder| Glimmerdeep ^    |                   |    vulkanisches
 |                |   Glassmere o    |   Crownheart [#]  |    Osthochland
 |  Thornheart[#] |  Asterhall [#]   |                   |  /\    [#] Cinder
 |                |                  | ^ o Alderwatch    | /  \       Throne
 |   (Waldsaum R5)|                  | Old Crown         |  /\
 |                |                  |          +--------+-------+
 |                |                  |          | o Ashbridge ^  |  (Glutmark R4)
 |                |                  |          |   Mossback     |
 |                |                  |          |  DUSKREACH [#] |
 |                |                  |          |  Blackgate     |
 +----------------+------------------+----------+----------------+
                 S Ü D E N / S Ü D W E S T E N   –   offen [O]
 Legende: [#] Hauptstadt/Sitz (Reich [K], Lage [V])  o Startstadt  ^ Einstiegsdungeon (Richtung [K])
```

---

## 2. Regionale Wegnetze (Beispielregionen R1–R5)

Wegkanten tragen eine **Wegstufe** (W0–W5, [Beleg 01 §4](01_GEOGRAFIE_UND_REISE.md#4-wegnetz-wegstufen-und-konsistente-reisezeiten-v)). Durchgezogen = kanonische Lage, gestrichelt = Vorschlag.

### R1 · Aschbrückenmark (Duskreach)

![R1 Aschbrückenmark](karten/region_R1_aschbrueckenmark.svg)

### R2 · Erlenwachtal (Valedorn)

![R2 Erlenwachtal](karten/region_R2_erlenwachtal.svg)

### R3 · Glasseeland (Caelreth)

![R3 Glasseeland](karten/region_R3_glasseeland.svg)

### R4 · Glutmark (Grenze Duskreach ↔ Ashen Scale Dominion) – Graph

```mermaid
graph LR
  BG["Blackgate [K: Hauptstadt Duskreach]"] -- "W3 Heerstraße [V]" --> GF["Grenzfort der Mark [V]"]
  GF -- "W2 Patrouillenweg [V]" --> ES["Eidsteine / Grenzmale [V]"]
  ES -- "W1 [V]" --> GM["Grenzmarkt unter Eidrecht [V]"]
  ES -- "W3 Lavafeldpfad [V]" --> SL["Schwefel- und Obsidianlager des Dominion [V]"]
  SL -- "W5 Hochlandstraße [V]" --> CT["Cinder Throne [K: Sitz]"]
  GF -- "W2 Saumpfad [V]" --> WT["verlassener Wachturm (Ruine) [V]"]
```

Gefahrenfenster steigen ostwärts (Garnisonsland 1–3 → Niemandsland 4–7 → Vorberge 8–11 → Hochland E-Fenster). Keine Rangfreigabe D+ (ENT-187).

### R5 · Waldsaum (Grenze Caelreth ↔ Verdant Fang Court) – Graph

```mermaid
graph LR
  GL["Glassmere [K]"] -- "W4 Rodungsweg [V]" --> RD["letztes Rodungsdorf [V]"]
  RD -- "W2 Pfad [V]" --> HN["Grenzhain mit ausgehandelten Sammelrechten [V]"]
  HN -- "W1 [V]" --> GP["Gelehrtenposten mit Erlaubnis des Hofes [V]"]
  HN -- "W3 nur mit Geleit [V]" --> AW["alter Wald (Fang-Territorium) [V]"]
  AW -- "W5+ [V]" --> TH["Thornheart [K: Sitz]"]
```

Der Weg nach Thornheart ist im Entwurf **kein gewöhnlicher Reiseweg**: Zutritt ist ausgehandelt (Kanon: „negotiated access“ als Erzählfarbe des Court). Das ist Weltlage, keine Sperre der Engine.

---

## 3. Was die Karten bewusst offenlassen

| Offen | Warum |
|---|---|
| Nord- und Südrand, weitere Kleinstaaten | Lorebook: „remain open until play needs them“; Nutzerentscheidung I-G3 |
| Flussläufe und Flussnamen | nur Valedorns Flusshandel ist Kanon; I-G4 |
| Lage der Hauptstädte innerhalb der Reiche, Abstände Startstadt ↔ Hauptstadt | Vorschlag W4; I-G1 |
| Küstenlinie, Häfen am Meer | Kanon: Küsten nur an fernen Rändern, nicht etabliert |
| Lage weiterer Siedlungen | wachsen organisch (G6) entlang Wegkanten |
| Maßstab in Kilometern | bewusst nicht vorgeschlagen (Wegstufen statt Kilometer) |
