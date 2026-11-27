# Protótipos baseados em histórias e critérios de aceitação

## Grupo 01

Fonte de requisitos: `historia-aceitacao/grupo01.txt` (relativa à raiz do repositório).

Na raiz do repositório:

```sh
python3 -m http.server 8000
```

Abra **http://localhost:8000/prototipo2/grupo01/**.

Sem dependências de instalação ou build. Também funciona abrindo `grupo01/index.html` diretamente, com as limitações de persistência e clipboard que o navegador impuser a arquivos locais. Utilize navegador atualizado com suporte a BigInt.

As contas Google são fictícias. Escolha Helena (professora), Lucas (monitor), Marina (administradora) ou um aluno. As ferramentas de teste permitem controlar o relógio, consultar todos os e-mails simulados e restaurar o cenário.

- [Relatório, roteiro e rastreabilidade](relatorio/grupo01.md)
- Interface: `grupo01/index.html`, `style.css` e `app.js`
- Regras e dados simulados: `grupo01/core.js`
- Verificação automatizada: `node prototipo2/grupo01/test.cjs` e `node prototipo2/grupo01/test-ui.cjs` (executar na raiz do repositório)

Esta versão tem armazenamento próprio e não altera os dados ou arquivos de `prototipo/`.
