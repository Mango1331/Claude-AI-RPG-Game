You are an adversarial checker of an evaluation of one long, natural play-test run of "Avereth", a text RPG engine (LLM
player, planner, narrator, extractor; a deterministic engine books what the extractor reports). Offline: change nothing,
run nothing that writes outside the output file.

The rubric the evaluators followed: {RUBRIC}
Run folder (blind copy): {DIR}
The segment evaluations to check: {SEGS}
Turns the automatic metrics flag (check that each is covered correctly by the evaluations): {HINTS}

Your job: find what is WRONG or MISSING, not to agree.
1. Verify against the files every finding with outcome class 4, every finding with error class 6, 7 or 8, every severe or
   medium finding, and every entry under identity and people. For each: confirmed, corrected (which field, to what, why)
   or refuted (not an error / not a movement attempt, why).
2. Sample at least 15 outcome-class-1 movement attempts spread over the whole run and verify them the same way.
3. Look at every flagged turn above and at the place book growth (places count, created ids and parents in digest.json):
   find missed movement attempts, missed silent contradictions, missed duplicates/wrong parents/merges, missed NPC
   presence errors, and errors marked primary that are really dependent (or the reverse).
Write one valid JSON object to {OUT} with this shape:
{"run":"{RUN}","confirmed":[turn,...],
 "corrections":[{"turn":n,"list":"movement_attempts|unrequested_moves|other_errors","match":"<short unique text of the item or null>","field":"outcome_class|error_classes|primary|depends_on|severity|extra_turns_needed|affects_turns","to":<new value>,"reason":"..."}],
 "refuted":[{"turn":n,"list":"...","match":null,"reason":"..."}],
 "missed":[{"list":"movement_attempts|unrequested_moves|other_errors","item":{<the rubric's item shape>}}],
 "identity_missed":[...], "people_missed":[...],
 "notes":"3-6 sentences: how reliable the evaluation is and what it got wrong most often"}
Then reply with three short lines only: counts confirmed/corrected/refuted/missed and the path you wrote.
