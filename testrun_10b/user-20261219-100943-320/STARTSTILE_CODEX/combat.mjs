import assert from 'node:assert/strict';
import {src, kits, check, selectStyle} from './adapter.mjs';
import {game, json} from './catalog.mjs';
const {playerTurn} = await src('engine');
const {scaleCreature} = await src('npcgen');
const {feSkillCrit, activeHostiles, attackAction, skillAction} = await src('combat');
const {availableActions} = await src('action_input');
const {parseIntent} = await src('intent');
const {Dice} = await src('rng');
const {directions} = await src('v4/class_growth');
const {combination} = await src('v4/skill_growth');
const {buildCatalog} = await src('v4/catalog');
const {withContentSkills,planContext,parsePlan,mapPlan} = await src('v4/planner');

const reference = [
    {id:'rogue320',class:'rogue',suggestion:['rogue.twin_fang','rogue.fan_of_blades']},
    {id:'warrior320',class:'warrior',suggestion:['warrior.heavy_slash','warrior.cleave']},
    {id:'mage320',class:'mage',suggestion:['mage.arcane_bolt','mage.arcane_wave']}
];
export function encounter(g, anchor = 'boar', n = 1, band = 'ENGAGED', cover = 'none', level = 1) {
    const {s,c,book} = g;
    const targets = [];
    for (let i=0; i<n; i++) {
        const id = 'mon.' + s.turn + '_' + i;
        targets.push(id);
        const profile = scaleCreature(c.anchors.get(anchor), level, 'normal', c);
        assert.equal(profile.rank,'F');
        book([
            {t:'entity.created',d:{entity:{id,kind:'creature',name:null,descriptors:[anchor],anchor,species:anchor,
                status:'alive',location:s.scene.location,profile}}},
            {t:'scene.entered',d:{id,band,cover}},
            {t:'scene.awareness',d:{id,level:'aware'}}
        ]);
    }
    const r = playerTurn(s,c,'I engage.',{intent:{kind:'engage',targets},c:true});
    book(r.events);
    assert.equal(s.encounter.ambush,false);
    return targets[0];
}

export const phase = (...steps) => ({id:'ordered',kind:'phase',steps});
export function action(g, skill, target, extra={}) {
    return {id:'play',skill,...(g.c.skills.get(skill).attack ? {kind:'attack',target} : {kind:'skill'}), ...extra};
}

export function execute(g, selection) {
    const {s,c,book} = g;
    const v = check(s,c,selection);
    assert(v.ok,JSON.stringify(selection)+' '+v.reason);
    const r = playerTurn(s,c,'HUD',{intent:v.mapped.intent,c:true});
    assert.equal(r.outcome.kind,'combat');
    assert(!r.outcome.illegal,r.outcome.illegal);
    book(r.events);
    return r.outcome;
}

const area = {rogue:'rogue.fan_of_blades',warrior:'warrior.cleave',mage:'mage.arcane_wave'};
const groupBow = ['rogue.reedline_shot','rogue.evasive_step'];
function play(style, group, standard = false) {
    // Gleicher Anfang, keine Heilung oder Beute zwischen Vergleichen. Gruppenwahl ist ein eigener Start.
    const pair = group && style.id !== 'bow' ? [style.suggestion[0],area[style.class]] : style.suggestion;
    const g = game(selectStyle(style),style,pair);
    const {s,c} = g;
    const sh = s.entities.pc.sheet;
    const before = json(sh);
    encounter(g,group?'rat':'boar',group?3:1);
    const moves = [], hits = [], results = [];
    let last;
    for (let i=0; i<8 && s.encounter; i++) {
        const target = activeHostiles(s.encounter)[0].id;
        let id = group ? style.id==='bow' ? groupBow[0] : pair[1] :
            standard ? (style.id==='bow'?'weapon.bow_shot':style.class+'.basic_attack') :
            i===0 || !style.kit || style.id==='bow' ? pair[0] : pair[1];
        const move = action(g,id,target);
        // Unterschreiten der Maximaldistanz durch den Gegner ist zulässig.
        const selection = style.id==='bow' && !standard && i===0 ?
            phase(action(g,pair[1],target,{dir:'away'}),move) : move;
        last = execute(g,selection);
        moves.push(last.records.filter(r => r.actor==='pc').map(r => r.skill_name || r.kind));
        for (const r of last.records.filter(r => r.actor==='pc')) {
            results.push(r);
            for (const hit of r.strikes || []) hits.push(hit.final);
        }
        g.verify();
    }
    assert(last?.ended && !last.ended.pc_dead && !last.ended.pc_escaped,style.id);
    assert.equal(last.ended.defeated.length, group ? 3 : 1);
    const paid = resource => results.reduce((n,r) => n+(r.cost?.resource===resource?r.cost.amount:0),0);
    for (const pool of ['sta','mp']) assert.equal(before[pool]-sh[pool],paid(pool));
    const arrows = results.reduce((n,r)=>n+(r.ammo?.used||0),0);
    assert.equal((before.inventory.standard_arrow||0)-(sh.inventory.standard_arrow||0),arrows);
    if (style.id==='bow') assert.equal(arrows,moves.length);
    const pp = Object.fromEntries((last.ended.pp||[]).map(r => [r.skill,r.gained]));
    if (standard && style.id==='bow') {
        assert.deepEqual(pp,{});
        assert.equal(s.career.style['weapon.bow'],1);
        assert.equal(s.career.style.Precision,1);
    }
    if (!standard && !group && style.kit) {
        assert.equal(pp[pair[0]],18,style.id);
        assert(sh.skills[pair[0]].pp===18);
        assert(s.career.style[c.skills.get(pair[0]).tags[0]]>0);
        assert(!sh.evolution);
    }
    return {style:style.id, chosen:pair, turns:moves.length, moves, hits, hpLost:before.hp-sh.hp,
        sta:paid('sta'),mp:paid('mp'),arrows, recoverable:last.arrows || [], pp, styleEvidence:s.career.style,
        marks:Object.keys(s.growth?.marks||{}), pairs:Object.keys(s.growth?.pairs||{}),
        possibleCombo:combination(s,c,pair.join('+'))?.step || null, directions:directions(s,c),
        evidence:Object.keys(s.growth?.evidence||{})};
}

export function comparison() {
    const all = [...reference,...kits.styles];
    return {boar:all.map(style=>play(style,false)), rats:all.map(style=>play(style,true)),
        plain:kits.styles.map(style=>play(style,false,true))};
}

// Kontrollierte Einzelaufträge gegen dieselben Produkt-Handler. Direkte Handlerkopien rücken keine Runde vor.
export function interactions() {
    const out=[];
    for (const style of kits.styles) {
        const c = selectStyle(style), g = game(c,style), {s} = g;
        const id = style.id, [first,second] = style.suggestion;
        const k = c.skills.get(first);
        const anchor = ['shield','staff'].includes(id)?'spirit':'boar';
        const tid = encounter(g,anchor,1,id==='bow'?'MEDIUM':id==='blade'?'SHORT':'ENGAGED',id==='bow'?'partial':'none');
        const text = 'I use ' + k.name + (k.attack?' on the '+anchor:'') + '.';
        const parsed = parseIntent(text,s,c);
        assert.equal(parsed.skill,first);
        const sel = action(g,first,tid);
        assert.equal(parsed.kind,sel.kind);
        if(k.attack) assert.equal(parsed.target,tid);
        assert(availableActions(s,c).actions.some(a=>a.skill===first));
        assert(check(s,c,sel).ok);
        // Feste Planner-Antwort. Freitext wird nicht an einen Dienst gesendet.
        const ctx = withContentSkills(planContext(s,c,buildCatalog(s,c,{c:true})),c,s);
        const commands = [{seq:1,type:'use_skill',skill:first,target:k.attack?tid:null,quote:text}];
        const answer = parsePlan(JSON.stringify({commands}),c.commandVocab,ctx,text);
        assert(answer.commands,JSON.stringify(answer.errors));
        const mapped=mapPlan(answer.commands,ctx,c,text,s,{orderedTurn:true});
        assert.equal(mapped.intent?.skill,first);
        assert.equal(mapped.intent.kind,sel.kind);
        const free=playerTurn(s,c,text,{intent:mapped.intent,c:true});
        const hud=playerTurn(s,c,'HUD',{intent:check(s,c,sel).mapped.intent,c:true});
        assert(!free.outcome.illegal && free.outcome.records.some(x=>x.skill===first));
        assert.deepEqual(free.outcome.records,hud.outcome.records);
        const context = () => ({enc:structuredClone(s.encounter),state:s,content:c,c:true,dice:new Dice(17,0)});
        const use = (x,skill=first) => c.skills.get(skill).attack ?
            attackAction(x,'pc',tid,skill) : skillAction(x,'pc',skill,{dir:'away'});
        const poor = context();
        poor.enc.combatants.pc.current[k.cost.resource] = k.cost.amount-1;
        const saved = json(poor.enc);
        const fail = use(poor);
        assert.match(fail.illegal,/lacks/);
        assert.deepEqual(json(poor.enc),saved);
        const wrong = structuredClone(s);
        wrong.entities.pc.sheet.equipment.weapon = id==='bow'?'starter_dagger_r2':'starter_field_bow';
        const locked = check(wrong,c,sel);
        assert(!locked.ok && locked.reason.startsWith('weapon:'));
        if (['shield','blade'].includes(id)) {
            const h = structuredClone(s);
            h.entities.pc.sheet.equipment.offhand = id==='blade'?'starter_shield':null;
            assert.equal(check(h,c,sel).reason,id==='blade'?'empty offhand':'shield');
        }
        const sim = context(), pc=sim.enc.combatants.pc;
        const before = pc.current[k.cost.resource];
        const record = use(sim);
        assert(!record.illegal,record.illegal);
        assert.equal(before-pc.current[k.cost.resource],k.cost.amount);
        const facts = {style:id,parsed:parsed.skill, paid:record.cost.amount, rejected:[locked.reason,fail.illegal]};
        if (id==='dagger' || id==='shield') {
            if (id==='dagger') {
                assert(record.reposition);
                assert(!sim.enc.ambush);
                facts.step = record.reposition;
            } else {
                const enemy = attackAction(sim,tid,'pc',null);
                const unguarded = attackAction(context(),tid,'pc',null);
                facts.defense = [unguarded.strikes[0].defense,enemy.strikes[0].defense];
                assert.equal(facts.defense[1]-facts.defense[0],6);
            }
            const paid = execute(g,sel);
            assert(paid.records.some(r=>r.skill===first));
            const response = execute(g,action(g,second,tid));
            const hit = response.records.find(r=>r.skill===second);
            assert.deepEqual(hit.consumed,[k.name]);
            const pct = id==='dagger'?30:25;
            assert(hit.strikes.every(h=>h.steps.some(t=>t.includes('+'+pct+'% prepared'))));
            facts.consumedBy=hit.skill;
            facts.power=hit.strikes.map(x=>x.power);
            // Verfall bei einer ausgelassenen Antwort.
            const wait = game(c,style);
            encounter(wait,'boar');
            execute(wait,sel);
            execute(wait,{id:'wait',kind:'hold'});
            assert(!wait.s.encounter.combatants.pc.current.effects.some(e=>e.name===k.name));
            facts.expiredAfterHold=true;
        }
        if (id==='bow') {
            assert.equal(record.ammo.used,1);
            const aim=game(c,style,[first,'rogue.feint']);
            const prey=encounter(aim);
            const normal=feSkillCrit(aim.s,c,k).chance;
            execute(aim,action(aim,'rogue.feint',prey));
            const prepared=feSkillCrit(aim.s,c,k).chance;
            const hit=execute(aim,action(aim,first,prey)).records.find(r=>r.skill===first).strikes[0];
            facts.crit=[normal,prepared,hit.crit_chance ?? hit.crit.chance];
            assert.deepEqual(facts.crit,[0.1,0.2,0.2]);
            const plain=use(context(),'weapon.bow_shot');
            facts.cover=[plain.strikes[0].cover,record.strikes[0].cover];
            assert.equal(facts.cover[1],'ignored');
            assert.match(facts.cover[0],/-%|-[0-9]+%/);
            for (const what of ['empty','full']) {
                const x=context();
                if (what==='empty') x.enc.combatants.pc.current.ammo={};
                else x.enc.combatants[tid].current.cover='full';
                const copy=json(x.enc);
                const bad=use(x);
                assert(bad.illegal);
                facts.rejected.push(bad.illegal);
                assert.deepEqual(json(x.enc),copy);
            }
        }
        if (id==='blade') {
            assert.equal(pc.current.effects.find(e=>e.name===k.name).value,2);
            assert.equal(sim.enc.combatants[tid].current.band,'SHORT');
            const response = attackAction(sim,tid,'pc',null,{move:'closer'});
            facts.defense = [pc.fixed.def,response.strikes[0].defense];
            assert.equal(facts.defense[1]-facts.defense[0],2);
            facts.range='SHORT';
        }
        if (id==='book') {
            assert(record.reposition);
            const answer=attackAction(sim,tid,'pc',null,{move:'closer'});
            facts.step=record.reposition;
            facts.absorbed=answer.strikes[0].absorbed;
            assert(facts.absorbed>0 && facts.absorbed<=10);
        }
        if (id==='staff') {
            const stone = use(context(),second);
            facts.magic=record.strikes.map(x=>[x.defense,x.final]);
            facts.physical=stone.strikes.map(x=>[x.defense,x.final]);
            assert.deepEqual(facts.magic.map(x=>x[0]),[5,5]);
            assert.equal(facts.physical[0][0],0);
            const dying=context();
            dying.enc.combatants[tid].current.hp=1;
            assert.equal(use(dying).strikes.length,1);
        }
        g.verify();
        out.push(facts);
    }
    return out;
}

// Jede Poolkarte mindestens einmal im Kampf aus dem gewählten Startpaar ausführen.
export function poolChecks(style) {
    const c=selectStyle(style);
    const cards=[];
    for (const id of style.skill_pool) {
        const g=game(c,style,[id,style.skill_pool.find(x=>x!==id)]);
        const target=encounter(g);
        const sel=action(g,id,target);
        const r=execute(g,sel);
        const use=r.records.find(x=>x.skill===id);
        assert(use,id);
        const sk=c.skills.get(id);
        assert.equal(use.cost.amount,sk.cost.amount);
        assert.equal(use.ammo?.used||0,sk.ammo?.qty||0);
        g.verify();
        cards.push(id);
    }
    return {style:style.id,executed:cards};
}
