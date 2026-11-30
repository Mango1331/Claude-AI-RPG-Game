// What "Wege & Ziele" offers in typical situations (User20 fixture and the archived scenarios), as plain lists.
import { content, FX, SC, upTo, foldChat, S4, S3, S2, S1, CATA, HALL, TOWN } from './lib.mjs';
import { travelOptions, travelById, stealthOf, travelSituation } from '../engine/src/v4/travel_options.js';
const show = (name, s) => {
    const t = travelOptions(s, content);
    console.log(`\n== ${name}: at=${s.scene.at} situation=${t.situation?.kind} blocked=${t.blocked} party=${JSON.stringify(t.party)}`);
    for (const g of t.groups) { console.log(`  [${g.label}]`); for (const o of g.options) console.log(`     ${o.disabled ? 'X' : ' '} ${o.label} | to=${JSON.stringify(o.to)} kind=${o.kind}${o.gate ? ' gate' : ''}${o.enter ? ' enter' : ''} scope=${o.scope}${o.more ? ' MORE' : ''} | sub="${o.sub}" tags=${(o.tags || []).join(',')}${o.disabled ? ` | Gesperrt: ${o.disabled}` : ''} | stealth=${stealthOf(o)?.label || '-'}`); }
    return t;
};
const s48 = foldChat(upTo(48)).state;
show('User20 M48 (inside, part 4)', s48);
console.log('  #go S1 from S4:', !!travelById(s48, content, S1), ' #go S2:', !!travelById(s48, content, S2), ' #go S3:', !!travelById(s48, content, S3), ' #go TOWN:', !!travelById(s48, content, TOWN), ' #go Crownheart:', !!travelById(s48, content, 'loc.crownheart'));
const atS1 = structuredClone(s48); atS1.scene.at = S1;
show('User20 world, Alaric put in part 1', atS1);
console.log('  #go S4 from S1 (known room three parts deeper):', !!travelById(atS1, content, S4));
const atGate = structuredClone(s48); atGate.scene.at = CATA;
show('User20 world, Alaric put at the gate', atGate);
console.log('  #go S4 from the gate:', !!travelById(atGate, content, S4), ' #go S1 from the gate:', !!travelById(atGate, content, S1));
const s52 = foldChat(upTo(52)).state;
show('User20 M52 (town)', s52);
for (const id of ['s02_gildenbrett', 's05_pulse_halt', 's06_dungeon', 's09_party', 's10_charakter']) show(id, foldChat(SC[id].chat).state);
