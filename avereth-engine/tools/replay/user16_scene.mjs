// Offline product replay. Pass the User16 run directory from main, then optional output chat path.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {gunzipSync} from 'node:zlib';
import {engineAt, goldEngine} from './replay.mjs';
import {recording} from '../gold/convert.mjs';
import {statusOf} from '../../src/knowledge.js';
import {actionPrefix} from '../../src/action_input.js';
import {toJsonLines} from '../extract_adapter.mjs';

const [archive, output] = process.argv.slice(2);
const {host, runtime, content} = await engineAt(fileURLToPath(new URL('../../',import.meta.url)));
// ADAPTED N10-02 (ENT-444): the recorded run was played under Initiative floor(1.5 × AGI). Under floor(AGI + PER × 0.5)
// Alaric (AGI 7, PER 5) ties with the goblin lookouts at 9 instead of leading at 10; the tie takes its pick from the dice, his
// Flame Lance then rolls 0.94 instead of 0.97 (61 of 63 HP) and the lookout he killed lives. The replay keeps the rule the run
// was played with; the doorway, presence and recall it tests do not depend on it.
content.rules.derived.init = {...content.rules.derived.init, agi_factor: 1.5, per_factor: 0};
const fixture = !archive && JSON.parse(gunzipSync(fs.readFileSync(new URL('../../tests/replay/location/user16.json.gz',import.meta.url))));
const recorded = fixture || {
    messages: fs.readFileSync(resolve(archive, 'originals/chat.jsonl'), 'utf8').trim().split('\n').slice(1).map(JSON.parse),
    answers: JSON.parse(execFileSync('python3', [resolve(archive, 'pruefung/st_antworten.py')], {encoding:'utf8'})),
};
// Paket 1C: the recorded run is historical (never rewritten); an engine of gold reads it value-equally adapted on load,
// messages and answers together, as the replay check reads its corpus (replay.mjs loadRun)
const {messages: original, answers} = goldEngine(content) ? recording(recorded) : recorded;
const chat = structuredClone(original);
const state = () => host.foldChat(chat).state;
const events = i => host.rec(chat[i]).events;
const anchored = (d, at) => ({...d, scene:at});

function adapted(i, raw, at) {
    if (i === 15) return {commands:[]};
    const hall = 'loc.ashbridge.guild_hall';
    if (i === 20) {
        const request = raw.deltas.find(d => d.kind === 'promise');
        Object.assign(request,{kind:'request',who:['npc.dammar'],recall_at:hall});
        raw.deltas.find(d => d.kind === 'mystery').recall_at = 'loc.mossback_warrens';
    }
    if (i === 22) {
        const promise = raw.deltas.find(d => d.kind === 'promise' && !d.id);
        promise.text = 'Dammar accepted a good word with the Guild clerk if his information proves true. Alaric made no promise of forage rights.';
        promise.recall_at = hall;
        // Even an incomplete literal excerpt must not drop limits elsewhere in the same decision.
        promise.player_words = 'i can put a word in for you';
        raw.deltas.push({seq:9,type:'thread',id:'thread.t10.2',kind:'request',status:'resolved',who:['npc.dammar'],
            text:'Dammar’s original request for forage rights',resolution:'He accepted the narrower conditional offer of a good word.'});
    }
    if (i === 35 || i === 37) {
        const go = raw.commands[0];
        return {commands:[{...go, to:{scene:i === 35 ? 'the other voices' : 'the goblins'}}]};
    }
    if (i === 36 || i === 38) {
        // Arch-P5 (category B): the answer's standpoint ({1: {standpoint}}) is removed – a step within the place he is in is no
        // way and its told standpoint no place (§13.3.3); the observations stay (ADAPTED MOCK: played as JSON Lines below)
        const observations = raw.deltas.filter(d => d.type === 'thread' && (i === 36 || !d.id));
        if (i === 38) {
            observations[0].text = 'Alaric overheard two goblins speaking of a rusted chain, Tolmag and new arrivals. The captive itself was out of sight.';
            observations.push({type:'thread',id:null,kind:'sign',status:'open',who:[],
                text:'From outside the doorway Alaric saw two goblins at a crate near the bend, one with a crooked knife and one with a stone maul.'});
        }
        if (i === 38) observations.push({type:'creature.new',ref:'lookouts',species:'goblin',anchor:'goblin',count:2,
            present:true,band:'SHORT',population:'independent',life_stage:'adult',
            across:'on a flattened crate, sat the two goblins',desc:['a crooked knife stuck in its belt','a stone maul between its feet']});
        return {scene:at, expected:{}, deltas:observations.map((d,n) => anchored({...d, seq:n+1},at))};
    }
    return raw;
}
const counts = {};
// .287 (QUEST-06): the day's board is asked where the engine asks for it (on his way to the hall, before the reading the
// run recorded it at): the run's board answers in their order, for whichever message asks
const boards = Object.keys(answers).sort((a, b) => a - b).flatMap((k) => (answers[k] || []).filter((a) => /^board/.test(a.purpose)));
const boardAt = {};
for (let i = 1; i < chat.length; i++) {
    const rec = host.rec(original[i]);
    if (!rec?.input_hash && !rec?.extraction) continue;
    const prefix = chat.slice(0,i+1);
    const current = chat[i];
    delete current.extra.avereth;
    if (current.extra.avereth_action_input) current.extra.avereth_action_input.base_revision = actionPrefix(prefix,i);
    const at = host.foldChat(prefix.slice(0,-1)).state.scene.at;
    const queue = structuredClone(answers[i] || []).filter((a) => !/^board/.test(a.purpose));
    // ADAPTED MOCK (Arch-P5): an extractor answer of the old envelope is played as JSON Lines (../extract_adapter.mjs), and
    // the one emergency retry answers in the place of a recorded repair (§13.7.4); the recording stays unchanged
    const role = (p) => String(p).replace(/_(?:repair|recovery|emergency)$/, '');
    const lines = (p, text) => role(p) === 'extract' ? toJsonLines(text) : text;
    const llm = async ({purpose}) => {
        const entry = /^board/.test(purpose) && boards.length ? boards.shift() : queue.shift();
        if (/^board/.test(purpose)) boardAt[i] = (boardAt[i] || 0) + 1;
        assert.equal(role(entry?.purpose), role(purpose), 'unexpected mock call at M'+i);
        counts[purpose] = (counts[purpose] || 0) + 1;
        if (![15,20,22,35,36,37,38].includes(i)) return lines(purpose, entry.content);
        const raw = JSON.parse(entry.content);
        return lines(purpose, JSON.stringify(adapted(i,raw,at)));
    };
    if (current.is_user) {
        if (current.is_system && rec.command) current.is_system = false;
        await runtime.prepareGenerationAsync(prefix, content,{type:'normal',llm});
    } else {
        assert.ok(runtime.processReplyAny(prefix,i,content,{}).extract, 'X expected M'+i);
        await runtime.runExtraction(prefix,i,content,llm);
        assert.equal(host.rec(current).extraction.status, 'applied', 'extraction M'+i+': '+JSON.stringify(host.rec(current).extraction));
    }
    if (i === 28 && queue.length) assert.deepEqual(queue.map(r=>r.purpose),['extract_repair']);
    else assert.equal(queue.length,0,'unused mock at M'+i);
    if (i === 15) assert(!events(i).some(e=>e.t === 'check.recorded'));
    if (i === 28) assert(events(i).some(e=>e.t === 'entity.created' && e.d.entity?.kind === 'creature') || host.foldChat(prefix).state.scene.present.some(id=>id.includes('goblin')));
    if ([36,38].includes(i)) {
        const next = host.foldChat(prefix).state;
        // Arch-P5 (category C): M28's report (arrived false beside the arrive at the new east fold) is the halt line now: a halt
        // leaves him on the realm road, the east fold told there (was: at the east fold)
        assert.equal(next.scene.at,'realm.duskreach',next.scene.at);
        // Arch-P5 (category B): the local standpoint (scene.focus) of M36/M38 – standpoints removed (§13.3.3)
        assert(events(i).some(e=>e.t === 'thread.set'));
        assert(!next.encounter);
        const visible = next.scene.present.filter(id=>next.entities[id]?.sight_at);
        assert.equal(visible.length,i === 38 ? 2 : 0,JSON.stringify(events(i)));
        if (i === 38) assert(events(i).some(e=>e.t === 'check.recorded'));
    }
}
assert.deepEqual(host.foldChat(chat).errors,[]);
assert.deepEqual(Object.keys(boardAt), ['5'], '.287: the board of the day on his way to the hall (M5), none at the reading (M11)');
console.log({counts,at:state().scene.at,standpoint:state().scene.focus});
if (output) fs.writeFileSync(output, JSON.stringify(chat));

async function branch(prefix, text, commands, prose, extract) {
    const run = structuredClone(prefix);
    const respond = (role, value) => async req => {
        assert.equal(req.purpose,role);
        // ADAPTED MOCK – Arch-P5 (category D): an extractor answer of the old envelope is played as JSON Lines
        // (../extract_adapter.mjs toJsonLines); the planner's answer stays as it is
        return role === 'extract' ? toJsonLines(JSON.stringify(value)) : JSON.stringify(value);
    };
    run.push({is_user:true,mes:text,extra:{}});
    const step = await runtime.prepareGenerationAsync(run,content,{settings:{budget:1400,rulesBudget:800,recentTurns:4,engineLore:false},llm:respond('plan',{commands})});
    if (prose) {
        assert.equal(step.action,'context',text);
        run.push({is_user:false,mes:prose,extra:{}});
        const i = run.length-1;
        runtime.processReplyAny(run,i,content,{});
        await runtime.runExtraction(run,i,content,respond('extract',extract));
        assert.equal(host.rec(run[i]).extraction.status,'applied');
    }
    const {state:next,errors} = host.foldChat(run);
    assert.deepEqual(errors,[]);
    return {run,next,events:host.rec(run.at(-1)).events,step};
}
const current = state();
assert.equal(current.threads['thread.t10.2'].kind,'request');
assert.equal(current.threads['thread.t10.2'].status,'resolved');
assert.match(current.threads['thread.t10.2'].text,/row about the mushroom beds$/);
assert.equal(current.threads['thread.t11.1'].player_words, original[21].mes);
assert.equal(current.threads['thread.t10.1'].status,'open');
assert.equal(current.threads['thread.t9.2'].status,'open');
const outside = current.scene.at;
const dungeon = 'loc.mossback_warrens';
const go = (to,quote,other={}) => [{seq:1,type:'go',to,quote,...other}];
// Arch-P5 (category B): listening kept his standpoint (scene.focus) – standpoints removed (§13.3.3); the turn still runs
await branch(chat,'I stay here and listen.',[],'Another laugh echoes from below.',
    {scene:'here',expected:{},deltas:[]});
const withdraw = 'I back away to the slab.';
const movement = 'Alaric steps back into the shadow of the slab.';
// ADAPTED MOCK – Arch-P5 (category D): the old answer told only the removed standpoint ({1: {standpoint}}), which converted
// became an answer to a step the planner did not ask (a step within the place he is in is no way): refused as schema with the
// emergency retry; in JSON Lines the report of such a reply is the explicit nothing (§13.7.1)
const away = await branch(chat,withdraw,go({scene:'the slab'},withdraw),movement,{type:'nothing'});
// Arch-P5 (category B): his backing away to the slab set the told standpoint (scene.focus) – micro places and standpoints removed
const enter = 'I step inside the passage.';
const entry = 'Alaric steps through the doorway and enters the first tunnel of the Mossback Warrens.';
const room = {new:{name:'First tunnel',kind:'interior',parent:dungeon}};
// Arch-P5 (category C): M28's report is the halt now (above): he stopped out on the realm road, and the Warrens' doorstep the
// recording had him at (the east fold below the hill) is known by that report, not reached (§13.4.1). The Dungeon branches
// below start at the Warrens as the recording's did: first his own way there (a known place: the default arrival at its gate),
// then the steps of the branch – from the gate his step inside is his entry (Dungeon access unchanged)
const toGate = async (prefix) => {
    const walk = 'I walk up to the mouth of the Mossback Warrens.';
    const at = await branch(prefix,walk,go(dungeon,walk),'Alaric walks up to the mouth of the Mossback Warrens.',{type:'nothing'});
    assert.equal(at.next.scene.at,dungeon,'at the gate');
    return at.run;
};
// Repeat the approach and entry with neutral spatial descriptions. Neither the
// previous focus nor X's fresh standpoint contains an entrance keyword.
for (const explicitRef of [false,true]) {
    const prefix=await toGate(structuredClone(chat.slice(0,37)));
    // Arch-P5 (category B): the prefix's standpoint (its scene.focus event rewritten to 'in the shadow of the slab') – M36 sets no
    // standpoint any more (§13.3.3)
    const slot=current.dungeons[dungeon].run.floors[1].slots[0];
    const standpoint='Alaric crouched beside the blackened stone';
    const across='Two goblins sat at a crate beyond the stone';
    const sight={seq:1,type:'creature.new',ref:explicitRef ? slot.ref : 'lookouts',species:'goblin',anchor:slot.anchor,
        count:2,desc:['a crooked knife','a stone maul'],present:true,band:'SHORT',population:'independent',across,life_stage:'adult'};
    const step=await branch(prefix,original[37].mes,adapted(37,JSON.parse(answers[37][0].content)).commands,
        standpoint+'. '+across+', one holding a crooked knife and one holding a stone maul.',
        // Arch-P5 (category B): the approach answered with its standpoint ({1: {standpoint}}) – removed; the sight stays
        {expected:{},deltas:[sight]});
    const seen=step.next.dungeons[dungeon].run.floors[1].slots[0].entities;
    // Arch-P5 (category C): from its gate (the premise above) a sighting across the threshold that names no identifiable individual
    // of the entrance encounter is refused (dungeon_sight, Arch-Pakete 3/4) – no creature is booked outside (was: the two seen bound
    // to the slot from the east fold); the P content stays: entering books the entrance encounter once, its individuals are the
    // slot's own and nobody is made twice
    assert.equal(seen.length,0,'wordless threshold: '+sight.ref);
    assert(step.events.some(e=>e.t==='delta.rejected' && e.d.rule==='dungeon_sight'));
    const inside=await branch(step.run,enter,go(dungeon,enter),entry,{scene:room,expected:{1:{arrived:true}},deltas:[
        {seq:1,type:'arrive',at:room,evidence:entry,with:null}]});
    const slotNow=inside.next.dungeons[dungeon].run.floors[1].slots[0].entities;
    assert.equal(slotNow.length,slot.count);
    assert.deepEqual(inside.next.scene.present.filter(id=>id!=='pc').sort(),[...slotNow].sort());
    assert.equal(inside.events.filter(e=>e.t==='entity.created' && e.d.entity.kind==='creature').length,slot.count);
}
const crossed = await branch(await toGate(chat),enter,go(dungeon,enter),entry,{scene:room,expected:{1:{arrived:true,at:room,with:null,met:null}},deltas:[
    {seq:1,type:'arrive',at:room,evidence:entry,with:null}]});
assert.notEqual(crossed.next.scene.at,outside,JSON.stringify(crossed.events));
assert(!crossed.next.scene.focus && crossed.next.dungeons[dungeon]);
// A planner can select the exterior waypoint instead of the dungeon named by the player.
const namedEntry = 'I enter the Mossback Warrens down the tunnel steps.';
const via = await branch(chat,namedEntry,go(outside,namedEntry),entry,{scene:room,expected:{1:{arrived:true,at:room,with:null,met:null}},deltas:[
    {seq:1,type:'arrive',at:room,evidence:entry,with:null}]});
assert.equal(via.next.scene.at,crossed.next.scene.at);
const more = 'I follow the passage around the bend.';
const around = {new:{name:'Bend beyond the adit',kind:'interior',parent:dungeon}};
const nextRoom = 'Alaric walks around the bend and enters the next passage.';
const first = crossed.next.dungeons[dungeon].run.floors[1].slots[0];
const second = crossed.next.dungeons[dungeon].run.floors[1].slots[1];
const population = {type:'creature.new',seq:2,ref:second.ref,species:second.species,count:second.count,anchor:second.anchor,
    desc:[],present:true,band:'SHORT',scene:around};
const further = await branch(crossed.run,more,go({new:'the passage around the bend'},more),nextRoom+` Ahead stand ${second.count} ${second.species}.`,
    {scene:around,expected:{1:{arrived:true,at:around,with:null,met:null}},deltas:[{seq:1,type:'arrive',at:around,evidence:nextRoom,with:null},population]});
const scouts = further.next.dungeons[dungeon].run.floors[1].slots[0];
assert.equal(crossed.next.scene.at,dungeon+'.l1_s1');
assert.equal(further.next.scene.at,dungeon+'.l1_s2');
assert.deepEqual(scouts.levels,[3,4]);
assert.equal(scouts.entities.length,first.count);
assert.deepEqual(crossed.next.scene.present.filter(id => id !== 'pc').sort(),[...scouts.entities].sort());
assert.deepEqual(further.next.scene.present.filter(id => id !== 'pc').sort(),[...further.next.dungeons[dungeon].run.floors[1].slots[1].entities].sort());
assert.equal(further.events.filter(e => e.t === 'dungeon.slot').length,1);
assert.match(current.threads['thread.t16.2'].text,/crooked knife.*stone maul/);
const attack = 'I cast Flame Lance at the goblin with the knife.';
const visible = current.dungeons[dungeon].run.floors[1].slots[0].entities;
assert.deepEqual(scouts.entities,visible);
assert.match(current.entities[visible[0]].descriptors.join(' '),/crooked knife/);
// Arch-P5 (category B): backing away to the slab (a micro place, §13.3.3) took him out of the lookouts' sight; a step within the
// place he is in changes no presence now (presence follows the narration): the lookout seen across stays with him
const targeted = await branch(chat,attack,[{seq:1,type:'use_skill',skill:'mage.flame_lance',target:visible[0],quote:attack}]);
const strike = targeted.next.last.outcome.records.find(r=>r.target===visible[0]);
assert(strike.strikes[0].hp_after < strike.strikes[0].hp_before && strike.cost.before > strike.cost.after);
assert.equal(statusOf(targeted.next,visible[0]),'dead');
const afterKill = await branch(targeted.run,enter,go(dungeon,enter),entry,{scene:room,expected:{1:{arrived:true,at:room,with:null,met:null}},deltas:[{seq:1,type:'arrive',at:room,evidence:entry,with:null}]});
const survivors = await branch(afterKill.run,more,go({new:'the passage around the bend'},more),nextRoom,
    {scene:around,expected:{1:{arrived:true,at:around,with:null,met:null}},deltas:[{seq:1,type:'arrive',at:around,evidence:nextRoom,with:null}]});
assert.deepEqual(survivors.next.dungeons[dungeon].run.floors[1].slots[0].entities,visible);
assert.equal(survivors.next.entities[visible[1]].level,4);
assert.equal(statusOf(survivors.next,visible[0]),'dead');
assert(!afterKill.events.some(e=>e.t==='entity.created' && visible.includes(e.d.entity.id)));
assert(!survivors.events.some(e=>['coin.changed','xp.gained'].includes(e.t)));
const shield = await branch(chat,'I watch the lookout.',[],'The lookout ducks behind a thick stone pillar.',
    {scene:outside,expected:{},deltas:[{seq:1,type:'position',who:visible[0],band:'SHORT',cover:'full',scope:null,cluster:null,evidence:'The lookout ducks behind a thick stone pillar'}]});
assert.equal(shield.next.scene.positions[visible[0]].cover,'full');
const blocked = await branch(shield.run,attack,[{seq:1,type:'use_skill',skill:'mage.flame_lance',target:visible[0],quote:attack}]);
assert(!blocked.next.last.outcome.records?.some(r=>r.strikes?.length));
assert.equal(statusOf(blocked.next,visible[0]),'alive');
assert.deepEqual(host.foldChat(JSON.parse(JSON.stringify(targeted.run))).state,targeted.next);
assert.deepEqual(host.foldChat(targeted.run.slice(0,chat.length)).state,current);
assert(!host.foldChat(chat.slice(0,38)).state.entities[visible[0]]);
assert.equal(targeted.next.scene.at,outside);
const hide = 'I sneak up to the slab under the lookout.';
const sneak = 'Alaric crouches behind the slab at the foot of the hill.';
// ADAPTED MOCK – Arch-P5 (category D): the old answer told only the removed standpoint ({1: {standpoint}}), an answer to a step
// the planner did not ask (a step within the place he is in): refused as schema with the emergency retry; in JSON Lines the
// report of such a reply is the explicit nothing (§13.7.1)
const close = await branch(chat.slice(0,29),hide,go({scene:'the slab'},hide,{manner:{kind:'stealth',scope:'action'}}),sneak,
    {type:'nothing'});
assert(close.events.some(e=>e.t==='check.recorded'),JSON.stringify(close.events));
// A bad global attribution cannot invalidate separately grounded observations at the observer's real site.
const mixed = await branch(chat,withdraw,go({scene:'the slab'},withdraw),movement+' A pale light shines out through the crack.',
    {scene:room,expected:{1:{standpoint:null}},deltas:[
        {seq:1,type:'arrive',at:room,evidence:'A pale light shines out through the crack.',with:null},
        {seq:2,type:'thread',id:null,kind:'sign',status:'open',who:[],scene:outside,text:'A pale light shines through the crack.'}]});
assert.equal(mixed.next.scene.at,outside);
assert(mixed.events.some(e=>e.t==='thread.set') && mixed.events.some(e=>e.t==='delta.rejected'));
console.log('Separate continuations: listening, backing away, Dungeon entry, target check, opposed local stealth, independent observation.');

const hall = 'loc.ashbridge.guild_hall', clerk = 'npc.npcguild_clerk';
let returning = structuredClone(chat);
for (const text of ['I listen to the wind.','I check the sky.','I brush dust from my sleeve.',
    'I study the leaves by my boots.','I stretch my fingers.','I adjust my cloak.']) {
    const turn = await branch(returning,text,[],'The wind stirs the grass along the path.',
        {scene:'here',expected:{},deltas:[]});
    returning = turn.run;
}
const back = "I head back along the quarry road to the Adventurers' Guild hall in Ashbridge.";
const arrived = 'Alaric follows the quarry road to Ashbridge and arrives in the Guild hall.';
const seen = 'The familiar thin Guild Clerk with ink-stained fingers and low spectacles is at the counter in front of him.';
const guild = await branch(returning,back,go(hall,back),arrived+' '+seen,{scene:hall,expected:{1:{arrived:true,at:hall,with:null,met:null}},
    deltas:[{seq:1,type:'arrive',at:hall,evidence:arrived,with:null},{seq:2,type:'enter',who:clerk,evidence:seen,scene:hall}]});
assert.equal(guild.next.scene.at,hall);
assert(guild.next.scene.present.includes(clerk));
const casual = await branch(guild.run,'I greet the clerk and ask what is new in town.',[],'The clerk sets down her quill.',{scene:hall,expected:{},deltas:[]});
assert.match(casual.step.context.text,/if your information is true/);
assert.match(casual.step.context.text,/Wenna banned him two years back/);
assert.deepEqual(casual.next.knowledge[clerk],current.knowledge[clerk]);
const told = await branch(casual.run,"I tell the clerk that Dammar warned me about the lookout, which I saw.",[],
    'Alaric tells the clerk that Dammar warned him about the lookout and that he saw it himself. The clerk listens.',
    {scene:hall,expected:{},deltas:[{seq:1,type:'learn',who:clerk,s:'npc.dammar',p:'reported',o:'warned Alaric about the lookout he later saw',how:'told'}]});
assert.notDeepEqual(told.next.knowledge[clerk],casual.next.knowledge[clerk]);
assert.equal(told.next.threads['thread.t10.1'].status,'open');
assert.equal(told.next.threads['thread.t15.1'].status,'open');
if (process.argv[4]) fs.writeFileSync(process.argv[4],JSON.stringify(guild.run));
console.log('Turn 24: private terms delivered at Guild hall; later explicit disclosure reaches clerk separately.');

const road = 'realm.duskreach.old_quarry_track_east_of_ashbridge';
const seek = 'I head back to the old quarry track.';
const arrivedRoad = 'Alaric follows the road east and reaches the old quarry track.';
const familiar = 'Dammar, the familiar fisherman with his reed creel, is sitting on the bank in front of Alaric.';
const reunited = await branch(casual.run,seek,go(road,seek),arrivedRoad+' '+familiar,
    {scene:road,expected:{1:{arrived:true,at:road,with:null,met:null}},deltas:[
        {seq:1,type:'arrive',at:road,evidence:arrivedRoad,with:null},
        {seq:2,type:'enter',who:'npc.dammar',evidence:familiar,scene:road}]});
assert(reunited.next.scene.present.includes('npc.dammar'));
const chatAgain = await branch(reunited.run,'I greet the fisherman.',[]);
assert.match(chatAgain.step.context.text,/Wenna banned him/);
assert.match(chatAgain.step.context.text,/strider/i);
const offsite = 'I leave the hall and return to the verge.';
const verge = 'loc.ashbridge.verge', walk = 'Alaric leaves the hall and walks back to the verge of Ashbridge.';
const out = await branch(casual.run,offsite,go(verge,offsite),walk,{scene:verge,expected:{1:{arrived:true,at:verge,with:null,met:null}},
    deltas:[{seq:1,type:'arrive',at:verge,evidence:walk,with:null}]});
assert.equal(out.next.scene.at,verge);
const ordinary = await branch(out.run,'I straighten my collar.',[]);
assert(!ordinary.step.context.sections.some(s=>s.name==='private_recall'));
const scouting = await branch(chat,'I study the hill.',[]);
assert.match(scouting.step.context.text,/sinkhole/i);
const two = 'I walk to the slab and then approach the doorway.';
const pair = await branch(chat,two,[...go({scene:'the slab'},'I walk to the slab'),
    {seq:2,type:'go',to:{scene:'the doorway'},quote:'then approach the doorway'}],
    entry.replace('steps through the doorway and enters the first tunnel of the Mossback Warrens','reaches the outside of the doorway'),
    // ADAPTED MOCK – Arch-P5 (category D): the old answer told only the second approach's removed standpoint ({2: {standpoint}}),
    // an answer to a step the planner did not ask: refused as schema with the emergency retry; in JSON Lines the explicit nothing
    {type:'nothing'});
assert.equal(pair.next.scene.at,outside);
// Arch-P5 (category B): the second approach's standpoint (scene.focus) – local approaches and standpoints removed (§13.3.3)
console.log('Reunion retrieves prior encounter and Wenna, unrelated stop has no private recall; two local approaches share one final standpoint.');

const revised = JSON.parse(JSON.stringify(chat));
assert.deepEqual(host.foldChat(revised).state,current);
revised[38].mes = 'Alaric pauses in the shadow. He hears nothing more.';
runtime.onEditedV4(revised,38,content);
assert.equal(runtime.pendingExtraction(revised),38);
assert.equal(host.foldChat(revised).state.scene.focus,host.foldChat(chat.slice(0,37)).state.scene.focus);
// ADAPTED MOCK – Arch-P5 (category D): the re-extraction's old answer ({1: {standpoint: null}}, no line of the current contract)
// is the explicit nothing in JSON Lines (§13.7.1)
await runtime.runExtraction(revised,38,content,async()=>JSON.stringify({type:'nothing'}));
assert(!host.foldChat(revised).state.threads['thread.t16.1']);
revised[38].mes = chat[38].mes;
runtime.onEditedV4(revised,38,content);
assert.deepEqual(host.foldChat(revised).state,current);
console.log('Reload and revision restore the original standpoint and hearsay once.');

for (const words of ['Is anyone here looking for company?', 'I glance around the room for someone on their own.']) {
    const social = await branch(chat.slice(0,15),words,[],'Everyone at the tables is already in company.',
        {scene:'here',expected:{},deltas:[]});
    const inputEvents = host.rec(social.run.at(-2)).events;
    assert(inputEvents.some(e=>e.t==='pulse.rolled') && !inputEvents.some(e=>e.t==='check.recorded'));
    assert(!social.next.party && !social.events.some(e=>e.t==='entity.created'));
}
