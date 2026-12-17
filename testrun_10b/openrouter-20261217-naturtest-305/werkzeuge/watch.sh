#!/bin/bash
# exits as soon as the number of 'exit' lines in campaign logs grows
cd /home/user/run305
n0=$(cat logs/*.log | grep -c '^exit ')
while true; do sleep 20; n=$(cat logs/*.log | grep -c '^exit '); [ "$n" -gt "$n0" ] && break; done
./status.sh
