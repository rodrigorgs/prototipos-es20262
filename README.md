# Protótipos — Engenharia de Software 2026.2

Dez protótipos estáticos, disponíveis nas pastas `grupo01/` a `grupo10/`.

Site: https://rodrigorgs.github.io/prototipos-es20262/

## Executar localmente

Na raiz deste repositório:

```sh
python3 -m http.server 8000
```

Abra http://localhost:8000/.

## Publicação

O workflow `.github/workflows/pages.yml` publica automaticamente a cada push
na branch `main` e também pode ser executado manualmente pelo GitHub Actions.
Nas configurações do repositório, Pages deve usar a fonte **GitHub Actions**.
Somente a página inicial e os arquivos HTML, CSS, JS e PNG dos grupos são
incluídos no artefato; testes e arquivos do Git não são publicados.

Alguns protótipos referenciam relatórios em `../../relatorio/`, fora desta
pasta. Esses relatórios não integram este repositório nem a publicação.

## Versões

A página inicial permite escolher entre [versão 1](v1/) e [versão 2](v2/).
Os endereços originais `grupo01/` a `grupo10/` continuam atendendo à versão 1.

A pasta `v2/` contém uma cópia dos protótipos de `../prototipo2/`, com nove
grupos (01, 02, 03, 05, 06, 07, 08, 09 e 10) e seus relatórios. O grupo 04
não está disponível nessa versão. Para atualizar, copie os arquivos alterados
para `v2/` antes do commit, preservando a listagem completa em `v2/index.html`.
A publicação inclui os módulos `.mjs` da versão 2 e exclui seus testes.
