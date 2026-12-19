// Costumes are keyed by visible species, never by a dungeon slot, anchor,
// private role, hidden name, elite flag or encounter id.
const types = ['goblin','scout','warband','brute','chief','shaman','ogre','gravekeeper','bones',
    'ghoul','ghast','lord','beetle','queen','slime','wisp'];
export const castType=index=>index===21?'warden':index===7?'skeleton':types[index-48];

export function creatureIndex(words) {
    const id=type=>48+types.indexOf(type);
    const s=words.toLowerCase().replace(/_/g,' ');
    if (/\b(?:goblins?|gobs?|palisade chief|moss shaman)\b/.test(s)) {
        if (/chief|chieftain/.test(s))return id('chief');
        if (/shaman|mystic|hexer|caster/.test(s))return id('shaman');
        if (/brute/.test(s))return id('brute');
        if (/warrior|spearman|guard|krieger/.test(s))return id('warband');
        if (/scout|lookout|sentry|späher/.test(s))return id('scout');
        return id('goblin');
    }
    if (/\b(?:ogres?|oger|trolls?)\b/.test(s))return id('ogre');
    if (/skeleton|skeletal|skelett|risen bones|animated bones|bone warrior|bone walker/.test(s)) {
        if (/armou?red|plate|warden|knight|gepanzert/.test(s))return 21;
        if (/gravekeeper/.test(s))return id('gravekeeper');
        if (/risen bones/.test(s))return id('bones');
        return 7;
    }
    if (/ghoul lord|ossuary lord/.test(s))return id('lord');
    if (/ghast/.test(s))return id('ghast');
    if (/ghoul|zombie|(?:flesh|corpse) eater/.test(s))return id('ghoul');
    if (/beetle queen|glimmer queen/.test(s))return id('queen');
    if (/beetle|käfer/.test(s))return id('beetle');
    if (/slime|ooze|schleim|jelly/.test(s))return id('slime');
    if (/\b(?:spirits?|wisp|geist|ghosts?|spectre|specter|wraith)\b/.test(s))return id('wisp');
    return null;
}
