# Padrão de dados e migrações

O banco dura mais que o código. Capriche aqui primeiro.

## Modelagem

- Comece pelas perguntas que o sistema precisa responder, depois desenhe as tabelas.
- Uma tabela por assunto, sem dado repetido. Duplicar só com ganho medido e dono definido.
- Muitos para muitos vira tabela própria, com nome de negócio: `matriculas`, não `aluno_curso`.
- Regra que não pode ser quebrada vira restrição no banco: `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`.
- Tabelas no plural, colunas no singular, tudo em `snake_case` e sem acento.
- Toda tabela tem `id`, `criado_em` e `atualizado_em`.

## Tipos no SQL Server

| Dado | Use | Evite |
|---|---|---|
| Dinheiro | `DECIMAL(18,2)` | `FLOAT`, `MONEY` |
| Texto | `NVARCHAR(n)` com tamanho real | `NVARCHAR(MAX)` em tudo |
| Data e hora | `DATETIME2`, em UTC | `DATETIME`, texto |
| Só data | `DATE` | `DATETIME2` com hora zerada |
| Sim ou não | `BIT` | `'S'` / `'N'` |
| CPF, CNPJ, CEP, telefone | Texto, sem máscara | Número: perde zero à esquerda |

**CNPJ aceita letras:** desde julho de 2026, novos CNPJs podem ter letras nas 12 primeiras posições. Nunca valide só com números.

## Exclusão e alteração ao mesmo tempo

- Escolha por tabela, na spec: apagar de verdade, ou marcar `excluido_em`. Marcar não atende pedido de exclusão da LGPD; veja [`privacidade-lgpd.md`](privacidade-lgpd.md).
- Tela em que duas pessoas editam o mesmo registro: use uma coluna `ROWVERSION` e responda `409` se alguém salvou antes.

## Migrações

Toda mudança no banco é um arquivo versionado, revisado e testado:

```
backend/migracoes/
├── 001_cria_clientes.sql
├── 002_cria_pedidos.sql
└── 003_adiciona_telefone_em_clientes.sql
```

- Uma mudança por arquivo. Arquivo já aplicado **nunca** é editado; crie outro.
- Uma tabela no banco registra quais já rodaram.
- Mudança que quebra vai em etapas, cada uma publicada separada:
  1. Adicione a coluna nova, aceitando nulo.
  2. O código grava nas duas; copie os dados antigos em lotes.
  3. O código lê só da nova.
  4. Remova a antiga.
- Antes de rodar em produção: backup feito, tempo medido com volume realista e caminho de volta escrito.

## Regra para o agente

Nunca rode `DROP`, `TRUNCATE`, `DELETE` ou `UPDATE` sem `WHERE`, nem migração em produção, sem a pessoa confirmar o comando exato e o banco de destino.

## Não use

- Mudança feita à mão no banco de produção.
- Lista separada por vírgula dentro de uma coluna.
- Tabela genérica `chave` / `valor` para fugir da modelagem.
- Dado real de cliente como carga inicial.

## Como conferir

- [ ] Um banco vazio chega à versão atual só rodando as migrações
- [ ] As regras de negócio críticas são garantidas pelo banco
- [ ] As consultas frequentes têm índice
- [ ] A última migração foi testada em cópia com volume realista
