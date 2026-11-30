#!/bin/bash
A=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/host-views
until grep -q "chain4 done" $A/part2/chain.log; do sleep 3; done
$A/run_views.sh p_o po
$A/run_views.sh p_q pq
$A/run_views.sh v_l2 trade,light,nobase
echo "=== chain5 done" >> $A/part2/chain.log
