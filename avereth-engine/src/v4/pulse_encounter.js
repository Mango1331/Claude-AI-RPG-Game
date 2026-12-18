// Specialise an *open* PULSE window. No rolling for exposure, no clock,
// no entity creation and no writes to either the campaign or the atlas.
import {parentOf, fixedAddress, navigationAddress, surroundings} from './geography.js';
import {realmOf, settlementOf} from './domain.js';
import {settlementSize} from './settlement.js';
import {habitatOf, populationOf, populationsOf} from './population.js';
import {cultures, families, lands, landmarks} from './pulse_families.js';

const byId = new Map(families.map(f => [f.id, f]));
const terrains = {h:'mountain',r:'mountain',p:'forest',w:'forest',a:'farm',e:'farm',u:'grass',
    b:'shore',m:'marsh',l:'shore',o:'shore',c:'shore',s:'shore',i:'ice',v:'steam'};
const zones = {
    inside:{civic:1.6,kin:2}, city:{trade:2,civic:2}, capital:{civic:2},
    village:{kin:3,trade:0.6}, farm:{kin:1.7}, highway:{trade:3,civic:1.5,fauna:0.6},
    trail:{trade:0.22,frontier:2,fauna:2,civic:0.25,kin:0.5},
    wild:{trade:0.13,civic:0.12,kin:0.45,frontier:2,fauna:3},
    forest:{fauna:1.7}, mountain:{frontier:1.6}, shore:{fauna:1.4},
    dense:{fauna:2}, night:{trade:0.4,fauna:1.6}, evening:{kin:1.5},
};
function setting(s,content,d,road) {
    const travel = d.frame === 'travel';
    const town = !travel && settlementOf(s,d.at);
    const at = road ? road.at : d.at;
    const area = !town && habitatOf(s,at);
    const row = road ? road.row : navigationAddress(s,area || at) || surroundings(s,at);
    const land = road?.land || parentOf(row,'realm')?.id || fixedAddress(s,realmOf(s,d.at))?.id;
    const tags = new Set([d.phase]);
    const terrain = road && !at ? {forest:'forest',pass:'mountain'}[road.type] : terrains[row?.biome];
    if (town) {
        const size = settlementSize(s,content,town);
        const sub = s.places[town].sub;
        tags.add(fixedAddress(s,town)?.type === 'city' ? 'city' : size);
        if (['capital','seat'].includes(sub)) tags.add('capital');
    } else {
        const way = road?.type || (travel ? 'country' : 'wild');
        tags.add(way);
        if (['forest','pass','overland'].includes(way)) tags.add('trail');
        if (way === 'pass') tags.add('mountain');
        if (terrain) tags.add(terrain);
    }
    const inside = d.frame === 'inside' || d.safety === 'safe';
    if (inside) tags.add('inside');
    else if (!town) tags.add('outdoors');
    const pops = inside || town ? [] : road?.profiles ?? populationsOf(s,area);
    if (pops.length >= 3 || row?.risk >= 4) tags.add('dense');
    // A wide landscape can include a lake and dry heights. No pike on a pass.
    const water = !row?.biome || ['b','m','l','o','c','s','i'].includes(row.biome);
    return {land,tags,pops:water ? pops : pops.filter(p=>!p.regional || p.anchor!=='aquatic'),hidden:!!road && !at,terrain:!inside && !town && terrain};
}

function traits(content,p) {
    const anchor = content.anchors.get(p.anchor);
    if (!anchor) return [];
    const result = ['sign'];
    if (['goblin','goblin_shaman','ogre'].includes(p.anchor)) return [...result,'social'];
    if (['spirit','skeleton'].includes(p.anchor)) return [...result,'guardian'];
    if (!['ghoul','slime'].includes(p.anchor)) result.push('animal');
    if (['horse','deer'].includes(p.anchor) && bounds(content,p)[1] > 1) result.push('herd');
    if (['wolf','bear','feline','ghoul'].includes(p.anchor)) result.push('predator');
    if (anchor.temperament !== 'skittish' || p.anchor === 'raptor') {
        const approach = {slime:'creep',arthropod:'creep',aquatic:'water',serpent:'coil',raptor:'runner'};
        result.push('territorial',approach[p.anchor] || 'guard');
    }
    return result;
}
const bounds = (c,p) => p.group || c.monsters.hunt_groups?.[p.anchor] || [1,1];
const unit = (draw,key) => draw(key,1000003)/1000003;
function pick(items,weight,roll) {
    const weights = items.map(weight);
    let at = roll * weights.reduce((sum,w)=>sum+w,0);
    for (let i=0;i<items.length;i++) if ((at -= weights[i]) < 0) return items[i];
    return items.at(-1);
}

function cast(content, f, eligible, hidden, draw) {
    const size = unit(draw,'size');
    if (f.npc) return {npc:f.npc,count:1+Math.floor(size*size*3)};
    if (!f.needs) return;
    // Booked members outrank the small habitat, which outranks its wider
    // landscape. A sighting is not a kill or a reservation of that member.
    const p = pick(eligible, p=>!p.regional ? 6 : p.local ? 3 : 1, unit(draw,'population'));
    if (f.needs === 'sign') return {population:p.key,species:p.species,sign:p.sign || ''};
    const [min,max] = bounds(content,p);
    const low = f.needs === 'herd' ? Math.max(2,min) : min;
    const count = low + Math.floor(size*size*(max-low+1));
    // On unvisited spans even the local key would identify the landscape.
    // Keep only a body plan for offline mechanics. No species in the story.
    if (hidden) return {count,anchor:p.anchor,anonymous:true};
    return {count,anchor:p.anchor,species:p.species,population:p.key,
        ...(p.levels ? {levels:[...p.levels]} : {})};
}

export function regionalEncounter(s,content,d,{road,recent,draw}) {
    if (!d.open || d.frame === 'dungeon') return;
    // Scripted danger fixtures specify their own adversaries. A pause cut by
    // weather, a disturbance or a sound already has its binding cause.
    if (d.forced && d.kind === 'danger') return;
    if (d.exposure === 'pause' && ['obstacle','trouble','strange'].includes(d.kind)) return;
    const {land,tags,pops,hidden,terrain} = setting(s,content,d,road);
    const region = lands[land];
    const weights = [cultures[region?.culture],region?.weights,...[...tags].map(t=>zones[t])];
    const sources = pops.map((p,i)=>({...p,local:i===0,traits:traits(content,p)}));
    const eligible = f => sources.filter(p=>p.traits.includes(f.needs) && (f.needs!=='sign' || p.key));
    const options = families.filter(f=>f.kind===d.kind && (!f.local || region?.[f.local])
        && (!f.terrain || landmarks[terrain])
        && (!f.outside || !tags.has('inside'))
        && (!f.cue || f.cue===(d.cue || 'footing'))
        && (!f.only || f.only.split(' ').some(t=>tags.has(t)))
        && (!f.needs || eligible(f).length));
    if (!options.length) return;
    const rare = content.rules.pulse.rare_cue;
    const special = rare?.frames.includes(d.frame) && rare.kinds.includes(d.kind)
        && Math.round(d.roll*100)%rare.every===0 && options.find(f=>f.rare);
    const common = options.filter(f=>!f.rare);
    const weight = f => {
        let w = weights.reduce((n,row)=>n*(row?.[f.tag] ?? 1),1);
        if (f.terrain || f.only) w *= 2;
        if (f.local) w *= 1.5;
        // A danger near a documented population is often territorial, even
        // on a busy road. Trade volume is not a measure of armed robbery.
        if (d.kind==='danger' && f.npc) w = Math.min(1,w);
        if (d.kind==='danger' && f.needs && !hidden) w *= 3;
        if (recent.some(r=>r.family===f.id)) w *= 0.18;
        return w;
    };
    const f = special || pick(common,weight,unit(draw,'family'));
    const variants = f.terrain ? landmarks[terrain] : f.local ? region[f.local] : f.variants;
    const group = cast(content,f,eligible(f),hidden,draw);
    const tone = d.kind==='danger' ? 'hostile' : f.neutral ? 'neutral' : 'peaceful';
    return {land:land || 'other', family:f.id, variant:draw('variant',variants.length),tone,
        ...(f.terrain ? {terrain} : {}), ...(group ? {group} : {})};
}

// Expose only what the storyteller may use. All private selection inputs
// (unvisited habitats, risk, levels) stay out of auth and the prompt.
export function visibleEncounter(e) {
    const g = e.group;
    if (!g) return e;
    if (g.anonymous) return {...e,group:{anonymous:true,count:g.count}};
    const {levels,...group} = g;
    return {...e,group};
}

export function encounterCue(d,talk) {
    const e = d.encounter, f = byId.get(e.family);
    const situation = (f.terrain ? landmarks[e.terrain] : f.local ? lands[e.land][f.local] : f.variants)[e.variant];
    const g = e.group;
    const local = lands[e.land]?.culture === 'monster' && !g && ['meeting','life','trouble'].includes(d.kind)
        ? 'Local monster folk. ' : '';
    const cast = !g ? local : f.needs==='sign' ? 'Signs only of '+g.species+(g.sign?' ('+g.sign+')':'')+'. '
        : 'Cast — '+g.count+' × '+(g.npc || g.species || 'local creature')+'. ';
    const choice = d.kind==='danger' ? 'Show numbers and intent, never stats. Leave room to avoid, negotiate or fight.'
        : d.halt ? 'Leave the detour or retreat to him.' : d.passing ? 'Pass by. Any follow-up is his later choice.'
        : 'He may ignore it. No action or reward for him.';
    const aside = talk && d.exposure==='scene' && !['danger','obstacle'].includes(d.kind)
        ? ' Keep the conversation first, this stays at the edge.' : '';
    return cast+situation+'. '+choice+aside;
}
export const glimpse = e => byId.get(e.family)?.glimpse;

// Only spontaneous new attackers. The existing envelope still owns prior
// opponents, sought targets, action consent, concealment and opening combat.
export function fitsDanger(s,content,e,actor,admitted) {
    const g = e?.group;
    if (!g) return true;
    if (!admitted.has(actor.id) && admitted.size >= g.count) return false;
    if (g.npc) return actor.kind === 'npc' && actor.template === g.npc;
    if (actor.kind !== 'creature') return false;
    if (g.anonymous) {
        const needs = byId.get(e.family)?.needs;
        return traits(content,{anchor:actor.anchor || actor.profile?.anchor}).includes(needs);
    }
    return populationOf(s,actor)?.key === g.population;
}
