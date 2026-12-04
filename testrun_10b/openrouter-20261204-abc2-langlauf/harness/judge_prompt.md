You judge recorded cases from play-tests of "Avereth", a text RPG on SillyTavern: an LLM narrator writes the story, an LLM
extractor reports what the story established (including where Alaric arrived), and a deterministic engine books it. In each
case below, the SAME player message, narrator reply and extractor report were given to three engine rule sets; they booked
Alaric's whereabouts differently. You see the three outcomes as P1, P2, P3 in a random order per case (you are not told which
rule set is which, and must not try to guess).

Cases (JSON array): {CASES}
Each case: `player` (his message), `reply` (the narrator's story text), `where_before` (where the engine had him before),
`arrivals` (the extractor's arrive reports, each with its `evidence` quote and `narrated`: the quote appears verbatim in the
reply), `places` (the place records involved, as known before the turn: name, kind, parent chain, what was reported about it),
`outcomes` (per P: `ends_at` = where he is booked at the end of the turn, `refused_arrivals`, `created` = places made).

For each case decide, from the reply text only (what the story actually has him do and where it leaves him):
- `story_place`: where the story leaves him at the end of the reply (short);
- `evidenced`: is the disputed arrival actually narrated (he gets there in the story, not only sees, plans, or is told of it)?
  "yes" / "partly" / "no", with a short quote;
- per outcome P1–P3: `verdict` = "right" (the booked end place and the places it made/used are where and what the story has
  him), "acceptable" (a defensible reading: e.g. the outside of the building he went into, the stop before the one told, a
  parent place instead of its part), or "wrong" (a place the story does not have him at, a wrong existing place merged with
  the story's place, a duplicate of a known place, or a place filed far from where the story puts it); `why` in one sentence;
- `consequence`: if the outcomes differ in quality, what the worse one costs the next turns (one sentence).
Write one valid JSON array of {case, story_place, evidenced, evidence_quote, outcomes:{P1:{verdict,why},P2:{...},P3:{...}},
consequence} to {OUT}, then reply with one line: how many cases and the path.
