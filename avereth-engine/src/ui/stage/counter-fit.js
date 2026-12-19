import {compareEffects} from '../../gear_view.js';
import {gearLimits,limitResources} from '../../gear.js';
import { armorLine, deriveCharacter, rawPower, weaponOf } from '../../derived.js';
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
        family:weaponOf(sh, content)?.family,
    });
    const was = compare(sheet), now = compare(next);
    const stats = ['atk','matk','def','mdef','maxHp','maxSta','maxMp','init']
        .filter(k => was.stats[k] !== now.stats[k]).map(k => [k.toUpperCase(),was.stats[k],now.stats[k]]);
    const skills = [];
    for (const id of Object.keys(sheet.skills || {})) {
        const skill = skillOf(content, id, state);
        if (!skill?.attack) continue;
        const power = v => (skill.weapon_families?.length && !skill.weapon_families.includes(v.family))
            || (skill.ammo && v.family !== 'bow') || (v.family === 'bow' && skill.attack.uses === 'ATK' && skill.type_text?.includes('Melee'))
            ? null : rawPower(skill, v.attributes, v.stats);
        const a = power(was), b = power(now);
        if (a !== b) skills.push([skill.name, a, b]);
    }
    limitResources(next,gearLimits(next,content));
    const pc = {...state.entities.pc, sheet:next};
    return { name, stats, skills, notes:[armorLine(p,next,content),...compareEffects(state,content,sheet,next)].filter(Boolean), preview:{...state, entities:{...state.entities, pc}} };
}
