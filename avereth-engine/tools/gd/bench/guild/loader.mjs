// Only this Node process sees the two substitutions, before quests/core.js is imported.
// The A0 branch, source files, command handlers, objectives, state and UI remain untouched.
import { registerHooks } from 'node:module';
import assert from 'node:assert/strict';

const target = new URL('../../../../src/v4/quests/core.js', import.meta.url).href;
let loaded = 0;
const hook = registerHooks({
    load(url, context, next) {
        const result = next(url, context);
        if (url !== target) return result;
        let source = Buffer.from(result.source).toString('utf8');
        function replaceOnce(from, to) {
            assert.equal(source.split(from).length, 2, 'Check .326 publication hook against the new engine.');
            source = source.replace(from, to);
        }
        replaceOnce('const reward = contractReward(content, o, s);',
            'const reward = o.caravan?.reward ?? contractReward(content, o, s);');
        replaceOnce("publish({ t: 'quest.created', d: { quest } });", `
    if (o.caravan) {
        quest.caravan = o.caravan;
        if (o.caravan.choice) {
            quest.tiers.full = objectives.map(o => [o.id]);
            quest.desired_end_state = cap(goal.join(' or ')).slice(0, 240);
        }
    }
    publish({ t: 'quest.created', d: { quest } });`);
        loaded++;
        return { ...result, source };
    },
});
export function detach() {
    hook.deregister();
    assert.equal(loaded, 1, 'Import this loader before the engine.');
}
