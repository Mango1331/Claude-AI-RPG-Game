# Forschung I · Beleg 07 – Legenden und historische Kontinuität

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Dungeons und besondere Orte](06_DUNGEONS_UND_BESONDERE_ORTE.md)

**Status:** Vorschläge **[V]**, keine Kanonänderung, **keine automatisch ausgelöste Hauptquest** (ENT-02). Vertieft G12-B / ENT-159 („wenige feste Legendenanker pro Reich langfristig, mit Überresten, Personen oder Fundstätten; keine Vollsimulation oder generierte Weltgeschichte; Legenden können unvollständig, umstritten oder falsch überliefert sein; Weltwahrheit und Perspektivwissen getrennt, keine Pflichtkette“) und die Legendenanker-Struktur aus Fachplan G §3.7 (G-L2).

---

## 1. Ausgangslage

| Baustein | Stand | Quelle |
|---|---|---|
| Geschichtsschichten: „PAST CAUSE → MATERIAL OR INSTITUTIONAL REMNANT → WHO CARES NOW“; keine universelle Vorläuferzivilisation; Ereignisse werden von Höfen, Tempeln, Gelehrten und Gemeinden verschieden erinnert | **[K/P]** Gerüst | Lorebook v0.14 #3 |
| „Its history is deep; a few ancient beings remember eras others know only as legend“ | **[K]** | Lorebook #0 |
| Gerüchte sind Behauptungen mit Quelle; Wissen hat Herkunft; seltene Geheimnisse haben eingeschränkte Herkunft | **[K/P]** | Lorebook #38 |
| Wissen je Figur mit Quelle und Haltung (`knows`/`suspects`) | **[P]** | `src/v4/knowledge.js` |
| Legendenanker (`kind: legend`, `truth`, `versions` mit `holders`, `remains`) | **[Z]** Richtung, nicht umgesetzt | Fachplan G §3.7, G-L2 |
| LEARN (verankerte Wahrheit als geheimer Fakt, Erkenntnis aus zulässiger Quelle) | **[Z]** Etappe D3 | Fachplan D §3.3 |
| Gerüchte beim Kontakt aus öffentlichen Vorgängen | **[Z]** | Fachplan B 3A, ENT-65, ENT-132 |
| Konkrete Geschichte, Kriege, Dynastien, Pantheon | **nie etabliert** (auch historisch nicht) | Beleg 11 |
| Beispiel „Hollow King“ mit Cairn Hollow und gebrochenem Schrein | **[B]** Beispiel | Fachplan G §2.2, §3.7 |

**Befund:** Die Architektur für Legenden ist geplant (G-L2 + D3 LEARN + B 3A), aber es gibt **keine einzige konkrete Legende** im Bestand. Die Welt hat „tiefe Geschichte“ ohne Inhalt.

---

## 2. Modell: Wahrheit, Überlieferung, Überrest, Spur [V]

```
Weltwahrheit (geheimer Fakt, Engine)          ← nur über LEARN aus zulässiger Quelle oder eigene Anschauung
   │
   ├── Überlieferung A  (Träger: Tempel)      ← Claim „suspects“, Wahrheitsgrad: teilweise
   ├── Überlieferung B  (Träger: Wirtshaus)   ← Claim, Wahrheitsgrad: falsch
   └── Überlieferung C  (Träger: Dominion)    ← Claim, Wahrheitsgrad: wahr, aber unvollständig
   │
   ├── Überrest 1 (Weltanker: Stätte, secrecy local)   ── verweist auf ──► Überrest 2
   ├── Überrest 2 (Weltanker: Objekt im Hort, hidden)
   └── Überrest 3 (Person mit eigenem Wissen, secret)
   │
   └── Spuren (Gerüchte, Inschriften, Karten, Lieder) – Einladungen, nie Pflicht
```

| Element | Regel [V] | Technik |
|---|---|---|
| **Weltwahrheit** | geheimer Fakt; darf **fehlen** („unauflösbar“) | G-L2 `truth[]` (leer = unauflösbar) |
| **Überlieferung** | Text, Träger (Personen, Rollen, Dokumente, Kulturen), Wahrheitsgrad **wahr/teilweise/falsch/unbekannt** | G-L2 `versions[]`; Buchung als Claim `suspects` |
| **Überrest** | gewöhnlicher Weltanker (Stätte, Objekt, Person, Fakt) | G-M1/G-M3 |
| **Spur** | Gerücht, Inschrift, Lied, Karte, Erzählung | B 3A, `place.reported how: written` |
| **Erkenntnis** | LEARN des Wahrheitsfakts; Tat `legend:<id>:truth` | D3, Fachplan G §8.3 |
| **Widerspruch** | erlaubt und erwünscht; die Engine verändert Überlieferungen nie (ENT-20: keine Verfälschung durch die Engine) | Erzählung, Claims |
| **Ende** | keine Pflicht, keine Belohnungskette; eine Legende darf ungelöst bleiben | ENT-159 |

**Was eine Legende liefern darf:** Wissen (Lohn), eine Tat, eine Lehrquelle oder einen Meister (über G-M3 mit eigener Bedingung), einen Fund bis superior (G §3.2), Zugang oder einen Ort. **Was nie:** eine automatisch gestartete Quest, Kampfzwang, Weltveränderung ohne gebuchten Vorgang, Wahrheiten, die der Narrator ohne Quelle verrät.

---

## 3. Legendenkategorien und Gestaltungsmuster [V]

| Kategorie | Muster | Gute Überreste | Typische Widersprüche | Was das Spiel davon hat |
|---|---|---|---|---|
| **Historische Abenteurer** | Gildenrolle als harte Quelle, Lieder als weiche | Gildenrolle, Abzeichen, Ausrüstung mit Herkunft | Held oder Glücksritter? | Vergleich mit Alarics eigener Laufbahn; Taten |
| **Vergessene Meister** | Technik verschwand mit einer Person oder Schule | Lehrstätte, Manualfragment, letzter Schüler | Wer erfand die Technik? | legitime Lernquelle (G-M3), Bedingungen |
| **Gefallene Helden** | Tod mit offener Frage (Verrat? Opfer?) | Grab, Waffe, Brief | Verrat vs. Unglück | Tat „Wahrheit gelüftet“, Erbstück |
| **Legendäre Monster** | Ein Wesen prägte eine Region; lebt es noch? | Nest, Schuppen, Spuren, Augenzeugen | erlegt / schlafend / fortgezogen | Gefahr lesbar machen; seltenes Material; MON-07-Verwandtschaft |
| **Frühere Kriege** | Ursache, Verlauf und Sieger werden verschieden erzählt | Fort, Schlachtfeld, Vertrag, Eidstein | Wer brach den Frieden? | Grenzkultur verstehen; Diplomatie als Erzählung |
| **Verschwundene Kulturen** | Regional, nicht kontinental (Lorebook #3) | Ruinen, Schrift, Lehnwörter | Wohin gingen sie? | Entdeckung, Gelehrte, Sammler |
| **Alte Techniken** | Wissen in Bruchstücken | Inschriften, Werkzeuge | Magie oder Handwerk? | Lernquelle, Anfertigung (G-M4) |
| **Verlorene Gegenstände** | Gegenstand mit Herkunft (E C3 `provenance`) | Hort, Grab, versunkener Tempel | Wem gehört es? | Fund ≤ superior; Rückgabe als Weltfolge |
| **Unvollständige Überlieferungen** | Nur Teile sind bekannt | verstreute Fragmente | Lücken werden gefüllt – falsch | Zusammensetzen über Sitzungen |
| **Widersprüchliche Legenden** | Zwei Kulturen erzählen dasselbe anders | Dokumente beider Seiten | Perspektive | Kultur sichtbar machen (Beleg 04) |

---

## 4. Beispiellegenden (zusammenhängend, über viele Spielstunden)

Alle Namen sind **Arbeitsnamen [V]**. Jede Legende nennt Weltwahrheit, Überlieferungen mit Trägern, Überreste mit Geheimhaltung (`local`/`guild`/`secret`), Entdeckungswege, möglichen Ertrag und die Abgrenzung. Überreste in neuen Fundstätten oder neuen Dungeons; **bestehende Einstiegsdungeons werden nicht verändert**.

### L0 · Der Hohle König (Duskreach) – Ausbau des Fachplan-G-Beispiels [B → V]

- **Kategorie:** gefallene Helden, unvollständige Überlieferung.
- **Weltwahrheit [G-Beispiel]:** Der Hohle König wurde verraten (`fact.w.hollow_king_was_betrayed`). **Ergänzung [V]:** Verraten hat ihn sein eigener Bannerträger, der danach die Grenzmark für Duskreachs ersten Markgrafen hielt – die Familie dieses Bannerträgers ist heute angesehen.
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Er schläft unter der Ebene mit drei Wächtern“ | Priester, alte Hirten [B] | teilweise (es gibt Wächter, er schläft nicht) |
  | „Seine Krone wurde mit ihm begraben“ | Schenkengerede [B] | falsch |
  | „Er fiel im ehrlichen Kampf gegen das Dominion“ | Familienchronik der Bannerträger-Linie [V] | falsch (Schutzbehauptung) |
  | „Ein Kobold-Ältester erinnert den Verrat“ | Dominion-Grenzmarkt [V] | wahr, aber nur Hörensagen |
- **Überreste:** Steinkreise von Cairn Hollow mit Gefolgsmann-Inschrift [B] · gebrochener Schrein [B] · Brief des Bannerträgers im Archiv von Blackgate (`secret`, nur über Archivar) [V] · Kobold-Ältester am Grenzmarkt der Glutmark (Person, `secret`) [V].
- **Entdeckungswege:** Wirtin erzählt von den Steinkreisen (B 3A) → Cairn Hollow (G-M1) → Inschrift nennt den Bannerträger → Archiv (Gebühr, Erlaubnis) oder Grenzmarkt → LEARN.
- **Ertrag:** Wissen, Tat `legend:hollow_king:truth`, ein Erbstück (fine) aus dem Hügelgrab. **Moralische Wahl** ohne Moralzahl: die Wahrheit veröffentlichen oder schweigen (Folgen nur über erzählte, gebuchte Vorgänge).
- **Nie:** kein Erwachen des Königs, keine Fehde als Automatik.

### L1 · Die Asche der Brücke (Duskreach, Ashbridge) [V]

- **Kategorie:** frühere Kriege, widersprüchliche Legenden.
- **Weltwahrheit:** Die Verteidiger brannten die alte Holzbrücke selbst nieder, weil sie eine Kolonne aus dem Osten für ein Heer hielten. Es war ein Zug von Flüchtlingen unter dem Schutz einer Dominion-Linie. Aus der Scham entstand später ein Grenzeid. **Woher der Stadtname kommt, bleibt unauflösbar** (Brand oder Eschenholz).
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Wir hielten die Brücke gegen das Dominion“ | Stadtchronik, Garnison | teilweise |
  | „Ein Drache verbrannte die Brücke; wer den verkohlten Balken berührt, hat Glück“ | Jäger, Schenken | falsch (Brauch aus Vorschlag Beleg 03 §9) |
  | „Die Asche wurde als Eidzeichen in den Fluss gestreut“ | Kobold-Händler | wahr, aber unvollständig |
  | „Ashbridge heißt nach den Eschen am Ufer“ | Gelehrter aus Caelreth | unbekannt |
- **Überreste:** verkohlter Balken in der Brückenbrüstung (Wahrzeichen, öffentlich) · Eidstein an der Glutmark (Stätte, `local`) · Ratsprotokoll mit gestrichener Seite (Fakt, `secret`, im Rathaus) · Brandgärten südlich der Stadt [B: Ashen Orchards].
- **Ertrag:** Wissen; die Wahrheit verändert erzählerisch, wie Alaric an Grenzmärkten empfangen wird (keine Zahl). Tat bei LEARN.
- **Nie:** kein Krieg, keine Pflichtversöhnung.

### L2 · Die Kompanie vom Grauen Furt (Valedorn/Duskreach) [V]

- **Kategorie:** historische Abenteurer, gefallene Helden, verlorene Gegenstände.
- **Weltwahrheit:** Vor rund sechzig Jahren zog eine E-Rang-Kompanie aus der Gilde von Alderwatch in die Hügel, um eine vergessene Grenzfestung zu räumen (Typ 4.1). Drei starben; die Anführerin schwor, an Stelle der toten Besatzung Wache zu halten, und blieb gebunden. **Ein Überlebender lebt noch** – als E-Rang ist er mit etwa neunzig Jahren rüstig (Kanon: E-Lebensspanne ~150–180 Jahre).
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | Gildenrolle: „aufgebrochen am …, Vertrag …, vermisst“ | Gilde (`guild`) | wahr, unvollständig |
  | „Ihr Patron hat sie verraten, um den Vertrag nicht zahlen zu müssen“ | Nachfahren einer Gefallenen | falsch |
  | Lied „Die Laterne, die nicht erlosch“ | Schenken | Bild wahr (Wache), Ausgang falsch (sie seien „ins Licht gegangen“) |
  | „Der alte Einsiedler im Hügelland war einer von ihnen“ | Hirten | wahr |
- **Überreste:** Gildenrolle (Fakt) · Kompanieabzeichen in einer Wachturmruine (Objekt, `hidden`) · die Festung (neuer Dungeon oder Fundstätte) · der Einsiedler (Meister-Anker mit Bedingung: „Wer meine Hauptfrau zur Ruhe bringt“) [V].
- **Ertrag:** Lehrzugang (G-M3), Wissen, Erbstück (≤ superior), gewaltfreie Lösung (Bestattung) als freiwilliges Abenteuer.
- **Hinweis zur Benennung:** Bewusst **kein** Name aus `living.party_names` (z. B. *the Lantern Five*), weil diese Gesellschaften in Living Dungeons jederzeit lebend auftauchen können.

### L3 · Die Schule ohne Dach (Caelreth) [V]

- **Kategorie:** vergessene Meister, alte Techniken, unvollständige Überlieferung.
- **Weltwahrheit:** Vor den Kollegien lehrten Hügelmeister unter freiem Himmel an Quellen; ihre Schutztechnik nutzt fließendes Wasser als Leiter. Sie lehrten gemeinsam mit einem Quellgeist unter einem Pakt. Ein Magierhaus stahl die Aufzeichnungen und gab die Technik als eigene Erfindung aus.
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Hügelschulen waren Aberglaube“ | offizielle Kollegiengeschichte | falsch |
  | „Unsere Ahnin erfand die Wasserwehr“ | Magierhaus (C-B) | falsch |
  | „In den Hügeln stehen Steinsitze, wo die Himmelslehrer saßen“ | Hirten | wahr |
  | „Die Hügelmeister lernten vom Wald“ | Gesandte des Fang Court | teilweise |
- **Überreste:** Steinsitze an einer Quelle (Stätte, `local`) · verwitterte Inschrift (Wissen) · Manualfragment (ausgewiesene Lehrquelle F, G §3.2) · Quellgeist (S3–S4, kann die Wahrheit bestätigen, darf schweigen).
- **Ertrag:** legitime Lernquelle für eine Schutztechnik (vorhandene Lernregeln, kein Sonderpfad), Wissen, eine echte Wahl: Wem erzählt Alaric es – Kolleg, Haus oder Court?
- **Nie:** keine automatische Technikvergabe; NPC-Autonomie des Hauses (darf feindlich reagieren, nur über gebuchte Vorgänge).

### L4 · Die Glutmutter (Glutmark, Duskreach ↔ Dominion) [V]

- **Kategorie:** legendäre Monster, frühere Kriege.
- **Weltwahrheit:** Eine uralte Drachin nistete in den Vorbergen. Sie wurde **nicht** erschlagen: Sie zog unter einem Eid mit dem ersten Markgrafen fort, weil ihre Linie im Dominion aufstieg. Ihr abgeworfener Schuppenpanzer liegt in einer Lavahöhle.
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Der Markgraf erschlug sie“ | Duskreach-Heldenlied | falsch |
  | „Sie schläft unter dem Berg und erwacht, wenn der Eid bricht“ | Grenzdörfer | teilweise (Eid ja, Schlaf nein) |
  | „Die Mutter zog heim“ | Kobolde, Dominion | wahr |
- **Überreste:** altes Nest (Stätte; Gefahrenfenster der Vorberge – für frühe Kampagnen deutlich gefährlich angekündigt) · Schuppenfragmente (seltenes Material, G-25, nur ausgewiesen) · Eidtext auf einem Grenzstein · Markgrafenschwert im Museum von Blackgate (Objekt mit Herkunft, nicht nehmbar).
- **Ertrag:** Wissen, Material für eine Anfertigung (G-M4), ein Grund für Grenzdiplomatie als Erzählung.
- **Nie:** kein Auftauchen der Drachin (hochrangig, ENT-187: keine D+-Inhalte), kein Weltereignis durch Zeitablauf.

### L5 · Die stillen Glocken (Valedorn) [V]

- **Kategorie:** gefallene Heldin, verlorene Gegenstände, religiöse Überlieferung.
- **Weltwahrheit:** Eine Heilerin vollbrachte eine Seelenrückführung, die ihr eigenes Leben kostete (Kanon: Rückführung selten, extrem teuer). Ihre Handglocke versank, als ihr Flusstempel überflutet wurde (Typ 4.3).
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Sie war eine der Unseren“ | zwei Heilerorden zugleich | beide teilweise |
  | „Sie war eine Ketzerin, die den Tod betrog“ | strenger Orden | falsch |
  | „Wenn die Glocken unter dem Wasser läuten, stirbt jemand“ | Fischer | falsch (Aberglaube) |
  | „Die Glocke verstärkt Heilung“ | Reliquienhändler | falsch (keine Engine-Wirkung) |
- **Überreste:** überfluteter Tempel (neuer Dungeon oder Fundstätte) · Glocke (Objekt mit Herkunft, kein Ausrüstungsgegenstand) · Pilgerzeichen mit ihrem Bild (gewöhnlich) · Brief der Heilerin im Ordensarchiv (`secret`).
- **Ertrag:** Wissen, Tat, Rückgabe der Glocke an einen Orden als Weltfolge (Ansehen nur erzählt), mögliche Heilerin als Lehrperson.
- **Nie:** keine Wiederbelebungsmechanik, keine Heilwirkung der Glocke.

### L6 · Die Dornenbotin (Caelreth ↔ Verdant Fang Court) [V]

- **Kategorie:** widersprüchliche Legenden, frühere Pakte.
- **Weltwahrheit:** **Unauflösbar.** Eine Gesandte schloss den ersten Pakt über Sammelrechte am Waldsaum. Zwei Fassungen des Paktes existieren, die sich in einem Wort unterscheiden („Hüten“ vs. „Nutzen“). Welche die ursprüngliche ist, weiß niemand mehr.
- **Überlieferungen:**
  | Version | Träger | Grad |
  |---|---|---|
  | „Eine Gelehrte, die im Wald starb“ | Caelreth-Archiv | unbekannt |
  | „Ein Mensch, der einen Liniennamen erwarb“ | Fang-Linie | unbekannt |
  | „Eine Hexe, die die Bäume reden ließ“ | Rodungsdörfer | falsch |
- **Überreste:** Grab im Grenzhain (Stätte, Zutritt nur mit Erlaubnis) · Pakttafel des Court (gesehen nur bei Gefallen) · Abschrift im Archiv von Asterhall (Gebühr).
- **Ertrag:** Wissen über den Widerspruch (Lohn ohne Auflösung), erzählerische Rolle in Grenzstreitigkeiten.
- **Nie:** keine erzwungene Auflösung; der Narrator darf keine Wahrheit „finden“.

---

## 5. Kontinuität über viele Spielstunden [V]

| Mittel | Wirkung | Leitplanke |
|---|---|---|
| **Verteilte Überreste** | 3–5 Überreste je Legende in verschiedenen Landschaften und Rängen | jeder Überrest auch einzeln lohnend (P3/P4) |
| **Unterschiedliche Wissenswege** | Gerücht, Archiv, Person, Inschrift, Grenzkultur | Wissen braucht Quelle (Lorebook #38) |
| **Ein Hinweis je Zug** | gemeinsamer Hinweisplatz B/C | keine Häufung (FB §2.4) |
| **Spielerwissen-Projektion** | Journal zeigt gehörte Versionen als Hörensagen, bestätigte als Wissen | UI-I2, G §8.2 |
| **Vorhaben** | Spieler kann „die Wahrheit über …“ als Vorhaben setzen | QUEST-12, nur mit Spielerzitat |
| **Keine Uhr** | Legenden altern nicht, Überreste verschwinden nicht durch Zeit | ENT-65, ENT-66 |
| **Drei Zugänge je Anker** (extern, IX-05) | Jeder Weltanker mit Wert hat mindestens drei unabhängige Zugänge aus verschiedenen Kanälen und verweist selbst auf einen weiteren Anker. Gleichartige Zugänge zählen als einer. | Prüfung beim Inhaltsbau; kein Anker ist Pflicht (Three Clue Rule, [Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md)) |
| **Herkunftszeile** (extern, IX-09) | Unikate und Trophäen tragen eine feste Herkunft in einem Satz. Sie kann Zugang zu einem anderen Anker sein. | Text aus den Ankerdaten, nicht vom Narrator; Regel: „eine Andeutung, keine Erklärung“ |
| **Zeichenleiter** (Option, IX-07) | Große Anker tragen 3–6 geordnete Zeichen, von fern nach nah. Öffnet sich in der Nähe ein `trace`- oder `strange`-Fenster, zeigt es das nächste noch ungezeigte Zeichen. | EN klein auf Weltanker v1 (WELT-19, I-P10). Die Leiter rückt nur durch Nähe vor, nie durch Zeit, und braucht den Landschaftsbezug (I-P4). Vorbild: Bastionland-Omen. |

---

## 6. Umsetzbarkeit nach Art

| Element | Art | Voraussetzung |
|---|---|---|
| Legendentexte als Lore (Versionen als „folk say“) | **L** (Lorebook-Einträge mit Schlüsselwörtern) | sofort möglich, aber ohne Wahrheitsschutz |
| Narratorführung „Überlieferung ist Hörensagen; Wahrheit nur mit Quelle“ | **N** | sofort |
| Überreste als Fundstätten | **EP** G-M1 | Ankerkern G-M0 / D1a |
| Versionen als Claims mit Trägern | **E0** (vorhandene Claims) + **EP** (G-L2) | G-L2 |
| Wahrheit als LEARN | **EP** D3 | Fachplan D Etappe D3 |
| Meister als Überrest | **EP** G-M3 | D1b |

**Empfehlung [V]:** Legenden zuerst **als Lore mit klarer Trennung** einführen (L + N) – mit dem Risiko, dass der Narrator „die Wahrheit“ erfindet. Deshalb in der Lore **nur die Überlieferungen**, nie die Weltwahrheit schreiben. Die Wahrheit kommt erst mit G-L2/D3 als geheimer Fakt in den Weltbestand. Nutzerentscheidung **I-L1**.
