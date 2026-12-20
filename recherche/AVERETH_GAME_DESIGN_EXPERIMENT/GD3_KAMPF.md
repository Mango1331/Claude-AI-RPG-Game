# GD3 A · Der Bär hebt die Pranke, der Eber senkt den Kopf

Labor auf [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). [Skripte und Einzelwerte](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/combat). Alle Pfade bei den Befehlen beginnen in `avereth-engine/`.

## Was eine Kampfprobe leisten muss

[GD1 Kampf](linsen/kampf.md#prüfung) zeigt die Grenzen der festen Rotation, [Simulation](linsen/simulation.md#prüfung) die des Prüfstands. Auf .326 liefen drei Gegenproben mit `node tools/gd/bench/combat/controls.mjs`, reproduzierbar in `controls.json` einschließlich Fingerprint und Seeds. Vor den Befehlen in der Shell `unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY` ausführen. Node 24.22.1, lokal und ohne Provider.

* **SIM-01.** Bei offenem Kampf ist im Kern `enc.trigger_done=true` für das reine Engage ohne Angriff gesetzt. `runCombat(ctx,null)` lässt zuerst die Initiative ablaufen. Eine Wahl erfolgt nur bei echtem PC-Stopp. Im A0-Beispiel `warrior-0-5-wolf-0-1-MEDIUM` wollte der Krieger vorab einen Schritt machen, obwohl der Wolf zuerst in Kontakt kam. 20/20 alte Läufe unter Seeds 100–119 enden unvollständig mit „Already ENGAGED“, alle 20 korrigierten Läufe mit Sieg. Gleiche Basistaktik, interne Legalitätsproben mit Dummywürfeln. In der Kontrolllage ENGAGED stimmen in 20/20 Paaren alle Records und Würfel des alten und neuen Weges überein. Das grenzt die Ursache auf die Eröffnung ein. [Frontier II](../AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/README.md) nutzte ein eigenes Labor einschließlich gesonderter Produktvergleiche. Aus dieser Reparatur folgt keine Revision seiner Balancezahlen.
* **SIM-02.** Mage, Runenbuch, L10 gegen zwei L10-Eber aus SHORT. Mit unveränderter `skill`-Politik und Seeds 4000–4019 ergibt die Gewichtung INT/WIL 1:1 genau 1/20 Siege, INT/WIL/VIT 2:1:2 und reines INT je 20/20. Das reproduziert die frühere Zelle. Die ausschließliche Investition ins Angriffsattribut scheitert in anderen Lagen häufig.
* **SIM-03.** Dieselben beiden Eber auf festen Stufen 5, 10, 18 und 26 gegen entsprechend gesetzte PCs, jeweils SHORT. Alle sechs legalen Stile × alle vier Bänder × drei Verteilungen × drei Politiken × vier Seeds 6120–6123 ergeben 864 valide Läufe in 216 Zellen. Beispielhaft verteilen sich die Siege über je 16 Läufe pro Tabellenwert wie unten. Die kleine Kreuzprobe zeigt Wechselwirkungen und ist kein Klassenranking.

| Stil | Favored / ausgewogen / Fokus bei Angriff | Dasselbe mit Schutz als Nebenaktion |
|---|---:|---:|
| Bell Ward | 16 / 16 / 4 | 16 / 16 / 6 |
| Long Measure | 16 / 12 / 0 | 16 / 12 / 0 |
| Blindside | 8 / 16 / 8 | 8 / 16 / 8 |
| Reedwatch | 6 / 16 / 9 | 15 / 16 / 16 |
| Waybinder | 4 / 16 / 7 | 4 / 16 / 7 |
| Kiln Walker | 1 / 15 / 3 | 1 / 15 / 3 |

Die drei Kontrollen zusammen sind **1.004 Läufe** (80 + 60 + 864). Zusätzlich erzwingen drei Negativ- bzw. Grenzproben Abbruch durch Limit, illegale Bewegung und erfolgreiche Flucht. Ein Limit, eine Ablehnung oder ein unklarer Zustand lässt die Messreihe scheitern. Die Auswertung trennt PC-Tod, PC-Flucht, Gegnerflucht, Kapitulation und tatsächliche Tötung. Weder Rudelbruch noch Gnaden-XP sind hier aktiv. Die veralteten P6-B/C-Schleifen bleiben archiviert.

**Annahmen der Kampfzellen.** Der in A0 vorhandene Aufbau `tools/sim/combat.mjs` erledigt Starterwahl, XP, Statpunkte, E-Angebot, Kreaturenprofil und Initiative. Synthetische Vollheilung, Starterwaffen, keine Begleiter, kein Trank, keine erfundenen P5- oder Rare-Belege. Ab L15 gilt im Versuch ein reguläres Angebot Iron Warrior, Arcane Mage bzw. Keen Rogue. Die Klasse ist hier konstant gehalten. Die isolierte Stufe untersucht Kampfentscheidungen, keine gespielte Laufbahn. Auch die Gegnerstufen sind Versuchsparameter, kein Rechenweg für die Welt.

`harness.mjs` lässt die Engine die bindende Reihenfolge einer Phase prüfen. `basic` bevorzugt Grund- oder Waffenangriffe. `press` nutzt den größten eigenen Rohwert × Schlagzahl × erreichbare Ziele, bei Gleichstand die geringeren Kosten. `protect` fügt Guard oder Evasive Step an, soweit legal, sonst entspricht es hier `press`. Der billigere Verbrauch eines späten Schutzes nach tödlichem Treffer folgt aus dem realen Abbruch der Phase. Ausgewogen bedeutet STR/VIT/AGI 2:2:1, INT/WIL/VIT 2:1:2, AGI/PER/VIT 2:1:2, beim Bogen PER/AGI/VIT 2:1:2. Fokus bedeutet nur STR, INT, AGI bzw. beim Bogen PER. Favored teilt nach A0-Voreinstellung. Diese Abgrenzung erklärt, warum mehr gezählte Taktiken allein wenig beweisen.

## Der eigentliche Versuch

**Frage.** Darf es gegen den Eber richtig sein, gerade den Schritt zu machen, den ich beim Bären vermeiden möchte? [Forschung J, GM-01/02](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/07_GEGNERMECHANIKEN.md) sagt für eine reine Nahdrohung die kostenlose Flucht aus dem Wirkbereich voraus. [ENT-238](../../ideenregister/REGISTER.md#ent-238) erlaubt eine frühere Erprobung des Ansturms. [KAMPF-04](../../ideenregister/REGISTER.md#kampf-04) selbst steht auf „vorgeschlagen“. Die Zählung und Zustimmung in GD1 sind an dieser Stelle zu eng bzw. zu weit ausgelegt.

**Anschlüsse vorab.** Eine Wunde, eine kurze eingeblendete Absicht im bestehenden Zug und das Ende der gewählten Phase genügen. Die Wunde ist ein vorhandener Schadensrecord, kein neuer Status. `signature.mjs` braucht den Körperplan, den Typ des Gegners, die tatsächlichen Positionen und die nächste Aktion. Die Nutzung des regulären Vorbereitungsbonus berührt Krit, Fertigkeiten und Ausrüstung. Tötung, Munition, Beute, XP, PP und Taten überprüft der Spielzugspiegel. Eigene Reisen, Preise, Gildeneffekte, Erholung, PULSE-Regeln oder Zeitaufschläge gibt es in diesem Modul nicht. Die Begegnung auf der freien Jagd untersucht das separate Revierexperiment. Bühnendarstellung und Gruppenkoordination liegen außerhalb dieses Versuches.

### Wie es sich spielt

* Ein **einzelner** Elite- oder Bossgegner mit Anker `bear` oder `boar` erhält beim ersten eigenen Schlag des Spielers, der ihn von über zwei Dritteln auf höchstens zwei Drittel seiner Maximal-HP bringt, ein sichtbares Signal **am nächsten PC-Stopp**. Das Tier hat gegebenenfalls bereits normal zurückgeschlagen. Stirbt jemand vorher, entfällt die Gelegenheit. Gruppen bleiben selbst nach Verlust von Mitgliedern ausgeschlossen. Der Anker ist eine Versuchszuordnung. Eine spätere Population müsste die passende Art und das sichtbare Merkmal wirklich tragen.
* „**The bear rears up.**“ Der nächste Hieb ist im Kontakt stärker. Ein Schritt nach dem Schlag entschärft ihn. Der Bär kann normal folgen und treffen. „**The boar lowers its tusks.**“ Genau aus SHORT kann es mit Anlauf treffen. Kontakt nimmt ihm den Anlauf. Bei zwei Schritten Abstand reicht die normale Bewegung nicht für den Hieb. Es gibt keine zusätzliche Attacke, keine Unterbrechung, keine Betäubung und kein neues Manöver.
* **V1** verdoppelt bei Gefahr ATK vor Verteidigung, einmal. Wer die Bewegung macht, bekommt den üblichen gegnerischen Zug. Diese erste Fassung bestraft das Übersehen. **V2** senkt den Faktor auf 1,2 und öffnet dem Spieler im gefährlichen Band gleichzeitig den eigenen Konter. Wer dort einen Einzelzielangriff macht und dort bleibt, erhält für diesen Angriff 25 % zusätzliche vorbereitete Kraft. Das nutzt `next_attack_buff`. Dadurch steigt bei bereits kritfähigen Techniken die Chance einmalig um bis zu zehn Prozentpunkte mit den bestehenden Grenzen. Auch Grundangriffe können von der vorbereiteten Kraft profitieren. Kein automatischer Sieg und keine Ausweichgarantie. Erst schlagen und dann in die Gefahrenzone gehen bekommt keinen Bonus. Die Absicht nennt den Risikobereich und den Konterpreis vor dem Klick.
* Die V2-Hypothese ist ein **Tausch**. Ein Held kann den Preis des Gegenschlags bewusst bezahlen, um einen ganzen weiteren Schlag einzusparen. Bei geringer Rest-HP, einem besonders zähen Gegner oder fehlender Reichweite kann der sichere Zug wertvoller bleiben. Ein fertiger Build soll seine Gegner weiter mühelos besiegen dürfen.

### Was gezählt wurde

`experiment.mjs` enthält beide Varianten und den Ausgangsstand. Aufbau aus GD1 P6 und P9 mit eigenem Gegenentwurf. Die echte Engine prüft erst die Phase ohne Angriffswürfel über `orderedPhase(...,{preview:true})`. Die Projektion folgt den Koordinaten jedes Schritts und jeder Bewegung im Angriff. In jeder gültigen Ausführung mit überlebendem Gegner wird die Projektion gegen den Beginn seines tatsächlichen Zuges geprüft. Weder `hold` noch `TH` aus P6 kommen zum Einsatz. Pro Variante läuft höchstens ein regulärer feindlicher Angriff bis zum nächsten PC-Stopp. Die Rücknahme greift über die aktuellen IDs auf die nach der Auflösung ersetzten Kämpfer zu. Die gespeicherten Schadensschritte bleiben erhalten.

| Band | Held | Start | Bär | Eber |
|---|---:|---|---|---|
| F1 | 5 | SHORT | Elite 5 | Boss 5 |
| F2 | 10 | MEDIUM | Boss 7 | Elite 10 |
| E1 | 18 | SHORT | Elite 17 | Boss 17 |
| E2 | 26 | MEDIUM | Boss 22 | Elite 26 |

Diese acht Belastungsfälle wurden mit allen sechs Stilen und ausgewogenen Werten gespielt. Die Gegnerstufen sind bewusst verschieden. Band, Rang, Typ und Stufe wechseln zusammen, deshalb trägt die Auswertung keine isolierte Aussage über „den Bossfaktor“ oder das spätere E. Ein kurzer Versuch mit Seed 3333 diente der Erreichbarkeit. Die Auswertung nutzt andere Seeds. 48 Zellen × 16 Seeds (12000 + 100 × Zellindex + 0…15) ergeben **768 Starts**. Alle erreichen die Schwelle. Jeder Start liefert zehn Fortsetzungen mit gemeinsam ausgeführtem Vorlauf und gleichem Würfelcursor. Das ergibt 7.680 Endstände, keine 7.680 unabhängigen Begegnungen. Änderungen der gewählten Angriffe können später unterschiedliche Würfel verbrauchen.

* **Regulär** greift mit `protect` an. **Sicher** meidet die Verstärkung. **Konter** wählt einen möglichen Konter, sonst regulär. Die beiden Gegenproben auf A0 setzen exakt die entsprechenden Deklarationen an derselben Stelle ohne Zusatzregel. A0 zeigt dem Spieler kein solches Signal. `choices.mjs` nimmt zuerst die reguläre Phase, dann die nach Rohwert sortierten Angriffe, jeweils auch mit Schritt davor oder danach. Die erste legale Entsprechung zählt. Für den Dolch prüft die Vorausschau zusätzlich Blind Angle. Das ist eine begrenzte Auswahl an plausiblen Antworten. Eine vollständige Suche über alle Manöver, Tränke und Waffenwechsel wäre eine andere Frage.
* **Vorausschau** ist eine Entscheidung nur am Signal mit Bestiarwissen (entsprechend [TSL §2.2](../AVERETH_TACTICAL_SIMULATION_BALANCE_LAB/05_FACHPLAN.md)). Für jede verfügbare Antwort werden vier fremde gemeinsame Würfelströme bis zum Ende gespielt, danach die feste Politik. Seeds 300001 + 7919 × k + 197 × Runde, k = 0…3. Die reale Zukunft bleibt verdeckt. Wert ist Rest-HP in Prozent bei Sieg, sonst −100. Gleiche Werte bevorzugen die erste Option. Auch A0 erhält dieselbe Wahlgelegenheit. Das ist eine kleine Heuristik und keine Obergrenze.
* **Kontrollen.** 120 weitere Paare (alle Stile, L10, vier Seeds je Situation) liefern gleiche Begegnungen, Kämpfer, Logs und Würfel mit und ohne V2. Darunter 24 leichte Siege gegen normale L1-Bären, 24 normale L10-Eber, 24 L4-Elitewölfe als anderer Anker sowie je 24 Zweiergruppen von L3-Eliteebern bzw. L2-Bossbären. So bleibt der gewöhnliche Erfolg erhalten. Mehrere gleichzeitig drohende Gegner würden eine andere Zuteilung von Antworten und Prioritäten brauchen.

## Der Unterschied zwischen einer Warnung und einer Entscheidung

**V1 verwerfen.** 648/768 reguläre Siege in A0 fallen auf 574. Alle 74 Verluste betreffen den Bären. Der Sicherheitsweg kommt wieder auf 648. Die Auswertung des Ebers zeigt den Gegenfehler. Wer im Kontakt bleibt, kann seine normale Rotation oft ohne jeden Preis fortführen. Die Animation einer Drohung allein würde das Problem verschleiern.

**V2 anpassen.** Der reguläre Zug bringt 663 Siege, davon 19 neue Siege und vier neue Niederlagen gegenüber A0. Drei der neuen Niederlagen liegen in F2. Der ausdrücklich gewählte Konter bringt 668 Siege. Wer beide Optionen hat, gewinnt mit dem Konter 26-mal zusätzlich und verliert sechsmal zusätzlich gegenüber dem Sicherheitsweg. Allerdings bleibt diese knappe Wahl selten. Nur in 32 von 640 direkten Vergleichen wechselt überhaupt der Sieger. Ohne Zusatzregel, mit den gleichen zwei Aktionen auf A0, wären es drei. In den übrigen 128 Fällen ist in unserer Auswahl kein echter Konter zu finden. Bell Ward und Blindside kommen mit diesen Startkits auf SHORT nicht gleichzeitig zu einem passenden Einzelzieltreffer gegen den Eber und zum Halt in dessen Anlauf.

| Siege | n | A0 regulär | V1 regulär | V2 regulär | V2 sicher | V2 Konter | V2 Vorschau | Ergebniswechsel sicher ↔ Konter / mögliche Paare |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| F1 | 192 | 178 | 160 | 186 | 178 | 185 | 185 | 9 / 160 |
| F2 | 192 | 167 | 157 | 169 | 167 | 169 | 165 | 8 / 160 |
| E1 | 192 | 165 | 135 | 166 | 165 | 172 | 168 | 11 / 160 |
| E2 | 192 | 138 | 122 | 142 | 138 | 142 | 142 | 4 / 160 |
| Warrior · Bell Ward | 128 | 116 | 110 | 118 | 116 | 118 | 118 | 2 / 64 |
| Warrior · Long Measure | 128 | 59 | 53 | 65 | 59 | 70 | 70 | 19 / 128 |
| Rogue · Blindside | 128 | 100 | 79 | 104 | 100 | 104 | 97 | 8 / 64 |
| Rogue · Reedwatch | 128 | 128 | 128 | 128 | 128 | 128 | 128 | 0 / 128 |
| Mage · Waybinder | 128 | 128 | 118 | 128 | 128 | 128 | 128 | 0 / 128 |
| Mage · Kiln Walker | 128 | 117 | 86 | 120 | 117 | 120 | 119 | 3 / 128 |

Die beiden Tabellenteile gruppieren dieselben 768 Starts nach Rang bzw. Stil. **Die stärkste neue Gelegenheit konzentriert sich auf das Langschwert.** Das trägt allein 19 der 32 Wechsel. In seiner schwachen Bärenzelle auf L5 gewinnen sicher 4/16 (95-%-Wilson 10–50 %), mit Konter 12/16 (51–90 %). Acht Gewinne, null Verluste im Paar, exakter zweiseitiger McNemar p ≈ 0,0078. Beim Bossbären gegen L10 fällt dasselbe Kit von 2/16 auf 0/16 (p = 0,5). Für alle 48 Zellen stehen die Intervalle und gegensätzlichen Paare in `summary.json → fixed`. Diese herausgegriffenen Vergleiche sind explorativ. Kleine Zellen, viele Vergleiche und gemeinsam gesetzte Szenarien lassen keine allgemeine Signifikanzbehauptung zu.

**Sieg allein unterschlägt die Kosten.** Über dieselben 640 Alternativen hat bei V2 der Konter 221-mal mehr Rest-HP und die sichere Antwort 313-mal mehr. 106-mal ist der Wert gleich, darunter beiderseitiger Tod. Die Differenz erreicht nur 5-mal 20 Prozentpunkte der Maximal-HP, in A0 keinmal. Hier zählt Tod als null HP. Das ist eine Paarmessung am Signal, nicht Claudes geschätzte beste minus schlechteste Wahl aller Züge mit Todesstrafe. Je nach regulärer, sicherer oder konternder V2-Taktik sind 7, 9 oder 7 von 48 Zellen zwischen 0 und 100 Prozent, bei A0 regulär 9. Ein Gewinn an generell umkämpften Zellen ist nicht belegt.

| Stil | Rest-HP % A0 → V2 Konter | Rest der verwendeten Ressource % | Eigene Züge | Gewählte Teilaktionen |
|---|---:|---:|---:|---:|
| Bell Ward | 46,6 → 46,8 | STA 26,2 → 28,3 | 6,43 → 6,22 | 12,18 → 11,83 |
| Long Measure | 9,4 → 10,4 | STA 37,0 → 40,9 | 6,32 → 6,08 | 6,82 → 7,08 |
| Blindside | 19,7 → 20,6 | STA 40,2 → 41,6 | 5,71 → 5,59 | 6,21 → 6,09 |
| Reedwatch | 59,1 → 52,5 | STA 28,5 → 36,6 | 6,18 → 5,88 | 12,26 → 11,73 |
| Waybinder | 41,8 → 43,3 | MP 77,7 → 79,5 | 3,92 → 3,65 | 3,92 → 4,15 |
| Kiln Walker | 30,6 → 33,9 | MP 80,6 → 82,5 | 4,59 → 4,21 | 4,59 → 4,71 |

Durchschnitte enthalten Niederlagen. Ein früher Tod spart scheinbar Züge und Ressourcen. Der Bogen bietet hier den saubersten Vergleich, weil er immer gewinnt. Er verbraucht 6,18 → 5,88 Pfeile. Er zahlt bei der Konterpolitik im Mittel 6,6 HP-Prozentpunkte für Ausdauer, Pfeile und Tempo. Über alle Stile liegen gewählte Teilaktionen in A0 regulär bei 7,66, V2 sicher bei 8,01, V2 Konter bei 7,60. Eine gewählte, nach tödlichem Treffer entfallene Nebenaktion zählt mit. Tatsächliche Mauswege, Klicks auf Untermenüs, Leselast und Eingaben der ganzen Laufbahn bleiben ungemessen.

**Gegenprobe auf eine neue Standardrotation.** Vier Vorausschauwürfe holen bei V2 660 Siege, gegenüber 641 mit derselben Suche auf A0. V2 schlägt seine feste Konterpolitik damit nicht. Gegenüber dem regulären V2-Zug gewinnt die Vorausschau sieben und verliert zehn Kämpfe. Blindside verliert hier besonders oft. Von 768 Entscheidungen bleibt es 576-mal bei der regulären Aktion, einschließlich bereits schützender oder konternder Aktionen. In 40 Fällen wird ausdrücklich auf Sicherheit, in 149 auf den Konter und in drei auf Blind Angle gewechselt. Die kurze Suche bewertet auch Würfelrauschen. Es ist möglich, dass ein Spieler die Kennzahl mit einer starren Regel schlägt.

## Drei Wege durch dieselbe Regel

Die folgenden Zahlen kommen aus `mirror.json`. Die Beispiele wurden nach der Hauptmessung kontrastierend ausgewählt. `windows.json` hält anschließend dieselbe tatsächliche Lage am jeweiligen Signal fest und lässt je 64 frische Würfelpaare ab dort laufen. Das trennt die gezeigte Einzelgeschichte von der Qualität der Entscheidung. Diese Würfe fließen in keine Spielerwahl ein.

**F1, Long Measure, Seed 12101.** Der Elitebär hält noch 103 HP. Alaric hat 60. Runde vier. Storm Step und weg. Der Bär folgt, beide stehen bei 36 zu 68. Zwei Schläge später hat der Bär noch fünf HP, Alaric ist tot. Bei gleichem Start bleibt Alaric diesmal in Reichweite. Nach dem wuchtigen Gegenschlag stehen nur noch 30 zu 59. Die 25 % Vorbereitung entscheiden das Ende. Mit sechs HP kommt Alaric durch, erhält 670 XP, steigt auf L6, gewinnt 18 PP für Storm Step, ein Fell und vier Klauen. A0 endete mit der regulären Aktion ebenfalls bei null zu fünf. Bei 64 neuen Fortsetzungen dieser Lage siegt der Sicherheitsweg dreimal und der Konter 45-mal. Umgekehrter Befund beim L10-Krieger vor dem Bossbären (Seed 13300), sicher 11/64 gegen Konter 0/64. Beides sind enge Überlebenslagen.

**E1, Long Measure, Seed 15103.** Der L17-Keiler senkt in Runde vier den Kopf. Nah bleiben und Wake Cut verhindert den Ansturm, lässt aber nach dem letzten Tausch acht HP beim Eber. Ein Schritt zurück **vor** Wake Cut lädt den Eber zum Angriff ein. Das kostet jetzt 62 statt 49 HP. In Runde sieben trägt der höhere eigene Schaden. Sieben HP übrig, 2.810 XP, 18 PP, eine Haut und ein Hauer. Die frischen Fortsetzungen ergeben sicher 43 und riskant 48 Siege von 64. Im sehr ähnlichen Seed 15106 gewinnt dagegen im konkreten Spiel die sichere Variante mit zehn HP, die riskante stirbt. Die Nachprobe spricht dort trotzdem eher für den Konter (26 gegen 52 von 64). Ein gelungenes Manöver im Einzellauf ist noch kein Beweis für überlegenes Lesen.

**E2, Reedwatch, Seed 15903.** Gegen den L22-Bossbären bleibt der L26-Schütze in A0 und bei sicherer Antwort mit 145 HP, elf Pfeilen und vier Prozent STA nach neun eigenen Zügen stehen. Tritt er am Signal an den Bären heran, gewinnt er in acht Zügen mit zwölf Pfeilen, 14 % STA und nur 75 HP. Beide Varianten gewinnen auch alle 64 Nachproben, im Mittel sind 28,91 gegen 25,93 % HP übrig. Wer danach noch jagen will, muss den Preis beachten. 5.450 XP bringen L28, aber keine PP. Die Meldung „Level 24 or higher“ bezieht sich auf den vorherigen L26-Helden. `src/skills.js:450–453,563–570` gibt die Toleranz von vier Stufen nur offensiven F-Skills bei F-Helden, hier gelten zwei. Damit kann ein anspruchsvoller Boss gleichzeitig eine wertvolle Jagd und schlechte Übung sein.

## Gegenprüfung und Folgerung

**Zustand.** 50/50 ausgewählte Fortsetzungen über `playerTurn` ab vorbereitetem Kampfeintritt, darunter sämtliche Stile und beide Gegnertypen. Alle stimmen für Ausgang, Endressourcen, Wahl am Signal, Pfeile, Züge, gewählte und ausgeführte Handlungen mit dem Kernlauf überein. Das Skript faltet die echten Events ab dem Zustand vor der Initiative. Es lädt den Zustand am Signal per JSON erneut, spielt bis zum Ende und vergleicht sämtliche Folgeevents und den Endzustand. Genau ein Abschluss je Fortsetzung, keine zweite Beute beim erneuten Loot-Versuch, kein Kampf-XP nach Tod. PP, Karriere und Inventar stehen bei den Beispielen. Das Protokoll am Encounter endet in `src/engine.js:891` nach 20 Records. Die erste Gegenprobe fand deshalb 13 statt 15 Handlungen beim Schild. Die Zählung verwendet jetzt alle `outcome.records` je Zug. Die 1.280 zusätzlichen Fortsetzungen aus zehn Entscheidungslagen umfassen außerdem vorab je eine abgewiesene Doppelattacke ohne Wirkung auf Zustand oder Würfel.

**Urteil.** V1 verwerfen. V2 als begrenzten Versuch anpassen. Der Nahkampf hat sichtbar unterschiedliche Folgen, doch die häufige Antwort „Konter wenn möglich“ und die fehlende zweite Chance für zwei Eber-Kits sind echte Schwächen. Wegen der zusätzlichen F2-Tode in einzelnen Paaren, der unterschiedlichen Ergebnisse nach Stil und der fehlenden menschlichen Lesbarkeitsprobe keine Freigabe. Die nächste kleine Variante sollte für den Eber einen bewusst bezahlten Gegenangriff im Kontakt etwa nach bereits vorbereiteter Technik zulassen und die kostenlose Standardantwort dagegen prüfen. Der Hinweis muss vorher den Verlust des eigenen Schutzes, die verbleibende Reichweite und die Chance auf einen vorbereiteten Treffer kenntlich machen. Den Konter ohne Änderung der Krit-Chance separat gegen die jetzige Kopplung testen.

**Anschluss.** Bei späterer Freigabe würde ein einziges sichtbares Profilmerkmal je ausgewähltem Gegner reichen. Vorausschau und Auflösung müssten dieselbe Bandprüfung im Kampfhandler nutzen, HUD und Freitext denselben regulären Zug. Aktuell prüft das Labor anhand der Phase und setzt nur während ihrer Auflösung das Profil um. Auf dem Produktpfad wären die tatsächliche Linie nach dem Spielerschritt und eine an den Treffer gebundene, nur einmalige Zustandsbuchung die maßgeblichen Quellen. Mehrere Gefährten, Wechsel der Gegenseite, Wiedereintritt und Zielwechsel sind vor Erweiterung gesondert zu prüfen. Für D wäre eine zweite Antwort über Deckung oder eine Gruppenreaktion denkbar, für C über einen tatsächlich belegten Raum. Kein weiterer Schadensmultiplikator je Rang. Der Versuch berührt keine Figuren-, Regie- oder Bühnendatei.

**Wiederholen.** Im Ordner `avereth-engine/`, auf dem Experimentstand mit dem .326-Produktbaum. Das zweite Durchspielen für die zusätzliche Zählung deklarierter Aktionen bestätigte alle alten Paarwerte exakt. Hauptlauf zuletzt 56 Sekunden auf der Cloud-Maschine. Keine Release- oder ST-Aussage.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/combat/controls.mjs
node tools/gd/bench/combat/experiment.mjs
node tools/gd/bench/combat/summary.mjs
node tools/gd/bench/combat/mirror.mjs
node tools/gd/bench/combat/windows.mjs
```

[Ordner mit Messdaten](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/combat). In `pairs.json` steht die gemeinsame Feldreihenfolge oben. Jeder Eintrag `cells[].pairs[]` gehört genau einem Seed. `firstPhase` bezeichnet die erste Phase **ab Signal**, `turns`, `actions`, `declared` den gesamten Kampf. Bei Kontrollfällen ohne Signal ist es die Eröffnung. `A` ist A0, `V1` und `V2` sind die Varianten. Ohne Zusatz gilt die reguläre Taktik. Die Auswertung enthält zusätzlich je Rang, Stil, Anker und Kombination die Gegenpaare.
