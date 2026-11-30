// "the old test stays green" halves of the G3/K13 claims
const T = (...f) => f.map((x) => `tests/ui/${x}.test.js`);
const badge = { file: 'src/ui/model/people.js', find: 'agreements: between.open.map((t) => t.text), moments,', replace: "agreements: between.open.map((t) => t.text), moments, mood: (s.relations?.[`rel.${id}.attitude.pc`]?.value ?? 0) > 50 ? 'freundlich' : null," };
const others = { file: 'src/ui/model/people.js', find: 'agreements: between.open.map((t) => t.text), moments,', replace: "agreements: [...between.open.map((t) => t.text), ...Object.values(s.threads || {}).filter((t) => t.status === 'open' && (t.who || []).includes(id) && !(t.who || []).includes('pc')).map((t) => t.text)].slice(0, 2), moments," };
export default [
  { name: 'G3 badge mutation against the e10 test of 8deac0ba (claimed green)', edits: [badge, { file: 'tests/ui/e10_people.test.js', commit: '8deac0ba' }], tests: T('e10_people') },
  { name: 'K13 agreements-with-anyone mutation against the e10 test of d853050e (claimed green before 588de253)', edits: [others, { file: 'tests/ui/e10_people.test.js', commit: 'd853050e' }], tests: T('e10_people') },
  { name: 'K12 last-two pruning against the projection test of d853050e (claimed green before 588de253)', edits: [{ file: 'src/ui/projection.js', find: 'checkpoints = [beforeTurn, headCp].filter((c, i, all) => c && all.indexOf(c) === i);', replace: 'checkpoints = checkpoints.slice(-2);' }, { file: 'tests/ui/projection.test.js', commit: 'd853050e' }], tests: T('projection') },
];
