# 09 · Fachplan: schlanke und erweiterbare Questarchitektur

**Claude, 16.12.2026.** Grundlage: Produkt .295 (A0 `experiment/211-openrouter-helper-single-runner` `c7958ede`), [GPT-Review 08](08_GPT_REVIEW_UND_ARBEITSTEILUNG.md), Forschung 01–07. Umsetzung auf `experiment/quest-architecture`, kein Produktmerge. Der Plan steht vor der Implementierung; was davon umgesetzt ist, steht im Umsetzungsbericht [10](10_UMSETZUNG_QUESTARCHITEKTUR.md); die Anleitung für neue Familien ist [11](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md).

> **Leitgedanke:** Die Engine stellt eine kleine, zuverlässige und erweiterbare Grundlage bereit. Die Kreativität der Questinhalte darf nicht durch unnötige technische Komplexität begrenzt werden.

## 1 · Befund am Produktcode (Prüfung des GPT-Reviews)

Geprüft am Code von .295, nicht an den Forschungsberichten. Die Nummern beziehen sich auf die Liste in 08.

| GPT-Punkt | Befund am Code | Folge |
|---|---|---|
| Brettgenerator abschaffen | `generateBoard` (runtime.js:870) ruft das Modell, prüft mit `parseBoard`/`parseInitialBoard` (guild.js:1697–1874) und repariert über `boardSlotRepair`, `introSubstitute` und `boardQuotaError`. Das Ergebnis geht in `bookBoard` (guild.js:2139). Dort wird der Text ein zweites Mal gelesen (`huntGround`, `clearTarget`, `cullNumbers`). | **übernommen.** Das Brett entsteht in der Engine, ohne Modell. Text wird nicht mehr gelesen. |
| Schlanker 1b-Kern fehlt | Er fehlt nicht ganz: Das Produkt hat seit .281 ein gemeinsames **Vertragsformat v2** (`terms_v 2`, contract_terms.js). Es hat Bausteine (`REACH`, `RECOVER`, `DEFEAT`, `CLEAR`), Anker (anchors.js), einen Zielauswerter (objectives.js `goalState`), Stufen und eine bei Veröffentlichung fixierte Abrechnung (`settle`). Jagd und Räumung laufen aber noch über einen zweiten, älteren Pfad (`contractReady` mit `count_rule`, Geschichte, Beweis, Ware, Lieferung). | **übernommen, anders gelöst.** Kein neuer Kern: Alle Engine-Verträge werden v2, ein Pfad für READY und Abgabe. |
| RECOVER prüfen | Die Bindung ist da und streng: Die Engine-Suche findet die Sache nur in ihrem Suchgebiet (commands.js:2032, PER-Wurf); ein glaubhafter Fund der Geschichte bindet sie überall (D4, recovery.js); eine Identität, kein Duplikat, Unmöglichkeit bei endgültigem Verlust. Pausiert ist nur das *Angebot* (rules.json `variable.families.recover.paused`, N9-04), weil der Generator die Sache erfand. | **übernommen.** RECOVER bleibt, wie es ist. Neue Angebote legt die Engine an. |
| Bühnenwesen | Wesen entstehen heute auf drei Wegen: Jagdsuche (`chosenQuarry`, quarry.js), Dungeonplätze (living.js) und Übernahme aus der Geschichte (`takeOver`). Feste IDs gibt es für Dungeonplätze und Anker. | **kein Bühnengesetz.** Das konkrete Einzelziel nutzt den Dungeonplatz (§3.4). Wilde Einzeltiere mit fester ID sind eine spätere Mechanik (§9). |
| Feste Quote | Heute fest: `boardQuotaError` verlangt *genau* n Jagden, Lieferungen und Räumungen sowie den variablen Platz. | **übernommen.** Gewichteter Pool mit drei Pflichtbedingungen aus dem Auftrag, sonst keine Quote (§4). |
| Rollierende Angebote | Heute Tagesbrett: `postBoard` nimmt alles ab, was nicht von heute ist (guild.js:2243). | **übernommen als Schalter.** Haltedauer `hold_days` je Rang, Standard 3 Tage; 1 Tag ergibt das heutige Tagesbrett (§4.4). |
| Level innerhalb echter Weltgefahr | Die Populationen der Landschaften haben feste Fenster (habitats.js). Dungeonetagen haben feste Spannen (living.js `spansFor`). | **übernommen.** Das Questlevel kommt aus der Gefahr des Ziels, nie aus dem Spielerlevel (§5). |
| Rangübergreifende Löhne | F 12–14 zahlt 350–600 Gold, E 15–17 nur 100–200 (rules.json `outdoor_boards.*.payout`, Prosa für das Modell). | **übernommen.** Lohnbänder als Zahlen, monoton über F und E (§6). |
| ENT-420 | `huntWhyNot` und `huntAllocation` (guild.js:368, :428): Familie, Region, Fenster, eigener Engine-Kampf, ein Ende für einen Vertrag. | **unverändert.** |
| Keine zweite Zustandsverwaltung | Verträge leben in `s.quests`, Anker in `s.anchors`, Dungeonzustand in `s.dungeons`, alles über Ereignis und Faltung. | **eingehalten.** Neu ist nur ein Vertragsfeld (`target`) und ein Latch-Ereignis, das es schon gibt (`quest.objective`). |

## 2 · Was bleibt, was entfällt, was neu ist

**Wiederverwendet**
- Speicher und Faltung: `quest.created`, `quest.status`, `quest.objective`, `board.refreshed`, `board.shown`, `listing.gone`, `anchor.*`, `place.created/updated`.
- Annahme `acceptContract`, Abbruch `abandonContract`, Abgabe `completeContract`, Gruppenteilung `settleQuest`/`splitPool`, Zettelsiegel `slipMarks`, `impossibleEvents`.
- Auswertung `goalState`/`evaluate`, Zählung `defeatTally`/`huntWhyNot`/`huntAllocation`, Räumung `clearDone`/`creditContracts`, Anker `establishAnchorEvents`/`bindAnchorEvents`, Fundpfade in recovery.js, `latchEvents`.
- Konfliktprüfung `activeHuntConflict`, `activeClearConflict` und `activeObjectiveConflict`.
- Ablauf in runtime.js: `boardFor`/`arrivalBoard`/`boardNeed` und `postBoard`.

**Entfällt**
- Der Brettaufruf mit Prompt, Schema, Prüfer und Reparatur sowie die Textlesung beim Buchen (Liste S1 aus 07 §6.2). Mit ihm entfallen `board.failed`, der manuelle Neuversuch, die Wiederverwendung aufgezeichneter Brettantworten und das Testprofil `legacy_required_levels`.
- Der zweite Vertragspfad in `contractReady`, also Geschichte (`quest.ready`), Beweis, Ware, Lieferung und `count_rule`. Damit fallen die Modelltexte weg, die nur ihm dienen (S0 aus 07 §6.3–6.7). Die Liste wird beim Umbau am Code nachgeprüft; was nicht sicher tot ist, bleibt und steht in 10.
- Die Prosa der Lohnrichtwerte und `board.variable`.

**Neu (klein)**
- Familienregister mit Bausteinbauern (§3), Angebotspool mit Auswahl (§4), eine Lohnfunktion (§6).
- Baustein `TARGET` für ein konkretes Einzelziel (§3.4).
- Reichweitendaten je Halle aus den Straßen der Weltkarten (§4.1), erzeugt von einem Werkzeug.
- Mindesttexte T1, T3 und T5 statt der bisherigen Vertragsabsätze (§7).

## 3 · Familien und Bausteine

### 3.1 Schnittstelle

Eine Familie ist ein kleines JavaScript-Objekt. Keine eigene Sprache, keine Schemadatei.

```js
export default {
  id: 'hunt',                 // eindeutig
  weight: 3,                  // relatives Gewicht im Pool; rules.json guild.board.weights kann es überschreiben
  ranks: ['Novice', 'Proven'],// optional: nur auf diesen Brettern
  offers(w) {                 // w = Weltsicht der Halle (§4.1) mit Bausteinbauern
    return w.populations().map((p) => w.hunt(p));
  },
};
```

`offers` gibt Kandidaten zurück. Jeder Kandidat kommt aus einem **Bausteinbauer** der Engine. Der Bauer bindet das Ziel an Welt-IDs, leitet Questlevel, Typ und Umfang ab und gibt einen Standardrahmen. Die Familie darf danach nur den **Rahmen** ändern (`title`, `client`, `why`) und das **Gewicht**. Ort, Ziel, Zahl, Level und Lohn ändert sie nicht. Mehrere Bausteine verbindet `w.combine(...)` zu einem Vertrag mit mehreren Schritten.

### 3.2 Bausteinbauer

| Bauer | Baustein | Bindung (Schlüssel) | Erfüllung (vorhanden) |
|---|---|---|---|
| `w.hunt(pop, {qty})` | DEFEAT | `population:<gebiet>#<art>` | `defeatTally` nach ENT-420, ein Ende für einen Vertrag |
| `w.clear(level)` | CLEAR | `clear:<dungeon>:<ebene>` | `clearDone` über die Gutschrift auf dem Vertrag |
| `w.head(level)` | TARGET (neu) | `target:<dungeon>:<ebene>:<platz>` | Latch, sobald er den Kopf der Ebene löst (§3.4) |
| `w.recover(site, thing)` | RECOVER (+ REACH) | Anker `anchor.q.<auftrag>.<key>` | Anker-Bindung (Suche, Fund, Übergabe), Abgabe nimmt die Sache |
| `w.reach(site)` | REACH | Anker der Stelle | Latch bei Ankunft |
| `w.combine(a, b, …, {partial})` | mehrere | alle Schlüssel | alle Schritte; optional eine Teilstufe |

### 3.3 Registrierung

- `src/v4/quests/families/*.js` enthält die Familien, `src/v4/quests/index.js` das Register `FAMILIES`.
- `familiesOf(content)` liefert die registrierten Familien, dazu die Familien in `content.quest_families`.
- Handgeschriebene Aufträge sind Familien, deren `offers` an einer bestimmten Halle oder einem bestimmten Atlasort ein festes Angebot macht.
- Regionale Familien filtern über `w.realm` und `w.landscape`.
- PULSE-Angebote sind später ein weiterer Ursprung (`origin: 'pulse'`): Sie liefern Kandidaten über dieselben Bauer. Jetzt nicht umgesetzt.

### 3.4 Neuer Baustein TARGET: konkretes Einzelziel

**Allgemeine Jagd und Einzelziel.** Eine allgemeine Jagd zählt jedes passende Tier der Familie in der Region (ENT-420). Ein Einzelziel ist genau **ein** Wesen mit fester Identität.

**Welt-ID.** Die gibt es heute nur für die Köpfe der Dungeonetagen, also Boss und Wächter mit Namen (`floors[n].slots`, Rolle `boss`/`guard`). TARGET bindet `{dungeon, floor, slot}`.

**Erfüllung.** Erfüllt ist TARGET, wenn er den Platz in einer Instanz löst, nach der Annahme, im eigenen Kampf. Gelöst heißt tot, geflohen oder ergeben (living.js `DONE`).

**Latch.** Die Engine hält die Erfüllung als `quest.objective` fest, so wie bei REACH. Eine spätere Erneuerung der Ebene nimmt sie nicht zurück.

**Fremde Kompanie.** Nimmt eine fremde Kompanie den Platz, bleibt der Vertrag aktiv und gilt für die nächste Instanz, genau wie bei der Räumung.

## 4 · Angebotspool und Auswahl

### 4.1 Weltsicht einer Halle

`worldView(s, content, hall, rank)` liest nur, was es schon gibt:

- **Reichweite.**
  - R0: das eigene Teilgebiet der Stadt (Atlas `town.detail`).
  - R1: die übrigen Teilgebiete ihrer Landschaft.
  - R2–R4: Landschaften entlang der Straßen der Weltkarte, gemessen in Halten. Die Daten liegen in `src/v4/quests/reach_data.js`. Das Werkzeug `tools/quests/reach.mjs` erzeugt sie aus `src/ui/stage/world/plates/*.json`.
  - Radius je Rang ist ein Datenwert (`guild.board.radius`): F = 2, E = 4 (Forschung Nr. 4).
- **Populationen** (`regionalProfiles`) mit Art, Körper, Fenster und Gruppengröße.
- **Dungeonebenen.** Nur Dungeons, die die Gilde kennt (`nearDungeons(…, {guild:true})`). Dazu Rang und Spanne je Ebene, Kopfplätze und der Zustand der laufenden Instanz.
- **Stellen für Bergung.** Atlasorte vom Typ `site` und Teilgebiete in Reichweite.
- **Bindungen.** Was aktive Verträge und hängende Aushänge schon binden.

### 4.2 Verfügbarkeit (`machbar`)

Ein Kandidat kommt nur in den Pool, wenn alle Bedingungen gelten:
- Der Rang passt: Das Questlevel liegt im Rangband (`rank_levels`).
- Sein Schlüssel ist von keinem aktiven Vertrag und keinem hängenden Aushang belegt.
- Bei Räumung und Einzelziel: Die Ebene ist in der laufenden Instanz nicht geräumt, und der Kopf ist nicht genommen.
- Bei Bergung: Die Sache ist nicht endgültig verloren.

Dieselbe Prüfung läuft beim Aushang und bei der Annahme. Bei der Annahme ist das die vorhandene Konfliktprüfung.

### 4.3 Auswahl

Das Brett ist eine reine Funktion von Kampagnensaat, Halle, Rang, Tag und Zustand. Swipe und Neugenerierung ergeben dasselbe Brett, eine Bearbeitung nur bei geändertem Zustand ein anderes. Ablauf:

1. **Startauftrag.** Hat er noch keinen Vertrag und ist es ein F-Brett, kommt zuerst ein überschaubarer Kampf: eine Jagd auf **ein** Tier, Fenster höchstens bis Level 4, der schwächste Körper zuerst.
2. **Räumung.** Ist eine Ebene verfügbar und hängt noch keine Räumung, kommt genau eine Räumung dazu.
3. **Auffüllen.** Gezogen wird gewichtet ohne Zurücklegen, bis das Brett etwa `board.size` Aushänge hat. Gewicht ist Familiengewicht × Kandidatengewicht. Ein Ziel hängt nie zweimal. Es gibt höchstens eine Räumung.
4. **Weiterer Kampf.** Liegt außer der Räumung kein Kampfauftrag auf dem Brett, ersetzt der schwerste verfügbare Kampfkandidat den letzten Nicht-Kampf-Aushang.

`board.size` ist eine Richtgröße. Geben die Daten weniger her, hängen weniger Aushänge. Es gibt keine Spielerstufe, keine feste Zahl je Familie und keinen Pflichtplatz.

### 4.4 Angebotswechsel

- Jeder Aushang hängt `guild.board.hold_days[rang]` Tage, Standard 3. Danach nimmt ihn `listingsGone(…, 'expired')` ab.
- Räumung und Einzelziel hängen höchstens bis zur Erneuerung ihrer Instanz.
- Beim ersten Lesen eines Tages füllt die Engine die Lücken auf.
- `hold_days: 1` ergibt genau das heutige Tagesbrett.
- Der Kanon dazu steht in T5 (§7). **Die Wahl des Standards ist eine Kanonentscheidung für die Gegenprüfung.**

## 5 · Questlevel, Typ und Umfang

| Baustein | Questlevel | Typ | Umfang (0–1) |
|---|---|---|---|
| Jagd | Fensteruntergrenze der Population, wie `clearReference` und `huntWhyNot` sie lesen | `minor` bei einem Tier, sonst `standard` | Anzahl im Verhältnis zur Gruppe (1 … volle Gruppe) |
| Räumung | `clearReference` (Untergrenze der Kopfspanne) | Referenztyp der Ebene, sonst `standard` | 1 |
| Einzelziel | Untergrenze der Spanne seiner Rolle | `dangerous` bei Boss, `standard` bei Wächter | 0,6 |
| Bergung | niedrigste Fensteruntergrenze der Populationen am Ort, mindestens 1 | `minor` | 0,3 |
| verbunden | höchstes Level der Schritte | höchster Typ | Summe, höchstens 1 |

Die Anzahl einer Jagd ist die typische Gruppengröße. Beim Startauftrag ist sie 1. Die Level streuen von selbst, weil die Populationen in Reichweite verschiedene Fenster haben. Das Spielerlevel wird nicht gelesen.

## 6 · Belohnung

Eine Funktion `contractReward(content, {level, qtype, scope})` berechnet Gold und Quest-XP. Die Engine schreibt beides beim Aushang in `settle` und `payout_gold`. Bei der Abgabe zahlt sie genau das, einmal.

- **Gold** kommt aus `guild.reward.pay_bands` in rules.json. Jedes Band ist `[bis_level, min, max]`. Der Umfang wählt zwischen min und max, gerundet auf 5.
  - F wie bisher: 1–3: 30–80, 4–7: 90–180, 8–11: 200–350, 12–14: 350–600.
  - E neu und monoton, mit demselben Höchstwert 800: 15–17: 350–450, 18–21: 400–550, 22–25: 500–650, 26–29: 600–800.
  - **Das ist eine Wirtschaftsentscheidung für die Gegenprüfung.**
- **Quest-XP** wie bisher über `questXp(level, qtype)`.
- **Teilstufe** (nur bei verbundenen Aufträgen, wenn die Familie eine angibt): die Hälfte von Gold und XP. Sie wird abgerechnet, wenn er sie wählt oder wenn das volle Ziel unmöglich geworden ist (vorhandene v2-Regel).
- **Gruppe**: Gold teilt `settleQuest`, XP teilt `splitPool` auf die Beteiligten.
- **Gildenfortschritt** zählt nur volle Ergebnisse (`settle.promotion: 'full_only'`).
- **Nichts ändert sich nach dem Aushang.** Bedingungen und Beträge stehen im Vertrag. Spätere Inhalts- oder Regeländerungen rechnen nichts neu.

## 7 · Fortschritt, READY, Abgabe und Modelltexte

**Ein Pfad.** Für jeden Gildenvertrag gilt:

```
goalState → READY  → Siegel, HUD, Erzählerzeile
          → Abgabe → contractSettlement → completeContract
```

READY ist ein gelesener Zustand, kein gespeicherter. Die Abgabe ist ein eigener Schritt an einer Halle. Den Weg der Geschichte über `quest.ready` gibt es nicht mehr.

**Fortschritt** kommt aus mechanischen Ereignissen:
- Kampfende des Engine-Kampfs (DEFEAT)
- `dungeon.cleared` (CLEAR)
- Lösung des Kopfplatzes (TARGET)
- `scene.moved` (REACH)
- Anker-Bindung und Besitz (RECOVER)

Der Erzähler beschreibt Szenen, Personen und Verlauf frei. Geschützte Ergebnisse kann er nicht durch Behauptung erzeugen. Gewöhnliche Weltfolgen bekommen keine neue Nachweispflicht.

**Modelltexte**
- **T1, Erzähler.** Er ersetzt die bisherigen Absätze zu Gildenverträgen und `CONTRACT_V2_RULES`.
  > GUILD CONTRACTS: Only the engine's lines state a count, READY, completion, failure or pay; the slip and the engine count are the proof. Ask for no trophies, signatures or inspections, add no condition, and nobody takes a notice Alaric is shown.
- **T3, Erzähler, nur im Lesezug.**
  > When the engine shows the board card, voice its notices: who posted each and why now, from the card's facts. Add, drop or change no notice, number, level, reward or condition.
- **T5, Lorebook #28, Fassung für rollierende Aushänge.**
  > A branch posts about five contracts per Guild Rank; an untaken notice comes down after a few days and new ones go up. Other adventurers never take a notice Alaric is shown. A listing shows its Quest Rank and quest level.
- **Planner und Extractor.** Was nur dem alten Vertragspfad diente, fällt weg (S0). Die Schutzregeln bleiben, nämlich `guild_listing`, `object.mark`, `engine_owned_fact` und „Verträge nur vom Brett“.

## 8 · Zuverlässigkeit: Fälle und Regeln

| Fall | Regel | Quelle |
|---|---|---|
| verpasste Erfüllung | Gezählt wird nach Familie und Region, nicht nach genauem Namen. | ENT-420, unverändert |
| falsches READY | READY nur aus `goalState`. Die Geschichte setzt es nicht. | §7 |
| doppelte Abgabe oder Zahlung | `completeContract` nur bei `active`. XP nur für eine neue Leistung (`perf`). Der Betrag ist fixiert. | vorhanden |
| falsche Zielidentität | Bindung über Welt-IDs (Population, Ebene, Platz, Anker). Kein Text wird gelesen. | §3.2 |
| Bergung | Eine Identität. Die Suche findet nur im Suchgebiet, ein Fund der Geschichte bindet überall. Die Abgabe nimmt die Sache. Endgültiger Verlust macht den Vertrag unmöglich. | vorhanden |
| Fremdräumung, Erneuerung | Kein neuer Aushang auf einer geräumten Instanz. Ein angenommener Vertrag gilt für die nächste Instanz. TARGET ebenso. | §4.2, §3.4 |
| mehrere aktive Verträge | Ein Ende zählt für einen Vertrag. Annahmesperre bei gleichem Schlüssel. | vorhanden |
| Gruppe | Anteil an Gold und XP wie bisher. | vorhanden |
| Speichern, Laden, Revision, Kampagne | Alles im Ereignislog. Das Brett ist deterministisch aus der Saat. | `campaign_current` |

## 9 · Bewusste Grenzen

- Keine wilden Einzeltiere mit fester ID; dafür bräuchte es ein Wesen-Anker-Konzept. TARGET gilt für Dungeonköpfe.
- Kein Geleit, keine Lieferung, kein Gespräch als Baustein. Die alten Lieferwege fallen weg und kommen erst mit Bedarf zurück.
- Regionale Atlas-Dungeons sind für die Gilde verborgen (`dungeonAddress` hidden). Räumungen gibt es nur in Dungeons der Gilde.
- Bretter ab Rang D haben kaum Daten (Fenster und Spannen gibt es für F und E). Dort hängen wenige oder keine Aushänge, bis Familien oder Daten dazukommen.
- PULSE als Ursprung, Abenteuermodule, Lösungswege und die 25 Module aus der Forschung sind nicht Teil dieses Schritts.
- Keine Spielstandsmigration.

## 10 · Arbeitsablauf für Codex

Kurzfassung, die volle Anleitung steht in [11](11_CODEX_ANLEITUNG_QUESTFAMILIEN.md):
1. Eine Datei in `src/v4/quests/families/` anlegen und in `index.js` eintragen.
2. In `offers(w)` Ziele aus der Weltsicht wählen und mit den Bauern binden.
3. Titel, Auftraggeber und Anlass schreiben.
4. Mit `tools/quests/board.mjs` Bretter ansehen und messen.
5. Einen Test nach dem Muster in `tests/v4/quest_families.test.js` schreiben.

**Wann der Kern wächst.** Nur wenn ein Ziel weder Population, Ebene, Kopf, Stelle noch Sache ist, oder wenn die Erfüllung nicht aus vorhandenen Ereignissen folgt. Dann bekommt der Kern einen neuen Baustein mit Auswerter, Latch und Test.

## 11 · Abnahme

Gezielte Tests nach der verbindlichen Teststrategie:
1. Neue Datei `quest_families.test.js` mit Brett, Bindung, Fortschritt, READY, Abgabe, Fremdräumung, Register und Determinismus.
2. `test:core`.
3. `test:replay` mit begründeten Abweichungen; die Modellverträge ändern sich.
4. Am Endstand einmal `test:release` und `smoke:st:isolated`, wenn der isolierte Host verfügbar ist; sonst „nicht ausgeführt“.

Gemessen werden lokale Erzeugungszeit und Zeichenzahl der Modellverträge. Über die Dauer eines natürlichen Zugs wird nichts behauptet.
