# E5 · Adversariale Abschlusskritik der Architekturvereinfachung (E1–E4)

Stand 15.12.2026. Geprüft wurden E1–E4, der Code unter `proto/schlank/`, `proto/tools/welt295.mjs`, `proto/data/welt295.json` und `proto/Schlankes-Brett.html`. Gemessen wurde gegen den Nutzerauftrag (`research/00_USER_BRIEF.md`), die Ergänzung (`research/00b_USER_ERGAENZUNG.md`) und Produkt .295 (`a295/avereth-engine`, A0 `c7958ede`, nur gelesen).
- Pfade ohne Präfix liegen unter `<Arbeitsordner>/`.
- Produktpfade beziehen sich auf `a295/avereth-engine/`.
- `G` steht für `src/v4/guild.js`, `L` für `src/v4/living.js`.

Es gab keine Modell- und keine Netzaufrufe. Produkt und Repo sind unverändert (`git status` beide leer), ebenso `proto/kern`, `proto/brett`, `proto/abenteuer` und `bericht`. Geändert habe ich nur `proto/schlank/kern.mjs`, `kern.test.mjs`, `brett.mjs` und `brett.test.mjs` (§2). Meine Probeskripte liegen in `e5/`.

## 0 · Ergebnis in Kürze

1. **Die Mechanik trägt, mit drei reparierten Fehlern.** Alle Zahlen aus E1 und E2, die ich nachgerechnet habe, reproduzieren sich. Drei kleine Fehler habe ich mit Test behoben, darunter eine falsche Erfüllung: Ein einziges `kill` ohne `pop` zahlte einen STELLEN-Vertrag aus (§2).
2. **Das schlanke Brett ist die alte starre Zusammensetzung.**
   - 74 % der F-Bretter sind genau 1 Räumung + 4 Jagden, 17 % sind 5 Jagden, 100 % bestehen nur aus Kampfbausteinen (`e5/zusammensetzung.mjs`).
   - Das ist wörtlich die Altverteilung „4-hunt/1-clearance or 5-hunt“ (rules.json:543).
   - Der Wunsch „die übrigen Angebote wesentlich freier und kreativer“ (Brief §3) und der ganze Brief §4 („nicht jede Quest benötigt einen Kampf“, Entscheidungen, mehrere Lösungswege) sind in Stufe 1 nicht erfüllt. In E1 §3 fehlen sie ohne Hinweis.
3. **Das größte Zuverlässigkeitsrisiko ist verdeckt.** ERLEGEN zählt nur exakt die Population aus Teilgebiet und Art (kern.mjs:47, Abweichung 3 in E1 §4).
   - Das Produkt zählt bewusst großzügiger: Familie im ganzen Umland (G:351-354, :368-401).
   - Grund dafür waren die Naturtest-Blocker CLAUDE-NAT-01/02: 8 Verträge trotz Engine-Tötungen abgelehnt (`recherche/AVERETH_ARCHITEKTUR_NATURTEST_GEGENREVIEW_CLAUDE.md`:168-189).
   - Die Simulation liefert immer das richtige `pop`. „0 Verstöße“ sagt deshalb nichts über diese Fehlerklasse.
4. **Die vier Entwürfe widersprechen sich im Umfang von Stufe 1.**
   - E1, E2 und E4: drei Bausteine, kein Bühnengesetz, kein REACH.
   - E3: fünf Bausteine (dazu ERREICHEN und BRINGEN-Sache), Bühnengesetz, feste IDs `q.*`, 11 Kernsätze.
   - Der Bericht muss das auflösen (§7).
5. **Es gibt versteckte Regeln ohne Nutzerwunsch, alle klein:**
   - R4 Aushangdauer = Dungeon-Reset (rules.json:740), mit Kappung auf die vorhergesagte Erneuerung,
   - Bindung je Art,
   - Lohninterpolation,
   - Säubern von Datentexten.
   - Keine davon ist schlimm, aber E1 §3 nennt R4 einen „Wunsch“, den der Nutzer so nicht geäußert hat (§6).
6. **Die sechs Fragen der Ergänzung sind beantwortet, aber verteilt.** Schwach belegt sind:
   - Frage 1: Kreativität wandert auf flüchtige Erzählerprosa, die Karte trägt Datenvorlagen (E2 §10).
   - Frage 5: Für Abenteuer reichen drei Bausteine nicht (E3 §2: 0 von 25 Modulen); E1 sagt für das Brett das Gegenteil.

## 1 · Selbst ausgeführt

| Prüfung | Ergebnis vor E5 | nach E5-Korrekturen |
|---|---|---|
| `cd proto && node --test schlank/*.test.mjs` | pass 41/41 | **pass 44/44** (3 neue Tests) |
| Gesamtsuite `node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs` | 776 Tests: 744 pass, 32 todo, 0 fail | **779 Tests: 747 pass, 32 todo, 0 fail** (die 32 todo sind die bekannten v2.2-Befunde) |
| `node schlank/statistik.mjs 20 F` / `20 E` | 0 Verstöße, alle E1-Tabellenwerte identisch | unverändert (die Simulation erneuert pünktlich, §2 K3) |

**Nachgerechnete Zahlen (alle bestätigt):**

| Behauptung | Quelle | eigene Messung |
|---|---|---|
| welt295: 6 Hallen, 115 Teilgebiete, 230 Populationen, 13 Wurzeln, 16 Etagen (9 F, 7 E), 16 Sonderrollen | E1 §1 | identisch; Populationen 218 F, 12 E (3 Arten), wie E4 §0 |
| Spanne > 4 / ≥ 4, Räumung, STELLEN, Wiederholung, Laufzeit | E1 §5 | identisch (planeBrett Ø 0,059 ms) |
| Rang E Aushänge Ø 0,35–3,23 | E1 §5 | identisch |
| Wolf Steam: Anzahl 4, L12, 1.800 XP, 445 Gold | auftrag.test.mjs:11 | 350 + 250 × 3/8 = 443,75 → 445 |
| N-Block Ø 2.079 (1.965–2.323), K-Eingabe Ø 1.932 | E2 §3, §4 | 2.079 (1.965–2.323) und 1.933 (`e5/messe_n.mjs`) |
| Lieferungstext trotz `noDelivery` (S0) | E4 §1a | bestätigt: G:1496 hängt nur an `need.c && deliveryRuleset ≥ 2`, nicht an `noDelivery` (G:1357) |
| 0 von 25 Modulen mit drei Bausteinen | E3 §2 | `verein/audit/stufen_module.txt`: „Stufe 1 streng, mind. ein Vollweg: 1 · rufer_thornfell“ |

## 2 · Reparaturen in `proto/schlank` (Test zuerst, dann Korrektur, Gegenprobe)

| # | Fehler | Ursache | Korrektur | Test | Gegenprobe |
|---|---|---|---|---|---|
| K1 | **Falsche Erfüllung.** Ein `kill` ohne `pop` (etwa ein Etagenwesen) erfüllt einen aktiven STELLEN-Vertrag sofort und zahlt 135 Gold und 600 XP; drei solche Enden erfüllen RÄUMEN. Die Etage bleibt dabei unberührt (`e5/probe_kill.mjs`). | kern.mjs:47 suchte `v.bedingung.pop === e.pop` über alle Vertragsarten; bei RÄUMEN und STELLEN ist `bedingung.pop` undefined, also gilt `undefined === undefined`. | `v.art === 'ERLEGEN'` in den Filter (kern.mjs:46-47) | kern.test.mjs:57 | ohne Korrektur `fail 1` |
| K2 | **Irreführender Fortschritt.** Haben Kompanien Kopf und Mehrheit, kann er in dieser Instanz nichts mehr gutgeschrieben bekommen; `machbar` lehnt einen neuen Aushang mit `kompanien_zu_weit` ab. Der laufende Vertrag zeigte trotzdem „0/3 Plätze von ihm, Instanz 1“, er hätte also umsonst weitergekämpft (Brief §6 „unklare Bedingungen“, §7 „verständliche Fortschrittsanzeige“). | `ansicht` kannte nur „geräumt durch Kompanie“ (kern.mjs:119). | `v.art === 'RAEUMEN' && !f.geraeumt && !raeumbar(f, d)` zeigt „…gilt ab Instanz n+1“ (kern.mjs:119-120). Mein erster Entwurf ohne `!f.geraeumt` hätte eine eigene Räumung als „Kompanie“ angezeigt; der Test prüft das jetzt mit. | kern.test.mjs:131 | ohne Korrektur `fail 1` |
| K3 | **Räumung verschwindet bei überfälliger Erneuerung.** Ohne Erneuerungsereignis hängt ab Tag 4 keine Räumung mehr aus, obwohl die Instanz läuft und räumbar ist: 91,7 % „0 Räumung + 5 Jagden“. Im Produkt wird ein Reset zurückgestellt, solange er auf der Etage steht (E1 §4 Nr. 8), und zählt in Minuten. | brett.mjs:32 kappte `bisTag` auf `seit + reset_tage − 1`. Das ist eine Vorhersage statt des Zustands; liegt sie in der Vergangenheit, ist der Aushang schon beim Posten `abgelaufen`. | `ende = Math.max(tag, …)` (brett.mjs:31-32) | brett.test.mjs:99 | ohne Korrektur `fail 1` |

- `kern.mjs` hat jetzt 128 statt 126 Zeilen, `brett.mjs` 54 statt 53.
- **Schlankes-Brett.html** bettet noch den alten `kern.mjs` ein (`tools/baue_schlank_html.mjs:272`). Die Demo erzeugt keine Enden ohne `pop`, ihr Verhalten ist also gleich. Neu bauen mit `node tools/baue_schlank_html.mjs`; das habe ich nicht getan, weil die Datei außerhalb von `proto/schlank` liegt.
- **Lehre für E1 §6:** Die Gegenprobe mit 23 Mutationen fand K1–K3 nicht, weil sie nur Mutationen am vorhandenen Code prüft. K1 ist ein fehlender Filter, K3 tritt nur auf, wenn Simulation und Produkt voneinander abweichen.

## 3 · Frage 1: Sind die sechs Fragen der Ergänzung vollständig und belegt beantwortet?

| Frage (00b) | Antwort der Entwürfe | Belege | Stärke | Was fehlt |
|---|---|---|---|---|
| 1 Was muss das Modell kreativ erzeugen? | Am Brett nur titel, auftraggeber, anlass; bei N gar nichts auf der Karte, die Stimme liegt in der Lese-Prosa | E1 §0, auftrag.mjs:58; E2 §0, §6; E4 §1b | **mittel** | Die Ergänzung will Modellkapazität „für kreative Abenteuer“. Stufe 1 gibt dem Modell nur Stimme. Wo die Abenteuer entstehen, beantwortet nur E4 indirekt: QUEST FRICTION und LB#23/#24 bleiben „Leitgedanke“ (E4 §4 N4, §5 L2). Ob Jagden damit spielenswert werden, ist ungeprüft. E2 §10 sagt selbst: „N allein gibt keine kreativen Karten.“ |
| 2 Was leitet die Engine ab? | Ort, Ring/Weg, Art, Körper, Fenster, Gruppe, Spur, Gefahr, Anzahl, Level, qtype, Lohn, XP, Dauer, Bedingung, Markierung | E1 §2 (Tabelle mit Quellen), auftrag.test.mjs | **hoch** für Daten | Vier Ableitungen sind neue Entwurfsformeln, keine Produktdaten (§6): Questlevel = Fensteruntergrenze, Anzahl = round(Ø Gruppe), Lohn linear im Band mit Bandende/Bandmitte, Ring R0–R2. Dazu kommen die Lücken L1–L4 (E1 §8), ohne die das Produkt die Ableitung nicht kann. |
| 3 Welche JSON-Felder sind redundant? | Alle Brettfelder außer den kreativen; Extractor-Typen quest.ready/close/progress/offer usw. | E4 §1b, §3 (mit Zeichen) | **mittel–hoch** | Es fehlt eine Liste je Feld für den gespeicherten Vertrag. Der schlanke Vertrag selbst ist redundant: `anzahl` = `bedingung.anzahl`, `ziel` neben `bedingung.pop/etage`, die Prosa in `dauer` und `vorlage`, und `bedingung.text` enthält Codeverweise wie „(living.js:1072-1075)“ (auftrag.mjs:75, :87), die die Demo als Spielertext zeigt. |
| 4 Welche Regeln werden überflüssig? | Brettprompt 13.403 Z., ≈82.600 Z. Brett-Code, 45 Prüf- und Reparaturstellen, Planer 9 → 4 Regeln, Kern 31 → 10–11 Kernsätze | E4 §1–§6 (Zeichen gemessen), E3 §1, E1 §7 | **hoch** | Die S0-Liste setzt voraus, dass CONTRACT_SINCE angehoben wird (E4 N11) und dass es keine Altspielstände gibt. Produkttests liefen nicht (E4 §10). |
| 5 Wenige gemeinsame Grundbausteine? | E1: drei (ERLEGEN, RÄUMEN, STELLEN). E3: Abenteuer brauchen ERREICHEN und BRINGEN, 0 von 25 Modulen kommen mit drei aus | E1 §2, E3 §2 | **widersprüchlich** | Das Produkt hat schon vier gemeinsame Bausteine: REACH, RECOVER, DEFEAT, CLEAR (contract_terms.js:29). Die schlanke Stufe 1 verwendet davon zwei und fügt STELLEN hinzu. Eine Synthese fehlt (§7, §4.4). |
| 6 Ungültige Generierungen und Reparaturen vermeiden? | N und O: kein Aufruf, also kein ungültiges Brett; K: totaler Parser (Fuzz mit 12.000 Fällen) | E2 §4, §9; V4: 46 % zweite Aufrufe | **hoch** für das Brett | Die Fehlerklasse verschiebt sich von ungültigem JSON zu Prosa, die der Karte widerspricht, und zu erfundenen Aushängen in der Lese-Prosa. Beides ist nicht gemessen (E2 §8 als todo). Der Wächter `guild_listing` muss bleiben (E4 W5). |

**Fazit:** Jede Frage ist irgendwo beantwortet. Keine Datei beantwortet alle sechs, und Frage 1 und Frage 5 widersprechen sich zwischen E1/E2 und E3. Der Bericht braucht diese Tabelle als Synthese.

## 4 · Frage 2: Brettwünsche und Zuverlässigkeitsliste

### 4.1 Brettwünsche (Brief §3)

| Wunsch | Stand schlank | Beleg |
|---|---|---|
| Räumung, wenn im Zyklus räumbar | F 98–100 %, Asterhall 0 % (keine F-Etage in R≤2). Nach K3 auch bei überfälliger Erneuerung. **Lücke:** Old Crown 2 (E) liegt hinter einem Siegel, das erst die Räumung von Ebene 1 löst (L:846-858). Die Karte sagt das nicht, die Simulation lässt Kompanien das Siegel ignorieren (L:1028). | statistik.mjs; welt295 `versiegelt_nach_unten` |
| ≥ 1 weiterer Kampf | F immer. In E bestehen 33 % der Bretter nur aus einer Räumung (Alderwatch, Crownheart). statistik.mjs:64-65 zählt das nicht als Verstoß (`kampfFrei`), daher die „0 Verstöße“. | `e5/zusammensetzung.mjs E` |
| **Übrige Angebote freier und kreativer** | **nicht erfüllt**: 100 % Kampfbausteine, Datentitel unter N | §0 Nr. 2 |
| Etwa fünf | F 5,00. E 0,35–3,23 wegen des Radius R≤2. Atlasweit gibt es 118 Profile 15–17 und 45 Profile 18–21 (V3_WELTDATEN.md:41); weitere Ringe würden helfen. | E1 §5 |
| Größere Levelvarianz | F: Spanne > 4 bei 64–90 %, ohne Regel. E gering (0–4,8). | statistik.mjs |
| Erstes Brett: Kampf L1–4, „sinnvoll bewältigbar“ | L1–4 ja, in allen Hallen. „Bewältigbar“ ist **unbelegt**: Kein Start erfüllt die Produktschwelle introAnchor HP ≤ 35, ATK ≤ 10 (G:1261). Blackgate startet mit grain imp, Körper goblin, HP 45/ATK 11, obwohl in R1 river slime liegt (HP 36/ATK 8). Glassmere hätte slate crow (HP 18/ATK 7) in R2. | `node -e` über welt295 (§5) |
| Keine Anpassung an die Spielerstufe | ja (brett.test.mjs:38). Folge: Nach Tag 1 hat in Ashbridge und Blackgate nur jedes zweite Brett eine Jagd ab Stufe ≤ 3 (49 %, sonst 72–93 %). | `e5/einstieg.mjs` |
| Nie Geräumtes, Fremdräumung, angenommene Aufträge, Clear-Credit | ja (machbar an drei Stellen; Tests kern.test.mjs:108-150, :221, brett.test.mjs:76-97) | — |
| Angebotswechsel, Erneuerung | R4 rollierend, 3 bzw. 4 Tage. Abweichung vom Produkt (Tagesbrett, G:2243-2246) und vom Lorebook #28 (E4 W7) | §6 |

### 4.2 Zuverlässigkeitsliste (Brief §6)

| Fehlerklasse | Stand | Einschränkung |
|---|---|---|
| fälschlich erfüllt | Tests kern.test.mjs:28-79; erzählte Ereignisse werden immer abgelehnt | Lücke K1 war offen, jetzt behoben |
| **nicht erkannte Erfüllung** | Tests nur für den Fall, dass das Ereignis die richtige Population trägt | **offen und groß**: Die Zählung nach exakter Population verschärft die Produktregel (Familie + Umland, G:351-354), die nach CLAUDE-NAT-01/02 entstanden ist. 47 von 120 Kombinationen aus Art und Landschaft liegen in mehreren Teilgebieten; ein Wolf im Nachbarteilgebiet zählt schlank nicht. |
| unklare Bedingung | `bedingung.text`, Legende TERMS (stimme.mjs:99-104) | K2 behoben; Siegel von Old Crown 2 fehlt auf der Karte; Widerspruch Prosa/Karte unter N ungemessen |
| Questgegenstände, RECOVER | **nicht behandelt** in E1/E2; E3 §3.4 (SACHE = Zustand bei Abgabe), E4 E16 („Stufe 1b“) | Im Produkt ist der Fund erzählt (E4 §0). Zuverlässig wird er erst mit dem Bühnengesetz. |
| Mehrfachbuchung | ein Zahlweg, Tests kern.test.mjs:161-182 | — |
| Fremdräumung und Zyklen | ja | Erneuerung je Etage statt je Wurzel; Siegel und Zurückstellen nicht modelliert (E1 §4 Nr. 7–8) |
| Edit, Swipe, Regenerate, Reload | Faltung über das Log, Tests kern.test.mjs:183-219 | passt zu revisions.js:1-2 (Ereignisse je Antwort). Produktanbindung ungeprüft. |

### 4.3 Still weggefallen

1. „Übrige Angebote freier und kreativer“ (Brief §3).
2. Der ganze Brief §4:
   - Rettung, Expedition, besetzte Ruinen, Schutz, Eskorte, Überfall, Untersuchung,
   - mehrstufige Abenteuer und Folgeaufträge, seltene Missionen,
   - mehrere Lösungswege, „nicht jede Quest benötigt einen Kampf“.
3. Brief §5:
   - Die **Eskortenrouten** des Atlas (projection.js:36-216, ESCORT entlang vermessener Straßen) nutzt kein Entwurf.
   - Questmarker gibt es nur über `markierung.atlas`, und das erst nach L1.
4. Brief §6: RECOVER (siehe 4.2).
5. Brief §7: seltene Aufträge und besondere Anreize. Die Seltenheit ist als Regel gestrichen, aber nicht durch Daten ersetzt.

### 4.4 Wie sie ohne großes Regelwerk kommen können (Vorschlag für den Bericht)

- **Ein Abenteuerplatz statt eines Regelwerks.**
  - Der Planer füllt einen der etwa fünf Plätze aus einer Modulbibliothek. Die Module werden offline geschrieben und gelintet, wie O in E2 §5.
  - Er nimmt nur Module, deren Bausteine die Engine schon kann (E3 §4 Empfehlung 6). Passt keines, bleibt es eine Jagd wie heute.
  - Es braucht keine Quote und keine neue Planerregel, nur einen Fähigkeitsfilter.
- **Reihenfolge nach vorhandenen Produktbausteinen:**
  - REACH und RECOVER gibt es schon (contract_terms.js:29, objectives.js:4-10).
  - Neu sind nur das einfache Bühnengesetz (die Engine setzt Ding oder Wesen am Engine-Ort, E3 Satz 3) und STELLEN im Freien.
  - Damit gehen Bergung, Untersuchung mit Beweisstück, Rettung (Person bringen) und Kopfgeld im Freien. Mit BRINGEN sind 17 Module spielbar, ohne nur 9 (E3 §2).
  - REACH nur als Auslöser, nie als ganzer Auftrag. Das Aufsuchen allein findet der Nutzer langweilig.
- **„Nicht immer Kampf“ und mehrere Lösungswege ohne Wortbruch-Logik:**
  - Die Ausgänge, die das Produkt schon kennt, reichen: tot, geflohen, `surrendered_to` (L:317), Ding in der Hand.
  - Lohn je Ausgang steht als Daten im Modul (E3 Satz 9). WAHL kommt erst mit Bedarf (E3 Stufe 3).
- **Geleit:**
  - Die Straßen und Halte, die welt295 schon liest (`hallen[].umgebung.via/bis/halte`), sind dieselben Daten wie die Eskortenrouten des Atlas.
  - Geleit = Ankunft am Halt, die Person lebt und folgt (E3 Stufe 2).
- **Selten und lohnend:** als Datenfeld des Moduls (Gewicht), nicht als Quote.

## 5 · Frage 3: Schwächer belegt als formuliert

| Behauptung | Ort | warum schwächer | was es belegen würde |
|---|---|---|---|
| „0 Verstöße bei 3.600 Brettern“ | E1 §0, §5 | Das Orakel ist eigenständig, die Simulation ist ideal: Kills tragen immer das richtige `pop` (statistik.mjs:73), höchstens ein aktiver Vertrag (:81), Kompanien ohne Siegel, pünktliche Erneuerung (:26), eine Halle je Lauf (artweite Bindung über Hallen ungemessen). K1 und K3 fielen deshalb nicht auf. | Simulation mit falschem oder fehlendem `pop`, Nachbarteilgebiet, verspäteter Erneuerung, mehreren aktiven Verträgen und zwei Hallen |
| „Bindung je Art macht huntAllocation überflüssig“ | E1 §0, §4, auftrag.mjs:45-48 | Das trägt nur zusammen mit Abweichung 3 (exaktes `pop`). Dann genügt auch die Bindung je Population, weil jedes Ende genau eine Population trifft. Mit Produktzählung (Familie, G:368-401) teilen sich in jeder Halle 4–5 Körper mehrere Arten (z. B. river/husk/resin slime). Die Allokation bliebe nötig. | Produktprobe: zwei aktive Jagden derselben Familie, ein Ende |
| „STELLEN ohne neue Mechanik“ | E1 §2 | Es braucht ein neues Prädikat in creditContracts (E1 §8) und die Entscheidung, ob Sonderrollennamen Gildenwissen sind (E4 N7). E3 §6 Nr. 3 nennt STELLEN „den einzigen Baustein mit neuer Mechanik“, mit einer anderen Definition (§7). | Begriff festlegen |
| Startauftrag „sinnvoll bewältigbar“ | E1 §3, brett.test.mjs:28 | Geprüft wird nur das Fenster ≤ 4. Keine Kampfprobe; die Produktschwelle (G:1261) erfüllt keiner, Blackgate liegt deutlich darüber. CLAUDE-NAT-03 meldet ein Tier mit mehr HP als der Spielercharakter. | Offline-Kampfprobe L1 gegen slime, goblin, raptor mit der Produktkampfregel |
| „INTRO_HABITAT unerfüllbar, weil slime HP 36“ | E1 §3 | Das Ergebnis stimmt, die Begründung ist unvollständig: slate crow erfüllt die Körperschwelle (HP 18/ATK 7), scheitert aber am verlangten Fenster 1–1 (G:1276, INTRO_HABITAT :1281). | — |
| K kostet 40–52 s | E2 §4 | Die Regression r = 0,44 stammt aus Bretthaufrufen mit 13.400 Zeichen Prompt. Der feste Anteil von 26 s gilt nicht sicher für einen Aufruf mit 1.900 Zeichen. Ein Abruf im Hintergrund bei Ankunft oder Tageswechsel (runtime.js arrivalBoard, laut G:2241) ist nicht betrachtet. Das Urteil „N für Stufe 1“ bleibt richtig, weil es keinen Bedarf für K gibt, aber nicht wegen dieser Zahl. | Messung eines kurzen Kreativaufrufs (kostet Geld, nur mit Freigabe) |
| N = 49 % des heutigen Lese-Blocks; Lesezug +0–6 s | E2 §0, §8 | hochgerechnet aus einer Probe mit 2 Aushängen [M/S]; die Sekunden sind geschätzt | Spieltest E2 §8 |
| „Bühnengesetz in Stufe 1 unnötig“ | E1 §9 Nr. 1, E4 §8 | Das gilt nur für die Kampf-Stufe 1. Für Bergung und Rettung braucht es das Gesetz (E3 §6 Nr. 5); RECOVER bleibt sonst ein erzählter Fund. | — |
| BRINGEN „in 24 von 25 Modulen“ als Bedarf | E3 §0 Nr. 4 | Das misst den alten Modulkatalog, der für v2.2 geschrieben wurde, nicht den Spielerbedarf. Der Brief §4 stützt BRINGEN trotzdem (Rettung, Eskorte). | — |
| Lohn „mit Quelle“ | E1 §2, auftrag.mjs:19-24 | rules.json:545 ist Prosa („guidelines, not validation limits“). Linearer Anteil, Bandende für RÄUMEN und Bandmitte für STELLEN sind neue Festlegungen. Folge: 3 Begegnungen einer Etage zahlen 180, 4 cleft wolves 445; E 15–17 zahlt weniger als F 12–14. | Nutzerentscheidung Lohnbänder (L4) |
| Rang E „Datenlücke“ | E1 §5, §8 | richtig, aber nur bei Radius R≤2. Atlasweit gibt es viele E-Profile (V3_WELTDATEN.md:41). Ein rangabhängiger Radius wäre ein Datenparameter, keine Planerregel. | `wahlen` mit R≤3/4 für E |

## 6 · Frage 4: Versteckte Sonderregeln und Validatoren

| Regel | Ort | Nutzerwunsch? | Einschätzung |
|---|---|---|---|
| **R4 Aushang hängt einen „Takt“ = `reset_days_by_rank`** | brett.mjs:24, :33; E1 §3 | **nein.** „Rollierend mit Ablauf“ steht nicht im Brief (grep). rules.json:740 ist der Dungeon-Reset. Der Brief fragt nur nach „geeigneten Lösungen für Angebotswechsel“. | Das ist eine Entwurfsentscheidung. Die Nullvariante wäre das Tagesbrett des Produkts (G:2243-2246) ohne neue Regel und ohne Lorebook-Änderung. Beide Varianten dem Nutzer vorlegen. |
| R4-Kappung auf die vorhergesagte Instanz | brett.mjs:31-33 | nein | Sie war die Ursache von K3. Nach der Korrektur ist sie harmlos. Ganz streichen ginge auch, denn ein RÄUMEN-Vertrag gilt für jede Instanz und `machbar` deckt Geräumtes ab. |
| Bindung je Art statt je Population | auftrag.mjs:49 | nein; begründet mit einer selbst gewählten Kennzahl (gleiche Art doppelt) | Spielerisch plausibel, kostet aber E-Angebot (Glassmere höchstens 3 Jagden) und bindet hallenübergreifend (ungemessen). Als Entscheidung ausweisen, nicht als Vereinfachung. |
| Exakte Population als Zählschlüssel | kern.mjs:47 | nein | **Rückschritt gegenüber dem Produkt** (§4.2). Einfacher und sicherer: wie das Produkt zählen (Art bzw. Familie in der Landschaft), Karte und HUD nennen die Landschaft. |
| Questlevel = Fensteruntergrenze, Anzahl = round(Ø), Lohn linear | auftrag.mjs:40, :43, :52, :73, :85 | nein, aber nötig, weil das Modell diese Felder nicht mehr setzt | in Ordnung; als „neue Formeln“ kennzeichnen (E4 N2, N3 tun das) |
| R1 „nächster Ring“ vor „schwächster Körper“ | brett.mjs:39-43 | Teilweise: Der Wunsch heißt „bewältigbar“, nicht „nah“. | Ein anderer Sortierschlüssel, keine neue Regel: zuerst die geringste HP unter Fenster ≤ 4, dann der Ring. Das entschärft Blackgate und Glassmere. |
| `saeubere` und GRENZE auf Datentexte zur Laufzeit | stimme.mjs:87-88 | nein | Prüft vertrauenswürdige Engine-Daten. Bei N unnötig, nur für K und O sinnvoll. |
| K-Parser (≈ 90 Zeilen), O-Lint (Ziffern, Mechanikwörter) | stimme.mjs:132-224, stimme.test.mjs:240-271 | nein | E2 empfiehlt sie selbst nur als Reserve. Nicht in Stufe 1 übernehmen. |
| Erzählerregeln doppelt: REGEL_N 444 Z. (E2) und R1 244 Z. + R3 175 Z. (E4) | stimme.mjs:96; E4 §7 | ja (Vertrag) | Inhaltlich überlappend. Eine Fassung wählen, sonst steht dieselbe Regel zweimal im Erzählkontext. |
| `q.*`-Reservierung, Ausgang e2 | E3 §4 Satz 2, 5 | nein für Kampf-Stufe 1 | E4 W4 widerlegt `q.*`. e2 ist erst mit Bühnenwesen nötig; Etagenköpfe nutzen DONE des Produkts (L:317). |
| `machbar` auch beim `aushang`-Fold | kern.mjs:30 | ja (nie Geräumtes) | Doppelt zur Planerprüfung (brett.mjs:34), aber billig und schützt die Faltung. Bleibt. |

**Kein neuer Validator für Modellausgaben in Stufe 1, wenn N gewählt wird.** Das erfüllt die Ergänzung. Neu sind kleine Entwurfsformeln und R4, die als Entscheidungen ausgewiesen werden müssen.

## 7 · Widersprüche zwischen den Entwürfen (Entscheidungsbedarf für den Bericht)

| Punkt | E1/E2/E4 | E3 | Vorschlag |
|---|---|---|---|
| Umfang Stufe 1 | ERLEGEN, RÄUMEN, STELLEN (Etagenkopf); kein REACH, kein Bühnengesetz (E4 §8) | dazu ERREICHEN als Auslöser und BRINGEN-Sache, Bühnengesetz, 11 Kernsätze, ≈ 300 Zeilen (E3 §4) | **Stufe 1a** = E1 (Brett ohne Aufruf, behebt die Wartezeit sofort). **Stufe 1b** = ein Abenteuerplatz mit REACH + RECOVER + einfachem Bühnengesetz (§4.4). Dem Nutzer offen sagen, dass 1a den Kreativwunsch noch nicht erfüllt. |
| STELLEN | Kopfplatz einer Etage, Produktslots, „ohne neue Mechanik“ | Bühnenwesen im Freien, „einziger Baustein mit neuer Mechanik“ | zwei Namen: STELLEN-Etage (1a) und STELLEN-Freien (1b) |
| `q.*`-IDs | unnötig (E4 W4) | Kernsatz 2 | erst mit Bühnengesetz (1b), dann mit Atlas-Präfixen (V7) |
| Erzählerregel | REGEL_N (E2) vs. R1 + R3 (E4) | — | eine Fassung |
| BRINGEN | „später“ (E1 §7), „Stufe 1b“ (E4 E16) | Stufe 1 | wie Zeile 1 |
| Zählung ERLEGEN | exakte Population (E1) | „Karte, Bühne und Schalter zählen gleich“ (E3 Satz 6, R14) | Produktzählung beibehalten, Karte nennt die Landschaft (§6) |

## 8 · Empfehlungen für den Bericht

1. Die Brettvereinfachung (kein Brettaufruf, 4 Planerregeln, ein Zahlweg) als belegt darstellen, **mit** den Grenzen aus §5. Die Zahl „0 Verstöße“ nur als Selbstkonsistenz bezeichnen.
2. Offen sagen: Stufe 1a liefert die alte Zusammensetzung 1 Räumung + 4 Jagden und erfüllt den Kreativwunsch nicht. Den Abenteuerplatz (§4.4) als Weg ohne Regelwerk vorschlagen.
3. ERLEGEN-Zählung nicht verschärfen. CLAUDE-NAT-01/02 zitieren.
4. R4 und die Bindung je Art als Nutzerentscheidungen vorlegen, mit der Nullvariante (Tagesbrett, Bindung je Population).
5. Für den Startauftrag erst den schwächsten Körper, dann den Ring; eine Offline-Kampfprobe vor jeder Behauptung „bewältigbar“.
6. Den Stufenwiderspruch E1/E3 als eine Entscheidung formulieren, nicht als zwei Empfehlungen nebeneinander.

## 9 · Offen

- Kampfprobe Startauftrag (Produktkampf, offline, ohne Modell).
- Simulation mit falschem oder Nachbar-`pop`, verspäteter Erneuerung, mehreren aktiven Verträgen und zwei Hallen.
- Siegel von Old Crown 2 auf der Karte („erst Ebene 1“) und in der Kompanie-Simulation.
- `bedingung.text` ohne Codeverweise (auftrag.mjs:75, :87). Kosmetisch; ich habe es nicht geändert, weil sonst die Demo-HTML vom Code abweicht.
- Einstiegsphase: In Ashbridge und Blackgate hat nach Tag 1 nur jedes zweite Brett eine Jagd ab Stufe ≤ 3. Ob das stört, ist eine Spielfrage.
- Schlankes-Brett.html neu bauen (§2).
- Alle Spieltests aus E2 §8 (brauchen Modellaufrufe, also Freigabe).

## Dateien

- Geändert:
  - `proto/schlank/kern.mjs` (K1, K2),
  - `proto/schlank/kern.test.mjs` (+2 Tests, :57, :131),
  - `proto/schlank/brett.mjs` (K3),
  - `proto/schlank/brett.test.mjs` (+1 Test, :99).
- Sicherung des Vorzustands: `e5/kern.mjs.vorher`, `e5/kern.test.mjs.vorher`, `e5/brett.mjs.vorher`, `e5/brett.test.mjs.vorher`.
- Probeskripte:
  - `e5/probe_kill.mjs` (K1),
  - `e5/probe_ansicht.mjs` (K2),
  - `e5/zusammensetzung.mjs [F|E]` (Brettzusammensetzung),
  - `e5/einstieg.mjs` (leichte Jagden nach Tag 1),
  - `e5/messe_n.mjs` (N- und K-Größen).
