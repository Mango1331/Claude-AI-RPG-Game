# R4 · Zwei gefährliche Reviere in Caelreth

**Warum neue Reviere?** In R2_path erreichten die 15 Craft-Figuren ab Stufe 22 am Einsatzort 75 Kämpfe. Der jeweils höchste Gegner lag 5 bis 13 Stufen unter der Figur, im Median 9. Die Gegenrechnung aus den einzelnen `@Level`-Angaben und der Stufe beim Kampfbeginn stimmt in allen 75 Fällen mit `e[6]` jeder Zeile aus `r.encounters` überein. Kein Fall wurde durch Neuladen verworfen. Alle 88 ab Stufe 22 erstmals gesehenen Jagden in Glassmere lagen im Fenster 15–17. Ein besserer Käufer oder mutigerer Kämpfer findet dort also keine späte E-Jagd.

Das Brett von Glassmere erreicht als Proven neun reguläre E-Populationen. Ein Wechsel zu einer anderen der acht im Kampagnenstart angelegten Gildenstädte hätte ebenfalls keine Jagd ab Stufe 22 erschlossen. Der Nordatlas kennt einzelne Arten auf 22–25, etwa den Weißbären. Die entsprechenden Städte sind im Startzustand des Labs nicht als Gildenstandorte angelegt. Das zulässige Außenfenster 26–29 wurde von keiner regulären Atlaspopulation genutzt.

| Wildnisort | Festes Vorkommen | Gruppe | Ring von Glassmere / Asterhall | Gildenauftrag solo |
|---|---|---:|---|---|
| Bleak Halo in Last Snows, `cael-03a` | Weißbär, Stufe 22–25 | 1 | 2 / 3 | 500 G und 2.475 XP |
| Stormspines an der Needle Coast, `cael-14c` | Sturmgreif, Stufe 26–29 | 1–2 | 4 / 3 | 600 G und 2.925 XP |

Die Werte stammen aus der Gegenprobe mit aktivierten Habitaten und regulärer Vergütung. Der Auftrag verlangt jeweils ein Tier. Beim Sturmgreif kann ein Paar antreten. Beide Wildnisorte stehen bereits im Atlas und tragen das örtliche Risiko 4. Die zusätzliche Weißbärenpopulation nutzt ein bestehendes Artenprofil, der Sturmgreif den Greifvogelbauplan. Dem Brett in beiden Städten stehen damit jeweils elf E-Populationen zur Auswahl. Die anderen sechs Gildenstandorte bleiben ohne diese Jagden.

**Welt und Wissen.** `fe.foes.habitats` aktiviert die Einträge in `content/monsters.json` beim Start einer neuen Kampagne. Die Tiere hängen am genauen Wildnisort und bleiben auf ihrer Stufe. Die regulären Arten bleiben erhalten. Die Reisegefahr kann den Bestand bereits für die letzte Wegstrecke nutzen, bevor die Figur den Ort kennt. Deshalb ist auch eine niedrigstufige Figur auf dem Weg dorthin potenziell gefährdet. Der Gildenrang filtert nur die Aufträge. Es gibt keine zugesicherte Anzeige, Annahme oder Begegnung.

**Technische Abnahme.** `node --test tools/sim/fe/habitats.test.mjs` bestand in drei Fällen. Die Vorschau des regulären Proven-Bretts in Glassmere an Tag 5 mit Seed 4 zeigte beide Jagden gleichzeitig neben zwei üblichen Jagden und einem Lieferauftrag. Zwei getrennte Mage-Starts auf Stufe 1 mit den Seeds 4 und 3 erreichten über das normale Gildenverfahren jeweils eines der beiden Reviere. Getestet wurden die Anreise, die tatsächlichen Gegnerstufen vor Ort, die Rückkehr, der abgeschlossene Auftrag und der zum Aushang passende Lohn. Diese gezielten Tests belegen Erreichbarkeit. Die Häufigkeit und der Schwierigkeitsgrad sind gesondert in den Serien zu beurteilen.
