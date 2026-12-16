const {createRequire}=require('module');const r=createRequire('/opt/node-tools/node_modules/');const acorn=r('acorn');
let src='';process.stdin.on('data',d=>src+=d).on('end',()=>{
 const ast=acorn.parse(src,{ecmaVersion:'latest',sourceType:'module',locations:true});
 const aw=ast.body.find(s=>s.declaration?.id?.name==='applyWorld')?.declaration||ast.body.find(s=>s.id?.name==='applyWorld');
 console.log(src.split('\n').length, aw?aw.loc.end.line-aw.loc.start.line+1:'-', Math.round(src.length/1024)+'KB');
});
