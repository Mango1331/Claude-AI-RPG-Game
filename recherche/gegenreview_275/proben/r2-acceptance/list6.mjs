// The rest of the cut-off round-1 mutation batch (agents/tests-audit/m1.mjs), on the stage tests, with the relevant files only
const T = (...f) => f.map((x) => `tests/ui/${x}.test.js`);
export default [
  { name: 'M14 give: the quantity dropped when lowering (whole stack goes)', edits: [{ file: 'src/action_input.js', find: "...(s.qty ? { qty: s.qty } : {}) }] },", replace: '}] },' }], tests: T('e7_inventory') },
  { name: 'M15b reconcileHudPlan: a second journey.continue no longer a duplicate', edits: [{ file: 'src/action_input.js', find: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'", replace: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null))" }], tests: T('ui1_travel', 'ui1_scenarios') },
  { name: 'M16b host-guided rewrite drops the planner step needs', edits: [{ file: 'src/v4/runtime.js', find: '{ ...chosen.commands[i], seq:c.seq, ...(c.needs != null ? {needs:c.needs} : {}) }', replace: '{ ...chosen.commands[i], seq:c.seq }' }], tests: T('ui1_travel', 'ui1_scenarios', 'e8_growth') },
  { name: 'M17 base_revision check removed (a stale selection runs)', edits: [{ file: 'src/v4/runtime.js', find: "actionInput.base_revision!==actionPrefix(chat,u)?'Die Welt hat sich seit der Auswahl geändert':", replace: '' }], tests: T('ui1_travel', 'ui1_scenarios', 'e6_quests') },
  { name: 'M20 OUT_SHOWN as a mechanical filter (destinations beyond four are no options)', edits: [{ file: 'src/v4/travel_options.js', find: "const o = add('out', id, {", replace: "if (n >= OUT_SHOWN) break; const o = add('out', id, {" }], tests: T('ui1_travel', 'ui1_scenarios') },
];
