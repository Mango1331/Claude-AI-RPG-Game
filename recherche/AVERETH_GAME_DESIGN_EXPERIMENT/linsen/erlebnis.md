# Linse „erlebnis“ – was Spieler in Avereth tatsächlich erleben

**Stand:** A0 .324 (`c3c9b1217`, Engine `4.3.0-c.6.6.324`), Planungsdokumente von `main` (Kopie unter `main-docs/`). Nur lesend, keine Produktänderung, keine Modellaufrufe.

**Quellen dieser Linse:**
- Persönliche Tests U35 (.305), U36 (.311), U37 (.315), U38 (.320), U39 (.323/.324): REVIEW.md, Feedbackdateien.
- Originale ausgewertet, soweit archiviert: U37 (Chat + Events bis M268) und U38 (Chat + Events komplett). Für U35, U36 und U39 nur die Reviews, weil die Originale nicht auf `main` liegen.
- Naturtests: `openrouter-20261216-ui-naturtest`, `openrouter-20261217-naturtest-305` und `openrouter-20261218-naturtest-307k` (jeweils ABSCHLUSSBERICHT, BEFUNDE).
- `recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/SPIELERSICHT.md` und `FRONTIER_II/SPIELTEST.md`.
- `03_AKTUELLER_PROJEKTSTAND.md`, „Letzter persönlicher Usertest“.

**Methode:** Eigene Skripte unter `gd1/erlebnis/tools/` werten die Originale aus: Zeitachse, Eingabeklassen, Entscheidungsdichte, Begegnungen, Threads und PULSE. Dazu kommen zwei Simulationsproben mit der Produkt-Engine per Import: Abnutzung je Kampf und eine Dungeonebene mit Rastvarianten. Details in §9.

**Grenzen:**
- Wanduhrzeiten aus `send_date` messen keine aktive Spielzeit. Pausen über 8 min sind herausgerechnet, wo angegeben.
- Die Entscheidungsklassifikation ist eine begründete Heuristik, keine Wahrheit.
- Die Kampfsimulation benutzt eine einfache Spielerpolitik: kein Guard, kein Trank, kein Rückzug. Die absoluten Todesraten sind deshalb Obergrenzen. Aussagekräftig sind die Richtungen.

---

## Kurzfassung

1. **Avereth wird vom Besitzer als HUD-Auftragsschleife gespielt, nicht als Freitext-Rollenspiel.** U38: 65 Eingaben in 63,5 min, davon **0 selbst getippte Prosa**. U37: 134 Eingaben, 20 Freitexte, fast alle mechanische Absichten („*i look around for rats*“, „*i try again*“). Der USP des LLM-Spielleiters (Gespräch, Improvisation) wird vom wichtigsten Spieler kaum benutzt. Die Erzählung erlebt er vor allem als Wartezeit: U38 8,4 min, U37 25,5 min.
2. **Die Kernschleife** lautet: Brett → Annehmen → Hinreisen → (Suchen) → Kampf → Zurück → Abgeben → Punkte verteilen → Rasten. Sie dauert **4–15 min je Auftrag** (U38: fünf Aufträge in 63 min).
3. **Echte Entscheidungen sind dünn:** rund **6–10 gewichtige Entscheidungen pro Stunde** bei 60–70 Eingaben pro Stunde. Häufige Scheinentscheidungen:
   - Stat-Dump: U37 AGI +59, PER +14, VIT +7.
   - Kostenlose Rast „until dawn“, sechsmal in U37.
   - Starre Kampfrotation: „Long Lunge → Razor Cut ×4“.
   - Das erste Brett wird in U38 vollständig abgearbeitet.
4. **Der Kampf hat keine Mitte.** In U38 kosteten fünf Kämpfe zusammen 51 HP, und 5 von 5 begannen mit Hinterhalt-Krit. Tödlich wurde es nur nach selbst gewählten Sprüngen:
   - U35: E-Ebene.
   - U36: drei Ice Rams L13–14.
   - U37: Bark Walker L14 gegen L10, Rest 8/150 HP.

   Die Ursachen hängen zusammen:
   - Schnelles Leveln: 7–9 Stufenaufstiege pro Stunde.
   - Feste Welt: F-Minions L1–5, Wildnis L1–3.
   - Kostenlose, sichere Rast.
   - Konstante Kreaturwahrnehmung PER 5.

   Defensive Werkzeuge wie Guard, Evasive Step, Tränke und Flucht wurden in U37/U38 **kein einziges Mal** benutzt.
5. **Die Welt erzeugt Haken, die niemand aufgreift.** U37 hinterlässt 10 offene Threads:
   - ein verlassenes Lager mit einem zurückgelassenen Stiefel;
   - frische tiefe Klauenspuren eines schweren Wesens;
   - „etwas zählt Salz in den Warrens“.

   Keiner wurde verfolgt. Die Bühnen-UI liest `state.threads` nirgends (grep über `src/ui`). Die besten Momente der KI-Naturtests entstanden aber genau aus solchen Fäden.
6. **Was der Besitzer selbst will:** die freie Welt statt der Gilde (U37-22), stärkere Einzelgegner gezielt jagen (U37-21), planbare Builds (U37-16/17) und keine sinnlosen Würfel oder Wiederholungen (U37-28, U37-07). Diese Wünsche zeigen dieselbe Lücke: **Avereth hat viele Systeme, aber wenig selbstgewählte Ziele mit Risiko.**
7. **Empfehlung mit wenig Regelaufwand:**
   - Fährten aus Threads anklickbar machen.
   - Außergewöhnliche Individuen (MON-07) als Jagdziele, deren Zeichen solche Fährten sind.
   - Eine Unruhe-Uhr je Dungeonebene macht Rast und Stealth zu echten Entscheidungen.
   - Die Wahrnehmung der Kreaturen skaliert mit der Stufe.
   - Elite und Boss kündigen einen Signaturzug an.

   Alle fünf skalieren ohne neue Inhalte auf höhere Ränge (§8).

---

## 1 Wie es wirklich funktioniert

### 1.1 Eine typische Sitzung minutengenau (U38, .320, Rogue/Bogen, 63,5 min)

Quelle: `user-20261219-100943-320/originale/chat.original.jsonl.gz`, ausgewertet in `gd1/erlebnis/u38_list.txt`.

| Minute | Was der Spieler tat | Engine/Erzählung | Wert |
|---:|---|---|---|
| 0,0–1,4 | Klasse Rogue, dann Evasive Step + Fan of Blades | Erschaffung, Startkit Dolch | – |
| 1,4–2,5 | Reise zur Gilde, Registrierung, Annahme „Remove the False Signal“ | eine Erzählung (23 s), danach mechanisch | −20 g |
| 2,7–10,2 | Laden „Dry Scale“ angesehen, Reise Sheep Ford, Feldarbeit, Rückweg, Abgabe | vier Erzählungen à 20–37 s; Feldarbeit 10 Spielminuten ohne Wurf | +55 g, +450 XP, L3 |
| 10,4–25,5 | Stats, zwei Aufträge (Jagd + Versorgung), Bäcker (Preise erfragen, Käse kaufen), Gemischtwaren (Rationen), Gilde, Abgabe Versorgung | sechs Erzählungen; der Spieler musste nachfragen, ob Kauf oder Lieferung gemeint ist | +45 g, +225 XP, L4 |
| 30,6–34,4 | Lebendfang River Slime: Reise, `#field catch` (80 %, Wurf 29), Rückweg, Abgabe | zwei Erzählungen | +45 g, +135 XP |
| 34,8–36,7 | Bogen, 8 Pfeile und Köcher für 168 g gekauft (danach 0 g), ausgerüstet | mechanisch | **Richtungswechsel** |
| 39,3–45,7 | Reise Umland, „I search for mill rat“ (ein Klick, Erfolg ohne Wurf), drei Ratten im Hinterhalt (3 Schuss), vierte Ratte im Hinterhalt, Pfeile sammeln, Rückweg, Abgabe | Kampf lokal, ein Kurzkommentar | +30 g, +115 XP, 505 Kampf-XP |
| 48,1 | „Learn Evasive Step (1 hour)“ | 20 s Erzählung, +15 PP; Fähigkeit nie im Kampf benutzt | – |
| 48,9–63,4 | Clear Mossback L1: Tor, schleichend hinein, Späher (4 Runden), Speerträger (2 Runden), ruhiger Raum, Häuptling (Elite, 4 Runden, HP 57→29), Rüstung angelegt, zurück, Abgabe | vier Stealth-Proben gegen PER 5, alle gelungen | +200 g, +750 XP, 1875 Kampf-XP, L9 |

**Kennzahlen U38:**
- 65 Eingaben: 50 HUD, 15 lokale `#`-Befehle aus der UI, 0 Prosa.
- 25 erzählte Antworten mit insgesamt 8,4 min Wartezeit (Median 18,4 s, p90 24,7 s).
- 8 Stufenaufstiege (L1→L9).
- 5 Kämpfe mit 14 Runden, alle mit Hinterhalt eröffnet. Zusammen 51 HP Schaden erlitten, keine einzige Rast nötig.
- 0 Wachstumsangebote (Bogenlücke, U38-07).
- Sitzungsende natürlich nach dem Dungeonabschluss.

### 1.2 U37 (.315, Rogue/Dolch, XP ×1,5) im Überblick

Quelle: `continuation-01/chat.original.jsonl.gz`, ausgewertet in `gd1/erlebnis/u37c_list.txt`, `u37_encounters.txt`.

- **Dauer:** 134 Eingaben, 401,9 min Wanduhr. Abzüglich Pausen über 8 min (227 + 24 + 20 + 9 + 9 min) bleiben **etwa 113 min aktiv**.
- **Eingabewege:** 96 HUD, 38 Text. Davon sind 20 Freitexte, 12 `#assign`, 7 `#rest` (6× until dawn), 2 `#outfit` und 1 `#passives`.
- **Erste 36,5 min, vier Aufträge:**
  - Mill Rat (mit Schleim-Umweg), 0–19 min, vier Freitext-Suchschritte;
  - Bounty Palisade Chief, 19–32 min;
  - Reclaim the Workyard, 32,8–36,0 min, also **3,2 min für einen ganzen Auftrag**;
  - Annahme der Bark Walker Hunt.
- **Höhepunkt:** Bark Walker L14 gegen Alaric L10. HP 150→8, Ertrag **2610 Kampf-XP + 2329 Auftrags-XP**, L11→13. Der einzige Kampf mit echter Spannung war **selbst gewählt**.
- **13 Kämpfe:**
  - 44 Runden, 323 HP Schaden insgesamt, nur einer mit Hinterhalt.
  - Kritisch wurde es zweimal: die Goblin-Späher nach misslungenem Stealth (10/95 HP) und der Bark Walker (8/150 HP).
  - Rotation in fast jedem Kampf: *Long Lunge → Razor Cut → Razor Cut …* (19× Razor Cut, 11× Long Lunge, 2× Basic).
- **E-Phase (M179–268):**
  - Waffe: E-Dolch für 930 g; davor der Wunsch, direkt zu verhandeln (68 g fehlten).
  - Einziger E-Kampf: fünf Wölfe L1. Danach drei Versuche an einer einfachen INT-Probe (62,5 %) mit Frust (U37-28).
  - Ende: Schleichen durch Mossback L1–L2; der Boss fehlt (U37-31), der Fortschritt blockiert.
- **Spielzeit:** 5710 Spielminuten, davon **3697 min Rast (65 %)**, 1865 min Reise, 13 min Kampf.

### 1.3 Sitzungsprofile U35–U39

| Test | Build | Dauer / Eingaben | Verlauf | Ende |
|---|---|---|---|---|
| U35 .305 | Mage | 38 min, 33 Eingaben | Schleim, Häuptling (129 Schaden in einem Treffer), Abstieg auf E-Ebene | **Tod** gegen drei E-Goblins L16–18, bewusst riskiert („der Spieler wusste, dass er dort wahrscheinlich sterben würde“, U35-02) |
| U36 .311 | Warrior | ca. 67 min Wanduhr in drei Abschnitten, 69 Eingaben | Glimmer Queen (13/115 HP), Krähen, Fang 525 g, Banditen-PULSE | **Tod** gegen drei Ice Rams mit 66/180 HP nach nur 120 min Rast |
| U37 .315 | Rogue | ca. 113 min aktiv, 134 Eingaben | sechs Aufträge, Klasse E, E-Dolch | **Blockade**: Bounty-Boss fehlt (U37-31) |
| U38 .320 | Rogue/Bogen | 63,5 min, 65 Eingaben | fünf Aufträge, L9 | natürlich, Feedback geschrieben |
| U39 .323 | Mage/Waybinder | 3 Züge | Gildenschalter ohne Person | **Blockade**: Registrierung unmöglich (U39-01) |

**Muster:** Sitzungen dauern 40–70 min. Sie enden durch Tod nach einem selbst gewählten Sprung (2×), durch technische Blockaden (2×) oder nach einem abgeschlossenen Dungeon (1×). Kein Test endete aus Langeweile. Der Besitzer testet allerdings zielgerichtet, nicht als Freizeitspieler.

### 1.4 Wo der Spaß lag (Belege)

- **Risikoreiche Wahl mit großer Belohnung:**
  - Bark Walker (U37): 8/150 HP, fast fünf Level Ertrag.
  - Glimmer Queen (U36): „Bosskampf knapp mit 13 HP“, U36-17.
  - E-Abstieg (U35): bewusst riskiert.
- **Spürbare mechanische Abwicklung ohne Warten:** „die automatischen Sätze bei mechanischen Abwicklungen sind cool“ (U36 Feedback 02). Dazu U38: „der Abrundungsauftrag zeigt viele gute Dinge. viele Mechaniken die nun mit Buttons gehen statt nur Freitext. wie jagen und checks“.
- **Der Atlas:** „gehört zu den gelungensten Bestandteilen“ (U37-22). Außerdem gefällt das rangübergreifende Brett (U37 positiv).
- **Ein sichtbares Wunschstück:** der E-Dolch für 930 g. Der Spieler wollte verhandeln, weil 68 g fehlten (U37-20). Das ist der einzige dokumentierte Moment, in dem Gold ein Ziel hatte.
- **Identität des Builds:** Der Rogue wollte „als präzisionsorientierter Rogue gezielt stärkere Einzelgegner jagen“ (U37-21).
- **KI-Naturtests:**
  - „Der Sprung von der Rettung zum Arbeitsalltag ist überzeugender als die wiederholten Jagden.“
  - Das Lernen über Nacht ist „eine der besten längeren Folgen“.
  - Bieten und Verkaufen waren „besonders gelungen“ (UI-Naturtest .298).
  - „Nebenfäden aus PULSE entstehen natürlich“ (.305).

### 1.5 Wo es zäh, verwirrend oder repetitiv wurde (Zitate)

- **Repetition der Suche:** „Jagd quests könnten wir bei einfachen Tieren und monstern auch einen ‚search‘ button hinmachen … weil ich dort eh immer die selbe ‚i look for rats‘ … mache“ (U37).
- **Wiederholte Würfel:** „Die quest Disable a false Signal … ist gefailt wegen einem intelligence check… ist das wirklich der sinn? … Es ist nervig“ (U37 Fortsetzung).
- **Rast als Ausnutzung:** „ich abuse noch rast until dawn um Ressourcen zu generieren“ (U37).
- **Gleiche Aufträge:** „Die Quests sind oft die selben … 2 mal 4 von der selben Familie gesehen am selben board“ (U37).
- **Dominierte Optionen:**
  - „Basic attack hat 5 STA und auch Quick attack hat das … sonst würde ich nie Basic atack nutzen“ (U36).
  - „Warum sollte ein Rogue oder Warrior leichte Rüstung tragen …“ (U37-17).
- **Passive Gegner, Gratisaktionen:**
  - „Die wölfe reagieren wieder nicht obwohl sie mich gespottet haben … die sollten da agressiver sein“.
  - „wenn ich auf Monster zu sprinte bevor initiative. reagieren sie nicht … statt mir ne kostenlose aktion zu lassen“ (U37).
- **Erzählung als Wartezeit:** „normale Banditen sollten auch nur short commentary bekommen. lange narrations nur bei bossen eliten und starken NPC“ (U36). U37-12 sagt dasselbe für das Verfolgen von Spuren bei einfacher Jagd.
- **Unsichtbare Entwicklung:**
  - „ich habe erst jetzt bei Level 15 umgeschaut wo ich klasse akzeptieren kann“.
  - „auch habe ich keine Ahnung woher mein neuer skill kommt“ (U37).
  - Angebote blieben 57–58 Züge offen (U37-13).
- **Gildenlastigkeit:** „Der bisherige Spielfluss ist zu stark auf die Gilde und ihre Aufträge ausgerichtet“ (U37-22, Review-Wortlaut des Nutzerfeedbacks).
- **Sinnlose Aufträge:** „‚a feverish gatherer needs help reaching the Guild infirmary‘ macht keinen sinn als quest?“ (U36).
- **Klassenrolle:** „den einzigen Vorteil den rogue hat ist das er wahrscheinlich alle Stealth checks cleared“ (U37 Fortsetzung).
- **Naturtests:**
  - „Reibung entsteht durch die Wartezeit: Freitextzug im Median 44 s, p90 93 s“ (.305).
  - Der F-Dungeon gegen einen Solo-Rogue der Stufe 3 „wirkt für einen Neueinsteiger unfair“ (.307k N10).
  - Mara: „Die Aufregung kippt in Hilflosigkeit“: sechs gegnerische Treffer vor der nächsten eigenen Entscheidung (.298).

### 1.6 Nie oder kaum genutzte Mechaniken (U35–U38)

| Mechanik | Nutzung durch den Besitzer | Beleg |
|---|---|---|
| Tränke / Verbrauchsgüter im Kampf | 0 | `object.consumed` in U37/U38 nur Ausrüstung, Pfeile, Auftragswaren |
| Guard, Evasive Step im Kampf, Flucht, Halten | 0 | Begegnungsauswertung: PC-Aktionen nur Angriff, Bewegung, Nachfüllen |
| Gespräche mit NPCs (Prosa) | U38 0, U37 2 (Beförderung) | Eingabeklassen |
| Threads / Hinweise verfolgen | 0 von 10 offenen (U37) | `thread.set`-Auswertung |
| Aufträge recover, capture, guard, drive, rescue, escort, open | U37: 0 von 10 solcher Aushänge angenommen; Jagd und Bounty 5 von 5 | `quest.created` gegen Annahme im Chat |
| Gefährten, Party | 0 | – |
| Verhandeln | 0 (am Tresen fehlte der Knopf, U37-20) | – |
| Verkauf | U37 3×, U36 0× (759 g ungenutzt beim Tod) | – |
| Schmieden | 0 (auch im Naturtest .305: `forge` 0 Aufrufe) | Naturtest .305 §3 |
| Basic Attack | U37 2× | Begegnungsauswertung |

---

## 2 Entscheidungen des Spielers (echte Entscheidungen vs. Scheinentscheidungen)

### 2.1 Messung

Skript `tools/decisions.mjs` mit den Klassen R (echte Entscheidung), Ro (Routine, Ausführung) und S (Scheinentscheidung). Ein Wechsel der Fähigkeit zählt großzügig als R.

| Lauf | Eingaben | R | Ro | S | Eingaben/h | R/h (großzügig) | **gewichtige Entscheidungen/h** |
|---|---:|---:|---:|---:|---:|---:|---:|
| U38 (63,5 min) | 65 | 17 | 34 | 13 | 61 | 16 | **ca. 6–10** |
| U37 (ca. 113 min aktiv) | 134 | 38 | 66 | 28 | 71 | 20 | **ca. 7** |

**Was als gewichtig zählt:**
- **U38:** Erschaffung (2), Auftragswahl als Reihenfolge (1), Bogenkauf mit dem ganzen Gold (1), Übungswahl (1), Fan of Blades gegen Gruppen (2).
- **U37:** Erschaffung (2), Aufträge mit verbliebener Alternative (7), Wachstum und Klasse (3), E-Dolch (1).

**Anteile:** Über die Hälfte aller Eingaben ist Weg, Abgabe oder Verwaltung. Jede fünfte Eingabe ist eine Scheinentscheidung.

### 2.2 Echte Entscheidungen, die tatsächlich vorkamen

- **Richtungswechsel zum Bogen (U38, M55):** 168 g, danach 0 g. Er veränderte Kampf, Munition und Wachstum, wie die Bogenlücke U38-07 zeigt.
- **Bark Walker auf L12 annehmen, obwohl L9 (U37, M127):** Risiko gegen Ertrag, beinahe der Tod.
- **Klasse und Skill annehmen (U37, M171–177):** Needle-Edge Rogue und Rushing Razor Cut, allerdings erst 57 Züge später, weil die Angebote nicht auffielen.
- **E-Dolch für 930 g (U37, M241):** das einzige große Kaufziel.
- **Abstieg auf die E-Ebene (U35)** und **Kampf mit 66/180 HP (U36):** riskante Wahl mit Tod als Folge.

### 2.3 Scheinentscheidungen

| Scheinentscheidung | Warum keine echte Wahl | Beleg |
|---|---|---|
| Attributpunkte | linearer Nutzen, kein Schwellenwert: Hauptattribut ist immer richtig | U37 AGI +59 / PER +14 / VIT +7; U38 nur AGI/PER; `rules.json progression.free_points_per_level 5` |
| Rasten | in der Gildenhalle kostenlos und ungefährlich, im Dungeon nur 15 % PULSE, ohne Folgekosten | `src/v4/pulse.js:56–71` (safe: kein feindliches Ereignis, keine Unterbrechung); U37 M71: 885 min Rast im Dungeon nach dem ersten Kampf, HP 10→105 |
| Auftragswahl am ersten Brett | Alles ist machbar und lohnt sich, also wird alles genommen | U38: 5 von 5 Aushängen angenommen |
| Suche nach dem Jagdziel | Erfolg ohne Wurf, ein Klick | `src/v4/commands.js:2070` „HUNT — an ordinary hunt, no roll“; U38 M61 |
| Kampfrotation | Eröffner + stärkster Angriff, Gegner ohne eigene Muster | U37: [Long Lunge > Razor Cut ×4] beim Bark Walker und bei den Wölfen; U38: Bow Shot 11× |
| Schleichen als Rogue | Gegner haben immer PER 5, die Chance sättigt bei AGI/(AGI+5) | `src/checks.js:24–28`; U37 AGI 65 gegen PER 5 = 92,86 % auf **E-Wachen L15–19** |
| „Weiter“ im Dungeon | volle HP, kein Grund umzukehren | U38: 3× press on ohne HP-Druck |

### 2.4 Kampf: Entscheidungsarmut in Zahlen

Quelle: `u38_encounters.txt`, `u37_encounters.txt`.

| | U38 | U37 |
|---|---:|---:|
| Kämpfe | 5 | 13 |
| Runden | 14 | 44 |
| mit Hinterhalt eröffnet | 5/5 | 1/13 |
| HP-Schaden insgesamt | 51 | 323 |
| Kämpfe unter 30 % HP | 1 (Elite-Häuptling) | 2 (Späher nach misslungenem Stealth, Bark Walker L14) |
| verschiedene Angriffe | 2 | 3 |
| defensive Aktionen / Tränke / Flucht | 0 / 0 / 0 | 0 / 0 / 0 |
| unmittelbare Wiederholung desselben Angriffs | 6 von 14 | 9 von 32 |

**Gegner:** Eine Kreatur hat genau einen Angriff („Bite“, „Crude spear“) und keine Muster (`content/monsters.json anchors`, 19 Anker). Elite und Boss sind reine Multiplikatoren:
- Elite: HP ×1,75, ATK ×1,15.
- Boss: HP ×2,5, ATK ×1,3.

Für den Spieler gibt es nichts zu lesen, auf das er reagieren müsste.

---

## 3 Wechselwirkungen mit anderen Systemen

1. **Schnelles Leveln × feste Welt ergibt triviale Mitte und tödliche Ränder.**
   - Die XP-Schwelle beträgt 100 × L (`rules.json:43`), eine Kreatur gleicher Stufe gibt 60 × L (`:456–457`). Also reichen **etwa 1,7 gleichstufige Siege pro Stufe**, dazu kommt Auftrags-XP. Gemessen wurden 7,6 Stufen pro Stunde (U38) und 8,5 (U37 mit ×1,5).
   - Die Welt bleibt laut Kanon fest: Wildnis L1–3, Dungeon-Minions F L1–5 (`living.role_spans`, F-Band 1–14).
   - Ab etwa L6 sind gewöhnliche F-Kämpfe deshalb kostenlos. Probe §9.2: Rogue L13 gegen 2 Dungeon-Minions L4 verliert 9 % HP, Mage 0 %.
   - Gleichstufige Gegner sind dagegen teuer: Rogue L13 gegen 2 Goblins L12–14 gewinnt nur in 3 % der Fälle.
   - Echte Spannung entsteht nur durch freiwillige Sprünge nach oben, und die enden schnell tödlich (U35, U36).
2. **Kostenlose Rast × Abnutzung ergibt keine Ressourcenspiel.**
   - HP zählen nur innerhalb eines Kampfes. Tränke (24 g, 16 % HP laut `rules.fe.economy.healPct`) sind überflüssig, weil Rast nichts kostet.
   - In U37 entfielen 65 % der Spielzeit auf Rast.
   - Probe §9.3: Mit freier Rast erreicht ein Rogue oder Warrior L6 den Elite-Häuptling in 0 % Todesfällen und mit 59–97 % HP.
3. **Konstante Wahrnehmung PER 5 × Stealth × Hinterhalt-Krit ×1,5 ergibt garantierte Eröffnungen für AGI-Builds.** Das entwertet den Kampf weiter, führt aber auch zu „der einzige Vorteil des Rogue“ (U37). Stealth skaliert nicht mit dem Rang des Gegners (`src/checks.js:24–28`, `rules.checks.creature_detection` „proposed“).
4. **Auftragslohn × Kampf-XP benachteiligt alle Familien ohne Kampf.**
   - G1 (.311) zahlt Kampffreies nach Aufgabe, also weniger, und ohne Kampf-XP.
   - Jagd und Bounty bringen Lohn plus Kampf-XP plus Beute.
   - Ergebnis: 0 % Annahme bei recover, capture, guard und drive in U37, 100 % bei hunt und head. Die neun neuen F/E-Familien (ENT-494) sind für diesen Spieler größtenteils toter Inhalt.
5. **HUD-Bedienung × Erzählung ergibt Erzählung als Kosten.**
   - Rund 38 % der Eingaben lösen eine volle Erzählung aus (U38: 25/65; U37: 52/134), überwiegend Reisen zu bekannten Orten.
   - Der Besitzer fordert wiederholt Kurzkommentare (U35-10, U36-22, U37-12) und erlebt die Erzählung nicht als Belohnung.
6. **PULSE und Threads × HUD ergibt Haken ohne Griff.**
   - PULSE öffnet selten: U38 1 von 28 Würfen, U37 7 von 56.
   - Wenn es öffnet, entsteht meist ein Thread, der in der Bühne nicht erscheint. `src/hud.js:238–245` listet „Here/Leads“ nur in der alten Text-HUD; `src/ui/**` liest `state.threads` nirgends.
   - Weil der Spieler nicht tippt, verfällt der Haken. Das ist die direkte Erklärung, warum die freie Welt sich leer anfühlt, obwohl sie Inhalte erzeugt.
7. **Wachstum aus Belegen × HUD ergibt gute Idee, unsichtbare Belohnung.** `class_growth.js`, `skill_growth.js` und `passive_insight.js` erzeugen Angebote aus echter Nutzung. Das ist stark, aber:
   - Bogenangriffe zählten bis .321 nicht (U38-07).
   - Angebote lagen 57 Züge ungesehen (U37-13).
   - Zwischen den Angeboten liefern Stufenaufstiege nur +5 Punkte in das Hauptattribut.

---

## 4 Skalierung auf höhere Ränge (was ist jenseits von E definiert?)

**Definiert:**
- Rangbänder bis S (`rules.ranks.bands`, L1–104).
- XP-Formel mit Rangabstand ×2, ×4, ×8 (`rules.xp.rank_gap`).
- Lineare Monsterskalierung für jede Stufe (`monsters.json scaling`).
- Living-Dungeon-Kapazität und Reset bis S (`rules.living.capacity_by_rank`, `reset_days_by_rank`).
- Gildenränge bis Legend (`rules.guild.rank_levels`).
- Spezielle Trophäenwerte bis S (`special_rewards.js:92`).

**Nicht definiert oder gesperrt:**
- **Klassenevolution D–S:** `src/v4/class_growth.js:25` „only E class profiles are implemented“; `:219` „Higher class evolutions D–S and Domains are not implemented“.
- **Gefahrenfenster draußen** nur für F und E (`monsters.json outdoor`).
- **E-Erstausrüstung:** „D und höher bleiben gesperrt“ (Kanon §5).
- **Questfamilien** nur F/E, „höhere Ränge unverändert“ (03 Projektstand).
- **Gildenbrett:** unterstützte Ränge nur „proposed“ (`rules.guild.supported_ranks`).
- **Balance:** „D und C wurden nicht auf Balance geprüft“ (Frontier II SPIELTEST).

**Für das Erlebnis heißt das:**
- Bei konstant etwa 1,7 gleichstufigen Siegen je Stufe und gemessenen 7–9 Stufen pro Stunde in F ist F nach 1–2 Stunden durchgespielt. E dauert pro Stufe länger, weil die Gegner seltener gleichstufig sind, aber das Muster bleibt.
- Jenseits von E kommen **keine neuen Verben** hinzu: dieselbe Schleife mit größeren Zahlen.
- Jede Verbesserung muss deshalb als Regel über Ränge funktionieren, nicht als F/E-Inhalt. Das ist das wichtigste Auswahlkriterium in §8.

---

## 5 Schwachstellen mit Belegen

| ID | Schwachstelle | Beleg | Schwere |
|---|---|---|---|
| ERL-01 | Kein Risiko zwischen den Kämpfen: Rast kostenlos und sicher, auch im Dungeon fast folgenlos | `pulse.js:56–71`; U37 6× until dawn, 65 % Spielzeit Rast, Dungeonrast 885 min (M71); Zitat „abuse … rast until dawn“; Probe §9.3 Variante A: 0 % Tod, HP am Boss 59–97 % | hoch |
| ERL-02 | Der Kampf hat keine Mitte: gewöhnliche Kämpfe trivial, Sprünge tödlich | U38 51 HP in 5 Kämpfen; U35/U36 Tod bei Sprüngen; Probe §9.2: L13 gegen echte F-Gegner 0–18 % HP, gegen Gleichstufige bis 100 % | hoch |
| ERL-03 | Keine taktischen Entscheidungen im Kampf: ein Angriff je Kreatur, keine Muster, Rotation statt Entscheidung, Verteidigung nie genutzt | `monsters.json anchors`; 0 defensive Aktionen in 45 Kampfeingaben | hoch |
| ERL-04 | Haken der Welt verfallen: Threads nicht in der Bühne, nicht anklickbar | U37 10 offene Threads, 0 verfolgt; `src/ui/**` liest `threads` nicht; `hud.js:238–245` nur Text-HUD | hoch |
| ERL-05 | Erzählung wird als Wartezeit erlebt, weil sie auf Routine statt auf Neuem liegt | U38 8,4 min, U37 25,5 min Wartezeit; 18 Reisen in U38, meist zwischen bekannten Orten; Zitate U36-22, U37-12 | mittel–hoch |
| ERL-06 | Stealth sättigt und skaliert nicht mit dem Gegner | `checks.js:24–28` (PER 5); E-Wachen L15–19 mit PER 5 (U37 M264); Probe §9.4 | mittel |
| ERL-07 | Kampffreie Auftragsfamilien sind dominiert | U37 0/10 Annahme bei recover, capture, guard, drive; G1-Entscheidung zahlt weniger; Kampf-XP nur bei Kampf | mittel |
| ERL-08 | Stufenaufstiege ohne Gefühl, Attribute als Dump | U37 AGI +59; U38 8 Aufstiege, 0 Wachstumsangebote | mittel |
| ERL-09 | Gold ohne Ziel: wenige begehrenswerte Ausgaben | U36 759 g beim Tod ungenutzt; U38 0 Tränke; der einzige Wunsch war der E-Dolch für 930 g | mittel |
| ERL-10 | Sitzungen enden an Blockaden statt an Spielentscheidungen | U37-31 (Boss fehlt), U39-01 (Schalter) | mittel, technisch, prägte aber das Erlebnis |
| ERL-11 | Würfel ohne Folge: Wiederholung bis zum Erfolg | U37-28: drei Versuche INT 62,5 %, nur Zeitverlust. Für einfache Aufgaben mit .316 behoben (10 min ohne Wurf) | niedrig, behoben |
| ERL-12 | Gegner reagieren nicht vor der Initiative | U37-25, U37-06; mit .316 ENT-521 teilweise behoben | niedrig, behoben |

**Doku gegen Realität:** `SPIELERSICHT.md` und `FRONTIER_II/SPIELTEST.md` versprechen eine Konkurrenz um die Nebenaktion („trinken und zuschlagen“, „Guard und zuschlagen“), Thunderstone gegen Hüllen und Twin Fang mit eigener Kritchance. Im persönlichen Spiel kamen Guard, Trank und Ausweichen nie vor, weil kein gewöhnlicher Kampf sie erzwang. Die Systeme existieren, die Situationen, die sie verlangen, fehlen.

---

## 6 Kanon-Schranken und frühere Entscheidungen

- **Keine PC-Levelanpassung:** „Stärke folgt Ort, Population, Rank und Profil, nie dynamisch dem PC-Level“ (02 §5, §7, §10). Die Gegner dürfen also nicht mitwachsen; Herausforderung muss aus Wahl und Situation kommen.
- **Keine Warnung beim Dungeonabstieg:** Nutzerentscheidung U35-02. Die Gefahrenanzeige zeigt Fakten (Levelspanne, Gruppengröße, 02 §5 „Gefahrenanzeige“), keine Bevormundung.
- **Gilde fürs Erste abgeschlossen**, Schwerpunkt freie Welt und Atlas (U37-22, 03 Projektstand).
- **Nur Gildenquests sind formal.** Hilfe, Gefallen und Rettung sind freie Weltvorgänge ohne automatische XP (02 §6). Daraus folgt: Fährten dürfen keine Privatquests mit Quest-XP werden.
- **Kein Ruf- oder Haltungszähler** (ENT-09/20, Register-Leitplanke), **kein Nemesis**, kein Wachstum über bloße Zeit (MON-07-Leitplanke, ENT-22/65).
- **Unerwünscht** (02 §10): Pflicht-Continues, Traglast, Temperament- und Fluchtschleifen, versteckte PC-Anpassung, Farm-Nerfs ohne Beschluss, unnötige LLM-Aufrufe, starres Dungeon-Drehbuch, autonome PC-Handlungen.
- **Komfort:** „keine Traglast-/Packverwaltung“; „keine künstlichen Zwischenschritte“ (02 §1, §4). Ein Hungersystem kollidiert damit.
- **Kampf:**
  - Kein First Strike.
  - Hinterhalt behält Opening Action mit Krit ×1,5.
  - Eine Haupt- und eine Nebenaktion; Sprint und Flucht belegen den ganzen Zug (02 §5).
  - Kampfregie adaptive (ENT-499–502, ENT-517).
- **Dungeons:** lineare Abschnitte, feste Slots, Reset nach Tagen, „Gefahren dürfen tödlich sein, müssen nachvollziehbar werden“, Überlebende bleiben (02 §7). Rast im Dungeon: nur das eigene Encounter der Ebene unterbricht (`pulse.js:68`).
- **Sichere Unterkunft bleibt sicher** (WELT-03, WELT-11 beschlossen).
- **Angebote nicht heimlich durch fremde Abenteurer entfernen** (02 §6).
- **Beschlossene, nicht umgesetzte Richtungen**, an die §8 anknüpft:
  - **MON-07:** außergewöhnliche Individuen in Populationen, G3-B, „Zeichen vorab erkennbar (Spuren, Schäden, Gerücht)“.
  - **WELT-24:** Weltanker, Fundstätten, Legenden.
  - **WELT-05:** Gerüchte.

---

## 7 Frühere Arbeiten (Forschung/Experimente) und ihre Ergebnisse

| Arbeit | Ergebnis für diese Linse |
|---|---|
| Nutzertest/Spielerprofil (`recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md` §8) | Der Mensch nutzte in der HUD-Ära .276–.286 schon 60 % Bedienelemente, davon 80 % ohne eigene Worte; Kampf und Annahme „praktisch nur Knöpfe“. Seitdem stieg der HUD-Anteil bis auf 100 % (U38). |
| UI-Naturtest .298 | Spielqualität 4,0–4,24/5. Höhepunkte: PULSE-Fäden, Rettung am Wehr, Lernbogen. Tiefpunkt: Tod in der ersten Jagd (Mara). „Die langen Wartezeiten unterbrechen den Spielfluss“. |
| Naturtest .305 | Testspieler führen lange Gespräche, PULSE-Fäden entstehen; Wartezeit 44 s Median bei Freitext; Verkauf kaum genutzt; der Novice-Dungeon ist für Solo L1 tödlich. |
| Naturtest .307k | UI lokal 4,3 s Median gegen 24–26 s mit Erzählung; „Questvielfalt auf den Brettern ist gut“; Flucht 50 % ohne Anzeige. |
| Gesamtbalancing F/E und Frontier II | Neue Nebenaktionskonkurrenz und Starttechniken, ausdrücklich offene Frage „Herausforderung in E“. Ein persönlicher E-Kampftest steht weiterhin aus (U37: nur L1-Wölfe). |
| Mechanik-Verknüpfungsaudit .315 (MV-01–19) und Umsetzung .317 | Bedienwege für Suche, Feldarbeit, Beförderung und Wachstum geschlossen. Ein schlanker Freie-Welt-Vorschlag (§10 dort): Region als Ziel, Gesehenes anzeigen, Suche ohne Vertrag. Ausdrücklich später: „Wahl des Jagdziels ohne Vertrag“, „Tiere ohne Vertrag … fangen“, „Verstecke/Fallen in Living Dungeons“. |
| Forschung G (.276) | G01: 17 persönliche Läufe ohne Fundstätte und ohne selbst entdeckten Dungeon, nur F-Funde; draußen 40 normale Kreaturen, **0 Elite, 0 Boss**. Daraus die Nutzerentscheidungen MON-07/WELT-24 (beschlossen, nicht umgesetzt). |
| U35-10 (Idee) | Kurzkommentar auch für mechanische Gilden- und Handelsaktionen; nicht entschieden. |
| ENT-517 (.312) | Gewöhnliche Humanoide und Routinekämpfe nicht mehr voll erzählt; Annäherungen lokal. Das ist der richtige Weg, nur noch nicht für Reisen zu bekannten Orten. |

---

## 8 Chancen

Auswahlkriterien sind die Vorgaben des Auftrags: wenig zusätzliche Regeln, viel Spaß, automatische Skalierung über Ränge, Kanon eingehalten. Gemeinsamer Faden: **dem Spieler selbstgewählte Ziele mit lesbarem Risiko geben** und vorhandene Systeme (PULSE, Threads, Populationen, Elite-Profile, Stealth, Nebenaktion) dafür zusammenschalten.

### C1 · Fährten folgen: Threads werden anklickbare Spuren

- **Problem:**
  - ERL-04: Die Welt erzeugt etwa 6 Haken pro aktiver Stunde (U37: 12 Threads in ca. 113 min), aber der HUD-Spieler kann sie nicht greifen.
  - U37-22: Der Besitzer will freie Welt statt Gilde.
- **Mechanik:**
  - Offene Threads der Arten `sign`, `threat`, `mystery` und `rumor` erscheinen im Atlas und Ortsbuch als Spur mit Ort. Ein Knopf **„Spur folgen“** löst die vorhandene Suche am Ort aus (`huntSearch`/`activity search`, Zeitbudget wie heute).
  - Die Engine löst deterministisch (Seed + Thread-ID) in eine von vier Ergebnisarten auf, alle aus vorhandenen Bausteinen:
    - (a) das außergewöhnliche Individuum der lokalen Population (C2);
    - (b) ein Weltanker oder Fundort (WELT-24, Ankerkern seit .281);
    - (c) eine Person oder Lage als freier Weltvorgang ohne Quest-XP, also kanonkonform;
    - (d) eine ehrliche Sackgasse mit Erzählnotiz.
  - Erfolg beendet den Thread (`resolved`).
- **Regelaufwand:** klein bis mittel. Eine Auflösungstabelle (Thread-Art × Region → Ergebnisart mit Gewichten), ein Knopf, Wiederverwendung von Suche und Ankern. Kein neues Würfelsystem, kein zusätzlicher Modellaufruf: die Erzählung, die ohnehin stattfindet, erhält das Ergebnis.
- **Spaßgewinn:** hoch. Selbstgewählte Abenteuer zwischen den Aufträgen. Die „Zwischen“-Momente der Naturtests (Rettung am Wehr) werden für den HUD-Spieler erreichbar. Der Atlas bekommt Inhalt.
- **Skalierung:** Die Ergebnisse ziehen aus dem Rang der Region. Mit D/C-Regionen entstehen automatisch D/C-Spuren; keine Rang-Sonderregeln.
- **Inspiration:**
  - Witcher-3-Hinweise und Aufträge mit Spurensuche;
  - Red Dead Redemption „Fremde“;
  - Blades in the Dark (Spielerfragen werden zu Zielen);
  - Sunless Sea (Gerüchte als Ware).
- **Testen:**
  - U37 bis M268 falten (`foldChat`) und die 10 offenen Threads mit der Tabelle auflösen. Zählen: wie viele Treffer nach (a), (b), (c), (d); wie viele Minuten Reise; ob Duplikate oder Spoiler entstehen.
  - Danach eine gescriptete HUD-Sitzung mit drei Spuren.
  - Ziel: mindestens 1 verfolgbare Spur je 15 min Spiel, Anteil Sackgassen 20–35 %, damit Neugier belohnt, aber nicht garantiert wird.

### C2 · Revierherren: außergewöhnliche Individuen je Population (MON-07 umsetzen)

- **Problem:** ERL-02, keine mittlere Herausforderung. U37-21: „gezielt stärkere Einzelgegner jagen“. Draußen gibt es heute 0 Elite und 0 Boss (Forschung G01).
- **Mechanik:**
  - Jede etablierte Population hat mit fester Chance (Seed + Population) ein Individuum mit Elite-Profil (vorhandene Multiplikatoren HP ×1,75, ATK ×1,15), Stufe = Fensteroberkante + 2, ein sichtbares Merkmal (Name, Narbe, Farbe) und eine garantierte Trophäe (Bossloot-V1-Regel „Elite“).
  - Seine **Zeichen** (Spuren, Schäden, Gerücht) sind Threads, also Spuren für C1.
  - Getötet bleibt es tot; kein Nemesis, kein Wachstum.
- **Regelaufwand:** klein. Daten- und Ankerregel auf vorhandenem Elite-Profil und `population.js`; Leitplanken stehen bereits im Register.
- **Spaßgewinn:** hoch. Genau der Bark-Walker-Moment (8/150 HP, fünf Level) wird planbar und wiederholbar, ohne die Welt an den PC anzupassen. Der Rogue bekommt seine „Präzisionsjagd“.
- **Skalierung:** Die Regel gilt je Population in jedem Rang. In E- und D-Habitaten entstehen E- und D-Revierherren. Später der höherrangige Irrläufer (MON-07 Stufe 2).
- **Inspiration:** Monster Hunter (gehärtete Monster), FF12 (Elite-Marks), Witcher-Hexeraufträge, Dragon's Dogma (benannte Bestien).
- **Testen:**
  - Abnutzungsprobe (§9.2) mit Elite L+2 zeigt das richtige Band: Rogue L8 gewinnt 100 % mit 76 % HP-Verlust, L13 62 % mit 91 %. Ein Revierherr auf Fensteroberkante+2 liegt für einen typischen Spieler, der 4–8 Stufen über dem Fenster steht, genau in der Spannungszone.
  - Laborlauf: Häufigkeit pro Region und Stunde, Ziel etwa 1 Revierherr-Zeichen pro 30–45 min Reise oder Jagd.

### C3 · Unruhe-Uhr je Dungeonebene

- **Problem:** ERL-01. Rast ist im Dungeon praktisch gratis; Stealth und Lautstärke haben keine Langzeitfolge; der Rogue hat „nur Stealth“.
- **Mechanik:**
  - Jede Ebeneninstanz hat eine Uhr mit 4 Segmenten (Blades-in-the-Dark-Stil, sichtbar auf der Dungeonkarte).
  - +2 je Rast auf der Ebene, +1 je misslungenem Stealth, +1 je Kampf über 4 Runden (Lärm).
  - Ab 3 Segmenten bemerken die restlichen Begegnungen der Ebene den Eindringling: kein Hinterhalt mehr.
  - Bei 4 ruft der Wächter oder Boss eine überlebende oder zusätzliche Minion-Gruppe der Ebene zu sich.
  - Die Uhr leert sich mit dem regulären Reset oder beim Verlassen über Nacht.
  - Rast in sicheren Unterkünften bleibt kostenlos (WELT-03).
- **Regelaufwand:** klein: ein Zähler an der Etageninstanz, drei Auslöser, zwei Folgen über vorhandene Awareness und Slots.
- **Spaßgewinn:** hoch. Rast wird eine Abwägung („jetzt rasten oder mit 40 % HP zum Häuptling?“), Stealth hat strategischen Wert, Rückzug und Wiederkehr werden zur Option. Der Dungeon bekommt einen Rhythmus.
- **Skalierung:** Uhrlänge und Folgen nach Rang (F/E 4 Segmente, ab D 3, ab B zusätzlich Fallen „scharf“), passend zu `capacity_by_rank` und `reset_days_by_rank`.
- **Inspiration:** Blades in the Dark (Clocks), OSR (Wandering Monster Checks je Dungeonrunde), Darkest Dungeon (begrenzte Lager), Dungeon Crawl Classics.
- **Getestet (§9.3):**
  - Rogue L6: Variante A (heute) 0 % Tod, 0,30 Rasten pro Lauf. Variante C (Uhr) 19 % Tod, 0,31 Rasten, Boss in 20 % alarmiert.
  - Warrior L6: A 0 %, C 28 %.
  - Die Rast wird zur seltenen, bewussten Handlung. Die Todesraten sind Obergrenzen, weil die Politik weder Guard noch Trank noch Rückzug kennt.
  - Kalibrierung mit klügerer Politik nötig, Ziel 5–10 % Tod bei normalem Spiel.

### C4 · Wahrnehmung der Kreaturen skaliert mit Stufe und Lebensweise

- **Problem:** ERL-06. Stealth sättigt (AGI 65 → 92,9 % gegen E-Wachen L19), Hinterhalt-Krit ist fast garantiert, der Kampf verflacht weiter.
- **Mechanik:** `creature_detection` = 5 × (1 + 0,2 × (Stufe − 1)), dieselbe Formel wie HP und DEF in `monsters.json scaling`. Dazu ein Faktor nach `temperament` (wachsam ×1,3, schreckhaft ×1,2, träge ×0,7, z. B. Schleim).
- **Regelaufwand:** winzig. Eine Zeile in `checks.js` plus ein optionales Feld je Anker. Die Regel steht dort ohnehin nur als „PROPOSED“.
- **Spaßgewinn:** mittel. Stealth bleibt eine echte Probe, Gegner unterscheiden sich, und AGI- oder PER-Investitionen behalten Wert.
- **Skalierung:** automatisch bis S über die Stufe.
- **Inspiration:** Thief, XCOM 2 (Detektionsradien), Shadowrun.
- **Getestet (§9.4):** U38-Proben, umgerechnet:
  - AGI 15 gegen Späher L5: 75 % → 62,5 %;
  - AGI 22 gegen Häuptling L7: 81,5 % → 66,7 %;
  - U37 AGI 65 gegen E-Wache L19: 92,9 % → 73,9 %.

  Der Hinterhalt bleibt wahrscheinlich, wird aber verdient. Wahrscheinlichkeit, dass alle drei echten U38-Proben gelingen: heute ca. 49 %, skaliert ca. 29 %.

### C5 · Angekündigter Signaturzug für Elite und Boss

- **Problem:** ERL-03. Kreaturen haben einen Angriff, und Guard, Ausweichen und Trank haben keine Situation, in der sie glänzen.
- **Mechanik:**
  - Jeder Anker erhält genau einen Signaturzug aus einer Bibliothek von etwa 6 Mustern: Wuchtschlag ×1,6 auf ein Ziel, Rundschlag auf ENGAGED, Sprung über zwei Bänder, Ruf (verstärkt die Gruppe), Panzern (DEF + x für eine Runde), Rückzug zum Verschnaufen.
  - Elite nutzt ihn ab Runde 2, Boss ab 50 % HP. **Eine Runde vorher angekündigt** im Kampfzettel und als Kurzkommentar.
  - Der Spieler kann reagieren: Guard (Nebenaktion), Schritt zurück, Ausweichen oder Trank.
- **Regelaufwand:** klein bis mittel: 19 Datenzeilen und eine Ankündigungsphase in der NPC-Absicht (`enc.intents` existiert bereits).
- **Spaßgewinn:** hoch. Jeder Elite- und Bosskampf wird ein kleines Rätsel; vorhandene Defensivwerkzeuge bekommen Sinn; keine neue Aktionsökonomie.
- **Skalierung:** normal 0 Züge, Elite 1, Boss 2; ab C zwei Züge auch für Elite.
- **Inspiration:** Slay the Spire (Absichten), Into the Breach, FFXIV und WoW (Telegraphen), Darkest Dungeon.
- **Testen:** Simulationsprobe mit Kopie der Kampfschleife: Politik „ignoriert Ansage“ gegen „Guard bei Ansage“ gegen Elite L+2. Ziel: Reagieren spart 15–30 % HP, Ignorieren bleibt überlebbar. Danach persönlicher Test eines Elite-Kampfes.

### C6 · Kampffreie Aufträge zahlen zusätzlich in Wissen

- **Problem:** ERL-07. 0 % Annahme bei recover, capture, guard und drive. Laut G1 zahlen sie zu Recht weniger Gold, deshalb verliert der Spieler mit ihnen.
- **Mechanik:** Kampffreie Familien zahlen zusätzlich mit einer **Ortsauskunft** der Auftraggeberin. Sie deckt eine Spur (C1), das Zeichen eines Revierherren (C2) oder eine Fundstätte (WELT-24) in der Region auf. Das ist im Aushang sichtbar: „Lohn: 45 g + Hinweis“.
- **Regelaufwand:** klein. Ein Belohnungsfeld `lead` im Vertrag nutzt C1.
- **Spaßgewinn:** mittel bis hoch. Die Brettwahl wird eine echte Wahl (Gold und XP gegen Information), und die Gilde speist die freie Welt statt mit ihr zu konkurrieren.
- **Skalierung:** Der Wert der Auskunft folgt dem Rang der Region.
- **Inspiration:** Battle Brothers (Auftragsverhandlung), Witcher (Aushänge mit Hintergrund), Sunless Sea (Geheimnisse als Lohn).
- **Testen:** Annahmequote je Familie im nächsten persönlichen Lauf gegen U37. Ziel: mindestens 1 kampffreie Annahme pro zwei Bretter.

### C7 · Attributschwellen statt Stat-Dump

- **Problem:** ERL-08 und U37-16. Planbare, flexible Builds sind gewünscht, aber Punkte sind linear und ohne Schwelle (U37 AGI +59).
- **Mechanik:** Bei 15, 30, 45 … Punkten in einem Attribut erhält der Held ein kleines festes Merkmal. Beispiele:
  - VIT: +x % Rastheilung;
  - PER: Hinterhalt-Krit +0,1;
  - WIL: +1 MDEF je Schwelle;
  - STR: schwere Rüstung ohne Sprintkosten;
  - INT: Feldarbeit ohne Wurf;
  - AGI: freier Bandschritt nach Ausweichen.

  Das Merkmal ist im Heldenatelier sichtbar und zählt als Beleg für die Klassenevolution (`class_growth.js` liest Investitionen bereits).
- **Regelaufwand:** klein: 6 × n Tabellenzeilen über vorhandene Passiveffekte (`passives.js`).
- **Spaßgewinn:** mittel. Jeder Aufstieg hat ein Zwischenziel, Hybridbuilds lohnen sich, Klassenevolution wird planbar.
- **Skalierung:** Schwellen setzen sich bis S fort (5 Punkte je Stufe ergeben etwa 34 Schwellen über 104 Stufen). Die Merkmale können rangweise eine zweite Stufe erhalten.
- **Inspiration:** Pillars of Eternity (jedes Attribut wirkt), Dark-Souls-Schwellen, D&D-Feats an Attributwerten, Path of Exile (Keystones).
- **Testen:** Build-Vergleich im Adventure Simulation Lab: Dump gegen Hybrid mit gleichen Punkten. Ziel: Hybrid erreicht ≥ 90 % des Schadens bei spürbarem Zusatznutzen.

### C8 · Routine kompakt, Neues erzählt

- **Problem:** ERL-05. Die Erzählung liegt auf Wegen zu bekannten Orten (U38: 18 Reisen, ca. 6–7 min Wartezeit). Der Besitzer erlebt sie als Kosten.
- **Mechanik:**
  - Bekannte Route ohne offenes PULSE-Fenster und ohne neue Weltinformation: lokaler Kurzkommentar wie im Kampfmodus B, ohne Extractor.
  - Volle Erzählung bei Erstbesuch, PULSE, Spur (C1), NPC-Gespräch, Boss, Tod und Entwicklung.
- **Regelaufwand:** klein. Es ist eine Darstellungsregel nach dem Vorbild von ENT-517; die Buchung bleibt gleich.
- **Spaßgewinn:** mittel bis hoch. Etwa 10 % weniger Wartezeit, und die Erzählung wird wieder Belohnung für Neues.
- **Skalierung:** rangunabhängig.
- **Inspiration:** Fallout-Weltkarte, Darkest Dungeon (Rückweg ohne Ereignis), Hades (Dialog nur bei Neuem).
- **Testen:** U38-Zeitachse nachrechnen: welche der 18 Reisen hätten die Bedingung erfüllt? Wartezeit vorher und nachher. Ein persönlicher A/B-Test (U35-10 ist bereits als Idee vorgemerkt).

### C9 · Wunschstück anheften

- **Problem:** ERL-09. Gold hat kein Ziel. Der eine Wunsch (E-Dolch 930 g) erzeugte sofort Spielmotivation.
- **Mechanik:** Ein Gegenstand aus einem Angebot lässt sich anheften. Die HUD zeigt „Ziel: Split Second · fehlen 68 g“, der Händler hält ihn reserviert, und die Verhandlung am Tresen (U37-20) wird dort angeboten.
- **Regelaufwand:** winzig, es ist eine UI- und Intent-Frage ohne Regel.
- **Spaßgewinn:** mittel. Ein mittelfristiges Ziel über mehrere Aufträge.
- **Skalierung:** Jede Rangstufe hat Meister- und Exzeptionalware.
- **Inspiration:** Monster Hunter (Wunschliste), Diablo, Destiny.
- **Testen:** Im nächsten persönlichen Lauf zählen, ob Gold gezielt verwendet wird (U36: 759 g ungenutzt).

### Verworfene Ideen (mit Grund)

| Idee | Warum verworfen |
|---|---|
| Hunger- oder Proviantpflicht pro Tag als Rastkosten | Verwaltung ohne Entscheidung; kollidiert mit 02 §1/§4 („keine künstlichen Zwischenschritte“, „keine Packverwaltung“). C3 erreicht die Abwägung zielgenauer im Dungeon. |
| Gegner an PC-Level anpassen (Mitte erzwingen) | Kanon §5/§10, ausdrücklich unerwünscht |
| Warnhinweis vor gefährlichen Abstiegen | Nutzerentscheidung U35-02 |
| XP-Kurve verlangsamen | Ohne Beschluss ein Farm-Nerf (02 §10). Das Problem ist die fehlende Mitte, nicht das Tempo. |
| Ruf- oder Gildenansehenszahl | ENT-09/20 |
| Konkurrierende Abenteurer nehmen Aushänge weg | 02 §6 „nicht heimlich entfernen“; erzeugt Druck ohne Spaß für den Solospieler |
| Rast in Städten verteuern | Nimmt Komfort an der falschen Stelle; das Problem liegt im Feld und im Dungeon |
| Pflichterzählung für mehr Atmosphäre | Gegen die Nutzerpräferenz (U36-22) und „unnötige LLM-Aufrufe“ |
| „Letzter Atemzug“ (einmal pro Rast bei 1 HP bleiben) | Würde die gewollte Tödlichkeit aufweichen; erst prüfen, ob C3 und C5 die Spannung allein tragen |

### Empfohlene Reihenfolge

1. **C4** (eine Zeile) und **C8** (Darstellungsregel): sofort spürbar, kaum Risiko.
2. **C1 + C2 zusammen**: Kern der freien Welt, setzt beschlossene Richtungen um (MON-07, WELT-24).
3. **C3**: nach Kalibrierung mit klügerer Simulationspolitik.
4. **C5**, dann **C6**, **C7**, **C9**.

---

## 9 Proben (was ausgeführt wurde und was herauskam)

Alle Skripte und Ergebnisse liegen unter `[Branch experiment/avereth-game-design] avereth-engine/tools/gd/probes/gd1/erlebnis/`. Die Produkt-Engine wurde nur importiert; keine Dateien im Repository geändert.

### 9.1 Auswertung der Originale

- **`tools/timeline.mjs`** (Eingabeklassen, Zeitachse, Pausen; Ausgaben `u38_list.txt`, `u37c_list.txt`):
  - U38: 65 Eingaben, 50 HUD, 63,5 min, 0 Prosa.
  - U37: 134 Eingaben, 96 HUD, 401,9 min Wanduhr (ca. 113 aktiv).
- **Wartezeit aus `send_date`:**
  - U38: 25 Erzählungen, 8,4 min, Median 18,4 s.
  - U37: 52 Erzählungen, 25,5 min, Median 23,6 s.
- **`tools/decisions.mjs`** (R/Ro/S-Klassen, Ausgaben `u38_decisions.txt`, `u37_decisions.txt`):
  - U38: R 17, Ro 34, S 13.
  - U37: R 38, Ro 66, S 28.
- **`tools/encounters.mjs`** (Ausgaben `u38_encounters.txt`, `u37_encounters.txt`):
  - U38: 5 Kämpfe, 14 Runden, 5 Hinterhalte, 51 HP Schaden, Bow Shot 11 / Fan of Blades 3.
  - U37: 13 Kämpfe, 44 Runden, 323 HP, Razor Cut 19 / Long Lunge 11 / Basic 2, 0 defensive Aktionen.
- **Ereignisse:**
  - Zeitbudget U37: 5710 min, davon Rast 3697 und Reise 1865.
  - PULSE: U38 1/28 geöffnet, U37 7/56.
  - Threads: U37 12, davon 10 offen und 0 verfolgt.
  - `ev_misc.txt` enthält Proben, Wachstum, Aushänge und Verbrauch.
- **Aushänge U37:** 19 angeboten (hunt 3, head 2, capture 3, reclaim 2, recover 4, clear 1, interrupt 1, guard 2, drive 1), 7 angenommen (hunt 3, head 2, reclaim 1, interrupt 1).

### 9.2 Abnutzung je Kampf (`tools/attrition.mjs`, Ergebnis `sim/attrition.txt`)

**Aufbau:**
- Produkt-Engine .324, je 60 Seeds, offene Begegnung ohne Hinterhalt.
- Rogue Blindside (Long Lunge + Twin Fang, MEDIUM-Start), Warrior Long Measure (Heavy Slash + Cleave, ENGAGED-Start), Mage (Flame Lance + Arcane Wave, MEDIUM).
- Einfache Politik: schwächstes Ziel, stärkster legaler Angriff, keine Defensive.

**Ergebnis**, HP-Verlust je Kampf in Prozent der Maximal-HP:

| Build | L | 2 Goblins ~gleichstufig | Goblin-Elite L+2 | **real: 2 Minions L4** | **real: 3 Wölfe L2** |
|---|---:|---:|---:|---:|---:|
| Rogue | 3 | 54 % | 53 % | 66 % | 31 % |
| Rogue | 8 | 86 % | 76 % | **14 %** | **22 %** |
| Rogue | 13 | 100 % (3 % Sieg) | 91 % (62 % Sieg) | **9 %** | **18 %** |
| Warrior | 8 | 60 % | 77 % | **24 %** | **10 %** |
| Warrior | 13 | 68 % | 79 % | **8 %** | **5 %** |
| Mage | 8 | 51 % | 89 % (83 % Sieg) | **18 %** | **0 %** |
| Mage | 13 | 65 % | 99 % (42 % Sieg) | **0 %** | **0 %** |

**Deutung:**
- Gleichstufige Kämpfe sind teuer: 1–3 Kämpfe pro Rast.
- Was der Spieler tatsächlich trifft, ist ab etwa L8 billig, also hat der Kampf keine Mitte.
- Elite L+2 liegt im Spannungsband und ist damit die Begründung für C2.

### 9.3 Dungeonebene mit Rastvarianten (`tools/dungeon_clock.mjs`, Ergebnis `sim/dungeon_clock.json`)

**Aufbau:**
- Ebene wie Mossback L1: 2 Goblins L4/5 → 2 Goblins L4/5 → Elite-Häuptling L7. PC L6, je 80 Läufe.
- Stealth je Raum mit Produktformel (`checkChance`); bei Erfolg Hinterhalt über die Produkt-Eröffnung (Awareness `unaware`).
- **Rastregeln:**
  - A heute: Rast, sobald HP fehlen.
  - B keine Rast im Dungeon.
  - C Unruhe-Uhr: Rast nur unter 45 % HP, +2; misslungener Stealth +1; ab 3 kein Hinterhalt, im Bossraum +1 Goblin.
  - D wie C, dazu skalierte Wahrnehmung.

| Build | Variante | Tod | Rasten/Lauf | Hinterhalte/Lauf | Boss alarmiert | HP am Ende |
|---|---|---:|---:|---:|---:|---:|
| Rogue L6 | A heute | 0 % | 0,30 | 2,65 | 0 % | 97 % |
| Rogue L6 | B keine Rast | 6 % | 0 | 2,61 | 0 % | 87 % |
| Rogue L6 | C Uhr | 19 % | 0,31 | 2,38 | 20 % | 94 % |
| Rogue L6 | D Uhr + Wahrnehmung | 36 % | 0,53 | 1,77 | 36 % | 78 % |
| Warrior L6 | A heute | 0 % | 1,00 | 1,46 | 0 % | 59 % |
| Warrior L6 | B keine Rast | 40 % | 0 | 1,46 | 0 % | 54 % |
| Warrior L6 | C Uhr | 28 % | 0,26 | 1,36 | 26 % | 44 % |
| Warrior L6 | D Uhr + Wahrnehmung | 44 % | 0,39 | 0,89 | 39 % | 26 % |
| Mage L6 | A heute | 54 % | 1,00 | 1,46 | 0 % | 100 % |

**Deutung:**
- Heute ist die Ebene für Rogue und Warrior risikolos (0 % Tod).
- Die Uhr macht die Rast zur seltenen, bewussten Handlung (0,26–0,31 statt bis 1,0) und erzeugt echtes Risiko.
- Die Werte sind zu hoch für eine Standardregel. Die Politik kennt weder Guard, Trank noch Rückzug, und die Verstärkung kommt immer. Erst kalibrieren (z. B. Schwelle 4 und Verstärkung nur bei 4), dann mit klügerer Politik erneut messen.
- **Mage-Werte sind ein Artefakt der Politik** (SHORT-Start, keine Ward oder Blink, Tod gegen Elite auch mit voller Rast) und nicht als Balanceaussage zu lesen.

### 9.4 Stealth-Chancen (Produktfunktion `checkChance`, `src/checks.js`)

| Probe | heute (PER 5) | skaliert 5 × (1 + 0,2 × (L−1)) |
|---|---:|---:|
| AGI 15 gegen Späher L5 (U38 M88) | 75,0 % | 62,5 % |
| AGI 20 gegen Speerträger L5 (U38 M102) | 80,0 % | 69,0 % |
| AGI 22 gegen Häuptling L7 (U38 M112) | 81,5 % | 66,7 % |
| AGI 30 gegen Goblin L5 (U37 M74) | 85,7 % | 76,9 % |
| AGI 65 gegen E-Wache L19 (U37 M264) | 92,9 % | 73,9 % |

### 9.5 Codeprüfungen (statisch)

- Ruhephasen: sichere Unterkunft ohne feindliches Ereignis und ohne Unterbrechung (`src/v4/pulse.js:17, 56–71`). Im Dungeon unterbricht nur das Encounter der Ebene (`:68`).
- Erholung: 10 %/15 %/50 % je Stunde Rast; auf Reisen 0 % HP (`content/rules.json:582` `recovery`).
- Kreaturen haben keine Wahrnehmung, der Standard ist 5 (`src/checks.js:24–28`); `content/monsters.json` enthält kein Feld `detection`.
- Jagdsuche ohne Wurf (`src/v4/commands.js:2070`).
- Threads in der Bühne: `grep threads src/ui` liefert keinen Treffer außer einem Effektnamen; nur `src/hud.js:238–245`.
- Klassenevolution D–S nicht implementiert (`src/v4/class_growth.js:25, 219`).
- Gefahrenfenster draußen nur für F und E (`content/monsters.json:1267` `outdoor`).
- Brettgewichte: hunt 3, clear 2, übrige 1 (`content/rules.json:564`).

---

## Prüfung

Gegenprüfung gegen Code A0 .324 (`c3c9b121`), Content, die Originale unter `gd1/erlebnis/u37c|u38/events.json` und `main-docs`. Eigene Probe: `gd1/verify_erlebnis/mid.mjs` (Kopie von `tools/attrition.mjs`, nur andere Gegnerstufen), Ergebnis `verify_erlebnis/mid.json`.

### Urteile

| ID | Urteil | Begründung und entscheidender Beleg |
|---|---|---|
| ERL-01 | **bestätigt** | Im Dungeon gibt es keine gesperrten Arten. Nur `danger` unterbricht (`src/v4/pulse.js:58–73`), und zwar mit einem Wurf je Rastzug, unabhängig von der Länge (`rules.pulse.base.dungeon` 15 %, Streak höchstens ×1,75). Danger bringt nur einen freien Minion-Slot der Ebene, also keinen zusätzlichen Gegner (`living.js:415–419`). Original U37 i71: `pulse.rolled` p 15, roll 47,21, geschlossen, danach 885 min Rast gebucht. Rast insgesamt 3697 von 5710 min (64,7 %). Einschränkung: Draußen ist ein Lager nicht sicher (siehe Fakt 6). Die Rast kostet Zeit, aber kein Risiko, solange man in die Stadt geht. |
| ERL-02 | **unsicher** (in der Formulierung widerlegt) | Die Ränder sind richtig gemessen, die „fehlende Mitte“ ist aber ein Artefakt der Gegnerwahl der Probe. Gleiches Werkzeug, Gegner 2–4 Stufen unter dem PC: 100 % Siege bei 14–77 % HP-Verlust. Beispiele: Rogue L13 gegen 2 Goblins L9 56 %, gegen L10 77 %, gegen Armored Beast L11 38 %; Warrior L13 23–42 %; Mage L13 0–55 % (`verify_erlebnis/mid.json`). Diese Stufen gibt es in der Welt (Fakt 1). Das echte Problem: Das Band ist schmal (L−2 bis L−4), die Kurve steil, und Brett, Umland und F-Dungeons führen kaum dorthin. Außerdem rüstet `attrition.mjs` den Charakter auf L8/L13 nur mit dem Startkit aus, das überzeichnet die Tödlichkeit gleichstufiger Kämpfe. |
| ERL-03 | **bestätigt**, mit Einschränkung | 19 Anker mit genau einem `attack` (`content/monsters.json anchors`). Auf dem Planner-Pfad greift eine Kreatur an, wenn sie trifft, sonst rückt sie auf (`src/combat.js:1248–1256`). Auswertung U37/U38: 46 PC-Angriffe, 0 Guard, Trank oder Flucht (`u38_encounters.txt`, `u37_encounters.txt` TOTAL). Nicht erfasst: Humanoide NPCs (Modell `character`) haben bis zu 3 Taktiken je Kampf, nämlich Guard bei Schaden, Selbstheilung und Finte gegen hohe DEF (`combat.js:1531, 1545–1600`). „Keine Muster“ gilt nur für Kreaturen. |
| ERL-04 | **bestätigt**, mit Einschränkung | `grep threads src/ui` trifft nur `combat-fx-magic.js` (Kommentar). Die Bühne importiert aus `hud.js` nur `characterRows` und `guildRankOf`, nicht `worldRows` (`src/ui/model/panes.js:27`, `status.js:6`). U37c: 12 Threads, 10 offen. Allerdings: Offene Threads kehren als Anschlusshinweis in die Erzählung zurück (`hint_slot.js:198–215`). Mehrere der 10 sind Jagd- oder Dungeonzeichen, die der Spieler ohnehin bediente (t14 Rattennest, t70 Thorn Runner, t43, t117, t118 Warrens). „0 verfolgt“ überzeichnet die Lage also etwas. |
| ERL-05 | **bestätigt**, teilweise entschärft | Wartezeit gemessen, Zitate vorhanden (U35 REVIEW:69, U36 REVIEW:123, U37 REVIEW:45). Schon umgesetzt: ENT-517 (.312) für Routinekämpfe und U37-12 B2 (.316) für den lokalen Kommentar bei gewöhnlichem Jagdkontakt (`CODEX_GEGENREVIEW_UND_PATCH.md:160`). Reisen zu bekannten Orten laufen weiter über N+X. Im U38-Review (.320) gibt es keine Wartezeitklage (U38-01 bis U38-07). Für den aktuellen Build ist das Erleben also erschlossen, nicht berichtet. |
| ERL-06 | **bestätigt** | `checks.js:24–29`: Kreaturen haben kein Sheet, also gilt `creature_detection` 5 mit Status `proposed`. `bookStealth` übergibt keine Modifikatoren (`checks.js:72–76`; Aufrufe in `world.js:3371` und `commands.js:2864`). `monsters.json` enthält 0 Treffer für `detection`. 65/(65+5) = 92,86 %. Einschränkung: Die Sättigung trifft nur AGI-Builds. Mit AGI 5 liegt die Chance bei 50 %. Humanoide mit Sheet nutzen ihre echte PER. |
| ERL-07 | **widerlegt** | U38 (.320, jüngster vollständiger Lauf) nahm 5/5 an, darunter interrupt (als erstes), supply und capture. Alle drei wurden abgeschlossen (`u38/events.json` quest.status i9–i51). U37 nahm zusätzlich reclaim und interrupt an. Außerdem sind capture, guard, drive und reclaim `fight = true` und werden nach Tierstufe als `standard` bezahlt, capture mit Scope 0,7 (`quests/families/field.js:77–80, 105–107`). Sie sind also nicht „kampffrei und billiger“. Was übrig bleibt: recover (`minor`, Scope 0,2–0,3, `core.js:323, 332`) ist schwach bezahlt und wurde in U37 0/4 angenommen. |
| ERL-08 | **unsicher** | Der Stat-Dump ist bestätigt: 5 Punkte je Stufe, linear, keine Schwellen (`rules.progression`). `class_growth.js:44` gewichtet investierte Punkte nur mit ×0,08. Die Belege für „unsichtbar“ sind aber behoben: U37-13 zeigt benannte Angebote im Level-up-Fenster (A0 `9e433fbf6`, `CODEX_GEGENREVIEW_UND_PATCH.md:97, 161`). U38-07 brachte Bogenwachstum in .321 (`CLAUDE_U38_UMSETZUNG_321.md:29`). Seitdem nicht persönlich getestet. |
| ERL-09 | **unsicher** (früh widerlegt, spät bestätigt) | Früh in F treibt Gold Entscheidungen: U38 gab alle 168 g für den Bogen aus (§1.1, i55), U37 930 g für den E-Dolch (i241). Der Überschuss ab spätem F/E ist durch die Wirtschaftssimulation belegt: Endkasse ≈ 3400 G, „am Ende des zweiten Rangs wieder zu wenig zu kaufen“ (`gd1/wirtschaft.md:165–166`). U36 mit 759 g ist ein Einzelfall. |
| ERL-10 | **widerlegt** (für .324) | Beide Blockaden sind behoben. U37-31: Bounty nach Umgehung erreichbar, Gegenprobe gewonnen (`CODEX_GEGENREVIEW_UND_PATCH.md:131, 179`). U39-01: Schalterperson in .324 (`03_AKTUELLER_PROJEKTSTAND.md:9`, Commit `c3c9b121`). Beides waren technische Defekte, kein Spieldesign. Als Erlebnis der Vergangenheit stimmt die Beobachtung, als offener Designpunkt nicht. |

### Was die Linse übersehen oder falsch dargestellt hat

1. **Die Welt hat eine Stufenleiter. „Wildnis L1–3“ gilt nur fürs Umland.**
   - Regionale Populationen (`src/v4/habitats.js:149` `spans`): L1–3 18, L4–7 30, L8–11 30, L12–14 23, E L15–25 26. Dazu kommen draußen die F-Fenster remote, deep und perilous L4–14 (`monsters.json outdoor`).
   - F-Dungeons sind dagegen niedrig gedeckelt: `role_spans` minion 0–0,3, boss 0,35–0,6 des Bandes (`rules.json:745`), also Boss etwa ≤ L9.
   - Tiefere Ebenen tragen eigene Ränge (`living.js:202–209`): Mossback L2 ist E.
2. **Mittleres Band gemessen** (siehe ERL-02): Gegner L−2 bis L−4 kosten 14–77 % HP bei 100 % Siegen. Eine „Mitte“ existiert mechanisch. Sie ist schmal und wird schlecht erreicht.
3. **„Stärkere Beute suchen“ gibt es seit .289.**
   - Eine Suche mit STRONGER-Wörtern zielt auf die stärkste Population des Gebiets (`pulse.js:436–441`, `domain.js:871–877`).
   - `quarry.js:147–155`: Die Variante `strong` (+20 % HP/ATK) kommt zu 10 %, bei gezielter Suche zu 35 %, und die Stufe ist das bessere von zwei Fenster-Würfen (`monsters.json variation`).
   - C2 (Revierherren) und U37-21 sollten darauf aufbauen. Eine HUD-Taste dafür fehlt.
4. **Threads sind nicht tot.** Sie gehen als Anschlusshinweis zurück in die Erzählung (`hint_slot.js:198–215`) und bewerten die Frische von Reisezielen (`travel_options.js:53–57`). Zeichen der Beute zählen als Jagdfortschritt (`quarry.js reportedQuarry`). Es fehlt nur die Bühne.
5. **Humanoide Gegner haben Taktik:** bis zu 3 je Kampf, nämlich Guard, Heilung und Finte (`combat.js:1531, 1545–1600`). Dazu kommen gemischte Dungeon-Roster mit „(ranged)“ und „(behind)“ (`living.js:424–431`) und der Fernkämpfer `goblin_shaman`. Der Signaturzug (C5) muss nur Kreaturen nachrüsten.
6. **Rast draußen ist riskant.**
   - Die additive PULSE-Chance erreicht bis 40 % (wild 12, Nacht +5, Streak bis +10; `rules.pulse.additive`). Bei Lager ohne und mit Schutz unterbrechen danger, obstacle und strange (`pulse.js:67–73`). Es gibt einen Wachwurf (`pulse.js:267–281`).
   - Sicher ist nur „any room of a settlement“.
   - Volle Heilung dauert bei 10 %/h bis zu 10 h (`rules.json:582`).
   - Der Tod in U36 folgte gerade auf eine verkürzte Rast (66/180 HP, U36 REVIEW:163).
   - Die Rast hat also Zeitkosten. Es fehlt nur ein Grund, Zeit zu sparen.
7. **Fristen gibt es nur bei Feldaufträgen mit Fenster.** Das sind interrupt, rescue, guard und drive (`field.js:93–122`, Anzeige in `guild.js:622–623`). Hunt, head und clear haben keine Frist. Jeder neue Tag erneuert das Brett (`guild.js:1078–1085`). „Rast until dawn abusen“ ist deshalb auch Brett-Farming und nicht nur Heilung. Eine Unruhe-Uhr (C3) muss das berücksichtigen.
8. **Interne Ungenauigkeiten:**
   - §2.4 nennt 6/14 (U38) und 9/32 (U37) Wiederholungen, die eigene Werkzeugausgabe sagt `sameSkillAsPrev` 5 und 6 (`u38_encounters.txt`, `u37_encounters.txt` TOTAL).
   - In §9.2 heißen L4-Minions und L2-Wölfe „reale“ Gegner für L13, obwohl die Welt für L13 L8–14 bereithält.
   - In §1.6 und §3.4 gelten guard, drive und capture als „kampffrei“, obwohl `field.js` sie als `fight = true` führt.
