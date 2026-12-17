// A confirmed visit can staff a public counter. The directory, journey
// preview and intermediate steps never materialise people or stock.
import {hash32} from '../util.js';
import {setFactEvents} from '../knowledge.js';
import {tradeOf} from './counter.js';
import {fixedAddress} from './geography.js';
import {tradeOpenNow} from './settlement.js';

const counters = {
    smith:[['smith','blacksmith']],
    herbs:[['herbs','alchemist']],
    goods:[['goods','general merchant']],
    arcane:[['arcane','magic merchant']],
    armor:[['armor','armorer']],
    game:[['smith','fletcher'],['loot','trophy buyer']]
};

export function staffCounter(s, content, emit) {
    const at = s.scene.at;
    const jobs = counters[fixedAddress(s,at)?.role];
    if (!jobs || s.mode!=='story' || s.encounter || s.scene.threats?.length ||
        s.pending_combat?.length || s.scene.passage || !tradeOpenNow(s)) return;
    for (const [trade, occupation] of jobs) {
        // Respect established staff, including an absence or death. The
        // normal seller/visibility checks still govern every interaction.
        const id = 'npc.shop_'+hash32(at)+'_'+trade;
        const known = s.entities[id];
        const atWork = Object.values(s.entities).filter(e=>e.kind==='npc' &&
            (e.at===at || e.home===at || s.scene.present.includes(e.id)) && !s.party?.members?.[e.id]);
        if (atWork.some(e=>e.id!==id && (e.trade===trade || tradeOf(s,e.id,content)===trade))) continue;
        if (known) {
            if (known.source?.why!=='shop' || known.status!=='alive' || known.at!==at ||
                known.away || s.party?.members?.[id] || s.scene.present.includes(id)) continue;
        } else {
            const source={kind:'engine',why:'shop'};
            const entity={id, kind:'npc', name:null, descriptors:[occupation], traits:'', trade,
                status:'alive', at, home:at, location:s.scene.location, template:'commoner', card:{},
                created:{turn:s.turn,minute:s.clock.minute}, source};
            emit({t:'entity.created',d:{entity}});
            for (const e of setFactEvents(s,{s:id,p:'occupation',o:occupation,source})) emit(e);
        }
        emit({t:'scene.entered',d:{id,band:'SHORT'}});
        emit({t:'scene.awareness',d:{id,level:'aware'}});
    }
}
