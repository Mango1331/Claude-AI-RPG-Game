// Build only. Public demonstration scenes made by the existing local harness.
import {readFileSync as read} from 'node:fs';
import {loadProductContent} from '../../tests/helpers.js';
import {campaign,inject,say} from '../../tests/v4/patch8_lib.js';
import {atlasPlaces} from '../../src/v4/geography.js';
import {arrivalEvents} from '../../src/v4/arrival.js';
import {applyEvent} from '../../src/state.js';
import {indexSheets,projectAtlas} from '../../src/ui/stage/world/projection.js';
import {travelPlan} from '../../src/v4/routes.js';
import {printedRoad} from '../../src/ui/stage/world/navigator.js';
import {voyagePlan,voyageResult,pulseStop} from '../../src/ui/stage/voyage-plan.js';
import assert from 'node:assert/strict';

export const sheet=id=>JSON.parse(read(new URL('../../src/ui/stage/world/plates/'+id+'.json',import.meta.url)));
export async function landscape(){
    const content=await loadProductContent();
    const g=await campaign(content,{seed:2});
    const to='town.matwick';
    inject(g,[{t:'place.updated',d:{id:'loc.crownheart',set:{known:'reported'}}},...['town.raft-end',to].map(id=>{
        const row=atlasPlaces.get(id);
        return {t:'place.created',d:{place:{id,name:row.name,atlas:id,kind:row.kind,parent:row.realm,realm:row.realm,tags:[],known:'reported'}}}
    })]);
    const world=sheet('world'),index=indexSheets(world,world.filter(o=>o.realm).map(o=>sheet(o.id)));
    const from=g.state(),destination=to;
    const plan=voyagePlan({state:from,content},{kind:'go',to:destination});
    const route=printedRoad(index,projectAtlas(from,content,index),plan);
    assert.deepEqual(plan.route.legs.map(l=>l.minutes),[60,55,60]);
    assert.equal(route.points.length,5);
    const town=structuredClone(from);
    for(const ev of arrivalEvents(town,content,{to:'loc.alderwatch'}))applyEvent(town,ev);
    const model=projectAtlas(town,content,index);
    const marker=Object.values(model.db).find(o=>o.role==='smith');
    const address=model.reverse.get(marker.id);
    assert.ok(address);
    const prev=content.rules.pulse.force;
    content.rules.pulse.force={open:true,kind:'danger'};
    await say(g,'I walk to Matwick.',{type:'go',to});
    const reply=await g.reply('A collapsed footbridge halts you short of Matwick.',{
        expected:{1:{arrived:false,at:null,with:null}},deltas:[{type:'time',during:'travel',minutes:999,seq:1}]});
    content.rules.pulse.force=prev;
    assert.equal(reply.record.extraction.status,'applied');
    const stop=g.state(),after={state:stop,events:reply.record.events};
    const result=voyageResult(plan,after);
    assert.equal(result.status,'halt');
    const halt=printedRoad(index,projectAtlas(stop,content,index),{from:stop.scene.at,to,route:travelPlan(stop,content,stop.scene.at,to)});
    assert.equal(stop.scene.passage.paid,87);
    assert.ok(halt.start>0);
    return {content,index,town,address,from,plan,route,halt,result,pulse:pulseStop(plan,after,result)};
}
