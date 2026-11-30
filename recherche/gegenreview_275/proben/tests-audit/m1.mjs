// Mutation batch 1: the candidates named in the task (engine side). One mutation at a time (mut.mjs restores after each).
const UI = ['tests/ui/ui1_travel.test.js', 'tests/ui/ui1_scenarios.test.js', 'tests/ui/e4_turncard.test.js', 'tests/ui/e7_inventory.test.js', 'tests/ui/e6_quests.test.js', 'tests/ui/e8_growth.test.js',
    'tests/ui/e3_hub.test.js', 'tests/ui/e9_map.test.js', 'tests/ui/e10_people.test.js', 'tests/ui/e10_party_pane.test.js', 'tests/ui/e2_design.test.js', 'tests/ui/e5_background.test.js', 'tests/ui/projection.test.js'];
const TRAPS = [...UI, 'tests/v4/patch6.test.js', 'tests/v4/patch7.test.js'];
const HUD = [...UI, 'tests/v4/action_input.test.js', 'tests/v4/user05_qol.test.js', 'tests/v4/trade_hud_207.test.js', 'tests/v4/user10_phase208.test.js'];
const PANEL = [...UI, 'tests/unit/display_10a.test.js', 'tests/v4/location190_place_book.test.js', 'tests/v4/user09_10_daily.test.js'];
const C = 'src/v4/commands.js', W = 'src/v4/world.js', N = 'src/v4/native_actions.js';

export default [
    { name: 'M01 rolled set: the same trap is rolled again by a later GO of the message', file: C, find: 'if (rolled.has(t.feature)) continue;', replace: '', tests: TRAPS },
    { name: 'M02 ctx.halt (GPR2) never set: later steps are done after a trap stop', file: C, find: 'ctx.halt = { seq: c.seq, at: t.at };', replace: '', tests: TRAPS },
    { name: 'M03 passedOn booking removed: a passed trap is booked only at an arrival in its own room', file: W, find: "(x.at === id || passedOn(x))", replace: '(x.at === id)', tests: TRAPS },
    { name: 'M03b passedOn always true: a passed trap is booked by any arrival (authorization = passage)', file: W, find: 'return a >= 0 && b >= 0 && a < k.index && b >= k.index;', replace: 'return true;', tests: TRAPS },
    { name: 'M04 go.stop never set', file: C, find: 'go.stop = stopAt;', replace: '', tests: TRAPS },
    { name: 'M05 takeBlocked: trader guard removed', file: N, find: "if (!o.laid_by_pc && (state.scene?.present || []).some((id) => id !== 'pc' && state.entities[id]?.kind === 'npc' && state.entities[id].status !== 'dead' && traderHere(state, id))) return 'trader';", replace: '', tests: UI },
    { name: 'M06 takeBlocked: foes guard removed', file: N, find: "if (tacticalHere(state, { friendly: false }).length) return 'foes';", replace: '', tests: UI },
    { name: 'M07 native refusal in combat removed', file: N, find: "if (state.encounter || state.pending_combat?.length)\n        return panel('Finish the current encounter before using this command.');", replace: '', tests: UI },
    { name: 'M07b native refusal: only a running encounter, not an attack about to begin (pending_combat)', file: N, find: "if (state.encounter || state.pending_combat?.length)\n        return panel('Finish the current encounter", replace: "if (state.encounter)\n        return panel('Finish the current encounter", tests: UI },
    { name: 'M08 native refusal for a dead hero removed', file: N, find: "if (state.entities.pc?.status === 'dead')\n        return panel('Alaric is dead (0 HP). The campaign has ended; nothing further is resolved.');", replace: '', tests: UI },
    { name: 'M11 playerView keeps hidden features (travel options read hidden bars)', file: 'src/v4/travel_options.js', find: 'return { ...s, features };', replace: 'return s;', tests: UI },
    { name: 'M12 dungeon map: unknown rooms no longer left out', file: 'src/ui/model/dungeon_map.js', find: '.filter((p) => roomKnown(s, p.id));', replace: ';', tests: UI },
    { name: 'M13 playerFacingLines: the masking of "walk stopped" removed', file: 'src/host.js', find: "if (status.toLowerCase() === 'refused' && /^walk stopped$/i.test(why || '')) {", replace: "if (false) {", tests: PANEL },
    { name: 'M14 give: the quantity is dropped when lowering (whole stack goes)', file: 'src/action_input.js', find: "...(s.qty ? { qty: s.qty } : {}) }] },", replace: '}] },', tests: HUD },
    { name: 'M15 reconcileHudPlan: duplicate rule for go / journey.continue removed', file: 'src/action_input.js', find: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'", replace: '', tests: HUD },
    { name: 'M15b reconcileHudPlan: only the second journey.continue is no longer a duplicate', file: 'src/action_input.js', find: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'", replace: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null))", tests: HUD },
    { name: 'M15c reconcileHudPlan: duplicate rule only for quest.turn_in (abandon, board.read dropped)', file: 'src/action_input.js', find: "|| ['quest.turn_in','quest.abandon','board.read'].includes(c.type)", replace: "|| ['quest.turn_in'].includes(c.type)", tests: HUD },
    { name: 'M16 host-guided rewrite only for trade.* (the .270 behaviour)', file: 'src/v4/runtime.js', find: "if (m.route === 'v4' && hostGuided(actionInput.selection.kind)) {", replace: "if (m.route === 'v4' && actionInput.selection.kind.startsWith('trade.')) {", tests: HUD },
    { name: 'M16b host-guided rewrite drops the planner step\'s needs', file: 'src/v4/runtime.js', find: "{ ...chosen.commands[i], seq:c.seq, ...(c.needs != null ? {needs:c.needs} : {}) }", replace: '{ ...chosen.commands[i], seq:c.seq }', tests: HUD },
    { name: 'M17 base_revision check removed (a stale selection runs)', file: 'src/v4/runtime.js', find: "actionInput.base_revision!==actionPrefix(chat,u)?'Die Welt hat sich seit der Auswahl geändert':", replace: '', tests: HUD },
    { name: 'M20 OUT_SHOWN as a mechanical filter (destinations beyond four are not options)', file: 'src/v4/travel_options.js', find: "const o = add('out', id, {", replace: "if (n >= OUT_SHOWN) break; const o = add('out', id, {", tests: UI },
];
