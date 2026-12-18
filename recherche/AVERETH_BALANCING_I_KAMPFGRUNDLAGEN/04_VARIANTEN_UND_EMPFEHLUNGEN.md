# 04 · Varianten, Empfehlungen und offene Entscheidungen

[Zurück zur Übersicht](README.md)

Alle Varianten sind Content-Patches im Arbeitsspeicher des Labors (`variants` in der Config). Sie sind gepaart mit dem Produkt auf denselben Seeds. **Keine davon ist eine Produktänderung.** Die Empfehlungen sind Vorschläge zur Entscheidung durch den Nutzer.

## Gepaarte Varianten (b5_variants)

Eine Reihe gleichstufiger Kämpfe gegen jede Variante:
- Goblins 1–3, Geister 1–2, Banditen 1–2, ein Oger
- L3, 6, 12, 16, Kit `aoe`, ein Trank
- 2 880 Paare je Variante

McNemar über Sieg gegen Nicht-Sieg:

| Variante | Sieg nur Produkt | Sieg nur Variante | p |
|---|---|---|---|
| NPC-Signatur ab L8 statt L5 | 0 | 57 | < 0,001 |
| Kreatur-ATK +0,20 je Level statt 0,22 | 0 | 52 | < 0,001 |
| Heiltrank F 45 statt 30 HP | 0 | 49 | < 0,001 |
| Grundangriff Krieger/Schurke 3 statt 5 STA | 0 | 0 | 1,0 |
| Streuung 0,8–1,2 in `rules.json` | 0 | 0 | 1,0 |

Die letzte Zeile ist kein Ergebnis, sondern ein Befund: Die Engine würfelt fest 0,90–1,10 (`src/rng.js:87`), der Content-Wert wirkt nur auf die Vorschau. Die Streuung wurde deshalb einmalig im Arbeitsspeicher geprüft ([02](02_KAMPFSZENARIEN.md#gruppengröße-und-klippen)).

Wirkung nach Fall, alle Klassen gepoolt (`Tod/Verlust` in %):

| Fall · Level | Produkt | Signatur L8 | Kreatur-ATK 0,20 | Trank 45 |
|---|---|---|---|---|
| 1 Bandit · L6 | 24/42 | 2/4 | 24/42 | 28/40 |
| 1 Bandit · L12 | 17/36 | 17/36 | 17/36 | 19/34 |
| 2 Banditen · L6 | 97/99 | 59/73 | 97/99 | 96/99 |
| 3 Goblins · L12 | 56/93 | 56/93 | 26/59 | 43/93 |
| 3 Goblins · L16 | 52/100 | 52/100 | 74/90 | 68/100 |
| 2 Geister · L3 | 0/33 | 0/33 | 0/33 | 31/33 |
| 2 Geister · L12 | 30/67 | 30/67 | 56/67 | 49/67 |
| 2 Geister · L16 | 32/87 | 32/87 | 69/87 | 72/87 |
| 1 Oger · L12 | 31/67 | 31/67 | 19/67 | 32/67 |

Nebenwirkungen in Laufbahnen (b6_risk_signature, 576 F→E-Läufe):
- Die Signatur ab L8 ändert weder die Rate dauerhafter Tode (Krieger 54 %, Magier 29 %, Schurke 31 %) noch die Banditentode.
- Laufbahntode durch Banditen sind Überlegenheit (Bandit L6 gegen PC L2) und Gruppen, nicht Signaturduelle.

**Gesichert:**
- **Signatur L8** wirkt genau dort, wo sie soll: Banditen L5–7 im Duell, Verlust 42 → 4 %. Nebenwirkungen gibt es keine. Für die Laufbahn ist sie bedeutungslos.
- **Kreatur-ATK 0,20** ist kein sauberer Hebel.
  - Sie bewegt einzelne Ganzzahlschwellen: drei Goblins auf L12 von 93 % auf 59 % Verlust.
  - Anderswo verwandelt sie Fluchten in Tode: Geister L16 von 32 % auf 69 % Tod bei gleichem Verlust. Weniger Schaden hält das Profil im Kampf, bis es zu spät ist.
  - Nicht empfohlen.
- **Trank 45** senkt den Verlust kaum und erhöht in verlorenen Kämpfen die Tode. Mehr Heilmenge allein ist nicht die Antwort. Das Problem ist die Hauptaktion.
- **Grundangriff 3 STA** hat keine Kampfwirkung. STA bindet nie.

## Empfehlungen

Geordnet nach Nutzen und Sicherheit. Jede ist ein Vorschlag mit erwarteter Wirkung, keine Entscheidung.

### E1 · Grundangriff billiger machen (U36-13), Gefühlsfrage ohne Balancerisiko
- **Vorschlag:** Grundangriff Krieger/Schurke 2–3 STA statt 5.
- **Grund:** In keiner Messung war STA die Engstelle. Die Variante 3 STA ändert 0 von 2 880 Kämpfen.
- **Erwartet:** Der Grundangriff wird neben Quick Slash und Razor Cut eine eigene Wahl, wie vom Nutzer gewünscht. Balancewirkung keine.
- **Status:** Gesichert. Kann allein nach Spielgefühl entschieden werden.

### E2 · Heiltrank relativ zur HP oder als Nebenaktion, nicht einfach mehr
- **Vorschlag**, zwei Wege, einer reicht:
  - (a) Heilmenge als Anteil der Max-HP, zum Beispiel F gewöhnlich 25–30 %, Qualität und Rang als Zuschlag.
  - (b) Trinken im Kampf als Nebenaktion bei gleicher Heilmenge.
- **Grund:**
  - Der F-Trank fällt von 35 % auf 12 % der HP.
  - Als Hauptaktion kostet er gegen Gruppen mehr Zug, als er heilt.
  - Mehr Heilmenge allein (45) erhöht in verlorenen Kämpfen die Tode.
- **Erwartet:**
  - (a) hält die Rolle des Tranks über ganz F stabil.
  - (b) macht ihn zu einem echten Tempo-Werkzeug. Das ist stärker, berührt aber den Kanon „eine Haupt- und eine Nebenaktion je Zug“.
- **Status:** Plausibel, nicht gemessen. Beides sind Regeländerungen und brauchen eine Engine-Version. (b) ist eine Designentscheidung.

### E3 · Straßenbanditen nach Route statt festem Band 1–6
- **Vorschlag:** Auf Land `other` (Fernwege) ein `encounter_levels` je Route oder Region, zum Beispiel nach den Gebieten an beiden Enden. Keine Skalierung am PC.
- **Grund:** Alle 32 ersten Tode auf der Straße fielen durch Banditen, fast alle bei PC-Level 1–5. Das Band 1–6 ist für L1–4 überlegen und für L9 und mehr belanglos. Das widerspricht keinem Kanon, ist aber keine bewusste Gestaltung, sondern Vorlagenverhalten.
- **Erwartet:** Frühe Straßentode sinken deutlich. Straßen bleiben gefährlich, wo die Route es ist.
- **Status:** Plausibel, nicht als Variante gemessen. Die PULSE-Gebietsdaten sind keine einfache Laborvariante. Gehört in die PULSE- bzw. Weltpflege.

### E4 · NPC-Signatur ab L8 oder ab Rang E, alternativ die Signatur sichtbar machen
- **Vorschlag:** `npc_signature_level` 5 → 8, oder die Signatur erst für erfahrene Personen. Alternativ die Signatur in Vorschau und Gefahreneinschätzung offenlegen.
- **Grund:** Die Signatur macht jeden trainierten Menschen ab L5 im Duell stärker als einen gleichstufigen PC ohne Weiterentwicklung. Das Labor-PC hat keine Evolution. Ein echter PC auf L5–8 hat vermutlich auch noch keine.
- **Erwartet:** Duelle gegen gleichstufige Menschen L5–7 werden gewinnbar (Verlust 42 → 4 %). Keine Wirkung auf Laufbahnen, keine auf L8 und höher.
- **Status:** Gesichert gemessen, Nutzen klein. Eine Designfrage (siehe O2). Nicht dringlich.

### E5 · Krieger: Reichweite statt Werte
- **Vorschlag:** Keine MDEF-Erhöhung für den Krieger, keine Abschwächung der Geister. Stattdessen:
  - (a) Charge als empfohlene Starterwahl sichtbar machen, Hinweis im Klassentext. Oder
  - (b) in der Fähigkeitsforschung jedem Nahkampfpool ein Werkzeug gegen Fernkämpfer geben. Der Krieger hat es mit Charge, der Schurke mit Long Lunge.
- **Grund:** Ein Geist mit +5 bringt Cleave+Guard 100 % Verlust, Heavy Slash+Charge 5–8 %. Physischer Geisterschaden ändert wenig.
- **Erwartet:** Weniger Krieger-Tode auf dem Weg nach E, ohne die Identität der Geister zu ändern.
- **Status:** Gesichert für Charge gegen einzelne Geister. Für die Laufbahn plausibel: Kriegertode durch Geister sind 22 von 95 Begegnungen, alle bei Überlegenheit.

### E6 · Den Levelabstand bewusst entscheiden, nicht beiläufig drehen
- **Befund:** Durch lineare Skalierung trägt ein Level ab Mitte F wenig: +6 auf L12 entspricht Faktor 1,9, ein zweiter Gegner Faktor 3.
- **Vorschlag:** Erst die Designfrage O1 klären. Nicht ATK- oder HP-Koeffizienten verschieben, denn der Test mit ATK 0,20 war unsauber.
- **Mögliche Wege**, für Balancing II:
  - Geometrische statt linearer Kreatur-Skalierung, mit gleicher Steigung für PCs. Das braucht eine Engine-Version.
  - Bewusst Körperplan und Gruppe als Hauptachse der Gefahr ab Mitte F akzeptieren und die Welt danach bestücken.
- **Status:** Offen.

### E7 · Klippen lesbar machen statt glätten
- **Vorschlag:** Die Streuung nicht erhöhen, weil das gemessen schadet. Stattdessen:
  - (a) die vorhandene Schadensspanne der Vorschau und die sichtbare Gegnerzahl zur Risikoeinschätzung nutzen. Eine Anzeige „Treffer bis zum Fall“ gibt es heute nicht; sie wäre ein Kandidat für die Gefahrenanzeige, die laut Kanon getrennt entschieden wird.
  - (b) Werkzeuge gegen Gruppen in der Fähigkeitsforschung stärken: Guard wirkt, wird aber kaum gewählt
- **Status:** Gesichert, dass Streuung nicht hilft. Die Wirkung von Guard-Rhythmen ist Hypothese.

### E8 · Pflegebefund: eine Quelle für die Streuung
- **Vorschlag:** `src/rng.js` liest `rules.json` `damage.variance_min/max`, oder die Content-Felder werden als reine Anzeige markiert.
- **Grund:** Heute würde eine Content-Änderung Vorschau und Wurf entkoppeln.
- **Status:** Gesichert. Klein, kein Balancepunkt.

### Was bleiben sollte
- **Kreatur-Skalierung und Anker-Werte** (Wolf, Goblin, Geist, Oger): Die Gefahren sind nach Körperplan sinnvoll geordnet, und gleichstufige Einzelgegner sind sicher.
- **Elite/Boss-Multiplikatoren:** Sie wirken auf .314 spürbar (Elite ≈ 2, Boss ≈ 3 Normale) und warten auf die Signaturen.
- **Builds und Attribute:** Kein Build dominiert. Attribute sind situativ.
- **Kein First Strike ohne Hinterhalt:** In 2 400 Paaren identisch.
- **Gegnerinitiative:** Sie ist Teil der Identität (Bandit, Schurke schnell, Oger langsam).

## Offene Designentscheidungen

- **O1 Levelabstand.** Soll ein überlegener Gegner auch ab Mitte F wesentlich gefährlicher sein? Wenn ja, braucht die Skalierung eine andere Form. Wenn nein, sind Gegnerzahl und Körperplan die Gefahrenachse, und die Welt sollte so bestückt sein.
- **O2 Menschen gegen Kreaturen.**
  - Heute ist ein gleichstufiger Mensch im Duell gefährlicher als fast jedes Tier: Signatur, Initiative, Ausweichen.
  - Der Nutzer hatte gewünscht, Rudel und rücksichtslose Monster dürften gefährlicher sein als kluge Gegner.
  - Soll die Signatur bleiben, später kommen oder sichtbar werden?
- **O3 Trank als Hauptaktion.** Soll Trinken im Kampf eine Hauptaktion bleiben (Tempo-Kosten) oder Nebenaktion werden?
- **O4 Klassenabstand auf dem Weg nach E.** Der Krieger stirbt mit dauerhaftem Tod etwa doppelt so oft wie Magier und Schurke. Ist das hinnehmbar (Nahkampf ist riskanter), oder soll das Kit den Unterschied verkleinern (E5)?
- **O5 F früh.** Die Nahkampfklassen sind auf L1–4 sehr sicher: Starterrüstung 64 % gegen Goblins. Soll F früh durch Gegnerzahl und Körperplan schärfer werden, ohne die Starterwerte zu senken? Der Nutzer will ausdrücklich E nicht abschwächen (U35-02).

## Hinweise für die Fähigkeits- und Zustandsforschung

1. **Tempo ist die stärkste Währung.**
   - Eine Aktion, die Annäherung und Angriff verbindet (Charge), wiegt gegen Fernkämpfer mehr als jeder Wert.
   - Jede neue Fähigkeit mit Bewegung, Reichweite oder einer Nebenaktion verändert das Balancing stärker als Zahlen.
2. **Ganzzahlschwellen dominieren.**
   - Schaden über Zeit (Blutung, Gift, Brand) wirkt als Bruchteil eines Treffers und verschiebt Schwellen. Er kann Klippen glätten, ohne die Streuung zu erhöhen.
   - Hypothese, zu messen, sobald Zustände existieren.
3. **Werkzeuge gegen Gruppen.** Fläche ist die Antwort auf Rudel (Wölfe 0 % bei jeder Zahl). Zustände, die Gegner aus der Rechnung nehmen (Hemmung, Furcht), wirken nach Lanchester quadratisch.
4. **Verteidigung braucht einen Rhythmus.** Guard senkt den Gruppenschaden auf ein Drittel, wird aber nicht gewählt. Eine Verteidigungsaktion, die sich mit Angriff kombiniert (Nachhieb-DEF wie Guarded Cut), wird eher genutzt.
5. **Heilung und Regeneration** (geplant für E): Solange Heilung die Hauptaktion kostet, verlängert sie verlorene Kämpfe. Regeneration ohne Aktionskosten verhält sich anders als ein Trank. Beides getrennt messen.
6. **NPC-Signaturen sind ein Vorbild für Eliten.** Die Bandit-Signatur zeigt, wie stark eine einzige Technik der Komplexität 2 wirkt. Auf L12 sind es 73 gegen 44 Rohschaden beim eigenen Grundangriff, also etwa Faktor 1,7. Signaturen für Eliten und Bosse (KAMPF-04) sollten mit diesem Maß geplant werden.

## Reproduktion

Laborbranch `experiment/adventure-simulation-lab`, Stand `9ab0afba`:

```bash
cd avereth-engine
node tools/sim/balance1/curves.mjs --threat
node tools/sim/cli.mjs run tools/sim/configs/balancing1/b1_core.json --workers auto --out out/b1_core
```

| Config | Inhalt | Läufe |
|---|---|---|
| `b1_core.json` | Kernmatrix, Klassen × Level × Zahl × Gegner | 5 760 Kämpfe |
| `b2_bandit.json` | Kit, Eröffnung, Zahl, Variante ohne Signatur | 7 680 |
| `b2_spirit.json` | Kit, Startband, Zahl, Varianten physisch und ENGAGED | 8 640 |
| `b3_groups.json` | 1–5 Goblins, Skelette, Wölfe, Kit, Tränke 0/2 | 16 200 |
| `b3_gap.json` | Abstand −4 bis +6, 1–2 Gegner | 12 960 |
| `b3_rank.json` | normal, Elite, Boss, Abstand 0 und −3 | 6 480 |
| `b3_builds.json` | offensiv, ausgewogen, defensiv | 3 240 |
| `b3_profiles.json` | fünf Profile, Eröffnung PC oder Gegner | 4 800 |
| `b3_chain.json` | vier Kämpfe in Folge, ohne Rast und mit Rast | 3 240 Ketten |
| `b4_risk.json` | F→E-Laufbahnen, drei Strategien, Rücksprung und dauerhafter Tod | 288 Laufbahnen |
| `b5_variants.json` | fünf gepaarte Content-Varianten | 17 280 |
| `b6_risk_signature.json` | Laufbahn-Nebenwirkung der Signatur-Variante | 576 Laufbahnen |
| `b7_warrior_kits.json` | sechs Starter-Kits des Kriegers gegen Überlegenheit | 12 960 |

Der Streuungsversuch (einmalig, Ersatz von `Dice.prototype.variance` im Arbeitsspeicher, 80 Seeds je Zelle) ist bewusst nicht ins Werkzeug übernommen. Ein Laborparameter dafür wäre eine Regeländerung im Labor, die die Leitlinie ausschließt.

**Prüfstatus:**
- Alle Reihen liefen ohne Fehlerzeilen.
- Nach dem Merge der Oberflächen-Commits von Codex (`37aede81`) ergab b2_bandit dieselben 7 680 Ergebnisse.
- Keine Tests der Produktsuite, keine kostenpflichtigen Aufrufe.

---

## GPT-Gegenreview · 18.12.2026

**Prüfstatus:** Balancing I als Ursachenforschung gelungen; gezielte Korrekturen am Labor und vergleichende Runde II empfohlen. Kein GO für Produktbalance, Produktintegration oder persönliche Installation. Prüfgrundlage: fünf Berichte im Ordner, main `2ab3d7238af7b23a7594285447bebd3bddec3b4b`, A0 .314 `10653b2d6259a4f5f8efd0e5dc161f60a11a3115`, Labor `9ab0afba8d1c1b0e7464f607380cd9812d8edc69`. Die HEADs wurden live geprüft. Eigenständige statische Code-/Konfigurationsprüfung; keine neuen Simulationsläufe. Die ursprünglichen Ergebnisdateien der Reihen waren nicht im geprüften Git-Baum verfügbar; die Ergebniszahlen sind daher Claudes Bericht entnommen und nicht unabhängig aus Rohdaten nachgerechnet.

### 1. Bewertung und bestätigte Richtung

- Der Erkenntnisgewinn ist hoch: Gegnerzahl, Körperplan, Reichweite, Aktionsökonomie und diskrete Trefferzahlen erklären viele bisherige Auffälligkeiten wesentlich besser als pauschale Wertänderungen.
- Die analytische Schrumpfung relativer Levelabstände bei linearer Skalierung ist nachvollziehbar. Der verwendete Bedrohungsindex ist ein vereinfachtes Fokusfeuer-Modell, keine gemessene Siegquote. Die Bedeutung höherer Level sollte auch bei späteren Rängen erhalten bleiben; daraus folgt noch keine Entscheidung für global exponentielle Skalierung.
- Die gemeldeten Vergleiche zu Banditen-Signaturen und Charge sind besonders wertvoll: Charge gegen einen überlegenen Geist erklärt einen großen Teil des Warrior-Problems, ohne pauschale MDEF-Buffs oder Geister-Nerfs zu benötigen. Reichweite ist damit ein wichtiger, nicht notwendig der einzige Hebel.
- Die abnehmende relative Heilmenge des F-Tranks und seine Kosten als Hauptaktion sind reale Mechaniken. Dass mehr Heilmenge unter der alten Taktik öfter im Tod statt in Flucht landet, ist zunächst ein Policy-Befund, kein Beweis gegen Heiltränke.
- Frühes F ist insbesondere in gewöhnlichen Begegnungen sehr leicht, während einzelne Straßen- und Gruppenbegegnungen abrupt gefährlich sind. Ziel bleibt ein kurzer F-Rang mit verständlichen Risiken; nicht jede Begegnung muss knapp sein. Der Nutzer will keine pauschale Abschwächung von E und keine zusätzliche Dungeonwarnung.
- Die Messung Elite/Boss mit heutigen Multiplikatoren dient als Ausgangspunkt; endgültige Balance erst nach unterschiedlichen Angriffen und Signaturen. Rudel dürfen gefährlich sein; intelligente Gegner sollen sich durch sinnvolle Taktik statt nur durch höhere Werte oder verlustloses Kämpfen unterscheiden.

### 2. Konkrete Befunde

| ID | Priorität | Befund | Korrektur / Kontrollbeleg |
|---|---|---|---|
| BAL-I-01 | Hoch | `tools/sim/tactics/policies.mjs`: `bestSingle` und `areaAct` deklarieren auch bei Fernkampfangriffen `move: 'closer'`. `src/combat.js` setzt ausdrücklich erklärte Annäherungen auch bei bereits erreichbaren Angriffen um. Aussagen, der simulierte Mage halte Abstand oder kite Oger, sind daher nicht ausreichend belegt. | Reichweiten- und zugbewusste Auswahl: nur nötige Annäherung, zulässiges Abstandhalten/Rückzug, Angriff aus sinnvoller Distanz. An wenigen Traces die tatsächlich gebuchten Aktionen und Distanzen bestätigen; altes Profil als historischen Vergleich behalten. |
| BAL-I-02 | Hoch | `turn_aware` existiert bereits in `policies.mjs` und `profile_overrides`, ist aber in den Balancing-I-Konfigurationen nicht aktiviert. Die alte Heuristik betrachtet vorhandene HP-Tränke als Fluchthindernis, auch wenn sie keinen zusätzlichen Aktionszug erkaufen. Guard und allgemeine Utility sind nur eingeschränkt bewertet; `erfahren` prüft hauptsächlich ausgewählte defensive Entscheidungen. | Vorhandene bessere Variante nutzen und gezielt ergänzen, nicht komplett neu schreiben. Sinnvolle sichere Kills, Legalität/Reichweite, erwarteter eingehender Schaden, Nutzen von Heilung/Utility und Flucht abbilden. Nicht mit zukünftigem RNG oder verborgenen Informationen betrügen. Vergleich alte/neue Policy auf unverändertem Produkt, danach alle Designvarianten gegen dieselbe korrigierte Policy. |
| BAL-I-03 | Hoch | `adventure/loop.mjs` schreibt `row.pc_level` nach dem Job; `adventure/tasks.mjs` exportiert ihn im contract_log. Bei Erfolgen kann der PC bereits Level gewonnen haben, bei Toden weniger oft. Fensterabstand zur Auftragswahl vermischt Ergebnis und Ausgangslage. | PC-Level bei Annahme bzw. beim Beginn des Versuchs getrennt speichern, bei Wiederaufnahme unterscheiden. Auftragsrisiko danach neu gruppieren. Encounter-Level bei Kampfbeginn wie bisher nutzen. Keine rückwirkenden Schätzungen. |
| BAL-I-04 | Mittel | b4/b6 simulieren standardmäßig nur Jagdaufträge, mit Laborbrett als Ersatz; anhand der §03-Tabelle rund 30 % der dort kategorisierten Versuche aus dem Ersatzbrett. Reisehalt kämpft jede Gefahr aus. Die Werte sind keine natürliche persönliche Laufbahn und keine allgemeine Aussage über das gesamte Questangebot. | Produktaufträge/Ersatzbrett getrennt auswerten, angebotene und gewählte Fenster unterscheiden, kleine Probe mit vorhandenen Fang-/Vertreibfamilien soweit sinnvoll. PULSE-Gruppenwahl aus echter Engine unverändert respektieren; erzwungene Kämpfe als Stressannahme ausweisen und keine neuen komplexen Storymodelle erfinden. |
| BAL-I-05 | Mittel | `core/character.mjs` STYLES verändert mehrere Gewichte gleichzeitig; b3_builds betrachtet wenige, oft bereits verlorene Szenarien. Kein dominanter Build beweist nicht, dass PER, STR oder WIL einen sinnvollen Grenznutzen haben. | Wenige gepaarte, budgetgleiche marginale Attributverschiebungen (insbesondere STR/PER/WIL sowie AGI/INT/VIT als Vergleich), in Grenz- und einfachen Fällen. Schaden, Initiative, Ressourcen und Überleben getrennt messen. Kein allgemeiner Stat-Umbau in Runde II. |
| BAL-I-06 | Mittel | Synthetische E-Kampfmatrix nutzt überwiegend Starterkit/Startergear ohne Evolution; die echte Abenteuerschleife hat dagegen `develop`/Käufe. Aussagen über E gelten deshalb nur für die gewählte unentwickelte Baseline. | Wenige Kontrollen mit tatsächlich erreichbaren E-Klassenentwicklungen, normal genutzten Fähigkeiten/Proficiency und realistischer F/E-Ausrüstung. Eins-zu-eins Vergleiche nur bei identischem Ausgangszustand. |
| BAL-I-07 | Mittel | Originalergebnisse b1–b7 sind im geprüften Git-Baum nicht enthalten. Die Reproduktionsconfigs sind vorhanden, aber aggregierte Tabellen, Paarzählung, Sonderproben und Nenner sind nicht unabhängig nachrechenbar. | Vorhandene Rohdaten sichern, soweit noch vorhanden; nichts nachträglich erfinden. Runde II: je Reihe Config, effektive Cases, Metadaten/Produkt- und Toolstand, Ergebniszeilen, Summary, Perf, klare Nenner und Prüfsummen; benötigte Rohdaten in zugänglichen, angemessen gesplitteten Dateien oder explizit übergebenem ZIP, nicht riesige Binärdateien in main. |

**Präzisierungen:** Null Verluste bei 30–40 Seeds sind kein Nachweis genereller Sicherheit; Road-Tabellen mit 372 und 411 Begegnungen sowie Ersttoden nach Reload/Permanent-End und Mehrfachzählungen transparent abgrenzen. Ein Verzicht auf STA-Engpässe in diesen Fällen beweist nicht, dass Ressourcen in längeren Kämpfen unwichtig sind. Auch die globale NPC-Signatur-Variante betrifft mehr als Banditen; die kleine Laufbahnprobe ist kein Nachweis allgemeiner Nebenwirkungsfreiheit. Die breitere Schadensstreuung war kein überzeugender Hebel; Vorschau und tatsächlicher Wurf sollen dieselbe Regelquelle haben.

Codebelege am Messstand: [Spieler-Policy](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9ab0afba8d1c1b0e7464f607380cd9812d8edc69/avereth-engine/tools/sim/tactics/policies.mjs), [Kampf und Bewegung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9ab0afba8d1c1b0e7464f607380cd9812d8edc69/avereth-engine/src/combat.js), [Abenteuerschleife](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/9ab0afba8d1c1b0e7464f607380cd9812d8edc69/avereth-engine/tools/sim/adventure/loop.mjs), [Messkonfigurationen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9ab0afba8d1c1b0e7464f607380cd9812d8edc69/avereth-engine/tools/sim/configs/balancing1).

### 3. Empfehlungen für die experimentelle Runde II

1. Basic Attack bei Warrior/Rogue: 3 STA statt 5 als kleine Variante (kein neuer Schadensbuff).
2. Heiltrank: normale Heilmenge als Nebenaktion, einmal im eigenen Zug und im vorhandenen Nebenaktionsbudget; alternativ relative Heilung (z. B. 25–30 % Max-HP eines gewöhnlichen F-Tranks, Qualität/Rang berücksichtigt) bei bisheriger Hauptaktion. Erst einzeln vergleichen; nicht beide automatisch kumulieren.
3. Levelabstand: eine oder wenige maßvolle alternative Skalierungskurven, die stärkere Gegner auch bei spätem F/E spürbar machen. Gleichstufige Schwierigkeit, sehr schwache Gegner, Rangübergang und Ausblick C beachten. Keine Skalierung am einzelnen PC, keine vorschnelle Umstellung aller Weltwerte.
4. Signaturen: nicht pauschal abschaffen. Kontrolle normal ausgebildete Person vs. gewöhnlicher unerfahrener Bandit; gegebenenfalls spätere Signatur oder klar erkennbare erfahrene Gegnertypen. Straßenbanditen an Region/Route und etablierte Begegnungsfenster statt an den PC binden. Keine doppelte PULSE-Auswahl.
5. Warrior: bereits existierende Annäherungs-/Angriffsfähigkeiten und nützliche Guard-Entscheidungen gegen Fernkämpfer und Gruppen erproben, nicht sofort mehr MDEF oder mehr Rohschaden.
6. Frühes F: leichte Einzelgegner als Einstieg erhalten, gezielte Körperpläne, Gruppengrößen und sinnvolle Positionierung als Herausforderung prüfen. Keine pauschale Erhöhung aller Gegnerwerte. Eliten/Bosse und neue Zustände in dieser Runde als Abgrenzung beibehalten, nicht vorzeitig endbalancieren.
7. Breite und Reichweiten der Schadensvarianz zunächst unverändert; gemeinsame technische Regelquelle für Vorschau und Wurf prüfen. Keine neue Treffer- oder kritische Trefferchance.

### 4. Nutzerauftrag für die nächste Runde (18.12.2026)

Der Nutzer beauftragt Korrektur und anschließend direkt Balancing II auf dem gemeinsamen Simulationsbranch: dieselben relevanten Kampf- und Laufbahnthemen wie Runde I mit korrigiertem technischen Verbund und den oben empfohlenen kleinen Designvarianten erneut vergleichend untersuchen, um die Veränderung durch kleine Anpassungen quantitativ sichtbar zu machen. **Dies ist die Freigabe zur experimentellen Messung, nicht zur Integration oder endgültigen Designfestlegung.** Runde III soll kritische Treffer separat untersuchen; Trefferchance und neue Zustände ebenfalls nicht beiläufig in Runde II einführen.

Methodik: korrigierte unveränderte Produktbaseline (A0 .314), alte Policy als kleine Brückenprobe, einzelne Designhebel gegen die korrigierte Baseline mit gepaarten Seeds und identischem Setup, anschließend eine begrenzte kombinierte Variante aussichtsreicher Hebel. Gleiche Themen und vergleichbare Zellen wie I, aber keine blinde Wiederholung aller bereits vorliegenden Reihen; aussagekräftige Grenzfälle gezielt wiederholen. Laufbahn-/Gruppen-/Ressourcen- und Risikometriken getrennt ausweisen, realistische E-Proben ergänzen. Laborseitige Regelversuche müssen über den tatsächlichen Engine-Mechanikpfad laufen, nicht durch nachträgliche Ergebniskorrekturen oder eine parallele Formel-Engine; notwendige kleine Regeländerungen ausschließlich im Labor mit klar schaltbarer Referenz. Bestehende gemeinsame Simulationsengine, PULSE-Anbindung und localhost-Oberfläche erhalten. Keine kostenpflichtigen Modellaufrufe und keine A0-Änderung.
