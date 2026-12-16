// Short, offline-only rehearsals. Fixtures are copied before opening ST.
// The player sees only controls. These assertions run after saved readback.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {foldChat} from '../../../src/host.js';
import {pairedOpening} from './run_live.mjs';
import {project} from './campaign_trace.mjs';

const preview=['Starter Arcane Staff','Rüstung','Ablegen'];
export const paths={
    study:['Spellbook','Lernen & Üben','Studieren','Aktion senden'],
    trade:['Handel',{button:'Menge Healing Potion',value:'2'},'Mehr Mana Potion','Kaufen · 68 Gold'],
    atelier:['fine E-rank arcane staff',...preview,'Verwerfen','Anprobieren',...preview,'Änderungen übernehmen',
        'Entwicklung','Verstand erhöhen','Entwurf prüfen','Punkte verteilen',
        'Spellbook','Lernen & Üben',{button:'Üben',near:'Arcane Wave'},'Aktion senden'],
    party:['Gruppe','Verwalten','Hier warten · Dann Weaver','Im Atlas alle Reiseoptionen anzeigen','➳ Alderwatch','Aktion senden'],
    field:['Aufträge','A guide for the farrier','Annehmen','Aufträge','Mitnehmen · the travelling farrier'],
    guild:['Aufträge','Cull the Millpond Gnashers','Annehmen'],
    payout:["Adventurers' Guild hall, Alderwatch",'Aktion senden','Aufträge','Abgeben · 90 Gold'],
};

export async function fixture(name) {
    const {loadProductContent}=await import('../../../tests/helpers.js');
    const content=await loadProductContent();
    const source=await scenario(name,content);
    const seed=source[0].extra.avereth.events.find(e=>e.t==='campaign.started').d.seed;
    const city=['trade','study'].includes(name)?'Ashbridge':'Alderwatch';
    // Pre-.284 saves bind even elapsed times into actionPrefix. Start a new
    // current campaign and supply only the test history before the first move.
    const chat=pairedOpening([source[0]],content,seed,city).concat(source.slice(1));
    const records=project(chat);
    const opening=chat.map((m,i)=>({...m,extra:records[i].extra}));
    if (name!=='field') return opening;
    // The node harness has no host envelopes. Supply ST's initial swipe before
    // the first save, so reloading the last reply does not invent a revision.
    return opening.map((m,i)=>{
        const send_date=new Date(Date.UTC(2026,0,1,0,i)).toISOString();
        return {...m,send_date,name:m.is_user?'Alaric':m.is_system?'Avereth System':'Avereth Engine Test v4',
            ...(!m.is_user && {swipe_id:0,swipes:[m.mes],swipe_info:[{send_date,extra:m.extra}]})};
    });
}

async function scenario(name,content) {
    if (name==='field') {
        // Fresh .298 engine board. The UI chooses and accepts the actual posting.
        const {registered}=await import('../../../tests/v4/chain_lib.js');
        return (await registered({board:null,seed:25})).g.chat;
    }
    if (name==='trade') {
        const {exampleChat}=await import('../../../tests/v4/counter_fixture.js');
        return exampleChat(content,'alchemist');
    }
    const file=new URL('../../../tests/ui/fixtures/scenarios.json.gz',import.meta.url);
    const {scenarios:s}=JSON.parse(gunzipSync(readFileSync(file)));
    if (name==='study') {
        // Same initial possession as r282_k11. No pre-booked learning goal.
        const {itemTraits}=await import('../../../src/v4/items.js');
        const chat=s.s01_stadt.chat.slice(0,7);
        const manual={name:'Primer of Ward',kind:'document',
            teaches:{source:'manual',fn:'guard',tags:['Defense'],aspects:null}};
        chat.at(-1).extra.avereth.events.push({t:'object.created',d:{object:{
            id:'obj.primer',name:manual.name,kind:manual.kind,qty:1,stack:false,unit:null,
            ...itemTraits(content,manual,0),holder:{entity:'pc'},marks:[],for_quests:[],source:{how:'loot',turn:3},
        }}});
        return chat;
    }
    if (name==='party') return s.s09_party.chat.slice(0,25); // still safe to wait inside the hall
    if (name==='guild') return s.s02_gildenbrett.chat;
    return s.s10_charakter.chat;
}

export function checkPath(name,i,step,before,after) {
    const n=i+1;
    const {panel,latest}=step.visible;
    const events=after.slice(before.length).flatMap(m=>m.extra.avereth?.events || []);
    const all=t=>events.filter(e=>e.t===t).map(e=>e.d);
    const one=t=>{
        const found=all(t);
        assert.equal(found.length,1,t+' at '+name+'/'+n);
        return found[0];
    };
    assert.equal(all('extract.failed').length,0);
    const commits={study:[4],trade:[4],atelier:[10,14,18],party:[3,6],guild:[3],field:[3,5],payout:[2,4]};
    if (!commits[name].includes(n)) {
        assert.deepEqual(after,before,'unexpected save change during preview or navigation');
        if (name==='atelier' && [4,9].includes(n)) assert.match(panel,/2 Änderungen geplant/);
        if (name==='atelier' && n===5) assert.doesNotMatch(panel,/Änderungen geplant/);
        if (name==='atelier' && n===13) assert.match(panel,/Punkteentwurf[\s\S]*INT\s*\+1/);
        if (name==='party' && n===5) assert.match(panel,/Reise: Alderwatch/);
        return;
    }
    assert.equal(step.inputs.length,1);
    const s=foldChat(after).state;
    const hall='loc.alderwatch.guild_hall';
    if (name==='study') {
        const {goal}=one('growth.opened');
        assert.equal(goal.source.object,'obj.primer');
        assert.equal(one('growth.session').goal,goal.id);
        const progress=one('growth.progress');
        assert.ok(progress.goal===goal.id && progress.lp>0);
        one('extract.applied');
        assert.match(latest,/LEARNING .*Primer of Ward: 60 min, \+10 LP/);
    } else if (name==='trade') {
        one('transaction.completed');
        assert.equal(one('coin.changed').delta,-68);
        assert.equal(s.entities.pc.sheet.gold,312);
        assert.deepEqual(all('object.created').map(({object:o})=>[o.name,o.qty,o.holder.entity]),
            [['Healing Potion',2,'pc'],['Mana Potion',1,'pc']]);
        assert.match(latest,/Gekauft · 2 × Healing Potion · 1 × Mana Potion/);
    } else if (name==='atelier' && n===10) {
        const changes=all('item.equipped');
        assert.deepEqual(changes.map(c=>c.slot).sort(),['armor','weapon']);
        const equipment=s.entities.pc.sheet.equipment;
        assert.equal(equipment.weapon,'starter_arcane_staff_r2');
        assert.equal(changes.find(c=>c.slot==='weapon').item,equipment.weapon);
        assert.ok(!equipment.armor);
        assert.equal(changes.find(c=>c.slot==='armor').item,null);
        assert.match(latest,/OUTFIT[\s\S]*Starter Arcane Staff/i);
    } else if (name==='atelier' && n===14) {
        const change=one('stat.assigned');
        assert.equal(change.stat,'INT');
        assert.equal(change.amount,1);
        assert.equal(s.entities.pc.sheet.stats.INT,47);
        assert.equal(s.entities.pc.sheet.free_points,9);
        assert.match(latest,/INT \+1 -> 47[\s\S]*left: 9/);
    } else if (name==='atelier') {
        one('growth.session');
        const gain=one('skill.progress');
        assert.ok(gain.gained>0 && gain.name==='Arcane Wave');
        one('extract.applied');
        assert.match(latest,/PRACTICE .*Arcane Wave: 60 min/);
    } else if (name==='party' && n===3) {
        const m=one('party.member');
        assert.equal(m.mode,'wait');
        assert.equal(m.who,'npc.npcwiry_adventurer');
        assert.match(latest,/Dann Weaver waits here/);
    } else if (name==='party' || (name==='payout' && n===2)) {
        const at=name==='party'?'loc.alderwatch':hall;
        assert.equal(one('scene.moved').at,at);
        assert.equal(s.scene.at,at);
        one('extract.applied');
        assert.match(panel,name==='party'?/Alderwatch\s*Tag/:/Adventurers' Guild hall/);
        if (name==='party') {
            assert.equal(s.party.members['npc.npcwiry_adventurer'].at,hall);
            assert.equal(s.party.members['npc.sera'].mode,'follow');
        }
    } else if (name==='field') {
        const q=Object.values(s.quests).find(x=>x.family==='escort' && x.status==='active');
        assert.ok(q);
        const id=s.anchors[q.anchors[q.objectives[0].anchor]].bound.self.ref;
        assert.ok(s.scene.present.includes(id));
        if (n===3) assert.equal(one('quest.status').id,q.id);
        else {
            assert.equal(one('party.member').who,id);
            assert.equal(s.party.members[id].mode,'follow');
            assert.equal(s.party.members[id].duty,q.objectives[0].work);
            assert.equal(step.calls.length,1);
        }
    } else if (name==='guild') {
        const q=one('quest.status');
        assert.equal(q.id,'quest.cull_the_millpond_gnashers');
        assert.equal(q.to,'active');
        one('object.created');
        assert.match(latest,/Angenommen · Cull the Millpond Gnashers/);
    } else {
        const q=one('quest.status');
        assert.equal(q.id,'quest.clear_the_old_crown_catacombs_level_1');
        assert.equal(q.to,'completed');
        one('transaction.completed');
        assert.equal(one('coin.changed').delta,90);
        assert.equal(s.entities.pc.sheet.gold,748);
        assert.equal(one('xp.changed').amount,450);
        assert.match(latest,/Abgegeben · Clear the Old Crown Catacombs, Level 1 · 90 Gold · 450 XP/);
    }
}
