// Compact view of a probe output file: one block per case with the key facts.
import fs from 'node:fs';
const text = fs.readFileSync(process.argv[2], 'utf8');
const want = process.argv[3] || null;
const blocks = text.split(/\n== /).slice(1);
for (const b of blocks) {
    const nl = b.indexOf('\n');
    const label = b.slice(0, nl);
    if (want && !label.startsWith(want)) continue;
    let j; try { j = JSON.parse(b.slice(nl + 1)); } catch { console.log(`-- ${label}\n   (unparsed)`); continue; }
    console.log(`-- ${label}`);
    if (j.player) console.log(`   player: ${j.player.action_error ? `ERROR ${j.player.action_error}` : j.player.resolutions.join(' | ')}\n   gos: ${j.player.gos.join(' ; ')} | cond: ${j.player.conditionals.join(' ; ')} | pulse: ${j.player.pulse}${j.player.booked.length ? `\n   player-booked: ${j.player.booked.join(' ; ')}` : ''}`);
    console.log(`   coin ${JSON.stringify(j.coin)} at=${j.at} quest=${j.quest ?? ''} slip=${JSON.stringify(j.slip ?? null)} hp=${JSON.stringify(j.hp ?? null)} min=${j.minutes ?? ''} trap=${JSON.stringify(j.trap ?? null)}`);
    if (j.reply) console.log(`   reply[${j.reply.extraction}]: ${j.reply.booked.map((x) => x.split(':')[0] + (/cmd\.|quest\.status|coin\.changed|scene\.moved/.test(x) ? ':' + x.split(':').slice(1).join(':').slice(0, 70) : '')).join(' ; ')}\n   rejected: ${j.reply.rejected.join(' ; ')} | system: ${j.reply.system.join(' ; ')}`);
    if (j.panel) console.log(`   PANEL: ${j.panel.map((l) => `\n      · ${l}`).join('')}`);
    if (j.card) console.log(`   CARD: ${j.card.items.map((l) => `\n      · ${l}`).join('')}${j.card.details.length ? `\n      details: ${j.card.details.join(' ; ')}` : ''}`);
    if (j.extra) console.log(`   extra: ${JSON.stringify(j.extra)}`);
}
