// Reference family: item recovery. A thing lost at a landmark in reach (atlas site, ruin, height, wood); the full goal is
// the thing in his hands at the turn-in (RECOVER, found anywhere it counts), the landmark only a hint
// (REACH), with no payment just for arrival. The things are frame data of this family: the engine binds them to the landmark, never to a text.
const THINGS = {
    R: { name: "a surveyor's brass compass", client: 'a surveyor of the road wardens', why: 'dropped while the ruin was mapped' },
    H: { name: "a shepherd's carved horn", client: 'a hill shepherd', why: 'lost when the flock scattered on the height' },
    F: { name: "a forester's marking axe", client: 'the forester of the wood', why: 'left behind when a storm broke over the wood' },
    mill: { name: "the miller's tally book", client: 'the miller', why: 'it went missing when the mill was left in a hurry' },
    farm: { name: 'a brass grain seal', client: 'a tenant farmer', why: 'it fell from a cart on the farm track' },
    shrine: { name: "a pilgrim's votive lamp", client: 'a pilgrim of the road', why: 'set down at the shrine and never taken up again' },
    hut: { name: "a trapper's oilskin satchel", client: 'a trapper', why: 'left in the hut when the weather turned' },
};

export default {
    id: 'recover', ranks: ['Novice', 'Proven'],
    weight: 1,
    offers(w) {
        return w.sites().filter((site) => site.ring <= w.radius).map((site) => {
            const thing = THINGS[site.detail] || THINGS[site.type] || null;
            return thing ? w.recover(site, thing, { partial: false }) : null;
        }).filter(Boolean);
    },
};
