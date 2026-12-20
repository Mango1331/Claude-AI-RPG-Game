import {compareEffects,burdenChanged} from '../../gear_view.js';
import {gearLimits,limitResources} from '../../gear.js';
import { armorLine, deriveCharacter, rawPower, sheetNeed } from '../../derived.js';
import { effectiveStats } from '../../passives.js';
import { skillOf } from '../../content.js';
import { wornPiece, rankRefusal } from '../../v4/items.js';

// Compare each article to what is really worn, never to the last preview.
export function fitting(state, content, line) {
    const p = line.profile, sheet = state.entities.pc.sheet;
    if (p?.kind !== 'gear') return null;
    const ref = sheet.equipment[p.slot];
    const current = typeof ref === 'string' ? content.items.get(ref) : ref;
    const name = current?.name || 'Empty slot';
    if (rankRefusal(content, sheet.level, p)) return { name, blocked:true };
    const item = wornPiece(p, {id:'preview', name:line.what});
    const next = {...sheet, equipment:{...sheet.equipment, [p.slot]:item}};
    const compare = sh => ({
        stats:deriveCharacter(sh, content), attributes:effectiveStats(sh, content),
        sheet:sh,
    });
    const was = compare(sheet), now = compare(next);
    const stats = ['atk','matk','def','mdef','maxHp','maxSta','maxMp','init']
        .filter(k => was.stats[k] !== now.stats[k]).map(k => [k.toUpperCase(),was.stats[k],now.stats[k]]);
    const skills = [];
    for (const id of Object.keys(sheet.skills || {})) {
        const skill = skillOf(content, id, state);
        if (!skill?.attack) continue;
        // MV-09: the fight's own weapon rule (derived.js weaponNeed)
        const power = v => !sheetNeed(skill, v.sheet, content) ? rawPower(skill, v.attributes, v.stats) : null;
        const a = power(was), b = power(now);
        if (a !== b) skills.push([skill.name, a, b]);
    }
    limitResources(next,gearLimits(next,content));
    const pc = {...state.entities.pc, sheet:next};
    return { name, stats, skills, notes:[armorLine(p,next,content,{compared:burdenChanged(sheet,next,content)}),...compareEffects(state,content,sheet,next)].filter(Boolean), preview:{...state, entities:{...state.entities, pc}} };
}
