# Passive in den vier Bestätigungsreihen

**Fährte macht Rare seltener und behält die breite Nutzung. Der Mage lernt später und bekommt auffällig oft dieselbe Rückerstattung.** Ich würde den Abstand 8 beibehalten. Beim nächsten Feinschliff sollte der Mage Vorrang haben. Wer bereits eine Rückerstattung beherrscht, könnte bei gleichermaßen belegten Alternativen zuerst eine andere Wirkung angeboten bekommen.

Die vier Reihen enthalten 480 gepaarte Starts pro Variante, je 160 pro Klasse. Reguläres Spiel zählt doppelt so stark wie jedes andere Profil. Alle Zahlen umfassen auch vorzeitig beendete Läufe. Links steht jeweils Frontier, rechts Fährte.

| Profil | Starts | In F gelernt | Erstangebot Rare | Rare bis Stufe 29 gelernt | Mindestens eine direkte Änderung durch ein Passiv |
|---|---:|---:|---:|---:|---:|
| Regulär | 192 | 186 → 158 | 37 → 15 | 132 → 45 | 189 → 188 |
| Vorsichtig | 96 | 87 → 85 | 11 → 11 | 34 → 18 | 95 → 91 |
| Risikofreudig | 96 | 80 → 70 | 33 → 21 | 67 → 49 | 79 → 74 |
| Lernorientiert | 96 | 92 → 82 | 35 → 5 | 61 → 10 | 96 → 91 |
| **Gesamt** | **480** | **445 → 395** | **116 → 52** | **294 → 122** | **459 → 444** |

Bei 35 Starts erwarb nur die Fährte-Figur ein Rare, bei 207 nur die Frontier-Figur. Der Unterschied beträgt −35,8 Prozentpunkte, gepaartes 95-%-Intervall näherungsweise −41,3 bis −30,3. Von den 122 Fährte-Figuren mit Rare veränderte dieses bei 109 einen späteren Kampfwert. Besonders groß bleibt der Unterschied zwischen Lern- und Risikoprofil. Die Varianten ändern auch Gegner und Auftragswahl. Der Vergleich misst das gesamte Paket.

## Was zuerst angeboten wird

| Klasse | Häufigste Erstangebote in Fährte | Anteil der häufigsten Mechanik, Frontier → Fährte |
|---|---|---|
| Warrior | *Tempered Edge* 64, *Hold Fast* 54, *Blood Price* 21 | 112/158 → 64/156 |
| Rogue | *Hold Fast* 54, *Steady Point* 43, *Watch the Spark* 26 | 114/153 → 54/154 |
| Mage | *Spell Rhythm* 90, *Keep Pace* 27, *Red Reckoning* 10 | 98/156 → 118/155 |

Beim Rogue wechselt der häufigste Effekt von Kritchance zu physischer Resistenz. Beim Mage liefern *Spell Rhythm*, *Keep Pace* und einmal *Gather the Embers* dieselbe Rückerstattung von bis zu zwei Punkten. Im Lernprofil erwerben 21 von 32 Magiern diesen Effekt doppelt. Zudem entfallen 45 der netto 50 fehlenden F-Erwerbe auf den Mage. Nur 101 von 160 lernen in F, bei Frontier 146. Die erste Annahme verschiebt sich unter den lernenden Magiern im Median von Stufe 7 auf 11.

## Was davon im Kampf ankommt

Fährte bietet 849 Ordinary und 130 Rare an. 465 Figuren lernen mindestens ein Passiv, bei 462 löst eines aus, bei 444 ändert es nachweislich einen Wert. In Frontier sind es 467, 459 und 459, im Produkt 105, 21 und 20. Bei 16 Fährte-Figuren löst ausschließlich Resistenz aus. Deren zusätzlicher Schutz wird [nicht separat beziffert](F2-messung.md). Ein messbarer Beitrag zum Angriff, zur Abwehr oder zum Ressourcenstand belegt keinen zusätzlichen Sieg.

Die ab Rang E verfügbare zweite Disziplin wird 389-mal angenommen und verändert in 338 Fällen später einen Kampfwert. Zwei Angebote werden abgelehnt. Der reguläre Mage mit Seed `2995198581` lehnt *Spellweave* auf Stufe 16 ab. Auf 18 nimmt er *Spell Rhythm* an, das anschließend 14-mal einen Wert verändert. Fünf Figuren belegen alle vier Plätze, keine tauscht. Legendary kommt in diesen Laufbahnen nicht vor. Die separaten Kampfproben sind ausgeschlossen.

### Reproduktion ab `avereth-engine/tools/sim`

```sh
python3 f2/motives.py V_regular V_cautious V_risk V_study --show n,learnF,rareFirst,rareFE,rareFELocal,active,local
PYTHONPATH=f2 python3 -B - <<'PY'
from motives import Path, report, rows
runs = [r for s in ('V_regular','V_cautious','V_risk','V_study')
        for r in rows(Path('results/f2')/s)]
for view, axes in [('runs',['arm']), ('cards',['arm']), ('cards',['arm','motive']), ('first',['arm','cls']),
                   ('runs',['arm','cls']), ('pairs',['arm'])]:
    for k, values in report(runs, view, axes, base='frontier'):
        print(k, values)
PY
```
