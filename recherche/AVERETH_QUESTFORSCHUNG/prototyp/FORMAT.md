# Abenteuerformat für den Forschungsprototyp (Erfüllungskern v2.2)

Dieses Format beschreibt, wie ein Gildenabenteuer als Datenmodul vorliegt, damit
(1) der deterministische Brettplaner es aushängen kann und
(2) der Erfüllungskern `kern/kern.mjs` jeden Lösungsweg und jeden Fehlerfall prüfbar entscheidet.

Alles hier ist **Forschung**, kein Produktcode. Keine Modellaufrufe, keine Netzaufrufe, keine Änderungen am Produktcode.

## 1. Leitsätze (verbindlich für jedes Abenteuer)

1. **Vier Prüffragen zahlen, sonst nichts.** ORT, AUSGANG, SACHE, WAHL (siehe §3). Eine bloße Ankunft öffnet
   Etappen, sie ist nie allein ein bezahlter Vollweg. **Mechanik kommt nur aus Engine-Zustand; Erzählerbehauptungen umgehen
   nie geschützte Mechanik** (Kern v2.2): Nur Engine-Ankünfte zählen, Handlungen an Bühnenwesen und Dingen verlangen Anwesenheit.
2. **Bühnengesetz.** Jede Person, jedes Wesen und jedes Ding, das für die Erfüllung zählt, bringt die Engine
   selbst auf die Bühne (`buehne`), mit fester ID `q.<abenteuer>.<rolle>`, ausgelöst durch einen eingerasteten Schritt.
   Namen binden nie. Erzählte Doppelgänger zählen nie. Gesetzte Wesen gehören nie zu Jagdpopulationen.
3. **Wahrheit bei Veröffentlichung.** Verdeckte Wahrheiten (wer ist der Täter, wer lebt) werden als `fassungen`
   geschrieben. Der Planer zieht die Fassung deterministisch aus Kampagnensaat und Abenteuer-ID. Swipe, Edit und
   Reload würfeln sie nie neu. Die Fassung zeigt sich im Spiel über Bühnenauftritte, nie über ein Rätselmenü.
4. **Kein Quiz.** WAHL nur für echte Entscheidungen (Gnade oder Gericht, Akademie oder Familie, zahlen oder kämpfen),
   nie zum Raten einer verdeckten Wahrheit. Untersuchungen lösen sich über Orte, Funde und Ausgänge der wahren Fassung.
5. **Zeit schließt, Taten öffnen.** Ein Zeitfenster (`bis`) darf einen Weg schließen und den Aushang abnehmen.
   Zeit allein tötet niemanden, verschlimmert nichts und macht nichts stärker (ENT-65, ENT-22). Was „ohne Eingreifen“
   geschieht, ist ein Weltfakt ohne Strafe (z. B. „eine andere Kompanie holt sie heim“). Keine Stunden-Countdowns
   im Aushangtext, nur Dringlichkeitswörter.
6. **Keine Spielerskalierung, kein Mitleid.** Stufe kommt aus Ort und Ziel (ENT-05), nie aus Alarics Stufe.
   Kein Pity (ENT-161).
7. **Ehrliche Lösungswege.** Jeder Vollweg (`wege`) hat einen eigenen, vorab festen Lohn. Gewaltfreie Wege zahlen,
   wenn sie gleich schwer oder klüger sind. Eine Teilstufe (`teil`) zahlt die fixierte Hälfte.
8. **Atlas statt zweiter Welt.** Orte sind echte Atlasorte aus `data/welt.json` (Gebiete, Siedlungen, Orte,
   Dungeons, Wege). Fehlt ein kleiner Ort (Hütte, Furt, Kapelle), ist er ein **organischer Ort** innerhalb eines
   echten Gebiets: `ort.<gebiet-id>.<slug>` (ENT-478/483). Keine erfundenen Regionen.
9. **Gegner sind Engine-Anker.** Tiere und Ungeheuer sind einer der 19 Anker in `welt.monster` (rat, wolf, boar,
   deer, horse, bear, feline, serpent, raptor, arthropod, aquatic, goblin, ogre, armored_beast, spirit, skeleton,
   ghoul, slime, goblin_shaman). Werte skalieren mit g = L−1: HP×(1+0,2g), ATK×(1+0,22g). Phantastische Familien
   aus 3C (z. B. Felsottern, Moorlichter) werden auf einen Anker abgebildet und so benannt. Personen nutzen die
   NPC-Vorlagen (commoner, laborer, hunter, guard, bandit, hedge_mage, adventurer). **Personen als Vertragsziele**
   (Bandit, Deserteur, Eidbrecher) verbietet der heutige Brettprompt („keine Personen“). ENT-212 legt als
   Planungsrichtung Aufträge gegen konkrete Taten von Gesetzlosen/Eidbrechern ohne Eid- oder Paktschutz fest, nie gegen
   Arten und nie in anerkannten Monsterreichen. Solche Abenteuer sind erlaubt, müssen aber in `meta.kanon` die nötige
   Umsetzungsentscheidung nennen. Goblins/Kobolde gelten im
   Engine als Kreaturen ohne Kapitulation; wer mit ihnen verhandeln lässt, nennt das als Kanonfrage.
10. **Belohnungen.** Gold und XP. Gegenstände höchstens als Kanonfrage notieren (ENT-115: zunächst höchstens fine,
   Itembelohnungen nicht gebaut). Zugangslohn (Gebührenerlass) nur als Kanonfrage (ENT-83).

## 2. Stufe, Typ, Lohn

- Rang F: Stufen 1–14. Fenster der Wildnis: [1,1] gezähmt, [1,3] wild, [4,7] abgelegen, [8,11] tief, [12,14] gefährlich.
  Rang E: 15–29, Fenster [15,15],[15,17],[18,21],[22,25],[26,29].
- 3C-Gefahrgrad eines Gebiets (1–4) passt zu Fenstern: 1 → [1,1]/[1,3] · 2 → [1,3]/[4,7] · 3 → [4,7]/[8,11] · 4 → [8,11]/[12,14].
  Die Stufe eines Abenteuers soll zum Gefahrgrad seines Hauptgebiets passen (oder begründet abweichen).
- **Typ aus der Struktur:** `minor` | `standard` | `dangerous`; `major` nur bei `seltenheit: 'selten'|'legende'`.
  Hat kein Vollweg einen AUSGANG-Schritt, ist der Typ höchstens `standard`; ohne Gefahr (Gefahrgrad 1, kein Gegner) `minor`.
- **XP** = round(L × 15 × f) × 5 mit f: minor 1,5 · standard 2 · dangerous 3 · major 5. (L6 standard → 900.)
  Alle Vollwege eines Abenteuers haben dieselbe XP (die Tat ist gleich schwer), die Teilstufe die Hälfte.
- **Gold** nach Stufenband (F): [1–3] 30–80 · [4–7] 90–180 · [8–11] 200–350 · [12–14] 350–600. Wege dürfen im Gold
  abweichen (z. B. Gericht 220, Vergleich 120, Beseitigt 150), Teilstufe = Hälfte des Hauptwegs.
- Start-/Einstiegsaufträge: L1–4, jeder Gegner skaliert HP ≤ 45 und ATK ≤ 15, höchstens 2 Gegner zugleich, nur Nahkampf.

## 3. Vertrag (Kernformat v2.2)

```js
{
  id: 'lohnkiste',                       // = meta.id; Bühnen-IDs: q.lohnkiste.<rolle>
  titel: 'Die Lohnkiste vom Steinbruchpfad',
  halle: 'town.stadt_bild',              // Siedlungs-ID der aushängenden Halle (welt.siedlungen, halle:true)
  art: 'bergung', stufe: 5, typ: 'standard',
  exklusiv: ['person:q.lohnkiste.rotzahn'],  // Schlüssel, die kein anderer aktiver Vertrag halten darf
  schritte: [ /* siehe Prüffragen */ ],
  buehne: [ { id?: '<eintrag-id>', nach: '<schritt-id>', fakt: 'Ein Satz für den Erzähler', zeigt: ['<verdeckte schritt-ids>'],
              schafft: [ { t: 'wesen', id: 'q.lohnkiste.rotzahn', name: 'Rotzahn', familie: 'goblin', stufe: 6, rolle: 'gegner' },
                         { t: 'ding',  id: 'q.lohnkiste.kiste', name: 'Lohnkiste', halter: 'q.lohnkiste.rotzahn' } ] } ],
  wege: [ { id: 'voll', name: 'Kiste zurück', braucht: ['…'], wahl: { '<wahl-schritt>': '<option>' }, tabu: [ /* Prüfung */ ], gold: 150, xp: 750 } ],
  teil: { id: 'teil', name: '…', braucht: ['…'], gold: 75, xp: 375 },
  aushang: { tag: 1, bisTag: 4 }         // setzt der Planer
}
```

**Schritt** = `{ id, frage, text, frei?, sichtbar? }` plus die Felder der Prüffrage:

| Prüffrage | Felder | erfüllt, wenn … | unmöglich, wenn … |
|---|---|---|---|
| ORT | `ort`, optional `mit` (Person), `traegt` (Ding), `bis` (Minute), `halten: {bis, ab?, schuetzling?}` | erste **Engine**-Ankunft an `ort` nach dem vorigen Schritt (mit Person im Gefolge / Ding in der Hand / vor `bis`). Erzählte Ankünfte zählen nie, auch nicht für einfache Orte (R18). Verdeckt: Steht Alaric bei der Aufdeckung schon dort, zählt seine Anwesenheit ab da (ohne `mit`/`traegt`, R26). `halten`: Wachbeginn ist `halten.ab`, ohne `ab` die Ankunft, frühestens der vorige Schritt (wer dort schon steht, ist angekommen); geblieben bis zur ersten Engine-Zeit ≥ `halten.bis` (R24) | Fenster `bis` vorbei (vor jeder Personenprüfung, R30); Person tot, bevor sie ankam; Posten nach Wachbeginn verlassen, nach `halten.ab` bzw. ab `halten.bis` erst bezogen, oder Frist schon vor dem vorigen Schritt vorbei (R24); Schützling während der Wache gefallen |
| AUSGANG | `ziel` + `wie` ⊆ ['getoetet','geflohen','ergeben'] · oder `familie`,`gebiet`,`n`,`minStufe` · oder `ebene` · oder `ebene`+`feld` (Name oder `'*'`) + `von` ('pc'\|'fremd') + `wie` · überall optional `wortbruch: true` | **wirksamer Ausgang** (R22) durch Alaric nach Annahme: ein Tod ohne vorigen Ausgang ist „getötet“ durch den Urheber von `stirbt` (ohne Urheber: fremd); Population: n Engine-Wesen (jedes zählt für genau einen Vertrag); Ebene: eigene Räumungsgutschrift; Feld: Feldausgang `{von, wie}` (R23). Ein **Wortbruch** (Alaric tötet nach eigenem „ergeben“/„geflohen“) erfüllt jedes TABU mit „getötet“, als Lohnschritt nur mit `wortbruch: true`; `wortbruch: true` verlangt ihn | Ziel von anderen bezwungen; vor Annahme; falscher Ausgang; nach einem Wortbruch „nach der Aufgabe getötet“ bzw. „nach dem Abzug getötet“; Einmalstätte geräumt (von anderen, oder von Alaric vor der Annahme – der Grund nennt ihn, R30) |
| SACHE | `sache`, optional `an` (Empfänger-ID), `unberuehrt: true` | Halter ist Alaric oder die Gilde (Übergabe am Schalter) bzw. `an`; ein Zustand. Einrastpunkt = Beginn der ununterbrochenen Strecke bei gültigen Haltern (pc → gilde verschiebt ihn nicht), mindestens der vorige Schritt (R28). `unberuehrt`: das Ding wurde nie bewegt (Siegel) | Ding `verloren`; Empfänger `an` tot, bevor er das Ding hält (R28); bei `unberuehrt` jede Bewegung |
| WAHL | `optionen`, optional `nach` (Schritt, der vorher erfüllt sein muss), `preis: {option: gold}` | Spieler hat als Befehl gewählt (`{t:'wahl'}`), nach dem vorigen Schritt (R25); ein Preis wird mit der Wahl gebucht, ohne Guthaben gibt es die Wahl nicht (`kein_guthaben`). Verdeckt erst nach der Aufdeckung wählbar (`wahl_noch_nicht_moeglich`, kein Preis, R26). Als TABU optional `option` | vor dem vorigen Schritt entschieden (eine Wahl fällt nur einmal); eine andere Wahl verbaut Wege, die eine bestimmte Option verlangen |

- Schritte gelten **in Reihenfolge** (für alle vier Prüffragen, R25); `frei: true` = unabhängig von der Reihenfolge. Ein Ort, der zu früh
  besucht wurde, rastet beim Wiederkommen nach dem vorigen Schritt ein (kein stiller Softlock). Ein Posten (`halten`) ist ein Zeitraum: Abgänge
  vor dem Wachbeginn brechen nichts, sein Ende liegt nach dem vorigen Schritt.
- `sichtbar: false` = der Schritt erscheint dem Spieler erst, wenn ein tatsächlich gezeigter Bühneneintrag ihn mit `zeigt` aufdeckt, und **zählt
  erst ab dieser Aufdeckung** (wer die Orts-ID kennt, überspringt keine Spur). Ist er schon vorher unmöglich (Fenster zu, Person tot), meldet er
  neutral „nicht mehr erreichbar“, damit Siegel und Abnahme übereinstimmen; sein Text bleibt verdeckt (R26).
- `buehne` kann bedingt sein: `wahl: {schritt: option}` (nur nach dieser Wahl), `ausser: [schritt-ids]` (entfällt, wenn einer erfüllt ist;
  AUSGANG-Schritte darin sieht die Bühne im Weltzustand, auch vor der Annahme). Auftritte werden **je Eintrag** gemerkt (eigene `id` oder
  Index), mehrere Einträge auf demselben Auslöser kommen jeder für sich (R27). Auftritte gibt es nur in der Befehlsphase; Bühnenwesen stehen am
  Engine-Ort ihres Auftritts (`ort`, R19). Was es schon gibt (gleiche Bühnen-ID aus Paar- oder Folgevertrag), wird nicht noch einmal geschaffen,
  im selben Durchlauf entsteht keine ID doppelt; ein vorhandenes Ding setzt der Auftritt an den verlangten Halter (mit Verlauf), ein aus einem
  Feld angelegtes Wesen ergänzt er um Name, Vorlage und Rolle, ohne seinen Ausgang zu ändern.
- Ein Sonst-Auftritt („wenn der Schritt unmöglich wurde“) ist nicht vorgesehen (bewusste Grenze v2.2); verpasste Fenster sind Begegnungsregeln
  bzw. „Ohne Eingreifen“.
- `teil` kann ein `tabu` tragen wie ein Weg.
- **Einmalstätte** (`export const staette = () => ({ [id]: { instanz: 1, felder, kopf, wesen?: {feld: bühnen-id}, einmal: true } })`): entsteht mit
  dem Aushang (`aushang.v.staetten`, setzt der Planer), wird nie erneuert, gilt nach Fremdräumung als verbaut. `wesen` koppelt ein Feld an
  ein Bühnenwesen: Löst jemand das Feld auf, ist auch der Ausgang des (noch lebenden, unbeendeten) Wesens entschieden; endet oder stirbt das
  Wesen (`ende` oder `stirbt`), ist sein Feld mit diesem Ausgang `{von, wie}` aufgelöst. Ist das Wesen schon beendet, wenn die Stätte entsteht,
  übernimmt das Feld sofort dessen Ausgang (spätere Feldereignisse: `feld_schon_aufgeloest`) (R23).
- **Siegel** der Karte: BEREIT · OFFEN · TEILSTUFE (abgabebereit) · NUR TEILSTUFE (alle Vollwege verbaut, die Teilstufe geht noch; auch am
  gelisteten Aushang, `brett().offen[i].hinweis`, R30) · UNERFÜLLBAR.
- **Abnahme** (`machbar`): erst wenn kein Vollweg und keine Teilstufe mehr gehen kann (Gründe u. a. `fenster_geschlossen`, `ziel_schon_bezwungen`,
  `tabu_verletzt`).
- `tabu` am Weg: Liste von Prüffragen; ist eine erfüllt, ist der Weg verbaut (z. B. „kein Luchs getötet“). Tabus sehen nur Engine-Taten.
  Ein Ziel-Tabu (`AUSGANG` mit `ziel`) sieht den Weltzustand, auch vor der Annahme (nimmt den Weg schon am Aushang weg); Populations- und
  Feld-Tabus zählen ab der Annahme (R29).
- **Vertragsprüfung** beim Aushang (R31): endliche Zahlen in `bis`/`halten`/`preis`/`gold`/`xp`, Preise ≥ 0, `braucht`/`wahl`/`tabu`/`buehne`
  verweisen auf vorhandene Schritte, Schritt-IDs eindeutig → sonst `vertrag_ungueltig: <grund>`. Eine ID, deren Vertrag läuft oder erledigt ist,
  wird nicht neu ausgehängt (`schon_ausgehaengt`); ein nur gelisteter oder aufgegebener Aushang darf erneuert werden.
- Ein Weg kann eine Wahl verlangen (`wahl`). Lohn je Weg. `teil` zahlt, wenn alle Vollwege verbaut sind oder der Spieler
  ausdrücklich die Teilstufe abgibt.

## 4. Ereignisse im Test (Kern-API)

```js
import { chat, spielzug, antwort, wische, waehleSwipe, bearbeite, neuLaden, falten, auswerten, brett, ansicht } from '../kern/kern.mjs'
const c = chat({ hier: 'town.stadt_bild', hallen: ['town.stadt_bild'], minute: 540, ebenen: {…} })
spielzug(c, [ {t:'aushang', v: vertrag}, {t:'annahme', id} ])    // Befehlsphase (Engine-Entscheidungen)
antwort(c, [ {t:'behauptung', text}, {t:'reise', nach}, {t:'wesen', id, …} ])  // Antwortphase (Extractor)
```
Befehlsphase-Ereignisse: `zeit {minute}`, `reise {nach}` (nicht an den eigenen Standort: `schon_dort`; das Gefolge reist mit),
`wesen {id,name,familie,gebiet,stufe,rolle,ort?}`, `ende {id, wie, von:'pc'|'fremd'}`, `stirbt {id, von?}`, `ding {id,name,halter}`, `gibt {id, an}`,
`folgt {id, an:true|false}`, `ebene.feld {ebene, instanz, feld, von, wie?}`, `ebene.erneuert {ebene, instanz}`,
`aushang {v}`, `annahme {id}`, `aufgabe {id}`, `wahl {id, schritt, option}`, `abgabe {id, teil?}`.

- **Engine-Ort (R19):** Bühnenwesen tragen `ort` (Ort ihres Auftritts), Gefolge reist mit. `ende`/`stirbt` mit `von:'pc'`, `folgt` und `gibt`
  von oder an ein Wesen mit Ort verlangen `hier === ort`, sonst `nicht_vor_ort`. Wesen ohne Ort (Population) bleiben ungeprüft.
- **Ausgang (R22):** Ein Toter beantwortet jedes weitere `ende` mit `schon_tot` (vor `schon_beendet`). Ein `ende {wie:'getoetet'}` oder `stirbt`
  durch Alaric nach seinem eigenen „ergeben“/„geflohen“ ist ein Wortbruch (Ausgang „getötet“ ab Tatzeit, `wortbruch: true`); ein Tod durch andere
  nach „ergeben“ lässt „ergeben“ stehen.
- **`gibt`** (R7, R20, R21) prüft Sonderhalter und Orts-IDs vor der Wesen-Abfrage. Empfänger: `'gilde'` nur in einer Halle und aus Alarics Hand
  (`keine_halle`, `nicht_in_der_hand`); Orts-ID nur aus der Hand und vor Ort; Wesen nur lebend (`empfaenger_tot`) und vor Ort; Ding-ID (Behälter)
  nur in Reichweite; Händler-/Anker-ID ohne Ortsprüfung; `'verloren'` immer. Geber: Was an einer Orts-ID liegt, nimmt nur, wer dort steht
  (`nicht_vor_ort`); was beim Schalter liegt, nur in einer Halle; ein lebender Gegner (`rolle:'gegner'`) ohne Ausgang gibt nichts her
  (`geber_wehrt_sich`); Händler und Anker wie bisher.
- **Ablehnungsgründe** (Auswahl): `nur_befehlsphase`, `reservierte_identitaet`, `schon_dort`, `nicht_vor_ort`, `geber_wehrt_sich`,
  `nicht_in_der_hand`, `keine_halle`, `empfaenger_tot`, `schon_tot`, `schon_beendet`, `feld_schon_aufgeloest`, `wahl_noch_nicht_moeglich`,
  `schon_ausgehaengt`, `vertrag_ungueltig: <grund>`, `tabu_verletzt`, `id_vergeben`, `endgueltig_verloren`.

**Antwortphase** erlaubt nur: `reise` (erzählte Reise: nur Anzeige, `erzaehlt: true` im Protokoll; zählt für keinen Schritt, kein Tabu, keinen
Posten und löst keinen Auftritt aus, R18), `wesen` (erzählte Nebenfigur ohne Ort; nie `pc`, `gilde`, `verloren` und nie mit `q.`-, `ort.`-,
`town.`-, `halle.`-, `haendler.`- oder `anker.`-ID: `reservierte_identitaet`, R21), `behauptung`.
Zeit bucht nur die Befehlsphase. `chat({ gold })` setzt die Startbörse; `chat({ abgabe: 'aushang' })` verlangt die Abgabe in der aushängenden Halle
(Standard `'netz'`: jede Gildenhalle, wie das Produkt). `waehleSwipe(c, i)` gilt nur für die letzte Antwort und einen vorhandenen Index (sonst Error, R31).
Bühnenauftritte hängt `spielzug` selbst an, direkt nach dem auslösenden Engine-Ereignis (nur Befehlsphase).

## 5. Abenteuermodul (Datei `abenteuer/<id>.mjs`)

```js
export const meta = {
  id, titel, halle, reich, gebiet,            // Hauptgebiet (welt.gebiete id), Halle (welt.siedlungen id)
  orte: [ { id, name, quelle: 'atlas'|'organisch' } ],
  art: 'jagd'|'kopfgeld'|'rettung'|'geleit'|'wache'|'bergung'|'untersuchung'|'raeumung'|'ereignis'|'kette',
  rang: 'F', stufe, typ, seltenheit: 'gewoehnlich'|'selten'|'legende', dauer: 4,   // Tage am Brett
  kampfPflicht: true|false,                    // verlangt jeder Vollweg einen AUSGANG?
  voraussetzung: null | { vertrag: '<id>', weg: '<weg-id>' | ['<weg-id>', …] } | { lage: '<id>', stufe: n },
  folgt: [ { wenn: { weg: '<weg-id>' }, oeffnet: '<abenteuer-id>' } ],
  fassungen: ['a','b'] | null,
  aushang: 'Kartentext, 2–4 Sätze, Gildenton, nennt Ort und Auftraggeber, verrät die Fassung nicht',
  ohneEingreifen: 'Weltfakt, wenn niemand den Aushang nimmt (ohne Strafe, ohne Tod durch Zeit)',
  kanon: [ 'ENT-212: Person als Ziel', … ],   // nötige Kanon-/Registerentscheidungen, leer wenn keine
  neu: [ 'Ward-Rolle im Gruppenkampf', … ]     // was die Produkt-Engine dafür neu bräuchte
}
export function vertrag(fassung) { return { /* Kernformat v2.2 */ } }
```

## 6. Pflichttests (Datei `abenteuer/<id>.test.mjs`)

Jedes Abenteuer beweist mit `node --test`:
1. **Hauptweg** von Annahme bis Abgabe mit dem erwarteten Gold/XP.
2. **Jeder alternative Vollweg** einzeln (eigenes Gold).
3. **Teilstufe** (falls vorhanden).
4. **Jede Fassung** führt zu passenden Auftritten (keine Fassung ist unlösbar).
5. **Mindestens vier Fehlerfälle** mit der Antwort der Engine, gewählt aus: erzählte Erfüllung (`behauptung`),
   erzählter Doppelgänger, Swipe/Regenerate nach dem Auftritt, Edit vor dem Auftritt, Reload, doppelte Abgabe,
   Fremde erledigen das Ziel, Ziel stirbt/Ding verloren, falsche Reihenfolge, Fenster verpasst, Tabu verletzt,
   Abgabe außerhalb der Halle, falscher Ausgang (getötet statt ergeben), Ersatzstück gekauft.

## 7. Beschreibung (Datei `abenteuer/<id>.md`, Deutsch)

Überschrift, Kasten mit Halle · Ort · Stufe · Typ · Lohn je Weg · Dauer · Seltenheit, dann:
**Aushang** (Kartentext) · **Worum es geht** (Ausgangslage, Auftraggeber, Fassungen) · **So spielt es sich**
(ein konkreter Durchlauf als kurze Szenenfolge mit Spielerbefehlen und Engine-Reaktion) · **Andere Lösungen**
· **Wenn etwas schiefgeht** (Fehlerfälle → Engine-Antwort) · **Was es mechanisch braucht** (Prüffragen, neue
Engine-Teile, Kanonfragen) · **Warum es Spaß macht** (ein Absatz aus Spielersicht).
