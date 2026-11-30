// r2-page (A): the values the views interpolate WITHOUT escaping (hub.js:31 hp/max, :147 o.qty, :171/:182 i.units,
// :210 x.value; components.js:37-39 meter numbers; background_layer.js:59-64 the CSS url). (1) What the engine books when
// the extractor reports a hostile quantity for a new object (archived User20 reply 20, its own extractor answer with only
// qty changed). (2) The guard of each sink with hostile values, run through the product's own functions.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { load, user20 } from './lib.mjs';
const L = await load();
const U = user20();
const { processReplyAny, runExtraction } = L.runtime;
const { parseFragment } = await import('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/st_sandbox/SillyTavern/node_modules/parse5/dist/index.js');
const elems = (html) => { const out = []; const w = (n) => { if (n.tagName) out.push(n.tagName + (n.attrs || []).filter((a) => /^on/.test(a.name)).map((a) => ' ' + a.name).join('')); (n.childNodes || []).forEach(w); }; w(parseFragment(html)); return out; };
const scripted = (q) => async ({ purpose }) => { const n = q.shift(); assert.equal(n?.purpose, purpose); return n.content; };
for (const qty of ['2"><img src=x onerror=alert(1)>', '3 <img src=x onerror=alert(2)>', 3, '7']) {
  const i = 20, chat = structuredClone(U.chat.slice(0, i + 1)), answers = structuredClone(U.answers[String(i)]);
  const ex = answers.find((a) => a.purpose === 'extract'); const rep = JSON.parse(ex.content);
  const o = rep.deltas.find((d) => d.type === 'object.new'); o.qty = qty; ex.content = JSON.stringify(rep);
  delete chat[i].extra.avereth; processReplyAny(chat, i, L.content, {}); await runExtraction(chat, i, L.content, scripted(answers));
  const s = L.host.foldChat(chat).state, booked = Object.values(s.objects).find((x) => x.id.startsWith('obj.t20.'));
  const pm = L.panes.presentModel(s, L.content), g = pm.ground.find((x) => x.id === booked?.id);
  const html = L.hub.presentHtml(pm, null);
  console.log(`object.new qty ${JSON.stringify(qty)} -> booked qty ${JSON.stringify(booked?.qty)} (${typeof booked?.qty}); ground row qty ${JSON.stringify(g?.qty)}; elements in "Am Boden": ${JSON.stringify(elems(html.slice(html.indexOf('Am Boden'))).filter((t) => !['div', 'small', 'ul', 'li', 'button'].includes(t)))}`);
}
// (2) the sinks' own guards with hostile values of every JS type a JSON report can carry
const vals = ['5"><img src=x onerror=alert(3)>', '<img src=x onerror=alert(4)>', ['5"><b onmouseover=alert(5)>'], { valueOf: undefined }, '2', [7], 1e21, null];
for (const v of vals) {
  const present = L.hub.presentHtml({ people: [], ground: [{ id: 'obj.x', name: 'thing', qty: v, unit: null, take: false, sale: false, why: null }], features: [] });
  const inv = L.hub.inventoryHtml({ worn: [], groups: [{ key: 'tool', label: 'T', items: [{ id: 'obj.y', name: 'y', units: v, use: 'tool', give: true, drop: true }] }], people: [{ id: 'npc.a', label: 'A' }], calm: true }, { pending: { kind: 'give', id: 'obj.y' } });
  const meter = L.components.meter('hp', v, v);
  const bad = [...elems(present), ...elems(inv), ...elems(meter)].filter((t) => ['img', 'b', 'script'].includes(t.split(' ')[0]) || / on[a-z]+/.test(t));
  console.log(`hostile ${JSON.stringify(v)?.slice(0, 40)} in ground qty / item units / meter: injected ${JSON.stringify(bad)}`);
}
// the CSS url of the background layer: encodeURIComponent of the file name inside url("backgrounds/…")
for (const f of ['a") ; background:url(javascript:alert(1)', 'x\\" y.jpg', "o'neil (2).png", 'line\nbreak.jpg', 'ü ß #?.webp']) {
  const url = `backgrounds/${encodeURIComponent(f)}`, css = `url("${url}")`;
  console.log(`bg file ${JSON.stringify(f)} -> ${css}  one url token: ${/^url\("backgrounds\/[A-Za-z0-9%\-_.!~*'()]*"\)$/.test(css)}`);
}
