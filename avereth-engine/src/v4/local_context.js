import {rangePreview} from './ranges.js';
import {normText} from '../util.js';
import {atlasPlaces,atlasChildren,surroundings,parentOf,riskWords,serviceWords} from './geography.js';
import {habitatOf,populationsOf} from './population.js';
import {englishDescription} from './geography_en.js';
import {streetsWay,placeSide} from './movement.js';
import {settlementOf} from './domain.js';
import {dungeonOf,trueDungeonOf} from './dungeon.js';

function land(row) {
    const town=parentOf(row,'settlement');
    const wild=town ? atlasPlaces.get(town.detail) : parentOf(row,'wilderness');
    return {town,wild,scene:parentOf(wild || row,'region')};
}
const services=serviceWords;
const children = id=>atlasChildren.get(id)||[];
function suggestion(s,row,text) {
    const {town,wild,scene}=land(row);
    const realm=parentOf(row,'realm');
    const service=services.find(([re])=>re.test(text))?.[1];
    let candidates=[];
    if (service && town) {
        const streets=children(town.id);
        candidates=streets.concat(streets.flatMap(r=>children(r.id))).filter(r=>r.type==='service' && r.detail===service);
        if (Object.values(s.places).some(p=>p.parent && parentOf(surroundings(s,p.parent),'settlement')===town
            && (p.tags?.includes('guild_hall') && service==='guild' || services.some(([re,k])=>k===service && re.test(normText(p.name)))))) return;
    } else if (/\b(village|town|city|dorf|stadt|settlement)\b/.test(text)) {
        candidates=children(realm.id).filter(r=>r.kind==='settlement' && r!==town);
        candidates.sort((a,b)=>Number(land(b).scene===scene)-Number(land(a).scene===scene));
    } else if (/\b(dungeon|ruin\w*|cave|höhle)\b/.test(text) && scene) {
        candidates=children(scene.id).flatMap(r=>children(r.id)).filter(r=>['D','R'].includes(r.type));
        candidates.sort((a,b)=>Number(b.up===wild?.id)-Number(a.up===wild?.id));
    } else if (/\b(hunt\w*|forest|woods|wilds|wilderness|umland|jagd|wald|wildnis|countryside|explore)\b/.test(text)) {
        candidates=scene ? children(scene.id).filter(r=>r.type==='wild' && r!==row) : children(realm.id).filter(r=>r.type==='scene');
        if (town) candidates.sort((a,b)=>Number(b===wild)-Number(a===wild));
    }
    const exact = r=>text.includes(normText(r.name));
    const named=children(realm.id).find(r=>exact(r) && r!==row);
    let hint=candidates.find(exact) || named || candidates[0];
    if (!hint && text.length>3) {
        const nearby=[town,scene,wild,row].filter(Boolean).flatMap(r=>children(r.id));
        hint=nearby.concat(nearby.filter(r=>r.type==='ward').flatMap(r=>children(r.id))).find(r=>r!==row && exact(r));
    }
    if (hint && !Object.values(s.places).some(p=>p.atlas===hint.id || normText(p.name)===normText(hint.name)))
        return `Possible lead only if sourced or discovered: ${hint.name} (${hint.type==='D'?'Dungeon':hint.kind}, ${atlasPlaces.get(hint.up)?.name})${englishDescription(hint) ? ` ${englishDescription(hint)}` : ''}`;
}
export function localBrief(s,goals,input,content=null) {
    const lines=[],seen=new Set();
    for (const id of [s.scene.at,...goals]) {
        const row=surroundings(s,id);
        if (!row || seen.has(row.id)) continue;
        seen.add(row.id);
        const {town,wild,scene}=land(row);
        const here=id===s.scene.at;
        const showWild=here && !town && wild;
        // AP-11 (K-01): the English text of the atlas description (geography_en.js), never the German one of the map; the
        // atlas's own animal names are no second source beside the ESTABLISHED WORLD POPULATIONS (Thornfell: lynxes beside
        // the cleft wolf), so they are not told here
        const parts=[...new Set([scene?.name,town?.name,row.name,englishDescription(row),
            showWild?`local risk ${riskWords[wild.risk]}`:null].filter(Boolean))];
        // online run 19.12.2026 (BERICHT.md 5.7, call 0024): the settlement he is in, as the destination of a way out of his
        // building, is its streets right outside it, not the bare crumb of the town (movement.js streetsWay)
        const streets=!here && streetsWay(s,content,id);
        if (streets) lines.push(`Authorized destination · the streets of ${streets.town} ${streets.inside?'outside':'beyond'} ${streets.from}, in the town he is in · ${parts.join(' / ')}`);
        else if (parts.length>1) lines.push((here?'Here':'Authorized destination')+' · '+parts.join(' / '));
        if (here) {
            const lead=suggestion(s,row,normText(input));
            if (lead) lines.push(lead);
        }
        if (!here) break;
    }
    return lines.length ? 'LOCAL SETTING (private guidance, no presence, personal knowledge, access or journey implied). '+lines.join('\n') : '';
}
// Prioritize named quarry inside each habitat, then interleave. A very full
// hunting ground must not crowd the destination or another active hunt out.
export function localPops(s,goals,input) {
    const hunts=Object.values(s.quests).filter(q=>q.status==='active' && q.hunt?.area).map(q=>q.hunt);
    const areas=new Set([habitatOf(s,s.scene.at),...goals.map(id=>habitatOf(s,id)),...hunts.map(h=>h.area)]);
    const text=normText(input);
    const score=p=>text.includes(normText(p.species)) ? 3 : hunts.some(h=>h.area===p.area && h.species===p.species) ? 2 :
        text.includes(normText(p.species).split(' ').at(-1)) ? 1 : 0;
    const groups=[...areas].filter(Boolean).map(id=>populationsOf(s,id).sort((a,b)=>score(b)-score(a)));
    const chosen=[];
    for (let i=0;i<6 && chosen.length<6;i++) for (const rows of groups) if (rows[i] && chosen.length<6) chosen.push(rows[i]);
    return chosen;
}

// What the terrain can mean to those living off it. Examples for the
// storyteller, never named locations, map leads or evidence for a quest.
const openings = {
    h: 'raiders guarding the only thawed spring',
    r: 'a bandit lookout above an occupied quarry',
    p: 'a goblin patrol changing watch at a logging camp',
    b: 'adventurers holding a gravel bar against monsters',
    u: 'a mounted patrol driving a pack off its kill',
    w: 'a monster den in a ruined wayhouse',
    a: 'vermin in the grain and competing trappers',
    e: 'adventurers flushing a pack out of the hedges',
    m: 'a bandit camp among old piles in the mire',
    l: 'rival hunters pinning monsters against reed screens',
    o: 'a sunken gate with living sentries',
    c: 'a cliffside nest above a raider landing',
    v: 'an orc patrol warming a wounded beast at a vent',
    s: 'raiders stripping a wreck before the tide turns',
    i: 'a pack splitting up to hunt under the ice',
};

// The existing optional occasion slot can point at one usable affordance.
// No extra roll or discovery. Never name a concealed camp, leader, dungeon
// or occupants. A visited site or an existing roster has priority.
function firstView(s,at,place,terrain) {
    if (place.known==='visited' || Object.values(s.entities).some(e=>e.at===at && e.kind==='creature'))
        return 'Returning ground. Start with what has changed here. Preserve survivors and cleared ground. No replacement cast.';
    if (place.umland_of || settlementOf(s,at) || terrain?.risk===1)
        return 'Settled edge. Let traffic and one local livelihood show what the wild costs. A peaceful stop is welcome.';
    const range=rangePreview(place.atlas);
    const sign=range?.camp?.sign || range?.ruin?.sign;
    if (sign) {
        const source=range.camp?'signs of occupation':'a trace of old work';
        return 'A chance to notice '+source+': '+sign+'. Show the sign in its terrain. Leave the source, occupants and approach for actual scouting.';
    }
    if (range?.adventurers)
        return 'There may be company here. Consider signs of other travellers at work. Give a clear direction if they are near. Leave the source for him to follow.';
    if (terrain?.risk>=3)
        return 'High risk. Favour a local group already busy here. Show its purpose, exact number within the local range and a way round. The terrain can complicate its task. No forced encounter.';
    return 'Give this landscape one usable feature, an independent traveller or the visible work of a local species. Let distance and cover matter.';
}

// A hunt or an arrival can reveal what was living there all along. This is
// narrator guidance in a free occasion slot, never a roll, roster or spawn.
// The quiet road stays quiet. Accept only the actual authorized destination.
export function wildBrief(s, content, outcome) {
    const pulse = outcome.auth?.pulse;
    if (!pulse?.governs || !pulse.rolled || pulse.open || pulse.halt || s.encounter ||
        s.pending_combat?.length || s.scene.threats?.length || s.scene.passage ||
        outcome.resolutions?.some(r => ['pending','refused'].includes(r.status))) return '';
    const travel = pulse.exposure === 'travel';
    const go = travel && outcome.auth.gos?.find(g => g.seq === pulse.leg);
    const at = travel ? go?.to : s.scene.at;
    const place = s.places[at];
    if (!place || dungeonOf(s,at) || trueDungeonOf(s,at) || placeSide(s,content,at) !== 'outside') return '';
    if (travel) {
        if (outcome.auth.gos.length!==1 || pulse.sought?.length || pulse.hunts?.length || go.after || go.guide || go.halt || go.stop || go.nearby || go.mode !== 'travel' ||
            !['wilderness','region'].includes(place.kind) || !['reported','visited','known'].includes(place.known)) return '';
    } else {
        const [check] = outcome.search_checks || [];
        if (pulse.exposure !== 'scene' || outcome.search_checks?.length !== 1 || !check.search ||
            check.at !== at || !check.success || check.stat !== null || check.expedition || check.found || check.result || check.quarry) return '';
    }
    const terrain = surroundings(s,at);
    if (travel) return 'WILD COUNTRY · Only on actual arrival, never en route. '+firstView(s,at,place,terrain)+' Respect WORLD ENVELOPE.';
    const safe = settlementOf(s,at) || place.umland_of || terrain?.risk === 1;
    const scope = 'Within his search and stopping point';
    const searched = s.searches?.some(x => x.at === at && x.turn < s.turn);
    const example = openings[terrain?.biome] || 'an occupied ruin or the mouth of a living Dungeon';
    const scene = safe ? 'Keep settled edges safe. Signs can point towards hunting grounds.'
        : searched ? 'Develop this trail. Preserve survivors and cleared ground.'
        : `For open exploration consider ${example}. Let him pass.`;
    return `WILD COUNTRY · ${scope}, local life can be visible even without a random incident. For a hunt prefer living quarry in reach now. Show group animals together with clear count, distance and cover. ${scene} Respect WORLD ENVELOPE and his choices.`;
}
