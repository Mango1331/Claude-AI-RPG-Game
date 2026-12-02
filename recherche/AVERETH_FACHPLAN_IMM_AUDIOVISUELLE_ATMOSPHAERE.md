# Avereth – Fachplan IMM: automatische Hintergründe, Musik und Umgebungsgeräusche

**Stand 02.12.2026 · ursprünglicher Fachplan 01.12.2026, bestätigt und präzisiert 02.12.2026 · keine Produktimplementierung, keine Änderung am Entwicklungsbranch, keine Providerrequests.**

**Lesebasis:** Produkt .281 [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df). Gegengeprüft wurde auf dem Kopf `9d196a55` (.282 K1–K4) von `experiment/211-openrouter-helper-single-runner`, der während der Arbeit erreicht wurde. Zwischen beiden Ständen hat .282 keine vom Plan gelesene UI-, Einstellungs-, Siedlungs-, PULSE-, Kampf- oder Dungeondatei geändert. Geändert wurden nur `host.js` und `state.js` (Fold-Prüfungen, Ordnungsmarken) sowie `world.js`, `living.js`, `knowledge.js`, `party.js` und `threads.js`; der Plan verwendet daraus nur Funktionsnamen. Zeilenangaben gelten für `9d196a55`.

**Vor der Implementierung** wird der Plan auf den finalen .282-Stand abgeglichen (Etappe M0, §10.2). Der Korrekturpatch .282 hat Vorrang. Dieser Plan allein beauftragt keine Produktimplementierung. Das zentrale Register wurde am 02.12.2026 um ENT-385–393 ergänzt; der Designkanon bleibt unverändert.

**Verbindliche Fortschreibung:** O1-B, O2-B, O3-A, O4-B und GPT-IMM-01 bis GPT-IMM-05 sind ausdrücklich bestätigt. [§14](#bestaetigte-nutzerentscheidungen-imm) dokumentiert die Entscheidungen und hat Vorrang vor abweichenden ursprünglichen Varianten. Die ursprüngliche Fassung ist in [a4134364](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) unverändert erhalten. M0 gleicht die gelesenen Produktpfade mit dem finalen .282-Stand ab; kein Eingriff in die laufende Implementierung.

**Umsetzung (Nachtrag 02.12.2026):** Build .283, Etappen M0–M6, technischer Abschluss [`9fce9429`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9fce942990b09747224dad56b35086e321700da8); Abnahme, offene Prüfungen und Installation im [Abschlussbericht .283](AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md). Der Plantext unten bleibt unverändert.

[Belege: Planungspaket, Assetkatalog, Inventarlisten, Prüfwerkzeuge, Proben](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/README.md) · [Register UI-19](../ideenregister/REGISTER.md#ui-19) · [Register UI-I7](../ideenregister/REGISTER.md#ui-i7) · [UI-Masterplan §6.7 (E5)](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md#67-ui-4--automatische-hintergrundbilder) · [Entscheidungsvorlage F7](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md#f7--hintergründe)

**Kennzeichnung in diesem Plan:**

| Marke | Bedeutung |
|---|---|
| **[B]** | bestehende Mechanik im Produktcode oder in SillyTavern (mit Datei:Zeile) |
| **[E]** | bestätigte Nutzervorgabe (IMM1–IMM12 laut Auftrag, Projektregeln) |
| **[V]** | technischer Vorschlag dieses Plans, nicht beschlossen |
| **[G]** | in diesem Plan tatsächlich geprüfter Befund (Werkzeug und Ausgabe im Belegordner) |
| **[O]** | ursprüngliche Entscheidungsvorlage (§12); inzwischen durch §14 geklärt |

---

## 0. Kurzfassung

**Was geplant wird.** Die bestehende automatische Hintergrundwahl (E5, UI-19) wird zu einer audiovisuellen Atmosphäre mit drei Ebenen erweitert: Bild, Musik und Umgebungsgeräusch. Alle drei lesen dieselbe kleine, reine Situationsbeschreibung des bestätigten aktiven Zustands. Diese entsteht nur aus vorhandenen Lesefunktionen (`sceneFrame`, `townExposure`, `placeTrade`, `headNoun`, `dayPart`, `lineage`, Dungeon- und Kampfdaten).

Die Erweiterung ist eine **reine Projektion**. Sie schreibt keinen Spielzustand, kein Event, keine Chat-Metadaten und keinen Prompt. Sie ruft kein Modell auf und erhöht die Promptgröße nicht. Ein Spielzug wartet nie auf Bild oder Ton.

**Wichtigste Befunde der Bestandsaufnahme:**

1. **Das heutige E5 erreicht den Bestand kaum [G].**
   - Die Kandidatenkette erzeugt nur feste Dateistämme (`avereth_street`, `avereth_city` …). Von den 97 Bildern des Nutzer-IST kann sie höchstens **36** treffen; **61 sind automatisch nie erreichbar.** Darunter sind alle neun festen Stadtbilder von Ashbridge, Alderwatch und Glassmere und alle nummerierten Varianten `_02`/`_03`.
   - In neun archivierten Testchats (79 Aufenthalte) zeigte E5 nur **9 verschiedene Bilder**. Der Startplatz vor Ashbridge und Alderwatch zeigte das allgemeine Straßenbild, das Gasthaus „The Copper Kettle“ ebenfalls.
2. **Ortsdaten [B].** Orte besitzen kein Feld für Gelände, Biom, Wetter oder Gebäudetyp. Brauchbar sind nur `kind` (geschlossene Liste), `tags`, Linie, Ortsname und Anwesende.
   - Der Content enthält aber bereits Wortlisten, über die die Engine Orte einordnet: `rules.settlements.building_words`/`open_words`, `rules.pulse.place_motifs`, `rules.pulse.pause.roofed_words` und die Gewerbewörter.
   - Die Medienauswahl kommt **ohne neue Prosa-Wortliste** aus. Erlaubt sind eng begrenzte rein kosmetische Zuordnungen bestätigter Ortsbezeichnungen für Bücherladen, Friedhof und Moor (GPT-IMM-02) sowie vorhandener strukturierter Lagerfeuer-/Wettermerkmale (O4-B).
3. **Siedlungsgrößen [B].** Lore-Siedlungen sind immer `city`, erzählte Siedlungen immer `village` (`settlement.js:20-25`). Die Größe `town` kommt praktisch nie vor.
4. **Kein Szenenzähler [B].** Der Zustand führt keinen Zähler für Szenenwechsel. Ein stabiler Szenenschlüssel lässt sich aber ohne neuen Zustand aus den gebuchten `scene.moved`-Events der aktiven Nachrichten ableiten (§4.7).
5. **Kämpfe und Bosse [B].**
   - Viele Kämpfe beginnen und enden in **derselben Nachricht**: in den archivierten Testchats zehnmal [G]. Kampfmusik darf deshalb nicht nur am laufenden `s.encounter` hängen.
   - Ein Boss ist im Produkt eindeutig als Gegnertyp `boss` definiert. Dungeon-Wächter sind `elite`.
6. **SillyTavern 1.19.1 [B].**
   - `data/<user>/assets/bgm/` und `…/ambient/` werden als `assets/bgm/<datei>` mit Range-Anfragen ausgeliefert.
   - `/api/assets/get` listet ohne Formatfilter und nicht rekursiv.
   - Audio lässt sich über die ST-Oberfläche **nicht hochladen**.
   - „Dynamic Audio“ ist eine separate Erweiterung (`Extension-Audio`) und lässt sich zuverlässig erkennen.

**Vorschlag in Kürze:**

- **Laufzeitdaten.** Ein UI-Datenmodul mit Motivfamilien und Titeln, abgeleitet aus dem Planungskatalog v3 (§7).
- **Bildregeln.** Feste Familien für die drei Städte und die drei Dungeons, stabile Ersatzfamilien für bekannte Hauptorte und generische Pools mit regelgebundener Rotation (§5).
- **Audioregeln.** Zwei unabhängige Kanäle mit Vorrangtabellen (§6) und eine Wiedergabe mit Überblendung, Fehler- und Autoplay-Toleranz.
- **Bedienung.** Eine kompakte schwarz-goldene Leiste unter der Statusleiste (§8).
- **Installation.** Ein Windows-Installationsskript mit Vorschau, Prüfung und optionalen OGG-Kopien (§9).
- **Etappen.** M0–M6 mit gezielten Tests (§10, §11).

**Alle vier ursprünglichen Entscheidungen sind getroffen:** O1-B (Rotation auch beim Wiederbesuch), O2-B (Dorf und Kleinstadt), O3-A (aufklappbare Leiste), O4-B (Feuer und Regen bei Beleg). GPT-IMM-01–05 sind ebenfalls bestätigt. Register ENT-385–393, siehe §14. Die ursprünglichen Varianten bleiben als Entscheidungshistorie in §12.

---

## 1. Auftrag, Grundlage und Abgrenzung

### 1.1 Stände

| Quelle | Stand |
|---|---|
| `main` zu Beginn | `9f26d71c` (Patchplan .282 bestätigt) |
| Entwicklungsbranch | `addd9f5e` als losgelöster Worktree gelesen; Kopf während der Arbeit `9d196a55` (.282 K4). Für alle hier zitierten UI-, Siedlungs-, PULSE-, Kampf- und Dungeondateien ist der Inhalt identisch mit .281 `8d49ec3a` |
| SillyTavern | 1.19.1, Tag `1.19.1` = `release` `82b64a45` (Quelltext gelesen) |
| Dynamic Audio | `SillyTavern/Extension-Audio` `main` `48fec793` (Quelltext gelesen) |
| Planungspaket | `Avereth_Immersion_Fachplan_IST.zip` vom Nutzer, 01.12.2026 (unverändert abgelegt, §1.2) |

### 1.2 Planungspaket und Inventarstatus [G]

Das Paket liegt unverändert im Belegordner unter [`planungspaket/`](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/planungspaket/). Es enthält keine Medien.

| Datei | Rolle |
|---|---|
| `Avereth_Assetliste_Original.txt` | **ursprünglicher Bestand**: 153 Dateien, 905.684.346 Byte |
| `Avereth_Assetliste_Bereinigt_SOLL.txt` | **bereinigter Soll-Bestand**: 123 Dateien, 825.607.056 Byte |
| `Avereth_Assetliste_IST.txt` | **vom Nutzer gelieferter lokaler IST-Bestand** nach der Bereinigung; maßgeblich |
| `Inventarabgleich.json` | Abgleich Original → IST: 30 entfernte Bildkopien |
| `Avereth_Immersion_Assetkatalog_v3.json` | strukturierter Planungskatalog (Motivfamilien, Pools, Aliase, Audio) |
| `Avereth_Dublettencheck.ps1` | historisches lokales Bereinigungswerkzeug (nicht erneut erforderlich) |
| `IMM10_Audioleiste_Referenz.png` | Gestaltungsvorlage der Audioleiste |

**Eigene statische Prüfung** ([Ausgabe](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/pruefung/katalog_pruefung_ausgabe.md)):
- **Listen:** SOLL und IST sind in Pfad und Bytezahl identisch. Original → IST: 30 entfernt (80.077.290 Byte), keine neue Datei, keine geänderte Größe.
- **Bestand:** 97 PNG-Hintergründe, 15 Musikstücke, 11 Umgebungsgeräusche.
- **Katalog v3:**
  - Das Inventar entspricht exakt dem IST.
  - Alle 95 Bild- und 26 Audiobezüge existieren im IST, kein Bild hat zwei Rollen.
  - Die 30 historischen Aliase fehlen im IST, wie vorgesehen.
  - `avereth_wilderness`(`_night`) ist nur ein Kompatibilitätsname ohne eigene Poolrolle.

**Was das nicht prüft:**
- **Bereinigung:** Prüfsummen und Skriptprotokoll wurden nicht übermittelt; die SHA256-Gleichheit der 30 entfernten Paare ist hier nicht unabhängig belegt.
- **Medieninhalte:** Bildinhalt, Audioinhalt, Laufzeit, Lautheit, Schleifenqualität, Codecs, Lizenzen und die tatsächliche Wiedergabe in ST sind **nicht geprüft**. Es lag nur die Dateiliste vor. Der Bestand gilt als **Nutzer-IST (Pfad und Bytezahl)**.

**Gleich große Bilder über Kategoriegrenzen [G].** Sechs Paare im aktiven IST haben dieselbe Bytezahl. Das ist ein starkes Indiz für dasselbe Motiv, aber ohne Prüfsumme kein Beweis.

| Paar | betrifft |
|---|---|
| `interior` / `guest_room_01` | Innenraum und Gästezimmer |
| `interior_02` / `bookshop_01` | Innenraum und Bücherladen |
| `road` / `forest_03` | Weg und Wald |
| `road_03` / `mountain_01` | Weg und Berg |
| `market` / `street` | Markt und Straße |
| `forest` / `wilderness` | Wald und Kompatibilitätsname |

Der Plan behandelt jedes Paar als **einen Motivschlüssel**: §5.7, §7.

### 1.3 Abgrenzung

- **Keine Weltwirkung [E].** Keine Änderung an Welt-Events, Quests, Kampf, Reisezeit, Buchungen, Würfen, Planner, Narrator oder Extractor. Keine zusätzliche Zustandsarchitektur, kein neuer Weltfakt aus der Medienwahl.
- **Keine Kollision mit .282 [E].** Keine größeren Änderungen an den in .282 korrigierten Produktfunktionen. Der Plan liest `pulse.js`, `settlement.js`, `world.js` und `combat.js` nur über vorhandene Exporte und ändert sie nicht (`placeMotif` und `motifOf` werden in .282 K12b angepasst).
- **Keine Medien im Repository [E].** Im Repository liegen nur Code, Zuordnungen, ein kleines Manifest, das Installationswerkzeug und Dokumentation.
- **Kein Produktionsauftrag [E].** Die 13 absichtlich ausgelassenen Landschaftsmotive werden nicht nachproduziert.
- **Keine Sprachausgabe.** TTS ist verworfen (UI-I7).

---

## 2. Bestandsaufnahme der vorhandenen Enginefunktionen

### 2.1 Hintergrundsystem E5 [B]

- **Modell.** `src/ui/model/background.js:32-70` bildet eine geordnete Kandidatenliste von Dateistämmen:
  - Reihenfolge: eigenes Bild des Orts → Dungeon-Tor bzw. -Innenraum (erst dieser Dungeon, dann allgemein) → eigenes Bild eines Elternorts → Gildenhalle → Gewerbe (`placeTrade`) → unterwegs/Wildnis → Innenraum/Straße und Siedlungsgröße → `avereth_default`.
  - Je Stufe wird zuerst `_night` bzw. `_evening` versucht (`dayPart`).
  - `pickBackground` (`:73-80`) nimmt den ersten Stamm, der in ST als `jpg`, `png` oder `webp` existiert.
- **Eigene Zuordnung.**
  - Speicherort: `extensionSettings.avereth.backgroundMap`, Schlüssel `placeKey` (`:25`). Lore-, Engine- und Dungeonorte gelten in jeder Kampagne, erzählte Orte nur in ihrer Kampagne (`campaign:<id>`).
  - Bedienung: Knopf „Bild für diesen Ort“ (`index.js:873-875`, `:952-964`).
- **Ebene.** `src/ui/view/background_layer.js`:
  - Eigenes `#avereth-scene-bg` über `#bg1`.
  - Dateiliste über `POST /api/backgrounds/all`, 60 s zwischengespeichert, beim Chatwechsel neu (`:12-21`).
  - Ein Bild erscheint erst nach erfolgreichem Laden (`:62`); der neueste Aufruf gewinnt (`ticket`).
  - Die **ST-Sperre** des Chats (`chatMetadata.custom_background`) blendet die Ebene aus.
  - Eine **Handwahl in ST** (MutationObserver auf `#bg1`) lässt die Ebene bis zum nächsten bestätigten Ortswechsel zurücktreten (`:33-37`, `:49-53`).
- **Grenzen** (Befunde §2.10):
  - Exakte Stämme statt Motivfamilien; feste Städte und nummerierte Varianten sind nicht erreichbar.
  - Ein Gebäude der Art `site` in einer Stadt, dessen Name weder Gebäude- noch Gewerbewort enthält, erhält das Straßenbild, obwohl `townExposure` und `sceneFrame` es als „inside“ werten.
  - Räume eines nicht als Dungeon klassifizierten Gebäudes mit Raumstruktur (`dungeonOf` ohne `trueDungeonOf`) erhalten das Dungeonbild.

### 2.2 Aktualisierungspfade und bestätigter Zustand [B]

- **Auslöser.** `scheduleBackground` (`index.js:973-986`) ist der einzige Aufrufer von `applySceneBackground`. Er läuft mit 150 ms Entprellung bei:
  - `CHARACTER_MESSAGE_RENDERED`, `MESSAGE_UPDATED`, `MESSAGE_SWIPED`, `MESSAGE_DELETED`, `MESSAGE_EDITED`, `MESSAGE_RECEIVED`, `GENERATION_ENDED`;
  - `CHAT_CHANGED` mit Chatwechsel-Kennung;
  - Start, angewendetem oder gescheitertem Weltjob, Einstellungsänderungen (`:1106-1109`, `:359`, `:369`, `:893`).
- **Lücke.** Nach der Buchung eines Spielzugs im Interceptor folgt nur `renderDebug()` (`index.js:527`), kein `scheduleBackground`. Ein im Spielerzug gebuchter Kampf erreicht eine Medienprojektion heute erst mit der Antwort. Der gemeinsame Auffrischpunkt ist `renderDebug()` → `actionComposer.refresh()` → `hub.refresh()`.
- **Projektion.** `src/ui/projection.js:97-107` faltet nur:
  - aktive Nachrichten (`activeMessage`, `revisions.js`);
  - Datensätze, die zum Text passen (`messageEvents`, `host.js:48-53`);
  - angewendete Extraktionen. Eine Antwort mit `extraction.status` `pending` oder `incomplete` trägt keine Events (`runtime.js:1143`).

  Entwürfe (`pending_action_input`, Composer) werden nie gefaltet. Damit ist **„bestätigter aktiver Zustand“ bereits genau definiert**, und die Medienwahl übernimmt diese Definition unverändert.
- **Kampagne und Chat.**
  - Kampagnenkennung: Seed aus `campaign.started` (`index.js:932`, `state.rng.seed`).
  - Chatschlüssel: `hostChatKey` = Avatar + Chat-ID (`index.js:188`). ST 1.19 füllt das Chat-Array beim Chatwechsel an Ort und Stelle neu (`index.js:52-53`); Schlüssel deshalb über die Chat-ID bilden, nicht über die Array-Identität.

### 2.3 Orte, Siedlungen, Innenräume [B]

- **Ortsmodell.** `{id, name, kind, sub, parent, realm, tags[], by}` (`domain.js:8-10`).
  - `kind` ∈ `realm, region, wilderness, settlement, district, site, interior` (`domain.js:29`).
  - `by` ∈ `content, engine, reply, guild, dungeon`. Es gibt **kein Feld für Gelände, Größe, Gewerbe oder Gebäudetyp**.
  - Erzählte Orte entstehen über `resolvePlace` (`world.js`) mit `tags: []` und einer Art laut Extractor (Anweisung: „settlement für Stadt/Dorf, site für Gebäude, Gasthaus, Gildenhalle, interior für einen Raum, wilderness für Gelände“).
- **Lore-Siedlungen** (`content/lore.json`, `seedPlaces` `domain.js:783-811`):

  | Ort | `sub` → Größe | Gildenhalle | Bild im IST |
  |---|---|---|---|
  | `loc.ashbridge`, `loc.alderwatch`, `loc.glassmere` | city → city | ja | **eigene Tag-, Abend- und Nachtbilder** |
  | `loc.crownheart`, `loc.asterhall`, `loc.blackgate` | capital → city | ja | keines |
  | `loc.cinder_throne`, `loc.thornheart` | seat → city | nein | keines (**nicht im Katalog v3**, Monsterreich-Sitze: vulkanisches Hochland bzw. westliche Urwälder) |

  Dazu kommen der Startplatz `<stadt>.verge` (`site`, `tags:['open']`) und die sechs Gildenhallen `<stadt>.guild_hall` (`site`, `tags:['guild_hall']`, `by:'engine'`).
- **Größe** (`settlement.js:20-25`): `size_of[sub]`, sonst `default_size: village` (`rules.json:461-462`). Lore ergibt `city`, erzählte Siedlungen `village`; `town` kommt praktisch nicht vor.
- **Innen oder außen.**
  - `townExposure` (`settlement.js:60-77`) liefert `street | inside | open | null`. Grundlage sind Art, Tags, Unterkunft, `open`-Flag und das Kopfnomen des Namens gegen `building_words`/`open_words` (`rules.json:466-467`).
  - `sceneFrame` (`pulse.js:108-112`) liefert `dungeon | street | inside | wild` und wertet eine Siedlungsstelle ohne Markierung als `inside`.
  - Dieselbe Einordnung steuert PULSE-Chance und -Art. Sie ist die autoritative Innen/Außen-Lesart.
- **Funktion eines Orts.**
  - `placeTrade` (`settlement.js:124-132`): Gewerbeschlüssel `monster_parts, smith, general, apothecary, arcane, leather, inn, stables, market`. Grundlage sind die Tätigkeit anwesender oder erinnerter Personen, sonst der Name. Die `inn`-Wörter sind breit (`room`, `bed`, `meal` …).
  - Gildenhalle über das Tag `guild_hall` in der Linie.
  - Für Tempel, Bibliothek, Bücherladen, Friedhof oder Gästezimmer gibt es **keinen Schlüssel**; nur das Kopfnomen (`headNoun`, `settlement.js:43-46`) gegen vorhandene Wortlisten.

### 2.4 Reise und Draußen [B]

- **Keine Routenobjekte.** Außerhalb von Dungeons gibt es weder Routen- noch Kantenobjekte noch Gelände (`dungeon.js:243-246`).
- **Unterwegs-Halt.** Bei einem offenen Reisefenster setzt `bookLegPoint` (`world.js`) den Spieler auf den Reichsknoten (`kind: 'realm'`) oder einen erzählten Ort im Reich. `scene.moved` setzt dann nur `scene.place = "On the way to …"`. E5 erkennt das bereits (Reich oder „On the way to“ ergibt „unterwegs“).
- **Ankunft** an einem erzählten Ort draußen ändert `scene.at`. Ohne Bezeichnung „unterwegs“ gilt der Ort als Wildnis.
- **Gelände.** Nur über das Kopfnomen des Namens gegen `rules.pulse.place_motifs` (`rules.json:680ff`):

  | Motiv | Wörter |
  |---|---|
  | `water` | ford, river, stream, brook, bank, shore, lake, pond, marsh, fen, bog, mere, falls … |
  | `forest` | wood, forest, grove, glade, clearing … |
  | `hill` | hill, ridge, slope, crag, cliff, pass … |
  | `ruin`, `harbour`, `market` | je eigene Wörter |
  | `village` | nach Größe |
  | `town_road` | nach Reiseabschnitt |

  `placeMotif` (`pulse.js:543-562`) nutzt diese Tabelle nur für eine Erzählerzeile und benötigt ein PULSE-Entscheidungsobjekt. Es wird in .282 K12b geändert.

### 2.5 Dungeons [B]

- **Wurzeln.** `trueDungeonOf` ist die erste Linienstelle mit `dungeon.real`. `dungeonOf` ist jede Stelle mit Raumstruktur, auch ein Gebäude (`dungeon.js:41-49`).
- **Tor und Innenraum.** Die Wurzel selbst ist das Tor, alles darunter innen (`insideDungeon`, `pulse.js:91`).
- **Abschnitte** heißen `<wurzel>.l<n>_s<k>` (`interior`, `by: 'dungeon'`).
- **Lore-Dungeons.** `loc.mossback_warrens`, `loc.glimmerdeep_grotto` und `loc.old_crown_catacombs` hängen am **Reich**, nicht an der Stadt; `settlementOf` ist dort `null`.
- **Erzählte Dungeons** entstehen über das `dungeon`-Delta mit der vorhandenen Orts-ID.
- **Slots.** Jede Ebene hat Slots mit `role` `minion | guard | boss` (`living.js:52`). Ein erzeugter Dungeon erhält auf der letzten Ebene einen Boss (`:132`). Ein noch nicht getroffener Slot ist verborgen und darf nicht gelesen werden (Lesegrenze `tests/ui/e5_background.test.js:103-118`).

### 2.6 Kampf und Boss [B]

- **Laufender Kampf.**
  - `s.encounter` (nicht `s.combat`) und `s.mode === 'combat'` (`state.js`, Fälle `encounter.started/updated/ended`).
  - `s.pending_combat` bedeutet „ein Angriff steht unmittelbar bevor“; das HUD wertet beides als Kampf (`hub.js:68`).
  - Teilnehmer: `encounter.combatants[id] = {side, fixed:{type,…}, current:{defeated, escaped, surrendered}}` (`combat.js:191-195`).
- **Ende.** `encounter.ended` mit Zusammenfassung (`combat.js:1635-1682`), zusätzlich eine Kampferinnerung und `s.last.outcome` (`engine.js:751-756`, `:987`).
- **Kampf in einer Nachricht [G].** Beginn und Ende stehen oft in derselben Nachricht: in den archivierten Testchats zehnmal (Probe G2), darunter ein Bosskampf (`user21_276`, Nachricht 37). Nach dem Falten ist `s.encounter` dann schon wieder `null`.
- **Boss.**
  - Gegnertyp `normal | elite | boss` mit Wertfaktoren (`monsters.json:532`, `:539`; `npcgen.js:32-41`).
  - Dungeon-Slots werden über `rules.living.role_type {minion:normal, guard:elite, boss:boss}` (`rules.json:734`, `living.js:540-547`) typisiert.
  - Außerhalb von Dungeons gilt die DESIGNATION LOCK: Elite und Boss nur ausdrücklich, nie nach Größe (`monsters.json:546`).
  - **Ein belegter Boss ist also ein Kampfteilnehmer mit `fixed.type === 'boss'`.** Wächter (`guard`) sind `elite`, also kein Boss im Produktsinn.
  - Beim Belohnungsrang ist der Wächter dagegen eine eigene Stufe (`special_rewards.js:13-17`).

### 2.7 Tageszeit, Wetter, Lager, Wasser [B]

- **Tageszeit.** `dayPart` (`settlement.js:28-31`): Tag 06:00 bis vor 19:00, Abend bis vor 22:00, sonst Nacht; Quelle ist `state.clock.minute`. `formatClock` und `rules.time` verwenden andere Grenzen. Für Medien gilt ausschließlich `dayPart`, wie in E5 und PULSE.
- **Wetter.**
  - Es gibt kein Wettersystem. Ein freitextlicher Fakt `weather` des Ortes kann existieren (`knowledge.js` `truth`, HUD `hud.js:156-157`); ob V4-Kampagnen ihn je buchen, ist offen.
  - Der PULSE-Hinweis „weather“ einer Rast steht nur im Event dieses Zugs, nicht im Zustand.
- **Lager.** Es gibt keinen Lager- und keinen Feuerzustand.
  - Rast und Schlaf buchen nur Zeit (`auth.rest` gilt für diesen Zug); `pauseSafety`/`shelterOf` (`pulse.js:122-157`) bewerten Schutz.
  - Sichtbare Merkmale eines Ortes (`featuresAt`, `features.js:35`) sind strukturierte Datensätze, also auch ein erzähltes „campfire“.
- **Wasser** ist nur über die Motive `water`/`harbour` belegt (§2.4).

### 2.8 Einstellungen, HUD, Tests [B]

- **Einstellungen.**
  - `extensionSettings.avereth` (Standardwerte `index.js:42`) und das Einstellungsfeld „Avereth Engine“ (`mountSettings`, `:833-925`).
  - `localStorage` nutzt die Erweiterung bisher nur für die Anfragesteuerung (`index.js:151`).
- **HUD.**
  - Kein Seitenpanel. Die Bedienbox `#avereth-action-composer` sitzt über der ST-Eingabe (`action_composer.js:38-40`), `installHub` stellt Statusleiste, Reiter, Begründungszeile und Panes voran (`hub.js:253-258`).
  - Die Statusleiste wird bei jedem Auffrischen per `innerHTML` neu geschrieben (`hub.js:452`) und zeigt rechts Münzen, Ort und „Day N, HH:MM · Tag/Abend/Nacht“ (`hub.js:35`).
- **Gestaltung.**
  - Bronze und Gold auf warmem Dunkel, Tokens `--av-panel`, `--av-gold`, `--av-gold-hi`, `--av-line`, `--av-ink` … (`style.css:237-253`).
  - Container-Abfragen der Box bei 900, 620 und 460 px (`:474-486`).
  - Laut F11 werden Desktop und schmale Fenster ab 760 px unterstützt; Mobil ist nicht optimiert.
- **Audio.** Im Produkt gibt es keinerlei Audiocode.
- **Tests.**
  - Reine UI-Modelle werden gegen gefaltete Archivchats geprüft (`tests/ui/e5_background.test.js`, `tests/ui/fixtures/scenarios.json.gz`).
  - Die Lesegrenze für `src/ui/**` prüft `tests/ui/projection.test.js:170-187`.
  - Der ST-Smoke `tools/st_live/bg272_smoke.mjs` prüft das Hintergrundbild.

### 2.9 SillyTavern 1.19.1 [B]

| Thema | Befund (Quelle in ST 1.19.1) |
|---|---|
| Ordner | `data/<handle>/backgrounds/`, `data/<handle>/assets/{bgm,ambient,…}` (`src/constants.js:16-48`, `src/users.js:691-694`); ohne Konten `default-user`. Asset-Unterordner entstehen erst beim ersten `/api/assets/get` |
| Auslieferung | `/backgrounds/*` und `/assets/*` über `createRouteHandler` → `res.sendFile` (`users.js:1065-1084`, `:1213`, `:1216`); nur angemeldet; relative URL `assets/bgm/<encodeURIComponent(name)>`; **Range-Anfragen** (206) über `send` (`acceptRanges` Standard true); Audio wird nicht komprimiert. `%` im Dateinamen führt zu 500 (doppelte Dekodierung) |
| Bilderliste | `POST /api/backgrounds/all` → `{images:[{filename, isAnimated}], config}` seit 1.17 (vorher Stringliste); MIME-Filter `image/*` |
| Audioliste | `POST /api/assets/get` → `{bgm:["assets/bgm/<datei>"…], ambient:[…], …}` **ohne Formatfilter**, **nicht rekursiv** (`src/endpoints/assets.js:108-180`); bei Fehler `{}` mit Status 200 |
| Hochladen | kein Upload für bgm/ambient; nur Download aus der Content-Liste. Lokale Audiodateien müssen **kopiert** werden |
| Dynamic Audio | nicht eingebaut; separate Erweiterung `Extension-Audio` mit `#audio_bgm`/`#audio_ambient`, Einstellungen `extension_settings.audio.*` (`enabled`, `bgm_locked`, `ambient_locked` …), Abfrage im Sekundentakt; wählt Ambient nach dem Dateinamen des ST-Hintergrunds `#bg1`. Erkennbar über `getExtensionManifest('Extension-Audio')`, `disabledExtensions` und `extension_settings.audio.enabled` |
| weitere Audioquellen | Nachrichtenton (`power_user.play_message_sound`), TTS (`#tts_audio`, Ereignisse `TTS_JOB_STARTED`/`TTS_AUDIO_READY`/`TTS_JOB_COMPLETE` seit 1.17), Audioanhänge, `<audio autoplay>` in Nachrichten-HTML |
| Browser | `play()` wird ohne vorherige Nutzerinteraktion mit `NotAllowedError` abgelehnt (MDN). MP3, FLAC und WAV spielen in Chrome, Firefox und Safari; **OGG Vorbis** in Safari erst ab 18.4 |

### 2.10 Befunde mit Wirkung auf den Plan [G]

- **G1, statisch** ([Prüfung §6](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/pruefung/katalog_pruefung_ausgabe.md)). Die heutigen E5-Stämme treffen höchstens 36 von 97 IST-Bildern.
  - Nie erreichbar: alle festen Stadtbilder, `city_02`, `town_02`, `forest*`, `road_02/03`, `street_02/03`, `smith_02/03`, `inn_02/03`, `market_01`, `interior_02`, `dungeon_inside_02` und alle Bilder für Tempel, Bibliothek, Bücherladen, Friedhof, Gästezimmer, Hütte, Moor und Berg.
- **G2, Probe auf Archivchats** ([Werkzeug](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/pruefung/e5_ist_probe.mjs), [Ausgabe](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/pruefung/e5_ist_probe_ausgabe.json)). Grundlage sind neun gefaltete Chats (`scenarios` und `user20_270`) mit 79 Aufenthalten:
  - Nur 9 verschiedene Bilder wurden gewählt.
  - In Ashbridge und Alderwatch erschienen nur Straße, Markt und Gildenhalle. Das Straßenbild ist byte-gleich mit dem Marktbild.
  - Vier Aufenthalte in unmarkierten Gebäuden (u. a. „The Copper Kettle“, „Meg's Supply“) erhielten das Straßenbild.
  - Die Tageszeiten verteilten sich auf 77 Tag, 2 Abend, 0 Nacht. Die Archivchats prüfen Nachtfälle also kaum; Tests müssen die Uhr gezielt setzen, wie E5 mit `atHour`.

---

## 3. Zuordnung der bestätigten IMM-Vorgaben

Der Auftrag nennt die Nutzerentscheidungen IMM1–IMM12 mit C, C, B, B, B, B, B, B, B, B, B, B und fasst ihren Inhalt verbindlich zusammen. Die Fragetexte von IMM1–IMM9, IMM11 und IMM12 liegen im Repository nicht vor; IMM10 ist durch die Vorlage belegt („B: Einstellungen plus kompakte Audioleiste mit Lautstärke, Stummschaltung, Sperren und Titelwechsel“). Die Zuordnung erfolgt deshalb **nach dem verbindlichen Inhalt**, nicht nach Nummern. O1-B/O2-B/O3-A/O4-B und GPT-IMM-01–05 wurden anschließend ausdrücklich bestätigt (§14).

| Verbindliche Vorgabe [E] | Umsetzung |
|---|---|
| Eigene lokale Audiosteuerung innerhalb von Avereth | eigener Audiokern ohne Abhängigkeit von Dynamic Audio (§6.7), Leiste in der Avereth-Box (§8) |
| Zwei unabhängige, gleichzeitig nutzbare Kanäle | Musik und Umgebung mit getrennter Auswahl, Lautstärke, Stummschaltung und Sperre (§6, §8) |
| Automatik nach Ort, Umgebung, Spielzeit, Kampf | gemeinsames Situationsmodell aus dem bestätigten Zustand (§4) |
| Individuelle Identität fester Städte und Hauptorte | feste Familien über die exakte Orts-ID; stabile Ersatzfamilie für Hauptorte ohne eigenes Bild (§5.2, §5.3) |
| Rotierende generische Motive für Nebenorte | Pools mit Rotation bei tatsächlicher neuer Ankunft/Szene, auch am selben Nebenort (O1-B, GPT-IMM-01; §5.5) |
| Tag-, Abend- und Nachtvarianten | Tageszeitvariante innerhalb derselben Familie; Abend ohne Bild wird zu Tag (§5.6) |
| Kampf ändert die Musik, nicht Bild oder Umgebung | Kampf nur in der Musikvorrangtabelle (§6.2, §6.5) |
| Bossmusik nur bei belegtem Boss | Gegnertyp `boss` eines nicht besiegten feindlichen Teilnehmers (§6.3) |
| Mehrere Titel je Kategorie | Wechsel am Titelende innerhalb der Kategorie (§6.4) |
| Überblendung von ungefähr 2–3 s | Musik 2,5 s, Umgebung 3 s, Kampfbeginn 2 s (§6.7) |
| Kompakte Leiste mit Lautstärken, Stumm, Sperre, Titelwechsel | Leiste nach Vorlage IMM10 (§8) |
| Keine Modellaufrufe, keine Prompt-Tokens | Module nur in `src/ui/**`, kein Import durch Kontext, Planner, Extractor; Tests T8 (§11) |
| Bildsprache: digital gemalter Realismus (D&D, High Fantasy) | Eigenschaft des Bestands, hier nicht geprüft (§1.2); keine Bildgenerierung |

---

## 4. Gemeinsames Situationsmodell [V]

### 4.1 Grundsatz

Eine reine Funktion `atmosphereSituation(state, content, { chat, campaign })` im neuen Modul `src/ui/model/atmosphere.js` beschreibt die Lage des bestätigten aktiven Zustands. Bild, Musik und Umgebung lesen ausschließlich diese Beschreibung.

- **Rein lesend.** Kein Schreiben und kein verborgenes Wissen: keine ungetroffenen Slots, keine verborgenen Merkmale. Sie importiert nur Lesefunktionen und besteht die Lesegrenze von `projection.test.js`.
- **Klassifikation.** Sie nutzt die vorhandenen Einordnungen der Engine (`sceneFrame`, `townExposure`, `placeTrade`, `headNoun`, `dayPart`, `settlementOf`, `lineage`, `trueDungeonOf`, `dungeonOf`, `featuresAt`, `truth`) und vorhandene Content-Wortlisten. GPT-IMM-02 erlaubt ausschließlich die kleine kosmetische Ergänzung für Bücherladen, Friedhof und Moor aus bestätigten Ortsdaten; keine zweite mechanische Ortsklassifikation und keine Prosa-Wortliste.
- **Nichts gespeichert.** Das Ergebnis lebt nur im Speicher der Oberfläche.

### 4.2 Felder

| Feld | Werte | Quelle |
|---|---|---|
| `place` | Orts-ID | `scene.at` |
| `frame` | `dungeon` · `gate` · `inside` · `street` · `road` · `wild` | §4.3 |
| `part` | `day` · `evening` · `night` | `dayPart` |
| `town`, `size`, `story` | Siedlung, `city`/`village`, erzählt ja/nein | `settlementOf`, `settlementSize`, `by` |
| `fixed` | Orts-ID einer festen Stadt (Katalog) oder `null` | Linie |
| `stable` | Orts-ID eines bekannten Hauptorts ohne eigenes Bild | Linie |
| `fn` | `guild_hall` · `guest_room` · Gewerbe (`smith`, `inn`, `market`, `apothecary`, `arcane`, `general`) · `temple` · `library` · `bookshop` · `cottage` · `null` | §4.4 |
| `motif` | `forest` · `hill` · `water` · `harbour` · `market` · `ruin` · `graveyard` · `moor` · `null` | §4.5 |
| `dungeon` | Wurzel-ID, `fixedDungeon` ja/nein | `trueDungeonOf` |
| `combat` | `null` · `fight` · `boss`, dazu `fightKey` | §4.6 |
| `camp`, `rain` | ja/nein (O4-B bestätigt; aktueller Beleg nötig) | §6.6 |
| `sceneKey`, poolbezogener Rotationsschlüssel/-fortschritt | bestätigte Szene/Ankunft und Ableitung je wirksamem generischem Pool | §4.7, §5.5 |

### 4.3 Rahmen

Erste zutreffende Zeile gilt.

| # | Bedingung | `frame` |
|---|---|---|
| 1 | `trueDungeonOf(at)` und `at` ist die Wurzel | `gate` |
| 2 | `insideDungeon(at)` (unterhalb einer echten Dungeonwurzel) | `dungeon` |
| 3 | in einer Siedlung: `sceneFrame` ist `street` | `street` |
| 4 | in einer Siedlung sonst (`inside`, auch unmarkierte Stelle wie PULSE) | `inside` |
| 5 | außerhalb: `kind === 'interior'` oder Kopfnomen in `rules.pulse.pause.roofed_words`; ebenso ein Raum eines Gebäudes mit Raumstruktur (`dungeonOf` ohne `trueDungeonOf`) | `inside` |
| 6 | Reichsknoten oder `scene.place` beginnt mit „On the way to“ | `road` |
| 7 | sonst | `wild` |

**Bewusste Änderungen gegenüber E5:**
- **Zeile 4:** Das Gasthaus ohne Gewerbewort wird Innenraum statt Straße, wie PULSE.
- **Zeile 5:** Räume eines gewöhnlichen Gebäudes mit Raumstruktur werden Innenraum statt Dungeon.

Beide Änderungen erhalten Tests (§11, T2).

### 4.4 Funktion eines Innenraums

Bei `frame` `inside` gelten alle Zeilen. Bei `frame` `street` gilt nur Zeile 3 mit dem Gewerbe `market` (Marktbezirk, Marktplatz). Erste zutreffende Zeile gilt. Vorhandene Listen und bestätigte Ortsart/Tags haben Vorrang. GPT-IMM-02 erlaubt zusätzlich nur die eng begrenzte kosmetische Buchladen-Zuordnung (z. B. eindeutiges Kopfnomen `bookshop`/`bookstore` oder `book shop` als Bezeichnung des Orts selbst), nicht beliebige Wörter in der Erzählung.

| # | Bedingung | `fn` |
|---|---|---|
| 1 | Linie enthält eine Stelle mit Tag `guild_hall` | `guild_hall` |
| 2 | Kopfnomen `room` oder `chamber` (`building_words`, `roofed_words`), oder eine gewährte Unterkunft an diesem Ort (`s.services` `lodging`, wie `townExposure`) | `guest_room` |
| 3 | `placeTrade` ∈ `smith, inn, market, apothecary, arcane, general` (nur in Siedlungen, wie E5) | Gewerbe |
| 4 | Kopfnomen `temple`, `chapel`, `shrine` (`building_words`) | `temple` |
| 5 | Kopfnomen `library` (`building_words`) | `library` |
| 6 | Kopfnomen `cottage`, `cabin`, `hut`, `homestead`, `farmstead`, `croft` (`building_words`, `roofed_words`) | `cottage` |
| 7 | sonst | `null` (allgemeiner Innenraum) |

**Kosmetische Ergänzung (GPT-IMM-02):** Ein eindeutig als Bücherladen belegter Innenraum bzw. Laden kann den vorhandenen Pool `bookshop` verwenden; enge Namenszuordnung vor einem allgemeinen Gewerbefallback, sofern keine spezifischere bestätigte Funktion widerspricht. `leather`, `stables` und `monster_parts` bleiben ohne eigenes Bild im allgemeinen Innenraum. Keine mechanische Änderung von `placeTrade`, PULSE oder Ortsart.

### 4.5 Geländemotiv

Die Funktion liest dieselbe Tabelle wie `placeMotif` (`rules.pulse.place_motifs`) über `headNoun` der Linie ohne Reich. Sie ruft `placeMotif` selbst nicht auf, weil es ein PULSE-Entscheidungsobjekt braucht und in .282 K12b geändert wird.

Treffer: `forest`, `hill`, `water`, `harbour`, `market`, `ruin`. Das Motiv `village` ist größenbasiert und ergibt sich bereits aus `size`. GPT-IMM-02 ergänzt `graveyard` und `moor` nur für bestätigte passende Außenorte: eindeutiger Friedhof (z. B. `graveyard`/`cemetery`) bzw. Moor (`moor`/`moorland`), nicht aus einem zufälligen Bestandteil eines fremden Ortsnamens oder der Erzählung. Bei mehrdeutigem Namen, fehlender Ortsgrundlage oder widersprechender spezifischer Funktion gilt der bestehende Fallback. Diese Zuordnung ist rein kosmetisch; insbesondere verändert ein Moorbild keine Wasser-/Wetter- oder Kampfregeln. Nach .282 ist zu prüfen, ob ein statischer Leser exportiert wurde; dann wird dieser verwendet (M0).

### 4.6 Kampfsituation

| Lage | `combat` |
|---|---|
| `s.encounter` läuft und ein feindlicher Teilnehmer ist nicht besiegt, nicht geflohen, nicht ergeben und hat `fixed.type === 'boss'` | `boss` |
| `s.encounter` läuft sonst, oder `s.pending_combat` ist nicht leer | `fight` (`boss`, wenn der Angreifer eine sichtbare Kreatur mit `type: 'boss'` ist) |
| **Kampf dieses Zugs:** Kein Kampf läuft mehr, aber der letzte abgeschlossene Zug (Spielernachricht und ihre angewendete Antwort, `messageEvents`) enthält `encounter.started` oder `encounter.ended` | `fight` bzw. `boss` nach den Teilnehmern aus `encounter.started` |
| sonst | `null` |

**Haltedauer.** Die Zeile „Kampf dieses Zugs“ hält die Kampfmusik für die Erzählung des Kampfes. Sie endet mit dem nächsten bestätigten Zug ohne Kampfereignis.

**Was nicht gelesen wird:** ungetroffene Slots und verborgene Bossangaben.

**`fightKey`** ist die Encounter-ID (`enc.t<turn>`). Daran hängt die stabile Titelwahl je Kampf.

### 4.7 Szenenschlüssel und poolbezogene Fortschaltung (ohne neuen Zustand)

O1-B und GPT-IMM-01 ersetzen die ursprüngliche globale Ordinalrotation. Der Zustand führt weiterhin keinen neuen Szenenzähler. Nutze die bestehenden bestätigten Events der aktiven, gültigen Nachrichten und die vorhandene Projektionsgrenze; M0 prüft nach .282 insbesondere die gebuchten Reise-/Halteschritte.

- Eine neue Auswahlgelegenheit ist eine bestätigte neue Ankunft oder tatsächlich gebuchte neue Reiseteilszene. Ein Wechsel von `scene.at` oder der maßgeblichen Ortsangabe ist ein möglicher Beleg, aber nicht der einzige: zwei unterschiedliche gebuchte Reiseetappen auf demselben Reichsknoten mit gleicher Anzeige müssen unterscheidbar bleiben. Ein abgelehnter Schritt, Entwurf, ein reiner Text-/Uhrzeitwechsel oder eine Wiederholung desselben Events ist keine neue Gelegenheit.
- Identität aus der aktiven Kampagne, konkretem bestätigtem Ankunfts-/Etappenbeleg und Orts-ID ableiten; bei mehreren Ankünften im selben Turn die tatsächliche Eventreihenfolge unterscheiden, nicht nur die Turnnummer. Keine neuen Events oder künstlichen Zwischenbilder. Bei einer vollständig in einem Zug abgeschlossenen Reise genügt der letzte bestätigte Aufenthalt; die UI animiert nicht rückwirkend alle durchlaufenen Schritte.
- Der kosmetische Rotationsfortschritt ist **je wirksamem generischem Pool** aus bestätigten Szenen abzuleiten, nicht aus allen Ortswechseln gemeinsam. Dasselbe Poolmotiv darf bei dessen nächstem Auftreten nicht allein wegen einer dazwischenliegenden anderen Kategorie wiederkehren, wenn ein anderes tatsächlich verfügbares Motiv existiert (§5.5). Eine Uhrzeitänderung wechselt nur die Variante.
- Reload, Swipe A→B→A, Regenerate, Edit, Löschen und Chatwechsel folgen der aktiven gültigen Historie. Aus derselben bestätigten Historie, demselben Assetbestand und demselben Seed folgt dieselbe Auswahl; keine unspielte oder gescheiterte Buchung zählt. Eine geänderte gültige Historie darf den daraus abgeleiteten Rotationsfortschritt ändern.
- Nur kosmetische Ableitung/Memo je Projektionsrevision; keine zweite Weltwahrheit, kein dauerhaft gespeicherter RPG-Zähler, keine erneute vollständige Chatfaltung bei jeder HUD-Auffrischung. Relevante Historie bei neuem/invalidiertem Projektionsstand nachvollziehbar rekonstruieren, Laufzeit T10 messen. Feste Stadt-, Hauptort- und Dungeonfamilien und manuelle Zuordnungen verwenden weiterhin ihre eigenen stabilen Schlüssel.

---

## 5. Auswahlregeln für Hintergründe und Motivfamilien [V]

### 5.1 Kandidatenkette

Die Kette erweitert F7 und behält Reihenfolge und Vorrang. Jede Stufe liefert **eine Motivfamilie** statt eines festen Stamms; die Tageszeitvariante wird innerhalb der Familie gewählt (§5.6). Die erste Familie mit einer in ST vorhandenen Datei gewinnt.

| # | Stufe | Ergebnis |
|---|---|---|
| 1 | eigenes Bild genau dieses Orts (`backgroundMap`, unverändert) | Datei des Spielers |
| 2 | Dungeon: Tor bzw. Innenraum dieses Dungeons (exakte ID, Katalog) | feste Dungeonfamilie |
| 2a | anderer echter Dungeon innen | Pool `dungeon_inside`, **stabil je Dungeonwurzel** |
| 2b | anderer Dungeon am Tor | kein Torbild im Bestand → weiter mit Stufe 7 (draußen) |
| 3 | eigenes Bild eines Elternorts (nur außerhalb von Dungeons, unverändert) | Datei des Spielers |
| 4 | Funktion (`fn`, §4.4): Gildenhalle, Gästezimmer, Gewerbe einschließlich Markt im Freien, Tempel, Bibliothek, Bücherladen, Hütte; bestätigter Friedhof oder Moor als eigener passender Außenort (GPT-IMM-02) | Pool der Funktion bzw. des eindeutigen Ortsmotivs |
| 5 | **feste Stadt** (`fixed`): Stadt selbst oder Außenstelle ohne Funktion (Straße, Tor, Platz, Startplatz) | feste Stadtfamilie Tag/Abend/Nacht |
| 6 | **bekannter Hauptort ohne eigenes Bild** (`stable`): Ort selbst oder Außenstelle ohne Funktion | stabile Ersatzfamilie (§5.3) |
| 7 | Rahmen ohne feste Identität | `inside` → Pool `interior`; `street` (Außenstelle) → Motiv `market` → Pool `market`, sonst Pool `street`; Siedlung selbst → gemeinsamer Dorf-/Kleinstadtpool (§5.5, O2-B); `road` → Pool `road`; `wild` und Tor eines anderen Dungeons → Motiv `forest` → `forest`, `hill` → `mountain`, sonst gemischter Pool „draußen“ (`road` ∪ `forest`, entdoppelt) |
| 8 | Altlast: `avereth_default` des Spielers, falls vorhanden | Datei des Spielers |
| 9 | nichts vorhanden | Ebene aus, ST-Hintergrund bleibt (wie heute) |

**Unverändert bleiben:**
- **ST-Sperre:** `custom_background` blendet die Ebene aus.
- **ST-Handwahl:** Die Ebene tritt bis zum nächsten bestätigten Ortswechsel zurück.
- **Eigene Zuordnungen:** Schlüssel und Kampagnenbindung wie bisher.
- **Technik:** Laden vor dem Zeigen; der neueste Aufruf gewinnt.

### 5.2 Feste Städte

- **Familien.** Ashbridge, Alderwatch und Glassmere besitzen je eine Familie mit `day`, `evening` und `night` (Katalog `fixed_places`). Sie gilt für die Stadt selbst und jede Außenstelle ohne eigene Funktion: Straße, Bezirk, Tor, Startplatz `verge`.
- **Kein Ersatz durch andere Stadtbilder.** Die Bilder werden nie durch ein anderes benanntes Stadtbild ersetzt. Fehlt eine Datei der Familie, gilt die Tageszeitregel innerhalb der Familie (§5.6). Erst wenn die ganze Familie fehlt, gilt der allgemeine Pool `street` bzw. `city`, nie das Bild einer anderen festen Stadt.
- **Innenräume, Gildenhalle, Markt und andere Gewerbe** einer festen Stadt nutzen ihre Funktionspools. Diese Bilder zeigen keine andere benannte Stadt.
- **Zuordnung über die exakte Linien-ID** (`settlementOf(at) === 'loc.ashbridge'`), nie über einen Teilstring des Namens.

### 5.3 Bekannte Hauptorte ohne eigenes Bild

| Ort | Ersatz | Begründung |
|---|---|---|
| `loc.crownheart`, `loc.asterhall`, `loc.blackgate` | Pool `city`, Familie `mixedIndex(<Orts-ID>, n)` | Katalog v3: stabiler Stadtfallback |
| `loc.thornheart` | Pool `forest`, stabil | Lore: Sitz in „ancient western forests“; kein Menschenstadtbild |
| `loc.cinder_throne` | Pool `mountain`, stabil | Lore: „volcanic eastern highlands“ |

- **Stabile Familie.** Die Familie hängt nur an der Orts-ID, nicht am Kampagnen-Seed. Sie rotiert nie und ist in jeder Kampagne gleich. Bei zwei Familien im Pool `city` können zwei Hauptstädte dieselbe Familie erhalten; das ist zulässig, weil keine dieser Städte ein eigenes Bild besitzt.
- **Ehrliche Anzeige.** Die Dateiprüfung in den Einstellungen nennt diese Orte als „kein eigenes Bild, allgemeines Motiv“.
- **Seitenzusatz.** Die beiden Monsterreich-Sitze sind ein Zusatz dieses Plans zum Katalog v3 und in §7 vermerkt.

### 5.4 Dungeons

- **Feste Dungeons** (exakte ID): Torbild am Tor, Innenbild in allen Abschnitten. Es gibt keinen Tageszeitwechsel unter Tage. Die festen Dungeons besitzen auch keine Nachtbilder.
- **Andere echte Dungeons** innen: Pool `dungeon_inside` (zwei Familien), stabil je Wurzel (`mixedIndex(<Seed>|<Wurzel>)`). Wie bei festen Dungeons gibt es unter Tage keinen Tageszeitwechsel. Die vorhandenen `_night`-Bilder dieses Pools bleiben für die eigene Zuordnung verfügbar.
- **Tor eines anderen Dungeons:** Es gibt kein allgemeines Torbild im Bestand; es gilt Stufe 7 mit dem Rahmen draußen.
- **Keine Boss-Vorschau.** Kein besonderes Bild für Wächter- oder Bossabschnitte. Das wäre aus verborgenen Slotdaten abgeleitet.

### 5.5 Generische Pools und Rotation (O1-B, O2-B, GPT-IMM-01/02)

| Pool | Familien (IST) | Bindung |
|---|---|---|
| `street` | 3 | je bestätigter neuer Ankunft/Szene |
| `market` | 2 | je bestätigter neuer Ankunft/Szene |
| `interior` | 2 | je bestätigter neuer Ankunft/Szene |
| `inn`, `smith` | je 3 | je bestätigter neuer Ankunft/Szene |
| `guest_room`, `temple` | je 2 | je bestätigter neuer Ankunft/Szene |
| `guild_hall`, `apothecary`, `arcane`, `general`, `library`, `cottage`, `bookshop`, `graveyard`, `moor` | je 1 | ein vorhandenes Motiv |
| erzählte Siedlung | `village` ∪ `town` (3) | je bestätigter neuer Ankunft/Szene |
| `road` | 3 | je bestätigter Reiseetappe/Szene |
| `forest`, `mountain` | 3 bzw. 1 | je bestätigter neuer Ankunft/Szene |
| „draußen“ (`road` ∪ `forest`, entdoppelt) | 5 vermutete unterschiedliche Motive | je bestätigter neuer Ankunft/Szene |
| `city` | 2 | nur §5.3 (stabil je bekanntem Hauptort) |

**O1-B.** Auch derselbe benannte Nebenort (Taverne, Laden, Straße, Dorf usw.) kann bei erneut bestätigter Ankunft eine andere Familie erhalten. Anders als in der ursprünglichen Variante A ist seine generische Familie nicht dauerhaft an seine Orts-ID gebunden. Feste Lore-Städte, bekannte Hauptorte ohne eigenes Bild, Dungeonfamilien und manuelle Ortszuordnungen sind ausdrücklich ausgenommen.

**O2-B.** Erzählte Siedlungen nutzen beide Größenpools gemeinsam, ohne ihrer mechanischen Größe oder der Lore etwas hinzuzufügen.

**GPT-IMM-01.** Eine deterministische, aus Seed und bestätigten Gelegenheiten abgeleitete Reihenfolge je Pool verwenden. Bei einer neuen Gelegenheit aus diesem Pool weitergehen, nicht bei jedem globalen Ortswechsel; zuletzt wirksames Motiv desselben Pools berücksichtigen, auch wenn zwischenzeitlich eine andere Kategorie lief. Bei mindestens zwei tatsächlich verfügbaren verschiedenen Motiven das zuletzt verwendete desselben Pools nicht erneut auswählen. Deduplizierung nach Motivschlüssel und Verfügbarkeit, keine zusätzliche Chance durch Alias. Ein Pool mit nur einem Motiv darf selbstverständlich dasselbe zeigen. §4.7 gilt auch für aufeinanderfolgende belegte Reiseetappen mit gleicher Reichs-ID/Anzeige.

**Keine Rotation** bei Nachricht, HUD-Auffrischung, Entwurf, Eingabeplanung, abgelehnter Bewegung oder bloßer Zeitbuchung am selben Ort. Bei einem erstmals eindeutig belegten Wechsel der tatsächlichen Umgebungsfunktion darf die passende Kategorie gewählt werden; bloße neue Beschreibung oder Ankunft einer beliebigen Person ist kein neuer Rotationsanlass. Während derselben bestätigten Szene bleibt die Motivfamilie stabil, Tageszeit verändert nur die Variante (§5.6).

### 5.6 Tageszeit innerhalb derselben Familie

Die Familie wird einmal je Szene bzw. Ort bestimmt und hängt **nicht** an der Uhrzeit. Ein Tageszeitwechsel innerhalb derselben Szene wählt nur die Variante:

| Tageszeit | Reihenfolge innerhalb der Familie |
|---|---|
| Tag | `day` → `evening` → `night` |
| Abend | `evening` → `day` → `night` (Katalog v3: „fehlender Abend: Tagesmotiv derselben Familie, danach Nachtvariante“) |
| Nacht | `night` → `day` (Katalog v3: „fehlt Nacht: vorhandenes Motiv derselben Familie“) |
| unter Tage | nur `day` |

Abendbilder besitzen im IST nur die drei festen Städte. In allen Pools zeigt der Abend deshalb das Tagesbild derselben Familie [G].

### 5.7 Aliase und Motivdubletten

- **Aliase.** Historische Kompatibilitätsnamen (`…_01` der bereinigten Paare) sind im Laufzeitkatalog **keine** Poolvarianten.
  - Liegt ein Alias doch in ST, verweist er auf dieselbe Familie und wird nur gezeigt, wenn der kanonische Name fehlt.
  - `avereth_wilderness` verweist auf `forest_01`.
- **Dateiendung.** Der Stammabgleich ist ohne Endung (`png`, `jpg`, `webp`). Ein vom Spieler nach WebP konvertiertes Bild zählt als dieselbe Familie, nicht als zweite.
- **Motivschlüssel.** Die sechs gleich großen Paare (§1.2) erhalten im Laufzeitkatalog vorläufig denselben `motif`-Schlüssel; dies ist eine kosmetische Entdoppelungsannahme, kein Hashnachweis und keine Löschgrundlage:
  - Gemischte Pools werden nach Motiv entdoppelt („draußen“: `road_01` = `forest_03` zählt einmal).
  - Bei Rotation wird das zuletzt wirksame Motiv desselben Pools übersprungen, sofern eine tatsächlich verfügbare andere Familie existiert; Zwischenkategorien setzen die Regel nicht zurück (GPT-IMM-01).
  - Liefert eine spätere lokale Prüfsumme Verschiedenheit, entfällt nur der gemeinsame Schlüssel; die Auswahl bleibt sonst gleich.

### 5.8 Fehlende Dateien und Fallbacks

- **Nur Vorhandenes.** Es wird nur angefordert, was die ST-Liste enthält; das verhindert Netzfehler.
- **Reihenfolge bei fehlenden Dateien.** Fehlt die gewählte Familie, folgt die nächste Familie desselben Pools, dann die nächste Kettenstufe.
- **Ladefehler.** Ein Bild, das nicht lädt, ändert nichts (wie E5).
- **Keine Anforderung fehlender Namen.** Es gibt keine Meldung je Nachricht. Fehlende Namen werden nicht „blind“ angefordert (Katalog v3); nur die Dateiprüfung in den Einstellungen listet sie.

### 5.9 Verhalten bei Revisionen und Sitzungswechseln

| Lage | Hintergrund |
|---|---|
| Reload | gleiche Auswahl: Schlüssel und Zähler aus denselben Nachrichten |
| Swipe | Auswahl der jetzt aktiven Antwort; zurück auf die frühere Fassung ergibt wieder deren Bild |
| Regenerate | dieselbe Ankunft ergibt dasselbe Bild; eine andere Ankunft deren Bild. Während die Extraktion läuft, bleibt das bisherige Bild |
| Edit | wie Swipe: nach dem erneuten Abspielen der aktive Stand; eine nicht neu gespielte Spielereingabe zählt nicht (`avereth_unplayed`) |
| Löschen | Stand ohne die gelöschten Nachrichten |
| neue Kampagne | neuer Seed: neue Motive für Nebenorte und Szenen; feste Städte, Dungeons und Hauptorte unverändert |
| Chatwechsel | Auswahl des anderen Chats; Rücktritt nach Handwahl und Ruhefenster wie heute (`background_layer.js:51`) |
| ST-Sperre im Chat | Ebene aus, keine Auswahl |
| Handwahl in ST | Ebene tritt bis zum nächsten bestätigten Ortswechsel zurück |
| eigene Zuordnung | gewinnt immer (Stufe 1 bzw. 3) |
| Faltfehler (`failures`) | bisheriges Bild bleibt; keine Auswahl aus einem gebrochenen Stand |

### 5.10 Beispiele (Soll)

| Lage | Bild |
|---|---|
| Startplatz vor Ashbridge, 09:00 | `avereth_ashbridge.png` |
| Ashbridge, Marktbezirk, 20:30 | Pool `market`, Familie der bestätigten Ankunft, Tagesbild (kein Abendbild) |
| Ashbridge, Straße, 23:00 | `avereth_ashbridge_night.png` |
| „The Copper Kettle“ in Ashbridge | Pool `interior`, je bestätigter Ankunft rotierend, auch beim Wiederbesuch (heute: Straße) |
| Schankraum mit Wirt (Tätigkeit `innkeeper`) | Pool `inn` |
| „Room 3“ im Gasthaus | Pool `guest_room` |
| Gildenhalle Alderwatch, Nacht | `avereth_guild_hall_night.png` |
| Crownheart, Straße | stabile Familie aus `city` |
| unterwegs, drei Etappen | drei verschiedene Familien aus `road` |
| „Elder Grove“ (Wildnis) | Pool `forest`, je Szene |
| „Mossback Warrens“ (Tor) / Abschnitt `l2_s3` | `…_gate.png` / `…_inside.png` |
| erzählter Dungeon, innen, Nacht | `dungeon_inside`, stabil je Wurzel, Tagesbild |
| Kampf auf der Straße | Bild unverändert |

---

## 6. Auswahlregeln für Musik und Umgebungsgeräusche [V]

### 6.1 Kategorien und Bestand (Katalog v3, IST)

**Musik:**

| Schlüssel | Anzeige | Titel | Format, Größe |
|---|---|---|---|
| `settlement` | Stadt | Bard's Tale; Town Theme RPG | wav 9,7 MiB; mp3 1,3 MiB |
| `village` | Dorf | Harvest Season | wav 36,0 MiB |
| `market` | Markt | Market Day | wav 21,8 MiB |
| `inn` | Taverne | Minstrel Dance; Old Tower Inn | wav 18,9 MiB; wav 8,4 MiB |
| `guild` | Gilde | King's Feast | wav 13,6 MiB |
| `road` | Reise | Exploration | wav 59,2 MiB |
| `road_evening` | Reise am Abend | Sunset Plains | wav 60,4 MiB |
| `wilderness` | Wildnis | Forest Theme | mp3 3,6 MiB |
| `night` | Nacht | Rising Moon | mp3 5,1 MiB |
| `dungeon` | Dungeon | Great Labyrinth | flac 12,8 MiB |
| `combat` | Kampf | Battle Theme A; Medieval Battle | mp3 3,1 MiB; mp3 3,0 MiB |
| `boss` | Bosskampf | Determined Pursuit | wav 18,2 MiB |

**Umgebung:**

| Schlüssel | Anzeige | Titel | Format, Größe |
|---|---|---|---|
| `settlement` | Siedlung | Medieval Village | wav 14,8 MiB |
| `interior` | Innenraum | Indoor Murmur | wav 3,7 MiB |
| `smith` | Schmiede | Blacksmith | wav 10,0 MiB |
| `forest` | Wald | Bavarian Forest | wav 127,5 MiB |
| `outdoor_night` | Nacht draußen | Crickets | wav 10,5 MiB |
| `dungeon` | Dungeon | Dungeon Ambient; Dark Cavern | ogg 1,6 MiB; ogg 1,6 MiB |
| `river` | Fluss | River & Wind | wav 34,2 MiB |
| `water` | Wasser | Water | wav 7,1 MiB |
| `camp` | Lagerfeuer | Fire Crackles | mp3 2,0 MiB |
| `rain` | Regen | Rain | wav 32,1 MiB |

Titel und Inhalte stammen aus dem Katalog und sind nicht angehört (§1.2).

### 6.2 Musik: Vorrangtabelle

Erste zutreffende Zeile gilt.

| # | Lage | Kategorie |
|---|---|---|
| 1 | Kanal vom Spieler gesperrt oder Titel von Hand gewählt | dieser Titel |
| 2 | `combat = boss` | `boss` |
| 3 | `combat = fight` | `combat` |
| 4 | `frame` `dungeon` oder `gate` | `dungeon` |
| 5 | `fn = guild_hall` | `guild` |
| 6 | `fn = inn`, oder `guest_room` in der Linie eines `inn`-Orts, tagsüber und abends | `inn` |
| 7 | Nacht, in allen übrigen Lagen (Gildenhalle und Taverne gehen nach Zeilen 5 und 6 vor) | `night` |
| 8 | `fn = market` oder Motiv `market` | `market` |
| 9 | in einer erzählten Siedlung (Größe `village`) | `village` |
| 10 | in einer Lore-Stadt (Größe `city`) | `settlement` |
| 11 | `frame = road`, abends | `road_evening` |
| 12 | `frame = road` | `road` |
| 13 | `frame = wild` | `wilderness` |

**Taverne nachts:** Zeile 6 gilt auch nachts. Ein Schankraum bleibt belebt; ein Gästezimmer nachts fällt dagegen unter Zeile 7. Die Gildenhalle (Zeile 5) behält ihre Musik.

### 6.3 Kampf, Boss und Rückkehr

- **Beginn.** Bei `combat` `fight` oder `boss` wird in 2 s auf die Kampf- bzw. Bosskategorie übergeblendet. Die Umgebung bleibt unverändert.
- **Titel je Kampf.** `combat` hat zwei Titel. Die Wahl ist stabil je Kampf (`mixedIndex(<Seed>|<fightKey>, 2)`); am Titelende folgt der andere Titel. `boss` hat einen Titel und wiederholt ihn mit Überblendung.
- **Boss nur bei Beleg.** Nur ein feindlicher, noch kämpfender Teilnehmer mit `fixed.type === 'boss'` zählt (§2.6). Wächter (`elite`) erhalten gewöhnliche Kampfmusik. Ist der Boss besiegt, geflohen oder ergeben, während der Kampf weiterläuft, wechselt die Musik bei der nächsten Auffrischung zu `combat`.
- **Rückkehr.** Vor Kampfbeginn merkt sich der Kern Titel, Position und Kategorie, nur im Speicher.
  - Nach Kampfende (Zeile „Kampf dieses Zugs“ entfällt) wird dieser Titel an der gemerkten Stelle mit 2,5 s Einblendung fortgesetzt, wenn die neue Lage dieselbe Kategorie ergibt.
  - Sonst gilt die Vorrangtabelle.
  - Die Merkstelle verfällt bei Chatwechsel und Reload.
- **Ein-Nachricht-Kampf.** Die Kampfmusik läuft während der Erzählung des Kampfes und endet mit dem nächsten Zug ohne Kampfereignis. Ein im Spielerzug gebuchter Kampf beginnt schon während der Erzählung; dafür braucht es den zusätzlichen Auffrischpunkt nach `index.js:527` (§10).

### 6.4 Kontinuität und Titelwechsel

- **Kein Neustart.** Ergibt die Lage dieselbe Kategorie wie der laufende Titel, ändert sich nichts. Wechsel zwischen zwei Straßen derselben Stadt, ein Swipe ohne Lageänderung, eine Rast oder Folgenachrichten starten nichts neu.
- **Titelende.** Am Ende folgt bei mehreren Titeln der nächste Titel derselben Kategorie, reihum, beginnend mit `mixedIndex(<Seed>|<Kategorie>, n)`. Die Überblendung beginnt 2,5 s vor dem Ende. Bei einem Titel wird derselbe Titel überblendend neu gestartet.
- **Nachbarschaft.** Beim Wechsel in eine Kategorie, die vorher schon lief, folgt deren nächster Titel. „Mehrere Titel einer Kategorie dürfen sinnvoll wechseln.“
- **Kein Wechsel mitten im Titel**, solange die Kategorie gleich bleibt.

### 6.5 Umgebung: Vorrangtabelle

Erste zutreffende Zeile gilt. **Kampf kommt in der Tabelle nicht vor.**

| # | Lage | Kategorie |
|---|---|---|
| 1 | Kanal gesperrt oder von Hand gewählt | dieser Titel |
| 2 | `frame = dungeon` | `dungeon`, Titel stabil je Wurzel |
| 3 | `frame = inside`, `fn = smith` | `smith` |
| 4 | `frame = inside`, `fn` ∈ `guest_room`, `cottage`, `temple`, `library` | **keine** (Stille, ausgeblendet) |
| 5 | `frame = inside` sonst (Taverne, Gildenhalle, Laden, Markthalle, allgemeiner Innenraum) | `interior` |
| 6 | draußen (`street`, `road`, `wild`, `gate`) und Regen belegt (O4-B) | `rain` |
| 7 | außerhalb von Siedlungen, Lagerfeuer belegt (O4-B) | `camp` |
| 8 | draußen, Motiv `harbour` | `water` |
| 9 | draußen, Motiv `water` | `river` oder `water`, stabil je Ort |
| 10 | draußen, Nacht | `outdoor_night` |
| 11 | `frame = street` (Siedlung) | `settlement` |
| 12 | `road`, `wild`, `gate` | `forest` (allgemeine Naturkulisse) |

- **Abend** wie Tag.
- **Kontinuität:** Die laufende Umgebung bleibt, solange die Kategorie gleich ist. Beim Wechsel wird in 3 s übergeblendet.
- **Zeile 12** ist eine bewusste Vereinfachung: Für offene Wege gibt es im Bestand keine eigene Kulisse ohne Wasser. Sie behauptet keinen Wald im Spiel, denn das Bild bleibt nach §5 gewählt, und erzeugt keinen Weltfakt.

### 6.6 Besondere Geräusche nur mit Beleg (O4)

| Geräusch | Automatisch nur bei | Sonst |
|---|---|---|
| Fluss, Wasser | Motiv `water`/`harbour` aus dem Ortsnamen (vorhandene Liste `place_motifs`) | manuell |
| Lagerfeuer | **O4-B:** sichtbares Merkmal am Ort (`featuresAt`, nicht verborgen, nicht `gone`) mit Kopfnomen `campfire`, `fire` oder `bonfire`; nur außerhalb von Siedlungen | manuell |
| Regen | **O4-B:** aktueller belegter Fakt `weather` des Szenenorts (`truth(state, scene.at, 'weather')`), dessen Wert eindeutig Regen bezeichnet (z. B. `rain`, `raining`, `rainy`, `drizzle`, `downpour`), nicht bloß ein Teilstring in einem negierten oder vergangenen Wetterbericht; nur draußen | manuell |

Die Medienwahl erzeugt nie einen Weltfakt, liest keine Erzählprosa und keine PULSE-Hinweise. O4-B ist bestätigt: Eine Rast draußen allein belegt kein Feuer; ein erloschenes, verschwundenes oder verborgenes Feuer ist keine aktive Geräuschquelle. Ein veralteter, negierter oder sonst nicht als aktuell belegter Wetterfakt genügt nicht. Bei fehlender eindeutiger aktueller Grundlage normale Umgebung und manuelle Wahl erhalten.

### 6.7 Wiedergabetechnik

**Bausteine.**
- Je Kanal zwei `HTMLAudioElement` (A/B), nicht im DOM, mit Wechsel per Überblendung.
- Lautstärke über Web Audio: `MediaElementAudioSourceNode` → Gain je Element → Kanalgain → Ausgang. Die Rampen laufen über `linearRampToValueAtTime`.
- Ohne `AudioContext` wird `element.volume` in 50-ms-Schritten gerampt.
- Hintergrund: Auf iOS lässt sich `volume` per Skript nicht setzen; das HUD ist dort zwar nicht optimiert, soll aber nicht schlechter werden.
- Lautstärkekurve: Anzeige 0–100 %, Gain = (Wert/100)².

**Überblendung.** Musik 2,5 s, Umgebung 3 s, Kampfbeginn 2 s. Eine neue Überblendung bricht eine laufende ab und startet vom aktuellen Pegel. **GPT-IMM-03:** Jede asynchrone Operation trägt die Gültigkeit der aktuellen Instanz, Kampagne/Chat, Auswahl und des betroffenen Kanals. Vor und nach `play()`, bei Lade-/Metadaten-/Fehler-/Ended-Callbacks, Autoplay-Fortsetzung und Fade-/Loop-Timern erneut prüfen. Chatwechsel, ungültige Revision, neue Auswahl, Sperr-/Stummänderung und Aus entwerten alte Operationen; alte Timer/Listener und nicht mehr gültige Elemente stoppen bzw. entfernen. Eine verspätete Fortsetzung darf weder einen alten Titel starten noch ein inzwischen für die aktuelle Auswahl genutztes Element abschalten. Keine doppelte laufende Instanz und kein Wiederanlaufen nach Aus; gleichbleibende gültige Kategorie weiterhin nicht neu starten.

**Schleifen.**
- Musik: kein `loop`-Attribut; Titelende nach §6.4.
- Umgebung: nahtlos per A/B-Überlappung 3 s vor dem Ende. Das kaschiert ungeprüfte Schleifenpunkte.
- Ist die Dauer unbekannt (`Infinity`/`NaN`), wird ersatzweise `loop = true` gesetzt.

**Laden.**
- Nur aktuelle Titel erhalten `preload='auto'`, der nächste Titel `preload='metadata'`.
- Große WAV-Dateien werden als Medienelement gestreamt (ST liefert Range-Anfragen). Es gibt kein `decodeAudioData` ganzer Dateien.
- Die Verfügbarkeit liest der Kern beim Start und beim Chatwechsel über `POST /api/assets/get`, dazu auf Knopfdruck „Dateien prüfen“. Angefordert werden nur gelistete Dateien.

**Formate.** Je Titel ist eine Dateiliste in Vorzugsreihenfolge hinterlegt: optionale lokale OGG-Kopie, dann Original. Die erste gelistete Datei mit `canPlayType() !== ''` wird gewählt; Safari vor 18.4 erhält damit das Original statt OGG.

**Fehler.**
- Lädt eine Datei nicht, scheitert sie oder lehnt `play()` sie ab (außer `NotAllowedError`), wird die Datei für diese Sitzung gesperrt.
- Danach folgen die nächste Datei des Titels, der nächste Titel der Kategorie und schließlich Stille mit Status „nicht verfügbar“.
- Fehler erscheinen nur in der Konsole und in der Leiste, nie als Toast je Nachricht.

**Autoplay.**
- Bei `NotAllowedError` wechselt der Kanal in den Zustand „wartet auf Klick“.
- Ein einmaliger Hörer auf `pointerdown`/`keydown` (Capture) setzt `AudioContext.resume()` und `play()` fort. Die Leiste zeigt „▶ Atmosphäre starten“.
- In der Regel genügt das Absenden des ersten Zugs.

**Nie blockierend.**
- Der Kern läuft entkoppelt nach `scheduleBackground` bzw. `renderDebug` (Entprellung 150 ms), ausschließlich asynchron in `try/catch`.
- Kein Engine-, Interceptor- oder Generierungspfad wartet auf ihn.
- Ein Ausfall des Kerns lässt Bild und Spiel unberührt.

**Abschalten.** Aus heißt: beide Kanäle 0,5 s ausblenden, Elemente leeren (`removeAttribute('src')`, `load()`), `AudioContext` schließen. Danach gehen keine Anfragen mehr hinaus.

**Einmaligkeit.** Eine einzige Instanz (`globalThis.averethAtmosphere`). Eine erneute Initialisierung übernimmt sie, statt eine zweite zu starten.

### 6.8 Verhalten bei Revisionen und Sitzungswechseln (Audio)

| Lage | Verhalten |
|---|---|
| Reload | Auswahl aus dem Stand; Wiedergabe erst nach Nutzerinteraktion; Sperren und Lautstärken bleiben (lokal gespeichert) |
| Swipe, Regenerate, Edit, Löschen | Lage des aktiven Stands; gleiche Kategorie läuft weiter, sonst Überblendung. Während eine Extraktion läuft, bleibt die bisherige Lage |
| neue Kampagne | Lage der neuen Kampagne; Rückkehrmerker verworfen |
| Chatwechsel | beide Kanäle 1 s ausblenden, neue Lage, Rückkehrmerker und Handwahl ohne Sperre verworfen; Sperren bleiben |
| Kanal gesperrt | unberührt von allen Lagen einschließlich Kampf, bis der Spieler „Automatik“ wählt |
| Erweiterung aus, kein V4-Kampagnenchat | Kanäle ausgeblendet und gestoppt |

### 6.9 Konflikte mit anderen Audioquellen

- **Dynamic Audio.** Ist `Extension-Audio` installiert, nicht deaktiviert und `extension_settings.audio.enabled === true`, pausiert Avereth beide eigenen Kanäle. Die Leiste zeigt dann „Dynamic Audio ist aktiv – Avereth-Atmosphäre pausiert“.
  - Abschalten kann der Spieler Dynamic Audio im ST-Erweiterungsmenü. Avereth verändert dessen Einstellungen nie und pausiert dessen Elemente nicht, weil dessen Sekundentakt sie wieder starten würde.
  - Die Prüfung läuft beim Start, beim Chatwechsel, vor jedem Start eines eigenen Titels **und während laufender eigener Wiedergabe** (GPT-IMM-04). Bestehende Änderungsereignisse/Integration nutzen; falls es kein geeignetes Ereignis gibt, eine schlanke lokale Prüfung nur solange nötig, ohne zusätzliche Netz-/Modellanfragen. Bei erkanntem Wechsel beide eigenen Kanäle pausieren und ausstehende Starts entwerten; nach Deaktivierung aktuelle Lage, Sperren, Stumm und Autoplay respektieren. Überwachung beim Abbau der Instanz beenden.
  - Konfliktwechsel während eines langen Titels ausdrücklich im Host prüfen. Eine absolute Nullüberlappung ist nicht allein durch statischen Entwurf oder Polling nachgewiesen; keine solche Behauptung ohne tatsächliche Wiedergabeprobe.
- **Weitere Quellen.** Nachrichtenton, Audioanhänge und TTS bleiben unangetastet; ihre Wiedergabe ist kurz bzw. vom Spieler ausgelöst. Leiseres Abspielen der Musik während einer TTS-Ausgabe über die ST-Ereignisse ist eine spätere Option (nicht Teil von M1–M6).
- **Hintergrund.** Dynamic Audio liest den ST-Hintergrund `#bg1`, nicht die Avereth-Ebene; dort entsteht keine Wechselwirkung.

---

## 7. Datenformat und Assetkatalog

### 7.1 Drei Ebenen

| Ebene | Ort | Inhalt |
|---|---|---|
| **Planungskatalog v3** (Beleg) | `recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/planungspaket/Avereth_Immersion_Assetkatalog_v3.json` | Inventar mit Bytezahlen, Bereinigungsnachweis, Pools, Aliase, Audio, Anforderungen. Unverändert, nur Beleg |
| **Laufzeitkatalog** (Produkt, M1) | `avereth-engine/src/ui/model/media_catalog.js` | eingefrorenes JS-Objekt (rund 15 KB): Familien, Pools, feste Orte und Dungeons, stabile Orte, Kategoriezuordnung, Titel. Keine Bytezahlen, keine Quellpfade. JS-Modul statt Content-JSON: kein Eintrag im Content-Manifest, keine Wirkung auf Replay-Fingerabdrücke, im Node-Test direkt importierbar |
| **Installationsmanifest** (Werkzeug, M1) | `avereth-engine/tools/media/avereth_media_manifest.json` | die 123 erwarteten Dateien mit Quellpfad, Zielordner und Bytezahl (aus dem IST); für Installation und Prüfung |

Der [Entwurf des Laufzeitkatalogs](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/entwurf/media_catalog.entwurf.json) wurde mit [`laufzeitkatalog_entwurf.py`](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE/pruefung/laufzeitkatalog_entwurf.py) aus dem Katalog v3 erzeugt. Er hat 49 Familien, 23 Pools und 26 Titel.

### 7.2 Schema des Laufzeitkatalogs (`avereth-media-1`)

```js
{
  schema: 'avereth-media-1',
  paths: { background: 'backgrounds/', music: 'assets/bgm/', ambient: 'assets/ambient/' },
  fade_ms: { music: 2500, ambient: 3000, combat_in: 2000 },
  families: {            // eine Motivfamilie: Tag/Abend/Nacht desselben Motivs; motif = gemeinsamer Schlüssel gleicher Bilder
    ashbridge: { cat: 'fixed_place', day: 'avereth_ashbridge.png', evening: 'avereth_ashbridge_evening.png', night: 'avereth_ashbridge_night.png', motif: 'ashbridge' },
    road_01:   { cat: 'road', day: 'avereth_road.png', evening: null, night: 'avereth_road_night.png', motif: 'forest_03' },
    // … 49 Familien
  },
  pools: { road: ['road_01', 'road_02', 'road_03'], /* … 23 Pools */ },
  aliases: { avereth_wilderness: 'forest_01', avereth_road_01: 'road_01', /* … historische Namen, nie Poolvarianten */ },
  fixed_places: { 'loc.ashbridge': 'ashbridge', 'loc.alderwatch': 'alderwatch', 'loc.glassmere': 'glassmere' },
  fixed_dungeons: { 'loc.mossback_warrens': { gate: 'mossback_warrens_gate', inside: 'mossback_warrens_inside' }, /* … */ },
  stable_places: { 'loc.crownheart': 'city', 'loc.asterhall': 'city', 'loc.blackgate': 'city', 'loc.thornheart': 'forest', 'loc.cinder_throne': 'mountain' },
  building_categories: { temple: ['temple', 'chapel', 'shrine'], library: ['library'], cottage: [/* … */], guest_room: ['room', 'chamber'] },  // nur Wörter vorhandener Listen
  motif_categories: { forest: 'forest', hill: 'mountain', market: 'market' },
  mixed_pools: { outdoors: ['road', 'forest'], story_settlement: ['village', 'town'] /* O2-B */ },
  tracks: { avereth_music_road_exploration: { ch: 'music', cat: 'road', title: 'Exploration',
            files: ['avereth_music_road_exploration.ogg', 'avereth_music_road_exploration.wav'] }, /* … 26 */ },
  music_pools: { road: ['avereth_music_road_exploration'], /* … 12 */ },
  ambient_pools: { dungeon: ['avereth_ambient_dungeon_ambient', 'avereth_ambient_dungeon_dark_cavern'], /* … 10 */ },
  labels: { music: { settlement: 'Stadt', inn: 'Taverne', /* … */ }, ambient: { /* … */ } },
}
```

**Zusätze gegenüber Katalog v3 [V]:**
- `motif`-Schlüssel der sechs gleich großen Paare;
- `stable_places` für die beiden Monsterreich-Sitze;
- `building_categories` und `motif_categories` (vorhandene Wörter plus eng begrenzte rein kosmetische Zuordnungen für `bookshop`, `graveyard`, `moor` gemäß GPT-IMM-02);
- `mixed_pools`;
- O4-B: `camp_feature_nouns` und `rain_weather_words` nur für aktuell belegte strukturierte Ortsdaten.

Der ursprüngliche JSON-Entwurf im Belegordner bleibt als historische Entwurfsquelle erhalten. M1 übernimmt ihn nicht blind, sondern richtet die endgültige Laufzeitfassung an O1-B/O2-B und §14 aus.

Die Bezeichner der Titel und Familien bleiben die des Katalogs v3.

### 7.3 Pflegeregeln

- **Neue Bilder.** Ein neues Bild wird als Variante einer bestehenden oder einer neuen Familie eingetragen. Ein Name allein erzeugt keine Variante; nur der Katalog tut das. Ein Spieler kann eigene Bilder ohne Katalogeintrag weiterhin über „Bild für diesen Ort“ zuordnen.
- **Neue Musik oder Geräusche** kommen in `tracks` und den Pool einer vorhandenen Kategorie; neue Kategorien nur mit Regel in §6.
- **Aliase** sind nie Poolvarianten. Eine Dublette wird nur bei SHA256-Gleichheit entfernt, wie in der Regel des Katalogs v3 und im Werkzeug `Avereth_Dublettencheck.ps1`.
- **Prüftest.** Ein Katalogtest (T1) prüft Eindeutigkeit, Vollständigkeit gegen das Manifest, Poolkonsistenz und die Freiheit der Pools von Aliasen.

---

## 8. UI-Integration und Bedienlogik

### 8.1 Platzierung (O3)

Bestätigt O3-A: eine **einzeilige, aufklappbare Leiste** direkt unter der Statusleiste in der Avereth-Box.
- **Technik.** Ein eigenes Element `#avereth-atmosphere` wird in `installHub` als Geschwister nach `#avereth-statusbar` eingefügt (`bar.after(…)`). Es liegt nicht darin, denn die Statusleiste wird per `innerHTML` neu geschrieben. Das Element bleibt beim Auffrischen bestehen und verschwindet mit der Box, wenn die Engine aus ist.
- **Sichtbarkeit.** Ist die Atmosphäre in den Einstellungen aus oder „Leiste anzeigen“ abgewählt, gibt es keine Leiste. Für diese Spieler bleibt das HUD unverändert.

### 8.2 Aufbau

**Eingeklappt** (eine Zeile, Höhe wie eine Reiterzeile):

```
♫ Old Tower Inn · Taverne   [🔈] [⏭] [🔓]  │  ≋ Indoor Murmur · Innenraum   [🔈] [🔓]   [▾]
```

**Ausgeklappt** (Vorlage IMM10, Gestaltung der Avereth-Box):

```
♫ AVERETH · ATMOSPHÄRE                                   Day 1, 20:30 · Abend
♫  Old Tower Inn                                         58 %  [🔈] [⏭] [🔓]
   Taverne · Musik
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━━
───────────────────────────────────────────────────────────────────────
≋  Indoor Murmur                                         55 %  [🔈] [⏭] [🔓]
   Innenraum · Umgebung
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━●━━━━━━━━━━━━━━━━━━━━━
                                      [↺ Automatik]   [⏻ Atmosphäre aus]   [▴]
```

- **Farben und Formen.** Tokens `--av-panel`, `--av-line`, `--av-gold` (Titelzeile, Symbole), `--av-ink`/`--av-ink-dim` (Texte), `--av-head` (Kopfzeile), `--av-radius`, `--av-focus`; Knöpfe über `button()` aus `components.js`.
- **Regler.** Die Regler sind `input[type=range]` mit goldener Spur auf dunklem Grund.
- **Uhrzeit.** Die Uhrzeitzeile verwendet denselben Text wie die Statusleiste (`statusModel`: `clock · dayPart`).

### 8.3 Bedienelemente und Logik

| Element | Wirkung |
|---|---|
| **Titel** (klickbar) | öffnet eine kompakte Liste aller verfügbaren Titel des Kanals, gruppiert nach Kategorie; Auswahl spielt den Titel und **sperrt** den Kanal |
| **⏭ Titelwechsel** | nächster Titel derselben Kategorie; gilt als Handwahl **bis zum nächsten Lagewechsel**, ohne Sperre. Bei nur einem Titel deaktiviert (Hinweis „nur ein passender Titel“) |
| **🔒/🔓 Sperre** | hält den laufenden Titel fest. Gesperrte Kanäle folgen keiner Lage, auch nicht dem Kampf |
| **🔈/🔇 Stumm** | blendet den Kanal aus und pausiert ihn; Auswahl und Automatik laufen weiter, Aufheben blendet den aktuellen Titel ein |
| **Regler** | Kanallautstärke 0–100 %, sofort hörbar, lokal gespeichert |
| **↺ Automatik** | hebt Sperre und Handwahl beider Kanäle auf und blendet zur automatischen Auswahl über (je Kanal auch über das Kontextmenü der Sperre) |
| **⏻ Atmosphäre aus** | vollständiges Abschalten wie in §6.7; Leiste zeigt dann nur „♫ Atmosphäre aus – einschalten“ |
| **▾/▴** | ein- und ausklappen, lokal gespeichert |

### 8.4 Zustandsanzeigen

Die Anzeigen stehen klein und gedämpft in der Titelzeile des Kanals.

| Zustand | Anzeige |
|---|---|
| Autoplay blockiert | „▶ Atmosphäre starten“ (Klick startet beide Kanäle) |
| Dateien fehlen | „keine Datei gefunden – Einstellungen › Dateien prüfen“ |
| Kanal ohne passendes Geräusch | „– Stille –“ |
| Dynamic Audio aktiv | „Dynamic Audio ist aktiv – Avereth-Atmosphäre pausiert“ |
| gesperrt bzw. von Hand gewählt | Schloss gold bzw. Punkt hinter dem Titel |

### 8.5 Einstellungen (Erweiterungsmenü)

Neuer Abschnitt „Atmosphäre (Musik und Umgebung)“ im vorhandenen Drawer, unter „Automatische Hintergrundbilder“:

- **Schalter:** „Musik und Umgebungsgeräusche“ und „Audioleiste anzeigen“.
- **Knopf „Mediendateien prüfen“.** Er liest `/api/backgrounds/all` und `/api/assets/get` und vergleicht mit dem Laufzeitkatalog. Er zeigt, was vorhanden ist (z. B. „Bilder 97/97, Musik 15/15, Umgebung 11/11“), was fehlt und welche Hauptorte kein eigenes Bild haben, und erklärt den Installationsweg.
- **Knopf „Sperren und Auswahl zurücksetzen“.**
- **Statuszeile zu Dynamic Audio** (installiert/aktiv).

### 8.6 Lokale Speicherung

- **Speicherort.** Persönliche Bedienpräferenzen werden geräteweise in `localStorage['avereth.atmosphere.v1']` gespeichert. Jeder Zugriff liegt in `try/catch`; fehlt der Speicher, gelten die Standardwerte.

  ```json
  { "on": true, "bar": true, "expanded": false,
    "music":   { "vol": 45, "muted": false, "lock": null },
    "ambient": { "vol": 35, "muted": false, "lock": null } }
  ```

- **Was nicht dort liegt.** Nichts davon gelangt in `extensionSettings`, Chat-Metadaten, Events, Zustand oder Prompt.
- **Standardwerte [V].** Musik 45 %, Umgebung 35 %, an, Leiste eingeklappt.
- **Laufzeitwerte.** Handwahl ohne Sperre und Rückkehrmerker leben nur im Speicher der Seite.

### 8.7 Schmale Fenster und Barrierefreiheit

- **Container-Abfragen** der Box (`avcomposer`):
  - unter 620 px nur Symbol, gekürzter Titel und Stumm-Knopf je Kanal;
  - unter 460 px nur ♫/≋ als Stummschalter und ▾;
  - ausgeklappt unter 460 px ein Kanal je Zeile ohne Untertitel.
- **Höhe.** Eingeklappt bleibt die Leiste einzeilig; die Eingabe der Box wird nicht verdrängt.
- **Barrierefreiheit.**
  - `role="group"` je Kanal;
  - Knöpfe mit `aria-label` und `aria-pressed`;
  - Regler mit `aria-valuetext` („45 Prozent“);
  - Fokusrahmen `--av-focus`;
  - Statusänderungen in `aria-live="polite"` nur für Fehler und Autoplay.

---

## 9. Lokale Installation und Medienverwaltung

### 9.1 Speicherorte

| Medien | Ziel (ST 1.19.1) | Abruf |
|---|---|---|
| 97 Hintergründe | `SillyTavern/data/<user>/backgrounds/` | `backgrounds/<datei>` (wie E5) |
| 15 Musikstücke | `SillyTavern/data/<user>/assets/bgm/` | `assets/bgm/<datei>` |
| 11 Umgebungsgeräusche | `SillyTavern/data/<user>/assets/ambient/` | `assets/ambient/<datei>` |

- **Außerhalb des Engine-Ordners.** Alle Ziele liegen außerhalb von `public/scripts/extensions/third-party/avereth-engine`. Der Engine-Ordner wird bei jeder Installation vollständig ersetzt, die Medien bleiben erhalten.
- **Flach.** `/api/assets/get` listet nicht rekursiv; deshalb gibt es keine Unterordner. Die Namen sind durch das Präfix `avereth_music_`/`avereth_ambient_` eindeutig und enthalten nur `[a-z0-9_.]`. Kein `%`, und auch die ST-Regel für Löschen über die API ist erfüllt.
- **`<user>`** ist ohne Konten `default-user`.

### 9.2 Installationsskript (Windows, PowerShell) [V]

**Werkzeug.** `avereth-engine/tools/media/Install-AverethMedia.ps1` mit `avereth_media_manifest.json`. Es liegt im Engine-Ordner, wird mit ihm ausgeliefert und kopiert die Medien hinaus.

```powershell
# Vorschau (Standard): prüft Quelle und Ziel, ändert nichts
.\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern"
# Installation
.\Install-AverethMedia.ps1 -Quelle "D:\Avereth_Assets" -SillyTavern "C:\SillyTavern" -Ausfuehren
# Optionen: -Benutzer default-user · -OggKopien · -NurPruefen · -Entfernen
```

**Ablauf:**

1. **Quelle prüfen.** Erwartet werden `backgrounds\`, `audio\music\` und `audio\ambience\`, wie im Paket. Jede Manifestdatei wird mit Bytezahl abgeglichen; Fehlendes und Abweichendes wird aufgelistet. Unbekannte Dateien werden genannt, aber nicht kopiert.
2. **Ziel prüfen.**
   - `data\<Benutzer>` muss existieren; `assets\bgm` und `assets\ambient` werden bei Bedarf angelegt.
   - Eine vorhandene gleiche Datei (Bytezahl und SHA256) wird übersprungen.
   - Eine vorhandene abweichende Datei wird standardmäßig **nicht überschrieben**: Meldung, Abbruch dieser Datei; ausdrücklich angeforderter Ersatz nur mit Sicherung der vorherigen Datei außerhalb des überschriebenen Ziels und dokumentiertem Nachweis.
3. **Kopieren** (nur mit `-Ausfuehren`). Das Skript kopiert und verschiebt nie, legt keine Sicherungsordner in SillyTavern an und löscht nichts.
4. **Bericht.** Das Skript zählt je Ziel vorhanden/fehlt und schreibt `Avereth_Media_Installbericht.txt` neben das Skript in den Quellordner, mit SHA256 der installierten Dateien. Der Bericht bleibt lokal und gelangt nicht ins Repository. Zusätzlich einen dauerhaften lokalen maschinenlesbaren Installationsnachweis getrennt vom ersetzten Engine-Ordner und den Medienlisten führen; eindeutigen ST-Benutzer und Zielpfad, Installationsaktion sowie tatsächlich geschriebenen SHA256 (auch erzeugte OGG) festhalten. Nur nach erfolgreicher Kopie/Prüfung aktualisieren; nie bereits vorhandene identische Dateien als selbst angelegt markieren. Zielpfade auf die vorgesehenen Benutzerordner beschränken.
5. **`-NurPruefen`:** nur Schritt 2 und Bericht, z. B. nach einem ST-Update.
6. **`-Entfernen` (GPT-IMM-05):** Vorschau und ausdrückliche Bestätigung; ausschließlich nachweislich vom Installer angelegte bzw. ausdrücklich ersetzte, noch unveränderte Zieldateien anhand des lokalen Installationsnachweises mit eindeutigem Zielpfad und SHA256 entfernen. Das gilt auch für erzeugte OGG-Kopien. Vorhandene identische, lediglich übersprungene Dateien gehören nicht dem Installer; fremde, geänderte oder nicht belegte Dateien bleiben unangetastet. Bei fehlendem Nachweis kein Rückfall auf Löschen anhand des Namens. Ein ausdrücklich erlaubter Ersatz schützt die vorige Datei und dokumentiert die Sicherung; keine stille Vernichtung oder automatische Wiederherstellung fremder Daten.

**Danach** in ST den Chat neu öffnen oder die Seite neu laden; „Mediendateien prüfen“ zeigt den Stand.

### 9.3 Formate und optionale Konvertierung

- **Ohne Konvertierung lauffähig.** Die Originale (WAV, FLAC, MP3, OGG) werden **unverändert** installiert und spielen in Chrome, Edge und Firefox (§2.9).
- **`-OggKopien` (optional).** Voraussetzung ist `ffmpeg` im Pfad; das Skript prüft das vorher und bricht sonst nur diese Option ab.
  - Für die sechs Dateien über 30 MiB (Exploration, Sunset Plains, Harvest Season, Bavarian Forest, Rain, River & Wind) erzeugt das Skript eine OGG-Vorbis-Kopie (`-c:a libvorbis -q:a 6`) **im Zielordner** neben dem Original, mit dem Namen aus `suggested_ogg` des Katalogs. Dieselben Konflikt-, Hash- und Nachweisregeln gelten auch für diese Kopien (GPT-IMM-05).
  - Die Quelldateien bleiben unberührt.
  - Der Player bevorzugt die Kopie und fällt auf das Original zurück, auch in Safari vor 18.4.
  - Wer Platz sparen will, kann das Original im Zielordner später selbst entfernen; die Quelle behält es.
- **Ungeprüft.** Klangqualität, Lautheit und Schleifenpunkte der Kopien sind nicht geprüft; es gibt keine automatische Lautheitsangleichung.
- **Bilder** werden nicht konvertiert. Der Stammabgleich ohne Endung erlaubt aber später eigene WebP-Kopien (§5.7).

### 9.4 Manuelle Alternative

Ohne Skript die drei Ordner per Explorer kopieren: `backgrounds\*` nach `data\<user>\backgrounds\`, `audio\music\*` nach `data\<user>\assets\bgm\`, `audio\ambience\*` nach `data\<user>\assets\ambient\`. Danach „Mediendateien prüfen“.

### 9.5 Repository-Grenze

- **Im Repository:**
  - Laufzeitkatalog;
  - Manifest (123 Namen und Bytezahlen, wenige KB);
  - Skript;
  - Dokumentation und Planungsbelege dieses Ordners (rund 200 KB, darunter das Referenzbild mit 72 KB).
- **Nicht im Repository:** keine Medien, kein Medien-ZIP, keine Sicherungsordner, kein lokaler Installationsbericht.

---

## 10. Betroffene Module und Implementierungsetappen

### 10.1 Module

| Modul | Art | Inhalt |
|---|---|---|
| `src/ui/model/media_catalog.js` | **neu** | Laufzeitkatalog (§7.2) |
| `src/ui/model/atmosphere.js` | **neu** | `atmosphereSituation`, Szenenschlüssel/Zähler (§4) |
| `src/ui/model/background.js` | geändert | Familien statt fester Stämme, Kette §5.1; `placeKey`, `manualFor`, `fixedPlace` unverändert |
| `src/ui/model/audio_select.js` | **neu** | Vorrangtabellen Musik/Umgebung, Titelwahl (§6.2–§6.6) |
| `src/ui/view/background_layer.js` | klein geändert | nimmt die Situation entgegen; Stammabgleich ohne Endung; sonst unverändert |
| `src/ui/view/audio_engine.js` | **neu** | zwei Kanäle, A/B, Gain, Überblendung, Schleifen, Fehler, Autoplay, Abschalten (§6.7) |
| `src/ui/view/atmosphere_bar.js` | **neu** | Leiste, Liste, Bedienlogik (§8); reines `barHtml(model)` für Tests |
| `src/ui/view/hub.js` | klein geändert | Einhängepunkt nach `#avereth-statusbar` |
| `index.js` | geändert | `scheduleAtmosphere` neben `scheduleBackground` (gleiche Ereignisse, zusätzlich nach `:527`), Einstellungsabschnitt, Dynamic-Audio-Erkennung, Diagnose `globalThis.averethAtmosphere.state()` |
| `style.css` | ergänzt | `.av-atmo*`-Regeln mit vorhandenen Tokens und Container-Abfragen |
| `tools/media/Install-AverethMedia.ps1`, `tools/media/avereth_media_manifest.json` | **neu** | §9 |
| `tools/st_live/atmosphere_smoke.mjs` | **neu** | Host-Smoke mit erzeugten Kleinstdateien |
| `tests/ui/e11_atmosphere_*.test.js` | **neu** | §11 |
| `docs/` Patchnote, `README.md` | ergänzt | Installation, Bedienung, Grenzen |

**Nur gelesen:** `settlement.js` (`dayPart`, `settlementSize`, `placeTrade`, `townExposure`, `headNoun`), `pulse.js` (`sceneFrame`, `insideDungeon`), `domain.js` (`lineage`, `settlementOf`), `dungeon.js` (`trueDungeonOf`, `dungeonOf`), `features.js` (`featuresAt`), `knowledge.js` (`truth`), `host.js` (`messageEvents`), `rng.js` (`mixedIndex`), Content-Wortlisten.

**Nicht berührt:** Engine, Planner, Narrator, Extractor, Kontext, Zustand, Events, Content-Pack, Schemas, Verträge, Lorebook, Presets.

### 10.2 Etappen

| Etappe | Inhalt | Ergebnis | Größe |
|---|---|---|---|
| **M0** | Abgleich mit dem finalen .282: Signaturen und Semantik der gelesenen Funktionen, Ereignisliste, Hub-Einhängepunkt, statischer Motivleser aus K12b; dieser Plan wird ggf. per Nachtrag präzisiert | Abgleichsnotiz | XS |
| **M1** | Laufzeitkatalog, Manifest, Installationsskript einschließlich Installationsnachweis GPT-IMM-05; Katalog- und Installationsprüfung T1/T11 | Medien installierbar und prüfbar; Spiel unverändert | S |
| **M2** | `atmosphere.js` und neue Hintergrundkette; O1-B/O2-B/GPT-IMM-01/02, T2–T4, T8; E5-Tests nach §4.3 und §5.1 angepasst (bewusste Änderungen begründet) | volle Bildauswahl | M |
| **M3** | `audio_select.js`; T5, T6 | Audiolage prüfbar, noch ohne Ton | S |
| **M4** | `audio_engine.js`, Verdrahtung in `index.js`, Dynamic-Audio-Erkennung, Einstellungsabschnitt; GPT-IMM-03/04 und T7 | Ton | M |
| **M5** | Leiste, CSS, Hub-Einhängepunkt; T9 | Bedienung | M |
| **M6** | Abschlussprüfung nach §11.0 (gezielte IMM-Prüfungen, Assetprüfung, einmal `npm run test:ui`, isolierter Modus `atmosphere`, `npm run replay:check` und `npm run replay:modern`), manuelle Abnahme (§11.3), Patchnote | Abnahmebericht | S |

**Reihenfolge und Sicherung.** Erst nach Abschluss von .282. Jede Etappe wird einzeln committet und gepusht (Arbeitsweise). M1–M3 ändern das Spielerlebnis höchstens im Bild (M2), nicht im Ton.

### 10.3 Risiken

- **Neue Bildwahl (M2) ändert erwartete E5-Stämme.**
  - Fall: Gasthaus ohne Wort wird Innenraum; Gebäuderäume werden Innenraum; feste Städte.
  - Gegenmittel: Die E5-Tests werden mit Begründung angepasst, nicht abgeschwächt. Lesegrenze und Reinheitstests bleiben.
- **Ableitung des Szenenzählers aus Nachrichten.**
  - Gefahr: Laufzeit bei langen Chats.
  - Gegenmittel: Memo je Projektionskopf und Messung T10 (Ziel < 5 ms je Auffrischung bei 5.000 Nachrichten; auch die Rekonstruktion nach Revision getrennt messen und berichten).
- **Große WAV-Dateien über langsame Verbindung** (ST im LAN, Mobilgerät).
  - Gegenmittel: Streaming, `-OggKopien`, Stillezustand statt Hänger.
- **Autoplay-Sperren und iOS:** siehe §6.7.
- **Unbekannte Medieneigenschaften** (Lautheit, Schleifen): A/B-Überlappung, Regler je Kanal; eine Messung ist nicht Teil der Abnahme.

---

## 11. Abnahmekriterien

### 11.0 Abnahmeumfang nach der Teststrategie vom 02.12.2026

Nachgetragen mit der [Repository-Konsolidierung](AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) ([Arbeitsweise, Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie)) und auf ausdrücklichen Nutzerauftrag am 02.12.2026 weiter gestrafft. Fachinhalt, Schutzfälle T1–T11, Host-Prüfungen, manuelle Prüfungen A1–A12 und die Entscheidungen ENT-385–393 bleiben unverändert. Geändert ist nur der technische Prüfumfang. IMM ist eine kosmetische Medienerweiterung ohne mechanische und promptseitige Wirkung. Deshalb genügen:

1. **gezielte Medien- und UI-Tests während der Entwicklung:** die neuen Prüfdateien T1–T11 mit Rot/Grün (`npm run test:quick -- <IMM-Dateien>`; Installationsschutz T11 gegebenenfalls gesondert nachweisen), dazu einmal `npm run test:ui` am Abschlussstand; gemeinsam abgedeckte Prüfungen nicht unnötig wiederholen;
2. **einmalige vollständige Prüfung der Assetzuordnung:** Katalog, Manifest, Fallbacks und Installationsschutz gegen die tatsächlichen Dateinamen; T1–T11 bleiben im jeweiligen fachlichen Umfang bestehen;
3. **ein gezielter isolierter Medien-/Browser-Smoke am Abschlussstand:** eigener Modus `atmosphere` (`node tools/st_live/isolated.mjs --mode atmosphere`, §11.2), nicht die Standardkampagne und nicht die historischen Modul-Smokes;
4. **Nachweis der mechanischen und promptseitigen Unverändertheit:**
   - T8 (keine Imports aus Kontext, Planner, Extractor);
   - einmal `npm run replay:check`: Batch-Korpus 0 Abweichungen gegen die aktive Referenz;
   - einmal `npm run replay:modern`: Modern-Korpus 0 Abweichungen einschließlich unveränderter Prompt-Fingerabdrücke aller Rollen. Die beiden direkten Korpusvergleiche ersetzen den zusätzlichen Lauf des gesamten Replay-Testprofils; keine neue Abnahmeliste für IMM.

**Nicht erforderlich:** eine zusätzliche vollständige `npm test`-Suite, das vollständige Profil `npm run test:replay`, `test:release`, eine historische mechanische Kampagne, eine neue Vollkampagne, die 22 historischen Modul-Smokes oder kostenpflichtige natürliche Provider-Runs allein wegen dieser Erweiterung. Zeigt der Replay-Nachweis eine Abweichung, ist das ein Befund gegen die Abgrenzung von §1.3 und kein Anlass für eine neue Abnahmeliste. Falls die Implementierung entgegen der vorgesehenen Abgrenzung mechanische Module, Fold, Persistenz oder Modellverträge ändern muss, ist der Prüfumfang nach der Änderungsart gemäß 01 zu erweitern; dies ist keine Freigabe für solche Produktänderungen. Die manuelle Prüfung mit echten Medien (§11.3) bleibt erforderlich.

### 11.1 Automatisiert (Node, ohne Browser)

| # | Test | Prüft |
|---|---|---|
| T1 | Katalog | eindeutige Dateinamen; jede Familie und jeder Titel im Manifest; 97/15/11; Pools ohne Aliase; Motivschlüssel der sechs Paare; `stable_places`/`fixed_*` nur Lore-IDs aus `lore.json` |
| T2 | Bildkette (Archivchats und gezielte Zustände) | Startplatz Ashbridge, Alderwatch, Glassmere → feste Familie; Straße/Tor einer festen Stadt → feste Familie; Gildenhalle, Markt, Gasthaus mit Wirt, „Room 3“, Tempel, eindeutig belegter Bücherladen, Friedhof, Moor → passender Funktions-/Motivpool; mehrdeutige Namen → Fallback, keine Änderung mechanischer Ortsklassifikation; „The Copper Kettle“ → `interior`; Crownheart → stabile `city`-Familie, gleich in zwei Kampagnen; Thornheart/Cinder Throne → `forest`/`mountain`; Reichshalt → `road`; Wildnis mit Wald- bzw. Hügelwort → `forest`/`mountain`; Lore-Dungeon Tor/innen; erzählter Dungeon innen → `dungeon_inside` stabil je Wurzel; Raum eines Gebäudes mit Raumstruktur → `interior`; eigene Zuordnung zuerst; fehlende Familie → nächste Familie, dann nächste Stufe; keine Datei → `null` |
| T3 | Tageszeit | Abend → Tagesbild derselben Familie (Pools), Abendbild (feste Städte); Nacht → Nachtbild; Wechsel der Uhr ohne Ortswechsel ändert nur die Variante; unter Tage keine Variante |
| T4 | Rotation und Revision | gleicher Stand → gleiche Wahl; neue Projektion (Reload) → gleich; Swipe A→B→A → A; Regenerate derselben Ankunft → gleich; anderer Seed → Wahl aus dem Seed; drei gültige Etappen im Drei-Motive-Pool → drei Familien; auch zwei bestätigte Etappen mit gleicher Orts-ID/Anzeige; A→andere Kategorie→A ohne Motivwiederholung, wenn Alternativen verfügbar; Rückkehr in denselben Nebenort rotiert, feste Hauptorte/Dungeons und manuelle Zuordnungen nicht; keine Änderung bei Entwurf, abgelehnter Bewegung, Rast, HUD-Auffrischung |
| T5 | Musiklage | jede Zeile von §6.2 einschließlich Nacht- und Abendfälle; laufender Kampf; `pending_combat`; Boss (Typ `boss`); Wächter (`elite`) → `combat`; Ein-Nachricht-Kampf (`user21_276` Nachricht 37) → `boss` für diese Antwort, danach Rückkehr; besiegter Boss im laufenden Kampf → `combat`; Sperre schlägt Kampf |
| T6 | Umgebungslage | jede Zeile von §6.5; Kampf ändert die Umgebung nicht; Wasser nur mit Motiv; Lagerfeuer und Regen nur mit aktuellem Beleg (O4-B); keine bloße Rast, kein erloschenes/verborgenes Feuer, kein negiertes/veraltetes Wetter |
| T7 | Audiokern (Attrappen für `Audio`/`AudioContext`) | gleiche Kategorie → kein Neustart; Überblendung 2–3 s; Titelende → nächster Titel; ein Titel → Neustart mit Überblendung; `NotAllowedError` → „wartet“, Start beim nächsten Klick; Ladefehler → nächste Datei bzw. nächster Titel bzw. Stille; nur gelistete Dateien; Stumm pausiert; Aus leert alles; Chatwechsel blendet aus; Dynamic Audio auch während laufendem Titel an/aus → eigene Pause bzw. gültige Wiederaufnahme; schnelle Chat-/Auswahl-/Aus-/Stumm-/Sperrwechsel mit kontrolliert verzögerter Lade- und play()-Auflösung → keine veralteten Starts oder Stopps der aktuellen Auswahl, keine alten Fade-/Loop-Timer; Rückkehr nach Kampf an der Merkstelle; keine Ausnahme nach außen |
| T8 | Reinheit und Lesegrenze | Zustand vor und nach jedem Modellaufruf byte-gleich; neue `src/ui/**`-Module bestehen `projection.test.js:170-187`; keine verborgenen Slots oder Merkmale; Kontext-, Planner- und Extractor-Ausgabe für einen Archivchat byte-gleich mit Atmosphäre an/aus; außer `/api/backgrounds/all`, `/api/assets/get` und Mediendateien keine Anfragen |
| T9 | Leiste | `barHtml` für eingeklappt, ausgeklappt, blockiert, fehlt, Stille, Dynamic Audio, gesperrt; `aria`-Attribute; CSS-Regeln für 620 und 460 px vorhanden (Muster `r277_ui.test.js`) |
| T10 | Laufzeit | Situation und poolbezogene Ableitung auf langem Archivchat: Median je Auffrischung, Rekonstruktion nach Revision separat messen und berichten; Ziel < 5 ms je Auffrischung |

| T11 | Lokaler Installationsschutz | isolierte Testordner: Vorschau ohne Kopie/Löschung, 123 Manifestdateien prüfbar, vorhandene identische Datei nicht vereinnahmen, abweichende Datei ohne ausdrücklichen Ersatz erhalten, erzeugte OGG und tatsächlich installierte Dateien im Nachweis; unveränderte eigene Datei nach Bestätigung entfernbar, geänderte/vorhandene fremde Datei oder fehlender Nachweis bleibt; falscher Benutzer/Pfad verweigert; Quellmedien unverändert. PowerShell-Ausführung nur als tatsächlich geprüft berichten, sonst ausdrücklich offen. |

**Abschlussnachweis:** gezielte IMM-Schutzfälle, einmal UI-Suite, Assetprüfung, isolierter Medien-Smoke und beide direkten Replay-Vergleiche ohne Abweichung (§11.0). Keine zusätzliche vollständige Node-Suite oder Wiederholung des Replay-Testprofils ohne sachlichen Anlass.

### 11.2 Host-Smoke (isolierte ST-Sandbox, gezielter Modus `--mode atmosphere`)

`tools/st_live/atmosphere_smoke.mjs` erzeugt Kleinstdateien (1-s-WAV, 8×8-PNG) mit Katalognamen in der Sandbox. Der Smoke prüft:
- Bildwechsel bei Ortswechsel;
- Musik- und Umgebungswahl über `globalThis.averethAtmosphere.state()`;
- Kampfwechsel und Rückkehr;
- Autoplay-Zustand vor dem ersten Klick;
- fehlende Datei;
- Dynamic-Audio-Simulation (Einstellungsobjekt) einschließlich Wechsel während eines laufenden Titels; asynchronen Start-/Abbruchschutz bei Chatwechsel/Aus;
- Chatwechsel.

Ohne verfügbaren Browser wird er als **nicht ausgeführt** berichtet, nicht als PASS. Persönliche Daten werden nie berührt.

### 11.3 Manuell (Nutzer, echte Medien, neue Kampagne)

| # | Ablauf | Erwartung |
|---|---|---|
| A1 | Installation: Vorschau, dann `-Ausfuehren`; „Mediendateien prüfen“ | 97/15/11 vorhanden; Hauptorte ohne eigenes Bild ehrlich genannt |
| A2 | Neue Kampagne in Ashbridge, 09:00; Rast bis 20:00 und bis 23:00 | Ashbridge-Tag, -Abend, -Nacht; Musik Stadt, nachts Nacht; Umgebung Siedlung, nachts Grillen |
| A3 | Gasthaus, Schankraum, Zimmer, Schmiede, Gildenhalle | Taverne mit Gemurmel; Zimmer still; Schmiede-Geräusch; Gilde-Musik |
| A4 | Reise nach Mossback mit Etappen, Wiederbesuch eines Nebenorts | wechselnde Wegbilder bei bestätigten Etappen, auch bei gleicher Reichs-ID; generische Motive beim Wiederbesuch, feste Stadt-/Dungeonfamilien unverändert; Reisemusik, abends „Sunset Plains“, nachts Nacht; Tor-/Innenbild und Dungeonklang |
| A5 | Gewöhnlicher Kampf, dann der Moss Shaman | Kampfmusik, Bossmusik nur beim Boss; Bild und Umgebung unverändert; danach Rückkehr zur vorherigen Musik |
| A6 | Swipe, Regenerate, Edit, Reload, Chatwechsel, zweite neue Kampagne | Verhalten nach §5.9 und §6.8; kein Neustart bei gleicher Lage |
| A7 | Erster Start nach Reload ohne Klick | „▶ Atmosphäre starten“, ein Klick startet |
| A8 | Regler, Stumm, ⏭, Titelliste mit Sperre, Automatik, Aus; Reload | Bedienung wie §8.3, Werte nach Reload erhalten |
| A9 | Dynamic Audio während laufender Musik aktivieren, danach deaktivieren | eigene Wiedergabe pausiert bei erkanntem Konflikt; gültige Wiederaufnahme nach Ende; keine fortgesetzte doppelte Wiedergabe oder veralteter Start, tatsächliche Übergangsgrenze berichten |
| A10 | Eine Musikdatei umbenennen | Titel übersprungen, Spiel unbeeinflusst, Hinweis nur in der Leiste |
| A11 | Fenster schmal (≤ 760 px) | Leiste einzeilig, Eingabe und Reiter unverändert bedienbar |
| A12 | Debug „letzter Engine-Block“ und Netzwerkanzeige, Atmosphäre an/aus | Block identisch; keine zusätzlichen Modellanfragen |

---

## 12. Ursprüngliche Entscheidungsvorlage (inzwischen entschieden)

Historische Varianten und damalige Empfehlungen bleiben zur Nachvollziehbarkeit erhalten. Verbindlich sind O1-B/O2-B/O3-A/O4-B und GPT-IMM-01–05 in §14. Insbesondere wurde die ursprüngliche Empfehlung O1-A nicht gewählt; die operative Rotation richtet sich nach O1-B. Keine erneute Abstimmung dieser Punkte.

### O1 – Wiederbesuch eines benannten Nebenorts (Gasthaus, Laden, Straße, Dorf)

- **A (Empfehlung): stabil je Ort.** Jeder benannte Nebenort behält in seiner Kampagne sein Motiv; verschiedene Orte erhalten verschiedene Motive. Wege und Wildnis rotieren je Szene.
- **B: neues Motiv je Ankunft.** Auch derselbe Ort kann bei jedem Besuch anders aussehen.
- **Begründung für A:** Der Auftrag erlaubt Rotation, verlangt sie aber nicht für den Wiederbesuch („dürfen“). Ein Gasthaus, das bei jedem Besuch anders aussieht, schwächt die Wiedererkennung, die feste Städte gerade stärken sollen. Draußen gibt es keine stabile Ortsidentität, dort rotiert A ohnehin.

### O2 – Bilder erzählter Siedlungen (Engine-Größe immer `village`)

- **A: nur `village`.** Ein Bild; jede erzählte Siedlung sieht gleich aus.
- **B (Empfehlung): `village` und `town` gemeinsam.** Drei Motive, ortsgebunden nach O1.
- **C: Größe aus dem Namen ableiten.** Neue Wortliste; widerspricht dem Auftrag.
- **Begründung für B:** Die Engine kennt die Größe erzählter Siedlungen nicht (`settlement.js:24`); die `town`-Bilder wären sonst nie sichtbar. Für erzählte Siedlungen verändert B weder Mechanik noch Größe, nur das Motiv. Lore-Städte bleiben davon unberührt.

### O3 – Platz der Audioleiste

- **A (Empfehlung): einzeilig und aufklappbar unter der Statusleiste** (§8.1).
- **B: eigener Reiter „Atmosphäre“** in der Reiterleiste. Kein Dauerplatz, aber jeder Eingriff braucht zwei Klicks, und der Reiter verdrängt eine offene Aktionspane.
- **C: dauerhaft zweizeilig** wie die Vorlage. Am übersichtlichsten, kostet aber dauerhaft etwa drei Zeilen über der Eingabe, auch in schmalen Fenstern.
- **Begründung für A:** A zeigt die beiden laufenden Titel immer und erlaubt Stummschaltung und Titelwechsel mit einem Klick. Ausgeklappt entspricht A der Vorlage, ohne die bestehende Bedienung zu verdrängen.

### O4 – Lagerfeuer und Regen

- **A: nur manuell.** Keine neuen Wörter; Lagerfeuer und Regen nur über Titelliste und Sperre.
- **B (Empfehlung): automatisch bei strukturiertem Beleg.**
  - Lagerfeuer: Merkmal des Orts `campfire`/`fire`/`bonfire`.
  - Regen: aktueller Ortsfakt `weather` mit `rain`/`raining`/`rainy`/`drizzle`/`downpour`.
  - Beide Listen gelten nur für diese Datensätze, nie für Erzähltext.
- **Begründung für B:** B erfüllt „nur bei hinreichendem Beleg“ mit Datensätzen, die die Engine bereits führt. Mit acht Wörtern bleibt es klein und abschließend. Ob V4-Kampagnen Wetterfakten buchen, ist offen; ohne solche Fakten wirkt B beim Regen wie A.

**Ohne Frage, mit Vorschlag [V] entschieden** (änderbar, ohne den Plan zu ändern):
- Wächter erhalten gewöhnliche Kampfmusik (Produktdefinition Boss = Typ `boss`).
- Unter Tage gibt es keine Tageszeitbilder.
- Draußen ohne Merkmal gilt der gemischte Pool Weg und Wald.
- Die Umgebung ist still in Zimmer, Hütte, Tempel und Bibliothek.
- Die Taverne behält nachts ihre Musik.
- Standardpegel: Musik 45 %, Umgebung 35 %.
- Audio ist nach der Installation an, mit Start erst nach Nutzerinteraktion.
- Die ursprüngliche Beschränkung für Bücherladen, Friedhof und Moor auf manuelle Zuordnung ist durch GPT-IMM-02 ersetzt; siehe §§4–5 und §14.

---

## 13. Nachvollziehbare Prüfgrenzen

| Thema | Grenze |
|---|---|
| **Geprüft [G]** | Listen und Katalog (Pfad, Bytezahl, Bezüge, Aliase, gleich große Paare): `katalog_pruefung.py`. Statische Erreichbarkeit des heutigen E5. E5 auf neun archivierten Chats mit IST-Namen: `e5_ist_probe.mjs`, rein lesend aus einem losgelösten Worktree (`addd9f5e`); die gelesenen Dateien sind identisch in `9d196a55` |
| **Aus Quelltext gelesen [B]** | Engine (§2) sowie SillyTavern 1.19.1 und Extension-Audio (§2.9). Das Range-Verhalten wurde mit einem kleinen Testserver nach dem ST-Routenmuster nachgestellt; eine laufende ST-Instanz wurde nicht verwendet |
| **Nicht geprüft** | Medieninhalte, Bildmotive, Laufzeiten, Lautheit, Schleifen, Codecs im Detail, Lizenzen, SHA256 der Bereinigung, tatsächliche Wiedergabe in ST und Browsern, Verhalten auf iOS/Android, Wetterfakten in V4-Kampagnen |
| **Nicht ausgeführt** | keine Produktänderung, kein Node-Suite-Lauf (keine Produktänderung), kein ST-Smoke, keine Providerrequests |
| **Abhängigkeit** | finaler .282-Stand (M0) |

---

<a name="bestaetigte-nutzerentscheidungen-imm"></a>

## 14. Bestätigte Nutzerentscheidungen und GPT-Gegenreview-Präzisierungen

**02.12.2026 · ausdrückliche Nutzerentscheidung:** „Meine Entscheidungen zum Fachplan IMM: O1-B, O2-B, O3-A, O4-B. GPT-IMM-01 bis GPT-IMM-05 übernehmen. Aktualisiere den Fachplan und das zentrale Register auf main. Erstelle den Implementierungsauftrag für die Zeit nach .282. Noch keine Produktimplementierung.“

Diese Fortschreibung konkretisiert die bereits bestätigten IMM1–IMM12 nach dem im ursprünglichen Auftrag überlieferten Inhalt. Die nicht im Repository vorliegenden ursprünglichen Fragetexte werden nicht rekonstruiert. Die ursprüngliche Empfehlung O1-A ist ausdrücklich **nicht** die gewählte Variante. Alle neun Entscheidungen sind verbindlich für den später gesondert beauftragten IMM-Umfang; sie sind keine Produkt- oder Abnahmefreigabe. Die ursprüngliche Fassung ist in [a4134364](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) nachvollziehbar erhalten.

| Kennung | Register | Verbindliche Ausgestaltung |
|---|---|---|
| O1-B | [ENT-385](../ideenregister/REGISTER.md#ent-385) | Generische Bilder rotieren auch bei tatsächlichem Wiederbesuch desselben Nebenorts. Wege/Wildnis ebenfalls je bestätigter Szene/Etappe. Feste Lore-Städte, Hauptortfallbacks, Dungeonfamilien und manuelle Zuordnungen bleiben stabil; keine Rotation je Nachricht, Uhrwechsel oder unbestätigter Bewegung. |
| O2-B | [ENT-386](../ideenregister/REGISTER.md#ent-386) | Erzählte Siedlungen verwenden den gemeinsamen Pool aus Dorf und Kleinstadt (drei Familien), gemäß O1-B. Keine Änderung der mechanischen Siedlungsgröße. |
| O3-A | [ENT-387](../ideenregister/REGISTER.md#ent-387) | Schwarz-goldene, einzeilige, aufklappbare Audioleiste als eigenständiges Element unter der Statusleiste. Zwei gleichzeitig nutzbare unabhängige Kanäle mit Reglern, Stumm, Sperre, Titelwahl/Wechsel und Automatik; vollständig abschaltbar. |
| O4-B | [ENT-388](../ideenregister/REGISTER.md#ent-388) | Lagerfeuer und Regen automatisch nur mit aktuell hinreichend belegter sichtbarer Quelle bzw. Wetterfakt. Keine neue Wetter-/Lagermechanik, keine Prosa-Suche und kein erfundenes Geräuschereignis. Ohne Beleg Fallback; manuelle Wahl bleibt. |
| GPT-IMM-01 | [ENT-389](../ideenregister/REGISTER.md#ent-389) | Tatsächliche neue Ankunft/Reiseetappe als Auswahlgelegenheit, auch bei gleicher Reichs-ID/Anzeige. Poolbezogene Fortschaltung verhindert Wiederholung desselben zuletzt verwendeten Motivs eines Pools trotz Zwischenkategorie, sofern ein anderes verfügbar ist. Revisionsstabil, keine zusätzlichen mechanischen Events oder künstlich animierten Zwischenorte. |
| GPT-IMM-02 | [ENT-390](../ideenregister/REGISTER.md#ent-390) | Bücherladen-, Friedhofs- und Moormotive automatisch erreichbar machen: kleine rein kosmetische Zuordnung aus bestätigter Ortsart, Tags, Funktion und eindeutigem Ortsnamen/Kopfnomen, keine neue allgemeine Ortsmechanik oder Prosa-Wortliste. Unsicherer Ort → Fallback/manuelle Zuordnung. |
| GPT-IMM-03 | [ENT-391](../ideenregister/REGISTER.md#ent-391) | Asynchrone Medienlade-, play-, Fade- und Loopoperationen an aktuelle Instanz, Chat/Kampagne, Auswahl und Kanalzustand binden. Veraltete Operationen bei Chat-/Szenen-/Bedienwechsel entwerten; keine verspätete Wiedergabe oder Wiederaktivierung ausgeschalteter Kanäle. |
| GPT-IMM-04 | [ENT-392](../ideenregister/REGISTER.md#ent-392) | Dynamic Audio auch während laufender eigener Wiedergabe erkennen und bei erkanntem Konflikt eigene Kanäle pausieren. Ereignisbasierte bzw. schlanke lokale Überwachung, keine Änderung fremder Einstellungen; Übergangsgrenzen tatsächlich testen. |
| GPT-IMM-05 | [ENT-393](../ideenregister/REGISTER.md#ent-393) | Dauerhafter lokaler Installationsnachweis (Zielpfad/Benutzer, Aktion, SHA256), einschließlich erzeugter OGG-Kopien. Übersprungene vorhandene Dateien nicht vereinnahmen. Konflikt standardmäßig nicht überschreiben. Deinstallation nur bestätigte, nachweislich selbst installierte, unveränderte Dateien; bei fehlendem Nachweis, abweichendem Hash oder unklarem Pfad nichts löschen. |

**Umsetzungsschwerpunkte nach Etappen:** M0 finalen .282-Stand einschließlich der tatsächlichen Reise-/Projektionspfade abgleichen; M1 Katalog und sicherer lokaler Installer (GPT-IMM-05); M2 Bildwahl O1-B/O2-B und GPT-IMM-01/02; M3 beide Audio-Auswahllogiken einschließlich O4-B; M4 Wiedergabe-/Konflikt-/Abbruchschutz GPT-IMM-03/04; M5 kompakte Leiste O3-A; M6 gezielte technische Abnahme. T11 ergänzt den Installationsschutz. Alle bisherigen Tests/Schutzfälle gelten, soweit sie nicht bewusst durch die bestätigten Varianten präzisiert wurden; ursprüngliche O1-A-Erwartungen nicht als verbindlichen Besitzstand behandeln.

**Prüf- und Freigabegrenze:** Der GPT-Gegenreview war statisch anhand der veröffentlichten Planfassung, des IST-Inventars und ausgewählter Produkt-Lesefunktionen. Keine neue Medien-, Audio-, Browser- oder Produktprüfung; keine unabhängige Bestätigung der tatsächlichen Datei-Hashes, Bild-/Klanginhalte oder Lizenzen. Der historische Entwurf des Laufzeitkatalogs und alle Belege bleiben unverändert, M1 richtet die finale Laufzeitfassung nach diesem Stand aus. Der laufende .282-Korrekturpatch hat Vorrang. Kein Produktcode, keine Engineversion, kein Designkanon und kein Entwicklungsbranch werden mit diesem Nachtrag geändert. Die spätere Implementierung erfordert einen gesonderten Nutzerauftrag; bis dahin nur Planung.
