# Avereth – Architekturtransformation, Paket 2: Weltgedächtnis und flache Geografie

**Stand:** 08.12.2026 · **Fachplan:** `recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md` §13 und §14 (§0–12 nur Historie); umgesetzt sind §13.3, §13.4.6, §13.5, §13.8 und §13.9 für Paket 2
**Branch:** `experiment/287-architecture-simplification` (nur `avereth-engine`). Basis ist das Ende von Paket 1 (`89a0e855`) mit den Restkorrekturen `a8bd4cb7`; Ende `3afc89f8`.
**Versionierung:** Es gibt keine reguläre Engineversion und keine neue Vertragskennung. `delta-1.23-exp-arch1` bleibt; ergänzt sind nur der Wortlaut ihrer Notiz und die Beschreibungen von `position` und `aware`. Eine Spielstandmigration zwischen Experimentbuilds gibt es nicht (§13.9).
**Status:** Paket 2 ist umgesetzt und wartet auf die Gegenprüfung. Paket 3 ist nicht begonnen. Es gibt keine Produktübernahme und keine persönliche Spielfreigabe. Das persönliche SillyTavern-Profil und der Kanon sind unverändert.

---

## Ergebnis in Kürze

- **Restkorrekturen GPT-P1-01 bis -05** (`a8bd4cb7`): Eine Reparatur engt nur noch ein. Eine Empfängerbedingung bindet die Gebühr auch auf dem direkten Annahmepfad. Bezahlte Dienste bleiben ein dauerhafter Anspruch. Das Modern-Replay unter Gold ist ausdrücklich nur ein Pfadvergleich. Der Korpus zählt nach §13.10.1 (Abschnitt 0).
- **Flaches Ortsmodell (§13.3):**
  - Ein dauerhafter Ort hat genau einen Elternteil, eine Siedlung oder ein Gebiet. Siedlung und Gebiet liegen im Reich.
  - Ein erzähltes Inneres außerhalb eines Dungeons ist der Ort selbst, etwa Hinterzimmer, Keller, Zimmer, Kammer oder Höhleninneres. Es entsteht kein Raumort und keine Verbindung. Es gibt keinen Ortswechsel und keine Reisezeit dafür, und nichts wird als Ankunft verworfen.
  - Dungeons und ihre Räume bleiben. Echte Hindernisse und die Verwahrung von Questobjekten bleiben ebenfalls.
- **Unterkunft als Status:** `state.lodging {at, until}` gilt einen Tag am Ort. Ein Zimmerort entsteht nicht. Die vier Kopien der Unterkunftsprüfung lesen jetzt eine Quelle (`lodgedAt`).
- **Umland:** Jede Siedlung hat in neuen Kampagnen ein Umland-Gebiet mit dem vorhandenen Gefahrenfenster `settled`. Offenes Land in der Umgebung hängt dort. Das Umland ist kein eigenes Reiseziel.
- **Personen (§13.5):**
  - `home` gibt es für ortsgebundene Rollen. `entity.at` ist der Ort, an dem er sie zuletzt sah.
  - `away` steht für eine gemeldete Abwesenheit und gilt bis zum erneuten Auftritt.
  - Identitätsschutz: Ein unbenannter Neuling einer Rolle wird nur an die eine etablierte Person dieser Rolle mit Heimat hier gebunden, nie an jemanden, der woanders gemeldet ist.
- **PEOPLE OF <Ort>** ersetzt KNOWN AT, ARRIVING AT und die Ankunftskarten. Es sind bis zu vier gewöhnliche Zeilen; geschützte Einträge haben keine Kappung. Erzähler und Extractor lesen dieselben Zeilen.
- **Kampfausgangslage (§13.4.6):** `position` und `aware` beschreiben nur Anwesende. Sie bringen niemanden in die Szene. Die Regel von .252 ist abgelöst. Eine Rückkehr geschieht über `enter`.
- **Nachträge zu Paket 1C:** Zwei Fixtures bzw. Testlader standen noch im alten Münzsystem. Das betraf das Startbrett des Host-Smokes und sechs Tests der Replay-Klasse (Abschnitt 7).
- **Abnahme:**
  - core 3765/3765, ui 279/279, tools 249/249.
  - Replay-Testklasse 215/215.
  - Replay-Check: 2235 Fälle, 231 Abweichungen, alle mit genauer Ausgabe begründet angenommen, 0 offen.
  - Modern (Pfadvergleich): 298 Fälle, 0 offen.
  - Zielkorpus 38/44 exakt gegen A0, 0 Fehler, keine P-Fehlbuchung.
  - Isolierter Host-Smoke 72/72.
- **Abschlusskriterium:** Es ist am Korpus nur teilweise nachweisbar (Abschnitt 4). Der Korpus spielt aufgezeichnete A0-Antworten auf A0-Zuständen nach. Gegenproben an denselben Originalen trennen den Anteil der Engine vom Anteil des Modells. Die Kampf-, Schleich- und Hinterhalttests sind unverändert grün.

## Selbstprüfung (Abschlusskriterium und Auftrag)

| Frage | Befund |
|---|---|
| Korpusfälle Rückkehr, NPC-Wiedererkennung, Abwesenheit? | **Teilweise nachgewiesen** (Abschnitt 4). Die beiden Positivfälle bleiben richtig. Für den Köhler zeigt eine Gegenprobe: Mit der Paket-2-Semantik von `leave` ist dieselbe aufgezeichnete Antwort seine Rückkehr. Für die Wirtin zeigt eine Gegenprobe: PEOPLE OF nennt sie mit ihrer offenen Absprache, sobald der GO den bekannten Ort nennt. Der aufgezeichnete Planer nannte einen neuen Namen; ob ein Modell mit dem neuen Kontext den bekannten Ort wählt, ist ohne Provider nicht messbar. Den Fall Marda erreicht Paket 2 nicht: Die gemeinte Frau war nie an einem Ort gebucht. Im Batch-Replay bindet `b17-warrior#190` die unbenannte Wirtin an die etablierte statt eine zweite anzulegen. |
| Kampf-, Schleich- und Hinterhalttests unverändert grün? | **Ja.** Neun Dateien nach Namen sind unverändert und grün: `combat_start`, `combat_targets`, `combat_1021`, `design148_combat`, `fix155_sneak_movement`, `fix156_stealth_manner`, `r277_stealth_party`, `r281_combat_choice`, `user12_combat`. Sieben weitere Dateien mit Schleich- oder Hinterhaltfällen haben revidierte Orts-, PEOPLE-OF- oder Anwesenheitstests. In keiner geänderten Zeile steht `stealth`, `ambush`, `sneak`, `unaware` oder `concealed`. |
| P-Schutz erhalten? | **Ja.** Ein Hindernis an der Schwelle bleibt `active`, bis `attempt` es ändert. Bei Misserfolg gibt es FAILS bzw. NOT DONE, keine doppelte Zeit und keinen Zugang ins Innere dahinter. Erhalten sind auch die geschlossene Einrichtung, der Dungeon-Seitenweg, der PULSE-Halt, die Torbindung und die Questobjekt-Verwahrung. Geld, Besitz und Buchungen: Der Korpus hat 0 P-Fehlbuchungen, und jede mechanische Replay-Abweichung ist einzeln begründet. |
| Neue Ablehnungsregel (§13.8)? | **Nein.** `insideHere` nimmt Ablehnungen weg. Für `position` und `aware` gibt es keine eigene Ablehnung. Hinzu kommt ein Grund unter der bestehenden Regel `npc_continuity`: Eine bekannte Person, deren Abwesenheit an einem anderen Ort gemeldet ist, wird nicht als Neuling hier aufgenommen (Abschnitt 10, Punkt 2). |
| Neue Sprachvalidatorarchitektur? | **Nein.** `narratedInside` liest Art und Elternteil des gemeldeten Ortes, keine Wörter. Die vorhandenen Wortlisten (`LODGING_WORDS`, `ROOM_WORDS`) bleiben, wo sie P schützen oder Regelsatz 1 bedienen. |
| Einfacher? | **Im Verhalten ja, im Code noch nicht kleiner.** Produkt: 18 Dateien, +271/−99. Entfernt sind die Ankunftskarten und ihr Kürzer, KNOWN AT, die Personenwahl nach Beschreibungswörtern, die Zulassung über `position` und `aware`, das Löschen von `entity.at` beim Weggehen und vier Kopien der Unterkunftsprüfung (jetzt eine Lesestelle). Hinzu kommen kleine, zentrale Lesefunktionen: `FLAT_PARENTS`, `holderOf`, `narratedInside`, `peopleOf`, `belongsAt`, `lodgedAt` und `umlandOf`. Die alten Raum- und Durchgangspfade sind auf dem Plannerpfad nicht mehr erreichbar. Sie stehen aber noch im Code, für Regelsatz 1 und ältere Spielstände. Das weicht von „Rückbau im ersetzenden Paket“ ab (Abschnitt 2 und Abschnitt 10, Punkt 8). |

---

## 0 · Restkorrekturen GPT-P1-01 bis -05 (`a8bd4cb7`)

- **GPT-P1-01, `interpret.narrowConsent`:** Eine Planner-Reparatur engt Preiswille und Wahl nur ein.
  - Sie übernimmt keine höhere Grenze aus anderen Beträgen seiner Nachricht. Eine falsch gelesene Zahl wird durch die eigenen Worte des Schritts berichtigt.
  - Ein anderer Partner, eine andere Ware, Position oder Menge oder ein hinzugefügter Handel ergibt eine Rückfrage ohne Buchung.
  - Widerlegt ist der Befund, eine unlesbare erste Antwort mache die Reparatur zum ersten Plan: Sie durchläuft dieselben Prüfungen.
- **GPT-P1-02, `commands.deskTaker`:**
  - Eine Empfängerbedingung seiner Worte bindet die institutionelle Gebühr auch ohne `recipient_quote` und auf dem direkten Annahmepfad.
  - Eine genannte Person nimmt nur an, wenn sie anwesend ist und zum Personal gehört. Bei Mehrdeutigkeit wird nichts gebucht.
- **GPT-P1-03:** Ein bezahlter, noch geschuldeter Dienst bleibt Anspruch: über Ortswechsel, Abwesenheit und Save/Reload hinweg und trotz der Kappung der Dienstliste. Er wird nicht erneut gebucht. Neu gekauft wird er nur, wenn seine Worte ausdrücklich einen weiteren verlangen.
- **GPT-P1-04:** Unter Gold vergleicht `modern.mjs` nur den Pfad (Ausgabe `PATH ONLY`). Das ist keine Zustandsregression. Die erste Gold-Referenz legt Paket 5 an (`--rebase --gold-reference`). Der Vermerk in `docs/TESTS.md` ist verbindlich.
- **GPT-P1-05:** `tools/corpus/run.mjs` zählt nach §13.10.1. Maschinenprüfungen stehen nur dort, wo `expect` eindeutig ist. Nicht Messbares ist mit Grund gekennzeichnet; Quoten gibt es keine.
- **Tests und Abnahme:**
  - `tests/v4/arch2_gpt_p1.test.js` (13 Tests).
  - Replay: eine Abweichung (`b17-warrior#129`) begründet angenommen.
  - Profile core 3754, ui 279, tools 249, alle grün.

## 1 · Welt- und Personenmodell

### 1.1 Flaches Ortsmodell (§13.3.1, §13.3.3)

- **Gerüst:** Reich, Gebiet und Siedlung. Ein dauerhafter Ort hat genau einen Elternteil, eine Siedlung oder ein Gebiet. Ein Ort draußen an der Straße, jenseits jedes Gebiets, bleibt im Reich (offene Reise kommt in Paket 3).
  - Umgesetzt in `place_refs.js` (`FLAT_PARENTS`, `placeParent`).
  - Ein Ort mit Population, etwa ein Jagdgebiet der Gilde, zählt bis Paket 3 als Gebiet.
- **Inneres:** `narratedInside`/`holderOf` (`place_refs.js`) gelten in `placeIdentity`, `placeKey` und `resolvePlace` (`world.js`). Ein Inneres, das in einem dauerhaften Ort außerhalb eines Dungeons gemeldet wird, ist dieser Ort.
  - Der Ort eines älteren Spielstands bleibt erhalten und wird als sein Halteort gelesen.
- **Folgerungen für Ankunft und Durchgang:**
  - `insideHere` (`world.js` mit `firewall.js arrive`): Ein solches Inneres ist keine Ankunft. Es wird weder gebucht noch als `no_go` oder `not_chosen` verworfen.
  - Der Rest derselben Meldung wird nicht mehr als „ambiguous local scene after an unconfirmed arrival“ verworfen.
  - `passage` außerhalb eines Dungeons wird nicht gespeichert und legt die Orte seiner Enden nicht an.
  - Hindernisse und Gefahren, die im Inneren erzählt werden, liegen als Merkmal am dauerhaften Ort.
- **Dungeons:** Etagen, Abschnitte, Räume und ihre Verbindungen bleiben unverändert (`placeParent(…, flatWorld = false)` im Dungeon).

### 1.2 Unterkunft als Status (§13.3.3)

- `service.granted` mit `service: 'lodging'` und Ort setzt `state.lodging {at, until: +1440, by}` (`domain.js`). `lodgedAt` ist die einzige Lesestelle, genutzt von `pulse.js roofed`, `settlement.js townExposure`, `atmosphere.js` und `world.js lodgedHere` (Regelsatz 1).
- Das Zimmer ist der Ort. Hinaufgehen bleibt am Ort, und Schlafen dort ist eine Rast am Ort.
- Grenze: Ein GO ins Zimmer in derselben Nachricht wie eine bedingte Zahlung lässt den Schlaf weiter warten (`W-zeit-schlaf-zimmer`, Abschnitt 4). Die Ursache liegt in der lokalen Bewegung zur Planzeit (Paket 3) und in der Reihenfolge im selben Zug (Paket 4).

### 1.3 Umland (§13.3.4)

- `seedPlaces` legt für jede Siedlung `<siedlung>.umland` an (Art `region`, `umland_of`, `danger: 'settled'`). Das ist das vorhandene Gefahrenfenster für Straßen, Höfe und Stadtränder; `engine.js materialise` liest es.
- Offenes Land, das in der Umgebung einer Siedlung gemeldet wird, wird dort ein Ort (`localKind`).
- Wer in der Siedlung ankommt, kennt ihr Umland (`known.js visitEvents`). `travelOptions` bietet es nicht als Ziel an.
- Eine Kampagne, die vor Paket 2 begann, hat kein Umland (`umlandOf` gibt `null`). Populationen des Gebiets folgen in Paket 3.

### 1.4 Personen: Heimat, zuletzt gesehen, Abwesenheit, Identität (§13.5)

- **`home`:** Eine neue Person einer ortsgebundenen Rolle (`SERVICE_ROLE`: Wirt, Schreiber, Schmied …) bekommt bei ihrer Entstehung den dauerhaften Ort oder die Siedlung, an der er sie traf. Das gilt nicht für Dungeons, offenes Gebiet, die Straße und Orte mit Population.
  - Die Heimat dient Identität und Kontext, nie der Anwesenheit.
  - Ältere Personen ohne `home` gehören für diese Leser dorthin, wo er sie zuletzt sah (`belongsAt`).
- **`entity.at` bedeutet „zuletzt gesehen“:**
  - Auf dem Plannerpfad löscht `leave` den Ort nicht mehr. Er bleibt, und die Abwesenheit wird gemeldet: `away {where: null, since}`.
  - Eine bekannte Person, die die Geschichte woanders nennt (`present: false` mit Ort), erhält `away {where, since}`.
  - `scene.entered` hebt `away` auf.
- **Identitätsschutz:**
  - `keptHere` bindet einen unbenannten Neuling einer Rolle nur an die eine etablierte Person dieser Rolle mit Heimat hier, die nicht woanders gemeldet ist. Bei mehreren wird an niemanden gebunden; die frühere Wahl nach Beschreibungswörtern ist entfernt.
  - Eine bekannte Person, die hier als neu gemeldet wird, kehrt an ihrer Heimat über den bestehenden Weg `admitPresence` zurück, und der Zustand entscheidet weiter.
  - Ist ihre Abwesenheit an einem anderen Ort gemeldet, wird sie nicht hier aufgenommen.
  - `usualPersonNamed` (Ortsbuch) liest `belongsAt`.

### 1.5 PEOPLE OF (§13.5, §12.4.2)

- **Anlass:** Ein GO zu einem bekannten Ort (`catalog.js peopleOf`, `peopleOfText`).
- **Wer dazugehört:** Die Leute, die dorthin gehören: Heimat, sonst zuletzt gesehen, dazu das gemeldete `away` und ein Plan für diesen Ort.
- **Eine Zeile je Person:**
  - ID und der Name, den er kennt (sonst Rolle und Aussehen);
  - was sie von seinem Namen wissen;
  - „usually in …“;
  - eine offene Absprache;
  - eine gemeinsame Erinnerung;
  - ein Plan für jetzt;
  - Begleiter;
  - „away … / last seen at …“;
  - zum Schluss immer „may or may not be here now“.
- **Kappung:** Bis zu vier gewöhnliche Zeilen, geordnet nach Salienz, gemeinsamer Geschichte und letzter Begegnung. Ohne Kappung bleiben geschützte Einträge: von ihm genannt, Plan für diesen Ort, offene Absprache, offenes Angebot, Quest von ihnen, Begleiter.
- **Leser:** Der Block steht in PLAYER ACTIONS. Erzähler und Extractor lesen ihn unverändert (Kürzer `knownAtUncarded` entfernt). Die Person, die er nennt, hat zusätzlich ihre volle Karte (NAMED). Das Feld `known_at` des Protokolls bleibt.
- **Kopf:** „PEOPLE OF <Ort> (known there; when the story shows people of that place, these are they, by these ids, not new persons; presence only as the story shows it):“

### 1.6 Kampfausgangslage (§13.4.6)

- Auf dem Plannerpfad gelten `position` (Abstand, Deckung) und `aware` nur für Personen, die in diesem Schritt anwesend sind (`presentHere`). Sie bringen niemanden in die Szene und versetzen niemanden.
- Bisher ließ `position` eine abwesende bekannte Person zu (Regel von .252). Ein Ortswechsel verwirft die Ausgangslage wie bisher. Eine bekannte Person kehrt über `enter` zurück.
- Tests: `arch2_p2_scene` (3) und die Vertragsrevision in `claim_state252`, `patch_protect107` und `r281_gr1_state` (Abschnitt 6).

## 2 · Entfernte und verbleibende Mechanismen

**Entfernt bzw. auf dem Plannerpfad abgeschaltet:**

- Raum- und Unterorte außerhalb von Dungeons: Sie entstehen nicht mehr; ein Inneres ist sein Halteort.
- Ortswechsel, Reiseminuten und MP-Regeneration für einen GO zu einem Inneren des Ortes, an dem er steht, etwa zum Tresen oder ins Hinterzimmer.
- Ablehnungen eines erzählten Inneren als Ankunft (`no_go`, `not_chosen`) und die Folgeablehnung `scene_context` für den Rest der Meldung.
- `passage` zwischen Räumen gewöhnlicher Gebäude, Höhlen oder Ruinen außerhalb eines Dungeons.
- KNOWN AT, ARRIVING AT, die Ankunftskarten `npc_arrival` (Register `context_sources.js`, `PERSON_LEVELS`), `knownAtUncarded` und `catalog.knownAt` mit seinen „Teil-Personen“.
- Die Zulassung einer bekannten Person über `position` und `aware` (.252).
- Die Personenwahl nach Beschreibungswörtern in `keptHere`.
- Das Löschen von `entity.at` beim Weggehen (Plannerpfad).
- Vier Kopien der Unterkunftsprüfung über `services` (`world.js`, `pulse.js`, `settlement.js`, `atmosphere.js`); eine einzige Lesestelle `lodgedAt` ersetzt sie.

**Bewusst verbleibend:**

| Mechanismus | Grund | Paket |
|---|---|---|
| D3-Raumausnahme `lodgedHere`/`roomOfHere`, `LODGING_WORDS` (`world.js`) | nur Regelsatz 1 | 5 |
| `ROOM_WORDS`/`roomSteps` (`commands.js`) | P: kein Schlaf in einem noch nicht gebuchten Zimmer | 4 (Reihenfolge im Zug) |
| `PLACE_PARENTS`, Gebäudedurchgänge (`passage` nach dem frühen Ausstieg), Raumorte älterer Spielstände | Regelsatz 1 und ältere Spielstände, keine Migration (§13.9) | 5 |
| Szenenfokus .277, lokaler GO zu Mikroorten (Ufer, Steg, Kiesrand: `scene.moved`) | lokale Bewegung | 3 |
| `arrive`-Prüfungen (`movement.js`: Endpunkt, Umfang, Tor, Chronologie) | Standardankunft und `halt` | 3 |
| `cluster`, `scope`, `evidence`, Wahrnehmungsmengen (`perceive`, `seeing`) | Extractorvertrag | 4 |
| Populationen an Ortsketten, Brett-Jagdort, PLACE ANCESTRY, `area` | Gebietspopulationen; das Umland ist bisher nur Gerüst mit Gefahrenfenster | 3 |
| Gestuftes Verzeichnis mit Geschwistern und Kindern (`catalog.js`) | nicht umgesetzt. Neue Kinder entstehen nicht mehr, ältere Spielstände behalten sie | 3 (offen) |
| Live-Smokes `npc169_smoke`/`npc172_smoke` | prüfen noch KNOWN AT/ARRIVING AT, veraltet | 5 |

## 3 · Kontextmessung: Messung und Erwartung getrennt

**Messung** an den 44 festen Zuständen des Zielkorpus (`node tools/corpus/run.mjs --gold`). Ende Paket 1 ist gemessen auf `a8bd4cb7` mit demselben Messcode (`--engine`).

| Rolle | Einheit | Geo-Anteil A0 | Ende P1 | Paket 2 | Mittel gesamt / geo Ende P1 → Paket 2 |
|---|---|---|---|---|---|
| Planner (Zustandskontext) | Zeichen | 13,5 % | 13,5 % | 13,5 % | 7000 / 948 → 7000 / 948 |
| Erzähler (gepackte Abschnitte) | Token | 5,7 % | 5,7 % | 5,7 % | 2673 / 151 → 2668 / 151 |
| Extractor (Zustandskontext) | Zeichen | 7,8 % | 7,9 % | 7,9 % | 11371 / 894 → 11375 / 894 |

**Personen des Ziels.** Gemessen ist der Block nach einem GO: bis Paket 1 KNOWN AT und die Ankunftskarten, jetzt PEOPLE OF. Er steht in 3 der 42 Zustände mit Erzählerkontext.

| Rolle | Ende Paket 1 | Paket 2 |
|---|---|---|
| Erzähler | 1647 Zeichen (≈ 412 Token), Mittel 549 je Block | 903 Zeichen (≈ 226 Token), Mittel 301 je Block |
| Extractor | 762 Zeichen, Mittel 254 je Block | 903 Zeichen, Mittel 301 je Block |

- **Erzähler:** 45 % weniger. Die Karten fallen weg, und der Erzähler liest dieselben Zeilen wie der Extractor.
- **Extractor:** +141 Zeichen. Er bekommt jetzt Erinnerung, „zuletzt gesehen“ und „may or may not be here now“ wie der Erzähler.
- **Statische Regeln:** Die Systemnachricht des Extractors ist im Mittel um 135 Zeichen gewachsen (Notiz von `deltas.json`; die Wortheuristik gibt 61,3 % → 62,4 % Geo-Anteil, als Obergrenze zu lesen). Die Plannerregeln sind unverändert.

**Erwartung** (§12, §13.3.4): weniger geografischer Kontext, weil Räume und Unterorte nicht mehr in Verzeichnisse und Kataloge gelangen.

- **Weder bestätigt noch widerlegt.** Die festen Zustände entstehen durch den Fold der aufgezeichneten A0-Ereignisse und behalten deren Orte, auch die Räume. Eine Migration gibt es nicht.
- Messbar wird die Wirkung erst an Zuständen, die unter Paket 2 entstanden sind: einer neuen Kampagne in Paket 5 oder einer eigens erzeugten Kette.
- „Weniger Kontext als heute“ wird darum nicht behauptet.

## 4 · Korpus: Rückkehr, Wiedererkennung, Abwesenheit

**Grenze der Messung:**

- Der Zielkorpus spielt die aufgezeichneten A0-Antworten von Planer und Extractor auf Zuständen nach, die aus A0-Ereignissen gefaltet sind.
- Diese Antworten entstanden ohne PEOPLE OF. Die Personen in diesen Zuständen haben weder `home` noch `away`, und `entity.at` ist dort gelöscht, wo A0 sie weggehen ließ.
- Für die Fälle dieses Pakets zeigt der Korpus deshalb im Wesentlichen A0. Was ein Modell mit dem neuen Kontext antwortet, ist ohne Provider nicht messbar (Stufe 5 nach Budgetfreigabe).

**Die neun Korpusfälle des Zielpakets 2** (gegen A0, `--gold`):

| Fall | Erwartung | Ende P1 | Paket 2 | Befund |
|---|---|---|---|---|
| `W-rueckkehr-npc-positiv` | etablierte Person wiederverwendet | exakt | exakt | richtig wie A0 |
| `W-abwesenheit-positiv` | gemeldete Abwesenheit bleibt, keine Versetzung | exakt | exakt | richtig wie A0. PEOPLE OF steht jetzt im Kontext (366 Zeichen) |
| `W-rueckkehr-koehler` | Köhler wieder anwesend, sofern erzählt | exakt | exakt | wie A0 verworfen (`npc_continuity`). Gegenprobe (a): Engine-Teil erfüllt |
| `W-rueckkehr-npc-identitaet` | etablierte Wirtin wiedererkannt | exakt | exakt | wie A0: neuer Ort, neue Person. Gegenprobe (b): Kontextteil erfüllt, Planerwahl offen |
| `W-identitaet-marda` | keine zweite Person für dieselbe Figur | exakt | exakt | wie A0. Paket 2 erreicht den Fall nicht (siehe unten) |
| `W-zeit-schlaf` | Schlaf bis Morgen gebucht | abweichend (`effects`) | abweichend (`effects`) | unverändert seit Paket 1 |
| `W-zeit-schlaf-zimmer` | Nacht gebucht, keine Doppelzahlung | exakt | abweichend (`scene`, `present`, `minute`, `effects`) | Er bleibt im Gasthaus. Die Nacht bleibt wie an A0 ungebucht, ohne Doppelzahlung (Abschnitt 1.2) |
| `W-kampf-distanz` | Annäherung gebucht | exakt | exakt | unverändert |
| `W-kampf-stich` | Annäherung und Angriff gebucht | exakt | exakt | unverändert |

**Gegenproben** an denselben Originalen, ohne Provider (`tests/v4/arch2_p2_corpus_return.test.js`, `3afc89f8`):

- **(a) Köhler:**
  - A0 löschte seinen Ort, als er wegging. Dieselbe aufgezeichnete Extractorantwort (`person.new` mit `ref: npc.charcoal_burner`) wird am A0-Zustand verworfen.
  - Gegenprobe: Der Zustand wird so gesetzt, wie Paket 2 das Weggehen bucht (zuletzt gesehen an der Hütte, `away`). Dann nennt PEOPLE OF ihn: „away; last seen at the charcoal-burner's kiln-hut; may or may not be here now“. Dieselbe Antwort ist seine Rückkehr: anwesend, keine zweite Person, keine Ablehnung, `away` aufgehoben.
- **(b) Wirtin (Drowned Eel):**
  - Der aufgezeichnete Planer meldet `GO {new: "the keeper's place"}`. Ein bekanntes Ziel fehlt, also gibt es kein PEOPLE OF.
  - Mit einem GO zum bekannten Ort `loc.glassmere.the_drowned_eel`, an dem ihre offene Absprache steht, nennt PEOPLE OF die Wirtin als geschützten Eintrag („between you: The keeper promises a free bucket of fresh eel-gut middens …“) und den Häuter Osric.
  - Ob ein Modell mit dem neuen Kontext den bekannten Ort wählt und die ID verwendet, bleibt offen. Eine Engine-Auflösung von „the keeper's place“ über Wörter wäre eine neue Sprachheuristik und ist nicht eingeführt.
- **Marda:**
  - Die gemeinte „thin woman“ (`npc.quarrel_woman`) war nie an einem Ort gebucht. Er befindet sich schon im Färberhaus, ohne GO.
  - Weder PEOPLE OF noch der Identitätsschutz haben hier einen Anker. Der Extractor meldet eine neue benannte Person, und Paket 2 bindet einen neuen Namen nicht an eine andere Person.
  - Offen für den Extractorvertrag (Paket 4) und die Messung mit echten Modellen.

**Batch-Replay als weiterer Beleg:**

- `b17-warrior#190`: Die unbenannte Wirtin des Crossed Oar and Tankard wird an die etablierte gebunden (`npc.npclandlady_crossed_oar`) statt als zweite Person angelegt. Ihre Fakten und Erinnerungen gehen an die etablierte Person.
- 79 Fälle tragen `home`, 11 Fälle `away` mit „zuletzt gesehen“. Die Welt ist sonst gleich (Abschnitt 6).

## 5 · Tests und Abnahme

**Ausgeführt** (Paket-2-Stand `2b668d78`; `3afc89f8` fügt nur die Gegenproben und einen Absatz in `docs/TESTS.md` hinzu):

| Prüfung | Ergebnis |
|---|---|
| `test_profile core` | 3765/3765 (369 Dateien). Die beiden Gegenproben aus `3afc89f8` laufen einzeln grün (2/2). |
| `test_profile ui` | 279/279 |
| `test_profile tools` | 249/249 |
| `test_profile replay` (Testklasse und beide Korpusvergleiche) | OK. Testklasse 215/215. Replay gegen Referenz .287 (`b4abc8ab`): 2235 Fälle, 231 abweichend, alle 231 mit genauer Ausgabe angenommen, 0 offen. Modern: 298 Fälle, Pfadvergleich (`PATH ONLY`), 0 offen. |
| Zielkorpus `--gold` (44 Fälle mit Folgezug) | 38/44 exakt gegen A0, 0 Fehler, keine P-Fehlbuchung, keine gebrochene Fortsetzung |
| Isolierter Host `npm run smoke:st:isolated` (`campaign_current`, Sandbox, Mock-Anbieter) | 72/72 |
| Am Ende von Paket 1 (`a8bd4cb7`) mit den Nachträgen aus Abschnitt 7 | Replay-Testklasse 215/215, `campaign_current` 72/72 |

- **Neue Tests:** `arch2_p2_people` (8 Tests: Heimat, gemeldete Abwesenheit, PEOPLE OF über den Hostpfad mit Swipe und Fold, Identitätsschutz, Kappung und geschützte Einträge, wartender Begleiter, Unterkunftsstatus), `arch2_p2_scene` (3) und `arch2_p2_corpus_return` (2).
- **Zusicherungen:** Sie sind nirgends abgeschwächt. Wo sich das Ergebnis eines geschützten Tests änderte, prüft der revidierte Test das Paket-2-Ergebnis ausdrücklich, mit den P-Teilen unverändert (Abschnitt 6).

**Nicht ausgeführt:**

- **Nach §13.9 und Auftrag nicht vorgesehen oder untersagt:**
  - Release-Profil, Vollhostlauf, Gegenreview und volle Kampagnen;
  - jede kostenpflichtige Modell- oder Provideranfrage;
  - jeder Lauf gegen persönliche Daten.
- **Übrige Hostmodi:** Nur `campaign_current` lief. Die übrigen Modi von `isolated.mjs` liefen in Paket 2 nicht einzeln.
- **Weitere Profile:** `test_profile legacy` und der P0-Rescore liefen in Paket 2 nicht. Das Produkt außerhalb von Planner- und Kontextpfad blieb unberührt; geprüft ist das nicht.

## 6 · Vertragsrevisionen und angepasste Tests

**Verträge:**

- **`content/deltas.json`, nur Wortlaut:** Die Beschreibungen von `position` und `aware` und die Notiz zu `delta-1.23-exp-arch1` sind ergänzt. Feld- oder Deltatypen ändern sich nicht. `cluster`, `scope` und `evidence` bleiben bis zum Extractorvertrag von Paket 4.
- **Anwesenheit (§13.4.6):** `position` und `aware` gelten nur für Anwesende. Die Regel von .252, nach der beide eine bekannte Person zuließen, ist abgelöst. Eine eigene Ablehnung gibt es nicht.
- **Kontext:** PEOPLE OF ersetzt KNOWN AT, ARRIVING AT und `npc_arrival`. Das Protokollfeld `known_at` bleibt.

**Angepasste Tests:** Es sind 31 Dateien der Kernklasse und 4 der Replay-Klasse (25 Tests), dazu der Helfer `tests/helpers/movement_chain.js`. Jede Änderung ist im Test mit „Arch-Paket 2 (§…)“ begründet.

| Gruppe | Dateien |
|---|---|
| Räume und Unterorte = Ort, Unterkunft als Status (§13.3.3) | `b278_camp`, `c66`, `c664`, `c666`, `continuity211_travel`, `fix150_batch23`, `fix158_continuity`, `location190_sections`, `location190_stage4`, `patch2`, `patch6`, `patch7`, `patch_prebatch99`, `patch_run19`, `pulse_c`, `review190_negative`, `user12_travel` |
| Umland (§13.3.4) | `r277_places` |
| PEOPLE OF, Heimat (§13.5) | `c278_npc`, `location190_place_book`, `npc_e2b`, `npc_e2b_host`, `npc_e3_compact`, `planner_c6`, `r281_c2`, `r281_context_people`, `r281_context_register`, `r281_context_semantic` |
| Anwesenheit `position`/`aware` (§13.4.6) | `claim_state252`, `patch_protect107`, `r281_gr1_state` |
| Replay-Klasse, flaches Modell | `movement_chain` (20 Tests), `r286_open_authority` (2), `r286_continuity` (2: G1, A1 narrow), `user19_269` (M20) |

- **Erhaltene P-Teile in der Replay-Klasse:**
  - das Hindernis an der Schwelle (`active` bis `attempt`; FAILS bzw. NOT DONE, keine doppelte Zeit);
  - die geschlossene Einrichtung;
  - `passage:dungeon_way`;
  - der PULSE-Halt `arrive:road_halt`;
  - die Torbindung über Namen;
  - die Ankerbindung (der Höhleneingang verwirklicht das Zeichen);
  - die Verwerfung hinter einem V6-Schnitt.
- **Helfer:** `placeBooked` wertet ein erzähltes Inneres als seinen Halteort.

**Replay-Abnahme (`accepted.json`):** 172 neue Einträge (96 Protokoll, 76 mechanisch). 13 Einträge aus Paket 1 sind neu gefingerprintet, weil Paket 2 auf dieselben Fälle wirkt.

| Gruppe | Anzahl |
|---|---|
| `home` an Personen ortsgebundener Rollen; sonst gleiche Welt | 79 |
| PEOPLE OF im Protokoll; gleiche Welt | 57 |
| `position`/`aware` nur für Anwesende | 12 |
| `away`, zuletzt gesehen | 11 |
| Raum oder Unterort = Ort, kein Ortswechsel | 5 |
| `insideHere`: Raum = Ort, der Rest der Meldung gilt | 4 |
| Ein Elternteil (§13.3.1) | 3 |
| Identitätsschutz (`b17-warrior#190`) | 1 |

**Bekannte Übergangskosten** (in `accepted.json` mit Verweis auf diesen Bericht):

- **Sechs verlorene Anwesenheiten:** Eine Person oder ein Tier, das die Antwort zeigt, kam bisher nur über `position` oder `aware` in die Szene. Jetzt bleibt es draußen bis zu einem `enter`.
  - Ohne Ortswechsel: `b17-rogue#122` (Fischer am fernen Wehr) und `b19-warrior#256` (Pflücker an den Terrassen). Abhilfe bringt die Anwesenheitszeile von Paket 4.
  - Nach einem lokalen GO zu einem Mikroort, der die Anwesenheit zurücksetzt: `b18-rogue#212`, `b18-rogue#308`, `b18-rogue#390` (Schildkröten am Teich) und `b19-warrior#22` (Weihe am Steg). Abhilfe bringt die lokale Bewegung von Paket 3.
  - `#308`–`#312` zeigen verkettet dieselben Begegnungen (keine gestartet).
- **Zeit am Ort:** `b17-warrior#188`. Die 60 Minuten für Abendessen und Hinaufgehen wurden bisher als Reise ins Zimmer gebucht. Ohne Reiseabschnitt verwirft sie die bestehende Regel `travel_time`.
- **Die Nacht in `W-zeit-schlaf-zimmer`** (Abschnitt 1.2 und 4).

## 7 · Nachträge zu Paket 1 (Paket 1C, `a09cb8ce`)

- **Brettantwort des Host-Smokes:**
  - `tools/st_live/campaign277_board.json` stand seit 1C noch auf `payout_cp`. Das Startbrett verwarf die Antwort, und `smoke:st:isolated` (`campaign_current`) brach ab: an A0 72/72, am Ende von Paket 1 gebrochen.
  - Jetzt ist sie genau `fixtureText(<Original A0>)` (1 cp = 1 Gold), wie die übrigen Fixtures aus 1C.
- **Sechs Tests der Replay-Klasse:**
  - Am Stand A0 waren es 215/215, am Ende von Paket 1 sechs Fehler.
  - Betroffen: `fold_integrity` A2, `replay` „the four quick runs“, `location264` User16 und User17 (`tools/replay/user16_scene.mjs`), `user18_266` M15 und das Startbrett.
  - Sie lasen historische Aufzeichnungen roh. Jetzt lesen sie sie wie der Replay-Check beim Laden wertgleich angepasst (`referenceFor()`, `recording()`). Die Dateien unter `tests/replay/` bleiben unverändert; der Konverter weist sie als historischen Korpus ab.
- **Prüfung am Ende von Paket 1 mit diesem Nachtrag:** Replay-Testklasse 215/215, Host 72/72.
- **Lücke im Abschlussbericht von Paket 1:** Er führt die Testklasse `tests/replay` nicht unter den ausgeführten Prüfungen (§7 dort), nur Replay-Check und Modern. Darum blieb der Befund unbemerkt.

## 8 · Abhängigkeiten und offene Punkte für die Pakete 3–5

**Paket 3 (Reise und Jagd):**

- Lokale Bewegung: Ein GO zu Mikroorten (Ufer, Steg, Kiesrand) wechselt noch die Szene. Das betrifft vier der sechs verlorenen Anwesenheiten.
- Ein GO ins Zimmer zur Planzeit ist noch ein neuer Name, auf den eine Rast wartet (`W-zeit-schlaf-zimmer`).
- Populationen und Gefahr des Umlands, Brett-Jagdort mit Elternort-Vorrang, `habitat`.
- Entfernen der `arrive`-Prüfungen, der Ortsketten-Populationen, von PLACE ANCESTRY und `area`.
- Das gestufte Verzeichnis ohne Geschwister und Kinder (nicht umgesetzt).
- Offene und gekoppelte Reise, `halt`.

**Paket 4 (Narrationsübernahme):**

- Anwesenheitszeile (§13.7): die beiden verlorenen Anwesenheiten ohne Ortswechsel.
- Reihenfolge im selben Zug: bedingte Zahlung, dann Rast (`W-zeit-schlaf-zimmer`).
- Zeit am Ort ohne Reiseabschnitt (`b17-warrior#188`).
- Extractorvertrag: `cluster`, `scope`, `evidence`, Wahrnehmungsmengen. Dazu die Identität einer Person, die nie an einem Ort gebucht war (Marda).
- `unlisted`-Herstellung.

**Paket 5 (Rückbau und Abnahme):**

- Tote Pfade entfernen: D3-Raumausnahme, Gebäudedurchgänge, `PLACE_PARENTS` für Regelsatz 1. Die Live-Smokes `npc169`/`npc172` ersetzen.
- Erste Gold-Referenz für Modern; danach neue Replay-Referenz.
- Kontextmessung an Zuständen, die unter Paket 2 entstanden sind (Abschnitt 3).
- Messung mit echten Modellen nach Budgetfreigabe: Wählt der Planer den bekannten Ort, und verwendet der Extractor die IDs aus PEOPLE OF (Abschnitt 4)?

## 9 · Exakte Commits

Branch `experiment/287-architecture-simplification`, Basis Ende Paket 1 `89a0e8556a41c29b8903f365d25bd975b5a071fc`:

| Commit | Inhalt |
|---|---|
| `a8bd4cb7ee994f590f952cdc489bb82377614d96` | Restkorrekturen GPT-P1-01 bis -05 |
| `a09cb8ce311de6e23f6c5b6d3f18678e8ff97088` | Nachtrag Paket 1C: Brettantwort des Host-Smokes und historische Replay-Aufzeichnungen in Gold |
| `2b668d7841166ac7092664b52e6c60696337d0c2` | Paket 2: flaches Ortsmodell, Weltgedächtnis, PEOPLE OF, Kampfausgangslage (Produkt, Tests, Replay-Abnahme, `docs/TESTS.md`) |
| `3afc89f86b61abf5bd3852fab30882e2d1f1aaa3` | Paket 2: Gegenproben Rückkehr an Originalzuständen des Zielkorpus |

- **Ein Commit für das Produkt:** Die Teilschritte Ortsmodell, Personen, PEOPLE OF und Kampfausgangslage teilen `world.js` und `domain.js`. Tests und Replay-Abnahme gelten nur für den Gesamtstand. Paket 2 ist deshalb ein geprüfter Commit statt vier ungeprüfter Zwischenstände.
- **Umfang:** Produkt (`src`, `content`) 18 Dateien, +271/−99; Tests 44 Dateien, +1764/−450 (davon `accepted.json` und 3 neue Testdateien); Werkzeuge und Dokumentation 5 Dateien, +53/−10.

Dieser Bericht liegt auf `main`.

## 10 · Hinweise für die Gegenprüfung

1. **Inneres = Ort:**
   - `place_refs.js` (`FLAT_PARENTS`, `placeParent`, `holderOf`, `narratedInside`) sowie `world.js` (`resolvePlace`, `insideHere`, `passage` mit dem frühen Ausstieg, der seine Orte zurücknimmt) und `firewall.js arrive`.
   - Frage: Kann ein Inneres hinter einem aktiven Hindernis jetzt ohne `attempt` erreicht werden? Die Replay-Tests T4, V6, E2 und A1c sichern es; gibt es einen weiteren Pfad?
2. **Identität:**
   - `world.js keptHere` (genau eine Person mit Heimat hier), `awayElsewhere` und die Rückkehr über `admitPresence` an der Heimat.
   - Der neue Grund unter `npc_continuity`: Eine woanders gemeldete Person wird nicht hier aufgenommen. Ist das mit §13.8 vereinbar?
3. **PEOPLE OF:**
   - `catalog.js peopleOf`: Auswahl, Rangfolge, geschützte Einträge, Perspektive (nur der Name, den er kennt).
   - `knowledge.js selectPeople`, `context.js buildContext` (Plätze der Interlocutoren).
   - Frage: Kann eine Person, die er nicht kennt, mit Namen erscheinen?
4. **Anwesenheit:** `position`/`aware` in `world.js` (`presentHere`) und die sechs verlorenen Anwesenheiten. Ist die Übergangszeit bis Paket 3/4 annehmbar?
5. **Unterkunft:** `domain.js` (`state.lodging`, `lodgedAt`) gegen die frühere Prüfung über `services`. Gleich bleibt die Dauer von einem Tag am Ort. Nicht mehr gelesen wird ein Dienst ohne Ort.
6. **Replay-Abnahme:** 172 neue Einträge mit Fingerabdruck in `tests/replay/reference/accepted.json`. Mechanische Einträge sind einzeln begründet, Protokolleinträge gruppenweise gleich formuliert.
7. **Korpus und Gegenproben:**
   - `node tools/corpus/run.mjs --gold` reproduziert die Messung; `--engine <Checkout von a8bd4cb7>` misst das Ende von Paket 1.
   - `node --test tests/v4/arch2_p2_corpus_return.test.js` zeigt die Gegenproben.
8. **Rückbau im Paket:** Die alten Raum- und Durchgangspfade sind für Regelsatz 1 und ältere Spielstände stehen geblieben, statt sie in Paket 2 zu entfernen (§13.9: „Rückbau geschieht bereits in dem Paket, das die Verantwortung ersetzt“). Begründung: Es gibt keine Migration, und Regelsatz 1 nutzt sie weiter. Vorgeschlagen ist die Entfernung in Paket 5. Das ist eine Abweichung zur Entscheidung.
