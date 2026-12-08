import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { fold } from '../../src/state.js';
import { applyWorld } from '../../src/v4/world.js';
import { hallOf } from '../../src/v4/domain.js';
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(new URL('../v4/fixtures/run19.json', import.meta.url)));
const before = (i) => fold(f.records.filter((r) => r.i < i).flatMap((r) => r.events));
test('case75 with the word clerk', () => {
    const x = f.cases[75];
    for (const prose of [x.prose, x.prose.replace('a broad woman with burn-scarred forearms', 'a broad clerk with burn-scarred forearms')]) {
        const r = applyWorld(before(x.i + 1), content, x.answer, { msg: x.i + 1, prose });
        console.log('hall', hallOf(r.state, r.state.scene.at), 'coin90', r.events.some((e) => e.t === 'coin.changed' && e.d.delta === 90));
    }
});
