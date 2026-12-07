#!/usr/bin/env bash
# K1 comparison (Claude): the Codex study's pair order on four seeds; A0 = 851f6278, K1 = acceptance.sha. A partner starts after
# its predecessor ends; the four pairs run side by side. No product change while a run is going.
set -u
lab=$(cd -- "$(dirname -- "$0")/.." && pwd)
cd "$lab" || exit 1
[[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || exit 75
test -s acceptance.sha || exit 2
test "$(git -C K1 rev-parse HEAD)" = "$(cat acceptance.sha)" || exit 3
test "$(git -C A0 rev-parse HEAD)" = 851f6278268222d7be73aa454c069f900884486c || exit 3
pair() {
    local seed=$1 port=$2 first=$3 second=$4
    for arm in "$first" "$second"; do
        [[ ! -f logs/operator-stop && ! -f meter/halt.json ]] || return 75
        local rid=$arm-$seed
        bash harness/run-one.sh "$arm" "$seed" "$port"
        if ! compgen -G "runs/$rid/20*/run.json" > /dev/null; then
            if grep -q 'fixed-route preflight failed (HTTP 429' "logs/$rid.log" && ! grep -q 'isolated instance ' "logs/$rid.log"; then
                local early="analysis/vorstart/$rid"
                mkdir -p "$early"
                mv "logs/$rid.exit" "$early/attempt1.exit"
                mv "logs/$rid.log" "$early/attempt1.log"
                find "runs/$rid" -mindepth 1 -maxdepth 1 -type d -empty -exec mv -t "$early" -- {} + 2>/dev/null || true
                sleep 5
                bash harness/run-one.sh "$arm" "$seed" "$port"
            fi
        fi
        compgen -G "runs/$rid/20*/run.json" > /dev/null || return 1
    done
}
pair 24041 8901 A0 K1 &
p1=$!
pair 24042 8902 K1 A0 &
p2=$!
pair 24046 8903 A0 K1 &
p3=$!
pair 24049 8904 K1 A0 &
p4=$!
failed=0
for job in "$p1" "$p2" "$p3" "$p4"; do wait "$job" || failed=1; done
exit "$failed"
