# Grupo 02 — protótipo com histórias e critérios de aceitação

## 1. Fonte, execução e roteiro de teste

Esta versão usa exclusivamente `historia-aceitacao/grupo02.txt` como fonte de requisitos do produto. Os identificadores US01–US26 são os originais desse arquivo; não correspondem aos mesmos números da versão anterior. A entrevista não foi utilizada. O protótipo anterior e seu relatório permanecem preservados.

Na raiz do repositório, execute:

```sh
caddy file-server --listen :8000 --domain localhost
```

Abra **https://localhost:8000/prototipo2/grupo02/**. O Caddy serve HTTPS para esse domínio e pode solicitar a confiança no certificado local. Se houver outro servidor na porta 8000, encerre o servidor que você iniciou antes de executar o comando. Não há instalação de bibliotecas, build, frameworks, backend ou serviços reais.

Arquivos:

- `prototipo2/grupo02/index.html`: entrada.
- `prototipo2/grupo02/style.css`: apresentação responsiva.
- `prototipo2/grupo02/core.js`: regras do domínio, independentes da interface.
- `prototipo2/grupo02/app.js`: telas, navegação e persistência local.
- `prototipo2/grupo02/test.cjs`: testes de comportamento com Node, sem dependências externas.
- `prototipo2/relatorio/grupo02.md`: este relatório.

Os dados persistem no localStorage, em chave própria desta versão. As identidades, mensagens, notas e integrações são fictícias. O login Google é simulado por seleção de identidade, sem senha local, consentimento OAuth ou transmissão ao Google. A interface simula permissões e privacidade; arquivos e armazenamento continuam inspecionáveis no navegador, como é esperado de um frontend sem backend. A caixa de e-mails é uma ferramenta de teste com acesso a todos os destinatários, não uma funcionalidade disponível aos estudantes no produto real.

### Identidades e cenário

Na tela de entrada, escolha uma conta e pressione **Continuar com Google**:

| Identidade | Acesso inicial |
| --- | --- |
| Administração | Concede permissão para criação de turmas |
| Helena Costa | Professora na turma atual; estudante na turma antiga; pode criar turmas |
| Carla Dias | Monitora na turma atual; pode planejar atividades e corrigir, mas não gerenciar participantes |
| Ana Lima e Bruno Reis | Estudantes do grupo aberto Horizonte |
| Diego Melo | Estudante criador do grupo fechado Aurora |
| Eva Souza | Estudante sem grupo, útil para testar ingresso e remoção |

Não existe senha. A área de teste permite simular uma nova identidade Google fictícia para testar concessão de permissão e convites.

O relógio inicia em **26/11/2026 às 10:00:00**, independentemente da data real. A turma atual contém uma atividade em grupo com duas etapas, uma atividade individual e grupos abertos/fechados; a turma antiga contém nota publicada e entrega histórica. O convite inicial da turma atual é `ENG2026`, com 8 vagas incluindo equipe. A configuração fictícia e os valores iniciais são dados de teste, não novos requisitos.

### Ferramentas obrigatórias

Em **Ferramentas de teste — não faz parte dos requisitos do produto**:

- Consulte e altere a data/hora, inclusive os segundos, ou avance 1h/24h. Datas de publicação, prazos, carimbos de submissão e e-mails usam somente esse relógio civil simulado, independente do fuso do computador. Ele não avança sozinho.
- Consulte destinatário, assunto, conteúdo, horário e evento de cada e-mail. Quando há salto de tempo, a mensagem informa o instante programado e o instante do processamento. Não são enviados e-mails reais.
- Restaure os dados e o relógio iniciais para repetir testes. Isso encerra a sessão desta versão e apaga suas alterações locais, preservando a versão anterior.

### Roteiros de aceitação

**Acesso e equipe (US01–US09)**

1. Entre como Carla: consulte a turma, abra uma atividade e confirme as opções de planejamento e correção; não há ações para adicionar ou remover participantes.
2. Entre como Helena e consulte a turma antiga: seu papel muda para estudante. Na atual, abra “Participantes da turma” e tente remover Ana ou Diego: o histórico de grupos bloqueia a remoção. Eva pode ser removida no cenário inicial. Restaure para o restante dos testes.
3. Simule outra identidade nas ferramentas. Confirme que ela não cria turmas. Entre como Administração, conceda-lhe permissão, entre novamente com ela e crie uma turma.
4. Como Helena, gere convite com limite igual à ocupação atual e tente ingressar com outra identidade. O ingresso é bloqueado. Amplie o limite e tente código ou link; não pode haver vínculo duplicado.

**Planejamento e relógio (US10–US14, US21)**

1. Como Helena ou Carla, crie atividade com título, descrição e “Múltiplas etapas”. Adicione três etapas, remova uma e reordene as duas restantes. As ações só estão disponíveis antes da publicação da atividade.
2. Informe publicação posterior ao prazo: o sistema deve rejeitar. Configure datas distintas por etapa e políticas distintas para atraso. Adicione critérios com mínimo, máximo e pesos como `1,5`; rejeite `1,55`. Publique a atividade.
3. Como estudante, confirme que somente etapas cuja publicação já ocorreu aparecem nas entregas e no cronograma. Avance o relógio e observe a disponibilização. O cronograma da turma é ordenado por prazo, mesmo se a ordem de etapas for diferente.
4. Criação de atividade gera e-mails aos alunos; mudança de prazo gera novos e-mails. Em Planejamento, configure ou desative lembretes. No cenário inicial, **26/11 às 18h** dispara o lembrete de dois dias para formação do grupo; Eva e a equipe são destinatários, enquanto quem já tem grupo não é.
5. Confirme que os lembretes de sete dias já vencidos são processados na inicialização, com horário programado anterior ao processamento. Repetir renderização ou retroceder/avançar o relógio não duplica um mesmo evento. Restaurar limpa os eventos e permite repeti-los.

**Grupos (US15–US17)**

1. Como Eva, tente ingressar no Aurora fechado: não existe autoingresso. Como Diego, adicione Eva: todos os integrantes recebem os avisos simulados. O limite próprio do Aurora é 2, inferior ao teto 3 da atividade, e a terceira entrada é bloqueada.
2. Restaure. Como Eva, ingresse no Horizonte aberto. Tente criar ou ingressar em um segundo grupo: não é permitido. Observe os avisos de entrada e, ao sair, os de saída.
3. Como equipe, crie atividades individuais, com grupos manuais e com sorteio. No modo manual, crie grupos e adicione estudantes. No sorteio, todos os estudantes são distribuídos uma única vez, em equipes de tamanho máximo configurado; não há novo sorteio sobre grupos já existentes.

**Submissões (US18–US20, US22)**

1. Como Ana, envie Especificação com texto multilinha e/ou links. Como Bruno, confirme a mesma entrega e horário. Não há upload.
2. Antes do prazo, use Reenviar, alterando texto e relógio com segundos. Apenas o último texto e horário permanecem; não há histórico da resposta anterior.
3. No instante **28/11 às 18:00:00**, a primeira etapa ainda aceita envio/reenvio no prazo. Às **18:00:01**, o reenvio fica bloqueado mesmo permitindo atrasos.
4. Restaure e avance para depois desse prazo sem ter enviado: a etapa aceita uma primeira entrega e marca “Entregue com Atraso”. Nova tentativa atrasada é bloqueada. Após **02/12 às 18h**, a etapa Protótipo bloqueia até mesmo o primeiro envio, pois sua política não aceita atraso.
5. Em **27/11 às 08h**, envie Protótipo sem ter enviado Especificação: as etapas são independentes.
6. Como equipe, filtre pendentes, atrasadas e entregues. Consulte o texto e os links. Cada submissão/reenvio de grupo gera uma notificação interna na área “Notificações da equipe”. Não gera um e-mail adicional de entrega.

**Notas e cópia (US21, US23–US26)**

1. Como Carla ou Helena, abra a grade. Lance valores dos critérios: a nota coletiva aparece em todas as linhas do grupo, e a individual fica em sua linha. Valores fora de mínimo/máximo são rejeitados.
2. Veja a nota final de rascunho mudar a cada edição válida, inclusive após ponto extra individual. No exemplo individual, nota `0,8`, peso `1` e extra `0,5` resultam em `8,5`; extra `3` respeita o teto `10`.
3. Valores não lançados impedem o cálculo em vez de virarem zero silenciosamente. A soma de pesos igual a zero sinaliza cálculo indisponível. Abra a explicação da contradição da fórmula.
4. Publique notas e consulte como Ana e Bruno: apenas resultados próprios aparecem, sem acesso à grade. Edite o rascunho como monitora; o estudante continua vendo a publicação anterior. Republique para disponibilizar a revisão. Cada publicação gera e-mails a todos os estudantes.
5. Use **Preparar texto para copiar**; um campo com texto tabulado fica selecionado. Copie e cole em uma planilha externa. O protótipo não envia os dados a nenhum serviço e não usa uma API externa de exportação.

## 2. Rastreabilidade das histórias

“Implementada” indica comportamento observável na simulação local, considerando as decisões da seção 3. Integrações e segurança reais não são o escopo solicitado.

| História | Local e comportamento implementado | Situação |
| --- | --- | --- |
| US01 | Entrada: autenticação Google simulada por identidade; nenhum cadastro ou recuperação de senha local | Implementada como simulação de integração |
| US02 | Administração / Permissões: concessão de criação de turmas a usuários específicos | Implementada |
| US03 | Turmas e atividades: permissões derivadas do papel no vínculo da turma; cenário com Helena em dois papéis | Implementada |
| US04 | Minhas turmas: criar turma somente com permissão concedida | Implementada |
| US05 | Professor adiciona equipe na turma; professor/monitor planejam e corrigem; monitor impedido de gerir participantes | Implementada |
| US06 | Equipe e convite: link/código com limite de participantes; valida lotação | Implementada |
| US07 | Minhas turmas e link de convite: ingresso autenticado por código ou URL | Implementada |
| US08 | Participantes: remoção de estudante sem histórico; bloqueio se há grupo formado ou submissão | Implementada |
| US09 | Participantes e Minhas turmas: colegas da turma atual e consulta de turma passada | Implementada |
| US10 | Nova atividade / Planejamento: título, descrição, única/múltiplas etapas; adicionar/remover/reordenar antes de publicar | Implementada, incluindo critérios de aceitação |
| US11 | Planejamento: publicação, limite e política de atraso por etapa; limite anterior à publicação rejeitado | Implementada, incluindo critérios de aceitação |
| US12 | E-mails simulados na criação, alteração de prazo e publicação/republicação de notas | Implementada |
| US13 | Planejamento: lembretes de grupos/entregas, padrão 7 e 2 dias; relógio dispara para pendentes e equipe | Implementada com prazo de grupo opcional assumido |
| US14 | Turma: cronograma de etapas em ordem crescente da data limite | Implementada |
| US15 | Criação: individual ou grupo; máximo obrigatório; formação por estudantes, manual ou sorteio | Implementada, incluindo critérios de aceitação |
| US16 | Grupos: nome, limite próprio até o teto, aberto/fechado, adição manual, bloqueio de segundo grupo e de lotação | Implementada, incluindo critérios de aceitação |
| US17 | Grupos: entrada/saída gera e-mails aos integrantes | Implementada |
| US18 | Minhas entregas: apenas campo de texto, registro com segundos e status compartilhado pelo grupo | Implementada, incluindo critérios de aceitação |
| US19 | Minhas entregas: reenvio até o prazo sobrescreve texto, links e horário; sem histórico de versões | Implementada, incluindo critérios de aceitação |
| US20 | Entregas: atraso somente com política permissiva e nenhum registro anterior; tag “Entregue com Atraso” | Implementada, incluindo critérios de aceitação |
| US21 | Planejamento / Rubrica: múltiplos critérios, grupo/individual, escala e peso obrigatório; máximo de uma casa decimal | Implementada, incluindo critérios de aceitação |
| US22 | Entregas e pendências: filtros e acesso às respostas; Notificações da equipe para entregas de grupo | Implementada com canal interno assumido |
| US23 | Grade: rascunhos persistidos, revisão após publicar, cópia publicada independente até nova publicação | Implementada |
| US24 | Grade: cálculo instantâneo pela fórmula literal, ponto extra individual e limite 10 | Parcial quanto à intenção: contradição entre média e produtório, e ausência de pesos de etapa |
| US25 | Grade editável com todos os estudantes; tabela selecionável e texto tabulado para cópia | Implementada |
| US26 | Minhas notas: final e detalhamento publicado por etapa e critério apenas do próprio estudante | Implementada, com resultado condicionado à interpretação da US24 |

## 3. Lacunas, ambiguidades, contradições e suposições

As decisões abaixo viabilizam testes e **não são requisitos fornecidos pela equipe**.

| Referência / trecho | Questão encontrada | Decisão mínima adotada e efeito |
| --- | --- | --- |
| US01: “login … conta do Google” | Provedor, primeiro acesso e identificadores institucionais não detalhados | Identidades fictícias com nome/e-mail, sem senha. Primeiro login simulado de uma identidade nova cria usuário sem permissão de criação. Não há habilitação pendente de estudante ou recuperação de senha, pois não pertencem a esta fonte. |
| US02–US04 | Perfil global de professor versus papel por turma | Concessão administrativa só autoriza iniciar turmas. Quem cria torna-se professor daquela turma; nas outras, continua com seu papel específico. Não há revogação de concessão porque não foi pedida. |
| US05 | Adição de professores/monitores já vinculados não especificada | Adiciona contas que ainda não pertencem à turma; não existe promoção/troca de papel de um vínculo existente. Monitor pode toda a gestão de atividades e correção implementada, mas nenhuma inclusão/remoção de usuário na turma. |
| US06–US07 | “Participantes” inclui ou não docentes? Convites expiram? | Lotação inclui equipe e estudantes; turma nova começa com 30 vagas fictícias ajustáveis. Novo convite invalida o anterior e não expira. Vínculo existente não é duplicado. Link abre a tela autenticada para confirmar ingresso; não inscreve silenciosamente. |
| US08: “já possua entregas submetidas ou grupos formados” | Histórico ou somente vínculo atual? | Registra participação histórica em grupo: sair depois não libera remoção da turma. Submissão individual ou coletiva também impede remoção. Não há exclusão de entregas para contornar esse histórico. |
| US09 | Encerramento e edição de turmas antigas não detalhados | Cenário antigo é fornecido como consulta; não existe comando de encerramento nem alteração na turma encerrada. |
| US10–US11: “antes da publicação” e “Data/Hora de Publicação” | Publicação da atividade versus de cada etapa | Atividade começa em rascunho e exige ação explícita de publicar. Depois disso, etapas abrem individualmente pelo relógio; a ordem editorial pode divergir da cronológica. Etapa única exige uma; múltiplas exigem pelo menos duas. Adição/remoção/reordenação e definição de rubrica só antes de publicar. Datas e atraso permanecem configuráveis para permitir mudanças de prazo da US12. |
| US10–US11 | Edição de título/descrição e alteração de formato após criar | Não foram acrescentadas manutenção do título/descrição da atividade nem mudança posterior de modalidade/grupos. O título de etapa é editável junto às suas datas. Não existe exclusão de atividade publicada. |
| US11, US14, US18 | Publicação futura: pode visualizar cronograma e enviar antes? | Estudantes só veem etapas após sua data de publicação, com atividade publicada. Equipe vê rascunhos e agendamentos. Isso permite observar o efeito do campo temporal sem expor submissão prematura. Confirmar se o cliente deseja cronograma antecipado. |
| US12: “sempre que uma tarefa for criada” | Enviar ao criar o rascunho ou ao disponibilizar? | E-mail sai na criação do rascunho, pois o evento expresso é criação. A mensagem não revela etapas ainda não publicadas. Publicar a atividade não dispara outro e-mail. Publicar notas, inclusive revisões, ou mudar prazo dispara para todos os alunos atuais, mesmo os sem pendência. Não há envio manual de avisos, apesar do título abrangente, pois o corpo da história enumera só eventos automáticos. |
| US13: “prazos (de grupos e de entregas, por padrão 7 e 2 dias antes)” | Um prazo para formação não é definido em outra história; pode significar 7 dias para grupo e 2 para entrega | Campo opcional de prazo de grupo, somente para lembretes. Padrão de dois lembretes (7 e 2 dias) para cada modalidade, editável/desativável. Não inventa bloqueio de grupos por prazo. Confirmar se a intenção era uma antecedência diferente por modalidade. |
| US13 | Quem é pendente? Como processar saltos e datas retroativas? | Grupo pendente = estudante sem grupo na atividade. Entrega pendente = sem submissão da sua unidade individual/grupo. Equipe recebe lembretes mesmo sem alunos pendentes. Eventos vencidos são processados ao renderizar/alterar relógio, uma única vez por atividade/prazo/antecedência, com destinatários verificados no processamento. Alterar prazo/antecedência cria um evento distinto; retroceder não desfaz ações nem duplica o mesmo evento. Há lembretes já vencidos no cenário inicial que aparecem na primeira abertura. |
| US15 | Individual tem critérios “de grupo”? | Entrega individual não exige criar grupo e só aceita critérios individuais. Confirmar se “Grupo” deveria ser permitido como sinônimo de nota comum mesmo sem equipes. |
| US15 | Sorteio, balanceamento e repetição não definidos | Embaralha estudantes com Fisher–Yates e os distribui em blocos de até o máximo; a última equipe pode ser menor. Um único sorteio, preservando grupos existentes. Não foi inventada regra de afinidade, balanceamento ou sorteio repetido. No modo manual, professor ou monitor cria grupos vazios e adiciona estudantes. |
| US16: “definindo seu limite” e “limite máximo definido pelo professor” | Qual teto prevalece? | Criador escolhe um limite próprio entre 1 e o máximo da atividade. Vale o menor teto, sem ultrapassar o definido pela equipe. Adição manual em grupo fechado pelo criador; grupo aberto por autoingresso. “Adicionado/aprovado” é concretizado pela adição direta, sem fluxo de pedidos não detalhado. |
| US16–US17 | Saída, criador que sai e mudanças após entregas não detalhadas | Existe saída voluntária para exercitar a notificação expressa na US17. Grupo e submissões permanecem; criador que sai não pode adicionar colegas, e não há transferência de criador. Não se inventou bloqueio de movimentação após entrega. Grupos vazios ficam preservados. |
| US16–US18, US26 | Efeito da troca de grupo sobre status, notas e histórico | Resposta pertence ao grupo, que tem identificador estável, e registra integrantes do último envio. Quem ingressa herda o status de envio do grupo; quem sai passa a consultar a unidade do novo grupo, se houver. Correção de grupo usa membros atuais; histórico permanece para acompanhamento e bloqueio de remoção. Notas coletivas publicadas são consultadas conforme grupo atual; mudanças de vínculo podem mudar sua disponibilidade ao estudante. Falta definir congelamento de equipes, transferência de notas e acesso ao grupo antigo. Essa limitação é relevante para aprovação do fluxo. |
| US18–US20 | Precisão, instante exato e segundo envio atrasado | Segundos registrados pelo relógio simulado. Igualdade ao prazo conta como dentro do prazo; um segundo depois é atraso. Fora do prazo, qualquer registro anterior bloqueia novo envio, inclusive um primeiro envio que já tenha sido atrasado, conforme o critério “sem nenhuma entrega registrada”. Reenvio substitui integralmente o texto e horário, sem cópia da versão anterior. |
| US21 | Escala, peso negativo/zero, zero na soma e critérios depois da publicação | Mínimo deve ser menor ou igual ao máximo, e nota deve estar na escala. Peso aceita racional finito com até uma casa decimal, incluindo zero/negativo, pois a fonte não exige positividade. Vírgula e ponto decimal são aceitos. Soma zero impede cálculo com mensagem. Critérios são definidos no rascunho da atividade; não se altera rubrica após publicar. Isso evita inventar migração de notas existentes. |
| **US24: “média ponderada das etapas” versus “10 * produtório entre notas e pesos / soma dos pesos”** | **Contradição matemática central: média usa somatório, não produtório; além disso, os pesos definidos em US21 são dos critérios, não das etapas. Escalas arbitrárias não são necessariamente normalizadas.** | **Calcula literalmente `10 × ∏(nota × peso) / ∑peso` com todos os critérios de todas as etapas, sem normalizar nem supor pesos adicionais por etapa. A interface exibe o aviso e a expressão. Não substitui por média silenciosamente. A intenção de média entre etapas permanece parcialmente atendida até esclarecer a fórmula, normalização e agregação.** |
| US24: final “de 0,0 a 10,0”, extra e rascunho | Ponto extra negativo? Notas incompletas? Arredondamento? | Extra numérico opcional por estudante/atividade, vazio vale zero. Campos não preenchidos impedem final, sem assumir zero. Resultado limitado entre 0 e 10; não impõe positividade ao extra ausente na fonte. Calcula sem arredondamento intermediário e mostra até duas casas, com ao menos uma. Cada alteração válida recalcula e persiste o rascunho. |
| US22: “recebendo notificação quando um grupo entrega” | Canal não indicado, ao contrário dos e-mails de US12/US13/US17 | Notificação interna direcionada à equipe existente no instante do envio/reenvio. Não cria e-mail adicional não explicitado. Entrega individual não gera esse aviso, pois o trecho nomeia grupo. |
| US23, US26 | Granularidade da publicação e notas incompletas | Publicação explícita da atividade inteira, simultânea e com snapshot do rascunho. Nova publicação substitui a versão visível; não é histórico de alterações. Pode publicar incompleto: aluno vê “Não lançado” e final indisponível. Rascunho é salvo automaticamente a cada valor válido, inclusive após publicar; valores inválidos na grade impedem a publicação pela interface. |
| US25 | “Exportação” é cópia ou arquivo? | Tabela selecionável mais texto tabulado selecionado para copiar manualmente. Não gera XLSX, não acessa planilhas e não pede permissão de clipboard. |
| US26 e escopo frontend | Privacidade e segurança não podem ser reais sem backend | Telas de estudantes mostram apenas os próprios critérios individuais e notas coletivas do seu grupo; não acessam grade ou entregas dos colegas pela navegação. Ferramentas de teste são explicitamente privilegiadas. Segurança de transporte OAuth, autorização de servidor e ocultação do localStorage não fazem parte desta simulação. |

## 4. Avaliação das histórias

**Cobertura das necessidades.** O arquivo cobre o percurso de autenticação e concessão de acesso até atividades, equipes, respostas e notas. As prioridades declaradas encontram suporte nos critérios de aceitação e nos roteiros de teste. A versão especifica comportamentos importantes para avaliação: publicação independente, reenvio destrutivo, primeiro envio atrasado, escala e peso, grade e revisão de notas. Permanecem decisões não cobertas sobre mudanças de grupos após submissões, publicação da atividade versus etapas, cálculo entre etapas e governança das turmas antigas. São questões a validar, não funcionalidades assumidas como necessárias ao cliente.

**Correção e consistência em relação às decisões do cliente.** Não se pode confirmar aderência à entrevista porque ela não foi usada. Internamente, a restrição dos monitores é clara e compatível com suas responsabilidades de gestão/correção. US19 e US20 articulam a janela de reenvio e o primeiro atraso de forma testável. A US24 tem contradição entre terminologia e expressão matemática; a nota não pode ser tratada como validada pelo cliente enquanto isso não for esclarecido. O limite próprio do grupo e o teto da atividade precisam de precedência, aplicada aqui pelo menor limite.

**Clareza e ausência de ambiguidades.** Os critérios de aceitação das histórias prioritárias reduzem a interpretação e possibilitam cenários positivos, negativos e de fronteira. Persistem termos amplos: “tarefa criada” versus publicada, “prazos de grupos”, “notificação”, “histórico” e “média ponderada das etapas”. Faltam exemplos numéricos de nota com mais de um critério e etapa; um exemplo aprovado pelo cliente provavelmente resolveria a principal contradição. Também é preciso especificar a visibilidade antecipada do cronograma e a estabilidade do vínculo às equipes.

**Valor para o usuário.** Os benefícios estão ligados a ações observáveis: planejar, coordenar equipes, corrigir, revisar e copiar notas. O controle de reenvios e rascunhos reduz erros operacionais; a distinção de papéis permite testar a delegação à monitoria. A principal ameaça ao valor é produzir uma nota tecnicamente calculável, porém diferente da pretendida. O protótipo torna essa consequência visível para que os alunos confrontem o resultado com as decisões reais do cliente.

## 5. Verificação e limites

Validação de sintaxe:

```sh
node --check prototipo2/grupo02/core.js
node --check prototipo2/grupo02/app.js
```

Testes de comportamento:

```sh
node prototipo2/grupo02/test.cjs
```

**37 cenários automatizados passaram**, cobrindo permissões, lotação, remoção com histórico, edição/reordenação de etapas, datas, lembretes e destinatários, formação de grupos, reenvio, atraso, escala, pesos, publicação e cálculo. Os testes usam o domínio real do protótipo, sem dependências externas, e não substituem os roteiros de aceitação no navegador.

Também foram verificados no navegador: login de monitora e estudante, criação de rascunho, adição/reordenação/publicação de etapas, recálculo de nota e extra, publicação, consulta privada preservando o rascunho, envio de texto/links e reinício do cenário. A prévia de uma entrega registrada está em `../grupo02/previa.jpg`. Para essa conferência foi usada temporariamente a porta 8001, pois a 8000 estava ocupada por servidores existentes; o comando de execução solicitado acima permanece o mesmo.

A execução não depende do Node; ele só é necessário para repetir os testes automatizados. A simulação não implementa concorrência real, envio real de e-mail, Google OAuth ou segurança contra inspeção de arquivos/armazenamento.
