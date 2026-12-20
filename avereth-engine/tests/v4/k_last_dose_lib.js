// The Last Dose. Chat4 is the product host with scripted local plan/extract replies.
// Only the starting veteran's prior XP and allocations are a fixture, before the first trip.
import assert from 'node:assert/strict';
import {content,HALL,PERSON,who,whole,listed} from './chain_lib.js';
import {campaign,inject,say,GO} from './patch8_lib.js';
import {awardXp,assignStat} from '../../src/progression.js';
import {applyEvent} from '../../src/state.js';

const kits={
    bow:['Rogue','Bow: Reedline Shot + Twin Shot',['AGI','PER','VIT']],
    guard:['Warrior','Heavy Slash and Guard',['STR','VIT','AGI']],
    ward:['Mage','Arcane Bolt and Arcane Ward',['INT','WIL','VIT']]
};

export async function begin(style='bow',seed=7) {
    const [cls,skills,stats]=kits[style];
    const g=await campaign(content,{seed,cls,skills});
    const s=g.state(), sh=s.entities.pc.sheet;
    g.start=sh.gold;
    assert.equal(s.mode,'story');
    const events=[];
    const put=e=>{applyEvent(s,e);events.push(e);};
    awardXp(sh,2100,content,'Level 7 campaign fixture').forEach(put);
    for(const [i,stat] of stats.entries()) assignStat(sh,stat,[14,10,6][i],content).events.forEach(put);
    assert.equal(sh.level,7);
    inject(g,events);
    await say(g,'I walk to the Alderwatch Guild hall.',GO(HALL));
    await g.reply('Alaric enters the Guild hall. Maren, the clerk, looks up.',PERSON({ref:'Maren',name:'Maren',role:'guild clerk',desc:['guild clerk']}));
    const clerk=who(g,'Maren');
    await say(g,'I pay 20 gold to register at the Guild.',{type:'pay',to:clerk,amount_gold:20,for:'Guild registration'});
    await g.reply('Maren takes the fee and records the registration.');
    await say(g,'I read the Guild board.',{type:'board.read',rank:null});
    await g.reply('Alaric reads the notices on the board.');
    whole(g,'Alderwatch');
    const q=listed(g).find(q=>q.fieldJob);
    return {g,q};
}

import {actionPrefix,validateActionSelection} from '../../src/action_input.js';
import {naturalText} from '../../src/action_text.js';
import {prepareGenerationAsync} from '../../src/v4/runtime.js';
import {trailAt} from '../../src/v4/trails.js';
import {cargoStatus} from '../../src/v4/battlefield.js';
import {courierId} from '../../src/v4/rescue.js';
import {withForce,QUIET,CREATURE,foes} from './chain_lib.js';
import {walk,lastUser} from './patch8_lib.js';

export const skill={bow:'rogue.reedline_shot',guard:'warrior.heavy_slash',ward:'mage.arcane_bolt'};
export const reload=g=>{g.chat=JSON.parse(JSON.stringify(g.chat));return g;};
export async function hud(g,choice) {
    const s=g.state(), selection={id:'dose.'+g.chat.length,...choice};
    const check=validateActionSelection(selection,s,content);
    assert.ok(check.ok,JSON.stringify([choice,check.reason]));
    const text=naturalText(selection,s,content) || choice.label || (choice.kind==='secure'?'I secure the wagon rope.':choice.kind);
    const input={v:1,id:selection.id,revision:1,selection,mode:'hud_roleplay',
        base_revision:actionPrefix(g.chat),text,label:text,generated:true};
    g.chat.push({is_user:true,mes:text,extra:{avereth_action_input:input}});
    const r=await prepareGenerationAsync(g.chat,g.content,{type:'normal',settings:{planner:true,combatNarration:'mechanical'},
        llm:req=>assert.fail('Unexpected model request '+req.purpose)});
    if (r.action==='panels') g.chat.push({mes:r.panels.join('\n'),is_user:false,is_system:true,extra:{avereth_panel:true}});
    else {
        assert.equal(r.action,'context',JSON.stringify(r.notice));
        await g.reply('He follows through.');
    }
    return {check,record:lastUser(g),r};
}
async function command(g,text,cmd) {
    const r=await say(g,text,cmd);
    if(r.action==='context')await g.reply('The clerk checks the book.');
    return r;
}

export async function lastDose({style='bow',seed=21,accept=true}={}) {
    return withForce(QUIET,async()=>{
        const {g}=await begin(style,seed);
        const first=listed(g).find(q=>q.source.start);
        await command(g,'I take the vole hunt.',{type:'quest.accept',quest:first.id});
        await say(g,'I go to the Alderwatch countryside.',GO(first.hunt.at));
        await g.reply('He reaches the countryside. A cider vole bares its little teeth.',
            CREATURE({ref:'vole',species:first.hunt.species,anchor:first.hunt.anchor,desc:[first.hunt.species]}));
        const vole=foes(g)[0];
        for(let i=0;i<4 && g.state().entities[vole].status==='alive';i++) await hud(g,{kind:'attack',target:vole,skill:skill[style],approach:true});
        assert.equal(g.state().entities[vole].status,'dead');
        for(let i=0;i<3;i++) {
            const r=await say(g,'#rest 1440');
            assert.equal(r.action,'panels');
        }
        await walk(g,HALL);
        await command(g,'I turn in the vole hunt.',{type:'quest.turn_in',quest:first.id});
        assert.equal(g.state().quests[first.id].status,'completed');
        await command(g,'I read the guild board.',{type:'board.read',rank:null});
        const q=listed(g).find(x=>x.fieldJob);
        assert.ok(q,'Medicine at Bell Vale listed on Day 4');
        const {at}=q.fieldJob;
        assert.equal(q.status,'listed');
        assert.equal(cargoStatus(g.state()),null);
        if(accept) await command(g,'I take Medicine at Bell Vale.',{type:'quest.accept',quest:q.id});
        assert.equal(g.state().quests[q.id].status,accept?'active':'listed');
        await walk(g,at,{text:'I walk to Bell Vale.',prose:'He reaches Bell Vale.'});
        assert.equal(g.state().scene.at,at);
        for(let n=0;n<2;n++) {
            const t=trailAt(g.state(),at);
            assert.ok(t.active && !t.ref);
            await hud(g,{kind:'area.explore',at,tracks:true,trailRef:t.id,label:t.label});
        }
        const foe=trailAt(g.state(),at).ref;
        const cargo=cargoStatus(g.state());
        assert.equal(cargo.stock,3);
        assert.equal(foe,'mon.vale.thorn');
        const person=courierId(cargo.cargoRef);
        assert.equal(g.state().entities[person].status,'alive');
        assert.ok(!g.state().rescues?.[person]);
        whole(g,'S1');
        return {g,q,foe,person,style,seed,accept};
    });
}
