// r2-page (A): the hostile-string probe of round 1 (hostile.mjs: every display text of a folded state gets a payload that
// breaks out of element text, both attribute quotings, SVG text/title and a template) re-checked with parse5 7.1.2, the
// WHATWG-conformant HTML parser of the SillyTavern sandbox's node_modules (read only), instead of the hand tokenizer.
// Every HTML string written by the pure views and by the real composer (all panes, all second steps) is parsed as a
// fragment of a <div>; reported: any element or attribute that the product does not write itself (an element named
// img/script/iframe/xss-el, an on* attribute, data-pwn, src, href), and whether each hostile marker comes back intact as
// text or attribute value (double escaping would show as "&amp;"/"&lt;" in the decoded text).
// Usage: node xss_parse5.mjs [step]
import { createRequire } from 'node:module';
import { load, scenarios, user20, prefixStates, renderPure } from './lib.mjs';
import { mutate, idsOf, tail, MARK } from './hostile.mjs';
import { mountComposer, PANES, SECOND_STEPS } from './composer_harness.mjs';
const require = createRequire(import.meta.url);
const { parseFragment } = await import('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/st_sandbox/SillyTavern/node_modules/parse5/dist/index.js');
const L = await load();
const step = Number(process.argv[2] || 6);
const BAD_TAGS = new Set(['img', 'script', 'iframe', 'xss-el', 'i', 'object', 'embed']);
const stats = { strings: 0, bytes: 0, elements: 0, injected: [], markersIntact: new Set(), markersMangled: [] };
function check(html, where) {
  stats.strings++; stats.bytes += html.length;
  const frag = parseFragment(html);
  const walk = (n) => {
    if (n.nodeName === '#text') { verify(n.value, where, 'text'); return; }
    if (n.tagName) {
      stats.elements++;
      if (BAD_TAGS.has(n.tagName)) stats.injected.push(`${where}: <${n.tagName}>`);
      for (const a of n.attrs || []) {
        if (/^on/i.test(a.name) || ['data-pwn', 'src', 'href', 'srcdoc', 'formaction'].includes(a.name) || (!/^[a-z][a-z0-9-]*$/.test(a.name) && !['viewBox', 'refX', 'refY', 'markerWidth', 'markerHeight'].includes(a.name))) stats.injected.push(`${where}: <${n.tagName} ${a.name}>`);
        verify(a.value, where, `@${a.name}`);
      }
    }
    for (const c of n.childNodes || []) walk(c);
    if (n.content) walk(n.content);
  };
  walk(frag);
}
function verify(text, where, ctx) {
  for (const m of text.matchAll(MARK)) {
    const n = Number(m[1]), rest = text.slice(m.index + m[0].length), want = tail(n);
    let k = 0; while (k < want.length && k < rest.length && rest[k] === want[k]) k++;
    if (k === want.length || k === rest.length) stats.markersIntact.add(n);
    else if (/^&(amp|lt|gt|quot|#39);/.test(rest.slice(k))) stats.markersMangled.push(`${where} ${ctx}: marker ${n} escaped twice: ${JSON.stringify(rest.slice(k, k + 20))}`);
  }
  MARK.lastIndex = 0;
}
const chats = [...Object.entries(scenarios()).map(([k, v]) => [k, v.chat]), ['user20', user20().chat]];
let states = 0, mounts = 0, cards = 0;
for (const [label, chat] of chats) {
  for (const { end, state } of prefixStates(L.host, chat, { step })) {
    states++;
    const idSet = idsOf(state);
    for (const mode of ['suffix', 'prefix']) {
      const h = mutate(state, { mode, idSet });
      for (const o of renderPure(L, h)) if (typeof o.html === 'string') check(o.html, `${label}@${end} ${mode} ${o.name}`);
      if (!state.meta?.started) continue;
      const c = await mountComposer(L, { getState: () => h, chat: [] }); mounts++;
      try {
        c.api.refresh();
        for (const p of PANES) { if (!c.openTab(p)) continue; for (const sel of SECOND_STEPS) { const b = c.pane(p)?.querySelectorAll(sel)?.[0]; if (b && !b.disabled) b.click(); } }
        c.api.refresh();
      } catch (e) { stats.injected.push(`EXCEPTION ${label}@${end}: ${e.message}`); }
      for (const w of c.dom.writes) check(w.html, `${label}@${end} ${mode} ${w.label}`);
    }
  }
  for (const [u, r] of L.turncard.turnPairs(chat, 1e9)) {
    const before = L.host.foldChat(chat, u), after = L.host.foldChat(chat, r + 1);
    if (before.failures.length || after.failures.length) continue;
    const idSet = idsOf(after.state); for (const id of idsOf(before.state)) idSet.add(id);
    const args = [before.state, after.state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null].map((x) => (x ? mutate(x, { mode: 'suffix', idSet }) : x));
    const html = L.turncard.turnCardHtml(L.changes.turnChanges(...args, L.content));
    if (html) { cards++; check(html, `${label} turn ${u}/${r}`); }
  }
}
console.log(`parse5 check: ${states} states (every ${step}th prefix of ${chats.length} chats) x 2 payload positions; ${mounts} composer mounts; ${cards} hostile turn cards`);
console.log(`HTML strings ${stats.strings}, ${stats.bytes} bytes, elements ${stats.elements}; injected elements/attributes: ${stats.injected.length}; hostile markers intact: ${stats.markersIntact.size}; escaped twice: ${stats.markersMangled.length}`);
for (const x of stats.injected.slice(0, 10)) console.log('  INJECTED', x);
for (const x of stats.markersMangled.slice(0, 10)) console.log('  MANGLED', x);
// positive control: the same parser on a deliberately unescaped producer must report
const ctl = parseFragment(`<span title="x${tail(1)}">y${tail(1)}</span>`);
const tags = []; const w2 = (n) => { if (n.tagName) tags.push(n.tagName + (n.attrs || []).map((a) => ' ' + a.name).join('')); (n.childNodes || []).forEach(w2); }; w2(ctl);
console.log('positive control (unescaped):', tags.join(' | '));
