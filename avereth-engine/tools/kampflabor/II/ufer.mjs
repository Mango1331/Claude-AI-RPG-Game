import {fixture} from '../profiles.mjs';
import {placeActor} from '../../../src/party_line.js';
import {install} from './feld.mjs';

// The same specimens on one or two sides. The wagon is stationary at x = 0.5.
export const sites = {
    steg: ['Am Fährsteg',10, ['goblin_shaman',9,'elite'],['boar',9],2,1],
    zoll: ['Am Zolltor',10, ['goblin_shaman',9,'elite'],['boar',9],2,-1],
    spur: ['Die Jagd',10, ['goblin_shaman',10],['wolf',9,'elite'],3,0],
    nebel: ['Nebel im Pass',18, ['goblin_shaman',17,'elite'],['wolf',16,'elite'],2,-1],
    furt: ['Die Salzfurt',18, ['goblin_shaman',16,'boss'],['boar',15],2,1],
    turm: ['Am Wachturm',18, ['goblin_shaman',16,'boss'],['boar',15],1,-2]
};
export const heroes={shield:'Warrior · Schwert',wall:'Warrior · Panzer',knife:'Rogue · Dolch',bow:'Rogue · Bogen',book:'Mage · Runenbuch',staff:'Mage · Stab'};
const at=x=>['ENGAGED','SHORT','MEDIUM','LONG'][Math.abs(x)];
export function make(content,scene,build,quality,profile) {
    const [,level,caster,beast,x,y]=sites[scene];
    const load=fixture(content,{scene,build,quality,level,band:at(y),foes:[[caster[0],caster[1],caster[2],at(x)],beast]},profile);
    return (seed,mode)=>{
        const ctx=load(seed);
        placeActor(ctx.enc,'foe1',y);
        install(ctx,mode,0.5);
        return ctx;
    };
}
