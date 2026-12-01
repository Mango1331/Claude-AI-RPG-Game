// Context of recorded refusals of object.new holder pc (rule pc_inventory): the player's message, the reply, what was booked instead.
import { fixture } from './lib.mjs';
for (const name of ['batch26_gear_alias.json.gz', 'batch27_repair.json.gz']) {
    const f = fixture(name);
    const chat = f.prefix || f.chat || f.messages || [];
    chat.forEach((m, i) => {
        const ev = m.extra?.avereth?.events || [];
        for (const e of ev) {
            if (e.t === 'delta.rejected' && e.d.rule === 'pc_inventory' && e.d.item?.type === 'object.new') {
                const player = chat.slice(0, i).findLast(x => x.is_user);
                console.log(`\n== ${name} #${i} refused object.new "${e.d.item.name}" holder pc`);
                console.log('PLAYER:', String(player?.mes).slice(0, 260).replace(/\n/g, ' '));
                const idx = m.mes.toLowerCase().indexOf(e.d.item.name.toLowerCase().split(' ').at(-1));
                console.log('REPLY :', m.mes.slice(Math.max(0, idx - 260), idx + 200).replace(/\n/g, ' '));
                console.log('other item events of this reply:', ev.filter(x => /^object\./.test(x.t)).map(x => `${x.t} ${JSON.stringify(x.d).slice(0, 140)}`).join(' || ') || 'none');
                const plan = (rec => rec?.events?.find(x => x.t === 'cmd.interpreted')?.d)(player?.extra?.avereth);
                console.log('PLAN  :', JSON.stringify(plan?.commands || plan).slice(0, 300));
            }
        }
    });
}
