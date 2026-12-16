// Reference family: the clearance of a Dungeon level the Guild knows (living.js clearDone). The core offers a level only
// while its instance is not cleared; a contract taken holds for the next instance after a clear by others.
export default {
    id: 'clear',
    weight: 2,
    offers(w) {
        return w.levels().map((lv) => w.clear(lv));
    },
};
