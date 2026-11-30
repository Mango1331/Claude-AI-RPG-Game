// what a probe sees and does on the stand-in page
export function ui(host) {
    const snap = () => {
        const last = host.chat.at(-1), lastUser = host.chat.findLast((m) => m.is_user);
        return {
            input: host.textarea.value, chip: host.chip(), status: host.status(), len: host.chat.length,
            user: host.counters.userMessages, gens: host.counters.generations, clicks: host.sendClicks, ignored: host.ignoredClicks,
            narrated: host.narrated, aborted: host.aborted, calls: host.calls.map((c) => c.purpose).join(','),
            lastUser: lastUser ? { mes: lastUser.mes, system: !!lastUser.is_system, input: lastUser.extra?.avereth_action_input ? { kind: lastUser.extra.avereth_action_input.selection?.kind, mode: lastUser.extra.avereth_action_input.mode } : null,
                events: (lastUser.extra?.avereth?.events || []).map((e) => e.t).filter((t) => !['outcome.recorded', 'turn.started'].includes(t)).slice(0, 8), error: lastUser.extra?.avereth?.action_error || null } : null,
            last: last ? { user: !!last.is_user, system: !!last.is_system, mes: String(last.mes).slice(0, 90) } : null,
        };
    };
    const delta = (a, b) => Object.fromEntries(Object.keys(b).filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k])).map((k) => [k, b[k]]));
    /** Click the first element of the selector as a user can: nothing when it is missing, hidden or disabled. */
    const click = async (sel, { settle = 5 } = {}) => {
        const el = typeof sel === 'string' ? host.$(sel) : sel;
        if (!el) return 'missing';
        if (el.disabled) return `disabled(${el.title || el.getAttribute('aria-disabled') || ''})`;
        if (!el._rendered) return 'not rendered';
        el.click();
        if (settle != null) await host.settle(settle);
        return 'clicked';
    };
    return { snap, delta, click };
}
