// G3 with the attitude shown in an allowed field (role), new test vs the e10 test of 8deac0ba
const T = (...f) => f.map((x) => `tests/ui/${x}.test.js`);
const badge = { file: 'src/ui/model/people.js', find: "role: e.kind === 'npc' ? truth(s, id, 'occupation')[0]?.o || null : null,", replace: "role: (s.relations?.[`rel.${id}.attitude.pc`]?.value ?? 0) > 50 ? 'freundlich' : e.kind === 'npc' ? truth(s, id, 'occupation')[0]?.o || null : null," };
export default [
  { name: 'G3 attitude badge in role -> e10 test of 588de253', edits: [badge], tests: T('e10_people') },
  { name: 'G3 attitude badge in role -> e10 test of 8deac0ba (claimed green before)', edits: [badge, { file: 'tests/ui/e10_people.test.js', commit: '8deac0ba' }], tests: T('e10_people') },
];
