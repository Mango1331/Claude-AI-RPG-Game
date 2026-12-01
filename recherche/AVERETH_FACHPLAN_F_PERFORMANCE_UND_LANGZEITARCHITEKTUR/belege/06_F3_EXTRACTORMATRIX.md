# F3 · Extractor-Effizienz – Kandidatenmatrix (Arbeitsgrundlage Fachplan F)

**Herkunft:** Arbeitsanlage zu [Fachplan F](../../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), erstellt als lesende Codekarte; die tragenden Aussagen wurden für den Plan im Code gegengelesen. Worktrees: `git worktree add --detach <p279> 8ccd337b` bzw. `<p277> cd5a9536`; Langlauf-Momentaufnahmen mit `kampagnen_regie.mjs` aus [Forschung F](../../AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/README.md) neu erzeugen (`<runs>`).

**Produktbasis:** .279 im Bau, eingefrorener Commit `8ccd337b` (Paketversion noch `4.3.0-c.6.6.278`, `EXTRACTOR_VERSION` `extract-5.29`, Deltavokabular `delta-1.18`). Vergleich: .277 `cd5a9536` (`delta-1.16`). Pfade relativ zu `avereth-engine/`.
**Arbeitsweise:** nur gelesen; keine Modellaufrufe, keine bezahlten Requests, kein Produkt- oder Worktree-Schreibzugriff. Eigene Proben liegen in `werkzeuge/` (`nullprobe.mjs`, `nullprobe2.mjs`, `tiercost.mjs`, `editprobe.mjs`).
**Kennzeichnung:** **[C]** Code mit Datei:Zeile · **[M]** eigene Offline-Messung dieser Arbeit · **[V]** Vorbericht Forschung F §4 (Korpus 1.082 Antworten) · **[V-JSON]** Rohdaten des Vorberichts `rohdaten/extractor_korpus_zusammenfassung.json` (Zeichen am normalisierten `extraction.raw`, also obere Schranken) · **[S]** Schluss/Bewertung.

---

## 0. Kernbefunde

1. **Die Nullfeld-Zahlen des Vorberichts messen die Normalisierung, nicht das Modell.** [C] Der Parser füllt jedes fehlende nullable Feld und `scene` auf (`src/v4/extract.js:337-338`, `:370`); gespeichert wird `parsed.value` (`src/v4/runtime.js:1325`). `x_korpus.py` und `x_gegenprobe_kompakt.mjs:33-35` lesen dieses `extraction.raw`. [M] In den physischen ST-Antworten liegen Nullfelder bei **4,1 %** (User22, 24 Antworten, 760 von 18.354 Inhaltszeichen) bzw. **3,9 %** (User21, 30 Antworten), `"scene": null` kommt **0-mal** vor; nur 1 von 92 (U22) bzw. 1 von 127 (U21) Deltas trägt überhaupt `scene`. Erwartbar sind damit ≈ 30 Zeichen ≈ 7–8 Ausgabetokens je Aufruf (≈ 0,4 s bei 53 ms/Token), nicht 1,5–2 s.
2. **Fehlender Schlüssel ist nicht überall gleich null.** [C/M] Bei `offer.lines[].service`, bei `parent` in `{"new": …}`-Ortsreferenzen und bei `expected.approach.standpoint` / `expected.sell.price_cp` kostet ein weggelassenes Nullfeld das ganze Delta bzw. die ganze Antwort auf den Schritt. Die heutige Erlaubnis „Fields shown with |null may be omitted" (`extract.js:155`) ist dort falsch. Eine verschärfte Weglass-Anweisung ohne Parserangleichung würde Angebote, Ankünfte und neue Orte verlieren.
3. **`quest.ready` und QUEST OUTCOME CHECK sind in aktuellen Kampagnen fast ganz mechanisch überholt.** [C] Pfad C mit Regelsatz ≥ 2 erzeugt Boards nur im Profil `count_hunt_clear` (`src/v4/runtime.js:780`, `src/v4/guild.js:25`). Neue Kampagnen starten mit Regelsatz 2 (`content/campaign_start.json`); `deliveryRuleset` ist `rulesetOf` (`guild.js:6`, `src/content.js:110-112`). Neue Verträge sind dann Zählverträge mit `count_rule: 'killed'` (`guild.js:1301-1308`) oder Ebenenräumungen (`guild.js:763-769`); Lieferungen und Eskorten entstehen nicht neu (`guild.js:720-723`, `:761`, `:771`). Für beide Arten entscheidet `contractReady` ohne `q.ready` (`guild.js:509-518`), und `alternative` wird bei `count_rule` abgelehnt (`src/v4/world.js:2735`). Drei Nebenwirkungen hängen trotzdem an X' `quest.ready` und müssen ersetzt werden: die Erzählerkorrektur bei erzählter Übererfüllung (`world.js:2735-2739`), die Altanzeige „QUEST READY FOR TURN-IN" (`src/display.js:162-164`) und die Vestierung von Partyhonoraren zum Bereitzeitpunkt (`world.js:2774-2780`).
4. **Bei den situativen Vokabularen ist nur `position` in Kampfrunden ein sauberer Fall.** [C] Die Position eines Kombattanten in aktiver Begegnung wird immer verworfen, ohne Korrektur (`src/delta.js:484`). `hostile` (`attack_commitment`), `offer` (Preisbeleg), `party` (Sprecherbeleg, neu `party_share`) und `coin.gift` außerhalb einer Abgabe hängen an der Prosa oder erzeugen Erzählerkorrekturen. X' Delta ist dort das einzige Signal → nicht kürzen (GPT-F-07 / ENT-268).
5. **.279 verschiebt Annahmegrenzen.** [C] K1 liest zwei Formfehler als gemeint (`extract.js:595-608`) und ersetzt das Namensquellenmodell (`world.js:1891-1911`, `delta.js:584-587`). K2 bringt die neue Ablehnung `party_share` mit Korrektur und Turnkarten-Hinweis (`world.js:1946-1948`, `src/ui/model/turn_changes.js:213-214`) und Vornamen als Sprecherbeleg (`src/party.js:30-37`). Dazu kommen K5.2, die Rede vor dem Weggehen (`world.js:1995-2000`), und K6, die neue Ablehnung `road_halt` mit Korrektur (`world.js:1458-1473`). Historische Verwurfszahlen für `party`, `learn`, `arrive` und `thread` sind damit nicht mehr 1:1 übertragbar.
6. **Cache-Präfix.** [M] Der X-Systemprompt .279 hat 55.385 Zeichen (.277: ≈ 53.900): Regeln bis Offset 21.153, Formatregeln bis 29.485, danach das Deltavokabular. Er hängt nur vom Build und vom kampagnenweiten Schalter „private Quests" ab (`worldVocab`, `extract.js:25-38`; `runtime.js:1162`). Jede situative Kürzung *im Vokabular* gabelt den Präfix ab dem ersten entfernten Typ, also bei party (53,3 %), offer (73,6 %), coin.gift (76,8 %), quest.ready (80,7 %), hostile (82,7 %) oder position (83,5 %). Hinweise *am Ende der Nutzernachricht* (wie heute der QUEST OUTCOME CHECK, `extract.js:229`) berühren keinen Präfix.

---

## 1. Messgrundlage und Korrekturen am Vorbericht

| Größe | Vorbericht [V] | Nachprüfung .279 | Beleg |
|---|---|---|---|
| Nullfelder in der X-Ausgabe | 11,7 % (Korpus), 15,4 % (User22) | physisch 4,1 % (U22), 3,9 % (U21); im Engine-Fixture der 24 U22-Originalantworten 3,8 %. Nachrechnung für den Plan mit `werkzeuge/nullfelder_physisch.py` (Zählung über die einzeilige Neuserialisierung): U22 3,8 %, U21 4,1 %, `scene: null` 0 → Spanne **3,8–4,1 %** | [M] `werkzeuge/nullfelder_physisch.py` über `st_log_parse.py`-Ausgaben der ST-Logs User21/22 (Forschung F, nicht eingecheckt), `tests/v4/fixtures/user22_277_extractor_answers.json` |
| `"scene": null` | 4,6 % der Ausgabezeichen | 0 Zeichen; Delta-`scene` 1/92 bzw. 1/127; oberes `scene` 4/24 Antworten (nie null) | [M] |
| Ursache der Abweichung | – | Messung auf `extraction.raw` = normalisierte Antwort (`runtime.js:1325`; Auffüllung `extract.js:337-338`, `:370`) | [C] |
| Ausgabe je Aufruf (U22) | 765 Zeichen JSON | bestätigt (18.354/24, physisch) | [M] |
| Leerraum im physischen JSON | – | 922 Zeichen = 5,0 % (U22, einzeilige Neuserialisierung) | [M] |
| Verworfene Deltas 19,6 % | normalisiert gemessen | obere Schranke; verworfene `party`-Deltas tragen bis zu 15 nachgefüllte Nullfelder (party hat 16 nullable Felder, `content/deltas.json`) | [C/S] |
| `quest.ready` Kampf 58 (44 angenommen), 57 Räumung | wirkungslos | Annahme ≠ Wirkung: `contractReady` liest `q.ready` bei Räumung/Zählung nicht (`guild.js:509-518`) | [V/C] |
| `hostile` 49 „außerhalb Gefahrenfenster" | Regel `attack_commitment` | `attack_commitment` ist die **Belegprüfung innerhalb** des erlaubten Fensters (`world.js:723-745`), nicht die Fensterregel (`pulse`/`road`, `world.js:700-722`) | [C] |
| party 86 „needs words from the identified speaker" | offen (U22-R3) | .279 K2.3 akzeptiert eindeutige Vornamen-Tags (`party.js:30-37`); ein Teil der 86 wäre heute angenommen | [C/S], Neumessung nötig |

---

## 2. Kandidatenmatrix

Spalten wie beauftragt. „Korrektur" bedeutet: Die Ablehnung schreibt einen Hinweis in den nächsten Engine-Block an den Erzähler (`corrections`) und/oder eine Systemzeile bzw. Turnkarten-Notiz an den Spieler.

### 2.1 Kandidat 1 – Räumungs-/Zähl-`quest.ready` und QUEST OUTCOME CHECK

| Kandidat | Heutige Zuständigkeit (wer entscheidet) | Was X ausgibt; Parser/Firewall | Mögliche semantische Verluste | Wechselwirkung Firewall | Cache-Präfix | Erwarteter Nutzen | Erforderliche Abnahme |
|---|---|---|---|---|---|---|---|
| **1a `quest.ready` bei Ebenenräumung** | Engine allein: `contractReady` → `clearDone` (`guild.js:509-511`, `src/v4/living.js:840`); Räumung bucht `dungeon.cleared` und vestiert (`living.js:758-776`, `:774`); Abgabe `completeContract` (`guild.js:558-587`) [C] | Regel 30 im Systemprompt (`content/deltas.json` rules[30]: „you MUST emit quest.ready") und QUEST OUTCOME CHECK am Nutzerende (`extract.js:229`) fordern es. Firewall lässt durch (`src/v4/firewall.js:300-303`). World: nicht geräumt → Ablehnung `dungeon_clear` **ohne** Korrektur (`world.js:2711-2715`); geräumt → Ereignis `quest.ready` (`world.js:2773`) → `q.ready`, `ready_note`, Notiz (`src/v4/domain.js:293-301`) [C] | Mechanisch keine [C]. Es entfällt die Altanzeige „QUEST READY FOR TURN-IN" (`display.js:162-164`). Hub, Turnkarte und Vertragsschein lesen `contractReady` (`src/ui/model/panes.js:34-39`, `turn_changes.js:155-157`, `guild.js:490-497` via `world.js:2529`) [C]. Es entfällt auch `ready_note` als Erzählnotiz; `readyText` nennt dann „he cleared the level" (`guild.js:360`) [S: gering] | Keine Firewall-Änderung; nur der World-Verwurf `dungeon_clear` (Audit) entfällt | Regel 30 steht bei Offset 13.603 (24,6 %). Eine Neufassung wirkt einmal je Build. Der QOC am Nutzerende hat keine Präfixwirkung. **Nicht** je Zug variieren [S] | [V] 57/58 Kampf-`quest.ready` betrafen Räumungen; [V-JSON] quest.ready gesamt 0,62 % der (normalisierten) Ausgabezeichen verworfen, dazu angenommene ohne Wirkung. Kleine Ausgabeersparnis in Räumungs-Kampfrunden [S] | Replay mit klassifizierten Differenzen (`tools/replay/replay.mjs --check … --accepted`). `tests/v4/planner_c6.test.js:551` pinnt den QOC-Text. `tools/bench_extract.mjs` erkennt den Abschnitt `QUEST OUTCOME CHECK:` als Antwortende (`extractorRequests`). Altanzeige aus dem `contractReady`-Übergang erzeugen (wie `turn_changes.js:155-157`). A/B (F-N5) nur bei Regeltextänderung |
| **1b `quest.ready` bei Zählvertrag (`count_rule`) inkl. `alternative`** | Engine-Zählung `countShort` (`guild.js:512-518`). `alternative` ist bei `count_rule` wirkungslos und wird abgelehnt (`world.js:2733-2740`). Der Katalog zeigt „fixed count rule … no narrative second condition or substitute" und die Engine-Zählung (`src/v4/catalog.js:173`, `:177`) [C] | Wie 1a. Zählung erfüllt → angenommen, `quest.ready`-Ereignis, im Partyfall `grant('quest.earned')` und `vestQuest` (`world.js:2774-2780`). Zählung kurz → Ablehnung `quest_count` **mit** Erzählerkorrektur „This fixed hunt requires its published engine count …" (`world.js:2735-2739`) [C] | (i) **Korrektur bei erzählter Übererfüllung** fällt weg (Erzähler meldet Erfolg trotz Unterzählung) → Driftgefahr [S: mittel]. Ersatz durch die Engine: `readyText` zeigt NOT READY heute nur bei gesetztem `q.ready` (`guild.js:363`). (ii) Vestierung zum Bereitzeitpunkt: Die Engine vestiert auch beim Verlassen (`party.js:442`, `src/v4/party_actions.js:93-96`) und bei der Abgabe (`src/party_rewards.js:88-89`). Kein Geldverlust [C], aber ein anderer Zeitpunkt [S]. (iii) Altanzeige wie 1a | Keine | wie 1a | Kleine Ausgabeersparnis in Jagd-Kampfrunden. Korpusanteil nicht getrennt ausgewiesen ([V]: 1 von 58 Kampf-quest.ready war keine Räumung) | Wie 1a, zusätzlich: Test „Unterzählung als Erfolg erzählt → Engine-Korrektur bleibt"; Regression der Partyvestierung (`party_rewards`, `tests/v4/k279_party.test.js`-Familie) |
| **1c `quest.ready` für alle übrigen Vertragsarten** (übernommene Lieferungen, ältere Board-Verträge ohne `count_rule`/Räumung, Eskorte, private Arbeit) | Story-Ergebnis: Modus `story_outcome` braucht `q.ready` (`guild.js:546-548`). Zählung ohne `count_rule`: `alternative` ist das einzige Signal (`guild.js:532`, `:549-551`). Lieferung ab Regelsatz 2: `confirmDelivery` aus `finishReady` (`world.js:2696-2702`); `q.ready` beendet Reisen (`catalog.js:264`, `:293`). Eskorte: Regel 31 und `world.js:2741-2758` [C] | X' Delta ist das **einzige** Signal für erzählte Ziele, `alternative` und Eskorte-Absprachen | hoch → **beibehalten** [S] | – | – | Neu-Kampagnen erzeugen solche Verträge nicht (`guild.js:720-723`, `:761`, `:771`); private Quests sind aus (`extract.js:25-38`) [C] | Eine Bedingung „QOC nur für storyentschiedene Verträge" muss diese Arten weiter erreichen: Unit-Test je `contractReady`-Modus |
| **1d QUEST OUTCOME CHECK selbst** | Wird immer angehängt (`extract.js:229`), auch ohne storyentschiedenen Vertrag. Regel 30 verlangt `quest.ready` für **jeden** aktiven Vertrag [C] | ≈ 318 Zeichen Nutzer-Eingabe je Aufruf [M] | Keine, wenn die Bedingung 1c abdeckt [S] | – | Variation am Nutzerende: keine Präfixwirkung. Regel 30 einmal je Build auf „contracts judged by story outcome in the CATALOG" einschränken | −318 Zeichen Eingabe je Aufruf ohne Storyvertrag [M]. Hauptnutzen: weniger `quest.ready`-Ausgabe und weniger Abwägung [S, unbelegt] | wie 1a. Vorschlag [S]: QOC nur anhängen, wenn ein aktiver Vertrag einen anderen `contractReady`-Modus als `dungeon_clear`, `engine_count` oder Lieferprüfung hat; diese Verträge namentlich nennen |

### 2.2 Kandidat 2 – Bedeutungslose Nullfelder (inkl. `"scene": null`)

| Kandidat | Heutige Zuständigkeit | Was X ausgibt; Parser/Firewall | Mögliche semantische Verluste | Wechselwirkung Firewall | Cache-Präfix | Erwarteter Nutzen | Erforderliche Abnahme |
|---|---|---|---|---|---|---|---|
| **2a Nullfelder auf Delta-Oberebene und `scene`** | Parser: fehlende nullable Felder → null (`extract.js:338`), `scene` je Delta und oben (`:337`, `:370`). Nach der Validierung werden gelöscht: arrive `evidence/after`, thread `recall_at/player_words`, creature.new `across`, `individual_rank` (`:674`, `:692-702`). Weglassen ist heute schon **erlaubt**: FORMAT_RULES[0] (`extract.js:155`), `EXTRACT_PLAIN_FORMAT` (`:215`). Experimentelle Option `COMPACT` (`:277`, angehängt in `runtime.js:1217-1219`; Schalter `index.js:41`, `:351`, `:851`, Standard aus) [C] | Physisch 3,8–4,1 % Nullfeld-Zeichen, 0 `scene: null` [M]. Probe: party, hostile, position, thread, quest.ready und bid sind ohne Nullfelder gültig [M] | Auf der Oberebene keine [M]. Gespeichertes `extraction.raw` bleibt normalisiert (Auswertungen müssen physische Logs nutzen) | keine (Parser vor Firewall) | Formulierung einmalig je Build im Systemprompt (FORMAT_RULES / Formatsatz am Ende) bzw. je Schalterstellung (`COMPACT`) | ≈ 30 Zeichen ≈ 7–8 Tokens je Aufruf ≈ 0,4 s (Featherless, 53 ms/Token) [M/S]. Der Vorbericht nannte ≈ 1,5–2 s: nicht haltbar | Gegenprobe auf **physischen** Antworten, nicht auf `extraction.raw`. Parser-Unit-Tests „fehlend = null" je Delta-Typ (`tests/unit/v4_extract.test.js`). A/B nur gebündelt mit anderen Kürzungen (F-N5) |
| **2b Verschachtelte nullable Felder**: `offer.lines[].service`, `parent` in Ortsreferenzen, `expected.approach.standpoint`, `expected.sell.price_cp` | Das Schema verlangt jeden Schlüssel (`src/v4/schema.js:10-11`). Der Normalisierer füllt bei Angebotszeilen `said/effect/teaches/equipment/base/quality/phase/condition/pricing` (`extract.js:356-363`), **nicht** `service`. Ortsreferenz `placeRef` (`extract.js:45-50`) ohne Auffüllung von `parent`. `EXPECTED_SHAPES` (`extract.js:92-107`) ohne Auffüllung außer `desk` (`:637-640`); `go.at/with/met` wird nur geprüft, wenn vorhanden (`:95-99`, `:636`) [C] | Fehlt `service` → ganzes `offer` verworfen, **ohne Reparatur**, wenn der Rest gültig ist (`extract.js:675-690`; `runtime.js:1240`) [M]. Fehlt `parent` → `arrive`, `person.new` (at) und `place.reported` verworfen [M]. Fehlt `standpoint`/`price_cp` → Schritt unbeantwortet → Reparaturaufruf bzw. „treats it as not done" (`runtime.js:1240-1247`, `:1321`) [M/C] | **hoch** bei einer Weglass-Anweisung: Angebote, Ankünfte, neue Orte [S]. Heute latent, weil FORMAT_RULES[0] das Weglassen erlaubt und der Angebotszeilentext `service` nullable zeigt (`extract.js:168`) | keine | Eine Parserkorrektur hat keine Promptwirkung. Präzisierter Prompttext wirkt einmalig | Fehlervermeidung (Robustheit), keine Ersparnis | **Vor** jeder Nullfeld-Anweisung `service` und `parent` auffüllen (oder die Anweisung wie `COMPACT` auf „Delta-Oberebene" begrenzen). Unit-Tests je Feld; Replay unverändert |

### 2.3 Kandidat 3 – Situative Deltavokabulare

| Kandidat | Heutige Zuständigkeit | Was X ausgibt; Parser/Firewall | Mögliche semantische Verluste | Wechselwirkung Firewall | Cache-Präfix | Erwarteter Nutzen | Erforderliche Abnahme |
|---|---|---|---|---|---|---|---|
| **3a `position` während Kampf** | Engine-Geometrie: `delta.js:484` verwirft Positionen von Kombattanten der aktiven Begegnung („engine-owned during ACTIVE combat"). Die Aktionszeile der Kampfrunde sagt schon „the engine resolved this round (attacks, damage, movement)" (`runtime.js:1142`) [C] | [V] 62 `position` in Kampfrunden, 3 angenommen. Ablehnung `world_rule` ohne Korrektur (`world.js:754-759`) | Positionen von Nichtkombattanten (Zuschauer, Gefangene; die 3 angenommenen). `bringIn` bekannter Abwesender (`delta.js:488`). **Startbänder in der Antwort, in der der Kampf beginnt**, bleiben nötig → Kriterium „Begegnung zu Zugbeginn aktiv" (`state.encounter` bzw. `o.kind==='combat'` in `extractionRequest`, `runtime.js:1127-1160`) [C/S] | Keine; die World-Regel bleibt als Netz | Als Vokabularfilter: Gabel ab Offset 46.238 (83,5 %), zwei Präfixvarianten (Kampf / sonst). Als Hinweis an der COMBAT-Zeile (Nutzerteil): keine Präfixwirkung, der Typ bleibt im Schema [S] | [V] 127 Ablehnungen `world_rule`; [V-JSON] 1,32 % der normalisierten Ausgabezeichen; in Kampfrunden 59 von 62 position-Deltas ohne Wirkung | Replay mit klassifizierten Differenzen (weniger `delta.rejected`). Test „Startband bei Kampfbeginn in derselben Antwort" unverändert. A/B: semantische Vollständigkeit der übrigen Kampfdeltas (fact, memory, object.new, attitude, leave) |
| **3b `coin.gift` als Gildenzahlung** | Firewall `guild_payout` (`firewall.js:230-242`): Geber Gilde → immer Ablehnung **mit** Korrektur; Belohnungsmuster (aktiver Vertrag + Lohnwort + gleiche Summe oder Auftraggeber) ebenso. Ausgezahlt wird nur in `completeContract` (`guild.js:567-572`) [C] | [V] 15 Ablehnungen; [V-JSON] 17 coin.gift, 1 angenommen, 0,56 % Zeichen. In Abgabezügen erzählt der Erzähler die Auszahlung, X meldet sie, die Korrektur „no other payment by the Guild was booked" ist dann redundant [C/S] | Außerhalb einer Abgabe ist die Ablehnung ein **Schutzsignal** gegen erfundene Gildenzahlungen (Korrektur an den Erzähler) → nicht kürzen. Nur im Abgabezug (`o.booked.turnIns`; Firewall-Kontext `booked`, `firewall.js:192-194`) und nur für Geber = Gilde verlustfrei; ein Auftraggeberbonus (`CLIENT_BONUS`, `firewall.js:68`) muss bleiben [C/S] | unverändert (ENT-260) | Hinweis im Nutzerende des Abgabezugs: keine Präfixwirkung. Vokabularfilter ungeeignet, weil der Typ für Geschenke gebraucht wird | gering (nur Abgabezüge) | Replay. Tests: Abgabe mit erzählter Auszahlung und Auftraggeberbonus; erfundene Gildenzahlung außerhalb der Abgabe → Korrektur bleibt |
| **3c `hostile` außerhalb eines offenen Gefahrenfensters** | World Envelope `envelopeAllows` (`world.js:694-752`). PULSE-Fenster gilt nur für in der Antwort Eingeführte (`:700-714`, Regeln `pulse`/`road`, je mit Korrektur). Ruhige Straße im Altpfad (`:715-722`). Temperament/Provokation `mayOpenFight` (`src/v4/envelope.js:56-68`; Regel `envelope` mit Korrektur, `world.js:747-750`). Prosabeleg `attackCommitted` (`:739-744`, Regel `attack_commitment` mit Korrektur) [C] | [V] 49 Ablehnungen `attack_commitment` (also Prosabeleg, nicht Fenster); [V-JSON] 37 hostile, 6 angenommen, 0,63 % | **hoch**: Jede Ablehnung erzeugt eine Erzählerkorrektur („has not committed an attack … no attack or damage was booked"; „did not attack Alaric … no fight started"). X' Delta ist das einzige Signal, dass die Erzählung einen Angriff behauptet [C]. Strukturell vorab entscheidbar ist nur das Fenster für Neu-Eingeführte (`auth.pulse`, `world.js:539`) | unverändert | – | Verlust überwiegt | **Nicht umsetzen** [S] |
| **3d `party`-Entscheidungen** | `partyDecision` (`party.js:263-450`) via World (`world.js:1941-1950`): Partner anwesend (`party.js:266`), Sprecherbeleg (`:269`, `evidenceOf`; .279 `nameOf` `:30-37`), Angebot/Annahme (`:277-310`), .279 `party_share` (`:278-279`, `:301-302`). Die Einladung durch den Spieler entscheidet ein eigener Aufruf `party_decision` (`runtime.js:457-464`). Altkampagne: immer „Unsupported campaign." (`world.js:1943`, `:1948`) [C] | [V-JSON] 97 party, 14 angenommen, 4,17 % (größter Verwurfsposten, normalisiert stark aufgebläht). [V] 86 × „The decision needs words from the identified speaker" | **hoch**: einziges Signal für NPC-Angebote, Annahmen in Prosa, wait/follow/leave, coordinate. .279 `party_share` erzeugt eine PARTY DISCUSSION-Korrektur und eine Turnkarten-Notiz (`world.js:1947`, `turn_changes.js:213-214`). K2.3 macht einen Teil der 86 annehmbar [C]. Strukturell immer abgelehnt nur: Altkampagne; kein lebender NPC anwesend oder eingeführt; `equip/use` im Kampf (`party.js:348`); Entscheidung im selben Zug schon über `party_decision` gebucht (`party.js:300`) [C/S] | – | – | erst nach Fachentscheidung (Vorbericht §4.4 Nr. 3) | Neumessung der party-Ablehnungen auf .279 (Korpus-Replay) vor jeder Kürzung |
| **3e `offer` ohne Preisbeleg** | `offerLines` (`world.js:3864-3966`): Ein Preis zählt nur, wenn die eigenen Worte ihn tragen (`priceEvidence`, `dealTerms`). Fehlt er → Ablehnung `offer` „a price the reply does not name" + Korrektur + Systemzeile `PRICE OPEN` + PRICE-CONTRACT-Korrektur (`:3959-3966`; `priceOpen` `:4094-4099`) [C] | [V] 20 Ablehnungen; [V-JSON] 55 offer, 30 angenommen, 2,53 % | **hoch**: Die Ablehnung löst die Preisklärung aus (Spieler- und Erzählerhinweis). X kann vorher nicht wissen, ob der Beleg verifiziert [C] | `guild_canon_price` (`firewall.js:223-229`) unverändert | – | – | **Nicht umsetzen** [S] |
| **3f Weitere strukturell immer abgelehnte Fälle** | siehe Tabelle 2.4 | | | | | | |

### 2.4 Kandidat 3f – Übersicht: in einer Situation stets abgelehnt

| Delta | Situation | Vor X entscheidbar? | Regel / Stelle [C] | Korrektur? | Bewertung [S] |
|---|---|---|---|---|---|
| `arrive` | Begegnung aktiv | ja (`state.encounter`) | `world.js:1451` (`combat`) | nein (nur Reiseprotokoll) | schwacher Kandidat (Korpus: 0 arrive in Kampfrunden) |
| `arrive` | ohne GO, Roaming, Fortsetzung oder erzählte erzwungene Verlegung | nein (`forced_by`, Fortsetzung) | Firewall `no_go` `firewall.js:426-436`; STAY-Korrektur `world.js:477-482` | ja | behalten |
| `arrive` | jenseits eines PULSE-Halts (**neu .279 K6**) | ja (`go.halt`) | `world.js:1458-1473` (`road_halt`) | ja | behalten (Korrektur nötig) |
| `quest.close` `completed` | Gildenvertrag | ja | `firewall.js:304-310` | ja (wenn aktiv) | in Neu-Kampagnen ist nur `failed` sinnvoll → kampagnenweite Enum-Einschränkung möglich (wie `worldVocab`) |
| `quest.offer` | private Quests aus | ja | bereits aus dem Vokabular entfernt: `extract.js:25-38` | – | **Präzedenz** für kampagnenweite (nicht zugweise) Vokabulare |
| `recover` (pc) | ohne Rast/Leistung bzw. Erholung schon gebucht | ja (`auth.rest`, `auth.recovered`) | `world.js:2101-2103` (`recover`, `engine_recovery`) | nein | schwacher Kandidat |
| `leave` / `aware` ≠ aware | Kombattant in aktiver Begegnung | ja | `delta.js:477`, `:500` | nein | mit 3a bündeln |
| `coin.gift` | Geber ist Partymitglied | nein (Geber erst aus X) | `world.js:2138` (`party_custody`) | nein | Regeltext statt Vokabular |
| `party` accept | im Zug schon per `party_decision` gebucht | ja | `party.js:300` | nein | Hinweis im Nutzerende denkbar |
| `listing.gone` | Antwort, die das Board erstmals zeigt | ja | `world.js:2232-2239` | ja | Regel 9 existiert; behalten |

### 2.5 Kandidat 4 – Spätere Modellvarianten: betroffene Codestellen

| Bereich | Stelle [C] | Betroffen, wenn … |
|---|---|---|
| Promptaufbau | `extract.js:193-231` (Formatregeln, System, Nutzer); `worldVocab` `:25-38` | Jede Modellvariante mit eigenem Prompttext bekommt einen eigenen Präfix |
| Strict-kompatibler Schemadialekt | `schema.js:4-7`, `:10-11`, `:23-28`, `strictProblems` `:69-84` | Natives Structured Output (strict) verlangt **alle** Schlüssel → widerspricht Kandidat 2a. Dann entfällt 2a, 2b wird gegenstandslos |
| Hülle und Reasoning | `readDeltaEnvelope` `extract.js:526-570` (`<think>`, Codezaun, konkurrierende `deltas`); `src/v4/json.js` | anderes Ausgabeformat oder sichtbares Reasoning |
| Weiche Formfehler (auf GLM geeicht) | `normalizeSoftFields`/`formOnly`/`softSeq` `extract.js:323-416`; `readAsMeant` `:595-608` | Ein neues Modell macht andere Fehler → neuer Korpus **physischer** Antworten nötig |
| Reparaturpolitik | `runtime.js:1215-1264` (≤ 3 Aufrufe, nach 2 ungültigen Ende); `repairForm` `extract.js:240-275`; Leerantwort `:286-291` | Kleinere Modelle mit mehr Reparaturen |
| Aufrufparameter | `runtime.js:66-72` (extract 0,1 / 4.000 Tokens), Recovery 6.000 (`:1262`); `index.js:277-296` (custom endpoint, `stream:false`, Body-Zusätze aus dem ST-Preset, etwa `reasoning_effort`) | Budget oder Reasoning je Modell |
| Versionen und Archive | `EXTRACTOR_VERSION` `extract.js:40`; `content/deltas.json` `version`; Record `extraction.version` (`runtime.js:1325`) | Vergleichbarkeit von Läufen |
| Replay-Wandler | `tools/replay/contract_c.mjs`, `contract_f.mjs` | Eine Vokabularänderung braucht einen Wandler oder akzeptierte Differenzen |
| A/B-Werkzeuge | `tools/bench_extract.mjs` (A0/A/C, B = `COMPACT`), `bench_extract_compact.mjs`, `bench_extract_archive.mjs`, `bench_extract_expectations.mjs`; `tests/v4/bench_extract_revision.test.js` | Grundlage des F-N5-A/B; die Abschnittserkennung hängt am QOC-Text |
| Präfix/Token | `tools/st_live/prompt_prefix_smoke.mjs`, `prefix_tokens.py` (gepinnter Tokenizer) | Nachweis stabiler Präfixe je Variante |

---

## 3. Behandelt der Nullfeld-Pfad fehlende Schlüssel genau wie null?

**Antwort [C/M]: nur auf der Oberebene jedes Delta-Typs, nicht überall.** Normalisierer: `normalizeSoftFields` (`extract.js:323-371`) und `formOnly` (`:383-392`), danach `readAsMeant` (`:595-608`), Validierung (`:665-690`), Nachbereinigung (`:692-702`). Aufruf: `parseExtraction` (`:609-613`).

| Stelle | fehlend | null | gleich? | Beleg |
|---|---|---|---|---|
| jedes nullable Oberfeld aller 38 Typen (`content/deltas.json`, `nullable: true`) | → null | null | **ja** | `extract.js:338` [C]; Probe party/hostile/position/thread/quest.ready/bid gültig [M] |
| `scene` je Delta / oben; `expected` oben | → null / `{}` | null | **ja** | `extract.js:337`, `:370` |
| arrive `evidence`, `after` | → null, nach Validierung gelöscht | gelöscht | **ja** (auch Nicht-Strings → null) | `:339-341`, `:692-695` |
| thread `recall_at`, `player_words`; creature.new `across`; `individual_rank` | → null → gelöscht | gelöscht | **ja** | `:674`, `:696-702` |
| person.new/creature.new `desc`, memory `who` (nicht nullable) | → `[]` | → `[]` | **ja** | `:343`, `:348`, `:351`, `:390-391` |
| creature.new `count` (nicht nullable) | → 1 | **Fehler** (Delta verworfen) | **nein** (fehlend milder) | `:349`; Probe [M] |
| creature.new `anchor` (Pflicht) | Fehler; Sonderfall Schwellen-Sichtung füllt nur bei **fehlendem** Schlüssel (`!Object.hasOwn`) | Fehler | nein (Sonderfall) | `:656-664` |
| `offer.lines[].said/effect/teaches/equipment/base/quality/phase/condition/pricing` | → null | null | **ja** | `:356-363` |
| `offer.lines[].service` | **Fehler → ganzes offer verworfen** | null gültig | **nein** | Probe [M]; Lücke in `:363` |
| `teaches.fn/tags/aspects`; `pricing`/`money` `currency_quote` (bei vorhandenem `quote`) | → null | null | **ja** | `softTeaches` `:299`, `softWords` `:315-321` |
| `{"new": {"name","kind","parent"}}` in arrive / person.new.at / place.reported / verschachteltem parent | **Fehler → Delta verworfen** | null gültig | **nein** | Probe [M]; `placeRef` `:45-50` |
| `expected.approach.standpoint`, `expected.sell.price_cp` | **Schritt unvollständig → Reparatur** | null gültig | **nein** | Probe [M]; `EXPECTED_SHAPES` `:101`, `:106` |
| `expected.desk.handled_by` | → null | null | **ja** | `:637-640` |
| `expected.go.at/with/met` | nicht geprüft | geprüft als nullable | **ja** (beide gültig) | `:95-99`, `:636` |
| `expected` der Annahme einer Übergabe (`take`, conditional receive) | → `{taken:false}` | – | Sonderfall | `:627-631` |
| unbekannter Schlüssel mit null (z. B. `"who": null` auf person.new) | – | bis .278 Fehler; **.279**: `who` gelöscht (K1.2), `evidence` gelöscht (`:388`); jeder andere Fehler | – | `:604`; Probe `who:"x"` weiter Fehler [M] |

**Folgen [S]:** (1) Eine Weglass-Anweisung ist nur für die Oberebene verlustfrei; `COMPACT` begrenzt sie schon so („On delta objects only", `extract.js:277`). (2) FORMAT_RULES[0] verspricht Auffüllung für *alle* nullable gezeigten Felder. Das stimmt für `service` und `parent` nicht. Das ist unabhängig von F3 eine kleine Robustheitslücke. (3) Für Auswertungen gilt: `extraction.raw` ist normalisiert. Nullfeld- und Zeichenanteile nur aus physischen Logs.

---

## 4. Was .279 an Namens-, Party- und Autoritätskorrekturen geändert hat

| Änderung | Stelle [C] | Vorher (.277/.278) | Jetzt (.279) | Korrekturinformation | Folge für F3 [S] |
|---|---|---|---|---|---|
| K1.2 `who`-Echo auf person.new/creature.new | `extract.js:595-608` (`:604`) | schemawidrig → ganzes Delta verworfen, abhängige Deltas mit (User22 M8) | gelöscht, Delta angenommen | – | Ein Nicht-Feld mit `null` kostete ein ganzes Delta. Nullfeld-Disziplin hätte es vermieden |
| K1.2 learn mit `s:"name"` ohne `p` | `extract.js:605-606` | schemawidrig | als gemeint gelesen (nur mit Zustand und Namensteil Alarics) | – | ohne Zustand weiter abgelehnt [M] |
| K1.2 Lernender als Subjekt seines Namens | `world.js:1891-1898` | Ablehnung `identity_subject` | eindeutige Fälle → pc bzw. Quelle | – | weniger Ablehnungen |
| K1.1 ein Quellenmodell | `delta.js:584-587`; `world.js:1900-1911`; `src/knowledge.js:325-356` | Dokument „not a speaking person" abgelehnt; Proxies (stiller Anwesender, nur getragenes Dokument, Lernender selbst) akzeptiert | `read:<doc>` angenommen; Proxies **neu abgelehnt** | Ablehnungsgrund trägt jetzt `check.why` (`delta.js:587`) | Gründe nicht kürzen (Audit, `#audit`) |
| K1 bekannter Name | `world.js:1903-1905`; `knowledge.js:328` | – | stilles `break` bzw. „(already known)": weder Ereignis noch Ablehnung | – | angenommene Deltas ohne Wirkung |
| K1 Begleiterblock | `src/context.js:318` (Begleiter ohne eigene Karte: „knows him as …" / „does NOT know his name") | – | Erzählerkontext | – | betrifft N, nicht X |
| K2.1 unbuchbarer Anteil (60:40, Prozent, Drittel) | `party.js:41-55`, `:278-279`, `:301-302`; `world.js:1946-1948`; `turn_changes.js:213-214` | korrekt zugeordnetes 60:40 wurde gebucht und als halbe Teilung ausgezahlt | Ablehnung `party_share` + PARTY DISCUSSION-Korrektur + Turnkarten-Notiz | **ja**: Erzähler und Spieler | X' party-Angebot ist der einzige Auslöser → nicht kürzen |
| K2.2 gleiche Teilung als Einladung | `party.js:56-62`; `runtime.js:461-463`, `:588` | Sonderangebot | normale Einladung über `party_decision` | – | Planner-Seite; X-Summary nennt es (`content/deltas.json` party) |
| K2.3 Vorname als Sprecher-Tag; Pronomen-Tag | `party.js:30-37` (`nameOf`) in `evidenceOf`; `knowledge.js` (Pronomen) | „needs words from the identified speaker" | angenommen, wenn eindeutig | – | Vorbericht-Zahl 86 veraltet |
| K5.2 Sprecher, der geht | `world.js:1995-2000`; `knowledge.js:304` (`spokeBeforeLeaving`) | thread `thread_source` abgelehnt | angenommen, wenn vor dem Abgang gesprochen | – | – |
| K5.3 Begleiter geht weg | `content/deltas.json` party (leave nur bei erklärtem Austritt); `party.js` `partySummary` | – | Mitglied bleibt, NOT PRESENT | – | – |
| K6 PULSE-Halt (GPT-278-01) | `world.js:1458-1473`; Stopp `:2595-2596` | Ankunft jenseits des Halts teils gebucht | Ablehnung `road_halt` + Korrektur | **ja** | arrive nicht kürzen |
| K6 Neuankömmling unterwegs (GPT-278-02) | `world.js:300-316` (`toldOnTheWay`), `:1272-1277` | person.new ohne Ort galt als unterwegs | nur, wenn die Prosa die Straße erzählt | – | Ortszuordnung, keine Annahmeänderung |
| K3/K4 | `src/combat.js`, `src/party_line.js`, HUD | – | – | – | keine X-Wirkung |

**Ort der Änderungen [C]:** `src/v4/firewall.js`, `src/v4/ownership.js`, `src/validate.js` und `src/v4/guild.js` sind von .277 bis .279 unverändert (0 Differenzzeilen). Die Annahmegrenzen verschieben sich in `src/v4/world.js` (214 Differenzzeilen inkl. .278), `src/party.js` (72), `src/delta.js` (17), `src/v4/extract.js` (18) und `content/deltas.json` (`delta-1.16` → `1.18`).

**Zusammengefasst [S]:** .279 nimmt mehr Namens- und Party-Deltas an, lehnt einige Namensproxies neu ab und führt mit `party_share` und `road_halt` zwei neue Ablehnungen **mit Korrekturinformation** ein. Jede F3-Kürzung muss gegen .279-Replays gemessen werden, nicht gegen die .277-Korpuszahlen.

---

## 5. Cache-Präfix: Lage im X-Prompt (.279) [M]

| Abschnitt | Offset (Zeichen) | Anteil | Variiert heute |
|---|---:|---:|---|
| Systemprompt gesamt | 0–55.385 | 100 % | je Build und kampagnenweit (`worldVocab`); Schalter `COMPACT` hängt einen Satz an |
| Regel 30 (QUEST OUTCOME, „MUST emit quest.ready") | 13.603 | 24,6 % | statisch |
| FORMAT RULES | 21.153 | 38,2 % | statisch |
| Deltavokabular ab | 29.485 | 53,2 % | statisch |
| `party` · `offer` · `coin.gift` · `quest.ready` · `hostile` · `position` | 29.493 · 40.746 · 42.543 · 44.711 · 45.831 · 46.238 | 53,3 · 73,6 · 76,8 · 80,7 · 82,7 · 83,5 % | statisch |
| Nutzernachricht: CATALOG (dynamisch) … QUEST OUTCOME CHECK (318 Zeichen, Ende) | – | – | je Zug |

**Regeln für F3 [S]:**
- Statische Textänderungen wirken einmal je Build. Das gilt ohnehin bei jeder Vokabularversion (.278: `delta-1.17`, .279: `delta-1.18`).
- Situative Hinweise gehören ans Ende der Nutzernachricht, neben die COMBAT-Zeile bzw. an die Stelle des QOC.
- Muss ein Typ je Situation aus dem Vokabular fallen: die situativen Typen einmalig ans Ende der statischen Deltaliste stellen und je Situation höchstens wenige Varianten bilden. Dann teilen die Varianten den längsten Präfix.
- Solange 0 gecachte Tokens gemeldet werden ([V] §0), ist das eine Leitplanke für F-N2 (Cache-Route), kein heutiger Kostenfaktor.

---

## 6. Abnahmerahmen (für alle Kandidaten)

1. **Mechanik offline [C]:** `npm run replay:check` (Baseline .126 mit Kette `accepted_r279.json`) mit Klassifikation jeder Differenz in einer neuen `accepted_r2xx.json`. Weniger `delta.rejected`-Ereignisse und Korrekturen sind erwartete Differenzen. Die Corpus-Antworten sind aufgezeichnet: Der Replay beweist die Engine-Invarianz, nicht das Modellverhalten.
2. **Format offline [M-Methode]:** Gegenprobe auf **physischen** Antworten (ST-Logs; `tests/v4/fixtures/user22_277_extractor_answers.json`), nicht auf `extraction.raw`.
3. **Parser:** Unit-Tests „fehlend = null" je Feld (Abschnitt 3), insbesondere `service`, `parent`, `standpoint`, `price_cp`.
4. **Schutzsignale:** Tests, dass jede heutige Korrektur auslösbar bleibt: `quest_count`, `guild_payout` außerhalb der Abgabe, `attack_commitment`, PRICE OPEN, `party_share`, `road_halt`.
5. **Prompt/Präfix:** Snapshot des Systemprompts je Variante (Hash), `prompt_prefix_smoke.mjs`, gepinnte Tests (`planner_c6.test.js:551`, `tests/unit/v4_extract.test.js`).
6. **Modellverhalten:** bezahlter, kontrollierter A/B auf aktuellem Produktstand mit dem Prüfmaß „semantische Vollständigkeit der übrigen Deltas" (`bench_extract*.mjs` mit `bench_extract_expectations.mjs`). Erst nach gesonderter Budgetfreigabe (F-N5 / ENT-260). Keine Firewall-Abschwächung.

## 7. Reproduktion der eigenen Messungen

```bash
E=<p279>/avereth-engine
node werkzeuge/nullprobe.mjs  $E   # fehlend vs. null, Prompt-Offsets
node werkzeuge/nullprobe2.mjs $E   # verschachtelte Felder, Ortsreferenzen
python3 -I werkzeuge/nullfelder_physisch.py <u22_calls.json> <u21_calls.json>   # physische Nullfeldanteile
```
