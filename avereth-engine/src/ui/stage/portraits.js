import {publicAppearance} from '../../v4/battlefield.js';
import {skirmishProp} from '../../v4/wild_encounters.js';
import { resident } from './rig-resident.js';
import { armorClass, itemOf, weaponOf } from '../../derived.js';
import { hash32 } from '../../util.js';
import { visibleHere, knownRole, knownArmament } from '../model/visibility.js';

// A costume, never a new fact. No hidden name, anchor, sheet, rejected delta or model diagnostics.
// Use the active, recorded public story only. First matching observation wins through a return visit.
// Editing / swiping removes the evidence without any additional state to invalidate.
function story(message) {
    const r = message?.extra?.avereth;
    if (!r?.narration || !message.mes || message.is_user || message.is_system ||
        message.avereth_inactive || message.avereth_unplayed || r.system_answer ||
        r.text_hash !== hash32(message.mes)) return '';
    return message.mes.replace(/"[^"]*"|“[^”]*”/g, ' ');
}
function costume(text) {
    if (/\b(woman|female|lady|shepherdess|frau|hirtin)\b/i.test(text)) return 'woman';
    if (/\b(man|male|countryman|bearded|mann|hirte)\b/i.test(text)) return 'man';
    return '';
}
function deskCostume(chat, id, first) {
    for (let i=first; i<chat.length; ++i) {
        const m = chat[i];
        // Bind a public episode to exactly one subject. An unconnected pronoun in prose is not enough.
        if (!m?.extra?.avereth?.events?.some(e => {
            const episode = e.d?.memory;
            return e.t === 'memory.recorded' && episode?.kind === 'episode' && episode.seen?.includes('pc') &&
                episode.about?.length === 1 && episode.about[0] === id;
        })) continue;
        const text = story(m);
        const possessive = /\b(?:the |a )(?:guild )?(?:clerk|registrar)\s+(?:set down|put down|picked up|raised|lifted|lowered|nodded|bowed|shook|dipped|closed|opened)\s+(her|his)\s+(?:head|hand|ledger|book|quill|pen|eyes|voice)\b/i.exec(text);
        if (possessive) return /^her$/i.test(possessive[1]) ? 'woman' : 'man';
        const sentence = /\b(?:the |a )(?:guild )?(?:clerk|registrar)\b([^.!?]{0,160})[.!?]\s*(she|he)\b/i.exec(text);
        if (!sentence) continue;
        const [,subject,pronoun] = sentence;
        // Ambiguous antecedents keep the hooded illustration.
        if (/\b(?:he|she|another|man|woman|alaric)\b/i.test(subject)) continue;
        if (/^she$/i.test(pronoun) && /\bher\b/i.test(subject)) return 'woman';
        if (/^he$/i.test(pronoun) && /\bhis\b/i.test(subject)) return 'man';
    }
    return '';
}
// Reduce a visible weapon to a drawing key. No loot, inventory, stats or
// descriptive prose (which can cover several creatures at once) are projected.
export function propType(name) {
    const words=String(name || '').replace(/_/g,' ');
    return /\b(?:dagger|knife|dirk|stiletto|messer|dolch|kurzdolch)\b/i.test(words)?'knife':
        /\b(?:spear|pike|lance|speer|javelin|pitchfork|lanze|hellebarde)\b/i.test(words)?'spear':
        /\b(?:(?:battle|war|wood|hand|great)?axe?|hatchet|axt)\b/i.test(words)?'axe':
        /\b(?:club|mace|maul|flail|streitkolben|\w*hammer|cudgel|keule)\b/i.test(words)?'club':
        /\b(?:(?:long|short)?bow|(?:kurz|lang|jagd)?bogen)\b/i.test(words)?'bow':
        /\b(?:\w*sword|blade|sabre|saber|rapier|machete|(?:lang|kurz)?schwert)\b/i.test(words)?'sword':
        /\b(?:\w*staff|wand|rod|(?:zauber|wander)?stab)\b/i.test(words)?'staff':
        /\b(?:focus|rune ?book|fetish|orb)\b/i.test(words)?'focus':'';
}

// The class and equipment remain on the sheet after evolution. A public
// display name can refine a known family, never replace it with another.
function weaponForm(w){
    if(!w)return '';
    const named=propType(w.name);
    switch(w.family ?? w.profile?.family){
        case 'unarmed':return '';
        case 'bow':return 'bow';
        case 'precision':return named==='sword'?'sword':'knife';
        case 'heavy_melee':return named==='axe'?'axe':'club';
        case 'melee':return ['knife','axe','spear','club','sword'].includes(named)?named:'sword';
        case 'focus':return named==='staff'?'staff':'focus';
        default:return named || propType(w.family);
    }
}
function armorForm(piece){
    if(!piece)return 'cloth';
    const category=armorClass(piece);
    const words=String(piece.name || '').replace(/_/g,' ');
    if(category==='Heavy')return 'heavy';
    if(category==='Medium')return 'medium';
    if(/\b(?:robes?|gewand|kutte|talar)\b/i.test(words))return 'robe';
    if(category==='Light')return 'light';
    return /\b(?:heavy|plate|chainmail|hauberk|brigandine|cuirass|breastplate|scale mail|kettenhemd|plattenrüstung)\b/i.test(words)?'heavy':'light';
}
function costumeOf(sheet,content){
    const worn=sheet.equipment || {};
    const armor=itemOf(worn.armor,content);
    const shield=[worn.offhand,worn.shield].some(ref=>{
        const item=itemOf(ref,content);
        return item && (item.family==='shield' || item.slot==='shield' || item.profile?.base==='shield' ||
            item.base==='shield' || (!item.family && /\b(shield|buckler|schild)\b/i.test(item.name)));
    });
    const w=weaponOf(sheet,content);
    const book=weaponForm(w)==='focus' && /runebook|rune book/i.test(w.name);
    return {archetype:sheet.class,weapon:weaponForm(w),...(book?{book:true}:{}),armor:armorForm(armor),shield};
}

export function portrait(s, chat, f, content) {
    const e = s.entities?.[f.id];
    if (f.id === 'pc' && e?.sheet) {
        const extra=content?.items ? costumeOf(e.sheet,content) : {archetype:e.sheet.class};
        return {...f,...extra};
    }
    if (!e || f.kind === 'pc' || !visibleHere(s, f.id)) return f;
    const generated = e.source?.kind === 'engine' ? e.source.why : null;
    const first = e.source?.kind === 'narration' ? e.source.msg : null;
    const witnessed = Number.isInteger(first) && story(chat?.[first]) &&
        chat[first].extra.avereth.events?.some(evt => evt.t === 'entity.created' && evt.d?.entity?.id === f.id);
    // Species and the visual description belong to a reported encounter, never a template.
    if (e.kind === 'creature') {
        // Only a present subject can carry the engine's designation.
        // Never promote pack members from another creature's slot or title.
        const fixed=s.encounter?.combatants?.[f.id]?.fixed;
        const rank=fixed?.type ?? e.profile?.type ?? e.type;
        const grade=rank==='boss'||rank==='elite'?rank:undefined;
        const observed=witnessed || ['hunt','wild hunt','encampment'].includes(generated);
        const attack=observed && e.profile?.attack;
        return { ...f, grade, species: observed ? e.species : '', weapon:attack?.weapon===true ? propType(attack.name) : '' };
    }
    const role = knownRole(s, f.id);
    const armed = knownArmament(s,f.id) ?? (generated==='skirmish' ? skirmishProp(e.traits) : '');
    const weapon = propType(armed);
    const label = [f.label,role].filter(Boolean).join(' ');
    const look = publicAppearance(s,e) || (witnessed ? String(e.traits || '').split(/[,;]|\bwith\b/i)[0] : '');
    const dress = costume(look) || costume(label) || (witnessed && /\b(clerk|registrar)\b/i.test(label)
        ? deskCostume(chat, f.id, first) : '');
    const older=/\b(old|older|elderly|gr[ea]y-haired|fifty-odd|sixty-odd|seventy-odd)\b/i.test(look);
    const stout=/\b(stout|heavyset|fat|rotund)\b/i.test(look);
    const person=e.kind==='npc' ? resident(parseInt(hash32(f.id),16),role||f.label,dress,look,older,stout) : null;
    return { ...f,role,dress,older,stout,...(person?{resident:person}:{}),
        ...(weapon?{weapon,book:weapon==='focus' && /rune ?book/i.test(armed)}:{}) };
}
