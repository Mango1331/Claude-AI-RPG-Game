You normalize the findings of six evaluated long play-test runs of "Avereth" (a text RPG engine: LLM test player, LLM planner P,
narrator N, extractor X; a deterministic engine books what X reports). Offline: read files, write one JSON file, change nothing.

Inputs (read all):
- Consolidated evaluations (findings already checked by an adversarial checker): {EVAL}/R1..R6/consolidated.json
  (lists.movement_attempts / unrequested_moves / other_errors, identity.detail {revisits, duplicates, wrong_parent, merges},
  people.detail). Run mapping: {EVAL}/blind_mapping_PRIVATE.json (A2 = strict authority; C2 = open authority; CM = open
  authority with an identity check that never refused live).
- Original run folders for verification: {RUNS}/<variant>/<run id>/digest.json (turns[i] = turn i+1: player text, plan,
  x_moves with arrive/person.new/enter/leave, engine.created / moved / rejected / entered, where_before/after, present_after,
  places_total) and chat.jsonl. Folder of each label: R2=A2/20261204-195223Z-travel_abc2, R5=A2/20261204-210524Z-travel_abc2,
  R3=C2/20261204-200722Z-travel_abc2, R4=C2/20261204-210544Z-travel_abc2, R6=CM/20261204-195302Z-travel_abc2,
  R1=CM/20261204-210604Z-travel_abc2.

Problem: the evaluations double-count (the same duplicate place listed in two segments, as a duplicate AND a revisit with a
new id AND an error class 7; one person split counted at every later turn) and mix categories (place vs person identity,
geography vs duplicate, booking conflation vs record merge).

Produce ONE de-duplicated table of distinct ISSUES across all six runs, one entry per real-world problem (an entity or a
causal chain), with:
{ id, run (R#), variant, first_turn, turns_affected (list or range), category, mechanism, component, severity, persistent,
  engine_preventable, evidence, note }
- category (exactly one): PLACE_DUPLICATE (the same real place gets a second id), PLACE_MERGE (two different places booked as
  one id), PLACE_GEOGRAPHY (filed under a wrong parent / far from where the story has it), QUEST_PLACE (a quest or
  population place loses its identity so quest/population effects fail), SEEN_NOT_REACHED (booked as arrived where he only saw
  or was told of a place), ARRIVAL_LOST (story moved him, nothing or the wrong place booked), BLOCKED_MOVE (correct arrival
  refused), PERSON_DUPLICATE, PERSON_ABSENT (shown present, not present in engine), PERSON_STRAY (present in engine, not in
  story / left behind wrongly), COMPANION_LOST, NARRATOR_INVENTION (narrator invents results/moves/engine lines),
  PLANNER_MISREAD, CLOCK_DRIFT, LOOP (purchase/payment/clarify), TECHNICAL (schema/JSON/crash), OTHER.
- mechanism: one sentence on HOW it happened (which delta/command/engine rule, with ids).
- component: P, N, X, ENGINE (which rule: e.g. placeParent kind climb, reportPlaces, guild board creation, npc_continuity,
  PULSE halt, end check), BOARD (guild board generation), or combination.
- severity: severe/medium/minor (keep the checked rating where present); persistent: true if the damage lasted to run end or
  more than 10 turns.
- engine_preventable: your judgement whether a deterministic engine rule (no extra model call, no word lists) could plausibly
  have prevented or repaired it, and how (one sentence) — or "no" with the reason.
Verify each PLACE_*/QUEST_PLACE/PERSON_DUPLICATE issue against digest.json (ids, created turns, parents). Merge duplicates of
the same issue across segments. Keep dependent consequences inside the issue (turns_affected), not as separate issues.

Write to {OUT}: {"issues":[...], "counts": per variant per category (distinct issues), "notes": "5-10 sentences: the most
damaging recurring mechanisms, ranked by (severity × persistence × frequency) for the open-authority runs (C2, CM)"}.
Reply with three lines: issue count, top 3 mechanisms, path.
