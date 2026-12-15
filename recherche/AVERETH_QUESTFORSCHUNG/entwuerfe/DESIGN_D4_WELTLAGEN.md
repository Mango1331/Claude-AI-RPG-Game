# D4 · Weltlagen und Brennpunkte

*Ansatz D4 der kreativen Questforschung „Gildenaufträge und Gildenbrett“ (15.12.2026). Grundlage ist der Produktstand A0 `2d6d393d` (.292, `board-5.9`), gelesen über die Rechercheauszüge R1–R8, das Ideenregister und die Weltblätter der Phasen 2–3C. Dieses Dokument ist ein Entwurf und kein Implementierungsauftrag. Am Produkt und an der Dokumentation wurde nichts geändert, es gab keine Modellaufrufe. Codestellen werden nach den Notizen zitiert (`Datei:Zeile` in A0).*

---

## 1. Kernidee

**Jede Kampagne zieht pro Gildensprengel zwei bis vier Weltlagen aus regionalen Pools.** Ein Sprengel ist der Einzugsbereich einer Gildenhalle der Engine. Lagen sind zum Beispiel ein Goblinzug am Steinbruchpfad, Gerber und Fischer im Streit um trübes Wasser, das Jahr der zwei Fluten in Alder Vale, ein verschollener Wachtrupp aus East Croft oder das Fest der offenen Dächer in Glassmere. Eine Lage ist ein kleiner, autorierter, deterministischer Weltdatensatz mit drei bis vier Stufen. Er liegt wie ein Vertrag im Ereignisprotokoll. In jeder Stufe gibt er ein bis zwei Gildenaufträge aus und hinterlässt kleine Spuren in der Welt: einen neuen Ort, einen entdeckten Dungeon, eine geänderte Stimmung bei Auftraggebern, einen Hinweis zu Preisen oder Straßen für den Erzähler, eine neue Population in einem Teilgebiet. **Das Brett erfindet nichts mehr. Es ist das Fenster auf das, was in der Gegend gerade geschieht.** Die Engine setzt es ohne Modellaufruf aus den Aushängen der Lagen und einer schmalen Grundschicht aus Räumung und Jagd zusammen. Erfüllte Verträge schieben eine Lage weiter. Eine liegen gelassene Lage *verläuft*: Die Gelegenheit schließt sich, eine fremde Kompanie übernimmt, ein Ort bleibt verändert zurück. Monster werden dadurch nie stärker, und der Spieler wird nicht mechanisch bestraft. Weil jede Kampagne andere Lagen zieht, andere verborgene Ursachen würfelt und anders entscheidet, sieht Ashbridge in zwei Kampagnen nach zwei Wochen Spielzeit wirklich verschieden aus.

### 1.1 Warum ein Spieler das lieben würde

- **Das Brett erzählt eine Geschichte.** Statt fünf unverbundener Zettel liest er: „Die Steinwagen werden wieder überfallen. Die Fischer unter der Brücke klagen über weiße Kiemen. Der Hechtfang der Horn Exchange endet in drei Tagen.“ Jeder Auftrag ist Teil von etwas.
- **Taten haben Folgen, die man sieht.** Wer die Wagenwache übernimmt, findet zwei Tage später Spuren zum Felssporn. Am Ende kennt er Scarp Hold als echtes Ziel. Wer die Fischer im Stich lässt, findet den Wicker Pool verlassen, und auf dem Bell Market gibt es kaum Aal.
- **Entscheidungen fallen spürbar.** Viele Lagen bieten in ihrer Zuspitzung zwei Aufträge an, die sich ausschließen: Gerber oder Fischer, Akademie oder Studenten, Bärin töten oder vertreiben. Die Wahl ist mechanisch echt, weil sie bei der Annahme fällt und nicht in der Prosa.
- **Wiederkehrende Auftraggeber.** Die Steinmeisterin, die Aalfamilie vom Wicker Pool oder die Schreiberin der Lost Company tauchen mit jedem Auftrag wieder auf und erinnern sich an ihn.
- **Rivalen mit Gesicht.** Die Kompanien, die er aus Mossback kennt, zum Beispiel die Grey Pennants, übernehmen die Lagen, die er liegen lässt. Er sieht ihr Wappen später am Sporn.
- **Kein Warten.** Das Brett kostet keinen Modellaufruf mehr. Die 55–197 s, die Nutzer heute als „lästigsten Questmoment“ erleben, entfallen.

### 1.2 Drei Leitsätze

1. **Zeit schließt, Taten öffnen.** Verstrichene Spielzeit darf eine Lage nur auf eine Weise bewegen: Sie schließt eine Gelegenheit oder macht Bekanntes öffentlich. Eine neue Gefahr entsteht so nie. Tiefere und stärkere Stufen öffnen sich nur durch gebuchte Taten oder Engine-Fakten. So bleibt ENT-65/WELT-22 gewahrt („Alter allein beweist weder Verschlimmerung noch Tod, Stärke …“), ebenso ENT-22/65: kein Wachstum über bloße Zeit.
2. **Die Lage zahlt nie.** Geld und XP fließen ausschließlich über Verträge und `completeContract` (`guild.js:1017`). Eine Lage liest abgerechnete Verträge und Engine-Fakten und schreibt Weltzeichen, keine Vergütung.
3. **Identität vor der Szene.** Jedes Ziel, an dem eine Stufe hängt (ein Einzelgegner, eine Begleitperson, ein Befund), erzeugt die Engine mit ID, bevor die Szene erzählt wird. Das folgt dem Muster von `quarry.js`. Der Erzähler beschreibt dieses Ziel nur. Ein erzählter Doppelgänger wird übernommen und steht nicht neben dem Ziel (§4.4). Damit ist die Fehlerklasse adressiert, an der RECOVER und Delivery gescheitert sind: Die Geschichte bringt etwas hervor, das die Engine nicht mit derselben Identität hält.

### 1.3 Abgrenzung

D1 (Engine-Baukasten) kennt Lagen als Gewichtung der Planwahl. D2 (freie Generierung) lässt das Modell erfinden. In D4 ist die **Lage das Ordnungsprinzip**:

- Sie besitzt die Aushänge.
- Sie hat einen eigenen Verlauf, auch ohne den Spieler.
- Sie verändert die Welt dauerhaft.
- Sie verbindet Bretter verschiedener Ränge und Tage zu einem Erzählstrang.

Der Preis dafür ist Inhaltsarbeit und eine bewusste, eng gefasste Öffnung der zurückgestellten „Uhren“-Frage (WELT-04/ENT-66, §6.4).

---

## 2. Brettmodell

### 2.1 Begriffe

| Begriff | Bedeutung |
|---|---|
| **Sprengel** | Einzugsbereich einer Gildenhalle der Engine: Heimatlandschaft und zwei bis drei Nachbarlandschaften aus den Atlasblättern. Heute gibt es sechs: Ashbridge, Alderwatch, Glassmere, Crownheart, Asterhall und Blackgate. Erzählte Filialen haben nur die Grundschicht (§2.4). |
| **Lage** | Eine autorierte Vorlage aus `content/lagen/<reich>.json`, pro Kampagne instanziiert. Sie hat eine Art (Front, Anomalie, Fehde, Vermisst, Zug, Fest/Markt, Naturereignis, Expedition), feste Atlasorte, zwei bis vier Patrone, eine verborgene Ursache (gezogen aus zwei bis drei Varianten) und Stufen. |
| **Stufe** | Ein Zustand der Lage: *Anzeichen*, *Brennpunkt*, *Zuspitzung*, *Ausgang*. Eine Stufe hat Aushänge, einen Lagenhinweis für den Erzähler (höchstens 160 Zeichen), Weltzeichen, Hebel und gegebenenfalls eine Frist. |
| **Hebel** | Ein gebuchter Engine-Fakt, der eine Lage bewegt: die Abrechnung eines Lagenvertrags (mit Stufe der Erfüllung), ein Dungeon-Clear durch irgendwen, eine Zählung im Gebiet oder ein Befund. |
| **Verlauf** | Der autorierte Weg ohne Eingreifen. Er greift nach Ablauf der Frist und nur nach den Verlaufsregeln (§2.3). |
| **Nachwirkung** | Das bleibende Weltzeichen eines Ausgangs: ein Ort, ein Dungeon, ein Patron, eine Stimmung, eine Folgelage. |
| **Grundschicht** | Die ständige Gildenarbeit unabhängig von Lagen: Räumung, sofern räumbar, und Populationsjagden. |
| **Brennpunkt** | Eine Lage ab Stufe 1. Sie erscheint im Brettkopf und als unscharfe Fläche im Atlas. |

### 2.2 Die Ziehung: Warum jede Kampagne anders ist

- **Zeitpunkt, träge.** Gezogen wird erst, wenn zum ersten Mal ein Brett in einem Sprengel gepostet wird (`postBoard`, `guild.js:2243`), und zwar im Ereignissatz dieses Bretts als `lage.drawn`. Unbesuchte Sprengel haben keinen Zustand.
- **Zufall.** `fmix32(seed | sprengel | 'lagen')` (ENT-284/295, TECH-18). Das gekoppelte `hash32 % 2^k` wird vermieden.
- **Hand.** Drei aktive Lagen, mit Bedingung:
  - eine *Bedrohung* (Front, Zug, Naturereignis);
  - eine *Spannung* (Fehde, Anomalie, Vermisst);
  - eine *Gelegenheit* (Fest, Markt, Expedition, Sonderwesen).

  Der Rest des Pools wird in eine Warteschlange gemischt. Wenn eine Lage endet, rückt nach ein bis zwei Tagen „Nachklang“ die nächste nach.
- **Verborgene Ursache.** Sie wird pro Lage mitgezogen, zum Beispiel ob hinter den Goblinzügen ein Kriegshäuptling, eine Schutzgeldbande oder eine Flucht vor etwas Tieferem steht. Sie ist engine-eigen und erreicht den Erzähler erst durch einen gebuchten Befund.
- **Ausschlüsse.**
  - Höchstens eine Lage der Art *Vermisst* zugleich.
  - Keine zwei Lagen am selben Teilgebiet.
  - Sonderlagen (§2.9) nur unter ihren Bedingungen.
- **Jede Vorlage höchstens einmal pro Kampagne und Sprengel.** Folgelagen sind eigene Vorlagen.

**Poolumfang als Ziel:** acht bis zwölf Vorlagen je Sprengel, für die sechs Sprengel also 50–70. Beispiel Ashbridge:

| Lage | Art | Atlasorte | verborgene Ursache (Varianten) |
|---|---|---|---|
| Goblinzüge am Steinbruchpfad | Front | Alter Steinbruchpfad, Mossback Rise, Quarrymen's Hut, Scarp Hold | Kriegshäuptling / Schutzgeldbande / Flucht vor der Bärin |
| Trübes Wasser unter der Brücke | Fehde/Anomalie | Miller's Run, Whitewheel, Wicker Pool, Sheep Ford, Old Quarry | Laugenfässer der Gerber / Schleimmutter im Tümpel / süße Ader |
| Die Luchslinie | Weidekonflikt | Thornfell: Gorse Crown, Tumbled Grey, Wolf Steam; Rookery | – (Entscheidungslage) |
| Der Hecht unter der Brücke | Gelegenheit | Ashbridge, Greywater, Horn Exchange | – (Sonderwesen) |
| Greif in der Scheune | Anomalie/Rettung | Plover Farm, Plover Reach | Junges verirrt / Altvogel verletzt |
| Gespannstau in den Wain Hills | Expedition | Königsstraße, Waywain, Wain Covert | erster Regen / Holzdiebe |
| Blue Pitch ist kalt | Vermisst | Blue Pitch, Hush Pines | Pechsieder geflohen / eingeschlossen |
| Jagdwoche der Horn Exchange | Markt | Ashbridge, Hide Yards, Copper Cut | – |
| *Sonder:* Das Geweih an der falschen Fährte | Expedition | Thornfell | Moosriese |
| *Sonder:* Zug der Kronenhirsche | Wunder | Thornfell, Marl Watch | – |

**Kampagnenvergleich in Ashbridge nach rund 14 Spieltagen** (dieselben Regeln, andere Saat):

| | Kampagne A (Saat „7Q“) | Kampagne B (Saat „K2“) |
|---|---|---|
| gezogen | Goblinzüge, Trübes Wasser, Hecht | Luchslinie, Greif in der Scheune, Gespannstau |
| Lauf | Wagenwache → Spuren am Sporn → Schutzgeldbande gestellt; Fischer verlieren die Saison (liegen gelassen) | Trieb umgelenkt (Hirten von Gorse als Patrone), Greifenjunges heimgeführt, Gespannstau an die Grey Pennants verloren |
| Welt danach | Scarp Hold bekannt; Wachstein am Sporn; Wicker Pool verlassen; Aal knapp | Gorse Crown als Weide bekannt; Plover Farm mit neuem Dach und Greifenfeder; Pennants halten die Holzwagen der Wain Hills |
| Patrone | Steinmeisterin Oda Stell, Kronzoll | Schäfer Tobin von Gorse, Bauer Plover, Jagdmeisterin vom Rookery |
| neue Ziele | Scarp Hold (Räumung, falls gebaut), Folgelage „Wachstein“ | Sonderlage „Die alte Bärin am Wolf Steam“ freigeschaltet |

### 2.3 Die Lagenuhr ohne Drehbuch

Eine Lage wechselt die Stufe auf genau drei Wegen. Die Erzählung gehört nie dazu.

**(1) Hebel durch den Spieler.** Wird ein Lagenvertrag abgerechnet (`quest.status completed`, mit `tier`), bucht `completeContract` im selben Ereignissatz `lage.stage {from, to, by:'lever', quest, tier}`. Die Stufe der Erfüllung wählt den Zweig. Bei einer Abgabe am Schalter wird dieser Satz bei Swipe oder Regenerate wiederverwendet (`runtime.js:1159-1163`). Das Muster ist dasselbe wie bei D1. Neu ist, dass auch *Teilerfüllungen* (T1) und *Unmöglichkeit* Zweige wählen.

**(2) Engine-Fakten.** Diese Fakten werden gelesen:
- ein Clear der aktuellen Instanz eines Lagendungeons, auch durch eine fremde Kompanie (`clearEvents`, `living.js:1034`);
- eine Zählung (`defeatTally`) in einem Lagengebiet;
- ein Befund (§4.4).

Gebucht wird beim nächsten Abgleich (Punkt 3).

**(3) Frist.** Abgeglichen wird nicht in Tick-Prozessen. Es gilt dasselbe *Nachhol-Muster*, mit dem `syncEvents` (`living.js:875`) heute schon Dungeonzyklen und die Tage fremder Kompanien bucht: „the events the passing of time and what happened bring about, in order up to now“. `lagenSync` läuft:
- beim Posten eines Bretts im Sprengel,
- bei einer Abgabe,
- beim Betreten eines Lagengebiets.

Es bucht, was bis jetzt fällig war. Die Frist zählt in Spieltagen ab Stufeneintritt. Spielzeit vergeht nur durch Handlungen des Spielers. Echtzeit spielt keine Rolle (ENT-161).

**Die fünf Verlaufsregeln** gelten für jeden Fristübergang und werden bei der Validierung der Inhalte geprüft:

| | Regel | Kanonbezug |
|---|---|---|
| V1 | Ein Fristübergang erzeugt keine neue Gefahr und hebt kein Level, Fenster oder Bestiarium an. Neue Populationen und Einzelgegner entstehen nur durch Hebel. | ENT-22/65, ENT-05 |
| V2 | Ein Fristübergang kostet den Spieler weder XP noch Geld oder Besitz und löst keinen Kampf aus. | WELT-04 Leitplanke „nie XP/Geld/Kampf“ |
| V3 | Ein Fristübergang tötet keine bekannte Person. Vermisste werden „von anderen heimgebracht“ oder ihre „Spur erkaltet“. | ENT-65 „Alter allein beweist … weder Tod“ |
| V4 | Erlaubte Folgen eines Fristübergangs: Die Gelegenheit schließt sich, eine Stufe wird öffentlich (*Kenntnisstufe*), eine fremde Kompanie übernimmt, Weltzeichen (§2.10), höchstens eine Folgelage. | WELT-04 „kleine engine-eigene Folgen“ |
| V5 | **Angenommenes friert ein.** Solange ein Lagenvertrag aktiv ist, läuft keine Frist der Lage ab. Weltfakten machen kein angenommenes Ziel unmöglich. | heutige Regel: aktive Verträge ohne Frist |

**Wissensweg (ENT-65/82, WELT-05).** Die Lage hat einen tatsächlichen Stand und einen *bekannten* Stand.
- Der bekannte Stand ist das, was die Gilde gehört hat. Er wird mit dem Brett gebucht (`lage.known`) und beim Lesen Spielerwissen, wie heute die Aushänge (ENT-351).
- Wer zwanzig Tage fort war, liest bei der Rückkehr im Brettkopf: „Während deiner Abwesenheit: Goblinzüge – von den Grey Pennants übernommen.“ Die Gilde ist dabei nicht allwissend. Jeder Lagenhinweis hat eine Quelle (Zöllner, Fährleute, Jagdhaus).

**Stufentypen.** Weil Zeit nur schließt und bekannt macht, unterscheidet jede Vorlage:
- *Kenntnisstufen*: Fristübergang erlaubt, zum Beispiel „Die Gilde hört mehr und schreibt eine Untersuchung aus“.
- *Gefahrenstufen*: nur über Hebel.
- *Abschluss*: Fristübergang erlaubt.

Ein Fristübergang darf nur in eine Kenntnisstufe oder in einen Abschluss führen, nie in eine Gefahrenstufe. Der Validator lehnt jede Vorlage ab, die das verletzt.

Populationen, die eine Lage von Anfang an mitbringt (zum Beispiel die angriffslustigen Hechte am Wicker Pool), legt die Engine schon bei der Ziehung im Lagengebiet an. Wenn eine Kenntnisstufe später einen Aushang gegen sie ausschreibt, ist das neues Wissen und keine neue Gefahr.

### 2.4 Slotlogik

Gebaut wird zu denselben Zeitpunkten wie heute (Ankunft, Lesen, implizite Frage; `runtime.js:783/826/943`). Die Engine baut das Brett deterministisch, je `Sprengel | Rang | Tag`. Richtgröße 5, Spanne 4–6.

| Slot | Inhalt | Regel |
|---|---|---|
| **A · Räumung** | 0–1 | Nur wenn ein Dungeonlevel des Sprengels zum Rang passt **und räumbar ist** (§2.7). Gehört der Dungeon zu einer Lage, trägt der Aushang den Lagentext. |
| **B · Kampf** | mindestens 1, meist 1–2 | ZÄHLEN, STELLEN oder Vertreiben. Zuerst aus Lagen (Gefahrenstufen), sonst aus der Grundschicht. **Garantie: jedes Brett hat mindestens einen Kampfauftrag.** |
| **C · Aus der Lage** | 2–3 | Je aktive Lage höchstens ein Aushang pro Brett, in der Zuspitzung zwei, wobei der zweite Slot B füllt. Vorrang: Zuspitzung vor Brennpunkt vor Anzeichen, bei Gleichstand nach `fmix32`. |
| **D · Gelegenheit** | 0–1 | Fest, Markt, Expedition, Sonderwesen. |
| **Auffüllen** | bis 5 | Grundschichtjagd. Keine zwei Aushänge auf dieselbe Population, dasselbe Individuum oder dieselbe Person (exklusive Schlüssel, `activeObjectiveConflict`, `contract_terms.js:307`). |

**Rang.** Die Lagen gehören dem Sprengel, nicht dem Rang. Jeder Aushang trägt Rang und Level. Ein Novice-Brett zeigt die F-Aushänge, ein Proven-Brett die E-Varianten derselben Lagen, sofern die Vorlage welche hat, sonst E-Grundschicht. Beispiel: Die Goblinzüge bieten Novizen Späherarbeit, und Proven sehen dieselbe Lage über die E-Räumung von Mossback 2 mit dem Moss Shaman. Höhere Bretter kosten keinen weiteren Aufruf mehr, weil es keinen gibt (R1 Punkt 12).

**Erzählte Filialen** (`guild.branch`, `world.js:2586`) bekommen nur die Grundschicht. Eine Ausnahme ist eine Filiale in einer Atlassiedlung mit eigenem Pool, was eine spätere Ausbaustufe wäre. Das ist ehrlich. Eine Lage ohne autorierten Ort würde wieder Bindungen aus dem Nichts verlangen.

### 2.5 Levelvarianz ohne Spielerbezug

Das Level kommt **vom Ort und von der Lagenstufe**, nie vom Spieler (ENT-05).

- **Bänder pro Aushang.** Jeder Lagenaushang hat ein autoriertes Band aus den festen F-Fenstern (1-1, 1-3, 4-7, 8-11, 12-14; `validEncounterLevels`). Das konkrete Level wird mit `fmix32` im Band gezogen. Innerhalb einer Lage steigen die Bänder nur über Hebel (Leitsatz 1).
- **Pools mit Spannweite.** Jeder Sprengelpool ist so autoriert, dass Plover Reach „ruhig“ (1–3) neben Wolf Steam „sehr gefährlich“ (8–14) steht. Die 3C-Gefahrengrade sind dabei Autorenhilfe beim Schreiben der Vorlagen, keine Laufzeitschranke. ENT-484 bleibt damit unberührt.
- **Grundschichtjagden** wählen das Fenster gewichtet über alle fünf F-Fenster: 10/25/30/25/10 %. Gezogen wird nur aus Teilgebieten, deren autorierte Fauna das Fenster trägt.
- **Ergebnis.** Ein Novizenbrett an Tag 1 zeigt typischerweise Level 2 bis 9, ein Brett an Tag 12 nach zwei Hebeln 3 bis 11. Das liegt an der Welt und nicht an Alarics Level. Ein Brett mit fünf zu leichten oder fünf zu schweren Aushängen bleibt möglich. Das hat der Nutzer bei .205 bewusst akzeptiert.
- **Populationssperre entschärft.** Lagenpopulationen hängen an *Lagengebieten* (Atlas-Teilgebiet als Engine-Ort, §4.3) statt am generischen Umland. Ein Einstiegsauftrag mit Fenster 1-3 in Plover Reach sperrt also nicht die Wölfe im „Ashbridge countryside“. Das löst R1 Punkt 2.

### 2.6 Startbrett-Garantie: bewältigbarer Kampf Level 1–4

Beim ersten Brett überhaupt (Rang Novice) prüft die Engine, ob ein Kampfaushang die folgenden Bedingungen erfüllt:
- Level 1–4;
- Anker auf diesem Level mit skaliert **HP ≤ 45 und ATK ≤ 15** (R8 Vorschlag 3);
- **Gruppe höchstens 2** (neue Vertragsgrenze `group_cap`, die `hunt_groups` für diesen Vertrag deckelt);
- qtype minor oder standard.

Erfüllt kein Aushang das, fügt die Engine das autorierte **Einstiegsangebot** des Sprengels hinzu. Sie ersetzt dafür keinen anderen Aushang, denn die Spanne erlaubt sechs. Möglichst ist dieses Angebot selbst Teil einer Lage:

| Sprengel | Einstieg (Lage, Ort) | Anker/Level (skaliert) |
|---|---|---|
| Ashbridge | „Schleime am Wehr von Whitewheel“ (Trübes Wasser, Miller's Run) | slime L2: 43 HP / 10 ATK, Gruppe 1 |
| Alderwatch | „Schleime in den Kronobstgärten“ (Zwei Fluten, Bell Vale) oder Ratten im Mühlarm | slime L1–3 |
| Glassmere | „Kristallkäfer in den Spill Meadows“ (Stollen) | arthropod L3: 34 HP / 12 ATK, Gruppe ≤ 2 |
| Blackgate | „Ratten im Futterspeicher der Long Musters“ | rat L1–4: höchstens 26 HP / 10 ATK |
| Crownheart | „Rohrschlangen am Petitioner's Bank“ | serpent L1–3 |
| Asterhall | „Krähenschwärme über Readers' Bend“ | raptor L1–3 |

Das Level wird mit `fmix32` aus 1–4 gezogen. Stufen, die die Wertgrenze verletzen, scheiden aus (Schleim auf L4 hätte 58 HP). Die Population entsteht im **eigenen Teilgebiet** des Einstiegs. Der Aushang heißt nach der Art und nicht nach dem Anker. Das behebt den Titel „arthropod“ aus R1 Punkt 4. Die heutige Ersatzlogik (`introSubstitute`, `guild.js:1907`) entfällt.

### 2.7 Räumungsangebote: Zyklen, Fremdräumung, Annahme, Clear-Credit

**Räumbar** heißt für einen Dungeonlevel *L* des Sprengels am Brettag:

1. Der Rang von *L* passt zum Brett.
2. Die **aktuelle Instanz** `l<n>c<cycle>` ist von niemandem geräumt. Gelesen werden die Clear-Daten in `living.js`, auch die der Kompanien.
3. Es gibt keinen **aktiven** PC-Vertrag auf *L*, egal für welche Instanz.
4. Es gibt keinen **unabgerechneten Clear-Credit** des PCs auf *L* (`q.clear_credit`).
5. Die Instanz wird nicht zurückgesetzt, während er auf dem Level steht. Das ist heute schon so.

Ist *L* nicht räumbar, entfällt der Aushang. Der Brettkopf zeigt dann eine **Lagezeile statt eines toten Angebots**: „Mossback, Ebene 1: geräumt (Grey Pennants), erneuert sich in etwa 2 Tagen.“ Das ersetzt die Notiz von .289 B6 (`guild.js:541-546`).

**Fremdräumung eines gelisteten, nicht angenommenen Aushangs:** Der Aushang wird beim nächsten Brettblick mit Grund zurückgezogen (`listingsGone(..., 'fremd geräumt')`, `guild.js:2259`). Dafür muss ENT-344/DQ1-B in diesem Punkt geändert werden.

**Fremdräumung nach der Annahme:** Der Vertrag bleibt (ENT-344). Die Karte zeigt „wartet auf Erneuerung (etwa Tag 9)“. **Vorschlag Vorrecht:** Ein angenommener Räumungsvertrag reserviert die aktuelle Instanz gegen NPC-Kompanien. `partyEvents` (`living.js:982`) überspringt dann reservierte Level. Das behebt den Verlust von 300 XP und Beute aus U24. Es ist eine Entscheidung, die DQ1-B betrifft.

**Clear-Credit:** Unverändert. Nur das eigene Clear der aktuellen Instanz nach der Annahme zählt (`creditContracts`, `living.js:296`; `clearDone`, `:1143`).

**Lagenkopplung:** Ein Clear, auch ein fremdes, ist ein Engine-Fakt für Lagen. Räumen die Grey Pennants Mossback 1, wechseln die Goblinzüge in den Brennpunkt: „Die Warrens sind leer, und trotzdem brennen Wagen. Woher kommen sie?“ Eine Fremdräumung ist dann keine verlorene Chance mehr, sie bringt die Geschichte voran.

**Dungeonknappheit:** Heute haben nur Ashbridge, Glassmere und Alderwatch F-Räumziele. Die Hauptstädte haben keine. D4 macht daraus einen Weltweg. **Lagen entdecken Dungeons:**
- Scarp Hold über die Goblinzüge;
- Bellwater Crypt über die Zwei Fluten;
- Howling Cleft über die Luchslinie.

Der Atlas kennt sie mit Namen, die Marker binden also genau. Sind sie als Inhalte gebaut (I-P7, ENT-213), werden sie räumbar. Sonst greift der organische Weg über `dungeon.js:110` und `living.js:187 establishEvents`. Seine Standardspannen (Diener L1–5, Wächter L4–8, Boss L5–9) sind dann allerdings nicht die gewünschten L7–12. Empfehlung: Howling Cleft und Scarp Hold bauen.

### 2.8 Erneuerung, Ablauf, Rotation

- **Lagenaushänge bleiben hängen**, solange ihre Lage in der Stufe ist. Dieselbe Aushang-ID wird über Tage weitergeführt („hängt seit Tag 3“). So fühlt sich das Brett wie ein echtes Brett an und nicht wie ein täglicher Neuwurf.
- **Grundschichtjagden rotieren täglich.** Eine Engine-Sperre verhindert dieselbe Population zwei Bretter hintereinander. Das ersetzt die Prompt-Notiz P31, die nachweislich nicht hält (R4 C10).
- **Stufenwechsel:** Nicht angenommene Aushänge der alten Stufe werden mit Grund zurückgezogen („die Lage hat sich verändert“). Angenommene bleiben gültig und bezahlbar (V5).
- **Ablauf:** Aktive Verträge haben weiter keine Frist. Ein Lagenvertrag kann *unmöglich* werden, aber nur durch Engine-Fakten am eigenen Ziel, etwa wenn die Begleitperson im Kampf stirbt (`impossibleEvents`, `guild.js:1097`).
- **Nachrücken:** Nach Ausgang und ein bis zwei Tagen Nachklang rückt die nächste Lage aus der Warteschlange nach. Pro Sprengel sind höchstens drei Lagen aktiv, zuzüglich höchstens einer Sonderlage.

### 2.9 Seltenheit

Seltenes kommt **aus dem Weltbestand**, nicht aus einem Würfel pro Brett. R5 zeigt dazu: Fensterseltenheit lässt sich mit dem Faktor 4,5–5,1 farmen, Weltanker nur mit 0,13–0,17.

- **Sonderlagen.** Jeder Pool enthält ein bis zwei, zum Beispiel „Das Geweih an der falschen Fährte“ oder „Horn Keep erwacht“. Sie haben ein geringes Ziehgewicht und eine *Bedingung*:
  - eine verwandte Lage ist gelöst (Luchslinie → Bärin), oder
  - ein Spieltag ist erreicht, oder
  - ein Ort ist bekannt.
- **Höchstens einmal je Kampagne.** Wird eine Sonderlage nicht gezogen, gibt es sie in dieser Kampagne nicht. Es gibt keinen Ausgleich und kein Pity (ENT-161). Genau das macht Kampagnen verschieden.
- **Kennzeichnung.** Seltene Aushänge tragen auf der Karte „Selten“. Nur sie dürfen qtype *major* tragen, und das nur bei STELLEN ab Level 12.

### 2.10 Regionale Prägung und Weltzeichen

**Regional wirken die Lagen über Inhalt, nicht über Code.**

- **Arten je Reich:**
  - Duskreach: Fronten, Vermisste, Witwenanteile, Vertragsgericht;
  - Valedorn: Fluten, Zehnte, Totenwache, Fährrecht;
  - Caelreth: Lizenzen, Linsen, Spiegelrecht, Akademie;
  - Dominion und Court haben keine Halle. Sie erscheinen als *Grenzlagen* von Crownheart (Eidmarktstraße nach Oath Stair) und Blackgate (Wachkamm, Blue Cinder).
- **Gewichte** der Lagenarten unterscheiden sich je Reich.

**Weltzeichen.** Eine Lage darf genau diese Arten von Spuren hinterlassen:

| Weltzeichen | Schicht | heute möglich? |
|---|---|---|
| Ort entsteht oder wird bekannt (Atlasname, organisch) | D/Ortsbuch | ja (`resolvePlace`, `known.js`) |
| Dungeon wird entdeckt oder etabliert | P-Struktur | ja für Bestand und organisch (`establishEvents`) |
| Population in einem Lagengebiet (fest gefenstert) | Engine | ja (`population.js`), neu ist nur das Lagengebiet |
| Stimmung einer Gruppe oder eines Patrons | V | ja (Haltung) |
| Erzählhinweis zu Preisen, Straßen, Gerede (in Ashbridge kaum Aal, Pippin-Fähre liegt fest) | nur Erzähler | ja. Preise schlägt heute ohnehin der Erzähler vor (`trade.js`), die Engine bucht sie nur. Es gibt keinen Preis-Multiplikator. |
| Färbung vorhandener PULSE-Fenster (Gefahr am Steinbruchpfad = Goblinräuber) | nur Erzähler | ja, nach dem Muster `placeMotif` (`pulse.js`). Es gibt **keinen** neuen Wurf. |
| Begleiter: eine gerettete Person hilft später freiwillig | Party | ja (Konsens; ENT-84 N11-B) |
| Zugang (Gebühr erlassen, Erlaubnis) | P | **nein**, Entscheidung nötig (ENT-84/Forschung E) |

### 2.11 Wiederkehrende Auftraggeber

- **Patronenkreis.** Jeder Sprengel hat drei bis fünf autorierte Patrone aus dem Adressbuch:
  - Ashbridge: Steinmeisterin, Kronzoll, Aalfamilie Hesk am Wicker Pool, Gerbermeister der Hide Yards, Jagdmeisterin vom Rookery;
  - Blackgate: Schreiberin der Lost Company, Vertragsgericht, Hundemeister der Measure;
  - Alderwatch: Lodge der Tempelwarte, Verwalter der Kronobstgärten, Fährleute von Pippin;
  - Glassmere: Akademie, Schleiferhallen, ein Fährmann.
- **Als NPC.** Ein Patron wird als normale NPC-Entität angelegt, wenn er zum ersten Mal in einem Aushang auftaucht. Er hat Identität und Heimat in der D-Schicht und nutzt das vorhandene NPC-Gedächtnis.
- **Gunst ohne Zahl.** Es gibt keine Rufzahl (ENT-20/22). Die *Gildenakte* des Patrons wird aus abgerechneten Verträgen abgeleitet: „Oda Stell – zwei Aufträge, zuletzt Tag 6 (Spuren am Sporn, voll).“
- **Mechanisch** wirkt das nur über Vorlagenbedingungen. Manche Stufen haben einen *Vertrauensaushang*, der erst erscheint, wenn derselbe Patron einen Vertrag voll abgerechnet hat. Gegenspieler-Patrone (Gerber und Fischer) bekommen V-Stimmungen.
- **Für den Erzähler** gibt es eine einzige Zeile mit Akte und Stimmung, nur wenn der Patron in der Szene ist (§4.9).

### 2.12 Modellaufrufe und Latenz

- **Brett: 0 Aufrufe.** Die Komposition ist eine reine Funktion aus Zustand, Saat und Tag. Ihre Ereignisse liegen im Ereignissatz der Brettnachricht. Das heutige `boardRequest`/`parseBoard` mit 3,5–4,7 k Eingabe- und ~1 k Ausgabetoken, 55–58 s typisch und bis 197 s mit Reparatur entfällt. Das gilt für jede Kombination aus Filiale, Rang und Tag.
- **Lesen.** Der Erzähler erzählt das Lesen im normalen Zug. Er bekommt die Lagenzeilen und die Aushangtitel, Ziele und Löhne aber als Engine-Text. Er erfindet keine Aushänge (die Regel bleibt).
- **Pipeline unverändert:** P → Engine → N → X. Keine neue Rolle, kein Zusatzaufruf. Zusätzlicher Kontext: rund 100–250 Token im Sprengel (§4.9).
- **Optional, nicht empfohlen:** ein Stil-Pass für Aushangtexte. Er würde die gesparte Latenz zum Teil wieder aufbrauchen.

### 2.13 Beispielbretter

**(a) Ashbridge, Tag 1, Novice, Kampagne A** (Lagen: Goblinzüge *Anzeichen*, Trübes Wasser *Anzeichen*, Hecht *Gelegenheit*)

```
LAGE IM SPRENGEL ASHBRIDGE                                         Tag 1
 ● Goblinzüge am Steinbruchpfad    Anzeichen   „Wagen brennen am Pfad"
 ○ Trübes Wasser unter der Brücke  Anzeichen   „Fische mit weißen Kiemen"
 ◇ Der Hecht unter der Brücke      Gelegenheit  bis etwa Tag 6
 Mossback, Ebene 1: räumbar (Zyklus 1)
------------------------------------------------------------------------
 A  Räumung: Mossback Warrens, Ebene 1     St. 5  ~150 G   750 XP
 B  Einstieg · Schleime am Wehr (Trübes W.) St. 2    40 G   225 XP  ZÄHLEN 2
 C  Wagenwache am Steinbruchpfad (Goblinz.) St. 5   120 G   750 XP  GELEIT
 B  Keiler in den Burnt Orchards           St. 6   140 G   900 XP  ZÄHLEN 2
 D  Der Hecht unter der Brücke  [Selten]   St. 9   300 G  2025 XP  STELLEN
```

**(b) Ashbridge, Tag 9, dieselbe Kampagne** (Wagenwache und Spuren am Sporn erledigt, Ursache „Schutzgeldbande“; Trübes Wasser verlaufen; Hecht vorbei; neu nachgerückt ist die Luchslinie)

```
LAGE IM SPRENGEL ASHBRIDGE                                         Tag 9
 ● Goblinzüge am Steinbruchpfad    Zuspitzung  „Scarp Hold ist besetzt"
 ○ Die Luchslinie                  Anzeichen
 Archiv: Trübes Wasser – verlaufen (Tag 7): Wicker Pool verlassen
 Mossback, Ebene 1: geräumt (Grey Pennants), erneuert in ~1 Tag
------------------------------------------------------------------------
 C  Bringt den Anführer vor den Kronzoll  ┐ entweder  St. 6  160 G  900 XP
 C  Holt die Steinbrecher heraus           ┘ oder      St. 6  140 G  900 XP
 B  Risse am neuen Schaftrieb (Luchslinie)            St. 5  130 G  750 XP
 B  Goblinspäher am Mossback Rise                     St. 4  110 G  600 XP
```

**(c) Glassmere, Tag 2, Novice** (Lagen: Stollen *Anzeichen*, Nacht der offenen Dächer *Vorbereitung*)

```
LAGE IM SPRENGEL GLASSMERE                                         Tag 2
 ● Der unlizenzierte Stollen       Anzeichen   „Käfer, wo keine sein dürften"
 ◇ Nacht der offenen Dächer        Vorbereitung  Festnacht Tag 4–5
 Glimmerdeep Grotto, Ebene 1: räumbar (Gebühr durch Vertrag erlassen)
------------------------------------------------------------------------
 A  Räumung: Glimmerdeep Grotto             St. 5  ~160 G  750 XP
 B  Kristallkäfer in den Spill Meadows      St. 3    50 G  340 XP  ZÄHLEN 3
 D  Linsenwagen für die Festnacht           St. 2    50 G  300 XP  GELEIT
 B  Luchse im Mastwood (Mirror Weald)       St. 8   210 G 1200 XP  ZÄHLEN 2
```

Blackgate hat keinen Dungeon in der Engine. Sein Brett hat also nie Slot A, solange keine Lage einen Dungeon entdeckt. Das ist ehrlich, und es bleibt sichtbar, *warum*.

---
## 3. Abenteuerkatalog

### 3.0 Lesehilfe

Jede Lage wird hier mit ihren tragenden Aufträgen beschrieben. Die mechanische Erfüllung nutzt sieben Prüfarten. Drei davon sind heute live, vier sind neu (§4.4):

| Prüfart | Status | prüft |
|---|---|---|
| **ZÄHLEN** | live | Tötungen (oder mit `killed_or_fled` auch Vertreibungen) einer gebundenen Population in einem Gebiet nach der Annahme |
| **RÄUMEN** | live | Clear-Credit der aktuellen Dungeoninstanz |
| **ANKOMMEN** | live | REACH-Latch. Hier nur Teilziel, nie der ganze Auftrag |
| **STELLEN** | neu | ein von der Engine erzeugtes Individuum (Kreatur oder NPC) ist tot, hat sich ergeben oder ist aus einem Engine-Kampf geflohen. Was davon voll zählt, bestimmt der Vertrag |
| **GELEIT** | neu | eine von der Engine erzeugte Person ist bei der Ankunft am Zielort in seiner Gruppe |
| **BEFUND** | neu | eine Suchhandlung am Lagenort bei aktivem Vertrag. Die Engine bucht die verborgene Ursache vor der Antwort |
| **SCHONEN / ZAHLUNG** | neu, klein | keine Tötung einer Population nach der Annahme / eine gebuchte Zahlung von mindestens N Gold an eine bestimmte Person |

XP folgen der Formel `round(L·15·Faktor)·5` (minor 1,5 · standard 2 · dangerous 3 · major 5). Gold liegt im F-Leitband (L1–3: 30–80, L4–7: 90–180, L8–11: 200–350, L12–14: 350–600), bei BEFUND mit Faktor 0,6–0,8.

Aushangtexte sind hier zur Lesbarkeit deutsch. Im Produkt stünden sie in der Inhaltssprache der Engine, die UI-Zeilen deutsch (§6.3).

---

### 3.1 Goblinzüge am Steinbruchpfad
*Sprengel Ashbridge · Duskreach, Ashbridge March (Mossback Rise, Scarp Steps) · Front · F, L4–9 · drei Stufen, 4–8 Spielstunden über 5–10 Spieltage*

> **Aushang (Anzeichen):** „Zweimal sind Steinwagen auf dem Alten Steinbruchpfad überfallen worden. Fuhrmann Bram Holt fährt morgen wieder zum Abraum unter Mossback. 120 Gold, wenn Wagen und Mann ankommen. – O. Stell, Mauerbau der Stadt“

**Ausgangslage.** Der Stadtcharakter nennt „goblin raids on the quarry track“. Der Stein für die Mauern kommt aus den Brüchen östlich der Stadt. Jeder hält Mossback für die Ursache.

**Ziel.** Die Überfälle beenden. Wie, entscheidet der Spieler, und was wirklich dahintersteckt, entscheidet die gezogene Ursache.

**Verlauf.**
1. **Anzeichen** (Gefahrenstufe, Goblins L4–7 am Mossback Rise):
   - *Wagenwache* (GELEIT);
   - *Goblinspäher am Mossback Rise* (ZÄHLEN 3);
   - Mossback Ebene 1 als Lagenräumung.
2. **Brennpunkt** (Kenntnisstufe). Hebel: Wagenwache voll, *oder* Späher erfüllt, *oder* ein Clear von Mossback 1 durch irgendwen. Aushang *Spuren am Sporn* (BEFUND an der Quarrymen's Hut).
3. **Zuspitzung**, je nach Ursache:
   - **(a) Kriegshäuptling Rotzahn:** *Rotzahn stellen* (STELLEN, Goblin-Elite L9, dangerous). Ist Scarp Hold gebaut (I-P7), gilt als zweite volle Stufe auch RÄUMEN von Scarp Hold Ebene 1.
   - **(b) Schutzgeldbande** (Menschen treiben die Goblins): zwei Aushänge, die sich ausschließen:
     - Kronzoll: *Bringt den Anführer vor den Kronzoll* (STELLEN NPC: voll = ergeben **und** GELEIT zum Kronzoll; T1 = besiegt oder geflohen);
     - Steinbrecher: *Holt die Steinbrecher heraus* (GELEIT zweier Gefangener nach Ashbridge; voll = beide, T1 = einer).
   - **(c) Flucht vor der Bärin:** Der Befund selbst beendet die Front. Die Goblins fliehen vor etwas aus dem Thornfell. Die Sonderlage *Die alte Bärin am Wolf Steam* wird freigeschaltet (Querverbindung zu 3.3).

**Lösungswege.**
1. Kampf: Späher, Räumung, Rotzahn.
2. Schutz statt Jagd: die Wagenwache. Den Überfall unterwegs kann er ausfechten oder davonfahren. GELEIT zählt die Ankunft, nicht die Toten.
3. Gewaltarm (b): die Gefangenen ohne Kampf herausführen, oder den Anführer zur Aufgabe bringen (Kapitulation nach `surrender.js`) und vor den Zoll führen.
4. Nichts tun: Die Grey Pennants übernehmen (Verlauf).

**Belohnung.**

| Auftrag | Level/qtype | Gold | XP |
|---|---|---|---|
| Wagenwache | 5 std | 120 | 750 |
| Goblinspäher | 4 std | 110 | 600 |
| Spuren am Sporn | 6 std | 100 | 900 |
| Rotzahn stellen | 9 dangerous | 280 | 2.025 |
| Anführer vor den Kronzoll | 6 std | 160 | 900 |
| Steinbrecher heraus | 6 std | 140 | 900 |

**Nachwirkung.**
- *Gelöst:*
  - neuer Ort „Wachstein am Sporn“ (organisch, D);
  - Scarp Hold bekannt (Atlas-D, der Marker bindet genau);
  - Oda Stell wird Patronin, mit dem Vertrauensaushang *Steinzug nach Blackgate* (GELEIT über die Königsstraße, mit Eskortenlinie im Atlas);
  - Erzählhinweis „Wagen fahren ohne Wache“.
- *Verlaufen* (Frist im Brennpunkt 6 Tage, in der Zuspitzung 8 Tage, beide nur ohne angenommenen Vertrag): Die Steinmeisterin heuert die Grey Pennants an. Ihr Wimpel weht am Sporn, und der Stein wird im Gerede teurer.

**Mechanische Erfüllung.**

| Stufe/Auftrag | entscheidet | Ereignis |
|---|---|---|
| Wagenwache | Bram (`npc.lage.<id>.bram`, angelegt bei der Annahme am Fuhrhof) ist bei der Ankunft am Tor von Mossback in seiner Gruppe (`entryCompany`, `living.js:682`), nach der Annahme, vor einem Halt | `scene.moved` durch `bookArrival` (`world.js:4447`), Latch wie REACH (`objectives.js:139`) |
| Wegereignis | Das vorhandene PULSE-Fenster dieser Etappe wird bei der Abfahrt als *Gefahr* mit dem Hinweis „Goblinräuber vom Mossback Rise“ gesetzt (`forced_cue`-Muster). Kein zusätzlicher Wurf | `pulse.rolled` |
| Atlaslinie | Die Engine schreibt bei der Annahme `Route: Ashbridge → Mossback Warrens via Alter Steinbruchpfad` | Renderer `projection.js:38-58` (heute nur in Tests) |
| Brennpunkt | `quest.status completed` der Wagenwache, oder Clear der Instanz von Mossback 1 | `lage.stage` (`by:'lever'` oder `'fact'`) |
| Spuren am Sporn | Suchhandlung an der Quarrymen's Hut (Ort mit Atlasnamen, beim Lesen bekannt) bei aktivem Vertrag | `lage.befund {cause}` vor der Antwort |
| Rotzahn | Individuum mit Bezeichnung *elite* aus dem Lageninhalt (Designation Lock erfüllt). Die erste Suche in Scarp Steps bucht eine Spur (organischer Ort „Rotzahns Lager“), die zweite das Individuum mit 1–3 Begleitern (`hunt_groups`). Todesfakt Quelle Engine nach der Annahme | `ind.*` Tod; `quest.objective` |
| Anführer | NPC (Banditenvorlage L6). Voll = Kapitulation im Kampf **und** Ankunft am Kronzoll in seiner Gruppe | `surrender`-Ausgang, Latch |

**Fehlerfälle.**
1. *Fremde Kompanie.* Die Grey Pennants räumen Mossback 1, während die Wagenwache läuft. Die Lage springt durch den Fakt in den Brennpunkt. Die Wagenwache bleibt gültig und wird bezahlt (V5). Ihr späterer Hebel ist dann wirkungslos (`LAGE_STEPS` idempotent). Der Schreiber sagt: „Die Warrens sind leer, aber Bram will trotzdem Schutz.“
2. *Erfundener Doppelgänger.* Der Erzähler lässt „Rotzahns Bruder“ auftreten, oder die Pennants erschlagen Rotzahn in der Prosa. Ein erzählter Tod eines engine-eigenen Ziels ist kein Kampfausgang, die Firewall weist ihn ab. Der Kontext sagt „Rotzahn lebt (Engine)“. Meldet die Geschichte eine Häuptlingsgestalt in Scarp Steps, bevor Rotzahn erzeugt ist, wird sie *übernommen* und ist Rotzahn (§4.4). Ist Rotzahn schon da, ist sie ein gewöhnlicher Goblin der Population.
3. *Wartende Gefangene.* Alaric sagt den Steinbrechern „wartet hier“ (Party-Modus `wait`) und geht allein nach Ashbridge. Es gibt keinen Latch. Die Karte zeigt „Steinbrecher: nicht bei dir (warten in Scarp Steps)“. Auch eine Behauptung des Erzählers hilft nicht.

---

### 3.2 Trübes Wasser unter der Brücke
*Sprengel Ashbridge · Ashbridge March (Miller's Run, Whitewheel, Sheep Ford, Old Quarry, Wicker Pool) · Fehde und Anomalie · F, L2–7 · drei Stufen*

> **Aushang (Anzeichen, Einstieg):** „Im Oberwasser am Wehr von Whitewheel treiben Schleime, das Rad steht still. Zwei Stück, 40 Gold. Die Fischer vom Wicker Pool sagen, das sei erst der Anfang. – Müller Arn, Whitewheel“

**Ausgangslage.** Der Landschaftskonflikt aus Phase 2 lautet: „Stromabwärts häufen sich kranke Fische.“ Ein Druck aus dem Stadtcharakter ist „tannery stink and quarrels over river rights downstream“. Gerber und Fischer beschuldigen sich gegenseitig.

**Ziel.** Die Ursache der Trübung finden und entscheiden, wer dafür einsteht. Oder bewusst nur die Folgen lindern.

**Verlauf.**
1. **Anzeichen:**
   - *Schleime am Wehr* (ZÄHLEN 2, slime L2 minor). Das ist auch der Startbrett-Einstieg.
   - Kenntnisstufe: nach 3 Tagen *oder* nach Erfüllung folgt der Brennpunkt.
2. **Brennpunkt**, zwei Aushänge:
   - Kronzoll: *Woher kommt die Trübung?* (BEFUND am Crag Beck bei Sheep Ford).
   - Fischer: *Wache am Wicker Pool* (ZÄHLEN 3 angriffslustige Flusshechte, aquatic L4–7). Wer nur diesen erfüllt, schließt die Lage als „Symptom behandelt“: Die Saison ist gerettet, die Ursache bleibt. Später kann die Folgelage *Trübes Wasser, zweites Jahr* gezogen werden.
3. **Zuspitzung**, je nach Ursache:
   - **(a) Laugenfässer der Gerber:** zwei Aushänge, die sich ausschließen:
     - *Nachtwache am Crag Beck* (STELLEN NPC-Gruppe aus zwei Gerberlehrlingen und einem Fuhrmann, Bürgervorlage L2–4; voll = einer ergibt sich und wird zum Kronzoll gebracht; T1 = vertrieben oder besiegt);
     - Gerber: *Diskretion* (GELEIT des Laugenwagens zur Grube bei Blue Pitch; die Fischer verlieren).
   - **(b) Schleimmutter im Tümpel des Old Quarry:** *Die Mutter im Tümpel* (STELLEN slime-Elite L7). Zweite volle Stufe: *Tümpel zuschütten*, also GELEIT der Steinbrecher mit Schuttkarren **und** ZÄHLEN 3 Schleimbrut dort.
   - **(c) Süße Ader:** *Die Ader verschließen* (GELEIT der Maurerin Ilse Marl zum Tümpel **und** ZÄHLEN 2 Schleime, die das süße Wasser anlockt).

**Lösungswege.** Ermitteln und vor Gericht bringen (Kapitulation und Geleit), Partei für die Gerber ergreifen, Symptome jagen, die Mutter töten oder die Ursache handwerklich beheben. Mindestens zwei Wege sind je Ursache gewaltarm.

**Belohnung.**
- Schleime: L2 minor, 40 G / 225 XP.
- Befund: L3 std, 50 G / 450 XP.
- Wache am Wicker Pool: L5 std, 140 G / 750 XP.
- Nachtwache: L3 std, 70 G / 450 XP.
- Diskretion: L3 std, 90 G / 450 XP.
- Mutter im Tümpel: L7 std, 170 G / 1.050 XP.
- Ader verschließen: L4 std, 110 G / 600 XP.

**Nachwirkung.**
- *Fischerweg:* Mutter Hesk wird Patronin (Vertrauensaushang *Aalwehr bei Springflut*). Die Gerber sind kühl (V; Erzählhinweis: die Hide Yards kaufen knapp an).
- *Gerberweg:* umgekehrt.
- *Verlaufen* (Brennpunkt 7 Tage): Die Fischer geben auf. Der Wicker Pool ist verlassen (D-Fakt am Ort), und auf dem Bell Market gibt es kaum Aal. Niemand stirbt.

**Mechanische Erfüllung.**

| Auftrag | entscheidet | Ereignis |
|---|---|---|
| Schleime, Wache | Population im Lagengebiet Miller's Run bzw. Wicker Pool, gebunden beim Posten. Kills nach der Reihenfolge (`huntWhyNot`, `guild.js:368`) | Todesfakten, `huntAllocation` |
| Befund | Suchhandlung in Sheep Ford, am Crag Beck oder am Old Quarry bei aktivem Vertrag | `lage.befund` |
| Nachtwache | NPC-Gruppe, die die Engine beim ersten nächtlichen Warten oder Suchen am Crag Beck erzeugt. Voll = Kapitulation **und** Ankunft am Kronzoll | Ausgang `surrender`, Latch |
| Ader/Tümpel | Latch der Ankunft mit der Person **und** ZÄHLEN, beides nach der Annahme, als zwei Ziele derselben Stufe (`goalState`, `objectives.js:100`) | wie oben |

**Fehlerfälle.**
1. *Der Erzähler erfindet die Ursache vor dem Befund.* Ein Betrunkener in der Schenke beschuldigt die Gerber, die Engine-Ursache ist aber (b). Abhilfe: Der Kontext sagt „CAUSE UNKNOWN: give traces toward Sheep Ford and the Old Quarry, never an explanation“. Der Befund geht vor, und die UI zeigt ihn als einzige Quelle. Ein erzählerischer Widerspruch bleibt als Restrisiko, mechanisch wirkt er nicht.
2. *Swipe nach der Enthüllung.* Der Befund liegt vor der Antwort im Zugsatz. Ein Swipe erzählt dieselbe Ursache neu. Wird die Spielernachricht von „ich suche“ zu „ich gehe“ geändert, wird der Zweig inaktiv. Die Ursache bleibt verborgen, aber unverändert, weil sie bei der Lagenziehung gezogen wurde. Ein Neuwürfeln durch Editieren gibt es nicht.
3. *Abgabe an der falschen Halle.* Abgegeben werden darf in Blackgate (`hallOf`), und der Hebel wird dort gebucht. Der Schreiber in Blackgate hat keinen Lagenkontext für Ashbridge und sagt nur „abgerechnet“. Den Lagenwechsel sieht man in der UI und auf dem nächsten Brett in Ashbridge.

---

### 3.3 Die Luchslinie
*Sprengel Ashbridge · Duskreach, Thornfell (Gorse Crown, Tumbled Grey, Wolf Steam), Dorf Gorse, Jagdhaus Rookery · Weidekonflikt mit Entscheidung · F, L5–11 · zwei bis drei Stufen*

> **Aushang A (Schäfer):** „Am neuen Trieb über Gorse Crown sind drei Lämmer gerissen worden. Zwei Luchse, tot. 130 Gold. – Tobin, Schäfer aus Gorse“
> **Aushang B (Jagdhaus):** „Der Kamm über Gorse Crown ist seit jeher den Luchsen frei. Führt die Herde über den Hirtensteig auf die Weide am Tumbled Grey, und kein Luchs stirbt dabei. 110 Gold. – Jagdmeisterin Wenna, Rookery“

**Ausgangslage.** Aus Phase 2: „Die Jagdhäuser lassen eine Kammlinie für die Luchse frei. Der neue Schaftrieb liegt quer dazu.“ Es gibt keinen Schurken, nur zwei berechtigte Ansprüche.

**Ziel.** Den Konflikt beenden, durch Tötung oder Umlenkung.

**Verlauf.**
1. **Entscheidung.** A und B schließen sich aus.
   - **A:** ZÄHLEN 2 Luchse (feline L4–7, `killed`).
   - **B:** GELEIT des Schäfers Tobin von Gorse in das Teilgebiet Tumbled Grey **und** SCHONEN der Luchspopulation von Gorse Crown ab der Annahme.
2. **Folge nach A:** Das Jagdhaus ist kühl (V). Die autorierte Folgestufe *Keiler am Hang* legt durch den Hebel eine neue Keilerpopulation in Tumbled Grey an (Fenster 4-7, keine Ökosimulation) und bietet ZÄHLEN 3 an.
   **Folge nach B:** Gorse Crown ist als Sommerweide bekannt, die Hirten werden Patrone. Bedingung für die Sonderlage *Die alte Bärin am Wolf Steam*.
3. **Sonderlage, Bärin:** zwei Aushänge auf **dasselbe** Individuum, die sich ausschließen:
   - Horn Exchange *Das Fell der Bärin* (STELLEN `killed`, bear-Elite L11, dangerous);
   - Rookery *Treibt sie aus der Schlucht* (STELLEN, voll = **geflohen** aus einem Engine-Kampf; getötet = T1, und das Jagdhaus ist kühl).

**Lösungswege.** Töten, umlenken, vertreiben. Bei B kann er Luchse unterwegs mit Lärm, Feuer oder Umwegen abschrecken. Erzählerisch ist das frei, mechanisch zählt nur, dass nach der Annahme kein Luchs im Gebiet stirbt.

**Belohnung.**
- A: L5 std, 130 G / 750 XP.
- B: L5 std, 110 G / 750 XP.
- Keiler am Hang: L6 std, 150 G / 900 XP.
- Bärin: L11 dangerous, 320 G / 2.475 XP. Werte: 331 HP, 52 ATK. Das ist ernst gemeint.

**Verlaufen** (Anzeichen 5 Tage): Die Hirten treiben ins Tal zurück, die Linie bleibt frei. Erzählhinweis: Hammel ist billig auf dem Bell Market.

**Mechanische Erfüllung.**

| Auftrag | entscheidet | Ereignis |
|---|---|---|
| A | Population `Gorse Crown#lynx`. Gorse Crown ist als Engine-Gebiet mit Atlasnamen angelegt (`isArea`, `population.js:14`) | Todesfakten |
| B | Latch der Ankunft im Gebiet Tumbled Grey mit Tobin in der Gruppe. SCHONEN = `quest.impossible` für die volle Stufe beim ersten Luchstod nach der Annahme im Gebiet, nur aus einem Engine-Kampf mit der PC-Seite. Die Stufe fällt dann auf T1 | Latch; `impossibleEvents` (`guild.js:1097`) |
| Bärin | Individuum mit `fled` aus einem Engine-Kampf (`e.fled.encounter`, `guild.js:377`) oder Tod | Fakt am Individuum |

**Fehlerfälle.**
1. *Kill im falschen Teilgebiet.* Ein Luchs stirbt in The Quiet Teeth. Er zählt nicht für A. Die Karte sagt „zählt nur in Gorse Crown“. Der Erzähler kennt den Gebietsnamen, weil er ein Atlasname ist und kein erfundener Text. Das entspricht der Option „Gebiet (a)“ aus R5.
2. *Notwehr bei B.* Im PULSE-Fenster greift ein Luchs Tobin an, und Alaric tötet ihn. Die volle Stufe ist unmöglich, T1 bleibt. Die Karte warnt vor der Annahme: „Wird ein Luchs getötet, zahlt das Jagdhaus die Hälfte.“ Das ist eine echte moralische Mechanik ohne Erzählerurteil.

---

### 3.4 Das Jahr der zwei Fluten
*Sprengel Alderwatch · Valedorn, Alder Vale (Bell Vale, Pippin Banks), Pipwater, Kronstraße, Glockenfurt, Bellwater Crypt · Naturereignis · F, L1–8 · drei Stufen*

> **Aushang (Anzeichen):** „Die braune Flut steigt am Pipwater früher als in jedem Jahr seit dem Brand. Die Fährleute in Pippin zahlen für die erste glaubhafte Warnung. Bringt den Botenjungen Kip heil hin. 60 Gold. – Wartmeisterin der grauen Lodge“

**Ausgangslage.** Das ist die Signatur von Valedorn:
- zwei Frühjahrsfluten, die braune Alderflut und die helle Schmelze;
- Fährleute, die für die erste glaubhafte Warnung zahlen;
- Glocken in Bellwater Crypt, die bei Niedrigwasser läuten;
- dazu die grauen Tempelwarte und die Kronobstgärten von Alderwatch.

**Ziel.** Die Flut überstehen, die Warnung bringen und herausfinden, was flussab läutet.

**Verlauf.**
1. **Braune Flut** (Anzeichen):
   - *Pegelbote* (GELEIT von Kip, Alderwatch → Pippin über die Kronstraße). Beide Orte sind Stopps der Kronstraße, also zeichnet der Atlas die Linie. Wegereignis: Hindernis „steigendes Wasser“ oder Gefahr „vom Wasser vertriebene Laubwölfe“ (wolf L2–4).
   - *Schleime in den Kronobstgärten* (ZÄHLEN 3, slime L1–3). Das ist der Einstieg für Alderwatch.
2. **Helle Flut** (Kenntnisstufe ab Tag 3 oder durch Hebel): *Was läutet flussab?* (BEFUND an der Glockenfurt in Bell Vale). Bellwater Crypt wird als Ort mit Atlasnamen angelegt und bekannt. Ursachen:
   - **(a) Totenglocken:** Wasser hat die Toten geweckt.
   - **(b) Glockenschmuggler:** Das Läuten ist ein Signal für Kähne.
3. **Zuspitzung:**
   - (a) zwei Aushänge, die sich ausschließen:
     - Lodge: *Ruhe für die Toten* (RÄUMEN Bellwater Ebene 1; organischer Living Dungeon „überflutete Krypta“ über `establishEvents`);
     - Fährleute: *Die Ersatzglocke* (GELEIT der Glockengießerin Merrit ans Ufer von Bell Vale **und** ZÄHLEN 3 Skelette, die nachts beim Setzen der Glocke aufsteigen). Das ist die Phase-2-Idee „Ein Ersatz am Ufer könnte beides leisten“, auf F verkleinert.
   - (b) *Der Signalmann* (STELLEN NPC; voll = ergeben **und** zum Crown Road Office geführt).

**Lösungswege.** Räumen, die Glocke ersetzen, die Schmuggler fassen, oder nur warnen und die Lage verlaufen lassen.

**Belohnung.**
- Pegelbote: L3 std, 60 G / 450 XP.
- Schleime: L2 minor, 45 G / 225 XP.
- Befund: L5 std, 90 G / 750 XP.
- Ruhe für die Toten: Referenz L5 std, ~170 G / 750 XP.
- Ersatzglocke: L6 std, 160 G / 900 XP.
- Signalmann: L5 std, 130 G / 750 XP.

**Nachwirkung.**
- *Ruhe für die Toten:* Alderwatch hat einen **zweiten Dungeon** mit Zyklen, also künftig regelmäßige Räumangebote. Die Lodge wird Patronin.
- *Ersatzglocke:* Bellwater ist bekannt, aber versiegelt (`sealed` wie Old Crown 1, keine Räumung). Die Fährleute von Pippin werden Patrone.
- *Verlaufen* (Helle Flut 6 Tage): Die Stromstädte stellen eigene Wächter. Bellwater bleibt Gerücht (`reported`, ohne Dungeonstatus). Erzählhinweis: Die Pippin-Fähre liegt drei Tage fest. Das ist nur Gerede, es entsteht kein Reisezwang (ENT-16).

**Mechanische Erfüllung.** GELEIT und ZÄHLEN wie in 3.1/3.2. BEFUND legt den Dungeon an (`lage.mark {kind:'dungeon'}`, danach `dungeon.js:110` und `living.js:187`). RÄUMEN nutzt `creditContracts`, `living.js:296`.

**Fehlerfälle.**
1. *Zweiter Eingang oder anderer Name.* Der Erzähler nennt die Krypta „Bellwater Vault“ oder erfindet einen Nebeneingang. Weil der Befund den Ort vor der Antwort angelegt hat, nennt der Kontext den genauen Namen. `resolvePlace` löst den gleichen Namen auf denselben Ort auf. Ein anderer Name wird ein organischer Ort ohne Dungeonstatus. RÄUMEN bindet nur die Engine-ID.
2. *Fremde Kompanie im neuen Dungeon.* Organische Dungeons bekommen Kompanien aus den Vorgaben. Räumt eine davon vor der Annahme, greift die Räumbarkeitsregel (§2.7): kein toter Aushang, sondern die Zeile „erneuert in etwa 3 Tagen“.

---

### 3.5 Der unlizenzierte Stollen
*Sprengel Glassmere · Caelreth, Spring Hills (Spill Meadows, Singing Banks), Spillwell, Akademie, Schleiferhallen · Fehde und Bedrohung · F, L3–7 · drei Stufen*

> **Aushang (Anzeichen):** „Kristallkäfer auf den Spill Meadows, eine Wegstunde von jeder bekannten Ader entfernt. Drei Stück, 50 Gold. Die Akademie fragt außerdem: Wer gräbt dort ohne Schürftag? – Schleiferhalle am Ostufer“

**Ausgangslage.** Aus Phase 2: „Die Akademie vergibt Schürftage nach Quellhöhe. Ein unlizenzierter Stollen trifft die Ader der Stadt.“ Die Drucklinien des Stadtcharakters sind „students digging where they have no right“ und „academy fees and debts“.

**Verlauf.**
1. **Anzeichen:** *Kristallkäfer* (ZÄHLEN 3, arthropod L3 minor, Gruppe ≤ 2). Das ist der Einstieg für Glassmere.
2. **Brennpunkt:** *Das Loch in den Spill Meadows* (BEFUND). Ursachen:
   - (a) Studenten haben in eine Käferbrut gegraben, zwei sind eingeschlossen.
   - (b) Eine verschuldete Schleiferfamilie gräbt heimlich.
3. **Zuspitzung:**
   - (a) zwei Aushänge, die sich ausschließen:
     - Akademie: *Schließt den Stollen* (STELLEN Brutmutter, arthropod-Elite L6). Die Studenten holen dann laut V3 die Akademiewachen heraus, unverletzt und mit Strafe.
     - Freundeskreis: *Holt Ione und Pell heraus* (GELEIT beider nach Glassmere; voll = beide, T1 = einer).
   - (b) Akademie: *Der Schuldner* (STELLEN NPC; voll = ergeben **und** zur Akademie geführt). Zweite volle Stufe: ZAHLUNG von 60 Gold Schürfgebühr an den Bursar der Akademie für die Familie. Wer zahlt, legalisiert den Stollen.

**Lösungswege.** Brut zerstören, Leute retten (gewaltarm möglich: schleichen, ablenken), den Schuldner stellen oder seine Schuld begleichen.

**Belohnung.**
- Käfer: L3 minor, 50 G / 340 XP.
- Befund: L4 std, 80 G / 600 XP.
- Brutmutter: L6 std, 150 G / 900 XP.
- Studenten: L5 std, 110 G / 750 XP.
- Schuldner: L5 std, 120 G / 750 XP (bei ZAHLUNG bleibt netto weniger, dafür wird die Familie Patronin).

**Nachwirkung.**
- *Studentenweg:* organischer Ort „Iones Stollen“. Die Studenten werden ein Patronenkreis, mit Vertrauensaushang in der *Nacht der offenen Dächer*.
- *Akademieweg:* Die Akademie wird Patronin. Eine optionale Zugangsbelohnung „Glimmerdeep-Gebühr erlassen“ ist eine Entscheidung (ENT-84).
- *Verlaufen* (Brennpunkt 5 Tage): Die Akademie versiegelt den Stollen. Erzählhinweis: Kristall wird in den Schleiferhallen teurer.

**Mechanische Erfüllung.**
- STELLEN, GELEIT und ZAHLUNG wie in §4.4.
- Die Studenten erzeugt die Engine mit dem Befund (`npc.lage.<id>.ione/.pell`), eingeschlossen im organischen Ort „the shaft in the Spill Meadows“.
- Die ZAHLUNG liest eine gebuchte Transaktion an `npc.lage.<id>.bursar` nach der Annahme (`trade.js`/`native_pay.js`, Geld ist P).

**Fehlerfälle.**
1. *Die Studenten laufen in der Prosa voraus.* Anwesenheit ist heute V, die letzte Erzählung gewinnt. Abhilfe in D4: Solange ein GELEIT-Vertrag aktiv ist, sind Anwesenheit und Status der gebundenen Personen engine-eigen (neues Eigentumsfeld in `ownership.js`). Extraktorzeilen, die sie fortschicken oder sterben lassen, werden abgewiesen. Der Kontext sagt: „THE CHARGES Ione and Pell stay with him until Glassmere.“
2. *Eine Studentin stirbt im Engine-Kampf mit der Brut.* Dann gilt T1 mit der verbleibenden Person. Sterben beide, ist der Auftrag unmöglich und scheitert ohne Strafe (`impossibleEvents`). Die Lage wechselt in den autorierten Zweig „Trauer“ (V und D, keine Mechanik).

---

### 3.6 Das tadellose Wanderboot
*Sprengel Glassmere · Glassmere Lakelands (Lens Strand, Upper Ferry), Fest „Nacht der offenen Dächer“ · Gelegenheit mit Rätsel · F, L2–5 · Festfenster Tag 4–5 nach der Ziehung*

> **Aushang (Vorbereitung):** „Für die Nacht der offenen Dächer liegen die Projektionslinsen noch in Upper Ferry. Begleitet den Wagen der Schleiferin Maelis ans Ostufer. 50 Gold. – Schleiferhalle“

**Ausgangslage.** Aus Phase 2: „Ein Wanderboot bietet tadellose Linsen ohne Schleifspuren.“ Dazu der Brauch, dass Lehrlinge in der Festnacht mit Ausschussprismen Trugbilder auf die Segel werfen.

**Verlauf.**
1. **Vorbereitung:** *Linsenwagen* (GELEIT Upper Ferry → Glassmere; Wegereignis Hindernis).
2. **Festnacht** (Brennpunkt): *Wer schleift ohne Spur?* (BEFUND am Liegeplatz des Boots am Lens Strand). Ursachen:
   - (a) Spiegelaale: Der Bootsmann züchtet Aale, deren Häutung natürliche Linsen ergibt.
   - (b) Trugbild-Linsen eines Schwindlers.
3. **Nachklang:**
   - (a) zwei Aushänge, die sich ausschließen:
     - Schleifer: *Räuchert die Aale aus* (ZÄHLEN 3, aquatic L3–5);
     - Bootsmann: *Als Zeuge zur Akademie* (GELEIT des Bootsmanns Fenn zur Akademie). Hier wird der Caelreth-Brauch der lizenzierten Zeugen zur Mechanik.
   - (b) *Der Schwindler* (STELLEN NPC; voll = ergeben **und** zur Schleiferhalle geführt; T1 = geflohen).

**Lösungswege.** Schützen, ermitteln, ausräuchern oder als Zeuge für den Fremden einstehen.

**Belohnung.**
- Linsenwagen: L2 std, 50 G / 300 XP.
- Befund: L3 std, 60 G / 450 XP.
- Aale: L4 std, 110 G / 600 XP.
- Zeuge: L3 std, 80 G / 450 XP.
- Schwindler: L4 std, 100 G / 600 XP.

**Nachwirkung.**
- *Zeugenweg:* Die Aalbucht wird ein organischer Ort, Fenn ein Patron. Er kehrt beim nächsten Fest wieder (Folgelage).
- *Ausräuchern:* Die Schleifer sind zufrieden, die Aalbucht ist leer.
- *Verlaufen:* Nach dem Festfenster legt das Boot ab. Erzählhinweis: Einigen Käufern springen die Linsen.

**Mechanische Erfüllung.** Siehe 3.1/3.2. Das Festfenster ist eine Abschlussfrist (V4), bei der Annahme eingefroren (V5).

**Fehlerfälle.**
1. *Doppelgänger.* Der Erzähler führt ein „zweites Boot“ oder Fenns Zwilling ein. Die Schutzperson ist `npc.lage.<id>.fenn`. Ein `npc.new` gleichen Namens am gleichen Ort wird auf sie gebunden (Identitätsregeln). Die Karte nennt den Namen.
2. *Der Spieler kauft eine Linse und verliert sie.* Der Handel wird normal gebucht. Für die Erfüllung ist das ohne Bedeutung, weil kein Questgegenstand nötig ist. Das ist gewollt (§4.8).
3. *FOMO.* Wer an Tag 8 kommt, findet im Archiv „Das Boot ist weitergezogen“. Er verliert nichts außer dieser Geschichte. Die Frist zählt in Spieltagen, die er selbst verbraucht.

---

### 3.7 Die Namen der Lost Company
*Sprengel Blackgate · Duskreach, Gate Vale, Blackstep (Hollow Beacon, Black Tors), Horn Cape (East Croft, Horn Keep) · Vermisst · F, L8–11 (Proven-Variante E, L18–22) · drei Stufen*

> **Aushang (Anzeichen):** „An der Tafel der Lost Company: die Hornwache von East Croft, fünf Namen, zuletzt gesehen auf dem Weg zum Hollow Beacon. Sucht ihr letztes Lager. 160 Gold. Das Vertragsgericht zahlt mehr, wenn jemand lebt. – Schreiberin Ysolde, Lost Company“

**Ausgangslage.**
- Adressen in Blackgate: Lost Company („Namen vermisster Trupps“), Contract Court, Last Share.
- Landschaftskonflikt am Horn Cape: „Bei Ostwind trägt der Fels Hörner zum falschen Fort.“
- Expedition „Horn Keep erwacht“ und die Witwenanteile von Duskreach.

**Verlauf.**
1. **Anzeichen:** *Das letzte Lager* (BEFUND am Hollow Beacon). Ursachen:
   - (a) Horn Keep ist erwacht. Schattenhunde halten drei Überlebende in der Festung.
   - (b) Desertion: Die Wache verkauft ihre Ausrüstung in Blue Cinder.
   - (c) Falsche Hörner: Zwei Überlebende sitzen in einer Höhle der Black Tors.
2. **Zuspitzung:**
   - (a) *Bei Ebbe nach Horn Keep* (GELEIT der Überlebenden nach East Croft; voll = mindestens 2, T1 = einer). Zweite volle Stufe: STELLEN des „Herrn der Meute“ (wolf-Elite, Art „shadow hound“, L11) **und** mindestens eine Person in East Croft.
   - (b) zwei Aushänge, die sich ausschließen:
     - Vertragsgericht: *Vor das Vertragsgericht* (STELLEN Deserteurführer, Söldnervorlage L8; voll = ergeben **und** zum Contract Court geführt);
     - Witwen: *Der Witwenanteil* (ZAHLUNG von mindestens 120 Gold an den Verwalter des Last Share). Das Geld kann aus der Börse des Ergebenen stammen (`surrenderAssets`, `surrender.js:28`). Dann sind Kapitulation und Zahlung beide engine-gebucht.
   - (c) GELEIT zweier Überlebender aus der Höhle.

**Lösungswege.** Bei Ebbe hinein- und herausschleichen, die Meute stellen, die Deserteure verhandeln lassen oder vor Gericht bringen, den Witwen ihr Recht verschaffen.

**Belohnung.**
- Befund: L8 std, 160 G / 1.200 XP.
- Ebbe-Geleit: L10 std, 260 G / 1.500 XP.
- Herr der Meute (als zweite volle Stufe): L11 dangerous, 330 G / 2.475 XP.
- Vertragsgericht: L8 std, 220 G / 1.200 XP.
- Witwenanteil: L8 std, 200 G / 1.200 XP.

**Nachwirkung.**
- Die Überlebenden bleiben als NPCs, die sich erinnern. Einer kann sich später freiwillig der Gruppe anschließen (ENT-84 N11-B, kein Belohnungssystem).
- Horn Keep wird bekannt.
- Das Vertragsgericht wird Patron.
- Die Sonderlage *Horn Keep erwacht* (E) wird für Proven-Bretter freigeschaltet.
- *Verlaufen* (6 Tage): Die Namen werden gestrichen. Laut V3 bringt ein Fischer aus East Croft die Überlebenden heim. Sie sind dort, gekränkt (V), weil keine Gilde kam.

**Mechanische Erfüllung.**
- Die Überlebenden erzeugt die Engine mit dem Befund. Ab dann sind sie Schutzpersonen.
- Der Latch ist die Ankunft in East Croft (Atlasdorf, als Engine-Siedlung mit Atlasnamen angelegt) oder am Contract Court in Blackgate.
- ZAHLUNG liest die Transaktion an `npc.lage.<id>.lastshare`.

**Fehlerfälle.**
1. *Tod in der Prosa.* Der Erzähler lässt „Garran unterwegs seinen Wunden erliegen“. Der Status einer gebundenen Schutzperson ist während des Vertrags engine-eigen, die Zeile wird abgewiesen. Nur ein Engine-Kampf kann sie töten.
2. *Sechster Überlebender.* Der Erzähler erfindet einen weiteren Überlebenden. Er ist nicht gebunden und zählt nicht. Die Karte listet die drei Namen. Er darf mitgehen und bleibt in der Welt (D), ohne Vertragswert.
3. *Abgabe in Ashbridge.* Das Ziel des Geleits ist East Croft. Erst die Ankunft dort macht den Vertrag fertig, abgeben darf er danach an jeder Halle.

---

### 3.8 Die gepfändeten Körbe
*Sprengel Crownheart · Valedorn, Honeyfields (Combmarket), Abbey Chase (Abbotshorn), Wachsweg · Fehde · F, L4–7 · drei Stufen*

> **Aushang (Anzeichen):** „Der Vogt des Hauses Arlen hat die leeren Körbe der Wanderimker gepfändet. Jetzt holt sich ein Honigbär die vollen. Den Bären stellen: 150 Gold. – Imkermeisterin Bettrin, Honeyfields“

**Ausgangslage.** Aus Phase 2: „Wandervölker von Imkern folgen der Blüte bis zum ersten Hochwasser. Ein Haus pfändet die leeren Körbe.“ In Abbey Chase liefern Tempelbauern Wachs. Crownheart hat bisher kein Räumziel und braucht deshalb gute Lagen.

**Verlauf.**
1. **Anzeichen:** *Der Honigbär* (STELLEN bear L6, nicht Elite).
2. **Brennpunkt**, zwei Aushänge:
   - Imker: *Die Körbe auslösen*. Voll = ZAHLUNG von 80 Gold Pfand an Vogt Harl, *oder* GELEIT des Korbwagens über den Wachsweg nach Abbotshorn (Tempelland, die Pfändung greift dort nicht; beide Orte sind Stopps, der Atlas zeichnet die Linie).
   - Gilde: *Warum jetzt?* (BEFUND in Combmarket).
3. **Zuspitzung** nach dem Befund:
   - (a) Das Haus schuldet dem Tempel Wachs: GELEIT einer Wachsfuhre nach Abbotshorn tilgt die Schuld, und die Körbe kommen frei.
   - (b) Der Pfandschein ist gefälscht: STELLEN des Vogts (NPC; voll = ergeben **und** zum Crown Road Office in Crownheart geführt).

**Lösungswege.** Zahlen, ausweichen, die Schuld begleichen, den Betrug aufdecken, den Bären jagen.

**Belohnung.**
- Bär: L6 std, 150 G / 900 XP.
- Körbe auslösen: L4 std, 120 G / 600 XP (bei Zahlung netto 40 G, dafür sind die Imker Patrone).
- Befund: L4 std, 70 G / 600 XP.
- Wachsfuhre: L5 std, 120 G / 750 XP.
- Vogt: L5 std, 140 G / 750 XP.

**Nachwirkung.**
- Die Imker werden Patrone.
- Das Haus Arlen ist kühl oder gestürzt (V und D).
- *Verlaufen* (6 Tage): Die Imker ziehen weiter nach Süden. Erzählhinweis: In Crownheart ist Honig knapp.

**Fehlerfälle.**
1. *Zahlung an die falsche Person.* Alaric zahlt „Harls Mann“, eine Figur des Erzählers. Eine Zahlung an eine andere Entität zählt nicht. Die Karte nennt den Empfänger („Vogt Harl, Gildenakte“). Der Planner löst den Empfänger über Szenenhandles auf (Muster `identifiesRecipient`, `surrender.js:14`). Eine Fehlzahlung bleibt eine echte, gebuchte Zahlung. Das ist hart, aber ehrlich.
2. *Der Bär zählt doppelt.* Der Bär ist zugleich Mitglied einer Bärenpopulation, für die er eine Grundschichtjagd hat. Die Zuweisung „ein Ende, ein Vertrag“ (`huntAllocation`) bedient zuerst STELLEN, weil das Individuum reserviert ist. Die Jagd zählt ihn nicht.

---

### 3.9 Skizzen weiterer Lagen

- **Zwei Richtmaße** (Asterhall, Star Basin, Fallen Meridian; Untersuchung).
  - Zwei Gewichte tragen ein echtes Siegel.
  - BEFUND im Messhof, GELEIT einer Messmeisterin vor den Rat der Siegel.
  - Kampfteil: Glasfüchse in Seal Heath. Die Fauna ist noch einem Anker zuzuordnen.
  - Zeigt, dass eine Lage fast ohne Kampf auskommt.
- **Gastmarkt an der Eidmarktstraße** (Crownheart → Rookfair → Oath Stair; Grenzlage ins Dominion).
  - Pferdemarkt mit Gästen aus dem Dominion.
  - GELEIT eines koboldischen Händlerzugs. Er ist NPC-Art, also sapient; Kobolde stehen auf der Schutzliste von ENT-293 und sind nie Ziel.
  - Der Brauch der „zweiten Schale“ als Erzählhinweis.
  - Bringt Dominion-Kultur auf ein Brett, ohne dass das Dominion eine Halle braucht.

---
## 4. Mechanische Grundlage

### 4.1 Zwei Ebenen: Lage und Vertrag

| | Lage | Vertrag |
|---|---|---|
| Was | Weltdatensatz mit Stufen, Ursache, Weltzeichen | Gildenvertrag `kind:'guild_contract'` (v2-Ziele) |
| Wer schreibt | nur die Engine: Brett, Abgabe, Befund, `lagenSync` | nur die Engine: Annahme, Latches, Abgabe |
| Zahlt | **nie** | ausschließlich `completeContract` (`guild.js:1017`) |
| Liest | abgerechnete Verträge (mit Erfüllungsstufe), Clears, Zählungen, Befunde, Spieltag | Engine-Fakten (Todesfakten, Clear-Credit, `scene.moved`, Transaktionen) |
| Erzählung | sieht den bekannten Stand und kann ihn nie ändern | sieht Ziele und kann sie nie erfüllen (Firewall wie heute) |

Die Trennung ist der Kern der Zuverlässigkeit. Eine Lage kann noch so lebendig wirken, an der Vergütungsmechanik ändert sich nichts. Die Abrechnung bleibt das solide Teilsystem, das R4 bestätigt.

### 4.2 Der Lagenzustand im Ereignisprotokoll

| Ereignis | geschrieben von | im Ereignissatz von |
|---|---|---|
| `lage.drawn {sprengel, lagen:[{id, vorlage, ursache, reihenfolge}], tag}` | `lagenSync` beim ersten Brett im Sprengel | der Brettnachricht |
| `lage.known {id, stufe}` | Brett posten/lesen | Brett- bzw. Lesezug (wie ENT-351) |
| `lage.stage {id, from, to, by:'lever'\|'fact'\|'lapse', ref}` | `completeContract` (Hebel) oder `lagenSync` (Fakt, Frist) | Abgabe-Spielernachricht oder Zug des Abgleichs |
| `lage.befund {id, ursache, quest}` | Befund-Handler **vor** der Antwort | Zugsatz |
| `lage.mark {id, art, ref}` | mit `lage.stage` | derselbe Satz |
| `lage.closed {id, ausgang:'gelöst'\|'verlaufen'\|'fremd', by}` | `lagenSync` oder `completeContract` | derselbe Satz |

- **Reducer:** `LAGE_STEPS` kommt aus der Vorlage, nach dem Muster von `QUEST_STEPS` (`domain.js:89-100`):
  - Ein Schritt gilt nur, wenn `from` dem aktuellen Stand entspricht. Sonst wird er nach `q.audit` abgewiesen.
  - Ein wiederholter Schritt ist wirkungslos.
  - `absoluteMismatch` (`host.js:107`) wird um `lage.stage.from` erweitert. Fehlt eine frühere Buchung, stoppt der Fold, statt still Unsinn zu rechnen.
- **Eigentum:** `lage.*` ist engine-eigen (`ownership.js`). Extraktorzeilen, die eine Lage betreffen, weist die Firewall ab (`lage_owned`, analog `guild_completion`, `firewall.js:310-330`).
- **Inhaltsvalidierung beim Laden:**
  - Keine Gefahrenstufe hängt an einer Frist (V1).
  - Kein Fristübergang erzeugt Kampf, Kosten oder Tod (V2/V3).
  - Jeder Aushang hat ein F-Fenster.
  - Jede Atlasreferenz existiert im Namensauszug (§4.3).

### 4.3 Abbildung auf vorhandene Primitive

| Brauch in D4 | vorhandener Baustein (A0) | Änderung |
|---|---|---|
| ZÄHLEN | `huntWhyNot` `guild.js:368`, `huntAllocation` `:428`, `count_rule` `killed`/`killed_or_fled` `:300-340`, Reihenfolgemarken `sinceTaken` `living.js:323` | Gebiet ist ein Lagengebiet mit Atlasnamen statt Freitext |
| RÄUMEN | `creditContracts` `living.js:296`, `clearDone` `:1143`, `clearReference` `:1127` | Räumbarkeitsprüfung vor dem Aushang (§2.7), optional Vorrecht in `partyEvents` `:982` |
| ANKOMMEN / Latch | `latchEvents` `objectives.js:139`, `activeAt`, Halt-Grenze, `bookArrival` `world.js:4447` | `LATCHING` (`objectives.js:28`) um GELEIT und BEFUND erweitern |
| Ziele, Stufen, Teilerfolg | `goalState` `objectives.js:100`, `tiers.full` (zwei Alternativen schon validiert), T1 50 %, `contractSettlement` `guild.js:974` | `bookTerms` (`contract_terms.js:249`) schreibt endlich mehr als eine volle Stufe |
| Unmöglichkeit | `impossibleEvents` `guild.js:1097` | wird auch von SCHONEN und vom Tod einer Schutzperson ausgelöst |
| Exklusivität | `activeObjectiveConflict` `contract_terms.js:307` | neuer Schlüssel `lage:<id>:<stufe>` für Entscheidungspaare |
| Rückzug mit Grund | `listingsGone` `guild.js:2259` | Gründe „fremd geräumt“, „Lage verändert“, „Lage entschieden“ |
| Individuen vor der Antwort | `quarry.js` (`chosenQuarry`, Tier mit ID vor der Antwort) | Muster für STELLEN |
| Begleitende Person | `entryCompany` `living.js:682`, `journeyCompanion`, `quest.journey` `arrival.js:117-122`, Party `following` | Muster für GELEIT |
| Kapitulation | `surrender.js` (`negotiators`, `surrenderAssets`) | Ausgang „ergeben“ als Erfüllung |
| Zahlung | `trade.js`, `native_pay.js`, `finance_evidence.js` | Leser „Zahlung ≥ N an ID nach Annahme“ |
| Zeitnachholung | `syncEvents` `living.js:875` | dasselbe Muster für `lagenSync` |
| Erzählerfärbung | `placeMotif` / `playOf` in `pulse.js` („only a line for the narrator“) | Lagenmotiv für vorhandene Fenster, ohne Wurf |
| Ortsanlage, Wissen | `resolvePlace` `world.js:224`, `place_refs.js:34`, `known.js boardPlaceEvents` | Orte mit Atlasnamen aus einem Namensauszug |
| Organische Dungeons | `dungeon.js:110`, `establishEvents` `living.js:187` | Lagenthema und Spannen aus dem Inhalt |
| Eskortenlinie | `projection.js:38-58` (nur Tests) | Die Engine schreibt `Route: A → B via <Straße>` aus der Straßentabelle |

**Atlas-Namensauszug.** Ein Bauschritt extrahiert aus den Platten nur *Namen und Eltern*: Landschaften, Teilgebiete, D/R/H/F/site, Dörfer und Straßen mit Stopps. Ergebnis ist `content/atlas_names.json`.
- Es gibt keine Geometrie und keine Grenzen (WERKSTATT §5).
- Die Engine legt einen Lagenort erst an, wenn eine Lage ihn braucht, über das vorhandene Ortsbuch. Es entsteht keine zweite Ortsverwaltung (ENT-485).
- Weil der Name exakt passt, bindet der Atlas ihn genau (`projection.js:113-116`). Das behebt nebenbei die „Ohne genaue Lage“-Marker der heutigen Jagdgründe (R6 §6.4).

### 4.4 Neue Primitive und die Bindungsdoktrin

**Bindungsdoktrin.** Die fünf Regeln kommen aus den echten Vorfällen R4 C2/C4/C12:
1. Die Identität existiert, bevor die Szene erzählt wird. Die Engine erzeugt sie mit ID und sagt sie dem Erzähler.
2. Ein erzählter Doppelgänger wird *übernommen*, solange das Ziel noch nicht erzeugt ist. Danach ist er ein gewöhnliches Wesen ohne Vertragswert.
3. Gebundene Schutzpersonen haben während des Vertrags engine-eigene Anwesenheit und engine-eigenen Status.
4. Es gibt keine Freitext-Empfänger und keine Freitext-Orte. Empfänger sind IDs, Orte tragen Atlasnamen.
5. Es gibt keine Questgegenstände (§4.8).

**STELLEN** (Einzelgegner):
- *Bindung:* `ind.lage.<id>.<key>` ist eine Kreatur (Anker und Bezeichnung *elite* aus dem Inhalt, das ist der Designation Lock) oder ein NPC aus einer Vorlage.
- *Erzeugung* ohne Würfel und ohne Frustschleife: Bei aktivem Vertrag bucht die erste Suche oder Ankunft im Zielgebiet eine **Spur** (ein organischer Ort, z. B. „Rotzahns Lager“). Die nächste Suche oder Ankunft dort bucht das **Individuum**, mit Gefolge nach `hunt_groups`.
- *Erfüllung:* Todesfakt aus einem Engine-Kampf nach der Annahme (Quelle Engine, Begegnung), oder Kapitulation (NPC), oder `fled` (Vertreibung). Welche Ausgänge voll und welche T1 zählen, steht im Vertrag.
- *Leistungsschlüssel:* `ind:<id>`.
- *Übernahme:* Meldet die Geschichte im Zielgebiet ein Wesen gleicher Art mit Elite- oder Anführerbezug, solange das Individuum noch nicht existiert, wird das Individuum an dieser Stelle erzeugt. So bindet heute schon `takeOver` (`population.js`) erzählte Kreaturen an Populationen.

**GELEIT** (Begleitung, Rettung, Eskorte):
- *Bindung:* `npc.lage.<id>.<key>` wird bei der Annahme am Abholort oder mit dem Befund am Fundort erzeugt.
- *Folgen:* Die Person folgt über den vorhandenen Party- bzw. Schutzbefohlenenweg, mit Konsens.
- *Erfüllung:* Latch bei `scene.moved` an den Zielort (oder darunter) durch `bookArrival`, wenn die Person in `entryCompany` ist. Nach der Annahme, vor einem Halt.
- *Eigentum:* Anwesenheit und Status der Person sind engine-eigen, solange der Vertrag aktiv ist. Das ist die einzige neue P-Ausnahme von der V-Regel „latest narration wins“ für Anwesenheit.
- *Unmöglichkeit:* Tod im Engine-Kampf.
- *Leistungsschlüssel:* `geleit:<person>:<ziel>`.
- *Atlas:* Die Route wird aus der Straßentabelle geschrieben, wenn Start und Ziel Stopps derselben Straße sind. Sonst gibt es nur den Zielmarker (`projection.js`: „Aus Start und Ziel allein wird kein Verlauf errechnet“).

**BEFUND** (Untersuchung mit Ergebnis):
- *Bindung:* Die Ursache wurde bei `lage.drawn` gezogen und ist engine-eigen.
- *Erfüllung:* eine Suchhandlung (`activity` vom Typ Suche) am Befundort oder darunter, bei aktivem Vertrag. Die Engine bucht `lage.befund` und gegebenenfalls `lage.mark`: Ort, Dungeon, Personen. Das geschieht **vor** der Antwort. Der Erzähler bekommt „THE FINDING“.
- *Abgabe:* Sie ist der Bericht (ENT-76).
- *Leistungsschlüssel:* `befund:<lage>:<stufe>`.
- Anders als REACH beweist BEFUND Erkenntnis (GPT-Grenze 1 zu Forschung D). Das Ergebnis verzweigt die Welt, und deshalb ist ein Befund nicht langweilig.

**SCHONEN:** Eine negative Bedingung über Todesfakten. Beim ersten Tod eines Mitglieds der Population im Gebiet nach der Annahme, aus einem Engine-Kampf mit der PC-Seite, wird die volle Stufe unmöglich.

**ZAHLUNG:** Eine gebuchte Transaktion an eine Empfänger-ID von mindestens N Gold nach der Annahme. Leistungsschlüssel ist die Transaktions-ID. Geld bleibt P.

### 4.5 Entscheidungen als Vertragswahl

Wo eine Lage einen Konflikt hat, bietet sie zwei Aushänge mit demselben exklusiven Schlüssel `lage:<id>:<stufe>` an.

- **Annahme:** Nimmt der Spieler einen an, wird der andere mit dem Grund „Lage entschieden“ zurückgezogen.
- **Aufgabe:** Gibt er den angenommenen Auftrag auf, wird der andere neu ausgeschrieben, sofern die Stufe noch offen ist. QUEST-10 verlangt genau das: „Weiterhin bestehende Lage nach Aufgabe neu ausschreibbar, ohne Doppelvergütung.“
- **Was die Wahl trägt:** Gespräch, Täuschung und Verhandlung bleiben frei erzählt. Mechanisch zählt die *angenommene* Seite. Das ist weniger fein als eine Erzählerentscheidung, aber verlässlich. Und es ist eine echte Wahl, die der Spieler bewusst trifft.

### 4.6 Swipe, Edit, Regenerate, Reload

| Fall | Verhalten |
|---|---|
| Brett gepostet, dann Swipe | Das Brett ist eine reine Funktion aus Zustand, Saat und Tag. Neuberechnung gibt dasselbe Ergebnis, und `lage.drawn`/`lage.stage` stehen im Brettsatz. Es gibt keinen Modellaufruf, der anders antworten könnte. |
| Abgabe mit Lagenhebel, dann Swipe/Regenerate | Der Abgabesatz liegt in der Spielernachricht und wird wiederverwendet (`runtime.js:1159-1163`). Es gibt keinen zweiten Hebel und keine zweite Zahlung. |
| Befund oder Individuum enthüllt, dann Swipe | Beides liegt vor der Antwort im Zugsatz (wie `quarry`). Der Swipe erzählt dasselbe Ergebnis neu. |
| Spielernachricht vor der Enthüllung editiert | Der Zweig wird inaktiv (`revisions.js`), die Enthüllung fällt aus dem Fold. Die Ursache bleibt dieselbe, weil sie bei der Ziehung festgelegt wurde. Neuwürfeln durch Editieren gibt es nicht. |
| Eine Frist ist im inaktiven Zweig abgelaufen | Der Abgleich liegt im Satz jenes Zugs. Fällt der Zug weg, gilt die Frist als noch nicht verbucht, und der nächste Abgleich holt sie deterministisch nach. |
| Reload | `foldChat` (`host.js:179`) baut Lagen wie Verträge aus den Sätzen neu auf. Es gibt keinen zweiten Speicher. |
| Erzählung widerspricht nach einem Swipe dem Befund | Mechanisch wirkt das nicht. Die UI zeigt den gebuchten Befund. |

### 4.7 Schutz vor Doppelzahlung

- **Ein Zahlweg.** Alles läuft über `completeContract` mit den vorhandenen Schichten: Aktivstatus, `QUEST_STEPS`, `absoluteMismatch`, Replay-Prüfer (`tools/replay/mechanical_invariants.mjs`).
- **Die Lage zahlt nie.** Weltzeichen sind keine Zahlungen. Patronengunst ist keine Zahl.
- **Neue Leistungsschlüssel** (`ind:`, `geleit:`, `befund:`, Transaktions-ID) verhindern doppelte XP, wenn sich zwei Verträge eine Tat teilen.
- **Ein Ende, ein Vertrag** (ENT-420). Reservierte Individuen werden zuerst ihrem STELLEN-Vertrag zugewiesen.
- **Ein Hebel pro Vertrags-ID.** Eine Lagenstufe kann ein Vertrag nur einmal bewegen. Der zweite Hebel derselben Stufe ist wirkungslos.
- **Entscheidungspaare.** Durch die Exklusivität kann ein Spieler nicht beide Seiten einer Fehde kassieren.

### 4.8 Haltung zu RECOVER

**RECOVER bleibt pausiert. D4 braucht es nicht.**

- **Warum.** Die schlimmste Bindungsfehlerklasse war ein *Gegenstand*, der freie Erzählung überleben musste: 15 Blockaden in K8–K15, GIVE-DESK, DROP, Kopien. D4 holt Vielfalt stattdessen aus Personen (GELEIT), Individuen (STELLEN), Erkenntnis (BEFUND) und Entscheidungen. Bei all diesen erzeugt die Engine die Identität selbst.
- **Gegenstände als Kulisse.** Gegenstände kommen als Farbe vor: das Abzeichen der Hornwache, eine Linse, ein Pfandschein. Kein Auftrag hängt an ihnen. Lässt der Spieler sie fallen, passiert mechanisch nichts.
- **Später möglich:** ein *Beweisstück*, das die Engine beim BEFUND erzeugt und dabei sofort bindet (ENT-431-Modell, „der Gegenstand zählt, nicht der Ort“). Erst wenn ENT-436 (Übergabe am Schalter ist Abgabe) und ENT-440/441 (Kauf, Aufheben) gebaut und natürlich getestet sind. Dann gibt es eine Stufe „Beweisstück vorlegen“ als **zweite** volle Stufe, nie als einzige.

### 4.9 Was der Erzähler erfährt: gerade genug

Der Kontextblock steht neben `boardState` (`context.js:1035`) und den OFFICIAL GUILD OFFERS (`:1210`). Er erscheint **nur im Sprengel** (in der Halle, in Lagengebieten, auf Lagenstraßen) und hat ein festes Budget:

```
REGION SITUATIONS (guild knowledge, Ashbridge – background only; never state an outcome,
a cause or a new stage):
- Goblin raids on the old quarry track – focal: the Warrens stand empty, yet carts still
  burn; tracks lead east toward the spur. (source: the stone-master)
- Clouded water below the bridge – signs: Wicker Pool fishers find white-gilled fish;
  cause unknown – give traces only. (source: the miller of Whitewheel)
SCENE CORE (contract "Tracks at the spur"): the Quarrymen's Hut on Scarp Steps; what a
search finds is the engine's.
PATRON: Oda Stell, stone-master – guild file: 1 contract (cart guard, full, day 2); warm.
```

Mit einem Befund im selben Zug kommt hinzu:

```
THE FINDING (engine, this turn): a weathered survey plan in the hut marks a walled spur
above the quarries – Scarp Hold – and the prints by the door are men's boots, not goblin
feet. Narrate how he finds it; add no other cause.
```

- **Budget.**
  - Höchstens drei Lagenzeilen à 160 Zeichen.
  - Szenenkern 250 Zeichen.
  - FINDING/TARGET/CHARGES 250 Zeichen.
  - Patron 120 Zeichen.
  - Typisch sind 400–700 Zeichen (100–180 Token), höchstens ~900. Außerhalb des Sprengels: 0.
- **Nicht verwendet:**
  - kein Lorebook (dort sind 75 von 80 Einträgen belegt);
  - keine Ursache vor dem Befund;
  - keine Fristen in Tagen;
  - keine Ausgänge anderer Zweige.
- **PULSE:** Lagenmotive laufen über den vorhandenen Motivkanal. Ein Beispiel ist „a danger on this road is the goblin raiders of Mossback Rise“, nur wenn das Fenster ohnehin offen ist.

### 4.10 Altlasten einzäunen

- Der `story_outcome`-Weg in `contractReady` (`guild.js:901`) ist für Lagenverträge gesperrt. Nur v2-Ziele gelten.
- Extraktorregel 21 (`quest.ready` MUSS) wird zum Hinweis herabgestuft.
- Das Verb ESCORT der alten Familien bleibt dormant. GELEIT ist ein neues, v2-natives Ziel.
- `boardState` lernt die neuen Arten (Geleit, Untersuchung, Einzelgegner). „delivery“ entfällt.

---

## 5. Spielerlebnis und UI

Alles hier erweitert das vorhandene Gildenbuch (`src/ui/stage/guild.js`), die Bühne und den Atlas. Es entsteht keine neue Oberfläche.

### 5.1 Das Brett: Lagenkopf und Gruppen

Der Brett-Tab bekommt über den Karten den **Lagenkopf** (Beispiele in §2.13): zwei bis vier Zeilen mit Name, Stufenwort, Dringlichkeit und Quelle, dazu die Dungeonzeile mit dem Zyklusstand. Darunter stehen die Karten in zwei Gruppen:
- **„Aus der Lage“**, wobei Entscheidungspaare mit einer Klammer „entweder / oder“ verbunden sind;
- **„Ständige Arbeit“** (Räumung, Jagd).

**Dringlichkeit** wird ehrlich, aber ohne Countdown-Optik angezeigt:
- „ruhig“ bei mehr als 5 Tagen;
- „einige Tage“ bei 3–5;
- „drängt (≈ 2 Tage)“ darunter;
- „eingefroren – du hast angenommen“.

### 5.2 Die Karte

```
┌ AUS DER LAGE · Goblinzüge am Steinbruchpfad · Brennpunkt ─────────── ◆ ┐
│ Spuren am Sporn                                   Stufe 6 · Novice     │
│ Auftraggeberin: Oda Stell, Mauerbau  ·  Gildenakte: 1 Auftrag (voll)   │
│ „Die Warrens sind leer, und trotzdem brennen Wagen. Seht euch die      │
│  verlassene Hütte der Steinbrecher an, oben am Sporn."                 │
│ Ziel        Durchsuche die Quarrymen's Hut (Scarp Steps).              │
│ Gefahr      Felsbänder · Goblins Stufe 4–7 · Gruppen 1–4 · Standard     │
│ Lohn        100 Gold · 900 XP                                          │
│ Ohne Eingreifen  Die Steinmeisterin heuert die Grey Pennants an.       │
│ [Annehmen]  [Im Atlas]                                    hängt seit T3 │
└────────────────────────────────────────────────────────────────────────┘
```

**Neu auf der Karte:**
- Lagenband mit Stufe;
- Patron mit Gildenakte;
- Gefahrenzeile auf Deutsch (Fenster, Gruppengröße aus `hunt_groups`, qtype als Wort);
- **XP-Vorschau**, weil `questXp` deterministisch ist (R8 §5);
- **Lösungswege** bei mehreren vollen Stufen („Voll: Rotzahn tot · oder Scarp Hold Ebene 1 geräumt“);
- die Zeile **„Ohne Eingreifen“**;
- Familienzeichen im `signet`.

Ein Entscheidungspaar zeigt außerdem: „Wer dies annimmt, schlägt das andere aus.“

### 5.3 Fortschritt

Die v2-Checkliste (Erfüllt / Offen / Unerfüllbar) bleibt und wird um Personen und Individuen ergänzt:

```
Holt die Steinbrecher heraus                                   Stufe 6
  ○ Hal und Joss bei dir       Hal ✓ · Joss: wartet in Scarp Steps
  ○ Ankunft in Ashbridge
  Teilstufe (T1): einer von beiden  –  50 %
Rotzahn stellen
  ✓ Spur gefunden  (Rotzahns Lager)
  ○ Rotzahn  –  tot · oder geflohen = Teilstufe
```

Die Siegelmarken des Gildenscheins (`slipMarks`, `guild.js:867`) werden endlich angezeigt. Der Systemsatz „QUEST READY“ kommt aus der Engine (`goalState`) und nicht mehr aus dem Extraktor. Damit ist TECH-22 erledigt.

### 5.4 Lagenchronik (Archiv)

```
LAGEN · ASHBRIDGE
Tag 2   Goblinzüge     Wagenwache erfüllt (du)              → Brennpunkt
Tag 4   Goblinzüge     Befund: Schutzgeldbande, nicht Goblins
Tag 7   Trübes Wasser  niemand kam                           → verlaufen
                       Wicker Pool verlassen · Aal knapp
Tag 9   Goblinzüge     Steinbrecher befreit (du, voll)       → gelöst
                       Neuer Ort: Wachstein am Sporn · Scarp Hold bekannt
```

Die Chronik ist die Antwort auf „meine Kampagne ist anders“. Sie ist zugleich die Erinnerung des Spielers, wenn er nach Wochen zurückkehrt.

### 5.5 Atlas

- **Bekannte Ziele aktiver Verträge** behalten das goldene Zielzeichen. Weil Lagenorte Atlasnamen tragen, sitzen sie *genau*: Quarrymen's Hut, Gorse Crown, Bellwater Crypt.
- **Eskortenlinien:** Die Route schreibt die Engine. Der vorhandene Renderer zeichnet zum Beispiel „Ashbridge → Mossback Warrens · Alter Steinbruchpfad“ und „Alderwatch → Pippin · Kronstraße“.
- **Brennpunkt (neu):** Eine bekannte Lage ab dem Brennpunkt färbt ihr *Teilgebiet* schraffiert, ohne Punkt. Suchgebiete bleiben damit unscharf, wie ENT-485 es will. Die Beschriftung zeigt Name und Stufe. Das braucht eine kleine Ergänzung zu ENT-485/488, denn bisher werden nur aktive Verträge markiert.
- **Weltzeichen** (Wachstein am Sporn, Iones Stollen) erscheinen als bekannte Orte. Wo ihr Name im Atlas fehlt, stehen sie am Blattrand, wie heute.

### 5.6 Was der Spieler bewusst nicht sieht

- die verborgene Ursache vor dem Befund;
- die genaue Fristzahl;
- die Warteschlange;
- Sonderlagen, die nicht gezogen wurden.

Kein Spoiler unbekannter Orte (ENT-69): Ein Lagenort wird erst mit dem Lesen des Aushangs oder dem Befund bekannt.

---

## 6. Kosten, Latenz, Integrationsaufwand

### 6.1 Laufzeit

| | heute (A0 .292) | D4 |
|---|---|---|
| Modellaufrufe pro Brett | 1–2 (`ask(...,'board')`, temp 0.6, 3.000 max) | **0** |
| Latenz pro Brett | 55–58 s typisch, 167–197 s Ausreißer | Engine-Rechnung, Millisekunden |
| Aufrufe für Ränge und Filialen | einer je Filiale × Rang × Tag | 0 |
| Pipeline pro Zug | P + N + X | unverändert |
| Zusätzliche Kontexttoken | – | 0 außerhalb, ~100–180 typisch und ≤ 230 im Sprengel |
| Lorebook | 75/80 | unverändert |

### 6.2 Module

| Modul | Arbeit | Aufwand |
|---|---|---|
| `src/v4/lagen.js` (neu) | Ziehung, Reducer, `LAGE_STEPS`, `lagenSync`, Validierung, Aushangemission, Wissensstand | **L** |
| `guild.js` | deterministischer Brettbauer anstelle von `boardRequest`/`parseBoard` (das alte Verhalten bleibt eine Zeitlang hinter einem Schalter); Räumbarkeitsprüfung; neue Einstiegsregel; Hebel in `completeContract`; Rückzugsgründe | **M–L** |
| `contract_terms.js`, `objectives.js` | Blöcke STELLEN, GELEIT, BEFUND, SCHONEN, ZAHLUNG; `LATCHING` erweitern; mehrere volle Stufen schreiben; Exklusivschlüssel | **M** |
| `individuals.js` (neu, nach `quarry.js`) | Spur → Individuum, Übernahme erzählter Doppelgänger | **M** |
| `living.js` | Räumbarkeitsleser; optional Vorrecht in `partyEvents`; Lagendungeon-Etablierung | **S–M** |
| `ownership.js`, `firewall.js` | `lage.*` engine-eigen; Anwesenheit und Status gebundener Schutzpersonen | **S** |
| `context.js` | Block REGION SITUATIONS / SCENE CORE / FINDING; `boardState`-Arten | **S** |
| `pulse.js` | Lagenmotiv im Motivkanal; gesetzte Wegprüfung für Geleitetappen | **S** |
| Atlas-Namensauszug (Build) und Anlage von Lagenorten | `content/atlas_names.json`, Ortsanlage mit Atlasnamen | **S–M** |
| UI: `stage/guild.js`, `atlas-model.js`, `projection.js` | Lagenkopf, Karte, Checkliste, Chronik, Brennpunktfläche | **M** |
| Tests: Replay-Invarianten, Swipe/Edit/Reload-Rauchtest, Inhaltsvalidator | Lagenschritte idempotent, keine Zahlung außer `completeContract`, V1–V5 | **M** |

### 6.3 Inhaltsaufwand

Der eigentliche Preis von D4 ist der Inhalt, nicht der Code.
- **Umfang:** 50–70 Lagenvorlagen mit je drei Stufen und zwei Aushängen, dazu 25–30 Patrone. Jede Vorlage hat Erzähltexte (Englisch, für Engine und Erzähler) und UI-Zeilen (Deutsch).
- **Schätzung:** etwa 1,5–2,5 Stunden konzentrierte Autorenarbeit je Vorlage plus Validierung, insgesamt **L**.
- **Einstieg (MVP):** Ashbridge und Alderwatch mit je sechs Lagen, dazu die Grundschicht für alle Sprengel.

Vorlagenskizze:

```json
{ "id": "dusk.ashbridge.goblinzuege", "sprengel": "loc.ashbridge", "art": "front",
  "gewicht": 3, "raenge": ["F"], "patrone": ["ash.steinmeisterin", "ash.kronzoll"],
  "orte": { "rise": {"atlas": "Mossback Rise", "art": "wilderness"},
            "hut":  {"atlas": "Quarrymen's Hut", "art": "site", "in": "rise"},
            "hold": {"atlas": "Scarp Hold", "art": "dungeon"} },
  "ursachen": ["haeuptling", "bande", "flucht"],
  "stufen": [
    { "key": "anzeichen", "typ": "gefahr", "aushaenge": ["wagenwache", "spaeher", "raeumung_mb1"],
      "frist": 6, "hebel": [{"auftrag": "wagenwache", "zu": "brennpunkt"},
                            {"fakt": "clear:loc.mossback_warrens:1", "zu": "brennpunkt"}],
      "verlauf": {"zu": "fremd", "zeichen": ["company:grey_pennants", "cue:convoys"]} },
    { "key": "brennpunkt", "typ": "kenntnis", "aushaenge": ["spuren_am_sporn"], "frist": 6,
      "befund": {"auftrag": "spuren_am_sporn", "zu": {"haeuptling": "z_a", "bande": "z_b", "flucht": "ende_c"}} }
  ] }
```

### 6.4 Kanon- und Entscheidungsänderungen

| ID | heute | D4 braucht |
|---|---|---|
| **WELT-04 / ENT-66** (U10-A) | echte Uhren zurückgestellt | **Eng gefasste Öffnung.** Lagen sind genau der „Offene Rest“ von WELT-04 („wenige Uhren je Region mit kleinen engine-eigenen Folgen“), mit dessen Leitplanke „nie XP/Geld/Kampf“ als V2. Keine Agenten, keine zweite Zustandsbank: Lagen liegen im Ereignisprotokoll. |
| **WELT-22 / ENT-65** | Alter allein ist keine neue Tatsache | Klarstellung: Ein Fristübergang ist die *autorierte Absicht* der Lage plus ein *gebuchter Gildenbericht* als plausibler Vorgang. „Zeit schließt, Taten öffnen“ (V1–V5) als Leitplanke. |
| **ENT-56** | „Uhr als Drehbuch“ verworfen | Begründung: Lagen schreiben Angebote und kleine Weltzeichen, nie die Szene. Der Erzähler bleibt frei. Zur Bestätigung vorlegen. |
| **ENT-161** | kein Pity, keine Echtzeit-Countdowns | gewahrt: Fristen in Spieltagen, die der Spieler selbst verbraucht; angenommene Aufträge frieren ein; Seltenes nur aus dem Weltbestand. Bestätigen, dass Spieltagfristen keine Countdowns im verworfenen Sinn sind. |
| **ENT-73** (ein variabler Platz) | 3 Jagden + 1 Räumung + 1 variabel | ersetzt durch die Slotlogik §2.4 |
| **ENT-74** (Bindung bei Veröffentlichung) | Anker bei Aushang | Personen und Individuen werden bei Annahme, Spur oder Befund gebunden (Richtung ENT-409 §13) |
| **ENT-82 / QUEST-10** | höchstens ein Folgeauftrag je Brett | Lagen sind das kausale System. Bis zu drei Lagenaushänge je Brett, Quelle ist immer ein gebuchter Vorgang. |
| **ENT-344 / DQ1-B** | gelistete Räumung bleibt bis Tagesende | Rückzug nach jedem Clear der aktuellen Instanz; optional Vorrecht für angenommene Verträge |
| **ENT-377 / ENT-384** | Einstieg L1, qty 1, minor | Regel L1–4 mit HP ≤ 45, ATK ≤ 15, Gruppe ≤ 2, eigenes Teilgebiet, kein Ersetzen |
| **ENT-406** | Erzähler kennt nur Zahl und Arten | plus Lagenzeilen (Gildenwissen) im Sprengel |
| **ENT-478 / 483 / 484 / 485 / 488** | Atlas nur UI; Marker nur aktive Verträge | Engine-Orte mit Atlasnamen aus dem Namensauszug (auch Atlasdörfer wie Gorse und East Croft); Lagendungeons; unscharfe Brennpunktfläche |
| **ENT-209 / 285 / 293** | keine Personen als Ziele; Kobold-Schutz nicht gebaut | NPC-Gruppen (Banden, Deserteure, Lehrlinge) als Lagenziele, Kapitulation zuerst; Liste geschützter Völker (Kobolde) für Lagen verbindlich |
| **ENT-213** | obere F-Dungeons ohne Freigabe | Howling Cleft und Scarp Hold dringend empfohlen. Ohne sie bleibt der Räumslot außerhalb der drei Startstädte meist leer. |
| **ENT-84** (N11-B) | mechanische Vertragsbelohnungen später | nur falls Zugangsbelohnungen gewünscht sind (Gebührenerlass) |
| bleiben ausdrücklich | ENT-05, ENT-06, ENT-16, ENT-20, ENT-22, ENT-409/410, ENT-420, ENT-431/436/440/441 (RECOVER-Bedingungen) | – |

### 6.5 Etappenvorschlag

1. **E1 Engine-Brett ohne Lagen (S–M).** Deterministischer Bau, Räumbarkeitsprüfung, Einstieg L1–4, Engine-Sperre gegen Wiederholung. Das allein beseitigt die Brettlatenz und die toten Räumangebote.
2. **E2 Lagenkern (M–L).** `lagen.js`, BEFUND, STELLEN, Namensauszug. Inhalt für zwei Sprengel. Natürlicher Spieltest.
3. **E3 GELEIT (M).** Eigentum gebundener Personen, Routenschreiber, Atlaslinien.
4. **E4 Breite (L, Inhalt).** Alle sechs Sprengel, Sonderlagen, Grenzlagen, obere F-Dungeons (ENT-213), Proven-Varianten.

---

## 7. Selbstkritik

1. **D4 öffnet bewusst eine zurückgestellte Tür.** Lagen *sind* Uhren. WELT-04/ENT-66 wurden aus guten Gründen vertagt. Die Leitsätze V1–V5 und „Zeit schließt, Taten öffnen“ halten die Folgen klein. Trotzdem ist das eine Kanonöffnung und keine bloße Anwendung. Lehnt der Nutzer sie ab, schrumpft D4 auf „Lagen nur über Hebel“, also auf D1 mit mehr Struktur.
2. **Zahnlos oder bedrückend, ein Balanceproblem.** Weil ein Fristübergang nie bestraft, kann „Ohne Eingreifen“ als leere Drohung wirken („dann eben keine Aale“). Wird es schärfer autoriert, droht das Gegenteil: drei drängende Lagen erzeugen Druck und das Gefühl, etwas zu verpassen, auch ohne Echtzeit. Die richtige Dosis zeigt nur ein Spieltest.
3. **Der Inhalt ist das Produkt.** 50–70 gute Vorlagen sind wochenlange Autorenarbeit in zwei Sprachen. Schwache Vorlagen machen D4 schlechter als ein freies Modell. Erfahrene Spieler kennen nach einigen Kampagnen die Ursachen eines Sprengels. Die gezogene Ursache verzögert das, verhindert es aber nicht, solange die Pools nicht wachsen.
4. **Neue Bindungspunkte bleiben neue Bindungspunkte.** STELLEN, GELEIT und BEFUND folgen dem bewährten `quarry`-Muster. GELEIT braucht aber eine P-Ausnahme für Anwesenheit. Das ist ein Eingriff in die V-Schicht, die bisher „die letzte Erzählung gewinnt“ lautete. Die historischen Ausfälle waren genau Bindungsfehler. In natürlichem Spiel ist D4 unbewiesen.
5. **Entscheidungen bei der Annahme sind grob.** Wer am Crag Beck klug verhandelt und die Lehrlinge zum Geständnis bringt, ohne dass es zur Kapitulation im Kampf kommt, bekommt mechanisch weniger als erzählerisch verdient. Erzählfreiheit und Mechanik laufen hier sichtbar auseinander.
6. **Die kleine Engine-Welt begrenzt die Lagen.**
   - Sechs Hallen.
   - Keine Halle im Dominion, im Court und in den Randgebieten.
   - Erzählte Filialen nur mit Grundschicht.
   - Ohne ENT-213 bleiben Hauptstädte ohne Räumung.

   Der Atlas wird über Namen angebunden, nicht über Geografie. Entfernungen und Reisezeiten bleiben Erzählsache.
7. **Lagen frieren ohne Hallenbesuch ein.** Der Abgleich läuft am Brett, bei der Abgabe und in Lagengebieten. Wer wochenlang durch die Wildnis zieht, erlebt beim Wiederkommen einen Nachholschub. Das ist richtig, wirkt aber gesammelt statt lebendig.
8. **Mehr Verträge heißt mehr XP.** Mehrstufige Lagen liefern mehr Abrechnungen je Spielstunde. R8 zeigt, dass XP schon heute keine Bremse sind (C30-12: L1 → L13 in 121 Zügen). D4 verschärft das, wenn die qtype-Grenzen (BEFUND und GELEIT höchstens *standard*) nicht streng gehalten werden.
9. **Der Erzähler kann Lagen weiter überzeichnen.** Er darf keine Ausgänge bestimmen, wird es aber versuchen („Die Fehde ist beigelegt!“). Die Firewall ignoriert das. Für den Spieler bleibt ein Widerspruch zwischen Prosa und UI, und die UI muss als Wahrheit gelernt werden.
10. **Determinismus bedeutet Vorbestimmung.** Ursache und Warteschlange stehen ab dem ersten Brett fest. Das ist für Swipe-Sicherheit richtig. Ein Spieler, der Saat und Inhalt kennt, könnte aber vorhersagen. Für ein Einzelspielerspiel ist das hinnehmbar, es bleibt jedoch eine Grenze der „Überraschung“.
11. **Komplexität im Fehlerfall.** Lagen und Verträge greifen ineinander: Fakten, Hebel, Fristen, Einfrieren. Das gibt mehr Ereignisarten, mehr Invarianten und schwerere Fehlersuche. Ohne einen Lagen-Replay-Prüfer von Beginn an wiederholt D4 das Muster „Buchhaltung solide, Bindung brüchig“ auf einer neuen Ebene.
