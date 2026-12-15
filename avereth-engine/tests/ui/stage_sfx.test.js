import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { bank } from '../../src/ui/stage/sfx-bank.js';
import { createStageSfx, rewardCue } from '../../src/ui/stage/sfx.js';

function audio() {
    const voices = [], contexts = [], loads = [], levels = [];
    const env = {
        document: Object.assign(new EventTarget(), { hidden: false }),
        fetch: async url => {
            loads.push(url);
            return { ok: true, arrayBuffer() { return new ArrayBuffer(4); } };
        },
        AudioContext: class {
            currentTime = 0;
            state = 'running';
            constructor() { contexts.push(this); }
            createGain() {
                const gain = { setTargetAtTime(value) { this.value = value; } };
                levels.push(gain);
                return { gain, connect() {} };
            }
            createStereoPanner() { return { pan: {}, connect() {} }; }
            createBufferSource() {
                return {
                    connect() {},
                    start(...args) { this.args = args; voices.push(this); },
                    stop() { this.stopped = true; },
                    disconnect() { this.disconnected = true; },
                };
            }
            async decodeAudioData(bytes) { return bytes; }
            async resume() { this.state = 'running'; }
            async close() { this.state = 'closed'; }
        },
    };
    return { env, voices, contexts, loads, levels, sfx: createStageSfx(env) };
}

test('PCM cues have silent boundaries, headroom for three voices and exact offsets', () => {
    const wav = readFileSync(new URL('../../src/ui/stage/sfx.wav', import.meta.url));
    assert.equal(wav.toString('ascii', 0, 4), 'RIFF');
    assert.equal(wav.readUInt16LE(20), 1); // PCM
    assert.equal(wav.readUInt16LE(22), 1); // mono
    assert.equal(wav.readUInt16LE(34), 16);
    const rate = wav.readUInt32LE(24);
    let next = 44;
    for (const [name, [start, length]] of Object.entries(bank)) {
        const begin = Math.round(start * rate) * 2 + 44;
        const end = begin + Math.round(length * rate) * 2;
        assert.equal(begin, next, name);
        assert.equal(wav.readInt16LE(begin), 0);
        assert.equal(wav.readInt16LE(end - 2), 0);
        let peak = 0;
        for (let i = begin; i < end; i += 2) peak = Math.max(peak, Math.abs(wav.readInt16LE(i)));
        assert.ok(peak > 1000 && peak * 3 < 32768, name);
        next = end;
    }
    assert.equal(next, wav.length);
});

test('User33 plate accents use one visible result even for a batch of levels, gold or loot', () => {
    for (const [m, cue] of [
        [{ registered: true, gold: -20 }, 'register'], [{ accepted: 'Cull one wolf' }, 'quest'],
        [{ victory: true }, 'victory'], [{ levels: [3, 4, 5], victory: true, gold: 4 }, 'level'],
        [{ levels: [8], dungeon: { floor: 1 }, victory: true, special: {} }, 'boss'],
        [{ levels: [9, 10], completed: 'Clear Mossback Warrens', gold: 90 }, 'level'],
        [{ transfer: true, gold: 49 }, 'gain'], [{ transfer: true, gold: 5 }, 'gain'],
        [{ gold: -1 }, 'pay'], [{ received: true }, 'give'], [{ transfer: true }, 'give'],
        [{ completed: 'Done' }, 'complete'], [{ learned: ['new'] }, 'learn'],
        [{ special: {} }, 'reward'], [{ offers: true }, null], [null, null],
    ]) {
        assert.equal(rewardCue(m), cue);
        if (cue) assert.ok(Object.hasOwn(bank, cue));
    }
});

test('No audio or fetch on load. Concurrent gestures share a bank. Never replay a missed beat', async () => {
    const { env, sfx, loads, contexts, voices } = audio();
    const old = sfx.scope();
    assert.equal(old('cast'), false);
    assert.deepEqual([contexts.length, loads.length], [0, 0]);
    const one = sfx.unlock(), two = sfx.unlock();
    assert.equal(old('wave', { key: 'first' }), false);
    assert.deepEqual(await Promise.all([one, two]), [true, true]);
    assert.equal(loads.length, 1);
    assert.equal(loads[0].href, new URL('../../src/ui/stage/sfx.wav', import.meta.url).href);
    assert.equal(old('wave', { key: 'first' }), false);
    assert.equal(voices.length, 0);
    assert.equal(old('wave', { key: 'second', pan: -.5 }), true);
    assert.deepEqual(voices[0].args, [0, ...bank.wave]);
    assert.equal(old('wave'), false); // simultaneous area targets
    contexts[0].currentTime = .2;
    assert.equal(old('wave', { key: 'second' }), false);
    assert.equal(old('impact', { key: 'second' }), true);
    sfx.stop();
    assert.ok(voices.every(v => v.stopped && v.disconnected));
    assert.equal(old('burn'), false);
    assert.equal(sfx.scope()('wave', { key: 'second' }), true);
    env.document.hidden = true;
    env.document.dispatchEvent(new Event('visibilitychange'));
    assert.equal(voices.at(-1).stopped, true);
    assert.equal(sfx.play('ward'), false);
    sfx.dispose();
    assert.equal(contexts[0].state, 'closed');
});

test('Mute, level and voice limit work in place and preserve independent settings', async t => {
    const saved = new Map([['music', '42']]);
    const storage = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
        configurable: true, value: { getItem: k => saved.get(k), setItem: (k, v) => saved.set(k, v) },
    });
    t.after(() => {
        if (storage) Object.defineProperty(globalThis, 'localStorage', storage);
        else delete globalThis.localStorage;
    });
    const { sfx, voices, levels } = audio();
    assert.equal(sfx.volume, 45);
    assert.equal(await sfx.unlock(), true);
    for (const cue of ['cast', 'flame', 'burn', 'fall']) assert.equal(sfx.play(cue), true);
    assert.deepEqual(voices.map(v => !!v.stopped), [true, false, false, false]);
    sfx.setVolume('102');
    assert.equal(levels[0].value, 1);
    sfx.setMuted(true);
    assert.ok(voices.every(v => v.stopped));
    assert.equal(sfx.play('quest', { key: 1 }), false);
    sfx.setVolume(35);
    const restored = audio().sfx;
    assert.equal(restored.muted, true);
    assert.equal(restored.volume, 35);
    assert.equal(levels[0].value, 0);
    sfx.setMuted(false);
    assert.equal(sfx.play('quest', { key: 1 }), false);
    assert.equal(sfx.play('gain'), true);
    sfx.setVolume(0);
    assert.equal(voices.at(-1).stopped, true);
    assert.equal(saved.get('music'), '42');
    assert.equal(saved.size, 3);
});

test('Missing audio, blocked output, asset failure and a late response from a closed context stay silent', async () => {
    assert.equal(await createStageSfx({}).unlock(), false);
    const { env, contexts, voices, sfx } = audio();
    const readBank = env.fetch;
    env.fetch = async () => ({ ok: false });
    assert.equal(await sfx.unlock(), false);
    assert.equal(sfx.play('sprint'), false);
    let release;
    env.fetch = () => new Promise(resolve => { release = resolve; });
    const late = sfx.unlock();
    sfx.dispose();
    env.fetch = readBank;
    assert.equal(await sfx.unlock(), true);
    release({ ok: true, arrayBuffer: async () => 'obsolete' });
    assert.equal(await late, false);
    assert.equal(voices.length, 0);
    assert.equal(sfx.play('step'), true);
    assert.notEqual(voices[0].buffer, 'obsolete');
    contexts[1].state = 'suspended';
    contexts[1].onstatechange();
    assert.ok(voices[0].stopped);
    assert.equal(sfx.play('stride'), false);
    assert.equal(await sfx.unlock(), true);
    assert.equal(sfx.play('toString'), false);
    assert.equal(voices.length, 1);
});
