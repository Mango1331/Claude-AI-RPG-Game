import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

export const stamp=v=>createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0,24);
export function readArchive(view,chat,tools) {
    const {foldChat,messageEvents,inventoryModel,c}=tools;
    const {state:s,failures}=foldChat(chat);
    assert.deepEqual(failures,[],'Kein Rückblick auf einen ungültigen Fold');
    const bag=inventoryModel(s,c).groups.flatMap(g=>g.items);
    view.pack.forEach((v,i)=>{
        if(v.sample)return;
        // The stress sample inserts additional weapons between groups.
        const entry=bag[view.pack.slice(0,i).filter(x=>!x.sample).length];
        assert.equal(entry.name,v.name);
        v.anchor=stamp([entry.id,s.objects[entry.id]?.source,v.name]);
    });
    view.pc.guild=s.guild.membership?.rank||view.pc.guild;
    view.turn=s.turn;
    let chapter,turn=0,first=true,rank='F';
    const book=view.book=[],path=new Set();
    function open(title,scene,lead){
        chapter={title,scene,lead,rows:[]};book.push(chapter);
    }
    const ancestors=s.entities.pc.sheet.skill_history||[];
    const skillFor=key=>view.skills.find(x=>x.id===key||x.id===ancestors.find(a=>a.id===key)?.evolved_to);
    const findItem=k=>view.pack.find(x=>x.anchor===stamp([k,s.objects[k]?.source,s.objects[k]?.name]));
    for(const [index,msg] of chat.entries()) {
        const n=index+1;
        const events=messageEvents(msg);
        for(const [i,{t,d}] of events.entries()){
            if(t==='turn.begun')turn=d.turn;
            const id=stamp([n,i,t,d]);
            const add=(cat,title,desc,more={})=>{
                assert.ok(chapter);
                chapter.rows.push({id,n,turn,cat,title,desc,source:t,...more});
            };
            if(t==='creation.completed') {
                const loc=s.places[s.guild.membership?.branch]?.name||foldChat(chat,n).state.scene.place?.split('outside ').at(-1);
                open('Vor den Toren von '+loc,'road','Am Anfang stehen ein Stab und zwei Zauber.');
                add('class','Mage','Mit Flame Lance und Arcane Wave beginnt Alarics Weg auf Machtrang F.',{main:true});
            }
            if(t==='guild.registered')add('guild','Die erste Gildenmarke','In '+s.places[d.branch].name+' wird Alaric als '+d.rank+' aufgenommen.',{main:true,scene:'guild'});
            if(t==='quest.status'&&d.to==='active'&&first){
                add('quest','Der erste Auftrag',s.quests[d.id].title);first=false;
            }
            if(t==='party.member'&&d.mode==='follow'){
                const person=s.entities[d.who]?.name;
                const met=s.memories.some(a=>a.turn<=turn&&a.who.includes('pc')&&a.who.includes(d.who));
                if(person)add('companion',person+' schließt sich an','Von hier an reisen '+person+' und Alaric gemeinsam.',{memory:met,scene:'guild'});
            }
            if(t==='party.member'&&d.mode==='left'&&s.entities[d.who]?.name)add('companion','Getrennte Wege',s.entities[d.who].name+' verlässt die Gruppe.');
            if(t==='quest.status'&&d.to==='completed')add('quest','Der Auftrag ist erfüllt',s.quests[d.id].title,{main:true});
            if(t==='guild.promoted')add('guild','Gildenrang '+d.rank,d.from+' → '+d.rank,{main:true,scene:'guild'});
            if(t==='scene.moved'&&['loc.mossback_warrens','loc.old_crown_catacombs'].includes(d.at)&&!path.has(d.at)){
                const place=s.places[d.at]?.name;
                if(!place)continue;
                path.add(d.at);
                open(place,d.at.includes('mossback')?'warrens-gate':'crypt-gate','Zum ersten Mal betritt Alaric '+place+'.');
                add('place','Über die Schwelle',place+' · erster belegter Besuch');
            }
            if(t==='dungeon.cleared'&&d.credit==='pc'){
                const place=s.places[d.id]?.name;
                if(!place)continue;
                const won=events.find(e=>e.t==='encounter.ended')?.d;
                const reward=Object.values(s.objects).find(o=>o.source?.how==='special_reward'&&o.source.encounter===won?.id&&won?.summary.defeated.includes(o.source.foe));
                const foe=s.entities[reward?.source.foe]?.name;
                const memory=s.memories.some(a=>a.turn===turn&&a.who.includes('pc')&&a.who.includes(reward?.source.foe));
                add('quest',foe?foe+' fällt':'Ebene '+d.floor+' geräumt',place+' · Ebene '+d.floor+' ist geräumt.',{main:true,memory});
            }
            if(t==='object.created'&&d.object.source?.how==='special_reward'&&/Trophy/.test(d.object.name)){
                const obj=findItem(d.object.id);
                if(obj)add('relic',obj.name,'Eine Trophäe aus dem Kampf.',{item:obj.anchor,art:'prize'});
            }
            if(d.id!=='pc')continue;
            if(t==='level.up'){
                if(d.rank&&rank!==d.rank){
                    add('growth','Machtrang '+d.rank,'Auf Stufe '+d.level+' wechselt Alaric von '+rank+' auf '+d.rank+'.',{main:true});
                    rank=d.rank;
                }
                if(!events.slice(i+1).some(e=>e.t===t&&e.d.id==='pc')&&[2,5,10,20,view.pc.level].includes(d.level))
                {
                    const gain=events.filter(e=>e.t===t&&e.d.id==='pc').length;
                    const desc=gain>1?'Von Stufe '+(d.level-gain)+' auf '+d.level+' in einem Zug.':
                        d.level===2?'Der erste Aufstieg nach dem Start.':'Ein weiterer Schritt auf Machtrang '+d.rank+'.';
                    add('growth','Stufe '+d.level,desc);
                }
            }
            if(t==='skill.learned'){
                const sk=skillFor(d.skill);
                if(sk)add('skill',sk.name,sk.origin==='stone'?'Ein Fähigkeitsstein vermittelt Alaric diese Kunst.':'Eine neue Kunst ist erlernt.',{skill:sk.id,main:true});
            }
            if(t==='skill.progress'&&d.to?.prof===5){
                const sk=skillFor(d.skill);
                if(sk&&!book.some(c=>c.rows.some(e=>e.master===d.skill)))add('skill','Meisterschaft · '+(sk.id===d.skill?sk.name:sk.was),'Die Kunst hat P5 erreicht.',{skill:sk.id,master:d.skill});
            }
            if(t==='skill.evolved'){
                open('Ein neuer Name','crystal-hall','Aus '+d.from_name+' geht '+d.name+' hervor.');
                add('skill',d.name,'Aus '+d.from_name+' weiterentwickelt.',{skill:d.to,from:d.from_name,main:true});
            }
            if(t==='class.evolved')add('class',d.profile.name,'Alaric wählt seine Klassenentwicklung.',{main:true});
        }
    }
    return view;
}
