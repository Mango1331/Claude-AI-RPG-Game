# Forschung D · Beleg 02 · Historische Entscheidungen und wiedergefundene Ideen

`P:` steht für `avereth-engine/` im Produktcommit `d2a4ba58`. Die Produkthistorie liegt auf `experiment/211-openrouter-helper-single-runner`. Ältere `main`-Fassungen wurden für diesen Beleg vollständig nachgeladen, also nicht mehr als flacher Clone.

**Prüfstand je Aussage:**
- **selbst geprüft:** Zitat im Bericht D am Original gelesen.
- **Agentensichtung:** Ein lesender Teilagent hat die Stelle gefunden; Datei und Zeile sind angegeben.

## 1. Lieferung (Delivery)

| Datum/Build | Entscheidung oder Befund | Quelle | Prüfung |
|---|---|---|---|
| 29.09. `c31f43f4` | Novice-Testprofil mit Culling, Eskorte und Lieferung; der Prompt existiert noch für Boards ohne Profil | `P:src/v4/guild.js:789–795` | selbst geprüft |
| .59 `fe5cc6d1` | Engine-Event `quest.delivered`. Auslöser: READY vor der Kistenaufnahme; bloßer Besitzverlust plus erzähltes READY war als Lieferung durchgegangen. Eine Bewegung wird nie mehreren Verträgen gutgeschrieben. | `P:docs/PATCH10B2_DELIVERY_HANDOVER.md` | Agentensichtung |
| .60 `fc878191` | Ablage nur am exakt erreichten Ort, keine zusätzlichen Rückgabepflichten, kein nichtphysisches DELIVER, keine Namenszwillinge der Fracht | `P:docs/PATCH10B2B_DELIVERY_FOLLOWUP.md` | Agentensichtung |
| .75 `ebcc010d` | Board: 2 Jagden, 2 Lieferungen, 1 Räumung; „New boards have no escort or mixed-work contracts“ | `P:docs/PATCH10B_GUILD_BOARD_DELIVERY_SIMPLIFICATION.md:7–11` | Agentensichtung |
| .77–.80 | Platzhalterempfänger abgewiesen; strukturierter Deskriptor `delivery {v, mode, recipient_kind, recipient, place}`; aktuelle Tätigkeit statt alter Rollenbeschreibung. Anlass Run 11: null Quittungen, 13 Ablehnungen, erfundene Referenznummern. | `P:docs/PATCH10B_RUN11_DELIVERY_AND_FACTS.md:3–8`, `PATCH10B_RUN12_DUNGEON_GUILD.md:11, :39–43` | Agentensichtung |
| 25.10. Sol-Gegenreview | „Eine kleine Universalkorrektur für sämtliche bisherigen und zukünftigen frei generierten Lieferfälle kann ich nicht belastbar versprechen. … Die dauerhafte Alternative ist ein engerer ausführbarer Vertrag mit stabilen Identitäten oder ein reduziertes Board.“ Empfehlung, Lieferung „aus der automatischen Boardgenerierung vorerst herauszunehmen“. | `testrun_10b/archiv/20261025-113248Z-current_test/SOL_COUNTERREVIEW.md:78, :80` | **selbst geprüft** |
| 25.10. .87 `1584dd73` | Verbindlicher Nutzerauftrag: 4 Jagden + 1 Räumung, sonst 5 Jagden; neue Lieferangebote vorläufig ausgesetzt, „das Delivery-System bleibt ausdrücklich erhalten“. Bewusste Abwägung: „Weniger nichtkämpferische Gildeneinnahmen … Kein Gildenkurier-Modus und keine Reparatur der allgemeinen Lieferidentitäten.“ | `P:docs/PATCH_RUN14_HUNT_BOARD.md:3, :27` | **selbst geprüft** |
| .276 | `noDelivery` für die Jagdprofile und für Rang Proven | `P:src/v4/guild.js:720` | selbst geprüft |

**Ursache der Ruhestellung.** Run 14 zeigte keinen akuten Lieferfehler. Die Ruhestellung war eine strategische Entscheidung gegen weitere Wortlaut- und Empfängerkorrekturen. Die benannten Fehlerklassen:
- Empfänger und Ziel bleiben teilweise Textbezeichnungen und werden auf wechselnde Weltidentitäten abgebildet (`Gretha` → `Gretha Holt`, `clerk` gegen `toll clerk`).
- Ähnlich benannte Orte führen in Sackgassen.
- Erzählte Bestätigung steht gegen echten Besitzübergang.

## 2. Eskorte

| Build | Entscheidung | Quelle | Prüfung |
|---|---|---|---|
| 30.09. `44931298` | ereignisbasierte temporäre Party für Eskortreisen | Produkthistorie | Agentensichtung |
| c.6.6.1 `ccdc34e8` | Schützling ist nur, wer im ESCORT-Ziel steht, kein beliebiger Kontakt | `P:docs/PROTOTYPE_C.md:645` | Agentensichtung |
| c.6.6.4 `411255ed` | READY nur nach gemeinsamer Reise (`quest.journey`) oder vereinbarter Alternative | `P:docs/PROTOTYPE_C.md:689–691`, `P:src/v4/world.js:2561–2577` | Code selbst geprüft |
| c.6.6.13 `9ba9ec88` | Schützling bleibt nicht mehr am Straßenrand liegen; kein READY auf offener Straße | `P:docs/PROTOTYPE_C.md:1210–1211` | Agentensichtung |
| Run 1 | Novice-Eskorte für 90 cp gegen 4–5 Räuber, ohne alternative Erfolgspfade | `testrun_10b/archiv/20261024-030002Z-current_test/REVIEW.md:100–104` | Agentensichtung |
| .75 | keine Eskorte mehr auf neuen Boards; eine eigene schriftliche Begründung für die Eskorte wurde nicht gefunden | `PATCH10B_GUILD_BOARD_DELIVERY_SIMPLIFICATION.md:7–11` | Agentensichtung |
| .83 | private Begleitungen sind nur noch freie Weltinteraktion | `P:docs/PATCH10B_FREE_HELP.md` | **selbst geprüft** |

## 3. Formale Privataufträge und freie Hilfe

| Stand | Wortlaut | Quelle | Prüfung |
|---|---|---|---|
| .76 `96c75ebc` | Run 10: Nach bloßer Annahme erfand der Erzähler die Arbeit; die Engine buchte 45 Minuten, Abschluss und Lohn. Korrektur: Die Annahme autorisiert nur die Vereinbarung. | `P:docs/PATCH10B_PRIVATE_JOB_AGENCY.md:47` | Agentensichtung |
| .83, Entscheidung des Inhabers vom 25.10.2026 | „Neue Kampagnen starten mit campaign.started.private_quests:false … NPC-Bitten, Gespräche, Vereinbarungen, Arbeit, Rettungen, Gefallen, Begleitungen und Reaktionen bleiben freie Weltinteraktionen. … **Aus einer Hilfsanfrage wird kein automatisches Spielerziel und aus einer behaupteten Arbeit kein automatischer Erfolg.**“ | `P:docs/PATCH10B_FREE_HELP.md:3–12` | **selbst geprüft** |
| Kanon §6 | „Nur Gildenquests sind formal. Hilfe, Gefallen, Rettung, Arbeit und Geschenke bleiben freie Weltvorgänge, keine formalen Privatquests oder automatische XP-Ereignisse; tatsächlich vereinbarte Bezahlung bleibt möglich.“ | `02_DESIGN_KANON.md` §6 | **selbst geprüft** |
| Kanon §4 | „Keine künstlichen Unterschriften, Rückgaben oder Beweisabgaben; echte Lieferung/Reparatur behält erforderliche Übergabe/Abnahme.“ | `02_DESIGN_KANON.md` §4 | **selbst geprüft** |
| Altplan | „Keinen neuen Arbeitsnachweis oder Privatquest-Lifecycle aus diesem Altplan implementieren.“ | `patch_plans_10b/PATCH_PRIVATJOB_AGENCY.md:5` | Agentensichtung |
| NPC E2/E3 | „Keine formalen Privatquests aus Absprachen; keine Engine-Buchung von Versprechen.“ | `patch_plans_10b/NPC_E2_E3_FACHPLAN.md:24` | Agentensichtung |
| .214/.215 | Kapitulation: keine Kill-XP, keine Beute, kein Quest- oder Dungeonabschluss durch friedliches Ausscheiden; weitergehende Versprechen bleiben erzählerisch | `recherche/AVERETH_214_SURRENDER_COMBAT_NEGOTIATION.md:25, :94` | Agentensichtung |

## 4. Jagd, Räumung, Überlappung, Rang

| Thema | Entscheidung | Quelle | Prüfung |
|---|---|---|---|
| Trophäen | Jagden ohne Trophäenbeweis seit c.6.1; im Kanon §4 und §10 ausdrücklich unerwünscht | `02_DESIGN_KANON.md` §4, §10 | selbst geprüft |
| Zählprofil .101 | genau ein DEFEAT, `count_rule: 'killed'`; Flucht oder erzählte Alternative ersetzen die veröffentlichte Regel nicht | `P:src/v4/guild.js:1301–1306`, `P:docs/PATCH_BATCH1_WORLD_CONTRACTS.md:27` | Code selbst geprüft |
| Überlappung .120 | „Verbindliche Nutzerentscheidung: Die flexiblere Zuordnung einzelner Kills zu überlappenden Verträgen bleibt eine spätere Idee. Jetzt werden neue doppelte Jagdaufträge verhindert.“ | `P:docs/PATCH_GUILD120_IDENTITY_AND_HUNT_DUPLICATES.md:17` | **selbst geprüft** |
| Idee §7e (30.10.) | „gewöhnliche Wolfs-Cull und die Jagd auf deren konkret identifizierten Alpha dürfen parallel bestehen … der besondere Gegner braucht eine eindeutige mechanische Zielreferenz“. „Jeden individuellen Kill dauerhaft höchstens einem Jagdvertrag zuordnen; spezifisches Ziel vor allgemeinem Cull … Abbruch, Abschluss, Replay und Reload dürfen alte Kills nicht neu verteilen.“ „Kein neues allgemeines Questframework.“ | `04_IDEENKATALOG…` in [`7994fa4`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) §7e | **selbst geprüft** |
| Erweiterbarkeit E/D (§5) | „Nicht jeden neuen Rang und jede Quest ins JS hardcoden. Stabile **mechanische Zielbausteine**, kreatives LLM-Problem und Auftraggeber; Engine kontrolliert Abschluss. Ein D-Rang-Auftrag kann ein starker Einzelgegner oder mehrere Meilensteine sein. Erforderliche, optionale und alternative Bedingungen bei echtem Bedarf ergänzen; keine starren drei Stufen, keine Pflicht-Trophäen.“ | `7994fa4` §5 | **selbst geprüft** |
| 141er-Block 29–43 | „allgemeine mechanische Questfamilien `CULL/CLEAR/ESCORT/DELIVER/RECOVER/DEFEND` als Gerüst statt fester Story; Erfüllbarkeit bereits bei Boardbuchung; … alternative Lösungswege; … regionale Identität; … kausale Folgeaufträge; Qualitätsfilter“ | `7994fa4` §3 | **selbst geprüft** |
| Tagesboard .208 | vier gültige Angebote genügen; höchstens drei ergeben keine Buchung; neues Board am Folgetag | `recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md:7` | Agentensichtung |
| E-Rang .263 | F L1–14, E L15–29; Proven bietet regionale Populationsjagden und geeignete Dungeonfreigaben; Lohnspannen 100–800 cp; außergewöhnliche E-Individuen zählen nicht zur F-Population; Aufstieg mit 5 Verträgen plus Machtrang | `recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md:9, :13`, `P:src/v4/guild.js:1344` | Agentensichtung, Code selbst geprüft |
| E-Familien | weitere E-Familien (organisierte Jagd, Expedition, institutionelle Aufträge) nur als Hypothese; Aufklärung und Schutz als neue Familie ausdrücklich offen | `recherche/AVERETH_261_E_BIS_S_BALANCE_WELTMODELL_CLAUDE.md:445–451` | Agentensichtung |
| Tatenbuch | `#feats` seit Patch 9D als Beleg der Klassenentwicklung; Idee einer kompakten Tatenbuchzählung samt Boss- und Guardiannachweis je Zyklus | `P:docs/PATCH9D_CLASS_EVOLUTION.md`, `7994fa4` §7c | §7c selbst geprüft |

## 5. Party und gemeinsamer Erfolg

- Kanon .217: Eine belegte gemeinsame Questleistung zählt auch nach einer Trennung. Der Turn-in gehört dem registrierten Auftragnehmer.
- Seit .239 erhalten alle belegten Mitwirkenden gleiche Anteile. Sonderansprüche werden vorab bedient. Ist jemand abwesend, bleibt sein Anteil offen; stirbt er, wird die Auszahlung gesperrt (`02_DESIGN_KANON.md`, Party-Abschnitte, selbst geprüft).
- Plan: Arbeitsbelege werden nach Quelle geführt.
  - Bei Jagden ist die Quelle das Individuum.
  - Bei Räumungen sind es Dungeon, Zyklus, Ebene und Slot.
  - Eskorte und Party-ID derselben Person zählen nur einmal.
  - Quelle: `patch_plans_10b/FACHPLAN_PARTY_SYSTEM.md:65, :144, :221` (Agentensichtung).
- Code .276: Partyarbeit für Lieferung und Eskorte wird an folgende Mitglieder gebunden (`P:src/v4/delivery.js:283–284`, `P:src/v4/world.js:2596–2598`, selbst geprüft). Sie ist ruhend, weil keine neuen Angebote entstehen.

## 6. Ort und Reise (questrelevant)

- „Umfang ist kein Ziel“: Ein anderer Ort derselben Stadt gilt nicht als erreicht. Ein gemeldeter Ort entsteht erst mit der zulässigen Ankunft. Bedingtes Mitgehen gibt es nicht. Quelle: Kanon §2, selbst geprüft.
- Am PULSE-Reisehalt gibt es nie Ankunft, Lieferung oder Abgabe (Kanon §2, selbst geprüft).
- .264: Die gewählte GO-Handlung bestimmt den Endpunkt. Fremde Personen werden nicht über einen Ortsalias ersetzt (`recherche/AVERETH_264_ORTSIDENTITAET_USER17_KONSOLIDIERUNG_ABNAHME.md:20–23`, Agentensichtung).
- .265: Aus einem zulässigen GO folgen weder Zahlung noch Angriff (Kanon §1, selbst geprüft).
- „Engine bucht zuerst“ ist verworfen. Wiedervorlage nur bei mindestens 3 Verlusten je 100 GO (`recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md:160–183`, Agentensichtung).

## 7. Register der Forschung H (Quest- und Abenteuerthemen)

**Nachtrag nach der H-Konsolidierung (`6823a292`):** Kanonisch sind jetzt die Kennungen des zentralen [Ideenregisters](../../ideenregister/REGISTER.md). Zuordnung: IK-D02/H-D03 → QUEST-01 · IK-D01/H-D04 → QUEST-02 · IK-D03/H-D05 → QUEST-03 · IK-D04 → QUEST-04 · H-D07 → QUEST-06 · H-D02 → QUEST-09 · IK-D05/H-D06 → QUEST-10 · IK-F01 → TECH-02 · H-E07 → PROG-08 · IK-B04 → WELT-05 · IK-B05 → WELT-06 · IK-G03 → WELT-07 · IK-B03 → WELT-04 · IK-E09 → KAMPF-07 · H-A05 → UI-04. Verworfene Richtungen: ENT-02, ENT-06, ENT-20, ENT-24, ENT-31, ENT-56. Die Tabelle unten zeigt die Kennungen der drei Ursprungsberichte.

| Thema | H Claude (IK/EV) | H Auftrag D (QUEST/WELT/PROG/VERW) | H Auftrag B (H/V) |
|---|---|---|---|
| Neue Familien, Meilensteine, alternative Wege | IK-D02 offen | QUEST-01 offen | H-D03 offen; H-D02 teilweise (Zielbausteine) |
| Lieferung/Eskorte | IK-D01 zurückgestellt | QUEST-02 zurückgestellt | H-D04 zurückgestellt |
| Überlappende Jagden | IK-D03 zurückgestellt | QUEST-03 zurückgestellt | H-D05 zurückgestellt (Kreditmodell fehlt) |
| Kausale Folgeaufträge, regionale Identität | IK-D05 offen („still verloren“) | QUEST-06 offen | H-D06 teilweise (**Statusabweichung**) |
| Gerüchte als Auftragsanlass, Board beim Eintreffen | in IK-D05 | QUEST-06 | H-D07 offen |
| Gerüchte und Wissensweitergabe | IK-B04 teilweise | WELT-05 teilweise | H-B04 teilweise |
| Story Sifting | IK-B05 offen | WELT-06 offen | H-B05 offen („nie gebucht, keine Quest“) |
| NPC-/Fraktionsuhren | IK-B03 offen | WELT-04 zurückgestellt | H-B03 zurückgestellt (**Statusabweichung**) |
| Erkundung/Fundbeute | IK-G03 zurückgestellt | WELT-07 teilweise | H-D10 teilweise |
| Dungeonvielfalt | IK-D04 offen | QUEST-04 teilweise | H-D08 teilweise |
| Tatenbuch | IK-F01 zurückgestellt | PROG-08 offen | H-E07 teilweise |
| Mehrstufige Kapitulationsabreden | IK-E09 zurückgestellt | – | – |

**Verworfene Richtungen (Entscheidungsgedächtnis aller drei Berichte):**
- Geskriptete Kampagne, Pflicht-Hauptquest und feste Questketten (EV-03, VERW-02, V-05).
- Formale Privatquests (EV-16, VERW-05, V-13).
- Trophäen und Beweisabgaben (EV-17).
- Sifting-Treffer buchen und globaler Ruf (EV-33, VERW-18).
- „Engine bucht zuerst“ (EV-34, VERW-22, V-25).
- Bedingtes Mitgehen (V-18).

Langzeitziele haben in keinem H-Bericht einen eigenen Eintrag; am nächsten kommen UI-I2 (Journal mit Zielen) und H-A05 (Fokuszeile). Die Register-IDs stammen aus der Agentensichtung der drei H-Berichte.

## 8. Was die heutige Architektur seit der Ruhestellung gelöst hat

| Damaliges Problem (Lieferung/Eskorte) | Stand .276 | Bewertung |
|---|---|---|
| Ziele als freie Textadresse | strukturierter Deskriptor, Ortsbuch mit vier Resolverausgängen, Ortsidentität .264 | weitgehend gelöst für **bekannte** Orte; unbekannte Innenräume bleiben Lücke |
| Empfänger als Textname/Rolle | aktuelle Tätigkeit, kanonische NPC-Referenzen, Szenenhandles, NPC-Wiederbegegnung (E2-A) | besser, aber weiterhin Namens-/Rollenvergleich (`deliveryTarget`) |
| Fracht und Herkunft | Provenienz, `for_quests`-Bindung, Split-Objekte | gelöst |
| Wer reist mit | Party, Folgemodus, `with` am Ankunftsdelta, .220 Mitreisende | gelöst für Partymitglieder; Schützling über ESCORT-Text ist Altpfad |
| Reiseautorität, erzählte Ankunft | Bewegungsnachweis .190, D9-Fallenhalt, .264/.265 | gelöst |
| Doppelcredit | Provenienz und Kapazität; `party_work` je Quelle | gelöst |
| Spielerhoheit bei Übergabe | Übergabe nur durch eigenen Befehl, Firewall `pc_inventory` | gelöst |
