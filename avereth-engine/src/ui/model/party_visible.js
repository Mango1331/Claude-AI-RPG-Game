// Display adapters. Availability on send, the NPC's decision and the text they receive remain the engine's.
import { partyControls as controls, tacticOptions as options } from '../../v4/party_actions.js';
import { knownHandle, visibleHere, visiblePeople } from './visibility.js';

export function partyControls(s, content) {
    // All invitations, payments, conversations and calls for help start with a present person.
    // The party itself remains known at a distance, including the option to remove a member.
    const scene = { ...s.scene, present: ['pc', ...visiblePeople(s)] };
    return controls({ ...s, scene }, content, id => knownHandle(s, content, id));
}

export function tacticOptions(s, who, content) {
    if (!visibleHere(s, who)) return [];
    return options(s, who, content, id => knownHandle(s, content, id))
        .filter(o => !o.target || o.target === 'pc' || visibleHere(s, o.target));
}
