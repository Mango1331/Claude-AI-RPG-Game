# A/B/C travel comparison – evaluation rubric (one run folder)

You evaluate ONE natural OpenRouter run of Avereth (a text RPG on SillyTavern): a real LLM test player, a real planner (P),
narrator (N) and extractor (X), and the engine (World) that books what X reports. Judge the **actual play continuity**,
not the number of refused deltas.

Goal of the product: after every turn, the narration, the saved world (engine state) and the next scene fit together; the
story stays sensibly continuable. Acceptable: an occasionally misunderstood move, a plausible partial success, one extra
ordinary player turn, an understandable correction of the actual end state. Not acceptable: silent contradictions between
story and engine, NPCs/events at the wrong place, important place consequences lost without a traceable reason, the same
place created again, an unplayable continuation because narrator and engine assume different whereabouts.

## Sources (originals; read them, do not guess)
- `digest.md` / `digest.json` in the run folder: per player turn the player text, the planner's commands, the engine's
  action lines, the narrator's reply, X's movement deltas and receipt (`expected`), what the engine booked (scene.moved,
  place.created, entered), refused deltas (`delta.rejected` rule/class/why), corrections, the turn end (`end`), the place
  before → after (with parent chain), who is present after, the place count, the WHERE/TRAVEL lines of the NEXT narrator
  request (what the narrator is told next), and the player's next observation.
- For detail: `chat.jsonl` (every message with its engine record), `chat-completions.jsonl` (every real request/response),
  `player.jsonl` (the test player's decisions and observations), `report.md`, `run.json`.

## What counts as a movement attempt
A player turn whose message tries to change Alaric's whereabouts (walk/go/enter/leave/follow/return/travel/explore to a
place, take a road, go up to something, step inside/outside, go with a companion, search for a merchant by walking), and a
turn where the player did not ask to move but the narrator moved him (an unrequested move: count it separately as
"unrequested"). Creation turns, pure speech, trading, combat actions without relocation are no movement attempts.
Also count a movement attempt the planner refused or turned into something else.

## Classify every movement attempt (exactly one outcome class, plus primary error class if any)
Outcome classes:
1. Successful, consistent move (story, booked place and next narrator block agree).
2. Plausible partial success with consistent continuation (e.g. reached the door, not inside; stopped short; one extra
   normal turn needed) – consistent.
3. Refused move with an understandable turn end (the engine refused; the player line/correction/next WHERE says where he is,
   and the next narrator continues from there).
4. Silent contradiction between narration and engine (story has him somewhere else than the booked place, and nothing tells
   the player/narrator; or the next narrator block contradicts the story without a bridge).
Error classes (primary cause; add only if an error occurred):
5. X does not report the narrated arrival, or reports it wrong (wrong place, wrong kind/parent, missing arrive).
6. The movement authority blocks a correctly reported arrival (the story and X agree, the engine refuses for the end rule).
7. Duplicate place id or wrong merge of existing places (the same place created again under a new id; two different places
   merged; a place filed under a wrong parent, e.g. a far site inside a building).
8. NPC, item or event at the wrong place (booked with him though told elsewhere, or left behind though told with him).
9. Violation of a real mechanical protection (entered through a barred/closed way, a closed shop, Dungeon parts, combat).
10. Unplayable continuation or a technical repair needed (extractor failure, stuck turn, the player must work around a
    contradiction the game never resolves).
Also note planner errors (P misreads the player: missing go, wrong target) as "P" with a short reason.

Separate PRIMARY errors from DEPENDENT follow-on errors: one wrong arrival with five refused follow-on deltas is one primary
cause, not six.

Severity of each error: **severe** (the saved world contradicts the story and the next turn makes it worse), **medium** (a move
fails but the turn end explains the state and the story stays playable), **minor** (one extra normal turn, or a place
described differently but filed correctly).

## Follow-up turns
After every notable move (refused, partial, odd booking, new place, revisit), read at least the next one or two turns: does
the narrator continue from the booked place, do people/creatures stay where they belong, does a later turn reveal that an
apparently successful booking damaged the story (e.g. a duplicate place, a wrong parent, someone stranded)?

## Identity checks (central risk)
For every return to a known place: same id or a new one? For every new place: genuinely new, or a duplicate of a known
place under another name? Check the place book growth (places count, created ids with parents). Flag far places filed
under the current building (wrong parent).

## Output
Return JSON with:
- `run`: folder name; `variant`: as given; `turns_total`; `movement_attempts`: array of
  `{turn, player_intent (short), planner (short), narrated (short), x_report (short), booked (short), outcome_class (1-4),
  error_classes: [5..10 or "P"], primary (true/false), depends_on (turn or null), severity ("severe"|"medium"|"minor"|null),
  extra_turns_needed (0..n), follow_up (what the next 1-2 turns show), evidence (exact quotes/ids)}`;
- `unrequested_moves`: same shape;
- `identity`: `{revisits:[{turn, place, same_id:true/false, note}], duplicates:[...], wrong_parent:[...], merges:[...]}`;
- `summary`: counts per outcome class, per primary error class, severity counts, extra turns, a 5–8 sentence verdict on
  continuity over the whole run, and the 3 most instructive turns with reasons.
Be exact: cite turn numbers, ids and short quotes. Do not speculate beyond the files.
