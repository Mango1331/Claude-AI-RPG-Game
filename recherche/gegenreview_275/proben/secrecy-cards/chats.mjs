// the archive set of the scan: fixtures, User20, chats under testrun_10b
import { fixture, loadJsonl } from './lib.mjs';
export function chatSet() {
    const out = [];
    out.push(['fx:user20_270', fixture('tests/v4/fixtures/user20_270.json.gz').chat]);
    const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
    for (const [k, v] of Object.entries(SC)) out.push([`fx:${k}`, v.chat]);
    const files = [
        'user-20261129-173129-270/originals/chat.jsonl',
        'user-20261129-004725-268/originals/chat.jsonl',
        'user-20261128-163231-265/originals_266/chat.jsonl.gz',
        'user-20261128-051828-263/originals/chat.jsonl',
        'user-20261126-233937-220/originals/chat.jsonl',
        'user-20261126-085419-218/originals/chat.jsonl',
        'user-20261126-010332-215/originals/chat.jsonl',
        'user-20261125-212154-213/originals/chat.jsonl',
        'user-20261124-014928-208/originals/chat.jsonl',
        'user-20261123-075443-207/originals/chat.jsonl',
        'user-20261122-161817-205/originals/chat.jsonl',
        'openrouter-20261128-e-rank-263/Mastery/chat.jsonl.gz',
        'openrouter-20261128-e-rank-263/Delve/chat.jsonl.gz',
        'openrouter-20261128-e-rank-263/Pelt/chat.jsonl.gz',
        'openrouter-20261128-e-rank-263/Sale/chat.jsonl.gz',
        'openrouter-20261128-e-rank-263/Return/chat.jsonl.gz',
        'openrouter-20261127-heron-250/chat.jsonl.gz',
        'openrouter-20261127-sage-248/chat.jsonl.gz',
        'openrouter-20261127-oriole-251/chat.jsonl.gz',
        'openrouter-20261127-quill-244/chat.jsonl.gz',
        'openrouter-20261127-s-232/chat.jsonl.gz',
        'openrouter-20261127-juniper-249/chat.jsonl.gz',
        'openrouter-20261124-langzeit-211/halloran-211/original-chat.jsonl.gz',
        'archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz',
        'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz',
        'archiv/batch-20261103-103117Z/originals/003-guild-rogue.chat.jsonl.gz',
    ];
    for (const f of files) { try { out.push([f, loadJsonl(f)]); } catch (e) { out.push([f, null, String(e.message)]); } }
    return out;
}
