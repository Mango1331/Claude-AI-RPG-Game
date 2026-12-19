// Exakt die Zielabschnitte für U38 P1. Die Angaben unter "bridge" sind Integrationshinweise,
// keine neuen Schlüssel für classes.json, gear.json oder campaign_start.json.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';
import {kits, recipes, pack} from './adapter.mjs';
import {json} from './catalog.mjs';

export const p1 = '7e836165695572edde8c434e303f977e766d407c';
export function contentExport() {
    const {starter_shortbow_r2, ...items} = kits.items;
    const starter_styles = {};
    for (const style of kits.styles) {
        const {style_id:id,label:name,text,kit,skill_pool:pool} = style;
        (starter_styles[style.class] ||= []).push({id,name,text,kit,pool});
    }
    // Bestehende Standard-IDs zuerst. Mehrdeutige Paare brauchen eine explizite Stilwahl.
    starter_styles.mage.reverse();
    starter_styles.warrior.reverse();
    return {
        'campaign_start.json':{rulesets:{'2':{starter_styles}}},
        'gear.json':{items},
        'classes.json':{skills:recipes.map(r=>pack.skills.get(r.id))},
        'rules.json':{fe:{combat:{skills:pack.rules.fe.combat.skills}}},
        bridge:{
            base:p1,
            appendGearWords:{arcane_focus:['runebook']},
            requirements:kits.requirements,
            sourceBySkill:Object.fromEntries(recipes.map(r=>[r.id,r.manual])),
            legacyMetadataFor320:kits.legacy_metadata
        }
    };
}

// Schnittstellenprobe: Nur auf dem eingefrorenen P1-Archiv, kein Schreiben oder Produktpatch.
export async function verifyInterface(root) {
    const f=file=>import(pathToFileURL(resolve(root,'src',file+'.js')));
    const {loadContentPack,styleErrors,startStyles}=await f('content');
    const {selectSkills}=await f('creation');
    const {playerTurn,startCampaign}=await f('engine');
    const {fold}=await f('state');
    const {validateState,validateSchema}=await f('validate');
    const out=contentExport();
    const c=await loadContentPack(async name=>{
        const file=JSON.parse(await readFile(resolve(root,'content',name),'utf8'));
        if (name==='campaign_start.json') file.rulesets[2].starter_styles=out[name].rulesets[2].starter_styles;
        if (name==='gear.json') {
            assert.equal(file.items.starter_shortbow_r2.atk,10);
            Object.assign(file.items,out[name].items);
            file.instances.gear_kinds.find(g=>g.id==='arcane_focus').words.push('runebook');
        }
        if (name==='rules.json') Object.assign(file.fe.combat.skills ||= {},out[name].fe.combat.skills);
        if (name==='classes.json') file.skills.push(...out[name].skills);
        if (Object.hasOwn(out,name)) {
            const schema=JSON.parse(await readFile(resolve(root,'schemas',name.replace('.json','.schema.json')),'utf8'));
            assert.deepEqual(validateSchema(file,schema),[]);
        }
        return file;
    });
    assert.deepEqual(styleErrors(c),[]);
    let pairs=0, ambiguous=0;
    for (const style of kits.styles) {
        const candidates=startStyles(c,style.class);
        const live=candidates.find(x=>x.id===style.style_id);
        assert.deepEqual(live.pool,style.skill_pool);
        assert.deepEqual(live.kit,style.kit);
        const base=startCampaign(c,{seed:7,firstMessage:'SYSTEM INITIALIZATION COMPLETE\n`Location: Public roadside verge outside Glassmere, Caelreth`'});
        base.push(...playerTurn(fold(base),c,style.class).events);
        const s=fold(base);
        assert(selectSkills(s,c,[live.pool[0],live.pool[0]],live.id).errors);
        assert(selectSkills(s,c,style.suggestion,'unknown').errors);
        for (const [i,id] of live.pool.entries()) for (const other of live.pool.slice(i+1)) {
            const names=[id,other].map(k=>c.skills.get(k).name).join(' and ');
            const r=playerTurn(s,c,live.name+' with '+names);
            assert.equal(r.state.creation.style,live.id,names);
            assert.equal(r.outcome.kind,'creation.complete');
            const saved=fold(json([...base,...r.events]));
            assert.deepEqual(validateState(saved,c),[]);
            assert.deepEqual(json(saved),json(r.state));
            const sh=saved.entities.pc.sheet;
            assert.equal(Object.keys(sh.skills).length,3);
            assert(sh.skills[id] && sh.skills[other]);
            assert.equal(sh.inventory.standard_arrow || 0,style.id==='bow'?20:0);
            for (const piece of live.kit) assert.equal(sh.equipment[c.items.get(piece).slot],piece);
            assert.deepEqual(selectSkills(saved,c,[id,other],live.id).events,[]);
            if (candidates.some(x=>x.id!==live.id && x.pool.includes(id) && x.pool.includes(other))) ambiguous++;
            pairs++;
        }
    }
    return {snapshot:p1,schemas:Object.keys(out).filter(k=>k.endsWith(".json")),styleErrors:[],pairs,ambiguousPerStyle:ambiguous};
}
if (import.meta.main) console.log(JSON.stringify(contentExport(),null,2));
