import { SC, U20, rec } from './lib.mjs';
const all = { ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])), u20: U20.chat };
for (const [id, chat] of Object.entries(all)) chat.forEach((m, i) => {
    const ev = rec(m)?.events || [];
    const g = ev.filter((e) => /^growth\.|^skill\.(defined|evolved|learned)|^career\./.test(e.t) || (e.t === 'decision.opened' && ['skill', 'passive', 'class'].includes(e.d.decision?.kind)));
    if (g.length) console.log(id, i, m.is_user ? 'U' : 'R', `"${String(m.mes).slice(0, 50).replace(/\n/g, ' ')}"`, g.map((e) => e.t + (e.t === 'decision.opened' ? ':' + e.d.decision.kind : e.d?.evidence?.kind ? ':' + e.d.evidence.kind : '')).join(','), '| cmd', JSON.stringify(rec(m)?.command ? 'panel' : null), '| forge', !!rec(m)?.forge);
});
