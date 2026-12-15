import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadPlaywright } from '../../tools/st_live/live/driver.mjs';
import { slots } from '../../src/ui/stage/combat-parts.js';
import { flightAt } from '../../src/ui/stage/combat-fx-projectiles.js';
import { waveFront } from '../../src/ui/stage/combat-fx-waves.js';

test('Arcane Wave translates without rotation and ends across the visible band in either direction', () => {
    const targets = [92, 178, 275].map(x => ({x, y:125, feet:204}));
    for (const x of [16, 189, 494]) {
        const hand = {x, y:79};
        let previous = x;
        for (let i=0; i<=24; ++i) {
            const f = waveFront(hand, targets, 62, i/24);
            assert.equal(f.angle, 0);
            assert.ok((f.front - previous) * f.dir >= 0);
            previous = f.front;
            assert.deepEqual(f, waveFront(hand, [targets[2],targets[0]], 62, i/24));
            if (i===24) for (const t of targets) assert.ok(Math.abs(f.x - t.x) < f.width);
        }
    }
});

test('All four flight paths keep both anchors and point along their velocity', () => {
    const from = {x:445, y:150};
    for (const x of [30, 545, 941]) {
        const to = {x, y:245};
        const heights = new Set();
        for (const path of slots.path) {
            const at = p => flightAt(from, to, p, 60, path);
            assert.equal(at(0).travelled, 0);
            assert.ok(Math.hypot(at(1).x-x,at(1).y-to.y) < 1e-8);
            heights.add(at(.35).y);
            for (const t of [.12,.4,.51,.73,.96]) {
                const a = at(t-.00001), b = at(t+.00001);
                const angle = Math.atan2(b.y-a.y,b.x-a.x);
                assert.ok(Math.cos(at(t).angle-angle) > .99999, path);
            }
        }
        assert.equal(heights.size, slots.path.length);
    }
});

const pw = loadPlaywright();
const executablePath = [process.env.AVERETH_CHROMIUM_EXECUTABLE,pw?.chromium.executablePath(),'/usr/bin/chromium']
    .find(file => file && fs.existsSync(file));
const root = new URL('../../',import.meta.url);

test('Browser | single magical layers each draw distinct ink, off leaves no projectile or stray light', {
    skip: !pw || !executablePath ? 'Playwright/Chromium unavailable' : false,
}, async t => {
    const browser = await pw.chromium.launch({executablePath});
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.route('**/*',r => {
        const path = new URL(r.request().url()).pathname;
        if (path === '/') return r.fulfill({contentType:'text/html',body:'<!doctype html>'});
        if (!path.startsWith('/src/')) return r.abort();
        return r.fulfill({path:fileURLToPath(new URL(path.slice(1),root))});
    });
    await page.goto('http://avereth.test/');
    const failures = await page.evaluate(async () => {
        const {paintBattle} = await import('/src/ui/stage/combat-effects.js');
        const {slots,composeParts} = await import('/src/ui/stage/combat-parts.js');
        const {recipeFor} = await import('/src/ui/stage/combat-recipes.js');
        const c = document.createElement('canvas');
        c.width=592;
        c.height=280;
        const ctx = c.getContext('2d',{willReadFrequently:true});
        const point = (id,x) => ({id,x,y:150,feet:217,height:134,facing:1});
        const mage = {...point('pc',80),crystal:{x:133,y:135}};
        const band = [point('a',368),point('b',476)];
        const failures = [];
        const samples = {sigil:.47,charge:.47,core:.91,trail:.94,path:.86,impact:1.074,
            echo:1.167,particles:1.121,wave:.91,barrier:1.002};
        for (const [slot,fraction] of Object.entries(samples)) {
            const ward = slot === 'barrier', wave = slot === 'wave';
            const skill = 'mage.' + (ward ? 'arcane_ward' : wave ? 'arcane_wave' : 'flame_lance');
            const e = {kind:ward ? 'skill' : 'attack',skill,actor:'pc'};
            const targets = band.slice(0,ward ? 0 : wave ? 2 : 1);
            const hits = targets.map(a => ({target:a.id,before:54,after:22,damage:32}));
            const recipe = recipeFor(e,null,hits);
            recipe.element = 'arcane'; // geometry must differ even in the same colour
            const {contact,duration,parts} = recipe;
            function draw(selection, phase = fraction) {
                ctx.clearRect(0,0,c.width,c.height);
                const beat = {e,hits,recipe:{...recipe,parts:selection},duration,contact};
                paintBattle(ctx,beat,phase*contact,mage,targets,'actor',[mage,...targets]);
                return new Uint32Array(ctx.getImageData(0,0,c.width,c.height).data.buffer);
            }
            const frames = [];
            for (const id of slots[slot]) {
                const solo = composeParts(parts,{[slot]:id},slot);
                const pixels = draw(solo);
                if (!pixels.some(pixel => pixel>>>24 > 24)) failures.push(slot+' empty '+id);
                if (frames.some(other => other.every((v,i)=>v===pixels[i]))) failures.push(slot+' repeated '+id);
                frames.push(pixels);
                if (fraction>1.01 && draw(solo,.97).some(Boolean)) failures.push(slot+' premature '+id);
            }
            const off = Object.fromEntries(Object.keys(parts).map(k=>[k,'off']));
            if (draw(off).some(Boolean)) failures.push(slot+' leaking');
        }
        return failures;
    });
    assert.deepEqual(failures, []);
});
