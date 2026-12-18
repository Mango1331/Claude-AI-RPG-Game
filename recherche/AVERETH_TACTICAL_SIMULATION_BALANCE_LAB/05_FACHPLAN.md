# 05 · Fachplan: Tactical Simulation & Balance Lab

18.12.2026 · **korrigiert nach dem GPT-Gegenreview** ([Stellungnahme](06_STELLUNGNAHME_GPT_REVIEW.md)) · Grundlage A0 .311 `5beeb9e7` und die Kapitel [01](01_BESTAND_UND_DURCHSATZ.md)–[04](04_GEGNER_MECHANIK_UND_VERHALTEN.md).

- D1–D9 sind beschlossen (§8).
- Der Plan ist keine Freigabe: Die Umsetzung des Werkzeugs braucht einen eigenen Auftrag.

## 1. Ziel und Leitlinie

**Ziel:** zuerst ein **brauchbarer Kampfsimulator** auf der echten Engine. Er beantwortet Balancefragen reproduzierbar: Wie schneiden Profile gegen die heutigen Gegner ab, allein, mit Gefährten und in Begegnungsketten? Profile unterscheiden sich in:
- Klasse, Level und Evolution;
- Attributen und Ausrüstung;
- Entscheidungsqualität und Risikohaltung.

**Leitlinie: schlank und erweiterbar.**
1. Wenige, getestete Teile. Erweitert wird erst, wenn eine konkrete Messfrage es verlangt.
2. **Die Engine ist die einzige Regelquelle.** Laborcode enthält keine Spielregeln: keine Schadensformel, keine NPC-Items, keine Bossfähigkeiten, keine Statuseffekte. Neue Mechaniken misst das Labor, sobald eine Engine-Version sie enthält, auch auf einem Experimentierbranch.
3. **Baseline ist die produktive NPC-KI.** Andere Gegnerprofile sind benannte Sensitivitätsproben.
4. Ergebnisse sind Messungen unter offengelegten Annahmen, keine Zielwerte. Es gibt keine universelle Optimalpolicy.

**Nicht Teil dieses Plans:**
- Änderungen an Werten, NPC-KI, Fluchtregel oder Kanon;
- eine zweite Kampfengine;
- LLM-Aufrufe;
- Rohlogs auf `main`;
- teure Läufe in der Release-Suite;
- Millionenläufe oder Vollenumeration als Abnahmepflicht;
- eine Simulation ab Rang D, solange das Produkt dort keine Klassenevolution kennt.

## 2. Aufbau

| Baustein | Aufgabe | Ausgangspunkt |
|---|---|---|
| **Gateway** | Kampfsituation aufbauen, Aktionen über die Engine ausführen, Kopien mit neuen Würfeln, Sicht je Informationsstufe. Zwei Backends: Kern (`runCombat`) und Spielzug (`playerTurn`). | Prototyp `gateway.mjs`, Harness `tools/sim/combat.mjs`, V2 |
| **Policies** | Spielerentscheidungen auf L0–L2, L3 als gesonderte Referenz, Risikoprofile | `novice`, `kplus`, `hybrid` |
| **Gegnerverhalten** | Baseline produktiv; Overlays als benannte Proben | `exp_behaviour.mjs` |
| **Runner und Ausgabe** | Fallbeschreibung, gepaarte Seeds, Worker, Intervalle, JSONL und Zusammenfassung, Export für das Wirtschaftslabor | `bench_parallel.mjs` |
| **Begegnungskette** | Ressourcen und Gegenstände über mehrere Kämpfe, Erholung nur über die Engine | V2-Expedition (später) |

Ort nach D2: `avereth-engine/tools/sim/tactics/` mit eigenem kurzen Werkzeugtest, analog zu `tools/sim/travel/`. Die Prototypen sind Forschungscode und werden mit Tests neu geschrieben.

### 2.1 Gateway und Engine-Treue

**Aufbau aus der Fallbeschreibung (JSON):**

| Teil | Inhalt |
|---|---|
| Spielerfigur | Klasse, Level 1–29, E-Evolution normal oder rare mit Richtung über `character()`, Attributverteilung, Skills |
| Ausrüstung | mit .309-Passiven aus der Balance-Matrix |
| Startzustand | HP, MP und STA als Anteil, Gegenstände |
| Gefährten | als Verbündete |
| Gegner | gemischte Gruppe aus Anker, Level, Typ und Anzahl oder NPC-Vorlage |
| Lage | Startband, Eröffnung |

Gemischte Gruppen und Gefährten entstehen mit denselben Engine-Funktionen (`initEncounter` mit Seiten) wie im Spiel. Realistische Ausrüstung, Trankbudget und Begegnungsmix je Klasse, Level und Strategie liest der Runner aus der Datei `avereth-econ-loadout-v1` des [Wirtschaftslabors](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab).

**Pflichten: Engine-Treue vor Tempo.**
1. Policies rechnen keinen Schaden selbst. Sie nutzen nur `damagePreview`, gesehene Records und Engine-Kopien.
2. **Ablehnungen sauber behandeln** ([TSL-GPT-03](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-03--engine-treue-im-prototyp--übernommen-präzisiert)):
   - `step` liefert alle Records, auch wenn die PC-Aktion abgelehnt wird.
   - Die Policy wählt mit dem Ablehnungsgrund erneut (höchstens dreimal). Erst danach greift ein HUD-konformer Ersatz.
   - Eine von Anfang an unmögliche Aktion wird wie im Produkt vor der Initiative abgewiesen.
   - Die Spur trennt Entscheidungslage, gebuchte Aktion und Ersatz.
3. **Kreuzprobe Kern gegen Spielzug** auf gepaarten Seeds, je Kategorie:
   - Eröffnung und Initiative;
   - gemischte Gruppen, Gefährten, Beitritte;
   - Item- und Munitionsbuchung;
   - Effekt- und Ressourcenverlauf;
   - XP über `endEncounterEvents`;
   - Beute.

   Eine Abweichung wird behoben oder benannt. Kernpfad-Ergebnisse einer Kategorie ohne bestandene Kreuzprobe werden nicht berichtet.
4. **Verzweigungsprobe:**
   - Eine Kopie ohne Seed reproduziert das Original.
   - Eine Kopie mit Seed verbraucht keinen echten Würfelzähler.
5. Jede Beschleunigung braucht einen Differenztest gegen die volle Kopie.
6. Jede Ausgabe trägt einen Meta-Block: Engine-Version, Commit, Quell- und Content-Hash, Fallbeschreibung und Seeds. Ergebnisse unterschiedlicher Hashes werden nicht als ein Experiment verglichen.
7. **Kandidaten** kommen möglichst aus dem Aktionsmenü des HUD (`availableActions`; die Eignung für den Kernpfad wird in E1 geprüft). Neue Skills und Mechaniken erscheinen dann ohne Laborliste.

### 2.2 Policies, Informationsstufen und Profile (D3, D4)

| Stufe | Darf verwenden | Für |
|---|---|---|
| **L0** | HUD: eigene Werte, Gegner-HP, Bänder, Schadensvorschau, Aktionsmenü | Anfänger, mit Fehlermodell |
| **L1** | L0 und das in diesem Kampf Gesehene: erlittene Treffer, eigener Flächenschaden, Trankwirkung. Vorausschau nur mit **Annahme-Kopien**: Verdeckte Gegnerwerte kommen aus Anker oder Vorlage des sichtbaren Gegners über ein angenommenes Levelband. | normale Profile, darunter „natürlich“ |
| **L2** | L1 und Bestiarwissen: Art, Typ und Level sind bekannt, damit die festen Werte. Unbekannt bleiben aktuelle Ressourcen, Inventar und Absichten. | erfahrene Profile |
| **L3** | bekannte künftige Würfel | nur gesonderte Referenz. Keine Obergrenze, kein Spielerprofil, kein Abnahmeziel ([TSL-GPT-01](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-01--l3-ist-keine-obergrenze--übernommen)) |

**Bausteine:**
- **Heuristik** (`kplus`-Art): beendender Schlag zuerst, Trank nur bei Überlebenswirkung, Fläche bei Mehrfachkill, Bedrohungsziel.
- **Einschritt-Gegenprobe:** Defensive gegen Angriff, zwei Proben.
- **Portfolio-Rollout** nur an kritischen Entscheidungen (Hybrid).
- **Vorab-Einschätzung** als eigener Aufruf: kämpfen oder meiden, vor dem Kontakt.

Vorausschau verwendet immer einen eigenen Würfelstrom. Die heutigen Rollouts und die Gegenprobe kopieren den ganzen Zustand. Bis zur Einschränkung in E1 gelten sie daher als L2.

**Risikoprofile:**
- aggressiv, ausgewogen, vorsichtig;
- Gewichte vorläufig wie im Prototyp und immer offengelegt (D3);
- später nach beobachteten Entscheidungen und gewünschten Profilen differenziert.

**Profilnamen: festgelegt am 18.12.2026 durch den Nutzer, gemeinsam für Kampf- und Wirtschaftslabor:**

| Profil | Stufe | Risiko |
|---|---|---|
| `anfänger` | L0 | – |
| `natürlich` | L1, kalibriert am historischen Verhalten | – |
| `vorsichtig` | L1 | vorsichtig |
| `erfahren` | L2 | ausgewogen |
| `draufgänger` | L1 | aggressiv |

- Die Namen stehen genau so, klein geschrieben in UTF-8, im Feld `profile` der Begegnungszeilen und im `meta` jeder Ausgabe.
- Ohne Angabe gilt `natürlich`, wie im Wirtschaftsschema.
- Die Kaufstrategien des Wirtschaftslabors (`beobachtet`, `zielsparer` …) sind keine Kampfprofile. Welches Kampfprofil eine Strategie nutzt, steht in der Loadout-Datei `avereth-econ-loadout-v1`.
- Ein weiteres Profil kommt nur über diese gemeinsame Liste dazu.

**Kalibrierung von „natürlich“:**
- je Quellgruppe getrennt: Mensch, OpenRouter, Agent/Batch;
- getrennt nach Build und Eröffnungsregel;
- die Begegnungsauswahl getrennt von der Kampfqualität.

Historische Häufigkeiten sind Orientierung, kein Sollwert.

### 2.3 Gegnerverhalten (D6, D7)

- **Baseline:** produktive KI ohne Overlay.
- **Erzählerflucht:** eigenes Sensitivitätsband, historisch 3 von 664 Kämpfen. Nie Baseline.
- **Overlays:**
  - Aggression und Selbsterhaltung getrennt;
  - Rückzug an Ereignisse gebunden, ohne Moralzahl;
  - rücksichtslose Monster und Rudel bleiben möglich.

  Der Rundenverzug wird ausgewiesen. Overlay-Ergebnisse beschreiben kein Produktverhalten.
- **Verhaltens-Hook:** zuerst als Engine-Experiment, später als eigener Produktauftrag mit Gegenreview. Während der Simulatorvorbereitung ändert sich die produktive KI nicht.
- **Gegnererweiterungen** entstehen in Produktaufträgen:
  - Signaturen;
  - Zusatzoptionen für magische Wesen, Eliten und Bosse;
  - temporäres NPC-Kampfinventar nach der [Wirtschaftsdiskussion](../AVERETH_WIRTSCHAFTSSIMULATION/00_DISKUSSION_USER_GPT.md#schnittstelle-zur-gegnerentwicklung).

  Das Labor vergleicht Engine-Versionen auf denselben Fällen und Seeds.

### 2.4 Runner und Ausgabe (D9)

**Stichprobe:**
- gepaarte Seeds (gemeinsame Zufallszahlen), abgeleitet aus dem Fallschlüssel;
- Worker je Fallblock;
- erst grobes Raster, dann Nachverdichtung, wo Ergebnisse zwischen 5 % und 95 % liegen;
- Abbruch, sobald sich die Intervalle trennen.

**Statistik:** Wilson-Intervalle für Anteile, Quantilbänder für Mengen, McNemar für gepaarte Sieg/Tod-Vergleiche.

**Ausgabe:**
- JSONL je Kampf: volle Entscheidungsspur nur für jeden Tod, jede Flucht und 1 % Stichprobe;
- JSON-Zusammenfassung und kurzer Markdown-Bericht;
- Rohdaten bleiben außerhalb von `main`.

**Export für die Wirtschaft:** eine Datei im Schema `avereth-econ-combat-v1` nach [Wirtschaftsfachplan §3.1](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab). Kein eigenes Format.

**Gemeinsam mit Wirtschafts- und Reiselabor:**
- nur ein kleines Modul unter `avereth-engine/tools/sim` für Meta-Block, Fallschlüssel, Seed-Ableitung, Wilson und Quantilbänder;
- Ort neben `tools/sim/travel` und dem geplanten `tools/sim/econ` (Wirtschaft U13);
- es wird angelegt, sobald ein zweites Labor es nutzt;
- kein gemeinsames Rahmenwerk vorab.

### 2.5 Begegnungskette: Regeneration und Gruppen

**`fight(situation)`** rechnet eine tatsächlich entstandene Kampfsituation, aus der Reisesimulation (PULSE) oder einem Dungeon.
- **Eingabe:** Spielerzustand mit aktuellen Ressourcen und Gegenständen, Gefährten, die von der Engine erzeugte Gegnergruppe, Lage, Seed und Fallschlüssel.
- **Rückgabe:**
  - Ausgang einschließlich Flucht;
  - Runden und Spielminuten (`combatClock`, 10 s je Runde);
  - Ressourcen danach;
  - verbrauchte Gegenstände;
  - XP und Gruppenanteile aus `endEncounterEvents`;
  - Beute.

**Kette:**
- HP, MP, STA und Gegenstände laufen weiter.
- Erholung nur über `recoveryEvents` mit tatsächlich gebuchter Zeit:
  - Rast und Schlaf: HP 10 %, MP 15 %, STA 50 % je Stunde;
  - Reise: nur MP 5 % und STA 10 %, also **keine HP**;
  - Behandlung: einmalig 30 %.
- Keine neuen Bedürfnisse.
- Weitergehen, rasten oder umkehren ist eine Policy-Frage mit derselben Bewertung.

**Gruppen:**
- Kalibrierbasis sind Solo und 1–2 Gefährten.
- Größere eigene und gegnerische Gruppen laufen als Stichprobe. Gemessen werden Aktionsökonomie, Fluchtchance (−10 je weiterem Halter), Ressourcen und XP-Teilung.
- Kein neues Größenlimit.

Abenteurertag und Progression bleiben im Wirtschaftslabor. Dungeons und Expeditionen (V2-Port) kommen später und sind keine Voraussetzung.

## 3. Etappen

| Etappe | Inhalt | Abnahme |
|---|---|---|
| **E1 · Brauchbarer Simulator** | Gateway mit den Pflichten aus §2.1; echte Aufbauten nach [TSL-GPT-04](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-04--zu-schmale-aufbauten--übernommen-präzisiert); XP über `endEncounterEvents`; Beute verorten; Runner, Ausgabe und Export; Einlesen von `avereth-econ-loadout-v1`; `fight(situation)`; Policies L0, L1 ohne Vorausschau, L2 mit eingeschränkter Kopie | Werkzeugtest grün. Kreuzprobe je Kategorie grün oder Abweichung benannt. Verzweigungsprobe grün. Zwei Läufe bytegleich. Referenzsatz aus den T1-Szenarien und drei Fällen mit gemischter Gruppe oder Gefährten nachvollzogen, Kosten dokumentiert. |
| **E2 · Baseline F/E** | Normale Begegnungen zuerst, Solo und 1–2 Gefährten, typische Startressourcen; größere Gruppen als Stichprobe. Elite und Boss als heutiger Multiplikatorstand, ausdrücklich so markiert. Band Erzählerflucht. Flucht vor dem Kontakt gegen späte Flucht (D8). Die historischen Todeshäufungen (Dungeonebene 1, L5-Gegner gegen PC L1–3) gehören in den Katalog. | Ist-Zahlen je Profil mit Intervallen; Zellen mit 0 % und 100 %; erste Datei `avereth-econ-combat-v1` an das Wirtschaftslabor. Kein Wert wird geändert. Diese Baseline ist das Etappenziel, auf das Wirtschaft (W8) und Klassenforschung warten (früher „E3“). |
| **E3 · Gezielte Fragen** | Nur was die Baseline aufwirft, je als kurzer Bericht: Grenznutzen je Attributpunkt und Klasse (mit dem Klassenlabor abgestimmt); Ausrüstungswirkung je Platz (`gear_value[]`) und Anteil erfüllter Effektbedingungen; Begegnungskette mit Erholung an einem Fall des Reiselabors; Kalibrierung „natürlich“, bei Bedarf mit den 15 historischen Entscheidungspunkten aus [02](02_HISTORISCHE_KAEMPFE.md); L1-Annahme-Kopien, falls L1 und L2 in E2 relevant auseinanderliegen | Je Frage Antwort mit Intervallen und offengelegten Annahmen |
| **E4 · Gegnerverhalten und -erweiterungen** | Overlay-Profile (D7); Hook als Engine-Experiment (D6); Messung jeder Gegnererweiterung, sobald eine Engine-Version sie enthält | Gepaarter Vergleich Baseline, Profil und Erweiterung; ändert die Erweiterung Spielerentscheidungen? |
| **Bei Bedarf** | Dungeon/Expedition (V2-Port), billigere Kopien und Destillation, HTML-Bericht oder Oberfläche | eigene Entscheidung |
| **Danach** | Gemeinsame F/E-Kalibrierung mit Wirtschaft, Ausrüstung und Progression (D1, D5); D/C, wenn das Produkt sie trägt | eigene Aufträge |

**Richtwerte statt Abnahmeziele** ([TSL-GPT-06](06_STELLUNGNAHME_GPT_REVIEW.md#tsl-gpt-06--durchsatz-als-richtwert--übernommen)):

| Pfad und Policy | Kämpfe/s | Hochrechnung |
|---|---|---|
| Kernpfad, kplus | etwa 1.500 auf 4 vCPU (aus T1 geschätzt) | 1 Mio. in 10–15 min |
| Kernpfad, Hybrid | etwa 30 je Kern | nur für Stichproben |
| Spielzugpfad | etwa 100 je Kern | Kontrollanteil und Ketten |

Qualität, Reproduzierbarkeit und nützliche Laufzeiten gehen vor Optimierung.

## 4. Kennzahlen

| Ebene | Kennzahlen |
|---|---|
| Kampf | Sieg/Tod/Flucht (auch gescheiterte Versuche mit Chance), Runden, Spielminuten, Ressourcen danach, Tränke und Items, Skill- und Utility-Nutzung, Gear-Effekt-Auslösungen, echte XP, Beute, Kosten je Entscheidung |
| Entscheidung (Stichprobe) | Lage, Kandidaten, Wahl, Begründung, Ablehnung und Ersatz, Informationsstufe |
| Kette | Ressourcenverlauf, Rasten, Umkehr, Tod, Zeit |
| Gegner | getötet, entkommen, Profilname. Der „Kill-Anteil“ ist als Proxy gekennzeichnet. |

Gold je Stunde, Käufe und Levelzeit rechnet das Wirtschaftslabor.

## 5. Schnittstellen

| Partner | Übergabe |
|---|---|
| [Wirtschaft](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md#3-schnittstelle-zum-tactical-simulation-lab) | **An die Wirtschaft:** `avereth-econ-combat-v1` mit `encounters[]` je Begegnungskomposition, auch gemischt sowie mit Guardian oder Boss, Tod und Flucht getrennt (WIRT-GPT-01/02) (`p_win`, `p_death`, `p_flee`, Runden, Tränke, MP, STA, Umkehr je Typ, Klasse, Level, Abstand, Gruppengröße, Profil, Ausrüstungs-LE), dazu die gebuchten Werte `xp`, `loot_gold`, `coins`, `items_used`, `party_share` mit `proxy: true` bei Näherungen. Außerdem `effect_condition_share[]`, `gear_value[]` (Δ`p_win`, Δ`p_death`, Δ`rounds` je Platz) und `meta` (Engine, Content-Hash, Policy-Profil, Seeds, Status). Spielminuten als Zusatzfeld. **Von der Wirtschaft:** `avereth-econ-loadout-v1` mit Ausrüstung, Trankbudget und Begegnungsmix. Festgelegte Profilnamen (§2.2). |
| [Reise](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen) | `fight(situation)` nur für tatsächlich entstandene Kampfsituationen. Rückgabe von Dauer, Verbrauch, Beute, Rückzug und Gruppenanteilen getrennt; Ressourcen ohne automatisches Auffüllen. Die Reise liefert Zeit, tatsächliches PULSE, Rast, Abbruch und Umkehr (REISE-GPT-05). Die Uhr führt die Reisesimulation. |
| Quest und Progression | Kennzahlen je Begegnungskomposition: Ressourcenbedarf, Rückzugsrisiko, echte XP und Beute. Keine Questwerte aus diesem Labor. F schnell, E an Ist-Daten, D/C später. |
| [Klassen und Fähigkeiten](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/08_FACHPLAN.md), Ausrüstung | Die Klassenforschung plant einen lesenden Adapter auf dieses Gateway und den Runner, ohne eigene Kampfroutine. Das Kampflabor liefert Grenznutzen je Attribut, Schutzgelegenheiten und Effektbedingungen. Klassen- und Ausrüstungsforschung bleiben fachlich zuständig. |

**Grundsätze:**
- Gemeinsame Schlüssel aller Labore: Fall-ID, Engine-Version, Profil, Klasse, Level, Rang, Seed, absolute Startminute. Der gemeinsame Runner ergänzt Variante, Content-Stand, Vergleichspaar, Intervall und Ergebnisstatus. Näherungen werden markiert (wie [Reise §5](../AVERETH_REISESIMULATION/01_FACHPLAN.md#5--vertrag-für-spätere-simulationen)).
- Keine Seite wartet auf die andere: Bis Messungen vorliegen, gelten die vorläufigen Bänder der Partner.
- Kampfsituationen baut nur das Kampflabor auf.

## 6. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Policy-Schwäche wird als Balancebefund gelesen | Aussagen immer für mindestens zwei Profile; Referenzsatz als Regressionsprobe; Abnahme an Profilziele statt an L3 |
| Kernpfad weicht vom Spiel ab | Kreuzprobe je Kategorie, Spielzug-Kontrollanteil |
| Verdeckte Werte fließen in normale Profile | Informationsstufe in jeder Ausgabe; L1 nur mit Annahme-Kopien |
| Laborcode wird zur zweiten Mechanik | Keine Spielregeln im Labor; Erweiterungen nur über Engine-Versionen |
| Doppelte Werkzeuge in den Parallellaboren | Ein gemeinsames Kleinmodul, ein Export-Schema, Kampfaufbau nur hier |
| Perfektionierung vor Nutzen | E1 endet beim brauchbaren Simulator; alles Weitere nur auf konkrete Messfrage |

## 7. Wiederverwendung

| Bestand | Verwendung |
|---|---|
| Engine: `runCombat`, `playerTurn`, `damagePreview`, `initEncounter`, `endEncounterEvents`, `recoveryEvents`, `combatClock`, `availableActions` | unverändert |
| Harness `tools/sim/combat.mjs`: `load`, `character` mit Evolution, `setup` | Aufbau; wie Reise- und Klassenlabor |
| Balance-Matrix `gear()`/`profile()` | Ausrüstung und Passiven |
| V2 `simv2lib`, Etagen, Runner | Spielzug-Backend; später Expedition |
| Prototypen `gateway`, `policies`, `exp_*` | Vorlage für E1, neu mit Tests |
| Wirtschaftslabor `combat_interface.mjs` | Zielformat des Exports, Loadout als Eingabe |

## 8. Beschlossene Entscheidungen D1–D9

Vom Nutzer nach dem [GPT-Review](README.md#designentscheidungen-d1d9-für-den-folgeauftrag) übernommen. Keine Freigabe zur Produktänderung.

| ID | Entscheidung | Im Plan |
|---|---|---|
| D1 | Simulatorfundament und aktuelle Baseline zuerst; normale Gegner früh messen; Gegnersignaturen, NPC-Kampfitems und NPC-KI danach; endgültige F/E-Kalibrierung erst gemeinsam mit Wirtschaft, Ausrüstung und Progression | E1 → E2 → E4 → danach |
| D2 | Labor dauerhaft unter `avereth-engine/tools/sim` als Entwicklerwerkzeug mit eigenem kurzen Werkzeugtest; keine teuren Läufe in der Release-Suite | `tools/sim/tactics/` |
| D3 | Risikogewichte vorläufig, später nach beobachteten Entscheidungen und gewünschtem Profil differenziert; keine universelle Optimalpolicy | §2.2 |
| D4 | L0 Anfänger, L1 normale Profile, L2 erfahren mit begrenztem Wissen, L3 nur gesonderte Referenz | §2.2 |
| D5 | Zielwerte erst nach der Baseline; rascher F-Fortschritt bedeutet nicht risikofreie Kämpfe | E2, danach |
| D6 | Additive Verhaltensschnittstelle befürwortet; zuerst experimentell, später eigener Produktauftrag mit Gegenreview; keine Änderung der produktiven KI in der Simulatorvorbereitung | §2.3, E4 |
| D7 | Ereignisgebundene Rückzugsanlässe und getrennte Aggressions- und Selbsterhaltungsprofile im Labor, ohne Moralzahl; rücksichtslose Monster und Rudel bleiben möglich; Produktentscheidung nach Ergebnissen | §2.3, E4 |
| D8 | Fluchtregel zunächst unverändert; Zeitpunkt und Risiko einschließlich Vermeidung vor dem Kontakt messen | E2 |
| D9 | Gemeinsame Seed-, Runner-, Varianten-, Intervall- und Ergebnisinfrastruktur mit Wirtschaft und Reise; Fachmechanik nicht duplizieren; keine gegenseitige Blockade | §2.4, §5 |

## 9. Zuordnung früherer Bezeichnungen

Wirtschafts-, Reise- und Klassenfachplan verweisen auf die erste Fassung dieses Plans.

| Früher | Jetzt |
|---|---|
| S1 Gateway | §2.1 |
| S2 Policies | §2.2 |
| S3 Gegnerverhalten | §2.3 |
| S4 Experimente | §2.4 |
| S5 Kampagnenschichten, Begegnungskennzahlen | §2.5 und §5 |
| S6 Balance Lab (CLI, HTML, Oberfläche) | CLI in §2.4; HTML und Oberfläche bei Bedarf |
| E1 Fundament | E1 |
| E2 Entscheidungsqualität | E1 (Policies) und E3 (Vertiefung) |
| **E3 Baseline F/E** | **E2** |
| E4 Gegnerlabor | E4 |
| E5 Skalierung, E6 Balance Lab | bei Bedarf |

## 10. Status

| Teil | Status |
|---|---|
| Bestandsanalyse, Durchsatz, Gegnermechanik-Ist-Stand | vollständig geprüft |
| GPT-Review TSL-GPT-01 bis 06 | vollständig geprüft, statisch ([06](06_STELLUNGNAHME_GPT_REVIEW.md)) |
| Schnittstellen Wirtschaft, Reise und Klassen | teilweise geprüft: Code und Fachpläne gelesen, Felder übernommen, Profilnamen festgelegt; Umsetzung offen (E1) |
| Entscheidungsverfahren T1/T2, Gegnerverhalten T3 | teilweise geprüft: kleine Stichproben, Kernpfad, L2-Vorausschau, Overlay mit Rundenverzug |
| Beutebuchung im Kernpfad, `availableActions` im Kernpfad | offen (E1) |
| Dungeon, Expedition, Destillation, Oberfläche | bewusst zurückgestellt |
