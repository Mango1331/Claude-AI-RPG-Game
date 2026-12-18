// Read-only views. The dialogue never enters the chat, memory or prompt.
import {knownHandle,knownRole,visiblePeople,visibleHere} from '../model/visibility.js';
import {portrait} from './portraits.js';
import {counterReceipts,tradeScene} from './interlude-model.js';
// A receipt can identify a public counterparty. It never needs a cast
// of possible speakers or any text from an assistant message.
const lines={
    join:["There's your name in the ledger. Welcome to the Guild!", "All signed up. Welcome, adventurer!", "The ink's still wet. Welcome to the Guild!"],
    accept:["The contract is yours. Safe travels!", "Your name is on the contract. Good luck!", "It's yours. Mind yourself out there."],
    hand:["That settles the contract. Thank you.", "All accounted for. Well done!", "Your report is in the ledger. Much obliged."],
    partial:["I've marked that as a partial settlement.", "Part of the contract, then. Duly noted.", "A partial return. It's in the ledger."],
    buy:["There you are. A fine choice!", "Yours to take. Much obliged!", "Thank you for your custom. Come again!"],
    sell:["A fair trade. I'll take it.", "Sold! A pleasure doing business.", "You've got a deal. Many thanks."],
    service:["Your booking is confirmed.", "I've put you down for that.", "That's booked for you. Thank you."],
    lodging:["There's a place for you at the inn.", "Your lodging is booked. Rest easy.", "I've put you in the guest book."],
    training:["I've booked your lesson.", "Your training is on the books.", "You're down for instruction."],
    healing:["I've booked the treatment.", "The treatment is on the books.", "All arranged. Leave the care to us."],
    meal:["Your order is in.", "Thank you. I've taken your order.", "The meal is on the books."],
    promote:["You've earned your new rank. Congratulations!", "A new rank beside your name. Well done!", "The Guild has confirmed your promotion."],
    board:["Here's the contract board.", "Have a look at the notices.", "The postings are right here."]
};
export function counterLine(view,sequence=0){
    const {state,before,events,content,chat,selection}=view;
    if(!before||!state||state.encounter||before.scene?.at!==state.scene?.at||
        state.entities?.pc?.status==='dead'||!events?.length)return null;
    const rows=t=>events.filter(e=>e.t===t).map(e=>e.d);
    const at=state.scene.at;
    let kind,speaker,service;
    const face=id=>portrait(state,chat || [],{id,kind:'npc',label:knownHandle(state,content,id)},content);
    // A Guild registration can itself settle a fee offer.
    const trades=counterReceipts(events,at);
    if(trades.length&&!rows('guild.registered').length){
        if(trades.length!==1)return null;
        const {offer,seller,gold}=trades[0].d;
        const grants=rows('service.granted');
        if(grants.length){
            if(!grants.every(d=>(!d.offer||d.offer===offer)&&d.by===seller&&d.at===at))return null;
            if(!seller||!visibleHere(before,seller)||!visibleHere(state,seller)||
                selection?.party&&selection.party!==seller||selection?.offer&&selection.offer!==offer||
                !Number.isSafeInteger(gold)||gold<0||gold&&!rows('coin.changed').some(d=>d.id==='pc'&&d.delta===-gold))return null;
            if(state.entities[seller].kind!=='npc')return null;
            speaker=face(seller);
            if(grants.length===1&&['lodging','training','meal','healing'].includes(grants[0].service))
                service=grants[0].service;
            kind='service';
        }else{
            const sale=tradeScene(view);
            if(!sale)return null;
            kind=sale.sale?'sell':'buy';speaker=sale.shop;
        }
    }else{
        const contracts=rows('quest.status').filter(d=>d.at===at&&state.quests?.[d.id]?.kind==='guild_contract'&&
            state.quests[d.id].status===d.to&&(d.to==='active'&&d.taker==='pc'||d.to==='completed'));
        const joined=rows('guild.registered'),promoted=rows('guild.promoted');
        const prior=before.guild?.membership?.rank,rank=state.guild?.membership?.rank;
        if(joined.length===1&&!prior&&rank&&joined[0].rank===rank)kind='join';
        else if(promoted.length===1&&prior&&rank&&rank!==prior&&
            promoted[0].from===prior&&promoted[0].rank===rank)kind='promote';
        else if(contracts.length===1){
            const d=contracts[0];
            kind=d.to==='active'?'accept':state.quests[d.id].result==='partial'?'partial':'hand';
        }else if(rows('board.shown').length===1&&(selection?.kind==='board.read'||
            rows('cmd.resolved').some(d=>d.type==='board.read'&&d.status==='resolved')))kind='board';
        else return null;
        // A registration has no guaranteed speaker id. Only an unambiguous
        // public desk role may supply a face. Otherwise use the guild seal.
        const staff=visiblePeople(state).filter(id=>state.entities[id].kind==='npc'&&visibleHere(before,id)&&
            state.scene.awareness?.[id]!=='unaware'&&
            /\b(clerk|registrar|receptionist|desk|gildenschreiber\w*|schreiber\w*)\b/i.test([knownRole(state,id),knownHandle(state,content,id)].join(' ')));
        if(staff.length===1)speaker=face(staff[0]);
    }
    const pool=lines[service||kind];
    return {kind,speaker,label:speaker?.label||'Guild',text:pool[sequence%pool.length]};
}
