# D1 · Engine-Brett und Abenteuerbaukasten

*Forschungsentwurf zur Neugestaltung von Gildenbrett und Gildenaufträgen in Avereth. Dies ist Ansatz D1: deterministisch, die Engine zuerst. Stand 15.12.2026. Grundlage ist A0 `2d6d393d` (.292, `board-5.9`). Es gibt keine Produktänderung und keine Modellaufrufe. Codeverweise sind relativ zum A0-Checkout. Die Belege stehen in den Recherchenotizen R1–R8 im selben Ordner. Angaben, die nur Entwurf sind, sind als solche gekennzeichnet.*

**Kurzfassung**

- **Das Brett wird gebaut, nicht geschrieben.** Die Engine setzt es aus regionalen Saattafeln, dem gebuchten Weltzustand und einer Bibliothek von Abenteuerplänen zusammen. Das dauert Millisekunden und braucht keinen Modellaufruf. Es gibt keine 55 Sekunden Wartezeit mehr und kein „BOARD RESULT UNCONFIRMED“.
- **Abenteuer bestehen aus Stationen.** Jede Station ist ein erzählerischer Baustein auf genau einem von acht Prüfsteinen. Ein Prüfstein ist eine Tatsache, die die Engine selbst bucht. Drei Prüfsteine laufen heute schon (Ankunft, Zählung, Räumung). Ein vierter ist pausiert und wird umgebaut (Besitz). Vier sind neu, aber klein.
- **Jede Identität, auf die es ankommt, gehört der Engine, bevor der Narrator sie beschreibt.** Das gilt für Orte, Wesen, Personen und Sachen. Sie werden beim Aushang reserviert und von der Engine in die Szene gesetzt („enthüllt“), sobald eine Station sie öffnet. Damit setzt D1 an der Wurzel der historischen Questfehler an. Das waren Bindungsfehler, nicht Buchhaltungsfehler.
- **Vielfalt entsteht aus Kombination, nicht aus Generierung.** Die Faktoren sind Plan, Ort, Auftraggeber, Wendung, Lage und Region. Kampagnen unterscheiden sich durch **Lagen**: regionale Entwicklungsstränge, die die Entscheidungen des Spielers fortschreiben.
- **Der Preis** ist hoher Autorenaufwand für Inhalte und Texte. Nach längerer Spielzeit in derselben Stadt werden Muster erkennbar. Überraschende Einzelideen gibt es seltener als bei einem LLM-Brett.

---

## 1. Kernidee

**Die Gilde kennt ihre Gegend, und die Engine kennt die Gilde.** Jeder Aushang ist ein kleines, handwerklich gebautes Abenteuer. Es besteht aus Stationen wie „Fährte aufnehmen“, „Lager ausheben“, „Vermisste finden“, „heimgeleiten“, „Sache sichern“, „übergeben“ und „Bestie stellen oder vertreiben“. Hinter jeder Station steht eine Engine-Tatsache, die heute schon gebucht wird oder mit wenig Code gebucht werden kann. Die Engine wählt jeden Morgen deterministisch aus einer regionalen Saattafel, was in dieser Halle hängt. Sie füllt die Vorlagen mit echten Atlasnamen, also mit Teilgebieten, Ruinen, Fundstellen und Adressen. Sie prüft dabei selbst, ob eine Räumung tatsächlich räumbar ist, ob ein Kampfauftrag dabei ist und ob das erste Brett einen machbaren Einstieg bietet. Der Narrator schreibt keine Aushänge. Er macht aus dem Lesen eine Szene und aus jeder Station ein Erlebnis. Mechanisch entscheidet er nichts. Weil Orte, Wesen und Gegenstände eines Auftrags Engine-Identitäten sind, bevor die Geschichte sie erwähnt, kann die Erzählung sie nicht mehr verfehlen, verdoppeln oder verlegen.

**Warum ein Spieler das lieben würde**

- **Das Brett hängt sofort.** Man betritt die Halle und liest. Es gibt keine Minute Stillstand vor dem „lästigsten Questmoment“ (Beleg 03). Höhere Rangbretter darf man kostenlos überfliegen, um zu sehen, was einen später erwartet.
- **Jeder Aushang ist eine Situation mit Absicht.** Er ist keine Besichtigung. Ein Auftraggeber mit Adresse will etwas Bestimmtes. Es gibt eine Wendung, mindestens zwei Wege und einen Ausgang, der sich in der Welt bemerkbar macht.
- **Was man tut, zählt.** Die Karte zeigt, welche Tatsache eine Station erfüllt: „Die Fähe ist tot oder aus dem Tal getrieben“, „Wren Hollin kommt mit dir in einer Gildenhalle an“. Es gibt keine Trophäenbürokratie und keine Enttäuschung wie „die Kills zählten nicht, weil der Narrator sie ‚reed serpent‘ nannte“.
- **Regionen fühlen sich verschieden an.** In Duskreach schreibt man Witwenanteile und Lederbücher, in Valedorn Tempelzehnt und Nachtbuch, in Caelreth Akademielizenzen und Spiegelbräuche. Ashbridge ist Grenzland mit Aufträgen bis Stufe 14. Alderwatch ist sanfter, dort sind Aufträge ab Stufe 12 selten.
- **Entscheidungen haben Folgen auf dem Brett.** Wer die Kristallbrut umsiedelt statt sie zu töten, sieht eine Woche später Felsottern an der neuen Brutstelle. Wer die Fähe nur vertreibt, liest irgendwann „Die Zehntfrau ist zurück“.
- **Zwei Kampagnen erzählen zwei Ashbridges.** In der einen gärt der Steinbruchpfad, in der anderen sterben die Fische unterhalb der Brücke.

---

## 2. Brettmodell

### 2.1 Vier Schichten Inhalt, eine Schicht Code

| Schicht | Was sie enthält | Umfang erste Welle | Wer sie schreibt |
|---|---|---|---|
| **Prüfsteine** | Acht Engine-Tatsachen, aus denen jede Erfüllung besteht (P1–P8, §4) | 8 | Code |
| **Bausteine** | Eine Station gleich ein Prüfstein, eine erzählerische Rolle, Kartenzeile, Narratorzeile und Gefahrenbezug | ≈ 14 | Content |
| **Abenteuerpläne** | Ein Graph aus 1–4 Stationen mit Wegen (vollen Alternativen), Teilstufe, Gefahrenquelle, Lohnfaktor, Wendungskarten und Textvarianten | ≈ 20 gewöhnliche, 6 Sonderaushänge | Content |
| **Saattafeln** | Je Landschaft: Teilgebiete mit Wildfenstern und Fauna, Orte (Atlasnamen), Auftraggeber (Adressbuch), Brauchtexte, Plangewichte, Lagen, Sonderaushänge | 14 Landschaften rund um die 6 Engine-Hallen | Content |

Die Saattafel ist das einzige neue Weltdatum. Sie ist keine zweite Questwelt. Sie hält nur fest, was in der Gegend einer Halle **auftragsfähig** ist, und verwendet dafür die Namen, die der Atlas ohnehin zeigt (R6 §5.5). Damit die Engine diese Namen kennt, erzeugt ein Build-Skript aus den Produktplatten einen schreibgeschützten Namensauszug `content/world_index.json`. Er enthält Landschaften, Teilgebiete, Orte, Ruinen, Wälder, Jagdgebiete, Dungeonziele, Straßen mit Halten und Adressen. Geometrie bleibt draußen, wie WERKSTATT §5 es verlangt. So landen Auftragsorte als Engine-Orte mit exakt den Atlasnamen. Die vorhandene Namensbindung (`src/ui/stage/world/projection.js:113-116`) zeichnet sie dann ohne neue Markerlogik an die richtige Stelle. Heute landen sie als „Lage nicht kartiert“ am Rand.

**Auszug einer Saattafel (Entwurf, Ashbridge March):**

```json
{
  "landschaft": "dusk-04", "name": "Ashbridge March", "reich": "realm.duskreach", "hallen": ["loc.ashbridge"],
  "nachbarn": ["dusk-02 Thornfell", "dusk-05 Copper Sedge"],
  "teilgebiete": {
    "Plover Reach":  { "fenster": ["1-1", "1-3"], "fauna": ["slime:Ährenschleim", "raptor:Lerchenfalke", "rat:Feldratte"] },
    "Miller's Run":  { "fenster": ["1-3", "4-7"], "fauna": ["aquatic:Flusshecht", "boar:Keiler"] },
    "Mossback Rise": { "fenster": ["4-7"],        "fauna": ["boar:Keiler", "serpent:Felsotter"] },
    "Scarp Steps":   { "fenster": ["4-7", "8-11"], "fauna": ["serpent:Felsotter", "goblin:Goblin"] }
  },
  "orte": ["Whitewheel", "Plover Farm", "Burnt Orchards", "Old Quarry", "Quarrymen's Hut", "Sheep Ford",
           "Rookery", "Marl Watch", "Blue Pitch", "Wicker Pool"],
  "auftraggeber": ["Crown Toll", "Nine Names", "White Ward", "Horn Exchange", "False Tracks", "Hide Yards", "Bone Pots"],
  "brauch": ["witwenanteil", "lederbuch", "brueckenzoll"],
  "plaene": { "einstieg_jagd": 3, "jagd": 4, "jagd_mit_quelle": 2, "leittier": 2, "besetzte_staette": 2,
              "fundsache_eigentuemer": 2, "rettung": 1, "geleit": 1, "betrueger": 1 },
  "lagen": ["steinbruch_unruhe", "kranke_fische", "greifenjunges", "witwenbetrug"],
  "sonder": ["zug_der_kronenhirsche", "stimmen_im_thornfell"]
}
```

Die Fauna stammt aus der 3C-Leitfauna der Landschaft und der Teilgebiete. Sie wird dort, wo es nötig ist, auf die 19 Engine-Anker abgebildet (`content/monsters.json`). Die Wildfenster sind **autorierte Beobachtungen pro Teilgebiet**. Sie werden nicht aus der 3C-Gefahrenfarbe errechnet. Diese Unterscheidung ist wichtig für ENT-484 (§6.5). Kobolde und andere anerkannte Völker stehen auf einer Schutzliste der Saattafel und werden nie zur Artenjagd (ENT-293).

### 2.2 Der Slotplaner

Der Planer ersetzt auf dem Standardpfad `boardRequest`/`parseBoard`/`generateBoard` (`src/v4/guild.js:1464`, `:1697`; `src/v4/runtime.js:870-934`). Gebucht wird weiter über `bookBoard`/`postBoard` (`guild.js:2139`, `:2243`). Der Planer ist eine reine Funktion:

```
brett(zustand, inhalt, halle, rang, tag) → [aushang…]
saat = fmix32(kampagne, halle, rang, tag)   // gemischter Zug nach ENT-284/295 (src/rng.js mix32)
```

Er läuft in acht Schritten. Jeder Schritt verbraucht eigene Teilzüge aus `saat`, damit Felder unabhängig bleiben (TECH-18).

1. **Brettgröße N.** In einer Stadt gilt 4/5/6 mit 20/60/20 %, in einer Hauptstadt 5/6/6 mit 30/40/30 %. Eine erzählte Dorffiliale hat 3–4. Die Zahl Fünf ist damit eine Richtgröße, keine Quote.
2. **Haltbare Aushänge übernehmen.** Aushänge mit `bis_tag ≥ heute`, etwa Sonderaushänge und manche Rettungen, bleiben hängen und belegen Plätze (§2.6).
3. **Räumungsplatz.** Höchstens eine Räumung, und nur wenn `räumbar(d, f)` für eine passende Ebene in der Nähe gilt (§2.5). Gibt es mehrere, entscheidet die Saat.
4. **Kampfgarantie.** Mindestens **ein** weiterer Aushang, dessen sämtliche Wege einen Kampf verlangen (Prüfstein P2, P3 oder P4). Hängt keine Räumung, sind es **zwei**. Dann bleibt die Kampfdichte gleich, auch wenn der Dungeon gerade erneuert wird.
5. **Startgarantie.** Ist dies das allererste Brett der Kampagne, muss einer der Kampfaushänge den Einstiegstest bestehen (§2.4). Der Planer zieht ihn gleich passend und ersetzt hinterher nichts.
6. **Freie Plätze.** Bis N werden Pläne ohne Zurücklegen gezogen. Das Gewicht eines Plans ist sein Grundgewicht aus der Saattafel × Lagenfaktor (×3 für Pläne der aktiven Lage) × Abkühlung (×0,2, wenn derselbe Plan am selben Ort in den letzten 3 Tagen hing; 0, wenn er in den letzten 7 Tagen erfüllt wurde) × Vielfalt (höchstens zwei Aushänge desselben Kerns; ein reiner Ankunftsplan ist nie ein eigener Kern) × Seltenheit (§2.7).
7. **Instanziieren.** Jeder gezogene Plan bekommt Ort, Auftraggeber, Wesen, Wendungskarte, Stufe (§2.3), Lohn, XP und Text. Die Identitäten werden als Anker reserviert. Die Engine erzeugt Orte als `place.created` mit Atlasnamen und `known:'unknown'`, wie heute `huntGround`/`bookTerms` (`guild.js:1219`, `contract_terms.js:249-266`). Wesen, Personen und Sachen erhalten zunächst nur eine reservierte ID (§4.3).
8. **Spreizung prüfen und buchen.** Liegen alle Nicht-Räumungsaushänge innerhalb von vier Stufen, wird der letzte freie Aushang einmal mit dem nächsten Teilzug neu gezogen. Danach folgen `quest.created` je Aushang und `board.refreshed`.

**Lohn** = auf 5 gerundet (Bandmitte der Stufe × Planfaktor × (0,9 + 0,2·z)). Der Planfaktor folgt dem R-A-Entwurf aus Fachplan E: Einstieg 0,7 · Untersuchung 0,8 · Jagd und Geleit 1,0 · Stätte und Räumung 1,1 · Leittier, Kopfgeld und Rettung 1,2 · Sonderaushang 1,5. Die Bandmitten für F sind 55 / 135 / 275 / 475 Gold, für E 150 / 275 / 450 / 675.
**XP** = `questXp(Stufe, qtype)`, festgelegt bei der Veröffentlichung wie bei v2 heute (`contract_terms.js:231`). Der qtype kommt aus dem Plan (minor/standard/dangerous). `major` steht nur Sonderaushängen offen. Das schließt die heutige Lücke „Jagd `major` ungeprüft“ (R1 Nr. 6).

### 2.3 Levelvarianz ohne Spielerbezug

Die Stufe eines Aushangs ist nie eine freie Zahl. Sie ist die **Gefahr der Station**, die der Plan als Gefahrenquelle nennt:

| Plan-Gefahrenquelle | Woher die Stufe kommt |
|---|---|
| Population (Jagd, Leittier-Rudel) | Ein Wildfenster des Teilgebiets. Gibt es dort schon eine Population dieser Art, gilt ihr Fenster für immer (`habitatWhy`, `guild.js:1290-1340`). Neue Populationen entstehen nur aus der Leitfauna der Saattafel. |
| Einzelgegner (Leittier, Kopfgeld) | Obergrenze des Populationsfensters, das Individuum ist Elite nach Prämisse (Designation Lock erfüllt) |
| Stätte | Autorierte Slotspannen des Plans; Stufe = Untergrenze der Anführerspanne (analog `clearReference`, ENT-169) |
| Räumung | Wie heute `clearReference` (`living.js:1127`) |
| Rettung, Geleit, Untersuchung | Fenster der Bedrohung an der Ziel- oder Wegstation; ohne Bedrohung die Untergrenze des Fensters und qtype `minor` |

**Methode:** Zuerst zieht der Planer gleichverteilt ein Teilgebiet aus den Orten, die der Plan in der Landschaft und ihren Nachbarn zulässt. Dann zieht er ein Fenster aus der Fensterliste dieses Teilgebiets und darin die Stufe gleichverteilt. Das Spielerlevel kommt nirgends vor (ENT-05). Die Varianz ist dadurch **regional geprägt**. Ashbridge erreicht über Thornfell (Wolf Steam, The Quiet Teeth) die Stufen 12–14. Alderwatch kommt über Copper Leaves und Boar Mantle selten über 11. Glassmere liegt meist bei 1–11. So wird eine Ranggrenze zur Landschaftseigenschaft, ohne dass eine Pflichtgruppe 4–7/8–11/12–14 nötig wäre. Die Spreizungsregel aus Schritt 8 verhindert nur das „Fünfmal-Stufe-3-Brett“. Das Beispiel aus der Nutzer-GPT-Diskussion (Tag 1: 7/2/9/13/5; Tag 2: Reset/11/4/12/2) ist mit dieser Methode in Ashbridge natürlich erreichbar.

### 2.4 Startgarantie (bewältigbarer Kampf Stufe 1–4)

Der Planer erzwingt auf dem ersten Brett **einen Kampfaushang**, der diesen Test besteht:

- Stufe L ∈ [1,4], gleichverteilt gezogen. Es gibt keinen festen Stufe-1-Wolf mehr.
- Das Zielwesen hat auf Stufe L skaliert **HP ≤ 45 und ATK ≤ 15**. Die Skalierung ist die aus `monsters.json:476-495`. Es ist kein Elite und hat keinen magischen Fernangriff (Geist und Schamane sind ausgeschlossen).
- Die größte Gruppengröße laut `hunt_groups` ist ≤ 2, die Auftragsmenge ≤ 2.
- Der Ort liegt in einem Teilgebiet der Startlandschaft mit Fenster 1-1 oder 1-3. Beispiele: Plover Reach bei Ashbridge, Lantern Edge bei Glassmere, Plank Meadows und Pippin Banks bei Alderwatch (R6 §5.4).

Nach den Werten aus R8 §1.1 bleiben Ratte (1–4), Raubkatze (1–3), Schlange (1–4), Raubvogel (1–4), Wasserräuber (1–2), Schleim (1–2) und Skelett (1–3) übrig. Wolf, Hirsch, Insekt und Goblin fallen wegen ihrer Gruppengrößen heraus, nicht wegen ihrer Werte. Das ist bewusst so. „Ein niedriges Level allein macht eine große Gruppe nicht zu einem fairen Einstieg“ (Diskussion §2.4). Der Planer zieht den Garantieplatz direkt aus diesen Kandidaten. `introSubstitute` (`guild.js:1797-1846`) entfällt damit. Es gibt keine nachträgliche Ersetzung mehr und keine Fixierung einer Population auf 1-1 „für immer“ als Nebenwirkung (R1 §5, Nr. 2). Findet sich in der Startlandschaft wirklich nichts, nimmt der Planer die Nachbarlandschaft. Das Brett bleibt nie ohne Einstieg, weil alle drei Startstädte G1-Gebiete haben.

### 2.5 Räumungsangebote und Dungeonzyklen

`räumbar(d, f)` ist eine reine Leseprüfung über den gefalteten Zustand:

1. Der Ebenenrang entspricht dem Brettrang, und das Tor ist für ihn zugänglich (Mitgliedschaft, Siegel der Vorebene).
2. Der Dungeon ist noch nicht etabliert, also statisch und frisch, **oder** die laufende Instanz der Ebene ist nicht geräumt (`!run.floors[f].cleared`), gleich von wem.
3. Er hat keinen aktiven Räumungsvertrag mit demselben Schlüssel `clear:<d>:<f>` (`activeClearConflict`, `guild.js:166`). Damit ist auch der Fall „Credit erworben, noch nicht abgegeben“ abgedeckt, denn dieser Vertrag ist noch aktiv.

| Fall | Verhalten D1 | Heute (A0) |
|---|---|---|
| Ebene frisch, kein Vertrag | Räumung hängt | hängt |
| Ebene in diesem Zyklus von ihm geräumt | **hängt nicht**; Karte im Archiv „erneuert sich in ~N Std.“ | hängt mit englischer Notiz (`guild.js:541-546`) |
| Ebene von Fremden (z. B. Grey Pennants) geräumt, **bevor** er annimmt | ungenommenes Angebot wird **im selben Eintrag zurückgezogen** (`withdrawn`, Grund `cleared_this_cycle`, Name der Gesellschaft) | bleibt bis Tagesende (ENT-344) |
| Ebene erneuert sich am selben Tag (`dungeon.reset`) | **Nachaushang**: beim nächsten Brettbedarf desselben Tags (Lesen, Ankunft) wird ein Räumungsaushang angehängt (`board.refreshed`), wenn keiner hängt | erst am nächsten Tag, wenn überhaupt |
| Er hat die Räumung angenommen, Fremde räumen vorher | **unverändert ENT-344**: Vertrag bleibt aktiv, Credit nur aus eigener Räumung nach Annahme. Neu ist nur die Anzeige: „Von Grey Pennants geräumt · erneuert sich in ~40 Std. · Aufgeben kostet nichts“ | Vertrag bleibt, englische Notiz |
| Er hält Credit und gibt erst nach dem Reset ab | Credit bleibt (`creditContracts`, `living.js:296`). Ein neuer Aushang für die erneuerte Ebene kommt erst nach der Abgabe (Regel 3) | wie D1, aber das Angebot hängt doppelt |
| Zwei Räumungsziele in Reichweite | eins nach Saat; das andere am nächsten Tag | eins aus der LLM-Antwort |

Der Rückzug ist ein Engine-Ereignis. Er wird an dem Hook gebucht, der `dungeon.cleared` erzeugt (`living.js` `clearEvents`), und landet damit im selben Datensatz wie die Räumung. Gesellschaften laufen beim Zyklusabgleich der Befehlsphase (`turn.js` storySequence). Der Rückzug steht deshalb im Spielerdatensatz und ist swipefest. Ein Modellaufruf ist nicht nötig, und auch kein neues Brett.

Eine **Option zur Entscheidung** betrifft den Fall U24 („300 XP und Beute verloren“). Bei Dungeons, deren Tor die Gilde führt, steht im Eintrittsbuch von Mossback (`requires:'guild'`), dass Gesellschaften eine Ebene mit angenommenem Gildenvertrag erst nach 12 Spielstunden betreten. Das wäre eine Reservierung, die ENT-344 ausdrücklich nicht wollte. Ich empfehle sie nur für gildengeführte Tore, als Weltregel mit Begründung im Spiel, und nur nach Nutzerentscheidung.

### 2.6 Erneuerung, Ablauf, Rotation

- **Tagesbrett.** Je (Halle, Rang, Spieltag) gibt es ein Brett. Am neuen Tag entsteht beim ersten Bedarf ein neues. Nicht angenommene Aushänge des Vortags verfallen (`postBoard`, unverändert). Innerhalb des Tages ändert sich das Brett nur durch Rückzug (Räumung geräumt, Sache endgültig fort) und Nachaushang. Es wird nichts nachgewürfelt.
- **Haltbare Aushänge.** Sonderaushänge, Rettungen mit Frist und Lagenaushänge der Phase 3 tragen `bis_tag` (heute + 2). Sie hängen über den Tageswechsel hinweg auf dem Brett. `listedToday` wird damit zu „hängt noch“. Die Annahmeprüfung (`commands.js:2768ff`) liest `bis_tag` statt „heute gelistet“.
- **Wiederholungsschutz.** Die Abkühlung (Schritt 6) ist eine **Engine-Regel**, kein Prompthinweis. Damit verschwindet die Klasse C10 („Goblins Mill Ford“ kam trotz P31 wieder, R4). Sie liest die gefalteten `quest.status`-Ereignisse, braucht also keinen neuen Speicher.
- **Mehrere Rangbretter.** Das Lesen eines höheren Rangbretts kostet nichts mehr. Annehmen bleibt rangbeschränkt.
- **Annehmen und Abgeben** bleiben unverändert: annehmen an der eigenen Filialhalle, abgeben in jeder Halle. Rettungen und Geleite haben als Ziel „jede Gildenhalle oder den Auftraggeber“. So kann „falsche Halle“ bei Personen nicht scheitern (§3.9).

### 2.7 Seltenheit

Es gibt drei Stufen. Keine davon hat einen Mitleidsmechanismus (ENT-161).

| Stufe | Regel | Erwartung |
|---|---|---|
| gewöhnlich | Grundgewicht aus der Saattafel | 4–5 je Brett |
| **selten** (Goldrand) | Plangewicht × 0,25, höchstens einer je Brett | etwa jedes dritte bis vierte Brett |
| **Sonderaushang** (Siegel) | Handgeschriebenes Einzelabenteuer mit **Vorbedingungen aus dem Weltbestand**: Lagenphase, erfüllte Aufträge, bekannte Orte, Spieltag ≥ X. Einmal je Kampagne, haltbar 3 Tage. Wenn die Vorbedingungen gelten, hängt es mit konstant 20 % je Brett der Landschaft | etwa nach 5 Brettern ab Freischaltung |

Nach R5 sollen Seltenheiten am Weltbestand hängen, nicht an einem Würfel je Brett. Der Sonderaushang tut das über seine Vorbedingungen. Die konstante Restwahrscheinlichkeit sorgt nur dafür, dass er nicht am selben Morgen auftaucht, an dem die Bedingung erfüllt wird. Farmen ist nicht möglich: Ein Brett lässt sich nicht neu würfeln (es ist pro Tag fest), und Warten kostet Spielzeit.

### 2.8 Regionale Prägung und Lagen

**Regionale Prägung** entsteht auf vier Ebenen:

1. **Fauna und Fenster** je Teilgebiet. Duskreach hat Keiler, Luchse und Felsottern bis Stufe 14, Valedorn Laubwölfe und Schleime, Caelreth Kristallkäfer und Felsottern.
2. **Auftraggeber** aus dem Adressbuch:
   - Ashbridge: Crown Toll, Nine Names, Hide Yards, False Tracks.
   - Alderwatch: Grey Lodge, Orchard Gate, The Seven Wheels, Crown Road Office.
   - Glassmere: Blue Academy, East Light, Even Edge, Split Gate.
   - Blackgate: Lost Company, Contract Court, The Measure, Last Share.
3. **Brauchtexte**, die als Satzbausteine Ton und Rahmen liefern. Duskreach hat Witwenanteile, Lederbuch und Gastrecht der Moore. Valedorn hat Kapellenzehnt, Nachtbuch und die zwei Fluten. Caelreth hat Akademielizenz, lizenzierte Zeugen und Spiegelbrauch. Mechanisch ändert sich dadurch nichts: Der Lohn ist der Lohn.
4. **Pläne, die es nur hier gibt.** Die Pläne „Spiegelgeleit“ (Caelreth), „Falscher Zehnt“ (Valedorn) und „Witwenleder“ (Duskreach) stammen direkt aus den Spielräumen der Phase-2-Blätter.

**Lagen** machen Kampagnen verschieden. Jede Landschaft mit Halle hat 3–5 autorierte Lagen. Das sind kleine Entwicklungsstränge mit 2–3 Phasen. Beim ersten Brettbedarf in der Landschaft zieht die Saat eine Lage (Ereignis `lage.started`). Pläne dieser Lage erhalten das Gewicht ×3. Erfüllt der Spieler einen Lagenaushang, schreibt `completeContract` im selben Eintrag `lage.advanced {lage, phase, quest, tier}`. Der Weg (`tier`), über den abgerechnet wurde, entscheidet die nächste Phase. Nach der letzten Phase wird eine neue Lage gezogen. Der Narrator erhält die aktive Lage als eine Gerüchtzeile im vorhandenen Anlassplatz (Klasse K, ENT-324: höchstens zwei Zeilen je Zug). Das setzt ENT-82 (kausale Folgeaufträge aus belegtem Gildenwissen, höchstens einer je Brett) deterministisch um: Quelle ist immer ein gebuchter Vertragsabschluss, nie ein Gerücht aus dem Nichts.

Beispiel Ashbridge March, Lage „Steinbruchunruhe“:

- **Phase 1:** „Zöllner im leeren Turm“, Goblinspuren am Old Quarry.
- **Phase 2:** Der Weg, über den Phase 1 erfüllt wurde, entscheidet.
  - Anführerin lebend vor das Brückenzollamt: Sie nennt Quarrymen's Hut. Es folgt „Der Plan in der Steinbrecherhütte“, eine Untersuchung mit Entdeckung. Der vermessene Felssporn führt zu Scarp Hold.
  - Turm geräumt: Die versprengte Bande sucht Schutz bei den Goblins. Es folgt „Goblins am Steinbruchpfad“ (Jagd, Stufe 6–9).
- **Phase 3:** Scarp Hold ist entdeckt und bekannt. Solange Scarp Hold nicht als Dungeon gebaut ist (ENT-213), endet die Lage dort mit einem Sonderaushang „Wer verlässt das Fort?“ (Begegnung und Geleit eines Fluchtwilligen).

Andere Lagen derselben Landschaft sind „Kranke Fische unterhalb der Brücke“ (Gerber gegen Fischer), „Greifenjunges in Plover Farm“ und „Witwenbetrug im Jagdbuch“.

### 2.9 Modellaufrufe und Latenz

- **Brett: 0 Aufrufe.** Der Planer rechnet in Millisekunden. Gemessen ist das noch nicht; die Schätzung beruht auf Tabellenlookups und weniger als 100 Zügen. Das Brett bei Ankunft (ENT-406) steht damit **immer** vor der Ankunftserzählung bereit. Den Zustand „unbestätigt“ gibt es nicht mehr, und auch keinen Fehlversuch je Tag (`state.guild.tried`).
- **Lesen:** Wählt der Spieler ausdrücklich in der Bühne „Gildenbrett lesen“, kann die Engine das Lesen als lokale Gildenroutine buchen (`board.shown`, ENT-471, `guild_routine.js`), ganz ohne Narrator. Liest er im Erzählfluss, schreibt der Narrator die Leseszene im ohnehin fälligen N-Aufruf. Er erhält dafür eine kompakte Übersicht von etwa 250 Token „nur als Referenz“, wie heute (`commands.js:2955-2962`).
- **Stationen:** Enthüllungen sind Engine-Ereignisse im normalen Zug. Der Narratorblock wächst je aktivem Stationsvertrag um etwa 60–100 Token (Ankerliste, offene Station).
- **Ersparnis:** Pro Brett entfällt ein Aufruf mit 3,5–4,7k Eingabe- und etwa 1k Ausgabetoken. Das sind typisch 55 s, im Ausreißer 167–197 s (R1 §2). Außerdem fällt der 11,8k Zeichen lange Generatorprompt als Pflegeobjekt weg.
- **Optionale Würze ohne Laufzeitkosten:** LLMs dürfen **zur Autorenzeit** Textvarianten für die Vorlagen vorschlagen (nach Freigabe, kuratiert und im Content eingecheckt). Zur Laufzeit gibt es keine Generierung.

### 2.10 Wie weit Vielfalt ohne Generierung trägt

Für Ashbridge mit 4 Landschaften und etwa 14 nutzbaren Plänen gibt es diese Dimensionen:

| Dimension | Werte | Wirkung auf das Gefühl |
|---|---|---|
| Plan (Ablauf, Wege) | 14 | hoch |
| Wendungskarte je Plan | 3–4 | hoch |
| Ort (Atlasname) | 6–12 je Plan | mittel |
| Auftraggeber (Adresse) | 4–8 | mittel |
| Wesen und Stufe | 2–4 Arten × 1–2 Fenster | mittel |
| Textvariante | 3 je Plan und Sprache | niedrig |
| Lage (verschiebt Gewichte, schaltet frei) | 4 | hoch über Wochen |

Formal gibt es mehr als 10⁴ verschiedene Aushänge. Spürbar verschieden sind eher **Plan × Wendung × Ortsklasse ≈ 150–200 Situationen je Stadtgegend**. Ein Spieler, der täglich liest, sieht rund 35 Aushänge pro Spielwoche. Bei der Abkühlung erkennt er einen Plan nach etwa ein bis zwei Spielwochen in derselben Stadt wieder, mit anderem Ort, anderer Wendung oder anderer Lage. Eine identische Situation kehrt praktisch nie wieder. Das reicht für eine Kampagne, die reist. Es reicht **nicht** für hundert Spieltage in einer Stadt (§7).

### 2.11 Beispielbretter

**A · Ashbridge, Novice, Tag 1, Kampagne „Steinbruch“** (Lage: Steinbruchunruhe, Phase 1; N=5; Mossback Ebene 1 frisch)

| # | Aushang | Plan | Ort | Stufe | Lohn | XP |
|---|---|---|---|---|---|---|
| 1 | Ährenschleime in der Stoppelflur | Einstiegsjagd (Garantie) | Plover Farm · Plover Reach | 2 · leicht | 40 | 225 |
| 2 | Mossback Warrens, Ebene 1 | Räumung | Mossback Rise | 5 · Ebene | 150 | 750 |
| 3 | Zöllner im leeren Turm | Besetzte Stätte (Lage) | Marl Watch · Miller's Run | 5 | 150 | 750 |
| 4 | Witwenleder an der Crooked Bell | Fundsache mit Eigentümer | Crooked Bell · Copper Sedge | 3 · leicht | 45 | 340 |
| 5 | Luchse am Hirtensteig (2) | Jagd | Wolf Steam · Thornfell | 10 | 275 | 1500 |

**B · Ashbridge, Novice, Tag 1, Kampagne „Fluss“** (dieselben Regeln, andere Saat; Lage: Kranke Fische, Phase 1)

| # | Aushang | Plan | Ort | Stufe | Lohn | XP |
|---|---|---|---|---|---|---|
| 1 | Flusshechte im Wicker Pool (2, einzeln) | Einstiegsjagd (Garantie) | Wicker Pool · Miller's Run | 1 · leicht | 35 | 115 |
| 2 | Mossback Warrens, Ebene 1 | Räumung | Mossback Rise | 5 · Ebene | 145 | 750 |
| 3 | Was die Walkmühle verschweigt | Untersuchung (Lage) | Whitewheel · Miller's Run | 4 · leicht | 110 | 450 |
| 4 | Die Rotte von Burnt Orchards (3) | Jagd | Burnt Orchards · Mossback Rise | 6 | 140 | 900 |
| 5 | Die alte Otter von Sheep Ford | Leittier (selten) | Sheep Ford · Scarp Steps | 9 | 330 | 1350 |

**C · Alderwatch, Novice, Tag 9** (Old Crown Ebene 1 gestern vom Spieler geräumt, Erneuerung in etwa 2 Tagen, daher **keine Räumung, zwei Kampfaushänge**; Lage: Zehntstreit, Phase 1)

| # | Aushang | Plan | Ort | Stufe | Lohn | XP |
|---|---|---|---|---|---|---|
| 1 | Die Fähe von Wolf Pear | Leittier | Wolf Pear · Bell Vale | 7 | 160 | 1050 |
| 2 | Keiler im Boar Mantle (3) | Jagd | Boar Mantle · Alder Vale | 9 | 275 | 1350 |
| 3 | Der doppelte Zehnt | Betrüger (Lage) | The Low Press / Grey Cross | 3 | 55 | 450 |
| 4 | Was die Stilt Mill anlockt | Jagd mit Quelle | Stilt Mill · Pippin Banks | 4 | 120 | 600 |
| 5 | Knappen am Vigil Field vermisst | Rettung (selten, haltbar) | Vigil Field → Copper Leaves | 8 · gefährlich | 330 | 1800 |

**D · Blackgate, Proven (E), Tag 34** (kein räumbares E-Ziel in Reichweite, daher zwei Kampfaushänge; Sonderaushang freigeschaltet)

| # | Aushang | Plan | Ort | Stufe | Lohn | XP |
|---|---|---|---|---|---|---|
| 1 | Broken Stern: der verschollene Trupp | Rettung mit Hindernis | Long Fen | 19 · gefährlich | 330 | 4275 |
| 2 | Rudel in den Long Musters (4) | Jagd | The Long Musters · Gate Vale | 16 | 150 | 2400 |
| 3 | Eine Zeugin für das Contract Court | Geleit | Spearbeck → Blackgate (Jägersteg) | 17 | 160 | 2550 |
| 4 | Felsvipern an den Black Tors | Kopfgeld | Black Tors · Blackstep | 20 | 330 | 3000 |
| 5 | Horn Keep erwacht | **Sonderaushang** | Horn Keep · Horn Cape | 22 · gefährlich | 680 | 4950 |

A und B zeigen dieselbe Stadt am selben Tag in zwei Kampagnen. C zeigt die Zyklusregel. D zeigt einen höheren Rang ohne Dungeon und einen Sonderaushang aus der Expedition „Horn Keep erwacht“ (Duskreach-Blatt): Schattenhunde, bei Ebbe zum schlafenden Herrn der Meute, Fenster-Station.

---

## 3. Abenteuerkatalog

### 3.0 Lesehilfe: Prüfsteine und Pläne

Jede Station eines Abenteuers wird durch genau einen **Prüfstein** entschieden. Die Details stehen in §4.

| Kürzel | Prüfstein | Engine-Tatsache | Stand |
|---|---|---|---|
| P1 | **ANKUNFT** | Er kommt durch eine Engine-Bewegung am Ankerort oder darunter an. Der Vertrag ist aktiv, und es gab vorher keinen Halt. | vorhanden (REACH) |
| P2 | **ZÄHLUNG** | n Individuen der gebundenen Population enden im Gebiet in einem Engine-Kampf nach der Annahme. | vorhanden |
| P3 | **RÄUMUNG** | Alle Slots einer Instanz sind aufgelöst (tot, geflohen oder ergeben), der Credit liegt bei ihm. | vorhanden für Dungeonebenen, neu für die Einmalstätte |
| P4 | **BEZWINGEN** | Ein benanntes Ankerwesen endet in einem Engine-Kampf auf eine erlaubte Art (tot · geflohen · ergeben). | neu |
| P5 | **BESITZ** | Eine Ankersache ist in seiner Hand. Varianten: bei Ankunft an Ort X in der Hand, oder per Engine-Übergabe an eine Ankerperson oder die Gilde. | Leser vorhanden (RECOVER), Bindung und Übergabe neu |
| P6 | **GELEIT** | Ein Schützling ist in seiner Begleitung, als er am Ziel ankommt. | neu |
| P7 | **BEGEGNUNG** | Er ist mit einer Ankerperson in derselben Szene, der Vertrag ist aktiv. | neu |
| P8 | **ENTDECKUNG** | Seine Engine-Suche im Suchgebiet legt einen verborgenen Ankerort frei. | neu (Produzent für das vorhandene `anchor.found`) |

Zur Struktur gehören außerdem die **Station** (sie öffnet Folgestationen und enthüllt Anker), die **Wege** (volle Alternativen, `tiers.full`), die **Teilstufe** T1, **Fenster und Frist** sowie die **Folge** (Lagenschritt nach dem abgerechneten Weg).

**Wie Bausteine zu Plänen werden** (Auswahl; → heißt „öffnet“, ∨ heißt „alternativer Weg“):

| Plan | Stationen | Kampf | Wege |
|---|---|---|---|
| Einstiegsjagd | ZÄHLUNG | nötig | 1 |
| Jagd mit Quelle | ZÄHLUNG(n) ∨ ZÄHLUNG(1) + ENTDECKUNG | nötig | 2 |
| Leittier | (ENTDECKUNG ∨ BEGEGNUNG) → ANKUNFT → BEZWINGEN{tot, Flucht} ∨ ZÄHLUNG(n) | nötig | 2 |
| Besetzte Stätte | ANKUNFT → RÄUMUNG(Stätte) ∨ BEZWINGEN{ergeben} + GELEIT; Teilstufe BESITZ | nötig | 2 + T |
| Fundsache mit Eigentümer | ANKUNFT → BESITZ → BEGEGNUNG → Übergabe an A ∨ an B; Teilstufe: Gilde | optional | 2 + T |
| Umsiedeln oder Ausdünnen | ANKUNFT → ZÄHLUNG ∨ BESITZ bei ANKUNFT | A nötig, B wahrscheinlich | 2 |
| Betrüger | BEGEGNUNG → ANKUNFT im Fenster → BEZWINGEN{ergeben} + GELEIT ∨ Übergabe Beweisstück ∨ GELEIT der Zeugin | optional | 3 |
| Geleit | BEGEGNUNG → GELEIT; Teilstufe BESITZ bei ANKUNFT | Gefahr unterwegs | 1 + T |
| Rettung | (ENTDECKUNG ∨ BEGEGNUNG) → ANKUNFT → GELEIT; Teilstufe BESITZ | Gefahr | 1 + T |
| Rettung mit Hindernis | … → GELEIT, Rückweg BEZWINGEN ∨ Übergabe (Münze) | optional | 2 + T |
| Kopfgeld | ENTDECKUNG → BEZWINGEN{tot} | nötig | 1 |
| Räumung | RÄUMUNG(Ebene) | nötig | (alles selbst ∨ Wächter selbst) |
| Botschaft | BESITZ (vom Auftraggeber) → Übergabe an Ankerperson | nein | 1 |
| Ereignis (selten) | ANKUNFT im Fenster → BEGEGNUNG → GELEIT | nein | 1 |

**Regel gegen die Besichtigung:** Ein Plan darf nie nur aus ANKUNFT bestehen. Jeder Plan braucht mindestens eine Station mit Handlung (P2–P8) oder eine echte Wahl zwischen Wegen.

---

### 3.1 Ährenschleime in der Stoppelflur · Einstieg

*Duskreach · Ashbridge March · Plover Reach · Plover Farm · Halle Ashbridge · Plan „Jagd mit Quelle“ (Startgarantie) · Stufe 2, leicht · kurz*

> **Plover Farm sucht eine Klinge für die Stoppeln.** Hinter der offenen Scheune kriechen Ährenschleime aus dem Nachkorn. Zwei sind gesichtet, jeder für sich. Sie lösen das Eisen von den Sicheln und fressen, was die Lerchen übrig lassen. Die Pächterin zahlt für zwei erledigte Schleime. Wer herausfindet, was sie aus dem Boden lockt, bekommt denselben Lohn schon für einen. *40 Gold · Gildenhalle Ashbridge, für Plover Farm.*

- **Ausgangslage:** Ein Fuhrknecht der Bone Pots hat verdorbenen Knochenleim in zwei Fässern am Feldrain vergraben, statt ihn zurückzubringen. Der süße Leim zieht Schleime an. Andere Wendungskarten desselben Plans sind „Schleim in der Zisterne“ und „Kinder füttern sie“.
- **Ziel:** Die Stoppeln sollen schleimfrei werden.
- **Verlauf:**
  1. Weg zur Plover Farm. Die Pächterin ist eine gewöhnliche NPC und kein Anker.
  2. Suche im Feld: Die Engine findet einen Schleim. Schleime kommen immer einzeln. Es folgt ein Kampf.
  3. Eine zweite Suche bringt den zweiten Schleim oder die Fässer. Das hängt vom Suchziel ab („woher kommen sie?“).
- **Lösungswege:**
  - A: zwei Ährenschleime erlegen.
  - B: einen erlegen und die vergrabenen Fässer finden.

  Was mit den Fässern geschieht, ist Erzählung. Ist die Lage „Kranke Fische“ aktiv, schreibt der Fund sie fort.
- **Belohnung:** 40 Gold, 225 XP (Stufe 2 minor) und Schleimgel als Engine-Beute. Der Auftrag zählt voll zur Beförderung.
- **Länge und Schwierigkeit:** 6–12 Züge. Ein Schleim auf Stufe 2 hat 43 HP und 10 ATK und ist langsam (Init 4). Für einen Charakter auf Stufe 1 mit etwa 80 HP ist das fordernd, aber nicht tödlich.
- **Mechanische Erfüllung:**

  | Station | Prüfstein | Engine-Tatsache |
  |---|---|---|
  | Schleime | P2 | Population `slime` „Ährenschleim“ in Plover Reach, Fenster 1-3, adult. Individuen kommen aus `quarry.js:124 findIndividual`. Gezählt wird ein Kampfende in einer Engine-Begegnung nach der Annahme (`huntWhyNot` `guild.js:368`, `sinceTaken` `living.js:323`). |
  | Fässer | P8 | Verborgener Ankerort `anchor.q.<id>.quelle` unter Plover Reach. Eine erfolgreiche Engine-Suche im Suchgebiet erzeugt `anchor.found {stage:'located', how:'search'}` (`anchors.js:316-331`). |

  Wege: `full: [[o1 (2)], [o1' (1), o2]]`. Beide Wege lesen dieselbe Zählung.
- **Fehlerfall: Der Narrator vervielfacht die Gegner.** Er schreibt: „Ein wogender Teppich, fünf, sechs Klumpen.“ Der Extractor meldet fünf `creature.new`. Ohne Schutz würde der Einstieg zur Todesfalle. **Absicherung:** Die Gruppengröße gehört der Engine (`huntGroupSize`, `quarry.js:108`; ENT-458). Für eine Art mit gebundener Population im Vertragsgebiet lässt die Identitätsklammer (§4.3) nur die Engine-Individuen zu. Weitere gleichartige Neulinge werden mit der Korrektur „ein Schleim, einzeln“ abgewiesen.
- **Fehlerfall: Suche im falschen Gebiet.** Der Spieler sucht in Miller's Run und findet keine Fässer. Die Karte nennt das Suchgebiet vorher: „Plover Reach, um Plover Farm“.

### 3.2 Die Fähe von Wolf Pear

*Valedorn · Alder Vale · Bell Vale · Wolf Pear („Laubwölfe in den Birnbäumen“) · Halle Alderwatch · Plan „Leittier“ · Stufe 7 · mittel*

> **Orchard Gate, Krongärten von Alderwatch.** Seit der Ernte springen Laubwölfe in den Birnbäumen bei Wolf Pear von den Ästen in die Pflückerkolonnen. Angeführt werden sie von einer grauen Fähe mit gespaltenem Ohr. Die Pflücker nennen sie die Zehntfrau, weil sie sich nimmt, was ihr nicht zusteht. Die Krongärten zahlen für drei Laubwölfe oder für die Fähe selbst, tot oder aus dem Tal getrieben. Wo sie schläft, weiß angeblich die alte Lesefrau an der Low Press. *160 Gold.*

- **Ausgangslage:**
  - Das Rudel ist eine Population `wolf` „Laubwolf“ in Bell Vale, Fenster 4-7, Gruppen 1–4.
  - Die Fähe ist ein **Ankerwesen** auf Stufe 7 und Elite. Die Vertragsprämisse erfüllt den Designation Lock.
  - Die Lesefrau ist eine **Ankerperson**. Sie wird bei der Annahme an The Low Press materialisiert.
- **Verlauf:**
  1. Fährte: entweder eine Engine-Suche in Bell Vale (P8) oder ein Gespräch mit der Lesefrau (P7). Beides enthüllt den Ort „Fähenlager unter der Kelterhalde“, einen organischen Ort unter Bell Vale.
  2. Ankunft am Lager (P1): Die Fähe wird enthüllt, dazu eine Engine-Gruppe aus 0–2 Rudelwölfen.
  3. Kampf: Die Fähe stirbt oder flieht.
- **Lösungswege:**
  - A: drei Laubwölfe irgendwo in Alder Vale (ENT-420: allgemeine Säuberung im ganzen Umland). Die Fähe zählt dabei als Wolf mit.
  - B: die Fähe bezwingen, entweder tot oder in die Flucht geschlagen.
- **Folge** (Lage „Rudel ohne Leitwölfin“):
  - Ist sie tot, versprengt das Rudel. Es folgt eine Jagd auf Stufe 4–6.
  - Ist sie vertrieben, erscheint frühestens neun Tage später „Die Zehntfrau ist zurück“. Es ist dasselbe Individuum auf Stufe 7, ohne Wachstum (ENT-22/65).
- **Belohnung:** 160 Gold und 1050 XP (Stufe 7 standard). Für den Elite-Kill gibt es Sonderbeute (Elitestufe aus Bossloot V1, 25 %).
- **Länge und Schwierigkeit:** 15–30 Züge, Gruppen bis 4. Die Karte sagt es ehrlich: „Gruppen bis 4 · Elite“.
- **Mechanische Erfüllung:**

  | Station | Prüfstein | Engine-Tatsache |
  |---|---|---|
  | Fährte | P8 ∨ P7 | `anchor.found located` aus der Suche, oder ein Latch auf das Zusammentreffen mit der Ankerperson Lesefrau |
  | Lager | P1 | `scene.moved` in den Ankerort (`latchEvents`, `objectives.js:139`). Im selben Eintrag folgt die Enthüllung `entity.created` der Fähe (`source.kind:'engine'`, `anchor`). |
  | Fähe | P4 {tot, Flucht} | Tod mit `source.kind==='engine' && source.encounter`, oder Flucht aus der Begegnung. Latch mit perf `one:<entity>`. |
  | drei Wölfe | P2 | Zählung wie heute. `huntAllocation` (`guild.js:428`) teilt jedes Kampfende genau einem Vertrag zu. |
- **Fehlerfall: Die Fähe taucht zu früh auf.** Eine PULSE-Begegnung in Pippin Banks bringt Wölfe. Der Narrator schreibt „eine graue Wölfin mit eingerissenem Ohr“, bevor das Lager entdeckt ist. Ohne Schutz entstünde eine zweite Fähe, oder der Spieler hielte sich für fertig. **Absicherung:** Die Identitätsklammer greift. Die Fähe ist noch nicht enthüllt, also wird ein Neuling mit ihrer Bezeichnung als gewöhnlicher Wolf geführt; er zählt für Weg A. Die Korrekturzeile lautet: „Das ist nicht die Zehntfrau. Ihre Spur führt nach Wolf Pear.“ Die Karte zeigt „Fähe: noch nicht gefunden“.
- **Fehlerfall: Die Fähe flieht mitten im Kampf.** Weg B ist dann als „vertrieben“ erfüllt. Wer sie töten wollte, sieht das sofort auf der Karte. Er kann abgeben oder auf den Folgeaushang warten.

### 3.3 Zöllner im leeren Turm

*Duskreach · Ashbridge March · Miller's Run · Marl Watch („Leerer Turm am Eisenweg“) · Halle Ashbridge · Plan „Besetzte Stätte“ (Tatauftrag gegen Menschen, setzt die Öffnung nach ENT-212 voraus) · Stufe 5 · mittel*

> **Crown Toll, Brückenzollamt Ashbridge.** Am Marl Watch, dem leeren Turm am Eisenweg, kassieren Fremde seit sechs Tagen einen „Turmzoll“ von den Fuhrleuten aus Redhurdle. Die Krone hat keinen solchen Zoll verordnet. Die Gilde zahlt für einen freien Eisenweg. Wer die Zöllnerin lebend in eine Gildenhalle bringt, bekommt den vollen Lohn, auch wenn ihre Leute davonlaufen. Bezahlt wird nicht für Gerede: Der Turm muss frei sein oder die Zöllnerin in Gewahrsam. *150 Gold.*

- **Ausgangslage:**
  - Mabry Tollhand (bandit L6, Anführerin im Eliteslot) und 2–3 entlassene Wagenknechte (bandit L3–5) halten den Turm.
  - Die Wendungskarten sind „ein Wirt in Redhurdle kassiert mit“, „einer will aussteigen“ und „Falkenhorst auf der obersten Stufe“.
- **Verlauf:**
  1. Ankunft am Marl Watch (P1). Die Engine legt die **Einmalstätte** „Marl Watch“ an: eine Ebene ohne Erneuerung, mit den Slots Wache (2–3) und Anführerin. Die Slots erscheinen beim Kontakt wie in einem Dungeonabschnitt. Die **Zollkasse** wird als Ankersache im Turm enthüllt.
  2. Konfrontation durch Kampf oder Drohung. Menschen können sich ergeben (`surrender.js:9`).
  3. Der Turm ist frei, oder Mabry ergibt sich und wird als Gefangene abgeführt (Schützling).
- **Lösungswege:**
  - A: Die Stätte räumen. Jeder Slot muss tot, geflohen oder ergeben sein, der Credit liegt bei ihm.
  - B: Mabry ergibt sich (P4, erlaubt ist nur „ergeben“) und kommt als Schützling in einer Gildenhalle an (P6). Ihre Leute dürfen fliehen.
  - Teilstufe: Die Zollkasse an der Gilde abgeben. Das bringt 75 Gold und 375 XP; die Fuhrleute bekommen ihr Geld zurück.
- **Gewaltfrei?** Ohne Tote ja, denn eine Kapitulation zählt als aufgelöst (`living.js:310 resolved`). Ohne Kampfbereitschaft nein, denn eine Kapitulation entsteht in einer Engine-Begegnung. Die Karte sagt es so: „Ergeben zählt. Tote sind nicht nötig.“
- **Belohnung:** 150 Gold und 750 XP. Je nach Weg schreitet die Lage „Steinbruchunruhe“ verschieden fort (§2.8).
- **Mechanische Erfüllung:**

  | Station | Prüfstein | Engine-Tatsache |
  |---|---|---|
  | Turm erreichen | P1 | Latch, danach wird die Einmalstätte etabliert (`establishEvents` `living.js:187` mit `reset:null`). `object.created` legt die Zollkasse an (gebunden mit `how:'engine'`). |
  | Turm frei | P3 | `dungeon.cleared` der Stätteninstanz mit `credit:'pc'` (seine Seite löst ≥ Hälfte der Slots oder den Anführerslot, `clearEvents`), danach `creditContracts` (`living.js:296`) |
  | Mabry abgeführt | P4 + P6 | Status `surrendered` aus der Engine-Begegnung. Der Schützling (`party.member role:'ward'`) steht in `companyAt` beim `scene.moved` in eine Gildenhalle (`world.js:427-430`). |
  | Kasse | P5 | Die Ankersache ist bei der Abgabe in seiner Hand (`objectives.js:53-66`). |
- **Fehlerfall: Die Erzählung lässt die Anführerin entkommen.** Der Narrator schreibt, Mabry „entkommt durch eine Hintertür“, ohne dass die Engine eine Flucht gebucht hat. Der Extractor meldet `scene.left` oder „fled“. Ohne Schutz wäre Weg B unmöglich, und Weg A bliebe nie erfüllbar, weil ein Slot ungelöst und die Person „weg“ wäre. **Absicherung durch den Ankerschutz** (§4.3): Status und Anwesenheit eines Ankerwesens ändern nur Engine-Ereignisse, also Kampfende, Engine-Flucht oder ein Schützlingsbefehl. Die Behauptung wird abgewiesen. Die nächste Antwort hört: „Mabry Tollhand steht noch im Turm.“
- **Fehlerfall: Swipe nach der Kapitulation.** Die Kapitulation ist ein Engine-Ergebnis der Befehlsphase und steht im Spielerdatensatz. Ein Swipe erzählt neu, die Kapitulation bleibt.

### 3.4 Witwenleder an der Crooked Bell

*Duskreach · Copper Sedge · Blind Bells · Ruine Crooked Bell (über den Eisenweg) · Halle Ashbridge, Auftraggeber Nine Names · Plan „Fundsache mit Eigentümer“ · Stufe 3, leicht · mittel (Reise)*

> **Nine Names, der Hain der neun Namen, Ashbridge.** In der Ruine Crooked Bell hinter Redhurdle hängt seit dem Hochwasser ein Stück Kerbleder am Glockenbalken: ein Witwenleder mit den Namen derer, die damals die Häute retteten. Niemand hat es zurückgefordert, und am Brückenzoll will keiner sagen, warum. Bringt es der Familie, der es gehört, oder legt es dem Brückenzoll vor. Wer es nur bei der Gilde abgibt, erhält die Hälfte. *45 Gold.*

- **Ausgangslage:**
  - Das Leder gehört Hedda Marl, einer Gerberwitwe an den Hide Yards.
  - Einer der eingekerbten Namen ist Osric Vane. Im Jagdbuch steht er als im Winter gefallen, aber im Frühjahr hat er Häute gerettet.
  - Wendung: Ein Witwenanteil wird für einen Lebenden gezahlt. Der Bezug ist der Spielraum F–E des Duskreach-Blatts.
- **Verlauf:**
  1. Über den Eisenweg durch Blind Bells. Das Gebiet ist Ried; über PULSE sind Sumpfnattern auf Stufe 1–3 möglich.
  2. Ankunft an der Crooked Bell (P1): Das Witwenleder wird als Ankersache am Balken enthüllt.
  3. Wem gehört es? Ein Gespräch mit dem Zollschreiber am Crown Toll oder mit dem Lederzähler der Hide Yards (beides P7, beides Ankerpersonen) enthüllt Hedda Marl.
  4. Übergabe.
- **Lösungswege:**
  - A: Übergabe an Hedda Marl.
  - B: Übergabe an den Zollschreiber. Der Fall wird damit amtlich.
  - Teilstufe: Abgabe bei der Gilde.
  - Folge: Weg A lässt die Lage „Witwenbetrug“ leise weiterlaufen. Weg B schaltet die Untersuchung „Ein Toter im Jagdbuch“ (Lodge End, Widow Fir, Stufe 6) frei.
- **Gewaltfrei:** vollständig. Ein Kampf entsteht höchstens durch eine PULSE-Gefahr unterwegs.
- **Belohnung:** 45 Gold und 340 XP. Die Teilstufe bringt 22 Gold und 170 XP.
- **Mechanische Erfüllung:**

  | Station | Prüfstein | Engine-Tatsache |
  |---|---|---|
  | Ruine | P1 | Latch, danach `object.created` des Witwenleders (Halter ist der Ort, `for_quests`, gebunden `how:'engine'`) |
  | Leder | P5 | gehalten (`objectives.js:53-66`) |
  | Eigentümerin | P7 | Latch auf das Zusammentreffen mit dem Zollschreiber oder dem Lederzähler, danach die Enthüllung Heddas (`entity.created` an den Hide Yards) |
  | Übergabe | P5-Übergabe | Engine-Übergabe (GIVE) an eine **Entitäts-ID** mit Quittung (`delivery.js`, `quest.delivered` `domain.js:412`). Der Empfänger ist eine Anker-ID, kein Textlabel. Das schließt den „Gretha/Gretha Holt“-Fehler der Lieferzeit (R4 C3). |
- **Fehlerfall: Der Spieler legt die Sache ab.** Er legt das Leder in Blind Bells ab, um zu kämpfen. Das Engine-Objekt bleibt am Ort liegen und übersteht Resets (ENT-351 R5). Die Karte zeigt „Witwenleder: liegt bei Blind Bells“. Erzählt der Narrator „die Strömung reißt es fort“, greift der Ankerschutz: Eine Ankersache wird nur durch eine Engine-Handlung verbraucht.
- **Fehlerfall: GIVE-DESK.** Der Spieler reicht das Leder dem Gildenschreiber. Mit ENT-436 zählt das als Abgabe der Teilstufe, nach der Rückfrage: „Nur die Teilstufe. Hedda Marl wohnt an den Hide Yards. Trotzdem abgeben?“
- **Fehlerfall: falscher Empfänger.** Der Spieler gibt das Leder einem erzählten „Bren, der es für seins hält“. Vor einer Übergabe an einen Nicht-Anker fragt die Engine nach. Geschieht sie trotzdem, liegt das Leder bei Bren. Das ist nicht unmöglich (GPT-D-02). Die Karte zeigt „bei Bren, nicht bei der Eigentümerin“.

### 3.5 Kristallbrut am Moult Shelf

*Caelreth · Spring Hills · Singing Banks · Moult Shelf („Brut der Kristallkäfer“) → The Low Window („Blick in die Kristallader“, The Waterglass) · Halle Glassmere · Plan „Umsiedeln oder Ausdünnen“ · Stufe 4 · mittel*

> **Even Edge, Rohkristallankauf, Glassmere.** Am Moult Shelf über den Singing Banks hat eine Kristallkäferbrut die Abraumhalde der Pächter besetzt. Die Pächter wollen sie weg. Even Edge will sie lebend, denn Kristallkäfer brauchen wachsenden Kristall, und an der Low Window liegt eine Ader, die ohne Brut verödet. Bezahlt wird beides: vier erlegte Käfer oder der Brutstein heil an der Low Window. Die Blue Academy bittet um Letzteres. *135 Gold.*

- **Ausgangslage:** Eine Population `arthropod` „Kristallkäfer“ in den Singing Banks, Fenster 4-7, Gruppen 1–3. Der Brutstein ist eine Ankersache. Der Bezug ist der Satz des Caelreth-Blatts „Kristallkäfer brauchen tatsächlich wachsenden Kristall“.
- **Verlauf:**
  1. Ankunft am Moult Shelf (P1): Der Brutstein wird enthüllt, dazu eine Engine-Begegnung mit Käfern.
  2. Zwei Möglichkeiten:
     - Kämpfen, bis vier Käfer gefallen sind.
     - Den Brutstein nehmen. Dann bucht die Engine eine **Prämissenbegegnung**: Beim ersten Ortswechsel aus den Singing Banks folgt eine Käfergruppe. Das ist kein Würfelwurf, sondern Vertragsprämisse.
  3. Beim Umsiedeln: Ankunft an der Low Window mit dem Brutstein in der Hand.
- **Lösungswege:**
  - A, Ausdünnen: vier Käfer erlegen (P2).
  - B, Umsiedeln: den Brutstein bei der Ankunft an der Low Window in der Hand haben (P5 bei P1). Ein Kampf ist dabei wahrscheinlich, Töten nicht nötig. Man darf vor der Verfolgung fliehen.
- **Folge** (Lage „Ader und Brut“):
  - Nach A: „Fremde Schürfer im Singing Seam“, eine Untersuchung. Dahinter steht der Druck „students digging where they have no right“ aus `lore.json`.
  - Nach B: „Felsottern an der Fang Light“, eine Jagd. Der Ort heißt im Atlas „Felsottern im Abraum“; jetzt jagen sie die neue Brut.
- **Belohnung:** 135 Gold und 600 XP (Stufe 4 standard).
- **Mechanische Erfüllung:**
  - A ist P2 wie heute.
  - B ist ein P1-Latch beim `scene.moved` an die Low Window mit der Zusatzbedingung „Ankersache in seiner Hand **zum Eventzeitpunkt**“. Das Halten wird wie `activeAt` an der Eventposition gelesen. Der perf-Schlüssel ist `bring:<anker>:<ort>`.
  - Die Verfolgung ist eine Engine-Begegnung, die an den ersten Move aus dem Teilgebiet gebunden ist und die Kreaturen aus `quarry.js` holt.
- **Fehlerfall: gekaufter Ersatz.** Der Spieler kauft auf dem Seven-Colours-Markt einen „Brutstein“. Gekaufte Dinge binden nie; das ist heute schon so (`recovery.js`). Die Ankersache ist ein Unikat. Die Karte sagt: „Nur der Brutstein vom Moult Shelf zählt.“
- **Fehlerfall: Die Erzählung zerstört die Sache.** Lässt der Narrator den Stein „unterwegs zerspringen“, greift der Ankerschutz mit einer Korrektur.
- **Fehlerfall: fremde Gesellschaften.** Gesellschaften laufen nur im Dungeon Glimmerdeep. Die Low Window liegt vor dem Höhlentor, also berühren sie diesen Vertrag nicht.

### 3.6 Der doppelte Zehnt

*Valedorn · Alder Vale · Bell Vale · The Low Press („Fallobst der Krone“) und Grey Cross („Pilger geben die Last weiter“) · Halle Alderwatch, Auftraggeber Grey Lodge · Plan „Betrüger“ · Stufe 3 · kurz bis mittel, mit Zeitfenster*

> **Grey Lodge, Nachtbuch der Tempelwache, Alderwatch.** Bei der Low Press wird der Kapellenzehnt dieses Jahr zweimal eingefordert: einmal von uns und einmal von einem Mann mit unserem Siegel, den die Wache nicht kennt. Er kommt jeden zweiten Abend in der Dämmerung über Grey Cross. Bringt ihn, sein falsches Siegel oder eine Zeugin, die ihn erkennt, zur Grey Lodge. An Grey Cross wird kein Blut vergossen. Das Siegel der Wache gilt dort mehr als jede Klinge. *55 Gold.*

- **Ausgangslage:**
  - Edric Pell ist ein entlassener Zehntschreiber aus Crownheart (commoner L3). Er hat einen gemieteten Schläger dabei (bandit L3).
  - Das gefälschte Siegel ist eine Ankersache, die Edric bei sich trägt.
  - Der Bezug ist der Konflikt der Alder-Vale-Zeile „Der alte Kapellenzehnt wird zweimal eingefordert“.
- **Verlauf:**
  1. Begegnung mit der Mostwitwe Alys Cobb an der Low Press (P7). Sie enthüllt das **Fenster**: übermorgen von 18 bis 21 Uhr an Grey Cross, danach jeden zweiten Abend.
  2. Ankunft an Grey Cross im Fenster (P1 mit Fenster): Edric und der Schläger werden enthüllt.
  3. Lösung über einen der drei Wege.
- **Lösungswege:**
  - A: Edric ergibt sich (P4, nur „ergeben“) und kommt als Schützling zur Grey Lodge (P6).
  - B: Das falsche Siegel wird dem Wachhabenden der Grey Lodge übergeben (P5-Übergabe). Ergibt sich Edric, wird er bewusstlos oder stirbt, fällt das Siegel an den Ort.
  - C, ohne Kampf: Alys Cobb als Zeugin zur Grey Lodge geleiten (P6). Die Wache übernimmt. Edric flieht nach Crownheart; die Lagenfolge heißt „Der Schreiber aus Crownheart“.
  - Tötet der Spieler Edric, ist Weg A unmöglich. Die Karte sagt das vorher. Weg B bleibt offen.
- **Belohnung:** 55 Gold und 450 XP (Stufe 3 standard).
- **Mechanische Erfüllung:**
  - Das Objective hat ein `window` in Spielminuten mit einer Periode von 2 Tagen. Der Latch prüft es am Eventzeitpunkt.
  - Ein verpasstes Fenster ist **keine** Unmöglichkeit. Die Station wartet auf das nächste.
  - Die Enthüllung geschieht nur bei einer Ankunft im Fenster. Kommt er zu früh, lautet die Engine-Zeile: „Grey Cross ist leer. Edric kommt am Abend von Tag 6.“
- **Fehlerfall: falscher Zeitpunkt, erfundene Figur.** Der Spieler kommt mittags. Der Narrator kennt den Aushang und lässt „einen Mann mit Tempelsiegel“ auftreten; der Extractor meldet `npc.new`. **Absicherung:** Die Identitätsklammer greift. Edric ist nicht enthüllt, also wird der Neuling mit Ankerbezeichnung nicht zum Anker. Die erzählte Figur bleibt eine Pilgerin oder ein Pilger, und eine Korrekturzeile geht an die nächste Antwort.
- **Fehlerfall: Swipe nach der Enthüllung.** Die Ankunft per GO steht in der Befehlsphase, also im Spielerdatensatz. Die Enthüllung ist über alle Swipes gleich. Die IDs sind deterministisch (`npc.q.<quest>.edric`), deshalb entstehen keine Waisen.

### 3.7 Der Spiegel mit der stumpfen Seite

*Caelreth · Glassmere Lakelands → Spring Hills · Glassmere (East Light) → Spillwell, über den Passweg (an Glimmerdeep Grotto vorbei) oder den Fährsteig (über Upper Ferry) · Halle Glassmere · Plan „Geleit“ · Stufe 6 · mittel bis lang*

> **East Light, Schleiferhallen am See, Glassmere.** Lehrling Ysolde Fenn trägt einen unfertigen Spiegel zur Abnahme nach Spillwell, die stumpfe Seite nach außen, wie es Brauch ist: Wer sich zuerst darin erkennt, darf bei der Abnahme widersprechen. Die Akademie verlangt Geleit. In den Spiegelpfützen der Singing Banks wohnen Schleime, die gern hineinsehen. Geleit bis Spillwell, Weg nach Wahl. *135 Gold.*

- **Ausgangslage:**
  - Ysolde (commoner L2) ist Ankerperson und Schützling.
  - Der Spiegel ist eine Ankersache, die Ysolde trägt.
  - Wendungskarten: „ein Fährmann erkennt sich und will mit“, „die Akademie schickt einen lizenzierten Zeugen hinterher“, „ein Schleim sieht sich“.
  - Der Bezug ist der Spiegelbrauch des Caelreth-Blatts.
- **Verlauf:**
  1. Begegnung in East Light (P7). Mit dem Spielerbefehl „mitnehmen“ wird Ysolde Schützling; ihre Zustimmung ist im Plan autoriert.
  2. Routenwahl:
     - **Passweg:** kürzer, über Glimmerdeep Grotto. Spring Hills hat Fenster 4-7, und bei False Moon liegen die Schleimpfützen.
     - **Fährsteig:** per Boot über Upper Ferry. Länger, kostet Fährgeld.

     Die Engine schreibt die gewählte Route als Notiz `Route: Glassmere → Spillwell via Passweg`. Damit zeichnet der Atlas die Eskortenlinie (`projection.js:38-58`), die heute nur in Tests existiert (R6 §6.3).
  3. Ankunft in Spillwell mit Ysolde (P6).
- **Lösungswege:**
  - A: Ysolde kommt mit dem Spiegel in Spillwell an. Beide Routen erfüllen A; die Routenwahl ist der eigentliche Entscheidungsraum.
  - Teilstufe: Stirbt Ysolde in einem Engine-Kampf, fällt der Spiegel an den Ort. Wer ihn selbst nach Spillwell bringt, erhält 50 %.
- **Belohnung:** 135 Gold und 900 XP (Stufe 6 standard).
- **Mechanische Erfüllung:**
  - P7 ist ein Latch.
  - Der Schützling ist `party.member {mode:'follow', role:'ward'}`. Er bekommt keinen Anteil und keine Taktik. Am Dungeontor zählt er wie heute der Eskortenschützling (`living.js:682 entryCompany`).
  - P6 ist ein Latch beim `scene.moved` nach Spillwell, wenn Ysolde in `companyAt` steht (`world.js:427-430`).
  - Stirbt Ysolde (`entity.status dead`, nur durch die Engine), setzt `impossibleEvents` (`guild.js:1097`) Weg A auf unmöglich. Die Teilstufe bleibt.
- **Fehlerfall: Die Erzählung trennt den Schützling ab.** Der Narrator lässt Ysolde „im Gasthaus zurück, während Alaric vorausgeht“, oder er schickt sie kurz vor dem Ziel allein weiter. Genau daran ist die Eskorte historisch gestorben: Die Begleitung beruhte nur auf der Erzählung (R4 C12). **Absicherung:** Der Schützlingsmodus ändert sich nur durch einen Spielerbefehl („warte hier“, „geh allein“) oder durch die Engine (Tod, Flucht). Eine erzählte Trennung wird abgewiesen und korrigiert. Befiehlt der Spieler selbst „geh vor“, zeigt die Karte: „Weg A offen: Ysolde muss mit dir ankommen.“
- **Fehlerfall: Dungeon unterwegs.** Betritt der Spieler mit Ysolde Glimmerdeep (Kapazität 6), zählt sie am Tor mit. Das geschieht heute schon.

### 3.8 Die Stimmen im Thornfell · selten, mehrstufig, Aushangpaar

*Duskreach · Thornfell · Hush Pines (The Quiet Teeth) → Broken Shrine („Gespaltener Opferstein“, Wolf Steam), über den Hirtensteig; Rookery („Jagdhaus am Buchenrain“) · Halle Ashbridge · Plan „Rettung mit Bedrohung“ und gekoppeltes „Kopfgeld“ · Stufe 12 und 13 · lang*

> **Rookery, Jagdhaus am Buchenrain.** Die Jagdgesellschaft der Schwestern Hollin ist seit vier Tagen im Thornfell überfällig. Gestern hörte man im Hush Pines ihre Rufe, mit den Stimmen von Jägern, die seit dem Herbst tot sind. Die Wölfe tragen Geweihstücke aus dem Wald, die zu keinem Hirsch passen. Das Jagdhaus sucht eine erfahrene Klinge, die die Lebenden heimbringt. *570 Gold.*
>
> *Darunter, unter demselben Siegel:* **Was im Thornfell ruft.** Der Bund der Jagdhäuser zahlt für das Ding, das mit fremden Stimmen lockt. *Kopfgeld · 570 Gold.*

- **Ausgangslage:**
  - Die Vorlage ist die Expedition „Das Geweih an der falschen Fährte“ des Duskreach-Blatts.
  - Der **Moosriese** ist ein ogre-Anker, Ankerwesen, Stufe 13. Er fängt Rufe mit seinem Geweih und streift durch Wolf Steam.
  - Wren Hollin ist verwundet und versteckt sich unter dem gespaltenen Stein am Broken Shrine.
  - Mara Hollin ist tot. Ihr Abzeichen liegt bei ihr.
- **Verlauf der Rettung:**
  1. Fährte: eine Engine-Suche im Hush Pines nach den stummen Trittspuren (P8), oder ein Gespräch mit der Krähenkundigen im Rookery (P7). Sie unterscheidet Alarmruf und Futterneid und weiß, wo die Krähen schweigen. Beides enthüllt den Broken Shrine.
  2. Ankunft am Broken Shrine (P1): Wren wird als Ankerperson enthüllt, Maras Abzeichen als Ankersache.
  3. Heimgeleit (P6) in jede Gildenhalle oder ins Rookery. Beim ersten Ortswechsel aus Wolf Steam bucht die Engine eine Prämissenbegegnung: „Der Riese ruft mit Maras Stimme.“ Der Spieler kämpft oder flieht mit Wren. Flucht ist eine Engine-Regel; der Schützling flieht mit der Gruppe.
- **Lösungswege:**
  - Rettung voll: Wren kommt lebend heim.
  - Teilstufe: Nur Maras Abzeichen kommt zurück, als Nachricht.
  - Kopfgeld als **eigener Vertrag**: den Riesen töten (P4, nur tot). Beide Verträge zahlen, denn es sind zwei Taten mit den perf-Schlüsseln `bring:` und `one:`.
- **Entscheidungsraum:** Den Riesen stellen (Stufe 13 Elite: rund 535 HP, ATK etwa 75, also tödlich gefährlich) oder Wren still fortbringen.
  - Lebt der Riese weiter, bleibt das Kopfgeld als haltbarer Aushang hängen; die Lage heißt „Der Riese ruft weiter“.
  - Ist er tot, folgt „Geweihträger ohne Herrn“, eine Wolfsjagd auf Stufe 10–12.
- **Belohnung:**
  - Rettung: 570 Gold und 2700 XP (Stufe 12 dangerous).
  - Kopfgeld: 570 Gold und 2925 XP (Stufe 13 dangerous), dazu die Kill-XP des Riesen.
- **Mechanische Erfüllung:**
  - Wie oben, plus eine Besonderheit: Der Riese ist Anker des Kopfgeldvertrags. Der Rettungsvertrag verweist auf ihn mit `anchor_terms.scope` (vorhanden, `contract_terms.js`).
  - Die Prämissenbegegnung setzt genau diese Entität ein. Ist das Kopfgeld aktiv, liest es denselben Tod.
  - Der Aushang hängt bis zum dritten Tag; ein haltbarer Aushang verfällt nicht am Tagesende.
- **Fehlerfall: Die Erzählung erfindet ein Duplikat.** Der Narrator schreibt: „Ein zweiter Überlebender, Garrick, kriecht hervor.“ Der Spieler bringt Garrick heim. **Absicherung:**
  - Die Karte nennt die Ankerperson namentlich.
  - Der Narratorblock sagt: `SURVIVORS (engine): Wren Hollin. No others.`
  - Ein Neuling mit Überlebendenrolle am Stationsort wird nicht zum Anker.
  - Garricks Geleit erfüllt nichts, und eine Korrektur folgt. Garrick darf als Figur bleiben, er trägt nur keinen Auftragswert.
- **Fehlerfall: Swipe nach der Enthüllung.** Die zweite Variante beschreibt Wren als tot. Der Ankerschutz weist das ab: Der Tod einer Ankerperson kommt nur aus der Engine.

### 3.9 Broken Stern: der verschollene Trupp · Proven

*Duskreach · Gate Vale → Long Fen · Blackgate (Lost Company „Namen vermisster Trupps“) über Jägersteg, Spearbeck und Binsenweg nach Reedcross; Orte Broken Stern („Zerbrochenes Jagdboot“, Eel Tongue), Half Oar („Unterschlupf der Flößer“, Crossed Reeds) und Mud King („Spuren eines alten Männchens“, Raft Shallows) · Halle Blackgate · Plan „Rettung mit Hindernis“ · Stufe 19 (E), gefährlich · lang*

> **Lost Company, Blackgate: Namen vermisster Trupps.** Eingetragen seit neun Tagen: die Weidenkompanie, vier Köpfe, zuletzt gesehen am Binsenweg hinter Reedcross, unterwegs zu den Gelegen von White Clutch. Ihr Jagdboot liegt zerbrochen im Eel Tongue. Die Flößer am Half Oar schweigen, weil der Mud King dieses Jahr früher wach ist. Wer die Lebenden heimbringt, wird in der Lost Company ausgetragen. Wer nur Nachricht bringt, bekommt die Hälfte. *330 Gold.*

- **Ausgangslage:**
  - Die beiden Überlebenden Brannoc Weide (verwundet) und Ilse Weide sitzen am Half Oar fest.
  - Der **Mud King** ist eine alte Schnappschildkröte (armored_beast, Ankerwesen, Elite, Stufe 21). Er beherrscht die Rinne der Crossed Reeds.
  - Die Flößerälteste Oda ist eine Ankerperson. Sie kennt die Floßroute über Raft Shallows.
- **Verlauf:**
  1. Ankunft am Broken Stern (P1): Das Kompanieabzeichen wird enthüllt, Half Oar wird bekannt.
  2. Begegnung am Half Oar (P7): Die Überlebenden und Oda werden enthüllt.
  3. Rückweg, zwei Möglichkeiten:
     - (a) Über den Binsenweg durch die Crossed Reeds. Dort wartet eine Prämissenbegegnung mit dem Mud King.
     - (b) Über Raft Shallows mit Odas Floß. Dafür bekommt Oda 25 Gold (P5-Übergabe von Münze an eine Ankerperson). Es gibt dann keine Mud-King-Begegnung.
  4. Ankunft mit mindestens einem Überlebenden in einer Gildenhalle oder bei der Lost Company (P6).
- **Lösungswege:**
  - A, Weg der Klinge: Der Mud King wird bezwungen, tot oder vertrieben.
  - B, Weg der Flößer: Oda wird bezahlt. Dieser Weg ist gewaltfrei.
  - Teilstufe: das Abzeichen abliefern.
- **Ehrliche Grenze:** Ob jemand Oda „umsonst überredet“, kann die Engine nicht prüfen. Die Erzählung darf das spielen; mechanisch öffnet nur die Zahlung die Floßroute, weil nur sie ein Engine-Akt ist.
- **Belohnung:** 330 Gold und 4275 XP (Stufe 19 dangerous). Die Teilstufe bringt 165 Gold und 2137 XP.
- **Mechanische Erfüllung:**
  - P1, P7 und P6 wie oben.
  - Die Zahlung an Oda ist eine Engine-Zahlung an eine Entität mit Quittung (Handelsbuchung oder `native_pay`). Sie rastet ein Hilfsziel `floss` ein.
  - Die Prämissenbegegnung wird nur gebucht, wenn der Rückweg aus den Crossed Reeds führt und `floss` nicht eingerastet ist.
- **Fehlerfall: falsche Halle.** Spearbeck liegt näher und hat im Atlas eine Halle. Erzählt der Narrator dort eine Gildenstube, kann `guild.branch` sie etablieren. Das Geleitziel ist aber „jede Gildenhalle oder die Lost Company“. Spearbeck erfüllt den Auftrag also; der Weg ist nur kürzer.
- **Fehlerfall: Fremde kommen zuvor.** Der Narrator lässt „eine Kompanie der Grey Pennants“ die Überlebenden schon abholen. Ohne Schutz wäre der Vertrag gefühlt hinfällig und der Spieler verwirrt. **Absicherung:**
  - Ankerpersonen bewegt nur die Engine (Ankerschutz).
  - `taken_by_other` ist aus (Rate 0).
  - Die Korrektur lautet: „Brannoc und Ilse sind noch am Half Oar.“
- **Fehlerfall: ein Überlebender stirbt.** Fällt Brannoc im Kampf mit dem Mud King, genügt Ilse für den vollen Abschluss (mindestens einer). Sterben beide, bleibt die Teilstufe über das Abzeichen.

### 3.10 Mossback Warrens, Ebene 1: Räumung im Zyklus

*Duskreach · Ashbridge March · Mossback Rise · Mossback Warrens (Alter Steinbruchpfad) · Halle Ashbridge · Plan „Räumung“ · Stufe 5 (heutige Referenz; ENT-169 ist offen) · mittel*

> **Gildenhalle Ashbridge, Eintrittsbuch von Mossback.** Ebene 1 der Mossback Warrens steht wieder voll: Späher, ein Kriegstrupp und der Palisadenhäuptling. Räumung in diesem Zyklus. Eintritt mit Vertrag frei. Andere Gesellschaften sind eingetragen; wer zuerst räumt, räumt. *150 Gold.*

- **Lösungswege:**
  - A: alles selbst räumen.
  - B: den Palisadenhäuptling selbst stellen und den Rest notfalls einer Gesellschaft überlassen. Der Credit fällt an ihn, wenn seine Seite mindestens die Hälfte der Slots **oder** den Wächterslot auflöst (`clearEvents`). Das ist heute schon Code; gesagt wird es dem Spieler nur nie.
  - C: mit Gefährten räumen. Die Partyarbeit wird nach Slotschlüssel verteilt.
- **Zeitleiste eines Zyklus (Beispiel):**

  | Zeit | Ereignis | Brett |
  |---|---|---|
  | Tag 3, 08:00 | Brettbedarf, Ebene frisch | Räumung hängt |
  | Tag 3, 14:00 | Die Grey Pennants räumen (`credit:'others'`) | Der Aushang wird im selben Eintrag zurückgezogen: „von Grey Pennants geräumt“ |
  | Tag 4 | neues Brett, die Ebene ist nicht räumbar | keine Räumung, dafür zwei Kampfaushänge |
  | Tag 6, 02:00 | Reset, neue Instanz `l1c2` | — |
  | Tag 6, 09:00 | Ankunft in der Halle | Nachaushang „Räumung, Ebene 1“ |

  Variante: Er hat am Tag 3 um 10:00 angenommen. Dann bleibt der Vertrag aktiv (ENT-344), und die Karte sagt „erneuert sich in ~40 Std.“. Nach dem Reset räumt er selbst und erhält den Credit.
- **Belohnung:** 150 Gold und 750 XP. Beim Erstkill des Wächters gibt es zu 100 % Sonderbeute.
- **Mechanische Erfüllung:** P3 bleibt unverändert (`living.js:254`, `:296`, `:1143`). Neu sind nur drei Dinge: `räumbar` im Planer, der Rückzug am Clear-Hook und der Nachaushang.
- **Fehlerfall: Swipe und Edit nach der Räumung.** Die Kämpfe lösen sich in der Befehlsphase. `dungeon.cleared` liegt im Datensatz des Zugs, der den letzten Slot aufgelöst hat. Ein Swipe der Erzählung behält ihn. Ein Edit der Spielernachricht nimmt Räumung **und** Rückzug gemeinsam zurück, weil beide im selben Datensatz stehen. Danach ist das Brett wieder stimmig.
- **Fehlerfall: Fremde nehmen den letzten Slot, während er auf der Ebene steht.** Der Reset wird aufgeschoben, solange er dort steht; so ist es schon heute. Der Aushang wird erst bei einem echten `dungeon.cleared` zurückgezogen.

### 3.11 Sonderaushang: Der Zug der Kronenhirsche (kurz)

*Duskreach · Thornfell, Gorse Crown; Marl Watch und Rookery (Ashbridge March) · Halle Ashbridge · einmal je Kampagne · Stufe 9, gefährlich · Fenster-Ereignis*

> **Siegel des Bundes der Jagdhäuser.** Oberhalb des Thornfell ziehen die Kronenhirsche, Geweihe so groß wie Baumkronen. Seit dem Frühjahr sitzt eine Wanderin in einem der Geweihe fest. Am Abend des fünfzehnten Tages kommt der Zug zum einzigen Mal tief über Gorse Crown. Wer sie herunterholt, ist dem Bund einen Winter Holz wert. *410 Gold.*

- **Vorbedingungen:** Spieltag 12 oder später, Rookery und Marl Watch sind bekannt, und ein Thornfell-Auftrag ist erfüllt. Die Vorlage steht in Phase 3 (02_MARK, „Begegnungsrhythmus“).
- **Vorbereitung,** beides optional:
  - Vom Turm Marl Watch die Zugbahn beobachten (P1). Damit wird der Durchzugsort vorab bekannt, und man kann direkt hingehen. Ohne diese Beobachtung muss man im Fenster in Gorse Crown suchen (P8), was Zeit kostet.
  - Im Rookery den Ruf lernen (P7 vor dem Fenster). Das **verlängert das Fenster um eine Stunde**. Das ist ein deterministischer, prüfbarer Lohn für Vorbereitung.
- **Ziel:** Die Wanderin wird nur im Fenster am Durchzugsort enthüllt. Man muss sie heimgeleiten (P6).
- **Wer das Fenster verpasst, verpasst es.** Es gibt keinen zweiten Durchzug (ENT-161). Der Aushang sagt das vom ersten Tag an deutlich. Bei Ablauf zahlt der Vertrag nichts, eine Strafe gibt es aber nicht.
- **Belohnung:** 410 Gold und 2025 XP.

---

## 4. Mechanische Grundlage

*Pfade beziehen sich auf `src/v4/`, sofern nicht anders angegeben. Zeilennummern gelten für den gelesenen Stand der Produkt-Checkout-Kopie.*

### 4.1 Acht Prüfsteine, ein Zahltisch

D1 ändert die Bezahlung nicht, sondern das, was vor der Bezahlung steht. Die Grundregel bleibt der Kanon: **Eine Station gilt nur durch eine Engine-Tatsache.** Eine Behauptung des Narrators begründet nie etwas. Jeder Aushang ist bei der Veröffentlichung vollständig beschrieben:

- welche Stationen es gibt und in welcher Reihenfolge sie sich öffnen (`requires`);
- welcher Prüfstein jede Station entscheidet;
- welche Stationsmengen einen vollen Weg bilden (`tiers.full`) und welche die Teilstufe (`tiers.partial`, 50 %);
- welche Anker bei welcher Station enthüllt werden;
- welche Ereignisse eine Station oder einen Weg unmöglich machen;
- Lohn, XP und Fristen. Sie sind bei der Veröffentlichung fixiert, `contract_terms.js:231`.

Ausgezahlt wird weiterhin nur über `completeContract` (`guild.js:1017`). `contractReady` (`guild.js:901`) liest `goalState` (`objectives.js:100`), und das prüft, ob ein voller Weg oder die Teilstufe erfüllt ist. D1 fügt dem Zahltisch nichts hinzu. Es fügt nur Prüfsteine hinzu, die `goalState` lesen kann.

### 4.2 Abbildung auf vorhandene Primitive

| D1 | Vorhanden heute | Stelle | Was fehlt |
|---|---|---|---|
| P1 ANKUNFT | REACH-Latch, rastet beim Engine-Move ein, nur `bookArrival` schreibt | `objectives.js:28` (`LATCHING`), `:125` (`activeAt`), `:139` (`latchEvents`); `world.js:4447` | Fensterprüfung (`window`); Zusatzbedingung „hält Ankersache“ |
| P2 ZÄHLUNG | DEFEAT-Zählung über Populationen und Individuen | `guild.js:368` (`huntWhyNot`), `:428` (`huntAllocation`); `living.js:323` (`sinceTaken`); `quarry.js:108,124`; `population.js` | nichts. Teilgebietsfenster aus `world_index` (§2.3) |
| P3 RÄUMUNG | Instanzen, Slots, Clear-Credit, Gutschrift an Verträge | `living.js:187` (`establishEvents`), `:254` (Reducer), `:296` (`creditContracts`), `:310` (`resolved`), `:1031` (`clearEvents`), `:1143` (`clearDone`); `dungeon.js:110` | Einmalstätte = Instanz ohne `reset`; Rückzugshaken am Clear (§2.5) |
| P4 BEZWINGEN | Kampfende je Individuum, Kapitulation für NPCs | `surrender.js:9` (`negotiators`); `living.js:310` | Zielbindung an **eine** Entität, erlaubte Ausgänge, perf `one:<id>` |
| P5 BESITZ | RECOVER-Leser (Halten), Übergabe mit Quittung | `objectives.js:53-66`; `anchors.js:271` (`bindAnchorEvents`); `recovery.js:78` (`heldEvents`); `delivery.js:138` (`deliveryTarget`), `:209` (`deliveryHandover`), `:217` (`confirmDelivery`) | Bindung nur mit `how:'engine'` bei Enthüllung; Empfänger ist eine Anker-ID |
| P6 GELEIT | Begleiter je Move, Schützling am Dungeontor | `world.js:427-430` (`companyAt`); `src/party.js:19` (`following`); `living.js:682` (`entryCompany`); `catalog.js:463-465` | Rolle `ward`, Befehle `ward.take` und `ward.release`, Latch „Ankunft mit Schützling“ |
| P7 BEGEGNUNG | Szenenpräsenz (`s.scene.present`) | `world.js` Szenenführung | Latch „Anker anwesend und Vertrag aktiv“ |
| P8 ENTDECKUNG | `anchor.found`-Schnittstelle, Suchmechanik | `anchors.js:316-331` | **Produzent**: Engine-Suche im Suchgebiet erzeugt `anchor.found {stage:'located'}` |
| Fenster/Frist | `schedule.deadline`, Unmöglichkeit | `guild.js:1097` (`impossibleEvents`), `:867` (`slipMarks`) | periodisches Fenster, das nicht unmöglich macht |
| Exklusivität | `activeObjectiveConflict` | `contract_terms.js:297-310` | Schlüssel für Ankerwesen und Ankerorte |

### 4.3 Neue Primitive

1. **Ankerarten `being` und `person`.** Heute kennt `ANCHOR_KINDS` nur `site` und `object` (`anchors.js:27`). Ein Ankerwesen ist eine Kreatur oder ein NPC, den die Engine aus einer Planvorlage erzeugt. Es ist an den Vertrag gebunden und hat eine deterministische ID der Form `npc.q.<quest>.<rolle>`. Wie man Entitäten durch die Engine erzeugt, zeigt `leaderEvents` in `living.js`.

2. **Enthüllung.** Wenn eine Station einrastet, schreibt die Engine **im selben Datensatz** die Ereignisse für die Folgeanker:
   - `entity.created` bzw. `object.created` mit `source.kind:'engine'`;
   - `anchor.bound how:'engine'`;
   - ein neues `quest.revealed {quest, station, anchors}`.

   Ein noch nicht enthülltes Ankerwesen existiert im Zustand nicht. Es steht nur im Plan des Vertrags. Damit lässt es sich weder vorab töten noch erfinden.

3. **Identitätsklammer.** In `firewall.js:291-335` kommt eine Regel hinzu: Meldet der Extractor einen Neuling, dessen Bezeichnung, Rolle oder Art auf einen Anker eines aktiven Vertrags passt, und ist der Anker **nicht** enthüllt oder anderswo enthüllt, dann wird der Neuling als gewöhnliche Figur oder Kreatur angelegt oder abgewiesen. Er wird nie zum Anker. Die nächste Antwort bekommt eine Korrekturzeile. Für gebundene Populationen gilt dasselbe für die Anzahl (§3.1).

4. **Ankerschutz.** Status (tot, geflohen, ergeben), Ort, Besitz und Anwesenheit von Ankerwesen, Ankerpersonen und Ankersachen ändern sich nur durch Engine-Ereignisse:
   - Kampfende,
   - Engine-Flucht,
   - Übergabe oder Ablegen per Befehl,
   - Schützlingsbefehl,
   - Engine-Move.

   Extractor-Deltas auf Anker werden mit Grund `anchor_protected` verworfen. Das ist dieselbe Logik, die `finishReady` (`world.js:3498`) heute für Abschlüsse anwendet.

5. **Schützling.**
   - `party.member {mode:'follow', role:'ward', quest}`. Ein Schützling bekommt keinen Beuteanteil (`party_rewards.js`) und keine Taktik.
   - Im Kampf ist er eine schutzbedürftige Figur: Engine-Ziel nach `group_combat.js`, aber er greift nicht an.
   - Die Befehle sind `ward.take` (nach der BEGEGNUNG, mit autorierter Zustimmung), `ward.wait` und `ward.release`.
   - Erzählte Trennungen gelten nicht.
   - Die Kapazität am Dungeontor zählt wie heute über `entryCompany`.

6. **Einmalstätte.** Eine lebende Instanz mit `reset:null` und autorierten Slots, z. B. Banditen oder ein Bau. Sie wird bei der Ankunft etabliert und mit demselben Clear-Code abgerechnet. Nach der Räumung bleibt sie leer, bis eine Lage sie neu besetzt.

7. **Fenster.** `objective.window {start, end, period}` in Spielminuten. Der Latch prüft es am Eventzeitpunkt. Ein verpasstes Fenster macht nur unmöglich, wenn `period` fehlt. Die Frist bleibt `schedule.deadline`.

8. **Prämissenbegegnung.** `quest.encounter {quest, trigger:{leave|enter: area}, who: anchorId | populationRef}`. Die Engine-Begegnung wird beim passenden Move gebucht, mit Kreaturen aus `quarry.js`. Sie ist gleichzeitig Spielinhalt und Gefahrenanzeige auf der Karte.

9. **Lagen.**
   - `lage.started {id, region, phase}` und `lage.advanced {id, phase, via:quest+weg}`.
   - Sie sind reiner Inhalt: Gewichte für den Slotplaner, Vorbedingungen für Pläne, Namen für Folgeaushänge.
   - Ändern dürfen sie nur Brettwahrscheinlichkeiten und Brettinhalte. Weltfakten (Preise, Populationen) ändern sie in der ersten Fassung nicht.

10. **Slotplaner.**
    - `board_plan.js` ist eine reine Funktion: `plan(saat, halle, rang, tag, weltzustand, inhalt) → listings`.
    - Er ersetzt `boardRequest`, `parseBoard` und `parseBoardSlot` für den Normalfall. `bookBoard` (`guild.js:2139`) bleibt der Buchungsweg; es bekommt fertige `listings`.

### 4.4 Sicherheit bei Swipe, Edit, Regenerate und Reload

| Vorgang | Was passiert | Warum es sicher ist |
|---|---|---|
| Brett entsteht | `boardNeed` (`runtime.js:848`) bucht das Brett im Datensatz der Bedarfsnachricht | Kein zweiter Modellaufruf. Der Plan ist eine Funktion des Saatwerts und des gefalteten Zustands. |
| Swipe der Erzählung | Der Spielerdatensatz (Befehlsphase) bleibt, der Erzähldatensatz wird ersetzt | Brett, Annahme, Moves, Kämpfe und Enthüllungen der Befehlsphase bleiben. Die Erzählung kann sie nicht widerrufen (Ankerschutz). |
| Edit der Spielernachricht | Der Spielerdatensatz wird neu berechnet | Stationen, Enthüllungen, Rückzüge und Credits stehen **im selben Datensatz** wie ihre Ursache und verschwinden gemeinsam. Danach ist der Zustand stimmig. |
| Regenerate | wie ein Swipe | — |
| Reload | `foldChat` (`host.js:179`) faltet alle Datensätze | Die Brettlogik ist deterministisch. Gespeichert sind Ergebnisse, keine Würfel. `absoluteMismatch` (`host.js:107`) bleibt die Wache. |
| Enthüllung in der Antwortphase | Ein Reply-Latch (Narrator-Move, den die Engine bucht) enthüllt in diesem Datensatz | Ein Swipe nimmt die Enthüllung mit, und der nächste Zug enthüllt erneut. Wegen der deterministischen IDs entsteht kein Waisen-Anker. |

**Texte.** Aushangtext, Kartenzeilen und Ankernamen stehen im `quest.created`-Datensatz. Ein späteres Inhaltsupdate ändert also keine bestehenden Aushänge (dieselbe Regel wie „Settle ist fixiert“).

### 4.5 Schutz gegen doppelte Auszahlung

1. Es gibt einen einzigen Zahlpfad (`completeContract`), und der Statusautomat ist unverändert. `completed` ist endgültig (`domain.js:89-100`).
2. **Perf-Schlüssel je Tat.** Neue Schlüssel nach dem Muster `guild.js:1040-1046`:
   - `one:<entity>` für BEZWINGEN,
   - `meet:<anchor>` für BEGEGNUNG,
   - `bring:<anchor>:<ort>` für GELEIT und das Mitbringen,
   - `found:<anchor>` für ENTDECKUNG,
   - `site:<id>:<instanz>` für RÄUMUNG,
   - `hand:<anchor>` für die Übergabe.

   Dieselbe Tat zahlt nie zweimal, auch nicht über zwei Verträge, außer bei autorierten Paaren.
3. **Zuteilung.** Ein Kampfende wird genau einem Zählvertrag zugeteilt (`huntAllocation`). Ein Ankerwesen gehört genau einem Vertrag. Verweise (`anchor_terms.scope`) lesen es, zahlen aber nicht.
4. **Gekoppelte Paare** wie Rettung und Kopfgeld zahlen zwei **verschiedene** Taten (`bring:` und `one:`). Ein autoriertes Paar darf eine Tat nicht doppelt verwerten. Das prüft der Inhaltslinter.
5. **Exklusivität.** `activeObjectiveConflict` bekommt Schlüssel für Ankerwesen und Einmalstätten. Zwei gleichzeitig aktive Verträge können also nicht dasselbe Wesen beanspruchen.
6. **Replay-Prüfer.** Er wird um zwei Prüfungen erweitert:
   - Jeder `quest.completed` hat einen erfüllten Weg aus Engine-Ereignissen vor ihm im Datensatzstrom.
   - Kein perf-Schlüssel kommt zweimal vor.

### 4.6 Haltung zu RECOVER

- Die alte RECOVER-Familie (Beweisstück nach Erzählung, Bindung über Extractorlabels) **bleibt pausiert**. Ihr Fehler war die Bindung, nicht das Halten. Das zeigen die QUEST-18-Fälle: Labels liefen auseinander, ein gekaufter Gegenstand wurde gebunden, ein Gegenstand wurde zur Theke gegeben.
- **BESITZ** liest denselben Halte-Code (`objectives.js:53-66`), bindet aber nur Sachen, die **die Engine selbst** bei einer Enthüllung erzeugt hat (`anchor.bound how:'engine'`). Es gibt keine Bindung über Labels, Kauf oder Erzählung. Damit erledigt sich QUEST-18 durch Bauart.
- **ENT-436** (Abgabe an der Gildentheke) wird für die Teilstufe umgesetzt.
- **ENT-440** (Labelabgleich bei RECOVER) wird für D1 hinfällig. Wer die alte Familie später wieder öffnet, braucht es weiterhin.
- Die Übergabe an Personen nutzt `delivery.js` mit Entitäts-IDs statt Textempfängern.

### 4.7 Vertrag mit dem Narrator

- Der Narrator bekommt pro aktivem Vertrag einen kurzen Block, etwa 60–100 Tokens:
  - die offene Station;
  - die enthüllten Anker mit Ort;
  - die Ankerliste als `(engine)`, z. B. „SURVIVORS (engine): Wren Hollin. No others.“;
  - die nächste Gefahr;
  - eine Zeile „Was du nicht entscheidest“.
- Er darf Wetter, Stimmen und Begleitfiguren erfinden und die Lösung szenisch ausschmücken.
- Er darf nicht:
  - Ankerwesen auftreten lassen, bevor die Engine sie enthüllt hat;
  - sie sterben, fliehen oder verschwinden lassen;
  - Ankersachen verbrauchen;
  - Schützlinge abtrennen;
  - Verstärkung erfinden, die zählen würde.
- Verstößt er dagegen, weist die Firewall den Teil ab, und die Korrekturzeile geht in die nächste Antwort. Das ist der heutige Korrekturweg, nicht ein neuer.

---

## 5. Spielerlebnis und UI

### 5.1 Ohne Wartezeit

Heute bedeutet der Gang in eine Gildenhalle einen eigenen Modellaufruf: typisch 55 Sekunden, im schlechten Fall drei Minuten. Mit D1 steht das Brett **im selben Zug** da, in dem man ankommt. Die Erzählung beschreibt die Halle, und das Buch zeigt die Aushänge sofort. Lesen am Brett ist eine lokale Aktion (`guild_routine.js`, ENT-471); es kostet keinen Zug und keinen Modellaufruf.

### 5.2 Brettansicht

Die Brettansicht erweitert das Gildenbuch (`src/ui/stage/guild.js`).

```
┌─ Gildenhalle Ashbridge · Tag 1 · Rang F ─────────────────────────────┐
│  ● Ährenschleime in der Stoppelflur    St. 2  leicht   40 G   225 XP  │
│    Plover Farm · Jagd · einzeln · Startaushang                         │
│  ● Mossback Warrens, Ebene 1           St. 5  Räumung 150 G   750 XP  │
│    erneuert sich ~ in 3 Tagen · 2 Gesellschaften eingetragen          │
│  ● Zöllner im leeren Turm              St. 5  mittel  150 G   750 XP  │
│    Marl Watch · Stätte · 2 Wege · ergeben zählt                        │
│  ● Witwenleder an der Crooked Bell     St. 3  leicht   45 G   340 XP  │
│    Reise Blind Bells · ohne Kampf lösbar · Teilstufe                   │
│  ◆ Luchse am Hirtensteig               St. 10 schwer  275 G  1500 XP  │
│    Thornfell · Gruppen bis 2 · selten                                  │
└────────────────────────────────────────────────────────────────────────┘
  ● gewöhnlich  ◆ selten  ✶ Sonderaushang   (keine Emojis, reine Glyphen)
```

### 5.3 Aushangkarte

Die Karte ist eine Erweiterung von `contract()` und `termLines` (`guild.js:183-263`) im UI-Ordner.

```
┌─ Der doppelte Zehnt ───────────────────────── Grey Lodge · St. 3 ─┐
│ "Bei der Low Press wird der Kapellenzehnt dieses Jahr zweimal ..." │
│                                                                     │
│ STATIONEN                                                           │
│  [x] Alys Cobb an der Low Press gesprochen                          │
│  [ ] Grey Cross in der Dämmerung   Fenster: Tag 6, 18–21 Uhr        │
│  [ ] einer der Wege                                                 │
│ WEGE (voll: 55 G · 450 XP)                                          │
│   A  Edric ergibt sich und kommt mit dir zur Grey Lodge             │
│   B  das falsche Siegel dem Wachhabenden übergeben                  │
│   C  Alys Cobb zur Grey Lodge geleiten  (ohne Kampf)                │
│ TEILSTUFE  —                                                        │
│ GEFAHR  Mensch St. 3 + 1 Begleiter · kein Blut an Grey Cross        │
│ ACHTUNG  Stirbt Edric, ist Weg A verschlossen.                      │
└─────────────────────────────────────────────────────────────────────┘
```

- **Schwierigkeit** zeigt Stufe, Gruppengröße, Elite oder Fernkampf und den Vertragstyp. Die XP-Vorschau kommt aus `questXp`. Ein Hinweis „über deinem Stand“ erscheint nur als Text, ohne Sperre (ENT-05).
- **Lohn** sind die fixierten Beträge aus `bookTerms` (`contract_terms.js:249`), dazu eine Teilstufenzeile.
- **Fortschritt** sind die Stationshaken. Die Signetanzeige im Gildenbuch (`guild-widgets.js:40-58`) zählt erfüllte Stationen statt eines leeren Balkens.

### 5.4 Atlas

- **Namensbindung:** Ankerorte tragen den genauen Atlasnamen aus `world_index.json`. Dadurch rastet die vorhandene Namensbindung (`projection.js:60-155`) zuverlässig ein.
- **Marker:** Ein angenommener Vertrag setzt einen Marker auf die aktuelle Station (`projection.js:184-210`). Bei Rettung und Geleit kommt eine Linie hinzu. Die Engine schreibt die Routennotiz so, wie die Regex sie erwartet (`projection.js:38-58`).
- **Gelesene, nicht angenommene Aushänge** bekommen optional einen blassen Pin. Ob die Karte vor der Annahme etwas verraten darf, ist eine Entscheidung (ENT-485/488).
- **Nicht-Ziele:** Es gibt keine Questmarker für unentdeckte Orte. ENTDECKUNG bleibt eine Entdeckung. Der Atlas bleibt eine UI-Schicht und schreibt nie in den Engine-Zustand.

---

## 6. Kosten, Latenz und Integrationsaufwand

### 6.1 Laufzeit

| Posten | Heute | D1 |
|---|---|---|
| Brettaufruf | 1 Extra-Aufruf, 55 s typisch, bis 167–197 s | **0** |
| Brettreparatur und Fallback | Reparaturaufruf, `introSubstitute` | entfällt |
| Brett lesen | lokal | lokal, etwa 250 Tokens Referenz für den Narrator |
| Vertrag aktiv | Ziele im Kontext | +60–100 Tokens je Vertrag (Stationsblock) |
| Pipeline | P → Engine → N → X | **unverändert** |

### 6.2 Module

| Modul | Änderung | Umfang |
|---|---|---|
| `board_plan.js` (neu) | Slotplaner, Saatwert, Garantien, Spreizung, Lohn | M |
| `adventures.js` (neu) | Planinstanziierung, Anker, Texte, Lagen | M |
| `guild.js` | `boardRequest`/`parseBoard` aus dem Normalpfad, `bookBoard` nimmt Pläne, Rückzug am Clear, Nachaushang | M |
| `runtime.js` | `generateBoard` → lokaler Plan | S |
| `contract_terms.js` | Stationen, Wege, Fenster, neue Exklusivschlüssel, perf-Schlüssel | M |
| `objectives.js` | Leser für P4–P8, Fenster, Besitzbedingung bei Ankunft | M |
| `anchors.js` | Arten `being`/`person`, `anchor.found`-Produzent, `quest.revealed` | M |
| `living.js` | Einmalstätte (`reset:null`), Rückzugshaken | M |
| `world.js` / `firewall.js` | Identitätsklammer, Ankerschutz, Reply-Latch | M |
| `party_actions.js`, `src/party.js`, Befehle | Schützlingsrolle und Befehle | M |
| Suchmechanik | ENTDECKUNG-Produzent | S |
| `delivery.js` | Empfänger als Entitäts-ID | S |
| `context.js` | Stationsblock für den Narrator | S |
| Inhalt | Saattafeln je Halle, ~15 Pläne, ~40 Wendungskarten, Ankervorlagen, `world_index.json` (generiert) | **L** |
| UI | Brettliste, Karte, Stationen, Marker | S–M |
| Tests | Planer-Determinismus, Swipe/Edit je Prüfstein, Replay-Prüfer | M |

**Stufen:**

1. **E1:** Slotplaner mit vorhandenen Prüfsteinen (Jagd, Räumung, Ankunft). Ersetzt den Brettaufruf. Damit sind die Besitzerwünsche zu Räumbarkeit, Kampf, Spreizung und Startbrett erfüllt.
2. **E2:** BEZWINGEN, ENTDECKUNG, Enthüllung, Identitätsklammer und Ankerschutz.
3. **E3:** BESITZ neu und Übergabe.
4. **E4:** GELEIT, Schützling und BEGEGNUNG.
5. **E5:** Lagen und Sonderaushänge.

### 6.3 Kanon und Entscheidungen

| Bezug | Änderung |
|---|---|
| Kanon §6 | Der Satz zur Brettentstehung lautet neu: „Die Engine stellt das Brett aus autorierten Bausteinen zusammen. Das Modell erzählt nur.“ |
| ENT-73/74 | Brettaufruf und Fallback-Pfad werden ersetzt bzw. entfallen. |
| ENT-344 | bleibt. Angenommene Räumungen laufen weiter. Neu ist die deutsche Anzeige „erneuert sich in …“. |
| ENT-377/384, ENT-406 | Ziele kommen aus Plänen, nicht aus Modelltext. Die Parserpfade werden zurückgebaut. |
| ENT-82 | Regionale Prägung über Saattafeln statt über Prompttext. |
| ENT-212/293 | **Änderung:** Menschen als Ziel nur über autorierte Tatpläne mit „ergeben zählt“. Der Generator selbst bleibt menschenfrei. |
| ENT-436 | umgesetzt (Theke = Teilstufe). |
| ENT-440 | für D1 hinfällig. |
| ENT-442 | Exklusivschlüssel für Anker. |
| ENT-484 | **Konflikt:** Teilgebietsfenster sind autoriert, nicht aus der 3C-Gefahrenfarbe abgeleitet. Das muss entschieden werden. |
| ENT-485/488 | Pins für gelesene Aushänge sind optional. |
| ENT-169 | Die F-Räumungsstufe bleibt vorläufig 5. Der Planer liest sie aus dem Inhalt. |
| ENT-05/06/22/65/161 | bleiben ausdrücklich: keine Skalierung mit der Spielerstufe, kein Wachstum, kein Mitleidsmechanismus. Seltenheit ist ein ehrlicher Würfel. |
| QUEST-03/10 | Anforderungen an das Brett: erfüllt durch Garantien statt durch Prompt. |
| QUEST-18 | erledigt durch Engine-Bindung. |
| NT-A §5.1 | Art (a), Population je Art und Gebiet. |
| neu | Entscheidung „Atlasnamen sind Engine-Inhalt (lesend)“; Entscheidung zur Textsprache: autorierte Aushänge auf Deutsch oder Englisch, abhängig von der Spielsprache. |

---

## 7. Selbstkritik

1. **Wiederholung ist der Feind.** Engine-Bretter enden leicht als Radiant-Quests: „Töte 4 X in Y“. D1 mildert das mit Plänen, Wendungskarten, Lagen und Spreizung, aber ein aufmerksamer Spieler erkennt den Plan nach ein bis zwei Spielwochen. Die Abwechslung skaliert linear mit dem Autorenaufwand, nicht mit der Modellkreativität.
2. **Autorenengpass.** Saattafeln für 6 Hallen mal 2 Ränge, 15 Pläne, 40 Wendungskarten und Ankervorlagen sind viel Inhalt. Ohne diesen Inhalt ist D1 nur ein hübscherer Zufallsgenerator. Hier ist ein LLM zur Autorenzeit (offline, geprüft) sinnvoll und nötig.
3. **Drehbuch gegen „Situation statt Drehbuch“.** Stationen und Wege sind ein Skript. Sie engen das Spiel ein, wenn der Spieler eine dritte Lösung findet, die die Engine nicht prüfen kann („ich überrede Oda umsonst“). Die ehrliche Antwort ist: Das darf erzählt werden, zahlt aber nicht. Das kann sich wie eine Wand anfühlen.
4. **Neue Bindungsstellen.** GELEIT ist genau der Bereich, in dem die Eskorte historisch gescheitert ist. Schützling und Ankerschutz sollen es engine-eigen machen, aber jede neue Engine-Tatsache ist eine neue Stelle, an der Erzählung und Zustand auseinanderlaufen können.
5. **Enthüllung kommt einen Zug zu spät.** Kommt der Spieler durch eine erzählte Bewegung an, die die Engine erst im Reply-Latch bucht, sieht er den Anker erst in der nächsten Antwort. Das ist korrekt, fühlt sich aber holprig an.
6. **Korrekturen stören die Immersion.** Identitätsklammer und Ankerschutz erzeugen Korrekturzeilen („Das ist nicht die Zehntfrau“). Je mehr Anker, desto öfter. Die Zahl der Korrekturen muss gemessen werden.
7. **Die Engine liest Atlasnamen.** Heute ist der Atlas reine UI. `world_index.json` macht Atlasnamen zu Engine-Inhalt (lesend). Das ist eine Architekturänderung mit Pflegekosten: Plates und Engine-Inhalt müssen synchron bleiben.
8. **Lagen sind ein zweiter, leichter Weltzustand.** Sie sind bewusst schwach gehalten und ändern nur das Brett. Der Druck, sie mit Preisen oder Populationen zu verbinden, wird kommen.
9. **ENT-484-Konflikt.** Autorierte Fenster je Teilgebiet können der 3C-Gefahrenkarte widersprechen.
10. **Sprache.** Autorierte deutsche Aushänge in einer englischen Kampagne (oder umgekehrt) brauchen doppelte Texte oder eine Übersetzung durch den Narrator. Letztere wäre eine weiche Abweichung von „der Narrator schmückt nur aus“.
11. **XP sind großzügig.** Mehrstufige Abenteuer zahlen dieselbe Formel wie einfache Jagden. Die Typwahl (standard gegen dangerous) muss die Länge abbilden, sonst lohnen sich kurze Jagden mehr.
12. **Seltenheit bleibt ein Würfel pro Brett.** Ohne Mitleidsmechanismus (ENT-161) kann ein Spieler den Sonderaushang nie sehen. Das ist so gewollt, aber für manche frustrierend.
13. **Menschen als Ziele.** Die Öffnung von ENT-212 ist ein Inhaltsrisiko. Ton, Kapitulationsregel und „kein Mord als Pflicht“ müssen streng autoriert sein.
14. **Wo ein LLM-Brett gewinnt.** Es überrascht, es knüpft organisch an NPCs an, die der Spieler gerade kennengelernt hat, und es liest Stimmungen. D1 kann das nur über vorab autorierte Lagen. Ein späterer Hybrid ist denkbar: ein optionaler Flavor-Satz pro Aushang, asynchron und ohne Mechanik. Er ist aber nicht Teil dieses Entwurfs.
