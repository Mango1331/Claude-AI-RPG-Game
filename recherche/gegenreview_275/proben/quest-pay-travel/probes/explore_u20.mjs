import { engine, P275, U20, show } from './lib.mjs';
const E = await engine(process.argv[2] || P275);
const chat = structuredClone(U20.chat);
console.log('messages', chat.length, 'answers keys', Object.keys(U20.answers));
for (const n of [0, 10, 20, 30, 40, 46, 47, 48, 49, 50, 51, 52]) {
    const f = E.foldChat(chat.slice(0, n + 1));
    const s = f.state;
    console.log(n, chat[n].is_user ? 'U' : 'A', JSON.stringify(String(chat[n].mes).slice(0, 90)), '| at', s.scene?.at, '| coin', s.entities?.pc?.sheet?.coin_cp, '| turn', s.turn, '| fail', f.failures.length);
}
const s = E.foldChat(chat.slice(0, 49)).state;
show('quests@48', Object.values(s.quests).map((q) => [q.id, q.kind, q.status, q.payout_cp, q.source]));
show('places', Object.values(s.places).map((p) => [p.id, p.name, p.kind, p.parent, (p.tags || []).join(','), p.known]));
show('features', Object.values(s.features || {}));
show('objects of pc', Object.values(s.objects).filter((o) => o.holder?.entity === 'pc').map((o) => [o.id, o.name, o.kind, o.qty, o.for_quests]));
show('inventory', s.entities.pc.sheet.inventory);
show('decisions', s.decisions);
show('offers', Object.values(s.offers || {}).map((o) => [o.id, o.status, o.seller, o.at, o.canon, o.gate, (o.lines || []).map((l) => [l.id, l.what || l.object || l.service, l.price_cp])]));
show('party', s.party);
show('present', s.scene.present);
show('intents', s.intents);
show('answers49', U20.answers['49']);
show('answers50', U20.answers['50']);
show('msg49', chat[49].mes);
show('msg50', chat[50].mes);
