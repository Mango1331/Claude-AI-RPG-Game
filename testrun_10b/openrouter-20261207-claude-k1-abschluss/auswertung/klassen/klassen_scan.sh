#!/usr/bin/env bash
# Per archived run (originals/*/digest.md.xz): turns, turns whose plan holds a GO and whose arrival was rejected
# (arrive:passage or expected:arrival_evidence), and rejected dungeon creatures (creature.new:dungeon_foe/dungeon_sight).
cd "$(dirname "$0")/../../originals"
printf "%-11s %6s %10s %14s\n" run turns go_abgelehnt dungeon_kreatur
for r in */; do r=${r%/}
  xzcat "$r/digest.md.xz" | awk -v run="$r" '
    /^## Turn /{t++; go=0}
    /^\*\*Plan:\*\*.*"type":"go"/{go=1}
    /^\*\*Rejected:/{ if(go && $0~/arrive:passage|expected:arrival_evidence/) g++; n=gsub(/creature\.new:dungeon_(foe|sight)/,"&"); d+=n }
    END{printf "%-11s %6d %10d %14d\n", run, t, g, d}'
done
