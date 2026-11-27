'use strict';
const {test}=require('node:test');
const assert=require('node:assert/strict');
const M=require('./model.js');
const fresh=()=>M.initial();
const student=(d,id='u1')=>{d.actor=id;return d};
const first=d=>M.stage(d,'s1');
const mark=(criterion,target,value)=>({criterion,target,value});
const stageConfig={name:'Nova etapa',description:'Trabalho',published:false,due:'2026-11-29T18:00',mode:'individual',late:false,criteria:[{name:'Qualidade',max:10,type:'individual'}]};
test('professor e monitor criam atividades e etapas independentes; aluno e não vinculado não criam',()=>{
 let d=fresh();d.actor='m1';let aid=M.createActivity(d,'t1',{title:'Teste',description:'Descrição',stage:stageConfig});let s=M.addStage(d,aid,{...stageConfig,name:'Etapa 2',mode:'none'});assert.equal(M.activity(d,aid).stages.length,2);assert.equal(M.stage(d,s).s.mode,'none');d.actor='u1';assert.throws(()=>M.addStage(d,aid,stageConfig));d.actor='x1';assert.throws(()=>M.createActivity(d,'t1',{title:'X',stage:stageConfig}));
});
test('envio exige publicação, vínculo, modalidade e grupo autorizado',()=>{
 let d=student(fresh());assert.throws(()=>M.submit(d,'s3','Rascunho'),/publicada/);assert.throws(()=>M.submit(d,'s4','Prova'),/não exige/);d.actor='u3';assert.throws(()=>M.submit(d,'s1','Sem grupo'),/grupo/);d.actor='m1';assert.throws(()=>M.submit(d,'s1','Monitor'),/alunos/);d.actor='x1';assert.throws(()=>M.submit(d,'s5','Sem vínculo'),/alunos/);
});
test('texto e reenvio individual mantêm somente última versão até limite exato',()=>{
 let d=student(fresh());assert.throws(()=>M.submit(d,'s5','  '));M.submit(d,'s5','Versão 1');d.now='2026-11-27T18:00';M.submit(d,'s5','Versão 2');assert.equal(d.responses.length,1);assert.equal(d.responses[0].text,'Versão 2');assert.equal(d.responses[0].late,false);d.now='2026-11-27T18:01';assert.throws(()=>M.submit(d,'s5','Versão 3'),/Reenvio/);assert.equal(d.responses[0].text,'Versão 2');
});
test('primeiro envio após prazo depende da política por etapa; reenvio tardio sempre bloqueado',()=>{
 let d=student(fresh());d.now='2026-12-01T18:00';assert.throws(()=>M.submit(d,'s1','Bloqueado'),/não aceita/);M.submit(d,'s2','Primeira atrasada');assert.equal(d.responses[0].late,true);assert.throws(()=>M.submit(d,'s2','Reenvio'),/Reenvio/);assert.equal(M.status(d,first(d).a,M.stage(d,'s2').s),'Registrada fora do prazo');assert.equal(M.status(d,first(d).a,first(d).s),'Sem resposta · prazo vencido');
});
test('resposta coletiva é única por grupo, reflete para integrantes e não afeta outra etapa',()=>{
 let d=student(fresh());M.submit(d,'s1','Equipe');d.actor='u2';assert.equal(M.response(d,first(d).a,first(d).s).text,'Equipe');M.submit(d,'s1','Versão do colega');assert.equal(d.responses.length,1);assert.equal(d.responses[0].target,'g:g1');assert.equal(M.response(d,first(d).a,M.stage(d,'s2').s),undefined);assert.throws(()=>M.removeMember(d,'g1','u2'),/coletiva/);
});
test('mudança de prazo publicado avisa todos e só afeta a etapa; rascunho e publicação não inventam e-mails',()=>{
 let d=fresh();d.actor='m1';M.configureStage(d,'s1',{due:'2026-11-29T18:00',late:true});assert.equal(d.emails.length,8);assert.ok(d.emails.every(e=>e.time===d.now&&e.event.startsWith('CA12.6')));assert.equal(M.stage(d,'s2').s.due,'2026-11-30T18:00');M.configureStage(d,'s1',{due:'2026-11-29T18:00',late:true});assert.equal(d.emails.length,8);M.configureStage(d,'s3',{due:'2026-12-03T18:00',late:false,published:true});assert.equal(d.emails.length,8);
});
test('configuração de grupos exige limites e máximo não pode encolher abaixo de grupo existente',()=>{
 let d=fresh(),g=M.activity(d,'a1').groups;assert.throws(()=>M.configureGroups(d,'a1',{...g,min:4,max:3}));assert.throws(()=>M.configureGroups(d,'a1',{...g,min:1,max:1}),/tamanho/);assert.equal(M.activity(d,'a1').groups.max,3);
});
test('exclusividade por atividade, capacidade, ingresso aberto e habilitação por atividade',()=>{
 let d=student(fresh());assert.throws(()=>M.createGroup(d,'a1','Outro',true),/já integra/);d.actor='u3';M.joinGroup(d,'g1');d.actor='u4';assert.throws(()=>M.joinGroup(d,'g1'),/vagas/);assert.equal(M.groups(d,'a1')[0].members.length,3);d.actor='p1';M.configureGroups(d,'a1',{...M.activity(d,'a1').groups,create:false,join:false});d.actor='u4';assert.throws(()=>M.createGroup(d,'a1','Novo',true),/desabilitada/);assert.throws(()=>M.joinGroup(d,'g1'),/não permitido/);
});
test('criador adiciona sem aceite mas não remove; saída transfere gestão e exclui grupo vazio',()=>{
 let d=student(fresh());M.addMember(d,'g1','u3');assert.ok(M.groupOf(d,'a1','u3'));assert.throws(()=>M.removeMember(d,'g1','u2'),/não pode remover/);M.removeMember(d,'g1','u1');assert.equal(M.groups(d,'a1')[0].creator,'u2');d.actor='u2';M.removeMember(d,'g1','u2');assert.equal(M.groups(d,'a1')[0].creator,'u3');d.actor='u3';M.removeMember(d,'g1','u3');assert.equal(M.groups(d,'a1').length,0);
});
test('fim de formação bloqueia alunos mas permite movimentação por monitor; não excede máximo',()=>{
 let d=student(fresh());d.now='2026-11-27T12:00';M.addMember(d,'g1','u3');d.now='2026-11-27T12:01';assert.throws(()=>M.toggleGroup(d,'g1'),/encerrado/);assert.throws(()=>M.removeMember(d,'g1','u1'),/encerrado/);d.actor='m1';let gid=M.createGroup(d,'a1','Apoio',false);M.addMember(d,gid,'u1');assert.equal(M.groupOf(d,'a1','u1').id,gid);assert.equal(M.groups(d,'a1').find(g=>g.id==='g1').creator,'u2');
});
test('sorteio preserva existentes, equilibra tamanhos, respeita min/max e só aplica após confirmação',()=>{
 let d=fresh();let old=JSON.stringify(M.groups(d,'a1'));let preview=M.draw(d,'a1');assert.equal(JSON.stringify(M.groups(d,'a1')),old);assert.equal(preview.result.length,2);assert.deepEqual(preview.result.map(g=>g.length),[3,3]);M.confirmDraw(d,preview);assert.equal(JSON.stringify(M.groups(d,'a1')[0]),JSON.stringify(JSON.parse(old)[0]));assert.equal(new Set(M.groups(d,'a1').flatMap(g=>g.members)).size,8);assert.throws(()=>M.confirmDraw(d,preview),/mudaram/);
});
test('sorteio impossível informa limitação sem alterar grupos',()=>{
 let d=fresh();M.configureGroups(d,'a1',{...M.activity(d,'a1').groups,min:3,max:3});M.addMember(d,'g1','u3');let before=JSON.stringify(d.groups);assert.throws(()=>M.draw(d,'a1'),/Não é possível/);assert.equal(JSON.stringify(d.groups),before);
});
test('nota coletiva exige grupos e máximos positivos',()=>{
 let d=fresh();assert.throws(()=>M.addStage(d,'a2',{...stageConfig,criteria:[{name:'Equipe',max:10,type:'group'}]}),/grupos/);assert.throws(()=>M.addStage(d,'a1',{...stageConfig,criteria:[{name:'Zero',max:0,type:'individual'}]}),/positiva/);
});
test('grade é atômica, valores de 0 ao máximo; exclusão não equivale a zero',()=>{
 let d=fresh();M.saveMarks(d,'s1',[mark('c1','u:u1','3')]);let before=JSON.stringify(first(d).s.marks);let error;try{M.saveMarks(d,'s1',[mark('c1','u:u1','4'),mark('c2','g:g1','5')])}catch(e){error=e}assert.equal(error.cells[0],'c2|g:g1');assert.equal(JSON.stringify(first(d).s.marks),before);M.saveMarks(d,'s1',[mark('c1','u:u1','0')]);assert.equal(first(d).s.marks['c1|u:u1'],0);M.saveMarks(d,'s1',[mark('c1','u:u1','')]);assert.equal(first(d).s.marks['c1|u:u1'],undefined);
});
test('monitor consulta rascunho mas não lança, altera extras ou publica',()=>{
 let d=fresh();M.saveMarks(d,'s1',[mark('c1','u:u1',5)]);d.actor='m1';assert.equal(M.result(d,first(d).a,first(d).s,'u1').criteria[0].value,5);assert.throws(()=>M.saveMarks(d,'s1',[mark('c1','u:u1',6)]));assert.throws(()=>M.extra(d,'s1',{target:'u:u1',value:1,reason:'X'}));assert.throws(()=>M.publishGrades(d,'s1'));
});
test('nota independente de resposta, soma limitada; extras individuais e coletivos separados',()=>{
 let d=fresh();M.saveMarks(d,'s1',[mark('c1','u:u1',5),mark('c2','g:g1',4)]);M.extra(d,'s1',{target:'u:u1',value:2,reason:'Participação'});M.extra(d,'s1',{target:'g:g1',value:1,reason:'Cooperação'});let r=M.result(d,first(d).a,first(d).s,'u1');assert.equal(r.total,10);assert.equal(r.extras.length,2);assert.equal(M.result(d,first(d).a,first(d).s,'u2').total,5);assert.equal(M.result(d,first(d).a,first(d).s,'u3').total,0);M.saveMarks(d,'s4',[mark('c5','u:u1',7)]);assert.equal(M.result(d,M.stage(d,'s4').a,M.stage(d,'s4').s,'u1').total,7);assert.equal(d.responses.length,0);
});
test('publicação conta ausências; correção publicada notifica somente afetados e não exige republicação',()=>{
 let d=fresh();M.saveMarks(d,'s1',[mark('c1','u:u1',5),mark('c2','g:g1',3)]);assert.deepEqual(M.missing(d,'s1'),{students:7,groups:0});assert.equal(d.emails.length,0);M.publishGrades(d,'s1');assert.equal(d.emails.length,0);M.saveMarks(d,'s1',[mark('c2','g:g1',4)]);assert.equal(d.emails.length,2);assert.deepEqual(d.emails.map(e=>e.to).sort(),['bruno@teste.local','diego@teste.local']);M.saveMarks(d,'s1',[mark('c2','g:g1',4)]);assert.equal(d.emails.length,2);M.saveMarks(d,'s1',[mark('c1','u:u3',4)]);assert.equal(d.emails.length,3);assert.equal(d.emails[2].to,'elisa@teste.local');M.extra(d,'s1',{target:'u:u1',value:1,reason:'Extra'});let eid=first(d).s.extras[0].id;M.extra(d,'s1',{id:eid,target:'u:u1',value:2,reason:'Extra revisto'});M.removeExtra(d,'s1',eid);assert.equal(d.emails.length,6);assert.equal(first(d).s.gradesPublished,true);
});
test('avanço do relógio não gera e-mails; estado sem resposta não se aplica a prova',()=>{
 let d=fresh();d.now='2027-01-01T00:00';assert.equal(d.emails.length,0);let {a,s}=M.stage(d,'s4');assert.equal(M.status(d,a,s,'u1'),'Não exige resposta');
});
