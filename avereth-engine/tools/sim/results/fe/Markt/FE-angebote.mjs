// Auf dem Forschungsstand in avereth-engine/ aufrufen. Node >= 22, keine Netz- oder API-Zugriffe.
// node /pfad/FE-angebote.mjs > /tmp/FE-angebote.json
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';
const read = file => import(pathToFileURL(resolve(file)).href);
const {loadEngine,gitCommit,sourceFingerprint} = await read('tools/sim/core/engine.mjs');
const {placeAt,know} = await read('tools/sim/travel/journey.mjs');
const {createAdventurer} = await read('tools/sim/core/adventurer.mjs');
const {STRATEGIES} = await read('tools/sim/econ/sim/strategies.mjs');
const {econModel} = await read('tools/sim/econ/model.mjs');
const {town} = await read('tools/sim/econ/career.mjs');
const {enterMarket,gearOnOffer,shelfPrice,offersOf} = await read('tools/sim/econ/shop.mjs');
const {coinMove} = await read('src/v4/cash.js');
const {contractReward} = await read('src/v4/quests/core.js');
const {travelPlan} = await read('src/v4/routes.js');
const {marketOf} = await read('src/v4/counter.js');
const {characterCombatant} = await read('src/combat.js');
const {combatPassive} = await read('src/passives.js');
const {feCrit} = await read('src/fe_combat.js');
const model = await econModel();
const economy={reward:true,market:true,potion:2,tuition:true};
const variants={ref:null,R1:{combat:{},economy},R2:{combat:{},economy:{...economy,maul:true}}};
const packs={};
for(const [id,fe] of Object.entries(variants)) packs[id]=(await loadEngine(fe ? {id:'market-'+id,patches:[{target:'rules.json:fe',set:fe}]} : null)).c;
const seed=387, profile='natürlich', start='loc.glassmere';
const spot=(key,level,cls='rogue',loc=start,sub=null,grant=0)=>{
    const a=createAdventurer(packs[key],{cls,level},{seed,profile});
    placeAt(a,loc);
    assert(a.s.places[loc]);
    if (sub) a.s.places[loc].sub=sub; // Vergleichsfall Größe, kein tatsächlicher Ort dieses Typs
    if (grant) a.journal.book([coinMove(a.s,{id:'pc',delta:grant,why:'fixture',base:a.pc.gold})],{module:'test',cause:'fixture'});
    return a;
};
const catalog=(key,level,{loc=start,sub=null,master=false}={})=>{
    const a=spot(key,level,'rogue',loc,sub);
    const {merchants:m}=enterMarket(a,{master});
    const rows=[];
    for(const shop of ['smith','armor','arcane']) {
        for(const {what,profile:p,price} of gearOnOffer(a,[m[shop]])) {
            const {rank,slot,family,atk,matk,def,mdef}=p;
            rows.push({shop,what,price,rank,slot,family,atk,matk,def,mdef,effects:(p.effects||[]).map(e=>e.id)});
        }
    }
    const academy=offersOf(a,m.arcane).filter(o=>!o.bid).flatMap(o=>o.lines)
      .filter(l=>l.profile?.kind==='skill_source').map(l=>({what:l.what,price:l.price_gold}));
    const potions=Object.fromEntries(['hp','mp','sta'].map(x=>[x,shelfPrice(a,m.herbs,x)]));
    return {key,level,loc,syntheticSub:sub,master,size:marketOf(a.s,a.c,m.smith).region,potions,academy,rows};
};
const capitals=['loc.asterhall','loc.crownheart','loc.blackgate'];
const markets=[];
for(const key of ['ref','R2']) {
    for(const level of [3,11,15,28]) markets.push(catalog(key,level));
    for(const sub of ['village','town']) markets.push(catalog(key,15,{sub}));
    markets.push(catalog(key,11,{master:true}));
}
for(const loc of capitals) markets.push(catalog('R2',15,{loc}));
const a=spot('R2',15);
know(a,capitals);
const travel=capitals.map(to=>({from:start,to,minutes:travelPlan(a.s,a.c,start,to,{})?.minutes??null}));
const purchases=[];
const visit = (adv,investment,pattern) => {
    const run={purchases:[],sales:[],worn_later:[],targets:[],refused:[],unmet:{},assumptions:new Set()};
    town(adv,model,{...STRATEGIES.sofortkaeufer,gear:pattern?'instant':'none',sell:0,potion_stock:0,comfort:0,investment,pattern},run);
    assert.deepEqual(run.refused,[]);
    return run.purchases;
};
const grant=2000;
for(const key of ['R1','R2']) for(const level of [4,17]) for (const [pattern,cls] of Object.entries({fe_hammer:'warrior',fe_needle:'rogue',fe_echo:'mage',fe_thorn:'mage'})) {
    if(key==='R1'&&pattern!=='fe_hammer') continue;
    const a=spot(key,level,cls,start,null,grant), cash=a.pc.gold;
    const [buy]=visit(a,'effect',pattern);
    assert(buy.equipped && buy.effects.includes(pattern));
    assert.equal(cash-a.pc.gold,buy.price);
    const who=characterCombatant(a.s,'pc',a.c,'ally');
    const edge=combatPassive(a.c,who,()=>false);
    const {names,...bonus}=edge;
    delete bonus.stat;
    delete bonus.resist;
    const basic=feCrit(a.c,who,{edge,skill:a.c.skills.get(cls+'.basic_attack')});
    purchases.push({key,level,cls,pattern,what:buy.what,price:buy.price,family:who.fixed.weapon_family,bonus,basic:basic&&{chance:basic.chance,mult:basic.mult,sources:basic.sources}});
}
const education=[];
for(const investment of ['study','manual']) for(const cls of ['warrior','rogue','mage']) for (const level of [4,17]){
    const a=spot('R2',level,cls,start,null,grant), cash=a.pc.gold;
    const old=Object.keys(a.pc.skills);
    const [payment]=visit(a,investment);
    let count=0;
    while(count<20 && Object.keys(a.pc.skills).length===old.length){
        // Isolierter Folgetag ohne Auftrag, Reise oder Einkommen.
        a.journal.book([{t:'time.advanced',d:{minutes:1440,why:'fixture'}}],{module:'test',cause:'fixture'});
        const other=visit(a,investment);
        assert.equal(other.length,0);
        count++;
    }
    const id=Object.keys(a.pc.skills).find(k=>!old.includes(k));
    assert(id && characterCombatant(a.s,'pc',a.c,'ally').fixed.actions[id]);
    assert.equal(cash-a.pc.gold,payment.price);
    const {name,rank,cost,attack}=a.s.skill_defs[id];
    education.push({investment,cls,level,price:payment.price,lessons:count,studyMinutes:count*120,id,name,rank,cost,attack});
}
const notices=[];
for(const level of [3,11,12,15,28]) for (const [kind,p] of Object.entries({
    near:{block:'BRING',animal:{},site:{ring:0}},middle:{block:'BRING',animal:{},site:{ring:1}},far:{block:'BRING',animal:{},site:{ring:2}},
    drive:{block:'DRIVE',site:{ring:1}},one:{block:'DEFEAT',qty:1},four:{block:'DEFEAT',qty:4},target:{block:'TARGET'},clear:{block:'CLEAR'}
})){
    const terms={level,scope:.7,parts:[p]};
    notices.push({level,kind,ref:contractReward(packs.ref,terms),R2:contractReward(packs.R2,terms)});
}
const fixture={seed,profile,variants,start,grant,scope:.7,
    limits:'Kataloge und Einzelproben. Händler vom Lab, Größenvergleich village/town synthetisch, Reise per Plan mit gemeldeten Zielen. Kauf und Studium mit 2000 G Testzuschuss und künstlichen Folgetagen. Keine Kampagne, Seltenheit oder Reisebuchung. Vergleichsaufträge mit festem Umfang, ohne Beute, Gefahr oder XP-Faktor.'};
console.log(JSON.stringify({commit:gitCommit(),source:sourceFingerprint(),fixture,markets,travel,purchases,education,notices},null,2));
