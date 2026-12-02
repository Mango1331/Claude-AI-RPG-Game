// Isolierter Vergleich. Liest den gepinnten Quelltext und erzeugt eine zweite, nur im Messprozess importierte Variante.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

export function variantSource(engine) {
    const source = readFileSync(resolve(engine, 'src/v4/action_persistence.js'), 'utf8');
    const digest = createHash('sha256').update(source).digest('hex');
    if (digest !== '5e1656450ce7aca46794279c46b6f39f0a089893d72b306dc67c2b77722ee36e') {
        throw Error('Andere Persistenzbasis');
    }
    const before = 'const frozenSignature = recordSignature(frozen.chat.slice(1));';
    const after = `const reference = frozen.chat.slice(1);
        const wire = JSON.stringify(reference);
        let canonicalReference;
        const frozenSignature = candidate => {
            if (JSON.stringify(candidate) === wire) return true;
            canonicalReference ??= recordSignature(reference);
            return recordSignature(candidate) === canonicalReference;
        };`;
    return source.replace(before, after)
        .replace('recordSignature(saved.slice(1)) !== (frozenSignature ?? recordSignature(snapshot.slice(1)))',
            '!(frozenSignature ? frozenSignature(saved.slice(1)) : recordSignature(saved.slice(1)) === recordSignature(snapshot.slice(1)))')
        .replaceAll('frozenSignature !== recordSignature(active().chat)', '!frozenSignature(active().chat)')
        .replace('recordSignature(active().chat)===frozenSignature', 'frozenSignature(active().chat)');
}
