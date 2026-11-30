// (a) scan of real play: for every message of the archive set, all pane/card models and the turn card of its turn;
// search for what the hero does not know; perturb hidden state and require the same output.
import fs from 'node:fs';
import { mod, content as loadContent, R } from './lib.mjs';
import { chatSet } from './chats.mjs';
import { renderAll } from './render.mjs';
import { secretsOf, searchIn, perturb, GROUPS } from './secrets.mjs';
const { foldChat } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs, turnCardHtml } = await mod('src/ui/view/turncard.js');
const { PERSON_FIELDS } = await mod('src/ui/model/people.js');
const content = await loadContent();
const only = process.argv[2] || null;
const hits = [], diffs = [], fields = [], numeric = [], throws = [];
const tally = { chats: 0, states: 0, cards: 0, cardsShown: 0, secretsSeen: {}, people: 0 };
const NUM = /\bHP\b|\bMP\b|\bSTA\b|Stufe|Level|\bL\d+\b|\bATK\b|\bDEF\b|\bXP\b|\d+\s*cp\b/;
for (const [name, chat] of chatSet()) {
    if (!chat || (only && !name.includes(only))) continue;
    tally.chats++;
    const pairs = new Map(turnPairs(chat, 99999).map(([u, r]) => [r, u]));
    let prev = null; const states = [];
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1);
        prev = f.state; states[i] = f.state;
        if (i % 40 === 39) { const full = foldChat(chat, i + 1).state; if (JSON.stringify(full) !== JSON.stringify(f.state)) throw new Error(`resumed fold differs at ${name} ${i}`); }
    }
    for (let i = 0; i < chat.length; i++) {
        const s = states[i];
        if (!s?.meta?.started || !s.entities?.pc?.sheet || chat[i].avereth_inactive) continue;
        tally.states++;
        const out = renderAll(s, content);
        for (const [k, v] of Object.entries(out)) if (String(v).startsWith('THROW')) throws.push({ name, i, k, v });
        let cardHtml = '', model = null;
        if (pairs.has(i)) {
            const u = pairs.get(i);
            model = turnChanges(u > 0 ? states[u - 1] : foldChat(chat, 0).state, s, chat[u].extra?.avereth || null, chat[i].extra?.avereth || null, content);
            cardHtml = turnCardHtml(model); tally.cards++; if (cardHtml) tally.cardsShown++;
            out.turncard = cardHtml; out.turncardDetails = JSON.stringify(model.details);
        }
        const secrets = secretsOf(s);
        for (const x of secrets) tally.secretsSeen[x.cat] = (tally.secretsSeen[x.cat] || 0) + 1;
        for (const [k, v] of Object.entries(out)) for (const h of searchIn(String(v), secrets)) hits.push({ name, i, surface: k, cat: h.cat, token: h.token, note: h.note });
        // structural: person fields and numbers on person cards
        const people = JSON.parse(out.peopleModel || '[]'); tally.people += people.length;
        for (const p of people) { const extra = Object.keys(p).filter((k) => !PERSON_FIELDS.includes(k)); if (extra.length) fields.push({ name, i, id: p.id, extra }); }
        const cards = (out.present || '').split('<div class="av-h">Am Boden')[0].split('<div class="av-h">Bekannt hier')[0];
        const m = NUM.exec(cards.replace(/<[^>]+>/g, ' ')); if (m) numeric.push({ name, i, match: m[0], around: cards.replace(/<[^>]+>/g, ' ').slice(Math.max(0, m.index - 60), m.index + 60) });
        // perturbation: all groups at once, then per group for the surfaces that changed
        const p = perturb(s); const out2 = renderAll(p, content);
        if (pairs.has(i)) {
            const u = pairs.get(i);
            const b0 = u > 0 ? states[u - 1] : foldChat(chat, 0).state;
            const m2 = turnChanges(perturb(b0), p, chat[u].extra?.avereth || null, chat[i].extra?.avereth || null, content);
            out2.turncard = turnCardHtml(m2); out2.turncardDetails = JSON.stringify(m2.details);
        }
        const changed = Object.keys(out).filter((k) => out[k] !== out2[k]);
        if (changed.length) for (const g of Object.keys(GROUPS)) {
            const pg = perturb(s, [g]); const og = renderAll(pg, content);
            if (pairs.has(i)) { const u = pairs.get(i); const b0 = u > 0 ? states[u - 1] : foldChat(chat, 0).state; const mg = turnChanges(perturb(b0, [g]), pg, chat[u].extra?.avereth || null, chat[i].extra?.avereth || null, content); og.turncard = turnCardHtml(mg); og.turncardDetails = JSON.stringify(mg.details); }
            for (const k of changed) if (og[k] !== out[k]) {
                const a = String(out[k]), b = String(og[k]); let j = 0; while (j < a.length && a[j] === b[j]) j++;
                diffs.push({ name, i, group: g, surface: k, was: a.slice(Math.max(0, j - 70), j + 90), now: b.slice(Math.max(0, j - 70), j + 90) });
            }
        }
    }
    process.stderr.write(`${name} done (${chat.length})\n`);
}
const res = { tally, hits, diffs, fields, numeric, throws };
fs.writeFileSync(`${R}/agents/secrecy-cards/scan_result${only ? `_${only.replace(/\W+/g, '_')}` : ''}.json`, JSON.stringify(res, null, 1));
const by = (arr, key) => arr.reduce((m, x) => { const k = key(x); m[k] = (m[k] || 0) + 1; return m; }, {});
console.log(JSON.stringify(tally, null, 1));
console.log('HITS by cat/surface', by(hits, (x) => `${x.cat} @ ${x.surface}`));
console.log('DIFFS by group/surface', by(diffs, (x) => `${x.group} @ ${x.surface}`));
console.log('extra person fields', fields.length, 'numeric on person cards', numeric.length, 'throws', throws.length, throws.slice(0, 3));
