# 03 · Simulation und Experimente

**Prototyp:** [`economy-lab/` auf `experiment/economy-simulation-lab` `c796d6cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/c796d6cfdc256409b1f6cf463cb8ecff529ed295/economy-lab). Node ≥ 20, keine Abhängigkeiten. Der Prototyp läuft gegen die unveränderte Engine A0 .311.
**Ergebnisse:** [`daten/sim/RESULTS.md`](daten/sim/RESULTS.md) (alle Tabellen) und die JSON-Zusammenfassungen in [`daten/sim/`](daten/sim/). Die Gesamtmatrix liegt komprimiert auf dem Experimentierbranch.

[← Übersicht](README.md) · [02 Aufnahmen](02_AUFNAHMEN_PROGRESSION.md) · [04 Handelskonzept](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md) · [05 Fachplan](05_FACHPLAN.md)

> **Korrekturhinweis (18.12.2026):** Die Ergebnisse dieses Kapitels stammen vom Prototyp `c796d6cf` **vor** der Korrektur nach dem GPT-Gegenreview. Dort hatte die Kampfschnittstelle dieselbe Gruppe je Kampf, ein Tod buchte XP und Beute, die Auftragsabholung lief ungeprüft, die Arbeit war an das PC-Level gekoppelt, der Markt nach Klasse und PC-Rang erzeugt und die Gruppe ohne XP-Teilung modelliert. Korrigiert ist das in [`3bb2f4cf`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/3bb2f4cfd81ab83b86cffb25c201107f1930272c/economy-lab), mit gezielten [Gegenproben](daten/checks/CHECKS.md) und einer kleinen Teilmenge alt gegen neu ([06](06_STELLUNGNAHME_GPT_REVIEW.md)). Die Matrix wurde bewusst nicht neu erzeugt.
>
> Die Richtung des Handelskonzepts hält in der Teilmenge. Einzelwerte verschieben sich, deshalb gelten die Zahlen hier nur als Größenordnung:
> - Tempo ~10 % langsamer.
> - **Gruppe** korrigiert deutlich langsamer statt schneller.
> - Reisehändler und Auktion schwächer, Regionalbörse stärker.

Alle Zahlen sind Modellergebnisse mit **vorläufigen Kampfbändern**. Sie zeigen Richtungen und Größenordnungen, **keine Balanceentscheidung**. Angegeben ist der Median (p25–p75) über 20 Seeds je Zelle und gepoolt über drei Klassen.

## 1. Perspektive und Abgrenzung

- Simuliert wird **ein Abenteurer über seine Rangprogression**, Eingabe für Eingabe, von L1 bis zum Ende von E (Rangkurve bis S). Es gibt keine Volkswirtschaft, keine NPC-Ökonomie und kein Angebot-Nachfrage-Modell (ENT-23).
- Alle Preise, Löhne, XP, Rangbänder, Startausrüstung, Effektpools und Beutefaktoren kommen **aus den Produktfunktionen** (`sim/product.mjs`). Das Labor hat keine eigene Preis- oder Handelsengine.
- Varianten bestimmen nur, **was wo wann** angeboten wird. Hinzu kommen Laborfaktoren, die im Produkt neutral sind: Effektaufschlag, Auftragsaufschlag, Regionalfaktor.

## 2. Architektur des Prototyps

| Modul | Aufgabe |
|---|---|
| `product.mjs` | **Einziger Engine-Zugriff:** `priceOf` (mit optionalen Laborfaktoren), `contractReward`, `questXp`, `defeatXp`, `rankOf`, `gearOfferProfile`, `skillSource`, Startausrüstung, Effekte, Unikate, Beute- und Richtwertfaktoren. Ein anderer Stand wird mit `AVERETH_ENGINE` gewählt. |
| `rng.mjs` | deterministischer Zufall (mulberry32) mit Seeds aus Experiment, Variante, Strategie, Klasse und Seed |
| `combat_interface.mjs` | **Kampfschnittstelle:** Bänder oder importierte Begegnungszeilen → Ausgang einer Aktivität (Kämpfe, Sieg/Tod/Flucht, Tränke, Beute, XP). Siehe [05 §3](05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab). |
| `power.mjs` | vorläufiges Kampfkraftmodell: Schadens- und Überlebensrate je Klasse aus Stats, Rotation und Ausrüstung; daraus das **Level-Äquivalent (LE)** |
| `market.mjs` | Sortiment je Ortsstufe und Variante, Rotation, Reisehändler, Auftragsangebot, Auktionskatalog und Gebote |
| `effects.mjs` | Effektbewertung: LE-Gewinn je Effekt, Grundart, Rang, Klasse → Gleichwert-Aufschlag |
| `adventurer.mjs` | Abenteurermodell: Arbeitszyklus, Stadtbesuch, Kaufentscheidung, Hauptbuch je Kategorie und Rang |
| `strategies.mjs` | Spielweisen (§3.3) |
| `run.mjs`, `calibrate.mjs`, `stats.mjs` | Experimente E1–E7, Kalibrierung, Statistik, Berichte |
| `data/combat_provisional.json` | Kampfbänder (Schema `avereth-econ-combat-v1`) |
| `data/market_variants.json` | Sortimentsvarianten V0–V6 (Schema `avereth-econ-market-v1`) |

### 2.1 Abenteurermodell

1. **Arbeitszyklus.**
   - Der Abenteurer nimmt eine Gildenquest vom Board. Das Questlevel liegt im Band Gebiet −1 … Gebiet +4 (G1); seine Wahl hängt von der Strategie ab.
   - Wird das Gebiet zu leicht, folgt ein Umzug: eine Reise mit Eingaben-Kosten.
   - Kämpfe, Gegner, Elitenanteil, Overhead-Eingaben und Tränke stammen aus den Kampfbändern. Lohn und XP rechnet das Produkt.
   - Die Gruppenstrategie teilt Lohn und Beute (korrigiert: Lohn, Quest-XP, Kampf-XP und Münzen wie `splitPool`, Strategien `gruppe1`/`gruppe2`).
2. **Stadtbesuch.**
   - Beute verkaufen (75 %), Tränke auffüllen.
   - Handbücher nach Bedarf kaufen.
   - Fertige Aufträge abholen; dabei auf Lieferung oder Markttag warten. Warten ist Rast und kostet 1,5 Eingaben je Spieltag.
   - Einkaufen nach Strategie.
3. **Kaufentscheidung.**
   - Der Abenteurer vergleicht alle erreichbaren Angebote nach **LE-Gewinn je Gold** gegen seine aktuelle Ausrüstung.
   - Reise- und Wartekosten rechnet er in Eingaben um und setzt sie gegen den Mehrgewinn.
   - Er behält eine Reserve.
4. **Wirkung der Ausrüstung.**
   - Das LE der Ausrüstung erhöht das effektive Kampflevel (Gewicht 0,5–1,5).
   - Das senkt Fehlschlag- und Todesrate und erlaubt höhere Questlevel.
5. **Hauptbuch.**
   - Jede Buchung trägt Kategorie und Rang, wie `coin.changed` im Produkt.
   - Daraus entstehen Gold am Rangende, Einnahmen und Ausgaben je 100 Eingaben, Ausrüstungsanteil, Käufe, Reisen und Auktionen.

### 2.2 Level-Äquivalent (LE)

LE beantwortet die Frage: *Wie viele Level wäre der Charakter mit Startausrüstung stärker, wenn er so viel austeilt und einsteckt wie mit dieser Ausrüstung?*
- **Berechnung:** Bisektion über das Level im vorläufigen Kampfkraftmodell. Grundlage sind die Schadensformel `max(Macht − DEF, 0,1·Macht)`, HP und DEF nach Level und Stats, die Rotation der Klasse und der Referenzgegner mit seiner Levelskalierung.
- **Effekte** gehen mit einem angenommenen Bedingungsanteil ein, etwa „Gegner im Nahkampf“ oder „HP unter x %“.
- LE ist ein **Ordnungsmaß für Kaufentscheidungen**, keine Kampfvorhersage. Sobald das Tactical Lab Begegnungszeilen liefert, ersetzt es die Bedingungsanteile und die Wirkung auf Sieg und Tod ([05 §3](05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab)).

### 2.3 Strategien und Varianten

| Strategie | Verhalten |
|---|---|
| `beobachtet` | kauft keine Ausrüstung (Ist-Verhalten aus den Aufnahmen) |
| `sofortkaeufer` | kauft das beste lokale Angebot, sobald es sich lohnt |
| `zielsparer` | spart auf das beste Stück im Reiseradius, reist dafür |
| `vorsichtig` | arbeitet unter Level, größere Reserve |
| `auftraggeber` | nutzt Auftragsarbeit, wo vorhanden |
| `auktionsjaeger` | bietet auf Auktionen, reist zum Markttag |
| `gruppe` | im ersten Lauf: ein Drittel Abzug vom Lohn ohne XP-Teilung, +1,5 LE (WIRT-GPT-07). Korrigiert ersetzt durch `gruppe1` (1 Gefährte) und `gruppe2` (2 Gefährten) mit Teilung wie in der Engine. |
| `draufgaenger` | arbeitet über Level, kleine Reserve |

| Variante | Sortiment |
|---|---|
| **V0_ist** | Ist .311: Spezialisten F fein–außergewöhnlich für Schwert, Kettenhemd, Stab; E-fein-Meisterstück; keine leichte Rüstung und keine Schilde im Lager |
| **V1_stufen** | Ortsstufen: Dorf roh/gewöhnlich, Kleinstadt gewöhnlich/fein, Stadt fein/überragend und E gewöhnlich/fein, Hauptstadt bis außergewöhnlich und E überragend; **alle Grundarten**; Rangschloss auf eigenen Rang |
| **V2_regional** | V1, dazu Regionalbörsen: Außergewöhnliches nur in der Spezialregion, dort Faktor 0,9 und Effektwahl aus dem Regionalpool; Effektaufschlag nach Modell |
| **V3_reisehaendler** | V2, dazu ein Reisehändler mit festem Fahrplan (alle 3 Tage, 1 Tag Halt) und 4 Effektstücken |
| **V4_auftrag** | V2, dazu Auftragsarbeit in Städten: Grundart, Qualität bis außergewöhnlich und ein Effekt wählbar; Aufpreis 15–35 %, Anzahlung 50 %, Lieferung 0,5–2 Tage, Materialanrechnung bis 30 % |
| **V5_auktion** | V2, dazu eine Auktion am Markttag (alle 2 Tage in einer Hauptstadt): Katalog vorab, 4 Lose, Mindestgebot 70 %, NPC-Bieter mit festen Obergrenzen |
| **V6_alles** | alles im **Tempotakt** |
| **V6_kalender** | alles im **Kalendertakt** der Diskussionsvorlage: Reisehändler 14 Tage, Auftrag 3–8 Tage, Wochenauktion |

## 3. Experimente

### E1 Kalibrierung

| Eingaben | Level (Sim) | Gold (Sim) |
|---|---|---|
| 25 | 3 (3–4) | 86 |
| 52 | 6 (5–7) | 160 |
| 66 | 8 (7–8) | 239 |
| 91 | 11 (10–13) | 505 |
| 123 | 16 (13–18) | 1.111 |

**Eingaben bis Level:**

| | L5 | L9 | L11 | L15 |
|---|---|---|---|---|
| Sim | 41 | 77,5 | 85 | 117 |
| Mensch (alt) | 25,5 | 52 | 66 | – |
| .307k | 35 | – | – | – |

**XP je Eingabe bis Eingabe 66:** Sim 53, Mensch 72, .307k 40.

Die Simulation liegt im Tempo zwischen Mensch und .307k, etwas näher an .307k. Das ist gewollt: Die menschlichen Läufe stammen vor G1. Das Gold je Eingabe trifft beide Referenzen (~470 Lohn je 100 Eingaben).

### E2 Strategien und Sortimentsvarianten

**Basislinie (V0, `beobachtet`):**

| Rang | Eingaben | Gold am Ende | Einnahmen je 100 Eingaben |
|---|---|---|---|
| F | 113 | **824** (685–933) | 793 |
| E | 87,5 | **3.155** (2.930–3.606) | 2.737 |

Ohne Ausrüstungskauf gibt es **keine nennenswerte Senke**.

**Auswahl** (vollständige Tabelle in [RESULTS.md](daten/sim/RESULTS.md), Abschnitt E2):

| Variante | Strategie | Gold Ende F | Gold Ende E | Ausr.-Anteil F / E | LE Ende F | LE Ende E | 1. Kauf bei L |
|---|---|---|---|---|---|---|---|
| V0 | sofortkaeufer | 337 | 1.758 | 0,42 / 0,31 | 1,00 | 1,82 | 9 |
| V1 | sofortkaeufer | 354 | 1.795 | 0,38 / 0,21 | **1,83** | 2,29 | 7 |
| V1 | zielsparer | 342 | 1.361 | 0,37 / 0,35 | 1,84 | 2,96 | 8 |
| V2 | zielsparer | 340 | 954 | 0,37 / 0,34 | 1,61 | **3,35** | 8 |
| V3 | sofortkaeufer | 356 | 1.359 | 0,38 / 0,44 | 1,49 | 3,16 | 7 |
| V4 | auftraggeber | 272 | **613** | 0,39 / **0,71** | 1,93 | **4,21** | 7 |
| V5 | auktionsjaeger | 399 | 1.067 | 0,24 / 0,38 | 1,29 | 3,47 | 7 |
| V6 | sofortkaeufer | 354 | 1.185 | 0,38 / 0,48 | 1,49 | 3,84 | 7 |
| V6 | zielsparer | 353 | 1.005 | 0,36 / 0,46 | 1,51 | 4,33 | 8 |
| V6_kalender | auftraggeber | 566 | 2.070 | 0,09 / 0,00 | 0,58 | 1,59 | 7 |
| V0 | gruppe | 141 | 621 | 0,26 / 0,28 | 0,92 | 2,27 | 11 |
| V0 | draufgaenger | 120 | 723 | 0,33 / 0,38 | 0,97 | 2,25 | 12 |

**Lesart:**
- **Ein Sofortkäufer im Ist (V0)** gibt 42 % seines F-Einkommens für Ausrüstung aus und behält trotzdem ~340 Gold am F-Ende und ~1.760 am E-Ende. Die Ware reicht nicht, um das Einkommen zu binden. Im E-Rang fehlt fast alles außer dem feinen Meisterstück.
- **Ortsstufen (V1)** verdoppeln das LE am F-Ende fast (1,00 → 1,83), weil Magier und Schurken erstmals Rüstung kaufen können. Der erste Kauf kommt früher (L7 statt L9).
- **Regionale Spezialisierung (V2)** zahlt sich für Sparer aus: LE am E-Ende 3,35 statt 2,18. Das kostet Reisezeit (+43 Reise-Eingaben, ~+14 Eingaben im Rang E).
- **Auftragsarbeit (V4)** ist die stärkste Senke und der stärkste Fortschritt: 71 % des E-Einkommens gehen in Ausrüstung, LE 4,21, Gold am E-Ende 613. Der Spieler bekommt genau sein Wunschstück.
- **Kalendertakt (V6_kalender)** macht Aufträge und Auktionen nahezu wirkungslos (B7): ein Auftrag je Lauf, LE 1,59, Siegquote auf Auktionen 0,03.
- **Gruppe und Draufgänger** haben am wenigsten Gold. Die Gruppe teilt, der Draufgänger scheitert und stirbt häufiger. Beide erreichen trotzdem ein ähnliches LE wie Sofortkäufer. *Korrigiert:* Mit engine-treuer Teilung braucht ein Spieler mit einem Gefährten bis E ~1,5-mal so viele Eingaben wie solo. Er stirbt aber seltener ([06 G7](06_STELLUNGNAHME_GPT_REVIEW.md#wirt-gpt-07--gruppenanteile--übernommen)).

### Klassen

**LE am Rangende (sofortkaeufer):**

| Variante | Krieger F / E | Magier F / E | Schurke F / E |
|---|---|---|---|
| V0 | **1,78** / 2,62 | **0,74** / 1,29 | 0,98 / 1,82 |
| V2 | 2,78 / 4,59 | 1,39 / 1,87 | 1,61 / 2,18 |
| V2 zielsparer | 2,22 / 5,41 | 1,39 / 3,19 | 1,61 / 3,07 |

**Häufigster erster Kauf:**

| Variante | Krieger | Magier | Schurke |
|---|---|---|---|
| V0 | außergewöhnliche schwere Rüstung F | überragender Fokus | überragende Waffe |
| V2 | feiner Schild | überragende leichte Rüstung | überragende leichte Rüstung |

- Der Krieger ist durch Schild und günstige schwere Rüstung **klar im Vorteil**: zwei billige Verteidigungsplätze mit viel LE je Gold.
- Magier sind im Ist am schwächsten ausgestattet, weil ihnen die Rüstung fehlt. Das passt zur höchsten Todesrate in den Aufnahmen ([02 §6](02_AUFNAHMEN_PROGRESSION.md#6-klassen-spielweise-risiko)).
- Ortsstufen allein heben die Klassen an, gleichen sie aber nicht aus. Ausgleich entsteht über Preise je Platz (U4), nicht über Sortiment.

### E3 Zeit bis zur Leistbarkeit

Einkommen der Basislinie: F 7,9 Gold je Eingabe, E 27,4 Gold je Eingabe. Ein Level dauert in F 8,1 Eingaben, in E 5,8. Eine Eingabe dauert 3,3 Realminuten.

| Ware | Preis | LE (Klasse) | Gold je LE | Eingaben bis leistbar | Realstunden | Level in der Zeit | Anteil Rangeinkommen |
|---|---|---|---|---|---|---|---|
| F Waffe fein | 140 | 0,42 (Krieger) | 333 | 18 | 1,0 | 2,2 | 16 % |
| F Waffe überragend | 260 | 0,82 | 316 | 33 | 1,8 | 4,1 | 29 % |
| **F Waffe außergewöhnlich** | **480** | 1,21 | 397 | **61** | **3,3** | **7,5** | **54 %** |
| F Fokus außergewöhnlich | 480 | 1,04 (Magier) | 459 | 61 | 3,3 | 7,5 | 54 % |
| F schwere Rüstung außergewöhnlich | 104 | 0,90 (Krieger) | 116 | 13 | 0,7 | 1,6 | 12 % |
| F leichte Rüstung außergewöhnlich | 88 | 0,90 (Schurke) | 98 | 11 | 0,6 | 1,4 | 10 % |
| F Schild außergewöhnlich | 88 | 2,16 (Krieger) | 41 | 11 | 0,6 | 1,4 | 10 % |
| E Waffe außergewöhnlich | 1.200 | 2,22 | 541 | 44 | 2,4 | 7,5 | 50 % |
| E Fokus außergewöhnlich | 1.200 | 1,79 | 669 | 44 | 2,4 | 7,5 | 50 % |
| E schwere Rüstung außergewöhnlich | 294 | 2,16 | 136 | 11 | 0,6 | 1,8 | 12 % |
| E Schild außergewöhnlich | 252 | 2,73 | 92 | 9 | 0,5 | 1,6 | 11 % |

**Lesart:**
- Eine **außergewöhnliche Waffe ist eine echte Investition**: rund die Hälfte eines Rangeinkommens und 7,5 Level Sparzeit, in F wie in E. Das ist als Spitzenkauf plausibel. Aber man trägt sie dann nur noch ~6 Level bis zum Rangende.
- **Rüstung und Schild sind Kleinkäufe:** ~10–12 % des Rangeinkommens bei ähnlichem oder höherem LE. Das Gold je LE ist bei Waffen 3–10× so hoch wie bei Rüstungen ([01 B4](01_BESTAND_UND_BEFUNDE.md#7-befunde)).
- Welche Käufe sinnvoll sind, folgt daraus direkt: zuerst Verteidigungsplätze, dann fein/überragend bei der Waffe, außergewöhnlich nur früh im Rang oder als Auftrag.

### E4 Reisen, Aufträge, Auktionen

**Reisekosten hin und zurück** (4 Eingaben je Reisetag, 6,3 Eingaben je Level):

| Ziel | Eingaben | ≈ Level |
|---|---|---|
| Dorf | 2 | 0,4 |
| Kleinstadt | 4 | 0,6 |
| Hauptstadt / Auktionsort | 12 | 1,9 |
| Regionalbörse | 24 | 3,8 |

**Mehrgewinn einer Reise** gegenüber dem besten lokalen Angebot zum selben Budget:

| Variante · Kaufweg | n | LE-Gewinn | bester lokaler Gewinn | **Mehrgewinn** |
|---|---|---|---|---|
| V0 · Hauptstadt | 55 | 0,46 | 0,37 | **0,02** |
| V1 · Hauptstadt | 115 | 0,62 | 0,24 | 0,40 |
| V2 · Regionalbörse | 86 | 1,17 | 0,25 | **1,00** |
| V2 · Hauptstadt | 24 | 0,69 | 0 | 0,72 |
| V5 · Auktion | 89 | 1,58 | – | – |
| V6 · Auktion | 48 | 2,31 | – | – |
| V6_kalender · Auktion | 2 | 1,68 | – | – |

**Wann lohnt sich was?**
- **Reise:** Nur wenn das Ziel Ware führt, die es lokal nicht gibt. Im Ist bringt sie nichts. Mit Regionalbörsen bringt sie ~1 LE für ~3,8 Level Reisezeit. Das lohnt sich für Sparer und bei großen Käufen, nicht für den Kleinkauf.
- **Auftrag:** Bei Lieferzeiten in der Größenordnung eines Rasttags lohnt er sich fast immer für den wichtigsten Platz. Bei 3–8 Tagen Lieferzeit ist der Spieler meist schon im nächsten Gebiet oder Rang.
- **Auktion:** Im Tempotakt gewinnt der Jäger 62 % seiner Gebote und erreicht LE 3,47. Im Wochentakt erlebt er kaum eine Auktion (Siegquote 0,03). Auktionslose des nächsten Rangs (D) wirken wegen der D-Inversion besonders billig. Das ist ein Artefakt der heutigen Formel, kein Konzeptvorteil.

### E5 Effektbepreisung

**Methode:** Für jeden Effekt auf jeder Grundart und jedem Rang wird der LE-Gewinn bei der Klasse bestimmt, die die Grundart trägt (Referenzlevel F8/E22). Daraus folgt der **Gleichwert-Aufschlag**: so viel Gold, wie dasselbe LE über Qualität kosten würde.

| Effekt | Bedingung | LE (Median) | Aufschlag F (Gold) | Aufschlag E (Gold) | Faktorspanne über Grundarten |
|---|---|---|---|---|---|
| bridge | Gegner im Nahkampf | 0,38 | 20 | 33 | 0,13–0,28 |
| deepglass | – | 0,30 | 11 (Fokus: 72) | 54 (Fokus: 303) | 0,10–0,47 |
| ferryman | – | 0,29 | 13 | 26 | 0,10–0,30 |
| breath | – | 0,20 | 7 | 35 | 0,06–0,23 |
| rampart | Gegner im Nahkampf | 0,19 | 47 | 95 | 0,15–0,18 |
| scholar | – | 0,13 | 29 | 122 | 0,11–0,19 |
| stillwater | – | 0,15 | 7 | 13 | 0,05–0,11 |
| anchor, backlight | – / Nahkampf | 0,11 | 3 | 14–15 | 0,04–0,07 |
| breach, ember, ambush, last light | situativ | 0,04–0,08 | 2–21 | 5–42 | 0,00–0,08 |
| balance | – | **0** | 0 | 0 | 0 |

**Befunde:**
- **Der gleiche Effekt ist auf einer Waffe 5–10× so viel Gold wert wie auf einer Rüstung.** Der Grund ist nicht der Effekt, sondern das Gold je LE des Platzes (E3). Ein einheitlicher prozentualer Faktor je Effekt ist deshalb inkonsistent: Die Spanne über Grundarten reicht bis 4×.
- **Wirkungslose Kombinationen:** *balance* auf Kriegswaffe (F und E) und *last light* auf schwerer Rüstung (F und E). Die Klasse, die diese Grundart trägt, profitiert nicht.
- Die **Gleichwert-Aufschläge sind klein** gegenüber dem Rangeinkommen: 0–18 % (Median 1,5 %). Effektware ist heute ein Geschenk; teuer wird sie erst über Qualität.
- **Faktorkandidaten** als Median über Grundarten: bridge 0,22 · deepglass 0,24 · ferryman 0,15 · scholar 0,19 · rampart 0,18 · breath 0,14 · ember 0,08 · stillwater 0,09 · andere 0,03–0,06 · balance 0. Die Empfehlung in [04 §8](04_HANDELS_UND_VERFUEGBARKEITSKONZEPT.md#8-preis-für-besondere-effekte) arbeitet stattdessen mit absoluten Aufschlägen.

### E6 Rangkurve F bis S

| Rang | Level | Eingaben im Rang | Einkommen im Rang | Waffe gewöhnlich | Waffe außergewöhnlich (ATK) | schwere Rüstung außergewöhnlich | Beute-Faktor | Richtwert-Faktor |
|---|---|---|---|---|---|---|---|---|
| F | 1–14 | 109 | 1.066 | 80 | 480 (22) | 104 | 1 | 1 |
| E | 15–29 | 99 | 2.477 | 200 | 1.200 (31) | 294 | 3 | 1,75 |
| D | 30–44 | 101 | 3.383 | 300 | **580 (29)** | 620 | 9 | 2,5 |
| C | 45–59 | 80 | 4.243 | 520 | 962 (37) | 1.014 | 27 | 3,25 |
| B | 60–74 | 72 | 6.506 | 768 | 1.472 (46) | 1.568 | 81 | 4 |
| A | 75–89 | 84 | 13.844 | 1.102 | 2.090 (55) | 2.242 | 243 | 4,75 |
| S | 90–110 | – | 41.980 | 1.496 | 2.772 (63) | 2.948 | 729 | 5,5 |

**Befunde:**
- **Jeder Rang dauert ~70–110 Eingaben.** Das Tempo ist über die Ränge stabil, weil XP-Bedarf und Quest-XP gemeinsam wachsen.
- **Die Preisreihen wachsen unterschiedlich:** Waffe F→E ×2,5 und E→D ×0,48 (Inversion); Richtwert ×(1+0,75R); Beute ×3 je Rang; Lohn ab L29 konstant.
- Ab A dominiert die Beute (×3^R) das Einkommen: A 13.844, S 41.980. Lohn spielt dann keine Rolle mehr.
- Ohne gemeinsame Rangkurve wird jeder höhere Rang entweder zu billig (Ausrüstung) oder zu reich (Beute). Das Labor kann jede Kandidatenkurve sofort durchrechnen (U5).

### E7 Sensitivität

Strategie `sofortkaeufer`:

| Fall | Variante | Eingaben bis E | Gold Ende F | Gold Ende E | LE Ende E | Tode je 100 Eingaben |
|---|---|---|---|---|---|---|
| Kampf mittel | V0 | 108 | 425 | 1.850 | 2,08 | 0,17 |
| **Kampf leicht** | V0 | 78 | 535 | **3.261** | 1,94 | 0,06 |
| **Kampf schwer** | V0 | 90,5 | 121 | **440** | 1,52 | 0,27 |
| Bänder gezogen (Basis) | V0 | 104 | 174 | 1.537 | 1,85 | 0,17 |
| Ausrüstungsgewicht 0,5 | V0 | 107 | 174 | 1.537 | 1,83 | 0,20 |
| Reserve 100, Mindestgewinn 0,3 | V0 | 107 | 280 | 1.849 | 1,85 | 0,19 |
| Arbeit unter Level (−2…0) | V0 | 130 | 333 | 1.774 | 1,80 | 0,05 |

**Befunde:**
- **Die Kampfannahmen verschieben das Gold am E-Ende um den Faktor 7** (440–3.260). Das ist mehr als jede Sortimentsvariante. Endgültige Preise und Senken sind deshalb erst mit Tactical-Lab-Daten belastbar.
- **Der Goldüberschuss ist robust:** Er besteht in allen Fällen außer „Kampf schwer“.
- Das Ausrüstungsgewicht (0,5 statt 1) ändert wenig. Das LE wirkt hier über die Kaufentscheidung, kaum über die Progression.

## 4. Gültigkeit und Grenzen

| Teil | Status |
|---|---|
| Preise, Löhne, XP, Rangbänder, Effektpools, Startausrüstung | **Produktwerte**, direkt aus der Engine |
| Tempo und Gold bis ~L11 | **kalibriert** gegen Aufnahmen |
| Kampfausgang, Tränke, Beutemenge, Todesrate | **vorläufige Bänder**; ersetzt durch Tactical-Lab-Import, korrigiert je Begegnung mit ausgewiesener Abdeckung |
| Tod | erster Lauf: XP und Beute trotz Tod, Kampagne lief weiter. Korrigiert: Rücksprung auf den Stand vor der Aktivität, verlorene Eingaben gezählt; endgültiger Tod getrennt |
| Gildenarbeit | erster Lauf: einheitliches Band um das PC-Level. Korrigiert: Questfamilien der Engine auf der Gebietsgefahr |
| Folgebegegnungen und Regeneration | nicht modelliert: Kämpfe einer Aktivität sind unabhängig, Erschöpfung wirkt nur über Fehlschlag und Tränke |
| Reisezeit | abstrakte Reisetage je Ortsstufe; später aus dem Reiselabor (echte Atlasrouten) |
| LE und Effektwirkung | **Proxy**; ein Ordnungsmaß, keine Kampfvorhersage. Kombinationen ohne LE-Nutzen sind Prüffälle, keine erwiesenen Fehler (WIRT-GPT-06) |
| Verhalten in E und höher | Modell ohne Beobachtung |
| Sortimentsvarianten V1–V6 | **Konzeptvarianten**, nicht im Produkt |
| D–S | Formel fortgeschrieben, kein Inhalt vorhanden |

## 5. Reproduktion

```bash
git worktree add /tmp/econ experiment/economy-simulation-lab
```

```bash
cd /tmp/econ/economy-lab && node sim/run.mjs all --seeds 20
```

Laufzeit etwa 70 s auf 4 vCPU. Jede JSON-Ausgabe nennt Engine-Stand, Kampfdatei und Seeds unter `meta`. Für E1 muss vorher `out/calibration.json` vorliegen, entweder aus dem Branch oder neu mit den Werkzeugen aus [02](02_AUFNAHMEN_PROGRESSION.md#1-datenbasis-und-methode).
