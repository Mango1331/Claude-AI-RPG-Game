// Fixed makers' pieces and primers. A quote only: the existing counter, consent,
// purchase, skill activation and equipment handlers still own all state changes.
import { mintGear } from '../gear.js';
import { rankOf } from '../derived.js';
import { settlementOf } from './domain.js';
import { gearOfferProfile, gearOfferName, itemProfile, priceOf, wareKey } from './items.js';

export function workshopQuotes(s, content, common, market, key, held, quotes, master) {
    const { market: gear, tuition, maul, masterpiece } = content.rules.fe.economy;
    const town = s.places[settlementOf(s, common.at)];
    if (!town || !['city','town'].includes(market.region)) return;
    const city = market.region === 'city', capital = ['capital','seat'].includes(town.sub);
    const reachE = rankOf(s.entities.pc.sheet.level,content) === 'E' && city;
    const quote = (id, what, profile, extra = {}) => {
        const ware = wareKey(content, profile);
        if (!ware || held.has(ware) || s.offers[id] || quotes.some(o => o.lines.some(l => l.key === ware))) return;
        const price_gold = priceOf(content, profile, market);
        if (!Number.isSafeInteger(price_gold) || price_gold < 1) return;
        quotes.push({ ...common, id, lines:[{id:'piece',what,profile,kind:'goods',qty:1,price_gold,key:ware,src:'engine',stock:1,...extra}] });
    };
    if (gear) {
        const piece = (base, quality, rank, pattern) => {
            if (pattern && !content.equipment.patterns.has(pattern)) return;
            const id = key + ['work',base,quality,rank,pattern || 'stock'].join('.');
            if (s.offers[id]) return;
            const plain = gearOfferProfile(content,{base,quality,rank});
            const profile = mintGear(content,s,plain,{kind:'stock',key:id,base,label:town.name,pattern});
            const name = pattern ? profile.effects[0].name + ' · ' : '';
            quote(id, name + gearOfferName(profile), profile, {base,quality,equipment:true});
        };
        // Same basic goods in every town. Large cities add E stock. The
        // area, not the buyer's class, determines where to seek the best quality.
        const bases = {armor:['robes','shield','chainmail'], smith:['sword'], arcane:['staff']}[market.trade];
        for (const base of bases || []) {
            if (base === 'robes' || base === 'shield') piece(base,'fine','F');
            if (reachE) {
                piece(base,'fine','E');
                piece(base,'superior','E');
                const specialty = { 'realm.caelreth':'arcane', 'realm.duskreach':'armor', 'realm.valedorn_crown':'smith' }[town.realm];
                if (capital && specialty === market.trade) piece(base,'exceptional','E');
            }
        }
        const designs = {
            smith:[['dagger','fe_needle'],[maul ? 'maul' : 'sword','fe_hammer']],
            arcane:[['wand','fe_echo']],
            armor:[['robes','fe_thorn']],
        }[market.trade] || [];
        if (city) {
            for (const [base,id] of designs) piece(base,id === 'fe_needle' ? 'fine' : 'superior','F',id);
            if (reachE) {
                for (const [base,id] of designs) piece(base,'superior','E',id);
                // The known occupation in the game world authorizes this stock.
                if (master && masterpiece) {
                    for (const [base,id] of designs) piece(base,'exceptional','E',id);
                }
            }
        }
    }
    if (tuition && market.trade === 'arcane') {
        for (const rank of reachE ? ['F','E'] : ['F']) {
            for (const source of city ? ['manual','stone'] : ['manual']) {
                const title = source === 'stone' ? 'Skill Stone':'Manual';
                const what = rank + '-Rank ' + title + ' · Ice Bolt';
                const profile = itemProfile(content,{name:what, teaches:{source, fn:'bolt', tags:['Arcane'], aspects:['Ice']}});
                if (profile?.fn) quote(key + 'academy.' + source + '.' + rank,what,profile);
            }
        }
    }
}
