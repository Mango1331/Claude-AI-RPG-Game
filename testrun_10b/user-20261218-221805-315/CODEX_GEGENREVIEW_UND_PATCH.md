# U37 · Gegenreview und Korrekturpatch

[Auftrag](AUFTRAG_CODEX_U37_PATCH.md) · [GPT-Befunde](REVIEW.md) · [Erstexport](MANIFEST.json) · [Fortsetzung](continuation-01/MANIFEST.json)

## Befundstand vor der ersten Änderung · 19.12.2026

A0 `experiment/211-openrouter-helper-single-runner` bei `f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1`, Build .315, V4-Karte .295. Zwischen Reviewbasis fca69813 und main 390828faf kamen ausschließlich die zwei Aufträge hinzu. Der installierte SHA lässt sich aus einem Buildstring allein nicht nachweisen.

Beide Feedbacktexte und den gesamten Review einschließlich §6–8 gelesen. Beide Manifeste byteweise geprüft, einschließlich Git-Blob-IDs, Archiv- und entpackter SHA-256. Die 10 Teile des ersten Logs und die 9 des Suffixes jeweils in Manifestreihenfolge verbunden, entpackt, binär aneinandergehängt und als UTF-16 gelesen. Rekonstruktion 15.705.726 Bytes, SHA-256 `c7ded7577c09cd1fbd2aff2442ba3d624cfb7c6a5448994d9f0c9df96cc1b1c6`. Der anonymisierte Präfix ist zehn Bytes länger als das private Original. Dessen unredigierter Hash bleibt naturgemäß ungeprüft. Keine Treffer für ETIMEDOUT, ECONNRESET, HTTP 429, TypeError, ReferenceError oder SyntaxError.

Alle 119 bzw. 186 Eventlisten gegen die jeweilige Chatzeile geprüft. 20 ältere Chatzeilen unterscheiden sich, sämtliche 119 alten Ereignisblöcke sind identisch enthalten. Einmaliger Fold der 1.924 Events des zweiten Snapshots ergibt T119, L17, Mossback Warrens L2/s3. M0–268, 134 Spielerinputs, Seed 387896609, XP ×1,5. Alle 186 Blöcke tragen .315. Die Exportdaten belegen Spielbuchungen. Bildfolgen und RAM des Nutzerbrowsers sind darin nicht messbar.

### Einzelprüfung und Arbeitsplan

Die letzte Spalte bezeichnet den Prüf- und Umsetzungsweg. Die folgenden Paketberichte schreiben diesen Ausgangsbefund fort. A behandelt den Spielfluss, B die Bedienwege, C die freie Welt und Darstellung.

| ID | Eigener Befund auf .315 | Paket und Entscheidung |
|---|---|---|
| U37-01 | M208 echter Halt und insgesamt 34 scene.moved. Zwischenbild nur Nutzerbeleg. frame/voyage trennt Vorschau und Ergebnis. | B · N→X in Chromium verzögern, Übergang bis Buchung halten |
| U37-02 | M13/41/75/111/167 Position ohne Kampf. frame.book erkennt diese Bewegung nicht als eigenen Effekt. | B · kurze echte Ortsbewegung |
| U37-03 | M12 ein Slime-Verbund mit zweimal threat=false. groupJoiners schließt B aus. M110 zwei FREE-Gegner ganz ohne Gruppe, daneben ein neutraler Hund mit aggressivem Profil. | A · tatsächliche Monstergruppe verteidigt sich, Hund bleibt draußen |
| U37-04 | M38 A separat, B/D gemeinsame Gruppe, übrige Tiere nicht präsent. M39 Wachsamkeit, M43 gemeinsamer Kampf. | A · Trennung erhalten, Reaktion zeigen |
| U37-05 | M74 beide Goblins derselbe Slot, vorsichtig, LONG/unaware. sceneSprint verändert in M75 nur A. | A · gemeinsame Position bei belegtem Verband |
| U37-06 | M75/167 Sprint ohne Antwort über commands.sceneSprintStep. | A · offene Annäherung an Angreifer als verbrauchte Aktion |
| U37-07 | M31–38 und M161 wiederholte Suchabsicht. Jagdziel und Fortschritt bereits bekannt. | B · kontextuelle Suchaktion |
| U37-08 | M161 go plus Suche, M162 Unterort. voyage-plan nimmt auch solche go an. | B · Nahsuche kurz, Route erhalten |
| U37-09 | M34 Nest, M36 group_unclear, M38 drei präsente Ziele. Kein Nachweis einer verlorenen gültigen Auswahl. | A/B · X-Vertrag und tatsächliche Auswahl prüfen |
| U37-10 | M6/105/125 drei alte Capture-Aushänge, M153 vier Recover. planBoard gewichtet, hold_days bindet Altbestand. | B · leichte Begrenzung bei ausreichendem Pool |
| U37-11 | M105 FREE+KEEP und M153 DEFEAT qty 2 sind unterschiedliche Zähler. Exakter Screenshot fehlt. | B · klare Einheiten, Vertrag bewahren |
| U37-12 | 52 extract.applied, darunter mehrstufige Jagd. Erstfund verlangt Weltübernahme. | B · Routine kürzen, offene Fakten und besondere Ziele schützen |
| U37-13 | M39→171 und M45→177. rewards-model verdichtet offene Angebote, Punkte konkurrieren im selben Fenster. | B · Namen, Gründe und beide Aktionen |
| U37-14 | M169 Richtungsauswahl, M173 Needle-Edge. class_growth wertet Historie, Investitionen und Tags aus. | B · Belege auf Karten |
| U37-15 | Slime und Wolf haben bereits Figuren. Kein Bildnachweis über alle Spezies. | C · Katalog gegen cast/rig prüfen, neue Kunst separat |
| U37-16 | Nur eine Rogue-Laufbahn im Export. Nutzungs- und Ausrüstungsdaten unterscheiden. | B · Warrior/AGI, Rogue/Precision und STR prüfen, keine Namensgarantie |
| U37-17 | M185 Gambeson. gear.json hat Light und Heavy, die Karte erklärt die Abwägung nicht. | B · Kategorien und begrenzte Abwägung an realen Werten |
| U37-18 | M243 Ausrüstung außerhalb Kampf. Aktiver Kampf sperrt normales Anlegen. | B · Waffenwechsel als Minor mit Besitzprüfung |
| U37-19 | M189/191/241/245 Handel löst allgemeine Geld-/Objektereignisse aus. Offener Tresen fehlt im Effektfilter. | B · sichtbare Kassenquittung, verdeckte Arbeit messen |
| U37-20 | M191 862 G, Preis 930 G. mountCounter erreicht das separate trade.ask nicht. | B · direkt verhandeln, bindendes Angebot erforderlich |
| U37-21 | atlas-model hat Raumdaten, keine allgemeine Habitatübersicht. | C · nur bekannte Gefahr, relativen Vergleich trennen |
| U37-22 | Atlas hängt von travelOptions und Ortsidentität ab. Fehlen eines Zielknopfs für Gebiet ohne Kind im Nutzerbericht. | C · Zugang und freie Suche ohne Vertrag prüfen |
| U37-23 | M201 Novice→Proven bei fünf vollen Aufträgen und E. guild.promotion funktioniert. | B · Board-Zugang und kurzer Clerk-Kommentar |
| U37-24 | Taktisches Stehen beim Angriff deckt einen freiwilligen Verzicht nicht ab. | A · explizites Warten über Kampfrunde |
| U37-25 | M208 fünf wache aggressive Wölfe, M209/211 zwei Schritte ohne Gegenaktion, erst M213 Initiative. | A · erste offene Annäherung und Reaktion verbinden |
| U37-26 | combat-motion liest gespeichertes Tempo, schreibt Auswahl nicht zurück. | B · gemeinsame Präferenz |
| U37-27 | Engine-Median 20→43 ms, Fold 3→8 ms, Maxima 57→63 und 8→11. Kein Leaknachweis. | B · Browserprobe am Tresen, kein App-Port |
| U37-28 | M225/227 INT 5 gegen 3, 86/96 zu hoch. M229 Clarify, M231 Erfolg 30, M235 bezahlt. field_action ruft generische attemptEvents. | A · einfache Arbeit mit Zeit, echte Hindernisse weiter prüfen |
| U37-29 | M247 bis Sonnenaufgang, M250 geschlossene Stände in Prosa. Keine gebuchte Verkaufsverweigerung. | C · Uhr und Regeln abgleichen, Tagesablauf später |
| U37-30 | M257/259/261 konkrete IDs, M263 down, M265/267 new on. ways.shortcuts verwirft bekannte Vorwärtswege. | A · gemeinsame autorisierte Ziele mit Stealth |
| U37-31 | M255–268 Zyklus 2. Drei echte Stealth-Erfolge, vier automatische. Fold zeigt unberührten Shaman L22 im Slot, drei lebende Wachen L15/19/17. slotOfSection und nextWaiting sperren ihn. | A · eigener Track-Ort, keine fingierte Räumung |
| U37-32 | 28 Ablehnungen insgesamt. M256–268 sieben dungeon_way, ein Schatten als dungeon_foe, M268 passage ohne to. Engine-Ziel blieb gebucht. | A · N/X enger an Abschnitt binden, Teilübernahme schützen |
| U37-33 | Mehrere vorhandene Pfade enden vor der Spieleraktion. | A–C · hier konkrete Durchstiche, allgemeiner Claude-Audit gesondert offen |

### Schutzfälle und Nebenbefunde

Sechs erfolgreiche volle Proofs M51/101/121/147/181/235. 7.366 Kampf- und 7.902 Quest-XP. Gold 50 − 20 + 8 + 620 + 150 + 16 + 38 + 400 − 930 + 40 = 372. Promotion M201, getrennte Ranglisten und ältere Vertragsmöglichkeiten erhalten. M43/91 normale Krits, M133 Ambush. Steady Point aus dem .315-Insight, M215/221 mit Razor Cut und PER aktiv. Rushing Razor Cut stammt aus der bereits zuvor vorhandenen Kombination Long Lunge/Razor Cut. Split Second M243 nach dem einzigen Kampf seit E gegen fünf L1-Wölfe. Keine Aussage über E-Kampfbalance oder Einsatz des neuen Dolchs. M194 nacherzählter Verkauf, M196 zwei abgewiesene Preisangaben und M250 veraltete Nachfrage nach Boar Brow gehören zu B. Keine doppelte Zahlung. Korrekte Schutzablehnungen bleiben bestehen.

Keine offene Voraussetzung für den Beginn. Grundlegende neue Evolutionsbäume, neue Figurenproduktion, vollständige Öffnungszeiten, App-Wechsel, C/D und Schlachtfelder gehören nicht in diesen Teststand. Die persönliche Installation bleibt unverändert.

## A1 · Dungeon und Feldarbeit

A0 [64469b480](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/64469b480f8adb2a299dc207135441be9a9d0c8d) remote bestätigt. U37-30/31 korrigiert. Der eigene Abschnitt entscheidet unabhängig von Klasse und vorherigen Kills. Die Reihenfolge fremder Firmen, Hindernisse, Erneuerung und die Prüfung aller Slots für CLEAR bleiben erhalten. Die Bühne verwendet die Optionen des Atlas und sortiert nach Level und Abschnitt. Originalzustände unmittelbar vor M255/257/259/261/263/265/267 separat mit den jeweiligen Originalbefehlen abgespielt. Chief und Shaman liegen nun auf s4 bzw. s3. Ein geskripteter X-Bericht in L2/s3 erzeugt den einzelnen gebundenen Shaman, drei lebende Wächter bleiben, keine Räumung, READY oder XP. Das ist eine Gegenprobe pro Zustand, kein erfundener neuer Chatverlauf.

U37-32/09 · movement.travelTargetLines erreicht auch neue Abschnitte mit leerem go.to. N bekommt den Track, X die genaue ID. Wiederholte eindeutige Ankunftsberichte lassen sich dem Raum zuordnen. Kein erfundener Westgang. go kennt nur with/met, Ankunft bleibt Engine-Sache. Pflichtfelder und Nest/Spuren sind im X-Vertrag präzisiert, deshalb extract-6.4-sections. Reale Schemafehler behalten Teilübernahme und Recovery, kanonische Ablehnungen bleiben im Detail sichtbar. Keine Änderung der Karte. Die Häufigkeit natürlicher Fehler nach der Korrektur bleibt zu beobachten.

U37-28 · Einfache, zugängliche DISABLE-Arbeit über field_action/features dauert zehn Minuten. Hürden, Werkzeuge, Gefahren, Frist und Proof bleiben erhalten. Der Bühnenweg verwendet den regulären field-Befehl inklusive Weltfenster. M225 reproduziert mit zehn Minuten, feature.set, quest.objective und pulse.rolled, ohne INT-Wiederholung oder Auszahlung. Der alte lokale #field-Befehl bleibt bedienbar.

Gezielt mit --list und test:quick · ap08_field/ap11_narrator/ap16_player/quest_field/r281_dungeon/stage_atlas 55/55 (6,9 s). ap11_narrator/quest_families/vertraege/stage_guild 54/56 (17,4 s). Der erste Entwurf erwartete ein nicht existierendes answer.at und die bisherige Vertragskennung. GO-Anweisung und Gegenprobe korrigiert, Revisionsprüfung aktualisiert. Nachlauf ap11_narrator/contracts.test 7/7 (0,9 s).

## A2 · Wahrnehmung und Zugfolge

A0 [23df3159b](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/23df3159bf0dedb79446f0f4427cc7536dd8e492) remote bestätigt. U37-03–06/24/25. scene_handles erkennt gemeinsam stehende sichtbare Gruppen, explizite Cluster haben Vorrang. Offenes Zulaufen auf einen wachen aggressiven Gegner oder lauter Ansturm auf eine Dungeonwache verwendet die echte Kampflinie und Initiative. Sprint beendet eigene Tarnung. Kein zusätzlicher Szenenschritt. Ausweichen, explizite Intents, andere Gruppen und normale heimliche Bewegung bleiben gesondert. Ein angegriffener Slime-Verbund verteidigt sich auch aus anfänglicher Passivität. FREE-Besatzungen erhalten eine gemeinsame Identität. Getrennte Ratten behalten ihre eigene Gruppe und das taktische Bild zeigt Wary. Der Combat Composer bietet unter Move den vollständigen Verzicht an. Das bestehende Freitext-Warten und ein Angriff ohne Schritt bleiben getrennt.

Originalzustand M74 zeigte zusätzlich noch PC-Tarnung. Erster Versuch damit ohne Initiative, deshalb lauten Sprint auch aus Deckung geprüft und korrigiert. Gegenprobe mit HUD-Validierung und Planner, danach echter playerTurn auf M74 und M208. Zwei Goblins reagieren auf einen Sprint, fünf Wölfe auf einen Schritt, nach Hold jeweils zwei bzw. fünf gegnerische Aktionen. M12 mit zweitem Slime geprüft. test:quick p03_geometry/r281_combat/stage_combat/campaign_current 47/47 in 1,9 s. Beim Ergänzen des Tests doppelten Import beseitigt (quest_field 21 grün, Geometriedatei konnte nicht starten), danach p03_geometry 28/28 in 0,9 s. Die Änderung beeinflusst Taktik. Über die Gesamtbalance entscheidet der Spieltest.
