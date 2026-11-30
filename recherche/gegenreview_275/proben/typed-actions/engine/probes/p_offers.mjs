import { load, scenarios } from './lib.mjs';
const root = process.cwd();
const { content, foldChat } = await load(root);
const { tradePartners, localOffers, tradeDraft } = await import(`${root}/src/trade_input.js`);
const SC = scenarios(root);
for (const [name, n] of [['s01_stadt', 9], ['s01_stadt', 15], ['s07_kampf', 49]]) {
    const s = foldChat(SC[name].chat, n).state;
    console.log(`${name}@${n}: open offers: ${Object.values(s.offers || {}).filter((o) => o.status === 'open').map((o) => `${o.id}[seller=${o.seller}${o.canon ? ',canon' : ''}${o.gate ? ',gate' : ''}${o.stock ? ',stock=' + o.stock : ''}]`).join(' ') || '-'}`);
    console.log(`   trade partners: ${tradePartners(s).join(',') || '-'}; offers listed per partner: ${tradePartners(s).map((p) => p + ':' + localOffers(s, p).map((o) => o.id).join('+')).join(' ')}`);
}
