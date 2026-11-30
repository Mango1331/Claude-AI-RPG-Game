import { engine, P275, SC, show } from './lib.mjs';
const E = await engine(process.argv[2] || P275);
for (const [id, sc] of Object.entries(SC)) {
    const f = E.foldChat(sc.chat);
    const s = f.state;
    const quests = Object.values(s.quests).filter((q) => ['active', 'offered'].includes(q.status)).map((q) => `${q.id}:${q.kind}:${q.status}:${q.payout_cp}`);
    console.log(`\n### ${id} source=${sc.source} index=${sc.index} msgs=${sc.chat.length} at=${s.scene.at} (${s.places[s.scene.at]?.name}) coin=${s.entities.pc.sheet.coin_cp} mode=${s.mode} enc=${!!s.encounter} turn=${s.turn} ruleset=${s.meta?.ruleset} approaching=${s.scene.approaching || null}`);
    console.log('  quests', quests.join(' | '));
    console.log('  present', s.scene.present.join(','));
    console.log('  last', sc.chat.at(-1).is_user ? 'U' : 'A', JSON.stringify(String(sc.chat.at(-1).mes).slice(0, 140)));
    console.log('  intents', JSON.stringify(Object.values(s.intents || {}).map((i) => [i.id, i.goal, i.place, i.status])));
    console.log('  decisions', JSON.stringify((s.decisions || []).map((d) => [d.id, d.kind, d.state, d.at, d.turn])));
    console.log('  open offers', JSON.stringify(Object.values(s.offers || {}).filter((o) => o.status === 'open').map((o) => [o.id, o.seller, o.at, o.bid ? 'bid' : 'sell', o.canon ? 'canon' : '', (o.lines || []).slice(0, 4).map((l) => [l.id, l.what || l.object || l.service, l.price_cp])])));
    if (E.travelOptions) {
        const t = E.travelOptions(s, E.content);
        console.log('  travel', t.situation?.kind, t.blocked || '', t.options.map((o) => `${o.group}:${o.kind}:${typeof o.to === 'string' ? o.to : JSON.stringify(o.to)}${o.gate ? ':gate' : ''}${o.enter ? ':enter' : ''}${o.disabled ? ':DISABLED' : ''} "${o.label}"`).join('\n         '));
    }
    if (E.questsModel) console.log('  questsModel', JSON.stringify(E.questsModel(s, E.content).map((q) => ({ id: q.id, ready: q.ready, turnIn: q.turnIn, hall: q.hall, hallName: q.hallName }))));
}
