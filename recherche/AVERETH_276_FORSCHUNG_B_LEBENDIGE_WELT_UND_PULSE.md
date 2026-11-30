# Avereth .276 · Forschung B · Lebendige Welt, PULSE und organische Ereignisse

**30.11.2026 · eigenständiger Forschungsbericht (Claude), keine Produktimplementierung, keine Kanonänderung.**

| Angabe | Stand |
|---|---|
| Produktbasis (gelesen und für Proben ausgeführt) | `.276` · [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) · `4.3.0-c.6.6.276` |
| Entwicklungsbranch (Remote-HEAD bei Auftragsbeginn, unverändert) | `experiment/211-openrouter-helper-single-runner` · [`572fc297`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639) (danach nur Party-Smoke) |
| Dokumentationslinie | Beginn auf `main` · `f538d13e`; vor Veröffentlichung eingearbeitet: `9f069c11` (Forschung D, Zwischenstand), `6823a292` (H-Konsolidierung: zentrales Register, Kanon §8 an .269 angeglichen) und `fadcfc46` (erster User21-Abschnitt auf .276, nur gezielt für PULSE ausgewertet) |
| Belege | [Belegordner](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/README.md): acht Proben, Zensus-Auswertung, Simulation, Anknüpfungs-Prototyp, externe Quellenrecherche |
| Grenzen | Keine Providerrequests, kein SillyTavern-Lauf, keine historische Kompatibilitätsabnahme, keine Änderung an Produktcode, Kanon, Roadmap, Ideenkatalog oder Register |

Status aller Aussagen: **[C]** im .276-Code gelesen · **[P]** mit einer Offline-Probe auf dem .276-Code gezeigt · **[Z]** aus archivierten Spieldaten gezählt · **[S]** simuliert (Modell, kein Spielerlebnis) · **[H]** begründete Hypothese, erst im natürlichen Spiel prüfbar.

---

## 1. Kurzfassung

1. **Die Häufigkeit ist seit .269 nicht mehr das Hauptproblem.** Über alle Rahmen öffnet rund jeder zehnte geeignete Wurf ein Fenster (0,96–1,02 je 10 Würfe über die historischen Zugfolgen [S]). Eine Reiseetappe wird in 10–13 % der Fälle angehalten [S]. Die beiden natürlichen Serien auf der neuen Formel hatten je 1 offenes Fenster: User20 (.270) in 6 Würfen, der erste User21-Abschnitt (.276) in 7 Würfen [Z]. Ob das gefühlt zu wenig, passend oder zu viel ist, zeigt erst der weitere Verlauf von User21.
2. **Das eigentliche Defizit ist Bedeutung, nicht Menge.** Jedes Fenster beginnt bei null. Die Engine gibt dem Narrator eine grobe Art („a TRACE or FIND …“) und sonst nichts. Dabei liegen die besten Anknüpfungen schon gespeichert vor: offene Threads, betroffene Personen, Populationen, Dungeon-Slots. In einem 47-Zug-Lauf (User .218) standen „Tomas wird an den Reusen vermisst“, „ein vernarbter Wolf ist entkommen“ und eine Zusage an die Gilde offen; die späteren Fenster wussten davon nichts [Z/P].
3. **Ein deterministischer Anknüpfungs-Prototyp ohne neuen Speicher fand für 8 von 18 offenen Fenstern** der archivierten persönlichen Läufe eine passende offene Angelegenheit, im Mittel mit **47 Token, nur bei offenem Fenster** [P]. Neue Kampagnen haben anfangs nichts Anknüpfbares, lange Läufe zunehmend.
4. **Der Wiederholungsschutz für Ereignisarten funktioniert.** In den Daten folgt nur 1 von 49 offenen Fenstern derselben Art wie das vorige [Z], in der Simulation 0 % [S]. Ein Kartenstapel („shuffle bag“) wäre schlechter (19 %) [S]. Was sich wiederholt, sind **Motive** (Lichter, überflutete Wege, Spuren zum Folgen). Die Engine kennt sie nicht; der Narrator sieht sie nur im kurzen Chatverlauf.
5. **Spur und Seltsames sind 31 % aller offenen Fenster, im Dungeon-Profil 46 %** [Z/S]. Fast jedes erzeugt einen offenen `sign`- oder `mystery`-Thread (strange 13/14, trace 13/18 [Z]), der meist nirgends hinführt. Das deckt sich mit dem Spielerwunsch „gefühlt sind es oft Spuren oder merkwürdige Dinge … abwechslungsreicher machen“.
6. **Je Wurf gehört der Dungeon seit .269 zu den ereignisreichsten Rahmen** (16,5–20,6 %, gleichauf mit der Wildnis mit 17,5–19,1 % und deutlich über der Reise mit 11–13 % [S]), weil er die alte multiplikative Formel behalten hat. **Im natürlichen Spiel würfeln Dungeonbesuche aber selten:** Jeder Vorstoß in einen neuen Abschnitt ist ein DUNGEON-AHEAD-Zug ohne Wurf. In User21 würfelte keiner der vier Dungeonzüge, in User20 zwei (eine Rast, ein Umschauen) [Z]. Das synthetische Profil „Dungeongänger“ (60 % der Drei-Tage-Läufe mit drei offenen Fenstern in fünf Würfen [S]) ist deshalb eine Obergrenze.
7. **Neuer Befund zu kombinierten Reisen [P]:** Liest die Engine einen GO aus der Stadt als Eintritt in den ersten Dungeonabschnitt („I head into the Old Crown Catacombs“), löst er DUNGEON AHEAD aus. Der Überlandweg bekommt dann **kein** Fenster und wird ausdrücklich als „uneventful“ erzählt. Ob der Dungeon schon etabliert ist, spielt dabei keine Rolle; „I go to … and down into it“ wurde dagegen als Weg zum Tor gelesen und würfelte normal. Zusammen mit F1 (`dungeon_leg`) ist der Dungeon-Pendelweg damit in **beiden** Richtungen fensterfrei, wenn er jeweils in einer Nachricht gegangen wird. F1 behandelte bisher nur den Rückweg.
8. **Rahmenzuordnung in der Stadt [C/Z/P]:** Nur Orte der Art `settlement`/`district` gelten als Straße. 45 von 234 „inside“-Würfen lagen an eindeutig offenen Orten (Stadtrand, Marktplatz, Tor, Brücke, Fähre) [Z]. Eine Rast am öffentlichen Stadtrand gilt dadurch als **sichere Unterkunft**, die nie unterbrochen wird [P].
9. **Vorsicht hat keine Wirkung [C]:** Ein Begleiter auf Wache verzichtet auf Erholung, ändert aber nichts an PULSE. Wahl eines geschützten Lagerplatzes wirkt nur über Dachwörter im Ortsnamen.
10. **Für Gerüchte, Uhren und Story Sifting gibt es Bausteine, aber keine Nutzung.** `knowledge.js` kennt `told/rumor → suspects` und Claims mit unbekannter Wahrheit. In den gefalteten Läufen gab es aber 0 Agenda-Fakten und 0 Claims [P]. Weitergabe außerhalb der Szene, Uhren und Sifting existieren nicht.
11. **Empfehlung:** „Bedeutung vor Häufigkeit“. Zuerst die vorhandenen Fenster an die tatsächliche Welt anbinden (Weltbeleg für Spuren, Anknüpfung an offene Angelegenheiten, Motivgedächtnis, Spielarten). Das kostet keinen Modellaufruf, keinen neuen Zustand und nur Token bei offenen Fenstern. Danach entscheidet der Nutzer über einige kleine Regeländerungen (Reisehalt nach Art, kombinierte Reisen, Stadtorte, Vorsicht). Abgeleitete Entwicklungsstände offener Angelegenheiten und Gerüchte zum Kontaktzeitpunkt kommen erst, wenn User21 eine passive Welt zeigt. Echte Fraktionsuhren bleiben zurückgestellt.

---

## 2. Auftrag, Quellen und Methode

**Gelesen auf `main`:** [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md), [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md), [Kanon §1–§3, §8, §10](../02_DESIGN_KANON.md), [Roadmap A–H](../07_ROADMAP_NACH_10B_ENTWURF.md).

**Fachquellen:**
- PULSE: [W5/W6-Fachplan](../patch_plans_10b/FACHPLAN_W5_W6_PULSE.md) (Quellengeschichte), [W5–W7-Umsetzungsplan mit Paketen A–D](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md).
- NPC-Kontinuität: [PULSE × NPC-Tiefenanalyse](PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md), [Plan A Begegnungsbuchung](../patch_plans_10b/FACHPLAN_PULSE_NPC_A_BEGEGNUNGSBUCHUNG_2026-11-15.md), [NPC-E2/E3-Fachplan](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md).
- Neubalance .269: [User19-Gegenreview §3](../testrun_10b/user-20261129-004725-268/CODEX_GEGENREVIEW.md), [Spieleridee](../testrun_10b/user-20261129-004725-268/PULSE_DESIGN_IDEE.md), [.269-Abnahme](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md).
- UI-Ausbau: [D9 im Kanon §7](../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur), [F1 in der Entscheidungsvorlage](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md), [Masterplan §3a](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md).
- Lebendige Welt: [AI-RPG-Recherche 28.10. §4.1–4.5](AI_RPG_RECHERCHE_20261028.md) (Uhren, Gerüchte, Sifting).

**Forschung H:** Gearbeitet wurde mit den drei abgeschlossenen Berichten [IK](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md), [D](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) und [INV](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md). Die [Konsolidierung](AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md) erschien während dieser Arbeit. Seitdem ist das [Ideen- und Entscheidungsregister](../ideenregister/REGISTER.md) die einzige gepflegte Quelle. §7 nennt deshalb zuerst die kanonischen Registerkennungen (`WELT-NN`, `NPC-NN`, `ENT-NN`) und danach die Kennungen der Einzelberichte. §17 ordnet die Vorschläge dieses Berichts dem Register zu; das Register selbst wird hier nicht geändert.

**Forschung D** (Abenteuerfamilien, [Zwischenstand](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/README.md)) läuft parallel. Sie kommt unabhängig zu einem verwandten Befund: „Organische Anlässe verpuffen“. Der Fuhrmann, Tomas, Dammar und weitere entstanden von selbst und blieben freie Threads ohne Folge ([Beleg 03](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/03_USER01_USER20_QUESTBEFUNDE.md)). **Abgrenzung:** B bringt offene Angelegenheiten als Weltleben zurück in die Szene, ohne Auftragsstruktur. Ob daraus überprüfbare Abenteuerziele werden, ist Thema von D.

**Eigene Arbeit (alles offline, ohne Modellaufruf):**
- Code `.276` vollständig für PULSE gelesen: `pulse.js`, Fold in `domain.js`, Integration in `commands.js`, `world.js`, `context.js`, `envelope.js`, `native_actions.js`, Rast-UI.
- Acht Proben über die vorhandenen Testhilfen (`tests/v4/patch8_lib.js`): Planner-Antworten geskriptet, Narration als Einzeiler.
- Auswertung des [PULSE-Zensus des User19-Gegenreviews](../testrun_10b/user-20261129-004725-268/claude_gegenreview/pulse_census.json.gz): 494 deduplizierte Würfe, 87 Folgen, Builds bis .268.
- Faltung archivierter persönlicher Chats mit .276.
- Simulation mit der Chancenfunktion des Produkts (`pulseWindow`, `pulseChance`). Die Artenwahl ist nachgebildet und wurde in 400 von 400 Fällen gleich der Engine geprüft.

**Nachweisgrenzen:**
- Der Zensus stammt überwiegend aus der Zeit vor .269. Er beschreibt Ereignisarten, Folgen und Spielverläufe, nicht die heutigen Chancen.
- Natürliche Läufe sind kurz: Median 4 Würfe je Folge, maximal 26 Würfe beziehungsweise rund 47 Züge. Langfristige Weltentwicklung über mehrere Spieltage ist in keinem Original belegbar.
- Simulationen zeigen geöffnete Fenster, nicht erzählte Qualität. Synthetische Tagesprofile sind Annahmen.
- `pulse.outcome.narrated` ist eine Buchungsheuristik und kein Qualitätsurteil (Tiefenanalyse §3.8).

---

## 3. Verifizierter Ist-Zustand (.276)

### 3.1 Ablauf eines Fensters

```text
Spielerzug (Planner-Pfad, Ruleset 2)
 └ resolveCommands
    ├ pulseBegin        statische Ausschlüsse: Kampf/pending_combat, Lernen, identische Wiederholung; Dungeoninneres → Rahmen dungeon
    ├ Handler           melden Expositionen: autorisierte Reiseetappe (pulseLeg), gebuchte Pause (pulseClaimPause, entscheidet VOR der Zeitbuchung),
    │                   selbst gesuchter Kontakt (pulseSought), DUNGEON AHEAD (dungeonAhead = true)
    └ pulseFinish       erste Exposition in Planreihenfolge, sonst die Szene → dynamische Ausschlüsse → anwesende Bedrohung (kein Wurf)
                        → ein Wurf hash(seed|turn|pulse) → Art hash(seed|turn|pulse.kind) → eine Narratorzeile → Event pulse.rolled
Antwort → world.js: Firewall (Neue greifen nur im offenen danger-Fenster an, nehmen nichts weg) → Event pulse.outcome (Diagnose)
Fold → state.pulse = { misses, counts{outdoor, settlement, dungeon}, recent[≤4 offene Arten], pause }
```

[C: [`pulse.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js), [`domain.js` 113–125](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/domain.js#L113-L125)]

Ein Zug hat höchstens ein Fenster und einen Wurf. Swipe, Regenerate und Reload würfeln nicht neu. Der Würfelstrom von Kampf und Suche bleibt unberührt. Es gibt keinen zweiten Begegnungswurf.

### 3.2 Chance nach Rahmen und Tageszeit

Seit .269 gilt außerhalb des Dungeons die additive Formel [C: [`pulseWindow`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js#L340-L345), `rules.json` `pulse.additive`]:

`p = min(40, 3 + Umgebung + Tageszeit (nur Reise/Wildnis) + min(10, Zähler des Bereichs))`

| Rahmen | Tag | Abend | Nacht | höchstens (Zähler 10) | Zählbereich |
|---|---:|---:|---:|---:|---|
| Innenraum (`inside`) | 3 % | 3 % | 3 % | 13 % | settlement |
| Straße (`street`) | 5 % | 5 % | 5 % | 15 % | settlement |
| Reise (`travel`) | 10 % | 12 % | 15 % | 20–25 % | outdoor |
| Wildnis (`wild`) | 15 % | 17 % | 20 % | 25–30 % | outdoor |
| Dungeon | 15 % × (1 + 0,15 × Zähler), höchstens 26,25 % | | | 26,25 % | dungeon |

- Die Kappe von 40 % wird außerhalb des Dungeons nie erreicht.
- Ein geschlossener Wurf erhöht nur den Zähler seines Bereichs, ein offenes Fenster setzt nur ihn zurück.
- Das ist bereits ein Verfahren nach Art der „pseudo-random distribution“: Nach einem Treffer fällt die Chance auf den Grundwert zurück, danach steigt sie linear (vgl. Dota-PRD in der [Quellenrecherche §6.3](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/quellen_extern.md)).

**Kanonabgleich:** Bei Beginn dieser Arbeit beschrieb [Kanon §8](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen) noch die relative Formel mit gemeinsamer Serie. Mit der H-Konsolidierung (`6823a292`) ist §8 redaktionell an .269 angeglichen; Code und Kanon stimmen jetzt überein. Nur die Leitplanke von [WELT-15](../ideenregister/REGISTER.md#welt-15) erwähnt die Drift noch (§17).

### 3.3 Was als Reise, Wildnis, Stadt oder Dungeon zählt

Probe [`frames276.mjs`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/probes/frames276.mjs) auf dem echten .276-Code, Ergebnisse in [`frames276.json`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/frames276.json) und [`combined276.jsonl`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/combined276.jsonl) [P]:

| Situation | Exposition | Rahmen / Grund | p |
|---|---|---|---:|
| Kampagnenstart am öffentlichen Stadtrand, umschauen | Szene | **inside** (Ort der Art `site` in der Siedlung) | 3 |
| 60 min Rast am Stadtrand | Pause | inside, Sicherheit **safe** | 4 |
| GO vom Stadtrand in die Stadt | Szene | inside (Ausgangsort zählt) | 5 |
| Straße der Stadt (Ort `settlement`), umschauen | Szene | street | 8 |
| GO Stadt → Katakomben (Tor) | Reise | travel | 10 |
| Am Dungeontor umschauen | Szene | **wild** (Tor liegt außerhalb der Siedlung) | 16 |
| 120 min Rast am Tor | Pause | wild, Sicherheit exposed | 15 |
| Tor → erster Abschnitt | Szene | kein Wurf: `dungeon_ahead` | – |
| Im Dungeon umschauen / 60 min rasten | Szene / Pause | dungeon | 15 / 17,25 |
| Dungeonabschnitt → Gildenhalle in einer Nachricht (F1) | Reise | kein Wurf: `dungeon_leg` | – |
| Stadt → Katakomben, „I go to … and down into it“ (vor und nach Etablierung gleich) | Reise | travel (GO endet am Tor) | 10–16 |
| Stadt → Katakomben, „I head into …“ (vor und nach Etablierung gleich) | Reise | kein Wurf: `dungeon_ahead` (GO bis in den ersten Abschnitt); Reisezeile „uneventful“ | – |

Regeln dahinter [C: [`commands.js` 855–866](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/commands.js#L855-L866), [`settlement.js` 34–37](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/settlement.js#L34-L37)]:
- **Reiseetappe** ist eine fortgesetzte Reise, ein GO zu einem berichteten Ort, ein GO in eine andere Siedlung oder ein Aufbruch aus einer Siedlung zu einem Ort außerhalb.
- Ein **GO von Wildnis zu Wildnis** (Lichtung → Höhle) ist keine Reiseetappe. Er nutzt den Szenenrahmen des Ausgangsorts (wild, höhere Chance), aber nicht die Halteregel der Reise.
- Ein **lokaler GO in der Stadt** ist Szene.
- **Straße** ist nur ein Ort der Art `settlement` oder `district`. Alles andere in einer Siedlung ist Innenraum, auch Marktplatz, Tor, Brücke und Stadtrand.

### 3.4 Ausschlüsse ohne Wurf

Kein Wurf und keine Zähleränderung [C: [`pulseBegin`, `dynamicReason`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js#L423-L440)] bei:
- Kampf oder `pending_combat`, anwesender Bedrohung (`held`)
- Lernen, identischer Wiederholung derselben Eingabe
- DUNGEON-AHEAD-Zug, Reise aus dem Dungeoninneren (`dungeon_leg`), einem Halt an einer Falle vor dem Weg (D9 `halt`)
- offenem Kauf, offener Zahlung, Registrierung oder Angebotsannahme (`hard_stop`)
- reinem Boardlesen, nur abgelehnten oder klärenden Befehlen
- selbst gesuchtem Kontakt in Szene oder Pause, Folgezug desselben Pausenblocks
- **Systemaktionen der reinen Verwaltung (F2):** Ausrüsten, Ablegen, Aufheben, Fallenlassen, Heilen und Essen außerhalb des Kampfes

`#rest` würfelt wie eine erzählte Rast. Bleibt das Fenster zu, entsteht nur ein Systempanel ohne Narration und ohne Modellaufruf [C: [`native_actions.js` 117–123](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/native_actions.js#L117-L123)]. Typisierte Züge (`#go`, Reiseoptionen) gehen durch denselben Handler wie der geplante Befehl. **Folge der Systemaktionen und typisierten Züge für PULSE:** Verwaltung lädt die Zähler nicht mehr auf, und ruhige Rast kostet keine Narration. Die Chancen selbst ändern sich nicht.

### 3.5 Ereignisarten, Gewichte und Wiederholungsschutz

| Rahmen | meeting | life | trouble | obstacle | trace | strange | danger |
|---|---|---|---|---|---|---|---|
| travel | 30/25/15 | – | – | 15/15/15 | 20/20/15 | 10/10/15 | 25/30/40 |
| wild | 25/20/10 | – | – | 10/10/10 | 30/25/20 | 15/15/20 | 20/30/40 |
| street | 35/35/30 | 40/35/15 | 20/25/45 | – | 5/5/10 | – | – |
| inside | 45/45/40 | 50/45/40 | 5/10/20 | – | – | – | – |
| dungeon | 10 (nur mit Kompanie) | – | – | – | 35 | 25 | 30 (nur mit freiem Minion) |

Gewichte für Tag/Abend/Nacht aus `rules.json`.
- **Wiederholungsschutz** [C: [`kindOf`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js#L286-L310)]: Die zuletzt geöffnete Art hat Gewicht 0, die drei davor halbes Gewicht. Das Gedächtnis ist global über alle Rahmen (vier Einträge).
- **Gefahr ohne Weltbeleg:** `danger` zählt halb, wenn die Ortskette weder Population noch Gebietsstufen hat. Am Kampagnenstart hat keine Startstadt und kein Dungeontor einen solchen Beleg [P: `backed.mjs`].
- **Pause:** In sicherer Unterkunft entfallen danger, obstacle und trouble, auf der Straße danger und obstacle.

### 3.6 Was der Narrator erhält

Gemessen mit `estimateTokens` der Engine [P: [`lines276.json`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/lines276.json)]:

| Zeile | Token | wann |
|---|---:|---|
| `WORLD ENVELOPE` (keine neuen Angreifer, keine Wegnahme) | 47–57 | jeder PULSE-gesteuerte Erzählzug |
| `THE ROAD — … uneventful …` | 68 | jede Reiseetappe ohne offenes Fenster |
| offene Szenenzeile (z. B. trouble, trace) | 92–107 | offenes Fenster |
| offene Reisezeile (`It is a real stop short of …`) | 110 | offenes Reisefenster |
| `REST INTERRUPTED …` | 104 | unterbrochene Rast |
| Hinweis (`eventCue`) | 47–48 | nur trace, obstacle, danger |

Die Arttexte sind fest (`KIND_TEXT`). Konkrete Varianten gibt es nur für trace (3) und obstacle (3); danger bekommt eine Sichtbarkeitsregel. Der Hinweis „Avoid repeating a recent incident“ verweist auf nichts Konkretes: Die Engine nennt dem Narrator keine früheren Ereignisse [C: [`CUES`, `eventCue`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js#L357-L374)]. Offene Threads stehen im Abschnitt RELEVANT mit Priorität 2. Er fällt unter Budgetdruck oft zuerst weg: Das Budget beträgt 1400 Token, und der Pflichtanteil lag schon bei .160 im Median darüber ([Umsetzungsplan §8](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md)).

### 3.7 Reise, Unterbrechung und kombinierte Wege

- **Jedes offene Reisefenster ist ein Halt**, gleich welcher Art („It is a real stop short of X“). Das ist [Kanon §2 seit .181](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine). Auch eine harmlose Begegnung oder eine Spur hält die Reise also an.
- **Häufigkeit:** In der Simulation stoppen heute 11,3 % der Etappen (historische Folgen) beziehungsweise 11,6–12,9 % (synthetische Tage) [S]. Mindestens ein Halt in fünf Etappen ab Zähler 0: 47 %.
- **Kosten eines Halts (Zensus vor .269):** 42 ausgelöste Reisefenster. Ziel im selben Zug erreicht 10, später erreicht 20 (im Median **+2 Spielerzüge**, maximal 15), nie erreicht 12 [Z, User19-Gegenreview §3.2].
- **Bekannte Wege** werden nicht anders behandelt. Es gibt keine Routenbewertung (`rules.json`: „No route rating“).
- **Kombinierte Dungeonreisen:**
  - Rückweg aus dem Dungeoninneren: kein Fenster (`dungeon_leg`, F1-a beschlossen).
  - Hinweg aus der Stadt, den die Engine als Eintritt in den ersten Abschnitt liest: ebenfalls kein Fenster, weil DUNGEON AHEAD die Begegnung dieses Zugs ist. Das gilt vor und nach der Etablierung des Dungeons gleich (vier Fälle in [`combined276.jsonl`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/combined276.jsonl)) [P].
  - Wer erst zum Tor und dann hinein geht, oder wessen Satz als Weg zum Tor gelesen wird, hat auf dem Überlandweg ein Fenster. So verlief der Hinweg im ersten User21-Abschnitt (Reisewurf T9, danach vier Vorstöße); der kombinierte Rückweg war dort natürlich fensterfrei (§4). Ob ein Satz als Eintritt gelesen wird, hängt an der Schrittbeschreibung des Planners; ob Spieler typischerweise so formulieren, zeigt erst User21.
  - Folge: Wer den Dungeon in einem Satz betritt und über den kombinierten Rückweg heimkehrt, erlebt auf seinem häufigsten Weg nie ein Straßenereignis. Das ist planmäßig („DUNGEON AHEAD bleibt Autorität“, Umsetzungsplan §2 C1), aber für den Spieler unsichtbar und asymmetrisch zur Reise in eine andere Stadt.
- **D9** (Fallen auf bekanntem Weg) ist mit PULSE verträglich. Ein Fallenhalt vor dem Weg verhindert das Reisefenster (`halt`), und gefährliche Wege bleiben gefährlich. Keine Änderung nötig.

### 3.8 Rast, Warten und sichere Unterkünfte

[C: [`pauseSafety`, `roofed`, `PAUSE_BARRED`, `INTERRUPTS`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/pulse.js#L40-L112)]

| Sicherheit | Woran erkannt | Unterbricht | Chance einer Unterbrechung je Rast [S/analytisch] |
|---|---|---|---|
| safe | jeder Ort in einer Siedlung, der keine Straße ist; gewährtes Quartier (24 h); draußen ein Ortsname mit Dachwort oder Art `interior` | nie; nur friedliches Ereignis vor dem Einschlafen oder beim Aufwachen | 0 |
| street | Siedlung, Art `settlement`/`district` | trouble | ≈ 1–3 % am Tag, 2–7 % nachts |
| exposed | draußen ohne Dach | danger, obstacle, strange | ≈ 7–11 % am Tag, 14–21 % je Nachtlager; Simulation 17,7 % |
| dungeon | Dungeoninneres | nur der wandernde Minion | bis ≈ 9 %, nur mit freiem Minion |

- **Länge zählt nicht:** Eine Nacht hat dieselbe Chance wie eine Stunde. Das ist Kanon und verhindert das Farmen durch aufgeteiltes Warten.
- **Nicht unterbrechende Arten** geschehen „vor dem Einschlafen oder beim Aufwachen“. Genau das bemerkte User20: „Kann es sein, dass PULSE bei Rast nicht unterbricht, sondern am Ende der Rast einfach macht?“ Dort war es eine Spur im Dungeon [Z].
- **Vorsicht ohne Wirkung [C]:** Ein Begleiter mit Taktik `watch` bekommt keine Erholung ([`commands.js` 1067](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/v4/commands.js#L1067)). PULSE liest `watch` aber nirgends: Wache kostet, nützt nichts. Ein geschützter Lagerplatz wirkt nur, wenn sein Name ein Dachwort enthält (barn, hut, inn …).
- **Fehlklassifikation [P]:** Rast am Stadtrand, am Marktplatz oder am Tor gilt als sichere Unterkunft.

### 3.9 Bekannte und wiederkehrende NPCs

- **Ankunftskarte [C: [`arrivalPeople`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/context.js#L1130-L1148)]:** Bei einem autorisierten GO ohne Halt zeigt die Engine bis zu zwei bekannte Personen des Ziels als „NOT YET SHOWN“.
- **Rückkehrschutz (Plan A) ist umgesetzt** [C: `world.js` 293–316, 649, 4042]. Eine zurückkehrende bekannte Person greift wie eine neue nur im offenen danger-Fenster an und nimmt nichts weg.
- **PULSE wählt keine bekannten Personen.** Ausnahme Dungeon: Ein meeting nennt die erste Kompanie dieser Ebene.
- **Zensus [Z]:** Rückkehrende bekannte NPCs gab es in 12 von 103 offenen Fenstern und in 64 von 494 Würfen insgesamt. Wiederbegegnungen entstehen heute fast nur durch Spielerhandlungen.

### 3.10 Langfristige Weltstrukturen

| Baustein | Vorhanden [C] | Tatsächlich genutzt [P: zwei gefaltete Läufe, [`fold_state.txt`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/fold_state.txt)] |
|---|---|---|
| Threads (`sign`, `threat` verblassen örtlich; `mystery`, `promise`, `debt`, `request`, `rumor` bleiben bis zur Erledigung) | [`threads.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/src/threads.js) | 9 Threads in 47 Zügen (.218), 4 in 23 Zügen (.270); überwiegend `sign` |
| Fakten mit Gültigkeit, NPC-Akte (`occupation`, `appearance`, `voice`, `agenda`) | `knowledge.js` | 67 / 22 Fakten, **0 Agenda-Fakten** |
| Claims mit unbekannter Wahrheit, Wissen je Figur mit Quelle (`witnessed`/`told`/`rumor` → `knows`/`suspects`) | `knowledge.js`, `delta.js` 581–610 | **0 Claims**, 19 / 5 Wissenszeilen |
| Erinnerungen mit Zeugen und Wichtigkeit | `knowledge.js` | 45 / 19, davon 8 / 3 bedeutsam |
| Uhren, Weitergabe außerhalb der Szene, Story Sifting | – | – |

Die Struktur für Gerüchte nach dem Vorbild von „Talk of the Town“ ist also da: Herkunft, Haltung, Behauptung statt Wahrheit. Sie wird nur in der Szene durch Extraktion befüllt.

### 3.11 Was der Code begrenzt und was am Narrator oder Extractor liegt

| Wirkung | Grenze aus dem Code | Grenze aus Narrator/Extractor |
|---|---|---|
| ob sich ein Fenster öffnet, seine Art, Reisehalt, Rastunterbrechung | vollständig Engine | – |
| was konkret geschieht | nur grobe Art, feste Arttexte, zwei Hinweislisten | vollständig Narrator („If nothing … can fit, nothing happens“) |
| ob es Folgen hat | Firewall: keine Wegnahme, Angriff nur bei danger als eine Gruppe | Extractor bucht Personen, Threads, Orte; 96 von 102 offenen Fenstern speicherten etwas [Z] |
| Wiederholung | Arten: Engine-Gedächtnis von 4 | Motive: nur Chatverlauf des Narrators |
| Bezug zu Bekanntem | Ankunftskarte nur bei GO; RELEVANT nur bei Budget | Narrator muss Bezug selbst herstellen |
| danger wird Kampf | Kampf nur bei belegter Angriffsverpflichtung | in 1 von 18 danger-Fenstern Kampf im selben Zug, sonst Drohung oder Forderung [Z] |

---

## 4. Natürliche Belege und Spielerwünsche

**Zensus bis .268** [Z: [`census_stats.json`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/census_stats.json)]:
- 494 Würfe, 103 offene Fenster: 57 Szene, 42 Reise, 4 Pause.
- Arten: meeting 28, danger 19, trace 18, strange 14, life 14, obstacle 9, trouble 1. trouble kommt fast nie vor, weil die Straße selten als Rahmen erkannt wird.
- Abstand zwischen offenen Fenstern im Median 3 Würfe. 37 % der Folgefenster lagen direkt hintereinander, unter den alten, höheren Chancen.
- Folgen: Threads in rund 70 % der offenen Fenster. strange → Thread 13 von 14, trace 13 von 18, danger → Kampf 1 von 18.

**User20 (.270, additive Formel)** [Z]:
- 6 Würfe: inside 3/4/5 %, travel 10 %, dungeon 15/15 %.
- 1 offenes Fenster (Dungeonrast, trace).

**User21, erster Abschnitt (.276)** [Z, [Runordner](../testrun_10b/user-20261130-143042-276/README.md); nur PULSE gezielt ausgewertet, keine Gesamtbewertung]:
- 7 Würfe: inside 3/4/5/3/4/5 %, travel 10 % (Gildenhalle → Dungeon, zweistufig über das Tor).
- 1 offenes Fenster: meeting in der Gildenhalle bei 5 % (Wurf 1,89). Der GPT-Review nennt es einen „narrativ interessanten Einstieg in die Party“.
- Nicht gewürfelt: 4 Dungeonvorstöße (`dungeon_ahead`), kombinierter Rückweg (`dungeon_leg`, F1 natürlich bestätigt), offener Kauf (`hard_stop`), Boardlesen (`board`).
- Spielerfeedback dieses Abschnitts betrifft UI, Party und Dungeonbalance, nicht PULSE.

**Spielerwünsche und -eindrücke** (mit H-Kennungen, D Beleg C):

| Quelle | Aussage | Stand |
|---|---|---|
| User04 | Gegner außerhalb von Aufträgen, Begegnungen in der Stadt, Wunder und Magie, Banditenverstecke, „PULSE höhere Prio“ (C#50/#31) | PULSE umgesetzt; Verstecke und Wunder nur als Arttext |
| User08/User11 | „gefühlt oft Spuren oder merkwürdige Dinge, denen ich folgen müsste … abwechslungsreicher“; zwei überflutete Wege (C#51) | offen, an Forschung B delegiert |
| User11 | Banditen „cooler Encounter“; Zufallsbegegnungen dürfen schwerer sein, Gefahr vorher erkennbar (C#45) | teilweise (.212) |
| User19 | „als würde immer was passieren“, bekannter Weg um 9 Uhr mit Wachen (C#52) | Formel .269; Routenrisiko offen |
| User20 | Rastereignis am Ende statt Unterbrechung | regelgerecht, Wahrnehmungsfrage |

---

## 5. Stärken des heutigen Systems

- **Ein Fenster, deterministisch, replaybar.** Swipe und Reload würfeln nicht neu, kein Doppelwurf, kein zweiter Spawner. Das ist mehr Kontrolle, als die meisten verglichenen Systeme bieten (§8).
- **Spielerhoheit ist technisch gesichert.** Neue Figuren greifen nur im danger-Fenster an, niemand nimmt etwas weg, eine Rast wird vor der Buchung entschieden, spätere Schritte entfallen sauber.
- **Weltgebundene Stärke:** Gefahr folgt Population und Gebiet, nie dem Spielerlevel.
- **Billig:** keine zusätzlichen Modellaufrufe. Ruhige Züge kosten außer Envelope und Reisezeile keinen Text, und ruhige `#rest` brauchen keine Narration.
- **Gute Folgenquote:** 96 von 102 offenen Fenstern speicherten etwas. Die Welt wird also nicht nur erzählt, sondern auch festgehalten.
- **Saubere Grenzen nach Ort:** keine Gefahr in Stadt und Innenraum, sichere Unterkunft ohne feindliche Unterbrechung, Dungeongefahr nur aus echten Slots.
- **Wiederholungsschutz der Arten** wirkt nachweislich.

---

## 6. Schwächen und Grenzen

| # | Befund | Beleg | Ursache |
|---|---|---|---|
| S1 | Fenster ohne Bezug: jedes Ereignis beginnt bei null; offene Angelegenheiten, Personen und Populationen werden nicht angeboten | [C/P] §3.6, §9.4 | Engine liefert nur Art |
| S2 | Viele Haken ohne Ziel: 31–46 % trace/strange, fast immer neue `sign`/`mystery`-Threads | [Z/S] | Arttexte erfinden Spuren statt auf Weltinhalt zu zeigen |
| S3 | Motivwiederholung (Lichter, Überflutung) trotz Artenschutz | [Z] Tiefenanalyse §4.1; User11 | kein Motivgedächtnis |
| S4 | Jedes offene Reisefenster hält an, auch harmlose Begegnungen | [C] Kanon §2 | Regel .181 |
| S5 | Dungeon gehört je Wurf zu den ereignisreichsten Rahmen, mit vielen Haken; im natürlichen Spiel wenige Dungeonwürfe, weil Vorstöße nicht würfeln | [S/Z] §9.2, §4 | alte Formel behalten |
| S6 | Dungeon-Pendelweg in beiden Richtungen fensterfrei, wenn er jeweils in einer Nachricht gegangen und der Hinweg als Eintritt gelesen wird | [P] §3.7 | DUNGEON AHEAD + `dungeon_leg` |
| S7 | Offene Stadtorte als Innenraum, Stadtrand als sichere Unterkunft | [Z/P] §3.3, §3.8 | nur Ortsart entscheidet |
| S8 | Vorsicht (Wache, Lagerwahl) ohne Wirkung; Wache kostet nur | [C] §3.8 | nicht Teil von Paket C |
| S9 | Wiederbegegnungen hängen am Spieler; PULSE kennt keine bekannten Personen | [C/Z] §3.9 | bewusst offen (Tiefenanalyse §10) |
| S10 | Offene Konflikte bleiben stehen: kein Entwicklungsstand, keine Weitergabe, keine Agenda | [C/P] §3.10 | E5, Uhren, Sifting zurückgestellt |
| S11 | Stadtleben ohne Kalender: keine Markttage, Feste oder durchziehenden Händler | [C] `settlementLife` | statische Zeilen je Größe und Tageszeit |

Kein Befund verlangt höhere Chancen. Die Rückmeldungen nach Einführung von PULSE richten sich gegen Häufigkeit (User19) und Eintönigkeit (User11). Der Wunsch nach mehr Weltleben (User04) stammt aus der Zeit vor PULSE.

---

## 7. Historische Entscheidungen und wiedergefundene Ideen

**Kennungen:** Zuerst die kanonische Registerkennung ([Register](../ideenregister/REGISTER.md)), dann die Kennungen der H-Einzelberichte: IK = historische Ideen, D = Register-Vorschlag (WELT-, VERW-), INV = Inventur (H-B, V-). Wo die drei Einzelberichte abweichen, ist das vermerkt.

### 7.1 Offene oder zurückgestellte Ideen mit B-Bezug

| Register | Idee | Einzelberichte | Stand im Register (bzw. laut H) | Behandlung hier |
|---|---|---|---|---|
| [WELT-15](../ideenregister/REGISTER.md#welt-15) | PULSE Paket D (Auswertung, Parameter); Rest: Abklingzeit, Stadt-danger nachts, Reset nach Kampf, Lernen, „Rast, dann Reise“, **F1-b** | IK-B01 · H-B02 | teilweise, zurückgestellt (H: zurückgestellt bzw. teilweise durch .269) | Messplan §14; B5 erweitert F1-b um den Hinweg |
| [WELT-12](../ideenregister/REGISTER.md#welt-12) | Bekannte Personen bevorzugen; Gesprächsschutz weich/hart; Motivvarianten (Tiefenanalyse Paket C) | IK-B02 · H-B08 | nicht umgesetzt, zur Entscheidung (zwei Nutzerentscheidungen vom 15.11.) | A2–A4, A6/A7; §13 U4/U5 |
| [WELT-04](../ideenregister/REGISTER.md#welt-04) | Begrenzte NPC- und Fraktionsuhren | IK-B03 · H-B03 | nicht umgesetzt, zurückgestellt (IK: offen) | C1 (abgeleitet), C3 (echt) |
| [WELT-05](../ideenregister/REGISTER.md#welt-05) | Gerüchte und Wissensweitergabe außerhalb der Szene | IK-B04 · H-B04 | teilweise (in der Szene vorhanden), vorgeschlagen | C2 |
| [WELT-06](../ideenregister/REGISTER.md#welt-06) | Story Sifting als einzelner Anschlusshinweis | IK-B05 · H-B05 | nicht umgesetzt, vorgeschlagen | A2 |
| [NPC-07](../ideenregister/REGISTER.md#npc-07) | Plausible kleine Tagesroutinen | IK-B06 · H-B06 | zurückgestellt; Reviewereinwand „keine Tagespläne als Engine-Zustand“ ([ENT-56](../ideenregister/REGISTER.md#ent-56)) | nicht empfohlen (§10.3) |
| [NPC-06](../ideenregister/REGISTER.md#npc-06) | NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5) | – | zurückgestellt; keine Tick-Agenten ([ENT-08](../ideenregister/REGISTER.md#ent-08)) | nicht Teil von B; C1 als leichtere Alternative |
| [WELT-11](../ideenregister/REGISTER.md#welt-11) | Vorsichtsmaßnahmen senken das Rastrisiko | IK-B07 | nicht umgesetzt, vorgeschlagen (H: zurückgestellt, „nie verworfen“; D teils „ausgeschlossen“) | B3, ohne Verstecken |
| [WELT-17](../ideenregister/REGISTER.md#welt-17) | Routenbewertung, Gefahrenkarte | IK-B07 | nicht umgesetzt, vorgeschlagen; braucht kanonische Geografie | §9.1: geringe Wirkung (B9) |
| [UI-08](../ideenregister/REGISTER.md#ui-08) | Rast, Warten, Reise als Systemweg; Rest: Rast am Reisehalt, `#wait` | H-A23 | teilweise | unverändert |
| [WELT-16](../ideenregister/REGISTER.md#welt-16) | Wiederkehrende Abenteurer außerhalb von Dungeons | IK-B08 · H-B07 | teilweise (Dungeonkompanien), vorgeschlagen | A6 nach Dungeon-Vorbild |
| [WELT-13](../ideenregister/REGISTER.md#welt-13) | Städte-Grundgerüst nach Größe | IK-B10 · H-B09 | teilweise, gewünscht (Forschung G) | B7 Kalender als Ergänzung |
| [WELT-18](../ideenregister/REGISTER.md#welt-18) | Wetter und Ressourcen als PULSE-Modifikatoren | IK-B09 | zurückgestellt | nicht empfohlen |
| – (kein eigener Eintrag) | PULSE-Vielfalt „nicht immer Spuren/Reisestopp“ (Spielerwunsch User08/User11) | D: C#51 | im Register nur über WELT-12 (Motivvarianten) erfasst | A1–A5, B1; §17 |

### 7.2 Verworfen – darf hier nicht still zurückkehren

| Register | Ansatz | Folge für diesen Bericht |
|---|---|---|
| [ENT-13](../ideenregister/REGISTER.md#ent-13) | PULSE nach Zeitexposition, λ-Zeitrate, Reisegate ausweiten | nicht vorgeschlagen |
| [ENT-14](../ideenregister/REGISTER.md#ent-14) · [ENT-44](../ideenregister/REGISTER.md#ent-44) | eigener Reisewurf; Wandergegner-Spawner, wandernder Guard, 5–8-Nachrichten-Takt, Chancen nach Modellurteil | alle Vorschläge bleiben im einen Fenster |
| [ENT-35](../ideenregister/REGISTER.md#ent-35) | PULSE-Frequenzhebel ohne Beleg (höhere Raten, Cooldowns, feste Takte) | keine Chancenänderung vor User21; B4/B9 nur nach Daten |
| W5/W6-Fachplan §3, Ansatz B3 | nur Erzählerhinweis „die Welt lebt“ ohne Engine-Chance | Stufe 1 ergänzt Hinweise **im** Fenster, ersetzt es nicht |
| [ENT-20](../ideenregister/REGISTER.md#ent-20) | Gerüchte-Stufenabstieg, globaler Ruf, Story Sifting als gebuchter Thread; Recherche 28.10. §4.3: Engine erfindet keine Verfälschungen | C2 gibt nur wahre öffentliche Vorgänge als Hörensagen weiter; A2 bucht nichts |
| [ENT-56](../ideenregister/REGISTER.md#ent-56) | Uhr als Drehbuch; Tagespläne als Engine-Zustand | C1 schreibt keinen Ausgang vor; keine Tagespläne |
| [ENT-08](../ideenregister/REGISTER.md#ent-08) | laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustandsbank | keine Hintergrundagenten, kein neuer Speicher |
| [ENT-39](../ideenregister/REGISTER.md#ent-39) | Dauerstealth (versteckt rasten) | B3 kennt kein Verstecken, nur Warnung und Wetterschutz |
| [ENT-06](../ideenregister/REGISTER.md#ent-06) · [ENT-02](../ideenregister/REGISTER.md#ent-02) | formale Privatquests; geskriptete Kampagne, starres Drehbuch | keine Pflichtaufgabe aus Entwicklungen |
| [ENT-16](../ideenregister/REGISTER.md#ent-16) · [ENT-24](../ideenregister/REGISTER.md#ent-24) | Teleport; „Engine bucht zuerst“ | Reisevorschläge ändern keine Ankunftsregel |

**Neu gefunden, in keinem H-Bericht und keinem Registereintrag:**
- Party-`watch` ohne Nutzen (User18-Gegenreview: [.265](AVERETH_USER18_265_CLAUDE_GEGENREVIEW.md), [.266](AVERETH_266_USER18_PARTY_SPIELFLUSS_ABNAHME.md))
- fensterfreier Hinweg, wenn ein GO aus der Stadt als Dungeoneintritt gelesen wird (§3.7)
- Stadtrand, Marktplatz und Tor als Innenraum und sichere Unterkunft (§3.3, §3.8)

Feste, Markttage und fahrende Händler kommen in keiner historischen Quelle als Idee vor („Fest“ nur als Beispiel der Art `life`, W5/W6-Fachplan §4.5).

---

## 8. Vergleich mit anderen RPG-Konzepten

Ausführlich mit Belegkennzeichen in der [Quellenrecherche](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/quellen_extern.md); [P] dort = Primärquelle gelesen, [S] = Sekundärquelle. Hier nur, was für Avereth trägt.

| Konzept | Kern | Für Avereth | Urteil |
|---|---|---|---|
| **Overloaded Encounter Die / Hazard System** (Necropraxis, [2014](https://necropraxis.com/2014/02/03/overloading-the-encounter-die/), [v0.2](https://necropraxis.com/2014/12/23/hazard-system-v0-2/)) [P] | Ein Wurf je Zeiteinheit, je nach Umgebung gelesen; Seiten wie „Hinweis auf die nächste Begegnung“ und „Entspannung“ in sicheren Orten | Fast genau PULSE. Übertragbar ist die **Vorschattung**: Eine Spur zeigt auf etwas, das es wirklich gibt | **übernehmen** (A1) |
| **Hexcrawl** (The Alexandrian, [Teil 4](https://thealexandrian.net/wordpress/17333/roleplaying-games/hexcrawl-part-4-encounter-tables), [Teil 2](https://thealexandrian.net/wordpress/17320/roleplaying-games/hexcrawl-part-2-wilderness-travel)) [P] | ein Wurf je Wache; die Hälfte der Treffer sind **Orte** statt Wesen; Spuren führen zum Lager; vorsichtige Reise halbiert, Erkunden verdoppelt | Orte und Spuren mit Ziel gegen „Haken ins Nichts“; eine Reisehaltung wäre ein Hebel des Spielers | **anpassen** (A1, B8 optional) |
| **AI Director** (Left 4 Dead, [Booth 2009](https://cdn.fastly.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf)) [P] | Aufbau, Spitze, Abklingen, Entspannung; „pacing, not difficulty“; Bossereignisse als gemischter Stapel ohne direkte Wiederholung | Grundsatz passt. Die Avereth-Ausschlüsse (Kampf, Bedrohung, Pausenblock) sind schon eine grobe Entspannungsphase | **Grundsatz übernehmen**, keine Intensitätsmessung jetzt |
| **RimWorld-Erzähler** ([Wiki](https://rimworldwiki.com/wiki/AI_Storytellers)) [S] | Zyklen, Mindestabstand großer Bedrohungen, Zwang nach N Tagen; Bedrohung wächst mit Wohlstand | Zwang und Skalierung mit Wohlstand widersprechen Kanon (keine Garantie, keine PC-Skalierung) | **nicht übernehmen** |
| **Storylets / qualitätsbasierte Erzählung** ([Short 2016](https://emshort.blog/2016/04/12/beyond-branching-quality-based-and-salience-based-narrative-structures/), [Kreminski 2018](https://mkremins.github.io/publications/Storylets_SketchingAMap.pdf)) [P] | Bausteine mit Voraussetzungen und Gewicht; Auswahl nach Salienz | Arten sind grobe Storylets. Nützlich ist die **Bindung bekannter Elemente** (wer, wo, was offen), nicht ein Qualitätszählersystem | **anpassen** (A2, A6) |
| **Story Sifting** (Felt, [Winnow](https://mkremins.github.io/publications/WAWLT_FDG2020.pdf); Ryan, [Curating Simulated Storyworlds](https://escholarship.org/content/qt1340j5h2/qt1340j5h2.pdf)) [P] | Muster über dem Ereignisprotokoll finden halbfertige Geschichten | Avereth hat das Protokoll. Wenige fest programmierte Muster genügen, keine Abfragesprache | **anpassen** (A2, später C1) |
| **Talk of the Town** ([Ryan u. a. 2015](https://cdn.aaai.org/ojs/12825/12825-52-16341-1-2-20201228.pdf)) [P] | Wissen mit Quelle, Zeit, Art (beobachtet, erzählt, gelogen, verfälscht) | Avereths `knowledge.js` ist bereits so gebaut. Die Ausbreitungssimulation ist zu teuer | **Metadaten haben wir; Simulation vermeiden** (C2 lazy) |
| **Blades in the Dark – Uhren** ([SRD](https://bladesinthedark.com/progress-clocks)) [P] | Uhren nur für „komplexe oder vielschichtige“ Lagen; sichtbarer Fortschritt | Wenige, aus echten Vorgängen abgeleitete Stände statt vieler Uhren | **anpassen** (C1), echte Uhren später (C3) |
| **Fronts** (Apocalypse/Dungeon World) [S] | Bedrohung mit Vorzeichen, schreitet auch ohne Spieler fort, zeigt sich aber vorher | Vorzeichen über Spur/Gerücht, nie als Pflichtaufgabe | **anpassen** (C1) |
| **Ironsworn** ([SRD](https://tedtschopp.github.io/Ironsworn-SRD/Ironsworn%20SRD.html)) [P] | Ziele schwört der Spieler selbst; Orakelleiter für Wahrscheinlichkeiten | Bestätigt: Ziele gehören dem Spieler. Eine gewürfelte Gerüchtewahrheit entschiede Weltwahrheit über erfundenen Inhalt | **Grundsatz übernehmen**; Wahrheitswurf vorerst **nicht** |
| **Wildermyth-Ereignisse** ([Design](https://wildermyth.com/wiki/Event_design_philosophy)) [P] | Zufall unter gültigen Ereignissen, Besetzung aus der eigenen Gruppe, bleibende Spuren | Besetzung mit Bekannten statt Fremden | **übernehmen** als Präferenz (A6) |
| **Radiant AI / Radiant Story** ([Oblivion](https://gamesbeat.com/dimming-the-radiant-ai-in-oblivion/), [Skyrim](https://gamesbeat.com/bethesdas-nesmith-reflects-on-the-difficult-birth-of-skyrims-radiant-story-system/)) [S] | autonome Ziele führten zu absurden Ketten; Häufigkeit musste gedeckelt werden | Warnung vor Simulation; Rollenbesetzung ja, Auftragsflut nein | **vermeiden** (Simulation) |
| **Shadows of Doubt** ([Devlog](https://colepowered.itch.io/shadows/devlog/78044/shadows-of-doubt-devblog-15-moving-in-the-citizens)) [P*] | nur nahe dem Spieler und erst bei Bedarf rechnen | Grundsatz der **verzögerten Ableitung** (C1, C2) | **Grundsatz übernehmen** |
| **Generative Agents** ([Park u. a. 2023](https://arxiv.org/pdf/2304.03442v2)) [P] | NPC-Agenten mit Gedächtnisstrom; „thousands of dollars“ für 25 Agenten über zwei Spieltage | Architektur vermeiden; nur die Bewertung nach Aktualität × Wichtigkeit × Relevanz ist als deterministische Auswahl nützlich (Avereth nutzt sie schon in `retrieval.js`) | **vermeiden** |
| **AI Dungeon** ([Memory](https://help.aidungeon.com/faq/the-memory-system), [Story Cards](https://help.aidungeon.com/faq/story-cards)) [P] | kein Spielzustand; eingefügtes Wissen wird ignoriert oder ständig wiederholt | Bestätigt Avereths Engine-Zustand und **kurze, gefilterte Hinweise** statt langer Lorebeigaben | **Lehre** |
| **Pseudo-Random Distribution** (Dota) [S/nachgerechnet] | Chance steigt nach Fehlschlägen, fällt nach Treffer zurück; weniger Dürren und Häufungen | .269 ist bereits so gebaut (§3.2) | **vorhanden** |

**Gemeinsamer Befund:** Die überzeugenden Systeme machen ihre Welt nicht durch mehr Würfe lebendig, sondern indem ein Ergebnis auf etwas Bestehendes zeigt. Bei Necropraxis und im Hexcrawl ist das die Spur zum Lager, bei Wildermyth die Besetzung mit Bekannten, bei Fronts das sichtbare Vorzeichen. Wo Systeme NPCs selbst handeln lassen, entstehen Kosten und Absurditäten (Radiant AI, Generative Agents). Avereth hat mit Ereignisprotokoll, Threads und Wissensquellen die besseren Voraussetzungen für den ersten Weg und den Kanon gegen den zweiten.

---

## 9. Offline-Experimente

Alle Skripte und Rohdaten im [Belegordner](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/README.md). Die Artenwahl der Simulation ist in [400 von 400 Fällen gleich der Engine](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/kind_replica.json).

### 9.1 E1 – Historische Zugfolgen mit heutigen und alternativen Modellen [S]

Die 87 Folgen des Zensus mit ihrem echten Rahmen- und Tageszeitmix, je 2000 Läufe mit frischen Zufallswerten ([`sim276.json`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/sim276.json)):

| Modell | Fenster je 10 | Reise | Wildnis | Straße | Innen | Dungeon | Reisehalt je Etappe | gleiche Art direkt danach | offen nach offen |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| .268 (relativ, gemeinsame Serie) | 1,97 | 44,3 % | 25,6 % | 13,0 % | 7,7 % | 18,4 % | 44,3 % | 0 % | 29,1 % |
| **.276 (heute)** | **1,02** | **11,3 %** | **17,8 %** | **6,4 %** | **5,2 %** | **16,5 %** | **11,3 %** | **0 %** | **23,3 %** |
| .276 ohne Wiederholungsschutz | 1,02 | | | | | | | 21,1 % | |
| .276 mit Kartenstapel je Rahmen | 1,02 | | | | | | | 19,4 % | |
| .276, Halt nur bei danger/obstacle | 1,02 | | | | | | **4,7 %** (+6,6 % Vorbeiziehen) | 0 % | |
| .276, bekannter Weg −3 Punkte | 1,02 | 10,8 % | | | | | 10,8 % (bekannte Wege 9,1 % statt 12,1 %) | | |
| .276, nach Öffnung −3 im Bereich | 1,00 | 11,1 % | 17,3 % | | | 15,8 % | 11,1 % | | 18,3 % |

Leere Zellen: gleich der Zeile „.276 (heute)“.

Die .276-Werte bestätigen die .269-Abnahme (Reise 11,7 %, 0,96 je 10) [S].

### 9.2 E2 – Synthetische Drei-Tage-Läufe [S]

Annahmen je Spieltag:
- **Gilde:** 20 Würfe. Stadt, ein Ausflug zum Habitat und zurück, Gasthausschlaf.
- **Erkunder:** 15 Würfe. Drei Überlandetappen, Wildnis, Nachtlager draußen.
- **Dungeongänger:** 26 Würfe. Stadt, Hinweg, 14 Dungeonzüge mit Rast, kombinierter Rückweg ohne Fenster, Gasthaus.

| Profil | Fenster je Tag | Reisehalt je Etappe | Nachtlager unterbrochen | 3 offene in 5 Würfen (je Lauf) | längste Ruhe (Würfe, Median/95 %) | Anteil trace/strange |
|---|---:|---:|---:|---:|---|---:|
| Gilde .268 → .276 | 3,7 → 2,4 | 49 % → 13 % | – | 68 % → 29 % | 12/19 → 16/27 | 28 % → 26 % |
| Erkunder .268 → .276 | 4,2 → 2,4 | 46 % → 13 % | 26 % → 18 % | 87 % → 38 % | 7/11 → 12/21 | 38 % → 40 % |
| Dungeongänger .268 → .276 | 4,8 → **4,1** | 52 % → 12 % | 3 % → 3 % aller Pausen (Dungeonrast und Gasthaus) | 69 % → **60 %** | 12/21 → 15/24 | 44 % → **46 %** |
| Dungeongänger, Halt nur danger/obstacle | 4,1 | 5,7 % (+5,9 % Vorbeiziehen) | | | | |
| Dungeongänger, bekannter Weg −3 | 4,1 | 9,3 % | | | | |

**Lesart:**
- Die Entlastung durch .269 wirkt in Stadt und auf Reisen deutlich, im Dungeon kaum.
- Das Profil „Dungeongänger“ nimmt 14 würfelnde Dungeonzüge je Tag an. Natürlich würfeln Dungeonzüge seltener, weil jeder Vorstoß in einen neuen Abschnitt ein DUNGEON-AHEAD-Zug ist (User21: 0 von 4, §4). Die Dungeonwerte sind deshalb Obergrenzen.
- Wo im Dungeon gewürfelt wird (Umschauen, Rast, Gespräch), sind fast die Hälfte der offenen Fenster Spuren oder Seltsames.
- „Bekannter Weg −3“ wirkt klein, weil Reisen ohnehin selten anhalten.
- „Halt nur bei danger/obstacle“ senkt die Unterbrechungen um etwa die Hälfte (−51 % bis −58 %), ohne Ereignisse zu streichen.

### 9.3 E3 – Wiederholung und Gedächtnis [Z/S]

- **Arten:** Das vorhandene Gedächtnis von vier Arten verhindert direkte Wiederholung praktisch vollständig: 1 von 49 Paaren [Z], 0 % [S]. Ein Kartenstapel ist schlechter, weil er beim Mischen und über Rahmengrenzen hinweg Wiederholungen zulässt.
- **Empfehlung:** Arten-Gedächtnis unverändert lassen. Das Wiederholungsproblem liegt eine Ebene tiefer, bei den Motiven (§10.1 A4).
- **Abklingzeit und Nachklang:** Eine Abklingzeit nach einem offenen Fenster (−3 Punkte im Bereich) senkt „offen nach offen“ nur von 23 % auf 18 %. Kein ausreichender Grund für eine neue Regel vor User21.

### 9.4 E4 – Anknüpfungs-Prototyp an echten Spielständen [P]

[`proto_seeds.mjs`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/probes/proto_seeds.mjs) faltet jeden archivierten persönlichen Chat mit .276 bis vor jedes offene Fenster. Er wählt deterministisch aus vorhandenen Daten:
- höchstens eine offene Angelegenheit in der Nähe, die zur Art passt (Zuordnungstabelle im Skript)
- höchstens eine bekannte, abwesende Person dieses Gebiets mit gemeinsamer Erinnerung, nur für meeting, life und trouble

Ergebnis ([`seeds_out.json`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/ergebnisse/seeds_out.json)): **18 offene Fenster in 10 Läufen; 8 mit passender Anknüpfung (7 Angelegenheiten, 1 Person); im Mittel 47 Token.**

Beispiele:

| Lauf, Zug | Fenster | Angebotene Anknüpfung |
|---|---|---|
| .218, 38 | Wildnis, danger | Wolfsspuren und Schleifspuren von den zerstörten Reusen zum Schilf (sign) |
| .220, 15 | Wildnis, strange | Ein Junge lebt seit einem Monat bei den Goblins am Hügel (mystery) |
| .270, 13 | Dungeon, trace | Laut Wärter wandeln drei Tote am Treppenabsatz (threat) |
| .205, 26 | Innenraum, meeting | Schleifspuren enden an der versiegelten Steintür (mystery) |
| .218, 35 | Reise, meeting | Wirt der Copper Kettle (Person) – **unplausibel** auf der Landstraße |

**Lehren:**
- Anknüpfbarer Stoff entsteht nach rund 10–20 Zügen. Die ersten Fenster einer Kampagne bleiben frei, und das ist gut so.
- Personen brauchen strengere Plausibilität: Wohn- oder Arbeitsort am Ereignisort beziehungsweise am Reiseziel, keine Lieblingsfiguren auf fremden Wegen.
- Für danger und trace liegt der wertvollste Bezug nicht in Threads, sondern in den Populationen und Dungeon-Slots, die die Engine ohnehin kennt (A1).

### 9.5 E5 – Kosten [P]

- Kein vorgeschlagener Baustein braucht einen Modellaufruf, eine Änderung am Planner- oder Extractor-Prompt oder einen neuen Zustand.
- Zusätzliche Token fallen nur bei offenem Fenster an: rund 10–20 % der Züge, siehe §11.
- Die Ableitungen laufen über vorhandene Threads, Personen und Slots und sind gegenüber Fold und Kontextaufbau vernachlässigbar (unter einer Millisekunde; geschätzt, nicht gemessen).

### 9.6 Grenzen der Experimente

Die Experimente zeigen nicht, ob der Narrator eine Anknüpfung gut erzählt, ob Spieler sie bemerken oder ob „Vorbeiziehen“ als lebendig oder als verpasste Gelegenheit empfunden wird. Das ist Gegenstand von User21 und späteren natürlichen Läufen (§14).

---

## 10. Entwicklungsmöglichkeiten und Alternativen

**Gemeinsame Regeln für alle Vorschläge:**
- ein Fenster, ein Wurf, keine neue Würfelquelle für Begegnungen
- keine Buchung ohne Erzählung und Extraktion
- keine Pflichtaufgabe
- Gerüchte bleiben Behauptungen, und NPCs wissen nur, was sie erworben haben
- die Engine erfindet keine Inhalte, sie verweist auf vorhandene

Jeder Baustein nennt, was dauerhaft gespeichert werden müsste.

### 10.1 Stufe 1 – Bessere Narrator-Informationen ohne neue Mechanik

| # | Baustein | Spielwirkung | Speicher | Token |
|---|---|---|---|---|
| **A1** | **Weltbeleg statt Erfindung.** Ein offenes trace, strange oder danger nennt, worauf es zeigt, wenn die Engine es kennt: im Dungeon die Art des nächsten noch freien Slots dieser Ebene (Vorschattung echter Begegnungen), draußen eine etablierte Population des Gebiets („Spuren der Schilfwölfe“). Ohne Beleg bleibt der heutige Text. | Spuren führen zu etwas, das es gibt. Weniger tote Haken (S2), stimmiger Dungeon (S5) | keiner (Slots, Populationen vorhanden) | +5–15 |
| **A2** | **Anknüpfung an offene Angelegenheiten** (Sifting light). Bei offenem Fenster deterministisch höchstens eine offene Angelegenheit in der Nähe, die zur Art passt, als Möglichkeit: „If it fits, this can grow from … ; else something new.“ | Organische Fortsetzungen aus echter Vorgeschichte (S1, S10) | keiner; für Paket D optional die Thread-ID im vorhandenen `pulse.rolled` | ≈ 47, in rund 40 % der offenen Fenster |
| **A3** | **Spielarten und Haltungen.** Die vorhandenen Hinweislisten (heute nur trace/obstacle) auf alle Arten erweitern: etwa Bitte, Irrtum, Warnung, Angebot, Zeuge eines fremden Problems, Handwerk, Durchreisende. Jede Variante bietet ausdrücklich Ignorieren, Beobachten oder Verfolgen an. Gewählt wird über den vorhandenen Wurf. | Abwechslung ohne starre Ereignisliste (S3); Spieler wählt den Grad der Beteiligung | keiner (Inhalt in `rules.json`) | ±0 bis +20 (ersetzt den heutigen Hinweis) |
| **A4** | **Motivgedächtnis.** Eine Zeile mit den letzten zwei PULSE-Vorfällen, abgeleitet aus `pulse.rolled` und den Threads desselben Zugs: „Recent incidents (do not reuse their motif): …“ | gegen Lichter-Lichter-Überflutung (S3) | keiner (aus Events abgeleitet) | ≈ 25–35, nur offen |
| **A5** | **Ortsfamilien als Inhalt.** Hinweise je Ortsmerkmal aus Ortsnamen oder Ortsart: Furt, Fluss, Wald, Straße bei der Stadt, Dorf, Hafen, Markt. Etwa Fährmann, Köhler, Pilger, Viehtrieb, Zollstreit, Marktaufseher. Technik wie die heutigen Dachwörter. | Unterschiedliche Wege fühlen sich unterschiedlich an | keiner | wie A3 |
| **A6** | **Bekannte Person als Möglichkeit** (Nutzerentscheidung 15.11. Nr. 1). Nur meeting, life und trouble, nur eine lebende, abwesende Person mit Wohn- oder Arbeitsort an diesem Ort beziehungsweise am Reiseziel und mit gemeinsamer Erinnerung. Formuliert als „NOT YET SHOWN“ wie die Ankunftskarte. | Wiederbegegnungen ohne Quote (S9) | keiner | ≈ 35 |
| **A7** | **Gesprächsvorrang, weich** (Nutzerentscheidung 15.11. Nr. 2). Läuft ein persönliches Gespräch, steht das Ereignis am Rand und unterbricht es nicht. | schützt soziale Szenen | keiner | ≈ 15 |

**Bewertung:** Stufe 1 nutzt nur Vorhandenes, ist vollständig replaybar und kann keinen Zustand beschädigen. Risiko: Der Narrator könnte eine Möglichkeit als Pflicht lesen. Deshalb gilt dieselbe Formulierung wie bei der Ankunftskarte (optional, „else something new“). A1 und A2 lösen zusammen den größten Teil von S1, S2 und S3. Zugleich sind sie die Vorstufe zu C1, denn sie bringen offene Angelegenheiten überhaupt wieder in die Szene.

### 10.2 Stufe 2 – Kleine Erweiterungen bestehender Regeln (Nutzerentscheidung nötig)

| # | Baustein | Spielwirkung | Speicher | Bemerkung |
|---|---|---|---|---|
| **B1** | **Halt nach Art.** Nur danger und obstacle halten die Reise an. meeting, trace, strange und life werden „unterwegs bemerkt“: Die Reise geht weiter, der Narrator erzählt den Vorfall im Vorbeigehen, und der Extractor kann wie heute einen Ort nach Bericht oder einen Thread speichern, zu dem Alaric später zurückkehren kann. | Reisehalte −51 % bis −58 % (historische Folgen 11,3 → 4,7 %) [S], ohne Ereignisse zu streichen; Haken werden zu besuchbaren Orten (Hexcrawl: „Orte statt Wesen“) | keiner | **Kanonänderung** §2 (.181) |
| **B2** | **Offene Stadtorte als Straße.** Wortliste nach dem Muster der Dachwörter (square, market, gate, bridge, quay, dock, ferry, yard, verge, row, lane). Folgen: Chance 3 → 5 %, die Arten trouble und trace werden möglich, Rast dort hat Sicherheit „street“. | Markt und Tor wirken wie Markt und Tor (S7, S11) | keiner (abgeleitet) | klein |
| **B3** | **Vorsicht wirkt, ohne zweiten Wurf.** Wache (Party-`watch` oder Alarics ausdrückliche Wache mit Begleiter) ändert nicht die Chance, sondern die Folge: Ein unterbrechendes danger kommt **angekündigt** (Gegner auf MEDIUM/LONG, alle wach, kein Überraschungsvorteil). Ein bewusst geschützter Lagerplatz (Überhang, Höhle, Dickicht, Dach) schließt das Wetterhindernis aus. Kein Verstecken, keine Tarnung. | Wache lohnt ihre Kosten; natürliche Entscheidungen beim Lagern (S8) | keiner (vorhandenes Party-Feld; Lagerort ist ein Ort) | Abgrenzung zu verworfenem „versteckt rasten“ |
| **B4** | **Dungeon-Chance angleichen** (Optionen: unverändert / additiv 3 + 12 + Zähler / Grundwert 10) | weniger Fenster beim Dungeongänger (S5) | keiner | erst nach User21; natürlich wenige Dungeonwürfe, A1 ist vermutlich wirksamer |
| **B5** | **Kombinierte Reisen symmetrisch.** Der Überlandteil eines kombinierten Weges (hin und zurück) würfelt das Reisefenster. Ist es offen, endet die Etappe vor dem Tor, und DUNGEON AHEAD wird in diesem Zug nicht reserviert. | Der häufigste Weg ist nicht mehr garantiert ereignisfrei (S6) | keiner | F1-b plus Hinweg; mittlerer Eingriff (Reihenfolge Fenster vor `aheadEvents`) |
| **B6** | **Diagnose für Paket D.** In `pulse.rolled`: gewählte Spielart, Anknüpfung, Weltbeleg; `pulse.outcome` zählt Threads je Art | messbare Wirkung von Stufe 1 | 2–3 Felder in vorhandenen Events | technisch notwendig zur Auswertung; keine Regeländerung, keine Nutzerentscheidung nötig |
| **B7** | **Abgeleiteter Siedlungskalender.** Markttag, Festtag oder durchziehender Händlerzug als reine Funktion aus Seed, Siedlung und Tag. Gleiches Ergebnis bei jedem Aufruf, also ohne Speicher widerspruchsfrei. Erscheint in `SETTLEMENT LIFE` und als Vorrang für life-Spielarten. | Städte und Dörfer bekommen Rhythmus (S11) | keiner | Inhaltstabelle; gehört zu B oder G |
| B8 | Reisehaltung (vorsichtig/zügig/erkundend) als Faktor | Hebel des Spielers (Hexcrawl) | keiner | **nicht empfohlen** jetzt: neue Entscheidung je Reise, Nähe zu Stealth-Regeln |
| B9 | Bekannter Weg −3 | bekannte Wege ruhiger | keiner (Ortsverlauf) | **nicht empfohlen**: Wirkung klein [S] |

### 10.3 Stufe 3 – Begrenzte, mechanisch verwaltete Weltentwicklung

| # | Baustein | Spielwirkung | Speicher | Risiko |
|---|---|---|---|---|
| **C1** | **Entwicklungsstand offener Angelegenheiten (abgeleitete Uhr).** Für offene `threat`/`mystery`/`request`-Threads aus echten Vorgängen ergibt sich ein Stand aus der seit `since`/`updated` vergangenen Spielzeit, in wenigen Stufen mit Varianz aus dem Seed: „frisch“ → „man spricht davon“ → „die Leute handeln selbst“ → „es ist größer geworden“. Gezeigt nur, wenn Alaric im Gebiet ist oder mit Ortsansässigen spricht. Die Stufentexte sind allgemein: Druck, keine erfundenen Tatsachen. Was erzählt wird, bucht der Extractor wie heute. Eine Erledigung durch Alaric stoppt den Stand. | Die Welt wartet nicht auf Alaric; offene Konflikte bekommen Zeitgefühl (S10), ohne Hintergrundprozess | **keiner** (aus Thread-Zeitstempeln abgeleitet) | Narrator könnte Stufen als Ausgang lesen; deshalb nur Drucktexte, nie „erledigt“ |
| **C2** | **Gerüchte zum Kontaktzeitpunkt (lazy).** Spricht Alaric mit einer kontaktreichen Person in derselben Siedlung (Wirt, Händler, Gildenpersonal), erhält der Narrator höchstens eine Zeile „local talk (hearsay, not engine truth)“. Sie stammt aus öffentlichen Vorgängen dieses Gebiets: Threads ohne `secret`, älter als einige Stunden, von Zeugen am Ort gesehen oder an einem öffentlichen Ort geschehen. Nie Wissen, das nur Alaric hat. Wird es erzählt, bucht der Extractor wie heute `learn` mit `how: rumor`, also `suspects`. | Gerüchte und nachvollziehbare Wissensweitergabe ohne Simulation | **keiner** neu (Wissenszeilen entstehen erst bei Erzählung) | Wissen muss plausibel erworben sein: Regel „öffentlich + gleiche Siedlung + Zeit“ |
| C3 | **Echte Konflikt- und Fraktionsuhren** (historisch W8): höchstens drei je Region, Ticks bei `time.advanced`, volle Uhr mit kleinen Engine-Folgen | spürbare Weltbewegung | neue Events `clock.*` (kleiner Teil des Protokolls, keine zweite Datenbank) | Drehbuchgefahr, Pflegeaufwand, E5-Entscheidungen; **erst nach C1/C2 und nachgewiesener Passivität** (IK R5:117) |
| – | NPC-Tagesroutinen als Zustand, Ausbreitungssimulation, Agenten je Figur | – | zweite Zustandsbank | **nicht empfohlen** (Kanon §10, [ENT-08](../ideenregister/REGISTER.md#ent-08), [ENT-56](../ideenregister/REGISTER.md#ent-56)) |

**Warum C1 und C2 keine Uhren oder Ausbreitungssysteme im klassischen Sinn sind:** Sie werden nicht fortgeschrieben, sondern im Moment des Bedarfs aus dem Protokoll abgeleitet. Das ist der Grundsatz von Shadows of Doubt (§8). Darum bleiben sie replaybar, ohne Hintergrundlauf und ohne Speicher. Sie erzeugen keine Begegnungen und keinen Wurf, sondern nur einen Stand bekannter Dinge.

**Seltene Entdeckungen** (Abgrenzung zu Forschung G): A3 kann eine seltene Spielart „etwas Bemerkenswertes“ für trace und strange in Wildnis und Dungeon enthalten, deterministisch etwa 1 von 20 offenen Fenstern. Gemeint sind ein Ort, ein Wunder oder ein altes Zeichen, keine freie Beute. Gegenstände entstehen nur über die bestehenden Fundregeln.

---

## 11. Erwartete Wirkung

| Baustein | Spielgefühl [H] | Zustand | Komplexität | Token je Zug im Mittel (geschätzt) | Modellaufrufe | Performance |
|---|---|---|---|---|---|---|
| A1 Weltbeleg | hoch (Spuren mit Ziel) | – | klein | +1 | 0 | – |
| A2 Anknüpfung | hoch, wächst mit Kampagnenlänge | – | klein–mittel | +2 | 0 | Thread-Scan |
| A3/A5 Spielarten, Ortsfamilien | mittel–hoch | – | klein (Inhalt) | +1 | 0 | – |
| A4 Motivgedächtnis | mittel | – | klein | +3 | 0 | – |
| A6/A7 bekannte Person, Gesprächsvorrang | mittel–hoch / mittel | – | klein | +2 / +1 | 0 | – |
| B1 Halt nach Art | hoch (weniger Unterbrechung) | – | klein, Kanon | ±0 | 0 | – |
| B2 Stadtorte | mittel | – | klein | ±0 | 0 | – |
| B3 Vorsicht | mittel | – | klein–mittel | ±0 | 0 | – |
| B5 kombinierte Reisen | mittel | – | mittel | +1 | 0 | – |
| B7 Kalender | mittel | – | klein (Inhalt) | +2 in Siedlungen | 0 | – |
| C1 Entwicklungsstand | hoch [H], unbelegt | – | mittel | +3 | 0 | Thread-Scan |
| C2 Gerüchte lazy | mittel–hoch [H] | – | mittel | +2 | 0 | Thread-/Zeugen-Scan |
| C3 echte Uhren | unklar | neue Events | hoch | +5 | 0 | Tick je Zeitbuchung |

Annahme für die Token-Spalte: offene Fenster in 10–20 % der Züge; Zahl × Anteil, gerundet. Zum Vergleich: Envelope und ruhige Reisezeile kosten heute 47–68 Token **pro betroffenem Zug**.

---

## 12. Empfohlene Entwicklungsrichtung

**„Weniger erfinden, mehr anknüpfen.“** Avereths Fenster sind nach .269 selten genug. Lebendiger wird die Welt, wenn jedes offene Fenster auf echte Vorgeschichte, echte Bewohner oder echte Bedrohungen zeigt und offene Dinge spürbar weiterleben.

1. **Zuerst Stufe 1 (A1, A3, A4, B6), dann A2.** Diese Bausteine sind ohne Kanonänderung möglich, sofort messbar und rückbaubar. A6/A7 folgen, sobald der Nutzer die beiden offenen Entscheidungen vom 15.11. trifft.
2. **Danach je eine Nutzerentscheidung zu B1, B5, B2 und B3.** Diese sind klein im Code, aber spielerisch bedeutsam. B4 erst mit User21-Dungeondaten.
3. **C1 und C2 erst, wenn natürliche Läufe trotz Stufe 1 eine passive Welt zeigen.** Ein Messpunkt: offene `threat`/`mystery`-Threads, die über einen Spieltag ohne jede Erwähnung bleiben. C3 erst danach und nur mit eigener Fachplanung.
4. **Keine Chancenänderung vor User21**, außer der Nutzer entscheidet B4 bewusst. Kein Cooldown, keine Routenbewertung, keine Wettermodifikatoren.

---

## 13. Offene Nutzerentscheidungen

| # | Frage | Optionen | Empfehlung |
|---|---|---|---|
| U1 | Soll jedes offene Reisefenster anhalten? | a) ja (Kanon .181) · b) nur danger/obstacle, andere „unterwegs bemerkt“ (B1) | **b**, nach Stufe 1 |
| U2 | Kombinierte Dungeonreisen (F1-b und der neue Befund zum Hinweg) | a) beide Richtungen fensterfrei lassen · b) Überlandteil würfelt in beiden Richtungen (B5) · c) nur Rückweg | **b**, symmetrisch; sonst a beibehalten und bewusst dokumentieren |
| U3 | Dungeon-Chance | a) unverändert · b) additiv angleichen · c) Grundwert senken | **a** bis User21; A1 zuerst |
| U4 | Bekannte Personen in passenden Fenstern bevorzugen (15.11. Nr. 1) | a) nein · b) ja, sparsame Möglichkeit mit Ortsbindung (A6) | **b** |
| U5 | Gesprächsschutz (15.11. Nr. 2) | a) keiner · b) weich (A7) · c) hart | **b** |
| U6 | Soll Vorsicht wirken? | a) nein · b) Wache = angekündigte Gefahr, geschützter Platz = kein Wetterhindernis (B3) · c) Wache senkt Chance | **b** |
| U7 | Offene Stadtorte und Stadtrand | a) wie heute Innenraum/sicher · b) als Straße (B2) | **b** |
| U8 | Abgeleiteter Siedlungskalender (Markttag, Fest, Händlerzug) | a) nein · b) ja als Kontext (B7) | **b**, Zuständigkeit B oder G klären |
| U9 | Entwicklungsstand offener Angelegenheiten (C1) und Gerüchte zum Kontaktzeitpunkt (C2) | a) nein · b) nach Passivitätsbeleg · c) sofort | **b** |
| U10 | Echte Konflikt- und Fraktionsuhren (C3) | a) zurückgestellt lassen · b) Fachplan | **a** |
| U11 | Vorschläge dieses Berichts ins Register übernehmen (§17) | a) nach GPT-Bewertung bei der nächsten Registerpflege · b) nicht übernehmen | **a** |

---

## 14. Gestaffelter Implementierungsplan (für eine spätere Fachplanung)

| Stufe | Inhalt | Dateien (voraussichtlich) | Voraussetzung | Ausdrücklich nicht |
|---|---|---|---|---|
| **B-0 Messplan User21** (kein Code) | Je Rahmen und Tageszeit zählen: Würfe, offene Fenster, Arten, `pulse.outcome`, Reisehalte und Zusatzzüge bis zum Ziel, Rastunterbrechungen, Nutzung kombinierter Wege, Dungeonfenster und Anteil trace/strange. Spielerfeedback zu „zu viel / zu wenig / eintönig“. | Auswertungsskript nach [`census_stats.py`](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/probes/census_stats.py) | User21-Originale | keine Chancenänderung |
| **B-1 Weltverankerte Fenster** | A1, A3, A4 (A5 als Inhalt), B6 | `pulse.js` (`lineFor`, `eventCue`), `living.js` (Lesezugriff Slot), `rules.json` (Spielarten, Ortsfamilien), `context.js` | keine Nutzerentscheidung | keine neue Art, keine Chance, kein Zustand |
| **B-2 Anknüpfungen** | A2; A6/A7 nach U4/U5 | `pulse.js`, `threads.js` (Lesen), `context.js` (`arrivalPeople`-Muster) | B-1 | keine Anwesenheitsbuchung, keine Quote |
| **B-3 Regeländerungen** | B1 (U1), B5 (U2), B2 (U7), B3 (U6), B4 (U3), B7 (U8) – je einzeln | `pulse.js`, `commands.js`, `settlement.js`, `party.js`, `rules.json`, Kanon §2/§8 | jeweilige Entscheidung | kein zweiter Wurf, kein Verstecken |
| **B-4 Welt in Bewegung** | C1, C2 | `threads.js`, `knowledge.js` (Lesen), `context.js` | Passivitätsbeleg (U9) | kein Tick-Prozess, keine Buchung ohne Erzählung, keine Verfälschung |
| B-5 optional | C3 mit eigener Fachplanung | – | U10 | kein Drehbuch |

Jede Stufe ist ein eigener Build mit Rot-/Grün-Tests auf dem Ausgangscommit, gezielten Host-Smokes und anschließendem GPT-Diffreview. Replay-Fingerprints ändern sich in B-1/B-2 nur in Narratorprompts und müssen dort einzeln begründet werden.

---

## 15. Abnahmematrix

D = Unit/Replay · H = isolierter ST-Host-Smoke · N = natürlicher Lauf.

| Baustein | Prüfung | D | H | N |
|---|---|---|---|---|
| alle | genau ein `pulse.rolled` je geeignetem Zug; gleicher Wurf bei Swipe, Regenerate, Edit, Reload; Würfelstrom unverändert | ✓ | ✓ | – |
| alle | kein neues Zustandsfeld außer B6-Diagnose; Save/Reload identisch | ✓ | ✓ | – |
| alle | keine Änderung an Planner- und Extractor-Prompts (außer begründet) | ✓ | – | – |
| A1 | trace im Dungeon nennt die Art des nächsten freien Slots; ohne Slot heutiger Text; draußen nur etablierte Populationen; nie Werte oder Stufen | ✓ | ✓ | ✓ (gefühlte Vorschattung) |
| A2 | höchstens eine Anknüpfung; nur offene, passende, nahe Threads; deterministisch; nie `secret`; ohne Treffer keine Zeile; nichts wird gebucht | ✓ | – | ✓ (Aufgriffquote, Störgefühl) |
| A3/A5 | Spielart aus vorhandenem Wurf; Verteilung gleichmäßig; Ignorieren bleibt möglich | ✓ | – | ✓ (Abwechslung) |
| A4 | Motivzeile aus Events; nach Reload identisch | ✓ | – | ✓ (weniger Motivwiederholung) |
| A6 | Person nur mit Ortsbindung und gemeinsamer Erinnerung; „NOT YET SHOWN“; Rückkehrschutz greift | ✓ | ✓ | ✓ |
| B1 | nur danger/obstacle setzen den Halt; andere Arten: Ankunft am Ziel möglich, Ort oder Thread nach Bericht bleibt besuchbar | ✓ | ✓ | ✓ (Reisefluss) |
| B2 | Marktplatz und Tor Straße; Rast dort „street“; Innenräume unverändert | ✓ | ✓ | – |
| B3 | Wache: danger angekündigt, kein Überraschungsvorteil, Chance unverändert; geschützter Platz: kein Wetterhindernis; kein Stealth | ✓ | ✓ | ✓ |
| B5 | Überlandteil würfelt hin und zurück; offenes Fenster hält vor dem Tor; keine zweite Begegnungsreferenz | ✓ | ✓ | ✓ |
| B7 | Kalender deterministisch je Seed/Siedlung/Tag, gleich bei jedem Aufruf | ✓ | – | ✓ |
| C1 | Stand nur aus Zeitstempeln; nie erfundene Tatsache; Erledigung stoppt | ✓ | – | ✓ |
| C2 | nur öffentliche Vorgänge derselben Siedlung, Mindestalter, nie `secret`, nie Alarics Privatwissen; Buchung nur als `rumor` → `suspects` | ✓ | ✓ | ✓ |
| Wirkung | Paket-D-Kennzahlen gegen B-0-Basis: Reisehalte, Zusatzzüge, Anteil trace/strange, Motivwiederholungen, Spielerurteil | – | – | ✓ |

---

## 16. Reproduktion und Belege

Siehe [Belegordner](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/README.md). Alle Proben laufen gegen einen lokalen Worktree des Produktcommits `d2a4ba58` (`ENG=<worktree>/avereth-engine`), ohne Netz und ohne Modell. Der Zensus liegt unverändert im User19-Runordner.

**Selbst geprüft:** Code, Proben, Zensuszahlen, Simulation, Prototyp. **Aus fremden Berichten übernommen und gekennzeichnet:** Reise-Zusatzzüge und Erstreiseanteile (User19-Gegenreview), natürliche Fallbeschreibungen .191 (Tiefenanalyse), H-Statuswerte (drei H-Berichte), externe Quellen (Quellenrecherche mit eigenen Prüfkennzeichen).

---

## 17. Zuordnung zum Ideen- und Entscheidungsregister (Vorschlag)

Nach [01 · Ideen- und Entscheidungsregister](../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister) gehören neue Ideen in [`ideenregister/register.json`](../ideenregister/register.json). Dieser Bericht ändert das Register **nicht**, aus drei Gründen:
- Die Vorschläge stehen noch vor der GPT-Bewertung und der Nutzerentscheidung.
- Weitere Forschungsaufträge laufen parallel und können dasselbe Register berühren.
- Der Auftrag umfasst Bericht, Belege und Forschungsindex.

Die Tabelle ist so gefasst, dass sie bei der nächsten Registerpflege direkt übernommen werden kann. N1–N3 erhalten bei Übernahme die jeweils nächste freie WELT-Nummer. Für alle neuen Einträge gilt `entscheidung.durch`: „Reviewer (Claude, Forschung B)“, also eine Empfehlung, keine Nutzerentscheidung.

| Vorschlag | Register | Art der Übernahme | Vorgeschlagener Stand |
|---|---|---|---|
| A1 Weltbeleg statt Erfindung (Spur zeigt auf Slot oder Population) | **neu N1** „PULSE-Fenster an Weltbeleg binden (Vorschattung)“ | neuer Eintrag, `forschung` B, siehe WELT-01/WELT-12 | nicht umgesetzt · vorgeschlagen |
| A2 Anknüpfung an offene Angelegenheiten | [WELT-06](../ideenregister/REGISTER.md#welt-06) | Beleg ergänzen: Prototyp 8 von 18 Fenstern, 47 Token; Leitplanke unverändert („nie gebucht“) | vorgeschlagen |
| A3/A5 Spielarten, Haltungen, Ortsfamilien; Spielerwunsch „nicht immer Spuren“ (C#51) | [WELT-12](../ideenregister/REGISTER.md#welt-12) (Motivvarianten) oder **neu N2** „PULSE-Vielfalt innerhalb der Arten“ | Spielerwunsch User08/User11 als eigener Eintrag sichtbar machen | nicht umgesetzt · gewünscht (Spielerwunsch) |
| A4 Motivgedächtnis | N2 bzw. [WELT-12](../ideenregister/REGISTER.md#welt-12) | Rest ergänzen | vorgeschlagen |
| A6/A7 bekannte Person, Gesprächsvorrang | [WELT-12](../ideenregister/REGISTER.md#welt-12) | Rest „A1–A3 als Plan“ korrigieren: Plan A (Rückkehrschutz) ist in .276 umgesetzt (`world.js` 293–316, 649, 4042); offen bleiben die zwei Nutzerentscheidungen | zur Entscheidung |
| B1 Reisehalt nach Art | [WELT-02](../ideenregister/REGISTER.md#welt-02) | neuer Rest „nur danger/obstacle halten an“, Kanon §2 betroffen | vorgeschlagen |
| B2 offene Stadtorte als Straße, Stadtrand nicht sicher | [WELT-03](../ideenregister/REGISTER.md#welt-03) / [WELT-01](../ideenregister/REGISTER.md#welt-01) | Beobachtung: 45 von 234 inside-Würfen an offenen Orten; Rest ergänzen | vorgeschlagen |
| B3 Vorsicht wirkt (Wache kündigt an, Lagerplatz schützt vor Wetter) | [WELT-11](../ideenregister/REGISTER.md#welt-11) | Besitzstand „nur Dachwörter“, Beobachtung „Party-watch ohne Nutzen“, Leitplanke „kein Verstecken (ENT-39)“ | vorgeschlagen |
| B4 Dungeon-Chance | [WELT-15](../ideenregister/REGISTER.md#welt-15) | Rest ergänzen: Dungeon nach .269 häufigster Rahmen (Simulation) | zurückgestellt |
| B5 kombinierte Reisen symmetrisch | [WELT-15](../ideenregister/REGISTER.md#welt-15) (F1-b) | Rest erweitern: auch der als Eintritt gelesene Hinweg ist fensterfrei | zur Entscheidung |
| B6 Diagnosefelder | [WELT-15](../ideenregister/REGISTER.md#welt-15) | Rest ergänzen | vorgeschlagen |
| B7 abgeleiteter Siedlungskalender | [WELT-13](../ideenregister/REGISTER.md#welt-13) oder **neu N3** „Markttage, Feste, Händlerzüge als abgeleitete Weltfakten“ | neue Idee (keine historische Quelle) | nicht umgesetzt · vorgeschlagen |
| B8/B9 Reisehaltung, bekannter Weg | [WELT-17](../ideenregister/REGISTER.md#welt-17) | Beobachtung: Wirkung „bekannter Weg −3“ klein (Simulation) | vorgeschlagen, nicht empfohlen |
| C1 abgeleiteter Entwicklungsstand offener Angelegenheiten | [WELT-04](../ideenregister/REGISTER.md#welt-04) | Rest ergänzen: abgeleitete Variante ohne Ticks und ohne Speicher als Vorstufe | zurückgestellt |
| C2 Gerüchte zum Kontaktzeitpunkt | [WELT-05](../ideenregister/REGISTER.md#welt-05) | Rest ergänzen: lazy Ableitung statt Verbreitung; Leitplanken unverändert | vorgeschlagen |
| C3 echte Uhren | [WELT-04](../ideenregister/REGISTER.md#welt-04) | unverändert | zurückgestellt |
| Pflegehinweis | [WELT-15](../ideenregister/REGISTER.md#welt-15) | Leitplanke „Kanon §8 beschreibt noch die Paket-A-Formel“ ist seit `6823a292` erledigt | – |
