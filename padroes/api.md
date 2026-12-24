# Padrão de design de API

A API é um contrato: depois que alguém usa, mudar custa caro. Desenhe as rotas na spec, antes do código.

## Rotas

- Plural e em `kebab-case`: `/api/clientes`, `/api/notas-fiscais`.
- A rota nomeia a coisa; o verbo HTTP diz a ação. `POST /api/pedidos`, não `/api/criar-pedido`.
- No máximo um nível dentro do outro: `/api/clientes/12/pedidos`.
- Ação que não cabe em um verbo vira um passo com nome: `POST /api/pedidos/12/cancelamento`.

| Verbo | Faz | Repetir é seguro? |
|---|---|---|
| `GET` | Lê; nunca altera nada | Sim |
| `POST` | Cria | Não, a menos que use chave de idempotência |
| `PUT` | Substitui inteiro | Sim |
| `PATCH` | Altera parte | Depende da operação |
| `DELETE` | Remove | Sim |

## Respostas

| Código | Quando |
|---|---|
| `200` / `201` / `204` | Deu certo / criou / deu certo, sem corpo |
| `400` | Pedido malformado |
| `401` | Não está logado |
| `403` | Está logado, mas não pode |
| `404` | Não existe, ou a pessoa não pode saber que existe |
| `409` | Conflito: já existe, ou outra pessoa alterou antes |
| `422` | Campo inválido |
| `429` | Pedidos demais |
| `500` | Erro nosso |

Erro sempre no mesmo formato, inclusive os de validação do FastAPI:

```json
{
  "erro": "dados_invalidos",
  "mensagem": "Confira os campos destacados.",
  "campos": { "email": "Informe um e-mail válido." },
  "requisicao_id": "b7f3c1"
}
```

`erro` é estável e serve para o código. `mensagem` é para a pessoa e pode mudar. `campos` só aparece em erro de validação.

Lista sempre paginada, com `?pagina=1&por_pagina=50` e limite máximo de 100:

```json
{ "itens": [], "pagina": 1, "por_pagina": 50, "total": 0 }
```

## Formatos

- Campos em `snake_case`. Data e hora em ISO 8601 com fuso: `2026-12-24T18:00:00Z`.
- Dinheiro como texto decimal, com a moeda: `"valor": "149.90", "moeda": "BRL"`.
- Filtro e ordenação só por campos permitidos em uma lista.

## Mudança sem quebrar

- Pode a qualquer momento: campo novo opcional na entrada, campo novo na saída, rota nova.
- Quebra quem usa: remover ou renomear campo, mudar tipo, tornar campo obrigatório.
- API usada só pelo próprio front não precisa de versão. Se outros sistemas usam, comece em `/api/v1`.
- Antes de desligar algo, avise quem usa, dê prazo e confira nos logs se ainda há uso.

## Não use

- `200` com erro dentro do corpo.
- A tabela do banco devolvida inteira. Escolha os campos com um schema de saída.
- Mensagem de erro com SQL, caminho de arquivo ou rastro do código.
- Dado pessoal na URL.

## Como conferir

- [ ] Cada rota tem schema de entrada, schema de saída e permissão definida
- [ ] Todos os erros saem no mesmo formato
- [ ] Nenhuma lista responde sem limite
- [ ] Nenhuma mudança quebra quem já usa, ou há versão nova e prazo
