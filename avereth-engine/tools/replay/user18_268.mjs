// Original User18 prefixes with synthetic reports for the final review.
import fs from 'node:fs';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {engineAt} from './replay.mjs';
import {applyWorld} from '../../src/v4/world.js';
import {resolveCommands} from '../../src/v4/commands.js';
import {applyEvent} from '../../src/state.js';
const chat=fs.readFileSync(process.argv[2],'utf8').trim().split('\n').slice(1).map(JSON.parse);
const {host,content}=await engineAt(resolve('.'));
const before=i=>host.foldChat(chat.slice(0,i)).state;
const at={new:{name:'Mill Gate End',kind:'site',parent:'loc.alderwatch'}};
const results=[];
for(const [story,quote,expected] of [
    ['From the Guild hall Alaric could see Mill Gate End.', 'Alaric could see Mill Gate End',false],
    ['Alaric stood at the exit and looked toward Mill Gate End.', 'Alaric stood at the exit and looked toward Mill Gate End',false],
    ['Alaric stood at the exit and looked at Mill Gate End.', 'Alaric stood at the exit and looked at Mill Gate End',false],
    ['He walked to Mill Gate End.', 'He walked to Mill Gate End',true],
    [chat[92].mes,'the mill gate end itself was quieter',true],
    ['At Mill Gate End, Alaric brushed mud from his boots.', 'At Mill Gate End, Alaric brushed mud from his boots',true],
]){
    const s=before(92);
    const r=applyWorld(s,content,{expected:{1:{standpoint:quote}},deltas:[{seq:1,type:'arrive',at,evidence:quote,with:[]}]},{msg:92,prose:story});
    results.push([quote,r.state.scene.at!==s.scene.at,expected]);
}
const s=before(37), q=Object.values(s.quests).find(q=>q.payout_cp===65 && q.party_work);
const who='npc.sera', id='agreement.special';
s.party.agreements[id]={id,who,phase:'accepted',terms:{quest:q.id,cp:80}};
s.party.members[who].agreement=id;
const events=[];
const o=resolveCommands(s,content,[{seq:1,type:'quest.turn_in',quest:q.id,quote:'i turn the quest in'}],e=>{events.push(e);applyEvent(s,e);},{c:true,msg:37,text:'i turn the quest in'});
console.log(results,o.actions);
assert.equal(s.entities.pc.sheet.coin_cp,15);
assert.equal(events.find(e=>e.t==='transaction.completed' && e.d.to===who)?.d.cp,80);
assert.match(o.actions.join(' '),/15 cp.*own funds/);
for(const [quote,actual,expected] of results) assert.equal(actual,expected,quote);
