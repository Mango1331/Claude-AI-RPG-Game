// Kleine Schnittstellenprobe zum eingefrorenen U38 P2. Keine Kampfsimulation auf dem Parallelstand.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {readFile} from 'node:fs/promises';
import {recipes} from './adapter.mjs';
import {contentExport} from './export.mjs';
const root = process.argv[3];
const f = file=>import(pathToFileURL(resolve(root,'src',file+'.js')));
const {loadContentPack,styleErrors}=await f('content');
const {defineSkill}=await f('skills');
const {weaponNeed}=await f('derived');
const {developSkill,composeSkill}=await f('skill_composer');
const out=contentExport();
const c=await loadContentPack(async name=>{
    const file=JSON.parse(await readFile(resolve(root,'content',name),'utf8'));
    if (name==='campaign_start.json') file.rulesets[2].starter_styles=out[name].rulesets[2].starter_styles;
    if (name==='gear.json') Object.assign(file.items,out[name].items);
    if (name==='classes.json') file.skills.push(...out[name].skills);
    return file;
});
assert.deepEqual(styleErrors(c),[]);
// Der Validator prüft auf Namenskollisionen. Die Rezeptprobe läuft vor Katalogaufnahme.
const empty=await loadContentPack(name=>readFile(resolve(root,'content',name),'utf8').then(JSON.parse));
for (const r of recipes) {
    const def=structuredClone(r.definition);
    if (r.ammo) def.ammo={qty:r.ammo.qty};
    const validated=defineSkill(null,empty,def);
    assert.deepEqual(validated.errors,[]);
    const card=c.skills.get(r.id);
    assert.deepEqual(validated.skill.ammo,card.ammo);
    assert.equal(weaponNeed(card,card.weapon_families[0]),null);
    assert(weaponNeed(card,r.ammo?'precision':'bow'));
    if (r.ammo) for (const step of r.development) {
        const d=developSkill({},c,card,step,{origin:{kind:'evolution'}});
        assert.deepEqual(d.errors,[]);
        const next=defineSkill({},c,d.def);
        assert.deepEqual(next.errors,[]);
        assert.deepEqual(next.skill.ammo,card.ammo);
        assert(weaponNeed(next.skill,'precision'));
    }
}
const ordinary=composeSkill({},c,{fn:'shot',tags:['Precision'],origin:{kind:'material'}});
assert.deepEqual(ordinary.errors,[]);
assert.equal(ordinary.def.ammo.qty,1);
assert.notEqual(ordinary.def.attack.ignores_partial_cover,true);
console.log('OK · U38 P2 c51bebb51 · sechs Rezepte, Familien, regulärer Shot und drei Schussentwicklungen mit Munition.');
