import {duel} from '../stage_gallery/duels.mjs';
import {demoDefinitions} from '../../tests/ui/stage_recipes_fixtures.js';
import {startClasses,startStyles} from '../../src/content.js';

export function scores(c){
    const classes=startClasses(c,c.start.ruleset);
    const styles=classes.flatMap(hero=>startStyles(c,hero.id).map(s=>({...s,hero:hero.id})));
    const kits=styles.map(s=>{
        const {result}=duel(c,s.pool[0],{styleId:s.id,hero:s.hero});
        const {weapon,armor,shield,book}=result.cast[0];
        return {name:s.name,role:s.hero,weapon,armor,shield,book};
    });
    const cases=[];
    function add(id,opts={},group=id.split('.')[0],name){
        const {skill,result}=duel(c,id,opts);
        if(!result?.timeline?.length)throw Error('Missing receipt '+id);
        cases.push({id,group,name:name||skill.name,result});
    }
    for(const [id,skill] of c.skills){
        const cls=id.split('.')[0];
        const hero=({guardian:'warrior',duelist:'rogue',ranger:'rogue',weapon:'rogue',item:'mage'})[cls]||cls;
        const styleId=cls==='ranger'||skill.ammo?'rogue.bow':undefined;
        const extra=id==='weapon.unarmed_blow'?{weapon:null}:id==='weapon.strike'?{weapon:'starter_arming_sword'}:{};
        const study=!styles.some(s=>s.pool.includes(id))&&id!=='weapon.strike'&&id!=='weapon.bow_shot'&&!c.rules.growth.sources.manual_skills.includes(id)&&!classes.some(s=>s.id+'.basic_attack'===id);
        add(id,{hero,styleId,study,...extra});
    }
    for(const fx of c.gear.ammunition.effects)
        add('ranger.twin_shot',{hero:'rogue',styleId:'rogue.bow',arrow:fx.id},'munition','Twin Shot · '+fx.name);
    for(const definition of demoDefinitions)add(definition.id,{definition},'dynamic');
    for(const kind of ['move','sprint','sidestep'])add('',{hero:'warrior',action:{kind,dir:'closer'}},'motion',kind);
    add('mage.arcane_ward',{reply:true},'motion','Arcane Ward · Absorption');
    return {kits,cases};
}
