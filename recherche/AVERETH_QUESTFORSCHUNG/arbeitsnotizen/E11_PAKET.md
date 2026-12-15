# E11 · Demo und Paket

Stand 15.12.2026. Grundlage: Prototyp `proto/`, Produkt .295 (A0 `c7958ede`, nur gelesen). Bindende Linie ist `verein/SYNTHESE.md`. Anlass sind die Befunde der Endprüfung in `e10/endpruefung_befunde.md`.

So sind die Angaben zu lesen:
- Pfade ohne Präfix liegen unter `<Arbeitsordner>/`.
- **[M]** gemessen (Befehl steht dabei), **[Q]** gegen Quelle gelesen, **[S]** Schätzung, **[A]** Annahme.

Rahmen dieser Arbeit:
- Es gab keine Modell- und keine Netzaufrufe.
- Unverändert sind die Kapitel 01–07, das README, E1–E10, `statistik.mjs` und `statistik1b.mjs`. Das Produkt und das Doku-Repo sind unverändert.
- `assemble.sh` lief nicht. Geprüft wurde eine Kopie, die nach `e11/z/` schreibt (§8).
- Sicherungen der geänderten Dateien liegen in `e11/vorher/`, die alten Bilder in `e11/bilder_alt/`.

Begriffe:
- **Stellung**: Karte für die STELLEN-Etage. Ziel ist, den Kopf (Anführer) einer Dungeon-Etage zu stellen.
- **Planer**: der Ausbau-Planer `proto/brett/planer.mjs`. Er füllt das Gildenbrett aus Rahmen.
- **Rahmen**: eine Auftragsart mit eigener Titelregel, zum Beispiel Jagd, Kopfgeld, Räumung oder Bergung.
- **Fingerabdruck**: der Schlüssel, mit dem der Planer Wiederholungen sperrt (`frisch()`).
- **Paket**: der Ordner, den `assemble.sh` für das Doku-Repo zusammenstellt.
- **GFM**: GitHub Flavored Markdown, die Markdown-Fassung von GitHub.

## 1 · Ergebnis in Kürze

1. Die Etagenkarte heißt jetzt „Stellung“ statt „Kopfgeld“. Die Seite lädt mit 0 Konsolenfehlern und 0 fremden Netzanfragen [M, §2].
2. Das Siegelkästchen hing zweimal, weil der Rahmen Bergung keinen Schlüssel für sein Ding hat. Der Planer prüft jetzt die Titel am Brett. Bretter mit doppeltem Titel: vorher 7,5 %, jetzt 0,6 % [M, §3].
3. Der Rest von 0,6 % sind Jagden in Rang E. Sie kommen aus der Kampfgarantie des K-Platzes. Sie sind nicht behoben [Q, §3].
4. Alle 15 Bilder sind neu erzeugt und angesehen. Sie passen zu E9 §7. Zwei Textstellen beschreiben jetzt einen Fehler, den das Bild nicht mehr zeigt [M, §4].
5. `assemble.sh` nimmt E10 und E11 mit, legt den Prüfstand `varianten.mjs` bei und ersetzt den Pfad des Doku-Repos durch `<Doku-Repo>` [Q, §5].
6. In GFM verschluckte Platzhalter stehen jetzt in Backticks. Die Probe zählt 0 verschluckte Tags [M, §6].
7. Probe des Pakets: 209 Dateien, 0 Linkfehler, 0 Arbeitspfade, Suite 0 fehlgeschlagen, `varianten.mjs` läuft in 75 s [M, §8].

## 2 · Stellung statt Kopfgeld (Aufgabe 1)

- Geändert ist `proto/tools/baue_schlank_html.mjs:151`. Die Beschriftung für STELLEN heißt jetzt „Stellung“.
- Grund: „Kopfgeld“ ist in Stufe 1b schon der Rahmen für eine Jagd im Freien (`proto/schlank/demo.mjs:72`) [Q]. Die STELLEN-Etage ist etwas anderes.
- `proto/Schlankes-Brett.html` ist mit A295 neu gebaut: 501.004 Bytes [M].
- Prüfung mit Playwright (`e11/pw/pruef.cjs`): 0 Konsolenfehler, 0 Seitenfehler, 0 Warnungen, 1 Anfrage (die Datei selbst), 0 fremde [M].
- Über alle Hallen, Rang F und E, Tag 1–3 zeigt die Seite 97 Karten JAGD, 24 RÄUMUNG und 5 STELLUNG [M]. Beispiel: Alderwatch, F, Tag 3, „Wanted: The Gallery Warden“.
- `bericht/_readmes/prototyp.md` nennt die drei Kartenarten und den alten Namen.

## 3 · Siegelkästchen zweimal (Aufgabe 2)

**Befund [M].** Gildenbrett, Rang E, Ashbridge, Saat kampagne-1, Tag 1: „Das Siegelkästchen des Boten“ hängt an Black Tors und an Quarrymen’s Hut.

**Ursache [Q].**
- Der Rahmen Bergung zieht seinen Titel aus vier festen Dingen (`planer.mjs:241`).
- Sein Fingerabdruck ist `bergung:<gebiet>`. Zwei Gebiete ergeben zwei verschiedene Fingerabdrücke.
- `frisch()` prüft nur den Fingerabdruck. Bergung hat keinen Exklusivschlüssel. Darum kann dasselbe Ding zweimal hängen.

**Behebung.** Zwei bestehende Zeilen in `proto/brett/planer.mjs` sind geändert. Die Datei hat weiter 443 Zeilen.
- `:335`: `rahmen()` gibt jedem Rahmen die Titel mit, die am Brett hängen oder aktiv laufen (`titelAmBrett`).
- `:241`: Bergung nimmt das gezogene Ding. Hängt es schon, nimmt sie das nächste freie. Sind alle vier belegt, entfällt die Bergung.
- Ohne Konflikt bleibt die Wahl gleich. Beispielbretter, Statistik, Durchgänge, Katalog und Kampagnen sind darum bytegleich zu vorher: je 0 Diffzeilen [M, `e11/siegel/vorher_*` gegen `nachher_*`].

**Test.** Der Test „kein Ort, keine Person, kein Ding hängt zweimal zugleich am Brett“ in `proto/brett/planer.test.mjs` prüft jetzt auch Bergungstitel. Er läuft zusätzlich über Rang E in allen Hallen. Die Testzahl bleibt gleich.
- Vorher scheiterte er: „town.crownheart/k1 Tag 6: Bergung „Die Kartenrolle der Vermesser“ 2×“ [M].
- Nachher bestehen alle 13 Tests der Datei [M].

**Messung [M].** `node e11/siegel/messe.mjs proto` zählt 6.240 Bretter (F und E, alle Hallen, 25 Saaten und kampagne-1, je 10 Tage).

| | Bretter mit doppeltem Titel | Doppelungen nach Rahmen |
|---|---|---|
| vorher | 7,5 % | F Bergung 121, E Bergung 322, E Jagd 36 |
| nachher | 0,6 % | E Jagd 36 |

**Rest, nicht behoben [Q].** Der K-Platz garantiert einen Kampf. Ab dem fünften Versuch setzt er `ohneFrische` und umgeht damit die Wiederholungssperre (`planer.mjs:378`, `:339`). Laut Kommentar (`:376`) darf so ein kürzlich gesehener Auftrag wiederkommen. Er kann dann aber auch gleichzeitig zweimal hängen. Beispiel: Crownheart, k17, Tag 4–6, „Moorlichter in Blue Veil“ zweimal. Ob die Garantie oder die Sperre Vorrang hat, ist eine Regelfrage.

**Seite.** `proto/Gildenbrett.html` ist neu gebaut. Playwright: 0 Konsolenfehler, 0 Seitenfehler, 0 fremde Anfragen [M]. Rang E, kampagne-1, Tag 1 zeigt jetzt Black Tors „Das Siegelkästchen des Boten“ und Quarrymen’s Hut „Die Kartenrolle der Vermesser“ [M].

## 4 · Bilder (Aufgabe 3)

- Befehle: `sh proto/tools/bilder_schlank.sh bilder_final` (8 von 8) und `sh proto/tools/bilder.sh bilder_final/ausbau` (7 von 7). Beide liefen ohne Fehler [M].
- Alle 15 Bilder sind 2880 px breit [M]. Die Dateinamen sind gleich geblieben.
- Ausbau 01–06 sind bytegleich mit den alten Bildern. Ausbau 07 ist anders, wegen der Behebung in §3 [M].
- Die acht Bilder der Demo sind alle anders. Grund: Die Kopfzeile zeigt eine neue Messzeit, und die Etagenkarte heißt „Stellung“ [M].

Jedes Bild ist angesehen und gegen E9 §7 geprüft [M]:

| Bild | Befund |
|---|---|
| Demo 01–02, 04–05, 07–08 | wie in E9 §7 beschrieben |
| Demo 03 und 06 | wie in E9 §7; die Etagenkarte trägt jetzt „STELLUNG“ |
| Ausbau 01–06 | unverändert |
| Ausbau 07 | Rang E Ashbridge ohne doppeltes Siegelkästchen |

Abweichungen zum Text [Q]:
- `bericht/README.md:75` und E9:243 sagen, dass das Siegelkästchen zweimal hängt. Das neue Bild zeigt das nicht mehr. Beide Dateien darf diese Arbeit nicht ändern.
- Die Kopfzeilen der Demo zeigen Einzelmessungen im Browser von 0,50 bis 13,30 ms für `planeBrett`. Der Bericht nennt 0,23–0,34 ms, gemessen in Node. Das ist kein Widerspruch, kann aber Leser irritieren.

## 5 · Paket: assemble.sh (Aufgabe 4)

- (a) Der Glob für die Notizen nimmt jetzt auch `E1[0-9]_*.md` mit, also E10 und E11.
- (b) `varianten.mjs`, `wache_alt.txt` und `wache_neu.txt` kommen nach `prototyp/tools/`.
- (c) Der Pfad des Doku-Repos wird durch `<Doku-Repo>` ersetzt.
- (d) Die Schlussprüfung sucht auch nach dem Home-Ordner, in dem das Doku-Repo liegt.

`verein/audit/varianten.mjs` findet seine Ordner jetzt selbst:
- Im Arbeitsordner gilt `proto/` als Prototyp. Die Ausgabe geht wie bisher nach `verein/audit/`.
- Im Paket gilt der Ordner über `tools/` als Prototyp. Die Ausgabe geht nach `prototyp/varianten_lauf/`.
- `AUSGABE=ordner` legt `var/` und `ergebnis/` woanders ab.

## 6 · Spitze Klammern (Aufgabe 5)

GFM hält ein Wort in spitzen Klammern für einen HTML-Tag. GitHub zeigt es dann nicht an.

- Prüfer: `python3 -I e11/klammern.py <ordner>`. Er liest jede md-Datei mit pandoc (`-f gfm+sourcepos`). Er meldet rohe Tags außer `br` und `small`. Er meldet auch `|` in Code-Spans innerhalb von Tabellen, weil GFM dort die Zelle teilt.
- 27 echte Stellen sind behoben: 24 in `research/` (JUDGES 4, R1 2, R4 1, R5 2, R6 7, R7 2, R8 6), 2 in `verein/V3_WELTDATEN.md:9` und 1 im Katalog. Das Skript dafür ist `e11/klammern_fix.py`.
- `research/R2_contract_lifecycle.md:24`: `branch\|rank` statt eines nackten `|`.
- `verein/V3_WELTDATEN.md:9`: Die zwei Arbeitspfade stehen in Backticks. Sonst würde der Platzhalter nach dem Ersetzen verschluckt.
- `proto/abenteuer/rufer_thornfell.mjs:36`: `wesen:‹id›` mit einfachen Winkelzeichen. Der erzeugte Katalog zeigt es so (`KATALOG.md:106`).
- Der Prüfer der Endprüfung zählte 31 Stellen. Vier davon sind Fehlalarme in mehrzeiligen Code-Spans (R1:73 zweimal, R8:35, R8:303) [M]. Sie sind unverändert.

## 7 · prototyp.md (Aufgabe 6)

- Die Befehle für Bilder und Ausbau schreiben nach `ausgabe/` im Prototyp statt in einen temporären Ordner.
- Neu sind eine Werkzeugzeile und ein Absatz zum Prüfstand „Variante vor jeder Regel“ mit Laufbefehl.
- Der Punkt zu den Kartenarten nennt „Stellung“ und den alten Namen „Kopfgeld“.
- Die Testtabelle ist unverändert (siehe §10).

## 8 · Probe des Pakets (Aufgabe 7)

Befehle im Arbeitsordner:

```bash
sh e11/assemble_probe.sh        # Kopie von assemble.sh, nur das Ziel ist e11/z/recherche/AVERETH_QUESTFORSCHUNG
node e10/links2.mjs e11/z/recherche/AVERETH_QUESTFORSCHUNG
python3 -I e11/klammern.py e11/z/recherche/AVERETH_QUESTFORSCHUNG
cd e11/z/recherche/AVERETH_QUESTFORSCHUNG/prototyp
node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs
A295=<A0-Checkout .295> node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs
node tools/varianten.mjs
```

| Prüfung | Ergebnis [M] |
|---|---|
| Zusammenstellung | Exit 0, 209 Dateien, 14 MB; neu sind E10, E11, `varianten.mjs`, `wache_alt.txt`, `wache_neu.txt` und `statistik1b.test.mjs` |
| Links (`links2.mjs`) | 70 md-Dateien, 439 Links, 0 Fehler, 0 Warnungen |
| Klammern | 0 verschluckte Tags, 0 Pipes in Tabellen-Code; gewollt `br` 9, `small` 18 |
| Arbeitspfade (grep) | 0 Treffer für Temp-, Home-, Root- und Werkzeugordner |
| E-Mail-Muster | nur zwei Dateinamen mit @-Zeitstempel in V4, keine Adresse |
| Suite ohne Checkout | 819 Tests, 783 bestanden, 4 übersprungen, 0 fehlgeschlagen, 32 todo |
| Suite mit A295 | 819 Tests, 787 bestanden, 0 übersprungen, 0 fehlgeschlagen, 32 todo |
| `varianten.mjs` | 11 Varianten, je 690 Tests, 75 s; alle 11 Ergebnisse bytegleich mit `verein/audit/ergebnis/` |

- Im Arbeitsordner ergibt die Suite ebenfalls 819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 todo [M, 7,1 s].
- Die Suite hat jetzt 819 statt 812 Tests. Neu ist `schlank/statistik1b.test.mjs` aus E10 mit 7 Tests. Zwei davon brauchen den Atlas und werden ohne Checkout übersprungen.
- Fehler je Variante: b 31, e 28, e2 26, s 2, p 44, c 27, d 25, h 31, o 13, ho 44. Das entspricht E3 [Q].
- Die Bilderbefehle aus `prototyp.md` laufen in der Kopie. Die Ausbau-Bilder sind dort bytegleich mit `bilder_final/ausbau/` [M].

## 9 · Versehentlicher Lauf im Arbeitsordner

- Eine Syntaxprobe hat `verein/audit/varianten.mjs` ganz ausgeführt, im Arbeitsordner, etwa 90 s lang.
- Dabei sind `verein/audit/var/` und die 11 Dateien in `verein/audit/ergebnis/` neu geschrieben worden. Eine Sicherung davon gab es nicht.
- Kontrolle: `node verein/audit/vergleich.mjs <varianten>` auf die neuen Ergebnisse gibt für alle sechs gespeicherten `vergleich_*.txt` dieselben Bytes aus [M].
- `basis` hat 690 Tests, 658 bestanden, 32 todo offen [M]. Die Aussagen von E3 bleiben damit belegt.
- Nebenbei zeigt der Lauf, dass die neue Pfadlogik im Arbeitsordner funktioniert.

## 10 · Offen

- `bericht/README.md:75` und E9:243 nennen noch das doppelte Siegelkästchen. Das README gehört dem Hauptautor.
- Die Testzahlen in `prototyp.md`, im README und in den Kapiteln nennen 812/780. Mit E10 sind es 819/787, ohne Checkout 783 bestanden und 4 übersprungen. Nachziehen, sobald E10 abgeschlossen ist.
- Der Testname „Probe Kopfgeld“ in `proto/schlank/demo.test.mjs:143` und E9 §4 nennen die Etagenkarte noch „Kopfgeld“.
- Doppelte Jagden in Rang E (0,6 % der Bretter) durch die Kampfgarantie des K-Platzes. Das ist eine Regelfrage.
- `verein/audit/vergleich.mjs` hat einen festen Pfad und ist nicht im Paket.
- `research/SUM_R6_atlas.md:35` enthält noch einen verschluckten Platzhalter. Die Datei ist nicht im Paket.
- `assemble.sh` ist nicht ausgeführt. Das Paket liegt nicht auf main.
