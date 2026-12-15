import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {gunzipSync} from 'node:zlib';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';

export const root=resolve(process.argv[2]);
const rev='52a197ec1e58612e0ff33ba2f5db356296ed1939';
assert.equal(execFileSync('git',['-C',root,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),rev);
const source=file=>import(pathToFileURL(resolve(root,file+'.js')));
const {loadProductContent,Game}=await source('tests/helpers');
const {foldChat,rec}=await source('src/host');
const {pointPreview}=await source('src/commands');
const {statusModel}=await source('src/ui/model/status');
const {inventoryModel}=await source('src/ui/model/panes');
const {growthModel}=await source('src/ui/model/growth');
const {nativeAction}=await source('src/v4/native_actions');
const {gearOfferProfile,profileOf}=await source('src/v4/items');
const {skillOf}=await source('src/content');
const {itemOf,deriveCharacter}=await source('src/derived');
const {skillCostAmount,passiveTotals,passiveDefErrors,passiveSlots,effectiveStats}=await source('src/passives');
const {defineSkill,learnSkill,promotionPp}=await source('src/skills');
const {applyEvent}=await source('src/state');
const {demoDefinitions}=await source('tests/ui/stage_recipes_fixtures');
const {portrait}=await source('src/ui/stage/portraits');
const {motionOf}=await source('src/ui/stage/combat-recipes');
const {normalizeLook}=await source('src/ui/stage/look');
const c=await loadProductContent();
const orig=fs.readFileSync(process.argv[3]);
assert.equal(createHash('sha256').update(orig).digest('hex'),'8cc6a544a5180543da4701ccc731306ccf253c86bf4490f32ad5585a335ab8a1');
const u=orig.toString().trim().split('\n').slice(1).map(l=>JSON.parse(l));
const m=JSON.parse(gunzipSync(fs.readFileSync(resolve(root,'tests/ui/fixtures/scenarios.json.gz')))).scenarios.s10_charakter.chat;
const folded=(a,n)=>foldChat(a,n).state;
const sample=(role,skills)=>{
    const g=new Game(c);
    g.input(role); g.input(skills);
    assert.equal(g.state.mode,'story');
    return g.state;
};
const large=folded(m,89),hero=large.entities.pc.sheet;
for(const def of demoDefinitions){
    for(const result of [()=>defineSkill(large,c,def),()=>learnSkill(large,c,'pc',def.id)]){
        const {events,errors}=result(); assert.deepEqual(errors,[]);
        events.forEach(e=>applyEvent(large,e));
    }
}
for(const id of ['mage.arcane_bolt','mage.arcane_ward','mage.blink','mage.focused_ward']){
    assert.ok(skillOf(c,id,large));
    hero.skills[id]={prof:1,pp:0};
}
hero.skills['dyn.ember_seed']={prof:3,pp:36};
hero.skills['dyn.frost_arc']={prof:2,pp:24};
hero.skills['mage.arcane_wave']={prof:4,pp:72};
hero.passives={};
for(const [id,name,effect,quality,description] of [
    ['still','Still Waters',{kind:'max_bonus',resource:'mp',value:10},'ordinary','Maximales Mana +10'],
    ['ember','Heart of Ash',{kind:'stat_bonus',stat:'MDEF',value:4},'rare','Magieabwehr +4'],
    ['watch','Far Sight',{kind:'core_stat_bonus',stat:'PER',value:2},'ordinary','Wahrnehmung +2']
]){
    const p={id:'dyn.passive_'+id,name,rank:'F',description,quality,origin:{kind:'practice'},scope:'always',condition:null,effects:[effect]};
    assert.deepEqual(passiveDefErrors(p,c),[]); hero.passives[p.id]=p;
}
// Only the stress fixture gets synthetic names. Numeric fields come from the production gear table.
const gear=[
 ['staff','Nachtglas'],['sword','Abendrot'],['plate_armor','Plattenpanzer der Wacht'],['shield','Mondschild'],
 ['bow','Eschenbogen'],['robe','Robe der Gezeiten'],['dagger','Sternendolch'],['leathers','Falkenleder'],
 ['spear','Ash Spear'],['mace','Steinkeule'],['focus','Sonnenfokus'],['buckler','Rundschild'],
 ['axe','Bartaxt'],['rapier','Silberrapier'],['longbow','Langbogen'],['chainmail','Kettenhemd'],
 ['staff','Weidenstab'],['wand','Kristallstab'],['sabre','Säbel'],['kite_shield','Reiterschild']
];
const origins=['',' · Westwacht',' · Küste',' · Eichenhain'];
for(let i=0;i<80;i++){
    const [base,title]=gear[i%gear.length],set=Math.floor(i/gear.length);
    const rank=set===1 || set===3?'F':'E', quality=['exceptional','fine','superior','common','crude'][(i+set)%5];
    const p=gearOfferProfile(c,{base,quality,what:rank+'-Rank'});
    assert.equal(p?.rank,rank);
    const name=title+origins[set],id='obj.study.'+i;
    large.objects[id]={id,name,kind:'item',qty:1,holder:{entity:'pc'},source:{how:'study'},use:'equipment',rank,profile:p,gear:p,marks:[],for_quests:[]};
    hero.inventory[id]=1;
}
const stats=['atk','matk','def','mdef','maxHp','maxMp','maxSta','init'];
const pick=(o,keys)=>Object.fromEntries(keys.map(k=>[k,o[k]]));
const combat=sh=>pick(deriveCharacter(sh,c),stats);
const model=(s,look)=>portrait(s,[],{kind:'pc',id:'pc',look},c);
const clothing={hair:'braid',hairColor:'silver',eyes:'violet',cloth:'teal',armor:'gold'};
const rows=[
    ['u5','Ankunft','User33 · M5',folded(u,5),u.slice(0,5)],
    ['u61','Nach dem Sieg','User33 · M61',folded(u,61),u.slice(0,61)],
    ['m83','Vor der Wahl','Mastery · M83',folded(m,83),m.slice(0,83)],
    ['m89','Neue Klasse','Mastery · M89',folded(m,89),m.slice(0,89)],
    ['labor','Volles Gepäck','Test · auf Basis M89',large,m.slice(0,89)],
    ['krieger','Warrior','Test · Start',sample('warrior','Cleave + Deflect'),[]],
    ['dieb','Rogue','Test · Start',sample('rogue','Razor Cut + Long Lunge'),[]]
];
function project([id,title,label,s,messages]){
    const initial=JSON.stringify(s);
    const sh=s.entities.pc.sheet;
    const pc=pick(statusModel(s,c),['name','level','cls','power','guild','hp','mp','sta','xp','gold','freePoints']);
    const {offers,stats:attributes,learning}=growthModel(s,c);
    const bag=inventoryModel(s,c);
    assert.ok(bag.calm && !bag.foes);
    const look=normalizeLook(sh.class,['m83','m89','labor'].includes(id)?clothing:undefined);
    const avatar=model(s,look);
    const events=messages.flatMap((m,i)=>(rec(m)?.events||[]).filter(e=>e.d?.id==='pc').map(e=>({...e,n:i+1})));
    const test=id==='labor',baseSkills=folded(m,89).entities.pc.sheet.skills;
    const skills=Object.entries(sh.skills).map(([key,t])=>{
        const skill=skillOf(c,key,s);
        const previous=sh.skill_history?.find(x=>x.evolved_to===key);
        const history=events.flatMap(({t,d,n})=>{
            if(t==='skill.learned' && d.skill===key)return [{n,title:'Erlernt'}];
            if(t==='skill.evolved' && d.to===key)return [{n,title:d.from_name+' → '+skill.name}];
            if(t==='skill.progress' && (d.skill===key||d.skill===previous?.id) && d.to)
                return [{n,title:(d.skill===key?'':previous.name+' · ')+'P'+d.to.prof+' · '+d.to.pp+' PP'}];
            return [];
        });
        const need=promotionPp(c,skill,s);
        assert.ok(t.pp>=0 && t.pp<need,skill.name);
        const cost=skillCostAmount(c,skill,t.prof,passiveTotals(sh,c).cost,true);
        const example=test && (!baseSkills[key]||JSON.stringify(baseSkills[key])!==JSON.stringify(t));
        const motion=motionOf(skill);
        return {...pick(skill,['id','name','rank','category','effects','basic','complexity','effect_text','strikes','attack','tags','range','cost','dynamic','aspects','target']),
            origin:skill.origin?.kind,was:previous?.name,prof:t.prof,pp:t.pp,need,paid:cost,history:example?[]:history,motion,example};
    });
    function preview(cmd){
        // Native action ONLY on a transient copy at build time. Keep no command events or chat.
        const result=nativeAction(structuredClone(s),c,cmd,'labor');
        if(!result?.events?.some(e=>e.t==='item.equipped'))return null;
        const copy=result.state;
        return {figure:model(copy,look),values:combat(copy.entities.pc.sheet)};
    }
    const cleanGear=p=>p&&pick(p,['slot','rank','family','quality','atk','matk','def','mdef']);
    const worn=bag.worn.map(w=>{
        const piece=itemOf(sh.equipment[w.slot],c);
        return {slot:w.slot,name:w.name,...cleanGear(piece),quality:piece.profile?.quality || null,off:w.unequip?preview('#unequip '+w.slot):null};
    });
    const pack=bag.groups.flatMap(g=>g.items.map(a=>{
        const obj=s.objects[a.id];
        const src=obj?.source;
        const p=obj && profileOf(c,obj) || c.items.get(a.id.replace(/^item\./,''));
        const on=a.equippable?preview('#equip '+a.id):null;
        const category=a.use==='equipment'?'Ausrüstung':/trophy/i.test(a.name)?'Trophäen':
            obj?.kind==='resource'?'Material':a.quest||obj?.kind==='document'?'Dokumente':
            p?.kind==='skill_source'?'Lernen':['food','consumable'].includes(a.use)?'Verbrauch':'Sonstiges';
        const source=({special_reward:'Sonderbeute',loot:'Kampfbeute',study:'Werkstattprobe'})[src?.how] || null;
        const gear=category==='Ausrüstung';
        return {name:a.name,units:a.units,category,source,turn:source?src?.turn:null,rank:p?.rank??obj?.rank,
            ...(gear?cleanGear(p):{}),sample:src?.how==='study',on,quest:a.quest};
    }));
    const actual=Object.fromEntries(Object.entries(sh.equipment).map(([slot,ref])=>[slot,cleanGear(itemOf(ref,c))]));
    const thin={level:sh.level,stats:sh.stats,free_points:sh.free_points,equipment:actual,
        bonuses:sh.bonuses,passives:sh.passives,evolution:sh.evolution};
    assert.deepEqual(combat(thin),combat(sh));
    for(const k of c.rules.stats)if(sh.free_points){
        const delta={[k]:1};
        const trial={...thin,stats:{...thin.stats,[k]:sh.stats[k]+1}};
        assert.deepEqual(combat(trial),pick(pointPreview(s,c,delta).after,stats));
    }
    const log=events.filter(e=>['level.up','skill.learned','class.evolved','skill.evolved'].includes(e.t))
        .map(({t,d,n})=>({n,kind:t,title:t==='level.up'?'Stufe '+d.level:t==='class.evolved'?sh.evolution.name:
            t==='skill.evolved'?d.name:skillOf(c,d.skill,s)?.name,skill:t==='skill.evolved'?d.to:d.skill}));
    assert.equal(JSON.stringify(s),initial);
    console.log(id,pc.level,pc.power,pc.guild,pc.freePoints,skills.length,pack.length,pack.filter(x=>x.on).length,worn.filter(x=>x.off).map(x=>x.slot).join(','),offers.length);
    return {id,title,label,pc,avatar,attributes,skills,pack,worn,thin,offers,log,values:combat(sh),effective:effectiveStats(sh,c),
        training:learning.skills.map(x=>x.id),slots:passiveSlots(c)};
}
export const data={rules:{...pick(c.rules,['derived','passive_design','stats']),proficiency:{levels:c.rules.proficiency.levels}},
    ranks:{bands:c.rules.ranks.bands.slice(0,2)},states:rows.map(project)};
const stress=data.states.find(a=>a.id==='labor');
assert.equal(stress.pack.filter(i=>i.sample&&i.on).length,80);
assert.ok(stress.skills.length>=12);
assert.equal(data.states[1].pack.filter(i=>i.on).length,5);
assert.equal(data.states[2].offers.length,2);
assert.equal(data.states[3].offers.length,0);
