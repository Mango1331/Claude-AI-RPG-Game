# E6 · Angleich des schlanken Bretts an das Produkt

Stand 15.12.2026. Verbindliche Linie ist `verein/SYNTHESE.md`. Belege sind E1–E5, V1–V4, `verein/audit/*.txt`, `research/00_USER_BRIEF.md` und `00b_USER_ERGAENZUNG.md`.

So sind die Angaben zu lesen:
- Pfade ohne Präfix liegen unter `<Arbeitsordner>/`.
- Produktpfade beziehen sich auf `a295/avereth-engine/` (A0 `c7958ede`, nur gelesen).
- Abkürzungen: `G` = `src/v4/guild.js`, `L` = `src/v4/living.js`, `D` = `src/v4/domain.js`, `RT` = `src/v4/runtime.js`.
- [M] heißt gemessen (Skript oder Test, Quelle steht dabei). [S] heißt Schätzung oder Annahme.

Rahmen dieser Arbeit:
- Es gab keine Modell- und keine Netzaufrufe.
- Das Produkt und das Doku-Repo sind unverändert. `git status` ist in beiden leer, HEAD des Produkts ist `c7958ede` [M].
- `proto/kern`, `proto/brett` und `proto/abenteuer` sind unverändert [M]. Gemessen habe ich das mit `find -newer` gegen die Sicherung in `e6/vorher/`.
- Nicht angefasst habe ich auch `proto/schlank/abenteuerplatz.mjs`, `brett1b.mjs` und `statistik1b.mjs`. Ein anderer Agent baut sie parallel.
- Die APIs bleiben verträglich. `brett1b.mjs` ruft `planeBrett({…, wechsel, radius})` auf. `statistik1b.mjs` nutzt `wahlen(…, { radius })`, `versiegelt` und `bedingung.siegel`. Beide Module laden fehlerfrei [M].

## 0 · Ergebnis in Kürze

1. **ERLEGEN zählt jetzt wie das Produkt.** Gezählt wird nach Familie und Körper, im Zählgebiet (der Landschaft) außerhalb von Dungeons, ab der Fensteruntergrenze. Es zählt nur ein eigenes Kampfende nach der Annahme. Jedes Ende zählt für höchstens einen Vertrag (Zuteilung wie G:428-465). Die vier verlangten Tests sind grün (§2).
2. **Robustheit [M]:** Die Simulation lief über 3 Hallenpaare × 20 Saaten × 30 Tage. Sie enthielt falsches oder fehlendes `pop`, Nachbarteilgebiete, verspätete Erneuerung, bis zu 3 aktive Verträge und zwei Hallen.
   - Der neue Kern hat **0 falsche und 0 nicht erkannte Erfüllungen** bei 947 wahren Erfüllungen.
   - Der alte Kern (exaktes `pop`) hat auf demselben Log **41 falsche und 500 nicht erkannte Erfüllungen** (52,8 %) (§8).
3. **Startregel:** Fenster ≤ 4, dann der schwächste Körper (HP, dann ATK), dann der nächste Ring.
   - Neue Starts: river slime in 3 Hallen, slate crow in 2 Hallen, honey fox in 1 Halle.
   - Der grain-imp-Start in Blackgate (SYNTHESE §5 Nr. 8) entfällt (§4).
4. **Kampfprobe mit Produktkampfcode [M]:** 500 Saaten × 6 L1-Bauten je Zeile.
   - Gegen ein einzelnes Tier gewinnt der Spielercharakter 100 % gegen jeden Startkörper.
   - Gegen eine Gruppe nach huntGroupSize stirbt er beim river slime in 17–19 % der Kämpfe, bei slate crow in 1–3,5 % und bei honey fox in 0–1,2 %.
   - Die Körperregel allein schützt also nicht vor Gruppen (§5).
5. **Ringe R3/R4** sind jetzt Daten: 184 statt 115 Teilgebiete [M]. Bretter mit Rang E bei R≤2 / R≤3 / R≤4 im Mittel:
   - 2 Hallen unter 0,1 Aushängen bei R≤2;
   - bei R≤3 alle Hallen ≥ 3,36 außer Alderwatch (1,44);
   - bei R≤4 alle Hallen ≥ 4,4 (§6).
   - Es gibt keine neue Planerregel. Der Standard bleibt R≤2.
6. **Angebotswechsel als Schalter.** Standard ist „Tagesbrett wie Produkt“, daneben „rollierend“.
   - Mit dem Tagesbrett gibt es 5,00 neue Aushänge je Tag statt 1,81–1,87.
   - Eine Art kehrt dann binnen 7 Tagen in 73–83 % der Fälle zurück statt in 37–48 %.
   - Beide Varianten haben 0 Verstöße [M] (§7).
7. **Familiendubletten am F-Brett [M]:**
   - gleiche Familie 6–44 %;
   - gleiche Familie *und* gleiche Landschaft nur 0–6 %;
   - gleiche Art 0 % (Bindung je Art bleibt Anzeigeregel).
   - Bei E mit R≥3 liegen in Alderwatch und Crownheart 100 % der Bretter mit zwei Greifenarten derselben Landschaft. Dort ist die Zuteilung nötig (§3).
8. **Siegel:** Old Crown 2 trägt „Erst Old Crown Catacombs, Ebene 1“ auf der Karte. Der Aushang hängt nur, wenn Ebene 1 in derselben Instanz geräumt ist (L:846-858, :1028). Folge [M]: Das E-Brett in Alderwatch und Crownheart bei R≤2 fällt von 0,36/0,35 auf 0,01/0,00 Aushänge (§9).
9. **Tests und Seite [M]:**
   - Volle Suite: 789 Tests, 757 bestanden, 0 fehlgeschlagen, 32 todo. Vorher waren es 779 / 747 / 0 / 32.
   - Playwright: 0 Konsolenfehler, 0 Netzanfragen, 101 durchgeklickte Zustände (§10).

## 1 · Selbst ausgeführt

| Befehl (in `proto/`, außer `e6/…`) | Ergebnis | Ausgabe |
|---|---|---|
| `node tools/welt295.mjs` (MAX_RING 4) | 6 Hallen, 184 Teilgebiete, 368 Populationen, 16 Etagen | `data/welt295.json` |
| `node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs` | 789 / 757 pass / 0 fail / 32 todo, 8,5 s | `e6/suite.txt` |
| `node schlank/statistik.mjs 20 F` und `20 E` | je 3.600 Bretter, 0 Verstöße | `e6/final_stat_F.txt`, `e6/final_stat_E.txt` |
| `node schlank/statistik.mjs 20 F rollierend`, `20 E rollierend`, `20 E - 3`, `20 E - 4` | je 0 Verstöße | `e6/nachher_stat_*.txt` |
| Vorher-Stand (Sicherung) | F und E, Rollierend mit exaktem `pop` | `e6/vorher_stat_F.txt`, `e6/vorher_stat_E.txt` |
| `node e6/kampfprobe.mjs` | 3.000 Kämpfe je Zeile, 24 Zeilen | `e6/kampfprobe.txt`, `.json` |
| `node e6/robust.mjs 20` | 42,9 s | `e6/robust20.txt`, `e6/robust.json` |
| `node tools/baue_schlank_html.mjs` | 230.810 Bytes (vorher 163.235) | `proto/Schlankes-Brett.html` |
| `node e6/pw_check.cjs …` (Playwright, Chromium) | 0 Fehler, 0 Anfragen | `verein/schlank.png` (Faktor 2) |
| `node e6/familien_probe.mjs` | 66 Arten, 39 Familien (Kopfwort + Körper) | Konsole |

## 2 · ERLEGEN zählt wie das Produkt (Auftrag 1)

### 2.1 Zählschlüssel

Ein „Ende“ ist ein Tier, dessen Kampf endet: tot oder geflohen. Ein Ende zählt nur, wenn alle Zeilen der Tabelle zutreffen. Die Prüfung steht rein und ohne Zustand in `zaehltNicht` (`schlank/kern.mjs:100-113`).

| Bedingung im Produkt | Produktquelle | Prototyp (Grund, wenn nein) |
|---|---|---|
| gleiche Familie: Kopfwort der Art, bei bekanntem Körper auch gleicher Körper | `sameFamily` D:877-880, `familyOf` D:785-796 | `andere_familie` |
| kein echter Dungeon | `huntRegion` G:351-353, inRegion | `im_dungeon` |
| Fundort im Zählgebiet (erster Vorfahr mit `umland_of`, sonst das Gebiet) | G:351-353 | Landschaft des Teilgebiets: `nicht_in_landschaft` [S, §12] |
| erwachsen (oder das Alter des Vertrags) | G:385-386 | `alter` |
| Level ist eine ganze Zahl ≥ Fensteruntergrenze des Vertrags | G:387-389 | `unter_fenster` |
| Engine-Kampfende, kein Fund | G:375-379 | `kein_kampfende` (`kampf: false`) |
| Kampf der eigenen Partei | G:380 | `nicht_sein_kampf` |
| getötet, nicht geflohen (count_rule `killed`) | G:2222 | `nicht_getoetet` |
| nach der Annahme | `sinceTaken` G:370, :396 | nur Verträge mit Status `aktiv` |
| erzählte Behauptung | (Engine-Ereignisse allein) | `erzaehlt`, vor allem anderen (kern.mjs:29) |

Die Zählung bleibt bewusst großzügig wie im Produkt. Sie wird nicht auf die genaue Population verengt.

### 2.2 Zuteilung bei mehreren Verträgen

Es gilt dieselbe Reihenfolge wie in `huntAllocation` (G:428-465).
- Die Enden werden in Log-Reihenfolge verteilt (kern.mjs:49-57).
- Jedes Ende geht an genau einen passenden, offenen Vertrag. Die Rangfolge ist:
  1. Vertrag mit offener Anzahl,
  2. eigenes Jagdgebiet (`gebiet` gleich),
  3. gleiche Art,
  4. früher angenommen,
  5. id.
- Ein Ende, das nur noch volle Verträge treffen würde, bekommt einen Vertrag (`fuer`), zählt dort aber nicht. Es zählt nirgends doppelt.

### 2.3 Karte und Bedingungstext

Die Karte nennt Landschaft und Fundort. Beispiel aus dem Standardbrett Ashbridge, Tag 1, Saat 7 [M, Screenshot]:

> 1 × river slime oder Artverwandte (husk slime) ab Stufe 1, irgendwo in Ashbridge March außerhalb von Dungeons (gesichtet bei Miller’s Run). Es zählt jedes Tier, das er nach der Annahme im Kampf selbst tötet; Geflohene, fremde Beute und Funde zählen nicht, kein Tier zählt für zwei Verträge.

Der Erzähler bekommt eine kurze Regel (`stimme.mjs` BEDINGUNG.ERLEGEN). Die Zeile lautet „… in Ashbridge March, sighted at Miller’s Run“.

Weitere Änderungen am Datenmodell:
- `bedingung.pop` ist entfallen.
- Die Wahl des Planers steht jetzt in `v.wahl` (`{art, population, anzahl}`).
- `bedingung` trägt `familie, koerper, art, landschaft, gebiet, ab, alter, von, wie, anzahl, text`.

### 2.4 Verlangte Tests [M]

| verlangt | Test | Ergebnis |
|---|---|---|
| Nachbarteilgebiet zählt | `kern.test.mjs:47` „Nachbarteilgebiet und Namensvariante …“: 4 Enden in 02a–02d bzw. der Landschaft selbst zählen 4/4; Gegenprobe mit exaktem `pop` 1 | grün |
| fremde Familie zählt nicht | `kern.test.mjs:28` „Falsche Erfüllung …“, erweitert um fremde Familie, andere Landschaft, unter Fenster, jung, Fund, Dungeon-Etage, anderer Körper | grün |
| erzähltes Ende zählt nie | `kern.test.mjs:79`: 4 erzählte Enden mit allen Feldern in 4 Teilgebieten → 0 gezählt, 4 × `erzaehlt` | grün |
| Allokation zwei Verträge derselben Familie | `kern.test.mjs:60`: river slime (2) und husk slime (1). Eigenes Gebiet geht an R, obwohl H zuerst angenommen ist; das Nachbarteilgebiet geht an R; ist R voll, geht das Ende an H. 4 Enden zugeteilt, 3 gezählt, 2 Zahlungen | grün |

## 3 · Bindung je Art und Familiendubletten (Auftrag 2)

Die Bindung je Art bleibt eine Anzeigeregel (SYNTHESE §5 Nr. 3). Eine Art hängt nie zweimal und läuft nie zweimal, auch nicht über Hallen hinweg. Die Zählung folgt dem Produkt (§2).

Nach Produktzählung fallen mehrere Arten unter eine Familie [M, `e6/familien_probe.mjs`, R≤4]: 66 Arten bilden 39 Familien.
- Mehrartige Familien sind zum Beispiel:
  - slime (river, reed, resin, husk),
  - wolf (6 Arten),
  - spirit (5),
  - serpent (8),
  - griffin (crown, ice, ridge),
  - dazu otter, fox, lynx, boar und wisp.
- Ein Brett kann also zwei Jagden zeigen, deren Enden sich gegenseitig zählen könnten.

| Halle, F, Tagesbrett, R≤2 | gleiche Art am Brett | gleiche Familie am Brett | gleiche Familie und Landschaft |
|---|---|---|---|
| Alderwatch | 0 % | 16 % | 1 % |
| Glassmere | 0 % | 6 % | 2 % |
| Ashbridge | 0 % | 42 % | 2 % |
| Crownheart | 0 % | 25 % | 0 % |
| Asterhall | 0 % | 20 % | 3 % |
| Blackgate | 0 % | 44 % | 6 % |

Quelle: `e6/final_stat_F.txt` [M]. Rollierend ergibt 6–41 % und 0–3 % (`e6/nachher_stat_F_rollierend.txt`).

- Nur die letzte Spalte kann zu einem Zuteilungsfall führen. Familiengleiche Jagden in verschiedenen Landschaften zählen sich nie gegenseitig.
- Bei Rang E mit R≥3 liegt der Wert in Alderwatch und Crownheart bei **100 %**. Es gibt dort 6 E-Arten. Drei davon sind Greifen (crown, ice, ridge griffin) in derselben Landschaft. Jedes 5er-Brett enthält mindestens zwei davon (`e6/nachher_stat_E_R3.txt`, `_R4.txt`).
- In der Robustheitssimulation hatten 5 von 1.800 Spieltagen zwei aktive Jagden derselben Familie und Landschaft (`e6/robust20.txt`).
- Folge: Die Zuteilung (§2.2) ist nötig. Die Bindung je Art ersetzt sie nicht. Das bestätigt E5 §5 Zeile 2.

## 4 · Startregel (Auftrag 3)

Die Regel (`schlank/brett.mjs:43-50`, R1) gilt nur für das erste Brett der Kampagne:
- unter den ERLEGEN-Wahlen mit Fensterobergrenze ≤ 4
- der kleinste Schlüssel aus HP des Körpers, dann ATK, dann Ring;
- bei Gleichstand entscheidet der Hash aus Saat, Halle und Tag;
- Anzahl 1.

| Halle | vorher (nächster Ring zuerst) | nachher (Saat 1) | Körper HP/ATK | Gruppe | Ring |
|---|---|---|---|---|---|
| Alderwatch | river slime, Bell Vale, R0 | river slime, Bell Vale (Alder Vale) | slime 36/8 | 1–4 | R0 |
| Glassmere | river slime, Spill Meadows, R2 | slate crow, Broken Leaves (Slatefold) | raptor 18/7 | 1–4 | R2 |
| Ashbridge | river slime, Miller’s Run, R0 | river slime, Miller’s Run (Ashbridge March) | slime 36/8 | 1–4 | R0 |
| Crownheart | river slime, Petitioner’s Bank, R0 | honey fox, Clovermeet (Honeyfields) | feline 30/10 | 1–2 | R2 |
| Asterhall | husk slime, Silver Balance, R1 | slate crow, Writer’s Bank (Slatefold) | raptor 18/7 | 1–4 | R2 |
| Blackgate | grain imp, The Long Musters, R0 | river slime, Spearwater (Gate Vale) | slime 36/8 | 1–4 | R1 |

Quelle: `e6/vorher_stat_F.txt`, `e6/final_stat_F.txt` [M]. Test: `brett.test.mjs:30`.

Beobachtungen [M]:
- Weil der Körper vor dem Ring kommt, liegt der Start in 3 von 6 Hallen jetzt in Ring 2 (ein bis zwei Halte entfernt).
- Blackgate startet nicht mehr mit grain imp (Anker goblin, SYNTHESE §5 Nr. 8).

## 5 · Offline-Kampfprobe (Auftrag 4)

**Methode.** Der Produktkampf ließ sich laden. Ich musste nicht aus Formeln rechnen.
- Geladen wurden `tools/sim/combat.mjs` (load, character, setup, choose, simulate) und `src/combat.js` (initEncounter, runCombat, terminal :2015), nur lesend.
- Den Aufbau der Begegnung hat `e6/kampfprobe.mjs` als eigene Kopie. Sie setzt Level je Mitglied gleichverteilt im Fenster und die Gruppengröße nach huntGroupSize (quarry.js:108-114). 10 % der Tiere sind „strong“.
- Spielercharakter: 6 L1-Bauten aus `baseline.json`, nämlich Krieger, Magier und Schurke mit je 2 Ausrichtungen. Der L1-Krieger hat 85 HP und ATK 10.
- Abstände MEDIUM und ENGAGED. Zwei Modi: ein einzelnes Tier, oder eine Gruppe.
- 500 Saaten je Bau, also 3.000 Kämpfe je Zeile. Niederlage heißt `pc_dead`.

Gruppengröße bei [1,4] [M]: P(1) = 0,50, P(2) = 0,21, P(3) = 0,16, P(4) = 0,13.

| Startkörper | einzeln Sieg | Gruppe MEDIUM: Tod | Gruppe ENGAGED: Tod | Tod je Bau (Gruppe, MEDIUM) |
|---|---|---|---|---|
| river slime (slime 36/8, L1–3, 1–4) – neu: Alderwatch, Ashbridge, Blackgate | 100 % | 18,7 % | 17,2 % | Krieger 14 % / 0 %, Magier 23 % / 14 %, Schurke 37 % / 24 % |
| slate crow (raptor 18/7, L1–3, 1–4) – neu: Glassmere, Asterhall | 100 % | 1,0 % | 3,5 % | nur Schurke-0 6 % |
| honey fox (feline 30/10, L1–3, 1–2) – neu: Crownheart | 100 % | 0,0 % | 1,2 % | 0 % |
| husk slime (slime 36/8, L1–1, 1–3) – alt: Asterhall | 100 % | 0,8 % | 0,1 % | nur Schurke-0 5 % |
| grain imp (goblin 45/11, L1–3, 1–4) – alt: Blackgate | 100 % (ENGAGED 99,9 %) | 31,1 % | 33,7 % | 0–48 % |

Quelle: `e6/kampfprobe.txt` [M].

Bewertung:
- Die Startregel macht zwei Hallen sicherer: Blackgate von 31–34 % auf 17–19 % Tod in der Gruppe, Glassmere von 17–19 % auf 1–3,5 %.
- Asterhall wird etwas unsicherer: von 0,1–0,8 % auf 1–3,5 %.
- River slime bleibt in drei Hallen bei 17–19 %. Der Grund ist die Gruppe (bis 4 Tiere, Level bis 3), nicht der Körper.
- Ein feinerer Schlüssel (HP, ATK, Fensterobergrenze, größte Gruppe, Ring) würde in Ashbridge und Blackgate husk slime wählen (L1–1, Gruppe 1–3, 0,1–0,8 % Tod) [M, Auswertung von `wahlen`]. Der Code folgt dem Auftrag. Das ist eine offene Entscheidung (§12).

Einschränkungen:
- Die Strategie der Produkt-Simulation wählt bei MEDIUM manchmal einen Schritt, den die Engine ablehnt („Already ENGAGED“). `simulate` bricht dann ab.
- Die Probe wählt nach einer Ablehnung neu, ohne Würfel zu verbrauchen. Das betraf 1.500 von 3.000 Kämpfen bei raptor und feline und 1.120 beim goblin.
- Ohne das Neuwählen stünde dort „Remis 50 %“.

## 6 · Ringe R3/R4 und Radius (Auftrag 5)

`tools/welt295.mjs` baut R3 und R4 aus denselben Quellen wie R2:
- Ausgangspunkt ist jeder Halt, der in einer Landschaft des Rings k liegt.
- Über jede Straße dieser Platte führt der Weg zu den Landschaften ihrer anderen Halte.
- Der Eintrag trägt `via`, `bis`, `halte` und `ueber`.

Der Radius ist ein Datenparameter (`welt.regeln.radius = {F: 2, E: 2}`). `wahlen()` liest ihn, `planeBrett({radius})` überschreibt ihn. Es gibt keine neue Planerregel.

| Halle | Teilgebiete R0/R1/R2/R3/R4 vorher | nachher |
|---|---|---|
| Alderwatch | 1/3/14/–/– | 1/3/14/27/26 |
| Glassmere | 1/3/25/–/– | 1/3/25/24/9 |
| Ashbridge | 1/3/25/–/– | 1/3/25/22/0 |
| Crownheart | 1/3/36/–/– | 1/3/36/31/0 |
| Asterhall | 1/3/29/–/– | 1/3/29/29/0 |
| Blackgate | 1/2/14/–/– | 1/2/14/29/5 |

Gesamt 115 → 184 Teilgebiete, 230 → 368 Populationen [M].

E-Angebot und E-Brett (Tagesbrett, 20 Saaten × 30 Tage) [M]:

| Halle | E-Wahlen R≤2 / R≤3 / R≤4 (Arten, Etagen) | Ø Aushänge R≤2 | R≤3 | R≤4 | mit Räumung R≤2 / R≤3 / R≤4 |
|---|---|---|---|---|---|
| Alderwatch | 0+1 / 2+1 / 6+1 | 0,01 | 1,44 | 5,00 | 1 % / 1 % / 1 % |
| Glassmere | 3+0 / 3+1 / 4+1 | 2,41 | 3,36 | 4,36 | 0 % / 77 % / 81 % |
| Ashbridge | 2+2 / 5+2 / 5+2 | 3,24 | 4,99 | 4,99 | 96 % / 97 % / 97 % |
| Crownheart | 0+1 / 6+1 / 6+1 | 0,00 | 5,00 | 5,00 | 0 % / 0 % / 0 % |
| Asterhall | 2+1 / 4+1 / 4+1 | 2,34 | 4,36 | 4,36 | 70 % / 81 % / 81 % |
| Blackgate | 1+1 / 5+2 / 5+2 | 1,30 | 4,99 | 4,99 | 63 % / 97 % / 97 % |

Quellen: `e6/final_stat_E.txt`, `e6/nachher_stat_E_R3.txt`, `_R4.txt`, Wahlen aus `wahlen()`. Alle Läufe haben 0 Verstöße.

- Die einzige Etage für Alderwatch und Crownheart ist Old Crown 2 hinter dem Siegel (§9). Deshalb liegt die Räumungsquote dort bei 0–1 %.
- planeBrett braucht bei E im Mittel 0,20 ms (R≤2), 0,55 ms (R≤3) und 0,66 ms (R≤4) [M].

## 7 · Angebotswechsel: Tagesbrett gegen rollierend (Auftrag 6)

Der Schalter heißt `welt.regeln.wechsel`. Standard ist `tagesbrett`.
- **Tagesbrett** ist die Nullvariante wie im Produkt: jeden Tag ein neues Brett, Aushänge früherer Tage fallen weg. Quellen sind G:2243 postBoard, RT:848-857 boardNeed („a new day's board is a new board“) und D:920 listedToday.
- **Rollierend** heißt: Ein Aushang hängt einen Takt (`takt_tage`, F 3 Tage). Räumen und Stellen hängen höchstens bis zur Erneuerung.
- Der Schalter ist in `planeBrett`, `statistik.mjs` (3. Argument) und auf der Seite verfügbar.
- Das Produktbrett prüft keine Siegel. Der Prototyp prüft sie in beiden Varianten (§9).

| F, 6 Hallen × 20 Saaten × 30 Tage | vorher (rollierend, exaktes `pop`) | nachher Tagesbrett | nachher rollierend |
|---|---|---|---|
| Ø Aushänge je Brett | 5,00 | 5,00 | 5,00 |
| neue Aushänge je Tag | 1,81–1,87 | 5,00 | 1,81–1,87 |
| Zusammensetzung 1R+4J / 5J / 1R+3J+1S | 74 / 17 / – % (E5) | 75 / 17 / 7 % | 75 / 17 / 7 % |
| Brett mit Räumung | 98–100 % (Asterhall 0 %) | 98–100 % (Asterhall 0 %) | 98–100 % (Asterhall 0 %) |
| Wiederholung Art ≤ 7 Tage | 37–48 % | 73–83 % | 37–48 % |
| Wiederholung Population ≤ 7 Tage | 12–31 % | 38–61 % | 12–31 % |
| Arten gesehen / verfügbar | 17/19 … 21/26 | 18/19 … 24/26 | 17/19 … 21/26 |
| gleiche Art am Brett | 0 % | 0 % | 0 % |
| Verstöße (Orakel) | 0 | 0 | 0 |
| planeBrett Ø / p95 | 0,062 / 0,115 ms | 0,338 / 0,514 ms | 0,222 / 0,376 ms |

Quellen: `e6/vorher_stat_F.txt`, `e6/final_stat_F.txt`, `e6/nachher_stat_F_rollierend.txt` [M].

Bei E unterscheidet sich vor allem die Räumungsquote. Ashbridge hat mit Tagesbrett 96 %, rollierend 86 %. Grund: Das Tagesbrett kann die Räumung jeden Tag neu aushängen (`e6/nachher_stat_E_rollierend.txt`).

Einordnung:
- Das Tagesbrett zeigt mehr verschiedene Arten (bis 24/26). Es zeigt aber auch fast jede Art binnen einer Woche erneut.
- Rollierend wiederholt halb so oft, zeigt aber nur gut ein Drittel neue Aushänge je Tag.
- Welche Variante sich besser anfühlt, entscheidet ein Spieltest (SYNTHESE §5 Nr. 2).
- planeBrett wurde etwa 5-mal langsamer, bleibt aber unter 1 ms im p95. Grund ist die Familien- und Landschaftsprüfung beim Zählen und Anzeigen.

## 8 · Robustheitssimulation (Auftrag 7, E5 §5 Zeile 1)

**Aufbau** (`e6/robust.mjs`):
- 3 Hallenpaare (Ashbridge+Blackgate, Alderwatch+Crownheart, Glassmere+Asterhall) × 20 Saaten × 30 Tage. Beide Bretter hängen jeden Tag (Tagesbrett).
- Der Spieler hält bis zu 3 aktive Verträge aus beiden Hallen. Er versucht jeden Tag eine Abgabe, auch verfrüht. Mit 3 % gibt er einen Vertrag auf.
- Erneuerungen kommen mit Wahrscheinlichkeit 0,5 um 1–3 Tage verspätet. Kompanien räumen und beachten das Siegel.
- Jedes simulierte Ende trägt seine wahren Felder (`wahr`). Das Kill-Ereignis an den Kern verfälscht sie wie folgt:
  - `pop` fehlt (20 %);
  - `pop` ist falsch, also zufällig aus dem Atlas (20 %);
  - Kurzform nur mit `pop` und Level (10 %, nur wo verlustfrei).
- Die Verteilung der Enden:
  - 45 % eigene Population;
  - 30 % dieselbe Familie in der Landschaft, also Nachbarteilgebiet oder Artverwandte;
  - 10 % irgendein Tier der Landschaft;
  - 15 % dieselbe Familie anderswo.
- Zusätzlich:
  - 10 % liegen eine Stufe unter dem Fenster;
  - 5 % sind jung;
  - 5 % sind ein Fund;
  - 4 % sind im Dungeon;
  - 15 % fliehen;
  - 10 % fallen durch andere.
- Jeden Tag kommt eine erzählte Tötung dazu.
- **Wahrheit:** Ein unabhängiges Orakel wendet die Produktregel und die Zuteilung auf die *wahren* Felder an. Es teilt keinen Code mit dem Kern.
- Bewertet wird je Vertrag die erste wahre Abgabe und jede bezahlte Abgabe, deren Wahrheit nein ist.
- Der alte Kern (`e6/vorher/schlank/kern.mjs`, exaktes `pop`) läuft auf demselben Log.

| Kern | wahr erfüllte Verträge | falsche Erfüllungen (gezahlt, Wahrheit nein) | nicht erkannte Erfüllungen (Wahrheit ja, nicht gezahlt) | ERLEGEN wahr/falsch/nicht erkannt | RAEUMEN | STELLEN |
|---|---|---|---|---|---|---|
| neu | 947 | **0** | **0 (0,0 %)** | 808 / 0 / 0 | 129 / 0 / 0 | 10 / 0 / 0 |
| alt | 947 | 41 | 500 (52,8 %) | 808 / 41 / 500 | 129 / 0 / 0 | 10 / 0 / 0 |

Weitere Werte [M, `e6/robust20.txt`]:
- An 1.123 von 1.800 Tagen waren ≥ 2 Verträge aktiv. An 5 Tagen liefen zwei Jagden derselben Familie und Landschaft.
- Es gab 18.000 Aushänge.
- 7.714-mal war eine Art, die eine Halle hätte anbieten können, an diesem Tag von der anderen Halle gebunden (gezählt je Halle, Tag und Art).
- Es gab 0 Anzeigeverstöße: kein Aushang abgelaufen, versiegelt oder geräumt angezeigt.

Lesart:
- Der alte Kern übersieht gut die Hälfte der echten Erfüllungen. Das ist die Fehlerklasse der Naturtest-Blocker NAT-01/02 (E5 §0 Nr. 3).
- Seine 41 falschen Erfüllungen haben eine einfache Ursache: Er prüft nur `pop` und den Täter, nicht Alter, Stufe, Kampfende oder Dungeon (`e6/vorher/schlank/kern.mjs:47`).
- **Ein Befund aus dem Vorlauf**, 4 Saaten: Der neue Kern hatte zunächst 2 falsche Erfüllungen. Die Simulation schickte damals 10 % der Enden in einer Kurzform `{pop}` ohne Level, Alter und Kampfende. Der Kern ergänzte dann Fensteruntergrenze, „erwachsen“ und „Kampf“. Ein in Wahrheit junges, zu schwaches oder gefundenes Tier sah so wie ein zählendes aus.
- Seit die Kurzform nur noch verlustfrei gesendet wird, ist der Wert 0 [M]. Die Ursache ist damit eingegrenzt, aber nicht Fall für Fall nachverfolgt.
- Die Lehre: Der Kern vertraut den Feldern des Engine-Ereignisses. Ein Kill-Ereignis muss Level, Alter und Kampfende tragen (§12).

## 9 · Bedingungstext und Siegel (Auftrag 8)

**Text ohne Codeverweise.** `bedingung.text` ist reiner Spielertext. Die Quellen stehen jetzt in Kommentaren.

Der Test `auftrag.test.mjs:72` prüft alle Wahlen aller Hallen für F und E bei R≤4, das sind 784 Aufträge (736 ERLEGEN, 24 RAEUMEN, 24 STELLEN) [M].
- Er sucht nach Dateinamen, `:Zeile`, Funktionsaufrufen, `guild`, `living` und `rules.` und findet nichts.
- Jeder ERLEGEN-Text nennt seine Landschaft.

**Siegel Old Crown 2.** In den Daten gibt es genau ein Siegel: Old Crown Catacombs Ebene 1 (Rang F) über Ebene 2 (Rang E).
- Produkt: Ebene n ist nur erreichbar, wenn Ebene n−1 in diesem Lauf geräumt ist (`sealRefusal` L:846-858). Kompanien gehen nur über ein gebrochenes Siegel nach unten (L:1028).
- `siegelVon()` (`auftrag.mjs:33-36`) setzt `bedingung.siegel`. Die Karte endet mit: „Erst Old Crown Catacombs, Ebene 1: Der Weg nach unten ist versiegelt, bis diese Ebene in derselben Instanz geräumt ist (nach jeder Erneuerung neu).“ Ebene 1 trägt keinen solchen Satz (Test `auftrag.test.mjs:85`).
- Der Kern lehnt `platz` auf einer versiegelten Etage ab (`versiegelt`, kern.mjs:64). `machbar` gibt `versiegelt` zurück (kern.mjs:137). Ein Aushang hinter dem Siegel hängt also nur, wenn er erreichbar ist.
- Ein schon angenommener Vertrag bleibt nach einer Erneuerung bestehen. Die Ansicht zeigt dann „versiegelt: erst Old Crown Catacombs, Ebene 1“ (Test `kern.test.mjs:279`, `brett.test.mjs:140`).

Folge für das E-Brett bei R≤2 [M]:

| Halle | vorher (ohne Siegel) | nachher |
|---|---|---|
| Alderwatch | 0,36 Aushänge, 37 % mit Räumung | 0,01, 1 % |
| Crownheart | 0,35 Aushänge, 35 % mit Räumung | 0,00, 0 % |

Quelle: `e6/vorher_stat_E.txt`, `e6/final_stat_E.txt`. Kompanien räumen Ebene 1 selten innerhalb einer Instanz von 3 Tagen.

## 10 · Seite neu gebaut und geprüft (Auftrag 9)

Änderungen in `tools/baue_schlank_html.mjs`:
- Die Wahl kommt aus `v.wahl`.
- Neue Zeilen „Zählgebiet“, „Zählschlüssel“ und „Siegel“ mit Produktquellen.
- Die Quelle der Dauer richtet sich nach dem Schalter.
- Neue Auswahlen „Rang“ (F/E) und „Wechsel“ (Tagesbrett wie Produkt / rollierend).
- Die Karte zeigt „hängt heute“ bzw. „hängt bis Tag n“ und bei Siegel „versiegelt: erst …“.

Playwright-Prüfung (`e6/pw_check.cjs`, Chromium, `file://`) [M]:
- 0 Konsolenfehler, 0 Seitenfehler, 0 Netzanfragen außer `file://`.
- Durchgeklickt wurden 101 Zustände: 5 Reiter, dann Rang E/F × Wechsel × 6 Hallen × Tage 1, 2, 15, 30, mit Klick auf jede Karte.
- Das Standardbrett Ashbridge, Tag 1, Saat 7 ist unverändert: dieselben 5 Ziele wie die handgeschriebene K-Antwort.
- Screenshot `verein/schlank.png` (1440 × 1000, deviceScaleFactor 2, ganze Seite).

## 11 · Tests und Statistik vorher/nachher (Auftrag 10)

| Größe | vorher | nachher | Quelle |
|---|---|---|---|
| volle Suite | 779 / 747 pass / 0 fail / 32 todo | 789 / 757 pass / 0 fail / 32 todo | `e6/suite.txt` [M] |
| Tests in `schlank/auftrag`, `kern`, `brett`, `stimme` | 44 | 54 | `grep -c` je Testdatei; die volle Suite enthält auch `abenteuerplatz.test.mjs` (13, anderer Agent) |
| neue oder geänderte Tests | – | 10 neu, 4 angepasst (kern 4 neu, auftrag 3, brett 3; Start-, Rollierend-, „Nie Gebundenes“-, stimme-Test angepasst) | Testdateien |
| F: Verstöße (Tagesbrett, 3.600 Bretter) | 0 | 0 | `e6/final_stat_F.txt` [M] |
| E: Verstöße | 0 | 0 | `e6/final_stat_E.txt` [M] |
| Zahlungen F je Halle (20 Saaten) | 116–130 | 114–127 | dto. |
| Orakel prüft zusätzlich | – | `erfuellung_nicht_erkannt` (Produktzählung als eigenes Orakel `orakelJagd`) | `statistik.mjs:119-140` |
| Kills in `statistik.mjs` | immer exakte Population | 60 % eigene Population, sonst Familie in der Landschaft | `statistik.mjs:88` |

## 12 · Was offen bleibt

| Nr. | Punkt | Stand | Entscheidung oder nächster Schritt |
|---|---|---|---|
| 1 | Startregel gegen Gruppen | river slime: 17–19 % Tod in der Gruppe [M] | Schlüssel um Fensterobergrenze und größte Gruppe erweitern (husk slime in Ashbridge und Blackgate, 0,1–0,8 %), oder den ersten Kampf auf 1 Tier begrenzen. Nutzerentscheidung. |
| 2 | Zählgebiet = Landschaft | Annahme [S]. Im Produkt hängt `huntRegion` an `umland_of` nach der L1-Materialisierung. Der Prototyp setzt dafür die Atlas-Landschaft. | Gegen einen materialisierten Produktzustand prüfen (Umland je Habitat). |
| 3 | Kill-Ereignis muss vollständig sein | Kurzform `{pop}` ergänzt optimistisch (§8) | Im Kern Level, Alter und Kampfende verlangen, sonst `unvollständig` ablehnen. Kurzform nur in Tests. |
| 4 | Radius für E | R≤2: zwei Hallen ≈ 0; R≤3: Alderwatch 1,44, Glassmere 3,36; R≤4: alle ≥ 4,36 [M] | SYNTHESE §5 Nr. 4: Datenwert wählen (Vorschlag E = 4, F = 2). |
| 5 | Greifen-Dubletten | E bei R≥3: 100 % gleiche Familie und Landschaft in Alderwatch und Crownheart [M] | Zuteilung trägt es. Wenn es auf der Karte verwirrt, Bindung je Familie und Landschaft als Anzeigeregel erwägen. |
| 6 | Siegel streng | Alderwatch und Crownheart haben bei E R≤2 fast kein Brett [M] | So ist es im Produkt richtig. Mit Nr. 4 entschärft. |
| 7 | Tagesbrett oder rollierend | Wiederholung 73–83 % gegen 37–48 % [M] | Spieltest (SYNTHESE §5 Nr. 2). |
| 8 | Laufzeit planeBrett | 0,06 → 0,34 ms Ø (F), p95 0,51 ms [M] | Unkritisch. Bei Bedarf Familienindex je Landschaft vorberechnen. |
| 9 | Kampfprobe | eigene Setup-Kopie. Neuwahl nach abgelehnter Aktion (1.120–1.500 von 3.000 Kämpfen). Nur L1-Bauten aus `baseline.json`. | Probe mit der Produkt-Begegnungsfabrik wiederholen, sobald sie ohne Laufzeitzustand nutzbar ist. |
| 10 | Produkttests | nicht ausgeführt (Auftrag: nur lesen) | – |
| 11 | Zuteilungsorakel | Das Robustheitsorakel nutzt dieselbe Zuteilungsreihenfolge wie der Kern (beide aus G:428-465). Unabhängig sind Code und Felder, nicht die Regel. | Gegenprobe mit Produktcode `huntAllocation` auf einem echten Zustand. |
| 12 | Hallenübergreifende Bindung | 7.714 Fälle einer von der Nachbarhalle gebundenen Art [M] | Ob die Bindung je Art über Hallen gelten soll, ist eine Anzeigefrage (SYNTHESE §5 Nr. 3). |

## Dateien

Geändert (erlaubt):
- `proto/schlank/auftrag.mjs`, `kern.mjs`, `brett.mjs`, `stimme.mjs`, `statistik.mjs`
- `proto/schlank/auftrag.test.mjs`, `kern.test.mjs`, `brett.test.mjs`, `stimme.test.mjs`
- `proto/tools/welt295.mjs`, `proto/data/welt295.json`, `proto/tools/baue_schlank_html.mjs`, `proto/Schlankes-Brett.html`

Neu:
- `verein/E6_ANGLEICH.md`, `verein/schlank.png`
- `e6/kampfprobe.mjs`, `e6/robust.mjs`, `e6/familien_probe.mjs`, `e6/pw_check.cjs`
- Ausgaben: `e6/*.txt`, `e6/*.json`
- Sicherung des Vorher-Stands: `e6/vorher/`
