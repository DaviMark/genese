# Padrão de código e Git

## Código

- **Nome diz a intenção.** `calcular_frete`, não `calc` nem `processar`.
- **Uma função, um trabalho.** Se o nome pede um "e", divida.
- **Retorno antecipado** em vez de vários `if` um dentro do outro.
- **Número e texto mágicos viram constante** com nome: `PRAZO_TOKEN_MINUTOS = 30`.
- **Comentário explica o porquê.** O que o código faz, o próprio código mostra.
- **Repetiu três vezes, extraia.** Duas vezes ainda pode ser coincidência.
- **Erro nunca é engolido.** Trate, ou deixe subir com contexto.
- **Mude só o que a tarefa pede.** Melhoria fora do assunto vira outra tarefa.

### Idioma

Termos de negócio em português (`cliente`, `nota_fiscal`), sem acento no código. Termos técnicos consagrados ficam em inglês (`router`, `token`, `cache`). Não misture os dois para a mesma coisa.

### Formatação

O formatador decide, não a opinião. Escolha um por linguagem no plano, guarde a configuração no repositório e deixe o CI conferir:

| Linguagem | Sugestão |
|---|---|
| Python | Ruff (formata e aponta problemas) e tipos nas funções públicas |
| HTML, CSS e JavaScript | Prettier para formatar, ESLint para problemas |

## Git

- Branch principal: `main`, sempre funcionando.
- Uma branch por tarefa: `feat/cadastro-clientes`, `fix/login-mobile`.
- Um commit por mudança lógica, que funcione sozinho.
- Commits no padrão **Conventional Commits**, em português:

```
feat: adiciona cadastro de clientes
fix: corrige validação de CPF no login
docs: atualiza README com instalação
refactor: separa cálculo de frete do pedido
test: cobre pedido sem itens
```

### Pull request

- Pequeno: até cerca de 400 linhas alteradas. Maior que isso, divida.
- Descrição com **o que mudou**, **por quê** e **como testar**. Se mudou tela, inclua print.
- Só entra com o CI verde e o review respondido.

## Não use

- Código comentado "para depois". O Git guarda o histórico.
- `console.log`, `print` de depuração ou texto de exemplo no commit.
- `except: pass` ou `catch` vazio.
- `git push --force` em branch que outra pessoa usa.
- Commit com `.env`, senha, chave ou dado real de cliente. Se acontecer, **troque a chave**: apagar o commit não basta.
- Arquivo `utils` que vira depósito de tudo.

## Como conferir

- [ ] Formatador e verificador passam sem avisos
- [ ] Nenhum código morto, comentado ou de depuração
- [ ] Mensagens de commit no padrão
- [ ] Nenhum segredo no histórico
