// Q5: the background layer of .275 with a minimal page stub (no browser): what it does when the setting is absent, on,
// off, when SillyTavern's chat lock is set, when the folder has no picture, and with the player's own mapping.
// It is given a state and the settings values exactly as index.js scheduleBackground passes them.
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const calls = { fetch: 0, images: [] };
const mk = (id = '') => { const cls = new Set(); return { id, style: {}, attrs: {}, classList: { add: (c) => cls.add(c), remove: (c) => cls.delete(c), contains: (c) => cls.has(c) }, setAttribute(k, v) { this.attrs[k] = v; }, after() {}, prepend() {} }; };
let files = [];
globalThis.document = { createElement: () => mk(), getElementById: () => null, body: mk('body') };
globalThis.fetch = async (url) => { calls.fetch++; calls.url = url; return { ok: true, json: async () => files }; };
globalThis.Image = class { set src(v) { calls.images.push(v); queueMicrotask(() => this.onload?.()); } };
const root = ROOTS.p275;
const layerMod = await mod(root, 'src/ui/view/background_layer.js'), bg = await mod(root, 'src/ui/model/background.js'), host = await mod(root, 'src/host.js');
const content = await productContent(root);
const fx = fixtures();
const hall = host.foldChat(fx.s02_gildenbrett.chat).state;            // in the Guild hall of Alderwatch, by day
const seed = fx.s02_gildenbrett.chat[0].extra.avereth.events.find((e) => e.t === 'campaign.started').d.seed;
const headers = {};
// index.js: enabled = on && settings().sceneBackground !== false ; manual = settings().backgroundMap || {}
const run = async (label, settings, { locked = false, state = hall, chatChanged = true } = {}) => {
    const f0 = calls.fetch;
    const file = await layerMod.applySceneBackground({ state, content, enabled: settings.sceneBackground !== false, locked, manual: settings.backgroundMap || {}, campaign: seed, headers, chatChanged });
    const st = layerMod.sceneBackgroundState();
    console.log(`${label.padEnd(58)} → file ${JSON.stringify(file)} · layer on ${st.on} · why ${st.shown?.why ?? '-'} · folder requests ${calls.fetch - f0}`);
};
console.log('candidates at the hall by day:', bg.backgroundCandidates(hall, content, { manual: {}, campaign: seed }).map((c) => c.stem).join(', '));
files = [];
await run('setting absent (profile of .270), empty folder', {});
files = ['avereth_guild_hall.jpg', 'avereth_default.png', 'my_hall.webp'];
await run('setting absent (profile of .270), pictures in the folder', {});
await run('sceneBackground: false', { sceneBackground: false });
await run('sceneBackground: true, chat background locked in ST', { sceneBackground: true }, { locked: true });
await run('his own picture for this place (backgroundMap)', { sceneBackground: true, backgroundMap: { [bg.placeKey(hall, content, hall.scene.at, seed)]: 'my_hall.webp' } });
await run('his own picture, file no longer in the folder', { sceneBackground: true, backgroundMap: { [bg.placeKey(hall, content, hall.scene.at, seed)]: 'gone.jpg' } });
await run('no campaign in the chat (state null, as index.js passes it)', { sceneBackground: true }, { state: null });
const night = structuredClone(hall); night.clock.minute = 23 * 60;
files = ['avereth_guild_hall.jpg', 'avereth_guild_hall_night.jpg'];
await run('at night, with a night variant', { sceneBackground: true }, { state: night });
console.log('folder endpoint asked:', calls.url, '| images loaded:', JSON.stringify(calls.images));
console.log('placeKey of a fixed place:', bg.placeKey(hall, content, hall.scene.at, seed), '| of a generated place:', (() => { const s = host.foldChat(fx.s08_handel.chat).state; return bg.placeKey(s, content, s.scene.at, 'SEED'); })());
