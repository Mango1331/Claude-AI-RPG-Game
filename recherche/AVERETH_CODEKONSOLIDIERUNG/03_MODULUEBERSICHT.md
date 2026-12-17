# Codekonsolidierung · Anhang B · Modulübersicht

[← Hauptbericht](README.md) · [Anhang A · Befunde](02_BEFUNDE.md)

Jede Produktdatei von A0 `a4b83ba0` mit ihrer Aufgabe und einer groben Einstufung: **aktiv-schlank**, **aktiv-mit-altlasten**, **zu-gross**, **weitgehend-ueberholt**. Die Einschätzung stammt von den Bereichsprüfern; UI und Quests sind teils je Unterordner zusammengefasst.

## K · Kern, Host und Altpfad

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/engine.js` | 1508 | Engine-Fassade: Kampagnenstart, Spielerzug-Router (playerTurn), Kampfzug-Orchestrierung, NSC-Materialisierung, Verhandlung, Wahrnehmung, dazu die V3-Antwortverarbeitung (narratorReply) | zu-gross |
| `src/host.js` | 859 | Chat-Adapter: Nachrichten-Record (rec/setRec), Fold mit Integritätsprüfung, Kontextblock des Zugs (turnBlock), Panel-Anzeige, dazu die komplette V3-Pipeline (prepareGeneration, processReply, Report-Nachfrage, onEdited) | aktiv-mit-altlasten |
| `src/state.js` | 597 | Basis-Reducer applyEvent/emptyState; V4-Ereignisse gehen an v4/domain.js | aktiv-mit-altlasten |
| `src/delta.js` | 1149 | V3-Faktenbericht (&lt;avereth>) zu Ereignissen; reportToEvents dient heute über den v3()-Adapter in v4/world.js als Teil-Applier; dazu tolerantJson und makeResolver | aktiv-mit-altlasten |
| `src/validate.js` | 613 | Zustandsinvarianten (validateState), Log-Scan (LOG_KEYS/scanChat), JSON-Schema-Teilmenge für v4/schema.js | aktiv-mit-altlasten |
| `src/commands.js` | 636 | '#'-Systembefehle (Anzeigen, #assign, #abandon, #pay), Erstellungsmenü und Wortheuristik für Stat-Punkte | aktiv-mit-altlasten |
| `src/intent.js` | 371 | Regex-Parser für Spielereingaben (Angriff, Schleichen, Flucht, Ziel) und PLAYER-OWNERSHIP-Wortlisten (authorization, takesQuest …) | weitgehend-ueberholt |
| `src/ir.js` | 61 | Gen-3.5-Intent-IR: liest jede Nachricht per parseIntent und legt die Route v3/v4 fest | weitgehend-ueberholt |
| `src/util.js` | 249 | Allgemeine Helfer (Text, Hash, Uhr, Bänder), Build-/Vertragskonstanten, Entfernen von Tracker- und Reasoning-Markup, Wortersetzung | aktiv-mit-altlasten |
| `src/settings.js` | 35 | Migration der Einstellungen (settingsRev, legacyPlanner) und Vorgabe der Kampfregie | aktiv-mit-altlasten |
| `src/content.js` | 290 | Content-Pack laden/indizieren, Lookups (Skill, Template, Ort) und Ruleset-Auflösung mit LEGACY_RULESET-Fallbacks | aktiv-mit-altlasten |
| `src/rng.js` | 116 | Zählerbasierte Würfel und Mix-Zufall | aktiv-schlank |
| `src/checks.js` | 73 | Proben, Schleichen und Entdeckung | aktiv-schlank |
| `src/derived.js` | 155 | Abgeleitete Charakterwerte, Rang, Waffenangriff | aktiv-schlank |
| `src/policy.js` | 36 | Gewaltöffnungsregel und STANCE-Schwelle | aktiv-mit-altlasten |
| `src/creation.js` | 47 | Klassen- und Skillwahl bei der Charaktererstellung | aktiv-schlank |
| `src/progression.js` | 96 | XP, Stufenaufstieg, Stat-Punkte, Test-XP-Faktor | aktiv-schlank |

## M · Kampf, Fertigkeiten, Party, Ökonomie (src/)

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/combat.js` | 2015 | Kampfmechanik: Kombattanten-Snapshots, Angriffs-/Skill-Auflösung, NPC-Politik, Rundenschleife, Encounter-Ende | zu-gross |
| `src/skills.js` | 535 | Dynamische Skill-Definitionen, Validierung, Proficiency/PP-Vergabe aus Kampf, Check und Übung | aktiv-mit-altlasten |
| `src/passives.js` | 333 | Dynamische Passives: Schema, Summen/Caps, effektive Stats, Kampfbonus, Kostenreduktion | aktiv-schlank |
| `src/skill_composer.js` | 320 | Deterministischer Technik-Komponist (compose/develop/signature) für growth und skill_growth | aktiv-schlank |
| `src/party.js` | 663 | Party-Mitglieder, Vereinbarungen und Entscheidungen (partyDecision) inkl. Anteils- und Zustimmungslesen aus Wortlaut | aktiv-mit-altlasten |
| `src/party_line.js` | 173 | Linien-Geometrie des Kampfes (Positionen, Bänder, Schutzpaare) plus allgemeines visibleToPc | aktiv-schlank |
| `src/party_rewards.js` | 213 | Arbeits-/Honoraransprüche der Gefährten, Vesting, Abrechnung und Gildenverwahrung | aktiv-schlank |
| `src/economy.js` | 310 | Goldformat, applyGold und heuristischer Geld-/Zahlenleser (goldEvidence, numbersIn, numberRuns) | aktiv-mit-altlasten |
| `src/trade_input.js` | 290 | HUD-Handelsentwurf (tradeDraft) und zugleich gemeinsames Angebotsbuch (bookOf/bookText) für Planner und Erzähler | aktiv-mit-altlasten |
| `src/ui_trade.js` | 194 | DOM-Handelspanel des Composer-Hubs (Tab Handel) | aktiv-mit-altlasten |
| `src/npcgen.js` | 190 | Deterministische Kreatur-/Menschenprofile, Starter-Skills, Freipunkte | aktiv-schlank |
| `src/threads.js` | 282 | Story-Threads: IDs, Abgleich per Wortüberlappung, Verblassen, Thread-Events inkl. Erfüllungsprüfung aus Prosa | aktiv-mit-altlasten |
| `src/knowledge.js` | 1384 | Weltgedächtnis-Kern: Fakten, Wissen, PC-Namensoffenlegung aus Prosa, Erinnerungen, Regard, Pläne, Personenindex, Labels | zu-gross |
| `src/retrieval.js` | 91 | BM25 + hybrides Ranking und Packing für RELEVANT-Block des Kontexts | aktiv-schlank |

## C · Kontextbau, Anzeige, Eingabe und index.js

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `index.js` | 1298 | SillyTavern-Bindung: Interceptor, Ereignisse, LLM-Aufruf, Persistenz, Einstellungs-UI, Hintergrund/Atmosphäre | aktiv-mit-altlasten |
| `src/context.js` | 1924 | Narrator-Engine-Block (buildContext), Personenkarten, Retrieval, Handel/Gilde/Wo-Zeilen, zwei Packverfahren | zu-gross |
| `src/context_sources.js` | 448 | Quellregister, Situationsprofile und Packer von Kontextplan v2 sowie Katalogkappen | aktiv-mit-altlasten |
| `src/display.js` | 607 | System-Panels (turnPanel V3/Kampf, worldPanel V4, Zielfrage) | aktiv-mit-altlasten |
| `src/hud.js` | 414 | HTML-HUD unter Antworten (Welt-, Kampf-, Alt-Charakterpanel), hudMode, characterRows für die Bühne | aktiv-mit-altlasten |
| `src/action_input.js` | 973 | Typisierte HUD-Auswahl: Validierung, verfügbare Aktionen, HUD/Planner-Abgleich, Kapitulationsprüfung | aktiv-mit-altlasten |
| `src/action_composer.js` | 866 | Eingabeleiste/Composer: Entwürfe, Reise-, Rast-, Handels-, Party-Panel, Bindung an ST-Sendepfad, Bühnenbrücke | zu-gross |
| `src/action_text.js` | 121 | Natürlicher Satz für eine HUD-Auswahl ohne Freitext | aktiv-schlank |
| `src/action_status.js` | 14 | Abgeleitete Statuszeile des Composers | aktiv-schlank |
| `src/ui_actions.js` | 21 | Entwurfsknöpfe schreiben in das ST-Eingabefeld | aktiv-schlank |
| `src/ui_party.js` | 112 | Party-Panel im Composer | aktiv-schlank |
| `src/proficiency_display.js` | 36 | Anzeige von Skill-Effekten und Meisterungsänderung | aktiv-schlank |
| `src/combat_roles.js` | 17 | Gemeinsamer Kampf / aktive Partner (Teilnahmeintervalle) | aktiv-schlank |

## L · v4-Laufzeit und LLM-Verarbeitung

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/v4/runtime.js` | 1826 | Host-Orchestrierung V4: Kampagnenzulassung, LLM-Aufrufe (Planner/Interpreter/Forge/Kommentar/Extractor), Zugvorbereitung, Brett, Extraktion, Revisionen | zu-gross |
| `src/v4/planner.js` | 1447 | Planner-Prompt (Regeltexte), Kontext, Parser/Validator (parsePlan) und Abbildung auf Engine-Kommandos (mapPlan) inkl. Wort-Heuristiken | zu-gross |
| `src/v4/extract.js` | 659 | Extractor-Prompt, JSON-Lines-Parser, weiche Normalisierung und Übersetzung Wire-Typen → interne Delta-Typen | aktiv-mit-altlasten |
| `src/v4/interpret.js` | 310 | Interpreter von Runtime V4-A (Pfad A, abgelöst); heute nur noch Prompt-/Schema-Bibliothek für den Planner | weitgehend-ueberholt |
| `src/v4/envelope.js` | 227 | World/Reaction Envelope: wer darf Kampf eröffnen/nehmen, Narrator-Grenzen; c-Flag-Zweige | aktiv-mit-altlasten |
| `src/v4/narrator_stream.js` | 59 | SSE-Frame-Leser und Stream-Besitz des Narrators | aktiv-schlank |
| `src/v4/narrator_recovery.js` | 73 | Ein Retry-Budget für transiente Providerfehler/leere Erzählung | aktiv-schlank |
| `src/v4/firewall.js` | 448 | Wortregel-basierte Autoritätsprüfung je Extractor-Delta (v. a. Gilde, Geld, Inventar) | aktiv-mit-altlasten |
| `src/v4/ownership.js` | 483 | Zustandsbesitz-Tabelle (STATE_KINDS, DELTA_WRITES), Event-Verletzungsprüfung, Klauselfilter für Freitext | aktiv-mit-altlasten |
| `src/v4/schema.js` | 84 | Mini-JSON-Schema-Bausteine und Validator | aktiv-schlank |
| `src/v4/json.js` | 22 | Toleranter JSON-Objekt-Leser für LLM-Antworten | aktiv-schlank |
| `src/v4/revisions.js` | 83 | Revisions-/Elternbindung von Swipes und Antworten | aktiv-schlank |
| `src/v4/request_control.js` | 93 | Transport-Leases/Kapazität für LLM-Anfragen | aktiv-schlank |
| `src/v4/action_persistence.js` | 97 | Chat-Identität, Speichern/Rücklesen der HUD-Aktionen | aktiv-schlank |
| `src/v4/continuation.js` | 30 | Rücklese-Verifikation gespeicherter Chats nach Fehlern | aktiv-schlank |
| `src/v4/turn.js` | 183 | Reiner Story-Zug (storySequence) und Antwortanwendung (replyTurnV4); routeTurn nur noch Tests | aktiv-mit-altlasten |
| `src/v4/turn_end.js` | 97 | Formulierung des Zugendes für Panel/Karte/Narrator | aktiv-schlank |
| `src/v4/turn_kind.js` | 41 | Zentrale Liste besonderer Zugzustände | aktiv-schlank |
| `src/v4/reply_hints.js` | 129 | Hinweise unter der Antwort, P-Korrekturen für den nächsten Kontext (DVS_RULES) | aktiv-schlank |
| `src/v4/rejection_visibility.js` | 76 | Sichtbarkeitsstufe je Ablehnungsregel | aktiv-schlank |
| `src/v4/consent.js` | 128 | Handelszustimmung Z1–Z6 ohne Wortlisten (.304) | aktiv-schlank |
| `src/v4/contract_terms.js` | 93 | Vertragsbedingungen Gildenauftrag v2 | aktiv-schlank |
| `src/v4/narration_evidence.js` | 73 | Prüfung, ob ein Zitat ein erzähltes Ereignis ist | aktiv-schlank |
| `src/v4/recovery.js` | 101 | Questfamilie recover: Vertragsgegenstand überall erkennen (Name irreführend, kein LLM-Recovery) | aktiv-schlank |
| `src/v4/persist_view.js` | 47 | Disk-Projektion ohne abgeleitetes HTML | aktiv-schlank |
| `src/v4/hint_slot.js` | 519 | Gemeinsamer Hinweis-Slot (Weltbeleg, Anschluss, Wiederbegegnung), Motivzeile | aktiv-schlank |
| `src/v4/sections.js` | 162 | Abschnitte eines Living Dungeon; Sonderpfad für Räume alter Saves vor .190 | aktiv-mit-altlasten |
| `src/v4/identity.js` | 158 | Referenzauflösung von Gruppen/Personen für World-Deltas | aktiv-schlank |
| `src/v4/unlisted.js` | 325 | Wiederherstellung nicht gelisteter Ziele (Planner-Feld unlisted); Ruleset-Guards | aktiv-mit-altlasten |
| `src/v4/scene_handles.js` | 387 | Szenen-Handles plus Kampfgeometrie (Flächen, Sprint, Beute) – Sammelmodul mit 25 Importeuren | aktiv-mit-altlasten |

## Z · v4-Kommandos und Weltzustand

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/v4/commands.js` | 3403 | Kommandophase: HANDLERS-Registry (27 Planner-Kommandos, 1.520 Zeilen), commandSequence mit Reihenfolge- und Vorbedingungslogik, Vorschau für das HUD, dazu Helfer für Handel, Reise, Gilde und Kapitulation | zu-gross |
| `src/v4/world.js` | 5848 | Welt-Applier der Extractor-Deltas nach der Erzählerantwort; fast alles in einer einzigen Funktion applyWorld (Z. 439–5795) mit rund 200 Closures, dazu Ortsauflösung, Rollen-/Regex-Helfer und Re-Exporte | zu-gross |
| `src/v4/domain.js` | 1089 | Reducer der V4-Ereignisse (applyDomainEvent, ~410 Zeilen), Orts- und Gildenabfragen sowie ein Block englischer Wortheuristiken (Arten, Personen, Gruppengröße, Münzwörter) | aktiv-mit-altlasten |

## R · Reise, Geografie und Weltgedächtnis

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/v4/geography.js` | 120 | Nur-lese-Adressbuch über die Atlasdaten (fixedAddress, navigationAddress, matchAddress, genericAddress, knownRisk) | aktiv-schlank |
| `src/v4/geography_data.js` | 1499 | Generierte Atlas-Tabelle (tools/atlas/world.mjs), deutsche Beschreibungen/Familien | aktiv-schlank |
| `src/v4/geography_en.js` | 523 | Handgepflegte Übersetzungstabelle Deutsch→Englisch der Atlasbeschreibungen für den Erzähler (LOCAL SETTING) | aktiv-mit-altlasten |
| `src/v4/routes.js` | 270 | Atlas II/III: Straßengraph, Dijkstra, Reisezeit, Passage/Umkehr unterwegs | aktiv-schlank |
| `src/v4/routes_data.js` | 179 | Generierte Straßen-, Anker- und Verzeichnisdaten (ca. 110 KB in wenigen Zeilen) | aktiv-schlank |
| `src/v4/movement.js` | 361 | GO-Schrittfelder, lokaler Bereich (scopeOf, placeSide, exitOf), Wortprüfungen für Ziele | aktiv-mit-altlasten |
| `src/v4/travel_options.js` | 314 | Reisewahl „Wege & Ziele“, #go-Zielmenge, Gruppen inkl. „Ältere Hinweise“ | aktiv-mit-altlasten |
| `src/v4/travel_continuation.js` | 77 | Wortregeln für Fortsetzung/Halten (holdPosition, localApproach, travelFrame, ordinaryChoice), teils Adapter „bis E4b“ | aktiv-mit-altlasten |
| `src/v4/known.js` | 126 | Bekanntheit von Orten (berichtet/besucht/falsch/unbekannt), Berichts- und Besuchsereignisse | aktiv-schlank |
| `src/v4/known_routes.js` | 41 | Bereits besuchte lokale Ziele und ein Wort-Reparaturhinweis für den Planner | aktiv-mit-altlasten |
| `src/v4/place_book.js` | 194 | Ortsbuch: knownPlace und Namensauflöser resolvePlaceRef mit vier Ergebnissen | aktiv-schlank |
| `src/v4/place_refs.js` | 126 | Ortsidentität neuer Ortsangaben (placeIdentity/placeKey), flache Weltparents, c-Flag-Zweige | aktiv-mit-altlasten |
| `src/v4/anchors.js` | 362 | Gemeinsamer Ankerbestand für Gildenaufträge und Welt (established/bound/found) | aktiv-mit-altlasten |
| `src/v4/arrival.js` | 140 | Ankunftsereignisse, Reisezeit mit Regeneration, Verzeichnis beim Stadteintritt | aktiv-schlank |
| `src/v4/road_exposure.js` | 73 | Straßenfenster und Straßen-Evidenz für PULSE, Grenzübertritt (roadRealm) | aktiv-schlank |
| `src/v4/settlement.js` | 406 | Siedlungsgröße/Tageszeit, Handwerkssuche mit Wortregeln, Stadtcharakter, Passanten | aktiv-mit-altlasten |
| `src/v4/city_directory.js` | 48 | Öffentliches Stadtverzeichnis aus Atlasdaten bei Ankunft | aktiv-schlank |
| `src/v4/population.js` | 110 | Populationen an Gebieten (Umland/Landschaft), Habitat, Übernahme von Kreaturen | aktiv-schlank |
| `src/v4/living.js` | 1435 | Living Dungeons: Struktur, Applier, Slots/Begegnungen, Tor/Gebühr, Zyklen/Gruppen, Räumungsaufträge, Texte/HUD | zu-gross |
| `src/v4/pulse.js` | 1074 | PULSE-Ereignisfenster (Reise, Pause, Straße, Dungeon) plus Jagd-/Suchlogik | zu-gross |
| `src/v4/local_context.js` | 78 | LOCAL SETTING und Populationsauswahl für den Erzählerkontext | aktiv-schlank |
| `src/v4/habitats.js` | 163 | Regionale Jagdpopulationen je Landschaft/Familie (Datentabelle) | aktiv-schlank |
| `src/v4/regional_dungeons.js` | 69 | Feste Dungeon-Designs je Atlasadresse | aktiv-schlank |
| `src/v4/dungeon.js` | 438 | Raumkomplexe/Dungeons, Wege (links), Raumauflösung, Fallen auf dem Weg, Karte | aktiv-mit-altlasten |
| `src/v4/features.js` | 272 | Hindernisse/Gefahren: Prüfungen, Auslösen, Suche | aktiv-schlank |
| `src/v4/field.js` | 121 | Feldaufträge: Bringen/Dienst, Feldoptionen | aktiv-schlank |
| `src/v4/field_action.js` | 102 | #field-Kommando, Auswahl und Ausführung | aktiv-schlank |
| `src/v4/camp.js` | 148 | Lager-Sonderfall: Regex-Lesung von Prosa für Vorräte, Beobachtungspunkt, verlassene Lager | aktiv-mit-altlasten |
| `src/v4/new_names.js` | 58 | Neue NPC-Namensvorschläge für den Kontext | aktiv-schlank |

## H · Handel, Gilde und Quests

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/v4/trade.js` | 1128 | Buchung von Kauf/Verkauf (bookPurchase/bookSale), Buchzeilen-Helfer, Doppelbuchungs- und Antwortseiten-Wortregeln, dazu Inventar-/Munitions- und Behandlungsfunktionen | zu-gross |
| `src/v4/counter.js` | 330 | Tresen/Regal/Ankauf der Engine (counterQuotes, ankaufGold, tradeOf) samt Gewerbeerkennung per Rollen-Regex | aktiv-mit-altlasten |
| `src/v4/cash.js` | 38 | die eine Kasse (coinMove) plus Prüfhelfer coinChainErrors (nur Tests) | aktiv-schlank |
| `src/v4/native_pay.js` | 147 | #pay &lt;id> bucht Zahlungskarten (Routen free/offer/sale/receipt/registration) | aktiv-schlank |
| `src/v4/native_actions.js` | 217 | native Verwaltungsbefehle (outfit/equip/take/drop/use/passives), kein Handel im engeren Sinn | aktiv-schlank |
| `src/v4/finance_evidence.js` | 656 | Wortleser für Geld/Preise/Bedingungen in Erzähler- und Spielertext plus allgemeine Zitat-/Sprecherhelfer | aktiv-mit-altlasten |
| `src/v4/catalog.js` | 740 | Katalog für Planner/Extractor (Personen, Orte, Quests, Entscheidungen, Angebote, journeyReady) | zu-gross |
| `src/v4/items.js` | 773 | Gegenstands-/Ausrüstungsprofile, Warenschlüssel, Preise (priceOf), Spezialistenbestand openEquipmentStock | aktiv-mit-altlasten |
| `src/v4/loot.js` | 314 | Beute aus Kampfende, Engine-Grants | aktiv-schlank |
| `src/v4/forge.js` | 111 | LLM-Forge-Anfragen/Parser für Skills, Passive, Klassen | aktiv-schlank |
| `src/v4/guild.js` | 1187 | Gildenregistrierung, Vertragsannahme/-abgabe, Zählung, Slips, Board-Buchung, Beförderung – plus kompletter Vor-v2-Vertragsapparat | zu-gross |
| `src/v4/guild_routine.js` | 76 | lokale Gilden-Routinen ohne Erzählzug (Quittungspanel, Brett bei Ankunft) | aktiv-schlank |
| `src/v4/objectives.js` | 255 | Bewertung von v2-Zielen über Blöcke, Zeitfenster, Latches | aktiv-mit-altlasten |
| `src/v4/delivery.js` | 289 | DELIVER/GIVE-Lieferziele alter Vertragsform, Fracht-Provenienz, Übergabe-Quittungen | weitgehend-ueberholt |
| `src/v4/private_jobs.js` | 63 | formale private Aufträge (Arbeit/Lohn) – laut Kommentar nur historische Kampagnen | weitgehend-ueberholt |
| `src/v4/world_jobs.js` | 113 | Host-Koordination einer laufenden Weltextraktion je Chat (kein Quest-/Jobbezug) | aktiv-schlank |
| `src/v4/special_rewards.js` | 98 | Sonderbelohnungen von Bossen/Wächtern | aktiv-schlank |
| `src/v4/quarry.js` | 190 | Jagdbeute-Individuen/Spuren für Jagdverträge | aktiv-schlank |
| `src/v4/quests/ (index.js, core.js, blocks.js, reach_data.js)` | 1072 | Questarchitektur: Familienregister, worldView/planBoard/bookOffer, Zielblöcke (DEFEAT, CLEAR, TARGET, REACH, RECOVER, BRING, FREE/DRIVE, DISABLE, KEEP, SUPPLY) | aktiv-schlank |
| `src/v4/quests/families/*.js` | 195 | Questfamilien hunt/clear/head/recover/composite/field (nur Rahmen, Engine bucht) | aktiv-schlank |

## W · Kampf, Wachstum, Party und Agency (v4)

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/v4/combat_director.js` | 708 | Kampfregie .303: Stimme je HUD-Runde (Beats→A/B/C), lokales Rundenpanel, Block combat_since für ungeerzählte Runden, Kommentaraufruf | zu-gross |
| `src/v4/combat_truth.js` | 239 | Regex-Filter gegen Todesbehauptungen in Fakten/Erinnerungen/Threads plus Kampfchronik (Anzahl Skill-Einsätze) für den Kontext | aktiv-mit-altlasten |
| `src/v4/fight_help.js` | 68 | Kampfhilfe einer anwesenden Person außerhalb der Party (Zulässigkeit, Bezug zum Konflikt, Prompt HELP_DECISION) | aktiv-schlank |
| `src/v4/group_combat.js` | 72 | Wer aus einer feindlichen Gruppe beim Kampfbeginn mit hineingezogen wird (now/later) | aktiv-schlank |
| `src/v4/surrender.js` | 433 | Kapitulation/Verhandlung: Vermögenswerte, Prüfung der Bedingungen per Wortliste, Lesen der Entscheidung aus dem Erzähltext, Übergaben von Verbündeten | aktiv-mit-altlasten |
| `src/v4/party_actions.js` | 313 | Party-Steuerung (Einladen, Taktik, Warten/Folgen, Zahlen, Kampfhilfe) mit drei NPC-Entscheidungsaufrufen | aktiv-mit-altlasten |
| `src/v4/agency.js` | 506 | Deterministische Schutzschicht nach dem Planner: verwirft Kommandos ohne Beleg (Frage, Erinnerung, Plan, Verneinung, fremder Sprecher) über Wortlisten | aktiv-mit-altlasten |
| `src/v4/intents.js` | 113 | Langfristige Ziele des Spielers (setzen, erreichen, pausieren, Fortsetzungsoptionen) | aktiv-schlank |
| `src/v4/growth.js` | 843 | Skill-Erwerb: Lernziele, Lehrer und Material, Sitzungen, Skill-Steine, Finalisierung, Reducer der growth-Events | zu-gross |
| `src/v4/class_growth.js` | 165 | Klassenentwicklung im E-Rang: Entwürfe, Angebot, Annahme, Anzeige (inkl. Anzeigewert ‚Class legacy‘) | aktiv-schlank |
| `src/v4/skill_growth.js` | 333 | Skill-Entwicklung aus Kampfmustern (Evolution, Durchbruch, Kombination): Belege, Angebot, Annahme, Ablehnung | aktiv-mit-altlasten |
| `src/v4/passive_growth.js` | 412 | Passiv-Erwerb: Belege (Training, Prüfungskampf, Taten), Entwurf, Angebot, Annahme mit Tausch, Ablehnung | aktiv-mit-altlasten |
| `src/v4/feats.js` | 131 | Lebenszeit-Taten (Karriere-Statistik, Feat-Titel, Klassenqualität) | aktiv-schlank |
| `src/v4/campaign_start.js` | 28 | Startdatensatz lesen, Build-Vergleich, Schalter für kompakte Kampagnen (ab .284) | aktiv-mit-altlasten |
| `src/v4/cash.js` | 38 | Eine Kasse: coinMove als einziges Goldereignis, Kettenprüfung (nur Tests) | aktiv-schlank |

## U · UI, Spielbühne, Atlas und Medien

| Datei | Zeilen | Aufgabe | Einstufung |
|---|---|---|---|
| `src/ui/projection.js` | 175 | Zentrale, inkrementell gecachte Projektion (foldChat-Checkpoints) für alle UI-Leser | aktiv-schlank |
| `src/ui/model/* (19 Dateien)` | 1990 | Reine Anzeige-Modelle (status, panes, growth, people, combat_view/line, turn_changes, atmosphere, background, media_catalog, audio_select, visibility …), von klassischer Ansicht und Bühne gemeinsam genutzt | aktiv-mit-altlasten |
| `src/ui/view/hub.js` | 496 | Reiter-Hub der klassischen ST-Ansicht (Status, Aufträge, Inventar, Bogen, Karte, Rast); bei aktiver Bühne teils ausgeblendet | aktiv-mit-altlasten |
| `src/ui/view/turncard.js + model/turn_changes.js` | 308 | Zugkarten unter den Antworten (klassischer Chat), inkl. Übersetzungstabelle englischer Engine-Gründe | aktiv-mit-altlasten |
| `src/ui/view/atmosphere_bar.js, audio_engine.js, background_layer.js` | 725 | Musik/Ambient-Mixer und ST-Hintergrundwahl aus Nutzer-Medien (Fachplan IMM) | aktiv-schlank |
| `src/ui/view/components.js, guard.js, dungeon_map_svg.js` | 245 | HTML-Helfer, Klickschutz, schematische Dungeonkarte für den Hub | aktiv-mit-altlasten |
| `src/ui/stage/frame.js` | 470 | Bühnen-Rahmen: Aktivierung, Bücher-Router, Render-Schleife, dyn. Laden aller Bühnenmodule | aktiv-mit-altlasten |
| `src/ui/stage/atlas.js + atlas-model/-layout/-art/-marks.js + atlas.css` | 1456 | Atlas I: heute nur noch ‚Ortsbuch & Reisen‘ (Suche, Wege-Tab, Dungeon-Gewölbe) mit 4 Kartenstilen; atlas-model dient auch Atlas III als Basis | weitgehend-ueberholt |
| `src/ui/stage/world/* (view, projection, layout, navigator, pocket, itinerary, icons) + plates/` | 1288 | Atlas II/III (geografische Tafeln, Reise-Navi, Minikarte) mit 221 Tafelbildern + 8 JSON | aktiv-schlank |
| `src/ui/stage/combat*.js (16 Dateien inkl. combat-fx-*)` | 2880 | Kampfbühne: Panel, Zeitachse, Rezepte, Canvas-Effekte je Effektfamilie | aktiv-schlank |
| `src/ui/stage/rig*.js, cast-*.js, look*.js` | 2050 | Prozedurale Figuren (Rig), Posen, Kostüme, Heldenaussehen | aktiv-schlank |
| `src/ui/stage/figures.js + Sprite-PNG/WebP` | 107 | Ältere Miniaturen aus Sprite-Blättern (motifIndex-Wortlisten) + Navigations-Icons | aktiv-mit-altlasten |
| `src/ui/stage/portraits.js` | 116 | Öffentliche Figurenbeschreibung → Kostüm, Waffenart, Kleidergeschlecht (Wortlisten, Prosa-Scan) | aktiv-mit-altlasten |
| `src/ui/stage/scenery.js + scenery.css + scenery/*.webp` | 195 | Bühnenkulisse aus Ortsklasse (eigene Wortlisten, feste Dungeon-IDs, Legacy-Kachelfallback) | aktiv-mit-altlasten |
| `src/ui/stage/voyage*.js + voyage.css` | 752 | Reise-Zwischenszene (Plan, Ergebnis, Canvas-Parallax, Türen) | aktiv-mit-altlasten |
| `src/ui/stage/guild*.js, counter*.js, interlude*.js + css` | 1676 | Gilde/Handel: Brett, Theke, Angebotsbuch-Anzeige, Handelsszene, Goldhaufen | aktiv-schlank |
| `src/ui/stage/books*.js + books.css` | 654 | Bühnenbücher (Personen, Gruppe, Chronik, Angebote/Lernen) auf Basis ui/model | aktiv-schlank |
| `src/ui/stage/atelier/* (app, model, anprobe, buch, history, stern*, vorschau, zeichen, atelier.css)` | 2365 | Heldenatelier (Charakter, Spellbook, Inventar, Werdegang) in Shadow-DOM | zu-gross |
| `src/ui/stage/rewards*.js, presentation.js, continuity.js, surface.js, encounters.js, ways.js, living.js, sfx*.js, awareness.js, preferences.js` | 1100 | Belohnungsplatte, Zwischenszenen-Steuerung, Kamerabrücke, Kopfleiste, Wege-Kurzbefehle, Alltagsgesten, Soundeffekte | aktiv-schlank |
| `style.css` | 654 | Stile der klassischen Ansicht + @import aller Bühnen-CSS | aktiv-mit-altlasten |
| `src/ui/** Binärdateien (263 webp, 8 png, wav, woff2)` | 0 | Medien: ca. 101 MB (Tafeln 58 MB, PNG-Sprites 21 MB, Kulissen 13 MB, Atlas-I 4,1 MB, sfx.wav 2,5 MB) | zu-gross |

