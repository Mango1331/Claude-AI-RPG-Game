import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { directions } from '../../src/v4/class_growth.js';
import { growthModel } from '../../src/ui/model/growth.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { restPreview } from '../../src/v4/commands.js';
const c = await loadProductContent();
function start() {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    return g.state;
}
test('An attack role and STR alone are no Iron proof', () => {
    const s=start();
    s.career={style:{offense:40,Arcane:40}};
    assert.ok(!directions(s,c).includes('offense'));
});
test('Rest and practice projections are read-only and use real daily credit', () => {
    const s=start();
    s.clock.minute=600;
    const before=structuredClone(s);
    const forecast=()=>growthModel(s,c).learning.skills.find(k=>k.name==='Heavy Slash').forecasts[60];
    assert.match(restPreview(s,c,{minutes:60}),/ends .*11:00/);
    const text=forecast();
    assert.deepEqual(s,before);
    const r=nativeAction(s,c,'#practice Heavy Slash 1h',9);
    const gain=r.events.find(e=>e.t==='skill.progress').d.gained;
    assert.ok(text.includes('+'+gain+' PP'));
    s.clock.minute=1410;
    assert.match(forecast(),/\+0 PP/);
});
