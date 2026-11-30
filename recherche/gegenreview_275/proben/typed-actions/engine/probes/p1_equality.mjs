// Q1: typed (hud_roleplay) vs planned free text of the same command: complete records compared
import { load, scenarios, user20, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { questsModel, inventoryModel, boardHere } = await import(`${root}/src/ui/model/panes.js`);
const { growthModel } = await import(`${root}/src/ui/model/growth.js`);
const SC = scenarios(root);
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: user20(root).chat };

async function typed(chat, selection, { text = 'Aktion', mode = 'hud_roleplay', answers = [] } = {}) {
    const calls = [];
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode, selection: { id: 'sel-1', ...selection }, text, label: text } } });
    let r, err = null;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls, { strict: false }) }); } catch (e) { err = e; }
    return { r, calls, err };
}
async function planned(chat, commands, quote, answers = []) {
    const calls = [];
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    let r, err = null;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }, ...structuredClone(answers)], calls, { strict: false }) }); } catch (e) { err = e; }
    return { r, calls, err };
}
const strip = (e) => {
    const d = structuredClone(e.d);
    if (e.t === 'cmd.resolved') delete d.quote;
    if (e.t === 'outcome.recorded') {
        const o = d.outcome || {};
        for (const x of o.resolutions || []) delete x.quote;
        // the lines quote his words: compare without the quoted part
        o.actions = (o.actions || []).map((a) => a.replace(/"[^"]*"/g, '"…"'));
        o.extra = (o.extra || []).map((a) => a.replace(/"[^"]*"/g, '"…"'));
    }
    return { t: e.t, d, ...(e.rng_to != null ? { rng_to: e.rng_to } : {}) };
};
const events = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map(strip);
const diff = (a, b) => {
    const out = [];
    const n = Math.max(a.length, b.length);
    for (let i = 0; i < n; i++) if (JSON.stringify(a[i]) !== JSON.stringify(b[i])) out.push({ i, typed: a[i]?.t, planned: b[i]?.t, a: JSON.stringify(a[i])?.slice(0, 600), b: JSON.stringify(b[i])?.slice(0, 600) });
    return out;
};
let cases = 0, equal = 0, unequal = 0;
async function compare(tag, base, selection, command, quote, { text } = {}) {
    cases++;
    const a = structuredClone(base), b = structuredClone(base);
    const s = foldChat(base).state;
    const v = ai.validateActionSelection({ id: 'x', ...selection }, s, content);
    const ta = await typed(a, selection, { text: text || 'Aktion' });
    const tb = await planned(b, [{ seq: 1, ...command, quote }], quote);
    const ea = events(a), eb = events(b);
    const ra = rec(a.at(-1)), rb = rec(b.at(-1));
    const d = diff(ea, eb);
    const resA = (ra?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}`).join(',');
    const resB = (rb?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.type}:${e.d.status}${e.d.reason ? '(' + e.d.reason + ')' : ''}`).join(',');
    const ok = !d.length && !ta.err && !tb.err && !ta.calls.includes('plan');
    if (ok) equal++; else unequal++;
    console.log(`${ok ? 'EQUAL  ' : 'DIFFER '} ${tag} | check=${v.ok ? 'ok' : 'REFUSED:' + v.reason} | typed calls=[${ta.calls}] action=${ta.r?.action} err=${ra?.action_error || ta.err?.message || ''} res=${resA} n=${ea.length} | planned calls=[${tb.calls}] action=${tb.r?.action} err=${rb?.action_error || tb.err?.message || ''} res=${resB} n=${eb.length}`);
    for (const x of d.slice(0, 4)) console.log('     ', JSON.stringify(x).slice(0, 1400));
    return { a, b, ta, tb };
}
const picks = [['s01_stadt', 15], ['s01_stadt', 17], ['s01_stadt', 67], ['s01_stadt', 71], ['s07_kampf', 25], ['s07_kampf', 49], ['s07_kampf', 75], ['s08_handel', 31], ['s08_handel', 47], ['s08_handel', 55], ['s09_party', 33], ['s10_charakter', 83], ['s10_charakter', 89], ['u20', 53]];
for (const [name, n] of picks) {
    const base = structuredClone(chats[name].slice(0, n));
    const s = foldChat(base).state;
    console.log(`\n##### ${name}@${n} at=${s.scene.at} clock=${s.clock.minute % 1440}`);
    for (const q of questsModel(s, content)) {
        if (q.turnIn?.ok) await compare(`turn_in ${q.id}`, base, { kind: 'quest.turn_in', quest: q.id }, { type: 'quest.turn_in', quest: q.id }, 'I turn the contract in at the desk.');
        if (q.abandon) await compare(`abandon ${q.id}`, base, { kind: 'quest.abandon', quest: q.id }, { type: 'quest.abandon', quest: q.id }, 'I give up the contract.');
    }
    if (boardHere(s)) await compare('board.read', base, { kind: 'board.read' }, { type: 'board.read', rank: null }, 'I look over the contract board.');
    const inv = inventoryModel(s, content, {});
    const to = inv.people[0]?.id;
    if (to) {
        let done = 0;
        for (const g of inv.groups) for (const i of g.items) {
            if (!i.give || done >= 4) continue;
            done++;
            const name2 = s.entities[to].name || 'them';
            await compare(`give ${i.id} (${i.units}u) -> ${to} noqty`, base, { kind: 'give', object: i.id, to }, { type: 'give', object: i.id, to, qty: null }, `I hand the ${i.name} to ${name2}.`, { text: `Geben: ${i.name}` });
            if (i.units > 1) await compare(`give ${i.id} qty1`, base, { kind: 'give', object: i.id, to, qty: 1 }, { type: 'give', object: i.id, to, qty: 1 }, `I hand one ${i.name} to ${name2}.`, { text: `Geben: ${i.name}` });
        }
    }
    const g = growthModel(s, content);
    for (const o of g.offers) {
        if (o.kind === 'class') {
            for (const x of o.options.slice(0, 1)) await compare(`accept class ${x.id}`, base, { kind: 'development.accept', offer: x.id }, { type: 'development.accept', offer: x.id, replace: null }, 'I take that path.');
            await compare(`decline class ${o.id}`, base, { kind: 'development.decline', offer: o.id }, { type: 'development.decline', offer: o.id }, 'No, I let it go.');
        } else {
            await compare(`accept ${o.id}`, base, { kind: 'development.accept', offer: o.id }, { type: 'development.accept', offer: o.id, replace: null }, 'I accept the new technique.');
            await compare(`decline ${o.id}`, base, { kind: 'development.decline', offer: o.id }, { type: 'development.decline', offer: o.id }, 'No, I keep my old way.');
        }
    }
    if (g.calm) {
        const L = g.learning;
        const act = (kind, extra) => ({ type: 'activity', kind, what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, ...extra });
        for (const x of L.skills.slice(0, 1)) await compare(`train skill ${x.id}`, base, { kind: 'train', learn: x.id, minutes: 60 }, act('train', { learn: x.id }), `I practise ${x.name} for an hour.`);
        await compare('train STR until evening', base, { kind: 'train', learn: 'STR', until: 'evening' }, act('train', { learn: 'STR', minutes: null, until: 'evening' }), 'I train my strength until evening.');
        for (const x of L.manuals.slice(0, 1)) await compare(`study manual ${x.id}`, base, { kind: 'study', material: x.id, minutes: 60 }, act('study', { material: x.id }), `I study the ${x.name} for an hour.`);
        for (const x of L.goals.slice(0, 1)) await compare(`continue goal ${x.id}`, base, { kind: 'train', learn: x.id, minutes: 60 }, act('train', { learn: x.id }), 'I go on with my training for an hour.');
    }
}
console.log(`\ncases=${cases} equal=${equal} unequal=${unequal}`);
