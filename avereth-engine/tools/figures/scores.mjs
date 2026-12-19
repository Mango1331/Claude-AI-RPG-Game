import {Game} from '../../tests/helpers.js';
import {developSkill} from '../../src/skill_composer.js';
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
    for(const [id,step] of [
        ...['warrior.bell_catch','warrior.wake_cut','rogue.blind_angle','rogue.reedline_shot',
            'mage.folded_road','mage.forked_ember','ranger.aimed_shot','ranger.power_shot',
            'warrior.quick_slash','mage.flame_lance'].map(id=>[id,'rank']),
        ['warrior.quick_slash','crowd'],['warrior.quick_slash','closing'],
        ['ranger.aimed_shot','riposte'],['mage.arcane_ward','layered']
    ]){
        const {definition,hero,styleId}=evolution(c,id,step);
        add(definition.id,{definition,hero,styleId},'evolution');
    }
    for(const kind of ['move','sprint','sidestep'])add('',{hero:'warrior',action:{kind,dir:'closer'}},'motion',kind);
    add('mage.arcane_ward',{reply:true},'motion','Arcane Ward · Absorption');
    return {kits,cases};
}

// Use the same composer and learning path as in the game. Only the sheet,
// encounter and player's choice of development are supplied by the bench.
export function evolution(c,id,step){
    const base=c.skills.get(id);
    const family=id.split('.')[0];
    const hero=({guardian:'warrior',duelist:'rogue',ranger:'rogue'})[family]||family;
    const styleId=base.ammo?'rogue.bow':startStyles(c,hero).find(s=>s.pool.includes(id))?.id;
    const g=new Game(c);
    g.input(hero);
    const {def,errors}=developSkill(g.state,c,base,step,{origin:{kind:'evolution'}});
    if(!def)throw Error(id+' '+step+' '+errors.join(', '));
    return {definition:def,hero,styleId};
}
