# Padrão de configuração e segredos

**O mesmo código roda em todos os ambientes; só a configuração muda.** Os ambientes estão em [`arquitetura.md`](arquitetura.md).

## O que é o quê

| Tipo | Exemplo | Onde fica |
|---|---|---|
| **Configuração** | URL da API, nível de log | Variável de ambiente |
| **Segredo** | Senha do banco, chave de API | Cofre em homologação e produção; `.env` só na máquina local |
| **Regra de negócio** | Prazo de entrega, taxa | Banco ou constante no código |

## Regras

- Um lugar só lê as variáveis (`config.py`). O resto do código recebe pronto.
- Faltou variável obrigatória? O sistema **não sobe** e diz qual falta, sem mostrar valor.
- Padrão no código só para o que é seguro. Nunca para senha.
- Nome claro, em maiúsculas: `BANCO_URL`, `EMAIL_REMETENTE`, `SESSAO_DURACAO_MINUTOS`.

O `.env.example` vai para o Git, com todas as variáveis, comentário e nenhum valor real:

```bash
# Endereço do SQL Server
BANCO_SERVIDOR=localhost
# Peça a senha a quem cuida do ambiente
BANCO_SENHA=
# DEBUG, INFO, WARNING ou ERROR
LOG_NIVEL=INFO
```

## Segredos

- Um por ambiente e por sistema, com a menor permissão possível.
- Usuário do banco da aplicação não é administrador. Migração usa outro usuário.
- Troque a cada 6 a 12 meses, quando alguém sai do time e **na hora** em caso de suspeita.
- Compartilhe por cofre de senhas, nunca por chat ou e-mail.

### Se um segredo vazar

1. **Troque o segredo primeiro.** Apagar do Git não resolve.
2. Confira nos logs se foi usado.
3. Limpe o histórico, se fizer sentido, combinando com o time.
4. Se houve acesso a dado pessoal, siga [`privacidade-lgpd.md`](privacidade-lgpd.md).

## Regra para o agente

Não peça para a pessoa colar segredo na conversa. Não mostre valor do `.env`. Se encontrar um segredo exposto, avise dizendo **onde** está, sem repetir o valor.

## Não use

- Segredo no front-end, inclusive em variável de build: tudo que vai para o navegador é público.
- `if ambiente == "producao"` espalhado. Crie uma configuração com nome.
- A mesma senha em local e produção.
- Chave ligada e desligada de funcionalidade que ninguém remove depois.

## Como conferir

- [ ] `.env` no `.gitignore` e fora do histórico
- [ ] `.env.example` tem todas as variáveis usadas
- [ ] Sem uma variável obrigatória, o sistema não sobe e diz qual falta
- [ ] Cada ambiente tem os próprios segredos
