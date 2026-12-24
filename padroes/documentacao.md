# Padrão de documentação

Documento bom responde a uma pergunta de alguém, e a resposta está **na primeira linha**. Se ninguém vai perguntar, não escreva.

## O que todo projeto tem

| Arquivo | Pergunta que responde | Quando |
|---|---|---|
| `PROJETO.md` | Onde paramos e o que foi combinado? | Sempre; modelo no [`AGENTS.md`](../AGENTS.md) |
| `README.md` | O que é e como rodo? | Sempre |
| `docs/spec.md` | O que vamos construir e por quê? | Antes do plano |
| `docs/plano.md` | Em que ordem? | Antes do código |
| `docs/decisoes/` | Por que foi feito assim? | A cada decisão que alguém vai questionar |
| `docs/operacao.md` | Como publico, volto atrás e resolvo problema? | Sistema em produção |
| `docs/dados-pessoais.md` | Que dado pessoal guardamos? | Se houver dado pessoal |
| `CHANGELOG.md` | O que mudou em cada versão? | Se houver versões; ver [`codigo-e-git.md`](codigo-e-git.md) |

O modelo do registro de decisões está em [`arquitetura.md`](arquitetura.md).

## README

Nesta ordem:

1. Uma frase: o que a pessoa ganha com aquilo.
2. Print ou exemplo do resultado.
3. Como usar, em até três passos, com comandos testados do zero.
4. Variáveis de ambiente, apontando para o `.env.example`.
5. Como rodar os testes.
6. Onde está o resto da documentação.

## Operação

Para cada problema que já aconteceu ou é provável:

```markdown
## O sistema não abre
**Confira:** `/health` responde?
**Se responder 503:** o banco está fora. Veja se o serviço do SQL Server está de pé.
**Se não resolver em 15 minutos:** acione [nome ou função].
```

## Regras

- Documentação muda **no mesmo commit** que o código.
- Frase curta, voz ativa, um exemplo real.
- O título já diz a resposta: "Volte para a versão anterior", não "Rollback".
- Página de documentação: o que é, exemplo que dá para copiar, detalhes. Nessa ordem.
- Explique a sigla na primeira vez.
- Um assunto mora em um lugar só; os outros apontam para lá.
- API: a documentação sai do próprio FastAPI. Descreva rotas e campos no código.

## Não use

- Documento que repete o que o código já mostra.
- Print com dado real de cliente ou com senha.
- "Em breve", "TODO" e seção vazia.
- Vários arquivos de resumo criados pelo agente ao fim da tarefa.

## Como conferir

- [ ] Alguém que nunca viu o projeto consegue rodar só com o README
- [ ] Todos os links funcionam
- [ ] As decisões importantes têm registro
- [ ] Nada descreve um comportamento que já mudou
