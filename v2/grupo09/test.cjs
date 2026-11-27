const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage={};const ctx=vm.createContext({crypto:require('node:crypto').webcrypto,console,Date,URL,localStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}});
vm.runInContext(fs.readFileSync(__dirname+'/core.js','utf8'),ctx);
const P=vm.runInContext('Pauta',ctx),a=(action,v)=>P.act(action,v),data=()=>JSON.parse(JSON.stringify(P.db));
let count=0;function ok(condition,message){assert.ok(condition,message);count++;}
async function rejects(action,v,pattern){await assert.rejects(()=>a(action,v),pattern);count++;}
const as=(userId)=>a('persona',{userId});
const reset=()=>a('reset');
(async()=>{
// Publicação agendada e identidade sem senha.
ok(!P.visible(P.stage('s2')),'Etapa futura deve estar oculta');
await as('novo');ok(!P.user().complete);await rejects('joinClass',{code:'PAUTA26'},/cadastro/);await a('onboard',{name:'Nina',reg:'900'});ok(P.user().complete);
await a('logout');await a('google',{email:'primeiro@exemplo.test'});ok(!P.user().complete);await a('onboard',{name:'Primeiro',reg:'901'});const fresh=P.user().id;
await rejects('createClass',{name:'Não',semester:'2027.1',description:'Não'},/autorizados/);await a('joinClass',{code:'https://localhost:8000/prototipo2/grupo09/?join=PAUTA26'});ok(P.role('es')==='student');
await as('admin');await a('authorize',{userId:fresh});await rejects('post',{classId:'es',text:'Não'},/Administrador/);await as(fresh);await a('createClass',{name:'Nova',semester:'2027.1',description:'Turma autorizada'});ok(P.role(P.db.classes.at(-1).id)==='professor');
// Gestão de usuários exclusiva do professor; notas/grupos impedem remoção.
await reset();await as('maria');await rejects('member',{classId:'es',userId:'novo',role:'student'},/Somente o professor/);await a('post',{classId:'es',text:'Monitor pode publicar'});ok(P.db.posts.length===2);
await as('paulo');await rejects('removeUser',{classId:'es',userId:'bruno'},/grupo/);await a('member',{classId:'es',userId:'ana',role:'monitor',name:'Ana Santos',reg:'2026001'});ok(P.role('es')==='professor');await as('ana');ok(P.role('es')==='monitor'&&P.role('bd')==='monitor');
// Criação de etapas, edição antes de envios, pelo menos uma etapa e critérios válidos.
await reset();await as('maria');const base={classId:'es',activityTitle:'Nova atividade',title:'Etapa A',description:'Descrição',publish:'2026-11-26T09:00',due:'2026-12-10T09:00',mode:'individual',submission:'yes',late:'no',weight:'1.0',model:'students',max:'2',groupDue:'2026-11-30T09:00'};
await rejects('createActivity',{...base,activityTitle:''},/obrigatório/);await rejects('createActivity',{...base,mode:'group',groupDue:''},/prazo de grupos/);await a('createActivity',base);const actId=P.db.activities.at(-1).id,stageId=P.db.stages.at(-1).id;ok(P.db.notifications.length===3&&P.db.emails.length===3);
await rejects('removeStage',{stageId},/pelo menos/);await a('addStage',{...base,title:'Etapa B',activityId:actId});const stageB=P.db.stages.at(-1).id;ok(P.stages(actId).length===2);await a('removeStage',{stageId:stageB});ok(P.stages(actId).length===1);
await rejects('criterion',{stageId,name:'Inválido',type:'group',min:'0',max:'10',weight:'1'},/apenas/);await rejects('criterion',{stageId,name:'Inválido',type:'individual',min:'5',max:'5',weight:'1'},/menor/);await rejects('criterion',{stageId,name:'Inválido',type:'individual',min:'0',max:'10',weight:'0'},/maior/);await rejects('criterion',{stageId,name:'Inválido',type:'individual',min:'0',max:'10.25',weight:'1'},/decimal/);
// Grupos são da atividade: limite, ingresso fechado, prazo, adição manual, avisos.
await reset();await as('ana');await a('joinGroup',{groupId:'g1'});ok(P.groupOf('req').id==='g1');ok(P.db.notifications.length===2&&P.db.emails.length===2);
await as('bruno');await a('openGroup',{groupId:'g1',open:'no'});await as('clara');await rejects('joinGroup',{groupId:'g1'},/fechado/);await as('bruno');await a('addMember',{groupId:'g1',userId:'clara'});ok(P.group('g1').members.length===3);
await a('openGroup',{groupId:'g1',open:'yes'});await as('paulo');await rejects('groupConfig',{activityId:'req',model:'students',max:'2',groupDue:'2026-11-29T18:00'},/excedido/);await a('createGroup',{activityId:'req',name:'Equipe B',open:'yes'});const newGroup=P.db.groups.at(-1).id;
await a('moveMember',{activityId:'req',groupId:newGroup,userId:'clara'});ok(P.groupOf('req','clara').id===newGroup);await a('groupConfig',{activityId:'req',model:'students',max:'2',groupDue:'2026-11-29T18:00'});
await as('novo');await a('onboard',{name:'Nina',reg:'900'});await a('joinClass',{code:'PAUTA26'});await rejects('joinGroup',{groupId:'g1'},/Limite/);await a('clock',{clock:'2026-11-30T09:00'});await rejects('joinGroup',{groupId:newGroup},/Prazo/);await rejects('createGroup',{activityId:'req',name:'Tarde',open:'yes'},/Prazo/);
// Envio coletivo texto/anexo, confirmação de reenvio, versão única e proibições.
await reset();await as('ana');await rejects('submit',{stageId:'s1',text:'Resposta'},/grupo/);await rejects('submit',{stageId:'s2',text:'Futuro'},/publicada/);await rejects('submit',{stageId:'s3',text:'Prova'},/não prevê/);await a('joinGroup',{groupId:'g1'});
const file={name:'trabalho.txt',type:'text/plain',data:'data:text/plain;base64,VGVzdGU='};await a('submit',{stageId:'s1',text:'Resposta da equipe',file});ok(P.submission(P.stage('s1')).text==='Resposta da equipe');ok(P.db.submissions[0].members.length===2);ok(P.db.notifications.some(m=>m.event.startsWith('Entrega')));
await rejects('submit',{stageId:'s1',text:'Substituir'},/Confirme/);await a('submit',{stageId:'s1',text:'Versão 2',confirmed:true});ok(P.db.submissions.length===1&&P.db.submissions[0].file===null);await as('bruno');ok(P.submission(P.stage('s1')).text==='Versão 2');await rejects('removeMember',{groupId:'g1',userId:'ana'},/já enviou/);
await as('maria');await rejects('addStage',{...base,activityId:'req'},/envios/);await rejects('deleteGroup',{groupId:'g1'},/envio/);const old=P.db.submissions[0].id;await a('deadline',{stageId:'s1',due:'2026-12-04T18:00'});ok(P.db.submissions[0].id===old);await a('clock',{clock:'2026-12-04T18:01'});await as('ana');await rejects('submit',{stageId:'s1',text:'Tarde',confirmed:true},/Reenvio/);
// Primeiro envio atrasado permitido só na etapa configurada. Nada de penalização automática.
await as('clara');await a('clock',{clock:'2026-12-06T18:01'});await a('submit',{stageId:'s2',text:'Primeiro envio depois do prazo'});ok(P.submission(P.stage('s2')).late);await rejects('submit',{stageId:'s2',text:'Segunda tentativa',confirmed:true},/Reenvio/);
// Notas normalizadas, rascunho, incompletude, ponto extra, arredondamento e limites.
await reset();await as('ana');await a('joinGroup',{groupId:'g1'});await as('maria');await a('groupGrade',{stageId:'s1',groupId:'g1',score_c1:'8.0'});ok(P.draft(P.stage('s1'),'ana').final===null);
await rejects('grade',{stageId:'s1',userId:'ana',score_c2:'5.1',extra:'0.0'},/entre/);await rejects('grade',{stageId:'s1',userId:'ana',score_c2:'3.25',extra:'0.0'},/decimal/);
await a('grade',{stageId:'s1',userId:'ana',score_c2:'4.0',extra:'0.5',feedback:'Bom trabalho'});await a('grade',{stageId:'s1',userId:'bruno',score_c2:'5.0',extra:'-0.2',feedback:'Revise o texto'});ok(P.draft(P.stage('s1'),'ana').final===8.5);ok(P.draft(P.stage('s1'),'bruno').final===8.5);ok(!P.db.published['s1:ana']);
await a('publishGrades',{stageId:'s1'});ok(P.db.published['s1:ana'].final===8.5&&P.db.published['s1:ana'].by==='maria');ok(!P.db.published['s1:clara']);const notificationCount=P.db.notifications.filter(m=>m.event.startsWith('Publicação')).length;ok(notificationCount===2);
await a('grade',{stageId:'s1',userId:'ana',score_c2:'4.0',extra:'8.0',feedback:'Alterado'});ok(P.draft(P.stage('s1'),'ana').final===10);ok(P.db.published['s1:ana'].final===8.5&&P.pending(P.stage('s1'),'ana'));
await a('publishGrades',{stageId:'s1'});ok(P.db.published['s1:ana'].final===10);ok(P.db.notifications.filter(m=>m.event.startsWith('Publicação')).length===3);
await a('grade',{stageId:'s1',userId:'ana',score_c2:'4.0',extra:'-20.0'});ok(P.draft(P.stage('s1'),'ana').final===0);
// Mudanças de critérios exigem revisão e republicação; versão anterior é preservada.
await a('criterion',{stageId:'s1',criterionId:'c1',name:'Qualidade das histórias',type:'group',min:'0.0',max:'10.0',weight:'3.0'});ok(!P.draft(P.stage('s1'),'ana').reviewed);await rejects('publishGrades',{stageId:'s1'},/revisad/);ok(P.db.published['s1:ana'].final===10);
await a('reviewGrades',{stageId:'s1'});await a('publishGrades',{stageId:'s1'});ok(P.db.published['s1:ana'].final===0);
// Média da atividade usa os pesos das etapas e só aparece com todas publicadas.
ok(P.activityGrade('req','ana')===null);await a('grade',{stageId:'s2',userId:'ana',score_c3:'9.0',extra:'0.0'});await a('publishGrades',{stageId:'s2'});ok(P.activityGrade('req','ana')===3);
// Sem envio: notas funcionam normalmente. Professor e monitor compartilham rascunhos.
await a('grade',{stageId:'s3',userId:'clara',score_c4:'7.5',extra:'0.0',feedback:'Prova em papel'});await as('paulo');ok(P.draft(P.stage('s3'),'clara').final===7.5);await a('publishGrades',{stageId:'s3'});ok(P.db.published['s3:clara'].final===7.5);
// Copiar tabelas de grupos, entregas e notas: com controle de acesso.
ok(P.table('groups','es','req').length>=4);ok(P.table('grades','es',null,'s3').length===4);ok(P.table('submissions','es',null,'s1').length===1);await as('ana');assert.throws(()=>P.table('grades','es',null,'s1'),/exclusiva/);count++;
// Lembretes atravessados: horários agendados, dois canais, grupos e expiração.
await reset();await a('clock',{clock:'2026-11-26T18:00'});const reminders=P.db.emails.filter(m=>m.event.startsWith('Lembrete'));ok(reminders.length===5);ok(reminders.every(m=>m.at==='2026-11-26T18:00'));ok(P.db.notifications.length===P.db.emails.length);
const before=P.db.emails.length;await a('clock',{clock:'2026-11-26T09:00'});await a('clock',{clock:'2026-11-26T18:00'});ok(P.db.emails.length===before);
await a('clock',{clock:'2026-11-27T18:00'});ok(P.db.emails.some(m=>m.body.startsWith('Definição de grupos')));
await as('maria');await a('deadline',{stageId:'s1',due:'2026-12-05T18:00'});ok(P.db.emails.filter(m=>m.event.startsWith('Mudança')).length===3);const schedule=P.schedules().filter(j=>j.key.startsWith('stage:s1'));ok(schedule.every(j=>j.key.includes('2026-12-05T18:00')));
await a('clock',{clock:'2026-12-05T18:01'});const expired=P.db.emails.filter(m=>m.event.startsWith('Prazo de entrega expirado')&&m.body.includes('Histórias'));ok(expired.length===2&&expired.every(m=>['paulo','maria'].includes(m.userId)));ok(P.visible(P.stage('s2')));
// Antecedências por turma e encerramento preservam acesso e dados.
await a('reminders',{classId:'es',days:'3, 1'});ok(P.course('es').reminders.join(',')==='3,1'&&P.course('bd').reminders.join(',')==='7,2');await a('closeClass',{classId:'es'});ok(P.course('es').old);await rejects('post',{classId:'es',text:'Não'},/encerrada/);ok(P.course('es').roles.ana==='student');ok(!P.schedules().some(j=>j.key.startsWith('stage:s1')));
await reset();ok(P.db.clock==='2026-11-26T09:00'&&P.db.emails.length===0&&P.db.submissions.length===0);
console.log(`OK — ${count} verificações de critérios de aceitação e fluxos.`);
})().catch(e=>{console.error(e);process.exitCode=1;});
