# Avereth – Fachplan D: Abenteuerfamilien und modulare Questarchitektur

**Stand 30.11.2026 · technischer Fachplan, keine Produktimplementierung und kein Implementierungsauftrag.**

**Bestätigte Grundlagen:**
- Nutzerentscheidungen N1–N14 aus Forschung D (ENT-73–ENT-86)
- Nutzerentscheidungen E-B1/E-B2/E-B3, E-K1/E-K3 und E-W3 aus Forschung E (ENT-113–ENT-115, ENT-104, ENT-106, ENT-111)
- Nutzerentscheidungen U1/U2/U4/U9/U12 aus B
- Nutzerentscheidungen C2/C4/C5/C6/C11 aus C
- .277-Zielregeln ENT-69 (organisches Ortswissen) und ENT-70 (Partyvergütung)

Die Detailentscheidungen O1–O12 und GPT-D-01–04 wurden am 30.11.2026 ausdrücklich vom Nutzer bestätigt (§17). **Gemeinsame Ankerschnittstelle D/G:** O-G1-A (ENT-174) und GPT-FG-01/02 sind bestätigt; ein gemeinsamer Ankerbestand `s.anchors` und `anchor.*` statt separater Questankerablage (siehe §3.2 und [Fachplan G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#2-gemeinsame-weltankerarchitektur)). Noch nicht implementiert; keine Implementierungsfreigabe.

**Produktbasis (fest):**
- Abgenommener Produktstand `.276` [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443).
- `.277` ist während dieser Planung technisch abgenommen worden: Produktcommit [`cd5a9536`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd5a9536), Branch-Kopf `27bd6846` mit identischem Quellcode (danach nur Hostchecks); der unabhängige GPT-Diffreview empfiehlt GO mit Beobachtungsvorbehalten ([Abnahme .277](AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)).
- Ihre Schnittstellen wurden **nur lesend** ausgewertet: K1.1 Partyvergütung, K3 Ortswissen, K1.2 Namenswissen, R2-04 Eintrittsgruppe mit Schutzbefohlenem, R2-07 bezeugte Abgaben. Organisches Ortswissen (E1-B) und Partyanteil (E2-B) stehen seit .277 verbindlich im Kanon.
- `guild.js` ist zwischen .276 und .277 unverändert. Zeilenangaben beziehen sich auf .277, wenn nicht anders vermerkt.
- `main` stand bei Planungsbeginn auf `e777f81e` und bei Veröffentlichung auf `aeac6076`.

**Quellen:**
- [Forschung D](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) mit [Belegen und Prototyp](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/README.md)
- [Entscheidungen D](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [E](AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [B](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [C](AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md)
- [Kanon](../02_DESIGN_KANON.md) · [Ideenregister](../ideenregister/REGISTER.md)

## 0. Zusammenfassung

1. **Architektur (empfohlen: Variante V2, §2):**
   - Ein neues, reines Bausteinmodul bewertet Vertragsziele über dem gefalteten Zustand.
   - Ein Ankermodul veröffentlicht und bindet stabile Identitäten.
   - `guild.js` delegiert an beide Module.
   - Hinzu kommen drei neue Engine-Events im bestehenden Eventstrom. Es gibt keine zweite Zustandsbank, keinen Questskript-Interpreter und keinen zusätzlichen Modellaufruf.
2. **Vertrag v2:**
   - Bestandteile: Anlass, Auftraggeber, Lage und Ergebnis.
   - Dazu 1–3 Ziele aus einer geschlossenen Bausteinliste.
   - Höchstens zwei alternative Vollbedingungen und höchstens eine Teilstufe.
   - Anker mit Offenlegungsstufe.
   - Abrechnungsbeträge, ganzzahlig festgelegt bei Veröffentlichung.
   - Ziele, Anker-Spezifikation, Beträge und Fristen sind ab Veröffentlichung unveränderlich (N2).
3. **Drei Wissensschichten:**
   - Weltbestand, Spielerwissen und tatsächliche Begegnung werden getrennt geführt.
   - Orte nutzen das .277-Modell `known: unknown → reported → visited`.
   - Personen, Objekte und Einzelkreaturen werden als **reservierte Identität** veröffentlicht. Sie entstehen erst durch eine zulässige Begegnung oder Entdeckung im Weltbestand (Variante A3, §2.2). Das erfüllt N2: keine vorweggenommene Begegnung, kein sichtbares Objekt.
4. **Erfüllungsnachweis:**
   - Jeder Baustein liest autoritative Engine-Fakten.
   - Vorübergehende Lagen (Ankunft, Begegnung, gemeinsame Ankunft, Fristmoment) rastet die Engine in **Eventreihenfolge** ein (`quest.objective`).
   - Prosa, `quest.ready` und Notizen sind nie Erfüllung.
5. **Abrechnung:**
   - Voll: wie heute, Lohn und Quest-XP nach vorhandener Formel.
   - Teilstufe T1 (E-B2):
     - `floor(payout × 50 / 100)` cp und `floor(questXp × 50 / 100)` XP, fixiert bei Veröffentlichung;
     - nur auf ausdrückliche Wahl an der Gilde oder bei unmöglichem Vollziel;
     - **kein Beförderungscredit** (N14).
6. **Doppelschutz:**
   - Exklusive Zielschlüssel bei Annahme.
   - N7-Ausschluss in der Zählmenge von `defeatTally`, kein Zählerabzug.
   - **Leistungsschlüssel** aus dem Belegevent: dieselbe Leistung bringt höchstens einmal Abenteuer-XP und Tat.
   - Provenienz für Gegenstände.
   - Idempotente Events.
7. **Etappe D1a (erste spielbare Etappe):**
   - Vertragsmodell v2, variabler Boardplatz mit Ersatzjagd in derselben Antwort.
   - Familien **Aufsuchen** (`REACH`) und **Bergung** (`RECOVER` mit Objektanker).
   - T1-Teilstufe, Abgabe = Bericht, Beförderungsabgrenzung.
   - Danach:
     - **D1b:** `FIND` und verborgene Orte, für Suche und Lokalisierung;
     - **D2:** `BRING`/`HANDOVER`/`DEFEAT_ONE`, Folgeaufträge, Taten;
     - **D3:** `GUARD`/`LEARN`, gewaltfreie Ziele, persönliche Vorhaben.
8. **Kosten:**
   - Kein neuer Modellaufruf. Board-Systemprompt geschätzt +500–800 Tokens (heute ca. 2.400–2.550).
   - Anker- und Zielzeilen nur bei aktiven neuen Verträgen und am relevanten Ort, ca. 30–120 Tokens.

## 1. Grundlagen und Abgrenzung

### 1.1 Schnittstellen der laufenden .277 (nur gelesen, nicht verändert)

| .277-Änderung | Bedeutung für D | Beleg (`27bd6846`) |
|---|---|---|
| **K3 organisches Ortswissen (ENT-69):** Orte existieren im Weltbestand mit `known: 'unknown'` und werden erst durch Bericht, gelesenes Board oder Ankunft bekannt. | Ortsanker brauchen keinen neuen Mechanismus. `boardPlaceEvents` macht Vertragsorte beim Lesen bekannt (`by: null, how: 'written'`) und muss auf D-Anker erweitert werden. Verborgene Lokalisierungsziele dürfen dabei **nicht** offengelegt werden. | `src/v4/known.js:68` (`boardPlaceEvents`), `:90` (`visitEvents`), `:29` (`reportPlace`); `src/v4/domain.js:649` (`seedPlaces` organisch); `src/v4/commands.js:1787` |
| **K1.1 Partyvergütung (ENT-70):** `feeAgreement` ist die eine Anteilsklassifikation. Nur eine Abrede mit eigener Bezahlung (Hälfte, Festbetrag, Rate) ist ein Sonderanspruch, sonst gewöhnlicher Anteil. | Teilabrechnung muss durch dieselbe Klassifikation laufen. `questFee` liest heute `quest.payout_cp` (Vollbetrag), und bei T1 bräuchte die Hälfte-Abrede den **tatsächlich gezahlten** Betrag (§10.2). | `src/party_rewards.js:8` (`questFee`), `:18` (`feeAgreement`), `:23` (`recordWork`), `:88` (`settleQuest`) |
| **K1.2 Namenswissen** | Nur Alarics Name gegenüber NPCs. Für `FIND` gilt analog: Identifikation braucht einen belegten Vorgang, keine bloße Anwesenheit (N13). | `src/knowledge.js` (`pcNameSource`) |
| **R2-07 bezeugte Abgaben** (`momentsWith`) | Die Abgabe als Bericht (N4) erzeugt bereits einen bezeugten Fakt `completed_contract`. Der Berichtsinhalt kommt als auftragsbezogenes Wissen hinzu (§8.5). | `src/knowledge.js` (`momentsWith`), `src/v4/guild.js:46` (`recordFact`) |

**Folge für die Planung:** D1a baut auf .277 auf, insbesondere auf K3. Ohne `known: 'unknown'` fehlte die Trennung von Weltbestand und Spielerwissen für Orte. Der Kanon kennt seit .277 R2-04 zudem einen „mitreisenden Schutzbefohlenen“ in der Eintrittsgruppe. Technisch ist das der Reisebegleiter aus `journeyReady` (`catalog.js`), den `living.js` über `useJourneyCompanion` in `entryGroup` aufnimmt. `BRING` (D2a) erweitert `journeyReady` um gebundene v2-Ankerpersonen und nutzt damit dieselbe Mitreise- und Eintrittsgruppe, statt eine eigene Regel einzuführen.

### 1.2 Bestätigte Entscheidungen und ihre technische Folge

| Entscheidung | Technische Folge in diesem Plan |
|---|---|
| N1 variabler Platz | Boardprofil `count_hunt_clear_v` mit 1 variablem Platz; Ersatzjagd in derselben Generatorantwort (§5) |
| N2 Identitäten vorab binden | Anker mit reservierter ID und Spezifikation; Bindung erst durch zulässigen Weltvorgang; kein Erscheinen, kein sichtbares Objekt, keine Questmonster (§3.2, §6) |
| N3/E-B2 Teilstufe T1 | `tiers.partial`, Beträge fix bei Veröffentlichung; Abrechnung nur durch ausdrückliche Wahl oder bei Unmöglichkeit (§3.4, §8) |
| N4 Abgabe ist Bericht | Turn-in überträgt auftragsbezogenes, tatsächlich belegtes Wissen an die anwesende Theke (§8.5) |
| N5 persönliche Vorhaben später | D3, eigener Befehl mit Spielerzitat; kein Lohn, kein XP (§14) |
| N6 gewaltfreie Ziele später | D3, nur vertragsspezifisch ausgeschriebene Endbedingung (§13.8) |
| N7 spezifisch vor allgemein | Ausschluss in `defeatTally`-Menge nach tatsächlicher Anrechenbarkeit und Eventreihenfolge; Leistungsschlüssel (§9) |
| N8 Lieferung/Eskorte als Bausteine | D2: `HANDOVER` mit autorisierter Übergabe an Empfänger-ID; `BRING` mit gemeinsamer Ankunft; Altprofile ruhen unverändert (§13.6) |
| N9/E-K1 Taten ohne Klassenwirkung | eigener Bereich `career.deeds`, `classQuality()` liest ihn nicht (§12) |
| N10 Folgeaufträge aus Gildenwissen | „örtliche Anliegen“ als ID-gebundene Generatoreingabe, höchstens 1, innerhalb des variablen Platzes (§11.2) |
| N11/E-B3 weitere Belohnungen | D2 optional: Gegenstand aus Bestand des Auftraggebers, Vertragsrang, höchstens `fine` (§8.6) |
| N12 Weltfolgen statt Strafen | `quest.impossible`, kein Geld- oder Rangabzug, erreichte Teilstufe einlösbar (§8.4) |
| N13 nach tatsächlichem Ziel unterscheiden | Familien → Bausteine: Aufsuchen = `REACH`, Lokalisierung = verborgener Ort + `REACH`, Suche = `FIND`, Aufklärung = `LEARN` (D3) (§13) |
| N14 nur Vollerfüllung zählt zur Beförderung | `promotion()` zählt nur `result !== 'partial'` (§8.7) |
| E-B1 R-A | Lohnrichtwert × plausible Familienorientierung als Generatorleitlinie, Typ nach belegter Gefahr, **kein** Zuschlag je Baustein (§5.4) |
| E-W3 Questlevel aus festem Profil | neue Familien: Level aus etablierter Gefahrenspanne des Ankergebiets; Räumung: aus Etagenprofil (QUEST-14) (§5.4) |
| U1/U2/D9 | kein Einrasten, keine Übergabe und keine Abgabe hinter einem PULSE- oder Fallenhalt (§8.1) |
| U9/C5/C6 | Gerüchte und NPC-Absichten sind Quellen örtlicher Anliegen bzw. Hinweise, nie Pflichtaufträge (§11) |

### 1.3 Leitplanken

**Verboten bleiben:**
- formale Privatquests (ENT-06);
- künstliche Beweisobjekte, Pflichtgespräche und Pflichtberichte;
- starre Questabläufe (ENT-02);
- „Engine bucht zuerst“ (ENT-24);
- eine zweite Zustandsbank;
- Questmonster beim Boardlesen;
- automatische Anwesenheit von NPCs;
- Prosa als Erfüllung.

**Unverändert bleiben:**
- Kampf-XP;
- Jagdzählung bei bestehenden Jagden (`count_rule: 'killed'`);
- Räumung;
- Bossloot;
- Lohnrichtwerte;
- Beförderungsanforderung von 5 Verträgen.

## 2. Architekturvarianten

### 2.1 Gesamtarchitektur

| Variante | Beschreibung | Vorteile | Nachteile | Bewertung |
|---|---|---|---|---|
| V1 In-place | neue Familien direkt in `guild.js` (`contractReady`, `simpleListingWhy`, `bookBoard`) | kein neues Modul | `guild.js` hat 1.361 Zeilen mit vielen Altpfaden; Familienlogik vermischt sich mit Legacy | nicht empfohlen |
| **V2 Bausteinmodul + Ankermodul + Adapter** | `src/v4/objectives.js` (reine Bewerter), `src/v4/anchors.js` (Veröffentlichung, Offenlegung, Bindung), `src/v4/contract_terms.js` (Stufen, Beträge, Schlüssel); `guild.js` delegiert nur für `terms_v: 2` | testbar je Baustein; Altverträge unberührt; Erweiterung durch neuen Baustein statt neuen Pfad | drei kleine neue Module, klare Verträge nötig | **empfohlen** |
| V3 Generischer Quest-Zustandsautomat/Skript | Stufen, Übergänge, Bedingungssprache | scheinbar flexibel | Kanon §10, ENT-02, Katalog 7e „kein neues allgemeines Questframework“ | verworfen |
| V4 Getrenntes Ziel-Ledger | wie der Forschungsprototyp | einfach zu prüfen | zweite Zustandsbank | verworfen (Prototyp nur als Machbarkeitsbeleg) |

### 2.2 Anker für Personen, Objekte und Einzelkreaturen

| Variante | Beschreibung | Vorteil | Risiko | Bewertung |
|---|---|---|---|---|
| A1 Weltbestand vorab, verborgen | Entität/Objekt bei Veröffentlichung anlegen, mit Sichtsperre | stabile ID von Beginn an | jeder Verbraucher braucht Sichtsperren (Katalog `present`/`objects`, `lyingAt`, Bodenfunde-UI, Personenkarten, `heldBy`, Kampf); Lecks und Vorwegnahme (N2) | nicht empfohlen |
| A2 Reservierung, Entstehung bei Begegnung | Gemeinsamer Ankerbestand hält Spezifikation und **reservierte ID**, Vertrag referenziert den Anker; Entität/Objekt entsteht erst durch ein zulässiges Bindungsereignis | keine Lecks, keine vorweggenommene Begegnung; Bindung ist prüfbar und revisionsfest | Bindungsregel nötig; Erzähler muss den Anker als diese Person/Sache einführen | **für Personen, Objekte, Einzelkreaturen empfohlen** |
| **A3 Hybrid** | Orte nach .277 im Weltbestand (`known: 'unknown'`), Personen/Objekte/Kreaturen nach A2 | nutzt K3 unverändert; je Art passende Lösung | – | **empfohlen** |

### 2.3 Auswertungszeitpunkt

| Variante | Beschreibung | Bewertung |
|---|---|---|
| E1 nur bei der Abgabe | Bausteine erst an der Theke | genügt für dauerhafte Lagen (`RECOVER`, `DEFEAT`, `CLEAR`), nicht für vorübergehende |
| E2 Zugende | wie `slipMarks` heute | genügt für `REACH`/`FIND`, **nicht** für Fristen oder gemeinsame Ankunft in Mehrschrittzügen (GPT-Präzisierung, Prototyp S7) |
| **E3 Eventreihenfolge** | Ein Einrastprüfer läuft am Ende der Weltanwendung über die **geordneten Events des Zuges** (Ankünfte, Zeitbuchungen, Bindungen) und prüft jeden einrastenden Baustein am Zeitpunkt seines Belegevents | **empfohlen**; deterministisch und revisionssicher |

### 2.4 Board und Teilabrechnung

- Board: B1 variabler Platz plus Ersatzjagd in derselben Antwort (**empfohlen**); B2 Board mit vier gültigen Angeboten nach .208 (Rückfall); B3 zweiter Aufruf nur für den Platz (**verworfen**, N1).
- Teilabrechnung: P1 `quest.turn_in` mit `partial: true` bei ausdrücklicher Wahl (**empfohlen**); P2 automatische Teilabrechnung durch `quest.abandon` ist verworfen (O4-C); die Gilde bietet eine erreichte Teilstufe an, der Spieler entscheidet; P3 nur UI-Knopf (ergänzend).

## 3. Datenmodell

### 3.1 Vertrag v2 (am bestehenden Questobjekt, `kind: 'guild_contract'`)

```json
{
  "id": "quest.the_lost_survey_seal",
  "kind": "guild_contract",
  "terms_v": 2,
  "family": "recover",
  "title": "The Lost Survey Seal",
  "client": "Glassmere Survey Office",
  "rank": "Novice", "level": 6, "qtype": "standard", "payout_cp": 140,
  "task": "Recover the brass survey seal lost in the collapsed tally hut at the old workings.",
  "desired_end_state": "The survey seal is back with the Survey Office.",
  "anchors": {
    "a1": "anchor.q.the_lost_survey_seal.a1",
    "a2": "anchor.q.the_lost_survey_seal.a2"
  },
  "anchor_terms": {
    "a1": { "disclose": "name" },
    "a2": { "disclose": "spec", "scope": ["a1"] }
  },
  "objectives": [ { "id": "o1", "block": "RECOVER", "anchor": "a2" } ],
  "tiers": { "full": [["o1"]], "partial": null },
  "settle": { "full": { "pay_cp": 140, "xp": 900 }, "partial": null, "promotion": "full_only" },
  "proof": [],
  "source": { "board": "loc.glassmere.guild_hall", "branch": "loc.glassmere", "listed": { "turn": 12, "day": 2 }, "profile": "count_hunt_clear_v" },
  "status": "listed", "taker": null, "history": [ { "turn": 12, "status": "listed" } ]
}
```

**Regeln:**
- `terms_v: 2` schaltet die neue Auswertung ein. Altverträge ohne Feld laufen unverändert.
- `objectives[].block` stammt aus der geschlossenen Liste §3.3; Referenzen gehen nur über `anchor`.
- `settle` wird bei der Veröffentlichung von der Engine berechnet, nie vom Generator. Grundlage sind `payout_cp`, `questXp(level, qtype)` und T1.
- Die Vertragsbedingungen (`anchors` als Schlüssel → globale ID, `anchor_terms`, Ziele, Stufen und Beträge) bleiben nach Veröffentlichung fix. Bindung und Weltentwicklung liegen im gemeinsamen `s.anchors`, nur durch Engine-Events `anchor.*`. Vertragsstatus und nach Annahme eingerastete Ziele bleiben die bestehenden Lebenszyklus-/Fortschrittsdaten; kein doppeltes Bindungsfeld im Vertrag.
- Den bisherigen „Status, Ziel und Belohnung sind unveränderlich“-Pfad (`quest.detail`-Firewall, `stripOwned`) erweitert der Plan um `anchors`, `anchor_terms`, `objectives`, `tiers` und `settle`.

### 3.2 Anker

**Verbindliche gemeinsame Schnittstelle D/G (O-G1-A, ENT-174).** Maßgeblich ist der gemeinsame Datensatz aus [Fachplan G §2](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#2-gemeinsame-weltankerarchitektur): ein `src/v4/anchors.js`, ein gefalteter Bestand `s.anchors`, Engine-Events `anchor.established`, `anchor.bound`, `anchor.found` und später `anchor.assigned`. Keine zweite Ankerablage oder konkurrierende Bindungsfunktion. D1a und G-M0 sind derselbe Ankerkern; G-Inhalte und spätere Arten sind gesonderte Pakete.

`contract.anchors[a2]` ist nur eine globale Anker-ID; der Ankerdatensatz enthält die Spezifikation, reservierte bzw. gebundene reale Identität und `owner` (`world` oder ursprünglicher Vertrag). Für das Beispiel §3.1 enthält `s.anchors['anchor.q.the_lost_survey_seal.a2']` den Objektanker mit `kind: 'object'`, reservierter ID `obj.q.the_lost_survey_seal.a2`, Beschreibung und ursprünglichem Eigentümer; der Ortsanker referenziert den vorhandenen Ortsbestand. G verwendet `site` für Fundstätten; D-Ortsanker sind derselbe Ortsbezug, die konkrete gemeinsame Typbezeichnung ist bei D1a/G-M0 einmal festzulegen, nicht in zwei Schemata. `anchor_terms` ist die vertragsbezogene Offenlegung und Suchberechtigung (technischer Feldvorschlag), kein zweiter Ankerdatensatz. Die gemeinsame Scope-Funktion prüft Weltumfang und bei Vertragsvorgängen zusätzlich die jeweilige Vertragsberechtigung. Ein vorhandener Weltanker kann mehreren sachlich zulässigen Verträgen dienen, ohne kopiert oder neu gebunden zu werden. Die Exklusivitäts- und Leistungsregeln N7/O7 bleiben unverändert. Kein automatischer Wissenstransfer oder Questcredit durch Referenzierung; aktive Annahme, tatsächliche Leistung und Offenlegung separat prüfen.

GPT-FG-01/02: Bericht, eigenständige Lokalisierung, Besuch, Inhaltsfund und Materialisierung sind unterschiedliche Belege. Dauerhafte Materialisierung bleibt einmalig auch nach Verkauf, Weitergabe, Verbrauch oder Zerstörung. Ein neuer Vertrag begründet keine zweite Weltidentität oder neuen Fund.

| Art | `ref` | Entsteht im Weltbestand | Offenlegung (`disclose`) | Bindung durch |
|---|---|---|---|---|
| `place` | vorhandene Orts-ID oder bei Veröffentlichung angelegter Ort (`place.created`, `known: 'unknown'`, `by: 'guild'`) | bei Veröffentlichung (wie Jagdorte) | `name`: beim Lesen `reported` über `boardPlaceEvents`; `area`: nur der Elternort wird `reported`, der Ankerort bleibt `unknown` (Lokalisierung) | – (Orte sind Weltbestand) |
| `person` | reservierte ID `npc.q.<quest>.<key>` oder vorhandene NPC-ID | erst bei Bindung (`entity.created`) | `spec`: Name, Rolle und Kurzbeschreibung laut Aushang; **keine** genaue Lage | `enter`/`person.new` mit `anchor` und Identifikationsbeleg im Suchbereich (§6.3) |
| `object` | reservierte ID `obj.q.<quest>.<key>` oder vorhandene Objekt-ID | erst bei Bindung (`object.created`, `for_quests: [q]`, Eigentümer Auftraggeber) | `spec`: Name und Beschreibung | `object.new` mit `anchor` im Suchbereich oder Fund durch die bestehende Suchprüfung, erweitert um Anker im Suchbereich (§6.3) |
| `creature` | reservierte ID `mon.q.<quest>.<key>` oder vorhandenes Individuum | erst bei Bindung (`entity.created`, Population, `individual_rank`) | `spec`: Art, Merkmal, Population | `creature.new` mit `anchor` im Habitat der Population |
| `fact` (D3) | geheimer Fakt (`visibility: 'secret'`) | bei Veröffentlichung, nur wenn die Wahrheit festgelegt werden soll (L-1, §13.3) | nie | – |

**Suchbereich `scope`:**
- Ankerorte des Vertrags und deren Teilbaum.
- Optional dazu Orte, die während des Spiels durch einen belegten Hinweis mit dem Anker verknüpft wurden: Fakt, Thread oder `place.reported` mit dem Anker als Subjekt („Spurenkette“, O3-B beschlossen ab D1b).
- Außerhalb des Suchbereichs ist keine Bindung möglich.

**Vorhandene Identitäten haben Vorrang (N2):**
- Nennt der Generator eine bekannte Person, einen bekannten Ort oder Gegenstand, wird der vorhandene globale Anker referenziert oder genau einmal mit der vorhandenen realen Identität angelegt und gebunden. Keine neue reservierte Doppelidentität. Vertragsreferenz allein ist kein neuer Leistungsbeleg.
- Ein Duplikat wird abgelehnt (Ortsbuch-Resolver, kanonische NPC-Referenzen).

### 3.3 Zielbausteine

| Baustein | Phase | Nachbedingung (Erfüllungsnachweis) | Belegevent | Einrasten | Exklusiver Schlüssel | Unmöglich wenn | Leistungsschlüssel |
|---|---|---|---|---|---|---|---|
| `DEFEAT` | vorhanden | Enginezählung seit Annahme, Ausschluss nach N7 | `fact status dead` | nein | `population:<id>` / `slot:` | – | `kill:<entity>` je gezähltem Individuum |
| `CLEAR` | vorhanden | `clearDone` mit Gutschrift nach Annahme | `dungeon.cleared` | nein | `clear:<dungeon>:<floor>` | – | `clear:<dungeon>:<floor>:<cycle>` |
| `REACH` | D1a | Alaric ist nach Annahme an Ankerort oder dessen Teilbaum angekommen (Umfang ist kein Ziel) | `scene.moved` auf autorisierter Ankunft | ja | – | Ankerort als falsch gemeldet | `reach:<place>:<turn>.<seq>` |
| `RECOVER` | D1a | gebundenes Ankerobjekt bei der Abgabe in Alarics Besitz, nicht verbraucht | `object.moved/created` (Halter pc) | **nein** (bei Abgabe gelesen) | `object:<anchor>` | Objekt verbraucht, zerstört, unauffindbar festgestellt | `recover:<object>` |
| `FIND` | D1b | gebundene Ankerperson lebend gemeinsam mit Alaric anwesend, **identifiziert** | `anchor.bound` + `scene.entered` | ja | – | Person tot vor Bindung | `find:<person>:<turn>.<seq>` |
| `REACH` verborgen (Lokalisierung) | D1b | wie `REACH`, Ziel war nur als Gebiet offengelegt | wie `REACH` | ja | – | wie `REACH` | `locate:<place>` |
| `BRING` | D2 | gebundene Person lebend **gemeinsam** mit Alaric am Zielort angekommen (`with` oder folgendes Partymitglied) | `scene.moved` + Mitreisende | ja | `person:<anchor>` | Person tot | `bring:<person>:<dest>:<turn>.<seq>` |
| `HANDOVER` | D2 | Gildenfracht durch Alarics autorisierte Übergabe bei der gebundenen Empfänger-ID | `quest.delivered` (vorhanden) | ja (Quittung) | `object:<cargo>` | Fracht endgültig verloren/zerstört/verbraucht, unwiderruflich verletzte Siegelbedingung oder Empfänger tot | `handover:<cargo>` |
| `DEFEAT_ONE` | D2 | gebundenes Individuum nach Annahme tot | `fact status dead` | nein | `entity:<anchor>` | Individuum durch andere getötet | `kill:<entity>` |
| `GUARD` | D3 | Geschützte leben, Alaric ist im Moment der Fristüberschreitung am Ort | geordnete Zeitbuchung | ja | `guard:<person/place>` | Geschützter tot; Frist ohne Anwesenheit verstrichen | `guard:<place>:<until>` |
| `LEARN` | D3 | Alaric kennt den verankerten (geheimen) Fakt mit Haltung `knows` aus zulässiger Quelle | `knowledge.gained` | nein | – | – | `learn:<fact>` |

Ein Baustein ist eine reine Funktion `evaluate(state, contract, objective, at?) → {met, impossible, evidence}`. Den Zeitpunkt `at` (Position im Eventstrom) braucht nur der Einrastprüfer.

### 3.4 Stufen und Abrechnung

- **Vollbedingungen:** `tiers.full` hat höchstens zwei Alternativen, jede eine Liste von Ziel-IDs.
- **Teilstufe:** `tiers.partial` ist `null` oder `{ "name": "...", "needs": ["o1"], "share": 50 }`.
  - Nur zulässig, wenn die Teilbedingung eine eigenständig wertvolle Leistung ist. Beispiele: gefunden, aber nicht heimgebracht; Ort erreicht, aber Bergung unmöglich.
  - Eine Teilstufe, die nur einen ersten Weg belohnt, ist unzulässig.
- **Beträge (E-B2/T1), fixiert bei Veröffentlichung:**
  - `settle.full = { pay_cp: payout_cp, xp: questXp(level, qtype) }`
  - `settle.partial = { pay_cp: floor(payout_cp × 50 / 100), xp: floor(settle.full.xp × 50 / 100) }`
  - Beispiel L6 standard, 140 cp: voll 140 cp / 900 XP, Teil 70 cp / 450 XP. Beispiel L5 minor, 90 cp: voll 90 cp / 565 XP, Teil 45 cp / 282 XP.
- **Rundung:** stets abwärts (`floor`). Die Gilde zahlt nie mehr als die Hälfte. Der Wert ist ganzzahlig und wird nicht neu berechnet, auch nicht nach Content-Änderungen im selben Build.
- **Teilungsreihenfolge:** Geld über `settleQuest` mit dem gezahlten Betrag als Pool, Sonderansprüche zuerst (K1.1). Rest über `splitPool(pool, ['pc', …ordinary])`; der Rest geht in stabiler Reihenfolge an die ersten Empfänger. XP über `splitPool(xp, participants)` in der Reihenfolge der Arbeitsquellen, wie heute in `completeContract` (`guild.js:558`).
- `settle.promotion: "full_only"` ist fest (N14).

### 3.5 Neue und erweiterte Events

| Event | Eigentümer | Zweck | Beispiel |
|---|---|---|---|
| `quest.created` (erweitert) | guild.board | Vertrag v2 inklusive Ankerreferenzen, vertragsbezogener Offenlegung, Ziele, Stufen, Beträge | §3.1 |
| `anchor.established` (neu, gemeinsam D/G) | world.anchor | globalen Anker einmal festschreiben, vor Vertragsreferenz verfügbar | Fachplan G §2.5 |
| `anchor.bound` (neu, gemeinsam D/G) | world.anchor | reservierte Identität einmal an reale Entität/Objekt binden | `{"t":"anchor.bound","d":{"id":"anchor.q.missing_surveyor.a2","key":"self","ref":"npc.q.missing_surveyor.a2","at":"loc.caelreth.old_workings.shaft","turn":31,"seq":2,"evidence":"\"You're Ilsa Fenn?\" — \"I am.\""}}` |
| `quest.objective` (neu) | guild | Einrasten einer vorübergehenden Lage | `{"t":"quest.objective","d":{"id":"quest.missing_surveyor","objective":"o1","state":"met","turn":31,"seq":2,"at":"loc.caelreth.old_workings.shaft","by":"anchor.bound","perf":"find:npc.q.missing_surveyor.a2:31.2"}}` |
| `quest.impossible` (neu) | guild | Vollziel endgültig unerfüllbar (Weltbeleg) | `{"t":"quest.impossible","d":{"id":"quest.the_lost_survey_seal","objective":"o1","cause":{"t":"object.consumed","id":"obj.q.the_lost_survey_seal.a2","by":"fire"},"turn":40}}` |
| `quest.status` (erweitert) | quest.status | `result` (`'full'` oder `'partial'`), `tier`, `perf: [Leistungsschlüssel]` beim Abschluss | `{"t":"quest.status","d":{"id":"…","from":"active","to":"completed","result":"partial","tier":"gefunden","perf":["find:…"],"step":2}}` |
| `career.recorded` (erweitert, D2) | progression | `deeds: [...]` neben `feats` | §12 |
| `place.updated` (vorhanden, .277) | world | Offenlegung beim Lesen, Besuch | `boardPlaceEvents` erweitert |

Alle Events gehören zum Zugrecord der jeweiligen Nachricht. Swipe, Regenerate, Edit und Löschen verwerfen sie mit. Neufalten ist deterministisch (Prototyp S5, Kanon §0).

### 3.6 Ownership, Firewall, Validierung

- **`ownership.js`:** `anchor.*` und `s.anchors` gehören `world.anchor`, `quest.objective` und `quest.impossible` bleiben `guild` (`engine: true`). Kein Extractor-Delta schreibt diese Engine-Events direkt.
- **Firewall:**
  - `quest.detail` darf Ziele, Anker, Stufen, Beträge und Fristen nicht ändern.
  - `quest.ready` ist für `terms_v: 2` **nur Erinnerung** und wird nicht ausgewertet.
  - `quest.close completed` bleibt für Gildenverträge verboten.
- **`validateState` (neu):**
  - Ziele referenzieren existierende Anker.
  - Bausteine stammen aus der Liste.
  - `settle` entspricht der Formel.
  - Kein widersprüchliches `bound` auf eine fremde oder bereits anderweitig identifizierte ID; mehrere Vertragsreferenzen auf denselben Anker sind keine Doppelbindung.
  - Kein `quest.objective` vor `active`.
  - `result: 'partial'` nur bei vorhandener Teilstufe.

## 4. Lebenszyklus eines Vertrags v2

```text
Board-Generator (1 Aufruf) ──► Engine prüft, etabliert/auflöst gemeinsame Anker und bucht quest.created (Referenzen, Ziele, Stufen, Beträge fix)
        │                       └─ neue Ankerorte: place.created known:'unknown'
Lesen (board.shown) ──► boardPlaceEvents: offengelegte Ankerorte → reported (verborgene bleiben unknown)
Annahme (quest.accept, Spielerbefehl) ──► Konfliktprüfung exklusiver Schlüssel; Vertragsschein; ggf. Gildenfracht (D2)
Spiel ──► Weltvorgänge: Ankunft, Begegnung, Fund, Kampf, Übergabe …
      ├─ Bindung: anchor.bound (nur im Suchbereich, mit Identifikationsbeleg)
      ├─ Einrasten: quest.objective (Eventreihenfolge, nach Annahme, nicht hinter Halt)
      └─ Unmöglichkeit: quest.impossible (Weltbeleg)
Vertragsschein ──► READY (Vollbedingung) | TEILSTUFE ERREICHT | UNERFÜLLBAR (slipMarks)
Abgabe an Gilde ──► voll | Teil (ausdrücklich) ──► Lohn, Quest-XP, Partyanteile, Bericht, (D2) Taten
Aufgabe an Gilde ──► keine automatische Abrechnung; ausdrücklicher Teilabschluss auch im selben Zug möglich
```

Revision entfernt jede Stufe mit ihrem Zug. Fehlt nach Unmöglichkeit eine erreichte Teilstufe, setzt die Engine sofort `failed` (N12).

## 5. Boardgenerierung mit variablem Platz

### 5.1 Profil

| Lage der Halle | Zusammensetzung | Hinweis |
|---|---|---|
| passender bekannter Dungeon | 3 Jagden + 1 Räumung + **1 variabel** | Einstiegsjagd bleibt unter den Jagden (N1) |
| kein passender Dungeon | 4 Jagden + **1 variabel** | – |
| variabler Platz ungültig oder kein plausibler Auftrag | Ersatzjagd aus derselben Antwort, sonst Board mit vier Angeboten (.208) | kein zusätzlicher Aufruf (N1) |

Das neue Profil `count_hunt_clear_v` wird in `boardFor` gesetzt (`runtime.js:778`). `boardProfile` (`guild.js:716`) liefert `{ hunt, dungeon, variable: 1, families: [...] }`. Erlaubt sind die Familien der freigegebenen Etappe, in D1a also `reach` und `recover`.

### 5.2 Generator-Schema (Ausschnitt)

```json
{"listings": [ …4–5 Standardangebote… ],
 "variable": { "family": "reach|recover|find|…", "title": "…", "client": "…", "level": 6, "qtype": "standard", "payout_cp": 120,
               "task": "…", "desired_end_state": "…",
               "anchors": [ {"key":"a1","kind":"place","name":"the old workings","parent":"<known place id>|null","disclose":"name"},
                            {"key":"a2","kind":"object","name":"brass survey seal","desc":"…","scope":["a1"]} ],
               "objectives": [ {"id":"o1","block":"RECOVER","anchor":"a2"} ],
               "partial": null },
 "fallback_hunt": { …ein Jagdangebot im bisherigen Schema… } }
```

- Der Generator schreibt **keine** IDs, Beträge der Teilstufe, XP oder Lagebeschreibungen der Person, etwa ob sie verletzt ist oder wo genau sie sich aufhält.
- Die Engine erzeugt reservierte IDs und berechnet `settle`.

### 5.3 Prüfung (`variableListingWhy`, neu)

1. Die Familie gehört zur freigegebenen Liste, und die Ziele passen zur Familie (N13). Aufsuchen nur `REACH`; Bergung nur `RECOVER` (+ optional `REACH`); keine Aufklärung, die mit den Bausteinen nicht prüfbar ist.
2. Jeder Anker ist auflösbar: Ortsname über den Ortsbuch-Resolver oder neuer Ort mit gültigem Elternort im Reich der Halle; Personen und Objekte mit Name und Beschreibung, ohne Lage oder Zustand.
3. Keine Monster, keine sofort sichtbaren Gegenstände, keine anwesenden NPCs, keine Änderung etablierter Fakten (N2).
4. Teilstufe nur mit eigenständiger Teilleistung (§3.4).
5. Konflikt mit aktiven Verträgen über exklusive Schlüssel, wie `huntConflict` heute.
6. Level und Typ nach §5.4; Lohn im Richtwertband (wie heute nur Leitlinie mit `audit`-Vermerk).

Ist der variable Platz ungültig, wird die `fallback_hunt` mit der bestehenden Jagdprüfung verwendet. Ist auch sie ungültig, gilt die .208-Regel mit vier gültigen Angeboten.

### 5.4 Level, Typ und Lohn (E-B1, E-W3)

- **Level:**
  - Aus der etablierten Gefahrenspanne des Ankergebiets: Populationsspanne am oder über dem Ankerort, Gebietsfenster (`area`) oder bei Dungeons das Etagenprofil (QUEST-14).
  - Der Generator wählt innerhalb dieser Spanne. Liegt seine Zahl außerhalb, setzt die Engine den nächsten Randwert und vermerkt es im `audit`.
  - Ohne etablierte Spanne: Spanne der Boardstufe, Typ höchstens `standard`.
- **Typ:** `minor` / `standard` / `dangerous` nach belegter Gefahr (Population, bekannte Bedrohung). Ein `dangerous` ohne belegte Gefahr wird auf `standard` gesetzt.
- **Lohn:**
  - R-A als Generatorleitlinie: Jagdrichtwert des Levelbands × plausible Familienorientierung (Forschung E §9, 0,5–1,4).
  - **Kein** Zuschlag je zusätzlichem Baustein.
  - Nichtkampf ist nicht automatisch geringer.

### 5.5 Promptzuwachs

- Je Board-Aufruf geschätzt +500–800 Tokens für Familienregeln, Ankerschema und Ersatzjagd. Heute sind es ca. 2.400–2.550 Tokens System und 265 Tokens Nutzerteil (Messung Forschung D §14).
- Die Ausgabe wächst um ein variables Angebot und eine Ersatzjagd.
- Die Antwortlänge muss in D1a gemessen werden.

## 6. Weltbestand, Spielerwissen und tatsächliche Begegnung

### 6.1 Drei Schichten

| Schicht | Inhalt | Wer sieht es |
|---|---|---|
| **Weltbestand** | Orte inklusive `known: 'unknown'` (.277), Anker-Spezifikationen und reservierte IDs im gemeinsamen `s.anchors` (Verträge referenzieren), geheime Fakten (D3) | Engine; Erzähler und Extractor nur gefiltert (§7) |
| **Spielerwissen** | Ortswissen (`reported`/`visited`), offengelegter Aushang (`disclose`), Alarics Fakten und Claims, gebundene und getroffene Personen und Objekte | Spieler-UI, `#go`, Planner, Erzähler |
| **Begegnung** | Bindung (`anchor.bound`), Anwesenheit (`scene.entered`), Besitz, Ankunft | Engine-Zustand nach Ereignis |

### 6.2 Offenlegung beim Lesen

`boardPlaceEvents` wird um `anchors` mit `kind: 'place'` erweitert:
- `disclose: 'name'` → Ankerort `reported`.
- `disclose: 'area'` → nur der Elternort `reported`, der Ankerort bleibt `unknown`.
- Personen und Objekte erzeugen kein Event. Ihr offengelegter Inhalt ist der Aushangtext.

Die Offenlegung gehört zum Record des Lesens. Ein verworfenes Lesen entfernt sie (.277-Regel).

### 6.3 Bindungsregeln (D1a Objekt, D1b Person, D2 Kreatur)

Die Engine bucht `anchor.bound` über den gemeinsamen D/G-Pfad nur, wenn **alle** für den jeweiligen Ursprung geltenden Bedingungen erfüllt sind:
1. Vertragsgebundener neuer Anker: zugehöriger Vertrag ist `active` (Ausnahme: vorhandene Identität als Referenz). Unabhängiger Weltanker: kein Vertrag nötig; seine eigenen Zugangs-/Weltbedingungen gelten. Eine Vertragsreferenz auf einen Weltanker ändert diese nicht und erzeugt ohne Annahme keine Zielerfüllung.
2. Der Anker ist noch nicht gebunden, und die Ziel-ID gehört keiner anderen widersprüchlichen Ankeridentität. Ein schon gebundener Weltanker wird über seine reale ID weiterverwendet, nie erneut materialisiert.
3. Alarics tatsächlicher Ort im Moment des Ereignisses liegt im Suchbereich.
4. Ein zulässiges Weltereignis desselben Schrittes:
   - **Person:** `person.new` oder `enter` mit `anchor` und Identifikationsbeleg. Wörtliches Zitat, in dem Name oder eindeutige Rolle genannt und zugeordnet wird: Selbstauskunft, Anrede mit Bestätigung, Erkennen anhand eines im Aushang beschriebenen Merkmals.
   - **Objekt:** `object.new` mit `anchor`, oder ein erfolgreicher Suchwurf. Die bestehende Suchprüfung (`searchFinds`, `features.js`) findet heute nur verborgene Features und Wege; sie wird um ungebundene Objektanker im Suchbereich erweitert.
   - **Kreatur:** `creature.new` mit `anchor` in der Population.
5. Kein PULSE- oder Fallenhalt davor im selben Zug (U1/U2/D9).

**Erzeugt wird:**
- `entity.created` mit reservierter ID und Feldern aus `person.new` bzw. `creature.new`, oder `object.created` mit `for_quests: [q]`, `owner: client`, Halter dort, wo es gefunden wurde.
- `anchor.bound`.
- Für Personen zusätzlich `scene.entered`.

**Abgelehnt** wird ein Bindungsversuch außerhalb des zulässigen Umfangs, bei vertragsgebundenem neuen Anker vor der Annahme oder ohne Identifikation. Weltanker bleiben unabhängig von der Annahme auffindbar. Die Erzählung bleibt dann gewöhnliche Welt: ein neuer NPC ohne Anker oder ein gewöhnliches Objekt. Eine Korrektur geht an den Erzähler: „Die Person wurde nicht als Ilsa Fenn identifiziert.“

**Unbekannte Person später identifiziert:**
- Eine zunächst unbenannte Person, die sich später als Ilsa erweist, wird über `anchor` am `person.named`- oder `enter`-Delta auf die **vorhandene** Entität gebunden.
- `anchor.bound` trägt dann `ref` = vorhandene ID. Die reservierte ID bleibt ungenutzt.

**Tod vor dem Fund:** Stellt die Erzählung den Tod einer noch nicht gebundenen Ankerperson belegt fest (Leiche gefunden und identifiziert), bindet die Engine den Anker an eine Entität mit Status `dead`. `FIND` wird dann unmöglich.

### 6.4 Was jeder Verbraucher sieht

| Verbraucher | Orte | Ankerperson/-objekt vor Bindung | nach Bindung |
|---|---|---|---|
| Spieler-UI, `#go`, Wege & Ziele | nur `reported`/`visited` (.277) | Aushangtext im Questbereich | wie jede bekannte Person bzw. jeder bekannte Gegenstand |
| Planner | bekannte Orte | Vertrag und Ziele | wie jede bekannte Person bzw. jeder bekannte Gegenstand |
| Erzähler | bekannte Orte; verborgene Ankerorte nur als HIDDEN, wenn Alaric im Elterngebiet ist | nur im Suchbereich: „MAY BE MET/FOUND HERE (not yet): …, situation open“ | normal |
| Extractor | wie Erzähler; HIDDEN-Zeilen mit ID | nur im Suchbereich: Ankerschlüssel und reservierte ID | normal |

## 7. Modellverträge

### 7.1 Planner

- **Keine neuen Pflichtbefehle.** Annahme, Abgabe und Aufgabe bleiben `quest.accept`, `quest.turn_in` und `quest.abandon`.
- **`quest.turn_in.partial`** (neu, optional) nur bei ausdrücklichem Spielerwunsch, einen Teilerfolg abzurechnen („Ich rechne ab, was ich habe“). Fehlt er, wird bei offenem Vollziel nichts abgerechnet.
- **Reisen** zu Ankerorten gehen über das normale `go` auf bekannte Orte (.277). Verborgene Orte sind nicht wählbar, Suche und Erkundung im Gebiet schon.
- **D3:** `goal.set` (persönliches Vorhaben) nur mit wörtlichem Spielerzitat, das eine Absicht formuliert. Das Agency-Guard-Prinzip `plan`/`question` gilt.

### 7.2 Erzähler (Engine-Block, neue Zeilen)

**Vertragsgedächtnis aktiver v2-Verträge:**

```text
CONTRACT "The Lost Survey Seal" (ACTIVE): RECOVER the brass survey seal (not yet found) — partial tier: none.
SEARCH AREA here: the brass survey seal may be found here; where and in what state is open. It is not found until Alaric's own search or actions find it; never place it in plain sight unasked.
```

Für Personen: „may be met here … whether she is here, alive, hurt or willing is open; she is not met until the story shows the meeting and her identity.“

**Verbote:**
- Anker nie ohne Alarics Handlung erscheinen lassen.
- Keine Questmonster.
- Kein „Auftrag erfüllt“ ohne Engine-Zeile.
- Keine Belohnungen erfinden (N11).

Nach dem Einrasten nennt die Engine-Zeile den Fortschritt („the seal is in his pack“, „found Ilsa“).

### 7.3 Extractor (Felder)

**Erweiterte Deltas:**
- `person.new`, `enter` und `person.named` erhalten `anchor: <Ankerschlüssel oder reservierte ID>|null` und `evidence` (Pflicht bei `anchor`).
- `object.new` erhält `anchor` (ersetzt für v2 den freien `for_quest`).
- `creature.new` erhält `anchor`.

**Katalog:**
- `ANCHORS HERE: a2 = brass survey seal (contract quest.…)` nur im Suchbereich.
- Verborgene Ankerorte erscheinen als HIDDEN wie heute Features und Exits.

**Nicht neu:**
- kein `quest.objective`, keine Erfüllungsmeldung;
- `quest.ready` bleibt Erinnerung.

## 8. Fortschritt, READY, Teilerfolg, Abgabe, Vergütung

### 8.1 Einrastprüfer (Eventreihenfolge)

`latchObjectives(s, content, turnEvents)` wertet die geordneten Ereignisse am fachlich richtigen Zeitpunkt aus. Vor jeder davon abhängigen Folgehandlung (insbesondere bedingter Abgabe im selben Zug) müssen die bis dahin gültigen Zielbelege verfügbar sein; abschließend kann `slipMarks` die Projektion lesen (GPT-D-01). Für jeden aktiven v2-Vertrag und jedes einrastende, noch offene Ziel:
- Er durchläuft die geordneten Events des Zuges ab dem ersten Event nach der Annahme. Für Annahmen im selben Zug zählt die Position des Annahmeevents.
- Er bucht `quest.objective` beim **ersten** Event, an dem der Baustein erfüllt ist. `REACH` z. B. nach einem `scene.moved` auf den Ankerort.
- **Stopp an Halten:** Nach einem PULSE- oder D9-Fallenhalt werden spätere Events des Zuges nicht mehr betrachtet. Diese Events werden ohnehin nicht gebucht.
- **`GUARD` (D3):** prüft den Zustand an der Stelle, an der die kumulierte Zeit die Frist überschreitet (§13.5).

### 8.2 Vertragsschein und Anzeigen

`slipMarks` (`guild.js:490`) erweitert. Die Marken sind wie heute Lesungen des Zustands:
- `READY` (eine Vollbedingung erfüllt),
- `PARTIAL TIER REACHED — <name>` (Teilstufe erreicht, Vollziel noch möglich),
- `UNFULFILLABLE — <grund>` (unmöglich, Teilstufe einlösbar),
- `COMPLETED` / `SETTLED PARTIAL`.

HUD und Questbereich zeigen Ziele mit ✓ und Teilstufe. Neue Bedienflächen gibt es nicht; ein „Teilerfolg abrechnen“-Entwurf im Questbereich ist optional (P3).

### 8.3 Abgabe und Abrechnung

| Lage beim Turn-in an einer Halle | Ohne `partial` | Mit `partial: true` |
|---|---|---|
| Vollbedingung erfüllt | volle Abrechnung | volle Abrechnung (`partial` wird ignoriert) |
| Teilstufe erreicht, Vollziel möglich | **keine** Abrechnung; Thekenzeile nennt Teilstufe und Betrag als Option | Teilabrechnung T1 |
| Teilstufe erreicht, Vollziel unmöglich | Teilabrechnung T1 (N3) | Teilabrechnung T1 |
| nichts erreicht | Ablehnung (wie heute) | Ablehnung |

O4-C: `quest.abandon` bleibt eine Aufgabe ohne automatische Teilabrechnung. Eine erreichte Teilstufe samt Betrag wird als Option genannt. Ein eindeutig gewählter Teilabschluss (auch zusammen mit der Bitte, den Auftrag zu beenden) genügt ohne Pflichtbestätigung im selben Zug.

**Bedingte Abgabe auf dem Weg:**
- Bestehende Logik (`hallAhead`).
- Bei einem Halt verfällt sie (D9/GPR2).

**Zahlung** (`completeContract` erweitert, `guild.js:558`):
1. `proof.checked` mit `mode: 'v2_full' | 'v2_partial'`.
2. `coin.changed` und `transaction.completed` über `settle.<tier>.pay_cp`.
3. Quest-XP `settle.<tier>.xp` geteilt über `splitPool` auf belegte lebende Mitwirkende.
   - Leistungsschlüssel, die bereits ein anderer abgeschlossener Vertrag gutgeschrieben hat, erzeugen keine Abenteuer-XP (§9.3).
4. `settleQuest` mit dem tatsächlich gezahlten Betrag (§10.2).
5. `quest.status completed` mit `result`, `tier` und `perf`.
6. Fakt `completed_contract` mit Zeugen (R2-07).
7. Bericht (§8.5).

### 8.4 Unmöglichkeit und Fehlschlag (N12)

- **Unmöglichkeit** stellt die Engine fest. Ursachen: Ankerobjekt endgültig verloren, verbraucht oder zerstört; Verkauf allein ist kein Unmöglichkeitsbeleg; Ankerperson tot; Empfänger tot; versiegelte Fracht geöffnet (D2); Frist verstrichen (D3).
  - Gebucht wird `quest.impossible` mit Ursache (Event-Verweis).
  - Ist keine Teilstufe erreicht, folgt sofort `quest.status failed`. Es gibt keine Strafe, der Vertragsschein bleibt als Erinnerung.
  - Ist eine Teilstufe erreicht, bleibt der Vertrag aktiv, bis Alaric an der Gilde abrechnet.
- **Aufgabe** (`abandoned`) und **Fehlschlag** (`failed`) bleiben getrennte Status. Beide bringen keine Beförderungsgutschrift.
- Eine **neue Ausschreibung** derselben Lage ist ein neuer Vertrag, der die **vorhandene globale Anker-ID** und deren reale Identität referenziert. Keine neue Ankerkopie oder Bindung nur wegen der Ausschreibung. Alte Einrastungen werden nicht übertragen. Bereits abgegoltene Leistungsschlüssel zählen nicht erneut.

### 8.5 Abgabe als Bericht (N4)

Bei jeder Abgabe eines v2-Vertrags erhalten die anwesenden, wahrnehmenden Thekenpersonen `knowledge.gained` mit `source: 'told:pc'` für:
- Fakten, deren Subjekt ein Anker des Vertrags ist **und** die Alaric mit Haltung `knows` kennt;
- den Status gebundener Anker (gefunden, tot, Ort besucht).

Ausgeschlossen sind Privat- und Geheimwissen ohne Bezug, Gerüchte (`claim`) und fremde Erinnerungen. Es gibt kein Schriftstück und keinen zusätzlichen Zug.

Neues Ortswissen der Gilde: Ein von Alaric besuchter, zuvor nur der Gilde unbekannter Ankerort wird als `guild`-Record des Ortes vermerkt. Das ist die Quelle für N10 (§11.2).

### 8.6 Gegenstandsbelohnung (D2, E-B3)

- Optional `reward.item: { base, quality ≤ fine, rank: Vertragsrang }` aus dem plausiblen Bestand des Auftraggebers.
- Die Engine erzeugt das Profil bei der Veröffentlichung (`itemProfile`) und zeigt es im Aushang.
- Ausgehändigt wird es bei voller Abrechnung als `object.created`, Halter pc, Herkunft `quest_reward`.
- Bei Teilabrechnung gibt es zunächst keinen Gegenstand (O8-A).
- Bossloot und bestehende Beute bleiben unberührt.

### 8.7 Beförderung (N14)

- `promotion()` (`guild.js:1344`) zählt nur `status === 'completed' && (q.result ?? 'full') === 'full'`.
- Altverträge ohne `result` zählen wie bisher.
- Kein Punktesystem.

## 9. Schutz vor Doppelcredit, Doppelbelohnung und Mehrfachbuchung

### 9.1 Annahme

`activeObjectiveConflict` verallgemeinert `activeHuntConflict` und `activeClearConflict`:
- Kein zweiter aktiver Vertrag Alarics mit gleichem exklusivem Schlüssel.
- Nichtexklusive Ziele (`REACH`, `FIND`, `LEARN`) dürfen sich überschneiden. Das ist eine bewusste Entscheidung nach N7.

### 9.2 N7 spezifisch vor allgemein (D2)

`defeatTally` (`guild.js:224`) erhält einen Mengenfilter, keinen Zählerabzug. Ein totes Individuum `e` wird aus der Menge einer Populationsjagd `q` entfernt, wenn **alle** Bedingungen gelten:
1. `e` war für `q` tatsächlich anrechenbar: Population, Alter, Fenster, Tod nach `q`-Annahme.
2. `e` ist an einen `DEFEAT_ONE`-Anker eines Alaric-Vertrags `p` gebunden.
3. `p` war im Todesmoment aktiv. Annahme und Ende von `p` werden nach Eventreihenfolge verglichen, auch im selben Zug.

Ein späterer Abbruch von `p` verteilt nichts neu. Fremde Siege zählen weiterhin nicht.

### 9.3 Leistungsschlüssel

- Jedes erfüllte Ziel trägt einen Leistungsschlüssel aus seinem **Belegevent** (§3.3). Beim Abschluss werden die Schlüssel an `quest.status` gespeichert.
- Abenteuer-XP gibt es nur für tatsächlich neue Leistungen. Bei teilweise überlappenden Mehrzielverträgen ist die Zuordnung vor Einführung explizit festzulegen (GPT-D-04); keine doppelte Vollvergütung und kein pauschaler Verlust sämtlicher XP.
  - Beispiel: Zwei Auftraggeber zahlen für dieselbe Erkundung desselben Gangs. Beide zahlen ihren Lohn, die Quest-XP gibt es einmal.
  - Ein späterer Besuch kann ein neues Belegevent erzeugen, ist aber nicht allein deshalb eine neue vergütbare Leistung oder besondere Tat (O7-A).
- Taten (§12) verwenden dieselben Schlüssel.

### 9.4 Idempotenz und Revision

- `anchor.bound` ist einmalig je `(globale Anker-ID, Inhaltsschlüssel/self)`; `quest.objective` und `quest.impossible` je `(Vertrags-ID, Ziel-ID)`. Gemeinsame Anker können mehrere Verträge referenzieren; Zielcredit bleibt vertragsbezogen und nach Annahme. Der Fold ignoriert Wiederholungen, wie `quest.delivered` mit Schlüssel heute.
- Abschluss nur aus `active`.
- Gegenstände: Provenienz (vorhanden) und `for_quests`.
- Revision entfernt Events und erzeugt keine Gutschrift aus verworfenem Text.

## 10. Party, Zustimmung und Ansprüche

### 10.1 Mitwirkung

- Einrastende Ziele rufen `recordWork(s, emit, q, source, members)` mit `source = Leistungsschlüssel` auf.
- `members` sind Alaric plus die tatsächlich anwesenden, nicht ausgetretenen, mitwirkenden Partymitglieder in diesem Moment.
- Ankerpersonen erhalten keinen Anteil allein wegen ihrer Rolle (Schützling, Gefundene, Empfängerin). Nachweisbare freiwillige Mitwirkung am tatsächlichen Ziel zählt wie bei anderen Beteiligten; keine pauschale Sperre (N8, GPT-D-03).
- Wirkt dieselbe Person an einer anderen Arbeitsquelle tatsächlich mit, etwa als Kämpferin in einer Jagdbegegnung desselben Vertrags, gilt die normale Partyregel. Es gibt keine pauschale Rollensperre.

### 10.2 Teilabrechnung mit K1.1

- `settleQuest` erhält den **gezahlten** Betrag als Pool, nicht `q.payout_cp`.
- `questFee` für eine Hälfte-Abrede rechnet auf diesen Betrag: `floor(pool/2)`.
- O5-C: Festbetrag und Rate bleiben nach ihren angenommenen Bedingungen bestehen, auch wenn sie den Teilbetrag übersteigen. Eine ausdrücklich vereinbarte Voraussetzung voller Erfüllung bleibt bindend. Bereits entstandene Ansprüche und Zahlungen bleiben. Keine nachträgliche Kürzung oder neue Vertragsarchitektur; Unterdeckung und Zahlungsfähigkeit vor Implementierung anhand bestehender Anspruchslogik prüfen.
- Abwesenheit hält den Anteil offen, Tod sperrt die Auszahlung, frühere Zahlungen bleiben (ENT-70).

### 10.3 Zustimmung

- Annahme verpflichtet nur Alaric. Partymitglieder folgen oder warten nach eigener Entscheidung (Party .217/.245).
- Ein Ziel wie `BRING` setzt die freiwillige Mitreise der Ankerperson voraus: Einladung, Annahme, Folgen oder `with` an der Ankunft.
- Ablehnung ist ein gültiger Ausgang und führt zu Teilstufe oder offenem Vertrag.

## 11. Weltgeschehen, NPC-Absichten, Gerüchte

### 11.1 Zusammenspiel

- **PULSE (B):**
  - Begegnungen auf dem Weg zu Ankerorten folgen U1/U2. Ein harmloses Fenster hält nicht an.
  - Ein Halt sperrt spätere Schritte, auch Einrasten und Abgabe.
  - Anker sind keine PULSE-Quelle und erhöhen keine Chance.
- **Wiederbegegnung und Absichten (U4, C5):**
  - Eine gerettete Ankerperson ist danach eine gewöhnliche NPC-Identität mit Erinnerung.
  - Sie kann sparsam wiederkehren, mit plausibler Absicht und Treffpunkt.
  - Daraus entsteht weder Questpflicht noch Belohnungsanspruch.
- **Initiative-Anlass (C6):** Dankbarkeit nach einer Rettung oder ein offenes Anliegen kann als **ein** optionaler Hinweis dienen. Es gibt keine Pflichtgespräche.
- **Qualitative Haltung (C2):** Eine Rettung kann eine Notiz „gratitude“ erzeugen, wenn die Figur sie zeigt. Mechanische Haltung und Kampfseite bleiben unverändert.

### 11.2 Kausale Folgeaufträge (N10, D2)

`localMatters(s, branch)` liefert höchstens fünf kurze, ID-gebundene Einträge. Quellen sind ausschließlich:
- Wissen der Thekenpersonen dieser Halle (`knowledge` mit Quelle). Dazu zählen Alarics Berichte (§8.5) und Meldungen anderer Einwohner, die als `learn`/`told` gebucht wurden;
- öffentliche lokale Gerüchte nach U9, sobald B sie bucht;
- Gildenrecords von Orten und Dungeons;
- abgeschlossene Verträge der Halle mit belegter offener Folge, etwa ein geflohenes gebundenes Individuum.

**Ausgeschlossen:** private Threads nur zwischen Alaric und NPC, geheime Fakten, Wissen ohne Quelle.

**Verwendung durch den Generator:**
- Der Generator **darf** daraus höchstens **einen** Vertrag im variablen Platz bilden.
- Dessen Anker müssen die gelieferten IDs verwenden.
- Ein neues Gerücht löst keine Neugenerierung aus, und veröffentlichte Verträge bleiben unverändert.

## 12. Tatenbuch (N9, E-K1, E-K3)

### 12.1 Ablage

`career.recorded` erhält ein Feld `deeds: [{ key, kind, title, context, source, turn, minute, facts }]`. `applyCareerEvent` (`feats.js:86`) legt es in `career.deeds[key]` ab, getrennt von `career.feats`.

### 12.2 Neutralität

- `classQuality()` (`feats.js:99`) liest nur `career.feats` und bleibt unverändert.
- Eine Regressionsprüfung belegt, dass dieselbe Kampagne mit und ohne Taten dieselbe Klassenqualität ergibt.

### 12.3 Was als Tat zählt

**Nur bedeutsame Leistungen** mit Leistungsschlüssel:
- Rettung einer gebundenen Person unter belegter Gefahr (Kampf oder Gefahrenfenster während `BRING`);
- erste Lokalisierung eines verborgenen Ortes in einem Gebiet, dessen belegte Gefahrenspanne über Alarics Level liegt;
- Erlegen eines gebundenen E-Einzelziels;
- Schutz bis zur Frist bei tatsächlichem Angriff (D3).

**Nicht** als Tat zählen gewöhnliche Botengänge, Ortsbesuche und Abgaben.

### 12.4 Einmaligkeit und Folgeentscheidungen

- Einmaligkeit wie in §9.3: Quelle `quest:<id>:<tier>`, Schlüssel aus dem Belegevent.
- Klassenwirkung, Solo-Bosstaten und Gruppenleistungen (E-K3) werden später gesondert entschieden.

## 13. Abenteuerfamilien mit Spielbeispielen

Jede Familie nennt Bausteine, Phase, Rang nach Lage (N13: keine starre Zuordnung) und natürliche Beispiele mit unterschiedlichen Wegen, unerwarteten Entwicklungen, Teilerfolg und Scheitern. Beträge sind Beispiele für die T1-Rechnung, keine Balance.

### 13.1 Aufsuchen und Erkundung (`REACH`, D1a)

Bewusstes Aufsuchen eines benannten Ortes. Erfüllt mit der Ankunft. Kein Versprechen einer Untersuchung (N13).

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Der Grenzstein am Hohlweg (F, minor) | Die Vermessung will wissen, ob der Grenzstein am Hohlweg noch steht; Ort `name` offengelegt | Hingehen, ansehen, zurück; Weg über Straße oder durch den Wald | PULSE-Gefahr unterwegs; Stein umgestürzt → Fakt, den der Bericht weitergibt | kein Teil; wird der Ort als falsch gemeldet entlarvt → unmöglich, keine Zahlung |
| Die Hütte des Köhlers (F, standard) | Seit dem Wintersturm keine Nachricht; Population Wölfe im Gebiet belegt → standard | allein, mit Party, bei Tag/Nacht | Köhler lebt und will nicht gestört werden (C-Autonomie); Hütte verlassen | `REACH` erfüllt sich durch Ankunft, unabhängig vom Befund; der Bericht überträgt nur Belegtes |
| Die Furt nach dem Hochwasser (E, standard) | Händler wollen wissen, ob die Ostfurt passierbar ist | hin über Umweg, Fährmann fragen | Fallenhalt am Weg (D9) → keine Ankunft in diesem Zug | Rückkehr ohne Ankunft → nichts; Aufgabe ohne Teil |

### 13.2 Lokalisierung und Entdeckung (verborgener Ort + `REACH`, D1b)

Nur das Gebiet ist offengelegt. Der Ort selbst muss gefunden werden.

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Der Bau des Rudels (F) | Gebiet „Nördlicher Wald“ `reported`, Bau `unknown` | Spuren lesen (Suche), Hirten fragen, Wölfen folgen | Der Bau liegt in einer Höhle mit eigener Population; Kampf freiwillig | kein Teil; gibt Alaric auf, nichts |
| Die verschüttete Quelle (E) | Gebiet der Hügel, Quelle hinter Geröll (verborgener Durchgang) | Suche findet verborgenen Durchgang (vorhanden: hidden links) | Durchgang blockiert → Hindernis (Feature) | Teilstufe nicht sinnvoll |

### 13.3 Aufklärung tatsächlicher Ursachen (`LEARN`, D3)

Erfolg ist Wissen, nicht Ankunft.

**L-1 (empfohlen für Gildenverträge):**
- Die Engine verankert bei der Veröffentlichung die Wahrheit als geheimen Fakt.
- Der Erzähler legt Hinweise; die Drei-Hinweis-Regel gilt als Leitlinie.
- Erfüllt, wenn Alaric diesen Fakt mit `knows` aus zulässiger Quelle kennt: eigene Anschauung oder Auskunft einer anwesenden Quelle, die ihn kennt.

**L-2:** Die Ursache ist offen und entsteht im Spiel als Fakt mit Prädikat `cause_of` am Problemanker. Die Prüfung ist schwächer; nur für persönliche Vorhaben vorgesehen.

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Der kranke Brunnen (E) | Geheim: Gerber leitet Lauge ein | Wasser untersuchen, Nachbarn befragen, nachts beobachten | Gerber flieht; Alaric konfrontiert ihn | Teilstufe „Quelle der Vergiftung gefunden“ (`REACH` des Zulaufs) möglich |
| Die toten Schafe (F) | Geheim: krankes Futter, kein Monster | Kadaver untersuchen, Händler befragen | Alaric jagt zuerst einen unschuldigen Fuchs | Unschuldige Tötung ist Weltfolge, kein Vertragsscheitern |

### 13.4 Beschaffung und Bergung (`RECOVER`, D1a; Materialien D2)

Ein Gegenstand des Auftraggebers wird an einem Ort geborgen. Grundlage ist die Identität, nicht die Namensähnlichkeit.

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Das Vermessungssiegel (F, standard) | Siegel in eingestürzter Hütte; Objektanker, Suchbereich Tagebau | durchsuchen (Suchwurf), Trümmer räumen | Ein Händler bietet ein gleichnamiges Siegel an: zählt nicht | Siegel verbrannt → unmöglich, keine Zahlung; Alaric behält es → Vertrag offen, Abgabe nicht möglich |
| Das Familienschwert (E, standard) | Erbstück eines gefallenen Wächters bei den Ruinen; Banditen könnten es haben | Ruinen durchsuchen; Banditen stellen; kaufen | Banditenführer trägt es: Bindung bei Begegnung, sichtbar erst im Kampf/Gespräch | Kauf des Schwerts kostet eigenes Geld (Handelsregeln), Vertrag zahlt trotzdem nur `pay_cp` |
| Kristalle aus Glimmerdeep (F, Material, D2) | Ressourcenknoten der Ebene 2 (vorhanden, `gatherEvents`) | sammeln | Knoten erschöpft bis Reset → Vertrag offen bis Reset oder Aufgabe | Teilstufe nicht sinnvoll |

### 13.5 Rettung und Schutz (`FIND` D1b, `BRING` D2, `GUARD` D3)

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Die verschwundene Vermesserin (F oben/E) | Personenanker Ilsa, Gebiet Tagebau; `FIND` + `BRING` (D2) bzw. in D1b nur `FIND` | Spuren, Schacht absteigen, Hirten fragen | Ilsa will ihren Fund bewachen und bleibt (C-Autonomie) | Teilstufe „gefunden“ (T1); stirbt sie nach dem Fund → Teilstufe einlösbar; vor dem Fund → gescheitert |
| Der eingeklemmte Fuhrmann (organisch → Vertrag) | U07-Fall: freie Rettung, kein Vertrag; meldet die Witwe später einen Vermissten, kann ein Vertrag entstehen (N10) | – | – | Freie Hilfe bleibt Welt (ENT-06) |
| Die Mühle bis zum Morgen (E, `GUARD` D3) | Frist Sonnenaufgang; Bedrohung als belegte Gruppe in der Nähe (B-Gefahrenfenster) | Wache, Vorkehrungen, Müller fortbringen (Alternative `BRING`, wenn ausgeschrieben) | Angriff bleibt aus → erfüllt bei Anwesenheit über Frist; Alaric geht vorher → verfallen | Müller tot → gescheitert |

### 13.6 Lieferung und Eskorte (`HANDOVER`/`BRING`, D2)

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Arzneikiste für die Furtwache (E) | Gildenfracht `obj.q.…cargo` bei Annahme, versiegelt; Empfängerin Hauptfrau Rell (Personenanker, gebunden bei Begegnung) | Straße oder Abkürzung, Begleitschutz anwerben | Überfall (PULSE): Kiste verteidigen oder verlieren; Rell ist auf Patrouille → warten | geöffnet/verloren → unmöglich, kein Pfand, keine Geldstrafe |
| Die Pilgerin über den Pass (E) | Schwester Maren (Auftraggeberin = Ankerperson), Ziel Kloster | Einladung in die Party, gemeinsamer Aufbruch | Maren will umkehren; Lawinenhalt | Teilstufe „bis zur Passhütte“ nur, wenn ausgeschrieben; Tod → gescheitert |
| Brief an den Vogt (F, minor) | versiegelter Brief an bekannten Vogt | direkt hin | Vogt abwesend; Sekretär will ihn annehmen → nicht die Empfänger-ID → nicht erfüllt | – |

### 13.7 Spezifische Einzelziele (`DEFEAT_ONE`, D2)

| Beispiel | Lage | Wege | Unerwartet | Teil/Scheitern |
|---|---|---|---|---|
| Greymane neben der Rudeljagd | Kreaturanker in Population; parallel Jagd auf 2 Wölfe (N7) | Hinterhalt, Köder, Gruppe | Greymane flieht verletzt → kein Kill; später Folgeauftrag möglich (N10) | Kill zählt nur für den Einzelvertrag (§9.2) |
| Der Bandit mit der Narbe (E) | Personenanker mit `individual_rank: E` | Kampf; Kapitulation (D3/N6: nur wenn ausgeschrieben) | Banditen verraten ihn | durch Dritte getötet → unmöglich |

### 13.8 Mehrstufige Abenteuer und alternative Lösungswege

- **Mehrstufig:** Höchstens drei Ziele mit Teilstufe, etwa `FIND` → `BRING` oder `REACH` → `RECOVER`. Zwischenstände sind eingerastete Ziele; die Reihenfolge ist nicht vorgeschrieben.
- **Alternativ:** Höchstens zwei Vollbedingungen. Beispiel „Zoll an der Furt“ (D3, N6): `[DEFEAT_ONE Anführer]` oder `[ausgeschriebene gewaltfreie Bedingung]`.
  - Die gewaltfreie Bedingung wird vertragsspezifisch formuliert, z. B. „Anführer kapituliert gebucht **und** Gruppe verlässt die Furt dauerhaft, belegt durch Ortsfakt nach 24 h ohne Rückkehr“.
  - Bloße Flucht genügt nicht (N6).
- **Unerwartete Entwicklung:** Die Welt verändert Anker durch gültige Vorgänge (tot, verkauft, verlagert über eine Spurenkette O3). Die Bausteine erkennen belegte endgültige Unmöglichkeit; Verkauf oder Verlagerung allein genügen nicht.

### 13.9 Natürliche organische Folgeaufträge (N10, D2)

| Beispiel | Quelle | Folgeauftrag |
|---|---|---|
| Tomas (U15) | Alaric meldet in der Halle, Tomas sei vermisst (gebucht als `told` an Clerk) | nächster Boardtag: „Search for Tomas“ (`FIND`, Anker = vorhandene ID) |
| Geflohener Alpha | abgeschlossener Rudelvertrag, Greymane geflohen (gebundene ID lebt) | `DEFEAT_ONE` Greymane |
| Gerücht über Leichenfledderer (B U9) | öffentliches lokales Gerücht mit Ort | `REACH`/Lokalisierung im Friedhofsgebiet |

Private Threads nur zwischen Alaric und einer Person werden kein Auftrag. Bren (U11) bleibt freie Hilfe, solange niemand die Gilde informiert.

## 14. Etappenplan

| Etappe | Umfang | Voraussetzung | Neue/geänderte Module | Nicht enthalten |
|---|---|---|---|---|
| **D1a · Aufsuchen und Bergung** | Vertrag v2, `objectives.js` (`REACH`, `RECOVER`, Adapter `DEFEAT`/`CLEAR`), `anchors.js` (gemeinsamer D/G-Ankerkern G-M0, Orte/Objekte, globale Referenzen), `contract_terms.js` (T1, Schlüssel), variabler Platz mit Ersatzjagd, Bindung von Objekten (`object.new` + `anchor`, Suchfund), Einrastprüfer (Eventreihenfolge), Vertragsschein-Marken, Teilabrechnung (P1, kein automatisches P2), Bericht, `promotion()` N14, Validierung, UI-Zielzeilen | .277 nach GPT-Diffreview (K3, K1.1) | `guild.js` (Profil, Prüfung, Buchung, `contractReady`, `completeContract`, `promotion`, `slipMarks`), `runtime.js` (`boardFor`), `known.js` (`boardPlaceEvents`), `world.js` (Einrasten, Bindung), `commands.js` (Theke), `extract.js`/`content/deltas.json` (`anchor`), `catalog.js`/`context.js` (Ankerzeilen), `domain.js` (Fold), `ownership.js`, `validate.js`, `party_rewards.js` (Pool-Parameter) | Personen, Lieferung, Eskorte, Taten, Folgeaufträge |
| **D1b · Suche und Lokalisierung** | Personenanker und Identifikation, `FIND`, verborgene Ankerorte mit HIDDEN-Katalog | D1a natürlich bewährt | `anchors.js` (Personen), `world.js` (`person.new`/`enter`/`person.named` mit `anchor`), Erzähler-/Extractorzeilen | `BRING` |
| **D2a · Personen und Übergaben** | `BRING` (Rettung, Eskorte), `HANDOVER` (Gildenfracht, Empfänger-ID), Ankerpersonen ohne Rollenanteil | D1b | `delivery.js` (Empfänger-ID-Vergleich), `party_rewards.js` (Ausschluss Ankerperson je Ziel) | Altprofil-Reaktivierung |
| **D2b · Einzelziele, Folgen, Taten** | `DEFEAT_ONE` + N7-Mengenfilter, `localMatters` (N10), `career.deeds` (N9), Gegenstandsbelohnung `fine` (E-B3) | D2a | `guild.js` (`defeatTally`), `feats.js`, Board-Prompt | Klassenwirkung |
| **D3 · Zeit, Wahrheit, Gewaltfreiheit** | `GUARD` (Frist, Eventreihenfolge), `LEARN` (L-1), vertragsspezifische gewaltfreie Bedingungen (N6), persönliche Vorhaben (N5) | D2, B-Gefahrenfenster, C-Absichten | neue Bausteine, `goal.set` | Fraktionsuhren, Verhandlungszusatzwurf |

**Warum D1a schon spielerisch wertvoll ist:**
- Ein geeigneter variabler Boardplatz ermöglicht ein Angebot jenseits des Tötens: eine echte Reise zu einem benannten Ort, mit PULSE, Population und Gelände unterwegs, oder die Suche nach einem bestimmten Gegenstand.
- Ausgang und Fundumstände entstehen im Spiel.
- Teilerfolg, Unmöglichkeit und Bericht sind erstmals mechanisch belegt.
- Spätere Familien teilen dieselbe Infrastruktur und brauchen nur je einen weiteren Baustein.
- Das Risiko bleibt klein: keine Personenanker, keine Übergaben und keine Änderung an Kampf oder Lohnrichtwerten.

**Größenordnung D1a (Schätzung, keine Zusage):**
- etwa 600–900 Zeilen Produktcode in drei neuen kleinen Modulen und Änderungen an zehn bestehenden;
- etwa 700–1.000 Zeilen Tests.

**Abnahme je Etappe:**
- Rot- und Grüntests der Matrix §15;
- reguläre Node-Suite;
- neue Mock-Kampagne mit Speichern, Laden, Fortsetzen und Revision;
- gezielte Host-Smokes für Questbereich und Vertragsschein;
- unabhängiger Diffreview.

Danach folgt natürliche Bewährung in einem persönlichen Test.

## 15. Abnahmetests

**Zusätzliche gemeinsame D/G-Gegenfälle:** Weltanker ohne Quest auffindbar; mehrere zulässige Vertragsreferenzen ohne zweite Bindung, ohne unzulässigen Exklusivkonflikt zu umgehen und ohne Vorannahme-Credit; getrennte Offenlegung je Vertrag; Bericht/Besuch/Fund getrennt; Verkauf/Verbrauch/Zerstörung kein Respawn; Revision entfernt nur die Ereignisse des verworfenen Verlaufs. D1a nutzt G-M0; alle ursprünglichen D-Abnahmefälle gelten weiter.

R = muss abgelehnt werden oder darf nichts buchen; G = muss gelingen. Die Etappe steht in Klammern.

| ID | Prüfung | R | G | Art |
|---|---|---|---|---|
| T01 (D1a) | Variabler Platz | Board mit 5 Jagden trotz gültigem variablem Angebot; zweiter Aufruf nur für den Platz | 3+1+1 bzw. 4+1; ungültiges variables Angebot → Ersatzjagd derselben Antwort | Board-Parsing |
| T02 (D1a) | F-Einstieg | Einstiegsjagd fehlt | Einstiegsjagd unter den Jagden | Board-Parsing |
| T03 (D1a) | Anker bei Veröffentlichung | Anker ohne auflösbare Identität; Duplikat eines bekannten Ortes; sichtbares Objekt oder anwesender NPC durch Lesen | reservierte IDs, Ort `unknown` → beim Lesen `reported` | Einheit |
| T04 (D1a) | Offenlegung | verborgener Lokalisierungsort durch Lesen bekannt (D1b) | nur Elterngebiet `reported` | Einheit |
| T05 (D1a) | Unveränderlichkeit | `quest.detail` ändert Ziel, Anker, Stufe, Betrag oder Frist | Notiz bleibt Erzählung | Firewall |
| T06 (D1a) | Nur Ankunft | `REACH` vor Annahme; Ankunft hinter PULSE- oder Fallenhalt; „erreicht“ an anderem Ort derselben Stadt | Ankunft nach Annahme in Eventreihenfolge | Weltanwendung |
| T07 (D1a) | Objektbindung | Bindung außerhalb des Suchbereichs, vor Annahme, ohne `anchor`; gleichnamiges Marktobjekt | Fund im Suchbereich → `object.created` mit reservierter ID, Eigentümer Auftraggeber | Weltanwendung |
| T08 (D1a) | Besitz bei Abgabe | Abgabe nach Weitergabe; stille Übernahme ohne Abgabe | angekündigte Übernahme bei der Abgabe; Behalten möglich | Befehl |
| T09 (D1a) | T1-Beträge | Teilbetrag neu berechnet; Rundung aufwärts | `floor(pay/2)`, `floor(xp/2)` fix bei Veröffentlichung | Einheit |
| T10 (D1a) | Teilabrechnung | automatische Teilzahlung bei möglichem Vollziel; erzählte Teilvergütung | ausdrücklich gewählter Teilabschluss; autorisierte Abgabe bei unmöglichem Vollziel; bloße Aufgabe ohne Zahlung | Befehl |
| T11 (D1a) | Beförderung | Teilabschluss zählt als Vertrag | nur `result: full` zählt; Altverträge unverändert | Einheit |
| T12 (D1a) | Unmöglichkeit | Abschluss nach Vernichtung; Geld- oder Rangstrafe | `quest.impossible`; ohne Teilstufe `failed`; mit Teilstufe einlösbar | Einheit |
| T13 (D1a) | Bericht | Wissen ohne Bezug, Gerücht oder Geheimnis an die Theke | auftragsbezogene `knows`-Fakten an anwesende Thekenpersonen | Einheit |
| T14 (D1a) | Party K1.1 bei T1 | Hälfte-Abrede auf Vollbetrag; Ankerperson erhält Anteil allein wegen Rolle | Hälfte auf gezahlten Betrag; gewöhnliche Anteile `splitPool` | Einheit (User21-Fixture) |
| T15 (D1a) | Revision | Einrastung, Bindung oder Offenlegung bleibt nach Swipe, Regenerate oder Edit | verworfen; Neufalten identisch | Replay, Mock |
| T16 (D1a) | Neue Kampagne | – | Start, Lesen, Annahme, Bergung, Abgabe, Speichern, Laden, Fortsetzen, Revision | Mock-Kampagne |
| T17 (D1a) | Kosten | zusätzlicher Modellaufruf | Promptzuwachs gemessen und im Budget (§5.5) | Messung |
| T18 (D1b) | Identifikation | `FIND` bei bloßer Anwesenheit einer unbekannten Person; Vorwissen ohne Begegnung | Bindung mit Identifikationsbeleg; später identifizierte vorhandene Person | Weltanwendung |
| T19 (D1b) | Kein Erscheinen | Ankerperson anwesend durch Lesen oder Ankunft ohne erzählte Begegnung | Begegnung im Suchbereich | Weltanwendung |
| T20 (D2a) | Übergabe | Empfänger hält Fracht ohne autorisierte Übergabe; Übergabe an andere Person gleicher Rolle | autorisierte Übergabe an Empfänger-ID | Replay |
| T21 (D2a) | Gemeinsame Ankunft | Person kommt allein an; Erzählung lässt sie mitkommen ohne Mitreise | Ankunft mit `with` oder folgendem Mitglied | Weltanwendung |
| T22 (D2b) | N7 | Alpha außerhalb der anrechenbaren Alters-/Levelspanne ausgeschlossen; Abbruch im selben Zug verteilt neu; pauschaler Zählerabzug | Mengenfilter nach Anrechenbarkeit und Reihenfolge | Einheit |
| T23 (D2b) | Leistungsschlüssel | zwei unabhängige nichtexklusive Verträge geben Doppel-XP oder Doppeltat | beide Löhne, einmal XP und Tat | Einheit |
| T24 (D2b) | Taten neutral | `classQuality()` ändert sich durch Taten | identisch mit und ohne Taten | Einheit |
| T25 (D2b) | Folgeaufträge | privater Thread oder geheimer Fakt als Anliegen; Neugenerierung wegen Gerücht | höchstens 1 aus belegtem Gildenwissen, IDs gebunden | Board-Parsing |
| T26 (D3) | Frist mitten im Mehrschrittzug | Frist überschritten, Alaric erst danach am Ort | erfüllt nur bei Anwesenheit im Fristmoment | Einheit |
| T27 (D3) | Erkenntnis | Gerücht (`claim`) oder Ortsbesuch erfüllt `LEARN` | Fakt mit `knows` aus zulässiger Quelle | Einheit |

Vorhandene Mechanikregressionen bleiben bestehen: Jagdzählung, Räumung, Lieferquittung (Altverträge), Partyteilung K1.1, Doppelzahlungsschutz, D9, U1/U2.

## 16. Abhängigkeiten

| Bereich | D braucht | D liefert |
|---|---|---|
| **.277** | technisch abgenommen (`cd5a9536`); GPT-Diffreview und natürliche Bewährung (User22) vor D1a abwarten | – |
| **B** | Paket 1 (U1/U2 Halte) vor D2a-Reisebausteinen; U9-Gerüchte für N10-Quellen (D2b); Gefahrenfenster an Fristen für `GUARD` (D3) | Anker und örtliche Anliegen als belegte Welt; keine PULSE-Chance |
| **C** | Stufe 0/2: gemeinsame Geschichte, Absichten (C5), ein Anlass (C6) für Wiederbegegnung von Geretteten; C2-Notizen getrennt von Haltung | Rettungen und Kontakte als gebuchte Erlebnisse |
| **E** | R-A-Lohnorientierung je Familie, T1 (beschlossen), Gegenstandsränge (E-B3), E-W3 Etagenprofil, spätere Klassenwirkung der Taten | Leistungsschlüssel, Taten, Messdaten zu Nichtkampfeinnahmen |
| **F** | Messung echter Promptgrößen und Antwortlängen des Boards | Messpunkte T17 |
| **G** | bestätigtes O-G1-A: ein gemeinsamer Ankerkern D1a = G-M0, gemeinsame Sichtbarkeits-/Bindungsregeln | vertragsbezogene Ziele und Abrechnung auf stabilen globalen Ankerreferenzen; G-M1/M2/M3 als gesonderte Pakete |

## 17. Bestätigte Detailentscheidungen und GPT-Präzisierungen

**Nutzerentscheidung 30.11.2026:** Alle zwölf GPT-Empfehlungen und vier fachlichen Präzisierungen bestätigt. N1–N14, E-B1–B3, E-K1/K3, E-W3, U1/U2/U4/U9/U12, C2/C4/C5/C6/C11 und ENT-69/70 gelten weiter. Die nachfolgenden Variantenbuchstaben beziehen sich auf den GPT-Gegenreview, nicht auf die ursprüngliche Claude-Variantentabelle. Keine Produktimplementierung beauftragt.

### O1-B – Variabler Boardplatz: Ersatzjagd ohne zusätzlichen Aufruf

Ersatzjagd aus derselben Generatorantwort; wenn auch diese ungültig ist, vier gültige Angebote. Kein zusätzlicher Aufruf für die Quote. [ENT-117](../ideenregister/REGISTER.md#ent-117).
 
### O2-B – Questanker als reservierte Identität

Orte nach .277 im Weltbestand; Personen, Objekte und Einzelkreaturen als reservierte Identität bis zum zulässigen Weltvorgang. Keine vorweggenommene Begegnung oder sichtbarer Fund. Vorhandene Identitäten haben Vorrang. [ENT-118](../ideenregister/REGISTER.md#ent-118).
 
### O3-B – Organisch erweiterbares Suchgebiet

Ab D1b können belegte, ankerbezogene Hinweise den Suchbereich erweitern. Keine neue Zielidentität, keine zwingende Spurenfolge oder Pflichtgespräche. [ENT-119](../ideenregister/REGISTER.md#ent-119).
 
### O4-C – Aufgabe und Teilabrechnung getrennt

Aufgabe allein beendet ohne Abrechnung. Erreichte Teilstufe und Betrag anbieten; ausdrücklich gewählte Abrechnung beendet den Vertrag. Ein klar formulierter kombinierter Wunsch genügt im selben Zug. Bei unmöglichem Vollziel ist die autorisierte Abgabe der erreichten Teilstufe möglich, keine automatische Zahlung durch Weltvorgang. [ENT-120](../ideenregister/REGISTER.md#ent-120).
 
### O5-C – Teilabrechnung nach angenommener Partnervergütung

Gewöhnlich bleibt der vereinbarte Festbetrag bestehen; ausdrücklich vereinbarte Bedingungen (z. B. volle Erfüllung) gelten. Hälftige Beteiligung am tatsächlich erzielten Erlös. Keine neue Vertragsarchitektur oder nachträgliche Kürzung. Bereits entstandene Ansprüche und Zahlungen bleiben. [ENT-121](../ideenregister/REGISTER.md#ent-121).
 
### O6-B – Suchziel auch ohne bekannten Namen

Person kann anhand belegter Beschreibung, Rolle oder eindeutiger Merkmale gesucht werden; stabile interne ID, keine erfundene Namenskenntnis. [ENT-122](../ideenregister/REGISTER.md#ent-122).
 
### O7-A – Leistungsschlüssel mit konkretem Beleg und Leistungsbezug

Konkretes Belegevent statt Tag; dieselbe tatsächliche Leistung höchstens einmal Abenteuer-XP und Tat. Wiederholte Ankunft allein ist keine neue wertvolle Leistung. Zweck, neue Erkenntnis und tatsächliche Handlung entscheiden; bei teilweise überlappenden Mehrzielverträgen nur neue Leistung vergüten, Aufteilung vor Einführung fachlich präzisieren. [ENT-123](../ideenregister/REGISTER.md#ent-123).
 
### O8-A – Zunächst keine Gegenstandsbelohnung bei Teilabschluss

Nur vorab vereinbarte anteilige Münzen und Quest-XP. Gesonderte kleinere Gegenstandsbelohnung später ausdrücklich entscheiden; keine automatische Halbierung oder Ersatzware. [ENT-124](../ideenregister/REGISTER.md#ent-124).
 
### O9-C – Enginegeprüfte und frei ausgestaltete Teilziele

Zulässige Bausteinkombinationen je Familie mit eigenständig wertvollem Teilziel; konkrete Ausgestaltung frei. Keine Pflichtteilstufe oder bloße Wegstrecke als Belohnungsgrund. [ENT-125](../ideenregister/REGISTER.md#ent-125).
 
### O10-C – Ermittlungen zuerst verankert, langfristig auch offen

Erste mechanisch überprüfbare Ermittlungsfamilie D3 mit verankerter Wahrheit (L-1). Langfristig auch hybride oder offene Ursachen aus tatsächlichem Weltgeschehen; gesondert planen und freigeben, kein vorab festgeschriebenes Weltdrehbuch. [ENT-126](../ideenregister/REGISTER.md#ent-126).
 
### O11-B – Gewaltfreie Lösungen nur bei passenden Vertragszielen

Vorab ausgeschriebene überprüfbare Endbedingungen pro geeigneter Vertragsart; keine Umdeutung gewöhnlicher Tötungsaufträge. Konkrete Bedingungen ab D3 fachlich festlegen. [ENT-127](../ideenregister/REGISTER.md#ent-127).
 
### O12-B – Alte Liefer- und Eskortepfade erst nach Bewährung prüfen

Gemeinsame Mechanismen erhalten; Stilllegung nach D2a-Bewährung und gesonderter Entscheidung. Keine vorzeitige Entfernung. [ENT-128](../ideenregister/REGISTER.md#ent-128).
 
### Verbindliche GPT-Präzisierungen für die spätere Implementierung

- **GPT-D-01:** Ziele in Eventreihenfolge vor abhängigen Folgeschritten auswerten, insbesondere Ankunft und Abgabe im selben Zug; kein zusätzlicher Pflichtzug.
- **GPT-D-02:** Verkauf oder momentaner Besitzverlust allein machen einen Auftrag nicht endgültig unmöglich. Rückerwerb bleibt möglich; endgültiger Verlust oder unwiderruflich verletzte Vertragsbedingung ist erforderlich.
- **GPT-D-03:** Tatsächliche freiwillige Mitwirkung bestimmt Ansprüche; keine pauschale Rollensperre für Ankerpersonen.
- **GPT-D-04:** Teilweise überlappende Mehrzielverträge: nur neue tatsächliche Leistungen vergüten, keine Doppel-XP und kein pauschaler vollständiger XP-Verlust. Konkrete Zuordnung vor Freigabe komplexer Mehrzielverträge festlegen, kein allgemeines neues XP-System.

Zusätzliche Abnahme: kombinierte Ankunft/Abgabe, Verkauf mit Rückerwerb gegenüber endgültigem Verlust, freiwillig mitwirkende Ankerperson, teilweise überlappende Mehrzielverträge. Technische Detailparameter bleiben im jeweiligen Paket zu konkretisieren; die bestätigten Richtungen nicht erneut zur Entscheidung stellen.

---

## 18. Risiken und Gegenmaßnahmen

| Risiko | Gegenmaßnahme |
|---|---|
| Erzähler führt Anker nicht als diese Person oder Sache ein | Ankerzeilen nur im Suchbereich; Bindung über spätere Identifikation (§6.3); Korrekturzeile; natürliche Probe nach D1b |
| Generator liefert unpassende Familien | Familienprüfung nach N13; Ersatzjagd; Messung der Ausfallquote |
| Lecks verborgener Information | A2 statt A1; HIDDEN nur für Extractor und Erzähler im Gebiet; Lecktest T03/T19 |
| Boardzeit steigt | kein zweiter Aufruf; Antwortlänge messen (T17); bei Überschreitung Ersatzjagd-Feld streichen (O1) |
| Teilabrechnung unerwartet | Thekenzeile nennt Option und Betrag; nur ausdrückliche Wahl |
| Komplexität in `guild.js` | V2-Module, Altpfade unberührt |

## 19. Kosten und Modellaufrufe

| Stelle | Heute | D1a | D2/D3 |
|---|---|---|---|
| Board-Aufrufe | 1 je Halle/Rang/Tag (+1 Reparatur) | unverändert | unverändert |
| Board-Systemprompt | ca. 2.400–2.550 Tokens | +500–800 | +100–300 (örtliche Anliegen) |
| Erzähler-Block | Vertragsgedächtnis | +30–80 je aktivem v2-Vertrag, Ankerzeile nur im Suchbereich | ähnlich |
| Extractor-Katalog | – | +20–60 nur im Suchbereich | ähnlich |
| zusätzliche Modellaufrufe | – | **keine** | **keine** |

Die Schätzungen beruhen auf Zeichen/4. Gemessen wird am Kandidaten (T17, Forschung F).

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**D1a – Vertrag v2 und bestehende CLEAR-Anbindung:** B4/B5/B6/R1/R2/R5 sind Voraussetzungen, nicht zusätzliche Questfamilien. Den bereits vor D1a zu prüfenden Etagenlebenszyklus B1–B3/B5/R8 nutzen. In §3.3, §8 und §9 gilt: stabiler exklusiver Vertragsschlüssel (Dungeon/Etage) getrennt vom konkreten Räumungsbeleg (tatsächliche Etageninstanz und Eventposition). Globale Zyklusnummer allein ist unzureichend, insbesondere bei zurückgestellter Etage. Dauerhafte auftragsbezogene oder aus Events gefaltete Gutschrift seit Annahme; keine Abhängigkeit von `clears.slice(-24)`. READY-Siegel, Abgabe, Auszahlung und Partyarbeit konsistent; nur ein Abschluss aus active, zulässige Übergänge und idempotente Wiederholung prüfen, keine zweite Datenbank. DQ1-B: Fremdräumung entzieht weder Tagesangebot vor regulärem Tagesablauf noch gewöhnlichen angenommenen Räumungsauftrag; nächster Reset erlaubt eigene Leistung, keine fremden XP/Loot/Questcredits; verständliche Anzeige. Bei früherer B6-Korrektur den Schutz bereits verdienten Credits bereits dort abnehmen; B4 spätestens hier. Befristete zyklusgebundene Sonderverträge bleiben unfreigegeben. Keine automatische Teilabrechnung oder Unmöglichkeit allein wegen fremder Räumung.

**D1a – Board, Anker und Kenntnis:** R1: Vorbereiten/Existenz/Veröffentlichung und tatsächliche Anzeige/legitime Kenntnis trennen. Nicht bestätigte Ankunft darf keine Jagdorte als dem Spieler berichtet bekannt machen. Kombinierte Ankunft, Lesen, Annahme und gegebenenfalls Abgabe nach Eventreihenfolge ohne Pflicht-Continue. R5: Anker-/Auftragsobjekte vor generischem Dungeonreset schützen; tatsächlich verlorene/zerstörte Objekte und N12 bleiben wirksam. Kein frei neu gewürfelter Ersatz. R3: D/E-Schnittstelle für E1/W3-a und separate Jagdvergütung, keine starre Lohnkappe. V3 strukturierte `q.clear`, `q.dungeon`, `q.floor` nach validierter Veröffentlichung lesen; V4 Rücknahme-/Ablaufgrund konsistent, Tagesablauf bleibt.

**D2 – Doppelcredit, Taten, Party:** Zykluswechselnde `slot.ref` nicht als alleinige Exklusivbindung für laufende Dungeonjagden verwenden; stabile Zielbindung fachlich konkretisieren (Art/Population/Etage, tatsächliche Anrechenbarkeit), nicht alle gleichartigen Ziele pauschal zusammenfassen. Annahme, konkrete Leistung und Ende nach Eventposition; stabiler Leistungs-/Tatschlüssel und keine doppelte Vergütung. Partyarbeit an dieselbe Etageninstanz binden, erworbene Ansprüche erhalten (ENT-305/315). Bei Return Stone tatsächliche Trennung/Anwesenheit für BRING beachten, keine automatische Mitreise. V1 nur eindeutig tote Altpfade paketbezogen vereinfachen; ENT-80/128 (alte Liefer-/Eskortepfade erst nach D2a-Bewährung und gesonderter Entscheidung) bleiben maßgeblich. R4/R9 beobachten.

**Zusätzliche Abnahme D1a/D2:** fremde Räumung vor Annahme und nach Annahme, regulärer Tageswechsel, eigener Clear vor mehr als 24 weiteren Clears, danach Fremdräumung und Abgabe genau einmal; deferred Reset mit zwei tatsächlich getrennten Räumungen, korrekten Partyarbeitsbelegen; unbestätigte Hallenankunft, bestätigtes Lesen, verlorener/erhaltener Anker, Revision und Reload. Keine neue Modellabfrage, kein pauschaler Vollhistorienlauf.

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**D1a/D2 – tatsächliche Besitz- und Übergabeevidenz (B1/B8/B13/B15/U1/U2):** Bestehende Quest-/Ankerobjekte und ihre konkrete Identität bei Fund, Aufnahme, Übergabe, Verkauf, Verbrauch und gegebenenfalls Wiedererwerb erhalten. Bedingtes USE an genau den bestätigten vorausgehenden TAKE-Schritt und seine tatsächliche Objekt-ID/Menge binden, nicht beliebigen gleichnamigen Besitz. Keine Nullmenge, kein Material-/Beweisverbrauch ohne tatsächliche Wirkung oder berechtigte Handlung. Zugängliche Leichen: vorhandenen konkreten Gegenstand nur am tatsächlichen erreichbaren Ort und bei legitimer Zugriffsmöglichkeit aufnehmen, keine zusätzliche automatische Beute oder zweite Gutschrift. Gefundener Gegenstand, Besitz, Ankerbindung und tatsächlich erfüllte Zielbedingung bleiben getrennt. R5 des Dungeonreviews/ENT-344–353 unverändert; Ankerobjekt nicht durch generische Resetbereinigung löschen. N12 und GPT-D-02 bleiben: momentaner Besitzverlust allein ist keine endgültige Unmöglichkeit.

**D2 – echte HANDOVER/RECOVER-/Arbeitsbelege:** Eine behauptete Übergabe ist kein mechanischer Besitzwechsel. Richtige Identität, Halter, Menge, Ort, konkrete Zustimmung, Chronologie und Leistungsschlüssel prüfen. Bei einer tatsächlich gewährten Zahlung außerhalb der Gilde (Lohn, Geschenk, Verkauf) die typisierte Meldung mit konkreter Übergabequelle prüfen; Satzwörter allein sind weder Zahlungsbeleg noch Ausschluss. Freie Weltarbeit bleibt keine automatische Privatquest, Gildenvergütung bleibt die vorhandene einmalige mechanische Abgabe, kein doppelter Credit aus Erzählung und Engine. WP2-A schützt freiwilligen Begleiterhandel aus beiden Geldbeständen, nicht neue Parteirollen oder Ansprüche; keine automatische Ausgabe fremder Börsen. WP1-B/Preisgrenzen und bestätigter Bestand in E/Handelsstabilisierung, nicht zweiter Händler-/Questshop. V1/S1/S7/S9: gemeinsame Liefer-/Eskortemechanismen und ENT-80/128 erhalten, alte Pfade erst nach D2a-Bewährung und gesonderter Entscheidung stilllegen.

**Abnahme:** konkrete Anker-ID trotz Namensgleichheit, Menge/Teilung/Verkauf mit Rückerwerb, tatsächliche Übergabe an richtige Person, gescheiterte Übernahme ohne nachfolgenden Verbrauch, Objekt auf erreichbarer/unerreichbarer Leiche, Zahlung und bereits gebuchte Gilden-/Handelsvergütung, Revision/Reload. Keine Erweiterung der Vertragsfamilien durch diesen Nachtrag; E/F/G-Schutzfälle wiederverwenden.
