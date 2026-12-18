// Reference family: a concrete single target – the named head (boss or guard) of a Dungeon level. One individual with a
// world identity (dungeon, level, slot); his own end of it after he took the contract fulfils it (objectives.js TARGET).
export default {
    id: 'head',
    weight: 1,
    offers(w) {
        return w.levels().filter(lv => lv.head).map(lv => w.head(lv));
    },
};
