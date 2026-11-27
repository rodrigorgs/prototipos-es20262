# Grupo 08 — protótipo 2, rastreabilidade e avaliação

## 1. Fonte, escopo e execução

Fonte única dos requisitos de produto: [`historia-aceitacao/grupo08.txt`](../../historia-aceitacao/grupo08.txt), com 25 histórias e seus critérios de aceite. Os identificadores US01–US25 são os do próprio arquivo. Esta versão não usa a entrevista, o arquivo de comparação ou a especificação antiga para completar requisitos.

Implementação: [`prototipo2/grupo08/index.html`](../grupo08/index.html), `style.css`, `core.js` (regras) e `app.js` (interface). Apenas frontend em HTML, CSS e JavaScript, sem frameworks, bibliotecas remotas, backend ou serviços reais. A versão antiga em `prototipo/grupo08` e seu relatório foram preservados. A página de entrada de `prototipo2` também contém o link deste grupo.

Na **raiz do projeto** (`/Users/rodrigorgs/Documents/ChatGPT/engsoft-20262`), execute:

```sh
caddy file-server --listen :8000 --domain localhost
```

Acesse **https://localhost:8000/prototipo2/grupo08/**. O Caddy ativa HTTPS local. A porta 8000 deve estar livre. Para servir somente a pasta `prototipo2`, execute o mesmo comando dentro dela e acesse `https://localhost:8000/grupo08/`.

A autenticação usa Web Crypto, disponível em contexto seguro, como HTTPS local. Senhas são transformadas por PBKDF2/SHA-256 com salt aleatório individual de 16 bytes e 100.000 iterações; somente salt e hash são persistidos. Não há senhas em texto simples nos registros de usuários. A senha inicial de demonstração, como os demais dados de cenário, é pública no código e nas ferramentas de teste. O critério usa o termo “criptografada”; a implementação usa hash de senha, não criptografia reversível.

Persistência em `localStorage`, chave exclusiva `elo-grupo08-aceitacao-v1`: não mistura dados com o protótipo anterior. Sessão, vínculos, arquivos, relógio e histórico sobrevivem ao recarregamento na mesma origem/navegador. Portas diferentes têm armazenamentos independentes. Use anexos pequenos; o navegador limita o espaço local. Falhas de armazenamento são informadas, e uma mudança pode ficar somente em memória até o reinício da página.

### Contas e cenário inicial

Todas as contas usam a senha **`Teste123!`**.

| Conta | Engenharia de Software | Laboratório de Programação |
|---|---|---|
| ana@exemplo.test | Professor | Aluno |
| bruno@exemplo.test | Aluno | Monitor |
| carla@exemplo.test | Professor | Professor |
| diego@exemplo.test | Aluno | Sem vínculo |
| eva@exemplo.test | Aluno | Sem vínculo |
| fabio@exemplo.test | Monitor, autorizado a ver código | Sem vínculo |

Relógio inicial: **26/11/2026 às 09:00**, horário local simulado. O relógio fica congelado até ser alterado, e todas as datas de eventos e regras temporais usam esse valor.

Códigos iniciais: `ENG08` e `LAB08`. “Equipe Horizonte” está cheia, com Bruno e Diego (2/2); “Equipe Aurora” possui três vagas. Engenharia contém uma atividade vencida, duas futuras individuais (uma sem arquivo), uma futura em grupo, uma nota de Bruno, um comunicado e uma pergunta com resposta. Laboratório contém uma atividade futura sem arquivo. Esses dados são fictícios para explorar diferentes estados.

### Ferramentas de teste

No fim de qualquer tela há a área **“Ferramentas de teste — não faz parte dos requisitos do produto”**:

- Consultar/alterar a data e hora simuladas e avançar 1, 24 ou 72 horas. Saltos sobre uma janela de lembrete geram o evento com o horário simulado de entrada na janela. Retroceder não duplica lembretes já gerados.
- Caixa de e-mails simulados com destinatário, assunto, conteúdo, horário e evento de origem. Ela permanece vazia: as histórias não exigem e-mail, e as notificações foram implementadas no próprio sistema. Não há envio real nem notificações de notas, revisões, fórum ou matrícula inventadas.
- Expirar o código de uma turma no instante atual para testar a exceção de US06. Trata-se de preparação de cenário, não de uma regra de validade do produto.
- Reiniciar o cenário: restaura dados, senhas, relógio e sessão somente desta versão. É possível repetir os testes sem apagar dados de outros grupos. Em caso de armazenamento inválido, a tela inicial oferece reinício de emergência.

### Roteiro de avaliação manual

1. **Cadastro e sessão:** tente senha curta, e-mail inválido e e-mail existente; cadastre uma nova conta com senha contendo oito caracteres, letra e número. Entre com credenciais incorretas e confira a mensagem. Entre como Bruno, recarregue e confira a permanência da sessão; saia e confira o encerramento.
2. **Papéis e painel:** Bruno aparece como aluno em Engenharia e monitor em Laboratório. Seu painel reúne somente entregas pendentes de turmas em que é aluno; próximas datas incluem suas turmas e mostram seu papel. Cada item abre a turma ou atividade. Na turma de Engenharia, Bruno não tem Participantes nem Gestão; no Laboratório tem Participantes e criação de atividades, mas não código sem permissão.
3. **Criar turma:** no painel, preencha nome e período e confirme a declaração de professor. A turma aparece imediatamente no painel com papel Professor. Campos obrigatórios vazios não confirmam. Essa declaração é uma suposição, não um critério do arquivo.
4. **Equipe, remoção e participantes:** Ana pode associar uma conta existente como professor ou monitor em Gestão. Tentar associar alguém já vinculado produz erro. Em Participantes, todos os papéis aparecem. Remova uma associação, entre com a conta removida e observe que a turma desapareceu. Reassocie a mesma conta sem cadastrá-la de novo. Em uma turma recém-criada com único professor, tente remover esse professor: o sistema impede. Com dois professores, é possível remover um, inclusive a si mesmo.
5. **Código:** com Ana, consulte o código, regenere e copie o novo. Uma conta ainda não vinculada falha com o anterior e ingressa com o atual. Repetir matrícula falha. Nas ferramentas, expire o código atual; uma segunda conta sem vínculo recebe a mensagem de expiração. Regenerar gera outro código sem expiração predefinida. Ana também pode conceder ou retirar a permissão de um monitor ver o código. Monitores autorizados consultam e copiam; não regeneram.
6. **Atividade:** com Ana ou um monitor, abra Atividades e “Cadastrar e publicar atividade”. Teste campos vazios, prazo igual ao relógio e prazo passado; depois publique uma atividade futura. Teste as combinações individual/grupo e exige/não exige arquivo. A lista é ordenada por prazo e os detalhes mostram descrição e comportamento de entrega.
7. **Grupos:** Eva, sem grupo, pode ver Horizonte sem vagas e entrar em Aurora. Não pode entrar em outro grupo nem criar outro na mesma turma. Após reiniciar, Eva pode criar um grupo com nome e capacidade; já participa dele como criadora. Professores e monitores consultam todos os integrantes. A unicidade vale por turma, não por conta global.
8. **Submissão individual e coletiva:** Bruno pode registrar “Discussão presencial” sem anexo. Para “Especificação de requisitos”, o anexo é obrigatório. Para “Protótipo em equipe”, envie um arquivo como Bruno e entre como Diego: ambos veem a entrega vinculada a Horizonte, com autor, horário e integrantes no envio. A equipe docente vê os entregues/não entregues e pode abrir/baixar o arquivo. Uma conta sem grupo recebe orientação para entrar em um antes da entrega coletiva.
9. **Prazos e pendências:** reinicie, abra a especificação como Bruno e ajuste para 27/11/2026 08:59; envio ainda disponível. Ajuste para 09:00: status de prazo encerrado e envio desabilitado. A pendência exibe título, turma e prazo vencido. “Análise de histórias” já começa vencida; Diego tem entrega anterior e, portanto, não a vê nas suas pendências. Entregas realizadas continuam consultáveis após o prazo.
10. **Notas e feedback:** Ana abre “Notas e feedback”, escolhe uma atividade e lança uma nota em formato livre para cada aluno, inclusive em atividades sem arquivo. Os critérios iniciais são clareza do documento e contribuição individual; podem ser editados e outros podem ser acrescentados. Uma nota de atividade coletiva continua individual por aluno. Bruno vê apenas suas notas e seus critérios; as demais atividades aparecem como “Nota pendente de lançamento”. Editar uma nota a atualiza, sem criar uma segunda nota para o mesmo aluno/atividade.
11. **Revisão:** Bruno pede revisão da discussão presencial, que já tem nota, com justificativa. O pedido começa Aberto. Ana ou monitor pode marcar Em análise e responder; Bruno vê Respondido e o conteúdo da resposta. A equipe pode atualizar nota e critérios antes ou depois da resposta na área de notas. Avaliações sem nota não oferecem pedido.
12. **Comunicados e notificações:** Ana ou monitor publica comunicado com título e texto. Todos os participantes o consultam com autor e data. Os alunos recebem uma notificação com turma e comunicado, consultável no histórico. Para testar lembrete, crie uma atividade a mais de 24 horas e avance para a janela de 24h ou salte para depois do prazo: o histórico registra o lembrete uma vez por aluno/atividade. Não há e-mail real.
13. **Fórum:** aluno publica pergunta com título e detalhamento; alunos, monitores e professores respondem, com autor e horário em todas as publicações. A equipe pode ocultar pergunta ou resposta, deixando marca de moderação. Pergunta ocultada não recebe novas respostas.
14. **Repetição:** use Reiniciar cenário e confira retorno ao relógio, contas e dados iniciais. O procedimento também apaga alterações e anexos do teste.

### Verificações técnicas reproduzíveis

Sem instalar dependências, com Node.js moderno que exponha Web Crypto:

```sh
node --check prototipo2/grupo08/core.js
node --check prototipo2/grupo08/app.js
node prototipo2/grupo08/verify.cjs
```

O teste usa armazenamento isolado em memória e não altera os dados do navegador. Verifica credenciais e hash, duplicidade de e-mail, sessão persistente/logout, papéis e negativas de permissão, professor mínimo, associação duplicada/remoção, código regenerado/expirado, capacidade e unicidade de grupo, entrega compartilhada, ausência/obrigatoriedade de anexo, limite de prazo, nota individual e revisão, moderação, notificações, saltos e retrocessos de relógio e reinício.

Verificação realizada nesta entrega: as três verificações acima passaram. No navegador foram confirmados login de Bruno e Ana, painel com papéis diferentes, entrega sem arquivo, exibição individual de notas/critérios, abertura de revisão, transições Aberto → Em análise → Respondido, edição de nota/feedback, resposta no fórum e reinício. Os demais percursos têm validação de regras no teste e roteiro manual acima; não se afirma cobertura automatizada integral da interface. A prévia de QA usou Caddy na porta **8008**, pois a 8000 estava ocupada por outro projeto. Nenhum processo desse outro projeto foi interrompido.

## 2. Rastreabilidade das histórias e critérios

“Implementada” significa comportamento observável na simulação, sob as suposições da seção 3; não significa garantia de segurança de produção. Nenhuma das 25 histórias ficou completamente ausente.

| História | Local e comportamentos/critério de aceite materializados | Situação e limites |
|---|---|---|
| US01 — Autenticação | Tela inicial: e-mail válido, política de senha visível, unicidade, mensagem de falha; sessão local persistente e logout; hash com salt em vez de senha em texto | Funcional; segurança real é parcial por restrição frontend. Política mínima não foi quantificada no arquivo. |
| US02 — Papéis por turma | Papel em cada cartão e contexto; uma conta aluno em Engenharia e monitor em Laboratório; ações guardadas pelo papel da turma | Implementada; não há papel global de professor. |
| US03 — Minhas turmas | Painel lista todas as turmas com vínculo ativo e papel, com acesso direto; remoção exclui a turma da lista e reassociação altera seu papel sem novo cadastro | Implementada. Atualização ao navegar/recarregar na mesma origem. |
| US04 — Criação de turma | Painel: nome, período e demais informações; validação de nome/período e vínculo automático de professor; cartão imediato | Implementada sob hipótese de professor autodeclarado na criação; campos adicionais não definidos. |
| US05 — Múltiplos professores/monitores | Gestão: associar contas existentes, rejeitar duplicidade, aplicar permissões; remover vínculo, impedindo remover o último professor | Implementada. Vínculos encerrados perdem acesso e cartão no painel. |
| US06 — Ingresso por código | Painel: valida código, expiração e duplicidade; mensagem para inválido, invalidado e expirado; inclusão imediata como Aluno | Validação implementada; política de expiração ausente na fonte. Ferramenta de teste produz código expirado. |
| US07 — Código | Gestão: gerar, visualizar/copiar e regenerar código exclusivo da turma, invalidando anterior; visualização só para professor/monitor autorizado | Implementada; só professor gera/regenera. Professor concede permissão de consulta ao monitor. |
| US08 — Participantes | Participantes: tabela de todos os vinculados com nome, e-mail e papel, incluindo alunos, monitores e professores; acesso só da equipe | Implementada. Novos ingressos entram na próxima visualização. |
| US09 — Atividade e prazo | Atividades: cadastro com título/descrição/data/hora obrigatórios e prazo futuro em relação ao relógio; publicação imediata; lista e detalhes | Implementada. Sem data separada de publicação, não especificada. |
| US10 — Individual/grupo | Cadastro seleciona tipo; cartões e acompanhamento indicam o tipo; entrega individual usa aluno, coletiva usa grupo da turma | Implementada sob decisões sobre composição e envio único. |
| US11 — Submissão | Detalhes: arquivo quando exigido ou registro sem arquivo; confirmação visual, data/hora e situação do aluno; consulta/baixar | Implementada, com um envio por aluno/grupo por atividade. Formatos adicionais não especificados. |
| US12 — Sem arquivo | Cadastro com opção não exigir arquivo; registro sem anexo; distinção visual; notas e critérios funcionam igualmente | Implementada sob hipótese de registro pelo aluno. Avaliação presencial sem qualquer registro do aluno precisa de esclarecimento. |
| US13 — Bloqueio | Relógio igual ou posterior ao prazo encerra, desabilita opção e explica; regra é revalidada na submissão; sem liberação manual | Implementada. Comparação do instante exato documentada. |
| US14 — Pendências vencidas | Atividades: bloco somente de atividades sem entrega e vencidas, com título, turma e data limite; atualização em cada acesso/alteração temporal | Implementada, inclusive considerando entregas compartilhadas em grupo. |
| US15 — Lista de atividades | Todas as atividades ordenadas pelo prazo; prazo, tipo, formato e situação; botão abre detalhes | Implementada. Aluno vê Pendente, Entregue ou Atrasada + prazo encerrado; atraso de envio não é permitido. |
| US16 — Entregas da turma | Detalhes da atividade: entregues e não entregues por aluno, grupos/integrantes e entregas com conteúdo/download; área só da equipe | Implementada. Integrantes atuais e os integrantes registrados no envio são distinguíveis. |
| US17 — Grupos | Grupos: aluno cria com nome/capacidade, já se vincula; ingresso onde há vagas; bloqueio a segundo grupo; equipe visualiza integrantes; submissão coletiva usa seu grupo | Implementada sob hipótese de capacidade definida pelo criador. |
| US18 — Notas livres | Notas e feedback: nota oficial textual de cada aluno por atividade, com ou sem anexo; salvar/editá-la torna disponível imediatamente | Implementada. Sem média ou conversão automática. |
| US19 — Desempenho individual | Notas e feedback da turma: somente nota oficial e detalhamento do próprio aluno; nota não lançada explicitamente pendente | Implementada na interface e nos fluxos de acesso; isolamento de produção depende de backend. |
| US20 — Critérios | Editor da equipe permite nome e nota/feedback de cada critério, incluindo exemplos do arquivo; aluno vê oficial e critérios próprios | Implementada. Critérios livres, sem fórmula de cálculo. |
| US21 — Revisão | Solicitação com justificativa apenas para avaliação com nota; área de pedidos da equipe com análise/resposta; aluno vê os três estados; nota/feedback editáveis após revisão | Implementada. Pedido não altera a nota automaticamente. |
| US22 — Comunicados | Equipe publica título/texto; todos os participantes consultam centralizadamente com autor e horário | Implementada. |
| US23 — Notificações | Histórico do aluno com turma/atividade/comunicado e acesso relacionado; aviso ao publicar e lembrete temporal | Implementada sob hipóteses de canal interno, antecedência e frequência. |
| US24 — Fórum | Aluno cria pergunta com título/detalhamento; todos os participantes respondem e consultam com autor/data; equipe pode ocultar publicação | Implementada sob definição mínima de moderação. |
| US25 — Painel | Página inicial consolida turmas ativas/papéis, pendências quando aluno e datas próximas; todos os itens de tarefa abrem diretamente a atividade | Implementada sob janela de proximidade de 24h; não mostra pendências de aluno onde a conta atua como equipe. |

## 3. Lacunas, ambiguidades, tensões e suposições

As decisões desta seção **não foram fornecidas pela equipe como regras do produto**. São hipóteses para tornar o protótipo testável. Devem ser comparadas pelos alunos com a entrevista, que não foi disponibilizada aqui.

| Referência | Ponto que requer esclarecimento | Hipótese adotada e efeito observável |
|---|---|---|
| US01, “requisitos mínimos de segurança” | Comprimento e composição da senha não definidos | Ao menos 8 caracteres, uma letra e um número. E-mail sem diferença entre maiúsculas/minúsculas. Não se exige símbolo, confirmação por e-mail, troca periódica ou recuperação. |
| US01, “criptografada” e “segurança” | Termo não distingue hash de criptografia reversível; autenticação segura real não cabe em frontend local | Hash PBKDF2 com salt por usuário, sem persistir a senha em texto. Sessão é um identificador no armazenamento local, sem expiração não especificada. Alterar código/localStorage pode contornar a simulação: segurança e privacidade contra manipulação deliberada são parciais. |
| US02, US04 | Professor é por turma; não se define quem pode criar a primeira turma ou comprovar essa condição | Qualquer conta pode declarar que atua como professor ao criar uma turma; não se cria papel global. O criador fica Professor apenas naquela turma. Precisa confirmar o processo de autorização com o cliente. |
| US02, US05 | Acúmulo de papéis na mesma turma e edição direta não definidos | Um papel por conta/turma, coerente com bloqueio de vínculo duplicado. Para mudar papel, professor remove e reassocia como Professor/Monitor ou a conta reingressa como Aluno por código. Sem novo cadastro. |
| US03, US05 | “Vínculo ativo”, efeitos e alcance da remoção não detalhados | Presença na lista de membros representa vínculo ativo; remover elimina acesso e participação no grupo, preservando entregas, notas e histórico já registrados. Remoção cobre qualquer papel; sempre preserva um professor. Sem exclusão de conta. |
| US04 | “Demais dados” e campos obrigatórios não enumerados | Nome e período obrigatórios, descrição adicional opcional. Não foram criadas configurações de semestre além desses campos. |
| US06, US07 | Há código expirado nos critérios, mas não se define validade, expiração ou quem a configura | Nenhuma duração padrão inventada: códigos ficam válidos até regeneração. Um campo de expiração é considerado no validador e pode ser preparado nas ferramentas de teste. A política automática de expiração do produto permanece sem implementação até esclarecimento. Regeneração não reaproveita códigos atuais ou antigos. |
| US07, “monitor com permissão” | Quem concede a permissão e quais ações ela autoriza? | Professor concede/retira permissão específica de visualizar/copiar código. Monitores não geram/regeneram, pois essa ação é atribuída expressamente ao professor. Compartilhamento é manual; não gera e-mail. |
| US09, “agendamento” | O texto só define data limite, não data de abertura/publicação | Cadastrar publica imediatamente. Não há publicação futura programada nem rascunho. Prazo deve ser estritamente futuro no cadastro. |
| US11, “conforme o formato” | Formatos aceitos, número de arquivos e reenvios não definidos | Atividade exige um arquivo ou permite registro sem arquivo; um envio por aluno/grupo. Observação textual é opcional. Não se oferece substituição nem versões. Não se restringem extensão e tamanho como regra de produto; há apenas a capacidade técnica do navegador. |
| US10, US16, US17 | Quando a composição do grupo determina a entrega, inclusive se alguém entrar depois? | Entrega pertence ao grupo; quem entra em um grupo que já entregou compartilha sua situação e pode consultar a entrega. A submissão preserva também os nomes/integrantes do momento do envio para rastreabilidade. Não se inventou bloqueio de entrada após envio. Remoção de vínculo retira o aluno do grupo. Deve-se confirmar o efeito acadêmico dessas mudanças. |
| US12, US11, US13–US15 | Avaliação presencial pode não ter qualquer submissão pelo aluno, mas as regras gerais tratam “não entregue” como pendência | “Não exige arquivo” permite o aluno confirmar um registro sem anexo, inclusive sem observações. O registro segue o prazo e a situação das demais atividades. Não há confirmação automática por nota lançada ou por presença: não especificada. Cliente deve esclarecer se essas avaliações não deveriam gerar pendência de entrega e quem registra sua realização. |
| US10, US18–US20 | Nota de grupo versus contribuição individual | Submissão é coletiva, mas nota oficial e critérios são por aluno/atividade, conforme US18 e US20. Não se replica automaticamente nota do grupo. |
| US13, US11 | Envio “antes” versus bloqueio “após” não explicita o instante igual | Aceita somente relógio estritamente anterior ao limite; no instante exato encerra. Tentativa de submissão é revalidada, além da desabilitação visual. |
| US15 | “Atrasada” e “prazo encerrado” parecem estados diferentes, mas entrega tardia é proibida por US13 | Atrasada = sem entrega e com prazo encerrado. Os dois rótulos aparecem juntos. Entrega anterior permanece Entregue; o detalhe também indica o prazo encerrado. Não há submissão atrasada aceita. |
| US16 | Entrada de alunos depois da publicação de atividades | A lista de acompanhamento usa alunos e grupos atualmente vinculados; entregas anteriores permanecem no histórico da atividade. Não há regra de dispensa por ingresso posterior. |
| US17, “desde que haja vaga” | Não define capacidade nem quem a escolhe | Criador informa um inteiro positivo de capacidade ao criar; valor inicial do formulário 3, editável antes de criar, não um limite fixo. Não há tamanho global presumido, aprovação de ingresso, saída ou migração de grupo, pois não foram solicitados. |
| US18–US20 | Escala da nota, critérios obrigatórios, pesos e cálculo da nota oficial | Nota oficial é texto livre não vazio. Critérios também são livres, com exemplos iniciais editáveis de clareza do documento e contribuição individual. Um critério pode ter nota, feedback ou ambos no mesmo campo. Nota oficial não é calculada a partir deles; não há média. Avaliação sem entrega também pode receber nota. |
| US21 | Quantidade de pedidos, prazo para pedir/responder, obrigatoriedade de analisar antes de responder e efeitos sobre nota | Justificativa não vazia; permite vários pedidos sem prazo inventado. Equipe pode responder diretamente de Aberto ou após Em análise. Resposta conclui o pedido. Nota/feedback são atualizados no editor de avaliação, não automaticamente pelo texto da resposta. Histórico dos pedidos é preservado, mas não há versionamento de cada nota. |
| US22–US23 | Canal, frequência e janela de “prazo próximo” | Notificações internas, histórico persistente; um lembrete a até 24 horas por aluno/atividade, mesmo se já houve entrega. Comunicado notifica alunos atualmente vinculados, sem retroagir para novos matriculados. Nota, revisão e fórum não geram notificação. Caixa de e-mails fica vazia, porque não há canal e-mail especificado. |
| US23 / relógio | Processamento quando se avança sobre a janela inteira, volta no tempo ou navegador está fechado | O relógio manual não avança sozinho. Saltos registram o lembrete no instante simulado de entrada na janela, para os alunos do estado atual do cenário. Retrocesso não duplica eventos. Novos alunos dentro da janela recebem lembrete. Sem agendamento externo ou reconstrução de todas as mudanças de vínculo no passado. |
| US24, “moderar” | Não define moderação, edição/exclusão ou critérios para remover conteúdo | Equipe pode ocultar pergunta/resposta, deixando registro de moderação com autor e horário. Pergunta ocultada não expõe suas respostas nem recebe novas. Não há banimento, punição, aprovação prévia ou notificação de moderação. |
| US25, “datas/tarefas próximas” | Janela não definida e tarefas de equipe não enumeradas | Usa a mesma janela de 24h das notificações, mostrando atividades das turmas vinculadas e o papel. Pendências de entrega só de turmas em que é Aluno. Não foram inventadas tarefas administrativas da equipe. |

### Contradições e limites que não devem ser escondidos

Não foi identificada contradição formal que impeça todo o fluxo. Há três tensões importantes:

1. **US12 versus US11/US14:** uma avaliação presencial sem arquivo pode não demandar nenhuma entrega, enquanto o modelo geral exige uma marca de submissão para deixar de ser pendência. O protótipo usa confirmação sem arquivo, mas não prova que isso corresponda ao cliente.
2. **US15 versus US13:** o estado “atrasada” não pode significar entrega aceita fora do prazo. Ele foi interpretado como ausência de entrega vencida.
3. **US02 versus US04:** papéis exclusivamente por turma deixam sem definição a autorização anterior à primeira criação. A declaração de professor é uma hipótese de viabilização, não um requisito.

A política real de expiração de códigos, o registro acadêmico de avaliações sem submissão e o processo de autorização de professor continuam pendentes. A interface dá acesso às simulações, mas não apresenta essas hipóteses como decisões confirmadas do cliente. Não há integrações reais, autorização em servidor ou funcionamento entre dispositivos.

## 4. Avaliação das histórias

### Cobertura das necessidades e valor para o usuário

O conjunto descreve um percurso amplo e navegável: entrada na plataforma e turma, organização da equipe, tarefas individuais/coletivas, acompanhamento das entregas, avaliação, revisão e comunicação. Grupos (US17) sustentam a entrega coletiva (US10); critérios (US20) e revisão (US21) oferecem valor além da consulta de uma nota; painel (US25) reduz navegação entre turmas. Os benefícios são identificáveis nos textos das histórias.

Os critérios ampliam a testabilidade em relação a histórias que apenas declaram intenção: agora há prazos futuros, regra de professor mínimo, regeneração de código, estados de revisão e notas pendentes. A cobertura das necessidades **reais** não pode ser atestada sem a entrevista. Funcionalidades comuns que não constam do arquivo não foram tratadas como necessidades automaticamente.

### Correção e consistência em relação às decisões do cliente

**Não verificável com os documentos fornecidos nesta tarefa.** A entrevista e decisões adicionais não foram usadas. Os alunos devem confrontar a execução dos fluxos e as hipóteses da seção 3 com o relato do cliente. Uma interface plausível não valida a correção de uma história.

Internamente, há boa compatibilidade entre papel por turma, permissões da equipe e desempenho individual. Permissões em US02, US07, US08, US16 e US20 ajudam a definir limites de visibilidade. As tensões sobre avaliação sem submissão, estados de atraso e autorização inicial de professor ainda exigem decisão. A dependência de US06 em uma política de expiração ausente é uma lacuna de regra, não uma política que possa ser inferida com segurança.

### Clareza e ausência de ambiguidades

As histórias têm ator, intenção e benefício claros. Critérios como “impedir vínculo duplicado”, “ao menos um professor” e “data futura” produzem verificações objetivas. Outros continuam qualitativos ou incompletos: “requisitos mínimos de segurança”, “demais dados”, “com permissão”, “desde que haja vaga”, “conforme o formato”, “prazos próximos” e “moderar”. A seção 3 mostra decisões diferentes que esses termos permitem.

Para uma próxima revisão, os pontos de maior impacto são: definir quem cria turmas e como obtém autorização; capacidade e mudança de integrantes dos grupos; semântica da avaliação sem arquivo; formatos/reenvios de entrega; expiração e permissões do código; composição dos estados da atividade; cálculo ou independência entre critérios e nota oficial; canal/janela/frequência das notificações. Essas decisões devem vir da entrevista ou de esclarecimento com o cliente, e não do hábito de outras plataformas.

### Uso pedagógico deste protótipo

As hipóteses são visíveis na documentação e, nos pontos centrais, na área de teste ou nos formulários. O cenário permite observar consequências, e não apenas telas: uma remoção muda acesso e painel; um salto temporal muda bloqueios e notificações; uma entrega coletiva altera a situação dos integrantes; uma edição de nota aparece ao aluno; uma revisão muda de estado. Isso fornece evidências para avaliar completude, coerência e compatibilidade com o cliente sem tomar as decisões de implementação como verdade sobre os requisitos.
