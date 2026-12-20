import {checkSignature,bestiary} from './monster_patterns.js';
import {normText} from '../util.js';
import {establishAnchorEvents} from './anchors.js';
import {populationsOf} from './population.js';

// Fixed territories of the first regional pool. No encounter draw on map lookup.
const territories = {
    'vale-05a': {key:'wax',species:'honey fox',body:'feline',name:'Inkfoot',sign:'white wax trail',
        hint:'Pale wax clings to one low gap in the hedge.', mark:'one ink-black foreleg', tactic:'spring'},
    'vale-08a': {key:'tusk',species:'peat boar',body:'boar',name:'Split Tusk',sign:'high gouge',
        hint:'One deep furrow above the usual tusk marks on the wet bridge.',mark:'a forked tusk', tactic:'rush'},
    'vale-09c': {key:'thorn',species:'leaf wolf',body:'wolf',name:'Thornjaw',sign:'torn herb pouch',
        hint:'A torn herb pouch lies in the wolf tracks.',mark:'burrs snagged beneath its jaw',tactic:'raid'},
    'dusk-03a': {key:'pitch',species:'resin bear',body:'bear',name:'Pitchback',sign:'amber claw marks',
        hint:'Amber claw marks rake the bark at head height.',mark:'a mane stiff with pitch',tactic:'sweep'},
    'cael-06a': {key:'chime',species:'crystal beetle',body:'arthropod',name:'Chime',sign:'ringing shells',
        hint:'Ringing shells answer each turn of the grinding wheel.',mark:'a cloud of blue wing cases',tactic:'swarm'},
};
for (const t of Object.values(territories)) checkSignature(t);

export function trailProfile(atlas) {
    const spec=territories[atlas];
    if(!spec)return null;
    const key=atlas.split('-')[0]+'.'+spec.key;
    return {...spec,key,id:'anchor.w.'+key};
}

export function trailAt(s,at) {
    const p=s.places?.[at], t=trailProfile(p?.atlas);
    if (!t) return null;
    const pop=populationsOf(s,at).find(x=>x.species===t.species && t.body===x.anchor);
    if (!pop) return null;
    const {id,key}=t, a=s.anchors?.[id], ref=a?.bound.self?.ref;
    const e=ref && s.entities[ref];
    const seen=!!ref, confirmed=!!a?.found.located;
    const report=p.reports?.find(r=>r.by && ['written','told'].includes(r.how) &&
        normText(r.where || '').includes(normText(t.sign)));
    if (!p.visited && p.known!=='visited' && !report && !a) return null;
    const closed=ref && (!e || e.status==='dead' || e.expired || e.surrendered_to || s.party?.members?.[ref]);
    const text=closed ? t.name+' · trail ended' : seen ? t.name+' · '+t.mark+' · dangerous solitary '+t.species :
        confirmed ? t.sign+' · fresh '+t.species+' tracks · unusually large' :
        p.known==='reported' ? 'Reported '+t.sign+' · verify locally' : t.hint;
    return {...t,key,id,ref,pop,confirmed,text:text+bestiary(e),active:!closed && !(ref && s.scene.present.includes(ref)),
        label:(confirmed?'Follow ':'Inspect ')+t.sign};
}

export function selectTrail(s,c,ctx,at) {
    const t=trailAt(s,at);
    if (!t) return null;
    const input=normText(ctx.env?.text || ''), quote=normText(c.quote || '');
    const names=x=>x.includes(t.sign) || (t.ref && x.includes(normText(t.name)));
    const picked=c.trailRef != null;
    if (!picked && !names(normText(c.what || '')) && !names(quote)) return null;
    if (!t.active || (picked ? c.trailRef!==t.id || c.what!==t.label :
        !quote || !input.includes(quote) || !names(quote) || /\b(not|or|never|instead|nicht|oder)\b|n't/.test(input))) return false;
    return {special:t.id,goal:t.confirmed?'individual':'evidence',area:at,population:t.pop.key,
        species:t.species,age:'adult',anchor:t.body};
}

export function confirmTrail(s,q,emit) {
    const t=trailAt(s,q.area);
    if (!t?.active || t.id!==q.special || s.scene.at!==q.area || t.confirmed) return null;
    const claim=establishAnchorEvents(s,{id:t.id,kind:'being',origin:'content',owner:{kind:'world'},place:q.area,
        spec:{kind:'population_special',version:1,name:t.name,population:q.population,realm:s.places[q.area].realm}});
    if (claim.error) return null;
    claim.events.forEach(emit);
    emit({t:'anchor.found',d:{id:t.id,stage:'located',at:q.area,turn:s.turn,how:'search'}});
    return {kind:'trail',ref:t.id};
}
