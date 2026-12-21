# Linn · WE-04, WE-05 und WE-11

Folgecommit `95ba91b597a7a469da6a49300974810ac84f7813`. Der Ausgangsstand wertete Körperbau und Mehrzahl von Arten bereits aus. Ein allgemeines Vogelprofil fehlte. Das zusätzliche Profil übernimmt Kampfwerte und Fluchtverhalten des vorhandenen Vogelprofils, nutzt den Schnabel und liefert Federn. Es steht auch der Extraktion für unbenannte Arten offen. Kurze Katalogeinträge decken häufige Wildarten ab. Das Wort „drake“ allein bestimmt keine Vogelart. Eine etablierte Population und bereits festgeschriebene Kampfprofile behalten Vorrang.

- Original M24 wurde über `applyWorld` wiederholt. „mallard drake“ mit geliefertem `aquatic` erhält in Engine und Darstellungszuordnung den Vogeltyp.
- M27 enthielt fünf Schuppen und zwei Zähne. Die kontrollierte Niederlage derselben Kreatur im archivierten Kampf mit aktualisiertem Profil liefert vier Federn. Dafür wurde der Tod gesetzt und die echte Funktion `lootEvents` ausgeführt. Kein vollständiger neuer Kampf.
- M34 erzeugt aus der archivierten Antwort die ausgenommene Beute als Nahrung mit Haltbarkeit. M67 und M69 wurden aus den archivierten Befehlen auf dem Stand vor M67 nacheinander ausgeführt, ohne M68 neu zu generieren. Die Zubereitung bewahrt den Vorrat und erlaubt keine weitere Sammelbeute. Essen verbraucht eine Einheit. Eindeutige Einzelportionen brauchen keine zusätzliche Stückzahl. Gesperrte Ressourcen und Trophäen bleiben geschützt.
- Es gibt keinen neuen allgemeinen Kochzustand. Beim Zubereiten bleiben Identität und Haltbarkeit unverändert. Ein ganzes Stück Wild wird über die Ressourceneinheit bird, fish oder carcass als Nahrung erkannt. Die Testabdeckung ist auf diese Fälle und bestehende Versorgungsregeln begrenzt.

`linn.log` dokumentiert die Gegenprobe, `linn-tests.log` die 62 bestandenen Einzelprüfungen. Aus dem Produktverzeichnis ausführen.

```bash
node /workspace/fpass/beleg-goods/linn.mjs /workspace/explorer/testrun_10b/openrouter-20261220-world-explorer-334/kampagnen/Linn
node --test tests/v4/{mech_hunt,n10_hunt_search,p3h_hunt_area,wild_encounters,ap02_supply_goods,arch4_lines,r281_use_ammo}.test.js
```
