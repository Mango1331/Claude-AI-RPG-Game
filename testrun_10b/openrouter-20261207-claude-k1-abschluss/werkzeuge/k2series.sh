#!/usr/bin/env bash
# K2 series (Claude): a separate candidate after the A0/K1 pairs, on the same four seeds, plus a separately labelled repeat of
# K1-24041 (its first run ended on a transport failure of the study, 1 of 474 calls). All start side by side, each ends on its
# own. No product change while a run is going; K2 = k2.sha, K1 = acceptance.sha, unchanged.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab" || exit 1
[[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || exit 75
test -s acceptance.sha && test -s k2.sha || exit 2
test "$(git -C K1 rev-parse HEAD)" = "$(cat acceptance.sha)" || exit 3
test "$(git -C K2 rev-parse HEAD)" = "$(cat k2.sha)" || exit 3
one() {
    local arm=$1 seed=$2 port=$3 id=$4
    [[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || return 75
    bash harness/run-one.sh "$arm" "$seed" "$port" "$id"
    compgen -G "runs/$id/20*/run.json" > /dev/null
}
one K2 24041 8911 K2-24041 & p1=$!
one K2 24042 8912 K2-24042 & p2=$!
one K2 24046 8913 K2-24046 & p3=$!
one K2 24049 8914 K2-24049 & p4=$!
one K1 24041 8915 K1-24041b & p5=$!
failed=0
for job in "$p1" "$p2" "$p3" "$p4" "$p5"; do wait "$job" || failed=1; done
exit "$failed"
