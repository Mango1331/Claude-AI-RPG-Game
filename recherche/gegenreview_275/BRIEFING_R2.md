# Briefing addendum for round 2 (read after BRIEFING.md)

R = /tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275

## 1. Why there is a round 2, and an independence warning

Round 1 of this review ran on another model and was cut off by a usage limit. Round 2 runs on Claude Opus 5.5. **The product under review (.271-.275) was implemented by Claude Opus 5.5 in another session.** You may therefore share the implementer's blind spots. Guard against it:

- Never accept a behaviour because it looks reasonable or like what you would have written. Read the binding decisions (BRIEFING.md section 4) and the plan text literally and compare.
- Prefer run-based evidence (a probe that shows the behaviour) over judgement. Say "code reading" where you only read.
- The implementer's reports and tests are claims, not evidence.

## 2. Practical rules that changed

- Subagents cannot write Markdown report files (the harness refuses them). Write your structured result as JSON to the path your task names, and keep probe scripts and raw outputs in your scratch directory `R/agents/<your label>/`.
- Several round-1 reviewers were cut off mid-work. Their scratch directories still hold probes and outputs: `R/agents/typed-actions`, `system-actions`, `pulse-time-growth`, `host-hub`, `xss-robustness`, `tests-audit`, `soll-e6-e10`, `skeptic-soll-e1`. You may reuse their scripts (copy them into your own directory first). Verify every result yourself.
- The machine has 4 CPUs shared by about ten reviewers: keep probes focused, no full test suite, no browser unless your task assigns the sandbox.

## 3. Results already established in round 1 (do not re-report; refer to them by id if relevant)

Finished round-1 results are JSON files in `R/results/` (`find_<dimension>.json`, `host_views.json`, `sollist_soll-e0-e5.json`, `sollist_soll-e1.json`). Main points:

- **D9 booking (R2, found three times):** an avoided trap is booked only when the confirmed arrival is a node of the rolling leg's authorized path (`src/v4/world.js:3355`). Arrival in the town instead of its hall, a place of the town, the road, or a two-leg plan (GO gate + GO hall) with one arrival leave the trap hidden and armed. [find_d9-traps F1]
- **D9/GPR2 smaller (R3, same on .270):** the stop holds only against the first reported arrival; minutes reported after the cut arrival are booked; `journey.continue` from inside a Dungeon rolls no trap. A failed hidden roll stays distinguishable for some step kinds (drop, intent.set, second GO), more than the acceptance report §9 says. [find_d9-traps F2-F5, find_quest-pay-travel F4/F7, find_secrecy-cards F3]
- **System take (R2):** "Aufheben"/`#take` takes at once a thing that lies beside a present non-trader person (fisherman's basket, the clerk's measuring stone, hosts' food). `takeBlocked` only knows traders (word list) and foes. [find_trade-consent F1]
- **Turn card (R2):** it is silent on refused arrivals, turn-ins and purchases (53 of 58 refused arrivals in the archive); it says "Reise unterbrochen: … nicht erreicht" while the reply streams and while the world reading is pending, then flips to "Ort: …". R3: "… – die Ankunft steht noch aus" beside the arrival; "nicht erreicht (jetzt in <part of the destination>)". [find_secrecy-cards F1/F5, find_quest-pay-travel F1-F3/F5]
- **Person cards (R2):** in a fight the distance on a foe's card is the pre-fight scene band, not the fight band. R3: "Angreifen…" on people the fight control cannot target; "Einladen" on hostile people's cards; party system lines say "null …" for unnamed people. [find_secrecy-cards F2/F4, find_trade-consent F3/F4]
- **Travel (R3):** known rooms are no `#go`/typed target from the gate or beyond the adjacent exits (4 of 1463 .270 targets lost); the same typed travel card sent on consecutive turns is a PULSE "repeat" (no draw); the combined way out to another true Dungeon is no gate step. R4: place names inside the synthetic English quote trigger the GO handler's word heuristics; mixed-mode words like "alone"/"sneak" are dropped. [find_travel-typed F1-F5, find_backcompat F3]
- **Places (R3):** a hidden Dungeon classification shows as "Zum Tor"/"Dungeon" (no archived case); a hand-chosen `.jpeg` background is never shown. [find_secrecy-places F1/F2]
- **Payment card (R3):** a system action (`#use`, `#drop`, `#unequip`, `#take`) closes an open payment card without a word. [find_trade-consent F2]
- **Host, observed in the browser (one reviewer, not yet re-verified):** a double click on a "…" control that asks again confirms it (contract given up 7 of 8 times); a double click on a tab hits a control inside the opened pane (companion removed from the party); the arrow keys on the tab row also trigger SillyTavern's swipe hotkey (a regenerate with model calls), and the accepted smoke hub272 does this itself while reporting "no call"; the newest turn card ends below the visible chat; two tab rows at a 1180 px window (SillyTavern's chat column is half the window); with a pane open 31-316 px of chat remain; each system action is echoed as a 31 px headline with the raw command. [host_views.json HV-01..HV-16]
- **Verified correct:** projection equals the full fold on every prefix of 17 archived chats (843 messages included) and under 23 kinds of revisions; failing prefixes are never continued; the turn path never reads the projection. Old campaigns fold identically on .270 and .275; free-text planner, narrator and extractor prompts are byte-identical for 4,183 archived turns. `#go`, typed travel choice and free text book identical events; mixed mode cannot rebind, drop or change a chosen travel; no fee or gate is passed without the player's step; trade, give quantities, payment card, invitation, claim payment and the coin ledger are correct; no secrecy leak in 8,681 differential comparisons of place surfaces and in 3,447 states of card surfaces; the six stage smokes re-run green in the browser.
