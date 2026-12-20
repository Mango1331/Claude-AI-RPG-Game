// Reference family: item recovery. A thing lost at a landmark in reach (atlas site, ruin, height, wood); the full goal is
// the thing in his hands at the turn-in (RECOVER, found anywhere it counts), the landmark only a hint
// (REACH), with no payment just for arrival. The things are frame data of this family: the engine binds them to the landmark, never to a text.
const THINGS = {
    R: { name: "a surveyor's brass compass", client: 'the road surveyor', why: 'I dropped it while mapping the ruins. Without it, I cannot finish the survey.' },
    H: { name: "a shepherd's carved horn", client: 'a hill shepherd', why: 'I lost it when the flock scattered. I need it to call the sheep home.' },
    F: { name: "a forester's marking axe", client: 'the local forester', why: 'A storm forced us to leave our tools behind. We need the axe to mark trees for cutting.' },
    mill: { name: "the miller's tally book", client: 'the miller', why: 'I had to leave the mill in a hurry. The book lists what we owe each farmer.' },
    farm: { name: 'a brass grain seal', client: 'a tenant farmer', why: 'It fell off a grain cart. I need the seal to certify our next shipment.' },
    shrine: { name: "a pilgrim's votive lamp", client: 'a travelling pilgrim', why: 'I left it at the shrine. It was a gift from my family.' },
    hut: { name: "a trapper's oilskin satchel", client: 'a trapper', why: 'I left it in the hut when the weather turned. My winter trapping permits are inside.' },
};

export default {
    id: 'recover', ranks: ['Novice', 'Proven'],
    weight: 1,
    offers(w) {
        const quests = Object.values(w.s.quests);
        const sites = w.sites();
        const next = [];
        for (const q of quests) {
            if (!q.passage || q.receipt?.branch !== w.branch || q.rank !== w.rank || q.status !== 'completed' ||
                q.receipt.questId !== q.id || Math.floor(q.receipt.minute / 1440) + 1 >= w.day ||
                !w.s.facts?.[q.receipt.reportFact] || quests.some(x => x.source?.predecessor === q.id)) continue;
            const site = sites.find(x => x.atlas === q.passage.atlas && x.ring <= w.radius);
            if (!site) continue;
            const why = q.receipt.metPaths.includes('escort') ? 'The scout reached the crossing. We need the old survey to compare both approaches.'
                : 'The shortcut is open. We need the old survey to mark it on our charts.';
            next.push({ ...w.recover(site, { name: 'the lost route ledger', client: 'the road surveyor', why },
                { partial: false }), predecessor: q.id });
            break;
        }
        return next.concat(sites.filter((site) => site.ring <= w.radius).map((site) => {
            const thing = THINGS[site.detail] || THINGS[site.type] || null;
            return thing ? w.recover(site, thing, { partial: false }) : null;
        }).filter(Boolean));
    },
};
