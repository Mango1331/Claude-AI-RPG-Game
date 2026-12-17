// One browser frame for all pending stage work. One-shot callbacks, just like
// rAF: a job may cancel a later job in the same frame or enqueue the next one.
// No permanent ticker, polling, hidden frames or accumulated simulation steps.
export function animationClock(env) {
    const jobs=new Map();
    let next=0, frame=null, listening=false;
    function arm(){
        if(frame===null && jobs.size && !env.document?.hidden)frame=env.requestAnimationFrame(flush);
    }
    function visibility(){
        if(frame!==null){env.cancelAnimationFrame(frame);frame=null;}
        arm();
    }
    function sleep(){
        if(jobs.size)return;
        if(frame!==null)env.cancelAnimationFrame(frame);
        frame=null;
        if(listening)env.document?.removeEventListener('visibilitychange',visibility);
        listening=false;
    }
    function flush(now){
        frame=null;
        if(env.document?.hidden)return;
        const through=next;
        for(const [id,job] of jobs){
            if(id>through)break;
            jobs.delete(id);
            try{job(now);}catch(error){console.warn('[Avereth] Animation',error);}
        }
        sleep();
    }
    return {
        request(job){
            if(!listening){env.document?.addEventListener('visibilitychange',visibility);listening=true;}
            jobs.set(++next,job);
            arm();
            return next;
        },
        cancel(id){if(jobs.delete(id))sleep();}
    };
}
export const stageClock=animationClock(globalThis);
