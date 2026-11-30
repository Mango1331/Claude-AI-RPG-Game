import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync('out_p3_270.json', 'utf8')), b = JSON.parse(fs.readFileSync('out_p3_275.json', 'utf8'));
const key = (r) => `${r.name}|${r.variant}|${r.rname}`;
const pick = (r) => ({ res: r.player?.resolutions, cond: r.player?.conditionals, playerBooked: r.playerBooked, coin: r.coin, at: r.at, quest: r.quest, turtles: r.turtles, knife: r.knife, intents: r.intents, minutes: r.minutes, replyBooked: r.replyBooked, rejected: r.rejected, panel: r.panel, pulse: r.player?.pulse, gos: r.player?.gos, error: r.error, prepare: r.prepare });
let same = 0, diff = 0;
for (const rb of b) {
    const ra = a.find((x) => key(x) === key(rb));
    if (!ra) { console.log('missing in 270', key(rb)); continue; }
    const pa = pick(ra), pb = pick(rb);
    const d = Object.keys(pb).filter((k) => JSON.stringify(pa[k]) !== JSON.stringify(pb[k]));
    if (!d.length) { same++; continue; }
    diff++;
    if (process.argv[2] && rb.variant !== process.argv[2]) continue;
    console.log(`\n${key(rb)}: differs in ${d.join(', ')}`);
    for (const k of d) console.log(`   ${k}\n      .270: ${JSON.stringify(pa[k]).slice(0, 420)}\n      .275: ${JSON.stringify(pb[k]).slice(0, 420)}`);
}
console.log(`\nsame ${same}, differing ${diff} of ${b.length}`);
