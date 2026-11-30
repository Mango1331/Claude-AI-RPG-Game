// Q5: the turn cards of .275 on an older chat with a minimal page stub: how many cards, and nothing of the chat changes
// (no record, no display_text, no new key on a message). decorateTurnCards is what index.js calls when the setting is on.
import { ROOTS, mod, productContent, fixtures, canonical, sha } from './lib.mjs';
const root = ROOTS.p275;
const proj = await mod(root, 'src/ui/projection.js'), card = await mod(root, 'src/ui/view/turncard.js');
const content = await productContent(root);
for (const name of ['user20', 's01_stadt', 's07_kampf', 's09_party']) {
    const chat = structuredClone(fixtures()[name].chat);
    const before = sha(canonical(chat)), keys = sha(canonical(chat.map((m) => [Object.keys(m).sort(), Object.keys(m.extra || {}).sort()])));
    const cards = [];
    const mesOf = new Map();
    const el = () => { const e = { dataset: {}, attrs: {}, className: '', innerHTML: '', setAttribute(k, v) { this.attrs[k] = v; }, remove() { const i = cards.indexOf(this); if (i >= 0) cards.splice(i, 1); } }; return e; };
    const doc = {
        createElement: () => el(),
        querySelector: (sel) => { const id = /mesid="(\d+)"/.exec(sel)?.[1]; if (id == null) return null; if (!mesOf.has(id)) { const text = { after(c) { mes.card = c; cards.push(c); } }; const mes = { card: null, querySelector: (s) => (s === '.av-turncard' ? mes.card : s === '.mes_text' ? text : null) }; mesOf.set(id, mes); } return mesOf.get(id); },
        querySelectorAll: () => [...cards],
    };
    const projection = proj.createProjection({ verify: true });
    const n1 = card.decorateTurnCards({ chat, projection, content, root: doc });
    const html1 = cards.map((c) => c.innerHTML).join('|');
    const n2 = card.decorateTurnCards({ chat, projection, content, root: doc });   // a second render: the same cards, nothing doubled
    const st = projection.stats();
    console.log(`${name.padEnd(14)} cards ${n1} (again ${n2}, elements ${cards.length}, same html ${html1 === cards.map((c) => c.innerHTML).join('|')}) · chat unchanged ${sha(canonical(chat)) === before} · message keys unchanged ${sha(canonical(chat.map((m) => [Object.keys(m).sort(), Object.keys(m.extra || {}).sort()]))) === keys} · projection folds ${st.folds}, mismatches ${st.mismatches.length}`);
}
