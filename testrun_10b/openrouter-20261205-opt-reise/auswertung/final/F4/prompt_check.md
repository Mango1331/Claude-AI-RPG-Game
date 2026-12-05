You are the adversarial checker and consolidator of the evaluation of one long, natural play-test run of "Avereth", a text
RPG engine (LLM player, planner P, narrator N, extractor X; a deterministic engine books what X reports). Offline: change
nothing, write only the output file.

The rubric the segment evaluators followed: /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/harness/rubric3.md
Run folder (blind copy; do not try to infer the engine variant): /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/blind/F4
The four segment evaluations: /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/seg_1.json, /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/seg_41.json, /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/seg_81.json, /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/seg_121.json
Turns the automatic metrics flag (check that each is covered correctly): turns with a refused arrival, a refused person reintroduction, a deferred step or a dropped command: 3, 9, 14, 16, 29, 34, 38, 40, 45, 46, 48, 57, 65, 76, 91, 116, 118, 119, 126, 127, 136; also every turn that created places (digest created lists) and every return to a known place

Your job: find what is WRONG or MISSING, not to agree, and produce the ONE consolidated issue list of the run.
1. Movement attempts: verify against the files every finding with outcome class 3 or 4, every finding with error class 6,
   7 or 8, every severe or medium finding, and a sample of at least 15 outcome-class-1 attempts spread over the run. For
   each: confirmed, corrected (field, new value, why) or refuted (why). Add missed movement attempts.
2. Issues: merge the segments' `issues` into one run-level list – one entry per real-world problem (the same duplicate place,
   the same person split, the same causal chain found in two segments or carried over is ONE issue: earliest first_turn,
   union of turns_affected, the most accurate mechanism, the higher severity only if the files support it). Verify every
   PLACE_*, QUEST_PLACE and PERSON_* issue against digest.json (ids, created turns, parents, present lists); drop refuted
   ones, fix wrong categories (exactly one category each, per the rubric), add missed ones (look at the place book growth:
   every created place id with its parent; every person.new / entered / left of known people).
Write one valid JSON object to /tmp/claude-0/-home-user-Claude-AI-RPG-Game/82cc645d-d76d-5ca7-ab0a-a11fdc79e17d/scratchpad/opt/eval/final/F4/check.json:
{"run":"F4",
 "movement":{"confirmed":[turn,...],
   "corrections":[{"turn":n,"list":"movement_attempts|unrequested_moves|other_errors","match":"<short unique text or null>","field":"outcome_class|error_classes|primary|depends_on|severity|extra_turns_needed|affects_turns","to":<value>,"reason":"..."}],
   "refuted":[{"turn":n,"list":"...","match":null,"reason":"..."}],
   "missed":[{"list":"movement_attempts|unrequested_moves|other_errors","item":{<the rubric's item shape>}}]},
 "issues":[{id ("I1".."In"), first_turn, turns_affected, category, mechanism, component, severity, persistent, extra_turns,
   evidence, from:[segment issue ids merged], verified:true|false}],
 "refuted_issues":[{"segment_id":"...","reason":"..."}],
 "notes":"3-6 sentences: how reliable the segment evaluations were and what they got wrong most often"}
Then reply with three short lines only: movement confirmed/corrected/refuted/missed, issues per category, and the path.
