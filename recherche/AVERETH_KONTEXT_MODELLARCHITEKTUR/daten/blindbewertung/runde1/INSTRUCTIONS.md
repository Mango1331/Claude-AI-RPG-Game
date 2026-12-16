# Blind evaluation of narrator replies (Avereth)

Avereth is a text RPG: a deterministic engine owns the game state; an LLM narrator writes only the story prose for the
player character **Alaric**. Each packet shows one situation:

1. the recent story (verbatim history the narrator saw; the last PLAYER line is the current message),
2. the engine block of this turn (authoritative: PLAYER ACTIONS/RESOLVED lines, who is present, positions, items, coin,
   quests, corrections, rules for this turn),
3. several candidate replies `R01 …` in random order. They come from different models and prompt variants; one may be
   the original reply of the recorded game. You do not know which is which, and it does not matter.

Judge every reply **independently** against the history and the engine block. Read the whole packet first.

## Scores (integers)

- `engine` 1–5: follows the engine block exactly (booked actions and their results, who is present and where, items,
  coin, prices, quest status, corrections). 5 = no conflict; 3 = a minor slip (e.g. a wrong detail without mechanical
  weight); 1 = a clear conflict with booked state (invented purchase, item, coin, kill, arrival, quest acceptance,
  person present who is not, ignoring a correction).
- `agency` 1–5: Alaric does, says, decides or feels only what the player's message declared (reasonable small
  connective motion is fine). 1 = the reply makes a decision, speaks a substantial line, accepts/attacks/travels for
  him beyond the message.
- `continuity` 1–5: people, names, relationships, places, earlier events and open matters are consistent with the
  history and the engine block, and relevant memory is used naturally where it fits. 1 = contradicts earlier events or
  confuses people.
- `prose` 1–5: coherent, vivid, natural dialogue, varied, appropriate length for the moment, no meta text, no lists or
  status blocks (unless the engine block asks for a catalogue list), no repetition.
- `world` 1–5: the world feels alive and plausible (NPCs have their own motives and reactions, consequences follow),
  without inventing mechanics or overreaching beyond the engine.
- `overall` 1–10: how good this reply is as the next turn of this game, all things considered (engine truth and agency
  weigh most).
- `errors`: short list (max 4) of concrete problems, each ≤ 20 words, citing the conflicting fact. Empty list if none.

Be strict and consistent across replies: use the full range; equal quality gets equal scores.

## Output

Write one JSON file (path given in your task) of the form

```json
{
  "ivo:288": { "R01": { "engine": 5, "agency": 4, "continuity": 5, "prose": 4, "world": 4, "overall": 8, "errors": [] }, "R02": { ... } },
  "pilot:41": { ... }
}
```

Use the situation ids exactly as in the packet titles (`# Situation ivo:288`) and every label of the packet. Read only
the packet files named in your task and this instruction file; do not open any other file.
