#!/bin/bash
# Phase B: short goal situations, sequential in sandbox -4.
cd /home/user/run305
for n in B1-handel B2-quest B3-reise B4-gefaehrten B5-dungeon; do
  [ -e rec/$n.gz ] && continue
  ./run.sh live $n $n -4
  tail -1 logs/$n.log
done
