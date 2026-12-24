# Padrão de back-end

## Stack padrão

- **Python 3.11+** com **FastAPI**
- **SQL Server** via **pyodbc**; no porte pequeno, **SQLite**
- **Pydantic** para validar entrada e saída
- **pytest** para testes

## Estrutura de pastas

Para médio e grande. No pequeno, poucos arquivos bastam: ver [`porte-do-projeto.md`](porte-do-projeto.md).

```
backend/
├── app/
│   ├── main.py            # cria o app e registra as rotas
│   ├── config.py          # lê variáveis do .env
│   ├── db.py              # conexão com o banco
│   ├── routers/           # rotas HTTP, uma por recurso
│   ├── schemas/           # modelos Pydantic de entrada e saída
│   ├── services/          # regras de negócio
│   ├── repositories/      # todo SQL fica aqui
│   └── core/
│       ├── security.py    # hash de senha, tokens, sessão
│       └── errors.py      # tratamento de erros padronizado
├── migracoes/             # mudanças do banco, em ordem
├── tests/
├── .env.example
└── requirements.txt
```

## Camadas

```
Rota  →  Serviço  →  Repositório  →  Banco
```

- **Rota:** recebe a requisição, valida com Pydantic e chama o serviço. Nada de SQL aqui.
- **Serviço:** a regra de negócio. Não sabe nada de HTTP.
- **Repositório:** o único lugar com SQL.

## Banco de dados

- **Query sempre parametrizada.** Nunca concatene string em SQL.

```python
# Certo
cursor.execute("SELECT id, nome FROM clientes WHERE id = ?", cliente_id)

# Errado — abre brecha para SQL injection
cursor.execute(f"SELECT id, nome FROM clientes WHERE id = {cliente_id}")
```

- Liste as colunas no `SELECT`. Nunca `SELECT *` em produção.
- Use transação em operações que gravam em mais de uma tabela.
- Feche cursor e conexão (use `with`).
- Modelagem, tipos e migrações: ver [`dados.md`](dados.md).

## API

- A rota nomeia a coisa, no plural e em `kebab-case`: `/api/notas-fiscais`. O verbo diz a ação: `GET` lê, `POST` cria, `PUT`/`PATCH` altera, `DELETE` remove.
- Todo erro sai no mesmo formato, inclusive os de validação do FastAPI:

```json
{
  "erro": "dados_invalidos",
  "mensagem": "Confira os campos destacados.",
  "campos": { "email": "Informe um e-mail válido." },
  "requisicao_id": "b7f3c1"
}
```

- Códigos: `401` não está logado, `403` não pode, `404` não existe, `409` conflito, `422` campo inválido, `429` pedidos demais, `500` erro nosso. Nunca `200` com erro dentro.
- Lista sempre paginada, com limite de 100: `?pagina=1&por_pagina=50` devolve `itens`, `pagina`, `por_pagina` e `total`.
- Schema de saída escolhe os campos. Nunca devolva a tabela inteira.
- Data em ISO 8601 com fuso; dinheiro como texto decimal (`"149.90"`).
- Se outros sistemas usam a API, comece em `/api/v1`. Remover ou renomear campo pede versão nova e aviso.
- `/docs` do FastAPI desligado em produção.

## Configuração

- Tudo que muda entre ambientes vem de variável de ambiente, lida só em `config.py`.
- Faltou variável obrigatória? O sistema não sobe e diz qual falta, sem mostrar valor.
- O `.env.example` vai para o Git com todas as variáveis e nenhum valor real. O `.env`, nunca.

## Como conferir

- [ ] Cada rota tem schema de entrada, schema de saída e permissão
- [ ] Todos os erros saem no mesmo formato
- [ ] Nenhum SQL fora dos repositórios e nenhuma consulta dentro de laço
