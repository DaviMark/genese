# Padrão de arquitetura

## Princípios

- **Simples primeiro.** Comece com um monólito bem organizado. Separe em serviços só quando um problema real pedir.
- **YAGNI.** Não construa o que ninguém pediu ainda.
- **Uma fonte da verdade.** Cada dado tem um dono; os outros consultam.
- **Fronteiras claras.** Front-end só fala com o back-end pela API. O back-end só fala com o banco pelo repositório.

## Estrutura de um projeto

```
meu-projeto/
├── AGENTS.md          # vem do Gênese
├── backend/           # ver padroes/back-end.md
├── frontend/          # ver padroes/front-end.md
├── docs/
│   ├── spec.md        # o que vai ser construído
│   ├── plano.md       # como vai ser construído
│   └── decisoes/      # uma decisão importante por arquivo
├── scripts/
└── .env.example
```

## Registro de decisões

Toda decisão que alguém vai questionar depois ganha um arquivo em `docs/decisoes/`:

```markdown
# 003 — Usar SQL Server em vez de PostgreSQL

Data: 2026-12-24
Status: aceita

## Contexto
O ERP da empresa já roda em SQL Server.

## Decisão
O sistema usa o mesmo SQL Server, em um banco separado.

## Consequências
Sem custo de licença novo. Ficamos presos ao pyodbc.
```

## Ambientes

| Ambiente | Para quê |
|---|---|
| `local` | Desenvolvimento na máquina |
| `homologacao` | Teste com dados parecidos com os reais |
| `producao` | Uso real |

Nenhum segredo de produção existe em `local`.

## Git

- Branch principal: `main`, sempre funcionando.
- Uma branch por tarefa: `feat/cadastro-clientes`, `fix/login-mobile`.
- Commits no padrão **Conventional Commits**, em português:

```
feat: adiciona cadastro de clientes
fix: corrige validação de CPF no login
docs: atualiza README com instalação
```
