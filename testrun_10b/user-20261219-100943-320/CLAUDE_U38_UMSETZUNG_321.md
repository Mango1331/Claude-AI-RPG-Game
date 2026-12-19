# U38 – Claude-Umsetzung .321: Startstile, Waffenbindung, Köcher-Slot, Wachsamkeit, Selbstpraxis, Stadtmengen

**19.12.2026 · Build `4.3.0-c.6.6.321` auf A0 `experiment/211-openrouter-helper-single-runner`** · Auftrag: [AUFTRAG_CLAUDE_U38_PATCH.md](AUFTRAG_CLAUDE_U38_PATCH.md) (aktualisierte Fassung mit Codex-Arbeitsteilung) · Grundlage: [U38-Review](REVIEW.md), [Originale](originale/README.md), [GPT-Gegenreview der Codex-Startstile](GPT_CODEX_STARTSTILE_GEGENREVIEW.md).

Kandidat: Release-Abnahme auf [`b335ad40`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b335ad40a517af1ccacdb9adcbe837a2c6a476a7). Danach kam nur noch der ST-Smoke-Haken [`76e88463`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/76e8846327036e0fe2ad6332daa7114797ba2dd0) in `tools/st_live` dazu, kein Produktcode. Keine Nutzer- oder Beta-Freigabe, keine persönliche Installation, kein bezahlter Modellaufruf.

## 1. Kurzfazit

- **Startstile:** Ein Rogue kann ab der Erstellung als Bogenschütze spielen: Kurzbogen, leichte Rüstung, getragener Köcher mit 20 Pfeilen und zwei vorhandene Bogentechniken.
  - Die Startstile sind Daten. Sechs Stile laufen ohne Änderung an Logik, Oberfläche oder Engine (Fixture, auch im Browser).
- **Waffenbindung und Wachstum:** Techniken folgen ihrer Waffe nach Daten und Mechanik, auch nach einer Entwicklung. Bogentechniken wachsen; der einfache Bogenschuss bricht in harten Kämpfen zu einem eigenen Schuss durch, ohne PP-Farm.
- **Köcher:** Der Köcher ist ein echter Platz der Anprobe. Die Köcher-Knöpfe sind lesbar. Das Kampfende sagt „X von N“. Beim Weggehen erscheint ein kurzer Verlusthinweis.
  - Dieser Hinweis fehlte im gewöhnlichen Fall; erst die Browser-Gegenprobe hat das gezeigt, behoben in `7cee28b7`.
- **Wachsamkeit:** Der erste wahrnehmbare Angriff weckt nahe Feinde desselben Orts, ohne Gruppen-ID.
- **Selbstpraxis:** Läuft wie eine Rast, mit PULSE und PP nur für die geübte Zeit.
- **Handel:** Große Städte führen Stadtmengen. Beschaffungsaufträge sind klar beschriftet. Bündelpreise werden richtig gelesen.
- **Abnahme:** Release 1.209/1.209 (179 Dateien), isolierte ST-Kampagne 81/81. Echte Desktop-Browser-Gegenprobe in Normal- und Teilfenster: §7.3.

## 2. Disposition aller U38-Punkte

| Punkt | Status | Umsetzung (A0) | Beleg |
|---|---|---|---|
| **U38-01** Startausrichtung über Kit und Startskills | **erledigt** (technisch), Rogue Dolch/Bogen spielbar; Warrior/Mage behalten ihr Kit; finale Stile → Codex | `campaign_start.json` `rulesets.2.starter_styles`; `src/content.js` `startStyles`/`styleOf`/`styleErrors` als einzige Lesestelle für Engine, Intent, Panel, Erzählerkontext und Bühne; `src/creation.js` `styleFor`/`kitGrant` (Kit einmalig, Stil in `creation.completed`); Bühne Schritt 2 mit Stilkarten, Startausrüstung, Pool | `u38_start_styles` (5), Browser §7.3 |
| **U38-02** Köcher im Atelier nicht ausrüstbar, Knöpfe zu klein | **erledigt** | `OUTFIT_SLOTS` (fünfter Platz `quiver`) für Vorschau, Prüfung und Änderungszahl; Anprobe mit Kapazität und Wirkung „Pfeile griffbereit 5/5 → 8/20“; Köcherbox „Getragen/Im Gepäck“, Textknöpfe ≥ 30 px mit Umbruch, gesperrt mit Grund | `u38_quiver_ui` (4), `u38_stage_browser` (2), Browser §7.3 |
| **U38-03** Kampfende und weitere Gegner | **erledigt** | `group_combat.js groupJoiners`: bei eigenem Angriff stoßen feindliche taktische Anwesende desselben Orts dazu (Ahnungslose nur im selben Knoten und bis MEDIUM; verborgene Ahnungslose erst nach der Eröffnung); `#quiver recover` verweigert bei anwesenden Feinden (dieselbe Regel `tacticalHere` wie die Knöpfe) | `u38_awareness` (5): Rattenfall i62 ein Kampf, XP/Beute/Pfeile einmal; i67 Sammeln gesperrt |
| **U38-04** Praxis wie Rast, PULSE | **erledigt** | `#practice <Skill> <Minuten\|until X>`; `pulse.js selfPractice` als Pause wie Rast; `pulseClaimPause` kürzt, gebucht wird nur die tatsächlich geübte Zeit; Waffenbedingung gilt; Lehrer, Handbuch, neue Technik und gemischte Züge unverändert (GV-04) | `u38_practice` (4), Kette 2, Browser §7.3, ST-Haken §7.4 |
| **U38-05** Stadt-Händler Mengen | **erledigt** | `rules.settlements.supply_lots`: Rationen Dorf/Stadt/Großstadt 3/10/25, Standardpfeile 10/30/60; Preis 1 Gold unverändert, Einmalbuchung, Spezialware begrenzt | `u38_trade` (4), Browser §7.3 |
| **U38-06** „Was passiert mit den Pfeilen?“ | **erledigt** | Ergebnistafel „Pfeile: X von N einsammelbar · einmal, hier; weg, wenn er geht“, auch „0 von N“ ohne Knopf; Sammeln mit Grund gesperrt, solange Feinde da sind; kurzer Hinweis beim Weggehen. Recovery-Chance, Despawn und 1-Gold-Pfeil unverändert | `u38_quiver_ui`, `u38_stage_browser` (rot auf dem Stand davor), Browser §7.3 |
| **U38-07** Bogenspiel ohne eigene Entwicklung | **erledigt** (technisch und vorhandene Inhalte); neue Bogentechniken → Codex | Bogentechniken sammeln PP wie Dolchtechniken; der eigene Waffenangriff (Bow Shot) nie, bricht aber nach drei harten Kämpfen auf voller Reichweite zu einem eigenen Schuss durch (wie der Basic Attack); Baukasten `shot` (ein Pfeil je Schlag, Bogen in der Hand), Primer of Shot, Lehrer mit Bogen (`teacherWeapon`); Klassenentwicklung liest die Bogenarbeit als Precision | `u38_bow_growth` (6), Kette 1 |
| **U38-08** Waffenbindung (Fan of Blades mit Bogen) | **erledigt** | `weaponNeed` liest `weapon_families` der Technik (Fan of Blades: Dolch oder Schwert), sonst die Mechanik (ATK-Schlag auf ENGAGED ohne Pfeil = Nahkampf), keine Textheuristik; gilt für Kampf, Atelier, Tresen, NPC und Praxis; entwickelte Skills erben die Bindung (CS-01) | `u38_bow_growth`, Kette 2 |
| Beobachtung **Supply-Klarheit** | **erledigt** | SUPPLY-Zeile: „procure them (own stock or bought) and hand them over at the Guild desk; the pay is gross, the cost of buying them is not refunded“ | `u38_trade`, Original-i6-Karte im Browser |
| Beobachtung **i30 Bündelpreis** | **erledigt** | `finance_evidence.js`: „Six gold the wrapped dozen“ für 12 = Gesamtpreis; Sammelwörter (pair, brace, half-dozen, dozen, score) nur bei passender Stückzahl; keine Aufweichung der Buchungsautorität | `u38_trade` |
| Beobachtung **i120 Boss-Narration** | **begründet offen** | Der Erzähler war bereits gebunden („Describe these exact finds only“, „no extra … combatants“). Der Extraktor hat die drei Abweichungen verworfen, also wurde kein Phantom-Loot und kein Phantomgegner gespeichert. Das ist Erzähltreue des Modells, keine Anschlusslücke; eine weitere Vertragsänderung wäre eine Modellvertragsänderung ohne belegten Engine-Fehler. | Originalprüfung i120 |
| Arbeitsweise **Anschlusscheck** | **erledigt** | [01 – Mechanik-Anschlusscheck](../../01_ARBEITSWEISE_GPT_CODEX.md#anschlusscheck), main `23203ba4`; zwei Ketten `u38_chains` | §6 |

## 3. U38-01/07/08 aufgeteilt

| | Technische Umsetzung (Claude, fertig) | Vorhandene spielfähige Inhalte (jetzt im Produkt) | An Codex übergeben (Kreativinhalt) |
|---|---|---|---|
| **U38-01** | Stilschema, Validierung (`styleErrors`), einmalige Vergabe, Stilfrage bei Mehrdeutigkeit (CS-04), Bühne, Erzählerkontext, Sechs-Stil-Fixture | Rogue **Dolch** (Starter Dagger, leichte Rüstung; Razor Cut, Piercing Thrust, Long Lunge, Evasive Step, Fan of Blades, Guarded Cut) und **Bogen** (Starter Shortbow ATK 10, leichte Rüstung, Starter Quiver mit 20 Standardpfeilen; Aimed Shot, Quick Shot, Power Shot, Twin Shot, Focus Aim, Evasive Step); Warrior und Mage je ein Stil = bisheriges Kit | finale sechs Stile (Warrior/Mage je zwei), deren Kits, Texte und Pools; Runebook/Fokus |
| **U38-07** | PP-Regel ohne Farm, Durchbruch des Waffenangriffs, Baukastenfunktion `shot`, Primer/Lehrer je Waffe, `ammo` und `weapon_families` als gültige Felder dynamischer Skills | Ranger-Bogentechniken mit Precision-Tag; Primer of Shot; Bogenlehrer | neue Bogentechniken (Reedline u. a.), weitere Lernquellen |
| **U38-08** | `weaponNeed` nach Daten und Mechanik; Vererbung in Rang-, Evolutions- und Durchbruchsnachfolgern | Fan of Blades `["precision","melee"]` | Bindungen der sechs neuen Techniken; Offhand-/Schildbedingung (offen, §8.5) |

## 4. Abgleich der älteren Reviews

| Review / Punkt | Bezug zu U38 | Ergebnis auf .321 |
|---|---|---|
| MV-09 (.317, ein Prädikat `weaponNeed`) und Entscheidung E1/G1 (keine Klassen-/Ausrüstungssperre) | Waffenbindung | beibehalten und erweitert: weiterhin keine Klassensperre; gebunden ist nur, was Daten (`weapon_families`, `ammo`) oder Mechanik ausweisen. Klassenangriffe und Waffenangriff bleiben frei. |
| GV-04 / CP317-01 (Lernen darf Weltereignisse nicht immunisieren) | Selbstpraxis | verschärft im Sinne des Reviews: Selbstpraxis ist jetzt eine exponierte Pause wie die Rast; reines Lernen mit Lehrer/Handbuch bleibt still; gemischte Züge wie .317 (`u38_practice` Test 3). |
| U37-16 (Klassenentwicklung spiegelt Spielweise) | Bogen als Weg | Bogenarbeit zählt als Precision-Stil; Klassenrichtungen lesen sie (Kette 1). Keine neue Klassenarchitektur. |
| U37-18 (Waffenwechsel im Kampf) | Dolch↔Bogen | unverändert; Wechsel außerhalb des Kampfes per Outfitplan/`#equip`, Bedingungen folgen der Waffe (Kette 2). |
| Munition 01–05 (.318–.320) | Köcher, Recovery | Recovery-Chance, Despawn, 1-Gold-Standardpfeil, Profile und G319-01–03 unverändert (Release inkl. `cp318_review` grün). Neu nur die Anzeige „X von N“, Sperre bei Feinden und der Verlusthinweis. |
| GPT-Gegenreview Codex-Startstile CS-01–04 | Integrationstore | CS-01 technisch erledigt (Vererbung, Validator), Offhand offen; CS-04 erledigt; CS-02 und CS-03 offen für die Codex-Integration (§8). |

Bereits gelöste Punkte wurden nicht erneut implementiert. Ring-/Kettenslots, C/D-Ränge und Gesamtbalance blieben unberührt.

## 5. Designentscheidungen

1. **Stil = Daten je Grundklasse** (`id`, `name`, `text`, `kit[]`, `carry{}`, `pool[]`). Eine Klasse mit einem Stil verhält sich wie vor .321. Die Waffe des Kits bestimmt die Familie des Stils. Ein Pool darf nur Techniken enthalten, die diese Waffe erlaubt.
2. **Mehrdeutige Freitextwahl** (CS-04): Passt die Skillwahl in Pools mehrerer Stile mit unterschiedlichem Kit, fragt die Erstellung nach dem Stil, statt still den ersten zu nehmen. Die Bühne sendet immer „Stil: A + B“.
3. **Kit einmalig:** Kein Umwählen nach dem Start und kein zweites Kit. Spätere Waffen- und Stilwechsel laufen über Kauf, Ausrüstung und Lernen.
4. **Bindung nach Daten, sonst Mechanik.** Keine Wortheuristik, keine Klassensperre. Ein Schuss (`ammo`) braucht einen Bogen; ein ATK-Schlag auf ENGAGED ohne Pfeil braucht eine Nahkampfwaffe.
5. **Keine PP-Farm.** Der Waffenangriff selbst bringt keine PP. Sein Weg ist der Durchbruch nach drei harten Kämpfen, wie beim Basic Attack. Techniken wachsen wie bisher (ein Mal je geeignetem Kampf).
6. **Köcher als fünfter Outfitplatz** in der gemeinsamen Liste `OUTFIT_SLOTS`; kein eigener Equip-Weg.
7. **Wachsamkeit:** nur bei eigenem Angriff; nur feindliche taktische Anwesende desselben Orts.
   - Ausgeschlossen: Geflohene, Ergebene, Fernbleibende (`STAYS_OUT`) und Verborgene.
   - Ahnungslose kommen nur aus demselben Knoten und bis MEDIUM; verborgen und ahnungslos erst nach der Eröffnung (echter Hinterhalt bleibt).
8. **Eine Freigaberegel** (`tacticalHere`) für das Sammeln: Engine (`ammo.recover`), Ergebnistafel und Köcherknöpfe.
9. **Selbstpraxis** = ein Skill, den er bereits kann, ohne Lehrer und Material; Ablauf wie eine Rast.
10. **Stadtmengen** nach Siedlungsgröße für Rationen und Standardpfeile; Preise unverändert.

## 6. Anschlusscheck

Berührte Gegenstellen je Paket und der gemeinsame Handler:

- **Start:** `startStyles`.
- **Lernen/Growth:** `learningActivity`, `skill_growth`, Composer.
- **Kampf:** `weaponNeed`, `groupJoiners`, `tacticalHere`.
- **Inventar/Ausrüstung:** `OUTFIT_SLOTS`, `previewOutfit`, `quiverView`.
- **Handel:** `supply_lots`, `priceEvidence`.
- **UI:** dieselben Modelle wie die Engine.
- **Save/Replay:** nur Events, Fold.
- **Zeit/PULSE:** `pulseClaimPause`.

Nicht berührt: Reise, Atlas, Gildenrang, Erzählervertrag.

Zwei echte Ketten in `tests/v4/u38_chains.test.js`, jeweils auf einem Eventlog mit Refold am Ende:

1. Bogenstart → Skillwahl → Stadtlos beim Pfeilmacher (60, 30 gekauft) und besserer Köcher über den Outfitplan → Füllen → Kampf mit geweckter zweiter Bestie → Tafel/Einsammeln → Aimed Shot PP, Precision → `fold(log)` gleich.
2. Dolchstart → Bogen aufnehmen → Fan of Blades verlangt Dolch/Schwert (Kampf, Atelier, Praxis); Praxis bei Feind verweigert → Evasive Step üben mit PULSE → zurück zum Dolch, Fan of Blades üben → Refold.

**Offene Anschlussentscheidung:** Offhand-/Schildkontext (§8.5).

## 7. Prüfungen

### 7.1 Gezielt während der Arbeit (Teilmengen, `test:quick`)

| Paket | Lauf |
|---|---|
| P3 Köcher | ammo/atelier/rewards 43/43; kampf+buehne 394/394; regeln+save+vertraege+welt+spielerhoheit 453/453 |
| P4 Wachsamkeit | kampf+welt+regeln 458/458; spielerhoheit+quests+buehne+host+vertraege+save+handel 691/691 |
| P5 Praxis | regeln+welt+spielerhoheit+vertraege+save+host+quests 604/604; buehne+handel+kampf+werkzeuge 596/596 |
| P6 Handel | handel+quests+host+vertraege+save+welt+spielerhoheit 601/601 |
| Ketten | regeln+kampf+spielerhoheit 378/378 |
| CS-01/04 | regeln+kampf 319/319; spielerhoheit+vertraege+save+host 153/153 |
| Verlusthinweis | `u38_stage_browser` rot auf dem Stand davor (1/2), grün danach (2/2, zweimal wiederholt); buehne+kampf 401/401 |

### 7.2 Gezielte F-Startplausibilität (Offline, 20 Seeds je Zeile, ein Keiler)

| Start | Abstand | Keiler L1 | L2 | L3 |
|---|---|---|---|---|
| Dolch (Razor Cut + Piercing Thrust) | ENGAGED | 20/20, 2 Züge, −8 HP | 20/20, 2,7 Züge, −17 HP | 20/20, 3 Züge, −27 HP |
| Bogen (Aimed + Quick Shot) | SHORT | 20/20, 2 Züge, −8 HP, 2 Pfeile | 20/20, 2 Züge, −10 HP, 2 Pfeile | 20/20, 2,9 Züge, −25 HP, 2,9 Pfeile |
| Bogen | MEDIUM | 20/20, 2 Züge, 0 HP | 20/20, 2 Züge, 0 HP | 20/20, 2,9 Züge, −12 HP |

Bogen und Dolch liegen auf F vergleichbar. Der Bogen gewinnt Abstand, zahlt dafür 2–3 Pfeile (1 Gold) je Kampf; ein voller Startköcher reicht ohne Einsammeln für etwa sieben solcher Kämpfe. Keine Gesamtbalance.

### 7.3 Echte Desktop-Browser-Gegenprobe

Die echte Bühne (`src/ui/stage`) wurde wie im Living-Stage-Lab montiert, mit Chromium bei 1440 × 900 (normal) und 760 × 900 (geteiltes Fenster). Die Zustände stammen aus der Engine, zwei davon aus den U38-Originalen. Eine gesendete Zeile bucht die Engine in der Seite. Klicks laufen über die echten Knöpfe. Überlauf geprüft: kein abgeschnittener Knopf, kein Element außerhalb des Fensters.

| Prüfung | Normal | Geteilt |
|---|---|---|
| Rogue Schritt 2: Stilkarten Dolch/Bogen, „Starter gear: … Starter Quiver · 20 Standard Arrows in the quiver“, Bogenpool, Senden „Bow: Aimed Shot + Quick Shot“ → Stil `rogue.bow`, Bogen und Köcher getragen | ✓ | ✓ |
| Sechs-Stil-Fixture (Warrior „Sword and Shield“ / „Sword“): Kit mit Schild bzw. ohne, gewählte Skills bleiben beim Stilwechsel, Senden „Sword: Heavy Slash + Quick Slash“ → `warrior.sword` | ✓ | ✓ |
| Original i57: Köcherbox „5 / 5 at hand · 3 in pouch“, „Put on quiver“ → Anprobe, Kandidat „Capacity 20“, Wirkung „Arrows at hand 5 / 5 → 8 / 20“, „Apply changes“ → `#outfit` gebucht, Box „8 / 20 · Worn: common F-Rank Quiver“; „Change or take off quiver“ → „Unequip“ („8 / 20 → 5 / 5 · the rest go into the pouch“) → zurück auf 5/5 + 3 | ✓ | ✓ |
| Voller Köcher (20/20 + 10): „Load“ und „Fill quiver“ gesperrt mit Grund „Quiver full“; Knöpfe 30 px hoch, Umbruch, kein Überlauf | ✓ | ✓ |
| Leerer Köcher und Beutel: „Fill quiver“ gesperrt „No fitting arrows in the pouch“ | ✓ | ✓ |
| Feind in der Nähe (ahnungsloser Keiler LONG): alle Köcherknöpfe gesperrt, sichtbarer Grund „Not while foes are at hand.“ | ✓ | ✓ |
| Kampfende: „Arrows: 4 of 4 can be gathered · once, here; gone when he leaves.“ → „Gather 4 arrows“ → `#quiver recover` gebucht, nichts liegt mehr; „Arrows: 0 of 2 can be gathered.“ ohne Knopf | ✓ | ✓ |
| Weggehen mit liegenden Pfeilen: Hinweis „4 arrows left behind (4 Standard Arrow): lost.“ (vor `7cee28b7` blieb er aus) | ✓ | ✓ |
| Praxis: Spellbook → „Study & practice“ → „Fan of Blades · Practice“ → `#practice rogue.fan_of_blades 60`, PULSE gewürfelt, eine Stunde, „+18 PP“ | ✓ | ✓ |
| Handel beim Pfeilmacher (Ashbridge, Großstadt): „Standard Arrow · 60 available · 1 G“ mit − / + / All | ✓ | ✓ |
| Original i6 Gildenbrett: „Supply the Caravan“ mit Beschaffungszeile, lesbar | ✓ | ✓ |

Neue dauerhafte Browserprüfung: `tests/ui/u38_stage_browser.test.js` (Thema `buehne`) für Köcher an/ab am Original i57 und den Verlusthinweis.

**Nicht ausgeführt:**

- Eine Buchung des Kaufs bis zum Ende über den Warenkorb der Bühne. Den Kauf über den echten Entwurfs- und Buchungsweg belegt Kette 1 in der Engine.
- Ein Bühnenlauf in der echten ST-Oberfläche. Die ST-Kampagne prüft `#practice` im echten Chat (§7.4).

**Visueller Befund, vorbestehend (nicht U38, unverändert gelassen; Kandidaten für eine Codex-UI-Korrektur):**

- Leere Plätze heißen in der englischen Anprobe „Leer“, mit dem Schild-Symbol als allgemeinem Leer-Symbol, auch beim Köcher.
- Im geteilten Fenster bricht „Negotiate“ am Handelstresen mitten im Wort um.
- Der Laden eines Pfeilmachers trägt die Tresenüberschrift „Weaponsmith“.
- In der Anprobe (normal) braucht die fünfte Zeile bei offener Änderung etwas Scrollweg (Bildlaufbereich, kein Abschneiden).

### 7.4 Abschluss

- `npm run test:release` einmal auf `b335ad40`: **1.209/1.209**, 179 Dateien, 106 s, nicht dirty, keine bekannten oder veralteten Fehler.
- `npm run smoke:st:isolated` (markierte Sandbox, Mock-Provider, ST 1.19.1, Standardkampagne `campaign_current`) auf `76e88463`, nicht dirty: **81/81**, 0 Seitenfehler, 186 s, 63 Mock-Aufrufe.
  - Darin bestanden: Reload mit gleichem Zustand, Swipe (neue Fassung, zurück zum gleichen Zustand), Regenerate ohne Planner-Aufruf, Edit gespeichert und neu geladen.
  - Neuer Haken `u38PracticeLikeRest`: Im echten Chat buchte `#practice mage.flame_lance 60` das Panel „[SYSTEM // PRACTICE] Practice · Flame Lance 60 minutes · now Day 1, 11:16 · +18 PP“: eine Stunde, PP 18 → 36, kein Modellaufruf, nach Reload unverändert, `verify` wahr.

## 8. Übergabe an Codex (Integration der sechs Stile und neuen Techniken)

### 8.1 Datenpfade

- Stile: `avereth-engine/content/campaign_start.json` → `rulesets["2"].starter_styles.{warrior|rogue|mage}`, eine Liste von Stilen. `rulesets["2"].classes` nennt die Klassen.
- Gegenstände des Kits: `avereth-engine/content/gear.json`. Erlaubte Plätze: `weapon`, `armor`, `offhand`, `quiver`, `clothing`; je Platz ein Teil. Ein Köcher trägt seinen Inhalt in `contains` (`{"standard_arrow": 20}`). `carry` nur für stapelbare Gegenstände.
- Statische Skills: `avereth-engine/content/classes.json` → `skills`. Felder wie die vorhandenen, zusätzlich:
  - `weapon_families` (Liste aus `precision`, `melee`, `heavy_melee`, `focus`, `bow`, `crossbow`, `unarmed`; exportiert als `WEAPON_FAMILIES` in `src/derived.js`);
  - für Schüsse `ammo: {item:"standard_arrow", qty:n, condition:"bow"}`.
- Dynamische Skills (Baukasten): `src/skill_composer.js` (`composeSkill`, `composerFunctions`, `developSkill`), Validierung in `src/skills.js skillDefErrors`.
  - Oberste Felder: `id, name, description, flavor, origin, rank, complexity, tags, aspects, category, activation, target, cost, range, attack, ammo, weapon_families, effects`.
  - `ammo: {qty}` ein Pfeil je Schlag, nur für physische Angriffe jenseits ENGAGED.
  - `weapon_families` je einmal; ein Schuss nur `["bow"]`.

### 8.2 Schema eines Stils

```json
{ "id": "warrior.sword_shield", "name": "Sword and Shield", "text": "one line for the card",
  "kit": ["starter_longsword_r2", "starter_heavy_armor", "starter_shield"],
  "carry": { "standard_arrow": 3 },
  "pool": ["warrior.guard", "warrior.deflect", "warrior.heavy_slash", "warrior.quick_slash"] }
```

`styleErrors(content)` meldet jede Abweichung, statt sie still zu übernehmen:

- `id` und `name` fehlen; eine `id` doppelt;
- ein unbekanntes Kitteil, kein tragbares Teil, oder zwei Teile für denselben Platz;
- `carry` nicht stapelbar oder keine ganze Zahl ≥ 1;
- ein Skill doppelt im Pool, oder weniger als `creation.choose_skills` (2) Skills;
- ein unbekannter Skill, ein Basic-/Waffenangriff, oder ein Skill, den die Kitwaffe nicht erlaubt.

### 8.3 Registrierung neuer Kits und Skills

1. Neue Kitteile in `gear.json` anlegen (Starter-Varianten wie `starter_shortbow_r2`).
2. Neue statische Techniken in `classes.json` `skills` mit `class` der Grundklasse, Tags/Aspekten wie vorhandene, `weapon_families` bei Bindung und `ammo` bei Schüssen.
3. Stile in `starter_styles` eintragen. Mehr ist nicht nötig: Engine, Intent, Panel, Erzählerkontext und Bühne lesen sie über `startStyles`. Die Sechs-Stil-Fixture in `tests/v4/u38_start_styles.test.js` zeigt den Weg.
4. Für einen Pool-Skill, der in zwei Stilen mit verschiedenem Kit vorkommt, fragt die Freitextwahl nach dem Stil. Die Bühne sendet den Stilnamen.
5. Nach der Übernahme: `styleErrors` leer, `test:quick -- regeln` sowie Browser Schritt 2 für alle sechs Stile im Normal- und Teilfenster.

### 8.4 Wachstums- und Waffenbedingungen

- `weaponNeed(skill, family)` (`src/derived.js`) ist die einzige Bedingung für Kampf, Atelier, Tresen, NPC und Praxis:
  - zuerst `weapon_families` der Technik;
  - dann `ammo` → Bogen;
  - dann ein ATK-Schlag auf ENGAGED ohne Pfeil → Nahkampfwaffe.
- Entwickelte Skills (Rang, Evolution, Durchbruch) erben `weapon_families` der Basistechnik. Bei Kombinationen ist das die Basistechnik der Kombination.
- PP: Techniken ein Mal je geeignetem Kampf; Praxis 12 × Affinität einmal am Tag ab 60 Minuten. Waffenangriffe nie; ihr Weg ist der Durchbruch nach drei harten Kämpfen.
- Lernquellen je Waffe: Primer aus `composerFunctions` (`shot` für Bögen); Lehrer nach `teacherWeapon`.

### 8.5 Offene fachliche Entscheidungen (nicht von Claude entschieden)

- **CS-01 Rest – Offhand-/Schildkontext:** `weaponNeed` kennt nur die Waffenfamilie. Schild (`shield`) ist ein Offhand-Teil, keine Waffenfamilie. Eine Schildbedingung (Bell Catch, Wake Cut) braucht eine kleine gemeinsame Erweiterung (Offhand im selben Prädikat, auch für projiziertes Gear der Anprobe), kein allgemeines Griffmodell.
- **CS-02 – Lernen neuer Techniken über Handel/Beute:** `form_*`-Handbücher sind über `composeTags` nicht lernbar. Es braucht eine kanonische Referenz auf eine konkrete Technik im vorhandenen Quellen-/Grant-Weg. Die Laborbrücke soll kein zweiter Produktionspfad werden.
- **CS-03 – Kalibrierung Power Shot/Twin Shot:** `complexity:null` (50 PP) gegen C2 (75 PP). Bewusst einheitlich entscheiden und sichtbar dokumentieren; der Bogenpool von .321 soll nicht blind ersetzt werden.
- **Mage-Fokus/Runebook:** echtes Ausrüstungsteil mit vorhandener Mechanik oder Fokusgruppe; kein umbenannter Skill-Quellgegenstand.
- **Evasive Step** als neutrale Überschneidung in Dolch- und Bogenpool ist Zwischenstand; die finalen Pools entscheidet die Integration.

## 9. Commits und Paket

A0 `experiment/211-openrouter-helper-single-runner`:

| Commit | Inhalt |
|---|---|
| `7e836165` | P1 Startstile |
| `c51bebb5` | P2 Waffenbindung und Bogenwachstum |
| `3655aada` | P3 Köcher-Slot, Knöpfe, „0 von N“ |
| `6428b9fa` | P4 Wachsamkeit |
| `099429f9` | P5 Selbstpraxis |
| `36586c79` | P6 Stadtmengen, Beschaffung, Bündelpreis |
| `de96a4d7` | Ketten, Praxis-Waffenregel |
| `0a1a3d81` | CS-04 Stilfrage, CS-01 Vererbung |
| `7cee28b7` | Verlusthinweis beim Weggehen und Browsertest |
| `b335ad40` | Build .321 (Release-Abnahme) |
| `76e88463` | ST-Haken Selbstpraxis |

main: `23203ba4` (Anschlusscheck in 01) und dieser Bericht.

**Paket:** `git archive --format=zip -o Avereth-Engine-321.zip 76e88463 avereth-engine`
- SHA-256 `6cffdb3395d8179be016da06a0fa047d07b855c7c103b87c96c6b00501f9ab2a`, 106.740.053 Byte.
- 1.159 Dateien, byteweise gleich zum Checkout. Zwei Läufe ergaben dieselbe Summe.
- Das ZIP liegt nicht im Repository (über der GitHub-Grenze); es ist aus dem Commit reproduzierbar.

**Installation von .320:** den Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset, Lorebook und bestehende Chats bleiben kompatibel; die Startstile gelten für neu erstellte Figuren. Die persönliche Installation ist unverändert.
