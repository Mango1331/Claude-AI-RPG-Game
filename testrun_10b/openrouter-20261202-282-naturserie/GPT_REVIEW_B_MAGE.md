# Unabhängiger GPT-Runreview B – Mage (.282)

02.12.2026 · B1–B3, Seed 9, npc-inquisitive. Produkt fest gepinnt: `920d1d7b8e4e5bcf0927bbdf91431c52473b4310`, Engine und Narratorvertrag 4.3.0-c.6.6.282. Dokumentationsbasis `0fc05019`. Nicht mit IMM .283 vermischen. Keine Spielfreigabe, keine Implementierungsentscheidung.

## Methode und Grenzen

Alle drei binären Vollarchive aus GitHub abgerufen, XZ/TAR entpackt, Chat- und Eventdaten ausgewertet. Nachrichten- und Eventpräfixe der Fortsetzungen stimmen überein; separate Eventexporte stimmen mit Chatrecords überein. M bezeichnet den nullbasierten Chatindex ohne Metadaten, nicht den Engine-Turn; B1 endet M140, B2 M280, B3 M420. Belege aus Originalchat und Events, selektive statische Codeprüfung auf .282, ergänzend archivierte Runner-/NPC-Auswertung und physisches Journal. Keine eigene erneute Engine-Faltung, kein eigener Node-/ST-Test, kein vollständiger kryptographischer SHA256SUMS-Abgleich und keine Vollprüfung aller Providerantworten. Archivierte Evaluationswerte sind berichtete Tests, keine selbst ausgeführte Abnahme.

## 1. Integrität und Verlauf

| Abschnitt | Eingaben neu | Eventrecords kumuliert | Events neu | extract.applied neu | Ablehnungen neu | physische Requests | USD |
|---|---:|---:|---:|---:|---:|---:|---:|
| B1 | 70 | 128 | 1096 | 61 | 70 | 287 | 0.152923124 |
| B2 | 70 | 268 | 1106 | 70 | 90 | 298 | 0.176344540 |
| B3 | 70 | 402 | 984 | 67 | 101 | 296 | 0.172668882 |
| Gesamt | 210 | 402 | 3186 | 198 | 261 | 881 | 0.501936546 |

421 Chatnachrichten inklusive Eröffnung, 200 turn.begun; archiviert 0 Fold-/Validierungsfehler. Keine dauerhafte Extractor-Störung; 261 Ablehnungen nicht mit Produktfehlern gleichsetzen. Ein zusammenhängender Run, nicht drei unabhängige Kampagnen. Reguläre Startwerte, Arcane Bolt und Flame Lance. Level 4 seit B1, vier gewonnene Kämpfe, Ende HP95/MP132, 115 cp, letzter tatsächlicher Ort laut Evaluation loc.the_tailrace_on_the_mill_stream. Nur drei PC-Münzänderungen: -20 Registrierung, +40 Jagd, +45 Wehr. Keine nachgewiesene Räumungsauszahlung.

## 2. Befunde

### GPT-OR282-B01 – Registrierungsreibung (bestätigt A01, Korrekturkandidat)

M25 ausdrücklich zwei Silber für Registrierung angeboten; M26 Plannerfehler money_not_found (archivierter Befund). M27 erneute eindeutige Zahlung und unterschriebenes Formular; pay und guild.register pending. M28 Narration vollzieht Zahlung und Registrierung, beide noch nicht gebucht. M29 erneute Unterschrift ergibt kanonischen offer.accept und genau -20 cp. Keine Doppelzahlung. planner.js L152 sieht den kanonischen Gebührenpfad vor; commands.js L1618–1652, L2022–2025 zeigen die Trennung von Zahlung und Registrierungsentscheidung. Gemeinsame Ursache mit A01 prüfen: eindeutige autorisierte kanonische Zahlung im selben Zug richtig routen, exakten Betrag und Schutz gegen freie bzw. unautorisierte Zahlung erhalten. Kein allgemeines Aufweichen der Geldregeln. Vorangehende Torzoll-/Eintrittsreibung M13–18 separat nur Beobachtung; kein nachgewiesenes gültiges Zollangebot als Grundlage einer fehlenden Zahlung.

### GPT-OR282-B02 – Narrator widerspricht Kampfresultat (Korrekturkandidat)

M95 Angriff auf Käfer A; Dervin tötet ihn in regulärer Initiative mit seiner Dolchsignatur (117 Schaden), M96 erzählt Armbrusttreffer. M97 weiterer Kampf gegen B; Dervin dominiert. M303 Käfer C: Dervins Dolchsignatur 122 Schaden, XP 75 verteilt PC38/Dervin37. M304 erzählt korrekt, dass der Zauber nicht mehr nötig war. Positiver Gegenbeleg: autonomer Begleiter, Tod vor PC-Aktion, keine erzwungene zusätzliche PC-Aktion. Narrator soll vorhandenen autoritativen Waffentyp, Akteur und Ergebnis respektieren. Möglicherweise irreführende Rückmeldung an PC nach bereits getötetem Ziel prüfen; keine Umkehr der Initiative. Dervin ist E, Level22, Init72, AGI48, PER48. Hohe Stärke ist in der gemischten Rangwelt grundsätzlich kanonkonform; kein automatisches Scaling/Nerf, keine neue Levelgrenze. Besitz einer Armbrust nicht allein aus Prosa ableiten.

### GPT-OR282-B03 – Bewegung/Szenenkontext/Dungeontopologie (prioritärer Korrekturkandidat)

M240: erzählter Ausgang talabwärts, tatsächlich gebuchtes GO in Teil 2. M347–348: Annäherung zum crossing, keine gebuchte Ortsänderung, no_go/time_authority/scene_context/standpoint_evidence. M385 ausdrücklicher Aufbruch zum Schacht ohne Umweg, Planner liefert NOTHING TO BOOK. M386 erzählt Aufbruch; no_go und time_authority. M387–388 neuer Hornversuch, NPC verweist auf erforderliche Position. M389 ausdrückliche Wiederholung, Planner autorisiert LOCAL APPROACH, M390 erneut keine Ortsänderung und Kontextablehnungen. Von M384 (overland_track_above_the_tailrace) bis M412 keine scene.moved, M414 Ortswechsel zum tailrace. Die 14 Eingaben M385–412 liegen im gleichen mechanischen Ort; aus dem bloßen Fehlen eines Ortswechsels folgt nicht automatisch ein Fehler (lokaler Standpunkt soll nicht jede Wegbiegung zur Orts-ID machen). Die wiederholten expliziten Eingaben, abweichende Erzählung und abgelehnte abhängige Weltmeldungen machen den konkreten Konflikt jedoch relevant. Tailring wird in M404 tatsächlich als Kreatur angelegt; nicht sämtliche Ermittlungsfolgen gehen verloren.

world.js L1505–1513 scene_context, L2295 dungeon_way, L3678 mechanische Wegautorität. Kanon §2/§7: gewöhnliche lokale Annäherung vs. wirklicher Ortswechsel; echte Dungeons haben kanonische lineare Abschnitte, keine freien Abzweigungen. Ursache gezielt an den Originalzügen untersuchen: Plannerklassifikation, autorisierter Weg, Narrator-/Extractor-Szenenrahmen. Kein genereller GO-Zwang, keine Wortlisten, kein mechanischer Dungeon-Nebenausgang aus bloßer Prosa. 44 scene_context, 9 no_go, 4 dungeon_way, 5 dungeon_sight, 3 arrival_evidence im Gesamtverlauf; nicht pauschal Fehler.

### GPT-OR282-B04 – NPC-Rollen und Anker (prüfen, keine automatische Zusammenführung)

Osric / npc.watchman_verge in mehreren Rollen und Orten; M312 setzt at:null, M384 derselbe NPC am Überlandweg. Archivierte Berichte nennen mehrere Warden-/Miller-Identitäten; nicht jede behauptete Dublette ist unabhängig nachgewiesen. Automatische Ankerwarnungen M312 (watchman_verge: plain-spoken/practical about gear) und M320 (grotto_warden: speaks to slate / warden advice, Prosa mit Osric). Erster Fall nicht automatisch falscher Anker, zweiter verdächtige Sprecherzuordnung. world.js L307 und npc_pulse.mjs L207 gegen .282 S10/ENT-136 prüfen: spätere bedeutsame gemeinsame Erfahrung kann im selben Anwesenheitszeitraum zählen. Werkzeugwarnung ist kein Produktbeweis. Identitäten nicht nach Namen/Rolle verschmelzen. Abgleich mit NPC-02/NPC-03 und früheren Reviews.

### GPT-OR282-B05 – Auftragsstatus vs. Erzählung (positiver Nachweis und Beobachtung)

M35 Jagd angenommen, M64 abgeschlossen +40 cp. M69 variabler D1a-Aufsuchauftrag angenommen; M72 quest.objective met durch scene.moved; M79 abgeschlossen +45 cp, 225 XP. Natürlicher Nachweis für Aufsuchen, nicht für Bergung/Teilzahlung. M83 Grotto-Auftrag aktiv; M85 Dervin akzeptiert freiwillig Standardabrede (quest:null; gleichmäßige Aufteilung), quest.party_work M97/M101. M230 weiterhin offen. Kein clear/credit/turn-in, keine finale Party-Auftragsvergütung getestet. Archivierte Spielerbeobachtung eines angeblichen READY-Siegels in B3 nicht mit mechanischem READY verwechseln; explizite Narratorbehauptung vor Fehlerzuweisung gezielt prüfen. guild.js L435–443: Bereitschaft aus tatsächlicher Engine-Prüfung. Friedliches Gespräch mit Kreaturen soll möglich bleiben, aber erfüllt bestehende Räumungsbedingungen nicht automatisch. Keine neue private Quest-/XP-Automatik. Falls Spieler konkrete alternative Vertragserfüllung wünschen, getrennte Fachentscheidung.

### GPT-OR282-B06 – Zustimmung zu alltäglichem Reisevorschlag (Korrekturkandidat)

M296 Dervin schlägt gemeinsame Route vor; party.agreement open, combat:false, party.npc.dervin.141.9bfe7328. M297 PC stimmt zu und will aufbrechen; M298 Plannerfehler nach Repair (archiviert offer.accept, fehlendes offer/unerwartetes id), keine Aktion/Zeit gebucht. M299 Reise neu formuliert, M300 Ankunft. Von A03 (Annahme/PULSE/Anwesenheit) unterscheiden. Alltägliche Zustimmung in bereits bestehender Party darf nicht als Kauf oder unnötiger bindender Vertrag die Bewegung blockieren. Klassifikationsgrenze prüfen, keine allgemeine Schemalockerung oder erzwungene NPC-Zustimmung.

### GPT-OR282-B07 – Pacing / friedliche Ermittlung (Beobachtung)

140 weitere Eingaben ohne Levelaufstieg nach B1. B2 kein Kampf, B3 ein Kampf; 65 scene.moved insgesamt, davon 25 in B2 und 19 in B3. Anders als A05 Schlangenstillstand: bewusste Ermittlung, tatsächlich wechselnde Szenen und Entscheidungen. Kein genereller Progressionsfehler; prüfen, ob Erkenntnisse und bedeutsame Weltfolgen langfristig erhalten werden. Am Ende weiterhin STILL HERE mit zwei Kreaturen trotz friedlicher Interaktion; mögliche Unterdrückung anderer Ereignisse bei gehaltenem threat-Kontext vergleichend beobachten. Nicht vorsorglich PULSE-Wahrscheinlichkeit erhöhen, keinen erzwungenen Kampf oder XP für jede Unterhaltung einführen.

### GPT-OR282-B08 – Runner-Zuordnung (bestätigt A08, Testwerkzeug)

report.mjs L127: ev.turns[t.turn - 1] nutzt abschnittslokale Nummer gegen kumulative Events. B3-Endzeile meldet Dungeonabschnitt statt tatsächlichem tailrace. Separate Werkzeugkorrektur: absolute Indexzuordnung / eindeutige Turn- bzw. Nachrichtenidentität, Prüfung B2/B3 und A2/A3; Originale nicht umschreiben. Keine Engineänderung. NPC-PULSE-Evaluationswarnungen gesondert gegen tatsächliche Ankerregeln prüfen.

## 3. Unabhängig aggregiertes physisches Journal

B/B2/B3, kind=end: 881 Requests, alle erfolgreich, Wafer. USD-Gesamt 0.501936546. 258 Spielerrequests (0.055864210), 203 Planner (0.128212272), 198 Narrator (0.139085580), 199 Extractor (0.165945808), 10 Planner-Repair (0.006241864), 7 Extractor-Repair (0.005547198), 1 Board (0.000505344), 1 Board-Repair (0.000501018), 3 Probe (0.000007178), 1 other (0.000026074). 18 Repair-Requests insgesamt. 48 zusätzliche simulierte Spielerrequests gegenüber Eingaben. Ohne simulierten Spieler 0.446072336 USD (0.2124 US-Cent je Eingabe), einschließlich Spieler 0.2390 US-Cent. 10.546.421 Inputtokens, davon 7.147.520 cached; 359.426 Outputtokens einschließlich 144.051 Reasoningtokens. Archivierte Zuglatenz je Abschnitt Median ca. 13.58 / 16.58 / 18.13 s, P90 22.04 / 28.04 / 25.97 s; physische Rollenmediane Planner ca. 1.0 s, Narrator 4.3 s, Extractor 4.3 s. Keine Kostenhochrechnung auf andere Modelle ohne deren Preise. Keine neuen Providerrequests.

## 4. Schlussfolgerung und Abgrenzung

B zeigt stabile Fortsetzung, funktionierenden neuen Aufsuchauftrag und autonome rangstarke Begleitung. Vorrangig gemeinsame Registrierungsursache A01/B01, tatsächlicher Narrations-/Mechanik-Konflikt B02/B03, Plannerklassifikation B06 und Werkzeug A08/B08 prüfen. B04/B05 nur konkret belegte Identitäts-/Statuskonflikte korrigieren. B07 beobachten. A03 und A05 nicht ohne weitere Evidenz als identische Ursachen behandeln. Bezug zu bestehenden Registerdomänen WELT-09, NPC-02/NPC-03, PLAN-06, HANDEL-03 und D1a; keine neue Nutzerentscheidung und keine vorzeitige Registerstatusänderung.

Nächster Schritt: C separat unabhängig prüfen, danach gemeinsame Priorisierung A/B/C und konsolidierter Korrekturauftrag nach Nutzerfreigabe. IMM .283 und dessen Restpatch-Gegenreview/echte Medienprüfungen bleiben getrennt. Keine Produktänderung, kein Merge, keine neue Spielfreigabe.

Quellen: [Serienindex](README.md), [Run A](GPT_REVIEW_A_WARRIOR.md), [B1](b1-mage/), [B2](b2-mage-fortsetzung/), [B3](b3-mage-fortsetzung/), [physisches Journal](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261202-282-naturserie/journal_kompakt.jsonl), [Claude-Bericht](../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md), [Kanon](../../02_DESIGN_KANON.md). Statische Codebezüge beziehen sich stets auf gepinntes Produkt 920d1d7b.
