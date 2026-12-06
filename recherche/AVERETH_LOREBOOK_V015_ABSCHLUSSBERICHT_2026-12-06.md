# Avereth · Lorebook v0.15 – Erweiterung und Optimierung der Weltlore (06.12.2026)

**Endkandidat nach dem GPT-Gegenreview, nicht installiert und nicht freigegeben.** Der laufende User26-Test auf `bcfd7a58` bleibt unberührt. Das erste GPT-Gegenreview (GPT-L15-01 bis -03) und die Nutzerbewertung der offenen Fragen sind eingearbeitet (§10, §11). Nächster Schritt: abschließendes GPT-Gegenreview des Endkandidaten. Danach folgt die persönliche Installation, frühestens nach User26. Keine Mechanikänderung, keine Engine-Events, keine Modellaufrufe mit Kosten.

**Endkandidat:** `avereth-engine/lorebook/Avereth_World_Lore_v0.15.json` auf `experiment/211-openrouter-helper-single-runner`, Commit [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) (§11), Basis .286 `bcfd7a58`. Erster Kandidat: [`8d6c0d52`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d6c0d521d20e26d9a7a4a93b5c092c63becf7bc); §2–§9 beschreiben ihn, §11 die Änderungen und die Messung der Endfassung.
- Die Datei ersetzt v0.14 im Branch (Umbenennung). v0.14 bleibt über `bcfd7a58` erreichbar; so gibt es keine zwei aktiven Fassungen.
- Engine-Version bleibt `4.3.0-c.6.6.286`. Lore Bridge, Erzählervertrag (Karte .282) und Preset sind unverändert.

Grundlagen:
- [01 Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md), [02 Design-Kanon](../02_DESIGN_KANON.md);
- [Fachplan I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) mit Entwürfen und den bestätigten Nutzerentscheidungen ENT-278–ENT-301;
- Register WELT-29, WELT-30, MON-09;
- `avereth-engine/docs/LOREBOOK.md` (dort jetzt der Abschnitt „Änderungen v0.14 → v0.15“).

Belege und Skripte: [Belegordner](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/README.md).

## 1. Ergebnis in Kürze

- **Neue Weltlore, 25 Einträge (50 → 75):**
  - Jedes der fünf Reiche hat einen kurzen Absatz zu Bräuchen und Lebensweise („WAYS“, als Tendenz).
  - neun Teilkulturen, Landfrömmigkeit und Feste;
  - Gildenwappen und Guild plate;
  - die gemeinsame Woche;
  - ruhelose Tote und Geister;
  - acht Artkarten für wiederkehrende Monster;
  - die Legenden L1 und L2 als widersprüchliche Erzählungen.

Die folgenden Zahlen zu Last und Prüfung gelten für den ersten Kandidaten `8d6c0d52`; die Zahlen der Endfassung stehen im letzten Punkt und in §11.6.

- **Lastziel weit unterschritten (Kandidat):** +33 Token je Erzählergeneration im Mittel (cl100k, 2.646 echte Generationen). Ziel waren ≤ 100–150.
  - Der Höchstwert bleibt fast gleich: 1.785 gegenüber 1.783.
  - Neue Inhalte kosten +113 Token. Das wird durch −80 Token aus Korrekturen am Bestand fast ausgeglichen.
- **Bestand gegen Vertrag und Engine .286 bereinigt.** Behoben sind 14 sachliche Widersprüche (C1–C14), darunter:
  - Gildennachweis, Brett je Gildentag, Registrierung als Novice;
  - keine vom Erzähler erzeugten Evolutionsoptionen oder Quests;
  - ein Dungeonbeispiel, das fast dem Content-Dungeon Mossback Warrens glich;
  - vier Doppelungen;
  - sechs Fehlauslöser: `court`, `wagon`, `academy`, `beast`, `animal`, `quest board`.
- **Prüfung (Kandidat):**
  - Der Simulator ist an SillyTavern 1.19.1 angeglichen. Er gibt den in den Läufen aufgezeichneten World-Info-Block in 2.574 von 2.574 Generationen bytegleich wieder.
  - 27 von 27 Proben bestehen, darunter Reichswechsel, Gilde, Kampf, Dungeon, Gespräch und neun Gegenproben.
  - Echter SillyTavern 1.19.1 in isolierter Sandbox mit Mock-Provider: `campaign_current` 70/70 in vier Läufen. Der gesendete World-Info-Block ist in 18 von 18 Erzähleranfragen identisch mit der Simulation, auch mit Probesätzen für neue Karten und die Sekundärschlüssel-Sperre des Kandidaten (in der Endfassung durch einen Regex-Schlüssel ersetzt, §11.3).
  - Gezielte Tests: 264 von 264.
- **Einstellungen bleiben.** Begründete Ausnahmen und Präzisierungen stehen in §7. Das Preset „Card before Lore“ wird **nicht** gewechselt (§8).
- **Endfassung nach GPT-Gegenreview (§11):** Bräuche ohne Anspruch oder Garantie (zwölf Sätze), Power Rank als objektives, vom Level bestimmtes Evolutionsband, Trigger für Wildschwein und Legenden mit organischem Erstanlass, #15–#19 als Klassenwissen. Ø 735, max 1.791 Token je Generation (+2 gegenüber dem Kandidaten, +35 gegenüber v0.14), 37 von 37 Proben, echter SillyTavern in zwei Probeläufen je 6/6 identisch, gezielte Tests 264 von 264.

## 2. Regeln, nach denen gemessen wurde

### 2.1 SillyTavern 1.19.1, aus dem Quellcode belegt

Quelle: [Teilbericht 01](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/teilberichte/01_st_1191_world_info_regeln.md), Tag 1.19.1 `82b64a4`.

**Was gescannt wird**
- Nur `coreChat`. System-Nachrichten fehlen darin: versteckte `#`-Befehle und Avereth-Panels werden weder gescannt noch zur Tiefe gezählt.
- Jede Nachricht als „Name: Text“, weil Include Names standardmäßig an ist.
- Die aktuelle Spielernachricht ist Tiefe 1. Tiefe 2 umfasst also Spielernachricht plus letzte Erzählung.
- Der Interceptor der Extension läuft vorher. Gescannt wird daher die projizierte Historie aus `projectPromptHistory`, einschließlich `[ENGINE: … did not reach …]`.

**Lore Bridge**
- Ein Extension-Prompt mit Realm, Stadt und aktuellem Ort, getrennt durch Zeilenumbrüche.
- Position NONE: Er wird gescannt, nie eingefügt und zählt nicht zur Tiefe.
- Kostet 0 Token, macht Reichs- und Stadteinträge aber faktisch dauerhaft aktiv.

**Schlüssel**
- Ein-Wort-Schlüssel gelten nur an ASCII-Wortgrenzen; Bindestrich und Apostroph zählen als Grenze.
- Mehrwort-Schlüssel sind reine Teilstrings.
- Es gibt keine Pluralbehandlung.
- Groß-/Kleinschreibung und ganze Wörter setzt jeder Eintrag selbst. Die globalen Schalter wirken auf dieses Lorebook nicht.

**Reihenfolge und Budget**
- Einträge werden absteigend nach Order geprüft und aufsteigend eingefügt; die Konstanten stehen am Ende des Blocks.
- Budget = min(Context % × (Kontext − Antwort), Cap), gezählt mit cl100k_base + 6 je Zählung.
- Der erste Überlauf beendet die Liste; Lücken werden nicht aufgefüllt.

**Ohne Wirkung in diesem Lorebook**
- Rekursion: alle Einträge haben `preventRecursion`.
- Sticky, Cooldown, Gruppen und Wahrscheinlichkeit.
- Mindestaktivierungen ≥ 3 könnten den Cap überschreiten und tiefer scannen.

### 2.2 Korrekturen am Simulator

`tools/wi_sim.mjs` und `tools/lorebook_audit.mjs` haben bisher:
- System-Panels mitgezählt;
- ohne Namen gescannt;
- die Bridge als drei getrennte Texte behandelt.

Für v0.14 änderte das 3 von 34 Fixture-Generationen. Korrigiert sind außerdem:
- Sekundärschlüssel (AND/NOT-Logik);
- Tokenzähler mit Overhead;
- Gruppen;
- Mindestaktivierungen;
- Regex-Schlüssel.

Bestehende Tests bleiben grün.

## 3. Neue Inhalte

Alle Texte sind Erzählerwissen in Englisch (Sprache des Vertrags) und gehören zu den Wissensklassen Ö (öffentlich) oder R (regional), nie W (Weltwahrheit).
- **Kultur ist Tendenz, keine Szenenpflicht.** Jeder Reichsabsatz beginnt mit „WAYS (tendencies, not rules)“.
- **Gegen Monokultur** nennen die Texte ausdrücklich Abweichungen und Spannungen, zum Beispiel:
  - „not every citizen is a Mage, not every village a laboratory“;
  - stolz auf die Mark, wund vom Anlehnen an Valedorn;
  - „Many forest animals are not people at all“;
  - ein Kobold „may be oathless, an exile, a sceptic or simply hostile“.

| Bereich | Einträge (Order) | Was sie festlegen | Grundlage |
|---|---|---|---|
| Reichsbräuche | REALM Valedorn, Caelreth, Duskreach, Ashen Scale, Verdant Fang (300) | Bauweise und Klang; was ein Versprechen gültig macht (Siegel/Patron, Testimonial/Hausiegel, Bürge, öffentlicher Eid, Gefallen); wonach Fremde gefragt werden; Haltung zu Abenteurern; Namensmuster mit Beispielen und einem Wirtshausnamen. Zusatz +65 bis +136 Token je Reich | ENT-282 (≈ 110), WELT-29 |
| Teilkulturen | Temple wardens (240), Colleges and mage houses (215), Border markets and oath-stones (215), River folk, Great houses, Border groves, Marchers and east forts, Moor and hill folk, Hunters' lodges (200) | Berufs-, Stand- und Grenzkulturen in Hauptstadt, Provinz und Grenze, je mit eigenem Brauch und eigener Spannung | WELT-29, ENT-203/204 |
| Bräuche | Country faith (195), Feasts of the year (190) | Glaube im Kleinen, mit Zweifel („People disagree about what, if anything, answers“). Feste nur als Erinnerung oder Vorbereitung, solange die Engine keine Jahreszeit kennt | WELT-21, ENT-208 |
| Gilde | Emblem, plate and hall customs (275) | Wappen nach ENT-278. Die Plakette ist das `Guild plate`, das die Engine bei der Registrierung aushändigt (`src/v4/guild.js`, Marke „Novice stamp“). Sie zeigt nie den Power Rank | ENT-278 |
| Kalender | The common week (230) | Hearthday … Restday. Day 1 der Engine ist ein Hearthday. Irdische Wochentage gibt es nicht. Kein Händler muss schließen | ENT-279 (Engine-Zeile bleibt späterer Auftrag) |
| Welt | The restless dead (235), Spirits (230) | Untote haben immer eine Ursache; außerhalb von Dungeons kann Bestattung, Weihe oder Wiedergutmachung einen Spuk beenden. Geister sind an etwas gebunden und nicht von Natur aus feindlich | WELT-29, MON-09 |
| Arten | Goblins, Kobolds, Ogres (225), Wolves, Boars, Crystal beetles and slimes (220), River pike and eels, Snappers and water serpents (210) | Körper, Sapienz, Sozialform, Bedarf, Zeichen, Verhältnis zu Menschen, Gründe gegen einen Kampf. Nur Tendenzen; Sapienz ist vom Kampf getrennt. Starterdungeons sind unverändert, Old Crown wird nicht genannt | MON-09, ENT-215, ENT-299, ENT-300 |
| Legenden | L1 The Ash of the Bridge, L2 The Grey Ford Company (180) | Mehrere Versionen mit Trägern (Chronik, Garnison, Jäger, Kobolde, Gelehrter; Nachfahren, Lied, Hirten). „A version comes up only when someone has a reason to tell it.“ Schutzsatz: kein Relikt, Erbe, Überlebender, Beweis, Schatz oder Ort, bevor das Spiel ihn etabliert | WELT-30, ENT-216, ENT-291 |

Nicht umgesetzt, weil es Mechanik oder eine eigene Freigabe braucht:
- L0, L3 (erst mit I-P6) und L4–L6;
- der Wochentag als Engine-Zeile;
- Festdaten;
- der Brettschutz I-M4;
- mechanische Sapienz;
- eine Namensregel im Vertrag.

## 4. Triggerarchitektur

- **Kein neuer konstanter Eintrag.** Die Kultur der Reiche steckt in den REALM-Einträgen, die die Bridge ohnehin auslöst (ENT-282).
- **Detailkarten nur über eigene, natürliche Wörter**, nie über Reichs- oder Stadtnamen: `temple warden`, `ferryman`, `toll-keeper`, `oath-stone`, `border market`, `wayside shrine`, `magister`, `beacon`, `moot`, `Guild plate`, `registration`, Artnamen, `skeleton`, `ghoul`, `blackened beam`, `ballad` (Endfassung: ohne `minstrel`, `bard`, `old timber bridge`, §11.3).
  - Ein neuer Test sichert das ab: Bridge-Namen lösen nur Realm, Stadt und den Gildeneintrag aus.
- **Bewusst ausgelassene Allerweltswörter:** `ghost`, `spirit`, `wisp`, `eel`, `peat`, `beast`, `animal`, `court`, `market`, `legend`, `trade`, `rank`.
  - Sie feuerten im Korpus auf bildhafte Sprache („ghost of a smile“, „high spirits“) oder auf Bridge-Orte („old eel-man's watch-hut“).
- **Bridge-Ort mit Tiernamen:** Das Wirtshaus „with the painted boar's head“ ist ein Bridge-Ort. Im Kandidaten `8d6c0d52` hatte die Wildschweinkarte deshalb den Sekundärschlüssel NOT_ANY `boar's head`; die Endfassung nutzt stattdessen einen Regex-Schlüssel, damit ein echtes Wildschwein an diesem Wirtshaus die Karte auslöst (§11.3). Beides im echten SillyTavern geprüft.
- **Order als Vorrang:** Konkretes vor Gerüst. Gilde 260–290, Wardens 240, neue Weltkarten (Tote, Geister, Woche) 230–235, Arten 210–225, Teilkulturen 200–215, Landfrömmigkeit und Feste 190–195, Legenden und Religionsgerüst 180, Geschichts-, Kultur- und Reisegerüst 175.
  - Reicht das Budget nicht, fällt zuerst das allgemeine Gerüst weg, nicht die Szene.
- Keine Rekursion, keine Mindestaktivierung, kein Umgehen des Budgets (`ignoreBudget` bleibt aus).

## 5. Optimierung des Bestands

Geprüft wurde jeder der 50 Einträge gegen den Vertrag (`content/narrator/Avereth_Narrator_Contract_v4.txt`, Revision .282) und den Engine-Code .286 ([Teilbericht 03](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/teilberichte/03_bestand_gegen_vertrag_und_engine_286.md)). Die schweren Befunde C1–C3 habe ich am Code selbst nachgeprüft:
- `runtime.js`: „a new day's board is a new board“;
- `rules.json`: `taken_by_others_pct_per_day: 0`;
- Vertragszeile 29: „ask for nothing it does not name“;
- `guild.js`: `registerEvents` setzt Novice; `promotion()` verlangt fünf volle Verträge plus Power Rank.

| Eintrag | Befund | Änderung |
|---|---|---|
| #26 Guild (feuert in jedem Gildenhallen-Zug) | C2: Zeugen und Behörden „examine trophies and sign, seal or issue proof“. C6: Kundenbonus. S11/S12 doppelt | Ein Absatz: aktiv durch Annahme; niemand außerhalb der Gilde schließt oder zahlt; Abgabe an jeder Filiale; „checks the proof the engine names for it“; Gebühr 2 Silber. Power Rank im Kandidaten „measured strength“ (Wortwahl der Engine), in der Endfassung „objective Evolution band, set by Level“ (§11.2). −580 Zeichen |
| #27 Promotion | C3: Späteinstieg mit Einstufungsprüfung, Ausnahmebeförderung | „Every new member registers as Novice … no placement examination and no shortcut“; Grundregel bleibt (die Engine nennt sie nur auf Nachfrage) |
| #28 Boards | C1: Brett bleibt über Tage, andere nehmen Aufträge. C5/S13: Darstellungsregel gegen READS. C13: Auftragsarten | Brett je Gildentag, andere nehmen seine Aushänge nie, Arten wie die Engine (Jagd, Räumung, Ort erreichen, Gegenstand bergen) |
| #22 Quest generation | C11: Erzähler erzeugt keine verfolgte Quest mehr (FREE HELP; Brett ist eine eigene Engine-Anfrage) | Auf NPC-Anliegen gekürzt; Schlüssel `quest board`/`job board` entfernt (feuerten in den knappsten Szenen) |
| #25 Private work | C6, C12, S9, S10 | Gildenauszahlungs- und XP-Sätze sowie „unless the Guild evaluates or lists it“ gestrichen |
| #14 Class Evolution | C4: Anleitung für eigene Evolutionsoptionen; Regelwerk 1 kann nicht entwickeln (`state.js`) | Die zwei Regelwerkssätze aus Patch 9A bleiben. Neu: Nur POSSIBLE CLASS/CLASS EVOLVED zählen; keine erfundenen Optionen, Klassen, Werte |
| #35 Dungeons | C8: „Goblin Warrens F–D … a champion on the third“ glich Mossback Warrens (F–E, zwei Ebenen) | Spinnennest als Beispiel; Gebührensatz (S15) gestrichen |
| #37, #41, #47 | C7 (LOOT bucht die Engine), C14 (PULSE entscheidet Reiseereignisse), C10 (Zweck und Druck liefert `lore.json`; ENT-380) | je ein Halbsatz |
| #0, #1, #8, #20 | S1/S2 stehen jeden Zug im Engine-Header; C9; N2 | Satz gestrichen bzw. Wort ersetzt |
| #6, #8, #20, #32 | Fehlauslöser im Korpus: `court` (jede Szene im Verdant Fang Court), `wagon` 30×, `academy` 58×, `beast` 74×, `animal` 60× | durch enge Schlüssel ersetzt |

Geprüft und belassen:
- Doppelte Schutzsätze in #13, #21, #23, #24, #31, #36–#39 (S3, S5, S8, S14, S16–S20). Diese Einträge feuern im Korpus fast nie; die Ersparnis läge unter 1 Token je Generation. Ein naher Schutzsatz kann zudem verstärken.
- #15–#19 (Evolutionskörper, feuern nie): im Kandidaten belassen; in der Endfassung nach Nutzerbewertung zu Klassenwissen umgeschrieben (§10, §11.4).
- Die Lücke der Stadt-Seeds (Spezialität, Wahrzeichen und Brauch nur im Ankunftszug) ist eine Designfrage und kein Widerspruch (ENT-380).

## 6. Messung v0.14 gegen v0.15

**Korpus** ([Teilbericht 02](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/teilberichte/02_korpus_aus_spielarchiven.md)): 2.646 echte Erzählergenerationen aus 29 V4-Läufen .263–.285. Dazu gehören:
- die Nutzerläufe U17–U25;
- NAT282 (Krieger, Magier, Schurke);
- ABC/ABC2/OPT.

Jede Generation enthält:
- den projizierten Chat (in 2.646 von 2.646 identisch mit der gesendeten Historie);
- die Bridge-Schlüssel (2.646 von 2.646 passend zum Engine-Header);
- wo vorhanden, den echten World-Info-Block.

Realmwechsel kommen in den Archiven nicht vor. Sie und Duskreach (wenig Material) decken die Proben ab.

**Messgröße:** Budget 1.800, Tiefe 2, cl100k + 6 wie SillyTavern für ein GLM-Modell über Custom/OpenRouter. Zusätzlich die Engine-Schätzung Zeichen/4,3.

Die Zahlen dieses Abschnitts gelten für den Kandidaten `8d6c0d52`; den Fassungsvergleich mit der Endfassung enthält §11.6.

**Gültigkeit der Simulation:** Für v0.14 ohne Cap (wie in den Läufen) stimmt der simulierte Block mit dem aufgezeichneten in 2.574 von 2.574 Generationen bytegleich überein ([Messung](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/validierung_und_tiefe3.txt)).

| | v0.14 | v0.15 | Δ |
|---|---|---|---|
| Einträge | 50 | 75 | +25 |
| konstant je Zug | ≈ 362 | ≈ 337 | −25 |
| **World Info je Generation, cl100k** | **Ø 700, max 1.783** | **Ø 733, max 1.785** | **+33** |
| Engine-Schätzung | Ø 773, p50 683, p95 1.397, max 1.979 | Ø 793, p50 701, p95 1.386, max 1.937 | +20 |
| aktive Einträge | Ø 4,00 | Ø 4,21 | +0,21 |
| Generationen mit Budgetschnitt | 6 (9 Einträge verdrängt) | 13 (20 Einträge verdrängt) | 0,5 % aller Generationen |
| ausgewählter Korpus (1.117, Ränge 1–10) | cl100k Ø 733, max 1.773; Schnitte 1 | Ø 762, max 1.785; Schnitte 6 | +29 |

Nach Szene (Engine-Schätzung, Ø / max, Generationen mit Schnitt):

| Szene | n | v0.14 | v0.15 | Δ Ø | Schnitte |
|---|---|---|---|---|---|
| Stadt | 664 | 741 / 1.745 | 762 / 1.554 | +21 | 0 → 0 |
| Reise | 659 | 828 / 1.971 | 839 / 1.872 | +11 | 1 → 1 |
| Wildnis | 808 | 624 / 1.408 | 655 / 1.290 | +31 | 0 → 0 |
| Kampf | 161 | 630 / 1.044 | 687 / 974 | +57 | 0 → 0 |
| Gilde | 190 | 1.385 / 1.979 | 1.377 / 1.937 | −8 | 5 → 12 |
| Gildenbrett | 38 | 1.402 / 1.898 | 1.300 / 1.724 | −102 | 0 → 0 |
| Dungeon | 126 | 673 / 1.878 | 701 / 1.877 | +28 | 0 → 0 |

**Zerlegung der Mehrlast** (cl100k je Generation, Mittel über 2.646):

| Posten | Δ |
|---|---|
| Reichsbräuche | +66 |
| Artkarten | +28 |
| Gilde/Kalender, Teilkulturen, Welt, Legenden | +19 |
| Kern #0/#1 | −20 |
| übrige Altbestände (Schlüsselkorrekturen) | −36 |
| Gilde/Quest alt (#22, #25–#28) | −24 |
| **gesamt** | **+33** |

**Verdrängte Einträge**
- Alle Schnitte liegen in Alderwatch-Gildenszenen, in denen die letzte Erzählung ein Brett mit fünf Aufträgen vorliest. Wölfe, Wildschweine, Marsh adder, Tempelwächter und Fährmann lösen dann mehrere Karten zugleich aus.
- Verdrängt werden der Religionsrahmen #5 (11×, Order 180) und einzelne Artkarten, je einmal auch Gerüchte #38 und Flussvolk #51. Der Dungeon-Kanon #35, den v0.14 dreimal verlor, bleibt jetzt drin.
- Mit Budget 2.000 blieben 3 Schnitt-Generationen bei +1 Token im Mittel ([Vergleich](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/budgetvergleich_1600_1800_2000.txt)).

**Unerwünschte Trigger** ([Bridge-Prüfung](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/bridgecheck.mjs)): neue Schlüssel gegen 2.646 Chats und 390 Bridge-Texte geprüft.
- Wölfe feuern in 16 % der Generationen, aber durch echte Wolfsszenen der Läufe. Die Karte ist deshalb auf ≈ 95 Token gekürzt.
- `adder` 38× betrifft das Content-Monster Marsh adder (Aufträge in Alderwatch).
- `register` 30 von 40 Treffern in Gildenszenen; einmal „low register“ (Stimme).
- Bridge-Treffer gibt es nur bei „old wolf trail“ (5×) und dem gesperrten „boar's head“.

**Proben** (27, alle bestanden; synthetische Zwei-Nachrichten-Fenster mit Bridge; [Liste](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/probes.jsonl)):

| Probe | v0.14 | v0.15 | neue Einträge |
|---|---|---|---|
| Reichswechsel Valedorn → Ashbridge (Straße) | 988 | 1.102 | Realmabsatz |
| Ankunft Ashbridge mit Wahrzeichen | 667 | 902 | L1 Ash of the Bridge |
| Reichswechsel Glassmere → Asterhall | 525 | 719 | Colleges |
| Verdant Fang Court | 678 | 594 | – (v0.14: Law über `court`) |
| Ashen Scale Dominion | 542 | 802 | Kobolds |
| Registrierung | 1.173 | 1.258 | Emblem/plate |
| Gilde, schwer (Registrierung, Brett, Preise) | 1.856 | 1.843 | Emblem/plate; kein Schnitt |
| Gildenhalle, Plaudern | 1.190 | 1.072 | – |
| Goblins / Skelette / Kristallkäfer / Wölfe | 525–667 | 684–850 | je die Artkarte bzw. Restless dead |
| Ghulenjagd / Tempelwächter | 770 / 891 | 1.077 / 1.039 | Wardens, Restless dead |
| Grenzmarkt / Minnesänger / Wochentag / Fest | 542–827 | 823–1.048 | Border markets, Kobolds; L2; Week; Feasts |
| 9 Gegenproben (Bestie/Tier, „high spirits“, Rübenkarre, Akademietor, Wagen, Piken, Gerber, Markt, Hofgespräch im Court) | v0.14 feuert 4× falsch (Ecology, Skills, Material, Law) | 0 Fehlauslöser | – |

## 7. Empfohlene Einstellungen

Gemessene Grundlage: SillyTavern 1.19.1, Preset „Avereth Narrator V4“, Kontext 131.072, Antwort 4.096.

| Einstellung | Empfehlung | Begründung |
|---|---|---|
| Scan Depth | 2 (unverändert) | Spielernachricht plus letzte Erzählung. Tiefe 3 kostet im Korpus +9 Token je Generation und erhöht die Budgetschnitte von 13 auf 18 Generationen, ohne eine Probe zu gewinnen ([Messung](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/validierung_und_tiefe3.txt)) |
| Budget Cap | 1.800 (unverändert) | Ø 733, Schnitte in 0,5 % der Generationen, nur Gerüste und Zweitkarten. 2.000 ist die geprüfte Alternative, falls Brettszenen voller werden |
| Context % | 25 (Standard) | Budget = min(25 % × (Kontext − Antwort), Cap). Erst unter ≈ 11.300 Token Kontext ist es kleiner als der Cap |
| Min Activations | 0 (unverändert) | Ab 3 kann SillyTavern den Cap überschreiten und tiefer scannen |
| Recursive Scan | aus (unverändert) | Ohne Wirkung, alle Einträge verhindern Rekursion; aus ist die ehrliche Anzeige |
| Match whole words / Case-sensitive | an / aus (unverändert) | Ohne Wirkung, jeder Eintrag setzt beides selbst (`matchWholeWords: true`, `caseSensitive: false`) |
| Include Names | an (Standard, neu dokumentiert) | Proben und Messung setzen die Namenspräfixe voraus |
| Vektor-Suche | aus (unverändert) | Kein Vektor-Eintrag |
| Alert on overflow | im Test an | Zeigt die seltenen Brettschnitte |

## 8. Preset „Card before Lore“: geprüft, kein Wechsel

[Teilbericht 04](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/teilberichte/04_preset_card_before_lore_und_cache.md).

**Möglicher Nutzen**
- Die Variante tauscht nur World Info und Kartenbeschreibung.
- Der gemeinsame Präfix benachbarter Erzähleranfragen stiege von ≈ 25 % auf ≈ 72 %, weil World Info in ≈ 71 % der Zugpaare wechselt.

**Warum trotzdem kein Wechsel**
- Auf der genutzten Featherless-Route melden **alle 94 Erzähleranfragen** mit Nutzungsblock aus .276–.284 `cached_tokens: 0`.
- Das gilt auch in .276/.277, als der Präfix ohne World Info ≈ 40.000 Zeichen stabil war. Es gibt dort also keinen Cache-Nutzen, unabhängig von der Reihenfolge.
- Ein Wechsel brächte nur Qualitätsrisiko: World Info rückt hinter den Vertrag und näher an die Historie.
- Mehrere Tests und Werkzeuge sind auf die Standardreihenfolge festgelegt.
- Der Preset-Import überschreibt Profilwerte, darunter Streaming und `prompt_order`.

**Wann neu prüfen**
- Nur auf einer Route mit nachgewiesenen Cache-Treffern und nach einer ENT-257-Messung mit Budgetfreigabe.
- Dann per Umsortieren im Prompt Manager, nicht per Import.
- v0.15 vergrößert den wechselnden Block nur um ≈ 33 Token und ändert die Abwägung nicht.

## 9. Tests, Werkzeuge, Installation

**Tests**
- `tests/unit/lorebook.test.js`:
  - Grenze 80 Einträge;
  - am Brett feuert der Brett-Eintrag, nicht mehr das Quest-Gerüst;
  - neu: Bridge-Namen ohne Detailkarten, kein Reichs- oder Stadtname als Detailschlüssel, „boar's head“-Sperre, bildhafte Gegenproben, WAYS-Absätze, Legenden-Schutzsatz, keine irdischen Wochentage, Gilden- und Bretttext passend zu .286.
- `board_1021` und `patch9a` lesen v0.15 und bleiben unverändert grün.
- Gezielt ausgeführt (keine volle Engine-Regression): `tests/unit/*`, `board_1021`, `patch9a`, `live_runner/preflight`, `live_runner/live_runner`: 264 von 264.

**Werkzeuge**
- Neu `tools/lorebook_corpus_audit.mjs`: Fassungsvergleich über Korpus und Proben; cl100k über optionales `js-tiktoken`, keine Engine-Abhängigkeit.
- Neu `tools/lorebook_st_check.mjs`: echter World-Info-Block gegen Simulator.
- Zwei optionale Schalter in `tools/st_live/run_c.mjs`: `AVERETH_LOREBOOK_DUMP=1` speichert die Erzähleranfragen in die Sandbox-Ausgabe. `AVERETH_LOREBOOK_PROBE=<json>` hängt Mock-Antworten Probesätze an.

**Echter SillyTavern** (isolierte Sandbox mit SillyTavern 1.19.1 aus Git, Mock-Provider, keine API-Schlüssel, nichts außerhalb der Sandbox; [Berichte](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/st_sandbox/)):
- vier Läufe `campaign_current`, je 70/70;
- in den drei Läufen mit Mitschnitt der Erzähleranfragen (ohne und mit zwei Probesatz-Sätzen) je 6/6 World-Info-Blöcke aus den Einträgen rekonstruiert und identisch mit `wi_sim`; der erste Lauf diente nur dem Smoke ohne Mitschnitt;
- in den Probeläufen aktiv: Wolves, Ogres, Boars, Country faith, Goblins, Restless dead, Week, Temple wardens, L2 Grey Ford, Border markets, Kobolds;
- „inn with the painted boar's head“ löst keine Wildschweinkarte aus;
- bildhafte Probe ohne Treffer.

**Installation, erst nach User26 und nach dem abschließenden GPT-Gegenreview des Endkandidaten (§11.7)**
1. In SillyTavern unter World Info v0.14 löschen oder von der Karte lösen.
2. `avereth-engine/lorebook/Avereth_World_Lore_v0.15.json` importieren.
3. An der Erzählerkarte als Character Lore verknüpfen.
4. Einstellungen nach §7.
5. Die Statuszeile zeigt `lore: World Info (…)` mit dem Namen des verknüpften Lorebooks; in den bisherigen Läufen stand dort `Avereth World Lore v0.14`.

Die Extension-Dateien selbst ändern sich nicht. Laufende Kampagnen brauchen nichts weiter; v0.15 wirkt ab dem nächsten Zug.

## 10. Offene Fragen: Bewertung durch den Nutzer (06.12.2026)

Die Bewertung folgte dem GPT-Gegenreview. Die Fragen mit ihrer Begründung stehen in der [Kandidatenfassung dieses Berichts](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1eb0dc7/recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#10-offene-fragen-und-spätere-optionen). Nur Punkt 1 war ein Umsetzungsauftrag (§11.4); die Punkte 2–8 begründen keinen weiteren Implementierungsauftrag.

| # | Frage | Bewertung | Folge |
|---|---|---|---|
| 1 | #15–#19 (Evolutionskörper Warrior, Mage, Guardian, Duelist, Ranger) | Bereinigen. Erzählerische Inhalte zu Kampfstilen, Spezialisierungen und möglichen Entwicklungspfaden erhalten; überholte Basisklassenregeln und Anweisungen zur eigenständigen Erzeugung von Evolutionsoptionen entfernen; keine Doppelung mit dem Klassenrahmen | umgesetzt im Endkandidaten (§11.4) |
| 2 | Budgetschnitte in Brettszenen | Budget 1.800 und die bisherige Triggerarchitektur bleiben. Seltene Budgetschnitte unwichtiger Detailkarten sind akzeptabel | keine Änderung |
| 3 | Wochentag als Engine-Zeile (ENT-279) | Bleibt eine spätere kleine Erweiterung gemäß ENT-279 | kein Auftrag |
| 4 | Festdaten und Jahreszeiten (WELT-21) | Bleiben vorerst erzählerische Weltgestaltung | kein Auftrag |
| 5 | Legenden L0/L3 (mit I-P6), L4–L6, Überreste als Weltanker (G-M1) | Entsprechend der bisherigen Fachplanung zurückgestellt | kein Auftrag |
| 6 | Namensregel im Vertrag | Regionale Namensmuster zunächst natürlich erproben; keine zusätzliche Regel im Erzählervertrag | kein Auftrag |
| 7 | Stadt-Seeds #47–#49 und SETTLEMENT-Zeile | Gemäß ENT-380 unverändert | keine Änderung |
| 8 | „quest level N“ in der System-Brettkarte (Teilbericht 03, N3) | Das Questlevel darf dem Spieler im HUD als mechanische Information angezeigt werden. Erzählerische Aushänge und NPC-Dialoge verwenden weiterhin Quest Rank und qualitative Gefahrenbeschreibungen | keine Änderung erforderlich |

## 11. Abschluss nach dem GPT-Gegenreview (06.12.2026)

Das unabhängige GPT-Gegenreview hat Weltgestaltung, Triggerarchitektur und Tokenoptimierung von `8d6c0d52` bestätigt. Es meldet drei Punkte, GPT-L15-01 bis -03. Ich habe sie unabhängig geprüft:
- mit einer eigenen Durchsicht;
- mit zwei adversarialen Prüfläufen ([Belege](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/gegenreview/README.md)). Lauf 1 prüfte Bräuche, Kanon und Trigger des Kandidaten. Lauf 2 prüfte den Entwurf der Endfassung unter vier Gesichtspunkten. Lauf 3 prüfte diesen Bericht, `docs/LOREBOOK.md`, Projektstand und Register gegen Endfassung, Engine und Messung (§11.7).

Jeder Befund wurde einzeln gegengeprüft, die Entscheidung habe ich danach selbst getroffen. Dazu kommt die Bereinigung von #15–#19 nach der Nutzerbewertung (§10, Punkt 1).

**Endkandidat:** Commit [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) auf `experiment/211-openrouter-helper-single-runner`, dieselbe Datei `lorebook/Avereth_World_Lore_v0.15.json`. Er folgt auf `23f1dbff` und ergänzt nach Prüflauf 3 nur den L1-Schlüssel `blackened old beam` (§11.3), einen Test und Korrekturen in `docs/LOREBOOK.md`.
- 75 Einträge; 22 gegenüber `8d6c0d52` geändert, keiner hinzugekommen oder entfallen.
- Lorebook v0.15, Engine `4.3.0-c.6.6.286`, Lore Bridge, Erzählervertrag, Charakterbeschreibung und Preset unverändert.
- Scan-Tiefe 2 und Budget 1.800 bleiben.

### 11.1 GPT-L15-01: Bräuche ohne Anspruch, Garantie oder neues Hindernis

**Bewertung: berechtigt.** Der Erzählervertrag deckt das meiste schon ab: Die Engine bucht Handlungen, Kämpfe und Übergaben, und NPCs dürfen ablehnen. Ein Brauch in der Weltlore sollte trotzdem nicht als Regel lesbar sein, die einen Anspruch, ein sicheres Ergebnis oder eine Sperre erzeugt.

Geprüft habe ich alle neuen und geänderten Kultur-, Arten-, Welt-, Kalender- und Gildentexte. Die Gesichtspunkte waren Zugangsrechte, Gastrecht, Eide, Abgaben, Monsterverhalten und religiöse Handlungen.

Ergebnis: Zwölf Sätze sind umformuliert, ohne neue Schutzsätze und ohne den Vertrag zu wiederholen. Der Charakter des Brauchs bleibt; aus der Regel wird eine Gewohnheit, eine Erwartung oder eine mögliche Folge.

| Eintrag | vorher | jetzt |
|---|---|---|
| #51 River folk | „a sealed toll-chit lets a carter pass the next post“ | „a sealed toll-chit from one post is shown, and often argued over, at the next“ (das Beispiel des Reviews) |
| #50 Temple wardens | „Wardens ring gates shut at dusk, ask a stranger's name … and grant access …“ | „At dusk wardens ring their gates shut and ask latecomers their name and business, not their Rank; they open the way to what they guard rather than sell it.“ Das Läuten bleibt, weil `lore.json` es als SETTLEMENT-Brauch von Alderwatch führt |
| #42 Valedorn | „armed strangers without papers suspect“ | „armed strangers without papers draw wary looks“ |
| #53 Colleges | „Refusal is normal: knowledge is not sold …“ | „Refusal is common: a house's knowledge …“ (gilt für die Häuser, nicht für die Kollegien mit Gebühren und Prüfungen) |
| #54 Border groves | „breaks the agreement for the whole village“ | „can cost the whole village its agreement“ |
| #57 Moor and hill folk | Gastrecht: „may not be harmed there, and may not harm“ | „is owed safety there and owes it back, and a breach is long remembered“ (Erwartung statt Kampfverbot) |
| #59 Border markets | Bruch des Marktfriedens „closes the market to it“ | „the witness may close the market to it“ |
| #61 The common week | „though no trader must close“ | „though no trader or Guild hall need close“ (Restday sperrt keine Abgabe) |
| #63 Restless dead | Bestattung, Weihe … „can end a haunting for good“ | „folk trust burial, consecration … to lay a haunting to rest“ (Volksglaube, keine Garantie) |
| #67 Ogres | „one blow can kill a novice“ | „one blow can fell an ox“ (keine Schadensaussage über Spielfiguren) |
| #70 Crystal beetles | „both leave alone those who keep away from nest and queen“ | „the nearer nest and queen, the fiercer the defence“ (kein Freibrief) |
| #14 Class Evolution | wiederholte Vertragszeile 23 („the player alone chooses …“) | „Only F to E at Level 15 is implemented, through the engine's POSSIBLE CLASS and CLASS EVOLVED.“ |

Geprüft und bewusst belassen. Diese Stellen sind schon als Tendenz formuliert, betreffen nur NPCs oder geben Kanon wieder:
- #46 „crossing it asks leave“ (unter „WAYS (tendencies, not rules)“);
- #54 „Entering a grove may ask a small rite“ (Kann-Formulierung ohne Folge);
- #56 „an order in an emergency is obeyed first“ (Soldaten der Mark);
- #58 der Jagdanteil für die Familien der Toten (Logenmitglieder);
- #64 „not hostile by nature“ (öffentliches Wissen, kein Reaktionsgesetz);
- #69 „a big tusker can open a leg to the bone“ (Bauernwissen);
- #42 „hunting and dungeon licences“: Dungeon-Lizenzen sind Kanon in `lore.json` und #35. „Rights“ hätte nur das Wilderer-Motiv eingeführt, und der Erzähler liest „licensed“ im Korpus als gildenregistriert;
- #62 der Festschutzsatz;
- #28 und #36, Altbestand ohne konkreten Fehlerfall.

### 11.2 GPT-L15-02: Power Rank

**Bewertung: berechtigt, mit einer Präzisierung.** Im Kanon ist Power Rank ein objektives Evolutionsband, das am Level hängt:
- 02_DESIGN_KANON: „F→E bei Level 15: Power-Rank steigt“;
- #11: Rangschwellen nach Level;
- Engine: `rankOf(level)` in Registrierung und Beförderung; `class_growth.js`: „Power Rank still follows Level“.

„Measured strength“ lädt dazu ein, den Rang mit tatsächlicher Kampfkraft zu verwechseln. Ein F-Magier mit gutem Plan kann einen stärkeren Gegner schlagen, ohne dass sein Rang sich ändert. Die ursprüngliche Formulierung „objective Evolution state“ ist ihrerseits ungenau: Der Rang steigt bei Level 15, bevor CLASS EVOLVED eine Klasse bestätigt.

Endfassung #26: „POWER RANK (F / E / D / C / B / A / S) is a person's objective Evolution band, set by Level, with or without membership; the Guild cannot grant it.“

Eine Zwischenfassung mit dem Zusatz „the Guild measures it“ habe ich verworfen. Sie verdrängte in einer Gildenszene mit Brettlesung den Dungeon-Kanon #35 (§11.6), und die Engine sagt das bei der Registrierung ohnehin selbst. Drei Engine-Zeilen sprechen von „measured strength“. Sie bleiben unverändert, denn Engine-Änderungen liegen außerhalb des Auftrags:
- Registrierung, `src/v4/commands.js:2111`: „the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks)“;
- Gildenkanon, `src/v4/guild.js:86`: „Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants“;
- Firewall-Korrektur, `src/v4/firewall.js:423`: „… a person's measured strength, a separate scale the Guild never grants.“

Sie passen zur Lore: Der Kristall liest einen objektiven Rang ab, die Gilde verleiht ihn nicht. Wird die Wortwahl je ohnehin überarbeitet, wäre „Level-set“ statt „measured strength“ passend. Ein Auftrag folgt daraus nicht.

### 11.3 GPT-L15-03: Trigger und organische Entdeckung

**Bewertung: alle drei Punkte berechtigt.** Die neuen Gegenproben scheitern auf `8d6c0d52` genau an diesen Stellen.

| Punkt | Lösung | Begründung |
|---|---|---|
| a) Wildschwein am Wirtshaus „with the painted boar's head“ | Sekundärschlüssel NOT_ANY entfernt. Schlüssel jetzt: ein Regex `/\bboars?\b(?!['’]s head)/i` sowie `tusker(s)`. Der Klartextschlüssel `wild boar` ist entfallen; er hätte ein Wirtshaus „Wild Boar's Head“ wieder ausgelöst (Prüflauf 2) | Die Ganzwortsuche behandelt „boar's“ wie „boar“. Ohne Ausnahme liefe die Karte in jedem Zug an diesem Bridge-Ort mit (≈ 110 Token). Mit NOT_ANY liefe sie nie, auch nicht bei einem echten Wildschwein. Ein einzelner Regex-Schlüssel ist hier die kleinste korrekte Lösung, keine Kette. Er ist natives SillyTavern (`parseRegexFromString`) und im echten SillyTavern 1.19.1 geprüft |
| b) `old timber bridge` | gestrichen. L1 hört auf `blackened beam`, `blackened old beam`, `scorched beam`, `burned/burnt bridge`, `Ash of the Bridge`, `called/named Ashbridge` | Die erste Entdeckung bleibt organisch über Wahrzeichen und Brauch von Ashbridge in `lore.json`: „the stone bridge with a blackened old beam set into its parapet“ (`blackened old beam`, nach Prüflauf 3 ergänzt, weil ein Schlüssel aus mehreren Wörtern nur als zusammenhängende Zeichenfolge passt) und „returning hunters touch the blackened beam for luck“ (`blackened beam`). Die Engine gibt beide mit der SETTLEMENT-Zeile bei der Ankunft an den Erzähler. Auch die Frage nach dem Stadtnamen zählt |
| c) `bard`, `minstrel` | gestrichen. L2 hört auf `Grey Ford (Company)`, `Lantern That Did Not Go Out`, `lost/missing company`, `ballad(s)`, `old song(s)`, `roll of the lost`, `roll of the fallen` | Ein Sänger allein ist kein Anlass, eine Ballade schon. #60 nennt jetzt die „roll of the lost“ der Gildenhallen; dort steht die Kompanie noch als vermisst. Gelegentliche Mehrfachaktivierung bei Balladen ist harmlos und bleibt. Den Legendennamen muss niemand kennen |

### 11.4 #15–#19: Klassenwissen statt Evolutionsgerüst (§10, Punkt 1)

Die fünf Einträge waren Gerüste zur Erzeugung von Evolutionsoptionen. Sie enthielten Kernidentität, Lieblingswerte (STR/VIT …), „Plausible axes“ und Anweisungen wie „Build from observed behavior“. Optionen und Klassen vergibt nur die Engine (#14, Vertragszeile 23). Die Basisklassenregeln stehen in #13.

| uid | jetzt | Schlüssel |
|---|---|---|
| 15 | CLASS LORE — Warriors | Warrior class/path/evolution, `as a Warrior` |
| 16 | CLASS LORE — Mages | Mage class/path/evolution, `as a Mage` |
| 17 | CLASS LORE — Guardians and protectors | Guardian class/path/evolution, `as a Guardian` |
| 18 | CLASS LORE — Rogues and duelists | Rogue/Duelist class/path/evolution, `as a Rogue`, `as a Duelist`, `fencing school`, `fencing salle` |
| 19 | CLASS LORE — Archers, rangers and scouts | Ranger class/path/evolution, `as a Ranger`, archer/hunter evolution |

- **Erhalten:** Kampfstile und Spezialisierungen als Weltwissen: wofür erfahrene Kämpfer bekannt sind („known for what they kept doing“), wo man es lernt, woran man sie erkennt.
- **Entfernt:** Basisklassenregeln, Werte und jede Anweisung, Optionen zu erzeugen.
- **Guardian, Duelist, Ranger:** Sie sind keine Klassen von Regelwerk 2. Ich habe sie deshalb als Berufe und Traditionen geschrieben, sie gelten so in beiden Regelwerken. #18 deckt den Rogue von Regelwerk 2 mit ab.
- **Gegen Klischees:**
  - „the word "Rogue" says nothing about honesty“;
  - umgangssprachlich ist ein Ranger Späher oder Forstwart; Tierbegleiter und Naturmagie sind seltene Pfade;
  - der Begriff „druid“ ist gestrichen, weil der Kanon ihn nicht kennt.
- **Trigger:**
  - Ein Klassenwort mit class/path/evolution, oder `as a <Klasse>` wie bei der Registrierung („register me as a Rogue“). Nie das bloße Wort: „a rogue wolf“ oder „the warrior at the gate“ lösen nichts aus.
  - Die alten Schlüssel feuerten im Korpus nie. Mit `as a …` feuert #18 in den drei Registrierungszügen des Korpus, bei +0,1 Token im Mittel.
  - Prüflauf 2 hielt diese Ergänzung für entbehrlich. Ich habe sie trotzdem aufgenommen, weil der erhaltene Inhalt sonst nie erreicht würde.
- **Länge:** zusammen 19 Token kürzer als die Gerüste.

### 11.5 Eigenprüfung der übrigen neuen Lore

Prüflauf 2 ging über die ganze Endfassung (Kanon/Engine, Trigger, Sprachqualität, Vollständigkeit) und fand nur Kleinigkeiten. Übernommen:
- **#60:** „roll of the lost for members who died“ hätte die Grey Ford Company zu Toten erklärt, obwohl L2 sie als vermisst führt. Jetzt heißt es „a roll of the lost“: Das umfasst tot und vermisst und ist kürzer als der Vorschlag der Gegenprüfung.
- **#19:** „not a druid“ ist gestrichen.
- **#18:** „on the march“ wird zu „in Duskreach“, weil die Wendung im Englischen als Truppenmarsch gelesen wird.
- **#69:** Der Schlüssel `wild boar` ist entfallen (§11.3).
- **#50:** Wortstellung, wie oben.

Belassen nach Gegenprüfung:
- #15 „or leading others, a name only those others can give“: elliptisch, aber lesbar, und es bewahrt die Nuance, dass nur die Gefolgschaft einen Anführer so nennt;
- #42 „licences“ (§11.1).

Meine eigene Suche nach weiteren Anspruchs- und Pflichtwörtern („licence“, „permit“, „papers“, „must“, „only with“, „never“, „always“, „toll“, „fee“) über alle neuen Texte fand nichts Weiteres. Die Treffer beschreiben NPCs, Tendenzen oder Kanon.

### 11.6 Gegenproben und Fassungsvergleich

Die Messung folgt §6: 2.646 echte Generationen, SillyTavern-1.19.1-Regeln, Budget 1.800, Tiefe 2, cl100k + 6. Zu den bisherigen 27 Proben kommen zehn neue:
- ein Wildschwein am Wirtshaus „Boar's Head“ sowie das Wirtshaus allein;
- „Boar's Head“ in einer Jagdszene;
- eine Holzbrücke und ein Barde;
- eine Ballade und die „roll of the lost“;
- „Why is it called Ashbridge?“;
- die Frage nach dem Rogue-Pfad;
- eine Gegenprobe mit „rogue wolf“ und „warrior“.

| | v0.14 | Kandidat `8d6c0d52` | **Endfassung** |
|---|---|---|---|
| Einträge / konstant | 50 / ≈ 362 | 75 / ≈ 337 | 75 / ≈ 337 |
| World Info je Generation, cl100k | Ø 700, max 1.783 | Ø 733, max 1.785 | **Ø 735, max 1.791** |
| Engine-Schätzung | Ø 773, p50 683, p95 1.397, max 1.979 | Ø 793, p50 701, p95 1.386, max 1.937 | Ø 795, p50 703, p95 1.390, max 1.940 |
| aktive Einträge | Ø 4,00 | Ø 4,21 | Ø 4,21 |
| Generationen mit Budgetschnitt | 6 (9 Einträge) | 13 (20) | 14 (21) |
| Proben bestanden | 10 / 37 | 30 / 37 | **37 / 37** |

Gemessen auf `23f1dbff` und auf `d847e975` wiederholt: Die Ergebnisse sind bytegleich, weil `blackened old beam` in den Tiefe-2-Fenstern des Korpus nicht vorkommt.

Nach Szene (Engine-Schätzung, Ø; Kandidat → Endfassung): Stadt 762 → 764, Reise 839 → 843, Wildnis 655 → 656, Kampf 687 → 688, Gilde 1.377 → 1.383, Gildenbrett 1.300 → 1.308, Dungeon 701 → 701.

- **Last:** Die Endfassung kostet +2 Token je Generation mehr als der Kandidat, also **+35 gegenüber v0.14**. Das Ziel lag bei ≤ 100–150.
- **Budgetschnitte:** Der einzige zusätzliche Schnitt liegt in einer Gildenszene mit Brettlesung ([Vergleich](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/messung/schnittvergleich_kandidat_endfassung.txt)). Der Kandidat nutzte dort 1.791 von 1.800 Token, die Endfassung braucht 9 mehr. Verdrängt wird deshalb das allgemeine Religionsgerüst #5 (Order 180). Insgesamt fallen in den 14 Schnitt-Generationen 21 Einträge weg: #5 12×, Wildschweine #69 3×, Wölfe #68 2×, je einmal Goblins #65, Snapper #72, Gerüchte #38 und Flussvolk #51. Das ist ein Schnitt der Art, die nach §10, Punkt 2 akzeptiert ist.
- **Dungeon-Kanon:** Eine Zwischenfassung (längere Power-Rank-Formel, „roll of the lost for members who died“) verdrängte dort den Dungeon-Kanon #35. Die Endfassung hält #26 und #60 deshalb knapp; #35 bleibt in allen 2.646 Generationen erhalten.
- **Kandidat und v0.14:** v0.14 fehlen die neuen Karten. Der Kandidat scheitert an den sieben Proben zu GPT-L15-03 und zu den Klassenkarten.

**Echter SillyTavern 1.19.1** (isolierte Sandbox, Mock-Provider, keine Schlüssel; [Belege](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/st_sandbox/)): zwei Läufe mit der Endfassung und den Probesätzen zum Review, je `campaign_current` 70/70. In beiden Läufen sind 6 von 6 World-Info-Blöcken aus den Einträgen rekonstruiert und identisch mit dem Simulator. Beide Läufe habe ich auf `d847e975` wiederholt, mit denselben Aktivierungen.
- **Aktiv:**
  - L2 über „roll of the lost“;
  - L1 über „called Ashbridge“;
  - die Wildschweinkarte über „a young boar … in the inn yard“ am „Boar's Head“;
  - „Rogues and duelists“ über die Frage nach dem Rogue-Pfad.
- **Still:**
  - das Wirtshausschild allein;
  - Holzbrücke, Barde und Spielmann.

**Gezielte Tests** (keine vollständige Engine-Regression): `tests/unit/*`, `board_1021`, `patch9a`, `live_runner/preflight`, `live_runner/live_runner`: **264 von 264**. `tests/unit/lorebook.test.js` prüft zusätzlich:
- das Wildschwein am Wirtshaus, „Wild Boar's Head“ ohne Auslösung;
- Holzbrücke, Barde und Spielmann ohne Legende; mit Legende: Wahrzeichen und Brauch von Ashbridge im genauen Wortlaut von `content/lore.json`, die Frage nach dem Stadtnamen, eine Ballade und „roll of the lost“;
- die Klassenkarten bei Registrierung und Pfadfrage, nicht bei „rogue wolf“;
- die Power-Rank-Definition;
- keine Zollmarke als Durchfahrtsrecht, keine Garantie gegen Spuk, Restday ohne geschlossene Gildenhalle;
- „roll of the lost“ ohne „who died“;
- Klassenkarten ohne Gerüst, Werte und „druid“.

### 11.7 Für das abschließende GPT-Gegenreview

- **Endfassung:** `avereth-engine/lorebook/Avereth_World_Lore_v0.15.json` in Commit [`d847e975`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d847e9751d08ce7ad946064c18e2214652d85322) auf `experiment/211-openrouter-helper-single-runner` (Git-Blob `09a48c83`). Das ist der verifizierte endgültige Commit für das abschließende GPT-Gegenreview.
- **Änderungen gegenüber dem ersten Kandidaten:** `git diff 8d6c0d52 d847e975 -- avereth-engine/lorebook avereth-engine/tests/unit/lorebook.test.js avereth-engine/docs/LOREBOOK.md`.
- **Faktenprüfung (Prüflauf 3):** 20 Befunde zu Bericht, `docs/LOREBOOK.md`, Projektstand und Register, 10 bestätigt und behoben: das Engine-Zitat in §11.2, Order 180 für #5 (§4, §6, §11.6), die Kennzeichnung der Kandidatenzahlen in §1, der Wahrzeichen-Schlüssel für L1, die Liste der verdrängten Einträge, Ø 735 in der Einrichtungstabelle, die Remote-Zeile im Projektstand und ein Quellkommentar ([Ergebnis](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/gegenreview/pruefung3_dokumentation.json)).
- **Abschlussprüfung (Prüflauf 4):** Zwei unabhängige Prüfer gingen über `d847e975` und die Doku-Korrekturen, jeder Befund wurde gegengeprüft ([Ergebnis](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/gegenreview/pruefung4_endkandidat.json)).
  - Bestätigt: Der Lorebook-Diff gegenüber `23f1dbff` betrifft nur die Schlüssel von #73. Der neue Schlüssel löst L1 auf dem Wahrzeichen aus und sonst nichts. Der Test prüft, was er nennt. Engine-Zitate, Order-Werte, Schnittzahlen, Commits, Git-Blobs, Links und die Herkunft der ST-Läufe stimmen. `src/` und `content/` sind gegenüber `bcfd7a58` unverändert. Ein Prüfer ließ zusätzlich die vollständige Testsuite laufen: 4.176 von 4.176.
  - Behoben: Umfangssatz im Projektstand (der Branch enthält auch die Messwerkzeuge in `tools/`), eine fehlende Leerzeile in §1, zwei ältere Order-Bereiche in §4.
  - Widerlegt: zwei Befunde, begründet im [Belegordner](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/gegenreview/README.md).
- **Bausteine:** [Quellen](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/quellen/); `build.py` erzeugt die Datei bytegleich aus v0.14 `bcfd7a58`. Messung, Proben und Prüfläufe liegen im [Belegordner](AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06/README.md).
- **Status:** nicht installiert und nicht freigegeben. Der laufende User26-Test bleibt unberührt.
