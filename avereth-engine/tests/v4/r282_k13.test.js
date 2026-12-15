// .282 K13 – small residues and documentation (Patchplan .282 §4 K13).
// - The import cycle anchors.js → domain.js → … → contract_terms.js → anchors.js: a first import of anchors.js met SITE
//   before its initialization (TDZ); every module now loads first on its own.
// - FITS.danger was unreachable (a danger window dominates and has no hint): removed.
// - The Prüfer reads an invitation decline booked under the old array key by the product's own comparison.
// - deltas.json: the delta-1.20 note names the resolution's reference; quest.close never fails a contract v2.
// - UI (ST281-B1): "Zum Ziel" for a contract v2 leads to its site anchor's place.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadProductContent } from '../helpers.js';
import { campaign, inject } from './patch8_lib.js';
import { questsModel } from '../../src/ui/model/panes.js';
import { TERMS_V } from '../../src/v4/contract_terms.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const content = await loadProductContent();

test('import order: three cycle-sensitive entry points load first and all top-level modules load together (until .282 anchors.js: "Cannot access SITE before initialization")', () => {
    const files = [...fs.readdirSync(path.join(ROOT, 'src')).filter((f) => f.endsWith('.js')).map((f) => `src/${f}`),
        ...fs.readdirSync(path.join(ROOT, 'src/v4')).filter((f) => f.endsWith('.js')).map((f) => `src/v4/${f}`)];
    const script = `const fs=${JSON.stringify(files)};const bad=[];for(const f of fs){try{await import(${JSON.stringify(ROOT + '/')}+f)}catch(e){bad.push(f+': '+e.message)}}console.log(JSON.stringify(bad))`;
    // each in a fresh process: the first import is the one that counts
    for (const f of ['src/v4/anchors.js', 'src/v4/contract_terms.js', 'src/v4/guild.js']) {
        const r = spawnSync(process.execPath, ['--input-type=module', '-e', `await import(${JSON.stringify(path.join(ROOT, f))})`], { encoding: 'utf8' });
        assert.equal(r.status, 0, `${f}: ${r.stderr.split('\n').find((l) => /Error/.test(l)) || r.stderr}`);
    }
    const all = spawnSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' });
    assert.equal(all.status, 0, all.error?.message || all.signal || all.stderr);
    assert.deepEqual(JSON.parse(all.stdout), []);
});

test('deltas.json (delta-1.21): the delta-1.20 note names the reference a resolution needs; quest.close never fails a contract v2', () => {
    const v = content.deltaVocab;
    assert.match(v.note, /and only with a reference beyond the equal word: here, his party, the name he knows them by, their place, or a typed return/);
    const close = v.deltas.find((d) => d.type === 'quest.close');
    assert.match(close.summary, /never one with settlement terms \(contract v2: the engine decides that it became impossible\)/);
});

test('ST281-B1: the quest pane leads "Zum Ziel" of a contract v2 to its site anchor\'s place', async () => {
    const g = await campaign(content);
    const s = g.state();
    const site = 'loc.alderwatch.r282_hut';
    inject(g, [
        { t: 'place.created', d: { place: { id: site, name: 'the tally hut', kind: 'site', parent: 'loc.alderwatch', realm: 'realm.valedorn_crown', by: 'guild' } } },
        { t: 'quest.created', d: { quest: { id: 'quest.r282_hut', title: 'The Tally Hut', kind: 'guild_contract', status: 'active', rank: 'F', payout_gold: 40, notes: [], details: [], proof: [], history: [],
            terms_v: TERMS_V, anchors: { a1: 'anchor.q.r282_hut.a1' }, desired_end_state: 'The hut is reached.', objectives: [{ id: 'o1', block: 'REACH', anchor: 'a1', what: 'the tally hut', status: 'open' }],
            tiers: { full: [['o1']], partial: null }, settle: { full: { pay_gold: 40, xp: 10 }, partial: null, promotion: 'full_only' } } } },
    ]);
    const t = structuredClone(g.state());
    t.anchors = { ...(t.anchors || {}), 'anchor.q.r282_hut.a1': { id: 'anchor.q.r282_hut.a1', kind: 'site', place: site, owner: { kind: 'quest', quest: 'quest.r282_hut', key: 'a1' }, bound: {} } };
    const pane = questsModel(t, content).find((x) => x.id === 'quest.r282_hut');
    assert.deepEqual([pane.target, pane.targetName], [site, 'the tally hut'], 'until .282: no target (only a hunt\'s or a clear\'s)');
    assert.ok(s);
});
