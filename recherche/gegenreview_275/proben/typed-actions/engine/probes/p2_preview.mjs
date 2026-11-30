// Q2: the check/preview against the real execution, on every state of the fixtures right before a player message
import { load, scenarios, user20, scripted } from './lib.mjs';
const root = process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, ai } = await load(root);
const { questsModel, inventoryModel, boardHere } = await import(`${root}/src/ui/model/panes.js`);
const { growthModel } = await import(`${root}/src/ui/model/growth.js`);
const SC = scenarios(root);
const chats = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: user20(root).chat };
const only = process.argv[2] ? process.argv[2].split(',') : null;

async function typed(chat, selection) {
    const calls = [], text = 'Aktion';
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
    let r, err = null;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls, { strict: false }) }); } catch (e) { err = e; }
    return { r, calls, err };
}
async function planned(chat, command, quote) {
    const calls = [];
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    let r, err = null;
    try { r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }) }], calls, { strict: false }) }); } catch (e) { err = e; }
    return { r, calls, err };
}
const resOf = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => e.t === 'cmd.resolved').map((e) => e.d);
const act = (kind, extra) => ({ type: 'activity', kind, what: null, minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: null, ...extra });
const stats = { states: 0, checks: 0, ok: 0, refused: 0, threw: 0, mutated: 0, okButExecRefused: 0, refusedButPlannedResolved: 0, llmCalls: 0 };
const seen = new Set();
for (const [name, chat] of Object.entries(chats)) {
    if (only && !only.includes(name)) continue;
    for (let n = 1; n <= chat.length; n++) {
        if (n < chat.length && !chat[n]?.is_user) continue;
        const base = chat.slice(0, n);
        const f = foldChat(base); const s = f.state;
        if (!s?.entities?.pc?.sheet || s.mode === 'creation') continue;
        stats.states++;
        const cands = [];
        for (const q of Object.values(s.quests || {}).filter((x) => x.status === 'active')) {
            if (q.kind === 'guild_contract') cands.push([{ kind: 'quest.turn_in', quest: q.id }, { type: 'quest.turn_in', quest: q.id }, 'I turn the contract in at the desk.']);
            cands.push([{ kind: 'quest.abandon', quest: q.id }, { type: 'quest.abandon', quest: q.id }, 'I give up the contract.']);
        }
        cands.push([{ kind: 'board.read' }, { type: 'board.read', rank: null }, 'I look over the contract board.']);
        const inv = inventoryModel(s, content, {});
        const people = (s.scene.present || []).filter((id) => id !== 'pc').slice(0, 2);
        const items = inv.groups.flatMap((g) => g.items).slice(0, 3);
        for (const to of people) for (const i of items) {
            cands.push([{ kind: 'give', object: i.id, to }, { type: 'give', object: i.id, to, qty: null }, `I hand the ${i.name} over.`]);
            if (i.units > 1) cands.push([{ kind: 'give', object: i.id, to, qty: 1 }, { type: 'give', object: i.id, to, qty: 1 }, `I hand one ${i.name} over.`]);
        }
        const g = growthModel(s, content);
        for (const o of g.offers) {
            if (o.kind === 'class') { for (const x of o.options.slice(0, 1)) cands.push([{ kind: 'development.accept', offer: x.id }, { type: 'development.accept', offer: x.id, replace: null }, 'I take that path.']); cands.push([{ kind: 'development.decline', offer: o.id }, { type: 'development.decline', offer: o.id }, 'No, I let it go.']); }
            else { cands.push([{ kind: 'development.accept', offer: o.id }, { type: 'development.accept', offer: o.id, replace: null }, 'I accept the new technique.']); cands.push([{ kind: 'development.decline', offer: o.id }, { type: 'development.decline', offer: o.id }, 'No, I keep my old way.']); }
        }
        const L = g.learning;
        for (const x of L.skills.slice(0, 2)) cands.push([{ kind: 'train', learn: x.id, minutes: 60 }, act('train', { learn: x.id }), `I practise ${x.name} for an hour.`]);
        for (const k of ['STR', 'INT']) cands.push([{ kind: 'train', learn: k, minutes: 120 }, act('train', { learn: k, minutes: 120 }), 'I train for two hours.']);
        for (const x of L.manuals) cands.push([{ kind: 'study', material: x.id, minutes: 60 }, act('study', { material: x.id }), `I study the ${x.name} for an hour.`]);
        for (const x of L.goals) cands.push([{ kind: 'train', learn: x.id, until: 'evening' }, act('train', { learn: x.id, minutes: null, until: 'evening' }), 'I go on with my training until evening.']);
        for (const x of L.teachers) cands.push([{ kind: 'train', teacher: x.id, learn: 'bolt', minutes: 60 }, act('train', { teacher: x.id, learn: 'bolt' }), 'I take my lesson for an hour.']);
        for (const [sel, cmd, quote] of cands) {
            stats.checks++;
            const snap = JSON.stringify(s);
            let v;
            try { v = ai.validateActionSelection({ id: 'x', ...sel }, s, content); } catch (e) { stats.threw++; console.log(`THREW ${name}@${n} ${JSON.stringify(sel)}: ${e.stack.split('\n').slice(0, 3).join(' | ')}`); continue; }
            if (JSON.stringify(s) !== snap) { stats.mutated++; console.log(`MUTATED ${name}@${n} ${JSON.stringify(sel)}`); }
            const fight = !!s.encounter || !!s.pending_combat?.length;
            if (v.ok) {
                stats.ok++;
                const a = structuredClone(base);
                const t = await typed(a, sel);
                stats.llmCalls += t.calls.length;
                const res = resOf(a), r = rec(a.at(-1));
                const bad = t.err || r?.action_error || !res.length || res.some((x) => ['refused', 'clarify', 'pending'].includes(x.status) && !x.done) || t.r?.action !== 'context';
                if (bad) { stats.okButExecRefused++; console.log(`PREVIEW-OK/EXEC-NOT ${name}@${n} ${JSON.stringify(sel)} -> action=${t.r?.action} err=${r?.action_error || t.err?.message || ''} res=${JSON.stringify(res)} calls=[${t.calls}] notice=${t.r?.notice || ''} panels=${JSON.stringify(t.r?.panels || '').slice(0, 300)}`); }
            } else {
                stats.refused++;
                if (fight || s.entities.pc.status === 'dead') continue;
                const b = structuredClone(base);
                const t = await planned(b, cmd, quote);
                const res = resOf(b), r = rec(b.at(-1));
                const good = !t.err && !r?.action_error && res.length && res.every((x) => !['refused', 'clarify', 'pending'].includes(x.status));
                const key = `${sel.kind}|${v.reason}|${res.map((x) => x.status + ':' + (x.reason || x.condition || '')).join(',')}`;
                if (good) { stats.refusedButPlannedResolved++; if (!seen.has(key)) { seen.add(key); console.log(`PREVIEW-REFUSED/PLANNED-RESOLVES ${name}@${n} ${JSON.stringify(sel)} reason="${v.reason}" planned res=${JSON.stringify(res)}`); } }
                else if (!seen.has(key)) { seen.add(key); console.log(`  both refuse ${name}@${n} ${sel.kind} "${v.reason}" | planned: ${res.map((x) => x.status + ':' + (x.reason || '')).join(',')} ${r?.action_error || ''} ${t.r?.action}`); }
            }
        }
    }
}
console.log(JSON.stringify(stats));
