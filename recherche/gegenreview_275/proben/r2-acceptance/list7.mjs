// M15b / M16b against the pre-existing v4 HUD tests as well (do any tests outside tests/ui cover UI-R1 points 2 and 3?)
const V = ['tests/v4/action_input.test.js', 'tests/v4/user05_qol.test.js', 'tests/v4/trade_hud_207.test.js', 'tests/v4/user10_phase208.test.js'];
export default [
  { name: 'M15b (v4 HUD tests): a second journey.continue no longer a duplicate', edits: [{ file: 'src/action_input.js', find: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null)) || c.type==='journey.continue'", replace: "|| (c.type==='go' && canonical(c.to??null)===canonical(e.to??null))" }], tests: V },
  { name: 'M16b (v4 HUD tests): host-guided rewrite drops the planner step needs', edits: [{ file: 'src/v4/runtime.js', find: '{ ...chosen.commands[i], seq:c.seq, ...(c.needs != null ? {needs:c.needs} : {}) }', replace: '{ ...chosen.commands[i], seq:c.seq }' }], tests: V },
];
