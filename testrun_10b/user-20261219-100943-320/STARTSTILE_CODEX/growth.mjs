import assert from 'node:assert/strict';
import {src, kits, recipes, check, requirement, selectStyle, manualScope, bind, finishForm} from './adapter.mjs';
import {game, json} from './catalog.mjs';
import {encounter, execute, action, phase} from './combat.mjs';
const {nativeAction} = await src('v4/native_actions');
const {playerTurnV4} = await src('v4/turn');
const {itemProfile, gearOfferProfile, priceOf, wareKey} = await src('v4/items');
const {weaponOf, sheetSprintCost} = await src('derived');
const {gainEvents} = await src('v4/ammo');
const {directions, classDrafts} = await src('v4/class_growth');
const {skillEvidence, combination} = await src('v4/skill_growth');

function activity(g,selection) {
    const {c,s,book} = g;
    const v = check(s,c,{id:'time',...selection});
    assert(v.ok,v.reason);
    const r=playerTurnV4(s,c,'Exercise.',{c:true,commands:v.mapped.commands});
    const old=s.clock.minute;
    book(r.events);
    book(developmentFeats(s,c,r.events));
    assert.equal(s.clock.minute-old,selection.minutes,JSON.stringify(r.outcome.actions));
    assert(r.events.some(e=>e.t==='growth.session'));
    return r.events;
}

export function practice(style) {
    const g=game(selectStyle(style),style);
    const learn=style.suggestion[0], k=g.c.skills.get(learn);
    const milestones=[];
    for (const minutes of [59,1,60]) {
        assert(!requirement(g.c,g.s.entities.pc.sheet,k));
        const events=activity(g,{kind:'train',learn,minutes});
        assert(!events.some(e=>e.t.startsWith('pulse.')));
        milestones.push(g.s.entities.pc.sheet.skills[learn].pp);
    }
    assert.deepEqual(milestones,[0,18,18]);
    assert(!g.s.career?.style?.[k.tags[0]]);
    g.verify();
    return milestones;
}

// Inventarfreigaben sind isolierte Testfixtures. Das Objektprofil und Anlegen kommen aus dem Produkt.
export function supply(g, base, equip=true) {
    const {s,c,book}=g;
    const profile=gearOfferProfile(c,{rank:'F',base,quality:'common'});
    assert(profile?.kind==='gear',base);
    const id='obj.'+base;
    const o={id,kind:'item',name:profile.title,qty:1,use:'equipment',profile,holder:{entity:'pc'},source:{how:'loot',turn:s.turn}};
    book([{t:'object.created',d:{object:o}}]);
    if (equip) {
        const r=nativeAction(s,c,'#equip '+id,1);
        assert(r.events.some(e=>e.t==='item.equipped'),JSON.stringify(r.command));
        book(r.events);
        assert.equal(s.entities.pc.sheet.equipment[profile.slot].object,id);
    }
    return {id,gold:priceOf(c,profile)};
}
const bridges = {
    dagger:['staff','dagger'], bow:['blade','bow'], shield:['dagger','sword','shield','plate_armor'],
    blade:['dagger','longsword'], book:['blade','runebook'], staff:['bow','staff']
};
function hybrid(style) {
    const [from,...gear]=bridges[style.id];
    const old=kits.styles.find(k=>k.id===from);
    const c=selectStyle(old), g=game(c,old);
    const {s,book}=g, sh=s.entities.pc.sheet;
    const r=recipes.find(r=>r.id===style.suggestion[0]);
    const k=c.skills.get(r.id);
    assert(requirement(c,sh,k));
    const prices=gear.map(base=>supply(g,base).gold);
    assert.equal(requirement(c,sh,k),null);
    if (style.id==='shield') assert.equal(sheetSprintCost(sh,c),5);
    if (k.ammo) book(gainEvents(s,c,'pc','standard_arrow',null,5,{how:'test'}));
    assert(!sh.skills[k.id]);
    manualScope(c,r);
    const name='F-Rank Manual of '+k.name;
    const profile=itemProfile(c,{name,kind:'document',teaches:r.manual});
    const material='obj.manual';
    assert.equal(profile.fn,r.manual.fn);
    assert.equal(profile.kind,'skill_source');
    assert(!check(s,c,{id:'no',kind:'study',material,minutes:60}).ok);
    book([{t:'object.created',d:{object:{id:material,kind:'item',name,qty:1,profile,
        holder:{entity:'pc'},source:{how:'loot',turn:s.turn}}}}]);
    const lp=[];
    for (let day=0;day<5;day++) {
        if (day>0) book([{t:'time.advanced',d:{minutes:1200,why:'fixture: next day'}}]);
        activity(g,{kind:'study',material,minutes:240});
        const goal=Object.values(s.growth.goals)[0];
        lp.push(goal.lp);
        assert(!sh.skills[k.id]);
        if (goal.status==='ready') break;
        assert.deepEqual(finishForm(s,c,goal.id),[]);
    }
    assert.equal(lp.at(-1),100);
    const goal=Object.keys(s.growth.goals)[0];
    const without=structuredClone(s);
    delete without.objects[material];
    assert.deepEqual(finishForm(without,c,goal),[]);
    book(finishForm(s,c,goal));
    assert.deepEqual(sh.skills[k.id],{prof:1,pp:0});
    assert.deepEqual(finishForm(s,c,goal),[]);
    assert.equal(sh.class,old.class);
    assert(sh.skills[old.suggestion[0]]);
    assert.equal(s.growth.done.at(-1).skill,k.id);
    assert.equal(check(s,c,{id:'again',kind:'study',material,minutes:60}).reason,'known form');
    assert(s.career.style[k.tags[0]]>=lp.length);
    g.verify();
    const target=encounter(g);
    const result=execute(g,action(g,k.id,target));
    assert(result.records.some(x=>x.skill===k.id));
    assert.equal(sh.class,old.class);
    g.verify();
    return {from,as:sh.class,gear,prices,source:wareKey(c,profile),lp,minutes:lp.length*240,used:k.id};
}

export function acquisition() {
    return kits.styles.map(style=>({style:style.id,practice:practice(style),hybrid:hybrid(style)}));
}

const {skillDrafts,offerSkills,acceptSkill} = await src('v4/skill_growth');
const {passiveDrafts,offerPassives} = await src('v4/passive_growth');
const {developmentFeats} = await src('v4/feats');
const {offerClass} = await src('v4/class_growth');

// Paarbelege aus drei verschiedenen kleinen Kämpfen. Kein erzwungener Würfel- oder Forge-Ausgang.
export function progression(style) {
    const pair = {
        dagger:['rogue.blind_angle','rogue.piercing_thrust'],
        bow:['rogue.evasive_step','rogue.reedline_shot'],
        blade:['warrior.deflect','warrior.heavy_slash'],
        book:['mage.folded_road','mage.arcane_bolt'],
        staff:['mage.arcane_ward','mage.forked_ember']
    }[style.id] || style.suggestion;
    const c=selectStyle(style), g=game(c,style,pair), {s,book}=g;
    const before=directions(s,c);
    const link=combination(s,c,pair.join('+'));
    assert(link);
    const progress=[];
    for (let i=0;i<3;i++) {
        const tid=encounter(g,'rat');
        for (const id of pair) execute(g,action(g,id,tid));
        assert(!s.encounter);
        progress.push(json(s.entities.pc.sheet.skills[pair[1]]));
        if (i<2) assert.equal(skillDrafts(s,c).length,0);
    }
    const combo=skillDrafts(s,c).find(x=>x.evidence.startsWith('combo:'));
    assert(combo);
    const proof=s.growth.evidence[combo.evidence];
    assert.equal(new Set(proof.fights).size,3);
    assert.deepEqual(progress,[{prof:1,pp:18},{prof:1,pp:36},{prof:2,pp:4}]);
    const offers=offerSkills(s,c,[combo]);
    book(offers.events);
    const passives=offerPassives(s,c,passiveDrafts(s,c));
    book(passives.events);
    assert(!s.entities.pc.sheet.skills[combo.def.id]);
    assert(!Object.keys(s.entities.pc.sheet.passives||{}).length);
    g.verify();
    const accepted=acceptSkill(s,c,offers.offers[0].decision);
    assert(!accepted.refuse,accepted.refuse);
    // Vor der Buchung die Bedingungen der tatsächlich entwickelten Basis erhalten.
    const child=accepted.events.find(x=>x.t==='skill.defined').d.skill;
    const base=c.skills.get(proof.skill);
    const nativeAmmo=child.ammo;
    bind(child,base.id,base.ammo);
    book(accepted.events);
    assert.deepEqual(s.entities.pc.sheet.skills[child.id],{prof:1,pp:0});
    assert(acceptSkill(s,c,offers.offers[0].decision).refuse);
    assert.equal(skillEvidence(s,c).length,0);
    g.verify();
    assert.deepEqual(classDrafts(s,c),[]);
    // Nur ein Schwellentest auf einer Kopie. Kein simuliertes Leveln.
    const test=structuredClone(s);
    test.entities.pc.sheet.level=c.rules.class_growth.level;
    const drafts=classDrafts(test,c);
    assert(drafts.length>=2 && drafts.length<=3);
    assert(offerClass(test,c,drafts).events.some(e=>e.t==='decision.opened'));
    assert(!test.entities.pc.sheet.evolution);
    if (style.id==='bow') {
        assert.equal(nativeAmmo,null);
        assert.equal(s.skill_defs[child.id].ammo.qty,1);
        const t=encounter(g);
        const count=s.entities.pc.sheet.inventory.standard_arrow;
        const result=execute(g,{id:'child',kind:'attack',skill:child.id,target:t});
        assert(result.records.some(x=>x.skill===child.id && x.ammo?.used===1));
        assert.equal(s.entities.pc.sheet.inventory.standard_arrow,count-1);
        g.verify();
    }
    return {style:style.id,pair,progress,step:link.step,combo:child.name,passive:passives.offers.map(x=>x.name),
        initialDirections:before, level15Fixture:drafts.map(d=>d.def.direction)};
}

// Der Ausrüstungswechsel liest zuerst das projizierte Blatt. Keine freie zweite Nebenaktion.
export function switchTest() {
    const style=kits.styles.find(x=>x.id==='dagger');
    const c=selectStyle(style), g=game(c,style,['rogue.blind_angle','rogue.fan_of_blades']);
    const {s,book}=g;
    const bow=supply(g,'bow',false);
    book(gainEvents(s,c,'pc','standard_arrow',null,5,{how:'fixture'}));
    const t=encounter(g,'bear');
    execute(g,action(g,'rogue.blind_angle',t));
    const draw={id:'draw',kind:'switch_weapon',object:bow.id};
    const fan=action(g,'rogue.fan_of_blades',t);
    const saved=json(s);
    const wrong=check(s,c,phase(draw,fan));
    assert(!wrong.ok && wrong.reason.startsWith('weapon:'));
    assert.deepEqual(json(s),saved);
    const result=execute(g,phase(draw,action(g,'weapon.bow_shot',t)));
    const shot=result.records.find(r=>r.skill==='weapon.bow_shot');
    assert.deepEqual(shot.consumed,['Blind Angle']);
    assert.equal(shot.ammo.used,1);
    assert.equal(weaponOf(s.entities.pc.sheet,c).family,'bow');
    assert(!check(s,c,fan).ok);
    assert.equal(s.entities.pc.sheet.inventory.starter_dagger_r2,1);
    const back={...draw,object:'item.starter_dagger_r2'};
    execute(g,phase(back,fan));
    assert.equal(weaponOf(s.entities.pc.sheet,c).family,'precision');
    g.verify();
    return {blocked:wrong.reason,spent:shot.ammo.used,consumed:shot.consumed,back:'rogue.fan_of_blades'};
}

export function bowLogistics() {
    const style=kits.styles.find(x=>x.id==='bow');
    const g=game(selectStyle(style),style), {s,c,book}=g;
    const tid=encounter(g);
    const shoot=action(g,style.suggestion[0],tid);
    execute(g,shoot);
    execute(g,shoot);
    assert.equal(s.entities.pc.sheet.inventory.standard_arrow,18);
    const recovery=nativeAction(s,c,'#quiver recover',1);
    book(recovery.events);
    assert.equal(s.entities.pc.sheet.inventory.standard_arrow,19);
    const again=nativeAction(s,c,'#quiver recover',2);
    assert(!again.events.some(e=>e.t==='ammo.recovered'));
    book(again.events);
    assert.equal(s.entities.pc.sheet.inventory.standard_arrow,19);
    g.verify();
    // Ein getrennter Leertest mit leerem Inventar, ohne Gratiswaffe.
    const empty=game(c,style);
    empty.book([{t:'item.changed',d:{id:'pc',item:'standard_arrow',qty:-20}}]);
    empty.book(nativeAction(empty.s,c,'#unequip weapon',1).events);
    const target=encounter(empty,'rat');
    const r=execute(empty,action(empty,'rogue.basic_attack',target));
    const hit=r.records.find(x=>x.actor==='pc');
    assert(hit.raw>0 && !hit.ammo && !hit.cost?.amount);
    empty.verify();
    // Zwei Pfeile für Twin Shot unabhängig vom vorzeitigen Tod der Ratte.
    const twin=game(c,style,['ranger.twin_shot','ranger.power_shot']);
    const rat=encounter(twin,'rat');
    const volley=execute(twin,action(twin,'ranger.twin_shot',rat));
    assert.equal(volley.records.find(x=>x.actor==='pc').ammo.used,2);
    assert.equal(twin.s.entities.pc.sheet.inventory.standard_arrow,18);
    twin.verify();
    const reload=game(c,style);
    reload.book(gainEvents(reload.s,c,'pc','standard_arrow',null,5,{how:'fixture'}));
    const bear=encounter(reload,'bear');
    const one=action(reload,style.suggestion[0],bear);
    execute(reload,one);
    const refilled=execute(reload,phase(one,{kind:'refill',id:'load',ammo:'standard_arrow'}));
    const n=refilled.records.find(x=>x.kind==='refill')?.refill?.n;
    assert.equal(n,2);
    assert.equal(reload.s.entities.pc.sheet.inventory.standard_arrow,23);
    reload.verify();
    return {start:20,spent:2,recovered:1,afterRecovery:19,secondRecovery:0,unarmedRaw:hit.raw,
        twinSpent:2, reserveTest:{start:25,spent:2,reloaded:n,total:23}};
}
