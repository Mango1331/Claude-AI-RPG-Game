# Avereth – Fachplan großer User29-Verbesserungspatch

**Status: Fachplan, keine Implementierungsfreigabe.** Erstellt am 12./13.12.2026 von Claude im Auftrag „Avereth – Fachplan großer User29-Verbesserungspatch“, einschließlich der „Ergänzung zu P03“. Es gibt keine Produktänderung, keine Änderung am Entwicklungsbranch, keine Versionsanhebung, keine Installation, keine Modellanfrage und keine Produktfreigabe. Im Plan beschriebene Regeln sind **geplant**. Sie gelten erst als Produktkanon, wenn der Nutzer sie freigibt, sie umgesetzt und abgenommen sind. GPT prüft diesen Plan als Nächstes.

**Grundlagen:** [User29-Runordner](../testrun_10b/user-20261212-092111-287/README.md) mit [GPT-Review 01](../testrun_10b/user-20261212-092111-287/REVIEW.md), [GPT-Review 02](../testrun_10b/user-20261212-092111-287/REVIEW_02.md), [Claude-Runreview](../testrun_10b/user-20261212-092111-287/CLAUDE_RUNREVIEW.md), [Claude-Gegenreview](../testrun_10b/user-20261212-092111-287/CLAUDE_GEGENREVIEW.md) und [Patchvormerkung U28-02-R1](../testrun_10b/user-20261212-092111-287/PATCH_VORMERKUNG.md). Dazu der [User28-Runordner](../testrun_10b/user-20261212-025145-287/README.md) mit [Review 01](../testrun_10b/user-20261212-025145-287/REVIEW.md), [Review 02](../testrun_10b/user-20261212-025145-287/REVIEW_02.md) und dem [Umsetzungsbericht der User28-Korrekturen](../testrun_10b/user-20261212-025145-287/UMSETZUNG_KORREKTUREN.md). Außerdem [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md), [Design-Kanon](../02_DESIGN_KANON.md), [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md), [Ideenregister](../ideenregister/REGISTER.md) und `avereth-engine/docs/TESTS.md` am Entwicklungsbranch.

**Belegkürzel:**
- **[C]** Code am Produktstand gelesen.
- **[R]** offline reproduziert (lokale Skripte gegen den Produktstand, ohne Modellanfrage).
- **[O]** Originaldaten des Runs (Chat, Events, ST-Log).
- **[M]** Messung in einer Wegwerfkopie (nicht committet, kein Branch).
- **[B]** aus einem Review übernommen und nicht erneut geprüft.

P-Kennungen (P01–P35) sind lokale Auswahlkennungen dieses Patches, keine Registerkennungen. Die Zuordnung zum Register steht in §12.

---

## Inhalt

0. [Kurzfassung](#0-kurzfassung)
1. [Verifizierter Ausgangsstand](#1-verifizierter-ausgangsstand)
2. [Verbindliche Nutzerentscheidungen E1–E7](#2-verbindliche-nutzerentscheidungen-e1e7)
3. [Umfang und vollständige Abdeckung](#3-umfang-und-vollständige-abdeckung)
4. [P03 – Entscheidung zum einheitlichen relativen Bandsystem](#4-p03--entscheidung-zum-einheitlichen-relativen-bandsystem)
5. [Zielarchitektur des Patches](#5-zielarchitektur-des-patches)
6. [Arbeitspakete AP1–AP7 mit allen Punkten](#6-arbeitspakete-ap1ap7-mit-allen-punkten)
7. [Reihenfolge und Abhängigkeiten](#7-reihenfolge-und-abhängigkeiten)
8. [Risiken](#8-risiken)
9. [Teststrategie und Abnahme](#9-teststrategie-und-abnahme)
10. [Erforderliche Nutzerentscheidungen](#10-erforderliche-nutzerentscheidungen)
11. [Abdeckungsmatrix P01–P35](#11-abdeckungsmatrix-p01p35)
12. [Registerzuordnung](#12-registerzuordnung)
13. [Grenzen dieses Plans](#13-grenzen-dieses-plans)

---

## 0. Kurzfassung

- **Umfang:** Der Plan umfasst **34 Punkte** des großen Patches: P01, P02 und P04–P35.
  - P03 wurde nach den Kriterien der Ergänzung untersucht und bleibt **zurückgestellt** (§4).
  - Begründung: Die Linie selbst wäre leicht übertragbar. Aber `enc.line` bedeutet im Produkt zugleich „Gruppenkampf“, an rund 80 Prüfstellen in 14 Dateien. Eine Messung in einer Wegwerfkopie mit Linie in jedem Kampf ändert **202 von 2.235 Batch-Fällen**, davon 162 mechanisch; 28 Spielerzüge beginnen nicht mehr.
  - Die Übertragung würde außerdem Kampfregeln jedes Solokampfs ändern (Flucht der Gegner, Rand, Schritt weg von einem gebundenen Gegner) und den Kampfprompt aller Kämpfe. Das ist hoher Aufwand mit erheblichem Regressionsrisiko.
  - Was P06 von der Linie wirklich braucht, wird **innerhalb von P06** gebaut: die bestehende Party-Linie auch für Kämpfe mit einem vorübergehenden Helfer. Das ist keine Ausweitung auf Solokämpfe.
- **Kernbefunde, die die Lösungen bestimmen:**
  1. **Verbündete außerhalb der Party kämpfen nie.** Im relativen Solomodell handelt ein Verbündeter nur über `asideTurn` und „keeps out of the fight“ (`combat.js:1166–1193`) [C]. NPC-Kampfhilfe (P06) braucht deshalb die Linie und einen Helferstatus. Eine bloße Seitenmarkierung genügt nicht.
  2. **`distinct_from` ist im aktuellen Extraktorvertrag nicht mehr verdrahtet.**
     - `resolvePersonRef` kann Kandidaten ausschließen (`identity.js:130–158`), aber kein Aufrufer übergibt `distinctFrom` [C].
     - Die JSON-Lines-Zeile `person` (delta-2.0) hat das Feld nicht.
     - P17 verdrahtet es neu, statt einen neuen Mechanismus zu bauen.
  3. **HUD-Beschriftungen werden zur Spielerrede.** Bleibt das Textfeld leer, wird die Beschriftung zum Nachrichtentext `m.mes` (`action_composer.js:714`) [C]. Narrator und Extraktor lesen dann zum Beispiel „Näher gehen → Heavy Slash → Wolf A · 10 STA“ oder „The goods stay mine until I accept.“ als Rede des Spielers (P27).
  4. **Bezahlte Heilung hat keinen deterministischen Pfad.**
     - Der Kauf bucht nur `service.granted` (`trade.js:917`). HP kommen ausschließlich über eine vom Extraktor gewählte `recover`-Zeile (`world.js` ab 2501) [C].
     - In User29 fehlte diese Zeile; der Kauf in Zug 65 brachte 0 HP [O].
  5. **Abwesende Begleiter erhalten ihren Anteil nie.** `payClaim` verlangt die Anwesenheit des Begleiters (`party_rewards.js:103–106`); `settleQuest` ruft es für alle auf und scheitert für Abwesende still [C]. Oaks 75 Gold blieben bis zum Ende als Alarics offene Schuld stehen [O].
- **Reihenfolge:**
  1. AP0 Vorbereitung;
  2. AP3 Regeneration und Passive;
  3. AP2 Handel;
  4. AP7 Zustand und Ausgabe;
  5. AP4 Identität;
  6. AP1 Kampf;
  7. AP5 HUD;
  8. AP6 Brett;
  9. eine Release-Abnahme am Abschlussstand (§7, §9).
- **Nutzerentscheidungen:** Für die Umsetzung ist **keine** weitere Nutzerentscheidung zwingend erforderlich (§10). Die Festlegungen, die der Plan selbst trifft, sind gekennzeichnet und von GPT prüfbar. Dazu gehören XP und Beute bei NPC-Hilfe, der Ort der Abholung verwahrter Anteile und die Standardposition von Begleitern.

---

## 1. Verifizierter Ausgangsstand

| Gegenstand | Stand (live geprüft am 12./13.12.2026) |
|---|---|
| Dokumentation | `main` auf `2d9e98244398f4c39c34cd34fc507abc67381cb4` vor diesem Commit, Worktree sauber |
| Entwicklungsbranch | `experiment/287-architecture-simplification` auf `e8f4cf8c319db1d9e04684b99497808b8bd0f57b` (User28-Korrekturen), unverändert und nur gelesen |
| Engine und Verträge | Engine `4.3.0-c.6.6.287`, Planner `plan-c0.8-exp-arch4`, Extraktor `extract-6.0-exp-arch4` (JSON Lines, `content/deltas.json` delta-2.0), Brettgenerator `board-5.8` |
| User29 | Zwischenstand 02, Ashbridge/Warrior, 76 Eingaben, 65 `turn.begun`, 1.028 Events, 138 Requests (60 Narrator, 60 Extraktor, 13 Planner, 3 Brett, 1 NPC-Entscheidung, 1 Passivbenennung), alle mit `stop` beendet [O] |
| Replay-Ausgangslage (Batch) | `e8f4cf8c` gegen die aktive Referenz `b7e4dc9a`: 2.235 Fälle, 508 abweichend, davon 251 angenommen und **257 nicht angenommen** (142 `state:mechanical`, 83 `protocol`, 32 `diagnostic`) [M]. Die volle Batch-Prüfung nach den User28-Korrekturen stand laut [03](../03_AKTUELLER_PROJEKTSTAND.md) offen. Diese 257 sind **bestehende** Abweichungen und gehören nicht zu diesem Patch (§9.4). |

**Verifikationsweg:**
- Die Codepfade aller 35 Punkte wurden am Produktstand gelesen, für die meisten Punkte zusätzlich mit Zeilenangabe.
- Kernbefunde aus User29 wurden in Phase A/B offline reproduziert: Annäherung ohne Ziel, Handels-Standardquelle, Bedingung je Klausel, Preis ohne Währung, Tam-Zusammenführung, falscher Tod durch Aktivsatz und `</think>`.
- Für P03 kam eine eigene Messung hinzu (§4.3).
- Nicht erneut analysiert wurden ganze Runs; Befunde aus User28 (P19–P21, P27–P29) stützen sich auf die dortigen Reviews und wurden am Code gegengeprüft.

**Korrekturen gegenüber früheren Berichten, die dieser Plan berücksichtigt:**
- Die Behandlung im Gegenreview ist ein **Extraktorpfad** (`recover`) und kein fehlender Ressourcenpfad überhaupt.
- Die Tam-Zusammenführung hat **zwei** Ursachen: die exakte Namensübereinstimmung und die bekannte ID.
- `distinct_from` ist seit dem JSON-Lines-Vertrag **nicht** mehr verfügbar. Das ist neu in diesem Plan und korrigiert die Annahme im Gegenreview §6.4, der Mechanismus sei nutzbar.

---

## 2. Verbindliche Nutzerentscheidungen E1–E7

Die Entscheidungen stammen vom Nutzer im Auftrag zu diesem Fachplan (12.12.2026) und werden nicht erneut gestellt. Im Register stehen sie als ENT-448 bis ENT-454 mit dem Stand „festgelegt als Planungsrichtung, keine Implementierungsfreigabe“.

| Nr. | Entscheidung | Bedeutung für den Plan | Punkte |
|---|---|---|---|
| **E1 = B** | Annäherung ohne Pflichtziel, Sprint vor Kampfbeginn, bessere Startpositionen der Begleiter | Ziel ist optional, Vorschau gleich Ausführung. Sprint als ganze Handlung auch vor dem Kampf, nur bei taktischen Zielen. Begleiter starten auf Alarics Seite der Linie. Keine volle Geometrievereinheitlichung. | P01, P02, P04, P05 |
| **E2 = C** | Vorübergehende NPC-Kampfhilfe per ausdrücklicher Absprache **und** per autonomer Entscheidung des NPC | Absprache über die bestehende NPC-Entscheidung, autonom über die bestehende Kampfhaltung `ally` mit Tat- oder Zusagebeleg. Keine Daueranwesenheit in der Party. | P06 |
| **E3 = B** | Bezahlte Heilung stellt einmalig 30 % MaxHP wieder her | floor(MaxHP × 0,30), höchstens bis zum Maximum, genau einmal je Leistung | P11 |
| **E4 = C** | STA bei Rast und Schlaf 50 %/h, dazu 10 %/h gebuchter Reisezeit | Rast-STA 25 → 50 %, Reise-STA neu 10 %. HP 10 % und MP 15 % bei Rast sowie Reise-MP 5 % bleiben unverändert. | P14, P15 |
| **E5 = C** | Passive Annahme per Enginebefehl **und** HUD-Knopf, Freitext bleibt möglich | Gleicher deterministischer Buchungspfad ohne Modellaufruf. Ausdrücklich gewollte Ergänzung zur Annahmeregel. | P16 |
| **E6 = A** | Die Gilde behält die Anteile abwesender berechtigter Begleiter bei der Abgabe automatisch ein und verwahrt sie | Gildenverwahrung statt offener Schuld Alarics, ohne neue Zahlungsarchitektur | P12 |
| **E7 = C** | Kuratierter lokaler NPC-Namenspool mit etwa 800–1.300 Einträgen, kleine Auswahl unbenutzter Namen für den Narrator | Inhaltsdatei, deterministische Auswahl, keine Reservierung, Bindung erst bei Etablierung | P18 |

---

## 3. Umfang und vollständige Abdeckung

- **Ausgewählt:** P01–P35. P03 kam mit der Ergänzung als prüfbare Option hinzu und bleibt nach §4 zurückgestellt.
- **Geplant werden damit 34 Punkte.** Jeder davon hat in §6 einen eigenen Abschnitt mit Ausgangslage, Codepfaden, Zielverhalten, technischer Lösung, Grenzen und Schutzfällen, Wechselwirkungen, Tests, Aufwand und Risiko sowie offenen Fragen. Kein Punkt wurde gekürzt oder auf einen späteren Patch verschoben.
- **Allgemeine Leitplanken für alle Punkte** (aus dem Auftrag):
  - Keine neue Zahlungsarchitektur, kein allgemeiner Identitätsumbau, keine zusätzlichen Modellaufrufe.
  - Kein vollständiger HUD-Redesign; P23–P30 sind unabhängig vom HUD-Overhaul.
  - Keine Balanceänderung außer den entschiedenen Regenerations- und Heilwerten.
  - Keine Wiederaufnahme der pausierten Bergungsaufträge (ENT-442), keine Save-Migration zwischen Builds.
  - Fachliche Schutzregeln (Besitz, Preiswille, Zustimmung, Engine-Hoheit über Kampf, Gold und Questfortschritt) bleiben unverändert.

**Zusätzliche Modellkosten des Patches:**
- Keine neuen Modellaufrufe. P06 nutzt den bestehenden NPC-Entscheidungsaufruf, der heute schon für Einladungen existiert, auch für die Bitte um Kampfhilfe. Er fällt nur an, wenn der Spieler ausdrücklich fragt.
- Promptgrößen ändern sich geringfügig:
  - P18: etwa 30–50 Tokens Namensvorschläge im Narratorprompt;
  - P21: Quellenangaben im privaten Erinnerungsblock;
  - P31: kurze Liste kürzlich erledigter Aufträge im Brettprompt;
  - P19 und P17: Vertragswortlaut des Extraktors.

---

## 4. P03 – Entscheidung zum einheitlichen relativen Bandsystem

### 4.1 Fragestellung

Lässt sich die bestehende Party-Bandlinie (`enc.line`, 1-D-Linie mit `lo −3 … hi 3`, Band = Abstand) mit überschaubarem Aufwand auf alle taktischen Begegnungen mit und ohne Party übertragen? Bewertet wird der Mehraufwand gegenüber den ohnehin geplanten Änderungen an P01, P02, P04, P05 und P06. Leitplanke: keine neue räumliche Simulation und keine Bandmechanik für gewöhnliche Reisen oder nicht taktische Szenen.

### 4.2 Befund im Produktcode [C]

- **Die Geometrie selbst ist billig.**
  - `startLine` (`party_line.js:5–14`) funktioniert schon mit leerer Mitgliederliste: alle Nicht-PC-Kämpfer bei `+Band`, Alaric bei 0.
  - `lineBand`, `projectedStep`, `stepLine` und `projectBands` sind allgemein.
  - Für einen reinen Solokampf ist die Linie fast deckungsgleich mit dem relativen Modell, denn heute gilt dort ebenfalls `distance(a, b)` = Differenz der PC-relativen Bänder (`combat.js:309–314`).
- **Aber `enc.line` ist zugleich der Schalter „Gruppenkampf“.**
  - `grep` zählt 167 Treffer auf `.line`, davon rund 80 echte Verzweigungen auf `enc.line` bzw. `state.encounter?.line` in 14 Dateien: `combat.js` 35, `engine.js` 10, `action_input.js` 8, `v4/scene_handles.js` 8, dazu `context.js`, `planner.js`, `surrender.js`, `loot.js`, `party_actions.js`, `hud.js`, `state.js`, `validate.js` und `ui/model/combat_line.js`.
  - Mehr als die Hälfte davon meint nicht Geometrie, sondern Gruppenlogik:
    - Teilnahme und XP-Anteile (`participation`, `endEncounterEvents`, `combat.js:1803–1812`);
    - Kampfende über `canFight`-Kontakte (`terminal`, `combat.js:1447`);
    - Gegnerverhalten über `lineTarget` (`npcTurn`, `combat.js:1211`);
    - Flucht als Einzelwurf (`actorFlight`) statt bandweisem Zurückweichen bis LONG (`moveAction`, `combat.js:869–887`);
    - Reaktionen getroffener Unbeteiligter nur ohne Linie (`reactionsDue`, `combat.js:1751`);
    - Gruppenrückzug und Gruppenverhandlung (`engine.js:178/185/816/907`, `action_input.js:476/484`, `planner.js:1249`);
    - Beuteausschluss (`loot.js:102`);
    - Kampfprompt „Positions (one shared line)“ und Gruppenauflösung (`context.js:431/1040`).
- **Echte Regeländerungen bei Solokämpfen auf der Linie:**
  - Ein Gegner, der vor Alaric flieht, wäre mit einem Wurf weg und würde nicht mehr über die Bänder zurückweichen.
  - Ein Schritt „näher“ ohne Fokus löst Alaric von einem bereits gebundenen Gegner. Im relativen Modell bleibt dieser ENGAGED, weil das Band bei 0 begrenzt wird.
  - Am Linienrand wird ein Schritt verweigert, wo heute das Band bei LONG begrenzt wird.
  - Der Kampfprompt wechselt für jeden Kampf.
  - Das sind Kampfregel- und Modellvertragsänderungen für den häufigsten Kampftyp und gehen über den Auftrag „keine Balanceänderung“ hinaus.

### 4.3 Messung [M]

Eine Wegwerfkopie von `e8f4cf8c` (nicht committet, kein Branch, keine Modellanfrage) schaltet die Linie für jeden Kampf ein: `if (members.length || c)` in `initEncounter`. Danach liefen beide Stände mit dem Batch-Korpus, und die Linienvariante wurde direkt gegen die Ausgabe des unveränderten Stands verglichen.

| Vergleich | Ergebnis |
|---|---|
| unverändert gegen aktive Referenz | 508 abweichend, 257 offen (bestehend, §1) |
| Linie überall gegen aktive Referenz | 530 abweichend, 335 offen (205 `state:mechanical`) |
| **Linie überall gegen unveränderten Stand** | **202 von 2.235 Fällen abweichend** (162 `state:mechanical`, 40 `diagnostic`), in allen zehn Kampagnen. 134 betreffen `encounter.started`, 40 `outcome.recorded`. **28 Spielerzüge beginnen nicht mehr** (`turn.begun` fehlt, z. B. weil ein Schritt jetzt am Rand oder an der Seitenwahl scheitert). |

- Die naive Umschaltung trägt zusätzlich Gruppenlogik in Solokämpfe, etwa Fortschrittsschlüssel je Teilnehmer (`pp_keys.fight:enc…:pc:…`).
- Eine sauber entkoppelte Umsetzung hätte daher weniger Abweichungen.
- Die verbleibenden Abweichungen wären jedoch **beabsichtigte Regeländerungen**, die nach [01](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie--verbindlich-seit-02122026) einzeln mit Fingerabdruck abgenommen werden müssten:
  - Schrittverhalten, Flucht und Rand;
  - Kampfprompt;
  - Gruppenauflösung.
- Hinzu kämen die Prompt- und Pfadänderungen im Modern-Korpus.

### 4.4 Bewertung relativ zu den geplanten Änderungen

| Punkt | braucht die Linie in Solokämpfen? |
|---|---|
| P01 Annäherung ohne Pflichtziel | **nein.** Vor dem Kampf bewegt `approachedBy` die sichtbaren Gegner. Im Kampf bewegt `repositionPc` alle Gegner; auf der Party-Linie funktioniert `projectedStep`, solange alle Gegner auf einer Seite stehen. |
| P02 Flächenangriff mit Annäherung ohne Fokus | **nein.** Bewegung, Anker und Band werden in beiden Geometrien getrennt behandelt. |
| P04 Sprint vor Kampfbeginn | **nein.** Vor dem Kampf gibt es nur Szenenbänder ohne Seitenwissen; die Linie existiert erst im Kampf. |
| P05 Startpositionen der Begleiter | **nein**, betrifft nur `startLine` mit Mitgliedern |
| P06 vorübergehende NPC-Hilfe | **ja, aber nur für Kämpfe mit Helfer.** Ohne Linie kämpft ein Verbündeter nicht (§0). |

- **Synergie:** Nur P06 braucht die Linie. Dort wird sie ohnehin gebaut: beim Kampfbeginn mit Helfer über `startLine` und bei einem Beitritt mitten im Solokampf durch Überführung des laufenden Kampfes auf die Linie. Dafür trennt P06 den Helferstatus von der Party-Teilnahme (§6, P06).
- **Mehraufwand von P03 darüber hinaus:**
  - alle Solokämpfe umstellen;
  - die rund 80 Prüfstellen vollständig in „Geometrie“ und „Gruppe“ trennen;
  - die Gruppenlogik für Solokämpfe neutralisieren;
  - das Gegnerverhalten bei Flucht und Rand neu festlegen (eine Kampfregeländerung);
  - den Kampfprompt für alle Kämpfe ändern;
  - etwa 100–200 Batch-Abweichungen und die betroffenen Modern-Fälle einzeln abnehmen.
- Das ist **hoher Aufwand** mit **erheblichem Regressionsrisiko**. Es berührt den häufigsten Kampftyp und kollidiert mit der Vorgabe „keine Balanceänderung“.

### 4.5 Entscheidung

**P03 bleibt zurückgestellt; der Fachplan plant die 34 übrigen Punkte.**
- Die Entscheidung trifft der Fachplan nach den vom Nutzer gesetzten Kriterien. Die Implementierungsfreigabe bleibt beim Nutzer.
- ENT-307 bleibt damit in Kraft: Solo- und Gruppengeometrie werden erst später vereinheitlicht, nach fachlicher Klärung der Bewegung und Grenzen.
- **Vorbereitung ohne Mehrkosten:**
  - P06 führt die Trennung zwischen Linie (Geometrie) und Gruppenteilnahme an genau den Stellen ein, die ein Helfer berührt.
  - Ein späteres P03 kann darauf aufbauen.
  - Diese Trennung ist so zu schreiben, dass die Solokämpfe ohne Helfer bitgleich bleiben. Der Batch-Korpus muss für Kämpfe ohne Helfer unverändert sein (§9).
- **Wiederaufnahme** nur mit ausdrücklichem Nutzerbeschluss, sinnvoll nach einem Spieltest mit P01/P02/P04–P06. Dann als eigener Patch mit:
  1. vollständiger Trennung von Geometrie und Gruppenlogik;
  2. Festlegung der Solo-Flucht- und Randregeln als Kampfregel;
  3. eigener Replay-Abnahme.

---

## 5. Zielarchitektur des Patches

Der Patch führt keine neue Architektur ein. Er stärkt fünf bestehende Linien:

1. **Engine bucht, was sie entscheidet, und zwar einmal und mit stabiler Referenz.**
   - Bezahlte Heilung (P11): bei Erfüllung der Leistung, gebunden an die Leistungsreferenz `service.granted`/`service.fulfilled`.
   - Gildenverwahrung (P12): bei der Abgabe, an der Forderung `party.claim`.
   - Regeneration (P14/P15): bei Rast und Reise, mit Bruchteilsübertrag.
   - Passivannahme (P16): über den Befehl.
   - Jedes Mal folgt das Modell der gebuchten Zeile und erfindet keine eigenen Werte. Ein Extraktorwert für dieselbe Sache wird abgewiesen.
2. **Ein Vorschau- und Ausführungspfad.**
   - Annäherung, Sprint und Flächenanker (P01, P02, P04) rechnen Vorschau und Buchung mit derselben Funktion: `approachedBy`/`sceneStep` vor dem Kampf, `projectedStep`/`attackAction({validateOnly})` im Kampf.
   - Das HUD misst nichts selbst.
3. **Gleiche Linie für Gruppen und Helfer.**
   - P05 und P06 nutzen `startLine` und `addCombatant` mit Linie.
   - Neu ist der Helferstatus `enc.helpers`. Er ist getrennt von `enc.participation`: Teilnahme an XP, Beute und Party gibt es nur für Party-Mitglieder.
4. **Identität mit Beleg statt Namensgleichheit.**
   - P17 hebt die exakte Namensübereinstimmung und die bekannte ID auf dieselbe Belegstufe wie Kurznamen (ENT-323/333).
   - P17 verdrahtet `distinct_from` wieder.
   - P18 senkt die Kollisionsrate durch einen Namenspool.
   - P19–P22 präzisieren Abgänge, Namenswissen, Erinnerungsquellen und Todeslesung mit den vorhandenen Lesern.
5. **Spieleranzeige getrennt von Modellanweisung.**
   - P23–P30 und P13 ändern nur, was der Spieler sieht. Originaleingabe, IR, Autorisierung, Modellkontext, Replay und Revision bleiben unverändert.
   - Ausnahme ist P27: Dort bekommt die HUD-Nachricht selbst einen natürlichen Text, die typisierte Auswahl bleibt die Autorität.

**Ereignis- und Fold-Grundsätze für alle Punkte:**
- Jede neue Buchung ist ein Event im Turn-Record. Verwendet werden vorhandene Eventtypen (`resource.changed`, `coin.changed`, `party.claim`, `service.fulfilled`, `object.created`, `scene.left`, `development.*`).
- Wo nötig, kommen ein Feld oder ein neuer Grund (`why`) hinzu, aber keine neue Zustandsstruktur außer `enc.helpers` und `party.claims[*].custody`.
- Swipe, Edit, Regenerate und „Erneut übernehmen“ verwerfen und erzeugen diese Events wie jede andere Buchung.
- Abgeleitete Auswahlen speichern keinen eigenen Zustand: die Namensvorschläge (P18) und die Archivfilter (P29).
- Keine Migration: Alte Spielstände müssen den neuen Build nicht laden (§0 Kompatibilitätsentscheidung).

---

## 6. Arbeitspakete AP1–AP7 mit allen Punkten

Jeder Punkt folgt demselben Raster:
- **Ausgangslage**, **Codepfade**, **Ziel**, **Lösung**;
- **Grenzen/Schutz** (Grenzen und Schutzfälle);
- **Wechselwirkung**, **Tests**, **Aufwand/Risiko**;
- **Offen** (offene Fragen).

Aufwand S = klein (bis etwa ein Arbeitstag inklusive Tests), M = mittel (mehrere Tage), L = groß. Dateipfade beziehen sich auf `avereth-engine/` am Produktstand `e8f4cf8c`.

### AP1 – Kampf

#### P01 – Annäherung ohne Pflichtziel

- **Ausgangslage:** Bei „Näher gehen“ verlangt das HUD ein Ziel (`action_input.js:486`, `needsTarget: dir==='closer'`). Im User29-Fall mit Späher und Speerträger musste der Spieler deshalb einen Gegner wählen, obwohl er an beide heran wollte [O]. Die Engine kann es schon: Vor dem Kampf bewegt `approachedBy` ohne Ziel alle sichtbaren Gegner. Vor #97 wären beide Späher ENGAGED gewesen, vor #109 A → ENGAGED und B MEDIUM → SHORT [R].
- **Codepfade:**
  - HUD und Composer: `action_input.js:405–490` (Bewegungsaktionen, `projectedStep` auf der Linie).
  - Vor dem Kampf: `v4/scene_handles.js:90–125` (`approachedBy`, `sceneStep`).
  - Im Kampf: `combat.js:826` (`repositionPc`), `party_line.js:27–41` (`projectedStep`, Seitenwahl).
- **Ziel:** „Näher gehen“ und „Zurückweichen“ funktionieren mit und ohne Ziel. Ohne Ziel gilt die bestehende Regel:
  - vor dem Kampf: alle sichtbaren taktischen Gegner, sonst die übrigen taktisch Anwesenden;
  - im relativen Kampf: alle lebenden Gegner;
  - auf der Linie: die eine Richtung, in der Gegner stehen.
  - Stehen auf der Linie Gegner auf beiden Seiten, bleibt die Zielwahl Pflicht. Das HUD sagt dann „Richtung wählen: Gegner links oder rechts“.
- **Lösung:**
  - `needsTarget` für `closer` entfällt. Es bleibt nur auf der Linie gesetzt, wenn `projectedStep(enc,'pc','closer',null)` die Seitenwahl verlangt.
  - Die Vorschau ruft dieselben Funktionen auf wie die Buchung (`approachedBy`/`sceneStep` bzw. `projectedStep`). Sie zeigt etwa „rückt Späher (MEDIUM → SHORT) und Speerträger (LONG → MEDIUM) näher“.
  - Die Ziel-Auswahlliste bietet „(alle sichtbaren Gegner)“ als ersten Eintrag.
- **Grenzen/Schutz:**
  - Unbeteiligte neben den Gegnern bleiben stehen (bestehende Regel in `approachedBy`).
  - Keine Bewegung außerhalb taktischer Szenen: ohne taktische Anwesende kein gebuchter Schritt, nur Erzählung.
  - Ein ausdrücklich gewähltes Ziel bleibt erhalten. Freitext „ich gehe auf den Späher zu“ bleibt unverändert, der Planner setzt das Ziel.
- **Wechselwirkung:** P02 (Annäherung beim Flächenangriff), P04 (Sprint nutzt dieselbe Zielregel), P24 (Zusammenfassung).
- **Tests:**
  - HUD-Composer: kein Pflichtziel, Vorschau gleich Buchung (Schnappschuss der Bänder vor und nach), beidseitige Linie erzwingt Ziel.
  - Engine-Regression mit dem User29-Zustand vor #97 und #109.
  - `trade_hud`/`hud_matrix` im isolierten ST für die Bewegungsknöpfe.
- **Aufwand/Risiko:** S / gering. Reine HUD- und Composeränderung, die Enginepfade bestehen.
- **Offen:** keine.

#### P02 – Annäherung mit Flächenangriff ohne Fokus

- **Ausgangslage:** Beim Cleave-Fall wurde „Näher gehen → Cleave“ mit dem Angriffsziel als Bewegungsziel gebaut. Bewegung und Anker waren vermischt [O][B].
  - Seit U28-02 gibt es die Wahl zwischen festem Band und Gegner als Anker (`expected_band`, `singlePcAction`, `combat.js` ab 1572).
  - Die Bewegungsrichtung ist aber an den Anker gebunden (`action_input.js:452`: `projectedStep(enc,'pc','closer',s.target)`).
- **Codepfade:**
  - `action_input.js:440–460` (Vorschau des Bands nach dem Schritt).
  - `v4/scene_handles.js:130–145` (Flächenband mit Bewegung) und 230–240 (`areaCaught` mit Bewegung).
  - `combat.js:464–512` (Angriff mit Bewegung auf der Linie, `move`/`moveTarget`/`focus`) und ab 1572 (Bandprüfung).
- **Ziel:** Drei getrennte Entscheidungen, jede sichtbar:
  1. **Bewegungsrichtung** (näher, weg, keine) mit optionalem Bewegungsziel;
  2. **Angriffsanker** (ein Gegner);
  3. **festes Band** (U28-02).
  - Ohne Bewegungsziel gilt P01.
  - Ein ausdrücklich gewähltes Bewegungsziel wird nie still entfernt oder durch den Anker ersetzt.
  - Die Vorschau zeigt genau die Bänder und Getroffenen, die die Engine bucht.
- **Lösung:**
  - IR-Felder: `move`, `move_target` (null erlaubt) und `target` als Anker plus `expected_band` sind schon vorhanden. Der Composer setzt `move_target` nur, wenn der Spieler eines wählt.
  - Die Vorschau berechnet das Band nach dem Schritt mit `projectedStep(enc,'pc',dir,move_target)` statt mit `s.target`. Vor dem Kampf nutzt sie `approachedBy({move, moveTarget})`.
  - `expected_band` wird aus dieser Vorschau gesetzt.
  - Die Engine prüft weiter mit `singlePcAction`. Bei `BAND_LOST` bleibt die bestehende Meldung.
- **Grenzen/Schutz:**
  - Keine neue Kampfmechanik, keine Änderung an Initiative, Reichweite oder Ressourcen.
  - Flächenangriffe treffen weiterhin nur Gegner oder ausdrücklich Angegriffene (`caughtBy`, `areaLegal`).
- **Wechselwirkung:** P01, P23 (Hinweistext), P24 (Zusammenfassung nennt den Anker).
- **Tests:**
  - Rot/Grün: Flächenangriff mit Annäherung ohne Bewegungsziel (zwei Gegner in verschiedenen Bändern).
  - Ausdrückliches Bewegungsziel bleibt erhalten.
  - Vorschau gleich Ausführung (Getroffene und Bänder) vor und im Kampf.
  - Relevante Modern-Replays mit HUD-Kampfaktionen.
- **Aufwand/Risiko:** S–M / gering bis mittel. Vorschau und Ausführung müssen dieselbe Funktion nutzen, sonst entsteht neue Abweichung.
- **Offen:** keine.

#### P04 – Sprint vor Kampfbeginn

- **Ausgangslage:**
  - Der Sprint gibt es nur im Kampf oder bei `pending_combat` (`engine.js:364`; sonst Hinweis „Kein Kampf: Sprint ist eine Kampfaktion“).
  - `sprintAction` (`combat.js` ab 891) bucht zwei Schritte als ganzen Zug, ohne Angriff, ohne Flucht und ohne Gelegenheitsangriff (ENT-381).
  - Der Spieler wollte vor dem Kampf schnell an weit entfernte Gegner heran (User29) [B].
- **Codepfade:** `engine.js:355–368` (Kommando-Mapping), `v4/scene_handles.js` (`sceneStep`), `combat.js:891–935` (`sprintAction`), `action_input.js:488` (Sprintknopf nur bei `state.encounter`).
- **Ziel und festgelegte Regeln:**
  1. **Verfügbarkeit:**
     - Außerhalb eines Kampfes nur, wenn mindestens ein **taktisches Ziel** anwesend ist. Das sind die anwesenden, sichtbaren, nicht toten Wesen mit Band, die `tacticalHere(state,{friendly:false})` liefert, oder ein ausdrücklich genanntes anwesendes Wesen nach der `sceneStep`-Regel.
     - Kein Sprint für Reisen, Wege oder Personen ohne taktische Bedeutung. Dort bleibt es Erzählung, mit der Notiz „Kein taktisches Ziel: Laufen wird erzählt, nichts gebucht“.
  2. **Wirkung:**
     - Zwei Szenenschritte nach der P01-Regel (mit oder ohne Ziel), als ganze Handlung.
     - Kein Angriff, kein Skill und kein Trank im selben Zug, damit es **keine doppelte freie Kampfaktion** gibt. „Sprint plus Angriff“ wird verweigert mit der Notiz „Sprint ist die ganze Handlung; Annäherung plus Angriff ist ein Schritt“.
     - Die bestehende Annäherung mit Angriff vor dem Kampf (ein Schritt plus Angriff, N5 B, ENT-421) bleibt der Weg zum Angreifen.
  3. **Maximaler Restschritt:**
     - Höchstens zwei Bänder, nie über ENGAGED hinaus.
     - Erreicht schon der erste Schritt das Ziel, wird vor dem Kampf genau ein Schritt gebucht, mit der Notiz „Ein Schritt reicht bereits“. Außerhalb des Kampfes kostet das nichts. Im Kampf bleibt die bestehende Verweigerung `SPRINT_SHORT`.
     - Ohne Ziel zählt der nächste Gegner. Der Sprint endet, sobald einer ENGAGED ist.
  4. **Wahrnehmung:**
     - Ein Sprint ist nicht leise. Sprintet Alaric auf Wesen zu, die ihn nicht bemerkt haben (`scene.awareness` ≠ `aware`), werden diese als `aware` gebucht, und zwar nur die Ziele des Sprints.
     - Ein nachfolgender Angriff ist damit kein Hinterhalt. Das verhindert die Lücke „ungesehen heransprinten und kritisch treffen“.
  5. **Übergang in den Kampf mitten in der Bewegung:**
     - Die Engine bucht beide Schritte vor der Erzählung. Ein Sprint ohne Angriff beginnt selbst keinen Kampf.
     - Reagiert ein Gegner in der Antwort mit einem Angriff, entsteht der Kampf wie heute aus seiner Festlegung, mit den Bändern **nach** dem Sprint.
     - Alarics Sprint war seine Handlung dieses Spielerzugs. Im eröffneten Kampf erhält er seinen ersten Zug regulär in der Initiativereihenfolge, ohne zusätzlichen freien Schritt.
     - Steht schon ein Kampf bevor (`pending_combat`) oder läuft einer, gilt der bestehende Kampfsprint unverändert.
  6. **HUD:** Der Sprintknopf erscheint auch vor dem Kampf, wenn Regel 1 erfüllt ist, mit optionalem Ziel und Vorschau beider Schritte. Im Kampf bleibt er wie bisher.
- **Lösung:**
  - Im Kommando-Mapping wird `sprint` ohne Kampf zu `{kind:'scene_sprint', dir, target}`.
  - Neuer Engine-Helfer `sceneSprint(state,{dir,target})` ruft `sceneStep` zweimal auf einer Kopie auf und prüft beide Schritte. Er bucht die Bandänderungen wie die bestehende Annäherung (`scene.positions` über die vorhandenen Positionsevents) und setzt die Wahrnehmung über den bestehenden `aware`-Pfad.
  - Der Narrator erhält „SPRINT — resolved: … now SHORT“.
- **Grenzen/Schutz:**
  - Kein Sprint in Dungeonfluren ohne Ziel, keine Reisebeschleunigung, keine Zeitbuchung über die Szene hinaus.
  - Keine Bindung, kein Abfangen, kein Gelegenheitsangriff (S3-A bleibt).
  - Kein neuer Wahrnehmungswurf. Verborgene oder ungesehene Wesen sind keine Ziele.
- **Wechselwirkung:** P01 (Zielregel), P24 (Meldung), U28-03 (Standardband MEDIUM für neue Kreaturen ohne Band bleibt Ausgangspunkt).
- **Tests:**
  - Rot/Grün: Sprint vor dem Kampf mit und ohne Ziel (LONG → SHORT).
  - Ein Schritt reicht (SHORT → ENGAGED, eine Buchung).
  - Kein taktisches Ziel: nichts gebucht.
  - Sprint plus Angriff: verweigert.
  - Unbemerkte Ziele werden `aware`, danach kein Hinterhalt.
  - Kampfsprint unverändert, folgender Kampfbeginn mit den Bändern nach dem Sprint.
  - Swipe und Regenerate verwerfen die Schritte.
  - HUD-Sichtbarkeit.
- **Aufwand/Risiko:** M / mittel. Eine neue Kommandoart vor dem Kampf; Planner-Vertrag prüfen: „sprint“ ist im Vokabular, die Regel „nur im Kampf“ ändert sich (Modern-Replays).
- **Offen:** keine. Die Wahrnehmungsregel (Punkt 4) ist eine Festlegung dieses Plans und von GPT prüfbar.

#### P05 – Startpositionen der Begleiter auf der Party-Linie

- **Ausgangslage:**
  - `startLine` setzt jeden Nicht-PC auf `+Band`, auf dieselbe Seite wie die Gegner. Nur `formation === 'rear'` steht auf der Gegenseite (`party_line.js:9–11`).
  - Ein Begleiter auf SHORT zu Alaric landet zwischen Alaric und einem Gegner auf MEDIUM. Ein Begleiter auf MEDIUM landet **neben** einem Gegner auf MEDIUM („hinter dem Eber“) [C][B].
  - `formation` kennt `front` und `rear` (`party.js:13`), `startLine` wertet nur `rear` aus.
- **Codepfade:** `party_line.js:5–14`, `combat.js:216–223` (`initEncounter`), `combat.js:240–250` (`addCombatant` für später dazukommende Mitglieder: `line.x.pc + Band`).
- **Ziel und festgelegte Standardregel** (Formation und etablierte Lage zuerst, sonst sinnvoller Standard):
  1. `formation: 'rear'` → x = −1, wie bisher.
  2. `formation: 'front'` → einen Schritt vor Alaric in Richtung der Gegner, x = +1, höchstens bis zur Position des nächsten Gegners.
  3. Ohne Formation und mit etabliertem Band ENGAGED oder SHORT zu Alaric oder ohne Band → **neben Alaric**, x = 0.
  4. Ohne Formation und mit etabliertem Band MEDIUM oder LONG zu Alaric → **hinter Alaric** im etablierten Abstand, x = −Band. Der etablierte Abstand zu Alaric bleibt erhalten, ohne den Begleiter in die Gegnergruppe zu stellen.
  5. Ein Begleiter, den die Erzählung im selben Zug ausdrücklich bei einem bestimmten Gegner festgelegt hat, steht bei diesem Gegner. Gemeint ist ein typisierter `position`-Beleg mit Bezug auf diesen Gegner.
  - Gegner bleiben auf `+Band`.
  - Dieselbe Regel gilt in `addCombatant`, wenn ein Mitglied während des Kampfes dazukommt. Der Schritt-5-Beleg gilt auch dort.
- **Grenzen/Schutz:**
  - Keine Seitenerkennung aus Prosa: Nur Formation und typisierte Positionszeilen zählen.
  - Keine neue Formation.
  - Spätere Bewegung, `lineTarget`, Schutz- und Taktikaufträge bleiben unverändert.
- **Wechselwirkung:** P06 verwendet dieselbe Regel für Helfer. Die P03-Rückstellung ist davon unberührt.
- **Tests:**
  - Rot/Grün: Begleiter auf MEDIUM steht nicht neben dem Gegner.
  - `front` und `rear`.
  - Beitritt während des Kampfes.
  - Bestehende Party-Kampftests: Erwartungen nur dort ändern, wo die Startposition die fachlich gewollte Ursache ist; im Testkommentar begründen.
  - Batch- und Modern-Fälle mit Party-Kampf einzeln abnehmen.
- **Aufwand/Risiko:** S / mittel. Klein im Code, aber jeder Party-Kampf beginnt anders; das erzeugt Replay-Abweichungen in den Party-Korpora.
- **Offen:** keine.

#### P06 – Vorübergehende NPC-Kampfhilfe ohne Party

- **Ausgangslage:**
  - Ein Verbündeter außerhalb der Party kämpft nicht. `npcTurn` gibt ihm keinen Kampfzug, nur `asideTurn` („keeps out of the fight“), denn der Kampfzweig verlangt `enc.line` und `participation[npcId]` (`combat.js:1166–1193`, 1211) [C].
  - Die Kampfhaltung `ally` existiert und verlangt eine Zusage in eigenen Worten oder eine Tat (`world.js:868–910`, `STANCE_PLEDGE`, `attackCommitted`). Sie wirkt im Kampf aber nur als Seite, nicht als Handeln.
- **Codepfade:**
  - Beitritt: `engine.js:745–790` (Kampfstart und Beitretende), `addCombatant` (`combat.js:226–258`), `initEncounter` (`combat.js:175–225`).
  - Verhalten: `npcTurn`, `npcAct`, `lineTarget`, `actorFlight`, `terminal`.
  - Abschluss: `endEncounterEvents` (`combat.js:1800ff`), `engine.js:1019–1070` (Ressourcen am Kampfende).
  - Beute: `v4/loot.js:102/215`.
  - Haltung: `world.js:868–910`.
  - NPC-Entscheidung: der bestehende Entscheidungsaufruf für Einladungen in `party_actions.js` (`decision`).
- **Ziel:** Ein anwesender NPC kann Alaric in **einem** Kampf beistehen:
  - **Ausdrückliche Absprache:** Alaric bittet um Hilfe (Freitext oder Party-Reiter „um Kampfhilfe bitten“). Der NPC entscheidet über den bestehenden NPC-Entscheidungsaufruf selbst: annehmen, ablehnen oder Bedingung. Kein Automatismus.
  - **Autonome Teilnahme:** Die Antwort zeigt eine eigene Tat des NPC gegen Alarics Gegner oder eine nicht verneinte Zusage in eigenen Worten. Das ist die bestehende Haltung `ally` mit Beleg. Freundlichkeit oder bloße Anwesenheit genügen nie.
  - Der NPC kann ablehnen und sich jederzeit zurückziehen.
- **Lösung:**
  1. **Helferstatus:**
     - `enc.helpers[id] = {from, to, via:'agreement'|'stance', evidence}`, getrennt von `enc.participation`.
     - `npcTurn` behandelt `participation[id] || helpers[id]` gleich für Zielwahl (`lineTarget`), Angriff, Bewegung und Flucht.
     - `participation` bleibt Party-Mitgliedern vorbehalten (XP-Anteile, Beute, Fortschritt, Gruppenbefehle).
  2. **Geometrie:**
     - Kampf mit Helfer heißt immer Linie. Beginnt der Kampf mit Helfer, erzeugt `initEncounter` die Linie (`startLine` mit dem Helfer als Linienmitglied nach der P05-Regel).
     - Tritt ein Helfer einem laufenden **Solokampf** bei, wird der Kampf einmalig auf die Linie überführt:
       - x jedes Kämpfers = `+bandIndex(current.band)`, Alaric = 0;
       - der Helfer nach P05, bei einer Tat gegen einen bestimmten Gegner im Nahkampf an dessen Position;
       - `projectBands`.
     - Ab da gelten die Linienregeln (Flucht als Wurf, Rand) für den Rest dieses Kampfes. Das ist die bestehende Regel für Kämpfe mit Verbündeten.
     - Solokämpfe ohne Helfer bleiben unverändert (§4.5).
  3. **Eigene Ressourcen:**
     - Der Helfer kämpft mit seinem eigenen Bogen (`combatantOf` aus seiner Entität; `materialise`, falls er noch keinen Bogen hat, wie bei Party-Mitgliedern).
     - HP, MP und STA schreibt das Kampfende zurück, auf demselben Weg wie bei Mitgliedern (`engine.js:1046–1067`, Bedingung `participation || helpers`).
     - Keine Ausrüstung oder Tränke aus Alarics Besitz.
  4. **Austritt:**
     - Eigene Flucht- oder Rückzugsentscheidung (bestehendes `npcDecide`, `actorFlight`).
     - Eine Haltung `stand_down` mit Beleg in der Antwort.
     - Oder Alarics Flucht: Kampfende für Alaric; der Helfer bleibt am Ort, seine Werte bleiben gebucht.
     - Ein gegnerischer Seitenwechsel bleibt nur über die bestehende `hostile`-Haltung möglich.
  5. **XP, Beute, Auftrag** (einfache Festlegung, keine Nutzerfrage nötig):
     - Der Helfer erhält **keinen** XP-Anteil und keinen Fertigkeitsfortschritt aus Alarics Kampf, keinen Beuteanteil und keine Forderung.
     - Alaric erhält XP und Beute wie im Solokampf.
     - Von Helfern besiegte Gegner zählen für Alarics Auftrag wie Siege von Party-Mitgliedern (bestehende Zählung über `enc.defeated`).
     - Eine **vereinbarte Bezahlung** des Helfers ist gewöhnlicher Handel oder ein Geschenk und keine Forderung des Party-Systems.
  6. **Keine dauerhafte Party, kein dauerhafter Anteilsvertrag:**
     - Mit dem Kampfende entfällt `enc.helpers`.
     - Die Haltung `ally` bleibt als Weltgedächtnis (Haltungsnotiz), begründet aber keinen automatischen Beitritt im nächsten Kampf. Dort braucht es eine neue Absprache oder einen neuen Beleg.
  7. **Absprache vor und während des Kampfes:**
     - Vor dem Kampf: Die angenommene Bitte hält bis zum nächsten Kampf an diesem Ort und in dieser Szene, längstens bis zum Szenenwechsel. Dann tritt der NPC mit dem Kampfbeginn bei.
     - Während des Kampfes: Die Bitte ist Alarics Zug (wie die Taktikanfrage im Party-Kampf). Der NPC entscheidet im selben Zug über den bestehenden Aufruf; bei Annahme tritt er in seiner Initiative bei.
- **Grenzen/Schutz:**
  - Keine neue Modellrolle und kein dauerhafter Modellprozess.
  - Ein Toter, ein Bewusstloser, ein Abwesender oder ein Wesen, das Alaric nicht bemerkt hat, tritt nicht bei.
  - Kein Beitritt allein durch hohe Haltungszahl, keine Bindung an Party-Befehle (`coordinate` gilt nur für Mitglieder).
  - Helfer werden von Flächenangriffen Alarics weiterhin nur getroffen, wenn sie im Bereich stehen; Freund-Feind-Regeln unverändert.
  - Kein Helfer in Party-Abstimmungen.
- **Save, Load, Revision:**
  - `enc.helpers` ist Teil des Kampfzustands und wird über die Kampfevents gefaltet.
  - Die Absprache vor dem Kampf ist ein Event (`helper.agreed` als neuer Eventtyp oder ein Feld am bestehenden Absprache-Event der NPC-Entscheidung). Die Wahl trifft die Umsetzung; beide sind revisionssicher.
  - Swipe, Edit und Regenerate verwerfen Beitritt und Absprache.
- **Wechselwirkung:** P05 (Positionsregel), §4 (Trennung Geometrie/Gruppe nur hier), U28-03/17 (ACTIVE SCENE), P34.
- **Tests:**
  - Rot/Grün: Ein Verbündeter mit Tatbeleg kämpft (heute: Zurückhalten).
  - Absprache angenommen, abgelehnt, mit Bedingung (Mock-Antworten des Entscheidungsaufrufs).
  - Beitritt mitten im Solokampf mit Überführung auf die Linie.
  - Flucht des Helfers; `stand_down`; Alarics Flucht.
  - XP, Beute und Auftrag zählen nach Festlegung 5.
  - Keine Partyfolgen, kein Beitritt aus Freundlichkeit.
  - Save, Reload, Swipe.
  - **Schutztest:** Solokämpfe ohne Helfer sind im Batch-Korpus bitgleich.
- **Aufwand/Risiko:** L / mittel bis hoch. Der größte Einzelpunkt. Er berührt Kampfstart, Kampfverhalten, Kampfende und Ressourcen und ist streng auf Kämpfe mit Helfer begrenzt.
- **Offen:**
  - Die Festlegungen in Punkt 5 und Punkt 7 sind Vorschläge des Plans und von GPT prüfbar.
  - Die Variante „Helfer erhält einen XP-Anteil“ wäre nur mit eigener Nutzerentscheidung sinnvoll und ist nicht nötig.

### AP2 – Handel

#### P07 – Angebotsbedingung je Klausel

- **Ausgangslage:**
  - `openConditionNear` sucht `OPEN_CONDITION` im ganzen Satz (`finance_evidence.js:397ff`, `statement.match(OPEN_CONDITION)`).
  - Im Inn-Satz mit Zimmer, Essen und Stall („… stabling's nothing to you unless …“) machte die Bedingung des Stalls Zimmer und Essen unverbindlich (U29-05/C29-02) [O][R].
  - `clauseOf` trennt die Klauseln richtig. „Room's eight gold if you pay now“ behält seine eigene Bedingung [R].
- **Codepfade:** `v4/finance_evidence.js:164` (`clauseOf`), 397–430 (`openConditionNear`); Verwendung in `v4/world.js` ~4729 und 4937–4952 (`dealTerms`, Bindung je Zeile).
- **Ziel:** Eine Bedingung bindet ihre eigene Klausel und eine **unmittelbar folgende Klausel, die mit dem Bedingungswort beginnt** („Room's eight gold, if you pay now“). Klauseln anderer Waren im selben Satz bleiben fest.
  - Die bestehende Folgesatzregel bleibt: Ein eigener Folgesatz ohne eigenen Preis kann eine Voraussetzung nennen.
  - Ebenso bleiben Zeitangaben („tomorrow“) und Rückgabeforderungen.
- **Lösung:** In `openConditionNear` ersetzt `clauseOf(raw,start,end)` den Satz `statement`. Die Folgeklausel wird geprüft, wenn sie mit `if|unless|once|when|provided|as long as` beginnt; die Regel bleibt in `CONDITIONAL_IF`. `PRICE_TIMING` und `tradeReturn` bleiben auf dem Satzrest.
- **Grenzen/Schutz:**
  - Keine Lockerung des Finanzlesers: Preiswille, Gegenpartei und Menge bleiben belegpflichtig.
  - Ein Satz mit einer einzigen Ware und Bedingung bleibt bedingt.
  - „Fifty-six copper the lot. The appraiser has to approve first.“ bleibt bedingt (Folgesatz).
- **Wechselwirkung:** P08 (dadurch wird das Zimmerangebot wählbar), P10.
- **Tests:**
  - User29-Satz (Zimmer fest, Stall bedingt).
  - „X, if Y“ bedingt; Folgesatz-Voraussetzung.
  - Bestehende Finanztests (`finance_evidence`, HANDEL-12-Fälle) unverändert grün.
  - Modern-Replay der Handelsfälle.
- **Aufwand/Risiko:** S / mittel. Zentraler Leser; Replay-Abweichungen in Handelsfällen sind zu erwarten und einzeln abzunehmen.
- **Offen:** keine.

#### P08 – Handels-HUD: wählbares Angebot als Standard

- **Ausgangslage:** `drawSources` setzt `offers.find(o=>o.bid)?.id || offers[0]?.id || 'inventory'` (`ui_trade.js:135–146`). Bei #72, #77 und #79 war Standard `offer.t70.3` ohne wählbare Zeile (Essen unbestätigt); das feste Zimmer `offer.t76.4` stand an zweiter Stelle [R].
- **Codepfade:** `ui_trade.js:120–170`, `trade_input.js` (`selectableLine`, `offerRows`, `localOffers`).
- **Ziel:**
  - Standard ist das neueste Angebot mit mindestens einer wählbaren Zeile, sonst ein Gebot, sonst das Inventar.
  - Restangebote ohne wählbare Zeile stehen am Ende der Liste und sind gekennzeichnet: „nur Auskunft: nichts davon ist jetzt kaufbar“.
- **Lösung:**
  - Die Sortierung nutzt `offerRows(...).some(r=>r.selectable)`.
  - Die Kennzeichnung kommt in den Optionstext.
  - Die Titelzahl zählt nur wählbare Angebote; Restangebote erscheinen als „+ n Auskünfte“.
- **Grenzen/Schutz:** Keine Änderung an `selectableLine` (feste Bedingungen, Dienstleistungen ohne Bedingung, Gebote, Kanon). Kein Angebot verschwindet.
- **Wechselwirkung:** P07, P09, P13.
- **Tests:** UI-Test mit dem User29-Zustand #77 (Standard = Zimmer); Restangebot gekennzeichnet; `trade_hud` isoliert.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P09 – Hinweis auf Angebote an anderen bekannten Orten

- **Ausgangslage:** `localOffers` filtert Angebote anderer Orte still weg (`trade_input.js:48–50`, `offerLocationWhy` in `trade.js:333–340`). Bei #81 war nur das 10-Gold-Zimmer sichtbar; das 6-Gold-Zimmer `offer.t80.5` lag an einem anderen Ort [R].
- **Ziel:** Unter der Angebotsliste ein ausklappbarer Hinweis, z. B. „Offene Angebote anderswo (2)“, mit Verkäufer (Perspektivname, P13), Ort, Ware und Preis. Ohne Kaufknopf, nur Information.
- **Lösung:**
  - Neuer Selektor `remoteOffers(s)`: offen, nicht Tor oder Gilde, Grund „another offer location“ oder „the seller is not here“, Ort für Alaric bekannt (`places[at].known` nicht `false`).
  - Darstellung im Handelsreiter.
- **Grenzen/Schutz:**
  - Kein ortsübergreifender Kauf. Die Kaufprüfung `offerAvailability` bleibt.
  - Keine unbekannten Angebote: nur Angebote, die Alaric selbst gehört hat, also gebuchte `offer`-Events.
  - Keine Angebote anderer Gildenhallen.
- **Wechselwirkung:** P08, P13, P28 (Ortsname).
- **Tests:** UI-Test mit dem User29-Zustand #81 (Hinweis zeigt `offer.t80.5`); Kaufversuch anderswo bleibt verweigert.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P10 – Preise ohne wiederholte Währung

- **Ausgangslage:**
  - „Room's eight gold, dinner's two on top of that“: „two“ ohne „gold“ wird als `currency_missing` nicht bestätigt [R].
  - `moneyLiteral` nimmt die Münze aus dem eigenen Satz oder aus `scope || within` des Angebots (`finance_evidence.js:225–245`).
  - Zitiert die Zeile nur ihren eigenen Teil, fehlt „gold“.
- **Ziel:** Eine bloße Zahl übernimmt „gold“ aus der **zusammenhängenden Rede desselben Sprechers** im selben Angebot, wenn alle folgenden Bedingungen gelten:
  1. Eine Geschwisterzeile desselben Angebots nennt dort ausdrücklich „gold“.
  2. Keine andere Münze kommt in dieser Rede vor.
  3. Die Zahl ist die einzige in ihrer Klausel.
  4. Ware, Menge, Gegenpartei und Preiswille sind wie bisher belegt.
- **Lösung:** Die Zone in `moneyLiteral` wird auf die Redepassage erweitert (`speechPassages`, schon in `finance_evidence.js`). Das gilt nur, wenn die Zeile zu einem Angebot mit einer Geschwisterzeile in Gold gehört. Das Ergebnis trägt `reason:'currency_from_passage'` für die Diagnose.
- **Grenzen/Schutz:**
  - Keine allgemeine Lockerung.
  - Keine Zahl aus Erzählertext oder einer anderen Person.
  - Silber oder Kupfer in der Passage → weiter `other_coin`.
  - Mehrere Zahlen in der Klausel → unvollständig.
  - Brüche nach ENT-359.
- **Wechselwirkung:** P07 (gleiche Inn-Sätze), P08.
- **Tests:**
  - User29-Satz (Essen 2 Gold bestätigt).
  - Gegenbeispiele: Zahl ohne Geschwister-Gold, andere Sprecherin, Silber in der Passage, zwei Zahlen.
  - Finanztests grün; Handels-Replays abnehmen.
- **Aufwand/Risiko:** S–M / mittel. Finanzleser; nur mit strengen Gegenbeispielen.
- **Offen:** keine.

#### P11 – Deterministische bezahlte Heilung (E3: 30 % MaxHP)

- **Ausgangslage:**
  - Der Kauf bucht `service.granted` (`trade.js:905–920`).
  - HP gibt es nur über die vom Extraktor gewählte `recover`-Zeile (`world.js` ab 2501): für einen Patienten aus der Party mit bezahlter Heilung in diesem Zug, für Alaric bei Rast oder einer Leistung dieses Zuges.
  - In User29 fehlte die Zeile: Kauf in #151 (Zug 65), Erzählung in #152, kein HP-Zuwachs [O].
  - `service.fulfilled` existiert und erfüllt Leistungen stückweise (`domain.js:285–296`).
- **Ziel:** Eine bezahlte Behandlung heilt den Patienten genau einmal um `floor(MaxHP × 0,30)`, höchstens bis zum Maximum. MaxHP ist der wirksame Höchstwert inklusive Modifikatoren.
  - **Sofortige Behandlung:** Erfüllung im Kaufzug.
  - **Spätere oder vorausbezahlte Behandlung:** Heilung erst, wenn die Leistung als gegeben gebucht wird. Das ist der bestehende Weg `claimsGiven` → `service.fulfilled`.
- **Lösung:**
  1. **Sofort oder später** entscheidet die Engine beim Kauf: sofort, wenn Verkäufer und Patient anwesend sind und die Zeile keine Aufschubangabe trägt. Aufschub heißt `PRICE_TIMING`-artige Wörter wie „tomorrow“, „in the morning“, „when you return“ in `what` oder `said`, oder eine Bedingung. Sonst später.
  2. **Buchung:**
     - Bei sofortiger Behandlung emittiert der Kauf `service.fulfilled {ref:<service id>}` und `resource.changed {id:patient, resource:'hp', value, delta, why:'treatment', service:<ref>}`.
     - Bei späterer Behandlung erzeugt der Reducer-nahe Engineschritt beim ersten `service.fulfilled` dieser Leistung dasselbe `resource.changed`.
     - Jede Heilleistung erhält beim Kauf eine stabile ID. Heute bekommen nur Training oder benannte Patienten eine `id` (`trade.js:910`); künftig alle Heilleistungen.
  3. **Einmaligkeit:** Die Heilung hängt an der Leistungsreferenz. Eine zweite Erfüllung derselben Referenz bucht nichts. Mehrere gekaufte Einheiten: je Zug und Patient eine Behandlung; weitere Einheiten bleiben als Anspruch für später (Festlegung des Plans).
  4. **Extraktor:**
     - Eine `recover`-Zeile für Behandlung dieses Zuges oder einer bereits erfüllten Leistung wird mit dem bestehenden Grund `engine_recovery` abgewiesen. Keine zusätzlichen modellgewählten HP.
     - Spätere Szenen heilen nicht erneut.
     - Rast-, Unterkunfts- und Mahlzeitregeln bleiben unverändert.
  5. **Narrator:** Er erhält „TREATED — engine: Alaric +49 HP (paid treatment by the physicker)“ und schildert die Behandlung. Es gibt kein Heilsubsystem, keine Verletzungsarten und keine Krankheiten.
- **Grenzen/Schutz:**
  - Heiltränke sind Waren und bleiben unberührt.
  - Kein Heilen ohne bezahlte Leistung.
  - Keine Heilung über das Maximum, keine Heilung Toter.
  - Ein Patient aus der Party nur, wenn er anwesend und benannt ist (bestehende `namedPatients`-Regel).
  - Keine Änderung an Preis, Rast-HP oder Tränken.
- **Wechselwirkung:** P14/P15 (Ressourcenpfad), P30 (Systemmeldung), Kanon-Nachzug beim Etappenabschluss.
- **Tests:**
  - Rot/Grün mit dem User29-Zustand vor #151 (HUD-Kauf heilt `floor(165 × 0,30) = 49` und nicht 0).
  - Grenze am Maximum.
  - Spätere Leistung heilt erst bei Erfüllung.
  - Zweite Erfüllung bucht nichts.
  - Extraktor-`recover` derselben Behandlung abgewiesen.
  - Patient aus der Party.
  - Swipe verwirft die Heilung.
  - Fold mit Reload.
- **Aufwand/Risiko:** M / mittel. Engine-Buchung im Kaufpfad und im Erfüllungspfad; Modern-Replays mit Heilkäufen ändern sich.
- **Offen:** keine.

#### P12 – Automatische Gildenverwahrung abwesender Begleiteranteile (E6)

- **Ausgangslage:**
  - `settleQuest` legt Forderungen an und ruft `payClaim` für alle Berechtigten auf (`party_rewards.js:120–165`).
  - `payClaim` verlangt Anwesenheit, Bogen und Gold (`party_rewards.js:103–106`) und scheitert für Abwesende still.
  - Oaks Anteil (`quest.the_old_boar…/npc.woodcutter_oak`, 75 Gold) blieb bis zum Ende offen und erschien als „75 gold owed“ in 36 von 41 Narratorprompts ab #46 [O].
- **Ziel:**
  - Bei der Abgabe behält die Gilde den offenen Betrag jedes abwesenden, lebenden, berechtigten Begleiters automatisch ein und verwahrt ihn.
  - Alaric erhält den Gildenlohn abzüglich der verwahrten Beträge.
  - Die Abrechnung zeigt Gesamtlohn, eigene Auszahlung, direkte Begleiterauszahlungen und verwahrte Anteile. Beispiel: „Gildenlohn 150 · an Alaric 75 · verwahrt für Oak 75“.
  - Ein verwahrter Anteil ist **keine** offene Schuld Alarics mehr.
- **Lösung:**
  1. **Abrechnung in `settleQuest`:**
     - Für jede Forderungszeile mit offenem Rest (`amount − paid`): Ist der Berechtigte anwesend, bezahlt `payClaim` wie bisher. Ist er abwesend, lebt und hat einen Bogen, bucht `party.claim {…, custody:{amount: Rest, by:<Gildenzweig>, since}}`.
     - Die Gildenauszahlung an Alaric (`completeContract`, `guild.js:1033`) mindert sich um die Summe der Verwahrungen. Es ist dieselbe Summe Gold; es entsteht kein Geld.
  2. **Abholung:**
     - Steht der Berechtigte später anwesend in einer Szene in einer Gildenhalle (jeder Zweig), bucht die Engine am Zugende `coin.changed {id: Begleiter, delta: Rest, why:'Guild custody'}` und `party.claim {paid: amount, custody: null}`.
     - Die Engine kennt die Anwesenheit nur aus Alarics Szene, also geschieht die Abholung praktisch beim nächsten gemeinsamen Besuch einer Gildenhalle (Festlegung des Plans). Eine Abholung außerhalb von Alarics Szene wird nicht simuliert.
     - Die Narratorzeile meldet „Oak collects his held share (75) at the Guild“.
  3. **Schutz:**
     - `payClaim` verweigert Zeilen mit `custody`. Alaric kann nicht doppelt zahlen.
     - Vereinbarungen, Festgebühren, halbe Anteile und bereits gezahlte Beträge kommen aus derselben `claim`/`questEntitlement`-Rechnung.
     - Ein Geschenk Alarics an den Begleiter begleicht keine Forderung (bestehende Regel).
- **Grenzen/Schutz:**
  - Keine neue Zahlungsarchitektur, kein Gildenkonto für Alaric, keine Zinsen.
  - Tote Begleiter erhalten keine Verwahrung; ihre Forderung bleibt wie heute, Nachlass ist PARTY-05 und nicht Teil dieses Patches.
  - Keine Migration alter Spielstände mit offenen Schulden.
  - Beliebige Zahlungen Dritter sind keine Forderungsbegleichung.
- **Wechselwirkung:** P30 (Meldung), PARTY-01, ENT-121 (Festgebühr).
- **Tests:**
  - Rot/Grün mit dem User29-Zustand vor #47:
    - Oak abwesend → verwahrt 75;
    - Alaric erhält 75 statt 150;
    - keine offene Schuld im Prompt.
  - Anwesender Begleiter direkt.
  - Festgebühr und halber Anteil.
  - Bereits gezahlte Teilbeträge.
  - Abholung in der Gildenhalle.
  - Doppelzahlung verweigert.
  - Toter Begleiter.
  - Summe Gold vor und nach gleich Gildenlohn.
  - Revision der Abgabe.
- **Aufwand/Risiko:** M / mittel. Geld; nur mit strenger Summenprüfung.
- **Offen:** keine. Der Abholort „jede Gildenhalle“ ist eine Festlegung des Plans und von GPT prüfbar.

#### P13 – Verkäufername statt „SHOP — merchant:“

- **Ausgangslage:** `offerCard` nutzt `state.entities[offer.seller]?.name || 'merchant'` (`items.js:223–233`), also den wahren Namen, auch wenn Alaric ihn nicht kennt, und „merchant“ bei fehlender Entität.
- **Ziel:** In Spieleranzeigen (`display.js:354`, `ui_trade.js:123`) steht der Name, den Alaric kennt, sonst die Rolle, z. B. „SHOP — Bren:“ oder „SHOP — the innkeeper:“. Die Narratorzeile (`commands.js:2748`) bleibt unverändert.
- **Lösung:** `offerCard(…, {perspective:true})` nutzt `personLabel(s,content,id)` wie der Party-Reiter (`ui_trade.js:153`). Der Rückfall ist die Rolle aus dem Szenenhandle.
- **Grenzen/Schutz:** Kein Namenswissen aus der Anzeige; Gilde bleibt „Guild“.
- **Tests:** UI-Test unbekannter und bekannter Verkäufer; Host-Faltung „Warenangebot (n)“ unverändert.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

### AP3 – Regeneration und Passive

#### P14 – STA bei Rast und Schlaf 50 %/h (E4)

- **Ausgangslage:** `rules.recovery.per_hour_pct = {hp:10, mp:15, sta:25}` (`content/rules.json` ~576). `recoveryEvents` rechnet `gain = min(floor(max·pct·minutes/6000), max−now)` (`v4/commands.js:416`). Der Kanon nennt 25 % STA (§ Reise und Skillfortschritt, User15-D1).
- **Ziel:** STA 50 %/h bei Rast und Schlaf. HP 10 % und MP 15 % bleiben.
- **Lösung:** `sta: 50` in `rules.json`. Keine Codeänderung. Der Kanon wird erst beim Etappenabschluss nachgezogen, nach Freigabe und Abnahme.
- **Grenzen/Schutz:**
  - Keine Regeneration im aktiven Kampf.
  - Rastgefahr (WELT-03), Wache und sichere Unterkunft bleiben unverändert.
- **Wechselwirkung:** P15 (Reise), P30 (Meldungstext), P11 (Ressourcenpfad).
- **Tests:**
  - Rast 60 min bei STA 0 von 100 → +50.
  - Rast 30 min → +25.
  - Obergrenze.
  - Bestehende Rasttests mit angepasster Erwartung, begründet durch E4.
  - Replay-Fälle mit Rast einzeln annehmen; die Ursache ist eine Zahl.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P15 – STA 10 %/h gebuchter Reisezeit (E4)

- **Ausgangslage:**
  - `travelManaEvent` (`v4/arrival.js` ~22) rechnet Reise-MP 5 %/h mit Bruchteilsübertrag `sheet.travel_mp_fraction`, für Alaric und mitreisende Begleiter.
  - Reise-STA ist laut Kanon 0.
- **Ziel:**
  - Gebuchte Reiseminuten geben 10 %/h STA, mit eigenem Bruchteilsübertrag `travel_sta_fraction`.
  - Reise-MP bleibt 5 %. Keine Reise-HP.
- **Lösung:**
  - `travelManaEvent` wird zu `travelRegenEvents(resources)` verallgemeinert. Derselbe Pfad und dieselbe Teilnehmerliste gelten für MP 5 und STA 10 aus `rules.recovery.travel_pct`.
  - Das bestehende Ereignis ist `resource.changed {resource, why:'travel', fraction}`.
  - Bruchteile gehen nicht verloren. Bei vollem Vorrat verfällt der Rest wie bei MP.
- **Grenzen/Schutz:**
  - Nur **gebuchte Reiseminuten** der Wegeschritte zählen: kein Gespräch, kein Kampf, keine Wartezeit, keine Rast.
  - Keine doppelte Regeneration derselben Minuten. Rast und Reise sind getrennte Buchungen. Ein Lager während der Reise ist Rast und keine Reise. Die Prüfung gilt für Halt, Abbruch und gekoppelte Wege.
  - Revision einer Reise nimmt auch die STA zurück.
- **Wechselwirkung:** P14, P30.
- **Tests:**
  - 3 h Reise → +30 % STA, MP +15 %.
  - Teilstrecken summieren sich über den Übertrag.
  - Rast während der Reise zählt nur als Rast.
  - Kampf auf dem Weg bucht keine Reise-STA für die Kampfminuten.
  - Abgebrochene Reise nur mit gebuchten Minuten.
  - Fold und Reload des Übertrags.
- **Aufwand/Risiko:** S–M / gering bis mittel (Reisefälle in den Replays).
- **Offen:** keine.

#### P16 – Passive Annahme per Befehl und HUD-Knopf (E5)

- **Ausgangslage:**
  - `#passives accept` bucht absichtlich nichts (`commands.js:45–55`, `onlyShows`, „NOTHING BOOKED“).
  - Der HUD-Knopf „Annehmen…“ (`ui/view/hub.js:225–235`) sendet die typisierte Auswahl `development.accept` als **Rollenspielzug** (`action_composer.js:303`, `proposeTyped … immediate`). Dieser Zug läuft durch Narrator und Extraktor.
- **Ziel:** Die Annahme ist ein deterministischer Systemschritt, ohne Planner, Narrator, Extraktor und PULSE:
  - `#passives accept <Nr|Name> [replace <Nr|Name>]` und `#passives decline <Nr|Name>`;
  - der HUD-Knopf löst denselben Befehl aus.
  - Freitext („I take the passive“) bleibt möglich und läuft wie heute über den Planner.
- **Lösung:**
  - `#passives accept|decline` wird eine native Systemaktion wie `#rest` (`v4/native_actions.js`). Sie ruft dieselben Handler auf (`passive.accept`/`development.accept`, `acceptPassive`, `v4/commands.js:2544–2592`) und zeigt ein Panel „[SYSTEM // PASSIVE]“ mit Ergebnis oder Ablehnungsgrund.
  - Der HUD-Knopf schreibt den Befehl ins Eingabefeld und sendet ihn, wie der Rastknopf.
  - Die Bestätigung im HUD und die Auswahl zum Ersetzen bleiben.
- **Grenzen/Schutz:**
  - Keine automatische Annahme.
  - Kein Umgehen der Slotgrenze (vier unter B-Rang), kein Ersetzen ohne ausdrückliche Wahl.
  - Nicht im Kampf und nur im sicheren Moment: dieselbe `growthCheck`-Prüfung.
  - Angebote zu Skills und Klassen bleiben auf ihrem bisherigen Weg. Der Handler wird geteilt, aber nur Passive gehen über den Befehl.
  - Dokumentation: Das ist eine **vom Nutzer gewünschte Ergänzung** der Annahmeregel („Erwerb … nur mit ausdrücklicher Zustimmung“). Der Befehl ist die ausdrückliche Zustimmung. Der Kanon wird beim Etappenabschluss ergänzt.
- **Wechselwirkung:** P30 (Systemmeldungsstil).
- **Tests:**
  - Befehl nimmt an, auch mit Ersetzen.
  - Volle Slots ohne Ersetzen → verweigert.
  - Im Kampf verweigert.
  - Ablehnen.
  - HUD-Knopf erzeugt genau den Befehl.
  - Keine Modellanfrage (Mock zählt 0 Requests).
  - Revision: Löschen oder Bearbeiten der Systemnachricht nimmt die Annahme zurück, wie bei nativen Aktionen.
  - Isolierter ST-Haken in `campaign_current`.
- **Aufwand/Risiko:** S–M / gering.
- **Offen:** keine.

### AP4 – Identität und Kontinuität

#### P17 – NPC-Identitätsschutz (Tam)

- **Ausgangslage:** Ein neuer junger Gildenmann namens Tam wurde mit dem bekannten Tam (`npc.tam`) zusammengeführt [O][R]. Zwei Wege führen dazu:
  1. **Exakter Name:** `resolvePersonRef` gibt bei genau einem Treffer `existing` zurück, **ohne** Beleg (`identity.js:130–158`, `pick(exact)`). Die Belegpflicht (`met` und eines von here/party/returning/calledAs/usual) gilt nur für Kurznamen.
  2. **Bekannte ID:** `personIdentity` übernimmt `d.id` direkt (`world.js:3431–3458`). Ein abweichender Name wird still ignoriert. `admitPresence` blockiert nur Tote, wartende Begleiter anderswo und anderswo gebundene Kämpfer.
  - `distinct_from` ist in `resolvePersonRef` vorhanden, wird aber von keinem Aufrufer übergeben. Die JSON-Lines-Zeile `person` kennt das Feld seit delta-2.0 nicht mehr [C].
- **Ziel:** Ein bekannter, **nicht anwesender** Mensch wird nur mit Beleg wieder in die Szene geführt. Beide Wege brauchen denselben Beleg. Ohne Beleg entsteht ein neuer Namensvetter: keine stille Umbenennung, keine Umdeutung bestehender IDs, keine Reparaturaufrufe.
- **Belege für eine Wiederkehr** (jeder genügt; dieselben Funktionen wie für Kurznamen):
  - bereits anwesend, in der Party oder folgend;
  - die Antwort zeigt Wiedererkennen oder ausdrückliche Identität, etwa „Tam again“, „the same ferryman“ oder ein Gruß mit gemeinsamer Vorgeschichte. Typisiert ist das ein `returning`-Feld mit Zitat, geprüft mit dem bestehenden `shownBy`-Leser;
  - Alaric nennt ihn mit dem Namen, unter dem er ihn kennt (`calledAs`);
  - sein gewöhnlicher Ort (`usual`) oder eine offene Verabredung bzw. ein Plan-Thread an diesem Ort und zu dieser Zeit;
  - **erste persönliche Begegnung** einer nur vom Hörensagen bekannten Person: Name plus ein gehörtes Merkmal wie Rolle, Ort oder Beziehung;
  - **spätere Benennung** eines anwesenden unbenannten NPC: bestehende `person.named`/`expandsName`/`shownHere`-Regel.
- **Lösung:**
  1. `resolvePersonRef` prüft auch bei exaktem Namen den Beleg, wenn der Treffer nicht anwesend ist. Ohne Beleg wird `{new, namesake_of}` zurückgegeben.
  2. `personIdentity` nimmt eine bekannte, nicht anwesende `d.id` nur mit Beleg an. Ohne Beleg wird die Zeile wie eine neue Person mit diesem Namen behandelt und als `namesake` diagnostiziert.
  3. Die `person`-Zeile erhält wieder ein optionales Feld `distinct_from` (ID oder Liste, Semantik wie delta-1.21/ENT-378), das an `resolvePersonRef` geht. Das ist eine Änderung des Extraktorvertrags.
  4. Namensvettern erhalten im Szenenhandle eine Unterscheidung (Rolle oder Ort, z. B. „Tam (Guild)“). Die Narratorkarte trägt den Hinweis „not the Tam of the ford“.
- **Grenzen/Schutz:**
  - Ein anderer Ort oder Beruf allein beweist weder Identität noch Verschiedenheit. Ortswechsel und Berufswechsel bekannter Personen sind mit Beleg erlaubt.
  - Echte Namensvettern bleiben getrennt.
  - Namenswissen und Erinnerungen bleiben an der richtigen Entität.
  - Kein allgemeiner Identitätsumbau, keine Namensliste.
  - Tote bleiben tot (`admitPresence`).
  - Die Abwägung: Eine fälschliche Trennung ist weniger schädlich als eine fälschliche Zusammenführung, denn diese überschreibt Erinnerungen. Die Belegliste deckt echte Rückkehrfälle ab.
- **Wechselwirkung:** P18 (weniger Kollisionen), P20 (Namenswissen), ENT-323/333/378, NPC-02.
- **Tests:**
  - Rot/Grün: User29-Tam-Zeile, alle drei reproduzierten Varianten (mit ID, ohne ID, ohne Ref), ergibt einen neuen Namensvetter.
  - Echte Rückkehr mit Wiedererkennen.
  - Rückkehr an den gewöhnlichen Ort.
  - Verabredung.
  - Erstbegegnung mit Hörensagen-Person.
  - Spätere Benennung.
  - `distinct_from`.
  - Ortswechsel mit Beleg.
  - Namensvetter mit Handle.
  - Bestehende Identitätstests (Kurzname, Wiederkehr) grün.
  - Modern-Replays mit Wiederbegegnungen einzeln prüfen.
- **Aufwand/Risiko:** M / mittel bis hoch. Kern der NPC-Kontinuität; falsch gewählte Belegschwellen verhindern echte Wiederkehr. Deshalb Gegenprobe an den Wiederkehrfällen aus User28 (Käufer `npc.exchange_buyer`, PULSE-Wiederkehr) und User29.
- **Offen:** keine.

#### P18 – Kuratierter NPC-Namenspool (E7)

- **Ausgangslage:** Es gibt keinen Namenspool (`lore.json` kennt nur Tor- und Dungeonnamen). Der Narratorvertrag hat keine Regel für neue Namen. User29 zeigte die Wiederholung von Tam, Bren und Marta [O].
- **Ziel:**
  - Eine lokale Inhaltsdatei mit **300–500 männlichen** und **300–500 weiblichen** Vornamen sowie **200–300 Familiennamen**, insgesamt 800–1.300. Westlich-fantastisch-mittelalterlich passend zur Lore, kuratiert.
  - Je Narratoranfrage stehen 4–6 **unbenutzte** Namen je Kategorie im Prompt.
- **Lösung:**
  1. **Inhalt:**
     - Datei `content/names/npc_names.json` mit `{male:[], female:[], family:[]}`.
     - Einmalig offline erstellt (Teil des Implementierungsauftrags), mit Prüfskript.
     - Ausgeschlossen werden Dubletten, Alaric, Kanon- und Lorebooknamen (Personen, Orte, Gottheiten), Namen bekannter realer Personen und bekannter Fiktion sowie anstößige Wörter.
  2. **Auswahl:**
     - Deterministisch aus `hash(campaign.seed, turn, revision, Kategorie)`, getrennt vom Kampf-RNG. Kein `dice.n`, also kein Einfluss auf Würfel.
     - Unbenutzt heißt: kein `name`, `known_name` oder Namensteil einer Entität im Zustand, nicht Alaric, nicht im Kanon-Ausschluss.
     - Familiennamen dürfen sich wiederholen (Familien).
  3. **Prompt:**
     - Eine Zeile „NEW NAMES — if a new person needs a name, use one of these or another uncommon name no known person bears: men …; women …; families …“.
     - Dazu die Vertragsregel im Narratorvertrag: neue Personen nie mit dem Namen einer bekannten Person.
     - Keine vollständige Liste, keine zusätzliche Anfrage.
  4. **Keine Reservierung:** Angebotene Namen bleiben frei. Gebunden wird ein Name erst, wenn eine `person`-Zeile ihn etabliert. Mehrere neue NPCs in einer Antwort nehmen verschiedene Namen; eine Kollision fängt P17 ab.
  5. **Swipe, Edit, Regenerate:** Derselbe Zug mit derselben Revision ergibt dieselbe Auswahl. Ein Regenerate mit neuer Revision kann andere Namen ergeben. Kein gespeicherter Zustand, also Fold-, Save- und Load-neutral.
  6. **Rückkehr:** Wiederkehrende NPCs behalten ihren Namen; der Pool betrifft nur neue Personen.
  7. **Namenswissen:** Der Pool verleiht kein Wissen. Alaric kennt einen Namen nur, wenn er gesagt wird (P20, bestehende Regeln).
- **Grenzen/Schutz:**
  - Keine Namensgenerator-Architektur, keine regionalen Pools; diese kommen später (ENT-277).
  - Keine Umbenennung bestehender NPCs. Der Narrator darf frei andere Namen wählen.
- **Wechselwirkung:** P17, Narratorvertrag (neue Revision), TECH-01 (geringe Promptkosten).
- **Tests:**
  - Prüfskript des Pools: Größen, Dubletten, Ausschlüsse.
  - Auswahl deterministisch und ohne benutzte Namen.
  - Kein Einfluss auf den RNG (Kampfreplay bitgleich).
  - Promptzeile vorhanden und kurz.
  - Swipe gleiche Auswahl.
  - Modern-Replays: Narratorprompt geändert, als Protokollabweichung mit Regel annehmen.
- **Aufwand/Risiko:** M / gering. Hauptarbeit ist der kuratierte Inhalt.
- **Offen:** keine. Stil und Kulturmischung des Pools prüft der Nutzer beim Review des Inhalts, nicht vorab.

#### P19 – Ausdrücklich erzählte NPC-Abgänge aktualisieren die Szene

- **Ausgangslage:**
  - Die Ferrywoman blieb beim Ortswechsel „GO scene“ am Ford zurück, aber `scene.present` führte sie weiter (U28-17, T50–T53) [B].
  - `scene.left` entsteht aus der Extraktorzeile `gone` (`extract.js:612`), aus `person here:false/away` (`world.js:3400/3411`) oder bei echtem Ortswechsel `movedPlace` (`delta.js:551–556`).
  - Der Vertrag sagt nur „Someone leaving is gone“ (`deltas.json:16`, 154–164). Für Zurückbleiben bei Alarics Bewegung innerhalb des Ortes gibt es keinen Hinweis [C].
- **Ziel:** Eine **ausdrücklich erzählte** Trennung führt zu `scene.left`:
  - die Person geht, rudert zurück oder bleibt zurück, während Alaric weitergeht;
  - auch wenn Alaric sich innerhalb desselben Ortes bewegt.
  - Nichterwähnung ist **kein** Beweis.
- **Lösung:**
  - Wortlaut der Zeile `gone` und Regeltext im Extraktorvertrag: „Someone the reply shows leaving, or staying behind while Alaric moves on, is gone (where: where they go or stay). Not being mentioned is no departure.“ Dazu ein Beispiel.
  - Die Engine nimmt `gone` wie bisher an: anwesend, nicht Alaric, nicht im laufenden Kampf.
  - `where` bucht `entity.updated away` (bestehend).
- **Grenzen/Schutz:**
  - Kein Abgang aus Schweigen; keine automatische Leerung bei „GO scene“.
  - Begleiter in der Party: Ihr Weggehen ist Szenenabgang, die Mitgliedschaft bleibt (bestehende Vertragsregel).
- **Wechselwirkung:** P34 (ACTIVE SCENE), U28-17.
- **Tests:**
  - Mock-Extraktorantwort mit `gone` beim Zurückbleiben → `scene.left`.
  - Fehlende Erwähnung → Person bleibt.
  - Kampfteilnehmer → abgewiesen.
  - Modern-Replays wegen der Vertragsrevision als Protokollabweichung annehmen.
- **Aufwand/Risiko:** S / gering. Die Wirksamkeit hängt vom Modell ab und ist nur natürlich prüfbar; kein zusätzlicher Validator.
- **Offen:** keine.

#### P20 – Namenswissen trotz Tippfehler des Spielers

- **Ausgangslage:**
  - T67/M149 (User28): „First of its Alaric …“ zu Harsk. Harsk nennt ihn in M150 „Alaric“. Das Lernen des Namens wurde mit „his own message does not introduce him by this name“ abgewiesen [B].
  - `pcNameSourceCheck` verlangt ein Vorstellungsmuster („my name is / I'm / call me …“, `pcSaysName`, `knowledge.js:251–302`). Der Tippfehler verdeckte es (`knowledge.js:703–736`) [C].
- **Ziel:** Eine **direkte bestätigende Antwort** des angesprochenen NPC kann den fehlenden Musterbeleg ersetzen. Alle folgenden Bedingungen müssen gelten:
  1. Der Name (bzw. Namensteil) steht in Alarics eigener Nachricht.
  2. Der NPC ist Hörer dieser Nachricht nach `pcNameRecipients`: offen gesprochen oder angesprochen, nicht unbemerkt, nicht ausgeschlossen.
  3. Die eigene direkte Rede des NPC in der Antwort (`quotesIn` mit `q.by === who`) verwendet genau diesen Namen für Alaric.
- **Lösung:** Im Zweig `from === 'pc'` von `pcNameSourceCheck` gilt zusätzlich: Ist `said` falsch, aber `mentions && hearer && confirmedBy(who)`, ergibt sich `{source:'told:pc', confirmed:'reply'}`. Wo die Engine das Lernen am Zugende selbst bucht (`engine.js:1248–1271`), gilt dieselbe Regel.
- **Grenzen/Schutz:**
  - Keine Lockerung sonst: Der Narrator allein (Erzählerstimme) zählt nicht.
  - Ein nicht angesprochener oder abwesender NPC lernt nichts.
  - Ein Name, der nicht in Alarics Nachricht steht, wird nicht gelernt.
  - Geflüstertes und Geschriebenes nach bestehenden Regeln.
  - Das Lernen von NPC-Namen durch Alaric (`heardNamePart`) bleibt unverändert.
- **Wechselwirkung:** P17, P21.
- **Tests:**
  - User28-Fall (gelernt).
  - Kein Bestätigungszitat → nicht gelernt.
  - Bestätigung durch eine andere Person → nicht für den Angesprochenen.
  - Erzählerstimme statt Zitat → nicht gelernt.
  - Flüstern an einen anderen.
  - Bestehende Namenswissen-Tests (NPC-02, ENT-276/314) grün.
- **Aufwand/Risiko:** S / gering bis mittel.
- **Offen:** keine.

#### P21 – Quellen privater Erinnerungseinträge

- **Ausgangslage:**
  - Der Block „Private recall for Alaric. He decides whether to speak. Others know only what they witnessed.“ (`context.js:740–792`, `privateRecall`) führt Einträge als bloßen Text.
  - Die Quelle steht im Zustand (`thread.report.by`, `knowledge.gained.source` mit `told:<from>`/`read:<doc>`), wird dort aber nicht ausgegeben.
  - User28 T65: Der Clerk sprach ein Gerücht aus, das Alaric von Harsk gehört hatte („you were asking after“) [B][O].
- **Ziel:** Jeder Erinnerungseintrag nennt kurz seine Quelle, damit der Narrator weiß, wer davon weiß. Beispiele:
  - „rumor (heard from Harsk at the Inn, day 3): …“;
  - „(seen by Alaric)“;
  - „(Guild notice)“;
  - „(read in <doc>)“.
- **Lösung:**
  - `privateRecall` hängt an Threads und Wissen die Quelle an: `report.by` → `sceneHandle`/`personLabel`, sonst `source.kind`. Quest-Notizen tragen „(Guild record)“.
  - Kopfzeile: „Only the named source and those present then know it.“
- **Grenzen/Schutz:**
  - Keine Erweiterung des NPC-Wissens, keine neue Wissensdatenbank.
  - Quellen nur aus vorhandenen Feldern; unbekannt heißt „hearsay“.
  - Höchstens drei Einträge wie bisher.
- **Wechselwirkung:** P20, WELT-05, NPC-08.
- **Tests:** Promptschnappschuss mit Quelle je Eintragsart; unbekannte Quelle → „hearsay“; Modern-Replays (Promptänderung, Protokollregel).
- **Aufwand/Risiko:** S / gering. Die Wirkung hängt vom Narrator ab.
- **Offen:** keine.

#### P22 – Kein falscher Tod durch Aktivsätze

- **Ausgangslage:**
  - „the young Guild man felled the boar“ wurde als Tod des Gildenmanns gelesen und gestrichen. Die falsche Korrektur stand einmal im nächsten Narratorprompt [R][O].
  - `COUNTED_DEAD` = `<COUNT> <NOUN> (aux)? <DEATH>` mit optionalem Hilfsverb (`combat_truth.js:28`). Ohne Hilfsverb liest es ein Aktivsubjekt als Opfer.
- **Ziel:** Allgemeine Unterscheidung von Täter und Opfer ohne Namensliste:
  - Steht nach dem Todesverb ein Objekt (Artikel, Pronomen, Name, Zahl), ist die Nominalphrase davor der **Täter**.
  - Nur Passiv mit Hilfsverb, Passiv mit „by“, intransitive Formen („died“, „lay dead“) oder ein Verb am Satzende machen sie zum Opfer.
- **Lösung:**
  - In `COUNTED_DEAD` bleibt das Hilfsverb optional, aber mit einem negativen Lookahead nach `DEATH`: kein folgendes Objekt `(the|a|an|his|her|their|its|it|him|them|<Zahl>|<Großbuchstabe>…)`.
  - Dieselbe Prüfung gilt für die benannten Kämpfer (`combat_truth.js:121–130`).
- **Grenzen/Schutz:**
  - „two wolves lay dead“, „the guard was felled by the boar“ und „Bandits, all slain.“ bleiben Todesbehauptungen.
  - „Alaric felled the boar“ bleibt wie bisher.
  - Keine weitere Lockerung der Schutzregel gegen erfundene Tote.
- **Wechselwirkung:** KAMPF-23, ENT-447 (Kampfmeldungen).
- **Tests:**
  - User29-Satz.
  - Passiv mit und ohne „by“.
  - Intransitiv.
  - Satzende.
  - Bestehende `combat_truth`-Tests grün.
  - Batch-Replays (Kampftexte) prüfen.
- **Aufwand/Risiko:** S / mittel. Regex-Grenzfälle; nur mit breiter Gegenprobe.
- **Offen:** keine.

### AP5 – HUD (unabhängig vom HUD-Overhaul)

Allgemein gilt für P23–P30:
- Nur die Spieleranzeige ändert sich. Ausnahme ist P27, dort ändert sich der Nachrichtentext der HUD-Eingabe.
- Kein Redesign, kein neues Layout.
- Prüfung mit `npm run test:ui` und den isolierten Modi `hud_matrix` und `trade_hud`.

#### P23 – Hinweistext U28-02-R1

- **Ausgangslage:** `aimHint` (`action_composer.js:333–339`) verspricht beim festen Band: „trifft, wer bei seinem Zug in diesem Band steht … steht dort niemand mehr, entfällt der Angriff“. Tatsächlich prüft `singlePcAction` das Band des **Referenzgegners** (`combat.js` ab 1572). Verlässt dieser das Band oder fällt er aus, entfällt der Angriff, auch wenn andere dort stehen ([Vormerkung](../testrun_10b/user-20261212-092111-287/PATCH_VORMERKUNG.md)) [C].
- **Ziel:** Kurze, zutreffende Texte:
  - **Festes Band:** „Die Fläche zielt auf das Band, in dem <Referenzgegner> jetzt steht. Verlässt er es vor deinem Zug oder fällt er aus, entfällt der Angriff (ohne Kosten), auch wenn andere dort stehen.“
  - **Gegner als Anker:** „Die Fläche folgt <Gegner> in das Band, in dem er bei deinem Zug steht. Ob sie dort jemanden trifft und ob es in Reichweite liegt, prüft die Engine erst dann.“
  - Allgemeiner Text ohne Initiativewarnung entsprechend.
- **Grenzen/Schutz:** Keine Mechanikänderung (Vormerkung).
- **Tests:** HUD-Texttest je Fall.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P24 – Kampfzusammenfassung nennt den gewählten Anker

- **Ausgangslage:** Die Kopfzeile nennt `name(r.strikes?.[0]?.target || r.target)`, also bei einem Flächenangriff den ersten Getroffenen statt des Ankers (`display.js:539`) [C].
- **Ziel:**
  - Bei Flächenangriffen nennt die Kopfzeile den gewählten Anker bzw. das feste Band und die Zahl der Getroffenen, z. B. „Cleave → Band SHORT (Anker: Späher) · 2 getroffen“.
  - Die Einzelzeilen je Treffer bleiben.
- **Lösung:** Der Angriffsdatensatz trägt Anker und Band bereits (`target`, `expected_band`/`area_band`). Die Anzeige liest diese Felder.
- **Tests:** Anzeige mit Anker, mit festem Band und mit Einzelziel (unverändert).
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P25 – Kein Etikett „partial cover −25 %“ bei ENGAGED

- **Ausgangslage:**
  - `optionsLine` zeigt das Etikett unabhängig vom Band und mit fest kodierter Zahl (`display.js:401`).
  - Die Regel `partialCoverAt` wirkt bei ENGAGED nicht, außer mit Sidestep (`combat.js:361`, 392, 991–996).
- **Ziel:** Das Etikett erscheint nur, wenn die Deckung wirkt. Die Zahl kommt aus `rules.cover.partial_damage_reduction_pct`.
- **Lösung:** Die Anzeige ruft dieselbe Prüfung auf (`partialCoverAt` exportieren oder eine gemeinsame Hilfsfunktion).
- **Tests:** ENGAGED ohne Etikett; SHORT mit Etikett; Sidestep-Fall; Zahl aus den Regeln.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P26 – Weniger technische Ablehnungsmeldungen im Panel

- **Ausgangslage:**
  - Das Panel zeigt „ENGINE REFUSED n reported change(s) (Regeln): see #audit …“ (`display.js:330–331`).
  - Die Zugkarte listet jede Ablehnung als „<Typ> abgelehnt (<Regel>)“ in den Details (`ui/model/turn_changes.js:225–243`).
  - `host.js:577` filtert schon einige Zeilen für die Spieleransicht.
  - In User29 standen 41 Ablehnungen. Die meisten waren vorgesehene Engine-Hoheit (Phase A), etwa die Registrierungsgebühr (U29-01) [O].
- **Ziel:**
  - Erwartbare Schutz- und Buchführungsablehnungen ohne Spielerfolge erscheinen nicht mehr als Panelzeile. Dazu gehören „engine already booked“, doppelte Meldungen, Haltungs- und Thread-Flags sowie `engine_recovery`.
  - Spielerrelevante Ablehnungen bleiben sichtbar in Klartext: Geld, Besitz, Gebot, Party, gescheiterte Handlung, Weltabgleich fehlgeschlagen.
  - `#audit`, Eventexport und Details bleiben vollständig.
- **Lösung:**
  - Eine Tabelle `REJECTION_VISIBILITY` je Regel: `player` (Klartext), `detail` (Details der Zugkarte) oder `audit` (nur `#audit`/Export).
  - **Unbekannte Regeln gelten als `detail`.** Es gibt keine pauschale Unterdrückung.
  - Die Zeile „ENGINE REFUSED“ zählt nur Ablehnungen der Stufe `player` und `detail`.
- **Grenzen/Schutz:**
  - Echte Fehler bleiben sichtbar: Weltabgleich, nicht gebuchte Handlung, Kampfverweigerung.
  - Die Audit-Daten bleiben unverändert.
- **Tests:** Tabelle deckt alle bekannten Regeln ab (Test listet die Regeln aus dem Code); unbekannte Regel → Details; User29-Züge mit Ablehnungen.
- **Aufwand/Risiko:** S–M / gering.
- **Offen:** keine.

#### P27 – Natürlichere HUD-Spielernachrichten

- **Ausgangslage:**
  - Bei leerem Textfeld wird die HUD-Beschriftung zum Nachrichtentext (`action_composer.js:714`).
  - Narrator und Extraktor lesen dann Zeilen wie „Näher gehen → Heavy Slash → Wolf A · 10 STA“ (`host.js:347–349`, `extract.js:202`).
  - Bei Handelsgeboten steht der Satz „The goods stay mine until I accept.“ in der Nachricht (`trade_input.js:83`, U28-09) [C][O].
- **Ziel:**
  - Die sichtbare und an die Modelle gegebene Nachricht ist ein kurzer natürlicher Satz in Alarics Ich-Form im Stil der Spielereingaben (Englisch), z. B. „I close in and bring Heavy Slash down on the wolf.“ oder „I ask Bren what he'd give for my three wolf pelts.“
  - Die HUD-Beschriftung, die Kosten und das Etikett „Auswahl + Rollenspiel“ stehen klein darunter (`displayInput`).
- **Lösung:**
  - Eine Funktion `naturalText(selection, state)` je Aktionsart (Kampf, Bewegung, Handel, Auftrag, Entwicklung) aus festen Vorlagen und Perspektivnamen (P13), ohne Modell.
  - `reserve()` setzt diesen Text statt der Beschriftung.
  - Die typisierte Auswahl (`extra.avereth_action_input.selection`) bleibt die Autorität für Ausführung und Autorisierung. Die Prüfung `actionInput.text === msg.mes` gilt weiter, weil der Text identisch gesetzt wird.
  - Der Satz „The goods stay mine until I accept.“ entfällt aus dem Text. Der Schutz „kein Verkauf ohne Annahme“ liegt in der typisierten Gebotsanfrage und in der Engine (U28-15).
- **Grenzen/Schutz:**
  - Ein vom Spieler getippter Text bleibt unverändert.
  - Originaleingabe, IR, Autorisierung, Modellkontext (HUD-Modushinweis), Replay und Revision bleiben erhalten.
  - Alte Chats werden nicht umgeschrieben.
  - Keine Zusatzwörter, die eine nicht gewählte Handlung beschreiben: Die Vorlage nennt nur Gewähltes.
- **Wechselwirkung:** P13, P01/P02 (Bewegungsteile), U28-15 (Gebotsschutz).
- **Tests:**
  - Vorlagen je Aktionsart (Schnappschuss).
  - Getippter Text unverändert.
  - Gebot ohne Schutzsatz bucht keinen Verkauf ohne Annahme (Engine-Test mit Mock-Antwort „he counts out coins“).
  - Revision.
  - Modern-Replays mit HUD-Fällen (Text geändert → Protokollabweichung mit Regel).
- **Aufwand/Risiko:** M / mittel. Modellkontext ändert sich; der Gebotsschutz muss ohne Satz belegt sein.
- **Offen:** keine.

#### P28 – Lesbare Ortshierarchie

- **Ausgangslage:**
  - Im Umland setzt `locationOf` die Realm-ID als `scene.location` (`v4/arrival.js:17–19`, `settlementOf` fehlt).
  - Das HUD zeigt „Caelreth“ wie einen Ort (`hud.js:40–49`).
  - Die neue Statusleiste zeigt ohne Stadt nur den Ort (`ui/model/status.js:21/33`, `hub.js:35`) [C] (U28-18).
- **Ziel:** Die Anzeige folgt der bestehenden Abstammung, z. B. „Caelreth · Glassmere countryside · Reed Marshes“. In der Stadt: „Glassmere · Gildenhalle“. Keine neue Geografie.
- **Lösung:** Eine Hilfsfunktion `placeTrail(s, at)` aus `lineage`/`realmOf`/`umlandOf`/`settlementOf` (`v4/domain.js:541–591`) mit Reich · Umland oder Stadt · Ort, wobei doppelte Glieder entfallen. Sie wird in `hud.js` und `status.js` verwendet.
- **Grenzen/Schutz:** `scene.location` und alle Zustandswerte bleiben unverändert. Nur bekannte Namen, keine Spoiler unbekannter Orte.
- **Tests:** Umland, Stadt, Gildenhalle, Dungeonabschnitt, Wildnis ohne Umland.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P29 – Alte oder erledigte Gerüchte aus der aktiven HUD-Ansicht

- **Ausgangslage:**
  - „Wege & Ziele“ listet Absichten (aktiv/pausiert) und alle gehörten Orte (`reportedPlaces`, `travel_options.js:91–233`, `known.js:114–117`) ohne Alters- oder Erledigungsfilter (U28-07).
  - Thread-Status sind nur `open`/`resolved` (`threads.js:199`).
- **Ziel:**
  - Aktiv sichtbar bleiben Hinweise mit aktuellem Bezug.
  - Ältere Hinweise kommen in einen eingeklappten Abschnitt „Ältere Hinweise (n)“. Kriterien: der zugehörige Thread ist `resolved`, oder der Hinweis ist älter als 7 Spieltage ohne Aktualisierung und ohne Bezug zu einem aktiven Auftrag oder einer Absicht.
  - Nichts wird gelöscht; Weltwissen und Erzählerkontext bleiben.
- **Lösung:** Ein reiner Anzeigefilter in `travel_options.js` (Gruppe `archive`) und in der Darstellung. Die Schwelle ist eine Konstante.
- **Grenzen/Schutz:** Kein Statusfeld im Zustand, keine Änderung an `threadCurrent` für Narrator oder Planner.
- **Tests:** Erledigter Hinweis im Archiv; alter Hinweis im Archiv; Hinweis mit aktivem Auftrag bleibt aktiv; Reisen aus dem Archiv bleibt möglich.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine. Sieben Tage ist eine Festlegung des Plans.

#### P30 – Verständliche Rast-Systemmeldungen

- **Ausgangslage:** Ohne PULSE-Fenster zeigt das Panel „[SYSTEM // REST]“ die Narratoranweisungen wörtlich: „Recovery booked: …; tell what came back as it came back …“ und „Narrate it as done …“ (`v4/commands.js:1889–1907`, `v4/native_actions.js:56–61/119–125`; User29 #54/#74/#84/#118) [O][C].
- **Ziel:** Spielertext, z. B. „Rast 60 Minuten · jetzt Tag 3, 14:20 · erholt: HP +16, MP +12, STA +50“, bei Unterbrechung mit Grund. Die Narratorzeilen bleiben für den Narrator unverändert.
- **Lösung:** Der Handler liefert `line` (Narrator) und `display` (Spieler). `nativeAction` verwendet für das Panel `display`. Dasselbe gilt für Warten, Schlafen und den neuen Passivbefehl (P16).
- **Grenzen/Schutz:** Keine Änderung an Buchung oder Narratorkontext. Rastgefahr und Unterbrechung werden weiter gemeldet.
- **Tests:** Panel ohne Wörter wie „Narrate“, „tell“ oder „resolved by the engine“; Narratorkontext unverändert (Schnappschuss); isolierter Modus `campaign_current`.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

### AP6 – Brett

#### P31 – Kürzlich erledigte Aufträge im Kontext des Brettgenerators

- **Ausgangslage:** Der Brettprompt (`v4/guild.js:1471`, Nutzerteil 1536–1551) enthält aktive Jagden, Jagdorte, Dungeons, Orte, Rang und Tag sowie „ON THE BOARD ALREADY“, aber keine erledigten Aufträge. Die Eingabe des Brettgenerators am Tag 2 enthielt keine Information über die am Vortag erledigten Aufträge [O]. Der Generator kann einen gerade erledigten Auftrag deshalb nicht von einer neuen Idee unterscheiden.
- **Ziel:**
  - Eine Zeile „RECENTLY COMPLETED HERE (last 3 days): <Titel> — <Art> at <Ort>; …“ mit höchstens fünf Einträgen dieses Zweigs.
  - Dazu die Anweisung: „prefer variety; repeat one only when the world gives a reason (a new individual, a returning population)“.
- **Lösung:** Selektor über `quests` mit Status abgeschlossen und Zweig/Tag. Die Brettvertragsrevision wird angehoben (`BOARD_VERSION`). Die Versionsanhebung gehört zur Umsetzung, nicht zu diesem Plan.
- **Grenzen/Schutz:** Keine pauschalen Sperren, keine Lohnänderung, keine neue Brettzusammensetzung (QUEST-05). Wiederholung bleibt erlaubt.
- **Tests:** Promptschnappschuss mit und ohne erledigte Aufträge; Mock-Brettantwort unverändert gültig; Modern- und Batch-Brettfälle (Prompt geändert).
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P32 – Toleranter Brettgenerator für harmlose unbekannte Felder

- **Ausgangslage:**
  - Das Schema verbietet zusätzliche Felder (`schema.js:11`, `additionalProperties:false`).
  - `normalizeListing` entfernt `habitat.place` nur bei genau einer DEFEAT-Aufgabe mit gleichem Ort (`guild.js:1613–1634`).
  - Jeder andere Fall verwirft das ganze Brett und löst eine Wiederholung aus. Am Tag 1 war das „$.listings[0].habitat: unexpected property "place"“ [O][C].
- **Ziel:**
  - Unbekannte Felder werden vor der Validierung lokal entfernt, in jeder Tiefe der Auftragsobjekte, und mit Pfad in der Diagnose vermerkt (`board.pruned`).
  - Pflichtfelder, Typen, Wertelisten, Lohn- und Zielprüfungen bleiben unverändert streng.
- **Lösung:** `pruneUnknown(listing, listingSchema)` vor `validate` in `parseBoard` (`guild.js:1636–1646`). Die bestehende Regel in `normalizeListing` bleibt für den Sonderfall gleicher Orte.
- **Grenzen/Schutz:**
  - Fehlt ein Pflichtfeld oder ist es falsch typisiert, wird das Brett weiter abgelehnt.
  - Kein Erraten von Feldern, kein Umhängen von Werten.
- **Tests:**
  - Tag-1-Antwort aus User29 (`habitat.place` mit anderem Ort) → angenommen mit Diagnose.
  - Unbekanntes Feld neben fehlendem Pflichtfeld → abgelehnt.
  - Bestehende Brett-Schematests grün.
- **Aufwand/Risiko:** S / gering. Spart in solchen Fällen eine Wiederholungsanfrage.
- **Offen:** keine.

### AP7 – Zustand und Ausgabe

#### P33 – Keine doppelte Belohnung als Bodenobjekt

- **Ausgangslage:**
  - In #136 legte die besondere Belohnung zwei F-Rank Stamina Tonics ins Inventar (`special_rewards.js:83–96`, `obj.reward.*`).
  - Der Extraktor erzeugte zusätzlich `obj.t136.small_stoppered_vials` (Menge 2) als Bodenobjekt in `l1_s4` [O].
  - `firewall.js:205–214` (`granted`) vergleicht nur mit `booked.grants`. Dort stehen Gildenplakette, Käufe, Vertragszettel und Sammelfunde, aber keine Beute und keine besonderen Belohnungen [C].
- **Ziel:** Ein vom Extraktor gemeldetes Objekt, das eine in **diesem Zug** von der Engine gebuchte Beute oder Belohnung erneut erzählt, wird nicht angelegt. Namensähnlichkeit allein genügt dafür nicht.
- **Lösung:**
  1. Beute und besondere Belohnungen dieses Zuges kommen in `booked.grants` als Paar `{name, qty, kind, profile}`.
  2. Abgleich ohne Namensgleichheit: gleicher Zug, **gleiche Menge**, verträgliche Gegenstandsklasse (z. B. Tränke und Restaurative ↔ Gefäßwörter vial, flask, bottle, draught, tonic, potion; Ausrüstung ↔ Waffen- und Rüstungswörter), Ort am Kampfplatz oder bei Alaric, und **kein Spieler-TAKE** eines anderen Gegenstands.
  3. Treffer → Ablehnung `engine_booked` mit Diagnose.
  4. Der Extraktor erhält zusätzlich in seiner bestehenden Liste gebuchter Dinge die Zeile „ENGINE GRANTED THIS TURN: 2× F-Rank Stamina Tonic (in Alaric's pack) — not a new object“, sofern sie dort noch fehlt. Das prüft die Umsetzung.
- **Grenzen/Schutz:**
  - Ein wirklich zusätzlicher Fund bleibt möglich: andere Menge, andere Klasse oder ein späterer Zug.
  - Keine Namenslisten, keine Änderung an Bossbeute (MON-02).
- **Tests:**
  - Rot/Grün mit dem User29-Zug #136.
  - Gleicher Name in anderer Menge → angelegt.
  - Echter zusätzlicher Fund.
  - Kauf- und Sammelfälle unverändert.
- **Aufwand/Risiko:** S–M / gering bis mittel.
- **Offen:** keine.

#### P34 – ACTIVE SCENE ohne tote Gegner früherer Dungeonabschnitte

- **Ausgangslage:**
  - Der Block liest `state.scene.present` ohne Ort- oder Todesfilter (`context.js:1074–1129`; Tote erscheinen mit der Kopfzeile „dead“).
  - Ein Abschnittswechsel ohne `reset_present` behält die Toten.
  - In #106 standen die toten Späher aus Abschnitt 1 noch im Narratorprompt des Weges in Abschnitt 2 [O].
- **Ziel:**
  - Tote, die nicht im aktuellen Abschnitt gestorben sind, erscheinen nicht mehr.
  - Tote des aktuellen Abschnitts dürfen als Leichen erscheinen.
  - U28-03 (Standardband) und U28-17 (vorab eingesetzte Kreaturen) bleiben unverändert.
- **Lösung:**
  1. **Zustand:** Beim Wechsel in einen anderen Abschnitt desselben Ortes (Dungeonabschnitt bzw. Passagenbewegung) werden tote und zurückgelassene Kreaturen des alten Abschnitts mit `scene.left` aus `present` genommen. Der Pfad ist derselbe wie beim Zurücklassen lebender Kreaturen (`arrival.js:73–79`).
  2. **Anzeige als Rückfallsicherung:** ACTIVE SCENE und HUD zeigen Tote nur, wenn ihr Tod seit dem letzten `scene.moved` gebucht wurde.
- **Grenzen/Schutz:** Keine Änderung an Kampfgegnern, Beute am Kampfplatz oder Rückkehr; die Toten bleiben an ihrem Abschnitt als Weltbestand.
- **Tests:** User29-Zustand vor #106 (Prompt ohne tote Späher); Leiche im aktuellen Abschnitt sichtbar; U28-03/17-Tests grün; Rückkehr in Abschnitt 1 zeigt dort die Toten.
- **Aufwand/Risiko:** S–M / gering bis mittel.
- **Offen:** keine.

#### P35 – `</think>`-Artefakte entfernen

- **Ausgangslage:**
  - In #22 enthielt die Narratorantwort einen ersten Entwurf, dann `</think>` und dann die eigentliche Fassung [O].
  - `<think>` wird nur in Modell-JSON-Antworten entfernt (`v4/json.js:9`, `extract.js:341`, `planner.js:615`), nicht in Narratorprosa.
  - `processReplyAny` entfernt nur `<avereth>`-Tags und Trackerblöcke (`v4/runtime.js:1226–1229`) [C] (TECH-26).
- **Ziel:** Keine Denk-Artefakte im Chat; Original und Diagnose bleiben erhalten; kein aggressiver Filter.
- **Lösung** (in `processReplyAny` vor Speicherung, Hashing und Extraktion):
  1. Vollständige Blöcke `<think>…</think>` werden entfernt.
  2. Ein **einzelnes** `</think>` ohne öffnendes Tag: Ist der Text danach nicht leer und mindestens 200 Zeichen lang, entfallen Text davor und Tag. Sonst entfällt nur das Tag.
  3. Der entfernte Text wird mit Länge und Hash in `extra.avereth_removed_reasoning` gespeichert. Das Original ist damit erhalten; Diagnose und `#audit` zeigen es.
  4. Auf denselben Text wirken danach Extraktion, Anzeige und Hash.
- **Grenzen/Schutz:** Keine anderen Tags, keine inhaltlichen Filter, keine Kürzung ohne Tag. `narrator_stream` (Streaming) nutzt dieselbe Funktion am Ende.
- **Tests:** #22-Text; vollständiger Block; Tag am Ende; kurzer Rest (nur Tag weg); kein Tag (unverändert); Streaming-Abschluss; isolierter Modus `narrator_streaming`.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

---

## 7. Reihenfolge und Abhängigkeiten

| Schritt | Inhalt | hängt ab von | Begründung |
|---|---|---|---|
| **AP0** | Ausgangsmessung | – | Am Ausgangscommit `e8f4cf8c` wird die Batch- und Modern-Ausgabe lokal als Vergleichsbasis geschrieben (`replay.mjs --write-baseline … --sha e8f4cf8c`, ohne Referenz-Rebase). Die 257 offenen Abweichungen gegen die aktive Referenz werden als **bestehend** gelistet (§9.4). |
| **AP3** | P14, P15, P16 | AP0 | Klein und unabhängig; reine Zahl- und Pfadänderungen; früh sichtbare Spielerleichterung |
| **AP2** | P07, P10, P08, P09, P13, P11, P12 | AP0 | P07 und P10 zuerst (Leser), dann P08/P09/P13 (Anzeige, nutzt P07). P11 nutzt den Ressourcenpfad von AP3. P12 ist unabhängig. |
| **AP7** | P35, P33, P34 | AP0 | P35 vor allen Narratorvertrags-Tests, weil er den gespeicherten Text bestimmt. P34 vor P06 (Szenenmenge). |
| **AP4** | P22, P20, P21, P19, P18, P17 | AP7 | P22, P20, P21 und P19 klein. P18 vor P17, weil der Pool die Kollisionsrate senkt und die P17-Tests realistischer macht. P17 und P19 ändern den Extraktorvertrag in **einer** gemeinsamen Revision. |
| **AP1** | P01, P02, P04, P05, P06 | AP2 (P13 für Namen), AP7 (P34) | P01 → P02 (gemeinsame Vorschau) → P04 (nutzt P01-Zielregel) → P05 (Linienstart) → P06 (nutzt P05 und die Linie) |
| **AP5** | P23–P30 | AP1 (P23/P24 nach P02), AP3 (P30 nach P16), AP2 (P27 nach P13) | Reine Anzeige; zuletzt, damit sie die geänderten Daten zeigt |
| **AP6** | P31, P32 | AP0 | Unabhängig; kann parallel zu AP5 laufen |
| **Abschluss** | Release-Abnahme, isolierte ST-Prüfung, Doku | alle | §9.3 |

- Jedes AP wird nach eigener Rot/Grün- und Schutzprüfung committet, gepusht und mit dem Remote-HEAD verifiziert (01, „Arbeitsstand sichern“). Zwischenpushes sind keine Gesamtabnahme.
- **Vertragsrevisionen** werden gebündelt:
  - Extraktor einmal (P17, P19);
  - Narrator einmal (P18 und P21 im Prompt, Vertragsregel P18);
  - Brett einmal (P31);
  - Planner nur, falls P04 das Sprintvokabular ändert.
  - Jede Revision wird in TESTS.md und am Abschluss im Projektstand dokumentiert.

## 8. Risiken

| Risiko | betrifft | Gegenmaßnahme |
|---|---|---|
| Echte Rückkehr bekannter NPCs wird durch strengere Identitätsbelege verhindert | P17 | Belegliste aus vorhandenen Funktionen; Gegenprobe an den User28/User29-Wiederkehrfällen (`npc.exchange_buyer`, PULSE-Wiederkehr); Modern-Fälle mit Wiederbegegnung einzeln prüfen; Diagnose `namesake` sichtbar in `#audit` |
| Helferpfad verändert Solokämpfe | P06 | Schutztest: Batch-Korpus für Kämpfe ohne Helfer bitgleich zur AP0-Basis; Helferstatus getrennt von `participation` |
| Gruppenlogik leckt in Kämpfe mit Helfer (XP, Beute, Befehle) | P06 | Tests zu XP/Beute/Auftrag nach Festlegung 5; `coordinate` und Gruppenrückzug nur für Mitglieder |
| Geldsumme stimmt nach Verwahrung nicht | P12 | Summeninvariante je Abgabe (Alaric + direkt + verwahrt = Gildenlohn); Doppelzahlung verweigert |
| Heilung doppelt (Engine plus Extraktor) oder zu früh | P11 | Leistungsreferenz, `engine_recovery`-Ablehnung, Aufschub-Erkennung, Tests für Folgeszenen |
| Finanzleser wird zu großzügig | P07, P10 | Strenge Gegenbeispiele; keine Änderung an Preiswille und Gegenpartei; Handels-Replays einzeln |
| Natürlicher Text ohne Schutzsatz führt zu ungewolltem Verkauf | P27 | Engine-Test mit erzählter Münzübergabe ohne Annahme; typisierte Auswahl bleibt Autorität |
| Regex-Grenzfälle bei der Todeslesung | P22 | Breite Gegenprobe; Batch-Kampftexte vergleichen |
| Namenspool enthält ungeeignete oder Kanonnamen | P18 | Prüfskript mit Ausschlusslisten; Nutzerreview des Inhalts vor der Freigabe zum Spieltest |
| Party-Kämpfe beginnen anders und erzeugen Replay-Abweichungen | P05 | Einzelannahme mit Fingerabdruck und Ursache „Startposition P05“ |
| Viele Protokollabweichungen im Modern-Korpus durch Prompt- und Vertragsänderungen | P18, P19, P21, P27, P31 | Annahme mit begründeter Protokollregel je Änderung (01); zustandswirksame Abweichungen einzeln |
| Bestehende 257 offene Batch-Abweichungen werden mit neuen vermischt | Abnahme | AP0-Basis; getrennte Listen (§9.4) |
| Modellabhängige Wirkung (Abgänge, Quellen, Namenswahl) bleibt im Mock unbelegt | P18, P19, P21 | Offline nur Vertrag und Engine prüfen; natürliche Prüfung erst nach Nutzerfreigabe (§9.5) |

## 9. Teststrategie und Abnahme

Grundlage sind die [Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie--verbindlich-seit-02122026) und die Profile in `docs/TESTS.md`. Es gibt keine bezahlten Modellanfragen ohne Freigabe.

### 9.1 Je Arbeitspaket

- **Rot/Grün:** Jeder Punkt erhält mindestens eine Prüfung, die am Ausgangsstand `e8f4cf8c` rot und am Kandidaten grün ist. Wo vorhanden, kommt sie aus den User28/User29-Originalen (Zustände vor #19, #47, #72/#77/#79, #81, #97, #106, #109, #136, #151, Tam-Zeile, #22; User28 T50–T53, T65, T67).
- **Schutzfälle:** die in §6 je Punkt genannten Gegenbeispiele.
- **Profile:**
  - `npm run test:quick -- <neue und betroffene Dateien>` während der Arbeit;
  - am AP-Ende `npm run test:core` bzw. `npm run test:ui`;
  - bei Vertragsänderungen zusätzlich `npm run test:replay`.
  - Keine volle Suite nach jeder Einzelkorrektur.
- **Integration je AP, wo betroffen:**
  - HUD: `test:ui` plus isolierter Modus `hud_matrix` bzw. `trade_hud`.
  - Modellverträge: Vertragstests und Modern-Replay.
  - Fold, Save und Revision: `tests/v4/campaign_current.test.js` plus gezielte Revisionstests für neue Events (`enc.helpers`, `custody`, Behandlung, Passivbefehl, Sprint).

### 9.2 Testquellen

- User28/User29-Zustände als Regressionstests mit festen Pfaden unter `tests/v4/fixtures`. Es werden nur Kopien der benötigten Ausschnitte angelegt, ohne persönliche Daten; die Originale bleiben unverändert auf main.
- Mock-Antworten für Narrator, Extraktor und NPC-Entscheidung in den Tests. Keine Provideraufrufe.

### 9.3 Abschlussabnahme (einmal am Abschlussstand)

1. `npm run test:release`: core, ui, replay und host, dann Batch- und Modern-Korpus.
2. Isolierte ST/HUD-Prüfung ausschließlich in der Sandbox:
   - `npm run smoke:st:check`;
   - `npm run smoke:st:isolated` (`campaign_current` mit neuen kurzen Haken für Passivbefehl, Rastmeldung, Handels-Standardquelle und Annäherung ohne Ziel);
   - `node tools/st_live/isolated.mjs --mode trade_hud`, `--mode hud_matrix` und `--mode narrator_streaming` (wegen P35);
   - `npm run smoke:st:clean`.
   - Nie `smoke:st`, `smoke:st:v4` oder `smoke:st:c`.
3. **Speichern, Neuladen, Fortsetzen und Revision innerhalb des neuen Builds:** neue Kampagne, Kampf mit Helfer, Abgabe mit abwesendem Begleiter, Behandlung, Rast, Passivbefehl. Je Fall: speichern, neu laden, fortsetzen sowie Edit, Swipe und Regenerate.
4. Vollständige Batch- und Modern-Auswertung nach §9.4.
5. Unabhängiger Diffreview durch GPT vor jeder Freigabe.

### 9.4 Replay-Abweichungen

- **Bestehend** sind die 257 offenen Batch-Abweichungen von `e8f4cf8c` gegen die aktive Referenz `b7e4dc9a` (142 `state:mechanical`, 83 `protocol`, 32 `diagnostic`) [M]. Sie werden in AP0 als Liste mit Fingerabdruck festgehalten. Ihre Klärung ist **nicht** Teil dieses Patches und wird nicht pauschal angenommen. Ob sie aus den User28-Korrekturen stammen oder älter sind, klärt eine getrennte Prüfung oder ein gesonderter Auftrag.
- **Neu** sind Abweichungen des Kandidaten gegenüber der AP0-Basis.
  - Zustandswirksame Abweichungen werden einzeln mit exaktem Fingerabdruck, Ursache (P-Kennung) und Begründung angenommen.
  - Protokoll- und Diagnoseabweichungen aus Vertragsänderungen werden mit einer begründeten Regel je Vertragsänderung angenommen.
- **Keine Referenzumstellung** (`--rebase`) in diesem Patch ohne geklärte bestehende Abweichungen. Keine wachsende Annahmekette.
- Erwartete Quellen neuer Abweichungen:
  - P05 (Party-Kampfstart), P07/P10 (Handel), P11 (Heilkäufe), P14/P15 (Rast/Reise);
  - P17 (Wiederbegegnungen), P22 (Kampftexte), P27 (HUD-Texte);
  - Vertragsrevisionen P18/P19/P21/P31.
  - Für Solokämpfe ohne Helfer werden **keine** Abweichungen erwartet (Schutz aus §4.5).

### 9.5 Natürliche Prüfung

- Wirkungen, die vom Modell abhängen, lassen sich offline nur am Vertrag prüfen: Abgänge (P19), Quellen im Erinnerungsblock (P21), Namenswahl (P18) und die Annahme der NPC-Hilfe (P06).
- Ein natürlicher Test mit bezahlten Anfragen oder ein persönlicher Usertest erfolgt nur nach gesonderter Nutzerfreigabe. Testumfang und Budget legt der Nutzer fest.

## 10. Erforderliche Nutzerentscheidungen

- **Für die Umsetzung ist keine weitere Nutzerentscheidung zwingend.** E1–E7 und die Auswahl P01–P35 genügen.
- Der Fachplan trifft folgende **Festlegungen**. Sie sind keine Nutzerentscheidungen und GPT prüft sie im Review:

| Nr. | Festlegung | Punkt |
|---|---|---|
| F1 | Sprint vor dem Kampf macht unbemerkte Ziele aufmerksam, danach kein Hinterhalt | P04 |
| F2 | Reicht vor dem Kampf ein Schritt, wird ein Schritt gebucht statt verweigert | P04 |
| F3 | Begleiter-Standardposition: neben Alaric (ENGAGED/SHORT/ohne Band), sonst hinter ihm im etablierten Abstand; `front` einen Schritt vor | P05, P06 |
| F4 | NPC-Helfer: kein XP-, PP- oder Beuteanteil; seine Siege zählen für Alarics Auftrag | P06 |
| F5 | Hilfsabsprache vor dem Kampf gilt bis zum nächsten Kampf in dieser Szene, längstens bis zum Szenenwechsel | P06 |
| F6 | Mehrere gekaufte Behandlungen: eine je Zug und Patient, Rest als Anspruch | P11 |
| F7 | Verwahrte Anteile werden in jeder Gildenhalle bei Anwesenheit des Begleiters ausgezahlt | P12 |
| F8 | Im Zweifel ein neuer Namensvetter statt einer Zusammenführung | P17 |
| F9 | Archivschwelle für Hinweise: erledigt oder 7 Spieltage ohne Bezug | P29 |
| F10 | `</think>` ohne Öffnung: Text davor entfällt nur bei mindestens 200 Zeichen danach | P35 |

- **Optional**, nur falls der Nutzer es anders wünscht:
  - einen XP-Anteil für Helfer (F4);
  - einen anderen Abholort für verwahrte Anteile (F7).
  - Beides ändert den Plan nur lokal.

## 11. Abdeckungsmatrix P01–P35

| P | Kurztitel | AP | Quelle | Nutzerentscheidung | Aufwand / Risiko | Register | Im Plan |
|---|---|---|---|---|---|---|---|
| P01 | Annäherung ohne Pflichtziel | AP1 | U29-02, C29-01 | E1 | S / gering | KAMPF-12, KAMPF-23, ENT-421 | §6 P01 |
| P02 | Flächenangriff mit Annäherung ohne Fokus | AP1 | U29-02, C29-01 | E1 | S–M / gering–mittel | KAMPF-12, ENT-308, ENT-447 | §6 P02 |
| P03 | Einheitliches relatives Bandsystem | – | Ergänzung zu P03 | Aufnahme nach Kriterien des Nutzers | L / hoch | ENT-307, ENT-310, ENT-455 | **zurückgestellt**, §4 |
| P04 | Sprint vor Kampfbeginn | AP1 | U29-12 | E1 | M / mittel | KAMPF-12, ENT-381 | §6 P04 |
| P05 | Startpositionen der Begleiter | AP1 | Claude-Gegenreview §6.1 | E1 | S / mittel | PARTY-01, PARTY-05 | §6 P05 |
| P06 | Vorübergehende NPC-Kampfhilfe | AP1 | U29-03 | E2 | L / mittel–hoch | KAMPF-24 (neu), NPC-06, KAMPF-18 | §6 P06 |
| P07 | Angebotsbedingung je Klausel | AP2 | U29-05, C29-02 | – | S / mittel | HANDEL-12 | §6 P07 |
| P08 | Handels-HUD: wählbares Angebot als Standard | AP2 | U29-05 | – | S / gering | HANDEL-02, ENT-417 | §6 P08 |
| P09 | Hinweis auf Angebote anderswo | AP2 | U29-05 (02) | – | S / gering | HANDEL-02 | §6 P09 |
| P10 | Preise ohne wiederholte Währung | AP2 | U29-05 | – | S–M / mittel | HANDEL-04 | §6 P10 |
| P11 | Deterministische bezahlte Heilung | AP2 | U29-13, C29-03 | E3 | M / mittel | HANDEL-18 (neu) | §6 P11 |
| P12 | Gildenverwahrung abwesender Anteile | AP2 | U29-07, C29-05 | E6 | M / mittel | PARTY-01, ENT-121 | §6 P12 |
| P13 | Verkäufername statt „merchant“ | AP2 | User29-Feedback | – | S / gering | HANDEL-02, NPC-02 | §6 P13 |
| P14 | STA bei Rast 50 %/h | AP3 | U29-10 | E4 | S / gering | UI-08, Kanon User15-D1 | §6 P14 |
| P15 | STA 10 %/h Reisezeit | AP3 | U29-10 | E4 | S–M / gering–mittel | Kanon User15-D1 | §6 P15 |
| P16 | Passive Annahme per Befehl und HUD | AP3 | U29-04 | E5 | S–M / gering | PROG-04 | §6 P16 |
| P17 | NPC-Identitätsschutz | AP4 | U29-14, C29-04 | – | M / mittel–hoch | NPC-02, ENT-323, ENT-333, ENT-378 | §6 P17 |
| P18 | Kuratierter Namenspool | AP4 | U29-14 | E7 | M / gering | NPC-17 (neu), ENT-277 | §6 P18 |
| P19 | Erzählte NPC-Abgänge | AP4 | U28-17 (Ferrywoman) | – | S / gering | NPC-11, WELT-31 | §6 P19 |
| P20 | Namenswissen trotz Tippfehler | AP4 | U28-23 | – | S / gering–mittel | NPC-02 | §6 P20 |
| P21 | Quellen privater Erinnerungen | AP4 | U28-20, U28-22 | – | S / gering | WELT-05, NPC-08 | §6 P21 |
| P22 | Kein falscher Tod durch Aktivsätze | AP4 | C29-06 | – | S / mittel | KAMPF-23 | §6 P22 |
| P23 | Hinweistext U28-02-R1 | AP5 | Patchvormerkung | – (vom Nutzer ausgewählt) | S / gering | ENT-308, ENT-447 | §6 P23 |
| P24 | Zusammenfassung nennt Anker | AP5 | C29-07 | – | S / gering | KAMPF-23, UI-01 | §6 P24 |
| P25 | Kein Deckungsetikett bei ENGAGED | AP5 | C29-07 | – | S / gering | UI-01 | §6 P25 |
| P26 | Weniger technische Ablehnungen | AP5 | U29-01, Claude-Runreview | – | S–M / gering | UI-29, UI-03 | §6 P26 |
| P27 | Natürliche HUD-Spielernachrichten | AP5 | U28-09 | – | M / mittel | UI-07, UI-29 | §6 P27 |
| P28 | Lesbare Ortshierarchie | AP5 | U28-18 | – | S / gering | UI-01, WELT-28 | §6 P28 |
| P29 | Alte Gerüchte archivieren | AP5 | U28-07 | – | S / gering | UI-I2, WELT-05 | §6 P29 |
| P30 | Verständliche Rastmeldungen | AP5 | Claude-Runreview (Rastmeldungen) | – | S / gering | UI-08 | §6 P30 |
| P31 | Erledigte Aufträge im Brettkontext | AP6 | Claude-Runreview (Brett) | – | S / gering | QUEST-05 | §6 P31 |
| P32 | Toleranter Brettgenerator | AP6 | Claude-Runreview (Brett) | – | S / gering | QUEST-05 | §6 P32 |
| P33 | Keine doppelte Belohnung als Bodenobjekt | AP7 | C29-10 | – | S–M / gering–mittel | MON-02 | §6 P33 |
| P34 | ACTIVE SCENE ohne alte Tote | AP7 | Claude-Runreview (#106) | – | S–M / gering–mittel | WELT-31, ENT-447 | §6 P34 |
| P35 | `</think>`-Artefakte | AP7 | Claude-Runreview (#22) | – | S / gering | TECH-26 | §6 P35 |

**Summe:** 34 geplante Punkte (1 L, 6 M, 7 S–M, 20 S) und P03 zurückgestellt. Der Gesamtumfang entspricht einem großen zusammenhängenden Produktpatch im Sinne der Abnahmestrategie mit **einer** Release-Abnahme am Abschlussstand.

## 12. Registerzuordnung

Grundsatz:
- Ideen und Wünsche werden bestehenden Einträgen zugeordnet.
- Neue Einträge entstehen nur, wo die Idee fachlich eigenständig ist.
- Nutzerentscheidungen stehen als `ENT-NN` im Entscheidungsgedächtnis, Fachplan-Festlegungen als Empfehlungen.
- Kein Status wechselt auf „umgesetzt“ und keine Kanonregel ändert sich.

| Art | Kennung | Inhalt |
|---|---|---|
| neue Entscheidung (Nutzer) | ENT-448 bis ENT-454 | E1–E7 wie §2, Art „festgelegt“, gültig als Planungsrichtung, ausdrücklich keine Implementierungsfreigabe |
| neue Entscheidung (Nutzer, P03 nach Nutzerkriterien vom Fachplan beurteilt) | ENT-455 | Auswahl des User29-Verbesserungspatchs P01–P35; P03 nach den Kriterien der Ergänzung zurückgestellt, ENT-307 bleibt; Fachplan als Quelle |
| neuer Eintrag | KAMPF-24 | Vorübergehende NPC-Kampfhilfe ohne Party (Absprache und autonome Teilnahme), Stand „beschlossen“ (E2) als Planungsrichtung, Status „nicht umgesetzt“ |
| neuer Eintrag | NPC-17 | Kuratierter lokaler NPC-Namenspool mit Narratorauswahl (E7), Status „nicht umgesetzt“ |
| neuer Eintrag | HANDEL-18 | Deterministische bezahlte Heilung (E3), Status „nicht umgesetzt“ |
| Beleg ergänzt | KAMPF-12, KAMPF-23, HANDEL-02, HANDEL-04, HANDEL-12, PARTY-01, PROG-04, NPC-02, NPC-11, WELT-05, WELT-31, UI-07, UI-08, UI-29, QUEST-05, MON-02, TECH-26 | Verweis auf diesen Fachplan; Status und Entscheidungsstand unverändert |

Die abgeleiteten Ansichten (`04`, `ideenregister/REGISTER.md`, `ideenregister/ZUORDNUNG.md`) werden nur mit `python3 -I ideenregister/register.py --schreiben` erzeugt.

## 13. Grenzen dieses Plans

- Reine Fachplanung:
  - keine Produktänderung, kein Commit auf dem Entwicklungsbranch, keine Versionsanhebung;
  - keine Installation, keine Modellanfrage, keine Freigabe.
- Die P03-Messung lief in einer Wegwerfkopie und ist nicht committet.
- Zeilenangaben beziehen sich auf `e8f4cf8c` und können bei der Umsetzung abweichen.
- Nicht erneut analysiert: vollständige Runs. User28-Punkte (P19–P21, P27–P29) stützen sich auf die dortigen Reviews und wurden am Code gegengeprüft, nicht im Browser.
- Modellabhängige Wirkungen sind offline nur am Vertrag prüfbar (§9.5).
- Die Herkunft der 257 bestehenden Batch-Abweichungen ist nicht geklärt (§9.4).
- Aufwandsangaben sind Schätzungen ohne Zeitmessung.


---

## 14. GPT-Gegenreview – 13.12.2026

**Prüfstatus: Fachplan grundsätzlich angenommen, gezielte Präzisierungen vor Implementierungsfreigabe erforderlich.** Kein erneuter Runreview, keine Produktänderung und keine neue Nutzerentscheidung. GPT hat den vollständigen Fachplan (§0–13) gegen den Nutzerauftrag einschließlich P03-Nachtrag, E1–E7, die vorliegenden Reviews und gezielt den Produktcode am festen Referenzstand `e8f4cf8c319db1d9e04684b99497808b8bd0f57b` geprüft. Remote vor der Prüfung: main `ef9219f8`, Experiment unverändert `e8f4cf8c`. Die P03-Messung, Offline-Reproduktionen und Testzahlen sind Claude-Berichte; GPT hat sie nicht selbst ausgeführt. Die folgenden Codebefunde sind statisch geprüft. Der originale Fachplan bleibt unverändert; dieser Abschnitt ist ergänzendes Feedback, keine Freigabe und kein bereits geänderter Kanon.

### 14.1 Umfang, P03 und Nutzerentscheidungen

- Abdeckung vollständig: P01, P02 und P04–P35 besitzen jeweils einen Planabschnitt; P03 wurde ausdrücklich nach dem nachträglichen Nutzerauftrag bewertet. E1–E7 sind inhaltlich richtig übernommen (insbesondere E6 = A, E7 = C). Keine eigenmächtige Reduktion der 34 Punkte.
- P03 bleibt zurückgestellt. Zustimmung zur Einstufung L/hohes Risiko **relativ zum geplanten Patch**. Die berichteten 202/2235 Abweichungen (162 mechanisch, 28 fehlende turn.begun) sind das Ergebnis einer bewusst naiven Umschaltung und kein exakter Aufwandsschätzer einer entkoppelten Lösung. Der Code bestätigt aber die Kopplung von `enc.line` an XP, Abschluss, Initiative/Beitritt, Gruppenregeln und Rückzug; damit ist die Entscheidung auch ohne die Messung nachvollziehbar. Keine allgemeine Sololinie bauen. P06 darf die Linie gezielt bei einem tatsächlichen Helfer nutzen.
- Die vorgeschlagenen sieben APs und eine zusammenhängende Schlussabnahme sind sinnvoll. Kein neuer Nutzerentscheidungsblock und keine Wiederaufnahme zurückgestellter Themen. Die untenstehenden Präzisierungen sind Schutz- und Umsetzungsanforderungen innerhalb der gewählten Punkte, keine zusätzlichen Features.

### 14.2 Erforderliche Präzisierungen (Kernmechanik, nicht optionale Zusatzwünsche)

**GPT-FP01 – P01/P02/P04/P05: Bewegung durchgängig und Positionen nicht erfinden.**
- `src/action_input.js:79` leitet bei Angriff mit Annäherung derzeit zwingend `move_target:s.target` ab. Dass das interne Intentfeld existiert, genügt nicht: HUD-Selection, Validator/Composer, IR-Lowering, beide Vorschauen und Engine-Ausführung müssen eine bewusst fehlende Bewegungsreferenz von der alten impliziten Angriffsreferenz unterscheiden. Vorhandene explizit gerichtete Bewegung behalten. Vorschau ist eine Projektion des aktuellen Zustands, keine Trefferzusage nach gegnerischer Initiative.
- P04: F1/F2 als kleine Designfestlegungen akzeptabel. Kein tatsächlicher Sprint/kein awareness-Wechsel bei null legalen Schritten, keine Markierung verdeckter/unbeteiligter Wesen als Ziele. Expliziter Name darf die taktische Zulässigkeit nicht umgehen. Die Regel „Sprint endet sobald einer ENGAGED ist“ gilt für Annäherung ohne Ziel, nicht für Rückweichen. Eine bereits eröffnete pending_combat-Situation darf nicht einen zusätzlichen kostenlosen Zug erhalten. Test mit SHORT und LONG gleichzeitig, Rückweichen, fehlender Bandangabe, full cover, Kampföffnung.
- P05: Die aktuelle `position`-Zeile in `content/deltas.json` enthält nur who, band (Abstand zu Alaric), cover, **keinen Bezug zu einem Gegner**. F3 ist als Standard ohne Seitenwissen brauchbar, aber ein behaupteter typisierter Gegnerbeleg ist nicht implementiert. Keine neue Positionssprache nur für diesen Randfall: bestehende explizite Formation/Position auswerten, ansonsten einfache Standardregel. Insbesondere bekanntes SHORT nicht zu ENGAGED (x=0) machen, wenn keine Formation dies rechtfertigt; die Seite wählen, nicht den bekannten Abstand still verändern. Bei späterem Eintritt relativ zum aktuellen x des PC, nicht zum Ursprung, innerhalb der Linienregeln. Den Sonderfall eines Helfers beim Gegner nur bei tatsächlich belegtem Kontakt und konsistentem Abstand nutzen. P03 bleibt draußen.

**GPT-FP02 – P06: temporäre NPC-Hilfe ist der größte Einzelpunkt; klare Kampf- und Belohnungsgrenzen.**
- F4/F5 als vorläufige einfache Lösung angenommen: kein eigenständiger XP-/PP-/Lootanteil, keine automatische Party oder Forderung, Abrede nur für diese Szene/diesen Kampf. Siege eines tatsächlich in Alarics Begegnung mitkämpfenden Helfers können wie Party-Siege zählen. Keine neue Nutzerfrage erforderlich. Nicht aber fremde, selbständig ablaufende NPC-Kämpfe dem PC gutschreiben oder für bloßes Zuschauen persönliche Skill-/Passive-Leistung erzeugen. Eigene Leistungsbelege für Progression weiterhin verlangen. Bei bestehender Party bleiben deren Ansprüche/XP-Teilung unverändert; „Alaric wie Solokampf“ bedeutet nur: der Helfer ist kein zusätzlicher Teilungsempfänger.
- `src/combat.js:176–258, 1209ff, 1800ff` und `src/engine.js:908ff, 1067ff`: `enc.line` setzt im Bestand auch `enc.participation` voraus. Beim Übergang aus einem Solokampf muss daher ein gültiger PC-Teilnahmeeintrag entstehen, der bereits erworbene XP nicht verliert, ohne den Helfer zum Party-Arbeiter zu machen. Getötete Helfer dürfen nicht als feindliche Siege, Lootquellen oder quest credit erscheinen; keine Belohnung für den eigenen Verbündeten. Die bestehende Filterung nach !participation in endEncounterEvents reicht nicht, da Helfer absichtlich außerhalb participation liegen. Bei Verbündetenangriffen skillAreaTarget/caughtBy und explizite Angriffsabsicht erhalten, nicht „steht im Bereich“ als ausreichende Treffererlaubnis.
- Überführung des laufenden Encounters muss einmalig und als Event/Encounter-Snapshot vollständig gefaltet werden: aktuelle Bänder, Cover, HP/MP/STA, Initiative, Rundencursor, bestehende Zusagen, bereits erzielte Siege, Log, RNG erhalten; keine zweite Initiativeziehung, kein rückwirkender Schlag des Helfers, kein doppelt ausgeführter erzählter Angriff. Bei Rückzug, Tod, Kapitulation, Alarics Flucht/Ende des Kampfes Ressourcen und Status tatsächlich persistieren; kein Helfer als dauerhaft aktiver Kämpfer oder Gruppenkommandoziel. Falls auf der Linie nur noch Alaric kämpft, darf das Begegnungsende nicht hängen.
- Autonome Hilfe nur durch tatsächlich auf den konkreten Konflikt bezogene eigene Tat/Zusage; eine allgemeine freundliche Haltung oder das allgemeine `STANCE_PLEDGE`-Muster allein (world.js:887–906) reicht nicht. Keine alte ally-Notiz als neue Hilfe. Absprache ist ausdrücklich gewünschter NPC-Entscheidungspfad, kein zusätzlicher Call bei jeder Runde. Ein bedingtes „ja“ ist vor Erfüllung keine Teilnahme und kein automatisch gebuchter Preis. Neue Tests: Helfer stirbt/flieht/wechselnde Seite, mehrere Helfer + Party, Hilfe nach bereits besiegtem Gegner, verbündeter NPC in Flächenreichweite, Rückkehr aus Save mitten im Kampf, keine Quest-/XP-Buchung bei bloßem Zuschauen.
- Den Schutztest „Solokämpfe ohne Helfer bitgleich“ **AP-spezifisch** verstehen: P06 gegen unmittelbar vorherigen Stand bzw. auf Ereignisse/Mechanik beschränkt. P01/P02/P04, Ressourcen, Identität, Texte und andere ausgewählte Änderungen dürfen natürlich beabsichtigte Solokampfabweichungen erzeugen. §4.5, §8 und §9.4 entsprechend präzisieren; nicht einen unmöglichen Gesamt-Batch-Gleichheitsnachweis verlangen.

**GPT-FP03 – P07/P10: Belegbindung auch bei Timing und Mengen.**
- Klauselgrenze für alle bedingungsgebundenen Zweige prüfen: `openConditionNear` (finance_evidence.js:397ff) verwendet zusätzlich PRICE_TIMING und tradeReturn auf Satzrest. Unverwandtes „tomorrow“/Rückgabeklausel einer anderen Ware darf nicht dieselbe Fehlbindung erneut erzeugen. Umgekehrt echte Gesamtbedingung/gekoppeltes Los und Folgesatz erhalten. „if you pay now“ ist bei bloßer Spielerannahme normalerweise firm, nicht externer Vorbehalt.
- P10 im Prinzip gut, aber Original #76 „Dinner's two on top of that“ kann als eigene Angebotszeile/anderes Angebot extrahiert werden, obwohl die Währung aus derselben zusammenhängenden Preisrede hervorgeht. Nicht künstlich nur an gemeinsame Angebots-ID binden. Enger Beleg: gleicher nachgewiesener Sprecher, dieselbe zusammenhängende Preisaufzählung bzw. unmittelbare Referenz auf die genannte Goldangabe, eindeutige Preisstelle/Leistung. Keine Währung aus fremder/nicht zusammenhängender Aussage; keinen fehlenden Stückpreis oder Summen erfinden. Beide echten Inn-Texte #70 und #76 sowie Aufzählung mit Mengen, fremde Münze, zwei Sprecher, Gesamtangebot testen. Keine breite Finanzlockerung.

**GPT-FP04 – P11: tatsächlich erbrachte Behandlung, stabiler Anspruch und einmaliges Ereignis.**
- E3 bleibt 30 % MaxHP. Sofortige Behandlung bei einem eindeutig als sofort zu erbringende Behandlung vereinbarten Kauf ist sinnvoll. Verkäufer+Patient anwesend und Fehlen eines Timing-Worts reichen aber allein nicht als Erfüllungsnachweis, wenn die Leistung nur reserviert, angeboten, vorausbezahlt, verweigert oder unterbrochen wurde. Kauf und Erfüllung klar trennen, explizite sofortige Leistung mechanisch buchen und erzählen lassen; aus Narration erst später erbrachte Behandlung nur bei ausreichendem Erfüllungsbeleg. Kein Heilen aus einer bloßen Zusage.
- `paidServices` (trade.js:610–634) hält healing bisher nur im aktuellen sozialen Encounter, `claimsGiven` (711ff) verarbeitet lastingClaim und Konsequenzen wie Gegenstandsübergabe/Ortswechsel/Thread-Auflösung/Wissen, **keinen allgemeinen späteren Heilungsnachweis**. Später bezahlte Heilung fällt daher nicht automatisch unter den im Plan behaupteten bestehenden Pfad. Wenn der Plan spätere Behandlung zulässt, muss er sie auch als gezielt haltbaren, eindeutig adressierbaren Anspruch einschließlich Reload und wiederholtem Kauf absichern. Andernfalls einfach nur sofortige Behandlung anbieten/buchen und spätere Behandlung bis zu ihrer tatsächlichen Vereinbarung nicht als erfüllt markieren. Kein neues Medizin-System.
- `domain.js:280–304` erwartet bei service.fulfilled offer+line oder id+patient, nicht das vorgeschlagene `ref`. Mehrere Käufe derselben Zeile/Einheiten dürfen nicht über denselben Beleg oder ersten passenden offer+line vermischt werden. Bestehende Eventsemantik gezielt erweitern (eindeutige Kauf-/Einheiten-ID, Patient, gegeben/erfüllt), nicht aus dem Reducer beim Fold neue Events erzeugen. HP-Ereignis aus Engine-Erfüllung und Deckelung genau einmal, vollständig persistiert. Mehrere gekaufte Einheiten (F6) nur soweit im gewöhnlichen Dienstpfad sinnvoll: keine erzwungene Heilung mehrerer Einheiten im selben Zug, aber bezahlte Restleistung darf nicht verschwinden. Kein zweiter Recover aus der gleichen Leistung. Tests für mehrfache Käufe, spätere Leistung nach Szenenwechsel/Reload, Unterbrechung, volle HP und Revision. Der User29-Fall muss +49 HP bei MaxHP165 erhalten.

**GPT-FP05 – P12: Gildenabrechnung ohne Bruch alter Ansprüche.**
- E6 A und F7 (Abholung in jeder Gildenhalle, beim nächsten gemeinsamen Gildenbesuch) sinnvoll, ohne weitere Nutzerfrage. Verwahrung muss im Prompt/HUD/Claim-Zugriff wirklich als nicht mehr vom PC geschuldet gelten; nicht nur payClaim sperren. Noch nicht ausgezahlt an NPC ≠ noch vom PC geschuldet. Kein Wiederaufleben durch claim() / vestQuest / Revision / mehrfaches Betreten.
- `guild.js:1027ff` zahlt heute zuerst gesamten Lohn, danach `settleQuest` (`party_rewards.js:123–165`) legt/rekonziliert Ansprüche an und transferiert anwesende Anteile. Vorab-Abzug braucht bekannte **effektiv zustehende** Restbeträge, nicht rohe Zeilensummen (mehrere Zeilen je NPC, questEntitlement, schon gezahlte Beträge, halbe Verträge, Festgebühr, Teilsettlement). In einem einzigen deterministischen Abrechnungspfad konsistent buchen, weder doppelt vom Gildenlohn noch vom PC-Konto abziehen. Ein explizit vereinbartes Festhonorar kann höher als die tatsächliche Questzahlung sein: keine negative Gildenauszahlung, kein fingiertes Gildengold, kein stilles Erlöschen des nicht gedeckten Restes. Für einen nicht durch die Questzahlung gedeckten Rest bisherige Anspruchsregel erhalten; keine neue automatische Belastung des PC außerhalb der gewählten Verwahrung. Abrechnung muss auch die bestehenden Quest-/Transaktionsbelege (gross payout vs net receipt) erhalten. Abholung über dieselbe Claim-Referenz exakt einmal; keine Abholung bei bloßer Anwesenheit einer anderen gleichnamigen Person. Tests mit gemischt anwesend/abwesend, mehreren Sonder-/Standardansprüchen, überhoher Festgebühr, Teilzahlung und Abholung über mehrere Hallenbesuche.

**GPT-FP06 – P17/P18: Beleg statt automatischer Dublette und wirksame Namensauswahl.**
- Tam ist der ca. zehnjährige Physicker-Gehilfe, nicht ein neuer Gildenmann. Die beiden Fehlerpfade sind korrekt belegt (`identity.js:130–158`, `world.js:3431–3458`). P17 ist nicht nur ein Name-Filter: explizite Abgrenzung muss vor exaktem Namen/ID greifen und mit vorhandenen same-answer refs, roleBound, legitim bekannter ID und Rollen-NPC-Benennung verträglich sein. Ein lokaler Ref derselben Antwort darf nicht für jede Folgelinie erneut als neue Person behandelt werden.
- F8 in der pauschalen Form **nicht** übernehmen. Fehlender Rückkehrbeleg allein ist nicht positiver Beleg einer anderen Person. Bei tatsächlicher belegter Neueinführung (Tam-Junge) neue ID; bei eindeutigem bekanntem Bezug echte Rückkehr; bei mehreren plausiblen Kandidaten oder unklarer Referenz Mehrdeutigkeit erhalten und zustandsverändernde Zuordnung zurückhalten, statt automatisch einen Namensvetter zu erzeugen. Kein Doppelgänger nur wegen eines fehlenden optionalen Zitats. `calledAs` für exakten Namen ist tautologisch, wenn nur das Extraktor-Namensfeld als Quelle dient; es muss auf die tatsächliche Spieleransprache/Quelle bezogen sein. `party` darf auch nicht einen ausgeschiedenen oder anderswo wartenden NPC ohne Beleg hereinholen. Bekannte ID allein nicht blind umdeuten. `distinct_from` wieder verdrahten, aber nur belegte Abgrenzungen, gültige konkrete IDs, alle plausiblen Kandidaten ausschließen (ENT-378) und bei Widerspruch nicht einfach das letzte Modellfeld gewinnen lassen. Auch anwesender gleichnamiger NPC kann ein anderer sein; den Totenschutz nicht durch automatische Neuanlage umgehen. Test: Tam, gleichnamig anwesend, bekannte ID ohne neues ref, echte Erstbegegnung nach Hörensagen, Rückkehr/PULSE, Ambiguität mehrerer Namen, gleicher Ref innerhalb einer Antwort, Toter und legitimer Namensvetter. Die Ausführungsdiagnose darf nicht Namenswissen des Spielers erweitern.
- P18 E7=C angenommen. Statt „use one of these or another uncommon name“ als gleichrangige freie Wahl die zuvor vereinbarte Auswahlregel: für gewöhnliche neue Namen **vorrangig/verbindlich Kandidaten** verwenden; freie Wahl als Ausnahme wenn Kandidaten ungeeignet/erschöpft oder fest etablierter Name. Sonst bleibt genau die beobachtete Modellpräferenz für Tam/Bren bestehen. Pool-Ausschluss auch für Rufnamen, normalisierte Schreibweisen, mehrere neue Personen je Antwort, feste Kanonnamen, verstorbene Personen. Familiennamen dürfen wiederkehren. Technische Ausschlussliste für bekannte Fiktions-/Kanonnamen sinnvoll, aber keine unrealistische Garantie, jeden Namen einer realen Person weltweit auszuschließen. Selektor deterministisch, getrennt vom Kampf-RNG; Auswahl nach stabiler Kampagnen-/Zugidentität, keine dauerhafte Kandidatenreservierung. Nutzerprüfung der Qualität genügt später; kein zusätzlicher Modellcall.

**GPT-FP07 – P20/P21: keine Wissensfreigabe durch Modellselbstbestätigung.**
- `knowledge.js:pcNameRecipients` kehrt bei fehlendem pcSaysName-Vorstellungsmuster mit leeren hearers zurück. Die vorgeschlagene Zusatzbedingung „hearer && NPC bestätigt“ kann den konkreten Tippfehler daher ohne Anpassung dieser gemeinsamen Prüfung gerade nicht lösen. Eigenständige enge Erkennung einer gesprochenen erkennbaren Selbstvorstellung (Tippfehler/verkürzte Formel), danach dieselbe Empfänger-/Sicht-/Flüster-/Schreibprüfung. Name in beliebiger Nachricht plus Narrator nennt ihn ist **kein** Beleg. Gegenproben: Alaric in Gedanken/Sternchen, Zitat einer dritten Person, „do not tell him I'm Alaric“, Frage nach jemand anderem, unbekannter Nachname, privates Schreiben. Bestätigungszitat nur unterstützend und tatsächlich zuordenbar.
- P21 Kopfzeile „Only the named source and those present then know it“ ist zu stark: Anwesenheit heißt nicht immer Kenntnis; andere können unabhängig informiert sein, Quellen selbst können sich irren. Formulierung etwa „Private recall; source indicates where Alaric learned this, not what other NPCs know. Others know only from their own established evidence.“ Unbekannt nicht als konkrete Quelle erfinden. Keine neuen Wissensbuchungen.

**GPT-FP08 – P32/P33: Toleranz und Doppelvergabe eng absichern.**
- P32: rekursives Entfernen **aller** unbekannten Felder in beliebiger Tiefe geht über harmlose Schema-Zusätze hinaus. `guild.js:1613–1634` entfernt heute bewusst nur identische Ortskopien bzw. harmlose species_id-Kopien und verweigert andere Orte/Arten. Der Plan akzeptiert ausdrücklich `habitat.place` mit anderem Ort. Das kann einen semantischen Widerspruch verdecken. Harmlos bedeutet nicht vom Schema gelesen, keine mechanische Aussage/kein widersprechender Ort, Ziel, Typ, Art, Menge, Lohn oder Bedingung. Kleine Allowlist/semantische Prüfung; eindeutiger kanonischer Hauptort kann bei bloßem redundanten Zusatz gelten, aber echte widersprüchliche Orte oder Arten nicht still verwerfen. Pflichtfelder/Enums/Mechanik prüfen wie bisher. Konkreten Originalwert des Tag-1-Falls prüfen und nur bei belegter Harmlosigkeit ohne Retry annehmen. Diagnosepfad erhalten.
- P33: gleicher Zug + gleiche Menge + grobe Klasse + Ort sind **kein hinreichender Identitätsbeleg**. Zwei echte zusätzliche Tränke können neben zwei Engine-Belohnungstränken liegen; die geplante Regel würde sie unter Umständen löschen. `firewall.js:205ff` schützt bisher gerade gegen grobe Wortgleichheit. `booked.grants` ist zudem derzeit ein String-Array im Namensabgleich; nicht blind durch Objekte ersetzen. Bevorzugt Engine-Grant mit eindeutiger ID/Herkunft und Narrator-/Extractor-Anweisung „already granted, not a second object“; bei eindeutig als dieselbe Belohnung referenzierter Objektzeile Doppelanlage verhindern. Bei nicht auflösbarer Identität keine zweite PC-Gutschrift allein aus der Beschreibung; echte zusätzliche Funde dürfen weiterhin etabliert werden. Original #136 und gleichzeitiger echter weiterer Fund **gleicher Menge und Klasse** als Gegenprobe, nicht nur andere Menge. Kein genereller Lootumbau.

**GPT-FP09 – P26/P27/P34/P35: UI und Evidenz nicht vermischen.**
- P26: Stufe pro Regel als Default geeignet, aber abhängig von konkreter Folge überschreibbar. `engine_recovery` oder doppelte Meldung nur audit, wenn tatsächliche gewünschte Buchung bereits erfolgte; fehlende HP, verlorene Spielerhandlung, falsche Korrektur oder relevant verweigerte Modellbuchung nicht verstecken. Unbekannte Regeln mindestens in Details, wesentliche Handlungsfehler im normalen Panel. Audit unverändert.
- P27: Auftrag verlangt natürliche **sichtbare** HUD-Texte bei Erhalt des Modellkontexts/Autorisierungsbelegs. Claude ändert ausdrücklich auch m.mes und streicht den bisherigen Schutzsatz. Bevorzugt vorhandene getrennte displayInput/Anzeige verwenden und den maschinellen Schutzkontext (einschließlich „goods stay mine until I accept“) separat weitergeben; alternativ kurze natürlich generierte Nachricht mit exakt gleicher typisierter Autorität und zusätzlichem unverändertem Modellhinweis. Vorlagen dürfen keine Rede als geschehen, keine ausgeführte Attacke vor Prüfung und keinen Kauf statt Gebotsanfrage behaupten. Keine alten Texte umschreiben. Tests auch bei Freitext+HUD, Edit/Swipe/Regenerate und gemischtem Gebot; keine ungewählte Freitextinterpretation wenn typed IR veraltet/ungültig.
- P34: Filter „Tod seit letztem scene.moved“ widerspricht eigenem Ziel/Test, bei Rückkehr vorhandene Leichen am tatsächlichen Ort erneut zu zeigen. Nach tatsächlichem Abschnitt/Ort filtern, nicht nach Todeszeit. Beim Wegwechsel nur erwiesenermaßen zurückgelassene Wesen aus scene.present nehmen, nicht sämtliche lebenden Kreaturen pauschal; verfolgende Gegner und aktive Kampfteilnehmer erhalten. Beute/Leichen am richtigen Ort, keine Identitätslöschung.
- P35 F10: Die Schwelle „mindestens 200 Zeichen danach“ ist kein Beweis, dass alles vor einem einzelnen schließenden Tag Denktext ist. Ein echter Dialog/erzählter Absatz kann vorher stehen. Vollständig begrenzte eindeutig technische Blöcke/isolierte Tags entfernen, bei unpaarigem Tag nur klar belegtes Artefakt entfernen, keinen umfangreichen Text allein wegen Restlänge abschneiden. Bei Original #22 gezielte reproduzierbare Erkennung des tatsächlich doppelten Entwurfs prüfen; andernfalls Tag entfernen und Diagnose statt Inhaltsverlust. `runtime.js:1224ff` verlangt bewusst bytegetreue Evidenz außer alten Blöcken. Originalantwort tatsächlich reversibel erhalten (entfernter Text mit Position/Originaltext, nicht bloß Länge+Hash, die keine Rekonstruktion erlauben); bereinigte Fassung für Anzeige, Extraktor und text_hash konsistent, auch bei Streaming und Swipe. Keine künstliche Veränderung von normalen englischen Dialogen. Test mit gültiger Prosa vor </think> und langem Rest sowie vollständigem Think-Block, leerem Rest, mehrfacher Revision.

### 14.3 Weitere kleinere Planpräzisierungen und Annahme der übrigen Punkte

- P08: neues auswählbares Angebot als Default ist gut; aktuelle gültige bewusste Auswahl nicht beim Refresh überschreiben. `offerRows` liefert die tatsächlich gültigen Zeilen/Los-/Gebotsauswahl; kein zweites abweichendes Buyability-Kriterium. P09: remote nur wirklich bekannte und noch offene Angebote, vorhandene Perspektiv-/Ortsabfrage nutzen (nicht aus fehlendem Feld known automatisch Bekanntheit ableiten); stale Angebote als früheres Angebot statt garantiert aktuell kennzeichnen. P13: Perspektivname/Rolle; fehlende Entität nicht als echten Namen ausgeben.
- P14/P15/E4 angenommen (50 % Rast, 10 % Reise); bei Reise-STA muss der Bruchteilswert auch im Reducer/Fold gespeichert werden, nicht nur in emitted Events. MP-Parameter nicht versehentlich umbenennen/brechen; dieselbe tatsächliche Reisezeit und Teilnehmerregel. P16/E5 angenommen; native accept/decline nur für echte Passivangebote, eindeutige Angebotsreferenz bzw. Auswahl, sichere Phase und vorhandene Austauschbedingungen, kein zusätzlicher Tick/Puls. Bei decline keine neue automatische Entscheidung; HUD und Befehl denselben Pfad nutzen.
- P19 Vertragsergänzung sinnvoll; konkrete Abwesenheit und where-Beleg, keine Abgänge aus Schweigen; Mock belegt nur Verarbeitung, natürliche Wirksamkeit offen. P22 Aktivsatzkorrektur sinnvoll; nicht bloß Regex-Ausnahme, auch tatsächliche Opfer mit nachfolgendem Objekt-/by-Text und zusammengesetzte Sätze prüfen. P23/P24/P25 angenommen: bereits vorgemerkter Hinweis, richtiger Anker, tatsächliche Deckungsberechnung; P24 im tatsächlichen outcome record prüfen, nicht annehmen dass expected_band/area_band stets gespeichert sind. Keine Anzeige erfundener Anker. P28/P29/P30 angenommen; F9 sieben Spieltage als unverbindliche reine Anzeigegrenze akzeptabel, aktive Aufträge/Absichten auch bei resolved schützen. P31 kurze Liste abgeschlossener Aufträge sinnvoll, keine pauschale Sperre, keine Lohnänderung. P05/P06-Implementierung muss P34-Szenenbereinigung respektieren. P25 Quellenkennung in Matrix ist C29-08 statt C29-07 (kleine Dokumentationskorrektur).
- Reihenfolge P17 und P18: Identitätskorrektur getrennt zuerst oder im selben AP mit isoliertem Rot-/Grüntest ohne Namenspool nachweisen; der Pool darf Fehler nur seltener machen, nicht Tests verdecken. Vertragsrevisionen bündeln, betroffene Planner-/Extractor- und Narrator-Kontexte nach tatsächlicher Änderung erfassen.

### 14.4 Abnahme und Abschlussentscheidung

- AP0-Baseline (Batch **und** Modern) am festen Referenzstand sinnvoll, ohne Referenzwechsel. Die 257 offenen Batch-Fälle sind berichteter Ausgangsbefund; bei AP0 zusätzlich Modern-Ausgangsmenge und Fingerabdrücke festhalten. Bestehende Abweichungen nicht als neue Fehler zählen, aber auch nicht automatisch als akzeptiert ausgeben. Die abschließende Release-Suite kann bei vorhandenen offenen Abweichungen nicht pauschal als vollständig grün bezeichnet werden; differenziert nach Baseline, neuen beabsichtigten und ungeklärten Abweichungen berichten. Keine allgemeine Übernahme ins reguläre Produkt ohne deren Klärung. Schutztest P06 AP-spezifisch (FP02), Promptänderungen nicht mit Zustandsänderungen verwechseln.
- Keine vollständige Suite nach jedem kleinen AP-Einzelschritt; gezielte Rot/Grün-/Schutzprüfungen, betroffene core/ui/quick-Profile, einmalige gemeinsame technische Schlussabnahme und isolierte ST-Prüfung. Tatsächliche Befehlsargumente gegen docs/TESTS.md und package.json prüfen. Keine echten Provideranfragen, persönlichen ST-Daten oder Save-Migrationen.
- F1/F2, F4/F5, F7 und F9 im beschriebenen Rahmen angenommen; F3, F6, F8 und F10 nur mit den obenstehenden Präzisierungen. Keine weitere fachliche Nutzerentscheidung erforderlich, sofern diese einfachen Grenzen eingehalten werden. Keine neue Aufgabe/Feature außerhalb der gewählten 34 Punkte.
- **Empfehlung:** Claude soll die gezielten fachlichen Schutzpräzisierungen in den Plan einarbeiten und einen kompakten Änderungsnachweis zu GPT-FP01–09 liefern. Kein zweiter umfassender Fachplan und keine erneute Grundsatzdiskussion. Danach kann der Nutzer über die Implementierung des gesamten 34-Punkte-Patches entscheiden. P03 bleibt zurückgestellt. Die jetzige Prüfung ist keine Implementierungsfreigabe.
