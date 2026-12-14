# Registerneubewertung – Details: TECH, PROZ sowie historische Entscheidungen

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## TECH-01 – Modellaufrufe, Latenz und Kosten je Handlung messen und senken

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; fortlaufend; Forschung F) · Rest: Zeit je Handlung gegen die Wartezeitziele des Nutzers (20/30/40/<60 s, unverbindlich), X-Länge/Reasoning, kleines Planner-/X-Modell  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-12, UX-90, UX-91, UX-92

Die Latenz entsteht in Planner, Narrator und Extraktor. Die Oberfläche senkt sie nur über Systemaktionen (F2) und typisierte Züge ohne Planner (F5). Maßstab des Nutzers ist die Zeit bis zur nächsten möglichen Eingabe; die Extraktion sperrt die Eingabe und macht 42 % dieser Zeit aus (beobachtung, User23). In einer videospielartigen Oberfläche fällt Warten stärker auf. Die UI kann die Zeit nutzbar machen (Bücher lesen, Vortippen, Mechanik-Puls), darf aber keine Aufrufe hinzufügen (Kanon §10).

**Im Prototyp:** P6 Zugrhythmus: Median-Wartezeit von 49 s, in der Bücher offen, Vortippen und Mechanik-Puls verfügbar sind.

**Architektur:** Phasen aus `actionStatusView` und `extraction.status` sind vorhanden; Engine-Anteil 2–25 ms (TECH-01 beobachtung).

<sub>Belege: ideenregister/register.json TECH-01 (beobachtung User23: Mittel 58 s, Extraktion 42 %; spielerwunsch); 02_DESIGN_KANON.md §10; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §7</sub>

## TECH-02 – Gegner-Lebenszyklus und kompakte Zählung

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Roadmap; nur bei gemessenem Wachstum; Migrationssorge seit 30.11. entfallen) · Rest: Messung von Entity-/Fold-/Promptwachstum  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Speicher- und Foldthema. Die Singularanzeige im Experiment .289 ist laut Register ausdrücklich keine Umsetzung. Für eine Kampfbühne zählt nur, dass Namen und Buchstaben stabil aus der Engine kommen.

<sub>Belege: ideenregister/register.json TECH-02 (beobachtung 14.12.2026, ENT-459)</sub>

## TECH-03 – Altpfad-Rückbau (Ruleset 1, V3/V4-A, Pfad A, Privatquest-Reste) und Entflechtung world.js

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Roadmap; nach Nutzungskarte; seit 30.11. neu abzuwägen) · Rest: 192 Ruleset-Weichen in 28 Dateien; vom C-Pfad mitbenutzte Altmodule; Testfixtures; 181 Ruleset-Weichen (41 Altpfade), Altklassen-Content, 78/356 Testdateien berühren Altpfade  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Der Rückbau dient der Wartung. Nach der Fable-Beobachtung werden tote UI-Reste „bei passender Arbeit“ entfernt; ein UI-Neubau ist eine solche Gelegenheit, etwa für die Erzeugung von Alt-HUD-Markup oder Reste der Hub-Panes. Leitplanke: gemeinsam genutzte Funktionen nicht als Legacy entfernen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): nicht umgesetzt · zurückgestellt (Roadmap; nach Nutzungskarte; seit 30.11. neu abzuwägen) — *Grund:* Laut entscheidung.hinweis in register.json ist der Rückbau „seit 30.11. neu abzuwägen“. Das stützt die Nebenkategorie „einfacher_mit_neuer_ui“. Auch der Titel ist gekürzt; vollständig lautet er „Altpfad-Rückbau (Ruleset 1, V3/V4-A, Pfad A, Privatquest-Reste) und Entflechtung world.js“.

<sub>Belege: ideenregister/register.json TECH-03 (beobachtung, leitplanke); 02_DESIGN_KANON.md §0</sub>

## TECH-04 – Explorative Architekturvergleiche (Gen4, Resolver, Craft, dynamischer GM)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; als isolierte Versuche; Produktpfad archiviert (ENT-15)) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Engine-Architektur. Das Muster „nur auf ausdrücklichen Auftrag, isoliert gemessen“ entspricht dem Vorgehen für UI-Prototypen (GPT-Review §7: isolierte, bedienbare Prototypen, keine Produktübernahme).

<sub>Belege: ideenregister/register.json TECH-04; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §7</sub>

## TECH-05 – Kontext- und Tokenökonomie: Promptpflege, Kontextverdichtung, T7, Fold-Messung

*Register:* teilweise · Entscheidung: zurückgestellt (Roadmap; bis belegter Engpass; Forschung F) · Rest: T7, szenenabhängige Module, Raumfakten-Abruf; Messung vor Cache  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-10

Betrifft den Prompt. Eine neue Oberfläche muss promptneutral sein: Anzeigeetappen ändern keinen Prompt (Masterplan §5.6), die Handlungsmarke lässt `mes` unverändert (UX-10), und das Modell erhält keine Grafikdaten (Endgoal). Bühnenmodus und Asset-Zuordnung dürfen nicht in den Kontext wandern.

<sub>Belege: ideenregister/register.json TECH-05 (leitplanke); recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.6; 08_ENDGOAL.md</sub>

## TECH-06 – Extractor-Skip / Combat-Extractor-lite / kompakter X-Output

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer; nur kontrollierter Versuch mit Nutzerzustimmung) · Rest: nur als isoliertes Experiment mit identischen Weltresultaten  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Ohne Extraktion laufen legitim nur die F2-Systemaktionen (Kanon §9). Eine Oberfläche darf keinen Extractor-Skip nach Klickart einführen (TECH-22 leitplanke: kein Skip für erzählte Züge).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (status_register/begruendung): vorgeschlagen (Reviewer; nur kontrollierter Versuch mit Nutzerzustimmung) · Ohne Erzählung und Extraktion laufen Systemaktionen und #-Systembefehle: F2-Verwaltung, #assign, #rest ohne PULSE-Fenster, #abandon, im Experiment #passives. Für erzählte Züge gibt es keinen Extractor-Skip (TECH-22 leitplanke). — *Grund:* Der Registerhinweis lautet „mit Nutzerzustimmung“. Laut Vorlage F2, ENT-356 und ENT-452 gibt es weitere modellfreie Systembefehle neben den F2-Aktionen.

<sub>Belege: ideenregister/register.json TECH-06, TECH-22 (leitplanke); 02_DESIGN_KANON.md §9</sub>

## TECH-07 – Provider-Caching A/B

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; erforscht .203) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Provider- und Tarifthema ohne Oberflächenbezug.

<sub>Belege: ideenregister/register.json TECH-07</sub>

## TECH-08 – Alte Einzelbefunde ohne Folgebeleg (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5)

*Register:* ungeklärt · Entscheidung: zur Entscheidung (Nutzer; schließen oder bis zur Reproduktion offen halten) · Rest: sollte gegen 10B-Umsetzungen geprüft werden; Prompts seither mehrfach neu gefasst, kein Befund dokumentiert; keine spätere Reproduktion dokumentiert  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Alte Prompt- und Finanzbefunde ohne UI-Bezug.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (titel): Alte Einzelbefunde ohne Folgebeleg (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5) — *Grund:* Der Titel ist gekürzt. register.json TECH-08.titel enthält die Klammer mit den drei Einzelbefunden.
- [im Text korrigiert] *ergaenzung* (status_register): Status: ungeklärt · Entscheidung: zur Entscheidung (Nutzer) – schließen oder bis zur Reproduktion offen halten · Rest: sollte gegen 10B-Umsetzungen geprüft werden; Prompts seither mehrfach neu gefasst, kein Befund dokumentiert; keine spätere Reproduktion dokumentiert — *Grund:* entscheidung.hinweis und rest fehlen. Gefordert ist eine exakte Übernahme von Status, Entscheidung und Rest; b2 bis b4 übernehmen alle drei vollständig.

<sub>Belege: ideenregister/register.json TECH-08</sub>

## TECH-09 – Wartezeitziele je Zugart (20/30/40/< 60 s)

*Register:* nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback); unverbindliches Ziel, keine SLA) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* mittel · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-12, UX-90, UX-91, UX-92, UX-93

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Bühne, Animation und Atlas wecken die Erwartung unmittelbarer Reaktion. Verwaltungs-Systemaktionen nach F2 (equip, unequip, take, drop, use, passives) erreichen null Modellzeit. #rest behält PULSE- und Zeitregeln und kann bei offenem PULSE-Fenster eine Erzählung auslösen., erzählte Züge bleiben bei rund einer Minute. Die UI kann die Wartezeit sinnvoll füllen, aber nicht verkürzen; künstliche Verzögerung ist ausgeschlossen (FP-07).

**Neues Bedienkonzept:** Sichtbare Zugarten: Systemaktion (sofort), typisierter Zug (ohne Planner), erzählter Zug mit ehrlicher Phasenanzeige und nutzbarer Wartezeit.

**Im Prototyp:** P6: derselbe Zug als Systemaktion, typisiert und als Freitext; gemessen wird die Zeit bis zur nächsten Aktion.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: nicht umgesetzt · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) – unverbindliches Ziel, keine SLA · Rest: – — *Grund:* Das Feld durch lautet im Register „Nutzer (Spielerfeedback)“. „User07, User12“ stammt aus dem Feld spielerwunsch, nicht aus der Entscheidung. Der Hinweis „keine SLA“ fehlt.
- [im Text korrigiert] *fragwuerdig* (begruendung): Verwaltungs-Systemaktionen nach F2 (equip, unequip, take, drop, use, passives) erreichen null Modellzeit. #rest behält PULSE- und Zeitregeln und kann bei offenem PULSE-Fenster eine Erzählung auslösen. — *Grund:* Belegt in avereth-engine/src/v4/native_actions.js:16 („#rest keeps its PULSE and time rules“) und :152 (kein Rückweg ohne Erzählung, wenn auth.pulse.open). Masterplan §5.3 führt Rast unter den Systemaktionen, §7 schränkt ein: „solange kein PULSE-Fenster aufgeht“. Die pauschale Aussage verspricht der UI eine Sofortigkeit, die nicht immer eintritt.
- *ergaenzung* (prototyp_situation): Gemessen wird die Zeit bis zur nächsten Aktion. Modellzeiten für den typisierten und den Freitext-Zug kommen aus aufgezeichneten Latenzen (Masterplan §7, User20-Mediane: Planner 6,2 s, Narration 26,6 s, Extraktion 23,5 s) und sind als Simulation gekennzeichnet. Es gibt keine Live-Modellaufrufe. — *Grund:* Prototypen spielen eingefrorene Mock-Antworten (Phase 1 E.4). GPT-Review §7 verbietet bezahlte Modellaufrufe ohne gesonderte Freigabe. Eine echte Messung des Freitextzugs bräuchte bezahlte Aufrufe.

<sub>Belege: ideenregister/register.json TECH-09; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §3 (UX-90–93), FP-07; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md C.10</sub>

## TECH-10 – Vergleichstest mit anderer KI-RPG-Plattform

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Recherche 28.10.); optional) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Phase 1 hat ST-Erweiterungen (F.3: Mundi, RPG Companion, ScenePulse) und KI-RPG-Plattformen als Literaturquellen ausgewertet (F.4: AI Dungeon, AI Roguelite, Hidden Door, Friends & Fables). Ein selbst gespielter Vergleich fand nicht statt. Für die Clientfrage (TECH-12) wäre er optional nützlich, für die Overlay-Entscheidung entbehrlich.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Phase 1 hat ST-Erweiterungen (F.3: Mundi, RPG Companion, ScenePulse) und KI-RPG-Plattformen als Literaturquellen ausgewertet (F.4: AI Dungeon, AI Roguelite, Hidden Door, Friends & Fables). Ein selbst gespielter Vergleich fand nicht statt. Für die Clientfrage (TECH-12) wäre er optional nützlich, für die Overlay-Entscheidung entbehrlich. — *Grund:* Die zitierte Stelle F.3 nennt nur ST-Erweiterungen und keine KI-RPG-Plattformen. Die Plattformen stehen in F.4 und sind dort als Sekundärquellen markiert. „Kein zusätzlicher Erkenntnisgewinn“ ist nicht belegt, solange ein eigener Client erwogen wird.

<sub>Belege: ideenregister/register.json TECH-10; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md F.3</sub>

## TECH-11 – Modell-/Schema-Experimente: kleineres Modell je Rolle, Ausgabeschema, Antwortlänge/Reasoning, Zusammenlegung von Aufrufen

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer; optional A/B; Ein-Aufruf-Variante von Claude nicht empfohlen) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Modellrollen und -formate ohne Oberflächenbezug.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (titel): Modell-/Schema-Experimente: kleineres Modell je Rolle, Ausgabeschema, Antwortlänge/Reasoning, Zusammenlegung von Aufrufen — *Grund:* Der Titel ist gekürzt (register.json TECH-11.titel). Gerade die weggelassenen Teile (Antwortlänge, Zusammenlegung von Aufrufen) betreffen die Wartezeit.
- [im Text korrigiert] *ergaenzung* (status_register): Status: nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer) – optional A/B; Ein-Aufruf-Variante von Claude nicht empfohlen · Rest: – — *Grund:* Der zweite Teil von entscheidung.hinweis fehlt. Diese Einschränkung ist relevant, falls die Wartezeit über weniger Aufrufe verkürzt werden soll.
- [im Text korrigiert] *fragwuerdig* (ui_bezug): gering — *Grund:* Antwortlänge, Reasoning und Aufrufzahl bestimmen die Modellwartezeit. Die Bewertung von TECH-09 nennt diese ausdrücklich UI-relevant („kann die Wartezeit sinnvoll füllen, aber nicht verkürzen“), und laut Masterplan §7 dominieren die Modellzeiten. Die Kategorie nicht_ui_relevant bleibt vertretbar, „keiner“ ist zu absolut.

<sub>Belege: ideenregister/register.json TECH-11</sub>

## TECH-12 – Eigenständige Anwendung statt ST-Erweiterung

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (Claude .261); „allenfalls, wenn ST-Grenzen real stören“) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-113, UX-114

Die Zurückstellung stammt aus einer Zeit ohne Plan für eine umfassende Spieloberfläche. Mit Vollbildrahmen, Bühne und Atlas wächst der Reibungsaufwand mit ST (Dynamic Audio, ENT-392; Generierung, Swipes und Persistenz bleiben bei ST). Die in F.3 genannten Grenzen haben aber jeweils einen Weg innerhalb von ST: Bedienflächen außerhalb von .mes_text (UX-112), Formatter-Hook oder Neudekoration nach CHAT_CHANGED, MovingUI nicht verwenden (D.3). Das Overlay (UX-113) umgeht sie. Ob ST-Grenzen „real stören“, zeigt erst ein Overlay-Prototyp. Endgoal und GPT-Review §6 nennen den eigenen Client als Fernziel, empfehlen aber nicht, jetzt umzuziehen. Der Stufenweg (Overlay, dann Client) hält ihn offen, ohne die Entscheidung vorwegzunehmen.

**Neues Bedienkonzept:** Stufe 2: Vollbild-Overlay über ST mit einem Brückenmodul für alle ST-Importe. Stufe 3: eigener Client, der dieselben Ansichtsmodelle und dieselbe Sendesemantik nutzt.

**Im Prototyp:** P1 als eigenständige Seite auf exportiertem Zustand (schon Clientform) gegen dieselbe Ansicht als Overlay in der isolierten ST-Sandbox; Vergleich von Aufwand, Bruchstellen und Spielgefühl.

**Alte Einschränkung:** Die Bedingung „„allenfalls, wenn ST-Grenzen real stören““ wurde ohne Blick auf eine Vollbild- oder Bühnenoberfläche gesetzt.

**Architektur:** Die Host-Schicht ist tief ST-gebunden: Begrüßung per `substituteParams` (index.js:102), Engine-Block per `setExtensionPrompt` (:234), Lore Bridge über ST World Info der Narrator-Karte (:240, index.js:18), Generate-Interceptor, Chat-Completions-Endpunkt (:320), Speichern über ST, Swipes und Regenerate als Revisionsmodell, ST-Ereignisse (:1226). `src/ui/model` und der Großteil von `src/v4` sind DOM-frei. ST-gebunden sind aber auch Teile von `src/v4`: action_persistence.js (ST-Endpunkte /api/chats/get und /api/chats/save, Kartenavatar als Chatidentität), continuation.js (/api/chats/get), revisions.js (ST-Swipe-Modell). Hinzu kommt host.js, das ST-Nachrichten mit extra und swipe_info faltet; runtime.js und ui/model/atmosphere.js importieren es. Ein Client muss dieses Nachrichten- und Swipeformat nachbilden oder ersetzen. Ein Client müsste Generierung, Lorebook-Aktivierung, Chatdatei, Swipes und Persistenz mit gleichwertigem Revisionsschutz selbst leisten (Kanon §0; ENT-264).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-113", "UX-114"] — *Grund:* UX-124 (Erkundungsbühne, Arch. E (D1), Abh. Asset) gehört laut Phase 1 D.1 zu Stufe 2 und damit zum Overlay, braucht also keine eigenständige Anwendung. UX-125 (flächiger Kampf, Abh. P03+Mech) ist laut GPT-Review FP-04 eine eigene langfristige Mechanikidee und keine Client-Frage. Nur UX-113 (Overlay als Vorstufe) und UX-114 (clientfähiges Oberflächenmodell) decken TECH-12 ab.
- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): `src/ui/model` und der Großteil von `src/v4` sind DOM-frei. ST-gebunden sind aber auch Teile von `src/v4`: action_persistence.js (ST-Endpunkte /api/chats/get und /api/chats/save, Kartenavatar als Chatidentität), continuation.js (/api/chats/get), revisions.js (ST-Swipe-Modell). Hinzu kommt host.js, das ST-Nachrichten mit extra und swipe_info faltet; runtime.js und ui/model/atmosphere.js importieren es. Ein Client muss dieses Nachrichten- und Swipeformat nachbilden oder ersetzen. — *Grund:* Im Worktree .289 belegt: src/v4/action_persistence.js:36/:74/:82, :3–7 (chatOrigin über c.characters und Avatar), src/v4/continuation.js:21, src/v4/revisions.js Kopfkommentar „ST owns messages/swipes“, runtime.js:34 importiert host.js. Die Aussage „rein und übertragbar“ unterschätzt den Umzugsaufwand.
- [im Text korrigiert] *fragwuerdig* (begruendung): Mit Vollbildrahmen, Bühne und Atlas wächst der Reibungsaufwand mit ST (Dynamic Audio, ENT-392; Generierung, Swipes und Persistenz bleiben bei ST). Die in F.3 genannten Grenzen haben aber jeweils einen Weg innerhalb von ST: Bedienflächen außerhalb von .mes_text (UX-112), Formatter-Hook oder Neudekoration nach CHAT_CHANGED, MovingUI nicht verwenden (D.3). Das Overlay (UX-113) umgeht sie. Ob ST-Grenzen „real stören“, zeigt erst ein Overlay-Prototyp. — *Grund:* Phase 1 F.3 führt die Punkte zusammen mit ihren ST-internen Umgehungen an, nicht als Grund für einen Client. „ST-Themes“ kommt in F.3 nicht vor. Die Begründung erklärt die Bedingung der Zurückstellung damit als erfüllt, ohne Beleg.
- [im Text korrigiert] *faktisch_falsch* (alte_einschraenkung): „allenfalls, wenn ST-Grenzen real stören“ — *Grund:* Das Zitat ist falsch wiedergegeben. register.json TECH-12.entscheidung.hinweis lautet „allenfalls, wenn ST-Grenzen real stören“.

<sub>Belege: ideenregister/register.json TECH-12; 08_ENDGOAL.md (Vorstellung, Möglicher Weg); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md D.1 Stufe 2/3, F.3, UX-113, UX-114; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §6; avereth-engine/index.js:102, :234, :240, :320, :1226</sub>

## TECH-13 – AGENTS.md für Content-Arbeit mit Coding-Agents

*Register:* nicht umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Craft-Recherche)) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Prozessdokument für Content-Arbeit ohne Bezug zur Oberfläche.

<sub>Belege: ideenregister/register.json TECH-13</sub>

## TECH-14 – Architektur- und Gerüstgrundsätze (bindender Zustand, Endzustände, Fakten vs. Behauptungen, Spielerwissen)

*Register:* umgesetzt · Entscheidung: beschlossen (Kanon; Kanon §2) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten

Je mehr Zustand Atlas, Bücher und Bühne zeigen, desto wichtiger wird die Trennung von Weltbestand, Spielerwissen und Behauptung. Die Projektion ist ein Fold-Cache und kein spoilerfreier Spielerwissensstand (FP-01). Jedes neue Ansichtsmodell braucht deshalb einen Wissensfilter.

**Im Prototyp:** P3/P5: Atlas und Personenbuch aus gefiltertem Export; verborgene Orte, Wege und NPC-Absichten im Rohzustand verändern, die Anzeige muss gleich bleiben.

**Architektur:** Heute filtert jedes Modell einzeln (z. B. `src/ui/model/people.js`, `dungeon_map.js`, Lesegrenze §5.2). Eine gemeinsame Spielerwissensschicht mit Geheimhaltungs-Mutationstest wäre die saubere Grundlage für alle Bücher.

<sub>Belege: ideenregister/register.json TECH-14; 02_DESIGN_KANON.md §2; avereth-engine/src/ui/projection.js:1–12; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-01; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md §2.2</sub>

## TECH-15 – Modellfreie Systemansichten und -aktionen (Panels, F2-Systemaktionen)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; F2 .273) · Rest: weitere sichere Fastpaths; reines Board-Lesen als Engine-Panel (Paket A), X-Skip als Versuch  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-62, UX-73, UX-74

Eine große Oberfläche ist der natürliche Ort für Systemaktionen ohne Wartezeit: Paperdoll (Ausrüsten/Ablegen), Am-Boden-Liste, Stepper (`#assign`) nur nach ausdrücklicher Nutzerentscheidung (ENT-40, Art „ersetzt“: Verteilfläche in .277 entfernt, Reaktivierung „nur nach ausdrücklicher Nutzerentscheidung“; ENT-72), Passive-Annahme (ENT-452). Der offene Rest „reines Board-Lesen als Engine-Panel“ passt zur Gildenbrett-Pinnwand. Gegnerprüfung und TAKE-Grenzen bleiben (Kanon §9, ENT-368).

**Neues Bedienkonzept:** Inventarbuch mit Paperdoll und Drag-and-drop als Systemaktion; Gildenbrett als lesbares Engine-Panel; Zugart an jeder Aktion sichtbar.

**Im Prototyp:** P4 Handels-, Gilden- und Inventar-Alltag: Ausrüsten, Aufnehmen und das Lesen eines heute schon gefüllten Bretts ohne Modellaufruf. Der erste Blick eines späteren Tages braucht im Zugpfad den Board-Generator (Modellaufruf) und bucht die Entnahmen anderer Abenteurer. Das Panel darf das weder auslösen noch vortäuschen., mit Gegnerprüfung in der Szene.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer) – F2 .273 · Rest: weitere sichere Fastpaths; reines Board-Lesen als Engine-Panel (Paket A), X-Skip als Versuch — *Grund:* Der Rest fehlt, obwohl die Begründung darauf aufbaut.
- [im Text korrigiert] *faktisch_falsch* (begruendung): Stepper (`#assign`) nur nach ausdrücklicher Nutzerentscheidung (ENT-40, Art „ersetzt“: Verteilfläche in .277 entfernt, Reaktivierung „nur nach ausdrücklicher Nutzerentscheidung“; ENT-72) — *Grund:* In register.json heißt es zu ENT-40 unter reaktivierung: „Erneute Einführung nur nach ausdrücklicher Nutzerentscheidung.“ ENT-72 legt fest: „Verteilfläche entfernen, freie Punkte und #assign bleiben“. Kanon §9 und src/ui/view/hub.js:214 bestätigen: „the separate distribution area is gone“. Die Bewertung zählt den Stepper als selbstverständliche Systemaktion und übergeht eine bestehende Nutzerentscheidung.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-62", "UX-73", "UX-74"] — *Grund:* UX-24 (Schnellleiste 1–8: Verbrauchsgüter und Skills, „außerhalb des Kampfes gedimmt“) ist vor allem eine Kampfleiste. Kampfaktionen und Verbrauch im Kampf sind keine modellfreien F2-Systemaktionen; Kanon §9 erlaubt nur „gewöhnliche Heilung und Nahrung außerhalb des Kampfes“. UX-62 steht unter dem ENT-40-Vorbehalt. Bei UX-73 deckt nur das Lesen den Rest ab, denn die Annahme bleibt laut Kanon §9 im Planner-/Enginepfad.
- [im Text korrigiert] *faktisch_falsch* (prototyp_situation): Ausrüsten, Aufnehmen und das Lesen eines heute schon gefüllten Bretts ohne Modellaufruf. Der erste Blick eines späteren Tages braucht im Zugpfad den Board-Generator (Modellaufruf) und bucht die Entnahmen anderer Abenteurer. Das Panel darf das weder auslösen noch vortäuschen. — *Grund:* In avereth-engine/src/v4/guild.js:1112–1124 (boardNeed) heißt es: Board-Generator nötig, „on the first look of a later day“. runtime.js:602 ruft generateBoard(llm, …) in prepareGenerationAsync auf, guild.js:2269 regelt die Entnahmen anderer beim ersten Blick. TECH-15.besitzstand nennt „Board-Generator nur bei Bedarf/Tagesboard“. Ohne diese Einschränkung entstünde ein verdeckter Modellaufruf oder eine UI-eigene Wahrheit.

<sub>Belege: ideenregister/register.json TECH-15 (rest), ENT-368, ENT-452; avereth-engine/src/v4/native_actions.js; 02_DESIGN_KANON.md §9</sub>

## TECH-16 – Architektur-Restarbeiten: Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Katalog-Skalierungstest, Invarianten-Prüfer

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer (Claude .261)) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Langzeitthema. Für die UI zählt: Bücher wie Chronik oder Personen dürfen bei 5.000 Nachrichten (ENT-258) keine Ganzchat-Scans je Öffnen auslösen, sondern lesen aus der Projektion (Masterplan §7: Cache für flüssige Bedienung).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (titel): Architektur-Restarbeiten: Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Katalog-Skalierungstest, Invarianten-Prüfer — *Grund:* Ein Wort ist verändert: Im Register steht „Katalog-Skalierungstest“ (register.json TECH-16.titel).

<sub>Belege: ideenregister/register.json TECH-16, ENT-258; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §7</sub>

## TECH-17 – Technik-Beobachtungsfälle: eng gehaltene Parser, Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner no_result

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer; nur bei Wiederholung) · Rest: automatische Objektlöschung aus Prosa; faire Sturz-/Todesregeln  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Mechanische Einzelfälle ohne Bezug zur Oberfläche.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (titel): Technik-Beobachtungsfälle: eng gehaltene Parser, Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner no_result — *Grund:* Der Titel ist umformuliert und gekürzt, nicht exakt übernommen (register.json TECH-17.titel).
- [im Text korrigiert] *ergaenzung* (status_register): Status: nicht umgesetzt · Entscheidung: zurückgestellt (Reviewer) – nur bei Wiederholung · Rest: automatische Objektlöschung aus Prosa; faire Sturz-/Todesregeln — *Grund:* Es fehlen das Feld durch (Reviewer) und der Rest.

<sub>Belege: ideenregister/register.json TECH-17</sub>

## TECH-18 – Lesart seltener Hashziehungen absichern

*Register:* umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Claude, Forschung G, 30.11.2026); Forschung G; keine Nutzerentscheidung, keine Implementierungsfreigabe) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Contentziehungen. Für deterministische kosmetische Zuordnungen (Porträt je NPC-ID, Motivwahl) gilt die Leitplanke sinngemäß: keine Änderung bestehender Ziehungen, eigene kosmetische Saat.

**Architektur:** Asset-Zuordnung darf nie den zählerbasierten Würfel (`Dice`, `state.rng.n`) benutzen. Für kosmetische Zuordnungen dient die zustandslose gemischte Lesart `mixedIndex(key, n)` aus rng.js mit eigenem Schlüsselpräfix; die UI tut das schon heute. Sie verschiebt keine Replays, darf aber keinen Schlüssel einer Contentziehung wiederverwenden.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: umgesetzt · Entscheidung: vorgeschlagen (Reviewer (Claude, Forschung G, 30.11.2026)) – Forschung G; keine Nutzerentscheidung, keine Implementierungsfreigabe · Rest: – — *Grund:* „.281 G-K4“ stammt aus besitzstand, nicht aus der Entscheidung. Der Hinweis „keine Nutzerentscheidung, keine Implementierungsfreigabe“ fehlt.
- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): Asset-Zuordnung darf nie den zählerbasierten Würfel (`Dice`, `state.rng.n`) benutzen. Für kosmetische Zuordnungen dient die zustandslose gemischte Lesart `mixedIndex(key, n)` aus rng.js mit eigenem Schlüsselpräfix; die UI tut das schon heute. Sie verschiebt keine Replays, darf aber keinen Schlüssel einer Contentziehung wiederverwenden. — *Grund:* Im Code .289 sind die mixed*-Funktionen zustandslos und hashbasiert (src/rng.js:30–39). Nur Dice zählt einen Zähler hoch, der über Events in den Zustand gelangt (rng.js:66ff.). Die UI nutzt mixedIndex bereits für Hintergründe und Musik (src/ui/model/background.js:151, audio_select.js:59). Die Regel wäre also gegen den bestehenden Code formuliert und falsch begründet.
- [im Text korrigiert] *fragwuerdig* (kategorie): unveraendert_relevant — *Grund:* Die gemischte Lesart aus dem Besitzstand von TECH-18 (G-K4) dient der UI heute schon als kosmetische Zuordnung (background.js, audio_select.js). Für Porträts und Sprites (UX-51) ist sie das gegebene Werkzeug. Der UI-Bezug ist gering, aber direkt.

<sub>Belege: ideenregister/register.json TECH-18 (leitplanke); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-51</sub>

## TECH-19 – Historischen Domain-Regeltext core.19 im Regelabruf kennzeichnen

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O14 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: rules_text core.19 (Core v1.21 #19) liegt im BM25-Index für #system-Fragen (context.js ruleParagraphs) und beschreibt nicht geltende Domainzahlen.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Betrifft nur den Regelabruf für #system.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (titel): Historischen Domain-Regeltext core.19 im Regelabruf kennzeichnen — *Grund:* Ein Titelteil fehlt (register.json TECH-19.titel).
- [im Text korrigiert] *faktisch_falsch* (status_register): Status: nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026)) – J-O14 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe. · Rest: rules_text core.19 (Core v1.21 #19) liegt im BM25-Index für #system-Fragen (context.js ruleParagraphs) und beschreibt nicht geltende Domainzahlen. — *Grund:* Das Feld durch (Nutzer) fehlt. „spätere Wartung“ stammt aus bedingung, nicht aus dem Hinweis. Der Rest fehlt.

<sub>Belege: ideenregister/register.json TECH-19</sub>

## TECH-20 – F1 – gemeinsamer inkrementeller Revisionsdienst

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: Ein inkrementeller Fingerabdruck je Nachricht, gemeinsamer Dienst für die vier Ganzchat-Pfade, kanonische Berechnung möglichst einmal. Unveränderten Präfix und Änderungen an beliebigen alten …  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Der Revisionsstempel (actionPrefix) wird in .289 einmal je Zustand berechnet und gecacht. Hover, Entwürfe und Bühnenanimationen erhöhen seine Zahl nicht. Kosten je UI-Lesezugriff entstehen durch den Stempelvergleich aller Nachrichten in projection.current (O(n) je Lesen). Teuer bleiben die autoritativen Ganzchat-Pfade, die F1 betrifft. Eine reaktivere UI soll die Projektion lesen und keine eigenen Stempel berechnen. ENT-337 erlaubt Cache für UI-Abfragen; autoritative Buchung bleibt an den Aktualitätsnachweis gebunden.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: Ein inkrementeller Fingerabdruck je Nachricht, gemeinsamer Dienst für die vier Ganzchat-Pfade, kanonische Berechnung möglichst einmal. Unveränderten Präfix und Änderungen an beliebigen alten Nachrichten, Swipes und Records sicher erkennen. — *Grund:* Das Feld durch (Nutzer) fehlt. „F-P11 auf .284“ stammt aus besitzstand und ersetzt den Hinweis. Der Rest fehlt.
- [im Text korrigiert] *faktisch_falsch* (begruendung): Der Revisionsstempel (actionPrefix) wird in .289 einmal je Zustand berechnet und gecacht. Hover, Entwürfe und Bühnenanimationen erhöhen seine Zahl nicht. Kosten je UI-Lesezugriff entstehen durch den Stempelvergleich aller Nachrichten in projection.current (O(n) je Lesen). Teuer bleiben die autoritativen Ganzchat-Pfade, die F1 betrifft. Eine reaktivere UI soll die Projektion lesen und keine eigenen Stempel berechnen. — *Grund:* Belegt in avereth-engine/src/ui/projection.js:116–121 („computed once per state“), action_composer.js:26–27 und index.js:1200 (revision: () => projection.revision(...)), projection.js:42–47 (firstChange über alle Nachrichten). Die zitierte Masterplan-Folgerung 2 beschreibt den alten Zustand vor E2.

<sub>Belege: ideenregister/register.json TECH-20 (beobachtung), ENT-337; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §7 Folgerung 2</sub>

## TECH-21 – F2 – verifizierte Persistenz und rekonstruierbare historische Anzeigen

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: F12-2: weniger Klone und Signaturen je Speicherung sowie effizienter Integritätsnachweis bei unverändertem Schutz. K1-Wiederaufnahme, K2-Einzeleffekt und eine etwaige Diagnosekürzung sind gesondert …  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-15, UX-112

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Gespeichertes HUD-Markup in den Records (`panel`, `hud`) gibt es nur, weil die Anzeige in der Nachricht steht. Fable U1 (rund 96 kB Altpanel in User21) ist seit .280 behoben: Das Altpanel wird nicht mehr gespeichert. Seit .284 werden ältere Anzeigen kompakt gespeichert und rekonstruiert (F12-1). Eine neue Oberfläche könnte höchstens die 20 vollständig gespeicherten jüngsten Anzeigen einsparen. Das Chronik-Buch kann die vorhandene Rekonstruktion nutzen. Leitplanke: keine Events, Prosa, Swipes oder Belege verlieren. Die Chronik muss den Wissensstand des damaligen Zuges zeigen (FP-01).

**Im Prototyp:** P5/P6: Chronik über eine lange Kampagne, Kapitel aufklappen, Swipe und Edit eines alten Zuges; die Anzeige folgt der aktiven Revision.

**Alte Einschränkung:** Restyle nur über vorhandene Klassen mit `custom-`-Präfix; Records werden nicht umgeschrieben, neues Markup nur additiv (Masterplan §6.3).

**Architektur:** Ein Fold-Präfix liefert den damaligen Weltzustand einschließlich verborgener Wahrheit, also nicht automatisch den Spielerwissensstand. Erst der Spielerwissensfilter, angewandt auf den Präfixzustand, ergibt das damalige Spielerwissen (FP-01). Die Projektion in .289 bietet `before(chat, index)` (faltet ab dem nächsten Stützpunkt, ohne Cache) und `turns(chat, pairs, build)` (cacht nur fertige Änderungsmodelle der gerade angefragten Züge). Sie hält nur zwei Stützpunkte (Kopf, vor dem letzten Spielerzug). Eine Chronik über eine lange Kampagne faltet daher weitgehend von vorn und braucht eigene Stützpunkte oder Modelle.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: F12-2: weniger Klone und Signaturen je Speicherung sowie effizienter Integritätsnachweis bei unverändertem Schutz. K1-Wiederaufnahme, K2-Einzeleffekt und eine etwaige Diagnosekürzung sind gesondert zu beurteilen. — *Grund:* Das Feld durch (Nutzer) fehlt. Ein Zitat aus besitzstand ersetzt den Hinweis. Der Rest, also der eigentliche offene Teil, fehlt.
- [im Text korrigiert] *faktisch_falsch* (kategorie): unveraendert_relevant — *Grund:* Die kompakte Speicherung mit Rekonstruktion älterer Anzeigen ist seit .284 umgesetzt (besitzstand F12-1; avereth-engine/docs/BUILD_284_SPEICHERFORM.md: letzte 20 Antworten vollständig, ältere rekonstruierbar, −62,8 % Bytes). Offen ist nur F12-2 (Klone, Signaturen, Integritätsnachweis je Speicherung), reine Persistenzarbeit ohne UI-Vereinfachung. Das Chronik-Buch nutzt die vorhandene Rekonstruktion; das rechtfertigt allenfalls die Nebenkategorie gewinnt_bedeutung.
- [im Text korrigiert] *faktisch_falsch* (begruendung): Fable U1 (rund 96 kB Altpanel in User21) ist seit .280 behoben: Das Altpanel wird nicht mehr gespeichert. Seit .284 werden ältere Anzeigen kompakt gespeichert und rekonstruiert (F12-1). Eine neue Oberfläche könnte höchstens die 20 vollständig gespeicherten jüngsten Anzeigen einsparen. Das Chronik-Buch kann die vorhandene Rekonstruktion nutzen. — *Grund:* In register.json TECH-21.beobachtung steht: „.280 (502b4c76): Fable U1 umgesetzt (Altpanel nicht mehr gespeichert)“. besitzstand meldet F12-1 auf .284. Die Begründung führt einen erledigten Befund als aktuellen Grund an.
- [im Text korrigiert] *faktisch_falsch* (architektur_hinweis): Ein Fold-Präfix liefert den damaligen Weltzustand einschließlich verborgener Wahrheit, also nicht automatisch den Spielerwissensstand. Erst der Spielerwissensfilter, angewandt auf den Präfixzustand, ergibt das damalige Spielerwissen (FP-01). Die Projektion in .289 bietet `before(chat, index)` (faltet ab dem nächsten Stützpunkt, ohne Cache) und `turns(chat, pairs, build)` (cacht nur fertige Änderungsmodelle der gerade angefragten Züge). Sie hält nur zwei Stützpunkte (Kopf, vor dem letzten Spielerzug). Eine Chronik über eine lange Kampagne faltet daher weitgehend von vorn und braucht eigene Stützpunkte oder Modelle. — *Grund:* Eine Funktion `turn(chat, i)` gibt es nicht (src/ui/projection.js:174 exportiert current, before, revision, turns, invalidate, verify, stats). Laut :79–80 bleiben nur zwei Checkpoints, laut :162–163 werden nur die angefragten Züge gemerkt. Der Satz „automatisch den damaligen Wissensstand“ widerspricht FP-01 und dem Projektionskopf (projection.js:1–3: Cache von foldChat). Er würde verborgenes Wissen in die Chronik tragen.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-15", "UX-112"] — *Grund:* UX-64 (Laufbahn aus feats) und UX-123 (Rückblick aus Erinnerungen) lesen den aktuellen Zustand und brauchen keine historische Rekonstruktion; Phase 1 F.1 ordnet beide UI-I2 zu. Zur rekonstruierbaren, swipe-folgenden Anzeige passen UX-15 (Kapitel, ältere Züge einklappen) und UX-112 (Bedienflächen außerhalb .mes_text, Zustand aus message.extra folgt Swipes).

<sub>Belege: ideenregister/register.json TECH-21 (besitzstand, beobachtung Fable U1, leitplanke), ENT-259, ENT-265, ENT-320; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.1, §6.3 (Gespeichertes Altmarkup); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-01</sub>

## TECH-22 – F3 – kontrollierte Extractor-Ausgabekürzung

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: Räumungs-quest.ready gezielt vermeiden; Zählverträge mit alternative und erzählte Ziele schützen. Nullfelder und situative Vokabulare separat prüfen; keine pauschale Streichung historisch …  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Extractor-Format ohne Oberflächenbezug.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: Räumungs-quest.ready gezielt vermeiden; Zählverträge mit alternative und erzählte Ziele schützen. Nullfelder und situative Vokabulare separat prüfen; keine pauschale Streichung historisch abgelehnter Deltas. — *Grund:* Es fehlen das Feld durch (Nutzer), der Hinweis und der Rest.

<sub>Belege: ideenregister/register.json TECH-22</sub>

## TECH-23 – F4 – gestaffelte universelle Invarianten- und Langzeitprüfung

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: Stufe 3 (Langzeit- und Auditwerkzeuge, Generator als modellbasierter Test) und Tatschlüssel; offene Prüfbefunde OPEN_M6 (Kampfschnappschuss gegen Bogen) und M6 allgemein (35 von 861 Löschpunkten …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Mehr Klickwege bedeuten mehr Pfadvarianten derselben Buchung; Gleichheitsproben je Auswahltyp (Masterplan §9) und Invarianten sichern sie ab. `#audit` könnte in einer Entwickleransicht erscheinen (UI-23 Turn-Inspector).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: Stufe 3 (Langzeit- und Auditwerkzeuge, Generator als modellbasierter Test) und Tatschlüssel; offene Prüfbefunde OPEN_M6 (Kampfschnappschuss gegen Bogen) und M6 allgemein (35 von 861 Löschpunkten ganz, aber ungültig); Band gleich Linie (S6) nicht untersucht. — *Grund:* Das Feld durch (Nutzer) fehlt. „.281 F4a“ stammt aus besitzstand und ersetzt den Hinweis. Der Rest fehlt.

<sub>Belege: ideenregister/register.json TECH-23 (besitzstand #audit), UI-23; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §9</sub>

## TECH-24 – F5 – situationsbezogenes Kontext- und Katalogbudget

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: Host- und Gesamtpromptmessung je Rolle mit World Info, Ausgabe- und Reasoningreserve sowie ein echter 5.000er-Lauf; Providergrenze verifizieren (ENT-343); Entscheidungsbedarf Regelkontingent gegen …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Prompt-Kontext. Die Leitplanke „keine Wissenslecks, Perspektivfilter vor Auswahl“ gilt sinngemäß auch für UI-Ansichtsmodelle.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: Host- und Gesamtpromptmessung je Rolle mit World Info, Ausgabe- und Reasoningreserve sowie ein echter 5.000er-Lauf; Providergrenze verifizieren (ENT-343); Entscheidungsbedarf Regelkontingent gegen GEAR MARKET, C-F2-B als Diagnose oder Kappe, PRESENT-Startwert, kompakter Extractor-Markt. — *Grund:* Das Feld durch (Nutzer) fehlt. Ein Zitat aus besitzstand ersetzt den Hinweis. Der Rest fehlt.

<sub>Belege: ideenregister/register.json TECH-24 (leitplanke), ENT-333</sub>

## TECH-25 – F6 – inkrementeller autoritativer Fold

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026); Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · Rest: Autoritativen Pfad aus geprüften, abgeleiteten Stützpunkten fortsetzen; bei Zweifel vollständiger Fold. Keine persistente zweite Wahrheit.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Die UI hat ihren fortsetzbaren Fold bereits in der Projektion (GPR4). F6 betrifft nur den autoritativen Pfad und darf von der Oberfläche nicht abhängen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung F, 30.11.2026)) – Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen. · Rest: Autoritativen Pfad aus geprüften, abgeleiteten Stützpunkten fortsetzen; bei Zweifel vollständiger Fold. Keine persistente zweite Wahrheit. — *Grund:* Das Feld durch (Nutzer) fehlt. „nach F1/F12“ ist aus bedingung und beobachtung abgeleitet und ersetzt den Hinweis. Der Rest fehlt.

<sub>Belege: ideenregister/register.json TECH-25; avereth-engine/src/ui/projection.js:1–12; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3a GPR4</sub>

## TECH-26 – Erzähler: durchgesickertes Modelldenken bei Abbruch an der Längengrenze

*Register:* teilweise · Entscheidung: vorgeschlagen (Reviewer (Claude, Nutzertest 11.12.2026); Produktfehler für eine nächste Runde, ohne neue Grundregel behebbar; kein Implementierungsauftrag. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme (GPT-Diffreview) und natürliche Prüfung stehen …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Liegt im Host- und Narratorpfad. In einer Buch- oder Chronikdarstellung stören Denkreste stärker; die Abhilfe gehört aber nicht in die Oberfläche.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): Status: teilweise · Entscheidung: vorgeschlagen (Reviewer (Claude, Nutzertest 11.12.2026)) – Produktfehler für eine nächste Runde, ohne neue Grundregel behebbar; kein Implementierungsauftrag. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme. · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme (GPT-Diffreview) und natürliche Prüfung stehen aus. Vorheriger Rest: Schutz läge im Host-Streaming; nur live prüfbar. — *Grund:* Hinweis und Rest sind stark verkürzt. Der Rest „Schutz läge im Host-Streaming“ ist UI-relevant.
- *ergaenzung* (begruendung): Die Bereinigung gehört in den Host-Pfad. Sie läuft erst nach der Antwort (stripReasoning in src/v4/runtime.js:1272, in .289 vorhanden). Ein Overlay oder Client, der den Stream live zeigt (UX-92, „Text schreibt sich mit Cursor“), wird selbst zur Streaming-Anzeige und muss denselben Filter auf die Anzeige anwenden. Sonst erscheinen Denkreste bis zum Abschluss. — *Grund:* Im Register heißt es unter rest „Schutz läge im Host-Streaming; nur live prüfbar“. In .289 wird erst nachträglich bereinigt (runtime.js:1266–1276). Mit Stufe 2 oder 3 liegt die Streaming-Darstellung in der neuen Oberfläche; die Aussage ist dafür zu absolut.

<sub>Belege: ideenregister/register.json TECH-26</sub>

## PROZ-01 – Natürliche Langzeittests und Spielgefühl-Metriken

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; Arbeitsweise; Metriken nicht als Werkzeug) · Rest: „unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je Handlung; objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Ob eine neue Oberfläche taugt, zeigt nur der persönliche Spieltest: Spaß, Immersion, Übersicht, Klickaufwand, Zeit bis zur nächsten Aktion (GPT-Review §7). Leitplanke: LLM-Bewerter sind kein Abnahmekriterium, Messwerte und Nutzerurteil werden getrennt.

**Im Prototyp:** Vergleichstest P1–P6 mit denselben Daten und Aufgaben und fünf Fragen je Prototyp (Phase 1 E.4).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Status: teilweise · Entscheidung: beschlossen (Nutzer) – Arbeitsweise; Metriken nicht als Werkzeug · Rest: „unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je Handlung; objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug — *Grund:* Die Kürzung lässt die Nutzereinschränkung „Metriken nicht als Werkzeug“ weg, ebenso den Rest. Diese Einschränkung ist für die UI-Abnahme und für PROZ-04 entscheidend.

<sub>Belege: ideenregister/register.json PROZ-01 (leitplanke); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §7; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md E.4</sub>

## PROZ-02 – QS-Praxis (Golden-/Replaytests, Regressionen, Livetests)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; seit 30.11. ohne Pflicht zu historischen Kampagnen (ENT-54); seit 02.12. Abnahmestrategie mit Testprofilen, rollierender Replay-Referenz und Standardkampagne (ENT-394–398)) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig

Isolierte ST-Smokes, campaign_current, die HUD-Matrix und der HUD-fähige Runner (ENT-396, ENT-426) bedienen die heutige ST-Oberfläche mit ihren Selektoren. Ein Overlay oder Client bricht diese Bindung. Die Prüfarten müssen bleiben, ihre Form muss umziehen. Offene Ist-Smokes (people275, line279) sind vor Gebrauch als Vergleich zu klären (FP-08).

**Im Prototyp:** Runner spielt campaign_current über den Prototyp-Rahmen; Screenshot-Szenen je Bühnenmodus.

**Alte Einschränkung:** Smokes und Runner hängen an ST-DOM-Ankern (`#send_form`, `.mes_text`, Hub-IDs; Masterplan §6.4: IDs bleiben wegen der Smoke-Selektoren).

**Architektur:** Modelltests (Ebene M) gegen archivierte Zustände bleiben unverändert nutzbar; die Ebenen H und S müssen neu verankert werden.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): Status: umgesetzt · Entscheidung: beschlossen (Nutzer) – seit 30.11. ohne Pflicht zu historischen Kampagnen (ENT-54); seit 02.12. Abnahmestrategie mit Testprofilen, rollierender Replay-Referenz und Standardkampagne (ENT-394–398) · Rest: – — *Grund:* Der Hinweisteil zu ENT-54 (keine Pflicht zu historischen Kampagnen) fehlt. Er begrenzt, welche Altsmokes beim Formumzug erhalten bleiben müssen.

<sub>Belege: ideenregister/register.json PROZ-02, ENT-394, ENT-396, ENT-426; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-08</sub>

## PROZ-03 – R3a: echte Narrationsprobe mit Modell

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; gesonderte Kostenfreigabe) · Rest: echte Modellprobe der Haltzeilen  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Bezahlte Narratorprobe der Haltzeilen ohne Oberflächenbezug.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): Status: nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer) – gesonderte Kostenfreigabe · Rest: echte Modellprobe der Haltzeilen — *Grund:* Der Rest fehlt.

<sub>Belege: ideenregister/register.json PROZ-03</sub>

## PROZ-04 – Weitere Prüfarten: kreative Freiheit, abgelehnte Deltas, Latenz/Promptwachstum je Release

*Register:* teilweise · Entscheidung: vorgeschlagen (Katalog (141er)) · Rest: feste Release-Latenzprüfung, Kennzahl unsichtbare Wände  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

„Sichtbare Handlungsmöglichkeit“ ist laut GPT §7 ein qualitatives Bewertungskriterium im persönlichen Test. Die Kennzahl „unsichtbare Wände je 100 Eingaben“ hat der Nutzer in PROZ-01 ausdrücklich nicht als Werkzeug beschlossen. Sie taugt nicht als Erfolgsmaßstab, sondern höchstens als qualitative Beobachtung. Eine Release-Latenzprüfung bliebe auch mit neuer UI nötig.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (status_register): Status: teilweise · Entscheidung: vorgeschlagen (Katalog (141er)) · Rest: feste Release-Latenzprüfung, Kennzahl unsichtbare Wände — *Grund:* Der Rest fehlt, obwohl die Begründung ihn zitiert.
- [im Text korrigiert] *faktisch_falsch* (begruendung): „Sichtbare Handlungsmöglichkeit“ ist laut GPT §7 ein qualitatives Bewertungskriterium im persönlichen Test. Die Kennzahl „unsichtbare Wände je 100 Eingaben“ hat der Nutzer in PROZ-01 ausdrücklich nicht als Werkzeug beschlossen. Sie taugt nicht als Erfolgsmaßstab, sondern höchstens als qualitative Beobachtung. — *Grund:* PROZ-01 (beschlossen, Nutzer) setzt entscheidung.hinweis „Metriken nicht als Werkzeug“ und rest „objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug“. PROZ-04 ist nur „vorgeschlagen (Katalog)“, die Bewertung hebt eine Nutzerentscheidung aus. Auch GPT §7 verlangt Messwerte und Urteil getrennt und keine große statistische Testserie.

<sub>Belege: ideenregister/register.json PROZ-04 (rest); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §7</sub>

## MP-D1 – Ausschließlich Layout A; Layout B entfällt (kein Seitenpanel, keine Breitenumschaltung) (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D1, Umsetzung §6.4; Kanon §9 (UMGESETZT-Absatz); ENT-25 · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

D1 entstand für die ST-Chatspalte: A hält alles Handlungsrelevante direkt an der Eingabe, B (Seitenpanel erst ab 1240 px) doppelte Information (UI-01-Bericht §4). Ein Abenteurer-Rahmen mit dynamischer Hauptbühne ist mehr als Layout B: Er ersetzt die Nachrichten-HUDs, statt sie zu doppeln. Seit ENT-72 (.277) ist nur das alte Charakterpanel samt Partyzeile standardmäßig ausgeblendet; seit .280 wird es ohne Einstellung nicht mehr erzeugt. Weltpanel, Kampfpanels und Systemzeilen stehen weiter in den Antworten (Kanon §9). Der Doppelungseinwand gegen B ist schwächer, aber nicht erledigt. Die übrigen Gründe für A aus UI-01 §4 bleiben Prüfpunkte für P1: A funktioniert auf jeder Breite, B erst ab 1240 px, und A verdrängt die Narration nicht dauerhaft. Erhalten bleiben die Prinzipien hinter D1: Erzählung im Mittelpunkt, Eingabe nie verdeckt, ein Ort je Information. D1 gilt bis zur Nutzerentscheidung. Eine Änderung empfiehlt sich erst nach dem Prototypvergleich P1 (Rahmen gegen A+, OE-1). Nicht verwechseln mit den jüngeren Mechanik-Entscheidungen D1–D7 (GPT-Review §2).

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Vollbild-Spielrahmen (Overlay über ST mit Brückenmodul): Rahmen – Bühne – Bücher. Layout A+ wird zum kompakten Rückfallmodus für schmale Fenster, nicht zur Zwischenstufe (kein Doppelumbau A+ → B, GPT-Review §2).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Seit ENT-72 (.277) ist nur das alte Charakterpanel samt Partyzeile standardmäßig ausgeblendet; seit .280 wird es ohne Einstellung nicht mehr erzeugt. Weltpanel, Kampfpanels und Systemzeilen stehen weiter in den Antworten (Kanon §9). Der Doppelungseinwand gegen B ist schwächer, aber nicht erledigt. Die übrigen Gründe für A aus UI-01 §4 bleiben Prüfpunkte für P1: A funktioniert auf jeder Breite, B erst ab 1240 px, und A verdrängt die Narration nicht dauerhaft. — *Grund:* Kanon §9 („Seit .277“): „Nichts Gespeichertes ändert sich; Weltpanel, Kampfpanels und Systemzeilen bleiben.“ Die Aussage „Nachrichten-HUDs werden nicht mehr erzeugt“ ist zu weit gefasst. UI-01 §4 nennt neben der Doppelung weitere Gründe.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3 D1, §6.4; recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md §4 (Vergleich A/B); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md §2.1, D.1, E.3 OE-1, UX-113; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §1, §2; register ENT-25, ENT-72; avereth-engine/src/ui/view/hub.js:1</sub>

## MP-D2 – Ein Bronze-/Gold-Designsystem auf warmem dunklem Grund (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D2, §6.3 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Tokens und Bausteine hängen an `.av-ui` und `style.css`, nicht an der Lage im Composer (Masterplan §6.3, „überstehen den Umzug in den Hub ohne Änderung“). Sie lassen sich also in Rahmen, Bühne und Bücher übertragen. Die Farbidentität bleibt. Kräftigere, weniger braun-goldene Varianten erlaubt das GPT-Review nur als nicht bindende Studie (§6); helles Pergament im Buchinneren ist ein offener Grenzfall (OE-6). Eine Änderung nur, wenn Prototypen das nahelegen.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Ergänzend Buch-Innenflächen (Pergament) und Bühnenfarben als Token-Erweiterung, Grundsystem unverändert.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.3; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md §2.1 (D2), E.3 OE-6; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §6</sub>

## MP-D3 – Sofortaktion, Entwurf oder Bestätigung nach Art der Handlung; keine pauschalen Bestätigungen (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D3, §5.3; Kanon §1 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Regel gewinnt Bedeutung. Atlas-Knoten, Figuren auf der Bühne, Paperdoll und Handelsfenster schaffen viele neue Klickziele, und jedes braucht eine sichtbare Sendeart. Atlasklick ist Reiseentwurf (§6.8), Ausrüsten eine Systemaktion (F2), Geben und Zahlen brauchen eine Bestätigung (§5.3, M9). Doppelklick-Autoreise ist kritisch zu prüfen (FP-02). Kanon §1 verbietet zusätzliche Pflichtbestätigungen.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.3, §5.7 M9, §6.8; 02_DESIGN_KANON.md §1; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-02; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md §2.2 Regel 4</sub>

## MP-D4 – #go für alle zulässigen bekannten Ziel-IDs; gemeinsame Zielvalidierung mit der typisierten Auswahl (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D4, §6.2; GPR3 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Ein Atlas mit Zoomstufen braucht genau diese eine Zielquelle (`src/v4/travel_options.js`, auch vom Laufzeitpfad genutzt). Er darf keinen eigenen Reiseweg haben (§6.8: Karte erzeugt denselben Entwurf). Nach GPR3 ist die sichtbare Zielmenge eine Darstellungsgrenze, keine mechanische. Ortswissen nur nach ENT-69/ENT-297.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3a GPR3, §5.2, §6.8; register ENT-69, ENT-297</sub>

## MP-D5 – Zugkarte nur bei Änderungen oder wichtigen Hinweisen (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D5, §6.5 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Das Prinzip bleibt: nur Wirkungen, nie künftige Chancen, keine Karte ohne Inhalt, nur die aktive Revision (§6.5). Die Form wechselt zum Mechanik-Puls oder zur Ergebniszeile (UX-12/UX-13) in der Bühne. „Ergebnis steht fest“ gilt nur für den bereits gebuchten Teil (FP-03).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.5; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-12, UX-13; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-03</sub>

## MP-D6 – Automatische Hintergründe mit manuellem Vorrang (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D6, §6.7; UI-19; Fachplan IMM · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Im neuen Konzept wird der Hintergrund zur Bühne. Kandidatenkette, Tageszeit, manueller Vorrang und reine Kosmetik bleiben (UI-19 Leitplanke). Ambient-Ton stand in §6.7 noch unter „nicht enthalten“ und ist durch IMM (UI-I7) inzwischen umgesetzt. Bildgenerierung bleibt ausgeschlossen (ENT-17). ST-gebunden ist nur die technische Form: Ebene über `#bg1`, ST-Hintergrundordner, `custom_background`-Sperre.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.7; register UI-19 (leitplanke), UI-I7, ENT-385, ENT-399; avereth-engine/src/ui/view/background_layer.js:1, :33</sub>

## MP-D7 – Erstes Produktpaket: UI-1, nötige Designbausteine, User20 R1 (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D7 · *Bewertung:* **würde mit neuer UI gegenstandslos – bis zur Nutzerentscheidung verbindlich**

Die Reihenfolgeentscheidung ist mit E1 (.271) erledigt. Für eine neue Oberfläche hat sie keine Wirkung mehr.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md Stand 30.11.2026, §8.1</sub>

## MP-D8 – User20 R3 im selben Produktbuild wie UI-1 (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D8 · *Bewertung:* **außerhalb der UI**

Betrifft die Mechanik und den Narrator (Haltzeilen, Zeit bis zum Halt) und ist erledigt.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3 D8, §6.2</sub>

## MP-D9 – Nach Ausweichen vor einer Falle geht die autorisierte Reise weiter (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D9; Kanon · *Bewertung:* **außerhalb der UI**

Eine reine Reise- und Fallenregel ohne Bezug zur Oberfläche.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3 D9, §5.7 M1</sub>

## MP-D10 – Kombinierte Dungeon-Rückreisen; Wegprüfung maßgeblich; UI verrät keine verborgenen Gefahren (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D10 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der kombinierte Rückweg gehört künftig auch in Atlas und Dungeonkarte. Der Geheimhaltungsteil gewinnt Bedeutung, weil eine grafische Karte oder Bühne leichter Lage, Länge oder Gefahren andeutet (§6.8 Schutz, §9 Geheimhaltungstest).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3 D10, §6.8, §9</sub>

## MP-D11 – Ein Stealth-Schalter (lokal „Leise gehen“, über Land „Leise ankommen“) (historische Entscheidung)

*Quelle:* UI-Masterplan §3 D11 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Bedeutung (`scope` action/destination, vom Host gesetzt) bleibt. Der Schalter wandert in die Modusleiste bzw. den Reiseplan des Atlas.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3 D11, §5.7 M6</sub>

## MP-F1 – PULSE auf kombiniertem Dungeon-Rückweg: bestehende Regel bleibt (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F1; Entscheidungsvorlage F1 · *Bewertung:* **außerhalb der UI**

Eine PULSE- und Balance-Regel; die Oberfläche macht den Weg nur bequemer erreichbar.

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F1</sub>

## MP-F2 – Sichere reine Verwaltungsaktionen ohne Narration, Planner, Extraktion (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F2; Kanon §9 [VERBINDLICH ab .273] · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Regel gewinnt Bedeutung. Inventarbuch, Paperdoll und Bodenliste werden die natürliche Fläche für Systemaktionen ohne Wartezeit. Gegnerprüfung (.276), strengere TAKE-Grenzen (ENT-368) und erzählte Übergaben bleiben unverändert. Das UI ändert nur den Auslöser.

<sub>Belege: 02_DESIGN_KANON.md §9; recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F2; register TECH-15, ENT-368</sub>

## MP-F3 – Kampfbedienung bleibt in der letzten aktiven Kampfnachricht; keine zweite Kampfsteuerung (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F3, §6.4; Entscheidungsvorlage F3 · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Gewählt wurde a), weil die Kampfnachricht die am besten getestete Fläche war und b) mittel bis groß kostet. b) sollte erst erwogen werden, wenn ein Spieltest zeigt, dass die Kampfbedienung im Chat stört (Vorlage F3). Eine Kampfbühne mit 2D-Figuren als Hauptbühne ist eine weitergedachte Variante b): eine einzige Aktionsfläche an fester Stelle. Der Kern von F3 bleibt: keine zweite Kampfsteuerung und keine zwei Wahrheitsorte (hub.js:5, Phase 1 D.3). Er ist erfüllt, wenn die Kampfnachricht dann reine Anzeige wird. Gemeinsam mit ENT-310 und ENT-275 zu entscheiden; ENT-307 und ENT-317 begrenzen die Darstellung auf relative Bänder (FP-04).

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Kampfbühne in der Hauptfläche als einzige Kampfsteuerung: Ziel per Klick auf Figur, Skillleiste, Annäherung nach ENT-421, Taktik im selben Entwurf nach ENT-275/306. Die Kampfnachricht wird reines Protokoll. Zuvor Prototyp P2.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (belege): … zusätzlich register UI-24 (F3 b „Kampf als Vorrang-Panel“, zurückgestellt: „erst nach M2-Test bzw. bei Bedarf“), ENT-455 (P03 zurückgestellt, ENT-307 bleibt), ENT-306 (taktische Führung mit eigener Kampfhandlung; HUD-Pfad gesondert zu beauftragen) — *Grund:* UI-24 ist der Registerort der Variante b, die die Analyse als Grundlage der Kampfbühne nennt. ENT-455 und ENT-306 begrenzen bzw. formen die Kampfbühne unmittelbar.

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F3; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.4; avereth-engine/src/ui/view/hub.js:5, :72; src/ui/model/panes.js:115; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md §2.1, D.3, E.3 OE-2, UX-30; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §2 (Vision C), §1</sub>

## MP-F4 – Charakter-, Welt- und Party-HUDs vorerst erhalten, eingeklappt, ältere gedämpft (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F4 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

F4 ist schon weitgehend abgelöst. ENT-72 (.277) blendet das alte Charakter- und Party-HUD standardmäßig aus, seit .280 wird es ohne Einstellung nicht mehr erzeugt (Kanon §9). In einem Rahmen zeigt die Statusfläche den aktuellen Stand; historische Anzeigen lassen sich bei Bedarf rekonstruieren (ENT-259). Offen bleibt nur das Weltpanel in den Antworten. Dessen einzigartige Inhalte müssen im Rahmen oder Atlas zugänglich sein, bevor es entfällt (ENT-72).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (bewertung): beibehalten_im_neuen_rahmen (Rest: Weltpanel in den Antworten) — *Grund:* Die Begründung räumt selbst ein, dass das Weltpanel offen bleibt. Kanon §9: „Weltpanel, Kampfpanels und Systemzeilen bleiben“. ENT-72 verlangt vor dem Ausblenden einen Feldvergleich. Vorlage F4 nennt Weltzeilen ohne eigenes Panel (Gefahr, Population, Wetter, Hinweise, Spuren, Journal). Bis der Rahmen diese Felder zeigt, regelt F4 den Rest weiter.

<sub>Belege: 02_DESIGN_KANON.md §9 (Seit .277/.280); register ENT-72, ENT-259; recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F4</sub>

## MP-F5 – Neue typisierte erzählerische Aktionen standardmäßig `hud_roleplay` ohne Planner (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F5 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Regel spart unabhängig vom Layout den Planner-Aufruf. Mehr Klickaktionen erhöhen ihren Nutzen. Den gemischten Modus und die Widerspruchsmeldung regelt ENT-433.

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F5; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §7; register ENT-433</sub>

## MP-F6 – Zugkarte: Klartext und wichtige Zahlen sichtbar, Würfe und Technik aufklappbar (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F6 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Grundsatz gilt auch für Mechanik-Puls, Treffer-Juice (schwebende Zahlen sind tatsächliche Werte) und Kampfprotokoll (UX-33). Nur die Form ändert sich. Optional ein Dichteprofil, das Würfe direkt zeigt (UX-100, UI-I6).

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F6; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-12, UX-33, UX-34, UX-100</sub>

## MP-F7 – Hintergründe: manueller Vorrang, Tageszeit, Ortsfunktionen aus Gewerbezuordnung, kampagnenspezifische Zuordnung (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F7 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Kette bleibt die Grundlage der Bühnenbilder und ist durch IMM schon erweitert (ENT-385/386/389/390/399). Ein Engine-Tag nur für Kosmetik (F7 c) bleibt verworfen (ENT-25).

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F7; register ENT-25, ENT-385, ENT-399</sub>

## MP-F8 – Dungeonkarte schematisch, nur bekannte Abschnitte, keine erfundene Geometrie (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F8, §6.8 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Das Prinzip gilt auch für den Atlas mit Zoomstufen: Hierarchie über Elternorte (ENT-296), Kanten nur mit Quelle (ENT-297), kein Ortsbaum als Straßenkante (FP-02). Eine räumliche Karte (F8 b, ENT-25) bleibt verworfen, solange die Engine keine Geometrie führt. Eine gemalte Kartenillustration ist nur als klar nicht maßstabsgetreue Darstellung zulässig (GPT §6, Phase 1 D.3). Über einen großen Atlas bzw. Namensindex wird erst nach der Architekturabnahme gesondert entschieden (ENT-416). Laut Endgoal entstehen keine neuen Geografieregeln allein für die Vision. Die Hierarchie im Atlas folgt dem flachen Ortsmodell (ENT-410, ENT-411).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Über einen großen Atlas bzw. Namensindex wird erst nach der Architekturabnahme gesondert entschieden (ENT-416). Laut Endgoal entstehen keine neuen Geografieregeln allein für die Vision. Die Hierarchie im Atlas folgt dem flachen Ortsmodell (ENT-410, ENT-411). — *Grund:* ENT-416 schreibt „erst nach Architekturabnahme gesondert entscheiden“; das ist keine Zusage. 08_ENDGOAL.md („Möglicher Weg dorthin“) schließt vorsorgliche Geografieregeln aus.

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F8; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.8; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-02, §6; register ENT-296, ENT-297, ENT-416</sub>

## MP-F9 – NPC-Karten nur mit Spielerwissen wie HUD und #npc; NPC-Autonomie vollständig (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F9, §6.9 · *Bewertung:* **bleibt verbindlich (unverändert)**

Grundlage des Personenbuchs (UX-50) und von Porträtreihen. Keine Haltungs- oder Ankeranzeige (ENT-25, ENT-87); Erlebtes darf aus Alarics Sicht erscheinen (ENT-90, ENT-147).

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F9; register ENT-87, ENT-90, ENT-147</sub>

## MP-F10 – Charaktererstellung später und optional (E11 nicht beauftragt) (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F10, E11; Register UI-18 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

F10 hat den Zeitpunkt offen gelassen, eine neue Oberfläche ist der natürliche Anlass. Der mechanische Kern von E11 bleibt: Auswahlkarten senden die gewöhnliche Erstellungsnachricht, kein Engineeingriff, gleiche Ereignisse wie getippt, Makroauflösung (Masterplan E11; Kanon §0). Grafische Ausgestaltung wie Porträt oder Ausrüstungsvorschau ist zusätzlich möglich. Die Aktivierung braucht einen ausdrücklichen Auftrag. UI-18 fehlte in der Phase-1-Zuordnung (GPT-Review §5).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md E11; register UI-18; 02_DESIGN_KANON.md §0; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §5, §6 (RPG-Laufbahn)</sub>

## MP-F11 – Zielgeräte: Desktop und Fenster ab 760 px; keine Smartphone-Optimierung (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F11; ENT-55 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Desktopfokus bleibt (ENT-55, GPT-Review §1/§7). 760 px war das Abnahmeziel für die ST-Spalte. Ein Rahmen mit Seitenflächen und Bühne braucht eigene Breakpoints; 760 px wird dann Rückfallmodus, nicht Gestaltungsmaßstab.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Vollrahmen für breite Desktopfenster, kompakter A+-Modus bis 760 px.

<sub>Belege: recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md F11; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §7; register ENT-55</sub>

## MP-F12 – E0 gegen ST 1.19.1, danach 1.19.1 als technische Testbasis; persönliches Profil unverändert (historische Entscheidung)

*Quelle:* UI-Masterplan §3a F12, §6.1 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt, solange ST Host ist. Mit einem Overlay steigt die Zahl der Host-Anker, die Host-Vertragsprobe (§6.1) wird wichtiger. Mit einem eigenen Client wird sie gegenstandslos.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.1</sub>

## MP-GPR3 – Zielmenge ist Darstellungsgrenze; verborgene Gefahren beeinflussen weder Menge noch Reihenfolge noch Beschriftung (historische Entscheidung)

*Quelle:* UI-Masterplan §3a GPR3 · *Bewertung:* **bleibt verbindlich (unverändert)**

Für Atlas, Reiseplan und Bühnen-Hotspots unverzichtbar. Mehr sichtbare Ziele dürfen keine Gefahr durch Fehlen, Sperre oder Reihenfolge verraten.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3a GPR3</sub>

## MP-GPR4 – Revisionssichere Projektion; autoritativer Spielzug unabhängig vom UI-Cache (historische Entscheidung)

*Quelle:* UI-Masterplan §3a GPR4, §5.4 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung, weil Bühne, Bücher und Animation alle aus derselben Projektion lesen. Die Projektion ist ein Fold-Cache, kein Wissensfilter (FP-01, projection.js Kopfkommentar).

<sub>Belege: avereth-engine/src/ui/projection.js:1–12; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.4; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-01; register ENT-337</sub>

## MP-GPR5 – Systemaktionen nur bei vollständig modellfrei korrekter Wirkung; Ergebnis unmittelbar verständlich (historische Entscheidung)

*Quelle:* UI-Masterplan §3a GPR5 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt unverändert für Paperdoll, Stepper und Passive-Annahme (ENT-452). Erfolg, Ablehnung und Teilausführung müssen auch im neuen Rahmen sofort sichtbar sein.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §3a GPR5; 02_DESIGN_KANON.md §9</sub>

## MP-L1 – Leitregel 1: Nur wo handlungsfähig; bekannte Sperren mit Grund statt stillem Verstecken (historische Entscheidung)

*Quelle:* UI-Masterplan §4 (Nutzerentscheidung 29.11.2026) · *Bewertung:* **bleibt verbindlich (unverändert)**

Layoutunabhängig. Gilt für die situative Modusleiste (UX-20) und für Bühnenaktionen. Gesperrtes nur zeigen, wenn der Grund Spielerwissen ist (§6.3).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4, §6.3</sub>

## MP-L2 – Leitregel 2: Zugeklappt mit Einzeiler, ein offenes Hauptpanel, höchstens 6–8 Hauptaktionen (historische Entscheidung)

*Quelle:* UI-Masterplan §4 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

„Ein offenes Panel“ stammt aus der Enge über dem ST-Eingabefeld. In einem Rahmen gelten sinngemäß eine Hauptbühne und höchstens ein großes Buch zugleich. Die Begrenzung auf 6–8 Hauptaktionen mit „Mehr“ oder Suche bleibt ausdrücklich erhalten (GPT §3: „Keine Knopfwüste“; Phase 1 UX-20).

**Möglicher Ersatz (nur nach Nutzerentscheidung):** „Eine Bühne, höchstens ein offenes Buch, 6–8 situative Hauptaktionen; Rest unter Mehr oder Befehlspalette (UX-25).“

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4, §6.4; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §3; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md E.3 OE-5</sub>

## MP-L3 – Leitregel 3: Nichts doppelt – Anzeige zeigt Zustand, Panels zeigen Handlungen (historische Entscheidung)

*Quelle:* UI-Masterplan §4 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Bei Rahmen, Bühne und Büchern wird die Regel wichtiger: Jede Information braucht einen Hauptort, jede Handlung einen einzigen Sendeweg (GPT §3: kein mehrfaches Blättern für dieselben Fakten). Die strikte Trennung „Anzeige gegen Panel“ wird zu „ein Ort je Fakt, eine Aktion je Ort“, denn Bücher dürfen kontextuelle Aktionen anbieten.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §3 (UX-50–53)</sub>

## MP-L4 – Leitregel 4: Öffnen, Lesen, Wählen, Abbrechen ändern nie das Spiel und lösen keinen Aufruf aus (historische Entscheidung)

*Quelle:* UI-Masterplan §4, §5.6, §9 (Aufrufzähler) · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung: Atlas-Zoom, Buchblättern, Hover-Karten und das Wiederholen von Animationen dürfen nichts buchen (FP-03, GPT §6 „Wiederholen ohne erneute Buchung“).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4, §9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-03, §6</sub>

## MP-L5 – Leitregel 5: Freitext bleibt jederzeit vollwertig (historische Entscheidung)

*Quelle:* UI-Masterplan §4; Endgoal · *Bewertung:* **bleibt verbindlich (unverändert)**

Im Vollbild ist das Eingabefeld am stärksten gefährdet, verdeckt zu werden. Das Endgoal verlangt Freitext auch im eigenen Client. Vortippen während der Generierung (UI-02) soll erhalten bleiben (FP-07).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4; 08_ENDGOAL.md Vorstellung; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-07</sub>

## MP-L6 – Leitregel 6: Spielspaß, Handlungsfreiheit und konsistenter Zustand vor vollständiger Typisierung (historische Entscheidung)

*Quelle:* UI-Masterplan §4, §7 („Nicht typisieren“) · *Bewertung:* **bleibt verbindlich (unverändert)**

Gespräche, Verhandlung, Suche und kreative Lösungen bleiben Sprache, auch wenn die Bühne viele Klickziele bietet. Kein typisierter Gesprächsbefehl (ENT-46).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4, §7; register ENT-46</sub>

## MP-ZUST – Zuständigkeiten: UI liest gefalteten Zustand und sendet über den Composer; erzeugt keine Ereignisse, speichert keinen Zustand, ruft keine Modelle, liest nichts Verborgenes (historische Entscheidung)

*Quelle:* UI-Masterplan §4 (Architektur A) · *Bewertung:* **bleibt verbindlich (unverändert)**

Das ist der Kern der Nutzervorgabe (Engine ist mechanische Wahrheit, keine zweite Mechanik, kein verborgenes Wissen in der Oberfläche) und gilt unverändert auch für Overlay und eigenen Client (Endgoal).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §4; 08_ENDGOAL.md; register ENT-262, ENT-316</sub>

## MP-5.2 – Lesegrenze per Importtest und „Modell vor Ansicht“ (reine Funktionen aus state, content) (historische Entscheidung)

*Quelle:* UI-Masterplan §5.2 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung: Reine Ansichtsmodelle in `src/ui/model/` sind genau das, was in einen eigenen Client umziehen kann (UX-114). Die Lesegrenze ist das technische Rückgrat gegen verborgenes Wissen. Allerdings filtert jedes Modell bislang einzeln; eine gemeinsame Spielerwissensschicht fehlt (FP-01).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.2; avereth-engine/src/ui/model/ (people.js, dungeon_map.js u. a.); tests/ui/e11_atmosphere_purity.test.js; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-114</sub>

## MP-5.3 – Eine Sendestrecke: Composer mit `propose()`, Revisionsstempel, Doppelsende-Schutz (historische Entscheidung)

*Quelle:* UI-Masterplan §5.3, §6.4 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Semantik bleibt: Entwurf mit `base_revision`, Reservierung, Bindung an die Spielernachricht, Neuprüfung vor Ausführung. Ihr Ort ist aber ST-gebunden (`action_composer.js:41` hängt die Box in `#send_form`). Ein Overlay oder Client braucht dieselbe Strecke mit eigener Eingabe.

<sub>Belege: avereth-engine/src/action_composer.js:41; recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.1, §5.3</sub>

## MP-5.6 – Prompt- und Aufrufneutralität reiner Anzeigeetappen (historische Entscheidung)

*Quelle:* UI-Masterplan §5.6 · *Bewertung:* **bleibt verbindlich (unverändert)**

Rahmen, Bühne, Bücher und Animationen sind Anzeige. Sie dürfen weder Prompts noch Replay-Fingerprints ändern; Aufrufzähler null (Endgoal: Modell erhält keine Grafikdaten).

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.6; 08_ENDGOAL.md Technische Leitidee</sub>

## MP-6.1 – Nicht genutzte ST-Mittel: MessageFormatter, Quick Replies, Function Calling, Tracker-Erweiterungen, Popup-API (historische Entscheidung)

*Quelle:* UI-Masterplan §6.1 · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Quick Replies, Function Calling und modellbefüllte Tracker bleiben ausgeschlossen (ENT-17). Popup (`large`/`wide`/`transparent`) führt Phase 1 F.3 als stabil. MessageFormatter-Hooks stehen dort nur als „seit 1.19.0 im Release“. Sie laufen synchron bei jedem Rendern und müssen billig sein. UI-01 §9 lehnte einen Wechsel „auf Verdacht“ ab. Sie sind die einfachsten Wege für große Bücher (UX-110) und datengetriebene Stichworte und Marken (UX-111), auch solange kein Vollbildrahmen besteht.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Popup-API und MessageFormatter für Bücher und Marken zulassen; Quick Replies, Function Calling und Tracker weiter ausschließen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Popup (`large`/`wide`/`transparent`) führt Phase 1 F.3 als stabil. MessageFormatter-Hooks stehen dort nur als „seit 1.19.0 im Release“. Sie laufen synchron bei jedem Rendern und müssen billig sein. UI-01 §9 lehnte einen Wechsel „auf Verdacht“ ab. — *Grund:* In der Tabelle F.3 ist nur Popup als „stabil“ markiert. UI-01 §9 nennt MessageFormatter ausdrücklich als „nicht benötigt“.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.1; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md F.3, UX-110, UX-111; register ENT-17</sub>

## MP-6.3-RAUM – Raumregeln Layout A: geschlossen nur Statusleiste und Tab-Reihe, offenes Panel höchstens 46 % der Fensterhöhe, unter 760 px Tabs nur als Symbole (historische Entscheidung)

*Quelle:* UI-Masterplan §6.3 (Fenstergrößen), §6.4 (Platz für die Erzählung) · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Diese Regeln schützen die Erzählung in der ST-Spalte vor dem Hub. In einem Rahmen mit eigener Erzählfläche gilt das Schutzziel weiter (Erzählung lesbar, Eingabe nie verdeckt), die Zahlen nicht.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (bewertung): beibehalten_im_neuen_rahmen (gilt für den kompakten A+-Rückfallmodus) — *Grund:* Die Analyse behält A+ selbst als Rückfallmodus für schmale Fenster (Alternativen bei MP-D1 und MP-F11). Für genau diesen Modus gelten die Regeln zu 46 % Höhe und zu Symbol-Tabs unter 760 px (Masterplan §6.3, §6.4). Die Bewertung „gegenstandslos“ widerspricht dieser Annahme.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.3, §6.4</sub>

## MP-6.3-TASTEN – Keine globalen Tastenkürzel, die ST belegen (historische Entscheidung)

*Quelle:* UI-Masterplan §6.3 (Tastatur) · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Die Regel ist eine reine Rücksicht auf ST. In einem Vollbildrahmen sind Buchtasten (C/I/J/M/P), Schnellleiste 1–8 und Esc wesentlich für das Spielgefühl (UX-07, UX-24), aktiv nur ohne Fokus im Textfeld.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Globale Spieltasten nur bei offenem Spielrahmen und ohne Textfokus; abschaltbar.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.3; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-07, UX-24</sub>

## MP-6.3-DECKUNG – Flächen deckend 94–96 %, damit Hintergrundbilder die Lesbarkeit nie berühren (historische Entscheidung)

*Quelle:* UI-Masterplan §6.3 (Farben) · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

UI-28 (gewünscht) betrifft den ST-Chathintergrund. Laut Register sollen zuerst die ST-Theme-Einstellungen genutzt werden, „kein Engine-CSS-Auftrag“, Bedingung „Lesbarkeit erhalten“. Für Avereth-Flächen in der ST-Spalte gilt 94–96 % weiter. Erst eine eigene Erzählfläche im Rahmen macht UI-28 zu einer Frage der Rahmengestaltung. In einer Bühnenkomposition tragen Hintergrund und Bühne die Immersion (UX-16). Das Lesbarkeitsziel bleibt; der feste Deckungswert ist eine Layout-A-Form.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Dunkle Glasfläche mit geprüftem Kontrast statt fester Deckung; Lesbarkeitsprüfung je Bildmotiv.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): UI-28 (gewünscht) betrifft den ST-Chathintergrund. Laut Register sollen zuerst die ST-Theme-Einstellungen genutzt werden, „kein Engine-CSS-Auftrag“, Bedingung „Lesbarkeit erhalten“. Für Avereth-Flächen in der ST-Spalte gilt 94–96 % weiter. Erst eine eigene Erzählfläche im Rahmen macht UI-28 zu einer Frage der Rahmengestaltung. — *Grund:* UI-28 (entscheidung.hinweis, bedingung) und die 94–96-%-Regel des Masterplans §6.3 betreffen verschiedene Flächen. Die Ableitung vermischt beide.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §6.3; register UI-28; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-16</sub>

## MP-6.3-HIST – Aktuell ist nur, was über der Eingabe steht; Markup in Nachrichten ist Verlauf, alte Knöpfe inaktiv (historische Entscheidung)

*Quelle:* UI-Masterplan §6.3, §5.5 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Das Prinzip (nur der aktuelle Stand ist handlungsfähig, Verlauf ist Ansicht) bleibt. „Über der Eingabe“ wird zu „im Rahmen oder auf der Bühne“; die Chronik ist reine Ansicht.

<sub>Belege: recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md §5.5, §6.3</sub>

## K9-A – Lesbare System- und Combat-Karten statt Narratortracker; vorhandenes CSS/QoL erhalten (historische Entscheidung)

*Quelle:* Kanon §9 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Das Prinzip (Anzeige aus Enginedaten, kein vom Modell geführter Tracker) bleibt und ist Avereths Vorteil gegenüber Trackern (Phase 1 F.3). „Vorhandenes CSS erhalten“ betrifft die Form und ist für einen Neubau zu lockern; Bewährtes wird überführt, nicht verworfen.

<sub>Belege: 02_DESIGN_KANON.md §9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md F.3</sub>

## K9-B – Bodenfunde, Dungeonetage, Awareness aus bekannten Engine-Fakten projizieren; kein Autoloot, keine neue Buchung, kein Spoiler (historische Entscheidung)

*Quelle:* Kanon §9 · *Bewertung:* **bleibt verbindlich (unverändert)**

Grundregel für Bühnen-Hotspots, Am-Boden-Liste (UX-74) und Kampfabschluss (UX-37). Gewinnt mit der grafischen Darstellung an Bedeutung.

<sub>Belege: 02_DESIGN_KANON.md §9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-37, UX-74</sub>

## K9-C – Boardkarten schaffen keine neuen Quests, Etagen oder Gegner (historische Entscheidung)

*Quelle:* Kanon §9 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt unverändert für ein Gildenbrett als Pinnwand (UX-73).

<sub>Belege: 02_DESIGN_KANON.md §9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-73</sub>

## K9-D – Karten dürfen editierbare Spielersätze im normalen ST-Eingabefeld vorbereiten; kein automatisches Senden, keine Buchung oder Modellabfrage durch den Button (historische Entscheidung)

*Quelle:* Kanon §9 (seit .161) · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Schutz (Entwurf sendet nie selbst) bleibt. „Normales ST-Eingabefeld“ ist nur der heutige Ort; im Rahmen ist es das Eingabedock.

<sub>Belege: 02_DESIGN_KANON.md §9</sub>

## K9-E – Weitere Bedienwege und AoE-Geometrie erst bei konkretem Bedarf (historische Entscheidung)

*Quelle:* Kanon §9 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Regel verlangt einen Bedarf, keinen Verzicht. Der ausdrückliche Nutzerwunsch nach umfassender Oberfläche wäre dieser Bedarf, sobald er beauftragt wird. AoE-Geometrie bleibt an P03 und ENT-307/317 gebunden (FP-04).

<sub>Belege: 02_DESIGN_KANON.md §9; register ENT-307, ENT-317; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-04</sub>

## K9-F – Systemaktionen der reinen Verwaltung mit Gegnerprüfung [VERBINDLICH ab .273/.276] (historische Entscheidung)

*Quelle:* Kanon §9 · *Bewertung:* **bleibt verbindlich (unverändert)**

Wie MP-F2: unverändert. Paperdoll, Drag-and-drop und Am-Boden-Liste müssen dieselbe Gegnerprüfung und dieselben TAKE-Grenzen nutzen.

<sub>Belege: 02_DESIGN_KANON.md §9; register ENT-368</sub>

## K9-G – UI-Ausbau nach Masterplan D1–D11/F1–F12 (nur Layout A, Aktionsbereich mit Reitern …) (historische Entscheidung)

*Quelle:* Kanon §9 [UMGESETZT .271–.277] · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Der Kanontext schreibt „nur Layout A“ und den Reiter-Aktionsbereich fest. Er müsste mit einer Nutzerentscheidung zu D1/F3 angepasst werden. Der Satz „Typisierte Züge buchen dasselbe wie der geplante Befehl; neue Spielregeln entstehen dadurch nicht“ bleibt unverändert.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Kanonpassage nach Annahme auf „Spielrahmen nach UI-Fachplan X“ umstellen, Wahrheitssätze wörtlich erhalten.

<sub>Belege: 02_DESIGN_KANON.md §9</sub>

## K9-H – .277-Regeln: Reiter schließt bei erzähltem Zug; Altpanel ausgeblendet; Charakterreiter ohne Verteilfläche; Kampfabschluss nur mit Alarics Fortschritt (historische Entscheidung)

*Quelle:* Kanon §9 (Seit .277/.280) · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die einzelnen Bewertungen stehen bei ENT-71, ENT-72 und ENT-40. Der Kampfabschluss mit Alarics eigenem Fortschritt bleibt unverändert.

<sub>Belege: 02_DESIGN_KANON.md §9; register ENT-40, ENT-71, ENT-72</sub>

## K10-A – Keine Pflicht-Continues, keine autonomen freiwilligen PC-Handlungen (mit Kanon §1: keine zusätzlichen Pflichtbestätigungen) (historische Entscheidung)

*Quelle:* Kanon §10, §1; ENT-07 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung bei Zeremonien, Animationen und Bühnenwechseln. Kein Pflichtklick und keine nicht überspringbare Animation (FP-07); Autoloot, automatisches Annehmen, Auto-Weiter und Pflicht-„Weiter“ schließt Phase 1 D.3 aus. Eine Doppelklick-Autoreise nennt D.3 nicht. FP-02 verlangt nur, sie als optionale Variante kritisch zu prüfen: Aufbrechen ist eine ausdrückliche Handlung, und Reisen sind laut Aktionskatalog bzw. Vorlage F5 ein Entwurf.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Autoloot, automatisches Annehmen, Auto-Weiter und Pflicht-„Weiter“ schließt Phase 1 D.3 aus. Eine Doppelklick-Autoreise nennt D.3 nicht. FP-02 verlangt nur, sie als optionale Variante kritisch zu prüfen: Aufbrechen ist eine ausdrückliche Handlung, und Reisen sind laut Aktionskatalog bzw. Vorlage F5 ein Entwurf. — *Grund:* Die Quelle wird überdehnt: Im GPT-Review FP-02 steht „Doppelklick-Autoreise als optionale Variante kritisch prüfen“, nicht „ausgeschlossen“.

<sub>Belege: 02_DESIGN_KANON.md §1, §10; register ENT-07; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-07; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md D.3</sub>

## K10-B – Keine zweite Zustandsbank (historische Entscheidung)

*Quelle:* Kanon §10; ENT-262 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die wichtigste Grenze für einen eigenen Client. Der Client darf Ansichts- und Medienzustand halten, aber keinen eigenen Spielstand; Spielstand bleiben Eventlog und Fold (ENT-26: kein persistenter Fold-Cache).

<sub>Belege: 02_DESIGN_KANON.md §10; register ENT-262, ENT-26; 08_ENDGOAL.md</sub>

## K10-C – Keine unnötigen LLM-Aufrufe (historische Entscheidung)

*Quelle:* Kanon §10 · *Bewertung:* **bleibt verbindlich (unverändert)**

Weder Bücher noch Porträts, Zusammenfassungen oder Bilder dürfen Modellaufrufe auslösen (Phase 1 D.3; Endgoal: keine generative Grafik zur Laufzeit).

<sub>Belege: 02_DESIGN_KANON.md §10; 08_ENDGOAL.md; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md D.3</sub>

## K10-D – Keine Traglast, keine umfassende NPC-/Pathfinding-Simulation, kein starres Dungeon-Drehbuch, kein Architekturumbau als Nebenfolge (historische Entscheidung)

*Quelle:* Kanon §10 · *Bewertung:* **bleibt verbindlich (unverändert)**

Begrenzt die neue Oberfläche: keine Gewichtsanzeige im Inventarbuch, keine selbst laufenden Figuren auf Bühne oder Karte, keine Mechanikänderung als Nebenprodukt des UI-Umbaus (Endgoal: Bewegung ohne ungebuchte Folgen).

<sub>Belege: 02_DESIGN_KANON.md §10; 08_ENDGOAL.md Grafik und Welt; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md D.3</sub>

## ENT-07 – Pflichtmenüs, Autopilot-PC, Pflicht-Continues, Bestätigung jeder unsicheren Weltfolge (verworfen) (historische Entscheidung)

*Quelle:* register.json entscheidungen ENT-07 (Kanon) · *Bewertung:* **bleibt verbindlich (unverändert)**

Siehe K10-A. Eine situative Modusleiste und Zeremonien dürfen kein Pflichtmenü werden.

<sub>Belege: ideenregister/register.json ENT-07</sub>

## ENT-16 – Teleport bzw. universelle Schnellreise (verworfen) (historische Entscheidung)

*Quelle:* register.json ENT-16 (Kanon §7) · *Bewertung:* **bleibt verbindlich (unverändert)**

Ein Klick im Atlas ist Reiseentwurf mit normaler Zeit und PULSE (D4, §6.8), keine Schnellreise. UI-08 hält „kein Teleport“ als Leitplanke.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Ein Klick im Atlas ist ein Reiseentwurf nach den normalen Reiseregeln der Engine, keine Schnellreise. Ausnahme nach bestehender Regel: Der kombinierte Rückweg aus einem Living Dungeon öffnet kein PULSE-Fenster (F1, M5, `dungeon_leg`). — *Grund:* Masterplan §5.7 M5 und Vorlage F1: Der kombinierte Rückweg hat nach bestehender Regel kein PULSE-Fenster. Ein Atlas macht diesen Weg noch bequemer.

<sub>Belege: ideenregister/register.json ENT-16, UI-08 (leitplanke)</sub>

## ENT-17 – TTS, Bildgenerierung im Zug, Function Calling, ST-Quick-Replies, modellbefüllte Tracker, Spielerwürfe per Knopf (verworfen) (historische Entscheidung)

*Quelle:* register.json ENT-17 (Nutzer TTS 29.11. / Analyse) · *Bewertung:* **bleibt verbindlich (unverändert)**

Bildgenerierung zur Laufzeit bleibt ausgeschlossen, ebenso Endgoal und GPT §6. Tracker sind unnötig, weil die Engine die Daten strukturiert führt; Spielerwürfe per Knopf verbietet auch die UI-24-Leitplanke. Konflikt: Phase-1-Idee UX-126 (ST-TTS nur für Zitate) widerspricht dem TTS-Teil und bräuchte eine neue Nutzerentscheidung. Musik und Ambiente (UI-I7) sind davon getrennt und umgesetzt.

<sub>Belege: ideenregister/register.json ENT-17, UI-24 (leitplanke), UI-I7; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-126; 08_ENDGOAL.md</sub>

## ENT-22 – Großes Arten-Bestiarium als Inhaltsdatenbank u. a. (verworfen); UI-I4 ist Spieleransicht (historische Entscheidung)

*Quelle:* register.json ENT-22 · *Bewertung:* **bleibt verbindlich (unverändert)**

Ein Bestiarium-Buch (UX-121) nur aus erworbenem Encounterwissen; keine Artendatenbank, keine Moralzahl.

<sub>Belege: ideenregister/register.json ENT-22, UI-I4</sub>

## ENT-25 – Layout B, Engine-Tag für Ortsfunktionen (F7 c), räumliche Dungeonkarte (F8 b), Anker/Haltung auf Personenkarten (F9 b/c) (verworfen) (historische Entscheidung)

*Quelle:* register.json ENT-25 (Nutzer) · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Nur der Teil Layout B betrifft den neuen Rahmen; Vision B ist sein Nachfolger (siehe MP-D1). Die übrigen Teile bleiben zu Recht verworfen: kein Engine-Tag nur für Kosmetik, keine räumliche Karte ohne Enginegeometrie (FP-02/FP-04), keine Haltung oder Anker auf Personenkarten (ENT-87, F9).

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Layout-B-Teil durch die Entscheidung zum Spielrahmen ersetzen; F7 c, F8 b und F9 b/c ausdrücklich verworfen lassen.

<sub>Belege: ideenregister/register.json ENT-25; recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md §4</sub>

## ENT-26 – Persistenter, replay-riskanter Fold-Cache (verworfen; höchstens kurzlebiger Cache) (historische Entscheidung)

*Quelle:* register.json ENT-26 (Reviewer) · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt auch für Overlay und eigenen Client. Die UI-Projektion ist kurzlebig und revisionsgeprüft (projection.js).

<sub>Belege: ideenregister/register.json ENT-26; avereth-engine/src/ui/projection.js:1–12</sub>

## ENT-40 – Separater Attributpunkte-Editor (ersetzt); integrierte Verteilfläche in .277 entfernt (historische Entscheidung)

*Quelle:* register.json ENT-40 (Nutzer; reaktivierung: nur nach ausdrücklicher Nutzerentscheidung) · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

User18 fand den separaten Attributpunkte-Editor unnötig (.267 entfernt). Die integrierte Verteilfläche entstand erst mit E8 (.274) und wurde nach User21-Feedback in .277 entfernt; #assign, Punktestand und Hinweis blieben (ENT-40, ENT-72). In einem großen Charakterbuch mit Level-up-Moment (UX-61/62, Detailstudie d2) kann ein Stepper, der sichtbar `#assign` erzeugt, echten Mehrwert haben. Das ist eine Wiedereinführung und braucht nach dem Register eine ausdrückliche Nutzerentscheidung.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Attribut-Stepper im Charakterbuch als Systemaktion mit Vorschau und sichtbarem `#assign`, gesperrt im Kampf (ENT-357); vorher im Prototyp P5 prüfen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (begruendung): User18 fand den separaten Attributpunkte-Editor unnötig (.267 entfernt). Die integrierte Verteilfläche entstand erst mit E8 (.274) und wurde nach User21-Feedback in .277 entfernt; #assign, Punktestand und Hinweis blieben (ENT-40, ENT-72). — *Grund:* Laut grund von ENT-40 betraf User18 das separate HUD bzw. den Editor (AP8, .267). Die Fläche im Charakterreiter gab es erst ab .274 und konnte von User18 nicht beurteilt werden.

<sub>Belege: ideenregister/register.json ENT-40 (reaktivierung), ENT-72, ENT-357; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-61, UX-62</sub>

## ENT-46 – Bedienung .200: isolierter Skill-Button, Menüs je Halbsatz, Sequenzeditoren, Pflichtcheckbox, typisierter Gesprächsbefehl, Lernen als Systemaktion, Reroll-Editor (verworfen) (historische Entscheidung)

*Quelle:* register.json ENT-46 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Was verworfen ist, bleibt verworfen. Die Begründung „Layout A und Aktionsbereich“ wird zu „Spielrahmen und eine Sendestrecke“. Eine Skillleiste als Teil der einen Kampfsteuerung ist kein isolierter Skill-Button.

<sub>Belege: ideenregister/register.json ENT-46</sub>

## ENT-55 – Keine eigene Smartphone-/Touch-Optimierung (historische Entscheidung)

*Quelle:* register.json ENT-55 (Nutzer F11) · *Bewertung:* **bleibt verbindlich (unverändert)**

Vom GPT-Review mit der privaten Zielsetzung bekräftigt (§1: keine zusätzliche Smartphone-Entwicklung).

<sub>Belege: ideenregister/register.json ENT-55; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §1</sub>

## ENT-69 – Organische Ortsentdeckung; gemeinsame Wissensgrundlage für HUD, Freitext, #go, typisierte Auswahl (historische Entscheidung)

*Quelle:* register.json ENT-69 · *Bewertung:* **bleibt verbindlich (unverändert)**

Grundlage des Atlas: nur bekannte Orte, mit Quelle („gehört von“, UX-40). Gewinnt Bedeutung.

<sub>Belege: ideenregister/register.json ENT-69; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-40, D.2</sub>

## ENT-71 – Aktionsreiter beim Start erzählter Züge schließen (historische Entscheidung)

*Quelle:* register.json ENT-71 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Aktionsfläche schließt bei Zugbeginn, die Bühne wechselt zur Erzählung. Lesebücher dürfen während der Generierung offen bleiben (FP-07). Doppelklick-, Tastatur- und Generierungsschutz bleiben.

<sub>Belege: ideenregister/register.json ENT-71; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-07</sub>

## ENT-72 – Redundante alte HUDs ausblenden, Weltwissen erhalten (historische Entscheidung)

*Quelle:* register.json ENT-72 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Das Prinzip bleibt und trägt den Rahmen: Redundantes verschwindet, Historisches wird nicht gelöscht, einzigartige Weltinformation bleibt zugänglich. Vor dem Ausblenden des Weltpanels sind die tatsächlichen Felder zu vergleichen (Gefahr, Population, Wetter, Spuren).

<sub>Belege: ideenregister/register.json ENT-72; 02_DESIGN_KANON.md §9</sub>

## ENT-87 – Fehlende soziale Haltung nicht ausdrücklich anzeigen (historische Entscheidung)

*Quelle:* register.json ENT-87 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt für Personenbuch und Porträtkarten: keine leere Haltungszeile, keine Haltungsbalken (Phase 1 D.3).

<sub>Belege: ideenregister/register.json ENT-87; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md D.3</sub>

## ENT-90 – Gemeinsame Geschichte aus gebuchten Erlebnissen (perspektivgebunden) (historische Entscheidung)

*Quelle:* register.json ENT-90 · *Bewertung:* **bleibt verbindlich (unverändert)**

Direkte Datenquelle für „Gemeinsam erlebt“ (UX-53) im Personenbuch.

<sub>Belege: ideenregister/register.json ENT-90; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-53</sub>

## ENT-147 – Bekannte persönliche Informationen für den Spieler zugänglich halten (historische Entscheidung)

*Quelle:* register.json ENT-147 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung: Das Personenbuch ist der vorgesehene Ort („später auch in NPC-Verzeichnis oder Journal“). Die Ansicht ausgesprochener Anliegen fehlt laut Register noch.

<sub>Belege: ideenregister/register.json ENT-147</sub>

## ENT-156 – Persönliche Vorhaben und sichtbare Lebensbilanz (Journal/Tatenbuch/Bestiarium aus Spielerwissen) (historische Entscheidung)

*Quelle:* register.json ENT-156 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gibt Chronik-Buch und Laufbahn (UX-64, UX-66) die Richtung vor: keine Pflicht-Sammellisten, keine Bonus-XP.

<sub>Belege: ideenregister/register.json ENT-156; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-64, UX-66</sub>

## ENT-207 – Einheitliche Gildensymbole (Wappen, Plakette) (historische Entscheidung)

*Quelle:* register.json ENT-207 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt mit einer grafischen Oberfläche an Bedeutung (Gildenbrett, Rangsiegel UX-73, Charakterbuch); der Entwurf ist noch offen.

<sub>Belege: ideenregister/register.json ENT-207</sub>

## ENT-256 – Narrator-Streaming als persönliche Einstellung; sichere Folgeeingabe erst nach vollständiger Verarbeitung (historische Entscheidung)

*Quelle:* register.json ENT-256 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Phasenanzeige (UX-90) und der Mechanik-Puls müssen diese Grenze ehrlich zeigen; keine vorzeitige Freigabe durch schnellere Animation (FP-03).

<sub>Belege: ideenregister/register.json ENT-256; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-03</sub>

## ENT-259 – Historische Anzeigen kompakt speichern und rekonstruieren (historische Entscheidung)

*Quelle:* register.json ENT-259 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung. Eine neue Oberfläche kann Historie aus dem Zustand rendern statt Markup zu speichern, und die Chronik nutzt dieselbe Rekonstruktion (siehe TECH-21).

<sub>Belege: ideenregister/register.json ENT-259, TECH-21</sub>

## ENT-262 – Eventlog und Fold als einzige mechanische Wahrheit (historische Entscheidung)

*Quelle:* register.json ENT-262 · *Bewertung:* **bleibt verbindlich (unverändert)**

Siehe K10-B; Grundvoraussetzung jeder neuen Oberfläche und jedes eigenen Clients.

<sub>Belege: ideenregister/register.json ENT-262</sub>

## ENT-265 – Historische Anzeigen bei Bedarf rekonstruieren (historische Entscheidung)

*Quelle:* register.json ENT-265 · *Bewertung:* **bleibt verbindlich (unverändert)**

Wie ENT-259. Das Chronik-Buch darf dabei kein später erworbenes Wissen in frühere Züge zurückschreiben (FP-01).

<sub>Belege: ideenregister/register.json ENT-265; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-01</sub>

## ENT-275 – Kampflinie im HUD und Taktik im Aktionsentwurf (historische Entscheidung)

*Quelle:* register.json ENT-275 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Darstellungsanteil ist bereits durch ENT-310 ersetzt. Es bleiben: `lineBand` als einzige Quelle der Anordnung in Kämpfen mit Linie (enc.line, also Party- und Helferkämpfe), die Taktikanfrage dort, wo der Spieler handelt, und die autonome Entscheidung der Person. Im Solokampf gibt es keine Linie, combatLine() liefert null. Dort hat jeder Gegner nur ein Band zu Alaric (combat.js:370–372), und eine Bühne darf nur relative Bänder zeigen (ENT-307). Die Vereinheitlichung (P03) ist zurückgestellt (ENT-455). die Taktikanfrage dort, wo der Spieler handelt, und die autonome Entscheidung der Person.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Es bleiben: `lineBand` als einzige Quelle der Anordnung in Kämpfen mit Linie (enc.line, also Party- und Helferkämpfe), die Taktikanfrage dort, wo der Spieler handelt, und die autonome Entscheidung der Person. Im Solokampf gibt es keine Linie, combatLine() liefert null. Dort hat jeder Gegner nur ein Band zu Alaric (combat.js:370–372), und eine Bühne darf nur relative Bänder zeigen (ENT-307). Die Vereinheitlichung (P03) ist zurückgestellt (ENT-455). — *Grund:* src/ui/model/combat_line.js:47 liefert ohne enc.line null. Laut ENT-455 ist enc.line zugleich der Schalter für die Gruppenlogik, und P03 bleibt zurückgestellt. Eine Kampfbühne, die im Solokampf eine Linie zeichnet, würde Positionen vortäuschen.

<sub>Belege: ideenregister/register.json ENT-275, ENT-310, ENT-316</sub>

## ENT-296 – Regionshierarchie wahrt Wissen und Erreichbarkeit (historische Entscheidung)

*Quelle:* register.json ENT-296 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt für die Zoomstufen im Atlas: Elternpfade dürfen keine unbekannten Namen offenlegen. Maßgeblich ist das beschlossene, noch nicht umgesetzte flache Ortsmodell (ENT-411; Architekturfachplan §12.5.1). Es kennt das Gerüst (Reich; Gebiet oder Siedlung mit dem Reich als Elternteil), dauerhafte Orte mit genau einem Elternteil und Dungeonabschnitte. Siedlungen liegen nicht in Gebieten, Stadtteile gibt es nicht, Szenen haben keine ID (ENT-410). Zoomstufen deshalb Reich › Gebiet/Siedlung › Ort (› Dungeonetage).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Gilt für die Zoomstufen im Atlas: Elternpfade dürfen keine unbekannten Namen offenlegen. Maßgeblich ist das beschlossene, noch nicht umgesetzte flache Ortsmodell (ENT-411; Architekturfachplan §12.5.1). Es kennt das Gerüst (Reich; Gebiet oder Siedlung mit dem Reich als Elternteil), dauerhafte Orte mit genau einem Elternteil und Dungeonabschnitte. Siedlungen liegen nicht in Gebieten, Stadtteile gibt es nicht, Szenen haben keine ID (ENT-410). Zoomstufen deshalb Reich › Gebiet/Siedlung › Ort (› Dungeonetage). — *Grund:* Laut AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md §12.5.1 gibt es „keine weitere Schachtelung“; das Elternteil einer Siedlung ist „Reich oder nichts“. Eine vierstufige Hierarchie Reich › Region › Stadt würde eine Geometrie unterstellen, die das Modell nicht führt.

<sub>Belege: ideenregister/register.json ENT-296; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-02, UX-40</sub>

## ENT-297 – Wegwissen braucht legitime Quelle; keine unbekannten Wege durch Katalog oder Karte (historische Entscheidung)

*Quelle:* register.json ENT-297 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung: Kanten im Atlas nur mit Quelle; kein Ortsbaum als Straßenkante (FP-02).

<sub>Belege: ideenregister/register.json ENT-297; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-02</sub>

## ENT-307 – Gemeinsame Kampfgeometrie erst nach Klärung der Bewegungsregeln; passive Übersicht darf relative Bänder zeigen (historische Entscheidung)

*Quelle:* register.json ENT-307 · *Bewertung:* **bleibt verbindlich (unverändert)**

Begrenzt die Kampfbühne: ehrliche Bandanordnung, keine vorgetäuschten paarweisen Positionen oder XY-Lage (FP-04).

<sub>Belege: ideenregister/register.json ENT-307; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-04</sub>

## ENT-308 – Flächenangriff: Gegnerziel und räumliches Band unterscheiden (historische Entscheidung)

*Quelle:* register.json ENT-308 · *Bewertung:* **bleibt verbindlich (unverändert)**

Eine Bühne mit Klick auf Figur oder Bandboden muss Ziel- und Bandwahl sichtbar unterscheiden und darf nicht still umlenken (vgl. ENT-447 Band/Gegner-Anker).

<sub>Belege: ideenregister/register.json ENT-308, ENT-447</sub>

## ENT-310 – Kompakte passive Kampfpositionsübersicht ohne zusätzliche Zielbuttons (historische Entscheidung)

*Quelle:* register.json ENT-310 (FV6 B) · *Bewertung:* **Änderung später empfohlen – bis zur Nutzerentscheidung verbindlich**

Passiv wurde die Übersicht, weil neben den Zielknöpfen der Kampfnachricht (F3) eine zweite interaktive Fläche entstand. Wird die Bühne die einzige Kampfsteuerung (MP-F3), ist die Figurenwahl dort keine Doppelung mehr. Es bleiben: keine HP-Dopplung, Bewegung nur bei belegter Positionsänderung, keine Geometrieänderung.

**Möglicher Ersatz (nur nach Nutzerentscheidung):** Gemeinsam mit F3 entscheiden: interaktive Bühne als einzige Zielwahl, Kampfnachricht ohne eigene Zielknöpfe.

<sub>Belege: ideenregister/register.json ENT-310, ENT-275</sub>

## ENT-316 – Gute Produktpfade erhalten (Event-/Fold-Wahrheit, Angriffslegalität, eine Linienberechnung, Klickschutz, Modell-/Ansichtstrennung) (historische Entscheidung)

*Quelle:* register.json ENT-316 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung, denn genau diese Pfade muss ein UI-Neubau weiterverwenden statt sie nachzubauen.

<sub>Belege: ideenregister/register.json ENT-316</sub>

## ENT-317 – Geometrieentscheidung getrennt von UI-Projektion; keine erfundene absolute Geometrie (historische Entscheidung)

*Quelle:* register.json ENT-317 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Bühne darf P03 inspirieren, aber nicht vorwegnehmen (FP-04).

<sub>Belege: ideenregister/register.json ENT-317; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-04</sub>

## ENT-320 – Letzte 20 Antworten mit gespeicherter Anzeige, ältere bei Bedarf rekonstruieren (historische Entscheidung)

*Quelle:* register.json ENT-320 · *Bewertung:* **bleibt verbindlich (unverändert)**

Bleibt als Speicherregel. Eine Oberfläche, die vollständig aus dem Zustand rendert, könnte den Wert K später senken (TECH-21); dafür ist eine eigene Entscheidung nötig.

<sub>Belege: ideenregister/register.json ENT-320, TECH-21</sub>

## ENT-329 – Anzeige- und Telemetriefelder aus actionPrefix ausnehmen (historische Entscheidung)

*Quelle:* register.json ENT-329 · *Bewertung:* **bleibt verbindlich (unverändert)**

Neue Anzeigedaten wie Bühnenhinweise oder Asset-Zuordnungen dürfen Revisionsstempel und Entwurfsbindung nicht verändern.

<sub>Belege: ideenregister/register.json ENT-329</sub>

## ENT-330 – Geeignete Fallbacks ohne sicheren Browserkontext (historische Entscheidung)

*Quelle:* register.json ENT-330 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt auch für Overlay oder lokalen Client im HTTP-LAN.

<sub>Belege: ideenregister/register.json ENT-330</sub>

## ENT-337 – Aktualitätsnachweis vor autoritativer Buchung; Cache für unverbindliche UI-Abfragen zulässig (historische Entscheidung)

*Quelle:* register.json ENT-337 · *Bewertung:* **bleibt verbindlich (unverändert)**

Erlaubt reaktive Bücher und Hover-Vorschauen aus Cache; jede Aktion wird vor der Buchung neu geprüft.

<sub>Belege: ideenregister/register.json ENT-337</sub>

## ENT-357 – Attributpunkte nur außerhalb aktiven Kampfes; gleichwertige UI-/Freitextwege (historische Entscheidung)

*Quelle:* register.json ENT-357 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt für einen etwaigen Stepper im Charakterbuch (siehe ENT-40).

<sub>Belege: ideenregister/register.json ENT-357</sub>

## ENT-366 – Stapelanzeige und Zusammenführung nur bei mechanischer Gleichwertigkeit (historische Entscheidung)

*Quelle:* register.json ENT-366 · *Bewertung:* **bleibt verbindlich (unverändert)**

Grundregel für Inventarraster und Handelsfenster (UX-70, UX-72, FP-06): Anzeige gruppieren, IDs und Mengen erhalten.

<sub>Belege: ideenregister/register.json ENT-366; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-06</sub>

## ENT-385 – Generische Nebenorte bei erneuter Ankunft rotieren (historische Entscheidung)

*Quelle:* register.json ENT-385 (IMM) · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Bildlogik bleibt die Grundlage der Bühnenbilder. Rotation nur bei bestätigter Ankunft, nicht je Rendern.

<sub>Belege: ideenregister/register.json ENT-385</sub>

## ENT-386 – Erzählte Siedlungen aus Dorf- und Kleinstadtmotiven (historische Entscheidung)

*Quelle:* register.json ENT-386 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Rein kosmetisch; gilt unverändert für die Bühne.

<sub>Belege: ideenregister/register.json ENT-386</sub>

## ENT-387 – Kompakte aufklappbare schwarz-goldene Audioleiste unter der Statusleiste (historische Entscheidung)

*Quelle:* register.json ENT-387 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Inhalt und Schutz bleiben: zwei Kanäle, abschaltbar, lokale Einstellungen, keine Verdrängung der Eingabe. Die Lage „unter der Statusleiste“ ist Layout-A-gebunden; im Rahmen gehört die Leiste in die Rahmenleiste oder die Einstellungen (UX-80).

<sub>Belege: ideenregister/register.json ENT-387; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-80</sub>

## ENT-388 – Lagerfeuer und Regen nur bei belegter Situation automatisch hören (historische Entscheidung)

*Quelle:* register.json ENT-388 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt ebenso für Wetter-Overlays (UX-81): nur aus strukturierten, aktuellen Fakten, keine Prosasuche.

<sub>Belege: ideenregister/register.json ENT-388; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-81</sub>

## ENT-389 – Revisionsstabile Motivrotation aus bestätigten Szenen und Reiseabschnitten (historische Entscheidung)

*Quelle:* register.json ENT-389 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Muster für alle späteren Bühnen- und Spriteassets: revisionsstabil, aus bestätigten Etappen.

<sub>Belege: ideenregister/register.json ENT-389</sub>

## ENT-390 – Bücherladen-, Friedhofs- und Moormotive kosmetisch erschließen (historische Entscheidung)

*Quelle:* register.json ENT-390 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Rein kosmetisch; Bühne übernimmt.

<sub>Belege: ideenregister/register.json ENT-390</sub>

## ENT-391 – Veraltete Medienladevorgänge und Audiowechsel sicher entwerten (historische Entscheidung)

*Quelle:* register.json ENT-391 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt mit Animationen, Sprites und Bühnenwechseln an Bedeutung. Dasselbe Entwertungsmuster gilt für Animationswarteschlangen nach Swipe, Edit oder Chatwechsel.

<sub>Belege: ideenregister/register.json ENT-391</sub>

## ENT-392 – Dynamic-Audio-Konflikte auch während laufender Wiedergabe erkennen (historische Entscheidung)

*Quelle:* register.json ENT-392 · *Bewertung:* **bleibt verbindlich (unverändert)**

ST-spezifisch: gilt, solange ST Host ist; mit eigenem Client gegenstandslos.

<sub>Belege: ideenregister/register.json ENT-392</sub>

## ENT-393 – Lokale Medieninstallation und Entfernung mit Besitznachweis absichern (historische Entscheidung)

*Quelle:* register.json ENT-393 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gewinnt Bedeutung, wenn Sprites, Porträts und Effekte als lokale Assets hinzukommen (Endgoal: mehr lokale Dateien akzeptabel).

<sub>Belege: ideenregister/register.json ENT-393; 08_ENDGOAL.md</sub>

## ENT-394 – Abnahmestrategie nach Änderungsart mit Testprofilen (historische Entscheidung)

*Quelle:* register.json ENT-394 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Ein UI-Neubau ist kein kosmetischer Einzelfall, sondern ein großer Patch mit Release-Abnahme. Das Profil „ui“ muss die neuen Flächen abdecken.

<sub>Belege: ideenregister/register.json ENT-394, PROZ-02</sub>

## ENT-396 – Fortlaufend gepflegte Standardkampagne campaign_current im isolierten ST-Smoke (historische Entscheidung)

*Quelle:* register.json ENT-396 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Smoke bedient heute die ST-Oberfläche einschließlich HUD und Host. Bei einem Overlay müssen Selektoren und Hostprüfung auf die neue Fläche übertragen werden.

<sub>Belege: ideenregister/register.json ENT-396</sub>

## ENT-399 – Gasthaus über belegten Wirt nur kosmetisch erkennen (atmosphere.js) (historische Entscheidung)

*Quelle:* register.json ENT-399 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Liegt bereits im lesenden UI-Pfad (`src/ui/model/atmosphere.js`) und ist damit clientfähig.

<sub>Belege: ideenregister/register.json ENT-399; avereth-engine/src/ui/model/atmosphere.js</sub>

## ENT-416 – Testmodell und Budget später; großer Atlas nach Architekturabnahme (historische Entscheidung)

*Quelle:* register.json ENT-416 · *Bewertung:* **bleibt verbindlich (unverändert)**

Betrifft Weltmodell und Content („großer Atlas/Namensindex, Welterweiterung“), nicht die Atlasansicht über bekannte Orte (UI-I1). Ein UI-Atlas mit Zoomstufen über vorhandene Orte widerspricht dem nicht; feste Regionalgeografie bleibt gesondert zu entscheiden.

<sub>Belege: ideenregister/register.json ENT-416, UI-I1; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md §6 (zwei Horizonte)</sub>

## ENT-417 – Einheitswährung Gold und kreative Angebote im gemeinsamen Handels-HUD (historische Entscheidung)

*Quelle:* register.json ENT-417 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Der Handels-HUD wird zur Handelsbühne bzw. zum Handelsfenster (UX-72). Gemeinsame Angebotsquelle für HUD und Freitext, keine erneute Preisdeutung, Doppelzahlungsschutz.

<sub>Belege: ideenregister/register.json ENT-417; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-72</sub>

## ENT-421 – Annäherung ausführen, unerreichbaren Angriff zurückstellen; Annäherung auch vor Kampfbeginn im HUD (historische Entscheidung)

*Quelle:* register.json ENT-421 · *Bewertung:* **bleibt verbindlich (unverändert)**

Die Kampfbühne braucht genau diese Aktion. HUD und Freitext nutzen dieselbe Regel.

<sub>Belege: ideenregister/register.json ENT-421</sub>

## ENT-425 – Strukturierte Bestätigung bei tatsächlich offener Zustimmung (Zahlungskarten) (historische Entscheidung)

*Quelle:* register.json ENT-425 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Bestätigungskarte wird Teil des Handelsfensters (bindend gegen Entwurf getrennt, FP-06). Bestätigung nur über `#pay <id>` mit erneuter Prüfung.

<sub>Belege: ideenregister/register.json ENT-425; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md FP-06</sub>

## ENT-426 – Tatsächliche HUD-Nutzung in kostenlosen Browserproben und natürlichen Läufen testen (historische Entscheidung)

*Quelle:* register.json ENT-426 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die HUD-Matrix (58 Fälle) und der Runner bedienen die heutige ST-Oberfläche. Bei neuer Oberfläche müssen beide auf die neuen Flächen umziehen, sonst entfällt der Nachweis des tatsächlichen Bedienwegs.

<sub>Belege: ideenregister/register.json ENT-426</sub>

## ENT-430 – Allgemeiner Handel: Planer und Extraktor vertrauen, Karten nur bei Unklarem (historische Entscheidung)

*Quelle:* register.json ENT-430 · *Bewertung:* **bleibt verbindlich (unverändert)**

Das Handelsfenster darf keine Pflichtkarten für eindeutige Geschäfte einführen.

<sub>Belege: ideenregister/register.json ENT-430</sub>

## ENT-433 – HUD und Freitext: Widerspruch erklären statt selbst entscheiden (historische Entscheidung)

*Quelle:* register.json ENT-433 · *Bewertung:* **bleibt verbindlich (unverändert)**

Gilt für jede gemischte Eingabe aus Bühne und Freitext. Die offenen Grundregeln (UI-30) sind im neuen Konzept zu klären.

<sub>Belege: ideenregister/register.json ENT-433, UI-30</sub>

## ENT-447 – User28-Korrekturen u. a. Band/Gegner-Anker im HUD nebeneinander, Mengenwahl im Handel (historische Entscheidung)

*Quelle:* register.json ENT-447 · *Bewertung:* **bleibt verbindlich, gilt sinngemäß im neuen Rahmen**

Die Bedienlogik (beschriftete Wahl Band gegen Anker, Mengenwahl) wandert in Bühne und Handelsfenster.

<sub>Belege: ideenregister/register.json ENT-447</sub>

## ENT-452 – Passive-Annahme per Enginebefehl und HUD-Knopf (nicht umgesetzt) (historische Entscheidung)

*Quelle:* register.json ENT-452 · *Bewertung:* **bleibt verbindlich (unverändert)**

Passt zur Aufstiegszeremonie (UX-60) mit „Später entscheiden“. Der Befehl ist die ausdrückliche Zustimmung.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (titel): Passive-Annahme per Enginebefehl und HUD-Knopf (im Experimentstand .288 umgesetzt und in der Referenz .289 enthalten, nicht in die reguläre Linie übernommen) — *Grund:* Das Feld seit sagt ausdrücklich: „Implementierungsauftrag 13.12.2026: im Experimentstand .288 umgesetzt, nicht übernommen“. Der Satz „Umsetzungsstand: nicht umgesetzt“ im grund ist veraltet. Im Code .289 vorhanden: src/v4/native_actions.js:18 (`passives` in ADMIN) und :21–39 (`#passives accept/decline`); der HUD-Knopf steht in src/action_composer.js:313–315.

<sub>Belege: ideenregister/register.json ENT-452; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-60</sub>

## ENT-459 – Umfang .289 ohne HUD/UI-Neugestaltung (C30-16) (historische Entscheidung)

*Quelle:* register.json ENT-459 · *Bewertung:* **bleibt verbindlich (unverändert)**

Bestätigt, dass eine Neugestaltung einen eigenen Auftrag braucht. Die laufende Linie wird dadurch nicht berührt.

<sub>Belege: ideenregister/register.json ENT-459</sub>

## Gruppenfazit des Bewertungsagenten

Die bewerteten Entscheidungen zerfallen klar in zwei Schichten. Die Wahrheits- und Bedienprinzipien bleiben bei einer umfassenden Oberfläche vollständig gültig und gewinnen an Gewicht, weil Atlas, Bücher und Bühne viel mehr Zustand zeigen und anklickbar machen. Dazu gehören: Engine und Fold als einzige Wahrheit (ENT-262, K10-B), nur Spielerwissen (F8, F9, ENT-69/296/297), folgenloses Lesen, gleichrangiger Freitext, die Sendearten nach D3, F2-Systemaktionen mit Gegnerprüfung, keine Zusatzaufrufe, keine Pflicht-Continues und keine erfundene Kampfgeometrie (ENT-307/317). Die Layoutschicht dagegen entstand aus der ST-Chatspalte und wäre bei einem Rahmen mit Hauptbühne neu zu entscheiden: D1 (nur Layout A), der Layout-B-Teil von ENT-25, F3 (Kampf in der Nachricht) mit ENT-310, ENT-40 (Verteilfläche), die Raum- und Tastenregeln aus §6.3, die Nichtnutzung von Popup und MessageFormatter (§6.1), die feste Flächendeckung (gegen den Wunsch UI-28) und der Kanonsatz „nur Layout A“ (K9-G). F4 ist durch ENT-72 und .280 faktisch schon abgelöst. D7, D8, D9 und F1 liegen außerhalb der UI oder sind erledigt. Empfehlung: D1, F3, ENT-310 und den Layout-B-Teil von ENT-25 nicht vorab ändern, sondern nach den Prototypen P1 und P2 als ein Entscheidungspaket vorlegen. Bis dahin bleiben alle verbindlichen Entscheidungen in Kraft. Bei TECH und PROZ liegt das meiste außerhalb der UI. Deutlich an Bedeutung gewinnen TECH-12 (eigener Client: die Bedingung „wenn ST-Grenzen real stören“ wird mit Vollbild und Bühne greifbar), TECH-14 (Spielerwissen), TECH-15 (modellfreie Systemaktionen), TECH-09 (gefühlte Wartezeit), PROZ-01 und PROZ-02 (Spieltest und an ST gebundene Testinfrastruktur). TECH-21 wird mit einer aus dem Zustand rendernden Oberfläche einfacher. Die größten Lücken sind eine gemeinsame Spielerwissensschicht (FP-01), Regeln für automatische Bühnenwechsel gegenüber der Leitregel „nichts öffnet sich von selbst“, ein Inventar der ST-Abhängigkeiten (World Info/Lore Bridge, Makros, Generate-Interceptor, Swipes, Speichern) für den Client-Pfad und eine Teststrategie für die neue Oberfläche.

