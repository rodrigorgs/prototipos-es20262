// Smoke test do renderizador e da confirmação, sem serviços ou navegador.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const nodes={app:{innerHTML:''},feedback:{textContent:'',className:''}},handlers={},saved={};
const sandbox={URL,location:{href:'http://localhost:8000/prototipo2/grupo01/'},localStorage:{getItem:key=>saved[key]||null,setItem:(key,value)=>saved[key]=value},document:{getElementById:id=>nodes[id],addEventListener:(event,callback)=>handlers[event]=callback,querySelector:()=>({scrollIntoView(){}})},setTimeout:()=>1,clearTimeout(){}};
vm.createContext(sandbox);
for(const file of ['core.js','app.js'])vm.runInContext(fs.readFileSync(__dirname+'/'+file,'utf8'),sandbox);
const run=source=>vm.runInContext(source,sandbox);
for(const uid of ['admin','prof','monitor','ana','fabio']){
 run(`engine.perform('login',{uid:'${uid}'});selected='t1';render()`);
 for(const page of uid==='admin'?['admin']:['turmas','atividades','notas','cronograma','notificacoes']){
  run(`page='${page}';render()`);assert(nodes.app.innerHTML.includes('<main>'));assert(!nodes.app.innerHTML.includes('undefined'));
 }
}
run("engine.perform('login',{uid:'ana'});selected='t1';page='atividades';render()");
assert(!nodes.app.innerHTML.includes('Validação do protótipo'),'Etapa em rascunho não deve entrar no DOM do aluno');
assert(!nodes.app.innerHTML.split('<details class="panel tools">')[0].includes('Banco de Dados'),'Turma alheia não deve entrar no DOM do aluno');
handlers.click({target:{closest:()=>({dataset:{action:'reset',id:''}})}});
assert(nodes.app.innerHTML.includes('role="alertdialog"'),'Restauração exige confirmação na própria página');
handlers.click({target:{closest:()=>({dataset:{action:'confirmOperation'}})}});
assert.equal(run('engine.s.session'),null);
assert.equal(run('engine.s.now'),'2026-11-26T09:00');
assert(nodes.app.innerHTML.includes('Entrar com Google · simulação'));
console.log('PASS: telas nos quatro perfis e duas turmas, privacidade do DOM e restauração por confirmação interna.');
