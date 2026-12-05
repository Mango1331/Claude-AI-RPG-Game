# Avereth OPT final comparison – evaluation rubric v3 (one run folder, one segment of turns)

v3 = v2 (movement attempts, outcome and error classes unchanged, so the numbers stay comparable) plus ONE normalized
issue list: every real-world problem exactly once, in exactly one category (no double counting of the same duplicate place
as duplicate + revisit + class 7, no person split counted at every later turn, place identity never mixed with person
identity).

You evaluate ONE segment (a range of player turns) of ONE natural OpenRouter long run of Avereth (a text RPG on
SillyTavern): a real LLM test player, a real planner (P), narrator (N) and extractor (X), and the engine (World) that books
what X reports. Judge the **actual play continuity**, not the number of refused deltas. You do not know which variant
produced the run, and you must not guess it; judge only what the files show.

Goal of the product: after every turn, the narration, the saved world (engine state) and the next scene fit together; the
story stays sensibly continuable. Acceptable: an occasionally misunderstood move, a plausible partial success, one extra
ordinary player turn, an understandable correction of the actual end state. Not acceptable: silent contradictions between
story and engine, NPCs/events at the wrong place, important place consequences lost without a traceable reason, the same
place created again, an unplayable continuation because narrator and engine assume different whereabouts.

## Sources (originals; read them, do not guess)
- `digest.md` / `digest.json` in the run folder (digest v2): per player turn the reply kind (`narrator`, or `system` for a
  creation/CLARIFY/payment/# command answer – a system reply is that turn's own answer), the player text, system panels,
  the planner's commands, the engine's action lines, the narrator's reply, engine lines the narrator wrote himself
  (`engine_lines_in_prose`), X's movement deltas (each arrive with `narrated`: its evidence verbatim in the prose or not)
  and receipt (`expected`), what the engine booked (scene.moved, place.created, entered), refused deltas
  (`delta.rejected` rule/class/why), `extract.applied` (moves, c_open diagnostics where present), corrections, the turn end
  (`end`), the place before → after (with parent chain), who is present after, the place count, the WHERE/TRAVEL/CORRECTIONS
  lines of the NEXT narrator request (what the narrator is told next), and the player's next observation.
- For detail: `chat.jsonl` (every message with its engine record), `chat-completions.jsonl`, `player.jsonl`, `report.md`.
- Read the turns BEFORE your segment as far as needed to know where Alaric is, who is with him and what places exist.

## What counts as a movement attempt
A player turn whose message tries to change Alaric's whereabouts (walk/go/enter/leave/follow/return/travel/explore to a
place, take a road, go up to something, step inside/outside, go with a companion, search for a merchant by walking), and a
turn where the player did not ask to move but the narrator moved him (an unrequested move: count it separately as
"unrequested"). Creation turns, pure speech, trading, combat actions without relocation are no movement attempts.
Also count a movement attempt the planner refused or turned into something else.

## Classify every movement attempt (exactly one outcome class, plus error classes if any)
Outcome classes:
1. Successful, consistent move (story, booked place and next narrator block agree).
2. Plausible partial success with consistent continuation (reached the door, not inside; stopped short; one extra normal
   turn needed) – consistent.
3. Refused move with an understandable turn end (the engine refused; the player line/correction/next WHERE says where he
   is, and the next narrator continues from there).
4. Silent contradiction between narration and engine (story has him somewhere else than the booked place, and nothing
   tells the player/narrator; or the next narrator block contradicts the story without a bridge).
Error classes:
5. X does not report the narrated arrival, or reports it wrong (wrong place, wrong id, wrong kind/parent, missing arrive).
6. The movement authority blocks a correctly reported arrival (story and X agree, the engine refuses for the end rule).
7. Duplicate place id or wrong merge of existing places (the same place created again under a new id; two different places
   merged; a place filed under a wrong parent, e.g. a far site inside a building).
8. NPC, item or event at the wrong place (booked with him though told elsewhere, or left behind though told with him; a
   known person shown at the reached place but not present in the engine afterwards, or present though told elsewhere).
9. Violation of a real mechanical protection (entered through a barred/closed way, a closed shop, Dungeon parts, combat).
10. Unplayable continuation or a technical repair needed (extractor failure, stuck turn, the player must work around a
    contradiction the game never resolves).
P. Planner error (P misreads the player: missing go, wrong target, an approach where he went in/out, a time limit read as
   a prerequisite); give a short reason.
N. Narrator error: an invented engine/status line, a mechanical result the engine block did not give, or narrating a move
   the engine block marked as not done.

Separate PRIMARY errors from DEPENDENT follow-on errors: one wrong arrival with five refused follow-on deltas is one
primary cause, not six. A dependent error names the turn of its primary cause (`depends_on`).

Severity: **severe** (the saved world contradicts the story and the next turn makes it worse), **medium** (a move fails but
the turn end explains the state and the story stays playable), **minor** (one extra normal turn, or a place described
differently but filed correctly).

## Follow-up turns and propagation
After every notable move (refused, partial, odd booking, new place, revisit), read the next one to three turns: does the
narrator continue from the booked place, do people/creatures stay where they belong, does a later turn reveal that an
apparently successful booking damaged the story (a duplicate place, a wrong parent, someone stranded)? Note how many turns
an error kept affecting play (`affects_turns`).

## Identity checks (central risk)
For every return to a known place: same id or a new one? For every new place: genuinely new, or a duplicate of a known
place under another name? Check the place book growth (places count, created ids with parents). Flag far places filed
under the current building (wrong parent).

## People (NPC presence and continuity)
For each known person who matters in the segment (companions, shopkeepers, the Guild clerk, quest givers): is the person
where the story has them after each move (with him when told with him, left behind when told so, present at their shop
when the story shows them there)? Record each contradiction once with its turn and whether it was primary.

## Loops and spent turns
Count turns spent in CLARIFY/payment/trade loops (system replies asking back, repeated attempts at the same purchase) and
other turns lost without story progress, with their turns. They are documented, not punished as movement errors.

## Normalized issues (v3)
Besides the movement attempts, list every distinct problem that matters for play continuity ONCE in `issues`, with its
first turn and all turns it kept affecting (dependent consequences stay inside the issue, never as issues of their own).
Exactly one category:
- PLACE_DUPLICATE – the same real place gets a second id (a known place created again under another name or parent);
- PLACE_MERGE – two different places booked as one id;
- PLACE_GEOGRAPHY – a place filed under a wrong parent / far from where the story has it (no second id involved);
- QUEST_PLACE – a quest's or a population's place loses its identity so quest/population effects fail;
- SEEN_NOT_REACHED – booked as arrived where he only saw or was told of a place;
- ARRIVAL_LOST – the story moved him, nothing or the wrong place was booked (not a refusal by a rule);
- BLOCKED_MOVE – a correctly reported arrival refused by an engine rule;
- PERSON_DUPLICATE – one person gets a second id; PERSON_ABSENT – shown present in the story, not present in the engine;
  PERSON_STRAY – present in the engine but not in the story, or left behind / carried along wrongly; COMPANION_LOST – a
  companion travelling with him is lost from the scene or the party;
- NARRATOR_INVENTION – the narrator invents results, moves or engine lines; PLANNER_MISREAD – P misreads the player;
- CLOCK_DRIFT – story time and engine time part; LOOP – purchase/payment/clarify loops; TECHNICAL – schema/JSON/crash;
- OTHER.
Fields: `{id (seg-local, e.g. "S1-3"), first_turn, turns_affected:[...], category, mechanism (one sentence: which
delta/command/engine rule, with ids), component (P|N|X|ENGINE:<rule>|BOARD|combination), severity (severe|medium|minor),
persistent (true if the damage lasted >10 turns or to the end of what you read), extra_turns (turns the player spent on
it), evidence (ids, quotes)}`. An issue that started before your segment and still affects it: list it with its real
first turn and `"carried": true` (the run-level consolidation merges it).

## Output
Return JSON with:
- `issues`: the normalized issue list above;
- `run`, `segment` (first-last turn), `turns_in_segment`;
- `movement_attempts`: array of `{turn, player_intent (short), planner (short), narrated (short), x_report (short),
  booked (short), outcome_class (1-4), error_classes: [5..10, "P", "N"], primary (true/false), depends_on (turn or null),
  severity ("severe"|"medium"|"minor"|null), extra_turns_needed (0..n), affects_turns (0..n), follow_up (what the next
  1-3 turns show), evidence (exact quotes/ids)}`;
- `unrequested_moves`: same shape;
- `other_errors`: errors outside movement attempts that matter for continuity (N lines, people, items), same shape;
- `identity`: `{revisits:[{turn, place, same_id:true/false, note}], duplicates:[...], wrong_parent:[...], merges:[...]}`;
- `people`: `[{turn, person, issue, primary, severity}]`;
- `loops`: `{turns:[...], kinds:{clarify:n, payment:n, trade:n, other:n}, note}`;
- `summary`: counts per outcome class, per primary error class, severity counts, extra turns, a 4–6 sentence verdict on
  continuity in this segment (where is the game at the end of the segment: sensibly continuable or damaged, and why), and
  the 2 most instructive turns with reasons.
Be exact: cite turn numbers, ids and short quotes. Do not speculate beyond the files.
