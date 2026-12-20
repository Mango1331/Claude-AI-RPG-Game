// Process-local V3 arm, import before the engine. Unchanged allocator,
// class pool, drop rates, ledger, source encounter and object IDs.
// Change only the two draw keys of this witnessed free individual.
import {registerHooks} from 'node:module';
import assert from 'node:assert/strict';
const targets=new Map([
    ['loot.js',['`${enc.id}|${c.id}`','s.rng.seed+"|"+e.id']],
    ['special_rewards.js',['`${enc.id}|${e.id}`','e.id']],
].map(([file,pair])=>[new URL('../../../../src/v4/'+file,import.meta.url).href,pair]));
const loaded=new Set();
const hook=registerHooks({load(url,ctx,next) {
    const res=next(url,ctx);
    if(!targets.has(url)) return res;
    const source=Buffer.from(res.source).toString('utf8');
    const [old,stable]=targets.get(url);
    assert.equal(source.split(old).length,2);
    loaded.add(url);
    return {...res,source:source.replace(old,
        '('+"e.source?.kind==='engine' && e.source.why==='single' && e.id.startsWith('mon.gd.') ? "+
        stable+' : '+old+')')};
}});
export function done() {
    hook.deregister();
    assert.equal(loaded.size,targets.size,'Load the experiment before engine imports');
}
