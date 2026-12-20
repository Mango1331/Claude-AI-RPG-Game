import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

function rows(name) {
    return readFileSync(new URL(name, import.meta.url), 'utf8').trim().split('\n');
}
const [keys, ...lines] = rows('./ergebnisse.csv');
const [extra, ...controls] = rows('./reihenfolge.csv');
assert.equal(extra, keys);
assert.equal(lines.length, 144);
assert.equal(controls.length, 36);
lines.push(...controls);
function parse(keys, lines) {
    const header = keys.split(',');
    return lines.map(l => Object.fromEntries(l.split(',').map((x,i) =>
        [header[i], ['policy','result','at'].includes(header[i]) ? x : Number(x)])));
}
const data = parse(keys,lines);
const policies = [...new Set(data.map(r => r.policy))];
const seeds = [...new Set(data.map(r => r.seed))];
const outcomes = ['paid','withdrawn','dead'];
assert.deepEqual([data.length, policies.length, seeds.length], [180,10,18]);
assert.ok(data.every(r => outcomes.includes(r.result) && r.slotProof === r.roomProof));
for (const k of policies) assert.deepEqual(data.filter(r => r.policy === k).map(r => r.seed),seeds);
const sum = (rs, key) => rs.reduce((acc,r) => acc + r[key], 0);
const avg = (rs, key) => rs.length ? (sum(rs,key) / rs.length).toFixed(2) : '–';
const count = (rs,check) => rs.filter(check).length;
const paid = r => r.result === 'paid';
const pick = (policy, seed) => data.find(r => r.seed === seed && r.policy === policy);
console.log('Seeds', seeds.join(', '));
console.log('Gesamt', ...outcomes.map(k => [k,count(data,r => r.result === k)]), 'Begegnungen',sum(data,'fights'));
console.log('Regel,Ausgang,Anzahl,HP,STA,Minute,Schüsse,Bergung,Tränke,Hinterhalte,Zielwechsel,Fluchtversuche,Präzision,Quellen nach Ort,P2');
for (const seed of seeds) {
    const { policy: one, ...a } = pick('sneak',seed);
    const { policy: two, ...b } = pick('eyes',seed);
    assert.deepEqual(a,b);
}
for (const key of policies) {
    for (const result of outcomes) {
        const batch = data.filter(x => x.policy === key && x.result === result);
        console.log([key,result,batch.length, ...['hp','sta','minute','shots','recovered'].map(k => avg(batch,k)),
            count(batch,r => r.healing > 0), ...['ambushes','retargets','breaks','proof','roomProof'].map(k => sum(batch,k)),
            count(batch,r => r.prof >= 2)].join(','));
    }
}
for (const [a,b] of [['direct','sneak'],['sneak','eyes'],['direct','drink'],['eyes','belt'],['eyes','room'],
    ['room','belt'],['direct','flee'],['eyes','leave'],['direct','last'],['sneak','shadow']]) {
    const pairs = seeds.map(seed => [pick(a, seed), pick(b, seed)]);
    const wins = pairs.filter(([x,y]) => paid(x) && paid(y));
    console.log(a, '→', b, 'allein bezahlt', [0,1].map(i => pairs.filter(p => paid(p[i]) && !paid(p[1-i])).map(p => p[0].seed)));
    console.log('Beide bezahlt', wins.length, 'HP besser/gleich/schlechter', [1,0,-1].map(k => count(wins, ([x,y]) => Math.sign(y.hp - x.hp) === k)),
        'Summe HP, PP, Präzision, Slots, Kills, P2', [0,1].map(i => {
            const rows = wins.map(p => p[i]);
            return [...['hp','pp','proof','slotProof','kills'].map(k => sum(rows,k)), count(rows,x => x.prof >= 2)];
        }));
}
console.log('Zweiter Beleg im ersten Raum', policies.map(k => [k, count(data,r => r.policy === k && r.firstProof >= 2)]));
for (const k of ['flee','leave']) {
    const attempts = data.filter(r => r.policy === k && r.breaks > 0);
    console.log(k, 'Flucht gewählt', attempts.length, 'erreicht', count(attempts, r => r.result === 'withdrawn'));
}

const [fields,...more] = rows('./rast.csv');
const pauses = parse(fields,more);
assert.equal(pauses.length,43);
assert.ok(pauses.every(r => outcomes.includes(r.result)));
console.log('Rast', ...outcomes.map(k => [k,count(pauses,r => r.result === k)]), 'Begegnungen',sum(pauses,'fights'));
const subsets = {
    Lager: [data.filter(r => r.policy === 'room' && r.healing > 0), ['eyes','room','stay','camp']],
    Rückkehr: [data.filter(r => r.policy === 'flee' && r.result === 'withdrawn'), ['flee','returnNow','returnWait','returnRest']],
};
const lookup = (k,seed) => pauses.find(r => r.policy === k && r.seed === seed) || pick(k,seed);
for (const [label,[cases,choices]] of Object.entries(subsets)) {
    console.log(label,'Regel,Ausgang,Anzahl,HP,STA,Minute,Schüsse,Belegt,Voll,gekürzt');
    for (const k of choices) {
        const batch = cases.map(r => lookup(k,r.seed));
        for (const result of outcomes) {
            const subset = batch.filter(r => r.result === result);
            if (subset.length) console.log([k,result,subset.length, ...['hp','sta','minute','shots'].map(x => avg(subset,x)),
                count(subset,r=>r.taken>0), count(subset,r=>r.blocked), count(subset,r=>r.wander)].join(','));
        }
    }
    for (const {seed} of cases) console.log(seed, ...choices.map(k => {
        const r = lookup(k,seed);
        return [r.result,r.hp,r.sta,r.kills,r.minute].join('/');
    }));
}
