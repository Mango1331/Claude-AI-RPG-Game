You evaluate one segment of one long, natural play-test run of "Avereth", a text RPG engine on SillyTavern (an LLM test
player, LLM planner/narrator/extractor, and a deterministic engine that books what the extractor reports). This is an
offline evaluation of recorded files; nothing is to be changed, run or sent anywhere.

Read the rubric first and follow it exactly: /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/harness/rubric3.md

Run folder (a blind copy; you are not told which engine variant produced it, do not try to infer it): /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4
Your segment: player turns 121 to 160 inclusive. Read earlier turns only as far as you need for context (where Alaric is,
who is with him, which places exist); classify only turns inside your segment. Turns after 160: read at most 3 for follow-up.

How to read efficiently: `grep -n '^## Turn ' /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4/digest.md` gives the line where each turn starts; read your turns with
Read (offset/limit). Use /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4/digest.json (field `turns[i]`, i = turn-1) for exact values, and /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4/chat.jsonl or
/tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4/player.jsonl only when the digest is not enough (e.g. to read a full narrator reply or the player's own notes).

Write your result as one valid JSON object with exactly the Output shape of the rubric (add "run": "F4" and
"segment": "121-160") to: /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/seg_121.json
Then reply with three short lines only: counts per outcome class, issues per category, and the path you wrote.
