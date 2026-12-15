#!/bin/sh
# Erzeugt die Bildstrecke des Berichts aus Gildenbrett.html (deviceScaleFactor 2). Aufruf: sh tools/bilder.sh <zielordner>
# E9: Seit dem Neubau der Seite hängt „Die Laternenfünf“ in Blackgate an Tag 1 erst mit Saat 7 (Standard kampagne-1 zeigt sie nicht).
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; Z="$1"; mkdir -p "$Z"
H="$D/Gildenbrett.html"
node "$D/tools/schau.cjs" "$H" "$Z/01_startbrett_ashbridge.jpg" 2
node "$D/tools/schau.cjs" "$H" "$Z/02_aushang_laternen.jpg" 2 halle=town.blackgate saat=7 "kartentext=Laternenfünf"
node "$D/tools/schau.cjs" "$H" "$Z/03_auftritt_an_der_huette.jpg" 2 halle=town.blackgate saat=7 "kartentext=Laternenfünf" klick=Annehmen "knopfteil=Reisen: die Torfstecherhütte"
node "$D/tools/schau.cjs" "$H" "$Z/04_erzaehlerbehauptung_abgelehnt.jpg" 2 halle=town.blackgate saat=7 "kartentext=Laternenfünf" klick=Annehmen "knopfteil=Reisen: die Torfstecherhütte" "knopfteil=Erzähler: „Auftrag erledigt!“"
node "$D/tools/schau.cjs" "$H" "$Z/05_fremdraeumung_mossback.jpg" 2 "knopfteil=Fremde Kompanie räumt Mossback"
node "$D/tools/schau.cjs" "$H" "$Z/06_entscheidungspaar_luchslinie.jpg" 2 halle=town.waywain
node "$D/tools/schau.cjs" "$H" "$Z/07_rang_e_ashbridge.jpg" 2 rang=E
