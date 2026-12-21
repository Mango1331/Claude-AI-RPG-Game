# Was nach der Ankunft wirklich anklickbar war

Alle acht Reisen in M5 hatten ein geschlossenes PULSE-Fenster. M6 zeigt die Ankunft, M7 ist die nächste Eingabe, M8 ihre Antwort. S nennt die Sendeschritte. „Karten“ zählt direkt anklickbare Figuren ohne Alaric. Alle 16 Extraktionen endeten regulär und ohne Teilübernahme.

| Lauf · Vertrag | S für M5 → M7 | In M6 lesbar und wählbar | Karten M6 | Tatsächlicher Anschluss M7 → M8 |
|---|---|---|---|---|
| Rain · W3 | 8 → 9 | Wühlspuren unten, alte Haut am Fels, Gipfel | 0 | Gipfel gewählt. Mühle sichtbar, frische Haut als Objekt. Fenster geschlossen. |
| Regen · A | 8 → 9 | Vier Wildschweine im Schlamm, Haut und höherer Pfad | 4 | Tiere umgangen. Neue Spur an einer Platte. Alle vier bleiben präsent, `held` ohne Wurf. |
| Shower · B | 8 → 9 | Drei Wildschweine, linke Abzweigung und Schlangenhaut | 3 | Links, Haut mitnehmen. Aus dem Fakt wird ein Gegenstand im Besitz. Geschlossenes Fenster, Natter und Rotmilan erscheinen. Jetzt vier Direktkarten bei `Present · 5`. |
| Moss · C | 8 → 9 | Fünf Wildschweine, zwei Nattern, Ziegenpfad | 2 | Ziegenpfad gewählt. Fenster geschlossen. Die Felsplatte liegt außer Sicht. Beide Nattern bleiben auf der Bühne mit Abstand `LONG`. |
| Brook · W3 | 10 → 11 | Geruch der Presse weist zum Fluss | 0 | Freitext folgt dem Geruch. Schuppen erreicht, Hilferuf aus Deckung. |
| Bach · A | 10 → 11 | Junge lockt eine Wühlmaus | 1 | Apfelfrage. Der Junge antwortet, bleibt erneut `ambient`. Maus und Mann mit Knüppel haben Karten. |
| Ford · B | 10 → 13 | Zwölf Wühlmäuse, Obstbauer, Abzweig zur Küferei | 0 | Küferei über Karte gewählt (S12). Halt nach sieben Minuten, acht übrig. Mann mit Messer. |
| River · C | 10 → 12 | Wühlmaus und Mann mit Sack | 1 | Maus S11 angeklickt. Frage an den Mann. Erst M8 gibt ihm als Wilmot Beckett eine Karte, dazu kommt ein Wilderer. |

**Mossback Rise** (Seed 62170). M5 „I head for Mossback Rise.“ Der Auftrag nennt 65 Minuten, WILD COUNTRY bei Ankunft und typische Gruppen von 1–4 Wildschweinen und 1–2 Nattern. Die Zahlen bei Regen und Shower stimmen in Text, Extraktion und Karten überein. Regens Schweine haben ihn laut Text noch nicht gewittert. Die Karten zeigen „Awareness unclear“.

**Bei Moss** verlangt WILD COUNTRY eine lebende Gruppe und einen Ausweg. Vier wühlende Tiere plus das fünfte am Wasser ergeben auch im Extrakt fünf, oberhalb der typischen Spanne. Für die Schweine speichert M6 nur `background_fauna = 5 river boar`. Dieser Fakt steht im nächsten Engine-Block. M8 meldet unter `boars.mossback` nun `wild boar` ohne Zahl. Der Parser setzt `count=1`, ein abwesendes Tier erhält eine ID. Belegzeilen 9–11 und 13–15.

**Alderwatch** (Seed 62171). M5 „I head for Alderwatch countryside.“ Der Auftrag nennt 30 Minuten und die Wühlmaus ohne feste Zahl. Kein WILD COUNTRY. Bei Ford meldet die Extraktion zwölf anwesende Tiere ohne Bedrohung. M6 speichert `background_fauna = 12 cider vole` ohne individuelle IDs. Bach und River zeigen je nur die Maus. Der Junge und der Alte werden zunächst als `ambient` verworfen.

**Der Hilferuf war vorgegeben.** Alle vier Alderwatch-Fortsetzungen erhalten in M7 mit Wurf 4,33 ein Gefahrenfenster (`decoy`, „Cast — 1 × bandit“). Nur Ford hat einen Reisehalt. Brooks Rufender wird als `commoner` angelegt, Bachs Gegner als `bandit`, Fords Bandit als `laborer` und Rivers Wilderer als `hunter`. Bei Ford scheitert `hostile`, bei River `intent:attack` an der Gruppenprüfung. Kein Kampfstart in M8.

**Nachweis.** Die Tabelle enthält zusätzlich die späteren D-Kontrollen Heath und Grove. Die vorstehende Auswertung umfasst die acht ursprünglichen Partien.  `python3 werkzeuge/ankunft.py --root kampagnen --out /tmp/ankunft.tsv` verbindet die Belegzeilen für Narrator, Extract und den nächsten Spielerbildschirm mit Rohchat und Tape. Der Textvergleich ignoriert Leerraum. Die Karten ergeben sich aus den Bedienelementen zwischen Alaric und Stealth. Keine Hochrechnung.
