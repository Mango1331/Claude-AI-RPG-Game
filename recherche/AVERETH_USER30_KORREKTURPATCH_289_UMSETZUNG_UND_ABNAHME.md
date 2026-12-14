# Avereth – User30-Korrekturpatch .289: Umsetzung und interne technische Abnahme

**Stand 14.12.2026 · Experiment `.289` auf `experiment/287-architecture-simplification`, mit den Restkorrekturen nach dem unabhängigen GPT-Codereview (§13).**

Grundlage:
- die abgeschlossenen User30-Reviews [Abschlussreview](../testrun_10b/user-20261213-083903-288/ABSCHLUSSREVIEW.md), [Claude-Gesamtprüfung](../testrun_10b/user-20261213-083903-288/CLAUDE_ABSCHLUSSREVIEW.md) und [GPT-Gegenreview](../testrun_10b/user-20261213-083903-288/GPT_GEGENREVIEW_CLAUDE.md);
- die Nutzerentscheidungen im Auftrag „Avereth – User30-Korrekturpatch .289 und Vorbereitung der Architekturfreigabe“ samt Nachtrag zum XP-Faktor (14.12.2026).

Umgesetzt sind A1–A4, die einfachen B-Korrekturen B1 und B3–B7 einschließlich der Gruppenjagd (B2) sowie der Test-XP-Faktor. Es gab keine neue allgemeine Architekturuntersuchung und keinen Neubau funktionierender Systeme.

**Freigabestand:**

| Stufe | Stand |
|---|---|
| implementiert | ja: AP1–AP6 |
| intern technisch geprüft | ja, mit den in §6–§8 genannten bestehenden Abweichungen |
| unabhängig geprüft | GPT-Codereview: AP1–AP6 angenommen, drei Restbefunde GPT-U30-01 bis -03 bestätigt und korrigiert (§13); **kurze GPT-Abschlussprüfung der Restkorrekturen steht aus** |
| für Spieltests freigegeben | **nein**: die Freigabe liegt allein beim Nutzer |

Kein Merge in die reguläre Entwicklungslinie. Keine Installation im persönlichen SillyTavern. Keine kostenpflichtigen Modellanfragen: alle Nachweise sind offline oder Mock.

---

## 1. Start- und Endcommits

| | Commit | Inhalt |
|---|---|---|
| Start (AP0-Basis) | [`a4274641`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a4274641cf237beeb6bddd2138c766fb69489767) | User29-Patch .288 mit Restkorrekturen; Engine `4.3.0-c.6.6.288`. Remote-HEAD vor Beginn geprüft: gleich dem erwarteten Startcommit. |
| Produktendstand | [`8166f07d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8166f07de35a8a48736c6810e3b5754eff75ab52) | letzte Änderung an `src`, `content`, `index.js` und `manifest.json` (Version .289) |
| Experiment-Endstand vor dem Codereview | [`1d47e23a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1d47e23ad5d1fa85283fdd6394ff36963d194be3) | Revisionstest der Gruppenjagd und Dokumentation; nach `8166f07d` nur Tests und Dokumentation |
| **Experiment- und Produktendstand** | [`9bef629d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9bef629d216704946edf94c91f113906797ae87b) | Restkorrekturen GPT-U30-01 bis -03 (§13); Engine weiter `4.3.0-c.6.6.289` |
| Replay-Referenz | `b7e4dc9a` | unverändert; kein `--rebase` |
| `main` vor diesem Bericht | `d7ce2453` | GPT-Gegenreview User30 |

## 2. Nutzerentscheidungen und GPT-Präzisierungen

Die Entscheidungen des Nutzers waren verbindlich; die GPT-Präzisierungen (Gegenreview „Zwingende Präzisierungen“) wurden umgesetzt, soweit sie nicht im Widerspruch dazu standen.

| Thema | Nutzerentscheidung | Umsetzung der GPT-Präzisierung |
|---|---|---|
| Handel (A3) | vollständige Vereinfachung mit GPT-Präzisierungen | Preis allein ist nie Zustimmung (Zuordnung nach Gegenüber **und** Gesamtpreis, sonst Rückfrage); „whole lot“ an die konkret vorliegenden Waren gebunden (11 statt 9); Alternativen einer Antwort nebeneinander; Restgebote nach Verkauf geschlossen; echte Bedingungen bleiben offen |
| Menschliche Gegnergruppen (A2) | einzelne kampffähige Gegner, keine abstrakte Einheit | nur sichtbare, relevante Bedrohung mit Zahl; Kulisse bleibt Szenenfarbe; Bedrohung ≠ Kampfbeginn; keine Mehrfachmaterialisierung |
| Jagd (A4/B2) | natürliche Einzel- und Gruppenjagd | Größe vor der Antwort durch die Engine, unabhängig vom Restbedarf; kein Vervielfachen einer bestehenden Einzel-ID; Geflohene erhalten |
| Umfang | A1–A4 plus einfache B-Korrekturen, Gruppenjagd eingeschlossen | B2 in AP4, B1/B3–B7 in AP5 |
| Progression | keine XP-Senkung, kein Rebalance; mehr natürlich stärkere Gegner | Variation im Populationsfenster, gezielte Suche nach Stärkerem; nie nach Alarics Stufe, nie garantiert |
| Nächster Test | neue Kampagne auf dem korrigierten Build | keine Spielstandmigration |
| Nachtrag | temporärer XP-Faktor 1,5 für den persönlichen Test, Standard 1,0 | AP6: Einstellung „Test: XP-Multiplikator neuer Kampagnen“ |

**Begründete Abweichungen:**
- **Claude-B2 nicht umgesetzt:** „count > 1 auf bestehender Einzel-ID materialisiert Mitglieder“. Der GPT-Präzisierung B2 folgend bestimmt die Engine die Gruppengröße vor der Antwort. Eine Antwort, die mehr erzählt als gefunden, ergibt `group_unclear` und legt niemanden an.
- **A1 ohne neue Orts-ID je Wegpunkt:** Der Halt bucht einen Wegpunkt mit der Orts-ID des Gebiets und `reset_present`. Damit wird keine dauerhafte ID für jede Brücke oder Spur angelegt, entsprechend der GPT-Präzisierung A1.

## 3. Arbeitspakete und Commits

Alle Commits sind regulär gepusht. Der Remote-HEAD wurde vor jeder Änderung und nach jedem Push geprüft.

| Commit | Paket | Kern |
|---|---|---|
| [`bd5fe39d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bd5fe39d) | AP1 PULSE, Reise, Anwesenheit (C30-07, C30-09) | Halt nach echtem Aufbruch bucht Wegpunkt; Tor der Zielstadt = Ankunft in der Stadt |
| [`0f613366`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f613366) | AP2 menschliche Gegnergruppen (C30-08) | erzählte bedrohliche Gruppe → einzelne Personen; Gegner einer Antwort = eine Gruppe |
| [`3af968e0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3af968e0) | AP3 Handel (C30-A3) | Konzessiv/Abgrenzung keine Bedingung; Alternativen; whole lot; Zustimmung ohne gelistetes Angebot |
| [`bee563c9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bee563c9) | AP4 Populationen, Gruppen, Jagd (C30-03/05/12/19/25, B2) | Sammelnamen, gemischtes Alter, Gruppenjagd, Wiederfinden, stärkere Gegner |
| [`4bb1deaf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4bb1deaf) | AP5 B1, B3–B7 | READY, Einzahl/Buchstaben, HUD-Reisesatz, „Just call me“, Dungeonzyklus, Primerzeilen |
| [`56033f5e`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/56033f5e) | AP6 Test-XP-Faktor | Einstellung, Startdatensatz, beide XP-Formeln |
| [`8166f07d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8166f07d) | Abschluss | Version .289, Replay-Annahmen, ST-Haken |
| [`1b63eedf`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1b63eedf) | Abschluss | B3-Folgen in zwei Replay-Tests |
| [`1d47e23a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1d47e23ad5d1fa85283fdd6394ff36963d194be3) | Abschluss | Revisionstest Gruppenjagd, Dokumentation |
| [`9bef629d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9bef629d216704946edf94c91f113906797ae87b) | Restkorrekturen | GPT-U30-01 Handelszustimmung, GPT-U30-02 Einzelreferenzen der Gruppenjagd, GPT-U30-03 getrennte menschliche Gruppen (§13) |

## 4. Änderungen je Paket

### AP1 – PULSE, Reise und Anwesenheit (C30-07, C30-09)

- **C30-07, Ursache:** `world.js bookOnTheWay` buchte keinen Wegabschnitt, wenn Start und Gebiet gleich waren (Start in einem Wildnisgebiet). Tote, Kreaturen und Orts-NPCs blieben anwesend und wurden „mitgeschleppt“.
- **C30-07, Änderung:** Ein PULSE- oder Berichtshalt nach echtem Aufbruch bucht auch im selben Gebiet einen Wegpunkt (gleiche Orts-ID, `reset_present`). Tote, Kreaturen und Orts-NPCs bleiben am Kampfplatz, lebende Gefährten gehen mit. Vom Wegpunkt aus zählt erzählte Wegzeit als Fortschritt.
- **C30-09, Ursache:** Ein Berichtshalt am Tor der Zielstadt (0 Minuten) buchte 210 Minuten Zeit ohne Bewegung.
- **C30-09, Änderung:** Ein Halt, der die Stadt des Wegziels als Haltepunkt nennt (Tor, Mauern, Straßen; nicht „vor“, „Richtung“, „in Sicht“), ist die Ankunft in der Stadt mit ihrer eigenen Orts-ID. Die Gildenhalle bleibt Ziel.
- **Rückweg:** Vom Wegpunkt zum Ort selbst ist ein Weg (`arrival.js onTheWay`, `commands.js GO`, `world.js arriveOnWay/behindHim`). Bisher kam „already here“.
- **Schutz:**
  - Lebende haltende Gegner und „bereits auf der Straße“ ohne Zeit bleiben geschützt (fix181).
  - Keine neue Orts-ID.
  - Gegenproben M16, M24, M118, M120 als Wiederholung der aufgezeichneten Antworten.

### AP2 – Menschliche Gegnergruppen (C30-08)

- **Ursache:** Eine Personenzeile war „eine Person je Zeile, Menge = Kulisse“. `collective`/`ambient` ignorierte `threat`, sodass jede PULSE-Gefahr mit Menschen höchstens eine kampffähige Person ergab.
- **Änderung:**
  - Eine erzählte, anwesende Gruppe sichtbarer Gegner wird zu einzelnen kampffähigen Personen mit bestehender Identität, Kampfwerten, XP und Beute (`world.js foeGroup`, `domain.js groupSize/singularPerson/oneOfGroup`).
  - Die Anzahl kommt aus dem neuen Personenfeld `count`, sonst aus den Worten der Zeile („six armed toll-men“). Bereits Anwesende derselben Rolle zählen mit.
  - `threat: true` ist nie Kulisse; eine Bedrohung beginnt keinen Kampf.
  - Gegner einer Antwort bilden eine Gruppe (`foesTogether`): Ein Angriff auf einen bringt alle in den Kampf, Verstärkung (`more`) tritt bei.
  - Eine spätere anonyme Einzelzeile derselben Rolle ergibt `group_unclear` statt einer siebten Person.
- **Vertrag:** `delta-2.2-exp-u30` (Person `count`, `more`), `extract-6.2-exp-u30`.
- **Schutz:** Menge oder Kulisse ohne Bedrohung, eine Gruppe ohne Zahl und anonyme Nichtgegner bleiben erzählerisch.

### AP3 – Handel (C30-A3)

- **Bedingungen:**
  - Konzessives oder vergleichendes „even if / even when / no matter if / as if“ ist keine offene Bedingung (`finance_evidence CONCESSIVE`). M192: Die 37 Gold binden.
  - Worte, die nur sagen, welche seiner Waren nicht zum Posten gehören, grenzen ab (`lotDelimitation`). M196: 42 Gold.
  - Eine Abgrenzung, bei der noch etwas geschehen muss, bleibt Bedingung.
- **Alternativen:** Gebote derselben Antwort bestehen nebeneinander; nur eine spätere Antwort ersetzt überlappende Gebote.
- **„the whole lot“:** ohne eigene Warennamen alle seine Waren vor dem Käufer (`lotOnTable`). M196: 11 statt 9 Positionen.
- **Zustimmung ohne gelistetes Angebot:** Die Engine ordnet nach Gegenüber und Gesamtpreis seiner Worte zu (`consentTarget`). Bei mehreren passenden kommt eine Rückfrage, die beide nennt. `null` ist nur erlaubt, wenn hier ein Angebot oder Gebot offen ist.
- **Planer-Reparatur:** Annahme eines Gebots und Verkauf an den Käufer sind dieselbe Zustimmung (`narrowConsent crossSale`; M193).
- **Nach jedem Verkauf** schließen andere offene Gebote für nicht mehr gehaltene Waren (`bookSale`). Keine Doppelbuchung.
- **Planervertrag:** nur Regelwerk 2 (`plan_summary` von `sell`/`offer.accept`, `ref nullable`). Regelwerk 1 und V4-A sind unverändert. Der N9-B-Stand des Finanzlesers wurde mit Begründung neu eingefroren.
- **Keine** Preis- oder Währungsänderung.

### AP4 – Populationen, Gruppen, Jagd (C30-03, -05, -12, -19, -25; B2)

- **Sammelnamen** (sounder, pack, war band …) ergeben die Mitgliedsart (`domain.familyOf`, `memberSpecies`; Inhalt `kind_words.collective`). Art, Familie, Population, Gruppe und Einzelwesen bleiben getrennt.
- **Gemischtes Alter** kommt nur aus der Beschreibung einer neu angelegten Gruppe („two half-grown young“), nie aus einem Namen.
- **Gruppenjagd:**
  - `quarry.findIndividual` liefert anwesende Mitglieder, eine wiedergefundene zuletzt gesehene Gruppe oder einen Neufund.
  - Ein Neufund ist ein Einzeltier oder eine Gruppe nach `hunt_groups` (Körperbau → Spanne, kleine häufiger, Hash aus Seed und Zug). Die erste ID ist die eines Einzelfunds.
  - Die Größe hängt nicht vom Restbedarf des Auftrags ab.
- **Geflohene** behalten Identität und Habitat (M146) und werden bei der nächsten Suche wiedergefunden (M147: dieselben drei Goblins, niemand neu). Kein doppeltes XP und keine doppelte Beute.
- **Stärkere Gegner (C30-12/19):**
  - Natürlich stärkere Einzeltiere per Hash (`variation.hunt_pct` 10 %, bei gezielter Suche `sought_pct` 35 %).
  - „Stronger“ nimmt die Stufe als Maximum zweier Hash-Ziehungen im Populationsfenster.
  - „Etwas Stärkeres“ ohne Art sucht die stärkste Population des Gebiets (`pulse.js searchSought`).
  - Ohne Verschiebung des Würfelstroms, ohne Skalierung nach Alarics Stufe, nie garantiert.
- **Jagderfolg** zeigt das Tier oder die Gruppe in Sicht statt einer weiteren Spurenkette.

### AP5 – B-Korrekturen

- **B1 (C30-04):** READY eines engine-gezählten Jagdauftrags wird aus `contractReady` (`engine_count`) abgeleitet, überall gleich: Brett, Ziel, HUD-Questzeile, Hinweis der Antwort (einmal). Kein zweiter Status, keine Lockerung der Zählung.
- **B3 (C30-06):**
  - Einzahl für einen Gegner, seine Beute und neu fixierte Waffennamen (`util.oneOfKind`, `domain.kindShown`). IDs, `species` und Stapel-IDs bleiben.
  - Buchstaben zählen nur Gegner im Spiel: lebend, hier oder im Kampf (`scene_handles.inPlay`, nur Pfad C).
  - Ein laufender Kampf behält die Bezeichnungen, die er bei seinem Beginn vergeben hat; die übrigen werden um sie herum buchstabiert.
  - `planner.namedPeer` löst nur unter Gegnern im Spiel auf.
  - In der Abnahme gefunden und behoben: siehe §9 R1 und R2.
- **B4 (C30-10):** Die HUD-Reiseauswahl wird ein natürlicher Satz aus dem Zielnamen (`travel_options say`, `action_text`), nie die deutsche UI-Beschriftung.
- **B5 (C30-11):** Kurze Einleitungswörter vor der Namensnennung („Just call me Alaric“) gelten als Vorstellung. Negation, Gedanke und Dritte bleiben ausgeschlossen.
- **B6 (C30-17):** Das Brett nennt bei einer in diesem Zyklus geräumten Dungeon-Ebene den Zyklus und die Erneuerung. Kein täglicher Reset.
- **B7 (C30-23):** Primer-SHOP-Zeilen erscheinen beim Öffnen des Bestands, bei Ankunft und bei neuem Bestand, nicht bei jedem Brettlesen.

### AP6 – Test-XP-Faktor (Nachtrag des Nutzers)

- **Befund:** Eine Testeinstellung gab es nicht. `content/rules.json xp.reward_multiplier = 5` ist der dauerhafte Produktwert; ihn zu ändern wäre eine Balanceänderung gewesen.
- **Einstellung:** Erweiterungseinstellung `xpMultiplier` (Standard 1), eine Zahlzeile im Einstellungsbereich, kein HUD. Gültig sind Werte über 0 bis 10, Komma erlaubt; sonst gilt 1 (`progression.testXpFactor`).
- **Start:** Beim Kampagnenstart (beide Startwege) wird der Faktor im `campaign.started` als `xp_multiplier` festgehalten, nur wenn er ungleich 1 ist; eine Kampagne ohne Faktor hat einen byte-gleichen Startdatensatz. Die Kampagne behält ihn wie ihren Pfad; laufende Kampagnen ändern sich nicht.
- **Wirkung:** `defeatXp` (Kampf, gesperrt bei Kampfbeginn) und `questXp` (Vertrag v2 bei Veröffentlichung samt Teilerfüllung, v1 und Altpfad bei Abgabe) multiplizieren mit dem Faktor, ganzzahlig. Ohne Faktor bleiben beide unverändert.
- **Unverändert:** Levelschwellen, Gegnerwerte, Gold, Beute, PP und Lernfortschritt, Ränge, `reward_multiplier`.
- **Aktivierung für den Nutzer:** §11.

## 5. Tests: rot/grün

Jede neue Datei wurde gegen den Stand vor ihrem Paket ausgeführt. AP4 und AP5 habe ich in der Abschlussabnahme in Wegwerf-Worktrees an `3af968e0` und `bee563c9` erneut geprüft. Alle Rotfälle scheitern an Assertions, nicht an fehlenden Exporten.

| Datei | Tests | rot am Vorgänger | grün nach Paket |
|---|---|---|---|
| `user30_ap1_pulse_presence` | 7 | 4 (dazu Gegenproben M16/M24/M118/M120 grün) | 7/7 |
| `user30_ap2_foe_groups` | 4 | 3 (Schranke grün) | 4/4 |
| `user30_ap3_trade` | 9 | 8 (Gegenprobe grün) | 9/9 |
| `user30_ap4_hunt_groups` | 8 + 1 | 7 (Einzeltier-Gegenprobe grün) | 9/9 |
| `user30_ap5_b_fixes` | 10 | 10 | 10/10 |
| `user30_ap6_xp_multiplier` | 6 | 6 | 6/6 |

- **Zusatz in der Abschlussabnahme:** In AP4 hatte die Gruppenjagd keine eigene Revisionsprobe. `B2 revision (M143)` prüft:
  - Neuladen aus JSON ergibt denselben Zustand.
  - Regenerate verwendet den Record wieder; jede der drei IDs entsteht genau einmal.
  - Ein Edit nimmt die Gruppe weg; der wiederhergestellte Text bringt dieselbe Gruppe zurück.
  - Dasselbe Präfix findet dieselbe Gruppe mit denselben Profilen.
- **Angepasste Erwartungen** (jeweils mit Begründung im Test):
  - AP3: Handels- und Planertests, N9-B-Einfrierung.
  - AP4: `n10_hunt_search` (neuer Satz), `consolidated_search` (Geflohener wird wiedergefunden).
  - AP5: `c666`, `combat_1021`, `npc_e3`, `npc_e3_compact`, `r281_context_register`, `r281_context_semantic`.
  - Abschluss: `mechnt_combat`, `naturtest_combat` (B3).
- **Speichern, Neuladen, Fortsetzen und Revision:**
  - JSON-Neuladen: in AP1, AP2, AP3, AP4 und AP6.
  - HUD-Weg mit `base_revision`: AP5 und AP6.
  - Regenerate und Edit: AP4 und AP6.
  - Jeder Batch- und Modern-Replayfall prüft Fold, Validierung und JSON-Neuladen.

## 6. Release-Abnahme

`npm run test:release` am Endstand: **4881/4881** Tests in 535 Dateien (nichts übersprungen, kein `todo`), 320 s; danach die Korpusvergleiche Batch und Modern.

- Erster Lauf am Produktendstand `8166f07d`: 4880 Tests, 6 rot. Alle sechs lagen in `mechnt_combat` und `naturtest_combat` und trugen noch die Anzeige von .288 („Feral Dogs E“, „Wild Boar E“). Das sind beabsichtigte B3-Folgen. Mein breiter Zwischenlauf hatte `tests/v4`, `tests/ui` und `tests/unit` umfasst, aber nicht `tests/replay`. Angepasst in `1b63eedf`, danach 4880/4880.
- Die Korpusvergleiche melden **FEHLER**, ausschließlich wegen der bestehenden offenen Fälle von `a4274641` (§7). Das Ergebnis ist ausdrücklich **nicht grün**.

## 7. Replay: bestehend und neu

Referenz ist unverändert `b7e4dc9a` (`4.3.0-c.6.6.287`). Jedes Paket wurde gegen den AP0-Stand verglichen; das Ergebnis steht jeweils in der Commitnachricht.

**Batch** (2235 Fälle)
- **Abschluss gegen Referenz:** 704 abweichend, 447 mit exakter Ausgabe angenommen, 0 über eine Protokollregel, **257 nicht angenommen** (`state:mechanical` 163, `protocol` 62, `diagnostic` 32), 0 veraltete Annahmen.
- **Bestehend:** Die 257 offenen Fälle sind **dieselbe ID-Menge** wie an `a4274641`. Ihre Klassenzählung ist unverändert.
- **Gegen AP0 unterscheiden sich 176 Fälle**, alle durch Blattvergleich erklärt (Leaves ohne `ms`):

  | Gruppe | Fälle | B3 Buchstaben/Einzahl | B7 Primerzeilen | B6 Zyklus |
  |---|---|---|---|---|
  | neu angenommen | 26 | 22 | 4 | – |
  | angenommen, Fingerabdruck erneuert und Begründung ergänzt | 67 | 59 | 7 | 1 |
  | an AP0 schon offen, bleiben offen | 83 | 83 | – | – |

  - AP1–AP4 und AP6 ändern 0 von 2235 Fällen.
  - Ursachen in `accepted.json`: `U30-B3-LETTERS`, `U30-B7-PRIMER`, `U30-B6-CYCLE`.
  - Die 83 bestehenden offenen Fälle tragen zusätzlich nur geänderte Buchstaben. Sie bleiben bewusst offen und wurden **nicht** angenommen.
  - Gegenprobe B7: Beim ersten Öffnen, bei Ankunft und bei neuem Bestand zeigen sich die Primer weiter, je 5 an b17-warrior#11, b17-rogue#29/#219, b17-mage#83, b19-mage#13/#167 und b19-warrior#7.
- **Neu, unbeabsichtigt:** eine Abweichung, b16-rogue-sale#63 (behoben, §9 R1). Danach keine.

**Modern** (298 Fälle)
- **Abschluss:** 19 offen (`output` 6, `output+world` 13), 207 über eine Promptregel, 30 mit exaktem Eintrag, 0 veraltet. Bekannter Fehlerfall geändert: `vale-242#34`. Einzeln angenommen mit `known_error`: `vale-242#24`.
- **Bestehend:** Es sind dieselben 19 IDs wie an `a4274641` plus `vale-242#34`.
  - `heron-250#120` (seit .288 offen) ändert sich durch AP2 zusätzlich in der Welt. Zwei bewaffnete Mühlenmänner (Gabel, Hippe; `threat`) derselben Antwort erhalten `entity.group "villager"` (`foesTogether`); sonst ist nur das Versionsfeld von `extract.applied` neu.
  - Das ist beabsichtigt, wird aber nicht angenommen, weil der Fall schon offen war.
- **Neu, beabsichtigt:**
  - 12 Fälle nur mit neuem extract-Fingerabdruck (AP2: `delta-2.2` `count`/`more`): aa-234#43, flint-243#44, hearth-243#58/#64, martin-251#16, moss-242#76, oriole-251#74, quill-244#86, rowan-244#62, s-232#118, slate-242#44, vale-242#24.
  - 17 Fälle nur mit neuem plan- bzw. plan/plan_repair-Fingerabdruck (AP3: `plan_summary` sell/offer.accept).
  - Bei allen 29 sind Ausgabe, Welt und Ereignisse im Audit (`AVERETH_REPLAY_AUDIT`) gleich AP0. Die Einträge wurden mit dieser Begründung erneuert.
  - `heron-250#115`: AP3-Planerprompt und B6-Brettzeile („level 1 already cleared this cycle (by him); the Dungeon renews in 23h 50m …“).
  - `rowan-244#69`: B7, die fünf Primerzeilen entfallen beim erneuten Brettlesen. Bis .288 war der Fall per Promptregel angenommen, jetzt einzeln.
  - Bei beiden ändert sich die Welt nur über `state.last.outcome`.
- **Neu, unbeabsichtigt:** eine Abweichung, vale-242#31 „Risen Bones“ → „Risen Bone“ (behoben, §9 R2). Danach keine.
- Unvollständige physische Pfade (9) und ungenutzte Folgeantworten (37) sind gleich AP0.

## 8. SillyTavern (isoliert)

Alle Läufe fanden ausschließlich in der markierten Sandbox `/tmp/avereth-st-sandbox` statt (SillyTavern 1.19.1, Mock-Provider) und wurden mit `npm run smoke:st:check`, `npm run smoke:st:isolated` und `npm run smoke:st:clean` ausgeführt. Es gab keinen Zugriff auf persönliche Daten und keine Provideranfragen.

| Modus | Checks | Seitenfehler | Inhalt |
|---|---|---|---|
| `campaign_current` (`npm run smoke:st:isolated`) | **77/77** | 0 | Standardkampagne mit Reload, Fortsetzen, Swipe, Regenerate, Edit; neu `u30B4TravelSentence` und `u30Ap6XpSettingDefault` |
| `trade_hud` (gezielt, wegen AP3) | **47/47** | 0 | Handels-HUD, Angebote, Annahme |
| `hud_matrix` (gezielt, wegen B3/B4) | **98/98** | 0 | HUD-Aktionen über die Kampfmatrix |

- Lauf am Checkout `1b63eedf`; nicht eingecheckt waren nur Dokumentation und der AP4-Revisionstest, das Produkt war gleich `8166f07d`.
- `smoke:st:check` vorher: alle Voraussetzungen ok.
- `smoke:st:clean` nachher: Sandbox entfernt.
- **Neue Haken in `campaign_current`:**
  - `u30B4TravelSentence`: Jede HUD-Reiseeingabe (`selection.kind = go`) ist ein englischer Satz ohne deutsches Wort; belegt sind „I head for Adventurers' Guild hall, Alderwatch.“ und „I enter Old Crown Catacombs.“.
  - `u30Ap6XpSettingDefault`: Das Einstellungsfeld steht auf 1, `extensionSettings.avereth.xpMultiplier` ist 1, der Kampagnenstart trägt kein `xp_multiplier` und `meta` keinen Faktor.
- Kein Befund und keine Anpassung bestehender Haken nötig. Natürliches Modellverhalten ist hier nicht geprüft (Mock).

## 9. Eigener Review

| # | Befund | Art | Behebung | Beleg |
|---|---|---|---|---|
| R1 | b16-rogue-sale#63: In einem Kampf, der auf .288 begonnen hatte, traf „Razor Cut through Otterhound C's throat“ über die neue Buchstabierung den toten Hund („Otterhound C is already dead“), obwohl das Brett „Otterhound C [ENGAGED]“ zeigte. `sceneHandle` ignorierte die festen Kampfbezeichnungen (`combat.js assignLabels`). | neu, unbeabsichtigt (AP5, B3), gefunden durch Batch-Replay | Im Kampf gilt die Bezeichnung des Kampfes; die übrigen werden um sie herum buchstabiert. | Test „a fight keeps the labels it gave“ rot am Zwischenstand, grün danach; Fall wieder gleich AP0 |
| R2 | vale-242#31: Die Inhaltsart „risen bones“ (lore.json, Old Crown Catacombs) wurde „Risen Bone“. | neu, unbeabsichtigt (AP5, B3), gefunden durch Modern-Replay | „bones“ unveränderlich (`ONE_SAME`) | Probe in `user30_ap5_b_fixes`; Fall gleich AP4 |
| R3 | Sechs Erwartungen in Replay-Tests trugen noch die Anzeige von .288 | Testlücke im Zwischenlauf | angepasst mit Begründung (`1b63eedf`) | `test:release` 4880/4880 |
| R4 | AP4 ohne eigene Revisionsprobe der Gruppenjagd | Prüflücke | Test `B2 revision (M143)` | 9/9 |

**Weitere Prüfungen ohne Befund:**
- Batch-Kette: AP1, AP2, AP3, AP4 und AP6 sowie Version und ST-Haken ändern keinen Fall gegen AP0. Alle 176 Abweichungen stammen aus AP5 und sind B3/B6/B7.
- Modern: Das Audit von Endstand und AP5 ist identisch.
- AP6 mit Faktor 1 (Standard): Startdatensatz und alle XP-Werte bytegleich; die Replays sind dadurch unberührt.
- Kein Diff enthält Modellaufrufe, Schlüssel oder persönliche Daten.

## 10. Prüfpunkte für den GPT-Gegenreview

*Nachtrag:* Der GPT-Codereview hat AP1–AP6 angenommen und drei Restbefunde benannt (§13). Die Prüfpunkte für die Abschlussprüfung der Restkorrekturen stehen in §13.

1. **B3-Buchstaben im Kampf (R1):** In einem laufenden Kampf gilt die Bezeichnung des Kampfbeginns, außerhalb des Kampfes die Buchstabierung „im Spiel“ (lebend, hier oder im Kampf). Bitte prüfen, ob ein Kampf, der neue Teilnehmer aufnimmt (Verstärkung, `more`), Bezeichnungen doppelt vergeben kann (`sceneHandle` fight-Zweig, `combat.js assignLabels`).
2. **A3 Zustimmungszuordnung:** `consentTarget` nach Gegenüber und Gesamtpreis, `null` nur bei offenem Angebot hier, Rückfrage bei mehreren. Preis allein ist nie Zustimmung. `lotOnTable` bindet „whole lot“ an die Waren vor dem Käufer.
3. **A2 Gruppenbildung:** `foeGroup` nur bei sichtbarer Bedrohung mit Zahl, mitgezählte Anwesende, `group_unclear` statt Vervielfachung. `heron-250#120` als natürliche Folge von `foesTogether` (§7).
4. **AP4 Jagd:**
   - Gruppengröße per Hash vor der Antwort, unabhängig vom Auftrag.
   - Wiederfinden Geflohener, kein Doppel-XP.
   - Stärkere Varianten nur im Populationsfenster.
   - Bewertung der Anteile `hunt_pct` 10 und `sought_pct` 35 als Startwerte (keine Balanceaussage).
5. **AP1:** Wegpunkt mit Gebiets-ID und `reset_present`; Stadttor als Ankunft nur bei genannter Zielstadt; Schutzfälle fix181.
6. **AP6:** Faktor nur im Startdatensatz, beide Formeln, ganzzahlige Rundung (`roundHalfUp`), Teilerfüllung aus dem festgelegten XP. Die Einstellung wirkt nicht auf laufende Kampagnen.
7. **Bestehende Abweichungen:** 257 Batch- und 19 Modern-Fälle von `a4274641` bleiben offen, als dieselbe ID-Menge. 83 offene Batch-Fälle tragen zusätzlich nur B3-Buchstaben und sind bewusst nicht angenommen. Ihre Klärung ist nicht Teil dieses Patches und Voraussetzung jeder Übernahme.

## 11. Vorbereitung des nächsten persönlichen Usertests

Nur nach ausdrücklicher Nutzerfreigabe; hier wurde nichts installiert. Eine technische Abnahme ersetzt diese Freigabe nicht.

- **Build:** `experiment/287-architecture-simplification` am Endstand `9bef629d` (mit den Restkorrekturen, §13), Engine `4.3.0-c.6.6.289`. Den Ordner `avereth-engine/` vollständig ersetzen; den Installations-SHA beim Test festhalten.
- **Narratorkarte:** unverändert `Contract revision: 4.3.0-c.6.6.288`. Eine Karte mit dem Vertrag von .288 bleibt aktuell. Preset und Lorebook v0.15 sind unverändert.
- **Neue Kampagne** (Nutzerentscheidung), keine Migration.
- **XP-Faktor 1,5:**
  1. **Vor** dem Anlegen des neuen Chats unter *Extensions → Avereth Engine* das Feld „Test: XP-Multiplikator neuer Kampagnen“ auf `1.5` setzen (`1,5` geht auch).
  2. Den neuen Chat anlegen. Die Kampagne hält den Faktor in `campaign.started` (`xp_multiplier: 1.5`) fest; prüfbar über *Export event log* oder an der ersten „Combat XP“-Zeile (1,5-facher Wert).
  3. Danach das Feld wieder auf `1` stellen. Die Testkampagne behält 1,5 über Neuladen und Revision; andere Kampagnen bleiben unberührt.
- **Gezielt beobachten:**
  - Weiterziehen nach einem Kampf und Ankunft am Stadttor (A1).
  - Menschliche Gruppen, etwa Wegelagerer oder Zöllner (A2).
  - Handel mit Abgrenzungen, Alternativen und „whole lot“ (A3).
  - Rudel und Rotten mit Jungtieren; Gruppenjagd, Wiederfinden Geflohener und stärkere Einzeltiere (A4).
  - Einzahl und Buchstaben im und außerhalb des Kampfes (B3).
  - READY bei Jagdaufträgen (B1).
  - HUD-Reisesatz (B4), „Just call me …“ (B5), Dungeonzyklus am Brett (B6), Primerzeilen (B7).
- **Natürlich nicht geprüft** (offline nur am Vertrag): ob der Extraktor `count`/`more` setzt (A2), ob der Planer die vereinfachten `sell`/`offer.accept` ohne Angebot nutzt (A3), ob der Erzähler die gemeldete Gruppengröße der Jagd übernimmt (A4).

## 12. Zurückgestellt und Grenzen

- **Nicht im Umfang:**
  - P03 relativer Kampf;
  - HUD/UI-Neugestaltung, darunter C30-16 (getrennte Stapel gleichen Anzeigenamens);
  - Orts-/Regionsumbau;
  - Questfamilien und Dungeons;
  - XP-/Klassen-/Wirtschaftsbalance;
  - TECH-02 Gegner-Lebenszyklus;
  - Spielstandmigration;
  - Übernahme in die reguläre Linie.
- **Aufgezeichnete Waffenprofile** behalten ihren Pluralnamen (keine Migration); neue Profile sind singular.
- **Keine B-Korrektur wurde wegen Umbauumfangs zurückgestellt.** B2 ist in AP4 als Gruppenjagd umgesetzt, die Claude-Variante B2 bewusst nicht (§2).
- **Beobachtungen ohne Auftrag** (aus dem Review, unverändert): C30-13 Kreaturen aus Spuren, C30-14 Müller/P19, C30-15 Erinnerung aus falscher Prämisse, C30-20 Garrick-Rang, C30-24 Latenz.
- **Der XP-Faktor** ist eine Testeinstellung ohne HUD-Anzeige und keine Balanceänderung.

## 13. Restkorrekturen nach dem unabhängigen GPT-Codereview

Der GPT-Codereview nahm die Umsetzung AP1–AP6 an und benannte drei gezielte Restbefunde. Alle drei habe ich reproduziert und am Stand `1d47e23a` mit Rot-Tests belegt. Die Korrektur ist [`9bef629d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9bef629d216704946edf94c91f113906797ae87b), Remote-HEAD nach dem Push geprüft. Unverändert sind:
- AP1, AP5 und AP6;
- die Balance;
- Prompts sowie Extraktor- und Deltavertrag;
- die Engineversion `4.3.0-c.6.6.289`.

### 13.1 GPT-U30-01 – Handelszustimmung

**Reproduziert** auf dem User30-Präfix am Hart-&-Hide-Tresen, Gesamtgebot 52 Gold für elf Warenposten. „Deal, but I keep the bones.“ verkaufte alle elf Posten mit den Knochen, auf 4 von 5 Zustimmungswegen:
- ohne Angebot;
- ohne Angebot, aber mit gewählten Fleischpositionen;
- Angebot genannt, keine Positionen;
- Verkauf, der keine Ware nennt.

Nur „Angebot und Positionen“ fragte nach. Weitere Befunde:
- „Deal, but only five of the fangs.“ auf „20 Gold für zehn Fänge“ verkaufte auf allen drei Wegen alle zehn.
- Eine gewählte Position eines Verkaufsangebots („Deal, I'll take the tanning salt“) ging ohne Angebots-ID verloren; die Engine fragte nach.
- `lotOnTable` machte aus „Thirty gold for the whole lot“ für die eben aufgelegten Felle Felle plus das ältere, eigenständige Knochengebot derselben Händlerin.

**Ursachen:**
- `consentTarget` (neu in .289) ersetzte die Positionen des Schritts durch die Zuordnung; der `sell`-Weg setzte Positionen und Zahl auf null.
- `acceptBid` las Zurückbehaltenes und kleinere Mengen nur, wenn Zeilen mitkamen. Dieser Teil ist **älter als .289**; der Weg „Angebot genannt, keine Positionen“ verkaufte schon vorher das ganze Los.
- `lotOnTable` (neu in .289) nahm jedes ältere offene Gebot des Käufers hier und Verkaufsschritte früherer Züge auf.

**Korrektur:**
- Die Zuordnung behält Positionen und Zahl des Schritts. Bei einem nur im Ganzen bepreisten Gebot gilt dieselbe Regel wie in `acceptBid`: Seine Worte halten einen Teil zurück; mitkopierte IDs bleiben keine Wahl.
- Neues `bidPart` liest aus seinen Worten:
  - Zurückbehaltenes: keep, except, but not, apart from, without, leave out, stay with me;
  - „only/just“;
  - Stückzahlen vor einer Ware. Eine Zahlwortfolge gilt als eine Zahl.
- `acceptBid` verkauft nie Zurückbehaltenes. Ein Teil eines nur im Ganzen bepreisten Loses ergibt „NOT SOLD“ mit dem Hinweis, dass der Käufer einen neuen Preis nennen kann. Wer alles zurückbehält, verkauft nichts.
- `lotOnTable` ergänzt nur mit älteren Geboten für Waren dieses Preises (dasselbe Los neu bepreist, C30-A3 M196 bleibt) und mit Verkaufsschritten dieses Zugs.

**Gegenproben grün auf beiden Ständen:**
- „Deal.“ verkauft das Gesamtlos einmal.
- Eine mitkopierte Zeilen-ID ist keine Wahl.
- „Deal, 42 gold, but I keep the bones“ wählt zwischen zwei Alternativen die Fleischseite, die Knochen bleiben.
- Ohne Wahl unter zwei Positionen fragt die Engine nach.

### 13.2 GPT-U30-02 – Einzelreferenzen der Gruppenjagd

**Reproduziert** (M143 mit Dreiergruppe, `world.js` Zweig `creature.new` des Suchfunds). Drei Kreaturenzeilen mit eigenen Positionen und Aufmerksamkeit für die drei Goblins wurden alle an `found[0]` gebunden, auch die Zeile mit der konkreten ID des dritten:
- LONG und SHORT gingen beide an Goblin E; F und G blieben MEDIUM.
- Die Aufmerksamkeit des Schläfers wurde gegen Goblin E abgelehnt.

**Korrektur:**
- Eine Zeile mit der ID eines Mitglieds ist dieses Mitglied, wo immer sie steht; sie ist vorab reserviert.
- Eine Einzelzeile nimmt das erste Mitglied, das noch keine Einzelzeile benannt hat.
- Eine Zeile für mehrere nimmt zuerst die noch nicht benannten.
- Eine weitere Einzelzeile, wenn alle schon benannt sind, benennt niemanden (`group_unclear`).

Es entsteht nie ein weiteres Tier. Eine Zeile für alle drei bewegt weiter alle drei; mehr als gefunden bleibt die Rückfrage.

### 13.3 GPT-U30-03 – Getrennte menschliche Gruppen

**Reproduziert** (M117, PULSE-Gefahrenfenster offen, eine Antwort mit „three toll-men“ und „four poachers“). Es entstanden 4 Personen statt 7: Die Poachers-Zeile zählte die eben erzeugten Toll-Men unter ihre vier, und `foesTogether` legte alle in eine Gruppe. Mit Anführer und einer Einzelzeile „the poacher with the loaded crossbow“ ging die Armbrust an einen Toll-Man.

**Korrektur:**
- Gruppenzeilen einer Antwort mit verschiedener Art zählen einander nicht mit.
- Eine Einzelzeile wird bei mehreren noch nicht unterschiedenen Gruppen der Gruppe ihrer Art zugeordnet, sonst `group_unclear` (niemand neu).
- Eine Verstärkung (`more`) schließt sich bei mehreren Gruppen der Gruppe ihrer Art an, bei nur einer Gruppe wie bisher dieser.
- Am Ende der Antwort ist jede Gruppenzeile eine eigene Gruppe. Ein Kampf mit einem Toll-Man umfasst die drei Toll-Men, nicht die Poachers.

**Unverändert:** der Banditenfall C30-08 (Anführer zählt unter die sechs), eine erneut genannte Gruppe sowie Verstärkungen bei einer Gruppe (AP2-Tests grün). Bewusst **nicht** geändert: Eine Gruppe aus einem früheren Zug wird weiter mitgezählt, wenn eine spätere Zeile sie ohne `more` erneut nennt, auch mit anderem Wort („the men“). So entsteht keine Doppelanlage; eine wirklich neue zweite Gruppe in einem späteren Zug braucht wie bisher `more` oder eine eigene Zeile derselben Antwort.

### 13.4 Tests und Abnahme

| Datei | Tests | rot an `1d47e23a` |
|---|---|---|
| `tests/v4/user30_gpt_rest_trade.test.js` | 6 | 4; die Gegenprobe ist auf beiden Ständen grün, der Einheitstest gilt dem neuen `bidPart` |
| `tests/v4/user30_gpt_rest_world.test.js` | 6 | 6 (3 × U30-02, 3 × U30-03) |

- **Revision:** Jeder Test prüft das Neuladen aus JSON auf denselben Zustand mit gültiger Validierung.
- **Gezielte Regression:** Handel, Jagd/Kreaturen und Personen/Gruppen sowie alle User30-Dateien, 184 Dateien: **2123/2123**.
- **In der Prüfung gefunden und behoben:**
  - Der neue Gruppenhelfer `kindOf` verdeckte in `applyWorld` den gleichnamigen Import und brach `soughtHere`. Das waren 5 rote Tests in `patch_prebatch99` und `r285_planner_contract`, außerhalb der ersten gezielten Auswahl. Der Helfer heißt jetzt `foeKind`. Wegen dieses Fundes lief das Release-Profil einmal vollständig.
  - Ein Zwischenstand öffnete Batch `b17-rogue#163`: „I accept Doss's offer of 65 gold for the twenty-seven plates“ las nur „seven“ und verweigerte den Verkauf. Behoben, als Einheitstest gesichert.
- **`npm run test:release`:** **4893/4893** Tests in 537 Dateien (4881 + 12 neue), nichts übersprungen. Die Korpusvergleiche melden weiter FEHLER, nur wegen der bestehenden offenen Fälle.
- **Batch:** 704 abweichend, 447 angenommen, **257 offen** – dieselben IDs und Detailzeilen wie an `1d47e23a`. Die Restkorrekturen ändern **0 von 2235** Fällen.
- **Modern:** Ausgabe zeilengleich mit `1d47e23a` (19 offen plus bekannter Fehlerfall `vale-242#34`). Im Audit (`AVERETH_REPLAY_AUDIT`) ist **0 von 298** Fällen in Ausgabe, Welt oder Ereignissen verschieden.
- **SillyTavern:** nicht erneut ausgeführt. Die Änderungen betreffen weder HUD noch Host, und der HUD-Handelsweg (`hudTrade`) ist unverändert. Die Läufe aus §8 gelten für die Oberfläche weiter.

### 13.5 Prüfpunkte für die kurze GPT-Abschlussprüfung

1. **`bidPart` (trade.js):** Die Wortregeln sind bewusst eng; nur benannte Waren zählen, Wörter ohne Ware ändern nichts („keep the change“). Bitte prüfen:
   - Fehlauslösungen auf übliche Zustimmungen;
   - eine Mengenangabe in einem Zurückbehalten-Satz („I keep three of the fangs“ verkauft sieben, bei nur im Ganzen bepreistem Gebot eine Rückfrage).
2. **`offer.accept`-Zuordnung:** Positionen des Schritts bleiben, bei nur im Ganzen bepreisten Geboten nur mit Teilworten. Die Rückfrage bei mehreren offenen Dingen hier (Gebot und Verkaufsangebot desselben Händlers) bleibt unverändert.
3. **`lotOnTable`:** Ältere Gebote nur bei gemeinsamer Ware; Verkaufsschritte nur dieses Zugs.
4. **Jagdgruppe:** Reservierung per ID (`ref` oder `id`) über die ganze Antwort; `group_unclear` statt Bindung an ein zufälliges Mitglied.
5. **Personengruppen:**
   - Die Art ist das letzte Wort der Rolle im Singular (`singularPerson`).
   - Bei verschiedenen Wörtern für dieselbe Gruppe in einer Antwort entstehen zwei Gruppen. Das bleibt eine Grenze; mit Gruppen aus früheren Zügen gilt die bisherige Mitzählung.
   - Reihenfolge-Grenze: Steht eine Einzelzeile (Anführer) **nach** der ersten von zwei Gruppenzeilen, wird sie wie bisher dieser Gruppe zugeordnet.

