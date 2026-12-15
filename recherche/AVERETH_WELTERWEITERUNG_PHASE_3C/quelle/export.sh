#!/bin/bash
# Inkscape 1.4 und ImageMagick 6. Ohne Namen werden alle örtlichen Blätter gesetzt.
set -eu
cd "$(dirname "$0")/.."
work=$(mktemp -d)
export work
if (( $# == 0 )); then set -- karten/*.svg; fi
printf '%s\n' "$@" | xargs -P 3 -n 1 bash -c '
    set -eu
    n=$(basename "$1" .svg)
    case "$n" in
      wild-*) inkscape "$1" -w 3232 -o "karten/$n.png"
              convert "karten/$n.png" -resize 840x "vorschau/$n.png";;
      *) inkscape "$1" -w 1280 -o "$work/$n.png"
         convert "$work/$n.png" -quality 91 "vorschau/$n.jpg";;
    esac
    echo "$n"
' _
