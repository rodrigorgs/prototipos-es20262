# Grupo 10 — segunda versão do protótipo

**Fonte exclusiva dos requisitos:** `historia-aceitacao/grupo10.txt` (HU01–HU28, incluindo critérios de aceitação). A primeira especificação e a entrevista não foram usadas para decidir comportamentos desta versão. O protótipo anterior em `prototipo/grupo10` e seu relatório foram preservados.

## 1. Execução e teste

Na raiz do repositório execute:

```sh
caddy file-server --listen :8000 --domain localhost
```

Abra **https://localhost:8000/prototipo2/grupo10/**. O Caddy pode solicitar instalação/confiança no certificado local. Se o seu ambiente já servir a pasta por HTTP, use o mesmo caminho relativo `/prototipo2/grupo10/`.

Frontend em HTML, CSS e JavaScript puros; não há dependências, build, backend, OAuth, serviços externos ou envio real de e-mail. `core.js` concentra as regras e `app.js` a interface. O navegador persiste os dados em `localStorage`, chave `campus-grupo10-aceitacao-v1`, separada da primeira versão. A sessão é encerrada ao recarregar; os dados ficam salvos. Se a capacidade de armazenamento do navegador for excedida, há mensagem de erro; use o reinício para retornar ao cenário inicial.

### Contas e cenário inicial

| Conta fictícia | Papel inicial |
|---|---|
| Administração | Administrador global; pode autorizar professores |
| Helena Costa | Professora autorizada, docente de Engenharia de Software |
| Marcos Santos | Monitor de Engenharia de Software, sem autorização global para criar turma |
| Ana Lima | Estudante em Engenharia de Software; professora em Seminários |
| Bruno Reis | Estudante de Engenharia de Software |
| Carla Souza | Estudante de Engenharia de Software |
| Diego Alves | Conta cadastrada; nome pré-cadastrado na turma, aguardando ingresso |

Todos os e-mails usam o domínio fictício `example.test`. O login Google é representado pela escolha de uma conta fictícia, identificada explicitamente como simulação. Não se pretende comprovar segurança de autenticação real com este frontend.

A turma inicial possui código **ENG10**, relógio **26/11/2026 às 10h**, lembretes **7 e 2 dias antes**, e atividade **Projeto de requisitos**:

- Grupos até **29/11/2026 às 18h**, máximo de 2 integrantes nas ações de estudantes. Horizonte é aberto e começa lotado com Ana e Bruno; Farol é fechado, criado por Carla.
- **Análise inicial**: coletiva, resposta textual, aceita primeiro envio tardio, entrega até **03/12/2026 às 18h**, peso 2. Critério do grupo de 0–5 com peso 2 e critério individual de 0–10 com peso 1.
- **Defesa individual**: sem submissão na plataforma, avaliação individual, prazo **05/12/2026 às 18h**, peso 1.
- **Etapa em preparação**: não publicada; aparece apenas a professor e monitor e fica fora do boletim até ser publicada.

### Roteiro funcional sugerido

1. Entre como **Administração** e autorize Bruno a criar turmas. Entre como Bruno e observe a opção de criação. Entre como Ana e alterne entre as duas turmas para verificar os diferentes perfis.
2. Como Helena, abra **Participantes e convite**, cadastre, edite e remova um nome sem histórico. Tente remover Ana: o vínculo em equipe bloqueia a ação. Como Marcos, verifique que o gerenciamento de participantes não aparece, mas atividades, grupos, notas, lembretes e exportação estão disponíveis.
3. Como Diego, use **Ingressar por convite**, código ENG10, consulte os nomes e selecione Diego. O segundo ingresso é recusado. Alternativamente abra o link exibido pelo professor, faça login e consulte o código já preenchido.
4. Cadastre uma atividade com a primeira etapa e adicione outras. Varie individual/coletiva, com/sem submissão, publicação, peso, prazo e atraso. O formato é uma seleção exclusiva. Uma etapa não publicada não aparece para estudantes. Edite uma etapa e verifique que as outras permanecem intactas.
5. Como Carla, tente trocar para Horizonte: a lotação impede a troca e mantém sua participação. Como Bruno, saia de Horizonte. Como Carla, adicione Bruno ao grupo fechado. Como Bruno, troque para Horizonte, que agora tem vaga. Cada entrada e saída gera mensagens aos envolvidos.
6. Como Bruno, saia e crie um grupo aberto ou fechado. A criação exige habilitação na atividade e prazo aberto; a conta só pode ter um grupo por atividade. Desabilite criação como professor e teste novamente. Veja a indicação de estudante sem grupo e de tempo restante.
7. Avance o relógio para **30/11/2026** em **Ferramentas de teste**: todas as alterações de grupo dos estudantes ficam bloqueadas. Professor e monitor ainda criam, renomeiam, alteram modo, movem membros e dissolvem grupos. Eles podem ultrapassar o máximo; a especificação impõe essa restrição às ações dos estudantes.
8. Como Ana, registre uma resposta na Análise inicial. Como Bruno, consulte a mesma resposta e substitua-a enquanto o prazo estiver aberto. Somente a última versão permanece. Carla não vê a resposta de Horizonte.
9. Avance para **04/12/2026**: Horizonte não pode reenviar mesmo com atraso habilitado. Farol pode fazer o primeiro envio tardio se ainda não tiver enviado. O registro indica atraso, sem desconto automático. Desabilitar a política bloqueia novos envios tardios, sem apagar os anteriores.
10. Na Defesa individual não há formulário de resposta nem upload, mas professor e monitor conseguem avaliar. Para testar envio individual, crie uma etapa individual com envio habilitado.
11. Como professor ou monitor, avalie Análise inicial: no critério coletivo de Horizonte lance **4,0/5,0**, para Ana lance **5,0/10,0**, extra **0,5**. A prévia de Ana é **7,5**: `(8 × 2 + 5 × 1) / 3 + 0,5`. Se Bruno receber **8,0** no individual e extra zero, sua nota é **8,0**, embora compartilhe a pontuação coletiva. Valores fora da faixa e com mais de uma casa decimal são recusados.
12. Lance **9,0** na Defesa individual de Ana: a nota da atividade é **8,0**, por `(7,5 × 2 + 9 × 1) / 3`. Como há uma única atividade publicada, a nota final também é 8,0. Adicione outra atividade para testar pesos entre atividades.
13. Consulte **Boletim** e publique as notas. Como Ana, veja somente seu boletim, seus critérios individuais e extra, e os critérios coletivos do seu grupo. Edite a nota como Helena: Ana continua vendo a versão antiga até nova publicação. Não há solicitação formal de revisão de nota.
14. Em **Ferramentas de teste**, restaure e avance 7 dias. São gerados lembretes ao cruzar seus horários, inclusive vários em um salto; professor e monitor recebem avisos de prazo expirado. Consulte as notificações de cada conta e a caixa de e-mails com destinatário, assunto, conteúdo, horário simulado e evento.
15. Configure outra antecedência em **Lembretes** e compare os próximos eventos. Em **Cronograma**, confira as etapas ordenadas por prazo. Em **Exportar tabelas**, prepare as notas ou entregas para cópia, copie o texto tabulado com Ctrl+C/Cmd+C e cole numa planilha.
16. Restaure os dados e o relógio para repetir. O reinício limpa somente esta segunda versão.

## 2. Rastreabilidade por história

Os identificadores são os do arquivo de origem. “Simulada” indica integração substituída por comportamento local, conforme o escopo solicitado, e não integração real incompleta.

| História | Local e comportamento observável | Situação |
|---|---|---|
| HU01 — Conta Google | Entrada com contas Google fictícias, identidade por conta e botão Sair | Simulada; OAuth real fora do escopo |
| HU02 — Autorizar professor | Administração → Autorizar professores; criação recusada sem autorização | Implementada |
| HU03 — Criar turma | Criar turma; vínculo de professor automático e convite próprio | Implementada |
| HU04 — Gerenciar participantes | Participantes e convite; cadastro/edição/remoção de estudante ou monitor; bloqueio de remoção por grupo ou entrega, inclusive preservada após dissolução | Implementada |
| HU05 — Convite | Código e link com parâmetro de convite na turma | Implementada |
| HU06 — Ingresso | Login, consulta do código e seleção de nome livre; associação da conta ao registro | Implementada |
| HU07 — Perfil por turma | Um vínculo por conta em cada turma; monitor acessa controles docentes, exceto participantes; Ana demonstra dois perfis | Implementada |
| HU08 — Atividades e etapas | Nova atividade já inclui primeira etapa; adição de etapas; orientações, formato exclusivo, envio, prazo, atraso, publicação e critérios independentes; publicação gera avisos | Implementada |
| HU09 — Alterações | Editar configurações de etapa sem alterar demais; prazo publicado gera aviso; cronograma deriva do prazo vigente; política de atraso passa a valer sem alterar registros | Implementada |
| HU10 — Consulta | Estudante vê apenas atividade e etapas publicadas, orientações, formato, previsão de envio, prazo e política de atraso | Implementada |
| HU11 — Regras de grupos | Configurar atividade: limite, prazo e permissão de criação; grupos armazenados por atividade; capacidade aplicada às ações de estudantes | Implementada |
| HU12 — Criar grupo | Grupos: criação com seleção aberto/fechado, ingresso automático do criador, impedimento por vínculo prévio/prazo/permissão | Implementada |
| HU13 — Participação | Ingresso em aberto, inclusão pelo criador em fechado, saída e troca; vaga e unicidade verificadas antes da mudança; notificações de entrada/saída | Implementada |
| HU14 — Gestão docente de grupos | Criar, renomear, alterar modo, mover, remover e dissolver; lista dos sem grupo; todas as operações disponíveis ao monitor e professor após prazo; avisos de composição | Implementada |
| HU15 — Minha equipe | Nome e membros no painel de grupos; indicação de ausência e contagem do tempo restante | Implementada |
| HU16 — Resposta individual | Formulário exclusivamente textual somente em etapa individual publicada com envio previsto; horário e atraso; envio tardio só sem envio anterior | Implementada |
| HU17 — Resposta coletiva | Exige grupo, etapa coletiva e envio previsto; mesma resposta a todos; registro e notificação ao grupo; primeiro envio tardio permitido conforme política | Implementada |
| HU18 — Reenvio | Até o prazo vigente, qualquer integrante substitui a resposta comum; apenas última versão; após prazo não reenvia, mesmo aceitando atraso; aviso ao grupo | Implementada |
| HU19 — Consulta e privacidade | Estudante vê só a resposta própria/do grupo; professor/monitor têm tabela por etapa com responsáveis, conteúdo, horário, pendências e atraso | Implementada no frontend |
| HU20 — Critérios e pesos | Editor de etapa: critérios individuais/coletivos, mínimo, máximo, uma casa decimal e peso; pesos por etapa e atividade | Implementada |
| HU21 — Avaliação e extra | Avaliar etapa com ou sem envio; intervalo e uma casa decimal; critério coletivo compartilhado, individual/extra próprio; salvar rascunho separado da publicação | Implementada |
| HU22 — Cálculo automático | Prévia ao digitar avaliação; nota normalizada ponderada + extra, notas de atividade e final ponderadas; recálculo após salvar configuração | Implementada com suposições explícitas de fórmula |
| HU23 — Publicação e boletim | Consolidado docente com status, notas e extras; publicação explícita faz snapshot por estudante; retificação preserva snapshot anterior; notifica todos estudantes; consulta privada | Implementada no frontend |
| HU24 — Antecedência | Lembretes; lista configurável de dias, padrão 7 e 2; relógio processa cruzamentos | Implementada com suposição de escopo por turma |
| HU25 — Avisos ao estudante | Notificações e caixa de e-mails: tarefa/etapa publicada, lembretes, alteração de prazos, notas, entregas/substituições coletivas e mudanças de membros | Simulada, sem envio real |
| HU26 — Avisos ao docente/monitor | Lembretes de entrega/formação e expiração no avanço do relógio, em plataforma e e-mail | Simulada, sem envio real |
| HU27 — Cronograma | Cronograma ordenado por data de entrega, recalculado a partir das etapas vigentes; respeita publicação para estudante | Implementada |
| HU28 — Exportação | Exportar tabelas: notas/etapas/extras/status e entregas; versão tabulada selecionável para copiar, sem integração externa | Implementada |

A privacidade é funcional por papel na interface; como todos os dados residem no navegador para teste, não há isolamento de segurança contra inspeção do localStorage ou do código. As ferramentas de teste deliberadamente permitem alternar identidades e consultar mensagens de qualquer destinatário, fora do produto.

## 3. Lacunas, ambiguidades, contradições e suposições

As seguintes decisões viabilizam o protótipo, mas **não foram expressas pela equipe como requisitos**.

| Referências / trecho | Questão aberta | Decisão mínima e efeito observável |
|---|---|---|
| HU01 “conta Google”; HU02 “usuários cadastrados” | Não define provisionamento de administrador nem cadastro inicial de contas | Sete contas fictícias e um administrador inicial; escolha de conta simula o Google. Não há senha, cadastro real ou OAuth. A concessão docente é global e não muda perfis em turmas existentes. |
| HU03 e HU07 | Não diz como o criador obtém o perfil na turma | Criador autorizado torna-se professor daquela turma; um vínculo por conta é imposto em cada turma. Não se fornece fluxo de adicionar outro professor, pois só se pede gerenciar estudantes/monitores. |
| HU04–HU06 | Não define campos do cadastro, identidade do monitor e associação fora do convite | Cadastro inclui nome, e-mail fictício, perfil e conta opcional. Professor pode associar conta já existente ou deixar estudante aguardando convite. Nome não precisa coincidir com o nome Google; selecionar registro comprova apenas a escolha na simulação. Monitor pode ser associado diretamente. |
| HU04 e HU07 | Efeito de mudar um estudante com histórico para monitor | Mudança de perfil é bloqueada quando há equipe ou entrega, para evitar contornar a preservação por remoção posterior. Não há transferência de autoria/histórico entre perfis. Precisa ser confirmado. Identificadores dos registros permanecem estáveis nas edições de nome/e-mail. |
| HU04 “impedindo a remoção” | Histórico após troca, dissolução ou remoção de atividade não detalhado | Entrega guarda os participantes no momento do último envio, além do remetente. Mesmo sem grupo atual, esses registros bloqueiam remoção. Apenas a última resposta é conservada; não se mantém histórico de versões. Não há exclusão de atividades/etapas, que não foi pedida. Avaliação isolada sem entrega ou grupo não gera bloqueio adicional. |
| HU05–HU06 | Expiração/revogação de convite e identificação segura não especificadas | Convite estável sem expiração, código único por turma. Registro já associado não pode ser escolhido novamente. |
| HU08, HU10 | Publicação da atividade versus publicação da etapa | Atividade possui publicação própria; etapa só aparece ao estudante quando ambas estão publicadas. Criar atividade exige primeira etapa na mesma operação de formulário. Publicação de tarefa e de etapa são eventos distintos; ao criar ambas publicadas podem ser enviados dois avisos correspondentes. Rascunhos não enviam avisos. |
| HU08–HU09 | Mudança de formato de etapa com dados existentes não especificada | Não se muda individual/coletiva se já houver entregas ou avaliações na etapa; a interface informa o impedimento. Uma migração sem perda de autoria exige esclarecimento. Orientações, publicação, prazo, política e pesos continuam editáveis independentemente. |
| HU09, HU18 | Efeito de alterar prazo sobre entregas e rótulos anteriores | Registros preservam o horário e a classificação de atraso do último envio, sem reclassificação retroativa. Prazo atualizado pode reabrir reenvio. Habilitar atraso nunca libera substituição após prazo se já existe resposta. |
| HU11–HU15 | Fronteira do prazo, fuso e relógio real não definidos | Horário local simulado, precisão de minuto, aberto até o minuto limite inclusive; o minuto seguinte fecha. Todas as comparações usam o relógio de teste, que fica fixo até alterado. Não se exige que a formação preceda o envio, pois essa relação não está especificada. |
| HU11–HU14 | Ações docentes ultrapassando limite; integrante ainda não autenticado | Máximo impede apenas ações dos estudantes, como diz HU11. Professor/monitor podem excedê-lo. Registros pré-cadastrados, inclusive ainda sem conta associada, podem ser incluídos em grupos e receber e-mails no endereço cadastrado. |
| HU12–HU14 | Nome do grupo e criador após saída | Nome é informado na criação. Identidade do criador é conservada ao sair; ser criador continua permitindo adicionar colegas a esse grupo fechado durante a formação. Não há sucessão automática de liderança. Criador não pode tomar colega de outro grupo. Mudar o modo/nome é gestão docente; estudante escolhe modo na criação. |
| HU13–HU14 “notificar integrantes” | Inclui quem saiu? Notifica troca uma ou duas vezes? | Destinatários são a união dos membros imediatamente antes e depois de cada entrada/saída, incluindo ingressante e quem saiu. Troca gera saída no grupo antigo e entrada no novo, podendo gerar duas mensagens à pessoa que trocou. Dissolução notifica os membros removidos. Renomear ou mudar modo, sem entrada/saída, não gera notificação adicional. |
| HU14, HU17, HU19, HU21 | Efeito de mover/dissolver grupo depois de resposta e correção | Resposta e critérios coletivos ficam vinculados ao ID estável do grupo. Membro novo vê a resposta atual desse grupo; quem sai deixa de vê-la na interface estudantil. Dissolução preserva a resposta para consulta docente identificada como grupo dissolvido; não transfere automaticamente para outro grupo. A nota em rascunho usa o grupo atual; versão publicada permanece congelada até republicação. Regra definitiva de autoria/notas em mudanças de composição precisa ser esclarecida. |
| HU16–HU18 | Resposta vazia e limites de texto não definidos | Texto não vazio é exigido; não há limite de caracteres arbitrário nem upload/link separado. Um URL digitado é parte do texto. Armazenamento depende da capacidade local do navegador. |
| HU20–HU22 “intervalo mínimo–máximo”, “proporcionalmente” | Normalização de intervalo com mínimo diferente de zero | Usa-se `10 × (pontuação − mínimo) / (máximo − mínimo)`. Ex.: intervalo 2–6, pontuação 4 equivale a 5,0. Exige máximo maior que mínimo para evitar divisão por zero; intervalos e lançamentos têm no máximo uma casa decimal. |
| HU20–HU22 “peso numérico” | Peso negativo, zero e conjunto incompleto | Pesos finitos não negativos; zero exclui da média. Sem soma de pesos positiva, critério ausente ou nota que ficou fora da faixa após edição, o resultado é “—”, nunca zero presumido. É possível publicar boletim parcial com “—”; sem regra de nota mínima para publicar inventada. |
| HU21–HU22 “ponto extra individual” | Em qual nível o extra é somado? Pode ser negativo ou exceder 10? | Extra não negativo por estudante **em cada etapa**, somado após média ponderada dos critérios. Nota da etapa limitada a 0–10 para respeitar a escala declarada. Extra não é somado novamente na final. Essa interpretação e o teto devem ser confirmados; o enunciado não define explicitamente o nível do extra. |
| HU20–HU22 “pesos das etapas e atividades” | Ordem das médias e arredondamentos não explicitada | Critérios normalizados → média ponderada da etapa + extra → média ponderada das etapas na atividade → média ponderada das atividades na disciplina. Arredonda-se cada resultado para uma casa decimal, convencionalmente para cima no empate, usando precisão numérica do JavaScript. Pesos não precisam somar 1 ou 100. |
| HU10, HU22–HU23 | Rascunhos de atividade/etapa entram na final? | Somente atividades e etapas publicadas participam do boletim consolidado e da nota final. Etapa não publicada ainda pode receber avaliação docente. Publicá-la muda o cálculo no rascunho; requer nova publicação de notas para atualizar o estudante. Não foi incluída etapa oculta no resultado estudantil. |
| HU21–HU23 | Escopo da publicação de notas e granularidade do status | Uma ação publica o boletim da turma inteira, copiando o detalhe de cada estudante. Retificações, pesos e composições mudam só o rascunho; snapshot anterior permanece. Status é por estudante: Rascunho, Publicado ou Rascunho com versão publicada. Metadados de nota também são congelados (nome da etapa, critério, peso, extra, grupo). |
| HU23 e HU04 | Estudante incluído após publicação de notas | Não possui snapshot anterior; fica sem notas públicas até próxima publicação. As publicações enviam mensagens a todos os estudantes pré-cadastrados da turma, inclusive ainda não vinculados a uma conta. |
| HU24 “padrão 7 dias e 2 dias antes” | Antecedência por etapa, por tipo ou por turma? | Lista de antecedências por turma aplicada igualmente a prazos publicados de entrega e de formação. Padrão envia dois lembretes para cada prazo: 7 e 2 dias antes. Configuração aceita dias inteiros não negativos. Só atividades com etapa coletiva produzem eventos de prazo de grupos. |
| HU24–HU26 | Criação com gatilho já passado, salto de tempo, retrocesso e repetição | Disparo somente quando o relógio cruza o instante futuro; não se enviam avisos retroativos ao cadastrar/publicar uma etapa ou mudar antecedência. Salto amplo processa todos os instantes cruzados. Mensagem recebe o horário programado do evento. Retroceder não apaga mensagens nem duplica gatilho já executado para o mesmo prazo e antecedência. Alterar prazo cria novo conjunto de gatilhos futuros. |
| HU25–HU26 | Texto, agrupamento e destinatários de lembretes não definidos | Cada evento produz uma mensagem por destinatário, com assunto e conteúdo factuais e os dados do evento. Estudantes recebem os eventos enumerados por HU25; professor e monitor recebem lembretes e expiração. Não se inventam avisos docentes por submissão, ingresso na turma ou publicação de notas. Lembretes alcançam todos os participantes da turma, mesmo quem já entregou, pois não há regra de supressão. Expiração alcança somente professor/monitor. |
| HU26 “prazo expirado” | Horário de notificação versus limite inclusivo | Gatilho é processado ao avançar para depois do limite; mensagem registra o instante do prazo como referência da expiração. No próprio minuto limite ainda é possível enviar. |
| HU27–HU28 | Formato de cronograma e integração com planilhas não definidos | Cronograma é tabela de etapas por prazo. Exportação é tabela visível e texto TSV selecionável, não arquivo nem integração real. Professor/monitor exportam o rascunho com status, permitindo identificar dados ainda não publicados. |

### Consistência e limitações relevantes

Não há contradição inequívoca que impeça os fluxos principais. Há tensões que precisam de decisão do cliente:

- **HU22, escala 0–10 versus extra:** somar extra pode ultrapassar 10; o protótipo adota teto, sem afirmar que foi pedido pelo cliente.
- **HU04 e HU18, preservação versus última versão:** guarda-se só a autoria da última resposta. Quem participou apenas de uma versão substituída e não tem outro vínculo pode não manter impedimento de remoção. Se “histórico” significar todas as participações passadas, é necessária regra adicional, compatível com não manter versões do conteúdo.
- **HU14 versus autoria/resultados coletivos:** controle total de composição após prazo pode mudar o acesso a entregas e cálculo de rascunhos. O snapshot publicado impede exposição imediata de retificações, mas não decide a regra acadêmica definitiva de transferência de notas.

A simulação não prova autenticação segura, confidencialidade de backend, entrega de e-mail ou processamento enquanto o navegador estiver fechado. Esses componentes foram substituídos localmente como solicitado, e o relógio precisa ser avançado pelas ferramentas de teste.

## 4. Avaliação das histórias

**Cobertura das necessidades e valor.** As histórias cobrem de forma ampla o ciclo de gestão acadêmica: identificação, autorização docente, participantes, etapas, grupos, respostas, avaliação, publicação, comunicação, cronograma e transferência de tabelas. Os papéis e objetivos evidenciam valor direto para estudante, professor e monitor. A independência de etapas, o envio textual e o rascunho de notas permitem testes objetivos, sem presumir funcionalidades comuns que não foram pedidas.

**Correção e consistência em relação às decisões do cliente.** Não é possível avaliar fidelidade à entrevista, porque ela não foi consultada e não faz parte da fonte de requisitos desta tarefa. O protótipo materializa o texto fornecido; os alunos devem comparar os comportamentos e, em especial, as suposições acima com as decisões relatadas pelo cliente. Nenhuma suposição de implementação é apresentada como decisão dele.

**Clareza.** Os critérios tornam observáveis várias fronteiras importantes: primeiro envio tardio versus reenvio, exclusividade do formato da etapa, proibição de upload, competência do monitor, privacidade individual e preservação da última versão publicada. Essas regras já permitem cenários positivos e negativos com resultados determinados.

**Ambiguidades restantes.** Ainda faltam exemplos numéricos de normalização, extra e arredondamento, regra de completude da avaliação, efeito de mudanças de composição depois de respostas/notas e escopo das antecedências. A distinção entre publicar tarefa/etapa e publicar notas também merece exemplos de estados combinados. O domínio numérico dos pesos é pouco definido.

**Consistência interna.** HU16–HU18 determinam coerentemente o atraso somente para primeira entrega. HU21 e HU23 exigem corretamente snapshots publicados, em vez de mera flag que deixaria retificações visíveis. O limite de HU11 é explicitamente para estudantes; limitar também docentes contrariaria a leitura de controle total de HU14. As interações de HU04, HU14, HU18 e HU22 precisam dos esclarecimentos listados, mas não justificam introduzir regras silenciosas.

**Sugestões de aceitação para a equipe discutir.** Definir exemplos com mínimo diferente de zero e extra acima do teto; estabelecer resultado com critério faltante e peso zero; decidir se membro transferido leva autoria/nota; esclarecer quando e para quem lembretes são suprimidos; indicar o comportamento de rascunhos de etapas na nota final. São questões para avaliação das histórias, não requisitos adicionados ao produto.

## 5. Verificação

Execute os testes locais com:

```sh
node --check prototipo2/grupo10/core.js
node --check prototipo2/grupo10/app.js
node prototipo2/grupo10/test.cjs
```

Os nove cenários automatizados passaram, abrangendo autorização e perfil único, permissões de monitor, bloqueio de remoção por histórico, grupos/lotação/trocas/prazo, resposta comum e substituição, atraso, independência de etapas e publicação, fórmulas/intervalos/snapshots, normalização/teto e lembretes/expiração sem duplicidade.

A verificação no navegador local confirmou login simulado docente, listagem de etapas, lançamento e gravação de nota 7,5, publicação, consulta privada da estudante, envio textual coletivo, notificações de entrega e publicação, troca de identidade e reinício de dados/relógio. A captura `prototipo2/grupo10/preview.jpg` registra a interface restaurada. O servidor de QA usou HTTP na porta 8010, pois havia outro serviço na porta 8000; não foi alterado o serviço existente. O comando Caddy acima é a instrução de execução da entrega, não uma alegação de execução dele nesta verificação.
