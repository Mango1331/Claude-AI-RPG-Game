import {attacks,pick,preview} from './harness.mjs';
import {signal,inspect} from './signature.mjs';

export function options(ctx) {
    const cue = signal(ctx);
    const regular = pick(ctx,'protect');
    const choices = {regular};
    for (const phase of [regular,...attacks(ctx)]) {
        const one = phase.find(a=>a.kind==='attack');
        if (!one) continue;
        const move = dir=>({kind:'move',dir,target:cue.id});
        for (const p of [phase,[one,move('away')],[move('away'),one],[move('closer'),one]]) {
            const plan = inspect(ctx,p,cue);
            if (!plan) continue;
            if (!plan.danger) choices.safe ??= p;
            if (plan.counter) choices.counter ??= p;
        }
    }
    const prepare = [{kind:'skill',skill:'rogue.blind_angle',dir:'away',target:cue.id}];
    if (ctx.enc.combatants.pc.fixed.actions['rogue.blind_angle'] && preview(ctx,prepare)) choices.prepare=prepare;
    return choices;
}
