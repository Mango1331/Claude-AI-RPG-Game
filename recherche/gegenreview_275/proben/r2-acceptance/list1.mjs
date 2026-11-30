// The implementer's red/green claims for the Node-covered review points (GESAMTABNAHME §3), file swaps of 8deac0ba
// (before the fixes) and 1b9b376e (first commit of the fixes), and text mutations where the claim names one.
const T = (...f) => f.map((x) => `tests/ui/${x}.test.js`);
export default [
  { name: 'A2/A5 action_input.js@8deac0ba -> e8_growth', edits: [{ file: 'src/action_input.js', commit: '8deac0ba' }], tests: T('e8_growth') },
  { name: 'K3 action_input.js@1b9b376e -> e8_growth', edits: [{ file: 'src/action_input.js', commit: '1b9b376e' }], tests: T('e8_growth') },
  { name: 'A2 only: study/train not host-guided -> e8_growth', edits: [{ file: 'src/action_input.js', find: '        hostGuided: true,\n        fields: [\'learn\', \'material\'', replace: '        fields: [\'learn\', \'material\'' }, { file: 'src/action_input.js', find: '        hostGuided: true,\n        fields: [\'learn\', \'teacher\'', replace: '        fields: [\'learn\', \'teacher\'' }], tests: T('e8_growth') },
  { name: 'A6 hub.js@8deac0ba -> e8_growth', edits: [{ file: 'src/ui/view/hub.js', commit: '8deac0ba' }], tests: T('e8_growth') },
  { name: 'A3 pane: panes.js@8deac0ba -> e7_inventory', edits: [{ file: 'src/ui/model/panes.js', commit: '8deac0ba' }], tests: T('e7_inventory') },
  { name: 'A3 handler: #take without trader/foe guard (pane unchanged) -> e7_inventory', edits: [{ file: 'src/v4/native_actions.js', find: 'const blocked = takeBlocked(state, o);', replace: "const blocked = (!o || o.holder?.entity || !groundAccess(state, o).ok) ? 'kept' : null;" }], tests: T('e7_inventory') },
  { name: 'K2 laid_by_pc exception removed -> e7_inventory', edits: [{ file: 'src/v4/native_actions.js', find: 'if (!o.laid_by_pc && (state.scene', replace: 'if ((state.scene' }], tests: T('e7_inventory') },
  { name: 'A4 system_actions.js@8deac0ba -> e7_inventory', edits: [{ file: 'src/ui/model/system_actions.js', commit: '8deac0ba' }], tests: T('e7_inventory') },
  { name: 'A4 native dead guard removed -> e7_inventory', edits: [{ file: 'src/v4/native_actions.js', find: "    if (state.entities.pc?.status === 'dead')\n        return panel(", replace: "    if (false)\n        return panel(" }], tests: T('e7_inventory') },
  { name: 'K4 party_actions.js@8deac0ba -> e10_people e7_inventory', edits: [{ file: 'src/v4/party_actions.js', commit: '8deac0ba' }], tests: T('e10_people', 'e7_inventory') },
  { name: 'K4 party_actions.js@1b9b376e (tactic) -> e10_people e7_inventory', edits: [{ file: 'src/v4/party_actions.js', commit: '1b9b376e' }], tests: T('e10_people', 'e7_inventory') },
  { name: 'K4 people.js@1b9b376e -> e10_people', edits: [{ file: 'src/ui/model/people.js', commit: '1b9b376e' }], tests: T('e10_people') },
  { name: 'H1 people.js@8deac0ba -> e10_people', edits: [{ file: 'src/ui/model/people.js', commit: '8deac0ba' }], tests: T('e10_people') },
  { name: 'H6/K11 hub.js@8deac0ba -> e3_hub', edits: [{ file: 'src/ui/view/hub.js', commit: '8deac0ba' }], tests: T('e3_hub') },
  { name: 'G1/G2/G4/K1 turn_changes.js@8deac0ba -> ui1_travel e4_turncard', edits: [{ file: 'src/ui/model/turn_changes.js', commit: '8deac0ba' }], tests: T('ui1_travel', 'e4_turncard') },
  { name: 'K1 panel: playerFacingLines masking removed -> ui1_travel e4_turncard', edits: [{ file: 'src/host.js', find: "if (status.toLowerCase() === 'refused' && /^walk stopped$/i.test(why || '')) {", replace: 'if (false) {' }], tests: T('ui1_travel', 'e4_turncard') },
  { name: 'K1 card: equality branch removed (first fix: only "Halt in" where he stands)', edits: [{ file: 'src/ui/model/turn_changes.js', find: "const unconfirmed = (r) => r.reason === 'walk stopped' && !(haltAt && after.scene.at === haltAt);", replace: 'const unconfirmed = (r) => false;' }], tests: T('ui1_travel', 'e4_turncard') },
  { name: 'P1/P2 projection.js@8deac0ba -> projection (head test)', edits: [{ file: 'src/ui/projection.js', commit: '8deac0ba' }], tests: T('projection') },
  { name: 'K12 pruning keeps the last two checkpoints -> projection (head test)', edits: [{ file: 'src/ui/projection.js', find: 'checkpoints = [beforeTurn, headCp].filter((c, i, all) => c && all.indexOf(c) === i);', replace: 'checkpoints = checkpoints.slice(-2);' }], tests: T('projection') },
];
