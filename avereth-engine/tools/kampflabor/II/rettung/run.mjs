import assert from 'node:assert/strict';
import {load} from '../../../sim/combat.mjs';
import {prepare,scenes,policies,revision,resolve,settle} from './crossing.mjs';
const content = await load();
const [mode,role,where,rawSeed,condition] = process.argv.slice(2);
const pilot = mode==='pilot';
const revised = mode==='revision' || mode==='show-revision';
const first = pilot ? 100 : revised ? 81200 : 72100;
const n = pilot ? 8 : revised ? 16 : 32;

function play(start,seed,low,policy,show=false) {
    const ctx = start(seed,low);
    const result = resolve(ctx,policy);
    settle(ctx,result);
    if (show) {
        const log = ctx.enc.log.map(r=>[r.round,r.actor,r.skill || r.kind,r.recipient || r.target,
            r.strikes?.map(k=>[k.target,k.hp_before,k.hp_after,k.absorbed]),r.covering || r.escape || r.change || r.after_move]);
        console.log(JSON.stringify({policy,order:ctx.enc.order,...result,log}));
    }
    return result.out;
}
function variants(build) {
    if (revised) return revision;
    return policies.filter(p=>(build==='mage' || !['ward','mix','wardExit'].includes(p)) &&
        !(pilot && ['read','standExit','wardExit'].includes(p)));
}
if (mode==='show' || mode==='show-revision') {
    const seed=Number(rawSeed);
    assert.ok(['mage','warrior'].includes(role) && Object.hasOwn(scenes,where));
    assert.ok(Number.isInteger(seed) && seed>=0 && seed<=0xffffffff && ['full','low'].includes(condition));
    const start = prepare(content,role,where);
    for(const p of variants(role)) play(start,seed,condition==='low',p,true);
} else {
    assert.ok(mode===undefined || pilot || revised);
    let printHeader = true;
    for(const build of ['mage','warrior']) for(const scene of Object.keys(scenes)) {
        if (pilot && ['hunt','rear'].includes(scene)) continue;
        const start = prepare(content,build,scene);
        for (const low of pilot?[false]:[false,true]) {
            const sums = {};
            for (let seed=first;seed<first+n;seed++) {
                const results = {};
                for (const policy of variants(build)) {
                    const r = results[policy] = play(start,seed,low,policy);
                    const row = sums[policy] ??= {};
                    const ref = results[{screen:'stand',coverExit:pilot?'follow':'standExit',mix:'screen',ward:'retreat',wardExit:'follow',finish:'follow',testExit:'finish',pinExit:'testExit'}[policy] || 'clear'];
                    const gain = +(r.together>ref.together), loss = +(r.together<ref.together);
                    const positive = +(r.together>results.clear.together), negative = +(r.together<results.clear.together);
                    for (const [k,v] of Object.entries({...r,gain,loss,positive,negative})) row[k]=(row[k]||0)+v;
                }
            }
            for(const [policy,row] of Object.entries(sums)) {
                if (printHeader) console.log(['build','scene','reserve','policy','first','n',...Object.keys(row)].join(','));
                printHeader=false;
                console.log([build,scene,low?'low':'full',policy,first,n,...Object.values(row)].join(','));
            }
        }
    }
}
