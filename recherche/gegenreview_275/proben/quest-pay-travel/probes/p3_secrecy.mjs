// While the trap is still hidden (the reply stops at part 3, before the trap room): does anything the player sees or
// holds differ between a failed and a passed hidden roll?
import fs from 'node:fs';
const rows = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const by = (name, variant) => rows.find((r) => r.name === name && r.variant === variant && r.rname === 's3');
for (const name of [...new Set(rows.map((r) => r.name))]) {
    const f = by(name, 'fail'), p = by(name, 'pass'), n = by(name, 'none');
    if (!f || !p || f.error || p.error) { console.log(`${name}: n/a`); continue; }
    const diff = [];
    if (JSON.stringify(f.panel) !== JSON.stringify(p.panel)) diff.push(`PANEL  fail: ${JSON.stringify(f.panel.filter((l) => !p.panel.includes(l)))}  pass: ${JSON.stringify(p.panel.filter((l) => !f.panel.includes(l)).map((l) => l.slice(0, 120)))}`);
    if (JSON.stringify(f.card) !== JSON.stringify(p.card)) diff.push(`CARD   fail: ${JSON.stringify(f.card.filter((l) => !p.card.includes(l)))}  pass: ${JSON.stringify(p.card.filter((l) => !f.card.includes(l)))}`);
    for (const k of ['knife', 'quest', 'turtles', 'coin', 'at', 'minutes']) if (JSON.stringify(f[k]) !== JSON.stringify(p[k])) diff.push(`STATE  ${k}: fail ${JSON.stringify(f[k])} pass ${JSON.stringify(p[k])}`);
    if (JSON.stringify(f.intents) !== JSON.stringify(p.intents)) diff.push(`STATE  intents: fail ${JSON.stringify(f.intents)} pass ${JSON.stringify(p.intents)}`);
    const pn = n && JSON.stringify([n.panel, n.card]) === JSON.stringify([p.panel, p.card]);
    console.log(`${name}: ${diff.length ? 'DIFFERS' : 'same'} (pass = no trap: ${pn})${diff.map((d) => `\n     ${d}`).join('')}`);
}
