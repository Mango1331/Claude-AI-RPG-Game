// One saved delivery, two outcomes, then a later journey back to the same site.
import '../bench/guild/loader.mjs';
import assert from 'node:assert/strict';
import {writeFileSync,readFileSync} from 'node:fs';
const {play}=await import('../bench/guild/paths.mjs');
const {trial}=await import('../bench/guild/caravan.mjs');
const {content}=await import('../../../tests/v4/chain_lib.js');
const {playHud}=await import('../../../tests/v4/walk_route.js');
const {foldChat}=await import('../../../src/host.js');
const {travelPlan}=await import('../../../src/v4/routes.js');
const c=trial(content,'split');
const opt={seed:2,cls:'Warrior',level:17,version:'split',saveAfter:true};
const first=await play(opt),routes=[];
for(const mode of ['clear','guide']){
    const done=await play({...opt,prefix:first.continuation,after:true,mode});
    const chat=structuredClone(done.continuation),s=foldChat(chat).state;
    const q=Object.values(s.quests).find(x=>x.caravan?.parent);
    assert.equal(q.status,'completed');
    const f=q.objectives.find(x=>x.block==='DISABLE');
    const goal=f.site,plan=travelPlan(s,c,s.scene.at,goal);
    const {state,record}=await playHud(chat,c,{combatStage:true,combatNarration:'adaptive',travelNarration:'visited'},
        {kind:'go',move:'go',to:goal},{});
    const again=foldChat(chat).state;
    assert.deepEqual(again.clock,state.clock);
    assert.equal(again.scene.at,state.scene.at);
    assert.deepEqual(again.features[f.feature],state.features[f.feature]);
    assert.deepEqual(again.quests[q.id],state.quests[q.id]);
    routes.push({mode,goal,after:done.after,feature:s.features[f.feature]?.status??null,
        featureAfter:again.features[f.feature]?.status??null,
        planned:plan.minutes,elapsed:state.clock.minute-s.clock.minute,arrival:state.scene.at===goal,
        window:record.events.find(x=>x.t==='pulse.rolled')?.d?.kind??null});
}
assert.equal(routes[0].planned,routes[1].planned);
assert.notEqual(routes[0].feature,routes[1].feature);
const saved=JSON.parse(readFileSync(new URL('../bench/hunt/session.json',import.meta.url)));
const budget=saved.filter(x=>x.arm==='old').map(x=>{
    const sale=x.plain.cash-x.start,opening=30,cost=12;
    assert.equal(x.start,opening-cost+380);
    const need=x.price-opening+cost;
    return {seed:x.seed,cls:x.cls,price:x.price,sale,needBeforeSales:need,
        optimisticIfAllSold:need-sale,
        sensitivity:[380,297,279,190,27].map(gross=>({gross,cash:opening-cost+gross,
            canPayWithoutSales:opening-cost+gross>=x.price,afterAllSales:opening-cost+gross+sale}))};
});
assert.equal(budget.length,4);
writeFileSync(new URL('road.json',import.meta.url),JSON.stringify({routes,budget},null,2)+'\n');
console.log(routes,budget.map(x=>[x.price,x.needBeforeSales,x.optimisticIfAllSold]));
