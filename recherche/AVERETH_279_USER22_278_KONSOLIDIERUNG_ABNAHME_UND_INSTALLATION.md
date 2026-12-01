# Avereth .279 – Korrekturen aus User22 und dem GPT-Diffreview .278: technische Abnahme und Installation

**30.11.2026.** Build `4.3.0-c.6.6.279` auf `experiment/211-openrouter-helper-single-runner`. Ausgangsstand ist .278 (Produkt `208b9b1d`, Branch-Kopf `d3887115`).

**Stände.**
- **Finales Produkt .279:** [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076), zugleich Branch-Kopf. Es enthält das abschließende Korrekturpaket nach dem unabhängigen GPT-Diffreview, GPT-279-01–06 (§9), mit Tests und Prüfwerkzeugen. Die Version bleibt `4.3.0-c.6.6.279`.
- **Vom GPT-Diffreview geprüfter Stand:** Produkt `fd1772a7`, Branch-Kopf `646f13ad` (nur Prüfwerkzeuge). §0–§8 beschreiben diese Abnahme; wo das Korrekturpaket etwas ändert, ist es dort vermerkt.
- **Auftrag:** „Avereth .279 – Konsolidierte Korrekturen aus User22 und GPT-Diffreview .278“, K1–K7, in fünf Teilpaketen umgesetzt, geprüft, committet und gepusht, danach gemeinsam abgenommen. Die B1/C-0-Architektur von .278 bleibt.
- **Grundlagen:** [User22-Erstreview](../testrun_10b/user-20261130-195255-277/REVIEW.md) · [Claude-Gegenreview User22](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Abnahme .278](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [E-Kalibrierung V2](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md) (ENT-187–194)
- **Diffs und Belege:** [Ordner abnahme_279](abnahme_279/README.md) mit Produktdiff, Test-/Werkzeugdiff, Kontextmessung, Simulationen und Bildern der Kampflinie.

**Rahmen.**
- Keine Providerrequests. Alle Prüfungen liefen offline, die Hostprüfungen mit Mockprovider in isolierten SillyTavern-1.19.1-Sandboxen (`/tmp/avereth-st-sandbox`).
- User22 auf .277 ist unberührt: keine persönliche Installation, Kampagne, Karte, kein Preset und kein Profil gelesen oder verändert. Die User22-Originale und -Reviews sind unverändert; zu PERFORMANCE.md gibt es einen eigenen [Korrekturhinweis](../testrun_10b/user-20261130-195255-277/KORREKTURHINWEIS_PERFORMANCE_279.md).
- Keine neuen Remote-Branches, keine Force-Pushes, kein Produktmerge nach main. Vor jedem Push wurde der Remote-HEAD geprüft. Die parallelen Forschungsaufträge F, I und J sind unberührt.
- Keine Save-Migration. Nicht enthalten, wie beauftragt: B Paket 2/3, C-1 bis C-3, soziale Haltung, neue Questfamilien, Weltanker, neue Dungeonetagen, E-NPC-Ausrüstung und -Wirtschaft, Ränge, Unikate, Prozentvergütung, Sprint, Bindung, Abfangen, allgemeine Performance.

**Diese technische Abnahme ist keine persönliche Spielfreigabe.** Der unabhängige GPT-Diffreview von `fd1772a7` ist in §9 abgearbeitet. Ein Diffreview des Korrekturpakets steht aus.

## 0. Ergebnis in Kürze

**Technisch abgenommen.** K1–K7 sind umgesetzt oder geprüft. Jede neue Verhaltensprüfung schlägt auf .278 fehl und besteht auf .279 (§3). GPT-278-01, -02 und -04 sind bestätigt, GPT-278-03 ist für die Kampfgeschichte bestätigt und für den Vergütungsanteil widerlegt (§2.6).

**Korrekturpaket nach GPT-Diffreview .279 (§9).** Alle sechs Befunde GPT-279-01–06 sind bestätigt, GPT-279-05 Fall 2 nur für eine Reihenfolge des Berichts. Alle sind in `eddeb001` korrigiert; jede neue Prüfung ist auf `fd1772a7` rot. Node-Suite 3971/3971, Replay unverändert eingeordnet, Hostprüfung der passiven Kampflinie `line279` 45/45.

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (Produkt `fd1772a7`) | 3963/3963 (§4.1) |
| Node-Suite (finales Produkt `eddeb001`) | 3971/3971 (§9) |
| Replay: zehn Läufe gegen die Baseline .126 (`npm run replay:check`) | 2235 Fälle, 1473 abweichend, alle abgenommen, 0 offen; .279 ordnet 120 Datensätze neu ein (§4.1) |
| Gezielte Host-Smokes (SillyTavern 1.19.1, isoliert) | 12 Modi bestanden, darunter `line279` 44/44 und `campaign279` 52/52; `standard` 392/398: die fünf bekannten veralteten NPC-Prüfungen und eine Prüfung, die K1.2 folgt und im Modul nachgeprüft wurde (§4.2) |
| Neue Mock-Kampagne auf .279 (`campaign279`) | 52/52 (§4.3) |
| Kampflinie im Host (`line279`) | 44/44 (§4.3) |
| Zielwahl: gezielte Simulation (23 Szenarien × 60, .278 gegen .279) und E-V2-Kandidatenetagen (72 Zellen × 40) | Verfolgung ohne Angriff entfällt; Last trägt der Begleiter; Kandidatenetagen unverändert (§2.3) |
| Prompt- und Kontextmessung über 1070 Züge | Engineblock im Mittel +0,1 Tokens (Begleiterszenen +13,7), keine Pflichtangabe verdrängt; Narratorvertrag +110, Planner +81, Extractor +71 Tokens; keine zusätzlichen Modellaufrufe (§4.4) |

## 1. Commits

| Commit | Inhalt |
|---|---|
| `df290e23` | P1 · K1 Namensquellen: ein Quellenmodell, enge Lesart des Extractors, Namenswissen im Begleiterblock |
| `a03a2765` | P2 · K2 Partyverhandlung, K5 Kontinuität (M36, M54, gehender Begleiter) |
| `5fbb0e0c` | P3 · K3 Zielwahl nach tatsächlicher Reichweite |
| `2418e6aa` | P4 · K4 Kampflinie im HUD, „Taktik anfragen“ im Aktionsentwurf, Host-Smoke `line279` |
| `8ccd337b` | P5 · K6 GPT-278-01–04, K7 |
| `fd1772a7` | Build 4.3.0-c.6.6.279: Version und Vertragsrevision (**Produkt .279**) |
| `b3ab8014` | Prüfwerkzeuge .279: neue Mock-Kampagne `campaign279` |
| `646f13ad` | Prüfwerkzeuge .279: Hostprüfung pilot01 K8 folgt K1.2 (§4.2) (Branch-Kopf zum GPT-Diffreview) |
| [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076) | Abschließendes Korrekturpaket GPT-279-01–06 mit Tests und Hostprüfung (§9) (**finales Produkt .279 und Branch-Kopf**) |

**Versionen.**

| Stelle | Wert |
|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.279` |
| `NARRATOR_CONTRACT_REVISION` und Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.279`; neu ist der Absatz PARTY TALK (§2.2) |
| Extractor | `extract-5.29` |
| Delta-Vokabular | `delta-1.18` |
| Planner-Vokabular | `cmd-1.9` (Schema unverändert; nur die Zusammenfassung von `party` ist neu gefasst) |

## 2. Umsetzung je Punkt

<a name="k1"></a>
### 2.1 K1 – Erste Erfassung, Identität und Namenswissen (M8, M10, M12, M24, M50, M52)

- **K1.1 Ein Quellenmodell.** `pcNameSourceCheck` (`src/knowledge.js`) prüft jeden Weg gleich: eigene Worte Alarics, die Rede eines anwesenden Kenners, ein gelesenes Dokument (`read:<Dokument>`), bestehendes Wissen. Keine Quelle sind ein schweigend anwesender Kenner, eine nur erwähnte oder getragene Plakette und ein Dokument im Inventar, das niemand liest. Ein Dokument scheitert nicht daran, dass es kein Sprecher ist. Sprecherzuordnung satzweise: Ein Rollenwort wie „Guild“ in „Guild plate“ ist kein Sprecher.
- **K1.2 Extractor.** Meldet er die lernende Person versehentlich als Subjekt ihres Namens („Alaric“ als Name der Person), liest `readAsMeant` das eng als gemeint; der Name einer Person, die selbst Alaric heißt, bleibt unberührt. Keine erfundene Quelle, keine allgemeine Lockerung, kein Reparaturaufruf; ein harmloser Fehler verwirft nicht mehr die ganze Personenerfassung. Regel 11 nennt die Quellen ausdrücklich (`delta-1.18`, `extract-5.29`).
- **K1.3 Kontinuität.** Ein gelernter Name bleibt in Karten, Erinnerungen, `#npc` und im Begleiterblock („knows him as …“ oder „does NOT know his name“). Partyzugehörigkeit verleiht keinen Namen.
- **User22-Originale nachgespielt** (Laufzeitpfad mit echter Schemaprüfung): Schreiber M8 `told:pc`; M10 kannte ihn schon; Wirt M24 und Maren M52 lesen die Plakette. Beobachtung: Die alte M12-Antwort legt nach der M8-Korrektur eine zweite Person neben dem namenlosen Schreiber an; das ist ein Nachspiel-Artefakt der älteren Antwort.
- **Angepasste Tests mit Begründung:** r277_names (M14: schweigender Schreiber ist keine Quelle; Plakette nur gelesen), pilot01 K8-1, c278_npc G-05, regressions_0928, v4_extract, fixes_4_1_5, fix183_e3_v1, fix144_finance. Sie hatten die beseitigten Stellvertreterbelege vorausgesetzt.

<a name="k2"></a>
### 2.2 K2 – Partyverhandlung (M16–M19)

- **K2.1** `unsupportedShare` (`src/party.js`) erkennt nicht buchbare Anteile: Zahlenpaare außer 50:50 und Uhrzeiten, Wortpaare außer fifty-fifty, Prozente, Drittel bis Fünftel. Ein Angebot damit wird als `party_share` abgelehnt; die Engine sagt dem Erzähler „PARTY DISCUSSION — "Sixty-forty" is a share the engine cannot book … nothing was agreed or booked, the talk stays open“, die Zugkarte zeigt „Anteil wie 60:40 ist nicht buchbar“. Eine schon offene Abrede mit solchem Text wird nie angenommen; Alarics eigenes solches Angebot bleibt Gespräch. Feste Gebühr und halbe Auszahlung buchen wie bisher. Keine Prozentarchitektur.
- **K2.2** Sein Gegenvorschlag des gewöhnlichen gleichen Anteils („split fifty-fifty and we can team up“, M17) ist die gewöhnliche Einladung (`ordinaryEqualSplit`). Die Person entscheidet über den bestehenden Entscheidungspfad selbst; `#party invite` ist nicht nötig. Bis .278 scheiterte der Vorschlag an der Sonderabrede. Ein Gegenanteil in einer Antwort ist keine Annahme.
- **K2.3 Sprechervertrag.** Der Narratorvertrag (Absatz PARTY TALK) verlangt den Namen des Sprechers im Absatz seiner Worte; ein Nicken oder die Reaktion auf seine Taktikworte ist keine Zustimmung. Die Engine erkennt den Rufnamen („Dole said“ für Dole Merrow), solange niemand sonst hier ihn trägt. Ein Redebegleitsatz mit Pronomen gilt der zuvor genannten Person, nicht dem nächsten Namen im Satz. Fremde Zustimmung und Pronomen über Absätze hinweg buchen nichts.

<a name="k3"></a>
### 2.3 K3 – Zielwahl nach Reichweite

- **K3.1/K3.2** `lineTarget` (`src/party_line.js`) erhält `reaches`. `reachesThisTurn` (`src/combat.js`) prüft mit der Legalität des Produkts: den Angriff, den der Akteur wählen würde (`npcAttackSkill`: bekannte Fähigkeiten, Waffe, Munition, Ressourcen; die natürliche Attacke einer Kreatur), nach höchstens seinem einen Schritt, als `attackAction(…, {validateOnly})` auf einer Kopie der Linie mit Rand, Deckung, Beziehung, Reichweite und Kontakt. Kein Würfel, keine Ressource, keine Bewegung (Test).
- **Regel:** Ein unerreichbarer letzter Angreifer weicht einem erreichbaren Gegner: zuerst dem jüngsten anderen Angreifer, sonst dem nächsten. Ist keiner erreichbar, verfolgt der Akteur den letzten Angreifer wie bisher. Unverändert bleiben erklärtes Ziel, Schutz einer Person, die instinktive ENGAGED-Ausnahme, neutrale und geschützte Paare, volle Deckung, Flucht und Aufgabe, Initiative und Aktionsökonomie.
- **K3.3** Kein Sprint, keine Gelegenheitsangriffe, keine Nahkampfbindung, kein Abfangen; Flame Lance, Arcane Wave, Schaden, Aktionsökonomie, XP und PP unverändert.
- **Die User22-Kämpfe durch das Produkt nachgespielt** (ohne Modell):
  - Kampf 3, M43 und M45: Der Chief schlägt in Runde 2 und 3 den angrenzenden Dole, statt dem Mage nachzugehen (bis .278 „move closer“).
  - Kampf 1, M25: Goblin B bleibt an Dole.
  - M27: Ein Gegner, der seinen letzten Angreifer nach einem Schritt erreicht, greift ihn an; Dole ohne erreichbaren Gegner rückt nach.
- **K3.4 Simulation** über die echten Produktpfade (V2-Bibliothek der E-Kalibrierung), je Szenario 60 Läufe, dieselben Seeds auf .278 und .279 ([Skript und Daten](abnahme_279/sim/README.md)). Werte „.278 → .279“, gleiche Werte einmal:

| Szenario | Sieg % | Begleitertod % | PC-LP-Verlust % | Begleiter-LP-Verlust % | Gegnerzüge auf PC | auf Begleiter | nur Bewegung (davon PC direkt vor Gegner) |
|---|---:|---:|---:|---:|---:|---:|---:|
| Original Chief (Mage L2 + Krieger L2 vorn, Chief L7 elite), Kiting | 100 | 0 | 0 | 22 → 70 | 0 | 60 → 207 | 120 → 0 (120 → 0) |
| dasselbe, Stehen | 100 | 0 | 57 | 22 | 120 | 60 | 60 (60) |
| zwei Goblins (L2/L3, SHORT/MEDIUM), Kiting | 100 | 0 | 0 | 24 → 26 | 0 | 200 → 231 | 87 → 60 (54 → 27) |
| dasselbe, Stehen | 100 | 0 | 5 | 24 | 28 | 198 | 88 (56) |
| Wolf L4 (instinktiv), Kiting | 100 | 0 | 0 | 7 | 0 | 60 | 0 (0) |
| drei Goblins, Kiting | 100 | 0 | 0 | 39 → 41 | 0 | 408 → 449 | 101 → 60 (68 → 29) |
| Mage allein gegen Chief | 0 | 0 | 100 | 0 | 240 | 0 | 0 (0) |
| Mage allein gegen Goblin L3, Kiting | 100 | 0 | 27 | 0 | 120 | 0 | 0 (0) |
| dasselbe, Stehen | 100 | 0 | 27 | 0 | 120 | 0 | 0 (0) |
| Mage allein gegen zwei Goblins | 100 | 0 | 62 | 0 | 300 | 0 | 60 (60) |
| Chief-Start MEDIUM, Kiting | 100 | 0 | 0 | 22 → 70 | 0 | 60 → 208 | 180 → 60 (180 → 60) |
| Chief-Start LONG, Kiting | 100 | 0 | 0 | 0 → 51 | 0 | 0 → 149 | 180 → 60 (180 → 60) |
| Goblin + Goblin-Schamane (Fernkampf MEDIUM) | 100 | 0 | 0 | 38 → 42 | 0 | 193 → 227 | 62 → 30 (62 → 30) |
| Mage allein gegen Schamanen | 100 | 0 | 27 | 0 | 120 | 0 | 0 (0) |
| Person als Gegner (Bandit L4) | 100 | 0 | 0 | 23 → 42 | 0 | 60 → 108 | 2 → 0 (2 → 0) |
| Person mit Bogen (Jäger L4, MEDIUM) | 100 | 0 | 22 | 0 | 60 | 0 | 60 (60) |
| zwei Banditen L3 | 0 | 0 | 0 | 20 → 30 | 0 | 60 → 92 | 0 (0) |
| Begleiter mit „Person schützen · Alaric“ | 100 | 0 | 0 | 22 → 67 | 0 | 60 → 201 | 120 → 0 (120 → 0) |
| zwei Goblins, Begleiter mit Zielvorgabe | 100 | 0 | 0 | 24 → 29 | 0 | 199 → 267 | 120 → 60 (58 → 29) |
| Mage mit 10 MP (Ressourcenmangel) | 100 | 0 → 53 | 11 → 0 | 22 → 98 | 23 → 0 | 60 → 313 | 203 → 31 (203 → 31) |
| Krieger + Krieger gegen Chief | 100 | 0 | 58 | 49 | 160 | 135 | 0 (0) |
| Schurke + Krieger gegen Chief, Kiting | 63 | 0 | 77 | 37 | 173 | 102 | 113 (84) |
| dasselbe auf L4 | 100 | 0 | 0 | 23 → 43 | 0 | 86 → 178 | 84 → 0 (60 → 0) |

„Mage allein gegen Chief“: der Mage stirbt in allen Läufen auf beiden Ständen (LP-Verlust 100 %).

- **Lesart.**
  - Die Verfolgung ohne Angriff entfällt, wo ein anderer Gegner erreichbar ist (Chief 120 → 0). Was bleibt, ist der erste Anmarsch aus MEDIUM/LONG und der Fall, dass keiner erreichbar ist.
  - Die Last trägt der Nahkampfbegleiter: Angriffe auf ihn im Chief-Duo 60 → 207, LP-Verlust 22 → 70 %. In den Läufen stirbt er nicht, außer wenn der Mage kaum Mana hat (10 MP): dann stirbt der Begleiter in 53 % der Läufe; bis .278 lief der Chief dem Mage nach. Das ist der Preis der beschlossenen Mindestkorrektur, keine Balanceentscheidung (Beobachtungspunkt §6).
  - Fernkämpfer behalten ihren Fernangreifer (Jäger mit Bogen unverändert 60 Angriffe auf Alaric). Instinktive Tiere bleiben, wie sie waren (Wolf unverändert). Solo-Kämpfe ändern sich nicht, weil Alaric das einzige Ziel ist.
  - In Läufen, in denen Alaric direkt vor dem Gegner handelt, lag fast die ganze reine Bewegung; sie sinkt dort am stärksten.
  - „Zwei Banditen“: Sieg 0 % auf beiden Ständen ist ein Messartefakt des Szenarios (eine Person ergibt sich oder flieht und zählt nicht als besiegt), kein Unterschied der Stände.
- **E-V2-Kandidatenetagen** ([`run_calib.mjs` F_party](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/run_calib.mjs), Gruppen aus 3–4, Wolfsklamm, Goblinfeste K2, Gruft K2, F_K/F_H, K und K0): alle 72 Zellen mit je 40 Expeditionen byte-gleich zwischen .278 und .279. Unter den Klassenstrategien der Kandidaten greift `reach` nie ein; seine Wirkung bleibt auf Lagen mit Hinterlinie und Kiting begrenzt. Keine Neukalibrierung nötig.
- **Verbleibendes Kiting und spätere Varianten.** Allein bleibt Kiting wirkungslos (Gegenreview). In der Gruppe steht jetzt das natürliche Bild „Nahkämpfer vorn, Zauberer hinten“. Wer Nahkämpfern gegen einen kitenden Mage „eine Chance“ geben will, entscheidet U2/U3 des Gegenreviews: Sprint (zwei Schritte statt Schritt und vergeblichem Angriff), Nahkampfbindung (ohne Sprint wirkungslos) oder Abfangen über „Person schützen“ (neue Regel, größerer Aufwand). Nichts davon ist in .279.

<a name="k4"></a>
### 2.4 K4 – Kampflinie und Taktik

- **K4.1 Kampflinie** (`src/ui/model/combat_line.js`, `src/hud.js`, `style.css`). **Seit `eddeb001` (GPT-279-06, ENT-310) eine passive Übersicht; die hier zuerst abgenommene Kartenansicht ist ersetzt (§9).**
  - Eine dünne waagerechte Spur mit sieben Punkten, je mit dem Band zu Alaric in kleiner Schrift.
  - Je Figur eine kleine Marke in Farbe und Form ihrer Seite: Alaric goldene Raute, Begleiter grüner Kreis, Gegner roter Quadrat, andere grauer Kreis. Der Name steht unter dem Punkt.
  - Mehrere Figuren auf einem Punkt: Marken nebeneinander, Namen untereinander in derselben Reihenfolge.
  - Wo jemand vor seiner Bewegung seit Alarics letzter Aktion stand: nur ein blasser gestrichelter Ring ohne Namen. Darunter klein „Since your last action: … (moved, no attack)“.
  - Keine Knöpfe, keine HP. Die Zielwahl bleibt bei der Tabelle und der Fähigkeitenzeile; die gewählte Person wird in der Linie hervorgehoben (Ring um die Marke, Name unterstrichen). Die Reichweite der gewählten Attacke färbt die Spur dort golden.
  - Schmal (Kampfpanel unter 440 px): dieselbe Linie in kleinerer Schrift; Namen brechen unter ihrem Punkt um, nichts läuft seitlich über. Unter jedem Band zu Alaric steht in der Tabelle weiterhin das Band zum gewählten Ziel.
  - Positionen sind `enc.line.x`; jedes Band kommt aus `lineBand` (auch das Band zwischen je zwei Figuren, als Daten im Panel). Die Anzeige misst nichts selbst. `combat_line.js` ist unverändert das Datenmodell.
- **K4.2 „Taktik anfragen“ im Aktionsentwurf** (`src/ui/model/tactic_ask.js`, `src/action_composer.js`).
  - Dieselben Anfragen wie im Party-Reiter (`tacticOptions`, `#party tactic`). Kein Freitext, keine Gratisaktion: Im Kampf ist die Anfrage Alarics Zug (Abwarten). Eine entworfene Attacke wird vorher sichtbar verworfen („Statt der Aktion fragen“), nie mitgeschickt.
  - Die Person entscheidet selbst. Nichts behauptet Zustimmung vor der gebuchten Antwort.
  - „Person schützen“ lautet jetzt „(greift an, wer diese Person trifft; fängt keine Angriffe ab)“. Natürliche Taktikrede läuft wie bisher über Planner und `party coordinate`.
- **Bilder** aus dem Host (isolierte SillyTavern 1.19.1, User22 M43 gespielt). **Aktuell, passive Linie (`eddeb001`):** [breit, Palisade Chief gewählt, Reichweite der Flame Lance](abnahme_279/bilder/line279_passiv_desktop.png) · [schmal, 390 px](abnahme_279/bilder/line279_passiv_phone.png). **Ersetzte Kartenansicht (`fd1772a7`):** [breit](abnahme_279/bilder/line279_desktop.png) · [schmal](abnahme_279/bilder/line279_phone.png) · offline [M43 breit](abnahme_279/bilder/line_44_desktop.png) · [M43 in ST-Spaltenbreite](abnahme_279/bilder/line_44_st.png) · [M25, Goblin B „moved, no attack“](abnahme_279/bilder/line_26_desktop.png).

<a name="k5"></a>
### 2.5 K5 – Kleinere Kontinuität

- **K5.1 (M36):** `combat_truth` liest „cut down the staggered survivor himself“ als Überlebenden dieses Kampfes, nicht als Gefallenenart „survivor himself“. Die Erinnerung bleibt; falsche Zählungen bleiben abgelehnt.
- **K5.2 (M54):** Ein Sprecher, der zu Beginn der Antwort anwesend war und in ihr geht, behält, was er vor dem Gehen sagt. Das gilt unabhängig von der Reihenfolge im Bericht, aber nichts danach. Anwesenheit am Anfang allein ist keine Quelle. Doles Angebot an der Tür ist gebucht.
- **K5.3:** Ein erzählter Ortswechsel ist kein Austritt. Der Begleiter bleibt Mitglied, steht in der Partyübersicht als `NOT PRESENT (last seen at …)` und im Begleiterblock als AWAY, auch beim Rufnamen. Seine eigene Austrittserklärung wird gebucht. C-0 behandelt Abwesende nicht als anwesend.
- **K5.4:** Beute-Prosa, vertauschte Waffen, Chief-Beschreibung, Doles Lebensumstände und die Reisezeit liegen nicht auf den geänderten Pfaden. Sie bleiben unverändert Beobachtungspunkte (§6).

<a name="k6"></a>
### 2.6 K6 – GPT-Diffreview .278: bestätigt oder widerlegt

| Befund | Ergebnis | Korrektur und Beleg |
|---|---|---|
| **GPT-278-01** Reisehalt auf bereits begonnener Reise | **bestätigt** | Steht Alaric schon auf der Straße (`roadWindow === startAt`) oder beginnt die Etappe in einem Dungeon, griff die Sperre nicht: Die Ankunft am Ziel wurde trotz Halt gebucht. Der Halt gehört jetzt zum unterbrochenen Schritt (`go.halt`): keine Ankunft an seinem Ziel oder dahinter, mit oder ohne neuen Durchgangspunkt. Ein vorher erreichter Ort, Stehenbleiben und erzwungene Bewegung bleiben. Tests: bereits auf der Straße, mehrere Schritte, Zwischenankunft, erzwungene Bewegung, Dungeonausgang (User20 M49 heute gespielt), Schutzfälle. |
| **GPT-278-02** Neuer NPC am Ausgangsort | **bestätigt** | Ein neu angelegter Anwesender ohne Ortsangabe galt allein als Unterwegs-Beleg; ein neuer Schreiber an der Halle wurde auf die Straße verschoben. Jetzt entscheidet die erzählte Chronologie: Unterwegs nur, wenn der Satz, der ihn nennt, den Weg erzählt oder die Antwort Alaric vorher unterwegs zeigt und noch nicht ankommen lässt. Ein Schritt mit Ortsangabe am Ziel ist dort. Tests: neu am Ausgangsort, unterwegs, am Zielort (vor und nach der Ankunft gemeldet), ohne Ortsangabe, korrekt erzählte Weiterreise; keine neue Bestätigungspflicht. |
| **GPT-278-03** Perspektive der gemeinsamen Kampfgeschichte | **bestätigt** für die Kampfgeschichte, **widerlegt** für den Anteil | Der Kampfdatensatz hält fest, wann jede Person dabei war: `fate_at`, `when`, Eintritt in einen laufenden Kampf `joined_log`. `sharedHistory` gibt einer Person nur, was in ihre eigene Teilnahme fällt (spät eingetreten, früh geflohen, gestorben). Alaric sieht seinen Teil. Ältere Datensätze lesen sich wie bisher. Der in der Spieleransicht gezeigte eigene Anteil ist stets eine Zahlung, die Alaric persönlich geleistet hat (`payClaim`: nur an Anwesende, von ihm); dazu ein Schutztest. Keine zweite Gedächtnisdatenbank. |
| **GPT-278-04** Chronologieprüfung in `b278_travel` | **bestätigt** (Testschwäche), Produktverhalten richtig | Die Oder-Bedingung galt immer, sobald `pulse.rolled` existierte. Ersetzt durch Prüfungen von Autorität und Wirkung: Die Entscheidung gehört der Etappe (`leg`, getroffen am Ausgangsort, vor der Bewegung). Dieselbe Nachricht mit Halt bucht keine Reservierung, kein Torangebot, keine Falle und keinen späteren Schritt; ohne Halt geht der spätere Schritt weiter. Die nicht unterbrechende Entscheidung wird danach als Diagnose gespeichert, ohne falsche mechanische Chronologie. |

**Nebenbefund aus GPT-278-01:** UI-1 Fall 45 spielt einen .270-Zug mit heutigem PULSE nach. Dabei fällt auf der Etappe aus den Catacombs ein Halt. Die alte Antwort lässt Alaric trotzdem die Halle erreichen; .278 buchte das, .279 lehnt es ab. Der Fall prüft das Würfeln der Falle; er läuft nun auf der ruhigen Straße des Originals, und der Dungeonausgang ist als eigener GPT-278-01-Test aufgenommen.

<a name="k7"></a>
### 2.7 K7 – Wachprüfung

Die Wachprüfung vor der Narration mit dem festen Gegenwert `moderate` und das auf das Gefahrenfenster begrenzte `unseen` sind unverändert. Wechselwirkungen geprüft: `b278_camp` vollständig grün; die Zielwahl nach Reichweite gilt in einem Hinterhalt wie in jedem anderen Kampf; der Halt von GPT-278-01 betrifft nur Reiseschritte. Keine neue Heimlichkeits- oder Hinterhaltsmechanik.

## 3. Rot/Grün

Neue Prüfdateien, auf .278 (`d3887115`) gegen .279:

| Datei | Tests | rot auf .278 | Schutzfälle (auf beiden grün) |
|---|---:|---:|---:|
| `tests/v4/k279_names.test.js` (K1) | 17 | 11 | 6 |
| `tests/v4/k279_party.test.js` (K2, K5) | 10 | 9 | 1 |
| `tests/v4/k279_reach.test.js` (K3) | 8 | 5 | 3 |
| `tests/v4/k279_line.test.js` (K4) | 4 | 4 (Modell neu) | – |
| `tests/v4/k279_gpt278.test.js` (GPT-278-01–03) | 10 | 8 | 2 |
| `tests/v4/b278_travel.test.js` (GPT-278-04, verschärfter Fall) | 1 | – | grün auf beiden: Testschwäche, Produkt richtig |

Korrekturpaket GPT-279-01–06, auf `fd1772a7` gegen `eddeb001` (§9):

| Datei | Tests | rot auf `fd1772a7` | Schutzfälle |
|---|---:|---:|---|
| `tests/v4/k279_gpt279.test.js` (GPT-279-01–05) | 8 | 8 | im eigenen Schutztest GPT-279-01: gewöhnliche Einladung, fifty-fifty, halbe Auszahlung, feste Gebühr auf beiden grün; sein Gegenvorschlag rot (Nebenbefund, §9). In den Tests GPT-279-02–05 eingebettet |
| `tests/v4/k279_line.test.js` (GPT-279-06, HUD-Test angepasst) | 4 | 1 (Linie ohne Knöpfe und HP) | Modell, Bänder, Bewegung, Taktikdialog unverändert grün |

Fixtures: die User22-Originale (`tests/v4/fixtures/user22_277.jsonl.gz`, SHA-256 des Chats wie im Manifest) und die Rohantworten des Extractors aus dem ST-Log.

## 4. Durchgeführte Prüfungen

### 4.1 Node und Replay

- **Node-Suite:** 3963/3963 auf dem Produkt `fd1772a7`; 3971/3971 auf dem finalen Produkt `eddeb001` (§9).
- **Replay** (`npm run replay:check`, zehn Läufe gegen die Baseline .126): 2235 Fälle, 1473 abweichend, alle mit exakter Ausgabe abgenommen, 0 offen. `tests/replay/accepted_r279.json` (erbt `accepted_r278.json`) ordnet 120 Datensätze neu ein, jeden mit entfernter Differenz geprüft:
  - **8 Protokoll, K1:** die als Subjekt gemeldete lernende Person wird als gemeint gelesen; `identity_subject` entfällt, wo die Person den Namen schon kannte; ohne Quelle weiterhin abgelehnt; Lesen als `read:obj…`.
  - **112 Protokoll, GPT-278-03:** Kampfdatensätze tragen die neuen Felder `fate_at`, `when`, `joined_log`; kein Schicksal, keine Buchung und kein anderes Ereignis ändert sich.
  - K2, K3, K4, K5 und GPT-278-01/02/04 ändern keinen Datensatz dieser Läufe.
  - **Korrekturpaket GPT-279-01–06:** ändert keinen Datensatz; auf `eddeb001` weiterhin 2235 Fälle, 1473 abweichend, alle abgenommen, 0 offen.

### 4.2 Host (SillyTavern 1.19.1, isolierte Sandboxen, Mockprovider)

| Modus | Ergebnis | Anmerkung |
|---|---|---|
| `line279` (neu) | 44/44; auf `eddeb001` 45/45 | Kampflinie, Markierung, schmale Ansicht, Taktikdialog mit Zusage und Absage, Neuladen (§4.3); auf `eddeb001` die passive Linie (§9) |
| `campaign279` (neu) | 52/52 | neue Mock-Kampagne (§4.3) |
| `standard` | 392/398 | fehlgeschlagen: die fünf bekannten veralteten NPC-Prüfungen (`npc169_metAsked`, `npc169_metNarratorArrivalCards`, `npc169_leftNotEntered`, `npc169_stoodLeftNotEntered`, `npc172_arrivalCard`; wie .276/.278) und `pilot01_k8NoPcNameOnCarter`. Die letzte erwartete noch die Ablehnung `identity_subject`, die K1.2 durch die enge Lesart ersetzt; der Fuhrmann trägt weiterhin keinen Namen Alarics. Angeglichen in `646f13ad` wie ihr Node-Gegenstück |
| `user07_world` (enthält `pilot01`) | 78/78 | Nachprüfung der angeglichenen pilot01-Prüfung |
| `campaign278` | 53/53 | Mock-Kampagne .278 unverändert bestanden |
| `party217` | 67/67 | mit den archivierten User13/14-Chats (`AVERETH_USER13_CHAT`, `AVERETH_USER14_CHAT`); ein erster Lauf ohne diese Pfade brach vor der ersten Prüfung ab. Enthält die Taktikanfrage im Party-Reiter mit der neuen Beschreibung von „Person schützen“ |
| `travel271` | 53/53 | Wege & Ziele, Reiseentwurf |
| `fix276` | 68/68 | Tasten, Doppelklicks, zweite Schritte der Party, Zugkarte |
| `people275` | 48/48 | Personenkarten |
| `hub272` | 48/48 | zentraler Aktionsbereich |
| `host_contract` | 46/46 | Hostvertrag über die Grundzüge |
| `ops273` | 75/75 | Aufträge, Brett, Rast, Inventar, Boden |
| `growth274` | 52/52 | Charakterreiter, Zahlungskarte, Dungeonkarte |

Vor dem Lauf `npm run smoke:st:check`: Node, git, npm, Ports, Playwright, Chromium und Sandbox in Ordnung.

### 4.3 Neue Mock-Kampagne und Kampflinie im Host

**`campaign279` (52/52)**, eine neu begonnene Kampagne, gespielt wie ein Spieler sie spielt:
- **Gilde, K1:** „I'm Alaric. Register me …“: Der Schreiber lernt den Namen von ihm (`told:pc`). Hild steht dabei und hört ihn selbst; sie lernt ihn ebenfalls aus seinen Worten, nicht aus der Plakette.
- **Sechzig-vierzig, K2:** Hilds Angebot wird `party_share`; die Zugkarte meldet den nicht buchbaren Anteil, nichts ist offen.
- **Fifty-fifty, K2:** „Split fifty-fifty and we team up“ ist die Einladung, die sie selbst annimmt; gewöhnliche Abrede.
- **Reise, GPT-278-02 mit B1:** Ein neuer Lehrling spricht ihn an der Tür an und bleibt an der Halle. Spuren unterwegs; Ankunft in derselben Antwort.
- **Kampf, K3/K4:** Mit ihr in die Catacombs; Kampf über den Aktionsentwurf („Kampf beginnen“, Fähigkeit, Ziel, senden). Linie im Panel mit Hild und den Gebeinen; „Taktik an Hild …“ im Entwurf. HUD-Züge ohne Plannerruf; der Kampf läuft über das Panel bis zum Ende, der Kampfdatensatz trägt die Teilnahmespannen.
- **R-01:** Speichern, Neuladen, Fortsetzung, Swipe, zurück, erneutes Neuladen: gleicher Zustand, Projektion verifiziert.
- **Modellaufrufe** je erzähltem Zug: plan, narrator, extract. Bei der Einladung zusätzlich `party_decision`. HUD-Züge nur narrator und extract.

**`line279` (44/44 auf `fd1772a7`, 45/45 auf `eddeb001`)** auf dem echten User22-Kampf (bis M42 der Originalchat, dann seine HUD-Aktion M43 von .279 gespielt). Die Punkte „Linie“ bis „Schmal“ gelten seit `eddeb001` für die passive Linie (§9):
- **K3 live:** In Runde 2 schlägt der Chief Dole.
- **Linie:** sieben Punkte mit `custom-`-Klassen und Daten nach dem Sanitizer des Hosts; je Figur eine Marke und ein Name (Alaric, Dole, Palisade Chief); kein Knopf und keine HP in der Linie.
- **Markierung:** Ziel mit dem Knopf der Tabelle gewählt; Marke und Name des Chiefs in der Linie hervorgehoben, Dole nicht. „to Palisade Chief: ENGAGED“ unter Doles Band; Flame Lance färbt die Spur bis LONG. Kein Modellaufruf, kein Zustandswechsel.
- **Schmal (390 px):** dieselbe Linie sichtbar, kein seitlicher Überlauf, Hervorhebung erhalten, Tabelle mit Band zum Ziel.
- **Dialog, Zusage:** „Statt der Aktion fragen“ bucht Abwarten statt der entworfenen Attacke, `party_decision` → narrator → extract, Dole schützt Alaric, Entwurf entfernt.
- **Dialog, Absage:** Ablehnung bucht nichts.
- **Neuladen:** gleicher Zustand.

### 4.4 Prompt- und Kontextmessung, Modellaufrufe

[`tools/context_measure.mjs`](abnahme_279/kontextmessung_278_279.json) über 1070 Züge (Replaykorpus und User21-Chat):
- Engineblock des Narrators im Mittel +0,1 Tokens, Median 0, Maximum +23.
- Nur Begleiterszenen ändern sich (+13,7 im Mittel: Namenszeile K1.3).
- Kein Abschnitt neu verdrängt, keine Pflichtangabe verdrängt.

| Prompt | .278 | .279 | Δ |
|---|---:|---:|---:|
| Narratorvertrag (Kartenbeschreibung) | 8850 | 8960 | +110 (PARTY TALK, Revisionszeile) |
| Planner-Systemprompt | 11228 | 11309 | +81 (`party`: gleicher Anteil, Gegenvorschlag, 60:40) |
| Extractor-Systemprompt | 12810 | 12881 | +71 (Regel 11, `party`) |

Keine neuen Modellaufrufe und keine neuen Zwecke. Die Taktikanfrage im Entwurf nutzt den bestehenden `party_decision`-Aufruf des Party-Reiters.

## 5. Geänderte und neue Tests (Übersicht)

**Neu:** `k279_names` (17), `k279_party` (10), `k279_reach` (8), `k279_line` (4), `k279_gpt278` (10); Replay-Liste `accepted_r279.json` (120) mit ihrem Test; Fixtures User22.

**Angepasst, jeweils mit Begründung am Test:**

| Bereich | Tests |
|---|---|
| K1 (Stellvertreterbelege entfernt; `delta-1.18`, `extract-5.29`) | r277_names, pilot01 K8-1, c278_npc G-05, regressions_0928, v4_extract, fixes_4_1_5, fix183_e3_v1, fix144_finance |
| GPT-278-04 | b278_travel (Chronologie über Autorität und Wirkung) |
| GPT-278-01 | ui1_scenarios Fall 45 (ruhige Straße des Originals) |
| Replay | replay.test.js (.279-Liste) |

**Korrekturpaket GPT-279 (`eddeb001`):** neu `k279_gpt279` (8); angepasst `k279_line` (HUD-Test: passive Linie, GPT-279-06); `line279` folgt der passiven Linie, Bilder in doppelter Pixeldichte; `campaign279` liest die Namen der Linie statt ihrer früheren Knöpfe (nicht erneut ausgeführt).

**Prüfwerkzeuge:** `line279` und `campaign279` neu; `run_c.mjs` und `isolated.mjs` um beide Modi ergänzt. Die Hostprüfung `pilot01_k8NoPcNameOnCarter` folgt K1.2 wie ihr Node-Gegenstück pilot01 K8-1: kein `identity_subject` mehr, der Fuhrmann trägt weiterhin keinen Namen Alarics.

Kein Test wurde abgeschwächt oder ohne sachlichen Grund umgestellt.

## 6. Beobachtungspunkte und Grenzen (für User23)

1. **Begleiterlast (K3).** Gegner bleiben am Nahkämpfer, der Mage hinten ist sicherer. Bei knappen Ressourcen des Mage stirbt der Begleiter deutlich öfter (Simulation 0 → 53 %). Beobachten, ob das gewollt wirkt; Sprint, Bindung oder Abfangen sind eigene Nutzerentscheidungen (U2/U3).
2. **Namenswissen (K1, GPT-279-02/03).** Ob der Extractor Quelle und `from` beim Lesen eines Dokuments richtig meldet. Ob Nebenfiguren den Namen nur aus einer gezeigten Quelle lernen. Ein Dokument trägt nur, was sein eigener Datensatz nennt (Name, Marken, Beschreibung; die Gildenplakette Alarics Namen). Ein Brief, dessen Text das Objekt nicht hält, gibt den Namen nicht. Zitate gehören dem Sprecher ihres Begleitsatzes: Ein Name hinter einem geschlossenen Zitat ohne Sprechverb ist kein Sprecher; ein Zitat ohne Begleitsatz in einem Absatz mit mehreren Personen bleibt ohne Sprecher.
3. **Partygespräch (K2).** Ob der Erzähler den Sprecher eines Angebots im selben Absatz nennt (PARTY TALK). Ob ein nicht buchbarer Anteil im Spiel als offenes Gespräch ankommt.
4. **Kampflinie (K4, GPT-279-06).** Lesbarkeit der passiven Linie in der eigenen Chatbreite, besonders gestapelter Namen und des blassen Rings an früheren Positionen. Ob die Hervorhebung des gewählten Ziels genügt. Ob die Taktikanfrage im Entwurf als eigener Zug verstanden wird.
5. **Neuankömmlinge unterwegs (GPT-278-02, GPT-279-05).** Die Chronologie liest englische Wegwörter des Erzählers („on the road“, „sets out“, „miles“). Erzählt eine Antwort den Weg ohne solche Wörter, bleibt ein Neuer ohne Ortsangabe am Abreiseort. Wörter der Bezeichnung des Neuen selbst („road guard“) zählen nicht als Weg. Wer erst nach dem Satz der Ankunft erzählt wird, steht am Ziel.
6. **Reisehalt (GPT-278-01).** Nach einem Halt auf einer Etappe aus einem Dungeon bleibt Alaric dort, wo der Bericht ihn zuletzt gültig hinbrachte. Ein eigener Haltepunkt außerhalb wird nur gebildet, wenn die Etappe in einer Stadt begann.
7. **Weiter offen aus User22 (K5.4):** Beute-Prosa gegen Besitz, vertauschte Waffen gleich beschriebener Gruppenmitglieder, verworfene Chief-Beschreibung (Pfad `across`), Doles Lebensumstände (C-0-Rollenschutz wirkt), Reisezeit 60 statt 185 Minuten (keine gespeicherte Routendauer).
8. **Wachprüfung (K7).** Gegenwert `moderate` und `unseen` bleiben vorläufig; ihre natürliche Bewährung steht aus.

## 7. Installation für den persönlichen Test User23 auf .279

Erst nach GPT-Diffreview und ausdrücklicher Freigabe. Eine laufende Kampagne auf .277 oder .278 wird auf .279 nicht fortgesetzt (Kanon §0); User23 beginnt eine **neue Kampagne**.

Gegenüber .278 werden **zwei Dinge ersetzt**: der Extensionordner und die Description der Avereth-Karte. Alles andere bleibt.

1. **Sicherung.**
   - Den Ordner `avereth-engine` der bisherigen Installation kopieren.
   - Die Kampagnenchats in SillyTavern exportieren.
   - Die **Description** der Avereth-Charakterkarte sichern.
2. **SillyTavern 1.19.1.** Unverändert.
3. **Extensionordner vollständig ersetzen.**
   - Den Ordner `avereth-engine` durch `avereth-engine/` aus `experiment/211-openrouter-helper-single-runner`, Stand [eddeb001](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076), ersetzen. Das ist das finale Produkt .279 mit dem Korrekturpaket GPT-279-01–06.
   - Nicht darüberkopieren, damit keine alten Dateien bleiben.
   - Geändert sind gegenüber .278:
     - `manifest.json`, `package.json`, `style.css`;
     - `content/commands.json`, `content/deltas.json`, `content/narrator/Avereth_Narrator_Contract_v4.txt` (Absatz PARTY TALK und Revisionszeile);
     - `src/action_composer.js`, `src/combat.js`, `src/context.js`, `src/delta.js`, `src/engine.js`, `src/hud.js`, `src/knowledge.js`, `src/party.js`, `src/party_line.js`, `src/util.js`;
     - `src/ui/model/turn_changes.js`; neu `src/ui/model/combat_line.js` und `src/ui/model/tactic_ask.js`;
     - `src/v4/combat_truth.js`, `src/v4/extract.js`, `src/v4/party_actions.js`, `src/v4/runtime.js`, `src/v4/world.js`.
   - `index.js`, `regex/`, Lorebook und Presets sind unverändert.
4. **Charakterkarte, Feld Description.**
   - Durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Die Revisionszeile lautet `Contract revision: 4.3.0-c.6.6.279`.
   - Neu ist nur der Absatz PARTY TALK. Ohne Ersatz meldet die Statuszeile einen veralteten Vertrag.
5. **Nicht ändern:** Preset, Lorebook (World Info „Avereth World Lore v0.14“), Regex, alle übrigen Kartenfelder, Hintergrundbilder.
6. **SillyTavern neu laden.** Die Statuszeile der Erweiterung zeigt `Avereth Engine 4.3.0-c.6.6.279 … narrator contract: current`.
7. **Neue Kampagne.** Die Avereth-Karte öffnen und über das Chatmenü einen **neuen Chat** beginnen; Klasse und Fähigkeiten wie gewohnt.
8. **Einstellungen:** keine neuen.
9. **Was im Spiel anders ist als in .278:**
   - **Namen:** Personen lernen Alarics Namen nur, wenn er ihn sagt, jemand Kundiges ihn ausspricht oder sie ein Dokument lesen; dabei stehen oder es nur erwähnen genügt nicht.
   - **Party:** 60:40 oder ein Prozentsatz bleibt Gespräch, nichts wird gebucht. „Fifty-fifty, gehen wir zusammen“ ist eine gewöhnliche Einladung, über die die Person selbst entscheidet.
   - **Kampf:** Gegner schlagen, wen sie in diesem Zug erreichen, statt dem Mage hinterherzulaufen; der Nahkampfbegleiter trägt mehr.
   - **Kampf-HUD:** Eine schmale passive Linie zeigt, wer wo steht, wer sich bewegt hat, das gewählte Ziel und die Reichweite; gewählt wird weiter in der Tabelle. Im Aktionsentwurf: „Taktik an … “; das Fragen ist der eigene Zug.
   - **Reise:** Ein Halt auf einer schon begonnenen Reise oder auf dem Weg aus einem Dungeon hält jetzt wirklich an. Wer vor dem Aufbruch an der Halle spricht, bleibt dort.
   - **Begleiter:** Wer in der Erzählung kurz weggeht, bleibt in der Party und gilt als abwesend.

**Zurück:** Den gesicherten Extensionordner und die gesicherte Description zurücksetzen, SillyTavern neu laden. Eine auf .279 begonnene Kampagne muss auf .278 nicht funktionieren.

## 8. Empfehlung

**Stand nach dem Korrekturpaket (`eddeb001`): technisch GO für den kurzen Diff- und Befundabgleich.** Danach folgen der gemeinsame Restauftrag aus dem [Fable-Code-Review §9](AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) und die Nutzerentscheidung über User23. Die Empfehlung zu `fd1772a7` lautete: technisch GO für den unabhängigen GPT-Diffreview; danach entscheidet der Nutzer über User23 und U2/U3 (Antwort auf Kiting in der Gruppe).

- K1–K7 sind umgesetzt oder geprüft; jede neue Verhaltensprüfung ist auf .278 rot und auf .279 grün.
- GPT-278-01 bis -04 sind ausdrücklich bestätigt oder widerlegt und, wo bestätigt, korrigiert.
- Die Node-Suite ist vollständig grün, der Replay vollständig eingeordnet, die gezielten Hostläufe bestehen.
- Eine neu begonnene .279-Kampagne läuft durch Gilde, Partygespräch, Reise, Kampf mit Linie und Taktikdialog, speichert, lädt, läuft weiter und übersteht eine Revision.
- Keine zusätzlichen Modellaufrufe, keine verdrängte Pflichtangabe.

Die endgültige Spielfreigabe erteilt der Nutzer.

<a name="gpt-279"></a>
## 9. Abschließendes Korrekturpaket nach dem GPT-Diffreview .279

**01.12.2026.** Auftrag „Avereth .279 – abschließendes Korrekturpaket nach unabhängigem GPT-Diffreview“. Geprüft gegen Produkt `fd1772a7` am Branch-Kopf `646f13ad`. Alle bestätigten Befunde sind gemeinsam in [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076) korrigiert. Das ist das **finale Produkt .279**, zugleich Branch-Kopf; die Version bleibt `4.3.0-c.6.6.279`. Diffs: [Produkt](abnahme_279/diff_279_gpt279_produkt.diff) (8 Dateien) · [Tests und Werkzeuge](abnahme_279/diff_279_gpt279_tests_werkzeuge.diff).

**Rahmen.**
- Keine Spielerweiterung, keine allgemeine Architekturarbeit, keine Prozentarchitektur, keine neue Reise- oder Wortliste.
- Kampfgeometrie, Bewegungsgrenzen, Reichweite und Kiting unverändert.
- Keine Provideranfragen. Keine neuen Remote-Branches, kein Force-Push.
- Persönliche Installation und Kampagne unberührt.
- Remote-HEADs vor der Veröffentlichung geprüft: Branch `646f13ad`, unverändert seit der Abnahme; main `259a7994`, mit dem Fable-Code-Review und ENT-305–318 seit dem Bericht vorgerückt.

### 9.1 Befunde

| Befund | Ergebnis | Ursache, Korrektur und Beleg |
|---|---|---|
| **GPT-279-01** Unbuchbare Anteile als gewöhnliche Einladung | **bestätigt** | „Sixty-forty and we team up“, vom Planner als `invite` gemeldet, hatte keinen Vorschlag (`proposal: null`). Die Anteilsprüfung lag nur am Angebotspfad, Dole trat zur gewöhnlichen Gleichteilung bei. Jetzt prüft `partyControl` (`party_actions.js`), den beide Rekrutierungspfade der Runtime durchlaufen (Plannerzug und HUD-Zug), vor jeder Partnerentscheidung und Buchung `invitationShare`. Unabhängig vom Untertyp wird ein nicht buchbarer Anteil als Gespräch gemeldet; keine Entscheidung, nichts offen. Maßgeblich ist das Zitat des Schritts, sonst die Nachricht. **Nebenbefund:** Sein Gegenvorschlag „Sixty-forty? No. Fifty-fifty and we team up“ wurde auf `fd1772a7` ebenfalls abgelehnt, weil die ganze Nachricht galt; jetzt gilt sein Zitat, eine gewöhnliche Einladung. Schutzfälle: gewöhnliche Einladung, fifty-fifty, halbe Auszahlung, feste Gebühr, unveränderte Annahme. |
| **GPT-279-02** Dokumente als Namensquelle | **bestätigt**, auch für den allgemeinen Lernpfad | Ein gehaltenes „Flame Lance manual“ galt als Quelle des vollen Namens, ebenso „Maren did not read the Flame Lance manual“. Derselbe Fehler lag im allgemeinen Lernpfad (`applyWorld`). Jetzt trägt ein Dokument nur, was sein eigener Datensatz nennt (`documentCarries`): die Gildenplakette Alarics Namen, jedes andere Dokument Name, Marken, Beschreibung, Text. Das Lesen muss als geschehenes Ereignis erzählt sein: der Satzteil des Lesers bis zum Dokument, geprüft durch `narratedEvent` (nicht verneint, geplant, erinnert oder Hörensagen). Der Lernpfad nutzt dieselbe Prüfung (`documentReading`). Schutzfälle: Plakette gelesen (Name und, über den Lernpfad, ihr Rang); „letter addressed to Alaric“ gelesen. Keine Dokumentdatenbank. |
| **GPT-279-03** Sprecherzuordnung | **bestätigt** | `speakerOf` nahm den ersten Namen nach dem Zitat im selben Satz: In „Maren whispered, ‚Alaric.‘ Dole looked startled.“ (und „… Dole said nothing.“) galt Dole als Sprecher. Jetzt ordnet `quotesIn` (`knowledge.js`) jedes Zitat zu: über seinen Begleitsatz davor (Komma oder Doppelpunkt) oder danach (offenes Zitat, die Sprechverben `SPEECH_TAG` aus `finance_evidence.js`), über den fortsprechenden Sprecher oder die eine Person des Satzes davor. Ein Name nach einem geschlossenen Zitat ist kein Begleitsatz. Schutzfälle im neuen Test: Begleitsatz danach (nach Komma; nach Ausruf mit Sprechverb), Handlungssatz davor, zwei Personen davor ergeben keinen Sprecher. Pronomen, Fortsetzung und Rückgriff auf den Absatz davor decken die bestehenden K1-Tests (`k279_names`, `r277_names`). |
| **GPT-279-04** Abschiedschronologie | **bestätigt** | `spokeBeforeLeaving` ließ jede Äußerung vor dem Gehen gelten: `"Good evening," Dole said. Dole walked out. "I will join tomorrow," Dole said.` galt als vor dem Gehen gesagt. Jetzt wird die gemeldete Aussage ihrem Zitat zugeordnet (mindestens zwei gemeinsame bedeutungstragende Wortstämme), und nur dessen Stelle zählt gegen den Abschied. Schutzfälle: die gemeldete Aussage vor dem Gehen gilt; nie Gesagtes gilt nicht. User22 M54, Doles Angebot an der Tür bei zuerst gemeldetem Abschied, bleibt gebucht (bestehender K5.2-Test in `k279_party`). |
| **GPT-279-05** Reisechronologie | Fall 1 **bestätigt**; Fall 2 **teilweise bestätigt** | (1) Ein neuer Schreiber spricht an der Halle vor dem Aufbruch, dann hält PULSE die Etappe: Der Haltepfad (`roadStop`) nahm jeden lokalen Neuen als Teil des Halts und setzte ihn auf die Straße. Er folgt jetzt der erzählten Chronologie: Wer vor dem Aufbruch erzählt wird, bleibt am Ausgangsort; die Reiter, die ihm den Weg verstellen, stehen auf der Straße. (2) „Alaric reaches Blackgate. A road guard greets him at the gate.“ ist nur falsch gebucht, wenn der Bericht die Wache vor der Ankunft meldet. Dann galt das Wort „road“ ihrer Bezeichnung als Wegwort, und sie stand auf der Straße. Mit der Ankunft zuerst war die Buchung schon richtig. Jetzt zählen die Wörter der Bezeichnung nicht als Weg, und ein Neuer, der erst nach dem Satz der Ankunft erzählt wird, folgt der Ankunft. In beiden Reihenfolgen steht die Wache in Blackgate. Reise-, Ankunfts- und PULSE-Schutz unverändert (Reiseregressionen 87/87). |
| **GPT-279-06** Kampflinien-UI | **bestätigt** (Nutzerentscheidung FV6, [ENT-310](../ideenregister/REGISTER.md#ent-310)) | Die Kartenansicht mit sieben Feldern, eigenen Zielknöpfen und HP ist durch eine kompakte passive Linie ersetzt (§2.4): Marken in Farbe und Form der Seite, Namen, Stapel verständlich, frühere Positionen nur als blasser Ring. Keine Knöpfe und keine HP in der Linie. Die Auswahl in der Tabelle hebt die Marke hervor (`data-line-id`, `data-line-chosen`), die Reichweite der gewählten Attacke färbt die Spur. Schmale Ansicht ohne seitlichen Überlauf. `combat_line.js` bleibt das Datenmodell; Geometrie, Bewegung, Reichweite und Kiting unverändert. Ziel-, Fähigkeits- und Aktionswahl wie bisher. |

**Gemeinsame Evidenz (GPT-279-02 bis -04).** Zitat und Sprecher, Lesen eines Dokuments und Aussage vor dem Abschied lesen dieselbe Antwort auf einem Weg (`knowledge.js`). Wiederverwendet werden die vorhandenen Bausteine `SPEECH_TAG` (`finance_evidence.js`) und `narratedEvent` (`narration_evidence.js`); keine neue Wortliste.

### 9.2 Prüfungen

- **Rot/Grün:** `k279_gpt279` (8 Tests), alle rot auf `fd1772a7` und grün auf `eddeb001` (§3). Die HUD-Prüfung von `k279_line` ist für die passive Linie angepasst.
- **Betroffene Regressionen** auf `eddeb001`:
  - Party: 38/38 (`k279_party`, `r277_party_share`, `r277_stealth_party`, `e10_people`, `user18_266`, `k279_gpt279`).
  - Namen und Evidenz: 68/68 (`k279_names`, `k279_party`, `k279_gpt278`, `r277_names`, `c278_npc`, `k279_gpt279`).
  - Reise: 87/87 (`k279_gpt278`, `b278_travel`, `fix181_pulse_road_stop`, `patch5`, `ui1_scenarios`, `k279_gpt279`).
  - Kampflinie: `k279_line` 4/4.
- **Node-Suite:** einmal vollständig, 3971/3971 auf `eddeb001`.
- **Replay** (`npm run replay:check`): 2235 Fälle, 1473 abweichend, alle abgenommen, 0 offen. Das Korrekturpaket ändert keinen Datensatz.
- **Host:** `line279` (isolierte SillyTavern 1.19.1, Mockprovider) 45/45, nach `npm run smoke:st:check`. Darin die Linie mit drei Marken und Namen ohne Knopf und HP, Zielwahl über die Tabelle mit Hervorhebung in der Linie, Reichweite, schmale Ansicht ohne Überlauf, Taktikdialog mit Zusage und Absage, Neuladen. Bilder: [breit](abnahme_279/bilder/line279_passiv_desktop.png) · [schmal](abnahme_279/bilder/line279_passiv_phone.png).
- **Nicht erneut ausgeführt, wie beauftragt:** übrige Host-Modi, Mock-Kampagnen (`campaign279` nur an die neue Linie angeglichen), Simulationen, Kontextmessung. Keine Prompt- oder Schemaänderung, keine neuen Modellaufrufe.

### 9.3 Abgleich mit dem Fable-Code-Review

Nur Auftragsabdeckung, nicht gegen Fables Proben geprüft:
- **F5** entspricht GPT-279-05.
- **F14/R7:** Beide Untertypen und die falsche Ablehnung des Gegenvorschlags sind mit GPT-279-01 abgedeckt.
- **F3** (Fenster an den tatsächlichen Schritt binden) ist nur für Neuankömmlinge am Ausgangsort berührt.
- **F8–F10** (Selbstvorstellung, Namensprädikat, Erinnerungsperspektive) sind nicht bearbeitet. Sie können auf `quotesIn` und `documentCarries` aufsetzen.
- **F16** (erste tatsächliche Position im Fenster) ist nicht bearbeitet; das Modell `combat_line.js` blieb wie beauftragt unverändert.

Der Restauftrag prüft das mit Fables Proben auf `eddeb001`.
