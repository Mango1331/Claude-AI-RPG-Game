import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const check = process.argv[2] === 'check';
const source = check ? 'validierung.csv' : 'ergebnisse.csv';
const [head, ...rows] = readFileSync(new URL(source, import.meta.url), 'utf8').trim().split('\n');
const keys = head.split(',');
const data = rows.map(row => Object.fromEntries(row.split(',').map((x,i) => [keys[i], keys[i] === 'style' ? x : Number(x)])));
const seeds = [...new Set(data.map(r => r.seed))];
const styles = check ? ['mixed','reserve','urgent'] : ['lance','mixed','reserve','step'];
assert.equal(seeds.length, check ? 19 : 16);
assert.equal(data.length, seeds.length * 2 * styles.length);
const at = (seed, style, pause) => data.find(x => x.seed === seed && x.style === style && x.pause === pause);
const sum = (rs, key) => rs.reduce((acc,r) => acc + r[key], 0);
const mean = (rs, key) => (sum(rs, key) / rs.length).toFixed(2);
console.log('Seeds', seeds.join(', '));
console.log('Rast Stil Abschlüsse HP MP Eingaben MP-Kosten Paarmarken Schrittversuche Schritte');
for (const pause of [0, 60]) {
    for (const style of styles) {
        const batch = seeds.map(seed => at(seed, style, pause));
        const wins = batch.filter(r => r.complete);
        console.log(pause, style, wins.length, mean(wins, 'hp'), mean(wins, 'mp'), mean(batch, 'inputs'),
            mean(batch, 'spent'), sum(batch, 'pairs'), sum(batch, 'attempts'), sum(batch, 'moves'));
        if (style === 'step') {
            for (const r of batch) {
                const { style, moves, attempts, ...rest } = r;
                const without = at(r.seed, 'mixed', pause);
                const same = Object.keys(rest).every(k => rest[k] === without[k]);
                assert.ok(same, 'Abweichender Schritt bei Seed ' + r.seed + ' und Pause ' + pause);
            }
        }
    }
    const contrasts = check ? [['urgent','mixed'],['urgent','reserve']] : [['mixed','lance'],['reserve','mixed']];
    for (const [a,b] of contrasts) {
        const pairs = seeds.map(seed => [at(seed, a, pause), at(seed, b, pause)]);
        const order = pairs.map(([x,y]) => Math.sign(x.hp - y.hp));
        console.log(pause, a, 'gegen', b, 'mehr/gleich/weniger HP', [1,0,-1].map(n => order.filter(k => k === n).length),
            'allein abgeschlossen', [a,b].map((_,i) => pairs.filter(p => p[i].complete && !p[1-i].complete).map(p => p[0].seed)));
    }
}
