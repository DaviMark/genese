# Padrão de system design

Como decidir o desenho do sistema **antes** de escrever código. A organização das pastas e dos ambientes fica em [`arquitetura.md`](arquitetura.md).

## Perguntas antes de desenhar

Responda na spec. Se não souber o número, estime e escreva que é estimativa.

| Pergunta | O que ela decide |
|---|---|
| Quantas pessoas usam, e quantas ao mesmo tempo? | Tamanho do servidor; se cache faz falta |
| Quantos registros hoje e daqui a dois anos? | Índices, paginação e arquivamento |
| Lê mais ou grava mais? | Cache, réplica de leitura |
| Quanto tempo pode ficar fora do ar? | Redundância e custo |
| Quanto dado pode ser perdido em uma falha? | Frequência do backup |
| Com que sistemas conversa? | Filas, novas tentativas, contratos de API |
| Que dado pessoal ele guarda? | [`privacidade-lgpd.md`](privacidade-lgpd.md) |

## Comece pelo desenho mais simples

```
Navegador  →  API (monólito)  →  Banco de dados
```

Cada peça a mais precisa de um problema real e medido:

| Problema medido | Peça que resolve | O que ela custa |
|---|---|---|
| Consulta lenta | Índice; depois, reescrever a consulta | Gravação um pouco mais lenta |
| A mesma leitura pesada se repete | Cache com validade curta | Dado pode aparecer desatualizado |
| Tarefa demora mais que a pessoa aceita esperar | Fila e processo em segundo plano | Mais uma peça para monitorar |
| Um servidor não dá conta | Duas ou mais cópias da API | A sessão não pode ficar na memória do servidor |
| Times diferentes travam um ao outro | Separar em serviços | Rede, versões e deploy mais complexos |

## Integração com outros sistemas

Para cada sistema externo, a spec diz o que acontece quando ele falha. Tempo limite, novas tentativas, idempotência e webhooks: ver [`erros-e-resiliencia.md`](erros-e-resiliencia.md). Contrato das rotas: ver [`api.md`](api.md).

## Dados

Modelagem, tipos e migrações: ver [`dados-e-migracoes.md`](dados-e-migracoes.md). Backup e tempo de recuperação: ver [`backup-e-recuperacao.md`](backup-e-recuperacao.md).

## Não use

- Microsserviços, Kubernetes ou fila "porque vai crescer".
- Cache antes de medir a consulta.
- Dois bancos guardando o mesmo dado sem dizer qual é o dono.
- Desenho que ninguém do time consegue explicar em dois minutos.

## Como conferir

- [ ] As perguntas do começo estão respondidas na spec
- [ ] Existe um desenho das peças e de como o dado passa por elas
- [ ] Cada peça além de API e banco tem um motivo escrito em `docs/decisoes/`
- [ ] Toda chamada externa tem tempo limite e comportamento definido quando falha
