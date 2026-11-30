# Beleg 06 · Natürliche Spielbelege zu Progression, Kampf und Wirtschaft (User08–User21)

**Forschung E · 30.11.2026.** Auswertung der archivierten persönlichen Usertests unter `testrun_10b/user-2026*` und – getrennt – der modellgesteuerten OpenRouter-Läufe. Extraktion durch einen beauftragten Hilfsagenten mit reproduzierbarem Skript; zentrale Zahlen von Claude an den Originalexporten nachgeprüft (User21 vollständig, User15 Level-/XP-/Münzverlauf). Vollständige Tabellen mit Quellpfaden und Recordnummern: [natuerlich/NATURAL_SUMMARY.md](natuerlich/NATURAL_SUMMARY.md) (englisch) · [Rohdaten](natuerlich/natural_runs.json) · [Skript](natuerlich/extract.py).

```bash
python3 -I natuerlich/extract.py --repo . --out /tmp/e276_natural --work /tmp/e276_work
```

## 1. Datenlage und Abgrenzung

| Klasse | Läufe | Bemerkung |
|---|---|---|
| **Natürlich** (Mensch, neue Kampagne L1/50 cp, kein injizierter Zustand) | 14 Läufe User08 (.205) – User21 (.276) | **alle Mage „Alaric“** – keine Klassenvarianz; 8 Läufe mit XP; kein Lauf über L10; **kein natürlicher E-Beleg** |
| Modellgesteuert (LLM-Spieler, Forks importierter Präfixe) | 116 Eventdateien, dedupliziert | nicht unabhängig, kein frischer Kampagnenstart |
| **Synthetisch** | `openrouter-20261128-e-rank-263` E/Hunt/Study/Delve/Mastery/Return/Sale/Pelt | Fixture: +19.000 XP (L20), +95 Punkte, +1.200 cp, Proven, Flame Lance P5 |

Regelstände unterscheiden sich je Build (Punkte 5+0 seit .195, Partyteilung seit .217, E seit .263). Alle Läufe sind nach .195. **Keine E-Abnahme aus diesen Daten.**

## 2. Progressionstempo (natürlich)

| Kennzahl | Wert |
|---|---|
| L1 → L2 | Median 12,5 Züge / 13 Eingaben / ~68 aktive Minuten (fast nur Stadt, Registrierung, Reise) |
| L2 → L3 → L4 → L5 | Median 2 / 5 / 4 Züge; 12 von 33 Aufstiegen als Doppelaufstieg |
| L5 erreicht | Zug 20–28, Eingabe 22–37, 87–180 aktive Minuten (5 Läufe) |
| Höchster Stand | User15: L10 nach 63 Eingaben, ~276 aktiven Minuten |
| XP-Quellen | **Kampf 74 %, Gildenauftrag 26 %** |
| XP je aktiver Stunde | Median ~450 (159–1.195) |
| Solo-F1-Etage | 990–1.415 Kampf-XP, L1 → L5, danach Abgabe +150 bis +900 Quest-XP (→ L6/L7) |
| Gruppe User21 (5) | Pool 1.980 → 396 je Person (L1 → L3), Quest 115 → 23 je Person |

**Nachtrag User21-Fortsetzung (M49–M78, während dieser Forschung archiviert, [README](../../testrun_10b/user-20261130-143042-276/fortsetzung_2/README.md)), von Claude an `events_M49_M78.json` geprüft:** Alaric (Mage L3) nimmt allein „Thin the Barrow Ghouls“ an und besiegt drei Ghoule L5/L7/L4 in **drei getrennten Kämpfen ohne Rast** (First Strike, echter Hinterhalt ×1,5, First Strike). HP vor den Kämpfen 80 → 56 → 37 (von 90–100), Ende 37/110 HP, 26/168 MP. Kampf-XP 315 + 435 + 255 = 1.005, Quest-XP 1.125 (Questlevel 5, dangerous) → **L3 → L7 durch einen einzigen Jagdauftrag**; Lohn 160 cp. Belegt zweierlei: (a) **über den Auftrag verteilte Einzelgegner erzeugen echte Abnutzung** (HP 89 % → 34 %), (b) ein Einzelgegner 4 Level über dem PC ist solo schaffbar (Simulation C: Einzelgegner bis +4 sicher). Dazu der neue Nutzerwunsch, First Strike ggf. abzuschaffen (GPT-Review R2-05, Nutzerentscheidung offen) – die Simulation dieser Forschung eröffnet ohnehin ohne First Strike.

**Bewertung:** Das XP-Tempo ist im natürlichen Spiel sehr hoch, sobald gekämpft wird; die Spielzeit bis L5 entfällt zu großen Teilen auf den Einstieg. Eine Hochrechnung bis L15 (10.500 XP) liegt bei mehreren aktiven Stunden (User15-Tempo: ~8–10 h). Belastbar ist das nicht: ein Spieler, eine Klasse, wenige Läufe.

## 3. Kampf

| Kennzahl | Wert |
|---|---|
| Kämpfe | 29: 25 Siege, 3 Tode (alle **L1 solo gegen Dreier- bis Achtergruppen, .207/.208**), 1 offen |
| Runden | Median 2 solo (1–4), 2 in Gruppen; 4 Kämpfe durch First Strike entschieden |
| Rast vor Folgekampf | 9 von 17; typisches Solomuster Kampf → Rast (120–300 Min.) → Kampf → Wächter |
| Tiefster HP-Stand in einer geräumten Etage | 15–64 von ~80–90 (solo) |
| Bindende Ressource | MP des Mage (tiefster Stand 22–72); STA nie bewegt |
| Tränke/Verbrauchsgüter | **in keinem menschlichen Dungeonlauf benutzt** |
| Begleiter | nur User18 (3er, ein Auftrag) und User21 (5er); 4 von 29 Kämpfen |

**Bewertung:** Für Neulinge ist Rast die tatsächliche Ressource; Tränke spielen natürlich **keine** Rolle (weder gekauft noch benutzt). Das deckt sich mit der Simulation (Beleg 02 §2b).

## 4. Wirtschaft

| Kennzahl | Wert |
|---|---|
| Start | 50 cp → 30 cp nach Registrierung (20 cp, jeder Lauf) |
| Münzbeute je Kampf | 1–17 cp |
| Erstes Einkommen ≥ 50 cp | immer der erste Auftrag (50–180 cp), nach 62–210 aktiven Minuten |
| Auftragslohn F1-Räumung | 50–180 cp für dieselbe Etagenart (Boardschreiber setzt Questlevel 1–4 und Typ minor–dangerous) |
| Laufende Kosten | Bett 3–10 cp/Nacht, Mahlzeit 1–5 cp, Fähre 10 cp, Wundversorgung 4 cp (natürlich + Modellläufe) |
| Käufe | nur User12: fine F-Lederrüstung 56 cp, superior F-Stab 260 cp (= Richtwerte) |
| Angebote nicht gekauft | Stäbe 80/140/260/480 cp, Primer 80 cp (in jedem Lauf angeboten) |
| Verkäufe | User08: 352 cp für Material mit 11 cp Richtwert (**×32**, Paketpreis des Erzählers, im Run-Review als P2 geführt); User12: 300 cp für Ausrüstung mit 184 cp Richtwert (×1,6) |
| Modellläufe (synthetisch E) | E-Stab 350 cp, E-Stein 220 cp (Richtwert 800), Bärenfell 440 cp (Richtwert 45) |

**Bewertung:**
1. **Notwendige Ausgaben sind praktisch null** (Registrierung einmal, Unterkunft 4 cp gegen Aufträge von 50–180 cp). Geld wird nur durch Ausrüstung und Lernen bedeutsam.
2. **Der Auftragslohn derselben Leistung streut ×3,6** (50–180 cp) und die Quest-XP ×6 (150–900), weil Level und Typ vom Board vergeben werden. Das ist kein Buchungsfehler, aber eine reale Balancestreuung.
3. **Verkaufserlöse sind die größte Streuquelle** (×1,6 bis ×32 des Richtwerts). Der ×32-Fall ist ein bekannter, erzählerisch nicht plausibler Paketpreis; der E-Pelz (×9,8) liegt an der Grenze des Plausiblen.
4. Ein natürlich gekaufter superior-Stab (MATK 10 → 18) ist der größte einzelne Machtsprung im ganzen Datenbestand.

## 5. Skills und Entwicklung

+18 PP je eingesetztem Skill und Kampf (12 × Affinität 1,5); eine einzige Beförderung (User15 Basic Attack → P2); kein Evolutionsangebot, keine gelernte Technik, kein Manual, kein Lehrer, kein Stein in natürlichen Läufen. Punkte gingen überwiegend in INT. **Organische Entwicklung jenseits von PP ist natürlich unbelegt.**

## 6. Was diese Daten nicht zeigen

E-Spiel, andere Klassen, Gruppen über mehrere Aufträge, Lernen/Lehrer/Steine, Evolutionen, Begleiterwachstum über längere Zeit, Verbrauchsgüterwirtschaft, D9-Fallen. Alle Aussagen dazu in diesem Bericht sind Simulation oder Theorie.
