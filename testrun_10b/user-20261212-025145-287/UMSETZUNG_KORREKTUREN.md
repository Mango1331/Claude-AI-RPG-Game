# User28 – gezielte Korrekturen: Umsetzung und Abnahme (Implementiererbericht)

**12.12.2026 · Claude, Auftrag „Avereth – Gezielte User28-Korrekturen“.** Die fünf freigegebenen Korrekturen U28-15, U28-03, U28-17, U28-02 und U28-08/24 sind auf `experiment/287-architecture-simplification` umgesetzt. Ausgangsstand war N10.1 [`d257bf64`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d257bf642af6812064497b2cbf1585dc66d96ca5), Endstand ist [`e8f4cf8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e8f4cf8c319db1d9e04684b99497808b8bd0f57b).

Dies ist ein Bericht des Implementierers. Ein unabhängiger GPT-Gegenreview steht noch aus. Nicht enthalten sind:
- eine Versionsanhebung (Engine weiter `4.3.0-c.6.6.287`, Planner und Extractor unverändert);
- eine Produktübernahme, Installation oder Freigabe;
- zusätzliche Modellaufrufe und Naturtests.

Grundlagen: [Review 01](REVIEW.md), [Review 02](REVIEW_02.md) mit den Claude-Gegenreviews und die [Originale](manifest.json).

## Commits

| Commit | Inhalt |
|---|---|
| [`61bd3dc0`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/61bd3dc0c4bae3767769cc58fa9cbbd55ae6818e) | U28-15: Handels-ID-Zuordnung über offene Verkaufsentscheidungen, verständliche Ablehnung |
| [`052de44b`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/052de44b1a84e6a5b842341bdf3eb52cad5388a6) | U28-03: Standardband MEDIUM für neue anwesende Kreaturen |
| [`26b01f10`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/26b01f106d57ba407d82c586eb0f01a3ebcdd0a4) | U28-17: ACTIVE SCENE nennt auch vor der Erzählung eingesetzte Kreaturen |
| [`1537d5ca`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1537d5cadc6ffd3f77a6b5911313df0bc2578635) | U28-02: Flächenangriff – festes Band und Gegner-Anker nebeneinander, mit Warnung |
| [`b9cde171`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b9cde171ac9e439b8a2e4e9e32f3ea33d2a17f94) | U28-08/24: Handels-HUD mit einer Zeile je Ware, Einzelstücke per Knopf, Stapel mit „Alles“ |
| [`e8f4cf8c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e8f4cf8c319db1d9e04684b99497808b8bd0f57b) | Replay: geprüfte Datensätze der Schnellläufe angenommen; Regeltest angepasst (ADAPTED) |

Insgesamt 18 Dateien:
- Produkt: `world.js`, `catalog.js`, `loot.js`, `display.js`, `action_composer.js`, `ui_trade.js`, `ui/model/turn_changes.js`, `style.css`;
- fünf neue Testdateien und eine Fixture;
- zwei angepasste Tests (`hud07_rest`, `replay.test.js`);
- das ST-Prüfskript `trade_hud_smoke.mjs` und `accepted.json`.

## Umsetzung

### U28-15 Handels-ID-Zuordnung (T68/T69)

**Befund:** Der Extraktor sah offene Verkäufe nur als Namen („sale: F-Rank Wolf Pelt“). Sein Gebot nannte deshalb die IDs der ersten, bereits an Harsk verkauften Wolfsbeute. Die Engine lehnte beide Verkäufe ab, ohne Erklärung für den Spieler.

**Umsetzung, Prompt:** Der gemeinsame Katalog nennt jede offene Verkaufsentscheidung jetzt mit Menge, exakter Objekt-ID und Käufer. Diese Zeile sehen Extraktor und Planer (Rollen P/X derselben Quelle):

```
sale: 2 × F-Rank Wolf Pelt [obj.loot.wolf.pelt.f.enc_t61] to npc.exchange_buyer [Harsk]; no price agreed yet
```

**Umsetzung, Zuordnung (`world.js` `bid`/`chosenSale`):** Eine Gebotszeile mit fremder oder falscher ID wird nur dann auf die ausgewählte Ware umgelegt, wenn genau eine offene Verkaufsentscheidung sie belegt. Bedingungen:
- dieselbe Käuferin oder derselbe Käufer, derselbe Ort und dieselbe Stückzahl;
- dieselbe Beuteart (`lootStackOf`: gleicher Beutestapel, Kampfsuffix `.enc_…` abgezogen);
- Alaric hält die Ware in ausreichender Menge;
- die Entscheidung ist noch nicht vergeben, und ihr Objekt wird im Gebot nicht schon selbst genannt.

Jede Umlegung wird als Notiz `bid.object.assigned` protokolliert. Nur Beutestapel kommen dafür in Frage. Eine Zuordnung allein über gleiche Namen gibt es nicht, ebenso keinen zusätzlichen Modellaufruf.

**Ablehnung:** Bleibt die Ablehnung, erscheinen eine Systemzeile, eine Korrektur für die nächste Antwort und eine HUD-Notiz:
- Systemzeile: „BID NOT RECORDED — … Nothing was sold …“;
- HUD-Notiz: „Gebot nicht übernommen (es nannte Ware, die Alaric nicht gehört) – nichts verkauft, Ware und Gold unverändert; erneut nach einem Gebot fragen“.

**Unverändert bleiben:**
- Besitzschutz: Gebote gelten nur für Ware, die Alaric hält;
- Mengenprüfung;
- Preis- und Wortprüfung;
- Zustimmung: Verkauft wird erst durch Alarics Annahme.

### U28-03 Fehlende Kampfdistanz (T20, T60)

**Befund:** Der Quarzschleim aus T20 war erzählt anwesend, hatte aber kein Band. Er war deshalb kein taktisches Ziel.

**Umsetzung (`world.js` `newEntity`):** Eine neu angelegte Kreatur bekommt ohne genanntes Band MEDIUM, wenn sie anwesend ist (`present !== false`), gesehen wird (nicht `unseen`) und nicht jenseits einer Schwelle gesichtet ist.
- Ein ausdrückliches Band der Antwort oder eine Positionszeile im selben Datensatz hat Vorrang.
- Abwesende, nur gehörte oder jenseits einer Schwelle gesichtete Kreaturen bekommen kein Band und sind keine Ziele.
- Kampfeinstieg und Kampfregeln sind unverändert.

### U28-17 Active-Scene-Anzeige (T51/T53)

**Befund:** Die Jagd setzte die Schilfkatze schon vor der Erzählung in die Szene. Die Zeile ACTIVE SCENE der Antwort nannte sie deshalb nicht.

**Umsetzung (`display.js` `worldPanel`):** Eine Kreatur, deren Anwesenheit in diesem Zug begann (`scene.since[id] === turn`), gilt für diese Antwort als neu enthüllt. Ab dem nächsten Zug ist `since` älter, und sie wird nicht erneut angekündigt. Es ist eine reine Anzeigeänderung; Zustand und Ereignisse bleiben gleich.

### U28-02 Flächenangriff: festes Band oder Gegner-Anker (M37)

**Umsetzung (`action_composer.js`, `style.css`):** Die bestehende Wahl wird nebeneinander gezeigt und beschriftet:
- „Festes Band:“ mit den Bändern;
- „Gegner als Anker:“ mit jedem Gegner, als Knopf mit `aria-pressed`.

Die Zusammenfassung trägt „(festes Band)“ oder „(folgt dem Ziel)“.

Ein Hinweis unter der Wahl nutzt die bestehende Vorschau der Engine, wer vor Alaric handeln kann:
- Bei festem Band warnt er: Wer das Band vorher verlässt, wird nicht getroffen. Steht dort niemand mehr, entfällt der Angriff ohne Kosten.
- Er empfiehlt dann den Anker.
- Beim Anker erklärt er, dass die Fläche dem Gegner folgt.

Gesendet wird unverändert: `expected_band` nur beim Band, beim Anker kein `expected_band`. Kampfmechanik und Initiative bleiben gleich.

### U28-08/24 Mengenwahl beim Handel (T68)

**Umsetzung (`ui_trade.js`, `style.css`):** Jede Ware steht in einer eigenen Zeile mit Name, Bestand und Bedienung.
- Einzelstücke: ein Knopf „Hinzufügen“ / „✓ Hinzugefügt“, ohne Mengenwahl.
- Stapel: ein Zahlenfeld (höchstens der Bestand) und „Alles“. „Alles“ setzt die größte zulässige Menge, bei Händlerlosen ein Vielfaches der Losgröße.
- Bei langen Namen und schmalem Fenster (380 px) bleibt jede Bedienung in der Zeile ihrer Ware.
- Die Bestandsgrenze bleibt: Eine Übermenge sendet nichts.

Dieselbe Zeile dient auch den Händlerlosen (Kaufseite): Einzellose erhalten dort ebenfalls den Knopf.

## Tests

Rot bedeutet: auf dem Ausgangsstand `d257bf64` mit denselben Tests ausgeführt.

| Paket | Neue Zieltests | Rot | Grün | Betroffene Regression |
|---|---|---|---|---|
| U28-15 | `tests/v4/u28_trade_ids.test.js` (8, Fixture aus den User28-Originalen) | 6 rot, 2 Schutzfälle grün | 8/8 | 29 Dateien 323/323 |
| U28-03 | `tests/v4/u28_band_scene.test.js` (6, echte Extraktorantworten T20/T60) | 2 rot, 4 Schutzfälle grün | 6/6 | `test:core` 397 Dateien 3975/3975 |
| U28-17 | `tests/v4/u28_active_scene.test.js` (4, echte Datensätze T51/T53) | 2 rot, 2 Schutzfälle grün | 4/4 | `test:quick` 47 Dateien 538/538, `test:ui` 287/287 |
| U28-02 | `tests/ui/u28_area_anchor.test.js` (3, Zustand vor M37) | 3 rot | 3/3 | `test:ui` 290/290, Kampf/Fläche `test:quick` 9 Dateien 102/102, Live-Runner hud17/08/09 6/6 |
| U28-08/24 | `tests/ui/u28_trade_qty.test.js` (3, Zustand vor T68 bei Harsk, mit Stylesheet) | 3 rot | 3/3 (dreimal stabil) | `test:ui` 293/293 (41 Dateien), Handel `test:quick` 22 Dateien 229/229 |

Ausdrücklich verlangte Prüfungen:
- **Wiederholter Beuteverkauf:** T68 und T69 mit den echten Extraktorantworten und alten Wolfs-IDs. Das Gebot wird für die gewählten Stapel aufgezeichnet und kann angenommen werden; Geld und Besitz stimmen danach.
- **Gemischte Warenangebote:** T68 mit Fellen und Reißzähnen über die Zuordnung, sowie im HUD über „Hinzufügen“, „Alles“ und eine Zahl. Die Anfrage enthält genau diese Zeilen; die Übermenge bleibt gesperrt.
- **Echter Fremdbesitz:**
  - Ein Stück, das wirklich jemand anderes besitzt, wird nie zugeordnet. Das ganze Los wird mit Korrektur abgelehnt.
  - Andere Stückzahl, kein Käufer in der Entscheidung oder nur gleicher Name führen zu keiner Zuordnung.
  - Im Replay `b19-rogue#44` liegt die Rüstung in Harrows Schmiede; sie wird abgelehnt und jetzt erklärt.
- **Kampfeinstieg:** Der Angriff auf den Schleim startet den Kampf mit ihm auf MEDIUM.
- **HUD-Darstellung:** ACTIVE SCENE, Flächenwahl und Mengenwahl, jeweils mit Playwright.

**Angepasste Tests (ADAPTED):**
- `hud07_rest`: Die Einzelportion Suppe wird jetzt über `add:l1` hinzugefügt.
- `trade_hud_smoke.mjs`: Mengen per Knopf, „Alles“ oder Zahl; die Tab-Reihenfolge geht über „Alles“.
- `replay.test.js`: Der Regeltest nimmt `b19-mage#22` statt `b19-mage#20` als unveränderten Beispielfall.

## Replay

### Schnellläufe

Gemeint sind `b16-rogue-sale`, `b18-mage`, `b19-mage`, `b19-rogue`. Gegenüber dem Ausgangsstand ändern sich genau 19 Datensätze:
- **18 × U28-03:** Nur das Ereignis `scene.entered` trägt jetzt MEDIUM statt keines Bands. In allen 18 folgt im selben Datensatz eine ausdrückliche `scene.position`, die gewinnt. Endzustand und übrige Ausgaben sind unverändert.
- **1 × U28-15 (`b19-rogue#44`):** Die bestehende Ablehnung erhält die neue Korrektur- und Systemzeile. Ereignisse und Buchungen sind unverändert.

Hinzu kommen 4 Datensätze aus N10.1 (`b18-mage#29`, `b19-mage#61/#71/#75`: Suche ohne Wurf). Sie waren schon auf `d257bf64` offen, weil N10.1 die Schnellläufe nicht nachgespielt hatte.

Alle 23 Datensätze sind einzeln geprüft und in `accepted.json` aufgenommen:
- Ursachen `U28-03-BAND`, `U28-15-BID`, `N10.1-SEARCH`;
- drei bereits angenommene Datensätze mit erneuertem Fingerabdruck: `b16-rogue-sale#30`, `b19-mage#66`, `b19-mage#88`.

Ergebnis: `replay.test.js` 10/10, `fold_integrity.test.js` 14/14. Vor der Annahme lief `test:replay` auf `b9cde171` mit 427/429; die zwei Fehlschläge betrafen genau diese Fälle.

### Vollständige Korpora

Sie wurden wie seit N10 nicht angenommen und nicht neu referenziert.

| Korpus | Ausgangsstand `d257bf64` | Endstand `b9cde171` |
|---|---|---|
| Batch, 2235 Fälle | 408 abweichend, 167 nicht angenommen | 508 abweichend, 280 nicht angenommen (protocol 99, state:mechanical 149, diagnostic 32) |
| Modern, 298 Fälle | 11 offen | 19 offen, dazu 1 geänderter Fall mit bekanntem Fehler |

**Modern:** Neu offen bzw. geändert sind 9 Extraktorfälle. Alle wurden einzeln gegen den Ausgangsstand verglichen (Prompt und Ausgabe):
- 8 Fälle (`cypress-250#62`, `hearth-243#76`, `heron-250#120`, `martin-251#12`, `moss-242#48`, `moss-242#60`, `vale-242#30`, `vale-242#34`): Nur `scene.entered` erhält MEDIUM (U28-03). Prompt und Weltstand sind unverändert.
- `rowan-244#76`: Nur die Verkaufszeile im Extraktorprompt ist genauer, jetzt „1 × … [obj.loot.risen_bones.bone.f] to npc.npcbonetrader [Trader]“ (U28-15). Ausgabe und Weltstand sind identisch mit dem Ausgangsstand. Der Fall war vorher mit exaktem Eintrag angenommen.

**Batch:** Beide Engines wurden auf demselben Korpus gegeneinander verglichen, Datensatz für Datensatz (Ereignisse, Korrekturen, Systemzeilen, Ablehnungen, Fortsetzung). Genau 117 der 2235 Datensätze ändern sich:
- **114 × U28-03:** Nur `scene.entered` trägt MEDIUM statt keines Bands. Alle übrigen Ereignisse, Würfelpositionen und Ausgaben sind gleich.
  - In 113 Fällen folgt im selben Datensatz eine ausdrückliche Position; der Endzustand ist unverändert.
  - Einzige Ausnahme ist `b18-warrior#64`: ein gesehener, kalbgroßer Keiler, der vor Alaric über den Weg flieht. Er steht jetzt auf MEDIUM und wäre ein Ziel. Das ist die beabsichtigte Wirkung.
- **3 × U28-15:** Nur Korrektur- und Systemzeile einer schon bisher abgelehnten Gebotszeile sind neu.
  - `b19-rogue#44`: Die Rüstung liegt in Harrows Schmiede.
  - `b17-warrior#22` und `b18-warrior#232`: Das Gebot nennt die Vorlagen-ID `item.starter_longsword_r2` statt eines Weltobjekts. Die Meldung lautet „… is nothing he holds“.

Sonst ändert sich nichts: keine Buchung, kein Geld, kein Besitz, kein Kampf- oder Würfelverlauf. Die Zunahme der nicht angenommenen Fälle (167 → 280) kann deshalb nur aus diesen 117 Datensätzen stammen. Darunter sind zuvor mit exaktem Fingerabdruck angenommene Datensätze. Die 23 Datensätze der Schnellläufe sind jetzt angenommen.

## Isolierte ST-/HUD-Prüfung

Ausgeführt auf einem Snapshot von `b9cde171` in der Sandbox `/tmp/avereth-st-sandbox`. Verwendet wurden ST 1.19.1 und Chromium; es gab keinen Providerzugriff und keine persönlichen Daten.

| Modus | Ergebnis | Bezug |
|---|---|---|
| `trade_hud` | OK 46/46 | angepasstes Prüfskript; Mengen, Tastatur und schmales Fenster, Originalverkauf, Speichern/Neuladen |
| `hud_matrix` | OK 98/98 | |
| `campaign_current` (`smoke:st:isolated`) | OK 72/72 | |

Der Bericht kennzeichnet den Stand als „dirty“. Ursache ist allein das unversionierte `node_modules` im Snapshot.

## Verbleibende Einschränkungen

- **U28-15**
  - Es wird nur umgelegt, was genau eine offene Verkaufsentscheidung desselben Käufers belegt, und nur Beutestapel.
  - Nennt das Modell eine falsche ID, ohne dass eine passende Entscheidung offen ist, wird das Gebot weiterhin abgelehnt (jetzt erklärt).
  - Ob das Modell die neuen exakten IDs tatsächlich übernimmt, ist ohne Naturtest nicht gemessen.
  - Auch der Planer sieht die genauere Verkaufszeile.
  - Die Modelltexte (System, Korrektur) sind englisch; die HUD-Notiz ist deutsch.
  - Nennt ein Gebot eine Vorlagen-ID statt eines Weltobjekts (Batch: `item.starter_longsword_r2`, zwei Datensätze), lautet die Meldung „… is nothing he holds“. Das stimmt für die Engine, kann aber missverständlich wirken, solange Alaric diese Waffe führt. Die Ablehnung selbst bestand schon vorher. Eine Zuordnung über Vorlage oder Name ist bewusst nicht umgesetzt.
- **U28-03**
  - MEDIUM ist ein Standardwert. Schildert die Erzählung die Kreatur näher und fehlt eine Positionszeile, steht sie trotzdem auf MEDIUM.
  - Es gilt nur für neu angelegte Kreaturen; bekannte Kreaturen ohne Band verhalten sich wie bisher.
- **U28-17:** Es betrifft nur Kreaturen (NPCs unverändert) und nur den Zug, in dem die Engine sie eingesetzt hat.
- **U28-02:** Es ist nur eine HUD-Erklärung. Die Liste, wer vorher handeln kann, ist die bisherige Vorschau der Engine; sie ist kein Versprechen über die Bewegung der Gegner.
- **U28-08/24:** Die neue Zeile gilt auch für Händlerlose. Die Losgrößen bleiben erhalten.
- **Replay:** Der vollständige Batch- und Modern-Korpus bleibt offen (siehe oben). Vor einer regulären Übernahme ist eine Gesamtabnahme mit Referenzwechsel nötig.
- **Allgemein:** Alles liegt nur im Experiment, nicht im regulären Stand A0. Nicht ausgeführt wurden ein Natur- oder Browsertest mit echtem Modell und eine Reproduktion des Reload-Pfads im persönlichen ST-Profil.

## Prüfpunkte für den GPT-Gegenreview

1. `chosenSale`: Reichen die Bedingungen (Käufer, Ort, Stückzahl, Beutestapel, Bestand, Einmaligkeit) als Beweis? Hält der Ausschluss bereits im Gebot genannter Objekte doppelte Zuordnungen sicher fern?
2. `bidRefused`: Bricht die Ablehnung eines gemischten Loses weiterhin das ganze Gebot ab? Sind Wortlaut und Doppelungsschutz von System- und Korrekturzeile angemessen?
3. U28-03: Ist der Ausschluss über `present`, `unseen` und `sightAt` vollständig? Gibt es Antwortformen, in denen eine nur erwähnte Kreatur trotzdem `present` und gesehen ist?
4. U28-17: Kann `scene.since` in Sonderfällen (Wiedereintritt, Zugwechsel ohne Antwort) eine doppelte oder fehlende Ankündigung erzeugen?
5. U28-02/08/24: Bedienbarkeit (Tastatur, `aria-pressed`, schmale Fenster) und die unveränderten Sendedaten.
6. Replay: Stichprobe der 23 angenommenen Datensätze und der Batch-Analyse.
