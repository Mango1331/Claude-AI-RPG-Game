import {load} from '../../../sim/combat.mjs';
import {builds,policies,rules,specimen,layouts,duel} from './swarm.mjs';
import {createHash} from 'node:crypto';

const c=await load();
const [select,player,field,seedArg]=process.argv.slice(2);
if(select && select!=='finish') {
    const start=specimen(c,player,Number(select),field);
    for(const rule of rules) for(const policy of [...policies,'finish']) {
        const {log,...summary}=duel(start(Number(seedArg),rule),player,policy,true);
        console.log(rule,policy,JSON.stringify(summary));
        for(const row of log) console.log(row.join(' · '));
    }
} else {
    let header=false;
    const start=select?97200:96100,n=32;
    const formations=select?['knot','road','train']:Object.keys(layouts);
    const tactics=select?['focus','area','step','finish']:policies;
    for(const level of [10,18]) for(const build in builds) for(const layout of formations) {
        const make=specimen(c,build,level,layout);
        const sums={};
        for(let seed=start;seed<start+n;seed++) {
            const rows={};
            for(const rule of rules) {
                rows[rule]={};
                for(const policy of tactics) rows[rule][policy]=duel(make(seed,rule),build,policy);
            }
            for(const rule of rules) for(const policy of tactics) {
                const result=rows[rule][policy];
                const {sum,digest}=sums[rule+policy]??={rule,policy,sum:{},digest:createHash('sha256')};
                digest.update(JSON.stringify(result)+'\n');
                const paired={...result};
                const rivals={Focus:rows[rule].focus,GD5:rows.gd5[policy],Double:rows.double[policy],Area:rows[rule].area};
                for(const [name,rival] of Object.entries(rivals)) {
                    paired['onlyVs'+name]=+(result.win>rival.win);
                    paired['lostVs'+name]=+(result.win<rival.win);
                }
                for(const [k,v] of Object.entries(paired)) sum[k]=(sum[k]||0)+v;
            }
        }
        for(const {rule,policy,sum,digest} of Object.values(sums)) {
            if(!header) console.log(['level','build','layout','rule','policy','start','n',...Object.keys(sum),'sha256'].join(','));
            header=true;
            console.log([level,build,layout,rule,policy,start,n,...Object.values(sum),digest.digest('hex')].join(','));
        }
    }
}
