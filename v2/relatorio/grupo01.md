# Grupo 01 — Protótipo 2

## Fonte e execução

Fonte exclusiva: `historia-aceitacao/grupo01.txt`, documento “Histórias de usuário e critérios de aceitação (versão 2)”. Foram usados o glossário, RG1–RG7, HU01–HU25, seus critérios de aceitação e as premissas provisórias P1–P17. Não foi consultada a entrevista, o arquivo `contexto.md` ou qualquer especificação de outra equipe. Os identificadores das histórias são os originais.

A aplicação está em `prototipo2/grupo01/`. A versão anterior (`prototipo/grupo01/`) e seu relatório (`relatorio/grupo01.md`) foram preservados. Esta versão tem relatório separado para permitir comparação.

Na raiz do repositório:

```sh
python3 -m http.server 8000
```

Abra **http://localhost:8000/prototipo2/grupo01/**. Não há instalação, build, backend, integração Google ou envio real de mensagens. `index.html` também pode ser aberto diretamente, mas é preferível usar o servidor estático para que armazenamento e cópia para a área de transferência tenham uma origem consistente. Use navegador moderno com BigInt; o cálculo usa frações exatas para não arredondar passos intermediários.

A persistência usa a chave `engsoft-grupo01-aceitacao-v2` no `localStorage`, independente da versão anterior. Dados e sessão persistem ao recarregar, por navegador e origem. Não são compartilhados entre dispositivos. A identidade escolhida é uma simulação de conta Google, permitida pelo contexto de protótipo (RG7). Não utilize dados reais.

## Cenário e ferramentas de teste

Relógio inicial: **26/11/2026 às 09h**, horário local do navegador. Não avança com o relógio real.

| Conta fictícia | Papel / contexto inicial |
|---|---|
| Marina | Administração: autoriza professores |
| Helena | Professora autorizada e responsável pelas duas turmas |
| Lucas | Monitor apenas em Engenharia de Software |
| Ana e Bruno | Alunos de Engenharia, no grupo aberto Equipe Horizonte |
| Carla, Davi e Eva | Alunos de Engenharia, inicialmente sem grupo |
| Fábio | Aluno somente de Banco de Dados; pode ingressar em Engenharia usando código/link |

Código de Engenharia: **ENG2026**. Código de Banco de Dados: **BD2026**. Em Turmas, a professora encontra os links de ingresso. O aluno recebe o link, escolhe sua conta e confirma o ingresso em Turmas.

Há uma atividade coletiva com uma etapa publicada (03/12 às 18h) e outra em rascunho (10/12 às 18h), além de uma atividade individual publicada sem envio (05/12 às 10h). Todas começam sem notas e sem entregas. Os estados já publicados fazem parte da massa fictícia; etapas criadas durante o uso sempre nascem em rascunho.

A área **“Ferramentas de teste — não faz parte dos requisitos do produto”** permite:

- Consultar/alterar data e hora, avançar 1 ou 7 dias e processar os eventos temporais atravessados.
- Consultar a caixa global de e-mails com destinatário, assunto, conteúdo, horário simulado e evento.
- Restaurar todos os dados desta versão, inclusive sessão, relógio, notificações e notas.

A caixa global é uma ferramenta do avaliador, explicitamente fora da privacidade do produto. Em **Notificações**, cada usuário só vê suas próprias mensagens. A aplicação representa cada evento com um registro que alimenta os dois canais, garantindo a correspondência entre e-mail simulado e mensagem na plataforma.

## Roteiro de avaliação

1. **Perfis e ingresso.** Entre como Fábio: Engenharia não aparece no seletor. Em Turmas, ingresse usando ENG2026 ou o link da professora. Troque para Lucas: ele pode gerenciar atividades, grupos e notas, mas não integrantes ou cadastro de turma. Marina autoriza contas; só uma conta autorizada pode criar turma.
2. **Integrantes.** Como Helena, em Turmas, edite nome/papel de um integrante, adicione uma conta, designe monitor e remova alguém sem grupo/entrega. Tente remover Ana: a operação deve ser recusada porque ela tem grupo.
3. **Atividades.** Crie uma atividade com primeira etapa. Tente criar sem nome/título ou salvar uma atividade coletiva com limite inválido. Confirme que o aluno não vê atividade sem etapa publicada. Publique uma etapa com prazo futuro; publicar sem prazo ou com prazo passado é recusado. A publicação notifica todos os alunos e não publica a outra etapa.
4. **Etapas.** Adicione etapas independentes, com e sem envio. Datas ficam ordenadas. Altere prazo/instruções de uma etapa publicada: a etapa continua publicada; mudança de prazo gera notificações. Exclusão da última etapa é recusada. Etapa com envio ou nota não pode ser excluída.
5. **Grupos de alunos.** Como Carla, crie um grupo fechado e adicione Davi. Como Eva, tente entrar: grupo fechado deve recusar. Como Carla, abra o grupo; Eva pode ingressar. Limite, nome repetido e segundo grupo por atividade devem ser recusados. Saída é permitida antes do prazo e sem qualquer envio; após entrega ou prazo, somente docentes removem.
6. **Gestão docente de grupos.** Consulte os sem grupo, sorteie grupos, renomeie, mova e remova integrantes. Reduzir o limite abaixo de um grupo existente é recusado com identificação do grupo. Grupos existentes ficam intactos no sorteio. Envio e nota de grupo continuam pertencendo ao grupo ao mover aluno. Grupo com envio/nota não pode ser excluído.
7. **Envios.** Como Ana, envie uma resposta e reenvie outro texto: apenas o último fica. Bruno vê a resposta do grupo; Carla, em outro grupo, não a vê. Na etapa sem envio não há formulário. Um aluno sem grupo não envia. Avance para depois do prazo: reenvio é recusado. Com política de atraso ativada, um grupo ainda pendente pode fazer somente o primeiro envio. Estenda o prazo: a indicação de atraso é recalculada e a janela de reenvio reabre.
8. **Notas e publicação.** Como Lucas, em Notas, lance 8,0 para Qualidade do grupo e 5,0 para Contribuição individual de Ana. Salve rascunho; Ana ainda vê “não avaliado”. Publique as notas da etapa: a nota dessa etapa para Ana é **7,3** (exemplo 2 da especificação). A nota da turma é parcial porque existe o critério da avaliação presencial ainda sem nota. Edite nota, peso ou escala após publicar: Ana continua vendo a última publicação até republicar.
9. **Lote e critérios.** Preencha várias notas e inclua um valor fora da escala: nenhum deles deve ser salvo. Tente escala inválida, peso zero, mais de uma casa decimal, reduzir escala excluindo uma nota ou excluir critério já avaliado. A operação é recusada e preserva o estado anterior. As notas podem ser lançadas sem resposta do participante.
10. **Ponto extra.** Salve ponto extra de Ana em rascunho. Ela não o vê até a publicação própria. Extra negativo ou com duas casas decimais é recusado. Extra permanece individual e o resultado final nunca excede 10,0. Não existe edição direta da nota final.
11. **Privacidade.** Compare Ana e Bruno: veem o mesmo critério de grupo, mas apenas sua própria nota individual, ponto extra e resultado. Remova Ana do grupo como docente: ela perde acesso à nota/envio daquele grupo e mantém suas notas individuais. Rascunhos, atividades de outras turmas e grupos fechados de terceiros não aparecem em sua visão.
12. **Lembretes.** Restaure o cenário para um teste temporal isolado. Avance de 26/11 às 09h para 26/11 às 18h: atravessa o lembrete de 7 dias da etapa de 03/12. Para entrega já realizada não há lembrete ao participante; docentes continuam recebendo. Em 26/11 às 18h também ocorre o lembrete de 2 dias da definição de grupos (28/11), apenas para alunos sem grupo e docentes. Passar do prazo da etapa notifica docentes. Nada publica notas ou etapas automaticamente. Repetir o mesmo horário não duplica eventos.
13. **Cronograma e cópia.** Cronograma reúne etapas das turmas do usuário, por prazo; rascunhos só para docentes. Copie as tabelas de grupos, envios e notas usando “Copiar tabela” e cole na planilha. Se a API de clipboard não estiver disponível, aparece um campo de texto tabulado selecionável, para Ctrl+C ou ⌘C. Não há exportação em arquivo.
14. **Persistência.** Recarregue e confira que sessão, última resposta e notas permanecem. Use a restauração para repetir o ensaio sem dados anteriores.

## Rastreabilidade

“Implementada” significa comportamento observável dentro da simulação frontend, sujeito às decisões e limitações registradas abaixo. Não equivale a validação da especificação contra a entrevista.

| História | Tela e comportamentos cobertos | Situação |
|---|---|---|
| HU01 | Entrada por conta Google fictícia; administrador, professor, monitor por turma e aluno | Simulada; OAuth real não implementado conforme RG7 |
| HU02 | Autorizações: somente administrador concede perfil de professor | Implementada |
| HU03 | Turmas: professor autorizado cria/edita nome e semestre; código e link únicos | Implementada |
| HU04 | Turmas: aluno ingressa por código ou link, sem importação | Implementada |
| HU05 | Turmas: professor adiciona, edita e remove integrantes/designa monitores; grupo ou envio impede remoção | Implementada com interpretação conservadora para mudança de papel |
| HU06 | Monitor da turma gerencia atividades, etapas, grupos, envios consultados, critérios, notas, publicações e lembretes; não integrantes/cadastro de turma | Implementada segundo P16 |
| HU07 | Filtragem de turmas, atividades, etapas, grupos, respostas, notas e notificações por conta/contexto | Implementada na simulação; não é segurança de servidor |
| HU08 | Atividades e grupos: nome, descrição, modalidade, primeira etapa obrigatória; edição/exclusão com proteção por grupo/envio/nota; visibilidade por etapa publicada | CA1–CA8 implementados |
| HU09 | Configuração independente de etapas, política padrão sem atraso, com/sem envio, prazo opcional só no rascunho, inclusão posterior, ordenação e proteção de exclusão | CA1–CA9 implementados |
| HU10 | Publicação explícita, prazo obrigatório não passado, irreversibilidade, alterações imediatas, avisos de prazo e publicação; atraso calculado pelo prazo vigente | CA1–CA9 implementados; prioridade específica sobre RG3 registrada abaixo |
| HU11 | Edição da atividade coletiva: criação por alunos, máximo inteiro ≥2, prazo opcional; não reduz abaixo da composição atual | CA1–CA7 implementados |
| HU12 | Criar grupo aberto/fechado, criador integrante, adição direta em fechado, nome único, limite e notificações | CA1–CA7 implementados |
| HU13 | Ingresso em aberto e saída antes do prazo/sem envio; exclusão automática do último sem histórico; composição restrita | CA1–CA7 implementados com ressalva para último membro de grupo com nota |
| HU14 | Gestão docente de grupos, alunos sem grupo, sorteio equilibrado, adição/remoção/movimento e proteção de exclusão | CA1–CA8 implementados |
| HU15 | Resposta em texto, única por participante/etapa, última versão, autoria/data, reenvio até prazo, primeiro atraso conforme política, privacidade e aviso ao grupo | CA1–CA12 implementados |
| HU16 | Por etapa com envio: participantes, texto/autoria/data, estado recalculado, pendentes contados e alunos sem grupo separados; consulta sem edição docente | CA1–CA6 implementados |
| HU17 | Critérios: nome, tipo, escala de uma casa, peso positivo; edição protegida por notas/faixa e snapshot de publicação | CA1–CA8 implementados; tipo com nota não pode ser convertido |
| HU18 | Notas individuais/de grupo, com/sem envio, lançamento em lote atômico, rascunho e alterações não publicadas | CA1–CA9 implementados |
| HU19 | Extra único por aluno/turma, não negativo, precisão, rascunho e publicação separada; sem ajuste direto de final | CA1–CA6 implementados |
| HU20 | Normalização pela escala, pesos, soma, extra, teto, arredondamento exato ao final, parcial/sem nota e cálculo por etapa; visões docente/aluno distintas | CA1–CA11 implementados; quatro exemplos verificados em testes |
| HU21 | Publicação por etapa, rejeição sem notas, publicação própria de extras e snapshots de nota/peso/escala; notificações | CA1–CA8 implementados |
| HU22 | Aluno: somente próprios critérios individuais e de grupo atual; última publicação, não avaliado, parcial, extra separado; sem revisão | CA1–CA6 implementados |
| HU23 | Notificações pessoais e e-mails simulados correspondentes; todos os eventos listados; padrão 7/2 dias configurável por turma | Implementada com simulação temporal descrita abaixo |
| HU24 | Cronograma: etapas das turmas do usuário ordenadas por prazo; rascunhos só para docentes | Implementada |
| HU25 | Tabelas reais de notas, envios e grupos com cópia tabulada; alternativa manual quando clipboard indisponível | Implementada; sem arquivos/importação |

Não foram mantidos recursos retirados pela especificação v2: arquivos e materiais, presença, QR, avisos/comunicados, preferências de canal, pedidos de revisão, ajuste direto de nota final, arquivamento de turma, cronograma manual, ranking ou dashboard.

## Ambiguidades, conflitos e decisões necessárias

As premissas P1–P17 pertencem à própria fonte e foram tratadas como provisórias, não confirmadas independentemente com o cliente. Em especial: fórmula de média ponderada, limite do extra, ausência de nota como parcial, pesos somente nos critérios, publicação por etapa, notificação a todos os alunos, sorteio equilibrado, inclusão sem aceite e inexistência de feedback textual foram mantidos conforme o documento.

| Referência | Lacuna, conflito ou limite | Decisão adotada e efeito |
|---|---|---|
| RG3 versus HU10 CA5 | RG3 diz que alterações exigem publicação explícita; HU10 determina que alterações de etapa publicada valem imediatamente | Regra específica HU10 CA5 prevalece para título/instruções/prazo/política da etapa. Notas, escalas, pesos e extras continuam congelados até republicação. Não existe botão para despublicar etapa. |
| HU06 versus P16 | HU06 concede tudo exceto gestão de usuários; P16 também exclui criação/alteração do cadastro da turma pelo monitor | Aplicada P16: somente professor cria e edita turma; monitor conserva todos os demais poderes docentes dentro de sua turma. |
| HU13 CA4 versus HU14 CA6/P17 | Último integrante pode sair sem envio e excluir grupo automaticamente; grupo pode ter nota lançada sem envio, mas grupo com nota não pode ser excluído | Para preservar nota/histórico, saída do último integrante de grupo com nota é recusada; a mensagem encaminha à equipe docente. Docentes podem deixá-lo vazio por remoção/movimento, preservando o grupo com dados. Necessário confirmar com o cliente. |
| P9: saída do criador | Não define sucessão do criador | Criador não é transferido automaticamente. Se sair, não pode mais administrar abertura/adição como aluno. Docentes podem adicionar integrantes ou reabrir o grupo. Criador não remove colegas. |
| HU23 / P12 | Escopo da configuração de antecedência não definido | Configuração por turma, compartilhada por etapas e formação de grupos; padrão 7 e 2 dias. Aceita lista de dias não negativos; vazia desativa só lembretes antecipados. |
| HU23 / relógio de teste | Não define execução offline, salto temporal e recuperação de lembretes | Lembretes são processados apenas ao aplicar/avançar o relógio. Instantes atravessados são processados uma vez por prazo/antecedência; grandes saltos podem produzir vários avisos juntos no horário simulado de processamento. Pendência e integrantes são avaliados no momento desse processamento. Voltar o tempo não desfaz nem reenvia eventos. Para repetição, restaurar cenário. |
| HU23: prazo expirou | Etapa sem envio também tem prazo de referência | Aviso de prazo expirado a professor/monitor aplica-se a toda etapa publicada. Lembretes antecipados de entrega aplicam-se apenas às que preveem resposta. Etapas em rascunho não geram lembretes. |
| HU10 CA3 / HU15 / HU11 | Inclusividade exata dos instantes não especificada | No instante exato do prazo ainda é possível enviar/reenviar ou definir grupo. “Passou” significa estritamente depois. Publicação com prazo igual ao relógio é aceita. Datas usam horário local do navegador; fuso oficial da turma não definido. |
| RG7 / HU01 | Sem integração real no protótipo | Contas fictícias previamente cadastradas, sem senha nem OAuth. Não existe cadastro próprio de credenciais. Todos os dados são locais e podem ser inspecionados pelo usuário nas ferramentas do navegador; filtros e verificações demonstram permissões, sem promessa de segurança de produção. |
| HU02/HU04 | Sobreposição entre professor autorizado e aluno não detalhada | Conta já autorizada como professor usa criação de turmas em vez do ingresso autônomo de aluno. Gestão docente pode adicioná-la como integrante de outra turma. Papel docente é determinado por turma; autorização global não concede acesso a turmas alheias. |
| HU03/HU05 | Campos de turma/edição de usuário e troca de aluno para monitor não especificados | Nome e semestre para turma; nome e papel para integrante. Edição de nome altera a conta fictícia global. Trocar aluno com grupo ou envio para monitor é recusado, evitando removê-lo implicitamente da população de alunos. Endereços Google fictícios são fixos. |
| HU12 CA7 | Unicidade de nomes sem regra de caixa/espaçamento | Nome obrigatório com espaços nas pontas removidos; unicidade ignora maiúsculas/minúsculas dentro da atividade. |
| HU17 | Alteração do tipo de critério com notas existentes não definida | Conversão individual/grupo é recusada depois de lançar qualquer nota, evitando inventar regra de migração. Critério sem nota pode mudar de tipo, respeitando modalidade. Atividade com critério de grupo precisa removê-lo antes de virar individual. |
| HU18 CA5 | Campo vazio em edição de lote não define exclusão de nota | Vazio não lança nota e não apaga valor existente. Não foi adicionada exclusão de notas. Qualquer valor inválido informado recusa todo o lote. |
| HU21 CA2/HU09 | Publicação de nota antes da própria etapa não tem efeito definido | Etapa precisa estar publicada para publicar notas. Lançar notas em rascunho antes de publicar a etapa é permitido. |
| HU17 CA6/HU21 CA4 | Alterações de critérios e seu impacto na publicação | Cada publicação de notas guarda definições e notas da etapa em um snapshot. O aluno continua vendo esse conjunto, inclusive pesos/escalas, até republicar. Critérios de etapa sem publicação de notas aparecem sem nota. Critérios novos depois de uma publicação só entram na visão publicada no próximo snapshot. Necessário confirmar a divulgação de critérios novos antes de nova publicação de notas. |
| HU20 CA4 | Extra sem qualquer critério avaliado | Mantida a regra explícita “sem nota”: extra isolado não cria uma nota final numérica; é exibido separadamente. |
| HU15 CA6 versus HU10 CA7 | Envio tardio não pode ser substituído, mas extensão do prazo reabre reenvios | Prazo em vigor prevalece: estender o prazo para o futuro reabre reenvio e reclassifica a entrega, conforme HU10 CA7. Com o prazo ainda encerrado, qualquer reenvio é recusado. |
| HU25 | Clipboard depende de origem/permissões do navegador | Botão tenta copiar tabulações e quebras de linha; em falha apresenta textarea selecionável para cópia manual. Valores dos campos de nota são incluídos na cópia. Nenhuma exportação em arquivo. |

## Verificação executada

Comandos, a partir da raiz:

```sh
node --check prototipo2/grupo01/core.js
node --check prototipo2/grupo01/app.js
node prototipo2/grupo01/test.cjs
node prototipo2/grupo01/test-ui.cjs
```

**17 testes de regras e um smoke test da interface passaram.** O smoke test renderiza todas as telas nos perfis, verifica ocultação de etapas/turmas e aciona a confirmação interna de restauração.  Cobertura: autorização e papéis, ingresso, integridade de integrantes, atividade com etapa obrigatória, publicação com prazo válido, reenvio/atraso/extensão, grupos abertos/fechados e composição, sorteio 10 alunos em 4/3/3, propriedade de envio e cálculo com grupo atual, critérios e exclusões, lote atômico, os quatro exemplos de HU20, congelamento de valores publicados, parcial/sem nota, lembretes idempotentes e restrição de operações por turma/perfil.

Teste real no navegador local: entrada como Ana e Lucas; envio de resposta coletiva; salvamento em lote pelo monitor; ocultação dos rascunhos para Ana; publicação pelo monitor; consulta dos valores 8,0 e 5,0 com nota da etapa/final 7,3; ocultação dos resultados individuais de colegas; notificações nos perfis; recarregamento mantendo a última resposta e a sessão. Layout inspecionado na largura disponível do navegador (aproximadamente 423 px), com tabelas em contêiner de rolagem. Nenhum erro JavaScript observado no console durante esse percurso. Evidência visual em `prototipo2/grupo01/preview.jpg`.

A confirmação nativa de restauração apresentou bloqueio na automação do navegador. Foi substituída por confirmação dentro da própria página, também usada nas exclusões, e o novo fluxo passou no smoke test JavaScript. A restauração com a confirmação interna ainda não foi revalidada por interação real no navegador.

Limites da verificação: não houve integração real com Google/e-mail (intencional, RG7), teste em vários navegadores/dispositivos físicos, teste completo de acessibilidade ou confirmação da cópia em uma planilha externa. Os testes automatizados verificam o modelo; a navegação real cobre o percurso principal, não cada combinação possível dos critérios de aceitação.
