// From avereth-engine: node tools/st_live/stage_presence.mjs <User32-snapshot_02.jsonl>
// Local in-memory comparison. Imports the checksum-guarded file reader only.
// No ST host, live provider, edits to the archived record or save operations.
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const load = name => import(pathToFileURL(resolve(name)));
const {source} = await load('tools/st_live/stage_replay.mjs');
const {foldChat,rec,setRec} = await load('src/host.js');
const {parseExtraction} = await load('src/v4/extract.js');
const {applyExtraction,extractionRequest} = await load('src/v4/runtime.js');
const {validateActionSelection,lowerActionSelection} = await load('src/action_input.js');
const {playerTurn} = await load('src/engine.js');
const {contractReady} = await load('src/v4/guild.js');
const {visibleHere} = await load('src/ui/model/visibility.js');
const {attackTargetHere} = await load('src/v4/scene_handles.js');
const {visibleToPc} = await load('src/party_line.js');
const {loadProductContent} = await load('tests/helpers.js');
const content = await loadProductContent(), archive = source(process.argv[2]);
const shepherd='npc.shepherdwestpastures', dog='mon.creshepherddog', wolf='mon.cregraywolflone';
const pair=[shepherd,dog];
function fold(chat) {
    const {state,errors} = foldChat(chat);
    assert.deepEqual(errors,[]);
    return state;
}
function reply(chat,index,gone=false) {
    const m=structuredClone(archive[index]), r=rec(m), raw=r.extraction.raw;
    setRec(m,{...r,events:[],extraction:{status:'pending'}});
    chat.push(m);
    // Reconstruct the original line content from the mapped .290 record, then
    // verify the round trip. M20 contained no world deltas in the archive.
    const req=extractionRequest(chat,index,content);
    const lines=index===20 ? [{type:'nothing'}] : [
        {type:'answer',step:2,...raw.expected['2']},
        ...raw.deltas.map(({type,seq,present,...other})=>type==='creature.new'
            ? {type:'creature',life:'alive',here:present,...other} : {type,...other})
    ];
    if(gone)for(const who of pair)lines.push({type:'gone',who,where:'the rise'});
    const parsed=parseExtraction(lines.map(x=>JSON.stringify(x)).join('\n'),req.vocab,req.ids,req.expectedKeys,{state:req.state});
    assert.deepEqual(parsed.errors,[]);
    if(!gone)assert.deepEqual(parsed.value,raw);
    else assert.deepEqual(parsed.value.deltas.slice(-2).map(d=>[d.type,d.who]),pair.map(id=>['leave',id]));
    const out=applyExtraction(chat,index,content,parsed,{hash:req.hash,ms:r.extraction.ms});
    assert.ok(out.applied);
    assert.ok(!rec(m).events.some(e=>e.t==='delta.rejected'));
    return fold(chat);
}
function checkPresence(s,present) {
    for(const id of pair) {
        assert.equal(s.scene.present.includes(id),present);
        assert.equal(visibleHere(s,id),present);
        assert.equal(attackTargetHere(s,id),present);
        assert.equal(visibleToPc(s,id),true); // only checks concealment
    }
    assert.equal(s.scene.positions[dog]?.band,present?'MEDIUM':undefined);
    assert.equal(s.scene.positions[shepherd],undefined);
}
const original=fold(archive.slice(0,21)), input=rec(archive[19]), mes=archive[19].mes;
checkPresence(fold(archive.slice(0,17)),true);
checkPresence(fold(archive.slice(0,18)),true);
for(const gone of [false,true]) {
    const chat=structuredClone(archive.slice(0,18)), s18=reply(chat,18,gone);
    checkPresence(s18,!gone);
    if(!gone)assert.deepEqual(s18,fold(archive.slice(0,19)));
    else {
        assert.equal(s18.entities[shepherd].at,s18.scene.at);
        assert.equal(s18.entities[shepherd].away.where,null);
        assert.equal(s18.entities[dog].left.at,s18.scene.at);
    }
    // Validate the same choice against the actual state of each branch.
    const selection=input.action_input.selection;
    assert.ok(validateActionSelection(selection,s18,content).ok);
    const {intent}=lowerActionSelection(selection,s18,content);
    const {events}=playerTurn(s18,content,mes,{c:true,msg:19,intent});
    const m={is_user:true,mes};
    setRec(m,{v:2,input_hash:input.input_hash,events});
    chat.push(m);
    const get=type=>events.find(e=>e.t===type).d;
    const enc=get('encounter.started').encounter,out=get('outcome.recorded').outcome;
    assert.deepEqual(enc.order,[wolf,'pc']);
    assert.equal(enc.line.x[dog],gone?undefined:2);
    assert.deepEqual(out.records,input.events.find(e=>e.t==='outcome.recorded').d.outcome.records);
    if(!gone)assert.deepEqual(JSON.parse(JSON.stringify(events)),input.events);
    const witnesses=events.find(e=>e.t==='memory.recorded'&&e.d.memory.id==='m.enc.t10').d.memory.witnesses;
    const knowledge=events.filter(e=>e.t==='knowledge.gained'&&e.d.about==='f.'+wolf+'.status.t10').map(e=>e.d.who);
    assert.deepEqual(witnesses,gone?['pc']:['pc',...pair]);
    assert.deepEqual(knowledge,witnesses);
    const s20=reply(chat,20);
    checkPresence(s20,!gone);
    for(const who of pair)assert.equal(!!s20.entities[who].wary,!gone);
    if(!gone)assert.deepEqual(s20,original);
    assert.deepEqual(s20.entities.pc.sheet,original.entities.pc.sheet);
    for(const k of ['quests','objects','places'])assert.deepEqual(s20[k],original[k]);
    const q=Object.values(s20.quests).find(q=>q.status==='active');
    assert.ok(contractReady(s20,content,q,{c:true}).ok);
    console.log(JSON.stringify({gone,visiblePair:pair.filter(id=>visibleHere(s18,id)),line:enc.line.x,
        witnesses,knowledge,wary:pair.filter(id=>s20.entities[id].wary),damage:out.records[1].strikes[0].final,
        mp:s20.entities.pc.sheet.mp,xp:out.ended.xp_awarded,ready:q.title},null,2));
}
