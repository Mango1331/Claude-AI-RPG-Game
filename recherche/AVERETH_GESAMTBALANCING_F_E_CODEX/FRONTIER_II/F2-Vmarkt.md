# Holdout · Was nach den Käufen bleibt

**In Fährte können sich am Ziel alle 288 Figuren der beiden normalen Märkte nach Rücklage noch eine Meisterwaffe für 1.480 G leisten. Dort verkauft sie niemand.** Auf diesen Märkten verlagert sich der Einkauf nach vorn. In Glassmere kaufen schon vor L8 alle 192 Sofortkäufer Ausrüstung, gegenüber 151 in .314 und 168 in Frontier. Ab L22 kaufen nur noch 13 von 192 weitere Teile. In Ashbridge kaufen 92 von 96 früh und 22 spät. Bei den Zielsparern mit Meisterzugang in Alderwatch kaufen alle 96 noch einmal ab L22.

## Zielkasse und tatsächliche Ausgaben

Alle Dreierwerte folgen **.314 / Frontier / Fährte**. Geldbeträge in G sind Mediane der Figuren bei Rückkehr ab L29, einschließlich der letzten Belohnung vor dem nächsten Einkauf. Netto zieht pro Figur die Verkäufe alter Ausrüstung vom Kaufaufwand ab. Frei bedeutet Kasse abzüglich 60 G in Ashbridge und 30 G sonst.

| Serie und Markt | Ziel erreicht | Auftragsgold | Ausrüstung netto | Frei nach Rücklage | Mindestens 1.480 G frei |
|---|---:|---:|---:|---:|---:|
| V_regular · Glassmere, normal | 192 / 191 / 192 | 6.167,5 / 5.245 / 5.247,5 | 668 / 2.033 / 2.038 | 5.719 / 3.388 / 3.329,5 | 192 / 191 / 192 |
| V_cautious · Ashbridge, normal | 96 / 96 / 96 | 5.422,5 / 4.742,5 / 5.052,5 | 680 / 1.917,5 / 2.045,5 | 4.948 / 2.861 / 3.116 | 96 / 96 / 96 |
| V_risk · Glassmere, Meister | 81 / 73 / 70 | 6.130 / 5.250 / 5.227,5 | 610 / 3.743 / 3.885,5 | 5.662 / 1.690 / 1.659 | 81 / 49 / 48 |
| V_study · Alderwatch, Meister | 96 / 96 / 96 | 5.067,5 / 4.895 / 5.300 | 610 / 3.208 / 3.183 | 4.711,5 / 1.900 / 2.098 | 96 / 76 / 87 |

In V_risk endet die Laufbahn mit dem ersten Tod. Unter Fährte scheiden 26 von 96 aus. Über alle 96 einschließlich dieser Abbrüche beträgt die Endkasse vor Rücklage 1.509,5 G. Die übrigen Profile laden nach Tod neu. Ein regulärer Frontier-Lauf endet vorzeitig ohne weiteren Auftrag. Zwischen den Serien wechseln Stadt, Spielweise, Seeds und Händler. Der Markt allein erklärt diese Unterschiede nicht.

Für die **gleichen Starts mit gemeinsamem Ziel** bleibt in Fährte gegenüber .314 in keiner der vier Serien einem Käufer mehr Gold. In V_regular sinkt die Kasse paarweise im Median um 2.392 G. Gegenüber Frontier beträgt die Änderung dort −43 G, bei Vorsicht +140,5 G, bei Risiko +14 G und beim Lesen +147 G. Für Risiko bleiben nur 54 gemeinsame Zielpaare mit Frontier. Das zusätzliche Angebot band schon in Frontier viel Geld.

## Lernen in Alderwatch

Die Vorgabe wählt pro Klasse ein Lehrthema. Nur V_study erprobt Bücher. Ein Vergleich derselben Lernstrategie zwischen Städten fehlt. In .314 kommt kein passender Kauf zustande. Frontier bedient nur Rogue mit Ice Bolt. Aus 64 Büchern werden 61 gelernte und 57 eingesetzte Versionen. In Fährte kaufen 96 Figuren je zwei Bücher für 120 und 240 G. Von insgesamt **192 Büchern** führen 186 zur erlernten Technik, 78 Versionen werden ausgeführt. 56 Figuren nutzen mindestens eine.

| Fährte, je 32 | Leseminuten Median | Erlernt F / E | Nutzer F / E | Aktionen F / E |
|---|---:|---:|---:|---:|
| Warrior · Light Mend | 1.200 | 32 / 32 | 0 / 0 | 0 / 0 |
| Mage · Earth Ward | 840 | 32 / 32 | 26 / 0 | 71 / 0 |
| Rogue · Ice Bolt | 1.680 | 32 / 26 | 30 / 22 | 417 / 131 |

Alle erlernten Versionen standen noch in mindestens einem Folgekampf zur Verfügung. Die Labortaktik bewertet zur Heilung Tränke, aber keine Heilzauber. Auch zwischen Kämpfen greift sie auf Tränke zurück. Light Mend bleibt daher als Spieleroption unbewertet. Der zweite Ward findet trotz korrigierter Taktik hier keinen Einsatz. Unter diesen Startsets zeigt allein Ice Bolt regelmäßige Nutzung beider Ränge. Ausführungen messen weder verhinderten Schaden noch zusätzliche Siege.

## Was die Ausrüstung beiträgt

In Fährte verändert E-Ausrüstung über ihre **Grundwerte** in beiden normalen Märkten für jede Figur mindestens eine lokale Kampfrechnung. Über zusätzliche E-Effekte gelingt das nur bei 14 von 192 und 16 von 96. In Alderwatch sind es 77 von 96, im Risikoprofil 58 von 96 einschließlich Abbrüchen.

Bei den Meisterstücken in Alderwatch liefern alle 62 Roben einen HP-Rückfluss und alle 32 Zauberstäbe einen MP-Rückfluss. Mit 37 der 64 Dolche fällt ein kritischer Treffer, doch nur 25 Dolche verändern wenigstens einmal das Krit-Ergebnis. Insgesamt zeigen **119 von 158 Meisterstücken** einen eigenen Zusatzbeitrag. Bei Risiko sind es 86 von 117. Gezählt wird eine Änderung beim Weglassen des einzelnen Effekts bei gleicher übriger Ausrüstung. Wie oft ein anderes Kaufziel den Kampf besser entschieden hätte, bleibt offen.

## Reproduktion

In `avereth-engine/tools/sim` lesen die drei Auswertungen die gewerteten Archive. In der JSON-Ausgabe stehen die Zielsalden und Käufe unter `reached`, der gemeinsame Vergleich unter `paired`. Die Vertragsprüfung gleicht die behaltenen Gildenbuchungen mit dem Journal ab.

```sh
python3 -B f2/purse.py V_regular V_cautious V_risk V_study
python3 -B f2/evolution.py V_regular V_cautious V_risk V_study
python3 -B f2/ledger.py V_regular V_cautious V_risk V_study
```
