// Product checks for the rules whose deliberate break the UI-1 tests do not notice (probes/mutate.mjs: choice-ignores-
// disabled, byid-ignores-disabled, out-gate-reason-off, inside-underway-leak, r3c-rule3-off).
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { foldChat, upTo, content, typed, hashGo, planned, reply, playerAgain, replyAgain, outcomeOf, evs, rec, FX, S1, S2, S3, S4, CATA, HALL, TOWN, ENGINE } from './lib.mjs';
const TO = await import(pathToFileURL(path.join(ENGINE, 'src/v4/travel_options.js')).href);
const bar = (chat, hidden) => {
    rec(chat[48]).events.push({ t: 'feature.set', d: { feature: { id: 'feat.8', at: S2, name: 'fallen portcullis', kind: 'obstacle', hidden, status: 'active', trigger: null, stat: null, difficulty: 'hard', harm: null, on: null, since: { turn: 21, minute: 800 }, found: hidden ? null : { turn: 21, minute: 800, how: 'seen' }, history: [], by: 'test' } } });
    rec(chat[48]).events.push({ t: 'link.set', d: { link: { id: 'link.2', a: S1, b: S2, name: null, both: true, hidden: false, feature: 'feat.8', dir: null, since: { turn: 14, minute: 755 }, found: { turn: 14, minute: 755, how: 'dungeon' }, by: 'dungeon' } } });
};
for (const hidden of [false, true]) {
    console.log(`\n=== a ${hidden ? 'HIDDEN' : 'KNOWN'} bar on the way part 2 -> part 1`);
    const chat = upTo(48); bar(chat, hidden);
    const s = foldChat(chat).state;
    for (const o of TO.travelOptions(s, content).options.filter((o) => o.to === CATA || o.group === 'out')) console.log(`  option "${o.label}" disabled=${o.disabled || '-'}`);
    for (const [way, send] of [['typed', (c) => typed(c, { id: 'sel', kind: 'go', move: 'go', to: HALL, label: 'x' })], ['#go', (c) => hashGo(c, HALL)]]) {
        const c = structuredClone(chat); const calls = [];
        const r = await send(c);
        const record = rec(c.at(-1));
        const o = outcomeOf(c, c.length - 1);
        console.log(`  ${way}: action=${r?.action} notice=${JSON.stringify(r?.notice || record?.action_error || '')} events=${record?.events?.length || 0}${o ? ' resolutions=' + JSON.stringify(o.resolutions.map((x) => [x.type, x.status, x.reason || ''])) + ' line=' + JSON.stringify((o.actions || [])[0]?.slice(0, 160)) : ''}`);
    }
}
console.log('\n=== inside the Dungeon with a journey goal set (scene.approaching) and an active goal elsewhere');
{
    const s = foldChat(upTo(48)).state;
    s.scene.approaching = 'loc.crownheart'; s.scene.approaching_at = 'realm.valedorn_crown';
    s.intents['intent.x'] = { id: 'intent.x', goal: 'reach Crownheart', place: 'loc.crownheart', status: 'active' };
    const t = TO.travelOptions(s, content);
    console.log('  groups:', t.groups.map((g) => `${g.key}[${g.options.map((o) => o.label).join(' | ')}]`).join('  '));
    console.log('  any "underway"/"Weiter nach"/"Zurück zum Weg" option inside:', t.options.some((o) => o.group === 'underway' || /^Weiter nach|^Zurück zum Weg/.test(o.label)));
    console.log('  continue selection valid inside:', !!TO.travelChoice(s, content, { kind: 'continue' }));
}
console.log('\n=== R3c rule 3: the avoided trap of this turn named by its NAME (no id) while the report stands at part 3');
{
    const chat = upTo(50);
    await playerAgain(chat, 49, FX.answers['49']);
    const x = JSON.parse(FX.answers['50'][0].content);
    const f = x.deltas.find((d) => d.type === 'feature');
    f.feature = f.name; // by name instead of by id
    await replyAgain(chat, 50, [{ purpose: 'extract', content: JSON.stringify(x) }]);
    const s = foldChat(chat).state;
    console.log('  features:', Object.values(s.features).map((q) => `${q.id}@${q.at.split('.').pop()}(${q.status})`).join(', '), '| rejected:', evs(chat, 50, 'delta.rejected').map((e) => e.d.rule).join(','));
}
