# User19 · T1–11 auf .268 · unabhängiger Gegenreview (Claude)

29.11.2026 · Produkt `67d39aadee9c118df2aa317dff0f5414913a50f0` (Build 4.3.0-c.6.6.268) · GLM-5.3-Flash · Narrator-Karte mit Revisionszeile .211

Erstellt von Claude im Auftrag des Nutzers. Der Dateiname folgt dem Auftrag. Ergänzt den [GPT-Review](REVIEW.md), das [Spielerfeedback](PLAYER_FEEDBACK.txt) und die [PULSE-Designidee](PULSE_DESIGN_IDEE.md).

Für diesen Review gab es keine Produktänderung, keinen Providerrequest, keine .269 und keine Änderung am persönlichen ST-Profil. Skripte und Daten: [claude_gegenreview/](claude_gegenreview/README.md).

**Einordnung der Aussagen:**

| Kennzeichnung | Bedeutung |
|---|---|
| **bestätigt** | offline reproduziert oder an Code und Originaldaten nachgewiesen |
| **plausibel** | Ursache passt zu Prompt und Code, ist aber nicht isoliert bewiesen |
| **nicht reproduziert** | Vermutung ohne Nachweis |
| **Designidee** | Vorschlag, der eine Nutzerentscheidung braucht |

## 1. Quellen und Reproduktion

- **ST-Log.** `restore_log.py` hat den Log aus den 13 Teilen wiederhergestellt: 3.318.448 Bytes, SHA-256 wie im Manifest. Die Ausgabedatei liegt nur lokal und ist nicht eingecheckt.
- **Zuordnung.** `st_answers19.py` ordnet alle 27 physischen Requests den Nachrichten zu: 8 Planner, 1 Board, 9 Narrationen (textgleich geprüft), 9 Extraktionen. Prompttokens stimmen mit den Records überein.
- **Treue Reproduktion.** `replay19.mjs` spielt alle archivierten Antworten durch die echte Runtime auf `67d39aad`: **20 von 20 Verarbeitungsschritten eventgleich**, keine Foldfehler. Endstand: `loc.the_fork_on_the_old_quarry_track.the_flooded_den_under_the_brambles`, 12:35 (Minute 755).
- **Gefalteter Save** (`states19.mjs`): Ab T8 steht `scene.approaching` durchgehend auf `loc.mossback_warrens`. Die Reise zum Dungeon gilt mechanisch also weiter als unterwegs. `feat.1` („the dark pool“) ist ein aktives Hindernis im Den. Die einzigen Threads sind `thread.t9.1` (Loch, Zeichen) und `thread.t10.1` (Wallow-Kreatur, Bedrohung).

## 2. AP1 · PULSE und Weltkontinuität T8–11

### 2.1 Verlust der beiden NPCs an der Weggabelung: bestätigt

Die Extraktion von M16 schreibt bei beiden Personen `at: {"new":"the fork on the old quarry track","kind":"site","parent":"realm.duskreach"}`. Das ist die flache Form. Das Schema erwartet eine Orts-ID, `{new:{name,kind,parent}}` oder `null`. **Im selben Antwortobjekt nutzt das `arrive` die richtige verschachtelte Form** für genau diesen Ort.

Die Folge:
- zwei Schemaablehnungen (`person.new:schema`);
- vier Folgeablehnungen `npc_continuity` (armed, aware, Thread, occupation);
- `pulse.outcome.persisted`: persons 0, threads 0, places 1.

**Warum es keine Reparatur gab:** Die Extraktionsreparatur (`runtime.js` 1225–1252) läuft nur bei Fehlern auf Antwortebene, fehlenden Erwartungsschlüsseln oder `issues`. Schemafehler einzelner Deltas verwirft sie still. Das ist so gewollt, damit der Rest der Antwort gilt.

**Gegenprobe** (`probe19_personat.mjs`, dieselbe archivierte Antwort, nur `at` geändert):

| Variante | Personen | Thread | Fakten | Ablehnungen |
|---|---|---|---|---|
| Original | – | – | – | 6 |
| `at` verschachtelt | Holzfäller anwesend | `thread.t8.1` (Schleifspur) | 4 Fakten zum Holzfäller | nur `person.new:ambient` (Mädchen, `relevant:false`) |
| `at: null` | identisch mit verschachtelt | identisch | identisch | identisch |

**Ergebnis der Probe:**
- Allein das falsch verschachtelte `at` kostet Holzfäller, Thread und Wissen.
- Das Mädchen ginge auch mit richtigem Format nach geltender Regel verloren, weil es als nicht relevant gemeldet ist. Das ist kein Fehler.
- Zwei kleinere Mängel in derselben Antwort bleiben: Die Wahrnehmung kam als Fakt `p:"aware"` statt als `aware`-Delta, Alarics Wahrnehmung bleibt deshalb leer. Der Mystery-Thread hat ohne `recall_at` keine Beteiligten (`who`). Beides ist regelkonform und blockiert nichts.

**Empfehlung:** Eine deterministische Formkorrektur beim Parsen. Ist `at.new` ein String mit `kind`/`parent` daneben, wird es in die verschachtelte Form umgeschrieben. Entspricht das Ziel dem `arrive` derselben Antwort, gilt `null` (anwesend). Das ist eine Formkorrektur, keine Lockerung der Regeln, und kostet keinen zusätzlichen Modellaufruf.

### 2.2 Fehlende Übernahme des Standpunkts in T9: bestätigt, geringe mechanische Folge

Die Extraktion meldet als Standpunkt „the ground dipped into a hollow where a stream oozed through mud, and the track led straight to the water and stopped at the bank“. Das sind zwei Sätze der Erzählung, mit „, and“ verbunden und um „barely more than a trickle“ gekürzt.

`narratedEvent` lehnt das Gesamtzitat ab („its words are not in the reply“). Beide Teilzitate werden einzeln anerkannt (`probe19_standpoint.mjs`). Deshalb entsteht kein `scene.focus` (`world.js` 2309–2313). Die Ablehnung ist nirgends vermerkt, weder als `delta.rejected` noch als Reparaturgrund.

**Mechanische Bedeutung: gering.** Die Annäherung bleibt am selben Ort. Es geht nur der beschriebene Standpunkt verloren. Das Loch in T10 wird trotzdem korrekt als Unterort der Gabelung angelegt.

**Empfehlung:** Scheitert das Gesamtzitat, das letzte belegte Teilzitat übernehmen. Zusätzlich den Fehlschlag als Diagnose vermerken. Keine Pflicht, jeden Schritt als eigenen Ort anzulegen.

### 2.3 Narrative Verknüpfung der unabhängigen Höhle mit Mossback Warrens: Ablehnung korrekt, Ursache plausibel

**Was geschah:**
- **M20:** Der Narrator schreibt „Mossback Warrens' true entrance, or a way into it“.
- **Extraktion M20:** Sie bucht den Den als eigenen Innenraum der Gabelung, dazu den Pool als Hindernis und `passage to: loc.mossback_warrens`. Die Passage wird mit `dungeon_way` abgelehnt, und das ist richtig: Mossback hat seine eigenen Zugänge, und eine erzählte Verbindung schafft keine neue.

**Plausible Ursachen** (nicht isoliert bewiesen):
1. **Geografie aus der Quest.** Die Questerinnerung (in M18–M22 jeweils 454–496 Tokens, nie gestrichen) enthält „The mossy hill is visible before the entrance“. M16 hatte selbst „a low green-capped hill“ östlich der Gabelung erzählt. Die Den-Wand ist „green with the same moss that capped the quarry hill“. Aus diesen Bausteinen leitet das Modell eine Verbindung ab.
2. **Die Reise gilt weiter.** `approaching` steht noch auf Mossback, aber der Prompt sagt dem Narrator nicht, dass der Abstecher eine Unterbrechung der Reise ist. Er sieht nur „GOES — to the hole under the brambles“ und die vollständige Questerinnerung. Die Zeile QUEST PLAY verbietet Questkomplikationen nur in Szenen ohne Bezug, und die Szene liegt formal auf dem Weg zum Questziel.

**Kontextgewichtung (Prüfauftrag):** Bestätigt ist, dass die Questerinnerung in allen Narrationen T8–T11 vollständig mitging. In M22 wurde stattdessen `relevant` (367 Tokens) gestrichen. Die ausdrücklich gewählte Nebenhandlung (Schleifspur, Loch) steht nur in Threads und Fakten, also in den Abschnitten, die zuerst wegfallen.

**Empfehlung:** Ein kurzer Ortshinweis bei einem Abstecher, etwa „Detour from the journey to Mossback Warrens; Mossback is still ahead and not reached“. Die Questerinnerung kompakt halten, solange die aktuelle Handlung nicht die Quest selbst ist. Keine Lockerung der Dungeon-Topologie.

### 2.4 Tatsächlich verfügbare Information nach Ablehnung der Dungeonverbindung: bestätigt, Lücke

Der Narratorprompt von M22 enthält **keinen Hinweis**, dass die Steintür kein Zugang zu Mossback ist. Ein Korrekturmechanismus existiert, etwa für ungebuchte Dungeongegner in Threads (`dungeon_foe_thread`). Die Ablehnung `dungeon_way` erzeugt aber keine Korrektur.

Die einzige Information zur Tür ist damit der eigene Satz des Narrators aus M20 im Chatverlauf. In T11 erzählt der Narrator folgerichtig die erste Galerie von Mossback.

Das entspricht dem User18-Muster bei R9: Eine abgelehnte oder fehlende Buchung bleibt ohne Gegenstimme, und der eigene falsche Satz setzt sich durch.

**Empfehlung:** Bei `dungeon_way` (und bei abgelehnter `passage` in einen bekannten Dungeon) eine einzeilige Korrektur für die nächste Narration, etwa: „The stone door in the flooded den is not an established way into Mossback Warrens; where it leads is not yet known.“ Das ist eine bestehende Struktur, kein neuer Validator.

### 2.5 Mechanische und erzählerische Divergenz in T11: bestätigt

Der Planner meldet `go new "the steps down beyond the stone door"`, ein eigenständiger neuer Ort. Die Extraktion meldet dagegen eine Ankunft in „first gallery of Mossback Warrens, level 1“ mit Mossback als Elternort. Die Engine lehnt korrekt ab:

| Ablehnung | Grund |
|---|---|
| `passage` | nicht das Reiseziel des Zugs |
| `scene_context` (2×) | Folgebeobachtungen nach unbestätigter Ankunft |
| `arrival_evidence` | gemeldete Ankunft ohne passendes `arrive` |
| `travel_time` (10 Minuten) | kein gebuchter Reiseweg für diese Zeit |

**Stand nach T11:**
- Mechanisch: Den, 12:35, kein Gegner, kein Dungeonabschnitt.
- Erzählt: Mossback, Ebene 1, zwei Goblinstimmen.
- PULSE spielte in T9–T11 keine Rolle: Alle drei Würfe blieben geschlossen. Die Abfolge kam allein durch Spielerentscheidungen und die Narration zustande.

### 2.6 Sinnvolle Fortsetzung ohne Neustart: bestätigt (offline)

`continue19.mjs` prüft den Weg auf dem Originalsave:
1. In M20 den Satzteil „Mossback Warrens' true entrance, or a way into it, though the pool …“ zu „A way on, though the pool …“ kürzen. Das löst eine neue Extraktion von M20 aus.
2. M21 und M22 löschen und „*i walk down the steps*“ erneut senden.

**Ergebnis:** Meldet die neue Extraktion eine Ankunft an einem eigenständigen Ort unter dem Den, wird sie ohne Ablehnung gebucht: `…the_flooded_den_under_the_brambles.the_stair_below_the_stone_door`, +10 Minuten. Mit der archivierten Mossback-Antwort bleibt alles beim abgelehnten Stand.

**Was das kostet und was offen bleibt:**
- Der Weg kostet zwei echte Aufrufe (Extraktion M20, dann der T11-Zug mit Planner, Narration und Extraktion).
- Ob GLM ohne den Mossback-Satz tatsächlich eine eigenständige Treppe erzählt, ist offline nicht belegbar.

**Alternativen:**
- **Zur Gabelung zurück und die Reise fortsetzen.** Das geht nur per Freitext, denn `#go loc.mossback_warrens` ist vom Den aus keine bekannte Route (`route19.mjs`: `knownRoutes` leer). `approaching` bleibt gesetzt.
- **Holzfäller und Tochter.** Ohne Formkorrektur aus 2.1 lassen sie sich nur über eine neue Extraktion von M16 zurückholen. Mit .268 kann dasselbe Formatproblem wieder auftreten. Mit der Formkorrektur würde eine neue Extraktion den Holzfäller sicher erhalten.

Ich empfehle die Fortsetzung **erst nach einer eventuellen Formkorrektur**, oder bewusst ohne die beiden NPCs. Erzählter und mechanischer Standort dürfen nicht stillschweigend gleichgesetzt werden.

## 3. AP2 · PULSE-Häufigkeit und Varianten

### 3.1 Datengrundlage

`pulse_scan.py` durchsucht alle 415 Dateien auf main, die `pulse.rolled` enthalten, einschließlich Tar-Archiven.

**Deduplizierung:**
- Ein Wurf wird über Seed, Zug, Wurfwert, Chance und Ort erkannt; Kopien ohne Seed werden zusammengeführt.
- Ausgeschlossen sind Nachspiele mit anderem Build (`replay-*`, `historisch-*`, `vierte_option`, `kontinuitaet_211/`).
- Ergebnis: **494 eindeutige berechtigte Würfe** aus 72 Wurffolgen und 15 Kampagnenseeds, davon 137 persönlich und 357 automatisiert.

**Einschränkungen:**
- Automatisierte A/B-Gabelungen teilen sich Seed und Anfang.
- Die Reiseunterbrechung ist über das spätere Erreichen des GO-Ziels bestimmt. Runs, die vorher enden, gelten als nie erreicht.

### 3.2 Tatsächliche Häufigkeit

| Gruppe | Würfe | offen | beobachtet | mittlere p |
|---|---:|---:|---:|---:|
| alle | 494 | 103 | 20,9 % | 21,3 % |
| persönlich | 137 | 29 | 21,2 % | 19,3 % |
| automatisiert | 357 | 74 | 20,7 % | 22,1 % |
| Reise (travel) | 87 | 42 | **48,3 %** | 50,2 % |
| Wildnis (wild) | 137 | 35 | 25,5 % | 25,9 % |
| Straße | 17 | 3 | 17,6 % | 13,9 % |
| Innenraum | 234 | 18 | 7,7 % | 8,4 % |
| Dungeon | 19 | 5 | 26,3 % | 21,3 % |

**Tageszeit:** Fast alle Reisewürfe fallen auf den Tag (82 von 87). Abend und Nacht sind mit 2 bzw. 3 Reisewürfen statistisch bedeutungslos.

**Einfluss des Fehlwurf-Counts bei Reisen:**

| Fehlwürfe davor | Würfe | beobachtet | mittlere p |
|---|---:|---:|---:|
| 0 | 11 | 36 % | 36,8 % |
| 1–2 | 23 | 35 % | ≈ 43 % |
| 3 | 19 | 63 % | 51,1 % |
| 4 | 10 | 40 % | 56,4 % |
| 5+ | 24 | 58 % | 60,0 % |

**Erste Dungeonreise je Kampagne:**
- **Ausgelöst in 10 von 14 Fällen (71 %), persönlich in 10 von 13 (77 %).** Das bestätigt die Erinnerung des Spielers.
- In 10 dieser 14 Fälle standen genau **drei** Innenraum-Fehlwürfe davor (Ankunft, Registrierung, Board). Die Chance lag damit bei 50,75 %.
- **Das ist kein Zufall von User19, sondern eine Folge des immer gleichen Kampagnenanfangs.** Der gemeinsame Count überträgt die drei sicheren Innenraumzüge auf die erste Reise.

**Art der ausgelösten Ereignisse:**
- Insgesamt: meeting 28, danger 19, trace 18, strange 14, life 14, obstacle 9, trouble 1.
- Auf Reisen: meeting 15, danger 12, trace 8, obstacle 4, strange 3.

**Reiseunterbrechungen** (42 ausgelöste Reise-PULSE mit Ziel):

| Ausgang | Anzahl |
|---|---:|
| Ziel noch im selben Zug erreicht | 10 |
| Ziel später erreicht | 20 |
| Ziel nie erreicht (Run endete oder Spieler wich ab) | 12 |

Wurde das Ziel später erreicht, kostete das **im Median 2, im Mittel 3,1 zusätzliche Spielzüge**, maximal 15.

**Persistenz** (102 ausgelöste PULSE mit `pulse.outcome` v2):
- 96 mit gespeicherter Folge (Person, Kreatur, Thread, Feature, Objekt oder Kampf), 6 ohne.
- Keine abgelehnten PULSE-Deltas.
- User19 T8 ist einer der 6 Fälle ohne gespeicherte Folge, und zwar wegen 2.1, nicht wegen PULSE.

### 3.3 Das bestehende System

`p = min(60, 1,75 × base, base × (1 + 0,15 × misses))` mit einem gemeinsamen Count über alle Frames (`pulse.js` 330–332, `rules.json` `pulse`). Die Reisebasis kommt aus dem globalen `travel.leg_event_pct` = 35 und gilt für jede Route gleich.

`rules.json` nennt die Werte selbst „provisional values for the first natural test, no world law“. Einen kanonischen Risikowert je Route gibt es nicht. Vorhanden sind nur Gebietsstufen (AREA LEVELS) und Ortsarten.

### 3.4 Simulation (`pulse_sim.py`, Ergebnis in `pulse_sim_ergebnis.txt`)

**Methode:**
- **Analytisch:** Chance der ersten Reise nach den üblichen drei Innenraum-Fehlwürfen, und die Chance auf mindestens ein Ereignis in fünf gleichen Würfen.
- **Monte Carlo:** die 72 historischen Wurffolgen mit ihrem echten Frame-/Tageszeitmix, je 4.000 Läufe, mit frischen Würfen. Die Simulation des aktuellen Systems trifft die Beobachtung (Reise 45,1 % gegen 48,3 %, Innenraum 7,9 % gegen 7,7 %). Das Modell ist damit plausibel validiert.
- **Dungeon-Frame:** bleibt in allen Varianten unverändert, weil der Dungeon ein eigenes Begegnungssystem hat.

**Geprüfte additive Werte:** Grundwert 3 % plus Umgebung (sichere Route +4, normaler Reiseweg +7, Wildnis +12, Straße +2, Innenraum 0), Nacht +5 und Abend +2 nur in riskanter Umgebung, Kappe 40 %.

| Variante | erste Dungeonreise (analytisch) | ≥1 in 5 Reisewürfen | MC Reise | MC Wildnis | MC Innenraum | Fenster je 10 Würfe | MC erste Dungeonreise |
|---|---:|---:|---:|---:|---:|---:|---:|
| V0 .268 | 50,8 % | 95,4 % | 45,1 % | 26,0 % | 7,9 % | 1,87 | 46,7 % |
| V0s .268 mit getrennten Counts Reise/Szene | 35,0 % | 95,4 % | 39,3 % | 25,1 % | 7,9 % | 1,76 | 35,9 % |
| M1 .268-Formel, Reisebasis 20/24/28, getrennt | 20,0 % | 78,0 % | 23,2 % | 25,6 % | 8,0 % | 1,47 | 20,7 % |
| A1 additiv, +1 je Fehlwurf (max 10), gemeinsam | 13,0 % | 47,3 % | 13,0 % | 18,4 % | 5,9 % | 0,96 | 12,5 % |
| A2 = A1 mit getrennten Counts | 10,0 % | 47,3 % | 11,5 % | 17,8 % | 5,5 % | 0,92 | 10,2 % |
| A3 = A2, +2 je Fehlwurf (max 10) | 10,0 % | 53,1 % | 12,4 % | 19,2 % | 7,0 % | 1,00 | 10,4 % |
| A4 = A2, bekannte sichere Route +4 | 7,0 % | 37,6 % | 8,4 % | 17,8 % | 5,6 % | 0,86 | 7,3 % |
| A5 = A2, Reiseweg +12 | 15,0 % | 60,6 % | 16,3 % | 17,6 % | 5,6 % | 1,01 | 15,3 % |

**Beobachtungen:**
1. **Getrennte Counts allein** beseitigen die Übertragung vom Kampagnenanfang (erste Reise 50,8 % → 35 %), lassen die Reise aber das häufigste Ereignisfenster.
2. **Der additive Vorschlag** halbiert die Gesamtrate ungefähr (1,87 → 0,9–1,0 Fenster je 10 Würfe). Reise fällt von ≈ 45 % auf 11–16 %. Wildnis wird dann häufiger als Straßenreise, was zur Erzähllogik passt.
3. **Die größte Hebelwirkung hat der Reisewert**, nicht der Count. Zwischen A2, A3 und A5 entscheidet im Wesentlichen der Umgebungswert der Straße.
4. **Eine Abstufung nach Routenrisiko** (sicher +4, normal +7, Wildnis +12, gefährlich +17) ergibt bei der ersten Reise 7 / 10 / 15 / 20 % mit getrenntem Count. Sie braucht aber einen kanonischen Risikowert je Route oder je Gebiet. Den gibt es heute nicht.

### 3.5 Entscheidungsvorlage (Designidee, keine Implementierung)

| Entscheidung | Optionen | Meine Empfehlung |
|---|---|---|
| Count | gemeinsam / getrennt Reise ↔ Szene | **getrennt.** Unabhängig von der Rate beseitigt das den systematischen Anfangseffekt. Innenraumgespräche laden die nächste Reise nicht mehr auf. |
| Formel | multiplikativ beibehalten / additiv mit Kappe | **additiv.** Leichter zu lesen, keine Verstärkung durch den Faktor 1,75, begrenzter Count +1 je Fehlwurf (max +10), Kappe 40 % |
| Zielrate Reise | ≈ 10 % (A2) · ≈ 15 % (A5) · ≈ 20 % (M1) je Reisewurf | Nutzerentscheidung. Nach dem Feedback eher 10–15 %, damit Ereignisse auf bekannten Wegen die Ausnahme bleiben. |
| Routenrisiko | ohne / mit Abstufung | **zunächst ohne.** Erst wenn ein kanonischer Risikowert festgelegt ist (z. B. aus Gebietsstufe, Wildnis vs. Straße, Wachen am Ziel); vorher eine Wildnisroute nicht als sichere Straße behandeln |
| Nacht/Abend | Zuschlag immer / nur in riskanter Umgebung | nur riskant (+5 / +2). Die historischen Daten enthalten zu wenige Nachtreisen für eine belastbare Aussage. |

Unverändert bleiben sollen Dungeon, Pause/Rast, Suche, Kampf, Gefahrenlage und die deterministischen Replay-Grenzen. Eine Garantie für eine ereignisfreie erste Reise gibt es nicht, und nach N Nachrichten wird kein Ereignis erzwungen. Kein Tuning auf den User19-Seed: Der Anfangseffekt ist in 10 von 14 Kampagnen belegt.

## 4. AP3 · Weitere Befunde

### U19-R4 · Gerade erzeugter Gildenauftrag als vergeben: bestätigt

Der Narratorprompt von M12 enthält wörtlich:
- „these official listings have JUST become available: do not claim, withdraw or retroactively remove any of them during this first display“;
- „Any [listed] contract stays available when an NPC takes the paper copy“.

Der Narrator lässt die Armbrustschützin trotzdem den Millpond-Zettel nehmen („That one's spoken for“).

Die Extraktion speichert `fact quest.thin_the_millpond_snappers margin_note "…took the millpond slip…"`. Die vorhandene Firewall (`firewall.js` 54, 329–335) greift nicht: `GUILD_QUEST_STATE` kennt „taken“, nicht „took“ oder „spoken for“. Der Auftrag bleibt mechanisch `[listed]` und annehmbar. Der Fakt erscheint aber ab M18 in der Questerinnerung des Narrators und bleibt als Widerspruch stehen.

**Mechanische Bedeutung:** mittel-niedrig, weil nichts gesperrt ist. Narrativ bleibt der Widerspruch dauerhaft.

**Empfehlung:** Keine neue Wortliste. Strukturell sollen freie Fakten über eine Gilden-Contract-ID grundsätzlich als `quest.detail` (Erinnerung) gelten oder abgelehnt werden. Ihr Status bleibt Sache der Engine.

### U19-R5 · Pool als aktives Hindernis, Umgehung als Fakt: Beobachtung, mechanisch fast bedeutungslos

`feat.1` „the dark pool“ ist ein aktives `obstacle`. Ein Hindernis sperrt nur Wege, deren Name ein Wegwort enthält (Tür, Tor usw.; `commands.js` 450–495), und Gegenstände, die darin liegen (`shut_in`). Ein Pool ohne Wegwort sperrt nichts.

Der Fakt „status crossed“ der Extraktion ändert das Feature nicht. Das ist harmlos. Eine Würfelpflicht oder automatische Sperre ist nicht angezeigt. Hinweis: Ein ausdrückliches `attempt` am Pool würde mit `difficulty:null` geprüft; ungetestet.

### U19-R6 · Messstab als Arcane Focus: bestätigt, reale Lücke mit Spielerbeteiligung

Das Objekt `obj.t8.brass_measuring_rod` hat das Profil `arcane_focus` mit MATK 10 und Wert 80 cp, liegt frei auf der Theke der Gildenhalle und ist keinem Besitzer zugeordnet. Zum Vergleich: Alarics Startstab hat MATK 6.

`probe19_rod.mjs` sendet nach M10 eine synthetische TAKE-Eingabe. Ergebnis: „TAKES — brass measuring rod along“, Halter `pc`. Am ersten Spieltag wäre so eine stärkere Waffe und 80 cp Wert ohne Widerstand erreichbar. Im Run wurde das nicht genutzt.

**Empfehlung:** Kein Sonderfallpatch für Messgeräte. Zu prüfen ist, ob ein Objekt, das eine anwesende Person vorzeigt („from under the counter he brought up …“), als deren Besitz gebucht werden kann. Dann gilt für ein TAKE die normale Übergaberegel. Bis dahin beobachten.

## 5. Zusammenfassung nach Kennzeichnung

| Kennzeichnung | Befunde |
|---|---|
| **bestätigt** | 2.1 NPC-/Thread-/Wissensverlust durch flaches `person.new.at`, stille Verwerfung ohne Reparatur · 2.2 Standpunkt aus zusammengesetztem Zitat verworfen, ohne Vermerk · 2.4 keine Narratorkorrektur nach `dungeon_way` · 2.5 Divergenz T11 · 3.2 erste Dungeonreise in 10 von 14 Kampagnen ausgelöst, Anfangseffekt des gemeinsamen Counts · R4 Firewall-Lücke · R6 Messstab als nehmbarer MATK-10-Fokus |
| **plausibel** | 2.3 Verknüpfung über Questgeografie und fortbestehendes `approaching` ohne Abstecherhinweis · Questerinnerung verdrängt die gewählte Nebenhandlung |
| **nicht reproduziert** | Ob GLM nach der Korrektur von M20 tatsächlich eine eigenständige Treppe erzählt · Wirkung der Korrekturzeile aus 2.4 und des Abstecherhinweises aus 2.3 auf eine echte Narration · `attempt` am Pool mit `difficulty:null` |
| **Designidee** | PULSE: getrennte Counts, additive Formel mit Kappe, Zielrate je Reise 10–20 %, Routenrisiko erst mit kanonischem Wert · Abstecherkennzeichnung im Ortsblock · Fakten über Gilden-Contracts nur als Erinnerung |

## 6. Empfohlene Reihenfolge (keine .269 ohne Nutzerentscheidung)

1. **Kleine Korrekturen ohne Designfrage**, falls ein Patch freigegeben wird:
   - Formkorrektur für `person.new.at` (2.1);
   - Fallback auf das Teilzitat beim Standpunkt (2.2);
   - Korrekturzeile nach `dungeon_way` (2.4);
   - Fakten über Gilden-Contracts als Erinnerung (R4).
   Alle vier sind deterministisch und ohne zusätzliche Modellaufrufe.
2. **PULSE:** Der Nutzer entscheidet anhand von 3.5, mindestens über getrennte Counts und die Zielrate je Reise. Danach eine Implementierung mit Replay-Abgrenzung, weil sich die historischen Würfe deterministisch verschieben.
3. **Abstecherhinweis und kompakte Questerinnerung (2.3)** erst mit einer freigegebenen Narrationsprobe, weil die Wirkung modellabhängig ist.
4. **R5 beobachten. R6 nur strukturell über die Besitzzuordnung angehen**, nicht als Sonderfall.
5. **User19 fortsetzen** nach 2.6, idealerweise nach Punkt 1. Falls ohne Patch: bewusst ohne Holzfäller und Tochter.
