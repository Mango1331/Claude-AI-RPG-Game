import { engine, P275, SC, show } from './lib.mjs';
const E = await engine(process.argv[2] || P275);
for (const id of ['s10_charakter', 's09_party', 's08_handel', 's05_pulse_halt', 's02_gildenbrett']) {
    const s = E.foldChat(SC[id].chat).state;
    console.log(`\n##### ${id}`);
    show('npcs', Object.values(s.entities).filter((e) => e.kind === 'npc').map((e) => [e.id, e.name, e.at, e.status]));
    show('agreements', s.agreements || s.party?.agreements || null);
    show('party', s.party ? { members: Object.values(s.party.members).map((m) => [m.who, m.mode, m.standard]), claims: s.party.claims } : null);
    show('facts debt', (s.facts || []).filter?.((f) => /debt|owe/i.test(JSON.stringify(f))).slice(0, 5) ?? Object.values(s.facts || {}).filter((f) => /debt|owe/i.test(JSON.stringify(f))).slice(0, 5));
    show('threads', Object.values(s.threads || {}).slice(0, 6));
    show('pc objects', Object.values(s.objects).filter((o) => o.holder?.entity === 'pc').map((o) => [o.id, o.name, o.qty]));
    show('inventory', s.entities.pc.sheet.inventory);
    show('clock', [s.clock, s.pulse]);
    show('dungeons', Object.fromEntries(Object.entries(s.dungeons || {}).map(([k, v]) => [k, { cycle: v.cycle, pass: v.pass, fee: v.fee, access: v.access, inside: v.inside, ahead: v.ahead }])));
    show('last user msgs', SC[id].chat.filter((m) => m.is_user).slice(-3).map((m) => m.mes.slice(0, 200)));
}
