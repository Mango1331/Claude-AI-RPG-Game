// V12 registration through the host, using both the offer and the direct payment.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { Chat4 } from './harness.js';
const content = await loadContent();
const gold = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/testrun_v12/gold_v4.json'), 'utf8'));
const v12 = fs.readFileSync(path.join(ROOT, 'tests/eval/deltas.jsonl'), 'utf8').trim().split('\n').map((l) => JSON.parse(l)).filter((t) => t.run === 'V12');
const PROSE = new Map(gold.turns.map((t, i) => [t.id, v12[i].reply]));
/**
 * The gold answer in the product's vocabulary. The gold was written in the P0 draft (delta-0.1); delta-0.2 added
 * fields that are nullable or have a neutral value (person.new/creature.new band, creature.new count/anchor, buy/pay
 * taken_anyway): they are filled from the established species/body-plan where needed, nothing else changes.
 */
export function toProduct(answer, expectedKeys = {}) {
    const a = structuredClone(answer);
    const vocab = content.deltaVocab;
    for (const d of a.deltas || []) {
        const spec = vocab.deltas.find((x) => x.type === d.type);
        for (const [k, f] of Object.entries(spec?.fields || {})) {
            if (d[k] !== undefined) continue;
            if (f.nullable) d[k] = null;
            else if (k === 'count') d[k] = 1;
            else if (k === 'anchor' && d.type === 'creature.new') {
                d[k] = [...content.anchors.values()].find((a) => a.aliases.some((x) => x.toLowerCase() === String(d.species || '').toLowerCase()))?.id || 'rat';
            }
        }
    }
    for (const [k, t] of Object.entries(expectedKeys)) if ((t === 'buy' || t === 'pay') && a.expected?.[k] && a.expected[k].taken_anyway === undefined) a.expected[k].taken_anyway = false;
    return a;
}
async function registration(commands) {
    const g = new Chat4(content);
    const w = content.classes.get('warrior');
    await g.player('Warrior');
    await g.player(w.skill_pool.slice(0, 2).map(id => content.skills.get(id).name).join(' and '));
    for (const t of gold.turns.slice(0, 3)) {
        const prep = await g.player(t.player, t.id === 't3' && commands || t.commands);
        if (t.id === 't2') assert.equal(g.state().last.outcome.resolutions[0].status, 'pending');
        if (t.id === 't3') return g.state();
        assert.equal(prep.action, 'context');
        await g.reply(PROSE.get(t.id), toProduct(t.recovery, t.expected_keys));
        if (t.id === 't2') assert.equal(g.state().offers['offer.registration'].status, 'open');
    }
}

test('X1, X2: the registration is pending with the canon fee, then paid (by accepting the offer, or by paying the clerk)', async () => {
    for (const commands of [null, gold.variants.pay_for_registration]) {
        const s = await registration(commands);
        assert.equal(s.entities.pc.sheet.gold, 30);
        assert.equal(s.guild.membership.rank, 'Novice');
        assert.equal(s.objects['obj.guild_plate'].holder.entity, 'pc');
    }
});
