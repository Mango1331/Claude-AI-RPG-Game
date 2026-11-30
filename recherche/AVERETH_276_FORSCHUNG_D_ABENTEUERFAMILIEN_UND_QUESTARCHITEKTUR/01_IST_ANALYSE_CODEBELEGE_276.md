# Forschung D · Beleg 01 · Ist-Analyse der Questarchitektur auf .276

**Grundlage:** Produktcommit [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443), Build `4.3.0-c.6.6.276`, nur lesend in einem getrennten Worktree geprüft. Zeilenangaben beziehen sich auf `avereth-engine/` dieses Commits. Abkürzung für Links: `B = https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d2a4ba580d5c4f5113994746bf5f48b801e61443/avereth-engine/`.

Kennzeichnung: **aktiv** = in einer neuen .276-Kampagne erreichbar · **ruhend** = Code und Tests vorhanden, in neuen Kampagnen nicht erzeugt · **historisch** = nur für ältere Kampagnenformen · **fehlt** = nicht vorhanden.

## 1. Auftragsquellen und Statusmodell

| Befund | Beleg | Status |
|---|---|---|
| Nur `guild_contract` ist formal. Neue Kampagnen starten mit `private_quests: false`; `quest.offer` des Extractors wird dort mit `private_quests_disabled` abgelehnt. | `src/engine.js:83`, `src/content.js:101`, `src/v4/world.js:1226`, `:4072` | aktiv |
| Statusfolge: `listed → active → completed`, außerdem `abandoned`, `failed`, `expired` (Tagesboard), `taken_by_other`; `offered` nur für Privatarbeit. | Fold `src/v4/domain.js:236–309` | aktiv |
| Vertragsschein (`obj.slip.*`) bei Annahme, Siegel `READY` durch die Engine, Ablage beim Abschluss. | `src/v4/guild.js:148`, `:490`, `src/v4/domain.js:239–255` | aktiv |
| Statuseigentum: `quest.status`, `quest.delivery`, `guild.board`, `guild.standing` sind Engine-Zustand; Notizen, Fortschritt, Bereitschaft und Reisen gehören der Erzählung. | `src/v4/ownership.js:23–31`, `:100–106` | aktiv |

## 2. Gildenboard und Auftragsgenerierung

| Befund | Beleg | Status |
|---|---|---|
| Prototype C erzeugt jeden Tag ein vollständiges neues Board; Ruleset 2 nutzt das Profil `count_hunt_clear`, für Novice und Proven mit Weltprogression und Mindestumfang 4. | `src/v4/runtime.js:760–781` | aktiv |
| `boardProfile`: Lieferungen werden für Proven und für die Jagdprofile nicht neu erzeugt (`noDelivery`); eine Dungeon-Ebenenräumung, wenn ein passender bekannter Dungeon existiert; die übrigen Plätze sind Jagden. Effektiv **4 Jagden + 1 Räumung oder 5 Jagden**. | `src/v4/guild.js:716–724` | aktiv |
| Prompt: „Escort is not generated on this board“; im Jagdprofil „never delivery, GIVE, escort or mixed replacement work“. | `src/v4/guild.js:830–831`, `:847` | aktiv |
| Prüfung `simpleListingWhy`: neue Arbeit nur `GO/FIND/DEFEAT`; Jagd = genau ein `DEFEAT` mit Zahl und Ort; Räumung = ein `DEFEAT` ohne Zahl für eine bekannte Ebene; Lieferung mit strukturiertem Empfängerdeskriptor `delivery {v:1, mode, recipient_kind, recipient, place}` bleibt geprüft, wird aber nicht neu zugelassen. | `src/v4/guild.js:732–777` | aktiv / Lieferung ruhend |
| Buchung: `count_rule: 'killed'`, Aufgabe „Only engine-recorded kills of this population count. Return to the Guild to claim payment.“; Jagdort mit Population (`place.created`), Altersstufe und Levelfenster. | `src/v4/guild.js:1252–1320` | aktiv |
| Quote Novice: Einstiegsjagd (L1, qty 1, minor), Jagden L4–7 und L8–14. Proven: lokale E-Jagden mit Warnung vor Gruppen und Ausnahmeindividuen. | `src/v4/guild.js:1028–1036`, `content/rules.json` `guild.outdoor_boards` | aktiv |
| Fremde Abenteurer nehmen Aufträge weg: Funktion vorhanden, Rate `0 %`. | `src/v4/guild.js:1322`, `rules.json guild.board.taken_by_others_pct_per_day` | aktiv, wirkungslos |
| Kosten: ein Board-Generatoraufruf je Halle, Rang und Spieltag, höchstens eine Reparatur. | `src/v4/runtime.js:784–812` | aktiv |
| Der Generatorprompt enthält weiterhin allgemeine Leitlinien (Ursache, Auftraggeber, Endzustand, alternative Lösungen) und zwei Strukturbeispiele, darunter eine **Rettung mit Siegel**; im Zählprofil sind diese Familien aber unzulässig. | `src/v4/guild.js:805–819` | Text aktiv, Familie gesperrt |

## 3. Verben und Zielarten

`VERBS` kennt 13 Verben (`src/v4/guild.js:27`): `GO, FIND, TALK, GET, GATHER, GIVE, DELIVER, USE, REPAIR, DEFEND, ESCORT, ATTACK, DEFEAT`.

| Verb | Neue Boards .276 | Vorhandene Auswertung |
|---|---|---|
| `DEFEAT` | einziges Arbeitsverb | Enginezählung `defeatTally` (`guild.js:224`), Räumung `clearDone` (`living.js:814`) |
| `GO`, `FIND` | im Zählprofil verboten (nur Altprofil als Wegnotiz) | keine eigene Prüfung |
| `DELIVER`, `GIVE` | ruhend | Empfangsquittung `quest.delivered`, Provenienz, Empfänger/Ort (`delivery.js:138–289`) |
| `ESCORT` | ruhend | Reisebeginn `quest.journey`, Begleiterkennung, READY-Sperren (`catalog.js:253`, `world.js:2561–2577`) |
| `GATHER`, `GET` | ruhend | „Waren sind die Arbeit“: Gegenstände bei der Abgabe in der Hand, Verbrauch durch die Gilde (`guild.js:436–449`, `:521–545`) |
| `TALK`, `USE`, `REPAIR`, `DEFEND`, `ATTACK` | ruhend | nur erzählte Bereitschaft (`quest.ready`) und gemischte Arbeit; keine eigene Weltprüfung |

## 4. Annahme, Überlappung, Fortschritt, Abschluss

| Schritt | Regel | Beleg |
|---|---|---|
| Annahme | Mitglied, Rang ≤ eigener Rang, an der Halle des Boards oder bedingt nach einem `go` dorthin, Notiz vom heutigen Tag. | `src/v4/commands.js:1632–1672` |
| Überlappung | Eine aktive Räumung je Dungeon/Ebene (`activeClearConflict`), keine zweite aktive Jagd auf dieselben Zielschlüssel `population:`, `slot:`, `new:` (`activeHuntConflict`). Der Generator erhält die aktiven Ziele und darf sie nicht erneut anbieten. | `src/v4/guild.js:107–146`, `:960–978` |
| Fortschritt Jagd | Todesfälle seit dem Annahmezug, Populationszugehörigkeit, Altersstufe und Levelfenster; Vertreiben nur ohne `count_rule`. | `src/v4/guild.js:224–295` |
| Fortschritt Räumung | Ebene nach Annahme von Alaric geräumt; früher oder von anderen geräumt zählt nicht. | `src/v4/living.js:814–826` |
| Fortschritt Lieferung | Quittung nur aus spielerautorisiertem GIVE/DROP, nie aus `object.move` des Extractors; ein Stück Fracht nie für mehrere Verträge. | `src/v4/delivery.js:254–289` |
| Erzählte Bereitschaft | `quest.ready` ist eine Behauptung; `finishReady` verweigert sie bei fehlender Zählung, fehlender Lieferung, Eskorte ohne gemeinsame Reise, offener Ebene oder abgelehnter Übergabe. | `src/v4/world.js:2476–2603` |
| Firewall | Gildenverträge aus Erzählung verboten, `quest.close completed` für Gildenverträge verboten, Abgabe als „Ziel erledigt“ verboten. | `src/v4/firewall.js:281–318` |
| Abschluss | `quest.turn_in` an einer Halle oder bedingt bei Ankunft; `contractReady` ist die eine Prüfung; Auszahlung, Quest-XP (`Level × 15 × Typfaktor × 5`), Teilung über `party_work`, Partyansprüche, Status `completed`. | `src/v4/commands.js:1674–1713`, `src/v4/guild.js:508–593`, `src/progression.js:62` |
| Aufgabe | `quest.abandon`: keine Zahlung, kein XP; Schein zurück an der Theke. | `src/v4/commands.js:1715`, `src/v4/guild.js:167` |
| Aufstieg | Fünf abgeschlossene Verträge des aktuellen Rangs plus Machtrang; abgeleitet, nicht gespeichert. | `src/v4/guild.js:1344–1359` |

## 5. Freie Absprachen und organische Anlässe (ohne Questdatensatz)

| Baustein | Inhalt | Beleg |
|---|---|---|
| Threads | Arten `mystery, threat, sign, request, promise, debt, rumor, other`; Parteien `who`, `recall_at` (Ort, an dem es wieder wichtig wird), Auflösung nur durch gezeigte Klärung; `sign/threat` verblassen, die übrigen bleiben. | `content/deltas.json` `thread`, `src/threads.js:14`, `:116` |
| Gemeldete Orte | `place.reported` (told/map/rumor/written) erzeugt einen wählbaren Ort `known: reported`, der bei Ankunft `visited` wird; falsche Berichte werden markiert. | `src/v4/known.js:1–95` |
| Wissen | Augenzeugenschaft erzeugt Fakten; Gerücht, Hörensagen und Schluss erzeugen nur `claim` mit Wahrheit `unknown`; Haltung `knows/believes/suspects`. | `src/delta.js:580–633`, `src/knowledge.js:89–150` |
| Party-Absprachen | Angebot/Annahme mit Auftrags-ID, Festbetrag oder Hälfte, Anzahlung/Teilbetrag, Koordination. | `content/deltas.json` `party`, `src/party_rewards.js` |
| Geschenke | `coin.gift` als freiwillige Gabe; Lohn für Privatarbeit nur im historischen Privatmodus. | `src/v4/world.js` `finishPayment`, `src/v4/private_jobs.js:46` |

Es gibt **keinen** mechanischen Abschluss, keine Belohnung und keine XP für Threads. Ihre Auflösung ist eine Erzählfeststellung.

## 6. Tatenbuch (Laufbahn)

`career.recorded` bucht kompakte Lebenslaufdaten mit stabilem Quellschlüssel; dieselbe Quelle zählt nur einmal (`seen`). Erfasst werden Kampfstatistik, Stil und vier Taten (`Giant Slayer`, `Against the Odds`, `Extraordinary Survival`, `Remarkable Development`). `classQuality` leitet daraus die Freigabe einer Rare-Klassenentwicklung ab. Aufträge, Erkundung, Rettung oder Wissen erzeugen **keine** Einträge. Belege: `src/v4/feats.js:6–120`.

## 7. Klassifikation der Familien

| Familie | Code | In neuer .276-Kampagne | Gezielte Tests (Auswahl) |
|---|---|---|---|
| Zählbare Weltjagd (Population, Alter, Fenster) | vorhanden | **aktiv**, 4–5 je Board | `tests/v4/patch_batch101_guild.test.js`, `run13/14_board` |
| Dungeon-Ebenenräumung | vorhanden | **aktiv**, 0–1 je Board | Dungeon-/Living-Tests |
| Lieferung (strukturierter Empfänger, Provenienz) | vorhanden | **ruhend** | `tests/unit/patch10b_board_delivery.test.js`, `patch10b_run11_delivery_facts.test.js` |
| Eskorte (gemeinsame Reise) | vorhanden | **ruhend** | Fälle in `tests/v4` (Journey/Escort) |
| Beschaffung (`GATHER/GET` als Ware) | vorhanden | **ruhend** | Prototype-C-Warenpfad |
| Gemischte Arbeit (`REPAIR/DEFEND/TALK/USE`) | nur Erzählbereitschaft | **ruhend** | – |
| Formale Privataufträge | vorhanden | **historisch** (`private_quests:false` seit .83) | `tests/unit/patch10b_private_jobs.test.js` |
| Freie Absprachen, Gerüchte, Orte, Wissen | vorhanden | **aktiv**, ohne Mechanik | Thread-/Known-Tests |
| Aufklärung, Rettung, Schutz, Bergung als prüfbare Ziele | **fehlt** | – | – |
| Mehrstufige oder alternative Ziele, Teilerfolg | **fehlt** (nur `ready_alternative` für Altjagden) | – | – |

## 8. Hinweise zur Wiederverwendung

1. `contractReady` ist bereits die eine Abschlussprüfung für alle Abgabewege. Eine neue Familie braucht dort eine weitere Zielart, keinen neuen Abgabeweg.
2. Die Zählung einer Jagd ist eine reine Funktion des gefalteten Zustands seit dem Annahmezug. Dieses Muster trägt auch für Besitz, Wissen, Ort und Lebensstatus.
3. `slipMarks` wird am Ende jeder Weltanwendung aufgerufen (`src/v4/world.js:2361`) und bucht `READY` einmal. Das ist der natürliche Ort für ein späteres Einrasten vorübergehender Lagen.
4. `huntTargets` definiert Überlappung bereits über mechanische Zielschlüssel statt über Titel. Dieselbe Idee lässt sich auf Personen, Gegenstände und Ebenen verallgemeinern.
5. Die Lieferprovenienz verhindert bereits, dass ein Gegenstand mehrere Verträge erfüllt.
6. Das Tatenbuch besitzt bereits Quellschlüssel mit Einmalzählung.
