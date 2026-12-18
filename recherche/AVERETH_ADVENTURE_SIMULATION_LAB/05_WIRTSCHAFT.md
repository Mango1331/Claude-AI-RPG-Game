# 05 · Etappe 4: Wirtschaft auf dem gemeinsamen Zustand

Stand 18.12.2026 · Commit `d9422b83`, Zahlen nachgerechnet mit `8efc87aa` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim/econ) · Grundlage: [Wirtschafts-Fachplan](../AVERETH_WIRTSCHAFTSSIMULATION/05_FACHPLAN.md) W1, §3.4, §3.5 und die [Stellungnahme zu WIRT-GPT-01 bis 08](../AVERETH_WIRTSCHAFTSSIMULATION/06_STELLUNGNAHME_GPT_REVIEW.md) · **Werkzeug, keine Produktfreigabe**

## Funktionsumfang

`career(abenteurer, model, {strategy, home, deathPolicy, maxJobs, stopLevel, market})` spielt eine Strategie des Wirtschaftslabors auf dem echten Zustand des Abenteurers. Gold, Gegenstände, XP und Minuten bucht das Journal; sie stammen aus Engine-Funktionen. Der bisherige Wirtschaftssimulator bleibt als gekennzeichneter **Schnellmodus** (`econ.fast`).

| Schritt | Engine-Funktion (Produktweg) | Laboranteil |
|---|---|---|
| Kauf und Verkauf | HUD-Handelsweg: `counterOffers` → `tradeDraft` → `boundTradeCommand` → Handler `offer.accept` (`bookPurchase`, bei Ankauf `acceptBid` mit `bookSale`) auf einer Kopie; seine Ereignisse gehen ins Journal | Laborplatz am Atlas-Markt der Stadt. Dort steht je ein Händler für die Produktgewerbe smith, armor, arcane, herbs und loot sowie eine Wirtin (`lab-market`). Die Händler entstehen über `person.new` mit typisiertem Gewerbe wie beim Extraktor. Der Weg in der Stadt kostet 15 Minuten (`town-walk`). |
| Anlegen | `previewOutfit` (HUD-Ausrüstungsplan) | Die Auswahl folgt dem LE-Proxy des Wirtschaftslabors (`le-proxy`, WIRT-GPT-06). Stücke über dem eigenen Rang kauft er nicht, weil das Produkt sie nicht anlegen lässt (`rankRefusal`). Stücke im Gepäck legt er an, sobald der Rang es erlaubt. |
| Herberge | dasselbe Handelsangebot, Preis aus `priceOf('service:lodging')` und `priceOf('service:meal')` | Das Angebot stellt das Labor so, wie es die Erzählung stellen würde (`lab-lodging`). |
| Auftrag | `contractReward` für Lohn und Quest-XP; `coinMove` und `transaction.completed` wie bei der Abgabe; Quest-XP über `splitPool` und `awardXp`; Anteile der Gefährten über `settleQuest` | Das Auftragsbrett kommt aus der Familientabelle `work_board` und richtet sich nach der Gebietsgefahr (WIRT-GPT-04). Arbeitsorte sind das Umland der Stadt und Nachbarumländer nach Reisezeit (R0 bis R2). Die Gegner am Ort stammen aus der Reisetabelle `DANGER.wild` (`site-foes`). |
| Reise und Kampf | `journey()` mit PULSE (Etappe 3), `fight()` auf dem Spielzugpfad (Etappe 2) | – |
| Erholung | `recoveryEvents` stündlich bis fast voll, höchstens 8 Stunden | – |
| Tod | Journal-Snapshot vor dem Auftrag | `reload` (ENT-470) setzt auf den Stand vor dem Auftrag zurück. Verlorene Eingaben und Minuten werden gezählt, aber nicht gebucht. `end` beendet die Laufbahn (WIRT-GPT-02). Ein lebender Rückzug behält XP und Beute, bringt aber keinen Lohn. |
| Aufstieg | `assignStat` über `spendPoints` | Gewichte des Builds. Etappe 5 baut das aus. |

**Strategien:** Die Parametersätze des Wirtschaftslabors gelten unverändert:
- Ausrüstung `instant`, `target` oder `none`;
- Trankvorrat, Reserve, Mindestgewinn, Verkaufsanteil, Komfort, Arbeitswunsch;
- Gefährtenzahl und Kampfprofil.

`auftraggeber` und `auktionsjaeger` fallen auf dem Zustand auf `instant` zurück und sind markiert, denn das Produkt kennt weder Auftragsanfertigung noch Auktion.

**Eingaben** zählt das Labor so:
- Entscheidungen im Kampf;
- Handel;
- Reiseabschnitte und Halte;
- Rast und Arbeit am Ort;
- Rücksprung;
- je Auftrag der Eingabenaufwand aus den Aufnahmen (`activities.guild_quest.overhead_inputs`, 3 bis 14).

**Marktvariante `master`** (Laborannahme): Die drei Fachhändler sind Meister. Dann bietet der Stadttresen des Produkts sein eines besseres Stück des nächsten Rangs an.

## Prüfungen gegen W1 und WIRT-GPT-01 bis 08

| Forderung | Ergebnis |
|---|---|
| W1: Werkzeugtest aus G1–G7 | `career.test.mjs`, 6/6 grün. Abgedeckt sind Handelsweg, „gekauft bleibt gekauft“, Gold ≥ 0, Summenprobe, Rücksprung ohne Buchung, Gruppenteilung und gleiche Seeds. |
| W1: gleiche Seeds, gleiche Ergebnisse | Erfüllt, Zeilen bytegleich. |
| §3.5.1 ein Buchungsweg | Erfüllt. Gold ändert sich nur über `coin.changed` aus Engine-Handlern. Die Börse am Ende ist Startgold plus Summe der Buchungen. |
| §3.5.2 Gold nie unter 0, keine Schulden | Erfüllt. Ein Kauf ohne Deckung wird vom Produkt abgelehnt („übersteigt dein Guthaben“) und bucht nichts. Kleinstes Gold in allen Reihen: 20. |
| §3.5.4 gekauft bleibt gekauft | Erfüllt. Die gekaufte Zeile verschwindet vom Tresen, die anderen behalten ihre Kennung. |
| §3.5.5 und WIRT-GPT-02 Rücksprung | Erfüllt. Der Rücksprung nimmt alle Buchungen des tödlichen Auftrags zurück und zählt sie als verloren. `end` beendet den Lauf. |
| WIRT-GPT-01 begegnungsweise | Jeder Kampf ist ein gespielter `fight()`, die Abdeckung liegt bei 100 %. Der Schnellmodus liest weiter `avereth-econ-combat-v1` und damit den Export aus Etappe 2. |
| WIRT-GPT-03 Auftragsanfertigung | Nur im Schnellmodus. Das Produkt hat keinen Kaufweg dafür, und der Auftrag erlaubt keine neue Handelsmechanik. |
| WIRT-GPT-04 Familien und Gebietsgefahr | Übernommen. Der Abenteurer wählt unter den Angeboten des Bretts. |
| WIRT-GPT-05 stabile Markt-Identität | Erfüllt, die Kennungen kommen vom Produkttresen (Händler, Ort, Tag, Qualität). |
| WIRT-GPT-06 LE ist ein Proxy | Der LE-Wert dient nur zur Reihung von Käufen und ist markiert. Die Wirkung misst der Kampf. |
| WIRT-GPT-07 Gruppenanteile | Erfüllt, die Anteile kommen aus `settleQuest`. Der Test prüft `splitPool` gegen die Börsen der Gefährten. |
| WIRT-GPT-08 Tempoaussagen | Eingaben sind eine Laborzählung. Ausgewiesen werden dazu Spielminuten. |

## Funktionsnachweis

**Nachgerechnet mit Commit `8efc87aa`.** Bis dahin griff bei Gegnereröffnung nur der erste Gegner einer Gruppe an (Fehler im Spielzugpfad des Labors, siehe [03](03_KAMPF.md#kreuzprobe)). Die Tabellen zeigen die korrigierten Reihen. Die erste Fassung meldete 1 Tod in 168 Laufbahnen, jetzt sind es 127.

**Reihe `e4_career`:** 7 Strategien × 3 Klassen × 8 Seeds, ab Level 1 in Glassmere, bis 20 Aufträge oder Level 29, Rücksprung. 168 Laufbahnen in 22 s, keine Fehler. Je Laufbahn im Median 15 Aufträge, 21 Kämpfe und 8410 Spielminuten.

| Strategie | Level (Median) | L15 bei Eingabe | Gold am Ende | Eingaben | Ausrüstung gekauft (Gold) | Anteil Ausrüstung an Ausgaben | erster Kauf bei Level | an Gefährten | Tode (Rücksprünge) | Aufträge erledigt |
|---|---|---|---|---|---|---|---|---|---|---|
| `beobachtet` | 29 | 135 | 4470 | 274 | 0 | 0 % | – | 0 | 35 | 82 % |
| `sofortkaeufer` | 29 | 140 | 4072 | 262 | 880 | 93 % | 7 | 0 | 24 | 91 % |
| `zielsparer` | 30 | 134 | 4281 | 254 | 740 | 92 % | 7 | 0 | 16 | 94 % |
| `vorsichtig` | 29 | 158 | 3923 | 277 | 880 | 88 % | 6 | 0 | 8 | 97 % |
| `draufgaenger` | 30 | 137 | 4031 | 263 | 740 | 91 % | 6 | 0 | 42 | 87 % |
| `gruppe1` | 28 | 204 | 3450 | 357 | 880 | 93 % | 5 | 3315 | 2 | 100 % |
| `gruppe2` | 20 | 259 | 1644 | 362 | 880 | 93 % | 5 | 3740 | 0 | 100 % |

Je 100 Eingaben verdienen die Laufbahnen 1040 bis 2560 Gold, im Median 1860. Davon stammen 82 bis 98 % aus Aufträgen, der Rest aus dem Beuteverkauf. Münzen aus Kämpfen fallen kaum ins Gewicht.

Die Klassen unterscheiden sich jetzt beim Risiko. Allein, je Klasse 5 Strategien × 8 Seeds = 40 Laufbahnen:

| Klasse | Level (Median) | Gold am Ende | Eingaben | Tode | Aufträge erledigt |
|---|---|---|---|---|---|
| Krieger | 29,5 | 4288 | 304 | 54 | 87 % |
| Magier | 30 | 3986 | 231 | 15 | 97 % |
| Schurke | 29 | 4320 | 280 | 56 | 88 % |

**Reihe `e4_death`:** Todespolitik auf denselben Seeds, 12 Seeds je Zelle, 12 Aufträge. `riskant` ist `draufgaenger` mit Arbeit weit über dem eigenen Level, breiterem Brett und ohne Tränke.

| Fall | Klasse | Politik | Tode | Läufe durch Tod beendet | verlorene Eingaben | Level (Median) |
|---|---|---|---|---|---|---|
| `draufgaenger` | Krieger | `reload` | 28 | – | 475 | 24 |
| | | `end` | 12 | 12 von 12 | – | 13,5 |
| `draufgaenger` | Magier | `reload` | 9 | – | 121 | 30 |
| | | `end` | 8 | 8 von 12 | – | 18,5 |
| `riskant` | Krieger | `reload` | 39 | – | 587 | 26 |
| | | `end` | 12 | 12 von 12 | – | 2 |
| `riskant` | Magier | `reload` | 10 | – | 133 | 30 |
| | | `end` | 6 | 6 von 12 | – | 27 |

**Reihe `e4_master`:** Meister gegen gewöhnliche Fachhändler auf denselben Seeds. E-Stücke wurden 24-mal gekauft, frühestens mit dem Rang E (Median Level 15,5). Am Goldstand ändert das wenig (Median 3922 gegen 4031 Gold).

**Schnellmodus `e4_fast`:** dieselben Strategien und Klassen mit Markt V0 (Produkt) und V6 (alle empfohlenen Handelswege). 336 Läufe in 3 s, markiert `fast`. Der Schnellmodus erreicht Level 30 bis 34 nach etwa 200 bis 250 Eingaben, also dasselbe Tempo wie der Zustand. Er gibt aber deutlich mehr aus: Handbücher, Heilung und den breiteren Markt. Das Endgold von `sofortkaeufer` liegt dort bei 2372, auf dem Zustand bei 4072.

## Befunde für die Balancingrunde

1. **Goldüberhang ab Rang E auf dem Produktweg.**
   - Der Tresen bietet jedem Rang nur die neun F-Zeilen (Schwert, Kettenhemd, Stab, je drei Qualitäten).
   - Zusammen kosten sie höchstens 880 Gold. Danach findet das Gold keinen Abfluss mehr: Am Ende stehen allein 3900 bis 4500 Gold.
   - E-Ware gibt es nur bei einem Meister in der Stadt (eine Zeile je Händler) oder durch einen Rangtag des Ortes.
   - Das bestätigt die Sortimentslücke aus dem Wirtschaftsbericht (U6, U8) jetzt auf dem echten Handelsweg.
2. **Keine leichte Rüstung am Tresen.**
   - Der Rüstungshändler führt nur Kettenhemden (schwer).
   - Magier und Schurke können auf dem Produktweg keine Rüstung kaufen, ihre Käufe betreffen nur die Waffe.
3. **Der Tresen verkauft E-Ware an einen F-Rang**, das Produkt lässt sie aber nicht anlegen.
   - Ohne die Rangprüfung der Strategie hätte der Abenteurer Gold für Stücke ausgegeben, die er bis Level 15 nur tragen kann.
   - Das ist für die Anzeige im HUD relevant.
4. **Tempo:** Level 29 bis 30 nach 15 bis 20 Aufträgen. Der Schnellmodus kommt unabhängig zum selben Ergebnis. Die Quest-XP der Produktkurve treibt das Tempo.
5. **Gruppen:**
   - Ein Begleiter kostet rund ein Siebtel des Endgolds und ein Level, zwei Begleiter mehr als die Hälfte des Golds und neun Level, weil auch die Quest-XP geteilt werden.
   - Dafür sterben Gruppen kaum: 2 Tode in 48 Laufbahnen, allein 125 in 120.
   - Verkaufserlöse teilt das Produkt nur mit Vereinbarung, die das Labor nicht schließt.
6. **Risiko:**
   - Mit allen Gegnern im Angriff sterben Abenteurer allein regelmäßig, im Mittel einmal je Laufbahn. Am häufigsten `draufgaenger` (42) und `beobachtet` (35), am seltensten `vorsichtig` (8). Die Profile wirken also wie vorgesehen.
   - Krieger und Schurke sterben fast viermal so oft wie der Magier (54 und 56 gegen 15). Mit `end` endet jede `draufgaenger`-Laufbahn eines Kriegers durch Tod (Median Level 13,5), beim Magier 8 von 12.
   - Die Ursache, Fernschaden vor dem Nahkampf, ist eine Beobachtung und gehört in die Kampfreihe der Etappe 7.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e4_career.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e4_death.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e4_master.json --workers auto
```

```bash
node tools/sim/cli.mjs run tools/sim/configs/e4_fast.json --workers auto
```

```bash
node --test tools/sim/econ/career.test.mjs
```

Fallschlüssel siehe `tools/sim/README.md`, Abschnitt „Wirtschaft“.

**Werkzeugtest `career.test.mjs`: 6/6 grün (1,4 s).**
- Handel über den HUD-Weg: Eine Ablehnung bucht nichts.
- Gekauft bleibt gekauft.
- Laufbahn: Gold ≥ 0, Summenprobe, Lohn je Auftrag einmal und gleich `contractReward`.
- Tod: Rücksprung und Ende.
- Gruppenteilung.
- Runner: bytegleich; Schnellmodus markiert.

**Gesamttest aller Laborwerkzeuge: 31/31.**

## Grenzen

- **Händler und Herberge** sind Laborbesetzung. Im Produkt bringt die Erzählung Händler und Herbergsangebote. Preise, Sortiment, Ankauf und Buchung sind die des Produkts.
- **Brett und Orte:**
  - Das Auftragsbrett ist die Familientabelle des Wirtschaftslabors, nicht das Brett der Engine (`engineBoard`). Dieses braucht gebuchte Bevölkerungen, die zu Kampagnenbeginn leer sind; Etappe 6 prüft den Anschluss.
  - Die Gegner am Ort kommen aus einer Tabelle.
- **Kein Fahrpreis:** Fahrpreise bucht der Zustand nicht. Zu Fuß gibt es im Produkt keinen; eine Fahrt wäre wie die Herberge ein erzähltes Angebot. Der Fahrpreis bleibt Planwert des Reiselabors.
- **Nicht abgebildet:** Handbücher, Lehrmeister und Fähigkeitsquellen folgen mit Etappe 5.
- **Nur im Schnellmodus:** Auftragsanfertigung, Auktionen, Reisehändler und Regionalbörsen, weil das Produkt sie nicht hat.
- **Bewertung der Käufe:** Der LE-Proxy reiht die Käufe. Ihren Wert misst erst ein Kampfvergleich (Tactical E3 `gear_value`).

## Nächster Schritt

Etappe 5 (Klassen, Fähigkeiten, Progression) baut auf dem vorhandenen Kampfgateway auf:
- XP, Level und Rang;
- Attributverteilung beim Aufstieg;
- Klassenevolution bei Level 15;
- Fähigkeiten, Passive und PP;
- Ausrüstungseffekte;
- Build-Vergleich bei gleichem Budget.
