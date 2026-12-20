# GD1 · Linse „kampf“ – Kampf und Taktik aus Sicht eines Game Designers

Stand: Produkt A0 .324 (`c3c9b121`, Engine `4.3.0-c.6.6.324`), nur gelesen. Planungsdokumente des Hauptzweigs aus `main-docs/`. Alle Proben liefen offline mit der echten Kampfengine (`runCombat`) über den Simulator `tools/sim/combat.mjs` und ein eigenes Proben-Geschirr unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/kampf/`. Keine Produktänderung, keine Modellaufrufe.

**Kurzurteil.** Der Kampf von Avereth ist technisch sauber, gut vorhersagbar und gut erklärbar. Als Spiel ist er derzeit vor allem eine **Rechnung**: Ob man gewinnt, steht in 84–92 % aller gemessenen Konstellationen schon vor dem ersten Zug fest. Innerhalb des Kampfes gibt es eine **gelöste Rotation**: der stärkste Angriff, dazu Guard bzw. Sidestep als Nebenaktion. Gegner haben keine eigenen Verben. Die echten Entscheidungen fallen **vor** dem Kampf: ob man kämpft, wie man ihn eröffnet, aus welcher Distanz und mit welchem Kit. Dort liegt auch der größte Hebel. Der zweitgrößte Hebel sind Gegner, die etwas *tun*, worauf der Spieler antworten kann.

---

## 1 Wie es wirklich funktioniert

### 1.1 Ein Zug

- **Aktionsökonomie.** Pro Zug gibt es eine Haupt- und eine Nebenaktion in frei gewählter Reihenfolge (Kanon §5, seit .208; `src/combat.js:1768` `combatSlot`).
  - Nebenaktion: Bandschritt, Sidestep (`combat.js:1761`, −25 % Schaden auf Distanz bis zum eigenen nächsten Zug), Guard (`field_techniques.js:46`, seit .315 Nebenaktion, 8 STA), reine Ausweichschritte (Evasive Step, Quickstep, Blink), Heiltrank aus dem Gürtel (.315), Waffenwechsel und Köcher nachfüllen (.316/.318).
  - Ganzer Zug: Flucht, Sprint (zwei Bänder), bewusstes Warten.
  - Hauptaktion: jeder Angriff, alle übrigen Skills. Dazu zählen auch Feint, Focus Aim, Bell Catch, Deflect, Arcane Ward und Brace.
- **Treffer.** Kein Trefferwurf (Combat V3, `combat.js:5–8`).
  - Schaden = max(Raw − DEF, 10 % von Raw) × Streuung 0,90–1,10 (`combat.js:489–492`, `src/rng.js:86–91`).
  - Danach Krit, Deckung −25 %, Reduktionen, Resistenz und Levelabstand ±2 % je Level, höchstens ±12 % (`fe_combat.js:81`, `rules.fe.combat.gap=2`).
- **Krit (seit .315).** Nur qualifizierte Einzelangriffe können kritisch treffen.
  - Die Tabelle steht in `fe_combat.js:3–12`, z. B. Twin Fang 18 % ×1,5 und Heavy Slash 6 % ×2,1. Obergrenzen: 35 % Chance und ×2,4.
  - Gemessen mit der Politik `smart` gibt es Krits praktisch nur beim Dolch (0,73 je Kampf) und beim Stab (0,35). Schild, Langschwert und Bogen kommen auf 0,00.
- **Hinterhalt.** Nur gegen ein gebuchtes `unaware`-Ziel. Dann gibt es eine Eröffnungsaktion vor der Initiative, jeder Schlag ×1,5 (`combat.js:202ff`, `2060ff`). Ein offener Angriff dagegen folgt der normalen Initiative (kein First Strike, ENT-116).
- **Geometrie.** Es gibt eine gemeinsame Linie mit den Abständen ENGAGED/SHORT/MEDIUM/LONG (0/1/2/≥3 Schritte, ENT-463/464). Fernkampf, Nahkampf, ein Zusatzband (Charge, Storm Step, Lunge) und Flächen auf einem Band.
  - Keine Gelegenheitsangriffe, kein Abfangen, keine Flanken (S3, ENT-371).
- **Flucht.**
  - Ist niemand ENGAGED, gelingt sie automatisch.
  - Sonst würfelt man einmal: 50 + 5 × (eigene Initiative − schnellster Halter) − 10 je weiterem Halter, begrenzt auf 15–85 (`combat.js:1676`).
  - Ein gescheiterter Versuch kostet den Zug.
- **Ressourcen im Kampf.** Keine Regeneration. Rast regeneriert je Stunde 10 % HP, 15 % MP und 50 % STA (`rules.recovery`). Der Grundangriff kostet 0 STA (`rules.fe.combat.basicCost=0`).
- **XP.** Je Kill 12 × Level × 5 × Rangabstand × Typ. Bis zum nächsten Level braucht man 100 × Level.
  - Ein gleichstufiger Wolf ist also etwa 60 % eines Levels wert.
  - Ein Gegner, der kapituliert, gibt 0 XP. Wird er danach getötet, gibt er die volle XP (`combat.js:574–597`, `afterSurrender`).

### 1.2 Gegner

- **19 Körperplan-Anker** (`content/monsters.json`).
  - 17 davon sind Nahkämpfer mit einem physischen Angriff auf ENGAGED, 2 greifen magisch auf MEDIUM an (Spirit, Goblin Shaman).
  - Jeder hat genau einen Angriff und keine Fähigkeiten.
  - Die Werteprofile ähneln sich stark. Keiler 41/11/2/0/7 und Goblin 45/11/1/1/8 sind praktisch derselbe Gegner, ebenso Skelett 30/10/2/0/8 und Arthropode 24/8/2/0/8.
- **Elite und Boss** sind reine Multiplikatoren: HP ×1,75/×2,5, ATK ×1,15/×1,3. Dazu kommt seit .315 eine kleine Kritchance (Elite unverwundet 8 %, Boss ab halber HP 11 %, `fe_combat.js:29–34`).
  - Der Text „Elite may gain one Trait, Boss several mechanics“ (`elite_boss_text`) wird von keinem Code ausgeführt (TSL 04 §1).
- **Verhalten auf dem Planerpfad** (`combat.js:1248–1256`): in Reichweite angreifen, sonst heranrücken oder heransprinten. Eine Person, die aus der Ferne beschossen wird, geht einmal in Deckung.
  - Temperamente aus dem Inhalt (skittish/aggressive/defensive) werden auf dem Planerpfad ignoriert (`combat.js:1204`, `temper = ctx.c ? null : …`).
  - Flucht und Kapitulation entstehen nur aus einer **erzählten Absicht**. Im mechanischen Kampfmodus kämpft also jedes Reh bis zum Tod.
- **Personen-NPCs** haben `npcTactic`: Schutz passend zur Schadensart, Finte, Selbstheilung, höchstens 3-mal je Kampf (`combat.js:1531–1594`). Dazu eine Signatur ab Level 5 (Balancing I).

### 1.3 Zustände

Die Engine kennt 12 Effektarten (`src/skills.js:23–38`). Alle wirken auf den Anwender selbst oder als Zusatz an seinem Angriff, z. B. temp_def, barrier, next_attack_buff, reposition, area oder heal.
- Es gibt **keinen einzigen Effekt, der ein Ziel belastet**: kein Gift, keine Blutung, kein Taumeln, keine Markierung.
- Eine Resistenz gibt es nur über Passive.

---

## 2 Entscheidungen des Spielers – echt oder nur Schein

**Gemessen** (P1, 54 000 Kämpfe, 6 Kits × 5 Level × 12 Gegnerlagen × 5 Politiken × 30 Seeds):
- 88 % aller Zellen haben 0 % oder 100 % Siege.
- Die Kampfdauer liegt im Mittel bei 4,7–5,0 Runden, mit einer Standardabweichung von nur **0,20–0,22 Runden**. Die Standardabweichung des HP-Verlusts beträgt 2,9–4,3 Prozentpunkte.

Der Würfel entscheidet also fast nie. Es entscheiden Zahl, Kit und Lage.

### Echte Entscheidungen (sie ändern das Ergebnis)

| Entscheidung | Beleg |
|---|---|
| **Kämpfen oder nicht** (vorher fliehen ist gratis) | Flucht vor dem Kontakt gelingt automatisch (`pcFlee`). P2: In 12 von 54 analysierten Zügen verliert jede Option außer Flucht. Späte Flucht ist die schlechteste Wahl (TSL README Nr. 3). |
| **Eröffnung: Hinterhalt oder offener Kampf** | P5: Bogen L10 gegen Bär-Elite 0 % → 100 % Sieg. Magier L10 gegen 3 Skelette auf ENGAGED 0 % → 100 %. Langschwert gegen 2 Keiler: HP-Verlust 86 % → 48 %. Stab gegen Oger 78 % → 100 %. **Der stärkste einzelne Hebel im Spiel.** |
| **Startabstand / Kit gegen Reichweite** | P5: Magier gegen 3 Skelette auf ENGAGED 0 %, auf MEDIUM 100 %. Dolch L10 gegen 2 Goblins auf ENGAGED 85 %, auf MEDIUM 0 %, weil die Annäherung einen Zug kostet. |
| **Kit bei der Erschaffung** | P1, Siegquote mit `smart` auf L10: Schild 83 %, Langschwert 79 %, Runenbuch 66 %, Stab 62 %, Bogen 60 %, Dolch 34 %. |
| **Fläche oder Einzelziel, Zielreihenfolge in Gruppen** | `smart` (Fläche ab 2 Zielen, Fokus auf das schwächste Ziel, Guard) gewinnt 69,4 % gegen 56,5 % bei „stärkster Skill“. |
| **Trank als Nebenaktion** | Balancing III §4: stärkster Trankhebel. |

### Scheinentscheidungen (gelöst oder tot)

| Option | Befund |
|---|---|
| **Guard als Nebenaktion** | P7, gepaarte Seeds: in 2 070 Kämpfen besser, in **0** schlechter, 810 gleich (gleich gegen Magie oder in trivialen Kämpfen). Eine **Pflichtsteuer**, kein Abwägen. |
| **Sidestep als Nebenaktion** (Fernduell) | P8: 408 besser, **0** schlechter, 132 gleich. Die zweite Steuer. |
| **Defensive Hauptaktionen** (Deflect, Ward, Brace, Bell Catch im Wechsel) | Die Politik `defensive` gewinnt **weniger** als `skill` (52,6 % gegen 56,5 %). Schild L5 gegen 3 Goblins: 0 % statt 83 %. |
| **Feint / Focus Aim** (Hauptaktion +35 %) | Lohnt erst, wenn die DEF des Ziels mindestens 65 % des eigenen Rohschadens erreicht. Das ist dieselbe Schwelle, nach der `npcTactic` entscheidet (`combat.js:1585–1592`). Gegen fast alle Anker ist der Skill damit eine Falle. |
| **Ressourcen sparen** | Die Politik `resource` ist in **allen** 360 Gruppen identisch mit `skill`. Nach einem Kampf bleiben im Mittel 71–83 % STA, ein Magier hat 51–96 % MP übrig. |
| **Welcher Angriff?** | P2, Rollouts für jede legale Phase: im Schnitt 12,3 unterscheidbare legale Optionen je Zug, aber 3,8 davon gleichwertig mit der besten. Die Heuristik „stärkster Angriff + Guard“ liegt in 37 von 54 Zügen auf dem besten Wert. Schild L5 gegen 3 Goblins: der beste Wert ist in **jedem** Zug exakt gleich (0,805). Der Kampf ist ab Zug 1 gelöst. |

**Folge für echte Spieler.** Die Historie zeigt: Reale Spieler greifen zu 85 % an und nutzen Tränke und Defensivskills fast nie (TSL README Nr. 6). In 54 protokollierten Kämpfen mit bekanntem Arcane Ward wurde der Ward kein einziges Mal eingesetzt (Klassenforschung README). Die Sicherheit, die die Zahlen voraussetzen, steckt also in einem **versteckten Pflichtklick**, den normale Spieler nicht machen. Der Optimierer findet F „zu leicht“ (User 305: „Eindruck zu leichter F-Kämpfe“). Der normale Spieler stirbt auf Stufe 2–4 in Gruppen (KAMPF-21).

---

## 3 Wechselwirkungen mit anderen Systemen

- **Schleichen → Hinterhalt.**
  - AGI gegen PER, bei Kreaturen PER 5 (`checks.js`). Mit AGI 15 liegt die Chance bei etwa 75 %.
  - Das ist der wichtigste Würfelwurf eines Kampfes (P5).
  - In der Praxis zerbricht der Hebel, wenn der Extraktor das Ziel als `aware` bucht (KAMPF-22, zurückgestellt).
- **Gruppe/Party.**
  - Party und Kampfhilfe stehen auf derselben Linie mit eigener Initiative.
  - Schutz, Heilung oder Stärkung für Verbündete gibt es nicht (KAMPF-18 beschlossen, nicht umgesetzt), Abfangen auch nicht (KAMPF-19).
  - Synergie entsteht deshalb nur über mehr Schaden auf demselben Ziel.
  - Der Nutzer mag Kämpfe mit vier bis fünf Beteiligten. Kurze Einzelkämpfe wirken ihm zu abrupt (`testrun_10b/user-20261216-071037-298/REVIEW.md`).
- **Beute.** Die Plünderung läuft automatisch und hängt nur vom Körperplan ab (`src/v4/loot.js` Kopf). Wie man tötet, spielt keine Rolle. Ausnahme: Geflohene und Kapitulierte geben nichts.
- **XP und Moral.**
  - Kapitulation gibt 0 XP, der Kill danach volle XP (`combat.js:577`). Die Engine belohnt also, einen Kapitulierten zu töten.
  - Fliehende Gegner geben keine XP.
  - Gnade ist damit mechanisch immer die schlechtere Wahl.
- **Proficiency.** PP gibt es höchstens einmal je Skill und Kampf (Kanon §5). Das belohnt Abwechslung und ist bisher der einzige Anreiz zur Vielfalt.
- **Klassenentwicklung (L15).** Taten wie Giant Slayer (+5 Level), Against the Odds (Überzahl 5) und Extraordinary Survival (<35 % HP) zählen für eine seltene Evolution (`src/v4/feats.js`, `rules.class_growth`). Das ist eine echte Verbindung zwischen Risiko und Belohnung, aber nur einmalig und für den Spieler kaum sichtbar.
- **Ressourcen über mehrere Kämpfe** (P4, Kette gleichstufiger Begegnungen):
  - Ohne Rast überlebt Schild L5 4,1 Kämpfe. Er stirbt mit **4 % STA**, weil Guard nicht mehr bezahlbar ist.
  - Bogen L5 überlebt 4,45 Kämpfe, ebenfalls mit 4 % STA.
  - Runenbuch schafft 2,65 Kämpfe (bindet HP), Dolch 1,35.
  - Mit 1 Stunde Rast je Kampf: Schild 10,2, Bogen 20,6.
  - STA bindet also **nur** über die Guard-Steuer und Power Shot. MP bindet nie.
  - Die Rast ist billig: 2 Stunden füllen STA vollständig auf, MP zu 30 %.
- **Zeit und Erzählung.** Eine erzählte Kampfrunde kostet im Median 18 s für Erzähler und Extraktor (`user-20261217-141700-305/REVIEW.md`).
  - Mehr Runden sind deshalb teuer, mehr Entscheidungsdichte je Runde ist billig.
  - Jede Erweiterung sollte die Rundenzahl eher senken als erhöhen.
- **Wirtschaft.** Ab E sammelt sich Gold (Balancing III §4, etwa 2 200 bis L22). Tränke sind ein Lagerartikel. Neue Gegenstrategien könnten Gold sinnvoll binden (Antidot, Fanggerät).

---

## 4 Skalierung auf höhere Ränge – was ist jenseits von E definiert?

| Bereich | F | E | D–S |
|---|---|---|---|
| Rangbänder | 1–14 | 15–29 | Bänder bis 104 definiert (`rules.ranks`) |
| Skill-Kalibrierung | `f_rank` | `e_rank` (Basis ×1,5, `effect_scale` 1,5) | **null** (`skills.js:49–55`) |
| Klassenevolution | – | eine E-Evolution mit einem Klassenmerkmal | „Higher class evolutions D–S and Domains are not implemented“ (`class_growth.js:219`) |
| Passive | 4 Plätze, Qualitäten | ebenso | 4 Plätze bis B, danach offen |
| Monster | lineare Formel | lineare Formel; 6 E-Habitate (`fe_habitats`/`f2_habitats`) | Formel läuft weiter; keine Fenster (`monsters.json outdoor` nur F/E) |
| Ausrüstung | F | E | D und höher gesperrt (Kanon §5) |
| Neue Verben | – | **keine** | keine |

- **E ist „F mit größeren Zahlen“.** Ein „Storm Griffin“ L26 ist der Anker `raptor` mit einem Krallenangriff auf ENGAGED. Laut Content-Notiz gibt der Flug keine Bewegung. Ein „Bell Wraith“ ist ein Spirit.
- **Zur Simulation:** Mit Starterausrüstung sinkt die gleichstufige Siegquote von 97 % (L1) auf 49 % (L22). Das liegt größtenteils an der fehlenden Ausrüstungsprogression in der Simulation und ist kein reines Kampfurteil. Es zeigt aber: Der Fortschritt läuft fast nur über Zahlen (Gegenstände, Attribute), nicht über neue Möglichkeiten.
- **Planungsstand:**
  - PROG-14 (R2) will qualitative Rangschwellen.
  - Die Klassenforschung skizziert eine Rangdramaturgie: F einzelne Gefahren, E Vertiefung, D Schutz, Reaktion und Kontrolle.
  - ENT-229 nennt D als erste Familie für Schutz, Reaktion und Kontrolle.
  - Im Code ist nichts davon umgesetzt.

---

## 5 Schwachstellen mit Belegen

1. **Determinismus ohne Spannung (hoch).**
   - 88 % der Zellen haben 0 % oder 100 % Siege. Die Rundenzahl schwankt um 0,2 Runden. In 186 von 330 Paarungen ändert die Streuung von ±10 % die Zahl nötiger Treffer nicht (P3).
   - Spannung müsste aus Entscheidungen der Gegner kommen. Die gibt es nicht.
   - Mehr Streuung wäre der falsche Weg: Balancing I hat gemessen, dass sie sichere Siege unsicher macht, ohne verlorene Kämpfe zu retten.
2. **Gegner ohne Verben (hoch).**
   - 17 von 19 Ankern sind Nahkämpfer mit einem physischen Schlag. Das Verhalten ist „angreifen oder heranrücken“.
   - Elite und Boss sind nur längere Kämpfe: Mit Multiplikatoren ist ein Boss ein Kampf von 2,5-facher Dauer ohne neue Entscheidung (TSL 04 §2).
   - In P1 verliert „Bär-Boss“ ab L5 mit fast jedem Kit. Lösbar wäre er nur durch mehr Zahlen, nicht durch Spiel.
3. **Pflichtsteuern statt Nebenaktion (hoch).** Guard (2 070 : 0) und Sidestep (408 : 0) sind immer richtig.
   - Die Nebenaktion ist im stehenden Kampf vorbelegt.
   - Die versteckte Optimalität bestraft Spieler, die das nicht wissen. Siehe §2.
4. **Tote Optionen (mittel).** Defensive Hauptaktionen und Vorbereitungen (Feint, Focus Aim, Bell Catch, Deflect, Ward) sind gegen fast alle Gegner schlechter als ein Angriff.
   - Die Kits bieten zwei Startskills. Ist einer davon tot, ist die Erschaffung eine halbe Scheinwahl.
5. **Keine Wendepunkte (hoch).**
   - Ohne Erzähler kämpft jede Kreatur bis zum Tod. Erzählte Gegnerflucht kam in 3 von 664 historischen Kämpfen vor (TSL 04).
   - Es gibt keinen Moment, in dem ein Rudel bricht, ein Anführer fällt und der Rest wankt oder ein Bandit um Gnade bittet.
   - Die Inhaltsdaten tragen Temperamente, der Planerpfad ignoriert sie (`combat.js:1204`).
6. **Perverse XP-Anreize (mittel).** 0 XP für Kapitulation, volle XP für den Kill danach (`combat.js:577`). Fliehende geben 0 XP. Mechanisch ist Mord die beste Moral.
7. **Klassen- und Kit-Spreizung (mittel).** Dolch L10 gewinnt 34 %, Schild 83 % (P1).
   - Der Schildkrieger ist gegen physische Gegner nahezu unverwundbar: Auf L1 bräuchte ein Wolf 85 Bisse (P3, Schadensuntergrenze 10 %).
   - Gegen 2 Goblin-Schamanen gewinnt er auf L5 in 0 % der Fälle.
   - Die Matchups sind gut lesbar, aber extrem. Der Spieler wählt das Kit bei der Erschaffung und kann es danach kaum korrigieren.
8. **Ressourcenspannung fehlt (mittel).** MP und STA binden innerhalb eines Kampfes nie (P1: `resource` = `skill`). Über mehrere Kämpfe binden sie nur über die Guard-Steuer (P4). Die Rast ist billig.
9. **Die stärkste Entscheidung ist brüchig (mittel).** Der Hinterhalt kippt Kämpfe von 0 auf 100 %. Ob er zustande kommt, hängt aber an der Awareness-Buchung des Extraktors (KAMPF-22). Ein Ziel, das „suspicious“ ist, kann nie mehr überfallen werden.
10. **Ab E keine neuen Verben (hoch für die Langzeitmotivation).** Siehe §4. Der Fortschritt fühlt sich so als „alles ist größer“ an, nicht als „ich kann jetzt etwas Neues“.

---

## 6 Kanon-Schranken und frühere Entscheidungen

- Die Engine besitzt Initiative, Reichweite, Deckung, Kosten, Treffer, Schaden, Tod und Flucht. Das LLM entscheidet keine Mechanik (Kanon §2, §5).
- Kein allgemeiner Trefferwurf. Ein legaler Angriff trifft. Krit nur über Technik, Waffe oder Passiv, Obergrenzen 35 % und ×2,4 (Kanon §5, .315/ENT-520).
- Kein First Strike. Nur ein echter Hinterhalt eröffnet mit ×1,5 (ENT-116, R2-05).
- Eine Haupt- und eine Nebenaktion je Zug. Flucht und Sprint belegen den ganzen Zug. Guard, Trank und Waffenwechsel konkurrieren um die Nebenaktion (.208, .315, .316).
- Eine gemeinsame Linie (ENT-463/464). Keine Gelegenheitsangriffe, kein Abfangen (S3, ENT-371).
- Die Gegnerstärke folgt nie dem PC-Level (Kanon §5, ENT-05).
- Kapitulation gibt kein Kill- oder Defeat-XP (Kanon §5). **Wird hier kritisch hinterfragt.**
- Keine Moral- oder Temperamentzahl (ENT-22). Ereignisgebundene Rückzugsanlässe sind nur als Laborprofil vorgesehen (TSL D7).
- Gewöhnliche Monster behalten einen ressourcenfreien Standardangriff ohne MP oder STA. Magische Wesen, Eliten und Bosse bekommen Zusatzoptionen (Nutzerentscheidung, TSL 04 §1).
- Als erste Gegnersignaturen gelten Ansturm oder Rudeltaktik (ENT-238). Ankündigungen erst mit D-Antworten (Forschung J, J04). **Wird hier teilweise hinterfragt, siehe P6-A.**
- Kontrolle über wirkungsspezifische Schwellen, keine pauschale Immunität (ENT-249). Zunächst kein Zugdiebstahl und keine Betäubung (Klassenforschung, Entscheidung 5).
- Keine kostenlosen Zyklen (ENT-248). Allgemeine Kampfbausteine nicht künstlich an D binden (ENT-246).
- Die bisherige Schwierigkeit bleibt; keine Neubalance allein aufgrund von LLM-Läufen (ENT-437).
- Keine Gegner-KI- oder Pathfinding-Simulation, kein starres Drehbuch (Kanon §10, Leitplanke KAMPF-09).
- Endgültige F/E-Kalibrierung nur zusammen mit Wirtschaft, Ausrüstung und Progression (TSL D1/D5). D und höher sind nicht freigegeben.
- Figur-, Animations- und Bühnendateien gehören einem anderen Team. Alle Vorschläge hier sind reine Mechanik.

## 7 Frühere Arbeiten und ihre Ergebnisse

- **Balancing I** (105 000 Kämpfe):
  - Gleichstufige Einzelgegner sind sicher. Die Schwierigkeit entsteht aus Gegnerzahl und Körperplan (Lanchester), nicht aus dem Level.
  - Die Kampfentscheidung folgt dem Ganzzahlschwellen-Effekt; mehr Streuung schadet.
  - MP und STA binden nie.
  - Ohne Hinterhalt ändert die Eröffnung nichts.
  - Hypothese: Schaden über Zeit glättet die Klippen.
- **Balancing II:**
  - Trank als Nebenaktion und Guard als Nebenaktion sind die stärksten Hebel. Beide sind seit .315 umgesetzt.
  - Der Krieger hat gegen Magie keine Antwort außer Reichweite.
- **Balancing III** (551 910 Kämpfe):
  - K1-Krits tragen die Klassenidentität (umgesetzt).
  - Guard als Nebenaktion fällt in drei von vier bedrohten Zügen: **„nahe an einer Pflicht“**. Diese Probe bestätigt das mit 2 070 : 0.
  - Nur Hauptattribut und VIT zählen.
  - Der Magier dominiert über Paarungen.
  - Ein Begleiter senkt die Tode in gemischten Gruppen von 26 auf 5 %.
- **Tactical Simulation Lab** (TSL):
  - Gegnerverhalten ist ein größerer Hebel als Zahlen: 3 Skelette bis zum Tod töten den Schurken in 24 von 30 Kämpfen, ängstliche Skelette nie.
  - Elite und Boss reichen nicht für ein Balancing.
  - Historisch greifen Spieler zu 85 % an.
- **Klassenforschung:**
  - Ein großer Zustandskatalog (Blutung, Gift, Brand, Gehemmt, Gebunden …), sehr gründlich, aber regelintensiv.
  - Rangdramaturgie F–S.
  - Der Ward wurde in 54 Kämpfen nie genutzt.
- **Forschung J:**
  - D-Familien Schutz, Reaktion und Kontrolle.
  - J04: Eine Ankündigung nur auf ENGAGED ist durch die freie Nebenaktion wertlos. Ein Weitschlag ohne Antwort ist reine Strafe.
  - Erste Signatur: Ansturm oder Rudeltaktik.
- **Monsteranalyse (28.10.):** Signaturbaukasten KAMPF-04. GPT-Einwand: zuerst nur ein Typ mit Gegenmöglichkeit.

**Was diese Linse neu beiträgt.** Frühere Arbeiten maßen fast immer **Tod und Sieg**. Hier wird gemessen, **ob Wahl etwas ändert**: Politikvergleich, Rollouts je Zug, gepaarte Steuerproben. Dazu kommen drei harnessgestützte Prototypen auf echten Engine-Kämpfen.

---

## 8 Chancen

Gewichtung: wenig Regeln, viel Spielspaß, dynamische Skalierung. Jede Chance nennt das Problem, die Mechanik, den Regelaufwand, den Spaßgewinn, die Skalierung, ihre Vorbilder und wie man sie testet.

### K-O1 · Gegnerverben aus einem Baukasten von fünf Bausteinen *(Kernempfehlung)*
- **Problem:** Gegner ohne Entscheidungen (§5.2); Elite und Boss sind nur Zahlen.
- **Mechanik:** Ein geschlossener Satz von fünf Verben, je eine Zeile Engine-Regel:
  - **Wucht** (angekündigter Schlag, K-O2),
  - **Ansturm** (aus SHORT/MEDIUM mit Sprint und Schlag ×1,5, wenn nicht gebunden),
  - **Rudel** (Bruchpunkt, K-O4),
  - **Abstand** (Fernkämpfer weicht nach eigenem Schlag ein Band zurück),
  - **Panzer** (der erste Treffer je Runde −50 %, außer mit einer vorbereiteten Aktion, K-O3).
  - Gewöhnliche Anker bekommen auf F 0–1 Verb aus ihrem Körperplan, z. B. Keiler und Bär Ansturm, Wolf Rudel, Schildpanzer Panzer, Geist Abstand. Elite +1, Boss 2 Verben und eine Phase ab 50 % HP (der „verwundete Boss“ existiert schon im Krit).
- **Regelaufwand:** klein bis mittel. Fünf kurze Regeln, ein Feld je Anker. Kein MP oder STA für Monster (Kanon bleibt).
- **Spaßgewinn:** hoch. Gegner werden lesbar verschieden. Der Erzähler bekommt echte Ereignisse („der Keiler senkt den Kopf“).
- **Skalierung:** Ab jedem Rang bekommt dasselbe Verb **eine** Ausbaustufe:
  - E: Wucht trifft ENGAGED und SHORT.
  - D: Ansturm stößt ein Band zurück.
  - C: Rudel sammelt sich neu um einen sapienten Anführer.
  - Die Liste bleibt fünf Verben lang, die Tiefe wächst.
- **Vorbilder:** Into the Breach, Monster Hunter (Telegraph), Darkest Dungeon (Gegnerrollen), Pathfinder 2e (Monster-Fähigkeiten mit Auslöser).
- **Test:** Overlay-Geschirr wie P6. Dann ein Engine-Experiment je Verb mit gepaarten Seeds. Maß: Ändert sich die Politik? Wächst der Abstand zwischen „antworten“ und „ignorieren“?

### K-O2 · Wuchtschlag für Elite und Boss (angekündigt, mit Antwort)
- **Problem:** Ein Boss ist ein langer Kampf ohne Entscheidung.
- **Mechanik:**
  - Ab der zweiten Runde holt die Kreatur jede dritte Runde aus. Engine-Block und HUD zeigen das, der Erzähler beschreibt es.
  - In ihrem nächsten Zug trifft sie mit ×2 ATK.
  - Antworten:
    - (a) zum Auflösungszeitpunkt nicht ENGAGED stehen: Der Schlag geht ins Leere, die Kreatur ist „offen“ (nächster eigener Treffer +25 %);
    - (b) Guard;
    - (c) mit einer **vorbereiteten** Aktion unterbrechen (K-O3).
- **Messung (P6-A, korrigiert, Stagger-Schwelle 30 %):**

  | Kampf | Sieg aus / ignorieren / antworten | HP-Verlust aus / ignorieren / antworten |
  |---|---|---|
  | Langschwert L5 gegen Bär-Elite | 100 / **0** / 100 % | 80 / 100 / 76 % |
  | Langschwert L10 gegen Keiler-Boss | 98 / **0** / 100 % | 86 / 100 / 75 % |
  | Schild L5 gegen Bär-Elite | – | 44 / 82 / 51 % |
  | Bogen L10 gegen Bär-Elite | 0 / 0 / 23 % | – |

  - Ignorieren ist tödlich. Antworten kostet wenig, beim Nahkämpfer etwa Guard für diesen Zug.
  - Das ist eine echte **Erkennungsentscheidung**: Wer aufmerksam spielt, wird belohnt.
  - Die Stagger-Schwelle von 15 % maxHP lässt die Mechanik verschwinden: Langschwert und Dolch unterbrechen sie mit jedem normalen Schlag, „ignorieren“ ist dann gleich „aus“. **Schwelle nicht an Schaden, sondern an Vorbereitung binden** (K-O3).
  - Variante „Fehlschlag kostet den Zug“: in der Engine nicht einfach umsetzbar, weil `npcDecide` passive Absichten nach einem Angriff verwirft (`combat.js:1215–1222`). Ohnehin zu stark, weil Kiten dann dominiert.
- **Regelaufwand:** klein (ein Status „holt aus“, ein Multiplikator, eine Bedingung).
- **Spaßgewinn:** hoch. Passt zur Stärke von Avereth: Die Engine kündigt an, der Erzähler dramatisiert, der Spieler antwortet mit eigenen Worten („ich springe zurück“).
- **Skalierung:**
  - E: Weitschlag trifft auch SHORT. Ausweichen braucht dann Sprint (ganzer Zug) oder Guard, das ist ein echter Preis.
  - D: Parade und Konter als Antwort (J/ENT-229).
- **Einwand J04 ernst genommen:** Auf F ist die Antwort tatsächlich fast frei (Angriff plus Schritt zurück). Als **Lernmoment** auf F (nur Elite und Boss) ist das gewollt. Den echten Preis bringt erst E (SHORT) bzw. K-O3.
- **Vorbilder:** Monster Hunter, Souls-Boss-Telegraphs, FFXIV, Slay the Spire (Absichtsanzeige).
- **Test:** P6-A erweitern um Gruppen (Elite plus 2 Gefolgsleute, ENT-99) und um die SHORT-Reichweite. Zielwert: Antworten bringt mindestens 20 Prozentpunkte gegenüber Ignorieren, und Antworten ist nicht strikt besser als „aus“.

### K-O3 · Vorbereitung als Antwort (tote Skills beleben)
- **Problem:** Feint, Focus Aim, Bell Catch und Blind Angle sind fast immer schlechter als ein Angriff (§2).
- **Mechanik:** Ein Treffer, der einen `next_attack_buff` verbraucht, **unterbricht einen Wuchtschlag** und **ignoriert Panzer**. Mehr nicht.
- **Regelaufwand:** winzig. Eine Bedingung an zwei Stellen. Die Effektart gibt es bereits (`skills.js:30`).
- **Spaßgewinn:** mittel bis hoch. Die Planung über zwei Züge („jetzt vorbereiten, weil er nächste Runde ausholt“) wird zur Fähigkeit. Starterskills werden echte Kit-Identität.
- **Skalierung:** Ab E kann eine vorbereitete Aktion auch einen Gegner-Ansturm abfangen (Brücke zu K-O6). Ab D wird sie für Verbündete vorbereitet (KAMPF-18).
- **Vorbilder:** Darkest Dungeon (Markieren und Ausnutzen), Divinity (Setup und Payoff), Persona („Down“).
- **Test:** Auf P6-A mit Kits, die einen Buff tragen (Schild Bell Catch, Dolch Blind Angle, Bogen Feint). Maß: Wie oft wählt der Rollout-Optimierer die Vorbereitung? Heute fast nie, Ziel 15–30 % der Züge gegen Elite und Boss.

### K-O4 · Bruchpunkte statt „bis zum Tod“ und XP für Bezwingen
- **Problem:** keine Wendepunkte (§5.5), perverse XP-Anreize (§5.6), Temperamente ungenutzt.
- **Mechanik:** Engine-eigene Ereignisregeln ohne Moralzahl (passt zu ENT-22 und TSL D7):
  - Ein instinktives Rudel bricht, wenn sein Stärkster fällt oder die Hälfte gefallen ist. Die Überlebenden fliehen über die bestehende Fluchtmechanik.
  - Skittish-Tiere fliehen bei erstem Schaden.
  - Ein sapienter Gegner bietet Kapitulation an, wenn er als Letzter steht und unter 35 % HP ist.
  - Wer flieht, entkommt, wenn man ihn nicht aktiv verfolgt. Die Verfolgung kostet die vorhandene Chase-Aktion mit ihrem Wurf.
  - **XP für „bezwungen“:** Kapitulation und Rudelbruch geben die normale Defeat-XP. Ein späterer Kill gibt nichts zusätzlich.
- **Messung (P6-B):**
  - Langschwert L5 gegen 4 Wölfe: 28 % → 78 % (halbe Gruppe) → 100 % (Leittier).
  - Bogen L10 gegen 3 Keiler: 0 % → 100 % (Leittier).
  - Stab L5 gegen 3 Skelette: 85 % → 100 %.
  - Kills bleiben bei 3–4 von 4, weil `smart` Fliehende mit Angriff plus Schritt einholt. Das bestätigt: Die Wahl „laufen lassen oder verfolgen“ entsteht erst, wenn Verfolgen etwas kostet. Derzeit ist der Angriff mit Schritt eine Abkürzung am Chase-Wurf vorbei.
- **Regelaufwand:** klein (drei Auslöser, eine XP-Zeile).
- **Spaßgewinn:** hoch.
  - Die Zielwahl („erst das Leittier“) wird bedeutsam.
  - Große Rudel werden spielbar statt tödlich. Die Schwierigkeit muss dann über die Gruppengröße nachgezogen werden (ENT-437 beachten).
  - Gnade wird eine echte Option.
  - Der mechanische Modus bekommt natürliche Enden.
- **Skalierung:** Ab E sammeln sapiente Anführer (Goblin Chief) einmal pro Kampf neu („Rally“). Ab C gibt es Gegnergruppen mit Disziplin (Bruch erst beim Anführer).
- **Vorbilder:** Battle Brothers (Moralbruch), XCOM (Panik), OSR-Moralwurf (hier ohne Zahl und ohne Wurf), Witcher (Gnade).
- **Kanonkonflikt:** „Kapitulation gibt kein XP“ müsste geändert werden. Die Planerregel „Flucht nur aus Erzählabsicht, nie aus Label“ (c.6.6.24) ebenfalls. Die damalige Ursache, falsche Körperpläne, löst ein Ereignisauslöser nicht aus.
- **Test:** P6-B plus eine Chase-Kostenvariante. Maße: Rundenzahl, HP-Verlust, XP-Anteil, Anteil „laufen lassen“ in Rollouts.

### K-O5 · Haltung statt Steuer
- **Problem:** Guard und Sidestep sind Pflichtklicks (§5.3), die echte Spieler nicht machen.
- **Mechanik:** Guard (Nahkampf) und Deckung (Distanz) werden zu **Haltungen**.
  - Gewählt mit einer Nebenaktion, gelten sie, bis man sich bewegt oder die Haltung wechselt.
  - Wer sich bewegt, verliert sie für diesen Zug.
  - Die Werte werden so nachkalibriert, dass ein Dauerschutz dem heutigen Mittelwert entspricht. Die STA-Kosten fallen weg oder werden einmalig.
  - Die Nebenaktion ist im stehenden Kampf damit frei für Schritt, Trank, Wechsel, Vorbereitung oder Schwung (K-O8).
- **Regelaufwand:** klein.
- **Spaßgewinn:** mittel. Weniger Klickarbeit, keine verborgene Optimalität. Die Nebenaktion wird zur echten Abwägung (bleiben und geschützt sein oder bewegen und ungeschützt sein).
- **Skalierung:** Ab E kommen Haltungsvarianten durch Klassenevolution (Schildwall, Konterhaltung), ab D Haltungen für andere (Linie halten, KAMPF-19).
- **Vorbilder:** Pathfinder 2e (Raise a Shield als Aktion, aber dauerhaft), Final Fantasy Tactics, Witcher-3-Haltungen.
- **Test:** P7 und P8 mit „Haltung“ statt „jede Runde“. Kettenprobe P4: STA bindet dann nicht mehr über Guard, also STA-Spannung neu messen.

### K-O6 · Lauern (bereitgehaltener Schlag)
- **Problem:** Der Spieler will „Monster herankommen lassen und möglichst den ersten eigenen Treffer setzen, statt selbst entgegenzulaufen“ (`user-20261218-221805-315/REVIEW.md`). Bewusstes Warten gibt bisher nur den Zug ab (U37-24).
- **Mechanik:**
  - Hauptaktion „Lauern mit Angriff X“.
  - Betritt ein Gegner bis zum eigenen nächsten Zug die Reichweite von X, wird X sofort vor dessen Angriff ausgeführt.
  - Verfällt sonst. Die Kosten werden erst bei Auslösung bezahlt.
- **Regelaufwand:** klein bis mittel (ein Reaktionsauslöser in der Bewegung; KAMPF-12 C ist schon vorgedacht).
- **Spaßgewinn:** mittel bis hoch. Das direkte Gegenmittel zu Ansturm. Ein Fernkämpfer kann einen Nahkämpfer bestrafen. Geduld wird eine Taktik.
- **Skalierung:** Ab D Parade und Riposte als Reaktionsfamilie (ENT-229).
- **Vorbilder:** D&D Readied Action, XCOM Overwatch, Divinity Attack of Opportunity (hier freiwillig und teuer).
- **Test:** Eine Engine-Variante ist nötig, weil `runCombat` den Zug des Gegners nicht unterbrechen kann. Szenario: Bogen oder Schild gegen Ansturm-Keiler von MEDIUM, gepaart.

### K-O7 · Der Ansatz zählt (Hinterhalt engine-eigen machen)
- **Problem:** Der stärkste Hebel (P5) ist brüchig (KAMPF-22).
- **Mechanik:**
  - Eine gelungene, **erklärte** Schleichannäherung auf ein Ziel, das unaware oder suspicious ist, gibt die Eröffnungsaktion. Die Engine bucht das aus ihrem eigenen Wurf, nicht der Extraktor.
  - Optional: ein Geländemerkmal als echte Deckung per Nebenaktion (KAMPF-14).
- **Regelaufwand:** klein.
- **Spaßgewinn:** hoch. Stärkt die beste vorhandene Entscheidung. Schleichen, Kundschaften und Zeitwahl werden zu verlässlichem Spiel.
- **Skalierung:** Ab E Wahrnehmungsprofile der Gegner (Wache mit Ablösung, Tier mit Witterung). Ab C taktische Eröffnung der Gruppe (zwei Schläge der Party in der Eröffnung).
- **Vorbilder:** Dishonored, Shadow Tactics, Blades in the Dark (Engagement Roll als Lageprinzip).
- **Test:** Erfolgsquote von Schleich-Eröffnungen in Spieltestprotokollen; P5 als Wirkungsrahmen.

### K-O8 · Schwung (in-fight Momentum) – *ungetestete Hypothese*
- **Problem:** Kämpfe haben keinen Bogen. Die Nebenaktion ist leer, sobald die Steuern entfallen.
- **Mechanik:**
  - Ein Kill, ein Krit, ein ausgewichener Wuchtschlag oder ein gebrochenes Rudel geben 1 Schwung (höchstens 3, verfällt zum Kampfende).
  - Ausgabe als Nebenaktion: zusätzlicher Schritt, +25 % auf den nächsten Treffer oder 10 % maxHP Atem.
- **Regelaufwand:** klein (ein Zähler).
- **Spaßgewinn:** mittel. Belohnt gutes Spiel im Kampf und erzeugt Eskalation und „Finisher“-Momente.
- **Skalierung:** Neue Ausgaben je Rang (E Unterbrechen, D für Verbündete, C Gruppenaktion).
- **Vorbilder:** 2d20-Momentum (Modiphius), Darkest Dungeon (Stress umgekehrt), Sea of Stars (Combo-Punkte).
- **Risiko:** Schneeballeffekt, verträgt sich mit ENT-248 nur mit Obergrenze.
- **Test:** Harness-Overlay mit Puffer-Einfügung (`next_attack_buff`) wie P6-A. Maß: Wählt der Rollout ein Sparen von Schwung?

### K-O9 · Wunde (schlanke Blutung)
- **Problem:** Ganzzahlklippen, keine Zielzustände.
- **Mechanik:** Schnitte von Dolch und Präzision hinterlassen einen Impuls von 30 % des Treffers am Ende des nächsten Zielzugs. Kein Stapeln, keine Heilaktion auf F.
- **Messung (P6-D):**
  - Dolch L15 gegen Oger: Sieg 58 % → 88 %.
  - Dolch L5 gegen 2 Keiler: Standardabweichung der Runden 0,16 → 0,63, HP-Streuung 6 → 11.
  - Die Wirkung ist vor allem ein Klassen-Buff des schwachen Dolchs und etwas Glättung, **wenig neue Entscheidung**.
- **Regelaufwand:** mittel.
- **Spaßgewinn:** gering bis mittel. Interessant wird die Wunde erst, **wenn der Spieler blutet** (Wolf mit Wunde): Abbinden als Nebenaktion oder weiterkämpfen.
- **Skalierung:** Als Gegnerverb und K-O1-Erweiterung auf E, die vollen Zustände der Klassenforschung ab D.
- **Test:** P6-D mit Wunde am Spieler und Abbinden als Nebenaktion.

### K-O10 · Rangleiter der Verben (Rahmen für dynamische Skalierung)
- Jeder Rang fügt **eine neue Art von Entscheidung** hinzu, beiden Seiten aus demselben Baukasten:

  | Rang | Neue Art von Entscheidung |
  |---|---|
  | F | Lesen und Antworten (ein Verb je Gegner) |
  | E | Kombinationen und echte Preise der Antwort (Weitschlag auf SHORT, Gegnerpaare mit sich ergänzenden Verben) |
  | D | Reaktionen und Hilfe für andere (Lauern, Parade, Abfangen, Buffs auf Verbündete: KAMPF-18/19, ENT-229) |
  | C | Raum (Mehrband, Zonen, KAMPF-06) |
  | B+ | Felder und Domänen (Forschung J) |

- Die Zahlen bleiben linear, die Spieltiefe wächst qualitativ (PROG-14 R2).
- **Regelaufwand:** keiner als Rahmen. Jeder Schritt bleibt ein eigener Auftrag.
- **Spaßgewinn:** hoch für die Langzeitmotivation.

### Verworfene Ideen (mit Grund)
- **Trefferwurf oder breitere Streuung:** Spannung durch Zufall. Balancing I zeigt den Schaden, und es widerspricht Combat V3. Spannung soll aus Gegnerverben kommen.
- **Moral- oder Aggrozahl, Bedrohungsleiste:** ENT-22, Leitplanke KAMPF-09. K-O4 bekommt dasselbe Spielgefühl mit Ereignisauslösern hin.
- **Großer Zustandskatalog** (Gift, Brand, Gehemmt, Gebunden …) als erster Schritt: zu viel Regelaufwand für F. Höchstens eine Wunde und nur als Gegnerverb.
- **Gelegenheitsangriffe und Flanken auf der Linie:** ENT-371. In 1D hat Flankieren keine Bedeutung.
- **Mehr HP oder ATK für Bosse:** verlängert den gelösten Kampf nur (TSL). Erst Verben, dann Zahlen.
- **„Fehlschlag kostet den Zug“** beim Wuchtschlag: Dann dominiert das Kiten. Zudem verwirft die Engine passive Absichten nach Angriffen.
- **Aktionspunktsystem** statt Haupt- und Nebenaktion: großer Umbau mit wenig Mehrwert. Die Nebenaktion reicht, wenn die Steuern wegfallen.
- **Stagger über Schadensschwelle:** Burst-Kits lösen ihn ohne Entscheidung aus (P6-A, Schwelle 15 %). Ersetzt durch K-O3.

### Empfohlene Reihenfolge (geringster Aufwand je Spaß)
1. **K-O4 Bruchpunkte und Bezwingen-XP.** Kleinste Regel, größter Wechsel im Spielgefühl, löst den Moral-Fehlanreiz. Braucht eine Kanonentscheidung.
2. **K-O2 + K-O3 Wuchtschlag mit Vorbereitung** auf Elite und Boss. Erste echte Bosse; tote Skills leben auf.
3. **K-O5 Haltung statt Steuer.** Entfernt die versteckte Optimalität und gibt der Nebenaktion Raum.
4. **K-O7 Hinterhalt engine-eigen,** dann **K-O6 Lauern** als Gegenstück zu Ansturm (K-O1).
5. Danach K-O1 vollständig, K-O8 und K-O9 nur nach Messung. K-O10 dient als Leitplanke für E/D.

---

## 9 Proben

Alle Skripte und Ausgaben liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/kampf/`.

**Geschirr:** `h.mjs`. Es nutzt `tools/sim/combat.mjs` (`setup`, `choose`, `character`) und die echte `runCombat`. Die Politiken:
- `basic`, `skill`, `defensive`, `resource`: Simulatorpolitiken;
- `smart`: stärkster legaler Angriff, Fläche ab 2 Zielen, Fokus auf das schwächste Ziel, Guard als Nebenaktion, wenn legal;
- `smartNoMinor`: wie `smart`, ohne Nebenaktion.

Der PC entscheidet erst in seinem Zug. Das ist ein leichter Informationsvorteil gegenüber der echten Eröffnungserklärung.

**Vorbehalte:**
- Starterausrüstung auf allen Leveln (L15/L22 dadurch zu schwer).
- Keine Tränke, keine Evolution.
- Gegner auf dem Planerpfad (`c:true`).

| Probe | Umfang | Ergebnis |
|---|---|---|
| Smoke | `node tools/sim/combat.mjs --scenario warrior-0-1-wolf-0-1-ENGAGED --runs 50` | 50/50 Siege in 3 Runden. Der Wolf L1 macht 2 HP Schaden auf 85 HP. |
| **P1 Taktikmatrix** (`p1.mjs`, `a1*.txt`) | 6 Kits × L1/5/10/15/22 × 12 Gegnerlagen × 5 Politiken × 30 Seeds = 54 000 Kämpfe | 88 % der Zellen 0 % oder 100 %. Runden 4,7–5,0 ± 0,2. HP-Streuung 2,9–4,3 Prozentpunkte. Siege basic 42,7 / skill 56,5 / defensive 52,6 / resource 56,5 (identisch mit skill) / smart 69,4 %. Politik-Spreizung ≥ 20 Prozentpunkte nur in 79 von 360 Gruppen. Kits L10: Schild 83, Langschwert 79, Runenbuch 66, Stab 62, Bogen 60, Dolch 34 %. |
| **P2 Optionen je Zug** (`p2.mjs`, `p2.json`) | 6 Szenarien × 2 Seeds, 54 Züge; jede legale Phase mit 8 Rollouts | 12,3 unterscheidbare Optionen je Zug, 3,8 gleichwertig beste. Heuristik in 37 von 54 Zügen optimal. In 12 Zügen ist alles außer Flucht verloren. Schild gegen 3 Goblins: in jedem Zug derselbe Bestwert, also gelöst. |
| **P3 Ganzzahlschwellen** (`p3.mjs`, `p3.txt`) | Treffer bis zum Tod bei Streuung 0,9 und 1,1 | In 186 von 330 Paarungen unabhängig von der Streuung. Schild L1: Wolf oder Ratte brauchen 85 Treffer. |
| **P4 Abnutzung** (`p4.mjs`, `p4.txt`) | Ketten aus 8 Begegnungstypen, 20 Seeds, 0 h oder 1 h Rast | Schild L5 4,1 Kämpfe (stirbt mit 4 % STA), Bogen 4,45 (4 % STA), Runenbuch 2,65, Dolch 1,35. Mit Rast: Schild 10,2, Bogen 20,6. |
| **P5 Eröffnung und Band** (`p5.mjs`, `p5.txt`) | 8 Lagen × 4 Bänder × offen oder Hinterhalt × 40 Seeds | Hinterhalt kippt Kämpfe von 0 auf 100 % (Bogen gegen Bär-Elite, Magier gegen Skelette auf ENGAGED). Das Band entscheidet gegen Gruppen (Dolch L10: ENGAGED 85 %, MEDIUM 0 %). |
| **P6 Prototypen** (`p6.mjs`, `p6_*.txt`) | A Wuchtschlag (3 Modi, Stagger-Schwellen 15/30 %), B Rudelbruch (4 Varianten), D Wunde; je 40 Seeds | Siehe K-O2, K-O4, K-O9. Korrektur während der Arbeit: `orderedPhase` ersetzt `ctx.enc` per `Object.assign` (`combat.js:1952`). Vorher gehaltene Referenzen auf Kämpfer veralten dadurch. Die erste Fassung von P4 und P6 las veraltete HP; alle Zahlen hier stammen aus der korrigierten Fassung. |
| **P7 Guard-Steuer** (`p7.mjs`, `p7.txt`) | 3 Schild-Kits × 4 Level × 8 Lagen × 30 gepaarte Seeds | Guard besser in 2 070 Kämpfen, schlechter in 0, gleich in 810. |
| **P8 Sidestep-Steuer** (`p8.mjs`, `p8.txt`) | 3 Fern-Kits × 2 Level × 3 Lagen × 30 gepaarte Seeds | Sidestep besser in 408 Kämpfen, schlechter in 0, gleich in 132. |
| Krits | aus P1 | Krits je Kampf (`smart`): Dolch 0,73, Stab 0,35, Runenbuch 0,10, Schild, Langschwert und Bogen 0,00. |

**Hinweis für spätere Proben:** Wer Kämpferobjekte über einen `runCombat`-Aufruf hinweg hält, muss sie nach jedem Aufruf neu über `ctx.enc.combatants[id]` lesen.

---

## Prüfung

Gegenprüfung gegen Code A0 .324, Inhaltsdaten, die Rohdaten der Proben (`p1.json`, `p2.json`, `p3.txt`, `p4.txt`, `p5.txt`, `p7.txt`, `p8.txt`) und die Planungsdokumente. Eigene Nachrechnungen und eine Nachprobe liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/verify_kampf/` (`v1.mjs` P1-Statistik, `v3.mjs` Politikvergleich, `v4.mjs`/`v4.txt` Kit-Spreizung je Startband).

### Urteile

| ID | Urteil | Begründung und entscheidender Beleg |
|---|---|---|
| K-P1 | **bestätigt** | 1577/1800 Zellen 0 % oder 100 % reproduziert (`p1.json`). Die Streuung innerhalb einer Zelle ist klein (Median SD 0,18 Runden). Initiative ist ebenfalls deterministisch, nur Gleichstände werden gewürfelt (`combat.js:355–367`). Korrektur: Die Rundenmittel je Politik liegen bei 4,82–5,15 (nicht 4,7–5,0), die Zellmittel streuen von 2 bis 14 Runden. P3 zeigt auch die Gegenseite: In 144/330 Paarungen ändern die Streuungsextreme die Trefferzahl. |
| K-P2 | **bestätigt** | 17/19 Anker ENGAGED/physisch, 2 MEDIUM/magisch, je ein Angriff (`content/monsters.json anchors`). Auf dem Planerpfad nur angreifen oder heranrücken (`combat.js:1252–1256`). `elite_boss_text` wird von keinem `src`-Code gelesen. Ergänzungen: Elite und Boss verändern auch DEF/MDEF (×1,1/×1,2) und Init (+2/+3). Ogre und Armored Beast haben die Carapace-Regel (`npcgen.js:23–27`). Personen haben `npcTactic`. |
| K-P3 | **bestätigt, enger als formuliert** | P7 (2070/0/810) und P8 (408/0/132) reproduzieren. Aber: Guard steht nur im Pool von „Bell Ward“ (`campaign_start.json:10`). Die Steuer trifft also einen Stil, nicht alle. Der Vergleich lief gegen „gar keine Nebenaktion“, nicht gegen Schritt, Trank oder Wechsel. In P7 fällt die STA gegen Bär-Elite und Oger L10/15 auf 0. Der Beleg „reale Spieler greifen zu 85 % an“ stammt aus Daten vor .309, also vor Guard als Nebenaktion (TSL README §Bewertung: „keine .309+-Beobachtungen“). Er sagt nichts über die Nutzung von Guard. |
| K-P4 | **unsicher (teilweise widerlegt)** | `resource` = `skill` ist ein Artefakt der Politik. Sie wechselt erst unter 30 % zum Grundangriff (`tools/sim/combat.mjs:56`), und das greift praktisch nie, bevor die Ressource leer ist. Beispiel: Runenbuch L1 gegen Bär-Boss, beide Politiken identisch, MP 8/72 (`v3.mjs`). `defensive` setzt stur jeden zweiten Zug einen Defensivskill ein, unabhängig von der Bedrohung. P2 widerspricht direkt: Dolch gegen Bär-Elite ist in beiden Seeds nur mit **Blind Angle** (Vorbereitung plus Schritt) als Eröffnung zu gewinnen (0,27/0,31 gegen −1 für den Angriff). Die 65-%-Schwelle ist eine NPC-Heuristik (`combat.js:1591`). Sie übersieht +10 Prozentpunkte Krit für vorbereitete, kritfähige Angriffe (`fe_combat.js:55`). Feint gibt es zu Beginn nur im Bogen-Pool. Focus Aim ist nur als Manual erhältlich, Brace gehört zur Legacy-Klasse Guardian. |
| K-P5 | **bestätigt** | `temper = ctx.c ? null` (`combat.js:1204`). Flucht und Kapitulation kommen nur aus `enc.intents` (`combat.js:1240–1246`). 3 von 664 laut TSL README. Verschärfung: Im Standardmodus `adaptive` (`settings.js:17`) erhalten Wendepunkte ohne Personen nur Stimme B, also einen bindungsfreien Kommentar (`combat_director.js:66`). Ohne eigene Worte des Spielers entsteht deshalb nie eine Fluchtabsicht für Kreaturen. |
| K-P6 | **bestätigt, mit Einschränkung** | `afterSurrender` bucht beim späteren Kill die XP (`combat.js:576–597`, `2171`; `validate.js:137f.`). Beute und Feat-Gutschrift gibt es aber auch dann nicht (`loot.js:108` prüft `current.surrendered`, `feats.js:48`). Auftrag TARGET zählt Kapitulation und Flucht als Ende (`quests/blocks.js:74–78`). Gnade kostet also nur Kampf-XP, nicht den Auftragslohn. Der Kanon verbietet nur XP **für** die Kapitulation (§5). |
| K-P7 | **unsicher (teilweise Setup-Artefakt)** | P1 startet immer auf MEDIUM. Nachprobe L10 `smart`: Dolch 64 % auf ENGAGED, 35 % auf MEDIUM, 57 % auf LONG; Runenbuch 33/65/65 %; Schild konstant 83 % (`v4.txt`). Der Wert „Dolch 34 %“ ist also das schlechteste Band. 85 Bisse gelten nur auf L1 (L5: 26, L10: 19, `p3.txt`). „Schild L5 gegen 2 Schamanen 0 %“ stimmt. Das Kit ist nach der Erschaffung korrigierbar: Manuals und Skill Stones (`rules.json:260`, `fe_market.js:70ff`), Waffenwechsel als Nebenaktion. Die Dominanz des Schilds ist robust. |
| K-P8 | **bestätigt, mit Korrektur** | Hinterhalt nur bei `unaware` (`combat.js:234`). KAMPF-22 ist zurückgestellt (REGISTER §KAMPF-22). Der Wurf gehört aber schon der Engine: Ein gelungenes Schleichen setzt suspicious auf unaware und aware auf suspicious (`checks.js:59`). Die Aussage in §5.9 („suspicious nie mehr überfallbar“) ist daher falsch. Brüchig ist der Hebel, weil der Extraktor danach jederzeit „aware“ buchen darf; gesperrt ist nur der Rückweg zu unaware (`delta.js:531–543`). P5: 0 → 100 % nur auf MEDIUM/LONG, auf ENGAGED/SHORT 0 → 83 %. |
| K-P9 | **bestätigt** | `calibration()` liefert für D–S `null` (`skills.js:48–52`). D–S sind nicht implementiert (`class_growth.js:219`). Die E-Klasse ist ein Zahlenbudget (`rules.class_growth.budgets`: stat_bonus, max_bonus, cost_reduction, resist). 6 E-Habitate sind Neuanstriche (`fe_habitats`, `f2_habitats`). |
| K-P10 | **unsicher (teilweise widerlegt)** | 71–83 % STA gilt nur für `skill`/`defensive`. Unter `smart` bleiben im Mittel 60,5 %, und 26 gewonnene Zellen enden unter 30 % STA (Schild L22 gegen 3 Goblins: 9 %). In P7 fällt die STA in Elitekämpfen auf 0. MP sinkt auf L1 gegen Boss oder Gruppen auf 6–11 %. In P4 stirbt der Bogen ohne Guard mit 4 % STA; „STA bindet nur über Guard“ ist also falsch. Über Kettenkämpfe ist HP die eigentliche Währung (Rast 10 %/h). Die Rast ist nicht gratis: PULSE kann sie in Wildnis und Dungeon abbrechen (`pulse.js:48–68`). |

### Übersehene oder falsche Fakten (für das Design wichtig)

1. **Das Startband kippt die Kit-Rangfolge.** Auf ENGAGED liegt der Dolch vor Bogen und Runenbuch. Dazu gibt es nichtmonotone Klippen: Dolch L10 gegen 2 Goblins erreicht 85/0/85 % auf ENGAGED/MEDIUM/LONG. Die Erklärung „die Annäherung kostet einen Zug“ in §2 trägt damit nicht (`p5.txt`, `v4.txt`).
2. **Die Heuristik ist in 17 von 54 Zügen nicht optimal.** Die Abstände sind teils groß, z. B. Blind Angle gegen Bär-Elite (+1,3 Wert) oder Grundangriff statt Thunderstone gegen Oger (0,29 gegen −0,28). „Ab Zug 1 gelöst“ gilt für den Schild, nicht allgemein (`p2.json`).
3. **Vorbereitung gibt neben der Wucht +10 Prozentpunkte Krit**, sofern der Angriff kritfähig ist (`fe_combat.js:55`). Das ist ein direkter Hebel für K-O3, ohne neue Regel.
4. **Für Elite und Boss gibt es schon einen Ankündigungsplatz.** Der Beat `champion` löst bei 50 % HP aus und ist im Code ausdrücklich als „the place for a boss mechanic to announce itself later“ vorgesehen (`combat_director.js:164–167`). K-O1 und K-O2 können ihn nutzen, statt einen neuen Auslöser zu bauen.
5. **Im Standardmodus `adaptive` bleibt ein Tier-Wendepunkt ein Kommentar ohne Bindung** (`combat_director.js:13`, `:66`). Erzählte Tierflucht ist dort strukturell kaum erreichbar. Das stärkt das Argument für K-O4: Engine-Auslöser statt Erzählabsicht.
6. **Kapitulation ist schon heute keine reine Verlustwahl.** Der TARGET-Auftrag gilt als erfüllt, und der Kill danach bringt weder Beute noch Feats (`quests/blocks.js:74–78`, `loot.js:108`, `feats.js:48`). K-O4 muss nur die Kampf-XP-Lücke schließen.
7. **XP enthalten einen Stärkefaktor** (`rules.xp.strength`, `combat.js:97–103`). Schwere Körperpläne geben schon heute mehr XP. Die Formel in §1.1 lässt das weg; für Bezwingen-XP und Gegnerverben ist das relevant.
8. **Die Rast ist nicht kostenlos.** HP regenerieren nur 10 %/h (`rules.recovery`). PULSE kann die Rast außerhalb sicherer Unterkünfte abbrechen (`pulse.js:48–68`). P4 hat das nicht modelliert. Die Aussage „Rast billig“ gilt nur für STA.

**Fazit der Prüfung.** Die Kernaussagen sind tragfähig: kaum Zufall, Gegner ohne Verben, ab E keine neuen Verben, Temperamente ungenutzt, XP-Fehlanreiz. Überzeichnet sind die „toten Optionen“, die „fehlende Ressourcenspannung“ und die Kit-Spreizung. Dort messen die Proben zum Teil ihre eigenen Politiken oder das fest gewählte Startband. Für die Empfehlungen ändert das wenig. K-O3 und K-O5 sollten aber gegen bessere Basispolitiken gemessen werden: Vorbereitung gezielt einsetzen, Nebenaktion gegen echte Alternativen wie Schritt oder Trank, mehrere Startbänder.
