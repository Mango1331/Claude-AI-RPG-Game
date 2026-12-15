#!/bin/sh
# Erzeugt die Bildstrecke zur Demo Schlankes-Brett.html (deviceScaleFactor 2). Aufruf: sh tools/bilder_schlank.sh <zielordner>
# Die Seite vorher mit node tools/baue_schlank_html.mjs bauen. Jeder Aufruf druckt {fehler, titel}; fehler muss leer sein.
set -e
D="$(cd "$(dirname "$0")/.." && pwd)"; Z="$1"; mkdir -p "$Z"
H="$D/Schlankes-Brett.html"
S="node $D/tools/schau.cjs $H"
$S "$Z/01_startbrett_f_engine_ableitung.jpg" 2
$S "$Z/02_erzaehlerstimme_n.jpg" 2 reiter=N
$S "$Z/03_stufe_1b_abenteueraushang.jpg" 2 halle=loc.glassmere.guild_hall wahl=stufe:1b abenteuer=0
$S "$Z/04_probe_erzaehlerbehauptung_abgelehnt.jpg" 2 karte=0 probe=kill probe=annahme probe=kill probe=kill_fremd probe=erzaehlt probe=abgabe probe=abgabe probe=neu_laden
$S "$Z/05_probe_fremdraeumung.jpg" 2 karte=1 probe=fremdraeumung probe=annahme probe=erzaehlt
$S "$Z/06_rang_e_radius.jpg" 2 rang=E
$S "$Z/07_k_stoerantwort_mechanik_unveraendert.jpg" 2 reiter=K klick=Müll
$S "$Z/08_was_entfaellt.jpg" 2 reiter=entfaellt
