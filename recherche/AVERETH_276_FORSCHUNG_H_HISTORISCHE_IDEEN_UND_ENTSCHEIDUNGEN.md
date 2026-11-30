# Avereth .276 – Forschung H: historische Ideen und Entscheidungen

**30.11.2026 · Claude (Opus 5.5) · Produktbasis .276 `d2a4ba58` · main gelesen auf `f8a2047`/`3f74ac9` · Forschung, keine Implementierungsfreigabe, keine Kanon-, Roadmap- oder Katalogänderung.** Belege: [01 Altlisten](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/01_ALTLISTEN_33_K20_141_GEGEN_276.md) · [02 Fachpläne](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md) · [03 Gegenproben](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md) · [04 Vorschlag 04](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/04_VORSCHLAG_IDEENKATALOG.md) · [Rohsichtungen](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/rohsichtung/) · [Prüfskripte](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/werkzeuge/)

## 0. Kurzfassung

1. **Alle historischen Listen sind abgeglichen.** 33 Kandidaten (W/Q/K/T), K01–K20, sämtliche Stichworte des 141er-Index, die .200-Spielflussideen, die Kataloge vom 05.11./19.11./28.11., alle 65 Fachpläne und 46 einschlägige Fachberichte; zusammen über 800 Einzelpunkte. Von den 33 Kandidaten sind heute 6 umgesetzt, 15 teilweise, 6 zurückgestellt, 5 offen und einer ersetzt; von K01–K20 sind 9 umgesetzt, 5 teilweise, 3 offen und 3 ersetzt.
2. **Die alten Listen überzeichnen die offene Arbeit.** Viele Ideen sind in anderer Form umgesetzt (Aktionsbereich statt Quick Replies, F2-Systemaktionen statt `full/panel`-Profilen, Kanon §1 ab .265 statt toleranter Sonderregeln, E-Waffenwerte .263 statt .195-Kalibrierung).
3. **Aus über 800 Rohpunkten bleibt ein Register von 56 offenen oder zurückgestellten Ideen** (§4), jede mit eindeutiger Kennung, Bedingung, Alias und Quelle. Dazu kommen 36 Einträge Entscheidungsgedächtnis (§5).
4. **11 Themen sind still verloren gegangen:** In 02/03/04/07 gibt es keinen sachlichen Hinweis mehr, nur noch historische Commits – darunter Kampf-Annäherung (.192), Chase-Abnahme, Preisbelege P1, Monster A2-4, Bogen-Gedächtnis, Combat-Extractor-lite und kausale Folgeaufträge.
5. **Kanonlücke gefunden:** Seit .269 berechnet PULSE außerhalb von Dungeons die Ereignischance additiv mit getrennten Zählbereichen (Nutzerentscheidung 29.11.2026). Kanon §8 nennt weiterhin nur die relative Serienformel von .162. Zwei am 07.11. ausdrücklich verworfene Varianten sind damit legitim, aber unvermerkt wieder eingeführt (§5.2).
6. **Links sind technisch gesund, Verweise nicht immer.** 400 Links in den Steuer- und Indexdateien zeigen auf vorhandene Dateien und Anker; alle Kanon-Commits außerhalb von main sind Vorfahren des Entwicklungsbranches. Semantisch verwaist ist Kanon §8 „Roadmap W5/W6/W7“.
7. **Kennungen kollidieren vielfach** (`K1`/`K01`, D1–D13 in fünf Bedeutungen, S1, F1, Pakete A–D, C1–C14, P1–P10). Das ist die Hauptursache dafür, dass Ideen nicht eindeutig zitierbar sind.
8. **Die 141 Einzelpunkte gab es im Repository nie.** Erhalten ist nur ein verdichteter Index (`5522d05`: „keine wortgetreue Abschrift“); die Bezeichnung in 04 sollte das sagen.
9. **Die Save-Entscheidung vom 30.11. verändert die Kosten-Nutzen-Lage von Legacy-Rückbau und Zustandsverdichtung**: Die Migrationssorge entfällt, aber 192 Ruleset-Weichen in 28 Dateien, vom C-Pfad mitbenutzte Altpfad-Module und bis zu 73 Testdateien mit Altformaten bleiben (§6.3).
10. **Empfehlung:** 04 zu einem kanonischen Register mit Entscheidungsgedächtnis umbauen (Variante P1), Kanon §8 nach Bestätigung nachziehen, eine Ein-Satz-Archivierungsregel in 01 aufnehmen und das Register in der User21-Auswertung als Zuordnungsanker nutzen – ohne daraus Patches abzuleiten (§8–§10).
11. **Zwei parallele H-Berichte kommen in der Sache zum selben Ergebnis**, verwenden aber andere Kennungen. Vor einer Übernahme eine Kennungsfamilie und einen Ablageort wählen, damit nicht drei Register entstehen (§12).

## 1. Auftrag, Basis und Methode

**Auftrag:** Forschungsthema H aus [07](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) mit Startpaket: historische Listen und Quellen systematisch klassifizieren, verworfene Entscheidungen und unerledigte Ideen mit Commit/Quelle kennzeichnen, kompakte aktuelle Übersicht plus Detailbelege, Vorschlag für die Ideenkatalogpflege. UI-I1–I8 und A–G bewahren.

| Referenz | Stand |
|---|---|
| Produktbasis .276 | `d2a4ba580d5c4f5113994746bf5f48b801e61443`, Engine `4.3.0-c.6.6.276`, nur als lokaler read-only Worktree gelesen |
| Entwicklungsbranch | `experiment/211-openrouter-helper-single-runner` = `572fc297`, unverändert |
| main | Beginn `f8a2047`; fremder README-Commit `3f74ac9` erhalten; Zwischensicherung H `d950439` |
| Historische Hauptquellen | 33 Kandidaten [`834fcd3`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · 141er-Index und K01–K20 [`0ebf449`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · Ideenarchiv §7a–7e [`7994fa4`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · Katalog 05.11. [`55d20ea`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/55d20eaf65f521a25ea3e85cfa3390e215270683/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · Katalog/Roadmap 19.–22.11. [`292a437`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · Roadmap 28.11. [`5138718`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md) · aktuelle 02/03/04/07 |

**Methode**

1. **Listenabgleich (selbst):** Jede Zeile der Altlisten gegen Kanon und .276-Code ([Beleg 01](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/01_ALTLISTEN_33_K20_141_GEGEN_276.md)). Codestatus durch gezielte Symbolsuche und Lesen der betroffenen Funktionen, nicht durch Tests.
2. **Fachplan- und Berichtssichtung:** Die rund 1,4 MB Fachpläne und die einschlägigen Fachberichte wurden in fünf parallelen, einmaligen Lesedurchgängen nach Entscheidungssprache ausgewertet; Zitate maschinell gegen die Quellen geprüft. Ich habe die Rohtabellen konsolidiert, die für Status oder Empfehlung tragenden Aussagen am Code nachgeprüft (13 Stichproben: eine Korrektur, zwei Präzisierungen; dazu eine eigene Korrektur zur Legacy-Messung) und fünf nicht zugeteilte Reviews selbst gesichtet ([Beleg 02](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md)). Keine Gegenprüfungskaskade.
3. **Kleine Gegenproben:** Offline-Linkcheck, Auffindbarkeitsprobe, Messung der Altformat-Pfade ([Beleg 03](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md)). Skripte in `werkzeuge/`, ohne Netzwerk außer einer read-only GitHub-API-Abfrage für Commits außerhalb von main.

**Nicht gemacht:** keine Tests, kein SillyTavern, keine Providerrequests, keine historischen Save-Läufe, keine Änderung an 02/03/04/07 oder am Produktbranch, kein neuer Remote-Branch.

**Grenzen:** Die 141 Einzelpunkte sind nicht überliefert; geprüft sind die Stichworte des Index. „Umgesetzt“ heißt „im Code/Kanon vorhanden“, nicht „im natürlichen Spiel bewährt“. Die Rohsichtungen sind Sichtung großer Dateien; wo ein Status nicht belegbar war, steht „ungeklärt“. Spielerwünsche aus den Feedbackdateien von User01–User20 sind hier nicht eigenständig inventarisiert, nur soweit sie in Fachplänen und Berichten wiederkehren; der parallele Bericht D deckt sie ab (§12).

## 2. Ist-Zustand des Ideen- und Entscheidungsgedächtnisses

### 2.1 Wo Ideen heute stehen

| Ort | Rolle laut [01](../01_ARBEITSWEISE_GPT_CODEX.md#dokumentation-nur-beim-etappenabschluss) | Tatsächlicher Inhalt zu historischen Ideen |
|---|---|---|
| 02 Kanon | Verbindliche Regeln; §10 unerwünschte Auswüchse | Allgemeine Verbote; konkrete verworfene Einzelideen (z. B. großes Arten-Bestiarium, Engine-Shop als Fallback) fehlen |
| 04 Ideenkatalog | Unpriorisierte Ideen und Entscheidungsspuren | 6 Themenzeilen, UI-I1–I8, eine vierzeilige Tabelle „Historische Ideen und Entscheidungsgedächtnis“ mit Archivlinks |
| 07 Roadmap | Künftige Fachrichtungen, Forschung A–H | Themenzeilen, Forschungsvorrat; die alten Kennungen W/Q/K/T stehen nicht mehr darin |
| `patch_plans_10b/README.md` | Fachplanarchiv | „Archivierung bedeutet nicht Verwerfung“; Restideen sollen in H abgeglichen werden |
| `recherche/archiv/README.md` | Forschungsarchiv | Register der Berichte, keine Statusführung |
| Historische Commits | Fest verlinkte Vorfassungen | Einzelideen, Aufwandsschätzungen, Gegenreviews |

### 2.2 Befunde

1. **Technisch intakt:** 400 geprüfte Links, 0 fehlende Dateien oder Anker. 20 Links zeigen auf 15 Commits außerhalb von main; alle existieren und sind Vorfahren von `experiment/211-openrouter-helper-single-runner`. Eine spätere Ablösung des .200-Branches durch einen Tag gefährdet sie nicht.
2. **Inhaltlich still verloren:** 11 Themen sind in den Steuerdateien nicht mehr auffindbar (§6.1).
3. **Mehrdeutige Kennungen:** Übersicht in [Beleg 02 §4](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md#4-begriffs--und-kennungskollisionen).
4. **Semantisch verwaiste Verweise:** Kanon §8 „[Roadmap W5/W6/W7]“ (07 enthält diese Kennungen nicht mehr); 04 nennt `0ebf449` „ursprüngliche 141-Punkte-Sammlung“.
5. **Kanon hinter einer Nutzerentscheidung zurück:** PULSE-Formel seit .269 (§5.2).
6. **Archivierung ohne Übertrag:** Keine Regel verlangt, Restpunkte eines archivierten Plans zu übertragen; „Archivierung bedeutet nicht Verwerfung“ ist dadurch nicht überprüfbar.

### 2.3 Statusbegriffe

| Begriff | Bedeutung in diesem Bericht |
|---|---|
| **umgesetzt** | im .276-Code bzw. Kanon vorhanden (mit Build); natürliche Spielqualität nicht mitbehauptet |
| **teilweise** | Kern vorhanden, benannter Rest offen |
| **offen** | weder umgesetzt noch zurückgestellt noch verworfen; Kandidat ohne Bedingung |
| **zurückgestellt** | ausdrücklich vertagt, meist mit Bedingung (Messung, natürlicher Test, eigene Freigabe) |
| **verworfen** | ausdrücklich abgelehnt (Nutzer, Kanon oder beschlossener Fachplan) |
| **ersetzt** | durch eine andere, umgesetzte Lösung abgelöst |
| **ungeklärt** | Status mit den Quellen nicht belegbar |

## 3. Bilanz der historischen Listen

| Liste | umgesetzt | teilweise | offen | zurückgestellt | ersetzt | verworfen | ungeklärt | Beleg |
|---|---:|---:|---:|---:|---:|---:|---:|---|
| 33 Kandidaten (04.11.) | 6 | 15 | 5 | 6 | 1 | – | – | [01 §1](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/01_ALTLISTEN_33_K20_141_GEGEN_276.md#1-die-33-historischen-kandidaten-wqkt) |
| K01–K20 (21.10.) | 9 | 5 | 3 | – | 3 | – | – | [01 §2](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/01_ALTLISTEN_33_K20_141_GEGEN_276.md#2-die-20-konkreten-kandidaten-k01k20-21102026) |
| 141er-Index (73 Stichwortzeilen) | 39 | 19 | 6 | 1 | 2 (darunter #71) | 2 (Traglast/Hunger/Haltbarkeit/Drehbuch; Temperamentmaschine) | 4 | [01 §3](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/01_ALTLISTEN_33_K20_141_GEGEN_276.md#3-der-verdichtete-141-punkte-index-punktbereiche) |
| Fachpläne und Berichte (808 Rohpunkte) | 97 | 32 | 187 | 133 | 53 | 261 | 44 | [02 §1](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md#1-umfang-der-sichtung) |

Die Rohpunktzahlen zählen überwiegend den Status **laut Quelle**; viele damals „offene“ Punkte sind inzwischen erledigt. Nach Abgleich, Deduplizierung und Abzug des Erledigten ergibt sich das Register in §4.

## 4. Kompakte aktuelle Übersicht: offene und zurückgestellte Ideen

**Vorschlag für ein kanonisches Register, keine Freigabe.** Eine Zeile je Idee; alte Kennungen bleiben als Alias suchbar. Kennung `IK-<Bereich><Nr>` nach dem Forschungsvorrat (A UI, B Welt/PULSE, C NPC, D Abenteuer, E Progression/Kampf/Wirtschaft, F Technik/Performance, G Explorativ/Monster). **„still verloren“** = heute in 02/03/04/07 nicht auffindbar. Zuordnung der Rohpunkte: [Beleg 02 §3](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md#3-zuordnung-der-noch-offenen-rohpunkte-zum-register).

### A – Bedienung jenseits von UI-I1–I8

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-A01 | Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ statt Repairrunden; nachträgliches Ortswahlfeld, wenn nur `arrive` fehlt | offen (durch Kanon §1 ab .265 und Claim + State .252 entschärft) | Nur bei Reibung in User21 | .200-Zielbild; [Analyse .200](ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md) |
| IK-A02 | Sichtbare Swipe-Semantik („anders erzählen“ vs. „letzte Antwort ersetzen“) und Maß der Swipe-Freiheit | offen (Nutzerentscheidung) | Forschung A | Analyse .200 |
| IK-A03 | Bedien- und Hostoptionen: Kampf als Vorrang-Panel (F3 b), Touch/Smartphone (F11), ST-MessageFormatter/Popup-API/Timelines, lokale Character Expressions, mehrere schreibende Clients | zurückgestellt | Nach User21 | [UI-Entscheidungsvorlage](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md); [ST/HUD-Analyse](ST_UI_HUD_REISEN_ANALYSE_20261129.md) |
| IK-A04 | Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail, Abschnitte zusammenfassen, vereinfachtes Ortsmodell als Reserve) | zurückgestellt | Nur bei Spielbefund | Analyse .200; Fachplan C Variante E |
| IK-A05 | Weitere Routineautonomie: Mitgehen in Nebenräume, erzählte Ankunft ohne `arrive`, nichtmechanische Fakten ohne Wortlautbeweis | teilweise (Kanon §1 ab .265 für Reisen) | Nutzerentscheidung | Analyse .200; .265 |

UI-I1–I8 bleiben wortgleich ([04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026)); E11, G1, R3a, R3 C2–C14 und R4 N1–N22 bleiben in 03 bzw. [Abnahme .276 §6](AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte). Ältere Vorläufer: UI-I2, I3, I6, I7 haben klare, I1 und I8 schwache, I4 keine ([Rohsichtung 4 §4.2](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/rohsichtung/4_hud_spielfluss.md#42-ältere-ideen-und-ihre-ui-i-nummer)).

### B – Lebendige Welt und PULSE

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-B01 | PULSE Paket D: Abklingzeit und Häufung, Stadt-`danger` nachts, Reset nach schwerem Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“, PULSE-Fenster auf dem kombinierten Rückweg (F1 b) | zurückgestellt | Natürliche Daten (User21), Forschung B; .269 hat die Formel bereits außerhalb von D geändert | W5-D; Kanon §8 [GEPLANT]; [PULSE-Plan](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md) §6/§10 |
| IK-B02 | Bekannte NPCs in passenden PULSE-Fenstern bevorzugen; persönliche Gespräche weich schützen | offen (zwei Nutzerentscheidungen) | Forschung B/C | [Tiefenanalyse 15.11.](PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md) §10 |
| IK-B03 | NPC- und Fraktionsuhren (≈ 3 je Region, nur kleine engine-eigene Folgen) | offen | Forschung B; dasselbe Feld wie IK-C02 | W8; [Recherche 28.10.](AI_RPG_RECHERCHE_20261028.md#42-npc--und-fraktionsuhren) §4.2 |
| IK-B04 | Wissens- und Gerüchteverbreitung außerhalb der Szene | teilweise (`told/rumor/inferred`, `delta.js:581–610`) | Forschung B/C | W9; Recherche §4.3 |
| IK-B05 | Story Sifting als einzelner Erzählhinweis aus echten Events | offen | Forschung B | W10; Recherche §4.5 |
| IK-B06 | Tagesroutinen wiederkehrender Stadtfiguren, nur als Hinweis | zurückgestellt | Tagespläne als Zustand verworfen | W3-Rest; 141er 57–70 |
| IK-B07 | Unterwegs: Routenbewertung/Gefahrenkarte, Vorsicht beim Lagern (Wache, verstecktes Lager), Rast am Reichs-Halt | offen / zurückgestellt | Braucht kanonische Geografie | [Abnahme .269](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md); Recherche §4.1 |
| IK-B08 | Wiederkehrende Abenteurergruppen außerhalb von Dungeons | offen | Forschung B/G | 141er 57–70; Dungeon-Gruppen umgesetzt (`living.js:414`) |
| IK-B09 | Wetter und Ressourcen als PULSE-Modifikatoren | zurückgestellt | „jetzt nicht begründet“ | Tiefenanalyse §2 |
| IK-B10 | Städte-Grundgerüst nach Siedlungsgröße / Stadtgenerator | teilweise (Gewerbe je Siedlungsgröße, `settlement.js`) | Forschung B | Gesamtarchitektur .261 |

### C – NPC-Tiefe und Beziehungen

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-C01 | E4: automatische Salienz, optionale Markierung `#npc pin`, Haltung mit Begründung, Sichtbarkeit von Haltung | zurückgestellt | Natürliche E2/E3-Evidenz; kein Punktesystem | E4; W2-Rest; [NPC-Fachplan](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md) D7; „NPC-Favoriten“ |
| IK-C02 | E5: begrenzte Eigeninitiative und Agenden mit kleinen Folgen | zurückgestellt | Keine Tick-Agenten | E5; W4 |
| IK-C03 | Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen | zurückgestellt | Nur bei gemessenem Bedarf | Recherche §4.4; **still verloren** |
| IK-C04 | Reichweite von Flirt/Romantik; bewusstes Verblassen unwichtiger Momente | offen | Nutzerentscheidung bei Bedarf | [NPC-Kontinuitätsanalyse](NPC_KONTINUITAET_ANALYSE_20261104.md) §7 |
| IK-C05 | NPC-Entwicklung: eigene Lernvorhaben, Annahme späterer Klassen-/Passive-Angebote, Rare+-Wachstum | zurückgestellt | Forschung C/E | [Party-Fachplan](../patch_plans_10b/FACHPLAN_PARTY_SYSTEM.md); Roadmap 22.11.; **still verloren** |
| IK-C06 | Kontinuitäts-Restfälle P3: belegfreier `enter`-Pfad (D12), Teillieferung `relevant` (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), getrennter Verbündeter nach Sichtverlust | offen (Beobachtung) | Nur bei natürlichem Befund | NPC-Fachplan §13; [Kontinuitätsaudit](NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md) |
| IK-C07 | Korrektur des NPC-Gedächtnisses durch den Spieler als protokollierte Operation | zurückgestellt | UI-I3 deckt nur Lesen ab | Analyse .200 |

### D – Abenteuer und Quests

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-D01 | Delivery/Escort-Angebote gezielt reaktivieren | zurückgestellt (ruhend, Code erhalten; `runtime.js:778`) | Forschung D | Q7; Kanon §0/§6 |
| IK-D02 | Weitere Zielfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung), Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege | offen | Forschung D | Q6; K07; 141er 29–43 |
| IK-D03 | Überlappende Jagden und Spezialziele ohne Doppelcredit | zurückgestellt | Kanon §6 „vorerst keine“ | Q8; Ideenarchiv §7e |
| IK-D04 | Dungeonvielfalt: Varianten, Resetvarianten, seltene Ereignisse, Hort-/Schatzkammerabschnitt, Bossstärke, weitere E-Etagen (Glassmere) | offen | Forschung D/G; Verzweigungen widersprechen Kanon §7 D1a | Q9; [Bossloot-Fachplan](../patch_plans_10b/FACHPLAN_BOSSLOOT_BESONDERE_BELOHNUNGEN.md) Var. C |
| IK-D05 | Board mit Weltbezug: kausale Folgeaufträge, regionale Identität, Gerüchte als Anlass, Board beim Eintreffen, Prosa wiederholt Boardkarte | offen | Forschung D | 141er 29–43; 04 „Gildenboard“; Folgeaufträge **still verloren** |

### E – Progression, Kampf und Wirtschaft

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-E01 | D-Rang und höher (B+-Budgets, Materialfaktor, D-Waffen ≈ ×1,4, Wirtschaft ≈ ×2,5) und E-Reste (Skill-Rang S-B, Rare Defense, E-Einstiegsorte, Begleiterwachstum, natürlich ungeprüfte E-Pfade) | zurückgestellt / Beobachtung | E-Spielerfahrung; Forschung E | K9; [E-Entscheidungen](AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md); [E–S-Weltmodell](AVERETH_261_E_BIS_S_BALANCE_WELTMODELL_CLAUDE.md) |
| IK-E02 | Kampf-Annäherung: A Entscheidungskarte „reicht nicht“, B Teilbewegung außerhalb des Kampfes, C Konter-/Lauerangriff | offen (A, B) / zurückgestellt (C) | Nur bei Spielreibung | [Fachplan .192](../patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md); **still verloren** |
| IK-E03 | Aktionsökonomie: Flucht plus defensive Nebenaktion, volle Ambush-Phase, First-Strike-Regeln, ortsgebundene Deckung als PC-Minor, spätere Minor-Skills, schnellerer Nahkampf | zurückgestellt | Eigene Nutzerentscheidung | [Main/Minor-Fachplan](../patch_plans_10b/PATCH_COMBAT_MAIN_MINOR_ACTIONS.md); [Fachplan .208](../patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) |
| IK-E04 | Balance-Messpunkte: Fluchtmalus −10 → −5 je Verfolger (`combat.js:1350`), Sidestep-Dominanz, Obergrenze gestapelter Abwehr, Evasive/Quickstep/Blink, Solo-Aktionsverhältnis, Basis-5-Erststart, Simulator mit Fluchtstrategien | offen (nur bei Messbefund) | Forschung E | [Kampfwerte-Plan](../patch_plans_10b/PATCH_KAMPFWERTE_GRUPPEN_FLUCHT.md); [Vergleich .208](AVERETH_208_MAJOR_MINOR_RPG_VERGLEICH_BALANCE_2026-11-24.md) |
| IK-E05 | Summons/Begleiterwesen (ein Wesen, Befehl = Minor) | zurückgestellt | Eigener Fachplan | K6; Recherche §4.7 |
| IK-E06 | Erweiterte AoE (Mehrband, Sektor, Geometrie) | zurückgestellt | Nur bei Bedarf | K7; Ideenarchiv §7d |
| IK-E07 | World-Skills mit typisierten Weltwirkungen; Aspekte mit Enginewirkung | teilweise (`ability_world` mit Kosten und d100, `combat.js:783`) | Forschung E/G | K5; K14/K16; Recherche §4.6 |
| IK-E08 | Chase/Flucht: natürliche End-to-End-Abnahme, C0 nur bei Befund, C1–C3 als Optionen | offen | In User21 beobachten | Q4; [Chase-Fachplan](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2482da2cbbd13c0172edc1e9de33deafc838b9ba/avereth-engine/docs/PATCH10B_CHASE_ESCAPE_PACING_CANDIDATE.md); **still verloren** |
| IK-E09 | Kapitulation/Verhandlung: Zusatz- bzw. Verhandlungswurf, Verhandlung mit Monstern (an IK-G01 gebunden), mehrstufige Abreden | zurückgestellt | Natürliche Erfahrung | 04 „Zusatzwurf“; [Surrender .214](AVERETH_214_SURRENDER_COMBAT_NEGOTIATION.md) |
| IK-E10 | Engine-Shop als Alternativentwurf (D1–D6), Standardsortiment, Engine-Ankauf von Standardloot, Standardpreise für Zimmer/Mahlzeiten (E-5), Angebotsvarianten und -gültigkeit | zurückgestellt | Nutzerentscheidung; nie als Fallback | Q1; [Fachplan Engine-Shops](../patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md) |
| IK-E11 | Zahlung/Handel – Restregeln und Bedienung: `pay` ohne Verbliste für enginebepreiste Verpflichtung (E-2), Schlaf nur mit Buchung (E-4), Preisbelege P1a–e/P1g und Rabattsperre (`trade.js:123–124`), Rückbau der Zahlungs-Verblisten, `#pay` mit Empfänger/Betrag, `#buy`, Ausgabengrenze, „Verhandeln“ mit HUD-Teilmengen (`ui_trade.js:49`), Rest eines Angebots, Warenkorb über Angebote | offen / zurückgestellt | Nur bei Handelsreibung in User21 | Stabilisierung .185 Z4/Z5; [Architekturaudit](ARCHITEKTUR_AUDIT_10B_FABLE.md) §13; [Opus-Gegenreview](ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md) §5.3; P1 **still verloren** |
| IK-E12 | Bossloot-Erweiterungen: Passive Stone (E+), höherer Rang, Unikate mit Effekten, menschliche Elite, Tatenbuch-Belege, Handwerk mit Trophäen | zurückgestellt | Eigener E+-Fachplan | [Bossloot U1–U11](../patch_plans_10b/GEGENREVIEW_BOSSLOOT_GPT_ENTSCHEIDUNGEN_2026-11-15.md) |

### F – Technik und Performance

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-F01 | Gegner-/Zustandsverdichtung (Lebenszyklus, kompakte Tatenbuchzählung, Bossnachweise) | zurückgestellt | Gemessenes Wachstum; Migrationssorge seit 30.11. entfallen | T2; Ideenarchiv §7c |
| IK-F02 | Altpfad-Rückbau: Privatquest-Wege (B2), V3/V4-A/Ruleset 1, Pfad A (E), unerreichbare Altpfade konstant auflösen | offen | Nutzungskarte, Testfixtures, Kanon §0 | T3; [Architekturplan .126](../patch_plans_10b/PATCH_ARCHITEKTUR_126_KONSOLIDIERT.md); **still verloren** |
| IK-F03 | Combat-Extractor-lite als A/B-Experiment | offen (Experiment) | Forschung F | K18; **still verloren** |
| IK-F04 | Kontext- und Tokenökonomie: T7, Kontextverdichtung, Promptwachstum, NPC-Memory-Kompression, Laufzeithebel, Retrieval-Caching | zurückgestellt | Forschung F | T1-Rest; [T7](USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md) |
| IK-F05 | Board-/Angebots-Fastpath (erneutes Lesen ohne Erzählung, `shop.read`), Extractor-Skip per Selbstauskunft | teilweise | Forschung F | Q2; K01; [Board-/Offertenplan](../patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md) |
| IK-F06 | Kennzahlen ohne LLM: „unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je ausgeführter Handlung, Panelnutzung vs. Freitext | offen | Vor der User21-Auswertung nützlich | T4; Recherche §4.8/§4.9 |
| IK-F07 | Objektidentität bei Rückgabe abgegebener Gegenstände (Batch28) | ungeklärt | Testfall in einem natürlichen Lauf | [Roadmap 04.11. §1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md#1-ausgangspunkt-teilabnahme-und-menschliche-testkampagne); **still verloren** |
| IK-F08 | Architektur-Restarbeiten: Entflechtung `world.js` (4 168 Zeilen, 80× `cPath`), Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Skalierungstest des Katalogs, Invarianten-Prüfer ausbauen | zurückgestellt | Forschung F | [Gesamtarchitektur .261](AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md) |
| IK-F09 | Validierungs-/Autoritätsreste: Agency-Sprachregeln nach T2-Messung (P6), Party-Rückübersetzung (P7), P9b, P10, Angriffsautorität als Quellentabelle, `owner`-Feld, gemeinsamer Ablehnungsvertrag, eine Ankunftsantwort je Schritt (A4) | zurückgestellt | Forschung F | [Validierung .251](AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md); Architekturaudit |
| IK-F10 | Modell-/Schema-Experimente: kleineres Planner-Modell, kleines Ausgabeschema/Tool Calling, dynamische Enums, X-Antwortlänge/Reasoning | offen | Forschung F | Gesamtarchitektur .261 D1; [.203-Recherche](AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md) |
| IK-F11 | Technik-Beobachtungsfälle (nur bei Wiederholung): eng gehaltene Parser (Mahlzeit, Suchsplit, bezahlte Arbeit), Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner `no_result`, Mehrziel-Erzählerausnahme (`envelope.js:173`) | offen (Beobachtung) | Kein Vorabpatch | Diverse Reviews ([Beleg 02 §5](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/02_FACHPLAENE_RESTIDEEN.md#5-eigene-sichtung-der-fünf-nicht-zugeteilten-produktdiff-reviews)) |

### G – Explorative Spielideen und Monster

| ID | Idee | Status .276 | Bedingung / nächster Schritt | Alias und Hauptquellen |
|---|---|---|---|---|
| IK-G01 | Monster-Sapienz mit Beleg, Lageanlässe, Populationen ohne Simulation, sapiente Anführer, Monsterkulturen | teilweise (Populationen .132; Kreaturen stets `sapient: false`, `combat.js:88`) | Forschung G; Nutzerentscheidungen der Monsteranalyse §7 | K3; [Monsteranalyse](MONSTERDESIGN_ANALYSE_20261028.md) Paket C |
| IK-G02 | Ausführbare Signaturen: Gift/Blutung, angekündigter Atem, Resistenz/Schwäche, Flug, Rudeltaktik, Bossphasen, Boss-Zusatzaktionen, Gefahr über Artwissen | offen | Zuerst ein konterbarer Signaturtyp | K4; K17; Monsteranalyse Paket B |
| IK-G03 | Explorationsbeute und Funde außerhalb von Kämpfen, Campfunde L2, Vorräte erneuern, Raumspuren-Erinnerung | zurückgestellt | Forschung G | Q4-Teil; K13; [USER07 C](../patch_plans_10b/USER07_C_CAMPAUSSTATTUNG_UND_SUCHE.md) |
| IK-G04 | Stealth S2 (heimliche Suche/TAKE), leises Überwinden von Hindernissen | zurückgestellt (`planner.js:86` verbietet `manner` dort) | Eigene Freigabe | [Stealth-Fachplan](../patch_plans_10b/PATCH_STEALTH_ACTION_MANNER.md) |
| IK-G05 | Monster-Restpunkte: Ausrüstung in DUNGEON AHEAD (A2-4), Kreatur-Fernkampf (D2), Artkonsistenz (A3), Elite-Text ohne Mechanik (A4, `monsters.json:546`), Entwaffnen | zurückgestellt / offen | Forschung G | [Monster-A1/A2-Fachplan](../patch_plans_10b/FACHPLAN_MONSTER_ANATOMIE_LOOT_A1_A2.md); **still verloren** |
| IK-G06 | Naturgefahren und große Stürze mit vorher erkennbarem Risiko | zurückgestellt | Forschung G | Fachplan .208 |

## 5. Entscheidungsgedächtnis

### 5.1 Verworfene und ersetzte Ansätze

Eine Zeile je Entscheidung oder Gruppe; die Einzelbelege mit Zitat stehen jeweils in Abschnitt 2 der Rohsichtungen. **Kein stilles Reaktivieren:** Ein Eintrag kann nur durch ausdrückliche Nutzerentscheidung wieder aufleben (siehe §5.2).

| ID | Ansatz | Art | Quelle | Heute gültige Linie |
|---|---|---|---|---|
| EV-01 | Umbau der Startklassen (historischer Punkt #71) | 21.10. verworfen, am 22.10. durch die Patch-9-Entscheidung **umgekehrt** (§5.2) | [`91d2f47`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/91d2f47f8a74e5cc3065445c81f78b5f272a4745); 33er-Liste und 141er-Index führen fälschlich weiter „verworfen“ | Warrior/Mage/Rogue seit .33–.35 (Kanon §8) |
| EV-02 | Harte Traglast, Waffenhaltbarkeit, Hunger/Durst | verworfen | 141er 118–130; Kanon §4/§10 | Pouch als Komfortinventar |
| EV-03 | Geskriptete Kampagne, Pflicht-Hauptquest, feste Questketten, starres Dungeon-Drehbuch | verworfen | 141er 118–130; Kanon §7/§10 | Lokale Konflikte, kein Drehbuch |
| EV-04 | Feste spätere Skill-/Klassenbäume | verworfen | [07 auf `834fcd3` §4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md#bewusst-nicht-erneut-als-offene-neue-ideen-aufführen) | Organische Entwicklung |
| EV-05 | Starrer Narrator-Längen-Cap (150 Wörter) | verworfen | `0ebf449` §4.2 | Richtwerte |
| EV-06 | Persistentes `turn.mode` / großes Router-Framework | ersetzt | `0ebf449` §2 | Panels `llm:null`, F2-Systemaktionen |
| EV-07 | Gegnerabsicht jeden Zug anzeigen (Großumbau) | verworfen | `0ebf449` §4.2 | Nur starke Angriffe telegraphieren (IK-G02) |
| EV-08 | Kostenlose Rettung bei PC-Tod; Knopf ohne Funktion | verworfen | `0ebf449` §4.2 | Systemkarte, Swipe |
| EV-09 | Persistenter replay-riskanter Fold-Cache | verworfen | `0ebf449` §4.2 | – |
| EV-10 | Combat-Extractor-lite per Dialog-/Großbuchstabenheuristik | verworfen (Methode) | `0ebf449` §4.2 | Falls je, aus autorisierten Aktionen (IK-F03) |
| EV-11 | Vektordatenbank als Pflicht, ST-Memory-Erweiterungen, dauerlaufende Multi-Agent-LLMs, Prüfer-LLM, zweite NPC-Datenbank | verworfen | [Recherche 28.10. §5](AI_RPG_RECHERCHE_20261028.md); NPC-Analysen (fünffach bestätigt) | Avereth-eigene Persistenz |
| EV-12 | Zeitexpositions-/Hybridauslöser; λ je Minute; feste Begegnungsgarantie | verworfen (Nutzer 04.11.) | 07 auf `834fcd3`; PULSE-Fachplan | Nachrichtenbasiertes PULSE |
| EV-13 | Eigener ROAD-AHEAD-Encounterwurf (`roadLine()`) | ersetzt | 07 auf `834fcd3` W5/W6 | Ein PULSE-Fenster je Zug |
| EV-14 | Engine-Shop als Notfallback; eigene `state.shops`-Bank; Katalog neben verbindlicher Prosa; Tagesauffüllung | verworfen | Fachplan Engine-Shops; Katalog 05.11. | Allenfalls Alternativentwurf (IK-E10) |
| EV-15 | Beziehungs-/Temperamentpunkte, Flirtpunkte, Romanzenmechanik, Startanker | verworfen | Kanon §3 (E3); NPC-Fachplan | Wenige belegte Anker |
| EV-16 | Formale Privatquests für Hilfe und Absprachen | verworfen | Kanon §6; .221 | Nur Gildenquests formal |
| EV-17 | Trophäen/Beweisabgaben, Pflichtmenüs, Pflicht-Continues, Autopilot-PC-Handlungen | verworfen | Kanon §1/§4/§10 | – |
| EV-18 | NPC-/Monster-/Boardskalierung nach PC-Level | verworfen | Kanon §5/§10; Fachplan .126 | Stärke folgt Ort/Population |
| EV-19 | Zweite Zustands-/Dossier-/Finanzbank, Zahlungsledger, Datenbank statt Event-Sourcing | verworfen | Kanon §2/§10; Finanzpläne; Architekturberichte | Fold aus dem Eventlog |
| EV-20 | User15-D2 (Kostenänderung P2/Basic Attack) | verworfen | Kanon „Reise und Skillfortschritt ab .219“ | – |
| EV-21 | Gen4/Resolver, dynamische GM-Alpha, B/C1, Hybrid B/C1, Planner abschaffen, Rollen zusammenlegen | ersetzt/archiviert | [Experimentarchiv](ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md); [Redesign-Entscheidung](ARCHITEKTUR_AUDIT_REDESIGN_ENTSCHEIDUNG_2026-11-16.md) | V4-C mit .251/.252 |
| EV-22 | ST Quick Replies als Frontend | ersetzt | K20 | Eigener Aktionsbereich |
| EV-23 | Teleport-Schnellreise, globaler GO-Zwang, Auto-Ankunft | verworfen | `0ebf449` §6; Kanon §7 | `#go`, kompakte bekannte Wege |
| EV-24 | Globale Temperamentmaschine | verworfen | 141er 57–70; Kanon §10 | Temperament als Neigung |
| EV-25 | Zahlungen: Bagatellschwelle (≤ 10 cp / 10 %), „alles bestätigen“, Bestätigung per Worten oder zweitem `pay`, Geschenkdeckel, Betragsduplikatsperre, weitere Verbmuster | verworfen | [Finanzvereinfachung](../patch_plans_10b/PATCH_FINANCE_SIMPLIFICATION.md); Zahlungskonsolidierung | Natives `#pay <ID>` (.144) |
| EV-26 | Preise aus Prosa errechnen (Bündel/Stück, Teilpreise), Spieler überstimmt fehlende NPC-Zusage, Ankauf über `value_cp` | verworfen | Finanzpläne .141–.144 | Endsumme für das Los (Kanon §2) |
| EV-27 | Kredit, Bank, Verrechnung, Tausch, NPC-Geldbörsen, Marktsimulation als Reparatur | verworfen | Finanzvereinfachung §3 | – |
| EV-28 | Kampf: Main + Minor + Gratisschritt, Main→Minor-Tausch, Aktionsart aus Tags/LLM, AP-Pool/Geländesystem, Teilbuchung der Annäherung, Prozent-Siegchancen, garantierte Flucht | verworfen | Main/Minor-Fachplan; Fachplan .192; Rohsichtung 2 §2 | Kanon §5 |
| EV-29 | Stealth: Dauerstealth, Vorbuchung, Geräuschsystem, `manner` für beliebige Handlungen | verworfen | Stealth-Fachplan | S1 eng; S2 offen (IK-G04) |
| EV-30 | Monster/Beute: Lootbox-Mechanik, großes Arten-Bestiarium (M-A), LLM-Statblock, Ökosimulation, Moralzahl, Nemesis, Dropratenänderung | verworfen | Monsteranalyse; Bossloot-Fachplan | Ankermodell; UI-I4 ist **keine** Artendatenbank |
| EV-31 | Party: Verträge reparieren, Default-Ja/Nein, XP an Anwesende, Lohn nur an Auftragnehmer, Gruppeninventar, Loyalitätsdatenbank, Agency lockern | verworfen | Party-Fachplan; Party-Gegenreview .235 | Kanon „Dauerhafte Party“ |
| EV-32 | PULSE-Details: Wurf in `playerTurnV4`, eigener Wandergegner-Spawner, wandernder Guard, Rast voll buchen und zurücknehmen, Commit nach Extraktion, Takt 5–8 Nachrichten, Chancen nach Modellurteil | verworfen | PULSE-Pläne; Tiefenanalyse | Kanon §8 |
| EV-33 | Welt: Wissensstufen-Abstieg, erfundene Verfälschungen, globaler Ruf, Uhr als Drehbuch, Sifting-Treffer buchen, LLM-Bewerter als Abnahmekriterium, Tagespläne als Zustand | verworfen | Recherche 28.10.; NPC-Analysen | IK-B03–B06 nur in dieser Grenze |
| EV-34 | Reise/Ankunft: Vorabankunft/„Engine bucht zuerst“, Beweislastumkehr, bedingtes Mitgehen, automatische Neuerzeugung, Seitenkammern | verworfen (Nutzer 14.11./29.11.) | Ortsfachpläne A–C; [Phase 1](AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md); [G2/G3](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md) | Kanon §2, §7 |
| EV-35 | Bedienung .200: isolierter Skill-Button, Menüs je Halbsatz, Sequenzeditoren, Pflichtcheckbox, Layout B, typisierter Gesprächsbefehl, räumliche Dungeonkarte, Lernen als Systemaktion, TTS, Bildgenerierung, Zeitreise-/Reroll-Editor | verworfen | Analyse .200; UI-Masterplan; F1–F12 | Layout A, Aktionsbereich |
| EV-36 | Technik: pauschal höheres Tokenbudget, Auto-Respawn, automatische Reparatur alter Saves, reichsweites Kill-Zählen, X parallel oder auslassen, Selbsthosting | verworfen | Diverse; Rohsichtungen 1 und 5 §2 | Keine Migrationspflicht (Kanon §0) |

### 5.2 Entscheidungsumkehr und Kanonlücken

| Thema | Früher | Später | Kanon nachgezogen? |
|---|---|---|---|
| **PULSE-Fehlwurfserie** | 07.11.: relative, globale Serie; getrennte Zähler und absoluter Bonus ausdrücklich verworfen ([PULSE-Plan §2 D](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md)) | .269, Nutzerentscheidung 29.11.: additiv mit Kappe, drei Zählbereiche, Tageszuschlag nur Reise/Wildnis (`rules.json` `pulse.additive`) | **nein** – Kanon §8 nennt nur die Formel von .162 |
| Startklassen (#71) | 21.10.: isolierte Katalogidee „ignorieren“ | 22.10.: Nutzerentscheidung zu Patch 9, drei Startklassen Warrior/Mage/Rogue, .33–.35 umgesetzt | ja (§8); aber 33er-Liste (04.11.) und 141er-Index nennen #71 weiter „ausdrücklich verworfen“ |
| Main/Minor | Im .200-HUD-Plan ausgeklammert | .208 umgesetzt | ja (§5) |
| Fallen auf dem Weg | Patch 7: erste Falle stoppt | D9 ab .271 | ja (§7) |
| PC-Levelwachstum | 5 + 2 Favored | 5 + 0 ab .195 | ja (§5) |
| Delivery/Escort | aktive Angebote | ruhend | ja (§0/§6) |
| ROAD AHEAD | eigenes Feature K12 | in PULSE aufgegangen | ja (§8) |
| Quick Replies (K20) | geplant | eigener Aktionsbereich | ja (§9) |
| Steigende Ereignischance | im W5/W6-Plan abgelehnt | Nutzerwunsch, .162 umgesetzt | ja (§8) |

**Vorgeschlagener Kanonsatz für §8 (nur nach Bestätigung, gibt die Entscheidung vom 29.11. wieder):**

> **[VERBINDLICH seit .269 · Nutzerentscheidung 29.11.2026] Ereignischance außerhalb von Dungeons.** Additiv und gedeckelt: Grundwert 3 % plus Rahmen (Innenraum 0, Straße 2, Reise 7, Wildnis 12), bei Reise und Wildnis zusätzlich Abend 2 oder Nacht 5, plus 1 je echtem Fehlwurf (höchstens 10), Kappe 40 %. Fehlwürfe zählen getrennt nach Bereich (draußen: Reise und Wildnis; Siedlung: Straße und Innenraum; Dungeon); ein offenes Fenster setzt nur den Zähler seines Bereichs zurück. Im Dungeon gelten Tabelle und relative Serienformel von Paket A unverändert. [Abnahme .269](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md)

(In 02 lautet der Linkpfad `recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md`.)

## 6. Neue Erkenntnisse und Querbezüge

### 6.1 Still verlorene Themen

| Thema | Register |
|---|---|
| Bogen-Gedächtnis | IK-C03 |
| Chase/Flucht-Abnahme | IK-E08 |
| Combat-Extractor-lite | IK-F03 |
| Kampf-Annäherung (.192) | IK-E02 |
| Altpfad-Rückbau B2/E | IK-F02 |
| Monster A2-4 und Restpunkte | IK-G05 |
| Preisbelege P1a–e/P1g, Rabattsperre | IK-E11 |
| Batch28-Objektidentität | IK-F07 |
| NPC-Entwicklung / Rare+ | IK-C05 |
| Kausale Folgeaufträge | IK-D05 |
| Gen4/Resolver/GM-Alternativen (abgeschlossen) | EV-21 |

Drei weitere nicht auffindbare Themen sind sachlich erledigt: tolerantere Reisefolgen (Kanon §1 ab .265), die .195-Ausrüstungskalibrierung (F-fine-Schild .198, E-Waffen 20/25/31 aus .263) und #71 (drei Startklassen seit Patch 9; siehe §5.2). [Beleg 03 §2](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md#2-auffindbarkeit-offener-historischer-ideen)

### 6.2 Offene Ideen, die an Kanonregeln stoßen

| Idee | Konflikt | Folge |
|---|---|---|
| Neue Dungeonverzweigungen (Analyse .200, IK-D04) | Kanon §7 D1a „Keine Abzweige“, D1b | Nur mit ausdrücklicher Kanonänderung |
| Tagesroutinen (IK-B06) | „Tagespläne als Zustand“ verworfen (EV-33) | Nur als Hinweis, nicht als Zustand |
| Bestiarium (UI-I4) | „großes Bestiarium (M-A)“ abgelehnt (EV-30) | Kein echter Konflikt; UI-I4 als Spieleransicht klarstellen |
| Engine-Shop (IK-E10) | Kanon §2: Alternativentwurf, kein Fallback | Nur als Alternativdesign mit Entscheidung |
| Erzählte Ankunft ohne `arrive` (IK-A05) | Kanon §2 Ankunftsregel; „Engine bucht zuerst“ am 29.11. verworfen | Nur innerhalb von Kanon §1 (.265) |

### 6.3 Save-Entscheidung, Legacy-Rückbau und Verdichtung

Die Migrationsfrage war 28.10. der Hauptvorbehalt gegen Zustandsverdichtung (IK-F01) und 30.10. gegen den Altpfad-Rückbau (IK-F02). Seit 30.11. besteht keine Migrationspflicht mehr. Die Messung zeigt aber den verbleibenden Aufwand: 192 Ruleset-Weichen in 28 Quelldateien, 80 `cPath`-Weichen in `world.js`, bis zu 73 von 356 Testdateien mit Altformat-Markern – und die Module mit Altpfad-Herkunft (`interpret.js`, `intent.js`, `ir.js`, `private_jobs.js`) werden vom aktiven C-Pfad mitbenutzt. Ein Rückbau ist deshalb Entflechtung, kein Löschen von Dateien. Die Entscheidung macht beide Vorhaben **möglich, nicht billig**; Kanon §0 („gemeinsam genutzte Funktionen nicht als vermeintlichen Legacy-Code entfernen“) und die Pflicht, sinnvolle Mechanik-Regressionstests zu erhalten, bleiben die eigentlichen Grenzen. [Beleg 03 §3](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md#3-umfang-der-altformat-pfade-im-produktcode-276)

### 6.4 Zuordnung zum Forschungsvorrat A–G

Alle 56 Registereinträge passen in A–G. Zwei Lücken in der Beschreibung des Vorrats: **Kampfmechanik** (IK-E02–E06, E08) wird in E nur indirekt („Monster-/Dungeon-Skalierung“) und **Handel/Zahlung** (IK-E10/E11) nur als „Wirtschaft“ genannt. Beide sind beim späteren Zuschnitt eines E-Auftrags ausdrücklich ein- oder auszuschließen.

### 6.5 Register als Anker für die User21-Auswertung

Die Einträge mit natürlicher Prüfbedingung eignen sich, User21-Beobachtungen ohne neue Ideenliste zuzuordnen:

| Beobachtung im Spiel | Registereintrag |
|---|---|
| Ereignisse zu häufig, zu selten, gehäuft, nachts in der Stadt | IK-B01 |
| Bekannte Personen tauchen nie wieder auf | IK-B02, IK-B08 |
| NPC vergisst Bedeutsames oder kennt Unbekanntes | IK-C06, IK-C03 |
| Fliehende Gegner, Verfolgung, Rückzug | IK-E08 |
| „Reicht nicht“-Meldungen bei Annäherung | IK-E02 |
| Flucht zu schwer, Sidestep dominiert | IK-E04 |
| Kaufen/Zahlen braucht Zusatzzüge | IK-E11, IK-E10 |
| Gegenstand nach Rückgabe doppelt | IK-F07 |
| Lange Wartezeiten, Wiederholungen in der Prosa | IK-F04, IK-F06 |

Ein Treffer ist kein Patchauftrag; er belegt nur die Bedingung des Eintrags.

## 7. Alternativen für die künftige Pflege

| Variante | Beschreibung | Vorteile | Nachteile / Risiken | Aufwand |
|---|---|---|---|---|
| **P0 Status quo** | 04 kurz, Einzelideen nur über Archivlinks | Kein Aufwand | Verlust wie in §6.1 geht weiter; Kollisionen bleiben | – |
| **P1 Kanonisches Register in 04** (Empfehlung) | Register (§4) + UI-I1–I8 + Entscheidungsgedächtnis (§5) in 04; Umgesetztes nur im H-Bericht | Eine Fundstelle, Aliasse suchbar, passt zur Rolle von 04 laut README | 04 wächst auf ca. 90 Tabellenzeilen; Pflege je Etappe | Ein Doku-Commit; danach Minuten je Etappe |
| **P2 Register im H-Ordner, 04 mit Top-Liste** | Vollregister bleibt hier, 04 führt 10–15 Einträge | 04 bleibt kurz | Zwei Orte mit Abweichungsgefahr; der Forschungsindex sagt „keine offene Aufgabenliste“ | gering |
| **P3 Maschinenlesbares Register** | JSON/YAML + Generator + Prüfskript | Automatisch prüfbar | Chats pflegen Markdown leichter; Werkzeug ohne Produktnutzen | mittel |
| **P4 GitHub-Issues** | Jede Idee als Issue | Filter, Kommentare | Außerhalb der Dokumentationslinie; in Cloud-Sitzungen nur eingeschränkt nutzbar | mittel |

Mit jeder Variante kombinierbar: die beiden Prüfskripte bei gebündelter Dokumentationspflege einmal ausführen (kein CI-Zwang).

## 8. Empfehlungen

1. **Register nach P1 in 04 übernehmen** (Gliederung und Überführung der heutigen Zeilen in [Beleg 04](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/04_VORSCHLAG_IDEENKATALOG.md)).
2. **Kanon §8 um die .269-Entscheidung ergänzen** (Wortlaut §5.2) und den Verweis „Roadmap W5/W6/W7“ ersetzen.
3. **Eine Archivierungsregel in 01** (Beleg 04 §3): Restpunkte übertragen, Umgesetztes mit Build, Verworfenes ins Entscheidungsgedächtnis.
4. **Ideen nur mit Präfix zitieren** (IK-…, EV-…, UI-I…, oder Quellkürzel + Kennung).
5. **In der User21-Auswertung das Register als Zuordnungsanker nutzen** (§6.5); daraus keine Patches ohne eigene Entscheidung ableiten.
6. **Die 11 still verlorenen Themen bewusst entscheiden:** behalten (Register) oder ausdrücklich verwerfen. Vorschlag: alle behalten außer EV-21 (abgeschlossen).
7. **IK-F01/IK-F02 nicht nebenbei angehen.** Wenn überhaupt, als eigener F-Auftrag mit Nutzungskarte und Testfixture-Plan.
8. **UI-I4 klarstellen:** Spieleransicht erworbenen Wissens, keine Artendatenbank.
9. **04-Quellentext korrigieren:** „verdichteter 141-Punkte-Index, Einzelpunkte nie im Repository“.
10. **Keine Änderung an A–G und UI-I1–I8** über die Klarstellung in Punkt 8 hinaus.

## 9. Offene Nutzerentscheidungen

| ID | Frage | Optionen | Empfehlung |
|---|---|---|---|
| V-H1 | Form und Ort des Ideengedächtnisses | P0 / P1 / P2 / P3 / P4 (§7); Bericht D schlägt eine eigene Registerdatei neben 04 vor | P1; wichtiger als die Variante ist, dass nur **ein** Register entsteht (§12) |
| V-H2 | Kennungsschema | `IK`/`EV` (dieser Bericht) · Domänen-IDs (Bericht D) · `H`/`V` (Inventur) | eine Familie wählen, die anderen als Alias führen |
| V-H3 | Kanon §8 PULSE nachziehen | Wortlaut §5.2 übernehmen / anpassen / nicht | übernehmen |
| V-H4 | Ort des Entscheidungsgedächtnisses | 04 / Kanon §10 erweitern / beides | 04 (Kanon §10 bleibt Grundsatzliste) |
| V-H5 | Still verlorene Themen | einzeln behalten oder verwerfen (§6.1) | behalten außer EV-21 |
| V-H6 | Kampfmechanik und Handel im Forschungsvorrat | ausdrücklich unter E / eigener Bereich | unter E, beim Zuschnitt benennen |

Aus den Quellen weiterhin offene Fachentscheidungen (nicht jetzt zu treffen, nur zugeordnet): bekannte NPCs in PULSE und Gesprächsschutz (IK-B02); Monsteranalyse §7 – Sapienz-Modell, Lageanlässe als Hinweis oder Enginewert, Paket B vorziehen, Boss-Zusatzaktionen, Rang statt Level im HUD (IK-G01/G02); Engine-Shop D1–D6 (IK-E10); E-2, E-4, E-5 und Rabattsperre E3 (IK-E11); Flirt-Reichweite und Vergessen (IK-C04); Swipe-Freiheit (IK-A02); Delivery/Escort (IK-D01).

## 10. Implementierungs- und Abnahmeplan für die Dokumentationspflege

Gilt nur nach Entscheidung V-H1 bis V-H4. Reine Dokumentationsarbeit auf main, ein gebündelter Commit; kein Produkt- oder Testumbau.

| Schritt | Inhalt | Abnahme |
|---|---|---|
| 1 | Nutzer entscheidet V-H1 bis V-H6 | Entscheidung im Auftrag dokumentiert |
| 2 | 04 nach Beleg 04 §1 gliedern; Register §4 und Entscheidungsgedächtnis §5 übernehmen; heutige 04-Zeilen nach Beleg 04 §2 überführen | Jede heutige 04-Zeile ist einer IK- oder EV-Zeile zugeordnet (Tabelle im Commit-Text) |
| 3 | Kanon §8: Satz aus §5.2 ergänzen, Verweis W5/W6/W7 ersetzen | GPT-Diffreview bestätigt: gibt nur die Entscheidung vom 29.11. wieder |
| 4 | 01: Archivierungsregel (Beleg 04 §3) | Ein Satz im Abschnitt „Dokumentation nur beim Etappenabschluss“ |
| 5 | Prüfskripte ausführen; `findability.py` um die IK-/EV-Kennungen erweitern | `linkcheck.py`: 0 fehlende Dateien/Anker; jede Kennung genau einmal definiert; alle 11 Verlustthemen in 04 |
| 6 | Unabhängiger GPT-Gegenreview | GO; A–G, UI-I1–I8, Kanon §10 unverändert; keine Idee ohne Quelle als „umgesetzt“ |

**Abnahmematrix**

| Kriterium | Prüfweg | Soll |
|---|---|---|
| Kein stiller Verlust | `findability.py` mit den 11 Themen aus §6.1 | alle in 04 |
| Eindeutige Kennungen | Suche je Kennung | genau eine Definitionszeile |
| Statusvokabular | Sichtprüfung | nur die sieben Begriffe aus §2.3 |
| Quellenpflicht | Stichprobe 10 Zeilen | jede Zeile mit Datei- oder Commitquelle |
| Bewahrung | Diff 07 Forschungsvorrat, 04 UI-I1–I8, Kanon §10 | unverändert (außer UI-I4-Klarstellung) |
| Links | `linkcheck.py` | 0 fehlende Dateien/Anker |
| Keine Freigabewirkung | Kopfsatz des Registers | „keine Implementierungsfreigabe“ |

## 11. Abschlussstatus

| Teil | Status |
|---|---|
| Abgleich 33 / K01–K20 / 141er-Index / .200-Ideen / Kataloge 05.–28.11. gegen .276 und Kanon | **vollständig umgesetzt und geprüft** (Code per Symbolsuche) |
| Restideen aus 65 Fachplänen und 46 Berichten | **teilweise geprüft**: vollständig gesichtet, tragende Aussagen per Stichprobe am Code nachgeprüft, übrige Codehinweise „laut Sichtung“ |
| Linkcheck, Auffindbarkeit, Legacy-Messung | **vollständig** (reproduzierbar mit `werkzeuge/`) |
| Register, Entscheidungsgedächtnis, Pflegevorschlag, Plan | **vollständig als Vorschlag** |
| Änderung an 01/02/04/07 | **bewusst zurückgestellt** bis zur Nutzerentscheidung |
| Nummerngenaue Zuordnung der 141 Punkte | **nicht möglich** (Datenlücke, §1) |
| Natürliche Spielqualität der als umgesetzt geführten Ideen | **nicht Gegenstand**; User21 |
| Spielerwünsche User01–User20 als eigene Quelle | **nicht eigenständig geprüft**; siehe Bericht D, Beleg C |

**Gesamtstatus: abgeschlossen als Forschung; Umsetzung offen bis zur Nutzerentscheidung.**

## 12. Abgleich mit den parallelen H-Berichten

Während dieser Arbeit haben zwei weitere unabhängige Aufträge zum selben Thema auf main veröffentlicht: [Bericht D „Ideenregister und Katalogpflege“](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) (abgeschlossen, `b60b07c`) und [Bericht B „Ideen- und Entscheidungsinventur“](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md) (abgeschlossen, `a163436`, maschinenlesbares Register). Gelesen habe ich davon erst nach Abschluss der eigenen Klassifikation nur Kurzfassung, Empfehlungen und Abgleich von D sowie Kurzfassung, #71-Befund und Belegordner-README von B. Keine Datei der anderen Aufträge wurde verändert.

**Korrektur durch den Abgleich:** Bericht B weist darauf hin, dass #71 nicht verworfen, sondern am 22.10. durch Patch 9 umgekehrt und umgesetzt wurde. Ich habe das an `91d2f47` nachgeprüft und EV-01, §5.2, §6.1 sowie Beleg 01/03/04 korrigiert.

| Punkt | Dieser Bericht | Bericht D | Bericht B (Inventur) |
|---|---|---|---|
| 141 Punkte nur als Index | ja | ja | ja |
| Kanon §8 hinter PULSE .269 | ja (§5.2, Wortlaut) | ja (I-Befund, N4) | ja (§6) |
| #71 Startklassen | zunächst „verworfen“ übernommen, nach B korrigiert | – (nicht gelesen) | ersetzt durch Patch 9; 33er-Liste fehlerhaft |
| Kanonisches Register empfohlen | ja, in 04 (P1) | ja, eigene Datei neben 04 + Kurzsicht in 04 (N1/N2) | ja, `inventar.json` mit Prüfer |
| Kennungsschema | `IK-<A–G><Nr>`, `EV-<Nr>` | Domänen-IDs (`WELT-`, `NPC-`, `KAMPF-` …) | `H-<A–G><Nr>`, `V-<Nr>` |
| Still verlorene Ideen | 11 Themen (Auffindbarkeitsprobe) | 31 fett markierte Einträge, davon 12 Spielerwünsche | – |
| Eigene Schwerpunkte | 808 zitatgeprüfte Rohpunkte aus allen 65 Fachplänen; Entscheidungsumkehr; Linkcheck/Auffindbarkeit; Legacy-Messung; User21-Zuordnungsanker | Spielerwünsche User01–User20; Statusdefinitionen; Entscheidungsrückstand | 409 historische Kennungen maschinell zugeordnet, Prüfer/Generator, 04-Textvorschlag |

**Folgerung:** In der Sache stimmen die Berichte überein; sie unterscheiden sich in Kennungen, Ablageort und Werkzeug. Drei parallele Register wären genau die Zersplitterung, die H beheben soll. **Vor jeder Übernahme sollte der Nutzer eine Kennungsfamilie und einen Ablageort wählen (V-H1/V-H2)**; die übrigen Berichte dienen dann als Alias- und Belegquelle. Eine Zusammenführung ist reine Dokumentationsarbeit und kann die beiden Prüfwerkzeuge (Inventur-Prüfer, `linkcheck.py`/`findability.py`) gemeinsam nutzen.
