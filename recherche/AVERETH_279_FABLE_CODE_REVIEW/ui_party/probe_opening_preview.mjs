import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const P = process.env.AVERETH_ENGINE; if (!P) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts von 646f13ad zeigen.'); process.exit(2); }
const { loadProductContent } = await import(P + '/tests/helpers.js');
const { foldChat, rec } = await import(P + '/src/host.js');
const { prepareGenerationAsync } = await import(P + '/src/v4/runtime.js');
const { validateActionSelection, actionBands } = await import(P + '/src/action_input.js');
const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276_full.jsonl.gz')).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const A = 'mon.creaturegrave_ghoul_1';
const s0 = foldChat(chat, 57).state;
console.log('full input', JSON.stringify(chat[57].extra.avereth_action_input));
const sel = { id: 'p1', kind: 'phase', steps: [{ id: 'p1', kind: 'attack', skill: 'mage.arcane_wave', approach: false, target: A, band: 'MEDIUM' }, { kind: 'move', id: 'p2', dir: 'away', target: null }] };
const v = validateActionSelection(sel, s0, content);
console.log('HUD check of the selection before sending:', v.ok, v.reason || '', JSON.stringify(v.preview), 'expected_band', v.mapped?.intent?.phase?.[0]?.expected_band);
console.log('HUD bands for the wave:', JSON.stringify(actionBands({ id: 'x', kind: 'attack', skill: 'mage.arcane_wave' }, s0, content)));
const c = structuredClone(chat.slice(0, 58));
delete c[57].extra.avereth;
c[57].extra.avereth_action_input.selection = sel;
const calls = [];
let r;
try { r = await prepareGenerationAsync(c, content, { type: 'normal', llm: async (req) => { calls.push(req.purpose); throw new Error('no model'); } }); } catch (e) { console.log('THROW', e.message); }
console.log('action', r?.action, r?.reason || r?.text || '', 'calls', calls);
const ev = rec(c[57])?.events || [];
const o = ev.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
console.log('events', ev.map(e => e.t).join(','));
if (o) { console.log('illegal:', o.illegal, '| next:', o.next, '| started:', JSON.stringify(o.started)); for (const x of o.records || []) console.log('   ', x.round, x.actor, x.kind, x.skill_name || '', x.change || '', x.strikes ? 'dmg ' + x.strikes.map(k => k.final).join(',') : ''); }
const s1 = foldChat(c).state;
console.log('after: encounter', !!s1.encounter, 'round', s1.encounter?.round, 'current', s1.encounter?.current, 'pc mp', s1.entities.pc.sheet.mp, 'before', s0.entities.pc.sheet.mp, 'A band', s1.encounter?.combatants[A]?.current.band);
if (r?.context) console.log('CONTEXT excerpt:', String(r.context).split('\n').filter(l => /illegal|NOT|not possible|refus|Turn|band/i.test(l)).slice(0, 12).join('\n'));
else console.log('result keys', r && Object.keys(r));
