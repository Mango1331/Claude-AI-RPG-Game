import { mapLabel } from './labels.js';
import {routePlanner,ways} from '../../../v4/routes.js';

// Read-only comparison. Never imply that an alternative or a vehicle
// was selected. Adjacent spans of one road share a single line.
export function stretches(plan){
    let paid=plan.paid;
    const rows=[];
    for(const leg of plan.legs){
        const minutes=leg.minutes-Math.min(paid,leg.minutes);
        paid-=leg.minutes-minutes;
        if(!minutes)continue;
        const type=leg.type||leg.kind;
        const label=ways[type]?.label||'Estimated time';
        const title=leg.crossing?'Cleared crossing · saves '+leg.saved+' min':leg.name?mapLabel(leg.name)+' · '+label:label;
        if(rows.at(-1)?.title===title)rows.at(-1).minutes+=minutes;
        else rows.push({title,minutes});
    }
    return rows;
}
export function itineraries(state,content){
    const from=state.scene.at;
    const fast=routePlanner(state,content);
    const sheltered=routePlanner(state,content,{prefer:'sheltered'});
    return to=>{
        const plan=fast(from,to);
        if(!plan?.minutes || !plan.legs.some(l=>['road','overland','wild'].includes(l.kind)))return;
        const rows=stretches(plan);
        const heading=plan.paid?'Resume from stop':plan.legs[0]?.lo!=null?'From stop':'On foot';
        const other=!state.scene.passage && plan.legs.some(l=>l.kind==='road') && sheltered(from,to);
        const alternative=other && other.legs.map(l=>l.index).join('/')!==plan.legs.map(l=>l.index).join('/');
        return {heading,rows,plan,paid:plan.paid,comparison:alternative?{minutes:other.minutes,rows:stretches(other)}:null};
    };
}
