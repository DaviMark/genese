# Padrão de publicação e monitoramento

Para sistema em servidor. O médio usa a parte básica; o grande usa tudo. As ferramentas rodam no servidor, não na máquina da pessoa.

## Conferência automática (CI)

- A cada envio: formatação, testes e dependências vulneráveis. Teste quebrado não entra na `main`.
- Termina em menos de 10 minutos.
- Segredos no cofre do CI, com permissão mínima (`contents: read`).
- **Grande:** o mesmo pacote passa por homologação e só vai para produção com aprovação de uma pessoa.

## Publicar

1. Escreva como voltar atrás e quanto tempo leva.
2. Faça backup se houver mudança no banco.
3. Publique por comando ou CI, nunca editando arquivo no servidor.
4. Confira o `/health`, os erros e o caminho principal.

## Saber se está funcionando

**Básico**
- `GET /health` responde `503` quando o banco está fora, sem mostrar detalhe interno.
- Aviso para uma pessoa quando o sistema sai do ar.
- Um log por evento, em JSON, com `requisicao_id`. O mesmo código aparece na mensagem de erro da tela.
- `ERROR` é só para o que alguém precisa olhar.

**Grande**
- Métricas: tempo de resposta (p95), requisições, taxa de erro e uso do servidor.
- Alerta quando a pessoa sente: erro acima de 1% ou p95 acima de 2 segundos, por cinco minutos. Diz o impacto e o primeiro passo.
- Auditoria no banco: quem fez o quê, em qual registro e quando. Ninguém apaga pela aplicação. Se há dado sensível, vale também no médio.

## Não use

- Senha, token, CPF, cartão ou corpo da requisição em log.
- `continue-on-error` ou teste pulado para o CI passar.
- Alerta que ninguém atende.

## Como conferir

- [ ] Erro provocado aparece no log com `requisicao_id`
- [ ] Derrubar o banco gera aviso para uma pessoa
- [ ] Alguém já testou voltar para a versão anterior
