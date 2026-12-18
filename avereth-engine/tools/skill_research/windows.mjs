// Hypothesis, NOT a combat engine. One target, one encounter. Symbolic requests only.
// The real resolver would validate the parent action, book costs and resolve HP/defeat.
import assert from 'node:assert/strict';

const kinds = ['bleed','venom','burn','snare','drag','weak','renew'];
const initial = () => ({turn:0, acting:false, closed:false, effects:{}, seen:[], trace:[]});
function project(input, op) {
    const s = structuredClone(input);
    if (s.closed || s.seen.includes(op.id)) return s;
    const fx=s.effects;
    function log(kind, key, src=op.source) {
        s.trace.push({id:op.id, turn:s.turn, kind, key, source:src??null});
    }
    const due = key => !s.closed && s.effects[key]?.due === s.turn;
    function consume(key, event) {
        log(event,key,fx[key].source);
        delete fx[key];
    }
    if (op.type==='apply') {
        if (!kinds.includes(op.key)) throw new Error('unknown effect');
        if (op.key==='bleed' && !op.hpLoss) return input;
        if (op.immune) {
            log('immune',op.key);
        } else {
            const key = op.key==='snare' && op.resisted ? 'drag' : op.key;
            const occupied = ['drag','snare'].includes(key) ? fx.drag || fx.snare : fx[key];
            if (occupied) log('already-bound',key);
            else {
                fx[key]={source:op.source,due:s.turn+1};
                log(key===op.key?'applied':'downgraded',key);
            }
        }
    } else if (op.type==='begin') {
        if (s.acting) throw new Error('double turn');
        s.turn++;
        s.acting=true;
    } else if (op.type==='clean') {
        // Only a valid, matching use requests an item booking. No recursive hooks.
        const eligible = {cloth:['bleed'],water:['burn'],antidote:['venom'],release:['snare','drag']};
        if (!fx[op.key] || !Object.hasOwn(eligible,op.item) || !eligible[op.item].includes(op.key)) return input;
        consume(op.key,'removed');
        log('spend-request',op.item);
    } else if (op.type==='leave') {
        s.closed=true;
        s.acting=false;
        s.effects={};
        log('closed',op.reason);
    } else {
        if (!s.acting) throw new Error('outside target turn');
        if (op.type==='move') {
            if (!op.committed) return input;
            if (op.voluntary && (due('snare') || (op.sprint && due('drag'))))
                throw new Error('blocked move cannot commit');
            if (op.voluntary && due('bleed')) consume('bleed','early-pulse-request');
        } else if (op.type==='attack') {
            if (op.committed && due('weak')) consume('weak','weaken-action');
        } else if (op.type==='end') {
            // Fixed order independent of insertion. A lethal pulse stops the chain.
            for (const key of ['bleed','burn','venom']) if (due(key)) {
                consume(key,'pulse-request');
                if (op.lethalAt===key) {
                    s.closed=true;
                    s.effects={};
                    log('closed','defeat');
                    break;
                }
            }
            if (due('renew')) consume('renew','heal-request');
            for (const key of ['drag','snare','weak']) if (due(key)) consume(key,'expired');
            s.acting=false;
        } else throw new Error('unknown operation');
    }
    s.seen.push(op.id);
    return s;
}
const fold = (ops, start=initial()) => ops.reduce(project,start);
const apply = (key, extra={})=>({id:'apply-'+key,type:'apply',key,source:'foe',hpLoss:true,...extra});
const clean = (key,item)=>({id:'clean-'+key,type:'clean',key,item,source:'ally'});
const begin={id:'begin',type:'begin'}, end={id:'end',type:'end'};
const step={id:'move',type:'move',committed:true,voluntary:true};
const weakHit={id:'swing',type:'attack',committed:true};
const leave=reason=>({id:'exit',type:'leave',reason});
const events = ops=>fold(ops).trace.map(x=>x.kind);
const trials=[];
function test(name,ops,expected) {
    const first = fold(ops);
    assert.deepEqual(events(ops),expected,name);
    for(let i=0;i<=ops.length;i++) {
        const saved=JSON.parse(JSON.stringify(fold(ops.slice(0,i))));
        const before=structuredClone(saved);
        const preview=fold(ops.slice(i),saved);
        assert.deepEqual(saved,before);
        assert.deepEqual(preview,first);
        assert.deepEqual(fold(ops.slice(i),saved),first);
    }
    trials.push({name,trace:first.trace});
}

test('barrier', [apply('bleed',{hpLoss:false}),begin,end],[]);
test('anatomy',[apply('bleed',{immune:true}),begin,end],['immune']);
test('stand',[apply('bleed'),begin,end],['applied','pulse-request']);
test('two strides',[apply('bleed'),begin,step,{...step,id:'step2'},end],['applied','early-pulse-request']);
test('forced',[apply('bleed'),begin,{...step,voluntary:false},end],['applied','pulse-request']);
test('cancelled',[apply('bleed'),begin,{...step,committed:false},end],['applied','pulse-request']);
test('ally binds',[apply('bleed'),begin,clean('bleed','cloth'),step,end],['applied','removed','spend-request']);
test('no target',[clean('bleed','cloth')],[]);
test('no refresh',[apply('venom'),apply('venom',{source:'ally',id:'v2'}),begin,end],['applied','already-bound','pulse-request']);
assert.equal(trials.at(-1).trace.at(-1).source,'foe');
test('one dose',[apply('venom'),begin,clean('venom','antidote'),clean('venom','antidote'),end],['applied','removed','spend-request']);
test('wrong agent',[apply('venom'),begin,clean('venom','water'),end],['applied','pulse-request']);
test('douse only fire',[apply('burn'),apply('venom'),begin,clean('burn','water'),end],['applied','applied','removed','spend-request','pulse-request']);
test('resist',[apply('snare',{resisted:true}),begin,step,end],['downgraded','expired']);
assert.throws(()=>fold([apply('snare',{resisted:true}),begin,{...step,sprint:true}]),/blocked/);
assert.throws(()=>fold([apply('snare'),begin,step]),/blocked/);
test('release',[apply('snare'),begin,clean('snare','release'),step,end],['applied','removed','spend-request']);
test('one action',[apply('weak'),begin,weakHit,weakHit,end],['applied','weaken-action']);
test('not lethal',[apply('renew'),apply('burn'),begin,end],['applied','applied','pulse-request','heal-request']);
test('lethal',[apply('renew'),apply('burn'),begin,{...end,lethalAt:'burn'}],['applied','applied','pulse-request','closed']);
test('death cancels remaining hooks',[apply('weak'),apply('venom'),apply('burn'),apply('renew'),begin,{...end,lethalAt:'burn'}],['applied','applied','applied','applied','pulse-request','closed']);
assert.deepEqual(trials.at(-1).trace.slice(-2).map(x=>x.key),['burn','defeat']);
test('application during turn',[begin,apply('burn'),end,{...begin,id:'b2'},{...end,id:'e2'}],['applied','pulse-request']);
assert.equal(trials.at(-1).trace.at(-1).turn,2);
for (const why of ['escape','victory','surrender']) test(why,[apply('burn'),begin,leave(why),end],['applied','closed']);
assert.throws(()=>fold([apply('arbitrary-effect')]),/unknown/);
assert.deepEqual(fold([apply('venom'),begin,clean('venom','water')]),fold([apply('venom'),begin]));
assert.deepEqual(fold([apply('burn'),begin,end]),fold([apply('burn'),begin,end,end]));
console.log(JSON.stringify({scenarios:trials.length,trials},null,2));
