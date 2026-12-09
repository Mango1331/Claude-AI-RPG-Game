import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {engineAt, normalizeEvent, goldEngine} from '../../tools/replay/replay.mjs';
import {recording} from '../../tools/gold/convert.mjs';
import {actionPrefix} from '../../src/action_input.js';
import {toJsonLines} from '../../tools/extract_adapter.mjs';

const root = fileURLToPath(new URL('../../',import.meta.url));
const {host,runtime,content} = await engineAt(root);
// Paket 1C: the archived chain is historical (never rewritten, tools/gold/convert.mjs refuses it); an engine of gold
// reads it value-equally adapted on load, as the replay check reads its corpus (replay.mjs loadRun)
const archived = JSON.parse(gunzipSync(fs.readFileSync(new URL('./location/user17.json.gz',import.meta.url))));
const fixture = goldEngine(content) ? recording(archived) : archived;
const dungeon = 'loc.old_crown_catacombs';
const gateReport = JSON.parse(fixture.answers[18][0].content);
const roadside = 'loc.roadside_west_of_alderwatch';
const estate = {new:{name:'Roadside shrine-chapel by the ford road',kind:'site',parent:'realm.valedorn_crown'}};

test('User16: both sides of the observed doorway, the original scouts, Guild recall and revision',()=>{
    execFileSync(process.execPath,[root+'tools/replay/user16_scene.mjs'],{stdio:'pipe'});
});

// .287 (QUEST-06): the day's board is asked where the engine asks for it (on his way to the hall, before the reading the
// run recorded it at): the run's board answers in their order, for whichever message asks
const BOARDS = Object.keys(fixture.answers).sort((a, b) => a - b).flatMap((k) => (fixture.answers[k] || []).filter((a) => /^board/.test(a.purpose)));
async function run(prefix, index, replies, delay = 0, boards = []) {
    const msg = structuredClone(fixture.messages[index]);
    const saved = host.rec(msg);
    delete msg.extra.avereth;
    const chat = [...prefix,msg];
    if (msg.extra.avereth_action_input) msg.extra.avereth_action_input.base_revision = actionPrefix(chat,index);
    const asked = [];
    let next = 0;
    // ADAPTED MOCK (Arch-P5): the recorded extractor answers of the old envelope are played as JSON Lines
    // (tools/extract_adapter.mjs), and the one emergency retry answers in the place of a recorded repair (§13.7.4)
    const role = (p) => String(p).replace(/_(?:repair|recovery|emergency)$/, '');
    const llm = async ({purpose}) => {
        const entry = /^board/.test(purpose) && boards.length ? boards.shift() : replies[next++];
        asked.push(purpose);
        assert.equal(role(entry?.purpose),role(purpose),'unexpected request at M'+index);
        if (delay) await new Promise(resolve=>setTimeout(resolve,delay));
        return role(purpose)==='extract' && typeof entry.content==='string' ? toJsonLines(entry.content) : entry.content;
    };
    if (saved?.input_hash || saved?.extraction) {
        if (msg.is_user) {
            if (msg.is_system && saved.command) msg.is_system = false;
            await runtime.prepareGenerationAsync(chat,content,{type:'normal',llm});
        } else {
            assert.ok(runtime.processReplyAny(chat,index,content,{}).extract);
            await runtime.runExtraction(chat,index,content,llm);
        }
    }
    assert.ok(next<=replies.length,'unmatched model request at M'+index);
    const folded = host.foldChat(chat);
    assert.deepEqual(folded.errors,[]);
    return {chat,state:folded.state,asked,events:host.rec(msg)?.events || []};
}

test('User17: interrupted journey, the same gate, the closed threshold and actual entry',async()=>{
    let chat = [structuredClone(fixture.messages[0])];
    const boards = [...BOARDS];
    for (let i=1;i<fixture.messages.length;i++) {
        const replies = (fixture.answers[i] || []).filter((a) => !/^board/.test(a.purpose));
        // The archived M20 references a phantom parent that a corrected M18 never created.
        // Supply the current contract's answer for the original prose stopping BEFORE the closed door. Arch-P5 (§13.4.1,
        // §13.7): in the JSON Lines contract that is the report's halt of his way down (one answer, no repair round; until
        // Arch-P4 a repair with arrived false at the gate)
        if (i===20) replies.splice(0,replies.length,{purpose:'extract',content:[{type:'halt',step:1},{type:'answer',step:'1'}].map(l=>JSON.stringify(l)).join('\n')});
        const result=await run(chat,i,replies,0,boards);
        if (i===5) assert.deepEqual(result.asked,['plan','board'],'.287: the board of the day on his way to the hall');
        if (i===11) assert.deepEqual(result.asked,['plan'],'.287: the reading asks no generator');
        chat=result.chat;
        const {state,events}=result;
        if (i===16) {
            // Arch-P5 (§13.4.1; adapter: arrived false beside a new place is the old form of a halt): he stopped on the way,
            // at the engine's point on the realm road (until Arch-P3 the new place "roadside west of Alderwatch")
            assert.notEqual(state.scene.at,dungeon);
            assert.equal(state.scene.approaching,dungeon);
        }
        if (i===18 || i===20) {
            assert.equal(state.scene.at,dungeon);
            // P (Dungeonstruktur): the story's chapel stair and vault make no part of the Dungeon and no way into one. Arch-P5
            // (§13.8, gate check removed): the chapel ruin the report tells beside the gate is no longer bound to the gate by
            // its names (until Arch-P3/4 gate_alias); it may stand as a told place of its own
            assert(!Object.keys(state.places).some(id=>id.startsWith(dungeon+'.')),'M'+i+': '+Object.keys(state.places).filter(id=>id.startsWith(dungeon+'.')).join(','));
            assert(!Object.values(state.links || {}).some(l=>l.a.startsWith(dungeon+'.') || l.b.startsWith(dungeon+'.')));
        }
        if (i===18) {
            assert.deepEqual(result.asked,['extract']);
            assert(state.scene.present.includes('npc.ossler'));
            assert(state.entities['npc.ossler']);
            const repeated=await run(JSON.parse(JSON.stringify(chat.slice(0,-1))),i,replies,35);
            assert.deepEqual(repeated.events.map(normalizeEvent),events.map(normalizeEvent));
            assert.deepEqual(repeated.state,state);
            const initialNo = structuredClone(gateReport);
            initialNo.expected[1].arrived = false;
            const alternate = await run(chat.slice(0,-1),i,[{purpose:'extract',content:JSON.stringify(initialNo)}]);
            // Arch-P5 (§13.4.1): "not arrived" beside the chapel he reached is the report's halt – he is on the way to the
            // catacombs, not inside them (until Arch-P3/4 the chapel was the gate by its names, he stood at the gate)
            assert.notEqual(alternate.state.scene.at,dungeon);
            assert.equal(alternate.state.scene.approaching,dungeon);
            assert(alternate.state.scene.present.includes('npc.ossler'));
            assert(!alternate.state.dungeons[dungeon].run?.floors?.[1]?.slots?.[0]?.entities?.length);
            assert(!Object.keys(alternate.state.places).some(id=>id.startsWith(dungeon+'.')));
        }
        if (i===22) {
            assert.equal(state.scene.at,dungeon+'.l1_s1');
            assert.equal(state.places[state.scene.at].parent,dungeon);
            assert.equal(state.places[state.scene.at].section,1);
            const first=state.dungeons[dungeon].run.floors[1].slots[0];
            assert(first.entities.length>0 && first.entities.every(id=>state.scene.present.includes(id)));
            assert.equal(JSON.stringify(host.foldChat(JSON.parse(JSON.stringify(chat))).state),JSON.stringify(state));
        }
    }
});


// Arch-P5 (Einzelabgleich der Replay-Testklasse): the two synthetic checks below wrote the old extractor envelope (`arrive`
// with `expected.arrived`). ADAPTED MOCK: they give the same answers as JSON Lines (tools/extract_adapter.mjs) to the one
// parser, as the extension does. Kept (P, Dungeonstruktur und -zugang, Fachplan §13.1, §13.4.2): a gate fee, a full Dungeon
// or a missing membership lets nothing of the inside be booked (no part, no section, no coin); his own entry books the first
// part with its encounter. Changed by the plan (C, §13.4.1, §13.4.2, §13.8): his way to the Dungeon arrives at its gate by
// default; a reply that tells him inside although he chose only to go there is no entry (the entry is his own step). Removed
// (B, §13.8 arrival evidence and refused arrivals): the arrival-evidence issue ("corresponding arrive"), the refusal
// correction "he did not go in" and the local approach to a standpoint at the gate (no local GO to micro places).
async function linesWorld(s,answer,prose='Alaric reaches the reported stop.') {
    const {applyWorld}=await import('../../src/v4/world.js');
    const {parseExtraction}=await import('../../src/v4/extract.js');
    const {extractorCatalog}=await import('../../src/v4/catalog.js');
    const {toJsonLines}=await import('../../tools/extract_adapter.mjs');
    const parsed=parseExtraction(typeof answer==='string' ? answer : toJsonLines(JSON.stringify(answer)),content.deltaVocab,extractorCatalog(s,content),{1:'go'},{sceneRequired:true,state:s,content,reply:prose});
    return {...applyWorld(s,content,parsed.value,{prose}),parsed};
}

test('a local stop before crossing and a direct entry from the original roadside use different authorities',async()=>{
    const {resolveCommands}=await import('../../src/v4/commands.js');
    const {applyEvent}=await import('../../src/state.js');
    function choose(s,text,to) {
        const ctx=resolveCommands(s,content,[{type:'go',seq:1,to,quote:text}],e=>applyEvent(s,e),{c:true,text,msg:17});
        s.last.outcome={kind:'v4',...ctx};
        return ctx;
    }
    const world=(s,arrived,at)=>linesWorld(s,{expected:{1:{arrived}},deltas:[{type:'arrive',seq:1,at}]});
    const room={new:{kind:'interior',parent:dungeon,name:'The first burial hall'}};
    const road=host.foldChat(fixture.messages.slice(0,17)).state;
    for (const restriction of ['fee','full','unregistered',null]) {
        const s=structuredClone(road);
        if(restriction==='fee') { s.quests={}; s.dungeons[dungeon].gate.fee_gold=20; }
        if(restriction==='full') s.dungeons[dungeon].capacity=0;
        if(restriction==='unregistered') { s.guild.membership=null; s.dungeons[dungeon].gate.requires='guild'; }
        const c=choose(s,'I enter the dungeon',dungeon);
        const r=await world(s,true,room);
        assert.deepEqual(r.parsed.rejected,[]);
        if(restriction) {
            assert.equal(c.auth.go.relation,'approach');
            assert.equal(c.auth.go.enter.gate,true);
            assert.equal(r.state.scene.at,dungeon);
            assert(!Object.keys(r.state.places).some(p=>p.startsWith(dungeon+'.')));
            assert(!r.events.some(e=>['dungeon.part','coin.changed'].includes(e.t)));
        } else {
            assert.equal(r.state.scene.at,dungeon+'.l1_s1');
            assert(r.state.dungeons[dungeon].run.floors[1].slots[0].entities.length);
        }
    }
    const s=structuredClone(road);
    choose(s,'I travel to the catacombs',dungeon);
    const sectionId=dungeon+'.l1_s1';
    const physical={expected:{1:{arrived:true}},deltas:[{type:'arrive',seq:1,at:sectionId}]};
    for (const barrier of ['unpaid','full',null]) {
        const blocked=structuredClone(s);
        if (barrier==='unpaid') { blocked.quests={}; blocked.dungeons[dungeon].gate.fee_gold=20; }
        else if (barrier==='full') blocked.dungeons[dungeon].capacity=0;
        const stopped=await world(blocked,true,sectionId);
        assert.deepEqual(stopped.parsed.rejected,[]);
        assert.deepEqual(stopped.parsed.issues,[]);
        // he reached the gate; going in is his own next step, with or without a barrier
        assert(!stopped.state.places[sectionId]);
        assert.equal(stopped.state.scene.at,dungeon);
        assert(!stopped.events.some(e=>['dungeon.part','coin.changed'].includes(e.t)));
    }
    choose(s,'I go to the catacombs entrance',dungeon);
    const atGate=(await world(s,true,dungeon)).state;
    assert.equal(atGate.scene.at,dungeon);
    const local=choose(atGate,'I head down the steps to the door',{scene:'the door'});
    assert(!(local.events||[]).some(e=>['dungeon.part','coin.changed','scene.moved'].includes(e.t)));
    assert.equal(atGate.scene.at,dungeon);
});

test('a different wayside shrine can be a real halt, including after a corrected objective receipt (.286 also beside the uncorrected one)',async()=>{
    const state=host.foldChat(fixture.messages.slice(0,18)).state;
    const prose='Alaric stopped there to drink. The catacombs were still a good way off.';
    for (const open of [false,true]) {
        state.last.outcome.auth.pulse.open=open;
        // the receipt's slip without a halt (arrived at the catacombs): the default arrival stands (§13.4.1, a V error the
        // next turn or a swipe corrects); nothing of the Dungeon's inside is booked
        const slip=await linesWorld(state,{expected:{1:{arrived:true}},deltas:[{seq:1,type:'arrive',at:estate,evidence:'Alaric stopped there to drink'}]},prose);
        assert.deepEqual(slip.parsed.issues,[]);
        assert.equal(slip.state.scene.at,dungeon);
        assert(!Object.values(slip.state.places).some(p=>p.section));
        // the report's halt, with and without the shrine he stopped at: he is on the way to the catacombs, not there; the
        // shrine line may tell a place (D), but his stop is the engine's point on the realm road (§13.4.1, §13.4.3)
        for (const lines of [[{type:'halt',step:1}],[{type:'halt',step:1},{type:'place',name:estate.new.name,kind:'site',known:'here',alaric_here:true}]]) {
            const halt=(await linesWorld(state,lines.map(l=>JSON.stringify(l)).join('\n'),prose)).state;
            assert.notEqual(halt.scene.at,dungeon);
            assert.equal(halt.scene.approaching,dungeon);
            assert.notEqual(halt.places[halt.scene.at]?.name,estate.new.name);
            assert(!Object.values(halt.places).some(p=>p.section));
        }
    }
});
