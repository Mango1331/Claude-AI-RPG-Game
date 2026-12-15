# E2 · Schlanke Stimme der Aushänge: N, K, O im Vergleich

Stand 2026-12-15. Grundlage: Produkt .295 (A0 `c7958ede`, `a295:` = `<A0-Checkout .295>`, nur gelesen, `git status` leer), Prototyp `proto/schlank/` des Bauagenten (E1), Daten `proto/data/welt295.json`. Pfade ohne Präfix beziehen sich auf `<Arbeitsordner>/proto/`. Kennzeichen: **[M]** gemessen, **[S]** Schätzung, **[A]** Annahme. Es gab keinen Modell- und keinen Netzaufruf.

## 0 · Ergebnis

1. Die Mechanik eines Aushangs kommt ganz aus dem Gerüst (`schlank/auftrag.mjs`). Die Stimme besteht nur aus drei Textfeldern (titel, auftraggeber, anlass). Das Kartenobjekt `v` liest keine Variante, und keine ändert es (`schlank/stimme.mjs:226`, Test `schlank/stimme.test.mjs:101`, `:159`).
2. In allen drei Varianten ist **N** die Grundlage, weil der Erzähler das Lesen des Bretts ohnehin erzählt. K und O ändern nur, woher der Kartentext kommt.
3. Der N-Block misst im Mittel **2.079 Zeichen [M]**. Das sind 15,5 % des heutigen Brettprompts (13.403) und 49 % des heutigen Lese-Blocks aus READS-Zeile und Gildenregel (≈ 4.242). Einen eigenen Aufruf gibt es nicht.
4. Der Parser von **K** ist total. 12.000 zufällige und feindliche Antworten führen nie zu einem Wurf und nie zu einer Mechanikänderung, und alle 32 Mutanten des Parsers fallen auf [M]. Jeder eigene Aufruf kostet laut V4-Regression aber etwa **40–52 s [S]**, davon 26 s fest. Diese Wartezeit soll gerade wegfallen.
5. **O** kostet zur Laufzeit nichts und ist ab dem Autorenprozess fehlerfrei (Lint). Mit 6 Paketen für 6 Heimlandschaften deckt es aber nur **22–49 %** der Aushänge ab, und **39–58 %** der Haken wiederholen sich binnen 7 Tagen [M]. Der Hallenumkreis hat 28 Landschaften und 101 Anlaufstellen.
6. **Empfehlung:** Stufe 1 nimmt N mit Datenrückfall, ohne Zusatzaufruf. O dient als optionale Anreicherung, nur wo ein Spieltest fade Datentitel zeigt. K kommt in Stufe 1 nicht, der Parser bleibt als Reserve (§7).

## 1 · Iststand und Messbasis

| Größe | Wert | Quelle |
|---|---|---|
| Brettprompt (System 11.831 + Nutzer 1.572) | 13.403 Z. | V1 §1, `a295:src/v4/guild.js:1464-1568` (boardRequest) |
| Prüf-, Reparatur- und Ersatzstellen | 45 | V1 §3 |
| READS-Zeile beim Lesen | 1.909 Z. bei 2 Aushängen (fester Teil 796, je Zeile 539–573) → ≈ 3.570 bei 5 [M/S] | `a295:src/v4/commands.js:2954-2963`. Inline-Probe: parseBoard/bookBoard auf User29-Fixture, nur gelesen, danach `git status` leer |
| Gildenregel im Erzählkontext | 672 Z. | `a295:src/context.js:1211` (V2) |
| Erzähler-Questblock bei aktiver Jagd | ≈ 2.017 Z. (242+29+541+572+490+143) | V2 §1 (`verein/v2/hunt_narrator.mjs`) |
| Brettzeit Nutzerroute | Median 82 s, Mittel 100 s, max 190 s | V4 §0.5 |
| Brettanlässe mit zweitem Aufruf | 46 % (98/212); 12/212 ohne Brett | V4 §0.1 |
| Regression Dauer | 26,0 s + 36,1 ms je Ausgabetoken, r = 0,44 (schwach) | V4 §7 |
| Zeichen je Inhaltstoken | 3,4 | V4 §5.2 |
| Echte Brettantworten: erste Antwort je Anlass | 211, davon 104 mit Codezaun (49 %) [M] | `testrun_10b/**/chat-completions.jsonl.xz`, role board, repair false; `listings` + `variable` + `fallback_hunt` (python -I, nur gelesen) |
| title (n 1.256) | Median 33, p95 50, max 68 Z.; Ziffer in 14,9 %, Zahlwort 5,3 % [M] | dto. |
| client (n 1.256) | 34 / 53 / 76 Z.; Ziffer 0 % [M] | dto. |
| task (n 299) | 181 / 287 / 386 Z.; Ziffer 9,4 %, Zahlwort 10,4 % [M] | dto. |
| Neue Aushänge je Tag und Halle (Planer E1) | 1,67; je Landschaft ≤ 1,7–3,4 je 7 Tage, je Anlaufstelle ≤ 0,9–1,3 [M] | Lauf 6 Hallen × 5 Saaten × 30 Tage mit `schlank/brett.mjs`, `schlank/kern.mjs` |

Die Längengrenzen `GRENZE = {titel 70, auftraggeber 80, anlass 300}` (`stimme.mjs:19`) folgen aus diesen Maxima bzw. p95. Der K-Prompt verlangt weniger (60/60/240).

## 2 · Gerüst und Rückfall (für N, K, O gemeinsam)

- `geruest(welt, aushaenge, {halle, saat, pakete})` (`stimme.mjs:81-93`) ist eine reine Funktion. Sie liefert je Aushang: slot, `v` (unverändert), Datenhaken (Spur, Landschaftszeile, Ring, Weg; `:35-45`), Kontakt und Kartentext ohne Aufruf (O-Haken, sonst Daten). Dazu kommt `herkunft` je Feld.
- Der Kontakt ist eine Anlaufstelle der Halle ohne Gilde, gewählt mit `hash(saat, v.id, 'stelle')` (`:29-32`). Sie wird zum Auftraggeber der Karte.
- Rückfalltexte (`:50-59`) mit Beispielen aus Ashbridge, Tag 1, Saat 7 [M]:
  - ERLEGEN: „Hunt: river slime at Miller’s Run“ · Bread Cross · „Floating foam against the flow, reported at Miller’s Run in Ashbridge March.“
  - RÄUMEN: „Clear Scarp Hold, floor 1“ · The High Keep · „A torn signal cord above the old toll stair. Below: goblin signal galleries and trained quill beetles.“
  - STELLEN: „Wanted: ‹Sonderrolle›“ · Anlaufstelle · „‹Sonderrolle› rules|guards ‹Dungeon›, floor n. ‹Tor›.“
- Jeder Rückfalltext läuft durch `saeubere` (`:149-159`). Test `stimme.test.mjs:207` prüft alle möglichen Wahlen (F und E, alle Hallen, > 300): Der Text ist nie leer, bleibt in der Grenze und enthält keinen Platzhalter.

## 3 · N · Erzählerblock im ohnehin laufenden Zug

- `REGEL_N` (`stimme.mjs:96`) hat 3 Sätze und 444 Zeichen. Inhalt: Die Fakten der Karte stehen fest, nichts wird geändert, ergänzt oder erfunden. Die betrachteten Aushänge bekommen eine Stimme (wer, warum jetzt, Ton), ohne die Karte aufzusagen. Was der Erzähler ergänzt, ist Farbe und kein Vertragsbestandteil.
- `erzaehlerBlock` (`:125-130`) setzt sich zusammen aus Regel, Kopf „READS the F board at …, day d — n notices:“, einer TERMS-Legende (nur für die vorhandenen Bausteine, `:99-104`, `:122`) und je Aushang einer Zeile (`zeile`, `:107-120`). Beispiel [M]:
  `[2] CLEAR · "Clear Scarp Hold, floor 1" · client: The High Keep (Garnison & Feuerwache) · Scarp Hold, floor 1: 3 encounters, head the Throat of the Scarp · ring 1 via Alter Steinbruchpfad (2 stops) · F L5, 180 gold · sign: a torn signal cord above the old toll stair · land: goblin signal galleries and trained quill beetles`
- Größe über 900 Bretter (6 Hallen × 5 Saaten × 30 Tage; nur Tage mit offenen Aushängen) [M]: Mittel **2.079**, min 1.965, max 2.323 Z. Je Halle liegt der Wert zwischen 2.055 und 2.094 (`tools/baue_schlank_html.mjs:55-78`).
- Zum Vergleich: V1-Brettprompt 13.403 (N = 15,5 %), heutiges Lesen 3.570 + 672 ≈ 4.242 (N = 49 %), V2-Questblock bei aktiver Jagd ≈ 2.017 (gleiche Größenordnung, aber ein anderer Moment).
- N ersetzt die Darstellungsregeln und Zeilen der READS-Zeile (`a295:src/v4/commands.js:2958-2963`). Dort verlangt das Produkt bereits: „Tell the reading briefly, atmosphere and NPC reactions“. Ob die Gildenregel (`a295:src/context.js:1211`) daneben bleibt, gehört nicht zu E2 (siehe E4).

## 4 · K · schlanker Kreativaufruf (optional)

- Eingabe: `SYSTEM_K` (575 Z., `stimme.mjs:132`) und die Gerüstzeilen ohne Kartentext, dafür mit `contact:` (`kreativPrompt`, `:135-139`). Die Eingabe misst im Mittel **1.932 Z.**, min 1.824, max 2.045 [M].
- Ausgabe: `[{slot, titel, auftraggeber, anlass}]`. Die Synonyme title, client und hook werden ebenfalls gelesen (`:20`).
- Totaler Parser `leseKreativ(text, gs)` (`:211-224`), Ablauf:
  - Er entfernt den `<think>`-Teil bis zum letzten `</think>` und kappt die Eingabe bei 20.000 Zeichen.
  - Kandidaten sind der ganze Text, der Codezaun, `[…]` und `{…}`. Bleibt kein Kandidat übrig, sucht ein linearer, zeichenkettenbewusster Scan die innersten vollständigen Objekte (`:167-201`).
  - Die Slotnummer kommt aus einer Zahl oder aus Ziffern in einem kurzen Text („slot 2“). Der erste Eintrag je Slot gewinnt. Es gibt keinen Bereichstest, denn gelesen wird nur über die Slots des Gerüsts (`:203-207`).
  - Je Feld wird nur ein String übernommen, gesäubert (Steuer-, unsichtbare und Richtungszeichen, einsame Surrogate, Markup `<>{}[]`$\|`) und an einer Wortgrenze mit „…“ gekappt. Sonst gilt der Gerüsttext.
  - `v` wird weder gelesen noch berührt.
- Dauer [S], nach Regression V4:
  - Handgeschriebene Beispielantwort, Ashbridge Tag 1 (`tools/baue_schlank_html.mjs:34-53`, 1.288 Z. ≈ 379 Token): **39,7 s** ohne Reasoning, **49,3 s** mit 267 Reasoning-Token (V4-Median).
  - Mit den V4-Feldmedianen (1.490 Z. ≈ 438 Token): **41,8–51,5 s**.
  - Heute dauert das Brett im Median 82 s. Der feste Anteil von 26 s bleibt bei jedem eigenen Aufruf.
- Konsistenz:
  - Nach Wischen und erneutem Planen ist der K-Prompt identisch (Test `stimme.test.mjs:183`). Ein Cache mit Schlüssel `hash(kreativPrompt)` liefert dann dieselben Texte ohne Aufruf. Vorbild im Produkt ist `a295:src/v4/runtime.js:863-877` (Wiederverwendung der Brettantwort bei gleichem `reqHash`).
  - Ohne Cache gibt jedes Neuplanen neue Titel. Für `neuLaden` müssten die Texte im Log stehen. Dafür wäre ein neuer Ereignistyp nötig, den der Kern heute nicht hat.
- Demo [M]: Ein abgeschnittenes Muster ergibt 9 von 15 Feldern vom Modell, die übrigen 6 kommen aus den Daten. Eine Karte kann also Modelltitel und Datenauftraggeber mischen.

## 5 · O · Hakenpakete aus dem Autorenprozess

- Format `avereth.haken/1` (`stimme.mjs:228-283`):
  - Schlüssel sind `landschaft:<atlas-id>` (Ort des Auftrags) oder `anlaufstelle:<atlas-id>` (Kontakt). Die Anlaufstelle hat Vorrang.
  - Ein Haken ist `{id, fuer: Bausteine, titel?, auftraggeber?, anlass?}`. Er gilt ganz oder gar nicht, und fehlende Felder kommen aus den Daten.
  - Platzhalter sind nur `{ort}`, `{wesen}` und `{stelle}` (`:62-68`).
  - Die Wahl trifft `hash(saat, v.id, 'haken')` (`:71-79`). Das ist reine Laufzeit, ohne Zustand.
- Beispielpakete: 15 Haken für die 6 Heimlandschaften (vale-09 3, cael-06 3, dusk-04 3, vale-10 2, cael-09 2, dusk-08 2) und ein Formatbeispiel `anlaufstelle:town.alderwatch.at4`, das nur den Auftraggeber setzt.
- Lint beim Autorenprozess, nicht zur Laufzeit (Test `stimme.test.mjs:240-271`):
  - Format und Schlüssel existieren in den Daten; 2–3 Haken je Landschaft; eindeutige ids; nur gültige Platzhalter.
  - **Keine Ziffern, keine Zahl- und Mechanikwörter** (Lohn, Stufe, Zählung, Beweis, Frist).
  - Jede mögliche Füllung bleibt ohne Kappen in der Grenze.
  - Die Texte sind zählneutral („{wesen} sign“, „there is {wesen} about“) und passen damit zu jeder Anzahl.
- Sprache **Englisch**, weil:
  - Erzählkontext, Produktkarte (`a295:src/v4/commands.js:1007-1012` boardCard) und die Daten, die in den Text eingesetzt werden (Art, Spur, Tor, Sonderrolle), englisch sind. Ein deutscher Haken ergäbe Mischtext auf der Karte.
  - Die deutschen Atlaszeilen (Landschaftszeile, Text der Anlaufstelle) gehen schon heute so in den englischen Erzählkontext (`a295:src/v4/local_context.js:56`). Sie stehen hier nur als Datenhaken in der Erzählerzeile, nie im Kartentext.
- Messung mit Paketen [M] (`tools/baue_schlank_html.mjs:55-78`):

| Halle | Abdeckung | Wiederholung ≤ 7 Tage | O-Block Ø Z. |
|---|---|---|---|
| Alderwatch | 49 % | 57 % | 2.362 |
| Glassmere | 33 % | 49 % | 2.304 |
| Ashbridge | 28 % | 46 % | 2.303 |
| Crownheart | 22 % | 39 % | 2.230 |
| Asterhall | 25 % | 44 % | 2.253 |
| Blackgate | 46 % | 58 % | 2.424 |

  Insgesamt misst der O-Block im Mittel 2.313 Z. (min 2.070, max 2.951), wegen der `pitch:`-Zeile. Für volle Abdeckung des Hallenumkreises fehlen 22 von 28 Landschaften (`welt295.json`: 115 Gebiete, 28 Landschaften, 101 Anlaufstellen ohne Gilde). Mit 2–3 Haken je Landschaft bleibt die Wiederholung hoch, weil je Landschaft bis zu 3,4 neue Aushänge in 7 Tagen kommen. Weniger Wiederholung brächten etwa 8–15 Haken je Heimlandschaft [S] oder eine Regel „kein Haken zweimal binnen 7 Tagen“. Diese Regel braucht Zustand und ist erst bei Bedarf zu bauen.

## 6 · Vergleich

| | N · Erzählzug | K · Kreativaufruf | O · Hakenpakete |
|---|---|---|---|
| Kreativität | Kartentitel bleiben Datenvorlagen („Hunt: X at Y“). Die Stimme lebt in der Prosa beim Lesen, ist vielfältig, aber flüchtig. | Höchste Kreativität auf der Karte (wie V4: „Boars in the Melon Patches“, benannte Auftraggeber). | Kuratierte Karten, aber je Landschaft generisch (Obstwiesen-Haken für jedes Alder-Vale-Gebiet), Abdeckung 22–49 %, Wiederholung 39–58 %. |
| Wartezeit | 0 eigene Aufrufe; Planer im ms-Bereich (Demo 0,2–1,4 ms). Der Lesezug wird vielleicht 0–6 s länger [S, bei 0–170 Token mehr]. | +40–52 s je Brett [S]; fester Anteil 26 s. | 0 |
| Fehlerfreiheit | Ein ungültiges Brett ist unmöglich (kein Parser). Rest: Die Prosa widerspricht der Karte (nicht gemessen). | Ein ungültiges Brett ist unmöglich (Fuzz 12.000, Mutanten 32/32). Rest: Text widerspricht der Karte (14,9 % echte Titel mit Ziffern, „Level 1“). | Laufzeit ohne Risiko; Zahlen und Mechanikwörter schon beim Autorenprozess ausgeschlossen. Rest: Haken passt inhaltlich nicht zum Gebiet. |
| Konsistenz Edit/Swipe | Karte identisch (Test `:183`). Prosa wird neu gesprochen; erfundene Personen leben nur im Chat. Die Karte nennt die Anlaufstelle als festen Anker für die Abgabe. | Identisch nur mit Cache über den Prompt-Hash und Texten im Log; sonst neue Titel bei jedem Neuplanen. | Reine Funktion, identisch bei Swipe und Reload. Ein Paketupdate ändert hängende Aushänge, solange der Text nicht beim Aushang gespeichert wird. |
| Aufwand | ≈ 35 Zeilen (`stimme.mjs:96-130`) + Gerüst/Rückfall ≈ 65 Zeilen (`:29-93`); Anbindung an die READS-Zeile. | + ≈ 90 Zeilen Prompt/Parser (`:132-224`) + Aufrufpfad, Timeout, Cache, Textereignis im Log, Wartezustand in der UI. | + ≈ 20 Zeilen Wahl (`:62-79`) + Autorenarbeit für 22 weitere Landschaften (oder 101 Anlaufstellen) + Lint. |

## 7 · Empfehlung

**Stufe 1: N mit Datenrückfall, kein Zusatzaufruf.** Begründung:
- Der Nutzer will genau die Brettwartezeit loswerden (Median 82 s) und keine Reparaturen (46 %). N hat beides nicht.
- Die einzige Laufzeitregel ist eine Vertragsregel von 3 Sätzen. Der Erzähler spricht das Lesen schon heute; N gibt ihm nur einen halb so großen Block.
- Edit und Swipe ändern die Karte nicht. Der Auftraggeber der Karte ist eine echte Anlaufstelle der Halle und bleibt bis zur Abgabe stabil.

**O nur bei Bedarf:**
- Wenn der Spieltest zeigt, dass Datentitel die Lust auf Aushänge dämpfen, dann zuerst Pakete für die Heimlandschaft der Starthalle mit 8–15 Haken [S].
- Die Kosten liegen beim Autorenprozess, mit Lint.
- Der Paketstand gehört an den Aushang (Text beim Aushang speichern oder Paketversion im Log), sonst ändert ein Update hängende Karten.

**K nicht in Stufe 1:**
- Es gibt keinen konkreten fachlichen Bedarf, und der feste Anteil von 26 s widerspricht dem Ziel.
- Parser und Fuzz-Test bleiben als Reserve. Wird K später gebraucht, dann:
  - nur beim Aushängen, mit Cache über `hash(kreativPrompt)` und Texten im Log;
  - beim Fehlschlag gelten die Datentexte, ohne Reparatur;
  - die Regel „Ziffer im Titel → Datentitel“ ist dann begründet (14,9 % der echten Titel).

## 8 · Was ein natürlicher Spieltest zeigen müsste

Der Spieler kennt die Variante nicht. Gespielt wird mindestens 14 Spieltage an einer Halle, mit Lesen, Annehmen, Abgeben, Swipe und Edit.

1. **Lust:** Nimmt der Spieler Aushänge wegen der Stimme an? Indiz: Er nimmt in eigenen Nachrichten Bezug auf Auftraggeber oder Anlass.
2. **Widerspruch Prosa/Karte:** Anteil der Lesezüge, in denen der Erzähler Zahl, Ort, Stufe, Lohn oder Bedingung anders nennt als die Karte. Das lässt sich offline gegen die Karte prüfen. Ziel 0, jeder Fall wird protokolliert.
3. **Nur betrachtete Aushänge:** Spricht der Erzähler nur die angeschauten Aushänge oder sagt er alle fünf auf? Wie lang (Token) und wie schnell ist der Lesezug gegenüber heute? Die Schätzung „+0–6 s“ prüfen.
4. **Abgabe:** Bleibt der Auftraggeber zwischen Lesen und Abgabe derselbe, oder sucht der Spieler eine erfundene Person statt der Gilde?
5. **Swipe/Edit:** Die Karte bleibt gleich und die Prosa wechselt. Stört das, oder fällt es nicht auf?
6. **Wiederholung (nur mit O):** Bemerkt der Spieler wiederkehrende Haken innerhalb von 7 Spieltagen?
7. **Lesart:** Liest der Spieler die Karte oder die Prosa? Davon hängt ab, ob kreative Kartentitel (O/K) überhaupt etwas bringen.
8. **Sprache:** Übernimmt der Erzähler deutsche Atlaswörter („Alter Steinbruchpfad“, „Flussauen und Kiesbänke“) in die englische Prosa?

## 9 · Prüfungen

- `cd <Arbeitsordner>/proto && node --test schlank/*.test.mjs`: **41/41 pass** (32 aus E1, 9 neu in `schlank/stimme.test.mjs`), ≈ 3,6 s [M].
- Die 9 neuen Tests:
  - `:101` Fuzz mit 12.000 Antworten in 16 Kategorien, plus Extremfälle und Nicht-Text-Eingaben.
  - `:141` Slots; `:150` Grenze und Säubern.
  - `:159` Keine Mechanik aus Text: Der Kern zahlt `v.lohn` erst nach `v.anzahl` Erlegten, Erzähltes lehnt er ab.
  - `:183` Swipe-Determinismus; `:207` Rückfall für alle Wahlen.
  - `:224` N/K-Form; `:240` O-Lint; `:273` leere Antwort ergibt Daten.
- Mutationsprobe am Parser und an der Säuberung: 32 Mutanten, **32 erkannt**. Der erste Lauf erkannte 26/30. Danach wurden Fallen geschärft und zwei überflüssige Regeln (Hüllenregel, Slot-Bereichstest) entfernt. Die Kopien sind gelöscht.
- `node tools/baue_schlank_html.mjs` erzeugt `Schlankes-Brett.html` (163.235 Bytes) mit CSP `default-src 'none'` (`:278`) und Skript-Escaping (`:274`) und gibt die Messwerte als JSON aus.
- Playwright (chromium, inline, nicht gespeichert) [M]:
  - Keine Konsolenfehler und keine Netzanfragen. 6 Hallen × Tage {1, 4, 17, 30} × 4 Reiter ergeben 480 Karten und 0 leere Ansichten.
  - K-Knöpfe, Felder vom Modell: Beispiel 15/15, abgeschnitten 9, Codezaun 9, Zusatzfelder 9, falsche Slots 6, Zahlen statt Text 4, Müll 0, leer 0. Jeder Fall zeigt „Mechanik unverändert ✓“.
  - Getipptes `<b>Live</b>` erscheint als „bLive/b“. Die Karte bleibt bei L5 · 180 Gold · 750 XP.
  - Screenshot: `verein/schlank.png`.

## 10 · Widersprüche zur Arbeitshypothese (`verein/00_ARBEITSHYPOTHESE.md`)

- **:12 „höchstens ein Index in eine Engine-Liste“ ist nicht nötig.** Den Kontakt wählt der Hash (`stimme.mjs:29-32`), das Modell schreibt nur Freitext. Ein Index wäre ein mechanikartiges Feld mit eigenem Bereichstest.
- **:11 N allein gibt keine kreativen Karten.** Die Karte trägt Datenvorlagen, die Kreativität steht nur in flüchtiger Prosa. Wer Titel wie in V4 will, braucht O oder K.
- **:13 O „je Landschaft oder Anlaufstelle“ trägt schwächer als angenommen.** Der Hallenumkreis hat 28 Landschaften und 101 Anlaufstellen. Die 6 Heimlandschaften decken nur 22–49 % ab, die Wiederholung binnen 7 Tagen liegt bei 39–58 %, und Landschaftshaken sind generisch.
- **:12 „Kein Reparaturaufruf“ hält**, führt aber zu Mischkarten. Ein Teil der Felder kommt vom Modell, der Rest aus Daten (Demo: 9/15 bei abgeschnittener Antwort).
- **N ist kein neuer Baustein.** Es ist die heutige READS-Zeile (`a295:src/v4/commands.js:2958-2963`) ohne Brettaufruf und halb so groß.

## 11 · Offen

- Die Wirkung von N auf Länge und Zeit des Lesezugs und die Widerspruchsrate Prosa/Karte sind ohne Modellaufruf nicht messbar. Nur ein Spieltest kann sie klären (§8).
- Die Kontaktwahl per Hash passt nicht immer zum Auftrag (Beispiel: White Ward, ein Siechenhaus, schreibt eine Viper aus). Eine Passregel Anlaufstellen-Art ↔ Baustein wäre eine neue Regel und kommt erst bei Bedarf.
- Landschaftshaken nennen Auftraggeber der Heimstadt (z. B. „the cider wives of the Apple Ring“). Liegt dieselbe Landschaft im Umkreis einer anderen Halle, ist das fraglich. Nicht geprüft.
- Die Weg- und Atlaszeilen sind deutsch („Alter Steinbruchpfad“, „Hirtensteig“) und stehen in englischen Erzählerzeilen, wie heute im Produkt.
- O: Paketstand an den Aushang binden; Autorenprozess (Modell, Lint, Durchsicht) für 22 weitere Landschaften; Haken je Landschaft vs. Wiederholungsregel.
- K (falls je gebraucht): Textereignis im Kern-Log, Cache-Ort, Timeout, Ziffernregel für Titel.
- Das Zusammenspiel mit Gildenregel und Lorebook liegt bei E4.

## Dateien

- `proto/schlank/stimme.mjs` (283 Zeilen): Gerüst, Rückfall, N, K, O, HAKEN.
- `proto/schlank/stimme.test.mjs` (281 Zeilen): 9 Tests.
- `proto/tools/baue_schlank_html.mjs` (319 Zeilen): Messung und Bündelung.
- `proto/Schlankes-Brett.html`: eigenständig, ohne Netz; Reiter Engine / N / K / O / Was entfällt.
- `verein/schlank.png`: K-Reiter, Ashbridge Tag 1, „abgeschnitten“.
