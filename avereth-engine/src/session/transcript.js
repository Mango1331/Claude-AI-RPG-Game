// Transcript interchange between the standalone session and SillyTavern.
//
// The campaign log lives in the transcript itself (events on messages), so a SillyTavern chat file and a session save
// are the same data in two envelopes. A campaign started in SillyTavern can be continued in the standalone client and
// carried back: no conversion of events, only of the envelope.
//
//   SillyTavern .jsonl: line 1 = {user_name, character_name, create_date, chat_metadata}, then one message per line
//   session save      : {format: 'avereth-session', version, meta: {id, title, created, updated, chat_metadata}, chat}
import { SESSION_FORMAT, SESSION_VERSION } from './session.js';
import { campaignSupport } from '../v4/runtime.js';
import { foldChat, foldBlock, hasCampaign } from '../host.js';

const HEADER_KEYS = ['user_name', 'character_name', 'create_date', 'chat_metadata'];

/** Parse a SillyTavern chat export (.jsonl text) into a session save. Throws with a player-facing reason. */
export function fromSillyTavern(text, { title = null } = {}) {
    const lines = String(text || '').split(/\r?\n/).filter((l) => l.trim());
    if (!lines.length) throw new Error('The file is empty.');
    let header, messages;
    try {
        header = JSON.parse(lines[0]);
        messages = lines.slice(1).map((l) => JSON.parse(l));
    } catch {
        throw new Error('The file is not a SillyTavern chat export (.jsonl).');
    }
    if (!HEADER_KEYS.some((k) => k in header) || Array.isArray(header)) {
        // a headerless export: every line is a message
        messages = [header, ...messages];
        header = {};
    }
    const chat = messages.filter((m) => m && typeof m === 'object' && typeof m.mes === 'string');
    if (!chat.length || !hasCampaign(chat)) throw new Error('The chat holds no Avereth campaign.');
    const block = campaignSupport(chat);
    if (block) throw new Error(block.notice);
    const blocked = foldBlock(foldChat(chat));
    if (blocked) throw new Error(blocked.notice);
    return {
        format: SESSION_FORMAT, version: SESSION_VERSION,
        meta: {
            id: `st-${Date.now().toString(36)}`,
            title: title || `${header.character_name || 'Avereth'} · imported`,
            created: header.create_date || new Date().toISOString(), updated: null,
            chat_metadata: header.chat_metadata || {}, imported_from: 'sillytavern',
            user_name: header.user_name || 'User',
        },
        chat,
    };
}

/** A session save as a SillyTavern chat export (.jsonl): import it in ST under the Avereth narrator card. */
export function toSillyTavern(save, { userName = 'User', characterName = 'Avereth' } = {}) {
    if (save?.format !== SESSION_FORMAT) throw new Error('Not an Avereth session save.');
    const header = {
        user_name: save.meta?.user_name || userName, character_name: characterName,
        create_date: save.meta?.created || new Date().toISOString(), chat_metadata: save.meta?.chat_metadata || {},
    };
    return [header, ...save.chat].map((x) => JSON.stringify(x)).join('\n') + '\n';
}

/** Read either envelope. */
export function readSave(text) {
    const trimmed = String(text || '').trimStart();
    if (trimmed.startsWith('{"format":') || trimmed.startsWith('{\n')) {
        try {
            const json = JSON.parse(trimmed);
            if (json.format === SESSION_FORMAT) return json;
        } catch { /* a JSONL file whose first line looks like an object */ }
    }
    return fromSillyTavern(text);
}
