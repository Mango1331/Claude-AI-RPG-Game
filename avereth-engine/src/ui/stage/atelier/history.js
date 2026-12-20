import {messageEvents} from '../../../host.js';
import {skillOf,startStyles} from '../../../content.js';
import {hash32} from '../../../util.js';

const illustration = {class:'temple',skill:'crystal-hall',growth:'mountain',guild:'guild',quest:'city',relic:'forest',place:'crypt-gate'};
const token = (...parts) => hash32(JSON.stringify(parts));

// Only the valid prefix of the active swipe contributes. A message number is a
// citation, never an identity. The same object keeps its acquisition anchor
// through equipping, dropping, returning and selling. Templates are stack IDs.
export function history({chat,content:c,state:s,historyEnd=chat.length}) {
    const rows=[], progress=new Map(), objects=new Map(), seen=new Map(), sales=new Set();
    const skillName = key => skillOf(c,key,s)?.name;
    // Index each citation once, retaining the original order within a message.
    // The successor inherits PP references, not the predecessor's learning event.
    const previous=new Map(), successor=new Map();
    for(const entry of s.entities.pc.sheet.skill_history||[]){
        previous.set(entry.evolved_to,entry);
        successor.set(entry.id,entry.evolved_to);
    }
    function cite(key,n,title){
        if(!progress.has(key))progress.set(key,[]);
        progress.get(key).push({n,title});
    }
    let turn=0, seed;
    for(let i=0;i<historyEnd;i++){
        const events=messageEvents(chat[i]);
        if(!events.length)continue;
        const text=hash32(chat[i].mes);
        for(const [index,{t,d}] of events.entries()){
            if(t==='campaign.started')seed=d.seed;
            if(t==='turn.begun')turn=d.turn;
            const personal=d.id==='pc';
            const anchor=()=>{
                const origin=token(seed,turn,text,t,d);
                const ordinal=seen.get(origin)||0;
                seen.set(origin,ordinal+1);
                return 'e'+origin+'-'+ordinal;
            };
            function add(cat,title,desc,more={}){
                if(title)rows.push({id:anchor(),turn,n:i+1,source:t,cat,title,desc,main:cat!=='relic',...more});
            }
            if(t==='creation.class_selected')add('class',c.classes?.get?.(d.class)?.name || d.class,'Class choice');
            if(t==='creation.completed' && d.style){
                const cls=s?.entities?.pc?.sheet?.class;
                const list=cls && c.classes?.get?.(cls) ? startStyles(c,cls) : [];
                const style=list.find(x=>x.id===d.style);
                if(style && list.length>1)add('class',style.name+' style','Starting style',{main:false});
            }
            if(t==='creation.completed')for(const skill of d.skills||[])add('skill',skillName(skill),'Starting skill',{skill,main:false});
            if(personal && t==='class.evolved')add('class',d.profile?.name,d.profile?.description);
            if(personal && t==='level.up')add('growth','Level '+d.level,d.rank?'Power rank '+d.rank:'Level up',{main:false});
            if(t==='guild.registered'||t==='guild.promoted')add('guild',d.rank,t==='guild.registered'?'Joined guild':'Guild promotion'+(d.from?' · '+d.from+' → '+d.rank:''));
            if(t==='growth.noted')for(const note of d.links || []) {
                const entry=s.growth?.links?.[note.pairKey];
                const index=entry?.proofs.findIndex(p=>p.fight===note.fight) ?? -1;
                if(index>=0)add('growth',note.actions.map(a=>skillName(a.skill)).join(' → '),
                    index+1>=entry.need?'Link earned · choose in Growth':'Linked practice · '+(index+1)+'/'+entry.need,
                    {main:index+1>=entry.need});
            }
            if(t==='growth.linked')add('growth',d.choice?'Link active':'Link off',
                d.choice?.key.split('+').map(k=>skillName(k.split('@')[0])).join(' ↔ ') || 'Both skills remain yours',{main:false});
            if(personal && t==='skill.learned'){
                const title=d.why||'Learned';
                add('skill',skillName(d.skill),title,{skill:d.skill});
                cite(d.skill,i+1,title);
            }
            if(personal && t==='skill.evolved'){
                add('skill',d.name,d.from_name+' → '+d.name,{skill:d.to,from:d.from_name});
                cite(d.to,i+1,d.from_name+' → '+skillName(d.to));
            }
            if(personal && t==='skill.progress' && d.to){
                const title='P'+d.to.prof+' · '+d.to.pp+' PP';
                const next=successor.get(d.skill);
                if(next)cite(next,i+1,previous.get(next).name+' · '+title);
                else cite(d.skill,i+1,title);
            }
            if(personal && t==='passive.gained')add('skill',s.passive_defs?.[d.passive]?.name,'Passive gained');
            if(t==='quest.status' && (d.taker==='pc'||s.quests?.[d.id]?.taker==='pc')){
                const desc={active:'Quest accepted',completed:'Quest completed',failed:'Quest failed',turned_in:'Quest turned in'}[d.to];
                if(desc)add('quest',s.quests[d.id]?.title,desc,{main:d.to!=='active'});
            }
            if(t==='dungeon.cleared' && d.credit==='pc')add('place',s.places?.[d.id]?.name||s.dungeons?.[d.id]?.name,'Floor '+d.floor+' cleared');
            const obj=t==='object.created'?d.object:null;
            if(obj || (t==='object.moved' && d.to?.entity==='pc')){
                const id=obj?.id||d.split||d.id;
                const o=obj||s.objects[id];
                if(!o || objects.has(id) || obj && obj.holder?.entity!=='pc')continue;
                const item='o'+token(id,anchor());
                objects.set(id,item);
                const special=o.source?.how==='special_reward';
                add('relic',o.name,special?'Special loot':o.source?.how==='bought'?'Purchased':'Received',
                    {item,art:special?'prize':'pack',main:special});
            }
            if(t==='object.moved' && !d.split && d.to?.entity!=='pc'){
                const sale=events.slice(index+1).find(e=>e.t==='transaction.completed');
                if(sale?.d.to==='pc' && (sale.d.from??null)===(d.to?.entity??null))sales.add(d.id);
            }
        }
    }
    const identity=id=>objects.get(id)||'i'+token(seed,id);
    const sold=new Set([...sales].map(identity));
    return {rows,identity,previous,progress,sold,seed};
}

export function chapters({rows,sold},items) {
    const held=new Set(items.map(x=>x.anchor));
    const book=[];
    for(const entry of rows){
        if(entry.item && !held.has(entry.item))entry.past=sold.has(entry.item)?'Sold':'No longer owned';
        let chapter=book.at(-1);
        if(!chapter || (chapter.rows.length>=12 && entry.turn!==chapter.rows.at(-1).turn)){
            chapter={rows:[]};book.push(chapter);
        }
        chapter.rows.push(entry);
    }
    if(!book.length)return [{title:'History',scene:'study',lead:'No milestones yet.',rows:[]}];
    for(const chapter of book){
        const focus=chapter.rows.findLast(e=>e.main)||chapter.rows[0];
        chapter.title=focus.title;
        chapter.lead=focus.desc;
        chapter.scene=illustration[focus.cat];
    }
    return book;
}
