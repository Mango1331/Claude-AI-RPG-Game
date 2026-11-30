import { content, SC, foldChat } from './lib.mjs';
import { following, membersOf } from '../src/party.js';
for (const id of ['s08_handel', 's09_party']) {
    const s = foldChat(SC[id].chat).state;
    console.log(id, 'at', s.scene.at, 'present', s.scene.present, 'following', JSON.stringify(following(s)), 'members', JSON.stringify(membersOf(s)));
    console.log(' places in town:', Object.values(s.places).filter((p) => p.id.startsWith('loc.alderwatch')).map((p) => `${p.id} "${p.name}" ${p.kind} known=${p.known}`));
    console.log(' last msg is_user?', SC[id].chat.at(-1).is_user, 'events of last', (SC[id].chat.at(-1).extra?.avereth?.events || []).length);
}
