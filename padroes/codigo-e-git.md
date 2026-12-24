# Padrão de código, Git e versões

## Código

- **Nome diz a intenção.** `calcular_frete`, não `calc` nem `processar`.
- **Uma função, um trabalho.** Se o nome pede um "e", divida.
- **Número e texto mágicos viram constante** com nome.
- **Comentário explica o porquê**, não o que o código já mostra.
- **Repetiu três vezes, extraia.**
- **Mude só o que a tarefa pede.** Melhoria fora do assunto vira outra tarefa.
- Termos de negócio em português e sem acento (`nota_fiscal`); termos técnicos consagrados em inglês (`token`).
- O formatador decide o estilo: Ruff em Python; Prettier em HTML, CSS e JavaScript.

## Git

- `main` sempre funcionando. Uma branch por tarefa: `feat/cadastro-clientes`, `fix/login-mobile`.
- Um commit por mudança que funcione sozinha, em **Conventional Commits** e em português:

```
feat: adiciona cadastro de clientes
fix: corrige validação de CPF no login
docs: atualiza README com instalação
```

- Pull request pequeno, com o que mudou, por quê e como testar. Se mudou tela, com print.

## Versões

Só quando quem usa precisa saber a versão: programa instalado, API para outros ou produto com clientes.

- `MAIOR.MENOR.CORREÇÃO`: quebra o que funcionava, acrescenta, ou só corrige.
- `CHANGELOG.md` escrito para quem usa, não a lista de commits.
- Tag `v1.5.0` no commit publicado, igual ao número que aparece na tela.

## Não use

- Código comentado "para depois", `console.log` ou `print` de depuração.
- `git push --force` em branch que outra pessoa usa.
- Commit com `.env`, senha, chave ou dado real de cliente.

## Como conferir

- [ ] Formatador e verificador sem avisos
- [ ] Nenhum código morto ou de depuração
- [ ] Nenhum segredo no histórico
