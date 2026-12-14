// Kleine lesende Gegenproben auf d53ae656. Aufruf aus einem sauberen avereth-engine/.
// Keine Produktänderung, kein Provider, keine neue Geometrie, keine Chat-Ausgabe.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const git = (...args) => execFileSync('git', args, {encoding:'utf8'}).trim();
assert.equal(git('rev-parse','HEAD'), 'd53ae6560809d10810da9ed609369e98f4ad0b34');
assert.equal(git('status','--porcelain','--untracked-files=no'), '');
const load = name => import(pathToFileURL(resolve(name)).href);
const {loadProductContent} = await load('tests/helpers.js');
const {foldChat} = await load('src/host.js');
const {applyEvent} = await load('src/state.js');
const {playerTurn} = await load('src/engine.js');
const {attackAction, orderedPhase, distance, joinHelper, moveAction} = await load('src/combat.js');
const {projectBands, memberX} = await load('src/party_line.js');
const {humanSheet} = await load('src/npcgen.js');
const {npcTemplate} = await load('src/content.js');
const {actionBands, availableActions, stepPreview, validateActionSelection} = await load('src/action_input.js');
const content = await loadProductContent();
const raw = f => gunzipSync(readFileSync('tests/v4/fixtures/'+f+'.gz')).toString();
const u22 = raw('user22_277.jsonl').trim().split('\n').slice(1).map(l=>JSON.parse(l));
const u29 = JSON.parse(raw('user29_287.json')).chat;
const stateAt = (chat,n) => structuredClone(foldChat(chat,n).state);
const run = (s,intent) => playerTurn(s,content,'I act.',{intent,c:true});
const ctx = s => ({enc:s.encounter, state:s, c:true, content});
const check = (s,sel) => validateActionSelection(sel,s,content);
const pair = [1,2].map(n=>'mon.mossback_warrens_c1_l1_e1_'+n);
const [a,b] = pair;
const hits = records => records.filter(r=>r.actor==='pc').flatMap(r=>r.strikes||[]).map(k=>k.target).sort();
const wave = {kind:'attack', id:'w', skill:'mage.arcane_wave', approach:false};

// U29 vor #97. Dieselbe Auswahl mit gezieltem und bewusst offenem Schritt.
for (const focus of [a,null]) {
    const s = stateAt(u29,97);
    const sel = structuredClone(u29[97].extra.avereth_action_input.selection);
    sel.steps[0].target = focus;
    const v = check(s,sel);
    assert.ok(v.ok,v.reason);
    const booked = hits(run(s,v.mapped.intent).outcome.records);
    assert.deepEqual(booked,focus ? [a] : pair);
    assert.deepEqual(v.preview.targets.sort(),booked);
    console.log('U29/97 Cleave',focus ? 'auf A zu' : 'ohne Fokus',booked.length);
}

// Laufender Partykampf vor U22 #27. Nur x variieren, Bänder vom Produkt projizieren.
function field(left,right) {
    const s = stateAt(u22,27);
    Object.assign(s.encounter.line.x,{pc:0,[a]:left,[b]:right});
    projectBands(s.encounter);
    return s;
}
{
    const s = field(-1,1);
    const before = structuredClone(s);
    assert.equal(distance(s.encounter,a,b),'MEDIUM');
    const v = check(s,{...wave,target:a,aim:'target',band:'SHORT'});
    assert.ok(v.ok,v.reason);
    assert.deepEqual(v.preview.targets.sort(),pair);
    assert.deepEqual(s,before);
    const booked = hits(run(s,v.mapped.intent).outcome.records);
    assert.deepEqual(booked,pair);
    const phase = [{kind:'move',dir:'closer',target:a}, {kind:'attack',target:b,skill:wave.skill}];
    const after = orderedPhase(ctx(s),phase,{preview:true});
    assert.deepEqual(hits(after.records),[b]);
    assert.equal(after.records[1].area_band,'MEDIUM');
    assert.deepEqual(s,before);
    console.log('U22/27 ±1: Wave ohne Schritt',booked.length,'/ Schritt zu A, Anker B',after.records[1].area_band);
}
{
    const s = field(0,2);
    const move = stepPreview(s,content,'move','closer',null);
    const compact = attackAction(ctx(s),'pc',a,wave.skill,{move:'closer',moveTarget:null,validateOnly:true});
    const ordered = orderedPhase(ctx(s),[{kind:'move',dir:'closer',target:null},{kind:'attack',target:a,skill:wave.skill}],{preview:true});
    assert.equal(move.find(x=>x.id===b).to,'SHORT');
    assert.equal(compact.area_band,'ENGAGED');
    assert.equal(ordered.records[1].area_band,'SHORT');
    assert.deepEqual(hits(ordered.records),pair);
    console.log('U22/27 0,+2: kompakt / geordnet bei null',compact.area_band,ordered.records[1].area_band);
}
{
    const s = field(-1,1);
    const rows = actionBands({...wave,approach:true,move_target:a},s,content);
    const direct = check(s,{...wave,approach:true,move_target:a,target:b,aim:'target',band:'MEDIUM'});
    assert.ok(direct.ok,direct.reason);
    assert.equal(direct.preview.area_band,'MEDIUM');
    assert.ok(!rows.some(r=>r.band==='MEDIUM'));
    console.log('U22/27 ±1: actionBands mit Schritt zu A',rows.map(r=>r.band),' / Einzelprüfung B',direct.preview.area_band);
}

function withHild(s,band='SHORT') {
    const id='npc.hild';
    const sheet=humanSheet(npcTemplate(content,2,'guard'),{class:'warrior'},content);
    for(const ev of [
        {t:'entity.created',d:{entity:{id,kind:'npc',name:'Hild',status:'alive',location:s.scene.location,at:s.scene.at,template:'guard',sheet}}},
        {t:'scene.entered',d:{id,band,cover:'none'}},
        {t:'scene.awareness',d:{id,level:'aware'}},
        {t:'helper.agreement',d:{who:id,phase:'accepted',via:'agreement',at:s.scene.at,turn:s.turn,quote:'Hild, help me!'}}
    ]) applyEvent(s,ev);
    return s;
}
// U29 vor #112 mit der Testhelferin wie in user29_ap1_helpers.test.js.
{
    const s = stateAt(u29,112), id='npc.hild';
    const before = s.encounter;
    assert.equal(before.pending_xp,130);
    assert.ok(!before.participation && !before.line);
    withHild(s);
    const r=run(s,{kind:'hold'}), e=r.state.encounter;
    assert.deepEqual(e.order.filter(w=>w!==id),before.order);
    assert.equal(e.helpers[id].from,130);
    assert.deepEqual(Object.keys(e.participation),['pc']);
    assert.ok(availableActions(r.state,content).actions.some(opt=>opt.key==='flee:group'));
    console.log('U29/112 + Hild: Pool bei Eintritt',e.helpers[id].from,'/ Teilnahme',Object.keys(e.participation),'/ flee:group angeboten');
}
assert.equal(memberX(-3,'SHORT',null,[-1],{}),-3);
console.log('P05 am Rand: Abstand nach memberX',Math.abs(memberX(-3,'SHORT',null,[-1],{})+3));

// Sechs Ziele/Wege, je als Anker und als Band. Nur öffentliche Beispieldaten exportieren.
// Alle Züge liegen im gemeinsamen Bereich der heutigen Partylinie und des Vorschlags.
const {lineBand}=await load('src/party_line.js');
const {bandRank}=await load('src/ui/model/combat_line.js');
const h='npc.hild', d='npc.dole';
const key={pc:'P',[a]:'A',[b]:'B',[d]:'D',[h]:'H'};
const start=withHild(field(-1,1),'MEDIUM');
joinHelper(start.encounter,start,content,{id:h,via:'agreement'},{c:true});
start.encounter.line.x[d]=-1;
projectBands(start.encounter);
const stats = c => ['hp','mp','sta'].map(r=>[c.current[r],c.fixed['max_'+r]]).filter(([v])=>v!=null);
function scene(enc) {
    return Object.fromEntries(Object.entries(enc.combatants).map(([id,c])=>
        [key[id],{x:enc.line.x[id],rel:enc.line.x[id]-enc.line.x.pc,band:distance(enc,'pc',id),values:stats(c),dead:c.current.defeated}]));
}
const bundle={round:start.encounter.round,order:start.encounter.order.map(id=>key[id]),before:scene(start.encounter),projections:{},cases:{}};
const reach=content.skills.get(wave.skill).range.band;
assert.equal(reach,'MEDIUM');
for(const t of [null,a,b]) {
    const k=key[t] || '-';
    const moved=structuredClone(start);
    if(t) assert.ok(!moveAction(ctx(moved),'pc','closer',t).illegal);
    const line=moved.encounter.line;
    const cells=[-2,-1,0,1,2].map(x=>lineBand({x:{pc:line.x.pc,cell:x}},'pc','cell'));
    bundle.projections[k]={actors:scene(moved.encounter), cells, inReach:cells.map(band=>bandRank(band)<=bandRank(reach))};
    for(const id of pair) for(const aim of ['target','band']) {
        const s=structuredClone(start);
        const attack={...wave,aim,target:id,band:'SHORT'};
        const sel=t?{id:'p',kind:'phase',steps:[{id:'m',kind:'move',dir:'closer',target:t},attack]}:attack;
        const v=check(s,sel);
        assert.ok(v.ok,v.reason);
        const band=v.preview.area_band || v.preview.band;
        assert.equal(band,distance(moved.encounter,'pc',id));
        const op=v.mapped.intent.phase?.[1] || v.mapped.intent;
        assert.equal(op.expected_band,aim==='band'?band:undefined);
        const r=run(s,v.mapped.intent);
        assert.ok(!r.outcome.illegal);
        const records=r.outcome.records, victims=hits(records);
        assert.deepEqual(victims,v.preview.targets.slice().sort());
        const past=r.events.findLast(e=>e.t==='encounter.updated').d.encounter;
        const row={band,targets:victims.map(i=>key[i]),
            cost:v.preview.cost ?? v.preview.costs[0].amount,
            log:records.map(z=>({round:z.round,who:key[z.actor],kind:z.kind,from:z.from,to:z.to,
                skill:z.skill_name,cost:z.cost?.amount,resource:z.cost?.resource,
                hits:z.strikes?.map(j=>[key[j.target],j.hp_before,j.hp_after])})),
            after:scene(past),xp:r.outcome.ended?.xp_awarded,next:r.state.encounter?.current};
        assert.equal(row.cost,14);
        assert.equal(row.cost,row.log.find(e=>e.who==='P' && e.kind==='attack').cost);
        if(aim==='target') bundle.cases[k+key[id]]=row;
        else assert.deepEqual(row,bundle.cases[k+key[id]]);
    }
}
console.log('Bühnenprobe: 12 Auswahlen, 6 Paare mit gleichem Ergebnis.');
if(process.argv.includes('--daten')) console.log(JSON.stringify(bundle));
if(process.argv.includes('--pruefen')) {
    const html=readFileSync(new URL('index.html',import.meta.url),'utf8');
    assert.deepEqual(JSON.parse(html.split('<script id="daten" type="application/json">')[1].split('</script>')[0]),JSON.parse(JSON.stringify(bundle)));
    console.log('Eingebettete Daten stimmen mit der Engine überein.');
}
