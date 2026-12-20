// House rights are independent of shelter and never learnt from the name of a place.
import { formatClock } from '../util.js';
import { knownPlace } from './place_book.js';
import { guests } from '../party.js';
import { sameSettlement, placeName } from './domain.js';
import { fixedAddress } from './geography.js';
import { staffedDesk } from './shop_staff.js';
import { shopFront, townExposure, shopJobs, tradeOpenNow } from './settlement.js';
import { heldThreats, pauseSafety } from './pulse.js';
import { arrivalFloor, onTheWay } from './arrival.js';

const bench = { start:360, end:1320, minutes:120 };

export function pausePlan(s, content, kind, minutes, {indoorsOnly = false} = {}) {
    const at = s.scene.at, p = s.places[at], now = s.clock.minute;
    const people = guests(s), end = now + minutes;
    const result = (label, available, seat) => ({
        at, end, people, label, seat, available, ok: minutes > 0 && minutes <= available,
    });
    if (['rest','sleep','wait'].includes(kind) && minutes > 1440)
        return result('Choose at most 24 hours per pause',1440);
    const role = fixedAddress(s,at)?.role;
    const exposure = townExposure(s,content);
    const open = ['street','open'].includes(exposure);
    const hall = p?.tags?.includes('guild_hall');
    const shop = role !== 'inn' && shopJobs(role);
    const front = shopFront(s,at);
    const inside = !front && !open && (hall || role === 'inn' || shop || exposure === 'inside');
    // Local searching and gathering need house rights only inside. Outside
    // they retain their own duration, threat and hunting rules.
    if (indoorsOnly && !inside && !p?.closed) return null;
    if (!p || s.encounter || s.pending_combat?.length || heldThreats(s).length)
        return result('Resolve the situation here first.',0);
    const safety = pauseSafety(s,content);
    if (p.closed === true) return result('This place is closed.',0);
    if (onTheWay(s) || safety === 'dungeon')
        return result('Free camp · interruption possible',1440);
    const room = s.lodging;
    const covered = room?.at === at && people.every(id => (room.holders || ['pc']).includes(id));
    if (covered && room.until > now && (room.until >= end || ['rest','sleep'].includes(kind)))
        return result((room.guest ? 'Guest right' : 'Room paid')+' · '+people.length+' covered',room.until-now);
    if (front) return result('Shop frontage · free roadside camp · possible interruption',1440);
    if (open) return result('Free camp · interruption possible',1440);
    if (p.by === 'content' && p.owner === 'pc') return result('Your home',1440);
    if (!inside) {
        return result(safety === 'safe' ? 'Free shelter' : 'Free camp · interruption possible',1440);
    }
    const day = now - now % 1440;
    const publicHall = now >= day+bench.start && now < day+bench.end;
    // After midnight the current night began on the previous calendar day.
    const nightStart = day + bench.end - (now < day+bench.start ? 1440 : 0);
    const nightDesk = hall && !publicHall && staffedDesk(s,{postedSince:nightStart});
    const access = hall ? publicHall ? day+bench.end-now : nightDesk ?
        day+bench.start+(now >= day+bench.end ? 1440 : 0)-now : 0
        : shop ? tradeOpenNow(s) ? day+1140-now : 0 : 1440;
    if (!access) return result(hall ? 'Guild closed · public hours 06:00–22:00' : 'Shop closed · opens at 06:00',0);
    if (!['rest','sleep'].includes(kind)) return result((nightDesk ? 'Night desk' : hall ? 'Guild until 22:00' : 'Stay')+' · no recovery',access);
    if (kind === 'rest' && (hall || p.by === 'content' && p.tags?.includes('bench'))) {
        const used = s.benches?.[at];
        const left = bench.minutes - (used?.day === day ? used.minutes : 0);
        const limit = now >= day+bench.start ? Math.max(0,Math.min(left,day+bench.end-now,access)) : 0;
        return result('Bench until 22:00 · '+limit+' min left · no sleeping',limit,{at,day});
    }
    return result(room?.at === at && !covered ? 'Room does not cover the whole group' :
        role === 'inn' ? 'Book a room at the counter first' : 'No sleeping place granted here',0);
}

export function stayAdvice(s,content,plan) {
    const other = Object.values(s.places).find(p => p.id !== plan.at && knownPlace(s,p.id) && !p.closed &&
        fixedAddress(s,p.id)?.role === 'inn' && sameSettlement(s,p.id,plan.at));
    const way = other && arrivalFloor(s,content,plan.at,other.id);
    const offer = other && Object.values(s.offers || {}).find(o => o.at === other.id && !o.bid && o.status === 'open')
        ?.lines.find(l => l.service === 'lodging' && l.phase !== 'conditional');
    const target = other && way > 0 && plan.end > s.clock.minute+way ?
        placeName(s,other.id)+' · travel '+way+' min, arrive '+formatClock(s.clock.minute+way)+
        ' · street interruptions possible · '+(plan.end-s.clock.minute-way)+' min left for '+plan.people.length+' if admitted · '+
        (offer?.price_gold != null ? 'quoted '+offer.price_gold+' G, reconfirm there' : 'ask for price there') : '';
    return [plan.label, plan.available > 0 && 'choose up to '+plan.available+' min',
        target, 'Free outdoor camp where accessible · interruptions possible'].filter(Boolean).join(' · ');
}
