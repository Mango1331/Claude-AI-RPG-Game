#!/bin/sh
# Zählt benannte Wort-/Satzmuster (Konstanten in Großbuchstaben mit Regex) und Regex-Stellen in avereth-engine/src je
# Build. Aufruf im Produkt-Checkout: sh muster_zaehlen.sh
for c in 588de253 d2a4ba58 cd5a9536 208b9b1d 646f13ad; do
  n=$(git grep -c -E "new RegExp\(|(=|\(|,|:|\|\||&&|return) ?/[^/*\n ][^\n]*/[gimsuy]*\.(test|exec)\(|^(export )?const [A-Z_]+ = /" $c -- avereth-engine/src | awk -F: '{s+=$NF} END{print s}')
  w=$(git grep -c -E "^(export )?const [A-Z][A-Z_]+ = (/|new RegExp)" $c -- avereth-engine/src | awk -F: '{s+=$NF} END{print s}')
  echo "$c regex-stellen=$n benannte-muster=$w"
done
