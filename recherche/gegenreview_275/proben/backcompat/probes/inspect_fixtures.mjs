import { ROOTS, mod, fixtures } from './lib.mjs';
const host = await mod(ROOTS.p275, 'src/host.js');
const fx = fixtures();
for (const [name, f] of Object.entries(fx)) {
    const chat = f.chat, s = host.foldChat(chat).state;
    console.log(`\n=== ${name} n=${chat.length} source=${f.source || ''} index=${f.index ?? ''}`);
    console.log(' state keys:', Object.keys(s).join(','));
    console.log(' mode', s.mode, 'turn', s.turn, 'at', s.scene?.at, 'place', s.scene?.place, 'present', JSON.stringify(s.scene?.present));
    console.log(' encounter', !!s.encounter, 'pending_combat', JSON.stringify(s.pending_combat), 'journey', JSON.stringify(s.journey)?.slice(0, 300));
    console.log(' pulse', JSON.stringify(s.pulse)?.slice(0, 400));
    console.log(' decisions', JSON.stringify((s.decisions || []).filter((d) => d.state !== 'closed')).slice(0, 400));
    console.log(' negotiation', JSON.stringify(s.negotiation || s.encounter?.negotiation || null)?.slice(0, 300));
    console.log(' party', JSON.stringify(s.party)?.slice(0, 300));
    console.log(' offers open', JSON.stringify(Object.values(s.offers || {}).filter((o) => o.status === 'open').map((o) => o.id)));
    for (let i = Math.max(0, chat.length - 4); i < chat.length; i++) {
        const m = chat[i], r = host.rec(m);
        const o = r?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
        console.log(`  [${i}] ${m.is_user ? 'USER' : m.is_system ? 'SYS' : 'BOT'} build=${r?.build} ev=${r?.events?.length} ai=${m.extra?.avereth_action_input ? JSON.stringify(m.extra.avereth_action_input.selection) : '-'} ext=${r?.extraction?.status || '-'} :: ${String(m.mes).replace(/\s+/g, ' ').slice(0, 110)}`);
        if (o) console.log(`      gos=${JSON.stringify(o.auth?.gos)?.slice(0, 300)} cond=${JSON.stringify(o.conditionals)?.slice(0, 300)} pulse=${JSON.stringify(o.auth?.pulse)?.slice(0, 200)} res=${JSON.stringify((o.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason]))}`);
    }
}
