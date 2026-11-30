// Turn helpers shared by the probes (offline: every model call is scripted or forbidden).
export function makeTurns(E) {
    const { content, foldChat, rec } = E;
    const { prepareGenerationAsync } = E.runtime;
    const { actionPrefix, validateActionSelection, hudCommands } = E.ai;
    const state = (chat) => foldChat(chat).state;
    const forbid = async ({ purpose }) => { throw new Error('unexpected model request: ' + purpose); };
    const scripted = (queue, calls = []) => async (req) => {
        calls.push(req.purpose);
        const next = queue.shift();
        if (!next || next.purpose !== req.purpose) throw new Error(`unexpected ${req.purpose} call (next scripted: ${next?.purpose})`);
        return typeof next.content === 'function' ? next.content(req) : next.content;
    };
    /** A '#' command or plain message as the composer sends it. */
    async function system(chat, text, llm = forbid, type = 'normal') {
        chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
        return run(chat, llm, type);
    }
    async function run(chat, llm = forbid, type = 'normal') {
        try { return await prepareGenerationAsync(chat, content, { type, llm }); } catch (e) { return { thrown: String(e.message) }; }
    }
    /** A typed selection bound to a new player message (what the composer's reserve/bind stores). */
    function typedMessage(chat, selection, { text = null, label = 'probe', mode = 'hud_roleplay', id = 'sel-1' } = {}) {
        const sel = { id, ...selection };
        const input = { v: 1, id: 'input-' + id, revision: 1, base_revision: actionPrefix(chat), mode, selection: sel, text: text ?? label, label };
        chat.push({ is_user: true, is_system: false, mes: text ?? label, extra: { avereth_action_input: input } });
        return input;
    }
    async function typed(chat, selection, opts = {}) {
        const input = typedMessage(chat, selection, opts);
        const r = await run(chat, opts.llm || forbid);
        return { input, r };
    }
    /** Free text with a scripted planner answer. */
    async function planned(chat, commands, text, extraCalls = []) {
        chat.push({ mes: text, is_user: true, is_system: false, extra: {} });
        const calls = [];
        const r = await run(chat, scripted([{ purpose: 'plan', content: JSON.stringify({ commands }) }, ...extraCalls], calls));
        return { r, calls };
    }
    const record = (chat) => rec(chat.at(-1));
    const events = (chat) => record(chat)?.events || [];
    const brief = (chat, types = null) => events(chat).filter((e) => !types || types.includes(e.t)).map((e) => `${e.t} ${JSON.stringify(e.d).slice(0, 220)}`);
    const outcome = (chat) => events(chat).findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    const MONEY = ['coin.changed', 'object.moved', 'object.created', 'object.consumed', 'item.changed', 'transaction.completed', 'offer.closed', 'decision.opened', 'decision.closed', 'party.claim', 'party.member', 'party.agreement', 'service.granted'];
    /** Units of everything by holder, and coin by entity: the ledger a flow must balance. */
    function ledger(s) {
        const units = {};
        for (const o of Object.values(s.objects || {})) {
            const h = o.holder?.entity ? `E:${o.holder.entity}` : o.holder?.loc ? `L:${o.holder.loc}` : `X:${JSON.stringify(o.holder)}`;
            const key = `${o.name}`;
            (units[key] ||= {})[h] = (units[key][h] || 0) + (o.qty ?? 1);
        }
        for (const [k, n] of Object.entries(s.entities.pc.sheet.inventory || {})) if (!k.startsWith('obj.')) { const name = E.content.items.get(k)?.name || k; (units[name] ||= {})['E:pc(sheet)'] = n; }
        const coin = {};
        for (const [id, e] of Object.entries(s.entities)) if (Number.isInteger(e.sheet?.coin_cp)) coin[id] = e.sheet.coin_cp;
        return { units, coin };
    }
    return { state, forbid, scripted, system, run, typedMessage, typed, planned, record, events, brief, outcome, MONEY, ledger, validateActionSelection, hudCommands, actionPrefix };
}
/** Insert events before the last event of the last record (a state variant of an archived chat). */
export function inject(chat, events) {
    const r = chat.at(-1).extra.avereth;
    r.events.splice(-1, 0, ...events);
    return chat;
}
