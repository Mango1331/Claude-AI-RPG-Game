import assert from 'node:assert/strict';
import {src, kits, recipes, pack, selectStyle, manualScope, requirement, successor} from './adapter.mjs';
const {fold, applyEvent} = await src('state');
const {startCampaign, playerTurn} = await src('engine');
const {selectSkills} = await src('creation');
const {validateState} = await src('validate');
const {starterPool, kitOf} = await src('content');
const {deriveCharacter, sheetSprintCost} = await src('derived');
const {gearOfferProfile, templateProfile, priceOf, itemProfile} = await src('v4/items');
const {combatSlot} = await src('combat');
const {motionOf} = await src('ui/stage/combat-recipes');
const {skillDetails} = await src('commands');
const {promotionPp} = await src('skills');
const {quiverOf} = await src('v4/ammo');
const firstMessage = 'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Glassmere, Caelreth`';
export const json = x => JSON.parse(JSON.stringify(x));
export function game(c, style, pair = style.suggestion) {
    const log = startCampaign(c, {seed:7, firstMessage});
    const s = fold(log);
    const book = events => {
        for (const e of json(events)) { applyEvent(s,e); log.push(e); }
    };
    const verify = () => {
        assert.deepEqual(validateState(s, c), []);
        assert.deepEqual(json(fold(json(log))), json(s));
    };
    book(playerTurn(s, c, style.class).events);
    const chosen = pair.map(id => c.skills.get(id).name).join(' and ');
    book(playerTurn(s, c, chosen).events);
    assert.equal(s.mode,'story',chosen);
    assert.equal(log.filter(e => e.t === 'creation.completed').length,1);
    assert.deepEqual(selectSkills(s,c,pair).events,[]);
    const sheet = s.entities.pc.sheet;
    const known = [style.class + '.basic_attack', ...pair].sort();
    assert.deepEqual(Object.keys(sheet.skills).sort(),known);
    assert.equal(sheet.gold,50);
    assert.equal(s.clock.minute,540);
    for (const id of known) assert.deepEqual(sheet.skills[id],{prof:1, pp:0});
    for (const id of kitOf(c, style.class, 2)) assert.equal(sheet.equipment[c.items.get(id).slot],id);
    assert.equal(sheet.inventory.standard_arrow || 0, style.id === 'bow' ? 20 : 0);
    if (style.id === 'bow') assert.equal(quiverOf(s,c).capacity,20);
    verify();
    return {s, c, log, book, verify};
}

export function catalog() {
    const results = [];
    assert.equal(new Set(kits.styles.map(k => k.id)).size,6);
    for (const style of kits.styles) {
        const c = selectStyle(style);
        const {s} = game(c,style);
        const sh = s.entities.pc.sheet;
        const pool = starterPool(c, style.class, s);
        const slots = style.kit.map(id => c.items.get(id).slot);
        assert.equal(slots.length,new Set(slots).size);
        assert.equal(pool.length,new Set(pool).size);
        let pairs = 0;
        for (const [i,id] of pool.entries()) {
            const skill = c.skills.get(id);
            assert.equal(skill.rank,'F');
            assert(!skill.basic && !skill.weapon_attack && skill.tags.length && skill.complexity);
            assert.equal(requirement(c,sh,skill),null,id);
            for (const second of pool.slice(i+1)) {
                game(c,style,[id,second]);
                pairs++;
            }
        }
        const rec = recipes.find(r => r.id === style.suggestion[0]);
        const k = c.skills.get(rec.id);
        manualScope(c,rec);
        const source = itemProfile(c,{name:'F-Rank Manual of ' + k.name,kind:'document',teaches:rec.manual});
        assert.equal(source.fn,rec.manual.fn);
        assert.equal(combatSlot({kind:k.attack?'attack':'skill',skill:k.id},c,s),'major');
        for (const step of rec.development) {
            const next = successor(s,c,k,step);
            assert.deepEqual(next.weapon_families,k.weapon_families);
            assert.deepEqual(next.ammo,k.ammo);
            assert.equal(next.rank,step==='rank'?'E':'F');
        }
        const detail=skillDetails(s,c,k.id);
        assert(detail.includes(k.name) && detail.includes(k.effect_text) && detail.includes(k.cost.amount+' '+k.cost.resource.toUpperCase()),detail);
        const motion=motionOf(k).shape;
        const dv = deriveCharacter(sh,c);
        const equipment = style.kit.filter(id => c.items.get(id).slot !== 'quiver')
            .map(id => templateProfile(c,id));
        results.push({style:style.id, pairs, motion, skill:k.id, promotion:promotionPp(c,k),
            stats:[dv.maxHp,dv.maxMp,dv.maxSta,dv.atk,dv.matk,dv.def,dv.mdef], sprint:sheetSprintCost(sh,c),
            templateValues:equipment.map(p => p.value_gold), manualGold:priceOf(c,source), developments:rec.development});
    }
    const focus = gearOfferProfile(pack,{base:'runebook',rank:'F',quality:'common'});
    assert.equal(focus.kind,'gear');
    assert.equal(focus.family,'focus');
    assert.equal(focus.slot,'weapon');
    return {styles:results, commonFocus:focus};
}
if (import.meta.main) console.log(JSON.stringify(catalog(),null,2));
