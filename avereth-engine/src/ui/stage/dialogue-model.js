// Read-only views. The dialogue never enters the chat, memory or prompt.
import {knownHandle,knownRole,visiblePeople,visibleHere} from '../model/visibility.js';
import {portrait} from './portraits.js';
import {counterReceipts,tradeScene} from './interlude-model.js';
import {stripTrackerBlocks} from '../../util.js';

export function speakers(state,chat,content){
    return visiblePeople(state).filter(id=>state.entities[id].kind==='npc').map(id=>{
        const label=knownHandle(state,content,id);
        return portrait(state,chat,{id,kind:'npc',label},content);
    });
}

const lines={
    join:['Willkommen in der Gilde! Ihr seid eingetragen.','Da steht Euer Name. Willkommen in der Gilde!','Die Registrierung ist abgeschlossen. Willkommen!'],
    accept:['Der Auftrag ist Euer. Gutes Gelingen!','Angenommen. Viel Glück da draußen!','Ihr habt den Auftrag. Gebt auf Euch acht.'],
    hand:['Die Abgabe ist vermerkt.','Damit ist der Auftrag abgerechnet.','Abgegeben und eingetragen. Danke.'],
    partial:['Eine Teilabrechnung also. Vermerkt.','Die Teilabrechnung ist eingetragen.'],
    buy:['Bitte sehr. Habt Dank für den Kauf!','Das gehört jetzt Euch.','Da habt Ihr es. Gute Wahl!'],
    sell:['Abgemacht. Ich nehme es.','Damit sind wir im Geschäft. Danke!','Gekauft. Habt Dank!'],
    service:['Eure Buchung ist eingetragen.','Das ist für Euch gebucht.','Die Buchung ist bestätigt.'],
    board:['Da sind die Aushänge.','Werft einen Blick aufs Brett.','Hier sind die Ausschreibungen.']
};
export function counterLine(view,sequence=0){
    const {state,before,events,content,chat,selection}=view;
    if(!before||!state||state.encounter||before.scene?.at!==state.scene?.at||
        state.entities?.pc?.status==='dead'||!events?.length)return null;
    const rows=t=>events.filter(e=>e.t===t).map(e=>e.d);
    const at=state.scene.at;
    let kind,speaker,desk=false;
    // A Guild registration can itself settle a fee offer.
    const trades=counterReceipts(events,at);
    if(trades.length&&!rows('guild.registered').length){
        if(trades.length!==1)return null;
        const {offer,seller,gold}=trades[0].d;
        if(rows('service.granted').some(d=>(!d.offer||d.offer===offer)&&d.by===seller&&d.at===at)){
            if(!seller||!visibleHere(before,seller)||!visibleHere(state,seller)||
                selection?.party&&selection.party!==seller||selection?.offer&&selection.offer!==offer||
                !Number.isSafeInteger(gold)||gold<0||gold&&!rows('coin.changed').some(d=>d.id==='pc'&&d.delta===-gold))return null;
            speaker=speakers(state,chat,content).find(p=>p.id===seller);
            if(!speaker)return null;
            kind='service';
        }else{
            if(rows('service.granted').length)return null;
            const sale=tradeScene(view);
            if(!sale)return null;
            kind=sale.sale?'sell':'buy';speaker=sale.shop;
        }
    }else{
        const contracts=rows('quest.status').filter(d=>d.at===at&&state.quests?.[d.id]?.kind==='guild_contract'&&
            state.quests[d.id].status===d.to&&(d.to==='active'&&d.taker==='pc'||d.to==='completed'));
        if(rows('guild.registered').length===1)kind='join';
        else if(contracts.length===1){
            const d=contracts[0];
            kind=d.to==='active'?'accept':state.quests[d.id].result==='partial'?'partial':'hand';
        }else if(selection?.kind==='board.read'&&rows('board.shown').length===1)kind='board';
        else return null;
        // A registration has no guaranteed speaker id. Only an unambiguous
        // public desk role may supply a face. Otherwise use the guild seal.
        const staff=speakers(state,chat,content).filter(p=>visibleHere(before,p.id)&&
            state.scene.awareness?.[p.id]!=='unaware'&&
            /\b(clerk|registrar|receptionist|desk|gildenschreiber\w*|schreiber\w*)\b/i.test([knownRole(state,p.id),p.label].join(' ')));
        if(staff.length===1)speaker=staff[0];
        desk=true;
    }
    const pool=lines[kind];
    return {key:'receipt',kind,speaker,label:speaker?.label||(desk?'Gilde':'Handel'),
        text:pool[sequence%pool.length],open:false};
}

const verbs='(?:sag(?:t|te)|frag(?:t|te)|flüster(?:t|te)|ruf(?:t|te)|rief|antwortet(?:e)?|erwidert(?:e)?|murmel(?:t|te)|meint(?:e)?|says?|said|asks?|asked|replies|replied|calls?|called|whispers?|whispered|murmurs?|murmured)';
const beforeTag=new RegExp('^(.{1,84}?)\\s+'+verbs+'\\s*[:,]?$','iu');
const afterTag=new RegExp('^\\s*[,—–-]?\\s*'+verbs+'\\s+([^.,!?;:\\n]{1,84})(?=[.,!?;:\\n]|$)','iu');
const clean=s=>s.replace(/[*_]/g,'').trim().replace(/\s+/g,' ').toLowerCase();
function identify(left,right,cast,stream){
    const intro=left.split(/[.!?;…\n]/).at(-1).replace(/[*_]/g,'').trim();
    const prior=beforeTag.exec(intro)?.[1]||/^([^,:]+):$/.exec(intro)?.[1];
    const tail=right.replace(/[*_]/g,'');
    const after=afterTag.exec(tail);
    // A trailing name still being typed might be only the first name.
    const post=after&&(!stream||after[0].length<tail.length)?after[1]:null;
    const name=clean(prior||post||'');
    if(!name||prior&&post&&name!==clean(post)||/^(du|i|you|ich|er|sie|he|she|unknown|unbekannt)$/.test(name))return;
    const known=cast.filter(f=>clean(f.label)===name);
    if(known.length===1)return known[0];
}

const pairs=new Map([['„','“”'],['“','”'],['"','"'],['»','«'],['«','»'],['‚','‘’'],['‘','’'],['「','」']]);
// Re-project the current cumulative native message, never concatenate token
// payloads. Offsets identify a page across token boundaries and the final.
export function spoken(text,cast=[],stream=false){
    const pages=[];
    if(typeof text!=='string'||/^\s*\[(?:SYSTEM|AVERETH|OOC)/i.test(text))return pages;
    const source=stripTrackerBlocks(text).replace(/<(think|reasoning|analysis|details|script|style|avereth)\b[^>]*>[\s\S]*?(?:<\/\1>|$)|\x60\x60\x60[\s\S]*?(?:\x60\x60\x60|$)|<!--[\s\S]*?(?:-->|$)|<[^>]*(?:>|$)|\x60[^\x60]*(?:\x60|$)/gi,m=>' '.repeat(m.length));
    let end=0;
    for(let i=0;i<source.length;i++){
        const closes=pairs.get(source[i]);
        if(!closes||source[i-1]==='\\')continue;
        let j=i+1;
        while(j<source.length&&(!closes.includes(source[j])||source[j-1]==='\\'||
            source[j]==='’'&&/\p{L}/u.test(source[j+1])))j++;
        const open=j===source.length;
        if(open&&!stream)break;
        const person=identify(source.slice(Math.max(end,i-128),i),source.slice(j+1,j+129),cast,stream);
        let rest=source.slice(i+1,j).replace(/\s+/g,' ').trim(),n=0;
        while(rest){
            let limit=rest.length;
            if(limit>112){
                const space=rest.lastIndexOf(' ',112);
                limit=space>=52?space:112;
                if(/[\ud800-\udbff]/.test(rest[limit-1]))limit--;
            }
            const words=rest.slice(0,limit);
            rest=rest.slice(limit).trimStart();
            pages.push({key:i+'-'+n++,speaker:person,label:person?.label||'Direkte Rede',text:words,open:open&&!rest});
        }
        end=j+1;i=j;
    }
    return pages;
}
