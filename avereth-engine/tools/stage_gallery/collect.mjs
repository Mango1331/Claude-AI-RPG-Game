// Compile ONLY display models from pinned, local, immutable examples.
// No user messages, chat metadata, internal combat sheets or unsurfaced loot.
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {gunzipSync} from 'node:zlib';
import assert from 'node:assert/strict';
import {loadProductContent} from '../../tests/helpers.js';
import {foldChat,rec} from '../../src/host.js';
import {rewardModel} from '../../src/ui/stage/rewards-model.js';
import {tradeScene} from '../../src/ui/stage/interlude-model.js';
import {voyagePlan} from '../../src/ui/stage/voyage-plan.js';
import {sceneryFor} from '../../src/ui/stage/scenery.js';
import {combatResult} from '../../src/ui/stage/combat-timeline.js';
import {counterSamples} from './counters.mjs';
import {duel,duels} from './duels.mjs';
import {fitting,gearTrials} from './looks.mjs';

function history(path,hash) {
    const bytes=readFileSync(path);
    assert.equal(createHash('sha256').update(bytes).digest('hex'),hash);
    return bytes.toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
}
export async function collect(one,two){
    const c=await loadProductContent();
    const u=history(one,'8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1');
    const old=history(two,'845ec09d9a8af5982289f5e2f9a12f6bbe74b714f66c262d8e46ac84c7badee5');
    const sc=JSON.parse(gunzipSync(readFileSync(new URL('../../tests/ui/fixtures/scenarios.json.gz',import.meta.url)))).scenarios;
    const cases=duels(c);
    const close=duel(c,'rogue.long_lunge',{engaged:true,scene:'forest'}).result;
    assert.ok(!close.timeline.some(e=>e.kind==='path'));
    cases.push({group:'Rogue',name:'Long Lunge · bereits nah',scene:'forest',result:close});
    const mixed=duel(c,'mage.arcane_wave',{bystander:true,scene:'road'}).result;
    assert.equal(mixed.cast.length,4);
    assert.deepEqual(mixed.timeline.filter(e=>e.kind==='hit').map(e=>e.target).sort(),['mon.a','mon.b']);
    cases.push({group:'Mage',name:'Arcane Wave · zwei Bänder',scene:'road',result:mixed});
    const fold=(chat,n)=>{
        const projection=foldChat(chat,n);
        assert.equal(projection.errors.length,0);
        return projection.state;
    };
    function picture(chat,n,group,name,source){
        const before=fold(chat,n),after=fold(chat,n+1);
        const row=rec(chat[n]);
        const {events}=row,selection=row.action_input?.selection;
        const receipt={before,after,events,opened:row.reply_view?.opened};
        const api={state:after,before,chat:chat.slice(0,n+1),events,selection,content:c,revision:'demo',receipt};
        const scene=sceneryFor(before,c).key;
        const entry={group,name,scene,source:source+' · M'+n};
        if(group==='Reisen'){
            const plan=voyagePlan({...api,state:before},selection);
            assert.ok(plan,'route '+n);
            const state=fold(chat,n+2);
            const at=state.scene.at;
            const events=rec(chat[n+1]).events.filter(e=>['scene.moved','pulse.outcome','pulse.rolled'].includes(e.t))
                .map(({t,d:{open,halt,at}})=>({t,d:{open,halt,at}}));
            Object.assign(entry,{plan,land:sceneryFor(state,c).key,
                arrival:{state:{scene:{at},places:{[at]:{name:state.places[at]?.name,parent:state.places[at]?.parent}}},events}});
        }else{
            if(group==='Kämpfe'){
                entry.result=combatResult(api);assert.ok(entry.result,'combat '+n);
                // Keys address a temporary revision. No game identifiers required by the list.
                for(const e of entry.result.timeline)delete e.key;
            }
            if(group==='Handel'){
                entry.counter=tradeScene(api);assert.ok(entry.counter,'trade '+n);
            }
            entry.plate=rewardModel(receipt,c);
            if(group==='Funde')assert.ok(entry.plate,'reward '+n);
        }
        cases.push(entry);
    }
    for(const [n,name] of [[15,'Hinterhalt am Steinbruch'],[29,'Drei Scouts'],[31,'Welle im Nahkampf'],[33,'Sieg über die Scouts'],
        [43,'Warriors rücken vor'],[45,'Letzte Reserven'],[47,'Basisangriff zum Sieg'],[57,'Palisade Chief'],[59,'Elitesieg im Palisadenraum']])
        picture(u,n,'Kämpfe',name,'User33');
    for(const [n,name] of [[19,'Wolf auf der Weide'],[33,'Skelette im kurzen Band'],[35,'Wechsel ins Nahband'],[37,'Die letzten Knochen'],[55,'Gallery Warden'],[57,'Sieg in der Krypta']])
        picture(old,n,'Kämpfe',name,'User32');
    picture(sc.s10_charakter.chat,81,'Kämpfe','Ossuary Lord · Boss','Labor s10');
    for(const [n,name] of [[11,'Zur Jagd'],[17,'Heimweg mit PULSE'],[25,'Zum Dungeontor'],[27,'Hinter die Palisaden'],[39,'Durch die Gänge'],[41,'Tiefer im Bau'],[55,'Schleichen'],[63,'Vom Dungeon zur Halle'],[69,'Hinaus zum Markt'],[71,'In den Laden']])
        picture(u,n,'Reisen',name,'User33');
    picture(sc.s05_pulse_halt.chat,23,'Reisen','PULSE · Zwischenhalt','Labor s05');
    const journey=cases.find(e=>e.group==='Reisen');
    cases.push({...journey,name:'Alternative Kamerafahrt',voyageStyle:'pan'});
    const passage=cases.find(e=>e.plan?.mode==='corridor');
    cases.push({...passage,name:'Treppe abwärts',source:'Regieprobe · ohne Ankunft',land:passage.scene,
        plan:{...passage.plan,mode:'stairs',descent:true,destination:'Treppe'},arrival:null});
    for(const [n,name] of [[7,'Registrierung'],[9,'Ein Auftrag'],[15,'Jagdbeute'],[33,'Drei Stufen'],[59,'Trophäe und Axt'],[65,'Abgabe und Aufstieg']])
        picture(u,n,'Funde',name,'User33');
    picture(sc.s10_charakter.chat,81,'Funde','Bossbelohnung','Labor s10');
    picture(u,75,'Handel','Verkauf · 49 Gold','User33');
    picture(u,81,'Handel','Verkauf · 5 Gold','User33');
    picture(sc.s08_handel.chat,23,'Handel','Proviant kaufen','Labor s08');
    cases.push(...counterSamples(cases.find(e=>e.counter?.sale)));
    cases.push({group:'Aktionen',name:'Warten auf die Erzählung',scene:'inn',ambient:true,source:'Regieprobe · Phasenwechsel'});
    cases.push(...gearTrials(c,cases));
    for(const e of cases){
        // No temporary revision key is needed in a local replay.
        if(e.result){
            const {cast,timeline}=e.result;
            e.result={cast,timeline:timeline.map(({key,...visible})=>visible)};
        }
        e.source ??= e.group==='Baukasten'?'Testfähigkeit · Engineprobe':'Engineprobe · Ruleset 2';
    }
    cases.push(...fitting(cases));
    return cases;
}
