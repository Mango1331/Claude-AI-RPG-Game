// K1 B/C + K4, deterministic engine only.
import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {dangerRef, dangerKey, qualifiedHit} from '../../src/v4/danger.js';

const content = await loadProductContent();

test('Danger follows a birth, not an encounter, current group, leader survival or room', () => {
    const s = {entities:{a:{id:'a', group:'wolf pack', dangerBirth:'a'},
        b:{id:'b', group:'wolf pack', dangerBirth:'a'}, c:{id:'c', group:'wolf pack', dangerBirth:'c'},
        d:{id:'d', slot:{dungeon:'pit', floor:2, id:'nest', cycle:2, instance:'r2'}}}};
    const key = id => dangerKey(dangerRef(s,{id:'opening'},id));
    const a=key('a'), d=key('d');
    assert.ok(a && d);
    assert.equal(a, key('b'));
    assert.notEqual(a, key('c'));
    s.entities.a.status='dead';
    s.entities.b.group='rest';
    assert.equal(a, dangerKey(dangerRef(structuredClone(s),{id:'later'},'b')));
    s.entities.d.slot.instance='r3';
    assert.notEqual(d, key('d'));
    assert.equal(key('missing'),null);
    delete s.entities.b.dangerBirth;
    assert.equal(key('b'),null);
    const foe = {fixed:{level:10}};
    assert.ok(qualifiedHit(content, {fixed:{level:14}}, foe, {rank:'F'}));
    assert.ok(!qualifiedHit(content, {fixed:{level:14}}, foe));
    assert.ok(!qualifiedHit(content, {fixed:{level:15}}, {fixed:{level:12}}, {rank:'F'}));
});
