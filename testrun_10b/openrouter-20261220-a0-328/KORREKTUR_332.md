# Avereth A0 .332 · Abschlusskorrektur nach GPT-331

[Review](GPT_GEGENREVIEW_331.md) · [Originale](README.md) · [Produkt](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3172da4b54c741471c7f18df249f2da5e6c7d1bc) · [Vollständiges ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/3172da4b54c741471c7f18df249f2da5e6c7d1bc.zip)

20.12.2026 · `experiment/211-openrouter-helper-single-runner` · `4.3.0-c.6.6.332` · `3172da4b54c741471c7f18df249f2da5e6c7d1bc`

**Empfehlung für den persönlichen F/E-Test** — Einen neuen V4-Chat mit dem vollständigen Produktordner starten. Das entscheidende Ergebnis ist am Gildenschalter sichtbar. Nach der Übergabe besitzt die Gilde die letzte Dosis. Der Spieler entscheidet weiterhin über die Abrechnung. Eine ausdrücklich gemeinsame Handlung bleibt möglich.

**Kosten** — 0 externe Modellaufrufe, 0 neu abgerechnete Tokens, 0 USD. Alle Sprachbeispiele stammen aus dem [früheren Test](ABSCHLUSSBERICHT.md). Die Originaldateien und ihre Prüfsummen bleiben unverändert. Kein Eingriff in persönliche Installationen, Kampfregeln, Belohnungshöhen oder Balance.

## GPT-331-01 · Spielerhoheit und Fracht

Für D14 wurde der Chat unmittelbar vor der Eingabe erneut gefaltet, mit D13 abgeglichen und über den V4-Host mit dem unveränderten Inhalt von `live/027.reply.json` vorbereitet. Der Planner schlägt für „I hand the sealed Bell Vale medicine case to Maren, the Guild clerk.“ zwei Befehle mit derselben Textstelle vor. Auf .332 bleibt der Vorschlag im Audit erhalten. Die Engine akzeptiert nur die Übergabe. Das Ziel Rettung war bereits vorher erfüllt.

| Probe | Koffer | Status | Gold | Stufe und laufende XP |
|---|---|---|---:|---|
| [D13](pruefung/332/D13-760.png) | 1/3 getragen | abgabebereit | 60 | 8 · 105 |
| D14 historisch | 1/3 erhalten | bezahlt | 195 | 9 · 355 |
| [D14 korrigiert](pruefung/332/D14-760.png) und Gegenprobe mit ausdrücklicher Ablehnung | 1/3 erhalten | abgabebereit | 60 | 8 · 105 |
| Danach validierte HUD-Auswahl „Turn in“ | 1/3 erhalten | bezahlt | 195 | 9 · 355 |
| Ausdrücklich kombinierte Auszahlung ab D13 | 1/3 erhalten | bezahlt | 195 | 9 · 355 |
| Erneute Abgabe nach Auszahlung | unverändert | bezahlt | 195 | 9 · 355 |

Die Buchung über `rescue` vergibt einmalig 135 Gold und 1.050 XP mit Stufenwechsel. [Maschinenlesbarer Vergleich](pruefung/332/replay.json). Das Feld `ready` beschreibt dort die Zielerfüllung. Ob bereits abgerechnet wurde, zeigen `status` und `receipt`.

- Der Planner-Vertrag `plan-c2.3-handover` fordert eigene Belege für beide Absichten. Bei gemischten Plänen prüfen Übergabekoordination und Abgabe denselben Spielertext. Eine zweite Planner-Zeile oder ein erfundenes Zitat genügt nicht. Einzelne Abgaben und die direkte HUD-Auswahl bleiben unverändert. Die bestehende gemeinsame Warenprüfung eines Liefervertrags gilt bei ausdrücklich kombinierter Abgabe in beiden Reihenfolgen. Eine abgelehnte Abrechnung behält dafür angebotene Ware beim Spieler. Freie Übergabe ohne Vertrag bleibt getestet.
- Die Prüfung gemischter Freitexte erkennt typische englische und deutsche Formulierungen sowie den Auftragsnamen. Bei ungewohnter Wortwahl oder Verneinung kann eine gewünschte kombinierte Abrechnung ausbleiben. Dann separat „Turn in“ wählen. Es gibt keine Garantie für beliebige sprachliche Mehrdeutigkeit.
- Questpin und Änderungsübersicht beziehen Menge und Ort aus der gebuchten Fracht. Der Kontext benennt verlorene Dosen auch bei intaktem Siegel. Die Projektion im Archivtest prüft den wirklichen Bestand in Narrator-Kontext und Extractor-Katalog. Das alte D14-Ergebnis wurde nicht nachträglich umgeschrieben.

## GPT-331-02 · Eine Botin in allen Ansichten

Das Feldprofil speichert die bekannte Erscheinung bei Erzeugung. Bei alten Aufzeichnungen liefert der bestehende Bezug zum Ursprungsort dieselbe Beschreibung. Die Besetzung des Films nimmt bei sichtbaren Abgängen den Zustand vor dem Verlassen der Szene. Dieser Weg gilt auch für andere abgehende Figuren. Verborgene Figuren bleiben ausgeschlossen. Die Darstellung bleibt aus Identität und öffentlichen Merkmalen abgeleitet.

Eine [zusätzliche technische Gegenprobe](pruefung/332/cast.json) setzt die Schmiedefigur aus E19 und Maren aus D13 in die Darstellung des Ausbruchs ein. Mit ihren jeweiligen öffentlichen Rollen stimmen Modell und Aussehen vor dem Weggang, im Film und nach erneutem Laden überein. Das ist eine kontrollierte Projektion. Die beiden Figuren sind in diesen Spielständen nicht wirklich geflohen.

D05, D07 und E02 liefern für Ise dieselben Modellmerkmale wie die Gilde. Die Figur trägt einen Zopf und violette Kleidung. Nach dem Ausbruch fehlt sie vor Ort, bei der Ankunft ist sie genau einmal anwesend. Die Sprache erhält „already left“ beziehungsweise „already here … no second entrance“. Der Extractor verwendet `extract-6.5-continuity`. Erzählerkarte, Preset, Deltavertrag und Brett bleiben unverändert. Die Abnahme belegt die übergebenen Fakten. Ob ein künftiger Erzähler die Anrede und Reihenfolge zuverlässig einhält, ist im Spiel zu beobachten.

[ST vor dem Kampf](pruefung/332/ST-D04.png) · [Kampffilm](pruefung/332/D07-Secured-760.png) · [Ausbruch](pruefung/332/D07-exit-760.png) · [zweite Rettungsszene](pruefung/332/E02-of-1420.png) · [ST nach Rückkehr](pruefung/332/ST-D13.png)

## GPT-331-03 · Position und Lesbarkeit

Für Gelände reserviert der Film Platz über den Figuren. Das Schild bleibt mit seiner gemessenen Breite im Bild. Die Spitze folgt der projizierten Lücke bis zum Bildrand, die Weltkoordinaten bleiben beschriftet. Nur das Symbol bewegt sich beim Treffer. Bestand und Sicherung folgen den tatsächlichen Kontakten. Im Standbild haben die Namensschilder eine eigene Vordergrundfläche.

| Sichtprobe | 760 × 820 | 1420 × 900 |
|---|---|---|
| Twin Shot, 3 → 2 → 1 | [erster](pruefung/332/D05-2-760.png) · [zweiter Treffer](pruefung/332/D05-1-760.png) | [erster](pruefung/332/D05-2-1420.png) · [zweiter Treffer](pruefung/332/D05-1-1420.png) |
| Enger Kontakt und Beschriftungen | [Stand](pruefung/332/D07start-760.png) · [Seil](pruefung/332/D07-Secured-760.png) | [Stand](pruefung/332/D07start-1420.png) · [Seil](pruefung/332/D07-Secured-1420.png) |
| Wagen am Rand bei Waffenwechsel | [rechts](pruefung/332/E09-of-760.png) · [links](pruefung/332/Left-of-760.png) | [rechts](pruefung/332/E09-of-1420.png) · [links](pruefung/332/Left-of-1420.png) |

Die Aufnahmen zeigen die echte Produktbühne im Chromium-Prüfrahmen. Die leere Lesespalte gehört zu diesem Rahmen. Die Gegenprobe links kehrt nur die Feldorientierung der E09-Anzeige um. Die übrigen Filme spielen gespeicherte Ereignisse ab. Zusätzlich zur Sichtprüfung wurden die Grenzen des Schilds gegen die Spielfläche geprüft.

![D07 im schmalen Fenster mit Seil, letzter Dosis und drei getrennten Lebensanzeigen](pruefung/332/D07-Secured-760.png)

## Weitere Darstellungsbefunde

- Im [ST-Lesefenster](pruefung/332/ST-E03.png) erscheinen lesbare Handlungen wie „Link skills · Arcane Bolt + Heavy Slash“. Die Anzeige nutzt `extra.display_text` und passende gebuchte Ereignisse. Originaleingabe, Hash und Ereignisse bleiben für Audit und Replay erhalten. [Acht archivierte Eingaben](pruefung/332/replay.json) decken auch Hilfe, Werkstatt, Klasse, Skillwahl, Rast und Ausrüstung ab. Veraltete oder inaktive Belege dürfen keine alte Auswahl bestätigen.
- [Split Tusk](pruefung/332/ST-E18.png) zeigt nach der Rückkehr die noch gültige Wachsamkeit. Explizites Schleichen und Verbergen haben Vorrang. Nach Fristablauf bleibt unbekannte Wahrnehmung offen. Die ursprüngliche falsche Ortsdeutung des Extractors nach der Flucht wurde damals von der Engine abgewehrt. Die historische Warnung ist weiterhin sichtbar.
- [180 Minuten Rast](pruefung/332/ST-rest.png) ab E14 in ST erneut ausgeführt, 61 → 133 HP und 93 → 100 STA, 12:26 → 15:26. Das Rastfeld schließt sich. Auch bei [Reiseentwurf über den Atlas](pruefung/332/E17-draft-1420.png) schließt ein absichtlich geöffnetes Rastfeld ohne automatisches Absenden.
- Beim [Ziehen des Dolchs](pruefung/332/E09-draft-1420.png) weist der Entwurf auf den möglichen Angriff unter „Skills“ hin. Alleiniges Absenden beendet weiter den Zug.
- Die schwere Rüstung des Rogue erhält stärkere Schulterplatten und den gepanzerten Kragen. [Kompakte Übersicht](pruefung/332/E46-760.png) mit Sprint und situativer AGI-Belastung. Volltext bleibt in Detailansicht und Tooltip. Der Vergleich zeigt den Sprintwechsel und den Schleichmalus jeweils einmal. Der [neu ausgeführte Ausrüstungswechsel in ST](pruefung/332/ST-E46-new.png) zeigt „Armor → fine F-Rank chainmail“. [Auch nach Reload](pruefung/332/outfit.json) stimmen Anzeige, technische Eingabe und Events. Bereits gespeicherte [alte Systemantworten](pruefung/332/ST-E46.png) bleiben als historischer Beleg erhalten.

![E46 im isolierten SillyTavern nach erneutem Anlegen der Rüstung](pruefung/332/ST-E46-new.png)

## Prüfung und Reproduktion

- [Erster Durchlauf](pruefung/332/332first.json) auf `c80c9cf82` mit drei Abweichungen. Die benannte Abgabe „for Supply the Caravan and turn it in“ muss bei zu wenig Ware beide Schritte zurückhalten. Die Anprobe muss Kategorie und Sprintkosten zusammen zeigen. Der Wahrnehmungstest erwartete den ausgetauschten Text „Unknown“. Nach Korrektur und zusätzlicher Ablaufprobe [55/55](pruefung/332/gezielt.log).
- [Finaler Release](pruefung/332/332release.json) mit 1.434/1.434 Tests in 203 Dateien ohne Skip. [SillyTavern 1.19.1](pruefung/332/st.json) mit lokalem Testanbieter, 82/82 Prüfungen, 63 lokale Antworten, keine Seitenfehler. [Zusätzliche ST-Sichtprobe](pruefung/332/host.json) mit gesperrter Generierung bei 760 und 1420 Pixeln Breite und 940 Pixeln Höhe. Von den 34 neuen Bildern stammen 26 aus der Produktbühne im Prüfrahmen und acht aus SillyTavern. Die ST-Aufnahmen tragen das Präfix `ST-`.
- Ein [ST-Versuch auf demselben Commit](pruefung/332/st-forge.json) erreichte 80/82 mit 65 lokalen Antworten. Der [Anfrageauszug](pruefung/332/st-forge-tail.json) zeigt einen zusätzlichen Forge-Aufruf für Namen und seine JSON-Reparatur. Der lokale Testanbieter in `tools/st_live/run_c.mjs` führt beide im Auffangzweig als Narrator. Das verfälscht `extractPerReply` und `proseOnlyRequests`. Die Engine protokolliert die Reparatur separat und meldet intakte Ereignisse. Dieser Testanbieter kann bei einem zufälligen Entwicklungsangebot erneut so zählen. Keine Prüfung wurde entfernt oder als bestanden umgedeutet.
- Aus dem unveränderten [Archiv](ORIGINALE.tar.gz) wurden alle 72 gespeicherten Chatprojektionen gefaltet und validiert. A02/C02 bleiben historisch unvollständig. Nur die beschriebenen Eingaben wurden gezielt erneut ausgeführt. Bildzeitpunkte können mit der Rechnerlast variieren.
- [Prüfsummen der neuen Nachweise](pruefung/332/SHA256SUMS). Das separat mit `git archive` erzeugte Produktordner-ZIP enthält 1.299 Einträge und hat SHA-256 `b5913897871a2131338412ae331a12534653505f16002f261f20c80f2d08fed4`. Das oben verlinkte GitHub-Archiv umfasst den gesamten Commit mit eigenem Wurzelverzeichnis.

Aus dem Verzeichnis `avereth-engine` des Produktcommits mit Node 24, Playwright, Chromium und für die Hosttests der markierten ST-Sandbox ausführen. `REPORT` verweist auf das Verzeichnis dieses Berichts im main-Checkout. `AVERETH_ST_DIR` verweist auf die dort separat vorbereitete SillyTavern-Kopie der Sandbox.

```bash
unset OPENROUTER_API_KEY OPENAI_API_KEY ANTHROPIC_API_KEY FEATHERLESS_API_KEY GEMINI_API_KEY
CHECK="$REPORT/pruefung/332"
WORK="$(mktemp -d)"
tar -xzf "$REPORT/ORIGINALE.tar.gz" -C "$WORK"
npm run --silent test:release -- --json
node "$CHECK/a332replay.mjs" "$WORK" "$WORK/out"
npm run smoke:st:isolated
node "$CHECK/a332cast.mjs" "$WORK" "$WORK/out"
node "$CHECK/a332st.mjs" "$WORK" "$WORK/out"
node "$CHECK/a332fit.mjs" "$WORK" "$WORK/out"
```

## Persönliche Spielprobe

Rogue mit Bogen bis Bell Vale spielen. Vor Twin Shot den Bestand prüfen und im Nahkampf den Wechsel zum Dolch ausprobieren. Ise freiwillig helfen und ihre unabhängige Ankunft beobachten. Bei der Gilde zuerst nur den Koffer übergeben, den offenen Auftrag und das Guthaben prüfen, dann bewusst abrechnen. Anschließend Rückzug, Rast, erneute Jagd und einen Rüstungsvergleich ausprobieren. Besonders relevant bleiben natürliche Sprache, Lesetempo, Animationen und Ton auf der eigenen Hardware. Die persönliche Freigabe steht aus. [Registerprüfung](pruefung/332/register.log).
