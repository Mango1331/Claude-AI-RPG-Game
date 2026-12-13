# Avereth – Fachplan großer User29-Verbesserungspatch

**Status: Fachplan, keine Implementierungsfreigabe.** Erstellt am 12./13.12.2026 von Claude im Auftrag „Avereth – Fachplan großer User29-Verbesserungspatch“, einschließlich der „Ergänzung zu P03“. Es gibt keine Produktänderung, keine Änderung am Entwicklungsbranch, keine Versionsanhebung, keine Installation, keine Modellanfrage und keine Produktfreigabe. Im Plan beschriebene Regeln sind **geplant**. Sie gelten erst als Produktkanon, wenn der Nutzer sie freigibt, sie umgesetzt und abgenommen sind.

**Stand 13.12.2026 nach GPT-Gegenreview (§14):** Plan grundsätzlich angenommen. Die Präzisierungen GPT-FP01 bis GPT-FP09 sowie §14.3 und §14.4 sind in die betroffenen Abschnitte eingearbeitet, jeweils mit dem Vermerk „GPT-FPnn“. Der Änderungsnachweis steht in [§15](#15-änderungsnachweis-zum-gpt-gegenreview). Umfang (34 Punkte), E1–E7 und die Rückstellung von P03 bleiben unverändert. Weiterhin keine Implementierungsfreigabe.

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
14. [GPT-Gegenreview – 13.12.2026](#14-gpt-gegenreview--13122026)
15. [Änderungsnachweis zum GPT-Gegenreview](#15-änderungsnachweis-zum-gpt-gegenreview)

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
- **Nutzerentscheidungen:** Für die Umsetzung ist **keine** weitere Nutzerentscheidung zwingend erforderlich (§10). Die Festlegungen, die der Plan selbst trifft, sind gekennzeichnet und von GPT prüfbar. Dazu gehören XP und Beute bei NPC-Hilfe, der Ort der Abholung verwahrter Anteile und die Standardposition von Begleitern. Nach dem GPT-Gegenreview sind F3, F6, F8 und F10 präzisiert (§10, §15).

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
  - Diese Trennung ist so zu schreiben, dass **P06** an Kämpfen ohne Helfer nichts ändert.
  - Der Schutztest ist **AP-spezifisch** (GPT-FP02): Er vergleicht den Stand nach P06 mit dem unmittelbar vorherigen Stand (nach P01/P02/P04/P05) und beschränkt sich auf Ereignisse und Mechanik der Kämpfe ohne Helfer. Beabsichtigte Solokampfabweichungen aus P01, P02, P04, den Ressourcen (P14/P15), der Identität und den Texten sind davon nicht betroffen. Ein Gesamt-Batch-Gleichheitsnachweis gegen die AP0-Basis wird nicht verlangt (§9.4).
- **Wiederaufnahme** nur mit ausdrücklichem Nutzerbeschluss, sinnvoll nach einem Spieltest mit P01/P02/P04–P06. Dann als eigener Patch mit:
  1. vollständiger Trennung von Geometrie und Gruppenlogik;
  2. Festlegung der Solo-Flucht- und Randregeln als Kampfregel;
  3. eigener Replay-Abnahme.

---

## 5. Zielarchitektur des Patches

Der Patch führt keine neue Architektur ein. Er stärkt fünf bestehende Linien:

1. **Engine bucht, was sie entscheidet, und zwar einmal und mit stabiler Referenz.**
   - Bezahlte Heilung (P11): bei ausdrücklich sofortiger Behandlung im Kaufzug oder bei ausdrücklicher Einlösung eines gehaltenen Anspruchs, gebunden an eine eindeutige Kauf- und Einheitenkennung (`service.granted`/`service.fulfilled` über den bestehenden Weg `id`+`patient`).
   - Gildenverwahrung (P12): bei der Abgabe, an der Forderung `party.claim`, im bestehenden Abrechnungspfad aus Bruttolohn und anschließender Verwahrungsbuchung (GPT-FP05).
   - Regeneration (P14/P15): bei Rast und Reise, mit Bruchteilsübertrag.
   - Passivannahme (P16): über den Befehl.
   - Jedes Mal folgt das Modell der gebuchten Zeile und erfindet keine eigenen Werte. Ein Extraktorwert für dieselbe Sache wird abgewiesen.
2. **Ein Vorschau- und Ausführungspfad.**
   - Annäherung, Sprint und Flächenanker (P01, P02, P04) rechnen Vorschau und Buchung mit derselben Funktion: `approachedBy`/`sceneStep` vor dem Kampf, `projectedStep`/`attackAction({validateOnly})` im Kampf.
   - Das HUD misst nichts selbst.
3. **Gleiche Linie für Gruppen und Helfer.**
   - P05 und P06 nutzen `startLine` und `addCombatant` mit Linie.
   - Neu ist der Helferstatus `enc.helpers`. Er ist getrennt von `enc.participation`: Teilnahme an XP, Beute und Party gibt es nur für Party-Mitglieder. In einem Helferkampf ohne Party erhält Alaric einen gültigen eigenen Teilnahmeeintrag, weil der Bestand die Linie an `participation` koppelt (GPT-FP02).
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
  - **Präzisierung (GPT-FP01):** Die ganze Kette unterscheidet eine **bewusst fehlende** Bewegungsreferenz von einer gewählten: HUD-Auswahl, Validator und Composer, IR-Lowering, beide Vorschauen (vor und im Kampf) und die Engine-Ausführung. Eine explizit gerichtete Bewegung bleibt erhalten. Die Vorschau ist eine Projektion des aktuellen Zustands und keine Zusage für den Zustand nach den Zügen der Gegner.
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
  - **Lowering (GPT-FP01):** `lowerActionSelection` leitet heute bei Angriff mit Annäherung zwingend `move_target: s.approach ? s.target : null` ab (`action_input.js:79`) [C]. Künftig trägt die HUD-Auswahl ein eigenes Feld `move_target`. Ist das Feld vorhanden, gilt es, auch als `null` („bewusst ohne Ziel“). Fehlt es, gilt die bisherige implizite Referenz `s.target`. So bleiben ältere gespeicherte Auswahlen und Replays in ihrer Bedeutung, und die neue zielfreie Annäherung ist eindeutig.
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
  - Ältere Auswahl ohne Feld `move_target` wird wie bisher gelowert; neue Auswahl mit `move_target: null` bewegt ohne Ziel (GPT-FP01).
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
     - Außerhalb eines Kampfes nur, wenn mindestens ein **taktisches Ziel** anwesend ist. Das sind die anwesenden, sichtbaren, nicht toten Wesen mit Band, die `tacticalHere(state,{friendly:false})` liefert. Ein ausdrücklich genanntes Wesen ist nur Ziel, wenn es selbst diese Bedingungen erfüllt: Der Name umgeht die taktische Zulässigkeit nicht (GPT-FP01). Verdeckte oder unbeteiligte Wesen werden nie als Ziele markiert.
     - Kein Sprint für Reisen, Wege oder Personen ohne taktische Bedeutung. Dort bleibt es Erzählung, mit der Notiz „Kein taktisches Ziel: Laufen wird erzählt, nichts gebucht“.
  2. **Wirkung:**
     - Zwei Szenenschritte nach der P01-Regel (mit oder ohne Ziel), als ganze Handlung.
     - Kein Angriff, kein Skill und kein Trank im selben Zug, damit es **keine doppelte freie Kampfaktion** gibt. „Sprint plus Angriff“ wird verweigert mit der Notiz „Sprint ist die ganze Handlung; Annäherung plus Angriff ist ein Schritt“.
     - Die bestehende Annäherung mit Angriff vor dem Kampf (ein Schritt plus Angriff, N5 B, ENT-421) bleibt der Weg zum Angreifen.
  3. **Maximaler Restschritt:**
     - Höchstens zwei Bänder, nie über ENGAGED hinaus.
     - Erreicht schon der erste Schritt das Ziel, wird vor dem Kampf genau ein Schritt gebucht, mit der Notiz „Ein Schritt reicht bereits“. Außerhalb des Kampfes kostet das nichts. Im Kampf bleibt die bestehende Verweigerung `SPRINT_SHORT`.
     - Ohne Ziel zählt der nächste Gegner. Bei **Annäherung** ohne Ziel endet der Sprint, sobald einer ENGAGED ist. Beim **Zurückweichen** gilt diese Grenze nicht: zwei Schritte weg, höchstens bis LONG (GPT-FP01).
     - Gibt es **keinen legalen Schritt**, findet kein Sprint statt: keine Buchung, kein Wechsel der Wahrnehmung, nur die Notiz mit dem Grund.
  4. **Wahrnehmung:**
     - Ein Sprint ist nicht leise. Sprintet Alaric auf Wesen zu, die ihn nicht bemerkt haben (`scene.awareness` ≠ `aware`), werden diese als `aware` gebucht, und zwar nur die Ziele des Sprints.
     - Ein nachfolgender Angriff ist damit kein Hinterhalt. Das verhindert die Lücke „ungesehen heransprinten und kritisch treffen“.
  5. **Übergang in den Kampf mitten in der Bewegung:**
     - Die Engine bucht beide Schritte vor der Erzählung. Ein Sprint ohne Angriff beginnt selbst keinen Kampf.
     - Reagiert ein Gegner in der Antwort mit einem Angriff, entsteht der Kampf wie heute aus seiner Festlegung, mit den Bändern **nach** dem Sprint.
     - Alarics Sprint war seine Handlung dieses Spielerzugs. Im eröffneten Kampf erhält er seinen ersten Zug regulär in der Initiativereihenfolge, ohne zusätzlichen freien Schritt.
     - Steht schon ein Kampf bevor (`pending_combat`) oder läuft einer, gilt der bestehende Kampfsprint unverändert. Eine bereits eröffnete `pending_combat`-Lage erhält durch den neuen Pfad **keinen** zusätzlichen kostenlosen Zug (GPT-FP01).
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
  - GPT-FP01: Gegner auf SHORT und LONG gleichzeitig; Zurückweichen (zwei Schritte trotz ENGAGED-Gegner); Wesen ohne Bandangabe (Standard MEDIUM nach U28-03); Ziel in voller Deckung nach der bestehenden Sichtregel von `tacticalHere`; null legale Schritte (keine Buchung, keine Wahrnehmungsänderung); Sprint bei bereits offener `pending_combat`-Lage ohne Zusatzzug; Kampferöffnung nach dem Sprint.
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
  3. Ohne Formation und ohne Band oder mit Band ENGAGED zu Alaric → **neben Alaric**, x = 0.
  4. Ohne Formation und mit etabliertem Band SHORT, MEDIUM oder LONG zu Alaric → **auf Alarics Seite** im etablierten Abstand, x = −bandIndex (SHORT −1, MEDIUM −2, LONG −3). Gewählt wird nur die Seite; der bekannte Abstand wird nicht still verändert, insbesondere wird SHORT nicht zu ENGAGED (GPT-FP01).
  5. Ein Begleiter steht nur dann bei einem bestimmten Gegner, wenn eine bestehende typisierte Lage das belegt und der Abstand zu Alaric damit verträglich ist. Das ist praktisch nur der Beitritt eines Helfers mit belegtem Nahkontakt zu diesem Gegner (P06). **Keine neue Positionssprache:** Die `position`-Zeile in `content/deltas.json` kennt nur `who`, `band` (Abstand zu Alaric) und `cover`, **keinen** Gegnerbezug [C], und bleibt so (GPT-FP01).
  - Gegner bleiben auf `+Band`.
  - Dieselbe Regel gilt in `addCombatant`, wenn ein Mitglied während des Kampfes dazukommt, dann **relativ zum aktuellen x von Alaric** (nicht zum Ursprung) und innerhalb der Liniengrenzen `lo`/`hi`. Stehen auf beiden Seiten Gegner, kommt der Begleiter auf die dem nächsten Gegner abgewandte Seite; ist dort kein Platz, auf das nächste zulässige x derselben Seite.
- **Grenzen/Schutz:**
  - Keine Seitenerkennung aus Prosa: Nur Formation, typisierte Bänder und belegter Nahkontakt (P06) zählen.
  - Keine neue Formation.
  - Spätere Bewegung, `lineTarget`, Schutz- und Taktikaufträge bleiben unverändert.
- **Wechselwirkung:** P06 verwendet dieselbe Regel für Helfer. Die P03-Rückstellung ist davon unberührt.
- **Tests:**
  - Rot/Grün: Begleiter auf MEDIUM steht nicht neben dem Gegner.
  - Begleiter auf SHORT bleibt SHORT (x = −1), nicht ENGAGED.
  - `front` und `rear`.
  - Beitritt während des Kampfes relativ zu Alarics aktuellem x, auch nach Alarics Bewegung und am Linienrand.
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
  - **Autonome Teilnahme:** Die Antwort zeigt eine eigene Tat des NPC gegen einen Gegner **dieses** Konflikts oder eine nicht verneinte Zusage in eigenen Worten, die sich auf **diesen** Konflikt bezieht. Freundlichkeit oder bloße Anwesenheit genügen nie. Die bestehende Haltung `ally` allein genügt ebenfalls nicht (GPT-FP02): Ihr Leser akzeptiert eine allgemeine Zusage nach dem Muster `STANCE_PLEDGE` ohne Konfliktbezug (`world.js:887–906`) [C]. Eine ältere `ally`-Notiz ist keine neue Hilfe.
  - Der NPC kann ablehnen und sich jederzeit zurückziehen.
- **Lösung:**
  1. **Helferstatus:**
     - `enc.helpers[id] = {from, to, via:'agreement'|'stance', evidence}`, getrennt von `enc.participation`.
     - `npcTurn` behandelt `participation[id] || helpers[id]` gleich für Zielwahl (`lineTarget`), Angriff, Bewegung und Flucht.
     - `participation` bleibt Party-Mitgliedern vorbehalten (XP-Anteile, Beute, Fortschritt, Gruppenbefehle).
     - **PC-Teilnahme (GPT-FP02):** Im Bestand setzt `enc.line` auch `enc.participation` voraus: `initEncounter` setzt beide zusammen (`combat.js:216–224`), und das Kampfende liest die Teilnahme für Kontakte und Gruppenende (`combat.js:1448, 1464, 1501`) [C]. Ein Helferkampf ohne Party erhält deshalb `participation = {pc:{from:0}}`. Beim Übergang aus einem Solokampf übernimmt der PC-Eintrag die bisherige Leistung (`from:0` und `qualified`, wenn Alaric schon gekämpft hat), damit bereits verdiente XP (`pending_xp`) nicht verloren gehen. Der Helfer wird dadurch nicht Party-Arbeiter.
     - **Besiegte Helfer (GPT-FP02):** Heute kommt jeder besiegte Kämpfer ohne Teilnahmeeintrag in `enc.defeated` (`combat.js:1259`) und zählt damit als Gegnersieg mit XP (`combat.js:1810, 1816`). Für Helfer gilt künftig `!participation[id] && !helpers[id]`. Ein toter oder bewusstloser Helfer ist kein Gegnersieg, keine XP-Quelle, keine Beutequelle (`v4/loot.js`) und kein Questfortschritt. Der Filter `!participation` in `endEncounterEvents` allein reicht nicht, weil Helfer absichtlich außerhalb der Teilnahme stehen.
  2. **Geometrie:**
     - Kampf mit Helfer heißt immer Linie. Beginnt der Kampf mit Helfer, erzeugt `initEncounter` die Linie (`startLine` mit dem Helfer als Linienmitglied nach der P05-Regel).
     - Tritt ein Helfer einem laufenden **Solokampf** bei, wird der Kampf einmalig auf die Linie überführt:
       - x jedes Kämpfers = `+bandIndex(current.band)`, Alaric = 0;
       - der Helfer nach P05, bei einer Tat gegen einen bestimmten Gegner im Nahkampf an dessen Position;
       - `projectBands`.
     - Ab da gelten die Linienregeln (Flucht als Wurf, Rand) für den Rest dieses Kampfes. Das ist die bestehende Regel für Kämpfe mit Verbündeten.
     - **Überführung einmalig und vollständig (GPT-FP02):** als ein Event bzw. Encounter-Schnappschuss im Turn-Record, der beim Fold genau so wieder entsteht. Erhalten bleiben aktuelle Bänder, Deckung, HP/MP/STA, Initiative und Rundencursor, bestehende Zusagen und Absprachen, bereits erzielte Siege, Log und RNG-Stand.
     - Keine zweite Initiativeziehung für die bisherigen Kämpfer. Der Helfer erhält seinen Platz nach der bestehenden Beitrittsregel von `addCombatant`.
     - Kein rückwirkender Schlag des Helfers: Die erzählte Tat, die den Beitritt belegt, ist Beitrittsgrund und wird nicht zusätzlich mechanisch ausgeführt. Seine erste mechanische Handlung ist sein nächster eigener Zug.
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
     - Bei Rückzug, Tod, Kapitulation, Alarics Flucht und Kampfende werden Ressourcen und Status des Helfers tatsächlich gebucht und persistiert. Er bleibt danach kein aktiver Kämpfer und ist nie Ziel von Gruppenbefehlen (GPT-FP02).
     - **Kein hängendes Kampfende:** `terminal` prüft Kontakte über `participation` und `helpers`. Fällt der letzte Helfer aus und kämpft nur noch Alaric auf der Linie, endet der Kampf nach der bestehenden Linien-Endregel mit Alaric allein.
  5. **XP, Beute, Auftrag** (einfache Festlegung, keine Nutzerfrage nötig):
     - Der Helfer erhält **keinen** XP-Anteil und keinen Fertigkeitsfortschritt aus Alarics Kampf, keinen Beuteanteil und keine Forderung.
     - „Alaric wie im Solokampf“ heißt nur: Der Helfer ist **kein zusätzlicher Teilungsempfänger** (GPT-FP02). Bei bestehender Party bleiben deren XP-Teilung und Ansprüche unverändert.
     - Von einem Helfer besiegte Gegner zählen für Alarics Auftrag wie Siege von Party-Mitgliedern (bestehende Zählung über `enc.defeated`), aber nur, wenn der Helfer **in Alarics Begegnung** mitkämpft. Fremde, selbständig ablaufende NPC-Kämpfe werden Alaric nicht gutgeschrieben.
     - Für bloßes Zuschauen entsteht kein persönlicher Skill-, Passiv- oder Lernfortschritt. `fightProgress` und `fightGrowth` verlangen weiter eigene Leistungsbelege Alarics.
     - Eine **vereinbarte Bezahlung** des Helfers ist gewöhnlicher Handel oder ein Geschenk und keine Forderung des Party-Systems.
  6. **Keine dauerhafte Party, kein dauerhafter Anteilsvertrag:**
     - Mit dem Kampfende entfällt `enc.helpers`.
     - Die Haltung `ally` bleibt als Weltgedächtnis (Haltungsnotiz), begründet aber keinen automatischen Beitritt im nächsten Kampf. Dort braucht es eine neue Absprache oder einen neuen Beleg.
  7. **Absprache vor und während des Kampfes:**
     - Vor dem Kampf: Die angenommene Bitte hält bis zum nächsten Kampf an diesem Ort und in dieser Szene, längstens bis zum Szenenwechsel. Dann tritt der NPC mit dem Kampfbeginn bei.
     - Während des Kampfes: Die Bitte ist Alarics Zug (wie die Taktikanfrage im Party-Kampf). Der NPC entscheidet im selben Zug über den bestehenden Aufruf; bei Annahme tritt er in seiner Initiative bei.
     - Ein Entscheidungsaufruf je ausdrücklicher Bitte, **kein** Aufruf je Runde (GPT-FP02).
     - Ein **bedingtes Ja** („wenn du zahlst“, „wenn er zuerst angreift“) ist vor Erfüllung der Bedingung keine Teilnahme und bucht keinen Preis. Eine vereinbarte Bezahlung bleibt gewöhnlicher Handel.
- **Grenzen/Schutz:**
  - Keine neue Modellrolle und kein dauerhafter Modellprozess.
  - Ein Toter, ein Bewusstloser, ein Abwesender oder ein Wesen, das Alaric nicht bemerkt hat, tritt nicht bei.
  - Kein Beitritt allein durch hohe Haltungszahl, keine Bindung an Party-Befehle (`coordinate` gilt nur für Mitglieder).
  - Helfer werden von Alarics Flächenangriffen nur getroffen, wenn die bestehenden Regeln es zulassen (`skillAreaTarget`, `caughtBy`, `areaLegal`), also bei ausdrücklicher Angriffsabsicht. Im Bereich zu stehen ist **keine** ausreichende Treffererlaubnis (GPT-FP02).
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
  - GPT-FP02:
    - Helfer stirbt (kein Gegnersieg, keine XP, keine Beute, kein Questfortschritt), flieht, wechselt die Seite;
    - mehrere Helfer zusammen mit Party (Party-Teilung unverändert);
    - Hilfe nach bereits besiegtem Gegner (Siege und `pending_xp` bleiben, PC-Teilnahme übernimmt sie);
    - verbündeter NPC in Flächenreichweite ohne Angriffsabsicht (nicht getroffen);
    - Rückkehr aus einem Save mitten im Kampf mit Helfer;
    - keine Quest- oder XP-Buchung bei bloßem Zuschauen;
    - allgemeine Zusage ohne Konfliktbezug und alte `ally`-Notiz (kein Beitritt);
    - bedingtes Ja (kein Beitritt vor Erfüllung);
    - letzter Helfer fällt, Alaric allein: Kampf endet regulär.
  - **Schutztest, AP-spezifisch:** Kämpfe ohne Helfer sind nach P06 gegenüber dem Stand unmittelbar vor P06 in Ereignissen und Mechanik unverändert (§4.5, §9.4).
- **Aufwand/Risiko:** L / mittel bis hoch. Der größte Einzelpunkt. Er berührt Kampfstart, Kampfverhalten, Kampfende und Ressourcen und ist streng auf Kämpfe mit Helfer begrenzt.
- **Offen:**
  - Die Festlegungen in Punkt 5 und Punkt 7 (F4/F5) hat GPT im beschriebenen Rahmen angenommen (§14.2).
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
- **Lösung:** In `openConditionNear` ersetzt `clauseOf(raw,start,end)` den Satz `statement`. Die Folgeklausel wird geprüft, wenn sie mit `if|unless|once|when|provided|as long as` beginnt; die Regel bleibt in `CONDITIONAL_IF`.
  - **Alle bedingungsgebundenen Zweige auf die Klausel (GPT-FP03):** Auch der Rückgabezweig liest heute den Satzrest. Er nimmt alles nach dem ersten Komma bis zum Satzende (`raw.slice(end, a.end).match(/^[^,;"”]*[,;]\s*([^"”]+)/)`, danach `tradeReturn`) [C] und kann so die Rückgabeklausel einer anderen Ware binden. Er wird auf die eigene Klausel und die unmittelbar folgende Bedingungsklausel begrenzt.
  - `PRICE_TIMING` ist schon heute an den Rest bis zum Satzende **ohne Komma** gebunden (`/^(?:\s+for\s+[^,;"”]+?)?\s+(?:tomorrow|the next day)\s*[,"”]?\s*$/i`, `finance_evidence.js:390`) [C]. Ein „tomorrow“ einer anderen Klausel kann diesen Zweig daher strukturell nicht erreichen. Er bleibt unverändert und erhält einen Schutztest (technischer Teilwiderspruch zu GPT-FP03, §15).
  - Erhalten bleiben echte Gesamtbedingungen und gekoppelte Lose („all of it, if …“, „the lot …“) sowie die Folgesatzregel.
  - **Zahlungsmodalität (GPT-FP03):** „if you pay now / up front / in advance / today“ ist eine Bedingung, die der Kauf selbst erfüllt, kein externer Vorbehalt. Sie macht die Zeile nicht unverbindlich. Heute behandelt `CONDITIONAL_IF` sie als Bedingung (`finance_evidence.js:389`) [C]; die Ausnahme kommt eng in dieselbe Ausschlussliste wie „if you want“.
- **Grenzen/Schutz:**
  - Keine Lockerung des Finanzlesers: Preiswille, Gegenpartei und Menge bleiben belegpflichtig.
  - Ein Satz mit einer einzigen Ware und Bedingung bleibt bedingt.
  - „Fifty-six copper the lot. The appraiser has to approve first.“ bleibt bedingt (Folgesatz).
  - Die Ausnahme für die Zahlungsmodalität gilt nur für die eng aufgezählten Formeln, nicht für andere Bedingungen mit „pay“ („if you pay the toll first“).
- **Wechselwirkung:** P08 (dadurch wird das Zimmerangebot wählbar), P10.
- **Tests:**
  - User29-Satz (Zimmer fest, Stall bedingt).
  - „X, if Y“ bedingt; Folgesatz-Voraussetzung.
  - GPT-FP03: Rückgabeklausel einer anderen Ware im selben Satz bindet nicht; „tomorrow“ einer anderen Klausel bindet nicht; gekoppeltes Los mit Gesamtbedingung bleibt bedingt; „Room's eight gold if you pay now“ ist bei bloßer Annahme fest.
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
  - Eine aktuelle gültige, bewusst getroffene Auswahl des Spielers wird beim Aktualisieren **nicht** überschrieben; der neue Standard gilt nur ohne gültige Auswahl (§14.3).
  - Wählbarkeit kommt ausschließlich aus `offerRows` (gültige Zeilen, Lose, Gebote). Es gibt kein zweites, abweichendes Kaufbarkeitskriterium (§14.3).
- **Wechselwirkung:** P07, P09, P13.
- **Tests:** UI-Test mit dem User29-Zustand #77 (Standard = Zimmer); Restangebot gekennzeichnet; bewusste Auswahl bleibt nach Aktualisierung; `trade_hud` isoliert.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

#### P09 – Hinweis auf Angebote an anderen bekannten Orten

- **Ausgangslage:** `localOffers` filtert Angebote anderer Orte still weg (`trade_input.js:48–50`, `offerLocationWhy` in `trade.js:333–340`). Bei #81 war nur das 10-Gold-Zimmer sichtbar; das 6-Gold-Zimmer `offer.t80.5` lag an einem anderen Ort [R].
- **Ziel:** Unter der Angebotsliste ein ausklappbarer Hinweis, z. B. „Offene Angebote anderswo (2)“, mit Verkäufer (Perspektivname, P13), Ort, Ware und Preis. Ohne Kaufknopf, nur Information.
- **Lösung:**
  - Neuer Selektor `remoteOffers(s)`: offen, nicht Tor oder Gilde, Grund „another offer location“ oder „the seller is not here“, Ort für Alaric bekannt.
  - **Bekanntheit (§14.3):** über die vorhandene Perspektiv- und Ortsabfrage. Ein fehlendes Feld `known` begründet keine Bekanntheit.
  - Nur wirklich bekannte und noch offene Angebote. Die Anzeige kennzeichnet sie als **früheres Angebot** („gehört am Tag 3“), nicht als garantiert aktuell.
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
- **Ziel:** Eine bloße Zahl übernimmt „gold“ aus einer **eng belegten zusammenhängenden Preisrede**, wenn alle folgenden Bedingungen gelten (präzisiert nach GPT-FP03):
  1. **Derselbe nachgewiesene Sprecher** nennt die Goldangabe und die bloße Zahl.
  2. Die Zahl steht **in derselben Preisaufzählung** wie die Goldangabe (#70: „Room's eight gold, dinner's two, …“) oder bezieht sich **unmittelbar** auf sie (#76: „Eight gold,“ … „Dinner's two on top of that“, nächste Rede desselben Sprechers mit „on top of that“, „besides“, „more“, „extra“) [O].
  3. Keine andere Münze steht dazwischen oder in derselben Aufzählung.
  4. Die Zahl ist die einzige in ihrer Klausel und bezeichnet eindeutig den Preis einer Ware oder Leistung.
  5. Ware, Menge, Gegenpartei und Preiswille sind wie bisher belegt.
  - Die Bindung hängt **nicht** an einer gemeinsamen Angebots-ID: #76 kann als eigenes Angebot oder eigene Zeile extrahiert sein.
- **Lösung:** Die Zone in `moneyLiteral` wird auf diese belegte Preisrede erweitert (`speechPassages`, schon in `finance_evidence.js`, plus die unmittelbar folgende Rede desselben Sprechers bei einem Bezugswort). Das Ergebnis trägt `reason:'currency_from_passage'` für die Diagnose. Es werden kein fehlender Stückpreis und keine Summe errechnet.
- **Grenzen/Schutz:**
  - Keine allgemeine Lockerung.
  - Keine Zahl aus Erzählertext oder einer anderen Person.
  - Silber oder Kupfer in der Passage → weiter `other_coin`.
  - Mehrere Zahlen in der Klausel → unvollständig.
  - Brüche nach ENT-359.
- **Wechselwirkung:** P07 (gleiche Inn-Sätze), P08.
- **Tests:**
  - Beide echten Inn-Texte: #70 (Aufzählung) und #76 (Bezug „on top of that“), jeweils Essen 2 Gold bestätigt.
  - Gegenbeispiele (GPT-FP03): Aufzählung mit Mengen („two rooms, eight gold“), fremde Münze in der Aufzählung, zwei Sprecher, Gesamtangebot („eight for both“), Zahl ohne Goldangabe derselben Rede, nicht zusammenhängende Aussage, zwei Zahlen in der Klausel.
  - Finanztests grün; Handels-Replays abnehmen.
- **Aufwand/Risiko:** S–M / mittel. Finanzleser; nur mit strengen Gegenbeispielen.
- **Offen:** keine.

#### P11 – Deterministische bezahlte Heilung (E3: 30 % MaxHP)

- **Ausgangslage:**
  - Der Kauf bucht `service.granted` (`trade.js:905–920`).
  - HP gibt es nur über die vom Extraktor gewählte `recover`-Zeile (`world.js` ab 2501): für einen Patienten aus der Party mit bezahlter Heilung in diesem Zug, für Alaric bei Rast oder einer Leistung dieses Zuges.
  - In User29 fehlte die Zeile: Kauf in #151 (Zug 65), Erzählung in #152, kein HP-Zuwachs [O].
  - `service.fulfilled` existiert und erfüllt Leistungen stückweise (`domain.js:285–296`).
- **Ziel:** Eine bezahlte Behandlung heilt den Patienten genau einmal um `floor(MaxHP × 0,30)`, höchstens bis zum Maximum. MaxHP ist der wirksame Höchstwert inklusive Modifikatoren. **Kauf und Erfüllung sind getrennt** (GPT-FP04).
  - **Sofortige Behandlung:** Erfüllung im Kaufzug, wenn die Behandlung eindeutig als jetzt zu erbringende Leistung vereinbart ist.
  - **Spätere, vorausbezahlte oder reservierte Behandlung:** kein HP beim Kauf. Sie bleibt ein gehaltener, eindeutig adressierbarer Anspruch und heilt erst bei ausdrücklicher Einlösung.
  - **Korrektur nach GPT-FP04:** Der Plan nannte dafür den bestehenden Weg `claimsGiven` → `service.fulfilled`. Das trifft nicht zu: `claimsGiven` (`trade.js:711ff`) erkennt Übergabe, Ortswechsel, Thread-Auflösung und Wissen, aber **keinen** Heilungsnachweis, und `paidServices` hält eine Heilleistung nur in ihrer laufenden sozialen Begegnung (`trade.js:610–634`, `owed`: `x.service === 'healing' && … && current(x)`) [C].
- **Lösung:**
  1. **Sofort oder gehalten** entscheidet die Engine beim Kauf. **Sofort** nur, wenn alle Bedingungen gelten:
     - die Angebotszeile ist eine Behandlung dieses Patienten, die der Anbieter als jetzt zu erbringende Leistung anbietet, nicht als Termin, Reservierung oder Vorauszahlung;
     - keine Aufschub- oder Bedingungsangabe in Zeile oder Angebotsrede („tomorrow“, „in the morning“, „when you return“, eine offene Bedingung);
     - Anbieter und Patient sind anwesend, der Patient lebt und hat nicht volle HP;
     - der Kauf wird von der Engine ausgeführt.
     - Fehlt eine Bedingung, ist die Leistung **gehalten**. Anwesenheit und fehlendes Zeitwort allein sind kein Erfüllungsnachweis (GPT-FP04).
  2. **Buchung sofort:** Der Kaufzug bucht `service.granted` mit eindeutiger Kauf- und Einheitenkennung (`id`) und `patient`, danach `service.fulfilled {id, patient}` über den **bestehenden** Reducerweg `id`+`patient` (`domain.js:280–304`) [C] und `resource.changed {id:patient, resource:'hp', value, delta, why:'treatment', service:id}`.
     - Alle Events entstehen im Engineschritt des Zuges und stehen im Turn-Record. Der Reducer erzeugt beim Fold **keine** neuen Events (GPT-FP04).
     - Ein Feld `ref` wird nicht eingeführt. Heute bekommen nur Training oder benannte Patienten eine `id` (`trade.js:910`); künftig erhält jede Heileinheit eine.
     - Mehrere Käufe derselben Angebotszeile werden über ihre eigene `id` unterschieden, nicht über „erste passende Angebotszeile“ (`offer`+`line`).
     - Der Narrator erhält die Behandlung als gebuchtes Engineergebnis und erzählt sie als geschehen. Eine Erzählung, die das widerspricht, ändert die Buchung nicht (bestehende Engine-Hoheit).
  3. **Gehaltener Anspruch und Einlösung:**
     - Die Heilleistung mit `id` wird ein dauerhafter Anspruch über Begegnung, Ortswechsel, Save und Reload hinweg. Dafür wird `lastingClaim` (`domain.js`) für Heilleistungen mit `id` erweitert.
     - **Eingelöst wird nicht aus der Erzählung.** `claimsGiven` erhält keinen Heilungszweig. Eingelöst wird, wenn Alaric, Anbieter und Patient zusammen sind und Alarics eigene Worte die bezahlte Behandlung verlangen (bestehende Zuordnung `claimFor`, „ein erneutes Bezahlen ist kein neuer Kauf“). Dann bucht die Engine wie bei sofortiger Behandlung.
     - Kein Heilen aus einer bloßen Zusage. Kein neues Medizinsystem.
  4. **Einmaligkeit:** Die Heilung hängt an der Kennung. Eine zweite Erfüllung derselben Kennung bucht nichts. Mehrere gekaufte Einheiten (F6): je Zug und Patient höchstens eine Behandlung. Bezahlte Restleistung bleibt als gehaltener Anspruch und verschwindet nicht. Bei vollen HP wird nichts erfüllt; die Leistung bleibt gehalten, mit Hinweis im Panel.
  5. **Extraktor:**
     - Eine `recover`-Zeile für Behandlung dieses Zuges oder einer bereits erfüllten Leistung wird mit dem bestehenden Grund `engine_recovery` abgewiesen. Keine zusätzlichen modellgewählten HP.
     - Spätere Szenen heilen nicht erneut.
     - Rast-, Unterkunfts- und Mahlzeitregeln bleiben unverändert.
  6. **Narrator:** Er erhält „TREATED — engine: Alaric +49 HP (paid treatment by the physicker)“ und schildert die Behandlung. Es gibt kein Heilsubsystem, keine Verletzungsarten und keine Krankheiten.
- **Grenzen/Schutz:**
  - Heiltränke sind Waren und bleiben unberührt.
  - Kein Heilen ohne bezahlte Leistung.
  - Keine Heilung über das Maximum, keine Heilung Toter.
  - Ein Patient aus der Party nur, wenn er anwesend und benannt ist (bestehende `namedPatients`-Regel).
  - Keine Änderung an Preis, Rast-HP oder Tränken.
- **Wechselwirkung:** P14/P15 (Ressourcenpfad), P30 (Systemmeldung), Kanon-Nachzug beim Etappenabschluss.
- **Tests:**
  - Rot/Grün mit dem User29-Zustand vor #151: Der HUD-Kauf heilt `floor(165 × 0,30) = 49` und nicht 0. Der User29-Fall muss +49 HP bei MaxHP 165 ergeben (GPT-FP04).
  - Grenze am Maximum; volle HP: nichts erfüllt, Anspruch bleibt.
  - GPT-FP04:
    - mehrere Käufe derselben Zeile mit getrennten Kennungen;
    - mehrere Einheiten in einem Kauf: eine je Zug, Rest bleibt gehalten;
    - vorausbezahlte bzw. spätere Leistung: kein HP beim Kauf; Einlösung nach Szenenwechsel und nach Reload;
    - Erzählung „he treats you“ ohne Einlösung: kein HP;
    - Unterbrechung: Anbieter oder Patient vor der Einlösung abwesend, Anspruch bleibt;
    - Revision des Kaufzugs und des Einlösezugs.
  - Zweite Erfüllung derselben Kennung bucht nichts.
  - Extraktor-`recover` derselben Behandlung abgewiesen.
  - Patient aus der Party.
  - Swipe verwirft die Heilung.
  - Fold mit Reload.
- **Aufwand/Risiko:** M / mittel. Engine-Buchung im Kaufpfad und im Einlösepfad, Anspruchsdauer für Heilleistungen; Modern-Replays mit Heilkäufen ändern sich.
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
  1. **Abrechnung in einem deterministischen Pfad (präzisiert nach GPT-FP05):**
     - Heute zahlt `completeContract` zuerst den gesamten Lohn an Alaric (`coin.changed` und `transaction.completed` von der Gilde an Alaric, `guild.js:1031–1035`). Danach legt `settleQuest` die Ansprüche an, gleicht sie ab und überweist anwesenden Berechtigten (`party_rewards.js:123–165`) [C].
     - Diese Reihenfolge und der **Bruttobeleg** bleiben. Die Verwahrung wird in `settleQuest` **nach** dem Abgleich gebucht: Für jeden abwesenden, lebenden Berechtigten mit Bogen bucht die Engine `coin.changed {id:'pc', delta:−X, why:'Guild custody: <Auftrag>'}`, `transaction.completed {from:'pc', to:'guild', gold:X, claim:<id>, custody:true}` und `party.claim {…, custody:{amount:X, by:<Gildenzweig>, since}}`. Die Abrechnung zeigt dann Brutto und Netto („Gildenlohn 150 · an Alaric netto 75 · verwahrt für Oak 75“).
     - **X ist der effektiv zustehende Rest,** nicht die rohe Zeilensumme. Er kommt aus derselben Rechnung wie `payClaim`: alle Zeilen dieses Berechtigten zu diesem Auftrag, `questEntitlement`, bereits gezahlte Beträge, halbe Verträge, Festgebühr und Teilabrechnung.
     - **Deckung:** Die Summe aller Verwahrungen dieser Abrechnung ist höchstens der Auftragslohn abzüglich der in derselben Abrechnung direkt ausgezahlten Anteile. Keine negative Gildenauszahlung, kein fingiertes Gildengold.
     - Ein **nicht gedeckter Rest** (etwa eine Festgebühr über dem tatsächlichen Lohn) bleibt nach der bisherigen Anspruchsregel als Anspruch gegen Alaric bestehen. Er erlischt nicht still, und es gibt keine neue automatische Belastung Alarics außerhalb der Verwahrung.
     - Weder vom Gildenlohn noch von Alarics Konto wird etwas doppelt abgezogen. Es entsteht kein Geld.
  2. **Abholung:**
     - Steht der Berechtigte später anwesend in einer Szene in einer Gildenhalle (jeder Zweig), bucht die Engine am Zugende `coin.changed {id: Begleiter, delta: X, why:'Guild custody'}`, `transaction.completed {from:'guild', to:<Begleiter>, gold:X, claim:<id>}` und `party.claim {paid: paid + X, custody: null}`.
     - Die Abholung läuft über **dieselbe Anspruchskennung** und genau einmal. Abholen kann nur die Entität mit genau dieser ID; eine andere gleichnamige Person nicht (GPT-FP05).
     - Die Engine kennt die Anwesenheit nur aus Alarics Szene, also geschieht die Abholung praktisch beim nächsten gemeinsamen Besuch einer Gildenhalle (Festlegung des Plans). Eine Abholung außerhalb von Alarics Szene wird nicht simuliert.
     - Die Narratorzeile meldet „Oak collects his held share (75) at the Guild“.
  3. **Schutz:**
     - `payClaim` verweigert Zeilen mit `custody`. Alaric kann nicht doppelt zahlen.
     - **Verwahrt heißt nicht mehr von Alaric geschuldet,** und zwar überall (GPT-FP05): in Narrator- und Planner-Prompt („owed“), im HUD, in Abfragen offener Ansprüche und in der Forderungsrechnung. „Noch nicht an den NPC ausgezahlt“ ist nicht „noch von Alaric geschuldet“.
     - Kein Wiederaufleben der Schuld durch `claim()` (auch nicht `amend`), `vestQuest`, Revision oder mehrfaches Betreten einer Halle. Eine Zeile mit `custody` wird von diesen Pfaden nicht als offen behandelt.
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
    - Alaric erhält brutto 150, netto 75; Bruttobeleg der Gilde bleibt;
    - keine offene Schuld im Prompt und im HUD.
  - GPT-FP05: gemischt anwesend und abwesend; mehrere Sonder- und Standardansprüche je NPC; Festgebühr über dem Lohn (gedeckter Teil verwahrt, Rest bleibt Anspruch, keine negative Auszahlung); Teilzahlung vor der Abgabe; Teilabrechnung; Abholung erst beim zweiten Hallenbesuch; zweiter Besuch nach der Abholung zahlt nichts; gleichnamige andere Person holt nichts ab; `claim()`/`vestQuest` nach der Abgabe lassen keine Schuld aufleben.
  - Anwesender Begleiter direkt.
  - Festgebühr und halber Anteil.
  - Bereits gezahlte Teilbeträge.
  - Abholung in der Gildenhalle.
  - Doppelzahlung verweigert.
  - Toter Begleiter.
  - Summe Gold vor und nach gleich Gildenlohn.
  - Revision der Abgabe.
- **Aufwand/Risiko:** M / mittel. Geld; nur mit strenger Summenprüfung.
- **Offen:** keine. Der Abholort „jede Gildenhalle“ (F7) hat GPT angenommen (§14.2).

#### P13 – Verkäufername statt „SHOP — merchant:“

- **Ausgangslage:** `offerCard` nutzt `state.entities[offer.seller]?.name || 'merchant'` (`items.js:223–233`), also den wahren Namen, auch wenn Alaric ihn nicht kennt, und „merchant“ bei fehlender Entität.
- **Ziel:** In Spieleranzeigen (`display.js:354`, `ui_trade.js:123`) steht der Name, den Alaric kennt, sonst die Rolle, z. B. „SHOP — Bren:“ oder „SHOP — the innkeeper:“. Die Narratorzeile (`commands.js:2748`) bleibt unverändert.
- **Lösung:** `offerCard(…, {perspective:true})` nutzt `personLabel(s,content,id)` wie der Party-Reiter (`ui_trade.js:153`). Der Rückfall ist die Rolle aus dem Szenenhandle.
- **Grenzen/Schutz:** Kein Namenswissen aus der Anzeige; Gilde bleibt „Guild“. Fehlt die Entität, wird kein Name als echter Name ausgegeben, sondern die Rolle oder „unbekannter Anbieter“ (§14.3).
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
  - Der Bruchteil `travel_sta_fraction` wird wie `travel_mp_fraction` **im Reducer/Fold** am Bogen gespeichert, nicht nur im ausgegebenen Event; er übersteht Save und Reload (§14.3).
  - Der bestehende MP-Parameter und `travel_mp_fraction` bleiben in Name und Bedeutung unverändert. Neu ist nur der STA-Wert in `rules.recovery.travel_pct`. Dieselbe tatsächlich gebuchte Reisezeit und dieselbe Teilnehmerregel gelten für beide.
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
  - Nur für **echte Passivangebote** mit eindeutiger Angebotsreferenz bzw. eindeutiger Auswahl und mit den vorhandenen Austauschbedingungen. Kein zusätzlicher Zeit-Tick, kein PULSE (§14.3).
  - Nach `decline` trifft die Engine keine neue automatische Entscheidung. HUD und Befehl nutzen genau denselben Pfad.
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
- **Ziel:** Ein bekannter, **nicht anwesender** Mensch wird nur mit Beleg wieder in die Szene geführt. Beide Wege brauchen denselben Beleg. Keine stille Umbenennung, keine Umdeutung bestehender IDs, keine Reparaturaufrufe.
  - **Drei Ausgänge statt „im Zweifel Namensvetter“ (GPT-FP06, ersetzt die frühere Fassung von F8):**
    1. **Belegte Neueinführung** → neue ID mit Unterscheidung. Belegt heißt: Die Antwort führt die Person als für Alaric neu ein („a young Guild man named Tam“, „who introduced himself as Tam“) **und** zeigt kein Wiedererkennen. Das ist der User29-Fall: Der bekannte Tam ist der etwa zehnjährige Gehilfe des Physickers, der neue ein junger Gildenmann.
    2. **Eindeutiger bekannter Bezug** (Belegliste unten) → echte Rückkehr.
    3. **Sonst** (mehrere plausible Kandidaten, unklare Referenz, weder Rückkehr- noch Neueinführungsbeleg) → **Mehrdeutigkeit**. Die zustandsverändernde Zuordnung wird zurückgehalten: Die Zeile wird mit Grund `identity_ambiguous` abgewiesen, ohne Zusammenführung und ohne Neuanlage. Ein fehlender Rückkehrbeleg ist kein positiver Beleg einer anderen Person.
- **Belege für eine Wiederkehr** (jeder genügt; dieselben Funktionen wie für Kurznamen):
  - bereits anwesend, in der Party oder folgend;
  - die Antwort zeigt Wiedererkennen oder ausdrückliche Identität, etwa „Tam again“, „the same ferryman“ oder ein Gruß mit gemeinsamer Vorgeschichte. Typisiert ist das ein `returning`-Feld mit Zitat, geprüft mit dem bestehenden `shownBy`-Leser;
  - Alaric nennt ihn mit dem Namen, unter dem er ihn kennt (`calledAs`). Quelle ist **Alarics tatsächliche Ansprache** in seiner eigenen Nachricht, nicht das Namensfeld der Extraktorzeile; sonst wäre der Beleg tautologisch (GPT-FP06);
  - sein gewöhnlicher Ort (`usual`) oder eine offene Verabredung bzw. ein Plan-Thread an diesem Ort und zu dieser Zeit;
  - **erste persönliche Begegnung** einer nur vom Hörensagen bekannten Person: Name plus ein gehörtes Merkmal wie Rolle, Ort oder Beziehung;
  - **spätere Benennung** eines anwesenden unbenannten NPC: bestehende `person.named`/`expandsName`/`shownHere`-Regel.
- **Lösung:**
  1. **Reihenfolge:** Eine belegte ausdrückliche Abgrenzung (`distinct_from`) greift **vor** exaktem Namen und bekannter ID. Danach gelten die vorhandenen Regeln in ihrer bisherigen Rangfolge: gleicher lokaler Ref derselben Antwort, `roleBound`, legitim bekannte ID, spätere Benennung eines Rollen-NPC (`person.named`).
  2. `resolvePersonRef` prüft auch bei exaktem Namen den Beleg, wenn der Treffer nicht anwesend ist. Ergebnis nach den drei Ausgängen: Rückkehr, `{new, namesake_of}` bei belegter Neueinführung, sonst `ambiguous`.
  3. `personIdentity` nimmt eine bekannte, nicht anwesende `d.id` nur mit Beleg an. Eine bekannte ID allein wird nicht blind umgedeutet: ohne Rückkehrbeleg und ohne Neueinführungsbeleg `ambiguous`.
  4. **Gleicher Ref innerhalb einer Antwort:** Ein lokaler Ref wird einmal aufgelöst; Folgezeilen derselben Antwort mit demselben Ref nutzen diese Auflösung und werden nicht erneut als neue Person behandelt.
  5. Die `person`-Zeile erhält wieder ein optionales Feld `distinct_from` (ID oder Liste, Semantik wie delta-1.21/ENT-378), das an `resolvePersonRef` geht. Das ist eine Änderung des Extraktorvertrags. Es gilt nur mit belegter Abgrenzung und mit gültigen konkreten IDs. Es schließt **alle** plausiblen Kandidaten aus (ENT-378). Bei Widerspruch (etwa `distinct_from` nennt dieselbe ID wie `id`) wird die Zeile abgewiesen; das zuletzt gelesene Modellfeld gewinnt nicht einfach.
  6. `party` holt einen ausgeschiedenen oder anderswo wartenden NPC nicht ohne Beleg herein (bestehende `admitPresence`-Regel bleibt).
  7. Namensvettern erhalten im Szenenhandle eine Unterscheidung (Rolle oder Ort, z. B. „Tam (Guild)“). Die Narratorkarte trägt den Hinweis „not the Tam of the ford“.
  8. Die Diagnose (`namesake`, `identity_ambiguous`) steht nur in `#audit` und erweitert **nicht** das Namenswissen des Spielers.
- **Grenzen/Schutz:**
  - Ein anderer Ort oder Beruf allein beweist weder Identität noch Verschiedenheit. Ortswechsel und Berufswechsel bekannter Personen sind mit Beleg erlaubt.
  - Echte Namensvettern bleiben getrennt.
  - Namenswissen und Erinnerungen bleiben an der richtigen Entität.
  - Kein allgemeiner Identitätsumbau, keine Namensliste.
  - Tote bleiben tot (`admitPresence`). Der Totenschutz wird nicht durch automatische Neuanlage umgangen: Der Name eines Toten ohne Neueinführungsbeleg ergibt `ambiguous`, keine neue Person.
  - Auch ein **anwesender** gleichnamiger NPC kann ein anderer sein: Zeigt die Antwort eine belegte Neueinführung, entsteht eine neue ID; sonst bleibt der Anwesende gemeint (bestehende Regel).
  - Die Abwägung: Weder Zusammenführung noch Trennung ohne Beleg. Bei Mehrdeutigkeit wird zurückgehalten, damit weder Erinnerungen überschrieben noch Doppelgänger erzeugt werden (GPT-FP06).
- **Wechselwirkung:** P18 (weniger Kollisionen), P20 (Namenswissen), ENT-323/333/378, NPC-02.
- **Tests:**
  - Rot/Grün: User29-Tam-Zeile, alle drei reproduzierten Varianten (mit ID, ohne ID, ohne Ref), ergibt bei belegter Neueinführung einen neuen Namensvetter und keine Zusammenführung.
  - GPT-FP06: gleichnamiger Anwesender; bekannte ID ohne neuen Ref; echte Erstbegegnung nach Hörensagen; Rückkehr über PULSE; Mehrdeutigkeit bei mehreren Namensträgern (`identity_ambiguous`, keine Buchung); gleicher Ref in mehreren Zeilen einer Antwort; Toter und legitimer Namensvetter; widersprüchliches `distinct_from`; `calledAs` nur aus Alarics eigener Nachricht; Diagnose ohne Namenswissen.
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
     - Ausgeschlossen werden Dubletten, Alaric, Kanon- und Lorebooknamen (Personen, Orte, Gottheiten) und anstößige Wörter. Dazu kommt eine technische Ausschlussliste bekannter Fiktions- und Kanonnamen. Es gibt **keine** Garantie, jeden Namen einer realen Person auszuschließen (GPT-FP06).
  2. **Auswahl:**
     - Deterministisch aus `hash(campaign.seed, turn, Kategorie)`, also aus der stabilen Kampagnen- und Zugidentität, getrennt vom Kampf-RNG. Kein `dice.n`, also kein Einfluss auf Würfel. Die Revision geht nicht ein: Swipe und Regenerate desselben Zuges sehen dieselbe Auswahl.
     - Unbenutzt heißt (GPT-FP06): kein `name`, `known_name`, Rufname oder Namensteil einer Entität im Zustand, auch nicht in normalisierter Schreibweise (Groß-/Kleinschreibung, Diakritika, Bindestrich), keine verstorbene Person, nicht Alaric, nicht im Kanon-Ausschluss. Mehrere neue Personen derselben Antwort erhalten verschiedene Kandidaten.
     - Familiennamen dürfen sich wiederholen (Familien).
  3. **Prompt:**
     - Eine Zeile mit **Vorrangregel** statt gleichrangiger freier Wahl (GPT-FP06): „NEW NAMES — a new person who needs an ordinary name takes one of these: men …; women …; families …. Another name only if none fits the person or the name is already established in the story.“
     - Sonst bleibt die beobachtete Modellvorliebe für Tam und Bren bestehen.
     - Dazu die Vertragsregel im Narratorvertrag: neue Personen nie mit dem Namen einer bekannten Person.
     - Keine vollständige Liste, keine zusätzliche Anfrage.
  4. **Keine Reservierung:** Angebotene Namen bleiben frei. Gebunden wird ein Name erst, wenn eine `person`-Zeile ihn etabliert. Mehrere neue NPCs in einer Antwort nehmen verschiedene Namen; eine Kollision fängt P17 ab.
  5. **Swipe, Edit, Regenerate:** Derselbe Zug ergibt dieselbe Auswahl, unabhängig von der Revision. Kein gespeicherter Zustand, also Fold-, Save- und Load-neutral.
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
  - Promptzeile vorhanden, kurz und mit Vorrangregel.
  - Ausschluss von Rufnamen, normalisierten Schreibweisen und Toten; mehrere neue Personen erhalten verschiedene Kandidaten.
  - Swipe und Regenerate: gleiche Auswahl.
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
  - Verlangt sind eine konkret erzählte Abwesenheit und ein `where`-Beleg (§14.3). Der Mock belegt nur die Verarbeitung; die natürliche Wirksamkeit bleibt offen (§9.5).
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
- **Korrektur nach GPT-FP07:** Die frühere Fassung (Hörer nach `pcNameRecipients` plus Bestätigung durch den NPC) löst den Fall nicht. `pcNameRecipients` gibt ohne erkanntes Vorstellungsmuster leere Hörer zurück (`knowledge.js:318–322`: `if (!spoken) return { …, recipients: [], hearers: [] }`) [C]. Name in Alarics Nachricht plus Nennung durch den Narrator ist **kein** Beleg.
- **Ziel:** Eine **gesprochene, erkennbare Selbstvorstellung mit Tippfehler oder verkürzter Formel** zählt als Vorstellung, wenn alle folgenden Bedingungen gelten:
  1. Der Name steht in Alarics eigener **gesprochener** Rede, nicht in Gedanken, Sternchen-Handlung oder einem Zitat einer dritten Person.
  2. Er steht als Ergänzung einer Vorstellungsformel mit eng begrenzter Toleranz: `it's|its|it is|I'm|im|I am|name's|names|the name's` + Name, am Klauselanfang oder nach einer Einleitung („First of its Alaric“ ← „First off, it's Alaric“).
  3. Keine Verneinung oder Verbergung („don't tell him I'm Alaric“), keine Frage nach einer anderen Person.
  - Danach gilt **dieselbe** Empfänger-, Sicht-, Flüster- und Schreibprüfung wie bei jeder Vorstellung.
  - Ein Bestätigungszitat des NPC ist nur unterstützend und muss ihm tatsächlich zuordenbar sein.
- **Lösung:** Eine eigene enge Erkennung (`pcSaysNameLoose`) wird in `pcSaysName` als Zusatzzweig eingehängt, damit `pcNameRecipients` und `pcNameSourceCheck` unverändert dieselbe Empfängerprüfung anwenden. Wo die Engine das Lernen am Zugende selbst bucht (`engine.js:1248–1271`), gilt dieselbe Regel.
- **Grenzen/Schutz:**
  - Keine Lockerung sonst: Der Narrator allein (Erzählerstimme) zählt nicht.
  - Ein nicht angesprochener oder abwesender NPC lernt nichts.
  - Ein Name, der nicht in Alarics Nachricht steht, wird nicht gelernt.
  - Geflüstertes und Geschriebenes nach bestehenden Regeln.
  - Das Lernen von NPC-Namen durch Alaric (`heardNamePart`) bleibt unverändert.
- **Wechselwirkung:** P17, P21.
- **Tests:**
  - User28-Fall (gelernt).
  - GPT-FP07, jeweils nicht gelernt: Alaric in Gedanken oder Sternchen; Zitat einer dritten Person; „do not tell him I'm Alaric“; Frage nach jemand anderem; unbekannter Nachname; privates Schreiben ohne Leser.
  - Name nur in Alarics Nachricht und vom Narrator genannt, ohne Vorstellungsformel → nicht gelernt.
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
  - Kopfzeile (GPT-FP07): „Private recall; the source says where Alaric learned this, not what other people know. Others know only from their own established evidence.“ Die frühere Fassung („Only the named source and those present then know it“) war zu stark: Anwesenheit heißt nicht Kenntnis, andere können unabhängig informiert sein, und Quellen können irren.
- **Grenzen/Schutz:**
  - Keine Erweiterung des NPC-Wissens, keine neue Wissensdatenbank.
  - Quellen nur aus vorhandenen Feldern. Unbekannt heißt „source not recorded“; es wird keine konkrete Quelle erfunden (GPT-FP07). Keine neuen Wissensbuchungen.
  - Höchstens drei Einträge wie bisher.
- **Wechselwirkung:** P20, WELT-05, NPC-08.
- **Tests:** Promptschnappschuss mit Quelle je Eintragsart und neuer Kopfzeile; unbekannte Quelle → „source not recorded“; Modern-Replays (Promptänderung, Protokollregel).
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
  - Der Lookahead gilt **nur im Zweig ohne Hilfsverb** (§14.3). Passiv mit Hilfsverb bleibt Todesbehauptung, auch wenn danach „the …“ oder „by …“ folgt („two wolves were killed the same night“). Es ist also eine Unterscheidung von Aktiv und Passiv, keine bloße Regex-Ausnahme.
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
  - §14.3: echtes Opfer mit nachfolgendem Objekt- oder „by“-Text („the guard was felled by the boar's tusk“, „two wolves were killed the same night“); zusammengesetzte Sätze („the boar gored the guard, who died“, „the young man felled the boar and the second one killed him“).
  - Bestehende `combat_truth`-Tests grün.
  - Batch-Replays (Kampftexte) prüfen.
- **Aufwand/Risiko:** S / mittel. Regex-Grenzfälle; nur mit breiter Gegenprobe.
- **Offen:** keine.

### AP5 – HUD (unabhängig vom HUD-Overhaul)

Allgemein gilt für P23–P30:
- Nur die Spieleranzeige ändert sich. Ausnahme ist P27, dort ändert sich der Nachrichtentext der HUD-Eingabe; der maschinelle Schutzkontext bleibt unverändert und wird getrennt weitergegeben (GPT-FP09).
- Keine Anzeige erfundener Anker, Quellen oder Namen.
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
- **Lösung:** Die Anzeige liest Anker und Band aus dem Angriffsdatensatz (`target`, `expected_band`/`area_band`).
  - Die Umsetzung prüft am **tatsächlichen** `outcome.recorded`-Datensatz, welche Felder dort gespeichert sind (§14.3). Fehlt ein Feld, zeigt die Kopfzeile nur, was belegt ist; ein Anker wird nicht erfunden. Fehlen die Felder ganz, werden sie im Datensatz ergänzt, wo die Engine sie ohnehin kennt (Diagnosefeld, keine Mechanikänderung).
- **Tests:** Anzeige mit Anker, mit festem Band und mit Einzelziel (unverändert); Datensatz ohne Anker-Feld zeigt keinen Anker.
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
  - Eine Tabelle `REJECTION_VISIBILITY` je Regel: `player` (Klartext), `detail` (Details der Zugkarte) oder `audit` (nur `#audit`/Export). Die Tabelle ist nur der **Standard je Regel** (GPT-FP09).
  - **Überschreibung nach der tatsächlichen Folge:** `audit` gilt für `engine_recovery`, doppelte Meldungen und ähnliche Regeln nur, wenn die gewünschte Buchung tatsächlich schon erfolgt ist. Fehlen danach HP, ging eine Spielerhandlung verloren, wurde falsch korrigiert oder eine relevante Modellbuchung verweigert, wird die Zeile mindestens `detail`; wesentliche Handlungsfehler sind `player` im normalen Panel.
  - **Unbekannte Regeln gelten mindestens als `detail`.** Es gibt keine pauschale Unterdrückung.
  - Die Zeile „ENGINE REFUSED“ zählt nur Ablehnungen der Stufe `player` und `detail`.
- **Grenzen/Schutz:**
  - Echte Fehler bleiben sichtbar: Weltabgleich, nicht gebuchte Handlung, Kampfverweigerung.
  - Die Audit-Daten bleiben unverändert.
- **Tests:** Tabelle deckt alle bekannten Regeln ab (Test listet die Regeln aus dem Code); unbekannte Regel → Details; `engine_recovery` mit erfolgter Engine-Heilung → nur Audit, ohne erfolgte Heilung (User29 #151 vor P11) → sichtbar; User29-Züge mit Ablehnungen.
- **Aufwand/Risiko:** S–M / gering.
- **Offen:** keine.

#### P27 – Natürlichere HUD-Spielernachrichten

- **Ausgangslage:**
  - Bei leerem Textfeld wird die HUD-Beschriftung zum Nachrichtentext (`action_composer.js:714`).
  - Narrator und Extraktor lesen dann Zeilen wie „Näher gehen → Heavy Slash → Wolf A · 10 STA“ (`host.js:347–349`, `extract.js:202`).
  - Bei Handelsgeboten steht der Satz „The goods stay mine until I accept.“ in der Nachricht (`trade_input.js:83`, U28-09) [C][O].
- **Ziel:**
  - Die sichtbare und an die Modelle gegebene Spielernachricht ist ein kurzer natürlicher Satz in Alarics Ich-Form im Stil der Spielereingaben (Englisch), z. B. „I close in and try a Heavy Slash at the wolf.“ oder „I ask Bren what he'd give for my three wolf pelts.“
  - **Präzisierung nach GPT-FP09:** GPT bevorzugt die vorhandene getrennte Anzeige (`displayInput`, `action_composer.js:32`) und eine getrennte Weitergabe des Schutzkontexts. Der Plan wählt die von GPT als gleichwertig genannte Variante: `m.mes` wird der natürliche Satz mit **exakt derselben** typisierten Autorität. Der bisherige maschinelle Schutzkontext, einschließlich „The goods stay mine until I accept.“, bleibt **wörtlich** erhalten, aber als Teil des bestehenden HUD-Modushinweises im Modellkontext, nicht als Rede Alarics. Begründung: Narrator und Extraktor lesen `m.mes` als Spielerrede (`host.js:347–349`, `extract.js:202`) [C]; eine reine Anzeigeänderung ließe die Modelle weiter die Beschriftung als Rede lesen.
  - Die HUD-Beschriftung, die Kosten und das Etikett „Auswahl + Rollenspiel“ stehen klein darunter (`displayInput`).
- **Lösung:**
  - Eine Funktion `naturalText(selection, state)` je Aktionsart (Kampf, Bewegung, Handel, Auftrag, Entwicklung) aus festen Vorlagen und Perspektivnamen (P13), ohne Modell.
  - `reserve()` setzt diesen Text statt der Beschriftung.
  - Die typisierte Auswahl (`extra.avereth_action_input.selection`) bleibt die Autorität für Ausführung und Autorisierung. Die Prüfung `actionInput.text === msg.mes` gilt weiter, weil der Text identisch gesetzt wird.
  - Der Satz „The goods stay mine until I accept.“ entfällt aus der Spielerrede und steht unverändert im Modellhinweis. Der Schutz „kein Verkauf ohne Annahme“ liegt zusätzlich in der typisierten Gebotsanfrage und in der Engine (U28-15).
- **Grenzen/Schutz:**
  - Ein vom Spieler getippter Text bleibt unverändert.
  - Originaleingabe, IR, Autorisierung, Modellkontext (HUD-Modushinweis), Replay und Revision bleiben erhalten.
  - Alte Chats werden nicht umgeschrieben.
  - Keine Zusatzwörter, die eine nicht gewählte Handlung beschreiben: Die Vorlage nennt nur Gewähltes.
  - Vorlagen sprechen in Absichtsform (GPT-FP09): keine Rede als bereits geschehen, kein ausgeführter Angriff vor der Prüfung („I try …“, „I go for …“) und kein Kauf statt einer Gebotsanfrage.
  - Ist die typisierte Auswahl veraltet oder ungültig, gibt es **keine** ungewählte Freitextdeutung des natürlichen Satzes; es gilt die bestehende Verweigerung.
- **Wechselwirkung:** P13, P01/P02 (Bewegungsteile), U28-15 (Gebotsschutz).
- **Tests:**
  - Vorlagen je Aktionsart (Schnappschuss).
  - Getippter Text unverändert; Freitext zusammen mit HUD-Auswahl.
  - Modellhinweis enthält den Schutzsatz wörtlich, Spielerrede nicht.
  - Edit, Swipe und Regenerate; gemischtes Gebot; veraltete typisierte Auswahl ohne Freitextdeutung.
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
  - Die sieben Spieltage (F9) sind eine unverbindliche reine Anzeigegrenze (§14.3).
  - Hinweise zu aktiven Aufträgen und Absichten bleiben aktiv sichtbar, auch wenn ihr Thread `resolved` ist.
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
- **Korrektur nach GPT-FP08:** Das frühere Ziel, unbekannte Felder in jeder Tiefe rekursiv zu entfernen, entfällt. Es ginge über harmlose Zusätze hinaus und könnte einen widersprüchlichen Ort, eine andere Art oder eine mechanische Aussage still verwerfen.
- **Originalwert geprüft [O]:** Am Tag 1 sind alle abgelehnten `habitat.place`-Werte **Anfangsstücke** des Auftragsorts `where` derselben Jagd: „the reed banks by the mill ford“ ↔ „the reed banks by the mill ford, below Ashbridge's mill“, „the grazing downs along the Sheep Walks“ ↔ „…, west of Ashbridge“, „Quarry Wood“ ↔ „Quarry Wood, along the old quarry track …“, „the disused workings of the old quarry“ ↔ „…, east of Ashbridge“. Es ist kein anderer Ort; die frühere Planangabe „anderer Ort“ war ungenau.
- **Ziel:** Die bestehende enge Regel in `normalizeListing` (`guild.js:1613–1634`) erkennt neben der exakten Kopie auch die **verkürzte Kopie desselben Orts**. Alles andere bleibt wie heute: Ein anderer Ort, eine andere Art oder jedes andere unbekannte Feld lehnt das Angebot ab und löst die Wiederholung aus.
- **Lösung:**
  - `same(a, b)` erweitert auf: normalisiert gleich **oder** einer der Werte ist ein Anfangsstück des anderen, das an einem Komma oder am Ende endet, mit mindestens einem Ortswort bzw. einem bekannten Ortsnamen.
  - Weiter nur bei genau einer DEFEAT-Aufgabe (bestehende Bedingung `hunts.length === 1`).
  - Die Entfernung wird mit Pfad als Diagnose `board.pruned` vermerkt. Der Diagnosepfad der Ablehnung bleibt.
  - Eine kleine Allowlist harmloser Zusätze ist **nicht** nötig: Der einzige belegte Fall ist die Ortskopie.
- **Grenzen/Schutz:**
  - Pflichtfelder, Typen, Wertelisten, Mechanik, Lohn- und Zielprüfungen bleiben unverändert streng.
  - Widersprüchliche Orte oder Arten werden nicht still verworfen, sondern abgelehnt wie heute.
  - Kein Erraten von Feldern, kein Umhängen von Werten.
- **Tests:**
  - Tag-1-Antwort aus User29 (verkürzte Ortskopien) → ohne Wiederholung angenommen, mit Diagnose.
  - Anderer Ort in `habitat.place` → abgelehnt wie heute.
  - Anderes unbekanntes Feld in `habitat` → abgelehnt wie heute.
  - Unbekanntes Feld neben fehlendem Pflichtfeld → abgelehnt.
  - Bestehende Brett-Schematests grün.
- **Aufwand/Risiko:** S / gering. Spart im belegten Fall eine Wiederholungsanfrage.
- **Offen:** keine.

### AP7 – Zustand und Ausgabe

#### P33 – Keine doppelte Belohnung als Bodenobjekt

- **Ausgangslage:**
  - In #136 legte die besondere Belohnung zwei F-Rank Stamina Tonics ins Inventar (`special_rewards.js:83–96`, `obj.reward.*`).
  - Der Extraktor erzeugte zusätzlich `obj.t136.small_stoppered_vials` (Menge 2) als Bodenobjekt in `l1_s4` [O].
  - `firewall.js:205–214` (`granted`) vergleicht nur mit `booked.grants`. Dort stehen Gildenplakette, Käufe, Vertragszettel und Sammelfunde, aber keine Beute und keine besonderen Belohnungen [C].
- **Ziel:** Ein vom Extraktor gemeldetes Objekt, das **nachweislich** eine in diesem Zug von der Engine gebuchte Beute oder Belohnung erneut erzählt, wird nicht angelegt. Echte zusätzliche Funde bleiben möglich, auch mit gleicher Menge und Klasse.
- **Korrektur nach GPT-FP08:** Die frühere Regel (gleicher Zug, gleiche Menge, grobe Klasse, Ort) ist **kein** hinreichender Identitätsbeleg. Zwei echte zusätzliche Tränke neben zwei Belohnungstränken würden gelöscht. `granted()` schützt bewusst gegen grobe Wortgleichheit, und `booked.grants` ist ein String-Array für den Namensabgleich (`firewall.js:143, 192, 205–214`) [C].
- **Lösung:**
  1. **Herkunft an der Quelle:** Narrator und Extraktor erhalten die Engine-Gaben dieses Zuges mit Objekt-ID und Ort, z. B. „ENGINE GRANTED THIS TURN: 2× F-Rank Stamina Tonic (obj.reward.…, already in Alaric's pack) — already granted, not a second object“. Der Narrator erfährt, dass die Belohnung schon im Gepäck ist und nicht in der Szene abgelegt wird.
  2. `booked.grants` bleibt ein String-Array und wird nicht durch Objekte ersetzt. Neu ist eine getrennte Liste `booked.engineObjects` (`{id, name, qty, holder}`).
  3. **Eindeutige Referenz → keine Doppelanlage:** Eine Objektzeile, die die Gabe eindeutig referenziert, wird mit `engine_booked` abgewiesen. Eindeutig heißt: das neue optionale Feld `same_as: <Objekt-ID>` der Objektzeile (Teil der gebündelten Extraktorrevision) oder ein Namensabgleich nach der bestehenden `granted()`-Regel.
  4. **Nicht auflösbare Identität:** Ohne eindeutige Referenz wird das Objekt nicht gelöscht. Es erhält aber **keine** zweite Gutschrift an Alaric allein aus der Beschreibung (kein Halter `pc` in diesem Zug) und wird als `possible_engine_duplicate` diagnostiziert. Ein späteres Aufnehmen läuft über die gewöhnlichen TAKE- und Besitzregeln.
- **Grenzen/Schutz:**
  - Ein wirklich zusätzlicher Fund bleibt möglich, auch mit gleicher Menge und Klasse. Kein genereller Lootumbau.
  - Keine Namenslisten, keine Änderung an Bossbeute (MON-02).
- **Tests:**
  - Rot/Grün mit dem User29-Zug #136: Narrator- und Extraktorkontext enthalten die Gabe mit ID; eine Objektzeile mit `same_as` wird abgewiesen.
  - Original-Extraktorzeile von #136 ohne Referenz: keine Löschung, keine PC-Gutschrift, Diagnose.
  - Gegenprobe (GPT-FP08): echter weiterer Fund **gleicher Menge und Klasse** im selben Zug bleibt erhalten.
  - Gleicher Name in anderer Menge → angelegt.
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
  1. **Zustand:** Beim Wechsel in einen anderen Abschnitt desselben Ortes (Dungeonabschnitt bzw. Passagenbewegung) werden nur **erwiesenermaßen zurückgelassene** Wesen mit `scene.left` aus `present` genommen (GPT-FP09). Tote des alten Abschnitts gehören immer dazu. Lebende nur nach der bestehenden Zurücklassregel (`arrival.js:73–79`), nicht pauschal. Verfolgende Gegner und aktive Kampfteilnehmer bleiben.
  2. **Anzeige als Rückfallsicherung nach Ort, nicht nach Todeszeit:** ACTIVE SCENE und HUD zeigen einen Toten nur, wenn sein gebuchter Ort (Todesort bzw. Abschnitt des Kampfes) der **aktuelle** Abschnitt ist. Die frühere Regel „Tod seit dem letzten `scene.moved`“ entfällt: Sie hätte bei der Rückkehr die Leichen am tatsächlichen Ort verborgen und widersprach dem eigenen Test (GPT-FP09).
- **Grenzen/Schutz:** Keine Änderung an Kampfgegnern, Beute am Kampfplatz oder Rückkehr; die Toten bleiben an ihrem Abschnitt als Weltbestand. Keine Identitätslöschung; Beute und Leichen bleiben am richtigen Ort.
  - P05 und P06 respektieren diese Szenenbereinigung (§14.3): Ein zurückgelassener Helfer oder Begleiter tritt keinem späteren Kampf im neuen Abschnitt bei.
- **Tests:** User29-Zustand vor #106 (Prompt ohne tote Späher); Leiche im aktuellen Abschnitt sichtbar; Rückkehr in Abschnitt 1 zeigt dort die Toten; verfolgender Gegner bleibt beim Abschnittswechsel anwesend; lebende Unbeteiligte nur nach der Zurücklassregel; U28-03/17-Tests grün.
- **Aufwand/Risiko:** S–M / gering bis mittel.
- **Offen:** keine.

#### P35 – `</think>`-Artefakte entfernen

- **Ausgangslage:**
  - In #22 steht in der Narratorantwort ein einzelnes `</think>` ohne öffnendes Tag [O].
  - **Korrektur nach Prüfung des Originals (GPT-FP09):** Der Text davor ist **kein** doppelter Entwurf. Er ist gültige Erzählung (1.447 Zeichen: Abschied vom Holzfäller, Annäherung, Angriff des Ebers). Er teilt keinen einzigen Satz mit dem Text danach (0 von 15 bzw. 14 Sätzen). Der Text danach (1.558 Zeichen) setzt mit dem Angriff des Ebers neu an [O]. Die frühere Beschreibung „erster Entwurf, dann eigentliche Fassung“ war falsch.
  - `<think>` wird nur in Modell-JSON-Antworten entfernt (`v4/json.js:9`, `extract.js:341`, `planner.js:615`), nicht in Narratorprosa.
  - `processReplyAny` entfernt nur `<avereth>`-Tags und Trackerblöcke (`v4/runtime.js:1226–1229`) [C] (TECH-26).
- **Ziel:** Keine Denk-Artefakte im Chat; Original und Diagnose bleiben erhalten; kein aggressiver Filter.
- **Lösung** (in `processReplyAny` vor Speicherung, Hashing und Extraktion; präzisiert nach GPT-FP09):
  1. Vollständige, eindeutig begrenzte Blöcke `<think>…</think>` werden entfernt.
  2. Ein **einzelnes** `</think>` oder `<think>` ohne Gegenstück: Es entfällt **nur das Tag**. Es wird kein Text allein wegen einer Restlänge abgeschnitten. Die frühere Regel „Text davor entfällt bei mindestens 200 Zeichen danach“ (F10) entfällt; sie hätte in #22 gültige Erzählung gelöscht.
  3. **Reversibel gespeichert:** Jeder entfernte Teil steht mit Position und Originaltext in `extra.avereth_removed_reasoning` (`[{at, text}]`), nicht nur mit Länge und Hash. Die Originalantwort lässt sich daraus genau rekonstruieren. Diagnose und `#audit` zeigen es.
  4. Auf die bereinigte Fassung wirken Anzeige, Extraktion und `text_hash` einheitlich, auch beim Streaming (`narrator_stream` nutzt dieselbe Funktion am Ende) und je Swipe (jede Swipe-Variante hat ihre eigene Liste).
  5. `runtime.js:1226–1228` verlangt bewusst bytegetreue Erzählung „apart from retired blocks“ [C]. Die Entfernung von Denk-Tags ist eine ausdrückliche, dokumentierte Erweiterung dieser Ausnahme, keine Textveränderung.
- **Grenzen/Schutz:** Keine anderen Tags, keine inhaltlichen Filter, keine Kürzung ohne Tag, keine Veränderung normaler englischer Dialoge.
- **Tests:** #22-Text (nur Tag entfernt, beide Teile bleiben, Rekonstruktion ergibt das Original); gültige Prosa vor `</think>` mit langem Rest (nichts gekürzt); vollständiger Block (entfernt, mit Position gespeichert); Tag mit leerem Rest; kein Tag (unverändert); mehrfache Revision und Swipe; Streaming-Abschluss; isolierter Modus `narrator_streaming`.
- **Aufwand/Risiko:** S / gering.
- **Offen:** keine.

---

## 7. Reihenfolge und Abhängigkeiten

| Schritt | Inhalt | hängt ab von | Begründung |
|---|---|---|---|
| **AP0** | Ausgangsmessung | – | Am Ausgangscommit `e8f4cf8c`, ohne Referenzwechsel (§14.4): **Batch** mit `node tools/replay/replay.mjs --write-baseline <ap0_batch> --sha e8f4cf8c` als Vergleichsbasis; **Modern** mit `node tools/replay/modern.mjs --write-review <ap0_modern>` als Ausgangsmenge der offenen Fälle mit Fingerabdrücken (Modern kennt kein `--write-baseline`). Die 257 offenen Batch-Abweichungen und die offenen Modern-Fälle werden als **bestehend** gelistet (§9.4). Argumente am Referenzstand gegen `package.json` und die Werkzeugköpfe geprüft. |
| **AP3** | P14, P15, P16 | AP0 | Klein und unabhängig; reine Zahl- und Pfadänderungen; früh sichtbare Spielerleichterung |
| **AP2** | P07, P10, P08, P09, P13, P11, P12 | AP0 | P07 und P10 zuerst (Leser), dann P08/P09/P13 (Anzeige, nutzt P07). P11 nutzt den Ressourcenpfad von AP3. P12 ist unabhängig. |
| **AP7** | P35, P33, P34 | AP0 | P35 vor allen Narratorvertrags-Tests, weil er den gespeicherten Text bestimmt. P34 vor P06 (Szenenmenge). |
| **AP4** | P22, P20, P21, P19, P17, P18 | AP7 | P22, P20, P21 und P19 klein. **P17 vor P18** (§14.3): Die Identitätskorrektur wird ohne Namenspool mit eigenem Rot/Grün nachgewiesen; der Pool darf Fehler nur seltener machen, nicht Tests verdecken. P17, P19 und P33 ändern den Extraktorvertrag in **einer** gemeinsamen Revision. |
| **AP1** | P01, P02, P04, P05, P06 | AP2 (P13 für Namen), AP7 (P34) | P01 → P02 (gemeinsame Vorschau) → P04 (nutzt P01-Zielregel) → P05 (Linienstart) → P06 (nutzt P05 und die Linie) |
| **AP5** | P23–P30 | AP1 (P23/P24 nach P02), AP3 (P30 nach P16), AP2 (P27 nach P13) | Reine Anzeige; zuletzt, damit sie die geänderten Daten zeigt |
| **AP6** | P31, P32 | AP0 | Unabhängig; kann parallel zu AP5 laufen |
| **Abschluss** | Release-Abnahme, isolierte ST-Prüfung, Doku | alle | §9.3 |

- Jedes AP wird nach eigener Rot/Grün- und Schutzprüfung committet, gepusht und mit dem Remote-HEAD verifiziert (01, „Arbeitsstand sichern“). Zwischenpushes sind keine Gesamtabnahme.
- **Vertragsrevisionen** werden gebündelt:
  - Extraktor einmal (P17 `distinct_from`, P19 `gone`, P33 `same_as` und Liste der Engine-Gaben);
  - Narrator einmal (P18 Namenszeile mit Vorrangregel, P21 Kopfzeile und Quellen, P33 Engine-Gaben, P11 Behandlungszeile);
  - HUD-Modushinweis im Modellkontext (P27, Schutzsatz wörtlich);
  - Brett einmal (P31);
  - Planner nur, falls P04 das Sprintvokabular ändert.
  - Die tatsächlich betroffenen Planner-, Extraktor- und Narratorkontexte werden nach der Änderung erfasst, nicht vorab angenommen (§14.3).
  - Jede Revision wird in TESTS.md und am Abschluss im Projektstand dokumentiert.

## 8. Risiken

| Risiko | betrifft | Gegenmaßnahme |
|---|---|---|
| Echte Rückkehr bekannter NPCs wird durch strengere Identitätsbelege verhindert | P17 | Belegliste aus vorhandenen Funktionen; Gegenprobe an den User28/User29-Wiederkehrfällen (`npc.exchange_buyer`, PULSE-Wiederkehr); Modern-Fälle mit Wiederbegegnung einzeln prüfen; Diagnose `namesake` sichtbar in `#audit` |
| Helferpfad verändert Solokämpfe | P06 | AP-spezifischer Schutztest: Kämpfe ohne Helfer nach P06 unverändert gegenüber dem Stand unmittelbar vor P06 (§4.5); Helferstatus getrennt von `participation` |
| Toter Helfer zählt als Gegnersieg, XP- oder Beutequelle | P06 | Filter `!participation && !helpers` an `enc.defeated` und Kampfende; Tests mit totem Helfer |
| Echte Rückkehr wird durch Mehrdeutigkeit zurückgehalten | P17 | Belegliste vollständig; `identity_ambiguous` sichtbar in `#audit`; Gegenprobe an User28/User29-Wiederkehrfällen |
| Bezahlte Heilung verschwindet zwischen Kauf und Einlösung | P11 | Heilleistung mit `id` als dauerhafter Anspruch; Tests über Szenenwechsel, Reload und Revision |
| Gruppenlogik leckt in Kämpfe mit Helfer (XP, Beute, Befehle) | P06 | Tests zu XP/Beute/Auftrag nach Festlegung 5; `coordinate` und Gruppenrückzug nur für Mitglieder |
| Geldsumme stimmt nach Verwahrung nicht | P12 | Summeninvariante je Abgabe (Alaric netto + direkt + verwahrt = Gildenlohn); Deckung höchstens bis zum Lohn; ungedeckter Rest bleibt Anspruch; Doppelzahlung verweigert |
| Verwahrte Schuld lebt wieder auf | P12 | `claim()`, `vestQuest`, Revision und Prompt behandeln `custody` nicht als offen |
| Heilung doppelt (Engine plus Extraktor) oder zu früh | P11 | Leistungsreferenz, `engine_recovery`-Ablehnung, Aufschub-Erkennung, Tests für Folgeszenen |
| Finanzleser wird zu großzügig | P07, P10 | Strenge Gegenbeispiele; keine Änderung an Preiswille und Gegenpartei; Handels-Replays einzeln |
| Natürlicher Text ohne Schutzsatz führt zu ungewolltem Verkauf | P27 | Schutzsatz wörtlich im Modellhinweis; Engine-Test mit erzählter Münzübergabe ohne Annahme; typisierte Auswahl bleibt Autorität |
| Echte zusätzliche Funde werden als Doppelung gelöscht | P33 | Löschung nur bei eindeutiger Referenz; Gegenprobe mit gleicher Menge und Klasse |
| Bereinigung löscht gültige Erzählung | P35 | Bei einzelnem Tag nur das Tag entfernen; Entferntes reversibel speichern; Test mit #22 |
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

Befehle und Argumente am Referenzstand gegen `package.json` und die Werkzeugköpfe geprüft (§14.4); die Umsetzung prüft sie erneut gegen `docs/TESTS.md`.

1. `npm run test:release`: core, ui, replay und host, dann Batch- und Modern-Korpus. Wegen der bestehenden offenen Abweichungen wird das Ergebnis **nicht** pauschal als vollständig grün bezeichnet. Es wird getrennt berichtet nach bestehender AP0-Menge, neuen beabsichtigten und ungeklärten Abweichungen (§14.4).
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

- **Bestehend** sind die 257 offenen Batch-Abweichungen von `e8f4cf8c` gegen die aktive Referenz `b7e4dc9a` (142 `state:mechanical`, 83 `protocol`, 32 `diagnostic`) [M] und die in AP0 erfasste Modern-Ausgangsmenge. Beide werden in AP0 als Liste mit Fingerabdruck festgehalten.
  - Sie werden nicht als neue Fehler gezählt, aber auch **nicht** automatisch als akzeptiert ausgegeben (§14.4).
  - Ihre Klärung ist **nicht** Teil dieses Patches. Ob sie aus den User28-Korrekturen stammen oder älter sind, klärt eine getrennte Prüfung oder ein gesonderter Auftrag.
  - Keine allgemeine Übernahme ins reguläre Produkt ohne ihre Klärung.
- **Neu** sind Abweichungen des Kandidaten gegenüber der AP0-Basis.
  - Zustandswirksame Abweichungen werden einzeln mit exaktem Fingerabdruck, Ursache (P-Kennung) und Begründung angenommen.
  - Protokoll- und Diagnoseabweichungen aus Vertragsänderungen werden mit einer begründeten Regel je Vertragsänderung angenommen. Promptänderungen werden nicht mit Zustandsänderungen verwechselt: Eine Regel für Prompt-Fingerabdrücke deckt nie eine Änderung von Ausgabe oder Welt (§14.4).
- **Keine Referenzumstellung** (`--rebase`) in diesem Patch ohne geklärte bestehende Abweichungen. Keine wachsende Annahmekette.
- Erwartete Quellen neuer Abweichungen:
  - P01/P02/P04 (Bewegung, auch in Solokämpfen), P05 (Party-Kampfstart), P07/P10 (Handel), P11 (Heilkäufe), P12 (Abgaben mit Begleitern), P14/P15 (Rast/Reise);
  - P17 (Wiederbegegnungen), P22 (Kampftexte), P27 (HUD-Texte und Modellhinweis), P32/P33/P35 (Brett, Objekte, Antworttext);
  - Vertragsrevisionen P17/P18/P19/P21/P31/P33.
  - **Schutz P06, AP-spezifisch** (GPT-FP02): Der Schritt P06 selbst erzeugt in Kämpfen ohne Helfer keine Abweichung gegenüber dem Stand unmittelbar vor P06. Beabsichtigte Solokampfabweichungen der anderen Punkte bleiben davon unberührt; ein Gesamt-Batch-Gleichheitsnachweis gegen AP0 wird nicht verlangt.

### 9.5 Natürliche Prüfung

- Wirkungen, die vom Modell abhängen, lassen sich offline nur am Vertrag prüfen: Abgänge (P19), Quellen im Erinnerungsblock (P21), Namenswahl (P18) und die Annahme der NPC-Hilfe (P06).
- Ein natürlicher Test mit bezahlten Anfragen oder ein persönlicher Usertest erfolgt nur nach gesonderter Nutzerfreigabe. Testumfang und Budget legt der Nutzer fest.

## 10. Erforderliche Nutzerentscheidungen

- **Für die Umsetzung ist keine weitere Nutzerentscheidung zwingend.** E1–E7 und die Auswahl P01–P35 genügen.
- Der Fachplan trifft folgende **Festlegungen**. Sie sind keine Nutzerentscheidungen. GPT hat F1/F2, F4/F5, F7 und F9 im beschriebenen Rahmen angenommen; F3, F6, F8 und F10 sind nach §14 präzisiert (Fassung unten):

| Nr. | Festlegung | Punkt |
|---|---|---|
| F1 | Sprint vor dem Kampf macht unbemerkte Ziele aufmerksam, danach kein Hinterhalt | P04 |
| F2 | Reicht vor dem Kampf ein Schritt, wird ein Schritt gebucht statt verweigert | P04 |
| F3 | Begleiter-Standardposition: neben Alaric bei ENGAGED oder ohne Band, sonst auf Alarics Seite im **etablierten** Abstand (SHORT bleibt SHORT); `front` einen Schritt vor; bei einem bestimmten Gegner nur mit belegtem Nahkontakt; Beitritt relativ zu Alarics aktuellem x (präzisiert, GPT-FP01) | P05, P06 |
| F4 | NPC-Helfer: kein XP-, PP- oder Beuteanteil, kein zusätzlicher Teilungsempfänger; seine Siege in Alarics Begegnung zählen für Alarics Auftrag; kein Fortschritt durch Zuschauen | P06 |
| F5 | Hilfsabsprache vor dem Kampf gilt bis zum nächsten Kampf in dieser Szene, längstens bis zum Szenenwechsel; bedingtes Ja ist vor Erfüllung keine Teilnahme | P06 |
| F6 | Mehrere gekaufte Behandlungen: höchstens eine je Zug und Patient; bezahlte Restleistung bleibt als gehaltener, eindeutig adressierbarer Anspruch und wird nur durch ausdrückliche Einlösung erfüllt (präzisiert, GPT-FP04) | P11 |
| F7 | Verwahrte Anteile werden in jeder Gildenhalle bei Anwesenheit des Begleiters ausgezahlt, genau einmal über dieselbe Anspruchskennung | P12 |
| F8 | **Ersetzt (GPT-FP06):** belegte Neueinführung → neuer Namensvetter; eindeutiger Bezug → Rückkehr; sonst Mehrdeutigkeit mit zurückgehaltener Zuordnung, weder Zusammenführung noch Neuanlage | P17 |
| F9 | Archivschwelle für Hinweise: erledigt oder 7 Spieltage ohne Bezug | P29 |
| F10 | **Ersetzt (GPT-FP09):** Einzelnes Denk-Tag: nur das Tag entfällt, kein Text; vollständige Blöcke werden entfernt und mit Position und Originaltext reversibel gespeichert | P35 |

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
| P25 | Kein Deckungsetikett bei ENGAGED | AP5 | C29-08 | – | S / gering | UI-01 | §6 P25 |
| P26 | Weniger technische Ablehnungen | AP5 | U29-01, Claude-Runreview | – | S–M / gering | UI-29, UI-03 | §6 P26 |
| P27 | Natürliche HUD-Spielernachrichten | AP5 | U28-09 | – | M / mittel | UI-07, UI-29 | §6 P27 |
| P28 | Lesbare Ortshierarchie | AP5 | U28-18 | – | S / gering | UI-01, WELT-28 | §6 P28 |
| P29 | Alte Gerüchte archivieren | AP5 | U28-07 | – | S / gering | UI-I2, WELT-05 | §6 P29 |
| P30 | Verständliche Rastmeldungen | AP5 | Claude-Runreview (Rastmeldungen) | – | S / gering | UI-08 | §6 P30 |
| P31 | Erledigte Aufträge im Brettkontext | AP6 | C29-09 (Claude-Runreview, Brett) | – | S / gering | QUEST-05 | §6 P31 |
| P32 | Verkürzte Ortskopie im Brett akzeptieren | AP6 | C29-09 (Claude-Runreview, Brett Tag 1) | – | S / gering | QUEST-05 | §6 P32 |
| P33 | Keine doppelte Belohnung als Bodenobjekt | AP7 | C29-10 | – | S–M / gering–mittel | MON-02 | §6 P33 |
| P34 | ACTIVE SCENE ohne alte Tote | AP7 | Claude-Runreview (#106) | – | S–M / gering–mittel | WELT-31, ENT-447 | §6 P34 |
| P35 | `</think>`-Artefakte | AP7 | Claude-Runreview (#22) | – | S / gering | TECH-26 | §6 P35 |

**Summe:** 34 geplante Punkte (1 L, 6 M, 7 S–M, 20 S) und P03 zurückgestellt. Die Einarbeitung des GPT-Gegenreviews ändert keine Aufwandsklasse; P06, P11, P12 und P17 werden innerhalb ihrer Klasse umfangreicher, P32 kleiner. Der Gesamtumfang entspricht einem großen zusammenhängenden Produktpatch im Sinne der Abnahmestrategie mit **einer** Release-Abnahme am Abschlussstand.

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
- Die Einarbeitung des GPT-Gegenreviews (§15) hat nur die dort genannten Codestellen am Referenzstand und drei Originalstellen (Brett Tag 1, #22, #70/#76) gegengeprüft. Es gab keine neue Gesamtanalyse und keine Ausführung von Tests.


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

---

## 15. Änderungsnachweis zum GPT-Gegenreview

Eingearbeitet am 13.12.2026 von Claude. Der Abschnitt §14 bleibt wörtlich unverändert. Umfang (34 Punkte), E1–E7, die Rückstellung von P03 (ENT-455, ENT-307) und die Reihenfolge der Arbeitspakete bleiben gleich; nur AP4 tauscht P17 und P18. Keine Produktänderung, keine Implementierungsfreigabe. Codestellen sind am Referenzstand `e8f4cf8c` geprüft [C]. Drei Originalstellen sind neu gelesen [O]: das Brett vom Tag 1, #22 und die Gasthaustexte #70/#76.

### 15.1 GPT-FP01 bis GPT-FP09

| Kennung | Forderung (kurz) | Einarbeitung | Abschnitte | Ergebnis |
|---|---|---|---|---|
| GPT-FP01 | Bewegung durchgängig, keine erfundenen Positionen | Bewusst fehlende Bewegungsreferenz durch die ganze Kette; Lowering mit eigenem Feld `move_target` und Altform für alte Auswahlen (`action_input.js:79` bestätigt); Sprint: Name umgeht Zulässigkeit nicht, null Schritte bucht nichts, ENGAGED-Grenze nur bei Annäherung, kein Zusatzzug bei `pending_combat`; P05: keine Gegnerbezüge aus der `position`-Zeile (hat keinen, bestätigt), SHORT bleibt SHORT, Beitritt relativ zu Alarics aktuellem x | §6 P01, P02, P04, P05; §10 F3 | übernommen |
| GPT-FP02 | P06 mit klaren Kampf- und Belohnungsgrenzen | PC-Teilnahmeeintrag bei Helferkampf (Kopplung `line`/`participation` bestätigt, `combat.js:216–224`, 1448, 1464, 1501); tote Helfer nicht in `enc.defeated` (`combat.js:1259` bestätigt); einmalige vollständige Überführung ohne zweite Initiative und ohne rückwirkenden Schlag; persistente Ressourcen beim Austritt; Kampfende hängt nicht; autonome Hilfe nur mit Konfliktbezug (`STANCE_PLEDGE` allein reicht nicht, bestätigt); bedingtes Ja ist keine Teilnahme; Flächenangriff nur mit Angriffsabsicht; Schutztest AP-spezifisch | §4.5, §5, §6 P06, §8, §9.4, §10 F4/F5 | übernommen |
| GPT-FP03 | Klauselbindung auch bei Timing und Mengen | Rückgabezweig auf die Klausel begrenzt (liest heute den Satzrest, bestätigt); Zahlungsmodalität „if you pay now“ fest; P10 an Sprecher und zusammenhängende Preisrede gebunden statt an Angebots-ID, mit beiden echten Texten #70 und #76 | §6 P07, P10 | übernommen, **ein Teilwiderspruch** (15.3, W1) |
| GPT-FP04 | Heilung: Erfüllung, stabiler Anspruch, einmaliges Ereignis | Kauf und Erfüllung getrennt; sofort nur bei eindeutig sofortiger Leistung; sonst gehaltener Anspruch mit Einlösung über Alarics eigene Worte, nicht aus der Erzählung; bestehender Reducerweg `id`+`patient` statt neuem `ref` (`domain.js:280–304` bestätigt); keine Events aus dem Reducer; volle HP: nichts erfüllt; User29 +49 HP | §5, §6 P11, §8, §10 F6 | übernommen; eigene Fehlannahme korrigiert (15.2) |
| GPT-FP05 | Gildenabrechnung ohne Bruch alter Ansprüche | Bruttobeleg bleibt (`guild.js:1031–1035` zahlt zuerst voll, bestätigt), Verwahrung als eigene Buchung in `settleQuest`; effektiv zustehender Rest aus derselben Rechnung wie `payClaim`; Deckung höchstens bis zum Lohn, ungedeckter Rest bleibt Anspruch; Verwahrung gilt überall als nicht mehr geschuldet; kein Wiederaufleben; Abholung genau einmal über dieselbe Kennung | §5, §6 P12, §8, §10 F7 | übernommen |
| GPT-FP06 | Identität mit Beleg, wirksame Namensauswahl | F8 ersetzt durch drei Ausgänge (Neueinführung, Rückkehr, Mehrdeutigkeit); `distinct_from` vor Name und ID, mit Widerspruchsregel; `calledAs` aus Alarics eigener Nachricht; gleicher Ref einer Antwort einmal aufgelöst; Totenschutz bleibt; P18 mit Vorrangregel, Ausschluss von Rufnamen, Schreibvarianten und Toten, keine Garantie gegen reale Namen, Auswahl ohne Revision | §6 P17, P18; §7 AP4; §10 F8 | übernommen |
| GPT-FP07 | Keine Wissensfreigabe durch Modellselbstbestätigung | P20: eigene enge Erkennung einer gesprochenen Selbstvorstellung mit Tippfehler, danach dieselbe Empfängerprüfung (leere Hörer ohne Vorstellungsmuster, `knowledge.js:318–322`, bestätigt); P21: Kopfzeile nach GPT-Vorschlag, „source not recorded“ statt „hearsay“ | §6 P20, P21 | übernommen; eigene Fehlannahme korrigiert (15.2) |
| GPT-FP08 | Toleranz und Doppelvergabe eng absichern | P32: keine rekursive Entfernung; nur verkürzte Ortskopie desselben Orts (Originalwert geprüft); P33: keine Löschung allein aus Zug, Menge, Klasse und Ort; Engine-Gaben mit ID an Narrator und Extraktor, `same_as` als eindeutige Referenz, `booked.grants` bleibt String-Array (bestätigt) | §6 P32, P33 | übernommen; eigene Fehlannahme korrigiert (15.2) |
| GPT-FP09 | UI und Evidenz nicht vermischen | P26 Standard je Regel mit Überschreibung nach Folge; P27 Schutzsatz wörtlich im Modellhinweis statt als Spielerrede, Vorlagen in Absichtsform, keine Freitextdeutung veralteter Auswahl; P34 Filter nach Ort statt nach Todeszeit, nur erwiesenermaßen Zurückgelassene; P35 nur Tag entfernen, reversibel mit Position und Originaltext | §6 P26, P27, P34, P35; §10 F10 | übernommen; bei P27 begründete Variantenwahl (15.3, W2) |

### 15.2 §14.3, §14.4 und korrigierte eigene Planangaben

| Punkt | Einarbeitung |
|---|---|
| P08, P09, P13 (§14.3) | Bewusste Auswahl bleibt bei Aktualisierung; Wählbarkeit nur aus `offerRows`; Fernangebote nur bekannt und offen, als „früheres Angebot“; kein erfundener Anbietername |
| P14, P15, P16 (§14.3) | Reise-STA-Bruchteil im Reducer gespeichert, MP-Parameter unverändert; Passivbefehl nur für echte Angebote, ohne Tick und PULSE, nach Ablehnung keine neue automatische Entscheidung |
| P19, P22, P24, P29, P34 (§14.3) | `gone` nur mit konkretem `where`; Aktiv/Passiv-Unterscheidung mit zusammengesetzten Sätzen; Anker nur aus dem tatsächlich gespeicherten Datensatz; aktive Aufträge bleiben trotz `resolved` sichtbar; P05/P06 respektieren die Szenenbereinigung |
| P25 Quelle (§14.3) | Matrix korrigiert: C29-08 statt C29-07; P31/P32 mit Quelle C29-09 ergänzt |
| Reihenfolge P17/P18 (§14.3) | P17 vor P18, eigenes Rot/Grün ohne Namenspool |
| Vertragsrevisionen (§14.3) | Gebündelt; betroffene Kontexte werden nach der tatsächlichen Änderung erfasst |
| AP0 (§14.4) | Batch **und** Modern am Referenzstand ohne Referenzwechsel; Argumente geprüft (`replay.mjs --write-baseline … --sha`, `modern.mjs --write-review`, da Modern kein `--write-baseline` kennt) |
| Abnahme (§14.4) | Bestehende Abweichungen weder als neu noch automatisch als akzeptiert; Release-Suite getrennt berichtet statt pauschal grün; Prompt- nicht mit Zustandsänderungen verwechseln; P06-Schutztest AP-spezifisch |
| Festlegungen (§14.4) | F1/F2, F4/F5, F7, F9 angenommen und nur präzisiert; F3, F6 präzisiert; F8 und F10 ersetzt |
| Korrektur P11 | Die frühere Angabe, spätere Heilung laufe über `claimsGiven` → `service.fulfilled`, war falsch: `claimsGiven` kennt keinen Heilungsnachweis (`trade.js:711ff`), `paidServices` hält Heilung nur in der laufenden Begegnung (`trade.js:610–634`) |
| Korrektur P05 | Ein „typisierter `position`-Beleg mit Gegnerbezug“ existiert nicht; die Zeile hat nur `who`, `band`, `cover` (`content/deltas.json`) |
| Korrektur P20 | Die frühere Lösung hätte den Fall nicht gelöst, weil `pcNameRecipients` ohne Vorstellungsmuster keine Hörer liefert |
| Korrektur P32 | Die abgelehnten `habitat.place`-Werte vom Tag 1 sind verkürzte Kopien desselben Orts, kein „anderer Ort“ [O] |
| Korrektur P35 | #22 enthält keinen doppelten Entwurf; der Text vor `</think>` ist gültige Erzählung ohne gemeinsamen Satz mit dem Rest [O]. Die frühere Regel F10 hätte 1.447 Zeichen Erzählung gelöscht |

### 15.3 Begründete technische Abweichungen von GPT-Vorschlägen

- **W1 – `PRICE_TIMING` (GPT-FP03), Teilwiderspruch:** GPT nennt `PRICE_TIMING` neben `tradeReturn` als Zweig, der auf dem Satzrest eine fremde Klausel binden kann. Für `PRICE_TIMING` trifft das am Referenzstand nicht zu. Der Ausdruck ist am Anfang und am Ende verankert und schließt Kommas aus: `/^(?:\s+for\s+[^,;"”]+?)?\s+(?:tomorrow|the next day)\s*[,"”]?\s*$/i` (`finance_evidence.js:390`). Er trifft nur, wenn der gesamte Rest nach dem Preis bis zum Satzende ein „(for …) tomorrow“ ohne weitere Klausel ist. Ein „tomorrow“ einer anderen Ware im selben Satz erreicht ihn deshalb nicht. Der Zweig bleibt unverändert und erhält einen Schutztest. Für `tradeReturn` trifft GPTs Befund zu; dieser Zweig wird auf die Klausel begrenzt.
- **W2 – Weg der HUD-Nachricht (GPT-FP09), begründete Wahl zwischen GPT-Varianten:** GPT bevorzugt die getrennte Anzeige über `displayInput` mit separater Weitergabe des Schutzkontexts und nennt als Alternative eine natürliche Nachricht mit gleicher typisierter Autorität plus unverändertem Modellhinweis. Der Plan wählt die Alternative, weil Narrator und Extraktor `m.mes` als Spielerrede lesen (`host.js:347–349`, `extract.js:202`). Eine Änderung nur der Anzeige ließe die Modelle weiter die HUD-Beschriftung als Rede lesen, und genau das ist der Befund U28-09. Der Schutzsatz bleibt wörtlich erhalten, nur nicht mehr als Rede Alarics.
- **Kein weiterer Widerspruch.** Alle übrigen Codebefunde aus §14 sind am Referenzstand bestätigt.


---

## 16. Abschließender GPT-Gegenreview – 13.12.2026

**Ergebnis: Fachplan angenommen; GO-Empfehlung für die Implementierung aller 34 Punkte mit den folgenden kleinen verbindlichen Präzisierungen im Implementierungsauftrag. Keine weitere Fachplanrunde erforderlich.** Die Nutzerentscheidungen E1–E7 bleiben unverändert, P03 bleibt zurückgestellt. Produktimplementierung erst durch den vom Nutzer erteilten Implementierungsauftrag, keine Produkt-/Spielfreigabe aus diesem Review.

### Prüfgrundlage und Ergebnis

- Remote vor diesem Review: main `4e486c0dadbba178ebcb5d3b54b506fe1b8336e3`, Experiment `e8f4cf8c319db1d9e04684b99497808b8bd0f57b`. GPT hat die überarbeitete Fassung, die tatsächlichen Änderungen in §6, §9–11 und den Nachweis §15 gegen §14 geprüft. Alle 34 P-Abschnitte vorhanden; P03 bleibt nach Aufwandsregel zurückgestellt. §14 ist gegenüber `a965e901` wörtlich erhalten.
- GPT-FP01–09: Einarbeitung grundsätzlich angenommen. Besonders wichtig: optionales Bewegungsziel durch Lowering/IR, kein P06-Übergriff in Solokämpfe, dauerhafte eindeutige Heilbelege, Brutto-/Nettoabrechnung, drei Identitätsausgänge, verbindlicher Namenspool, enge Selbstvorstellung, keine breite Schema-/Lootlockerung, getrennte Modellhinweise, sichere Ausgabebereinigung. §14.3/14.4 berücksichtigt.
- W1: Der vorhandene PRICE_TIMING-Ausdruck ist tatsächlich am Anfang/Ende verankert und schließt Kommas im Zwischenteil aus (finance_evidence.js:390). Keine vorsorgliche Regex-Neufassung nötig; Schutztests für fremde Preis-/Timing-Klauseln auch ohne Komma entscheiden. W2: natürliche m.mes plus wörtlich erhaltener separater Modellschutz ist eine ausdrücklich zulässige Variante; angenommen.
- Claude hat die Tag-1-habitat.place-Werte als verkürzte Ortskopien identifiziert; die eingeengte Lösung P32 ist angemessen, keine allgemeine unbekannte-Felder-Löschung. Der laut Claude neu gelesene #22-Text vor dem isolierten </think> ist gültige Erzählung; nur Tag entfernen ist richtig. Die Originalnachprüfungen und Messungen sind berichtete Claude-Prüfungen, keine von GPT wiederholten Läufe.

### Letzte Präzisierungen für die Umsetzung (keine neue Planungsschleife)

1. **P17, tatsächlicher Tam-Fall:** §6 P17 hat trotz GPT-FP06 die Rollen vertauscht. Nach CLAUDE_RUNREVIEW §5 C29-04: #18/#20 etablieren den abwesenden verwundeten Holzfäller Tam (`npc.tam`, met:false); #152 führt den etwa zehnjährigen Physicker-Gehilfen neu ein (`ref:npc.tam_boy`, falsche `id:npc.tam`). Kein junger Gildenmann in diesem Fall. Originalzeile und echte Prosa als Regression verwenden. Eine erstmalige Selbstvorstellung allein ist bei bereits vom Hörensagen bekannter Person noch kein eindeutiger Neueinführungsbeleg einer anderen Person; die konkreten Unterscheidungsbelege und die drei Ausgänge aus F8 gelten. In P18 widerspricht der letzte Grenzensatz „Narrator darf frei andere Namen wählen“ der neuen Vorrangregel; letztere gilt, freie Namen nur in den beschriebenen Ausnahmefällen.
2. **P12, teilweise gedeckter Anspruch:** `custody.amount` darf nur den verwahrten Teil aus der offenen PC-Schuld herausnehmen; eine Zeile mit teilweiser Verwahrung und ungedecktem Rest darf nicht als komplett bezahlt/gesperrt behandelt werden. Alle Zugriffe, Auszahlung und Anspruchsrekonziliation verwenden effektiv offenen Rest (= effektiver Anspruch minus bereits bezahlt minus noch verwahrt; nie negativ), Abholung wandelt ausschließlich die verwahrte Menge in paid um. Keine spätere Überzahlung durch gewöhnliche payClaim oder weitere Verwahrung, keine doppelte Anrechnung. Tests für ungedeckten Rest vor/nach Abholung, seine legitim mögliche Zahlung und gemischte Ansprüche. Keine neue Zahlungsarchitektur.
3. **P33, Original-Fall und mehrdeutiger Fund:** Das neue same_as muss eine gültige Engine-Gabe referenzieren und zum konkreten behaupteten Objekt passen. Ein bloßer Namensabgleich darf nicht jeden separaten Fund gleicher Art/Menge als Duplikat löschen (besonders nicht global über alle Gaben). Beim Original #136 ohne same_as verhindert die korrigierte Promptregel die Doppelanlage hoffentlich künftig; Offline-Test mit alter Extraktorzeile beweist jedoch nur Diagnose/keine direkte zweite PC-Gutschrift. Ein mehrdeutiges Objekt auf dem Boden darf nicht allein durch späteres TAKE zur erneuten Auszahlung derselben Engine-Belohnung werden: bei nachweislich gleicher Herkunft blockieren, bei echter zusätzlicher Beute normale Aufnahme zulassen, bei weiter unaufgelöster Herkunft keine automatische Buchung auf bloße Behauptung. Vorhandene Objekt-/Belegpfade nutzen, kein genereller Lootumbau. Falls ein sicherer Fall ohne weitere Regeln nicht auflösbar ist, offen als Modell-/Evidenzgrenze dokumentieren, nicht durch heuristische Löschung kaschieren. Prompt-/Mocknachweis nicht als natürlicher Erfolg ausgeben.
4. **P11, Einlösung:** Der gewählte explizite Engine-Einlösepfad ist akzeptabel, sofern natürliche Spielerbitte und bereits bezahlte konkrete Leistung zuverlässig auf denselben Anspruch führen, ohne erneuten Kauf/zusätzliche Modellrolle. Anbieter, Patient, Eindeutigkeit, Heilung genau einmal, kein Voll-HP-Verbrauch. Original User29 #151/#152 mit tatsächlichem Kaufkontext bleibt zwingender Rot-/Grüntest (+49 HP); eine bloße Reservierung ist kein sofortiger Heilbeleg. Keine unnötigen zusätzlichen Züge für den normalen sofortigen Physicker-Kauf.
5. **P06, Planfestlegungen:** Die nun geforderte vollständige Überführung sowie Beitritts-/Austritts- und Belohnungstests genügen für die Fachplanung. Bei Seitenwechsel unterscheidet der Code aktiven Helfer von früherem Helfer, der tatsächlich feindlich geworden ist; kein permanenter Helferstatus, der echte Feindlogik ungewollt außer Kraft setzt. Kein neuer Balancebeschluss. P06-Schutzvergleich AP-spezifisch.

### Umsetzung und Abnahme

- Keine neue fachliche Nutzerentscheidung erforderlich. §0–13 in der überarbeiteten Fassung, §15 und diese letzten Präzisierungen sind die Umsetzungsgrundlage. §14 ist der historische Gegenreview; die überarbeitete Fassung löst seine Forderungen soweit angenommen bereits ein.
- AP0 Batch und Modern fixieren; Arbeitspakete AP3, AP2, AP7, AP4, AP1, AP5, AP6 wie geplant (begründete technische Umordnung zulässig). Gezielte Rot-/Grün- und Schutzprüfungen pro Paket, feste Produktbasis, Zwischencommits pushen und verifizieren. Abschluss einmal gemeinsam mit Release- und isolierten ST-Profilen, vollständiger Batch-/Modern-Abweichungsbewertung, Save/Load/Revision. Keine historisch offenen Abweichungen pauschal akzeptieren, keine Referenzumstellung ohne Klärung, keine Behauptung eines vollständigen grünen Releases bei offenen Fällen. P06 gegen unmittelbaren Vorstand messen.
- Keine Provideraufrufe, keine persönlichen ST-Daten, keine Save-Migrationen, kein Merge nach A0/Regelstand und keine automatische Spielfreigabe. Die Kanon-/Register-/Projektstandsaktualisierung muss implementiert, technisch geprüft und unabhängig abgenommen weiterhin auseinanderhalten.
- Prüfgrenze: GPT hat dokumentarisch und statisch geprüft, keine eigenen Node-, Browser-, Provider- oder Replay-Läufe ausgeführt. Die letzte Überprüfung ist keine technische Produktabnahme; diese folgt nach Implementierung.
