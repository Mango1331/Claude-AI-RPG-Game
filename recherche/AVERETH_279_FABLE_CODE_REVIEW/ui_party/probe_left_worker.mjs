import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
const P = process.env.AVERETH_ENGINE; if (!P) { console.error('AVERETH_ENGINE muss auf avereth-engine eines Checkouts von 646f13ad zeigen.'); process.exit(2); }
const { loadProductContent } = await import(P + '/tests/helpers.js');
const { foldChat } = await import(P + '/src/host.js');
const { applyEvent } = await import(P + '/src/state.js');
const { completeContract } = await import(P + '/src/v4/guild.js');
const { settleQuest, vestQuest, feeAgreement } = await import(P + '/src/party_rewards.js');
const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(P + '/tests/v4/fixtures/user21_276.jsonl.gz')).toString().split('\n').slice(1).map((l) => JSON.parse(l));
const Q = 'quest.clear_glimmerdeep_grotto_level_1', DORAN = 'npc.doran', OTHERS = ['npc.brenna', 'npc.sera', 'npc.tam'];
const base = foldChat(chat, 43).state;
function turnIn(label, edit = () => {}) {
    const s = structuredClone(base); edit(s);
    const coin = s.entities.pc.sheet.coin_cp;
    const events = [];
    const r = completeContract(s, content, s.quests[Q], (e) => { applyEvent(s, e); events.push(e); }, { c: true });
    const rows = (who) => Object.values(s.party.claims).filter((x) => x.source === Q && x.who === who);
    const owed = (who) => rows(who).reduce((n, x) => n + x.amount, 0), paid = (who) => rows(who).reduce((n, x) => n + x.paid, 0);
    const all = [DORAN, ...OTHERS];
    const xp = events.filter(e => e.t === 'xp.changed').map(e => `${e.d.id}:${e.d.amount}`);
    console.log(label.padEnd(46), 'ok', r.ok, '| owed', all.map(owed).join(','), '| paid', all.map(paid).join(','), '| pc keeps', s.entities.pc.sheet.coin_cp - coin, '| payout', s.quests[Q].payout_cp, '| owedTotal+pcShare', all.map(owed).reduce((a,b)=>a+b,0));
    return s;
}
const doranTerms = (t) => (s) => Object.assign(Object.values(s.party.agreements).find((x) => x.who === DORAN).terms, t);
const leave = (who) => (s) => { s.party.members[who].mode = 'left'; s.scene.present = s.scene.present.filter((id) => id !== who); };
turnIn('baseline (all ordinary)');
turnIn('ordinary Doran LEFT before turn-in', leave(DORAN));
turnIn('fee(half) Doran present', doranTerms({ half: true }));
turnIn('fee(half) Doran LEFT before turn-in', (s) => { doranTerms({ half: true })(s); leave(DORAN)(s); });
turnIn('fee(cp 10) Doran LEFT before turn-in', (s) => { doranTerms({ cp: 10 })(s); leave(DORAN)(s); });
turnIn('ordinary Doran DEAD', (s) => { s.entities[DORAN].status = 'dead'; });
// odd payout: rounding
for (const pay of [51, 53, 3]) turnIn('payout ' + pay + ' ordinary x4', (s) => { s.quests[Q].payout_cp = pay; });
turnIn('payout 51 half Doran', (s) => { s.quests[Q].payout_cp = 51; doranTerms({ half: true })(s); });
// two halves
turnIn('two halves (Doran, Brenna) payout 51', (s) => { s.quests[Q].payout_cp = 51; doranTerms({ half: true })(s);
  const a = Object.values(s.party.agreements).find((x) => x.who === 'npc.brenna'); console.log('  brenna agreement', JSON.stringify(a?.terms), a?.phase, 'member', JSON.stringify(s.party.members['npc.brenna']).slice(0,200)); });
console.log('members', JSON.stringify(Object.values(base.party.members).map(m => [m.who, m.mode, m.agreement, m.standard])));
console.log('agreements', JSON.stringify(Object.values(base.party.agreements).map(a => [a.id, a.who, a.phase, a.terms.quest, a.terms.half, a.terms.cp, a.standard])));
console.log('standard_workers', JSON.stringify(base.quests[Q].standard_workers), 'party_work', JSON.stringify(base.quests[Q].party_work));
