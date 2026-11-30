#!/bin/bash
A=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/host-views
$A/run_views.sh v_l town,fight,hall,trade,light,nobase
$A/run_views.sh v_r reload
$A/run_views.sh p_ab pa,pb
$A/run_views.sh p_c pc
$A/run_views.sh p_de pd,pe
$A/run_views.sh p_fg pf,pg
$A/run_views.sh p_i pi
$A/run_views.sh p_j pj
$A/run_views.sh p_k pk
echo "=== chain3 done" >> $A/part2/chain.log
