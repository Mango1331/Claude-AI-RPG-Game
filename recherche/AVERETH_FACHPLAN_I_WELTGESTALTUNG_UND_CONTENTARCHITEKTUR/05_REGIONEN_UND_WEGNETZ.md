# Fachplan I · Beleg 05 – Regionsgerüst und Wegnetz (I-P4/I-P5)

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Forschung I Beleg 01](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/01_GEOGRAFIE_UND_REISE.md) · [Codebelege](01_CODEBELEGE_278.md)

**Status:** **[T]** neuer technischer Vorschlag auf Grundlage von ENT-195–ENT-199, ENT-219, ENT-220 · **[E]** unverbindliche Contententwürfe (Regionen, Wege, Gewässer der drei Startreiche). Die Kartenentwürfe aus Forschung I bleiben Autorenartefakte; dieser Beleg legt keine vollständige Spielkarte fest.

---

## 1. Ausgangslage im Produkt .278 [P]

Zeilen in [Beleg 01 §2](01_CODEBELEGE_278.md#2-ortsbaum-ortswissen-und-reise).

| Baustein | Produktbestand | Folge für Regionen und Wege |
|---|---|---|
| Ortsarten | `PLACE_KINDS` enthält `region`; `PLACE_PARENTS` erlaubt Region unter Reich oder Region und als Eltern von `wilderness`, `settlement`, `site` (`domain.js:25–35`) | Die Hierarchie ist vorbereitet; kein neuer Ortstyp nötig. |
| Nutzung von `region` | nie geseedet; nur in Ausschluss- bzw. „wie Reich“-Listen (`world.js:1468, 2849, 2985, 3303`, `movement.js:237`, `guild.js:689`, `context.js:968`, `knowledge.js:517`); der Extractor darf `{new: {kind: 'region'}}` anlegen (`extract.js:40–49`) | Der Code behandelt Regionen schon heute wie Reiche. Gleichzeitig kann die Erzählung heute beliebige „Regionen“ anlegen. |
| Reich als Straße | Reisehalt und Unterwegs-Ereignis werden am Reich gebucht (`roadWindow = realmOf(start)`, `world.js:1183–1187`); neue Halteorte hängen am Reich, ohne `near` | Mit Regionen wird die Region die Straße innerhalb der Landschaft. |
| `realmOf`/`settlementOf` | laufen die Elternkette hinauf (`domain.js:431–432`) | Eine Region zwischen Reich und Siedlung bricht beide nicht. |
| Startbaum | 23 Orte: 5 Reiche, 8 Siedlungen (Eltern: Reich), 6 Gildenhallen, 3 Dungeons (Eltern: **Reich**, `near` = Stadt, `where` = Prosa), Startpunkt | Inhaltsdungeons hängen heute am Reich; ihre Lage ist nur Text. |
| Ortswissen | `known`: undefiniert (bekannt), `unknown`, `reported`, `visited`, `false`; Bericht als Extractor-Delta `place.reported` → `place.updated`; Ankunft markiert Ort **und alle unbekannten bzw. berichteten Vorfahren** als `visited` (`known.js:83–92`) | Eine Region würde heute bei der ersten Bewegung in einen Ort unter ihr automatisch „besucht“. |
| Reisezeit | Minuten aus dem Extractor-Delta `time {during: travel}`; Untergrenze 15 Min. wenn Start und Ziel dieselbe Siedlung haben, **auch zwischen zwei Wildnisorten** (`null === null`), sonst 60 (`world.js:2310–2321`); Kappe 7 Tage je Antwort (Reise), 12 h (neuer Ort), 2 h (lokal) | Es gibt kein Entfernungsmaß; derselbe Weg wird jedes Mal neu erzählt. |
| Bekannte Wege | `knownRoutes` nur innerhalb derselben Siedlung bzw. desselben Dungeons; `s.links` sind Wege zwischen Räumen von Gebäuden, Höhlen und Dungeons; „Outside dungeons every way is free“ (`dungeon.js:236–238`) | Der Name `links` ist belegt; ein Wegnetz braucht einen eigenen Namen. |
| PULSE | genau ein Fenster je Spielernachricht, Chance unabhängig von Strecke und Dauer | Wegstufen dürfen keine zusätzlichen Fenster erzeugen (ENT-220). |
| Karten | nur die Dungeonkarte (`ui/model/dungeon_map.js`, schematisch nach Ebene und BFS-Tiefe) | Vorbild für eine spätere Landkarte aus Spielerwissen. |

**Natürliche Belege (Probe P2, Zensus Forschung I):** Ashbridge ↔ Mossback wurde mit 60–330 Minuten gebucht, Glassmere ↔ Glimmerdeep mit 90–180, Alderwatch ↔ Old Crown einheitlich mit 60–80. 94 von 157 Bewegungen fanden innerhalb desselben Wurzelorts statt (Median 15 Minuten).

---

## 2. Varianten für die Regionen

| Variante | Beschreibung | Vorteile | Nachteile | Urteil |
|---|---|---|---|---|
| **R-A Hierarchie** | Region ist echter Elternort von Inhaltssiedlungen, Inhaltsdungeons, Habitaten und organischen Wildnisorten | nutzt vorhandene Elternregeln; Ahnenkette (PLACE ANCESTRY) trägt die Landschaft automatisch zum Extractor; Halteorte und Habitate erhalten eine stabile Gegend; Geschwisterlisten der Kataloge werden kleiner statt größer | berührt die Stellen, die „Reich = Straße“ annehmen (Halteort, `onTheWay`, `travel_options`); Elternänderung der Inhaltsorte im Startbaum | **empfohlen** |
| R-B Überlagerung | Regionen als Knoten unter dem Reich; Orte erhalten nur ein Feld `region` | lässt den Ortsbaum unverändert | zwei parallele Strukturen; jede Abfrage muss beide lesen; Ahnenkette kennt die Landschaft nicht | verworfen |
| R-C nur Lore | Landschaften nur als Lorebook-Text | keine Engine | keine stabile Zuordnung von Habitaten und Ankern (`near`, Händlerknoten) | nur als Vorstufe |

**Warum R-A die Inhaltsorte nicht „verändert“:** Identität, Name, Daten und Mechanik der acht Siedlungen und drei Dungeons bleiben gleich. Nur ihr Elternort im Startbaum einer **neuen** Kampagne wird die Region statt des Reichs. Spielstände älterer Builds werden nicht geladen (Kanon §0); die Einstiegsdungeons bleiben in Etagen, Slots, Tor und Lore bitgleich (ENT-215, ENT-225). Diese Lesart ist eine **offene Nutzerentscheidung I-N4** (Hauptbericht §14), weil WELT-28 „keine Änderung bestehender Inhaltsorte“ als Leitplanke führt.

---

## 3. Region im Ortsbaum (I-P4)

### 3.1 Daten

Neue Liste `content/lore.json regions[]` (Inhalt, kein Zustand). Seed in `seedPlaces` wie die Siedlungen: `place.created`-Felder im Ereignis `campaign.started`, `kind: 'region'`, Eltern Reich, `known: 'unknown'`, `by: 'content'`.

```json
{
  "id": "loc.ashbridge_march",
  "name": "the Ashbridge March",
  "realm": "realm.duskreach",
  "landform": ["river_valley", "farmland", "hills"],
  "lead": "a river vale of fields and burned orchards, with the old quarry hills to the east",
  "waters": ["the Greywater"],
  "windows": [[1, 1], [1, 3], [4, 7]],
  "members": ["loc.ashbridge", "loc.mossback_warrens"]
}
```

| Feld | Pflicht | Verbraucher | Bemerkung |
|---|---|---|---|
| `id`, `name`, `realm` | ja | Ortsbaum | ID im Namensraum `loc.`; damit erhalten organische Kinder IDs wie `loc.ashbridge_march.old_mill` (`world.js:230–231`) |
| `landform` | ja | Habitat-Plausibilität (Erzählung), Kulturkarte | geschlossene Liste aus Forschung I Beleg 08 §4.1 |
| `lead` | ja | Kontextzeile bei Eintritt (≤ 140 Zeichen) | öffentliches Wissen, keine Geheimnisse |
| `waters` | nein | Kontextzeile, Namensversprechen | ENT-198: lokale Flüsse und See |
| `windows` | nein | **später** Prüfung der Board-Habitate (Fenster muss in der Liste liegen) | in I-P4 nur Richtwert für den Boardgenerator |
| `members` | ja | Elternzuordnung der Inhaltsorte im Startbaum | statt eines Felds an jedem Ort; `lore.json locations` und `dungeons` bleiben unverändert |

**Bewusst nicht enthalten** (gegenüber dem Forschungsschema): `populations` (wäre ein zweiter Populationsbestand neben den gebuchten Habitaten), `danger.part` (Teilgebiete sind Wildnisorte, keine Regionsfelder), `borders` (Lore, kein Engine-Verbraucher), `culture` (Kulturkarten hängen am Reich bzw. an Begriffen, Beleg 03).

### 3.2 Wer wird Kind einer Region?

| Ort | Heute | Mit I-P4 |
|---|---|---|
| Inhaltssiedlung, Inhaltsdungeon | Eltern Reich | Eltern Region aus `members`; ohne Region weiter das Reich (Monsterreiche, offene Gebiete) |
| Organischer Wildnisort, Stätte | Eltern = aktueller Ort, hochgereicht bis zu einem erlaubten Vorfahren | unverändert; wer sich in der Region bewegt, erzeugt Kinder der Region |
| Halteort und Unterwegs-Punkt (B1) | Eltern Reich | Eltern **Region des Startorts der Etappe** (Fallback Reich) |
| Board-Habitat | Eltern Reich oder Stadt (`townSite`) | Eltern **Region der Gildenstadt** (Fallback Reich), `near` = Gildenstadt (Fachplan G §3.3) |
| Neue Siedlung der Erzählung | Eltern = aktueller Ort/Reich | wie Wildnisort; Eigenart nach Beleg 04 |
| `{new: {kind: 'region'}}` aus dem Extractor | erlaubt | **nur noch Inhalt und Engine legen Regionen an**; der Extractor bekommt `wilderness` als nächstliegende Art (Umdeutung, keine Ablehnung) |

### 3.3 Wann wird eine Region bekannt? (ENT-196, ENT-219)

| Anlass | Mechanik | Ereignis |
|---|---|---|
| Bericht in der Geschichte | vorhandenes Delta `place.reported` | `place.updated` mit `report` |
| Gildenbrett nennt ein Habitat in der Region | `boardPlaceEvents` meldet Habitat **und** dessen Region (`disclose: 'area'`-Muster aus Fachplan D §6.2) | `place.updated` |
| **Erste Etappe ins Freie** innerhalb der Region | die Engine meldet die Region beim ersten bestätigten Verlassen einer Siedlung ins Umland (`how: 'seen'`, Herkunft: Wegweiser, Reisende, Landschaft) | `place.updated` (Engine-Schritt) |
| Ankunft an einem Ort unter der Region | **keine** automatische Kenntnis über die Ahnenregel | Ausnahme in `visitEvents` für `kind: 'region'` |

**Warum die Ausnahme:** Die Ahnenregel (`known.js:83–92`) würde die Startlandschaft schon beim ersten Gang in die Stadt „besucht“ machen. Physisch darin gewesen zu sein heißt nicht, ihren Namen zu kennen. Die erste Etappe ins Umland ist der erste natürliche Anlass im Sinne von ENT-196; sie erzeugt keinen Pflichtzug.

**Was eine bekannte Region nicht verrät:** ihre übrigen Kinder, Wege, Anker oder Dungeons. `knownPlace`, `travel_options` und die Kataloge filtern weiter je Ort (GPT-I-01).

### 3.4 Kontext

- **Narrator:** Zeile `LANDSCAPE — the Ashbridge March: a river vale of fields and burned orchards …` (≈ 25–35 Tokens) nur beim Eintritt in eine bekannte Region (erste Etappe in ihr oder Wechsel aus einer anderen Region). Unbekannte Regionen erscheinen nie namentlich.
- **Extractor:** Die Region erscheint als Vorfahre in PLACE ANCESTRY (≈ +15 Zeichen je gelistetem Ort). Sie ermöglicht die richtige Elternwahl neuer Orte.
- **Planner:** Regionen sind keine GO-Ziele in der Liste (wie Reiche, `travel_options` `fits`); Freitext „hinaus in die Mark“ führt wie heute auf die Straße.
- **Erwarteter Katalogeffekt:** `catalogPlaces` listet Kinder und Geschwister des aktuellen Ortes. Mit der Region als Eltern sind Geschwister eines Habitats die Orte derselben Landschaft, nicht mehr alle Orte des Reichs. Das sollte das von Forschung F gemessene Katalogwachstum dämpfen. Gemessen ist das nicht; die Abnahme prüft es mit `katalog_wachstum.mjs`.

### 3.5 Betroffene Stellen (Umsetzungsliste I-P4)

| Datei | Änderung |
|---|---|
| `content/lore.json` | `regions[]` für die drei Startreiche (§6) |
| `src/v4/domain.js` `seedPlaces` | Regionen seeden; Eltern der `members` |
| `src/v4/known.js` `visitEvents` | Regionen nicht über die Ahnenregel; Engine-Meldung bei erster Etappe |
| `src/v4/world.js` Halteort (`roadWindow`, `usableRoad`, `stopPlaceFor`) | `regionOf(start) ‖ realmOf(start)`; `usableRoad` akzeptiert `region` |
| `src/v4/movement.js` `onTheWay`/`allowedArrival` | Region wie Reich als Straßenknoten |
| `src/v4/guild.js` `bookBoard` | Habitat-Eltern Region, `near` Gildenstadt |
| `src/v4/extract.js` | `{new: kind region}` → `wilderness` |
| `src/v4/travel_options.js` | Regionen keine Fernziele |
| `src/context.js` | LANDSCAPE-Zeile |
| UI Ortsanzeige | Pfad „Duskreach › the Ashbridge March › Ashbridge“ erst nach Bekanntwerden |

---

## 4. Wegkanten (I-P5)

### 4.1 Varianten

| Variante | Beschreibung | Urteil |
|---|---|---|
| **K-A Inhaltskanten + Projektion gegangener Wege** | kanonische Hauptwege als Inhalt; organische Kanten sind eine **Fold-Projektion** aus vorhandenen Ereignissen (Bewegung und gebuchte Reisezeit) | **empfohlen**: keine neue Eventfamilie, revisionssicher durch Konstruktion |
| K-B eigene Events `route.established` | Engine bucht jede Kante als Ereignis | prüfbarer, aber zweiter Buchungsweg für dieselbe Tatsache (Reise) |
| K-C nur Narratorleitlinie | „einmal Gesagtes gilt“ | wirkt probabilistisch; Probe P2 zeigt die Streuung |
| K-D Koordinaten + Pathfinding | Karte mit Lage und Entfernung | ausgeschlossen (WELT-28, Kanon §10) |

### 4.2 Datensatz einer Kante

```json
{ "id": "route.ashbridge~mossback_warrens",
  "a": "loc.ashbridge", "b": "loc.mossback_warrens",
  "stage": "W2", "way": "track",
  "via": ["the east gate", "the abandoned quarry", "the mossy hill"],
  "bearing": { "from": "loc.ashbridge", "dir": "east" },
  "crossing": null }
```

| Feld | Bedeutung | Regel |
|---|---|---|
| `id` | `route.<a>~<b>` mit **alphabetisch sortierten** Endpunkt-Slugs | richtungslos stabil: Hin- und Rückweg sind dieselbe Kante |
| `a`, `b` | Wurzelorte: Siedlung, Dungeonwurzel, Stätte oder Wildnisort außerhalb einer Siedlung | nie Räume, Viertel oder Innenräume |
| `stage` | W0–W5 | Größenordnung, keine Zeitformel |
| `way` | `road`, `track`, `path`, `river`, `pass`, `none` | Erzählsaat; `river` darf `stage_dir` tragen |
| `stage_dir` (optional) | `{ "a>b": "W2", "b>a": "W3" }` | **nur** bei richtungsabhängiger Ursache (Fluss stromab/stromauf); zu Fuß gilt eine Stufe für beide Richtungen (ENT-199) |
| `via` | 0–3 Wegmarken | Erzähltext, **keine Orte**; kein Wissen über anliegende Orte |
| `bearing` (optional) | Himmelsrichtung von einem Endpunkt aus | nur aus Inhalt oder gebuchtem Bericht; Grundlage der späteren Kartenansicht |
| `crossing` (optional) | `ford`, `ferry`, `bridge`, `pass` oder Orts-ID einer Übergangsstätte | eine Übergangsstätte ist ein gewöhnlicher Ort, keine Kante |

**Organische Kante (Projektion):** `{ "id", "a", "b", "origin": "journey", "ref_minutes": 185, "stage": "W2", "since": {"turn": 14} }`. Kein `via`, kein `bearing`, solange nichts davon gebucht ist.

### 4.3 Entstehung, Wissen, Revision

| Kante | Entsteht | Bekannt für Alaric | Revision |
|---|---|---|---|
| Inhaltskante | im Inhalt (`content/lore.json routes[]`); kein Startereignis, reine Funktion des Inhalts | sobald **beide Endpunkte** bekannt sind (`reported`/`visited`/Startwissen); `via` erst nach dem ersten Begehen oder wenn ein Bericht den Weg beschreibt | entfällt nie; Wissen folgt den Endpunkten |
| Organische Kante | Fold-Projektion beim **ersten direkten Begehen**: Abfahrt aus Wurzelort A, Ankunft in Wurzelort B **in derselben Spielernachricht**, ohne Halt; Stufe aus den gebuchten Reiseminuten | mit dem Begehen | verschwindet mit dem Zug, der die Bewegung gebucht hat; das nächste direkte Begehen setzt sie neu |

**Warum nur direkte Begehungen:** Eine Reise mit Halt über mehrere Nachrichten verteilt die Minuten auf Etappen und Rast. Die Projektion müsste Abfahrt, Halt und Fortsetzung über Züge verbinden. Das ist möglich, aber für die erste Stufe nicht nötig: Die nächste direkte Reise legt die Kante an.

**Warum die Stufe der Inhaltskante Vorrang hat (Probe P2):** Hätte die erste Reise die Stufe gesetzt, wiche sie bei den drei Inhaltsstrecken in 4 von 12 Läufen von der kanonischen Lage ab (zum Beispiel Mossback 60 Minuten statt eines halben Tages). Für organische Orte gibt es keine kanonische Stufe; dort wird die erste direkte Reise zum Kampagnenmaßstab („organisch entstanden“), danach bleibt sie.

**Kein Wegwissen ohne Ortswissen:** Eine Kante zu einem unbekannten Ort ist für Alaric, Planner und Narrator unsichtbar (ENT-219). Eine bekannte Kante verrät keine anliegenden Orte; `via` sind nur Wegmarken.

### 4.4 Wegstufen und Reisebuchung

| Stufe | Richtwert zu Fuß | tolerante Prüfspanne (Vorschlag) | Kanonischer Anker |
|---|---|---|---|
| W0 | 5–20 Min. | – (keine Kante) | Szenenbewegung, Untergrenze 15 Min. bleibt |
| W1 | 1–2½ Std. | 45–210 Min. | Old Crown: eine Reitstunde |
| W2 | 3–5 Std. | 120–420 Min. | Mossback: halber Tagesmarsch; Glimmerdeep: Morgenmarsch |
| W3 | ein Marschtag | 300–720 Min. | Nachbarstädte |
| W4 | 2–4 Tage | 1 920–8 640 Min. (≈ 1⅓–6 Tage) | Startstadt → Hauptstadt |
| W5 | 1–3 Wochen | ab 6 720 Min. (≈ 4⅔ Tage), je Antwort weiter höchstens 7 Tage | Reich → Nachbarreich |

Die Untergrenze der toleranten Spanne liegt bei etwa zwei Dritteln des Richtwerts und deckt damit auch Reittier und Wagen ab, ohne ein Reisemittel-Feld einzuführen. Mehrtägige Werte zählen verstrichene Zeit einschließlich Nachtlager; eine eigens erzählte Rast wird wie heute getrennt gebucht. Die Spannen sind Planungswerte [X] und werden in der Abnahme an natürlichen Läufen nachjustiert.

**Buchungsregeln [T]:**
1. **W0 bleibt unberührt.** Bewegung innerhalb einer Siedlung oder eines Dungeons bucht wie heute (15 Min. Untergrenze, lokale Kappe 2 h). Für W0 gibt es keine Kante (ENT-199: keine zusätzliche Zeit für gewöhnliche Szenenbewegung).
2. **Auf einer bekannten Kante** ersetzt die Untergrenze der toleranten Spanne die heutige pauschale Untergrenze von 60 Minuten. Die Engine hebt zu kurz erzählte Reisen still auf diese Grenze, wie sie es heute mit 60 Minuten tut. Es gibt keine Ablehnung der Ankunft, keine Rückfrage und keine Bestätigungsrunde.
3. **Nach oben** bleibt die Erzählung frei bis zum Doppelten der Spanne; darüber kappt die Engine auf diese Grenze und vermerkt es in der Diagnose, außer der Zug enthält eine gebuchte Ursache (PULSE-Hindernis oder -Halt, Rast, Kampf, Umweg mit Beleg). Das erfüllt ENT-199 („flexible tatsächliche Reisedauer bei belegter Ursache“).
4. **Teilreise:** Die Untergrenze gilt erst bei Ankunft am Ziel und wird um die auf derselben Reise bereits gebuchten Reiseminuten verringert (Fortsetzung über ein Reiseziel `intents`). Ein Halt bucht wie heute nur die tatsächlich vergangene Zeit.
5. **W5:** Die Antwortkappe von 7 Tagen bleibt. Eine W5-Reise braucht damit wie heute zwei bis drei Spielernachrichten; jede hat ihr eines PULSE-Fenster. Wegstufen erzeugen **keine** zusätzlichen Fenster (ENT-220). Die KNOWN-WAY-Zeile nennt einen natürlichen Zwischenhalt (bekannter Knoten oder „a road stop“), an dem die Erzählung nach höchstens 7 Tagen endet. Ob bekannte W5-Wege die Kappe anheben dürfen, ist Nutzerentscheidung I-N5.
6. **Wildnis zu Wildnis:** Heute gilt dort die Siedlungs-Untergrenze von 15 Minuten (`null === null`). Mit einer Kante gilt deren Stufe; ohne Kante bleibt das Verhalten unverändert. Die allgemeine Korrektur (60 Minuten zwischen zwei verschiedenen Wildnisorten) ist ein kleiner eigenständiger Fehlerfund ohne Wegnetz (Hauptbericht §7.6).
7. **Dungeonwege:** Die Kante endet an der Dungeonwurzel (Tor). Innerhalb des Dungeons gelten `s.links`, Fallen auf bekanntem Weg (D9) und kombinierte Dungeonreisen (B1) unverändert.

**Korrekturhäufigkeit (Probe P2):** Mit der toleranten Spanne hätten 2 von 17 gebuchten Inhaltsstrecken eine Engine-Korrektur ausgelöst (Mossback-Rückweg 60 Min., Glimmerdeep 90 Min.). Das ist selten genug, um still zu korrigieren.

### 4.5 Narratorzeile

```text
KNOWN WAY — Ashbridge to Mossback Warrens: out by the east gate, past the abandoned quarry, to the mossy hill; about half a day on foot (the same coming back).
```
≈ 25–30 Tokens, nur in dem Zug, in dem Alaric eine bekannte Kante bereist (Abfahrt oder Fortsetzung). Ohne bekannte Wegmarken nur Dauer und Richtung. Die Zeile gehört zum vorhandenen Abschnitt WHERE / TRAVEL THIS TURN (eigener Platz, nicht im Budget verdrängt) und ist damit die stärkste Konsistenzhilfe des Pakets.

### 4.6 Fold und Eigentum

| Baustein | Muster | Neu |
|---|---|---|
| Inhaltskanten | reine Funktion `contentRoutes(content)`; keine Speicherung im Zustand | Lesefunktion |
| Organische Kanten | Projektion im Fold von `scene.moved` + `time.advanced {why: 'travel'}` derselben Antwort in `s.routes` (Wurzelpaar, erste Minuten) | Fold-Fall, `emptyDomains`, `STATE_KINDS` (`routes`, engine-owned), `stateRegions` |
| Abfragen | `routeBetween(s, a, b)`, `knownRoutesFrom(s, at)`, `routeFloor(s, a, b, travelled)` | neues kleines Modul `src/v4/ways.js` |
| Extractor | **kein** neues Delta; Berichte nutzen `place.reported` mit vorhandenem `where` | – |
| Validierung | Inhalt: Endpunkte existieren, Stufe W1–W5, `id` = sortiertes Paar, keine Kante zu Räumen; Zustand: jede Kante hat zwei existierende Wurzelorte | `validate.js`, Contentprüfung |

**Revisionssicherheit:** Swipe, Regenerate, Edit und Löschen verwerfen die Bewegung mit ihrem Zug; die Projektion fällt mit. Eine neue Kampagne pro Build genügt als Abnahme (Kanon §0).

### 4.7 Natürliche Grenzen, Übergänge und Beziehungen zwischen Regionen

| Baustein | Darstellung | Begründung |
|---|---|---|
| **Natürliche Grenze** (Fluss, Kamm, Waldrand, Moor) | Text im `lead` der Region und in den Wegmarken; kein Grenzfeld | kein Engine-Verbraucher; die Grenze wirkt über Übergänge und Erzählung |
| **Übergang** (Furt, Fähre, Brücke, Pass, Grenzstein) | gewöhnliche Stätte (`site`) mit vorhandenen Merkmalen (`feature.set`: Hochwasser als Hindernis, Zoll als Erzählung); eine Kante verweist optional per `crossing` darauf | Übergänge sind ideale Halte- und Durchgangsorte (Fachplan B 1A); keine zweite Wegmechanik |
| **Reichsgrenze** | Kante, deren Endpunkte in verschiedenen Reichen liegen; Zollhaus oder Grenzstein als Übergangsstätte | Grenzkultur kommt aus den Kulturkarten (Beleg 03); keine Grenzverwaltung |
| **Grenze zu Monsterreichen** | „Grenzwesen statt Front“: Eidsteine und Grenzmärkte als Stätten der späteren Grenzlande (I-P9) | keine Fraktionsverwaltung, keine Sperre |
| **Beziehung zwischen Regionen** | ergibt sich aus Inhaltskanten und gemeinsamer Reichszugehörigkeit; kein Nachbarschaftsfeld | ein Nachbarschaftsgraph ohne Verbraucher wäre Bürokratie; Kanten tragen die tatsächlich bereisbaren Beziehungen |
| **Offene Ränder** | Nord- und Südrand, kleinere Herrschaften: keine Regionen, keine Kanten (ENT-197, ENT-205) | Leerraum bleibt Leerraum |

---

## 5. Trennung der Wissensschichten

| Schicht | Region | Kante | Wer sieht es |
|---|---|---|---|
| **Weltbestand** | alle Inhaltsregionen im Startbaum (`unknown`) | alle Inhaltskanten (Inhalt) | Engine |
| **Spielerwissen** | `reported`/`visited` durch Bericht, Brett, erste Etappe | Inhaltskante bei bekannten Endpunkten; organische Kante nach Begehung | HUD, „Wege & Ziele“, Journal, spätere Karte |
| **Narratorwissen** | LANDSCAPE-Zeile der aktuellen bekannten Region; Lorebook-Eintrag nur bei Nennung | KNOWN-WAY-Zeile nur auf bekannter Kante im Reisezug | Narrator |
| **NPC-Wissen** | Ortsansässige kennen ihre Gegend (Narratorvertrag: Wissen braucht Quelle) | Wegauskunft von Ortskundigen wird als Bericht gebucht | einzelne Figuren |
| **Erreichbarkeit** | unverändert: GO zu jedem bekannten Ort | **Kanten beschränken Reisen nie**; ohne Kante reist Alaric wie heute | Planner, Engine |

**Grundsatz:** Das Wegnetz ist Maßstab und Erinnerung, kein Schienennetz. Es gibt kein Pathfinding, keine Pflichtroute und keine Sperre unbekannter Wege.

---

## 6. Contententwurf für die drei Startreiche [E]

Gewässer nach ENT-198 (lokal festgelegt, kontinentales System offen); Nord- und Südrand, kleinere Herrschaften und die Lage der Hauptstädte innerhalb der Reiche bleiben offen (ENT-197, ENT-205).

### 6.1 Duskreach – Ashbridge

| Region | Landform | Lead | Gewässer | Mitglieder |
|---|---|---|---|---|
| **the Ashbridge March** | river_valley, farmland, hills | a river vale of fields and burned orchards, with the old quarry hills to the east | **the Greywater** (langsam, grau; Gerbereien flussabwärts, Aalreusen im Schilf als Nebenmotiv) | Ashbridge, Mossback Warrens |
| **the Thornfell** | forest, moor | mixed woods and heath north-east of the march, deeper and wilder | Bäche ohne Namen | – (später Howling Cleft, Beleg 07) |

| Kante | Stufe | Weg | Wegmarken | Richtung |
|---|---|---|---|---|
| Ashbridge ~ Mossback Warrens | W2 | track (the old quarry track) | the east gate · the abandoned quarry · the mossy hill | Mossback east of Ashbridge [K] |
| Ashbridge ~ Blackgate | W4 | road (the King's road) | the river road · a toll bridge · the garrison villages | offen |

**Regionale Rede [E, ENT-202]:** „the year the stone ran out, the summer the goblins came down“ – Ortsrede über den aufgegebenen Steinbruch, der die Mauern von Ashbridge lieferte. Sie steht im Regionstext und in der Siedlungskarte, **nicht** im Mossback-Eintrag (ENT-215).

### 6.2 Valedorn – Alderwatch

| Region | Landform | Lead | Gewässer | Mitglieder |
|---|---|---|---|---|
| **the Alder Vale** | river_valley, farmland | a broad vale of mill villages, alder marsh and Crown orchards along the river | **the Alder** (Namensversprechen: die Stadt bewacht den Fluss) | Alderwatch, Old Crown Catacombs |
| **the Westmoor** | moor, hills | heath and old barrows west of the vale, beyond the ruined chapel | – | – (Kandidat für L2-Überreste, Beleg 06) |

| Kante | Stufe | Weg | Wegmarken | Richtung |
|---|---|---|---|---|
| Alderwatch ~ Old Crown Catacombs | W1 | track (the Old Crown road) | the west gate · the sheep folds · the chapel rise | Old Crown west of Alderwatch [K] |
| Alderwatch ~ Crownheart | W4 | road (the King's road) | the Crown road office · the ferry · the long orchards | offen |

### 6.3 Caelreth – Glassmere

| Region | Landform | Lead | Gewässer | Mitglieder |
|---|---|---|---|---|
| **the Glassmere Lakelands** | lakes, farmland | a clear mere ringed by sand shores, reed villages and cutters' halls | **the Glassmere** (der See selbst) | Glassmere |
| **the Spring Hills** | hills | green hills north of the mere where springs leave the rock and crystal shows in the stone | Quellbäche | Glimmerdeep Grotto |

| Kante | Stufe | Weg | Wegmarken | Richtung |
|---|---|---|---|---|
| Glassmere ~ Glimmerdeep Grotto | W2 | path | the north gate · the stream path · the cleft where the brook leaves the rock | Glimmerdeep north of Glassmere [K] |
| Glassmere ~ Asterhall | W4 | road | offen | offen |

### 6.4 Schema der drei Startgerüste (Autorenartefakt, keine Spielkarte)

```mermaid
graph LR
  subgraph DR["Duskreach"]
    subgraph AM["the Ashbridge March (river vale, quarry hills)"]
      ASH["Ashbridge"] -- "W2 track: east gate · abandoned quarry · mossy hill" --- MOSS["Mossback Warrens"]
    end
    subgraph TF["the Thornfell (woods, heath)"]
      TFX["(Howling Cleft, I-P7)"]
    end
    ASH -- "W4 King's road" --- BG["Blackgate"]
  end
  subgraph VC["Valedorn Crown"]
    subgraph AV["the Alder Vale (the Alder)"]
      ALD["Alderwatch"] -- "W1 Old Crown road" --- OC["Old Crown Catacombs"]
    end
    subgraph WM["the Westmoor"]
      WMX["(Greyford Watch, I-P6)"]
    end
    ALD -- "W4 King's road" --- CH["Crownheart"]
  end
  subgraph CA["Caelreth"]
    subgraph GL["the Glassmere Lakelands (the Glassmere)"]
      GM["Glassmere"]
    end
    subgraph SH["the Spring Hills"]
      GD["Glimmerdeep Grotto"]
    end
    GM -- "W2 stream path" --- GD
    GM -- "W4 road" --- AH["Asterhall"]
  end
```

Lage der Hauptstädte, Richtungen der W4-Straßen und alle Beziehungen zwischen den Reichen bleiben offen; das Schema ordnet nur Zugehörigkeit und Stufe.

### 6.5 Umfang und Kosten

- **Inhalt:** 6 Regionen, 6 Inhaltskanten, 3 Gewässer.
- **Startereignis:** +6 Orte.
- **Kontext:** LANDSCAPE bei Eintritt (≈ 30 Tokens), KNOWN WAY im Reisezug (≈ 25–30 Tokens); beides Anlasszeilen.
- **Kataloge:** keine neuen Listen; PLACE ANCESTRY +1 Glied je Ort unter einer Region.

---

## 7. Spätere Kartenansicht aus Spielerwissen (Vorbereitung, kein Paket)

| Baustein | Quelle | Keine erfundene Geometrie |
|---|---|---|
| Knoten | bekannte Wurzelorte (`knownPlace`) | nur Bekanntes (UI-I1) |
| Flächen | bekannte Regionen als Gruppierung | ohne Grenzen und Größe |
| Kanten | bekannte Inhalts- und organische Kanten mit Stufe | Linienlänge nach Stufe (schematisch), nicht nach Entfernung |
| Lage | `bearing` aus Inhalt oder gebuchtem Bericht | ohne Richtung ordnet die Ansicht nach Stufe wie die Dungeonkarte nach BFS-Tiefe |

Das Vorbild ist `ui/model/dungeon_map.js`: dieselbe Projektion aus Zustand, ohne zweite Kartenwelt.

---

## 8. Schutz- und Abnahmefälle (Auszug)

| Nr. | Fall | Erwartung |
|---|---|---|
| W-01 | neue Kampagne in Ashbridge | Region `unknown`; erste Etappe ins Umland meldet sie; kein Pflichtzug |
| W-02 | Gang vom Stadtrand in die Stadt | Region bleibt unbekannt (keine Ahnenregel) |
| W-03 | Marla erzählt von Mossback | Ort `reported`; Inhaltskante bekannt (Stufe), `via` noch nicht |
| W-04 | Reise Ashbridge → Mossback, erzählt „half an hour“ | gebucht ≥ 120 Min. (still), KNOWN WAY vorher im Kontext |
| W-05 | Rückweg | dieselbe Kante, dieselbe Stufe, Wegmarken rückwärts |
| W-06 | Reise mit PULSE-Halt | Halteort unter der Region; Restzeit bei Ankunft um bereits gebuchte Minuten verringert |
| W-07 | erste direkte Reise zu einem Habitat | organische Kante mit Stufe aus Minuten; Revision des Zugs entfernt sie |
| W-08 | unbekannter Ort mit Inhaltskante | weder Kante noch Ort in UI, Planner, Narrator |
| W-09 | Szenenbewegung in der Stadt | keine Kante, 15-Minuten-Grenze unverändert |
| W-10 | Extractor meldet `{new: kind region}` | wird Wildnisort |
| W-11 | Board-Habitat | Eltern Region der Gildenstadt, `near` Gildenstadt |
| W-12 | Einstiegsdungeons | Etagen, Slots, Tor, Lore bitgleich; nur Elternort im Startbaum |
| W-13 | W5-Reise | höchstens 7 Tage je Antwort; ein Fenster je Nachricht |
| W-14 | Kontext | LANDSCAPE und KNOWN WAY nur bei Anlass; Messung mit `kontext_verdraengung.mjs` und `katalog_wachstum.mjs` |
