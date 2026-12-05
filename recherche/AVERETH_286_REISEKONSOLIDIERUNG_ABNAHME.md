# Avereth .286 · Konsolidierung der offenen Reisearchitektur – Umsetzung und technische Abnahme (05.12.2026)

**Technische Abnahme des Implementierers, keine persönliche Spielfreigabe.** Nächster Schritt: GPT-Gegenreview von .286; die persönliche Spielfreigabe folgt gesondert. E4b bleibt gesperrt. Keine Kanonänderung, keine OpenRouter-Läufe, keine Providerkosten.

**Produktstand: [`851cb84a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/851cb84aa6415250316eb94f26fe902821a4330a)** auf `experiment/211-openrouter-helper-single-runner`, Engine `4.3.0-c.6.6.286`. Planner `plan-c0.6`, Extractor `extract-5.32` (nur Versionsnotizen), Erzählerkarte .282 unverändert. Abschlusscommit des Branches mit Referenzen und Protokoll: [`a29a6e04`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a29a6e0445fb3e0953893027377b131d6780c8ce) (seit `851cb84a` nur Tests, Referenzen und Dokumentation).

Grundlage: [Bericht OPT](AVERETH_OPT_REISEKONTINUITAET.md) (main `71fe8412`) mit GPT-Gegenreview [§15](AVERETH_OPT_REISEKONTINUITAET.md#15-gpt-gegenreview-vom-05122026--abschlussbewertung-und-konsolidierung) (main `b9c61a0f`). Ausgangsstände: `.285` `fcb0343e`, C-offen2 `caff68c4`, K2 `337acff1` (Branch `experiment/abc2-reise`, unverändert, nicht gelöscht). Etappenprotokoll am Entwicklungsbranch: `avereth-engine/docs/BUILD_286_REISEKONSOLIDIERUNG.md`.

## 1. Ergebnis in Kürze

- **C-offen2 ist die Bewegungsgrundlage**: Ein berichtetes Ende seines eigenen Schritts steht, wo die Geschichte ihn hinstellt. Die Endprüfungen von .285 laufen weiter, aber als Diagnose (`c_open`). Eine Regel (`world.js opensEnd`) entscheidet jede Übersteuerung.
- **Verbindlich bleiben** Ortsidentität, Hindernisse, Dungeon, Kampf, PULSE-Halt, Bedingungen, `no_go`. Neu verbindlich gegenüber C-offen2: sein eigenes Limit (vom Planner gewähltes `approach`), eine bekannte dritte Siedlung, unterwegs passierte neue Orte, `blocked` ohne eigene Klasse, ein Ende aus einem Dungeon heraus. Belege aus den natürlichen Läufen: keine dieser Grenzen wurde dort je zu Recht übersteuert.
- **K2-Bausteine ohne Schalter übernommen:** A1 eng, A3, A4, G1, B3, Q1, „let's“, JSON-Klammerausgleich, D1, D2 – jeweils nach eigener Gegenprobe geschärft. **Nicht übernommen:** W1 (Spielerhoheit), B1 (zurückgestellt), B2 (nach Codeprüfung verworfen).
- **GPT-OPT-01 bis -05 alle bestätigt** (OPT-04 teilweise) und behoben, mit Rot/Grün-Tests. D2 bucht Fund und Suche erst bei bestätigter Ankunft; D1 nur mit den tatsächlichen Voraussetzungen; A4 nur Partyentscheidungen, die die Regeln annehmen; B3 nur innerhalb einer Ortsklasse; das Inventartor prüft das aufgelöste Objekt.
- **Unabhängige Codeprüfung:** neun Befunde, alle bestätigt, alle behoben (§6).
- **Abnahme:** Release-Profil vollständig grün; Replay beider Korpora 0 offen, jede Abweichung einzeln geprüft, danach Rebase der seit .282 gewachsenen Referenzkette; isolierte ST-Standardkampagne 70/70, Reise-Smoke 53/53; Speicher-/Lade-/Revisionspfade grün (§8–§10).

## 2. Umsetzung in Commits

| Commit | Etappe | Inhalt |
|---|---|---|
| `f9dee252` | K1 | offene Bewegungsautorität als Produktregel, Promptpatch A2, Harness-URL; kontrolliert aus `d846988f`, `61de352f`, `caff68c4` (kein Gesamtmerge) |
| `49f7fd14` | K2/K3 | Kontinuitätsregeln ohne Schalter; Inventartor; Wahrnehmung als Engine-Schritt |
| `c34f74d6` | K4a | Version `4.3.0-c.6.6.286`; D1 wartet auf unerledigten `needs`-Schritt |
| **`851cb84a`** | K4b | neun Befunde der unabhängigen Codeprüfung – **Produktstand** |
| `634ad0cd` | K5a | Replay-Abnahme, jede Abweichung einzeln mit Fingerabdruck |
| `487ca6ad` | K5b | Rebase beider Replay-Referenzen auf `851cb84a`, Abnahmelisten leer, Referenztest/README/TESTS.md |
| `a29a6e04` | K5c | Abschlussabnahme im Protokoll – **Abschlusscommit des Branches** |

## 3. Bewegungsgrundlage: C-offen2 mit verbindlichen Ausnahmen

`content/rules.json movement.authority = "open"`. Jeder andere Wert ist die strenge Regel von .285 (Test `.286 policy`). Ist ein Ende nur nach .285 unzulässig, wird es gebucht und die Prüfung als `extract.applied` → `moves.c_open` und `c_open[] {seq, to, cls, why}` vermerkt. Verweigert die Bedingungsprüfung die Ankunft danach doch, nimmt `unOpen()` die Diagnose zurück.

| Bleibt verbindlich | Prüfung | Beleg / Herkunft |
|---|---|---|
| Ortsidentität | `reportPlaces`, `resolvePlaceRef`; bekannter Ort bei Id und eigenem Namen derselbe Ort | C-offen2; Test `.286 revisit` |
| ein neuer Ort je Schritt; unterwegs passierte neue Orte entstehen nicht | `laterNewPlace` mit `passed: true` | R4/T13; keine Übersteuerung in 31 natürlichen Fällen |
| sein eigenes Limit | `movement.js allowedArrival` → `own: true`; jede Ablehnung eines vom Planner gewählten `approach` | 8 gewählte `approach` in ~1000 natürlichen Zügen, vom Erzähler nie überschritten; die 6 „limit“-Übersteuerungen der Läufe kamen aus relationslosen Wegen, bei denen er hinein wollte – diese bleiben offen |
| bekannte dritte Siedlung | weder Start-, Szenen- noch Zielsiedlung eines `go` | keine natürliche Übersteuerung dorthin; eigene Reise mit Straße und PULSE (A14/T3) |
| Hindernisse | Klasse `condition`/`blocked`, auch ohne eigene Klasse über `endClass('passage', why)` | Lücke in C-offen2 geschlossen; Test `.286 keeps the mechanics` |
| Dungeon | jedes Ende in oder aus einem Dungeon (`dungeonOf`/`trueDungeonOf`), Dungeontor, auch für Rahmen | C-offen2 nur Ziel; .286 auch heraus |
| PULSE-Halt, Kampf, Bedingungen (`after`/`guide`), `no_go` | unverändert | Test `.286 keeps his sovereignty` |

Promptpatch A2 (aus ABC2): vier angehängte Sätze – Relationsregel eines `go`, zwei X-Regeln, OUTPUT-Zeile des Erzählers. Gemessen am vollen Promptauszug des modernen Korpus gegen .285: 400 Prompts, 17 unverändert, 382 nur um diese Sätze verschieden, einer zusätzlich um die neue D2-Zeile.

## 4. K2-Bausteine: übernommen, geändert, verworfen

| Baustein | GPT §15.2 | Entscheidung .286 | Änderung gegenüber K2 und Beleg |
|---|---|---|---|
| A3 `met_at_arrival` | bevorzugt, wenn Zielidentität und NPC-Schutz erhalten | **übernommen, geändert** | über `admitPresence` statt Rohbuchung; nur am tatsächlich erreichten Ort (`s.entities[id].at === s.scene.at` nach `arriveThrough`, sonst `world_rule`); Tote, anderswo wartende Partymitglieder, Kampfgebundene bleiben |
| G1 `local_wild` | übernehmen | **übernommen** | `place_refs.js localKind(s, kind, parent, c)` als Funktion statt Modulvariable; gilt in `placeIdentity`, `placeKey`, `resolvePlace` gleich; Gelände an der Siedlung selbst bleibt im Reich (Run16 T35) |
| B2 `report_names` | erst nach Gegenprobe | **verworfen** | Codeprüfung Befund 3: Wegbeschreibungen beginnen oft mit Straße oder Tor; der führende Eigenname ist nicht verlässlich der Ortsname. `reportName` entfernt |
| B3 `head_name` | erst nach Gegenprobe | **übernommen, geschärft** | nur innerhalb einer Ortsklasse (neue Siedlung nur zu bekannter Siedlung des Reichs, sonst keine Siedlung), eindeutig, ≥ 2 bedeutsame Wörter oder ein langes (Befund 6: „the old well“ ist generisch), lokative oder up/down-Angabe |
| Q1 `clause_question` | übernehmen, wenn Fragen, Bedingungen, Negation, Absichten korrekt | **übernommen, eingeschränkt** | nur für `go`; nicht bei Bedingung, Abwägen der Tat selbst (Befund 5), gefragtem Weg; Annahme, Zahlung, Übergabe behalten den Schutz des ganzen Satzes (der erste Entwurf brach .185 T22) |
| A1 `person_return` | enge Fassung | **übernommen, eng** | `nearHere`: lebende bekannte Person, an diesem Ort oder darüber/darin gebucht; Rückkehr über `admitPresence`; sonst bleibt die Ablehnung (ENT-323, protect107, Run13/14) |
| A4 `halt_party` | erst nach OPT-03 | **übernommen, geändert** | GPT-OPT-03, §5 |
| D1 `rest_in_town` | erst nach OPT-02 | **übernommen, geschärft** | GPT-OPT-02, §5 |
| D2 `search_there` | erst nach OPT-01 | **übernommen, neu gebaut** | GPT-OPT-01, §5 |
| B1 `catalog_visited` | zurückstellen | **zurückgestellt** | kein eigenständiger Nutzen belegt, Promptkosten |
| W1 `within_building` | nicht übernehmen | **verworfen** | kein Ortswechsel ohne seinen Schritt allein aus Erzählertext |
| JSON-Klammerausgleich | nach Originalgegenprobe | **übernommen, geschärft** | eine Schließklammer der falschen Art nur direkt nach einer passenden verworfen (Befund 4), sonst Reparatur wie bisher; Ergebnis vollständig validiert; Original C2-s285 T48 und Batch b19-mage#30 |
| „let's“ | nach Schutzprobe | **übernommen** | erste Person nur in seinem Mund; in NPC-Rede oder als Frage nicht |

Keine Schalter mehr (`content/rules.json continuity` entfällt); keine neuen Wortlisten über die vorhandenen Satzteilmuster hinaus, keine zusätzlichen Modellaufrufe.

## 5. GPT-Befunde GPT-OPT-01 bis -05

**GPT-OPT-01 – D2, Suchfolgen vor bestätigter Ankunft: bestätigt, behoben.** K2 buchte `check.recorded`, Feature-, Link- und Ankerereignisse mit der Spielernachricht am geplanten Ziel; der Positivtest nutzte eine leere Ankunftsextraktion. Neu:
- Gewürfelt wird mit der Nachricht (RNG-Reihenfolge und Fold unverändert deterministisch). Die Ereignisse liegen als Konditional `{kind:'search', condition:'arrive', at, events}` im Spielerdatensatz.
- `bookArrival` bucht sie erst, wenn die Antwort seine Ankunft dort (oder darin) bucht, mit der Ortssignatur nach dem Fund (`placeState`). Sonst `cmd.expired` und eine Korrektur für den nächsten Erzähler („did not get to X … his search there did not happen and found nothing“).
- Ownership-Gate `anchors: 'conditional'` bei arrive.
- Geprüft: Ziel erreicht (Stein gefunden, Suche dort verzeichnet); nicht erreicht (nichts gefunden oder verzeichnet, Korrektur, später neu durchsuchbar); Ankunft anderswo (nichts gebucht, auch nicht dort); neuer, ferner, ganzer Ort, Händlersuche, Dungeon (warten wie bisher); PULSE-Halt („road halted“); Wiederholung („searched already“, kein zweiter Fund, Befund 2); Speichern/Laden zwischen Nachricht und Antwort; draußen nur echte Nachbarschaft (Befund 7).

**GPT-OPT-02 – D1, Rast vor bestätigter Ankunft: bestätigt (zwei Lücken), behoben.**
- Lücke 1: Ein Weg nur mit Worten zu einem unbekannten Ort („the old watchtower on the north ridge“) hob die Zurückstellung auf. Jetzt nur bei Modus `local` oder einem in dieser Nachricht gebuchten Zimmer (Befund 1).
- Lücke 2: Batch b18-rogue#267 – der Kauf der Hängematte war erst bei Ankunft und Preis möglich, die Nacht wurde trotzdem gebucht. Jetzt wartet D1 auf einen unerledigten `needs`-Schritt.
- Weiter geprüft: Zimmerbuchung (`room not booked`), PULSE-Halt, Reise/Absicht/`after`/`guide`, Dungeon, Wege aus der Siedlung.
- Bewusst gelassen: Innerhalb der Siedlung bucht die offene Autorität sein Ende ohnehin dort, wo die Geschichte ihn hinstellt. Rast nach seinem eigenen, gewährten Weg mit allen tatsächlichen Voraussetzungen ist damit die gewünschte Spielhandlung „ins Zimmer gehen und schlafen“ in einem Zug – ohne zusätzliche Bestätigung.

**GPT-OPT-03 – A4, Rohmeldung als Bewegungsautorität: bestätigt, behoben.** `bookLegPoint` las rohe `answer.deltas`. Jetzt nimmt der Halt nur mit, wer ihm nach den Partyregeln folgt: `following(s)` nach der Partybuchung oder ein `partyDecision`-Trockenlauf auf `clone(s)`. Eine rohe Zustimmung ohne sein offenes Angebot nimmt niemanden mit. Der erste Entwurf scheiterte am Trockenlauf nach bereits gebuchter Partyänderung; daher beide Wege. A3 siehe §4.

**GPT-OPT-04 – B2/B3, Identität und Namensähnlichkeit: teilweise bestätigt, behoben.**
- B3 weitete bei neuen Siedlungen auf das Reich aus und konnte eine Anlage als Siedlung treffen: jetzt nur gleiche Klasse, eindeutig, bedeutsame Wörter.
- B2 verworfen.
- Die Modulschalter `placeRules`/`PLACE_RULES` sind entfernt; eine Auflösung in allen Pfaden.
- Geprüft: gleiche Namen an verschiedenen Orten (zwei Kandidaten bleiben neu), Siedlung gegen Anlage, Wahrzeichen („toll house by the east gate“ bleibt neu), generischer Kopf, Ortsklasse.
- Dungeon- und Questidentität: Die Auflösung ändert keine Zugangsregel; ein aufgelöster Dungeon bleibt über `opensEnd` verbindlich.

**GPT-OPT-05 – Inventartor: bestätigt, behoben.**
- C2-s285b T60/T85: ein Seil, das er gerade genommen hatte, wurde per `{new: "coiled tarred rope"}` zu Maren verschoben.
- `objectMove` prüft jetzt nach der Auflösung: Was er hält, verlässt ihn nur durch seine eigene Tat. Sonst Ablehnung `pc_inventory` und eine Korrektur für den nächsten Erzähler.
- Legitime Wege bleiben grün, auch unter der Decision-Ownership-Assertion: eigene Übergabe, Geschenk an ihn, eigene Aufnahme.
- Der dritte Befund (C2-s286 T132, `leave` → `memory.recorded`) war eine Zuordnungsfrage, kein Schutzfehler. Die Wahrnehmung (`perceiveAll`) und die Episodenerinnerung am Zugende sind Engine-Aufzeichnungen und laufen jetzt als Engine-Schritt (`perceive()`). Keine Schutzregel abgeschaltet.
- Alle drei Originalzüge laufen mit eingeschalteter Assertion ohne Befund.

## 6. Unabhängige Codeprüfung (K4)

Eine getrennte Prüfung des gesamten Diffs `fcb0343e..c34f74d6` ergab neun Befunde. Alle wurden am Datenpfad bestätigt und in `851cb84a` behoben. Sechs neue Tests sind am Vorstand rot und am Produktstand grün.

| # | Befund | Korrektur |
|---|---|---|
| 1 | D1: Weg nur mit Worten zu Unbekanntem hob die Zurückstellung auf | nur Modus `local` oder gebuchtes Zimmer |
| 2 | D2: gehaltene Suche ohne Ortssignatur – „searched already“ griff nicht | `sig: placeState(s, at)` beim Buchen |
| 3 | B2: führender Name nicht verlässlich | B2 nicht übernommen |
| 4 | JSON-Ausgleich verwarf fremde Klammern überall | nur direkt nach passender |
| 5 | Q1: Abwägen der Tat („; or should I …?“) verlor den Fragewurf | Abwägungsmuster im gefragten Satzteil |
| 6 | B3: generische Köpfe („the old well“) | ≥ 2 bedeutsame Wörter oder ein langes |
| 7 | D2 draußen: Geschwister unter Reich/Region galten als nah | ausgeschlossen, auch Standort Reich |
| 8 | `c_open` zählte von der Bedingung verweigerte Ankünfte | `unOpen()` |
| 9 | Extraktorhinweis „Search began at“ nannte den Ausgangsort | Ort der gehaltenen Suche |

## 7. Zusätzliche Korrekturen und Laufbefunde

- **Aus den OpenRouter-Läufen:**
  - JSON-Ausgleich (C2-s285 T48 `extractor_failed`): ein Reparaturaufruf weniger.
  - „let's“ (C2-s286 T154).
  - Q1 (CM-s285 T98, T152).
  - A1 (CM-s285 T103/T104).
  - A3 (Böttcher, Schreiber, Wirtin).
  - G1 (CM-s285 T147, C2-s286 T151).
  - B3 (CM-s286 T139).
  - D1 (CM-s285 T101, C2-s285b T120).
  - A4 (C2-s285b T147).
- **Über K2 und C-offen2 hinaus:** dritte Siedlung, eigenes Limit, `passed`, `blocked` über `endClass`, Ende aus dem Dungeon, Wahrnehmung als Engine-Schritt, D1 `settled`, Rücknahme der Diagnose (`unOpen`).
- **Prompt:** keine neuen Regeln über A2 hinaus. Die D2-Zeile „SEARCHES … at X, once he is there“ nennt den Ort der gehaltenen Suche.

## 8. Geänderte Testerwartungen

Grundsatz: Keine Schutzprüfung abgeschwächt. Jede geänderte Erwartung betrifft ein Ende seines eigenen Schritts, das .285 verwarf und .286 an der erzählten Stelle bucht. Die alte Prüfung wird jeweils als Diagnose (`c_open`, mit Klasse und Begründung) weiter erwartet. Ausnahmen sind ausdrücklich genannt.

| Test | .285 | .286 | Klasse |
|---|---|---|---|
| `movement_chain` (26 Fälle mit der Prüfhilfe `opened()`), u. a. A5, A12, A15, A16, T2, T5, T10b, E1/E2/E3/E4a-Reviewfälle | Ende verworfen, Ort nicht angelegt, Person nicht dabei | Ende steht, wo die Geschichte ihn hat; `c_open` mit der .285-Klasse (`way`, `limit`, `area`, `chosen`, `camp`, P1 …) | gewollte Bewegungssemantik |
| `movement_chain` Schutzfälle A14/T3, E1 „global scene“, T8, E3 `approach`, E4a Dungeon/geschlossenes Geschäft, AK5 | verbindlich | **unverändert verbindlich**, ergänzt um den Grund (dritte Siedlung, eigenes Limit) | Schutz erhalten |
| `location264` andere Wegkapelle | Halt neben verrutschter Quittung verworfen | steht, `c_open` 1 | Bewegungssemantik |
| `location190_movement` „reached“ an anderem Ort der Stadt | verworfen (passage) | Gasse steht, Ziel nicht als erreicht gebucht, Diagnose | Bewegungssemantik |
| `continuity211_travel` Lagerraum im Reich | Rahmen verworfen | steht, `c_open` Klasse `frame` | Bewegungssemantik |
| `patch_run19` Marrowbridge-Gildenhalle | blieb in Marrowbridge | Gebäude als Ort von Marrowbridge, **nie Gildenfiliale** (kein Filialstatus, keine Auszahlung) | Bewegungssemantik, Gildenkanon geschützt |
| `pilot01_k6_k8` T61 Fuhrmannssitz | nicht erreicht | Wegkreuzung erreicht, einmal angelegt; der Fuhrmann bleibt am Hof (`arrive.with` verworfen wie bisher) | Bewegungssemantik |
| `r283_user24` R3 Physiker-Laden | blieb im Bad | im Laden mit Händler, Diagnose; ausdrückliches Bleiben und Limit bleiben verbindlich | Bewegungssemantik |
| `user07_camp` fremder Steinbruch | blieb am Lager | Steinbruch steht; **kein Lagerbestand** für Lager oder Aussichtspunkt | Bewegungssemantik, Bestand geschützt |
| `c6651_lodging` Heuboden/Stall | Schlaf wartet | **unverändert** (nur Kommentar: Wege nur mit Worten, Befund 1) | Schutz erhalten |
| `npc_e3_compact` Größenmaß | gemessene .199-Größe | Berichtsabschnitt +56 Token (A2-OUTPUT-Zeile), sonst unverändert | Prompt |
| `r281_context_register` Blockdigests | 26 Digests | 24 neu erfasst; mit der .285-OUTPUT-Zeile treffen alle 26 alten wieder zu (geprüft) | Prompt |
| `r285_planner_contract` Promptgrößen | 51004/50441 | 51504/50941 Zeichen (+500, ein A2-Satz); Kampfprompts unverändert | Prompt |

Neue Tests: `r286_open_authority` (6), `r286_continuity` (14), `r286_inventory` (3).

## 9. Replay-Abnahme

**Batch-Korpus** (Referenz `920d1d7b`, .282; 2.235 Fälle): 83 Abweichungen, 58 mit exaktem Fingerabdruck, 25 über Protokollregeln, **0 offen**. Neu geprüft:

| Fall | Kategorie | Grund |
|---|---|---|
| b17-warrior#187, b19-warrior#247 | mechanical | D1: Schlaf nach angenommenem Zimmerangebot und gewährtem Weg im Haus im selben Zug (Zeit, HP/Ausdauer, PULSE als Pause) statt „arrival pending“ |
| b17-mage#121 | mechanical | D2: Suche am nahen Ziel genehmigt, Würfel gehalten bis zur Ankunft |
| b17-rogue#220 | mechanical | A1: Marta in der Gildenhalle kehrt zurück statt Ablehnung mit Korrektur |
| b18-rogue#267, b19-rogue#45 | mechanical | B3: bekannter Ort aufgelöst → Absicht und Reisefenster in der Stadt; Kauf bleibt bedingt, Schlaf wartet |
| b16-rogue-sale#79 | protocol | D1: Ablehnungsgrund „room not booked“ statt „arrival pending“, Welt gleich |
| b18-rogue#268 | protocol | offene Autorität: `c_open`-Diagnose; Welt wie das abgenommene .285-Ergebnis |
| b19-mage#30 | semantic | JSON-Ausgleich statt Reparaturaufruf; dieselben fünf Deltas, Beschreibung aus der ersten Antwort |

**Moderner Korpus** (298 Fälle): **0 offen**.
- 219 Fälle über Promptregeln, davon neue Regel 3: A2, siehe §3.
- 37 Fälle mit exaktem Eintrag. 36 davon sind laut Audit beider Engines in Ausgabe und Welt gleich .285 und unterscheiden sich nur im Prompt.
- `reed-251#19`: D2, „go to the old bridge … look along the bank for him“.
- Die bekannten Fehlerfälle `vale-242#24/#34` sind einzeln abgenommen, mit unveränderten Ablehnungen.

**Rebase:** Die Referenzen standen seit .282; .283–.285 haben die Abnahmelisten fortgeschrieben. Mit 0 offenen Fällen sind beide Referenzen auf `851cb84a` neu geschrieben; `accepted.json` und `modern_accepted.json` sind leer und tragen `reference_sha 851cb84a`. Die Prüfungen der neuen Referenzen stehen in §10.

## 10. Technische Abnahme am Abschlussstand

Produkt `851cb84a`; geprüfter Checkout `487ca6ad` (seitdem nur das Protokoll, `a29a6e04`).

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (core, ui, replay, host; danach `replay:check` und `replay:modern`) | **4181/4181**; Batch 2.235 Fälle gegen die neue Referenz **0 abweichend**; Modern 298 Fälle **0 offen**, unvollständige physische Pfade unverändert die sechs der Referenz; Exit 0 |
| Isolierter ST-Smoke der Standardkampagne `npm run smoke:st:isolated` (SillyTavern 1.19.1, Mockprovider, Sandbox) | **OK 70/70**, 0 Seitenfehler; darin Reload gleicher Zustand, Fortsetzung nach Reload, Swipe (neue Version, kein neuer Planneraufruf, zurück gleicher Zustand), Regenerate, Edit, gespeicherte und neu geladene Revisionen |
| Reise-Smoke `npm run smoke:st:isolated -- --mode travel271` | **OK 53/53** (Wege und Ziele, typisierte Reise, `#go`) |
| Speicher-, Lade- und Revisionspfade (Node): `fold_integrity`, `action_persistence`, `campaign_current`, `continuity211_revisions`, `fix145_payment_persistence`, `bench_extract_revision` zusammen mit `r286_*` | **71/71** |
| Je Fall des modernen Korpus | gespeicherter JSON-Zustand gleich dem Fold, Eingaberevisionen der HUD-Quittungen gültig, keine neuen Validierungsprobleme |
| D2 über Speichern/Laden | gehaltene Suche als reine Daten im Spielerdatensatz; nach Reload zwischen Nachricht und Antwort gebucht (Test `D2 protections`) |
| Gezielte Rot/Grün-Prüfungen | GPT-OPT-05: Seilfall (T60/T85) und Wahrnehmungsfall (T132) ohne die Korrektur rot, mit ihr grün; die legitimen Übergaben auf beiden Ständen grün. Codeprüfung: sechs neue Tests an `c34f74d6` rot, an `851cb84a` grün |

Keine OpenRouter-Läufe, keine bezahlten Modellaufrufe in dieser Etappe. ST nur über `smoke:st:check`/`smoke:st:isolated`, nie über ein persönliches Profil.

## 11. Zurückgestellt und Beobachtung

Seltene, fortsetzbare Fälle – keine Korrektur in .286, Beobachtung im persönlichen Spiel:
- **Falsche ferne bekannte Id innerhalb derselben Siedlung oder desselben Landes:** Unter der offenen Autorität greift dort nur die Drittsiedlungsgrenze. Die Diagnose `c_open` macht den Fall sichtbar.
- **Hängematte/Bett ohne `needs`-Verknüpfung:** Verknüpft der Planner Kauf und Schlaf nicht, kann der Schlaf vor dem Preis gebucht werden. Die Zimmerprüfung greift bei Unterkünften weiter.
- **PULSE `searchSought` am aktuellen Ort:** Der Motivhinweis einer gehaltenen D2-Suche bezieht sich auf den Ausgangsort.
- **`c_open`-Zählung bei späterem `wayRefused`:** Nur die Diagnose zählt eine Ankunft mit, die ein späterer Wegabbruch verwirft; die Welt ist richtig.
- **Aufnahme und Weitergabe desselben neuen Gegenstands in einer Nachricht:** Die Weitergabe per `{new}`-Namen kann am Inventartor scheitern; die Korrektur erreicht den nächsten Zug, der Spieler gibt erneut.

Weiter offen: B1 (nur mit eigenständig belegtem Nutzen); E4b (gesperrt, eigener Nachweis des Gates); die in OPT §4.1 nicht umgesetzten Ideen (Angestellte am Arbeitsplatz, `present:false`, Namensenthaltung, gleichartige Raumkinder, vollständige Ankunftsbuchung aller Tätigkeiten).

## 12. Für den GPT-Gegenreview

- `world.js opensEnd`/`unOpen` und die verbindlichen Ausnahmen (§3), insbesondere dritte Siedlung und eigenes Limit.
- D2-Konditional in `commands.js` (`searchThere`, `ctx.searchAt`) und `world.js bookArrival`; D1 `restInTown`/`settled`.
- `objectMove` (Inventartor) und `perceive()`.
- Die geänderten Testerwartungen (§8): jede gegen die Begründung prüfen.
- Grenzen: keine natürlichen Läufe auf .286 selbst. Die Messungen stammen von C-offen2/K2 (OPT); .286 ist C-offen2 plus geprüfte Einzelregeln, nicht K2 als Paket.

---

## 13. GPT-Gegenreview vom 05.12.2026 – .286

**Bewertung:** Zustimmung zur konsolidierten offenen Reisearchitektur; ein eng begrenzter technischer Restprüfpunkt vor der persönlichen Spielfreigabe. Der ursprüngliche Implementiererbericht bleibt unverändert.

### 13.1 Prüfgrundlage und Stand

- main vor diesem Review: `bbe759cd`.
- Produkt: `851cb84a` (Engine `4.3.0-c.6.6.286`); regulärer Entwicklungsbranch HEAD `a29a6e04`.
- Versionskennungen in package.json, manifest.json und src/util.js abgeglichen. Erzählervertrag weiterhin .282.
- Geprüft: Implementierungsbericht, Commitfolge und wesentliche Produktdiffs, relevante Codepfade und neue Tests, geänderte Testerwartungen; Vergleich mit GPT-OPT-01–05.
- Technische Abnahme **laut Implementierer**: 4181/4181 Release-Tests, Batch 2235 Fälle 0 abweichend nach Rebase, Modern 298 Fälle 0 offen, ST campaign_current 70/70, Reise-Smoke 53/53, Speicher-/Revisionssuiten einschließlich .286-Tests 71/71. Dokumentierte Einzelabnahme vor Rebase ist sachgerecht; kein pauschales Umschreiben der Erwartungen allein zum Grünmachen.
- Keine eigenen Node-/ST-Testläufe im GPT-Review. Kein natürlicher Spieltest auf .286 selbst. Keine Produktänderung durch GPT.

### 13.2 Architektur und Konsolidierungsentscheidungen

Die offene Bewegungsautorität ist als zukünftige Grundlage bestätigt. Der kontrollierte Aufbau auf dem regulären Entwicklungsbranch ist einem Gesamtmerge der Experimente vorzuziehen. Die verbindlichen Schutzgrenzen (eigene Bewegung, tatsächliche Hindernisse, Dungeon, Kampf, PULSE, Schrittbedingungen, eigenes Limit, bekannte dritte Siedlung) bleiben grundsätzlich erhalten; die allgemeine Endprüfung ist Diagnose statt pauschaler Sperre.

Zustimmung zur Entfernung experimenteller Schalter und zur Auswahl der K2-Bausteine:

| Baustein | Gegenreview |
|---|---|
| A1 eng, A3 | Zustimmung zur eingeschränkten Personenrückkehr und Präsenz am erreichten Ziel. |
| A4 | Verbesserte Validierung der Parteientscheidung statt Übernahme roher Extractor-Meldungen. |
| G1 | Zustimmung zur einheitlicheren lokalen Geografie. |
| B2 | Verwerfen sachgerecht: führender Name eines Ortsberichts ist nicht zwingend dessen Identität. |
| B3 | Zustimmung zur geschärften Auflösung innerhalb der Ortsklasse, keine allgemeine Identitätsgarantie. |
| Q1, let's | Zustimmung zur gezielten Korrektur des Handlungsverständnisses bei erhaltenen Frage-/Bedingungsschutzfällen. |
| D1 | Sinnvolle Spielhandlung, verbleibende Vorabbuchung siehe GPT-286-01. |
| D2 | Wesentliche Schutzlücke durch gehaltene Suchfolgen geschlossen. |
| B1 | Zurückstellung sachgerecht; kein nachgewiesener eigenständiger Nutzen. |
| W1 | Verwerfen sachgerecht; Spielerhoheit. |
| JSON-Klammerausgleich | Zustimmung zum begrenzten Ausgleich mit anschließender vollständiger Validierung. |

### 13.3 Gegenprüfung GPT-OPT-01 bis -05

| Befund | Ergebnis |
|---|---|
| GPT-OPT-01 (D2) | Wesentliche Beanstandung behoben. commands.js hält die Suchereignisse als Konditional; world.js bookArrival bucht sie am erreichten Ort bzw. lässt sie verfallen. Wiederholungssuche und Ortssignatur berücksichtigt. |
| GPT-OPT-02 (D1) | Verbesserte Voraussetzungen: inTown, settled, Unterkunft und bekannte Hindernisse. Die Vorabbuchung selbst bleibt bestehen; GPT-286-01 ist noch gezielt zu prüfen. |
| GPT-OPT-03 (A4) | Verbesserung bestätigt: partyDecision bzw. bestehende Following-Entscheidung statt unvalidierter Rohmeldung. |
| GPT-OPT-04 (Ortsidentität) | Zustimmung zu B2-Verwerfung, B3-Einschränkung und Entfernung der Modulschalter. |
| GPT-OPT-05 (Inventartor) | Wesentliche Korrektur bestätigt: objectMove schützt nach Auflösung des tatsächlichen Gegenstands; autorisierte Übergaben werden gesondert behandelt. Tests in r286_inventory.test.js. Wahrnehmung als Engine-Schritt ist dokumentiert. |

### 13.4 GPT-286-01 – Rast trotz tatsächlich verhinderter Ankunft

**Status: statisch begründeter Restprüfpunkt, dynamische Bestätigung erforderlich.** Kein bereits ausgeführter GPT-Rot-Grün-Test.

Belege am Produktstand `851cb84a`:

- [commands.js: restInTown/settled](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/851cb84a/avereth-engine/src/v4/commands.js#L2721): gewährter lokaler Weg kann die allgemeine Zurückstellung bis zur Ankunft aufheben.
- [commands.js: Zeit und Regeneration](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/851cb84a/avereth-engine/src/v4/commands.js#L1599): geplante Rast wird im Spielerrecord vor dem Narrator mechanisch gebucht.
- [D1-Test](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/851cb84a/avereth-engine/tests/replay/r286_continuity.test.js#L200): bestätigt ausdrücklich die sofortige Rastbuchung für einen gewährten lokalen Weg bei leerer Ankunftsextraktion. Der Test belegt den beabsichtigten Normalfall, nicht die Korrektheit bei einem tatsächlich erst in der Ankunftsauswertung greifenden Hindernis.

**Fragestellung:** Kann ein zunächst gewährter lokaler Weg an einer realen mechanischen Grenze (z. B. versperrter Zugang) scheitern, während Schlaf/Rastzeit und Regeneration bereits vollständig gebucht sind, obwohl der gewählte Schlafplatz nicht erreicht und die Rast tatsächlich nicht durchgeführt wurde?

Prüfung anhand eines minimalen reproduzierbaren Falls über den vollständigen Datenpfad. Normalfall und Schutzfall gegenüberstellen:

1. Gewährter lokaler Weg, rechtmäßig erreichter Schlafplatz, tatsächlicher Schlaf im selben Spielerzug: weiterhin möglich, genau einmal gebucht.
2. Tatsächliches mechanisches Hindernis greift erst in der Ankunftsauswertung; der Zielort bleibt unerreicht und die dort gewählte Rast findet nicht statt: keine unberechtigte vollständige Rast/Regeneration, keine falschen Zeit- oder PULSE-Folgen. Eine unabhängig davon tatsächlich erfolgte, zulässige Rast ist davon zu unterscheiden.
3. Bereits bestehende Unterkunfts-, needs-, after-/guide-, PULSE- und Kampfgrenzen erhalten. Eine fehlende oder ungenaue Ankunftsmeldung allein ist kein Anlass, jeden gewöhnlichen Schlaf wieder zu verweigern.

Falls reproduzierbar, nur diesen Mechanismus verhältnismäßig korrigieren, mit gezieltem Rot-Grün-Test und passenden Gegenproben. Falls nicht reproduzierbar oder bereits wirksam verhindert, konkreten Gegenbeleg dokumentieren. Keine generelle Neugestaltung der Rastarchitektur, keine zusätzliche Spielerbestätigung und kein weiterer Modellaufruf. Kein Automatismus, der jeden lokalen Weg wieder vorab blockiert.

### 13.5 Beobachtung und Abschluss

Die in §11 bewusst zurückgestellten seltenen, fortsetzbaren Fälle bleiben grundsätzlich Beobachtungsgegenstand im persönlichen Spiel. Kein weiterer allgemeiner Architektur- oder OpenRouter-Auftrag; keine zusätzliche Korrekturschleife für hypothetische Sonderfälle.

**Gesamturteil:** Architektur und Konsolidierung bestätigt. Nach belastbarer Klärung von GPT-286-01 und gegebenenfalls gezielter Korrektur ist der Stand für die gesonderte persönliche Spielfreigabe vorzubereiten. E4b bleibt gesperrt. Keine automatische Produkt- oder persönliche Freigabe durch diesen Review.

**Prüfgrenze:** Statischer unabhängiger Code- und Dokumentenreview über GitHub; Testergebnisse stammen vom Implementierer. Die vollständige Testsuite wurde von GPT nicht erneut ausgeführt. Es ist ausdrücklich nicht behauptet, GPT-286-01 bereits dynamisch bestätigt zu haben.

## 14. Bewertung GPT-286-01 durch den Implementierer (05.12.2026)

**Ergebnis: bestätigt und verhältnismäßig korrigiert.** **Endgültiger Produktcommit für den persönlichen Spieltest: [`bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f)**, Engine unverändert `4.3.0-c.6.6.286`, Erzählervertrag .282.

### 14.1 Ursache am Code

- Der Go-Handler prüft ein Hindernis vor dem Ziel außerhalb eines Dungeons nur, solange zum Ziel keine Zugänge erfasst sind (`commands.js`, `blockingHere`). Sind Zugänge erfasst, entscheidet erst die Ankunftsauswertung (`world.js wayRefused`): Ein versperrter Zugang (aktives Hindernis auf dem Link, an dem er nicht vorbei ist) verwirft die Ankunft.
- Diese Aufteilung ist gewollt: Ein versperrter Weg kann im selben Zug durch seinen eigenen Versuch geöffnet werden.
- D1 (`restInTown`) prüfte diesen Zugang nicht. Ein solcher Weg galt als lokaler Weg in der Siedlung, und die Rast wurde mit der Nachricht gebucht.

### 14.2 Gegenprobe über den vollen Datenpfad

Aufbau: Gildenhalle Ashbridge (User22-Original bis M14), bekannter Schlafsaal in der Halle, Zugang „dormitory door“ mit dem aktiven Hindernis „locked dormitory door“. Spieler: „*i go to the dormitory and sleep until morning*“, Planner `go` plus `activity sleep`.

| Fall | Stand `a29a6e04` | Stand `bcfd7a58` |
|---|---|---|
| Tür offen, Ankunft gemeldet | Weg gewährt, Schlaf gebucht (1355 min, PULSE-Pause), im Schlafsaal | **unverändert** – eine Nacht, im Schlafsaal |
| Tür verschlossen, Ankunft gemeldet | Schlaf gebucht (1355 min, Pause); Ankunft verworfen („barred by locked dormitory door“), **blieb in der Halle** | Schlaf `refused (arrival pending)`, keine Zeit, keine Pause, bleibt in der Halle, Ankunft wie bisher verworfen |
| Tür verschlossen, keine Ankunft gemeldet | Schlaf gebucht, blieb in der Halle | wie oben: keine Nacht |
| Tür verschlossen, offener Umweg über einen Seitengang | – | Schlaf im selben Zug, eine Nacht, im Schlafsaal |
| Schlaf ohne Weg in der Halle | – | Schlaf gebucht, eine Nacht |

### 14.3 Korrektur

- `movement.js thresholdBar` (mit `openWay`): die Schwellenregel von `wayRefused` **unverändert herausgelöst**. `wayRefused` ruft sie auf, die Ankunftsprüfung ist dieselbe.
- `commands.js` D1: Ein Weg, dessen Zugang `thresholdBar` vom Ausgangspunkt dieses Wegs als versperrt meldet, zählt nicht als lokaler Weg für die Rast im selben Zug. Die Rast wartet dann wie jeder andere Schritt nach einem Weg auf die Ankunft.
- **Nicht geändert:** „Zum Zimmer gehen und schlafen“ bei offenem Zugang bleibt ein Zug. Eine fehlende oder ungenaue Ankunftsmeldung hält keinen Schlaf auf. Es gibt keine allgemeine Zurückstellung lokaler Handlungen, keinen Modellaufruf und keine Spielerbestätigung. Zimmer-, `needs`-, `after`/`guide`-, PULSE- und Kampfgrenzen sind unverändert.
- **Abgrenzung:** Andere bei der Ankunft greifende Grenzen erreichen D1 nicht.
  - Dungeon, Dungeontor und Siegel schließt D1 ohnehin aus.
  - Geschlossene Geschäfte betreffen nur die Händlersuche.
  - Bedingungen (`after`/`guide`) schließt D1 aus.
  - Ein PULSE-Halt verweigert die Rast schon mit der Nachricht („road halted“).
  - Eine dritte Siedlung liegt nicht in der Siedlung.
  - D2 hält seine Suchfolgen ohnehin bis zur Ankunft.

### 14.4 Prüfung nach der Abnahmestrategie (einzelner mechanischer Fehler)

| Prüfung | Ergebnis |
|---|---|
| Neuer Test `GPT-286-01` (`tests/replay/r286_continuity.test.js`), alle fünf Fälle aus §14.2, mit Speicherrunde | **Rot an `a29a6e04`** (Schlaf hinter verschlossener Tür gebucht), **Grün an `bcfd7a58`** |
| 79 betroffene Testdateien (Schwellen, versperrte Wege, Unterkunft, Rast, Reise, .286-Tests), `npm run test:quick` | **1157/1157** |
| `npm run replay:check` gegen die Referenz `851cb84a` | 2.235 Fälle, **0 abweichend** |
| `npm run replay:modern` gegen die Referenz `851cb84a` | 298 Fälle, **0 offen** |

Die herausgelöste Schwellenregel ist auf beiden Korpora verhaltensgleich, und kein aufgezeichneter Fall ändert sich. Die Replay-Referenz `851cb84a` bleibt deshalb gültig; ein Rebase ist nicht nötig. Weil sich am Host nichts geändert hat, gibt es keinen neuen ST-Lauf; es gilt die Abnahme in §10. Keine OpenRouter-Läufe. Die übrigen in §11 zurückgestellten Fälle bleiben unberührt.

### 14.5 Stände

| Zweck | Commit |
|---|---|
| Endgültiger Produktcommit für den persönlichen Spieltest | **`bcfd7a58`** (Engine `4.3.0-c.6.6.286`) |
| Regulärer Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` | `bcfd7a58` |
| Vorheriger Produktstand (§1–§12) | `851cb84a`, mit Referenzen und Protokoll bis `a29a6e04` |
| Replay-Referenz | `851cb84a`, gilt unverändert auch für `bcfd7a58` |

E4b bleibt gesperrt. Die persönliche Spielfreigabe erfolgt nach dem abschließenden GPT-Gegenreview.

---

## 15. Abschließender GPT-Gegenreview und Vorbereitung User26 (06.12.2026)

**GPT-GO für den nächsten persönlichen Spieltest auf .286, Produkt `bcfd7a58`.** Der Gegenreview des Restpatches aus §14 ist abgeschlossen. Auf Nutzerauftrag wird die Dokumentation für User26 vorbereitet. Keine allgemeine Produkt-/Beta-Freigabe; tatsächliche Installation, Start und Spielverlauf von User26 sind noch nicht belegt.

GPT prüfte den vollständigen Diff `a29a6e04..bcfd7a58`, Versionskennungen, neue Testfälle und Remote-HEAD. Zustimmung zur Korrektur GPT-286-01: gemeinsame Schwellenregel `movement.js thresholdBar` für D1 und `world.js wayRefused`. Keine voreilige Rast bei einem bereits erfassten versperrten Zugang; offene Tür, offener Umweg, lokale Rast ohne Weg und die normale Ein-Zug-Handlung bleiben erhalten. Die fünf Fälle im neuen Test passen zum Restauftrag. Kein weiterer Pflichtfix vor User26 identifiziert.

| Technische Evidenz | Stand und Ergebnis |
|---|---|
| Gesamtabnahme .286 (§10) | Produkt `851cb84a`, Checkout `487ca6ad`: Release 4181/4181; ST-Standardkampagne 70/70, Reise-Smoke 53/53 |
| Restkorrektur (§14) | `bcfd7a58`: neuer Rot-Grün-Fall, 79 betroffene Dateien 1157/1157; Batch 2235 ohne Abweichung, Modern 298 ohne offenen Fall |
| GPT-Gegenreview | statische Code-/Diffprüfung; dynamische Testergebnisse vom Implementierer, nicht durch GPT erneut ausgeführt |

Gezielte Nachprüfung genügt nach der Abnahmestrategie; die vollständige Suite wurde nicht nochmals verlangt. Die aktive Replay-Referenz bleibt `851cb84a`. Frühere Experimente sind keine natürliche Abnahme des finalen .286-Stands. E4b bleibt bis zur gesonderten natürlichen Bewährung und Entscheidung gesperrt.

### Installation für User26 (von .284/.283 mit aktueller Karte)

- Einziger Downloadbranch: [experiment/211-openrouter-helper-single-runner](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/211-openrouter-helper-single-runner), geprüfter Produktcommit [`bcfd7a58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bcfd7a58ceea147e98042579f993fde5d3c99a9f).
- [ZIP des exakten Teststands](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/bcfd7a58ceea147e98042579f993fde5d3c99a9f.zip). SillyTavern beenden; bisherigen Ordner `data/default-user/extensions/avereth-engine` sichern, vollständig durch den entpackten Ordner `avereth-engine/` ersetzen (nicht Dateien darüberkopieren). Nicht das Repo-Wurzelverzeichnis installieren.
- Engine `4.3.0-c.6.6.286`, Planner `plan-c0.6`, Extractor `extract-5.32`, Erzählervertrag unverändert `4.3.0-c.6.6.282`. Der Git-Dateivergleich von .284 `0fe1ba53` bis `bcfd7a58` zeigt keine Änderungen an Character Description, Lorebook `Avereth_World_Lore_v0.14.json`, Preset `Avereth Narrator V4.json`, Regex oder Medienkatalog. Bei bereits korrekt eingerichtetem .283/.284-Stand **nur Engine aktualisieren**; keine erneuten Importe. Auch die lokal in `backgrounds/`, `assets/bgm/`, `assets/ambient/` installierten Medien bleiben erhalten. [Medienanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bcfd7a58ceea147e98042579f993fde5d3c99a9f/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md).
- SillyTavern starten, Versionsanzeige kontrollieren und mit vorhandener Avereth-Karte eine **neue Kampagne** beginnen. Keine Save-Migration vor Beta. Lokalen Installationscommit dokumentieren.
- Die Engine-README im Produktbranch nennt noch .284 und alte Installationsreferenzen; die vorliegende Anleitung ist der maßgebliche aktuelle Stand auf main. Kein Produktbranch-Edit im Rahmen dieser Dokumentationspflege.

### Natürliche Spielbeobachtung

User26 ist ein normaler persönlicher Run, kein künstlicher Katalog von Grenzfällen. Freitext und HUD nach persönlicher Vorliebe verwenden. Bei auffälligem Verhalten insbesondere Reisefluss, tatsächlichen Standort, erneute Ortsbesuche, Begleiter/NPCs, Questfortsetzung und dauerhafte widersprüchliche Zustände beachten. Seltene fortsetzbare Fehler nach §11 nicht automatisch zum Pflichtpatch machen. IMM (echte Medien) und Wartezeiten dürfen im selben Spiel beobachtet werden, ohne zusätzliche Testpflichten. Chat-JSONL, Eventexport, ST-Log und ursprüngliches Feedback beim nächsten Upload nach [01](../01_ARBEITSWEISE_GPT_CODEX.md#persönliche-usertests--verbindlicher-ablauf) archivieren. Keine weitere große OpenRouter-Messreihe beauftragt.
