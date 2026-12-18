# 02 · Reale Progression aus Aufnahmen

**Werkzeuge:** [`werkzeuge/runs.py`](werkzeuge/runs.py) (Extraktion) und [`werkzeuge/report.py`](werkzeuge/report.py) (Kohorten, Segmente, Kalibrierziele). Python-Standardbibliothek, keine Modellaufrufe.
**Ergebnisse:** [`daten/CALIBRATION.md`](daten/CALIBRATION.md) und [`daten/calibration.json`](daten/calibration.json).

[← Übersicht](README.md) · [01 Bestand](01_BESTAND_UND_BEFUNDE.md) · [03 Simulation](03_SIMULATION_UND_EXPERIMENTE.md)

Alle Werte sind Beobachtungen und **kein Sollwert**. Angegeben ist der Median mit dem Interquartilsbereich (p25–p75).

## 1. Datenbasis und Methode

| Schritt | Regel |
|---|---|
| Quelle | `testrun_10b/` auf main: persönliche Usertests, OpenRouter-Nutzertests (KI spielt Nutzerprofil), OpenRouter-Naturtests, archivierte Läufe |
| Ereignisse | Nur gebuchte Ereignisse zählen: `coin.changed` mit Kategorie, `xp.changed`, `level.up`, `transaction.completed`, `quest.*`, `encounter.ended`, `item.equipped`. Erzählte Beträge ohne Buchung zählen nicht. |
| Präfixe | Fortgesetzte Kampagnen teilen ihren Anfang mit dem Vorläufer. Ein Lauf, dessen Ereignisse Präfix eines längeren sind, zählt nur einmal: Er wird als `prefix_of` markiert und fließt nicht in die Flüsse ein. Aus 270 Aufnahmen werden so **246 Kampagnen**. |
| Kurze Läufe | Für Progression und Flüsse zählen nur **lange Läufe ab 20 Eingaben (137)**. Abgebrochene Läufe sind als solche benannt und gehen nicht als vollständige Progression ein. |
| Kohorten | C0 < .281 · C1 .281–.290 · C2 .291–.306 · C3 ≥ .307 (G1: Questlevel aus der Gebietsgefahr) |
| Segmente | `user_human` (persönliche Tests ab .281), `ai_user_sim_C1`, `ai_natural_C1`, `ai_natural_C2`, `ai_knowing_C3` (.307k, regelkundige KI-Spieler) |

**Reproduktion** aus dem Wurzelverzeichnis von main (rund 7 s, Ergebnis identisch mit `daten/`):

```bash
python3 -I recherche/AVERETH_WIRTSCHAFTSSIMULATION/werkzeuge/runs.py testrun_10b /tmp/econ
```

```bash
python3 -I recherche/AVERETH_WIRTSCHAFTSSIMULATION/werkzeuge/report.py /tmp/econ/runs.json /tmp/econ
```

## 2. Tempo: Level und Rang

**Eingaben bis Level:**

| Segment | n | L3 | L5 | L7 | L9 | L11 |
|---|---|---|---|---|---|---|
| Mensch .283–.290 (alte Questregeln) | 7 | 18,5 | 25,5 | 31 | 52 | 66 |
| .307k (G1) | 4 | 18 | 35 | 44,5 | – | – |
| KI-Nutzerprofil C1 | 26 | – | 41 | – | – | – |
| KI natürlich C1 | 80 | – | 41,5 | – | – | – |

**Tempo je Eingabe:**

| Segment | XP je Eingabe | Spielminuten je Eingabe | Realminuten je Eingabe |
|---|---|---|---|
| Mensch | 72 (59–85) | 21,5 | 3,3 (2,1–5,1) |
| .307k | 40 (25–54) | 31 | – |
| KI-Nutzerprofil C1 | 15 | 21 | – |
| KI natürlich C1 / C2 | 6 / 16 | 25 / 19 | – |

**Befunde:**
- Menschen sind **4–10× schneller** als natürliche KI-Tester. KI-Läufe sind deshalb für Tempo und Kaufkraft nur mit Vorsicht brauchbar. Für Mechanik und Buchung taugen sie.
- **Nach G1 langsamer beobachtet** (L5 nach 35 statt 25,5 Eingaben). Das ist **keine Kausalprobe**: 4 KI-Läufe .307k stehen 7 älteren menschlichen Läufen gegenüber. Spieler, Version und Spielweise unterscheiden sich gleichzeitig. Das neue Questlevel aus der Gebietsgefahr ist eine plausible Mitursache, aber nicht isoliert belegt (korrigiert nach WIRT-GPT-08).
- **Kein maschinell extrahierter Lauf erreicht E.** Der längste extrahierte menschliche Lauf endet bei L11 nach 91 Eingaben. Für E gibt es nur die separat dokumentierte Referenz User31 (§2.1). Rang E und alles danach sind sonst nur simuliert ([03](03_SIMULATION_UND_EXPERIMENTE.md)).
- Eine lineare Hochrechnung taugt nicht, weil XP je Eingabe mit dem Level steigt. Die kalibrierte Simulation liegt bis Eingabe 66 mit 53 XP je Eingabe zwischen Mensch (72) und .307k (40). Sie erreicht E nach ~110 Eingaben, also nach rund 6 Realstunden bei 3,3 min je Eingabe ([03 E1](03_SIMULATION_UND_EXPERIMENTE.md#e1-kalibrierung)).

### 2.1 Separate historische Referenz: User31 (.289)

Ergänzt nach WIRT-GPT-08. User31 ist ein persönlicher Architekturtest auf .289 (`9bef629d`) mit einem Magier. Die Originalexporte sind auf ausdrücklichen Wunsch **nicht auf Git** und deshalb nicht im maschinell extrahierten Bestand.

Die Zahlen stammen nur aus den dokumentierten Reviews:
- [Review 01](../../testrun_10b/user-20261214-061727-289/REVIEW.md);
- [Review 02](../../testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md).

Sie werden weder nachträglich ergänzt noch erraten.

| Stand | Eingaben | Level | Gold | Spieltag | Quests | Siege / besiegte Gegner | XP gesamt |
|---|---|---|---|---|---|---|---|
| Review 01 | 79 | 11 / F | 565 | Tag 2, 16:00 | 6 | 9 / 11 | 6.295 |
| Review 02 | 123 | 16 / E | 867 | Tag 5, 08:30 | 7 | 16 / 21 | 12.305 |

**Dokumentierte Ereignisse:**
- **Klassenentwicklung:** L15 und L16 in einem Zug durch einen außergewöhnlichen Sieg über einen Ghast L19 bei PC L14. Danach echte Klassenentwicklung: *Leybound Savant* (Rare).
- **Verkäufe und Lohn:** zwei Verkäufe über 92 und 60 Gold, eine Abgabe über 150 Gold und 1.125 XP.
- **Keine Ausrüstungskäufe dokumentiert.**
- **Ende:** Tod am E-Boss (L21) in Dungeonebene 2.
- **Keine Rückkehr ans Brett:** Kein Proven-Aufstieg und kein E-Gildenbrett erprobt.
- **XP-Faktor:** 1,0.

**Einordnung:**
- **Nur Plausibilisierung:** Die Referenz liegt im Tempo zwischen dem älteren menschlichen Segment und der Simulation. Die korrigierte Simulation erreicht L11 nach ~93, L15 nach ~125 und L16 nach ~131 Eingaben.
- **Kein Kaufverhalten belegt:** Das Gold am E-Eintritt liegt in der simulierten Bandbreite eines Nicht-Käufers. Es belegt aber kein Kaufverhalten.
- **Ausdrücklich nicht:**
  - keine .311-Kalibrierung, weil .289 noch alte Questregeln vor G1 hat;
  - kein zusätzlicher Lauf in den Segmenten oben;
  - keine Hochrechnung auf andere Klassen.

## 3. Gold: Einnahmen und Ausgaben je 100 Eingaben

Gepoolt: Summe der Buchungen geteilt durch die Summe der Eingaben des Segments.

| Fluss | Mensch (341 Eingaben) | .307k (173 Eingaben) |
|---|---|---|
| Gildenlohn | **+466** | **+477** |
| Verkauf | +32 | +12 |
| Münzbeute | +8 | – |
| Registrierung | −41 | −46 |
| Lernquellen (Handbücher) | −35 | −46 |
| Beuteteilung an Gruppe | – | −39 |
| Unterkunft | −16 | −12 |
| Heilung | −9 | – |
| Tränke | – | −11 |
| Sonstiges (Zahlungen, Bad, Waren) | −24 | −14 |
| **Netto** | **≈ +381** | **≈ +321** |

**Befunde:**
- **Quests tragen 92–98 % der Einnahmen.** Verkauf und Münzen sind Nebensache. Beute wird kaum verkauft: Spieler tragen sie oder verlieren sie aus dem Blick.
- Die größten Senken sind Registrierung und Handbücher, also Einmalausgaben. Laufende Kosten (Unterkunft, Heilung) liegen unter 10 % der Einnahmen.
- **Ausrüstung: 0 Gold** in beiden Segmenten.
- Endgold: Mensch 212 (155–248), .307k 205 (130–263). Der reichste Lauf hat 558 Gold bei L11.

## 4. Quests und Versionsunterschiede

| Kohorte | n Quests | Lohn | XP | Questlevel − PC-Level | Level-Ups während Quest | Eingaben Annahme→Abschluss |
|---|---|---|---|---|---|---|
| C1 (.281–.290) | 171 | 40 (35–60) | 225 (115–225) | 0 | 1 | 7 (5–14) |
| C2 (.291–.306) | 21 | 30 (30–90) | 115 (115–450) | 0 | 1 (1–2) | 7 (5–11) |
| C3 (G1, ≥ .307) | 9 | **115 (45–135)** | **565 (225–600)** | 0 (0–3) | 2 (1–2) | 8 (5–13) |

- **G1 verdreifacht Lohn und XP je Quest** gegenüber C1. Je 100 Eingaben gleicht sich das teilweise aus: .307k erledigt 5,2 Quests je 100 Eingaben, Menschen 5,6.
- Vor G1 gab es einzelne Überzahlungen, z. B. .305 *tavi-e*: L6 und 505 Gold nach 29 Eingaben aus einer Quest. Solche Läufe sind keine Referenz.
- Die menschlichen Läufe stammen alle **vor G1**. Für das aktuelle Tempo gibt es nur 4 KI-Läufe. Ein persönlicher Langtest auf ≥ .311 würde die wichtigste Datenlücke schließen ([05 W0](05_FACHPLAN.md#5-etappen)).

## 5. Ausrüstung und Kaufverhalten

| Kohorte | Läufe mit Ausrüstungskauf | Läufe mit Wechsel | Endgold ≥ 140 (F fein) | ≥ 260 (F überragend) | ≥ 480 (F außergewöhnlich) |
|---|---|---|---|---|---|
| C0 | 0/9 | 0 | 44 % | 33 % | 0 % |
| C1 | 7/113 (davon 1 Fehlkategorie: eine Brühe) | 7 | 21 % | 4 % | 1 % |
| C2 | 0/11 | 0 | 27 % | 18 % | 9 % |
| C3 | 0/4 | 0 | 75 % | 50 % | 0 % |

**Was wurde gekauft?** Alle Käufe fallen in C1 (KI-Läufe .285–.287):
- **Fast nur leichte Rüstung**, jeweils gewöhnlich F für 48 Gold: Lederrüstung, Wams, Robe, Gambeson.
- Dazu zwei Speere (roh 48, gewöhnlich 80).
- Und eine Anzahlung von 56 Gold auf einen *maßgefertigten leichten Gambeson*. Das ist der einzige beobachtete Ansatz einer Auftragsarbeit.

**Die einzige Ausrüstungsverbesserung** in einem persönlichen Test war ein überragender F-Stab (MATK 18). Der Magier legte ihn bei Eingabe 28 an (.287), ohne ihn gekauft zu haben.

**Deutung:**
- Spieler suchen genau die Ware, die das Spezialistenlager nicht führt: leichte Rüstung ([01 B3](01_BESTAND_UND_BEFUNDE.md#7-befunde)).
- Teurere Stücke (fein bis außergewöhnlich) wurden nie gekauft, obwohl ein Viertel bis drei Viertel der Läufe sie bezahlen konnte. Mögliche Ursachen: Das Angebot wird nicht gesehen (Spezialist nicht besucht), der Nutzen ist unklar, oder die Sparabsicht fehlt. Die Aufnahmen trennen das nicht. Ein gezielter persönlicher Test könnte es.
- Effektware (.309) kommt in keinem natürlichen Lauf vor.

## 6. Klassen, Spielweise, Risiko

| Kohorte | Klasse | n | XP je Eingabe | Einnahmen je 100 | Kämpfe je 100 | Tode je Lauf |
|---|---|---|---|---|---|---|
| C1 | Magier | 33 | 12 | 150 | 5,5 | 0,18 |
| C1 | Schurke | 46 | 6 | 79 | 3,2 | 0,04 |
| C1 | Krieger | 34 | 10 | 104 | 5,2 | 0,09 |
| C3 | Magier / Krieger / Schurke | 1 / 1 / 2 | 56 / 53 / 22 | 678 / 600 / 291 | 8,7 / 7,5 / 6,8 | 0 / 0 / 0,5 |

**Tode je 100 Eingaben:**

| Segment | Tode je 100 Eingaben |
|---|---|
| Mensch | 0,29 |
| .307k | 0,58 |
| KI-Nutzerprofil | 0,44 |
| KI natürlich | 0,09 |

- **Magier sterben am häufigsten.** Das passt zur Sortimentslücke: Für Magier gibt es keine Rüstung im Lager.
- Klassenunterschiede in Einnahmen spiegeln vor allem Spielweise und Kampfhäufigkeit. Eine Klasse verdient nicht systematisch mehr.
- Gruppenspiel (Beuteteilung) kostet in .307k 39 Gold je 100 Eingaben, rund 8 % der Einnahmen.

## 7. Kalibrierziele für die Simulation

| Ziel | Wert | Quelle |
|---|---|---|
| Eingaben bis L5 / L9 / L11 | 25,5–35 / ~52 / ~66 | Mensch alt / .307k |
| XP je Eingabe | 40–72 | .307k / Mensch |
| Gildenlohn je 100 Eingaben | ~470 | Mensch und .307k übereinstimmend |
| Verkauf je 100 Eingaben | 12–32 | |
| Einmalausgaben (Registrierung, Handbuch) | ~75–90 je 100 Eingaben | |
| Ausrüstung | 0 (Ist) | Beobachtung, **kein Ziel** |
| Spielminuten je Eingabe | ~21,5 | für Kalendermechaniken |

Die Simulation trifft diese Ziele innerhalb der Bandbreite ([03 E1](03_SIMULATION_UND_EXPERIMENTE.md#e1-kalibrierung)).

## 8. Grenzen

- **Wenige menschliche Läufe:** 7 extrahierte Läufe, 341 Eingaben, alle vor G1 und alle unter L12. Dazu User31 als separat dokumentierte Referenz bis L16/E (§2.1), ohne Rohdaten.
- **Keine extrahierten Daten für E und höher**, keine für .309-Effekte, keine für Kaufentscheidungen über 80 Gold.
- **Versionsvergleiche** zwischen Segmenten sind Beobachtungen, keine Kausalproben.
- KI-Spieler verhalten sich anders als Menschen: langsamer, wenig Kampf, keine Sparziele.
- Die menschlichen Läufe sind überwiegend Magier.
