# Padrão de dados e backup

O banco dura mais que o código. Capriche aqui primeiro.

## Modelagem

- Comece pelas perguntas que o sistema precisa responder, depois desenhe as tabelas.
- Uma tabela por assunto, sem dado repetido.
- Regra que não pode ser quebrada vira restrição no banco: `NOT NULL`, `UNIQUE`, `FOREIGN KEY`, `CHECK`.
- Tabelas no plural, colunas no singular, em `snake_case` e sem acento. Toda tabela tem `id`, `criado_em` e `atualizado_em`.
- Índice nas colunas usadas para filtrar, juntar e ordenar nas consultas frequentes.

| Dado | No SQL Server | Evite |
|---|---|---|
| Dinheiro | `DECIMAL(18,2)` | `FLOAT` |
| Texto | `NVARCHAR(n)` com tamanho real | `NVARCHAR(MAX)` em tudo |
| Data e hora | `DATETIME2`, em UTC | Texto |
| CPF, CNPJ, CEP, telefone | Texto, sem máscara | Número: perde zero à esquerda |

**CNPJ aceita letras:** desde julho de 2026, novos CNPJs podem ter letras nas 12 primeiras posições. Nunca valide só com números.

- Marcar `excluido_em` em vez de apagar não atende pedido de exclusão da LGPD.
- Se duas pessoas editam o mesmo registro, use `ROWVERSION` e responda `409` a quem salvou por último.

## Migrações

- Toda mudança no banco é um arquivo numerado em `backend/migracoes/`: `003_adiciona_telefone_em_clientes.sql`.
- Arquivo já aplicado nunca é editado; crie outro. Uma tabela registra quais já rodaram.
- Mudança que quebra vai em etapas: adicione o novo, copie os dados, troque o código e só depois remova o antigo.
- Antes de rodar em produção: backup feito e caminho de volta escrito.

## Backup

**Backup que nunca foi restaurado não é backup.**

- Na spec, a pessoa responde: **quanto dado podemos perder?** e **em quanto tempo precisamos voltar?**
- Três cópias, em dois lugares, uma fora do servidor. Uma delas a conta do sistema não consegue apagar.
- Ponto de partida: completo todo dia, guardado por 30 dias. Se só puder perder uma hora, log de transações a cada 15 a 60 minutos, com o banco em modo `FULL`.
- Entram também os arquivos enviados pelas pessoas.
- Backup que falhou **ou que não rodou** gera alerta.
- Teste a restauração antes do lançamento e a cada três meses, em um banco separado.

## Regra para o agente

Sem a pessoa confirmar o comando exato e o banco de destino, nunca rode `DROP`, `TRUNCATE`, `DELETE` ou `UPDATE` sem `WHERE`, migração em produção, restauração por cima de banco existente ou exclusão de backup.

## Não use

- Mudança feita à mão no banco de produção.
- Dado real de cliente em teste.
- Backup no mesmo disco do banco, ou réplica no lugar de backup.

## Como conferir

- [ ] Um banco vazio chega à versão atual só rodando as migrações
- [ ] As regras críticas são garantidas pelo banco
- [ ] O último teste de restauração tem data e tempo anotados
