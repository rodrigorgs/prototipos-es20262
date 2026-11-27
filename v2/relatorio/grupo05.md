# Grupo 05 — protótipo da etapa 3

## Fonte e escopo

Fonte única de requisitos: `historia-aceitacao/grupo05.txt`, “Histórias do usuário com critérios de aceitação — ETAPA 3”. Foram mantidos os identificadores HU/CA do arquivo. O protótipo está em `prototipo2/grupo05/`; a versão de `prototipo/grupo05/` e seu relatório foram preservados.

Esta versão não incorpora automaticamente histórias do arquivo antigo que não aparecem na nova especificação. Cadastro, autenticação, convites, gestão de turmas, histórico e mensagens manuais não foram acrescentados. A escolha de pessoa e de turma usa dados fictícios para tornar testáveis os papéis e os vínculos exigidos pelos critérios.

## Execução

No diretório raiz do repositório, execute o comando solicitado:

```sh
caddy file-server --listen :8000 --domain localhost
```

Abra o caminho `/prototipo2/grupo05/` no endereço servido pelo Caddy. Com `--domain localhost`, versões recentes do Caddy habilitam HTTPS: endereço esperado `https://localhost:8000/prototipo2/grupo05/`. Se a instalação estiver configurada para HTTP, use `http://localhost:8000/prototipo2/grupo05/`. O protocolo deve corresponder ao servidor; ele não é uma regra da aplicação.

Observação do ambiente de verificação: havia outro servidor ocupando a porta 8000; a conferência foi feita com `caddy file-server --listen :8005`, por HTTP. A execução com `--domain localhost` também tentou abrir a porta 80 para redirecionamento, operação bloqueada no ambiente restrito. Caso sua instalação encontre essa restrição, a alternativa para servir estes mesmos arquivos apenas por HTTP é `caddy file-server --listen :8000`. Não há instalação ou compilação da aplicação.

Arquivos: `index.html`, `style.css`, `model.js` (regras), `app.js` (interface) e `model.test.js` (testes opcionais). Não há frameworks, fontes remotas, serviços reais, upload de arquivos ou backend. Os dados ficam no localStorage da origem do navegador, com chave independente do primeiro protótipo. Não use dados reais.

## Ferramentas de teste e cenário inicial

Expanda **“Ferramentas de teste — não faz parte dos requisitos do produto”**, ao final da página.

- **Perfil simulado:** Ana é professora de Engenharia de Software e aluna de Projeto Integrador; Clara é monitora de Engenharia de Software; Bruno, Diego, Elisa, Fabiana, Gabriel, Helena, Igor e Júlia são estudantes da turma; Lucas não tem vínculo. A seleção é ferramenta de teste, não um fluxo de autenticação do produto.
- **Relógio:** inicia em **26/11/2026 às 10h**, sem avanço automático. Pode ser alterado ou avançado um dia. Todas as permissões temporais e datas de registros/e-mails usam esse relógio, sem consultar a hora real.
- **Caixa simulada:** mostra destinatário, assunto, conteúdo, horário simulado e evento. Só há envios por alteração de prazo de etapa publicada (CA12.6) e alteração/novo lançamento de nota ou pontos extras após publicação (CA34.6). Exclusão de nota ou extra publicado é tratada como correção. Não há envio real, lembrete automático por passagem do tempo ou e-mail de primeira publicação.
- **Reinício:** restaura contas de teste, turmas, atividades, grupos, notas, respostas, caixa de e-mails, relógio e perfil inicial. Recarregar a página conserva o cenário salvo; reiniciar apaga os dados fictícios de teste da versão 2.

O projeto inicial tem três etapas: Especificação (coletiva, publicada, sem atraso), Protótipo (coletiva, publicada, aceita primeira entrega atrasada) e Reflexão individual (rascunho). Cada etapa tem critérios próprios. Há uma avaliação presencial sem resposta e uma leitura com resposta individual. Horizonte é o grupo de Bruno e Diego, aberto, com uma vaga; outros seis estudantes estão sem grupo. A outra turma permite verificar associação e ausência de reaproveitamento de atividades.

## Roteiros de teste

### Etapas, publicação e resposta

1. Como Ana ou Clara, abra Projeto de requisitos. Cada etapa mostra identificação, descrição, prazo, modalidade, política de atraso e critérios com máximos. A etapa Reflexão é rascunho.
2. Troque para Bruno: ele não vê a etapa Reflexão nem seus critérios. Registre a resposta de Especificação em texto. Reenvie antes de 28/11/2026 às 18h: a resposta e o horário são substituídos, sem histórico de versões.
3. Troque para Diego: a mesma resposta aparece, pois ambos estão em Horizonte. Elisa não consegue enviar uma resposta coletiva sem integrar um grupo daquela atividade. Lucas não acessa atividades.
4. Após 28/11 às 18h, Especificação bloqueia primeira entrega e reenvio. Para testar a primeira sem resposta, reinicie o cenário antes de avançar. No instante exato de vencimento o envio ainda é aceito.
5. Avance para 01/12 às 10h. Protótipo permite **uma primeira** entrega atrasada; depois de registrada, bloqueia novo envio, mesmo mantendo a permissão de atraso. A etapa permanece identificada como fora do prazo.
6. Na Leitura orientada, teste resposta individual e reenvio; não se cria resposta coletiva em paralelo. Na Avaliação presencial, não há campo de resposta nem pendência de entrega.
7. Como Clara, atualize o prazo de Especificação em “Configurar publicação e prazo”. Verifique oito e-mails, um por aluno, com o horário simulado. A outra etapa não muda. Alterar o prazo de Reflexão antes de publicá-la não envia mensagem; marque a publicação para habilitar sua consulta e os envios.
8. Em “Criar atividade”, informe título, descrição, formação de grupos quando necessária e primeira etapa. Adicione etapas independentes pelo botão “Adicionar etapa”. Experimente cadastrar critério coletivo sem habilitar grupos: a criação é rejeitada.
9. Na lista geral, abra “Cronograma por data”: etapas são ordenadas por prazo crescente. Como aluno, os cartões e contadores distinguem etapas sem resposta das já registradas; etapas presenciais não entram na contagem de pendências.

### Grupos

1. Reinicie. Como Ana ou Clara, abra Projeto de requisitos → Grupos → Configurar. Teste máximo menor que mínimo, valores não inteiros e máximo menor que os dois membros existentes. A configuração inválida não é aplicada.
2. Como Elisa, crie um grupo com nome e escolha aberto/fechado. Ela passa a ser integrante e criadora. Não consegue criar um segundo grupo nessa atividade.
3. Antes do prazo de formação (27/11 às 12h), o criador pode adicionar colegas sem grupo e abrir/fechar seu grupo; não há etapa de aceite. Não há ação de remover colegas para o criador. Como colega adicionado, saia antes de haver resposta coletiva.
4. Como Bruno, adicione Elisa a Horizonte: o grupo chega a três integrantes. Outro aluno não consegue ultrapassar esse máximo. Saindo Bruno sem resposta coletiva, a gestão passa a Diego, que entrou antes de Elisa. A saída do último integrante exclui o grupo.
5. Reinicie, registre uma resposta coletiva e tente sair: a saída é bloqueada, mesmo antes do prazo de formação.
6. Desative criação e ingresso por estudantes na configuração. Só Ana/Clara formam grupos. Após o prazo, alunos não criam, entram, saem, adicionam ou abrem/fecham grupos; os responsáveis continuam podendo incluir, mover e retirar estudantes.
7. Como responsável, use “Incluir / mover” para transferir um aluno entre grupos, respeitando o máximo no destino. Depois do prazo, confira estudantes sem grupo e grupos abaixo do mínimo.
8. Reinicie e sorteie os seis estudantes sem grupo: aparecem dois novos grupos de três na **prévia**. Horizonte continua intacto. Sorteie novamente ou descarte sem alterar dados; confirme para aplicar. A distribuição é aleatória, sem serviço externo.
9. Para cenário impossível, configure mínimo e máximo como três e adicione Elisa a Horizonte: restam cinco sem grupo. O sorteio informa que não consegue respeitar os limites e não modifica nada. Cabe ao responsável ajustar limites ou organizar manualmente; o protótipo não relaxa o mínimo silenciosamente.

### Notas, publicação e e-mails

1. Como Ana, Projeto de requisitos → Notas. Na etapa Especificação, preencha Clareza de Bruno com 5 e Consistência de Horizonte com 9 (máximo 4). “Salvar toda a grade” rejeita a operação inteira, informa o erro e destaca a célula; o 5 também não é salvo.
2. Corrija a coletiva para 4 e salve: todas as células são tratadas em uma ação. Campo vazio significa ausência/exclusão; preencher 0 registra zero explicitamente. Não é necessário haver resposta para atribuir nota.
3. Acrescente dois pontos extras a Bruno com um motivo e um ponto ao grupo com outro motivo. O total de Bruno é limitado a 10 (6 + 4 de máximos); Diego recebe a coletiva e o extra do grupo. Os extras aparecem separados dos critérios. Não há desconto automático por atraso.
4. Como Clara, veja valores publicados e em rascunho; não existem controles para lançar, excluir, editar extras ou publicar. Como Bruno, antes da publicação, a etapa mostra “Nota não publicada”, sem revelar valores.
5. Como Ana, publique as notas de Especificação. Antes da confirmação, veja quantos estudantes e grupos ainda não têm nota em algum critério. A confirmação publica todos os lançamentos existentes daquela etapa, deixando as outras em rascunho.
6. Como Bruno, confira critérios, máximos, extras/motivos e total. Como Diego, veja somente suas próprias parcelas, com “Sem nota lançada” em Clareza se vazia; nenhum zero é atribuído automaticamente. As notas dos outros alunos/grupos não são exibidas.
7. Como Ana, corrija Consistência de Horizonte: Bruno e Diego recebem um e-mail cada; o resultado muda imediatamente sem republicação. Salvar novamente sem alterações não envia mensagens. Lançar uma nota inédita após a publicação também avisa o aluno afetado.
8. Edite e exclua extras publicados, conferindo o recálculo e a mensagem. A exclusão usa botão; excluir uma nota de critério é limpar a célula e salvar a grade. Os destinatários de alterações coletivas são os integrantes atuais do grupo.
9. Lance e publique notas da prova sem envio. Consulte os totais das etapas e da atividade; o total do aluno soma apenas etapas com notas publicadas e identifica quando é parcial. Professor e monitor também veem o total incluindo rascunhos.

## Rastreabilidade por história

“Implementada” indica comportamento observável na simulação, sujeito às suposições explícitas da próxima seção. A aplicação local não constitui sistema real de segurança ou autenticação.

| História | Critérios e comportamento observável | Local | Situação |
|---|---|---|---|
| HU10 | CA10.1–10.5: professor/monitor vinculados criam atividade com nome, descrição e primeira etapa; novas etapas têm identidade própria; modalidades individual, coletiva ou sem resposta; vínculo à turma explícito | Lista de atividades → Criar atividade; atividade → Adicionar etapa | Implementada |
| HU11 | CA11.1–11.6: política separada por etapa; atraso bloqueia ou admite apenas primeira resposta; qualquer reenvio tardio bloqueado; marca fora do prazo, sem desconto automático | Etapas → Configurar publicação e prazo; formulário e acompanhamento de respostas | Implementada |
| HU12 | CA12.1–12.7: uma ou várias etapas; publicação manual, prazo, critérios, modalidade e atraso independentes; rascunho não recebe resposta; atualização de prazo publicado avisa todos os alunos | Criação de etapas e configuração; caixa simulada | Implementada; condições de publicação interpretadas como decisão manual |
| HU23 | CA23.1–23.8: aluno vinculado envia texto em etapa publicada; uma modalidade por etapa; envio coletivo associado ao grupo da atividade; somente última versão até prazo; primeira atrasada conforme política; comprovante visível | Etapas → Registrar/Reenviar resposta | Implementada |
| HU31 | CA31.1–31.5: etapas publicadas mostradas separadamente, com prazo e estado da última resposta; compartilhamento por grupo; etapa sem envio não gera pendência | Etapas e cronograma | Implementada |
| HU13 | CA13.1–13.7: critérios por etapa com nome, máximo e tipo; combinação de tipos; coletiva exige atividade com grupos; avaliação presencial também tem critérios; aluno vê a partir da publicação | Formulário de etapa e resumo dos critérios | Implementada |
| HU14 | CA14.1–14.8: somente professor edita/exclui; monitor consulta; grade por tipo e alvo com salvamento único e atômico; limites por célula; coletiva para grupo; extras com motivo; soma limitada por etapa, soma das etapas na atividade; rascunho e correções publicadas | Notas → grade, extras e totais | Implementada |
| HU34 | CA34.1–34.6: rascunho oculto ao aluno; confirmação por etapa com contagem de alunos/grupos incompletos; publicação conjunta; correção e novo lançamento após publicação visíveis imediatamente e com e-mail a cada afetado | Notas → Publicar; grade e extras; caixa simulada | Implementada |
| HU28 | CA28.1–28.5: somente resultados próprios e publicados; coletiva somente do próprio grupo; critérios/máximos/extras/motivos/total; distinção entre não publicada, sem lançamento e zero; correção imediata | Aluno → Notas | Implementada na interface; armazenamento local inspecionável |
| HU08 | CA08.1–08.7: grupos por atividade, permissões independentes, limites e prazo; valida máximo em toda inclusão/configuração; alunos bloqueados após prazo; responsáveis veem sem grupo e abaixo do mínimo | Grupos → Configurar, composição e alertas | Implementada |
| HU09 | CA09.1–09.5: consulta de composição/abertura/sem grupo; responsáveis criam, incluem, movem e retiram após prazo; sorteio só dos sem grupo, equilibrado e válido; prévia, novo sorteio e confirmação | Grupos → gestão e sorteio | Implementada para casos matematicamente viáveis; caso impossível é sinalizado sem inventar exceção |
| HU25 | CA25.1–25.4: aluno cria apenas se habilitado, dentro do prazo e sem outro grupo na atividade; informa nome/abertura, torna-se integrante/criador | Aluno → Grupos → Criar grupo | Implementada |
| HU26 | CA26.1–26.4: criador adiciona somente colega sem grupo, até máximo e prazo; ingresso sem aceite; abre/fecha até prazo; não remove colegas | Grupos → Adicionar colega / Abrir / Fechar | Implementada |
| HU27 | CA27.1–27.4: grupos e vagas visíveis; ingresso condicionado à abertura, permissão, prazo e capacidade; saída até prazo e sem resposta coletiva; sucessão pelo primeiro remanescente e exclusão quando vazio | Aluno → Grupos → Ingressar / Sair | Implementada |
| HU15 | Avaliações sem resposta, com critérios, notas e publicação | Criar etapa → Não exige resposta; Avaliação presencial | Implementada |
| HU16 | Professor e monitor consultam últimas respostas e situações de pendência/atraso por etapa e por aluno/grupo | Etapas → Acompanhamento de entregas | Implementada |
| HU22 | Lista de etapas publicadas ordenada por prazo crescente, identificando atividade, etapa e situação | Página inicial → Cronograma por data | Implementada |
| HU24 | Resumo por atividade e contadores de etapas com/sem resposta; ausência de envio em prova não vira pendência | Página inicial do aluno; cartões de atividades | Implementada |

Não há história totalmente ausente entre as 18 da fonte nova. As limitações abaixo não foram preenchidas com funcionalidades da especificação antiga.

## Lacunas, ambiguidades, contradições e suposições

As decisões desta seção **não são requisitos fornecidos pela equipe**. Elas delimitam as interpretações usadas para tornar os fluxos executáveis.

| Referência | Lacuna ou tensão | Menor decisão adotada e efeito |
|---|---|---|
| CA10.1 versus CA14.1 | “Mesmas permissões do professor para atividades” poderia ser lido como incluir avaliação, mas CA14.1 restringe notas | A regra específica prevalece: monitor cria/configura atividades, etapas e grupos, acompanha respostas e consulta todas as notas; somente professor lança/exclui/publica/corrige notas e extras. Não foi tratada como contradição insolúvel. |
| CA12.2, CA12.5 | “Condições de publicação” não define programação, retirada ou filtros de público | Publicação manual por etapa: rascunho ou publicada para os alunos da turma. Sem agendamento ou republicação/ocultação. A publicação pode ocorrer na criação ou na configuração. Se a intenção incluir agenda ou liberação seletiva, precisa ser esclarecida. |
| CA12.2, CA13.1 | Não especifica edição de critérios/modalidade após criação nem tratamento de respostas/notas existentes | Critérios e modalidade são definidos no formulário de criação de cada etapa; outras etapas podem ser adicionadas independentemente. A janela posterior altera prazo, publicação e política de atraso. Não se inventou migração de respostas, alteração de máximos ou conversão de critérios já avaliados. Essas operações não foram implementadas. |
| CA11.2–11.5, CA23.6–23.8 | Inclusividade e precisão do vencimento não expressas | Relógio e prazos têm precisão de minutos, com comparação inclusiva: no minuto informado ainda é permitido; no minuto seguinte, vencido. Horários simulados são locais, sem conversão por fuso ou avanço real. |
| CA12.6 e CA23.8 | Efeito de mudança de prazo sobre classificação de resposta já registrada não definido | O comprovante conserva a classificação no instante em que o envio foi aceito. Pendências e permissão de reenvio usam o prazo atual. Estender prazo pode reabrir reenvio, porque o instante passa a estar dentro do prazo; a nova resposta recebe nova classificação. Nenhuma alteração de prazo muda textos ou horários de respostas existentes. |
| CA12.6 | Alunos, responsáveis e etapas que não exigem envio | “Todos os estudantes da turma” é literal: notifica cada usuário com papel Aluno, inclusive sem grupo, mas não professor/monitor. Qualquer etapa publicada com prazo alterado, inclusive presencial, gera aviso. Publicar um rascunho com novo prazo não é alteração de prazo previamente publicado. |
| CA08.2, CA13.5 | Momento de habilitar formação de grupos não detalhado | Escolha na criação da atividade, com configuração de limites/permissões/prazo. Coletiva exige essa configuração. Grupos podem existir antes de adicionar a etapa coletiva; não são reaproveitados entre atividades. Não há habilitação/desabilitação estrutural retroativa. |
| CA08.4, CA08.7 e CA25.3 | Criação pelo aluno começa com um integrante, possivelmente abaixo do mínimo | Mínimo não impede criação, ingresso, saída ou gestão individual. É uma condição sinalizada aos responsáveis após o prazo, conforme CA08.7. O máximo, ao contrário, é sempre obrigatório. Não há bloqueio de envio por tamanho abaixo do mínimo, pois não está previsto. |
| CA09.4 | Pode não existir partição dos sem grupo que respeite mínimo e máximo, especialmente mantendo grupos existentes | Detecta impossibilidade, explica o número de estudantes e os limites e não altera grupos. Não preenche grupos existentes, deixa sobras ou relaxa limites silenciosamente. É necessário esclarecer a política de exceção caso o cliente queira sorteio mesmo nesses casos. |
| CA09.3–09.5, CA27.4 | Critério de balanceamento, abertura e gestão dos grupos sorteados não definidos | Entre os sem grupo, usa o menor número de grupos que caiba no máximo e distribui em tamanhos com diferença de no máximo um, validando mínimo. Estudantes são embaralhados, grupos novos ficam fechados, e o primeiro listado assume a gestão. Prévia não persiste; precisa ser confirmada. Mudanças na composição/configuração invalidam a prévia. |
| CA09.2 e CA27.3–27.4 | Movimentação por responsáveis após resposta coletiva ou publicação de notas pode alterar quem compartilha o registro | A proibição de sair após resposta é aplicada ao aluno; professor/monitor podem mover/retirar, inclusive após prazo, como pedido em CA09.2. Resposta, critério coletivo e extra coletivo pertencem ao grupo; integrantes **atuais** compartilham esses registros. Movimentação muda acesso e totais automaticamente, sem copiar registro para o aluno retirado. Grupo excluído perde sua apresentação, mas referências anteriores não são transferidas. Sem e-mail por movimentação, pois CA34.6 descreve alteração/lançamento de nota, não alteração de membros. Precisa esclarecer se deve haver congelamento de composição para avaliação. |
| CA09.2 e CA27.4 | Responsável precisa criar grupo antes de incluir membros; exclusão de grupo vazio | Criação administrativa permite grupo temporariamente vazio. Adicionar o primeiro estudante o torna gestor. Remover/sair do último membro exclui o grupo. Isso permite gestão sem inventar aceite ou convite. |
| CA13.2 | Pontuação máxima zero, precisão e critérios vazios não definidos | Máximos devem ser números positivos; notas aceitam decimais dentro de zero ao máximo. Uma etapa pode ficar sem critérios para que a entrega seja testável antes da avaliação, sem inventar critérios obrigatórios. Nesse caso, soma máxima é zero e isso é explicitamente mostrado. |
| CA14.3, CA28.4 | Como excluir nota e calcular total incompleto | Campo vazio remove o lançamento; zero permanece valor explicitamente informado. A grade inteira é validada antes de salvar. Totais somam somente parcelas existentes e avisam quando faltam critérios; a célula ausente continua “Sem nota lançada”. Aluno não recebe valores de etapas em rascunho no total. |
| CA14.6–14.7 | Valores permitidos para extra, teto individual de extras e cálculo parcial da atividade não detalhados | Extra é numérico não negativo, com motivo obrigatório e sem teto próprio; o teto final da etapa é o especificado em CA14.7. É possível editar/excluir extra. Total da atividade soma etapas; aluno vê subtotal das etapas com notas publicadas, rotulado como parcial quando aplicável. Não há pesos, média, desconto ou arredondamento de notas persistidas; apresentação limita a seis casas decimais. |
| CA34.2–34.3 e CA12.5 | Publicar notas de uma etapa ainda não publicada não definido | Exige publicar a própria etapa antes de publicar notas, evitando resultados que o aluno não consegue associar a uma etapa disponibilizada. Notas podem ser preparadas em rascunho antes disso. |
| CA34.3 | Contagem de estudantes e grupos sem nota, inclusive sem grupos formados | Conta alvos distintos: estudantes faltantes em pelo menos um critério individual e grupos existentes faltantes em pelo menos um coletivo. Um alvo não é contado várias vezes por faltar em vários critérios. Estudante sem grupo continua sinalizado em Grupos, não é contado como grupo fictício. |
| CA34.6 | Eventos equivalentes a correção, mensagens duplicadas e extras | Salvar valor idêntico não gera mensagem. Grade com várias mudanças gera no máximo um e-mail por estudante afetado naquela ação. Inclusão/edição/exclusão de extra publicado e exclusão de nota publicada geram aviso por correção; mudar o destinatário de extra avisa os antigos e novos afetados. Primeira publicação não envia, pois não há critério que peça isso. |
| HU22, HU24 | Resumo por atividade versus etapas, rascunhos e prova | Cronograma lista etapas disponibilizadas por prazo; etapas sem resposta são identificadas como tais. Contadores de pendências consideram apenas etapas publicadas que exigem resposta. Atividades com todas as etapas em rascunho podem aparecer sem etapas disponibilizadas, sem expor os critérios ocultos. |
| CA23.1, CA28.2 e escopo geral | Identidade, cadastro e segurança não fazem parte da fonte nova | Vínculos fixos e seletor de perfis apenas na ferramenta de teste. Restrições são observáveis na interface e nas operações do modelo, mas os dados ficam no navegador, sem sigilo contra inspeção do localStorage. Não há integração real de autenticação ou e-mail. |

Não foram encontradas contradições lógicas inevitáveis. Há tensões interpretativas com impacto relevante em permissões, publicação e alterações de composição; foram explicitadas acima para comparação pelos alunos com a entrevista.

## Avaliação das histórias

**Cobertura e valor para os usuários.** A nova versão detalha o ciclo de trabalho: configuração de etapas, formação de grupos, resposta, avaliação, publicação e correção. O valor é observável no planejamento por prazo, substituição da resposta, igualdade da avaliação coletiva e distinção entre notas em rascunho e publicadas. As quatro histórias correlatas conectam os critérios detalhados a visões de acompanhamento. Fluxos de acesso e ingresso em turmas não aparecem nesta fonte e não podem ser avaliados como completos a partir dela.

**Correção em relação ao cliente.** A entrevista não foi usada. Não é possível afirmar que critérios ou decisões do protótipo estejam corretos em relação ao relato do cliente. Cabe à equipe avaliadora confirmar os casos de exceção e as suposições, em especial composição após entrega, sorteio impossível, liberação de etapas e interpretação da igualdade de permissões do monitor.

**Consistência interna.** Os critérios resolvem várias lacunas da versão anterior: grupos por atividade, exclusividade por aluno, modalidade única de resposta, reenvio substitutivo, primeira entrega tardia e avaliação publicada. As referências cruzadas entre CA11, CA12, CA14, CA23 e CA34 ajudam a conectar os fluxos. CA10.1 precisa ser lido com a exceção explícita de CA14.1; uma matriz de permissões consolidada reduziria leituras divergentes.

**Clareza e verificabilidade.** Os critérios têm condições, exceções e resultados que permitem testes de fronteira: minuto do prazo, grupo lotado, nota acima do máximo, ausência versus zero e falta de notas antes de publicação. Ainda faltam decisões sobre política de publicação, mutabilidade estrutural, efeito da composição sobre resultados já publicados e casos sem distribuição válida no sorteio. Essas lacunas não devem ser ocultadas por um protótipo que invente soluções definitivas.

**Limites da avaliação.** Este artefato demonstra comportamento local e permite discussão de requisitos, não valida acessibilidade integral, segurança, concorrência entre usuários, desempenho ou entrega real de mensagens. Não se adicionaram requisitos não funcionais presumidos para simular um sistema em produção.

## Verificação executada

- `node --check` em `model.js` e `app.js`: sem erros de sintaxe.
- `node --test prototipo2/grupo05/model.test.js`: **18 testes passaram**, cobrindo permissões/vínculo, publicação, envio individual/coletivo, substituição de resposta, limite inclusivo e atraso, independência entre etapas, notificações de prazo, composição/capacidade/sucessão, sorteio confirmado e impossível, grade atômica, extras, teto, publicação e e-mails de correção.
- No navegador: criação de atividade com descrição e critério; erro da grade fora do máximo e salvamento após correção; confirmação com sete alunos sem nota; publicação; resposta coletiva e consulta dos resultados próprios publicados, com outra etapa não publicada; monitor sem controles de alteração de notas; sorteio com prévia/confirmacão mantendo Horizonte; avanço do relógio e reinício.
- Os cliques automatizados do navegador de teste não surtiram efeito inicialmente, inclusive em controles HTML nativos; a navegação por teclado ativou os controles e permitiu verificar os fluxos. Isso não foi tratado como evidência de falha de regra do produto. A interface usa botões HTML nativos com os mesmos manipuladores para mouse/teclado.
- A aparência foi inspecionada em largura de desktop e na largura estreita que o navegador apresentou ao final. Não foi feita auditoria completa de acessibilidade ou cobertura automatizada de todos os caminhos visuais.
- O cenário foi restaurado após os testes de interface. A captura `../grupo05/preview.jpg` registra a tela inicial em largura estreita.

Os testes podem ser repetidos com Node.js, mas Node não é necessário para executar o protótipo no navegador.
