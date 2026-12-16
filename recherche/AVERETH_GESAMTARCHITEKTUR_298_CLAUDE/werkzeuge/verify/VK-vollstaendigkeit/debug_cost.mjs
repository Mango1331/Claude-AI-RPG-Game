// Cost of what renderDebug does per call (validateState + event count over chat), on a real user chat folded at A0.
import fs from 'node:fs';
const A = '/home/user/a0/avereth-engine/';
const { foldChat, messageEvents } = await import(A + 'src/host.js');
const { validateState } = await import(A + 'src/validate.js');
const f = process.argv[2];
const chat = fs.readFileSync(f, 'utf8').split('\n').filter(Boolean).slice(1).map(l => JSON.parse(l));
const { state } = foldChat(chat);
// content as the product loads it (ruleset of the campaign); fall back to helper if needed
const cm = await import(A + 'src/content.js');
const content = await cm.loadContentPack(async n => JSON.parse(fs.readFileSync(A + 'content/' + n, 'utf8')));
const N = 30; let t0 = performance.now(); let probs;
for (let i = 0; i < N; i++) probs = validateState(state, content);
const v = (performance.now() - t0) / N;
t0 = performance.now(); let ev;
for (let i = 0; i < N; i++) ev = chat.reduce((a, m) => a + messageEvents(m).length, 0);
const c = (performance.now() - t0) / N;
console.log('msgs', chat.length, 'validateState ms', v.toFixed(2), 'problems', probs.length, 'eventcount ms', c.toFixed(2), 'events', ev);
