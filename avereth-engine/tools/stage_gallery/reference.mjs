// The comparison runs the projection code from the shipped III commit.
// Only renderer entry points enter the offline build. No development host.
import {execFileSync} from 'node:child_process';
import {mkdtempSync,readFileSync,writeFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join,resolve} from 'node:path';

const previous='b27ca6c688d962d7d7fad643cbfb4ee66149d534';
export function reference(home,dest,exe){
    const dir=mkdtempSync(join(tmpdir(),'av-iii-'));
    try{
        const archive=execFileSync('git',['archive',previous,'src'],{cwd:resolve(home,'../..'),maxBuffer:90*1024*1024});
        execFileSync('tar',['xf','-','-C',dir],{input:archive});
        const entry=join(dir,'reference.js');
        writeFileSync(entry,[
            ['combat-motion','playSequence'],['combat-art','battleArt'],['voyage','playVoyage'],
            ['interlude','playCounter'],['rewards','playPlate'],['continuity','camera,breathe']
        ].map(([file,names])=>'export {'+names+'} from "./src/ui/stage/'+file+'.js";').join('\n'));
        execFileSync(exe,[entry,'--bundle','--global-name=BeforeIII','--format=iife','--target=es2022',
            '--define:import.meta.url=document.baseURI','--outfile='+join(dest,'iii.js'),'--minify','--charset=utf8','--legal-comments=none']);
        writeFileSync(join(dest,'iii.css'),['frame','combat','voyage','interlude','rewards']
            .map(key=>readFileSync(join(dir,'src/ui/stage/'+key+'.css'),'utf8')).join('\n'));
    }finally{rmSync(dir,{recursive:true,force:true});}
}
