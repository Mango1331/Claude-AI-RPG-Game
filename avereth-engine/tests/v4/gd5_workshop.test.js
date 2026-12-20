import test from 'node:test';
import assert from 'node:assert/strict';
import {loadProductContent} from '../helpers.js';
import {campaign,walk} from './patch8_lib.js';
import {applyEvent} from '../../src/state.js';
import {commissions,claims} from '../../src/v4/workshop.js';
import {tradePartners} from '../../src/trade_input.js';
import {runCommands} from '../../src/commands.js';
import {nativeAction} from '../../src/v4/native_actions.js';
import {validateState} from '../../src/validate.js';
const c=await loadProductContent(),g=await campaign(c,{seed:7});
await walk(g,'loc.alderwatch');
await walk(g,'loc.town.alderwatch.at11');
const s=g.state(),party=tradePartners(s)[0],id='obj.loot.peat_boar.tusk.f';
s.entities.pc.sheet.gold=500;
applyEvent(s,{t:'object.created',d:{object:{id,name:'Peat Boar Tusk',kind:'resource',rank:'F',qty:2,
    material:'tusk',stack:true,value_gold:3,holder:{entity:'pc'},source:{how:'loot',encounter:'a'}}}});
const original=structuredClone(s);
const q=commissions(s,c,party).find(q=>q.order.profile.title==='sword');
assert.deepEqual(s,original);
for (const failure of ['none','before','after']) test('Commission → custody → '+failure+' → exactly one settlement',()=>{
    const w=structuredClone(s),log=[];
    const put=e=>{applyEvent(w,e);log.push(e);};
    const send=arg=>runCommands(w,c,'#workshop '+arg).events.forEach(put);
    const death=()=>put({t:'entity.status',d:{id:party,status:'dead'}});
    assert.deepEqual(runCommands(w,c,'do not #workshop '+q.command).events,[]);
    assert.deepEqual(runCommands(w,c,'#workshop '+q.command+' #status').events,[]);
    send(q.command);
    assert.equal(w.objects[id].qty,1);
    assert.equal(w.entities.pc.sheet.gold,500-q.order.gold);
    send(q.command);
    assert.equal(w.objects[id].qty,1);
    send('collect order.1');
    assert.ok(!w.objects['obj.order.1']);
    if(failure==='before') death();
    put({t:'time.advanced',d:{minutes:1440,why:'wait'}});
    if(failure==='after') death();
    const cmd=claims(w,c)[0].command;
    send(cmd); send(cmd);
    assert.deepEqual(claims(w,c),[]);
    assert.equal(w.entities.pc.sheet.gold,failure==='before'?500:500-q.order.gold);
    if(failure==='before') {
        assert.equal(w.objects[w.orders['order.1'].escrow].holder.entity,'pc');
        assert.ok(!w.objects['obj.order.1']);
    } else {
        assert.deepEqual(w.objects['obj.order.1'].profile,q.order.profile);
        assert.equal(nativeAction(w,c,'#equip obj.order.1',27).state.entities.pc.sheet.equipment.weapon.profile.effects[0].id,'rampart_v1');
    }
    const replay=structuredClone(s);
    JSON.parse(JSON.stringify(log)).forEach(e=>applyEvent(replay,e));
    assert.deepEqual(replay,w);
    assert.deepEqual(validateState(w,c),[]);
});
