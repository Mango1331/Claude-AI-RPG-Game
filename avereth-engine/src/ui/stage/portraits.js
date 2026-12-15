import { weaponOf } from '../../derived.js';
import { hash32 } from '../../util.js';
import { visibleHere, knownRole } from '../model/visibility.js';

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
    return /\b(?:dagger|knife|dirk|messer|dolch)\b/i.test(words)?'knife':
        /\b(?:spear|pike|lance|speer|javelin)\b/i.test(words)?'spear':
        /\b(?:(?:battle|war|wood|hand|great)?axe?|hatchet|axt)\b/i.test(words)?'axe':
        /\b(?:club|mace|\w*hammer|cudgel|keule)\b/i.test(words)?'club':
        /\b(?:(?:long|short)?bow|bogen)\b/i.test(words)?'bow':
        /\b(?:\w*sword|blade|sabre|saber|rapier|schwert)\b/i.test(words)?'sword':
        /\b(?:\w*staff|wand|rod|stab)\b/i.test(words)?'staff':
        /\b(?:focus|fetish|orb)\b/i.test(words)?'focus':'';
}

export function portrait(s, chat, f, content) {
    const e = s.entities?.[f.id];
    if (f.id === 'pc' && content?.items) {
        const held = weaponOf(e?.sheet,content);
        return {...f, weapon:propType(held?.name) || propType(held?.family)};
    }
    if (!e || f.kind === 'pc' || !visibleHere(s, f.id)) return f;
    const role = knownRole(s, f.id);
    const first = e.source?.kind === 'narration' ? e.source.msg : null;
    const witnessed = Number.isInteger(first) && story(chat?.[first]) &&
        chat[first].extra.avereth.events?.some(evt => evt.t === 'entity.created' && evt.d?.entity?.id === f.id);
    // Species and the visual description belong to a reported encounter, never a template.
    if (e.kind === 'creature') {
        const attack=witnessed && e.profile?.attack;
        return { ...f, species: witnessed ? e.species : '', weapon:attack?.weapon===true ? propType(attack.name) : '' };
    }
    const label = [f.label,role].filter(Boolean).join(' ');
    const look = witnessed ? String(e.traits || '').split(/[,;]|\bwith\b/i)[0] : '';
    const dress = costume(look) || costume(label) || (witnessed && /\b(clerk|registrar)\b/i.test(label)
        ? deskCostume(chat, f.id, first) : '');
    return { ...f, role, dress, older:/\b(old|older|elderly|gr[ea]y-haired|fifty-odd|sixty-odd|seventy-odd)\b/i.test(look),
        stout:/\b(stout|heavyset|fat|rotund)\b/i.test(look) };
}
