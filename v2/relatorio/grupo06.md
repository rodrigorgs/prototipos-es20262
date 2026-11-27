# Grupo 06 — protótipo 2 com critérios de aceitação

## Fonte, escopo e execução

A única fonte de requisitos do produto nesta versão é `historia-aceitacao/grupo06.txt`, com 22 histórias. O arquivo `grupo06.txt` da raiz não foi usado para complementar requisitos. A versão anterior em `prototipo/grupo06` e seu relatório foram preservados. Não foram mantidos o cadastro por matrícula nem a importação de notas da especificação antiga, pois não aparecem nesta fonte.

Na raiz do projeto, execute o comando solicitado:

```sh
caddy file-server --listen :8000 --domain localhost
```

Abra `/prototipo2/grupo06/` no servidor local: normalmente [https://localhost:8000/prototipo2/grupo06/](https://localhost:8000/prototipo2/grupo06/) com o domínio explícito `localhost`, que habilita HTTPS no Caddy. Se o servidor estiver configurado para HTTP, use [http://localhost:8000/prototipo2/grupo06/](http://localhost:8000/prototipo2/grupo06/). A porta 8000 precisa estar livre; não é necessário instalar dependências. O tratamento do certificado local depende da configuração do Caddy no computador.

A aplicação é HTML, CSS e JavaScript nativos, sem frameworks, backend, Google real ou envio real de mensagens. `core.mjs` concentra regras, `app.mjs` controla as telas e `style.css` define a apresentação. É necessário servir os arquivos por HTTP(S), pois a aplicação usa módulos JavaScript. A persistência usa `localStorage`, chave `grupo06-aceitacao-v1`, separada do protótipo anterior.

### Identidades e cenário inicial

| Identidade fictícia | Papel inicial |
|---|---|
| Helena Costa | Professora autorizada, responsável pelas duas turmas |
| Miguel Alves | Monitor de Engenharia de Software |
| Ana Lima | Estudante; integrante e criadora da Equipe Horizonte |
| Bruno Reis | Estudante; integrante da Equipe Horizonte; autor da entrega inicial |
| Carla Souza | Estudante sem grupo |
| Daniel Freitas | Estudante sem grupo; ainda não autorizado como professor |
| Administrador | Pode conceder autorização de professor |

O relógio inicia em **26/11/2026 às 09h00**. As datas são horários civis simulados, sem conversão de fuso: 09h00 continua 09h00 em qualquer navegador. O relógio só muda por ação nas ferramentas de teste. A turma Engenharia de Software tem convite `ENG26` e estas etapas:

| Atividade / etapa | Liberação | Prazo | Características |
|---|---|---|---|
| Projeto de requisitos / Análise em equipe | 25/11 às 09h | 28/11 às 18h | Texto coletivo, sem atraso; critério de grupo 0–10 peso 2 e individual 0–5 peso 1 |
| Projeto de requisitos / Reflexão individual | 27/11 às 10h | 03/12 às 18h | Texto individual, primeiro envio tardio aceito; critério 0–10 peso 1 |
| Avaliação individual / Prova escrita | 26/11 às 08h | 03/12 às 10h | Fora do sistema, individual; critério 0–20 peso 2 |

Os grupos de Projeto de requisitos têm máximo de três integrantes e prazo de definição em 28/11 às 18h. A outra atividade reserva a formação à equipe docente. A turma histórica Fundamentos de Computação (2026.1) tem uma prova com notas publicadas 8,0 para Ana e 6,0 para Bruno.

### Roteiro de testes

1. **Acesso e autorização:** entre com Daniel na tela Google simulada. Não há opção Criar turma. Nas ferramentas de teste, troque para Administrador, conceda acesso a Daniel e volte a Daniel. Criar turma passa a estar disponível. Uma conta nova pode ser simulada na tela de acesso, sem matrícula ou senha.
2. **Participantes e permissões:** com Helena, em Gerenciar turma, tente remover Ana ou Bruno: grupos/entregas bloqueiam a ação. Daniel pode ser removido no estado inicial. Adicione pessoas já conhecidas, edite os dados simulados e consulte o link de convite. Com Miguel, a área Gerenciar turma não aparece; todas as operações de etapas, grupos, notas, avisos, lembretes e painel continuam disponíveis.
3. **Etapas:** crie atividade com primeira etapa; adicione uma segunda etapa. Informe prazo anterior à publicação e observe a recusa. Defina individual/coletiva e no sistema/fora dele. Altere o prazo de uma etapa publicada e consulte a notificação como estudante. Mude para Ana: Reflexão individual fica oculta até 27/11 às 10h. Em Cronograma só entram etapas publicadas, ordenadas pelo prazo.
4. **Grupos:** com Carla, ingresse no grupo aberto Horizonte: o grupo atinge três membros. Daniel não consegue ingressar por limite. Ana não pode criar outro grupo na mesma atividade. Feche o grupo com Ana; adição passa a ser feita pelo criador. Como Miguel, edite, crie e exclua grupos, inclusive no modo docente. O grupo de uma atividade é reutilizado em todas as etapas coletivas dela.
5. **Envios:** como Ana, veja a resposta inicial de Bruno e reenvie outra versão; como Bruno, confira a mesma resposta e uma notificação da entrega. Só a última versão existe. Como Carla fora de um grupo, tente enviar na etapa coletiva: não há campo de envio. Prova escrita nunca disponibiliza envio de texto.
6. **Prazos:** em 28/11 às 18h00, reenvio ainda é aceito. Em 18h01, é bloqueado. Mesmo habilitando atraso, quem já enviou não pode reenviar. Em Reflexão individual, avance além de 03/12 às 18h sem ter enviado: o primeiro envio é aceito e aparece atrasado para docentes; o segundo é bloqueado. Não há desconto automático de nota.
7. **Notas e fórmula:** no cenário reiniciado, com Helena ou Miguel, lance 8,0 em Qualidade da análise para o grupo Horizonte; 4,0 em Contribuição individual para Ana; 10,0 em Reflexão para Ana; 10,0 em Domínio dos conceitos para Ana; e 1 ponto extra para Ana. A prévia é **8,3**: `10 × (0,8×2 + 0,8×1 + 1×1 + 0,5×2) ÷ 6 + 1`. Antes de publicar, as notas permanecem ocultas à estudante. Publique, consulte como Ana, depois edite uma nota com a equipe: Ana continua vendo a versão anterior até nova publicação. Valores fora do intervalo ou com mais de uma casa decimal são recusados. Extra alto limita a nota final a 10,0.
8. **Notificações:** às 18h de 26/11 são processados os lembretes de dois dias para o prazo de 28/11. Verifique e-mail e notificação interna para estudantes, professora e monitor. Avance além do prazo: somente a equipe recebe a expiração. Configure outra antecedência em Lembretes e teste eventos futuros. Publique aviso imediato ou programado e confira os e-mails enviados aos estudantes. Publicações de atividade/etapa, alterações de prazo, notas, entregas e composição de grupos produzem notificações internas conforme seus destinatários.
9. **Cópia e histórico:** use Copiar tabela de notas, Copiar cronograma ou Copiar acompanhamento e cole numa planilha. Se o navegador impedir a cópia automática, a aplicação apresenta o texto tabulado selecionável. Consulte a turma de 2026.1 com Ana e Bruno: cada um vê apenas suas notas.
10. **Repetição:** Reiniciar dados e relógio apaga somente o cenário desta versão. Voltar o relógio não desfaz entregas, edições, e-mails ou notificações já processadas.

## Rastreabilidade das histórias

Os identificadores H01–H22 correspondem aos números originais. A tabela trata o núcleo observável; “implementada” não elimina as decisões documentadas a seguir.

| História | Local / comportamento do protótipo | Cobertura e limites |
|---|---|---|
| H01 Acesso Google | Tela inicial, escolha de conta retornada pelo Google simulado; sair e entrar | Implementada como integração simulada |
| H02 Autorização | Administrador → Autorizar professores; bloqueio de criação de turma sem autorização | Implementada |
| H03 Ambiente e participantes | Criar turma; Gerenciar turma; adicionar, editar e remover pessoas; bloqueio por grupo ou entrega | Implementada; edição de dados Google é simulação |
| H04 Convite | Entrar por convite; aceita código ou URL; link preenche o convite e a entrada exige ação | Implementada |
| H05 Equipe docente | Gerenciar turma → adicionar professor/monitor; monitor opera atividades, etapas, grupos, notas, avisos, lembretes, cópia e painel | Implementada; monitor não gerencia turma/pessoas |
| H06 Participantes | Participantes lista estudantes e equipe da turma | Implementada |
| H07 Atividades e etapas | Criação já exige primeira etapa; adicionar etapas; edição; campos por etapa; critérios; validação de datas; ocultação; notificações; cronograma | Parcial na alteração de autoria/local após respostas; demais critérios implementados |
| H08 Atraso | Política independente; bloqueios antes/depois do primeiro envio; reenvio proibido após prazo; badge de atraso; sem desconto automático | Implementada |
| H09 Agendamento | Data/hora em etapas e avisos; liberação pelo relógio simulado | Implementada |
| H10 Resposta | Texto por etapa; individual ou grupo, nunca ambos; qualquer membro envia; notifica demais; substitui última versão; confirma autor/horário; docentes veem respostas | Implementada |
| H11 Configuração dos grupos | Modo, limite e prazo por atividade; grupos comuns às etapas coletivas; equipe cria/edita/exclui e altera integrantes | Implementada |
| H12 Participação em grupos | Criação só permitida no modo estudantes; grupo único por atividade; criador entra ao criar; abertura, ingresso, adição manual, saída, limite e notificações | Implementada com interpretação do prazo |
| H13 Critérios e nota final | Critérios individuais/de grupo com intervalo e peso; número com uma casa decimal; extra individual; avaliações externas; normalização e média; edição por docentes | Implementada com tratamento explícito para notas ausentes e grupos alterados |
| H14 Publicação de notas | Salvar rascunho; botão de publicação explícita; edição preserva última versão publicada | Implementada; publicação por turma em lote |
| H15 Privacidade e consulta | Estudante vê apenas suas notas publicadas, extra e nota final; docentes veem turma | Implementada na interface; não é segurança de produção |
| H16 Lembretes | E-mail e notificação interna para etapas/grupos; 7 e 2 dias por padrão; antecedência configurável; expiração só para docentes | Implementada; não retroage antes do início do cenário |
| H17 Eventos | Caixa interna; publicações, prazos e notas para todos os alunos; entrega para demais integrantes; entrada/saída para demais membros | Implementada; canal interno adotado por ausência de definição |
| H18 Comunicação | Avisos publicados ou agendados; e-mail simulado a todos os estudantes atuais no horário da publicação | Implementada |
| H19 Cronograma | Lista de etapas publicadas ordenadas pelo prazo, para todos os papéis da turma | Implementada |
| H20 Cópia de tabelas | Notas finais, cronograma e acompanhamento copiados em texto tabulado; alternativa selecionável | Implementada |
| H21 Painel | Taxa de entrega por etapa, média publicada normalizada e sequência das notas por estudante | **Parcial/exploratória**: fonte diz “Escopo a definir com o cliente”; sem diagnóstico de dificuldade |
| H22 Histórico | Turmas de semestre anterior acessíveis às identidades participantes, com etapas e notas | Implementada com marcação explícita de histórico |

### Critérios prioritários e pontos verificáveis

- **H07:** atividade começa com uma etapa e aceita várias; cada etapa tem publicação, prazo, critérios, atraso, local e autoria independentes. Etapa futura não aparece ao estudante em Atividades, Grupos/Cronograma ou detalhes das notas. Docentes podem editar a etapa publicada, inclusive prazo. A mudança de prazo notifica todos os alunos; a primeira liberação notifica atividade e etapa. Monitor executa as mesmas operações de configuração. A troca de autoria/local após respostas tem limitação indicada abaixo.
- **H08/H10:** envio exatamente no prazo é aceito; depois dele, só primeiro envio em etapa que aceita atraso. A resposta existente, seja no prazo ou atrasada, impede novo envio depois do prazo. Antes do prazo, reenvio substitui integralmente a resposta. O autor efetivo, horário e atraso são consultáveis pela equipe. Grupo sem resposta e estudante sem grupo têm estados distintos. Não há anexos nem respostas fora do sistema simuladas como texto.
- **H11/H12:** validação de grupo único e limite ocorre na criação, edição e ingresso. Docentes podem operar após prazo e no modo docente; estudantes obedecem modo, prazo e abertura. O criador é incluído ao criar e pode adicionar/remover colegas na edição. Integrantes podem sair. Entrada e saída notificam os demais.
- **H13:** mínimo e máximo são próprios de cada critério e o cálculo usa `(nota − mínimo)/(máximo − mínimo)` antes dos pesos. Critério de grupo tem um único lançamento e é reutilizado pelos membros. Nota individual e extra usam estudante. Salvar alterações não modifica a versão publicada. Não existe ação de pedir revisão. A nota final é limitada a 0–10 e formatada com uma casa decimal.

## Lacunas, ambiguidades, suposições e efeitos

As decisões abaixo pertencem ao protótipo e **não são apresentadas como requisitos do cliente**.

### Identidade e turma

1. **H01/H02 — autorização inicial e contas:** a história não define cadastro de administrador, domínio Google aceito ou primeira conta administrativa. O cenário fornece um administrador fictício. A tela Google simula nome/e-mail e permite uma conta fictícia adicional. O administrador concede acesso; não há revogação, pois não foi solicitada. A autorização controla a criação de turmas. Um professor pode adicionar outra pessoa como professor da sua turma sem conceder a ela autorização global para criar outras turmas; a fonte restringe explicitamente a criação, sem definir essa dependência para a composição da equipe. O protótipo não solicita matrícula, senha ou autenticação real.
2. **H03/H05 — gerenciamento:** interpretou-se “gerenciar [...] participantes” como adicionar pessoas conhecidas, editar nome/e-mail simulados e removê-las. O nome e o e-mail são globais e a mudança se reflete nas outras turmas; isso não muda uma conta Google real. A história não define sincronização, mudança de papéis ou edição desses atributos. O papel é escolhido ao adicionar; não há conversão de papel na mesma turma. A identidade que está gerenciando não pode remover a si mesma, para manter continuidade. Esse bloqueio adicional é uma suposição de interface, a validar.
3. **H03 — vínculo anterior:** remoção é bloqueada por participação atual em grupo, autoria de entrega ou participação registrada no último envio coletivo. Não há histórico de versões de respostas ou de grupos, pois não foi solicitado. Se “já possuem [...] grupos” significar participação em qualquer momento passado, será necessário definir e armazenar esse histórico.
4. **H04 — convites:** sem expiração, revogação ou aprovação. Entrar novamente não duplica participação. Pessoas que já são docentes na turma não são também inseridas como estudantes. O link não inscreve automaticamente: identifica o convite para a conta que o usuário selecionar.
5. **H05 — monitor:** “pode fazer tudo [...] exceto gerenciar a turma” foi aplicado às operações da turma, incluindo editar atividades, corrigir/publicar notas, avisar, configurar lembretes, copiar tabelas e acessar painel. Isso não concede automaticamente autorização global para criar outras turmas; H02 continua controlando essa autorização.

### Atividades, prazos e entregas

6. **H07/H09/H17 — publicação da atividade:** não existe data de publicação própria para a atividade. Adotou-se sua primeira etapa liberada como publicação da atividade. A primeira liberação produz duas notificações: uma de atividade e outra de etapa. Novas etapas produzem apenas sua notificação. Atividade sem nenhuma etapa é impedida na criação. A edição da data para o futuro pode ocultar novamente uma etapa; eventos já enviados não são desfeitos ou repetidos. Confirmar se deve existir uma publicação independente de atividade.
7. **H07 — alterar configuração já usada:** prazo, publicação, título, enunciado, atraso, pesos e intervalo podem ser editados. Para evitar migração inventada, o sistema recusa trocar individual/coletiva ou no sistema/fora dele se já houver respostas. Também recusa trocar o tipo/remover um critério com notas ou alterar um intervalo que tornaria notas existentes inválidas. Essa é uma **limitação parcial do critério amplo de edição**, não uma regra fornecida. É preciso esclarecer migração de entregas, notas e autoria. Critérios novos podem ser adicionados; alterações de estrutura/peso afetam o cálculo imediatamente, mesmo se a nota ainda não foi republicada. Confirmar se a configuração de avaliação também deve ter versionamento/publicação.
8. **H08/H10 — instante limite:** no horário exato do prazo ainda é permitido enviar; o bloqueio e a expiração começam após ele. Uma resposta tardia já existente também impede outro envio tardio, em conformidade com “se ainda não tiver enviado nada”. A marca de atraso é comparada ao prazo atual: se a equipe prorroga o prazo, o rótulo pode mudar. Não há snapshot da política na data da entrega.
9. **H10 — versões e grupos:** apenas a última resposta é mantida por estudante ou grupo/etapa. Guarda-se autor e integrantes do último envio, para bloqueio de remoção de participantes. A consulta da resposta coletiva usa o grupo atual da pessoa. Se a composição mudar, a resposta continua pertencendo ao grupo, não a uma fotografia dos membros na entrega. O aluno que mudou de grupo poderá ver a resposta do novo grupo. Definir se a autoria avaliativa deve ser congelada no envio.
10. **H07/H10 — critérios versus autoria da entrega:** critério de grupo e individual são independentes do tipo de envio. Uma etapa individual pode ter critério de grupo, desde que existam grupos na atividade; uma coletiva pode ter critérios individuais. Não foi inventada uma exigência de correspondência entre os dois tipos.

### Grupos

11. **H11/H12 — prazo de definição:** é configurado, mas o texto não explicita seus efeitos. Adotou-se congelamento das ações dos estudantes após esse prazo: criar, editar, ingressar ou sair. A equipe continua podendo fazer tudo, conforme H11. No instante exato ainda é possível agir. Abertura não permite ingresso estudantil se o modo for somente docente. Confirmar a regra após prazo e a relação entre modo de formação e abertura.
12. **H12 — edição e saída:** o criador edita nome, abertura e integrantes; adição manual foi permitida tanto em grupo fechado quanto aberto. O estudante pode sair do próprio grupo antes do prazo. O criador mantém sua identificação de criador após sair; para editar novamente precisa reincluir-se e respeitar a exclusividade. Não há transferência de criação definida. Docentes podem deixar grupos vazios; não se impôs mínimo de integrantes. O limite máximo é inteiro positivo.
13. **H11 — exclusão e alterações com registros:** docentes podem excluir grupo, mesmo com respostas/notas, pois H11 diz “pode fazer tudo” e não fornece exceção. Os registros antigos permanecem, identificados como grupo excluído, e deixam de ser atribuídos aos antigos membros. A composição atual também define os beneficiários de uma nota de grupo. Isso pode alterar notas finais sem novo lançamento; é um ponto relevante para esclarecimento com o cliente. Notificações de saída são enviadas aos demais membros anteriores, inclusive na exclusão. O sistema não apaga os registros antigos silenciosamente.
14. **H11 — mudança de limite:** limite inferior ao número de membros de um grupo existente é recusado, sem escolher automaticamente quem remover. Não há migração entre atividades, pois cada uma possui grupos próprios.

### Notas e publicação

15. **H13 — pesos/intervalos:** exigem-se peso positivo e máximo estritamente maior que mínimo, para evitar denominador nulo e proporção indefinida. A história não explicita esses limites. Notas têm uma casa decimal numérica: `8` é aceito como `8,0`. O ponto extra é não negativo e pode ter mais casas decimais; a restrição explícita de uma casa está nos critérios. Na nota final aplica-se saturação em 0 e 10, seguida da apresentação com uma casa decimal. Não há penalidade automática por atraso.
16. **H13 — critérios sem nota:** a fórmula exige todos os critérios da turma, mas não define ausências ou notas ainda não publicadas. O protótipo inclui **todos** os pesos, inclusive de etapas futuras, e usa contribuição proporcional zero para critérios sem nota; exibe “provisória” e a quantidade de critérios faltantes. Não usa o valor numérico zero antes da normalização, porque isso seria incorreto se mínimo fosse diferente de zero. O estudante vê somente detalhes das etapas publicadas, mas a contagem e a nota final incluem todos os critérios configurados. Não se afirma que isso seja a política correta: é necessário definir cálculo parcial, faltas e divulgação de critérios futuros.
17. **H13/H14 — revisão e publicação:** existe valor de rascunho e último valor publicado por destinatário/critério e por extra. Uma edição mantém a versão anterior para o estudante até nova publicação. O botão publica todas as notas novas/alteradas da turma em lote. Não foi inventada publicação automática, seletiva por aluno ou fluxo de recurso. Pesos/intervalos são configuração única, sem versão publicada separada, conforme limitação do item 7.
18. **H15 — privacidade:** filtros da interface mostram ao estudante somente notas próprias e de seu grupo. O frontend local não é um mecanismo de segurança: `localStorage` contém o cenário completo e as ferramentas permitem trocar identidades e ler todos os e-mails. Em produção seriam necessárias autenticação e autorização em backend, fora do escopo pedido.

### Eventos, cronograma e histórico

19. **H16 — antecedência:** configuração por turma, em dias positivos, aplicada aos dois tipos de prazo. Padrão 7 e 2 dias. Não se supôs cancelamento por já ter entregue ou já estar em grupo; todos os participantes recebem. Eventos anteriores à criação/publicação do conteúdo ou ao início do cenário não são enviados retroativamente. Publicação dentro da janela de um lembrete não gera um lembrete adicional imediato. Mudanças de antecedência/prazo afetam eventos futuros, sem duplicar a mesma combinação de evento, destinatário, prazo e antecedência. Definir se a configuração deve ser por atividade/etapa e como tratar janelas já iniciadas.
20. **H16 — expiração:** notifica professores e monitores após ultrapassar o prazo, tanto de entrega quanto de definição dos grupos, mesmo que todos já tenham concluído. O horário registrado no e-mail é o horário do prazo que expirou, embora o evento só seja processado ao ultrapassá-lo.
21. **H17 — canais:** a história diz “notificado” sem escolher canal. Usou-se **notificação no sistema** para publicação de atividade/etapa, mudança de prazo, publicação de notas, entrega coletiva e entrada/saída de grupo. E-mail existe apenas onde explicitado: H16 e H18. H17 pede publicação de notas para todos os alunos; o aviso é genérico e não contém notas alheias. Entregas notificam os demais integrantes, excluindo o autor; entrada/saída também exclui a pessoa que entrou/saiu. Mudança de prazo de grupos também notifica estudantes, interpretando “mudança de prazo” de H17 de forma abrangente. Confirmar canais e granularidade dos avisos.
22. **H18 — avisos:** somente e-mail, além do aviso visível no mural; destinatários são os estudantes participantes no instante da publicação, não na criação do agendamento. Não foram criados e-mails de cadastro, convite, nota, entrega ou composição de grupo.
23. **Relógio e persistência:** eventos agendados são processados em ordem temporal ao avançar o relógio, inclusive com salto de vários dias. Não existe execução de tarefas com a página fechada; a aplicação usa exclusivamente o relógio simulado salvo. Voltar no tempo muda visibilidade/regras temporais, mas não desfaz estado; um marco de processamento evita reenvio ao percorrer novamente o mesmo intervalo. Para refazer um cenário desde o início, reinicie. Os destinatários de um evento agendado usam os participantes existentes ao processar esse evento; não há uma linha do tempo de matrículas.
24. **H19:** priorizou-se o critério explícito de H07 (“todas as etapas publicadas”) sobre uma possível leitura literal de H19 (“lista das etapas”), omitindo etapas ainda não publicadas do cronograma de todos os papéis. A equipe pode consultar as programadas em Atividades.
25. **H20:** cópia em texto tabulado, compatível com colagem em planilhas, sem exportação/importação de arquivos. Se a API de clipboard não estiver disponível ou autorizada, há alternativa de seleção manual. Não há dependência de serviço de planilhas.
26. **H21:** escopo explicitamente pendente. A visualização exploratória mostra taxa de resposta por estudante coberto, usando membros atuais dos grupos, e médias normalizadas/ponderadas das notas publicadas por etapa. Etapas externas não recebem taxa de envio. A sequência é ordenada por prazo. Não há fórmula de risco, diagnóstico, recomendação de intervenção ou coleta de acessos. Esses comportamentos não podem ser implementados com fidelidade sem esclarecimento.
27. **H22:** histórico é uma marca explícita no cadastro da turma, não inferida do relógio. A fonte não define bloqueio de escrita, arquivamento ou política de retenção. Docentes conservam suas operações em turmas antigas; estudantes mantêm as consultas/ações regidas pelos mesmos prazos.

### Tensões e questões para validação

Não há contradição lógica incontornável nos enunciados, mas há decisões que precisam ser combinadas:

- H07 permite alterar configuração já publicada; H10 exige uma única autoria por etapa e última resposta. Falta definir migração quando o tipo muda após envios.
- H11 dá poder amplo sobre grupos; H13/H14 exigem notas publicadas explicitamente. Alterar membros pode mudar quem recebe uma nota já publicada: definir se a composição é congelada.
- H13 define cálculo com todos os critérios e H15 exige apenas notas publicadas. Falta definir cálculo enquanto existirem critérios sem nota, etapas futuras e rascunhos.
- H07 explicita cronograma de etapas publicadas; H19 não repete essa restrição. O protótipo adota a restrição mais específica.
- H12 oferece autonomia para entrar/sair, mas H11 define prazo de formação sem explicar os efeitos do vencimento. O congelamento estudantil precisa de confirmação.

## Avaliação das histórias

**Cobertura das necessidades e valor para o usuário.** As histórias cobrem acesso, autorização, organização de turmas, etapas, entregas, equipes, avaliação, comunicação e histórico. Os critérios agora tornam verificáveis os fluxos de maior valor: envio coletivo, reenvio, atraso e composição da nota final. O benefício pedagógico é explícito e o protótipo permite observar consequências. O painel continua sem escopo suficiente para uma implementação conclusiva. Gerenciamento de grupos e mudanças de configuração ainda precisam de regras para dados já existentes.

**Correção em relação às decisões do cliente.** Não é possível verificá-la sem a entrevista. A indicação de que houve discussão em aula não substitui evidência do que o cliente decidiu. Esta implementação utiliza apenas a fonte autorizada e distingue critérios expressos de escolhas do protótipo. A comparação com o relato deve ser feita pelos alunos.

**Clareza.** H07, H08, H10, H11, H12 e H13 estão mais testáveis: há condições, consequências, casos proibidos e fórmula. A terminologia “atividade” e “etapa” ficou operacional. Os demais enunciados continuam em nível mais amplo e dependem de exemplos de aceitação, sobretudo autorização, publicação, lembretes e histórico.

**Consistência.** As regras de reenvio e atraso se complementam; monitor passou a ter permissão expressa de correção/configuração. Grupo por atividade é coerente com várias etapas coletivas. As principais tensões aparecem na mudança de grupos ou avaliação depois de já existirem entregas e notas. A fórmula é consistente para intervalos não degenerados e pesos positivos, mas faltam condições para dados incompletos.

**Ausência de ambiguidades.** Ainda não é atingida. Precisam ser definidos canais de H17, granularidade da publicação, estado de notas faltantes, efeito de mudanças de grupo, edição de etapas após respostas, efeito do prazo de grupos, publicação da atividade e limites do painel. O protótipo ajuda a revelar essas escolhas; seus comportamentos presumidos não devem ser promovidos automaticamente a critérios da equipe.

## Verificação

Execute os testes de regras sem instalar dependências:

```sh
node prototipo2/grupo06/tests.mjs
node --check prototipo2/grupo06/core.mjs
node --check prototipo2/grupo06/app.mjs
```

Os testes cobrem autorização, limites de permissão do monitor, remoção de participantes, convite, validação temporal, publicações, alteração de prazo, entrega coletiva, substituição de resposta, fronteira do prazo, atraso, envio externo, grupos únicos/limite/abertura, notificações, notas válidas/inválidas, normalização, pesos, ponto extra, teto, rascunho/publicação, privacidade na consulta do modelo, lembretes, aviso agendado e relógio reverso.

**Resultado:** 21 testes automatizados passaram e os dois módulos passaram na verificação sintática. Foi realizada também verificação em navegador real: acesso simulado, criação de atividade e primeira etapa, lançamento/publicação de nota de grupo, consulta exclusiva de Ana, reenvio coletivo, ocultação/liberação de etapa programada, bloqueio após prazo, e-mails dos eventos intermediários, edição de grupo pelo monitor após o prazo, ausência do gerenciamento de participantes para monitor, ordenação do cronograma, cópia da tabela e reinício do cenário. O console não apresentou erros nessa verificação. A apresentação foi inspecionada no viewport estreito disponibilizado pelo navegador; não foi feito um levantamento visual exaustivo de todas as resoluções.

A porta 8000 estava ocupada por outro servidor, e a tentativa de iniciar Caddy no sandbox não pôde abrir a porta. Para essa verificação foi usado temporariamente um servidor estático local na porta 8006, servindo os mesmos arquivos. Isso não altera o comando Caddy solicitado para a execução pelo avaliador. A captura de interface está em `prototipo2/grupo06/preview.jpg`. O cenário de teste foi reiniciado ao concluir a verificação.
