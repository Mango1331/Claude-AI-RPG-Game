# E7 · Abenteuerplatz (Stufe 1b): ein Brettplatz aus Bibliothek oder Engine-Rahmen

Stand 2026-12-15. Grundlage: Produkt .295 (A0 `c7958ede`, `a295:` = `<A0-Checkout .295>`, nur gelesen), schlanker Prototyp `proto/schlank/` (E1), Abenteuerbibliothek `proto/abenteuer/` (25 Module, Format `proto/FORMAT.md`), Daten `proto/data/welt295.json`. Pfade ohne Präfix beziehen sich auf `<Arbeitsordner>/proto/`. Kennzeichen: **[M]** gemessen, **[S]** Schätzung, **[A]** Annahme dieses Prototyps. Es gab keinen Modell- und keinen Netzaufruf.

Frage: Wie kommen „übrige Angebote freier und kreativer“ und Brief §4 ohne neues Regelwerk aufs Brett? Antwort dieses Prototyps: Ein Platz des Bretts wird zum **Abenteuerplatz**. Er nimmt ein Modul aus der Bibliothek oder einen **Engine-Rahmen** (ein kleiner, aus Daten abgeleiteter Vertrag, den der Erzähler nur ausgestaltet). Ein **Fähigkeitsfilter** lässt nur zu, was die Engine in der gewählten Stufe kann.

## 0 · Ergebnis

1. **Ablauf.** `schlank/brett1b.mjs` ruft `planeBrett` unverändert auf und ersetzt höchstens einen heute neu geplanten Jagdplatz. Der Startauftrag, die Räumung und Stellungen bleiben unberührt. Passt nichts, bleibt der Platz ein Kampf. Es gibt keine Quote und keine Frischeregel. Stufe 1a liefert genau das Brett von `brett.mjs` (Test 5).
2. **Filter.** In Stufe 1a ist **kein** Modul spielbar. In Stufe 1b sind es **5 Module mit 7 Vollwegen** (streng nach SYNTHESE), mit Fassung als Planerwahl **6 Module mit 11 Vollwegen**. In Stufe 4 sind es 24 Module (73 Wege). `faehrmann` geht nur mit Person als Ziel [M].
3. **BRINGEN-Sache ohne Person.** In der Zählweise des Audits (nur Kategorien) sind es **11 Module**. Das liegt zwischen den bekannten 9 (nur ORT) und 17 (Sache und Person). Mit vollem Filter (Bühne, Fassung, Lage, Paar, Teilstufe) bleiben **5 bzw. 6**. BRINGEN-Sache bringt dort 1 bzw. 4 zusätzliche Wege, aber kein zusätzliches Modul [M].
4. **Verankerung.** Von 25 Modulen passen 5 direkt zu .295, 19 brauchen eine Umhängung, 1 hat kein Gegenstück. **Alle 5 Module der Stufe 1b brauchen eine Umhängung**, und bei keinem reicht ein reiner ID-Tausch [M].
5. **Rahmen.** Der Rahmenvertrag ist `{rahmen, ort, ziel}`. Stufe, Schritte, Bühne, Wege, Lohn und XP leitet die Engine ab. In Rang F gibt jede Halle mindestens drei Rahmenarten her. In Rang E haben Alderwatch und Crownheart keinen Rahmen [M]. Alle vier Arten sind im Kern v2.2 spielbar (Test 13).
6. **Simulation F, Stufe 1b** (Tagesbrett, 6 Hallen × 20 Saaten × 30 Tage): **100 %** der Bretter haben ein Abenteuer, **34 %** ein Nicht-Kampf-Angebot. Herkunft: Rahmen 93 %, Modul 7 %. Dasselbe Abenteuer wiederholt sich binnen 7 Tagen in **23 %** der Aushänge. Größe immer 5, **0 Verstöße** [M].
7. **Rang E** hat wenig Stoff: 42 % der Bretter mit Abenteuer, 15 % mit Nicht-Kampf, 68 % Wiederholung binnen 7 Tagen. Alle Module der Bibliothek sind Rang F [M].
8. **Ab Stufe 2** (Geleit) steigt der Nicht-Kampf-Anteil in F auf 51 %. Stufe 3 bringt bei strengem Filter nichts dazu [M].
9. **Zu entscheiden** (§8): Fassung als Planerwahl oder erst in Stufe 4; Person als Ziel (ENT-212); ob umgehängte Module aushängen dürfen; Aushangdauer des Abenteuers; Auffüllen in Rang E.

## 1 · Bauweise

| Datei | Inhalt | Zeilen |
|---|---|---|
| `schlank/abenteuerplatz.mjs` | (1) Bausteine und Filter · (2) Verankerung · (3) Rahmen · (4) Abenteuerbuch und Auswahl | 508 (182 · 102 · 97 · 100) |
| `schlank/brett1b.mjs` | `planeBrett1b`, `falte1b`, `brett1b` | 52 |
| `schlank/statistik1b.mjs` | Messung Teil 1–5 | 249 |
| `schlank/abenteuerplatz.test.mjs` | 13 Tests | 235 |

`brett.mjs`, `kern.mjs` und `auftrag.mjs` sind unverändert. Sie werden nur aufgerufen.

**Ablauf je Halle und Tag** (`schlank/brett1b.mjs:23-47`):

1. `planeBrett` plant das 1a-Brett (Startauftrag, Räumung, Auffüllen bis etwa 5).
2. Stufe 1a: fertig.
3. Kandidat zum Ersetzen ist der letzte heute neu geplante ERLEGEN-Aushang. Der Startauftrag ist ausgenommen. Bedingung: Danach bleibt mindestens ein weiterer Kampf (ERLEGEN oder STELLEN) am Brett (`:34`).
4. Hängt in der Halle schon ein Abenteuer, weicht dieser Kandidat. Der Platz ist belegt (`:39`).
5. Sonst wählt `waehleAbenteuer` gewichtet unter allen zulässigen Modulen und Rahmen (`abenteuerplatz.mjs:473`). Ein Kopfgeld auf eine Art, die schon als Jagd am Brett hängt, ist ausgeschlossen.
6. Findet sich nichts, bleibt der Kampf (`kein_inhalt`).

**Zwei Faltungen, ein Log.** Der schlanke Kern lehnt unbekannte Ereignisse ab, und `machbar` setzt eine `bedingung` voraus. Abenteuer laufen deshalb über ein eigenes **Abenteuerbuch** (`falteBuch`, `abenteuerplatz.mjs:412`). Es faltet nur `abenteuer.*`-Ereignisse und lehnt ab: `schon_ausgehaengt` (läuft oder erledigt), `haengt_schon`, `nicht_annehmbar`, `weg_ausgeblendet` und alles mit `quelle: 'erzaehlung'`. Swipe, Edit und Reload wirken auf das gemeinsame Log.

**Aushangdauer** folgt dem Schalter `welt.regeln.wechsel` wie `brett.mjs` R4: Beim Tagesbrett (Datenstandard) hängt das Abenteuer einen Tag, rollierend einen Takt (Modul: `meta.dauer`).

**Gewichte** (`abenteuerplatz.mjs:443`): Modul nach Seltenheit gewöhnlich 1, selten 0,25, Legende 0,1 (`meta.gewicht` geht vor). Jede Rahmenart zählt 1 [A]. Das ist keine Quote: Gibt es keine Kandidaten, gibt es kein Abenteuer.

## 2 · Fähigkeitsfilter

### 2.1 Bausteine je Stufe

| Stufe | Bausteine (`abenteuerplatz.mjs:31-44`) |
|---|---|
| 1a | ERLEGEN, RÄUMEN, STELLEN-Etage |
| 1b | ERREICHEN (nur als Auslöser), BRINGEN-Sache, STELLEN im Freien, Ausgang e2, einfaches Bühnengesetz, Folgemodul [A] |
| 2 | BRINGEN-Person (Geleit), Übergabe an Empfänger [A] |
| 3 | TABU, WAHL ohne Preis, `nach` |
| 4 | Ortsfrist, Posten, WAHL mit Preis, Einmalstätte, Feld, `ausser`, unberührt, Wortbruch, Lage, Paarvertrag, Teilstufe, Fassung |

Regeln des Filters:

- Ein Weg braucht die **höchste** Stufe seiner Bausteine.
- Genutzt sind die Schritte aus `braucht` **und** die Auslöser der Bühneneinträge, die die verwendeten IDs schaffen (transitiv). So zählt ein ORT, der einen Bühnenauftritt auslöst, mit (`wegAnalyse`, `:114`).
- Modulmerkmale (Fassung, Lage, Folge) gelten für jeden Weg des Moduls.
- Ein Weg nur aus Ankommen ist nie erlaubt. `ausser` gilt vertragsweit.
- Ausgeblendete Wege und die Teilstufe kommen nicht aufs Brett. Die Karte nennt nur erlaubte Wege.
- **Abgleich:** Die Rückabbildung auf die Audit-Kategorien stimmt für alle 25 Module mit `verein/audit/module_merkmale.mjs --json` überein (Test 2) [M].
- Kein 1b-Weg hat einen einfachen ORT, der nichts auslöst. ERREICHEN als Auslöser reicht also aus [M].

### 2.2 Spielbare Module je Stufe

Spielbar heißt: mindestens ein Vollweg, alle Bausteine dieses Wegs höchstens in der Stufe. Quelle: `node schlank/statistik1b.mjs --nur module` [M].

| Variante | 1a | 1b | 2 | 3 | 4 |
|---|---|---|---|---|---|
| streng (SYNTHESE: Fassung erst 4, keine Person als Ziel) | 0 | 5 (7 Wege) | 5 (10) | 6 (11) | 24 (73) |
| Fassung als Planerwahl | 0 | 6 (11) | 9 (28) | 12 (39) | 24 (73) |
| Planerwahl + Person als Ziel (ENT-212) | 0 | 6 (11) | 10 (29) | 14 (44) | 25 (88) |
| Vergleich: streng, BRINGEN-Sache erst ab 2 | 0 | 5 (6) | 5 (10) | 6 (11) | 24 (73) |
| Vergleich: Planerwahl, BRINGEN-Sache erst ab 2 | 0 | 6 (7) | 9 (28) | 12 (39) | 24 (73) |

- **1b streng:** kristallbrut, marl_watch, mud_king, start_alderwatch, start_glassmere.
- **Planerwahl** öffnet zusätzlich pegel_spill_house in 1b und laternen, rufer_thornfell, zwei_fluten in 2.
- **Person als Ziel** öffnet name_zu_viel in 2 und faehrmann in 3.
- Warum 1a leer ist: Jeder Vollweg braucht mindestens einen Baustein über 1a. 85 von 88 Vollwegen (alle Fassungen, mit Paarverträgen) nutzen die Bühne [M]. Das Audit zählte rufer_thornfell als „Stufe 1 streng“. Dieser Weg liegt aber im Paarvertrag und braucht den ORT-Auslöser.

### 2.3 Die Zahl für BRINGEN-Sache ohne Person

| Zählweise | nur ORT als Auslöser | + BRINGEN-Sache, ohne Person | + BRINGEN mit Person |
|---|---|---|---|
| Audit-Kategorien (wie `audit/stufen_module.txt`) | 9 | **11** (+ lohnkiste, weitergereichte_last) | 17 |
| voller Filter, streng | – | 5 (7 Wege) | 5 (10 Wege) in Stufe 2 |
| voller Filter, Planerwahl | – | 6 (11 Wege) | 9 (28 Wege) in Stufe 2 |

Quelle: Teil 1 von `statistik1b.mjs` („Audit-Zählweise“; 9 und 17 aus `audit/stufen_module.txt` reproduziert) [M]. Der volle Filter verliert gegenüber den 9 Modulen des Audits vier Module. luchslinie_folge und luchslinie_schaefer haben eine Lage, pegel_spill_house eine Fassung, und rufer_thornfell hat Fassung und Person (Spalte „fehlt für 1b“ in Teil 1 der Ausgabe).

## 3 · Verankerung in .295

Quelle: `a295:src/geography_data.js` (Atlaszeilen), `a295:src/habitats.js`, `a295:data/monsters.json`, `a295:data/npc_templates.json`, `data/welt295.json` (Hallen, Ringe, Populationen) [M].

| Modulstatus | Anzahl |
|---|---|
| direkt | 5 (eidbrecher, lohnkiste, name_zu_viel, rufer_thornfell, zoellner) |
| umzuhängen | 19, davon 6 nur über Atlas-IDs |
| ohne Gegenstück | 1 (luchslinie_schaefer: keine Luchs-Population im Umkreis R ≤ 2) |

| Verweis | gesamt | direkt | organisch | umzuhängen | ohne | nur Text |
|---|---|---|---|---|---|---|
| Halle | 25 | 18 | – | 7 | 0 | – |
| Orte | 134 | 103 | 15 | 16 | 0 | – |
| Auftraggeber | 29 | 14 | – | 2 | 0 | 13 |
| Wesen | 62 | 44 | – | 17 | 1 | – |

- **organisch:** Ort, den das Modul als organisch kennzeichnet (keine eigene Atlaszeile), dessen Teilgebiet im Atlas steht.
- **Umhängung nach Art** (Module): ID 12, Region 6, Halle 7, Stufe 5.
- Beispiele: Die Startmodule nutzen Wölfe bzw. Dornläufer auf L1–2. In .295 hat leaf wolf das Fenster 4–7, crystal beetle 8–11. Die Waywain- und Spearbeck-Module hängen an Ashbridge R2 bzw. R3, weil diese Orte keine Halle haben.
- **Die 5 Module der Stufe 1b:** kristallbrut (ID, Region), marl_watch (Region), mud_king (Halle R3, Stufe), start_alderwatch (ID, Stufe), start_glassmere (ID, Stufe). Bei strenger Verankerung („nur direkt“) bliebe Stufe 1b **ohne Modul**. Dann käme alles aus Rahmen.
- Im Prototyp gilt: Die Halle muss direkt passen (oder `--umhaengen` und Ring ≤ Radius). „Ohne“ hängt nie aus. Andere Umhängungen werden **gezählt, aber nicht ausgeführt**. Das Modul spielt mit seinen eigenen IDs.

## 4 · Engine-Rahmen

### 4.1 Vertrag

Der Rahmenvertrag hat drei Felder: `{rahmen, ort, ziel}`. `ziel` ist eine Population (`gebiet#art`) oder leer. Alles andere leitet `rahmenVertrag` (`abenteuerplatz.mjs:353`) aus .295-Daten ab. Titel und Bühnenfakt sind nur ein Datenrückfall. Die Stimme kommt vom Erzähler (N-Block aus E2).

| Rahmen | Stufe | Kandidaten aus den Daten (`:322`) | abgeleitet | Kampf |
|---|---|---|---|---|
| kopfgeld | 1b | Population im Rang (ohne Ratte, Schleim), Fensterende ≥ 4; Ort = Jagdmarke (Atlas H) oder Teilgebiet | L = min(Fensterende, Rangmaximum); ORT „Spur“ schafft das Tier mit fester ID; Wege erlegt (Lohnanteil 0,8) und vertrieben (0,5) | ja |
| bergung | 1b | Ruine, Schauplatz oder Hain (Atlas R, site, F) × Population im Rang | L = Fensterbeginn; ORT schafft Fundstück und Wächter; SACHE bei Alaric an der Abgabe; Weg geborgen (0,4) | nein |
| einstieg | 1b | nur F, Ring ≤ 1, Fensterende ≤ 4, skaliert HP ≤ 45 und ATK ≤ 15 (Grenzen aus `meta.einstieg` der Startmodule); Ort = Schauplatz oder Weiler | 1–2 Tiere; Ausgang getötet oder geflohen; Weg „wieder sicher“ (0,4) | ja |
| geleit | 2 | Straßenhalt der Halle (`umgebung.via/bis`) als Stadt- oder Dorfzeile | Treffpunkt an einer Anlaufstelle; ORT `mit` der Reisenden (Vorlage commoner); Weg angekommen (0,3) | nein |

Beispiel (Ashbridge, Tag 1, Saat 1): `{rahmen: 'bergung', ort: 'dusk.marl-watch', ziel: 'dusk-04a#river boar'}` wird zu „Bergung bei Marl Watch“, L4. Schritte: ORT `dusk.marl-watch`, dann SACHE `q.bergung.ashbridge.1.fund`. Die Bühne nach dem ORT schafft das Fundstück am Turm und einen river boar L4 als Wächter. Lohn 125 G und 600 XP über `lohn()` und `xp()` aus `auftrag.mjs`. Fingerabdruck `rahmen:bergung:dusk.marl-watch:dusk-04a#river boar`.

Im Kern v2.2 (`kern/kern.mjs`) sind alle vier spielbar: Bergung zahlt nur mit Fundstück, Kopfgeld nur nach der Spur, eine erzählte Übergabe zählt nicht (Test 13) [M].

### 4.2 Wie oft gibt eine Halle einen Rahmen her?

Instanzen · verschiedene Orte, Radius 2 (`welt.regeln.radius`). Quelle: Teil 3 von `statistik1b.mjs` [M].

| Rang | Halle | kopfgeld | bergung | einstieg | geleit (Stufe 2) |
|---|---|---|---|---|---|
| F | Alderwatch | 24 · 17 | 18 · 9 | 4 · 4 | 3 · 3 |
| F | Glassmere | 36 · 26 | 15 · 9 | 0 | 5 · 5 |
| F | Ashbridge | 50 · 29 | 35 · 18 | 5 · 5 | 6 · 6 |
| F | Crownheart | 52 · 36 | 24 · 12 | 3 · 3 | 8 · 8 |
| F | Asterhall | 45 · 30 | 12 · 6 | 2 · 2 | 7 · 7 |
| F | Blackgate | 29 · 17 | 28 · 14 | 2 · 2 | 4 · 4 |
| E | Alderwatch | 0 | 0 | 0 | 0 |
| E | Glassmere | 9 · 9 | 3 · 3 | 0 | 4 · 4 |
| E | Ashbridge | 3 · 3 | 1 · 1 | 0 | 1 · 1 |
| E | Crownheart | 0 | 0 | 0 | 0 |
| E | Asterhall | 2 · 2 | 0 | 0 | 2 · 2 |
| E | Blackgate | 1 · 1 | 0 | 0 | 1 · 1 |

An einem Tag frei (nicht schon hängend oder laufend) war in F 1b: kopfgeld und bergung an 100 % der Tage, einstieg an 82 % (Glassmere hat keinen) [M].

## 5 · Simulation

`node schlank/statistik1b.mjs --saaten 20 --beispiele`. 6 Hallen × 20 Saaten × 30 Tage = 3.600 Bretter je Zeile. Wechsel = Datenstandard Tagesbrett, Radius F 2 / E 2. Simuliert wie `schlank/statistik.mjs`: Erneuerung, Kompanien, Siegel, ein einfacher Spieler mit Engine-Kills, erzählte Behauptungen, Swipe 20 %, Edit 10 %, Reload am Ende. Dazu ein Abenteuerspieler: annehmen p 0,5, abgeben über einen erlaubten Weg p 0,45 je Tag, aufgeben p 0,05. Die Abgabe ist ein Platzhalter (§9).

### 5.1 Hauptlauf (Tagesbrett, streng) [M]

| Rang | Stufe | mit Abenteuer | mit Nicht-Kampf | Herkunft | Wdh. ≤ 7 T | verschiedene je Kampagne | Größe Ø | Verstöße | Planer Ø ms |
|---|---|---|---|---|---|---|---|---|---|
| F | 1a | 0 % | 0 % | – | – | – | 5,00 | 0 | 0,44 |
| F | 1b | 100 % | 34 % | bergung 34 %, kopfgeld 33 %, einstieg 26 %, Modul 7 % | 23 % | 19,9 | 5,00 | 0 | 0,74 |
| F | 2 | 100 % | 51 % | bergung 25 %, geleit 24 %, kopfgeld 24 %, einstieg 20 %, Modul 7 % | 20 % | 19,8 | 5,00 | 0 | 0,65 |
| F | 3 | wie 2 | 51 % | wie 2 | 20 % | 19,8 | 5,00 | 0 | 0,72 |
| E | 1a | 0 % | 0 % | – | – | – | 1,55 | 0 | 0,17 |
| E | 1b | 42 % | 15 % | kopfgeld 65 %, bergung 35 % | 68 % | 2,7 | 1,55 | 0 | 0,30 |
| E | 2 | 45 % | 28 % | geleit 38 %, kopfgeld 36 %, bergung 25 % | 58 % | 3,5 | 1,55 | 0 | 0,29 |
| E | 3 | wie 2 | 28 % | wie 2 | 58 % | 3,5 | 1,55 | 0 | 0,27 |

- **mit Abenteuer** = Anteil der Bretter mit mindestens einem Abenteuer. In 1a hat kein Brett ein Nicht-Kampf-Angebot, denn auch die Räumung ist ein Kampf.
- **Wdh. ≤ 7 T** = Anteil der Abenteueraushänge, deren Fingerabdruck in derselben Kampagne in den 7 Tagen davor schon hing. Beim Tagesbrett zählt ein nicht angenommenes Angebot, das am nächsten Tag wieder gezogen wird, als Wiederholung.
- **Platzentscheidung** F 1b: 100 % ersetzt. E 1b: ersetzt 42 %, kein neuer Jagdplatz 39 %, sonst kein Kampf 17 %, kein Inhalt 2 %.
- **Verstöße** (0 in allen Zeilen): zwei Abenteuer am Brett, Modul läuft und hängt zugleich, Startauftrag fehlt, zwei Räumungen, Räumung fehlt obwohl räumbar (mit Radius und Siegel wie `statistik.mjs:75-76`), kein weiterer Kampf, abgelaufener oder gebundener Aushang angezeigt, Kern oder Buch lehnt einen Aushang ab, Engine-Ereignis abgelehnt, Doppelaushang versucht, Reload-Abweichung.
- Zusammensetzung F 1b: Ein Jagdplatz weniger als in 1a, sonst gleich. Die Räumung bleibt, wo 1a sie hat.
- Erzählte Abgaben: 1.221 in F 1b, alle abgelehnt. 758 Abenteuer wurden über Engine-Ereignisse erledigt.

### 5.2 Je Halle (F, Stufe 1b) [M]

| Halle | mit Abenteuer | Nicht-Kampf | Herkunft (Aushänge) | Wdh. ≤ 7 T | verschiedene je Kampagne |
|---|---|---|---|---|---|
| Alderwatch | 100 % | 29 % | einstieg 183, bergung 175, kopfgeld 174, Modul 68 | 24 % | 18,9 |
| Glassmere | 100 % | 37 % | kopfgeld 251, bergung 223, Modul 126 | 22 % | 21,1 |
| Ashbridge | 100 % | 35 % | bergung 211, einstieg 178, kopfgeld 159, Modul 52 | 17 % | 22,0 |
| Crownheart | 100 % | 35 % | einstieg 215, bergung 212, kopfgeld 173 | 23 % | 19,6 |
| Asterhall | 100 % | 32 % | kopfgeld 214, bergung 194, einstieg 192 | 26 % | 18,3 |
| Blackgate | 100 % | 36 % | bergung 213, kopfgeld 202, einstieg 185 | 24 % | 19,3 |

Module kommen nur in Alderwatch (start_alderwatch), Glassmere (kristallbrut, start_glassmere) und Ashbridge (marl_watch). mud_king liegt nach der Umhängung bei Ashbridge R3, also außerhalb des Radius.

### 5.3 Varianten [M]

| Variante (Aufruf-Schalter) | F 1b mit Abenteuer / Nicht-Kampf / Modul / Wdh. | F 2 Nicht-Kampf / Modul | E 1b mit Abenteuer / Nicht-Kampf / Wdh. | E 2 mit Abenteuer / Nicht-Kampf | Größe Ø E 1b | Verstöße |
|---|---|---|---|---|---|---|
| Hauptlauf | 100 % / 34 % / 7 % / 23 % | 51 % / 7 % | 42 % / 15 % / 68 % | 45 % / 28 % | 1,55 | 0 |
| rollierend (`--wechsel rollierend`) | 100 % / 34 % / 7 % / 7 % | 53 % / 6 % | 44 % / 15 % / 30 % | 47 % / 30 % | 1,57 | 0 |
| Auffüllen (`--auffuellen`) | wie Hauptlauf | wie Hauptlauf | 36 % / 20 % / 68 % | 62 % / 50 % | 1,91 | 0 |
| Planerwahl + Umhängen (`--fassung planer --umhaengen`) | 100 % / 35 % / 8 % / 23 % | 53 % / 11 % (Stufe 3: 14 %) | wie Hauptlauf | wie Hauptlauf | 1,55 | 0 |

- **rollierend:** Das Abenteuer hängt einen Takt (F 3, E 4 Tage). Wiederholungen sinken auf 7 % (F) und 30 % (E). Verschiedene Abenteuer je Kampagne: 10,2 statt 19,9, weil weniger neu gezogen wird. In unter 0,5 % der F-Bretter stehen 6 Aushänge, wenn ein Abenteuer hängt und kein Jagdplatz weichen kann.
- **Auffüllen:** Gibt das 1a-Brett weniger als 5 her, kommt das Abenteuer als zusätzlicher Platz dazu, statt einen Kampf zu verdrängen. Das betrifft nur Rang E. In E 1b sinkt der Anteil mit Abenteuer, weil dann jede Jagdart am Brett ein Kopfgeld ausschließt [S]. In E 2 steigt er durch Geleite auf 62 %.

## 6 · Beispielbretter

Saat 1, Rang F, Tagesbrett, streng. „gleich“ heißt: Der Aushang steht auch im 1b-Brett. Die Pfeile zeigen den ersetzten Platz. Quelle: Teil 5 von `statistik1b.mjs --beispiele` [M].

**Ashbridge · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN: 1 × river slime (Startauftrag) | gleich | Miller’s Run, R0 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN: Scarp Hold, Ebene 1 | gleich | Scarp Hold | 5 | 180 G · 750 XP |
| 3 | ERLEGEN: 2 × bog wisp | gleich | Sickle Pools, R2 | 12 | 475 G · 1800 XP |
| 4 | ERLEGEN: 1 × quarry viper | gleich | The Divides, R2 | 12 | 350 G · 1800 XP |
| 5 | ERLEGEN: 2 × shingle crawler | **Rahmen bergung: Bergung bei Marl Watch** (Weg: Geborgen) | The Divides → Marl Watch | 4 → 4 | 115 G · 600 XP → 125 G · 600 XP |

**Ashbridge · Tag 5**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN: Howling Cleft, Ebene 1 | gleich | Howling Cleft | 5 | 180 G · 750 XP |
| 2 | ERLEGEN: 1 × quarry viper | gleich | The Divides, R2 | 12 | 350 G · 1800 XP |
| 3 | ERLEGEN: 2 × wain wolf | gleich | Kiln Banks, R2 | 4 | 115 G · 600 XP |
| 4 | ERLEGEN: 3 × hide wolf | gleich | East Watch Flats, R2 | 8 | 260 G · 1200 XP |
| 5 | ERLEGEN: 2 × shingle crawler | **Rahmen einstieg: Ärger bei Marl Watch** (Weg: Wieder sicher) | Tumbled Grey → Marl Watch | 4 → 1 | 115 G · 600 XP → 50 G · 150 XP |

**Alderwatch · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN: 1 × river slime (Startauftrag) | gleich | Bell Vale, R0 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN: Bellwater Crypt, Ebene 1 | gleich | Bellwater Crypt | 5 | 180 G · 750 XP |
| 3 | ERLEGEN: 2 × ford otter | gleich | Gauge Fields, R2 | 1 | 55 G · 150 XP |
| 4 | ERLEGEN: 2 × leaf wolf | gleich | Pippin Banks, R1 | 4 | 115 G · 600 XP |
| 5 | ERLEGEN: 2 × reed serpent | **Rahmen einstieg: Ärger bei The Low Press** (Weg: Wieder sicher) | Whisper Canes → The Low Press | 8 → 1 | 275 G · 1200 XP → 50 G · 150 XP |

**Alderwatch · Tag 5**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN: Old Crown Catacombs, Ebene 1 | gleich | Old Crown Catacombs | 5 | 180 G · 750 XP |
| 2 | ERLEGEN: 2 × leaf wolf | gleich | Copper Leaves, R1 | 4 | 115 G · 600 XP |
| 3 | ERLEGEN: 1 × gale spirit | gleich | Heron Flags, R2 | 8 | 200 G · 1200 XP |
| 4 | ERLEGEN: 1 × splitwater pike | gleich | Petitioner’s Bank, R2 | 4 | 90 G · 600 XP |
| 5 | ERLEGEN: 2 × ford otter | **Rahmen einstieg: Ärger bei The Low Press** (Weg: Wieder sicher) | Gauge Fields → The Low Press | 1 → 1 | 55 G · 150 XP → 50 G · 150 XP |

**Blackgate · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN: 1 × river slime (Startauftrag) | gleich | Spearwater, R1 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN: Mossback Warrens, Ebene 1 | gleich | Mossback Warrens | 5 | 180 G · 750 XP |
| 3 | ERLEGEN: 2 × madder boar | gleich | Two Dark Waters, R2 | 12 | 475 G · 1800 XP |
| 4 | ERLEGEN: 1 × scree adder | gleich | Mossback Rise, R2 | 4 | 90 G · 600 XP |
| 5 | ERLEGEN: 2 × thorn runner | **Rahmen bergung: Bergung bei White Kilns** (Weg: Geborgen) | Dyer Shade → White Kilns | 4 → 4 | 135 G · 600 XP → 125 G · 600 XP |

**Blackgate · Tag 5**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN: Mossback Warrens, Ebene 1 | gleich | Mossback Warrens | 5 | 180 G · 750 XP |
| 2 | ERLEGEN: 2 × husk slime | gleich | Plover Reach, R2 | 1 | 55 G · 150 XP |
| 3 | ERLEGEN: 1 × scree adder | gleich | Black Teeth, R2 | 4 | 90 G · 600 XP |
| 4 | ERLEGEN: 2 × thorn runner | gleich | Wheelgrass, R2 | 4 | 135 G · 600 XP |
| 5 | ERLEGEN: 2 × river boar | **Rahmen kopfgeld: river boar bei Plover Reach** (Wege: Erlegt / Vertrieben) | Plover Reach | 4 → 7 | 120 G · 600 XP → 135–160 G · 1050 XP |

Keines der sechs Bretter zieht ein Modul. Der erste Modulplatz derselben Läufe (Saat 1, F, 1b; Teil 5 der Ausgabe) [M]:

- **Glassmere · Tag 1:** Modul start_glassmere „Weiden für die Laternenboote“, L2, erlaubter Weg „Werder frei“ (50 G · 300 XP). Ausgeblendet: Weg „boote“ und die Teilstufe. Daneben hängen 3 Jagden und 1 Räumung.
- **Ashbridge · Tag 12:** Modul marl_watch „Die Krähen von Marl Watch“, L3, Wege „Turm frei, Siegel zurück“ (60 G · 450 XP) und „Turm frei“ (50 G · 450 XP), Teilstufe ausgeblendet.
- **Alderwatch · Tag 25:** Modul start_alderwatch „Die Fähe im Birnbaum“, L2, Weg „Vertrieben, niedergezwungen oder erlegt“ (45 G · 300 XP). Ausgeblendet: Weg „fortgelockt“.

Auffällig: Alderwatch zieht an Tag 1 und Tag 5 denselben Einstieg. Das ist die Wiederholung aus §5.1. Ashbridge zeigt bergung und einstieg am selben Turm (Marl Watch), an dem auch das Modul marl_watch spielt. Eine Ortssperre zwischen Rahmen und Modul gibt es nicht (§9).

## 7 · Tests

`node --test schlank/abenteuerplatz.test.mjs`: 13 Tests, alle grün [M].

| Nr. | Prüft |
|---|---|
| 1 | Bausteine je Stufe wie die Aufgabentabelle; Fassung und Person als Ziel nur über Optionen; Weg = höchste Stufe |
| 2 | Audit-Kategorien für alle 25 Module identisch mit `verein/audit/module_merkmale.mjs` |
| 3 | 1a leer, 1b fünf Module (Liste), Stufen aufsteigend enthalten, kein Weg über der Stufe |
| 4 | Rahmen über der Stufe (Geleit) kommen in 1b nicht ans Brett |
| 5 | Stufe 1a liefert genau `planeBrett` |
| 6 | Ersetzung (F und E, 6 Hallen × 10 Saaten × 10 Tage): höchstens ein Abenteuer; nur eine Jagd weicht; Startauftrag nie; ein weiterer Kampf bleibt; sonst unverändert |
| 7 | Passt nichts (leere Bibliothek, keine Rahmenart), bleibt das 1a-Brett |
| 8–9 | Determinismus: gleiche Saat gleiches Log, andere Saat anderes; Reload gleich |
| 10–11 | Kein Doppelaushang: Buch lehnt ab (hängt, läuft, erledigt); laufende Module und Rahmen werden nie erneut gewählt; der Planer versucht nie einen Doppelaushang |
| 12 | Erzählte Abgabe und ausgeblendeter Weg wirken nicht |
| 13 | Rahmenvertrag hat genau `{rahmen, ort, ziel}`; alle vier Arten im Kern v2.2 spielbar; Gegenproben ohne Tat |

Gesamtsuite (`kern`, `brett`, `abenteuer`, `tools/autopilot`, `schlank`): 802 Tests, 770 bestanden, 0 fehlgeschlagen, 32 als TODO markiert. Die TODOs sind ältere Kernbefunde aus E3 und den Modulprüfungen, nicht aus E7 [M].

## 8 · Entscheidungen für den Nutzer

| Nr. | Frage | Wirkung (gemessen) | Vorschlag |
|---|---|---|---|
| 1 | Fassung erst in Stufe 4 (SYNTHESE §2) oder als Planerwahl ab 1b (E3 §1.2, 0 Kernzeilen)? | 1b: 5 → 6 Module; 2: 5 → 9; 3: 6 → 12 | Planerwahl. Der Planer zieht die Fassung beim Aushang aus der Saat; der Kern sieht nur einen Vertrag. |
| 2 | Personen als Ausgangsziel (ENT-212)? | 2: +1 (name_zu_viel); 3: +2 (faehrmann ab 3); 4: 24 → 25 | Erst mit der Kanonentscheidung. Für 1b ohne Wirkung. |
| 3 | Dürfen umgehängte Module aushängen? | Alle 5 Module der Stufe 1b brauchen eine Umhängung. „Nur direkt“ heißt 0 Module in 1b. | Umhängungen der Art ID und Region beim Autorenprozess erledigen (Daten, kein Code). Stufenabweichungen (Startmodule L2 gegen leaf wolf 4–7) brauchen eine Entscheidung zur Kanon-Stufe. |
| 4 | Aushangdauer des Abenteuers | Tagesbrett: 23 % Wiederholung (F); rollierend: 7 % | Dem Brettschalter folgen (so gebaut). Bei Tagesbrett ist Wiederholung gewollt wie im Produkt. |
| 5 | In Rang E auffüllen statt ersetzen? | E 2: 45 % → 62 % mit Abenteuer, Größe 1,55 → 2,17 | Ja, als Datenparameter, sobald Geleit (Stufe 2) da ist. |
| 6 | Gewichte | Modul 7 % der Aushänge in F 1b | Offen lassen, bis ein Spieltest zeigt, ob Module zu selten sind. Keine Quote. |

## 9 · Grenzen und Prototypmaß

- **Erfüllung im Buch ist ein Platzhalter.** `abenteuer.abgabe {weg}` setzt nur den Status. Die echte Erfüllung prüfen die Modultests und Test 13 im Kern v2.2. Im Produkt gäbe es einen Kern, nicht zwei Faltungen. Der schlanke Kern kennt keine Verträge ohne `bedingung` (`machbar` würde abstürzen).
- **Umhängungen** werden gezählt, nicht ausgeführt. Im Prototyp hängen Module mit Stufen- oder Regionsabweichung trotzdem aus (nur „ohne“ und eine fremde Halle sperren).
- **Annahmen [A]:** Übergabe an Empfänger in Stufe 2; Folgemodul in 1b; Tierkörperliste für die Regionsprüfung (`:266`); Gewichte; Lohnanteile der Rahmen (0,8 · 0,5 · 0,4 · 0,3); Kopfgeld ab Fensterende 4; Einstieg-Grenzen aus `meta.einstieg` der Startmodule.
- **Rahmentexte** sind Datenrückfall mit englischen Artnamen („Kopfgeld: river boar bei Plover Reach“). Die Stimme soll der Erzähler liefern (E2). Das ist hier nicht gemessen.
- **Keine Ortssperre** zwischen Rahmen und Modul: Ein Rahmen kann denselben Ort nutzen wie ein laufendes Modul (Marl Watch, White Kilns, The Low Press).
- **Bewegliche Grundlage:** `welt295.json`, `brett.mjs` und `auftrag.mjs` ändern sich parallel. Gemessen wurde der Stand vom 2026-12-15 um 20:22 (welt295 `c7958ede`, Wechsel Tagesbrett, Radius F 2 / E 2). Die Räumungsprüfung folgt `statistik.mjs:75-76` (Radius, Siegel).
- **Zeilen sind Prototypmaß.** Teil (1) und (2) von `abenteuerplatz.mjs` sind Mess- und Autorenwerkzeuge (zusammen 284 Zeilen). Im Produkt wären sie ein Lint der Bibliothek. Zur Laufzeit bräuchte es die Stufentabelle, Rahmen, Auswahl und Buch, etwa 200–250 Zeilen [S].
- **Laufzeit:** Planer Ø 0,57–0,74 ms je Brett in F 1b gegen 0,44 ms in 1a (zwei Läufe, Node auf dieser Maschine; die Zeit schwankt mit der Last) [M]. Das Laden der Bibliothek und des Atlas einmal je Lauf ist nicht eingerechnet.
- **Spieler** ist einfach: Er nimmt an, gibt nach Zufall über den ersten erlaubten Weg ab und gibt selten auf. Spielverhalten mit echten Entscheidungen ist nicht gemessen.
- **Rang E** hat keine Module. Alle 25 Module sind Rang F.
- **Startmodule** sind im 1b-Brett gewöhnliche Module. Den Startauftrag stellt weiter R1 aus `brett.mjs`. So kann start_alderwatch erst an Tag 25 hängen.

## 10 · Wiederholen

```
cd <Arbeitsordner>/proto
node schlank/statistik1b.mjs --saaten 20 --beispiele          # Teil 1–5, ca. 60 s
node schlank/statistik1b.mjs --saaten 20 --nur lauf --wechsel rollierend
node schlank/statistik1b.mjs --saaten 20 --nur lauf --auffuellen
node schlank/statistik1b.mjs --saaten 20 --nur lauf --fassung planer --umhaengen
node --test schlank/abenteuerplatz.test.mjs
```

Alle Zahlen in E7 stammen aus diesen Aufrufen; die Läufe sind deterministisch.
