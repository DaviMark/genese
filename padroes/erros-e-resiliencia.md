# Padrão de erros e resiliência

Tudo que é externo vai falhar um dia: rede, banco, API, disco. Decida antes o que acontece.

## Três tipos de erro

| Tipo | Exemplo | O que fazer |
|---|---|---|
| **Da pessoa** | Campo vazio, senha errada | Dizer como corrigir, sem perder o que ela digitou |
| **Do ambiente** | API fora do ar, rede lenta | Tentar de novo; se não der, seguir sem ela ou avisar |
| **Nosso** | Bug, dado impossível | Parar a operação, registrar tudo e mostrar mensagem simples |

## Mensagem para a pessoa

Diz **o que houve**, **o que fazer** e, em erro nosso, **o código para o suporte**:

> Não conseguimos salvar o pedido. Seus dados continuam na tela; tente de novo em alguns minutos. Código: b7f3c1

## No código

- Erros de negócio têm nome próprio: `EstoqueInsuficiente`, não `Exception("erro")`.
- O serviço lança; um lugar só transforma em resposta HTTP (`core/errors.py`).
- Capture o erro específico, onde dá para fazer algo a respeito.
- Operação com vários passos usa transação: ou tudo, ou nada.
- Recurso aberto sempre fecha, mesmo com erro (`with`).

## Chamadas externas

- **Tempo limite sempre.** Ponto de partida: 3 segundos para conectar e 10 para responder.
- **Nova tentativa** só para erro temporário (tempo esgotado, `429`, `502`, `503`, `504`): no máximo três, com espera crescente e um pouco aleatória. Respeite o `Retry-After`.
- **Idempotência:** operação que grava ou cobra leva uma chave única, para repetir sem duplicar. Sem isso, não repita.
- **Pare de insistir:** se o serviço falha seguidamente, espere antes de tentar outra vez.
- **Plano B:** diga na spec o que a tela faz sem cada serviço externo.
- **Webhook recebido:** valide a assinatura, responda rápido, processe depois e ignore repetido.

## Tarefas em segundo plano

- Rodar duas vezes dá o mesmo resultado que rodar uma.
- Item que falha não derruba os outros; vai para uma lista de falhas com o motivo.
- Tarefa longa guarda onde parou.

## Não use

- `except: pass`, `catch` vazio ou devolver `None` para esconder erro.
- Nova tentativa em `400`, `401`, `403`, `404` ou `422`.
- "Ocorreu um erro inesperado" sem próximo passo.
- Mostrar que deu certo antes de o servidor confirmar, em pagamento ou exclusão.

## Como conferir

- [ ] Cada serviço externo foi desligado em teste, e a tela explicou o que houve
- [ ] Clicar duas vezes em "Salvar" ou "Pagar" não duplica
- [ ] Erro no meio da operação não deixa dado pela metade
- [ ] Nenhuma chamada externa sem tempo limite
