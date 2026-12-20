# GD3 E · Was wird aus der Karawane?

**V1 als Standard verwerfen. V2 in zwei getrennten Schritten weiterprüfen.** Die Lieferung darf eine kurze, ehrlich bezahlte Arbeit bleiben. Einen guten zweiten Entschluss gibt es im Feld. Ob die Folge überhaupt angeboten werden kann, hängt im Versuch sogar davon ab, ob schon einmal ein Vertrag mit demselben Titel erledigt wurde. Die Zeugenprüfung darf diese Lücke nicht mit geratenem Wissen füllen.

Ausgangspunkt sind [GD1 Gilde PP1–4 und PP11](GD1_GILDE.md), [GD-GPT-04](GPT_ZWISCHENREVIEW_GD1.md) und die [Auswahl E](GD2_AUSWAHL.md). Alle Zahlen betreffen A0 .326 mit einem lokalen Versuchsaufbau. Es gibt keine Änderung am Spiel.

## Zwei echte Entscheidungen

**Alderwatch, Novice, Rogue mit Bogen, L1, Seed 9.** Nach der Anmeldung bleiben mir 30 G. Für drei haltbare Rationen gehe ich zum Laden, bestätige den Warenkorb für 3 G und kehre zur Gilde zurück. Sie nimmt die Ware. Bisher hätte ich 72 G und wäre L2. Mit V2 habe ich 45 G und 57 XP auf L1. Die Arbeit ist vollständig erledigt. Ich kann jetzt einen anderen Auftrag annehmen oder losziehen. Ein nochmaliger Blick aufs Brett ändert kein Angebot.

Wenn ich jeden Morgen wiederkomme, sehe ich **am siebten Tag** etwas Neues. Hinter The Low Press verkeilen sich Baumstämme. Soll ich den Weg freiräumen oder den Späher für den Umweg sicher dorthin bringen? Das ist die Kurzzeile, die der Versuch aus den veröffentlichten Zielen und Beträgen berechnet.

> clear the jammed logs at The Low Press OR guide the caravan scout to The Low Press · 45 G gross, 115 XP · one payment

- Ich gehe allein hin. Das bloße Vorbeigehen genügt nicht. Eine Feldaktion kostet zehn Minuten. Die Gilde zahlt nach meiner Rückkehr. Insgesamt 50 Minuten und fünf Eingaben. Das Hindernis ist ausgeschaltet, der Späher steht in der Halle.
- Ich nehme den Späher am Schalter mit. Bei Ankunft verlässt er die Gruppe. Ich kehre zurück. 40 Minuten und fünf Eingaben. Der Späher steht am Ziel, die Stämme liegen noch dort.
- Erledige ich beides, sind es sechs Eingaben und 50 Minuten. Es bleibt bei **einer** Zahlung. Lasse ich den Aushang hängen oder breche nach der Annahme ab, bleibt der erste Auftrag bezahlt.

Beide Feldwege bringen den Helden auf L2, 90 G und zwei volle Abschlüsse. Die zehn Minuten Ersparnis sind ein schwacher Grund für eine Eskorte. Der belastbare Unterschied ist, **wer und was am Ort zurückbleibt**. Eine veränderte Atlasroute, tatsächlich umgeleitete Wagen, eine spätere Begegnung oder eine Belohnung des Spähers simuliert der Versuch nicht. Ohne weiteren Nutzen des freien Wegs kann die Eskorte zur Standardwahl werden.

**Proven, L17, Seed 2.** Zwölf Rationen für 12 G, nach Zahlung wieder 45 G in der Tasche. Am nächsten Morgen liegt der Auftrag nach Snow Tables vor. Auf dem Hinweg 560 Minuten, auf dem Rückweg ein Gefahrenhalt nach 429 Minuten und weitere 131 Minuten nach erneutem Reisebefehl. Mit dem Späher sind es 1.120 Minuten, mit dem Beseitigen der Felsen 1.130. Sechs Eingaben pro Weg. Beide bringen 380 G und 1.690 XP. Mit der lokalen Arbeit zusammen 395 G netto und 1.747 XP. Der Held erreicht L18 und 2/5 Proven-Abschlüsse. Das alte Brett gab ihm allein für den kurzen Einkauf fast den gesamten Ertrag dieser Kombination.

## Die beiden Versuche

**V1 · Ein Aushang, zwei Abschlussstufen.** Die Familie `supply` kombiniert `SUPPLY` mit einem zulässigen `DISABLE` aus `open`, vorrangig im kleinsten verfügbaren Ring. `w.combine` liefert die Standardkonditionen. Wer nach dem Einkauf abgibt, wählt ausdrücklich T1. [E-B2](../AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) und [N14](../AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) bleiben erhalten. Halber Bruttolohn und halbe XP, jeweils abgerundet, kein Beförderungsnachweis. Wer die Straße zusätzlich öffnet, erhält die volle Zahlung. Ohne zulässige Straße fällt der Versuch auf die bisherige Lieferung zurück.

Das Ergebnis ist bequem aus einem Auftrag spielbar. Es reserviert aber schon für den reinen Einkauf einen zweiten Ort und zahlt in E immer noch 1.125 XP für 30 Minuten. Die Arbeit draußen wird zum Hebel für einen teuren Teilabschluss. Ein anderer T1-Satz wäre eine eigene Entscheidung.

**V2 · Zwei unabhängige Verträge.** Ein voller Kleinauftrag zahlt den Referenzwert der Menge laut Listenpreis für Reiserationen plus die Hälfte des kleinsten lokalen L1-Honorars. Bei 30 G und 115 XP sind das 15 G und 57 XP zusätzlich zum Warenwert. Die halben XP sind ein Versuchswert für die volle lokale Leistung. Er ist **keine T1-Regel**. Gold und XP stammen aus `contractReward` und dem Warentarif. Die Kampagneneinstellung fließt schon in die Referenz-XP ein. Auf tatsächliche Ausgaben, spätere Umwege, Wiederholungen, Klasse und PC-Level wird kein Aufschlag gezahlt. Bei teurerem Einkauf sinkt der Überschuss. Die Engine akzeptiert weiter jede passende haltbare Nahrung. Ein eigener Vorrat bleibt wertvoll.

Erst die vollständige Abgabe kann einen Kandidaten für `caravan_road` begründen. Der Versuch verlangt dieselbe besetzte Halle, Niederlassung und Vertragsstufe, die öffentliche Abschlussinformation mit passender Vertrags-ID und einen dort anwesenden Schalterzeugen. Fehlen Kenntnis oder Quelle, ist der Fakt geheim oder älter als sieben Tage, entsteht kein Angebot. Das Siebentagefenster befristet nur diese Versuchsidee. Ein bereits veröffentlichter Vertrag behält seine eigenen Bedingungen.

Die normale Ziehung erhält höchstens einen solchen Kandidaten mit Familiengewicht 2. Kein zusätzlicher Platz, keine Wiederholung der Ziehung, höchstens eine Folge pro Ausgangs-ID und keine zweite neben einer aktiven oder ausgehängten Folge der Halle. Das folgt der Richtung von [QUEST-10](../../ideenregister/REGISTER.md#quest-10) und [N10](../AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n10). Der belegte Anlass ist die quittierte Lieferung. Den Feldort wählt der vorhandene Aufgabenbaukasten. Einen neuen Bericht über ein während der Reise tatsächlich beobachtetes Hindernis erzeugt der Versuch damit nicht.

Wenn `open` und `escort` denselben erreichbaren Ort anbieten, gibt es zwei Vollbedingungen. Sonst bleibt allein die Straßenarbeit, ohne geeignetes Ziel entfällt die Folge. Die Feldvergütung verwendet das Arbeitslevel der Straße, `minor` und `scope 0.3`. Straßenarbeit und Eskorte teilen denselben Tarif. Die festen Konditionen setzen [E-B1](../AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) als Ausgangspunkt ein. Weder der lokale Betrag noch Feldgewicht, Meldefrist oder Verhältnis zum Fang sind freigegebene Balancewerte.

## Was kostet die Wahl?

Je zwei gezielt ausgewählte Seeds mit tatsächlich lesbarer Beschaffung, F mit 7 und 9, E mit 2 und 14. Je Seed dieselben drei Starts und zwei Level je Rang. 24 gepaarte Ausgangsfälle × vier Abschlüsse. Zeit und Eingaben laufen ab Annahme einschließlich Rückkehr und Abgabe. Eingaben zählen bestätigte Spielbefehle einschließlich Feldarbeit. Das Öffnen von Menüs, einzelne Mausklicks, die Anmeldung und die erste Brettlesung sind darin nicht enthalten.

| Weg in Alderwatch | Gold brutto → netto | XP | Minuten | Eingaben | Volle Abschlüsse |
|---|---:|---:|---:|---:|---:|
| F bisher | 45 → 42 | 225 | 30 | 5 | 1 |
| F V1 nur Rationen | 35 → 32 | 150 | 30 | 5 | 0 |
| F V1 mit Feldarbeit | 70 → 67 | 300 | 60 | 7 | 1 |
| F V2 lokal | 18 → 15 | 57 | 30 | 5 | 1 |
| E bisher | 380 → 368 | 1.690 | 30 | 5 | 1 |
| E V1 nur Rationen | 215 → 203 | 1.125 | 30 | 5 | 0 |
| E V1 mit Feldarbeit | 430 → 418 | 2.250 | 620 | 9–10 | 1 |
| E V2 lokal | 27 → 15 | 57 | 30 | 5 | 1 |

Das schließt die Zeit bis zur möglichen V2-Folge aus. In F mit Seed 9 vergehen davor 8.545 Minuten und zwölf Eingaben, in E mit Seed 2 dagegen 1.345 Minuten und zwei Eingaben. In F mit Seed 7 und E mit Seed 14 hängt an sieben weiteren Morgen überhaupt keine Folge aus. **12 von 24 Zellen** bieten beide Feldwege an. Das sind zwei von vier ausgewählten Seed-Rang-Paaren mit je sechs gleich reagierenden Starts. Daraus lässt sich keine allgemeine Erscheinungsquote ableiten. Das leere Warten sollte kein empfohlener Spielstil sein.

| Klasse und Startstil | F1 L1 → Level bisher / V1 Teil / V1 voll / V2 lokal | F2 L10 | E1 L17 | E2 L27 |
|---|---|---|---|---|
| Mage · Waybinder | 2 / 2 / 3 / 1 | 10 / 10 / 10 / 10 | 17 / 17 / 18 / 17 | 27 / 27 / 27 / 27 |
| Rogue · Bogen | 2 / 2 / 3 / 1 | 10 / 10 / 10 / 10 | 17 / 17 / 18 / 17 | 27 / 27 / 27 / 27 |
| Warrior · Bell Ward | 2 / 2 / 3 / 1 | 10 / 10 / 10 / 10 | 17 / 17 / 18 / 17 | 27 / 27 / 27 / 27 |

Die Gleichheit ist eine brauchbare Kontrolle für die Lohnregel. Die Level 10, 17 und 27 sowie Proven sind gesetzte Prüfpunkte mit ungenutzten Punkten und Startausrüstung. Sie belegen keine natürliche Karriere oder Klassenbalance. Die Probe enthält kein Kampftraining und keine Schussaktionen. Weder Kampfbeute noch Begleiterhonorare sind im Ertrag enthalten.

## Wo der Vorschlag scheitern kann

**Brettzugang.** Getrennte Prüfung mit 100 weiteren Planungen je Versuchsarm und Rang, Seeds 1–100 einschließlich der oben ausgewählten Seeds. Das Novice-Brett wird zuerst veröffentlicht, seine belegten Identitäten zählen für das anschließende Proven-Brett. Die Messung läuft in Alderwatch ab einem festgehaltenen Weltzustand vor der Ankunft. Die Seedänderung variiert Ziehungen dieses Zustands. Sie erzeugt keine 100 neuen Kampagnen. Bei allen 600 Veröffentlichungen entstehen je fünf Verträge.

| Erstbretter | F Beschaffung | E Beschaffung | F Fang | E Fang | Abweichende F / E Bretter gegenüber A0 |
|---|---:|---:|---:|---:|---:|
| A0 | 14 | 21 | 100 | 22 | – |
| V1 | 14 | 20 | 100 | 24 | 35 / 44 |
| V2 | 14 | 21 | 100 | 22 | 0 / 0 |

Verglichen werden Familie, Titel, Level, Zielarten und Reihenfolge, unter Ausschluss der absichtlich geänderten Vergütung. V1 reicht also über die geänderten 34 Lieferungsaushänge hinaus. Bei V2 bleiben die ersten Ziehungen gleich. **Spätere** Ziehungen können sich schon durch den zusätzlichen Kandidaten ändern, selbst wenn er nicht gewählt wird.

Die [unabhängige Stichprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-game-design-codex/avereth-engine/tools/gd/bench/audit_ce) nimmt deshalb den vollständigen Weg zum ersten Brett, Warrior, Seeds 101–165. Von je 65 Starts sehen in F sieben die Lieferung, davon fünf die Folge und alle fünf die Wahl. In E sehen 14 die Lieferung und elf eine Folge, aber nur fünf haben beide Wege. Bei sechs bleibt ausschließlich Räumen. Damit ist das Doppelziel ohne Vorauswahl in **10 von 130 Brettstarts** auf dem geprüften Weg erreichbar. Beide Reihen benutzen denselben Ablaufcode. Die Gegenprobe ist unabhängig in Auswahl und Auswertung.

**Historische Gegenprobe.** [U37](../../testrun_10b/user-20261218-221805-315/REVIEW.md) bis M202, unmittelbar nach echter Proven-Beförderung. Mit dem gespeicherten Faktor 1,5 ergeben sich in Ashbridge nach 3.973 Minuten bis zur Listung und 30 Minuten ab Annahme bisher 368 G netto und 2.535 XP, L15 → L17. V2 erzielt beim gleichen Einkauf 15 G und 86 XP, weiterhin L15. V1 bietet im gleichen Drei-Morgen-Fenster keine Beschaffung an. Auch V2 hat hier nach lokaler Abgabe an sieben weiteren Morgen keine Folge. Das sind Fortsetzungen unter kontrollierten Bedingungen. Der Spieler hat diese Wege nicht selbst gewählt.

**Fang als Ausweichstrategie.** 24 weitere Wege mit echten Brettangeboten, je Klasse und Seed einmal A0 und einmal V2 bis zum Übergang der Obhut an die Gilde. L1 fängt den River Slime bei Seed 7 im vierten Versuch und bei Seed 9 sofort. 110 bzw. 80 Minuten und acht bzw. fünf Eingaben für 45 G und 135 XP. In E hat auf den ursprünglichen beiden Brettern der Fang gefehlt. Bei Seeds 10 und 23 gelingt dem gesetzten L17-Helden der Fang des Ice Griffin jeweils beim ersten Wurf. Trotz der einfachen Probe dauern beide Rundreisen 1.520 Minuten. Acht bzw. sieben Eingaben, drei bzw. zwei Reisehalte für 345 G und 1.620 XP. Alle drei Klassen zeigen hier dieselben Werte. Eine billige Probe im Feld kann also mit einem kostspieligen Weg zusammenfallen. V2 ändert die Fangmechanik nicht. Die Feldfolge zahlt im E-Beispiel sogar mehr als der Fang mit längerem Anreiseweg. Eine Kalibrierung nur nach dem preiswertesten Ziel greift zu kurz.

**Vorrat, Verzicht und Doppelzahlung.** Je ein F- und E-Fall prüft Einkauf vor Annahme. Der spätere Abschluss kostet zwei Eingaben und null weitere Minuten. Die vorgezogenen drei Eingaben und 30 Minuten fallen beim Aufstocken an. Die Endstände entsprechen dem normalen Einkauf. Mit einem Gold zu wenig verweigert `tradeDraft` die Bestellung auf einer isolierten Zustandskopie. Nach Abbruch von V1 oder V2 nach dem Einkauf bleibt der Preis bezahlt, ohne neue XP oder Abschluss. Für die Folge wurden auch Auslaufenlassen, Abbruch, Doppelerfüllung und erneuter Abgabeversuch geprüft. Bereits unter A0 veröffentlichte Beschaffungen behielten beim Laden mit V2 in F wie E Ziele, vollen Lohn und XP und erzeugten keinen nachträglichen Anlass.

**Fünfmal nur einkaufen.** In einer separaten Paarung liest der Rogue in Alderwatch mit Seed 9 jeden Morgen das Brett, behält den Spielstand und nimmt jeweils nur die Beschaffung. Keine Abkürzung durch gesetzte Uhr oder künstlich erneuerte Waren.

| Serie ab 30 G | Abgabetage | Eingaben ab erster Annahme einschließlich weiterer Rasten und Lesungen | Ende |
|---|---|---:|---|
| A0 | 1, 7, 10, 14, 18 | 59 | 240 G, 1.125 XP verdient, L5 |
| V2 | 1, 4, 7, 10, 14 | 51 | 105 G, 285 XP verdient, L2 |

Beide erreichen 5/5, beide bleiben unter der nötigen Machtstufe E. V2 verringert den Ertrag. Der **Gildennachweis** wird in dieser Paarung sogar früher erreicht. Welche Wirkung das auf eine bereits starke Figur hätte, bleibt offen. Ein Pflichtlimit, eine Abbruchgebühr oder ein weiterer Rangtest lassen sich daraus nicht ableiten.

Eine zweite Schwäche zeigt sich erst in der Serie. Die fünf unterschiedlichen Verträge stammen vom selben Auftraggeber und heißen gleich. Nur beim ersten entsteht in V2 ein eigener Abschlussfakt. `guild.js::recordFact` übergibt die ID, doch `knowledge.js::setFactEvents` verwirft den wiederholten Titel für denselben Träger und dasselbe Prädikat schon vor der ID-Vergabe. Bei der zweiten bis fünften Lieferung fehlt daher die geprüfte Quelle. Der Prototyp verweigert die Verknüpfung. Bei den Kontrollen ohne Zeugenkenntnis, mit geheimem Fakt und nach Ablauf der Meldefrist entsteht ebenfalls kein Kandidat. Eine spätere Fassung braucht einen **vertragsgenauen, nachweislich entgegengenommenen Bericht**. Den ersten Zeugenbeleg für jede weitere Lieferung zu verwenden wäre falsch.

## Prüfgrenze und nächster Schnitt

1. **Tarif getrennt testen.** Für eine regulär bezahlte lokale Arbeit spricht der sichtbare Wert von eigenem Proviant. 57 XP können den ersten Fortschritt in F unverhältnismäßig bremsen. Der Einbruch beim echten E-Stand ist groß. Den Faktor und die Wahl, ob ein kleiner Vollauftrag weiterhin regulär für die Gilde zählt, vor einer Übernahme ausdrücklich beurteilen. [N14](../AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) bleibt in diesen Versuchen unangetastet.
2. **Alternative Vollziele vor einer Kettenausweitung lesbar machen.** Der vorhandene `goalText` trennt beide Ziele nur durch ein Satzzeichen. Das kann wie zwei Pflichten aussehen. Im Versuch gibt `cue(q)` deshalb eine zusätzliche, aus den Bedingungen abgeleitete Kurzzeile aus. Der Client ist unverändert. Im normalen Brett, Auftragsbuch und Erzählerkontext wären dieselbe ODER-Beziehung, Bruttovergütung, Beförderungswirkung und der bereits genügende Weg zu prüfen. Das Kurzformat müsste bei Gruppen zwischen Pool und eigenem Anteil unterscheiden.
3. **Folge nur nach belegter Abgabe.** Die Aktion des Spähers ist eine echte Alternative. Sie führt hier trotzdem schneller zum gleichen Lohn. Vor einem Ausbau die Folgewirkung des freien Wegs bei einer zweiten Reise und die Nachvollziehbarkeit der Auftragsquelle prüfen. Der [Questreview Q07/Q08](../AVERETH_QUESTFORSCHUNG/14_REVIEW_298.md) spricht gegen wiederhergestellte Hindernisse nur für neue Arbeit. Keine garantierte Reservierung, keine künstliche Wartepflicht. In D/C erst standortbezogene Feldaufgaben und geeignete Rangprofile belegen. Die F/E-Werte und der am Ende flache Lohntarif liefern dort keine Kalibrierung.

## Nachvollziehen

[Versuch und Ergebnisse](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/97b5063dde0ea9d1bea57aae829f0257c5e761b0/avereth-engine/tools/gd/bench/guild) im Verzeichnis `avereth-engine` des Fortsetzungsbranches. Teststand Node 24.22.1. `MAIN` ist die Wurzel des lokalen main-Arbeitsbaums für U37. Der historische Chat bleibt lokal.

```bash
unset OPENROUTER_API_KEY AVERETH_LLM_KEY AVERETH_LIVE_API_KEY
node tools/gd/bench/guild/pool.mjs
node tools/gd/bench/guild/run.mjs "$MAIN"
node tools/gd/bench/guild/repeat.mjs
```

- `pool.json` enthält die 600 Brettplanungen mit Veröffentlichung. `repeat.json` enthält zehn Abschlüsse aus zwei fortlaufenden Spielständen. Der erste Ausgangsfall überschneidet sich mit der Paarung.
- `results.json` enthält 174 Zweige. Davon 96 Hauptvergleiche, 36 Folgeprüfungen einschließlich der Zweitwege und fehlender Angebote, zwölf Kontrollen, vier historische Prüfungen, 24 Fangwege und zwei Altvertragsproben. Zusammen 128 volle und 24 teilweise Abschlüsse, 14 fehlende Angebote, sechs Abbrüche und zwei verstrichene Aushänge. Keine 174 unabhängigen Kampagnen. `wait` und `beforeInputs` gehören zur Vorbereitung. Bei `stock` beschreibt `net` nur die Zeit ab Annahme. Den früheren Einkauf für den Gesamtvergleich abziehen.
- `caravan.mjs` ergänzt die Familien im Speicher. `loader.mjs` ändert ausschließlich beim Modulimport zwei exakt geprüfte Stellen der Aushangerstellung für Versuchstarif, Quellenverweis und alternative Zielmengen. Der Hook wird unmittelbar abgemeldet. Ein unpassender Quellstand bricht ab. Die Prüfung verwendet die .326-Funktionen für Ort, Identität, Eignung, Leistung, Verwahrung, Kauf, Übergabe, Zahlung und Beförderung.
- `paths.mjs` benutzt `Chat4` mit organischen Ortskenntnissen, `playHud`, regulärem Warenkorb und den angebotenen Feldbefehlen. Kontrolliert werden unter anderem vorherige Sperren, identische veröffentlichte Bedingungen bei Abgabe, exakte Entnahme, einmalige XP- und Geldbuchung, verweigerte Wiederholung und `whole` samt JSON-Neuladung und Geldbilanz. Eine gleichentags eingeschobene Kontrolllesung vergleicht die Brett-IDs an einer abgezweigten Fortsetzung. Sie zählt nicht zum Spielweg.
- Die Antworttexte und Extraktion sind lokale Testantworten. Eine offene PULSE-Gelegenheit bleibt erhalten, ein Halt benötigt einen neuen Befehl. Die Testantwort macht aus einer möglichen Gefahr keinen zusätzlichen Kampf. Gemessen sind Wege, sichtbare Entscheidungen und Zustandsfolgen. Reales Reiserisiko, Komfort des HUD, Reaktionszeiten eines Modells, Gruppenverteilung, menschlicher Spielspaß und die vollständige Zeit bis E bleiben offen.
