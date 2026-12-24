# Padrão de arquitetura

Vale para médio e grande; no pequeno, siga [`porte-do-projeto.md`](porte-do-projeto.md).

## Princípios

- **Simples primeiro.** Um monólito bem organizado. Navegador → API → banco.
- **YAGNI.** Não construa o que ninguém pediu ainda.
- **Uma fonte da verdade.** Cada dado tem um dono; os outros consultam.
- **Fronteiras claras.** O front só fala com o back pela API. O back só fala com o banco pelo repositório.

## Responda na spec

- Quantas pessoas usam, e quantas ao mesmo tempo?
- Quantos registros hoje e daqui a dois anos?
- Quanto tempo pode ficar fora do ar?
- Com que sistemas conversa, e o que acontece quando cada um falha?

Se não souber o número, estime e escreva que é estimativa.

## Só acrescente peça com problema medido

| Problema medido | Peça | O que ela custa |
|---|---|---|
| Consulta lenta | Índice; depois, reescrever a consulta | Gravação um pouco mais lenta |
| A mesma leitura pesada se repete | Cache com validade curta | Dado pode aparecer desatualizado |
| Tarefa mais longa que a paciência da pessoa | Fila e segundo plano | Mais uma peça para monitorar |
| Um servidor não dá conta | Mais cópias da API | Sessão não pode ficar na memória |

Microsserviços e Kubernetes, só com times separados travando um ao outro.

## Estrutura

```
meu-projeto/
├── AGENTS.md          # vem do Gênese
├── backend/           # ver padroes/back-end.md
├── frontend/          # ver padroes/front-end.md
├── docs/
│   ├── spec.md
│   ├── plano.md
│   └── decisoes/      # uma decisão importante por arquivo
├── scripts/
└── .env.example
```

Ambientes: `local`, `homologacao` e `producao`. O mesmo código roda em todos; só a configuração muda.

## Registro de decisões

Decisão que alguém vai questionar depois ganha um arquivo em `docs/decisoes/`:

```markdown
# 003 — Usar SQL Server em vez de PostgreSQL
Data: 2026-12-24 · Status: aceita

**Contexto:** o ERP da empresa já roda em SQL Server.
**Decisão:** o sistema usa o mesmo servidor, em um banco separado.
**Consequências:** sem licença nova. Ficamos presos ao pyodbc.
```

## Como conferir

- [ ] As perguntas estão respondidas na spec
- [ ] Cada peça além de API e banco tem motivo em `docs/decisoes/`
