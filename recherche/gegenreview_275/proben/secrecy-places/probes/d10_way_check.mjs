// Q6 (D10): the combined way out. Before sending, the choices are the same with and without a hidden danger on the way
// (a hidden trap, a hidden bar); at sending, the GO handler's own way check decides on the full state.
// The hidden things are put into the chat as events of the last record (as the product's own test does for feat.9).
import fs from 'node:fs';
import path from 'node:path';
import { gunzipSync } from 'node:zlib';
import { foldChat, rec, content, uiSnapshot, ser, diffPaths, T, ENGINE } from './lib_ui.mjs';
const { prepareGenerationAsync } = await import(path.join(ENGINE, 'src/v4/runtime.js'));
const FX = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const HALL = 'loc.alderwatch.guild_hall', S1 = 'loc.old_crown_catacombs.l1_s1', S2 = 'loc.old_crown_catacombs.l1_s2';
const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
const variants = {
    'no hidden danger (the trap feat.1 removed)': (chat) => { const ev = rec(chat[48]).events; ev.push({ t: 'feature.set', d: { feature: { ...foldChat(chat).state.features['feat.1'], hidden: false, status: 'disabled', found: { turn: 1, minute: 1, how: 'test' } } } }); },
    'the archived state: hidden trap feat.1 in part 2': () => {},
    'plus a hidden bar on the way part 2 -> part 1': (chat) => { const s = foldChat(chat).state; const l = Object.values(s.links).find((x) => [x.a, x.b].includes(S1) && [x.a, x.b].includes(S2)); const ev = rec(chat[48]).events; ev.push({ t: 'feature.set', d: { feature: { id: 'feat.8', at: S2, name: 'hidden portcullis', kind: 'obstacle', hidden: true, status: 'active', trigger: null, stat: 'STR', difficulty: 'hard', harm: null, on: null, since: { turn: 21, minute: 800 }, found: null, history: [], by: 'test' } } }); ev.push({ t: 'link.set', d: { link: { ...l, feature: 'feat.8' } } }); },
};
let ref = null;
for (const [name, prep] of Object.entries(variants)) {
    const chat = upTo(48); prep(chat);
    const s = foldChat(chat).state;
    const out = T.travelOptions(s, content).options.filter((o) => o.group === 'out' || /Zum Ausgang/.test(o.label));
    const ui = ser(out.map(({ key, label, sub, tags, disabled, rank, scope, more }) => ({ key, label, sub, tags, disabled, rank, scope, more })));
    if (name.startsWith('the archived')) ref = ser(uiSnapshot(s));
    chat.push({ mes: '#go ' + HALL, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: async () => { throw new Error('no model call expected'); } });
    const r = rec(chat[49]);
    const o = r.events.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    console.log(`\n== ${name}\n   before sending: ${out.map((x) => `${x.label}${x.disabled ? ` [GESPERRT: ${x.disabled}]` : ' [offen]'}`).join(' | ')}`);
    console.log(`   after sending "#go ${HALL}" (the GO handler): ${r.action_error ? 'refused: ' + JSON.stringify(r.action_error) : ''}gos ${JSON.stringify((o?.auth?.gos || []).map((g) => ({ to: g.to, stop: g.stop || null, mode: g.mode })))}; springs ${JSON.stringify((o?.conditionals || []).filter((k) => k.kind === 'spring').map((k) => [k.feature, k.success, !!k.passed]))}; refusals ${JSON.stringify((o?.resolutions || []).filter((x) => x.status !== 'done').map((x) => [x.type, x.status, String(x.reason || x.text || '').slice(0, 140)]))}`);
    variants[name].ui = ui;
}
const uis = Object.values(variants).map((v) => v.ui);
console.log('\nthe cards of the way out before sending, variants 2 and 3 identical:', uis[1] === uis[2], '| (variant 1 differs only by the known, spent trap: no card text involved:', uis[0] === uis[1], ')');
