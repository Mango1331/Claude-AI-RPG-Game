import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const P = process.env.AVERETH_ENGINE; if (!P) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts von 646f13ad zeigen.'); process.exit(2); }
const { loadProductContent } = await import(P + '/tests/helpers.js');
const { createProjection } = await import(P + '/src/ui/projection.js');
const { turnPairs, turnCardHtml, decorateTurnCards } = await import(P + '/src/ui/view/turncard.js');
const { turnChanges } = await import(P + '/src/ui/model/turn_changes.js');
const content = await loadProductContent();
for (const f of ['user21_276_full.jsonl.gz']) {
    const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/' + f)).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
    const proj = createProjection();
    const pairs = turnPairs(chat, 999);
    const models = proj.turns(chat, pairs, (b, a, u, r) => turnChanges(b, a, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
    let cards = 0, ent = 0, det = 0, dupDetail = 0;
    for (const [, r] of pairs) {
        const m = models.get(r), html = turnCardHtml(m);
        if (!html) continue; cards++;
        if (/&quot;|&#39;/.test(html)) ent++;
        if (m.details.length) det++;
        if (m.details.some(d => /^(arrive|expected) abgelehnt/.test(d)) && m.items.some(i => /Reise unterbrochen|Nicht angekommen/.test(i.text))) dupDetail++;
    }
    console.log(f, 'turns', pairs.length, 'cards', cards, '| cards whose HTML holds &quot; or &#39; (never equal to innerHTML read back):', ent, '| cards with Details:', det);
    const ex = [...models.values()].filter(Boolean).map(m => turnCardHtml(m)).find(h => /&#39;|&quot;/.test(h));
    console.log('example:', ex?.match(/.{0,60}(&#39;|&quot;).{0,40}/)?.[0]);
}
// what decorateTurnCards does on a second pass over an unchanged chat, with a DOM that serializes like a browser
// (text nodes: only & < > escaped; an opened <details> carries open="")
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276_full.jsonl.gz')).toString().split('\n').slice(1).filter(Boolean).map((l) => JSON.parse(l));
const browserSerialize = (html) => html.replace(/&quot;/g, '"').replace(/&#39;/g, "'");
let writes = 0;
const mk = () => { let stored = ''; const el = { dataset: {}, className: '', setAttribute() {}, remove() {}, get innerHTML() { return stored; }, set innerHTML(v) { writes++; stored = browserSerialize(v); }, open(v) { stored = stored.replace('<details class="av-more av-turncard-details">', '<details class="av-more av-turncard-details" open="">'); } }; return el; };
const cardsBy = new Map();
const root = { createElement: () => mk(), querySelectorAll: () => [...cardsBy.values()], querySelector: (sel) => { const id = /mesid="(\d+)"/.exec(sel)[1]; return { querySelector: (q) => q === '.av-turncard' ? cardsBy.get(id) || null : { after(c) { cardsBy.set(id, c); } } }; } };
const proj = createProjection();
decorateTurnCards({ chat, projection: proj, content, root }); const first = writes; writes = 0;
decorateTurnCards({ chat, projection: proj, content, root }); const second = writes; writes = 0;
for (const c of cardsBy.values()) c.open();
decorateTurnCards({ chat, projection: proj, content, root });
console.log('cards', cardsBy.size, '| innerHTML writes: first pass', first, '· second pass, nothing changed', second, '· third pass after the player opened every Details', writes);
