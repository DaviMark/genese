# Padrão de backup e recuperação

**Backup que nunca foi restaurado não é backup.**

## Decida na spec

| Pergunta | Nome técnico | Exemplo |
|---|---|---|
| Quanto dado podemos perder? | RPO | Até 1 hora |
| Em quanto tempo voltamos? | RTO | Até 4 horas |

A resposta é de quem manda no negócio, porque define o custo.

## O que entra

- Banco de dados.
- Arquivos enviados pelas pessoas.
- Configuração do ambiente. Segredos ficam no cofre, com cópia própria.
- Código: já está no Git.

## Como

Regra **3-2-1**: três cópias, em dois tipos de armazenamento, uma fora do local principal. Pelo menos uma não pode ser apagada pela conta que roda o sistema, para resistir a ataque.

Ponto de partida para SQL Server; ajuste ao RPO:

| Backup | Frequência | Guardar por |
|---|---|---|
| Completo | Diário | 30 dias |
| Log de transações | A cada 15 minutos a 1 hora | 7 dias |
| Mensal | 1 vez por mês | 12 meses |

- Backup do log exige o banco no modo de recuperação `FULL`.
- Use `WITH CHECKSUM`, criptografe e restrinja o acesso: o backup tem os mesmos dados do sistema.
- O prazo respeita a política de [`privacidade-lgpd.md`](privacidade-lgpd.md).
- Falha no backup gera alerta. **Backup que não rodou** também.

## Teste de restauração

A cada três meses, e antes do lançamento:

1. Restaure em um ambiente separado, nunca por cima da produção.
2. Abra o sistema e confira os registros mais recentes.
3. Anote quanto demorou e compare com o RTO.
4. Repita as exclusões pedidas por pessoas depois da data do backup.

## Plano de desastre

Em `docs/operacao.md`: quem decide, quem executa, onde estão os backups, o passo a passo e como avisar os usuários. Guarde uma cópia **fora** do sistema que pode cair.

## Regra para o agente

Nunca restaure por cima de um banco existente, nem apague backup, sem a pessoa confirmar o destino exato.

## Não use

- Backup no mesmo disco ou servidor do banco.
- Réplica ou RAID como backup: o erro é copiado junto.
- Backup que depende de alguém lembrar.

## Como conferir

- [ ] RPO e RTO definidos e aprovados
- [ ] Último teste de restauração tem data, tempo e responsável
- [ ] Existe cópia fora do local principal
- [ ] Um backup que falhou de propósito gerou alerta
