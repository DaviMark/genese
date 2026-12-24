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
- Modelagem, tipos e migrações: ver [`dados-e-migracoes.md`](dados-e-migracoes.md).

## API

- Rotas, códigos, formato de erro e paginação: ver [`api.md`](api.md).
- Documentação automática do FastAPI (`/docs`) desligada em produção.

## Configuração

- Tudo que muda entre ambientes vem do `.env`.
- O `.env` **nunca** vai para o Git. O `.env.example` vai, sem valores reais.
- Regras completas: ver [`configuracao-e-segredos.md`](configuracao-e-segredos.md).

## Logs

- Registre o que aconteceu e quando, nunca senha, token ou dado pessoal.
- Formato, níveis, métricas e alertas: ver [`observabilidade.md`](observabilidade.md).
