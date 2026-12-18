// Reference family: a composite contract of two steps. A pack fell on a courier in a subarea near the city; the Guild
// pays for the pack thinned (DEFEAT) and the courier's satchel brought back (RECOVER). Partial tier: the hunt alone.
export default {
    id: 'composite',
    weight: 1,
    offers(w) {
        const sites = w.sites().filter((x) => x.ring <= 1);
        const out = [];
        for (const p of w.populations()) {
            const site = sites.find((x) => x.wild.id === p.site.atlas);
            if (!site || p.group[1] < 2) continue;
            const hunt = w.hunt(p);
            const lost = w.recover(site, { name: "a courier's sealed satchel", client: 'the post house', why: `the ${hunt.parts[0].qty === 1 ? p.species : 'pack'} fell on its courier near ${site.name}` }, { partial: false });
            const recover = { ...lost, parts: lost.parts.filter((x) => x.block === 'RECOVER') };
            out.push(w.combine(hunt, recover, {
                partial: { name: 'the attackers dealt with', needs: [0] },
                frame: { title: `Ambush at ${site.name}`, client: 'the post house', why: `Our courier escaped an attack near ${site.name} but lost a sealed satchel. Deal with the attackers and recover the mail.` },
            }));
        }
        return out;
    },
};
