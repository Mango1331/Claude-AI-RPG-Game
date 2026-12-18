# 02 · Kampfszenarien F und E

[Zurück zur Übersicht](README.md)

**Messaufbau.**
- Aufgabe `tactics.fight` auf dem Spielpfad.
- Profil `natürlich`: heuristische Taktik, Info-Stufe L1, Flucht unter 15 % HP bei aussichtsloser Lage, Trank unter 30 %.
- Build `balanced`, Starterausrüstung, Gegner eröffnet bei MEDIUM, wenn nicht anders genannt.
- Gepaarte Seeds je Zelle.

**Zellenformat: `Tod/Verlust` in %.** Verlust heißt Tod oder Flucht. Er ist die belastbarere Zahl (siehe [Grenzen](README.md#grenzen)).

Configs: `tools/sim/configs/balancing1/*.json` auf dem Laborbranch.

## Kernmatrix (b1_core)

Gleichstufige Gegner, Kit `aoe` (Krieger Cleave+Guard, Magier Flame Lance+Arcane Wave, Schurke Fan of Blades+Evasive Step), ein Heiltrank, 40 Wiederholungen je Zelle. Spaltenkopf: Level, Anzahl.

| Gegner · Klasse | 3·1 | 3·2 | 3·3 | 3·4 | 12·1 | 12·2 | 12·3 | 12·4 | 16·1 | 16·2 | 16·3 | 16·4 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Wolf · alle | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| Goblin · Krieger | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 55/100 | 100/100 | 0/0 | 25/25 | 38/100 | 100/100 |
| Goblin · Magier | 0/0 | 0/0 | 0/0 | 82/98 | 0/0 | 0/0 | 78/78 | 98/98 | 0/0 | 0/0 | 95/100 | 100/100 |
| Goblin · Schurke | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 35/100 | 82/100 | 0/0 | 0/0 | 12/100 | 100/100 |
| Geist · Krieger | 0/0 | 0/100 | 100/100 | 100/100 | 0/0 | 60/100 | 20/100 | 100/100 | 0/0 | 40/100 | 0/100 | 100/100 |
| Geist · Magier | 0/0 | 0/0 | 12/100 | 100/100 | 0/0 | 22/100 | 100/100 | 100/100 | 0/0 | 50/100 | 100/100 | 100/100 |
| Geist · Schurke | 0/0 | 0/0 | 0/0 | 5/95 | 0/0 | 0/0 | 12/100 | 100/100 | 0/0 | 5/58 | 0/100 | 100/100 |
| Bandit · Krieger | 0/0 | 58/68 | 98/100 | 85/100 | 50/50 | 100/100 | 100/100 | 100/100 | 35/35 | 100/100 | 100/100 | 100/100 |
| Bandit · Magier | 0/0 | 30/35 | 100/100 | 100/100 | 0/0 | 85/90 | 92/100 | 100/100 | 0/0 | 82/82 | 92/100 | 100/100 |
| Bandit · Schurke | 15/15 | 45/98 | 60/100 | 85/100 | 12/65 | 92/100 | 75/100 | 100/100 | 32/58 | 70/100 | 78/100 | 100/100 |

Ein gleichstufiger Einzelgegner ist für jede Klasse sicher. Ausnahme ist der Bandit ab L5 (siehe unten). Die Gefahr steigt sprunghaft mit der Zahl:
- Wölfe bleiben selbst zu viert harmlos. Flächenangriffe treffen alle, und Wölfe fallen in einem Schlag.
- Goblins kippen bei drei.
- Geister kippen bei zwei für Krieger und Magier, bei drei für den Schurken.
- Banditen kippen bei zwei.

## Banditen

**Ursache gefunden.** Ein trainierter NPC hat ab `npc_signature_level` 5 eine eigene Technik (`src/engine.js:536`, `src/skill_composer.js` `signatureSkill`). Das ist eine seiner Starterfähigkeiten, einen Schritt weiterentwickelt auf Komplexität 2.

Beim gemessenen Banditen L12 wurde aus Guarded Cut die Technik „Brigand's Piercing Guarded Cut“: Rohschaden 14 + AGI×1,92 + ATK = 73, gegen 44 bei seinem Grundangriff und 49 beim Grundangriff des Kriegers.

Dazu kommt:
- Der Bandit legt seine Punkte auf AGI, STR und VIT. Init 31 auf L12, er handelt also vor dem Krieger.
- Er wechselt mit Evasive Step (−25 % auf eingehenden Schaden) und dem Nachhieb-DEF +4 von Guarded Cut ab.

Im Protokoll trifft er den Krieger jede zweite Runde für 55–65 und weicht dazwischen aus. Ein PC hat ohne Weiterentwicklung keine Einzeltechnik der Komplexität 2. Die einzige ist Flame Lance beim Magier, und der Magier verliert deshalb nie gegen einen einzelnen Banditen.

b2_bandit, Gegner eröffnet, gepaart mit der Laborvariante „keine Signatur“ (`npc_signature_level` 99):

| Klasse · Kit | Produkt 1×L6 | ohne Sig. 1×L6 | Produkt 1×L12 | ohne Sig. 1×L12 | Produkt 2×L6 | ohne Sig. 2×L6 | Produkt 2×L12 | ohne Sig. 2×L12 |
|---|---|---|---|---|---|---|---|---|
| Krieger · aoe | 42/42 | 0/0 | 45/50 | 0/0 | 100/100 | 68/85 | 100/100 | 90/95 |
| Krieger · single | 30/30 | 0/0 | 12/12 | 0/0 | 95/100 | 85/100 | 95/100 | 92/100 |
| Magier · aoe | 0/0 | 0/0 | 0/0 | 0/0 | 92/92 | 42/45 | 88/92 | 32/38 |
| Schurke · aoe | 45/78 | 20/28 | 28/82 | 25/30 | 98/100 | 58/100 | 95/100 | 55/100 |
| Schurke · single | 15/45 | 0/0 | 15/52 | 0/0 | 72/100 | 68/100 | 60/100 | 30/100 |

Auf L3 sind Produkt und Variante identisch, weil die Signatur erst ab L5 existiert. Das ist eine Kontrollprobe.

**Gesichert:**
- Die Duellstärke des Banditen ab L5 kommt fast vollständig aus der Signatur.
- Zwei gleichstufige Banditen bleiben auch ohne Signatur gefährlich: Krieger 85–95 % Verlust, Magier 38–45 %.
- Das entspricht dem Lanchester-Faktor von zwei Gegnern, die nach PC-Regeln gebaut sind, also zwei PCs gegen einen.

**Offene Designfrage:**
- Der Wunsch des Nutzers lautet: Rücksichtslose Monster und Rudel dürfen gefährlicher sein als kluge Gegner.
- Die Messung zeigt das Gegenteil: Ein gleichstufiger Mensch ist gefährlicher als jedes gleichstufige Tier außer dem Oger.
- Ob das so bleiben soll, ist eine Designfrage und kein Fehler.

## Geister

b2_spirit auf L12, gepaart mit zwei Laborvarianten:
- **physisch:** der Geisterangriff trifft auf DEF statt MDEF
- **ENGAGED:** der Geist reicht nur noch in den Nahkampf

| Klasse · Kit · Startband | Produkt 2 Geister | physisch | ENGAGED |
|---|---|---|---|
| Krieger · aoe · MEDIUM | 58/100 | 28/48 | 58/100 |
| Krieger · single · MEDIUM | 50/100 | 60/95 | 50/100 |
| Krieger · aoe · ENGAGED | 0/0 | 0/0 | 0/0 |
| Magier · aoe · MEDIUM | 42/100 | 70/100 | 0/0 |
| Magier · single · MEDIUM | 85/100 | 68/72 | 0/0 |
| Schurke · aoe · MEDIUM | 2/2 | 2/2 | 2/2 |
| Schurke · single · MEDIUM | 38/100 | 85/100 | 38/100 |

Ein Geist allein ist in jeder Zelle 0/0.

**Gesichert:**
1. **Die MDEF ist nicht die Ursache.**
   - Physischer Geisterschaden senkt den Verlust nur in zwei Zellen: beim Krieger mit Cleave (100 → 48 %) und beim Magier mit Kit `single` (100 → 72 %). In den anderen Zellen steigen die Tode, weil weniger Schaden die Flucht verzögert.
   - Der Unterschied je Treffer ist klein. Beim Schurken L12 sind es 4 Punkte (DEF 8 gegen MDEF 4), bei 48 ATK des Geists.
2. **Das Startband ist eine Ursache für den Krieger.**
   - Wer mit Cleave im Nahkampf beginnt, gewinnt gegen zwei Geister immer.
   - Bei MEDIUM verliert er die Annäherungsrunde, in der beide Geister schießen.
3. **Die Reichweite ist eine Ursache für den Magier.** Ohne MEDIUM-Reichweite der Geister (Variante ENGAGED) kitet er sie und verliert nie.
4. **Der Schurke mit Fan of Blades** (Zielband bis SHORT, hohe Initiative) erreicht beide Geister sofort und verliert fast nie. Das erklärt das Schurken-Paradox aus [ASL 10 §2.2](../AVERETH_ADVENTURE_SIMULATION_LAB/10_GPT_GEGENREVIEW.md).
5. **Kit des Kriegers** (b7_warrior_kits, ein Geist mit +5 Level, 40 Wiederholungen):

   | Level | aoe | single | Heavy Slash+Charge | Cleave+Charge | Quick Slash+Cleave | Heavy Slash+Deflect |
   |---|---|---|---|---|---|---|
   | 3 | 78/100 | 78/100 | 8/8 | 22/28 | 78/100 | 78/100 |
   | 8 | 80/100 | 80/100 | 5/5 | 38/42 | 80/100 | 80/100 |
   | 12 | 70/85 | 35/48 | 2/8 | 18/22 | 70/85 | 35/48 |

   Charge verbindet Annäherung und Angriff in einer Aktion. Damit fällt der Tempoverlust weg, und der Geist mit +5 wird vom sicheren Verlust zum Routinekampf. Gegen zwei gleichstufige Geister hilft Charge auf L3 (0/0 statt 0/100), ab L8 nicht mehr.
6. **Ein Geist ist nicht übermäßig gefährlich.**
   - Ein gleichstufiger Geist allein ist sicher.
   - Gefährlich werden Geister bei Überzahl (Duo), bei Überlegenheit (+3 und mehr) und mit dem falschen Kit des Kriegers.
   - Geister pauschal abzuschwächen ist nicht angezeigt.

## Gruppengröße und Klippen

b3_groups, gleichstufig, Kit `aoe`/`single`, 0 oder 2 Tränke, 30 Wiederholungen.

Goblins auf L5 und L12, Spalten = Anzahl:

| Klasse · Kit · Tränke | L5: 1 | 2 | 3 | 4 | 5 | L12: 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|---|---|---|---|
| Krieger · aoe · 0 | 0/0 | 0/0 | 0/0 | 100/100 | 83/100 | 0/0 | 0/0 | 77/100 | 67/100 | 90/100 |
| Krieger · aoe · 2 | 0/0 | 0/0 | 0/0 | 90/100 | 100/100 | 0/0 | 0/0 | 100/100 | 100/100 | 100/100 |
| Krieger · single · 0 | 0/0 | 0/0 | 73/100 | 100/100 | 83/100 | 0/0 | 13/27 | 67/100 | 37/100 | 87/100 |
| Magier · aoe · 0 | 0/0 | 0/0 | 0/0 | 100/100 | 97/100 | 0/0 | 0/0 | 50/63 | 87/97 | 100/100 |
| Magier · aoe · 2 | 0/0 | 0/0 | 0/0 | 100/100 | 100/100 | 0/0 | 0/0 | 63/63 | 97/97 | 100/100 |
| Schurke · aoe · 0 | 0/0 | 0/0 | 0/0 | 10/20 | 90/100 | 0/0 | 0/0 | 77/100 | 43/100 | 100/100 |
| Schurke · aoe · 2 | 0/0 | 0/0 | 0/0 | 20/20 | 100/100 | 0/0 | 0/0 | 100/100 | 100/100 | 100/100 |
| Schurke · single · 0 | 0/0 | 20/80 | 47/100 | 50/100 | 80/100 | 0/0 | 13/100 | 83/100 | 30/100 | 100/100 |

L12 mit Kit `aoe` und zwei Tränken nach Körperplan:

| Gegner · Klasse | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Goblin · Krieger / Magier / Schurke | 0/0 · 0/0 · 0/0 | 0/0 · 0/0 · 0/0 | 100 · 63 · 100 | 100 · 97 · 100 | 100 · 100 · 100 |
| Skelett · Krieger / Magier / Schurke | 0/0 · 0/0 · 0/0 | 0/0 · 0/0 · 0/0 | 0/0 · 0/0 · 0/0 | 100 · 3 · 0 | 100 · 10 · 100 |
| Wolf · alle | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |

**Gesichert:**
1. **Es gibt Klippen statt Rampen.**
   - Der Ausgang springt zwischen zwei Gegnerzahlen von 0 % auf fast 100 % Verlust.
   - Ursache sind die Ganzzahlschwellen der nötigen Treffer, und das ohne Trefferwurf. Auf L5 fällt ein Goblin (81 HP) in 3 Cleaves zu 31, auf L12 (144 HP) braucht er bei 47 je Cleave 4. Damit dauert der Kampf eine Runde länger, und drei Goblins schlagen dreimal mehr zu.
   - Der Krieger gegen drei Goblins: L5 und L8 in 80 von 80 gepaarten Kämpfen Sieg, L12 in 1 von 80.
2. **Mehr Streuung glättet die Klippen nicht.** Einmaliger Versuch im Arbeitsspeicher, nicht im Werkzeug, 80 gepaarte Seeds, Sieg/Tod/Flucht:

   | Zelle | Streuung 0,90–1,10 | 0,75–1,25 | 0,50–1,50 |
   |---|---|---|---|
   | Krieger L8 · 3 Goblins | 80/0/0 | 48/25/7 | 31/43/6 |
   | Krieger L12 · 3 Goblins | 1/49/30 | 3/47/30 | 7/39/34 |
   | Schurke L12 · 2 Goblins | 80/0/0 | 74/2/4 | 62/7/11 |
   | Krieger L12 · 2 Geister | 0/48/32 | 0/59/21 | 10/61/9 |

   Mehr Zufall kostet sichere Siege und rettet kaum verlorene Kämpfe. Die Klippe liegt im Erwartungswert.
3. **Tränke verlängern verlorene Kämpfe.**
   - Zwei Tränke erhöhen in den Klippenzellen die Tode gegenüber keinem Trank, zum Beispiel Schurke `aoe` L12 gegen vier Goblins von 43 % auf 100 %. Das Profil trinkt, statt zu fliehen. Ein Trank (30 HP) gleicht weniger aus, als die Gruppe in der verlorenen Runde anrichtet.
   - Den Verlust ändern Tränke kaum.
4. **Der Körperplan entscheidet die Größe der Gruppe, die man noch schafft.** Wolf unbegrenzt, Skelett 3–4, Goblin 2.
5. **Guard ist gegen Gruppen stark und wird selten genutzt.** Im Protokoll senkt Guard (vorübergehend DEF +17 auf L12) den Schaden dreier Goblins von 75 auf 23 je Runde. Die heuristische Taktik setzt ihn einmal je Kampf ein.

**Hypothese:** Eine Taktik „Guard und Cleave im Wechsel“ würde den Krieger gegen drei Goblins auf L12 retten. Nicht gemessen, weil keine neue Policy gebaut wurde. Das ist eine Frage an die Fähigkeitsforschung.

## Levelabstand

b3_gap, Kit `single`, ein Trank, 30 Wiederholungen. Spalten = Abstand Gegner − PC.

| Gegner · Anzahl · Klasse | L5: −4 | 0 | +2 | +4 | +6 | L12: −4 | 0 | +2 | +4 | +6 |
|---|---|---|---|---|---|---|---|---|---|---|
| Wolf · 1 und 2 · alle | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| Goblin · 1 · alle | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| Goblin · 2 · Krieger | 0/0 | 0/0 | 10/43 | 53/100 | 67/100 | 0/0 | 7/40 | 27/100 | 70/100 | 87/100 |
| Goblin · 2 · Magier | 0/0 | 0/0 | 0/0 | 87/93 | 100/100 | 0/0 | 0/0 | 3/3 | 77/83 | 90/100 |
| Geist · 1 · Krieger | 0/0 | 0/0 | 0/0 | 87/87 | 73/100 | 0/0 | 0/0 | 0/0 | 13/13 | 63/100 |
| Geist · 1 · Magier | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| Geist · 1 · Schurke | 0/0 | 0/0 | 0/0 | 0/0 | 17/73 | 0/0 | 0/0 | 0/0 | 0/0 | 20/90 |
| Oger · 1 · Krieger | 0/0 | 0/0 | 3/100 | 20/100 | 90/100 | 0/0 | 47/100 | 67/100 | 27/100 | 87/100 |
| Oger · 1 · Magier | 0/0 | 0/0 | 0/0 | 87/87 | 30/100 | 0/0 | 0/0 | 0/0 | 60/77 | 97/100 |
| Oger · 1 · Schurke | 0/0 | 73/87 | 77/100 | 97/100 | 17/100 | 0/0 | 43/100 | 37/100 | 73/100 | 90/100 |

**Gesichert:**
- Ein einzelner Wolf oder Goblin ist selbst mit +6 harmlos.
- Gefährlich mit Überlegenheit werden nur Körperpläne, die schon gleichstufig eng sind: Oger, Geist gegen Nahkämpfer, Paare.
- Das passt zur Hebelrechnung in [01](01_GRUNDLAGEN.md#wie-viel-ein-level-wert-ist). Der Wunsch „überlegene Gegner wirklich gefährlich“ ist für schwache Körperpläne ab Mitte F nicht erfüllt.
- Für den Magier ist der Oger gleichstufig sicher: Er hält Abstand, und der Oger ist langsam.

## Elite und Boss

b3_rank, ein Gegner gleichen Levels, Kit `single`, zwei Tränke:

| Gegner · Klasse | L5 normal | Elite | Boss | L12 normal | Elite | Boss | L18 normal | Elite | Boss |
|---|---|---|---|---|---|---|---|---|---|
| Goblin · Krieger | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 27/100 | 0/0 | 0/0 | 13/100 |
| Goblin · Magier | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 | 0/0 |
| Geist · Krieger | 0/0 | 0/0 | 83/100 | 0/0 | 50/57 | 93/100 | 0/0 | 40/57 | 37/100 |
| Geist · Magier | 0/0 | 0/0 | 3/3 | 0/0 | 0/0 | 97/100 | 0/0 | 0/0 | 93/100 |
| Bär · Krieger | 0/0 | 0/0 | 57/100 | 0/0 | 17/100 | 17/100 | 0/0 | 7/100 | 40/100 |
| Oger · Krieger | 0/0 | 80/100 | 97/100 | 17/100 | 57/100 | 100/100 | 40/100 | 20/100 | 100/100 |
| Oger · Magier | 0/0 | 80/80 | 47/100 | 0/0 | 90/100 | 100/100 | 0/0 | 67/100 | 100/100 |

Mit −3 Level ist eine Elite meist sicher. Ein Boss mit −3 bleibt bei Oger und Geist für Nahkämpfer gefährlich: Krieger L12 gegen den Oger-Boss 87/100, gegen den Geister-Boss 53/100.

**Gesichert:**
- Ein gleichstufiger Boss wiegt etwa wie zwei bis drei Normale: HP ×2,5, ATK ×1,3, also Faktor 3,25.
- Eine Elite wiegt etwa wie zwei Normale: HP ×1,75, ATK ×1,15, also Faktor 2,0.
- Damit entscheiden Eliten und Bosse heute. Der frühere Befund „0 % bei gleichstufigen Eliten/Bossen“ (Tactical Lab) gilt auf .314 nicht mehr.
- Der Körperplan bleibt der größere Hebel: Ein Goblin-Boss ist für den Magier sicher, ein normaler Oger ist es für den Krieger nicht.
- Elite und Boss werden hier nicht endbalanciert, weil die Signaturen noch kommen (KAMPF-04).

## Builds

b3_builds, gleiches Punktebudget, Kit `single`:

| Fall · Klasse | L12 offensiv | ausgewogen | defensiv | L18 offensiv | ausgewogen | defensiv |
|---|---|---|---|---|---|---|
| 1 Bandit · Krieger | 10/10 | 23/23 | 37/37 | 27/27 | 20/20 | 37/43 |
| 1 Bandit · Magier | 0/0 | 0/0 | 27/30 | 0/0 | 0/0 | 23/27 |
| 3 Goblins · Krieger | 100/100 | 57/100 | 90/100 | 100/100 | 27/100 | 93/100 |
| 3 Goblins · Schurke | 67/100 | 30/100 | 47/100 | 30/100 | 23/100 | 7/100 |
| 1 Oger · Krieger | 7/100 | 50/100 | 50/100 | 17/100 | 37/100 | 47/100 |
| 2 Geister · Magier | 100/100 | 90/93 | 3/100 | 100/100 | 63/97 | 0/100 |
| 2 Geister · Schurke | 100/100 | 23/100 | 27/100 | 97/100 | 3/100 | 13/100 |

**Gesichert:**
- Kein Build dominiert. Gegen Duelle trägt der offensive Build, gegen Überzahl keiner.
- WIL (defensiver Magier) halbiert die Todesrate gegen Geister nicht durch Sieg, sondern weil der Magier länger lebt und rechtzeitig flieht.
- Der Befund aus [ASL 06](../AVERETH_ADVENTURE_SIMULATION_LAB/06_PROGRESSION.md) („VIT entscheidet gegen Gruppen“) ist auf .314 in dieser Form nicht zu bestätigen. Gegen drei gleichstufige Goblins verliert jeder Build. VIT verschiebt nur, wie verloren wird.

**Plausibel:** Attribute sind situativ, nicht falsch gewichtet. Für ein Urteil „zu stark oder zu schwach“ fehlt ein Bereich, in dem ein Build einen Kampf gewinnt, den der andere verliert. Das gibt es nur an den Ganzzahlschwellen.

## Profile und Eröffnung

b3_profiles, L12, Kit `aoe`, ein Trank, 40 Wiederholungen. Eröffnung durch den PC (offen, kein Hinterhalt) und durch den Gegner ergeben **identische** Ergebnisse in allen 2 400 Paaren.

| Fall · Klasse | Anfänger | Draufgänger | natürlich | erfahren | vorsichtig |
|---|---|---|---|---|---|
| 3 Goblins · Krieger | 100/100 | 68/98 | 65/98 | 98/98 | 40/100 |
| 2 Geister · Magier | 100/100 | 100/100 | 20/100 | 20/100 | 0/100 |
| 2 Geister · Schurke | 100/100 | 0/0 | 0/0 | 0/0 | 0/0 |
| 1 Oger · Krieger | 100/100 | 98/100 | 45/100 | 45/100 | 12/100 |
| 1 Oger · Schurke | 100/100 | 48/100 | 35/100 | 35/100 | 8/100 |
| 1 Bandit · Schurke | 82/82 | 60/82 | 20/85 | 20/85 | 18/85 |

**Gesichert:**
- Taktische Qualität trennt (Anfänger gegen natürlich).
- Das Risikoprofil verschiebt Tod zu Flucht, nicht zu Sieg. Vorsicht rettet das Leben, aber keine verlorene Begegnung.
- „erfahren“ (bessere Vorschau, Verifikation) ist hier gleich „natürlich“. Die Vorschau liefert keine Information, die eine andere Aktion nahelegt.

## Teilverbrauchte Ressourcen

b3_chain, vier gleichstufige Kämpfe hintereinander, ein Trank, ohne Rast und mit der Rast des Profils.

Mit Rast schaffen alle Klassen jede Kette aus zwei Wölfen oder einem Geist. Zwei Goblins schafft nur der Magier sicher. Krieger und Schurke scheitern daran ab L12 in einem Teil der Läufe (Tod 10–57 %), weil schon der einzelne Kampf knapp ist.

Ohne Rast:

| Kette (4×) | Krieger L12 | Magier L12 | Schurke L12 |
|---|---|---|---|
| 2 Wölfe, Kit aoe | 0 % Tod, 4 Siege | 0 %, 4 | 0 %, 4 |
| 2 Goblins, Kit aoe | 67 %, 1,0 Siege | 87 %, 1,0 | 100 %, 1,0 |
| 1 Geist, Kit single | 50 %, 1,2 | 100 %, 2,5 | 20 %, 1,0 |

**Gesichert:**
- Ein gewinnbarer gleichstufiger Kampf kostet 30–45 % der HP. Der dritte Kampf ohne Rast ist tödlich.
- Bei allen Toten waren MP und STA reichlich übrig (Beispiel Magier: 212 von 292 MP). HP sind die einzige Engstelle.
- Ein Spieler, der rastet, ist in Ketten sicher. Wer nicht rastet, stirbt.

Das passt zu „F kurz und gefährlich“, wenn Rast eine echte Entscheidung ist (Zeit, Auftragsfenster).
