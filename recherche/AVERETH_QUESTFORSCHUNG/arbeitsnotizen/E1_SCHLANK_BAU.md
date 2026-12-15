# E1 · Schlanker Bau: Weltdaten, drei Bausteine, Planer, Kern (Prototyp)

Stand 15.12.2026. Grundlage ist Produkt .295 (`a295/avereth-engine`, A0 `c7958ede`), nur gelesen; `git status` dort ist leer. Es gab keine Modell- und keine Netzaufrufe. `proto/kern`, `proto/brett` und `proto/abenteuer` sind unverändert.
Prüfgegenstand ist `00_ARBEITSHYPOTHESE.md`. Die Widersprüche dazu stehen in §9.

## 0 · Ergebnis in Kürze

- Ein Auftrag braucht als Eingabe nur `{ERLEGEN, population, anzahl?}`, `{RAEUMEN, etage}` oder `{STELLEN, etage}`.
- Alle anderen Felder leitet `auftrag.mjs` aus `welt295.json` ab: Ort, Ring/Weg, Art, Körper, Fenster, Gruppe, Spur, Gefahr, Anzahl, Questlevel, qtype, Lohn, XP, Dauer, Bedingung und Markierung.
- Kreativ bleiben drei Felder: `titel`, `auftraggeber` und `anlass`. An ihnen hängt keine Mechanik.
- Der Planer hat 4 Regeln und 53 Zeilen. Der Kern hat 126 Zeilen. Planer und Kern brauchen zusammen keine eigene Fach- oder Lohntabelle.
- Messung F über 6 Hallen × 20 Saaten × 30 Tage = 3.600 Bretter:
  - Jedes Brett hat 5 Aushänge. Es gab 0 Verstöße.
  - Spanne des Questlevels > 4 bei 64–90 % der Bretter, ≥ 4 bei 98–100 %, ohne Spreizungsregel.
  - planeBrett braucht im Mittel 0,06 ms, maximal 1,5 ms.
- Tests: `node --test schlank/*.test.mjs` ergibt 32/32 bestanden. Gegenprobe mit 23 Mutationen in Kern und Planer: jede Mutation lässt mindestens einen Test scheitern (§6).

## 1 · Dateien und Zeilen (`wc -l`)

| Datei | Zeilen | Inhalt |
|---|---|---|
| `proto/tools/welt295.mjs` | 146 | Liest .295 nur lesend (content.js, geography.js, habitats.js, regional_dungeons.js, living.js `spansFor`, quarry.js, progression.js, domain.js) und schreibt welt295.json mit Herkunft Datei:Zeile. Läuft in 0,36 s; zweiter Lauf byte-identisch. |
| `proto/data/welt295.json` | 144 KB | 6 Hallen, 115 Teilgebiete, 230 Populationen, 13 Dungeonwurzeln, 16 Etagen, Regeln als Zahlen (siehe unten). |
| `proto/schlank/auftrag.mjs` | 102 | `auftrag`, `wahlen`, `xp`, `lohn` |
| `proto/schlank/brett.mjs` | 53 | `planeBrett`, `hash` |
| `proto/schlank/kern.mjs` | 126 | `falte`, `machbar`, `gebunden`, `raeumbar`, `brett`, `ansicht`, `wische`, `bearbeite`, `neuLaden` |
| `proto/schlank/auftrag.test.mjs` | 66 | 7 Tests |
| `proto/schlank/brett.test.mjs` | 109 | 8 Tests |
| `proto/schlank/kern.test.mjs` | 206 | 17 Tests |
| `proto/schlank/statistik.mjs` | 154 | Simulation: Hallen × Saaten × 30 Tage, mit unabhängigem Orakel |

**Inhalt von welt295.json:**
- `regeln`:
  - `brett_groesse` 5 (rules.json:559)
  - `rang_stufen` F 1–14, E 15–29 (rules.json:50)
  - `takt_tage` F 3, E 4 (rules.json:740)
  - `xp` (rules.json:437, :451; Proben aus progression.js:79-82 questXp: L1 150, L5 750, L12 1800, L20 3000)
  - `lohn`: die Prosa aus rules.json:545 (F) und :538 (E) als Zahlenbänder
  - `rollenfenster` (rules.json:736, living.js:91-102)
  - `gruppe_mittel` (quarry.js:108-114 huntGroupSize, gemessen)
- `anker`: hp und atk.
- `hallen[]`:
  - `umgebung` mit Ring R0/R1/R2 sowie via/bis/halte (aus den UI-Platten, roads[].stops),
  - `etagen` mit Ring und Straße,
  - `anlaufstellen`.
- `gebiete{}`: Populationen nach habitats.js:149-163.
- `dungeons{}` und `etagen{}`:
  - Plätze, Kopf,
  - Sonderrolle mit Name/Rolle/Art/Level,
  - Fenster, Referenz (living.js:1151-1157), Reset.

## 2 · Bausteine (`auftrag.mjs`), jede Ableitung mit Quelle im Code

| Feld | ERLEGEN `{population, anzahl?}` | RAEUMEN `{etage}` | STELLEN `{etage}` |
|---|---|---|---|
| Ort, Markierung | Teilgebiet mit `atlas` (habitats.js:149-163); Ring und Weg aus welt295 `hallen[].umgebung` | Dungeonwurzel und Etage (regional_dungeons.js:25-69, lore.json `living.floors`) | wie RAEUMEN |
| Wesen | Art, Körper (Anker), Fenster, Gruppe, Spur | Besetzung je Platz, Rollenfenster, Tortext | Sonderrolle mit Name (slotEntityEvents living.js:574-590), Begleiter, Rollenfenster |
| Anzahl | gewählt, ganze Zahl ≥ 1 und ≤ volle Gruppe; sonst round(Ø Gruppe) (auftrag.mjs:38-40) | Zahl der Plätze | 1 |
| Questlevel | Fensteruntergrenze (huntWhyNot guild.js:386-388, wie clearReference) | `referenz.level` (living.js:1151-1157) | Untergrenze des Rollenfensters (Wache 4/18, Boss 5/20) |
| XP | questXp (progression.js:79-82) | dasselbe mit qtype der Referenz | dasselbe |
| Lohn | Band des Questlevels; Anteil (n−1)/(gmax−1), auf 5 gerundet | Bandende (Anteil 1) | Bandmitte (Anteil 0,5) |
| Bedingung | `kill` der Population, nur pc, nur getötet, nur nach Annahme | Etage einer Instanz geräumt, Gutschrift pc (living.js:1072-1075) | Kopfplatz durch pc gelöst, Ausgang tot/geflohen/ergeben (living.js:317-319) |
| Dauer | Aushang 1 Takt; nach Annahme ohne Frist (guild.js:2157 schedule null) | bis zur Erneuerung der Instanz, höchstens 1 Takt | wie RAEUMEN |
| Bindung (`ziel`) | `art:<Art>` (Abweichung, §5) | `etage:<key>` | dasselbe `etage:<key>` wie RAEUMEN |

Beispiel aus auftrag.test.mjs:11: Wolf Steam, cleft wolf, R2 „Hirtensteig bis Howling Cleft, 1 Halte“. Abgeleitet: Anzahl 4, L12, 1800 XP, 445 Gold, Gefahr severe.

**STELLEN ist der dritte Baustein, ohne neue Mechanik.**
- Ein Kopfgeld ist ein Prädikat über denselben `platz`- und `erneuerung`-Ereignissen und dieselbe Instanzregel wie RAEUMEN.
- Das Produkt hat dafür bereits:
  - Entitäten mit `slot {dungeon, floor, role, instance}` (living.js:583),
  - `party_work` je Platz (clearEvents living.js:1064).
- Nimmt eine Kompanie den Kopf, gilt der Vertrag ab der nächsten Instanz. Das ist dieselbe Regel wie beim Räumen (clearDone living.js:1167-1178).
- Kalibrierung: Auf Boss-Etagen ist nach der Produktformel Kopf-XP = Räumungs-XP (beide L5 = 750). Nur das Gold unterscheidet sich (135 statt 180).
- Grenze: STELLEN gilt nur für benannte Sonderrollen der 16 Etagen. Ein freies Kopfgeld auf ein erzähltes Wesen bräuchte das Bühnengesetz und ist Ausbau.

## 3 · Planer-Regeln (`brett.mjs`), jede auf einen Nutzerwunsch

| Regel | Code | Begründung (research/00_USER_BRIEF.md §3, 00b) |
|---|---|---|
| R1 Erstes Brett (Rang F, noch kein Vertrag): ERLEGEN mit Fenster ≤ 4 im nächsten Ring, Anzahl 1 | brett.mjs:37-42 | Wunsch „erstes Brett mit einem Kampf L1–4“ |
| R2 Eine Räumung, wenn eine Etage räumbar und nicht gebunden ist (machbar des Kerns) | brett.mjs:43-47 | Wunsch „Räumung nur, wenn räumbar“; „nie Geräumtes oder Gebundenes“ |
| R3 Mit ERLEGEN/STELLEN auffüllen, bis etwa 5 Aushänge hängen | brett.mjs:48-51 | Wunsch „etwa fünf“ (rules.json:559). „Mindestens ein weiterer Kampf“ folgt daraus, weil nur Kämpfe auffüllen. |
| R4 Rollierend: ein Aushang hängt einen Takt, eine Etage höchstens bis zu ihrer Erneuerung | brett.mjs:31-32 | Wunsch „rollierend mit Ablauf“ (rules.json:740, Produkt guild.js:2243-2246) |
| Zufall | brett.mjs:16-21, :26 | Zufall = hash(Saat, Halle, Tag, Platz); kein Zustand, kein Math.random |

**Bewusst nicht als Regel:**
- Spielerstufe: Sie ist kein Eingang. Getestet in brett.test.mjs:38 und auftrag.test.mjs:64.
- Spreizung: Das alte Kriterium in planer.mjs:389-391 (Spanne < 4) wäre nur in 0–2 % der Bretter verletzt.
- Seltenheit (planer.mjs:363-366, 20 %), Frische (6 Tage), Schonung (:338), Quoten nach Familie und Ersatzjagd.
- Startregel: INTRO_HABITAT (guild.js:1281; introAnchor :1261 HP ≤ 35) ist mit gebundenen Populationen in keiner Halle erfüllbar, weil slime HP 36 hat (V3 :99). R1 trägt dagegen in allen 6 Hallen bei allen 20 Saaten (brett.test.mjs:28):

| Halle | Startauftrag |
|---|---|
| Alderwatch | river slime L1–3, Bell Vale, R0 |
| Glassmere | river slime, R2 (Passweg; in R≤1 gibt es nichts ≤ L4) |
| Ashbridge | river slime, Miller’s Run, R0 |
| Crownheart | river slime, Petitioner’s Bank, R0 |
| Asterhall | husk slime L1–1, Silver Balance, R1 |
| Blackgate | grain imp L1–3, The Long Musters, R0 |

## 4 · Kern (`kern.mjs`)

**Zustand.** Der Zustand ist die Faltung eines Ereignislogs (kern.mjs:13-17). Jedes Ereignis trägt `msg`.
- Swipe und Regenerate entfernen die Ereignisse der Antwort (:124).
- Edit entfernt msg und alles danach (:125).
- Reload faltet das gespeicherte Log neu (:126).
- Ereignisse mit `quelle: 'erzaehlung'` werden immer abgelehnt (:24). Erzählte Behauptungen zählen also nie.

**Ereignisse:**
- `zeit` (:27): Die Zeit läuft nicht rückwärts.
- `aushang` (:28) und `annahme` (:33): beide mit `machbar`. Ein Vertrag, der beim Aushang machbar war, kann bei der Annahme abgelehnt werden.
- `aufgabe` (:38).
- `kill` (:39-48):
  - Jedes Wesen endet einmal.
  - Es zählt nur eine Tötung durch pc nach der Annahme, für den ersten aktiven, noch nicht vollen Vertrag der Population.
  - Der Vertrag rastet ein, sobald die Anzahl erreicht ist.
- `platz` (:50-66):
  - Er muss zur aktuellen Instanz gehören. Nur die erste Räumung zählt.
  - Gutschrift für pc bei mindestens der Hälfte der Plätze oder beim Kopf. Das entspricht living.js:1072-1075.
  - Jeder in diesem Moment aktive RAEUMEN-Vertrag bekommt sie einmal (creditContracts living.js:305-313).
- `erneuerung` (:68-71): nur die Folgeinstanz.
- `abgabe` (:73-76): einziger Zahlweg, nur wenn aktiv und erfüllt.

**machbar** (:94-101) wirkt beim Aushängen, Anzeigen (`brett`, :104-113) und Annehmen. Gründe für Ablehnung: `abgelaufen`, `gebunden`, `kopf_<von>`, `geraeumt_<von>` und `kompanien_zu_weit` (`raeumbar`, :87-91).

**Abweichungen vom Produkt** (Iststand aus V3 und dem gelesenen Code):
1. Bindung je Art statt je Population (huntTargets guild.js:178). Begründung in §5.
2. Allokation nach Aushangreihenfolge statt nach Spezifität (huntAllocation guild.js:428-465). Mit Abweichung 1 trifft ein Ende ohnehin höchstens einen Vertrag.
3. Das `kill`-Ereignis nennt seine Population exakt. Das Produkt prüft Familie, Region und Level (huntWhyNot guild.js:368-401).
4. Keine Teilauszahlung.
5. Die Räumung wird aus den Plätzen gefaltet, statt ein eigenes Ereignis `dungeon.cleared` (living.js:267, :271) zu sein.
6. Der Abgabeort wird nicht geprüft (im Produkt ein Engine-Befehl).
7. Siegel und Abstieg sind nicht modelliert (Old Crown 1 `sealed` sperrt nur den Abstieg).
8. Erneuerung je Etage statt je Wurzel. Das Zurückstellen, solange er auf der Etage steht, ist nicht modelliert.

## 5 · Messwerte (`node schlank/statistik.mjs 20 F|E`)

**Aufbau.**
- Je Tag: Erneuerungen, Kompanien (p 0,3 je Etage, ein Platz, Kopf zuletzt), Planer.
- Spieler: Annahme p 0,7, Kills mit 20 % Flucht und 15 % Fremdtötungen, Plätze, Aufgabe 4 %.
- Erzählte Kills und Abgaben, 20 % Swipe, 10 % Edit.
- Am Ende Reload-Vergleich und ein vom Kern unabhängiges Orakel aus dem Log.

**Rang F, 3.600 Bretter:**

| Halle | Spanne > 4 / ≥ 4 | Fensterspanne Ø | mit Räumung | STELLEN | gleiche Art am Brett | Wdh. Art / Pop. ≤ 7 T | Arten gesehen/verfügbar | Verstöße |
|---|---|---|---|---|---|---|---|---|
| Alderwatch | 78 / 100 % | 10,7 | 98 % | 2 % | 0 % | 48 / 30 % | 17/19 | 0 |
| Glassmere | 88 / 100 % | 11,8 | 100 % | 2 % | 0 % | 43 / 24 % | 18/21 | 0 |
| Ashbridge | 85 / 98 % | 12,2 | 100 % | 3 % | 0 % | 38 / 25 % | 21/25 | 0 |
| Crownheart | 64 / 99 % | 10,1 | 98 % | 1 % | 0 % | 40 / 24 % | 21/26 | 0 |
| Asterhall | 90 / 98 % | 11,3 | 0 % (keine F-Etage in R≤2) | 0 % | 0 % | 37 / 12 % | 21/23 | 0 |
| Blackgate | 82 / 98 % | 11,9 | 100 % | 3 % | 0 % | 47 / 31 % | 17/18 | 0 |

- Weitere F-Werte: 5,00 Aushänge je Brett (min = max = 5), 1,81–1,87 neue pro Tag, 116–130 Zahlungen je Halle, 696–737 erzählte Ereignisse abgelehnt.
- Laufzeit planeBrett: Ø 0,063 ms, p95 0,122 ms, max 1,51 ms. Die Simulation braucht insgesamt 2,8 s.

**Vergleich mit Populationsbindung (erste Variante):**
- Gleiche Art doppelt am Brett: 22–36 % der Bretter.
- Spanne > 4: 61–90 %.
- Deshalb gilt jetzt die Bindung je Art. Das ist keine Zusatzregel, sondern ein gröberer Schlüssel. Er erspart zusätzlich die Allokation.

**Rang E** (Datenlücke, zählt nicht als Verstoß):

| Halle | Aushänge Ø | mit Räumung |
|---|---|---|
| Alderwatch | 0,36 | 37 % |
| Crownheart | 0,35 | 35 % |
| Glassmere | 2,40 | 0 % |
| Ashbridge | 3,23 | 86 % |
| Asterhall | 2,32 | 70 % |
| Blackgate | 1,32 | 62 % |

Verstöße 0. Lohnband E 15–17 (100–200) zahlt weniger als F 12–14 (350–600). Das kommt so aus rules.json:538/:545 (V3:74).

## 6 · Tests (Zuverlässigkeitsliste)

| Klasse | Tests |
|---|---|
| Falsche Erfüllung | kern.test.mjs:28, :39, :49, :57: vor der Annahme, durch andere, Flucht, andere Population, erzählt, Abgabe ohne Erfüllung, Kompanie-Gutschrift, Kopf durch Kompanie |
| Verpasste Erfüllung | :69, :80, :89: Einzelzählung, Kopf allein, Hälfte, Plätze vor der Annahme |
| Fremdräumung und Zyklen | :97, :113, :120: Aushang abgenommen, Annahme `geraeumt_kompanie`, alte Instanz, nächste Instanz, `kompanien_zu_weit`, STELLEN nach Erneuerung |
| Unklare Bedingung | :129 (lesbarer Text, Bindung je Art und je Etage) |
| Doppelzahlung | :139 (zweite Abgabe, doppeltes Wesen, zweite Räumung, doppelte Erneuerung), :153 (alte Kills für den Folgevertrag) |
| Edit, Swipe, Regenerate, Reload | :161 (auch Engine-Ereignisse der Antwort), :176 (Edit nimmt Kill, Räumung, Abgabe und Gold mit; Reload deepEqual), :190 |
| machbar, nie Geräumtes | kern.test.mjs:199; brett.test.mjs:76 (pc-geräumt, Kompanie-geräumt, zu weit), :90 (nach Erneuerung wieder) |
| Startauftrag, keine Spielerstufe | brett.test.mjs:28, :38; auftrag.test.mjs:64 |
| Mindestens ein Kampf, etwa 5, Kern nimmt alle Aushänge an | brett.test.mjs:57 |
| Rollierend, deterministisch, nie Gebundenes | brett.test.mjs:66, :47, :99 |

**Gegenprobe:** Es wurden 23 Mutationen in Kopien geprüft (Erzählfilter, Doppelwesen, Fremdtötung, Flucht, Kopf durch Kompanie, Hälfte, Kopf allein, andere Population, alte Instanz, zweite Räumung, raeumbar, Instanzfolge, Abgabe ohne Erfüllung, Bindung, Bindungsablauf, Ablauf, Zeit, Swipe, Start, Startanzahl, Saat, Planer ohne machbar, keine Räumung). Jede lässt mindestens einen Test scheitern. Die Swipe-Mutation fiel zunächst nicht auf; deshalb deckt kern.test.mjs:161 jetzt auch Engine-Ereignisse der Antwort ab.

## 7 · Vergleich mit dem Ausbau-Prototyp

| | brett/planer.mjs + kern/kern.mjs | schlank |
|---|---|---|
| Zeilen | 443 + 633 = 1.076 | 53 + 126 + 102 (auftrag) = 281, dazu welt295.mjs 146 (offline) |
| Testzeilen | 743 + 392 + 448 (kern) + 172 + 87 (brett) = 1.842 | 66 + 109 + 206 = 381 |
| Planer-Regeln | Einstieg, Räumung, Folge, Selten (20 %), Kampf, Frei, Spreizung, Frische (6 T), Schonung = 9 | R1–R4 = 4 |
| Kern-Regeln | R7, R18–R31; PRUEFUNG ORT/AUSGANG/SACHE/WAHL; Bühne, Posten, Wortbruch, Tabu, Feldkopplung | 8 Ereignisarten, machbar mit 5 Gründen, 1 Zahlweg |

**Eigene Tabellen, die .295 überflüssig macht** (planer.mjs):
- `BAENDER` :32, `RANG_STUFEN` :42 und `GOLD_F` :45 → `regeln.rang_stufen` und `regeln.lohn` (rules.json:50, :538, :545).
- `FENSTER_JE_GEFAHR` :37 und `FENSTER_E_JE_GEFAHR` :40 → `populationen[].fenster` (habitats.js:149-163).
- `TYP_F` :43 → `regeln.xp.typ` (rules.json:451ff).
- `LEITFAUNA` :55 und `FAMILIE` :61 → Populationen mit Art und Anker.
- `ANZAHL` :69 → `gruppe` und `gruppe_mittel` (quarry.js:108-114).
- `skaliert` :52 → Körper aus Anker; Skalierung ist Engine-Sache.
- `ENGINE_EBENEN` :84-90 → `etagen{}`: 16 statt 5 Etagen. Dort war Old Crown fälschlich als „versiegelt“ und damit nicht räumbar markiert.

**Entfallen ganz oder gehen an die kreativen Felder:**
- `DEUTSCH` :70: Anzeige und Erzähler.
- `FELL`, `BEINAMEN`, `AUFTRAGGEBER` :126-130: wandern in `kreativ`. Namen der Sonderrollen kommen aus den Daten.

**Rahmen** (`RAHMEN` :132: Jagd, Kopfgeld, Räumung, Einstieg, Geleit, Bergung) → 3 Bausteine. Geleit und Bergung (BRINGEN) sind Ausbau.

## 8 · Produktlücken, die eine Umsetzung schließen müsste

- **L1 Ortszeile beim Aushang materialisieren.**
  - Heute wird ein Atlasort nur bei einer Kartenmeldung zur Kampagnenzeile (world.js:237-260). Der Elternbereich wird über `p.atlas === address.up` gesucht (:257), also muss die Elternkette existieren.
  - `populationsOf` liest Regionalprofile nur über `places[id].atlas`. Die Markierung `ui/stage/world/projection.js:101-102` bindet nur Orte mit `atlas`.
  - Ohne L1 erfindet huntGround (guild.js:1219-1255) Orte ohne atlas.
- **L2 Regionale Dungeons für die Gilde sichtbar machen.** `dungeonAddress` liefert `guild: []` (regional_dungeons.js:68), also findet `nearDungeons(...,{guild:true})` (guild.js:1713) sie nicht. 10 von 13 Wurzeln wären ohne L2 nicht aushängbar.
- **L3 Ring und Weg.** Sie gibt es nur offline (welt295.mjs aus den UI-Platten); im Produkt fehlt eine Funktion. Für den Ring reicht ein Datenfeld beim Autorenprozess. Reisezeiten fehlen weiter.
- **L4 Lohn als Daten.** rules.json:538/:545 enthalten nur Prosa; welt295 übersetzt sie in Bänder. Das Produkt sollte die Bänder als Zahlen führen. Dabei ist zu entscheiden, ob E 15–17 weniger zahlen darf als F 12–14.
- **STELLEN-Prädikat.** Ein Vertrag auf `slot.role` mit Name müsste aus party_work des Kopfplatzes (living.js:1064) in creditContracts landen. Es braucht keine neue Ereignisart.
- **Datenlücke E.**
  - E-Wahlen in R≤2 (ERLEGEN-Populationen / E-Etagen): Alderwatch 0/1, Crownheart 0/1, Glassmere 9/0, Ashbridge 3/2, Asterhall 2/1, Blackgate 1/1.
  - Die 9 E-Populationen von Glassmere sind nur 3 Arten. Mit der Bindung je Art hängen dort höchstens 3 Jagden; das ist ein Preis von Abweichung 1.
  - Asterhall hat keine F-Etage in R≤2, ist für Räumungen also nur über E erreichbar.
  - Ein E-Brett mit etwa 5 Aushängen braucht weitere Ringe oder mehr E-Daten. Eine Planerregel löst das nicht.

## 9 · Abgleich mit der Arbeitshypothese

**Bestätigt:**
- Ort, Art, Körper, Fenster, Gruppe, Spur, Gefahr, Anzahl, Level, Lohn, XP, Dauer, Bedingung und Markierung sind aus .295 ableitbar.
- Spreizung und Seltenheit entfallen.
- R1 trägt in allen 6 Hallen.
- `machbar` an drei Stellen und ein Zahlweg reichen für die Zuverlässigkeitsliste der drei Bausteine.

**Widersprüche und Einschränkungen:**
1. „Bühnengesetz nur für STELLEN“ (Hyp. §4) ist für Stufe 1 nicht nötig. STELLEN an benannten Sonderrollen ist ein Etagenplatz mit Engine-Ort; ein Bühnenwesen ist das nicht. Erst ein freies Kopfgeld bräuchte das Bühnengesetz.
2. STELLEN trägt im Rang F kaum (0–3 % der Aushänge), obwohl alle 9 F-Etagen und alle 7 E-Etagen eine benannte Sonderrolle haben. Der Grund: STELLEN und RAEUMEN teilen das Ziel `etage:<key>`, und R2 hält fast immer eine Räumung. Bei 2–3 Etagen je Halle konkurriert STELLEN dann in R3 mit 37–84 Jagdwahlen. Erst wo Jagden fehlen, steigt der Anteil (E Ashbridge 25 %). „Drei Bausteine für Stufe 1“ heißt in F praktisch zwei. Mehr STELLEN gäbe es nur über eine eigene Platzregel, und für die fehlt bisher ein Nutzerwunsch.
3. „ERLEGEN: n Mitglieder einer gebundenen Population“ (Hyp. §2): Gezählt wird je Population, gebunden werden sollte je Art (gemessen 22–36 % Doppelarten). Das ist eine Abweichung vom Produkt.
4. „Etwa fünf Aushänge aus Daten“ trägt nur für Rang F. Für E liefern die Daten in R≤2 in 5 von 6 Hallen weniger als 2,5 Aushänge im Mittel (Alderwatch und Crownheart haben dort keine E-Population). Das ist eine Datenlücke, keine Planerregel. In Glassmere verschärft die Bindung je Art sie (9 Populationen, 3 Arten).
5. Der Startauftrag hält „L1–4“ ein, liegt aber nicht überall nahe: In Glassmere liegt er in R2 hinter einem Passweg.
6. Wiederholungen entstehen auch ohne Regel. Dieselbe Art kehrt binnen 7 Tagen in 37–48 % der neuen Aushänge zurück, dieselbe Population in 12–31 %. Ob das stört, ist eine Spielfrage. Eine Frische-Regel ist erst bei einer Nutzerklage begründet.
