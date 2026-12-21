// Synthetische Eingaben über den realen Hostpfad, keine Providerverbindung.
// Im jeweiligen Verzeichnis avereth-engine mit Node ausführen.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
const mod = file => import(pathToFileURL(resolve(file)).href);
const {loadProductContent} = await mod('tests/helpers.js');
const {campaign,say,lastUser,outcomeOf} = await mod('tests/v4/patch8_lib.js');
const {foldChat} = await mod('src/host.js');
const {validateState} = await mod('src/validate.js');
const {sceneHandle} = await mod('src/v4/scene_handles.js');
const content=await loadProductContent();
const git = (...args) => execFileSync('git',args,{ encoding:'utf8' }).trim();
const before = process.argv.includes('--before');
console.log(JSON.stringify({commit:git('rev-parse','HEAD'),status:git('status','--short','--','src/v4/planner.js','tests/v4/arch4_unlisted.test.js'),before}));
async function pair() {
    const g=await campaign(content);
    for(const [ref,desc,stronger] of [['old','ivory ears',null],['new','white blaze',true]]) {
        await say(g,'I look across the verge.');
        await g.reply(`The grey wolf by the tree has ${desc}.`, {expected:{},deltas:[{
            seq:1,type:'creature.new',life:'alive',ref,species:'grey wolf',anchor:'wolf',desc:[desc],
            count:1,present:true,band:'SHORT',stronger,more:stronger,threat:!!stronger
        }]});
    }
    assert.deepEqual(['mon.old','mon.new'].map(id=>sceneHandle(g.state(),content,id)),['Grey Wolf A','Grey Wolf B']);
    return g;
}
const conflict='I spare Grey Wolf A and cast Flame Lance at Grey Wolf B.';
const selected='cast Flame Lance at Grey Wolf B.';
for (const [mode, input, quote, target, expected] of [
    ['A+B',conflict,conflict,'mon.old',null],
    ['B+A','I cast Flame Lance at Grey Wolf B, leaving Grey Wolf A alone.',null,'mon.new',null],
    ['letters','I spare A and cast Flame Lance at B.',null,'mon.old',null],
    ['no ID',conflict,conflict,null,null],
    ['B only',conflict,selected,'mon.old','mon.new'],
    ['repeated','Grey Wolf B gets Flame Lance, I choose Grey Wolf B.',null,'mon.old','mon.new'],
]) {
    const g=await pair(), state=structuredClone(g.state());
    const cmd={type:'use_skill',skill:'mage.flame_lance',target,quote:quote??input};
    const result=await say(g,input,cmd);
    const post=g.state(), user=lastUser(g);
    const hit=outcomeOf(g)?.records?.find(e=>e.actor==='pc'&&e.kind==='attack')?.target??null;
    const saved=foldChat(JSON.parse(JSON.stringify(g.chat)));
    assert.deepEqual(saved.errors || [],[]);
    assert.deepEqual(saved.state,post);
    assert.deepEqual(validateState(post,content),[]);
    console.log(JSON.stringify({mode,input,cmd,action:result.action,panel:result.panels?.[0],events:user.events.map(e=>e.t),hit,mp:[state.entities.pc.sheet.mp,post.entities.pc.sheet.mp],rng:[state.rng.n,post.rng.n],turn:[state.turn,post.turn],saveFold:true}));
    if (before && mode==='A+B') assert.equal(hit,'mon.old');
    if (!before || expected) assert.equal(hit,expected);
    if (!before && !expected) {
        assert.match(result.panels[0],/CLARIFY/);
        assert.deepEqual(user.events,[]);
        assert.deepEqual(post,state);
    }
}
