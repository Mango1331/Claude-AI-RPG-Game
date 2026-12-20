import {load} from '../../sim/combat.mjs';
import {sample} from './probe/aufbau.mjs';
import {play,begin} from './probe/start.mjs';
import {outcome,crosses} from './feld.mjs';
import {attackAction,combatTargets} from '../../../src/combat.js';
import {choose} from '../fights.mjs';
import assert from 'node:assert/strict';

// In this standalone follow-up process only, change how the same free points are spent.
const agile=process.argv[2]==='agile';
const follow=agile||process.argv[2]==='paired';
const c=await load();
const rows=[];
for (const site of ['steg','zoll','furt','nebel']) for(const quality of ['common','fine']) {
    const scenario=sample(c,site,agile?'agile':'reed',quality);
    for(const mode of ['plain','load','echo']) for(const priority of ['power','reed','line'])
    for(const after of ['stay','evade','close']) {
        const row={site,quality,mode,priority,after,n:24,win:0,delivery:0,doses:0,hp:0,arrows:0,sta:0,round:0,bypass:0};
        for(let seed=follow?40300:40200;seed<(follow?40324:40224);seed++) {
            const ctx=begin(c,scenario,seed,mode),{enc}=ctx;
            while(!outcome(enc)) {
                assert.ok(enc.round<60);
                const target=combatTargets(enc)[0].id;
                const f=enc.field,x=enc.line.x;
                const edge=crosses(f,x.pc,x[target]);
                const power='ranger.power_shot',reed='rogue.reedline_shot';
                const skills=(priority==='reed' || priority==='line' && edge)?[reed,power]:[power,reed];
                const skill=skills.find(id=>attackAction(ctx,'pc',target,id,{validateOnly:true}).legal);
                let act=skill ? {kind:'attack',target,skill} : choose(ctx,'basic');
                if (skill && after==='evade' && attackAction(ctx,'pc',target,skill,{move:'away',validateOnly:true}).legal)
                    act.move='away';
                if (skill && after==='close' && x.pc!==x[target])
                    act={phase:[act,{kind:'move',dir:'closer',target}]};
                play(ctx,act);
            }
            const win=outcome(enc)==='win';
            assert.ok(win||outcome(enc)==='death');
            row.win+=+win;
            row.delivery+=+(win && enc.field.stock>0);
            row.doses+=win*enc.field.stock;
            row.hp+=enc.combatants.pc.current.hp;
            row.round+=enc.log.at(-1).round;
            for(const r of enc.log.filter(r=>r.actor==='pc')){
                row.sta+=r.cost?.amount||0;
                row.arrows+=r.ammo?.used||0;
                row.bypass+=r.strikes?.filter(s=>s.bypass).length||0;
            }
        }
        rows.push(row);
    }
}
console.log(Object.keys(rows[0]).join(','));
for(const row of rows) console.log(Object.values(row).join(','));
