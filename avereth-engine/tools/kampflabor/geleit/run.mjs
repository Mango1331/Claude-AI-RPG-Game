import {load} from '../../sim/combat.mjs';
import {builds, encounters, opening, simulate, policies, followUp} from './escort.mjs';
const content = await load();
const [mode, buildKey, encounter, seed] = process.argv.slice(2);
const rerun = mode==='reserve' || mode==='show-reserve';
const selected = rerun ? followUp : mode==='pilot' ? policies.slice(0,4) : policies;
const setup = (build,i,seed) => opening(content,build,encounters[i],seed,rerun?20:null);
if (mode==='show' || mode==='show-reserve') {
    if (!Object.hasOwn(builds,buildKey) || (rerun && buildKey!=='mage') ||
        !encounters[Number(encounter)-1] || !Number.isInteger(Number(seed)) || Number(seed)<0 || Number(seed)>0xffffffff)
        throw Error('Expected build, case 1–15 and uint32 seed. Reserve only supports mage.');
    for (const policy of selected) {
        const ctx = setup(buildKey, Number(encounter)-1,Number(seed));
        console.log(JSON.stringify({policy,order:ctx.enc.order,...simulate(ctx,buildKey,policy,true)},null,2));
    }
} else {
    if (mode && !rerun && mode!=='pilot') throw Error('Use pilot, reserve or show[-reserve] <warrior|mage> <1–15> <seed>');
    const start = rerun?83500:mode?5800:61400, n = mode==='pilot'?12:64;
    let header = false;
    for (const build of rerun?['mage']:Object.keys(builds)) for (const [i,e] of encounters.entries()) {
        const sums = {};
        for (let seed=start; seed<start+n; seed++) {
            let baseline;
            for (const policy of selected) {
                const r = simulate(setup(build,i,seed),build,policy);
                baseline ??= r;
                r.saved = +(r.both>baseline.both);
                r.lost = +(r.both<baseline.both);
                const row = sums[policy] ??= {};
                for (const [k,v] of Object.entries(r)) row[k]=(row[k]||0)+v;
            }
        }
        for (const [policy,row] of Object.entries(sums)) {
            if (!header) console.log(['build','case','setup','policy','start','n',...Object.keys(row)].join(','));
            header = true;
            console.log([build,i+1,e.join('-'),policy,start,n,...Object.values(row)].join(','));
        }
    }
}
