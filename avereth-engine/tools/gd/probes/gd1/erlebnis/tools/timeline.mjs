// Classify player inputs of a SillyTavern Avereth chat and compute timeline stats.
import fs from 'fs';
const file = process.argv[2];
const mode = process.argv[3] || 'summary';
const lines = fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map(l => JSON.parse(l));
const msgs = lines.slice(1);
function cls(t) {
  const s = t.trim();
  if (/^#assign/.test(s)) return 'stats';
  if (/^#outfit|^#equip/.test(s)) return 'outfit';
  if (/^#quiver/.test(s)) return 'quiver';
  if (/^#field/.test(s)) return 'field';
  if (/^#/.test(s)) return 'cmd_other';
  if (/^(Rogue|Warrior|Mage)$/.test(s)) return 'creation';
  if (/ \+ /.test(s) && msgs.indexOf && /^[A-Z][a-z]+ [A-Z]/.test(s) && s.length < 50) return 'creation';
  if (/^I take on the contract|^I hand in the contract|^I pay the clerk|registration|promotion|I ask .*promot/i.test(s)) return 'guild';
  if (/^I buy|^I sell|^I ask .* wares|^I haggle|negotiat/i.test(s)) return 'trade';
  if (/^I try |^Refill quiver|^I move closer to .* then try|^I flee|^I guard|^I sprint|then try/i.test(s)) return 'combat';
  if (/^I head for|^I leave .* head|^I press on|^I enter |^I go back|^I return|^I descend|^I climb|^I travel/i.test(s)) return 'travel';
  if (/^I search for|^I look for|^I follow the tracks|^I track|search/i.test(s)) return 'hunt_search';
  if (/^I move closer|^I approach|^I sneak|^I hold|^I back off|^I sprint/i.test(s)) return 'approach';
  if (/^Learn |practice|study/i.test(s)) return 'learn';
  if (/^I rest|^Rest|until dawn|I sleep/i.test(s)) return 'rest';
  if (/^I (remove|disable|clear|repair|capture|catch)/i.test(s)) return 'fieldwork';
  if (/accept|decline|I choose|I take the|growth|class/i.test(s)) return 'growth';
  return 'freetext';
}
let t0 = null, prevT = null, out = [], lastResp = null;
msgs.forEach((m, i) => {
  const t = new Date(m.send_date);
  if (!isNaN(t)) { if (!t0) t0 = t; }
  if (m.is_user) {
    const ex = m.extra || {};
    const hud = !!ex.avereth_action_input;
    const txt = (m.mes || '').replace(/\s+/g, ' ');
    out.push({ i, min: +((t - t0) / 60000).toFixed(1), hud, cls: cls(txt), txt: txt.slice(0, 120), t });
  } else if (!m.is_system && !isNaN(t) && out.length) {
    const last = out[out.length - 1];
    if (last.resp == null) last.resp = (t - last.t) / 1000;
  }
});
// fill wait from system messages (no timestamps) as 0
if (mode === 'list') {
  for (const o of out) console.log(o.i, o.min, o.hud ? 'HUD' : 'TXT', o.cls.padEnd(11), o.resp != null ? o.resp.toFixed(0) + 's' : '-', '|', o.txt);
}
const counts = {};
for (const o of out) counts[o.cls] = (counts[o.cls] || 0) + 1;
const hud = out.filter(o => o.hud).length;
const dur = out.length ? out[out.length - 1].min : 0;
console.log(JSON.stringify({ file, inputs: out.length, hud, text: out.length - hud, minutes: dur, counts }, null, 1));
// gaps: think time distribution
const gaps = [];
for (let k = 1; k < out.length; k++) gaps.push((out[k].t - out[k - 1].t) / 1000);
gaps.sort((a, b) => a - b);
const q = p => gaps[Math.floor(p * (gaps.length - 1))];
console.log('input-to-input gap s: median', q(0.5)?.toFixed(0), 'p90', q(0.9)?.toFixed(0), 'max', gaps[gaps.length - 1]?.toFixed(0));
const big = [];
for (let k = 1; k < out.length; k++) { const g = (out[k].t - out[k - 1].t) / 60000; if (g > 8) big.push(`${out[k-1].i}->${out[k].i} ${g.toFixed(0)}min`); }
console.log('pauses >8min:', big.join('; '));
