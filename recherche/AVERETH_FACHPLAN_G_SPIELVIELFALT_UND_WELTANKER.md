# Avereth – Fachplan G: Spielvielfalt, Weltanker, Entdeckungen und langfristige Motivation

**30.11.2026 · technischer Fach- und Implementierungsplan, keine Produktimplementierung, keine Kanonänderung, keine D+-Freigabe. O-G1–13 und GPT-FG-01–07 am 30.11.2026 vom Nutzer bestätigt und im Register dokumentiert (§16).** Feste Produktbasis: .277 `cd5a9536642524b8cb8e47140aae1e6258445928` (technisch abgenommen, unabhängig reviewt). Laufende .278 (Fachplan B Paket 1, Fachplan C Stufe C-0) ist nicht Grundlage und wird nur als Schnittstelle berücksichtigt. Remote-HEADs bei Beginn: `main` `5a5a2511`, Entwicklungsbranch `27bd6846` (noch keine .278-Commits sichtbar).

[Belegordner](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER/README.md) · [Forschung G](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Nutzerentscheidungen G1–G13](AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) · [Fachplan C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) · [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) · [Fachplan E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) · [Register](../ideenregister/REGISTER.md)

## Kennzeichnung

**[K]** Code an `cd5a9536` gelesen (Zeilen in [Beleg 01](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER/01_CODEBELEGE_277.md)) · **[Z]** bestätigte Nutzerentscheidung (Register-ENT) · **[P]** Planungsprototyp dieses Plans, ausgeführt · **[X]** Planungs- oder Ausgangswert, keine Balance · **[N]** neu vorgeschlagen, noch nicht entschieden (offene Detailentscheidung §16).

Verbindliche Grundlage: G1–G13 (ENT-148–ENT-160) mit GPT-G-01–07; Fachplan D mit O1–O12 (ENT-117–ENT-128); Fachplan B mit D1–D7 (ENT-129–ENT-135); Fachplan C mit C-F1–C-F7 (ENT-136–ENT-147); Fachplan E mit O-A1…O-W1 (ENT-162–ENT-173), insbesondere GPT-E-07 (ENT-173): *E liefert Wirtschafts- und Mechanikrahmen, G die besonderen Inhalte; keine konkurrierenden Systeme.* Bestätigte Richtungen werden hier nicht erneut zur Entscheidung gestellt.

---

## 0. Kurzfassung

1. **Eine gemeinsame Ankergrundlage für D und G.** Questanker (Fachplan D) und Weltanker (G) teilen einen Datensatz, einen Bestand `s.anchors`, ein Modul `src/v4/anchors.js` und eine Eventfamilie `anchor.*`. Ein Anker gehört entweder der Welt oder einem Vertrag. Verträge referenzieren vorhandene Weltanker und deren Bindung statt einer zweiten Identität (N2/O2-B, O-G1-A). Offenlegung und Suchberechtigung bleiben vertragsbezogen; keine Übertragung von Zielcredit vor Annahme. Weltanker existieren unabhängig von jedem Auftrag (G2).
2. **Existenz ist abgeleitet, Details werden bei Kontakt festgeschrieben.** Der *Weltankerplan* entsteht bei Kampagnenbeginn deterministisch aus Inhalt und Seed. Ankerorte stehen wie die .277-Orte mit `known: 'unknown'` im Ortsbaum [K]. Inhalt, Wächter und Merkmale schreibt `anchor.established` erst beim ersten relevanten Kontakt fest – nach dem Muster `dungeon.established` [K]. Das ist keine zweite Zustandsbank: Alles ist gefaltetes Eventlog.
3. **Sieben Schichten, getrennt geführt:** Existenz im Weltbestand → reservierte/etablierte Identität → Wissen einzelner Personen → Spielerwissen → tatsächliche Begegnung/Entdeckung → mechanische Materialisierung → Einmaligkeit (§2.3).
4. **Stabile Identität gegen Farmen.** Wertvolle Besonderheiten hängen nur an Inhalt oder am festen Reichsplan, nie an erzählten oder vom Board angelegten Orten. Außergewöhnliche Populationsindividuen kommen aus einem **begrenzten Reichsvorrat**. Prototyp FG01: Je-Ort-Chancen wachsen mit jedem gelesenen Board von 5,5 auf 16,6 Besonderheiten in 30 Tagen, Artschlüssel durch erfundene Artnamen von 1,8 auf 6,8. Der Vorrat bleibt bei höchstens K = 3 je Reich; eine Revision verschiebt eine Zuordnung, vermehrt sie aber nie [P].
5. **Entdeckung ohne neuen Würfel.** Wege zum Anker: Bericht (Gerücht B 3A, Person, Karte, Gildenwissen, Board/Fachplan D), Hinweis im vorhandenen PULSE-Fenster (B 2A „Weltbeleg“, Schlüssel `anchor:…`), die vorhandene Suchprobe im Umland, Ankunft. Offene Schätze und gewöhnliche Lagerbeute sind ohne Suchwurf zugänglich, Verborgenes braucht Suche oder eine passende Handlung (GPT-G-02).
6. **Unikatmerkmal am echten Ausrüstungspfad.** Eine einzige Erweiterung von `effectSources` macht das Merkmal eines *getragenen* Stücks zur dritten Effektquelle neben Passiven und Klassenmerkmal, unter denselben Gesamtgrenzen. Rot/Grün-Probe FG03 auf .277: Heute verliert der Ausrüstungsbefehl das Merkmal. Mit 7 Zeilen an zwei Stellen wirkt es im Kampfschnappschuss (Magieresistenz 0 → 5), endet beim Ablegen, wirkt nicht im Gepäck, bleibt gedeckelt (MATK 28 = 28) und hält seine Kampfbedingung ein (ATK +0 → +2 unter 50 % LP) [P]. Die übrigen Pfade (NPC-Beute verliert das Merkmal heute ebenfalls; Party, Handel, Übergabe, Anzeige) sind einzeln benannt (§5.2).
7. **Anfertigung ist ein Engine-Angebot.** Ein Handwerker bietet aus Alarics tatsächlich gehaltenen Materialien und Trophäen zwei bis drei plausible Ausführungen an. Grundlage ist der vorhandene Mechanismus fester Spezialistenangebote (`openEquipmentStock`) [K]. Material, Honorar und Dauer werden mit der Annahme gebucht, das Stück entsteht bei der Übergabe. Es gibt keine Rezeptbuchpflicht, keinen Verschleiß und keinen Grind; die Mengen bleiben offen (G6, GPT-G-05).
8. **Meister sind Weltanker mit belegbaren Bedingungen.** Die vorhandene Lehrzusage (`teachingCommitment`) bleibt das Tor [K]. Neu ist nur eine Bedingungsprüfung für belegbare Voraussetzungen (Tat, Proficiency, Rang, Gebühr). Die Zustimmung des NPCs bleibt frei, und nicht jeder Meister verlangt etwas (G7).
9. **Siedlungseigenart zuerst, dann Händlerfahrplan, Kalender später.** Der Fahrplan läuft über die festen Routenknoten bei Kampagnenbeginn und berücksichtigt gebuchte Abweichungen. Prototyp FG02: Neue Siedlungen ändern nichts. Die Variante „alle aktuellen Siedlungen“ hätte 109 von 120 vergangenen Tagen rückwirkend verschoben. Die Wiederaufnahme nach einer Mitreise beginnt am tatsächlichen Ort mit einer Etappe, kein Teleport [P].
10. **Pakete.** Klein und eigenständig: Unikatmerkmal (G-K1), Siedlungseigenart der Inhaltssiedlungen (G-K2), Herkunftsprüfung erzählter Funde (G-K3, zurückgestellt; keine pauschale Grenze). Gemeinsam mit D: Ankerkern (G-M0 = Teil von D1a), Fundstätten (G-M1), Populationsbesonderheit (G-M2, mit D1b/D2), Meister (G-M3). Gemeinsam mit E: Anfertigung (G-M4, E5/C5), neue Dungeons mit Gründungsmerkmal (G-M6, E2). Eigene spätere Etappen: Händler (G-M5), Reichsplan aus Vorlagen, Legendenanker, Lebensbilanz-UI, Zyklusmerkmale, Bosssignaturen, Irrläufer und Kalender. **Kein zusätzlicher Modellaufruf**; neue Kontextzeilen nur bei Anlass, 25–55 Tokens [X].

---

## 1. Grundlagen und Abgrenzung

### 1.1 Bestätigte G-Richtungen und ihre technische Folge

| Entscheidung | Technische Folge in diesem Plan |
|---|---|
| G1-B · weltverankert (ENT-148), GPT-G-01 | Wert hängt an Weltankern mit stabiler Identität. PULSE würfelt keine Besonderheit; die vorhandene Zufallsbeute und die Bossbelohnungen bleiben (§2, §3.6). |
| G2-B · Weltanker v1 + Narratorführung und Inhalt (ENT-149), GPT-G-02 | gemeinsame D-Ankergrundlage, Fundstätten und Populationsbesonderheiten zuerst; offene Beute ohne Suchwurf (§2, §3) |
| G3-B · seltene Individuen in Populationen (ENT-150) | Reichsvorrat, sichtbare Zeichen, keine Prosa-Designation; Irrläufer nur vorgemerkt (§4.1) |
| G4-B · Dungeonmerkmale und neue Dungeons (ENT-151), GPT-G-03 | Gründungsmerkmal und Entdeckbarkeit nur in **neuen** Dungeons; Einstiegsdungeons mechanisch unverändert (§4.3) |
| G5-B · Unikatmerkmal unter Caps (ENT-152), GPT-G-04 | ein Merkmal aus vorhandenem Effektvokabular, getragen wirksam, echter Ausrüstungspfad (§5.1–5.3) |
| G6-B · freiwillige Anfertigung (ENT-153), GPT-G-05 | Engine-Angebot des Handwerkers mit echtem Materialverbrauch, Honorar, Zeit, Übergabe; keine festen Rezeptmengen (§5.4) |
| G7-B · Meister und Lernquellen (ENT-154) | Anker `teacher`, belegbare Bedingungen, vorhandene Lernregeln (§6) |
| G8-B · Eigenart → Händler → Kalender (ENT-155), GPT-G-06 | Reihenfolge der Pakete; Fahrplan über feste Knoten mit gebuchten Abweichungen (§7) |
| G9-B · Vorhaben und Lebensbilanz (ENT-156) | Schnittstellen zu QUEST-12 (N5), Journal/Bestiarium als Projektion, Begleiterentwicklung bei C/E (§8) |
| G10-B · Taten ohne Challenge-Bonus (ENT-157), GPT-G-07 | Taten aus tatsächlicher Leistung auch ohne vorherige Erklärung, gemeinsames Tatenbuch, kein Bonus (§8.3) |
| G11-A · Bossbeute beobachten (ENT-158) | kein vorsorglicher UI-/Beutepatch; Beobachtungspunkt User22 (§17) |
| G12-B · Legenden mit Spuren (ENT-159) | Legendenanker als spätere Etappe; Weltwahrheit getrennt von Perspektivwissen (§3.7) |
| G13-A · Register vollständig (ENT-160) | WELT-24/25/26/27, MON-07, PROG-15/16, PARTY-08, TECH-18 sind die Registerbezüge; zurückgestellte Ideen bleiben zurückgestellt |

### 1.2 Was andere Fachpläne bereits festlegen (hier nur genutzt)

- **Fachplan D:**
  - Vertrag v2, Anker-Variante A3: Orte im Weltbestand; Personen, Objekte und Kreaturen als reservierte Identität (O2-B).
  - Bindungsregeln §6.3, organisch erweiterbares Suchgebiet (O3-B).
  - Leistungsschlüssel (O7-A), Tatenablage `career.deeds` §12.
  - HIDDEN-Zeilen für Erzähler und Extractor nur im Suchbereich, Einrastprüfer in Eventreihenfolge.
- **Fachplan B:**
  - gemeinsamer Hinweisplatz `hintSlot` mit Schlüssel `anchor:<slot|population|place>:<id>` (§2.4);
  - Weltbeleg `anchorFor` (2A); seltene Spielart „etwas Bemerkenswertes“ etwa 1 von 20 offenen Fenstern (2B);
  - Gerüchte beim Kontakt `publicMatters` (3A); Kalender `settlementCalendar` übernimmt G03 (3C).
- **Fachplan C:** Absichten als Thread-Art `plan` mit `plansAt`, Anliegen `agenda`, gemeinsame Geschichte `sharedHistory`, Sichtbarkeitstabelle §6 (C-F4-A, GPT-C-06).
- **Fachplan E:**
  - Rangtabellen und Sortimentsprofile (C1/C2), Einzelstücke mit `provenance` (C3), Honorarrichtwert der Anfertigung 40–60 % des Zielpreises [X] (C5);
  - Etagenstruktur E2 mit festen Spannen, `with`, `retinue`, Startbändern;
  - erste obere Etagen in neuen Dungeons (O-A1-A); Taten E4 in `career.deeds`.

### 1.3 Leitplanken

- Spielerhoheit: keine Pflichtfolge, keine Pflichtdialoge, keine automatische Startquest, keine Sammellisten.
- NPC-Autonomie: Meister, Handwerker und Händler dürfen ablehnen; eine Bedingung erzwingt keine Zustimmung.
- Kein Pity, kein Neu-Würfeln, keine Farmmechanik über Warten, Rasten, Boardlesen oder Umbenennen (ENT-161, GPT-G-01).
- Keine zweite Zustandsbank, keine Hintergrundsimulation, keine Echtzeit, keine PC-Skalierung, keine D+-Freigabe.
- Keine parallele Bonusengine, keine freien Modellwerte, keine konkurrierenden Preis-, Ausrüstungs-, Handwerks-, Lern- oder Tatensysteme (ENT-173).
- Keine Save-Migration (ENT-54); Abnahme mit neuer Kampagne je Build.

---

## 2. Gemeinsame Weltankerarchitektur

### 2.1 Architekturvarianten

| Variante | Beschreibung | Vorteile | Nachteile | Bewertung |
|---|---|---|---|---|
| **W1 Quest-zentriert** | Besonderheiten existieren nur als Questanker eines Vertrags | keine neue Struktur | widerspricht G2 („darf nicht erst existieren, weil der Spieler einen Auftrag annimmt“) | verworfen |
| **W2 Getrenntes Weltankersystem** | eigenes Modul, eigener Bestand, eigene Events neben D | unabhängig planbar | zwei Identitäts-, Bindungs- und Sichtbarkeitslogiken; konkurrierende Architektur | verworfen |
| **W3 Alles vorab materialisiert** (D-Variante A1) | Objekte, Personen und Kreaturen bei Start als verborgene Entitäten anlegen | stabile IDs | jeder Verbraucher braucht Sichtsperren; Lecks, vorweggenommene Begegnung (Fachplan D §2.2) | verworfen |
| **W4 Rein virtuell** | Anker nur als reine Funktion aus Seed und Inhalt, Ereignisse erst bei Bindung | billig, keine Startdaten | Querbezüge (Gerücht, Vertrag, Journal) ohne festen Datensatz schwer nachvollziehbar; Detailänderung bei späterem Inhalt im selben Build schwer prüfbar | als Unterbau übernommen, allein zu schwach |
| **W5 Gemeinsamer Ankerbestand: abgeleitet, bei Kontakt festgeschrieben** | Plan aus Seed und Inhalt bei Start; Ankerorte im Ortsbaum `unknown`; `anchor.established` beim ersten Kontakt; ein Bestand `s.anchors` mit Eigentümer Welt oder Vertrag; gemeinsame Bindung und Sichtbarkeit | eine Architektur für D und G; Revision und Swipe durch Events; keine Lecks (A2-Prinzip); stabile Identität | Abstimmung mit D1a nötig (Speicherort der Questanker) | **empfohlen** |

**Eigentümer und Speicherort (O-G1-A / W5a bestätigt, mit Fachplan D §3.2 abgestimmt):**
- **W5a (bestätigt):** Questanker liegen ebenfalls in `s.anchors` (`owner: {kind:'quest', quest, key}`). Der Vertrag hält nur Schlüssel → Anker-ID (`anchors: {a1: 'anchor.q.<quest>.a1'}`). Das Bindungsevent ist `anchor.bound`; der bisher geplante separate Quest-Bindungsevent entfällt. Vertragsbezogene Offenlegung und Suchberechtigung bleiben in den unveränderlichen Vertragsbedingungen, nicht als zweite Ankeridentität.
- **W5b (nicht gewählt):** Questanker bleiben im Vertrag wie in Fachplan D §3.1, nutzen aber dasselbe Datensatzschema, dasselbe Modul und dieselben Bindungs- und Sichtbarkeitsfunktionen.
- **Abwägung:** W5b ändert D nicht, behält aber zwei Speicherorte. W5a vereinfacht Gerüchte, Journal und Wiederverwendung.
- In beiden Fällen gilt O2-B unverändert: reservierte Identität bis zum zulässigen Weltvorgang.

### 2.2 Datensatz eines Ankers (gemeinsam für D und G)

```json
{
  "id": "anchor.w.duskreach.cairn_hollow",
  "owner": { "kind": "world" },
  "kind": "site",
  "origin": "content",
  "place": "loc.duskreach.cairn_hollow",
  "near": "loc.ashbridge",
  "rank": "F", "levels": [4, 9],
  "lore": { "secrecy": "local", "public": "old cairns north of Thornfell Woods that herders avoid" },
  "discover": { "search": "moderate", "signs": ["a ring of toppled standing stones", "crows over a slumped mound"] },
  "access": "hidden",
  "features": [ { "key": "f1", "kind": "obstacle", "name": "the slumped capstone over the barrow mouth", "hidden": true, "stat": "PER", "difficulty": "moderate" } ],
  "contents": [
    { "key": "c1", "kind": "object", "access": "open",   "reserved": "obj.w.cairn_hollow.c1", "spec": { "name": "grave dust", "kind": "resource", "qty": 2 } },
    { "key": "c2", "kind": "object", "access": "hidden", "behind": "f1", "reserved": "obj.w.cairn_hollow.c2",
      "spec": { "name": "fine F-Rank dagger with a worn crest", "profile": { "base": "dagger", "quality": "fine", "rank": "F" },
                "provenance": { "origin": "heirloom", "place": "loc.duskreach.cairn_hollow" } } },
    { "key": "c3", "kind": "knowledge", "access": "hidden", "behind": "f1", "fact": "fact.w.hollow_king_retainer", "visibility": "learnable" }
  ],
  "guardian": null,
  "links": [ "anchor.w.duskreach.hollow_king" ],
  "established": { "turn": 31, "minute": 7710, "by": "report" }
}
```

| Feld | Bedeutung | Regel |
|---|---|---|
| `id` | `anchor.w.<reich>.<slug>` (Welt) bzw. `anchor.q.<quest>.<key>` (Vertrag) | nie wiederverwendet; aus Inhalt bzw. Plan, nie aus Erzählung |
| `owner` | `world` oder `{quest, key}` | ein Vertrag bindet einen Weltanker per `ref`, er besitzt ihn nicht |
| `kind` | `site`, `object`, `person`, `creature`, `population_special`, `teacher`, `specialist`, `merchant`, `dungeon`, `legend`, `fact` | geschlossene Liste |
| `origin` | `content` (handgeschrieben), `plan` (Reichsplan aus Vorlagen, später), `guild` (Vertragsanker, D) | bestimmt Herkunft und Prüfung |
| `place` | Ort des Ankers im Ortsbaum | Ankerorte entstehen nur im Startbaum (Weltbestand) oder bei Vertragsveröffentlichung (D) |
| `near` | Siedlung, zu deren Umland der Anker gehört | Grundlage für Ortskunde-Gerüchte und Umlandsuche |
| `lore.secrecy` | `local` (Ortsansässige können davon gehört haben), `guild` (Gildenrecord), `secret` (nur benannte Träger oder Dokumente) | steuert Wissenswege (§2.3, Schicht 3) |
| `discover` | Suchschwierigkeit, sichtbare Zeichen | Zeichen nur im Umfang; nie Inhalt |
| `access` | `open`, `hidden`, `locked`, `guarded` | offen ohne Suchwurf (GPT-G-02) |
| `contents[]` | Inhalt aus geschlossenem Katalog, je Eintrag `reserved` ID | bei `anchor.established` fest; einmalig |
| `features[]` | Hindernisse und Gefahren | werden als vorhandene `feature.set` gebucht [K] |
| `guardian` | optionale Kreatur oder Person, als reservierte Identität | Profil fest, erst bei Begegnung materialisiert |
| `links` | Bezug zu Legenden oder anderen Ankern | Spurenkette als Daten, keine Pflichtfolge |

Gefaltete Zustandsfelder (nur durch Events): `established`, `found` mit getrennten Belegarten für eigenständige Lokalisierung und tatsächliche Inhaltsentdeckung (wie, wo, Zug, ggf. Inhaltsschlüssel), `bound` (Schlüssel → reale ID), `assigned` (Populationsträger), dauerhaft materialisierte Inhaltsschlüssel als Eventlog-Projektion. Bericht (`place.reported`) und Besuch (`scene.moved`/`visitEvents`) bleiben eigene Belege. `spent` beschreibt verbrauchte/entnommene Inhalte nur als Projektion, niemals allein den aktuellen Besitz. GPT-FG-01/02: einmal materialisiert bleibt einmalig, auch nach Verkauf, Weitergabe, Verbrauch oder Zerstörung.

### 2.3 Die sieben Schichten

| # | Schicht | Datenquelle | Wer sieht es | Entsteht durch |
|---|---|---|---|---|
| 1 | **Existenz im Weltbestand** | Weltankerplan (Inhalt + Seed), Ankerort im Startbaum mit `known: 'unknown'` | Engine; Narrator/Extractor nur gefiltert | `campaign.started` (Ort), Plan als reine Funktion |
| 2 | **Reservierte oder etablierte Identität** | `s.anchors[id]` mit `reserved`-IDs | Engine | `anchor.established` beim ersten Kontakt (Bericht, Hinweis, Gerücht, Vertrag, Annäherung) |
| 3 | **Wissen einzelner Personen** | `lore.secrecy`; gebuchtes Wissen mit Quelle (`knowledge.gained`, Claims) | jede Person nur ihr eigenes | Ortskunde ableitbar für `local`; `secret` nur benannter Träger; Buchung erst durch erzählten Vorgang (B 3A) |
| 4 | **Spielerwissen** | `places[].known` (`reported`/`visited`), Alarics Fakten und Claims, tatsächlich erlangte Lokalisierungs-/Fundbelege | Spieler-UI, `#go`, Planner | `place.reported` (Bericht/Karte/Suche), Ankunft, Fund |
| 5 | **Begegnung oder Entdeckung** | `scene.moved`/`scene.entered`, `anchor.found` je Belegart, Bindung | Engine; Erzählung zeigt es | tatsächlicher Besuch, eigenständige Lokalisierung, konkreter Fund oder Begegnung; nicht bloß Bericht |
| 6 | **Mechanische Materialisierung** | `object.created`/`entity.created` mit reservierter ID | wie jedes Objekt bzw. jede Person | offen: bei Ankunft/Umschauen; verborgen: Sucherfolg oder Öffnen des Merkmals; Wächter: Begegnung |
| 7 | **Einmaligkeit** | reservierte IDs, dauerhafte Materialisierungsbelege, `anchor.found` einmal je fachlicher Belegart/Inhalt, Leistungsschlüssel `anchor:<id>:<art>` | Engine | ein bereits existierendes Objekt wird nie neu erzeugt [K: `object.created` wirft bei vorhandener ID]; Tat einmal (O7-A) |

**Beispiel der Trennung:** Wirtin Marla in Ashbridge *kann* die Steinkreise kennen (Schicht 3, `local`). Alaric weiß davon erst, wenn sie es erzählt und der Extractor `place.reported` bucht (Schicht 4). Am Ort sieht er Steine und Krähen (Schicht 5). Der Dolch existiert erst nach erfolgreicher Suche unter dem Deckstein als Objekt (Schicht 6) und kann nie ein zweites Mal entstehen (Schicht 7).

### 2.4 Stabile Identität von Regionen und Populationen (GPT-G-01)

**Befund [K]:**
- Das Gildenboard legt Jagdhabitate als neue Orte `realm.<slug>` mit `population` an, wenn kein passender bekannter Ort existiert (`guild.js` `bookBoard`).
- Die Erzählung legt jederzeit Orte an.
- In 17 kurzen persönlichen Läufen entstanden so 84 Orte (Forschung G, G01).

**Prototyp FG01 [P]** (30 Spieltage, 300 Kampagnen, Chance 10 % bzw. Vorrat K = 3):

| Bindung | normal (1 Board/Tag) | eifrig (3 Boards/Tag) | Erfinder (+2 erzählte Habitate/Tag) |
|---|---:|---:|---:|
| O · Chance je neu angelegtem Ort | 5,5 | 16,6 | 11,7 |
| A · Chance je Artschlüssel (Körperplan + Art) | 1,8 | 2,0 | 6,8 |
| **V · Reichsvorrat** | **3,0** | **3,0** | **3,0** (Maximum 3) |

**Regeln (empfohlen):**
1. **Wertvolle Anker entstehen nur aus Inhalt oder dem festen Reichsplan bei Kampagnenbeginn**, nie aus einem erzählten, vom Board angelegten, umbenannten oder geteilten Ort.
2. **Orte der Erzählung und des Boards erzeugen keinen zusätzlichen wertvollen Weltanker.** Sie können Schauplatz einer Entdeckung sein, wenn ein Anker sie über `near`/Umfang einschließt (§3.3), oder eine deterministisch geeignete Population für einen bereits vorgesehenen Vorratseintrag tragen. Gewöhnliche Orte, Lager, Personen und Abenteuer bleiben organisch möglich (GPT-FG-03); D-Vertragsanker sind davon getrennt.
3. **Populationsbesonderheiten kommen aus einem begrenzten Reichsvorrat** und werden bevorzugt festen Inhaltshabitaten und ergänzend deterministisch geeigneten Populationen zugeordnet (`anchor.assigned`), innerhalb desselben vorab begrenzten Vorrats (O-G13-C). Nicht automatisch die erste passende Population wählen; konkrete Kandidatenauswahl und Zeitpunkt vor Umsetzung kalibrieren. Mehr Boards, neue Namen oder Teilungen erhöhen die Zahl nicht.
4. **Revision:** Entfällt der Zug, der die Population angelegt hat, entfällt auch die Zuordnung. Der ungebundene Vorratseintrag wird wieder nach derselben deterministischen Eignungsregel verfügbar; keine Neuzuweisung eines bereits wirksam gebundenen Individuums. Die Zahl bleibt gleich (FG01-Revisionsprobe).
5. **Umbenennen** ändert nichts, denn Schlüssel sind IDs. **Aufteilen** erzeugt neue Orte ohne Anker.

### 2.5 Module und Eventpfade

**Neues Modul `src/v4/anchors.js`** (gemeinsam mit D1a), reine Funktionen:

| Funktion | Zweck |
|---|---|
| `worldAnchorPlan(seed, content)` | deterministische Liste aller Weltanker-Stubs (Inhalt + Plan), ohne Ereignis |
| `anchorPlaces(plan)` | Ankerorte für `seedPlaces` (Startbaum, `known: 'unknown'`) |
| `establishAnchorEvents(s, content, id, by)` | `anchor.established` + `feature.set` bei erstem Kontakt; idempotent |
| `anchorScope(s, id)` | Orte, an denen der Anker gefunden, gebunden oder angezeigt werden darf (Ankerort mit Teilbaum; optional belegte Hinweis-Erweiterung O3-B) |
| `anchorsHere(s, at, {audience})` | Anker im Umfang dieses Ortes, gefiltert nach Publikum (`player`, `planner`, `narrator`, `extractor`) |
| `bindAnchor(s, d)` | gemeinsame Bindungsprüfung (Fachplan D §6.3) für `person.new`/`enter`/`object.new`/`creature.new` mit `anchor` |
| `materializeEvents(s, content, id, keys, how)` | `object.created`/`entity.created` mit reservierten IDs für offene bzw. gefundene Inhalte |
| `assignPoolEvents(s, content, place)` | Zuordnung eines Vorratsindividuums zu einer neu etablierten Population |
| `anchorLines(s, at, audience)` | Narrator- und Extractorzeilen (§9) |
| `localLore(s, settlement)` | Ortskunde-Kandidaten für B 3A (`publicMatters`) |
| `anchorValidate(state)` | Zustandsprüfung: eindeutige Bindung, keine fremde ID, Inhalte nur aus Katalog |

**Events (neu, Eigentümer `world.anchor`, Engine; Extractor schreibt keines davon):**

| Event | Wann | Beispiel |
|---|---|---|
| `anchor.established` | erster Kontakt | `{"t":"anchor.established","d":{"anchor":{…Datensatz §2.2…},"by":"report"}}` |
| `anchor.found` | belegte eigenständige Lokalisierung bzw. konkrete Inhaltsentdeckung, getrennt | `{"t":"anchor.found","d":{"id":"anchor.w.duskreach.cairn_hollow","stage":"located","how":"search","at":"loc.duskreach.cairn_hollow","turn":34,"seq":1}}` (Inhaltsfund: `stage: 'content'`, Inhaltsschlüssel; technischer Vorschlag) |
| `anchor.bound` | Bindung einer reservierten Identität (ersetzt/vereinheitlicht `quest.anchor_bound`) | `{"t":"anchor.bound","d":{"id":"anchor.w.ashbridge.old_splittusk","key":"self","ref":"mon.w.old_splittusk","at":"realm.duskreach.ashen_orchards","turn":52,"seq":2,"evidence":"a huge boar with a split tusk"}}` |
| `anchor.assigned` | Vorratsindividuum findet seine Population | `{"t":"anchor.assigned","d":{"id":"anchor.w.duskreach.pool.0","to":"realm.duskreach.ashen_orchards","turn":12}}` |

**Vorhandene Events, mitbenutzt [K]:**
- `place.created`, `place.updated` (Bericht, Besuch);
- `feature.set`;
- `object.created` mit `source.how: 'anchor'` und `provenance`;
- `entity.created`, `scene.entered`;
- `career.recorded` (Taten, D/E);
- `offer.created`, `transaction.completed`, `object.consumed`;
- `knowledge.gained`.

**Fold (`src/v4/domain.js`):** `s.anchors` als neue Sammlung neben `dungeons`, `features`, `quests`.
- `anchor.established` legt einen Datensatz an; gibt es ihn schon, ignoriert der Fold die Wiederholung.
- `anchor.found` gilt einmal je Anker und Belegart bzw. Inhaltsschlüssel; `anchor.assigned` einmal je Vorratseintrag. Bericht, Besuch und Materialisierung sind getrennt. Dieselbe `anchor.bound`-Identität darf über mehrere zulässige Vertragsreferenzen gelesen werden.
- `anchor.bound` gilt einmal je `(id, key)`.

Alle Events gehören zum Zugrecord; Swipe, Regenerate, Edit und Löschen verwerfen sie mit.

**Ownership (`src/v4/ownership.js`):** neue Zustandsart `anchors: {owner: 'world.anchor', engine: true}`. Extractor-Deltas erreichen sie nur über das Feld `anchor` an `person.new`/`enter`/`person.named`/`object.new`/`creature.new` (wie in D §7.3) und über `place.reported`.

**Validierung (`validate.js`):**
- Jede gebundene ID ist eindeutig.
- `reserved` liegt im Namensraum `obj.w.`/`npc.w.`/`mon.w.` bzw. `obj.q.`/…
- Inhalte stammen aus dem Katalog §3.2.
- Kein `anchor.found` vor `anchor.established`; kein eigenständiger Lokalisierungsbeleg allein durch Bericht; keine Materialisierung nach bereits gebuchtem Inhalt, unabhängig vom aktuellen Halter.

### 2.6 Wann wird ein Anker etabliert?

| Auslöser | Beispiel | Bemerkung |
|---|---|---|
| Bericht über den Ankerort (`place.reported` auf `place`) | Marla erzählt von den Steinkreisen | über `reportPlace` [K] |
| Hinweis im PULSE-Fenster wählt den Anker als Weltbeleg | Spur „crows over a slumped mound north of Thornfell“ | B 2A, Schlüssel `anchor:place:<id>`; kein neuer Würfel |
| Vertrag referenziert den Anker | Board veröffentlicht REACH/RECOVER mit `ref` | D: vorhandene Identität hat Vorrang |
| Alaric gelangt in den Umfang | Ankunft am Ankerort, Umlandsuche | §3.3 |
| Zuordnung eines Vorratsindividuums | Board legt Wildschweinhabitat an | §4.1 |

Bis dahin existiert nur der Stub. Ein nie berührter Anker kostet weder Events noch Kontext.

---

## 3. Entdeckungen und besondere Weltinhalte

### 3.1 Arten von Fundstätten

| Art | Zugang | Typischer Inhalt (Katalog §3.2) | Zeichen |
|---|---|---|---|
| verlassenes Lager | `open` (gewöhnliche Lagerbeute ohne Suchwurf) | Proviant, Werkzeug, einfache Waffe, wenige Münzen | Asche, Spuren |
| Banditenversteck | `guarded` oder `open` nach Vertreibung; Geheimfach `hidden` | Münzen, Diebesgut mit Herkunft (Eigentümer!), Ausrüstung | Rauch, Wachposten |
| Ruine | `open` + verborgener Teil | Bruchstücke, Material, Inschrift (Wissen) | Mauerreste |
| Grabstätte | `hidden`/`locked` | Grabbeigaben (fine), Grabstaub, Inschrift | Steinkreis, Hügel |
| Schrein | `open` + Kuriosität | Opfergaben (nicht nehmen = Weltfolge), Segen nur als Erzählung, Wissen | Bänder, Lichter |
| Versteck/Cache | `hidden` | Vorrat eines NPC (Eigentümer!), Karte | Markierung |
| Kuriosität | Merkmal mit Prüfung | Ausgang fest: Wissen, Material, Weg, Gefahr | ungewöhnliches Objekt |

**Eigentum [K-Regeln bleiben]:**
- Ein Inhalt mit benanntem Eigentümer, etwa das Diebesgut einer Händlerin, ist nicht herrenlos.
- Nehmen bleibt möglich, ist aber eine erzählte, gebuchte Handlung mit Weltfolgen; es gibt kein stilles Aufheben (F2-Regel: TAKE nur bei herrenlosen Bodenobjekten).

### 3.2 Inhaltskatalog und Wertgrenzen (Rahmen aus E, Werte [X])

| Inhaltsart | F-Anker | E-Anker | Herkunft und Regel |
|---|---|---|---|
| Material/Ressource | Körper-/Fundmaterial im Rang, 1–6 Einheiten | dto. | Werte aus Rangtabelle E C1 |
| Münzen | 5–60 cp | 30–250 cp | Fund, keine `coin.gift`-Umgehung: als Engine-Buchung |
| gewöhnliche Ausrüstung | common, gelegentlich fine | common/fine | Basis + Qualität, Profil von der Engine [K `itemProfile`] |
| besondere Ausrüstung | höchstens superior, selten; **Unikatmerkmal nur in ausgewiesenen Inhaltsankern** | dto. | `provenance` (E C3), Merkmal nach §5.1 |
| Verbrauchsgut | Tränke common/fine | dto. | Restaurations-Richtwerte [K] |
| Lehrquelle | Manual/Primer; Skill Stone nur in ausgewiesenen Inhaltsankern | Manual/Stone selten | `teaches` bei Etablierung fest [K `skillSource`] |
| Wissen | geheimer oder lernbarer Fakt, Karte (`place.reported how: written`) | dto. | Wissen ist Lohn (P5); Karte meldet anderen Anker |
| Nichts Wertvolles | Atmosphäre, Spuren früherer Plünderer | dto. | ausdrücklich zulässig; nicht jeder Ort lohnt sich (Angry-GM-Regel) |

**Grenze:**
- Keine exceptional-Ausrüstung und keine Passive Stones aus Fundstätten.
- D+ nie.
- Die Werte sind Ausgangswerte und richten sich nach der E-Kalibrierung (E5).

### 3.3 Wege zur Entdeckung (kein neuer Würfel)

| Weg | Mechanik | Wirkung |
|---|---|---|
| **Ortskunde-Gerücht** | `localLore(settlement)` liefert für Anker mit `secrecy: local` den öffentlichen Satz als Kandidat an B 3A `publicMatters` | erzählt und extrahiert: `learn how: rumor` + `place.reported` → `reported` |
| **Person mit eigenem Wissen** | ein benannter Träger (Einsiedler, Priesterin) für `secret`-Anker; Inhaltsdaten | Bericht wie oben, nur aus dieser Quelle |
| **Karte, Brief, Inschrift** | Objekt oder Wissen aus einem anderen Anker | `place.reported how: written` [K] |
| **Gildenwissen** | `secrecy: guild` → Gildenrecord; Fachplan D `localMatters` (D7-C) | Folgeauftrag möglich (QUEST-10), keine Pflicht |
| **Hinweis im PULSE-Fenster** | B 2A Weltbeleg wählt bei passendem offenen Fenster (trace/strange/meeting) einen Anker im Umland des Reiseabschnitts bzw. Ortes, über den vorhandenen Wurfwert | Zeichen erzählt; ein gezeigter Ort wird über `place.reported how: seen` gemeldet; kein Fund des Inhalts |
| **Umlandsuche** | die vorhandene Suchprobe (PER gegen Schwierigkeit) [K]; `searchFinds` wird um Anker erweitert, deren `near` die Siedlung des aktuellen Umlands ist und deren `secrecy` nicht `secret` ist | Erfolg: Ankerort wird `reported` (Richtung, Lage); **nicht** betreten, nichts materialisiert |
| **Ankunft** | GO auf bekannten Ankerort, oder Freitext mit exaktem Namen (.277) | `visited`; offene Inhalte sichtbar |

**Umland [O-G4-A bestätigt; technische Ausgestaltung offen]:** Suchort und Suchfokus müssen tatsächlich zum Umland und zur Lokalisierung passen. Bloßes `search` irgendwo in der Stadt genügt nicht. Der Erfolg meldet den Ort, betritt ihn nicht und erzeugt keine Beute. Zum Umland einer Siedlung gehören
- Orte mit `near` = Siedlung,
- Orte unter der Siedlung,
- Orte, die auf einer Reise von oder zu dieser Siedlung entstanden sind (Durchgangsort nach Fachplan B 1A), sofern die Engine `near` setzt.

Board-Habitate erhalten `near: need.branch` (Gildensiedlung) – eine Zeile in `bookBoard` [K].

**Nicht vorgesehen:**
- Keine Pflichtspur, keine Pflichtkette.
- Die Spur aus dem Fenster ist eine Einladung; ignorieren kostet nichts.
- Ein Anker wird nicht wahrscheinlicher, weil Alaric wartet oder rastet. Das Fenster ist dasselbe, und der Anker ist nur ein möglicher Beleg unter anderen (U12).

### 3.4 Zugang, Materialisierung und Einmaligkeit

| `access` | Was geschieht bei Ankunft und Umschauen | Was braucht mehr |
|---|---|---|
| `open` | offene Inhalte entstehen als Bodenobjekte am Ort (`object.created`, Halter `loc`), sichtbar im Katalog und im HUD; Aufheben über das vorhandene TAKE oder Freitext [K] | nichts |
| `hidden` | nichts; der Narrator kennt nur „something more may be found here by searching“ | erfolgreiche Suche (erweitertes `searchFinds`) oder passende Handlung (Graben, Stein heben) über ein verborgenes `feature` |
| `locked` | Behälter oder Tür als `feature` obstacle [K: `shut_in`-Regel] | Öffnen per Engineprobe, Werkzeug oder Schlüssel |
| `guarded` | Wächter wird bei Begegnung gebunden (reservierte Identität) | Wächter vertreiben, besiegen, umgehen (Stealth S1) |

**Gewöhnliche Lagerbeute (GPT-G-02):**
- Heute prüft `camp.js` erzählte Lagerinhalte mit einer engen Wortliste, die Wertvolles ausschließt [K `visibleSupply`, `UNSUITABLE`]. So entstand die Klage aus User07.
- Bei einem **Ankerlager** liefert die Engine den Bestand selbst (`camp_stock` aus dem Anker). Umschauen zeigt ihn, Nehmen bucht ihn. Die Wortliste greift dort nicht, weil die Engine der Autor ist.
- Für erzählte Lager ohne Anker bleibt die heutige Regel.

**Einmaligkeit:**
- Jede Inhaltszeile hat eine reservierte ID. `object.created` mit vorhandener ID bricht den Fold, deshalb prüft `materializeEvents` vorher [K]. GPT-FG-02: die dauerhafte Materialisierung ist zusätzlich über den gebuchten Inhaltsschlüssel bzw. das Eventlog nachweisbar, nicht nur über aktuellen Besitz oder vorhandenen Bodenbestand. Verkauf, Weitergabe, Verbrauch, Zerstörung oder spätere Aufräumlogik erlauben keinen erneuten Fund.
- Ein zweiter Besuch findet, was liegen blieb.
- Was Alaric nahm, ist weg.
- Ein Dungeonreset betrifft keine Weltanker außerhalb von Dungeons.

### 3.5 Seltene erzählerische Begegnungen (ohne Belohnungswurf)

- Getragen von **Fachplan B 2B**: seltene Spielart „etwas Bemerkenswertes“ bei trace/strange in Wildnis und Dungeon, etwa 1 von 20 offenen Fenstern, über den vorhandenen Wurfwert.
- G ergänzt nur Inhaltsvorschläge, zum Beispiel Sternschnuppenregen, ein verirrtes Fabeltier, eine Prozession einer fremden Kultur oder die Spiegelung einer Burg im Nebel.
- Dazu die Regel: **Eine seltene Spielart bucht nie einen Wertgegenstand, Lehrzugang oder ein Elite-Profil.** Sie darf auf einen vorhandenen Anker zeigen (dann gilt §3.3).

### 3.6 Herkunftsprüfung erzählter Funde (O-G11-C, zurückgestellt)

- **Befund [K]:** Ein vom Narrator erzähltes Objekt (`object.new`) erhält über `itemTraits` ein Profil aus den Wörtern seines Namens. „An enchanted sword under the stone“ wird so ein exceptional F-Schwert (480 cp Richtwert), ganz ohne Anker, Kampf, Handel oder Belohnung.
- **Natürliche Belege:** Natürlich kam das bisher kaum vor (G01: 32 erzählte Objekte, fast nur Alltagsdinge). Es widerspricht aber G1.
- **Ursprünglicher Vorschlag G-K3 (nicht gewählt):** pauschale Common-Grenze und Lehrquellenverbot. **Bestätigt O-G11-C:** bestehendes Verhalten zunächst beobachten; später herkunfts- und situationsabhängige Prüfung statt starrer Qualitätsgrenze. Glaubwürdige gewöhnliche Lagerbeute kann z. B. fine enthalten. Außergewöhnlicher mechanischer Wert darf nicht wiederholt beliebig ohne Herkunft erzeugt werden.
- **Ausgenommen:** Geschenke und Übergaben (eigener Pfad), Kauf/Handel, Questgegenstände, Anker.
- Spätere konkrete Herkunftsprüfung braucht eigene Fachplanung und ausdrücklichen Produktauftrag; jetzt kein G-K3-Patch.

### 3.7 Historische Überreste und Legendenanker (spätere Etappe G-L2)

```json
{ "id": "anchor.w.duskreach.hollow_king", "kind": "legend", "owner": {"kind":"world"}, "origin": "content",
  "truth": [ "fact.w.hollow_king_was_betrayed" ],
  "versions": [ { "text": "the Hollow King sleeps under the plain with three wardens", "truth": "partial", "holders": ["priest", "old herder"] },
                { "text": "his crown was buried with him", "truth": "false", "holders": ["tavern talk"] } ],
  "remains": [ "anchor.w.duskreach.cairn_hollow", "anchor.w.duskreach.broken_shrine", "dungeon.hollow_palace" ] }
```

- Versionen werden als Claims gebucht (`suspects`, Wahrheit unbekannt) [K `knowledge.js`]. Die Wahrheit ist ein geheimer Fakt, der nur über `LEARN` (Fachplan D3, L-1) oder eigene Anschauung bekannt wird.
- Überreste sind gewöhnliche Weltanker. Sie verweisen über Inschriften und Karten aufeinander.
- Es gibt keine Pflichtkette und keine generierte Weltgeschichte (ENT-159).
- Unvollständige, umstrittene und falsche Überlieferung ist ausdrücklich vorgesehen.

---

## 4. Außergewöhnliche Gegner und Dungeonvielfalt

### 4.1 Populationsbesonderheit (MON-07, G3-B)

**Reichsvorrat [N, Werte X]:** je Reich und Rangband wenige Einträge, deterministisch aus Seed und Vorlage, zum Beispiel K = 2–3 für F.

```json
{ "id": "anchor.w.duskreach.pool.0", "kind": "population_special", "owner": {"kind":"world"}, "origin": "plan",
  "plan": "boar", "rank": "F", "level_offset": "upper", "type": "elite",
  "epithet": "the old tusker", "mark": "a tusk split down its length",
  "signs": ["gouged trunks at shoulder height", "tracks twice the size of the herd's"] }
```

**Zuordnung und Profil:**
- **Zuordnung:** im Zug, der eine Population etabliert (Board `place.created`/`place.updated set population` [K] oder Extractor-Population), über `assignPoolEvents`.
  - Feste Inhaltshabitate bevorzugen; übrige Einträge deterministisch geeigneten Populationen desselben Reichs und Körperplans zuordnen (`anchor.assigned`). Nicht die erste passende Population oder Boardreihenfolge allein entscheiden lassen (O-G13-C).
  - Das Habitat liegt in dem Rangband, zu dem der Eintrag gehört.
- **Profil:** Engine-festgelegt (Designation Lock erfüllt). Typ `elite` mit Elite-Modifikatoren [K `monsters.json elite`].
  - Level im oberen Teil der Populationsspanne, nie über ihr.
  - Ein Merkmal nur als Beschreibung; mechanische Signaturen erst mit KAMPF-04.
  - Rang = Rang der Population; Irrläufer höheren Rangs sind nicht Teil von v1.

**Begegnung und Zeichen:**
- **Zeichen:** im Habitat als Weltbeleg-Kandidat für B 2A (`anchor:population:<id>`). Fragt Alaric die Einheimischen, liefert `localLore` den Satz („folk speak of an old tusker in the orchards“).
- **Begegnung:**
  - Der Extractor bindet `creature.new` mit `anchor`, wenn die Erzählung das Tier zeigt (nur im Habitat, Fachplan D §6.3 D2).
  - Ohne Bindung entsteht ein gewöhnliches Tier.
  - Es greift nur nach den vorhandenen Regeln an (Population, Gefahr, Begegnung). Kein Pflichtkampf: Ausweichen, Rückzug und Beobachtung bleiben möglich (G3).
- **Belohnung:** vorhandene Elite-Sonderbelohnung [K `special_rewards.js`, 25 %] und gewöhnliche Beute. Dazu eine Tat (E4: „Sieg über deutlich Stärkere“, falls belegt). Kein Zusatzwurf.
- **Einzelzielauftrag:** Fachplan D2b `DEFEAT_ONE` kann das gebundene oder noch nicht gebundene Individuum als vorhandenen Anker referenzieren (N2, N7: Einzelziel vor Population).

### 4.2 Höherrangige Irrläufer (vorgemerkt, keine Freigabe)

- Gleiche Mechanik mit eigenem Vorratsband und deutlichen Gefahrenzeichen vorab (G3), zum Beispiel ein E-Individuum in F-Gebiet.
- Erst nach natürlicher Bewährung von MON-07 und gesonderter Entscheidung; keine neue Rangfreigabe.

### 4.3 Neue entdeckbare Dungeons und Gründungsmerkmale (G4-B, E-D2, O-A1-A)

- **Neue Inhalts-Dungeons** (handgeschrieben, E2-Etagenstruktur, kalibriert nach Fachplan E §A6) stehen wie die heutigen im Startbaum [K `seedPlaces`]. Neu ist nur ein Feld `public: false`: Die Gilde führt sie nicht, Wissen kommt über Anker (Gerücht, Karte, Legende, Umlandsuche).
- **Gründungsmerkmal** `living.founding` (geschlossene Liste, nur neue Dungeons):

| Art | Wirkung | Mechanik |
|---|---|---|
| `resource` | zusätzliche, thematische Ressource | vorhandene `resources` [K] |
| `signature_reward` | feste Sonderbelohnung beim ersten eigenen Räumen einer Ebene (Basis, Qualität ≤ superior, optional Unikatmerkmal) | `special_rewards` Erstsieg-Zweig, fest statt gewürfelt |
| `lore` | geheimer Fakt am Ort, Inschrift | Anker `fact`, später LEARN |
| `boss_signature` | später mit KAMPF-04 | – |

- **Nicht vorgesehen:** Seitenkammern, Schleifen (ENT-30), Umbau bestehender Einstiegsdungeons (GPT-G-03, ENT-101/162).

### 4.4 Spätere Bosssignaturen und Zyklusmerkmale

- **Bosssignatur (G-L5):** Ein konterbarer Signaturtyp je Boss nach KAMPF-04 (angekündigter Schwerangriff, Gefolgsruf nach E `retinue`). Er gehört in den Kampfplan und wird mit E2 kalibriert.
- **Zyklusmerkmal (G-L4):**
  - höchstens eines je Zyklus aus festem Katalog, gezogen in `floorRun` mit eigenem Schlüssel `…|feature` und im `dungeon.reset` gebucht [K];
  - nur in neuen Dungeons;
  - erst nach natürlicher Bewährung (G4). Forschung G G04: kein persönlicher Lauf erlebte bisher einen zweiten Zyklus.

---

## 5. Einzigartige Ausrüstung, Materialien und Anfertigung

### 5.1 Unikatmerkmal im Profil

```json
"profile": { "kind": "gear", "base": "shield", "quality": "superior", "rank": "F", "slot": "shield", "def": 5, "mdef": 4,
             "trait": { "scope": "always", "condition": null, "effects": [ { "kind": "resist", "damage_type": "magical", "pct": 5 } ] },
             "trait_budget": "ordinary", "unique": true },
"provenance": { "origin": "commission", "from": "obj.glimmer_queen_trophy", "maker": "npc.harl", "place": "loc.glassmere", "turn": 88 }
```

**Regeln (G5-B, GPT-G-04):**
- **Genau ein Effekt.** Prüfung mit dem vorhandenen `effectErrors(trait, content, {per: qualityBudget(budget).per, effects: [1,1]})` [K]. Budget `ordinary` für v1, `rare` nur in ausgewiesenem Inhalt (O-G6).
- **Fest bei Entstehung.** Das Merkmal ist Teil des Profils (Snapshot). Es wird nie neu gewürfelt und nie von der Erzählung geändert.
- **Nur getragen wirksam.** Quelle ist die Ausrüstung (`sheet.equipment`), nicht das Inventar.
- **Gemeinsame Grenzen.** `effectSources` = Passive + Klassenmerkmal + getragene Merkmale. Gesamtgrenzen gelten wie heute (`passiveTotals`, `combatPassive`, `costReductionPct`) [K].
- **Für jede Figur gleich.** Auch NPCs und Begleiter, die ein Unikat tragen, erhalten das Merkmal innerhalb ihrer eigenen Grenzen.
- **Rang.** F/E nur; höhere Ränge später gesondert (keine universelle Dauergrenze, G5).

### 5.2 Betroffene Ausrüstungspfade (alle müssen `trait` und `provenance` tragen)

| Pfad | Datei/Funktion [K] | Heute | Änderung |
|---|---|---|---|
| Effektquelle | `src/passives.js` `effectSources` | Passive + Klassenmerkmal | + getragene Merkmale (Probe FG03) |
| PC ausrüsten | `src/v4/commands.js` `equip` (Itemaufbau) | baut `item` aus Einzelfeldern, **verliert `trait`** (FG03 rot) | `trait` übernehmen (Probe FG03 grün) |
| PC ablegen | `commands.js` `unequip` | Objekt behält Profil | unverändert (FG03: Objekt behält Merkmal) |
| Party-Ausrüstung | `src/party.js` `bindPartyEquipment`, Party-Ausrüsten aus dem Gepäck (`{...p}`) | kopiert Profil | prüfen, dass `trait` erhalten bleibt (Test) |
| NPC-Beute | `src/v4/loot.js` (NPC-Ausrüstung `items.push`, `gearTraits`) | baut Profil aus Werten neu, **verliert `trait`/`provenance`** | Merkmal und Herkunft des getragenen Stücks mitnehmen |
| Kauf/Verkauf | `src/v4/trade.js` `bookPurchase`/`bookSale` | Profil der Angebotszeile bzw. des Objekts | Merkmal bleibt; Preis weiter ausgehandelt; Richtwert nach tatsächlichem Merkmal (O-G7-C), +25/+50 % nur Kalibrierungsannahme |
| Übergabe/Geschenk | `world.js` `objectMove` | Objekt mit Profil | unverändert |
| Anzeige | `items.js` `gearText`, `equipmentComparison`, `rewardDescription`, HUD-Inventar | nur Werte | Merkmalzeile („trait: resist magical 5 %“) |
| Kampf mitten im Gefecht | `engine.js` `refreshCombatGear` | Schnappschuss neu aus Blatt | unverändert (liest `effectSources`) |

### 5.3 Wechselwirkungen

- **Passive und Klassenmerkmal:** gleiche Summen und Grenzen. Das Klassenmerkmal behält seine Sonderregel für ATK/MATK [K `passiveTotals`]. Ein Unikat ist eine Wahl, welche Quelle den Spielraum füllt (FG03: MATK 28 = 28 bei ausgereizter Grenze).
- **Passiv-Slots:** Unikate belegen keine Passiv-Slots. Sie sind Ausrüstung, kein erworbenes Merkmal (Kanon §8 bleibt).
- **Kosten:** `cost_reduction` wirkt über den vorhandenen `costReductionPct` (Grenze 30).
- **Ressourcenmaxima (GPT-FG-06):** An-/Ablegen, Tausch und Weitergabe mit Max-HP/MP-Änderungen dürfen keine kostenlose Heilung erzeugen; tatsächliche Ressourcen nach bestehenden Regeln konsistent halten, auch im Kampfschnappschuss. NPC-Beute, Handel und bedingte Merkmale vollständig prüfen.

### 5.4 Freiwillige Anfertigung durch Handwerker (G6-B, E C5)

**Ablauf:**

```
Alaric zeigt dem Schmied die Trophäe  ─►  Engine-Angebot (2–3 Ausführungen, Honorar, Dauer, Materialbedarf)
   ─►  ausdrückliche Annahme einer Zeile (vorhandener Kaufpfad mit Zustimmung)
   ─►  object.consumed (Material/Trophäe, by: commission) + coin.changed (Honorar) + commission.ordered
   ─►  Zeit vergeht (frei)  ─►  Alaric beim Handwerker, Handwerker anwesend, ready_at erreicht
   ─►  commission.delivered + object.created (Profil, Merkmal, provenance) in Alarics Besitz
```

**Angebot (`offer.created`, neue Zeilenart `commission`):**
- Grundlage ist der vorhandene Mechanismus der festen Spezialistenangebote [K `openEquipmentStock`].
- Je Handwerker erzeugt die Engine aus den **tatsächlich von Alaric gehaltenen** Eingaben zwei bis drei Zeilen.

```json
{ "id": "l1", "kind": "commission", "what": "a buckler of the Glimmer Queen's carapace",
  "inputs": [ { "object": "obj.reward.glimmer_queen_trophy", "qty": 1 }, { "material": "chitin", "rank": "F", "qty": 6 } ],
  "fee_cp": 140, "days": 2,
  "output": { "base": "shield", "quality": "superior", "rank": "F", "trait": { "scope": "always", "effects": [ { "kind": "resist", "damage_type": "magical", "pct": 5 } ] } } }
```

| Regel | Quelle |
|---|---|
| Qualität höchstens die des Handwerkers (Sortimentsprofil Ort/Anbieter) | E C2/C5 |
| Rang = Rang der Eingaben | E C5 |
| Honorar ≈ 40–60 % des Zielpreises [X], Material ersetzt den Rest | E C5 |
| Merkmal nur aus einer Trophäe oder einem ausgewiesenen Ankermaterial; Merkmalsart aus festem Tisch je Körperplan der Trophäe und Fach des Handwerkers | [N] O-G6 |
| unterschiedliche plausible Angebote: verschiedene Basen (Schild/Fokus/Rüstung) mit verschiedenen Merkmalen | G6 |
| Materialmengen nicht vorab festgeschrieben; nach E0-Beobachtung kalibrieren | GPT-G-05 |
| keine Rezeptbuchpflicht, kein Verschleiß, keine Reparatur | G6, ENT-01 |
| ohne passende Eingaben kein Angebot; normaler Kauf bleibt | – |

**Zustandsfelder und Schutz:**
- `commission.ordered {id, craftsman, at, inputs, fee_cp, ready_minute, output}`, `commission.delivered {id, object}`; zusätzliche belegte Zustandsübergänge für Fertigstellung/Ausfall bzw. Fortsetzung nur nach konkreter technischer Ausarbeitung.
- Fold `s.commissions`.
- Revision entfernt beides mit dem Zug.

**Schutzfälle:**
- Kein Verbrauch ohne Annahme.
- Kein Merkmal ohne Trophäe.
- Kein zweites Stück aus derselben Trophäe; das Objekt ist verbraucht [K].
- Der Handwerker kann ablehnen (NPC-Autonomie; dann kein Angebot).
- Tod oder Abwesenheit des Handwerkers (O-G8-C, GPT-FG-04): Angebot ohne Verbrauch, beauftragt mit Materialübergabe/Zahlung, in Arbeit, tatsächlich fertig, übergeben oder belegter Ausfall unterscheiden. Bei Kontakt vereinbarte Dauer und gebuchte Weltumstände prüfen; kein fertiges Stück allein wegen Ausfall vor Fertigstellung. Fertiges Stück bleibt verfügbar, andernfalls je nach Beleg Rückgabe verbleibender Materialien, Teilstück oder freiwillig vereinbarte Fortsetzung möglich. Keine automatische Rückzahlung, kein pauschaler Totalverlust, keine Doppelbuchung, keine Hintergrundsimulation.

**Trophäen-Unikate begrenzt:**
- Erstsieg-Trophäen entstehen je Dungeon, Ebene und Rolle einmal [K `special_rewards.js`].
- Heute sind das höchstens fünf Trophäen-Rollen in den Inhalts-Dungeons; jeder neue Dungeon und jede Populationsbesonderheit (Trophäe als Elite-Material) erweitert den Vorrat.

---

## 6. Meister, Lehrer und besondere Lernquellen

### 6.1 Meister als Weltanker (`kind: "teacher"`)

```json
{ "id": "anchor.w.valedorn.sister_ilse", "kind": "teacher", "owner": {"kind":"world"}, "origin": "content",
  "place": "loc.alderwatch.temple", "near": "loc.alderwatch",
  "person": { "reserved": "npc.w.sister_ilse", "name": "Sister Ilse", "occupation": "temple warden", "class": "mage", "level": 21,
              "skills": [ { "technique": "ward", "rank": "E", "aspects": ["barrier"] } ] },
  "teaches": [ { "tags": ["ward"], "rank": "E" } ],
  "requires": [ { "kind": "deed", "match": "protect" } ],
  "condition_text": "she teaches only those who have shielded someone weaker with their own body",
  "fee_cp": 0, "lore": { "secrecy": "local", "public": "a warden at the temple who once held the bridge alone" } }
```

**Mechanik:**
- **Materialisierung:** Die Person entsteht bei der ersten Begegnung als reservierte Identität (Fachplan D1b, Personenbindung). Ihr Blatt trägt die Disziplin und die Technik aus dem Anker, Level fest, nicht nach Alaric skaliert [K-Regel trainierter NPCs].
- **Lehrzusage:** Das vorhandene Tor bleibt `teachingCommitment` (gekaufte Ausbildung oder Fakt `teaches`) [K].
  - Neu ist allein eine Bedingungsprüfung beim Buchen dieser Zusage: Hat der Anker `requires`, wird ein `teaches`-Fakt bzw. eine Ausbildungsleistung nur akzeptiert, wenn die belegbaren Voraussetzungen erfüllt sind. Sonst geht eine Korrekturzeile an den Erzähler („Ilse has not agreed: her condition is not met“).
  - Ohne `requires` gilt der heutige Pfad unverändert; nicht jeder Meister verlangt etwas (G7).
- **Belegbare Bedingungen (v1, geschlossene Liste):**
  - `deed` (Tatenschlüssel/-art aus `career.deeds`),
  - `proficiency` (Tag, Mindest-P),
  - `rank` (Machtrang),
  - `fee` (Ausbildungsgebühr über den vorhandenen Dienstleistungspfad).
  - `recommendation` (Empfehlung einer Person mit gemeinsamer Geschichte nach Fachplan C) erst nach C-1/C-2 [N].
- **NPC-Zustimmung bleibt frei (GPT-FG-05):** Erfüllte Bedingungen erzwingen nichts. Die Figur kann aus eigenen Gründen ablehnen; dann entsteht keine Zusage. Eine glaubwürdig erzählte und gebuchte Ausnahme von einer persönlichen Bedingung ist möglich, wenn sie keine unveränderliche mechanische Voraussetzung (Rang, tatsächliche Lehr-/Lernfähigkeit) umgeht; Ausnahme vor Lehrzusage prüfen.
- **Lernen selbst:** vorhandene Regeln – LP, Lehrer- und Eigenübungsraten, Tageskappen, Affinität, E-Technik nur mit E-Lehrer, Composer, C1-Start [K `growth.js`]. Keine automatische Freischaltung, keine Lehrerpunkte, keine Rufwährung.

### 6.2 Lehrstätten und Lernquellen als Funde

- **Lehrstätte:** Inhaltsort mit mehreren Lehrern (Akademie Glassmere, Tempel Alderwatch). Zugang über Gebühr oder Aufnahme, erzählt und gebucht über den Dienstleistungspfad.
- **Lernquelle als Fund:** Inhalt `source` eines Weltankers. Ein Manual oder Stein erhält `teaches` bei der Etablierung, das Profil fixiert `skillSource` [K]. Skill Stones nur in ausgewiesenem Inhalt (§3.2).
- **Organische Entwicklung:** Meister erweitern Quellen, nicht Bäume. Entwicklung und Evolution folgen weiter `skill_growth.js` [K].

---

## 7. Siedlungen, Spezialisten und reisende Händler

### 7.1 Siedlungseigenart (WELT-25, zuerst)

- **Inhaltssiedlungen** (acht im Inhalt [K]): neues Feld `lore.json locations[].character`:

```json
"character": { "specialty": "crystal cutting for the academy", "custom": "lanterns on the water the night after a full moon",
               "landmark": "the observatory dome above the river", "trades": ["arcane", "leather"], "specialists": ["anchor.w.caelreth.glassmere_cutter"] }
```

- **Im Spiel entstandene Siedlungen:** beim `place.created` einer Siedlung deterministisch aus einem kleinen Katalog (Seed + ID) [N, O-G12]. Nur Erzählmerkmale und eine Gewerbebetonung, keine Spezialisten mit Sonderware. Belegte spätere Entwicklung darf die Eigenart ergänzen, kein Neuwürfeln pro Besuch (O-G12-A). Farmen ist damit wertlos.
- **Kontext:** eine Zeile im vorhandenen Abschnitt `SETTLEMENT LIFE`, bei Ankunft oder erstem Besuch (≈ 25–35 Tokens [X]).
- **Spieler-UI:** nach dem ersten Besuch im Orts- bzw. Journaleintrag.

### 7.2 Spezialisten

- Spezialist = Weltanker `specialist`: eine Person mit Anbieterprofil nach E C2 (Rang- und Qualitätsgrenze über dem Ortsstandard) und Ort.
- Sein Angebot läuft über den vorhandenen Mechanismus fester Angebote je Tag [K `openEquipmentStock`], erweitert um das Profil aus dem Anker.
- Keine Lagerverwaltung, keine Nachfragesimulation, kein Pflichtshop.

### 7.3 Reisende Händler (nach Eigenart)

| Baustein | Regel |
|---|---|
| Anker `merchant` | Person (reservierte ID), Spezialität, Routenknoten |
| **Routenknoten** | Siedlungen des Reichs im **Weltbestand bei Kampagnenbeginn**, beim `anchor.established` fest gespeichert (Variante R1, FG02) |
| Fahrplan | reine Funktion `merchantAt(anchor, day, deviations)`: Aufenthalt 1–2, Etappe 1–3 Tage [X] |
| neue Siedlungen | werden **nicht** nachträglich in die Route aufgenommen; R0 hätte 109 von 120 vergangenen Tagen verschoben [P] |
| Begegnung | Bindung nur, wenn der Fahrplan den Händler an diesem Ort oder auf der Etappe dorthin zeigt; sonst ist es eine andere Person (FG02 `canMeet`) |
| gebuchte Abweichung | Mitreise/Party, angenommene Begleitung (D2a `BRING`), Verletzung mit Aufenthalt, Absicht als C-`plan` mit Ort/Fenster: Der Fahrplan pausiert, der Ort ist der tatsächliche |
| Wiederaufnahme | ab dem tatsächlichen Ort, zuerst eine Etappe zum nächsten Knoten; nie ein Sprung (FG02: ohne Teleport) |
| Tod | Fahrplan endet (Status `dead`) |
| Sortiment | bei Begegnung als Engine-Angebot aus Spezialität und Besuchsindex (Seed); keine Ware vorab gebucht, keine Preis-/Warenbuchung durch den Fahrplan |
| Wiedersehen | nach etwa 10–30 Spieltagen (Forschung G G03); Wissen über den Händler nur aus Begegnung oder Gerücht |

**Abweichungen ohne neue Events:**
- Pausen werden aus vorhandenen Ereignissen abgeleitet: Partymitgliedschaft, Status, C-Absicht, gebuchte Ortswechsel des NPC.
- Ein eigenes `route.*`-Event ist nur nötig, wenn ein Fall ohne vorhandenes Ereignis auftritt (O-G10-A). Eine belegte spätere dauerhafte Routenänderung gilt nur ab ihrem tatsächlichen Ereignis, nie rückwirkend.

### 7.4 Kalender (später, gemeinsam mit Fachplan B 3C)

`settlementCalendar` ist die reine Funktion aus G03, die Fachplan B 3C übernimmt. G liefert die Festarten aus der Siedlungseigenart. Weiter gilt: keine Preis- oder Warenmechanik (U8), Spielzeit statt Echtzeit, nichts Machtrelevantes endgültig verpassbar.

---

## 8. Persönliche Vorhaben und langfristige Motivation

### 8.1 Persönliche Vorhaben (QUEST-12, N5, ENT-77)

- `goal.set` nach Fachplan D3, nur mit Spielerzitat.
- Ziele dürfen Weltanker referenzieren (`REACH` Ankerort, `FIND` Meister/Person, `LEARN` Legendenwahrheit, `DEFEAT_ONE` Populationsbesonderheit).
- Kein Lohn, keine XP, kein Rangcredit, kein Turn-in. Abschluss ist erreichte Lage oder Erkenntnis.
- Keine automatische Startquest (G9); Vorschlagslisten bleiben außerhalb dieses Plans.

### 8.2 Journal und Bestiarium (UI-I2, UI-I4) – Projektion aus Spielerwissen

| Abschnitt | Quelle | Sichtbar |
|---|---|---|
| Entdeckte Orte | `places[].known` reported/visited, `anchor.found` | nur Alarics Wissen; unbekannte Anker nie |
| Gehörte Überlieferungen | Claims (`suspects`) mit Quelle | als Hörensagen |
| Bestätigte Wahrheiten | `knows` aus zulässiger Quelle | ja |
| Lehrer und Meister | getroffene Personen mit Lehrangebot oder -zusage | ohne verborgene Bedingungen außer ausgesprochenem `condition_text` |
| Besondere Stücke | eigene Objekte mit `provenance`/`trait` | ja |
| Taten | `career.deeds` | ja, ohne Wirkung |
| Bestiarium | gesehene/besiegte Arten (Encounter, Beute), benannte Individuen nur gesehen oder gehört | keine Werte, die Alaric nicht kennt |

Keine Prozentzähler, keine Sammellisten, kein Completion-Druck. Gefährten und Schüler kommen aus Fachplan C (`agenda`, Geschichte) und E7.

### 8.3 Taten aus tatsächlicher Leistung (G10-B, ENT-157/171)

Gemeinsames Tatenbuch `career.deeds` (Fachplan D §12, E4). G ergänzt diese Tatarten mit Leistungsschlüssel:

| Tat | Beleg | Schlüssel |
|---|---|---|
| Erste Lokalisierung eines verborgenen Ankers in einem Gebiet über Alarics Level | belegte eigenständige Lokalisierung (`anchor.found` stage located), nicht bloßer Bericht/Besuch; verborgener Anker und tatsächliche bedeutsame Gebietsschwierigkeit | `anchor:<id>:locate` |
| Bezwingung einer Populationsbesonderheit | Tod des gebundenen Individuums, persönlicher Anteil nach E4 | `foe:<entity>:exceptional` |
| Lüften einer Legendenwahrheit | `LEARN` des Wahrheitsfakts | `legend:<id>:truth` |
| Räumen einer Etage ohne gebuchte Rast | `dungeon.cleared` ohne Rast im gesamten für die Tat maßgeblichen Expeditionsverlauf (auch außerhalb nach kurzzeitigem Verlassen); **ohne vorherige Erklärung** erkannt (GPT-FG-07). Abgrenzung anhand tatsächlicher Leistung und Zyklus/Expedition, nicht nur letztem Eintritt. | `dungeon:<id>:<ebene>:unrested` |
| Alleinräumung (E4) | E4 | E4 |

- Keine Klassenwirkung (ENT-171), kein Beutebonus, keine XP (ENT-161).
- Wiederholte Ankunft allein ist keine neue Leistung (O7-A).

---

## 9. Planner-, Narrator- und Extractor-Schnittstellen

### 9.1 Planner

- **Keine neuen Pflichtbefehle.** Entdeckung über `go`, `search`, Umschauen, `take`, Freitext. Lernen über `learn`/`train`. Anfertigung über die vorhandene Annahme einer Angebotszeile (Kauf mit Zustimmung).
- **Neu optional:** `commission.collect` als ausdrückliche Abholung. Sonst bucht die Engine die Übergabe, wenn Alaric anwesend ist und den Handwerker anspricht.
- `goal.set` (D3).

### 9.2 Narrator (Engine-Block, nur bei Anlass)

```text
ANCHOR HERE — the Cairn Hollow: visible: grave dust by the capstone [obj.w.cairn_hollow.c1]. Something more may be found
here only by his own search or action; never reveal or hand it to him. Signs: a ring of toppled standing stones.
```
≈ 45–55 Tokens [X, G07].

```text
EXCEPTIONAL HERE (if the story shows it, it is this one): the old tusker of this herd — signs: gouged trunks, huge tracks.
It acts only by the usual rules; no forced fight.
```
≈ 35–45 Tokens.

```text
TEACHER OF NOTE — Sister Ilse teaches a warding technique (E) to those who meet her stated condition; she may refuse.
```
≈ 30 Tokens.

**Verbote:** Ankerinhalte nie ohne Handlung zeigen; keine Gegenstände, Wirkungen oder Merkmale erfinden; keine Spoiler unbekannter Anker; keine Wiederholung bereits genommener Inhalte.

### 9.3 Extractor

- **Erweiterte Deltas** (gemeinsam mit D §7.3): `anchor` an `person.new`/`enter`/`person.named`/`object.new`/`creature.new`. `evidence` ist Pflicht bei Personen und Kreaturen.
- **Katalog** nur im Umfang:
  - `ANCHORS HERE: anchor.w.cairn_hollow · c1 grave dust (open) · c2 HIDDEN · guardian none`;
  - beim Händler `MERCHANT ROUTE: … here today`;
  - im Habitat `EXCEPTIONAL: …`.
- Kein Extractor-Delta erzeugt `anchor.*`-Events. Ein erzähltes Duplikat (zweiter Dolch) wird mit `anchor_duplicate` abgelehnt.

### 9.4 Informationsgrenzen

| Information | Spieler | Planner | Narrator | Extractor | andere NPCs |
|---|---|---|---|---|---|
| unbekannter Anker | nein | nein | nur als Weltbeleg-Hinweis im Fenster oder als Ortskunde einer sprechenden Person | HIDDEN nur im Umfang | `local`: Ortsansässige *könnten* wissen; Buchung erst bei Erzählung |
| verborgener Inhalt | nein | nein | „something more may be found“ | HIDDEN mit ID | nein |
| Meisterbedingung | nur ausgesprochen | – | `condition_text` | – | nein |
| Händlerfahrplan | nur Gehörtes/Erlebtes | – | nur am Ort/auf der Etappe | `MERCHANT ROUTE` vor Ort | Gerücht über letzte Sichtung |
| Legendenwahrheit | nur `knows` | – | nie, außer bei LEARN-Szene als HIDDEN | – | Träger der Version |

---

## 10. Zusammenhängende Spielbeispiele

**A · Vom Gerücht zum Hügelgrab (G-M1, B 3A, Tat)**
1. Ashbridge, Abend. Alaric verkauft Pelze und fragt Wirtin Marla nach der Gegend. `localLore` liefert den Kandidaten zu Anker `cairn_hollow` (`secrecy: local`). Marla erzählt von Steinkreisen nördlich von Thornfell Woods, die Hirten meiden.
2. Der Extractor bucht `learn how: rumor` und `place.reported`, Anker `established (by: report)`. Der Ort erscheint in „Wege & Ziele“.
3. Zwei Tage später geht Alaric nach einer Jagd hin. Ankunft: `visited`. Offene Inhalte (Grabstaub) liegen sichtbar, die Narratorzeile nennt Zeichen und „something more“.
4. Er sucht am Hügelfuß: PER gegen moderate, Erfolg. `searchFinds` findet das verborgene Merkmal `f1`, `anchor.found (stage: content, how: search)`; die vorherige Wegauskunft war nur Bericht, keine eigenständige Lokalisierungstat. Der Deckstein ist ein Hindernis (STR-Probe); geöffnet entsteht der Dolch `obj.w.cairn_hollow.c2` mit Herkunft. Die Inschrift bucht einen lernbaren Fakt über den Gefolgsmann des Hollow King.
5. Eine Tat entsteht nur, wenn Alaric tatsächlich eine eigenständige bedeutsame Entdeckungsleistung erbracht hat; der bloße erhaltene Bericht und spätere Besuch begründen keine Lokalisierungstat. Konkreten Fundbeleg passend zuordnen.
6. Ein Swipe oder Reload ändert den Inhalt nicht. Ein zweiter Besuch findet nichts Neues.

**B · Der alte Keiler (G-M2, D2b)**
1. Das Board in Ashbridge veröffentlicht eine Wildschweinjagd. Die Ashen Orchards sind ein vorab bevorzugtes Inhaltshabitat oder nach der deterministischen Eignungsregel ein geeigneter Kandidat für den vorgesehenen Vorratseintrag `pool.0` (`anchor.assigned`), nicht allein wegen der Boardreihenfolge.
2. Im Habitat wählt ein trace-Fenster den Weltbeleg: aufgerissene Rinde in Schulterhöhe.
3. Alaric folgt der Spur. Die Erzählung zeigt den Keiler, der Extractor bindet `creature.new anchor` → `mon.w.old_tusker` mit Elite-Profil L9.
4. Alaric zieht sich zurück und meldet es der Gilde. Wochen später veröffentlicht die Halle einen `DEFEAT_ONE`-Vertrag auf das vorhandene Individuum (N2, D7-C).
5. Auch hundert weitere Boards erzeugen keinen zweiten alten Keiler in Duskreach.

**C · Vom Bosssieg zum Buckler (G-K1, G-M4, Ausrüstungspfad)**
1. Nach dem ersten eigenen Sieg über die Glimmer Queen besitzt Alaric deren Trophäe [K Bossloot].
2. Harl in Glassmere bietet zwei Ausführungen an: Buckler (superior, Magieresistenz 5 %) oder Stabfassung (superior, MP-Kosten −5 %). Dazu 140 cp und 2 Tage.
3. Alaric nimmt den Buckler an. Die Trophäe und 6 Chitin werden verbraucht und das Honorar gebucht.
4. Nach zwei Tagen holt er ihn ab: `commission.delivered`, Objekt mit `provenance`.
5. Er rüstet ihn aus; im Kampf wirkt die Resistenz von 5 %. Er gibt ihn später Begleiterin Sera, die ihn anlegt: Die Wirkung gilt für sie, innerhalb ihrer eigenen Grenzen.
6. Verkauft er ihn, bleibt das Merkmal am Objekt; der Preis wird ausgehandelt.

**D · Schwester Ilse (G-M3, C, Tat)**
1. Im Tempel von Alderwatch lehrt Ilse eine E-Abwehrtechnik. Ihre Bedingung: eine belegte Schutztat.
2. Fehlt sie, lehnt Ilse freundlich ab, und die Engine verweigert eine erzählte Zusage mit Korrekturzeile.
3. Nach der Rettung einer Ankerperson (D2a `BRING` unter Gefahr, Tat `protect`) ist die Bedingung belegt. Ob Ilse lehrt, entscheidet die Erzählung.
4. Sagt sie zu, gelten die vorhandenen LP- und Zeitregeln.

**E · Die Amberline-Karawane (G-M5, D2a, C)**
1. In Ferrywick steht für zwei Tage die Karawane (Fahrplan). Alaric kauft eine Karte, die eine Ruine in Caelreth meldet (`place.reported how: written` auf einen anderen Anker).
2. Die Karawanenführerin bittet um Begleitung nach Crownheart (D2a `BRING`): Der Fahrplan pausiert.
3. In Crownheart trennen sie sich. Der Fahrplan läuft ab Crownheart weiter, erst mit einer Etappe, nie mit einem Sprung zurück in die alte Route.
4. Eine Erzählung, die die Karawane am selben Tag in Millbrook zeigt, wird nicht als diese Karawane gebunden.

**F · Negativbeispiele (Schutzfälle)**
- Alaric liest täglich alle Boards, um Besonderheiten zu farmen: Der Vorrat ist nach drei Zuordnungen erschöpft (FG01).
- Der Narrator erzählt „ein verzaubertes Schwert unter dem Stein“ an einem gewöhnlichen Ort: Die heutige Lücke bleibt als Beobachtung dokumentiert; später Herkunft und Wiederholbarkeit prüfen, kein pauschales Herabstufen auf common (O-G11-C).
- Alaric rastet zehnmal an den Steinkreisen: Es entsteht kein weiterer Fund. PULSE kann Ereignisse bringen, keine neuen Anker.

---

## 11. Abhängigkeiten zu B, C, D und E

```
.277 (abgenommen) ─► .278 = B Paket 1 + C-0 (parallel, nicht Teil von G)
                     │
D1a (Vertrag v2) ── enthält G-M0 Ankerkern (anchors.js, s.anchors, anchor.*) ─┬─► G-M1 Fundstätten ─► G-L1 Reichsplan aus Vorlagen
                                                                              ├─► G-M2 Populationsbesonderheit (+ D1b/D2 Kreaturbindung)
D1b (Personenbindung) ─────────────────────────────────────────────────────────┼─► G-M3 Meister (+ C-1/C-2 für Empfehlungen)
                                                                              └─► G-M5 Händler (+ C `plan`, D2a)
E5 Wirtschaftsrahmen (C2/C3/C5) ─► G-K1 Unikatmerkmal ─► G-M4 Anfertigung
E2 Etagenstruktur + Kalibrierung ─► G-M6 neue Dungeons mit Gründungsmerkmal
B 2A/2F (Weltbeleg, Hinweisplatz) ─► Hinweiskanal für G-M1/G-M2 (optional; ohne B2 bleiben Bericht/Suche/Ankunft)
B 3A (Gerüchte) ─► Ortskunde-Kanal (optional); D3 (LEARN, goal.set) ─► G-L2 Legenden, Vorhaben
D2b/E4 (career.deeds) ─► G-Taten, G-L3 Lebensbilanz-UI
```

| G-Inhalt | gemeinsam umsetzbar mit | eigene Etappe nötig |
|---|---|---|
| Ankerkern (G-M0) | **D1a** (eine Architektur, ein Modul) | – |
| Fundstätten (G-M1) | nach D1a; Hinweis-/Gerüchtekanal mit B2/B3A, falls zeitgleich | Inhalt und Materialisierung: eigene kleine Etappe |
| Populationsbesonderheit (G-M2) | **D1b/D2** (Kreaturbindung, `DEFEAT_ONE`) | Vorrat und Zuordnung: klein |
| Meister (G-M3) | **D1b** (Personenbindung), Lernpfad vorhanden | Bedingungsprüfung: klein |
| Unikatmerkmal (G-K1) | **E5** oder eigenständig | klein, sofort planbar |
| Anfertigung (G-M4) | **E5 / E C5** | ja, mittel |
| Neue Dungeons + Gründungsmerkmal (G-M6) | **E2** (Content + Kalibrierung) | – |
| Siedlungseigenart (G-K2) | B 1C (Ortsmerkmale) zeitlich günstig | klein |
| Händler (G-M5) | C-2 (`plan`), D2a | ja |
| Legenden, Lebensbilanz, Zyklusmerkmale, Bosssignaturen, Irrläufer, Kalender | – | spätere eigene Etappen |
| Reit-/Begleittiere (PARTY-08), Zwischenzeit (WELT-26), regionale Bossfolgen (WELT-27) | – | zurückgestellt, nicht in diesem Plan |

**Berührungspunkte mit .278:**
- B Paket 1 ändert `pulse.js`/`world.js` (Reisechronologie, Durchgangsort), C-0 ändert `context.js`/`knowledge.js`/`threads.js`.
- G berührt diese Dateien erst nach .278-Abnahme. Das `near` der Durchgangsorte (§3.3) und die Kontextzeilen (§9.2) werden dann darauf aufgesetzt.

---

## 12. Entwicklungspakete

### 12.1 Kleine eigenständige Pakete

| Paket | Inhalt | Module | Größe [X] | Voraussetzung |
|---|---|---|---|---|
| **G-K1 Unikatmerkmal** | `profile.trait`, `trait_budget`, `unique`; `effectSources` + Ausrüstungs-, Beute-, Party-, Handels- und Anzeigepfade (§5.2); Wertrichtwert (O-G7); Tests nach FG03 (GPT-G-04) | `passives.js`, `v4/commands.js`, `party.js`, `v4/loot.js`, `v4/items.js`, `v4/trade.js`, UI Inventar | ≈ 80–150 Zeilen Produkt, 200–300 Tests | .277; vor oder mit E5 |
| **G-K2 Siedlungseigenart (Inhalt)** | `character` der acht Inhaltssiedlungen, Zeile in `SETTLEMENT LIFE`, Journal-/Ortsanzeige | `content/lore.json`, `context.js`, `v4/settlement.js`, UI | ≈ 40–80 + Inhalt | .278 abgenommen (C-0 im Kontext) |
| **G-K3 Herkunftsprüfung erzählter Funde (zurückgestellt)** | zunächst beobachten; später herkunfts-/situationsabhängige Prüfung statt pauschaler Common-Grenze | `v4/world.js` `objectNew`, `v4/items.js` | neu zu schätzen | Bedarfsbeleg, Fachplanung, gesonderter Auftrag (O-G11-C) |
| **G-K4 Hash-Lesart** (TECH-18) | Gleichverteilungstest für neue seltene Ziehungen | Tests | ≈ 30 | mit erstem G-Enginepaket |

### 12.2 Mittlere Pakete

| Paket | Inhalt | Module | Größe [X] | Voraussetzung |
|---|---|---|---|---|
| **G-M0 Ankerkern** (= Teil D1a) | Datensatz, `s.anchors`, `anchor.established/found/bound/assigned`, Umfang, Sichtbarkeitsfilter, Validierung, Ownership | neu `v4/anchors.js`; `v4/domain.js`, `v4/ownership.js`, `validate.js` | ≈ 250–400 Zeilen | Fachplan D1a-Auftrag, O-G1 |
| **G-M1 Fundstätten v1** | 2–4 handgeschriebene Anker je Startreich; Startbaum; Zugangsarten; Materialisierung; Umlandsuche; Ortskunde-Kandidat; Narrator- und Extractorzeilen; Tat `locate` | `v4/anchors.js`, `v4/domain.js` `seedPlaces`, `v4/features.js` `searchFinds`, `v4/commands.js` Suche, `v4/camp.js` (Ankerlager), `v4/catalog.js`, `context.js`, `v4/guild.js` (`near` an Habitaten), `content/lore.json` | ≈ 400–600 + Inhalt | G-M0 |
| **G-M2 Populationsbesonderheit v1** | Reichsvorrat, Zuordnung, Elite-Profil, Zeichen, Bindung, Tat | `v4/anchors.js`, `v4/guild.js` `bookBoard`, `v4/extract.js`/`world.js` (`creature.new anchor`), `v4/population.js`, `context.js`/`catalog.js` | ≈ 200–350 | G-M0, D-Kreaturbindung (D2) bzw. vorgezogen als kleine Bindungsregel |
| **G-M3 Meister v1** | Anker `teacher`, Materialisierung, Bedingungsprüfung an der Lehrzusage, Lehrstätte als Inhalt | `v4/anchors.js`, `v4/growth.js` (`teachingCommitment`-Prüfung), `v4/world.js` Fall `fact teaches`, Inhalt | ≈ 150–250 | G-M0, D1b |
| **G-M4 Anfertigung v1** | Angebotszeile `commission`, Annahme, Verbrauch, `commission.ordered/delivered`, Trophäen-Merkmalstisch | `v4/items.js` (Angebote), `v4/trade.js`, `v4/commands.js`, `v4/domain.js` (`s.commissions`), `content/rules.json` (Tische) | ≈ 300–450 | G-K1, E5-Werte |
| **G-M5 Reisende Händler v1** | Anker `merchant`, Fahrplan R1, Bindungsprüfung, Abweichungen aus Party/Status/`plan`, Sortiment bei Begegnung | `v4/anchors.js`, neues kleines `v4/routes.js`, `v4/world.js` (Bindung), `context.js` | ≈ 250–400 | G-M0, D1b, C-2 (`plan`), G-K2 |
| **G-M6 Neue Dungeons + Gründungsmerkmal** | `public: false`, `living.founding`, Entdeckungswege | `v4/living.js`, `v4/special_rewards.js` (feste Erstbelohnung), `content/lore.json` | ≈ 150–250 + Inhalt | E2-Kalibrierung, G-M1 |

### 12.3 Größere spätere Bausteine

| Baustein | Inhalt | Voraussetzung |
|---|---|---|
| G-L1 Reichsplan aus Vorlagen | seedbasierte zusätzliche Anker je Reich aus Vorlagen (Namen, Lagebeschreibung, Inhaltstabellen) | natürliche Bewährung von G-M1 |
| G-L2 Legendenanker | Legenden, Versionen als Claims, Überreste, LEARN | D3, B 3A, G-M1 |
| G-L3 Lebensbilanz-UI | Journal/Bestiarium (§8.2) | D2b/E4, UI-I2/I4 |
| G-L4 Zyklusmerkmale | nur neue Dungeons, `dungeon.reset`-gebucht | G-M6 natürlich bewährt |
| G-L5 Bosssignaturen | KAMPF-04 | E2/E6 |
| G-L6 Rang-Irrläufer | zweites Vorratsband | G-M2 bewährt, eigene Entscheidung |
| G-L7 Kalender | B 3C mit G03 | G-K2 |

---

## 13. Negativ- und Schutzfälle

| # | Fall | Erwartung |
|---|---|---|
| S01 | Erzählter neuer Ort mit Ruinenname | kein Anker, keine Chance auf Wertvolles |
| S02 | Ort umbenannt oder aufgeteilt | Anker bleibt an seiner ID; neue Orte ohne Anker |
| S03 | 100 Boards in 30 Tagen | höchstens K Populationsbesonderheiten je Reich (FG01) |
| S04 | Revision des Boardzugs | Zuordnung verschwindet und geht an die nächste passende Population; Anzahl gleich |
| S05 | Warten/Rasten am Anker | kein neuer Fund, keine höhere Chance; PULSE unverändert |
| S06 | Swipe/Reload nach Fund | identischer Inhalt; kein zweites Objekt |
| S07 | Narrator zeigt verborgenen Inhalt ohne Suche | Extractor-Bindung abgelehnt (`anchor_scope`/`hidden`), Korrekturzeile |
| S08 | Narrator erfindet zweiten Dolch | `anchor_duplicate` abgelehnt |
| S09 | Unbekannter Anker im Spieler-UI/`#go` | nie sichtbar |
| S10 | Anker in Spurzeile ohne offenes Fenster | nicht möglich; nur Hinweisplatz/Weltbeleg nach B-Regeln |
| S11 | Offenes Lager | Inhalt ohne Suchwurf sichtbar und nehmbar |
| S12 | Eigentum im Versteck | Nehmen ist erzählte Handlung mit Weltfolge, kein stilles TAKE |
| S13 | Elite-Designation aus Prosa („riesig, uralt“) | nur `stronger`-Variation; Elite nur aus Vorrat |
| S14 | Populationsbesonderheit greift ungefragt an | nur nach vorhandenen Regeln; kein Pflichtkampf |
| S15 | Unikat im Gepäck | keine Wirkung (FG03) |
| S16 | Zwei Unikate + Passive über Grenze | Summe gedeckelt (FG03) |
| S17 | Merkmal mit zwei Effekten oder unbekannter Art | `effectErrors` lehnt ab |
| S18 | NPC trägt Unikat und stirbt | Beute behält Merkmal und Herkunft |
| S19 | Anfertigung ohne Annahme | kein Verbrauch, keine Zahlung |
| S20 | Zweimal dieselbe Trophäe | unmöglich (verbraucht) |
| S21 | Handwerker tot vor oder nach tatsächlicher Fertigstellung | belegter Auftragszustand entscheidet; kein automatisch fertiges Stück, keine automatische Rückzahlung/Totalverlust (O-G8-C) |
| S22 | Meisterbedingung unerfüllt, Erzählung lässt sie lehren | `teaches`-Zusage abgelehnt, Korrekturzeile |
| S23 | Meisterbedingung erfüllt, Figur lehnt ab | zulässig; keine Zusage |
| S24 | Händler am falschen Ort erzählt | Bindung abgelehnt; andere Person |
| S25 | Neue Siedlung im Reich | Route unverändert (FG02) |
| S26 | Händler reist mit Alaric | Fahrplan pausiert; danach Etappe ab Ort |
| S27 | Händler tot | kein Fahrplan |
| S28 | Tat zweimal | einmal (Schlüssel) |
| S29 | Freiwillige Erschwernis | Tat ja, Bonus nein |
| S30 | Bestehender Einstiegsdungeon | keine Gründungsmerkmale, keine Zyklusmerkmale |
| S31 | Gerücht über Anker ohne Quelle | kein Wissen; Ortskunde nur `local` und nur bei passender Person |
| S32 | Legendenversion falsch | bleibt Claim; Wahrheit nur über zulässige Quelle |

---

## 14. Abnahmematrix

| Test | Paket | Prüfung | Rot auf .277 / Grün |
|---|---|---|---|
| TG01 | G-M0 | `anchor.established` idempotent; Fold einmal; Revision entfernt | – / ✓ |
| TG02 | G-M0 | Bindung nur im Umfang, nur eindeutig, nur reservierte oder vorhandene ID | – / ✓ |
| TG03 | G-M0/D1a | Questanker referenziert Weltanker statt Duplikat | – / ✓ |
| TG04 | G-M1 | Startbaum enthält Ankerorte `unknown`; nicht in Spieler-UI, `#go`, Modellkatalog | – / ✓ |
| TG05 | G-M1 | Ortskunde nur über passende Quelle; Buchung erst nach Erzählung | – / ✓ |
| TG06 | G-M1 | Umlandsuche: Erfolg meldet Ort, materialisiert nichts; gleiche Suche ohne Änderung kein zweiter Wurf [K-Regel] | – / ✓ |
| TG07 | G-M1 | offene Inhalte ohne Suchwurf; verborgene nur nach Sucherfolg/Öffnen | – / ✓ |
| TG08 | G-M1 | Einmaligkeit nach Swipe, Reload, Revision, zweitem Besuch, Verkauf, Weitergabe, Verbrauch/Zerstörung; Bericht, Besuch und Fund getrennt | – / ✓ |
| TG09 | G-M1 | Ankerlager: Engine-Bestand statt Wortliste; erzähltes Lager unverändert | – / ✓ |
| TG10 | G-M1 | PULSE: keine Chancenänderung, kein Zusatzwurf; Anker nur als Beleg | – / ✓ |
| TG11 | G-M2 | Vorrat ≤ K je Reich bei vielen Boards und erfundenen Habitaten; feste Inhaltshabitate bevorzugt, keine automatische Erstzuordnung | – / ✓ |
| TG12 | G-M2 | Revision verschiebt Zuordnung, vermehrt nicht | – / ✓ |
| TG13 | G-M2 | Elite-Profil nur gebunden aus Vorrat; Prosa ändert nichts | – / ✓ |
| TG14 | G-K1 | Ausrüsten übernimmt Merkmal (FG03) | **rot** / ✓ |
| TG15 | G-K1 | Ablegen beendet Wirkung; Gepäck ohne Wirkung | ✓ / ✓ |
| TG16 | G-K1 | Gesamtgrenzen mit Passiven, Klassenmerkmal, mehreren Unikaten | – / ✓ |
| TG17 | G-K1 | Kampfbedingung (hp ≤ %), Wechsel mitten im Kampf (`refreshCombatGear`) | **rot** / ✓ |
| TG18 | G-K1 | Party-Ausrüsten, Übergabe, NPC-Tod/Beute, Kauf/Verkauf behalten Merkmal | **rot** (Beute) / ✓ |
| TG19 | G-K1 | Anzeige zeigt Merkmal; keine freie Modellwirkung | – / ✓ |
| TG20 | G-M4 | Angebot nur aus gehaltenen Eingaben; 2–3 Zeilen; Grenzen aus Anbieterprofil | – / ✓ |
| TG21 | G-M4 | Annahme verbraucht genau die Eingaben, bucht Honorar, legt Auftrag an | – / ✓ |
| TG22 | G-M4 | Übergabe erst bei tatsächlich fertigem Stück und berechtigtem Zugriff; Ausfall vor/nach Fertigstellung, Materialrückgabe/Fortsetzung ohne Doppelbuchung; Revision konsistent | – / ✓ |
| TG23 | G-M3 | Bedingung erfüllt/unerfüllt; freie Ablehnung; belegte persönliche Ausnahme vs. unveränderliche mechanische Voraussetzung; Lernregeln unverändert | – / ✓ |
| TG24 | G-M5 | Fahrplan stabil bei neuer Siedlung; Bindung nur am Fahrplanort; Pause/Wiederaufnahme ohne Sprung; Tod | – / ✓ |
| TG25 | G-K2 | Eigenart stabil (Seed/ID), Zeile nur bei Ankunft/erstem Besuch | – / ✓ |
| TG26 | G-M6 | neuer Dungeon `public: false` unbekannt; Gründungsmerkmal einmalig; Einstiegsdungeons bitgleich | – / ✓ |
| TG27 | alle | Taten einmal, ohne `classQuality`-Änderung oder Bonus; kurze Ausreise mit Rast erzeugt keine rastfreie Expedition | – / ✓ |
| TG28 | alle | Tokens: reale Host-Requests messen (Forschung F); keine zusätzlichen Modellaufrufe | – / ✓ |
| TG29 | alle | neue Kampagne mit Speichern, Neuladen, Fortsetzen, Revision; reguläre Node-Suite; gezielte Host-Smokes; unabhängiger Diffreview | – / ✓ |

---

## 15. Kosten- und Kontextbewertung

| Stelle | Heute [K] | Mit G [X] | Wann |
|---|---|---|---|
| Modellaufrufe | – | **keine zusätzlichen** | – |
| Narrator: Ankerzeile | – | 45–55 Tokens | am Ankerort, im Umfang |
| Narrator: Besonderheit im Habitat | – | 35–45 | im Habitat, nach Zuordnung |
| Narrator: Meisterzeile | – | ≈ 30 | in Anwesenheit des Meisters |
| Narrator: Siedlungseigenart | – | 25–35 | Ankunft/erster Besuch |
| Narrator: Händler | – | ≈ 35–40 | am Ort/auf der Etappe |
| Hinweisplatz/Weltbeleg | B: 35–50 | unverändert (Anker ist ein Kandidat) | höchstens eine Zeile je Zug (B §2.4) |
| Gerüchtezeile | B: 30–45 | unverändert (Ortskunde ist ein Kandidat) | im Gespräch |
| Extractor-Katalog | – | 20–40 | nur im Umfang |
| Board-Prompt | 2.400–2.550 (+D) | +0–30 (Ankerorte in `localMatters`) | Boardlesen |
| Startereignis | Ortsbaum | +10–30 Ankerorte je Startreich | einmal |

- Fachplan C misst den Pflichtteil im Dungeon schon heute über dem 1400er-Budget. G-Zeilen sind deshalb **Anlasszeilen, keine Pflichtabschnitte** und fallen bei Budgetdruck nach den Regeln von C/B weg, bevor mechanischer Kontext weicht.
- Gemessen wird am Kandidaten (Forschung F, TG28).

---

## 16. Bestätigte Detailentscheidungen und GPT-Präzisierungen

**Nutzerentscheidung 30.11.2026:** Alle 13 Varianten O-G1-A, O-G2-A, O-G3-A, O-G4-A, O-G5-A, O-G6-A, O-G7-C, O-G8-C, O-G9-A, O-G10-A, O-G11-C, O-G12-A, O-G13-C und GPT-FG-01–07 bestätigt. Variantenbuchstaben beziehen sich auf den GPT-Gegenreview. G1–G13, B–E und ihre bestätigten Präzisierungen bleiben gültig. Keine zusätzliche Produktimplementierung.

### O-G1-A – Ein gemeinsamer Ankerbestand für D und G

W5a: `s.anchors`, ein Modul `anchors.js`, Engine-Events `anchor.*`; Verträge referenzieren stabile globale Anker-IDs mit vertragsbezogener Offenlegung und Suchberechtigung, ohne Identität oder Bindung zu duplizieren. Weltanker existieren unabhängig von Verträgen. Vorhandene Identität wiederverwenden; kein neuer Fund durch neue Ausschreibung. GPT-FG-01/02: Bericht, eigenständige Lokalisierung, Besuch, konkreter Fund und Materialisierung getrennt belegen; bereits materialisierter Inhalt bleibt einmalig unabhängig vom Besitz, Verkauf, Verbrauch oder Zerstörung. [ENT-174](../ideenregister/REGISTER.md#ent-174).

### O-G2-A – Erste Weltanker handgeschrieben

Erste Fundstätten und feste Besonderheiten aus handgeschriebenem Inhalt; Vorlagen-/Reichsgenerator erst nach natürlicher Bewährung. GPT-FG-03: gewöhnliche organisch entstehende Orte, Lager, Personen, Konflikte und Abenteuer bleiben frei; nur außergewöhnlicher mechanischer Wert wird verankert. [ENT-175](../ideenregister/REGISTER.md#ent-175).

### O-G3-A – Begrenzter erster Inhaltsumfang als Orientierung

Je Startreich als erster Ausgangspunkt zwei bis vier Fundstätten, zwei bis drei besondere F-Populationsindividuen, ein Meister und null bis ein reisender Händler in den jeweils vorgesehenen Etappen. Keine dauerhaften Obergrenzen, keine gleichzeitige Produktfreigabe und keine endgültigen Seltenheitswerte. [ENT-176](../ideenregister/REGISTER.md#ent-176).

### O-G4-A – Aktive, räumlich passende Umlandsuche

Vorhandene Suchmechanik zur eigenständigen Lokalisierung geeigneter Anker nutzen; tatsächlich passender Suchort und Fokus, nicht bloß irgendeine Suche in der Siedlung. Sucherfolg meldet Lage, betritt Ort nicht und materialisiert keine Beute. Geheime Quellen und Zugangsbedingungen wahren; keine zusätzliche Würfelmechanik oder Pflichtspur. [ENT-177](../ideenregister/REGISTER.md#ent-177).

### O-G5-A – Erste besondere Fundstätten bis superior

Erste F/E-Fundstätten höchstens superior; Skill Stones und Unikatmerkmale nur in ausgewiesenem Inhalt, Rang und Herkunft plausibel. Keine automatische Aufwertung oder D+-Freigabe. Höherwertige außergewöhnliche Ausnahmen später gesondert entscheiden; bestehende Bossbeute, gewöhnliche Funde und Gildenbelohnungsgrenzen bleiben getrennt. [ENT-178](../ideenregister/REGISTER.md#ent-178).

### O-G6-A – Unikatmerkmalsbudget nach tatsächlicher Herkunft

Erste F/E-Unikate höchstens ein Effekt, gewöhnlich ordinary, rare nur in ausdrücklich ausgewiesenem Inhalt; Boss-Trophäe allein reicht nicht. GPT-FG-06: vollständigen Ausrüstungs-/Handels-/Beute-/Party- und Ressourcenpfad unter gemeinsamen Caps prüfen; wiederholtes An-/Ablegen darf keine kostenlose HP-/MP-Heilung erzeugen. Keine parallele Bonusengine. [ENT-179](../ideenregister/REGISTER.md#ent-179).

### O-G7-C – Wertabhängiger Unikat-Wertrahmen statt fixer Aufschläge

Richtwert nach tatsächlichem Merkmal, Herkunft und Vergleichbarkeit mit bestehender Ausrüstung; +25/+50 Prozent lediglich experimentelle Kalibrierungsannahmen. Preis weiter ausgehandelt, kein fixer Zuschlag nach Klasse des Käufers, keine Preisdeckel oder neue Marktmechanik. [ENT-180](../ideenregister/REGISTER.md#ent-180).

### O-G8-C – Anfertigung mit belegtem Auftragszustand und tatsächlichem Ausfall

Angebot, Annahme mit Materialübergabe und Zahlung, in Arbeit, fertig, übergeben, belegter Ausfall unterscheiden (GPT-FG-04). Keine Hintergrund-Handwerkssimulation; relevante Lage bei Kontakt aus vereinbarter Dauer und gebuchten Umständen ableiten. Kein fertiges Stück allein wegen Tod vor Fertigstellung, keine automatische Rückzahlung oder Verlust aller Investition. Je nach Lage fertiges Stück, Rückgabe verbleibender Materialien, Teilstück oder freiwillig vereinbarte Fortsetzung durch anderen Handwerker möglich; keine Doppelbuchung. [ENT-181](../ideenregister/REGISTER.md#ent-181).

### O-G9-A – Individuelle Meisterbedingungen und freie Zustimmung

Belegbare Taten, Proficiency, Rang und Gebühr als erste mögliche Bedingungen; Empfehlung später mit C. GPT-FG-05: erfüllte Voraussetzung erzwingt keine Zusage; glaubwürdig erzählte und gebuchte Ausnahme von persönlicher Bedingung möglich, nie Umgehung unveränderlicher mechanischer Lernvoraussetzungen. Nicht jeder Meister verlangt eine Prüfung. [ENT-182](../ideenregister/REGISTER.md#ent-182).

### O-G10-A – Stabile Händlerfahrpläne mit tatsächlich gebuchten Abweichungen

Feste Start-Routenknoten, tatsächliches Weltgeschehen hat Vorrang (Mitreise, Verletzung, Ortswechsel, Tod). Wiederaufnahme ab tatsächlichem Ort mit Reiseetappe; spätere ausdrücklich belegte Routenänderung nur vorwärts, keine rückwirkende Neuberechnung. Keine zusätzliche Eventfamilie ohne nachgewiesenen Bedarf. [ENT-183](../ideenregister/REGISTER.md#ent-183).

### O-G11-C – Herkunftsbezogene Fundprüfung später statt pauschaler Common-Grenze

Bestehendes Verhalten zunächst natürlich beobachten. Keine sofortige G-K3-Qualitätsbegrenzung und kein pauschales Lehrquellenverbot für frei erzählte Funde. Später Herkunft, Situation, Wert und Wiederholbarkeit fachlich prüfen; glaubwürdige gewöhnliche Lagerbeute darf z. B. fine enthalten. Außergewöhnlicher mechanischer Wert darf nicht beliebig ohne Herkunft entstehen. Gesonderte spätere Freigabe. [ENT-184](../ideenregister/REGISTER.md#ent-184).

### O-G12-A – Stabile Eigenarten auch für organisch entstandene Siedlungen

Kleiner deterministischer Katalog für neue Siedlungen, feste Identität und Erzählmerkmale; belegte spätere Entwicklung kann ergänzen, kein Neuwürfeln pro Besuch. Keine automatische Sonderware, NPC-Erzeugung oder Preisbuchung. [ENT-185](../ideenregister/REGISTER.md#ent-185).

### O-G13-C – Hybride Zuordnung außergewöhnlicher Populationsindividuen

Feste Inhaltshabitate bevorzugen und übrige Einträge deterministisch geeigneten Populationen innerhalb desselben begrenzten Reichsvorrats zuordnen. Nicht automatisch der ersten passenden Population bzw. zuerst gelesenen Gildenausschreibung zuweisen; Zuordnungsregel vor Implementierung kalibrieren. Keine zusätzliche Chance durch Boardlesen, neue Namen, Gebietsteilung oder PC-Level; keine Doppelidentität, glaubwürdige Gefahrenzeichen. GPT-FG-07: Taten nach gesamter tatsächlicher Leistung beurteilen, etwa Rastfreiheit über die maßgebliche Expedition statt nur seit letztem Eintritt; keine Challenge-Verwaltung oder Doppelcredit. [ENT-186](../ideenregister/REGISTER.md#ent-186).

### GPT-Präzisierungen

- **GPT-FG-01:** Existenz, Bericht, eigenständige Lokalisierung, tatsächlicher Besuch, konkreter Fund und Materialisierung getrennt belegen; keine Entdeckungstat für bloße Wegauskunft.
- **GPT-FG-02:** Einmaligkeit unabhängig vom aktuellen Besitz, auch nach Verkauf, Weitergabe, Verbrauch oder Zerstörung. Dauerhafte Materialisierungsbelege im gemeinsamen Eventlog.
- **GPT-FG-03:** Begrenzter Vorrat kontrolliert außergewöhnlichen mechanischen Wert, nicht gewöhnliche organische Weltentstehung.
- **GPT-FG-04:** Anfertigung anhand tatsächlichen Auftragszustands und belegter Weltumstände, keine fertige Ware oder Entschädigung allein durch Ausfall.
- **GPT-FG-05:** Persönliche Lehrbedingungen und freiwillige Zustimmung trennen; belegte Ausnahme darf keine mechanische Lernvoraussetzung umgehen.
- **GPT-FG-06:** vollständiger realer Ausrüstungspfad inkl. Beute, Handel, Übergabe, bedingter Effekte, Caps und Max-Ressourcen; keine Heilung durch wiederholtes Ausrüsten.
- **GPT-FG-07:** besondere Taten aus dem gesamten maßgeblichen tatsächlichen Leistungsverlauf, nicht nur letztem Eintritt; keine Challenge-Aktivierung, kein Doppelcredit oder Bonus.

**Zusätzliche Abnahme:** gemeinsamer Anker mit mehreren Vertragsreferenzen ohne Duplikat/ungewollte Offenlegung; Bericht vs. eigene Lokalisierung; Fund nach Verkauf/Verbrauch; gewöhnliche nicht verankerte Weltinhalte; Ausfall vor/nach Fertigstellung; persönliche Ausnahme vs. Lernmechanik; Max-HP/MP-Wechsel ohne Heilungsgewinn; Rast nach Ausreise; stabile Zuordnung auch bei anderer Boardreihenfolge. FG01–FG03 bleiben historische Planungsprototypen, keine Produktabnahme.

---

## 17. Beobachtung, Register, Grenzen

**Beobachtung in User22 (G11-A, ohne Patch):**
- Wird Bossbeute angelegt, verkauft oder ignoriert?
- Werden Funde außerhalb von Kämpfen gesucht, und was liefert die Erzählung?
- Geldausgaben, Händlerbesuche, Spurfolgen.
- Kein vorsorglicher UI- oder Beutepatch.

**Register:**
- Dieser Plan konkretisiert WELT-24, WELT-25, MON-07, PROG-15, PROG-16, TECH-18 sowie WELT-07/08/13/16/19/20/21, KAMPF-04, MON-05/06, PROG-05/08, QUEST-04/12, HANDEL-08/09, UI-I2/I4/I5.
- PARTY-08, WELT-26 und WELT-27 bleiben zurückgestellt.
- O-G1–O-G13 und GPT-FG-01–07 sind bestätigt und im Register verankert (§16); Umsetzungsstatus unverändert.

**Grenzen:**
- Planungsprototypen FG01–FG03 bilden Mechanik und Häufigkeit ab, nicht Erzählqualität.
- FG03 lief in einer isolierten Wegwerfkopie mit 7-Zeilen-Patch; das ist keine Produktabnahme.
- Größenangaben sind Schätzungen.
- Werte [X] sind Ausgangswerte vor E-Kalibrierung.
- Keine Aussage zu D+.

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**Gemeinsame D/G-Ankergrundlage (G §2/§3.4, D1a/G-M1):** Resetbereinigung darf Anker- und auftragsgebundene Gegenstände nicht pauschal als verbraucht buchen (R5). Einmaligkeit, bestehende Bindung, tatsächliche Zerstörung und Wissen getrennt; Weltbestand/Publikation/Spielerwissen nach GPT-DQ-06 trennen. Kein Neu-Würfeln durch Weggehen, Reset oder erneutes Boardlesen.

**G-M6 / neue entdeckbare Dungeons (§4.3):** vor Produktumsetzung B1–B3/B5/R8 abnehmen (gemeinsame Grundlage mit E2/I-P7). Tatsächlich gültige Etageninstanz statt globalem Kalenderzyklus für Clear und individuelle Begegnung; wandernde Gegner am gebuchten Ort, keine Scheinsiege beim Ablauf. Gründungsmerkmal bzw. einmalige Erstbelohnung aus dauerhaftem konkretem Beleg je vorgesehenem Geltungsbereich; nicht aus gekürztem `clears`-Log und nicht allein aus noch aktiven Entitäten. R6/F12: historische Belege erhalten. DQ1-B lässt fremde Gruppen real handeln, ohne gewöhnliche Clear-Aufträge zu entziehen; ihr Erfolg bleibt ihr eigener. DQ2-A keine automatische Partyteleportation.

**Spätere Zyklusmerkmale/G-L4 und Taten (§4.4/§8.3):** konkrete Instanzidentität, einmaliger Merkmal-/Fundclaim und tatsächlich erworbene individuelle Leistung trennen; keine Änderung an bestätigten G-Entscheidungen, kein zweiter PULSE-Wurf, kein Farmnerf, keine neue Klassenwirkung. R4/R9 beobachten. Schutzfälle: zurückgestellter/erzwungener Reset, Ankerobjekt vor/nach Erneuerung, eigene und fremde Räumung, Einmaligkeit nach Reload/Revision; normale nicht verankerte Dungeonfunde behalten ihre Resetregel.

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**Vor E5/G §5 (Unikate, Anfertigung, besondere Ausrüstung):** B7/I1/I3/I5/S3 aus Wirtschaftsreview mit E1 bündeln. Ein gemeinsamer vollständiger Profilpfad für das konkrete Ausrüstungsstück (Objekt/Vorlage, getragenes Stück, Rückübertragung) statt sechs verlustanfälliger Feldkopien. Rang, Qualität, tatsächliche Werte, Herkunft, Objektidentität und besonderes Merkmal erhalten bei Materialisierung, An-/Ablegen, Tauschen, Weitergabe, Kapitulation, Loot, Handel, Reload und Revision. Keine Rangänderung durch Trägerlevel, kein Neu-Würfeln; E1/ENT-107/170 unverändert. Keine automatische Aufwertung armer/ehemaliger NPCs; I1 bleibt Balancefrage. Bestehende Effektgrenzen und Merkmalbudget G5-B/G6-B bleiben. Kein neuer Unikat-Farmhebel durch Teilung/Neuanlage. B14: Herkunft, Questbindung, Erlösanteil und Merkmal erhalten; reine Stapelanzeige vor echter Verschmelzung. Materialmengen und konkreter Besitz in Anfertigung/Verbrauch sichern; B1/B13/B15 verhindern Effekt ohne Verbrauch bzw. Verbrauch ohne Wirkung, Nullmengen und Identitäts-/Mengenwechsel. D/G-Anker vor generischem Reset schützen (ENT-353/351, Dungeon-Ergänzung).

**G §6 / besondere Lehrquellen:** WP3-B übernimmt Lernpaket aus E vor E4/E6: Aufgabe eines Lernziels möglich, tatsächliche gleichwertige gehaltene Quelle oder qualifizierter zustimmender Lehrer mit gebuchter Ausbildung kann Quellenbindung ersetzen. Keine Gleichsetzung anhand Namen, keine automatische Lehre allein wegen Weltanker oder Anwesenheit, keine doppelte LP-Verwertung. B9/B11: echte Trainingsabschnitte und gewählte Fortsetzung; bestehende Rang-/Zeit-/LP-Grenzen, Meisterbedingungen und freiwillige Zustimmung unverändert.

**G §7 / Spezialisten und reisende Händler:** WP1-B und GPT-WP-02–04/08 als Voraussetzung vorhandener Handelsmechanik: Einzelposition vs. echtes Paket, Vorrat und Preisbindung, gezielte Neubepreisung, Restbestände, klare Gegenpartei/Ort, legitime Geldübergabe. U6: veraltete Angebote/Gebote nur bei begründetem Wegfall/Änderung der tatsächlichen Ware oder Kondition aus aktiver Auswahl nehmen, kein allgemeines Zeitlimit ohne Entscheidung. Reale Händlerfahrt bleibt Ortsbindung; keine neue Engine-Shop- oder Preisdeckelarchitektur. WP2-A: freiwilliger Begleiterhandel aus konkretem Besitz und beiden Börsen, kein autonomes Einkaufen. D1a/D2 für Ankerobjekt/Besitzbelege mit D abstimmen; F5 für relevante Referenzen, F12/F6 für Historie und Einmaligkeit. Abnahme der bereits geplanten Unikat- und Ankerpfade um diese realen Besitz-/Lern-/Handelsfälle erweitern, ohne zusätzliche Modellaufrufe oder Wiederholung alter Serien.
