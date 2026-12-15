// Optional test-only Web Audio tap, confined to the disposable browser page.
// Mirror the game's effects output after the in-game mixer. No system sound,
// microphone or additional call to the player. A silent recording stays silent.
import {spawnSync} from 'node:child_process';
import {renameSync} from 'node:fs';
import assert from 'node:assert/strict';
import {bank} from '../../src/ui/stage/sfx-bank.js';

function listen(bank) {
    const connect=AudioNode.prototype.connect;
    const play=AudioBufferSourceNode.prototype.start;
    const mimeType='audio/webm;codecs=opus';
    if(!MediaRecorder.isTypeSupported(mimeType))throw new Error('Opus capture unavailable');
    let master,recording;
    AudioNode.prototype.connect=function(destination,...args){
        const result=connect.call(this,destination,...args);
        if(this instanceof GainNode && destination===this.context.destination &&
            new Error().stack?.includes('/src/ui/stage/sfx.js'))master=this;
        return result;
    };
    AudioBufferSourceNode.prototype.start=function(...args){
        const result=play.apply(this,args);
        if(recording && this.context===master?.context){
            const name=Object.keys(bank).find(k=>bank[k][0]===args[1] && bank[k][1]===args[2]);
            if(name)recording.cues.push({name,at:Date.now()});
        }
        return result;
    };
    return {
        begin(){
            if(!master)throw new Error('No stage mixer after player gesture');
            const output=master.context.createMediaStreamDestination();
            connect.call(master,output);
            const recorder=new MediaRecorder(output.stream,{mimeType});
            const data=[];
            recorder.ondataavailable=e=>data.push(e.data);
            recording={master,output,recorder,data,cues:[],at:Date.now()};
            recorder.start();
        },
        async end(){
            const {master,output,recorder,data,cues,at}=recording;
            recording=null;
            await new Promise((ok,fail)=>{
                recorder.onstop=ok;recorder.onerror=fail;
                recorder.stop();
            });
            master.disconnect(output);
            output.stream.getTracks().forEach(track=>track.stop());
            const url=await new Promise((ok,fail)=>{
                const reader=new FileReader();
                reader.onload=()=>ok(reader.result);reader.onerror=fail;
                reader.readAsDataURL(new Blob(data,{type:mimeType}));
            });
            return {at,cues,webm:url.split(',')[1]};
        },
        restore(){
            AudioNode.prototype.connect=connect;
            AudioBufferSourceNode.prototype.start=play;
            if(recording)return this.end();
        },
    };
}

export async function captureStageAudio(page) {
    const tap=await page.evaluateHandle(listen,bank);
    let track;
    return {
        begin:()=>tap.evaluate(s=>s.begin()),
        async end(){track=await tap.evaluate(s=>s.end());},
        finish(file,start){
            const {at,cues,webm}=track;
            track=null;
            const delay=at-start;
            assert.ok(delay>=0 && delay<1000);
            const target=file+'.sound.mp4';
            const p=spawnSync('ffmpeg',['-hide_banner','-loglevel','error','-nostdin',
                '-i',file,'-f','webm','-i','pipe:0','-af','aresample=async=1:first_pts=0,adelay='+delay+':all=1,apad',
                '-shortest','-c:v','copy','-c:a','aac','-b:a','128k','-movflags','+faststart','-y',target],
                {input:Buffer.from(webm,'base64')});
            if(p.error)throw p.error;
            assert.equal(p.status,0,p.stderr.toString());
            renameSync(target,file);
            return cues.map(({at,name})=>({ms:at-start,name}));
        },
        async restore(){
            await tap.evaluate(s=>s.restore());
            await tap.dispose();
        },
    };
}
