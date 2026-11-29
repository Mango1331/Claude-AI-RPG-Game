# Craft (craftrpgs.com) – lohnt sich das für Avereth? (29.11.2026)

Auslöser: Diskussionen im OurDream-Discord und eine frühere GPT-Diskussion. Den Discord selbst konnte ich nicht lesen; die Recherche stützt sich auf öffentliche Quellen.

Frühere Einordnung: [AI-RPG-Recherche 28.10.2026](AI_RPG_RECHERCHE_20261028.md) §1/§2 (Craft-Zitat zu den „invisible walls“).

## 1. Was Craft heute ist

| Punkt | Stand |
|---|---|
| Herkunft | Nachfolger von Friends & Fables (F&F), vom selben Team. F&F läuft weiter, aber nur noch im Wartungsmodus als 5e-Erlebnis. |
| Status | Closed Beta ab 23.05.2026, öffentlich seit Ende Juli/Anfang August 2026 (Arcanum: 31.07., F&F-Post: 05.08.). Versionen noch „B0.0xx“, zuletzt B0.055 vom 19.11.2026. |
| Prinzip | Gehostete Plattform „Roblox für AI-RPGs“: Man baut Welt **und** Regelsystem selbst – Dateitypen mit Schema, Charakterbögen, Karten, Skripte, GM-Anweisungen. |
| Preise | Free (begrenzte Core-Modelle); Starter $19,99 bis Ultra $199,99 im Monat. Tagesenergie pro Nachricht, Credits ab $9,99/1000. |
| Modelle | Dutzende, wechselnd. Core: GPT-6 Luna, Muse Spark 1.3, DeepSeek V4.1 Flash, **GLM 5.3 Flash** (dasselbe Modell wie Avereth), MiMo V2.6 Flash. **Kein eigener API-Key, keine lokalen Modelle**, kein Self-Hosting. |
| GM-Harness | Gehört Craft, nicht dem Weltbauer. Harness 1 bis Ende Nov. 2026 abgekündigt; Welten, die nicht umziehen, werden unlisted. Harness 2 (29.10.) ist „10–20× schneller“. Harness 2.1 (16.11.) hat vier Werkzeuge: `find`, `read`, `research`, `update`. |
| Zustand | Der GM schreibt HP, Inventar usw. selbst per `update()` direkt in Felder. Eine Prüfung dieser GM-Schreibvorgänge ist **nicht dokumentiert**. Würfel rollt Code. Regeln „als Code“ gibt es erst seit 16.11. über JS-Skripte. |
| Skripte | JavaScript `defineScript`, Trigger vor/nach der Narration. Höchstens 30 pro Welt, 64 KB, 3 s, 30 Datei-Updates pro Lauf. Spielerwürfe, Karten mit Buttons. |
| Gedächtnis | Gesamtzusammenfassung von etwa 800 Wörtern, das letzte Kapitel und die Züge seither wörtlich, dazu ein Vektorindex. Nachschlagen verfällt am Zugende. |
| Karten | Verschachtelte Karten (Welt → Region → Stadt → Gebäude). Ausgänge „Arrives at“ zweiseitig verknüpft, Ortsgraph mit Warnung bei unerreichbaren Orten. Figuren haben keinen Ortswert: Ihr Token auf der Karte ist ihr Ort. Schnellreise von der Karte. |
| Korrektur | Edit (nur Text), Rewrite (Aktion und alles danach neu, Änderungen zuerst zurückgenommen), Delete / Delete from here. Datei-Versionen werden zurückgesetzt. |
| Mehrspieler | Nein; nur gemeinsames Bauen bis 5 Editoren. |
| Präsentation | Visual-Novel-Bühne mit Sprites, Ausdrücken, Cinematics, TTS, Musik, Video. Laut Reviews die stärkste Optik der Kategorie. |

**Offene Probleme laut Reviews:**
- Quelle: Arcanum RPGs, 4,4/5. Arcanum legt offen, dass die Entwickler Beta-Zugang und Abo gestellt haben.
- Das jüngste Geschehen wird verwechselt; NPCs vergessen eigene Versprechen.
- Eine „Karte–Narrator-Lücke“: Die Karte weiß, wo etwas ist, der Erzähler nicht.
- Der Erzähler bestimmt gelegentlich, was die Spielfigur tut oder sagt; seltener seit 2.1, aber nicht weg.
- Lange Wartezeiten bis Ende Oktober.
- Das Team nennt Kontextmanagement selbst sein schwierigstes offenes Problem.

## 2. Lohnt sich Craft für unsere Engine?

**Nein, nicht als Plattform für Avereth.** Die Gründe:

1. **Die Architektur ist das Gegenteil von Avereths Kern.**
   - In Craft entscheidet das LLM über den Zustand und schreibt ihn direkt. Validiert wird nur, wo ein Skript eingreift.
   - Bei Avereth bucht nur die Engine:
     - Planner → Autorisierung → Narration → Extraktion → Firewall/World;
     - nachrichtengebundene Ereignisse, gefaltet pro Swipe.
   - Genau das hat Craft nicht: keine Ankunftsregel, keine Szenenzuordnung, kein Ablehnen erfundener Wege.
2. **Unsere Regeln passen nicht in den Skriptrahmen.**
   - Avereth hat PULSE, Ortsbuch, Bewegungsnachweis, Kampf, Wirtschaft, Gilde, E-Rank und Party.
   - Das wären 30 Skripte à 64 KB mit 30 Updates pro Lauf, nur an Triggern vor/nach der Narration. Freie GM-Schreibvorgänge zwischen den Triggern kann ein Skript nicht abfangen.
   - Wegfallen würden auch die 3702 Tests, die Replays und die Prompt-Kontrolle.
3. **Abhängigkeit vom Anbieter.**
   - Kein eigener Schlüssel, kein lokales Modell, Preis pro Energie.
   - Craft wechselt das Harness, und Welten müssen nachziehen; Harness 1 wird Ende November abgeschaltet.
   - Unsere Kosten- und Modellwahl über OpenRouter ginge verloren.
4. **Kein Mehrspieler und kein Export laufender Spiele** (nur Welten).

**Wofür es sich lohnen könnte:**
- **Als Vergleich:** Der Free-Tier bietet GLM 5.3 Flash, also dasselbe Narrationsmodell. Ein kurzer eigener Test zeigt, wie viel vom Spielgefühl am Modell liegt und wie viel an der Engine. Kosten: null. Prüfpunkte wie im [OurDream-Vergleich §6](AI_RPG_RECHERCHE_20261028.md#6-ourdream-vergleich-eigener-test-des-nutzers).
- **Später als Schaufenster:** eine abgespeckte „Avereth-Welt“ auf Craft, um Spieler zu erreichen. Das wäre aber ein anderes Spiel mit weichen Regeln; das ist erst bei einem Publikumsziel sinnvoll.

## 3. Was wir technisch abschauen können

Nach Nutzen für uns sortiert. Nichts davon ist beauftragt.

| # | Idee bei Craft | Übertragung auf Avereth | Aufwand / Nutzen |
|---|---|---|---|
| 1 | **Bewegung von der Karte:** Move-Button, Schnellreise, Ausgänge mit „Arrives at“ | **Gibt es bei uns schon in klein:** Das Feld „Bekannte Wege“ im Aktionsbereich sendet `#go <Ort>` am Planner vorbei (`src/v4/known_routes.js`). Es zeigt aber nur schon besuchte Orte derselben Stadt bzw. den letzten Dungeonraum, höchstens 8. Ausbau: bekannte, noch nicht besuchte Orte, Ziele außerhalb der Stadt (Dungeon, Questziel, laufende Reise) und Ausgänge. | Mittel bis hoch für das persönliche Spiel. Fehlender GO ist laut Phase 1 der häufigste Planner-Fehler (12 von 27). Die automatisierten Serien tippen nur Freitext, dort wirkt es nicht; Ziele, die erst die Narration erfindet (der Ausrüster „zwei Straßen weiter“), sind noch kein Ort. |
| 2 | **„What changed“-Karte und Turn Inspector** (genau die Daten, die ans LLM gingen) | Spielerkarte „Änderungen dieses Zugs“ aus den gebuchten Ereignissen (Ort, Zeit, Geld, Personen, Ablehnungen); Inspector als Debug-Ansicht der P/N/X-Anfragen | Mittel. Das Panel kann das teilweise; für dich als Tester und für GPT-Reviews wären Ursachen schneller sichtbar. |
| 3 | **Spielerwürfe** (`WAITING_FOR_PLAYER`) und Karten mit Buttons (Shop, Beute) | Optionaler Wurf-Button für Proben; Handel und Beute als Auswahlkarte statt Freitext | Mittel. Mehr Spielgefühl und weniger mehrdeutige Eingaben. Die Würfel bleiben in der Engine. |
| 4 | **Ortsgraph mit Warnung bei unerreichbaren Orten**, zweiseitige Ausgänge | Offline-Prüfung des Ortsbuchs/Wegenetzes in Tests und Replays: unerreichbare Orte, einseitige Verbindungen | Klein, rein offline. Passt zur Trennung von Ortsbaum und Wegenetz. |
| 5 | **Situative Anweisungen und Prozeduren mit Ablaufregel** („after use“, „on compaction“); Nachschlagen verfällt am Zugende | Bestätigt unsere zugbezogenen Kontextzeilen. Prüfenswert sind Lebensdauer und Budget je Zeilenart (Abstecher-, Korrektur-, Reisezeilen). | Klein. Messen statt bauen. |
| 6 | **Kapitel bei Szenenwechsel** und rollierende Zusammenfassung | Bogen-Gedächtnis (schon §4.4 der Oktober-Recherche) nur bei nachgewiesenem Bedarf | Gering. Craft schwächelt gerade beim jüngsten Verlauf; unsere Threads und Versprechen sind engine-geführt. |
| 7 | **Prosa-Regeln:** zweiter Modellpass, der nur Wortlaut kürzt, z. B. gegen „Puppeting“ | Optional möglich, kostet aber einen zusätzlichen Aufruf und Wartezeit. Craft schreibt selbst: „Nothing checks the rewrite.“ | Derzeit nicht empfehlen; erst messen, ob Puppeting bei uns häufig ist. |
| 8 | **Präsentation:** VN-Sprites, Ausdrücke, TTS | Ohne Engine-Änderung über SillyTavern-Erweiterungen (Character Expressions, TTS) testbar | Klein. Reine Spielgefühl-Frage, kein Produktpatch. |
| 9 | **CLI mit `AGENTS.md`/`CLAUDE.md`**, Welt als JSON/Markdown mit Schema, `craft check` | Unser `content/` und die Tests leisten das schon; ein `AGENTS.md` für Content-Arbeit mit Coding-Agents wäre billig | Klein. |

**Bestätigungen statt Ideen:**
- **Harness 2:** Craft hat ein semantisches `update("Lysandra takes 6 damage")` mit KI-Zwischenschicht eingeführt und wieder verworfen, weil es unzuverlässig war. Zurück ging es zu präzisen Feldänderungen. Das stützt unsere strukturierten Deltas.
- **Harness 1** war langsam, und der GM-Kontext lief mit nicht-narrativen Details voll. Das stützt die Trennung von Narrator-Kontext und Mechanik.
- **Würfel in Code**, **Rückname von Dateiänderungen bei Rewrite**: Haben wir bereits, bei uns sogar swipe-fest und replaybar.
- **Karte–Narrator-Lücke und Personen am falschen Ort:** Craft hat dieselben Probleme wie wir vor .264–.270. Ihr Ansatz (Token-Position = Ort) löst sie laut Review nicht. Unsere Szenenautorität ist hier weiter.
- **Voyage (Latitude):** HP, Position und Tod liegen dort in der Engine statt im Modell. Konkurrenten bewegen sich in Avereths Richtung.

## 4. Empfehlung

1. Kein Wechsel und keine Portierung.
2. Optional ein kostenloser Vergleichstest auf Craft mit GLM 5.3 Flash (20–30 Züge, Prüfpunkte wie oben), um Modell und Engine zu trennen.
3. Als einziger Produktkandidat mit klarem Datenbezug: **das vorhandene Feld „Bekannte Wege“ ausbauen** (Idee 1). Danach die Spielerkarte „Was hat sich geändert“ (Idee 2), ein Ausbau des vorhandenen Panels. Beides erweitert HUD und Befehle; eine neue Architektur ist nicht nötig. Beides nur nach Nutzerentscheidung, frühestens nach dem GPT-Review von .270 und dem nächsten Spieltest.

## 5. Quellen

- Craft: [Startseite](https://www.craftrpgs.com/) · [A new approach to AI RPGs](https://craftrpgs.com/blog/craft-a-new-approach-to-ai-rpgs) · [Entering Closed Beta](https://www.craftrpgs.com/blog/entering-closed-beta) · [Pricing](https://www.craftrpgs.com/pricing) · [Patch Notes](https://www.craftrpgs.com/patch-notes) ([B0.050 Harness 2](https://www.craftrpgs.com/patch-notes/patch-notes-b0-050-gm-harness-2), [B0.053](https://www.craftrpgs.com/patch-notes/patch-notes-b0-053-key-fields-procedures-file-tree), [B0.054](https://www.craftrpgs.com/patch-notes/patch-notes-b0-054-new-gm-tools-scripts), [B0.055](https://www.craftrpgs.com/patch-notes/patch-notes-b0-055))
- Craft-Doku: [Working with AI](https://www.craftrpgs.com/docs/working-with-ai) · [Scripts](https://www.craftrpgs.com/docs/scripts) · [Maps](https://www.craftrpgs.com/docs/maps) · [Dice](https://www.craftrpgs.com/docs/dice) · [Prose rules](https://www.craftrpgs.com/docs/prose-rules) · [Fixing a game](https://www.craftrpgs.com/docs/fixing-a-game) · [Limits](https://www.craftrpgs.com/docs/limits) · [CLI](https://www.craftrpgs.com/docs/the-craft-cli) · [Import/Export](https://www.craftrpgs.com/docs/import-and-export)
- Friends & Fables: [Patch Notes 26.03 + Craft Update](https://fables.gg/patch-notes/patch-notes-2603-craft-update) · [Craft Open Beta & Credit Transfer](https://fables.gg/patch-notes/craft-open-beta-and-credit-transfer) · [How Franz works](https://fables.gg/blog/how-franz-works)
- Reviews (Arcanum RPGs; Beta-Zugang und Abo vom Hersteller gestellt, offengelegt): [Review](https://arcanumrpgs.com/blog/craft-review/) · [First Look](https://arcanumrpgs.com/blog/craft-first-look/) · [Welt bauen](https://arcanumrpgs.com/blog/build-a-world-in-craft/) · [Craft vs Voyage](https://arcanumrpgs.com/blog/craft-vs-voyage/)
