// Heuristic decision-density classification of player inputs (R = echte Entscheidung, Ro = Routine/Ausfuehrung, S = Scheinentscheidung)
import fs from 'fs';
const file = process.argv[2];
const activeMin = Number(process.argv[3] || 0);
const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const msgs = lines.slice(1);
const inputs = msgs.map((m, i) => ({ m, i })).filter(x => x.m.is_user).map(x => ({ i: x.i, txt: (x.m.mes || '').replace(/\s+/g, ' ').trim(), hud: !!x.m.extra?.avereth_action_input }));
let lastCombat = null, inCombat = false, lastWasCombat = false, encounterFirst = true;
const out = [];
for (const x of inputs) {
  const t = x.txt; let c = 'Ro', why = '';
  if (/^(Rogue|Warrior|Mage)$/.test(t) || (/ \+ /.test(t) && t.length < 45 && !/^I /.test(t))) { c = 'R'; why = 'Erschaffung'; }
  else if (/^I take on the contract/.test(t)) { c = 'R'; why = 'Auftragswahl'; }
  else if (/^I hand in|^I pay the clerk|promote me/i.test(t)) { c = 'Ro'; why = 'Abgabe/Gilde'; }
  else if (/^I buy .*(bow|dagger|sword|staff|armor|leathers|robe|maul|quiver|Split Second)/i.test(t)) { c = 'R'; why = 'Ausruestungskauf'; }
  else if (/^I buy|^I ask .* wares/i.test(t)) { c = 'Ro'; why = 'Besorgung'; }
  else if (/^I sell/i.test(t)) { c = 'Ro'; why = 'Verkauf'; }
  else if (/^Accept |^#passives accept|^#class|^#skills/i.test(t)) { c = 'R'; why = 'Wachstum'; }
  else if (/^Learn |^#practice/i.test(t)) { c = 'R'; why = 'Lernen'; }
  else if (/^#assign/.test(t)) { c = 'S'; why = 'Stat-Dump'; }
  else if (/^#rest/.test(t)) { c = 'S'; why = 'Rast ohne Kosten'; }
  else if (/^#outfit|^#quiver|^#field/.test(t)) { c = 'Ro'; why = 'Verwaltung'; }
  else if (/^I try |^Refill quiver|then try|^I go for|^I sprint at/i.test(t)) {
    const skill = (t.match(/try (.+?) on/) || [])[1] || (/sprint/.test(t) ? 'sprint' : /go for/.test(t) ? 'go for' : 'refill');
    if (!lastWasCombat) { c = 'R'; why = 'Eroeffnung'; }
    else if (skill === lastCombat) { c = 'S'; why = 'Wiederholung ' + skill; }
    else { c = 'R'; why = 'Wechsel zu ' + skill; }
    lastCombat = skill; lastWasCombat = true; out.push({ ...x, c, why }); continue;
  }
  else if (/^I move closer|^I hold/i.test(t)) { c = 'Ro'; why = 'Annaeherung'; }
  else if (/^I head for|^I press on|^I enter|^I leave|^I take the way/i.test(t)) { c = 'Ro'; why = 'Weg'; }
  else if (/look|search|follow|try again|disable|read the notices/i.test(t)) { c = 'Ro'; why = 'Suche/Feldarbeit/Lesen'; }
  else { c = 'R?'; why = 'Freitext'; }
  lastWasCombat = false; lastCombat = null;
  out.push({ ...x, c, why });
}
const cnt = {}; const byWhy = {};
for (const o of out) { cnt[o.c] = (cnt[o.c] || 0) + 1; byWhy[o.c + ':' + o.why.replace(/ zu .*| .*$/, '')] = (byWhy[o.c + ':' + o.why.replace(/ zu .*| .*$/, '')] || 0) + 1; }
if (process.argv[4] === 'list') for (const o of out) console.log(o.i, o.c.padEnd(3), o.why.padEnd(26), '|', o.txt.slice(0, 90));
console.log(JSON.stringify({ file, n: out.length, cnt, byWhy }, null, 0));
if (activeMin) console.log('echte Entscheidungen pro aktiver Stunde:', ((cnt.R || 0) / (activeMin / 60)).toFixed(1), '| Eingaben pro Stunde:', (out.length / (activeMin / 60)).toFixed(0));
