# E10 · Nachmessung: Radius je Rang und Abhängigkeit von RECOVER

Stand 15.12.2026. Grundlage: schlanker Prototyp `proto/schlank/` (E1, E6, E7), Daten `proto/data/welt295.json` (welt295 `c7958ede`), Atlas aus Produkt .295 (A0 `c7958ede`, nur gelesen). Bindende Linie ist `verein/SYNTHESE.md`.

So sind die Angaben zu lesen:
- Pfade ohne Präfix liegen unter `<Arbeitsordner>/`.
- **[M]** gemessen (Befehl steht dabei), **[Q]** gegen Quelle gelesen, **[S]** Schätzung, **[A]** Annahme des Prototyps.

Rahmen dieser Arbeit:
- Es gab keine Modell- und keine Netzaufrufe.
- Geändert ist nur `proto/schlank/statistik1b.mjs`. Neu ist `proto/schlank/statistik1b.test.mjs`.
- `statistik.mjs`, `welt295.json`, `abenteuerplatz.mjs`, `brett1b.mjs`, die Kapitel 01–07, das README und E1–E9 sind unverändert. Das Produkt und das Doku-Repo sind unverändert.

Begriffe:
- **Radius**: der größte Ring, aus dem ein Brett Aushänge zieht. Ring 0 ist das Gebiet der Halle, Ring 4 liegt vier Straßenschritte entfernt (E6 §6). Der Radius ist ein Datenwert (`welt.regeln.radius`), heute F 2 / E 2.
- **Angebot ohne Kampf**: ein Abenteuer mit mindestens einem Weg, der keinen Ausgang eines Wesens verlangt (Tötung, Flucht, Aufgabe). Im Code ist das `karte.nichtKampf`.
- **Bergung**: ein Engine-Rahmen (E7 §4). Ein Fundstück an einer Ruine, einem Schauplatz oder Hain holen und an der Gilde abgeben. Der Abgabeschritt ist BRINGEN-Sache, also die Wiederaufnahme von RECOVER (Entscheidung Nr. 14 B).
- **Auffüllen** (Nr. 18): Hat das 1a-Brett weniger als 5 Aushänge, kommt das Abenteuer als zusätzlicher Platz dazu. Sonst ersetzt es eine Jagd.
- **Wdh. ≤ 7 T** und **verschiedene je Kampagne** zählen wie in E7 §5.1.

## 0 · Anlass

Die Endprüfung (`e10/endpruefung_befunde.md`) meldet drei Punkte zur Stufe 1b [Q]:
1. Die 34 % Bretter ohne Kampf in Rang F, Stufe 1b kommen aus dem Rahmen Bergung. Sie setzen also Nr. 14 B voraus (:98). Der Wert ohne Bergung war nur abgeleitet, nicht gemessen (:122).
2. Die Zahlen für Rang E in 1b sind mit Radius 2 gemessen. Empfohlen ist Radius 4 (Nr. 4). Die Nachmessung lief nur in einer Kopie und steht in keiner Notiz (:99, :121).
3. Der Abenteuerplatz ist in F fest belegt, und das Brett hat immer 5 Aushänge (:104).

Diese Notiz misst alle drei Punkte im Prototyp selbst. Statt einer geänderten Datenkopie gibt es Schalter in `statistik1b.mjs`.

## 1 · Ergebnis in Kürze

1. **Standard unverändert.** Ohne Schalter gibt `statistik1b.mjs` dieselben Zahlen aus wie vorher. E7 §5.1 ist reproduziert: E 1b mit Radius 2 hat 42 % / 15 % / 68 % / Größe 1,55. Neu sind nur zusätzliche Zeilen [M, §2].
2. **Rang E mit Radius 4.** In Stufe 1b hat jedes Brett ein Abenteuer (100 % statt 42 %). 33 % haben ein Angebot ohne Kampf (statt 15 %). Wiederholung 40 % statt 68 %. 12,3 statt 2,7 verschiedene Abenteuer je Kampagne. Größe 4,78 (3–5) statt 1,55 (0–4). Stufe 2: 100 % / 62 % / 34 % [M, §3.1]. Das bestätigt die Kopie-Messung der Endprüfung genau.
3. **Zwei E-Hallen ohne Bergung.** Alderwatch und Crownheart haben auch mit Radius 4 keine Bergungsstätte. Dort hat E 1b 0 % Angebote ohne Kampf. Erst Geleit (Stufe 2) bringt 51–53 % [M, §3.2].
4. **Auffüllen bei Radius 4.** Bretter mit Abenteuer bleiben bei 100 %. Ohne Kampf steigt von 33 auf 37 % (1b) und von 62 auf 65 % (2). Die Größe steigt von 4,78 auf 5,00. Aufgefüllt wird in 22 % der Bretter, fast nur in Glassmere und Asterhall [M, §3.3]. Nr. 18 verliert damit seinen Anlass.
5. **Ohne Bergung** hat F 1b **0 %** Angebote ohne Kampf statt 34 %. Bretter mit Abenteuer bleiben bei 100 %. Die 34 % kommen ganz aus der Bergung: 1.228 von 1.228 Brettern. E 1b mit Radius 4 fällt ebenfalls auf 0 % [M, §4.1].
6. **Kein Modul füllt den Platz in 1b.** Streng hat kein 1b-Modul einen Weg ohne Kampf. Mit Fassung als Planerwahl (Nr. 15 B) bringt pegel_spill_house 2 % der F-Bretter, aber nur über BRINGEN-Sache. Ist BRINGEN-Sache gesperrt, sind es 0 % [M, §4.2].
7. **Ab Stufe 2** füllen Geleit und Übergabe den kampffreien Platz: F 2 ohne Bergung hat 35 % (Geleit 33 %, Modul 2 %) [M, §4.1].
8. **Brettgröße.** In F hat jedes Brett genau 5 Aushänge: 3.600 von 3.600 in jeder Stufe und Variante mit Tagesbrett. Nur rollierend gibt es 16 von 3.600 Brettern mit 6 [M, §5].
9. **Genau ein Abenteuer** hat jedes F-Brett in 1b: 3.600 von 3.600 (Tagesbrett). Rollierend sind es 3.588 von 3.600 [M, §5].
10. **Tests:** 7 neue Tests. Volle Suite 819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo (vorher 812 / 780 / 0 / 32) [M, §8].

## 2 · Neue Schalter in `statistik1b.mjs`

| Schalter | Wirkung | Code |
|---|---|---|
| `--radius-f N`, `--radius-e N` | setzt `welt.regeln.radius` je Rang (Ring 0–4) im Speicher, nur für diesen Lauf | `statistik1b.mjs:24-30` |
| `--ohne a,b` | schließt Rahmenarten aus (`opt.rahmen` = übrige Arten) | `:31-33`, Auswahl `abenteuerplatz.mjs:486` |
| `--baustein B=ST,…` | verschiebt die Stufe eines Bausteins (`opt.override`), z. B. `BRINGEN_SACHE=4` | `:34-35`, Filter `abenteuerplatz.mjs:52` |

- Der Radius wird als Datenwert gesetzt und nicht als Argument. So lesen alle vier Stellen denselben Wert: Planer (`wahlen`), Rahmen (`rahmenKandidaten`, `abenteuerplatz.mjs:325`), Umhängung (`:452`) und die Räumungsprüfung der Messung [Q].
- `--ohne` und `--baustein` nutzen Optionen, die `abenteuerplatz.mjs` schon kannte. Neuer Regelcode ist nicht nötig.
- Unbekannte Rahmenarten, Ringe außerhalb 0–4 und unbekannte Bausteine brechen mit Code 2 ab, bevor gemessen wird.
- Neue Ausgabe (`:228-243`): eine Zeile „Verteilung je Brett“ je Rang und Stufe (Größe, Abenteuer je Brett, Herkunft der Angebote ohne Kampf) und Tabellen je Halle für E 1b und E 2.
- `statistik.mjs` brauchte keine Änderung. Es nimmt den Radius schon als viertes Argument (`node schlank/statistik.mjs 20 E - 4`).

**Standard unverändert [M]:** `node schlank/statistik1b.mjs --saaten 20 --beispiele` vorher (`e11/vorher_voll.txt`) und nachher (`e11/messung/m0_standard_voll.txt`). Ohne die Laufzeitspalte unterscheiden sich die Ausgaben nur durch die neuen Zeilen. Teil 1–3 und 5 sind gleich.

## 3 · Radius je Rang (Auftrag 1)

### 3.1 Rang E: Radius 2 gegen 4 [M]

6 Hallen × 20 Saaten × 30 Tage = 3.600 Bretter je Spalte. Tagesbrett, strenger Filter.

| | E 1b · Radius 2 | E 1b · Radius 4 | E 2 · Radius 2 | E 2 · Radius 4 |
|---|---|---|---|---|
| Bretter mit Abenteuer | 42 % | **100 %** | 45 % | **100 %** |
| Bretter mit Angebot ohne Kampf | 15 % | **33 %** | 28 % | **62 %** |
| Herkunft | Rahmen 100 % (Kopfgeld 65 %, Bergung 35 %) | Rahmen 100 % (Kopfgeld 67 %, Bergung 33 %) | Rahmen 100 % (Geleit 38 %, Kopfgeld 36 %, Bergung 25 %) | Rahmen 100 % (Geleit 38 %, Kopfgeld 38 %, Bergung 24 %) |
| Aushänge Abenteuer | 1.514 | 3.600 | 1.610 | 3.600 |
| Wdh. ≤ 7 T | 68 % | **40 %** | 58 % | 34 % |
| verschiedene je Kampagne | 2,7 | **12,3** | 3,5 | 14,2 |
| Größe Ø (min–max) | 1,55 (0–4) | **4,78 (3–5)** | 1,55 (0–4) | 4,78 (3–5) |
| Platzentscheidung | ersetzt 42 %, kein neuer Jagdplatz 39 %, sonst kein Kampf 17 %, kein Inhalt 2 % | ersetzt 100 % | ersetzt 45 %, kein neuer Jagdplatz 39 %, sonst kein Kampf 17 % | ersetzt 100 % |
| Verstöße | 0 | 0 | 0 | 0 |

Quellen: Radius 2 aus `--saaten 20 --beispiele` (`e11/messung/m0_standard_voll.txt`), Radius 4 aus `--saaten 20 --nur lauf --radius-e 4` (`m1_radius_e4.txt`).

- Stufe 3 gleicht Stufe 2 in allen Spalten.
- Rang F ändert sich mit `--radius-e 4` nicht. Alle F-Zeilen sind gleich wie im Standard [M].
- Rang E hat kein Modul. Alle 25 Module der Bibliothek sind Rang F (E7 §9).

### 3.2 Je Halle, Rang E [M]

| Halle | Rahmen bei Radius 4: Kopfgeld · Bergung · Geleit (Instanzen) | E 1b R2: mit Abenteuer / ohne Kampf / Größe | E 1b R4: mit Abenteuer / ohne Kampf / Wdh. / Größe | E 2 R4: ohne Kampf |
|---|---|---|---|---|
| Alderwatch | 18 · 0 · 4 | 0 % / 0 % / 0,01 | 100 % / **0 %** / 39 % / 5,00 | 51 % |
| Glassmere | 14 · 4 · 6 | 100 % / 46 % / 2,40 | 100 % / 46 % / 39 % / 4,36 | 67 % |
| Ashbridge | 16 · 3 · 5 | 96 % / 41 % / 3,25 | 100 % / 53 % / 43 % / 5,00 | 70 % |
| Crownheart | 18 · 0 · 4 | 0 % / 0 % / 0,00 | 100 % / **0 %** / 43 % / 5,00 | 53 % |
| Asterhall | 14 · 4 · 6 | 57 % / 0 % / 2,33 | 100 % / 48 % / 39 % / 4,34 | 64 % |
| Blackgate | 16 · 3 · 6 | 0 % / 0 % / 1,30 | 100 % / 49 % / 39 % / 4,99 | 66 % |

Quellen: Rahmen aus Teil 3 von `--nur module --radius-e 4` (`m9_module_radius_e4.txt`); Bretter aus `m0` und `m1`.

- Mit Radius 2 hatten Alderwatch und Crownheart in E keinen Rahmen, die übrigen Hallen 1–9 Kopfgelder (E7 §4.2). Mit Radius 4 hat jede Halle 14–18 Kopfgelder.
- Bergung gibt es in E nur an 3–4 Stätten je Halle, in Alderwatch und Crownheart an keiner. In F sind es 12–35 (E7 §4.2).
- **Gegenprobe:** `node schlank/statistik.mjs 20 E - 4` gibt 5,00 / 4,36 / 4,99 / 5,00 / 4,36 / 4,99 Aushänge je Halle und 0 Verstöße. Das Mittel 4,78 gleicht E 1a in `statistik1b.mjs`. Die Werte gleichen E6 §6 [M, `m10_statistik_E_r4.txt`].

### 3.3 Auffüllen (Nr. 18) bei Radius 4 [M]

| | ersetzen, R4 | auffüllen, R4 | auffüllen, R2 (E7 §5.3) |
|---|---|---|---|
| E 1b mit Abenteuer | 100 % | 100 % | 36 % |
| E 1b ohne Kampf | 33 % | 37 % | 20 % |
| E 1b Wdh. ≤ 7 T | 40 % | 42 % | 68 % |
| E 1b verschiedene je Kampagne | 12,3 | 12,1 | – |
| E 1b Größe Ø (min–max) | 4,78 (3–5) | 5,00 (4–5) | 1,91 |
| E 2 mit Abenteuer / ohne Kampf | 100 % / 62 % | 100 % / 65 % | 62 % / 50 % |
| Platzentscheidung E 1b | ersetzt 100 % | ersetzt 78 %, aufgefüllt 22 % | – |
| Verstöße | 0 | 0 | 0 |

Quelle: `--saaten 20 --nur lauf --radius-e 4 --auffuellen` (`m2_radius_e4_auffuellen.txt`).

- Aufgefüllt wird fast nur in Glassmere und Asterhall. Dort steigt die Größe von 4,36 bzw. 4,34 auf 4,99. Der Anteil ohne Kampf steigt dort von 46 auf 57 % und von 48 auf 61 %.
- In Blackgate wirkt Auffüllen selten (4,99 → 5,00). In Alderwatch, Ashbridge und Crownheart ist das Brett schon voll.
- **Antwort:** Mit Radius 4 ist Nr. 18 für ihren Zweck gegenstandslos. Sie sollte mehr E-Bretter mit Abenteuer bringen. Das leistet schon der Radius (100 % in beiden Varianten). Übrig bleibt eine Feinfrage zu P3: Darf das Abenteuer bei 4 Aushängen den fünften Platz füllen, statt eine Jagd zu verdrängen?

## 4 · Abhängigkeit von RECOVER (Auftrag 2)

### 4.1 Ohne Bergung, strenger Filter [M]

| Rang, Stufe | mit Abenteuer | ohne Kampf: mit → ohne Bergung | Herkunft ohne Bergung | Wdh. ≤ 7 T: mit → ohne | verschiedene je Kampagne: mit → ohne |
|---|---|---|---|---|---|
| F 1b | 100 % | 34 % → **0 %** | Kopfgeld 52 %, Einstieg 40 %, Modul 7 % | 23 → 35 % | 19,9 → 16,2 |
| F 2 | 100 % | 51 % → **35 %** | Kopfgeld 33 %, Geleit 33 %, Einstieg 28 %, Modul 7 % | 20 → 29 % | 19,8 → 16,2 |
| E 1b, Radius 2 | 42 → 39 % | 15 % → **0 %** | Kopfgeld 100 % | 68 → 71 % | 2,7 → 2,2 |
| E 2, Radius 2 | 45 % | 28 % → 22 % | Kopfgeld 52 %, Geleit 48 % | 58 → 62 % | 3,5 → 3,2 |
| E 1b, Radius 4 | 100 % | 33 % → **0 %** | Kopfgeld 100 % | 40 → 40 % | 12,3 → 11,8 |
| E 2, Radius 4 | 100 % | 62 % → 50 % | Geleit 50 %, Kopfgeld 50 % | 34 → 34 % | 14,2 → 13,7 |

Quellen: `--saaten 20 --nur lauf --ohne bergung` (`m4_radius_e2_ohne_bergung.txt`) und `… --radius-e 4 --ohne bergung` (`m3_radius_e4_ohne_bergung.txt`). Die F-Zeilen beider Läufe sind gleich.

- **Herkunft Rahmen/Modul in F 1b:** mit Bergung Rahmen 3.354 (93,2 %), Modul 246 (6,8 %); ohne Bergung Rahmen 3.338 (92,7 %), Modul 262 (7,3 %). Gezählt aus den Tabellen je Halle [M].
- **Herkunft der Angebote ohne Kampf im Standard** (Zeile „Verteilung“, `m0`, `m1`): F 1b nur Bergung (1.228 Bretter). F 2: Bergung 889, Geleit 879, Modul 76. E 1b nur Bergung (R2: 524, R4: 1.176). E 2 R4: Geleit 1.379, Bergung 857.
- In E 1b mit Radius 2 steigt ohne Bergung der Grund „kein Inhalt“ von 2 auf 5 %. Deshalb sinkt der Anteil mit Abenteuer von 42 auf 39 %.
- **Nr. 14 A ganz abgebildet:** `--baustein BRINGEN_SACHE=4` sperrt BRINGEN-Sache bis Stufe 4, auch in Modulen. Mit strengem Filter ändert das nichts: `m5` gleicht `m3` ohne die Laufzeitspalte [M]. Der einzige 1b-Modulweg mit BRINGEN-Sache ist „siegel“ in marl_watch. Er ist ein Kampfweg, und marl_watch bleibt über „frei“ spielbar.

### 4.2 Module, die den Platz ohne Kampf füllen könnten [M]

Gesucht: Modulwege ohne Kampf, die der Filter in Stufe 1b oder 2 erlaubt. Probe `e11/wege_probe.mjs` (liest nur `abenteuerplatz.mjs` und die Bibliothek).

| Stufe | Filter | Modulweg ohne Kampf | Bausteine | Anteil der F-Bretter ohne Kampf aus Modulen (ohne Bergung) |
|---|---|---|---|---|
| 1b | streng | keiner; alle 7 Wege der 5 Module verlangen einen Ausgang | – | 0 % |
| 1b | Fassung als Planerwahl | pegel_spill_house: „beleg“ in den Fassungen grabung, brut, pegel | BRINGEN-Sache, Bühne, ERREICHEN | 2 % (75 Bretter, alle in Glassmere); mit `BRINGEN_SACHE=4`: **0 %** |
| 2 | streng | kristallbrut: „umgesiedelt“ | Übergabe [A], Bühne, ERREICHEN | 2 % (79 Bretter) |
| 2 | Fassung als Planerwahl | dazu laternen „heim“, rufer_thornfell „heim“, zwei_fluten „geleit“, pegel_spill_house „abhilfe“ | BRINGEN-Person (Geleit), Bühne, ERREICHEN | 7 % (257 Bretter; mit `BRINGEN_SACHE=4`: 246) |

Quellen für die Anteile: `m3`, `m6_planer_radius_e4_ohne_bergung.txt` (`--fassung planer --umhaengen --ohne bergung`) und `m7_…_bs4.txt` (dazu `--baustein BRINGEN_SACHE=4`). Beide wurden nach einer parallelen Änderung an der Bibliothek wiederholt (`m6b`, `m7b`): gleiche Zahlen [M].

- **Antwort:** In Stufe 1b gibt es kein Modul ohne BRINGEN-Sache, das den Platz ohne Kampf füllt. Ab Stufe 2 gibt es solche Module. Sie brauchen dann Übergabe oder Geleit.
- Kein Modulweg ohne Kampf kommt mit ERREICHEN allein aus. Das ist so gewollt: Ein Weg nur aus ERREICHEN ist nie erlaubt (`abenteuerplatz.mjs:55`, SYNTHESE §2).
- F 2 mit Planerwahl und ohne Bergung: 38 % ohne Kampf (Geleit 31 %, Modul 7 %), mit und ohne Sperre von BRINGEN-Sache.

## 5 · Brettgröße und Abenteuer je Brett (Auftrag 3) [M]

| Lauf | Größe je Brett (Anzahl Bretter von 3.600) | Abenteuer je Brett |
|---|---|---|
| F, jede Stufe, Tagesbrett (auch ohne Bergung, mit Planerwahl) | 5: 3.600 | 1a: 0 · 1b, 2, 3: genau 1 auf 3.600 |
| F 1b, rollierend | 5: 3.584 · 6: 16 | 1: 3.588 · 0: 12 |
| E 1a, Radius 2 | 0: 1.218 · 1: 388 · 2: 989 · 3: 803 · 4: 202 (Ø 1,55) | 0 |
| E 1b, Radius 2 | 0: 1.218 · 1: 382 · 2: 1.010 · 3: 784 · 4: 206 (Ø 1,55) | 1: 1.514 (42 %) · 0: 2.086 |
| E 1a, Radius 4 | 3: 11 · 4: 762 · 5: 2.827 (Ø 4,78) | 0 |
| E 1b, Radius 4 | 3: 12 · 4: 766 · 5: 2.822 (Ø 4,78) | 1: 3.600 |
| E 1b, Radius 4, auffüllen | 4: 12 · 5: 3.588 (Ø 5,00) | 1: 3.600 |
| E 1b, Radius 4, rollierend | 3: 16 · 4: 759 · 5: 2.772 · 6: 53 | 1: 3.568 · 0: 32 |

Quellen: Zeile „Verteilung je Brett“ in `m0`, `m1`, `m2`, `m3`, `m6` und `m8_rollierend_radius_e4.txt` (`--wechsel rollierend --radius-e 4`). Gegenprobe F: `node schlank/statistik.mjs 20 F` gibt 5,00 (5–5) in jeder Halle (`m11_statistik_F.txt`).

- **F immer 5:** P3 füllt bis `board.size` = 5 (rules.json:559). Jede F-Halle hat im Radius 2 genug Ziele. Stufe 1b ersetzt eine Jagd und fügt nichts hinzu. Deshalb bleibt es bei 5.
- **Genau ein Abenteuer in F 1b:** Jedes F-Brett hat einen neuen Jagdplatz, der weichen kann, und immer einen freien Rahmen (Kopfgeld und Bergung an 100 % der Tage, E7 §4.2). So wird zu 100 % ersetzt.
- **E mit Radius 2** ist ungleich verteilt: 34 % der Bretter sind leer, keines hat 5 Aushänge. **Mit Radius 4** haben 78–79 % der Bretter 5 und 21 % 4 Aushänge.

## 6 · Folgerungen für die Entscheidungen

**Nr. 1 · Umfang des ersten Schritts**
- Die Zahl „1b (F): 34 % ohne Kampf“ gilt nur mit Nr. 14 B.
- Mit Nr. 14 A ist auch 1b in F zu 100 % Kampf. 1b bringt dann andere Formen (Kopfgeld, Einstieg, Module), aber kein Angebot ohne Kampf.
- Das erste Angebot ohne Kampf käme dann mit Stufe 2 (F: 35 %, über Geleit).
- Wer 1b mit „nicht nur Kampf“ begründet, setzt Nr. 14 B voraus.

**Nr. 4 · Radius je Rang**
- Mit E = 4 hat jedes E-Brett in 1b ein Abenteuer, ein Drittel ohne Kampf.
- Die E-Zahlen zu 1b in 04 §2.3, 06 §2.4, 06 §5 (Risiko „Rang E ist fast leer“) und 07 §3.4 gelten für Radius 2.
- Vorschlag: dort zwei Spalten „Radius 2 (heute)“ und „Radius 4 (Empfehlung)“ mit den Werten aus §3.1.
- Rang F bleibt unberührt.
- Auch mit E = 4 bleibt eine Lücke: Alderwatch und Crownheart haben in E 1b kein Angebot ohne Kampf.

**Nr. 14 · RECOVER als BRINGEN-Sache**
- Die Bergung ist in Stufe 1b die einzige Quelle für Angebote ohne Kampf, in F und in E.
- Ohne Bergung sind es 0 %. Kein Modul ohne BRINGEN-Sache füllt den Platz in 1b.
- Auch die Planerwahl (Nr. 15 B) ersetzt Nr. 14 B nicht. Ihr einziger zusätzlicher Weg ohne Kampf braucht selbst BRINGEN-Sache.
- Die Empfehlung B bleibt. Sie trägt jetzt die ganze Begründung von 1b als „nicht nur Kampf“.
- Wert für die Lücke im README (Satz 5 und Abweichungstabelle): „0 % (F 1b), erst Stufe 2 bringt 35 %“; im README so übernommen.

**Nr. 18 · Auffüllen in Rang E**
- Mit Nr. 4 = B (E = 4) ist der Anlass weg. Bretter mit Abenteuer sind mit und ohne Auffüllen bei 100 %.
- Übrig bleibt: 22 % der E-Bretter (fast nur Glassmere und Asterhall) bekämen einen fünften Platz, statt eine Jagd zu verlieren. Ohne Kampf steigt um 4 Punkte.
- Vorschlag: Nr. 18 nur für den Fall Nr. 4 = A stellen. Sonst als Feinfrage zu P3 führen.

**Zum Befund „fester Platz“ (Endprüfung :104)**
- Er ist gemessen bestätigt: In F hat jedes Brett 5 Aushänge und in 1b genau ein Abenteuer.
- „Keine Quote je Questfamilie“ bleibt richtig. „Keine feste Anzahl“ trifft für F mit Tagesbrett nicht zu.
- Der README-Satz 5 sagt „fast jedes Brett genau ein Abenteuer“ und „fast ganz aus dem Rahmen Bergung“. Gemessen sind „jedes“ (3.600 von 3.600) und „ganz“ (1.228 von 1.228).

## 7 · Grenzen

- Es ist dieselbe Simulation wie in E7 §5. Der Spieler ist einfach. Die Abgabe im Abenteuerbuch ist ein Platzhalter (E7 §9). Ob Rahmen spielenswert sind, zeigt nur ein Spieltest.
- Radius 4 nutzt die Ringe R3 und R4 aus `tools/welt295.mjs` (E6 §6). Ob das Produkt Aushänge aus R3 und R4 so anbieten würde, ist nicht geprüft.
- `welt295.json` bleibt bei F 2 / E 2. Radius 4 gilt nur mit dem Schalter, bis Nr. 4 entschieden ist.
- `--ohne bergung` bildet Nr. 14 A mit strengem Filter ganz ab (§4.1). Mit Planerwahl braucht es zusätzlich `--baustein BRINGEN_SACHE=4`.
- Übergabe gehört im Prototyp zu Stufe 2 [A] (`abenteuerplatz.mjs:42`). Ob sie im Produkt an RECOVER hängt, ist nicht geprüft.
- „Ohne Kampf“ heißt: kein Ausgang eines Wesens ist verlangt. Die Bergung hat einen Wächter, ein Kampf ist möglich. Wie Spieler das erleben, ist nicht gemessen.
- Die Läufe teilten sich 4 Kerne. Die Laufzeitspalte (ms) ist deshalb nicht vergleichbar und hier nicht verwendet.
- Während der Messung änderte eine parallele Arbeit `brett/planer.mjs`, `brett/planer.test.mjs`, `abenteuer/rufer_thornfell.mjs` und die beiden HTML-Seiten. `schlank/` nutzt `brett/planer.mjs` nicht. Die Läufe mit rufer_thornfell (m6, m7) sind danach wiederholt und gleich [M].

## 8 · Tests [M]

`node --test schlank/statistik1b.test.mjs`: 7 Tests, alle grün. Die Tests starten das Skript als Kindprozess mit 6 Hallen × 1 Saat × 6 Tage (etwa 0,6 s je Lauf).

| Nr. | Prüft |
|---|---|
| 1 | Standard unverändert: ohne Schalter dieselben Zeilen wie vor E10 (festgehalten aus dem alten Skript), Radius F 2 / E 2, Optionen wie `A.STANDARD` |
| 2 | `--radius-f 2 --radius-e 2` ändert nichts (Kopf, Tabelle, Verteilung) |
| 3 | `--radius-e 4` ändert nur Rang E; E-Brett ≥ 4 Aushänge; E 1b 100 % mit Abenteuer; 0 Verstöße |
| 4 | `--ohne bergung`: keine Bergung in Herkunft und Zählung; 1a unverändert; F 1b 0 % ohne Kampf, 100 % mit Abenteuer |
| 5 | `--baustein BRINGEN_SACHE=4` mit Planerwahl: ohne Sperre gibt es Modulwege ohne Kampf in F 1b, mit Sperre 0 % |
| 6 | Verteilung: Summen = Bretter; F immer 5 Aushänge; F 1b genau ein Abenteuer |
| 7 | Fehleingaben enden mit Code 2, ohne Ausgabe |

- Ohne Checkout von .295 (`A295=/nirgends`) laufen 5 Tests, 2 sind mit Grund übersprungen (Nr. 1 und 5 brauchen den Atlas) [M].
- Volle Suite (`node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs`): **819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo**. Vorher 812 / 780 / 0 / 32. Ausgabe `e11/suite.txt`.
- Probe der Zusammenstellung mit einer Kopie von `assemble.sh` (Ziel `e11/z/`, `e11/assemble_probe.sh`): Die Kopie übernimmt diese Notiz (Muster `E1[0-9]_*.md`) und die neue Testdatei (`schlank/*.mjs`). Suite in der Kopie ohne .295-Pfad: 819 Tests, 783 bestanden, 0 fehlgeschlagen, 4 übersprungen (2 davon aus E10), 32 todo. Mit `A295` gesetzt: 819 / 787 / 0 / 32 [M, `e11/suite_kopie_ohne.txt`, `e11/suite_kopie_a295.txt`].

## 9 · Wiederholen

```
cd <Arbeitsordner>/proto
node schlank/statistik1b.mjs --saaten 20 --beispiele                                    # Standard = E7 (m0)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4                         # §3.1 (m1)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4 --auffuellen            # §3.3 (m2)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4 --ohne bergung          # §4.1 (m3)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --ohne bergung                       # §4.1 (m4)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4 --ohne bergung --baustein BRINGEN_SACHE=4   # (m5)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4 --fassung planer --umhaengen --ohne bergung  # §4.2 (m6; mit --baustein BRINGEN_SACHE=4: m7)
node schlank/statistik1b.mjs --saaten 20 --nur lauf --wechsel rollierend --radius-e 4    # §5 (m8)
node schlank/statistik1b.mjs --nur module --radius-e 4                                   # §3.2 Rahmen je Halle (m9)
node schlank/statistik.mjs 20 E - 4                                                      # Gegenprobe (m10)
node schlank/statistik.mjs 20 F                                                          # Gegenprobe (m11)
node --test schlank/statistik1b.test.mjs
```

Ein Lauf mit `--nur lauf` dauert etwa 70 s. Die Läufe sind deterministisch. Die Ausgaben liegen in `e11/messung/` (erste Zeile = Befehl); `e11/messe.sh` startet sie.

## Dateien

Geändert:
- `proto/schlank/statistik1b.mjs` (249 → 279 Zeilen)

Neu:
- `proto/schlank/statistik1b.test.mjs` (100 Zeilen)
- `verein/E10_NACHMESSUNG.md`
- `e11/messe.sh`, `e11/module_probe.mjs`, `e11/wege_probe.mjs` (Proben, nur lesend)
- Ausgaben: `e11/messung/m0…m11, m6b, m7b`, `e11/suite.txt`, `e11/suite_kopie_ohne.txt`, `e11/suite_kopie_a295.txt`, `e11/vorher_lauf.txt`, `e11/vorher_voll.txt`, `e11/vorher_klein.txt`, `e11/nachher_klein.txt`
- Probe der Zusammenstellung: `e11/assemble_probe.sh` (Kopie von `assemble.sh`, Ziel `e11/z/`), Ergebnis in `e11/z/`
- Sicherung des Vorher-Stands: `e11/vorher/` (`statistik1b.mjs`, `statistik.mjs`, Prüfsummen)
