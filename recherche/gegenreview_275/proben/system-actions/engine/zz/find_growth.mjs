import { content, SC, U20, fold, rec } from './lib.mjs';
const G = new Set(['growth.closed', 'skill.defined', 'growth.evidence', 'passive.offered', 'skill.offered', 'class.offered', 'growth.session', 'growth.progress', 'feat.earned']);
for (const [k, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['U20', U20]]) {
    chat.forEach((m, i) => {
        const r = rec(m); if (!r?.events || !m.is_user) return;
        const ev = r.events.filter((e) => G.has(e.t) || (e.t === 'decision.opened' && ['passive', 'skill', 'class'].includes(e.d.decision?.kind)) || /^growth|^passive|^skill\.|^class|^feat/.test(e.t));
        if (ev.length) console.log(k, '@' + i, JSON.stringify(m.mes.slice(0, 50)), '|', [...new Set(ev.map((e) => e.t + (e.d?.decision?.kind ? ':' + e.d.decision.kind : '')))].join(','), '| forge', !!r.forge, '| route', r.route, '| plan cmds', JSON.stringify((r.interp?.commands || r.plan?.commands || []).map((c) => c.type)));
    });
}
