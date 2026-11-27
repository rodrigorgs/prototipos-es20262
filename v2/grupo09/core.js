'use strict';
const Pauta = (() => {
  const KEY = 'pauta-grupo09-v2';
  const id = () => crypto.randomUUID();
  const clone = x => JSON.parse(JSON.stringify(x));
  const seed = () => ({
    clock:'2026-11-26T09:00', session:'ana',
    users:[
      {id:'ana',name:'Ana Santos',email:'ana@exemplo.test',reg:'2026001',complete:true},
      {id:'bruno',name:'Bruno Lima',email:'bruno@exemplo.test',reg:'2026002',complete:true},
      {id:'clara',name:'Clara Reis',email:'clara@exemplo.test',reg:'2026003',complete:true},
      {id:'paulo',name:'Paulo Costa',email:'paulo@exemplo.test',reg:'1001',complete:true,authorized:true},
      {id:'maria',name:'Maria Luz',email:'maria@exemplo.test',reg:'2025001',complete:true},
      {id:'admin',name:'Administração',email:'admin@exemplo.test',reg:'ADM01',complete:true,admin:true},
      {id:'novo',name:'',email:'novo@exemplo.test',reg:'',complete:false}
    ],
    classes:[
      {id:'es',name:'Engenharia de Software II',semester:'2026.2',description:'Da especificação à avaliação: atividades, equipes e entregas.',old:false,roles:{ana:'student',bruno:'student',clara:'student',paulo:'professor',maria:'monitor'},code:'PAUTA26',reminders:[7,2]},
      {id:'bd',name:'Banco de Dados',semester:'2026.2',description:'Modelagem e consultas relacionais.',old:false,roles:{ana:'monitor',bruno:'student',clara:'student',paulo:'professor'},code:'DADOS26',reminders:[7,2]},
      {id:'old',name:'Introdução à Programação',semester:'2025.2',description:'Histórico preservado para consulta.',old:true,roles:{ana:'student',paulo:'professor',maria:'monitor'},code:'ANTIGA',reminders:[7,2]}
    ],
    activities:[
      {id:'req',classId:'es',title:'Projeto de requisitos',model:'students',max:3,groupDue:'2026-11-29T18:00'},
      {id:'exam',classId:'es',title:'Avaliação presencial',model:'predefined',max:3,groupDue:''},
      {id:'sql',classId:'bd',title:'Projeto de banco de dados',model:'predefined',max:2,groupDue:'2026-12-01T18:00'},
      {id:'history',classId:'old',title:'Fundamentos de programação',model:'predefined',max:3,groupDue:''}
    ],
    stages:[
      {id:'s1',activityId:'req',title:'Histórias e critérios de aceitação',description:'Registre a especificação produzida pela equipe.',publish:'2026-11-20T09:00',due:'2026-12-03T18:00',mode:'group',submission:true,late:false,weight:2,version:1,criteria:[{id:'c1',name:'Qualidade das histórias',type:'group',min:0,max:10,weight:2},{id:'c2',name:'Contribuição individual',type:'individual',min:0,max:5,weight:1}]},
      {id:'s2',activityId:'req',title:'Reflexão individual',description:'Descreva o que aprendeu na avaliação dos requisitos.',publish:'2026-11-28T09:00',due:'2026-12-06T18:00',mode:'individual',submission:true,late:true,weight:1,version:1,criteria:[{id:'c3',name:'Reflexão',type:'individual',min:0,max:10,weight:1}]},
      {id:'s3',activityId:'exam',title:'Prova em papel',description:'Avaliação presencial, sem envio no sistema.',publish:'2026-11-20T09:00',due:'2026-12-01T10:00',mode:'individual',submission:false,late:false,weight:1,version:1,criteria:[{id:'c4',name:'Conteúdo',type:'individual',min:0,max:10,weight:1}]},
      {id:'s4',activityId:'sql',title:'Modelo relacional',description:'Apresente o esquema e as decisões de modelagem.',publish:'2026-11-20T09:00',due:'2026-12-04T18:00',mode:'group',submission:true,late:true,weight:1,version:1,criteria:[{id:'c5',name:'Modelagem',type:'group',min:0,max:10,weight:1}]},
      {id:'s5',activityId:'history',title:'Prova final',description:'Avaliação preservada da turma encerrada.',publish:'2025-12-01T09:00',due:'2025-12-10T10:00',mode:'individual',submission:false,late:false,weight:1,version:1,criteria:[{id:'c6',name:'Resultado',type:'individual',min:0,max:10,weight:1}]}
    ],
    groups:[{id:'g1',activityId:'req',name:'Equipe Horizonte',creator:'bruno',open:true,members:['bruno']},{id:'g2',activityId:'sql',name:'Equipe Dados',creator:'paulo',open:false,members:['bruno','clara']}],
    submissions:[], drafts:{'s5:ana':{scores:{c6:9},extra:0,feedback:'Bom trabalho.',reviewed:1}}, groupScores:{},
    published:{'s5:ana':{criteria:[{id:'c6',name:'Resultado',type:'individual',min:0,max:10,weight:1,score:9}],extra:0,feedback:'Bom trabalho.',final:9,stageWeight:1,version:1,by:'paulo',at:'2025-12-12T09:00'}},
    posts:[{id:'welcome',classId:'es',author:'paulo',text:'Consulte o cronograma e forme seu grupo na atividade Projeto de requisitos.',at:'2026-11-26T08:00'}],
    emails:[],notifications:[],sent:[]
  });
  let db;
  try { db=JSON.parse(localStorage.getItem(KEY)) || seed(); } catch { db=seed(); }
  const user = () => db.users.find(u=>u.id===db.session);
  const course = cid => db.classes.find(c=>c.id===cid);
  const activity = aid => db.activities.find(a=>a.id===aid);
  const stage = sid => db.stages.find(s=>s.id===sid);
  const group = gid => db.groups.find(g=>g.id===gid);
  const role = cid => course(cid)?.roles[db.session];
  const staff = cid => ['professor','monitor'].includes(role(cid));
  const students = cid => db.users.filter(u=>course(cid)?.roles[u.id]==='student');
  const stages = aid => db.stages.filter(s=>s.activityId===aid);
  const groups = aid => db.groups.filter(g=>g.activityId===aid);
  const groupOf = (aid,uid=db.session) => groups(aid).find(g=>g.members.includes(uid));
  const name = uid => db.users.find(u=>u.id===uid)?.name || 'Novo usuário';
  const key = (sid,uid) => sid+':'+uid;
  const visible = s => s.publish<=db.clock;
  const time = value => new Date(value).toLocaleString('pt-BR');
  const local = date => new Date(date.getTime()-date.getTimezoneOffset()*60000).toISOString().slice(0,16);
  const shift = (date,minutes) => local(new Date(new Date(date).getTime()+minutes*60000));
  const save = () => localStorage.setItem(KEY,JSON.stringify(db));
  function check(condition,message) { if(!condition) throw Error(message); }
  const required = (v,label='Campo obrigatório') => {const t=String(v??'').trim(); check(t,label); return t;};
  function decimal(v,label) {check(v!==''&&v!=null,`${label}: informe um número com até uma casa decimal.`);const t=String(v).trim().replace(',','.');check(/^-?\d+(\.\d)?$/.test(t),`${label}: use um número com até uma casa decimal.`);const n=Number(t);check(Number.isFinite(n),`${label}: número inválido.`);return n;}
  function positive(v,label) { const n=decimal(v,label); check(n>0,`${label} deve ser maior que zero.`);return n; }
  function date(v,label) { const t=required(v,label+' obrigatória.');check(/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(t)&&!isNaN(new Date(t)),label+' inválida.');return t; }
  function access(cid,kind='member',write=true) {
    check(user()?.complete,'Conclua a autenticação e o cadastro.');check(!user().admin,'Administrador não participa da gestão pedagógica.');check(role(cid),'Você não participa desta turma.');
    if(write)check(!course(cid).old,'Turma encerrada: somente consulta.');
    if(kind==='staff')check(staff(cid),'Ação exclusiva de professor ou monitor desta turma.');
    if(kind==='professor')check(role(cid)==='professor','Somente o professor pode gerenciar a turma.');
    if(kind==='student')check(role(cid)==='student','Ação exclusiva de estudante nesta turma.');
  }
  function stageAccess(sid,kind='staff',write=true) {const s=stage(sid);check(s,'Etapa não encontrada.');access(activity(s.activityId).classId,kind,write);return s;}
  function activityAccess(aid,kind='staff',write=true) {const a=activity(aid);check(a,'Atividade não encontrada.');access(a.classId,kind,write);return a;}
  function notify(ids,subject,body,event,at=db.clock,hiddenBody='',classId='') {
    [...new Set(ids)].forEach(uid=>{const u=db.users.find(u=>u.id===uid);if(!u)return;const msg={id:id(),userId:uid,to:u.email,subject,body:hiddenBody&&course(classId)?.roles[uid]==='student'?hiddenBody:body,event,at};db.notifications.push({...msg});db.emails.push({...msg,id:id()});});
  }
  function created(s,withActivity=false) {
    const a=activity(s.activityId);const body=visible(s)?`${a.title} — ${s.title}. Publicação: ${time(s.publish)}. Prazo: ${time(s.due)}.`:`Uma nova etapa da atividade ${a.title} foi criada. Ela ficará disponível em ${time(s.publish)}. Seus detalhes ainda não estão publicados.`;
    notify(students(a.classId).map(u=>u.id),visible(s)?'Nova etapa: '+s.title:'Nova etapa programada',body,withActivity?'Criação de atividade/etapa — US01/US33':'Criação de etapa — US01/US33');
  }
  function submission(s,uid=db.session) {
    if(s.mode==='individual')return db.submissions.find(x=>x.stageId===s.id&&x.studentId===uid);
    const g=groupOf(s.activityId,uid);return g&&db.submissions.find(x=>x.stageId===s.id&&x.groupId===g.id);
  }
  function score(s,c,uid) {
    if(c.type==='individual')return db.drafts[key(s.id,uid)]?.scores?.[c.id];
    const g=groupOf(s.activityId,uid);return g?db.groupScores[key(s.id,g.id)]?.[c.id]:undefined;
  }
  function draft(s,uid) {
    const d=db.drafts[key(s.id,uid)]||{scores:{},extra:0,feedback:'',reviewed:s.version};
    const criteria=s.criteria.map(c=>({...c,score:score(s,c,uid)}));
    const complete=criteria.length>0&&criteria.every(c=>Number.isFinite(c.score)&&c.score>=c.min&&c.score<=c.max);
    const sum=criteria.reduce((n,c)=>n+(c.score/c.max)*c.weight,0),weights=criteria.reduce((n,c)=>n+c.weight,0);
    const value=complete?Math.round((Math.max(0,Math.min(10,10*sum/weights+(d.extra||0)))+Number.EPSILON)*10)/10:null;
    return {criteria,extra:d.extra||0,feedback:d.feedback||'',final:value,stageWeight:s.weight,version:s.version,groupId:s.mode==='group'?(groupOf(s.activityId,uid)?.id||null):null,reviewed:d.reviewed===s.version};
  }
  function signature(x) {return JSON.stringify({criteria:x.criteria,extra:x.extra,feedback:x.feedback,final:x.final,stageWeight:x.stageWeight,version:x.version,groupId:x.groupId||null});}
  function pending(s,uid) {const p=db.published[key(s.id,uid)],d=draft(s,uid);return !!p&&signature(p)!==signature(d);}
  function activityGrade(aid,uid=db.session) {
    const ss=stages(aid);if(!ss.length)return null;
    const ps=ss.map(s=>db.published[key(s.id,uid)]);if(ps.some(p=>!p))return null;
    return Math.round((ps.reduce((n,p)=>n+p.final*p.stageWeight,0)/ps.reduce((n,p)=>n+p.stageWeight,0)+Number.EPSILON)*10)/10;
  }
  function hasGrades(sid) {return Object.keys(db.drafts).some(k=>k.startsWith(sid+':'))||Object.keys(db.groupScores).some(k=>k.startsWith(sid+':'))||Object.keys(db.published).some(k=>k.startsWith(sid+':'));}
  function locked(aid) {return stages(aid).some(s=>hasGrades(s.id)||db.submissions.some(x=>x.stageId===s.id));}
  function groupHasWork(gid) {return Object.values(db.drafts).some(d=>d.groupId===gid)||Object.values(db.published).some(p=>p.groupId===gid)||db.submissions.some(x=>x.groupId===gid)||Object.keys(db.groupScores).some(k=>k.endsWith(':'+gid))||stages(group(gid).activityId).some(s=>group(gid).members.some(uid=>db.drafts[key(s.id,uid)]||db.published[key(s.id,uid)]));}
  function teamEvent(g,old,change) {notify([...old,...g.members],'Integrantes do grupo alterados',`${activity(g.activityId).title} — ${g.name}: ${change}`,'Entrada/saída de integrante — US08/US09/US10/US33');}
  function owner(g,removing=false) {
    const a=activityAccess(g.activityId,'member');
    if(staff(a.classId))return;
    check(role(a.classId)==='student'&&g.creator===db.session,'Somente o criador, professor ou monitor pode gerenciar este grupo.');
    // US09 restringe temporalmente a remoção; adição manual não possui a mesma restrição explícita.
    if(removing){check(a.groupDue&&db.clock<=a.groupDue,'Prazo de definição de grupos encerrado.');check(!db.submissions.some(x=>x.groupId===g.id),'Não é possível remover: a equipe já enviou nesta atividade.');}
  }
  function memberAdd(g,uid) {const a=activity(g.activityId);check(course(a.classId).roles[uid]==='student','Selecione um estudante da turma.');check(!groupOf(a.id,uid),'O estudante já participa de outro grupo nesta atividade.');check(g.members.length<a.max,`Limite de ${a.max} integrantes atingido; a ação excederia o máximo.`);}
  function stageValues(v,aid) {
    const a=activity(aid),mode=v.mode;check(['individual','group'].includes(mode),'Modalidade inválida.');
    if(mode==='group')check(a.groupDue,'Defina o prazo de grupos da atividade antes de criar uma etapa coletiva.');
    const publish=date(v.publish,'Publicação'),due=date(v.due,'Prazo');check(due>=publish,'O prazo não pode anteceder a publicação.');
    return {title:required(v.title,'Informe o título da etapa.'),description:String(v.description||'').trim(),publish,due,mode,submission:v.submission==='yes',late:v.late==='yes',weight:positive(v.weight,'Peso da etapa')};
  }
  function criterionValues(v,s) {
    check(v.type==='individual'||v.type==='group','Tipo de critério inválido.');check(s.mode==='group'||v.type==='individual','Etapa individual aceita apenas critérios individuais.');
    const min=decimal(v.min,'Mínimo'),max=decimal(v.max,'Máximo');check(min<max,'O mínimo deve ser menor que o máximo.');check(max>0,'O máximo deve ser positivo para permitir a divisão nota ÷ máximo (suposição documentada).');
    return {name:required(v.name,'Informe o nome do critério.'),type:v.type,min,max,weight:positive(v.weight,'Peso')};
  }
  function invalidate(s) {
    if(hasGrades(s.id))students(activity(s.activityId).classId).forEach(u=>{
      db.drafts[key(s.id,u.id)]??={scores:{},extra:0,feedback:'',reviewed:s.version};
    });
    s.version++;
  }
  function schedules() {
    const jobs=[];
    db.classes.filter(c=>!c.old).forEach(c=>{
      const everyone=Object.keys(c.roles),teachers=everyone.filter(uid=>['professor','monitor'].includes(c.roles[uid]));
      db.activities.filter(a=>a.classId===c.id).forEach(a=>{
        const events=stages(a.id).map(s=>({id:'stage:'+s.id,due:s.due,title:a.title+' / '+s.title,publish:s.publish,expired:true}));
        if(a.groupDue)events.push({id:'group:'+a.id,due:a.groupDue,title:'Definição de grupos: '+a.title,publish:'',expired:false});
        events.forEach(ev=>{
          c.reminders.forEach(days=>{const at=shift(ev.due,-days*1440);jobs.push({key:`${ev.id}:${ev.due}:lead:${days}`,at,ids:everyone,classId:c.id,hiddenBody:ev.publish&&ev.publish>at?`Uma etapa programada da atividade ${a.title} tem prazo em ${time(ev.due)}. Seus detalhes estarão disponíveis em ${time(ev.publish)}.`:'',subject:'Lembrete de prazo próximo',body:`${ev.title}\nPrazo: ${time(ev.due)}\nAntecedência: ${days} dia(s).`,event:'Lembrete automático — US32'});});
          if(ev.expired)jobs.push({key:`${ev.id}:${ev.due}:expired`,at:shift(ev.due,1),ids:teachers,subject:'Prazo de entrega encerrado',body:`${ev.title}\nPrazo encerrado em ${time(ev.due)}.`,event:'Prazo de entrega expirado — US32'});
        });
      });
    });return jobs.sort((a,b)=>a.at.localeCompare(b.at)||a.key.localeCompare(b.key));
  }
  function clock(value) {
    const next=date(value,'Data/hora simulada'),previous=db.clock;
    if(next>previous)schedules().filter(j=>j.at>previous&&j.at<=next&&!db.sent.includes(j.key)).forEach(j=>{notify(j.ids,j.subject,j.body,j.event,j.at,j.hiddenBody,j.classId);db.sent.push(j.key);});
    db.clock=next;
  }
  function table(kind,cid,aid,sid) {
    access(cid,'staff',false);
    if(kind==='groups') {const a=activity(aid);check(a?.classId===cid,'Atividade inválida.');const rows=groups(aid).flatMap(g=>g.members.length?g.members.map(uid=>[a.title,g.name,g.open?'Aberto':'Fechado',g.members.length,a.max,a.max-g.members.length,name(uid)]):[[a.title,g.name,g.open?'Aberto':'Fechado',0,a.max,a.max,'(vazio)']]);students(cid).filter(u=>!groupOf(aid,u.id)).forEach(u=>rows.push([a.title,'Sem grupo','','','','',u.name]));return [['Atividade','Grupo','Inscrições','Integrantes','Limite','Vagas','Estudante'],...rows];}
    const s=stage(sid);check(s&&activity(s.activityId).classId===cid,'Etapa inválida.');
    if(kind==='submissions')return [['Etapa','Autoria','Autor','Data/hora','Atraso','Resposta','Documento'],...db.submissions.filter(x=>x.stageId===sid).map(x=>[s.title,x.groupId?group(x.groupId)?.name||'Grupo':name(x.studentId),name(x.author),time(x.at),x.late?'Sim':'Não',x.text,x.file?.name||''])];
    check(kind==='grades','Tabela inválida.');return [['Estudante',...s.criteria.map(c=>c.name),'Ponto extra','Final em rascunho','Final publicada','Alteração pendente','Feedback em rascunho','Publicado por','Publicado em'],...students(cid).map(u=>{const d=draft(s,u.id),p=db.published[key(s.id,u.id)];return [u.name,...d.criteria.map(c=>c.score??''),d.extra,d.final??'Incompleta',p?.final??'',pending(s,u.id)?'Sim':'Não',d.feedback,p?name(p.by):'',p?time(p.at):''];})];
  }
  async function act(action,v={}) {
    const backup=clone(db);
    try {
      switch(action) {
        case 'reset': db=seed();break;
        case 'clock': clock(v.clock);break;
        case 'advance': clock(shift(db.clock,Number(v.minutes)));break;
        case 'persona': check(db.users.some(u=>u.id===v.userId),'Conta inexistente.');db.session=v.userId;break;
        case 'logout': db.session=null;break;
        case 'google': {
          const email=required(v.email).toLowerCase();check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),'E-mail inválido.');
          let u=db.users.find(u=>u.email===email);if(!u){u={id:id(),email,name:'',reg:'',complete:false};db.users.push(u);}db.session=u.id;break;
        }
        case 'onboard': check(user(),'Autentique-se primeiro com o Google simulado.');user().name=required(v.name,'Informe seu nome.');user().reg=required(v.reg,'Informe a matrícula.');user().complete=true;break;
        case 'authorize': check(user()?.admin,'Somente o administrador concede acesso de professor.');check(db.users.find(u=>u.id===v.userId)?.complete&&!db.users.find(u=>u.id===v.userId)?.admin,'Selecione uma conta completa que não seja administrativa.');db.users.find(u=>u.id===v.userId).authorized=true;break;
        case 'createClass': {
          check(user()?.complete&&user().authorized&&!user().admin,'Somente professores autorizados pelo administrador podem criar turmas.');
          const c={id:id(),name:required(v.name),semester:required(v.semester),description:required(v.description),roles:{[db.session]:'professor'},old:false,code:'P-'+id().slice(0,8).toUpperCase(),reminders:[7,2]};db.classes.push(c);break;
        }
        case 'invite': access(v.classId,'staff');course(v.classId).code='P-'+id().slice(0,8).toUpperCase();break;
        case 'joinClass': {
          check(user()?.complete,'Conclua seu cadastro.');let code=required(v.code);try{code=new URL(code).searchParams.get('join')||code;}catch{}
          const c=db.classes.find(c=>c.code===code&&!c.old);check(c,'Código inválido ou turma encerrada.');check(!c.roles[db.session],'Você já participa desta turma.');c.roles[db.session]='student';break;
        }
        case 'member': {
          access(v.classId,'professor');const c=course(v.classId),u=db.users.find(u=>u.id===v.userId);check(u?.complete&&!u.admin,'Selecione uma conta cadastrada não administrativa.');check(['student','monitor','professor'].includes(v.role),'Perfil inválido.');
          if(c.roles[u.id]==='professor'&&v.role!=='professor')check(Object.values(c.roles).filter(x=>x==='professor').length>1,'Mantenha ao menos um professor na turma (suposição).');
          if(v.role==='professor')check(u.authorized,'O administrador deve autorizar este usuário como professor primeiro.');
          if(c.roles[u.id]==='student'&&v.role!=='student')check(!db.groups.some(g=>activity(g.activityId).classId===c.id&&g.members.includes(u.id))&&!db.submissions.some(x=>activity(stage(x.stageId).activityId).classId===c.id&&(x.studentId===u.id||x.members?.includes(u.id))),'Remova as participações em grupo e esclareça as entregas antes de alterar este perfil de estudante (suposição).');
          c.roles[u.id]=v.role;if(v.name)u.name=required(v.name);if(v.reg)u.reg=required(v.reg);break;
        }
        case 'removeUser': {
          access(v.classId,'professor');const c=course(v.classId),uid=v.userId;check(c.roles[uid],'Usuário não participa da turma.');
          check(!db.groups.some(g=>activity(g.activityId).classId===c.id&&g.members.includes(uid))&&!db.submissions.some(x=>activity(stage(x.stageId).activityId).classId===c.id&&(x.studentId===uid||x.members?.includes(uid))),'Não é possível remover: o usuário tem entrega ou participação em grupo.');
          if(c.roles[uid]==='professor')check(Object.values(c.roles).filter(r=>r==='professor').length>1,'Não é possível remover o último professor (suposição).');delete c.roles[uid];break;
        }
        case 'closeClass': access(v.classId,'staff');course(v.classId).old=true;break;
        case 'post': access(v.classId,'staff');db.posts.push({id:id(),classId:v.classId,author:db.session,text:required(v.text),at:db.clock});break;
        case 'reminders': {
          access(v.classId,'staff');const days=required(v.days).split(',').map(x=>positive(x.trim(),'Antecedência em dias'));check(new Set(days).size===days.length,'Não repita antecedências.');course(v.classId).reminders=days.sort((a,b)=>b-a);break;
        }
        case 'createActivity': {
          access(v.classId,'staff');const a={id:id(),classId:v.classId,title:required(v.activityTitle),model:v.model,max:Number(v.max),groupDue:v.groupDue?date(v.groupDue,'Prazo de grupos'):''};
          check(['students','predefined'].includes(a.model),'Modelo de grupos inválido.');check(Number.isInteger(a.max)&&a.max>0,'O máximo de integrantes deve ser inteiro positivo.');db.activities.push(a);
          const s={id:id(),activityId:a.id,...stageValues(v,a.id),criteria:[],version:1};db.stages.push(s);created(s,true);break;
        }
        case 'groupConfig': {
          const a=activityAccess(v.activityId);check(['students','predefined'].includes(v.model),'Modelo inválido.');const max=Number(v.max);check(Number.isInteger(max)&&max>0,'O limite deve ser inteiro positivo.');check(groups(a.id).every(g=>g.members.length<=max),'O novo limite seria excedido por um grupo existente.');
          const due=v.groupDue?date(v.groupDue,'Prazo de grupos'):'';check(due||!stages(a.id).some(s=>s.mode==='group'),'Atividade com etapa coletiva exige prazo de grupos.');a.model=v.model;a.max=max;a.groupDue=due;break;
        }
        case 'addStage': {const a=activityAccess(v.activityId);check(!locked(a.id),'Etapas só podem ser adicionadas/editadas/removidas enquanto não há envios nem notas na atividade.');const s={id:id(),activityId:a.id,...stageValues(v,a.id),criteria:[],version:1};db.stages.push(s);created(s);break;}
        case 'editStage': {const s=stageAccess(v.stageId);check(!locked(s.activityId),'Etapas bloqueadas: a atividade já tem envios ou notas. Use as ações específicas de prazo e critérios.');const values=stageValues(v,s.activityId);check(values.mode!=='individual'||s.criteria.every(c=>c.type==='individual'),'Remova os critérios de grupo antes de mudar para individual.');const oldDue=s.due,wasVisible=visible(s);Object.assign(s,values);if(wasVisible&&oldDue!==s.due)notify(students(activity(s.activityId).classId).map(u=>u.id),'Prazo alterado',`${s.title}: novo prazo ${time(s.due)}.`,'Mudança de prazo — US03/US33');break;}
        case 'removeStage': {const s=stageAccess(v.stageId);check(!locked(s.activityId),'A atividade já tem envios ou notas.');check(stages(s.activityId).length>1,'A atividade deve ter pelo menos uma etapa.');db.stages=db.stages.filter(x=>x.id!==s.id);break;}
        case 'deadline': {const s=stageAccess(v.stageId);check(visible(s),'Use a edição da etapa para alterar um prazo ainda não publicado.');const due=date(v.due,'Prazo');check(due>=s.publish,'O prazo não pode anteceder a publicação.');if(due!==s.due){s.due=due;notify(students(activity(s.activityId).classId).map(u=>u.id),'Prazo alterado',`${activity(s.activityId).title} / ${s.title}: novo prazo ${time(due)}.`,'Mudança de prazo — US03/US33');}break;}
        case 'criterion': {const s=stageAccess(v.stageId);const values=criterionValues(v,s);if(v.criterionId){const c=s.criteria.find(c=>c.id===v.criterionId);check(c,'Critério inexistente.');Object.assign(c,values);}else s.criteria.push({id:id(),...values});invalidate(s);break;}
        case 'removeCriterion': {const s=stageAccess(v.stageId);check(s.criteria.some(c=>c.id===v.criterionId),'Critério inexistente.');s.criteria=s.criteria.filter(c=>c.id!==v.criterionId);invalidate(s);break;}
        case 'createGroup': {const a=activityAccess(v.activityId,'member');if(!staff(a.classId)){access(a.classId,'student');check(a.model==='students','Atividade com grupos predefinidos.');check(a.groupDue&&db.clock<=a.groupDue,'Prazo de definição dos grupos encerrado ou não configurado.');check(!groupOf(a.id),'Você já participa de um grupo nesta atividade.');}db.groups.push({id:id(),activityId:a.id,name:required(v.name),creator:db.session,open:v.open==='yes',members:staff(a.classId)?[]:[db.session]});break;}
        case 'joinGroup': {const g=group(v.groupId);check(g,'Grupo inexistente.');const a=activityAccess(g.activityId,'student');check(g.open,'Este grupo está fechado.');check(a.groupDue&&db.clock<=a.groupDue,'Prazo de grupos encerrado.');memberAdd(g,db.session);const old=[...g.members];g.members.push(db.session);teamEvent(g,old,`${name(db.session)} entrou.`);break;}
        case 'renameGroup': {const g=group(v.groupId);check(g,'Grupo inexistente.');activityAccess(g.activityId);g.name=required(v.name);break;}
        case 'openGroup': {const g=group(v.groupId);check(g,'Grupo inexistente.');owner(g);g.open=v.open==='yes';break;}
        case 'addMember': {const g=group(v.groupId);check(g,'Grupo inexistente.');owner(g);memberAdd(g,v.userId);const old=[...g.members];g.members.push(v.userId);teamEvent(g,old,`${name(v.userId)} entrou por adição manual.`);break;}
        case 'removeMember': {const g=group(v.groupId);check(g,'Grupo inexistente.');owner(g,true);check(g.members.includes(v.userId),'Integrante inexistente.');const old=[...g.members];g.members=g.members.filter(uid=>uid!==v.userId);teamEvent(g,old,`${name(v.userId)} saiu por remoção.`);break;}
        case 'moveMember': {const a=activityAccess(v.activityId),to=v.groupId?group(v.groupId):null,from=groupOf(a.id,v.userId);check(course(a.classId).roles[v.userId]==='student','Selecione um estudante.');check(!to||to.activityId===a.id,'Grupo de destino inválido.');check(from?.id!==to?.id,'O estudante já está nesse destino.');if(to)check(to.members.length<a.max,'A movimentação excederia o limite do grupo de destino.');if(from){const old=[...from.members];from.members=from.members.filter(uid=>uid!==v.userId);teamEvent(from,old,`${name(v.userId)} saiu por reorganização.`);}if(to){const old=[...to.members];to.members.push(v.userId);teamEvent(to,old,`${name(v.userId)} entrou por reorganização.`);}break;}
        case 'deleteGroup': {const g=group(v.groupId);check(g,'Grupo inexistente.');activityAccess(g.activityId);check(!groupHasWork(g.id),'Não é possível excluir: o grupo já tem envio ou nota.');teamEvent({...g,members:[]},g.members,'Grupo excluído; seus integrantes ficaram sem grupo.');db.groups=db.groups.filter(x=>x.id!==g.id);break;}
        case 'submit': {
          const s=stageAccess(v.stageId,'student');check(visible(s),'A etapa ainda não foi publicada.');check(s.submission,'Esta etapa não prevê envio no sistema.');const a=activity(s.activityId),g=s.mode==='group'?groupOf(a.id):null;check(s.mode!=='group'||g,'Você precisa participar de um grupo desta atividade para enviar.');const old=submission(s);const late=db.clock>s.due;
          check(!late||!old&&s.late,old?'Reenvio não permitido após o prazo.':'Esta etapa não aceita envios atrasados.');check(!old||v.confirmed,'Confirme que a versão anterior será substituída.');
          const text=required(v.text,'Informe a resposta em texto; o documento é opcional.');const x={id:old?.id||id(),stageId:s.id,studentId:g?null:db.session,groupId:g?.id||null,members:g?[...g.members]:[db.session],author:db.session,text,file:v.file||null,at:db.clock,late};
          if(old)Object.assign(old,x);else db.submissions.push(x);if(g)notify(g.members,old?'Resposta da equipe reenviada':'Resposta da equipe enviada',`${a.title} / ${s.title}\nAutor: ${name(db.session)}\nHorário: ${time(db.clock)}${late?'\nEntrega fora do prazo.':''}`,'Entrega realizada — US12/US13/US33');break;
        }
        case 'grade': {
          const s=stageAccess(v.stageId),cid=activity(s.activityId).classId;check(course(cid).roles[v.userId]==='student','Selecione um estudante da turma.');
          const d=db.drafts[key(s.id,v.userId)]||{scores:{},extra:0,feedback:'',reviewed:s.version};
          s.criteria.filter(c=>c.type==='individual').forEach(c=>{const val=v['score_'+c.id];if(val===''||val==null)delete d.scores[c.id];else{const n=decimal(val,c.name);check(n>=c.min&&n<=c.max,`${c.name}: nota deve estar entre ${c.min.toFixed(1)} e ${c.max.toFixed(1)}.`);d.scores[c.id]=n;}});
          d.extra=decimal(v.extra??'0','Ponto extra');d.feedback=String(v.feedback||'').trim();d.reviewed=s.version;d.groupId=groupOf(s.activityId,v.userId)?.id||null;db.drafts[key(s.id,v.userId)]=d;break;
        }
        case 'groupGrade': {const s=stageAccess(v.stageId),g=group(v.groupId);check(g?.activityId===s.activityId&&s.mode==='group','Grupo inválido.');const scores={};s.criteria.filter(c=>c.type==='group').forEach(c=>{const val=v['score_'+c.id];if(val!==''&&val!=null){const n=decimal(val,c.name);check(n>=c.min&&n<=c.max,`${c.name}: nota fora do intervalo ${c.min.toFixed(1)}–${c.max.toFixed(1)}.`);scores[c.id]=n;}});db.groupScores[key(s.id,g.id)]=scores;break;}
        case 'reviewGrades': {const s=stageAccess(v.stageId);students(activity(s.activityId).classId).forEach(u=>{const d=draft(s,u.id);if(d.final!==null){db.drafts[key(s.id,u.id)]??={scores:{},extra:0,feedback:''};db.drafts[key(s.id,u.id)].reviewed=s.version;}});break;}
        case 'publishGrades': {const s=stageAccess(v.stageId);let count=0;students(activity(s.activityId).classId).forEach(u=>{const d=draft(s,u.id);if(d.final===null||!d.reviewed)return;const old=db.published[key(s.id,u.id)];if(old&&signature(old)===signature(d))return;const p={...d,by:db.session,at:db.clock};delete p.reviewed;db.published[key(s.id,u.id)]=p;notify([u.id],old?'Nota atualizada e publicada':'Nota publicada',`${activity(s.activityId).title} / ${s.title}\nSua nota final: ${p.final.toFixed(1)}\nConsulte seus critérios e feedback no Pauta.`,'Publicação de nota — US19/US20/US33',db.clock,visible(s)?'':`Um resultado de uma etapa programada foi publicado. Os detalhes estarão disponíveis em ${time(s.publish)}.`,activity(s.activityId).classId);count++;});check(count,'Nenhuma nota nova completa e revisada para publicar. Preencha critérios e confirme a revisão após alterações.');break;}
        default: throw Error('Ação não reconhecida.');
      }
      save();return db;
    } catch(e) {db=backup;throw e;}
  }
  return {get db(){return db;},seed,act,save,user,course,activity,stage,group,role,staff,students,stages,groups,groupOf,name,visible,submission,draft,pending,activityGrade,locked,groupHasWork,table,schedules,time,key,signature};
})();
