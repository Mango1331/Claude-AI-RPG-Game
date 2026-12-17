#!/bin/bash
cd /home/user/run305
./run.sh live B5b-dungeon B5b-dungeon -4; tail -1 logs/B5b-dungeon.log
./run.sh resume B6-fortsetzen B6-fortsetzen -4; tail -1 logs/B6-fortsetzen.log
