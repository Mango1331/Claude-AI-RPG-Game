# Avereth – Umsetzungsbericht Mechanik-Verknüpfung (.316 → .317)

**Stand:** 19.12.2026 · **Build 4.3.0-c.6.6.317** · A0 `experiment/211-openrouter-helper-single-runner` = [`389631ee`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/389631eef1a153f6bffa7a64bfac5aae1dbf1a50/avereth-engine) (Restkorrekturen nach [GPT-Gegenreview](06_GPT_UMSETZUNG_GEGENREVIEW.md) und Pfeilpreis, §11; Abnahmestand `dbcd2d11`) · Ausgangsstand [`2449bca0`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2449bca04f95fa7edb65c8144cbcb2e3bf3017f8/avereth-engine) (.316)

Auftrag: [04_CLAUDE_UMSETZUNGSAUFTRAG.md](04_CLAUDE_UMSETZUNGSAUFTRAG.md).

Geprüfte Reviews:
- [01 Claude-Audit](01_CLAUDE_AUDIT.md) (MV-01–19)
- [03 GPT-Audit](03_GPT_EIGENSTAENDIGER_AUDIT.md) (GV-01–12)
- [U37-Gegenreview und Patch .316](../../testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md)
- [GPT-Gegenreview des Patches](../../testrun_10b/user-20261218-221805-315/GPT_CODEX_PATCH_GEGENREVIEW.md) (CP316-01/02)

## 1. Ergebnis in Kürze

- **Alle 33 Einträge** (19 MV, 12 GV, 2 CP) wurden am .316-Code nachvollzogen. Davon sind **32 umgesetzt** und **1 teilweise** (MV-15/GV-11 ohne Abwesenheitsaussage). MV-16 ist seit dem Pfeilpreis (§11) vollständig. Den Rest begründet §7. Bis zum Spieltest gilt kein Eintrag als natürlich bewährt.
- **Fünf gesicherte Teilpakete** liegen auf A0, jedes einzeln gepusht und am Remote geprüft:
  - P1 `d8bf78b2`
  - P2 `7c752fc3`
  - P3 `ef2c03ae`
  - P4 `d8be3141` + `f51aff25`
  - Build `8cd45930`
  - zwei kleine Nachträge: `07d8c210` (#help) und `dbcd2d11` (Chattext der Teilabrechnung)
- **Abnahme auf dem Schluss-SHA `dbcd2d11`:**
  - `test:release`: **1145/1145** in 168 Dateien, 93 s, sauberer Baum.
  - `smoke:st:isolated`: **OK, campaign_current 80/80**, 0 Seitenfehler.
  - Kein Modellvertrag geändert: Planner, Erzählerkarte, Extractor und Deltas sind unverändert, die Vertragstests sind grün. Daher entfällt die Kampagnendemo.
- **Umfang:** 55 Dateien, +1655/−158 Zeilen (Produktcode 45 Dateien, +678/−153). `git diff --check` ist sauber. Es gibt keine neue Questfamilie, keine C/D-Ränge, keine neue F/E-Balance, keinen bezahlten Modellaufruf und keinen neuen Naturtest.

## 2. Restmatrix mit U37-Abgleich

Legende:
- **.316:** **B** = am Code bestätigt, **T** = durch U37/.316 teilweise gelöst.
- **.317:** **U** = umgesetzt, **T** = teilweise (Rest in §7).
- **Test:** die neue Testdatei aus §5. Bestehende U37-Schutzfälle laufen unverändert mit.

| ID | Befund | .316 / U37 | .317 | Umsetzung | Test |
|---|---|---|---|---|---|
| MV-01 | Unterorte ohne Atlasadresse kosten pauschal 60 min | B | U | `routes.js`: nächster kartierter Vorfahre plus ein lokaler Abschnitt. Atlas, Composer, Buchung und PULSE rechnen gleich. | world |
| MV-04 | Ziel nicht aufgebbar | B | U | `#goal`, `#goal drop <id>` und Knopf „Give up goal“. Weg und Halt bleiben. | world |
| MV-05 | laufende Passage im Atlas unsichtbar | B | U | Atlas zeigt laufende Passage und Ziel aus `scene.passage`. | world |
| MV-12 | Szenenschritt nie leise | B | U | Stealth-Schalter für den Schritt außerhalb des Kampfes (bestehendes `moveStep`). | world |
| MV-13 | gefährlicher Dungeon-Rückweg gesperrt | B | U | Weg wählbar, Halt im ersten Raum mit zurückgelassenen Gegnern, nie hindurch (E4). Grund englisch. | world |
| MV-15 + GV-11 | gesehene Gruppen fehlen in HUD/Atlas | T (U37 C1: Berichte, Tote) | **T** | Feldnotiz aus selbst gesehenen Gruppen mit Größe und Tag; Level erst nach Kampf. **Keine** Abwesenheitsaussage. | world |
| MV-17 + GV-12 | keine Ankunfts-/Rastvorschau; Kurzrast „voll“ | B | U | Ankunftszeit und Tagesabschnitt, Rastvorschau, `#rest until noon/evening/night`. „Zu kurz“ ist getrennt von „voll“. | world |
| GV-04 | Lernanteil macht gemischte Reise PULSE-frei | B | U | `learning` nur, wenn alle Schritte reine Lern-/Verwaltungsschritte sind. | world |
| GV-05 | freies Sammeln erntet fremde Ader | B | U | nur die benannte oder einzige Ader. | world |
| MV-08 | zuerst gewählte Nebenaktion geht verloren | T (U37 B4) | U | jede Nebenaktion bleibt neben der Hauptaktion, in der Reihenfolge der Wahl. Reine Nebenaktion sagt „ends your turn“. | composer |
| MV-09 | Waffenbindung nur bei NPC/Tresen | B | U | ein Prädikat `weaponNeed` für PC, NPC, Tresen und Atelier: Schuss braucht Bogen und Pfeil, Nahkampftechnik keinen Bogen. Klassenangriffe frei (E1). | combat |
| MV-10 | Verfolgung als normaler Schritt | B | U | `chaseOdds` als Vorschau ohne Wurf; Flucht und Verfolgung in der Zeitleiste. | combat |
| MV-11 | kein Loot nach Verhandlung | B | U | `lootEvents` auch nach verhandeltem Ende, nur von Getöteten, einmal (E2). | combat |
| MV-14 | Upgrade unbemerkt, Atelier nur ATK/MATK | T (U37 B3/B5) | U | Sortierung nach DEF/MDEF, „Better than worn“ im Atelier und Inventar. Nie automatisch angelegt. | combat |
| MV-19 | Sammelposten | T | U | wirkungsloses „Näher“ verborgen, wenn alle ENGAGED; deutsche Reste englisch; Kapitulierte markiert (E6); `#help` nennt die neuen Systemantworten. | combat, composer, growth |
| GV-09 | Szenensprint ohne Rüstungs-STA | B | U | dieselbe STA wie im Kampfsprint (G5). Gehen und Schleichen unverändert. | combat |
| CP316-01 | Sprint-Verfolgung umgeht Rüstungs-STA | B | U | Verfolgung per Sprint bucht dieselbe STA einmal, ohne STA verweigert. | combat |
| MV-07 | Wachstumsannahme würfelt PULSE, „Later“ kostet einen Zug | B | U | reine Wachstumsantwort ohne PULSE, Zeit und RNG (Grund `growth`); `#class choose/later`, `#skills accept/decline`. Mit Weltschritt bleibt PULSE (E3/G4). | growth |
| GV-01 | Bogenpraxis zählt nicht für Precision | B | U | eigene Bogen-/Präzisionsangriffe in gewonnenen Kämpfen einmal je Kampf, nie neben einer Precision-Technik (G1). | growth |
| GV-02 | Mobility = schwächere Defense | B | U | STA-Ersparnis für Mobility-Techniken plus max. STA, DEF erst bei Rare. Gleiche Primitive und gleiches Budget (G2). | growth |
| GV-03 | aufgeschobenes Angebot friert ein | B | U | `#class renew` bzw. „New options…“ nur bei Stil +3, neuer Technik oder Attributen +3, die auf eine fehlende Richtung zeigen. Kein Reroll, nie nach der Wahl (G3). | growth |
| GV-08 | kein Grund für ausbleibende PP | B | U | `ppMissed` aus den echten Gates, in Text und Belohnungskarte. | growth |
| GV-10 | Lernquellen/Steine ohne Grund | B | U | Stein und Handbuch nennen, was sie lehren und warum es jetzt nicht geht. | growth |
| MV-02 | Feldarbeit nur im Auftragsblatt | B | U | dieselben Optionen am Pin und im Hub; bei offenem Auftragsbuch nur dort, einmal. | trade_quests |
| MV-03 | Teilabrechnung nur per Chat | B | U | Feld `partial` an `quest.turn_in`, Knopf mit Vorschau in Blatt und Hub, eigener Chattext. | trade_quests |
| MV-06 | Questziel zweimal hergeleitet | B | U | `src/v4/quest_target.js` als eine Lesart. Tags „Quest“ für alle Familien und „Turn-in“ für die Abgabehalle. | trade_quests |
| MV-16 | Proviant/Pfeile nie im Regal | B | U | Reiseproviant im Regal des Gemischtwarenhändlers zum Richtpreis (3 Stück, 3 Gold). Pfeile beim Waffenschmied und Pfeilmacher als eigenes Los (10 Stück, 10 Gold) seit dem Nutzerentscheid vom 19.12.2026 (§11). | trade_quests |
| MV-18 | Rückfrageoptionen nur Text | B | U | Optionen als Entwurfsknöpfe: füllen das Eingabefeld, senden nie, nur an der neuesten Nachricht. | trade_quests |
| GV-06 | gesammelte Ressource ohne Käufer | B | U | Ader trägt `material: crystal`; Arkan- und Beutehandel kaufen zum Materialsatz. | trade_quests |
| GV-07 | gebundene Lernquelle ohne Hinweis | B | U | Hinweis „needed for learning …“ in Inventar, Gebot und Tresen; Bestätigung beim Ablegen der letzten Quelle. | trade_quests |
| CP316-02 | Ladenzeiten älterer Händler | B | U | `shopClosed` liest das Gewerbe über `tradeOf`. Privatleute, Gilde und Gasthaus behalten ihre Bedingungen. | trade_quests |

**U37-Abgleich.** U37 hatte MV-08, MV-14, MV-15 und MV-19 teilweise gelöst. Diese Teile blieben erhalten und wurden nur erweitert. Die U37-Schutzfälle wurden in jedem Paket mitgeprüft und sind grün:
- Feldarbeit/Attempt-Parität
- Hold
- Reihenfolgen des Waffenwechsels
- Bounty-Abschnitte
- Ladenzeiten typisierter Händler (`stage_routes` U37)
- Gebietsreise
- Rüstungs-Sprintkosten

## 3. Änderungen je Paket

**Paket 1 · Reise, Welt, Stealth, Atlas** (`d8bf78b2`)
- Wegpreis über den kartierten Vorfahren.
- Atlas mit laufender Passage.
- `#goal drop`.
- Ankunfts- und Rastvorschau.
- leiser Szenenschritt.
- Dungeon-Rückweg bis zum Gefahrenraum.
- Feldnotizen.
- PULSE bei gemischter Lernreise.
- Sammeln nur der benannten Ader.

**Paket 2 · Kampf und Ausrüstung** (`7c752fc3`)
- `weaponNeed` als gemeinsames Prädikat.
- gleiche Sprint-STA für Kampf, Verfolgung und Szene.
- Fluchtvorschau.
- Beute nach Verhandlung.
- verallgemeinerte Nebenaktion.
- Kapitulierte nie Standardziel.
- Atelier-Sortierung und Upgrade-Hinweis.
- englische Zeitleiste.

**Paket 3 · Charakter und Lernen** (`ef2c03ae`)
- Wachstumsantwort ohne PULSE (`growthAnswer`, `#class later/renew`).
- Bogenpraxis als Precision.
- Mobility als agile Wirkung.
- `classRenewal`.
- `ppMissed`.
- Lernquellen mit Grund.

**Paket 4 · Aufträge, Handel, Bedienung** (`d8be3141`, `f51aff25`, `dbcd2d11`)
- `shopClosed` über `tradeOf`.
- Proviant im Regal.
- Kristallmaterial.
- `learningNeed`.
- Feldarbeit an Pin und Hub.
- Teilabrechnung als Knopf.
- `questTarget` mit Reise-Tags.
- Entwurfsknöpfe für Rückfragen.

**Build** (`8cd45930`): Version .317 und README.

**Nachträge:**
- `07d8c210`: `#help` nennt die neuen Systemantworten.
- `dbcd2d11`: die Teilabrechnung hat einen eigenen Chattext.

Hinweis zu `f51aff25`: Der erste P4-Commit enthielt die zwei neuen Dateien `src/v4/quest_target.js` und `tests/v4/mv317_trade_quests.test.js` nicht (nicht verfolgt bei `commit -a`). Sie wurden unmittelbar nachgetragen. Bei P1–P3 sind alle neuen Dateien enthalten, geprüft per `git ls-files`.

## 4. Gegenbelege und bewusste Grenzen

- **Geänderte Testerwartung (P2).** `tests/ui/stage_combat_motion.test.js:66` erwartet `· dead` statt `· tot`. Das folgt aus MV-19 (englische UI) und ist keine abgeschwächte Prüfung. Sonst wurde keine bestehende Zusicherung geändert.
- **Zwei Kollisionen mit bestehenden Tests, im Produkt aufgelöst:**
  - `stage_guild` verlangt die Begleitoption genau einmal. Der Pin zeigt Feldarbeit deshalb nicht, solange das Auftragsbuch offen ist.
  - `stage_trade_routine` zählt Angebote je Händler. Der Proviant steht deshalb im bestehenden Regallos statt in einem eigenen.
- **MV-09 enger als zuerst entworfen.** Ein erster Entwurf mit allen Waffenfamilien brach `p03_geometry` (REST-03A). Gebunden sind nur Munition→Bogen und Bogen→Nahkampftechnik. Klassenangriffe und `weapon_attack` bleiben frei (E1/G1).
- **E6 im Gruppenkampf.** Im Einzelkampf ist ein Kapitulierter markiert und bewusst angreifbar. Im gemeinsamen Kampf blendet `canFight` Kapitulierte weiter aus. Das ist unverändert und eine offene Entscheidung.
- **MV-16 Wirtschaft.** Der Rückkauf von Proviant liegt wegen der bestehenden 1-Gold-Untergrenze bei genau dem Kaufpreis. Das bringt keinen Gewinn, aber auch keinen Verlust.
- **GV-06 Käuferwechsel.** Mit Material kaufen Arkan- und Beutehändler gesammelte Kristalle zu 75 %. Der Gemischtwarenhändler kauft sie nicht mehr (bisher 50 %). Die Gildenkasse kauft Material weiter.
- **MV-15.** Eine Aussage „hier leben keine X“ wurde bewusst nicht gebaut (GPT-Hinweis: keine Abwesenheitsschlüsse). Die Feldnotiz nennt nur Gesehenes.
- **MV-07.** Annahme per Freitext bleibt möglich und würfelt als reine Wachstumsantwort ebenfalls keinen PULSE. Mit einem Weltschritt in derselben Nachricht bleibt PULSE.

## 5. Tests

Neue Dateien, je einmal in `tests/suite.json` registriert (`test_profiles` 6/6):

| Datei | Thema | Fälle |
|---|---|---|
| `tests/v4/mv317_world.test.js` | welt | 9 |
| `tests/v4/mv317_combat.test.js` | kampf | 7 |
| `tests/ui/mv317_composer.test.js` | kampf (Browser) | 2 |
| `tests/v4/mv317_growth.test.js` | regeln | 7 |
| `tests/v4/mv317_trade_quests.test.js` | quests | 9 |

| Lauf | Stand | Ergebnis | Dauer |
|---|---|---|---|
| Ausgang `test:quick` | `2449bca0` | 233/233, 22 Dateien | 8 s |
| P1: welt quests spielerhoheit save | `d8bf78b2` | 405/405, 53 Dateien | 30 s |
| P2: kampf regeln handel buehne save | `7c752fc3` | 725/725, 112 Dateien | 80 s |
| P2: welt quests spielerhoheit vertraege | `7c752fc3` | 353/353, 46 Dateien | 32 s |
| P3: regeln spielerhoheit buehne kampf save | `ef2c03ae` | 636/636, 94 Dateien | 69 s |
| P3: welt quests handel vertraege | `ef2c03ae` | 448/448, 65 Dateien | 33 s |
| P4: quests handel buehne save vertraege | `d8be3141` | 620/620, 93 Dateien | 65 s |
| P4: welt spielerhoheit regeln kampf | `d8be3141` | 473/473, 67 Dateien | 23 s |
| **`test:release --json`** | **`dbcd2d11`** | **1145/1145, 168 Dateien, 0 bekannt, 0 veraltet** | **93 s** |
| **`smoke:st:isolated`** | **`dbcd2d11`** | **OK, campaign_current 80/80, 0 Seitenfehler** | **161 s Lauf, 187 s gesamt** |

## 6. Build und Paket

- **Version.** 4.3.0-c.6.6.317 steht in `package.json`, `manifest.json`, `src/util.js` (ENGINE_VERSION) und README. Das README hat einen .317-Eintrag und einen Installationshinweis „Von .316 auf .317“.
- **Isolierter ST-Smoke.** SillyTavern 1.19.1 (82b64a4), Node 22.23.5, Chromium 158, frische markierte Sandbox mit Mock-Provider. Status der Erweiterung: „Avereth Engine 4.3.0-c.6.6.317 … integrity: OK … narrator contract: current“. Nicht geprüft: natürliches Modellverhalten und persönliche Profile.
- **Paket.** `Avereth-Engine-317.zip` wird mit `git archive --format=zip -o Avereth-Engine-317.zip dbcd2d11 avereth-engine` erzeugt:
  - SHA-256 `87b5d571ec6c38f89d53c0fadf8c48f187e3c2af8a9c58caec8c81edd3c18837`
  - 106.521.480 Byte; zwei Läufe ergaben dieselbe Summe (git 2.43.0, Zeitstempel aus dem Commit).
  - Inhalt: genau die 1.145 verfolgten Dateien des Ordners `avereth-engine`, entpackt byteweise gleich zum Checkout. Das sind 6 mehr als .316: `quest_target.js` und 5 Testdateien.
  - Grenzen: kein `node_modules`, keine Sandbox, keine Testläufe, keine persönlichen Daten.
  - Zusammensetzung (unkomprimiert): `src` 99,8 MB, überwiegend Bühnenmedien; `tests` 8,0 MB; `tools` 2,3 MB; `content` 0,5 MB. Der Archivweg ist derselbe wie bei .316 (Ordner `avereth-engine` aus dem A0-Commit).
  - Das ZIP liegt nicht im Repository, weil es die GitHub-Grenze von 100 MB überschreitet. Mit dem Befehl oben ist es aus dem Commit reproduzierbar.
- Keine persönliche Installation, keine automatische Freigabe.
- **Nach den Restkorrekturen und dem Pfeilpreis (§11)** gilt für den Nutzertest `git archive --format=zip -o Avereth-Engine-317.zip 389631ee avereth-engine`: SHA-256 `91b0215fc523db0e86ed7293bc862b69e6977f6499f0f5818f80b24fc052aa66`, 106.524.555 Byte, 1.145 Dateien, byteweise gleich zum Checkout. Die Summe oben gilt nur für `dbcd2d11`, die Zwischensumme `ed837726…dffed4` nur für `3dc5ff5c`.

## 7. Offene Entscheidungen und nicht erfüllte Punkte

1. ~~**Pfeile im Regal (MV-16, E5).**~~ **Entschieden am 19.12.2026:** 1 Gold je Standard Arrow (§11).
2. **Kapitulierte im Gruppenkampf (E6).** Im Einzelkampf bewusst angreifbar, im Gruppenkampf über das HUD weiterhin nicht wählbar. **Entscheidung:** gleiche Regel auch im Gruppenkampf?
3. **Abwesenheitsaussage (MV-15/GV-11).** Nicht gebaut. **Entscheidung:** dabei bleiben (empfohlen) oder eine belegte Form definieren.
4. **Schwellen der Neuauswahl (GV-03).** Stil +3, eine neue Technik oder Attribute +3, jeweils mit neuer Richtung. Kalibrierung im Spieltest.
5. **Mobility-Wirkung (GV-02).** Budgetneutral gebaut; DEF erst bei Rare. Spielgefühl im Test prüfen.
6. **Kristallankauf (GV-06).** Der Wechsel vom Gemischtwarenhändler (50 %) zu Arkan- und Beutehandel (75 %) ist zu bestätigen.
7. **Proviant-Rückkauf (MV-16).** Neutral wegen der 1-Gold-Untergrenze. Soll der Rückkauf unter dem Kaufpreis liegen müssen?

## 8. Nutzertestempfehlung

Neuer Chat auf .317, Start wie .316. Je Spur:
- **Reise:** ein Unterort einer bereisten Landschaft als Ziel (Wegzeit plausibel?); `#goal drop`; Rast mit Vorschau bis „evening“; leiser Schritt in einer Szene.
- **Dungeon:** Rückweg durch einen Raum mit zurückgelassenen Gegnern (Halt dort); allgemeines Sammeln an einer Kristallader; Kristalle beim Arkanhändler verkaufen.
- **Kampf mit Bogen:**
  - Nahkampftechnik mit Bogen wird verweigert.
  - Waffe ziehen, dann Angriff, in beiden Reihenfolgen.
  - Sprintflucht in mittlerer Rüstung (STA-Abzug, Fluchtchance).
  - Verhandeltes Ende nach einem Kill (Beute nur vom Getöteten).
- **Wachstum:**
  - Ein Klassenangebot mit „Later“ und `#class choose` beantworten: keine Zeit, keine Begegnung.
  - Nach einigen Bogenkämpfen die Precision-Tendenz prüfen.
  - „New options…“ erst nach neuer Praxis.
  - PP-Hinweis nach einem zu leichten Kampf.
- **Aufträge:** Kopfgeld- oder Bergungsauftrag in der Reiseliste („Quest“), „Turn-in“ nach Erfüllung, Teilabrechnung per Knopf, Feldarbeit über den Pin.
- **Handel:** nachts an einem öffentlichen Laden (geschlossen); Proviant beim Gemischtwarenhändler; ein Handbuch eines offenen Lernziels verkaufen wollen (Warnung).

## 9. Register

Zwölf Einträge erhielten einen `.317 ·`-Besitzstand und einen Beleg auf diesen Bericht:
- Welt: WELT-08, WELT-09, WELT-33
- UI: UI-07, UI-08
- Kampf: KAMPF-01, KAMPF-02, KAMPF-07
- Progression: PROG-04
- Quests: QUEST-08, QUEST-13
- Handel: HANDEL-01

Kein Status wurde hochgestuft, weil die natürliche Bewährung aussteht. `register.py --schreiben` lief fehlerfrei; die Historienprüfung wurde wegen des flachen Klons mit `--ohne-git` übersprungen.

## 10. Nächster Schritt

Unabhängiger GPT-Diffreview `2449bca0..dbcd2d11` vor jeder ausdrücklichen Freigabe, wie im Auftrag vorgesehen.

## 11. Restkorrekturen nach dem GPT-Gegenreview (`3dc5ff5c`, Pfeilpreis `389631ee`)

Der [GPT-Gegenreview](06_GPT_UMSETZUNG_GEGENREVIEW.md) fand vier kleine Restlücken. Alle vier sind am Code bestätigt und behoben. Die Version bleibt .317, nur der Schluss-SHA und die ZIP-Summe ändern sich.

| ID | Befund | Korrektur | Test |
|---|---|---|---|
| CP317-01 | Suche plus (auch ungültiger) Lernschritt unterdrückte PULSE | Jede Weltaktivität neben dem Lernen (Suche, Sammeln, Arbeit, Handwerk, Besorgung, Pause, Reise) hebt den Grund `learning` auf. Reines Lernen bleibt still. | `mv317_world`: echter Zug Suche / Suche+Lernen / Lernen, gleicher Wurf in den ersten beiden |
| CP317-02 | „ore“, „sap“ ernteten die Kristallader | Ganze Wörter statt Teilstrings; kurze Materialwörter (ore, sap, gem, oil, fur …) benennen ein eigenes Ding. Kurze Füllwörter (he, his, the) bleiben bedeutungslos. | `mv317_world` GV-05 erweitert (4 Negativ-, 5 Positivfälle) |
| CP317-03 | Alt-/Atlas-Händler nur über Tresen mit Ladenzeit | Inhaltskatalog auf allen Angebotspfaden mit Content: gespeicherte Angebote, Entwurf, Warenkorb, Buchung, Anzeige, Erzählerkontext, Bühne. Ohne Content bleibt die bisherige Rollenlesart. | `mv317_trade_quests`: „The Dry Scale“ nachts geschlossen, tags offen |
| CP317-04 | Bühnenwarenkorb ohne Lernquellenwarnung | Der Warenkorb zeigt „Needed for learning …“ bei jedem Verkauf eines gebundenen Handbuchs. Bei der letzten Quelle fragt er einmal nach („Confirm sale“). Eine gleiche Kopie im Besitz löst nur die Warnung aus. Keine Sperre. | `stage_guild`: Browserfall mit und ohne Kopie |

Tests nach Nutzervorgabe nur gezielt, keine Vollsuite:
- 150/150 in 21 s: alle `mv317`-Dateien, der Prüfbefehl des Reviews (ap08, gpt300, ap11, contracts), `r281_learning`, `pulse_ii`, `trade_hud_207`, `stage_trade_routine`, `stage_guild`, `stage_routes`, `stage_visibility`.
- 98/98: Anzeige-, Katalog- und Handelspfade.
- `git diff --check` sauber.

**Pfeilpreis (`389631ee`).** Der Nutzer hat am 19.12.2026 den Vorschlag des Reviews freigegeben: 1 Gold je Standard Arrow.
- `content/prices.json` hat jetzt die Zeile `standard_arrow` (12 statt 11 Tabellenzeilen).
- Waffenschmied und Pfeilmacher zeigen das Los „Standard Arrow ×10 = 10 Gold“ neben ihren Stücken. Der allgemeine Handel führt weiter nur Rationen.
- Proben: Kauf bucht −10 Gold und 10 Pfeile, die als Bogenmunition zählen. Der Rückverkauf bringt keinen Gewinn (10 Gold wegen der 1-Gold-Untergrenze).
- Tests angepasst: MV-16 (Los, Kauf, Munition, Rückverkauf), Tabellenzählung, drei Counter-II-Fälle, die alle Angebote des Schmieds als Ausrüstung lasen.
- Gezielt grün: 296/296 Handels-, Munitions- und Ausrüstungstests in 38 Dateien, die Themen `handel` und `vertraege` (171/171) und 59/59 Bühnenfälle mit Läden.

Die übrigen Entscheidungen aus §7 bleiben für den Spieltest offen.
