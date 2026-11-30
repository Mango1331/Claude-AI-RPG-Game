import { SC, U20, foldChat, content, clockStr } from './lib.mjs';
const pulseMod = await import('../engine/src/v4/pulse.js');
const here = (s) => {
    const at = s.scene.at, p = s.places[at];
    const ground = Object.values(s.objects || {}).filter((o) => o.holder?.loc === at).map((o) => `${o.id}${o.qty > 1 ? 'x' + o.qty : ''}`);
    const sh = s.entities.pc?.sheet;
    return `${at} (${p?.name}) mode=${s.mode} enc=${!!s.encounter} pend=${(s.pending_combat || []).length} turn=${s.turn} ${clockStr(s.clock.minute)} hp=${sh?.hp} mp=${sh?.mp} present=${s.scene.present.filter(x=>x!=='pc').join(',')} threats=${(s.scene.threats||[]).join(',')} ground=${ground.join(',')} frame=${s.mode==='creation'?'-':pulseMod.sceneFrame(s, content)} safety=${s.mode==='creation'?'-':pulseMod.pauseSafety(s, content)} pulse=${JSON.stringify(s.pulse||null)}`;
};
const which = process.argv[2];
const list = which === 'u20' ? U20.chat : SC[which].chat;
for (let n = 1; n <= list.length; n++) {
    const m = list[n - 1];
    if (!m.is_user) continue;
    // state before this player message
    const s = foldChat(list, n - 1).state;
    console.log(`[${n - 1}] BEFORE "${String(m.mes).slice(0, 70).replace(/\n/g, ' ')}" :: ${here(s)}`);
}
console.log('END ::', here(foldChat(list).state));
