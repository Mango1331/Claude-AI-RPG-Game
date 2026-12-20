import {swarmAttack} from '../schwarm/trait.mjs';
import {initEncounter,runCombat} from '../../../../src/combat.js';
import {placeActor} from '../../../../src/party_line.js';
import {Dice} from '../../../../src/rng.js';
import {install,turn} from '../feld.mjs';

export function begin(content,scenario,seed,mode) {
    const {state,scene,y}=structuredClone(scenario);
    const dice=new Dice(seed);
    const enc=initEncounter(state,content,dice,{actor:'pc',target:'foe0',engage:true},
        ['foe0','foe1'].map(id=>({id,side:'hostile'})),scene,{c:true});
    enc.trigger_done=true;
    placeActor(enc,'foe1',y);
    const ctx={content,enc,state,dice,c:true};
    if (scene==='knot') {
        install(ctx,'plain',0.5);
        if (mode!=='plain') for(const id of ['foe0','foe1']) enc.combatants[id].fixed.swarm=mode;
        ctx.committedAttack=swarmAttack;
    } else install(ctx,mode,0.5);
    play(ctx,null);
    return ctx;
}
export function play(ctx,action) {
    ctx.state.encounter=ctx.enc;
    const result=ctx.committedAttack===swarmAttack ? runCombat(ctx,action) : null;
    if (result?.illegal) throw Error(result.illegal);
    const records=result ? result.records : turn(ctx,action);
    ctx.state.encounter=ctx.enc;
    return records;
}
