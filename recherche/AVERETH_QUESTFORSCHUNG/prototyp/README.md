# Prototyp · Schlanke Questarchitektur und Ausbau-Prototyp

Isolierter Forschungsprototyp in reinem JavaScript. Er braucht Node 20 oder neuer (geprüft mit Node 22) und keine Abhängigkeiten. Er ist kein Produktcode. Er ruft kein Modell und kein Netz auf und ändert nichts am Produkt.

Der Ordner hat zwei Teile:

| Teil | Ordner | Rolle | Kapitel |
|---|---|---|---|
| **Schlanker Prototyp** | [`schlank/`](schlank/) | **empfohlene Linie**: Brett ohne Modellaufruf (Stufe 1a) und Abenteuerplatz (Stufe 1b) auf Daten aus Produkt .295 | [07](../07_VEREINFACHUNG.md), [04](../04_GILDENBRETT.md) |
| **Ausbau-Prototyp** | [`kern/`](kern/), [`brett/`](brett/), [`abenteuer/`](abenteuer/) | Erfüllungskern v2.2 mit 31 Regeln, früher Brettplaner, 25 Abenteuermodule. **Prüfstand und Ausbaukatalog**, wird nicht ins Produkt portiert | [03](../03_ERFUELLUNGSKERN.md), [05](../05_ABENTEUER.md) |

**Lesehilfe für Kürzel.** P1 bis P4 sind die vier Planerregeln des schlanken Bretts (in älteren Notizen R1 bis R4). T1, T2, T3 und T5 sind die Mindesttexte für Erzähler und Lorebook ([07](../07_VEREINFACHUNG.md) §6.8; eine Nummer 4 gibt es nicht). R0 bis R4 sind Ringe, also der Abstand eines Orts zur Halle. R1 bis R31 sind die Regeln des Ausbau-Kerns `kern/kern.mjs`.

Das Brett der Stufe 1a (`auftrag`, `brett`, `kern`, `stimme`, `statistik`) braucht nur `data/welt295.json`. Der Abenteuerplatz der Stufe 1b hat drei Abhängigkeiten außerhalb von `schlank/`:

| Abhängigkeit | Wer braucht sie | Was ohne sie geschieht |
|---|---|---|
| Module in `abenteuer/` | `abenteuerplatz.mjs` liest sie als Bibliothek | kein Modul auf dem Brett |
| `kern/kern.mjs` | `abenteuerplatz.test.mjs` spielt Rahmen damit durch | – (wird mitkopiert) |
| Checkout von Produkt .295 | `abenteuerplatz.mjs` liest Atlas und Lebensräume (`src/v4/geography_data.js`, `src/v4/habitats.js`, `content/*.json`) für die Verankerung | `ladeAtlas` gibt `null` zurück; `statistik1b.mjs` meldet „Atlas FEHLT“; zwei Tests werden mit Grund übersprungen |

**Pfad zum .295-Checkout.** `schlank/abenteuerplatz.mjs` liest ihn aus der Umgebungsvariable `A295`. Ohne sie gilt ein fester Standardpfad. In dieser Kopie ist das der Platzhalter `<A0-Checkout .295>`, also kein Checkout. Der Pfad zeigt auf den Ordner `avereth-engine`. Auch `tools/welt295.mjs` liest `A295`, wenn kein Pfad als Argument kommt.

```bash
A295=/pfad/zu/avereth-engine node --test schlank/*.test.mjs
```

## Schlanker Prototyp `schlank/`

Daten: [`data/welt295.json`](data/README.md), gelesen aus Produkt .295 (A0 `c7958ede`).

| Datei | Zeilen | Inhalt |
|---|---|---|
| `auftrag.mjs` | 126 | leitet aus `{Baustein, Ziel, Anzahl?}` einen ganzen Auftrag ab: Ort, Ring und Weg, Wesen, Anzahl, Questlevel, Lohn, XP, Dauer, Bedingung, Markierung. Dazu `wahlen` (alle Möglichkeiten einer Halle bis zum Radius), `siegelVon` und `halte` („1 Halt“, sonst „n Halte“) |
| `brett.mjs` | 63 | `planeBrett` mit vier Planerregeln: P1 erstes Brett mit einem überschaubaren Kampf, P2 eine Räumung, P3 Auffüllen auf etwa 5, P4 Angebotswechsel (Tagesbrett wie im Produkt oder rollierend). Keine Spielerstufe, kein Zufallszustand |
| `kern.mjs` | 167 | Faltung des Ereignislogs; `machbar` bei Aushang, Anzeige und Annahme; ERLEGEN zählt wie das Produkt (Familie, Landschaft, Fenster, eigenes Engine-Kampfende) mit Zuteilung auf höchstens einen Vertrag; Räumung mit Fremdräumung, Erneuerung und Siegel; ein Zahlweg; Swipe, Edit, Reload |
| `stimme.mjs` | 288 | Stimme der Aushänge: Gerüst und Datenrückfall; **N** (Erzählerblock im Lesezug, Regel = Mindesttexte T1 und T3), **K** (Kreativaufruf mit totalem Parser, Systemtext = T2, Reserve), **O** (Hakenpakete mit Lint) |
| `brett1b.mjs` | 52 | Abenteuerplatz: ruft `planeBrett` unverändert auf und ersetzt höchstens einen neuen Jagdplatz durch ein Modul oder einen Engine-Rahmen |
| `abenteuerplatz.mjs` | 510 | Bausteine je Stufe und Fähigkeitsfilter, Verankerung der Module in .295, Engine-Rahmen `{rahmen, ort, ziel}`, Abenteuerbuch; Pfad `A295` |
| `demo.mjs` | 228 | Bausteine der Seite `Schlankes-Brett.html`: Einbettung des Abenteuerplatzes als JSON, Ableitung einer Abenteuerkarte, Ereignisprobe gegen den Kern. Enthält keine eigene Spielregel |
| `statistik.mjs` | 203 | Simulation 6 Hallen × Saaten × 30 Tage mit einem vom Kern unabhängigen Orakel |
| `statistik1b.mjs` | 279 | Messung des Abenteuerplatzes: Module je Stufe, Verankerung, Rahmen, Simulation, Beispielbretter; Schalter `--radius-e N`, `--ohne bergung` und `--baustein B=ST` für die Nachmessung E10 |
| `*.test.mjs` | – | 84 Tests: `auftrag` 11, `brett` 12, `kern` 23, `stimme` 9, `abenteuerplatz` 13, `demo` 9, `statistik1b` 7 |

## Ausbau-Prototyp

| Ordner | Inhalt |
|---|---|
| [`kern/`](kern/) | `kern.mjs` Erfüllungskern v2.2 (Falten, Revisionen, vier Prüffragen, Bühne, Erfüllbarkeit, Abgabe, Regeln R1–R31) · `kern.test.mjs` Fehlerklassen- und Regeltests · `kern_v21.angriff.test.mjs`, `kern_v22.angriff.test.mjs` unabhängige Angriffe auf die Kernumbauten · `beispiele.mjs` Referenzverträge |
| [`brett/`](brett/) | `planer.mjs` früher Brettplaner mit Plätzen und Rahmen (9 Regeln; im schlanken Prototyp auf P1–P4 reduziert) · `lagen.mjs` leichte Lagen · `simulation.mjs` Kampagnensimulation · `planer.test.mjs`, `lagen.test.mjs` · `ui.js` Oberfläche von `Gildenbrett.html` · `probe.mjs` Startbretter aller Hallen |
| [`abenteuer/`](abenteuer/) | je Abenteuer `<id>.mjs` (Modul), `<id>.test.mjs` (Pflichttests), `<id>.md` (Beschreibung) und, wo vorhanden, `<id>.angriff.test.mjs` (Red Team); 25 Module |
| [`FORMAT.md`](FORMAT.md) | verbindliches Abenteuerformat: Leitsätze, Stufe und Lohn, Vertrag, Ereignisse, Modul, Pflichttests, Beschreibung |
| [`KATALOG.md`](KATALOG.md) | erzeugter Gesamtkatalog: alle Module, Bausteine, Kanonfragen, Engine-Notizen, Verteilung |

Der Ausbau-Prototyp liest den **historischen** Weltauszug `data/welt.json` (Build .292 und 3C-Forschungsdaten). Seine Zahlen zu Orten und Gefahrgraden gelten nicht für .295.

## Werkzeuge `tools/`

| Datei | Zweck |
|---|---|
| `welt295.mjs` | liest Produkt .295 nur lesend und schreibt `data/welt295.json` mit Herkunft Datei:Zeile |
| `baue_schlank_html.mjs` | baut `Schlankes-Brett.html` und gibt Messwerte der Stimmen N, K und O als JSON aus. Liest zur Bauzeit Bibliothek und Atlas für Stufe 1b und bettet sie ein |
| `module_merkmale.mjs` | Audit-Skript des Kernaudits E3 (Kopie aus `verein/audit/`). Zählt Merkmale der Module; Test 2 in `schlank/abenteuerplatz.test.mjs` vergleicht den Fähigkeitsfilter damit |
| `varianten.mjs`, `wache_alt.txt`, `wache_neu.txt` | Prüfstand „Variante vor jeder Regel“ des Kernaudits E3 (Kopie aus `verein/audit/`): probt einfachere Kernregeln gegen alle Kern- und Modultests, siehe unten |
| `durchgang_rahmen.mjs` | Durchgang eines Rahmens der Stufe 1b Zug für Zug im Kern v2.2, mit und ohne Ausgang e2 ([04 §10.6](../04_GILDENBRETT.md)); braucht den Checkout von .295: `A295=<Checkout> node tools/durchgang_rahmen.mjs` |
| `extract.mjs` | **historisch:** schrieb `data/welt.json` aus Build .292 und 3C-Daten |
| `baue_html.mjs` | baut `Gildenbrett.html` (Ausbau-Prototyp) |
| `autopilot.mjs`, `autopilot.test.mjs` | löst jeden Weg jeder Fassung nur mit Engine-Befehlen und prüft den Lohn |
| `beispielbretter.mjs`, `katalog.mjs`, `statistik.mjs`, `kampagnen.mjs`, `durchgang.mjs` | Berichtstabellen des Ausbau-Prototyps |
| `schau.cjs` | öffnet eine Seite in Chromium (Playwright), führt Klicks aus, macht ein Bildschirmfoto und meldet Konsolenfehler |
| `bilder.sh` | Bildstrecke aus `Gildenbrett.html` (Ausbau-Prototyp) |
| `bilder_schlank.sh` | Bildstrecke aus `Schlankes-Brett.html` (acht Bilder, siehe [`bilder/`](../bilder/)) |

## Ausführen

Alle Befehle laufen in diesem Ordner:

```bash
cd recherche/AVERETH_QUESTFORSCHUNG/prototyp
```

**Alle Tests.** Node 22 braucht die Dateimuster, ein Ordnername allein genügt nicht:

```bash
node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs
```

Gemessen am 15.12.2026 [M], immer 819 Tests und 32 als todo markiert. Die 32 todo-Tests sind bekannte offene Befunde des Kerns v2.2 und der Module.

| Umgebung | bestanden | übersprungen | fehlgeschlagen |
|---|---|---|---|
| Arbeitsordner der Forschung (mit .295-Checkout) | 787 | 0 | 0 |
| diese Kopie, `A295` auf einen .295-Checkout gesetzt | 787 | 0 | 0 |
| diese Kopie ohne .295-Checkout | 783 | 4 | 0 |

Ohne Checkout überspringen `schlank/abenteuerplatz.test.mjs` und `schlank/statistik1b.test.mjs` je zwei Tests und nennen den Grund: „Kein Doppelaushang …“, „Rahmen: Minimalvertrag …“, „Standard unverändert …“ und „Baustein …“ brauchen den Atlas. Das Audit-Skript liegt in dieser Kopie unter `tools/` und läuft mit. Ein Lauf dauert je nach Maschine etwa 8 bis 10 s.

Nur der schlanke Prototyp (84 Tests):

```bash
node --test schlank/*.test.mjs
```

**Brettstatistik Stufe 1a.** Argumente: Saaten, Rang (F oder E), Wechsel (`tagesbrett`, `rollierend` oder `-` für den Datenstandard), Radius. Ein Lauf mit 20 Saaten dauert etwa 15 s.

```bash
node schlank/statistik.mjs 20 F
node schlank/statistik.mjs 20 F rollierend
node schlank/statistik.mjs 20 E - 4
```

**Abenteuerplatz Stufe 1b.** Teil 1–5 mit Beispielbrettern, etwa 60 s. Die Verankerung in .295 (Teil 2) braucht den .295-Checkout über `A295`, siehe oben. Ohne ihn steht im Kopf der Ausgabe „Atlas FEHLT“.

```bash
A295=/pfad/zu/avereth-engine node schlank/statistik1b.mjs --saaten 20 --beispiele
node schlank/statistik1b.mjs --saaten 20 --nur lauf --wechsel rollierend
node schlank/statistik1b.mjs --saaten 20 --nur lauf --fassung planer --umhaengen
```

Nachmessung E10: Rang E mit Radius 4 und Stufe 1b ohne den Rahmen Bergung.

```bash
node schlank/statistik1b.mjs --saaten 20 --nur lauf --radius-e 4
node schlank/statistik1b.mjs --saaten 20 --nur lauf --ohne bergung
```

**Weltdaten neu lesen.** Das braucht einen Checkout von Produkt .295 (A0 `c7958ede`). Das Werkzeug liest nur und schreibt `data/welt295.json`. Ein zweiter Lauf ergibt dieselbe Datei.

```bash
node tools/welt295.mjs <A0-Checkout .295> 4
```

`<A0-Checkout .295>` ist der Pfad zum Ordner `avereth-engine` dieses Checkouts; ohne Argument gilt `A295`. Die `4` ist der äußerste Ring (R0–R4).

**Schlankes Brett neu bauen.** Ohne Argument schreibt das Werkzeug nach `prototyp/Schlankes-Brett.html`. Mit `../Schlankes-Brett.html` ersetzt es die Seite im Berichtsordner. Mit `A295` bettet es den Atlasauszug für Stufe 1b ein. Ohne Checkout baut es die Seite trotzdem; Stufe 1b läuft dann ohne Atlasorte und ohne Verankerung, und das Werkzeug sagt das.

```bash
A295=/pfad/zu/avereth-engine node tools/baue_schlank_html.mjs ../Schlankes-Brett.html
```

**Schlankes Brett öffnen:** [`../Schlankes-Brett.html`](../Schlankes-Brett.html) im Browser. Die Datei ist eigenständig, braucht kein Netz, keinen Server und keine weitere Datei.
- Auswahl: Halle, Tag, Saat, Rang F oder E, Angebotswechsel (Tagesbrett oder rollierend), **Stufe 1a oder 1b**.
- Stufe 1b zeigt das Brett mit Abenteuerplatz. Eine Abenteuerkarte zeigt, was die Engine ableitet: Ort, Ziel und Schritte, Bausteine je Weg, Lohn, „ab Stufe“ (Fähigkeitsfilter). Darunter steht, was das Modell schreibt.
- Reiter: „Was die Engine ableitet“, „Modell schreibt · N Erzähler“, „K Kreativaufruf“, „O Haken“, „Was entfällt“.
- Kartenarten der Stufe 1a: „Jagd“ (ERLEGEN), „Räumung“ (RÄUMEN) und „Stellung“ (STELLEN-Etage: den Kopf einer Dungeon-Etage stellen). „Stellung“ ist nicht der Rahmen „Kopfgeld“ der Stufe 1b; der stellt ein Tier im Freien. Frühere Fassungen der Seite nannten die Etagenkarte „Kopfgeld“.
- **Ereignisprobe** unter dem Brett, zur gewählten Karte. Jeder Knopf hängt ein Ereignis an das Log des Tages: Annahme, Engine-Kampfende mit der richtigen oder einer fremden Familie, Erzählerbehauptung „Auftrag erledigt!“, Abgabe (zweimal), Neu laden; bei Räumungen auch eigene Räumung und Fremdräumung, bei Stellungen eigener und fremder Kopf. Es entscheidet der echte Kern (`schlank/kern.mjs`) bzw. das Abenteuerbuch. Ein Satz unter der Tabelle nennt die Annahme, wo die Zuordnung zum Produkt nicht belegt ist.

**Bilder neu machen.** Braucht Playwright mit Chromium (`require('playwright')`). Bildschirmfotos mit doppelter Pixeldichte, eine Zeile `{fehler, titel}` je Bild; `fehler` muss leer sein. Die beiden Skripte öffnen die Seiten in diesem Ordner (`prototyp/Schlankes-Brett.html`, `prototyp/Gildenbrett.html`), nicht die Seiten im Berichtsordner. Deshalb zuerst beide Seiten ohne Argument bauen:

```bash
A295=/pfad/zu/avereth-engine node tools/baue_schlank_html.mjs
node tools/baue_html.mjs
sh tools/bilder_schlank.sh ausgabe/bilder_schlank
sh tools/bilder.sh ausgabe/bilder_ausbau
```

`ausgabe/` ist ein beliebiger Arbeitsordner unter `prototyp/`. Die Skripte legen ihn an; danach kann er gelöscht werden.

**Ausbau-Prototyp.** Berichtstabellen und HTML neu erzeugen:

```bash
mkdir -p ausgabe
node tools/beispielbretter.mjs > ausgabe/beispielbretter.md
node tools/katalog.mjs > ausgabe/katalog.md
node tools/statistik.mjs 25 10 > ausgabe/statistik.md
node tools/kampagnen.mjs 200 14 > ausgabe/kampagnen.md
node tools/durchgang.mjs > ausgabe/durchgaenge.md
node tools/baue_html.mjs ../Gildenbrett.html
```

**Prüfstand „Variante vor jeder Regel“.** Eine Variante ist eine einfachere Fassung einer Kernregel. Beispiel `s_recover`: Eine SACHE gilt wie RECOVER (Bergeauftrag im Produkt) als erfüllt, solange das Ding bei der Abgabe beim richtigen Halter liegt. `tools/varianten.mjs` kopiert `kern/`, `abenteuer/`, `brett/`, `data/` und `tools/` je Variante nach `varianten_lauf/var/<name>/`. Dort tauscht es in `kern/kern.mjs` die betroffenen Stellen aus; jede Ersetzung muss genau einmal passen. Dann laufen alle 690 Kern- und Modultests. Das Ergebnis je Test steht in `varianten_lauf/ergebnis/<name>.json` (`pass`, `fail`, `todo_offen`, `todo_ok`). Ein Test mit `pass` in `basis.json` und `fail` in der Variante ist eine Spielerwartung, die ohne die Regel kippt. Die Regel steht in [03](../03_ERFUELLUNGSKERN.md) §10 und [SYNTHESE](../arbeitsnotizen/SYNTHESE.md) §1, die Varianten und ihre Ergebnisse in [E3](../arbeitsnotizen/E3_KERNAUDIT.md) §3.

```bash
node tools/varianten.mjs basis s_recover
node tools/varianten.mjs
```

Ohne Argument laufen alle elf Varianten; gemessen 75 bis 90 s. Die Ausgabe nennt je Variante die Zahl der Tests und ihre Zustände. `AUSGABE=ordner` legt `var/` und `ergebnis/` woanders ab; `varianten_lauf/` kann danach gelöscht werden.

## Wie ein Abenteuer entsteht

1. Modul nach [`FORMAT.md`](FORMAT.md) schreiben: `meta` und `vertrag(fassung)`.
2. Pflichttests schreiben: Hauptweg, jeder Weg, Teilstufe, jede Fassung, mindestens vier Fehlerfälle.
3. Beschreibung `<id>.md` schreiben.
4. `node --test abenteuer/<id>.test.mjs` muss grün sein. Danach versucht ein unabhängiger Prüfer mit `<id>.angriff.test.mjs`, das Modul zu brechen.
5. `node --test tools/autopilot.test.mjs` zeigt, dass jeder Weg allein mit Engine-Befehlen erreichbar ist und genau den Aushanglohn zahlt.
6. Der Abenteuerplatz (`schlank/abenteuerplatz.mjs`) nimmt das Modul erst, wenn alle Bausteine eines Vollwegs in der gewählten Stufe gebaut sind (Fähigkeitsfilter). Orte, Hallen oder Stufen, die in .295 anders heißen oder liegen, werden beim Autorenprozess umgehängt ([05](../05_ABENTEUER.md) §3).
