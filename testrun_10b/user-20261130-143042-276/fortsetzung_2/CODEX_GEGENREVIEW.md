# User21 .276, Fortsetzung M49–M78 – Claude-Gegenreview R2-05 bis R2-08

30.11.2026 · Gegenreview zum [GPT-Abschlussreview](REVIEW_2.md) · [Quellenmanifest](README.md) · [Messwerte](PERFORMANCE_2.md) · [Feedback](originals/feedback.txt) · [erster Gegenreview R2-01–R2-04](../CODEX_GEGENREVIEW.md)

**Stände.** Produkt der Kampagne: .276 = `d2a4ba58`. Laufende .277-Etappe auf `experiment/211-openrouter-helper-single-runner`: vor dieser Ergänzung K1–K3 bis `71bfc411`. Die Korrekturen dieses Reviews sind K4: `15d9795e`, Testnachtrag `8a64868e`. `main` stand bei Beginn auf `f3f86376` (Forschung C und E final). Die Forschungen sind gelesen, wo sie R2-05 berühren, aber nicht verändert. Keine Providerrequests, keine SillyTavern-Läufe, keine Save-Reparatur. M bezeichnet die nullbasierte Chatnachricht, T den nummerierten Zug.

**Noch keine Gesamtabnahme.** K1–K4 bilden zusammen die finale .277. Versionsanhebung, ST-1.19.1-Smokes, neue Mock-Kampagne und Abnahmebericht folgen auf dem konsolidierten Stand. Dieser Bericht und die Pushes sind keine persönliche Spielfreigabe.

## 0. Ergebnis

| Befund | GPT-Abschlussreview | Gegenreview | Umsetzung in K4 |
|---|---|---|---|
| R2-05 First Strike | bestehende Designregel, Nutzerentscheidung offen | **bestätigt.** Mechanik genau wie beschrieben, an M57, M65 und M71 nachvollzogen. | Nach Nutzerentscheidung für beide Seiten abgeschafft. Ambush unverändert. |
| R2-06 getrennte Ghoul-Kämpfe, Zielauswahl | Ursache Gruppenidentität | **bestätigt, Ursache präzisiert:** Das Vokabular kannte je `creature.new` nur *ein* Band. Eine Gruppe auf zwei Bändern war deshalb nicht meldbar. | Optionales Feld `bands` (delta-1.16). HUD bietet für sichtbare angreifbare Nichtkämpfer eine Zielauswahl. |
| R2-07 Clerk ohne gemeinsame Abgaben | bestätigt, Anzeige | **bestätigt.** Wissen vorhanden, die Karte las nur geteilte Memories. | Karte und `#npc` zeigen bezeugte Vertragsabgaben. |
| R2-08 lokaler GO mit redundantem `within` | bestätigt | **bestätigt.** `within` war genau der aktuelle Ort. | Redundantes `within` wird kanonisiert. Fremdes `within` bleibt gesperrt, jetzt als `CANNOT GO`. |
| Zusatz: K1.2 dokumentiertes Lesen | – | **neuer Befund aus dem Replaykorpus.** Der K1.2-Stand `71bfc411` lehnte ein legitimes Lesen der Gildenplakette ab (b19-warrior#354). | Der Name gilt als Quelle, wenn die Antwort ein eigenes Dokument Alarics nennt. Extractor-Regel ergänzt. |

## 1. Quellen und Vorgehen

- **Gelesen:** `REVIEW_2.md`, `README.md`, `PERFORMANCE_2.md`, das Feedback, die 30 neuen Chatzeilen und die Eventrecords M49–M78. Gezielt ausgewertet wurden alle `encounter.*`-, `scene.position`-, `scene.awareness`-, `knowledge.gained`- und `delta.rejected`-Events, die Extractor-Antworten von M56, M64 und M66 sowie Plan und Outcome von M55.
- **Rekonstruktion:** Der vollständige Chat M0–M78 wurde nach der Anleitung im Manifest zusammengesetzt. Er stimmt byte-genau mit der dort archivierten SHA-256 `1f10adc1…be960` überein (1 562 135 Bytes). Das Fold läuft ohne Fehler. Für die Tests liegt er als `tests/v4/fixtures/user21_276_full.jsonl.gz` vor, mit geleerter Metadatenzeile.
- **Gegenproben:** Die Originalnachrichten wurden mit dem jeweiligen Code erneut verarbeitet, offline und mit den archivierten Planner- und Extractor-Antworten. Jede Korrekturtest-Datei lief auf drei Ständen: `d2a4ba58` (.276), `71bfc411` (vor K4) und `8a64868e` (nach K4).
- **Replaykorpus:** Die vollständige Prüfung (`npm run replay:check`, 10 Läufe, 2235 Fälle) wurde vor und nach K4 gefahren. Jede neue Abweichung wurde gegen die vorherige Ausgabe verglichen.

## 2. R2-05 · First Strike – bestätigt, nach Nutzerentscheidung abgeschafft

**Originalverlauf.**

| M | Ziel | Awareness | Initiative | .276 |
|---|---|---|---|---|
| M57 | Ghoul A | unknown | 12 vs. Alaric 10 | `first_strike`: Lanze und Zurückweichen in Runde 0, Ghoul A bewegt sich in Runde 1 und 2 |
| M65 | Ghoul B | unaware | – | echter Ambush: Opening Action mit ×1,5 |
| M71 | Ghoul C | aware | 12 vs. 12 | `first_strike` |

Die Engine hat in keinem Fall doppelt gehandelt. Die Regel stand so in `initEncounter` und `runCombat`: Jede offen auslösende Attacke im C-Pfad, von Alaric oder einem NPC, ging vor der Zugfolge.

**Historischer Anlass und Schutzfälle.** First Strike kam mit c.6.6.7 (Livelauf 18.10.2026). Ein „*i arcane burst*“ unter vier aufmerksamen Hunden wartete damals auf Alarics Platz in der Zugfolge. Inzwischen schlossen zwei Hunde von SHORT auf, und der Burst traf vier statt der zwei erklärten. Die Abschaffung nimmt dieses Ergebnis bewusst wieder in Kauf: Der Angriff wird mit den Bändern seines Zuges aufgelöst. Spieler und Narrator sehen die Reihenfolge, in der das geschah. Die übrigen Schutzfälle bleiben:

| Schutzfall | Umsetzung |
|---|---|
| Unmögliche Eröffnung (kein MP, niemand in Reichweite) | bucht nichts: Die Legalität wird beim Erklären geprüft, obwohl der Angriff erst im eigenen Zug kommt (Core #24). Test c.6.6.7 F unverändert grün. |
| Echter Ambush | Opening Action mit Krit unverändert (c.6.6.7 C, User10 concealed opening, User21 M65 unverändert gegen das Archiv) |
| Erklärte Hauptaktion mit Nebenaktion | wird als ganze geordnete Phase auf den regulären Zug übertragen (User21 M57: Lanze, dann Zurückweichen als Minor). Ziel und Fähigkeit werden nie still getauscht. |
| Zwischen Erklärung und Zug ungültig geworden | bucht nichts. Alaric bleibt am Zug und wählt neu. Die schon gespielten Gegnerzüge bleiben, wie bei jeder anderen Runde. |
| Verschobenes Flächenband aus dem HUD | bestehende `expected_band`-Sperre unverändert (User10-Test) |
| NPC-Angriff aus einer Antwort | wartet ebenfalls auf seinen Platz in der Initiative. Kein First Strike für NPCs. |

**Konsequenzen, ausdrücklich geprüft.**
- **User10 .207:** Acht Wespen haben Initiative 9–10, Alaric 7. Er stirbt jetzt vor seinem Zug, statt die Wave noch zu wirken. Es entstehen 47 statt 49 Events: Die MP-Buchung von 14 und der Karriereeintrag des Zaubers fehlen, die MP bleiben bei 72. Das Kampagnenende bleibt.
- **User04 erster Kampf:** Der beabsichtigte tödliche Unterschied zwischen Startwerten 7 und 5 bleibt (HP 35/10/10 lebend bzw. 0).
- **Replaykorpus:** 80 Datensätze ändern sich durch die Regel, 20 nur durch den Korrekturtext (siehe Abschnitt 8). In allen 74 betroffenen Spielerzügen bleiben gewählte Aktion, Legalität und Kampfende gleich. In 52 davon ist Alaric der Schnellere und handelt weiter zuerst, jetzt als Runde 1.
- **Balance:** nicht verändert und nicht beauftragt. Ein langsamer F-Rang gegen viele schnellere Gegner trägt jetzt den vollen ersten Umlauf. [Forschung E](../../../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) simuliert bereits ohne First Strike und erklärt ihre Ergebnisse für beide Fälle gültig. Der Punkt bleibt Beobachtung für User22.

**Unverändert (Zusatz des GPT-Reviews).** M56 „It comes.“ wird weiter als `attack_commitment` abgelehnt. Die Nachweisregel wurde nicht aufgeweicht. Nur der Korrekturtext an den Narrator sagt jetzt „no attack or damage was booked“ statt „no First Strike or damage was booked“. Alte Records behalten ihre First-Strike-Beschriftung in Panel, Kontext und HUD-Hilfe.

## 3. R2-06 · eine Gruppe über mehrere Bänder – bestätigt, Ursache präzisiert

**Original.** M64 meldet zwei getrennte `creature.new`: `mon.grave_ghoul_flat` auf SHORT („auf dem Abraumhaufen“) und `mon.grave_ghoul_trench` auf MEDIUM („unten im Graben“). Beide haben dieselbe Population und keine Gruppe. M65 `enc.t27` enthält nur Alaric und B. In M66 wird C aufmerksam und steht auf SHORT mit teilweiser Deckung. M67 beendet den Kampf mit B tot, C lebt und schaut zu. Das Kampf-HUD zeigte C unter „Visible · not in the fight yet“, aber ohne Zielknopf.

**Ursache, genauer als im Erstreview.** Die Regel kennt bereits die Gruppe („a pack or band the reply shows acting together is ONE creature.new with its count“). Ein `creature.new` hatte aber genau ein `band`. Zwei zusammengehörige Wesen auf verschiedenen Distanzen ließen sich deshalb nur als zwei getrennte Einträge melden, und genau das tat der Extractor. `groupJoiners` arbeitet korrekt, ihm fehlte nur die Gruppenbindung.

**Korrektur (delta-1.16).**
- Neues optionales Feld `bands`: ein Band je Individuum, in der Reihenfolge von `desc`. `src/v4/world.js` stellt jedes Individuum auf sein eigenes Band. Passt `bands` nicht (falsche Länge, unbekannter Wert), steht die Gruppe wie bisher auf `band`.
- Eine verteilte Gruppe bildet keinen Cluster.
- Keine Gruppierung nach Art, Population oder Nähe: Die archivierte Antwort mit zwei Einträgen ergibt weiter zwei Einzelwesen.
- Kampf-HUD: Ein sichtbarer Nichtkämpfer, den Alaric angreifen könnte (`attackTargetHere`, kein eigener Gefährte), erhält einen Zielknopf. Die Wahl markiert nur. Erst der gesendete Angriff bringt ihn über den bestehenden `fresh`-Pfad mit normaler Reichweitenprüfung in den Kampf.

**Gegenprobe an M64/M65.** Die archivierte M64-Antwort wurde einmal mit einem gemeinsamen Eintrag (`count 2`, `bands [SHORT, MEDIUM]`) neu extrahiert:
- Beide stehen auf ihrem eigenen Band in einer Gruppe.
- Die Lanze auf den Abraumhaufen ist echter Ambush und trifft nur B, mit ×1,5.
- C hat einen eigenen Platz in der Zugfolge und einen eigenen Zielknopf.

An der Originallage M66 (C sichtbar, nicht im Kampf) zeigt das HUD jetzt den Knopf. Die Wahl validiert, und der Angriff bringt C in den Kampf, während B darin bleibt.

**Grenzen.** Ob der Extractor `bands` von sich aus nutzt, ist nicht natürlich getestet (Beobachtungspunkt User22). Die historische Kampagne wird nicht repariert. Die Patch-8.1-Semantik, wann unaufmerksame Gruppenmitglieder eintreten, bleibt unverändert.

## 4. R2-07 · gemeinsam erlebte Vertragsabgaben – bestätigt

**Original.**
- Der Clerk kennt beide Abschlüsse: `f.pc.completed.quest.clear_glimmerdeep_grotto_level_1` (T18) und `…thin_the_barrow_ghouls` (T32), jeweils `witnessed`.
- Die Episoden m.t18.m44.ep und m.t32.m78.ep sind reine PC-Episoden (`who = witnesses = seen = pc`).
- Auf der Karte stand nur „first saw Alaric at Adventurers' Guild hall, Glassmere“.

Kein Namens- oder Wissensverlust.

**Korrektur.** `momentsWith` (`src/knowledge.js`) verbindet zwei Quellen, zeitlich geordnet:
- die geteilten Memories,
- jede Vertragsabgabe, die diese Person *selbst bezeugt* hat: ihre `witnessed`-Kenntnis des `completed_contract`-Fakts, also die vorhandene Engine-Buchung.

Es entsteht keine neue Gedächtnisarchitektur und keine erfundene Erinnerung. Gehörtes (`told:…`) zählt nicht. Eine Abgabe, die eine geteilte Memory desselben Zuges schon erzählt, kommt nicht doppelt. Löscht man die Abgabenachricht, verschwindet der Eintrag, weil alles aus Events gefaltet wird. Die Karte zeigt die letzten drei Momente, `#npc` die letzten fünf.

**Ergebnis M78.** Der Clerk zeigt „first saw Alaric …“, „Contract turned in: Clear Glimmerdeep Grotto, Level 1“ und „Contract turned in: Thin the Barrow Ghouls“. Doran und Sera zeigen nur die erste Abgabe: Sie standen in M44 am Schalter, in M78 nicht mehr. Annahmen bleiben ausgeklammert, Forschung C bleibt getrennt. Die Narrator-Karte war nicht betroffen, sie liest das Wissen bereits über `knowledgeOf`.

## 5. R2-08 · lokaler GO mit redundantem `within` – bestätigt

**Original M55.** Der Planner lieferte `{type: go, to: {scene: "the mound with its flank opened"}, within: "realm.caelreth.the_old_barrow_field_on_the_heath_east_of_glassmere"}`. Das ist genau `scene.at`. `src/v4/commands.js` lehnte jeden Szenenfokus mit `within` ab. Das Outcome lautete „A local approach needs a focus in this scene.“, obwohl der Fokus da war.

**Korrektur.** Liegt `within` in der Ahnenreihe des aktuellen Orts (der Ort selbst oder ein umgebender), wird es am Anfang von `go()` entfernt. Der Befehl läuft dann genau wie ohne `within`, einschließlich der K3-Auflösung bekannter Ziele. Ein Fokus in einem anderen Ort bleibt gesperrt, jetzt eindeutig: `CANNOT GO — a local approach stays in this scene; "…" was placed in Glassmere, where he is not. Nothing moved.` Es gibt keine neue Wortliste und keinen Umbau des Bewegungsgates. Aus der Ablehnung entsteht kein Fortschritt.

**Gegenprobe.** M55 erneut verarbeitet ergibt `LOCAL APPROACH — the mound with its flank opened`, ohne `scene.moved`. Das Ergebnis ist identisch mit `within: null` und mit `within: realm.caelreth`.

## 6. Zusatzbefund · K1.2 und dokumentiertes Lesen

Die vollständige Replayprüfung zeigte schon auf `71bfc411` (vor K4) einen offenen Datensatz, b19-warrior#354. Der Thornhollow-Clerk „glanced up at the Guild plate pinned to Alaric's chest … and copied the name down“. Der Extractor meldete `learn {o: "Alaric", how: "witnessed", from: null}`. Die K1.2-Quellenprüfung verlangte für ein Lesen einen `from`, den die Regel aber nie erfragt hatte. Damit war ein vom Auftrag ausdrücklich legitimes „dokumentiertes Lesen“ abgelehnt.

**Korrektur.**
- Nennt die Antwort selbst ein Dokument, das Alarics hält („Guild plate“, „Guild contract slip“), gilt es als Quelle.
- Die Extractor-Regel verlangt für ein Lesen jetzt `from` = das gelesene Ding.

Ohne diese Nennung bleibt dieselbe Zeile ein Leak und wird abgelehnt. Getestet ist beides an der Originalantwort. Danach entspricht b19-warrior#354 wieder seiner akzeptierten Ausgabe.

## 7. Rot/Grün

| Testdatei | Tests | .276 `d2a4ba58` | vor K4 `71bfc411` | nach K4 `8a64868e` |
|---|---:|---|---|---|
| `tests/v4/r277_first_strike.test.js` (Original M57, M71, M65) | 3 | 2 rot, Ambush-Schutzfall grün | 2 rot, Schutzfall grün | 3 grün |
| `tests/v4/r277_groups.test.js` (Original M64–M67) | 4 | 3 rot, Archivbeleg grün | 3 rot | 4 grün |
| `tests/ui/r277_moments.test.js` (Original M44/M78) | 2 | rot | rot: Karte zeigt nur die erste Begegnung | 2 grün |
| `tests/v4/r277_local_go.test.js` (Original M55) | 2 | 2 rot | 2 rot | 2 grün |
| `tests/v4/r277_names.test.js`, Nachtrag Lesen (b19-warrior#354) | 1 | rot (Leak angenommen) | rot (Lesen abgelehnt) | grün |
| `tests/v4/c667.test.js` A2 (schnellerer Alaric, nur die zwei in Reichweite) | 1 | – | – | grün |
| `tests/replay/replay.test.js`, Liste .277 | 1 | – | – | grün |

## 8. Regression und angepasste Tests

- **Volle Node-Suite:** 3867/3867 auf `15d9795e`, nach dem Testnachtrag `8a64868e` drei Tests mehr. Die konsolidierte Gesamtzählung folgt in der .277-Abnahme. Nach K3 waren es 3856.
- **Vollständige Replayprüfung:** 2235 Fälle, 1443 abweichend, alle mit exaktem Fingerprint akzeptiert, 0 offen. Neue Liste `tests/replay/accepted_r277.json` (erbt `accepted_g23_270.json`). Sie enthält 106 einzeln begründete Datensätze:

  | Gruppe | Anzahl | Art |
  |---|---:|---|
  | Spielerzüge: Eröffnung im eigenen Zug | 74 | semantisch |
  | Antworten: zugesagter NPC-Angriff wartet auf seinen Zug | 6 | semantisch |
  | Antworten: nur der Korrekturtext ohne „First Strike“ | 20 | Protokoll |
  | Antworten: nur das neue Nullfeld `"bands": null` im Echo eines abgelehnten `creature.new` | 6 | Protokoll |

  Jede Begründung nennt die Records vorher und nachher. Die Protokollfälle sind maschinell als sonst identisch geprüft.
- **First-Strike-Tests auf die neue Regel umgeschrieben:** c667 A, B, D, E, G mit langsamerem und schnellerem Alaric, patch4, patch9a 9A.1, User10 phase208, fix160 sowie action_input A09. Bei hotfix_scroll und patch71 ist Alaric per `entity.sheet_set` (AGI +30) der Schnellere, damit diese Tests weiter den Wurf am Knoten prüfen. Jede Stelle trägt einen Kommentar mit Begründung.
- **Weitere angepasste Prüfungen:**
  - Die Delta-Versionsprüfungen in fix183 und fix144 erlauben delta-1.16 mit genauer Begründung.
  - `tests/unit/hud.test.js` erwartet den neuen Zielknopf der sichtbaren Zeile.
- Kein Test wurde abgeschwächt oder ohne sachliche Begründung umgestellt.

## 9. Beobachtungspunkte und Grenzen

1. **Extractor-Regeln nicht natürlich getestet:** `bands` (R2-06) und `from` beim Lesen (K1.2). Beides ist offline mit gezielten Antworten belegt, nicht mit einem Modell.
2. **Eröffnung gegen viele schnellere Gegner** ohne First Strike. Spielgefühl und Balance sind Beobachtung für User22. Forschung E deckt die Simulation bereits ab.
3. **R2-07** zeigt bewusst nur bezeugte Abgaben. Annahmen, Beziehung und Salienz bleiben Forschung C.
4. Das Register [KAMPF-09](../../../ideenregister/REGISTER.md#kampf-09) („First Strike entfernen oder Gegner reagieren besser“, bisher nie entschieden) wird mit der .277-Dokumentation als entschieden und umgesetzt geführt.
