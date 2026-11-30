const T = (...f) => f.map((x) => `tests/ui/${x}.test.js`);
export default [
  { name: 'T1b pane lists hidden features (featuresAt with hidden) -> e8_growth', edits: [{ file: 'src/ui/model/panes.js', find: 'const features = featuresAt(s, s.scene?.at).filter((f) => !f.hidden)', replace: 'const features = featuresAt(s, s.scene?.at, { hidden: true })' }], tests: T('e8_growth') },
  { name: 'T1c the same mutation against the e8 test of 8deac0ba (claimed green before)', edits: [{ file: 'src/ui/model/panes.js', find: 'const features = featuresAt(s, s.scene?.at).filter((f) => !f.hidden)', replace: 'const features = featuresAt(s, s.scene?.at, { hidden: true })' }, { file: 'tests/ui/e8_growth.test.js', commit: '8deac0ba' }], tests: T('e8_growth') },
];
