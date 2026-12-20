// FP-01/02. A direction is a fact about a particular action against a particular danger.
// Neither PP nor a personal defeat alone is such a fact. Keep the representative hit for
// each distinct candidate through log trimming, weapon changes and save/load.
import {skillOf} from '../content.js';
import {skillFightQualifies} from '../skills.js';
import {dangerKey, dangerRef, qualifiedHit} from './danger.js';
import {strikeId} from './protection_impact.js';

const book = enc => enc.career ||= {damage:{}, personal:{}};
const paths = ['offense','precision','arcane','mobility','control','weapon','spell','defense'];
const pathBit = path => 1 << paths.indexOf(path);
const utility = skill => paths.filter(path => ['mobility','control','arcane'].includes(path) &&
    skill?.tags?.some(tag => tag.toLowerCase()===path));

export function offensivePaths(skill, family, agile) {
    const tag = t => skill.tags?.includes(t);
    const scales = stat => skill.attack?.scaling?.some(a=>a.stat===stat && a.coef>0);
    const martial = tag('Martial') && scales('STR') && (skill.id!=='weapon.strike'||['melee','heavy_melee'].includes(family));
    const precision = tag('Precision') || (skill.weapon_attack && ['precision','bow'].includes(family));
    const magic = tag('Arcane') && (scales('INT') || scales('WIL') || scales('MATK'));
    const out = [];
    if (martial) out.push('offense');
    if (precision) out.push('precision');
    if (magic) out.push('arcane');
    if (tag('Mobility') || (martial && scales('AGI') && agile)) out.push('mobility');
    if (tag('Control')) out.push('control');
    if (!magic && (martial || precision)) out.push('weapon');
    if (magic && !martial && !precision) out.push('spell');
    return out;
}

function remember(ctx, foe, skill, directions, kind, {impact, strikeIndex=0, amount=0}={}) {
    const {state,enc,content} = ctx, pc=enc.combatants.pc;
    const origin = dangerRef(state,enc,foe.id);
    const eligible = qualifiedHit(content,pc,foe,kind==='hit'?skill:null);
    const reason = !origin ? 'unknown-origin' : !eligible ? 'weak-foe' : impact?.reason || 'effective';
    const item = {
        actionId:impact?.actionId || strikeId(enc,pc), strikeIndex, provider:'pc', beneficiary:impact?.recipient || 'pc',
        foe:foe.id, dangerRef:origin, kind, skillRef:skill?.id || impact?.skillRef || null,
        skill:skill?.name || impact?.skill || 'Defence', family:impact?.family ?? pc.fixed.weapon_family ?? null,
        levels:{pc:pc.fixed.level,foe:foe.fixed.level,rank:skill?.rank ?? null},
        tags:skill?.tags?.slice() || [], reason, effective:reason==='effective',
        ...(impact ? {effectId:impact.effectId, revision:impact.revision, originActionId:impact.originActionId,
            statSaved:impact.statSaved, hpSaved:impact.hpSaved, absorbed:impact.absorbed, substantial:impact.substantial} : {amount})
    };
    const seen = book(enc).evidence ||= [];
    for (const path of directions) {
        const idx = seen.findIndex(p => p.path===path && p.foe===item.foe && p.kind===kind &&
            p.beneficiary===item.beneficiary && p.family===item.family && p.skillRef===item.skillRef && p.reason===reason);
        if (idx<0) seen.push({...item,path});
        else if ((item.substantial && !seen[idx].substantial) || (item.substantial===seen[idx].substantial &&
            (item.statSaved > seen[idx].statSaved || item.hpSaved > seen[idx].hpSaved))) seen[idx]={...item,path};
    }
}

export function recordDirectionImpact(ctx, attacker, target, lost, skill, impacts, strikeIndex) {
    if (attacker.id==='pc' && target.side==='hostile' && lost>0 && skill && !skill.item) {
        const paths = offensivePaths(skill,attacker.fixed.weapon_family,ctx.state.entities.pc.sheet.stats.AGI>5);
        remember(ctx,target,skill,paths,'hit',{strikeIndex,amount:lost});
        const prepared = ctx.enc.pp?.wait;
        if (prepared?.kind==='buff') {
            const buff = skillOf(ctx.content,prepared.skill,ctx.state);
            if (buff && !buff.attack && !buff.item && utility(buff).length)
                remember(ctx,target,buff,utility(buff),'preparation',{strikeIndex,amount:lost});
        }
    }
    if (attacker.side!=='hostile') return;
    if (target.id==='pc' && lost>0) book(ctx.enc).lastWound=attacker.id;
    for (const impact of impacts) {
        if (impact.provider!=='pc') continue;
        const k = impact.skillRef ? skillOf(ctx.content,impact.skillRef,ctx.state) : null;
        if (k?.item || (!k && !['armor','sidestep'].includes(impact.kind))) continue;
        const paths = ['defense',...(k && !k.attack ? utility(k) : [])];
        const kind = impact.kind==='armor' ? 'armor' : target.id==='pc' ? 'guard' : 'rescue';
        remember(ctx,attacker,k,paths,kind,{impact,strikeIndex});
    }
}

// Use the actual change of distance to each foe, never a global presence test.
// A dynamic restore may answer a real wound. Mana/STA alone have no attributable attacker.
export function recordUtility(ctx, skill, foes, restore) {
    const paths = utility(skill);
    if (!paths.length || skill.item || skill.attack) return;
    for (const foe of foes) remember(ctx,foe,skill,paths,'movement');
    const foe = ctx.enc.combatants[ctx.enc.career?.lastWound];
    if (restore?.resource==='hp' && restore.amount>0 && foe)
        remember(ctx,foe,skill,paths,'heal',{amount:restore.amount});
}

function completed(enc, hit, won, personal) {
    const pc=enc.combatants.pc;
    if (pc.current.defeated || pc.current.hp<=0 || pc.current.surrendered) return false;
    if (hit.kind!=='rescue') return won && personal.includes(hit.foe);
    const id=hit.beneficiary, target=enc.combatants[id];
    if (!target || target.current.defeated || target.current.surrendered || target.current.hp<=0 || target.side==='hostile') return false;
    const escaped=target.current.escaped && enc.breakouts?.[id]?.encounterId===enc.id;
    return !!escaped || (won && !target.current.escaped && !target.current.peace && !enc.helpers?.[id]?.turned);
}

// Shadow and product use the same filter. One best instance per provider/path/origin.
// B1 includes every positive direct mitigation. B2 measures intentional protection only.
export function directionProofs(s,content,enc,won,personal,mode='B1v') {
    const proofs={}, seen=new Set(), rejected=new Set();
    const evidence = enc.career?.evidence || [];
    // A real rescue should explain the direction even when passive armour also qualifies.
    const priority = hit => hit.kind==='rescue' ? 0 : hit.kind==='armor' ? 2 : 1;
    for (const hit of [...evidence].sort((a,b)=>priority(a)-priority(b))) {
        const {path,kind,dangerRef:ref,provider}=hit;
        const id=dangerKey(ref);
        if (!id || !hit.effective) { rejected.add(hit.reason); continue; }
        if (kind==='armor' && mode==='B1v' && !hit.substantial) { rejected.add('incidental'); continue; }
        if (kind==='armor' && mode==='B2') { rejected.add('passive-only'); continue; }
        if (!completed(enc,hit,won,personal)) { rejected.add('outcome'); continue; }
        if (kind!=='hit' && path!=='defense' && kind!=='rescue' &&
            (!enc.pp?.used?.[hit.skillRef] || !skillFightQualifies(s,content,enc,hit.skillRef))) {
            rejected.add('untested-technique'); continue;
        }
        const unique=JSON.stringify([provider,path,id]);
        if (seen.has(unique)) continue;
        if (s.career?.credited?.[provider]?.[id] & pathBit(path)) { rejected.add('already-proven'); continue; }
        seen.add(unique);
        (proofs[path] ||= {origins:[]}).origins.push(hit);
    }
    return {proofs,rejected:[...rejected]};
}

// Fold is authoritative even when two producers were given the same initial world.
// A lifetime integer mask per person and birth outlives combat/log history trimming.
export function foldDirections(c,d) {
    for (const [path,proof] of Object.entries(d.proofs || {})) {
        const ledger=c.proofs ||= {};
        if (!proof.origins) { // existing GD5 events and already earned offers
            ledger[path]={count:(ledger[path]?.count || 0)+1,source:d.source,...proof};
            continue;
        }
        if (!paths.includes(path)) continue;
        for (const hit of proof.origins) {
            const key=dangerKey(hit.dangerRef);
            if (!key || hit.provider!=='pc' || hit.path!==path || !hit.effective) continue;
            const credited=(c.credited ||= {})[hit.provider] ||= {};
            if (credited[key] & pathBit(path)) continue;
            credited[key]=(credited[key] || 0) | pathBit(path);
            ledger[path]={count:(ledger[path]?.count || 0)+1,source:d.source,
                skill:hit.skill,family:hit.family,kind:hit.kind,foe:hit.foe,beneficiary:hit.beneficiary};
        }
    }
}
