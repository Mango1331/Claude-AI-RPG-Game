import { load, scenarios, user20 } from './lib.mjs';
const L = await load();
const SC = scenarios();
const show = (label, chat, n) => {
    const s = L.host.foldChat(chat, n).state;
    const inv = L.panes.inventoryModel(s, L.content, {});
    const pm = L.panes.presentModel(s, L.content);
    const q = L.panes.questsModel(s, L.content);
    console.log(`${label}@${n}: at ${s.scene.at} mode ${s.mode} enc ${!!s.encounter} last msg user? ${chat[n - 1]?.is_user} | present ${pm.people.map((p) => `${p.id}(${p.kind}${p.dead ? ',dead' : ''}${p.hostile ? ',hostile' : ''})`).join(', ')} | ground ${pm.ground.map((o) => `${o.id}x${o.qty}${o.take ? ' take' : ''}`).join(', ')} | features ${pm.features.map((f) => f.id).join(',')}`);
    console.log(`   inv: ${inv.groups.flatMap((g) => g.items).map((i) => `${i.id}x${i.units}[${i.useAs || '-'}${i.equippable ? ',eq' : ''}${i.give ? ',give' : ''}${i.quest ? ',quest' : ''}]`).join(' ')} | worn ${inv.worn.map((w) => `${w.slot}:${w.name}`).join(', ')}`);
    console.log(`   quests: ${q.map((x) => `${x.id}[${x.status}${x.ready ? ',ready' : ''}${x.turnIn ? `,turnIn:${x.turnIn.ok}` : ''}]`).join(' ')} | decisions ${(s.decisions || []).map((d) => `${d.id}:${d.kind}:${d.state || ''}`).join(',')} | free ${s.entities.pc.sheet.free_points} | party ${Object.entries(s.party?.members || {}).map(([k, m]) => `${k}:${m.mode}`).join(',')}`);
};
show('s01', SC.s01_stadt.chat, 74); show('s08', SC.s08_handel.chat, 46); show('s08', SC.s08_handel.chat, 55); show('s10', SC.s10_charakter.chat, 83); show('s10', SC.s10_charakter.chat, 89); show('s09', SC.s09_party.chat, 41); show('s02', SC.s02_gildenbrett.chat, 15); show('s06', SC.s06_dungeon.chat, 27);
const U = user20(); show('u20', U.chat, 53); show('u20', U.chat, 47);
