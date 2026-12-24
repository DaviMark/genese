# Padrão de CI/CD

**CI** confere o código a cada envio. **CD** publica a versão aprovada. As ferramentas daqui rodam no servidor do CI; ninguém precisa instalar nada na própria máquina por causa deste arquivo.

## Quando usar

| Projeto | O que montar |
|---|---|
| Site simples | Conferência básica e publicação automática da `main` |
| Sistema | O fluxo completo abaixo |
| Desktop | CI completo e geração do instalador a cada versão |
| Script | Testes no CI, se o script roda sempre |

## O fluxo

```
Envio  →  Formatação  →  Testes  →  Segurança  →  Build
                                                    │
                   Produção  ←  Aprovação  ←  Homologação
```

1. **Formatação** primeiro, porque falha rápido.
2. **Testes** de unidade e de integração.
3. **Segurança:** dependências vulneráveis e segredos no código.
4. **Build** uma vez só. O mesmo pacote vai para homologação e produção.
5. **Homologação** automática quando entra na `main`.
6. **Produção** com aprovação de uma pessoa.

## Exemplo para GitHub Actions

Ponto de partida para `.github/workflows/ci.yml`. Adapte ao projeto e confira a versão atual de cada action.

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

jobs:
  backend:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    defaults:
      run:
        working-directory: backend
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-python@v7
        with:
          python-version: "3.11"
          cache: pip
          cache-dependency-path: backend/requirements.txt
      - run: pip install -r requirements.txt ruff pip-audit
      - run: ruff format --check .
      - run: ruff check .
      - run: pytest
      - run: pip-audit -r requirements.txt
```

Teste de integração com SQL Server pede também um banco de teste no CI (um *service container*) e o driver ODBC instalado no passo anterior.

## Publicação

- **Voltar atrás é parte do plano.** Antes de publicar, escreva como desfazer e quanto tempo leva.
- **Banco muda em duas etapas:** primeiro adicione o novo, publique, e só depois remova o antigo. Assim a versão anterior continua funcionando. Ver [`dados-e-migracoes.md`](dados-e-migracoes.md).
- **Backup antes de migração** em produção.
- **Depois de publicar,** confira o `/health`, os erros e o caminho principal.
- Versão, tag e changelog: ver [`versionamento.md`](versionamento.md).

## Segredos

- Ficam no cofre do CI (no GitHub, *Secrets*), separados por ambiente.
- O CI recebe só a permissão de que precisa: `contents: read` por padrão.
- Action de terceiro pouco conhecida é fixada pelo hash do commit, não pela tag.

## Não use

- Publicação manual por FTP ou editando arquivo no servidor.
- Segredo escrito no arquivo do workflow ou impresso no log.
- `continue-on-error` para esconder falha.
- Publicação em produção na sexta à tarde sem ninguém para acompanhar.

## Como conferir

- [ ] Pull request com teste quebrado não consegue entrar na `main`
- [ ] O CI termina em menos de 10 minutos
- [ ] Homologação e produção usam segredos diferentes
- [ ] Alguém já testou voltar para a versão anterior
