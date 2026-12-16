// Reference family: the general hunt (ENT-420). Every population in reach is an offer; the engine counts any grown
// animal of its family in the hunt's region (guild.js huntWhyNot). The frame names where it was reported, not a condition.
export default {
    id: 'hunt',
    weight: 3,
    offers(w) {
        return w.populations().map((p) => w.hunt(p));
    },
};
