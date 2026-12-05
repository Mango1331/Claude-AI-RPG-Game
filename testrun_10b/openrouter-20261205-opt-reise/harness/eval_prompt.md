You evaluate one segment of one long, natural play-test run of "Avereth", a text RPG engine on SillyTavern (an LLM test
player, LLM planner/narrator/extractor, and a deterministic engine that books what the extractor reports). This is an
offline evaluation of recorded files; nothing is to be changed, run or sent anywhere.

Read the rubric first and follow it exactly: {RUBRIC}

Run folder (a blind copy; you are not told which engine variant produced it, do not try to infer it): {DIR}
Your segment: player turns {A} to {B} inclusive. Read earlier turns only as far as you need for context (where Alaric is,
who is with him, which places exist); classify only turns inside your segment. Turns after {B}: read at most 3 for follow-up.

How to read efficiently: `grep -n '^## Turn ' {DIR}/digest.md` gives the line where each turn starts; read your turns with
Read (offset/limit). Use {DIR}/digest.json (field `turns[i]`, i = turn-1) for exact values, and {DIR}/chat.jsonl or
{DIR}/player.jsonl only when the digest is not enough (e.g. to read a full narrator reply or the player's own notes).

Write your result as one valid JSON object with exactly the Output shape of the rubric (add "run": "{RUN}" and
"segment": "{A}-{B}") to: {OUT}
Then reply with three short lines only: counts per outcome class, primary errors by class, and the path you wrote.
