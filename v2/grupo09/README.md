# Pauta — Grupo 09, versão 2

Fonte: `historia-aceitacao/grupo09.txt`.

Na raiz do repositório:

```sh
caddy file-server --listen :8000 --domain localhost
```

Abra `https://localhost:8000/prototipo2/grupo09/`.

O cenário começa como Ana em 26/11/2026, 09h. Use Ferramentas de teste para trocar usuário, alterar tempo, consultar mensagens e reiniciar. Integrações e dados são inteiramente simulados, sem senha própria.

[Relatório, rastreabilidade, suposições e roteiro de testes](../relatorio/grupo09.md).

```sh
node prototipo2/grupo09/test.cjs
node prototipo2/grupo09/ui.test.cjs
```
