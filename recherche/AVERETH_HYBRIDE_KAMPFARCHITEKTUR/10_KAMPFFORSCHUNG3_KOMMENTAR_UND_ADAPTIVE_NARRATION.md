# 10 · Kampfforschung III: Kompakter Kampfkommentar und adaptive Narration

[← Übersicht](README.md)

**Stand:** 16.12.2026.
**Kandidat:** `experiment/combat-commentary` @ `27c9fdc6`, abgeleitet von der zweiten Stufe `experiment/hybrid-combat-architecture` @ `c610c7bb`.
**Rahmen:**
- Die korrigierte Kampfregie der Stufe 2 bleibt die Rückfalllösung. Die Idee aus der Nutzer-GPT-Diskussion ist keine Umsetzungsvorgabe.
- keine Produktintegration, der Standard bleibt `narrated`
- keine bezahlten Modellaufrufe: **Erzählqualität und Modellgeschwindigkeit des Kommentars sind nicht natürlich validiert.** Alle Zeiten des Kommentars sind Schätzungen aus aufgezeichneten Aufrufen oder Mock-Messungen.
- keine vollständige historische Suite, keine Replay-Migration

**Ergebnis in einem Satz:** Der Kommentar ist technisch sauber machbar und braucht je Runde ein Fünfundzwanzigstel bis ein Vierzigstel des Erzählerkontexts. Sein Nutzen hängt aber an einer einzigen Spielentscheidung: ob das **Ende eines Routinekampfs** kommentiert statt erzählt werden darf. Dort liegt der größte Teil der Ersparnis (über 80 %), und dort liegen auch die meisten Weltbeiträge aus der Prosa (§4.3).

---

## 1. Frage und Antwort in Kürze

Die Idee unterscheidet drei Antwortwege einer Kampfrunde:

| Weg | Was geschieht | Aufrufe |
|---|---|---|
| **A** mechanisch | Quittung und Bühne, keine Prosa | 0 |
| **B** Kampfkommentar | kurze Prosa nur aus den gebuchten Schritten, ohne Weltkontext, ohne Planner und Extractor, ohne Autorität | 1 kurzer |
| **C** volle Narration | Erzähler mit vollem Kontext, danach Extraktion | Erzähler + Extractor |

| Auftragsfrage | Antwort | Abschnitt |
|---|---|---|
| Ist der Kommentar sinnvoll? | **Technisch ja.** Spielerisch nur, wenn kommentierte Enden von Routinekämpfen tragen. Das klärt erst der Naturtest. | §7 |
| Mehrwert gegenüber der Kampfregie (`hybrid`)? | `adaptive` braucht −26 % Aufrufe und −60 % Prompt-Tokens, die Modellzeit sinkt geschätzt um −43 %. Wird das Ende immer erzählt, bleiben davon nur −5 %. | §4 |
| Risiken? | Weltbeiträge an kommentierten Enden entfallen (19 statt 5 Eingaben im Archiv). Weitere Risiken: Prosa, die vom Gebuchten abweicht, und 2–11 s Wartezeit je kommentierter Runde. | §7.2 |
| Langfristig einfachere Architektur? | Ein Regisseur mit einer Stimmentabelle. Die Modi sind Zeilen der Tabelle. A/C allein bleibt am einfachsten, B lässt sich anhängen und ebenso leicht wieder entfernen. | §3, §7.3 |
| Künftiger Standard? | Bis zum Naturtest `narrated`. Danach `adaptive` oder `hybrid`, je nachdem, ob kommentierte Routine-Enden tragen. | §8 |
| Sind drei Wege nötig? | Nur dann, wenn Routine-Enden kommentiert werden sollen. Sonst reichen A und C. | §4.3 |
| Restbefund Kampfzeit | **bestätigt und behoben:** Die Engine bucht jetzt in jedem Modus. Eine Zeitmeldung des Extractors in einer gefochtenen Runde wird abgelehnt. | §5 |

## 2. Machbarkeit in SillyTavern

### 2.1 Kompakter Kontext ohne neue Rolle

- **Ein erzählter Zug** läuft über das Preset `Avereth Narrator V4`. Dazu gehören:
  - der Vertrag mit ≈ 9,1k Tokens
  - der Engine-Block
  - die Historie mit 4 Zügen
  
  In der Sandbox schickt SillyTavern dafür **14.425–14.732 Tokens**.
- **Der Kommentar** läuft über `v4Llm` (`index.js`), denselben Weg wie Planner und Extractor:
  - Bei der Quelle „custom“ sendet er einen eigenen Fetch mit `messages`.
  - Sonst ruft er `generateRaw({systemPrompt, prompt})` auf.
  - Charakterkarte, World Info, Historie und Preset gehen nicht mit.
  - In `runtime.js` ist er nur ein neuer **Aufrufzweck** `comment` von `ask()`, mit `temperature` 0,8 und `maxTokens` 220. Er bringt kein neues Modell und keine neue Rolle mit.
- **Größe des Auftrags** (`estimateTokens`):

| Messung | Tokens |
|---|---|
| Systemteil | 149 |
| Sandbox, drei Kommentare | 451–581 |
| Fixtures s01, s07, s08, s10 (30 Kampfrunden, [Skript](werkzeuge/stufe3/kommentar_groesse.mjs)) | 364–531, p50 443 |
| Archiv, 93 Kampfeingaben ([Daten](daten/stufe3_kommentar_replay.json)) | 278–604, p50 334 |

- **Sinnvolle Größe:** Der Auftrag wächst mit den Schritten der Runde, nicht mit der Welt. Mehr als ≈ 600 Tokens kamen nicht vor. Die Orientierung 500–1.500 Tokens wird damit **unterschritten**, ohne dass etwas fehlt, was der Kommentar beschreiben darf.
- **Ausgabe:**
  - Der Auftrag verlangt 30–80 Wörter.
  - Die Anzeige kürzt an der Satzgrenze ab 120 Wörtern (`COMMENT_WORDS`).
  - Zum Vergleich: Der Erzähler schrieb im Archiv p50 246 Wörter. Der Längenhinweis der Regie-Modi (Stufe 2) nennt 80–120.

### 2.2 Prosa ohne Weltwahrheit

Vier Schichten verhindern, dass der Kommentar die Welt verändert:

1. **Kein Extractor.** Aus der Kommentarprosa entsteht kein Delta. Der Test `kampfregie3` vergleicht Ereignisse und Zustand mit `mechanical` und findet sie gleich.
2. **Kein Platz in der Historie.** Der Kommentar steht im Panel einer Systemnachricht (`is_system`, `extra.avereth_comment`). Sie ist keine Antwortnachricht und zählt nicht als lesbare Antwort (`rereadableReply`). Der Erzähler sieht sie nicht in seiner Historie (ST `commentNotInHistory`).
3. **Der Auftrag** verbietet Erfindungen: „Invent no person, creature, wound, item, place, death, escape, spoken word, plan or decision“. Ebenso verboten sind Zahlen, Spielbegriffe und Dialog. Der Kommentar bekommt nur die Fakten der Runde: Kräfte als Worte (graze bis crushing), Zustände als Worte (unhurt bis dead), keine Zahl.
4. **Der nächste erzählte Zug** erhält den letzten Kommentar nur als Farbe, mit Vorrang der Schritte (§2.3).

**Grenze:**
- `commentText` erkennt Zahlen, Spielbegriffe und wörtliche Rede (`flags`) nur zur Telemetrie. Es prüft nicht, ob die Prosa einem Schritt widerspricht.
- Ein Modell kann also sichtbar Falsches schreiben, etwa einen Gegner fliehen lassen, der tot ist. Gebucht wird das nicht, aber der Spieler liest es (§7.2).

### 2.3 Übergabe an den nächsten vollen Kontext

- Die kommentierten Runden sind lokale Runden. Sie erreichen den nächsten erzählten Zug wie bisher über `combat_since`: Schritte, Buchungen, Kampfende, Beute und Kampfzeit.
- Neu ist eine Farbzeile mit dem letzten Kommentar, gekürzt auf 320 Zeichen:
  > LAST COMMENTARY THE PLAYER READ (colour only, binding nothing; where it differs from the steps, the steps are right; do not repeat it): "…"
- Nur der **letzte** Kommentar geht weiter, nicht jeder. Das ist eine bewusste Grenze gegen das Wachsen des Blocks.
- Memory, Quest, Beute und XP sind **unverändert**: Die Engine bucht sie in der lokalen Runde (Stufe 2, K1 und K3). Der Kommentar ändert daran nichts. Geprüft in `kampfregie3` und mit dem ST-Prüfpunkt `commentLocalBooked`.

### 2.4 Streaming, Bühne und Revisionen

| Thema | Verhalten | Status |
|---|---|---|
| Streaming | nein (`stream:false` bzw. `generateRaw`); der Text erscheint mit dem Panel | teilweise geprüft (Code, ST mit Mock) |
| Bühne | Der Kommentar startet nach `stage.book` und läuft **parallel zum Film**. In der Sandbox war der Film nach 1,45 s fertig, das Panel kam nach 5,1 s (Mock mit 3 s Verzögerung). | teilweise geprüft (Mock) |
| Composer | bleibt gesperrt, **bis der Kommentar da ist**. Grund: `actionPrefix` (`action_input.js`) hasht Nachrichtentexte und Records. Ein nachgetragener Kommentar ließe eine vorgemerkte Aktion veralten. Ein nicht blockierender Kommentar bräuchte eine Ausnahme in `actionPrefix` und `revisionRecord`; als Option dokumentiert (E24). | vollständig geprüft (Ablauf) |
| Fehler, leere Antwort | fail-soft: Gespeichert wird `{error}`, sichtbar ist nur die Quittung. Es gibt keinen zweiten Versuch und keine Buchung. | vollständig geprüft (Node, ST `commentFailSoft`) |
| Regenerate auf das Panel | fragt einen neuen Kommentar ab, ohne neue Buchung | vollständig geprüft (Node, ST `commentRegenerate`) |
| Neuladen | Panel und Kommentar bleiben, die Runde bleibt unerzählt | vollständig geprüft (ST `commentReload`) |
| Swipe, Continue | wie bisher abgebrochen (Panels haben keine Swipes) | unverändert |
| Edit des Panels | Der Record ändert sich nicht. Der Text fließt in den Revisionshash ein, sodass eine vorgemerkte Aktion veraltet, wie bei jeder anderen Bearbeitung. | **offen** (nicht in ST getestet) |
| Chatwechsel während des Kommentars | Die Runde wird vor dem Aufruf gespeichert. Eine veraltete Antwort wird verworfen (`isCurrent` und Ereignisvergleich). | vollständig geprüft (Node) |

![Kommentar über der Quittung](bilder/k3-commentary-r1-after.jpg)

*Modus `commentary`, s09 Runde 1: Die Mock-Prosa steht kursiv über der Quittung. Der Text stammt vom Mock, nicht von einem Modell.*

![Fail-soft](bilder/k3-commentary-failsoft-after.jpg)

*Leere Kommentarantwort: Es bleibt nur die Quittung.*

### 2.5 Wiederverwendung, Ausrüstung und KAMPF-25

**Wiederverwendet:**
- Panel-Pfad
- lokale Runde (`localTurnEnd`, Beuteschutz)
- Bühne
- `combat_since`
- `v4Llm` und `ask()`
- Einstellungen
- Composer-Schalter „Runde erzählen“

**Neu:**
- Persistiert wird ein Feld `combat_local.comment` = `{text, words, flags?, ms, call}` im **vorhandenen** Record. Es gibt keine neue Datei und keinen neuen Speicher.
- Code-Umfang: ≈ 190 Zeilen ohne Kommentare in `combat_director.js`, `runtime.js`, `world.js`, `index.js` und `action_composer.js`.

**Ausrüstung:**
- Der Auftrag nennt die Waffe jedes Kämpfers ohne Rang („Starter Arcane Staff“).
- Wirkt künftig Ausrüstung, erscheint sie als Schritt oder als Engine-Markierung (`marksOf`, Abschnitt „NOTED BY THE ENGINE“). Eine neue Schnittstelle ist dafür nicht nötig.

**KAMPF-25 (NPC-Kampf-KI):**
- Flucht, Kapitulation oder Seitenwechsel, die die Engine bucht, kommen als Beat `cast` an. Bei Personen ist das sozial und wird in `adaptive` voll erzählt. Bei Tieren erscheinen sie in den Fakten des Kommentars, soweit die Engine sie als Schritt bucht.
- Nicht implementiert, nur geprüft, dass der Weg existiert.

## 3. Prototyp: ein Regisseur, drei Stimmen

### 3.1 Stimmentabelle

Die Kampfregie der Stufe 2 gab jedem Wendepunkt ein Gewicht, und der Modus wählte, welche Gewichte erzählt werden. Stufe III ersetzt diese Fallunterscheidung durch eine Tabelle `VOICES`: Jeder Modus ordnet jedem Gewicht eine Stimme zu. Die Runde erhält die **stärkste** Stimme ihrer Gewichte (C > B > A).

| Modus | always | social | beat | scope | none |
|---|---|---|---|---|---|
| `hybrid` | C | C | C | A | A |
| `hybrid_strict` | C | C | C | C | A |
| `mechanical` | C | A | A | A | A |
| `commentary` (neu) | C | B | B | B | B |
| `adaptive` (neu) | C | C | B | A | A |

- `always`: Alarics Tod, Entwicklung (`growth`), Weltantwort am Antwortende (`world`, E15). Eigene Worte, „Runde erzählen“, Verweigerung und Systemzüge erzählen schon vor der Tabelle, in jedem Modus.
- `beat`: Wendepunkte (Gefahr, letzter Gegner, Champion, Kampfende …)
- `scope`: Umfang von `hybrid_strict` (Gesellschaft, denkende Gegner)
- `social`: ein Wendepunkt mit sozialer Bedeutung (§3.2). Er wird nur unterschieden, wo `social` und `beat` verschiedene Stimmen haben, also nur in `adaptive`.
- `TOLD` (welche Gewichte erzählt werden) und `COMMENT_MODES` sind aus der Tabelle **abgeleitet**.
- Die Tabelle entscheidet über das Archiv gleich wie die vorherige Fallunterscheidung: 93/93 Eingaben in allen fünf Modi, gleiche Stimme und gleicher Grund.

### 3.2 Was „sozial“ ist

`socialBeat` liest nur gebuchte Daten. Es gibt kein Modell und keine Wortliste.

| Beat | sozial, wenn … |
|---|---|
| `opening`, `talker`, `ally` | immer (Ansprechbare, Gefährten) |
| `cast` | immer, außer bei einem Beitritt (`joined`): dann nur, wenn der Beigetretene eine Person ist |
| `champion` | Boss oder Person |
| `last` | der letzte Gegner ist eine Person |
| `closing` | am Kampfende ist ein Boss, ein denkender feindlicher Gegner oder ein **vor der Runde** bekanntes Gesicht beteiligt |

**Person:**
- `minded`: Charakter, sapient oder humanoider Anker
- oder `known(before, id)`: Partymitglied oder gemeinsame Erinnerung im Stand **vor** der Runde

**Korrigierter Fehler:** Die erste Fassung las `known` auf dem Stand **nach** der Runde. Damit zählte die Kampferinnerung des eigenen Kampfendes, und jedes Kampfende wurde sozial. `adaptive` erzählte dadurch 46 statt 30 Eingaben voll. Ursache und Korrektur: Commit `27c9fdc6`, Test `known before` in `kampfregie3`.

### 3.3 Der Kommentarauftrag

`commentRequest(before, after, outcome, content, {previous, lastProse})` baut zwei Nachrichten. Ausschnitt aus der Sandbox (s09, Runde 1):

```
PLACE: Crowan's Mill millpond and sluice, two miles east of Alderwatch
THE STORY LAST LEFT THE SCENE SO: "One of the two half-submerged ones yawned its jaws wide, … the morning sun climbing warm on everyone's necks."
FIGHTERS:
- Alaric (the player's character): a mage, Starter Arcane Staff; now unhurt
- Sera (at his side): woman with a bow, does the thinking, quick to complain; now unhurt
- Dann Weaver (at his side): wiry man lounging on a bench by the contract board, wears mail; now wounded
- Gnasher Lizard D (foe): gnasher lizard, Aquatic predator, bite; now badly wounded
  …
WHAT HAPPENED, IN ORDER:
1. Sera closed in.
2. Sera used Bow Shot (physical, ranged, projectile) — Gnasher Lizard A: a crushing hit.
  …
8. Alaric used Arcane Wave (magical, area) — Gnasher Lizard B: a crushing hit; Gnasher Lizard C: a crushing hit; Gnasher Lizard D: a crushing hit.
9. Sera used Bow Shot (physical, ranged, projectile) — Gnasher Lizard C: a crushing hit, and it killed.
  …
```

Weitere Abschnitte, wenn vorhanden:
- `NOTED BY THE ENGINE` (Markierungen)
- `END` (Kampfende)
- `THE LAST COMMENTARY` (Wiederholung vermeiden)

`commentText` entfernt Zaun, Überschrift und Anführungszeichen. `proseTail` nimmt die letzten Sätze der letzten Erzählung ohne „His Turn.“.

**Befund am Beispiel:** Das Aussehen eines NPC kann eine Situation enthalten („lounging on a bench by the contract board“), weil es aus seiner ersten Beschreibung stammt. Mitten im Kampf ist das schiefe Farbe. Behoben ist es nicht (§7.2).

### 3.4 Die Prüffragen des Auftrags

| Frage | Verhalten | Beleg |
|---|---|---|
| Wechsel innerhalb eines Kampfes | Die Stimme gilt je Runde. Ein Kampf kann A → B → C laufen, im Archiv etwa `ABC`, `AB`, `CAC`. | [Replay](daten/stufe3_kommentar_replay.json) `perFight` |
| C bei eigenen Worten | immer (`always`), in jedem Modus; im Archiv 12 Eingaben | `kampfregie3` „eigene Worte“ |
| bekannte NPCs | Wendepunkte mit einem vor der Runde bekannten Gesicht sind sozial, also C | `kampfregie3` s09 `closing` mit Gefährten; ST `adaptiveEndTold` |
| intelligente Gegner ohne Interaktion | An Wendepunkten C (`closing*`, `champion*`, `last*`), dazwischen ohne Beat A wie in `hybrid`. Goblins zählen als denkend (E23). | Replay: 10 soziale Kampfenden: 5 nur wegen Goblins, 2 Goblins mit bekanntem Gesicht, 2 Bosse, 1 bekanntes Gesicht |
| Bosse | `champion` und `closing` mit Boss sind sozial, also C | `kampfregie3` s07; ST `adaptiveBossTold` |
| freiwillige Übersteuerung | „Runde erzählen“ im Composer auch in `commentary` und `adaptive`; die Runde wird C und der Schalter bleibt nicht kleben | `action_composer.js`; Schalter aus Stufe 2 |
| spontane NPC-Initiative | Nur in C möglich. B hat keine Autorität und darf keine Entscheidung erfinden. Bei Personen erzählt `adaptive` dieselben Wendepunkte wie `hybrid`, die Initiative ist dort also gleich erhalten. Bei Tieren entfällt an kommentierten Enden eine erzählte Flucht (§4.3). Was die Engine selbst bucht, bleibt. | §2.2, §4.3 |
| keine Modellaufrufe zur Auswahl, keine Wortlisten, kein Router | erfüllt: eine Tabelle und eine Funktion über gebuchte Daten | §3.1, §3.2 |

## 4. Vergleich der fünf Varianten

### 4.1 Zeitmodell (geschätzt, nicht natürlich validiert)

- **C (erzählt):** Die aufgezeichnete Zeit von Erzähler und Extractor dieser Eingabe. Ungemessene Eingaben erhalten den Median 34,1 s.
  - Kennwerte im Archiv: Mittel 40,8 s, p10 6,1 s, p90 72,4 s, Erzähler-Median 21,9 s, Extractor-Median 11,8 s.
- **B (Kommentar):** Schätzung aus der aufgezeichneten Geschwindigkeit der strukturierten Aufrufe:
  - ≈ 0,35 s je 1k Prompt-Tokens und 52 ms je Ausgabe-Token, Grundanteil ≈ 0
  - drei Fälle:
    - niedrig: 60 Tokens, Faktor 0,6
    - mittel: 90 Tokens
    - hoch: 110 Tokens, Faktor 1,8
  - ergibt **2,0 / 4,8 / 10,7 s je kommentierter Runde**
- **A (lokal):** 0. Der Film gehört zu allen Varianten und ist herausgerechnet.
- **Grenzen:**
  - Mit einem schnellen Anbieter (II-B: Mittel ≈ 10,6 s je erzählter Kampfeingabe) schrumpft der Zeitvorteil von B gegenüber C deutlich. Der Vorteil bei den Tokens bleibt.
  - Reasoning-Modelle könnten mit `maxTokens` 220 leer zurückkommen. Das ist fail-soft, aber dann gibt es keinen Kommentar.

### 4.2 Zahlen über das Archiv

93 Kampfeingaben, 50 Kämpfe, 81 mit Zeitmessung. Gezählt mit dem echten `combatCue` des Kandidaten ([Replay](werkzeuge/stufe3/kommentar_replay.mjs), [Zeit](werkzeuge/stufe3/kommentar_zeit.py), [Ende](werkzeuge/stufe3/kommentar_ende.py)).

| Variante | C | B | A | Aufrufe | Prompt-Tokens | Modellzeit, Summe (niedrig / mittel / hoch) | je Kampf (mittel) | erzählte Kampfenden |
|---|---|---|---|---|---|---|---|---|
| 1 `narrated` (volle Narration) | 93 | 0 | 0 | 174 | 1,411 M | 3.715 s | 74,3 s | 50/50 |
| 2 `hybrid` (Kampfregie) | 72 | 0 | 21 | 133 | 1,086 M | 2.973 s | 59,5 s | 50/50 |
| 3 `mechanical` | 15 | 0 | 78 | 28 | 0,207 M | 992 s | 19,8 s | 6/50 |
| 4 `commentary` | 15 | 78 | 0 | 106 | 0,234 M | 1.144 / 1.367 / 1.812 s | 27,3 s | 6/50 (44 kommentiert) |
| 5 `adaptive` | 30 | 42 | 21 | 98 | 0,440 M | 1.576 / 1.696 / 1.936 s | 33,9 s | 15/50 (35 kommentiert) |
| *`adaptive` mit erzählten Enden (nur gerechnet, kein Modus)* | *65* | *7* | *21* | *127* | *0,970 M* | *2.800 / 2.820 / 2.860 s* | *56,4 s* | *50/50* |

**Gegenüber `hybrid`:**
- `adaptive`: −26 % Aufrufe, −60 % Prompt-Tokens, −47 / −43 / −35 % Modellzeit
- `adaptive` mit erzählten Enden: −5 % Aufrufe, −11 % Prompt-Tokens, ≈ −5 % Modellzeit

**Gegenüber `narrated`:**
- `adaptive`: −44 % Aufrufe, −69 % Prompt-Tokens, ≈ −54 % Modellzeit (mittel)

**Erzählgründe in `adaptive` (30 C):**
- sozial 15:
  - Beats `closing*` 9, `champion*` 3, `last*` 3
  - dazu ein soziales Kampfende in einer Eingabe mit dem Grund Entwicklung
  - insgesamt also 10 soziale Kampfenden
- eigene Worte 12
- `always`, Verweigerung und Entwicklung je 1

**II-B allein:** C/B/A = 3/9/5. **Zeitbasis:** Ungemessene Eingaben sind hier mit dem Median ergänzt. Deshalb steht `hybrid` bei −20 % gegenüber `narrated`, nicht bei −21 % wie in Stufe 1.

### 4.3 Wo die Ersparnis liegt: das Ende des Routinekampfs

- `adaptive` und `hybrid` haben **dieselben 21 A-Runden**. Sie unterscheiden sich nur darin, was an nicht sozialen Wendepunkten geschieht: In `hybrid` ist das C, in `adaptive` B.
- Von den 42 B in `adaptive` sind **35 Kampfenden**: Wölfe, Ratten, Echsen, Kreaturen ohne bekanntes Gesicht.
- Rechnet man diese Enden als erzählt, sinkt die Ersparnis gegenüber `hybrid` von 43 % auf ≈ 5 % der Modellzeit (letzte Zeile der Tabelle). Die Enden tragen also 83 % der eingesparten Aufrufe, 82 % der Tokens und 88 % der Zeit.
- **Der Kommentar lohnt sich also genau dann, wenn das Ende eines Routinekampfs kommentiert werden darf.**

Am Kampfende sitzen aber die meisten Weltbeiträge aus der Prosa. Gezählt wurde, welche Eingaben ohne erzählte Antwort einen Beitrag der aufgezeichneten Extraktion verlieren ([Daten](daten/stufe3_kommentar_ende.json)). Zwei Arten von Beiträgen zählen dabei nicht als Verlust:
- Szenenlage und Kampfabsicht
- was die Engine seit Stufe 2 selbst bucht: Abgabebereitschaft, Dungeonebene, Kampfzeit

| Variante | Eingaben ohne C | davon mit verlorenem Weltbeitrag | davon an Kampfenden |
|---|---|---|---|
| `hybrid` | 21 | 5 | 0 |
| `mechanical` | 78 | 22 | 16 |
| `commentary` | 78 | 22 | 16 |
| `adaptive` | 63 | **19** | **13** |
| `adaptive` mit erzählten Enden | 28 | 6 | 0 |

- 22 der 50 Kampfenden des Archivs brachten einen solchen Beitrag. Darunter sind:
  - Fährten und Haken (`thread.set`)
  - Tatsachen
  - Erinnerungen
  - geflohene Tiere
  - ein bewegter oder neuer Gegenstand
- Alle sind **Erfindungen des Erzählers**, keine Folgen gebuchter Mechanik. Es ist dieselbe Art Verlust wie in E11, nur größer.
- Die Zählregel ist grob und mechanisch. Stufe 1 zählte `hybrid` von Hand mit 4 von 21; diese Regel kommt auf 5 von 21.
- Ob der Verlust zählt, ist eine Spielentscheidung (E19). Die Welt wächst dann erst im nächsten erzählten Zug, etwa wenn Alaric die Stelle absucht. Dieser Zug erhält den Kommentar als Farbe.

**Folge für die Frage „Braucht es drei Wege?“:**
- Ohne kommentierte Routine-Enden fällt `adaptive` praktisch auf `hybrid` zurück. Dann reicht A/C, und B ist den zusätzlichen Code nicht wert.
- Mit kommentierten Routine-Enden ist B der einzige Weg, ein Ende billig zu machen, ohne es stumm zu machen.

### 4.4 Qualitative Kriterien

| Kriterium | `narrated` | `hybrid` | `mechanical` | `commentary` | `adaptive` |
|---|---|---|---|---|---|
| Komplexität | Produkt | Regie, Stufe 1/2 | wie hybrid | + Kommentar (≈ 190 Zeilen, eine Wartezeit) | wie commentary, + `socialBeat` |
| mechanische Zuverlässigkeit | X kann Mechanik erfinden, Firewall verwirft | lokale Runden ohne X | fast ohne X | wie mechanical; Prosa bindet nichts | wie hybrid an C, wie mechanical an B |
| erzählerische Freiheit | jede Runde | Wendepunkte und Ende | nur eigene Worte | nur eigene Worte (sonst Farbe ohne Folgen) | soziale Momente, Bosse, eigene Worte |
| Ausgabelänge | p50 246 Wörter | Leitwert 80–120 an Wendepunkten | Quittung | 30–80 je Runde | 30–80 oder 80–120 |
| Wartezeit je Runde | Median 34 s (aufgezeichnet) | 0 lokal, sonst wie narrated | 0 | 2–11 s (geschätzt) | 0, 2–11 s oder wie narrated |
| Spielgefühl | **nicht validiert** | **nicht validiert** | **nicht validiert** | **nicht validiert** | **nicht validiert** |

**Hypothesen zum Spielgefühl** (nur für den Naturtest):
- B nimmt Runden das Mechanische, ohne den Takt so zu brechen wie C.
- An einem Routine-Ende fehlt nichts, solange der nächste erzählte Zug das Feld aufnimmt.
- Ein Spieler, der jede Runde lesen will, wählt `narrated`. Ein Spieler, der Tempo will, wählt `mechanical`.

## 5. Kampfzeit: Restbefund und Korrektur

**Befund am Stand `c610c7bb`, bestätigt:**
- `narrated` buchte keine Engine-Kampfzeit. Die Zeit kam nur aus der Prosa über X.
- In den Regie-Modi buchte die Engine die Kampfzeit am Ende. X wurde nur **per Auftrag** gebeten, keine zu melden. Seine Kappe blieb 10 min mitten im Kampf und 120 min im Endzug.
- Die Kampfzeit hing damit am Modus. Eine doppelte Buchung durch Engine und X war möglich.

**Korrektur** (`941c9422`, `64baf431`):
- `combatClock` bucht in **jedem** Modus, im HUD- und im Planner-Zweig: 10 s je Runde, mindestens 1 min, am Kampfende.
- `world.js`:
  - Ein gefochtener Kampfzug hat die Zeitkappe 0. Gefochten heißt: Kampfergebnis, nicht `not_started`, nicht `illegal`, mit Schritten oder Kampfende.
  - Meldet X dort Zeit, wird sie mit `time_authority` abgelehnt: „a fight round's time is the engine's …“.
- Der Extraktionsauftrag eines Kampfzugs lautet jetzt: „COMBAT — the engine resolved this round … and keeps the fight's time (booked at its end: N min): report no time for this turn; report only what else the reply established.“
- Ein nicht begonnener oder unzulässiger Kampfzug behält die normale Zeit. Getestet mit 5 min.

**Randfälle (dokumentiert, nicht behoben):**

| Fall | Folge |
|---|---|
| Kampf endet über einen Story-Zug (Verhandlung, Kapitulation) | keine Engine-Kampfzeit; X darf in diesem Zug normal buchen |
| erzählte Zeit **nach** dem Kampf im selben Zug (ein Fußweg) | wird mit abgelehnt; die Zeit fehlt |
| V3-Altpfad (`delta.js`) | unberührt |
| `narrated` | Extraktionsauftrag und Buchung ändern sich; damit ist das eine **Änderung des Produktpfads** (E22) |

**Prüfung:**
- `kampfregie2` Test 2 (Ablehnungen, `fightTime [['combat',1]]`) und Test 8 (Zeile im X-Auftrag)
- `kampfregie3` „Kampfzeit“ (gefochten → `time_authority`; `not_started`/`illegal` → 5 min)
- ST-Regression `hybridEndTime`

**Status:** vollständig geprüft (Node), in ST über die Regression.

## 6. Prüfresultate

| Prüfung | Ergebnis | Status |
|---|---|---|
| `kampfregie` / `kampfregie2` / `kampfregie3` (neu) | 11/11, 12/12, 12/12 = **35/35** | vollständig geprüft |
| Kampfregie + 38 Nachbardateien: Kampf, Zeit, Quest, Reise, Dungeon, Extractor, Planner, Patches 2–7 ([Liste](daten/stufe3_gezielte_tests.txt)) | **485/492**; die 7 Fehlschläge sind auf `c610c7bb` identisch (Testname und Fehlertext verglichen) | vollständig geprüft |
| SillyTavern-Sandbox `kommentar_probe.mjs` (ST 1.19.1, isoliert, Mock, Kommentar mit 3 s Verzögerung; [Daten](daten/stufe3_sandbox_probe.json)) | **18/18**: ein Aufruf, lokal gebucht, über dem Panel, kompakt, nur Fakten, neben dem Film, Neuladen, Regenerate, Kampfende, Farbe im erzählten Zug, nicht in der Historie, fail-soft; `adaptive`: stille Runde, Boss erzählt, letzter Gegner kommentiert, Ende mit Gefährten erzählt; kein Schlüssel im Browser, keine Seitenfehler | teilweise geprüft (Mock, n = 1) |
| SillyTavern `kampfregie_probe.mjs` (Stufe 2) als Regression | **32/32** | teilweise geprüft (Mock) |
| Stimmentabelle gegen die vorherige Fallunterscheidung | 93/93 Eingaben in 5 Modi gleich | vollständig geprüft |
| Archiv-Replay (Zählung) | §4.2, §4.3 | vollständig geprüft (Zählung); Zeiten **geschätzt**; Weltverluste kontrafaktisch |
| Erzählqualität des Kommentars, reale Geschwindigkeit, Aufnahme der Farbzeile durch den Erzähler | – | **offen** (nicht natürlich validiert) |
| Edit eines Kommentarpanels in ST | – | **offen** |
| vollständige historische Suite, Replay-Migration | nicht ausgeführt (auftragsgemäß) | – |

**Zeiten in der Sandbox** (Mock, Wandzeit ab Senden, n = 1; sie zeigen den Hostpfad, kein Modell):

| Zug | gebucht | Film fertig | Panel | Ruhe |
|---|---|---|---|---|
| `commentary` s09 Runde 1 (Kommentar-Mock 3 s) | 0,93 s | 1,45 s | 5,1 s | 7,9 s |
| `mechanical`, dieselbe Runde | – | – | – | 4,2 s |
| `adaptive` s07 Runde 1 (A, kein Aufruf) | 1,35 s | 1,99 s | 2,2 s | 5,4 s |
| `adaptive` s09 Runde 2 (sozial, C, Mock-Erzähler sofort) | 0,85 s | 1,40 s | 2,3 s | 5,9 s |

Der Kommentar kostet in der Sandbox die Mock-Verzögerung plus ≈ 0,5 s. Über mehrere Läufe lag die Differenz zu `mechanical` bei 2,8–3,7 s.

**Die 7 vorbestehenden Fehlschläge** (auf `c610c7bb` identisch, ohne Bezug zum Kommentar):
- `fix182` P2-5
- `living_world` Scarp Hold
- `patch2` „11: the HUD and the journal …“
- `patch5` (2, 4) und (14, 15)
- `quest_families` 15 min
- `r281_context_register` F5a

## 7. Bewertung

### 7.1 Ist der Kommentar sinnvoll?

**Technisch ja:**
- 1 Aufruf statt 2
- ≈ 330–580 Tokens statt ≈ 14.500 Tokens Erzählerkontext und ≈ 11.800 Tokens Extraktion (Median im Archiv)
- keine Weltautorität, fail-soft
- vollständig auf vorhandener Infrastruktur, ohne neue Rolle und ohne neue Persistenz

**Spielerisch offen:** Sein Nutzen gegenüber der Kampfregie entsteht zu 82–88 % (Aufrufe, Tokens, Zeit) am kommentierten Ende von Routinekämpfen (§4.3). Ob ein solches Ende trägt und ob der Verlust erfundener Weltdetails dort hinnehmbar ist, kann nur der Naturtest zeigen.

### 7.2 Risiken und Nachteile

| # | Risiko | Gewicht | Gegenmittel |
|---|---|---|---|
| R1 | Weltbeiträge an kommentierten Enden entfallen: 19 Eingaben, davon 13 Enden, gegenüber 5 in `hybrid` | hoch (Spielentscheidung) | E19; der nächste erzählte Zug darf die Welt erweitern |
| R2 | Die Prosa widerspricht dem Gebuchten (ein Toter flieht). Gebucht wird es nicht, aber der Spieler liest es. | mittel | Faktenauftrag, Farbzeile mit Vorrang der Schritte; ein Widerspruchstest fehlt (nur `flags` für Zahlen, Begriffe, Rede) |
| R3 | Der Erzähler übernimmt erfundene Farbe aus dem Kommentar | niedrig bis mittel | „colour only, binding nothing … the steps are right“; nur der letzte Kommentar, gekürzt auf 320 Zeichen |
| R4 | 2–11 s Wartezeit je kommentierter Runde, weil der Composer bis zum Kommentar gesperrt bleibt | mittel | parallel zum Film; nicht blockierend nur mit einer Ausnahme im Revisionshash (E24) |
| R5 | Reasoning-Modelle mit `maxTokens` 220 liefern nichts | niedrig | fail-soft; im Naturtest prüfen |
| R6 | Ein weiterer Prompt, den man pflegen muss (Englisch, 149 Tokens System) | niedrig | ein Ort (`COMMENT_SYSTEM`), Tests auf Form und Inhalt |
| R7 | Die Kopfzeile „local round, no narration“ steht neben einem Kommentar | kosmetisch | Kopfzeile bei Kommentar anpassen (nicht umgesetzt) |
| R8 | Aussehen mit Situationsdetail („lounging on a bench“) | kosmetisch | Aussehen ohne Ortsbezug wählen (nicht umgesetzt) |
| R9 | Goblins und humanoide Gegner sind „denkend“, ihre Enden werden voll erzählt (5 der 10 sozialen Enden allein deswegen) | Spielentscheidung | E23 |
| R10 | Randfälle der Kampfzeit (§5) | niedrig | dokumentiert |

### 7.3 Welche Architektur ist langfristig einfacher?

- **Ein Regisseur, eine Stimmentabelle.** Jeder Modus ist eine Zeile. Ein neuer Modus ist eine neue Zeile, ein verworfener Modus eine gelöschte. Neue Wendepunkte bekommen ein Gewicht, ohne dass ein Modus angefasst wird.
- **A/C allein ist am einfachsten.** B kostet ≈ 190 Zeilen, einen Aufrufzweck, einen Prompt und eine Wartezeit im Host.
- **B ist billig wieder zu entfernen.** Dazu reichen die Tabellenzeilen, `commentRequest`, `commentText`, `commentRound` und der Wartezweig in `index.js`. Daten bleiben keine zurück außer dem Feld im Record.
- Eine Variante „B ersetzt A überall“ (`commentary`) ist nicht einfacher. Sie macht jede Runde zu einem Aufruf und verliert die Enden wie `mechanical`.

## 8. Empfehlung

1. **Der Standard bleibt `narrated`**, bis Naturtest, GPT-Gegenreview und Freigabe durch den Nutzer vorliegen. Der Kandidat startet so.
2. **Den Kommentar nicht verwerfen**, aber nur als **Stimme B innerhalb von `adaptive`** weiterverfolgen. `commentary` als eigener Spielermodus wird nicht empfohlen: Er hat die Verluste von `mechanical` und dazu eine Wartezeit je Runde.
3. **Naturtest** (ändert 07 §4): Blöcke `narrated` → `hybrid` → `adaptive`.
   - `hybrid` und `adaptive` unterscheiden sich genau an den nicht sozialen Wendepunkten. So misst der Test, was der Kommentar wert ist.
   - `hybrid_strict` (freigegebener Umfang N3) wird ein optionaler vierter, kurzer Block.
   - Zusätzliche Prüffragen:
     - Trägt ein kommentiertes Ende eines Routinekampfs?
     - Fehlt danach etwas in der Welt?
     - Stört die Wartezeit von 2–11 s?
     - Widerspricht der Kommentar dem Gebuchten?
4. **Nach dem Naturtest** (E19, E20):
   - Tragen kommentierte Routine-Enden → `adaptive` wird Standardkandidat.
   - Sonst → `hybrid` mit zwei Wegen, und der Kommentar wird zurückgezogen.
5. **Spielerseitige Modi verschlanken** (E21): `narrated` als Rückfall, der Gewinner aus Punkt 4, `mechanical` für Spieltests und Routinejagden. `hybrid_strict` und `commentary` bleiben Tabellenzeilen für Tests oder entfallen.
6. **Kampfzeit in allen Modi** (E22) übernehmen, auch in `narrated`, als eigene Produktentscheidung mit den Randfällen aus §5.

## 9. Entscheidungen dieser Stufe

| # | Frage | Empfehlung |
|---|---|---|
| **E18** | Kommentar als dritte Stimme B behalten? | **ja als Kandidat** innerhalb von `adaptive`; endgültig mit E19 |
| **E19** | Ende eines Routinekampfs (kein Boss, keine Person, kein bekanntes Gesicht): erzählt (`hybrid`) oder kommentiert (`adaptive`)? | **im Naturtest vergleichen**; entscheidet, ob B gebraucht wird (§4.3) |
| **E20** | Standard nach dem Naturtest | `narrated` bis dahin; danach `adaptive` oder `hybrid` nach E19 |
| **E21** | Spielerseitige Modi | `narrated`, Gewinner aus E19, `mechanical`; übrige Zeilen nicht anbieten |
| **E22** | Einheitliche Kampfzeit auch in `narrated` (Produktänderung) | **ja**; die Randfälle aus §5 hinnehmen oder als Folgearbeit lösen |
| **E23** | Goblins und humanoide Gegner als „denkend“ (sozial) | so testen; erzählt `adaptive` zu viele Goblin-Enden, auf Ansprechbare und Benannte einengen |
| **E24** | Kommentar blockierend (jetzt) oder nicht blockierend (Ausnahme im Revisionshash) | **blockierend** für den Naturtest; nicht blockierend nur, wenn die Wartezeit stört |

E1–E17 bleiben wie in [07](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) und [09 §8](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#8-entscheidungen-dieser-stufe-und-neue-fragen).

## 10. Stand des Experimentierbranchs

Branch `experiment/combat-commentary`, abgeleitet von `experiment/hybrid-combat-architecture` @ `c610c7bb`; dieser Branch bleibt unverändert.

| Commit | Inhalt |
|---|---|
| `941c9422` | einheitliche Kampfzeit in jedem Erzählmodus |
| `b0309b52` | Kommentar und adaptive Stimme |
| `64baf431` | Kampfzeit nur für gefochtene Runden; ST-Probe des Kommentars |
| `367b6d16` | ein Regisseur, drei Stimmen (Stimmentabelle `VOICES`) |
| `27c9fdc6` | bekanntes Gesicht aus dem Stand vor der Runde |

**Umfang `c610c7bb` → `27c9fdc6`:** 9 Dateien, +740/−37.
- Code: `combat_director.js`, `runtime.js`, `world.js`, `index.js`, `action_composer.js`
- Tests: `kampfregie3.test.js` (neu), `kampfregie2.test.js`
- Probe: `tools/st_live/kommentar_probe.mjs` (neu), `run_c.mjs` (Mock-Zweck `comment`, Verzögerung über `AVERETH_COMMENT_DELAY_MS`)

**Werkzeuge und Daten dieser Stufe:** [werkzeuge/](werkzeuge/README.md) (`stufe3/`), [daten/](daten/README.md) (`stufe3_*`).
