import fs from 'node:fs';
const rows = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const steps = process.argv.slice(3);
const short = (s) => String(s).replace(/loc\.old_crown_catacombs/g, 'CATA').replace(/loc\.alderwatch/g, 'ALD').replace(/Adventurers' Guild hall, Alderwatch/g, 'HALL');
for (const r of rows) {
    if (steps.length && !steps.includes(r.name)) continue;
    if (r.error || r.prepare) { console.log(`## ${r.name} | ${r.variant} | ${r.rname}: ${r.error || r.prepare + ' ' + r.notice}`); continue; }
    console.log(`## ${r.name} | trap=${r.variant} | reply=${r.rname} :: ${r.res2}${r.playerBooked.length ? `\n   PLAYER-TURN BOOKED: ${short(r.playerBooked.join(' ; ')).slice(0, 400)}` : ''}`);
    console.log(`   after: at=${short(r.at)} coin=${r.coin.join('/')} quest=${r.quest} knife=${r.knifeMid}->${r.knife} intents=${short(r.intents.join(','))} min=${r.minutes} trapHidden=${r.trapHidden} dec=${r.decisions.join(',')}`);
    console.log(`   reply: ${r.replyBooked.join(' ; ')} | rej: ${r.rejected.join(',')} | sys: ${r.system.join(' / ').slice(0, 160)}`);
    console.log(`   PANEL: ${short(r.panel.map((l) => l.slice(0, 170)).join(' ¦ '))}`);
    console.log(`   CARD:  ${short((r.card || []).join(' ¦ '))}`);
}
