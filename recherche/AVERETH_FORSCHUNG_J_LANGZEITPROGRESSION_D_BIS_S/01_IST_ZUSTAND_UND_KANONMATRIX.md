# Forschung J · Beleg 01 – Ist-Zustand, Kanon und Entscheidungen für D–S

**30.11.2026 · Claude · nur gelesen, keine Produktänderung.** Produkt .277 [`cd5a9536`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine) in einem isolierten Worktree, Dokumentation auf `main` ab `ca01c709`. Kennzeichen wie im Hauptbericht: **[K]** geltender Kanon bzw. Produkt-Ist, **[Z]** bestätigte langfristige Richtung, **[H]** historischer Text ohne Geltung. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md)

Codeverweise beziehen sich auf `avereth-engine/` in `cd5a9536` (Kurzform `datei:zeile`). Zum während der Arbeit abgenommenen .278 siehe [§5](#nachtrag-278).

## 1. Was heute gilt und für D–S maßgeblich ist

| Bereich | Regel | Status | Quelle |
|---|---|---|---|
| Gemischte Rangwelt | F und E koexistieren; Gefahr folgt Lebensraum, Population, Individuum, Dungeonabschnitt; Gegenstand und Lernquelle haben eigenen Rang | [K] | Kanon (Kopf), §5 |
| Keine PC-Skalierung | Stärke folgt Ort, Population, Rang und Profil, nie dem PC-Level | [K] | Kanon §5, §10; ENT-05 |
| Rangbänder | F 1–14, E 15–29, D 30–44, C 45–59, B 60–74, A 75–89, S 90–104; Machtrang folgt sofort dem Level | [K] | `content/rules.json` ranks |
| Machtrang ≠ Gildenrang | Beförderung: fünf Verträge plus Machtrang; kein künstlicher Levelcap bei L29 | [K]/[Z] | Kanon §6; ENT-187 |
| Modell R2 | moderate Zahlen plus qualitative Rangschwellen; F Grundlagen, E Spezialisierung, D Vertiefung, C herausragende Technik/regionale Bedeutung, B Half-Divine, A/S Seltenheit/Weltwirkung; keine Freischaltlisten, Klassenbäume, geometrische Rangmacht; R3 ab B ergebnisoffen | [Z] | ENT-102, PROG-14 |
| D+ nicht freigegeben | keine D-Skills, -Ausrüstung, -Aufträge, -Dungeons, keine D+-Mechanik | [Z] | ENT-187, PROG-02 |
| Waffen/Wirtschaft | ×1,4 Waffenwert und ×2,5 Wirtschaft je Rang nur Planungsrichtung; vor D eigene D-Tabelle | [Z] | ENT-103, ENT-112, PROG-13 |
| Organische Klassen | Warrior/Mage/Rogue, danach keine festen Skill-/Klassenbäume; Erwerb aus Erfahrung, Training, Entdeckung, geprüfter Annahme; Engine validiert Effekte, LLM nur Namen | [K] | Kanon §8; ENT-03 |
| E-Klasse | ab L15 aus Belegen (Normal/Rare), erster Wechsel höchstens Rare, Klassenmerkmal außerhalb der Passive-Plätze; D–S und B+-Budgets offen | [K] | Kanon §8 |
| Passive | Ordinary/Rare/Legendary nach Ereignisbedeutung; unter B höchstens vier Plätze; B+-Kapazität offen | [K] | Kanon §8 |
| Lernen | legitime Quelle, Zeit, LP, Affinität, Übung; eigener höherer Machtrang legitimiert keine neue E-Technik; F-Quellen bleiben | [K] | Kanon §8 |
| Evolution | P5, zwei passende echte Encounter, Angebot, ausdrückliche Annahme; Rank-Evolution F→E; Nachfolger erbt P mit 0 PP | [K] | Kanon §5 |
| Kampf | Initiative, Reichweite, Deckung, Kosten, Treffer, Schaden, Tod und Flucht gehören der Engine; eine Haupt- und eine Nebenaktion pro Zug in frei gewählter Reihenfolge; First Strike abgeschafft | [K] | Kanon §5; ENT-116 |
| Taten | bedeutsame Leistungen einmal mit Tatschlüssel im gemeinsamen D/E/G-Tatenbuch, ohne Klassenwirkung; Klassenwirkung offen | [Z] | ENT-81, ENT-104, ENT-106, ENT-157, ENT-171, ENT-188 |
| Weltanker | außergewöhnliche Inhalte an stabilen Weltidentitäten; ein gemeinsamer Ankerbestand D/G | [Z] | ENT-148, ENT-149, ENT-174 |
| Populationsbesonderheit | seltene Individuen mit Zeichen; höherrangige Irrläufer später | [Z] | ENT-150, ENT-186 |
| Unikate | F/E höchstens ein Merkmal aus vorhandenem Vokabular, fest bei Entstehung, gemeinsame Caps; höhere Ränge später | [Z] | ENT-152, ENT-179, ENT-180 |
| Meister | seltene Lehrpersonen mit belegbaren Bedingungen und freier Zustimmung | [Z] | ENT-154, ENT-182 |
| Anfertigung | freiwillig bei Handwerkern, belegter Auftragszustand | [Z] | ENT-153, ENT-181 |
| Begleiter | eigene XP/PP, Autonomie; weitere Entwicklung nach C-/E-Erfahrung; nie ungefragt Alarics Geld | [Z] | ENT-97, ENT-108, ENT-192 |
| Wirtschaft | W1/W2/W4/W5/W6, keine Pflichtausgaben, Preisdeckel, Engine-Pflichtshops | [Z] | ENT-109, Fachplan E C6 |
| Gesellschaft | Gilde transnational, kein Weltstaat; seltene S-Ranks lösen nicht jedes Problem; keine globale Rufzahl | [K]/[Z] | Kanon §8; ENT-20 |

## 2. Was ausdrücklich verworfen ist (für J relevant)

| Kennung | Inhalt | Folge für J |
|---|---|---|
| ENT-03 | feste Skill- und Klassenbäume | Klassenentwicklung nur aus Belegen, Quellen und Wahl |
| ENT-05 | PC-Level-Skalierung von NPCs, Monstern, Boards | Signaturen, Wahrnehmung und Hindernisrang gehören der Welt |
| ENT-09 | Beziehungs-/Sympathiepunkte | Lehrer, Schüler, Gefährten ohne Punktekonto |
| ENT-20 | globaler Ruf, Gerüchte-Stufenabstieg | Ruf nur als Quellenwissen über reale Ereignisse (Fachplan B 3A) |
| ENT-22 | Moral-/Temperamentzahl, Lootbox, Nemesis, LLM-Statblock je Art | keine Furchtzahl, keine wachsenden Erzfeinde, Signaturen aus geschlossener Liste |
| ENT-33 | Balance ohne Datenbeleg | keine Werte in J |
| ENT-161 | Pity, Neu-Würfeln, Challenge-Multiplikator (Reviewerempfehlung) | Taten ohne Bonus |

## 3. Produkt-Ist (.277): Bausteine, auf die D–S aufbauen kann

### 3.1 Skills

- **Geschlossenes Effektvokabular** ([`src/skills.js:23`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/skills.js#L23)): `temp_def`, `temp_mdef`, `barrier`, `incoming_damage_reduction`, `damage_reduction_next`, `next_attack_buff`, `reposition`, `post_attack_temp_def`, `extra_band`, `area` (`caster_engaged`, `target_band`), `heal`, `restore`. **Jede Nicht-Angriffswirkung wirkt auf den Handelnden selbst** (`target: self`, `skills.js:130`), Angriffe auf einen Gegner. Es gibt keine Verbündetenwirkung, keine Kontrolle, keinen Zustand am Gegner, keine Reaktion; alle Techniken sind Hauptaktionen (`activation: action`, `skills.js:127`), nur reine Bewegungs-/Ausweichtechniken laufen als Nebenaktion (`combat.js:1416`).
- **Budgetregel:** LONG, Deckung ignorieren, Zusatzband, Fläche, Mehrfachtreffer und Reiter teilen sich ein Budget von höchstens *Complexity* Merkmalen (content.6).
- **Ränge:** Kalibrierung nur für F und E; D–S werden abgelehnt (`skills.js:48`, `:120`).
- **Aspekte** (Fire, Ice, Lightning, Water, Earth, Wind, Shadow, Light, Poison, Nature, Blood, Sound) sind laut `rules.skill_design.aspects_note` **nur Metadaten ohne mechanische Wirkung**.
- **Disziplin-Tags:** Martial, Defense, Arcane, Control, Precision, Mobility. Die Mage-Affinität kennt `Control` (1,25), es gibt aber keine Kontrollwirkung und keine statische Technik mit Control-Tag; nur der Composer kann `bolt`, `ward` und `mend` mit Control taggen.
- **Entwicklungsschritte** ([`src/skill_composer.js:164`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/skill_composer.js#L164)): `crowd` (Fläche um sich), `closing` (Zusatzband), `cover` (ignoriert Teildeckung), `reach` (LONG), `riposte` (DEF nach Angriff), `layered` (zweiter Schutz), `rank` (F→E). Durchbruch aus Basic Attack, Kombination zweier Skills (PROG-07 teilweise).
- **Composer-Funktionen:** `strike`, `bolt`, `guard`, `ward`, `mend`.

### 3.2 Passive, Klasse, Taten

- **Passivvokabular** ([`src/passives.js:24`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/passives.js#L24)): `core_stat_bonus`, `stat_bonus`, `max_bonus`, `cost_reduction`, `resist`; Bedingungen nur `hp_at_most_pct` und `foe_engaged`; vier Plätze, „from B-Rank on no further slots until a later design allows them“.
- **Klassenrichtungen** ([`src/v4/class_growth.js:15`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/v4/class_growth.js#L15)): offense, defense, arcane, precision, mobility, control, hybrid, endurance; Merkmal ausschließlich Zahlen aus dem Passivvokabular. `class_history` und „Class legacy“ (normal 1, rare 2, legendary 4) sind als künftiges Budgetpotenzial angelegt. Ab L30 zeigt `#class`: „Higher class evolutions D–S and Domains are not implemented“ (`class_growth.js:163`).
- **Taten** ([`src/v4/feats.js:27`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/v4/feats.js#L27)): `giant`, `odds`, `survival`, `development`; persönlicher Schadensanteil ≥ 50 %; `classQuality` (`feats.js:99`); „extreme facts survive for a future Legendary gate“. `career.style` zählt die tatsächlich genutzten Tags und Rollen (offense/defense/utility) – eine vorhandene Spielweisen-Evidenz.

### 3.3 Kampf

- **Aktionsökonomie:** Haupt- und Nebenaktion in frei gewählter Reihenfolge; Bandschritt, Mobilitätstechnik und Ausweichen (−25 % auf Distanz bis zum nächsten eigenen Zug) belegen die Nebenaktion; Flucht den ganzen Zug (`combat.js:1416`).
- **Treffer:** jeder legale Schlag trifft; Schaden `max(P − DEF, P × 0,10)` mit Varianz 0,9–1,1 (`combat.js:372`); Teildeckung −25 % nur über Distanz; echter Hinterhalt ×1,5.
- **Gegnerverhalten auf dem Plannerpfad** ([`combat.js:922`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/combat.js#L922)): in Reichweite angreifen, sonst aufschließen; Deckung, wenn aus Distanz beschossen; Flucht und Kapitulation nur aus erzählter Absicht.
- **Partylinie** ([`src/party_line.js:54`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/party_line.js#L54)): individuelle Positionen; Begleiterpriorität `target` oder `protect` (Ziel ist, wer den Geschützten zuletzt traf) – der einzige heutige „Schutz“-Baustein.
- **Gegnerprofile:** 19 Körperpläne mit je einem Angriff, Elite ×1,75 HP / ×1,15 ATK, Boss ×2,5 / ×1,3, lineare Levelskalierung; keine Signaturen (KAMPF-04 vorgeschlagen).

### 3.4 Welt, Proben, Wahrnehmung

- **`ability_world`** ([`src/engine.js:290`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/engine.js#L290), [`combat.js:764`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/combat.js#L764)): ein bekannter Skill auf ein **vorhandenes** Merkmal (obstacle/hazard) prüft den stärksten Skalierungswert gegen die Schwierigkeit und macht es bei Erfolg unschädlich; PP einmal je Skill und Merkmal. Ohne Merkmal wird nur ein Prüfwürfel für das Urteil des Erzählers gezogen; im Kampf löst die Engine keine Wirkung auf Kampfteilnehmer aus.
- **Proben:** `checkChance = a / (a + o)` ([`src/checks.js:9`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd5a9536642524b8cb8e47140aae1e6258445928/avereth-engine/src/checks.js#L9)); feste Vorschlagsschwierigkeiten easy 3, moderate 6, hard 10, very_hard 15 (`rules.checks.difficulty_scores`, Status „proposed“); Kreaturen ohne PER nutzen den Vorschlagswert 5 (`checks.js:28`).
- **Folge (Prototyp J01):** Ab D gelingen feste Proben überwiegend; Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 %, unabhängig vom Rang der Kreatur. Gegen gleichstufige Menschen bleibt die Chance stabil (≈ 65 %), weil beide Seiten wachsen.

### 3.5 Lore

- **Rang = Evolutionsstufe:** F Base, E erste, D zweite, C dritte Evolution, **B Half-Divine**, A höher Transcendent, **S Full-Divine** (`content/lore.json`, „Rank, Class, and Public Knowledge“).
- **Lebensdauer:** F ~100–120 J., E ~150–180, D ~250–350, C ~500–700, B ~2.000–3.000, A ~10.000–20.000, S 100.000+.
- **Soziale Macht:** Die meisten bleiben F/E; D angesehene Spezialisten und lokale Eliten; C bedeutende regionale Figuren; B oft hohe institutionelle Rollen; A seltene strategische Figuren; S Abschreckung auf Reichsebene. Öffentliche S-Ränge: Valedorn 3, Caelreth 2, Duskreach 0, Ashen Scale Dominion 3, Verdant Fang Court 2.

### 3.6 Historischer Domaintext im Content [H]

`content/rules_text.json` enthält byte-identisch aus Core v1.21 #19 den Eintrag **„[DOMAIN] B-Rank Nascent Domain Rules“** (`id core.19`, `engine: false`). Er beschreibt eine aktivierbare Domain ohne Ressourcenkosten am Zugbeginn, Reichweite SHORT um den Inhaber, eine Domain je Person, Kollaps bei Kampfunfähigkeit, ein aus dem Klassenpassiv abgeleitetes „Domain Law“ und eine **universelle Rangunterdrückung**: Wesen unter B ohne eigene Domain verursachen ×0,65 Kraft und −20 % Endschaden, der Inhaber ×1,2 und +20 % gegen sie; niedrigere Ränge können die Domain „normally“ nicht auflösen oder anfechten.

- **Geltung:** keine. Kanon §8 und ENT-102 halten Domains und Domänenregeln ausdrücklich offen; `#class` meldet „not implemented“.
- **Beobachtung:** Kernregeltexte (`core.*`) bilden den BM25-Index, aus dem Systemfragen beantwortet werden (`src/context.js:733`). Eine `#system`-Frage nach Domains kann diesen historischen Text samt Zahlen als Regel ausliefern. Kein Produktfehler im heutigen Spiel (B ist unerreichbar), aber ein Kontinuitätsrisiko; siehe Entscheidung J-O14 im Hauptbericht.
- **Bewertung** im Domainbeleg und mit Prototyp J02: [06](06_DOMAINARCHITEKTUREN.md).

## 4. Lücken für qualitative Ränge (Ist gegen Leitbild)

| Lücke | Wirkung heute | Für welchen Rang relevant | Baustein (Beleg 04) |
|---|---|---|---|
| keine Wirkung auf Verbündete | Schutz/Heilung anderer unmöglich; Gruppenrollen nur über Zielwahl | D | B-01 |
| keine Zustände/Kontrolle | Control-Affinität ohne Wirkung; Gegner nur über HP/Schaden unterscheidbar | D | B-02, B-19 |
| keine Reaktionen | Konter/Lauer (KAMPF-12) in keinem Build | D | B-04 |
| kein Abfangen/Zonenkontrolle | Nahkämpfer schützen nur indirekt (Gegnerzielwahl) | D | B-05, B-21 |
| keine Gegnersignaturen | höhere Gegner nur durch Zahlen unterscheidbar | D | B-17, B-10 |
| Aspekte ohne Wirkung | Elemente nur Namen | D | B-18 |
| feste Schwierigkeiten, feste Kreaturenwahrnehmung | Welt- und Heimlichkeitsproben ab D fast sicher (J01) | D | B-13, Wahrnehmungsprofil |
| ability_world nur auf vorhandene Merkmale | kreative Nutzung ohne gebuchte Wirkung | E/D | B-09 |
| keine Felder, Rufe, Formen, Täuschung | C/B-Leitbilder ohne Träger | C/B | B-06, B-07, B-12, B-15 |
| kein Domainzustand | B-Leitbild ohne Mechanik | B | B-14, B-16 |
| D-Kalibrierung fehlt | generische Ableitung fiele unter E (PROG-13) | D | D-Tabelle (E6) |

<a name="nachtrag-278"></a>

## 5. Nachtrag .278 (während der Arbeit technisch abgenommen)

Während dieser Forschung rückte `main` auf [`46401291`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/46401291707a919a7ce24acb83cee67e63f7bd7a) vor. Neu ist .278 [`208b9b1d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9) mit Fachplan B Paket 1 und Fachplan C Stufe C-0. Es ist technisch abgenommen, aber nicht persönlich zum Spiel freigegeben; der unabhängige GPT-Diffreview steht laut Projektstand aus. User22 läuft weiter auf .277.

**Unverändert:** Der Produktdiff .277 → .278 berührt `skills.js`, `passives.js`, `skill_composer.js`, `combat.js`, `checks.js`, `party_line.js`, `v4/class_growth.js`, `v4/feats.js`, `v4/skill_growth.js`, `classes.json`, `monsters.json` und `rules_text.json` nicht. In `engine.js` und `context.js` kommen nur C-0-Teile hinzu; `ability_world` und der Index für Systemfragen (§3.6) bleiben gleich, nur Zeilennummern in `context.js` verschieben sich. Die Codeverweise in §3 zeigen weiter auf `cd5a9536`; die Logik dahinter gilt auch für .278. Ein Gegenlauf von J01, J02 und J04 gegen `208b9b1d` ergab byteidentische Ausgaben; J03, J05 und J06 lesen kein Produkt.

**Neu und für J relevant:**

| .278 | Kanon | Bedeutung für D–S |
|---|---|---|
| **Wache** (U6, D2-A, GPT-B-03) | [K] ab .278: Wache hält ein Begleiter mit Taktik Wache oder Alaric selbst, wenn er es ausdrücklich tut. Eine Gefahr trifft vor der Geschichte auf die Wahrnehmungsprobe; rechtzeitig bemerkt heißt kein Hinterhalt. Wer wacht, erholt sich nicht. | Die Probe nimmt die beste PER der Wachenden gegen die **feste** Schwierigkeit `moderate` (6) aus `rules.pulse.pause.watch.opposition`. Wer sich anschleicht, geht nicht ein. Das ist ein weiterer Fall des J01-Musters, siehe die Tabelle unten. Für F/E mit überwiegend F/E-Gefahren ist das plausibel. Für D+ braucht es eine Gegnerseite (Heimlichkeit oder Rang der Anschleichenden, Baustein B-13) [T]. Kein Änderungsvorschlag für .278. |
| **Gemeinsame Geschichte** (C-0) | [K] ab .278: Projektion aus dem Record, an eine Sicht gebunden; Kämpfe an seiner Seite aus dem Kampfdatensatz; Rettungen ab Wichtigkeit 8 als eigener Moment; kein zweiter Speicher. | Sie ist bereits ein lesender Träger für „Schutz eines bestimmten Begleiters über viele Kämpfe“ (Beleg 03, Schutz- und Begleiterpfade). Sie bestätigt das Muster, das J für Taten empfiehlt: aus gebuchten Ereignissen ableiten, keine Zähler, keine eigene Wirkung (Beleg 08 Teil C). Haltungsnotizen, Absichten und Einladungsänderungen bleiben C-1 bis C-3. |
| **Halt oder Unterwegs-Ereignis** (U1/U2) | [K] ab .278: nur ein Hindernis, das den Weg tatsächlich versperrt, hält die Reise. | Solche Hindernisse (fortgerissene Furt, gebrochene Brücke, gesperrter Weg) sind spätere Affordanzträger für Nichtkampfmodule, etwa Wasser mit Eis überqueren oder einen versperrten Gang freibrennen (Beleg 05, J06). Heute werden sie nur erzählt und gebucht; daraus folgt keine Fähigkeitswirkung. |
| **Geschütztes Lager, offene Stadtorte** | [K] ab .278 | ohne direkten Rangbezug; Wetterschutz bleibt ein möglicher Anknüpfungspunkt für Element- und Schutzmodule (B-09) [V]. |

**Wache gegen feste Schwierigkeit** (RECH: `a/(a+6)`, PER aufmerksamer Menschen gleicher Stufe aus J01 T2):

| Level | 1 | 7 | 14 | 22 | 29 | 37 | 52 | 67 | 82 | 97 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Rang | F | F | F | E | E | D | C | B | A | S |
| PER | 6 | 12 | 19 | 27 | 34 | 42 | 57 | 72 | 87 | 102 |
| Wache bemerkt (%) | 50,0 | 66,7 | 76,0 | 81,8 | 85,0 | 87,5 | 90,5 | 92,3 | 93,5 | 94,4 |

Die Chance hängt nur von den Wachenden ab: Ein Goblin-Späher und eine meisterhafte Schleicherin höheren Rangs werden gleich wahrscheinlich bemerkt. Für J heißt das: Gefahrensinn (J-WAH-02) würde nur die Wachenden stärken; Heimlichkeitsmodule (J-TAE-02, J-ILL-02, J-NKA-08) hätten in der Wachprobe keinen Ansatzpunkt, solange die Seite der Anschleichenden nicht eingeht. Das ist eine spätere technische Voraussetzung [T], kein Befund gegen .278.
