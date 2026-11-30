import sys, json, os
sys.path.insert(0, os.path.dirname(__file__))
import rows_a, rows_b, rows_c
from collections import Counter
rows = rows_a.rows
R = '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275'
PART = 'soll-e1: stage E1 (build .271) – travel UI "Wege & Ziele", #go, combined way out, stealth switch, "Kampf beginnen" (R1), User20 R3a–c, D9 with GPR1 and GPR2'
c = Counter(r['status'] for r in rows)
SUMMARY = (
    f'Stage E1 is implemented almost completely. Of {len(rows)} requirements (12 decisions including the canon text, 48 plan rules and stage-sheet points, 46 matrix cases) '
    f'{c["vollstaendig"]} are complete, {c["sinnvolle_abweichung"]} are sensible deviations, {c["teilweise"]} are partial, {c["fehlerhaft"]} is faulty and {c["zurueckgestellt"]} belongs to a later stage (UI-R6, turn card). '
    'The travel panel, `#go` on the shared target set, the typed choice without a planner call, the mixed mode with the host rewrite, the stealth switch, "Kampf beginnen" and R3a–c hold, also at the levels the suite leaves out and I played myself (cases 2–8, 16, 30, 31, 39, 41, 43). '
    'Two things are not as the plan and the canon say, both in the D9 trap logic of src/v4/world.js. '
    '(1) Faulty: an avoided trap is booked only when the confirmed arrival is a node of the path the GO was authorized with (world.js:3355-3360), not when the known way to the arrival contains the trap room (Fachplan §4.4). '
    'Booked: arrival in the trap room, in a later room, at the gate, directly at the destination. Not booked: an arrival in the town before the hall, a stop on the road, the hall after the town was reported first, and a trap an earlier GO of the message rolled as its destination when the reply reports only the later arrival. '
    'On the User20 fixture with the archived M50 prose and the report part 3, town, hall the contract is completed and paid while the trap stays hidden and armed; two turns later it rolls again and costs 8 HP. '
    '(2) Partial: the stop of a trap that catches him holds only against the first reported arrival beyond it (world.js:2903). A report that names the stop room and then the hall, or the town and then the hall, moves him to the hall with all 95 minutes; later commands stay refused, so there is no payout. This is the same on .270 (no regression) and needs a narrator that tells on past the stop. '
    'The acceptance evidence is thinner than the matrix says: cases 3, 4, 8 and 34 have no UI-1 test, four test titles name cases the body does not play (7, 23, 30, 41), and nine cases marked P and Z are checked at P only. '
    'Smaller points: two product commits instead of the planned seven rollback points, src/ui/view/components.js came with E2, firstStop is left as a dead export, no patch note in the engine docs. '
    'Suggested categories for the two findings: (1) R2, because the binding canon sentence and the product disagree and the state falls behind the story; (2) R3, because it depends on the narrator and is unchanged from .270. '
    f'Evidence: every row says read or run. My probes are in {R}/agents/soll-e1/probes (in the rows written as R/agents/soll-e1/probes/…, with R = {R}); they ran in the private copy {R}/agents/soll-e1/engine, and two of them read R/p270 and R/p275 without writing. '
    'I ran no browser: the host cases rest on the code and on the travel271 and people275 runs of this review session (53/53 and 48/48 on d853050e), which are not mine. Suite and replay numbers are the baseline logs, not my runs.'
)
CONCEPT = (
    'The operating concept of the plan works as built. One read-only target source feeds the panel, `#go` and the typed choice; the GO handler stays the only authority and checks every choice again. '
    'In every situation I played, #go, the typed choice and a planned free text book the same events and draw the same PULSE: town, overland with the window closed and open, the way back, a place known by report, gate, entry, next part, the combined way out with no trap, an avoided trap and a trap that catches him, and with a follower. The typed choice makes no planner call. '
    'In the mixed mode the planner can neither change the destination nor add gate, entry or stealth: a changed destination is refused, added fields are dropped. The stealth label by kind of step is unambiguous in every group. The read-only source reveals no hidden trap or bar; known bars, creatures left behind, a seal and a closed gate are shown with their reason.\n\n'
    'Where the implementer improved on the plan: (a) later steps after a fixed stop are refused outright (GPR2) instead of being kept as conditionals with an added sentence, which removes the contradictory lines at their source; '
    '(b) hidden features are removed from the view the options are computed on (playerView), so case 38 holds by construction and not by a check per option; '
    '(c) the host-guided table (hostGuided, ignored fields) is one place and was reused by E8 without new code in the runtime; '
    '(d) the command quote of a choice is plain English ("I leave the dungeon and go on to …"), the German label stays on the button; '
    '(e) "Weiter nach …" is a GO with its target instead of a journey.continue that would ask "continue which?"; '
    '(f) the refusal "walk stopped" is not shown to the player before the reply reaches the trap (added in the .275 review).\n\n'
    'Where the plan turned out wrong or impractical: '
    '(1) Source 1 of the combined way out, scene.approaching, is not "the goal of the running journey". The engine sets it only for a true Dungeon a journey stopped short of and clears it on the next move; in 852 archived states it is set 3 times and never inside a Dungeon. The journey\'s goal arrives through source 2 (the goal "reach X"), so the group works, but the first source is dead weight and its description misleads. '
    '(2) The journey.continue button of §3.6 has no place in current play: no archived story state of 787 offers it, because the stored journeys it stands for (escort, delivery) are dormant under ruleset 2. Where it does appear it cannot say which journey it means. '
    '(3) Case 8 expects "approaching stays" after a detour; the engine drops it on the return to the way (state.js:169), for every input way. '
    '(4) The plan\'s booking rule for an avoided trap (the known way to the confirmed arrival contains the trap room) was right, and it is the test viaStop already uses for a trap that catches him; the implementation replaced it by an index lookup on the authorized path and thereby lost the arrivals that are not nodes of that path. The plan did not say what "confirmed passage" means when a reply reports several arrivals; in natural chats 86 of 1621 replies with an arrival book two or more, 38 of them a town and then a place in it. '
    '(5) Neither the plan nor GPR2 considered that a reply can report the stop room and then go on: the stop was specified for commands and for one redirected arrival. As long as a later arrive delta is accepted, the "mechanical" stop depends on how the extractor reports. '
    '(6) Inside a Dungeon the typed way reaches only adjacent rooms, the exit and the way out. Walking back in to a known room three parts away is three turns by the panel and one GO by free text, and at the gate `#go` no longer takes the room he just left (2 of 273 ids that .270 accepted). For a tool meant to save waiting time this is the one place where the typed way is slower than typing. '
    '(7) The matrix levels P, Z and H were not carried through case by case, and the plan had no rule that a test title may only name a case it plays; the result is a 28-of-28 claim in the M1 report that covers less than it reads. '
    '(8) Case 35 still expects cmd.expired for the later steps; with GPR2 they are refused at authorization. The matrix was not updated after GPR2.'
)
import re
def curly(t): return re.sub(r'"([^"]*)"', '\u201c\\1\u201d', t)
for r in rows:
    for k in ('requirement', 'evidence', 'deviation', 'note'): r[k] = curly(r[k])
SUMMARY, CONCEPT, PART = curly(SUMMARY), curly(CONCEPT), curly(PART)
for t in [SUMMARY, CONCEPT, PART] + [r[k] for r in rows for k in r]:
    assert '"' not in t and '\\' not in t, t
out = dict(part=PART, summary=SUMMARY, rows=rows, concept_assessment=CONCEPT)
os.makedirs(f'{R}/results', exist_ok=True)
with open(f'{R}/results/sollist_soll-e1.json', 'w', encoding='utf-8') as f: json.dump(out, f, ensure_ascii=False, indent=1)
with open(os.path.join(os.path.dirname(__file__), 'structured.json'), 'w', encoding='utf-8') as f: json.dump(out, f, ensure_ascii=False)

def cell(t): return str(t).replace('|', '\\|').replace('\n', ' ')
def table(sel):
    lines = ['| Item | Status | Binding | Requirement | Evidence (file:line on d853050e; test; read or run) | Deviation | Note |', '|---|---|---|---|---|---|---|']
    for r in sel: lines.append('| ' + ' | '.join(cell(r[k]) for k in ['item', 'status', 'binding', 'requirement', 'evidence', 'deviation', 'note']) + ' |')
    return '\n'.join(lines)
dec = [r for r in rows if r['item'].split()[0] in ('D4', 'D7', 'D8', 'D9', 'D10', 'D11', 'F1', 'F5', 'GPR1', 'GPR2', 'GPR3', 'Canon')]
cases = [r for r in rows if r['item'].startswith('case ')]
fach = [r for r in rows if r['item'].startswith('Fachplan')]
rest = [r for r in rows if r not in dec and r not in cases and r not in fach]
open_rows = [r for r in rows if r['status'] not in ('vollstaendig',)]
md = []
md.append('# Target/actual matrix, part soll-e1: stage E1 (build .271) on d853050e\n')
md.append(f'`R` = `{R}`. Product lines refer to `R/p275/avereth-engine`, tests to `R/head/avereth-engine/tests`. Probes: `R/agents/soll-e1/probes/`, run in the private copy `R/agents/soll-e1/engine`.\n')
md.append('## Summary\n\n' + SUMMARY + '\n')
md.append('Status counts: ' + ', '.join(f'{k} {v}' for k, v in c.most_common()) + '.\n')
md.append('## Rows that are not complete\n\n' + table(open_rows) + '\n')
md.append('## Decisions and canon\n\n' + table(dec) + '\n')
md.append('## Rules of the Fachplan (§2–§6)\n\n' + table(fach) + '\n')
md.append('## Abnahmeplan UI-R1…R6, Masterplan and stage sheet E1\n\n' + table(rest) + '\n')
md.append('## Acceptance matrix, cases 1–46\n\n' + table(cases) + '\n')
md.append('## Concept assessment\n\n' + CONCEPT + '\n')
md.append('## Probes (all in `R/agents/soll-e1/probes/`)\n')
probes = [
 ('probe_red_green.mjs <engine dir>', 'User20 M48–M50 with the archived answers; red on R/p270, green on R/p275.'),
 ('probe_passedon.mjs', 'Booking of the avoided trap for seven confirmed-arrival patterns; plan rule against implemented rule (differs in B, C, D, F).'),
 ('probe_passedon_consequence.mjs', 'The unbooked trap rolls again two turns later and hurts him.'),
 ('probe_gpr1.mjs', 'Several traps of one room, cross before enter, nothing behind the stop, the same trap in two GOs of a message.'),
 ('probe_stop_bypass.mjs <engine dir>', 'A report that names the stop room and then a place beyond it moves him past the stop; on R/p275 and R/p270.'),
 ('probe_stop_bypass_time.mjs', 'The same with the archived prose and minutes: 95 min booked, no past_stop.'),
 ('probe_cases_30_31_43.mjs', 'The combined way out as one GO in three input ways: no trap, avoided trap, trap that catches him; lines and PULSE.'),
 ('probe_cases_3_4_misc.mjs', 'Cases 3, 4, 21; the mixed mode through the runtime (18, 19, 20, 40, 44, changed destination, added fields); R3c rule 3.'),
 ('probe_cases_2_5_6_Z.mjs', 'Typed overland choice as a full turn: window closed and open, stop on the road, continuation.'),
 ('probe_case7.mjs, probe_case7c.mjs, probe_case7d.mjs, probe_continue.mjs', 'The GO "Weiter nach" against journey.continue; the journey.continue button with one and with two continuations; its absence in archived play.'),
 ('probe_case8.mjs, probe_approaching.mjs', 'Detour and "Zurück zum Weg"; where scene.approaching occurs.'),
 ('probe_case15.mjs, probe_case41.mjs', 'Followers overland and on the combined way out.'),
 ('probe_case16_Z.mjs', 'Typed stealth travel as a full turn, both scopes.'),
 ('probe_case39.mjs, probe_blockers.mjs, probe_gate.mjs, probe_options.mjs', 'Candidates of the way out; known and hidden bars, creatures left; gate terms and seal; the options per situation.'),
 ('probe_go_superset.mjs, probe_inner_rooms.mjs', 'The ids .270 accepted for #go against the new set; a known room three parts away: one GO by free text, refused by #go.'),
 ('probe_r1_model.mjs', 'When "Kampf beginnen" exists, folds or opens, over the archived states.'),
 ('scan_arrivals.py, scan_gates.mjs', 'Multi-arrival replies in natural chats; archived gate and party states.'),
]
md.append('| Probe | Shows |\n|---|---|\n' + '\n'.join(f'| `{a}` | {b} |' for a, b in probes) + '\n')
with open(f'{R}/agents/soll-e1/REPORT.md', 'w', encoding='utf-8') as f: f.write('\n'.join(md))
print(len(rows), dict(c), len(SUMMARY), len(CONCEPT), len(json.dumps(out, ensure_ascii=False)))
