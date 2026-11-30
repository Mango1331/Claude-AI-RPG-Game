import { SC, U20, foldChat, content, clone, system, reply, rec, evs, outcomeOf } from './lib.mjs';
const pulseStr = (p) => !p ? 'none' : p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''} (${p.exposure}/${p.frame})` : `no draw: ${p.reason} (${p.exposure})`;
function inject(chat, events) { const i = chat.findLastIndex((m) => m.extra?.avereth?.events?.length); chat[i].extra.avereth.events.splice(-1, 0, ...events); return chat; }
async function scores(set, fn) { const was = { ...content.rules.checks.difficulty_scores }; Object.assign(content.rules.checks.difficulty_scores, set); try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); } }
const mk = () => inject(clone(U20.chat.slice(0, 49)), [{ t: 'place.updated', d: { id: 'loc.old_crown_catacombs', set: { dungeon: true } } }]);
for (const [label, set, force] of [['default difficulty (trap avoided, roll as archived)', {}, null], ['trap avoided, window forced open (danger)', {}, { open: true, kind: 'danger' }], ['trap catches him (moderate = NEVER)', { moderate: 1e9 }, null], ['trap catches him, window forced open (danger)', { moderate: 1e9 }, { open: true, kind: 'danger' }]]) {
    await scores(set, async () => {
        content.rules.pulse.force = force;
        try {
            const b = mk();
            await system(b, '#go loc.alderwatch.guild_hall');
            const o = outcomeOf(b), k = (o.conditionals || []).filter((x) => x.kind === 'spring');
            console.log(`${label}:\n    spring ${JSON.stringify(k.map((x) => ({ f: x.feature, at: x.at, success: x.success, passed: x.passed, roll: x.record?.roll })))} | stop ${o.auth.gos[0].stop || '-'} | PULSE ${pulseStr(o.auth.pulse)} | road ${o.auth.road} | pulse.rolled ${evs(b, -1, 'pulse.rolled').length} | ROAD line: ${([...o.actions, ...o.extra].find((x) => /THE ROAD/.test(x)) || '-').slice(0, 130)}`);
        } finally { content.rules.pulse.force = null; }
    });
}
