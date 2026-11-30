#!/bin/bash
# Test gap (private copy only): the trade panel lists tradePartners again (the .270 order); which test notices?
set -u
R=/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275
E=$R/agents/trade-consent/engine
cd "$E" || exit 1
cp "$R/p275/avereth-engine/src/ui_trade.js" src/ui_trade.js
echo "references to the panel in tests and tools:"; grep -rln "ui_trade\|installTradePanel" tests tools || echo "  (none)"
sed -i 's/for (const id of tradePartnerOrder(s)) party.add/for (const id of tradePartners(s)) party.add/' src/ui_trade.js
grep -n "party.add(new Option" src/ui_trade.js
for f in tests/ui/e2_design.test.js tests/ui/e3_hub.test.js tests/ui/e10_people.test.js tests/v4/trade_hud_207.test.js; do
  printf '%s ' "MUTANT $f:"; node --test "$f" 2>&1 | grep -E "^# (pass|fail)" | tr '\n' ' '; echo
done
cp "$R/p275/avereth-engine/src/ui_trade.js" src/ui_trade.js
diff -q src/ui_trade.js "$R/p275/avereth-engine/src/ui_trade.js" && echo "private copy restored"
