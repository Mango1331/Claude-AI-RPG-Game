import {skirmishSite} from './local_danger.js';
import {rangePreview} from './ranges.js';
import {wildArrival} from './wild_arrival.js';
import {onTheWay} from './arrival.js';
import {knownPlace} from './place_book.js';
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
export function localBrief(s,goals,input,content=null,outcome=null) {
    const lines=[],seen=new Set();
    for (const id of [s.scene.at,...goals]) {
        const row=surroundings(s,id);
        if (!row || seen.has(row.id)) continue;
        seen.add(row.id);
        const {town,wild,scene}=land(row);
        const here=id===s.scene.at;
        // Arrival may be the only scene in which he sees this risk. Keep it
        // attached to the destination, never as evidence of danger en route.
        const showWild=!town && !s.places[id]?.umland_of && wild?.risk;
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
    // The local fauna can occupy an entirely different level window from
    // a garrison. Only use the latter when a scout actually spotted it.
    const found=outcome?.search_checks?.find(x=>x.expedition?.kind==='camp' && x.at===s.scene.at)?.expedition;
    const site=found && s.places[found.at];
    if (Array.isArray(site?.wildCamp?.levels) && knownPlace(s,site.id))
        lines.push(`Scouted camp · ${site.name} · levels ${site.wildCamp.levels.join('-')} for scale only. Show the leader's advantage and the band's reach from outside.`);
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

// A sign belongs to the field, never to the public map. The site, its occupants
// and the decision to approach are separate. A booked site replaces its sign.
function fieldLead(s,at,place) {
    const range=rangePreview(place.atlas);
    if (!range) return '';
    const sign=range.camp?.sign || range.ruin?.sign;
    if (sign) {
        const site=Object.values(s.places).find(p=>p.parent===at &&
            (range.camp ? p.wildCamp : p.ruin?.range===range.atlas));
        if (site) return knownPlace(s,site.id)
            ? `Already mapped nearby: ${site.name}. Approach is a separate choice. No local presence implied.` : '';
        return `Possible ${range.camp?'watchfire':'masonry'} clue: ${sign}. Keep the source beyond the sign until explored. Never replace a taken find.`;
    }
    if (skirmishSite(s,range,at))
        return 'A clash involving other travellers may carry from a clear direction. Leave following it to him.';
    return '';
}

// An area can be marked visited through a child, and even an unseen creature
// can have an address there. Only actual scene history warrants a return cue.
// Engine quarry and garrisons have their own ON ARRIVAL ONLY roster.
function firstView(s,content,at,place,terrain,travel) {
    if (travel && at!==s.scene.at && wildArrival(s,content,at))
        return 'Use the arrival roster. Show what the survivors are doing and where their attention lies.';
    const back=travel && s.scene.history?.includes(at) ? 'Returning ground. Preserve known individuals and cleared positions. ' : '';
    if (place.umland_of || settlementOf(s,at) || terrain?.risk===1)
        return back+'Settled edge. Let traffic and one local livelihood show what the wild costs. A peaceful stop is welcome.';
    const focus=terrain?.risk>=3
        ? 'High risk. Favour a local group in reach. Show numbers, strength and a way round before commitment.'
        : 'Give a local species or traveller a purpose within reach. Let distance and cover matter.';
    return back+[focus,fieldLead(s,at,place)].filter(Boolean).join(' ');
}

// Optional narrator colour only. Neither travel authority, an encounter roll
// nor permission to attack. A free step can be an ordinary "other" action.
export function wildBrief(s, content, outcome) {
    const auth=outcome.auth, pulse=auth?.pulse;
    // A trace can refer to an actual local opportunity. Never put a
    // destination clue on a halted road or reveal its name in advance.
    if (pulse?.governs && pulse.open && pulse.kind==='trace' && !pulse.halt &&
        !s.encounter && !auth.rest && !outcome.search_checks?.length) {
        const to=auth.gos?.length===1 ? auth.gos[0].to : !auth.gos?.length ? s.scene.at : null;
        const p=s.places[to];
        if (p?.atlas && ['region','wilderness'].includes(p.kind) && !dungeonOf(s,to)) {
            const lead=fieldLead(s,to,p);
            return lead ? (to===s.scene.at?'Here. ':'Only on arrival. ')+lead : '';
        }
    }
    if (!pulse?.governs || pulse.open || pulse.halt || pulse.sought?.length || pulse.hunts?.length ||
        s.encounter || s.pending_combat?.length || s.scene.threats?.length || s.scene.passage ||
        outcome.interp_failed || outcome.resolutions?.some(r=>['pending','refused','clarify'].includes(r.status))) return '';
    // A short, authorized GO to a known area can stay in a scene window.
    const leg=pulse.exposure==='travel';
    const ordinary=pulse.exposure==='scene' && pulse.reason==='narrator';
    const go=leg ? auth.gos?.find(g=>g.seq===pulse.leg) : auth.gos?.[0];
    const travel=leg || !!go;
    const at=travel ? go?.to : s.scene.at;
    const place=s.places[at];
    if (!place || place.wildCamp || dungeonOf(s,at) || trueDungeonOf(s,at) || placeSide(s,content,at)!=='outside') return '';
    const terrain=surroundings(s,at);
    let scope;
    if (travel) {
        if ((!pulse.rolled && !ordinary && !(leg && pulse.reason==='between_windows')) || (!leg && pulse.exposure!=='scene') ||
            auth.gos.length!==1 || outcome.search_checks?.length || go.after || go.guide ||
            go.halt || go.stop || go.nearby || go.mode!=='travel' || !['wilderness','region'].includes(place.kind) ||
            !knownPlace(s,at)) return '';
        scope='Only on actual arrival, never en route.';
    } else {
        if (pulse.exposure!=='scene' || (!pulse.rolled && !ordinary) || auth.sneak || auth.rest ||
            s.scene.approaching || onTheWay(s)) return '';
        const checks=outcome.search_checks || [];
        if (checks.length) {
            const [check]=checks;
            if (checks.length!==1 || !check.search || check.at!==at || !check.success || check.stat!==null ||
                check.expedition || check.found || check.result || check.quarry) return '';
            scope='Within his search and stopping point. For a hunt prefer living quarry in reach now, with a clear count.';
        } else {
            const step=outcome.resolutions?.[0];
            const local=step?.type==='go' && step.reason==='within the place';
            if (outcome.resolutions?.length!==1 || step.status!=='resolved' || (!local && step.type!=='other') ||
                !['wilderness','region'].includes(place.kind)) return '';
            scope='If exploring here, develop the current situation first.';
        }
    }
    // The envelope supplies the exact local group and limit this turn.
    // Do not counter it with another species, extra signs or an incident.
    if (auth.localInitiative?.at===at)
        return 'WILD COUNTRY · '+scope+' If that group appears, ground its motive in this terrain. Show detection and the opening for action. Respect WORLD ENVELOPE.';
    return 'WILD COUNTRY · '+scope+' '+firstView(s,content,at,place,terrain,travel)+' Respect WORLD ENVELOPE.';
}
