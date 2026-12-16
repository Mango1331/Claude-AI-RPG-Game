
## double_booking
Das ist kein Produktfehler, sondern ein Artefakt der Wiedergabe. Im Spielverlauf bucht .301 jedes der drei Angebote nur einmal.

(1) Die Bezeichnung „Wiedergabe .301“ in korpus.md stimmt nicht genau. load.mjs/x_kinds.mjs zählen nicht in einem neuen .301-Lauf, sondern lesen die gespeicherte Referenz tests/replay/reference/batch.json.gz. Deren Kopf nennt Engine 4.3.0-c.6.6.292, sha 2d6d393d. Eigene Nachspiele der sechs Fälle mit .301 (Worktree, inkl. Stufe 0) und mit .300 (.300 (8a840f39)) liefern für alle sechs Fälle dieselben Ereignisse wie die Referenz. Die Zahlen gelten also auch für .300/.301.

(2) Mechanismus: tools/replay/replay.mjs replayRun (Z. 149: `const copy = convert ? convert(chat.slice(0, i + 1), i) : chat.slice(0, i + 1)`) spielt jeden Fall einzeln auf dem AUFGEZEICHNETEN Vorzustand des Laufs .125 nach, nicht als Kette. Im Original (Build 4.3.0-c.6.6.125) bekamen die Spielerzüge b17-warrior#69, #185 und b19-warrior#163 eine CLARIFY-Rückfrage ohne Abbuchung und wurden verborgen (is_system). Gebucht wurde erst nach der Umformulierung in #75, #187 und #165. Die neuere Engine bucht schon beim ersten Zug, ohne Rückfrage. Der zweite Fall wird aber wieder auf dem historischen Vorzustand gespielt, in dem das Angebot noch offen und das Gold noch da ist. Darum bucht auch er. x_kinds.mjs (Z. 97, 149: bookedReplay/dupesOf) addiert die Ausgaben dieser unabhängigen Einzelfälle. Die beiden Buchungen liegen also in zwei verschiedenen kontrafaktischen Welten.

(3) Kettenprobe: Die neuen Ereignisse des ersten Falls wurden vor den zweiten Fall gesetzt. Dann bucht der zweite Fall in allen drei Paaren nichts, in .300 und .301 gleich:
- t68.4: offer.accept l1+l2 → refused „no such line“ (src/v4/commands.js:2717). Bad und Handtuch sind erledigt; das Angebot bleibt nur wegen l3/l4 (Abendessen, Ale) offen.
- t184.14: ebenfalls „no such line“. Die Mahlzeitzeile bleibt nach src/v4/trade.js:437 servedLine absichtlich offen, die Bettzeile ist erledigt.
- t162.13: Das Angebot ist geschlossen („accepted“). Die Planerantwort mit der ID scheitert an der Schemaprüfung („.offer: expected object|null, got string“), der Zug wird nicht ausgeführt.

Dazu kommt die allgemeine Sperre in commands.js:2642 (`o.status !== 'open'` → 'no open offer'). Auch die Probe einer zweiten Mahlzeit auf der offenen Zeile l2 bucht nichts (refused „not in that amount“). Einen Weg zu einer Doppelbuchung im echten Spiel habe ich nicht gefunden.

(4) Seit wann: mindestens seit der Referenz .287 (b4abc8ab). In arch5/reconciliation.json.gz (Paket 5 gegen b4abc8ab) haben #69/#75/#163/#165 keine geänderten Ereignisse, und notes_p34.json beschreibt #185 schon als Buchung, bei der sich nur offer.closed unterscheidet. Ohne git lässt sich der genaue Build nicht bestimmen. recherche/AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md hatte #69/#75 bereits mit demselben Ergebnis geprüft (verkettet keine zweite Transaktion).

Der Abgleich aller Handelsbuchungen ohne Questlohn zeigt: Die Referenz bucht nur an 4 Stellen, wo das Original im selben Fall nicht buchte, darunter genau die drei verborgenen Rückfragezüge. Umgekehrt bucht sie an 5 Stellen nicht, wo das Original buchte (4 freie Zahlungen sind dort pending).

## quest_rewards
Das ist ebenfalls ein Artefakt der Wiedergabe. Ursache ist das Gebietsmodell der Jagd (Arch-Paket 3, §13.4.5), nicht der Handel. Mit den 19 Bestandsfehlern hängt es nicht zusammen.

Befund: Im Original gibt es 31 Questlohn-Buchungen (transaction.completed mit d.quest), alle in der Antwort beim Abgabezug an der Gildenhalle. Die Referenz (.292) zahlt nur b17-rogue#218. Das ist der einzige CLEAR-Auftrag (Dungeonebene), keine Zähljagd. Alle 30 anderen sind DEFEAT-Jagden. Bei ihnen meldet die Wiedergabe proof.checked ok:false, mode count_short, „the engine counts 0 of N …“, cmd.completed ok:false, System „TURN-IN REFUSED“. Mechanismus: Der aufgezeichnete Vorzustand stammt aus der Zeit vor dem Gebietsmodell. Die Jagden haben dort kein q.hunt.area (im Skript als „hunt ohne area“ erkannt). src/v4/guild.js:263 defeatTally (Z. 278: `const alloc = q.hunt ? huntAllocation(s, content) : null`) ordnet keiner Jagd ohne Gebiet eine Tötung zu, also ist der Zählstand 0. src/v4/quests/blocks.js:100 gibt dann none(„the engine counts …“) zurück, und es gibt keine Auszahlung. Eine Spielstandmigration ist laut tests/helpers/area_model.js bewusst nicht vorgesehen.

Gegenprobe: Dieselben 31 Fälle mit der Testübernahme areaChat (tests/helpers/area_model.js) zahlen in .300 und .301 jeweils 31 von 31. Ohne Übernahme zahlen beide 1 von 31. Belegt ist das auch im Archiv: In arch5/reconciliation.json.gz (Paket 5, Engine-Label .287, gegen b4abc8ab) verlieren alle 30 Jagdfälle transaction.completed, coin.changed und quest.status (Ursachen u. a. quests_guild, area_model). Die Gebietsgegenprobe area_check nennt für sie p_equal_p2: true. Die Lücke besteht also seit der Referenz der Architekturtransformation (720e7466) und wurde damals als angepasster Altbestand angenommen.

Zu den 19 Bestandsfehlern: Alle 19 betreffen Weg- und Reisezeit, Halt-Anteile, PULSE-Reise, Ortsberichte und Kontextregister (z. B. quest_families.test.js:502 „walk from the hall 15 min“: 5 !== 15; naturtest_chains:180: travel 60 fehlt; mechnt_waytime: 20 !== 60). Keiner betrifft Auszahlung oder Questabgabe. Der Questlohn-Befund ist in .300 und in der Referenz .292 identisch (1/31). Nebenbefund: .301 weicht in 29 der 31 Questfälle anderweitig von der Referenz ab, .300 in keinem. Es kommen place.created für Stadtviertel hinzu, und Reisezeiten ändern sich (b17-rogue#218: travel 60 → 20). Das passt zu derselben .301-Wegzeitänderung, die die Bestandsfehler auslöst. Die Referenz wurde für .301 nicht neu geschrieben (npm test „current“ führt replay:check nicht aus). Die Questlohnzahl ändert das nicht.

## classification
wiedergabeartefakt

## evidence
Skripte (alle offline, nur lesend) in [Notizen]/reassess/side/:
- s1_cases.mjs, s0_records.mjs: Handelsereignisse und Datensätze der Fälle, Original gegen Referenz.
  Ergebnis: #69/#185/#163 sind im Original is_system, ohne Ereignisse, gefolgt von einer CLARIFY-Systemnachricht (#70: „Which exactly do you accept …“); erst #75/#187/#165 buchen.
  In der Referenz bucht schon #69 („transaction.completed offer.t68.4 l1,l2 gold 3; coin.changed 27“) und #75 noch einmal mit demselben Vorzustand-Gold 27. Entsprechend #185/#187 (42) und #163/#165 (8).
  Aufnahmebuild record.build: 4.3.0-c.6.6.125. Referenzkopf: engine 4.3.0-c.6.6.292, sha 2d6d393d.
- s2_replay.mjs <root> → s2_out_301.json (experiment/trade-architecture:avereth-engine, 4.3.0-c.6.6.301) und s2_out_300.json (.300 (8a840f39):avereth-engine, .300).
  dup: 6/6 Fälle gleich Referenz, je 1 transaction.completed. chain: zweiter Fall tx=0 (t68.4 und t184.14 „no such line“, t162.13 Planer abgewiesen).
  quest: faelle 31, hist 31, einzeln 1, mit_gebiet (areaChat) 31, Grund 30× „the engine counts N of M“. einzeln_gleich_referenz: .300 31/31, .301 2/31.
- s5_diff.mjs: erste Abweichung .301 gegen Referenz in Questfällen = place.created loc.town.<stadt>.0 (Viertel); b17-rogue#218 travel 60→20.
- s6_chain3.mjs, s7_chain_full.mjs: Kette mit vollem Planersatz. b19-warrior#165: action=abort, interp.error „$.commands[0] (offer.accept): .offer: expected object|null, got string“. b17-warrior#75/#187: cmd.resolved refused „no such line“.
- s9_meal.mjs: offene Mahlzeitzeile l2 von t184.14 nach Buchung #185; drei Formulierungen, darunter „another supper“, alle refused „not in that amount“, keine Buchung.
- s3_quest.mjs, s4_qdetail.mjs: 31 Questlohnfälle (Liste in s3-Ausgabe). b17-warrior#114 Referenz: proof.checked ok:false „the engine counts 0 of 5 wolf“, Original ok:true + transaction.completed 150.
- s8_shift.mjs: Handelsbuchungen ohne Questlohn. In beiden 67; nur Referenz 4 (b17-warrior#69, #185, b19-warrior#163 – alle verborgen –, b19-mage#151); nur Original 5 (b17-rogue#19, #247, b18-rogue#131, b18-warrior#227, b19-warrior#157).

Archivbelege:
- tests/replay/reference/arch5/reconciliation.json.gz: 30/30 Jagdfälle verlieren transaction.completed gegen b4abc8ab; area_check p_equal_p2 true. #69/#75/#163/#165 nur class diagnostic, keine Ereignisänderung.
- arch5/notes_p34.json zu b17-warrior#185.
- main:recherche/AVERETH_WERKSTATT_CHARAKTER/REPLAY_293.md Z. 16 („Doppelbuchung geprüft … erzeugt #75 weder eine zweite Transaktion noch einen erneuten Abzug“).
- Bestandsfehler: [Notizen]/out/npm_test_301_baseline.json, alle 19 sind Zeit-, Weg- oder Ortsassertionen.

Codestellen (Zeilen von commands.js im Experimentzweig mit Stufe 0; auf dem Produktstand c5ba68ec liegen 2642 und 2717 bei 2639 und 2714, die übrigen Stellen sind gleich):
- tools/replay/replay.mjs:149 (Einzelfall auf aufgezeichnetem Vorzustand)
- tools/v5x/corpus/x_kinds.mjs:97/149 (Summe über Einzelfälle)
- src/v4/commands.js:2642, 2717
- src/v4/trade.js:437
- src/v4/guild.js:263/278
- src/v4/quests/blocks.js:100
- tests/helpers/area_model.js (areaChat)

Die Hauptzahlen der Korpusauswertung („gebucht“, Questlohn 62 usw.) beruhen für batch auf den aufgezeichneten Originalereignissen. Betroffen ist nur die Nebenzeile gebucht_batch_wiedergabe_301 bzw. doppelbuchung_…_wiedergabe_301.

## report_wording
Bei der Nachauswertung des Batch-Korpus fielen in der gespeicherten Referenz (.292; für die betroffenen Fälle gleich .300 und .301) drei scheinbare Doppelbuchungen desselben Angebots und nur 1 statt 31 Questlöhnen auf. Beides entsteht durch die Wiedergabe, nicht im Produkt. Jeder Fall wird einzeln auf dem aufgezeichneten Vorzustand des Laufs .125 nachgespielt. Dort hatte die damalige Engine die erste Zusage mit einer Rückfrage beantwortet; die neuere Engine bucht schon diesen Zug, der spätere Fall findet das Angebot im alten Zustand aber noch offen vor. Verkettet man die Fälle, bucht .301 jedes der drei Angebote genau einmal. Die zweite Zusage wird abgewiesen („no such line“) bzw. scheitert schon an der Planerprüfung. Die fehlenden Questlöhne gehen auf Jagdaufträge im alten Format ohne Gebiet zurück, die das Gebietsmodell mit 0 Tötungen zählt. Mit der Testübernahme ins Gebietsmodell werden alle 31 Löhne gezahlt. Mit den 19 Bestandsfehlern von .301 (Weg- und Reisezeit) hat das nichts zu tun. Einzelfall-Wiedergaben eignen sich daher nicht, um Buchungen zu zählen; für Aussagen über Gold und Inventar braucht es Kettenläufe.
