import {cargoStatus} from './battlefield.js';
// MV-06 (.317): where a contract leads him now and where it is turned in, one reading for the contract pane, the quest
// pin, the Atlas and the travel list (until .317 the travel list knew only a hunt's place and a CLEAR Dungeon, so a
// bounty, a reclaimed site, field work and a BRING waypoint carried no "Quest" tag there).
import { isV2 } from './contract_terms.js';
import { searchSite } from './quests/blocks.js';
import { contractReady } from './guild.js';
import { hallOfSettlement, settlementOf } from './domain.js';

/** The place a contract leads to now: a BRING waypoint, the hunt, the Dungeon to clear or of the bounty, its site. */
export function questTarget(s, q) {
    if (q.fieldJob) {
        const cargo=cargoStatus(s,q.fieldJob.cargo);
        return (q.paths.some(p=>p.needs.every(id=>q.latched?.[id])) || ['carried','received'].includes(cargo?.phase))
            ? q.source.board : q.fieldJob.at;
    }
    if (q.passage) return q.passage.ends[1];
    const sites = isV2(q) ? (q.objectives || []).filter((o) => s.anchors?.[q.anchors?.[o.anchor]]?.kind === 'site') : [];
    const site = sites.find((o) => !searchSite(q, o) && !q.latched?.[o.id]) || sites[0];
    const bring = q.objectives?.find((o) => o.block === 'BRING' && !q.latched?.[o.id]);
    const who = bring && s.anchors?.[q.anchors?.[bring.anchor]]?.bound?.self?.ref;
    const waypoint = bring && (s.party?.members?.[who]?.mode === 'follow' || s.entities?.[who]?.custody === 'pc' ? bring.to : bring.from);
    return waypoint || q.hunt?.at || q.clear?.dungeon || q.target?.dungeon || s.anchors?.[q.anchors?.[site?.anchor]]?.place || null;
}

/** Is this active Guild contract ready to be turned in (its full goal, the readiness the desk and the exit list read;
 *  a reached partial tier stays his own choice at the desk and is no travel tag). */
export function questSettles(s, content, q) {
    return q.kind === 'guild_contract' && q.status === 'active' && !!contractReady(s, content, q, { c: true })?.ok;
}

/** The hall he would turn it in at from here: this settlement's hall, else the board or branch it came from. */
export function turnInHall(s, q) {
    if (q.paths) return q.source.board;
    const town = settlementOf(s, s.scene?.at);
    return (town && hallOfSettlement(s, town)) || q.source?.board || (q.source?.branch && hallOfSettlement(s, q.source.branch)) || null;
}
