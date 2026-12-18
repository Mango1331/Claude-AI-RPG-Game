// Reference family: the general hunt (ENT-420). Every population in reach is an offer; the engine counts any grown
// animal of its family in the hunt's region (guild.js huntWhyNot). The frame names where it was reported, not a condition.
export default {
    id: 'hunt',
    weight: 3,
    offers(w) {
        return w.populations().map(p => {
            const job = w.hunt(p), board = w.content.rules.fe?.board;
            // Relative weights inside the one hunt family. No level-one quota on later boards.
            if (board?.entry && p.levels[1] <= 7 && p.group[1] >= 4) job.weight = 0.6;
            if (board?.danger && p.group[0] > 1) job.weight = 1.5;
            return job;
        });
    },
};
