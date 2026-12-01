# Fachplan I · Beleg 10 – Gezielte Architekturproben

[Hauptbericht](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) · [Belegordner](README.md) · [Skripte und Ausgaben](proben/)

**Grundsatz (Auftrag §14):** nur Proben, die eine konkrete technische Unsicherheit klären. Keine erneute Kampagnenauswertung, keine Dungeonkalibrierung, keine Langzeitmessung, keine Browser-Smokes, keine Providerrequests. Alle Proben lesen nur; der Produktcheckout wird als Argument übergeben.

| Probe | Frage | Eingabe | Ergebnis | Folge |
|---|---|---|---|---|
| **P1** Siedlungskatalog | Wie oft wiederholen sich Merkmale organischer Siedlungen, und ist `hash32 % n` als Lesart brauchbar? | `hash32` aus `src/util.js` (.278), simulierte Kampagnen | `% 16` koppelt Spezialität, Brauch und Wahrzeichen **vollständig** (gleiche Spezialität ⇒ 100 % gleicher Brauch); mit `fmix32`-Mischung genau die Unabhängigkeitswerte (17,5 % der Paare teilen ein Feld, 1,1 % zwei) | gemischte Lesart für O-G12-A und alle neuen Katalogziehungen; Regressionstest (TECH-18) |
| **P1b** Zyklusparität | Wie verhält sich die bestehende Anzahlziehung `count [1,2]` über Dungeonzyklen? | `living.js`-Schlüssel nachgebildet | 24 von 24 Folgen alternieren strikt (Zufall ≈ 0,8 %) | Kalibrierfaktor für E2; Lesart neuer Dungeons ist Nutzerentscheidung I-N8 |
| **P2** Wegstufen | Taugt „erste Reise setzt die Stufe“? Wie oft griffe eine tolerante Korrektur? | Zensus der gebuchten Bewegungen aus Forschung I Beleg 10 | Erstreise-Stufe widerspräche dem Kanon in 4 von 12 Läufen; tolerante Spanne hätte 2 von 17 Buchungen angehoben; 94 von 157 Bewegungen sind Szenenbewegungen (Median 15 Min.) | Inhaltskanten für Inhaltsorte; organische Kanten nur aus direkter Reise; W0 unverändert |
| **P3** Lorebook-Treffer | Wie oft würden Kultur-, Art- und Legendeneinträge in natürlichen Läufen feuern? | 13 natürliche Nutzerläufe .205–.277 (`testrun_10b/user-*/originals/chat.jsonl`), 220 Erzählerzüge | aus Chattext: Duskreach 17–26 %, Goblins 19–25 %, Untote 15–22 %, Gilde 15–23 %, Legenden und Kalender 0 % | Legenden billig; Reichszusätze kurz halten, weil die Lore Bridge sie in jeder Szene im eigenen Reich auslöst (Codebefund, Beleg 03 §2) |

---

## P1 – Katalogwiederholung und Hash-Lesart

**Aufruf:** `node proben/i_p1_siedlungskatalog.mjs <avereth-engine-checkout>` · Ausgabe [`i_p1_ausgabe.json`](proben/i_p1_ausgabe.json)

**Ergebnis je Lesart** (2 000 simulierte Kampagnen, 16 Einträge je Feld, erwartete Werte bei Unabhängigkeit: 17,6 % / 1,1 % / 6,3 %):

| Lesart | 10 Siedlungen: Paare mit ≥ 1 gleichem Feld | Paare mit 2 gleichen Feldern | P(Brauch gleich, wenn Spezialität gleich) |
|---|---:|---:|---:|
| A `hash32(seed|id|feld) % 16` | 0 % | 0 % | – |
| B wie A mit festem Suffix | 0 % | 0 % | – |
| D Feldname als Präfix | 0 % | 0 % | – |
| E 17 Einträge (keine Zweierpotenz) | 18 % | 0,87 % | 3,2 % |
| **C `fmix32(hash32(…)) % 16`** | **17,5 %** | **1,12 %** | **6,2 %** |

Bei 15 Siedlungen springen A/B auf 3,7 % gleiche Paare, **alle** in zwei Feldern zugleich (100 % gekoppelt). Ursache: FNV-1a rechnet `(h ^ c) · p mod 2³²`; die unteren k Bits des Ergebnisses hängen nur von den unteren k Bits von `h` und `c` ab. Bei `n = 16` liest man genau diese Bits, und Schlüssel, die sich nur in Ziffern unterscheiden, werden fast permutiert statt gestreut.

**Gewichtung** (6 von 16 Einträgen passend doppelt): 10 Siedlungen eines Reichs → 19,7 % der Paare teilen ein Feld, 1,4 % zwei; in 44 % der Kampagnen gibt es mindestens ein solches Paar. Das ist hinnehmbar, weil Siedlungen sich zusätzlich in Name, Lage und Größe unterscheiden; natürliche Läufe erzeugten in 21 Läufen eine einzige organische Siedlung.

**Grenze:** Synthetische IDs (`organic_<c>_<j>`); reale Slugs verteilen die Startzustände anders, die Kopplung der Felder bleibt bei `% 2^k` aber strukturell bestehen.

---

## P1b – Parität der Anzahlziehung

**Aufruf:** `node proben/i_p1b_zyklusparitaet.mjs <avereth-engine-checkout>` · Ausgabe [`i_p1b_ausgabe.json`](proben/i_p1b_ausgabe.json)

Nachgebildet ist `between(`${k}|${slot}|count`, [1, 2])` mit `k = …|c<Zyklus>|l<Ebene>` (`living.js:138, 145`). Für vier Seeds, zwei Dungeons und drei Slotnamen alterniert die Anzahl über die Zyklen 1–9 in **24 von 24** Folgen strikt (zum Beispiel `121212121`); ab Zyklus 10 (zweistellige Zahl) verschiebt sich die Phase einmal. Erwartung bei Zufall für eine strikt alternierende Folge der Länge 9: ≈ 0,8 %.

**Bewertung:** Für Einstiegsdungeons ist das abgenommenes Verhalten und bleibt (Bitgleichheit). Für neue Dungeons verändert es die tatsächliche Gegnerzahl je Zyklus gegenüber einem Simulator mit unabhängigem Zufall. Die E2-Kalibrierung muss die gewählte Lesart verwenden (Beleg 07 §2.2).

---

## P2 – Wegstufen gegen natürliche Reisezeiten

**Aufruf:** `python3 -I proben/i_p2_wegstufen.py <Forschung I ausgaben/zensus/bewegungen_reisezeiten.txt>` · Ausgabe [`i_p2_ausgabe.txt`](proben/i_p2_ausgabe.txt)

| Strecke | gebuchte Minuten | kanonische Stufe | Erstreise-Stufe je Lauf |
|---|---|---|---|
| Glassmere ↔ Glimmerdeep | 90, 120, 120, 130, 150, 180 | W2 (Morgenmarsch) | W2, W1, W1 |
| Ashbridge ↔ Mossback | 60, 120, 150, 185, 240, 330 | W2 (halber Tagesmarsch) | W1, W3, W2, W2 |
| Alderwatch ↔ Old Crown | 60, 60, 65, 70, 80 | W1 (Reitstunde) | W1 ×5 |

- **Q2:** Hätte die erste Reise die Stufe gesetzt, widerspräche sie in 4 von 12 Läufen der kanonischen Lage.
- **Q3:** Mit der toleranten Spanne (W1 45–210, W2 120–420 Min.) lägen 2 von 17 Buchungen außerhalb (Mossback-Rückweg 60, Glimmerdeep 90).
- **Q4:** 94 von 157 gebuchten Bewegungen fanden innerhalb desselben Wurzelorts statt, Median 15 Minuten, nur 2 über 45 Minuten.

**Grenzen:** Der Zensusauszug enthält nur einen Teil der Läufe; die Wurzelbildung ist vereinfacht; Rückwege aus tiefen Dungeonräumen enthalten den Weg im Dungeon. Die Probe beantwortet die Architekturfrage (Inhaltskante vor Erstreise), nicht die genauen Spannen.

---

## P3 – Trefferhäufigkeit von Lorebook-Schlüsseln

**Aufruf:** `python3 -I proben/i_p3_lorebook_trigger.py <suchtiefe> <chat.jsonl …>` · Ausgabe [`i_p3_ausgabe.md`](proben/i_p3_ausgabe.md)

Eingabe: 13 natürliche Nutzerläufe mit Originalchat (`user-20261122-161817-205` bis `user-20261130-195255-277`), 220 Erzählerzüge. Gesucht wird wie die ST-World-Info (ganze Wörter, ohne Groß-/Kleinschreibung) in den letzten 2 bzw. 4 Nachrichten vor jeder Erzählerantwort, ohne Systemkarten.

| Eintrag | Suchtiefe 2 | Suchtiefe 4 |
|---|---:|---:|
| Bestand #44 Duskreach | 17 % | 26 % |
| Bestand #42 Valedorn | 10 % | 15 % |
| Bestand #26 Gilde | 15 % | 23 % |
| Kandidat Goblins | 19 % | 25 % |
| Kandidat Untote | 15 % | 22 % |
| Kandidat Tempelwächter | 8 % | 12 % |
| Kandidat Gildensymbole | 4 % | 7 % |
| Kandidat Geister | 2 % | 3 % |
| Kandidat Oger, Kalender, Legenden L0–L3 | 0 % | 0 % |

**Wichtige Einschränkung (Codebefund nach der Probe):** Die Engine meldet bei jeder Generierung Reich, Stadt und aktuellen Ortsnamen über die Lore Bridge an die World Info. Einträge mit Reichsschlüssel feuern deshalb in jeder Szene im Reich, Einträge mit Stadtschlüssel in jeder Szene in der Stadt, nicht nur bei Nennung. Die Probe misst also eine **Untergrenze** für solche Einträge und die realistische Rate für Einträge mit engen Begriffen (Arten, Legenden, Institutionen). Konfiguriert ist Suchtiefe 2.

---

## Nicht durchgeführt (bewusst)

- Keine Tokenmessung am Host und keine Langlaufmessung der Kontextverdrängung: Fachplan F läuft parallel; die Kontextzeilen sind Anlasszeilen mit Größenangabe und werden in der jeweiligen Paketabnahme mit `kontext_verdraengung.mjs`/`katalog_wachstum.mjs` und `lorebook_audit.mjs` gemessen (ENT-270).
- Kein Prototyp der Wegkanten-Projektion im Fold: Die Architekturfrage (neue Eventfamilie oder Projektion) ist durch die vorhandenen Ereignisse `scene.moved` und `time.advanced` beantwortet; die Umsetzung braucht Produktcode.
- Keine Dungeon-Kalibrierung (ENT-213, Auftrag §9).
