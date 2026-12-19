// The standalone host changes nothing for SillyTavern: its settings and world rules exist only in the session.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, loadProductContent } from '../helpers.js';
import { standaloneContent, ENGINE_DEFAULTS } from '../../src/session/session.js';

test('SillyTavern keeps every walk narrated and no engine desk clerk', async () => {
    const index = fs.readFileSync(path.join(ROOT, 'index.js'), 'utf8');
    assert.ok(!/travelNarration|staff_desk|adminFastPath/.test(index), 'index.js sets none of the standalone settings');
    const content = await loadProductContent();
    assert.equal(content.rules.guild?.staff_desk, undefined, 'the content pack has no desk rule');
    const rules = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/rules.json'), 'utf8'));
    assert.equal(rules.guild?.staff_desk, undefined);
    const mine = standaloneContent(content);
    assert.equal(mine.rules.guild.staff_desk, true);
    assert.equal(content.rules.guild?.staff_desk, undefined, 'the pack itself is not changed');
    assert.equal(standaloneContent(content, { staffDesk: false }), content, 'opt-out plays the pack as it is');
    assert.equal(ENGINE_DEFAULTS.travelNarration, 'visited');
});
