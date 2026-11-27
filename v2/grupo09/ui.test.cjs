// Verifica renderização e isolamento de conteúdo sem dependência de navegador.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const nodes={},ctx=vm.createContext({crypto:require('node:crypto').webcrypto,Date,URL,URLSearchParams,localStorage:{getItem:()=>null,setItem(){}},location:{origin:'http://localhost:8000',pathname:'/prototipo2/grupo09/',search:''},document:{querySelector:s=>nodes[s]??={innerHTML:'',textContent:'',style:{},addEventListener(){}},addEventListener(){}},setTimeout(){},clearTimeout(){}});
vm.runInContext(fs.readFileSync(__dirname+'/core.js','utf8'),ctx);vm.runInContext(fs.readFileSync(__dirname+'/app.js','utf8'),ctx);
const run=s=>vm.runInContext(s,ctx),P=run('Pauta');
(async()=>{
  let renders=0;
  for(const uid of ['ana','bruno','clara','paulo','maria','admin','novo']){
    await P.act('persona',{userId:uid});
    for(const v of ['dashboard','classes','grades','notifications','tools','admin']){run(`view='${v}';render()`);renders++;assert.ok(nodes['#main'].innerHTML.length>0);}
    for(const c of P.db.classes.filter(c=>c.roles[uid]))for(const t of ['overview','timeline','groups','people','settings']){run(`cid='${c.id}';tab='${t}';view='class';render()`);renders++;}
  }
  await P.act('persona',{userId:'ana'});run("view='class';cid='es';tab='timeline';render()");assert.doesNotMatch(nodes['#main'].innerHTML,/Reflexão individual/);assert.match(nodes['#main'].innerHTML,/precisa participar de um grupo/);
  await P.act('persona',{userId:'maria'});await P.act('grade',{stageId:'s3',userId:'ana',score_c4:'7.0',extra:'0.5',feedback:'FEEDBACK-RASCUNHO'});
  await P.act('persona',{userId:'ana'});run("view='grades';render()");assert.doesNotMatch(nodes['#main'].innerHTML,/FEEDBACK-RASCUNHO/);
  await P.act('persona',{userId:'maria'});await P.act('publishGrades',{stageId:'s3'});await P.act('grade',{stageId:'s3',userId:'ana',score_c4:'9.0',extra:'0.0',feedback:'ALTERACAO-PENDENTE'});
  await P.act('persona',{userId:'ana'});run("render()");assert.match(nodes['#main'].innerHTML,/FEEDBACK-RASCUNHO/);assert.doesNotMatch(nodes['#main'].innerHTML,/ALTERACAO-PENDENTE/);assert.match(nodes['#main'].innerHTML,/7,5/);
  await P.act('persona',{userId:'bruno'});run("render()");assert.doesNotMatch(nodes['#main'].innerHTML,/FEEDBACK-RASCUNHO|ALTERACAO-PENDENTE/);
  console.log(`OK — ${renders} renderizações e isolamento de etapas, rascunhos e notas de colegas.`);
})().catch(e=>{console.error(e);process.exitCode=1});
