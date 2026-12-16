# 11 · Codex-Anleitung: neue Questfamilien auf der Questarchitektur

**Claude, 16.12.2026.** Grundlage ist der Branch `experiment/quest-architecture` mit dem Engine-Ordner `avereth-engine/`. Fachplan: [09](09_FACHPLAN_QUESTARCHITEKTUR.md). Umsetzung und Messung: [10](10_UMSETZUNG_QUESTARCHITEKTUR.md). Die Familien stammen aus der [Questforschung II](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/FAMILIEN.md), in der Auswahl des Nutzers vom 16.12.2026.

> Klare, nachvollziehbare Auftragsziele. Echte spielerische Abwechslung gegenüber Cull-Quests. Eine einfache Erweiterung ohne unnötige Spezialmechaniken.

Diese Anleitung richtet sich an Codex. Sie beschreibt, wie neue Familien und Bausteine in den Kern kommen. Für die zwölf ausgewählten Familien sagt sie, was schon trägt, was als Baustein fehlt und was der Welt fehlt. Die Familien selbst sind hier noch nicht implementiert. Die übrigen 13 Familien der Forschung II sind zurückgestellt und hier nicht geprüft.

## 1 · Die vier Ebenen

| Ebene | Ort im Code | Aufgabe | Darf nicht |
|---|---|---|---|
| **Familie** | `src/v4/quests/families/*.js`, Register in `src/v4/quests/index.js` | wählt Ziele aus der Weltsicht `w`, schreibt den Rahmen (Titel, Auftraggeber, Grund) und hat ein Gewicht | Zustand ändern, Ereignisse erzeugen, Lohn oder Level selbst festlegen |
| **Baustein** | `src/v4/quests/blocks.js` (`defineBlock`) | urteilt über eine Art Arbeit: Buchung, Identität, Urteil, Einrasten, Übergabe, Zielzeile | Erzähltext lesen, Zeit selbst prüfen, Vertragsfelder für sich anlegen |
| **Kern** | `core.js`, `objectives.js`, `contract_terms.js`, `guild.js` | Brett, Identitäten, Buchung, Bedingungen, **Zeitfenster**, READY, Abgabe, Lohn, Teilstufe | eine Familie oder einen Baustein beim Namen kennen |
| **Welt** | übrige Engine (`party.js`, `features.js`, `living.js`, `anchors.js` …) | die Tatsachen, die ein Baustein liest: Wer lebt, wo ist wer, wer hält was, was ist blockiert | Quest-Sonderfälle enthalten |

Fehlt einem Baustein eine Tatsache, kommt sie in die Welt, nicht in den Baustein. Dort bleibt sie auch für andere Familien und das freie Spiel nutzbar.

Der Kern kennt keinen Baustein beim Namen. Er ruft nur die Registrierung auf, also `blockOf(id).book / keys / why / check / evaluate / latch / handover / line / result / desk / progress`. Zwei Stellen nennen Bausteine bewusst: die Brettregeln (Startkampf = `DEFEAT`, Räumung = `CLEAR`) und `fullTiers` (Bergung D4).

## 2 · Eine Familie hinzufügen

1. Lege eine Datei in `src/v4/quests/families/` an.
2. Trage sie in `index.js` in `FAMILIES` ein.
3. Gib ihr ein Gewicht in `content/rules.json` unter `guild.board.weights`.

```js
// families/drive.js — Vertreiben und umlenken (Beispiel, sobald DRIVE und W3 gebaut sind)
export default {
    id: 'drive',              // Kleinbuchstaben; die Gewichte in rules.json guild.board.weights[id]
    weight: 1,                // Vorgabe, rules.json gewinnt; 0 pausiert die Familie auf neuen Brettern
    ranks: ['Novice', 'Proven'], // optional
    offers(w) {               // nur lesen: w.populations(), w.sites(), w.levels(), w.place(id), w.dangerAt(site)
        return w.sites().filter((x) => x.type === 'site').map((site) => w.offer(
            [{ block: 'DRIVE', keys: [`site:${site.atlas}`], site, window: { end: 120, judge: 'at' } }],
            { level: w.dangerAt(site), qtype: 'standard', scope: 0.4,
              frame: { title: `Keep ${site.name} clear`, client: 'the scribes', why: 'the public writing test is held there' } }));
    },
};
```

- **Bauen.** Für die vorhandenen Bausteine nimmt eine Familie die Bauer `w.hunt`, `w.clear`, `w.head`, `w.reach` und `w.recover`. Mehrere Angebote verbindet sie mit `w.combine(…, {partial, frame})`. Für jeden registrierten Baustein gibt es `w.offer(parts, {level, qtype, scope, frame, partial})`. Ein unbekannter Baustein oder ein Teil ohne `keys` wirft einen Fehler; das Brett führt die Familie dann unter `refused`.
- **Prüfen.** Der Kern prüft jedes Angebot mit `offerWhy`. Er verwirft es, wenn das Level nicht zum Rang passt, eine Identität (`keys`) schon gebunden ist, das Fenster ungültig ist oder die `why`-Prüfung eines Bausteins anschlägt. Die Familie muss das nicht vorher prüfen.
- **Level und Lohn.** Das Level kommt aus der Gefahr des Ziels, etwa `pop.levels[0]`, `w.dangerAt(site)` oder den Spannen der Ebene, nie aus dem Spielerlevel. Den Lohn rechnet allein `contractReward` aus `level`, `qtype` und `scope`. Eine Familie setzt keine Goldsumme.
- **Fehler.** Eine Familie, die die Schnittstelle verletzt (`familyWhy`) oder wirft, überspringt das Brett. Ihr Grund steht in `plan.refused`, das Brett bleibt bestehen.
- **Inhaltspakete.** Sie können Familien über `content.quest_families` ergänzen. Bei gleicher ID gewinnt der Inhalt.

## 3 · Einen Baustein hinzufügen

Ein Baustein ist ein Aufruf von `defineBlock({...})`, entweder in `blocks.js` oder in einer eigenen Datei, die `index.js` importiert. Sonst ändert sich nichts am Kern.

| Feld | Pflicht | Bedeutung |
|---|---|---|
| `id` | ja | Großbuchstaben, der Name im Vertrag (`o.block`) und in der Zielzeile |
| `book(b, part)` | ja | bucht einen Teil des Angebots. `b.add({...})` legt ein Ziel an und gibt seine ID zurück. `b.anchor(b.key('site'), {kind, place, spec?}, terms)` bindet einen Anker. Außerdem stehen `b.pl.area/site/get`, `b.s`, `b.content`, `b.id`, `b.emit`, `b.extra` und `b.placeOf` bereit. Mit `{error}` lehnt der Baustein das Angebot ab. |
| `keys(s, q, o)` | ja | Die Weltidentitäten des Ziels. Je Identität gibt es einen Aushang und einen Vertrag von ihm (`boundKeys`, `activeConflict`). |
| `evaluate(s, content, q, o)` | ja | `{met, impossible, why, evidence, perf}`, nur aus dem gefalteten Zustand. `perf` ist der Leistungsschlüssel: Zwei Verträge zahlen nie dieselbe Leistung. |
| `line(o, q)` | ja | die Zielzeile auf Aushang, Annahme, Katalog und Zettel: VERB in Großbuchstaben, dann das Ziel |
| `result(o)` | ja | der gewünschte Endzustand in wenigen Worten (`desired_end_state`) |
| `combat`, `single` | nein | `combat`: Das Ziel ist ein Kampf; das zählt für die Brettregeln 1 und 4. `single`: höchstens einmal je Vertrag, nur für Bausteine mit Vertragsfeld. |
| `field`, `anchor` | nein | Das Vertragsfeld, das der Baustein liest (nur die Altbausteine `hunt`, `clear`, `target`), oder die Ankerart (`site`, `object`). Die Vertragsprüfung liest beides. |
| `why(w, part)` | nein | warum ein Angebot jetzt nicht aushängen darf, zum Beispiel weil die Ebene geräumt oder die Sache fort ist |
| `check(q, o)` | nein | was ein gebuchtes Ziel nie sein darf (`termsProblems`, validate.js) |
| `latch(x)` | nein | Für einen Baustein, der an einem Ereignis einrastet. `x = {s, q, o, e, i, place, up(), company()}`; zurück kommt `{at, by, perf}` oder `null`. `company()` sind die Gefährten, die bei diesem Ereignis mit ihm gingen. |
| `handover(st)` | nein | die Gegenstände, die die Gilde bei der Abgabe nimmt |
| `desk(x)`, `progress(...)`, `label` | nein | eigene Schalter- oder HUD-Zeile, Fortschritt für den Erzähler, deutscher Name im Vertragsfenster |
| `finish(b)` | nein | nach allen Teilen eines Vertrags, zum Beispiel der Suchbereich einer Sache |

**Regeln für neue Bausteine**

1. **Die Daten stehen am Ziel**, also in `b.add({ block, …felder })`, oder in einem Anker. Ein neuer Baustein legt kein Vertragsfeld an. So kann er mehrfach in einem Vertrag stehen, etwa bei zwei Meilerplätzen oder drei Teilen.
2. **Der Baustein urteilt nur über den Zustand.** Er liest keinen Erzähltext und ruft kein Modell auf. Eine Behauptung der Geschichte zählt nur, wenn die Welt sie gebucht hat.
3. **Er kennt keine Zeit.** Fristen und Haltezeiten macht der Kern (§4).
4. **Unmöglich ist endgültig.** `impossible` gilt nur, wenn die Welt das Ziel nie mehr zulässt: tot, zerstört, endgültig fort. Ein Verkauf oder ein Umweg ist das nicht.
5. **Ein Test je Baustein** folgt dem Muster in `tests/v4/quest_families.test.js`, Abschnitte „a new kind of work“ und „time window“. Er deckt erfüllt, nicht erfüllt, unmöglich, das Fenster, die Kombination und die Identität doppelt ab.

## 4 · Zeitfenster je Ziel (im Kern gebaut)

Ein Teil kann ein Fenster tragen: `window: { end: <Minuten nach der Annahme>, judge: 'by' | 'at' }`. Das Fenster gehört zu den Bedingungen und wird bei der Veröffentlichung festgelegt. Die absolute Endzeit ergibt sich aus der Annahme (`q.history`). So bleibt ein Aushang mehrere Tage gültig.

| `judge` | Bedeutung | erfüllt | unmöglich | für |
|---|---|---|---|---|
| `by` | bis spätestens | sobald der Baustein vor dem Ende erfüllt ist; es rastet ein und bleibt erfüllt. Die Antwort, in der das Ende überschritten wird, zählt noch. | nach dem Ende unerfüllt | Retten, Geleit, Unterbrechen, Rückerobern mit Frist |
| `at` | bis zum Ende halten | erst nach dem Ende, wenn der Baustein dann hält | nach dem Ende nicht gehalten, oder sobald der Baustein selbst unmöglich ist | Halten und bewachen, Vertreiben |

Den Code bilden `evaluate`, `windowEvents` und `windowEnd` in `objectives.js`. `world.js` ruft `windowEvents` vor `impossibleEvents` auf. Ohne Teilstufe scheitert ein zu später Vertrag ohne Strafe, wie jede Unmöglichkeit. Die Zielzeile zeigt auf dem Aushang „within 2 hours of taking it“ bzw. „to hold for …“ und nach der Annahme „by Day 3, 14:20“ bzw. „held until …“.

Der Kern urteilt am Ende jeder Antwort. Bei einer langen Reise in einer Antwort ist die Frist also bis zu einen Zug großzügig. Das ist dokumentiert und gewollt; es gibt keine Uhr je Ereignis.

## 5 · Kombinationen und Teilstufen

- Mit `w.combine(a, b, …, {partial: {name, needs: [Teilindizes]}, frame})` wird ein Vertrag aus mehreren Zielen. Das volle Ziel umfasst alle Ziele. Die Teilstufe zahlt die Hälfte und nennt eine feste Liste von Zielen.
- Gleiche Teile wie dieselbe REACH legt der Kern nur einmal an. Ein Baustein kann mehrfach vorkommen. Anker bekommen dann eigene Schlüssel (`site`, `site2`, `thing`, `thing2`), und jede gesuchte Sache bekommt den Suchbereich ihres eigenen Orts. Getestet ist das mit drei Teilen an einem Ort.
- Fenster gelten je Teil. So kann man „bis 30 Minuten dort sein“ (REACH `by`) mit „bis zum Ende halten“ (KEEP `at`) verbinden.
- **Faustregeln.** Höchstens drei Ziele je Vertrag. Jedes Teilziel muss für sich klar sein. Eine Teilstufe gibt es nur, wenn der Auftraggeber sie tatsächlich bezahlen würde. Eine Kombination soll das Spiel verändern; sie ist nicht dazu da, den Lohn zu erhöhen.

## 6 · Die zwölf Familien

| Familie | Was am Ende zählt (Forschung II) | Bausteine | Fenster | Was anders ist als Cull | Welt |
|---|---|---|---|---|---|
| [Jagd / Cull](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/01_JAGD.md#abschnitt-1) | das Wesen oder die vereinbarte Zahl bezwungen | `DEFEAT` (Zahl), `TARGET` (Einzelwesen) | – | – (Bezug) | vorhanden; ein benanntes Einzeltier in der Wildnis braucht W1 |
| [Dungeonräumung](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/07_DUNGEONS.md#abschnitt-22) | die Ebene aus eigener Kraft geräumt | `CLEAR`, mit `TARGET` (Kopf der Ebene) | – | Ausdauer, Rückzug, ganze Ebene | vorhanden; Kopf nie gezogen (E1) |
| [Rückerobern](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/02_KAMPFAUFTRAEGE.md#abschnitt-6) | die Verdrängten können den Platz wieder übernehmen | **`FREE`** (+ `KEEP` für „arbeitsfähig“) | optional `by` | Ein Ort statt einer Zahl. Kapitulation und Flucht reichen. Die Anlage darf nicht zerstört werden. | **W3** |
| [Halten und bewachen](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/02_KAMPFAUFTRAEGE.md#abschnitt-8) | das Schutzgut hat die gefährliche Zeit überstanden | `REACH` (`by`, zur Stelle sein) + **`KEEP`** (`at`) | `at` | Zeit und Stellung statt Suche. Ein ereignisloser Dienst ist voller Erfolg. | W1 (Personen), **W5** |
| [Retten und evakuieren](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/03_RETTUNG.md#abschnitt-10) | die Gefährdeten sind in Sicherheit | **`BRING`** je Person | meist `by` | Zeitdruck, Menschen bewegen, der Rückweg | **W1**; Gefolge vorhanden |
| [Geleit](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/03_RETTUNG.md#abschnitt-11) | die Reisenden sind unter Schutz am Ziel | **`BRING`** (mit ihm angekommen) | optional `by` | Reisen mit verwundbarer Begleitung. Sie dürfen umkehren. | **W1**; Gefolge vorhanden |
| [Lebendfang](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/01_JAGD.md#abschnitt-3) | ein lebendes Tier ist in der vereinbarten Obhut | **`BRING`** (Tier) | – | Nicht töten, bändigen, transportieren | **W1, W2** |
| [Vertreiben und umlenken](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/01_JAGD.md#abschnitt-2) | die Tiere haben den Ort lebend für die nötige Zeit verlassen | **`DRIVE`** | `at` | Nicht töten, einen Zeitraum durchhalten | **W3**, W5 |
| [Bergung](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/04_FRACHT.md#abschnitt-14) | genau die verlorene Sache ist wieder da | `RECOVER` (+ `REACH` des Verlustorts) | – | Suche, genau dieses Stück, mehrere Teile | vorhanden; Familie pausiert (Gewicht 0) |
| [Beschaffung](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/04_FRACHT.md#abschnitt-13) | geeignete Ware aus zulässiger Quelle | **`SUPPLY`** | – | Kaufen, tauschen oder sammeln, die Wahl der Quelle | vorhanden |
| [Einen Weg eröffnen](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/05_ERKUNDUNG.md#abschnitt-17) | die vorgesehenen Nutzer können passieren | **`DISABLE`** (Hindernis) | – | Arbeit am Hindernis statt Kampf | **W4** |
| [Unterbrechen und abfangen](../AVERETH_KREATIVE_QUESTWELT/II_ABENTEURERLEBEN/02_KAMPFAUFTRAEGE.md#abschnitt-7) | das Vorhaben ist rechtzeitig vereitelt | `FREE`, `DISABLE`, `BRING` oder `TARGET`, jeweils mit `by` | `by` | Frist und freie Wahl des Mittels | wie der gewählte Baustein |

**Ergebnis der Prüfung.** Die zwölf Familien brauchen **sechs neue Bausteinnamen aus fünf Urteilen**: `BRING`, `FREE` mit `DRIVE`, `KEEP`, `SUPPLY` und `DISABLE`. Dazu kommen das jetzt gebaute Zeitfenster und fünf Weltfähigkeiten (W1–W5). Unterbrechen braucht keinen eigenen Baustein; es ist ein vorhandenes oder neues Urteil mit Frist. Spezialmechaniken je Familie sind nicht nötig.

## 7 · Die neuen Bausteine

### `BRING` – ein Wesen lebend an einen Ort bringen

- **Urteil.** Es rastet ein, wenn er an einem Ort unter `to` ankommt, das Wesen bei diesem Ereignis bei ihm ist (`x.company()`) und lebt. Für Retten, Geleit und Lebendfang ist das derselbe Baustein; der Unterschied liegt im Rahmen und im Fenster.
- **Am Ziel.** Der Anker des Wesens (`anchor`), das Ziel `to` (Ort), optional `with: false`, wenn ein Zurücklassen am sicheren Ort genügt.
- **`keys`:** `being:<Ankerid>`.
- **Unmöglich:** das Wesen ist tot (`truth(s, id, 'status')`), oder ein Reisender ist von sich aus umgekehrt (Geleit: „Sie dürfen umkehren“). Das ist dann kein Fehler, sondern das Ende ohne Lohn.
- **Welt.**
  - vorhanden: das Gefolge `s.party` mit `following()` (party.js:19); die Ankunft nimmt das Gefolge mit (arrival.js:101); die Gefährten je Zug (world.js `companyAt`, jetzt an `latch` durchgereicht); die alte Geleitprüfung `quest.journey` (arrival.js:116–123) als Vorlage
  - fehlt: Personenanker (W1); Tiere können sich nicht anschließen (party_actions.js:200), daher W2 für Lebendfang
- **Gruppen.** Bei Gruppen wie in II-R08 gilt je Person ein Ziel. Ab etwa vier Personen ist ein Gruppenanker zu entscheiden (E4).

### `FREE` und `DRIVE` – ein Ort ist frei von seiner Besetzung

Das Urteil ist dasselbe; die beiden Namen machen die Zielzeile eindeutig („FREE the press“, „DRIVE OFF the slate crows from the tablets“).

- **Urteil.** Jedes Mitglied der Besetzung des Orts ist erledigt: tot, geflohen oder ergeben. Vorlage ist `resolved()` der Dungeonplätze (living.js:317).
- **`FREE`:** Jedes Ende zählt, ein geflohener Anführer darf entkommen. `combat: true`.
- **`DRIVE`:** Nur Flucht oder Ergeben zählt. Tötet er eines der Tiere, ist das Ziel unmöglich (Entscheidung E2). Meist mit dem Fenster `at`. `combat: false`; ein Kampf ist ein mögliches Mittel, nicht das Ziel.
- **Am Ziel:** `site` und die Besetzung, die die Welt beim ersten Eintreffen bucht (W3).
- **`keys`:** `occupied:<Ort>`.
- **Welt.** Fehlt: Außerhalb von Dungeons gibt es keine Besetzung eines Orts. `entity.group` ist nur eine Beschriftung (world.js:1120). Die Dungeonplätze (living.js) sind das Muster: Bewohner entstehen bei der Ankunft und nicht bei der Buchung, wie in den Plätzen einer Ebene.

### `KEEP` – ein Schutzgut ist unversehrt

- **Urteil.** Das Schutzgut lebt, ist nicht zerstört und nicht endgültig fort. Bei einem Ding heißt das: nicht `goneForGood` (anchors.js:59). Bei einer Anlage: `s.features[id].status !== 'destroyed'`. Bei einer Person: am Leben.
- **Fenster.** Mit `at` hält das Ziel bis zum Fensterende. Ohne Fenster ist es eine Bedingung bei der Abgabe, etwa „die Presse arbeitsfähig“ in II-K04. Wird das Schutzgut zerstört, ist das Ziel sofort unmöglich.
- **Anwesenheit.** Er muss zur Stelle sein. Dafür nimmt man REACH mit `by` am Anfang; `KEEP` braucht keine eigene Anwesenheitslogik.
- **`keys`:** `kept:<Ankerid>`.
- **Welt.** Anlagen gibt es bereits als `s.features`. Für Personen fehlt W1. Die Bedrohung im Fenster fehlt (W5). Ohne sie bleibt Halten ein Wartedienst. Die Forschung erlaubt den ereignislosen Dienst ausdrücklich; er soll aber nicht die Regel sein.

### `SUPPLY` – Ware nach Beschreibung liefern

- **Urteil.** Er hält bei der Abgabe `qty` passende Gegenstände (`holder.entity === 'pc'`). Die Gilde nimmt sie über `handover`.
- **Passung.** Das Kopfwort des Namens wie im alten Warenpfad (`carried`/`headOf`, guild.js:664–672). Optional zählt eine Herkunft aus `object.source`: `bought` (trade.js:914), `gathered {at}` (living.js:1199), `loot`, `given`.
- **`keys`:** `supply:<Auftraggeber>:<Kopfwort>`.
- **Unmöglich:** nie, denn Ware lässt sich wieder beschaffen.
- **Grenze.** Güte, die die Engine nicht kennt („frei von Stroh“, „ungebrochene Spitze“), bleibt Rahmentext, keine Mechanik. Eine Herkunft wird nur geprüft, wenn sie den Wert ausmacht (II-T08).

### `DISABLE` – ein Hindernis oder eine Vorrichtung außer Kraft setzen

- **Urteil.** Das gebundene Feature ist `disabled` oder `destroyed`. Dass er selbst hindurchgekommen ist (`passed`), öffnet den Weg nicht für andere (features.js; Sperre in dungeon.js:167).
- **Buchung.** Die Buchung legt das Hindernis an seinem Ort an (`feature.set`, `kind: obstacle`), wie DEFEAT die Population an ihr Gebiet hängt.
- **Weg eröffnen und Unterbrechen.** Für einen Weg sind das verkeilte Stämme, Wurzelmatten oder eine Verschüttung. Für Unterbrechen ist es die falsche Wegweisung oder das Signal, dann mit `by`.
- **`keys`:** `feature:<id>`.
- **Welt.** Features mit Status gibt es (features.js:6–20); die Geschichte kann ein Feature zerstören (world.js:2768). Was fehlt (W4): ein Engineschritt, der ein Hindernis außerhalb eines Dungeonraums bearbeitet, mit Zeit und Probe, wie es heute für Fallen in Räumen geschieht.

## 8 · Weltfähigkeiten, die fehlen

| | Fähigkeit | Beleg heute | für |
|---|---|---|---|
| **W1** | **Wesensanker:** eine Person oder ein Tier an einen Vertrag binden (Ankerart `being`, Einzelwesen mit fester ID) | `ANCHOR_KINDS = [site, object]` (anchors.js:27); „no person anchors before D1b, no creatures“ (anchors.js:10) | BRING, KEEP (Person), TARGET in der Wildnis |
| **W2** | **Gewahrsam:** ein gestelltes Tier, später auch eine Person, bleibt bei ihm, bis es übergeben ist | Ergeben gibt es nur als Kampfende (engine.js:1129); kein Gefangener, keine Leine; Tiere können nicht ins Gefolge (party_actions.js:200) | Lebendfang, später Festsetzen |
| **W3** | **Besetzte Orte:** Die Bewohner eines Orts außerhalb von Dungeons entstehen beim Eintreffen, und die Welt weiß, wann er frei ist. | nur Dungeonplätze (living.js:317–321); `entity.group` ist eine Beschriftung (world.js:1120) | FREE, DRIVE, Teile von Unterbrechen |
| **W4** | **Hindernis bearbeiten** außerhalb von Dungeonräumen | `s.features` mit Status (features.js); Wegsperren nur in Räumen (dungeon.js:16, :167) | DISABLE |
| **W5** | **Bedrohung im Fenster:** Die gemeldete Gefahr erscheint mit festem Zufall in einem Fenster am Ort. | Zufallsereignisse über PULSE (pulse.js); nichts liest eine Frist (die Frist liefert jetzt das Fenster) | KEEP, DRIVE (Rückkehrversuch) |

Vorhanden und nutzbar sind das Gefolge (`s.party`, party.js), die Herkunft von Gegenständen (`object.source`), die Übernahme durch die Gilde bei der Abgabe (`object.consumed {by: 'guild'}`), Features mit Status, die Abstammung von Orten (`lineage`) und jetzt das Zeitfenster.

## 9 · Sinnvolle Kombinationen

| Beispiel (Forschung II) | Vertrag | Teilstufe |
|---|---|---|
| II-K04 · Die besetzte Obstpresse | `FREE`(Presse) + `KEEP`(Presse, ohne Fenster) | Presse frei, aber beschädigt: nein. Ein Sieg mit zerschlagener Presse hilft niemandem. |
| II-K07 · Die Kohlenmeiler | `FREE`(Meiler A) + `FREE`(Meiler B) | ein Meilerplatz |
| II-K05 · Das fremde Wehr | `FREE`(Wehr, `by`) | – |
| II-K13 · Bis die letzte Bohle sitzt | `REACH`(Steg, `by` 30) + `KEEP`(Bauleute, `at`) | – |
| II-K15 · Drei Stämme bis zur Ablösung | `REACH` + `KEEP`×3 (Signalbäume, `at`) | zwei Bäume |
| II-R08 · Vor der zweiten Glocke | `BRING`×n (Arbeiter, `by`) | die Mehrheit als feste Liste |
| II-R12 · Bis zum Orchard Gate | `BRING`(Obstkäufer, mit ihm) | – |
| II-R13 · Bahn frei für den Hufarzt | `BRING`(Hufarzt, `by`) | – |
| II-J10 · Der Dieb im Vlies | `BRING`(Wollfuchs lebend, W2) | – |
| II-J06 · Eine Stunde ohne Krähen | `DRIVE`(Tafeln, `at`) | – |
| II-T15 · Die zerstreute Sternwarte | `REACH` + `RECOVER`×3 (jetzt möglich, getestet) | zwei Teile |
| II-T08 · Noch an der Spitze klar | `SUPPLY`(Kristall, Herkunft `gathered` am Vorkommen) | – |
| II-W09 · Die schmale Floßgasse | `DISABLE`(verkeilte Stämme) | – |
| II-K09 · Ein Zeichen zu viel | `DISABLE`(falsche Wegweisung, `by`) | – |
| II-K10 · Die gestohlene Lotsenfahrt | `BRING`(Lotse in Sicherheit, `by`) | – |
| Rückerobern + Bergung | `FREE`(Hof) + `RECOVER`(gestohlenes Werkzeug) | Hof frei |
| Geleit + Halten (II-D10) | `BRING`(Quellkundige zur Messstelle) + `KEEP`(Quellkundige, `at`) | dort angekommen |
| Jagd + Bergung (Referenzfamilie `composite`) | `DEFEAT` + `RECOVER` | die Angreifer erledigt |

Lohn und Level ergeben sich auch hier aus der Kombination (`combine`: höchstes Level, größter Umfang). Eine Familie setzt nichts davon selbst.

## 10 · Pakete für Codex

Die Pakete sind nach Kosten der Weltfähigkeit geordnet. Jedes ist für sich spielbar und getestet.

| Paket | Inhalt | Familien | Abnahme |
|---|---|---|---|
| P1 | `SUPPLY` + Familie | Beschaffung | Baustein-Test (passend, unpassend, Herkunft, Übergabe, zwei Verträge zahlen dieselbe Ware nicht doppelt) |
| P2 | Bergung einschalten: Gewicht > 0, mehrteilige Bergung, Bergung im Dungeon (II-T16) | Bergung | vorhandene RECOVER-Tests + Familientest |
| P3 | W1 für Personen + `BRING` | Geleit, Retten | Ankunft mit/ohne ihn, tot, umgekehrt, Fenster `by`, Teilstufe |
| P4 | W3 + `FREE`/`DRIVE` | Rückerobern, Vertreiben, Unterbrechen (Ort) | jedes Ende / nur Flucht, Tötung bei DRIVE, Fenster `at`, zwei Orte |
| P5 | W4 + `DISABLE` | Weg eröffnen, Unterbrechen (Vorrichtung) | disabled/destroyed zählt, passed nicht, Frist |
| P6 | W5 + `KEEP` | Halten und bewachen | gehalten, zerstört, ereignislos, Bedrohung im Fenster mit festem Zufall |
| P7 | W2 Gewahrsam | Lebendfang | gestellt, mitgeführt, übergeben, getötet = unmöglich |

**Für jedes Paket gilt:**
- `npm run test:core` bleibt grün.
- `node tools/quests/board.mjs --seeds 300` zeigt die Brettregeln unverändert, und die Brettzeit bleibt im Millisekundenbereich (heute 0,73 ms Median).
- Kein neuer Modellaufruf.
- Die Familie erscheint mit ihrem Gewicht auf dem Brett und bleibt ohne passende Weltziele still.

## 11 · Was Codex nicht tun soll

- keinen Modellaufruf für Brett, Urteil oder Bedingungen
- keine Zeitlogik in einem Baustein (nur `window`), keine Uhr je Familie
- kein neues Vertragsfeld für einen neuen Baustein; kein zweiter Vertragspfad; keine Sonderfälle in Annahme, READY, Abgabe oder Lohn für eine Familie
- keine Quote je Familie, kein Spielerlevel als Maßstab
- keine Mechanik für Eigenschaften, die die Welt nicht kennt (Güte, Stimmung, „sauber“); sie bleiben Rahmentext
- keine Weltfähigkeit im Baustein verstecken: W1–W5 gehören in die Welt

## 12 · Offene Entscheidungen für den Nutzer

| | Frage | Optionen | Empfehlung |
|---|---|---|---|
| E1 | Der Kopf einer Ebene (`head`) wird nie gezogen, weil er den Schlüssel der Räumung teilt und Regel 2 immer die Räumung wählt. | a) Regel 2 wählt zwischen Räumung und Kopf · b) der Kopf bekommt eine eigene Identität | a): eine Ebene, ein Aushang |
| E2 | Vertreiben: Was gilt, wenn er ein Tier tötet? | a) sofort unmöglich · b) Teilstufe | a): „Die Tiere sollen leben“ ist das Ziel |
| E3 | Halten ohne Bedrohung (vor W5) | a) Familie erst mit W5 · b) mit seltenem ereignislosem Dienst | a) |
| E4 | Retten großer Gruppen | a) ein Ziel je Person (bis 4) · b) Gruppenanker mit Zahl | a) zuerst |
| E5 | Startgewichte der neuen Familien | Vorschlag: hunt 3, clear 2, recover 1, supply 1, je neue Familie 1 | nach den ersten Brettmessungen anpassen |
