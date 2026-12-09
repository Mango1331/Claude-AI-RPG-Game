import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { playerTurnV4, replyTurnV4 } from './adapted/turn.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { travelFrame } from '../../src/v4/travel_continuation.js';
import { parseExtraction, worldVocab } from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { asParsed } from './adapted/answer.js'; // ADAPTED MOCK (Arch-P3/4): a JSON Lines report parsed here passes unchanged

const content = await loadProductContent();
const { b3, b19 } = JSON.parse(gunzipSync(readFileSync(new URL('./fixtures/continuity211_travel.json.gz', import.meta.url))));
const rise = 'loc.rise_above_the_main_track';
const dann = 'npc.dann';
const lane = b19.start.scene.at;
const choice = "would you mind walking me to the main track when I'm done";
const frame = { choice, to:'main track', with:dann, after:'the bowl' };
const evidence = 'leaving Alaric at the rise with the road below him';
const fulfilled = 'When the bowl was drained she took it';

function play(start, turn) {
    let p;
    if (turn.playerEvents && turn.input === (turn.i === b3.turn.i ? b3.turn : b19.turn).input) {
        const state = structuredClone(start);
        for (const event of turn.playerEvents) applyEvent(state,event);
        p = { state };
    } else {
        p = playerTurnV4(start, content, turn.input, { c:true, commands:turn.commands, msg:turn.i });
    }
    if (turn.frame != null) p.state.last.outcome.auth.continuation = travelFrame(turn.frame,turn.input,start.scene.present);
    // ADAPTED MOCK (Arch-P3/4): a report given as JSON Lines text (the line contract) is read by the one parser against the
    // turn's state, as src/v4/runtime.js does; an old-contract report object goes through the adapter as before
    const lines = typeof turn.report === 'string' ? parseExtraction(turn.report, worldVocab(content.deltaVocab, p.state),
        { places:Object.keys(p.state.places), objects:Object.keys(p.state.objects), quests:Object.keys(p.state.quests) }, p.state.last.outcome.expected_keys || {}, { state:p.state, content, reply:turn.prose }) : null;
    const x = replyTurnV4(p.state, content, lines ? asParsed(lines.value) : turn.report, { msg:turn.i + 1, prose:turn.prose, ...(lines ? { invalid:lines.rejected } : {}) });
    return { p, x, state:x.state };
}
function social(change = () => {}) {
    const turn = structuredClone(b3.turn);
    const d = turn.report.deltas.find(d => d.type === 'arrive');
    turn.frame = {...frame};
    d.evidence = evidence;
    d.after = fulfilled;
    change(turn, d);
    return play(b3.start, turn);
}
// ADAPTED MOCK (Arch-P3/4): the recorded planner answers here carry the old travel_frame {choice, to, with, after} and no
// GO; the planner contract books such a chosen continuation now as a go with guide and after (src/v4/planner.js, Fachplan
// Reise/Ort/Szene §6.2 E3; plan §13.4.2: an open journey that depends on a non-party NPC). The adapted turn is the recorded
// commands plus that go, played without the recorded player events; the recorded turn and its frame stay as they were.
function guidedGo(turn, f = turn.frame) {
    const t = structuredClone(turn);
    delete t.playerEvents;
    delete t.frame;
    t.commands = [...t.commands, { seq: t.commands.length + 1, type: 'go', to: { new: f.to }, guide: f.with, after: f.after ?? null, quote: f.choice }];
    return t;
}
const moved = (x) => x.events.some(e => e.t === 'scene.moved');

// Arch-P3/4 (§13.4.1–13.4.3, §13.8): the recorded frame (no GO) plus the arrive's evidence reached the rise → the arrive and
// its evidence are gone; the recorded frame books no departure (no own step: he stays in the kitchen), while the meeting's
// memory, Dann's departure and the told rise stand; the plan's go with guide and after (ADAPTED MOCK guidedGo) arrives by default
test('B3: actual P + N and evidence on the existing X arrival recover the meeting, memory and departure', () => {
    const { p, x, state } = social();
    assert.equal(p.state.last.outcome.auth.go, null);
    assert.deepEqual(p.state.last.outcome.auth.continuation, frame, 'the recorded frame is still read');
    assert.equal(state.scene.at, b3.start.scene.at, 'the frame alone books no trip');
    assert.equal(moved(x), false);
    assert.equal(state.scene.present.includes(dann), false);
    assert.ok(x.events.some(e => e.t === 'memory.recorded' && e.d.memory.who.includes(dann) && /shook/i.test(e.d.memory.text)));
    assert.ok(state.places[rise], 'the rise is a place of the world');
    assert.ok(!x.events.some(e => e.t === 'delta.rejected' && ['no_go','scene_context'].includes(e.d.rule)));
    const turn = structuredClone(b3.turn);
    const guided = play(b3.start, guidedGo(turn, frame));
    assert.equal(guided.p.state.last.outcome.auth.go.guide, dann);
    assert.equal(guided.state.scene.at, rise, 'his own go with Dann: the default arrival');
    assert.equal(guided.state.scene.present.includes(dann), false, 'Dann went back');
    assert.ok(guided.x.events.some(e => e.t === 'memory.recorded' && e.d.memory.who.includes(dann) && /shook/i.test(e.d.memory.text)));
    assert.ok(!guided.x.events.some(e => e.t === 'delta.rejected'));
});

test('B19/20 original P/N/X: a local interruption stays at the lane, then the tollman can identify himself before the trip resumes', () => {
    const { p, x, state } = play(b19.start,b19.turn);
    assert.equal(p.state.last.outcome.auth.gos[0].mode, 'local');
    assert.equal(p.state.last.outcome.auth.pulse.open, true);
    assert.equal(state.scene.at,lane);
    assert.equal(x.events.some(e => e.t === 'scene.moved'),false);
    const tollman = state.scene.present.find(id => state.entities[id]?.descriptors?.some(t=>/apron/i.test(t)));
    assert.ok(tollman);
    const next = play(state,b19.next);
    assert.equal(next.state.entities[tollman].name,'Doss');
    assert.equal(next.state.scene.at,'loc.ashbridge.mother_wrens_house');
    assert.equal(next.state.entities[tollman].at,lane);
    assert.ok(!next.x.events.some(e => e.t === 'delta.rejected' && e.d.rule === 'scene_context'));
});

test('B3 archived X without quotes cannot by itself establish that the meal finished', () => {
    const { state,x } = play(b3.start,b3.turn);
    assert.equal(state.scene.at,b3.start.scene.at);
    // Arch-P3/4 (§13.4.3, §13.7.3): refused no_go, scene_context ×2, time_authority → the arrive and the per-line scene are
    // gone (nothing to refuse: no own step moves nobody); the report's road time is still refused
    assert.deepEqual(x.events.filter(e=>e.t==='delta.rejected').map(e=>e.d.rule),['time_authority']);
    assert.equal(moved(x),false);
    assert.equal(state.clock.minute,b3.start.clock.minute);
});

const socialNegatives = {
    'stale choice from another input': t => { t.input = 'Dann, which way is the main track?'; },
    'explicit stay even after a proposal': t => { t.input += ' No, I stay in the kitchen.'; t.frame='stay'; },
    'asking only': t => { t.input += ' I am only asking.'; t.frame='stay'; },
    'later': t => { t.input += ' Another time, actually.'; t.frame='stay'; },
    'explicit veto after a valid quoted request overrides a mistaken positive P': t => { t.input+=' I stay here.'; },
    'explicit veto after a valid quoted request (negative verb)': t => { t.input+=" I don't go."; },
    'mere NPC invitation, no choice': t => { t.input = 'I finish my meal.'; delete t.frame; },
    'direction question': t => { t.input='How do I reach the main track?'; delete t.frame; },
    'NPC declines instead of joining': t => { t.prose='Dann declined to leave his family. Alaric remained at the table.'; },
    'only a future location in dialogue': (t,d) => { t.prose='Dann said: "Alaric will reach the rise with me."'; d.evidence='Alaric will reach the rise with me'; },
    'claimed condition never happened': (t,d) => { d.after = null; },
    'real earlier event about a different subject': (t,d) => { d.after='Lia hovered at the table'; },
    'wrong scene cited as arrival': (t,d) => { d.evidence='Lia hovered at the table while Alaric ate'; },
    'condition evidenced after departure': (t,d) => { t.prose += ' The bowl was drained at dusk.'; d.after = 'The bowl was drained at dusk'; },
    'NPC moves alone': (t,d) => { t.prose += ' Dann reached the rise alone. Alaric stayed behind.'; d.evidence='Dann reached the rise alone'; },
    'different companion': (t,d) => { d.with=['npc.lia_halloran']; },
    'different destination': (t,d) => { d.at.new.name='high ridge by the marsh'; },
    'no forged involuntary relocation': (t,d) => { d.forced_by='Dann imagined Alaric at the rise'; },
    'additional arrival': (t,d) => { t.report.deltas.push({...d,seq:10}); },
};
for (const [label,change] of Object.entries(socialNegatives)) test('B3 travel boundary: '+label, () => {
    const {state,x} = social(change);
    assert.equal(state.scene.at,b3.start.scene.at);
    // Arch-P3/4 (§13.4.1, §13.4.3, §13.8): the arrive's evidence, condition, companion, destination and forced_by were checked
    // and refused (no_go/passage) → the arrive is gone: without his own step no report moves him, so nothing is refused
    assert.equal(moved(x),false);
    assert.ok(!x.events.some(e=>e.t==='delta.rejected' && ['no_go','passage'].includes(e.d.rule)));
});

// Arch-P3/4 (§13.3.3, §13.4.3, §13.8): the arrive into the storeroom (a room of the steading) reached it without a positive P
// marker → the arrive and rooms of ordinary buildings are gone: the storeroom is the steading he is in (nothing booked within a
// place, no room place), and every variant keeps him where he is; the storeroom out in the realm needs his own step
test('same unmodified arrive protocol, local room reached without a positive P marker, including non-English actions', () => {
    const room = {new:{name:'storeroom',kind:'interior',parent:b3.start.scene.at}};
    const noRoom = (state) => !Object.values(state.places).some(p=>p.name==='storeroom');
    for (const input of ["I'm right behind you.",'Ich schließe mich an.']) {
        const turn={input,frame:'local',commands:[],i:23,prose:'Alaric and Dann stood together in the storeroom.',
            report:{scene:room,expected:{},deltas:[{seq:1,type:'arrive',at:room,with:[dann],forced_by:null}]}};
        const local = play(b3.start,turn);
        assert.equal(local.state.scene.at,b3.start.scene.at,'within the steading: nothing booked');
        assert.ok(noRoom(local.state),'no room place');
        assert.ok(local.state.scene.present.includes(dann));
        // A guide's solitary arrival or a place described only in dialogue leaves the PC here.
        for (const prose of ['Dann reached the storeroom alone. Alaric stayed at the table.','Dann said, "Alaric could come with me to the storeroom."']) {
            assert.equal(play(b3.start,{...turn,prose}).state.scene.at,b3.start.scene.at);
        }
        assert.equal(play(b3.start,{...turn,frame:'stay'}).state.scene.at,b3.start.scene.at);
        for (const input of ['Where is the storeroom?','I stay here.','I refuse.','Ich bleibe hier.','I just want directions.','I am only asking, without leaving.']) {
            assert.equal(play(b3.start,{...turn,frame:undefined,input}).state.scene.at,b3.start.scene.at);
            if (!input.includes('?')) assert.equal(play(b3.start,{...turn,frame:'local',input}).state.scene.at,b3.start.scene.at);
        }
        assert.equal(play(b3.start,{...turn,prose:'Alaric studied a map of the storeroom.'}).state.scene.at,b3.start.scene.at);
        // .286 (open movement authority): the report's storeroom out in the realm, his own step's end where the story has him, stands;
        // until .285 the adapter's frame refused it ("this route requires a travel action", kept as diagnosis)
        const otherSite = {new:{name:'storeroom',kind:'site',parent:'realm.duskreach'}};
        // Arch-P3/4 (§13.4.3): the far storeroom stood as his own step's end → another area without his own step is never booked
        const far = play(b3.start,{...turn,report:{scene:otherSite,expected:{},deltas:[{seq:1,type:'arrive',at:otherSite,with:[dann]}]}});
        assert.equal(far.state.scene.at,b3.start.scene.at);
        assert.equal(moved(far.x),false);
    }
});

// Arch-Paket 2 (§13.3.3): the bunk in the drying shed is the steading itself; being carried there moves him nowhere else and
// makes no room place; Dann is with him
test('reconstructed helper 5 T40, Arch-Paket 2: an explicit request to be carried to the bunk keeps him at the steading, with Dann', () => {
    const from = b3.start.scene.at;
    for (const [input, name] of [['Would you carry me to the drying shed bunk?', 'drying shed bunk'], ['Trag mich bitte zur Liege.', 'Liege']]) {
        const room = {new:{name,kind:'interior',parent:from}};
        const turn = {input, frame:'stay', commands:[], i:23, prose:`Dann carried Alaric to the ${name}.`,
            report:{scene:room,expected:{},deltas:[{seq:1,type:'arrive',at:room,with:[dann],forced_by:null}]}};
        const reached = play(b3.start,turn).state;
        // the older campaign's kitchen keeps its node; the bunk reported in it is the steading that holds it
        // Arch-P3/4 (§13.4.3): the arrive took him to the steading node → the arrive is gone and nothing is booked within a
        // place: he stays at the kitchen node, which lies in the steading
        assert.equal(reached.scene.at,from,'the bunk is the steading he is in');
        assert.equal(reached.places[from].parent,b3.start.places[from].parent);
        assert.ok(!Object.values(reached.places).some(p=>p.name===name),'no room place');
        assert.ok(reached.scene.present.includes(dann));
        for (const prose of [`Dann said, "I can carry Alaric to the ${name}."`, `Dann went to the ${name} alone.`])
            assert.equal(play(b3.start,{...turn,prose}).state.scene.at,from);
        assert.equal(play(b3.start,{...turn,input:`${input} I stay here.`}).state.scene.at,from);
        assert.equal(play(b3.start,{...turn,report:{...turn.report,deltas:[{...turn.report.deltas[0],with:['npc.absent']}]}}).state.scene.at,from);
    }
});

test('the direct transport choice reaches the Narrator and Extractor even when the plan says stay', async () => {
    const { prepareGenerationAsync, processReplyAny, extractionRequest } = await import('../../src/v4/runtime.js');
    const n = b3.turn.i+1;
    const chat = [...structuredClone(b3.prefix),{is_user:true,mes:'Would you carry me to the drying shed bunk?',extra:{}}];
    const result = await prepareGenerationAsync(chat,content,{llm:async()=>'{"commands":[],"travel_frame":"stay"}'});
    assert.match(result.context.text,/carry it out as voluntary assistance/);
    chat.push({is_user:false,mes:'Dann carried Alaric to the drying shed bunk.',extra:{}});
    assert.ok(processReplyAny(chat,n,content).extract);
    // Arch-P3/4 (§13.4.3, §13.8): the extractor's 'Voluntary assistance:' line (it guided the arrive) → gone with the arrive;
    // the extractor reads the choice in the player's own words beside the reply (a carry within the steading books nothing)
    const req = extractionRequest(chat,n,content);
    assert.ok(req.messages.some(m=>m.content.includes('PLAYER MESSAGE') && m.content.includes('Would you carry me to the drying shed bunk?') && m.content.includes('Dann carried Alaric to the drying shed bunk.')));
    assert.ok(!req.messages.some(m=>m.content.includes('Voluntary assistance:')));
});

// Arch-P3/4 (§13.4.2, §13.4.3): the polite frame plus the arrive reached the rise → the frame is still read as his chosen
// continuation but books no trip (he stays); the plan's go with guide (ADAPTED MOCK guidedGo) arrives at the rise by default
test('unusual polite requests including German use the same bounded P intent and original arrival', () => {
    for (const input of ['Could I tag along to the main track?', 'Would you mind showing me the way to the main track in person?', 'Darf ich bis zum main track bei dir bleiben?']) {
        const f = {choice:input,to:'main track',with:dann};
        const {p,state} = social((t,d)=>{t.input=input;t.frame=f;delete d.after;});
        assert.deepEqual(p.state.last.outcome.auth.continuation,{...f,after:null},'the bounded intent');
        assert.equal(state.scene.at,b3.start.scene.at,'the frame alone books no trip');
        const turn = structuredClone(b3.turn);
        turn.input = input;
        assert.equal(play(b3.start,guidedGo(turn,f)).state.scene.at,rise,'his go with Dann: the default arrival');
    }
});

// Arch-P3/4 (§13.7.1, §13.7.2): the arrive line dropped its malformed evidence and the time line stood → the arrive (with its
// evidence) is no line of the contract any more; the report stays valid and its time line stands alone
test('a malformed optional evidence property never fails an otherwise valid report', () => {
    const vocab=worldVocab(content.deltaVocab,b3.start);
    const ids={places:Object.keys(b3.start.places),objects:Object.keys(b3.start.objects),quests:Object.keys(b3.start.quests)};
    const report={scene:'here',expected:{},deltas:[{seq:1,type:'arrive',at:b3.start.scene.at,with:null,forced_by:null,evidence:{typo:1}},{seq:2,type:'time',minutes:1}]};
    const parsed=parseExtraction(JSON.stringify(report),vocab,ids,{});
    assert.equal(parsed.valid,true,JSON.stringify(parsed.errors));
    assert.deepEqual(parsed.rejected,[]);
    assert.deepEqual(parsed.value.deltas.map(d=>d.type),['time']);
    assert.equal(parsed.value.deltas[0].minutes,1);
});

test('B3 through the host: selected P response, saved authority, X projection, active occurrence and refold', async () => {
    const { prepareGenerationAsync, processReplyAny, extractionRequest, applyExtraction } = await import('../../src/v4/runtime.js');
    const { rec, foldChat } = await import('../../src/host.js');
    const u = b3.turn.i, n=u+1;
    const chat = [...structuredClone(b3.prefix),{is_user:true,mes:b3.turn.input,extra:{}},{is_user:false,mes:b3.turn.prose,extra:{}}];
    const result=await prepareGenerationAsync(chat.slice(0,n),content,{type:'normal',llm:async req=>{
        assert.equal(req.purpose,'plan');
        return JSON.stringify({...b3.planner,travel_frame:frame});
    }});
    assert.deepEqual(rec(chat[u]).plan.travel_frame,frame);
    assert.deepEqual(foldChat(chat,n).state.last.outcome.auth.continuation,frame);
    assert.match(result.context.text,/chosen continuation/);
    assert.equal(processReplyAny(chat,n,content).extract,true);
    const req=extractionRequest(chat,n,content);
    // Arch-P3/4 (§13.4.1–13.4.3, §13.8): the extractor's 'Chosen possible continuation' line guided the arrive, whose evidence
    // took him to the rise → both are gone: the extractor reads the choice in the player's own words, the saved frame books
    // no trip, so the applied reply and its refold keep him in the kitchen, with the meeting's memory and Dann gone home
    assert.ok(req.messages.some(m=>m.content.includes('PLAYER MESSAGE') && m.content.includes(choice)));
    assert.ok(!req.messages.some(m=>m.content.includes('Chosen possible continuation')));
    const report=structuredClone(b3.turn.report);
    Object.assign(report.deltas.find(d=>d.type==='arrive'),{evidence,after:fulfilled});
    const parsed=parseExtraction(JSON.stringify(report),req.vocab,req.ids,req.expectedKeys,{sceneRequired:true,startScene:req.startScene,state:req.state,content,reply:chat[n].mes});
    assert.equal(parsed.valid,true);
    assert.equal(applyExtraction(chat,n,content,parsed,{hash:req.hash,ms:0,repaired:false,calls:[]}).applied,true);
    const refold=foldChat(JSON.parse(JSON.stringify(chat))).state;
    assert.deepEqual(refold,foldChat(chat).state);
    assert.equal(refold.scene.at,b3.start.scene.at);
    assert.equal(refold.scene.present.includes(dann),false);
    assert.ok(refold.memories.some(m=>m.who.includes(dann) && /shook/i.test(m.text)),'the meeting\'s memory');
});

// Arch-P3/4 (§13.4.3, §13.7.3; P: Dungeon gate, fee): the arrive into the room or Dungeon was refused (passage) → the arrive
// is gone; the outcome is unchanged: without his own step he enters nothing and pays nothing, also when the answer in the
// line contract claims the place itself (ADAPTED MOCK: a place line naming its id with alaric_here)
test('a narrated continuation never opens a Living Dungeon, unpaid entry or a locked ordinary room', () => {
    const copy=structuredClone(b3.start);
    const from=copy.scene.at, locked='loc.sealed_side_room';
    copy.places[locked]={id:locked,name:'side room',kind:'interior',parent:from,realm:'realm.duskreach'};
    copy.features.lock={id:'lock',at:from,name:'sealed gate',status:'active'};
    copy.links.l={id:'l',a:from,b:locked,feature:'lock'};
    for (const [to,name] of [[locked,'side room'],['loc.mossback_warrens','Mossback Warrens'],['loc.glimmerdeep_grotto','Glimmerdeep Grotto']]) {
        const input="I'd like company to "+name+'.';
        const turn={i:23,input,commands:[],frame:{choice:input,to:name,with:dann,after:null},prose:'Alaric reached '+name+' with Dann.',
            report:{scene:to,expected:{},deltas:[{seq:1,type:'arrive',at:to,with:[dann]}]}};
        const {state,x}=play(copy,turn);
        assert.equal(state.scene.at,from);
        assert.equal(moved(x),false);
        assert.equal(x.events.some(e=>e.t==='coin.spent'),false);
        const claimed=play(copy,{...turn,report:JSON.stringify({type:'place',ref:to,name,known:'here',alaric_here:true})});
        assert.equal(claimed.state.scene.at,from);
        assert.equal(moved(claimed.x),false);
        assert.equal(claimed.x.events.some(e=>e.t==='coin.spent'),false);
        assert.equal(claimed.state.entities.pc.sheet.gold,copy.entities.pc.sheet.gold);
    }
});

// Arch-P3/4 (§13.3.3, §13.4.2, §13.4.3, §13.8): with the named condition fulfilled the arrive reached the storeroom, every
// other frame, prose or report kept him → the arrive with its after/evidence chronology is gone and the storeroom is a room
// of the steading (no room place, nothing booked within a place): every variant keeps him where he is; the named condition
// is still required where the hold is read (travelFrame: only the fulfilled prerequisite releases it)
test('an explicit hold until the ferry returns requires the named condition and its actual fulfillment', () => {
    const room={new:{name:'storeroom',kind:'interior',parent:b3.start.scene.at}};
    const input='I stay here until the ferry returns. Then Dann can walk me to the storeroom.';
    const after='The ferry returned to the landing';
    const evidence='Alaric reached the storeroom with Dann';
    const frame={choice:'Dann can walk me to the storeroom',to:'storeroom',with:dann,after:'the ferry'};
    const turn={i:23,commands:[],input,frame,prose:after+'. '+evidence+'.',
        report:{scene:room,expected:{},deltas:[{seq:1,type:'arrive',at:room,with:[dann],after,evidence}]}};
    const held=play(b3.start,turn);
    assert.deepEqual(held.p.state.last.outcome.auth.continuation,frame,'the named condition releases the hold');
    assert.equal(held.state.scene.at,b3.start.scene.at,'the storeroom is the steading he is in');
    assert.ok(!Object.values(held.state.places).some(p=>p.name==='storeroom'),'no room place');
    for(const alternate of ['local',undefined,{...frame,after:'the storeroom'},{...frame,after:null}]) {
        const r=play(b3.start,{...turn,frame:alternate});
        assert.notDeepEqual(r.p.state.last.outcome.auth.continuation,frame,'without the named condition the hold stands');
        assert.equal(r.state.scene.at,b3.start.scene.at);
    }
    assert.equal(play(b3.start,{...turn,prose:'The ferry had not returned to the landing. '+evidence+'.'}).state.scene.at,b3.start.scene.at);
    assert.equal(play(b3.start,{...turn,report:{...turn.report,deltas:[{seq:1,type:'arrive',at:room,with:[dann],evidence}]}}).state.scene.at,b3.start.scene.at);
});
