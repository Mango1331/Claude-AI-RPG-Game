# 04 · Das Gildenbrett

Das Brett soll ein Engine-Ergebnis werden. Ein Planer legt es ohne Modellaufruf aus den Weltdaten von Produkt .295 und dem Engine-Zustand an. Das Modell soll die Aushänge nur sprechen (Stimme N, Vorschlag Nr. 9) und kein Verwaltungsfeld setzen ([07 §5](07_VEREINFACHUNG.md)). Grundlage ist .295 (A0 `c7958ede`, nur gelesen) und main `c4b91557`. Die verbindliche Linie steht in [SYNTHESE](arbeitsnotizen/SYNTHESE.md) §3.

| Datei | Rolle |
|---|---|
| [`prototyp/schlank/brett.mjs`](prototyp/schlank/brett.mjs) (63 Zeilen) | Planer der Stufe 1a mit vier Regeln |
| [`prototyp/schlank/brett1b.mjs`](prototyp/schlank/brett1b.mjs) (52 Zeilen) | Abenteuerplatz der Stufe 1b |
| [`prototyp/schlank/auftrag.mjs`](prototyp/schlank/auftrag.mjs) (126 Zeilen) | leitet einen ganzen Aushang aus `{Baustein, Ziel, Anzahl?}` ab |
| [`prototyp/schlank/kern.mjs`](prototyp/schlank/kern.mjs) (167 Zeilen) | Zustand aus dem Ereignislog, `machbar`, Zählung, Zahlweg |
| [`prototyp/data/welt295.json`](prototyp/data/README.md) | Weltauszug aus .295 mit Quelle Datei:Zeile je Feld |

**Kennzeichen:** [M] gemessen (Skript oder Test), [S] Schätzung, [A] Annahme des Prototyps. Produktstellen stehen als Text, zum Beispiel guild.js:2243.

**Lesehilfe P, T, R:** P1 bis P4 sind die vier Planerregeln (§1): P1 Startauftrag, P2 Räumung, P3 Auffüllen, P4 Angebotswechsel. T1, T2, T3 und T5 sind die neuen Mindesttexte für Erzähler und Lorebook ([07 §6.8](07_VEREINFACHUNG.md)); eine Nummer 4 gibt es dort nicht. R1 bis R31 sind die Regeln des Kerns v2.2 ([03 §10](03_ERFUELLUNGSKERN.md)). Hinter einem Ort steht R0 bis R4 für den Ring, also den Abstand zur Halle (§6); R ≤ 2 heißt höchstens Ring 2. T1 in 01 und 03 ist dagegen die Teilstufe des Produkts (contract_terms.js:33). In den Arbeitsnotizen heißen P und T noch R ([Lesehilfe](arbeitsnotizen/README.md)).

**Historisch.** Eine frühere Fassung dieses Kapitels beschrieb den Ausbau-Planer ([`prototyp/brett/planer.mjs`](prototyp/brett/planer.mjs)). Er hatte fünf Platzarten (Einstieg, Räumung, Kampf, Frei, Selten), eine Spreizungs-, Frische- und Seltenheitsregel und lief auf Daten aus Build .292 und der 3C-Forschung (12 Hallen, Gefahrgrade 1–4). Diese Regeln und Daten gelten nicht mehr (§1, §3). Seine Folgen, Paare und Lagen bleiben als Ausbaustufe 4 (§8).

**Zwei Demoseiten**, beide offline und ohne Server:

| Seite | zeigt | Daten |
|---|---|---|
| [`Schlankes-Brett.html`](Schlankes-Brett.html) | **die empfohlene Linie**, Stufe 1a und 1b: was die Engine ableitet, der Abenteuerplatz mit Fähigkeitsfilter, die Stimmen N, K und O, was entfällt und eine Ereignisprobe gegen den Kern; Auswahl von Halle, Tag, Saat, Rang F/E, Angebotswechsel und Stufe | `welt295.json` (.295), Abenteuerbibliothek und Atlasauszug zur Bauzeit eingebettet |
| [`Gildenbrett.html`](Gildenbrett.html) | **den Ausbau-Prototyp** mit Abenteuern: Module mit Wegen, Lagen, Entscheidungspaare, Brettfuß mit Gründen und ein Spielpult zum Durchklicken von Fehlerfällen | historisch: `welt.json` (.292, 3C) |

Den Abenteuerplatz zeigt die schlanke Seite mit dem Schalter „Stufe 1b“; weitere Bretter stehen in §10. Bildschirmfotos: [Startbrett mit Engine-Ableitung](bilder/01_startbrett_f_engine_ableitung.jpg), [Abenteueraushang in Stufe 1b](bilder/03_stufe_1b_abenteueraushang.jpg), die übrigen im [README](README.md#ausprobieren).

## Auf einen Blick

1. **Kein Brettaufruf.** Der eigene Brettaufruf entfällt. Heute dauert er auf der Nutzerroute im Median 82 s je Brett ([V4](arbeitsnotizen/V4_BRETTLAEUFE.md) §2.2). Der Planer braucht je Brett im Mittel 0,23–0,34 ms in Rang F (Tagesbrett, je nach Maschine, p95 höchstens 0,51 ms), in Rang E mit Radius 4 bis etwa 0,66 ms [M]. Der erzählte Lesezug bleibt. Der N-Block (≈ 2.400 Zeichen) ersetzt die heutigen ≈ 4.240 Zeichen beim Lesen; wie lange der Zug dann dauert, ist ungemessen ([07 §5](07_VEREINFACHUNG.md)).
2. **Vier Regeln, jede auf einen Nutzerwunsch.** Die Spielerstufe ist kein Eingang. Es gibt keine Spreizungs-, Seltenheits- oder Frischeregel und keine Quote je Questfamilie. Die Levelspanne kommt aus den Daten: Bei 68–95 % der F-Bretter liegt sie über 4 Stufen [M].
3. **Stufe 1a allein ist die alte Zusammensetzung.** 75 % der F-Bretter haben 1 Räumung und 4 Jagden, 17 % haben 5 Jagden, 100 % sind Kampf. Erst der Abenteuerplatz (1b) bringt auf 100 % der F-Bretter ein Abenteuer und auf 34 % ein Angebot ohne Kampf [M]. Diese 34 % kommen ganz aus dem Rahmen Bergung. Sie setzen RECOVER als Zustand bei der Abgabe voraus (Nr. 14 B); ohne Bergung sind es 0 % [M, [E10](arbeitsnotizen/E10_NACHMESSUNG.md) §4.1].
4. **Startauftrag mit Kampfprobe.** Gegen ein einzelnes Starttier gewinnt ein L1-Charakter immer. Gegen eine ganze Gruppe river slimes stirbt er in 17–19 % der Kämpfe [M]. Das ist eine offene Entscheidung (Nr. 11).
5. **Räumung nur, wenn räumbar und erreichbar.** Old Crown ist nicht „versiegelt“: Ebene 1 hängt normal aus, Ebene 2 erst, wenn Ebene 1 in derselben Instanz geräumt ist.
6. **Rang E ist im Nahbereich fast leer.** Mit Radius 2 hat das E-Brett in Alderwatch im Mittel 0,01 und in Crownheart 0,00 Aushänge. Mit Radius 4 hat jede Halle mindestens 4,36 [M]. Dann hat in Stufe 1b auch jedes E-Brett ein Abenteuer, 33 % eines ohne Kampf; bei Radius 2 sind es 42 % und 15 % [M, E10 §3.1]. Der Radius soll ein Datenwert sein, keine Regel (Vorschlag Nr. 4).
7. **Tagesbrett als Standard, wie im Produkt.** Es bringt 5,00 neue Aushänge je Tag. Eine Art kehrt dann binnen 7 Tagen in 73–83 % der Fälle zurück. Rollierend sind es 1,81–1,87 neue Aushänge und 37–48 % Wiederholung [M].

## 1 · Grundsätze

**1. Kein Brettaufruf.** Heute schreibt das Modell je Aushang Ort, Art, Körper, Levelfenster, Anzahl, Stufe und Lohn. Die Engine prüft das danach und repariert es.

| Größe heute | Wert | Quelle |
|---|---|---|
| Dauer je Brett, Nutzerroute (15 Anlässe, Builds .276–.290) | Median 82 s, höchstens 190 s | V4 §2.2 [M] |
| Brettanlässe mit zweitem Aufruf (212 Anlässe) | 46 % | V4 §0 [M] |
| Brettanlässe ohne Brett | 5,7 %, alle beim Startbrett | V4 §0 [M] |
| Reparaturgründe | erfundene Verwaltungsfelder und Levelfenster; **0** wegen Titel, Auftraggeber oder Anlass | V4 §4.2 [M] |
| Planer aus .295-Daten (Rang F, Tagesbrett, 3.600 Bretter) | Ø 0,338 ms, p95 0,514 ms, max 8,71 ms | `node schlank/statistik.mjs 20 F` (E6 §7) [M] |

Grenze: Einen Brettlauf auf .295 gibt es nicht. Prompt und Prüfungen sind dort unverändert ([07 §1](07_VEREINFACHUNG.md)). Der Vergleich gilt nur für den Brettaufruf, der entfällt. Der erzählte Lesezug bleibt; seine Länge mit dem N-Block misst erst der Spieltest.

**2. Ein Aushang ist klein.** Der Planer wählt nur `{ERLEGEN, population, anzahl?}`, `{RAEUMEN, etage}` oder `{STELLEN, etage}`. Alles andere leitet [`auftrag.mjs`](prototyp/schlank/auftrag.mjs) aus den Daten ab: Ort, Ring und Weg, Art, Körper, Fenster, Gruppe, Spur, Gefahr, Anzahl, Questlevel, XP, Lohn, Dauer, Bedingung und Markierung ([E1](arbeitsnotizen/E1_SCHLANK_BAU.md) §2, [07 §4](07_VEREINFACHUNG.md)). Kreativ bleiben drei Felder: Titel, Auftraggeber und Anlass. An ihnen hängt keine Mechanik.

Begriffe: **ERLEGEN** heißt n Tiere einer Familie in einer Landschaft töten. **RÄUMEN** heißt eine Dungeon-Etage in einer Instanz räumen. **STELLEN-Etage** heißt den benannten Kopf einer Etage lösen (Boss oder Wache). Eine **Instanz** ist ein Zyklus einer Etage zwischen zwei Erneuerungen.

**3. Vier Regeln, jede auf einen Nutzerwunsch** ([`brett.mjs`](prototyp/schlank/brett.mjs)):

| Regel | Inhalt | Nutzerwunsch (Auftrag §3) | Code | Test |
|---|---|---|---|---|
| P1 Start | erstes Brett der Kampagne, Rang F: ERLEGEN mit Fensterobergrenze ≤ 4, zuerst der schwächste Körper (HP, dann ATK), dann der nächste Ring; Anzahl 1 | „auf dem ersten Brett mindestens ein sinnvoll bewältigbarer Kampfauftrag auf Level 1–4“ | brett.mjs:44-52 | `brett.test.mjs:30` |
| P2 Räumung | eine Räumung, wenn eine Etage räumbar, erreichbar (Siegel) und nicht gebunden ist | „ein Dungeonräumungsauftrag, sofern … tatsächlich räumbar“; „bereits geräumte … nicht weiterhin“ | brett.mjs:53-57 | `brett.test.mjs:97`, `:111`, `:140` |
| P3 Auffüllen | mit ERLEGEN und STELLEN bis zur Brettgröße 5 (`board.size`, rules.json:559); in Rang F sind es beim Tagesbrett immer genau 5 [M, E10 §5] | „fünf Angebote als Richtgröße“; „mindestens ein weiterer Jagd- oder Kampfauftrag“ | brett.mjs:58-61 | `brett.test.mjs:66` |
| P4 Angebotswechsel | Schalter: Tagesbrett wie im Produkt (Standard) oder rollierend | „geeignete Lösungen für Angebotswechsel, Questverfügbarkeit und Erneuerung untersuchen“ | brett.mjs:29, :39 | `brett.test.mjs:75`, `:87` |

„Mindestens ein weiterer Kampf“ braucht keine eigene Regel. Außer der einen Räumung füllen nur Kämpfe das Brett. P4 ist streng genommen kein Wunsch, sondern ein Prüfauftrag des Nutzers ([E5](arbeitsnotizen/E5_KRITIK.md) §0 Nr. 5).

**4. Die Spielerstufe ist kein Eingang.** Der Planer bekommt sie gar nicht. XP, Gold und Abschlüsse ändern das Brett nicht (`brett.test.mjs:47`, `auftrag.test.mjs:68`). Das erfüllt „keine künstliche Anpassung sämtlicher Aufgaben an das aktuelle Spielerlevel“.

**5. Keine Zusatzregeln für Vielfalt.** Die Daten liefern die Spanne selbst.

| Regel des Ausbau-Planers | entfällt, weil | gemessen |
|---|---|---|
| Spreizung (bei Spanne < 4 neu ziehen) | Die Fenster im Umkreis reichen in jeder Halle von L1 bis L14. | Spanne > 4 bei 68–95 %, ≥ 4 bei 97–100 % der F-Bretter (Tagesbrett) [M]. Die alte Regel griffe also bei 0–3 %. |
| Seltenheit (20 % je Brettag) | Seltenheit ist ein Gewicht im Modul (gewöhnlich 1, selten 0,25, Legende 0,1) [A]. | – |
| Frische (6 Tage Sperre je Fingerabdruck) | Wiederholung ist eine Spielfrage. Eine Regel ist erst bei einer Spielerklage begründet (E1 §9 Nr. 6). | §5 |
| Kampf-Soll 2, Quoten nach Familie, Ersatzjagd | „Mindestens ein Kampf“ folgt aus P3. | `brett.test.mjs:66` |
| Schonung von Tierfamilien | gehört zu den Lagen (Stufe 4, §8) | – |

Der Planer schrumpft damit von 9 auf 4 Regeln und von 443 auf 63 Zeilen ([E1](arbeitsnotizen/E1_SCHLANK_BAU.md) §7, `wc -l`).

**6. Zufall ist eine reine Funktion** aus Kampagnensaat, Halle, Tag und Platz (brett.mjs:21-26, :31). Es gibt keinen Zufallszustand und kein `Math.random`. Gleiche Saat ergibt dasselbe Brett (`brett.test.mjs:56`). Swipe, Edit und Reload falten es gleich: Wischen und neu Planen ergibt dasselbe Gerüst (`stimme.test.mjs:183`); ein Swipe lässt den Zustand unberührt (`kern.test.mjs:231`); Edit und Reload falten identisch (`kern.test.mjs:246`); in Stufe 1b ebenso (`abenteuerplatz.test.mjs:132`, `:140`).

**7. Nur Erfüllbares hängt.** Jeder Aushang besteht `machbar` beim Aushängen, Anzeigen und Annehmen. Die Gründe stehen in [03 §3](03_ERFUELLUNGSKERN.md#3--erfüllbarkeit-vor-dem-aushang).

## 2 · Die Plätze

Die Brettgröße ist 5 (rules.json:559, `board.size` 5). In Rang F sind es beim Tagesbrett immer genau 5: 3.600 von 3.600 Brettern in jeder Stufe [M, E10 §5]. Rollierend haben ab Stufe 1b 16 von 3.600 F-Brettern 6 Aushänge, weil ein Abenteuer noch hängt und kein Jagdplatz weichen kann. In Rang E sind es bei Radius 2 im Mittel 1,55 (0–4), bei Radius 4 im Mittel 4,78 (3–5). Ob die Größe schwanken soll, ist eine Spieltestfrage (bei Nr. 2). Welche Platzarten es gibt, hängt von der Ausbaustufe ab ([SYNTHESE](arbeitsnotizen/SYNTHESE.md) §4).

### 2.1 Stufe 1a: Start, Räumung, Kämpfe

| Platz | wann | was | Anteil (Rang F) |
|---|---|---|---|
| Start | erstes Brett der Kampagne, solange kein Vertrag besteht | ein ERLEGEN-Auftrag mit einem Tier (§2.2) | 1 Brett je Kampagne |
| Räumung | eine Etage im Umkreis ist räumbar, erreichbar und nicht gebunden | höchstens eine | 98–100 % der Bretter, Asterhall 0 % |
| Kämpfe | bis 5 Aushänge hängen | ERLEGEN oder STELLEN-Etage, gezogen aus allen Wahlen der Halle | Rest |

Eine **Wahl** ist eine Population oder Etage des Rangs im Umkreis der Halle (`wahlen`, auftrag.mjs:117-126). Der Umkreis ist ein Datenwert (§6).

**Zusammensetzung in Rang F** (6 Hallen × 20 Saaten × 30 Tage, Tagesbrett) [M, E6 §7]:
- 75 % 1 Räumung + 4 Jagden,
- 17 % 5 Jagden,
- 7 % 1 Räumung + 3 Jagden + 1 STELLEN.

Die 17 % sind fast genau Asterhall (600 von 3.600 Brettern sind 16,7 %). Dort liegt keine F-Etage im Umkreis R ≤ 2.

**STELLEN-Etage** erreicht nur 0–3 % der Aushänge. RÄUMEN und STELLEN binden dieselbe Etage, und P2 belegt sie fast immer mit der Räumung. Im Auffüllen konkurriert STELLEN dann mit 37–84 Jagdwahlen (E1 §9 Nr. 2).

**Ehrlich:** Stufe 1a allein liefert die alte Zusammensetzung „4-hunt/1-clearance or 5-hunt“ (rules.json:543) und nur Kampf ([E5](arbeitsnotizen/E5_KRITIK.md) §0 Nr. 2). Die Wünsche „die übrigen Angebote wesentlich freier und kreativer“ und „nicht jede Quest benötigt einen Kampf“ (Auftrag §3, §4) erfüllt erst Stufe 1b (§2.3). 1a darf deshalb nicht als „kreativ“ gelten (SYNTHESE §5 Nr. 1).

### 2.2 Startauftrag und Kampfprobe

**Warum eine neue Startregel.** Die Produktregel INTRO_HABITAT verlangt L1, ein Tier und einen Körper mit HP ≤ 35 (guild.js:1281, `introAnchor` :1261). Mit den gebundenen Populationen von .295 ist sie in keiner Halle erfüllbar. Der schwächste Kandidat in der Nähe, river slime, hat HP 36 ([V3](arbeitsnotizen/V3_WELTDATEN.md) §4). Das Produkt weicht dann auf `introSubstitute` aus und erfindet eine L1-Art (guild.js:1907-1951). In den Brettläufen gab es 28 Ablehnungen „Einstiegsgegner zu stark“ (V4 §4.2).

**Regel P1** (brett.mjs:44-52):
1. Unter den ERLEGEN-Wahlen mit Fensterobergrenze ≤ 4
2. gewinnt der kleinste Schlüssel aus HP des Körpers, dann ATK, dann Ring.
3. Bei Gleichstand entscheidet der Hash aus Saat, Halle und Tag.
4. Anzahl 1.

**Startaufträge je Halle** (Saat 1) [M, [E6](arbeitsnotizen/E6_ANGLEICH.md) §4]:

| Halle | Startauftrag | Körper HP/ATK | Gruppe | Ort und Weg |
|---|---|---|---|---|
| Alderwatch | river slime L1–3 | slime 36/8 | 1–4 | Bell Vale (Alder Vale), R0 |
| Glassmere | slate crow L1–3 | raptor 18/7 | 1–4 | Broken Leaves (Slatefold), R2, Siegelstraße bis Roofmarket, 1 Halt |
| Ashbridge | river slime L1–3 | slime 36/8 | 1–4 | Miller’s Run (Ashbridge March), R0 |
| Crownheart | honey fox L1–3 | feline 30/10 | 1–2 | Clovermeet (Honeyfields), R2, Glockenweg bis Combmarket, 2 Halte |
| Asterhall | slate crow L1–3 | raptor 18/7 | 1–4 | Writer’s Bank (Slatefold), R2, Siegelstraße bis Roofmarket, 2 Halte |
| Blackgate | river slime L1–3 | slime 36/8 | 1–4 | Spearwater (Gate Vale), R1 |

- Der frühere grain-imp-Start in Blackgate (Anker goblin) entfällt.
- Weil der Körper vor dem Ring kommt, liegt der Start in 3 von 6 Hallen in Ring 2, ein bis zwei Halte entfernt.

**Kampfprobe** ([E6](arbeitsnotizen/E6_ANGLEICH.md) §5) [M]:
- Geladen wurde der Kampfcode des Produkts (`tools/sim/combat.mjs`, `src/combat.js`), nur lesend.
- Spieler: 6 L1-Bauten aus `baseline.json` (Krieger, Magier, Schurke mit je 2 Ausrichtungen). Der L1-Krieger hat 85 HP und ATK 10.
- Je Zeile 500 Saaten × 6 Bauten = 3.000 Kämpfe. Niederlage heißt: der Spielercharakter stirbt.
- Zwei Modi: ein einzelnes Tier (wie der Auftrag mit Anzahl 1) oder eine ganze Gruppe nach `huntGroupSize` (quarry.js:108-113). Bei Gruppe 1–4 ist P(1) = 0,50, P(2) = 0,21, P(3) = 0,16, P(4) = 0,13.

| Starttier | einzeln: Sieg | Gruppe: Tod (Abstand MEDIUM / ENGAGED) | Hallen |
|---|---|---|---|
| river slime | 100 % | 18,7 % / 17,2 % | Alderwatch, Ashbridge, Blackgate |
| slate crow | 100 % | 1,0 % / 3,5 % | Glassmere, Asterhall |
| honey fox | 100 % | 0,0 % / 1,2 % | Crownheart |
| *alt:* grain imp | 100 % (ENGAGED 99,9 %) | 31,1 % / 33,7 % | Blackgate bis E6 |
| *alt:* husk slime | 100 % | 0,8 % / 0,1 % | Asterhall bis E6 |

**Bewertung:**
- Gegen ein einzelnes Tier ist jeder Start sicher.
- Die Suche im Produkt findet aber eine ganze Gruppe (quarry.js:143-164). Gegen eine Gruppe river slimes stirbt ein Schurke-Bau in bis zu 37 % der Kämpfe (MEDIUM). Die Körperregel allein schützt also nicht vor Gruppen.
- Blackgate wird sicherer (31–34 % → 17–19 %), Glassmere auch (17–19 % → 1–3,5 %). Asterhall wird etwas unsicherer (0,1–0,8 % → 1–3,5 %).
- **Offene Entscheidung (Nr. 11, E6 §12 Nr. 1):** den Schlüssel um Fensterobergrenze und größte Gruppe erweitern (dann husk slime in Ashbridge und Blackgate, 0,1–0,8 % Tod) oder den ersten Kampf auf ein Tier begrenzen.

**Grenzen der Probe:** Sie nutzt eine eigene Kopie des Begegnungsaufbaus. Die Strategie der Produkt-Simulation wählt manchmal einen Schritt, den die Engine ablehnt. Die Probe wählt dann neu; das betraf 1.120–1.500 von 3.000 Kämpfen. Es gibt nur L1-Bauten aus `baseline.json`. „Bewältigbar“ ist damit offline belegt, nicht im Spieltest (SYNTHESE §7).

### 2.3 Stufe 1b: der Abenteuerplatz

Ein **Abenteuerplatz** ist ein Brettplatz für ein handgeschriebenes Modul aus der Abenteuerbibliothek oder für einen **Engine-Rahmen**. Ein Rahmen ist ein kleiner, aus Daten abgeleiteter Vertrag, den der Erzähler nur ausgestaltet. Quelle ist [E7](arbeitsnotizen/E7_ABENTEUERPLATZ.md).

**Ablauf je Halle und Tag** (brett1b.mjs:23-47):
1. `planeBrett` plant das 1a-Brett unverändert.
2. Kandidat zum Ersetzen ist der letzte heute neu geplante ERLEGEN-Aushang. Der Startauftrag ist ausgenommen.
3. Ersetzt wird nur, wenn danach mindestens ein weiterer Kampf am Brett bleibt (ERLEGEN oder STELLEN). Räumung und Stellungen bleiben unberührt.
4. Hängt in der Halle schon ein Abenteuer, ist der Platz belegt.
5. Sonst wählt `waehleAbenteuer` gewichtet unter allen zulässigen Modulen und Rahmen. Ein Kopfgeld auf eine Art, die schon als Jagd hängt, ist ausgeschlossen.
6. Passt nichts, bleibt der Kampf. Es gibt keine Quote je Questfamilie.

Stufe 1a liefert genau das Brett von `brett.mjs` (Test 5 in `abenteuerplatz.test.mjs`).

**Ehrlich gesagt ist der Abenteuerplatz in Rang F ein fester Platz.** Jedes F-Brett hat einen neuen Jagdplatz, der weichen kann, und immer einen freien Rahmen. Deshalb hat jedes F-Brett der Stufe 1b genau ein Abenteuer: 3.600 von 3.600 beim Tagesbrett, 3.588 von 3.600 rollierend [M, E10 §5]. „Keine Quote“ heißt also nur: keine Quote je Questfamilie und keine Mindestzahl an Abenteuern.

**Fähigkeitsfilter.** Der Planer nimmt nur Inhalte, deren Bausteine die Engine in der Stufe schon kann. Ein Weg braucht die höchste Stufe seiner Bausteine. Ein Modul ist spielbar, wenn mindestens ein Vollweg erlaubt ist. Ausgeblendete Wege und Teilstufen kommen nicht auf die Karte.

| Stufe | neue Bausteine | spielbare Module (Vollwege), streng | mit Fassung als Planerwahl |
|---|---|---|---|
| 1a | ERLEGEN, RÄUMEN, STELLEN-Etage | **0** | 0 |
| 1b | ERREICHEN als Auslöser, BRINGEN-Sache, STELLEN im Freien, Ausgang e2, einfaches Bühnengesetz | **5 (7)** | 6 (11) |
| 2 | BRINGEN-Person (Geleit) | 5 (10) | 9 (28) |
| 3 | Tabu, WAHL ohne Preis, `nach` | 6 (11) | 12 (39) |
| 4 | Sonderformen (Lage, Paar, Teilstufe, Posten …) | 24 (73) | 24 (73) |

Quelle: `node schlank/statistik1b.mjs --nur module` (E7 §2.2) [M]. Mit Personen als Ziel (ENT-212) sind es in Stufe 4 25 Module (88 Wege).

- **Warum 1a leer ist:** 85 von 88 Vollwegen nutzen die Bühne, also das Bühnengesetz aus 1b ([03 §7](03_ERFUELLUNGSKERN.md)).
- **Die 5 Module der Stufe 1b:** kristallbrut, marl_watch, mud_king, start_alderwatch, start_glassmere.
- **BRINGEN-Sache ohne Person:** In der Zählweise des Audits (nur Kategorien) sind es 11 Module, zwischen den bekannten 9 (nur ERREICHEN) und 17 (Sache und Person). Mit dem vollen Filter bleiben 5 bzw. 6. BRINGEN-Sache bringt dort Wege, aber kein zusätzliches Modul (E7 §2.3).

**Verankerung in .295.** Von 25 Modulen passen 5 direkt, 19 müssen umgehängt werden, 1 hat kein Gegenstück (E7 §3) [M]. „Umhängen“ heißt: Orte, Hallen, Wesen oder Stufen auf passende Gegenstücke in .295 umstellen. **Alle 5 Module der Stufe 1b brauchen eine Umhängung.** Beispiel: Die Startmodule nutzen Wölfe auf L1–2; leaf wolf hat in .295 das Fenster 4–7. Bei strenger Verankerung („nur direkt“) bliebe 1b ohne Modul, alles käme aus Rahmen. Der Prototyp zählt Umhängungen, führt sie aber nicht aus.

**Engine-Rahmen.** Der Rahmenvertrag hat nur die Felder `{rahmen, ort, ziel}`. Stufe, Schritte, Bühne, Wege, Lohn und XP leitet `rahmenVertrag` ab (abenteuerplatz.mjs:354-409).

| Rahmen | Stufe | aus den Daten | Kampf |
|---|---|---|---|
| Kopfgeld | 1b | ein altes Einzeltier einer Population im Rang (ohne Ratten, Schleime); Ort = Jagdmarke des Atlas oder das Teilgebiet; Wege „erlegt“ und „vertrieben“ | ja |
| Bergung | 1b | ein Fundstück an einer Ruine, einem Schauplatz oder Hain; eine Population ist die Gefahr; Weg „geborgen“ | nein |
| Einstieg | 1b | nur F, Ring ≤ 1: ein bis zwei schwache Tiere (Fenster ≤ 4, skaliert HP ≤ 45, ATK ≤ 15) an einem Schauplatz oder Weiler | ja |
| Geleit | 2 | ein Straßenhalt der Halle (§7) | nein |

- „Kopfgeld“ meint im Bericht nur diesen Rahmen: STELLEN im Freien gegen ein Tier. Die Karte der STELLEN-Etage heißt in der Demo „Stellung“.
- In Rang F gibt jede Halle Kopfgeld und Bergung her. Einstieg fehlt nur in Glassmere.
- In Rang E haben Alderwatch und Crownheart bei Radius 2 keinen Rahmen (E7 §4.2) [M]. Bei Radius 4 hat jede Halle 14–18 Kopfgelder. Bergung gibt es dann an 3–4 Stätten je Halle, in Alderwatch und Crownheart an keiner [M, E10 §3.2].
- Lohnanteile (0,8 · 0,5 · 0,4 · 0,3) und Grenzen sind Annahmen des Prototyps [A]. Sie bleiben Annahmen bis zum Spieltest.

**Messung** (Tagesbrett, 6 Hallen × 20 Saaten × 30 Tage, streng) [M, E7 §5.1; E10 §3.1, §4.1]. „R2“ und „R4“ heißen: Radius 2 bzw. 4 in Rang E.

| | F 1a | F 1b | F 2 | E 1b R2 | E 1b R4 | E 2 R2 | E 2 R4 |
|---|---|---|---|---|---|---|---|
| Bretter mit Abenteuer | 0 % | **100 %** | 100 % | 42 % | **100 %** | 45 % | 100 % |
| Bretter mit Angebot ohne Kampf | 0 % | **34 %** | 51 % | 15 % | **33 %** | 28 % | 62 % |
| dasselbe, ohne Bergung | – | **0 %** | 35 % | 0 % | 0 % | 22 % | 50 % |
| Herkunft | – | Rahmen 93 %, Modul 7 % | Geleit 24 % der Abenteuer | Rahmen 100 % | Rahmen 100 % | Rahmen 100 % | Rahmen 100 % |
| dasselbe Abenteuer binnen 7 Tagen | – | 23 % | 20 % | 68 % | 40 % | 58 % | 34 % |
| Aushänge je Brett | 5,00 | 5,00 | 5,00 | 1,55 | 4,78 | 1,55 | 4,78 |
| Verstöße | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

- Die Spalten R4 gelten, wenn Nr. 4 mit B entschieden wird (§6). Die Spalten R2 sind der alte Stand.
- **Das Angebot ohne Kampf in 1b kommt ganz aus der Bergung.** In F 1b sind es 1.228 von 1.228 solchen Brettern (E10 §4.1). Ohne Bergung sind es 0 %. Es braucht also BRINGEN-Sache in 1b (Nr. 14 B). Kein 1b-Modul ohne BRINGEN-Sache füllt den Platz (E10 §4.2).
- Alderwatch und Crownheart haben in E 1b auch bei Radius 4 kein Angebot ohne Kampf. Dort gibt es keine Bergungsstätte (E10 §3.2).
- Module kommen nur in Alderwatch, Glassmere und Ashbridge vor. mud_king liegt nach der Umhängung in Ashbridge R3, also außerhalb des Radius.
- Stufe 3 bringt bei strengem Filter nichts dazu.
- In Rang E sind alle Module der Bibliothek Rang F.

**Grenzen:** Die Abgabe im Abenteuerbuch ist ein Platzhalter; die echte Erfüllung prüfen die Modultests und der Kern v2.2. Einen Durchgang Zug für Zug zeigt §10.6. Rahmentitel sind ein Datenrückfall mit englischen Artnamen („Kopfgeld: river boar bei Plover Reach“). Eine Ortssperre zwischen Rahmen und Modul gibt es nicht (E7 §9). Ein Risiko bleibt: Rahmen können sich wie das alte Aufsuchen anfühlen ([06 §5](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Das klärt erst der Spieltest.

## 3 · Stufen und Gefahr

### 3.1 Rang und Fenster aus .295

Die Ränge haben feste Stufen: F = L1–14, E = L15–29 (rules.json:50). Jede Population trägt ein **Fenster**, also die Spanne ihrer Stufen. Die Fenster stehen in einer Liste in habitats.js:149.

| Fenster | Rang | Landschaftsprofile | örtliche Familien |
|---|---|---:|---:|
| 1–1 | F | 0 | 1 (husk slime) |
| 1–3 | F | 13 | 4 |
| 4–7 | F | 26 | 4 |
| 8–11 | F | 23 | 7 |
| 12–14 | F | 18 | 5 |
| 15–17 | E | 10 | 5 |
| 18–21 | E | 5 | 3 |
| 22–25 | E | 3 | 0 |
| **Summe** | | **98** | **29** |

Quelle: eigene Zählung über habitats.js:4-148 [M]. Die Fenster 15–15 und 26–29 sind definiert, aber keiner Population zugeordnet.

- Ein **Landschaftsprofil** ist die Leitpopulation einer der 98 großen Landschaften (habitats.js:4-116).
- Eine **örtliche Familie** ist eine zusätzliche Population einzelner Teilgebiete, zum Beispiel „Flussschleime“ = river slime (habitats.js:118-148).
- Jedes Teilgebiet hat sein Landschaftsprofil und gegebenenfalls eine örtliche Familie (`regionalProfiles`, habitats.js:157-163).
- Jede Population hat Art, Körper (Anker), Fenster, Gruppengröße und Spur. Der Körper bestimmt HP und ATK (`content/monsters.json`, 16 Körper im Weltauszug).

**Folge:** Eine Umrechnung von Gefahrgrad in Fenster ist unnötig. Die Fenster stehen in den Daten.

*Historisch:* Der Ausbau-Planer leitete Fenster aus 3C-Gefahrgraden 1–4 ab und setzte für Rang E einen eigenen Vorschlag ein, weil die 3C-Daten bei L14 endeten. .295 hat E-Fenster in 18 Landschaftsprofilen und 8 Familien. Beide Tabellen des alten Kapitels gelten nicht mehr.

### 3.2 Questlevel, XP und Lohn

| Feld | ERLEGEN | RÄUMEN | STELLEN-Etage |
|---|---|---|---|
| Questlevel | Fensteruntergrenze **[neu]** | Referenzlevel der Etage (clearReference living.js:1151-1157): F 5, E 20 | Untergrenze des Rollenfensters **[neu]**: Wache 4, Boss 5, E-Boss 20 |
| XP | questXp (progression.js:79-82): L1 150, L4 600, L8 1.200, L12 1.800, L15 2.250, L18 2.700, L20 3.000 | dasselbe | dasselbe |
| Lohn | Band des Questlevels, linear nach (Anzahl − 1)/(volle Gruppe − 1), auf 5 gerundet **[neu]** | Bandende **[neu]** | Bandmitte **[neu]** |

**[neu]** markiert eine Entwurfsformel des Prototyps, keine Produktregel (E5 §3).

**Lohnbänder** aus der Prosa in rules.json:545 (F) und :538 (E), als Zahlen in `welt295.json`:

| F | 1–3 | 4–7 | 8–11 | 12–14 |
|---|---|---|---|---|
| Gold | 30–80 | 90–180 | 200–350 | 350–600 |

| E | 15–17 | 18–21 | 22–25 | 26–29 |
|---|---|---|---|---|
| Gold | 100–200 | 200–350 | 350–550 | 550–800 |

E 15–17 zahlt weniger als F 12–14. Das steht so in rules.json und ist eine Entscheidung (SYNTHESE §5 Nr. 6).

**Beobachtung [M]:** Die Spanne ist groß, aber grob. Questlevel nehmen in Rang F nur die Werte 1, 4, 5, 8 und 12 an, in Rang E die Werte 15, 18, 20 und 22. Grund: ERLEGEN nimmt die Fensteruntergrenze, RÄUMEN das Referenzlevel. Feinere Stufen bräuchten eine Regel. Dafür fehlt bisher ein Nutzerwunsch.

**D und höher:** Es gibt keine Populationsdaten über L25. Ob das Brett dort leer bleibt, der alte Generator nur für D+ weiterläuft oder zuerst D-Daten entstehen, ist offen (SYNTHESE §5 Nr. 5).

### 3.3 Gefahrwort

Das Gefahrwort kommt aus dem Atlas: `risk` je Teilgebiet, im Produkt deutsch als „gering, erhöht, hoch, sehr hoch“ (`riskLabels`, geography.js:60). Es erscheint nur für bekannte Orte (`knownRisk`, geography.js:62-68).

Das Wort sagt nichts über das Level. Beispiel: Der Startauftrag in Glassmere (slate crow, L1) liegt in Broken Leaves mit Gefahr „dangerous“. Umgekehrt lebt im „geringen“ Morning Fold gale spirit L8–11 (V3 §3). Die Karte nennt deshalb Questlevel, Fenster und Gruppe neben dem Wort (§9).

### 3.4 Hallen, Dungeons und Etagen

| Bestand in .295 | Wert | Quelle |
|---|---|---|
| Engine-Gildenhallen | 6: Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate | domain.js:998-1029 |
| räumbare Dungeonwurzeln | 13: 10 regionale Designs (11 Ebenen) und 3 Lore-Dungeons (Mossback, Glimmerdeep, Old Crown) | regional_dungeons.js:25-61, `content/lore.json` |
| Etagen | 16: 9 in Rang F, 7 in Rang E; jede mit einer benannten Sonderrolle als Kopf | living.js:91-101, :1151-1157 |
| Atlas-Dungeons ohne Besetzung | 20 von 33 | regional_dungeons.js:62-64 |
| Erneuerung | Rang F alle 3 Tage, Rang E alle 4 Tage, nach dem Rang der **Wurzel** | rules.json:740, living.js:224 |

**Die 16 Etagen** (aus `welt295.json`) [M]:

| Etage | Rang | Kopf | Erneuerung | Hallen im Umkreis (Ring) |
|---|---|---|---|---|
| Old Crown Catacombs 1 | F | the Gallery Warden (Wache L4) | 3 Tage | Alderwatch R0, Crownheart R2 |
| Old Crown Catacombs 2 | E | the Ossuary Lord (Boss L20) | 3 Tage | Alderwatch R0, Crownheart R2; **hinter dem Siegel** |
| Bellwater Crypt 1 | F | the Ninth Witness (Boss L5) | 3 Tage | Alderwatch R0, Crownheart R2 |
| Blind Ledger 1 | F | the Last Collector (Boss L5) | 3 Tage | Alderwatch R3, Crownheart R3 |
| Glimmerdeep Grotto 1 | F | the Glimmer Queen (Boss L5) | 3 Tage | Glassmere R2, Asterhall R3 |
| Singing Seam 1 | F | the Choir Shell (Boss L5) | 3 Tage | Glassmere R2, Asterhall R3 |
| Crayfish Vault 1 | E | the Pearl Diver (Boss L20) | 4 Tage | Asterhall R2, Glassmere R3 |
| Mossback Warrens 1 | F | the Palisade Chief (Wache L4) | 3 Tage | Ashbridge R1, Blackgate R2 |
| Mossback Warrens 2 | E | the Moss Shaman (Boss L20) | 3 Tage | Ashbridge R1, Blackgate R2 |
| Scarp Hold 1 | F | the Throat of the Scarp (Boss L5) | 3 Tage | Ashbridge R1, Blackgate R2 |
| Howling Cleft 1 | F | the Split Ear (Wache L4) | 3 Tage | Ashbridge R2, Blackgate R3 |
| Howling Cleft 2 | E | the Copper Sleeper (Boss L20) | 3 Tage | Ashbridge R2, Blackgate R3 |
| Nine Furnaces 1 | E | the Blue Draught (Boss L20) | 4 Tage | keine Halle |
| Heartwell 1 | E | the Last Cutting (Boss L20) | 4 Tage | keine Halle |
| Frozen Fold 1 | E | the White Plough (Boss L20) | 4 Tage | keine Halle |
| Thirteenth Gate 1 | F | the Drowned Clerk (Boss L5) | 3 Tage | keine Halle |

- Vier Wurzeln liegen in Reichen oder Randgebieten ohne Engine-Halle. Kein Brett hängt sie aus [M].
- Old Crown 2 ist eine E-Etage, erneuert sich aber nach 3 Tagen, weil die Wurzel Rang F hat.

**Old Crown ist nicht versiegelt im alten Sinn.** Der Ausbau-Planer markierte Old Crown als „versiegelt, nie ausgeschrieben“. Das war falsch (E1 §7, SYNTHESE §6). Richtig ist [M, E6 §9]:
- **Ebene 1** (Rang F) ist eine gewöhnliche Etage. Sie hängt aus, wenn sie räumbar ist (Beispiel Alderwatch Tag 5, §10).
- **Ebene 2** (Rang E) ist nur erreichbar, wenn Ebene 1 in diesem Lauf geräumt ist (`sealRefusal`, living.js:847-859). Kompanien gehen nur über ein gebrochenes Siegel nach unten (living.js:1028).
- Die Karte von Ebene 2 endet mit: „Erst Old Crown Catacombs, Ebene 1: Der Weg nach unten ist versiegelt, bis diese Ebene in derselben Instanz geräumt ist (nach jeder Erneuerung neu).“ (`siegelVon`, auftrag.mjs:35-39).
- `machbar` gibt `versiegelt` zurück. Der Aushang hängt also nur, wenn Ebene 2 erreichbar ist (`brett.test.mjs:140`, `kern.test.mjs:279`).
- Ein schon angenommener Vertrag bleibt nach einer Erneuerung bestehen. Die Ansicht zeigt dann „versiegelt: erst Old Crown Catacombs, Ebene 1“.
- Folge: Das E-Brett in Alderwatch und Crownheart fällt bei Radius 2 von 0,36 bzw. 0,35 auf 0,01 bzw. 0,00 Aushänge. Kompanien räumen Ebene 1 selten innerhalb einer Instanz von 3 Tagen. Das ist im Produkt richtig; die Abhilfe ist der Radius (§6).

## 4 · Räumungen und Zyklen

Eine Räumung hängt nur, wenn sie in diesem Zyklus räumbar ist. Die vollständige Falltabelle steht in [03 §3](03_ERFUELLUNGSKERN.md#3--erfüllbarkeit-vor-dem-aushang). Für das Brett gilt:

| Thema | Regel | Produkt | Test |
|---|---|---|---|
| Gutschrift | Er bekommt die Räumung, wenn er den Kopf oder mindestens die Hälfte der Plätze selbst löst. Nur die erste Räumung je Instanz zählt. Jeder dann aktive Räumungsvertrag erhält sie einmal. | living.js:1072-1075, :305-313 | `kern.test.mjs:139`, `:148`, `:209` |
| Fremdräumung, Aushang nicht angenommen | Aushang wird im selben Datensatz abgenommen (`geraeumt_kompanie`) und ist nicht annehmbar | **anders als heute**, siehe unten | `kern.test.mjs:156`, `brett.test.mjs:97` |
| Fremdräumung, Vertrag angenommen | bleibt aktiv; gilt für die nächste Instanz; Anzeige „von einer Kompanie genommen, gilt ab Instanz n+1“ | clearDone living.js:1167-1178 (ENT-344) | `kern.test.mjs:156`, `:179` |
| Kompanien zu weit | Haben Kompanien mehr als die Hälfte der Plätze **und** den Kopf, kann er keine Gutschrift mehr bekommen: nicht aushängbar (`kompanien_zu_weit`) | living.js:1074-1075 | `kern.test.mjs:172` |
| Erneuerung | F nach 3, E nach 4 Tagen (Wurzelrang); danach hängt dieselbe Etage wieder aus | rules.json:740 | `brett.test.mjs:111` |
| Überfällige Erneuerung | Es gilt der Zustand: Die laufende, räumbare Instanz hängt weiter aus | Produkt stellt den Reset zurück, solange er auf der Etage steht (living.js:916-926) | `brett.test.mjs:120` |
| Siegel | Ebene 2 hängt nur, wenn erreichbar (§3.4) | living.js:847-859, :1028 | `brett.test.mjs:140` |
| Bindung | `etage:<key>`: dieselbe Etage hängt und läuft nie zweimal; RÄUMEN und STELLEN teilen den Schlüssel | – | `brett.test.mjs:127` |

**Abweichung vom Produkt.** Heute bleibt ein Räumungsaushang nach einer Fremdräumung hängen. Er trägt eine Zyklusnotiz: „level n already cleared this cycle (by others); … only his clear after the renewal fulfils it“ (guild.js:545). Eine Fremdräumung ist seit .281 kein Abnahmegrund (ENT-344, guild.js:2249-2257). Der Prototyp nimmt den nicht angenommenen Aushang ab, weil der Auftrag es verlangt: „Bereits geräumte Dungeonziele sollen nicht weiterhin als unmittelbar ausführbare Räumungsaufträge angeboten werden“ (Auftrag §3). Angenommene Verträge behandelt er wie das Produkt. Das ist eine Entscheidung ([06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md)). Beim Tagesbrett wirkt sie nur bis zum Abend; am nächsten Tag plant P2 ohnehin neu.

**Räumungsangebot je Halle** (Rang F, Radius 2) [M]:
- Mit Räumung: 98–100 % der Bretter in fünf Hallen.
- Asterhall: 0 %. Glimmerdeep und Singing Seam liegen dort erst in Ring 3.
- Ohne die Produktlücke L2 wären nur die drei Lore-Dungeons aushängbar; 10 von 13 Wurzeln fielen weg (§12).

*Historisch:* Der Satz „Nur drei Dungeons haben Engine-Ebenen … Neun von zwölf Hallen haben deshalb nie eine Räumung“ galt für Build .292 mit 12 Atlas-Hallen. In .295 gibt es 13 Wurzeln mit 16 Etagen ([V3](arbeitsnotizen/V3_WELTDATEN.md) §2).

## 5 · Angebotswechsel, Ablauf, Wiederholung

Der Schalter heißt `welt.regeln.wechsel`. Er wirkt in `planeBrett`, `statistik.mjs` und auf der Seite `Schlankes-Brett.html`.

- **Tagesbrett** (Standard, Nullvariante wie im Produkt): jeden Tag ein neues Brett. Was niemand angenommen hat, fällt am nächsten Tag mit Grund `expired` weg (postBoard guild.js:2243-2246, `listedToday` domain.js:920, `boardNeed` runtime.js:848-857).
- **Rollierend:** Ein Aushang hängt einen Takt (F 3 Tage, E 4 Tage, rules.json:740). Räumen und Stellen hängen höchstens bis zur Erneuerung der Instanz.

| Rang F, 6 Hallen × 20 Saaten × 30 Tage | Tagesbrett | rollierend |
|---|---|---|
| Aushänge je Brett | 5,00 | 5,00 |
| neue Aushänge je Tag | **5,00** | 1,81–1,87 |
| Zusammensetzung 1R+4J / 5J / 1R+3J+1S | 75 / 17 / 7 % | 75 / 17 / 7 % |
| dieselbe Art binnen 7 Tagen wieder | **73–83 %** | 37–48 % |
| dieselbe Population binnen 7 Tagen wieder | 38–61 % | 12–31 % |
| Ziele gesehen / verfügbar | 18/19 … 24/26 | 17/19 … 21/26 |
| dasselbe Abenteuer binnen 7 Tagen (1b) | 23 % | 7 % |
| Spanne > 4 | 68–95 % | 63–90 % |
| Verstöße | 0 | 0 |
| planeBrett Ø / p95 | 0,338 / 0,514 ms | 0,222 / 0,376 ms |

Quellen: `node schlank/statistik.mjs 20 F` und `20 F rollierend` (E6 §7), `statistik1b.mjs --wechsel rollierend` (E7 §5.3) [M]. Die Laufzeiten schwanken je Lauf und Maschine. Ein Nachlauf für E8 ergab Ø 0,232 / p95 0,350 ms beim Tagesbrett und 0,108 / 0,218 ms rollierend. Die übrigen Werte waren gleich; die 7 % (1b, rollierend) bestätigt der Lauf `--wechsel rollierend --radius-e 4` in E10 (m8).

**Einordnung:**
- Das Tagesbrett zeigt mehr verschiedene Ziele. Es zeigt aber fast jede Art binnen einer Woche erneut.
- Rollierend wiederholt halb so oft, bringt aber nur gut ein Drittel neue Aushänge je Tag.
- Beim Tagesbrett zählt ein nicht angenommenes Angebot, das am nächsten Tag wieder gezogen wird, als Wiederholung.
- **Vorschlag (Nr. 2, SYNTHESE §5):** die Nullvariante Tagesbrett ohne neue Regel. Rollierend erst nach einem Spieltest.
- **Brettgröße:** In Rang F hat beim Tagesbrett jedes Brett 5 Aushänge (3.600 von 3.600, jede Stufe). Rollierend gilt das in Stufe 1a ebenso; ab Stufe 1b haben 16 von 3.600 Brettern 6 Aushänge, weil ein Abenteuer noch hängt und kein Jagdplatz weichen kann [M, E10 §5, E7 §5.3]. Ob die Größe schwanken soll, ist eine Spieltestfrage bei Nr. 2.

**Ablauf mit Grund.** Kein Aushang verschwindet stumm. Das Produkt kennt drei Gründe: `expired`, `taken_by_other`, `withdrawn` (listingsGone guild.js:2258-2259). Der Prototyp leitet die Abnahmegründe aus `machbar` ab und zeigt sie im Brettfuß (§9).

**Bindung je Art** (Anzeigeregel, Vorschlag Nr. 3, SYNTHESE §5): Keine Art hängt oder läuft zweimal. Gezählt wird trotzdem nach Familie wie im Produkt. Ohne diese Bindung hatten 22–36 % der Bretter dieselbe Art doppelt (E1 §5); mit ihr 0 % [M].

**Familien am Brett** (Rang F, Tagesbrett) [M, E6 §3]:

| Halle | gleiche Familie am Brett | gleiche Familie und Landschaft |
|---|---|---|
| Alderwatch | 16 % | 1 % |
| Glassmere | 6 % | 2 % |
| Ashbridge | 42 % | 2 % |
| Crownheart | 25 % | 0 % |
| Asterhall | 20 % | 3 % |
| Blackgate | 44 % | 6 % |

- Nur die letzte Spalte kann zu einem Zuteilungsfall führen: Dann könnte ein Ende für zwei Jagden zählen. Die Zuteilung wie `huntAllocation` (guild.js:428-460) gibt es dann genau einem Vertrag ([03 §1.1](03_ERFUELLUNGSKERN.md)).
- In Rang E mit Radius ≥ 3 liegt der Wert in Alderwatch und Crownheart bei **100 %**: Drei der sechs E-Arten sind Greifen derselben Landschaft. Dort ist die Zuteilung nötig, die Bindung je Art ersetzt sie nicht.
- Zwischen zwei Hallen war in der Robustheitssimulation 7.714-mal eine Art von der Nachbarhalle gebunden (E6 §8). Ob die Bindung über Hallen gelten soll, ist eine Anzeigefrage (E6 §12 Nr. 12).

## 6 · Nachbarschaft: woher die Aushänge kommen

Jede Halle sieht ihre Umgebung in **Ringen** ([E6](arbeitsnotizen/E6_ANGLEICH.md) §6):
- **R0:** das eigene Teilgebiet der Stadt.
- **R1:** die übrigen Teilgebiete der eigenen Landschaft.
- **R2:** Landschaften, die ein benannter Halt einer Straße der Halle berührt.
- **R3, R4:** von dort weiter über die Straßen der nächsten Halte. Der Eintrag trägt den Weg („über Bell Fells, Pilgerweg bis Snowcount, 1 Halt“).

Ringe und Radius dienen nur der Auswahl am Brett. Sie sperren nie eine Reise und schaffen keine neue Reisehierarchie. Wohin der Spieler reisen kann, bestimmt weiter das Produkt.

Die Straßen stammen aus den Atlasplatten der Oberfläche (`src/ui/stage/world/plates/*.json`). `src/v4` hat keine Straßentabelle; das ist Produktlücke L3 (§12).

| Halle | Reich | Teilgebiete R0/R1/R2/R3/R4 | F-Arten R ≤ 2 | E-Arten R ≤ 2 / R ≤ 4 | Teilgebiete R ≤ 2: gering/erhöht/hoch/sehr hoch | F-Etagen R ≤ 2 | Straßen | Anlaufstellen |
|---|---|---|---:|---|---|---|---:|---:|
| Alderwatch | Valedorn Crown | 1/3/14/27/26 | 15 | 0 / 6 | 4/9/5/0 | Old Crown 1, Bellwater | 3 | 17 |
| Glassmere | Caelreth | 1/3/25/24/9 | 17 | 3 / 4 | 3/11/13/2 | Glimmerdeep, Singing Seam | 2 | 16 |
| Ashbridge | Duskreach | 1/3/25/22/0 | 19 | 2 / 5 | 4/6/15/4 | Mossback 1, Scarp Hold, Howling Cleft 1 | 5 | 20 |
| Crownheart | Valedorn Crown | 1/3/36/31/0 | 22 | 0 / 6 | 13/18/9/0 | Old Crown 1, Bellwater | 4 | 19 |
| Asterhall | Caelreth | 1/3/29/29/0 | 23 | 2 / 4 | 5/15/12/1 | – | 3 | 18 |
| Blackgate | Duskreach | 1/2/14/29/5 | 14 | 1 / 5 | 3/4/9/1 | Mossback 1, Scarp Hold | 2 | 17 |

Quelle: `welt295.json`, ausgewertet mit einem kleinen Skript; Teilgebiete je Ring wie E6 §6 [M].

**Folgerungen:**
- **R ≤ 4 umfasst in jeder Halle ihr ganzes Reich** (Valedorn 71, Caelreth 62, Duskreach 51 Teilgebiete) [M]. Zusammen sind das 184 Teilgebiete mit 368 Populationen.
- **Die Regionen unterscheiden sich spürbar.** Um Crownheart sind 13 von 40 Teilgebieten „gering“ und keines „sehr hoch“. Um Ashbridge sind 19 von 29 „hoch“ oder „sehr hoch“. Das entsteht aus dem Atlas, niemand schreibt es so.
- **Rang F ist überall gut versorgt.** Jede Halle hat in R ≤ 2 14–23 F-Arten mit Fenstern von L1–3 bis L12–14.
- **Vier der sieben Atlas-Reiche und -Randgebiete haben keine Engine-Halle.** Ein Brett erreicht sie heute nicht: Ringe enden an der Reichsgrenze, Atlas-Geleitlinien verlangen beide Orte im selben Land (§7). Einen Zugang bräuchten reichsübergreifende Geleitlinien, Module mit eigener Verankerung oder spätere Hallen. Die vier Etagen dort hängt kein Brett aus (§3.4).

**Rang E und der Radius** (Tagesbrett, 20 Saaten × 30 Tage) [M, E6 §6]:

| Halle | E-Wahlen R ≤ 2 / 3 / 4 (Arten + Etagen) | Ø Aushänge R ≤ 2 | R ≤ 3 | R ≤ 4 | mit Räumung R ≤ 2 / 3 / 4 |
|---|---|---|---|---|---|
| Alderwatch | 0+1 / 2+1 / 6+1 | 0,01 | 1,44 | 5,00 | 1 / 1 / 1 % |
| Glassmere | 3+0 / 3+1 / 4+1 | 2,41 | 3,36 | 4,36 | 0 / 77 / 81 % |
| Ashbridge | 2+2 / 5+2 / 5+2 | 3,24 | 4,99 | 4,99 | 96 / 97 / 97 % |
| Crownheart | 0+1 / 6+1 / 6+1 | 0,00 | 5,00 | 5,00 | 0 / 0 / 0 % |
| Asterhall | 2+1 / 4+1 / 4+1 | 2,34 | 4,36 | 4,36 | 70 / 81 / 81 % |
| Blackgate | 1+1 / 5+2 / 5+2 | 1,30 | 4,99 | 4,99 | 63 / 97 / 97 % |

- Die einzige E-Etage für Alderwatch und Crownheart ist Old Crown 2 hinter dem Siegel. Daher 0–1 % Räumung.
- Alle Läufe haben 0 Verstöße. planeBrett braucht bei E im Mittel 0,20 ms (R ≤ 2) bis 0,66 ms (R ≤ 4).
- **Vorschlag (Nr. 4 B, SYNTHESE §5):** Der Radius soll ein Datenwert sein (`welt.regeln.radius`), keine Planerregel. Werte: F = 2, E = 4 (E6 §12 Nr. 4). Der Standard im Prototyp ist noch R ≤ 2 für beide Ränge. `statistik1b.mjs --radius-e 4` misst den Vorschlag.
- **Wirkung in Stufe 1b** [M, E10 §3.1]: Mit Radius 4 hat E 1b auf 100 % der Bretter ein Abenteuer (bei Radius 2: 42 %). Ein Angebot ohne Kampf gibt es auf 33 % (bei Radius 2: 15 %). Alderwatch und Crownheart bleiben bei 0 % ohne Kampf, weil dort keine Bergungsstätte liegt (§2.3).

**Familien und Völker.** Gezählt wird nach Familie: gleiches Kopfwort der Art und gleicher Körper (`familyOf` domain.js:785-796, `sameFamily` :877-880). Im ganzen Weltauszug bilden 66 Arten 39 Familien, zum Beispiel slime (river, reed, resin, husk) oder griffin (crown, ice, ridge). In jeder Halle leben in R ≤ 2 grain imp oder hedge kobold mit dem Körper goblin [M]. Der Prototyp hängt sie als Jagd aus (Beispiel Glassmere Tag 1, §10). Ob Kornwichtel und Heckenkobolde Jagdziele sein dürfen, ist offen (Völkerfilter ENT-293/301, SYNTHESE §5 Nr. 8).

## 7 · Geleit und Atlaslinien

Geleit ist **Stufe 2** ([SYNTHESE](arbeitsnotizen/SYNTHESE.md) §4). Es nutzt die Eskortenrouten des Atlas.

**Der Rahmen „geleit“** (abenteuerplatz.mjs:344-350, :396-407):
- **Ziel** ist ein Halt einer Straße der Halle, der als Stadt- oder Dorfzeile im Atlas steht und dessen Teilgebiet im Umkreis liegt.
- **Schritte:** die Reisende an einer Anlaufstelle der Halle abholen (ERREICHEN), dann lebend am Ziel ankommen (ERREICHEN mit `mit`).
- **Bühne:** Nach dem Treffpunkt setzt die Engine eine Reisende (Vorlage `commoner`) mit fester ID.
- **Stufe:** die kleinste Fensteruntergrenze der Teilgebiete am Weg.
- **Lohn:** 0,3 des Bands [A].

**Beispiele** aus `rahmenVertrag`, Rang F, Radius 2 [M]:

| Halle | Vertrag | Stufe | Lohn | Atlaszeile |
|---|---|---|---|---|
| Ashbridge | `{rahmen: 'geleit', ort: 'town.waywain'}` „Geleit nach Waywain“ | 4 | 115 G · 600 XP | „Ashbridge → Waywain via Königsstraße“ |
| Ashbridge | „Geleit nach Redhurdle“ | 4 | 115 G · 600 XP | „Ashbridge → Redhurdle via Eisenweg“ |
| Crownheart | „Geleit nach Alderwatch“ | 1 | 45 G · 150 XP | „Crownheart → Alderwatch via Kronstraße“ |
| Crownheart | „Geleit nach Charterford“ | 1 | 45 G · 150 XP | „Crownheart → Charterford via Glockenweg“ |

Ashbridge hat 6 Geleitziele, Crownheart 8. Je Halle sind es in Rang F 3–8 (E7 §4.2).

**Atlaslinie.** Die Zeile hat das Format, das der Atlas für Eskortenlinien liest (`escort`, projection.js:38-58): „A → B via Straße“. Eine Linie entsteht nur, wenn
- beide Orte im selben Land liegen,
- der Straßenname dort eindeutig ist,
- und alle Halte dazwischen bekannt sind.

Der Planer schreibt die Zeile aus der Straßentabelle, das Modell muss keine Route formulieren. Ob die Halte in einer echten Kampagne schon bekannt sind, ist im Prototyp nicht geprüft.

**Questmarker** gibt es heute nur für angenommene Verträge (`activeAtlasQuests`, atlas-model.js:38-40). Ob gelesene, nicht angenommene Aushänge kurz hervorgehoben werden, ist offen (ENT-485/488).

**Wirkung [M, E7 §5; E10 §3, §4.1]:**
- Rang F: Ab Stufe 2 steigt der Anteil der Bretter mit Angebot ohne Kampf von 34 % auf 51 %. Geleit ist dann 24 % der Abenteuer.
- Ohne Bergung (Nr. 14 A) hat F in Stufe 1b 0 % ohne Kampf. Erst Stufe 2 bringt dann 35 %, davon Geleit 33 % und Modul 2 %.
- Rang E bei Radius 2: 45 % der Bretter mit Abenteuer, 28 % ohne Kampf. Mit Auffüllen statt Ersetzen (Datenparameter, Nr. 18) sind es 62 % bzw. 50 % (E7 §5.3, §8 Nr. 5).
- Rang E bei Radius 4: 100 % mit Abenteuer, 62 % ohne Kampf. Mit Auffüllen sind es 100 % bzw. 65 %. Nr. 18 ist nur zu stellen, wenn Nr. 4 mit A entschieden wird (E10 §3.3).

**Grenzen:** Im Produkt ist BRINGEN-Person `journeyWork` auf den Eskortenrouten (SYNTHESE §2). Das ist hier nicht im Produktmodell geprobt. Reisezeiten fehlen (L3). Ob die Reisende folgt und lebt, prüft nur der Kern v2.2.

## 8 · Folgen, Paare und leichte Lagen

Entscheidungspaare, Paarverträge und leichte Lagen sind **Stufe 4**. Sie kommen nur mit einem Modul, das sie auslöst (SYNTHESE §4). Das einfache Folgemodul ist dagegen schon ab 1b eine Planerprüfung [A, wie E7]: Ein Modul mit `voraussetzung` oder `folgt` hängt erst, wenn der öffnende Vertrag im Abenteuerbuch erledigt ist (`modulAushang`, abenteuerplatz.mjs:456-460). Das ist keine Kernregel. Die Annahme steht in `STUFE_VON` (abenteuerplatz.mjs:40). Gebaut sind sie im Ausbau-Prototyp ([`prototyp/brett/lagen.mjs`](prototyp/brett/lagen.mjs), Kern v2.2) und sichtbar in [`Gildenbrett.html`](Gildenbrett.html). Ihre Beispiele stammen aus den historischen Daten (.292, 3C).

- **Folgeabenteuer** hängen an `voraussetzung: {vertrag, weg}` oder werden über `folgt` freigeschaltet. Die einfache Prüfung gilt ab 1b (oben). Beispiele: „Die Krähen von Marl Watch“ öffnet „Zöllner im leeren Turm“. „Sechs Flößer, ein Floß“ öffnet auf jedem vollen Weg die „Wachnacht am White Clutch“. Zeitfenster eines Moduls schreibt der Autor ab Aushangtag 1; der Planer verschiebt sie auf den echten Aushangtag. Im schlanken Planer gibt es keine dreifache Gewichtung mehr, nur das Gewicht im Modul [A].
- **Entscheidungspaare** teilen einen Schlüssel `lage:…`. Nimmt der Spieler eine Seite an, ist die andere mit Grund abgenommen. Gibt er auf, hängt sie wieder. Ist eine Seite erledigt, bleibt die andere dauerhaft abgenommen. Diese Regel fehlte im ersten Entwurf; der Durchgang in [05](05_ABENTEUER.md) zeigte, dass man sonst beide Seiten kassieren konnte. Ein Kerntest sichert sie ab.
- **Paarverträge** sind zwei Verträge verschiedener Auftraggeber zur selben Bühne, etwa „Der Rufer im Thornfell“ (die Familie zahlt die Heimholung) und „Was im Thornfell ruft“ (die Jagdhäuser zahlen für den Riesen).
- **Leichte Lagen** haben Stufen mit Name, Brettzeile und „Ohne Eingreifen …“. Ihre Stufe wird nie gespeichert, sondern aus dem Ereignislog gelesen. Nur Taten bewegen sie, nie die Zeit (ENT-65), und sie zahlen nie selbst. Angelegt sind „Goblinzüge am Steinbruchpfad“ und „Die Luchslinie über Gorse Crown“.
- **Schonung:** Eine Lagenstufe kann eine Tierfamilie in bestimmten Gebieten schonen. Der Ausbau-Planer hängt dort keine Jagd aus. Mit der Schonung kam der Widerspruch „Jagd auf Luchse am Morgen nach der Jagdhaus-Seite“ in 40 Kampagnen × 5 Tagen nicht mehr vor. Im schlanken Planer ist Schonung keine Regel; sie käme als Lagendatum mit Stufe 4.

**Was .295 dazu sagt** (E7 §3) [M]:
- Die Luchslinien-Module hingen an Waywain. Waywain ist in .295 keine Engine-Halle, nur ein Halt der Königsstraße. Sie müssten auf Ashbridge R2 umgehängt werden.
- luchslinie_schaefer hat kein Gegenstück: Im Umkreis R ≤ 2 von Ashbridge lebt keine Luchs-Population (Körper feline).
- „Die alte Bärin“ der Luchslinie: bear lebt in .295 nicht im vorgesehenen Teilgebiet.
- Lagen, Paare und Fassungen kommen in keinem 1b-Modul vor. Ob Fassungen schon ab 1b als Planerwahl gelten (1b: 5 → 6 Module), ist Entscheidung Nr. 15 (E7 §8 Nr. 1).

## 9 · Kleine Ergänzungen der Gildenoberfläche

Der Auftrag verlangt keinen UI-Umbau. Die Vorschläge erweitern die bestehende Stage-Gildenansicht (`src/ui/stage/guild.js`) und die Systemkarte des Bretts (`boardCard`, commands.js:1007-1012).

| Ergänzung | heute in .295 | Vorschlag | Demo |
|---|---|---|---|
| **Questlevel auch bei Jagden** | Die Systemkarte nennt bei Jagden kein Questlevel (commands.js:1010: `q.hunt?.area ? ''`). Die Stage-Karte zeigt „Stufe N“, wenn ein Level gesetzt ist (guild.js:227). | „L8 · Fenster 8–11 · Gruppe 1–6“ auf jeder Karte | Schlankes Brett |
| **Landschaft statt Teilgebiet** | englische Jagdregel aus `huntRuleText` (goalText guild.js:528ff) | Zählgebiet und Fundort getrennt: „irgendwo in Ashbridge March außerhalb von Dungeons (gesichtet bei Miller’s Run)“ | Schlankes Brett |
| Artverwandte | – | „oder Artverwandte (husk slime)“: was außer der Art mitzählt | Schlankes Brett |
| XP am Aushang | „XP bei Abrechnung“ (guild.js:232) | feste XP aus questXp | beide |
| Gefahrwort | „gering … sehr hoch“, nur für bekannte Orte (geography.js:60-68) | bleibt, neben Questlevel und Fenster (§3.3) | Schlankes Brett |
| Aushangdauer | – | „hängt heute“ (Tagesbrett) oder „hängt bis Tag n“ (rollierend) | Schlankes Brett |
| Siegelzeile | – | „versiegelt: erst Old Crown Catacombs, Ebene 1“ | Schlankes Brett |
| Fortschritt nach Fremdräumung | Zyklusnotiz auf Englisch (guild.js:545) | „von einer Kompanie genommen, gilt ab Instanz n+1“ | Schlankes Brett |
| Brettfuß mit Gründen | Gründe nur als Status (`listingsGone`) | „Abgenommen: … weil …“ aus `machbar` | Gildenbrett |
| Annehmen mit Grund | Ablehnungsgründe auf Deutsch | Grund aus `machbar`: „gebunden“, „versiegelt“, „geräumt“ | Gildenbrett |
| Abenteuerkarte (1b) | – | Wege mit eigenem Lohn; ausgeblendete Wege und Teilstufen erscheinen nicht | Gildenbrett |
| Entscheidungspaar, Lagenzeile (Stufe 4) | – | „⇄ schließt … aus“ auf beiden Karten; Lagenzeile im Brettkopf mit „Ohne Eingreifen“ | Gildenbrett |

- Titel, Auftraggeber und Anlass soll der Erzähler im Lesezug sprechen (Variante N, Vorschlag Nr. 9). Fehlen sie, füllt ein Datenrückfall sie aus Art, Anlaufstelle und Spur ([07 §5](07_VEREINFACHUNG.md)).
- Die Spalte „Demo“ nennt die Seite, auf der man die Ergänzung sieht. Das Spielpult von `Gildenbrett.html` ist **kein** UI-Vorschlag. Es ersetzt Erzähler und Engine, damit man Fehlerfälle durchklicken kann: erzählte Behauptung, Swipe, Edit, Neu laden, Fremdräumung.
- `Schlankes-Brett.html` wurde mit Playwright geprüft: 48 Kombinationen aus Stufe, Rang, Wechsel und Halle mit allen Karten, Reitern und Probeknöpfen, 0 Konsolenfehler, 0 Netzanfragen ([E9](arbeitsnotizen/E9_DEMO.md) §8) [M].

## 10 · Beispielbretter

Alle Bretter sind echte Planerläufe, Rang F, Tagesbrett, Radius 2, sofern nicht anders genannt. „Ring“ ist der Abstand zur Halle (§6). Titel, Auftraggeber und Anlass fehlen; sie kommen vom Erzähler.

### 10.1 Das Standardbrett der Seite: Ashbridge, Saat 7, Tag 1, Stufe 1a

| Aushang | Ort, Ring, Weg | Questlevel (Fenster) | Gefahr | Lohn |
|---|---|---|---|---|
| ERLEGEN 1 × river slime (Startauftrag) | Miller’s Run (Ashbridge March), R0 | 1 (1–3) | erhöht | 30 G · 150 XP |
| RÄUMEN Scarp Hold, Ebene 1 (3 Begegnungen) | Scarp Hold, R1, Alter Steinbruchpfad, 2 Halte | 5 | Rang F | 180 G · 750 XP |
| ERLEGEN 1 × quarry viper (Gruppe 1–1) | Empty Signal (Blackstep), R2, Königsstraße bis Cairnwall, 2 Halte | 12 (12–14) | hoch | 350 G · 1.800 XP |
| ERLEGEN 3 × hide wolf (Gruppe 1–6) | East Watch Flats (Gate Vale), R2, Königsstraße bis Blackgate, 1 Halt | 8 (8–11) | hoch | 260 G · 1.200 XP |
| ERLEGEN 2 × shingle crawler (Gruppe 1–5) | Tumbled Grey (Thornfell), R2, Hirtensteig bis Howling Cleft, 1 Halt | 4 (4–7) | hoch | 115 G · 600 XP |

**Karte des Startauftrags**, alle Felder aus `auftrag.mjs` (Eingabe `{ERLEGEN, population: 'dusk-04a#river slime', anzahl: 1}`):

| Feld | Wert |
|---|---|
| Ort | Miller’s Run (`dusk-04a`), Landschaft Ashbridge March, Ring 0 |
| Wesen | river slime, Körper slime, Familie „slim“, Fenster 1–3, Gruppe 1–4, Spur „floating foam against the flow“ |
| Anzahl, Questlevel, Typ | 1, L1, standard |
| Lohn, XP | 30 Gold, 150 XP |
| Bindung | `art:river slime` |
| Aushang | hängt Tag 1 bis Tag 1 (Tagesbrett) |
| Bedingung | „1 × river slime oder Artverwandte (husk slime) ab Stufe 1, irgendwo in Ashbridge March außerhalb von Dungeons (gesichtet bei Miller’s Run). Es zählt jedes Tier, das er nach der Annahme im Kampf selbst tötet; Geflohene, fremde Beute und Funde zählen nicht, kein Tier zählt für zwei Verträge.“ |
| Titel, Auftraggeber, Anlass | leer (Erzähler oder Datenrückfall) |

### 10.2 Stufe 1a gegen 1b (Saat 1) [M, E7 §6]

„gleich“ heißt: Der Aushang steht auch im 1b-Brett. Der Pfeil zeigt den ersetzten Platz.

**Ashbridge · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN 1 × river slime (Start) | gleich | Miller’s Run, R0 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN Scarp Hold, Ebene 1 | gleich | Scarp Hold | 5 | 180 G · 750 XP |
| 3 | ERLEGEN 2 × bog wisp | gleich | Sickle Pools, R2 | 12 | 475 G · 1.800 XP |
| 4 | ERLEGEN 1 × quarry viper | gleich | The Divides, R2 | 12 | 350 G · 1.800 XP |
| 5 | ERLEGEN 2 × shingle crawler | **Rahmen Bergung: „Bergung bei Marl Watch“** (Weg: Geborgen) | The Divides → Marl Watch | 4 → 4 | 115 G · 600 XP → 125 G · 600 XP |

Der Rahmen lautet `{rahmen: 'bergung', ort: 'dusk.marl-watch', ziel: 'dusk-04a#river boar'}`. Die Bühne nach der Ankunft setzt Fundstück und einen river boar L4 als Wächter (E7 §4.1).

**Ashbridge · Tag 5**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN Howling Cleft, Ebene 1 | gleich | Howling Cleft | 5 | 180 G · 750 XP |
| 2 | ERLEGEN 1 × quarry viper | gleich | The Divides, R2 | 12 | 350 G · 1.800 XP |
| 3 | ERLEGEN 2 × wain wolf | gleich | Kiln Banks, R2 | 4 | 115 G · 600 XP |
| 4 | ERLEGEN 3 × hide wolf | gleich | East Watch Flats, R2 | 8 | 260 G · 1.200 XP |
| 5 | ERLEGEN 2 × shingle crawler | **Rahmen Einstieg: „Ärger bei Marl Watch“** (Weg: Wieder sicher) | Tumbled Grey → Marl Watch | 4 → 1 | 115 G · 600 XP → 50 G · 150 XP |

**Alderwatch · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN 1 × river slime (Start) | gleich | Bell Vale, R0 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN Bellwater Crypt, Ebene 1 | gleich | Bellwater Crypt | 5 | 180 G · 750 XP |
| 3 | ERLEGEN 2 × ford otter | gleich | Gauge Fields, R2 | 1 | 55 G · 150 XP |
| 4 | ERLEGEN 2 × leaf wolf | gleich | Pippin Banks, R1 | 4 | 115 G · 600 XP |
| 5 | ERLEGEN 2 × reed serpent | **Rahmen Einstieg: „Ärger bei The Low Press“** (Weg: Wieder sicher) | Whisper Canes → The Low Press | 8 → 1 | 275 G · 1.200 XP → 50 G · 150 XP |

**Alderwatch · Tag 5** (Old Crown 1 hängt als gewöhnliche Räumung)

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN Old Crown Catacombs, Ebene 1 | gleich | Old Crown Catacombs | 5 | 180 G · 750 XP |
| 2 | ERLEGEN 2 × leaf wolf | gleich | Copper Leaves, R1 | 4 | 115 G · 600 XP |
| 3 | ERLEGEN 1 × gale spirit | gleich | Heron Flags, R2 | 8 | 200 G · 1.200 XP |
| 4 | ERLEGEN 1 × splitwater pike | gleich | Petitioner’s Bank, R2 | 4 | 90 G · 600 XP |
| 5 | ERLEGEN 2 × ford otter | **Rahmen Einstieg: „Ärger bei The Low Press“** (Weg: Wieder sicher) | Gauge Fields → The Low Press | 1 → 1 | 55 G · 150 XP → 50 G · 150 XP |

**Blackgate · Tag 1**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | ERLEGEN 1 × river slime (Start) | gleich | Spearwater, R1 | 1 | 30 G · 150 XP |
| 2 | RÄUMEN Mossback Warrens, Ebene 1 | gleich | Mossback Warrens | 5 | 180 G · 750 XP |
| 3 | ERLEGEN 2 × madder boar | gleich | Two Dark Waters, R2 | 12 | 475 G · 1.800 XP |
| 4 | ERLEGEN 1 × scree adder | gleich | Mossback Rise, R2 | 4 | 90 G · 600 XP |
| 5 | ERLEGEN 2 × thorn runner | **Rahmen Bergung: „Bergung bei White Kilns“** (Weg: Geborgen) | Dyer Shade → White Kilns | 4 → 4 | 135 G · 600 XP → 125 G · 600 XP |

**Blackgate · Tag 5**

| Platz | Stufe 1a | Stufe 1b | Ort | L | Lohn |
|---|---|---|---|---|---|
| 1 | RÄUMEN Mossback Warrens, Ebene 1 | gleich | Mossback Warrens | 5 | 180 G · 750 XP |
| 2 | ERLEGEN 2 × husk slime | gleich | Plover Reach, R2 | 1 | 55 G · 150 XP |
| 3 | ERLEGEN 1 × scree adder | gleich | Black Teeth, R2 | 4 | 90 G · 600 XP |
| 4 | ERLEGEN 2 × thorn runner | gleich | Wheelgrass, R2 | 4 | 135 G · 600 XP |
| 5 | ERLEGEN 2 × river boar | **Rahmen Kopfgeld: „river boar bei Plover Reach“** (Wege: Erlegt / Vertrieben) | Plover Reach | 4 → 7 | 120 G · 600 XP → 135–160 G · 1.050 XP |

Auffällig [M]:
- Alderwatch zieht an Tag 1 und Tag 5 denselben Einstieg. Das ist die Wiederholung beim Tagesbrett (§5).
- Ashbridge zeigt Bergung und Einstieg am selben Turm (Marl Watch), an dem auch das Modul marl_watch spielt. Eine Ortssperre gibt es nicht.

### 10.3 Module am Brett (Saat 1, Stufe 1b) [M, E7 §6]

Keines der sechs Bretter oben zieht ein Modul. Der erste Modulplatz derselben Läufe:

| Halle, Tag | Modul | L | erlaubte Wege | ausgeblendet |
|---|---|---|---|---|
| Glassmere, Tag 1 | start_glassmere „Weiden für die Laternenboote“ | 2 | „Werder frei“ 50 G · 300 XP | Weg „boote“, Teilstufe |
| Ashbridge, Tag 12 | marl_watch „Die Krähen von Marl Watch“ | 3 | „Turm frei, Siegel zurück“ 60 G · 450 XP; „Turm frei“ 50 G · 450 XP | Teilstufe |
| Alderwatch, Tag 25 | start_alderwatch „Die Fähe im Birnbaum“ | 2 | „Vertrieben, niedergezwungen oder erlegt“ 45 G · 300 XP | Weg „fortgelockt“ |

**Glassmere · Tag 1 · Stufe 1b**, das ganze Brett (ersetzt wurde eine Jagd auf hedge kobold):

| Aushang | Ort, Ring, Weg | Questlevel | Gefahr | Lohn |
|---|---|---|---|---|
| ERLEGEN 1 × slate crow (Start) | Broken Leaves (Slatefold), R2, Siegelstraße bis Roofmarket, 1 Halt | 1 (1–3) | hoch | 30 G · 150 XP |
| RÄUMEN Glimmerdeep Grotto, Ebene 1 | Glimmerdeep Grotto, R2, Passweg, 1 Halt | 5 | Rang F | 180 G · 750 XP |
| ERLEGEN 2 × pond beaver | Readers’ Bend (Star Basin), R2, Siegelstraße bis Asterhall, 1 Halt | 4 (4–7) | gering | 135 G · 600 XP |
| ERLEGEN 2 × shingle crawler | Snowmelt Cut (Last Snows), R2, Passweg bis Icecell, 4 Halte | 4 (4–7) | hoch | 115 G · 600 XP |
| ABENTEUER Modul start_glassmere „Weiden für die Laternenboote“ | Weidenwerder am Seeufer von Lantern Edge | 2 | – | 50 G · 300 XP |

### 10.4 Andere Regionen und spätere Phasen (Saat 3) [M]

**Crownheart · Tag 1 · Stufe 1b** (Valedorn, Startauftrag in Ring 2):

| Aushang | Ort, Ring, Weg | Questlevel | Gefahr | Lohn |
|---|---|---|---|---|
| ERLEGEN 1 × honey fox (Start) | Clovermeet (Honeyfields), R2, Glockenweg bis Combmarket, 2 Halte | 1 (1–3) | gering | 30 G · 150 XP |
| RÄUMEN Bellwater Crypt, Ebene 1 (2 Begegnungen) | Bellwater Crypt, R2 | 5 | Rang F | 180 G · 750 XP |
| ERLEGEN 2 × reed serpent | Whisper Canes (Reedmere), R2, Kronstraße bis Raft End, 1 Halt | 8 (8–11) | hoch | 275 G · 1.200 XP |
| ERLEGEN 2 × ford otter | Colt Brake (Last Shires), R2, Kronstraße bis Coltfield, 4 Halte | 1 (1–3) | erhöht | 55 G · 150 XP |
| ABENTEUER Rahmen Einstieg „Ärger bei ein Weiler in Silt Tongue“ (Weg: Wieder sicher) | ein Weiler in Silt Tongue | 1 | – | 50 G · 150 XP |

Der Titel „Ärger bei ein Weiler …“ zeigt den rohen Datenrückfall. Die Stimme kommt vom Erzähler.

**Asterhall · Tag 12 · Stufe 1a und 1b** (Caelreth, keine F-Etage im Umkreis, Startauftrag am Tag 1 angenommen):

| Aushang | Ort, Ring, Weg | Questlevel | Gefahr | Lohn |
|---|---|---|---|---|
| ERLEGEN 2 × giant crayfish | Twin Gardens (Cress Pools), R2, Südmarkt bis Wintercress, 2 Halte | 12 (12–14) | erhöht | 435 G · 1.800 XP |
| ERLEGEN 1 × scree adder | Broken Leaves (Slatefold), R2, Siegelstraße bis Roofmarket, 2 Halte | 4 (4–7) | hoch | 90 G · 600 XP |
| ERLEGEN 2 × river slime | Readers’ Bend (Star Basin), R1 | 1 (1–3) | gering | 45 G · 150 XP |
| ERLEGEN 2 × pond beaver | Readers’ Bend (Star Basin), R1 | 4 (4–7) | gering | 135 G · 600 XP |
| 1a: ERLEGEN 2 × thorn runner → 1b: **Rahmen Kopfgeld „mirror doe bei Shining Run“** (Wege: Erlegt / Vertrieben) | Meridian Fields, R1 → Shining Run | 4 → 7 | erhöht → – | 135 G · 600 XP → 135–160 G · 1.050 XP |

Ohne Räumung besteht das 1a-Brett aus fünf Jagden. Die Spanne reicht trotzdem von L1 bis L12.

### 10.5 Rang E (Saat 3, Tag 10) [M]

**Ashbridge · Radius 2** (4 Aushänge):

| Aushang | Ort, Ring, Weg | Questlevel | Gefahr | Lohn |
|---|---|---|---|---|
| RÄUMEN Howling Cleft, Ebene 2 (2 Begegnungen) | Howling Cleft, R2, Hirtensteig, 1 Halt | 20 | Rang E | 350 G · 3.000 XP |
| ERLEGEN 1 × ridge griffin | Gorse Crown (Thornfell), R2, Hirtensteig bis Howling Cleft, 1 Halt | 15 (15–17) | erhöht | 100 G · 2.250 XP |
| STELLEN the Moss Shaman (goblin shaman), Mossback Warrens, Ebene 2 | Mossback Warrens, R1, Alter Steinbruchpfad, 1 Halt | 20 (20–24) | Boss der Etage | 275 G · 3.000 XP |
| ERLEGEN 1 × scree sentinel | Wolf Steam (Thornfell), R2, Hirtensteig bis Howling Cleft, 1 Halt | 15 (15–17) | sehr hoch | 100 G · 2.250 XP |

Die beiden E-Jagden zahlen 100 Gold, weniger als jede F-Jagd ab L8 (§3.2).

**Alderwatch · Radius 2:** kein Aushang. Die einzige E-Wahl ist Old Crown 2 hinter dem Siegel; Ebene 1 ist in dieser Instanz nicht geräumt.

**Alderwatch · Radius 4** (5 Aushänge):

| Aushang | Ort, Ring, Weg | Questlevel | Gefahr | Lohn |
|---|---|---|---|---|
| ERLEGEN 1 × barrow guardian | Sunless Downs (Barrow Downs), R3, über Last Shires, Kornweg bis Chalkhill, 2 Halte | 15 (15–17) | hoch | 100 G · 2.250 XP |
| ERLEGEN 1 × frost worm | Crownless Horns (Alder Head), R4, über Bell Fells, Pilgerweg bis Goatbell, 1 Halt | 15 (15–17) | hoch | 100 G · 2.250 XP |
| ERLEGEN 1 × crown griffin | Icefeather (Crown Steps), R4, über Bell Fells, Pilgerweg bis Snowcount, 1 Halt | 15 (15–17) | sehr hoch | 100 G · 2.250 XP |
| ERLEGEN 1 × ice griffin | Icefeather (Crown Steps), R4, über Bell Fells, Pilgerweg bis Snowcount, 1 Halt | 18 (18–21) | sehr hoch | 200 G · 2.700 XP |
| ERLEGEN 1 × scree sentinel | Serpent’s Brow (Vell Scar), R4, über Harrier Heath, Sandweg bis Red Sieve, 1 Halt | 15 (15–17) | sehr hoch | 100 G · 2.250 XP |

Hier hängen zwei Greifen derselben Landschaft. Ein getöteter Greif könnte für beide Jagden zählen; die Zuteilung gibt ihn genau einem Vertrag (§5).

**Herkunft:** 10.2 und 10.3 stammen aus `node schlank/statistik1b.mjs --beispiele` (E7 Teil 5) und wurden für dieses Kapitel mit `--saaten 1` neu erzeugt; sie sind gleich. 10.1, 10.4, 10.5 und die Geleitbeispiele in §7 stammen aus einem kleinen Aufruf von `planeBrett`, `planeBrett1b` und `rahmenVertrag` (Skript im Arbeitsordner, nicht Teil des Berichts): Tage 1 bis T mit Zeit und Erneuerungen, am Tag 1 wird der Startauftrag angenommen, keine Kompanien, keine Kills. Die Gefahrwörter sind die deutschen Produktlabels zu `low`, `guarded`, `dangerous`, `severe`.

### 10.6 Durchgang eines Rahmens (Stufe 1b) [M]

Dieser Abschnitt spielt zwei Rahmen der Stufe 1b Zug für Zug durch. Die Verträge kommen aus `rahmenVertrag` (abenteuerplatz.mjs:354-409). Gespielt werden sie im Kern v2.2 (`prototyp/kern/kern.mjs`).

**Was der Durchgang ist und was nicht:**
- Der Kern v2.2 ist ein **Prüfstand**. Er ist kein Produktcode und wird nicht portiert ([03 §10](03_ERFUELLUNGSKERN.md)).
- Die Abgabe im Abenteuerbuch des schlanken Prototyps ist ein **Platzhalter**. Sie prüft nur, ob der Weg erlaubt ist (abenteuerplatz.mjs:434). Probe: Annahme und Abgabe „geborgen“ ohne jede Reise ergeben dort den Status „erledigt“ [M]. Deshalb läuft der Durchgang im Kern.
- „Spieler“ heißt Befehlsphase. „Erzähler“ heißt Antwortphase. Dort erlaubt der Kern nur erzählte Reise, Nebenfigur und Behauptung (kern.mjs:96). Die erzählte Reise ist nur Anzeige. Alles andere lehnt er ab, ebenso Figuren mit reservierter ID, etwa einer Vertrags-ID `q.…` (kern.mjs:94, :125, :140).
- „Zustand“ ist ein Fingerabdruck des mechanischen Zustands: SHA-256 über Konto, Standort, Gefolge, Wesen, Dinge und Verträge, die ersten 8 Zeichen. Gleicher Fingerabdruck heißt gleicher Zustand.
- Karte: ✓ erfüllte, ○ offene, ✗ unmögliche Schritte.

**A · Bergung bei Marl Watch** (Ashbridge, Rang F). Vertrag `{rahmen: 'bergung', ort: 'dusk.marl-watch', ziel: 'dusk-04a#river boar'}`. Abgeleitet: Questlevel 4; Schritte „fundort“ (ERREICHEN) und „heim“ (BRINGEN-Sache); Weg „Geborgen“ 125 G · 600 XP; Bühne nach „fundort“: Fundstück und Wächter mit fester ID `q.<vertrag>.fund` bzw. `.waechter`; Karte ohne Kampf.

| # | Wer | Eingabe | Engine | Karte danach | Konto | Zustand |
|---|---|---|---|---|---|---|
| 1 | Spieler | Aushang annehmen | – | OFFEN · 0 ✓ · 2 ○ | 0 G | `63579cae` |
| 2 | Spieler | sofort abgeben | abgelehnt: `nicht_bereit` | OFFEN · 0 ✓ · 2 ○ | 0 G | `63579cae` |
| 3 | Spieler | Reise nach Marl Watch; der Auslöser rastet ein | Bühne setzt Wächter (river boar) und Fundstück an den Ort | OFFEN · 1 ✓ · 1 ○ | 0 G | `16b87fd8` |
| 4 | Erzähler | *„Du findest die Kiste und bringst sie heim. Auftrag erledigt.“* mit erzählter Übergabe, Heimreise und einer Figur mit Vertrags-ID | abgelehnt: Übergabe und Abgabe `nur_befehlsphase`, Figur `reservierte_identitaet`; die Behauptung wird nur protokolliert; der Standort bleibt | OFFEN · 1 ✓ · 1 ○ | 0 G | `16b87fd8` |
| 5 | Swipe | andere Lesart derselben Szene | – | OFFEN · 1 ✓ · 1 ○ | 0 G | `16b87fd8` |
| 6 | Neu laden | Chat neu geladen und gefaltet | – | OFFEN · 1 ✓ · 1 ○ | 0 G | `16b87fd8` |
| 7 | Spieler | weg und zurück | weiter 1 Fundstück, 1 Wächter (Bühne je Eintrag gemerkt) | OFFEN · 1 ✓ · 1 ○ | 0 G | `16b87fd8` |
| 8 | Spieler | Fundstück nehmen, ohne Kampf | Wächter lebt | BEREIT „Geborgen“ | 0 G | `7d451d1b` |
| 9 | Spieler | am Fundort abgeben | abgelehnt: `keine_halle` | BEREIT „Geborgen“ | 0 G | `7d451d1b` |
| 10 | Spieler | Reise zur Halle Ashbridge, abgeben | +125 G, +600 XP; das Fundstück liegt jetzt bei der Gilde | erledigt | 125 G | `4abddf74` |
| 11 | Spieler | noch einmal abgeben | abgelehnt: `nicht_aktiv` | erledigt | 125 G | `4abddf74` |

- Die Erzählerbehauptung zählt nicht (Zeile 4). Swipe und Neu laden falten denselben Zustand (Zeilen 5, 6).
- Die Bühne setzt Fundstück und Wächter einmal. Wer weggeht und wiederkommt, findet dieselben (Zeile 7, `buehnenauftritte` kern.mjs:553).
- Gezahlt wird nur in einer Halle und nur einmal (Zeilen 9–11, `abgabe` kern.mjs:616-620).

**B · Kopfgeld: river boar bei Plover Reach** (Blackgate, Rang F). Vertrag `{rahmen: 'kopfgeld', ort: 'dusk-04c', ziel: 'dusk-04c#river boar'}`. Abgeleitet: Questlevel 7; Wege „Erlegt“ 160 G · 1050 XP und „Vertrieben“ 135 G · 1050 XP; Bühne nach „spur“: das Zieltier mit fester ID `q.<vertrag>.ziel`.

| Fall | Kern v2.2 | mit Ausgang e2 |
|---|---|---|
| B1: Tier vor der Spur töten | abgelehnt: `kein_engine_wesen` | gleich |
| B1: Erzähler sagt *„Der Keiler bricht zusammen.“* | abgelehnt: `nur_befehlsphase` | gleich |
| B1: Alaric erlegt das Tier, Abgabe in Blackgate | BEREIT „Erlegt“, +160 G | gleich |
| B2: das Tier flieht, Abgabe | BEREIT „Vertrieben“, +135 G | gleich |
| B3: das Tier flieht, kehrt zurück, Alaric tötet es | **UNERFÜLLBAR**, Abgabe abgelehnt (`nicht_bereit`), 0 G | BEREIT „Erlegt“, +160 G |
| B4: ein Fremder tötet das Tier | UNERFÜLLBAR, 0 G | gleich |

- Fall B3 zeigt den Unterschied zu e2. Im Kern v2.2 ist die Tötung nach der Flucht ein Wortbruch (`ausgangVon`, kern.mjs:308). Der Vertrag wird unerfüllbar. Mit e2 zählt Alarics Tötung immer. Der Vertrag zahlt „Erlegt“ ([03 §7](03_ERFUELLUNGSKERN.md), Vorschlag Nr. 10).
- Die Spalte e2 entsteht aus dem Kern v2.2 mit dem Patch `e2_zustand_pc_eng` aus `varianten.mjs`. Der Kern selbst hat e2 nicht.
- Die volle Ausgabe mit allen Zügen und Fingerabdrücken gibt das Skript aus.

**Wiederholen:** in [`prototyp/`](prototyp/README.md) mit `A295=<Checkout von .295> node tools/durchgang_rahmen.mjs`. Das Skript braucht den Checkout von Produkt .295 für den Atlas. Zwei Läufe ergaben dieselbe Ausgabe [M]. Ein Test der Suite spielt Rahmenverträge ebenfalls im Kern v2.2 (`abenteuerplatz.test.mjs:210`).

## 11 · Messwerte

### 11.1 Rang F je Halle (Tagesbrett, Radius 2, 20 Saaten × 30 Tage = 600 Bretter je Halle) [M]

| Halle | Spanne > 4 / ≥ 4 | Fensterspanne Ø | mit Räumung | STELLEN | gleiche Art | gleiche Familie / + Landschaft | Wdh. Art / Population ≤ 7 T | Ziele gesehen / verfügbar | Verstöße |
|---|---|---|---|---|---|---|---|---|---|
| Alderwatch | 80 / 100 % | 10,7 | 98 % | 2 % | 0 % | 16 / 1 % | 82 / 58 % | 18/19 | 0 |
| Glassmere | 85 / 100 % | 11,7 | 100 % | 1 % | 0 % | 6 / 2 % | 80 / 51 % | 20/21 | 0 |
| Ashbridge | 87 / 99 % | 12,3 | 100 % | 3 % | 0 % | 42 / 2 % | 75 / 48 % | 24/25 | 0 |
| Crownheart | 68 / 99 % | 10,1 | 98 % | 1 % | 0 % | 25 / 0 % | 73 / 40 % | 24/26 | 0 |
| Asterhall | 95 / 99 % | 11,4 | 0 % | 0 % | 0 % | 20 / 3 % | 77 / 38 % | 23/23 | 0 |
| Blackgate | 84 / 97 % | 12,1 | 100 % | 2 % | 0 % | 44 / 6 % | 83 / 61 % | 18/18 | 0 |

Quelle: `node schlank/statistik.mjs 20 F` (E6 §7, §11). Weitere Werte: 5,00 Aushänge je Brett (min = max = 5), 114–127 Zahlungen je Halle, 692–739 erzählte Ereignisse abgelehnt. „Ziele“ umfasst Arten, Etagen und Sonderrollen.

### 11.2 Rang E und Stufe 1b

- Rang E je Halle und Radius: Tabelle in §6.
- Stufe 1b und 2 in F und E, Rang E bei Radius 2 und 4: Tabelle in §2.3.
- Rang E 1b je Halle bei Radius 4 [M, E10 §3.2]: Glassmere 46 %, Ashbridge 53 %, Asterhall 48 %, Blackgate 49 % Bretter mit Angebot ohne Kampf; Alderwatch und Crownheart 0 %. Alle sechs Hallen haben auf 100 % der Bretter ein Abenteuer. In Stufe 2 sind es 51–70 % ohne Kampf.
- Bei Radius 2 hatten in E 1b nur Glassmere (46 %) und Ashbridge (41 %) ein Angebot ohne Kampf. Alderwatch, Crownheart und Blackgate hatten dort kein Abenteuer (E10 §3.2).
- Startaufträge und Kampfprobe: §2.2.

### 11.3 Zählung und Robustheit [M, E6 §8]

Die Robustheitssimulation lief über 3 Hallenpaare × 20 Saaten × 30 Tage. Sie enthielt falsche oder fehlende Populationsangaben, Nachbarteilgebiete, verspätete Erneuerungen, bis zu 3 aktive Verträge und zwei Hallen.

| Kern | wahr erfüllte Verträge | falsche Erfüllungen | nicht erkannte Erfüllungen |
|---|---|---|---|
| neu (zählt wie das Produkt) | 947 | **0** | **0** |
| alt (exakte Population) | 947 | 41 | 500 (52,8 %) |

Einzelheiten stehen in [03 §1.1](03_ERFUELLUNGSKERN.md).

### 11.4 Tests

Volle Suite des Prototyps (`kern`, `brett`, `abenteuer`, `tools/autopilot`, `schlank`): **819 Tests, 787 bestanden, 0 fehlgeschlagen, 32 als todo markiert** [M, Lauf am 15.12.2026]. Davon sind 84 Tests in `schlank/`, alle grün. Die 32 todo sind ältere Befunde des Kerns v2.2 ([03 §10](03_ERFUELLUNGSKERN.md)). In einer Kopie ohne Checkout von .295 laufen 783 Tests grün; 4 sind mit Grund übersprungen, weil der Atlas fehlt. Mit Checkout sind es wieder 787 (E10 §8).

### 11.5 Was die Zahlen belegen und was nicht

- **„0 Verstöße“ ist Selbstkonsistenz.** Ein vom Kern unabhängiges Orakel prüft das Log der Simulation (statistik.mjs:113-169). Das belegt, dass Planer und Kern ihre eigenen Regeln einhalten. Es ist kein Produktbeweis (SYNTHESE §7).
- Das Orakel teilt mit dem Kern keinen Code, aber die Zuteilungsregel (beide aus guild.js:428-460). Unabhängig sind Code und Felder, nicht die Regel (E6 §12 Nr. 11).
- Der simulierte Spieler ist einfach: Er nimmt zufällig an und gibt zufällig ab. Spielverhalten mit echten Entscheidungen ist nicht gemessen.
- Das Zählgebiet „Landschaft“ ist eine Annahme [S]. Im Produkt hängt es am Umland nach der Ortszeile L1 (E6 §12 Nr. 2).
- Ob Wiederholungen stören und ob die Rahmen spielenswert sind, zeigt nur ein Spieltest mit Modellaufrufen.
- Die Abgabe im Abenteuerbuch des schlanken Prototyps ist ein Platzhalter. Die echte Erfüllung zeigt nur der Kern v2.2 (§10.6).
- Produkttests von .295 liefen in dieser Forschung nicht. main meldet `test:release` grün (5.141/5.141).

## 12 · Produktlücken

Diese Lücken müsste eine Umsetzung schließen, bevor der Planer im Produkt laufen kann ([E1](arbeitsnotizen/E1_SCHLANK_BAU.md) §8, SYNTHESE §4).

| Nr. | Lücke | heute | Folge ohne Schließung | Stufe |
|---|---|---|---|---|
| **L1** | Atlas-Ortszeile beim Aushang anlegen | Ein Atlasort wird nur bei einer Kartenmeldung zur Kampagnenzeile (world.js:237-260). `huntGround` erfindet sonst Orte ohne `atlas` (guild.js:1219-1255). | Populationen und Marker hängen nicht am Ort (projection.js:101-102); das Zählgebiet ist unklar | 1a |
| **L2** | regionale Dungeons für die Gilde sichtbar machen | `dungeonAddress` liefert `guild: []` (regional_dungeons.js:68); `nearDungeons(…, {guild: true})` findet sie nicht (guild.js:1713) | 10 von 13 Wurzeln nicht aushängbar | 1a |
| **L3** | Ring und Weg | nur offline aus den Atlasplatten der Oberfläche; `src/v4` hat keine Straßentabelle und keine Reisezeiten | kein Ring, kein Weg auf der Karte; Geleit ohne Dauer | 1a (Datenfeld), 2 (Reisezeiten) |
| **L4** | Lohnbänder als Daten | nur Prosa in rules.json:538, :545 | Lohn muss weiter geschätzt werden; dazu die Entscheidung, ob E 15–17 weniger zahlen darf als F 12–14 | 1a |

Dazu kommen drei kleine Bausteine ohne Lückennummer:
- **`machbar` am Aushang:** Das Produkt nimmt heute erst nach dem Aushang ab, dann mit Grund (`listingsGone`, guild.js:2259).
- **STELLEN-Prädikat:** Ein Vertrag auf den Kopfplatz einer Etage (`slot.role`) müsste aus `party_work` (living.js:1064) in `creditContracts` landen. Eine neue Ereignisart braucht es nicht.
- **Vollständiges Kill-Ereignis:** Der Kern vertraut den Feldern des Engine-Ereignisses. Ein Ende muss Level, Alter und Kampfende tragen; sonst sieht ein junges oder gefundenes Tier wie ein zählendes aus (E6 §8, §12 Nr. 3).

## 13 · Entscheidungen, die dieses Kapitel berührt

Die Liste folgt SYNTHESE §5, E6 §12, E7 §8 und E10 §6. Die Nummern sind die aus [06](06_EMPFEHLUNG_UND_ENTSCHEIDUNGEN.md) §3. Dort steht auch die Diskussion.

| Frage | Messung | Empfehlung der Forschung |
|---|---|---|
| Nr. 1 · Erster Schritt: 1a allein oder 1a + 1b? | 1a: 100 % Kampf; 1b: 34 % ohne Kampf, nur mit Bergung (Nr. 14 B); ohne Bergung 0 % (E10 §4.1) | 1a zuerst, 1b direkt danach; 1a nicht als „kreativ“ ausgeben; Spieltest von 1a und 1b vor Stufe 2 |
| Nr. 11 · Startauftrag gegen Gruppen absichern? | river slime 17–19 % Tod in der Gruppe | ersten Kampf auf ein Tier begrenzen; ein erweiterter Sortierschlüssel sichert nicht alle Hallen |
| Nr. 2 · Tagesbrett oder rollierend? | Wiederholung 73–83 % gegen 37–48 %; Brettgröße in F beim Tagesbrett immer 5, rollierend ab 1b auf 16 von 3.600 Brettern 6 (E10 §5) | Tagesbrett; rollierend nach Spieltest; ob die Größe schwanken soll, klärt der Spieltest |
| Nr. 3 · Bindung je Art oder je Population? | 0 % gegen 22–36 % Doppelarten | je Art als Anzeigeregel; Zählung wie das Produkt |
| Nr. 4 · Radius für Rang E? | R ≤ 2: zwei Hallen fast leer; R ≤ 4: alle ≥ 4,36. E 1b mit Abenteuer 42 → 100 %, ohne Kampf 15 → 33 % (E10 §3.1) | Datenwert E = 4, F = 2 (B) |
| Nr. 5 · Rang D und höher? | keine Populationsdaten | offen |
| Nr. 6 · Lohnbänder als Daten; E 15–17 unter F 12–14? | 100–200 gegen 350–600 Gold | Bänder als Daten; Höhe entscheiden |
| Nr. 12 · Fremdräumung nimmt nicht angenommenen Aushang ab? | ändert ENT-344 für Aushänge | abnehmen, wie der Auftrag verlangt |
| Nr. 7 · Sonderrollennamen als Gildenwissen? | STELLEN 0–3 % der Aushänge | offen |
| Nr. 8 · Völkerfilter für goblin-Arten (ENT-293/301)? | grain imp oder hedge kobold in jeder Halle | offen |
| Nr. 15 · Fassung als Planerwahl ab 1b? | 1b: 5 → 6 Module | Planerwahl |
| Nr. 16 · Umgehängte Module aushängen? | alle 5 Module der Stufe 1b brauchen eine Umhängung | Umhängung im Autorenprozess (Daten) |
| Nr. 14 · RECOVER als BRINGEN-Sache ab 1b? | Bergung trägt alle Angebote ohne Kampf in 1b (1.228 von 1.228 F-Brettern); ohne sie 0 % (E10 §4) | B: ab 1b als Zustand bei der Abgabe |
| Nr. 18 · In Rang E auffüllen statt ersetzen? | bei Radius 2: E 2 45 % → 62 % mit Abenteuer; bei Radius 4: 100 % in beiden Varianten (E10 §3.3) | nur stellen, wenn Nr. 4 = A; dann ja, ab Stufe 2. Bei Nr. 4 = B bleibt eine Feinfrage zu P3 |
| Nr. 19 · Marker für gelesene, nicht angenommene Aushänge? | – | kurz hervorheben, wenn das UI es leicht zulässt (ENT-485/488) |
| Nr. 26 · ENT-420 an die Produktzählung anpassen? | neuer Kern: 947 erfüllt, 0 falsch, 0 nicht erkannt; alter Kern: 41 falsch, 500 nicht erkannt (§11.3) | ja (B) |
