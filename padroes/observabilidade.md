# Padrão de logs, métricas e alertas

O objetivo é responder a três perguntas sem entrar no servidor: **está funcionando? O que quebrou? Quem foi afetado?**

## Quanto montar

| Projeto | Mínimo |
|---|---|
| Site | Aviso quando sai do ar e erro de formulário registrado |
| Sistema | Tudo deste arquivo |
| Desktop | Log em arquivo local com limite de tamanho e opção de enviar ao suporte |
| Script | Início, fim, quantos itens processou, quantos falharam e aviso se falhar |

## Logs

Uma linha por evento, em JSON, na saída padrão:

```json
{
  "quando": "2026-12-24T17:55:00Z",
  "nivel": "ERROR",
  "evento": "pagamento_recusado",
  "requisicao_id": "b7f3c1",
  "usuario_id": 482,
  "pedido_id": 9912,
  "duracao_ms": 840
}
```

| Nível | Quando usar |
|---|---|
| `ERROR` | Algo falhou e alguém precisa olhar |
| `WARNING` | Estranho, mas o sistema se virou |
| `INFO` | Fato importante do negócio: pedido criado, login feito |
| `DEBUG` | Detalhe para desenvolver; desligado em produção |

- Toda requisição recebe um `requisicao_id`, que aparece em todos os logs dela e na mensagem de erro mostrada à pessoa.
- Erro vai com o rastro completo no log. Na tela, só uma mensagem clara e o código.
- Defina por quanto tempo guardar. Sistema comercial aberto na internet: veja a regra de seis meses em [`privacidade-lgpd.md`](privacidade-lgpd.md).

## Registro de auditoria

Separado do log técnico, no banco: **quem** fez **o quê**, **em qual registro** e **quando**. Obrigatório para login, mudança de permissão, exclusão, exportação e acesso a dado sensível. Ninguém edita nem apaga pela aplicação.

## Métricas

| Métrica | Pergunta que responde |
|---|---|
| Tempo de resposta (p95) | Está lento para quem? |
| Requisições por minuto | O uso mudou? |
| Taxa de erro | Está quebrando? |
| Uso de CPU, memória, disco e conexões | Vai acabar o recurso? |

Some uma ou duas métricas do negócio, como "pedidos por hora". Muitas vezes elas mostram o problema antes das técnicas.

## Saúde

- `GET /health`: o processo está de pé.
- `GET /health/pronto`: o processo consegue falar com o banco. Responde `503` quando não consegue.
- Nenhuma das duas mostra versão, servidor ou detalhe interno para quem é de fora.

## Alertas

- Alerte pelo que a pessoa sente: fora do ar, erro acima de 1% ou p95 acima de 2 segundos, por cinco minutos.
- Todo alerta diz **o que houve**, **o impacto** e **o primeiro passo**.
- Alerta que ninguém atende deve ser corrigido ou apagado.

## Não use

- Senha, token, CPF, cartão, corpo inteiro da requisição ou dado de saúde em log.
- `print` como log em produção.
- O mesmo erro registrado em cada camada. Registre uma vez, onde ele é tratado.
- Ferramenta de monitoramento sem constar no plano aprovado.

## Como conferir

- [ ] Um erro provocado de propósito aparece no log com `requisicao_id`
- [ ] Derrubar o banco faz o `/health/pronto` responder `503`
- [ ] Um alerta de teste chegou a uma pessoa
- [ ] Busca por CPF, e-mail e token nos logs não encontra nada
