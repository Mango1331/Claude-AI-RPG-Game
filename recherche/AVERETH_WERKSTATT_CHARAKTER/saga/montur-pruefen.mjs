import assert from 'node:assert/strict';
import {fitting} from './montur.mjs';

// Compare all individual previews with the native probes collected by quelle/daten.mjs.
// This check runs only in the build. No host state or commands are bundled into the atelier.
export function checkFittings(states,calculate) {
    const ids=d=>[...d.pack,...d.worn].map(x=>x.anchor).sort();
    let singles=0;
    for(const d of states){
        const snapshot=JSON.stringify(d);
        const plan=fitting(d,calculate);
        const original=plan.project({});
        assert.deepEqual(original.figure,d.avatar);
        const compare=(result,reference)=>{
            for(const [k,n] of Object.entries(reference.values))assert.equal(result.values[k],n,d.id+' · '+k);
            assert.deepEqual(result.figure,reference.figure);
        };
        compare(original,{values:d.values,figure:d.avatar});
        for(const piece of [...d.pack,...d.worn]){
            if(!piece.on&&!piece.off)continue;
            const change={[piece.slot]:piece.on?piece.anchor:null};
            const before=d.worn.find(x=>x.slot===piece.slot);
            const ref=piece.on||piece.off;
            compare(plan.project(change),ref);
            const after=plan.confirm(d,change);
            compare({values:after.values,figure:after.avatar},ref);
            assert.deepEqual(ids(after),ids(d));
            const back=fitting(after,calculate).confirm(after,{[piece.slot]:before?.anchor||null});
            assert.deepEqual(ids(back),ids(d));
            compare({values:back.values,figure:back.avatar},{values:d.values,figure:d.avatar});
            singles++;
        }
        assert.equal(JSON.stringify(d),snapshot);
    }
    const full=states.find(d=>d.id==='labor');
    const before=JSON.stringify(full);
    const plan=fitting(full,calculate);
    const id=name=>full.pack.find(x=>x.name===name).anchor;
    const changes={weapon:id('Nachtglas'),armor:id('Plattenpanzer der Wacht'),offhand:id('Mondschild'),clothing:null};
    const next=plan.confirm(full,changes);
    assert.deepEqual(ids(full),ids(next));
    assert.deepEqual([next.values.matk,next.values.def,next.values.mdef],[39,26,20]);
    assert.deepEqual(next.thin.passives,full.thin.passives);
    assert.deepEqual(next.effective,full.effective);
    assert.deepEqual(next.skills,full.skills);
    assert.equal(next.avatar.shield,true);
    assert.equal(next.avatar.armor,'heavy');
    assert.equal(next.avatar.weapon,full.pack.find(x=>x.name==='Nachtglas').on.figure.weapon);
    assert.deepEqual(next.worn.map(x=>x.anchor),[changes.weapon,changes.armor,changes.offhand]);
    const reset=fitting(next,calculate).confirm(next,{...Object.fromEntries(full.worn.map(x=>[x.slot,x.anchor])),offhand:null});
    assert.deepEqual(ids(reset),ids(full));
    assert.deepEqual(reset.avatar,full.avatar);
    assert.deepEqual(reset.values,calculate(full.thin).values);
    // A valid first position must not escape a failed plan. Try stale, wrong,
    // missing, unavailable and duplicated pieces as well as an empty proposal.
    assert.throws(()=>plan.confirm(next,changes));
    for (const bad of [{},{...changes,ring:null},{...changes,armor:changes.weapon},
        {...changes,offhand:'unknown'},{...changes,armor:full.pack.find(x=>!x.on).anchor},
        {...changes,offhand:null},{...changes,weapon:full.worn.find(x=>x.slot==='weapon').anchor}]){
        assert.throws(()=>plan.confirm(full,bad));
        assert.equal(JSON.stringify(full),before);
    }
    console.log(singles,'native Einzelvergleiche mit Rückwechsel, vier Plätze gemeinsam, acht ungültige Pläne abgefangen');
}
