# Avereth .279 – Korrekturen aus User22 und dem GPT-Diffreview .278: technische Abnahme und Installation

**30.11.2026.** Build `4.3.0-c.6.6.279` auf `experiment/211-openrouter-helper-single-runner`. Ausgangsstand ist .278 (Produkt `208b9b1d`, Branch-Kopf `d3887115`).

**Stände.**
- **Produkt .279:** `fd1772a7`.
- **Branch-Kopf:** `646f13ad`. Er ergänzt nur Prüfwerkzeuge; das Produkt ist identisch mit `fd1772a7`.
- **Auftrag:** „Avereth .279 – Konsolidierte Korrekturen aus User22 und GPT-Diffreview .278“, K1–K7, in fünf Teilpaketen umgesetzt, geprüft, committet und gepusht, danach gemeinsam abgenommen. Die B1/C-0-Architektur von .278 bleibt.
- **Grundlagen:** [User22-Erstreview](../testrun_10b/user-20261130-195255-277/REVIEW.md) · [Claude-Gegenreview User22](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Abnahme .278](AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [E-Kalibrierung V2](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md) (ENT-187–194)
- **Diffs und Belege:** [Ordner abnahme_279](abnahme_279/README.md) mit Produktdiff, Test-/Werkzeugdiff, Kontextmessung, Simulationen und Bildern der Kampflinie.

**Rahmen.**
- Keine Providerrequests. Alle Prüfungen liefen offline, die Hostprüfungen mit Mockprovider in isolierten SillyTavern-1.19.1-Sandboxen (`/tmp/avereth-st-sandbox`).
- User22 auf .277 ist unberührt: keine persönliche Installation, Kampagne, Karte, kein Preset und kein Profil gelesen oder verändert. Die User22-Originale und -Reviews sind unverändert; zu PERFORMANCE.md gibt es einen eigenen [Korrekturhinweis](../testrun_10b/user-20261130-195255-277/KORREKTURHINWEIS_PERFORMANCE_279.md).
- Keine neuen Remote-Branches, keine Force-Pushes, kein Produktmerge nach main. Vor jedem Push wurde der Remote-HEAD geprüft. Die parallelen Forschungsaufträge F, I und J sind unberührt.
- Keine Save-Migration. Nicht enthalten, wie beauftragt: B Paket 2/3, C-1 bis C-3, soziale Haltung, neue Questfamilien, Weltanker, neue Dungeonetagen, E-NPC-Ausrüstung und -Wirtschaft, Ränge, Unikate, Prozentvergütung, Sprint, Bindung, Abfangen, allgemeine Performance.

**Diese technische Abnahme ist keine persönliche Spielfreigabe.** Der unabhängige GPT-Diffreview folgt.

## 0. Ergebnis in Kürze

**Technisch abgenommen.** K1–K7 sind umgesetzt oder geprüft. Jede neue Verhaltensprüfung schlägt auf .278 fehl und besteht auf .279 (§3). GPT-278-01, -02 und -04 sind bestätigt, GPT-278-03 ist für die Kampfgeschichte bestätigt und für den Vergütungsanteil widerlegt (§2.6).

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (Produkt `fd1772a7`) | 3963/3963 (§4.1) |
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
| `646f13ad` | Prüfwerkzeuge .279: Hostprüfung pilot01 K8 folgt K1.2 (§4.2) (**Branch-Kopf**) |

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

- **K4.1 Kampflinie** (`src/ui/model/combat_line.js`, `src/hud.js`, `style.css`).
  - Breit (Variante B): die Linie mit dem Band jedes Punktes zu Alaric, gestapelten Figuren, einer gestrichelten Marke, wo jemand vor seiner Bewegung seit Alarics letzter Aktion stand, und „moved, no attack“ für einen Gegnerzug nur aus Bewegung.
  - Schmal (Variante D, Kampfpanel unter 440 px): Die Linie klappt weg, die Zieltabelle ist die Liste. Unter jedem Band zu Alaric steht das Band zum gewählten Ziel.
  - Markierung (Variante C) durch den Aktionsentwurf: gewähltes Ziel in Gold, Reichweite der gewählten Attacke hinterlegt.
  - Positionen sind `enc.line.x`; jedes Band kommt aus `lineBand` (auch das Band zwischen je zwei Figuren, als Daten im Panel). Die Anzeige misst nichts selbst.
  - Die Figuren sind die Zielknöpfe der Tabelle mit denselben Namen. Bronze-/Goldgestaltung des HUD; keine zweite Liste.
- **K4.2 „Taktik anfragen“ im Aktionsentwurf** (`src/ui/model/tactic_ask.js`, `src/action_composer.js`).
  - Dieselben Anfragen wie im Party-Reiter (`tacticOptions`, `#party tactic`). Kein Freitext, keine Gratisaktion: Im Kampf ist die Anfrage Alarics Zug (Abwarten). Eine entworfene Attacke wird vorher sichtbar verworfen („Statt der Aktion fragen“), nie mitgeschickt.
  - Die Person entscheidet selbst. Nichts behauptet Zustimmung vor der gebuchten Antwort.
  - „Person schützen“ lautet jetzt „(greift an, wer diese Person trifft; fängt keine Angriffe ab)“. Natürliche Taktikrede läuft wie bisher über Planner und `party coordinate`.
- **Bilder** aus dem Host (isolierte SillyTavern 1.19.1, User22 M43 von .279 gespielt): [Linie breit, Ziel und Reichweite markiert](abnahme_279/bilder/line279_desktop.png) · [schmal, Liste mit Band zum Ziel](abnahme_279/bilder/line279_phone.png). Offline aus den Originalständen: [M43 breit](abnahme_279/bilder/line_44_desktop.png) · [M43 in ST-Spaltenbreite](abnahme_279/bilder/line_44_st.png) · [M25, Goblin B „moved, no attack“](abnahme_279/bilder/line_26_desktop.png).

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

Fixtures: die User22-Originale (`tests/v4/fixtures/user22_277.jsonl.gz`, SHA-256 des Chats wie im Manifest) und die Rohantworten des Extractors aus dem ST-Log.

## 4. Durchgeführte Prüfungen

### 4.1 Node und Replay

- **Node-Suite:** 3963/3963 auf dem Produkt `fd1772a7`.
- **Replay** (`npm run replay:check`, zehn Läufe gegen die Baseline .126): 2235 Fälle, 1473 abweichend, alle mit exakter Ausgabe abgenommen, 0 offen. `tests/replay/accepted_r279.json` (erbt `accepted_r278.json`) ordnet 120 Datensätze neu ein, jeden mit entfernter Differenz geprüft:
  - **8 Protokoll, K1:** die als Subjekt gemeldete lernende Person wird als gemeint gelesen; `identity_subject` entfällt, wo die Person den Namen schon kannte; ohne Quelle weiterhin abgelehnt; Lesen als `read:obj…`.
  - **112 Protokoll, GPT-278-03:** Kampfdatensätze tragen die neuen Felder `fate_at`, `when`, `joined_log`; kein Schicksal, keine Buchung und kein anderes Ereignis ändert sich.
  - K2, K3, K4, K5 und GPT-278-01/02/04 ändern keinen Datensatz dieser Läufe.

### 4.2 Host (SillyTavern 1.19.1, isolierte Sandboxen, Mockprovider)

| Modus | Ergebnis | Anmerkung |
|---|---|---|
| `line279` (neu) | 44/44 | Kampflinie, Markierung, schmale Liste, Taktikdialog mit Zusage und Absage, Neuladen (§4.3) |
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

**`line279` (44/44)** auf dem echten User22-Kampf (bis M42 der Originalchat, dann seine HUD-Aktion M43 von .279 gespielt):
- **K3 live:** In Runde 2 schlägt der Chief Dole.
- **Linie:** sieben Punkte mit `custom-`-Klassen und Daten nach dem Sanitizer des Hosts.
- **Markierung:** Figur gewählt, Ziel in Linie und Tabelle markiert, „to Palisade Chief: ENGAGED“ unter Doles Band; Flame Lance markiert die Reichweite LONG. Kein Modellaufruf, kein Zustandswechsel.
- **Schmal:** Linie weggeklappt, Liste mit Band zum Ziel.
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

**Prüfwerkzeuge:** `line279` und `campaign279` neu; `run_c.mjs` und `isolated.mjs` um beide Modi ergänzt. Die Hostprüfung `pilot01_k8NoPcNameOnCarter` folgt K1.2 wie ihr Node-Gegenstück pilot01 K8-1: kein `identity_subject` mehr, der Fuhrmann trägt weiterhin keinen Namen Alarics.

Kein Test wurde abgeschwächt oder ohne sachlichen Grund umgestellt.

## 6. Beobachtungspunkte und Grenzen (für User23)

1. **Begleiterlast (K3).** Gegner bleiben am Nahkämpfer, der Mage hinten ist sicherer. Bei knappen Ressourcen des Mage stirbt der Begleiter deutlich öfter (Simulation 0 → 53 %). Beobachten, ob das gewollt wirkt; Sprint, Bindung oder Abfangen sind eigene Nutzerentscheidungen (U2/U3).
2. **Namenswissen (K1).** Ob der Extractor Quelle und `from` beim Lesen eines Dokuments richtig meldet. Ob Nebenfiguren den Namen nur aus einer gezeigten Quelle lernen.
3. **Partygespräch (K2).** Ob der Erzähler den Sprecher eines Angebots im selben Absatz nennt (PARTY TALK). Ob ein nicht buchbarer Anteil im Spiel als offenes Gespräch ankommt.
4. **Kampflinie (K4).** Lesbarkeit der Linie in der eigenen Chatbreite (Umschaltpunkt Kampfpanel 440 px). Verständlichkeit von „before“ und „moved, no attack“. Ob die Taktikanfrage im Entwurf als eigener Zug verstanden wird.
5. **Neuankömmlinge unterwegs (GPT-278-02).** Die Chronologie liest englische Wegwörter des Erzählers („on the road“, „sets out“, „miles“). Erzählt eine Antwort den Weg ohne solche Wörter, bleibt ein Neuer ohne Ortsangabe am Abreiseort.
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
   - Den Ordner `avereth-engine` durch `avereth-engine/` aus `experiment/211-openrouter-helper-single-runner`, Stand [646f13ad](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/646f13adcafbf5def13910b7bd7e919457953be3), ersetzen. Das Produkt ist identisch mit `fd1772a7`.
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
   - **Kampf-HUD:** Die Linie zeigt, wer wo steht, wer sich bewegt hat, das gewählte Ziel und die Reichweite; schmal als Liste. Im Aktionsentwurf: „Taktik an … “; das Fragen ist der eigene Zug.
   - **Reise:** Ein Halt auf einer schon begonnenen Reise oder auf dem Weg aus einem Dungeon hält jetzt wirklich an. Wer vor dem Aufbruch an der Halle spricht, bleibt dort.
   - **Begleiter:** Wer in der Erzählung kurz weggeht, bleibt in der Party und gilt als abwesend.

**Zurück:** Den gesicherten Extensionordner und die gesicherte Description zurücksetzen, SillyTavern neu laden. Eine auf .279 begonnene Kampagne muss auf .278 nicht funktionieren.

## 8. Empfehlung

**Technisch GO für den unabhängigen GPT-Diffreview.** Danach entscheidet der Nutzer über die Freigabe von User23 und über U2/U3 (Antwort auf Kiting in der Gruppe).

- K1–K7 sind umgesetzt oder geprüft; jede neue Verhaltensprüfung ist auf .278 rot und auf .279 grün.
- GPT-278-01 bis -04 sind ausdrücklich bestätigt oder widerlegt und, wo bestätigt, korrigiert.
- Die Node-Suite ist vollständig grün, der Replay vollständig eingeordnet, die gezielten Hostläufe bestehen.
- Eine neu begonnene .279-Kampagne läuft durch Gilde, Partygespräch, Reise, Kampf mit Linie und Taktikdialog, speichert, lädt, läuft weiter und übersteht eine Revision.
- Keine zusätzlichen Modellaufrufe, keine verdrängte Pflichtangabe.

Die endgültige Spielfreigabe erteilt der Nutzer.
